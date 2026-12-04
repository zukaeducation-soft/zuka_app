// Ilustraciones de los cursos: formas planas con volumen. Cada figura se dibuja con la paleta base ART_C y al final
// se pinta con la del curso (ART_PAL): cuatro tonos de su color (el `color` del curso en js/courses y js/data.js) y un
// acento que combina con él.

const ART_C = { blue: '#2f5bff', deep: '#1c3dc4', soft: '#6f8fff', pale: '#8aa6ff', sun: '#ffc531', sunDeep: '#d99a00' };
// Desde el 2026-12-01 todos los cursos se pintan con la identidad de Zuka (azul #0066FF, cian #00C9EF, turquesa #00C990,
// lima #78E600): cada uno con un tono propio de esa gama y otro color de la marca como acento (spec 2026-12-01-identidad-zuka).
const ART_PAL = {
  aritmetica: { blue: '#00b4d8', deep: '#007e97', soft: '#61d0e7', pale: '#b2e8f3', sun: '#78e600', sunDeep: '#58a800' },   // cian hondo + lima
  algebra:  { blue: '#0066ff', deep: '#0047b2', soft: '#61a0ff', pale: '#b2d1ff', sun: '#78e600', sunDeep: '#58a800' },   // azul + lima
  trig:     { blue: '#00c9ef', deep: '#008da7', soft: '#61def5', pale: '#b2effa', sun: '#0066ff', sunDeep: '#004aba' },   // cian + azul
  calc:     { blue: '#2b8cff', deep: '#1e62b2', soft: '#7cb8ff', pale: '#bfdcff', sun: '#00c990', sunDeep: '#009369' },   // azul claro + turquesa
  geo:      { blue: '#3d6bff', deep: '#2b4bb2', soft: '#87a3ff', pale: '#c5d3ff', sun: '#00c9ef', sunDeep: '#0093ae' },   // azul + cian
  fis:      { blue: '#3fd46a', deep: '#2c944a', soft: '#88e4a3', pale: '#c5f2d2', sun: '#0066ff', sunDeep: '#004aba' },   // verde + azul
  int:      { blue: '#00b386', deep: '#007d5e', soft: '#61d0b4', pale: '#b2e8db', sun: '#78e600', sunDeep: '#58a800' },   // turquesa hondo + lima
  euc:      { blue: '#00d2c0', deep: '#009386', soft: '#61e3d8', pale: '#b2f2ec', sun: '#0066ff', sunDeep: '#004aba' },   // aguamarina + azul
  preuda:   { blue: '#78e600', deep: '#54a100', soft: '#abf061', pale: '#d6f8b2', sun: '#0066ff', sunDeep: '#004aba' },   // lima + azul
  preicfes: { blue: '#00c990', deep: '#008d65', soft: '#61deba', pale: '#b2efde', sun: '#0066ff', sunDeep: '#004aba' },   // turquesa + azul
  lin:      { blue: '#5aa0ff', deep: '#3f70b2', soft: '#99c4ff', pale: '#cee2ff', sun: '#00c990', sunDeep: '#009369' },   // azul cielo + turquesa
};
const artTint = (svg, pal) => (pal ? svg.replace(/#[0-9a-f]{6}/g, h => { const k = Object.keys(ART_C).find(n => ART_C[n] === h); return k ? pal[k] : h; }) : svg);
const artSvg = body => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const ART_AXES = `<path d="M9 6v49h50" fill="none" stroke="${ART_C.blue}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M5 11l4-5 4 5M54 51l5 4-5 4" fill="none" stroke="${ART_C.blue}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const ART_GRID = `<path d="M21 6v49M33 6v49M45 6v49M9 19h50M9 31h50M9 43h50" stroke="${ART_C.pale}" stroke-width="1.2" opacity=".35"/>`;

const COURSE_ART_BASE = {
  // Aritmética: tres regletas (1, 2 y 3 unidades) y el signo más.
  aritmetica: artSvg(`
    <rect x="9" y="43" width="14" height="16" rx="3" fill="${ART_C.deep}"/>
    <rect x="25" y="29" width="14" height="30" rx="3" fill="${ART_C.deep}"/>
    <rect x="41" y="15" width="14" height="44" rx="3" fill="${ART_C.deep}"/>
    <rect x="6" y="40" width="14" height="16" rx="3" fill="${ART_C.soft}"/>
    <rect x="22" y="26" width="14" height="30" rx="3" fill="${ART_C.blue}"/>
    <rect x="38" y="12" width="14" height="44" rx="3" fill="${ART_C.blue}"/>
    <path d="M22 41h14M38 27h14M38 41h14" stroke="${ART_C.pale}" stroke-width="2"/>
    <circle cx="15" cy="17" r="11" fill="${ART_C.sunDeep}"/><circle cx="13" cy="15" r="11" fill="${ART_C.sun}"/>
    <path d="M13 9v12M7 15h12" stroke="${ART_C.deep}" stroke-width="3.5" stroke-linecap="round"/>`),

  // Álgebra: modelo de área de (x + 1)² con fichas.
  algebra: artSvg(`
    <rect x="9" y="15" width="28" height="28" rx="3" fill="${ART_C.deep}"/>
    <rect x="6" y="12" width="28" height="28" rx="3" fill="${ART_C.blue}"/>
    <path d="M11 17h18" stroke="${ART_C.pale}" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <rect x="42" y="15" width="12" height="28" rx="2.5" fill="${ART_C.deep}"/>
    <rect x="39" y="12" width="12" height="28" rx="2.5" fill="${ART_C.soft}"/>
    <rect x="9" y="48" width="28" height="12" rx="2.5" fill="${ART_C.deep}"/>
    <rect x="6" y="45" width="28" height="12" rx="2.5" fill="${ART_C.soft}"/>
    <rect x="42" y="48" width="12" height="12" rx="2.5" fill="${ART_C.sunDeep}"/>
    <rect x="39" y="45" width="12" height="12" rx="2.5" fill="${ART_C.sun}"/>`),

  // Trigonometría: triángulo rectángulo dentro de un arco de círculo.
  trig: artSvg(`
    <path d="M54.9 52A46.9 46.9 0 0 0 8 5.1" fill="none" stroke="${ART_C.pale}" stroke-width="2.5" stroke-dasharray="3 4" stroke-linecap="round"/>
    <path d="M11 55h36V25z" fill="${ART_C.deep}"/>
    <path d="M8 52h36V22z" fill="${ART_C.blue}"/>
    <path d="M38 52v-6h6" fill="none" stroke="${ART_C.pale}" stroke-width="2"/>
    <path d="M21 52a13 13 0 0 0-3-8.4" fill="none" stroke="${ART_C.sun}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="44" cy="22" r="5" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="2"/>`),

  // Cálculo diferencial: curva con su recta tangente en el máximo.
  calc: artSvg(`
    ${ART_GRID}${ART_AXES}
    <path d="M12 47C21 47 23 19 34 19S49 35 58 31" fill="none" stroke="${ART_C.sun}" stroke-width="4" stroke-linecap="round"/>
    <path d="M18 19h33" stroke="${ART_C.blue}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="34" cy="19" r="5" fill="#fff" stroke="${ART_C.blue}" stroke-width="3"/>`),

  // Geometría vectorial y analítica: un vector desde el origen hasta una elipse, con su componente.
  geo: artSvg(`
    ${ART_AXES}
    <ellipse cx="36" cy="32" rx="20" ry="13" fill="none" stroke="${ART_C.pale}" stroke-width="2.5" stroke-dasharray="3 4" stroke-linecap="round"/>
    <path d="M48.5 24v31" stroke="${ART_C.sun}" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/>
    <g transform="translate(3 3)">
      <path d="M9 55L41.7 27.2" stroke="${ART_C.deep}" stroke-width="5" stroke-linecap="round"/>
      <path d="M48.5 21.3L44.9 31L38.4 23.4z" fill="${ART_C.deep}" stroke="${ART_C.deep}" stroke-width="2" stroke-linejoin="round"/>
    </g>
    <path d="M9 55L41.7 27.2" stroke="${ART_C.blue}" stroke-width="5" stroke-linecap="round"/>
    <path d="M48.5 21.3L44.9 31L38.4 23.4z" fill="${ART_C.blue}" stroke="${ART_C.blue}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="48.5" cy="55" r="4" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="2"/>`),

  // Física mecánica: bloque sobre un plano inclinado.
  fis: artSvg(`
    <path d="M6 59h52V25z" fill="${ART_C.deep}"/>
    <path d="M6 56h52V22z" fill="${ART_C.blue}"/>
    <path d="M12 52L52 26" stroke="${ART_C.pale}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <g transform="rotate(-33.2 32 39)">
      <rect x="27" y="29" width="15" height="13" rx="2" fill="${ART_C.sunDeep}"/>
      <rect x="25" y="27" width="15" height="12" rx="2" fill="${ART_C.sun}"/>
    </g>
    <path d="M24 22l-12 8" stroke="${ART_C.soft}" stroke-width="3" stroke-linecap="round"/>
    <path d="M11 25.5l1 4.5 4.5-.5" fill="none" stroke="${ART_C.soft}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),

  // Cálculo integral: rectángulos que llenan el área bajo una curva.
  int: artSvg(`
    ${ART_AXES}
    <rect x="16" y="45" width="8" height="10" fill="${ART_C.deep}"/>
    <rect x="14" y="43" width="8" height="12" fill="${ART_C.soft}"/>
    <rect x="26" y="37" width="8" height="18" fill="${ART_C.deep}"/>
    <rect x="24" y="35" width="8" height="20" fill="${ART_C.blue}"/>
    <rect x="36" y="27" width="8" height="28" fill="${ART_C.deep}"/>
    <rect x="34" y="25" width="8" height="30" fill="${ART_C.soft}"/>
    <rect x="46" y="15" width="8" height="40" fill="${ART_C.deep}"/>
    <rect x="44" y="13" width="8" height="42" fill="${ART_C.blue}"/>
    <path d="M11 46C25 42 38 30 58 8" fill="none" stroke="${ART_C.sun}" stroke-width="4" stroke-linecap="round"/>`),

  // Preuniversitario UdeA: el birrete sobre un libro abierto.
  preuda: artSvg(`
    <path d="M32 61C24 56 14 55 5 57V43c9-2 19-1 27 4z" fill="${ART_C.deep}"/>
    <path d="M32 61c8-5 18-6 27-4V43c-9-2-19-1-27 4z" fill="${ART_C.blue}"/>
    <path d="M10 49.5c5-.6 10 0 15 2M54 49.5c-5-.6-10 0-15 2" fill="none" stroke="${ART_C.pale}" stroke-width="2" stroke-linecap="round"/>
    <path d="M15 22v13c0 5 7.6 8.5 17 8.5S49 40 49 35V22z" fill="${ART_C.deep}"/>
    <path d="M32 43.5c9.4 0 17-3.5 17-8.5V22H32z" fill="${ART_C.blue}"/>
    <path d="M32 6L61 18.5 32 31 3 18.5z" fill="${ART_C.deep}" stroke="${ART_C.deep}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 3L61 15.5 32 28 3 15.5z" fill="${ART_C.soft}" stroke="${ART_C.soft}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 3L61 15.5 32 28z" fill="${ART_C.blue}" opacity=".35"/>
    <path d="M32 15.5L56 19v17" fill="none" stroke="${ART_C.sunDeep}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56 34l4 11h-8z" fill="${ART_C.sun}" stroke="${ART_C.sun}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="32" cy="15.5" r="3" fill="${ART_C.sun}"/>`),
  // Álgebra lineal: plano deformado por una matriz y dos vectores.
  lin: artSvg(`
    <path d="M10 50h28l16-28H26z" fill="${ART_C.pale}" fill-opacity=".3" stroke="${ART_C.pale}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M19.3 50l16-28M28.7 50l16-28M18 36h28" stroke="${ART_C.pale}" stroke-width="1.5" opacity=".8"/>
    <path d="M10 50l24.9-29.8" stroke="${ART_C.blue}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M40 14l-1.3 9.4-7.6-6.5z" fill="${ART_C.blue}" stroke="${ART_C.blue}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M10 50l38.2-8.3" stroke="${ART_C.sun}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M56 40l-6.8 6.6-2.1-9.8z" fill="${ART_C.sun}" stroke="${ART_C.sun}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="10" cy="50" r="4" fill="${ART_C.deep}"/>`),
  // Geometría Euclidiana: un triángulo inscrito en su circunferencia y el compás que la traza.
  euc: artSvg(`
    <circle cx="30" cy="35" r="23" fill="none" stroke="${ART_C.pale}" stroke-width="2.5" stroke-dasharray="3 4" stroke-linecap="round"/>
    <path d="M13 53.5L50 49.5L27.5 15z" fill="${ART_C.deep}" transform="translate(3 3)"/>
    <path d="M13 53.5L50 49.5L27.5 15z" fill="${ART_C.blue}" stroke="${ART_C.soft}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M27.5 15L30 35" stroke="${ART_C.pale}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
    <path d="M30 35L52 9" stroke="${ART_C.sun}" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 9L57 41" stroke="${ART_C.sun}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="52" cy="9" r="4.5" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="2"/>
    <circle cx="30" cy="35" r="3" fill="${ART_C.pale}"/>`),

  // Preicfes Saber 11: la hoja de respuestas, con una burbuja rellena por fila, y un lápiz.
  preicfes: artSvg(`
    <rect x="12" y="9" width="38" height="50" rx="4" fill="${ART_C.deep}"/>
    <rect x="9" y="6" width="38" height="50" rx="4" fill="${ART_C.blue}"/>
    <path d="M15 14h18" stroke="${ART_C.pale}" stroke-width="3" stroke-linecap="round"/>
    ${[24, 33, 42].map((y, r) => [0, 1, 2, 3].map(k => k === [1, 3, 0][r]
      ? `<circle cx="${17 + k * 8}" cy="${y}" r="3" fill="${ART_C.sun}"/>`
      : `<circle cx="${17 + k * 8}" cy="${y}" r="2.6" fill="none" stroke="${ART_C.pale}" stroke-width="1.5"/>`).join('')).join('')}
    <path d="M44 52l12-30 5 2-12 30-6 3z" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M56 22l1.6-4 5 2-1.6 4z" fill="${ART_C.soft}"/>`),
};
const COURSE_ART = Object.fromEntries(Object.entries(COURSE_ART_BASE).map(([id, svg]) => [id, artTint(svg, ART_PAL[id])]));

const courseArt = (c, size = '') => `<span class="cart ${size}" aria-hidden="true">${COURSE_ART[c.id] || ''}</span>`;

// Figuras de los componentes de un curso (c.blocks), con la paleta del curso. Clave: curso/componente. El que no
// tiene figura muestra su número (renderComponents en js/app.js).
const ART_CUBE = (x, y, up = ART_C.soft, left = ART_C.blue, right = ART_C.deep) => `<path d="M${x} ${y}l13 6.5-13 6.5-13-6.5z" fill="${up}"/>
    <path d="M${x - 13} ${y + 6.5}l13 6.5v14l-13-6.5z" fill="${left}"/><path d="M${x + 13} ${y + 6.5}l-13 6.5v14l13-6.5z" fill="${right}"/>
    <path d="M${x} ${y}l13 6.5v14L${x} ${y + 27}l-13-6.5v-14zM${x - 13} ${y + 6.5}l13 6.5 13-6.5M${x} ${y + 13}v14" fill="none" stroke="${ART_C.deep}" stroke-width="1" stroke-linejoin="round"/>`;
const BLOCK_ART_BASE = {
  // Razonamiento lógico: un cubo de bloques al que le llega la pieza que falta.
  'preuda/razonamiento': artSvg(`
    ${[[32, 22], [19, 28.5], [45, 28.5], [32, 35], [32, 8], [19, 14.5], [45, 14.5]].map(([x, y]) => ART_CUBE(x, y)).join('')}
    ${ART_CUBE(32, 17, ART_C.pale, ART_C.sun, ART_C.sunDeep)}`),
  // Comprensión lectora: los dos textos largos del examen, uno detrás del otro, con una frase subrayada y la lupa encima.
  'preuda/lectura': artSvg(`
    <rect x="20" y="5" width="34" height="46" rx="4" fill="${ART_C.deep}" transform="rotate(9 37 28)"/>
    <path d="M27 14h20M27 21h20M27 28h14" stroke="${ART_C.soft}" stroke-width="2.2" stroke-linecap="round" transform="rotate(9 37 28)"/>
    <rect x="9" y="12" width="34" height="46" rx="4" fill="${ART_C.deep}"/>
    <rect x="6" y="9" width="34" height="46" rx="4" fill="${ART_C.blue}"/>
    <path d="M12 17h12" stroke="${ART_C.pale}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M12 25h22M12 41h9M12 48h7" stroke="${ART_C.pale}" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
    <path d="M12 33h18" stroke="${ART_C.sun}" stroke-width="5" stroke-linecap="round"/>
    <path d="M50.5 51.5l8 9" stroke="${ART_C.sunDeep}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="43" cy="43" r="11" fill="${ART_C.deep}" stroke="${ART_C.sun}" stroke-width="4"/>
    <path d="M37.5 40.5h11M37.5 46h7" stroke="${ART_C.pale}" stroke-width="2.6" stroke-linecap="round"/>`),
  // Preicfes · Matemáticas: barras de datos sobre sus ejes, la línea de tendencia que sube y π.
  'preicfes/matematicas': artSvg(`
    <rect x="17" y="41" width="10" height="15" rx="2" fill="${ART_C.deep}"/><rect x="15" y="39" width="10" height="17" rx="2" fill="${ART_C.soft}"/>
    <rect x="31" y="31" width="10" height="25" rx="2" fill="${ART_C.deep}"/><rect x="29" y="29" width="10" height="27" rx="2" fill="${ART_C.blue}"/>
    <rect x="45" y="21" width="10" height="35" rx="2" fill="${ART_C.deep}"/><rect x="43" y="19" width="10" height="37" rx="2" fill="${ART_C.soft}"/>
    <path d="M8 7v50h52" fill="none" stroke="${ART_C.pale}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20 31L34 21L48 10" fill="none" stroke="${ART_C.sun}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="20" cy="31" r="3.6" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="1.5"/><circle cx="34" cy="21" r="3.6" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="1.5"/>
    <circle cx="48" cy="10" r="4.6" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="1.5"/>
    <path d="M14.5 12.5h11M17.5 12.5v9M22.5 12.5v9" fill="none" stroke="${ART_C.pale}" stroke-width="2.6" stroke-linecap="round"/>`),
  // Preicfes · Lectura Crítica: la hoja con una frase resaltada y, bajo la lupa, la cita que se examina.
  'preicfes/lectura': artSvg(`
    <rect x="11" y="9" width="36" height="50" rx="4" fill="${ART_C.deep}"/>
    <rect x="8" y="6" width="36" height="50" rx="4" fill="${ART_C.blue}"/>
    <path d="M14 14h13" stroke="${ART_C.pale}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M14 22h24M14 38h10M14 46h8" stroke="${ART_C.pale}" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
    <path d="M14 30h20" stroke="${ART_C.sun}" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 50l8 9" stroke="${ART_C.sunDeep}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="44" cy="41" r="11.5" fill="${ART_C.deep}" stroke="${ART_C.sun}" stroke-width="4"/>
    <path d="M38 46v-5a5 5 0 0 1 5-5v3a2 2 0 0 0-2 2h2v5zM45.5 46v-5a5 5 0 0 1 5-5v3a2 2 0 0 0-2 2h2v5z" fill="${ART_C.pale}"/>`),
  // Preicfes · Sociales y Ciudadanas: el mundo con sus meridianos y, delante, el edificio de las instituciones.
  'preicfes/sociales': artSvg(`
    <circle cx="41" cy="23" r="19" fill="${ART_C.deep}" stroke="${ART_C.soft}" stroke-width="2.5"/>
    <ellipse cx="41" cy="23" rx="8" ry="19" fill="none" stroke="${ART_C.soft}" stroke-width="2"/>
    <path d="M22 23h38M25.5 13h31M25.5 33h31" stroke="${ART_C.soft}" stroke-width="2" stroke-linecap="round"/>
    <path d="M33 14c3-3 8-2 9 1s-2 5-1 8 5 2 5 6" fill="none" stroke="${ART_C.pale}" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
    <rect x="6" y="54" width="42" height="6" rx="2" fill="${ART_C.deep}"/>
    <rect x="4" y="52" width="42" height="6" rx="2" fill="${ART_C.blue}"/>
    ${[9, 18, 27, 36].map(x => `<rect x="${x}" y="37" width="5.5" height="15" rx="1.5" fill="${ART_C.pale}"/>`).join('')}
    <rect x="6" y="33" width="38" height="4.5" rx="1.5" fill="${ART_C.blue}"/>
    <path d="M4 33L25 19L46 33z" fill="${ART_C.sun}" stroke="${ART_C.sunDeep}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="25" cy="28" r="2.4" fill="${ART_C.sunDeep}"/>`),
  // Preicfes · Ciencias Naturales: un matraz que burbujea (química), una hoja (biología) y un átomo (física).
  'preicfes/ciencias': artSvg(`
    <path d="M28 12h12v13l13 26a5 5 0 0 1-4.5 7H19.5A5 5 0 0 1 15 51l13-26z" fill="${ART_C.deep}" transform="translate(2 2)"/>
    <path d="M28 12h12v13l13 26a5 5 0 0 1-4.5 7H19.5A5 5 0 0 1 15 51l13-26z" fill="${ART_C.pale}" fill-opacity=".28" stroke="${ART_C.pale}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M22.5 40h23l5.6 11.2a3 3 0 0 1-2.7 4.3H19.6a3 3 0 0 1-2.7-4.3z" fill="${ART_C.blue}"/>
    <path d="M22.5 40h23" stroke="${ART_C.soft}" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="25.5" y="8" width="17" height="5" rx="2.5" fill="${ART_C.soft}"/>
    <circle cx="29" cy="48" r="3" fill="${ART_C.sun}"/><circle cx="39" cy="50.5" r="2.2" fill="${ART_C.sun}"/><circle cx="35" cy="33" r="2.4" fill="${ART_C.sun}"/><circle cx="33" cy="22" r="1.8" fill="${ART_C.sun}"/>
    <path d="M3 27c0-9 6-14 15-14 0 9-5 15-13 15z" fill="${ART_C.soft}"/><path d="M5.5 26.5L14 17" stroke="${ART_C.deep}" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="52" cy="17" rx="10" ry="4.2" fill="none" stroke="${ART_C.sun}" stroke-width="2" transform="rotate(35 52 17)"/>
    <ellipse cx="52" cy="17" rx="10" ry="4.2" fill="none" stroke="${ART_C.sun}" stroke-width="2" transform="rotate(-35 52 17)"/>
    <circle cx="52" cy="17" r="2.8" fill="${ART_C.sunDeep}"/>`),
  // Preicfes · Inglés: dos globos de diálogo, el saludo en inglés y su respuesta.
  'preicfes/ingles': artSvg(`
    <path d="M14 10h26a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H24l-9 8v-8.2A8 8 0 0 1 6 30V18a8 8 0 0 1 8-8z" fill="${ART_C.deep}" transform="translate(2.5 2.5)"/>
    <path d="M14 10h26a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H24l-9 8v-8.2A8 8 0 0 1 6 30V18a8 8 0 0 1 8-8z" fill="${ART_C.blue}"/>
    <text x="27" y="29.5" text-anchor="middle" font-family="Plus Jakarta Sans, Jost, sans-serif" font-size="14" font-weight="800" fill="#082344">Hi!</text>
    <path d="M36 37h17a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7v6l-7-6H36a7 7 0 0 1-7-7v-6a7 7 0 0 1 7-7z" fill="${ART_C.sunDeep}" transform="translate(1.5 1.5)"/>
    <path d="M36 37h17a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7v6l-7-6H36a7 7 0 0 1-7-7v-6a7 7 0 0 1 7-7z" fill="${ART_C.sun}"/>
    <circle cx="38" cy="47" r="2.3" fill="#082344"/><circle cx="44.5" cy="47" r="2.3" fill="#082344"/><circle cx="51" cy="47" r="2.3" fill="#082344"/>`),
};
// Un componente puede llevar su propio tono de la gama (y con él se tiñe su tarjeta); si no, usa la paleta del curso.
const BLOCK_PAL = {
  'preuda/razonamiento': ART_PAL.preuda,    // lima + azul (el del curso)
  'preuda/lectura': ART_PAL.trig,           // cian + azul
  'preicfes/matematicas': ART_PAL.calc,     // azul + turquesa
  'preicfes/lectura': ART_PAL.trig,         // cian + azul
  'preicfes/sociales': ART_PAL.preicfes,    // turquesa + azul
  'preicfes/ciencias': ART_PAL.preuda,      // lima + azul
  'preicfes/ingles': ART_PAL.lin,           // azul cielo + turquesa
};
const blockTinta = (c, b) => (BLOCK_PAL[`${c.id}/${b.id}`] || {}).blue || c.color;
const BLOCK_ART = Object.fromEntries(Object.entries(BLOCK_ART_BASE).map(([k, svg]) => [k, artTint(svg, BLOCK_PAL[k] || ART_PAL[k.split('/')[0]])]));
const blockArt = (c, b) => (BLOCK_ART[`${c.id}/${b.id}`] ? `<span class="cart lg" aria-hidden="true">${BLOCK_ART[`${c.id}/${b.id}`]}</span>` : '');
