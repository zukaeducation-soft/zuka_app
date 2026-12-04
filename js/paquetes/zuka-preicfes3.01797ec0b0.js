// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-icf-cn-9.js
// Preicfes · Ciencias Naturales, mundo 9 «Reacciones y Cantidades» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // 2 CO + O2 → 2 CO2 con bolas: a moléculas de CO, b de O2, z de CO2.
  const C = (K, x, y) => K.c(x, y, 9, 'ff'), O = (K, x, y) => K.c(x, y, 9, 'fa');
  const bolas = (v, K) => Array.from({ length: 2 }, (_, i) => K.f(v.a - i, C(K, 40, 50 + i * 50) + O(K, 57, 50 + i * 50)) + K.f(v.z - i, O(K, 246, 50 + i * 50) + C(K, 263, 50 + i * 50) + O(K, 280, 50 + i * 50))).join('') + K.f(v.b, O(K, 118, 75) + O(K, 135, 75)) + K.l(164, 75, 206, 75, 'gr') + K.l(206, 75, 198, 69, 'gr') + K.l(206, 75, 198, 81, 'gr') + K.t(170, 150, v.t, 'ta');
  // Recetas: p de A (2 por receta), q de B (1 por receta), n recetas usadas.
  const receta = (v, K) => Array.from({ length: 8 }, (_, i) => K.c(50 + i * 32, 46, 11, i < v.n * 2 ? 'ff' : 'fa')).join('') + Array.from({ length: 5 }, (_, i) => K.r(40 + i * 32, 86, 20, 20, i < v.n ? 'ff' : 'fg', 3)).join('') + K.t(20, 22, 'A', 'b') + K.t(20, 101, 'B', 'b') + K.t(170, 150, v.t, 'ta');
  // Escala de pH con una marca.
  const escala = (v, K) => Array.from({ length: 15 }, (_, i) => K.r(21 + i * 20, 60, 18, 28, i < 7 ? 'ff' : i > 7 ? 'fg' : 'fc', 2) + K.t(30 + i * 20, 80, i, 's')).join('') + K.c(30 + v.h * 20, 44, 7, 'fF') + K.t(170, 124, v.t, 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Una llama con su punto más caliente, centrada en (x, y).
  const llama = (x, y, k = 1) => [['ff', k, 0], ['fg', k * 0.5, 4]].map(([t, e, b]) => {
    const X = a => Math.round((x + a * e) * 10) / 10, Y = a => Math.round((y + b + a * e) * 10) / 10;
    return `<path class="xf ${t}" d="M${X(0)} ${Y(-14)} Q${X(14)} ${Y(0)} ${X(8)} ${Y(8)} Q${X(0)} ${Y(13)} ${X(-8)} ${Y(8)} Q${X(-14)} ${Y(0)} ${X(0)} ${Y(-14)}Z"/>`;
  }).join('');
  // Cuatro cambios: un vaso que se parte, alcohol que se evapora, un fósforo que arde y una fruta que se pudre.
  const transforma = (v, K) => {
    const caja = (x, y, tit) => K.r(x, y, 156, 102, 'fc', 12) + K.t(x + 78, y + 17, tit, 's tm');
    const fin = (x, y, f, quim) => K.f(clip(f * 3 - 2), VV.chip(x + 78, y + 86, quim ? 'químico' : 'físico', quim ? 'ff' : 'fa'));
    const trozo = (pts, dx, dy) => K.p(pts.map(q => [q[0] + dx, q[1] + dy]), 'fa');
    let h = caja(10, 6, 'un vaso se parte') + trozo([[68, 32], [86, 32], [80, 52], [70, 48]], -26 * v.a, 4 * v.a) +
      trozo([[86, 32], [108, 32], [104, 60], [88, 54], [80, 52]], 24 * v.a, -2 * v.a) + trozo([[70, 48], [80, 52], [88, 54], [104, 60], [102, 74], [74, 74]], 0, 2 * v.a) +
      fin(10, 6, v.a, false);
    h += caja(174, 6, 'alcohol se evapora') + K.r(227, 61 + 10 * v.b, 50, 13 - 10 * v.b, 'fa', 1) + K.pl([[222, 56], [226, 74], [278, 74], [282, 56]], 'gr') +
      K.f(v.b, VV.particulas(222, 29, 60, 26, 9, { tono: 'fa', r: 3, t: 1.2, a: 8 })) + fin(174, 6, v.b, false);
    h += caja(10, 112, 'un fósforo arde') + K.l(42, 174, 100, 162, 'lg gr') + K.f(v.c, K.l(76, 167, 100, 162, 'gr')) + K.c(104, 161, 5, 'fF') +
      K.f(v.c, `<g class="xv-late">${llama(105, 149)}</g>` +
        VV.particulas(118, 134, 38, 36, 7, { tono: 'fM', r: 3, t: 1.5, a: 8, semilla: 3 }) + K.c(66, 180, 2.5, 'fM') + K.c(74, 182, 3, 'fM') + K.c(83, 180, 2, 'fM')) + fin(10, 112, v.c, true);
    h += caja(174, 112, 'una fruta se pudre') + K.c(240, 160, 20, 'ff') + K.l(240, 140, 244, 133, 'lo gr') +
      K.f(v.d, K.c(232, 153, 6, 'fz') + K.c(247, 168, 7, 'fz') + K.c(251, 152, 4, 'fz') + K.c(231, 170, 3.5, 'fz') +
        VV.particulas(266, 134, 52, 40, 8, { tono: 'fg', r: 3, t: 1.6, a: 8, semilla: 5 })) + fin(174, 112, v.d, true);
    return h + K.f(v.p, VV.chip(84, 232, '¿gas?', 'fg') + VV.chip(170, 232, '¿color?', 'fg') + VV.chip(256, 232, '¿calor?', 'fg'));
  };
  // Un recipiente sobre la balanza: m lectura, s sólido, gas (v visible, g qué tan arriba), h calor, t tapa, o oxígeno que entra.
  const pesada = (v, K) => {
    let h = K.p([[58, 148], [100, 148 - v.s * 0.9], [142, 148]], 'fg') + K.l(52, 54, 52, 150, 'gr') + K.l(52, 150, 148, 150, 'gr') + K.l(148, 54, 148, 150, 'gr');
    h += K.f(v.h, `<g class="xv-late">${llama(32, 137, 1.35)}</g>`);
    let gas = '';
    for (let i = 0; i < 8; i++) {
      const x = K.lerp(82 + (i % 4) * 12, 64 + (i % 4) * 24, v.g), y = K.lerp(142 - Math.floor(i / 4) * 7, 42 - Math.floor(i / 4) * 21, v.g);
      gas += `<g class="xv-vibra" style="--xd:-${i * 5 / 100}s">${K.c(x, y, 5, 'ff')}</g>`;
    }
    h += K.f(v.v, gas) + K.f(v.t, K.r(46, 46, 108, 9, 'fk', 3));
    let oxi = '';
    for (let i = 0; i < 6; i++) oxi += K.c(K.lerp(150 + (i % 3) * 18, 78 + i * 9, v.o), K.lerp(24 + Math.floor(i / 3) * 18, 141 - (i % 2) * 8, v.o), 5, 'fA');
    h += K.f(v.o, oxi);
    h += K.r(40, 153, 120, 8, 'fc', 3) + K.r(30, 163, 140, 34, 'fc', 8) + K.t(100, 186, v.o > 0.02 ? 'pesa más' : `${Math.round(v.m)} g`, 'b ta');
    h += K.l(190, 195, 316, 195, 'lm') + K.r(212, 85, 28, 110, 'fa', 3) + K.r(266, 195 - v.m * 2.2, 28, v.m * 2.2, 'fg', 3) + K.l(206, 85, 304, 85, 'lm d') +
      K.t(226, 77, '50 g', 's ta') + K.t(280, 187 - v.m * 2.2, v.o > 0.02 ? 'más' : `${Math.round(v.m)} g`, 's tg') + K.t(226, 213, 'antes', 's tm') + K.t(280, 213, 'ahora', 's tm');
    return h + K.f(v.f, VV.chip(204, 32, 'gas: 22 g', 'ff')) + K.f(v.o, VV.chip(226, 32, 'oxígeno', 'fa'));
  };
  // Un mol de C, de O₂ y de CO₂: la barra es la masa, a la misma escala.
  const paquete = (v, K) => {
    const C = x => K.c(x, 42, 9, 'ff'), O = x => K.c(x, 42, 9, 'fa'), co2 = x => O(x - 18) + C(x) + O(x + 18);
    const col = (x, f, capas, mol, nombre) => {
      let y = 180, s = '';
      for (const [g, tono] of capas) { const a = g * 2.1 * f; y -= a; s += K.r(x - 20, y, 40, a, tono, 3); }
      const total = capas.reduce((a, c) => a + c[0], 0);
      return K.f(f, s + mol + K.t(x, y - 8, `${total} g`, 's') + K.t(x, 198, nombre, 's tm'));
    };
    const tres = [[12, 'ff'], [16, 'fa'], [16, 'fa']];
    return K.l(18, 180, 322, 180, 'lm') + col(48, v.a, [[12, 'ff']], C(48), 'C') + col(128, v.b, [[16, 'fa'], [16, 'fa']], O(119) + O(137), 'O₂') +
      K.f(v.c, K.t(86, 47, '+', 'b') + K.ar(150, 42, 176, 42, 'lm')) + col(210, v.c, tres, co2(210), 'CO₂') + col(286, v.d, tres, co2(286), 'CO₂') +
      K.f(v.d * clip(1 - 2 * v.e), K.t(250, 18, '88 g = 2 mol', 'tg')) +
      K.f(v.e, [48, 128, 210, 286].map(x => VV.chip(x, 220, '6·10²³', 'fg')).join('')) + K.f(clip(2 * v.e - 1), K.t(170, 20, 'cada mol: el mismo número', 's tg'));
  };
  // La receta 2Al + 3Cl₂ → 2AlCl₃ en paquetes de un mol: p, q y r cuántos hay de cada uno.
  const paqMol = (v, K) => {
    const col = (x, n, tono) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x - 34 + (i % 3) * 23, 52 + Math.floor(i / 3) * 29, 20, 23, tono, 6)).join('') +
      (n > 0.5 ? K.t(x, 160, `${Math.round(n)} mol`, 'b') : '');
    let h = VV.chip(62, 24, '2Al', 'fa') + K.t(116, 29, '+') + VV.chip(170, 24, '3Cl₂', 'fg') + K.t(224, 29, '→') + VV.chip(278, 24, '2AlCl₃', 'ff');
    h += col(62, v.p, 'fa') + col(170, v.q, 'fg') + col(278, v.r, 'ff') + K.f(clip(v.p / 2), K.t(116, 96, '+', 'b') + K.ar(210, 90, 240, 90, 'lm'));
    h += K.f(v.k, K.t(116, 186, 'receta × 3', 'tg'));
    return h + K.f(v.x, VV.chip(92, 214, '2 g y 3 g', 'fc', 'tm') + K.l(50, 214, 134, 214, 'lf gr') + VV.chip(246, 214, 'son moles', 'fo'));
  };
  // Escalera de pH: 1, 10 y 100 partes de H⁺ en el mismo volumen.
  const partesPH = (v, K) => {
    const caja = (c, tit) => K.t(c, 36, tit, 'b') + K.r(c - 48, 46, 96, 96, 'fc', 10);
    const sitio = (c, i) => [c - 39.6 + (i % 10) * 8.8, 54.4 + Math.floor(i / 10) * 8.8];
    const diez = [4, 17, 23, 38, 41, 55, 62, 79, 86, 90];
    let h = caja(62, 'pH 6') + caja(170, 'pH 5') + caja(278, 'pH 4');
    h += K.f(v.u, K.c(62, 94, 4.5, 'fF') + K.t(62, 162, '1 parte', 's'));
    h += diez.slice(0, Math.round(v.n)).map(i => K.c(...sitio(170, i), 3.5, 'fF')).join('') + K.f(v.n / 10, K.t(170, 162, '10 partes', 's') + K.t(116, 15, '× 10', 'tg') + K.ar(96, 24, 138, 24, 'lg'));
    for (let i = 0; i < Math.round(v.m); i++) h += K.c(...sitio(278, i), 3, 'fF');
    h += K.f(v.m / 100, K.t(278, 162, '100 partes', 's') + K.t(224, 15, '× 10', 'tg') + K.ar(204, 24, 246, 24, 'lg'));
    h += K.f(v.x, VV.chip(88, 192, 'resta: 2 más', 'fc', 'tm') + K.l(36, 192, 140, 192, 'lf gr') + VV.chip(252, 192, '10 · 10', 'fg'));
    return h + K.f(v.y, `<rect class="xl la gr xv-late" x="226" y="42" width="104" height="104" rx="12"/>` + VV.chip(170, 226, '2 pasos: 100 veces más', 'ff'));
  };
  // Dos vasos con ácido: al de la izquierda se le agrega base (a, c); al de la derecha, agua (b, d). p y q son sus pH.
  const dosVasos = (v, K) => {
    const l2 = 50 + 35 * v.b + 10 * v.d, vaso = x => K.pl([[x, 40], [x, 140], [x + 130, 140], [x + 130, 40]], 'gr');
    let h = K.t(85, 22, 'agregar base', 's tg') + K.t(255, 22, 'agregar agua', 's ta') + K.r(21, 90, 128, 49, 'fa', 0) + K.r(191, 140 - l2, 128, l2 - 1, 'fa', 0) + vaso(20) + vaso(190);
    for (let i = 0; i < 6; i++) {
      const x = 35 + i * 20, y = 110 + (i % 2) * 18;
      h += K.c(x, y, 6, 'fF') + K.f(v.a, K.c(x + 9, K.lerp(38, y, v.a), 6, 'fG')) + K.f(clip(v.a * 4 - 3), `<ellipse class="xl lm" cx="${x + 4.5}" cy="${y}" rx="11.5" ry="9"/>`);
      h += K.c(K.lerp(237 + (i % 3) * 18, 208 + (i % 3) * 46, v.b), K.lerp(112 + Math.floor(i / 3) * 16, 154 - l2 + Math.floor(i / 3) * (l2 - 30), v.b), 6, 'fF');
    }
    for (let i = 0; i < 4; i++) h += K.f(v.c, `<g class="xv-flota" style="--xd:-${i * 4 / 10}s">${K.c(44 + i * 28, K.lerp(34, 97, v.c), 6, 'fG')}</g>`);
    const regla = (x, ph) => { const m = x + ph / 14 * 130; return K.r(x, 158, 65, 10, 'ff', 2) + K.r(x + 65, 158, 65, 10, 'fg', 2) + K.p([[m, 157], [m - 6, 146], [m + 6, 146]], 'fk') +
      K.t(x + 18, 184, 'ácido', 's tm') + K.t(x + 65, 184, '7', 's') + K.t(x + 112, 184, 'básico', 's tm'); };
    h += regla(20, v.p) + regla(190, v.q) + K.c(118, 207, 6, 'fF') + K.t(130, 211, 'H⁺', 's', 'start') + K.c(192, 207, 6, 'fG') + K.t(204, 211, 'OH⁻', 's', 'start');
    return h + K.f(v.e, `<g class="xv-late">${VV.chip(170, 238, 'ácido fuerte: siempre con cuidado', 'ff')}</g>`);
  };

  xpLec('icf-cn-reacciones-1', [
    ['Físico o químico',
      xpMira('dibujo', 'Empecemos por la idea: en una **reacción** aparecen sustancias **nuevas**.', { dib: transforma, v: { a: 0, b: 0, c: 0, d: 0, p: 0 }, alto: 250 }, [
        ['El vaso roto sigue siendo vidrio.', { a: 1 }],
        ['El vapor sigue siendo alcohol.', { b: 1 }],
        ['Salen gases y ceniza: algo nuevo.', { c: 1 }],
        ['También aparecen sustancias nuevas.', { d: 1 }],
        ['Gas, color o calor son pistas, no pruebas.', { p: 1 }],
      ], 'Misma sustancia: físico. Sustancia nueva: químico.'),
      xpHaz('hoja', 'Subraya el cambio **químico**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Moler café'], ['Fermentar jugo de uva'], ['Congelar agua']], pista: '¿Dónde aparece algo que no estaba?' }, 'Al fermentar aparece alcohol.')],
    ['Los átomos se reacomodan',
      xpMira('dibujo', 'Segunda idea: los átomos **no se crean ni se destruyen**.', { dib: bolas, v: { a: 1, b: 1, z: 0, t: 'CO + O₂ → CO₂' }, alto: 164 }, [
        ['Un carbono con un oxígeno, y un par de oxígenos.', {}],
        ['Si sale una molécula, sobra un oxígeno.', { z: 1, t: 'antes 3 oxígenos, después 2' }],
        ['Se pone otra molécula a la izquierda.', { a: 2, t: '2CO + O₂ → ?' }],
        ['Ahora salen dos y todo cuadra.', { z: 2, t: '2CO + O₂ → 2CO₂' }],
        ['Dos carbonos y cuatro oxígenos en cada lado.', {}],
      ], 'Los mismos átomos antes y después.'),
      xpHaz('fichas', 'Balancea: ? Na + Cl₂ → ? NaCl. Pon los dos números.', { slots: fila('Na', 'NaCl'), fichas: ['2', '2', '1', '3', '4'], meta: ['2', '2'], alto: 96, pista: 'El par de cloros necesita dos sodios.' }, '$2Na + Cl_2 \\to 2NaCl$.')],
    ['La masa no cambia',
      xpMira('dibujo', 'Tercera idea: en un recipiente **cerrado** la masa es la misma.', { dib: pesada, v: { s: 50, m: 50, h: 0, v: 0, g: 0, f: 0, t: 0, o: 0 }, alto: 222 }, [
        ['Se calientan 50 gramos de un mineral.', { h: 1 }],
        ['Queda un sólido de 28 gramos.', { s: 28, m: 28, v: 1, g: 1 }],
        ['Lo que falta se fue como gas.', { f: 1 }, '$50 - 28 = 22$'],
        ['Con tapa, la balanza no cambia.', { t: 1, g: 0.45, m: 50, h: 0, f: 0 }],
        ['Y si se une oxígeno del aire, pesa más.', { t: 0, v: 0, s: 58, m: 58, o: 1 }],
      ], 'Entra lo mismo que sale.'),
      xpHaz('fichas', 'Se queman 12 g de carbono y salen 44 g de gas. Pon el oxígeno que se unió y el total de reactivos.', { slots: fila('oxígeno', 'reactivos'), fichas: ['32', '44', '56', '12', '28'], meta: ['32', '44'], alto: 96, pista: 'Los reactivos juntos pesan lo que el gas.' }, '$44 - 12 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una lana de acero se quema en una balanza al aire y pesa **más**. Subraya la explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El fuego pesa'], ['Se crearon átomos'], ['Se le unió oxígeno del aire']], pista: '¿De dónde pueden venir esos átomos?' }, 'El oxígeno que se unió ya estaba en el aire.')],
  ], 'Algo nuevo, los mismos átomos y la misma masa.');

  xpLec('icf-cn-reacciones-2', [
    ['El mol',
      xpMira('dibujo', 'Empecemos por la idea: el **mol** es un paquete; su masa se **suma** con los átomos.', { dib: paquete, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 238 }, [
        ['Un mol de carbono pesa 12 gramos.', { a: 1 }],
        ['Dos oxígenos de 16 pesan 32.', { b: 1 }, '$2 \\cdot 16 = 32$'],
        ['Juntos, un mol pesa 44 gramos.', { c: 1 }, '$12 + 32 = 44$'],
        ['Con 88 gramos hay dos moles.', { d: 1 }, '$88 \\div 44 = 2$'],
        ['Mismo número de partículas, distinta masa.', { e: 1 }],
      ], 'Gramos entre masa molar: moles.'),
      xpHaz('fichas', 'Con H = 1, C = 12: pon la masa de un mol de CH₄ y los moles que hay en 48 g.', { slots: fila('un mol (g)', 'moles'), fichas: ['16', '3', '13', '4', '48'], meta: ['16', '3'], alto: 96, pista: 'Suma un carbono y cuatro hidrógenos.' }, '$12 + 4 = 16$ y $48 \\div 16 = 3$.')],
    ['La receta',
      xpMira('dibujo', 'Segunda idea: los coeficientes son la **receta**, en moles.', { dib: paqMol, v: { p: 0, q: 0, r: 0, k: 0, x: 0 }, alto: 232 }, [
        ['Esta es la ecuación balanceada.', {}],
        ['Se lee como una receta.', { p: 2, q: 3 }],
        ['Con el triple, todo se triplica.', { p: 6, q: 9, k: 1 }],
        ['También lo que sale.', { r: 6 }],
        ['No se lee en gramos: son moles.', { x: 1 }],
      ], 'Cuántas veces se hace la receta.'),
      xpHaz('fichas', 'En 4Fe + 3O₂ → 2Fe₂O₃, con 8 moles de Fe, pon los de O₂ y los de Fe₂O₃.', { slots: fila('O₂', 'Fe₂O₃'), fichas: ['6', '4', '3', '2', '8'], meta: ['6', '4'], alto: 96, pista: '8 es el doble de 4.' }, 'Receta doble: 6 y 4.')],
    ['El que limita',
      xpMira('dibujo', 'Tercera idea: el que se **acaba primero** decide cuánto sale.', { dib: receta, v: { n: 0, t: 'cada receta: 2 de A y 1 de B' }, alto: 164 }, [
        ['Hay ocho de A y cinco de B.', {}],
        ['Cada receta gasta dos de A y uno de B.', { n: 1 }],
        ['Ya van tres recetas completas.', { n: 3 }],
        ['A la cuarta se acaba A.', { n: 4, t: 'A se acabó; sobra 1 de B' }],
        ['A limita, aunque había más de A que de B.', {}],
      ], 'Divide lo que hay entre lo que pide la receta.'),
      xpHaz('hoja', 'La receta pide 3 de P y 2 de Q. Hay 12 de P y 10 de Q. Subraya el que limita.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['P'], ['Q'], ['Ninguno']], pista: 'Cuenta cuántas recetas permite cada uno.' }, 'P permite 4 recetas; Q, 5.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se esperaban 60 g y se obtuvieron 45 g. Pon lo que faltó y el rendimiento en %.', { slots: fila('faltó (g)', 'rendimiento'), fichas: ['15', '75', '25', '45', '133'], meta: ['15', '75'], alto: 96, pista: 'Divide lo obtenido entre lo esperado.' }, '$45 \\div 60 = 0.75$.')],
  ], 'Paquetes, receta y el que se acaba.');

  xpLec('icf-cn-reacciones-3', [
    ['La escala',
      xpMira('dibujo', 'Empecemos por la idea: el **pH** dice qué tan ácida o básica es una disolución.', { dib: escala, v: { h: 7, t: 'neutra' }, alto: 136 }, [
        ['En la mitad está el 7: neutra.', {}],
        ['El vinagre tiene cerca de 3: ácido.', { h: 3, t: 'ácida' }],
        ['Un limpiador de hornos llega a 13: básico.', { h: 13, t: 'básica' }],
        ['A menor pH, más iones H⁺.', { h: 2, t: 'muchos H⁺' }],
        ['A mayor pH, menos.', { h: 11, t: 'pocos H⁺' }],
      ], 'Menos de 7 ácida; más de 7 básica.'),
      xpHaz('dibujo', 'Arrastra la marca a un pH **neutro**.', { dib: escala, v: { h: 4, t: '' }, metas: { h: 7 }, manijas: [{ k: 'h', min: 0, max: 14, paso: 1, et: 'pH' }], alto: 190, pista: 'Es el punto medio de la escala.' }, 'El 7 es neutro.')],
    ['Por diez',
      xpMira('dibujo', 'Segunda idea: cada paso de pH es **por diez**.', { dib: partesPH, v: { u: 0, n: 0, m: 0, x: 0, y: 0 }, alto: 244 }, [
        ['Tomemos la de pH 6 como una parte.', { u: 1 }],
        ['Un paso más ácida: diez veces.', { n: 10 }],
        ['Dos pasos: cien veces.', { m: 100 }, '$10 \\cdot 10 = 100$'],
        ['No se restan: se multiplican dieces.', { x: 1 }],
        ['Pequeños cambios de pH son grandes.', { y: 1 }],
      ], 'Cuenta los pasos: un diez por cada uno.'),
      xpHaz('hoja', 'P tiene pH 8 y Q, pH 5. Subraya cuántas veces más H⁺ tiene Q.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['3'], ['30'], ['1 000']], pista: 'Son tres pasos.' }, '$10 \\cdot 10 \\cdot 10$.')],
    ['Neutralizar y diluir',
      xpMira('dibujo', 'Tercera idea: **neutralizar** no es lo mismo que **diluir**.', { dib: dosVasos, v: { a: 0, b: 0, c: 0, d: 0, e: 0, p: 3, q: 3 }, alto: 256 }, [
        ['Los H⁺ y los OH⁻ forman agua.', { a: 1, p: 7 }],
        ['Aquí solo se reparten más.', { b: 1, q: 5 }],
        ['Si se pasa, cambia de lado.', { c: 1, p: 10 }],
        ['Con agua nunca cambia de lado.', { d: 1, q: 6.7 }],
        ['Ante un ácido fuerte, siempre con cuidado.', { e: 1 }],
      ], 'Con base se puede pasar de 7; con agua, no.'),
      xpHaz('hoja', 'Pon al margen qué se hizo.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['diluir', 'neutralizar'], meta: [1, 0], paras: [['Echar bicarbonato a un jugo ácido'], ['Echarle agua al jugo ácido']], pista: 'Alguna no va ahí: ¿se agregó una base o agua?' }, 'Con base se neutraliza; con agua se diluye.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un cultivo necesita pH entre 6 y 7; el suelo tiene 8.5. Subraya lo que conviene agregar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cal, que es básica'], ['Un abono ácido'], ['Jabón']], pista: '¿Hacia qué lado hay que moverlo?' }, 'Está básico: hay que bajarlo con algo ácido.')],
  ], 'La escala, por diez y neutralizar.');
}
;
//#archivo js/explora-icf-cn-9-pasos.js
// Preicfes · Ciencias Naturales, mundo 9 «Reacciones y Cantidades», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const r2 = x => Math.round(x * 100) / 100;

  // De gramos a gramos pasando por moles: 2H₂ + O₂ → 2H₂O (spec 2026-11-30-explicaciones-vivas).
  const puente = (v, K) => {
    const mol = (x, f, tono, rot) => K.f(f, K.r(x, 36, 110, 66, 'fc', 12) + Array.from({ length: Math.round(4 * f) }, (_, i) => K.r(x + 12 + i * 23, 46, 18, 20, tono, 5)).join('') + K.t(x + 55, 90, rot, 's'));
    const gramos = (x, f, tono, rot) => K.f(f, K.r(x, 152, 110, 42, tono, 12) + K.t(x + 55, 178, rot));
    const via = (a, b, f, rot, x, y, tono) => K.f(f, VV.flecha(a[0], a[1], b[0], b[1], `${tono} gr`, { fluye: v.f > 0.5 }) + K.t(x, y, rot, 'b tg'));
    return gramos(20, 1, 'fa', '8 g de H₂') + via([75, 148], [75, 108], v.a, '÷ 2', 106, 132, 'la') + mol(20, v.a, 'fa', '4 mol de H₂') +
      K.f(v.r, VV.flecha(136, 70, 204, 70, 'lg gr', { fluye: v.f > 0.5 }) + K.t(170, 58, 'receta', 's tm') + K.t(170, 92, '2 : 2', 'b tg')) +
      mol(210, v.w, 'fg', '4 mol de agua') + via([265, 108], [265, 148], v.g, '· 18', 232, 132, 'lg') + gramos(210, v.g, 'fg', '72 g de agua') +
      K.f(v.f, VV.chip(170, 216, 'gramos → moles → moles → gramos', 'fc'));
  };

  // Pastilla efervescente que cae (c de 0 a 1) en un vaso, burbujea (b) y se deshace (d); un clavo que se oxida (o).
  const pastilla = (v, K) => {
    const c = v.c || 0, d = v.d || 0, o = v.o || 0, y = 40 + c * 92, rr = 13 * (1 - d * 0.85);
    let s = X.vaso(120, 166, 84, 104, 0.65, 'agua', { burbujas: Math.round((v.b || 0) * 16) });
    if (rr > 1.5) s += `<ellipse cx="120" cy="${r2(y)}" rx="${r2(rr)}" ry="${r2(rr * 0.4)}" fill="#f7f7f2" stroke="#b9b6aa"/>`;
    if ((v.b || 0) > 0.5) for (let i = 0; i < 6; i++) s += `<circle cx="${100 + i * 8}" cy="${92 - (i % 3) * 7}" r="1.8" fill="none" stroke="#ffffff" stroke-width=".9"/>`;
    s += `<path d="M232 158 L300 150" stroke="#6f787e" stroke-width="7" stroke-linecap="round"/><path d="M232 158 L300 150" stroke="url(#xlb-metal)" stroke-width="5" stroke-linecap="round"/><rect x="296" y="142" width="7" height="18" rx="2" fill="#8d969c" transform="rotate(-7 300 151)"/>`;
    if (o > 0.01) s += `<path d="M236 157 L298 150" stroke="#a0522d" stroke-width="6" stroke-linecap="round" opacity="${r2(0.9 * o)}" stroke-dasharray="7 3"/>`;
    return X.foto(s + (v.r ? X.rot(250, 40, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // Matraz con agua y pastilla sobre una balanza; con tapón (tap) el gas no sale. l = lectura.
  const balanza = (v, K) => {
    const tap = (v.tap || 0) > 0.5, b = (v.b || 0) > 0.5;
    let s = X.balanza(170, 168, v.l || '0.0 g') + X.matraz(170, 146, 0.9, 0.4, 'agua', { tapon: tap, burbujas: b ? 7 : 0 });
    if (b && !tap) s += `<circle cx="166" cy="62" r="2.4" fill="none" stroke="#fff"/><circle cx="174" cy="50" r="3" fill="none" stroke="#fff"/><circle cx="168" cy="38" r="3.4" fill="none" stroke="#fff"/>` + X.flecha(196, 64, 220, 30);
    return X.foto(s + (v.r ? X.rot(270, 40, v.r, 'oscuro') : ''), 200, 'lab');
  };

  xpAmplia('icf-cn-reacciones-1', {
    conecta: 'icf-cn-atomo-2',
    desde: [
      ['Desde cero: qué es una reacción',
        xpMira('dibujo', 'Antes de las ecuaciones: una **reacción química** es cuando unas sustancias se convierten en otras distintas. Se nota en el vaso.', { dib: pastilla, v: { c: 0, b: 0, d: 0, o: 0, r: '' }, alto: 200 }, [
          ['En la lección de enlaces viste que los átomos se unen regalando o compartiendo electrones.', {}],
          ['Una pastilla efervescente cae al agua.', { c: 1 }],
          ['Salen burbujas de un gas que no estaba: dióxido de carbono.', { c: 1, b: 1, d: 0.5, r: 'gas nuevo' }],
          ['Los átomos de la pastilla rompen sus enlaces y se unen de otra forma.', { c: 1, b: 1, d: 1, r: 'enlaces nuevos' }],
          ['Lo que entra se llama reactivo; lo que sale, producto.', { c: 1, b: 1, d: 1, r: 'reactivos → productos' }],
          ['El clavo que se oxida también es una reacción, solo que lenta.', { c: 1, b: 1, d: 1, o: 1, r: 'óxido: sustancia nueva' }],
        ], 'Reacción: los átomos rompen enlaces y forman otros. Entran reactivos, salen productos nuevos.'),
        xpHaz('hoja', 'Pon al margen qué es cada cosa en la pastilla que burbujea.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['reactivo', 'producto'], meta: [1, 0], paras: [['El gas de las burbujas'], ['La pastilla antes de caer']], pista: 'Alguna no va ahí: ¿estaba antes o apareció después?' }, 'La pastilla entra; el gas sale.')],
    ],
    despues: [
      ['Más difícil: abierto o cerrado',
        xpMira('dibujo', 'Un paso más: se compara una reacción **abierta** con una **cerrada** sobre una balanza. La diferencia es si el gas escapa.', { dib: balanza, v: { tap: 0, b: 0, l: '150.0 g', r: '' }, alto: 200 }, [
          ['Matraz abierto con agua y una pastilla: la balanza marca 150.0 g.', { tap: 0, b: 0, l: '150.0 g' }],
          ['Burbujea y el gas se escapa por la boca.', { b: 1, l: '149.2 g' }],
          ['Baja la lectura, pero la materia no se destruyó: se fue al aire.', { b: 1, l: '149.2 g', r: 'el gas salió' }],
          ['Se repite con tapón: el gas queda adentro.', { tap: 1, b: 1, l: '150.0 g', r: 'nada sale' }],
          ['Con todo encerrado, la masa no cambia: se conserva.', { tap: 1, b: 1, l: '150.0 g', r: 'masa igual' }],
        ], 'Si un gas escapa, la balanza baja; con todo cerrado, la masa se conserva.'),
        xpHaz('fichas', 'En un frasco cerrado se mezclan 80 g de reactivos y sale gas. Pon la masa final cerrado, y la que marca abierto si escapan 6 g.', { slots: fila('cerrado', 'abierto'), fichas: ['80', '74', '86', '6', '0'], meta: ['80', '74'], alto: 96, pista: 'Cerrado no sale nada; abierto, resta lo que escapó.' }, 'Cerrado: 80 g. Abierto: $80 - 6 = 74$ g.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una vela encendida en un plato pesa 30 g al empezar y 21 g al apagarse. ¿Qué conclusión es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Se destruyeron 9 g de materia.'], ['Fue un cambio físico, porque la vela solo se derritió.'], ['La parafina que falta se volvió gases que salieron al aire.'], ['La vela pesa menos porque el fuego la empujó hacia arriba.']] }, [
        ['Recuerda: la masa no se destruye, pero puede escaparse.', {}],
        ['La A contradice la conservación de la masa.', { luz: [0], nota: { 0: 'imposible' } }],
        ['La B mira solo la cera derretida; la que ardió formó gases nuevos.', { luz: [1], nota: { 1: 'incompleta' } }],
        ['La D suena a física, pero no explica la masa que falta.', { luz: [3], nota: { 3: 'suena bien' } }],
        ['La C: se formaron dióxido de carbono y vapor que se fueron.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Si la masa baja en un sistema abierto, busca qué gas se escapó.'),
      xpHaz('hoja', 'Se disuelve azúcar en agua y nada nuevo aparece; se calienta azúcar sola y queda un carbón negro. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Los dos son químicos, porque el azúcar desaparece.'], ['Disolver es químico, porque ya no se ve el azúcar.'], ['Disolver es físico; calentar hasta carbón es químico.'], ['Calentar es físico, porque solo cambia el color.']], pista: 'Pregunta en cada caso si apareció una sustancia que no estaba.' }, 'El azúcar disuelto sigue siendo azúcar; el carbón es nuevo.')],
    cierre: 'Sustancias nuevas, los mismos átomos reacomodados y la misma masa si nada se escapa.',
  });

  // Cartón de huevos, balanza con carbón (k = 2) o con hierro (k = 3).
  const paquetes = (v, K) => {
    const k = v.k || 0;
    let s = '';
    if (k >= 1) { s += `<path d="M22 150 H118 L112 166 H28Z" fill="#b9ad97" stroke="#7d7360"/>`; for (let i = 0; i < 12; i++) s += `<ellipse cx="${30 + (i % 6) * 15}" cy="${146 - Math.floor(i / 6) * 9}" rx="6.5" ry="8" fill="#f3e3c3" stroke="#c9b48c" stroke-width=".7"/>`; }
    s += X.balanza(220, 168, v.l || '0.0 g');
    if (k >= 2 && k < 3) s += `<path d="M190 146 Q220 120 250 146Z" fill="#2b2b2b"/><path d="M200 140 Q215 130 226 138" stroke="#555" fill="none"/>`;
    if (k >= 3) for (let i = 0; i < 6; i++) s += `<path d="M${194 + i * 9} 146 L${200 + i * 9} 118" stroke="#6f787e" stroke-width="4" stroke-linecap="round"/><path d="M${194 + i * 9} 146 L${200 + i * 9} 118" stroke="url(#xlb-metal)" stroke-width="2.6"/>`;
    return X.foto(s + (v.r ? X.rot(170, 34, v.r, 'oscuro') : ''), 200, 'mesa', 168);
  };

  xpAmplia('icf-cn-reacciones-2', {
    conecta: 'icf-cn-reacciones-1',
    desde: [
      ['Desde cero: contar por paquetes',
        xpMira('dibujo', 'Antes de las cuentas: los químicos cuentan átomos **por paquetes**, como los huevos por docenas. Ese paquete se llama **mol**.', { dib: paquetes, v: { k: 0, l: '0.0 g', r: '' }, alto: 200 }, [
          ['En la lección anterior viste que una ecuación se balancea contando átomos.', {}],
          ['Los huevos se cuentan por docenas: un paquete de 12.', { k: 1, r: '1 docena = 12 huevos' }],
          ['Los átomos son tantos que se cuentan por moles, un paquete gigante.', { k: 1, r: '1 mol ≈ 6 · 10²³ partículas' }],
          ['Un mol de carbono pesa 12 gramos.', { k: 2, l: '12.0 g', r: '1 mol de carbono' }],
          ['Un mol de hierro pesa casi 56 gramos: sus átomos pesan más.', { k: 3, l: '55.8 g', r: '1 mol de hierro' }],
          ['Mismo número de partículas, distinta masa: cada átomo pesa diferente.', { k: 3, l: '55.8 g', r: 'igual número, otra masa' }],
        ], 'Un mol es un paquete con el mismo número de partículas; su masa en gramos sale de sumar los átomos.'),
        xpHaz('hoja', 'Subraya lo que tienen **igual** un mol de hierro y un mol de agua.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La masa en gramos.'], ['El número de partículas.'], ['El color.']], pista: 'Una docena de huevos y una de naranjas no pesan igual. ¿Qué tienen igual?' }, 'Un mol de lo que sea tiene el mismo número de partículas.')],
    ],
    despues: [
      ['Más difícil: de gramos a gramos',
        xpMira('dibujo', 'Un paso más: te dan **gramos** de un reactivo y piden **gramos** de producto. Hay que pasar por moles: 2H₂ + O₂ → 2H₂O.', { dib: puente, v: { a: 0, r: 0, w: 0, g: 0, f: 0 }, alto: 232 }, [
          ['Hay 8 gramos de hidrógeno, H₂, que pesa 2 gramos por mol.', { a: 1 }, '$8 \\div 2 = 4$'],
          ['La receta dice: 2 de H₂ dan 2 de agua.', { r: 1 }],
          ['Entonces 4 moles de H₂ dan 4 moles de agua.', { w: 1 }],
          ['Cada mol de agua pesa 18 gramos.', { g: 1 }, '$4 \\cdot 18 = 72$'],
          ['Gramos, moles, receta y otra vez gramos.', { f: 1 }],
        ], 'Gramos a moles, la receta en moles, y de vuelta a gramos.'),
        xpHaz('fichas', 'C + O₂ → CO₂, con C = 12 y O = 16. Con 60 g de carbono, pon los moles de CO₂ y sus gramos.', { slots: fila('mol CO₂', 'g CO₂'), fichas: ['5', '220', '60', '44', '1'], meta: ['5', '220'], alto: 96, pista: 'Pasa los 60 g a moles; un mol de CO₂ pesa 44 g.' }, '$60 \\div 12 = 5$ y $5 \\cdot 44 = 220$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un estudiante calcula el oxígeno que sale al separar 54 g de agua: 2H₂O → 2H₂ + O₂. ¿En qué paso está el **error**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: un mol de agua pesa 18 g.'], ['Paso 2: 54 g de agua son 3 moles.'], ['Paso 3: 3 moles de agua dan 3 moles de O₂.'], ['Paso 4: 3 moles de O₂ pesan 96 g.']] }, [
        ['Revisa cada paso con tu propia cuenta, de arriba abajo.', {}],
        ['El paso 1 está bien: dos hidrógenos de 1 más un oxígeno de 16.', { luz: [0], nota: { 0: 'bien' } }, '$2 + 16 = 18$'],
        ['El paso 2 también: 54 entre 18.', { luz: [1], nota: { 1: 'bien' } }, '$54 \\div 18 = 3$'],
        ['El 3 copia mal la receta: 2 de agua dan solo 1 de O₂.', { luz: [2], nota: { 2: 'error' } }],
        ['El 4 hace bien su cuenta, pero arrastra el error anterior.', { luz: [3], nota: { 3: 'arrastra' } }],
      ], 'En «¿en qué paso está el error?», la respuesta es el primer paso que falla, aunque los siguientes cuadren.'),
      xpHaz('hoja', 'N₂ + 3H₂ → 2NH₃. Hay 6 moles de H₂ y nitrógeno de sobra. Subraya cuántos moles de NH₃ salen y por qué.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['6, porque sale lo mismo que entra.'], ['2, porque ese es el coeficiente.'], ['12, porque se multiplica 6 por 2.'], ['4, porque cada 3 de H₂ dan 2 de NH₃.']], pista: '6 moles de H₂ alcanzan para hacer la receta dos veces.' }, 'Receta doble: 6 de H₂ dan 4 de NH₃.')],
    cierre: 'El mol es un paquete; los coeficientes, la receta en moles; y el que se acaba primero decide.',
  });

  // Tres tubos (limón, agua, jabón) y sus tiras de tornasol; k: 1 limón, 2 jabón, 3 agua.
  const tornasol = (v, K) => {
    const k = v.k || 0;
    let s = X.gradilla(96, 166, [[0.6, 'aceite'], [0.6, 'agua'], [0.6, 'leche']]);
    [[200, 'limón', 1, '#e0473f'], [248, 'agua', 3, '#8d63b8'], [296, 'jabón', 2, '#3a64c9']].forEach(([x, et, desde, col]) => {
      s += `<rect x="${x - 7}" y="64" width="14" height="66" rx="1.5" fill="#efe6cf" stroke="#b9ab88" stroke-width=".7"/>`;
      if (k >= desde) s += `<rect x="${x - 7}" y="96" width="14" height="34" rx="1.5" fill="${col}"/>`;
      s += X.rot(x, 150, et);
    });
    return X.foto(s + (v.r ? X.rot(248, 34, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // pH mientras se agrega base (x de 0 a 20 mL): sube despacio, salta cerca de 10 mL y termina básico.
  const ph = x => 2 + 10 / (1 + Math.exp(-(x - 10) * 1.3));
  const curvaPH = (v, K) => {
    const X0 = 50, Y0 = 156, gx = x => X0 + x * 12.5, gy = p => Y0 - p * 9.6, x = Math.max(0, Math.min(20, v.x || 0));
    let h = K.l(X0, Y0, 310, Y0, 'lm') + K.l(X0, Y0, X0, 14, 'lm') + K.l(X0, gy(7), 310, gy(7), 'ls d') + K.t(X0 - 6, gy(7) + 4, '7', 's tm', 'end') + K.t(X0 - 6, gy(14) + 8, '14', 's tm', 'end') + K.t(X0 - 6, Y0 + 4, '0', 's tm', 'end') +
      K.t(180, Y0 + 18, 'base agregada (mL)', 's tm') + K.t(X0 + 4, 14, 'pH', 's tm', 'start');
    const pts = []; for (let i = 0; i <= 40; i++) { const xx = x * i / 40; pts.push([gx(xx), gy(ph(xx))]); }
    if (x > 0.05) h += K.pl(pts, 'la gr');
    h += K.c(gx(x), gy(ph(x)), 5, 'fA');
    return h + K.t(190, 196, v.t || '', 'ta');
  };

  xpAmplia('icf-cn-reacciones-3', {
    conecta: 'icf-cn-reacciones-1',
    desde: [
      ['Desde cero: ácido, básico y neutro',
        xpMira('dibujo', 'Antes del número: hay sustancias **ácidas**, **básicas** y **neutras**. Se reconocen con un papel que cambia de color, el indicador.', { dib: tornasol, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de reacciones viste que al reaccionar aparecen sustancias nuevas.', {}],
          ['El limón y el vinagre saben agrios: son ácidos.', { k: 1, r: 'ácido: agrio' }],
          ['El jabón se siente resbaloso: es una base.', { k: 2, r: 'base: resbalosa' }],
          ['El agua pura no es ni lo uno ni lo otro: es neutra.', { k: 3, r: 'neutra' }],
          ['El papel tornasol avisa: rojo con ácido, azul con base.', { k: 3, r: 'indicador' }],
          ['Nunca se prueba con la lengua: para eso está el indicador.', { k: 3, r: 'sin probar' }],
        ], 'Ácido: agrio, como el limón. Base: resbalosa, como el jabón. Neutra: el agua pura. El indicador lo muestra.'),
        xpHaz('hoja', 'Pon al margen qué es cada sustancia según su tornasol.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['ácida', 'básica'], meta: [1, 0], paras: [['Agua con cal: el papel se pone azul.'], ['Jugo de naranja: el papel se pone rojo.']], pista: 'Alguna no va ahí: rojo es ácido; azul, básico.' }, 'Azul: básica. Rojo: ácida.')],
    ],
    despues: [
      ['Más difícil: la curva de una neutralización',
        xpMira('dibujo', 'Un paso más: una gráfica muestra cómo cambia el pH mientras se agrega una base. Mira dónde empieza, dónde salta y dónde termina.', { dib: curvaPH, v: { x: 0, t: '' }, alto: 206 }, [
          ['Un vaso con ácido: el pH empieza en 2.', { x: 0, t: 'empieza ácido' }],
          ['Se agrega base poco a poco: al principio casi no sube.', { x: 8, t: 'sube despacio' }],
          ['Cerca del punto neutro, unas gotas lo hacen saltar.', { x: 10, t: 'pH 7: neutro' }],
          ['Si se sigue echando base, pasa de 7 y queda básico.', { x: 20, t: 'se pasó: básico' }],
          ['Por eso se neutraliza gota a gota, midiendo.', { x: 20, t: 'gota a gota' }],
        ], 'Al neutralizar, el pH cambia poco, salta cerca de 7 y, si sobra base, termina básico.'),
        xpHaz('hoja', 'A un limpiador de pH 12 se le agrega vinagre gota a gota. Subraya cómo cambia el pH.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Sube hasta 14.'], ['Se queda en 12.'], ['Baja y, si sobra vinagre, pasa de 7 a ácido.']], pista: 'El vinagre es ácido: ¿hacia qué lado empuja?' }, 'Ahora va al revés: de básico a neutro y luego a ácido.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una hormiga pica y deja ácido en la piel. Hay leche de magnesia (pH 10), vinagre (pH 3), agua (pH 7) y limpiador (pH 13). ¿Qué conviene aplicar?', { letras: ['A', 'B', 'C', 'D'], paras: [['Vinagre, porque es un líquido que limpia.'], ['Agua, porque neutraliza cualquier cosa.'], ['Leche de magnesia, una base suave.'], ['Limpiador, porque es la base más fuerte.']] }, [
        ['Qué se pide: algo que neutralice un ácido sin dañar la piel.', {}],
        ['La A agrega más ácido: empeora.', { luz: [0], nota: { 0: 'más ácido' } }],
        ['La B confunde diluir con neutralizar.', { luz: [1], nota: { 1: 'diluye' } }],
        ['La D sí es una base, pero tan fuerte que quema.', { luz: [3], nota: { 3: 'demasiado' } }],
        ['La C es base y suave: neutraliza sin hacer daño.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Para neutralizar se usa lo contrario, pero suave: una opción puede ser cierta y aun así peligrosa.'),
      xpHaz('hoja', 'El agua de un acuario tiene pH 8 y los peces necesitan pH 7. Subraya la acción **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Agregar bicarbonato, que es básico.'], ['Agregar sal de cocina.'], ['Esperar a que el pH llegue solo a 7.'], ['Agregar poco a poco algo ácido y medir otra vez.']], pista: 'Está básica: ¿qué la mueve hacia 7 sin pasarse?' }, 'Para bajar el pH, un ácido en pequeñas cantidades, midiendo.')],
    cierre: 'Menos de 7, ácido; más de 7, básico; cada paso es por diez, y se neutraliza con lo contrario, despacio.',
  });
}
;
//#archivo js/explora-icf-cn-10.js
// Preicfes · Ciencias Naturales, mundo 10 «Ondas, Luz y Sonido» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Onda con n vueltas, amplitud A y fase g; un corcho en x = 170.
  const onda = (v, K) => { const y = x => 80 - v.A * Math.sin(2 * Math.PI * (v.n * (x - 24) / 292 - v.g)); return K.l(24, 80, 316, 80, 'lm') + K.pl(Array.from({ length: 121 }, (_, i) => { const x = 24 + 292 * i / 120; return [x, y(x)]; }), 'la gr') + K.f(v.k, K.c(170, y(170), 8, 'ff')) + K.t(170, 160, v.t, 'ta'); };
  // Espejo: llega a g de la normal y sale a s.
  const espejo = (v, K) => { const c = [170, 140]; return K.l(40, 140, 300, 140, 'gr') + K.f(v.nn, K.l(170, 20, 170, 140, 'lm d') + K.t(178, 26, 'normal', 's tm', 'start')) + K.l(...K.at(...c, 110, 90 + v.g), ...c, 'la gr') + K.f(v.s, K.l(...c, ...K.at(...c, 110, 90 - v.g), 'lg gr')) + K.t(170, 170, v.t, 'ta'); };
  // Aire arriba, agua abajo: entra a g, sale a r.
  const agua = (v, K) => { const c = [170, 90]; return K.r(20, 90, 300, 86, 'fa', 0) + K.l(170, 14, 170, 172, 'lm d') + K.l(...K.at(...c, 84, 90 + v.g), ...c, 'gr') + K.f(v.s, K.l(...c, ...K.at(...c, 84, 270 + v.r), 'lg gr')) + K.t(30, 24, 'aire', 's tm', 'start') + K.t(30, 168, 'agua', 's tm', 'start') + K.t(170, 196, v.t, 'ta'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  // Sonido en el aire sobre una regla de 4 m (70 por metro): r rapidez, a/f frecuencia, m/l longitud, g avance, u mismo medio.
  const regla = (v, K) => {
    const L = v.l * 70, uno = x => Math.round(x * 10) / 10;
    const x0 = 40 + L * ((((0.25 + v.g) % 1) + 1) % 1);
    let h = `<g class="xv-vibra">${K.c(24, 80, 11, 'ff')}</g>` + VV.onda(40, 80, 280, 26, L, v.g, 'la gr') + VV.punto(180, 80 - 26 * Math.sin(2 * Math.PI * (140 / L - v.g)), 'fA', 5);
    h += K.l(40, 124, 320, 124, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(40 + 70 * k, 118, 40 + 70 * k, 130, 'lm') + K.t(40 + 70 * k, 144, `${k} m`, 's tm')).join('');
    h += K.f(v.r, VV.flecha(40, 20, 132, 20, 'la gr', { fluye: true }) + K.t(142, 25, 'rapidez', 's ta', 'start'));
    h += K.f(v.m, K.l(x0, 46, x0 + L, 46, 'lg') + K.l(x0, 41, x0, 52, 'lg') + K.l(x0 + L, 41, x0 + L, 52, 'lg') + K.t(x0 + L / 2, 40, `${uno(v.l)} m`, 's tg'));
    h += K.f(v.r, VV.chip(62, 172, '340 m/s', 'fa') + K.t(112, 177, '=', 'b')) + K.f(v.m, VV.chip(160, 172, `${uno(v.l)} m`, 'fg') + K.t(208, 177, '×', 'b')) +
      K.f(v.a, VV.chip(262, 172, `${Math.round(340 / v.l)} Hz`, 'ff'));
    return h + K.f(v.u, VV.chip(170, 210, 'mismo medio, misma rapidez', 'fa'));
  };
  // El eco: el pulso sale (t de 0 a 0.5), rebota en la pared y vuelve (hasta 1).
  const eco = (v, K) => {
    const ida = v.t <= 0.5, px = ida ? 58 + 456 * v.t : 286 - 456 * (v.t - 0.5);
    let h = VV.suelo(130, 14, 326) + K.c(34, 78, 10, 'fa') + K.l(34, 88, 34, 112) + K.l(34, 112, 24, 129) + K.l(34, 112, 44, 129) + K.l(34, 96, 48, 92) +
      K.r(300, 36, 24, 94, 'fc', 3) + [54, 74, 94, 114].map(y => K.l(300, y, 324, y, 'ls')).join('');
    if (v.t > 0.01) h += [12, 20, 28].map(r => (ida ? K.arc(px - 14, 98, r, -38, 38, 'la gr') : K.arc(px + 14, 98, r, 142, 218, 'lg gr'))).join('');
    h += K.t(170, 20, `t = ${(Math.round(v.t * 10) / 10).toFixed(1)} s`, 'b ta');
    h += K.f(v.r, VV.flecha(62, 50, 290, 50, 'la gr', { fluye: true }) + VV.flecha(290, 66, 62, 66, 'lg gr', { fluye: true }) + K.t(170, 154, 'recorrido: 340 m', 'tg'));
    h += K.f(v.i, K.t(176, 43, 'ida', 's ta') + K.t(176, 83, 'vuelta', 's tg'));
    h += K.f(v.d, K.cota(34, 168, 300, 168, 'distancia a la pared: 170 m', 'ta'));
    return h + K.f(v.b, VV.onda(44, 212, 96, 3, 24, v.b, 'la') + K.p([[66, 202], [118, 202], [106, 214], [78, 214]], 'fa') + K.l(92, 202, 92, 193) +
      [10, 19].map(r => K.arc(92, 216, r, 230, 310, 'lg gr')).join('') + K.t(92, 253, 'barcos', 's tm') +
      `<g class="xv-flota">${K.p([[240, 214], [214, 202], [224, 214], [218, 222], [234, 218]], 'fc') + K.p([[240, 214], [266, 202], [256, 214], [262, 222], [246, 218]], 'fc') + K.c(240, 215, 7, 'fc')}</g>` +
      [14, 22].map(r => K.arc(266, 218, r, -35, 35, 'lg gr')).join('') + K.t(246, 253, 'murciélagos', 's tm'));
  };

  xpLec('icf-cn-ondas-1', [
    ['Viaja la energía',
      xpMira('dibujo', 'Empecemos por la idea: la onda **viaja**; la materia **vibra** y se queda.', { dib: onda, v: { n: 3, A: 34, g: 0, k: 0, t: '' }, alto: 172 }, [
        ['Una onda avanza por el agua.', { g: 1 }],
        ['Hay un corcho flotando.', { k: 1 }],
        ['Cuando pasa la cresta, sube.', { g: 1.25, t: 'sube y baja' }],
        ['Después baja, en el mismo sitio.', { g: 1.75 }],
        ['Lo que avanzó fue la energía.', { t: 'viaja la energía' }],
      ], 'Viaja la energía, no la materia.'),
      xpHaz('hoja', 'En un estadio, la gente hace «la ola» sin moverse de su puesto. Subraya lo que viaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las personas'], ['El movimiento que pasa de uno a otro'], ['Las sillas']], pista: '¿Alguien cambia de puesto?' }, 'La perturbación pasa; cada quien se queda.')],
    ['Medir una onda',
      xpMira('dibujo', 'Segunda idea: **amplitud**, **longitud** y **frecuencia** son medidas distintas.', { dib: onda, v: { n: 2, A: 20, g: 0, k: 0, t: '' }, alto: 172 }, [
        ['De cresta a cresta: la longitud de onda.', { t: 'longitud: cresta a cresta' }],
        ['Si crece la altura, crece la amplitud.', { A: 46, t: 'más amplitud: más fuerte' }],
        ['Si hay más crestas, la longitud es menor.', { A: 30, n: 5, t: 'menos longitud' }],
        ['La frecuencia cuenta vibraciones por segundo.', { t: 'frecuencia en hertz' }],
        ['El periodo es lo que tarda una.', {}, '$T = \\tfrac{1}{f}$'],
      ], 'Altura, distancia y cuántas por segundo.'),
      xpHaz('fichas', 'Un punto vibra 30 veces en 6 s. Pon la frecuencia (Hz) y el periodo (s).', { slots: fila('frecuencia', 'periodo'), fichas: ['5', '0.2', '6', '30', '2'], meta: ['5', '0.2'], alto: 96, pista: 'Divide las vibraciones entre los segundos.' }, '$30 \\div 6 = 5$ Hz y $1 \\div 5 = 0.2$ s.')],
    ['La rapidez',
      xpMira('dibujo', 'Tercera idea: **rapidez = longitud por frecuencia**, y la pone el **medio**.', { dib: regla, v: { r: 0, a: 0, f: 170, m: 0, l: 2, g: 0, u: 0 }, alto: 230 }, [
        ['En el aire el sonido va a 340.', { r: 1, g: 1 }],
        ['Con 170 vibraciones por segundo…', { a: 1, g: 2 }],
        ['…cada onda mide dos metros.', { m: 1, g: 3 }, '$2 \\cdot 170 = 340$'],
        ['Con el doble de frecuencia mediría uno.', { f: 340, l: 1, g: 4 }, '$1 \\cdot 340 = 340$'],
        ['La rapidez no cambió: el medio es el mismo.', { u: 1, g: 5 }],
      ], 'Si una sube, la otra baja.'),
      xpHaz('fichas', 'Una ola viaja a 6 m/s con longitud de 3 m. Pon la frecuencia, y la longitud si la frecuencia sube a 6 Hz.', { slots: fila('frecuencia', 'nueva longitud'), fichas: ['2', '1', '18', '3', '6'], meta: ['2', '1'], alto: 96, pista: 'El producto debe dar 6.' }, '$3 \\cdot 2 = 6$ y $1 \\cdot 6 = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En el mismo aire, un pito agudo y un tambor grave. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El pito llega primero'], ['El tambor llega primero'], ['Llegan a la vez, si suenan juntos y a igual distancia']], pista: '¿Quién pone la rapidez?' }, 'El medio pone la rapidez: es la misma.')],
  ], 'Energía, medidas y rapidez.');

  xpLec('icf-cn-ondas-2', [
    ['Rebotar',
      xpMira('dibujo', 'Empecemos por la idea: en la **reflexión** sale con el **mismo ángulo**.', { dib: espejo, v: { g: 30, nn: 0, s: 0, t: '' }, alto: 180 }, [
        ['Un rayo llega a un espejo.', {}],
        ['La normal es perpendicular al espejo.', { nn: 1 }],
        ['Sale al otro lado, con el mismo ángulo.', { s: 1, t: '30° y 30°' }],
        ['Si llega más inclinado, sale más inclinado.', { g: 60, t: '60° y 60°' }],
        ['Los ángulos se miden desde la normal.', {}],
      ], 'El ángulo que llega es igual al que sale.'),
      xpHaz('fichas', 'Un rayo llega a 25° de la normal. Pon el ángulo de salida y el que hay entre los dos rayos.', { slots: fila('sale', 'entre los dos'), fichas: ['25', '50', '65', '90', '130'], meta: ['25', '50'], alto: 96, pista: 'La normal está en medio de los dos.' }, '25° a cada lado: 50°.')],
    ['El eco',
      xpMira('dibujo', 'Segunda idea: el **eco** recorre **ida y vuelta**.', { dib: eco, v: { t: 0, r: 0, i: 0, d: 0, b: 0 }, alto: 260 }, [
        ['El eco vuelve en un segundo.', { t: 1 }],
        ['El sonido recorrió 340 metros.', { r: 1 }],
        ['Pero fue y volvió.', { i: 1 }],
        ['La pared está a la mitad.', { d: 1 }, '$340 \\div 2 = 170$'],
        ['Así miden los barcos y los murciélagos.', { b: 1 }],
      ], 'Recorrido entre dos.'),
      xpHaz('fichas', 'En el agua (1 500 m/s) el eco vuelve en 2 s. Pon el recorrido y la profundidad, en metros.', { slots: fila('recorrido', 'profundidad'), fichas: ['3 000', '1 500', '750', '6 000', '2'], meta: ['3 000', '1 500'], alto: 96, pista: 'Multiplica y después parte en dos.' }, '$1\\,500 \\cdot 2 = 3\\,000$; la mitad, 1 500.')],
    ['Doblarse',
      xpMira('dibujo', 'Tercera idea: en la **refracción** cambia la rapidez y, si entra inclinada, la **dirección**.', { dib: agua, v: { g: 50, r: 35, s: 0, t: '' }, alto: 206 }, [
        ['Un rayo llega inclinado al agua.', {}],
        ['En el agua va más despacio.', { t: 'más despacio' }],
        ['Por eso se acerca a la normal.', { s: 1, t: 'se acerca a la normal' }],
        ['Si llega derecho, no se desvía.', { g: 0, r: 0, t: 'derecho: sin desvío' }],
        ['Al salir al aire ocurre lo contrario.', { g: 50, r: 35, t: 'al salir, se aleja' }],
      ], 'Más despacio, se acerca; más rápido, se aleja.'),
      xpHaz('hoja', 'La luz sale inclinada de un diamante al aire, donde va más rápido. Subraya lo que hace.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Se aleja de la normal'], ['Se acerca a la normal'], ['Cambia de color']], pista: '¿Va más rápido o más despacio al salir?' }, 'Al ir más rápido se aleja de la normal.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué fenómeno hace posible cada cosa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['reflexión total', 'refracción', 'absorción'], meta: [1, 0, 2], paras: [['Una lupa que agranda'], ['La luz que viaja por una fibra óptica'], ['Un estudio de grabación con espumas, sin eco']], pista: 'Alguna no va ahí: ¿se dobla, rebota adentro o se queda?' }, 'Se dobla, rebota toda adentro y se queda en la espuma.')],
  ], 'Rebotar, volver y doblarse.');
}
;
//#archivo js/explora-icf-cn-10-pasos.js
// Preicfes · Ciencias Naturales, mundo 10 «Ondas, Luz y Sonido», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const r2 = x => Math.round(x * 100) / 100;

  // Un sonido de 500 Hz pasa del aire al agua, a escala: 0.68 m son 22 de largo y 3 m son 97 (spec 2026-11-30-explicaciones-vivas).
  const dosMedios = (v, K) => {
    const pts = [], fin = Math.min(320, v.fr), mod = x => ((x % 1) + 1) % 1;
    for (let x = 40; x <= fin + 0.01; x += x < 170 ? 1.5 : 3) {
      const u = x < 170 ? (x - 40) / 22 : 130 / 22 + (x - 170) / 97;
      pts.push([x, 82 - 24 * Math.sin(2 * Math.PI * (u - v.g))]);
    }
    const xa = 84 + 22 * mod(0.25 + v.g), xw = Math.min(223, 170 + 97 * mod(0.25 + v.g - 130 / 22));
    const cota = (x, w, rot, cx) => K.l(x, 122, x + w, 122, 'lg') + K.l(x, 117, x, 127, 'lg') + K.l(x + w, 117, x + w, 127, 'lg') + K.t(cx, 145, rot, 's tg');
    let h = K.r(170, 30, 160, 102, 'fa', 4) + K.t(105, 19, 'aire', 's tm') + K.t(250, 19, 'agua', 's ta') + VV.curva(pts, 'lg gr') +
      `<g class="xv-vibra">${K.p([[10, 72], [20, 72], [36, 58], [36, 106], [20, 92], [10, 92]], 'fc')}</g>`;
    h += K.f(v.p, `<circle class="xl lf gr xv-late" cx="24" cy="82" r="22"/>`);
    h += K.f(v.l, cota(xa, 22, '0.68 m', xa + 11) + cota(xw, 97, '3 m', xw + 48));
    h += K.f(v.a, VV.chip(105, 166, '500 Hz', 'ff')) + K.f(v.q, VV.chip(250, 166, '500 Hz', 'ff')) + K.f(v.p, K.t(177, 172, '=', 'b tf'));
    h += K.f(v.l, VV.chip(105, 198, '340 m/s', 'fa') + VV.chip(250, 198, '1 500 m/s', 'fa'));
    return h + K.f(v.s, VV.chip(170, 232, 'cambian v y λ; la f se queda', 'fg'));
  };

  // Una persona sacude una cuerda atada a un poste: la onda llega hasta f (0 a 1), amplitud A, fase g; una cinta roja en x = 200.
  const cuerda = (v, K) => {
    const A = v.A || 0, f = v.f || 0, g = v.g || 0, x0 = 50, x1 = 306, fr = x0 + f * (x1 - x0);
    const y = x => (x > fr ? 120 : 120 - A * Math.sin(2 * Math.PI * ((x - x0) / 86 - g)) * Math.min(1, (fr - x) / 30 + 0.2));
    const pts = Array.from({ length: 97 }, (_, i) => { const x = x0 + (x1 - x0) * i / 96; return `${r2(x)},${r2(y(x))}`; }).join(' ');
    const s = `<rect x="304" y="52" width="10" height="118" rx="2" fill="#7a5230"/><rect x="304" y="52" width="3" height="118" fill="#a5764a"/>` + X.persona(38, 170, 1, '#3f6fb5') +
      `<polyline points="${pts}" stroke="#000" stroke-opacity=".25" stroke-width="5" fill="none"/><polyline points="${pts}" stroke="#c9934f" stroke-width="3" fill="none"/>` +
      `<rect x="196" y="${r2(y(200) - 7)}" width="8" height="14" rx="2" fill="#e8434f" stroke="#a51f2a" stroke-width=".7"/>`;
    return X.foto(s + (v.r ? X.rot(170, 30, v.r, 'oscuro') : ''), 200, 'campo', 170);
  };

  xpAmplia('icf-cn-ondas-1', {
    conecta: 'icf-cn-energia-1',
    desde: [
      ['Desde cero: qué es una onda',
        xpMira('dibujo', 'Antes de medir: una **onda** es una perturbación que viaja y lleva energía de un lugar a otro. Mírala en una cuerda.', { dib: cuerda, v: { f: 0, A: 0, g: 0, r: '' }, alto: 200 }, [
          ['En la lección de energía viste que la energía pasa de una forma a otra.', {}],
          ['Sacude una cuerda atada a un poste: la mano sube y baja.', { f: 0.3, A: 22, g: 0.5, r: 'la mano vibra' }],
          ['La forma avanza hacia el poste: eso es una onda.', { f: 1, A: 22, g: 1.5, r: 'avanza la onda' }],
          ['La cinta roja solo sube y baja: no viaja con la onda.', { f: 1, A: 22, g: 2.5, r: 'la cuerda se queda' }],
          ['Lo más alto es la cresta y lo más bajo, el valle.', { f: 1, A: 22, g: 3, r: 'cresta y valle' }],
          ['La cuerda es el medio: el material por donde pasa la onda.', { f: 1, A: 22, g: 3.5, r: 'el medio: la cuerda' }],
        ], 'Onda: viaja la perturbación con su energía; el medio solo vibra en su sitio.'),
        xpHaz('hoja', 'Subraya qué es el **medio** de una onda.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El material por donde pasa, como la cuerda o el aire.'], ['El punto más alto de la onda.'], ['La mitad de la cuerda.']], pista: 'El medio es lo que vibra para que la onda pueda pasar.' }, 'Cuerda, agua o aire: el medio.')],
    ],
    despues: [
      ['Más difícil: cuando la onda cambia de medio',
        xpMira('dibujo', 'Un paso más: si una onda pasa del aire al agua, algo se queda y algo cambia. Eso es justo lo que suelen preguntar.', { dib: dosMedios, v: { fr: 40, g: 0, a: 0, q: 0, p: 0, l: 0, s: 0 }, alto: 250 }, [
          ['Un parlante vibra 500 veces por segundo en el aire.', { fr: 170, g: 1, a: 1 }],
          ['El sonido entra al agua y sigue con 500 Hz.', { fr: 320, g: 2, q: 1 }],
          ['La frecuencia no cambia: la decide quien vibra.', { p: 1, g: 3 }],
          ['En el agua va más rápido, así que cada onda es más larga.', { l: 1, g: 4 }, '$3 \\cdot 500 = 1\\,500$'],
          ['Rapidez y longitud cambian juntas; la frecuencia se queda.', { s: 1, g: 5 }],
        ], 'Al cambiar de medio, la frecuencia se queda; cambian la rapidez y la longitud de onda.'),
        xpHaz('hoja', 'Una onda de 10 Hz pasa de una cuerda gruesa (2 m/s) a una delgada (6 m/s). Subraya su frecuencia en la delgada.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['10 Hz'], ['30 Hz'], ['3.3 Hz']], pista: 'La mano que vibra no cambió.' }, 'Sigue en 10 Hz; su longitud pasa de 0.2 m a 0.6 m.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el mismo aire, se duplica la frecuencia de un parlante. ¿Qué pasa con su sonido? Mira por qué cada opción falsa engaña.', { letras: ['A', 'B', 'C', 'D'], paras: [['La rapidez se duplica, porque vibra más rápido.'], ['La amplitud se duplica y suena más fuerte.'], ['La longitud se duplica, porque van juntas.'], ['La longitud de onda baja a la mitad y la rapidez no cambia.']] }, [
        ['Primero: el medio es el mismo, así que la rapidez es la misma.', {}],
        ['La A confunde vibrar más seguido con viajar más rápido.', { luz: [0], nota: { 0: 'confunde' } }],
        ['La B mezcla frecuencia con amplitud: el tono no es el volumen.', { luz: [1], nota: { 1: 'otra medida' } }],
        ['La C invierte: si una sube, la otra baja.', { luz: [2], nota: { 2: 'invierte' } }],
        ['La D: rapidez fija, frecuencia doble, longitud a la mitad.', { luz: [3], nota: { 3: 'sirve' } }, '$v = \\lambda \\cdot f$'],
      ], 'Con el mismo medio la rapidez no cambia: si la frecuencia sube, la longitud de onda baja.'),
      xpHaz('hoja', 'Un sonido se oye más fuerte, pero con el mismo tono. Subraya lo que **cambió**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La frecuencia.'], ['La rapidez en el aire.'], ['La amplitud.'], ['La longitud de onda.']], pista: 'El tono, agudo o grave, depende de la frecuencia. ¿Qué medida es el volumen?' }, 'Más fuerte es más amplitud; el tono sigue igual.')],
    cierre: 'La onda lleva energía; la frecuencia la pone quien vibra, la rapidez el medio, y $v = \\lambda f$.',
  });

  // Pecera con agua (superficie en y = 90). Un rayo de linterna llega a (150, 90): s lo dibuja, re rebota, w entra doblado,
  // nn la normal, d el camino que habría seguido sin doblarse.
  const pecera = (v, K) => {
    const rayo = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="#ff4b4b" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="#ff3030" stroke-width="2.2" stroke-linecap="round"/>`;
    const s0 = v.s || 0;
    let s = `<rect x="86" y="90" width="208" height="76" fill="url(#xlb-l-agua)" opacity=".75"/><rect x="86" y="60" width="208" height="106" fill="url(#xlb-vidrio)" stroke="#5d7684" stroke-width="1.6"/>` + X.pez(250, 136, 0.8);
    s += `<g transform="rotate(30 34 26)"><rect x="14" y="18" width="40" height="16" rx="4" fill="#2f3539"/><rect x="50" y="15" width="8" height="22" rx="2" fill="url(#xlb-metal)"/></g>`;
    if ((v.d || 0) > 0.01) s += `<line x1="150" y1="90" x2="278" y2="150" stroke="#9aa3a8" stroke-width="1.6" stroke-dasharray="4 4" opacity="${r2(v.d)}"/>`;
    if ((v.nn || 0) > 0.01) s += `<line x1="150" y1="40" x2="150" y2="164" stroke="#ffffff" stroke-width="1.4" stroke-dasharray="5 4" opacity="${r2(v.nn)}"/>`;
    if (s0 > 0.01) s += rayo(52, 44, 52 + 98 * s0, 44 + 46 * s0);
    if ((v.re || 0) > 0.01) s += rayo(150, 90, 150 + 98 * v.re, 90 - 46 * v.re);
    if ((v.w || 0) > 0.01) s += rayo(150, 90, 150 + 63 * v.w, 90 + 68 * v.w);
    return X.foto(s + (v.r ? X.rot(246, 30, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // Del agua (abajo) al aire (arriba): un rayo sale de (60, 168) con ángulo g desde la normal; pasado el límite, rebota.
  const atrapa = (v, K) => {
    const g = v.g * Math.PI / 180, hx = 60 + 78 * Math.tan(g), hy = 90, sn = 1.33 * Math.sin(g), sale = sn < 1;
    let h = K.r(10, 90, 320, 86, 'fa', 0) + K.t(18, 22, 'aire', 's tm', 'start') + K.t(18, 166, 'agua', 's tm', 'start') + K.l(hx, 26, hx, 170, 'lm d') +
      K.l(60, 168, hx, hy, 'la gr');
    if (sale) { const r = Math.asin(sn); h += K.l(hx, hy, hx + 70 * Math.sin(r), hy - 70 * Math.cos(r), 'lg gr'); }
    else h += K.l(hx, hy, hx + 70 * Math.sin(g), hy + 70 * Math.cos(g), 'lg gr');
    return h + K.t(170, 190, v.t || (sale ? 'sale al aire' : 'no sale: rebota toda'), 'ta');
  };

  xpAmplia('icf-cn-ondas-2', {
    conecta: 'icf-cn-ondas-1',
    desde: [
      ['Desde cero: la luz cambia de camino',
        xpMira('dibujo', 'Antes de los ángulos: la luz va en línea recta hasta que llega a otro material. Ahí puede **rebotar**, **doblarse** o las dos.', { dib: pecera, v: { s: 0, re: 0, w: 0, nn: 0, d: 0, r: '' }, alto: 200 }, [
          ['En la lección anterior viste que la rapidez de una onda la pone el medio.', {}],
          ['La luz también es una onda, y viaja en línea recta.', { s: 1 }],
          ['Al llegar al agua, una parte rebota: es la reflexión.', { s: 1, re: 1, r: 'reflexión: rebota' }],
          ['Otra parte entra y se dobla: es la refracción.', { s: 1, re: 1, w: 1, r: 'refracción: se dobla' }],
          ['La normal es una línea imaginaria, perpendicular a la superficie.', { s: 1, re: 1, w: 1, nn: 1, r: 'la normal' }],
          ['Sin doblarse, la luz habría seguido la línea gris.', { s: 1, re: 1, w: 1, nn: 1, d: 1, r: 'se acercó a la normal' }],
        ], 'Reflexión: rebota. Refracción: entra a otro medio y se dobla. Los ángulos se miden desde la normal.'),
        xpHaz('hoja', 'Pon al margen qué le pasa a la luz en cada caso.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['reflexión', 'refracción'], meta: [1, 0], paras: [['El fondo de una piscina parece menos hondo.'], ['Ves tu cara en una vitrina oscura.']], pista: 'Alguna no va ahí: ¿la luz cambia de medio o se devuelve?' }, 'La piscina: refracción. La vitrina: reflexión.')],
    ],
    despues: [
      ['Más difícil: la luz atrapada',
        xpMira('dibujo', 'Un paso más: cuando la luz va del agua al aire, se aleja de la normal. Si está muy inclinada, pasa algo curioso: no sale.', { dib: atrapa, v: { g: 20, t: '' }, alto: 204 }, [
          ['Ahora la luz sale del agua hacia el aire, al revés que antes.', { g: 20, t: 'sale y se aleja de la normal' }],
          ['Con más inclinación, sale más tendida.', { g: 40, t: 'sale más tendida' }],
          ['Hay un ángulo límite, cerca de 49° en el agua: sale casi rasante.', { g: 48, t: 'casi rasante' }],
          ['Más inclinada que eso, no sale: rebota toda adentro.', { g: 60, t: 'reflexión total' }],
          ['Así viaja la luz por una fibra óptica, rebotando sin escaparse.', { g: 65, t: 'fibra óptica' }],
        ], 'Del agua al aire, pasado el ángulo límite, la luz no sale: se refleja toda. Así funciona la fibra óptica.'),
        xpHaz('dibujo', 'Arrastra el ángulo hasta que la luz quede **atrapada** en el agua.', { dib: atrapa, v: { g: 20, t: '' }, manijas: [{ k: 'g', min: 10, max: 70, paso: 5, et: 'ángulo con la normal' }], cumple: v => v.g >= 50, sol: { g: 60 }, alto: 250, pista: 'Inclínala más allá del ángulo límite, unos 49°.' }, 'Pasado el ángulo límite, rebota toda adentro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un estudiante mide en un espejo el ángulo con que llega la luz y con el que sale: 20° y 20°, 35° y 35°, 50° y 50°. ¿Qué concluye bien?', { letras: ['A', 'B', 'C', 'D'], paras: [['La luz se vuelve más lenta al tocar el espejo.'], ['Con más ángulo, la luz rebota con más fuerza.'], ['Pasa igual en el agua y en cualquier material.'], ['El ángulo de salida es igual al de llegada.']] }, [
        ['Mira solo lo que midió: dos ángulos en cada intento.', {}],
        ['La A habla de rapidez, que nadie midió.', { luz: [0], nota: { 0: 'sin dato' } }],
        ['La B inventa una «fuerza» del rebote.', { luz: [1], nota: { 1: 'sin dato' } }],
        ['La C generaliza a materiales que no se probaron.', { luz: [2], nota: { 2: 'generaliza' } }],
        ['La D dice justo lo que muestran los tres pares.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Una conclusión válida no va más allá de lo que se midió.'),
      xpHaz('hoja', 'Un delfín oye el eco de un pez 0.04 s después de chillar. En el agua el sonido va a 1 500 m/s. Subraya a qué distancia está el pez.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['60 m, porque 1 500 · 0.04.'], ['30 m, porque el sonido fue y volvió.'], ['37 500 m, porque 1 500 ÷ 0.04.'], ['15 m, porque es la cuarta parte.']], pista: 'El tiempo del eco cuenta la ida y la vuelta.' }, '$1\\,500 \\cdot 0.04 = 60$ m de recorrido: el pez está a 30 m.')],
    cierre: 'La luz rebota con el mismo ángulo, se dobla al cambiar de rapidez y, muy inclinada, queda atrapada.',
  });
}
;
//#archivo js/explora-icf-cn-11.js
// Preicfes · Ciencias Naturales, mundos 11 «Gases y Disoluciones» y 12 «Electricidad y Magnetismo» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const puntos = (K, x, y, w, h, n) => Array.from({ length: n }, (_, i) => K.c(x + 8 + ((i * 37) % 97) / 97 * (w - 16), y + 8 + ((i * 59) % 83) / 83 * (h - 16), 3.2, 'ff')).join('');
  // Émbolo con volumen w (0 a 1).
  const emb = (v, K) => { const w = 230 * v.w; return K.r(40, 30, 250, 76, 'fn', 4) + K.r(40, 30, w, 76, 'fa', 2) + puntos(K, 40, 30, w, 76, 18) + K.r(40 + w, 26, 10, 84, 'fk', 2) + K.t(170, 140, v.t, 'ta'); };
  const globo = (v, K) => K.c(170, 76, v.r, 'fa') + K.l(170, 76 + v.r, 170, 148, 'lm') + K.t(170, 168, v.t, 'ta');
  // Vaso con 16 granos de 1 g; n·5 son los litros (26 de alto cada uno): s señala el soluto, d marca los litros, c los cuenta,
  // o pone al lado un vaso pequeño con menos soluto y más concentrado.
  const vaso = (v, K) => {
    const litros = v.n * 5, alto = litros * 26;
    let h = K.r(70, 170 - alto, 100, alto, 'fa', 0) + K.pl([[70, 46], [70, 170], [170, 170], [170, 46]], 'gr') +
      Array.from({ length: 16 }, (_, i) => K.c(78 + ((i * 0.618 + 0.1) % 1) * 84, 170 - (i + 0.5) / 16 * alto, 2.8, 'fF')).join('') + K.t(120, 26, v.t, 'ta');
    for (let L = 1; L <= Math.floor(litros + 0.01); L++) {
      const y = 170 - 26 * L;
      h += K.f(v.d, K.l(70, y, 170, y, 'lm d') + K.t(62, y + 4, `${L} L`, 's tm', 'end') + K.t(178, y + 18, `${Math.round(16 / litros)} g`, 's tg', 'start'));
    }
    h += K.f(v.d, K.t(120, 196, `16 ÷ ${Math.round(litros)} = ${Math.round(160 / litros) / 10} g/L`, 'tg'));
    h += K.f(v.s, VV.chip(264, 92, 'soluto', 'ff') + VV.flecha(236, 104, 160, 146, 'lf gr', { fluye: true }));
    h += K.f(v.c, VV.chip(120, 222, 'soluto: 16 g, igual', 'ff'));
    return h + K.f(v.o, K.r(236, 148, 60, 22, 'fa', 0) + K.pl([[236, 124], [236, 170], [296, 170], [296, 124]], 'gr') +
      Array.from({ length: 8 }, (_, i) => K.c(242 + ((i * 0.618 + 0.1) % 1) * 48, 170 - (i + 0.5) / 8 * 22, 2.8, 'fF')).join('') +
      K.t(266, 114, '8 g en 0.5 L', 's') + K.t(266, 196, '16 g/L', 'tg'));
  };
  const pila = (K, x, y) => K.l(x - 10, y, x + 10, y, 'gr') + K.l(x - 5, y + 8, x + 5, y + 8, 'gr'), bom = (K, x, y, on) => K.c(x, y, 13, on > 0.5 ? 'ff' : 'fc') + K.l(x - 6, y - 6, x + 6, y + 6, 'lm') + K.l(x - 6, y + 6, x + 6, y - 6, 'lm');
  // Serie (p = 0) o paralelo (p = 1) con dos bombillos; a y b prendidos.
  const circ = (v, K) => (v.p < 0.5 ? K.pl([[70, 70], [70, 24], [270, 24], [270, 120], [70, 120], [70, 78]], 'gr') + bom(K, 130, 24, v.a) + bom(K, 210, 24, v.b) : K.pl([[70, 70], [70, 24], [270, 24], [270, 120], [70, 120], [70, 78]], 'gr') + K.l(170, 24, 170, 120, 'gr') + bom(K, 170, 72, v.a) + bom(K, 270, 72, v.b)) + pila(K, 70, 70) + K.t(170, 154, v.t, 'ta');
  const cargas = (v, K) => { const x = v.d / 2; return K.c(170 - x, 70, 20, v.s > 0 ? 'ff' : 'fa') + K.t(170 - x, 76, v.s > 0 ? '+' : '−', 'b') + K.c(170 + x, 70, 20, 'fa') + K.t(170 + x, 76, '−', 'b') + K.l(170 - x, 110, 170 - x + (v.s > 0 ? 1 : -1) * v.f, 110, 'la gr') + K.l(170 + x, 110, 170 + x - (v.s > 0 ? 1 : -1) * v.f, 110, 'la gr') + K.t(170, 148, v.t, 'ta'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const r1 = x => Math.round(x * 10) / 10, clip = x => Math.max(0, Math.min(1, x));
  // Una llama con su punto más caliente, centrada en (x, y).
  const llama = (x, y, k = 1) => [['ff', k, 0], ['fg', k * 0.5, 4]].map(([t, e, b]) => {
    const X = a => Math.round((x + a * e) * 10) / 10, Y = a => Math.round((y + b + a * e) * 10) / 10;
    return `<path class="xf ${t}" d="M${X(0)} ${Y(-14)} Q${X(14)} ${Y(0)} ${X(8)} ${Y(8)} Q${X(0)} ${Y(13)} ${X(-8)} ${Y(8)} Q${X(-14)} ${Y(0)} ${X(0)} ${Y(-14)}Z"/>`;
  }).join('');
  // Circuito de 9 V: r resistencia (dientes), i corriente (electrones), o abierto, g avance de los electrones.
  const ohm = (v, K) => {
    const abierto = v.o > 0.5, pasa = v.i > 0.3 && !abierto, cable = pasa ? 'lg xv-fluye' : 'lm', n = Math.round(v.r);
    let z = [[270, 62]];
    for (let k = 0; k < n; k++) z.push([260, 62 + 66 * (k + 0.25) / n], [280, 62 + 66 * (k + 0.75) / n]);
    z.push([270, 128]);
    let h = K.pl([[70, 86], [70, 40], [270, 40], [270, 62]], cable) + K.pl(z, 'lf gr') + K.pl([[270, 128], [270, 150], [196, 150]], cable) +
      K.pl([[144, 150], [70, 150], [70, 100]], cable) + K.l(54, 86, 86, 86, 'gr') + K.l(61, 100, 79, 100, 'gr') +
      K.l(144, 150, abierto ? 188 : 196, abierto ? 128 : 150, 'gr') + K.c(144, 150, 3.5, 'fk') + K.c(196, 150, 3.5, 'fk');
    const punto = s => { const d = ((s % 620) + 620) % 620; return d < 200 ? [70 + d, 40] : d < 310 ? [270, 40 + d - 200] : d < 510 ? [270 - (d - 310), 150] : [70, 150 - (d - 510)]; };
    const quieto = Array.from({ length: 12 }, (_, k) => punto(k * 620 / 12 + 24)).filter(q => !(q[0] === 70 && q[1] > 78 && q[1] < 108) && !(q[1] === 150 && q[0] > 136 && q[0] < 204));
    if (abierto) h += K.f(v.o, quieto.map(q => K.c(q[0], q[1], 3.5, 'fM')).join(''));
    else for (let k = 0; k < Math.round(v.i * 4); k++) {
      const q = punto((k / Math.round(v.i * 4) + v.g) * 620);
      if (!(q[0] === 70 && q[1] > 78 && q[1] < 108)) h += K.c(q[0], q[1], 4, 'fG');
    }
    h += K.f(v.p, K.t(30, 99, '9 V', 'b tg')) + (n > 0 ? K.t(310, 101, `${n} Ω`, 'b tf') : '');
    h += K.f(v.c, VV.num(170, 100, abierto || n < 1 ? 0 : r1(9 / n), 'A', 'ta') + K.t(170, 122, 'corriente', 's tm'));
    return h + K.f(v.c, K.t(170, 184, abierto ? 'abierto: no pasa corriente' : n > 4 ? '9 V ÷ 6 Ω' : '9 V ÷ 3 Ω', abierto ? 'tf' : 'b'));
  };
  // Energía como área: potencia hacia arriba, horas hacia la derecha. El horno (600 W · 2 h) y 100 W durante 12 h.
  const area = (v, K) => {
    const E = VV.ejes(52, 190, 220, 130, { xmax: 12, ymax: 650, xp: 2, yp: 200, xl: 'horas', yl: 'W' }), w = E.px(v.t) - 52;
    let h = E.h + (v.p > 1 ? K.r(52, E.py(v.p), w, 190 - E.py(v.p), 'fa', 2) : '');
    h += K.f(v.k, K.r(52, E.py(500), w, 190 - E.py(500), 'fg', 2) + K.t(96, 134, '1 kWh', 'tg', 'start'));
    h += K.f(v.e, K.t(96, 96, '1 200 Wh', 'ta', 'start'));
    h += K.f(v.q, K.r(204, 40, 106, 58, 'fc', 8) + K.t(257, 60, 'recibo', 's tm') + K.t(257, 86, '1.2 kWh', 'b tg'));
    h += K.f(v.l, K.r(52, E.py(100), 220, 190 - E.py(100), 'ff', 2) + K.t(220, 162, '100 W · 12 h', 's tf') + K.t(220, 136, 'misma energía', 's tf'));
    return h + K.t(170, 20, v.r, 'ta');
  };
  // Imanes: se atraen o se repelen (g separación, f el de la derecha volteado), uno partido (m, k) y metales (j, h, q).
  const imanes = (v, K) => {
    const iman = (x, y, w, a, b, alto = 28) => K.r(x, y, w / 2, alto, a === 'N' ? 'ff' : 'fa', 3) + K.r(x + w / 2, y, w / 2, alto, b === 'N' ? 'ff' : 'fa', 3) +
      K.t(x + w / 4, y + alto / 2 + 5, a) + K.t(x + 3 * w / 4, y + alto / 2 + 5, b);
    const xd = 170 + v.g / 2, giro = Math.abs(1 - 2 * v.f);   // el de la derecha se voltea
    let h = iman(170 - v.g / 2 - 70, 14, 70, 'S', 'N') + (giro > 0.7 ? iman(xd + 35 * (1 - giro), 14, 70 * giro, v.f > 0.5 ? 'N' : 'S', v.f > 0.5 ? 'S' : 'N')
      : K.r(xd + 35 * (1 - giro), 14, Math.max(4, 70 * giro), 28, 'fc', 3));
    h += K.f(v.a * clip(1 - 2 * v.f), VV.flecha(70, 60, 126, 60, 'lg gr', { fluye: true }) + VV.flecha(270, 60, 214, 60, 'lg gr', { fluye: true }) + K.t(170, 64, 'se atraen', 's tg'));
    h += K.f(clip(2 * v.f - 1), VV.flecha(126, 60, 70, 60, 'lf gr', { fluye: true }) + VV.flecha(214, 60, 270, 60, 'lf gr', { fluye: true }) + K.t(170, 64, 'se repelen', 's tf'));
    h += K.f(v.m, v.k < 0.5 ? iman(100, 84, 140, 'N', 'S') : iman(100 - 52 * (v.k - 0.5), 84, 68, 'N', 'S') + iman(172 + 52 * (v.k - 0.5), 84, 68, 'N', 'S') +
      K.f(2 * v.k - 1, K.t(170, 130, 'dos imanes completos', 's tm')));
    const x = K.lerp(196, 118, v.h);
    h += K.f(v.j, iman(14, 168, 60, 'S', 'N') + VV.chip(x, 154, 'hierro', 'fg') + VV.chip(x, 181, 'níquel', 'fg') + VV.chip(x, 208, 'cobalto', 'fg') + K.t(118, 237, 'atrae', 's tg'));
    return h + K.f(v.q, VV.chip(270, 163, 'cobre', 'fc') + VV.chip(270, 195, 'aluminio', 'fc') + K.t(270, 237, 'no atrae', 's tm'));
  };
  // Ida: un clavo con corriente atrae (a, s clips). Vuelta: un imán que se mueve (m) prende un bombillo (b); g, el generador.
  const bobina = (v, K) => {
    const n = Math.round(v.n), fin = 118 + (n - 1) * 14, ac = v.c > 0.5 ? 'la xv-fluye' : 'lm';
    let h = K.r(80, 34, 10, 28, 'fc', 2) + K.r(90, 42, 150, 12, 'fc', 2) + K.p([[240, 42], [257, 48], [240, 54]], 'fc') +
      Array.from({ length: n }, (_, k) => K.l(110 + k * 14, 36, 118 + k * 14, 60, 'lg gr')).join('') +
      K.pl([[60, 84], [110, 84], [110, 60]], ac) + K.pl([[52, 84], [30, 84], [30, 24], [fin, 24], [fin, 36]], ac) + K.l(52, 74, 52, 94, 'gr') + K.l(60, 79, 60, 89, 'gr');
    [[276, 78, 252, 36], [300, 78, 258, 54], [264, 82, 262, 30], [292, 84, 270, 46]].forEach(([x0, y0, x1, y1], i) => {
      const f = i < 2 ? v.a : v.s;
      h += K.f(v.c, K.r(K.lerp(x0, x1, f), K.lerp(y0, y1, f), 9, 18, 'fn', 5));
    });
    h += K.f(v.c, K.t(298, 22, 'electroimán', 's tg')) + K.l(14, 108, 326, 108, 'ls');
    let abajo = Array.from({ length: 5 }, (_, k) => `<ellipse class="xl lg" cx="${184 + 8 * k}" cy="160" rx="7" ry="25"/>`).join('') +
      K.pl([[184, 185], [184, 200], [292, 200], [292, 173]], 'lm') + K.pl([[216, 135], [216, 124], [292, 124], [292, 147]], 'lm') +
      K.f(v.b, K.c(292, 160, 24, 'fg sn')) + K.c(292, 160, 13, 'fc') + K.f(v.b, K.c(292, 160, 13, 'fG'));
    const x = K.lerp(66, 156, v.m);
    // Mientras hay corriente, el imán va y viene: quieto no habría luz.
    abajo += K.f(1 - v.g, `<g class="xv-vaiven" style="--a:${v.b > 0.5 && v.q < 0.5 ? 16 : 0}px">` + K.r(x - 32, 150, 32, 20, 'fa', 2) + K.r(x, 150, 32, 20, 'ff', 2) + K.t(x - 16, 165, 'S', 's') + K.t(x + 16, 165, 'N', 's') + '</g>');
    abajo += K.f(v.b * (1 - v.g), VV.flecha(78, 190, 140, 190, 'la gr', { fluye: true }));
    abajo += K.f(1 - v.g, K.t(66, 130, 'inducción', 's tg')) + K.f(v.q * clip(1 - 2 * v.g), K.t(130, 228, 'imán quieto: no hay luz', 's tm'));
    abajo += K.f(v.g, K.l(98, 170, 180, 162, 'lm gr') + K.c(72, 172, 27, 'fn') +
      `<g class="xv-gira" style="--t:2s">${[0, 45, 90, 135].map(g => K.l(...K.at(72, 172, 26, g), ...K.at(72, 172, 26, g + 180), 'la')).join('')}</g>` +
      VV.particulas(34, 114, 40, 26, 6, { tono: 'fa', r: 3, t: 0.8, a: 10 }) + `<g class="xv-gira" style="--t:1.4s">${K.r(180, 154, 20, 12, 'ff', 2) + K.r(200, 154, 20, 12, 'fa', 2)}</g>` +
      K.f(clip(2 * v.g - 1), K.t(150, 228, 'generador de una represa', 's ta')));
    return h + K.f(v.i, abajo);
  };
  // Lata rígida: T en kelvin y P en atmósferas siguen la proporción 300 K → 2 atm; n partículas; f fuego.
  const lata = (v, K) => {
    const t = v.T < 375 ? 1.9 : v.T < 525 ? 1.3 : 0.8, alto = v.T / 600 * 106, P = 2 * (v.T / 300) * (v.n / 10);
    let h = K.r(145, 30, 30, 10, 'fk', 2) + K.r(90, 40, 140, 120, 'fc', 14) + `<rect class="xl gr" x="90" y="40" width="140" height="120" rx="14"/>` +
      VV.particulas(98, 48, 124, 104, 10, { tono: 'fa', r: 5, t, a: 22 }) + K.f((v.n - 10) / 5, VV.particulas(102, 52, 116, 96, 5, { tono: 'fa', r: 5, t, a: 22, semilla: 9 }));
    h += K.r(34, 42, 12, 118, 'fc', 6) + K.r(35, 158 - alto, 10, alto, 'ff sn', 4) + K.c(40, 168, 12, 'fF') + K.t(40, 28, `${Math.round(v.T)} K`, 's tf');
    h += K.l(230, 90, 252, 90, 'lm gr') + K.c(284, 90, 32, 'fc') + [1, 2, 3, 4].map(p => K.l(...K.at(284, 90, 27, 210 - p * 48), ...K.at(284, 90, 32, 210 - p * 48), 'lm')).join('') +
      K.l(284, 90, ...K.at(284, 90, 25, 210 - P * 48), 'lg gr') + K.c(284, 90, 3.5, 'fk') + K.t(284, 142, `${r1(P)} atm`, 'tg');
    h += K.f(v.l * (1 - v.e), K.t(160, 21, 'volumen fijo', 's tm'));
    h += K.f(v.f, `<g class="xv-late">${[122, 160, 198].map(x => llama(x, 178, 1.15)).join('')}</g>` + K.t(160, 210, '¡puede reventar!', 'tf'));
    return h + K.f(v.e, K.t(160, 212, 'P · V = n · R · T', 'b ta'));
  };
  // Dilución: 12 g de soluto; V litros (54 de alto cada uno).
  const diluye = (v, K) => {
    const alto = v.V * 54;
    let h = K.r(90, 200 - alto, 80, alto, 'fa', 0) + K.f(v.b, K.r(90, 38, 80, 108, 'fg', 0)) + K.pl([[90, 28], [90, 200], [170, 200], [170, 28]], 'gr');
    for (let L = 1; L <= 3; L++) h += K.l(82, 200 - 54 * L, 90, 200 - 54 * L, 'lm') + K.t(76, 204 - 54 * L, `${L} L`, 's tm', 'end') + K.f(v.p, K.t(178, 231 - 54 * L, '4 g', 's tg', 'start'));
    for (let i = 0; i < 12; i++) h += K.c(98 + ((i * 0.618) % 1) * 64, 200 - (i + 0.5) / 12 * alto, 3.5, 'fF');
    h += K.f(v.a, K.t(130, 19, `${r1(v.V)} L a ${r1(12 / v.V)} g/L`, 'ta') + K.t(130, 220, '12 g de soluto', 's tf'));
    h += K.f(v.m, VV.chip(272, 20, 'meta: 4 g/L', 'fg'));
    h += K.f(v.b, K.l(214, 40, 214, 143, 'lg') + K.l(209, 40, 219, 40, 'lg') + K.l(209, 143, 219, 143, 'lg') + K.t(224, 96, 'se agregan 2 L', 's tg', 'start') +
      K.l(214, 149, 214, 199, 'la') + K.l(209, 149, 219, 149, 'la') + K.l(209, 199, 219, 199, 'la') + K.t(224, 178, 'había 1 L', 's ta', 'start'));
    return h + K.f(v.f, VV.chip(262, 226, 'final: 3 L', 'ff'));
  };
  // Tres cambios en una disolución: evaporar (a), agregar soluto (b) y servir (c); m ppm; z la dosis con un cero de más.
  const tresCambios = (v, K) => {
    const vaso = (x, w) => K.pl([[x - w / 2, 50], [x - w / 2, 122], [x + w / 2, 122], [x + w / 2, 50]], 'gr');
    const sitio = (x, w, alto, i, n) => [x - w / 2 + 8 + ((i * 0.618 + 0.1) % 1) * (w - 16), 122 - (i + 0.5) / n * alto];
    let h = K.t(54, 18, 'evaporar', 's') + K.t(164, 18, 'agregar soluto', 's') + K.t(276, 18, 'servir', 's');
    const a = 60 - 30 * v.a;
    h += K.r(24, 122 - a, 60, a, 'fa', 0) + vaso(54, 60) + Array.from({ length: 8 }, (_, i) => K.c(...sitio(54, 60, a, i, 8), 3.5, 'fF')).join('') +
      K.f(v.a, VV.particulas(28, 24, 52, 34, 8, { tono: 'fa', r: 3, t: 1.1, a: 9 }));
    h += K.r(134, 62, 60, 60, 'fa', 0) + vaso(164, 60) + Array.from({ length: 8 }, (_, i) => K.c(...sitio(164, 60, 60, i, 8), 3.5, 'fF')).join('') +
      K.f(v.b, Array.from({ length: 8 }, (_, i) => K.c(142 + ((i * 0.618 + 0.55) % 1) * 44, K.lerp(32, 122 - (i + 0.95) / 8 * 60, v.b), 3.5, 'fF')).join(''));
    const c = 60 - 30 * v.c;
    h += K.r(222, 122 - c, 60, c, 'fa', 0) + vaso(252, 60) + K.f(v.c, K.r(290, 122 - 45 * v.c, 40, 45 * v.c, 'fa', 0) + K.pl([[290, 68], [290, 122], [330, 122], [330, 68]], 'gr'));
    for (let i = 0; i < 4; i++) {
      h += K.c(...sitio(252, 60, 30, i, 4), 3.5, 'fF');
      const de = [sitio(252, 60, 30, i + 4, 4)[0], sitio(252, 60, 30, i, 4)[1]], al = sitio(310, 40, 45, i, 4);
      h += K.c(K.lerp(de[0], al[0], v.c), K.lerp(de[1] - 30 * (1 - v.c), al[1], v.c), 3.5, 'fF');
    }
    h += K.f(v.a, VV.chip(54, 144, 'sube', 'ff')) + K.f(v.b, VV.chip(164, 144, 'sube', 'ff')) + K.f(v.c, VV.chip(276, 144, 'igual', 'fa'));
    h += K.f(v.m, VV.chip(170, 178, '1 ppm = 1 mg por kg', 'fg'));
    return h + K.f(v.z, VV.barra(60, 213, 220, 12, v.z * 0.1, 'fa', 'dosis indicada', '5 mg') + VV.barra(60, 244, 220, 12, v.z, 'ff', 'con un cero de más', '50 mg'));
  };

  xpLec('icf-cn-gases-1', [
    ['Boyle',
      xpMira('dibujo', 'Empecemos por la idea: con la **misma temperatura**, presión por volumen **no cambia**.', { dib: emb, v: { w: 1, t: '12 L a 1 atm' }, alto: 152 }, [
        ['El gas ocupa doce litros.', {}],
        ['Sus partículas chocan con las paredes.', {}],
        ['A la mitad, chocan el doble de seguido.', { w: 0.5, t: '6 L a 2 atm' }, '$12 \\cdot 1 = 6 \\cdot 2$'],
        ['A la cuarta parte, cuatro veces.', { w: 0.25, t: '3 L a 4 atm' }, '$3 \\cdot 4 = 12$'],
        ['El producto siempre es el mismo.', {}],
      ], 'Menos volumen, más presión.'),
      xpHaz('fichas', 'Un gas ocupa 10 L a 3 atm. Pon el producto y el volumen a 5 atm.', { slots: fila('producto', 'litros'), fichas: ['30', '6', '15', '50', '2'], meta: ['30', '6'], alto: 96, pista: 'Multiplica y después divide entre 5.' }, '$10 \\cdot 3 = 30$ y $30 \\div 5 = 6$.')],
    ['Charles',
      xpMira('dibujo', 'Segunda idea: con la **misma presión**, el volumen sigue a los **kelvin**.', { dib: globo, v: { r: 40, t: '200 K: 4 L' }, alto: 178 }, [
        ['Un globo a doscientos kelvin.', {}],
        ['Al calentarlo, sus partículas empujan más.', { r: 46, t: '300 K: 6 L' }, '$\\tfrac{4}{200} = \\tfrac{6}{300}$'],
        ['Con el doble de kelvin, el doble de volumen.', { r: 50, t: '400 K: 8 L' }],
        ['Para pasar de Celsius se suman 273.', {}, '$27 + 273 = 300$'],
        ['En Celsius la proporción no vale.', {}],
      ], 'Volumen y kelvin, en proporción.'),
      xpHaz('fichas', 'Pon 7 °C en kelvin, y el volumen de 5 L a 280 K si pasa a 560 K.', { slots: fila('kelvin', 'litros'), fichas: ['280', '10', '266', '2.5', '7'], meta: ['280', '10'], alto: 96, pista: 'Suma 273; los kelvin se duplican.' }, '$7 + 273 = 280$; el doble de 5 es 10.')],
    ['Recipiente rígido',
      xpMira('dibujo', 'Tercera idea: si el **volumen** no cambia, la **presión** sigue a los kelvin.', { dib: lata, v: { T: 300, P: 2, n: 10, f: 0, e: 0, l: 0 }, alto: 224 }, [
        ['La lata no puede crecer.', { l: 1 }],
        ['Con 1.5 veces los kelvin, 1.5 veces la presión.', { T: 450, P: 3 }, '$2 \\cdot 1.5 = 3$'],
        ['Por eso no se arroja al fuego.', { T: 600, P: 4, f: 1 }],
        ['Al inflar entran más partículas.', { T: 300, P: 3, n: 15, f: 0 }],
        ['Una sola ecuación lo reúne todo.', { e: 1 }],
      ], 'Mira qué queda fijo.'),
      xpHaz('hoja', 'Pon al margen qué queda fijo.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['el volumen', 'la temperatura'], meta: [1, 0], paras: [['Se empuja despacio una jeringa tapada'], ['Se calienta un tanque de acero cerrado']], pista: 'Alguna no va ahí: ¿cambia el tamaño o el calor?' }, 'Despacio, la temperatura no cambia; el acero no crece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una llanta a 2 atm y 300 K se calienta a 330 K sin cambiar de tamaño. Subraya su presión.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['1.8 atm'], ['2.2 atm'], ['32 atm']], pista: 'Los kelvin subieron un 10 %.' }, '$2 \\cdot 1.1 = 2.2$.')],
  ], 'Boyle, Charles y lo que queda fijo.');

  xpLec('icf-cn-gases-2', [
    ['Soluto y disolución',
      xpMira('dibujo', 'Empecemos por la idea: la concentración compara el **soluto** con la **disolución**.', { dib: vaso, v: { s: 0, n: 0.4, d: 0, c: 0, o: 0, t: '16 g en 2 L' }, alto: 238 }, [
        ['Los puntos son el soluto.', { s: 1 }],
        ['Dieciséis gramos en dos litros.', { s: 0, d: 1 }, '$16 \\div 2 = 8$ g/L'],
        ['Si hay más agua, están más separados.', { n: 0.8, t: '16 g en 4 L' }, '$16 \\div 4 = 4$ g/L'],
        ['El soluto es el mismo.', { c: 1 }],
        ['Mucho soluto no es lo mismo que concentrado.', { o: 1 }],
      ], 'Soluto entre disolución.'),
      xpHaz('fichas', 'Pon la concentración de 18 g en 3 L, y el porcentaje de 4 g en 80 g de disolución.', { slots: fila('g/L', '%'), fichas: ['6', '5', '54', '4', '20'], meta: ['6', '5'], alto: 96, pista: 'Divide en los dos casos.' }, '$18 \\div 3 = 6$ y $4 \\div 80 = 5\\%$.')],
    ['Diluir',
      xpMira('dibujo', 'Segunda idea: al **diluir**, concentración por volumen **no cambia**.', { dib: diluye, v: { V: 1, a: 0, m: 0, p: 0, b: 0, f: 0 }, alto: 244 }, [
        ['Un litro a doce gramos por litro.', { a: 1 }],
        ['Se quiere a cuatro gramos por litro.', { m: 1 }],
        ['Los doce gramos llenan tres litros.', { V: 3, p: 1 }, '$12 \\div 4 = 3$'],
        ['Se agregan dos, no tres.', { b: 1 }, '$3 - 1 = 2$'],
        ['Ojo: el volumen final no es lo agregado.', { f: 1 }],
      ], 'Gramos iguales; resta lo que ya había.'),
      xpHaz('fichas', '3 L a 8 g/L se llevan a 2 g/L. Pon el volumen final y el agua que se agrega.', { slots: fila('final (L)', 'agua (L)'), fichas: ['12', '9', '24', '8', '3'], meta: ['12', '9'], alto: 96, pista: 'Hay 24 g.' }, '$24 \\div 2 = 12$ y $12 - 3 = 9$.')],
    ['Otras cosas que se hacen',
      xpMira('dibujo', 'Tercera idea: **evaporar** concentra; **sacar** un poco no cambia nada.', { dib: tresCambios, v: { a: 0, b: 0, c: 0, m: 0, z: 0 }, alto: 260 }, [
        ['Menos agua, mismo soluto.', { a: 1 }],
        ['Más soluto, casi el mismo volumen.', { b: 1 }],
        ['Sale soluto y sale agua por igual.', { c: 1 }],
        ['Para cantidades mínimas: partes por millón.', { m: 1 }],
        ['En un remedio, un cero de más importa.', { z: 1 }],
      ], 'Pregunta qué salió y qué entró.'),
      xpHaz('hoja', 'De 1 L a 6 g/L se evapora medio litro de agua. Subraya la nueva concentración.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['3 g/L'], ['6 g/L'], ['12 g/L']], pista: 'Los 6 g quedan en medio litro.' }, '$6 \\div 0.5 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un agua tiene 5 mg de cloro en 4 kg; lo permitido es hasta 2 ppm. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cumple: 1.25 ppm'], ['No cumple: 5 ppm'], ['No cumple: 20 ppm']], pista: 'Divide los miligramos entre los kilogramos.' }, '$5 \\div 4 = 1.25$.')],
  ], 'Soluto entre disolución, diluir y lo que cambia.');

  xpLec('icf-cn-electrico-1', [
    ['Ohm',
      xpMira('dibujo', 'Empecemos por la idea: **voltaje = corriente · resistencia**.', { dib: ohm, v: { p: 0, r: 0, i: 0, c: 0, o: 0, g: 0 }, alto: 196 }, [
        ['La pila empuja con nueve voltios.', { p: 1 }],
        ['La resistencia se opone: tres ohmios.', { r: 3 }],
        ['Entonces pasan tres amperios.', { i: 3, c: 1, g: 0.4 }, '$9 \\div 3 = 3$'],
        ['Con el doble de resistencia, la mitad.', { r: 6, i: 1.5, g: 0.6 }, '$9 \\div 6 = 1.5$'],
        ['Sin camino cerrado no pasa nada.', { o: 1, i: 0 }],
      ], 'Corriente es voltaje entre resistencia.'),
      xpHaz('fichas', 'Pon la corriente de 20 V en 5 Ω, y el voltaje que hace pasar 3 A por 7 Ω.', { slots: fila('corriente', 'voltaje'), fichas: ['4 A', '21 V', '100 A', '10 V', '2 A'], meta: ['4 A', '21 V'], alto: 96, pista: 'Divide en la primera y multiplica en la segunda.' }, '$20 \\div 5 = 4$ y $3 \\cdot 7 = 21$.')],
    ['Serie y paralelo',
      xpMira('dibujo', 'Segunda idea: en **serie** hay un camino; en **paralelo**, varios.', { dib: circ, v: { p: 0, a: 1, b: 1, t: 'en serie' }, alto: 164 }, [
        ['Dos bombillos en el mismo camino.', {}],
        ['Si uno se quema, se corta el camino.', { a: 0, b: 0, t: 'se apagan los dos' }],
        ['Ahora cada uno tiene el suyo.', { p: 1, a: 1, b: 1, t: 'en paralelo' }],
        ['Si uno se quema, el otro sigue.', { a: 0, t: 'el otro sigue' }],
        ['En serie se suman las resistencias.', {}, '$4 + 6 = 10$ Ω'],
      ], 'Serie: un camino. Paralelo: varios.'),
      xpHaz('fichas', '6 V en paralelo a dos resistencias de 3 Ω. Pon la corriente de cada rama y la total.', { slots: fila('cada rama', 'total'), fichas: ['2 A', '4 A', '1 A', '6 A', '3 A'], meta: ['2 A', '4 A'], alto: 96, pista: 'Cada una recibe los 6 V.' }, '$6 \\div 3 = 2$ y $2 + 2 = 4$.')],
    ['Potencia',
      xpMira('dibujo', 'Tercera idea: **potencia = voltaje · corriente**; la energía es potencia por **tiempo**.', { dib: area, v: { p: 0, t: 0.35, e: 0, k: 0, q: 0, l: 0, r: '' }, alto: 228 }, [
        ['Un horno pequeño usa esto.', { p: 600, r: '120 V · 5 A = 600 W' }],
        ['En dos horas gasta esta energía.', { t: 2, e: 1, r: '600 W · 2 h = 1 200 Wh' }],
        ['Mil vatios hora son un kilovatio hora.', { k: 1, r: '1 000 Wh = 1 kWh' }],
        ['Eso se paga en el recibo.', { q: 1, r: 'recibo: se cobran kWh' }],
        ['Poca potencia por mucho tiempo también suma.', { l: 1, r: '100 W · 12 h = 1 200 Wh' }],
      ], 'Vatios por horas.'),
      xpHaz('fichas', 'Un televisor de 80 W encendido 5 h. Pon los Wh y los kWh.', { slots: fila('Wh', 'kWh'), fichas: ['400', '0.4', '16', '4', '40'], meta: ['400', '0.4'], alto: 96, pista: 'Multiplica y después divide entre mil.' }, '$80 \\cdot 5 = 400$ Wh.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En serie, 12 V con 2 Ω y 4 Ω. Subraya el voltaje de la resistencia de **4 Ω**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 V'], ['8 V'], ['4 V']], pista: 'Halla primero la corriente.' }, '$12 \\div 6 = 2$ A y $2 \\cdot 4 = 8$ V.')],
  ], 'Ohm, caminos y vatios por horas.');

  xpLec('icf-cn-electrico-2', [
    ['Cargas',
      xpMira('dibujo', 'Empecemos por la idea: iguales se **repelen**, distintas se **atraen**; y la **distancia** importa mucho.', { dib: cargas, v: { d: 160, s: -1, f: 9, t: '' }, alto: 158 }, [
        ['Dos cargas negativas se repelen.', { t: 'iguales: se repelen' }],
        ['Una positiva y una negativa se atraen.', { s: 1, t: 'distintas: se atraen' }],
        ['Al acercarse, la fuerza crece.', { d: 80, f: 36, t: 'a la mitad: 4 veces más' }],
        ['Al alejarse, baja con el cuadrado.', { d: 200, f: 5.8, t: 'más lejos, menos' }],
        ['La carga no se crea: pasa de un cuerpo a otro.', {}],
      ], 'Al doble de lejos, la cuarta parte.'),
      xpHaz('fichas', 'Dos cargas se atraen con fuerza 100. Pon la fuerza al doble de distancia y con una carga tres veces mayor.', { slots: fila('doble distancia', 'carga · 3'), fichas: ['25', '300', '50', '900', '200'], meta: ['25', '300'], alto: 96, pista: 'La distancia, al cuadrado; la carga, no.' }, '$100 \\div 4 = 25$ y $100 \\cdot 3 = 300$.')],
    ['Imanes',
      xpMira('dibujo', 'Segunda idea: todo imán tiene **dos polos**, aunque se parta.', { dib: imanes, v: { g: 70, a: 0, f: 0, m: 0, k: 0, j: 0, h: 0, q: 0 }, alto: 244 }, [
        ['Los polos distintos se buscan.', { g: 4, a: 1 }],
        ['Polos iguales se rechazan.', { f: 1, g: 110 }],
        ['Al partirlo salen dos imanes completos.', { m: 1, k: 1 }],
        ['Atrae solo algunos metales.', { j: 1, h: 1 }],
        ['Y deja quietos a otros.', { q: 1 }],
      ], 'Dos polos, siempre.'),
      xpHaz('hoja', 'Subraya lo que un imán **sí** atrae.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Alambre de cobre'], ['Papel de aluminio'], ['Puntilla de hierro']], pista: 'No atrae todos los metales.' }, 'El hierro sí; cobre y aluminio, no.')],
    ['De ida y vuelta',
      xpMira('dibujo', 'Tercera idea: la **corriente** produce magnetismo y el **imán que se mueve**, corriente.', { dib: bobina, v: { c: 0, n: 4, a: 0, s: 0, i: 0, m: 0, b: 0, q: 0, g: 0 }, alto: 238 }, [
        ['Con corriente, el clavo atrae.', { c: 1, a: 1 }],
        ['Con más vueltas de cable es más fuerte.', { n: 8, s: 1 }],
        ['Al mover el imán aparece corriente.', { i: 1, m: 1, b: 1 }],
        ['Si se queda quieto, no.', { b: 0, q: 1 }],
        ['Así se produce casi toda la electricidad.', { g: 1, b: 1 }],
      ], 'Ida: electroimán. Vuelta: inducción.'),
      xpHaz('hoja', 'Pon al margen qué ocurre.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['inducción', 'electroimán'], meta: [1, 0], paras: [['Una cerradura que se abre con un botón y corriente'], ['Una bicicleta cuya rueda mueve un imán y prende una luz']], pista: 'Alguna no va ahí: ¿entra corriente o sale corriente?' }, 'La cerradura recibe corriente; la bicicleta la produce.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un imán quieto dentro de una bobina no prende la luz. Subraya qué hay que hacer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Mover el imán'], ['Enfriar la bobina'], ['Pintar el imán']], pista: 'La corriente aparece con un cambio.' }, 'Al moverlo aparece corriente.')],
  ], 'Cargas, polos, y de ida y vuelta.');
}
;
//#archivo js/explora-icf-cn-11-pasos.js
// Preicfes · Ciencias Naturales, mundos 11 «Gases y Disoluciones» y 12 «Electricidad y Magnetismo», paso a paso (spec
// 2026-11-28-preicfes-paso-a-paso): cada explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo
// pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const r2 = x => Math.round(x * 100) / 100;

  // Tres circuitos con bombillos iguales: uno, dos en serie y dos en paralelo (spec 2026-11-30-explicaciones-vivas).
  const brillo = (v, K) => {
    const luz = (x, y, b) => K.f(b, K.c(x, y, 20, 'fg sn')) + K.c(x, y, 11, 'fc') + K.f(b, K.c(x, y, 11, 'fG'));
    const caja = (c, tit) => K.t(c, 18, tit, 's') + K.pl([[c - 4, 120], [c - 40, 120], [c - 40, 54], [c + 40, 54], [c + 40, 120], [c + 4, 120]], 'lm') +
      K.l(c - 4, 110, c - 4, 130, 'gr') + K.l(c + 4, 114, c + 4, 126, 'gr');
    const barra = (c, f, rot) => VV.barra(c - 36, 152, 72, 12, f, 'fa', 'corriente') + K.t(c, 182, rot, 's ta');
    let h = caja(60, 'un bombillo') + luz(60, 54, v.a) + K.f(v.a, barra(60, 0.5, 'la normal'));
    h += K.f(v.b, caja(170, 'serie') + luz(150, 54, v.b * 0.38) + luz(190, 54, v.b * 0.38) + barra(170, 0.25, 'la mitad'));
    h += K.f(v.c, caja(280, 'paralelo') + K.l(240, 88, 320, 88, 'lm') + luz(280, 54, v.c) + luz(280, 88, v.c));
    h += K.f(v.w, K.t(307, 48, 'V', 's tg') + K.t(307, 82, 'V', 's tg')) + K.f(v.d, barra(280, 1, 'el doble'));
    return h + K.f(v.h, `<rect class="xl lg gr xv-late" x="232" y="28" width="96" height="108" rx="12"/>` + VV.chip(170, 214, 'en las casas: en paralelo', 'fg'));
  };
  // La brújula y la Tierra: a el ángulo de la aguja, q polos que se atraen, e el imán de la Tierra, k un imán que se acerca.
  const brujula = (v, K) => {
    const c = [86, 104], A = (r, g) => K.at(c[0], c[1], r, g), pn = K.at(...A(24, v.a), 13, v.a + 90);
    let h = K.c(256, 116, 62, 'fo') + K.t(256, 46, 'norte geográfico', 's tm') + K.c(c[0], c[1], 44, 'fc') +
      [0, 90, 180, 270].map(g => K.l(...A(39, g), ...A(44, g), 'lm')).join('') +
      K.p([A(37, v.a), A(7, v.a + 90), A(7, v.a - 90)], 'fF') + K.p([A(37, v.a + 180), A(7, v.a + 90), A(7, v.a - 90)], 'fA') + K.c(c[0], c[1], 3, 'fk') + K.t(pn[0], pn[1] + 4, 'N', 's tf');
    h += K.f(v.n, VV.flecha(86, 56, 86, 40, 'lg gr', { fluye: true }) + K.t(86, 32, 'al norte', 's tg'));
    h += K.f(v.q, VV.chip(222, 205, 'N', 'ff') + VV.chip(290, 205, 'S', 'fa') + VV.flecha(238, 205, 251, 205, 'lg gr') + VV.flecha(274, 205, 261, 205, 'lg gr') + K.t(256, 234, 'se atraen', 's tg'));
    h += K.f(v.e, K.r(243, 70, 26, 46, 'fa', 3) + K.r(243, 116, 26, 46, 'ff', 3) + K.t(256, 97, 'S') + K.t(256, 144, 'N') + K.t(256, 22, 'aquí: polo S magnético', 's ta'));
    const y = K.lerp(184, 158, v.k);
    return h + K.f(v.k, K.r(75, y, 22, 28, 'fa', 3) + K.r(75, y + 28, 22, 28, 'ff', 3) + K.t(86, y + 19, 'S', 's') + K.t(86, y + 47, 'N', 's'));
  };
  // Mezclar: 1 L a 10 g/L y 1 L a 4 g/L caen en un solo recipiente (m); r la recta de concentraciones; s la suma tachada.
  const mezcla = (v, K) => {
    const vaso = (x, w, y, alto) => K.pl([[x - w / 2, y - alto], [x - w / 2, y], [x + w / 2, y], [x + w / 2, y - alto]], 'gr');
    const baja = 50 * (1 - v.m);
    let h = K.t(70, 17, '1 L a 10 g/L', 's ta') + K.t(270, 17, '1 L a 4 g/L', 's tg') + K.r(40, 82 - baja, 60, baja, 'fa', 0) + K.r(240, 82 - baja, 60, baja, 'fg', 0) +
      vaso(70, 60, 82, 56) + vaso(270, 60, 82, 56) + K.r(110, 178 - 50 * v.m, 120, 50 * v.m, 'fa', 0) + vaso(170, 120, 178, 62);
    for (let i = 0; i < 14; i++) {
      const izq = i < 10, n = izq ? i : i - 10, tot = izq ? 10 : 4;
      const x0 = (izq ? 70 : 270) - 22 + ((n * 0.618 + 0.1) % 1) * 44, y0 = 82 - (n + 0.5) / tot * 50;
      const j = (i * 5) % 14, x1 = 118 + ((j * 0.618 + 0.1) % 1) * 104, y1 = 178 - (j + 0.5) / 14 * 50;
      h += K.c(K.lerp(x0, x1, v.m), K.lerp(y0, y1, v.m), 3.2, izq ? 'fA' : 'fG');
    }
    h += K.f(v.a, K.t(70, 100, '10 g', 's ta') + K.t(270, 100, '4 g', 's tg')) + K.f(v.m, K.t(170, 199, v.l > 0.5 ? '14 g en 2 L' : '14 g', 'b'));
    const px = c => 30 + c * 20;
    h += K.f(v.r, K.l(30, 228, 316, 228, 'lm') + [0, 4, 7, 10, 14].map(c => K.l(px(c), 224, px(c), 232, 'lm') + K.t(px(c), 247, c, 's tm')).join('') +
      K.c(px(4), 228, 5, 'fG') + K.c(px(10), 228, 5, 'fA') + VV.punto(px(7), 228, 'fF', 6) + K.t(170, 216, 'mezcla: 7 g/L', 's tf'));
    return h + K.f(v.s, K.l(303, 221, 317, 235, 'lf gr') + K.l(303, 235, 317, 221, 'lf gr') + K.t(326, 214, '14: no', 's tf', 'end'));
  };

  // Balón con partículas adentro (n: más partículas, p: más inflado, c: choques marcados) y un inflador.
  const balon = (v, K) => {
    const p = v.p || 0, R = 34 + p * 10, cx = 210, cy = 128 - p * 6, n = 8 + Math.round((v.n || 0) * 10);
    let s = `<rect x="58" y="96" width="22" height="70" rx="4" fill="url(#xlb-metal)" stroke="#4d565c"/><rect x="66" y="70" width="6" height="28" fill="#5b646a"/><rect x="50" y="64" width="38" height="8" rx="3" fill="#2f3539"/><rect x="50" y="162" width="38" height="6" rx="2" fill="#2f3539"/>` +
      `<path d="M80 150 C120 160 140 150 ${cx - R + 2} ${r2(cy + 10)}" stroke="#2f3539" stroke-width="3" fill="none"/>` +
      `<circle cx="${cx}" cy="${r2(cy)}" r="${r2(R)}" fill="#f7f7f5" stroke="#5b646a" stroke-width="1.5"/>`;
    [[0, 0], [-0.55, -0.45], [0.55, -0.45], [-0.6, 0.5], [0.6, 0.5]].forEach(([a, b]) => { const x = cx + a * R, y = cy + b * R, q = R * 0.2; s += `<path d="M${r2(x)} ${r2(y - q)} L${r2(x + q)} ${r2(y - q * 0.3)} L${r2(x + q * 0.6)} ${r2(y + q * 0.8)} L${r2(x - q * 0.6)} ${r2(y + q * 0.8)} L${r2(x - q)} ${r2(y - q * 0.3)}Z" fill="#2b2f33" opacity=".85"/>`; });
    for (let i = 0; i < n; i++) { const a = i * 2.4, d = R * 0.78 * Math.sqrt((i + 0.5) / n); s += `<circle cx="${r2(cx + d * Math.cos(a))}" cy="${r2(cy + d * Math.sin(a))}" r="3.4" fill="#3a6fd6" stroke="#fff" stroke-width=".8"/>`; }
    if ((v.c || 0) > 0.5) [30, 110, 200, 290].forEach(g => { const a = g * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); s += `<circle cx="${r2(x)}" cy="${r2(y)}" r="5" fill="none" stroke="#ff9b1a" stroke-width="2"/>`; });
    return X.foto(s + (v.r ? X.rot(190, 30, v.r, 'oscuro') : ''), 200, 'campo', 172);
  };
  // Presión contra volumen a temperatura fija: n puntos, c la curva P = 12 / V, mal la recta que no sirve.
  const PV = [[12, 1], [6, 2], [3, 4], [2, 6]];
  const hiper = (v, K) => {
    const X0 = 50, Y0 = 156, gx = V => X0 + V * 20, gy = P => Y0 - P * 20;
    let h = K.l(X0, Y0, 320, Y0, 'lm') + K.l(X0, Y0, X0, 14, 'lm') + K.t(X0 + 8, Y0 - 6, 'volumen (L)', 's tm', 'start') + K.t(X0 + 4, 16, 'presión (atm)', 's tm', 'start');
    [2, 6, 12].forEach(V => { h += K.t(gx(V), Y0 + 14, V, 's tm'); }); [1, 2, 4, 6].forEach(P => { h += K.t(X0 - 6, gy(P) + 4, P, 's tm', 'end'); });
    if ((v.c || 0) > 0.01) h += K.f(v.c, K.pl(Array.from({ length: 41 }, (_, i) => { const V = 1.8 + i * 11.2 / 40; return [gx(V), gy(12 / V)]; }), 'la gr'));
    if ((v.mal || 0) > 0.01) h += K.f(v.mal, K.l(gx(2), gy(6), gx(12), gy(1), 'lf d'));
    PV.slice(0, Math.round(v.n || 0)).forEach(([V, P]) => { h += K.c(gx(V), gy(P), 5, 'fA'); });
    return h + K.t(185, 192, v.t || '', 'ta');
  };

  xpAmplia('icf-cn-gases-1', {
    conecta: 'icf-cn-energia-2',
    desde: [
      ['Desde cero: qué es un gas',
        xpMira('dibujo', 'Antes de las leyes: un **gas** es un montón de partículas sueltas. Tres medidas lo describen: presión, volumen y temperatura.', { dib: balon, v: { p: 0, n: 0, c: 0, r: '' }, alto: 200 }, [
          ['En la lección de calor viste que el calor pasa de lo caliente a lo frío.', {}],
          ['Un gas son partículas sueltas que vuelan y chocan sin parar.', { r: 'partículas sueltas' }],
          ['Al chocar con la pared del balón la empujan: eso es la presión.', { c: 1, r: 'presión: empuje de los choques' }],
          ['Con el inflador entran más partículas: más choques, más presión.', { c: 1, n: 1, p: 1, r: 'más partículas, más presión' }],
          ['El volumen es el espacio que ocupa el gas: se mide en litros.', { c: 1, n: 1, p: 1, r: 'volumen: litros' }],
          ['Calentar las hace ir más rápido; en gases se usa kelvin: 0 °C son 273 K.', { c: 1, n: 1, p: 1, r: 'temperatura: kelvin' }],
        ], 'Presión: empuje de los choques. Volumen: espacio que ocupa. Temperatura: qué tan rápido se mueven, en kelvin.'),
        xpHaz('hoja', 'Subraya qué es la **presión** de un gas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El empuje de sus partículas al chocar con las paredes.'], ['El color del gas.'], ['Lo que pesa el recipiente.']], pista: 'Piensa en lo que hacen las partículas contra la pared del balón.' }, 'Choques contra la pared: presión.')],
    ],
    despues: [
      ['Más difícil: la gráfica de Boyle',
        xpMira('dibujo', 'Un paso más: te preguntan **cuál gráfica** representa la ley de Boyle. Mira la forma, no solo si sube o baja.', { dib: hiper, v: { n: 0, c: 0, mal: 0, t: '' }, alto: 198 }, [
          ['Con la temperatura fija, se mide la presión para varios volúmenes.', { n: 1, t: '12 L: 1 atm' }],
          ['Con la mitad del volumen, el doble de presión.', { n: 2, t: '6 L: 2 atm' }],
          ['Con 3 L, 4 atm; con 2 L, 6 atm.', { n: 4, t: 'P · V = 12 siempre' }],
          ['Los puntos no forman una recta: forman una curva que baja cada vez más despacio.', { n: 4, c: 1, t: 'curva, no recta' }],
          ['La recta es la trampa: no pasa por todos los puntos.', { n: 4, c: 1, mal: 1, t: 'la recta no sirve' }],
        ], 'Presión contra volumen da una curva que baja cada vez más despacio: el producto siempre es el mismo.'),
        xpHaz('hoja', 'Con la temperatura fija, subraya la forma de la gráfica de presión contra volumen.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Una recta que sube.'], ['Una recta horizontal.'], ['Una curva que baja cada vez más despacio.']], pista: 'Si el volumen se duplica, la presión se va a la mitad: ¿eso es una recta?' }, 'Curva que baja: es una relación inversa.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lata cerrada de aerosol está a 27 °C y 3 atm. Se calienta a 54 °C. ¿Su presión se duplica? Mira las opciones «Sí/No, porque…».', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque la temperatura se duplicó.'], ['Sí, porque el gas se expande el doble.'], ['No, porque la lata impide que cambie la presión.'], ['No: de 300 K a 327 K sube solo un 9 %, a unos 3.27 atm.']] }, [
        ['Decide primero con tu cuenta, en kelvin: 300 K y 327 K.', {}, '$27 + 273 = 300$'],
        ['La A usa Celsius: 54 no es el doble en kelvin.', { luz: [0], nota: { 0: 'en Celsius' } }],
        ['La B habla de expandirse, pero la lata es rígida.', { luz: [1], nota: { 1: 'no crece' } }],
        ['La C dice No con una razón falsa: la presión sí cambia.', { luz: [2], nota: { 2: 'razón falsa' } }],
        ['La D: la presión sigue a los kelvin, un 9 % más.', { luz: [3], nota: { 3: 'sirve' } }, '$3 \\cdot 1.09 \\approx 3.27$'],
      ], 'Con gases, pasa siempre a kelvin antes de comparar; luego revisa que la razón también sea cierta.'),
      xpHaz('hoja', 'Una bomba de bicicleta tapada tiene 300 mL de aire a 1 atm. Se empuja hasta 75 mL sin cambiar la temperatura. Subraya su presión.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['0.25 atm, porque el volumen bajó.'], ['225 atm, porque 300 − 75.'], ['1 atm, porque el aire es el mismo.'], ['4 atm, porque el volumen bajó a la cuarta parte.']], pista: 'Presión por volumen no cambia: ¿cuántas veces más pequeño quedó?' }, '$300 \\div 75 = 4$: cuatro veces la presión.')],
    cierre: 'Presión, volumen y temperatura en kelvin: mira qué queda fijo y cómo se mueven los otros dos.',
  });

  // Dos vasos de agua y panela: k 1 los bloques arriba (1 y 3), k 2 ya disueltos (claro y oscuro).
  const bloque = (x, y) => `<path d="M${x - 11} ${y - 7} H${x + 11} L${x + 13} ${y + 7} H${x - 13}Z" fill="#8a5a22" stroke="#5a3712" stroke-width=".8"/><path d="M${x - 11} ${y - 7} H${x + 11} L${x + 9} ${y - 3} H${x - 9}Z" fill="#b07a3a"/>`;
  const panela = (v, K) => {
    const k = v.k || 0;
    let s = X.vaso(110, 168, 74, 96, 0.72, k >= 2 ? 'te' : 'agua') + X.vaso(240, 168, 74, 96, 0.72, k >= 2 ? 'cafe' : 'agua');
    if (k >= 1 && k < 2) s += bloque(110, 58) + bloque(226, 58) + bloque(254, 58) + bloque(240, 43);
    if (k >= 1) s += X.rot(110, 188, '1 bloque') + X.rot(240, 188, '3 bloques');
    return X.foto(s + (v.r ? X.rot(175, 20, v.r, 'oscuro') : ''), 200, 'mesa', 170);
  };

  xpAmplia('icf-cn-gases-2', {
    conecta: 'icf-cn-materia-3',
    desde: [
      ['Desde cero: soluto, solvente y disolución',
        xpMira('dibujo', 'Antes de las cuentas: una **disolución** es una mezcla pareja, como el agua de panela. Tiene dos partes con nombre propio.', { dib: panela, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de solubilidad viste que en el agua solo cabe hasta cierta cantidad.', {}],
          ['El agua es el solvente: lo que disuelve.', { r: 'solvente: el agua' }],
          ['La panela es el soluto: lo que se disuelve.', { k: 1, r: 'soluto: la panela' }],
          ['Al revolver queda una sola mezcla pareja: la disolución.', { k: 2, r: 'disolución' }],
          ['Con más panela en la misma agua, queda más concentrada.', { k: 2, r: 'más soluto, más concentrada' }],
          ['Concentración: cuánto soluto hay en cada porción de disolución.', { k: 2, r: 'soluto por porción' }],
        ], 'Solvente: el que disuelve. Soluto: lo disuelto. Concentración: cuánto soluto hay por cada porción.'),
        xpHaz('hoja', 'Pon al margen qué es cada cosa en un tinto con azúcar.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['soluto', 'solvente'], meta: [1, 0], paras: [['El agua del tinto'], ['El azúcar que se disuelve']], pista: 'Alguna no va ahí: ¿cuál disuelve y cuál se disuelve?' }, 'El agua disuelve; el azúcar se disuelve.')],
    ],
    despues: [
      ['Más difícil: mezclar dos disoluciones',
        xpMira('dibujo', 'Un paso más: si se juntan dos disoluciones, las concentraciones **no se suman**. Se suman los gramos y los litros.', { dib: mezcla, v: { a: 0, m: 0, l: 0, r: 0, s: 0 }, alto: 254 }, [
          ['Un litro a 10 g/L tiene 10 gramos; otro a 4 g/L, 4 gramos.', { a: 1 }],
          ['Juntos tienen 14 gramos de soluto.', { m: 1 }, '$10 + 4 = 14$'],
          ['Y entre los dos ocupan 2 litros.', { l: 1 }],
          ['La mezcla queda a 7 g/L, entre las dos.', { r: 1 }, '$14 \\div 2 = 7$'],
          ['La trampa es sumar: 14 g/L sería más que las dos.', { s: 1 }],
        ], 'Al mezclar: gramos con gramos, litros con litros. La concentración queda entre las dos.'),
        xpHaz('fichas', 'Se mezclan 2 L a 6 g/L con 2 L a 10 g/L. Pon los gramos totales y la concentración final.', { slots: fila('gramos', 'g/L'), fichas: ['32', '8', '16', '4', '12'], meta: ['32', '8'], alto: 96, pista: 'Cada una: concentración por litros. Luego divide entre los 4 L.' }, '$12 + 20 = 32$ g y $32 \\div 4 = 8$ g/L.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Tres vasos de jugo en polvo: P, 10 g en 200 mL; Q, 10 g en 500 mL; R, 30 g en 1 000 mL. ¿Cuál quedó **más concentrado**?', { letras: ['A', 'B', 'C', 'D'], paras: [['R, porque tiene más soluto.'], ['Q, porque tiene más agua que P.'], ['P y Q quedaron iguales, porque tienen 10 g.'], ['P, porque tiene más soluto en cada litro.']] }, [
        ['Pasa todo a la misma unidad: gramos por litro.', {}],
        ['P: 50 g/L. Q: 20 g/L. R: 30 g/L.', {}, '$10 \\div 0.2 = 50$'],
        ['La A mira el total, no la proporción.', { luz: [0], nota: { 0: 'total' } }],
        ['La C olvida que el agua es distinta.', { luz: [2], nota: { 2: 'falta el agua' } }],
        ['La B confunde más agua con más concentrado: es al revés.', { luz: [1], nota: { 1: 'invierte' } }],
        ['La D compara bien: 50 es lo más alto.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Para comparar concentraciones, divide cada soluto entre su volumen, en la misma unidad.'),
      xpHaz('hoja', 'Un suero tiene 9 g de sal por litro. Se sirven 250 mL. Subraya la concentración de lo servido.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['2.25 g/L, porque es la cuarta parte.'], ['36 g/L, porque 9 · 4.'], ['9 g/L, porque servir no cambia la concentración.'], ['0.25 g/L, porque son 250 mL.']], pista: 'Sale soluto y agua en la misma proporción. ¿Qué cambia: los gramos o los gramos por litro?' }, 'Hay 2.25 g en 0.25 L: siguen siendo 9 g/L.')],
    cierre: 'Concentración es soluto entre disolución; al diluir o mezclar, cuenta gramos y litros por aparte.',
  });

  // Pila, interruptor (c: 1 cerrado) y bombillo sobre la mesa.
  const circuito = (v, K) => {
    const c = v.c || 0, on = c > 0.5;
    let s = X.cable([[124, 150], [160, 150]]) + X.cable([[186, 150], [300, 150], [300, 100], [259, 100]]) + X.cable([[241, 100], [36, 100], [36, 150], [60, 150]], '#2b2f33');
    s += `<rect x="154" y="152" width="40" height="8" rx="2" fill="#3b4247"/><circle cx="162" cy="150" r="3" fill="url(#xlb-metal)" stroke="#4d565c"/><circle cx="186" cy="150" r="3" fill="url(#xlb-metal)" stroke="#4d565c"/>` +
      `<line x1="162" y1="150" x2="${r2(162 + 24 * Math.cos((1 - c) * 0.6))}" y2="${r2(150 - 24 * Math.sin((1 - c) * 0.6))}" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>`;
    s += X.pila(92, 150, '9 V') + X.bombillo(250, 76, on ? 1 : 0);
    if (on && (v.e || 0) > 0.5) [[140, 150], [240, 150], [300, 126], [150, 100], [60, 100], [36, 128]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="2.6" fill="#ffd23f" stroke="#7a5b00" stroke-width=".5"/>`; });
    return X.foto(s + (v.r ? X.rot(150, 30, v.r, 'oscuro') : ''), 200, 'mesa', 168);
  };

  xpAmplia('icf-cn-electrico-1', {
    conecta: 'icf-cn-atomo-2',
    desde: [
      ['Desde cero: qué es un circuito',
        xpMira('dibujo', 'Antes de las fórmulas: un **circuito** es un camino cerrado por donde la pila empuja electrones. Si el camino se abre, no pasa nada.', { dib: circuito, v: { c: 0, e: 0, r: '' }, alto: 200 }, [
          ['En la lección de enlaces viste que en un metal los electrones se mueven libres.', {}],
          ['La pila empuja esos electrones: ese empuje es el voltaje.', { r: 'voltaje: el empuje (V)' }],
          ['Los cables de cobre son el camino de los electrones.', { r: 'cables: el camino' }],
          ['Con el interruptor cerrado, el camino da la vuelta y el bombillo prende.', { c: 1, e: 1, r: 'circuito cerrado' }],
          ['Lo que pasa por segundo es la corriente; lo que estorba, la resistencia.', { c: 1, e: 1, r: 'corriente (A), resistencia (Ω)' }],
          ['Como una manguera: la presión, el agua que pasa y la parte estrecha.', { c: 1, e: 1, r: 'como una manguera' }],
          ['Si se abre el interruptor, se corta el camino y se apaga.', { c: 0, e: 0, r: 'circuito abierto' }],
        ], 'Voltaje empuja, corriente es lo que pasa, resistencia estorba. Sin camino cerrado no hay corriente.'),
        xpHaz('hoja', 'Subraya en qué caso **prende** el bombillo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un solo cable de un polo de la pila al bombillo, sin volver al otro polo.'], ['Dos cables que forman un camino cerrado.'], ['El circuito con el interruptor abierto.']], pista: 'La corriente tiene que salir de la pila y volver a ella.' }, 'Sin vuelta a la pila no hay corriente.')],
    ],
    despues: [
      ['Más difícil: agregar bombillos',
        xpMira('dibujo', 'Un paso más: ¿qué pasa con el brillo al **agregar** bombillos iguales? Depende de si van en serie o en paralelo.', { dib: brillo, v: { a: 0, b: 0, c: 0, w: 0, d: 0, h: 0 }, alto: 232 }, [
          ['Con un bombillo, el brillo es el de siempre.', { a: 1 }],
          ['En serie, dos bombillos suman resistencia: pasa menos corriente.', { b: 1 }],
          ['En paralelo, cada uno recibe todo el voltaje de la pila.', { c: 1, w: 1 }],
          ['Pero la pila alimenta dos caminos: entrega el doble de corriente.', { d: 1 }],
          ['Por eso en las casas todo va en paralelo.', { h: 1 }],
        ], 'En serie, más bombillos brillan menos. En paralelo brillan igual, pero la pila se gasta más rápido.'),
        xpHaz('hoja', 'Tres bombillos iguales están en serie con una pila. Se agrega un cuarto en la misma fila. Subraya lo que pasa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Todos brillan más.'], ['Solo el nuevo brilla.'], ['Todos brillan menos.']], pista: 'En serie, cada bombillo nuevo agrega resistencia al único camino.' }, 'Más resistencia en serie: menos corriente para todos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos bombillos iguales están en paralelo con una pila. Se desenrosca uno. ¿Qué pasa con el otro?', { letras: ['A', 'B', 'C', 'D'], paras: [['Se apaga, porque se rompe el circuito.'], ['Brilla el doble, porque recibe la corriente del otro.'], ['Sigue igual, porque su rama sigue cerrada con el mismo voltaje.'], ['Brilla menos, porque la pila se cansa.']] }, [
        ['Primero imagina el dibujo: dos caminos separados.', {}],
        ['La A piensa en serie: allá sí se apagaría.', { luz: [0], nota: { 0: 'es serie' } }],
        ['La B supone que la corriente se pasa de rama.', { luz: [1], nota: { 1: 'no se pasa' } }],
        ['La D inventa un cansancio que nada en el dibujo muestra.', { luz: [3], nota: { 3: 'sin dato' } }],
        ['La C: su camino sigue cerrado y recibe el mismo voltaje.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Primero identifica si es serie o paralelo: muchas opciones falsas responden por el otro circuito.'),
      xpHaz('hoja', 'Un horno de 1 000 W y un cargador de 10 W se usan 1 hora cada uno. Subraya lo **correcto**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Gastan lo mismo, porque fue el mismo tiempo.'], ['El cargador gasta más, porque se calienta.'], ['Ninguno gasta: la energía se conserva.'], ['El horno gasta 100 veces más energía.']], pista: 'Energía es potencia por tiempo. El tiempo es igual: compara las potencias.' }, '$1\\,000 \\div 10 = 100$: cien veces más energía.')],
    cierre: 'Camino cerrado, voltaje igual a corriente por resistencia, serie o paralelo, y energía es potencia por tiempo.',
  });

  // Peinilla frotada (q) que baja (b) hacia papelitos que saltan (a).
  const PAPEL = [[96, 2], [118, 6], [140, 1], [160, 5], [182, 3], [204, 7], [226, 2], [248, 4]];
  const peinilla = (v, K) => {
    const b = v.b || 0, a = v.a || 0, py = 36 + b * 52;
    let s = `<rect x="100" y="${r2(py)}" width="140" height="14" rx="4" fill="#2d6cdf"/>`;
    for (let i = 0; i < 26; i++) s += `<rect x="${103 + i * 5.2}" y="${r2(py + 13)}" width="2.6" height="16" rx="1" fill="#2d6cdf"/>`;
    if ((v.q || 0) > 0.5) for (let i = 0; i < 6; i++) s += `<text x="${118 + i * 21}" y="${r2(py + 11)}" fill="#fff" font-size="12" font-weight="700" style="text-anchor:middle">−</text>`;
    PAPEL.forEach(([x, g], i) => { const near = Math.abs(x - 170) < 70, y = 160 - (near ? a * (160 - (py + 34)) * (0.6 + (i % 3) * 0.2) : 0); s += `<rect x="${x - 5}" y="${r2(y - 3)}" width="10" height="6" rx="1" fill="#ffffff" stroke="#b9b6aa" stroke-width=".6" transform="rotate(${g * 12 - 40} ${x} ${r2(y)})"/>`; });
    return X.foto(s + (v.r ? X.rot(170, 186, v.r, 'oscuro') : ''), 200, 'mesa', 166);
  };

  xpAmplia('icf-cn-electrico-2', {
    conecta: 'icf-cn-electrico-1',
    desde: [
      ['Desde cero: la carga eléctrica',
        xpMira('dibujo', 'Antes de las fuerzas: frota una peinilla en tu pelo y acércala a unos papelitos. Así se ve la **carga eléctrica**.', { dib: peinilla, v: { b: 0, q: 0, a: 0, r: '' }, alto: 200 }, [
          ['En la lección anterior viste que la corriente es carga eléctrica que se mueve.', {}],
          ['Toda la materia tiene cargas positivas y negativas, en igual cantidad.', { r: 'neutra: iguales cargas' }],
          ['Al peinarte, la peinilla le quita electrones al pelo.', { q: 1, r: 'gana electrones' }],
          ['Queda con carga negativa de más: está cargada.', { q: 1, r: 'carga negativa' }],
          ['Al acercarla, los papelitos saltan hacia ella: se atraen.', { q: 1, b: 1, a: 1, r: 'atracción' }],
          ['Cargas iguales se repelen; distintas se atraen.', { q: 1, b: 1, a: 1, r: 'iguales se repelen' }],
        ], 'Frotar pasa electrones de un cuerpo a otro y deja carga. Iguales se repelen y distintas se atraen.'),
        xpHaz('hoja', 'Dos peinillas se frotan con el mismo pelo y quedan negativas. Subraya qué hacen al acercarlas.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Se repelen.'], ['Se atraen.'], ['Nada, porque son de plástico.']], pista: 'Las dos tienen la misma carga.' }, 'Iguales se repelen.')],
    ],
    despues: [
      ['Más difícil: la brújula y la Tierra',
        xpMira('dibujo', 'Un paso más: la **brújula** es un imán pequeño que gira libre. Se alinea con el imán gigante que es la Tierra.', { dib: brujula, v: { a: 200, n: 0, q: 0, e: 0, k: 0 }, alto: 244 }, [
          ['La aguja de la brújula es un imán que gira libre.', { a: 330 }],
          ['Su polo norte apunta hacia el norte de la Tierra.', { a: 90, n: 1 }],
          ['Pero recuerda: lo que atrae a un polo N es un polo S.', { q: 1 }],
          ['Entonces, cerca del norte geográfico hay un polo sur magnético.', { e: 1 }],
          ['Si acercas un imán, la aguja le hace caso a él.', { k: 1, a: 270, n: 0 }],
        ], 'La brújula es un imán: su polo N apunta al norte porque allá hay un polo S magnético.'),
        xpHaz('hoja', 'Se acerca el polo N de un imán a una brújula. Subraya hacia dónde apunta el extremo N de la aguja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hacia el imán.'], ['Lejos del imán.'], ['Sigue al norte, sin cambio.']], pista: 'Dos polos iguales se rechazan.' }, 'N con N se repelen: la aguja se voltea.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se frota una peinilla y se cuentan los papelitos que levanta: 5 frotes, 2; 10 frotes, 4; 20 frotes, 8. ¿Qué conclusión tiene **evidencia**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Con 100 frotes levantará justo 40 papelitos.'], ['En este rango, más frotes levantan más papelitos.'], ['Una peinilla de metal levantaría los mismos.'], ['Los papelitos ya tenían carga antes de empezar.']] }, [
        ['Mira qué cambió (los frotes) y qué se midió (los papelitos).', {}],
        ['La A va mucho más allá de lo medido.', { luz: [0], nota: { 0: 'extrapola' } }],
        ['La C habla de un material que nadie probó.', { luz: [2], nota: { 2: 'sin dato' } }],
        ['La D afirma algo que el experimento no midió.', { luz: [3], nota: { 3: 'sin dato' } }],
        ['La B dice lo que muestran los datos, y solo eso.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Una conclusión con evidencia se queda dentro de lo que se midió.'),
      xpHaz('hoja', 'Se quiere saber si la humedad del aire cambia cuántos papelitos levanta la peinilla. Subraya el **mejor** diseño.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Peinillas distintas, en días distintos.'], ['Una sola prueba en un día seco.'], ['Misma peinilla y mismos frotes, en aire seco y en aire húmedo.'], ['Aire húmedo, pero con más frotes.']], pista: 'Solo debe cambiar la humedad; lo demás queda igual.' }, 'Una sola cosa cambia: la humedad.')],
    cierre: 'Cargas iguales se repelen y distintas se atraen; los imanes tienen dos polos, y corriente e imán se crean el uno al otro.',
  });
}
;
//#archivo js/explora-icf-cn-12.js
// Preicfes · Ciencias Naturales, mundo 13 «Ciencia y Sociedad» (Explora, escenas «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Una persona de palitos con la cabeza en (x, y).
  const gente = (K, x, y, tono) => K.c(x, y, 7, tono) + K.r(x - 9, y + 9, 18, 22, tono, 7);
  // Vacuna y antibiótico: a defensas con memoria, b el antibiótico y las bacterias, c un virus, d resistentes, e protegidos.
  const remedios = (v, K) => {
    let h = K.t(70, 18, 'vacuna', 's ta') + K.t(250, 18, 'antibiótico', 's tg') + K.l(140, 30, 140, 128, 'ls') + K.c(70, 72, 22, 'fa') + K.c(70, 72, 8, 'fA');
    h += K.f(v.a, [[36, 44], [104, 44], [36, 100], [104, 100]].map(([x, y], i) => `<g class="xv-flota" style="--xd:-${i * 6 / 10}s">${K.l(x, y + 9, x, y, 'la gr') + K.l(x, y, x - 6, y - 7, 'la gr') + K.l(x, y, x + 6, y - 7, 'la gr')}</g>`).join('') +
      K.t(70, 128, 'memoria', 's ta'));
    const px = K.lerp(154, 196, v.b);
    h += K.r(px, 62, 34, 18, 'fc', 9) + K.r(px, 62, 17, 18, 'fg', 9);
    const rod = (x, y, tono) => K.r(x, y, 40, 14, tono, 7);
    h += K.f(1 - v.c, [[266, 42], [278, 68], [262, 94]].map(([x, y]) => rod(x, y, 'fo') + K.f(v.b, K.l(x + 12, y - 1, x + 28, y + 15, 'lf gr') + K.l(x + 12, y + 15, x + 28, y - 1, 'lf gr'))).join(''));
    h += K.f(v.c * clip(1 - 2 * v.d), `<g class="xv-flota">${Array.from({ length: 10 }, (_, i) => K.l(...K.at(284, 72, 17, i * 36), ...K.at(284, 72, 27, i * 36), 'lf') + K.c(...K.at(284, 72, 27, i * 36), 3, 'fF')).join('') + K.c(284, 72, 17, 'ff')}</g>` +
      K.t(260, 125, 'virus: no sirve', 's tf'));
    h += [[236, 40], [288, 50], [240, 66], [290, 82], [246, 96]].map(([x, y], i) => K.f(clip(v.d * 5 - i), rod(x, y, 'ff') + K.r(x - 3, y - 3, 46, 20, 'fn d', 10))).join('') + K.f(clip(2 * v.d - 1), K.t(260, 129, 'resistentes', 's tf'));
    let abajo = K.l(14, 142, 326, 142, 'ls');
    for (let i = 0; i < 8; i++) {
      const x = 38 + i * 38, tono = i === 0 ? 'ff' : i === 5 ? 'fc' : 'fa';
      abajo += gente(K, x, 168, tono) + (tono === 'fa' ? K.t(x, 190, '✓', 's') : '');
    }
    abajo += `<g class="xv-vibra">${K.c(54, 157, 4, 'fF')}</g>` + K.l(55, 174, 63, 182, 'lf gr') + K.l(55, 182, 63, 174, 'lf gr') + K.t(170, 222, 'casi todos protegidos: no circula', 's ta');
    return h + K.f(v.e, abajo);
  };
  // 500 personas con cinturón (cada punto son 5) y 20 sin él, y sus riesgos como barras a la misma escala.
  const riesgos = (v, K) => {
    let h = K.t(89, 18, 'con cinturón', 's ta') + K.t(250, 18, 'sin cinturón', 's tg');
    for (let i = 0; i < 100; i++) h += K.c(49 + (i % 10) * 9, 34 + Math.floor(i / 10) * 9, 3, i === 44 && v.a > 0.5 ? 'fF' : 'fM');
    for (let i = 0; i < 20; i++) h += K.c(214 + (i % 5) * 18, 42 + Math.floor(i / 5) * 18, 6, [6, 12, 13].includes(i) && v.b > 0.5 ? 'fF' : 'fM');
    h += K.t(89, 134, '1 punto = 5 personas', 's tm') + K.t(250, 134, '1 punto = 1 persona', 's tm') + K.f(v.a, K.t(89, 154, '5 de 500', 'ta')) + K.f(v.b, K.t(250, 154, '3 de 20', 'tg'));
    h += K.f(v.c, K.t(170, 78, '5 > 3', 'b tf'));
    h += K.f(v.d, VV.barra(30, 180, 280, 12, v.d / 15, 'fa', 'riesgo con cinturón', '1 %') + VV.barra(30, 213, 280, 12, v.d, 'ff', 'riesgo sin cinturón', '15 %'));
    return h + K.f(v.e, K.r(40, 26, 99, 94, 'fn d', 10) + K.r(202, 30, 96, 80, 'fn d', 10) + VV.chip(170, 242, 'grupos de distinto tamaño', 'fg'));
  };
  // Rayos X (a), ecografía (b), resonancia (c), el cuidado con el ADN (d) y la balanza de beneficio y riesgo (e).
  const imagenes = (v, K) => {
    let h = K.t(60, 18, 'rayos X', 's') + K.t(170, 18, 'ecografía', 's') + K.t(280, 18, 'resonancia', 's') + K.l(115, 28, 115, 126, 'ls') + K.l(225, 28, 225, 126, 'ls');
    h += K.r(26, 58, 68, 52, 'fa', 16) + K.r(44, 76, 32, 12, 'fk', 5) + K.f(v.a, [34, 60, 86].map(x => VV.flecha(x, 28, x, x === 60 ? 74 : 120, 'lg gr', { fluye: true })).join(''));
    h += K.r(158, 28, 24, 13, 'fc', 4) + K.c(170, 96, 30, 'fa') + K.c(161, 89, 9, 'ff') + K.c(176, 103, 12, 'ff') +
      K.f(v.b, `<g class="xv-late">${[13, 23, 33].map(r => K.arc(170, 42, r, 235, 305, 'lg gr')).join('')}</g>`);
    h += K.c(280, 76, 40, 'fc') + K.c(280, 76, 26, 'fa') + K.f(v.c, K.arc(272, 73, 10, 40, 320, 'lg gr') + K.arc(289, 80, 10, 220, 500, 'lg gr') +
      `<g class="xv-orbita" style="transform-origin:280px 76px">${K.c(280, 43, 5, 'fG')}</g>` + VV.chip(280, 134, 'sin metales', 'fc'));
    const hebra = (f, cls) => [[16, 56], [68, 108]].map(([a, b]) => K.pl(Array.from({ length: 11 }, (_, i) => { const x = a + (b - a) * i / 10; return [x, 160 + f * 12 * Math.sin((x - 16) / 9)]; }), cls)).join('');
    h += K.f(v.d, VV.flecha(60, 118, 60, 142, 'lf gr') + [22, 31, 40, 49, 76, 85, 94, 103].map(x => K.l(x, 160 - 12 * Math.sin((x - 16) / 9), x, 160 + 12 * Math.sin((x - 16) / 9), 'lm')).join('') +
      hebra(1, 'la gr') + hebra(-1, 'lg gr') + K.pl([[60, 148], [66, 157], [58, 163], [64, 172]], 'lf gr') + K.t(62, 192, 'puede dañar el ADN', 's tf'));
    const t = 12 * v.e;
    return h + K.f(v.e, K.p([[230, 196], [218, 222], [242, 222]], 'fc') + K.l(170, 196 + t, 290, 196 - t, 'gr') + K.l(170, 196 + t, 170, 212 + t, 'lm') + K.l(290, 196 - t, 290, 212 - t, 'lm') +
      VV.chip(170, 224 + t, 'beneficio', 'fa') + VV.chip(290, 224 - t, 'riesgo', 'ff'));
  };
  // Fuentes de energía: a renovables, n la noche, b la batería, c quemar combustibles, d minerales, e todo el ciclo.
  const energias = (v, K) => {
    const noche = v.n > 0.5;
    let h = K.f(1 - 0.8 * v.n, K.c(38, 42, 15, 'fG') + [0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(38, 42, 20, g), ...K.at(38, 42, 27, g), 'lg gr')).join('')) +
      K.f(v.n, K.c(90, 30, 11, 'fa') + K.c(96, 25, 9, 'fop sn'));
    h += VV.suelo(150, 10, 330) + K.p([[20, 122], [70, 104], [84, 128], [34, 146]], 'fa') + K.l(45, 113, 59, 137, 'la') + K.l(27, 134, 77, 116, 'la') + K.l(132, 72, 132, 150, 'gr') +
      `<g class="xv-orbita" style="transform-origin:132px 72px;--t:3s">${[90, 210, 330].map(g => K.l(132, 72, ...K.at(132, 72, 32, g), 'la gr')).join('')}</g>` + K.c(132, 72, 4, 'fk');
    h += K.f(v.b, K.r(166, 108, 30, 40, 'fc', 4) + K.r(175, 102, 12, 6, 'fk', 2) + K.r(169, 145 - 28 * (1 - 0.6 * v.n), 24, 28 * (1 - 0.6 * v.n), 'fg', 2) + K.t(181, 168, 'batería', 's tm'));
    h += K.r(246, 108, 66, 42, 'fz', 2) + K.r(288, 68, 16, 40, 'fz', 2) + K.p([[208, 149], [224, 149 - 18 * (1 - 0.65 * v.c)], [240, 149]], 'fM') +
      K.f(v.c, VV.particulas(244, 22, 66, 44, 12, { tono: 'fM', r: 5, t: 1.8, a: 10 }));
    h += K.f(v.a, VV.chip(70, 170, 'renovables', 'fa')) + K.f(v.c, VV.chip(272, 170, 'se acaban', 'ff'));
    h += K.f(v.d, K.p([[20, 208], [28, 194], [40, 197], [43, 208]], 'fg') + K.p([[36, 212], [48, 200], [60, 212]], 'fa') + K.t(70, 208, 'paneles y baterías: minerales', 's tg', 'start'));
    return h + K.f(v.e, VV.chip(60, 236, 'fabricar', 'fa') + VV.flecha(104, 236, 142, 236, 'la gr', { fluye: true }) + VV.chip(170, 236, 'usar', 'fa') + VV.flecha(198, 236, 236, 236, 'la gr', { fluye: true }) + VV.chip(280, 236, 'desechar', 'fa'));
  };
  // Efecto invernadero: a luz que entra, b calor que sube, p/q/w calor retenido, t temperatura, h sin gases, f muchos gases.
  const invernadero = (v, K) => {
    let h = K.r(10, 62, 320, 30, 'fc d', 8) + K.t(322, 55, 'gases', 's ta', 'end') + K.f(1 - v.h, VV.particulas(16, 65, 308, 24, 9, { tono: 'fa', r: 4, t: 2, a: 12 })) +
      K.f(v.f, VV.particulas(24, 66, 292, 22, 16, { tono: 'fa', r: 4, t: 1.6, a: 10, semilla: 7 }));
    h += K.c(30, 28, 15, 'fG') + K.r(10, 170, 320, 22, 'fo', 4) + K.f(v.h, K.r(10, 170, 320, 22, 'fa', 4));
    h += K.f(v.a, VV.flecha(50, 40, 106, 166, 'lg gr', { fluye: true }) + VV.flecha(70, 34, 146, 166, 'lg gr', { fluye: true }));
    [[176, v.p], [218, v.q], [258, v.w]].forEach(([x, r]) => {
      h += K.f(v.b * (1 - r), VV.flecha(x, 166, x, 34, 'lf gr', { fluye: true }));
      h += K.f(v.b * r, VV.flecha(x - 8, 166, x - 8, 92, 'lf gr', { fluye: true }) + K.arc(x, 92, 8, 180, 0, 'lf gr') + VV.flecha(x + 8, 92, x + 8, 166, 'lf gr', { fluye: true }));
    });
    h += K.r(294, 104, 10, 50, 'fc', 5) + K.r(295, 152 - 46 * v.t, 8, 46 * v.t, 'ff sn', 3) + K.c(299, 157, 8, 'fF');
    h += K.f(v.f, K.r(18, 148, 30, 22, 'fz', 2) + K.r(36, 128, 9, 20, 'fz', 2) + VV.particulas(28, 98, 28, 28, 6, { tono: 'fM', r: 3, t: 1.2, a: 7 }) + K.r(58, 162, 10, 8, 'fg', 1) + K.r(76, 162, 10, 8, 'fg', 1));
    return h + K.f(clip(2 * v.h - 1), K.t(170, 214, 'sin gases: planeta helado', 'ta')) + K.f(clip(2 * v.f - 1), K.t(170, 214, 'más gases, más calor', 'tf'));
  };
  // Reducir (a), reutilizar (b) y reciclar (c) con la energía que gasta cada una; las pilas (d) y el compost (e).
  const residuos = (v, K) => {
    const fila3 = (y, w, f, tono, rot, nivel, dice) => K.f(f, K.r(14, y, w, 32, tono, 9) + K.t(14 + w / 2, y + 21, rot, 's') + VV.barra(254, y + 18, 66, 10, nivel * f, 'ff') + K.t(287, y + 12, dice, 's tm'));
    let h = K.t(287, 12, 'energía', 's tf') + fila3(14, 226, v.a, 'fa', '1 · reducir: sin bolsa', 0, 'nada') + fila3(54, 192, v.b, 'fg', '2 · reutilizar: otra vez', 0.15, 'poca') +
      fila3(94, 158, v.c, 'ff', '3 · reciclar: fundir', 0.6, 'más');
    let pila = K.r(34, 146, 24, 38, 'fc', 3) + K.r(41, 141, 10, 5, 'fk', 1) + K.r(34, 158, 24, 12, 'fg', 1) + K.r(14, 196, 144, 22, 'fa', 5) + VV.onda(20, 203, 132, 2, 28, v.d, 'la');
    for (let i = 0; i < 4; i++) { const f = clip(v.d * 2 - i * 0.3); pila += K.f(f, K.c(K.lerp(60, 74 + i * 20, f), K.lerp(172, 208 + (i % 2) * 5, f), 3.5, 'fF')); }
    h += K.f(v.d, pila + K.t(86, 238, 'pilas: van aparte', 's tf'));
    const alto = 30 * v.e;
    return h + K.f(v.e, K.p([[214, 180], [306, 180], [296, 218], [224, 218]], 'fc') + [[234, 192], [250, 206], [276, 194], [288, 208], [262, 190]].map(([x, y], i) => K.c(x, y, 5, i % 2 ? 'fg' : 'ff')).join('') +
      K.l(260, 180, 260, 180 - alto, 'lo gr') + K.p([[260, 180 - alto], [244, 172 - alto], [248, 183 - alto]], 'fo') + K.p([[260, 180 - alto], [276, 168 - alto], [274, 181 - alto]], 'fo') + K.t(260, 238, 'orgánico: compost', 's tg'));
  };
  // Un testimonio (a), la gráfica del dolor (b), el placebo (c), los casos que no se muestran (j, d) y la comparación (e).
  const testimonio = (v, K) => {
    let h = K.c(30, 28, 11, 'fa') + K.r(18, 41, 24, 22, 'fa', 8) + K.f(v.a, K.p([[52, 28], [66, 20], [66, 36]], 'fc') + VV.chip(136, 28, '«a mí me sirvió»', 'fc'));
    h += K.l(40, 150, 320, 150, 'lm') + K.l(40, 150, 40, 80, 'lm') + K.t(46, 80, 'dolor', 's tm', 'start') + K.t(320, 166, 'días', 's tm', 'end');
    const y = u => 112 - 24 * Math.sin(2 * Math.PI * 1.5 * u + 0.3) + 6 * u;
    if (v.b > 0.02) { const pts = Array.from({ length: 51 }, (_, i) => { const u = v.b * i / 50; return [40 + 275 * u, y(u)]; }); h += K.pl(pts, 'la gr') + VV.punto(pts[50][0], pts[50][1], 'fA', 5); }
    h += K.f(clip(v.b * 3 - 2), K.l(260, 76, 260, 150, 'lg d') + K.t(256, 70, 'ahí lo tomó', 's tg'));
    h += K.f(v.c, VV.chip(272, 22, 'placebo', 'fg') + K.t(272, 51, 'esperar mejorar', 's tg'));
    for (let i = 0; i < 6; i++) {
      const bien = i % 2 === 0, x = K.lerp(55 + i * 46, [50, 80, 230, 260, 110, 290][i], v.e), oculto = bien ? 0 : v.d;
      h += K.f(v.j * (1 - 0.82 * oculto), gente(K, x, 186 + 14 * oculto, v.e > 0.5 ? 'fc' : bien ? 'fa' : 'fc'));
    }
    h += K.f(clip(2 * v.d - 1), K.t(170, 242, 'los que no mejoraron no aparecen', 's tm'));
    return h + K.f(clip(2 * v.e - 1), K.t(80, 134 + 38, '¿?', 'b tm') + K.t(260, 134 + 38, '¿?', 'b tm') + K.l(170, 176, 170, 230, 'lm d') + K.t(80, 242, 'con remedio', 's ta') + K.t(260, 242, 'sin remedio', 's tg'));
  };
  // Doce personas de dos edades: a se reparten al azar, b pastillas iguales, c nadie sabe, d se revela, e con pocos casos.
  const ensayo = (v, K) => {
    const vieja = [0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0], destino = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 2], [1, 4], [1, 5], [0, 4], [0, 5], [1, 3]];
    let h = K.t(170, 20, v.a > 0.5 ? 'al azar: grupos parecidos' : 'dos colores: dos edades', 's tm');
    vieja.forEach((t, i) => {
      const [g, k] = destino[i], x = K.lerp(30 + i * 25.5, (g ? 230 : 50) + (k % 3) * 30, v.a), y = K.lerp(50, 44 + Math.floor(k / 3) * 44, v.a);
      h += K.f(1 - 0.85 * v.e * (k % 3 > 0 ? 1 : 0), gente(K, x, y, t ? 'fg' : 'fa'));
    });
    h += K.f(v.a, K.t(80, 134, 'grupo A', 's') + K.t(260, 134, 'grupo B', 's'));
    const pastilla = (x, tono) => K.r(x - 20, 143, 40, 17, 'fc', 8) + K.f(v.d, K.r(x - 20, 143, 40, 17, tono, 8)) + K.l(x, 143, x, 160, 'lm');
    h += K.f(v.b, pastilla(80, 'fg') + pastilla(260, 'fc'));
    h += K.f(v.c * (1 - v.d), gente(K, 170, 146, 'fc') + K.l(161, 145, 179, 145, 'gr') + [124, 216, 170].map((x, i) => `<g class="xv-flota" style="--xd:-${i * 5 / 10}s">${K.t(x, i === 2 ? 130 : 158, '?', 'b tg')}</g>`).join(''));
    h += K.f(v.d, K.t(80, 180, 'remedio', 's tg') + K.t(260, 180, 'placebo', 's tm'));
    return h + K.f(v.d * clip(1 - 2 * v.e), VV.chip(170, 208, 'único cambio: el remedio', 'fg')) + K.f(clip(2 * v.e - 1), VV.chip(170, 208, 'pocos casos: ¿será azar?', 'ff'));
  };
  // La ciencia mide (a); la sociedad decide en una balanza (b); quién pagó (c), quién lo repitió (d) y decidir sin datos (e).
  const decidir = (v, K) => {
    const g = 200 - 150 * v.a;
    let h = K.f(v.a, K.c(74, 62, 36, 'fc') + K.arc(74, 62, 28, 20, 200, 'la gr') + K.l(74, 62, ...K.at(74, 62, 27, g), 'lg gr') + K.c(74, 62, 4, 'fk') +
      K.t(74, 118, '¿cuánto contamina?', 's ta') + VV.chip(74, 138, 'datos', 'fa'));
    const t = 12 * v.e;
    h += K.f(v.b, K.p([[250, 52], [236, 108], [264, 108]], 'fc') + K.l(200, 52 - t, 300, 52 + t, 'gr') + K.l(200, 52 - t, 200, 70 - t, 'lm') + K.l(300, 52 + t, 300, 70 + t, 'lm') +
      K.f(1 - v.e, VV.chip(200, 82 - t, 'datos', 'fa')) + VV.chip(298, 82 + t, 'valores', 'fg') + K.t(250, 132, '¿se permite?', 's tg'));
    const doc = (x, extra) => K.r(x, 164, 56, 50, 'fc', 6) + [176, 186, 196].map(y => K.l(x + 8, y, x + 40, y, 'lm')).join('') + extra;
    const bien = x => K.l(x + 36, 202, x + 41, 208, 'lo gr') + K.l(x + 41, 208, x + 51, 196, 'lo gr');
    h += K.f(v.c, doc(40, VV.chip(96, 168, '$', 'ff')) + K.t(68, 234, '¿quién pagó?', 's tf'));
    h += K.f(clip(v.d * 2), doc(152, bien(152))) + K.f(clip(v.d * 2 - 1), doc(222, bien(222))) + K.f(v.d, K.t(215, 234, '¿lo repitieron otros?', 's tg'));
    return h + K.f(v.e, K.t(250, 152, 'sin datos sale caro', 's tf'));
  };

  xpLec('icf-cn-cts-1', [
    ['Prevenir y curar',
      xpMira('dibujo', 'Empecemos por la idea: **vacuna** previene, **antibiótico** mata **bacterias**; contra virus, no.', { dib: remedios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 232 }, [
        ['Deja memoria para reconocer al virus.', { a: 1 }],
        ['Este solo sirve contra bacterias.', { b: 1 }],
        ['La gripa es un virus: no sirve.', { c: 1 }],
        ['Y crea bacterias resistentes.', { d: 1 }],
        ['Si casi todos están protegidos, no circula.', { e: 1 }],
      ], 'Prevenir no es curar.'),
      xpHaz('hoja', 'Un niño tiene varicela, causada por un virus. Subraya lo que **no** sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Reposo y líquidos'], ['Un antibiótico contra el virus'], ['No contagiar a otros']], pista: '¿Contra qué actúa el antibiótico?' }, 'Los antibióticos no actúan contra virus.')],
    ['Comparar riesgos',
      xpMira('dibujo', 'Segunda idea: los riesgos se comparan en **proporción**.', { dib: riesgos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 258 }, [
        ['Con cinturón, 5 heridos de 500.', { a: 1 }, '$5 \\div 500$'],
        ['Sin cinturón, 3 heridos de 20.', { b: 1 }, '$3 \\div 20$'],
        ['Cinco es más que tres…', { c: 1 }],
        ['…pero el riesgo fue quince veces menor.', { c: 0, d: 1 }, '$15 \\div 1 = 15$'],
        ['Los grupos no eran del mismo tamaño.', { e: 1 }],
      ], 'Divide cada caso entre su grupo.'),
      xpHaz('fichas', 'Con vacuna enfermaron 6 de 300; sin ella, 9 de 90. Pon los dos riesgos.', { slots: fila('con', 'sin'), fichas: ['2 %', '10 %', '6 %', '9 %', '3 %'], meta: ['2 %', '10 %'], alto: 96, pista: 'Divide cada uno entre su grupo.' }, '$6 \\div 300$ y $9 \\div 90$.')],
    ['Ver por dentro',
      xpMira('dibujo', 'Tercera idea: cada tecnología **ve** algo y tiene su **cuidado**.', { dib: imagenes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['Atraviesan la carne y paran en el hueso.', { a: 1 }],
        ['Sirve para ver a un bebé.', { b: 1 }],
        ['Muestra tejidos blandos; sin metales.', { c: 1 }],
        ['Su energía puede dañar el ADN.', { d: 1 }],
        ['Se compara el beneficio con el riesgo.', { e: 1 }],
      ], 'Beneficio frente a riesgo.'),
      xpHaz('hoja', 'Pon al margen la técnica más adecuada.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['ecografía', 'rayos X'], meta: [1, 0], paras: [['Ver si un brazo se quebró'], ['Ver el corazón de un bebé por nacer']], pista: 'Alguna no va ahí: ¿hueso o bebé?' }, 'El hueso detiene los rayos X; el sonido no daña el ADN.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Se enfermaron 40 vacunados y 30 sin vacunar». Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El color de la vacuna'], ['El nombre del médico'], ['Cuántos había en cada grupo']], pista: '¿Con qué se divide?' }, 'Sin el tamaño de los grupos no hay riesgo que comparar.')],
  ], 'Prevenir, comparar y ver por dentro.');

  xpLec('icf-cn-cts-2', [
    ['Energía',
      xpMira('dibujo', 'Empecemos por la idea: toda fuente de energía tiene **ventajas** y **costos**.', { dib: energias, v: { a: 0, n: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['Estas fuentes son renovables.', { a: 1 }],
        ['Por eso hacen falta baterías.', { n: 1, b: 1 }],
        ['Sueltan gases al quemarse.', { n: 0, c: 1 }],
        ['Paneles y baterías exigen minerales.', { d: 1 }],
        ['Se decide mirando todo el ciclo.', { e: 1 }],
      ], 'Ventajas y costos de principio a fin.'),
      xpHaz('hoja', 'Subraya la **desventaja** de los paneles solares.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Se repone cada día'], ['De noche no producen'], ['No sueltan humo al funcionar']], pista: 'Las otras son ventajas.' }, 'De noche hace falta guardar energía.')],
    ['Efecto invernadero',
      xpMira('dibujo', 'Segunda idea: el efecto invernadero es **necesario**; el problema es su **aumento**.', { dib: invernadero, v: { a: 0, b: 0, p: 0, q: 0, w: 0, t: 0.25, h: 0, f: 0 }, alto: 226 }, [
        ['La luz pasa y calienta el suelo.', { a: 1, t: 0.45 }],
        ['El suelo devuelve calor.', { b: 1 }],
        ['Una parte no se escapa.', { q: 1, t: 0.6 }],
        ['Sin eso, el planeta sería helado.', { q: 0, h: 1, t: 0.06 }],
        ['Al quemar y talar, los gases aumentan.', { p: 1, q: 1, h: 0, f: 1, t: 0.95 }],
      ], 'Necesario, pero sin exceso.'),
      xpHaz('fichas', 'Un carro suelta 2 kg de CO₂ por cada 10 km. Pon los kg en 150 km y en un mes de 900 km.', { slots: fila('150 km', '900 km'), fichas: ['30', '180', '75', '300', '90'], meta: ['30', '180'], alto: 96, pista: 'Cuenta cuántos tramos de 10 km hay.' }, '$15 \\cdot 2 = 30$ y $90 \\cdot 2 = 180$.')],
    ['Residuos',
      xpMira('dibujo', 'Tercera idea: primero **reducir**, después **reutilizar** y al final **reciclar**.', { dib: residuos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 248 }, [
        ['Lo que no se produce no contamina.', { a: 1 }],
        ['Usar otra vez casi no gasta.', { b: 1 }],
        ['Reciclar también gasta energía.', { c: 1 }],
        ['Sus metales ensucian agua y suelo.', { d: 1 }],
        ['Lo orgánico sirve de compost.', { e: 1 }],
      ], 'En ese orden.'),
      xpHaz('hoja', 'Subraya la acción que es **reducir**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Fundir botellas'], ['Sembrar en una lata vieja'], ['Llevar vaso propio y no pedir uno']], pista: 'Evita que el residuo aparezca.' }, 'No se produce el vaso desechable.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se quiere saber si una turbina afecta a los murciélagos. Subraya lo mejor.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Contarlos antes y después, y en un lugar sin turbina'], ['Preguntar si les gustan'], ['Suponer que no']], pista: 'Mide y compara.' }, 'Comparar permite corregir.')],
  ], 'Costos, aumento y reducir primero.');

  xpLec('icf-cn-cts-3', [
    ['Testimonio y prueba',
      xpMira('dibujo', 'Empecemos por la idea: un **testimonio** no es una **prueba**.', { dib: testimonio, v: { a: 0, b: 0, c: 0, j: 0, d: 0, e: 0 }, alto: 250 }, [
        ['Un testimonio puede ser sincero.', { a: 1 }],
        ['Pero quizá habría mejorado igual.', { b: 1 }],
        ['O fue el efecto de esperarlo.', { c: 1 }],
        ['Y solo se muestran los casos buenos.', { j: 1, d: 1 }],
        ['Por eso hace falta comparar.', { d: 0, e: 1 }],
      ], 'Sincero no es lo mismo que probado.'),
      xpHaz('hoja', 'Subraya la evidencia **más sólida** de que un jarabe sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Mil comentarios'], ['Lo toma una cantante'], ['Mejoró más que uno falso, al azar']], pista: 'Busca una comparación.' }, 'Hay grupo de control y azar.')],
    ['Un buen experimento',
      xpMira('dibujo', 'Segunda idea: **azar**, **control** y **doble ciego** dejan **un solo** cambio.', { dib: ensayo, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 228 }, [
        ['Así no quedan los sanos a un lado.', { a: 1 }],
        ['Todos creen recibir lo mismo.', { b: 1 }],
        ['Ni el paciente ni quien mide lo sabe.', { c: 1 }],
        ['Si hay diferencia, se sabe de qué es.', { d: 1 }],
        ['Con pocos casos, puede ser el azar.', { e: 1 }],
      ], 'Cambiar una sola cosa.'),
      xpHaz('hoja', 'Pon al margen qué regla se **incumplió**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['control', 'azar'], meta: [1, 0], paras: [['Los jóvenes tomaron el remedio y los viejos, el falso'], ['Todos tomaron el remedio']], pista: 'Alguna no va ahí: ¿cómo se repartieron o con quién se comparó?' }, 'Se repartió por edad; y no hubo con quién comparar.')],
    ['Datos y valores',
      xpMira('dibujo', 'Tercera idea: la ciencia **mide**; la sociedad **decide** con datos y valores.', { dib: decidir, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 244 }, [
        ['Esta se responde midiendo.', { a: 1 }],
        ['Esta también mira lo que importa.', { b: 1 }],
        ['Si lo pagó el vendedor, con cuidado.', { c: 1 }],
        ['Un estudio solo casi nunca basta.', { d: 1 }],
        ['Decidir sin datos sale caro.', { e: 1 }],
      ], 'Datos primero, y después valores.'),
      xpHaz('hoja', 'Subraya la pregunta que la ciencia **sola** puede responder.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['¿Cuántos decibeles hay en la plaza?'], ['¿Debe cerrarse la discoteca?'], ['¿Es justo el cobro?']], pista: '¿Cuál basta con medir?' }, 'Los decibeles se miden; lo demás también se valora.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Con remedio mejoran 45 de 60; con placebo, 30 de 60. Pon los puntos de diferencia y cuántos de más mejoraron.', { slots: fila('puntos', 'de más'), fichas: ['25', '15', '75', '50', '45'], meta: ['25', '15'], alto: 96, pista: 'Pasa cada grupo a porcentaje.' }, '$75\\% - 50\\% = 25$ puntos y $45 - 30 = 15$.')],
  ], 'Comparar, un solo cambio y decidir.');
}
;
//#archivo js/explora-icf-cn-12-pasos.js
// Preicfes · Ciencias Naturales, mundo 13 «Ciencia y Sociedad», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Fotos dibujadas con XLAB.
{
  const X = XLAB;
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const r2 = x => Math.round(x * 100) / 100;

  // Gramos de CO₂ por cada kWh, a escala: a carbón, b gas, c solar, d represa, z todas cuestan algo (spec 2026-11-30-explicaciones-vivas).
  const emisiones = (v, K) => {
    let h = K.t(170, 20, 'gramos de CO₂ por cada kWh', 's tm') + K.l(80, 30, 80, 182, 'lm');
    [['carbón', 1000, v.a, 'ff'], ['gas', 450, v.b, 'fg'], ['solar', 40, v.c, 'fa'], ['represa', 20, v.d, 'fa']].forEach(([nombre, g, f, tono], i) => {
      const y = 40 + i * 38, w = 0.18 * g * f, n = Math.round(g * f);
      h += K.t(72, y + 14, nombre, 's', 'end') + K.f(clip(f * 6), K.r(80, y, Math.max(3, w), 20, tono, 3) + K.t(88 + w, y + 15, n >= 1000 ? '1 000 g' : `${n} g`, 's', 'start'));
    });
    h += K.f(v.a, VV.particulas(264, 62, 56, 12, 5, { tono: 'fM', r: 3, t: 1.4, a: 6 }));
    h += K.f(v.c, VV.chip(262, 126, 'al fabricarla', 'fg')) + K.f(v.d, VV.chip(262, 164, 'inunda tierra', 'fg'));
    return h + K.f(v.z, VV.chip(84, 206, '«cero»', 'fc', 'tm') + K.l(52, 206, 116, 206, 'lf gr') + VV.chip(230, 206, 'todas cuestan algo', 'fg'));
  };
  const clip = x => Math.max(0, Math.min(1, x));
  // Helados y quemaduras suben juntos (a); la flecha apurada (b, c); la causa común (d) y el experimento (e).
  const juntos = (v, K) => {
    const H = [0.12, 0.22, 0.36, 0.6, 0.78, 0.94], Q = [0.05, 0.14, 0.27, 0.45, 0.64, 0.8];
    const linea = (L, cls, tono) => {
      const n = v.a * 5, pts = [];
      for (let i = 0; i <= Math.floor(n + 1e-9); i++) pts.push([46 + i * 48, 100 - L[i] * 66]);
      const k = Math.floor(n + 1e-9), r = n - k;
      if (r > 0.01 && k < 5) pts.push([46 + (k + r) * 48, 100 - (L[k] + (L[k + 1] - L[k]) * r) * 66]);
      return K.pl(pts, cls) + K.c(pts.at(-1)[0], pts.at(-1)[1], 4.5, tono);
    };
    let h = VV.chip(100, 17, 'helados', 'fa') + VV.chip(230, 17, 'quemaduras', 'fg') + K.l(46, 100, 300, 100, 'lm') + K.l(46, 100, 46, 34, 'lm') + K.t(300, 116, 'meses', 's tm', 'end') +
      K.f(clip(v.a * 8), linea(H, 'la gr', 'fA') + linea(Q, 'lg gr', 'fG'));
    h += K.f(v.b, VV.chip(66, 200, 'helados', 'fa') + VV.chip(270, 200, 'quemaduras', 'fg') + VV.flecha(106, 200, 218, 200, 'la gr', { fluye: v.c < 0.5 }));
    h += K.f(v.c, K.l(150, 188, 174, 212, 'lf gr') + K.l(150, 212, 174, 188, 'lf gr'));
    h += K.f(v.d, `<g class="xv-late">${[0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(170, 142, 19, g), ...K.at(170, 142, 26, g), 'lg gr')).join('') + K.c(170, 142, 14, 'fG')}</g>` +
      VV.flecha(146, 156, 92, 183, 'lg gr', { fluye: true }) + VV.flecha(194, 156, 248, 183, 'lg gr', { fluye: true }) + K.t(204, 140, 'mucho sol', 's tg', 'start'));
    return h + K.f(v.e, VV.chip(170, 238, 'experimento con control', 'fo'));
  };

  // Microscopio y lo que se ve en el círculo: k 1 bacterias, 2 un virus junto a una célula, 3 anticuerpos.
  const virus = (x, y, r) => { let q = `<circle cx="${x}" cy="${y}" r="${r}" fill="#9b6ad0" stroke="#5b3590"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; q += `<line x1="${r2(x + r * Math.cos(a))}" y1="${r2(y + r * Math.sin(a))}" x2="${r2(x + (r + 3) * Math.cos(a))}" y2="${r2(y + (r + 3) * Math.sin(a))}" stroke="#5b3590" stroke-width="1.4"/><circle cx="${r2(x + (r + 3.5) * Math.cos(a))}" cy="${r2(y + (r + 3.5) * Math.sin(a))}" r="1.3" fill="#c9a4ef"/>`; } return q; };
  const anti = (x, y, g) => `<g transform="rotate(${g} ${x} ${y})" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"><path d="M${x} ${y + 7} V${y} L${x - 5} ${y - 6} M${x} ${y} L${x + 5} ${y - 6}"/></g>`;
  const micro = (v, K) => {
    const k = v.k || 0, cx = 238, cy = 90;
    let s = X.microscopio(84, 168, 1);
    if (k >= 1) {
      s += `<path d="M78 46 L${cx - 62} ${cy - 20}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="4 4"/><circle cx="${cx}" cy="${cy}" r="64" fill="#f3efe0" stroke="#3b4247" stroke-width="3"/>`;
      [[-30, -28, 20], [-8, -38, -30], [18, -22, 60], [-36, 6, 80], [30, 10, 10], [-14, 30, -50], [10, 40, 35]].forEach(([dx, dy, g]) => { s += `<rect x="${cx + dx - 11}" y="${cy + dy - 5}" width="22" height="10" rx="5" fill="#7cc46a" stroke="#3e8a32" transform="rotate(${g} ${cx + dx} ${cy + dy})"/>`; });
      if (k >= 2) s += virus(cx + 38, cy - 34, 4) + virus(cx + 44, cy - 22, 4) + X.rot(cx, cy + 54, 'virus: casi invisibles');
      if (k >= 3) [[-22, -12, 30], [6, -6, -20], [-20, 20, 70], [20, 26, -40]].forEach(([dx, dy, g]) => { s += anti(cx + dx, cy + dy, g); });
    }
    return X.foto(s + (v.r ? X.rot(140, 28, v.r, 'oscuro') : ''), 200, 'lab');
  };
  // Grupo de 20 (5 × 4): v = 1 vacunados 16; el contagio avanza s pasos desde la persona 7.
  const SIN = [7, 3, 15, 19];
  const grupo = (v, K) => {
    const vac = i => (v.v || 0) > 0.5 && !SIN.includes(i), pasos = Math.floor(v.s || 0), enf = new Set([7]);
    for (let p = 0; p < pasos; p++) [...enf].forEach(i => { const r = Math.floor(i / 5), c = i % 5; [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([a, b]) => { const j = a * 5 + b; if (a >= 0 && a < 4 && b >= 0 && b < 5 && !vac(j)) enf.add(j); }); });
    let h = '';
    for (let i = 0; i < 20; i++) { const x = 70 + (i % 5) * 50, y = 30 + Math.floor(i / 5) * 34; h += K.c(x, y, 12, enf.has(i) ? 'fF' : vac(i) ? 'fo' : 'fc'); if (vac(i)) h += K.t(x, y + 4, '✓', 's'); }
    return h + K.t(170, 172, v.t || '', 'ta');
  };

  xpAmplia('icf-cn-cts-1', {
    conecta: 'icf-cn-herencia-3',
    desde: [
      ['Desde cero: microbios y defensas',
        xpMira('dibujo', 'Antes de la tecnología: hay seres diminutos que causan enfermedades, los **microbios**. Conocerlos dice qué remedio sirve.', { dib: micro, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de selección viste que el ambiente escoge a los que resisten.', {}],
          ['Con un microscopio se ven las bacterias: seres vivos de una sola célula.', { k: 1, r: 'bacterias: células vivas' }],
          ['Los virus son mucho más pequeños y solo se multiplican dentro de una célula.', { k: 2, r: 'virus: dentro de células' }],
          ['El cuerpo tiene defensas: el sistema inmune fabrica anticuerpos.', { k: 3, r: 'anticuerpos' }],
          ['La vacuna enseña a las defensas antes de que llegue el microbio.', { k: 3, r: 'vacuna: enseña' }],
          ['El antibiótico ataca bacterias; contra los virus no sirve.', { k: 3, r: 'antibiótico: bacterias' }],
        ], 'Bacteria: célula viva. Virus: necesita una célula. La vacuna enseña a las defensas; el antibiótico ataca bacterias.'),
        xpHaz('hoja', 'Pon al margen qué es cada uno.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['bacteria', 'virus'], meta: [1, 0], paras: [['Solo se multiplica dentro de una célula.'], ['Ser vivo de una sola célula que se reproduce solo.']], pista: 'Alguna no va ahí: ¿puede vivir por su cuenta?' }, 'El virus necesita una célula; la bacteria es una célula.')],
    ],
    despues: [
      ['Más difícil: la protección de grupo',
        xpMira('dibujo', 'Un paso más: una vacuna protege a quien la recibe, pero cuando casi todos la tienen, también protege a **los demás**.', { dib: grupo, v: { v: 0, s: 0, t: '' }, alto: 184 }, [
          ['Llega un enfermo a un grupo donde nadie está vacunado.', { v: 0, s: 0, t: '1 enfermo' }],
          ['Contagia a sus vecinos, y ellos a los suyos.', { v: 0, s: 4, t: 'se riega por el grupo' }],
          ['Ahora casi todos están vacunados.', { v: 1, s: 0, t: '16 de 20 vacunados' }],
          ['El enfermo no encuentra a quién pasarle el virus.', { v: 1, s: 4, t: 'el contagio se detiene' }],
          ['Hasta los pocos sin vacuna quedan protegidos.', { v: 1, s: 4, t: 'protección de grupo' }],
        ], 'Si casi todos están vacunados, el microbio no encuentra a quién pasar: protege también a los no vacunados.'),
        xpHaz('hoja', 'En un barrio de 100 personas se vacunan 90. Subraya quiénes quedan **más protegidos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Solo los 90 vacunados.'], ['Nadie: la vacuna solo sirve en el laboratorio.'], ['También los 10 sin vacuna, porque el virus circula menos.']], pista: 'Piensa en el grupo de 20: ¿a quién podía contagiar el enfermo?' }, 'Con pocos contagiables, el virus casi no circula.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un colegio, de 200 que se lavaban las manos se enfermaron 6; de 50 que no se las lavaban, 8. ¿Qué conclusión es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Lavarse no sirve, porque igual hubo 6 enfermos.'], ['Sin lavado el riesgo fue mayor: 16 % frente a 3 %.'], ['El riesgo fue casi igual, porque 6 y 8 se parecen.'], ['Hubo más enfermos sin lavado porque eran más estudiantes.']] }, [
        ['Antes de leer, divide cada caso entre su grupo.', {}, '$6 \\div 200 = 3\\%$'],
        ['Sin lavado fueron 8 de 50.', {}, '$8 \\div 50 = 16\\%$'],
        ['La A exige cero enfermos: proteger no es garantizar.', { luz: [0], nota: { 0: 'absoluto' } }],
        ['La C compara totales, no proporciones.', { luz: [2], nota: { 2: 'totales' } }],
        ['La D usa un dato falso: sin lavado eran menos.', { luz: [3], nota: { 3: 'dato falso' } }],
        ['La B compara bien: más de cinco veces el riesgo.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Compara riesgos con el porcentaje de cada grupo; desconfía de los totales y de los absolutos.'),
      xpHaz('hoja', 'Con un jarabe la gripa dura 5 días; sin él, también 5 días, en grupos parecidos. Subraya la afirmación con **evidencia**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El jarabe cura la gripa.'], ['El jarabe es peligroso.'], ['Con estos datos, el jarabe no acorta la gripa.'], ['La gripa la causa una bacteria.']], pista: 'Compara los dos grupos: ¿hubo alguna diferencia?' }, 'Sin diferencia entre grupos, no hay evidencia de que sirva.')],
    cierre: 'La vacuna previene, el antibiótico solo sirve contra bacterias, y los riesgos se comparan en proporción.',
  });

  // Sol, embalse, represa con turbina, torre y casa: k 1 embalse, 2 turbina, 3 la casa se ilumina.
  const represa = (v, K) => {
    const k = v.k || 0;
    let s = X.sol(38, 34, 16) + `<path d="M0 132 Q60 124 150 130 V172 H0Z" fill="#4f97c9" opacity="${k >= 1 ? 0.95 : 0.6}"/><path d="M0 136 Q60 128 150 134" stroke="#bfe3f7" stroke-width="1.4" fill="none" opacity=".7"/>` +
      `<path d="M150 112 L170 112 L178 172 L150 172Z" fill="#b9c0c4" stroke="#6f787e"/><path d="M178 172 Q200 162 236 172Z" fill="#4f97c9"/>`;
    if (k >= 2) { s += `<circle cx="188" cy="160" r="9" fill="url(#xlb-metal)" stroke="#4d565c"/>`; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; s += `<line x1="188" y1="160" x2="${r2(188 + 8 * Math.cos(a))}" y2="${r2(160 + 8 * Math.sin(a))}" stroke="#2f3539" stroke-width="2"/>`; } }
    s += `<path d="M236 172 L246 78 L256 172 M240 120 H252 M238 140 H254 M243 96 H249" stroke="#5b646a" stroke-width="2" fill="none"/>` + X.cable([[194, 152], [246, 82], [296, 110]], '#2b2f33');
    s += X.edificio(300, 172, 58, 'casa');
    if (k >= 3) s += `<circle cx="300" cy="148" r="16" fill="url(#xlb-luz)"/>`;
    return X.foto(s + (v.r ? X.rot(110, 26, v.r, 'oscuro') : ''), 200, 'campo', 172);
  };

  xpAmplia('icf-cn-cts-2', {
    conecta: 'icf-cn-ecosistemas-2',
    desde: [
      ['Desde cero: de dónde sale la energía',
        xpMira('dibujo', 'Antes de comparar: la luz de tu casa sale de algún lado. En Colombia, buena parte viene del agua de los ríos.', { dib: represa, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de ciclos viste que el carbono pasa del aire a los seres vivos y vuelve.', {}],
          ['Un recurso es algo de la naturaleza que usamos: agua, sol, petróleo.', { r: 'recursos' }],
          ['La represa guarda el agua del río en un embalse.', { k: 1, r: 'embalse' }],
          ['El agua cae, mueve una turbina y se produce electricidad.', { k: 2, r: 'turbina: electricidad' }],
          ['Los cables la llevan hasta las casas.', { k: 3, r: 'la casa se ilumina' }],
          ['El agua vuelve con la lluvia: es renovable. El petróleo no vuelve: no renovable.', { k: 3, r: 'renovable o no' }],
        ], 'Recurso renovable: se repone, como el agua y el sol. No renovable: se acaba, como el petróleo y el carbón.'),
        xpHaz('hoja', 'Pon al margen qué tipo de recurso es cada uno.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['renovable', 'no renovable'], meta: [1, 0], paras: [['Gas natural sacado de un pozo.'], ['Viento que mueve un molino.']], pista: 'Alguna no va ahí: ¿se repone solo o se acaba?' }, 'El viento vuelve a soplar; el gas del pozo se acaba.')],
    ],
    despues: [
      ['Más difícil: comparar fuentes en una tabla',
        xpMira('dibujo', 'Un paso más: muchas veces te dan una **tabla** de emisiones por cada kWh. Ninguna fuente sale en cero si se cuenta su fabricación.', { dib: emisiones, v: { a: 0, b: 0, c: 0, d: 0, z: 0 }, alto: 226 }, [
          ['El carbón es el que más gas suelta por cada kWh.', { a: 1 }],
          ['El gas suelta menos de la mitad.', { b: 1 }],
          ['La solar no suelta humo al funcionar, pero fabricar paneles sí.', { c: 1 }],
          ['La represa suelta poco gas, pero inunda tierra.', { d: 1 }],
          ['Por eso «nada» es una trampa: todas tienen algún costo.', { z: 1 }],
        ], 'Compara por kWh y con todo el ciclo; ninguna fuente es gratis para el ambiente.'),
        xpHaz('fichas', 'Una casa gasta 150 kWh al mes. Con la tabla, pon los kg de CO₂ al mes si la energía viene del carbón y si viene de la represa.', { slots: fila('carbón (kg)', 'represa (kg)'), fichas: ['150', '3', '15', '30', '1 000'], meta: ['150', '3'], alto: 96, pista: 'Multiplica los kWh por los gramos de cada fuente y pasa a kilos.' }, '$150 \\cdot 1\\,000$ g son 150 kg; $150 \\cdot 20$ g son 3 kg.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Al construir una represa se inunda un bosque. ¿Cuál es la consecuencia **más directa** sobre el ambiente?', { letras: ['A', 'B', 'C', 'D'], paras: [['Se acaba para siempre el agua del río.'], ['Sube de inmediato la temperatura de todo el planeta.'], ['Se pierde el hábitat de las plantas y animales del bosque.'], ['La represa empieza a producir petróleo.']] }, [
        ['La pregunta pide lo más directo, no lo más lejano.', {}],
        ['La A usa un absoluto: el río sigue, solo se represa.', { luz: [0], nota: { 0: 'absoluto' } }],
        ['La B es una consecuencia lejana y exagerada.', { luz: [1], nota: { 1: 'lejana' } }],
        ['La D no tiene nada que ver con una represa.', { luz: [3], nota: { 3: 'sin relación' } }],
        ['La C sale directo del dato: el bosque queda bajo el agua.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Distingue la consecuencia directa de la lejana, y desconfía de «para siempre» y «todo».'),
      xpHaz('hoja', 'Un colegio quiere bajar la basura de botellas plásticas. Subraya la acción que más **reduce**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Reciclar todas las botellas.'], ['Quemar las botellas en el patio.'], ['Enterrar las botellas.'], ['Instalar un filtro de agua y usar termos propios.']], pista: 'Reducir es que la botella ni siquiera llegue.' }, 'Sin botellas compradas no hay residuo que reciclar.')],
    cierre: 'Toda fuente tiene ventajas y costos en su ciclo; el exceso de gases calienta, y reducir va primero.',
  });

  // Testimonio y evidencia: una persona con cartel; luego dos grupos de 5 (remedio y placebo) y los que mejoran.
  const evidencia = (v, K) => {
    const k = v.k || 0;
    let s = X.persona(48, 172, 1.1, '#8a5aa8', k >= 1 ? { cartel: '¡Me sirvió!' } : {});
    if (k >= 2) {
      for (let i = 0; i < 5; i++) s += X.persona(128 + i * 18, 172, 0.68, k >= 3 && i < 4 ? '#43a047' : '#9aa3a8') + X.persona(232 + i * 18, 172, 0.68, k >= 3 && i < 2 ? '#43a047' : '#9aa3a8');
      s += X.rot(164, 100, 'remedio') + X.rot(268, 100, 'placebo');
    }
    return X.foto(s + (v.r ? X.rot(216, 26, v.r, 'oscuro') : ''), 200, 'lab');
  };

  xpAmplia('icf-cn-cts-3', {
    conecta: 'icf-cn-indaga-2',
    desde: [
      ['Desde cero: qué es una evidencia',
        xpMira('dibujo', 'Antes de decidir: no todo lo que se dice es una prueba. Una **evidencia** es algo medido que cualquiera puede revisar.', { dib: evidencia, v: { k: 0, r: '' }, alto: 200 }, [
          ['En la lección de datos viste que importa hacia dónde van todos los datos, no uno suelto.', {}],
          ['Una persona asegura: «a mí me sirvió». Eso es un testimonio.', { k: 1, r: 'testimonio' }],
          ['Una evidencia es un dato medido que se puede revisar.', { k: 1, r: 'evidencia: medida' }],
          ['Para medir se arman dos grupos parecidos: uno con remedio y otro con placebo.', { k: 2, r: 'dos grupos' }],
          ['El placebo es una pastilla falsa que se ve igual.', { k: 2, r: 'placebo: falsa' }],
          ['Se cuentan los que mejoran en cada grupo y se comparan.', { k: 3, r: '4 de 5 frente a 2 de 5' }],
        ], 'Testimonio: lo que alguien cuenta. Evidencia: datos medidos en grupos que se comparan.'),
        xpHaz('hoja', 'Subraya la que es una **evidencia** medida.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['«Siento que el té me quita el estrés».'], ['«Mi abuela dice que funciona».'], ['«En 50 personas, la presión bajó 10 puntos con el ejercicio».']], pista: 'Busca la que tiene números que alguien midió.' }, 'Datos medidos en un grupo: evidencia.')],
    ],
    despues: [
      ['Más difícil: ir juntos no es causar',
        xpMira('dibujo', 'Un paso más: que dos cosas **suban juntas** no prueba que una cause la otra. Puede haber una tercera detrás.', { dib: juntos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 256 }, [
          ['Los datos muestran que las dos cosas suben juntas.', { a: 1 }],
          ['La conclusión apurada: una causa la otra.', { b: 1 }],
          ['Pero el helado no tiene nada que ver con la piel al sol.', { c: 1 }],
          ['Hay una causa común: los días soleados traen las dos.', { d: 1 }],
          ['Para probar una causa se necesita un experimento con control.', { e: 1 }],
        ], 'Ir juntos no es causar: busca una tercera causa o un experimento con control.'),
        xpHaz('hoja', 'Los niños con más libros en casa sacan mejores notas. Subraya la conclusión **más cuidadosa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Comprar libros sube las notas, seguro.'], ['Van juntos, pero puede haber otra causa, como el tiempo que les dedican.'], ['Los libros bajan las notas.']], pista: 'Van juntos: ¿eso solo prueba que uno causa el otro?' }, 'Correlación no es causa: puede haber otra explicación.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un anuncio dice: «9 de cada 10 dentistas recomiendan la crema X». ¿Qué haría falta para **confiar** en ese dato?', { letras: ['A', 'B', 'C', 'D'], paras: [['Nada: si lo dicen dentistas, es cierto.'], ['Saber de qué color es la crema.'], ['Que la crema sea la más cara.'], ['Saber a cuántos dentistas preguntaron y quién pagó la encuesta.']] }, [
        ['Pregúntate: ¿cuántos casos hay y quién los contó?', {}],
        ['La A acepta por autoridad, sin mirar los datos.', { luz: [0], nota: { 0: 'autoridad' } }],
        ['La B no tiene que ver con la pregunta.', { luz: [1], nota: { 1: 'no importa' } }],
        ['La C confunde precio con calidad.', { luz: [2], nota: { 2: 'no importa' } }],
        ['La D pide el tamaño de la muestra y quién pagó: eso decide.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Ante un dato, pregunta cuántos casos hubo, cómo se escogieron y quién pagó el estudio.'),
      xpHaz('hoja', 'Un concejo debe decidir si fumigar un barrio contra el zancudo. Subraya la pregunta que la ciencia responde **midiendo**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['¿Es justo que paguen los vecinos?'], ['¿Qué barrio es más bonito?'], ['¿A quién le gusta el olor?'], ['¿Cuántos zancudos hay antes y después, comparado con un barrio sin fumigar?']], pista: 'Busca la que se responde con un conteo y una comparación.' }, 'Contar y comparar con un control: eso lo responde la ciencia.')],
    cierre: 'Un testimonio no es prueba: compara grupos con control, desconfía de la correlación y decide con datos y valores.',
  });
}
;
//#archivo js/explora-icf-en-base.js
// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): explicación de cada lección, desde cero,
// en español con ejemplos en inglés. Escenas: la hoja, un reloj, un cuarto con un gato y letreros XLAB. Los «Tu turno» se hacen
// sobre la escena; solo la práctica del examen es A–D. Ejemplos propios, distintos de los de los ejercicios.
{
  const X = XLAB, ABCD = ['A', 'B', 'C', 'D'];
  const n = v => Math.round(v * 10) / 10;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;

  // El reloj de pared: v { h, m, r }.
  const reloj = v => {
    const cx = 170, cy = 90, at = (g, r) => [cx + r * Math.sin(g * Math.PI / 180), cy - r * Math.cos(g * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="74" fill="#fffdf6" stroke="#46545c" stroke-width="5"/>`;
    for (let i = 1; i <= 12; i++) { const [x, y] = at(i * 30, 59); s += T(x, y + 4, i, '#1d2328', 12); }
    const [hx, hy] = at(((v.h % 12) + v.m / 60) * 30, 34), [mx, my] = at(v.m * 6, 50);
    s += `<line x1="${cx}" y1="${cy}" x2="${n(hx)}" y2="${n(hy)}" stroke="#1d2328" stroke-width="5" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${n(mx)}" y2="${n(my)}" stroke="#a3242a" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="#1d2328"/>`;
    return X.foto(s + (v.r ? X.rot(170, 182, v.r, 'oscuro') : ''), v.alto || 196, 'mesa');
  };
  // Un cuarto: silla, caja y gato. v { p: 0 encima, 1 debajo, 2 al lado, 3 en la caja, r }.
  const SITIO = [[162, 73], [162, 138], [262, 138], [56, 122]];
  const cuarto = v => {
    let s = '<rect x="132" y="84" width="62" height="10" rx="3" fill="#a0713f"/><rect x="188" y="40" width="8" height="52" rx="3" fill="#8b5f30"/><rect x="136" y="94" width="7" height="62" fill="#7a5229"/><rect x="183" y="94" width="7" height="62" fill="#7a5229"/>';
    const [x, y] = SITIO[Math.max(0, Math.min(3, Math.round(v.p)))];
    const gato = `<path d="M${x - 13} ${y - 12} l3 -13 l8 9z M${x + 13} ${y - 12} l-3 -13 l-8 9z" fill="#d9822b"/><circle cx="${x}" cy="${y - 4}" r="15" fill="#e8963c"/><circle cx="${x - 5}" cy="${y - 7}" r="2" fill="#1d2328"/><circle cx="${x + 5}" cy="${y - 7}" r="2" fill="#1d2328"/><path d="M${x - 4} ${y + 2} q4 3 8 0" stroke="#1d2328" fill="none"/>`;
    s += gato + '<rect x="24" y="122" width="64" height="34" rx="4" fill="#c9a06a" stroke="#7a5229"/>' + T(56, 144, 'box', '#3b2a12', 11) + T(162, 106, 'chair', '#1d2328', 11);
    return X.foto(s + (v.r ? X.rot(170, 24, v.r, 'oscuro') : ''), v.alto || 180, 'lab');
  };
  // Letreros: v.i = índice.
  const LETREROS = [['NO PHOTOS', 'rojo'], ['STAFF ONLY', 'metal'], ['PLEASE QUEUE HERE', 'azul'], ['WET FLOOR', 'peligro']];
  const letrero = v => { const [t, tipo] = LETREROS[Math.round(v.i)]; return X.foto(X.aviso(60, 36, 220, 92, [t], tipo) + (v.r ? X.rot(170, 164, v.r, 'oscuro') : ''), 180, 'ciudad'); };

  const RV = o => ({ h: 12, m: 0, r: '', alto: 196, ...o });
  const CV = o => ({ p: 0, r: '', alto: 180, ...o });

  // ------------------------------------------------------------------------------------------------------ 1 · I am, you are
  xpLec('icf-en-base-1', [
    ['To be: soy y estoy',
      xpMira('hoja', 'El verbo **to be** quiere decir **ser** o **estar**. Cambia según quién sea el sujeto.', { paras: [['I', 'am', 'happy.'], ['He', 'is', 'my brother.'], ['They', 'are', 'at home.']] }, [
        ['Con «I», que es yo, va siempre «am».', { luz: [0, 1], nota: { 0: 'yo estoy' } }],
        ['Con una sola persona, «he» o «she», va «is».', { luz: [3, 4], nota: { 1: 'él es' } }],
        ['Con varias personas, «they», va «are».', { luz: [6, 7], nota: { 2: 'ellos están' } }],
        ['«You» y «we» también usan «are».', {}],
      ], 'La regla: I am · he, she, it is · we, you, they are.'),
      xpHaz('hoja', 'Pon al margen la forma que va con cada sujeto.', { modo: 'margen', rotulos: ['is', 'am', 'are'], meta: [1, 2, 0], paras: [['I ___ from Neiva.'], ['We ___ cousins.'], ['She ___ a doctor.']], pista: 'Mira el sujeto: yo, varios o una sola persona.' }, '«I am», «We are» y «She is».')],
    ['Decir que no',
      xpMira('hoja', 'Para negar, se pone **not** después del verbo.', { paras: [['I am', 'not', 'tired.'], ['He is', 'not', 'at school.'], ['They are', 'not', 'ready.']] }, [
        ['«I am not tired» es: no estoy cansado.', { luz: [0, 1, 2] }],
        ['«He is not at school» es: él no está en el colegio.', { luz: [3, 4, 5] }],
        ['En corto se escribe «He isn\'t» o «They aren\'t».', { luz: [4, 7] }],
        ['«I am not» se acorta como «I\'m not».', { luz: [1] }],
      ], 'Se niega con «not»: isn\'t, aren\'t, I\'m not.'),
      xpHaz('hoja', 'Subraya las oraciones **negativas**.', { modo: 'toca', meta: [1, 3], paras: [['She is my aunt.'], ['I am not hungry.'], ['We are friends.'], ["The dog isn't big."]], pista: 'Busca «not» o la terminación «n\'t».' }, '«I am not hungry» y «The dog isn\'t big» niegan.')],
    ['Preguntar y contestar',
      xpMira('hoja', 'En la pregunta, el verbo **pasa al comienzo**.', { paras: [['You are', 'a student.'], ['Are you', 'a student?'], ['Yes, I am.', "No, I'm not."]] }, [
        ['La afirmación empieza con el sujeto: «You are».', { luz: [0] }],
        ['La pregunta empieza con el verbo: «Are you».', { luz: [2] }],
        ['La respuesta corta afirmativa es «Yes, I am».', { luz: [4] }],
        ['La negativa es «No, I\'m not».', { luz: [5] }],
      ], 'Pregunta: verbo, sujeto y signo de interrogación al final.'),
      xpHaz('hoja', 'Subraya las **preguntas**.', { modo: 'toca', meta: [0, 2], paras: [['Is he your father?'], ['He is a driver.'], ['Are they from Pasto?'], ['They are from Cali.']], pista: 'Mira cuáles empiezan con el verbo.' }, '«Is he…?» y «Are they…?» empiezan con el verbo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«My friends ___ not at the park.» Toca la palabra que falta.', { modo: 'toca', meta: [2], paras: [['am'], ['is'], ['are'], ['be']], pista: '«My friends» habla de varias personas.' }, 'La frase completa es «My friends are not at the park».')],
  ], 'To be es ser o estar: am, is, are; se niega con not y se pregunta poniendo el verbo primero.');

  xpAmplia('icf-en-base-1', {
    conecta: null,
    desde: [
      ['Desde cero: quién es quién',
        xpMira('hoja', 'Los **pronombres** reemplazan nombres: dicen **quién** hace algo sin repetirlo.', { paras: [['I', 'you'], ['he', 'she', 'it'], ['we', 'they']] }, [
          ['«I» es yo y «you» es tú o ustedes.', { luz: [0, 1] }],
          ['«He» es él y «she» es ella.', { luz: [2, 3] }],
          ['«It» es para una cosa o un animal; a una mascota querida le dicen «he» o «she».', { luz: [4] }],
          ['«We» es nosotros y «they», ellos o ellas; «they» vale también para varias cosas.', { luz: [5, 6] }],
          ['Si hablas de tu mamá sin repetir el nombre, usas «she».', { luz: [3] }],
        ], 'I yo, you tú, he él, she ella, it cosa o animal, we nosotros, they ellos.'),
        xpHaz('hoja', 'Pon al margen qué pronombre usarías.', { modo: 'margen', rotulos: ['he', 'they', 'she'], meta: [2, 0, 1], paras: [['Mi hermana Ana'], ['El señor Ruiz'], ['Pedro y Lucía']], pista: 'Piensa si es un hombre, una mujer o varias personas.' }, 'Ana es «she», el señor Ruiz «he» y Pedro y Lucía «they».'),
        xpHaz('hoja', 'Toca los pronombres que hablan de **una sola persona**.', { modo: 'toca', meta: [0, 2], paras: [['he'], ['they'], ['she'], ['we']], pista: 'Descarta los que hablan de varias personas.' }, '«He» y «she» son una persona; «they» y «we», varias.')],
    ],
    despues: [
      ['Más difícil: las formas cortas',
        xpMira('hoja', 'Al hablar, las palabras se **juntan** con un apóstrofo.', { paras: [['I am', "I'm"], ['He is', "He's"], ['They are', "They're"], ['is not', "isn't"]] }, [
          ['«I am» se dice «I\'m».', { luz: [0, 1] }],
          ['«He is» se vuelve «He\'s».', { luz: [2, 3] }],
          ['«They are» se vuelve «They\'re».', { luz: [4, 5] }],
          ['Y «is not» queda «isn\'t».', { luz: [6, 7] }],
        ], 'El apóstrofo marca las letras que se quitan: I\'m, he\'s, isn\'t.'),
        xpHaz('hoja', 'Pon al margen la forma larga.', { modo: 'margen', rotulos: ['we are', 'I am', 'she is'], meta: [1, 2, 0], paras: [["I'm"], ["She's"], ["We're"]], pista: 'La primera parte dice quién; las letras que faltan son del verbo.' }, "«I'm» es I am, «She's» es she is y «We're» es we are.")],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay un **hueco** y eliges la palabra que lo completa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['My parents ___ at work today.'], ['are'], ['is'], ['am'], ['be']] }, [
        ['Primero busca el sujeto: «My parents», dos personas.', { luz: [0] }],
        ['La B es para una sola persona.', { luz: [2], nota: { 2: 'una persona' } }],
        ['La C solo va con «I» y la D no va sola.', { luz: [3, 4], nota: { 3: 'solo con I', 4: 'sin forma' } }],
        ['Con varias personas va «are»: la A es correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Mira el sujeto: con él decides am, is o are.'),
      xpHaz('hoja', '«___ your teacher from Cali?» ¿Qué palabra falta?', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Is'], ['Are'], ['Am'], ['Be']], pista: '¿«Your teacher» es una persona o varias?' }, '«Is your teacher from Cali?»: es una sola persona.')],
    cierre: 'Los pronombres dicen quién; to be (am, is, are) dice qué es o cómo está.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · números, hora y días
  xpLec('icf-en-base-2', [
    ['La hora',
      xpMira('dibujo', 'La aguja corta dice la **hora** y la larga, los **minutos**.', { dib: reloj, v: RV({ h: 9 }), alto: 196 }, [
        ['«It\'s nine o\'clock»: son las nueve en punto.', { h: 9, m: 0, r: "nine o'clock" }],
        ['«Half past nine»: las nueve y media.', { h: 9, m: 30, r: 'half past nine' }],
        ['«Quarter past nine»: las nueve y cuarto.', { h: 9, m: 15, r: 'quarter past nine' }],
        ['«Quarter to ten»: un cuarto para las diez.', { h: 9, m: 45, r: 'quarter to ten' }],
      ], "O'clock en punto; past, pasadas; to, para la hora siguiente."),
      xpHaz('dibujo', 'Arrastra las agujas hasta **quarter past two**.', { dib: reloj, v: RV({ h: 12, m: 0, alto: 262 }), metas: { h: 2, m: 15 }, alto: 262,
        manijas: [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos' }], lee: v => `${Math.round(v.h)}:${String(Math.round(v.m)).padStart(2, '0')}` }, '«Quarter past two» son las 2:15.')],
    ['Días y meses',
      xpMira('hoja', 'Los **días** terminan en **-day** y los **meses** se parecen a los nuestros.', { paras: [['Monday', 'Tuesday', 'Wednesday', 'Thursday'], ['Friday', 'Saturday', 'Sunday'], ['January', 'April', 'October', 'December']] }, [
        ['De lunes a jueves: Monday, Tuesday, Wednesday, Thursday.', { luz: [0, 1, 2, 3] }],
        ['Viernes, sábado y domingo: Friday, Saturday, Sunday.', { luz: [4, 5, 6] }],
        ['Algunos meses: enero, abril, octubre y diciembre.', { luz: [7, 8, 9, 10] }],
        ['En inglés, días y meses siempre van con mayúscula.', {}],
      ], 'Monday a Sunday son los días; los meses se escriben con mayúscula.'),
      xpHaz('hoja', 'Pon al margen qué día es.', { modo: 'margen', rotulos: ['viernes', 'martes', 'domingo'], meta: [1, 2, 0], paras: [['Tuesday'], ['Sunday'], ['Friday']], pista: 'Recuerda que la semana empieza con Monday.' }, 'Tuesday es martes, Sunday domingo y Friday viernes.')],
    ['In, on, at',
      xpMira('hoja', '**At** para la hora, **on** para el día, **in** para el mes y la parte del día.', { paras: [['at', 'six o\'clock'], ['on', 'Friday'], ['in', 'May'], ['in', 'the morning'], ['in', 'the afternoon'], ['from … to …', 'Monday, Friday']] }, [
        ['«At six o\'clock»: a las seis.', { luz: [0, 1] }],
        ['«On Friday»: el viernes.', { luz: [2, 3] }],
        ['«In May» es en mayo.', { luz: [4, 5] }],
        ['«In the morning» es por la mañana; «in the evening», al anochecer.', { luz: [6, 7] }],
        ['«In the afternoon» es por la tarde.', { luz: [8, 9] }],
        ['«From Monday to Friday» es desde el lunes hasta el viernes.', { luz: [10, 11] }],
      ], 'At + hora, on + día, in + mes o parte del día.'),
      xpHaz('fichas', 'Completa: ___ Sunday, ___ August y ___ ten o\'clock.', { slots: [{ x: 70, y: 46, w: 90, et: 'Sunday' }, { x: 170, y: 46, w: 90, et: 'August' }, { x: 270, y: 46, w: 90, et: "ten o'clock" }], fichas: ['on', 'in', 'at', 'of'], meta: ['on', 'in', 'at'], alto: 96, pista: 'Mira si es un día, un mes o una hora.' }, '«On Sunday», «in August» y «at ten o\'clock».')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«The shop opens at half past eight.» ¿A qué hora abre? Tócala.', { modo: 'toca', meta: [1], paras: [['a las 8:00'], ['a las 8:30'], ['a las 9:30'], ['a las 8:15']], pista: '«Half past» es y media.' }, '«Half past eight» son las 8:30.')],
  ], 'Los números, la hora con past y to, y los días y meses con on, at e in.');

  xpAmplia('icf-en-base-2', {
    conecta: 'icf-en-base-1',
    desde: [
      ['Desde cero: los números',
        xpMira('hoja', 'Los números del 13 al 19 terminan en **-teen**; las decenas en **-ty**.', { paras: [['one two three four five'], ['six seven eight nine ten'], ['thirteen 13', 'thirty 30'], ['twenty-one 21']] }, [
          ['En la lección anterior viste «to be». Ahora vienen los números.', {}],
          ['Del uno al diez: one, two, three… hasta ten.', { luz: [0, 1] }],
          ['«Thirteen» es trece y «thirty» es treinta.', { luz: [2, 3] }],
          ['Los compuestos llevan guion: «twenty-one» es veintiuno.', { luz: [4] }],
        ], '-teen: del 13 al 19; -ty: 20, 30, 40…; los compuestos, con guion.'),
        xpHaz('hoja', 'Pon al margen cada número en cifras.', { modo: 'margen', rotulos: ['60', '16', '6'], meta: [1, 0, 2], paras: [['sixteen'], ['sixty'], ['six']], pista: 'La terminación cambia el valor: -teen o -ty.' }, 'Sixteen 16, sixty 60 y six 6.'),
        xpHaz('hoja', 'Toca los números **mayores que veinte**.', { modo: 'toca', meta: [1, 3], paras: [['twelve'], ['forty'], ['nineteen'], ['thirty-three']], pista: 'Las terminadas en -teen y «twelve» son menores que veinte.' }, 'Forty es 40 y thirty-three es 33.')],
    ],
    despues: [
      ['Más difícil: -teen o -ty',
        xpMira('hoja', 'Un sonido parecido cambia el precio: **fifteen** no es **fifty**.', { paras: [['fifteen', '15'], ['fifty', '50'], ['The ticket is fifteen thousand.']] }, [
          ['«Fifteen» es quince: termina en -teen.', { luz: [0, 1] }],
          ['«Fifty» es cincuenta: termina en -ty.', { luz: [2, 3] }],
          ['El boleto del ejemplo cuesta quince mil.', { luz: [4] }],
          ['Antes de responder, lee el final de la palabra.', {}],
        ], 'Lee el final: -teen es del 13 al 19 y -ty son las decenas.'),
        xpHaz('hoja', '«The ticket costs eighty thousand pesos.» ¿Qué número es **eighty**?', { modo: 'toca', meta: [1], paras: [['18'], ['80'], ['8']], pista: 'Fíjate en la terminación -ty.' }, '«Eighty» es ochenta.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te dan un aviso con horario y preguntan **cuándo** puedes ir.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['OPEN Monday to Friday, 8 a.m. to 4 p.m.'], ['Saturday at 10'], ['Wednesday at 9'], ['Friday at 6 p.m.'], ['Sunday at 8']] }, [
        ['Abre de lunes a viernes, de 8 a 4.', { luz: [0] }],
        ['La A y la D caen en fin de semana.', { luz: [1, 4], nota: { 1: 'cerrado', 4: 'cerrado' } }],
        ['La C es viernes, pero a las 6 de la tarde ya cerró.', { luz: [3], nota: { 3: 'tarde' } }],
        ['El miércoles a las 9 está abierto: la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Revisa el día y después la hora.'),
      xpHaz('hoja', '«CLASSES: Tuesday and Thursday, in the evening.» ¿Cuándo hay clase?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Monday evening'], ['Thursday evening'], ['Tuesday morning'], ['Saturday evening']], pista: 'Busca un día que aparezca y la parte del día correcta.' }, 'El jueves al anochecer coincide con el aviso.')],
    cierre: 'Cuenta bien los números, lee la hora con past y to, y usa on, at e in.',
  });

  // ------------------------------------------------------------------------------------------------------------ 3 · my world
  xpLec('icf-en-base-3', [
    ['A, an y el plural',
      xpMira('hoja', '**A** o **an** quieren decir «un» o «una»; el plural suele llevar **-s**.', { paras: [['a', 'chair'], ['an', 'apple'], ['two', 'chairs']] }, [
        ['«A chair» es una silla.', { luz: [0, 1] }],
        ['Antes de un sonido de vocal va «an»: «an apple».', { luz: [2, 3] }],
        ['Si son varias, la palabra lleva -s: «chairs».', { luz: [4, 5] }],
        ['Con el plural no se usa «a» ni «an».', {}],
      ], 'A antes de consonante, an antes de vocal; el plural con -s.'),
      xpHaz('hoja', 'Toca las que llevan **an**.', { modo: 'toca', meta: [1, 2], paras: [['___ table'], ['___ egg'], ['___ umbrella'], ['___ house']], pista: 'Mira con qué letra suena el comienzo.' }, '«An egg» y «an umbrella» empiezan con vocal.')],
    ['There is, there are',
      xpMira('hoja', '**There is** y **there are** quieren decir **hay**.', { paras: [['There is', 'a lamp.'], ['There are', 'three windows.'], ["There isn't", 'a piano.']] }, [
        ['Para una sola cosa: «There is a lamp».', { luz: [0, 1] }],
        ['Para varias: «There are three windows».', { luz: [2, 3] }],
        ['Para decir que no hay: «There isn\'t».', { luz: [4, 5] }],
        ['Y para varias que no hay: «There aren\'t».', {}],
      ], 'There is: una; there are: varias; con n\'t, no hay.'),
      xpHaz('hoja', 'Pon al margen qué va en cada oración.', { modo: 'margen', rotulos: ["There aren't", 'There is', 'There are'], meta: [1, 2, 0], paras: [['___ a clock on the wall.'], ['___ five chairs.'], ['___ any plants.']], pista: 'Cuenta cuántas cosas hay y mira la palabra «any».' }, 'Un reloj: there is; cinco sillas: there are; con «any», there aren\'t.')],
    ['Dónde está',
      xpMira('dibujo', '**On** es encima, **under** debajo, **next to** al lado e **in** dentro.', { dib: cuarto, v: CV({ p: 0 }), alto: 180 }, [
        ['«The cat is on the chair»: encima.', { p: 0, r: 'on' }],
        ['«The cat is under the chair»: debajo.', { p: 1, r: 'under' }],
        ['«The cat is next to the chair»: al lado.', { p: 2, r: 'next to' }],
        ['«The cat is in the box»: dentro de la caja.', { p: 3, r: 'in' }],
      ], 'On encima, under debajo, next to al lado, in dentro.'),
      xpHaz('dibujo', 'Arrastra al gato hasta **next to the chair**.', { dib: cuarto, v: CV({ p: 0, alto: 214 }), metas: { p: 2 }, alto: 214,
        manijas: [{ k: 'p', min: 0, max: 3, paso: 1, et: 'lugar del gato' }], lee: v => `on · under · next to · in`.split(' · ')[Math.round(v.p)] }, '«Next to the chair» es al lado de la silla.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«My keys are in my bag.» ¿Dónde están las llaves?', { modo: 'toca', meta: [2], paras: [['encima del bolso'], ['debajo del bolso'], ['dentro del bolso']], pista: '«In» habla del interior.' }, '«In my bag» es dentro de mi bolso.')],
  ], 'A, an y el plural; there is y there are para decir qué hay; on, under, next to e in para el lugar.');

  xpAmplia('icf-en-base-3', {
    conecta: 'icf-en-base-2',
    desde: [
      ['Desde cero: tu gente y tu casa',
        xpMira('hoja', 'Las palabras de todos los días: **familia**, **casa** y **calle**.', { paras: [['mother', 'father', 'sister', 'brother'], ['kitchen', 'bedroom', 'bathroom'], ['school', 'hospital', 'market']] }, [
          ['En la lección anterior viste números y días. Ahora, tu mundo.', {}],
          ['La familia: mamá, papá, hermana y hermano.', { luz: [0, 1, 2, 3] }],
          ['La casa: cocina, habitación y baño.', { luz: [4, 5, 6] }],
          ['La calle: colegio, hospital y mercado.', { luz: [7, 8, 9] }],
        ], 'Aprende las palabras por grupos: familia, casa y calle.'),
        xpHaz('hoja', 'Pon al margen de qué grupo es cada palabra.', { modo: 'margen', rotulos: ['calle', 'familia', 'casa'], meta: [1, 2, 0], paras: [['uncle (tío)'], ['living room (sala)'], ['bank (banco)']], pista: 'Piensa si es una persona, un cuarto o un lugar de la ciudad.' }, 'Uncle es familia, living room es de la casa y bank, de la calle.'),
        xpHaz('hoja', 'Toca las partes de una **casa**.', { modo: 'toca', meta: [0, 2], paras: [['garden'], ['doctor'], ['bedroom'], ['cinema']], pista: 'Busca los espacios donde se vive.' }, 'Garden y bedroom son partes de la casa.')],
    ],
    despues: [
      ['Más difícil: oficios y lugares',
        xpMira('hoja', 'Muchos textos juntan **quién** trabaja y **dónde**.', { paras: [['A nurse works at a hospital.'], ['A cook works in a restaurant.'], ['A teacher works at a school.']] }, [
          ['La enfermera trabaja en un hospital.', { luz: [0] }],
          ['El cocinero trabaja en un restaurante.', { luz: [1] }],
          ['El profesor trabaja en un colegio.', { luz: [2] }],
          ['Antes de un oficio en singular va «a» o «an».', {}],
        ], 'El oficio lleva «a» o «an»: a nurse, an engineer.'),
        xpHaz('hoja', 'Pon al margen dónde trabaja cada persona.', { modo: 'margen', rotulos: ['farm (finca)', 'bank (banco)', 'library (biblioteca)'], meta: [2, 0, 1], paras: [['a librarian'], ['a farmer'], ['a cashier (cajero)']], pista: 'La palabra del oficio se parece a su lugar o a su trabajo.' }, 'La bibliotecaria en la biblioteca, el agricultor en la finca y el cajero en el banco.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay una **definición** y eliges la palabra que describe.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['You cook your food in this room.'], ['bedroom'], ['garden'], ['kitchen'], ['bathroom']] }, [
        ['La pista: «cook», cocinar, y «room», un cuarto.', { luz: [0] }],
        ['En la A se duerme y en la D se baña uno.', { luz: [1, 4], nota: { 1: 'dormir', 4: 'baño' } }],
        ['La B es el jardín: no es un cuarto.', { luz: [2], nota: { 2: 'afuera' } }],
        ['Se cocina en la cocina: la C.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Busca en la definición la acción y el tipo de lugar.'),
      xpHaz('hoja', '«You go there when you are ill.» ¿Qué lugar es?', { modo: 'toca', letras: ABCD, meta: [2], paras: [['school'], ['market'], ['hospital'], ['cinema']], pista: 'La palabra «ill» es lo mismo que enfermo.' }, 'Cuando alguien está enfermo va al hospital.')],
    cierre: 'Familia, casa y calle; a, an y plural; there is, there are y las palabras de lugar.',
  });

  // --------------------------------------------------------------------------------------------------- 4 · do it, don't do it
  xpLec('icf-en-base-4', [
    ["Don't: prohibido",
      xpMira('hoja', '**Don\'t** antes del verbo quiere decir **no lo hagas**.', { paras: [['Open', 'your book.'], ["Don't open", 'the door.'], ["Don't talk", 'now.']] }, [
        ['«Open your book» pide abrir el libro.', { luz: [0, 1] }],
        ['«Don\'t open the door»: no abras la puerta.', { luz: [2, 3] }],
        ['«Don\'t talk now»: no hables ahora.', { luz: [4, 5] }],
        ['«Please» al comienzo lo hace más amable.', {}],
      ], 'Verbo solo: hazlo. Don\'t + verbo: no lo hagas.'),
      xpHaz('hoja', 'Toca las **prohibiciones**.', { modo: 'toca', meta: [1, 3], paras: [['Sit down.'], ["Don't touch."], ['Wash your hands.'], ["Don't smoke here."]], pista: 'Busca la palabra que niega.' }, 'Las dos que empiezan con «Don\'t» prohíben.')],
    ["Can y can't",
      xpMira('hoja', '**Can** quiere decir **puedes**; **can\'t**, **no puedes**.', { paras: [['You', 'can', 'park here.'], ['You', "can't", 'swim here.'], ['I', 'can', 'play the guitar.']] }, [
        ['«You can park here»: puedes parquear aquí.', { luz: [0, 1, 2] }],
        ['«You can\'t swim here»: no puedes nadar aquí.', { luz: [3, 4, 5] }],
        ['«Can» también dice lo que alguien sabe hacer.', { luz: [6, 7, 8] }],
        ['Después de «can» el verbo va sin cambios.', {}],
      ], 'Can: permiso o habilidad. Can\'t: no se puede.'),
      xpHaz('hoja', 'Pon al margen qué dice cada oración.', { modo: 'margen', rotulos: ['no está permitido', 'sí se puede', 'sabe hacerlo'], meta: [1, 0, 2], paras: [['You can sit here.'], ["You can't eat here."], ['My sister can dance.']], pista: 'Mira si hay «n\'t» y de quién se habla.' }, 'Permiso, prohibición y habilidad.')],
    ["Must y mustn't",
      xpMira('hoja', '**Must** quiere decir **debes**; **mustn\'t**, **está prohibido**.', { paras: [['Drivers', 'must', 'stop.'], ['Visitors', "mustn't", 'run.'], ['Please', 'wait', 'here.']] }, [
        ['«Drivers must stop»: los conductores deben parar.', { luz: [0, 1, 2] }],
        ['«Visitors mustn\'t run»: los visitantes no deben correr.', { luz: [3, 4, 5] }],
        ['«Please wait here» pide esperar con cortesía.', { luz: [6, 7, 8] }],
        ['Must obliga; can permite.', {}],
      ], 'Must obliga, mustn\'t prohíbe, please pide con cortesía.'),
      xpHaz('hoja', 'Toca las reglas que **obligan** a hacer algo.', { modo: 'toca', meta: [0, 2], paras: [['You must wear a helmet.'], ['You can leave your bag here.'], ['Students must be on time.'], ["You mustn't shout."]], pista: 'Busca «must» sin «n\'t».' }, 'Las dos con «must» obligan.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«You mustn\'t use your phone in class.» ¿Qué significa?', { modo: 'toca', meta: [1], paras: [['Debes usar el celular.'], ['Está prohibido usar el celular.'], ['Puedes usar el celular.']], pista: 'Fíjate en la terminación «n\'t».' }, '«Mustn\'t» es una prohibición.')],
  ], 'El verbo pide, don\'t prohíbe, can permite y must obliga.');

  xpAmplia('icf-en-base-4', {
    conecta: 'icf-en-base-3',
    desde: [
      ['Desde cero: el verbo manda',
        xpMira('hoja', 'Para dar una orden en inglés se empieza **con el verbo**.', { paras: [['Listen', 'to the teacher.'], ['Close', 'the window.'], ['Wash', 'your hands.']] }, [
          ['En la lección anterior viste lugares. En ellos hay reglas.', {}],
          ['«Listen» es escucha: escucha al profesor.', { luz: [0, 1] }],
          ['«Close» es cierra: cierra la ventana.', { luz: [2, 3] }],
          ['«Wash» es lava: lava tus manos.', { luz: [4, 5] }],
        ], 'Una orden empieza con el verbo, sin sujeto.'),
        xpHaz('hoja', 'Pon al margen qué pide cada orden.', { modo: 'margen', rotulos: ['siéntate', 'lee', 'abre'], meta: [2, 0, 1], paras: [['Open the box.'], ['Sit here.'], ['Read the sign.']], pista: 'El verbo es la primera palabra.' }, '«Open» abre, «Sit» siéntate y «Read» lee.')],
      ['Desde cero: poder y deber',
        xpMira('hoja', '**Can** habla de lo que **se puede** y **must** de lo que **se debe**.', { paras: [['You', 'can', 'sit.'], ['You', 'must', 'pay.']] }, [
          ['«You can sit»: puedes sentarte.', { luz: [0, 1, 2] }],
          ['«You must pay»: debes pagar.', { luz: [3, 4, 5] }],
          ['Con «can» tú decides; con «must» no hay opción.', { luz: [1, 4] }],
          ['En los letreros, mira primero estas palabras.', {}],
        ], 'Can: puedes. Must: debes.'),
        xpHaz('hoja', 'Toca la oración donde **tú decides**.', { modo: 'toca', meta: [1], paras: [['You must wear shoes.'], ['You can take a map.']], pista: 'Una de las dos palabras da permiso.' }, '«Can» da permiso: tomar el mapa es opcional.')],
    ],
    despues: [
      ['Más difícil: letreros sin verbo',
        xpMira('dibujo', 'Muchos letreros usan **muy pocas palabras**.', { dib: letrero, v: { i: 0, r: '' }, alto: 180 }, [
          ['«No photos»: no se pueden tomar fotos.', { i: 0, r: 'sin fotos' }],
          ['«Staff only»: solo entra el personal.', { i: 1, r: 'solo empleados' }],
          ['«Please queue here»: por favor, haga fila aquí.', { i: 2, r: 'haga fila' }],
          ['«Wet floor»: piso mojado, camina con cuidado.', { i: 3, r: 'cuidado' }],
        ], 'No + palabra prohíbe; only limita quién puede.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada letrero.', { modo: 'margen', rotulos: ['silencio', 'solo niños', 'no parquear'], meta: [1, 2, 0], paras: [['CHILDREN ONLY'], ['NO PARKING'], ['QUIET, PLEASE']], pista: '«Only» limita, «No» prohíbe y «please» pide.' }, 'Solo niños, no parquear y silencio.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **dónde** verías un letrero.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Please turn off your phone before the film starts.'], ['in a park'], ['in a cinema'], ['at a bus stop'], ['in a market']] }, [
        ['La pista es «film»: película.', { luz: [0] }],
        ['En un parque o en un mercado no empiezan películas.', { luz: [1, 4], nota: { 1: 'sin película', 4: 'sin película' } }],
        ['En un paradero se espera el bus.', { luz: [3], nota: { 3: 'bus' } }],
        ['La película se ve en un cine: la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Busca la palabra que solo tiene sentido en un lugar.'),
      xpHaz('hoja', '«Return your books before Friday.» ¿Dónde se lee?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['in a restaurant'], ['in a hospital'], ['in a stadium'], ['in a library']], pista: '¿Dónde se prestan libros?' }, 'Los libros prestados se devuelven en la biblioteca.')],
    cierre: 'Verbo: hazlo; don\'t: no; can: puedes; must: debes; y en los letreros, busca la palabra clave.',
  });
}
;
//#archivo js/explora-icf-en-palabras.js
// Preicfes · Inglés · mundo base «Everyday Words» (spec 2026-12-01-preicfes-en-palabras): la explicación de cada lección, desde
// cero, en español, con cada palabra en inglés, su sentido y cómo suena. Escenas: la hoja, fichas y dibujos (el muñeco, el
// cielo y el mapa). Ejemplos propios, distintos de los de los ejercicios. Las lecciones se amplían en
// explora-det-icf-en-palabras.js, que también reparte los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const abcd = (texto, meta, opciones, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ABCD, meta: [meta], paras: filas(opciones), pista }, idea);
  const examen = (texto, paras, momentos, idea) => xpMira('hoja', texto, { letras: ['texto', ...ABCD], paras: filas(paras) },
    momentos.map(([dice, luz = [], nota]) => [dice, { luz, ...(nota ? { nota } : {}) }]), idea);

  // ====================================================================================================== 1 · food
  xpLec('icf-en-palabras-1', [
    ['Frutas y verduras',
      mira('Las **frutas** y las **verduras** se compran en el mercado. Estas son cuatro de cada una.', [['orange', 'mango'], ['strawberry', 'pineapple'], ['onion', 'carrot'], ['lettuce', 'beans']], [
        ['«Orange», que suena «órench», es naranja. «Mango», que suena «méngou», es mango.', [0, 1]],
        ['«Strawberry», que suena «stróberi», es fresa, y «pineapple», «páinapol», es piña.', [2, 3]],
        ['«Onion», que suena «ánion», es cebolla, y «carrot», «kérot», es zanahoria.', [4, 5]],
        ['«Lettuce», que suena «létis», es lechuga. «Beans», «bins», son fríjoles.', [6, 7]],
        ['Para decir varias se añade una «s»: «two oranges» son dos naranjas.', [0]],
      ], 'Orange, mango, strawberry, pineapple; onion, carrot, lettuce, beans.'),
      margen('Pon al margen qué quiere decir cada palabra.', ['cebolla', 'fresa', 'zanahoria'], [1, 2, 0], ['strawberry', 'carrot', 'onion'], 'Una es una fruta roja pequeña; las otras dos salen de la tierra.', 'Strawberry es fresa, carrot zanahoria y onion cebolla.')],
    ['Contar la comida',
      mira('Para decir **cuánto**, el inglés pone una palabra antes: **a**, **an** o **some**.', [['a mango'], ['an onion'], ['some oranges'], ['some water']], [
        ['«A», que suena «a» suave, es un o una: «a mango» es un mango.', [0]],
        ['Si la palabra empieza con sonido de vocal, va «an»: «an onion», una cebolla.', [1]],
        ['«Some», que suena «sam», es unos o unas: «some oranges», unas naranjas.', [2]],
        ['«Some» también sirve para lo que no se cuenta: «some water», un poco de agua.', [3]],
        ['«A» y «an» solo van con una sola cosa que se puede contar.', [0, 1]],
      ], 'A o an para una cosa; some para varias o para un poco de algo.'),
      margen('¿Qué quiere decir cada una?', ['unas fresas', 'una piña', 'una naranja'], [2, 0, 1], ['an orange', 'some strawberries', 'a pineapple'], 'Mira la palabra que va antes y si la fruta termina en «s».', 'An orange, una naranja; some strawberries, unas fresas.')],
    ['En la tienda: precios',
      mira('En la tienda se pregunta el **precio** con **How much**.', [['How much is it?'], ['It is six thousand pesos.'], ['cheap', 'expensive']], [
        ['«How much», que suena «jau mach», pregunta cuánto cuesta.', [0]],
        ['«Is it» aquí quiere decir «es»: la pregunta es ¿cuánto es?', [0]],
        ['La respuesta: «It is six thousand pesos», son seis mil pesos.', [1]],
        ['«Cheap», que suena «chip», es barato: cuesta poco.', [2]],
        ['«Expensive», que suena «ikspénsiv», es caro: cuesta mucho.', [3]],
      ], 'How much pregunta el precio; cheap es barato y expensive, caro.'),
      toca('Toca lo que dices cuando algo cuesta **poco**.', [1], [['It is expensive.'], ['It is cheap.'], ['How much is it?']], 'Una de las dos palabras de precio quiere decir barato.', '«It is cheap» es: es barato.')],
    ['Ahora sí, un problema',
      toca('Quieres saber el precio de **una** piña. Toca la pregunta.', [2], [['How are the pineapple?'], ['Where is the pineapple?'], ['How much is the pineapple?']], 'Busca las dos palabras que preguntan cuánto.', '«How much is the pineapple?» pregunta el precio.')],
  ], 'Nombrar la comida, contarla con a, an y some, y preguntar cuánto cuesta.');

  xpAmplia('icf-en-palabras-1', {
    conecta: 'icf-en-base-4',
    desde: [
      ['Desde cero: la comida',
        mira('En la lección anterior viste órdenes como «Take a shower». Ahora, la **comida** de todos los días.', [['apple', 'banana'], ['bread', 'rice'], ['egg', 'milk'], ['potato', 'tomato']], [
          ['«Apple», que suena «ápol», es manzana. «Banana», «banána», es banano.', [0, 1]],
          ['«Bread», que suena «bred», es pan, y «rice», «rais», es arroz.', [2, 3]],
          ['«Egg», que suena «eg», es huevo, y «milk», «milk», es leche.', [4, 5]],
          ['«Potato», «potéitou», es papa, y «tomato», «toméitou», es tomate.', [6, 7]],
          ['«Eggs», con «s», son varios huevos. «Potatoes» y «tomatoes» llevan «es».', [4, 6, 7]],
        ], 'apple es manzana, banana banano, bread pan, rice arroz, egg huevo, milk leche, potato papa, tomato tomate.'),
        margen('Pon al margen qué es cada cosa.', ['arroz', 'huevo', 'pan'], [2, 0, 1], ['bread', 'rice', 'egg'], 'Una se hornea, otra se cocina en olla y otra la pone la gallina.', 'Bread es pan, rice arroz y egg huevo.'),
        toca('Toca lo que nos dan la **gallina** y la **vaca**.', [0, 3], ['egg', 'bread', 'potato', 'milk'], 'Una la pone la gallina y la otra la da la vaca.', 'Egg es huevo y milk es leche.')],
    ],
    despues: [
      ['Más difícil: dónde se guarda',
        mira('En la casa cada cosa tiene su sitio. Las órdenes empiezan con **put**, poner.', [['Put the cheese', 'in the fridge.'], ['Put the beans', 'in the cupboard.'], ['Leave the mangoes', 'on the table.']], [
          ['«Put», que suena «put», es pon: «Put the cheese in the fridge».', [0]],
          ['«Cheese», «chis», es queso, y «fridge», «frich», es nevera.', [0, 1]],
          ['«Cupboard», que suena «cábord», es la alacena, el mueble de la comida seca.', [3]],
          ['«Leave», «liv», es deja: «leave the mangoes on the table», deja los mangos en la mesa.', [4, 5]],
          ['«In» es dentro y «on», encima: eso ya lo viste con el gato.', [1, 5]],
        ], 'put pon, leave deja; in the fridge en la nevera, in the cupboard en la alacena, on the table en la mesa.'),
        margen('Pon al margen dónde queda cada cosa.', ['en la nevera', 'en la mesa', 'en la alacena'], [2, 0, 1], ['The salt is in the cupboard.', 'The juice is in the fridge.', 'The fruit is on the table.'], 'Mira la última palabra de cada oración.', 'Cupboard alacena, fridge nevera y table mesa.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te dan una **descripción** y escoges la palabra.', ['It is a white drink. You get it from a cow.', 'water', 'milk', 'bread', 'soup'], [
        ['Lee la descripción: es una bebida blanca que viene de la vaca.', [0]],
        ['«Drink» es bebida; «white», blanca; «cow», vaca.', [0]],
        ['La C, «bread», no se bebe: queda fuera.', [3], { 3: 'no se bebe' }],
        ['«Water» y «soup» no vienen de la vaca.', [1, 4], { 1: 'no', 4: 'no' }],
        ['La B, «milk», cumple las dos pistas.', [2], { 2: 'correcta' }],
      ], 'Busca todas las pistas de la descripción antes de escoger.'),
      abcd('«It is yellow and sweet. A monkey likes it.» ¿Qué es?', 1, ['potato', 'banana', 'egg', 'rice'], 'Pista: amarillo y dulce, y le gusta al mico.', 'Es «banana», amarillo y dulce.')],
    cierre: 'Comida, cuánta, cuánto cuesta y dónde se guarda: ya puedes hacer mercado en inglés.',
  });

  // ====================================================================================================== 2 · body
  // El muñeco de la explicación: v.p es la parte encendida y v.r lo que se escribe abajo.
  const PARTES = [['head', 170, 34], ['arm', 204, 108], ['hand', 218, 148], ['stomach', 170, 118], ['leg', 186, 180], ['foot', 190, 216]];
  const cuerpo = (v, K) => {
    const p = Math.round(v.p);
    let h = K.c(170, 34, 20, 'fc') + K.r(150, 58, 40, 80, 'fc', 10) + K.l(150, 68, 124, 146, 'gr') + K.l(190, 68, 218, 148, 'gr') + K.l(158, 138, 150, 218, 'gr') + K.l(182, 138, 190, 216, 'gr');
    if (PARTES[p]) { const [t, x, y] = PARTES[p]; h += K.c(x, y, 12, 'fg') + K.t(x > 175 ? 292 : 60, y + 5, t, 'b tg') + K.l(x > 175 ? x + 14 : x - 14, y, x > 175 ? 256 : 96, y, 'lg'); }
    return h + K.t(170, 242, v.r || '', 's ta');
  };
  xpLec('icf-en-palabras-2', [
    ['Las partes del cuerpo',
      xpMira('dibujo', 'Mira el muñeco: cada **parte del cuerpo** tiene su palabra en inglés.', { dib: cuerpo, v: { p: -1, r: '' }, alto: 252 }, [
        ['«Head», que suena «jed», es la cabeza.', { p: 0, r: 'head: cabeza' }],
        ['«Arm», que suena «arm», es el brazo, y «hand», «jand», la mano.', { p: 1, r: 'arm: brazo' }],
        ['La mano termina el brazo: «hand».', { p: 2, r: 'hand: mano' }],
        ['«Stomach», «stámak», es el estómago o la barriga.', { p: 3, r: 'stomach: estómago' }],
        ['«Leg», «leg», es la pierna, y «foot», «fut», el pie.', { p: 4, r: 'leg: pierna' }],
        ['«Foot» es un pie; dos pies son «feet», que suena «fit».', { p: 5, r: 'foot: pie · feet: pies' }],
      ], 'Head cabeza, arm brazo, hand mano, stomach estómago, leg pierna, foot pie.'),
      margen('Pon al margen qué parte es.', ['pierna', 'cabeza', 'mano'], [1, 2, 0], ['head', 'hand', 'leg'], 'Piensa dónde está cada una en el muñeco.', 'Head cabeza, hand mano y leg pierna.')],
    ['Me duele',
      mira('Para decir que algo duele, la **parte del cuerpo** va primero y luego **hurts**.', [['My arm', 'hurts.'], ['My eyes', 'hurt.'], ['I have', 'a headache.']], [
        ['«Hurt», que suena «jert», es doler. «My arm hurts», me duele el brazo.', [0, 1]],
        ['«My» es mi. En español dices «me duele»; en inglés, «mi brazo duele».', [0]],
        ['Con varias partes se quita la «s»: «My eyes hurt», me duelen los ojos.', [2, 3]],
        ['«I have a headache», «jédeik», es: tengo dolor de cabeza.', [4, 5]],
        ['Una parte: «hurts». Varias: «hurt».', [1, 3]],
      ], 'My arm hurts (una); my eyes hurt (varias). I have a headache.'),
      toca('Toca la oración para **dos** manos que duelen.', [2], [['My hand hurts.'], ['My hands hurts.'], ['My hands hurt.']], 'Con varias partes, el verbo va sin «s».', '«My hands hurt» es: me duelen las manos.')],
    ['Quién atiende',
      mira('Cuando algo duele, alguien te **ayuda**. Estas tres personas son distintas.', [['doctor', 'dentist', 'pharmacist'], ['hospital', 'drugstore']], [
        ['«Doctor», «dóktor», es el médico: revisa a los enfermos.', [0]],
        ['«Dentist», «déntist», es el dentista: cuida los dientes.', [1]],
        ['«Pharmacist», «fármasist», vende los remedios en la droguería.', [2]],
        ['«Hospital» es el hospital, donde trabajan médicos y enfermeras.', [3]],
        ['«Drugstore», «drágstor», es la droguería, que ya conoces.', [4]],
      ], 'Doctor médico, dentist dentista, pharmacist farmacéutico.'),
      margen('¿Dónde o con quién? Pon al margen.', ['dientes', 'remedios', 'enfermos'], [0, 2, 1], ['dentist', 'doctor', 'pharmacist'], 'Cada persona se ocupa de una cosa distinta.', 'Dentist: dientes. Doctor: enfermos. Pharmacist: remedios.')],
    ['Ahora sí, un problema',
      toca('Te duele una muela y quieres que te la curen. Toca a quién vas.', [1], [['the pharmacist'], ['the dentist'], ['the waiter']], '«Tooth» es diente o muela: piensa quién los cura.', 'Los dientes los cura «the dentist».')],
  ], 'Partes del cuerpo, cómo decir que duele y quién ayuda.');

  xpAmplia('icf-en-palabras-2', {
    conecta: 'icf-en-palabras-1',
    desde: [
      ['Desde cero: la cara y el cuerpo',
        mira('En la lección de la comida viste «a» y «some». Ahora miremos el **cuerpo**, empezando por la cara.', [['face', 'eye', 'ear'], ['nose', 'mouth', 'tooth'], ['hair', 'neck']], [
          ['«Face», que suena «féis», es la cara. «Eye», «ai», es el ojo.', [0, 1]],
          ['«Ear», que suena «ir», es la oreja o el oído.', [2]],
          ['«Nose», «nous», es la nariz, y «mouth», «mauz», la boca.', [3, 4]],
          ['«Tooth», «tuz», es un diente; varios son «teeth», que suena «tiz».', [5]],
          ['«Hair», «jer», es el pelo, y «neck», «nek», el cuello.', [6, 7]],
        ], 'face cara, eye ojo, ear oreja, nose nariz, mouth boca, tooth diente, teeth dientes, hair pelo, neck cuello.'),
        margen('¿Qué parte de la cara es?', ['boca', 'nariz', 'ojo'], [1, 2, 0], ['nose', 'eye', 'mouth'], 'Una huele, otra ve y otra come.', 'Nose nariz, eye ojo y mouth boca.')],
    ],
    despues: [
      ['Más difícil: las órdenes del cuerpo',
        mira('En clase o con el médico te piden **mover** el cuerpo. La orden empieza con el verbo.', [['Close', 'your eyes.'], ['Open', 'your mouth.'], ['Touch', 'your nose.']], [
          ['«Close your eyes»: cierra los ojos. «Close» suena «clous».', [0, 1]],
          ['«Open your mouth»: abre la boca. «Open» suena «óupen».', [2, 3]],
          ['«Touch your nose»: toca tu nariz. «Touch» suena «tach».', [4, 5]],
          ['«Your», «yor», es tu o tus: se habla contigo.', [1, 3, 5]],
        ], 'Close cierra, open abre, touch toca; your es tu.'),
        toca('Toca la orden que pide **cerrar** la boca.', [0], [['Close your mouth.'], ['Open your mouth.'], ['Close your eyes.']], 'Mira el verbo y después la parte del cuerpo.', '«Close your mouth»: cierra la boca.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen hay una **conversación corta** y escoges la mejor respuesta.', ["What's the matter?", 'It is five o\'clock.', 'My ear hurts.', 'I am from Neiva.', 'Yes, I do.'], [
        ['«What\'s the matter?» pregunta qué te pasa.', [0]],
        ['La A da una hora: no responde a eso.', [1], { 1: 'hora' }],
        ['La C dice de dónde es alguien: tampoco.', [3], { 3: 'origen' }],
        ['La D contesta sí o no, pero la pregunta no es de sí o no.', [4], { 4: 'no encaja' }],
        ['La B dice qué te duele: esa es.', [2], { 2: 'correcta' }],
      ], 'Entiende primero la pregunta; después busca la respuesta que la contesta.'),
      abcd('«Can I help you? You look sick.» ¿Qué respondes?', 3, ['It is cheap.', 'I like apples.', 'At school.', 'Yes. My stomach hurts.'], 'Te preguntan si necesitas ayuda porque te ves enfermo.', '«Yes. My stomach hurts» acepta la ayuda y dice el mal.')],
    cierre: 'Las partes del cuerpo, lo que duele, quién ayuda y las órdenes: ya puedes pedir ayuda.',
  });

  // ====================================================================================================== 3 · clothes
  // El cielo de la explicación: v.c es 0 sol, 1 nubes, 2 lluvia, 3 viento; v.r lo que dice.
  const nube = (K, x, y) => K.c(x - 22, y + 4, 15, 'fz sn') + K.c(x, y - 8, 21, 'fz sn') + K.c(x + 23, y + 4, 15, 'fz sn') + K.r(x - 24, y + 2, 48, 17, 'fz sn', 8);
  const cielo = (v, K) => {
    const c = Math.round(v.c);
    let h = K.r(12, 8, 316, 132, 'fc', 14);
    if (c === 0) h += K.c(170, 72, 30, 'fG') + [0, 45, 90, 135, 180, 225, 270, 315].map(g => K.l(...K.at(170, 72, 38, g), ...K.at(170, 72, 52, g), 'lg gr')).join('');
    if (c === 1) h += nube(K, 130, 62) + nube(K, 218, 88);
    if (c === 2) h += nube(K, 170, 52) + [140, 160, 180, 200].map(x => K.l(x, 88, x - 10, 122, 'la gr')).join('');
    if (c === 3) h += [46, 74, 102].map((y, i) => K.pl([[60 + i * 16, y], [230, y], [250, y - 10], [236, y - 20]], 'la gr')).join('');
    return h + K.t(170, 168, v.r || '', 'b tg');
  };
  xpLec('icf-en-palabras-3', [
    ['La ropa',
      mira('La **ropa** se nombra así. Empecemos por las prendas de arriba y de abajo.', [['T-shirt', 'shirt', 'sweater'], ['jacket', 'coat'], ['trousers', 'shorts', 'skirt'], ['shoes', 'socks', 'boots']], [
        ['«T-shirt», «tí shert», es camiseta; «shirt», «shert», camisa; «sweater», «suéter», saco.', [0, 1, 2]],
        ['«Jacket», «yáket», es chaqueta, y «coat», «cout», abrigo grueso.', [3, 4]],
        ['«Trousers», «tráusers», es pantalón; «shorts», pantaloneta; «skirt», «skert», falda.', [5, 6, 7]],
        ['«Shoes», «shus», son zapatos; «socks», medias, y «boots», «buts», botas.', [8, 9, 10]],
        ['Trousers y shorts siempre llevan «s», como «pantalones» en español.', [5, 6]],
      ], 'T-shirt, shirt, sweater, jacket, coat, trousers, shorts, skirt, shoes, socks, boots.'),
      margen('Pon al margen qué prenda es.', ['falda', 'chaqueta', 'zapatos'], [1, 2, 0], ['jacket', 'shoes', 'skirt'], 'Una se pone encima, otra en los pies y otra va en la cintura.', 'Jacket chaqueta, shoes zapatos y skirt falda.')],
    ['Los colores',
      mira('Los **colores** van **antes** de la cosa, al revés que en español.', [['red', 'blue', 'green', 'yellow'], ['black', 'white', 'grey'], ['brown', 'pink'], ['a blue shirt']], [
        ['«Red», rojo; «blue», «blu», azul; «green», «grin», verde; «yellow», «yélou», amarillo.', [0, 1, 2, 3]],
        ['«Black», negro; «white», «uáit», blanco; «grey», «gréi», gris.', [4, 5, 6]],
        ['«Brown», «bráun», es café, y «pink», rosado.', [7, 8]],
        ['«A blue shirt» es una camisa azul: primero el color y después la cosa.', [9]],
        ['El color no cambia en plural: «blue shoes», zapatos azules.', [1]],
      ], 'El color va antes de la cosa: a blue shirt, black shoes.'),
      toca('Toca cómo se dice **falda roja**.', [1], [['a skirt red'], ['a red skirt'], ['a red shirt']], 'Primero el color y luego la prenda correcta.', '«A red skirt» es una falda roja.')],
    ['El clima',
      xpMira('dibujo', 'El **clima** es lo que pasa en el cielo. Se dice con **It is**.', { dib: cielo, v: { c: 0, r: '' }, alto: 180 }, [
        ['«Sunny», «sáni», es soleado: «It is sunny», hace sol.', { c: 0, r: 'It is sunny.' }],
        ['«Cloudy», «cláudi», es nublado.', { c: 1, r: 'It is cloudy.' }],
        ['«Rainy», «réini», es lluvioso: viene de «rain», lluvia.', { c: 2, r: 'It is rainy.' }],
        ['«Windy», «uíndi», es ventoso: viene de «wind», viento.', { c: 3, r: 'It is windy.' }],
        ['También: «hot», caliente, y «cold», frío.', { c: 0, r: 'hot: calor · cold: frío' }],
      ], 'It is sunny, cloudy, rainy, windy, hot o cold.'),
      toca('Toca la frase que dice que **hace viento**.', [1], [['It is sunny.'], ['It is windy.'], ['It is cloudy.']], '«Wind» es viento.', '«It is windy» quiere decir hace viento.')],
    ['Ahora sí, un problema',
      toca('Llueve. ¿Qué te sirve para no mojarte? Tócalo.', [2], [['sunglasses'], ['shorts'], ['an umbrella']], 'Busca el objeto que te tapa del agua.', '«An umbrella», un paraguas, sirve cuando llueve.')],
  ], 'Prendas, colores y clima: ya puedes decir qué te pones y por qué.');

  xpAmplia('icf-en-palabras-3', {
    conecta: 'icf-en-palabras-2',
    desde: [
      ['Desde cero: vestirse según el día',
        mira('En la lección del cuerpo viste «put your hand…». Con la ropa se usan **wear** y **put on**.', [['I wear', 'a cap.'], ['Put on', 'your shoes.'], ['Take off', 'your coat.']], [
          ['«Wear», «uer», es llevar puesto: «I wear a cap», llevo gorra.', [0, 1]],
          ['«Cap», «kep», es gorra.', [1]],
          ['«Put on», «put on», es ponerse: «Put on your shoes», ponte los zapatos.', [2, 3]],
          ['«Take off», «téik of», es quitarse: «Take off your coat», quítate el abrigo.', [4, 5]],
          ['Primero «put on» y al llegar a casa, «take off».', [2, 4]],
        ], 'Wear llevar puesto, put on ponerse, take off quitarse.'),
        margen('Pon al margen qué hace cada frase.', ['ponerse', 'quitarse', 'llevar puesto'], [2, 0, 1], ['I wear boots.', 'Put on your socks.', 'Take off your hat.'], 'Fíjate en las primeras palabras de cada una.', 'Wear llevar, put on ponerse y take off quitarse.')],
    ],
    despues: [
      ['Más difícil: vestirse paso a paso',
        mira('Para contar un **orden** hay cuatro palabras: **first, then, after that, finally**.', [['First', 'she gets up.'], ['Then', 'she has a shower.'], ['After that', 'she gets dressed.'], ['Finally', 'she eats.']], [
          ['«First», «ferst», es primero.', [0, 1]],
          ['«Then», «den», es luego.', [2, 3]],
          ['«After that», «áfter dat», es después de eso.', [4, 5]],
          ['«Finally», «fáinali», es por último.', [6, 7]],
          ['«Get dressed», «get drest», es vestirse.', [5]],
        ], 'First primero, then luego, after that después, finally por último.'),
        margen('Pon al margen en qué orden va cada palabra.', ['3.º', '1.º', '4.º', '2.º'], [1, 3, 0, 2], ['First', 'Then', 'After that', 'Finally'], 'Piensa cuál empieza y cuál cierra.', 'First, then, after that y finally, en ese orden.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen hay un **aviso o mensaje** y escoges lo que quiere decir.', ['It is very cold today. Put on a warm coat.', 'Take off your coat.', 'Wear something to be warm.', 'It is a hot day.', 'You can wear shorts.'], [
        ['El mensaje: hace mucho frío; ponte un abrigo caliente.', [0]],
        ['La A dice lo contrario: quitarse el abrigo.', [1], { 1: 'al revés' }],
        ['La C habla de un día caliente: no es.', [3], { 3: 'no es' }],
        ['La D ofrece pantaloneta, mala idea con frío.', [4], { 4: 'frío' }],
        ['La B pide vestirse abrigado: dice lo mismo.', [2], { 2: 'correcta' }],
      ], 'Busca la opción que dice la misma idea con otras palabras.'),
      abcd('«The sun is strong today.» ¿Qué consejo va bien?', 2, ['Put on your boots.', 'Take an umbrella for the rain.', 'Wear a cap.', 'Put on a warm coat.'], 'Hace mucho sol: piensa qué tapa la cabeza.', '«Wear a cap»: una gorra protege del sol.')],
    cierre: 'Con la ropa, los colores y el clima ya puedes decir qué ponerte y en qué orden.',
  });

  // ====================================================================================================== 4 · town
  // Un recorrido en cuadras: v.x (columna 0..2), v.y (fila 0..2) donde está la persona, y v.r.
  const cuadras = (v, K) => {
    const X = x => 80 + x * 90, Y = y => 170 - y * 66;
    let h = '';
    for (let x = 0; x < 3; x++) h += K.l(X(x), Y(0), X(x), Y(2), 'ls gr');
    for (let y = 0; y < 3; y++) h += K.l(X(0), Y(y), X(2), Y(y), 'ls gr');
    h += K.c(X(1), Y(0), 6, 'fo') + K.c(X(v.x), Y(v.y), 12, 'fg');
    return h + K.t(170, 200, v.r || '', 'b tg') + K.t(X(1) + 18, Y(0) + 4, 'salida', 's tm', 'start');
  };
  xpLec('icf-en-palabras-4', [
    ['Los lugares del pueblo',
      mira('Un **pueblo** tiene lugares que se visitan todos los días.', [['square', 'church'], ['bank', 'library'], ['museum', 'cinema'], ['park', 'restaurant']], [
        ['«Square», «scuér», es plaza; «church», «cherch», iglesia.', [0, 1]],
        ['«Bank», «benk», es banco; «library», «láibrari», biblioteca.', [2, 3]],
        ['«Museum», «miusíam», es museo; «cinema», «sínema», cine.', [4, 5]],
        ['«Park», parque, y «restaurant», «réstoran», restaurante.', [6, 7]],
        ['Ojo: «library» no es librería. La librería se dice «bookshop».', [3]],
      ], 'Square plaza, church iglesia, bank banco, library biblioteca, museum museo, cinema cine.'),
      margen('Pon al margen qué lugar es.', ['iglesia', 'biblioteca', 'plaza'], [2, 0, 1], ['square', 'church', 'library'], 'Una es abierta, otra tiene campanas y otra libros.', 'Square plaza, church iglesia y library biblioteca.')],
    ['Cómo llegar',
      xpMira('dibujo', 'Para dar **direcciones** hay tres órdenes básicas.', { dib: cuadras, v: { x: 1, y: 0, r: '' }, alto: 210 }, [
        ['«Go straight on», «gou stréit on», es sigue derecho.', { x: 1, y: 1, r: 'Go straight on.' }],
        ['«Turn right», «tern ráit», es gira a la derecha.', { x: 2, y: 1, r: 'Turn right.' }],
        ['«Turn left», «tern left», es gira a la izquierda.', { x: 2, y: 2, r: 'Then turn left.' }],
        ['Después de girar se camina por la nueva calle.', { x: 2, y: 2, r: 'turn: girar · walk: caminar' }],
      ], 'Go straight on sigue derecho; turn right a la derecha; turn left a la izquierda.'),
      toca('Toca la orden para girar a la **izquierda**.', [2], [['Go straight on.'], ['Turn right.'], ['Turn left.']], '«Left» es izquierda.', '«Turn left» es gira a la izquierda.')],
    ['El viaje en bus',
      mira('Viajar tiene sus palabras: **leave**, **arrive**, **ticket** y **seat**.', [['The bus leaves', 'at two o\'clock.'], ['It arrives', 'at six.'], ['ticket', 'seat']], [
        ['«Leave», «liv», es salir: «The bus leaves at two», sale a las dos.', [0, 1]],
        ['«Arrive», «aráiv», es llegar: «It arrives at six», llega a las seis.', [2, 3]],
        ['«Ticket», «tíket», es el tiquete: el papel para viajar.', [4]],
        ['«Seat», «sit», es el puesto donde te sientas.', [5]],
        ['Con una sola cosa los verbos llevan «s»: leaves, arrives.', [0, 2]],
      ], 'Leave salir, arrive llegar, ticket tiquete, seat puesto.'),
      margen('Pon al margen qué quiere decir cada palabra.', ['puesto', 'sale', 'llega'], [1, 2, 0], ['leaves', 'arrives', 'seat'], 'Dos son verbos del viaje y una es dónde te sientas.', 'Leaves sale, arrives llega y seat puesto.')],
    ['Ahora sí, un problema',
      toca('El tren **llega** a las nueve. Toca la frase.', [0], [['The train arrives at nine.'], ['The train leaves at nine.'], ['The train has nine seats.']], 'Busca el verbo que quiere decir llegar.', '«Arrives» es llega.')],
  ], 'Lugares, direcciones y viaje: ya puedes moverte por un pueblo.');

  xpAmplia('icf-en-palabras-4', {
    conecta: 'icf-en-palabras-3',
    desde: [
      ['Desde cero: mi pueblo',
        mira('En la lección de ropa viste «town». Ahora recorramos un **pueblo** y su gente.', [['town', 'street', 'corner'], ['building', 'house'], ['people']], [
          ['«Town», «taun», es pueblo, y «street», «strit», calle.', [0, 1]],
          ['«Corner», «córner», es la esquina, donde se juntan dos calles.', [2]],
          ['«Building», «bílding», es edificio, y «house», casa.', [3, 4]],
          ['«People», «pípol», es la gente.', [5]],
          ['«In my town there is a long street»: en mi pueblo hay una calle larga.', [0, 1]],
        ], 'town pueblo, street calle, corner esquina, building edificio, house casa, people gente.'),
        margen('Pon al margen qué quiere decir.', ['esquina', 'calle', 'gente'], [1, 0, 2], ['street', 'corner', 'people'], 'Una es por donde pasan los carros y otra donde se cruzan dos.', 'Street calle, corner esquina y people gente.')],
    ],
    despues: [
      ['Más difícil: ratos libres y oficios',
        mira('En el tiempo libre se hacen **actividades**, y cada persona tiene un **oficio**.', [['swim', 'dance'], ['read', 'play football'], ['waiter', 'farmer'], ['librarian', 'driver']], [
          ['«Swim», «suim», es nadar, y «dance», «dens», bailar.', [0, 1]],
          ['«Read», «rid», es leer, y «play football», jugar fútbol.', [2, 3]],
          ['«Waiter», «uéiter», es mesero, y «farmer», «fármer», campesino.', [4, 5]],
          ['«Librarian», «laibrérian», atiende la biblioteca; «driver», maneja.', [6, 7]],
          ['Un oficio va con «a»: «She is a farmer».', [5]],
        ], 'Swim nadar, dance bailar, read leer; waiter mesero, farmer campesino, librarian bibliotecario.'),
        toca('Toca las que son **oficios**.', [1, 3], ['play football', 'driver', 'swim', 'doctor'], 'Un oficio es el trabajo de una persona.', 'Driver y doctor son oficios.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te describen un **lugar** y escoges su nombre.', ['You can borrow books here and read quietly.', 'a bank', 'a bakery', 'a library', 'a museum'], [
        ['La descripción: aquí prestan libros y se lee en silencio.', [0]],
        ['«Borrow», «bórou», es pedir prestado.', [0]],
        ['En un banco no se prestan libros: la A no.', [1], { 1: 'dinero' }],
        ['En la panadería hay pan, no libros: la B tampoco.', [2], { 2: 'pan' }],
        ['La C, «library», es la biblioteca.', [3], { 3: 'correcta' }],
      ], 'Busca la palabra clave de la descripción y el lugar donde pasa.'),
      abcd('«You can see old things and paintings here.» ¿Qué es?', 3, ['a drugstore', 'a bus station', 'a restaurant', 'a museum'], '«Old things» son cosas antiguas.', 'Las cosas antiguas se ven en «a museum».')],
    cierre: 'Con lugares, direcciones, viajes y oficios ya puedes moverte y contar tu fin de semana.',
  });
}
;
//#archivo js/explora-icf-en-verbos.js
// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): explicación de cada lección, desde
// cero, en español con ejemplos en inglés, sobre la hoja. Los «Tu turno» se hacen sobre el texto; solo la práctica del examen es
// A–D. Ejemplos propios, distintos de los de los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------------------------ 1 · every day
  xpLec('icf-en-verbos-1', [
    ['La -s de he y she',
      xpMira('hoja', 'Con **he**, **she** o **it**, el verbo lleva una **-s** al final.', { paras: [['I', 'study', 'at night.'], ['She', 'studies', 'at night.'], ['My brother', 'watches', 'TV.']] }, [
        ['Con «I» el verbo va solo: «study», estudio.', { luz: [0, 1] }],
        ['Con «she» aparece la -s: «studies», ella estudia.', { luz: [3, 4] }],
        ['Tras consonante, la «y» cambia por «ies»: «studies».', { luz: [4] }],
        ['Si termina en -s, -x, -ch, -sh u -o, se agrega -es: «watches», «goes».', { luz: [7] }],
      ], 'La -s va solo con una tercera persona: he, she o it.'),
      xpHaz('hoja', 'Toca las oraciones bien escritas.', { modo: 'toca', meta: [0, 3], paras: [['My dog sleeps a lot.'], ['They plays chess.'], ['She like comics.'], ['We cook on Sundays.']], pista: 'Mira cuántos hacen la acción y si el verbo lleva -s.' }, '«My dog sleeps» (uno, con -s) y «We cook» (varios, sin -s).')],
    ['Do y does',
      xpMira('hoja', 'Para **preguntar** y **negar** el presente se usa **do** o **does**.', { paras: [['Do', 'you', 'dance?'], ['Does', 'your sister', 'dance?'], ['She', "doesn't", 'dance.'], ['Yes,', 'she does.']] }, [
        ['Con «you», la pregunta empieza con «Do».', { luz: [0, 1, 2] }],
        ['Con una sola persona, empieza con «Does».', { luz: [3, 4] }],
        ['Después de «does», el verbo ya no lleva -s.', { luz: [5] }],
        ['Para negar: «She doesn\'t dance», ella no baila.', { luz: [6, 7, 8] }],
        ['La respuesta corta repite «does»: «Yes, she does».', { luz: [9, 10] }],
      ], 'Do con I, you, we, they; does con he, she, it; el verbo queda sin -s.'),
      xpHaz('hoja', 'Pon al margen la palabra que va en cada oración.', { modo: 'margen', rotulos: ["doesn't", 'Do', 'Does'], meta: [2, 0, 1], paras: [['___ your mum work here?'], ['My cat ___ like milk.'], ['___ they speak French?']], pista: 'Mira el sujeto y si la oración pregunta o niega.' }, '«Does your mum…», «My cat doesn\'t…» y «Do they…».')],
    ['Siempre, a veces, nunca',
      xpMira('hoja', 'Las palabras de **frecuencia** dicen cuántas veces pasa algo.', { paras: [['I always', 'brush my teeth.'], ['I usually', 'walk to class.'], ['I sometimes', 'go swimming.'], ['I never', 'smoke.']] }, [
        ['«Always» es siempre: todos los días.', { luz: [0] }],
        ['«Usually» es casi siempre.', { luz: [2] }],
        ['«Sometimes» es a veces.', { luz: [4] }],
        ['«Never» es nunca: cero veces.', { luz: [6] }],
        ['Se ponen antes del verbo principal.', { luz: [0, 2, 4, 6] }],
      ], 'Always siempre, usually casi siempre, sometimes a veces y never nunca.'),
      xpHaz('hoja', 'Pon al margen qué quiere decir cada palabra.', { modo: 'margen', rotulos: ['nunca', 'siempre', 'a veces'], meta: [1, 2, 0], paras: [['always'], ['sometimes'], ['never']], pista: 'Una es todos los días, otra de vez en cuando y otra ninguna vez.' }, 'Always siempre, sometimes a veces y never nunca.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«My father ___ to work by bike every day.» Toca la palabra que falta.', { modo: 'toca', meta: [1], paras: [['go'], ['goes'], ['going'], ['gos']], pista: '«My father» es una persona y la costumbre es de todos los días.' }, 'La frase queda: «My father goes to work by bike».')],
  ], 'Presente simple: costumbres; -s con he, she, it; do y does para preguntar y negar.');

  xpAmplia('icf-en-verbos-1', {
    conecta: 'icf-en-palabras-4',
    desde: [
      ['Desde cero: lo que se hace siempre',
        xpMira('hoja', 'Para lo que pasa **todos los días** o por costumbre se usa el **presente simple**.', { paras: [['I', 'get up', 'early.'], ['We', 'eat', 'rice.'], ['They', 'play', 'football.']] }, [
          ['En la lección anterior viste actividades como «play» y «read». Ahora, lo de cada día.', {}],
          ['«I get up early»: yo me levanto temprano.', { luz: [0, 1, 2] }],
          ['«We eat rice»: nosotros comemos arroz.', { luz: [3, 4, 5] }],
          ['«They play football»: ellos juegan fútbol.', { luz: [6, 7, 8] }],
          ['Con I, you, we y they el verbo no cambia.', { luz: [1, 4, 7] }],
        ], 'El presente simple cuenta costumbres; con I, you, we y they el verbo va igual.'),
        xpHaz('hoja', 'Toca las oraciones que cuentan una **costumbre**.', { modo: 'toca', meta: [0, 2], paras: [['I read before bed every night.'], ['Look, it is raining.'], ['We visit the market on Saturdays.'], ['I am calling you now.']], pista: 'Busca palabras como «every» o un día en plural.' }, '«Every night» y «on Saturdays» hablan de costumbres.'),
        xpHaz('hoja', 'Pon al margen qué hace cada persona.', { modo: 'margen', rotulos: ['bebe agua', 'canta', 'corre'], meta: [2, 0, 1], paras: [['I run in the park.'], ['We drink water.'], ['They sing songs.']], pista: 'El verbo es la segunda palabra de cada oración.' }, '«Run» es correr, «drink» beber y «sing» cantar.')],
    ],
    despues: [
      ['Más difícil: preguntas con wh',
        xpMira('hoja', 'Muchas preguntas empiezan con **what**, **where** o **when**.', { paras: [['What', 'do you eat?'], ['Where', 'does she live?'], ['When', 'do they train?']] }, [
          ['«What» pregunta qué: ¿qué comes?', { luz: [0, 1] }],
          ['«Where» pregunta dónde: ¿dónde vive?', { luz: [2, 3] }],
          ['«When» pregunta cuándo: ¿cuándo entrenan?', { luz: [4, 5] }],
          ['Después va do o does, igual que antes.', { luz: [1, 3, 5] }],
        ], 'What qué, where dónde, when cuándo; luego do o does.'),
        xpHaz('hoja', 'Pon al margen qué se pregunta.', { modo: 'margen', rotulos: ['el lugar', 'la hora o el día', 'la cosa'], meta: [2, 0, 1], paras: [['What does he drink?'], ['Where do you study?'], ['When does the bus come?']], pista: 'La primera palabra dice qué se busca.' }, 'What la cosa, where el lugar y when el momento.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay un **hueco** y eliges la forma del verbo.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Paula ___ English on Mondays.'], ['study'], ['studies'], ['studying'], ['to study']] }, [
        ['Primero el sujeto: «Paula», una persona.', { luz: [0] }],
        ['«On Mondays» es una costumbre: presente simple.', { luz: [0] }],
        ['La A no tiene -s y la C y la D no sirven solas.', { luz: [1, 3, 4], nota: { 1: 'sin -s', 3: 'falta is', 4: 'no va' } }],
        ['Una persona y costumbre: «studies», la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Mira el sujeto y la palabra de tiempo antes de escoger.'),
      xpHaz('hoja', '«My friends ___ near the stadium.» ¿Qué palabra va?', { modo: 'toca', letras: ABCD, meta: [2], paras: [['lives'], ['living'], ['live'], ['does live']], pista: '«My friends» son varias personas y es algo de siempre.' }, 'Con varias personas el verbo va sin -s: «live».')],
    cierre: 'Presente simple para costumbres: -s con he, she, it; do y does para preguntar y negar.',
  });

  // ------------------------------------------------------------------------------------------------------------- 2 · right now
  xpLec('icf-en-verbos-2', [
    ['La terminación -ing',
      xpMira('hoja', 'Al verbo se le agrega **-ing** para decir que algo **está pasando**.', { paras: [['play', '→', 'playing'], ['make', '→', 'making'], ['sit', '→', 'sitting']] }, [
        ['«Play» solo agrega -ing: «playing».', { luz: [0, 2] }],
        ['«Make» pierde la «e»: «making».', { luz: [3, 5] }],
        ['«Sit» dobla la «t»: «sitting».', { luz: [6, 8] }],
        ['Antes del verbo siempre va «am», «is» o «are».', {}],
      ], 'Verbo + -ing, a veces con un cambio: making, sitting.'),
      xpHaz('hoja', 'Pon al margen la forma con -ing.', { modo: 'margen', rotulos: ['writing', 'reading', 'swimming'], meta: [1, 2, 0], paras: [['read'], ['swim'], ['write']], pista: 'Una pierde la «e», otra dobla la «m» y otra no cambia.' }, '«Reading», «swimming» y «writing».')],
    ['Negar y preguntar',
      xpMira('hoja', 'Se niega con **not** y se pregunta poniendo **to be** primero.', { paras: [['The baby', 'is not', 'sleeping.'], ['Is', 'the baby', 'crying?'], ['Yes, she is.']] }, [
        ['«Is not sleeping»: no está durmiendo.', { luz: [0, 1, 2] }],
        ['En la pregunta, «Is» va primero.', { luz: [3] }],
        ['Luego el sujeto y el verbo con -ing.', { luz: [4, 5] }],
        ['La respuesta corta repite «is».', { luz: [6] }],
      ], 'Negar: isn\'t / aren\'t + -ing. Preguntar: Is / Are + sujeto + -ing.'),
      xpHaz('hoja', 'Toca las **preguntas** sobre algo que pasa ahora.', { modo: 'toca', meta: [1, 3], paras: [['We are waiting.'], ['Are you listening?'], ['She is not dancing.'], ['Is the phone ringing?']], pista: 'Las preguntas empiezan con el verbo «to be».' }, '«Are you…?» e «Is the phone…?» son preguntas.')],
    ['Ahora o siempre',
      xpMira('hoja', '**Right now** va con **-ing**; **every day** va con el presente simple.', { paras: [['Right now', 'she is running.'], ['Every day', 'she runs.']] }, [
        ['«Right now» es ahora mismo: «is running».', { luz: [0, 1] }],
        ['«Every day» es una costumbre: «runs».', { luz: [2, 3] }],
        ['Otras pistas de ahora: «Look!» y «at the moment».', { luz: [1] }],
        ['Pistas de costumbre: «usually», «on Mondays».', { luz: [3] }],
      ], 'Primero busca la palabra de tiempo: decide la forma del verbo.'),
      xpHaz('hoja', 'Pon al margen la pista que va con cada oración.', { modo: 'margen', rotulos: ['usually', 'right now'], meta: [1, 0], paras: [['Look, the boys are fighting.'], ['My mum drinks tea.']], pista: 'Una pasa ahora y la otra es una costumbre.' }, 'La pelea es de ahora; el té, una costumbre.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Be quiet! The children ___.» Toca lo que falta.', { modo: 'toca', meta: [2], paras: [['sleep'], ['sleeps'], ['are sleeping'], ['is sleeping']], pista: '«Be quiet!» avisa que pasa ahora y «the children» son varios.' }, 'La frase queda: «The children are sleeping».')],
  ], 'Presente continuo: am, is o are + verbo con -ing para lo que pasa ahora.');

  xpAmplia('icf-en-verbos-2', {
    conecta: 'icf-en-verbos-1',
    desde: [
      ['Desde cero: lo que pasa ahora',
        xpMira('hoja', 'Lo que pasa **en este momento** se dice con **am / is / are** + **-ing**.', { paras: [['I', 'am', 'cooking.'], ['He', 'is', 'washing.'], ['You', 'are', 'laughing.']] }, [
          ['En la lección anterior viste costumbres. Ahora, este momento.', {}],
          ['«I am cooking»: estoy cocinando.', { luz: [0, 1, 2] }],
          ['«He is washing»: él está lavando.', { luz: [3, 4, 5] }],
          ['«You are laughing»: te estás riendo.', { luz: [6, 7, 8] }],
          ['«Am», «is» y «are» se escogen como en «to be».', { luz: [1, 4, 7] }],
        ], 'Am, is o are + verbo en -ing: lo que está pasando.'),
        xpHaz('hoja', 'Pon al margen «am», «is» o «are».', { modo: 'margen', rotulos: ['are', 'am', 'is'], meta: [2, 0, 1], paras: [['The cat ___ jumping.'], ['They ___ singing.'], ['I ___ drawing.']], pista: 'Mira si es uno, varios o «I».' }, 'Quedan «The cat is», «They are» e «I am».'),
        xpHaz('hoja', 'Toca lo que pasa **ahora**.', { modo: 'toca', meta: [1, 2], paras: [['I walk to school.'], ['I am walking home.'], ['Dad is making breakfast.'], ['Dad makes breakfast daily.']], pista: 'Busca «am» o «is» antes de un verbo con -ing.' }, 'Las dos con -ing pasan ahora.')],
    ],
    despues: [
      ['Más difícil: verbos que cambian',
        xpMira('hoja', 'Algunos verbos cambian al recibir **-ing**.', { paras: [['dance', '→', 'dancing'], ['stop', '→', 'stopping'], ['lie', '→', 'lying']] }, [
          ['Los que terminan en «e» la pierden.', { luz: [0, 2] }],
          ['Si termina en consonante, una vocal y consonante, como «stop», se dobla la última.', { luz: [3, 5] }],
          ['«Lie», acostarse, cambia «ie» por «y».', { luz: [6, 8] }],
          ['Los demás solo agregan -ing.', {}],
        ], 'Quita la «e», dobla la consonante o cambia «ie» por «y» según el verbo.'),
        xpHaz('hoja', 'Toca las formas bien escritas.', { modo: 'toca', meta: [0, 3], paras: [['driving'], ['siting'], ['writeing'], ['stopping']], pista: 'Revisa la «e» final y las consonantes dobles.' }, '«Driving» y «stopping» están bien.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen miran las **pistas de tiempo** para escoger.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Listen! Someone ___ the piano.'], ['plays'], ['is playing'], ['play'], ['are playing']] }, [
        ['«Listen!» dice que pasa en este momento.', { luz: [0] }],
        ['La A y la C son para costumbres.', { luz: [1, 3], nota: { 1: 'costumbre', 3: 'costumbre' } }],
        ['La D es para varias personas.', { luz: [4], nota: { 4: 'varios' } }],
        ['«Someone» es uno y pasa ahora: la B.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Busca la pista de tiempo y después cuenta cuántos hacen la acción.'),
      xpHaz('hoja', '«We ___ lunch at the moment.» ¿Qué va en el hueco?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['have'], ['has'], ['is having'], ['are having']], pista: '«At the moment» es ahora y «we» son varios.' }, 'La frase queda: «We are having lunch».')],
    cierre: 'Ahora mismo: am, is, are + -ing. Costumbre: presente simple.',
  });

  // ------------------------------------------------------------------------------------------------------------- 3 · yesterday
  xpLec('icf-en-verbos-3', [
    ['El pasado con -ed',
      xpMira('hoja', 'Muchos verbos forman el pasado agregando **-ed**.', { paras: [['play', '→', 'played'], ['like', '→', 'liked'], ['study', '→', 'studied']] }, [
        ['«Play» agrega -ed: «played», jugó.', { luz: [0, 2] }],
        ['Si ya termina en «e», solo se agrega «d».', { luz: [3, 5] }],
        ['«Study» cambia la «y» por «ied».', { luz: [6, 8] }],
        ['El pasado es igual para todos: I played, she played.', {}],
      ], 'Pasado regular: -ed, y vale para todas las personas.'),
      xpHaz('hoja', 'Pon al margen el pasado.', { modo: 'margen', rotulos: ['danced', 'cried', 'opened'], meta: [2, 0, 1], paras: [['open'], ['dance'], ['cry']], pista: 'Una termina en «e» y otra en consonante más «y».' }, '«Opened», «danced» y «cried».')],
    ['Los irregulares',
      xpMira('hoja', 'Algunos verbos tienen un pasado **propio** que hay que aprender.', { paras: [['go', '→', 'went'], ['eat', '→', 'ate'], ['buy', '→', 'bought'], ['see', '→', 'saw']] }, [
        ['«Go», ir, pasa a «went».', { luz: [0, 2] }],
        ['«Eat», comer, pasa a «ate».', { luz: [3, 5] }],
        ['«Buy», comprar, pasa a «bought».', { luz: [6, 8] }],
        ['«See», ver, pasa a «saw».', { luz: [9, 11] }],
      ], 'Los irregulares cambian: went, ate, bought, saw.'),
      xpHaz('hoja', 'Toca las oraciones en **pasado**.', { modo: 'toca', meta: [1, 2], paras: [['I eat bread.'], ['She bought a map.'], ['We saw a whale.'], ['They go home.']], pista: 'Busca la forma que cambió.' }, '«Bought» y «saw» son pasado.')],
    ['Did: preguntar y negar',
      xpMira('hoja', 'En pasado se pregunta y se niega con **did**.', { paras: [['Did', 'you', 'sleep?'], ['No, I', "didn't."], ['He', "didn't", 'call.']] }, [
        ['«Did you sleep?»: ¿dormiste?', { luz: [0, 1, 2] }],
        ['La respuesta corta repite «did».', { luz: [3, 4] }],
        ['«He didn\'t call»: él no llamó.', { luz: [5, 6, 7] }],
        ['Después de did, el verbo va en su forma normal.', { luz: [2, 7] }],
      ], 'Did para todos; el verbo después va sin pasado: didn\'t call.'),
      xpHaz('hoja', 'Toca las formas **correctas**.', { modo: 'toca', meta: [0, 3], paras: [['Did you finish?'], ['Did she went?'], ["I didn't saw it."], ["We didn't pay."]], pista: 'Después de «did» el verbo no se pone en pasado.' }, '«Did you finish?» y «We didn\'t pay».')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Yesterday my aunt ___ a cake.» Toca la forma que va.', { modo: 'toca', meta: [2], paras: [['makes'], ['maked'], ['made'], ['is making']], pista: '«Yesterday» pide pasado y «make» es irregular.' }, 'La frase queda: «My aunt made a cake».')],
  ], 'Pasado: was/were, -ed, irregulares y did para preguntar y negar.');

  xpAmplia('icf-en-verbos-3', {
    conecta: 'icf-en-verbos-2',
    desde: [
      ['Desde cero: ayer',
        xpMira('hoja', 'El pasado de **to be** es **was** o **were**.', { paras: [['I', 'was', 'tired.'], ['She', 'was', 'at home.'], ['You', 'were', 'late.'], ['They', 'were', 'happy.']] }, [
          ['En la lección anterior viste lo de ahora. Ahora, lo que ya pasó.', {}],
          ['Con «I», «he», «she» e «it» va «was».', { luz: [0, 1, 3, 4] }],
          ['Con «you», «we» y «they» va «were».', { luz: [6, 7, 9, 10] }],
          ['«Yesterday» es ayer y «last week», la semana pasada.', {}],
          ['Negar: «wasn\'t» o «weren\'t».', { luz: [1, 7] }],
        ], 'Was con uno (I, he, she, it); were con you, we y they.'),
        xpHaz('hoja', 'Pon al margen «was» o «were».', { modo: 'margen', rotulos: ['were', 'was'], meta: [1, 0], paras: [['The party ___ fun.'], ['The shops ___ closed.']], pista: 'Mira si el sujeto es uno o son varios.' }, '«The party was» y «The shops were».'),
        xpHaz('hoja', 'Toca las palabras que avisan el **pasado**.', { modo: 'toca', meta: [0, 2], paras: [['last night'], ['right now'], ['two days ago'], ['tomorrow']], pista: 'Busca lo que ya ocurrió.' }, '«Last night» y «two days ago» son pasado.')],
    ],
    despues: [
      ['Más difícil: una historia en pasado',
        xpMira('hoja', 'En una historia en pasado se juntan **regulares** e **irregulares**.', { paras: [['We arrived at noon.'], ['I took many photos.'], ['The guide showed us a cave.'], ["It wasn't dark."]] }, [
          ['«Arrived» es regular: llegamos.', { luz: [0] }],
          ['«Took» es irregular: tomé fotos.', { luz: [1] }],
          ['«Showed» es regular: nos mostró.', { luz: [2] }],
          ['«Wasn\'t» niega con «to be»: no estaba oscura.', { luz: [3] }],
        ], 'Lee verbo por verbo: cada uno dice qué pasó y en qué forma.'),
        xpHaz('hoja', 'Pon al margen lo que cuenta cada oración.', { modo: 'margen', rotulos: ['escribió', 'corrió', 'llegó'], meta: [2, 0, 1], paras: [['He arrived late.'], ['He wrote a letter.'], ['He ran home.']], pista: 'Busca el verbo de cada oración.' }, '«Arrived» llegó, «wrote» escribió y «ran» corrió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen miran la **palabra de tiempo** para elegir.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Last year we ___ to Cartagena.'], ['travel'], ['travels'], ['are travelling'], ['travelled']] }, [
        ['«Last year» es el año pasado.', { luz: [0] }],
        ['La A y la B son de costumbres.', { luz: [1, 2], nota: { 1: 'costumbre', 2: 'costumbre' } }],
        ['La C pasa ahora.', { luz: [3], nota: { 3: 'ahora' } }],
        ['Solo la D está en pasado: es la correcta.', { luz: [4], nota: { 4: 'correcta' } }],
      ], 'La palabra de tiempo decide: last, ago y yesterday piden pasado.'),
      xpHaz('hoja', '«___ you see the match last night?» ¿Qué va?', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Did'], ['Do'], ['Are'], ['Were']], pista: '«Last night» es pasado y el verbo «see» va sin cambiar.' }, 'La frase queda: «Did you see the match?».')],
    cierre: 'Was, were, -ed, irregulares y did: así se cuenta lo que ya pasó.',
  });
}
;
//#archivo js/explora-icf-en-modales.js
// Preicfes · Inglés · mundo base «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): la explicación de cada lección,
// desde cero, en español, con cada expresión en inglés, su sentido y cómo suena. Escenas: la hoja y tres dibujos (la escala de
// obligación, la causa y su efecto, y la oración que se vuelve pasiva). Ejemplos propios, distintos de los de los ejercicios.
// Las lecciones se amplían en explora-det-icf-en-modales.js, que también reparte los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);
  const abcd = (texto, meta, opciones, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', letras: ABCD, meta: [meta], paras: filas(opciones), pista }, idea);
  const examen = (texto, paras, momentos, idea) => xpMira('hoja', texto, { letras: ['texto', ...ABCD], paras: filas(paras) },
    momentos.map(([dice, luz = [], nota]) => [dice, { luz, ...(nota ? { nota } : {}) }]), idea);

  // ====================================================================================================== 1 · should and have to
  xpLec('icf-en-modales-1', [
    ['Have to: tener que',
      mira('Para decir que algo es **obligatorio** se usa **have to**.', [['I', 'have to', 'study.'], ['She', 'has to', 'cook.'], ['We', 'have to', 'get up early.']], [
        ['«Have to», que suena «jaf tu», es tener que: algo obligatorio.', [1]],
        ['«I have to study»: tengo que estudiar.', [0, 1, 2]],
        ['Con he, she o it cambia a «has to», que suena «jas tu».', [4]],
        ['«She has to cook»: ella tiene que cocinar.', [3, 4, 5]],
        ['Después de «have to» va el verbo sin cambios: «get up», levantarse.', [8]],
      ], 'Have to es tener que; con he, she, it se dice has to; luego, el verbo sin cambios.'),
      margen('Pon al margen la forma que va.', ['have to', 'has to'], [1, 0], [['My uncle ___ work today.'], ['The boys ___ walk.']], 'Mira si es una sola persona o varias.', 'My uncle has to work y the boys have to walk.')],
    ["Don't have to y mustn't",
      mira('Estas dos **se parecen**, pero dicen cosas muy distintas.', [["You don't have to", 'cook today.'], ["He doesn't have to", 'cook today.'], ["You mustn't", 'play with fire.']], [
        ["«Don't have to», «dóunt jaf tu», es no tener que: no hace falta.", [0]],
        ["«You don't have to cook today»: no hace falta que cocines, pero puedes.", [0, 1]],
        ["Con he, she o it: «doesn't have to», «dásent jaf tu».", [2]],
        ["«Mustn't», «másent», es otra cosa: está prohibido.", [4]],
        ["«You mustn't play with fire»: no juegues con fuego, nunca.", [4, 5]],
        ["Ojo: «don't have to» deja escoger; «mustn't» no deja.", [0, 4]],
      ], "Don't have to: no hace falta. Mustn't: está prohibido."),
      toca('Toca la oración que **prohíbe**.', [1], [["You don't have to shout."], ["You mustn't shout."], ['You have to shout.']], 'Busca la palabra que no deja escoger.', "«You mustn't shout» prohíbe gritar.")],
    ['Should: un consejo',
      mira('Para **aconsejar** se usa **should**: es como decir «deberías».', [['You', 'should', 'sleep early.'], ['You', "shouldn't", 'eat so much candy.'], ['She', 'should', 'call her mum.']], [
        ['«Should», «shud», aconseja: deberías. La «l» no suena.', [1]],
        ['«You should sleep early»: deberías dormir temprano.', [0, 1, 2]],
        ["«Shouldn't», «shúdent», es no deberías: no conviene.", [4]],
        ['«Should» no cambia con she: «She should call her mum».', [6, 7, 8]],
        ['Un consejo se puede seguir o no; una regla se tiene que cumplir.', [1, 4]],
      ], "Should aconseja y shouldn't desaconseja; no cambian con he, she o it."),
      margen('Pon al margen qué dice cada consejo.', ['no conviene', 'conviene'], [1, 0], [['You should walk more.'], ["You shouldn't shout in class."]], "«Shouldn't» lleva la negación.", 'Should: conviene. Shouldn\'t: no conviene.')],
    ['Ahora sí, un problema',
      toca('En la clase de arte **no hace falta** llevar cuadernos. Toca la oración.', [1], [["You mustn't bring notebooks."], ["You don't have to bring notebooks."], ['You should bring notebooks.']], 'Busca la expresión que deja escoger.', "«You don't have to bring notebooks»: no es necesario.")],
  ], "Have to obliga, don't have to libera, mustn't prohíbe y should aconseja.");

  xpAmplia('icf-en-modales-1', {
    conecta: 'icf-en-verbos-3',
    desde: [
      ['Desde cero: obligar o aconsejar',
        mira('En la lección anterior viste el pasado: «walked», «was». Ahora, **lo que se debe hacer**.', [['rule', 'regla'], ['advice', 'consejo'], ['must · mustn\'t']], [
          ['«Rule», «rul», es regla: algo que se tiene que cumplir.', [0, 1]],
          ['«Advice», «adváis», es consejo: algo que conviene hacer.', [2, 3]],
          ["En los primeros pasos viste «must», debes, y «mustn't», prohibido.", [4]],
          ["Hoy aprendes «have to», «don't have to» y «should».", []],
          ['Cada una tiene una fuerza distinta: obligar, liberar, prohibir o aconsejar.', [0, 2]],
        ], 'Rule es regla y advice es consejo: no pesan lo mismo.'),
        toca('Toca las frases que son **consejos**, no reglas.', [0, 2], ['Te conviene dormir más.', 'Está prohibido fumar aquí.', 'Sería bueno que leyeras.'], 'Un consejo se puede seguir o no.', 'Dormir más y leer son consejos; fumar prohibido es regla.')],
    ],
    despues: [
      ['Más difícil: preguntas con have to',
        mira('Para preguntar «**¿tengo que…?**» se empieza con **Do** o **Does**.', [['Do', 'we', 'have to', 'pay?'], ['Does', 'Marta', 'have to', 'come?'], ['Yes, we do.', "No, she doesn't."]], [
          ['«Do we have to pay?»: ¿tenemos que pagar?', [0, 1, 2, 3]],
          ['Con una sola persona va «Does»: ¿Marta tiene que venir?', [4, 5, 6, 7]],
          ['En la pregunta va «have to», no «has to»: la -s ya está en «Does».', [6]],
          ['Respuesta corta: «Yes, we do», sí, tenemos que.', [8]],
          ["«No, she doesn't»: no, ella no tiene que.", [9]],
        ], 'Do o Does + persona + have to + verbo; la respuesta corta repite do o does.'),
        xpHaz('fichas', 'Arma: **¿Pablo tiene que estudiar?**', { slots: [{ x: 45, y: 46, w: 62 }, { x: 122, y: 46, w: 72 }, { x: 203, y: 46, w: 76 }, { x: 288, y: 46, w: 78 }], fichas: ['Does', 'Pablo', 'have to', 'study?', 'has to'], meta: ['Does', 'Pablo', 'have to', 'study?'], alto: 90, pista: 'Con «Does» el verbo va sin la -s.' }, '«Does Pablo have to study?»')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te dan un **aviso** y buscas la frase que dice **lo mismo**.', ['NO NEED TO BOOK. Just come in.', 'You have to book before you come.', "You mustn't come in.", "You don't have to book.", 'You should book a week before.'], [
        ['El aviso dice: no hace falta reservar. «Book», «buk», aquí es reservar.', [0]],
        ['La A obliga a reservar: dice lo contrario.', [1], { 1: 'al revés' }],
        ['La B prohíbe entrar, pero el aviso te invita.', [2], { 2: 'no es' }],
        ['La D aconseja reservar, y el aviso no lo recomienda.', [4], { 4: 'consejo' }],
        ["La C, «don't have to», dice lo mismo: no es necesario.", [3], { 3: 'correcta' }],
      ], 'Primero entiende si el aviso obliga, prohíbe, libera o aconseja; luego busca esa fuerza.'),
      abcd('«Please do not use your phone in class.» ¿Qué quiere decir?', 1, ['You should use your phone.', "You mustn't use your phone.", "You don't have to use it.", 'You have to use your phone.'], 'Es una prohibición: busca la expresión que prohíbe.', "«You mustn't use your phone» dice lo mismo.")],
    cierre: "Ya sabes obligar, liberar, prohibir y aconsejar: have to, don't have to, mustn't y should.",
  });

  // ====================================================================================================== 2 · if and will
  // La causa y su efecto: v.on enciende la flecha; v.c es la causa, v.e el efecto y v.r la nota.
  const causa = (v, K) => {
    const on = v.on >= 0.5;
    let h = K.r(20, 10, 300, 40, on ? 'fg' : 'fc', 10) + K.t(170, 35, v.c || '', 'b');
    h += K.ar(170, 56, 170, 94, on ? 'lg' : 'lm') + K.r(20, 100, 300, 40, on ? 'fo' : 'fc', 10) + K.t(170, 125, v.e || '', on ? 'b' : 'b tm');
    return h + K.t(170, 166, v.r || '', 's ta');
  };
  xpLec('icf-en-modales-2', [
    ['If: la condición',
      mira('**If** quiere decir «**si**»: pone lo que tiene que pasar primero.', [['If', 'it is hot,'], ['we', 'will open', 'the windows.']], [
        ['«If», que suena «if», es «si»: abre una condición.', [0]],
        ['«If it is hot»: si hace calor.', [0, 1]],
        ['Después viene el resultado: «we will open the windows».', [2, 3, 4]],
        ['«Will», «uil», anuncia el futuro: abriremos.', [3]],
        ['Sin la condición no hay resultado: primero se mira el «if».', [0, 1]],
      ], 'If es «si», la condición; will anuncia el resultado.'),
      margen('Pon al margen qué parte es cada pedazo.', ['la condición', 'el resultado'], [1, 0], [['I will make soup.'], ['If you are hungry,']], 'La condición empieza con la palabra que significa «si».', 'If you are hungry es la condición; I will make soup, el resultado.')],
    ["Will y won't: lo que pasará",
      mira('En el resultado va **will**; si algo no pasará, **won\'t**.', [['If', 'you water', 'the plant,'], ['it', 'will grow.'], ['If', 'you forget it,'], ['it', "won't grow."]], [
        ['«Water» aquí es regar: «if you water the plant», si riegas la planta.', [0, 1, 2]],
        ['«It will grow», «it uil gróu»: crecerá.', [3, 4]],
        ["«Won't», «uóunt», es «will not»: no pasará.", [8]],
        ["«If you forget it, it won't grow»: si la olvidas, no crecerá.", [5, 6, 7, 8]],
        ['Ojo: en estas oraciones con will, junto al «if» va el presente.', [1, 4]],
      ], "Junto al if, presente; en el resultado, will o won't y el verbo sin cambios."),
      toca('Toca la oración **bien** armada.', [1], [['If it will snow, we stay.'], ['If it snows, we will stay.'], ['If it snows, we will stays.']], 'Revisa el verbo junto al «if» y el que sigue a «will».', '«If it snows, we will stay».')],
    ['Might: quizá',
      mira('Cuando algo **puede** pasar, pero no es seguro, se usa **might**.', [['It', 'might', 'rain.'], ['It', 'will', 'rain.'], ['It', "won't", 'rain.']], [
        ['«Might», «máit», es quizá: puede pasar, pero no se sabe.', [1]],
        ['«It might rain»: quizá llueva.', [0, 1, 2]],
        ['«It will rain»: lloverá; quien habla está seguro.', [3, 4, 5]],
        ["«It won't rain»: no lloverá; está seguro de que no.", [6, 7, 8]],
        ['Después de «might» y «will», el verbo va sin cambios: «rain».', [2, 5]],
      ], "Won't: seguro que no; might: quizá; will: seguro que sí."),
      margen('Pon al margen qué tan seguro está cada uno.', ['quizá', 'seguro que sí', 'seguro que no'], [2, 0, 1], [["The shop won't open."], ['The shop might open.'], ['The shop will open.']], 'Una palabra deja la duda; las otras dos no.', "Won't no, might quizá y will sí.")],
    ['Ahora sí, un problema',
      toca('«___ you help me, we will finish soon.» Toca la palabra que falta.', [1], [['Will'], ['If'], ['Might']], 'Falta la palabra que pone la condición.', '«If you help me, we will finish soon».')],
  ], "If pone la condición en presente; will, won't y might dicen qué pasará.");

  xpAmplia('icf-en-modales-2', {
    conecta: 'icf-en-modales-1',
    desde: [
      ['Desde cero: causa y efecto',
        xpMira('dibujo', 'En la lección anterior viste consejos con «should». Ahora, **qué pasa si** pasa algo.', { dib: causa, v: { on: 0, c: '', e: '', r: '' }, alto: 178 }, [
          ['Todos los días una cosa trae otra: suena la alarma y te despiertas.', { c: 'suena la alarma', e: 'te despiertas' }],
          ['La primera cosa es la causa: aquí, que suene la alarma.', { r: 'arriba: la causa' }],
          ['Cuando la causa pasa, llega el efecto: te despiertas.', { on: 1, r: 'abajo: el efecto' }],
          ['En inglés la causa va con «if» y el efecto lleva «will».', { c: 'If the alarm rings,', e: 'you will wake up.', r: 'if … will' }],
          ['«Ring», «ring», es sonar, y «wake up», «uéik ap», despertarse.', { r: 'ring: sonar · wake up: despertarse' }],
        ], 'Una causa trae un efecto: en inglés, if con la causa y will con el efecto.'),
        toca('Toca la **causa**.', [1], ['te mojas', 'sales sin paraguas y llueve'], 'La causa es lo que pasa primero.', 'Salir sin paraguas con lluvia es la causa; mojarse, el efecto.')],
    ],
    despues: [
      ['Más difícil: el orden y la negación',
        mira('El **if** puede ir al comienzo o en la mitad de la oración.', [['If she calls,', 'I will go.'], ['I will go', 'if she calls.'], ["If he doesn't call,", "I won't go."]], [
          ['Se puede decir primero la condición: «If she calls, I will go».', [0, 1]],
          ['O primero el resultado: «I will go if she calls». Ahí no va coma.', [2, 3]],
          ["Para negar la condición se usa «don't» o «doesn't»: si él no llama.", [4]],
          ["Y en el resultado, «won't»: no iré.", [5]],
          ['Busca siempre el «if»: la condición es lo que viene pegado a él.', [0, 3]],
        ], 'El if puede ir primero, con coma, o después, sin coma; la condición es lo que lo sigue.'),
        toca('«We will dance if the music starts.» Toca la **condición**.', [1], ['We will dance', 'if the music starts.'], 'Busca el pedazo que empieza con «si».', 'La condición es «if the music starts».')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te muestran un **aviso** con «if» y buscas qué quiere decir.', ['If you lose your ticket, you will pay again.', 'You will not pay if you lose it.', 'You will pay one more time if you lose your ticket.', 'You might get a free ticket.', "You mustn't buy a ticket."], [
        ['El aviso: si pierdes el tiquete, pagarás otra vez.', [0]],
        ['La A dice lo contrario: que no pagarás.', [1], { 1: 'al revés' }],
        ['La C habla de un tiquete gratis: el aviso no.', [3], { 3: 'no es' }],
        ['La D prohíbe comprar: tampoco está en el aviso.', [4], { 4: 'no es' }],
        ['La B tiene la misma condición y el mismo resultado.', [2], { 2: 'correcta' }],
      ], 'Compara por separado la condición y el resultado: los dos tienen que coincidir.'),
      abcd('«If the shop is closed, we ___ come back tomorrow.»', 0, ['will', 'are', 'did', 'was'], 'El hueco está en el resultado y habla de mañana.', '«We will come back tomorrow».')],
    cierre: "Ya puedes decir qué pasará, qué no y qué quizá: if, will, won't y might.",
  });

  // ====================================================================================================== 3 · it is made
  // La oración que se vuelve pasiva: v.k baja lo que recibe la acción; v.n arma lo que sigue. Cajas de 100 de ancho.
  const giro = (v, K) => {
    const k = Math.max(0, Math.min(1, v.k || 0)), n = Math.round(v.n || 0), X = [62, 170, 278];
    const caja = (x, y, t, cls) => K.r(x - 50, y, 100, 34, cls, 8) + K.t(x, y + 22, t, 's');
    let h = K.t(170, 16, 'activa', 's tm') + caja(X[0], 24, v.q, 'fa') + caja(X[1], 24, v.h, 'fg') + caja(X[2], 24, v.o, 'ff') + K.t(170, 144, 'pasiva', 's tm');
    if (k > 0.02) h += caja(X[2] + (X[0] - X[2]) * k, k < 0.8 ? 76 : 76 + (k - 0.8) * 380, k < 0.5 ? v.o : v.O, 'ff');
    if (n >= 1) h += caja(X[1], 152, v.p, 'fg');
    if (n >= 2) h += caja(X[2], 152, v.b, 'fa');
    return h + K.t(170, 212, v.r || '', 's ta');
  };
  xpLec('icf-en-modales-3', [
    ['Lo que le pasa a algo',
      mira('La **pasiva** cuenta lo que **le pasa** a una cosa.', [['Somebody', 'washes', 'the car.'], ['The car', 'is washed.']], [
        ['En «Somebody washes the car» importa quién: alguien lava el carro.', [0, 1, 2]],
        ['«The car is washed» cuenta lo que le pasa al carro: lo lavan.', [3, 4]],
        ['En la pasiva la cosa va de primera: es la protagonista.', [3]],
        ['El verbo cambia: «is» y luego «washed», lavado.', [4]],
        ['Muchas veces no se sabe o no importa quién lo hace.', [4]],
      ], 'La pasiva pone al frente lo que recibe la acción.'),
      margen('Pon al margen si es activa o pasiva.', ['activa', 'pasiva'], [1, 0], [['The door is opened.'], ['Marta opens the door.']], 'En la activa, quien hace va primero.', 'The door is opened es pasiva; Marta opens the door, activa.')],
    ['Is, are y el participio',
      mira('La receta: **is** o **are** y el **participio**, la forma de «lo hecho».', [['The bread', 'is', 'baked.'], ['The apples', 'are', 'washed.'], ['bake → baked', 'make → made']], [
        ['«Participle», el participio, es como «lavado», «hecho» o «vendido».', [2, 5]],
        ['«Is» con una cosa: «The bread is baked», el pan se hornea.', [0, 1, 2]],
        ['«Are» con varias: «The apples are washed», las manzanas se lavan.', [3, 4, 5]],
        ['Muchos participios terminan en «-ed»: «bake» da «baked».', [6]],
        ['Otros son especiales: «make» da «made», que suena «méid».', [7]],
      ], 'Pasiva en presente: is (una cosa) o are (varias) + participio: baked, washed, made.'),
      toca('Toca las **pasivas** bien escritas.', [0, 2], [['The shoes are polished.'], ['The shoes is polished.'], ['The soup is made.'], ['The soup is make.']], 'Cuenta las cosas y mira la forma final.', '«The shoes are polished» y «The soup is made».')],
    ['By: quién lo hace',
      mira('**By** puede decir **quién** hace la acción. Pero no siempre.', [['The song', 'is sung', 'by Camila.'], ['The shirt', 'is washed', 'by hand.'], ['The chair', 'is', 'by the bed.']], [
        ['«By», «bai», puede presentar a quien actúa: «by Camila», por Camila.', [2]],
        ['«The song is sung by Camila»: la canción la canta Camila.', [0, 1, 2]],
        ['Pero «by hand» es a mano: dice cómo se hace, no quién.', [5]],
        ['Y «by the bed» es junto a la cama: dice dónde está.', [8]],
        ['Pregunta siempre: ¿esto dice quién, cómo o dónde?', [2, 5, 8]],
      ], 'By + persona dice quién; by hand dice cómo; by + lugar quiere decir junto a.'),
      margen('Pon al margen qué dice cada pedazo.', ['dónde', 'quién', 'cómo'], [1, 2, 0], [['by Mr. Rojas'], ['by hand'], ['by the window']], 'Mira lo que viene después de «by».', 'By Mr. Rojas quién, by hand cómo y by the window dónde.')],
    ['Ahora sí, un problema',
      toca('Quieres decir que los **platos** se lavan **a mano**. Toca la oración.', [0], [['The plates are washed by hand.'], ['The plates wash by hand.'], ['The plates are washed by the sink.']], 'Busca la pasiva con la expresión que significa «a mano».', '«The plates are washed by hand».')],
  ], 'Pasiva: lo que recibe va primero, luego be y el participio; by puede decir quién.');

  xpAmplia('icf-en-modales-3', {
    conecta: 'icf-en-modales-2',
    desde: [
      ['Desde cero: quién hace y qué recibe',
        xpMira('dibujo', 'En la lección anterior viste «if» y «will». Ahora miremos **quién hace** y **qué recibe**.', { dib: giro, v: { k: 0, n: 0, q: 'My dad', h: 'washes', o: 'the car', O: 'The car', p: 'is washed', b: 'by my dad', r: '' }, alto: 224 }, [
          ['«My dad washes the car»: mi papá lava el carro. Él actúa.', { r: 'My dad: quien hace' }],
          ['El carro recibe la acción. En la pasiva, pasa al frente.', { k: 1, r: 'The car: lo que recibe' }],
          ['Después va «is washed»: es lavado.', { n: 1, r: 'is washed: es lavado' }],
          ['Quien lo hace puede quedar al final con «by»: por mi papá.', { n: 2, r: 'by my dad: por mi papá' }],
          ['Las dos oraciones cuentan lo mismo, con otro protagonista.', { r: 'la misma idea' }],
        ], 'Activa: quién hace va primero. Pasiva: lo que recibe va primero.'),
        toca('En «Ana eats the cake», toca lo que **recibe** la acción.', [2], ['Ana', 'eats', 'the cake'], 'Pregúntate qué es lo que se come.', 'The cake recibe la acción.')],
    ],
    despues: [
      ['Más difícil: ayer y mañana',
        mira('La pasiva también habla del **pasado** y del **futuro**.', [['The letter', 'was', 'sent.'], ['The letters', 'were', 'sent.'], ['The letter', 'will be', 'sent.']], [
          ['Pasado y una cosa: «The letter was sent», la carta fue enviada.', [0, 1, 2]],
          ['Pasado y varias cosas: «The letters were sent».', [3, 4, 5]],
          ['Futuro: «will be», para una o varias: la carta será enviada.', [6, 7, 8]],
          ['El participio no cambia: siempre «sent», enviado.', [2, 5, 8]],
          ['La palabra de tiempo avisa: yesterday, today, tomorrow.', [1, 4, 7]],
        ], 'Was o were para el pasado; will be para el futuro; el participio sigue igual.'),
        margen('Pon al margen cuándo pasa.', ['después', 'antes'], [1, 0], [['The tree was planted.'], ['The tree will be planted.']], '«Will» mira hacia adelante.', 'Was planted ya pasó; will be planted, después.')],
    ],
    examen: ['Así lo pregunta el examen',
      examen('En el examen te muestran un **aviso** en pasiva y buscas lo que quiere decir.', ['Bikes are repaired here on Saturdays.', 'You can buy a new bike here.', "You mustn't ride a bike here.", 'The shop is closed on Saturdays.', 'Someone will fix your bike on a Saturday.'], [
        ['El aviso: aquí arreglan bicicletas los sábados. «Repair» es arreglar.', [0]],
        ['La A habla de comprar, no de arreglar.', [1], { 1: 'no es' }],
        ['La B prohíbe montar: el aviso no prohíbe nada.', [2], { 2: 'no es' }],
        ['La C dice que cierran los sábados: es lo contrario.', [3], { 3: 'al revés' }],
        ['La D dice la misma idea en activa: alguien la arregla el sábado.', [4], { 4: 'correcta' }],
      ], 'La pasiva y la activa pueden decir lo mismo: compara la acción y el momento.'),
      abcd('«Yesterday two windows ___ broken.»', 3, ['was', 'is', 'be', 'were'], 'Es ayer y son dos ventanas.', '«Two windows were broken».')],
    cierre: 'Ya lees la pasiva: is, are, was, were y will be con participio, y by para quién.',
  });
}
;
//#archivo js/explora-icf-en.js
// Preicfes · Inglés, mundo 1 «Avisos y Vocabulario» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-avisos-1', [
  ['¿Dónde está el aviso?',
    xpMira('hoja', 'Empecemos por la idea: un aviso tiene una palabra que **delata el lugar**.', { paras: [['Fasten your', 'seat belt.'], ['Do not feed the', 'animals.'], ['Try on', 'clothes', 'here.']] }, [
      ['Tres avisos sin lugar. ¿Dónde los verías?', {}],
      ['«Seat belt» es cinturón: un carro o un avión.', { luz: [1], nota: { 0: 'on a plane' } }],
      ['Y «animals» lleva a un zoológico.', { luz: [3], nota: { 1: 'at the zoo' } }],
      ['«Clothes» es ropa: una tienda para probarse.', { luz: [5], nota: { 2: 'in a shop' } }],
      ['No hace falta entender todo: basta la palabra clave.', { luz: [1, 3, 5] }],
    ], 'Busca la palabra que solo tiene sentido en un lugar.'),
    xpHaz('hoja', 'Pon al margen dónde se ve cada aviso.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['in a hotel', 'at the beach', 'in a cinema'], meta: [2, 0, 1], paras: [['The film starts at 8.'], ['Leave your room key here.'], ['Do not swim after 5.']], pista: 'Alguno no va ahí: busca film, room y swim.' }, '«Film», «room» y «swim» delatan el lugar.')],
  ['¿Ordena o informa?',
    xpMira('hoja', 'Segunda idea: el verbo dice si el aviso **te pide algo** o solo **informa**.', { paras: [['You must wear a helmet.'], ['No smoking.'], ['Please wait here.'], ['The shop opens at nine.']] }, [
      ['«Must» obliga: hay que usar casco.', { luz: [0], nota: { 0: 'obliga' } }],
      ['«No» y un verbo en «-ing»: prohíbe.', { luz: [1], nota: { 1: 'prohíbe' } }],
      ['«Please» y un verbo: pide.', { luz: [2], nota: { 2: 'pide' } }],
      ['«Opens» solo cuenta a qué hora.', { luz: [3], nota: { 3: 'informa' } }],
      ['«Can» permite y «cannot» no deja.', {}],
    ], 'Must obliga, no -ing prohíbe, please pide; lo demás informa.'),
    xpHaz('hoja', 'Subraya los **dos** avisos que **prohíben**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Open until six.'], ['No parking.'], ['You can pay by card.'], ['You cannot take photos.']], pista: 'Alguno informa o permite. Busca «no -ing» o «cannot».' }, '«No parking» y «cannot» prohíben.')],
  ['Decirlo con otras palabras',
    xpMira('hoja', 'Tercera idea: la opción correcta casi nunca **repite** las palabras del aviso.', { letras: ['1', 'a', 'b', 'c'], paras: [['Children under five travel free.'], ['Children of five pay nothing.'], ['A child of three does not pay.'], ['Children cannot travel.']] }, [
      ['El aviso: los menores de cinco viajan gratis.', { luz: [0] }],
      ['La a repite «children» y «five», pero «under five» no incluye cinco.', { luz: [1], nota: { 1: 'falsa' } }],
      ['La b no repite casi nada y dice lo mismo: tres es menor que cinco.', { luz: [2], nota: { 2: 'igual' } }],
      ['La c cambia «free» por «cannot»: es otra cosa.', { luz: [3], nota: { 3: 'falsa' } }],
      ['Compara ideas, no palabras iguales.', {}],
    ], 'Desconfía de la opción que copia palabras: compara la idea.'),
    xpHaz('hoja', '«Cash only.» Subraya la opción que dice **lo mismo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['You can only buy cash.'], ['Only one person can pay.'], ['You cannot use a card.']], pista: 'Esa copia una palabra, pero cambia la idea.' }, 'Solo efectivo es lo mismo que no se puede usar tarjeta.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Keep this door closed. Baby sleeping.» Subraya dónde lo verías.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['In a car park'], ['In a house'], ['In a football stadium']], pista: '¿Dónde hay una puerta y un bebé dormido?' }, '«Baby sleeping» delata el lugar.')],
], 'Palabra que delata, verbo que ordena o informa y la misma idea con otras palabras.');

xpLec('icf-en-avisos-2', [
  ['¿Persona, lugar o cosa?',
    xpMira('hoja', 'Empecemos por la idea: la descripción dice primero **qué clase** de palabra es.', { paras: [['This person', 'drives a bus.'], ['A place', 'where you see paintings.'], ['You use it', 'to cut bread.']] }, [
      ['«This person»: buscas una persona.', { luz: [0], nota: { 0: 'person' } }],
      ['Maneja un bus: «driver».', { luz: [1] }],
      ['«A place»: buscas un lugar. Pinturas: «museum».', { luz: [2, 3], nota: { 1: 'place' } }],
      ['«You use it»: buscas una cosa. Cortar pan: «knife».', { luz: [4, 5], nota: { 2: 'thing' } }],
      ['Con la clase ya descartas la mitad de las opciones.', {}],
    ], 'Primero la clase de palabra, después el significado.'),
    xpHaz('hoja', 'Pon al margen la palabra de cada descripción.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['kitchen', 'nurse', 'umbrella'], meta: [1, 2, 0], paras: [['This person helps sick people.'], ['You need it when it rains.'], ['You cook in this room.']], pista: 'Mira si pide persona, cosa o lugar.' }, '«Person», «it» y «room» ya dicen la clase.')],
  ['Las pistas del verbo',
    xpMira('hoja', 'Segunda idea: el verbo dice **cuándo** pasa algo.', { paras: [['She lived in Cali.'], ['She lives in Cali.'], ['She will live in Cali.'], ['She has lived here for years.']] }, [
      ['«Lived» termina en «-ed»: eso ya pasó.', { luz: [0], nota: { 0: 'past' } }],
      ['«Lives» está en presente: es así ahora.', { luz: [1], nota: { 1: 'present' } }],
      ['«Will live» habla del futuro: pasará.', { luz: [2], nota: { 2: 'future' } }],
      ['«Has lived… for years»: empezó antes y sigue.', { luz: [3], nota: { 3: 'until now' } }],
      ['«Ago» va con el pasado; «now», con el presente.', {}],
    ], '-ed ya pasó, will pasará, has… for sigue hasta hoy.'),
    xpHaz('hoja', 'Subraya la oración que dice que **todavía** enseña.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He taught here ten years ago.'], ['He has taught here for ten years.'], ['He will teach here in ten years.']], pista: 'Esa ya terminó o no ha empezado. Busca «has… for».' }, '«Has taught for ten years»: empezó y sigue.')],
  ['Palabras que apuntan',
    xpMira('hoja', 'Tercera idea: «he», «she», «it» y «they» **apuntan** a algo ya dicho.', { paras: [['Laura', 'gave', 'the keys', 'to', 'her brother.'], ['He', 'lost', 'them', 'that night.']] }, [
      ['«He» es un hombre: ¿quién?', { luz: [5] }],
      ['En la oración hay un hombre: su hermano, «her brother».', { luz: [4, 5], sello: { 5: 'brother' } }],
      ['«Them» son varias cosas: ¿cuáles?', { luz: [7] }],
      ['Varias cosas hay una sola vez: las llaves, «the keys».', { luz: [2, 7], sello: { 7: 'keys' } }],
      ['«It» es una sola cosa; «they» y «them», varias.', {}],
    ], 'He, she: personas. It: una cosa. They, them: varias.'),
    xpHaz('hoja', 'Subraya a qué apunta «it»: «She read it in one day».', { modo: 'toca', meta: [2], paras: [['Marta', 'took two pens', 'and a book', 'to her friends.', 'She read it in one day.']], pista: '«It» es una sola cosa y se puede leer.' }, 'Solo el libro es una cosa que se lee.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«You wear it on your head when it is sunny.» Subraya la palabra.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['sunglasses'], ['beach'], ['shoes'], ['hat']], pista: 'Debe ser una cosa y va en la cabeza, no en los ojos.' }, '«Wear it on your head»: una cosa para la cabeza.')],
], 'Clase de palabra, tiempo del verbo y a qué apunta cada pronombre.');
;
//#archivo js/explora-icf-en-pasos.js
// Preicfes · Inglés, mundo 1 «Avisos y Vocabulario», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza
// desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen. Avisos dibujados con XLAB en la calle.
{
  const X = XLAB;
  // Un aviso en su poste, en la calle (v.i escoge el aviso; v.r pone abajo lo que significa).
  const AV = [[['NO PARKING', 'Fire exit'], 'rojo'], [['PLEASE KNOCK', 'Doctor inside'], 'azul'], [['WET PAINT', 'Do not touch'], 'peligro'], [['OPEN', '8 a.m. to 6 p.m.'], 'verde']];
  const unAviso = v => {
    const [lin, tipo] = AV[Math.round(v.i || 0)];
    return X.foto(X.aviso(85, 26, 170, 76, lin, tipo, { poste: 64 }) + (v.r ? X.rot(170, 186, v.r, 'oscuro') : ''), 200, 'ciudad');
  };

  xpAmplia('icf-en-avisos-1', {
    conecta: 'icf-en-modales-3',
    desde: [
      ['Desde cero: qué es un aviso',
        xpMira('dibujo', 'Antes de todo: un **aviso** es un letrero corto que te dice qué hacer o qué saber.', { dib: unAviso, v: { i: 0 }, alto: 200 }, [
          ['Ya viste «have to», «mustn\'t» y la pasiva («is closed»): muchos avisos usan esas formas.', { i: 0 }],
          ['Un aviso es un letrero corto que te habla en la calle, en un bus o en una tienda.', { i: 0 }],
          ['Usa muy pocas palabras porque se lee de pasada, en dos segundos.', { i: 0 }],
          ['«No parking» significa no parquear: no dejes el carro aquí.', { i: 0, r: 'no parquear' }],
          ['«Wet paint» es pintura fresca; el amarillo avisa un peligro.', { i: 2, r: 'pintura fresca' }],
          ['«Open» es abierto, y las horas dicen desde cuándo y hasta cuándo.', { i: 3, r: 'abierto' }],
        ], 'Un aviso es un mensaje corto: pocas palabras que te dicen qué hacer o qué saber.'),
        xpHaz('hoja', 'En la puerta de un consultorio dice «Please knock». Subraya lo que te pide.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Toca la puerta antes de entrar.'], ['Entra sin hacer ruido.'], ['Espera afuera hasta mañana.']], pista: '«Knock» es el golpe con los nudillos en la puerta.' }, '«Knock» es tocar la puerta: el aviso pide avisar antes de entrar.')],
      ['Desde cero: las palabras de siempre',
        xpMira('hoja', 'Unas pocas palabras salen en **casi todos** los avisos. Con ellas ya entiendes la mitad.', { paras: [['exit', 'salida'], ['entrance', 'entrada'], ['push · pull', 'empuja · hala'], ['free', 'gratis']] }, [
          ['Hay unas pocas palabras que se repiten en casi todos los avisos.', {}],
          ['«Exit» es la salida; «entrance», la entrada.', { luz: [0, 2], nota: { 0: 'salir', 1: 'entrar' } }],
          ['En las puertas: «push» es empujar y «pull» es halar.', { luz: [4], nota: { 2: 'puertas' } }],
          ['«Free» casi siempre es gratis: no se paga.', { luz: [6], nota: { 3: 'sin pagar' } }],
          ['Con estas pocas ya entiendes muchos avisos de la calle.', { luz: [0, 2, 4, 6] }],
        ], 'Exit salida, entrance entrada, push empuja, pull hala, free gratis.'),
        xpHaz('hoja', 'En una puerta de vidrio dice «PULL». Subraya lo que haces.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['La empujas hacia adentro.'], ['La halas hacia ti.'], ['Esperas a que se abra sola.']], pista: '«Push» sería empujar; este aviso dice lo otro.' }, '«Pull» es halar: la puerta se abre hacia ti.')],
    ],
    despues: [
      ['Más difícil: el lugar que comparte una palabra',
        xpMira('hoja', 'Un paso más: la opción que **repite** una palabra del aviso suele ser la trampa del lugar.', { letras: ['aviso', 'A', 'B', 'C'], paras: [['Keep your ticket until the end of your journey.'], ['At a ticket office'], ['On a train'], ['In a cinema']] }, [
          ['El aviso dice: guarda el tiquete hasta el final del viaje.', { luz: [0] }],
          ['La A repite «ticket», pero allí se compra; no se viaja.', { luz: [1], nota: { 1: 'trampa' } }],
          ['«Journey» es viaje: dentro del tren se viaja.', { luz: [2], nota: { 2: 'sirve' } }],
          ['En un cine hay tiquete, pero no hay ningún viaje.', { luz: [3], nota: { 3: 'trampa' } }],
          ['Busca la palabra que solo encaja en un lugar, no la que se repite.', {}],
        ], 'El lugar que repite una palabra del aviso suele ser la trampa.'),
        xpHaz('hoja', '«Swimmers must wear a cap in the water.» Subraya dónde lo verías.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['In a hat shop'], ['At a swimming pool'], ['In a bathroom']], pista: 'Esa repite «cap», pero allí nadie nada. ¿Dónde hay nadadores?' }, 'Nadadores con gorro en el agua: una piscina.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te muestran un aviso y cuatro frases: solo una dice **lo mismo**.', { letras: ['aviso', 'A', 'B', 'C', 'D'], paras: [['PHONES OFF DURING THE SHOW'], ['You must switch off your phone while the show is on.'], ['Phones are on sale at the show.'], ['The show is about phones.'], ['You can use your phone during the show.']] }, [
        ['Pregunta típica: ¿qué dice el aviso? Cuatro opciones y una sola idea igual.', { luz: [0] }],
        ['La B repite «phones» y «show», pero habla de vender.', { luz: [2], nota: { 2: 'trampa' } }],
        ['La C también copia palabras y cambia el tema.', { luz: [3], nota: { 3: 'trampa' } }],
        ['La D dice lo contrario: «off» es apagado.', { luz: [4], nota: { 4: 'al revés' } }],
        ['La A usa otras palabras y dice lo mismo: esa es.', { luz: [1], nota: { 1: 'igual' } }],
      ], 'Descarta lo que copia palabras o dice lo contrario; queda la misma idea.'),
      xpHaz('hoja', '«Shop closed for lunch. Back at 2 p.m.» Subraya lo que dice el aviso.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['The shop sells lunch.'], ['The shop opens again at two.'], ['The shop is closed all day.'], ['You can have lunch in the shop at two.']], pista: 'Hay opciones que copian «lunch». Busca la que dice cuándo vuelven.' }, '«Back at 2» es que a las dos abren otra vez.')],
    cierre: 'Palabra que delata el lugar, verbo que manda y la misma idea con otras palabras.',
  });

  xpAmplia('icf-en-avisos-2', {
    conecta: 'icf-en-avisos-1',
    desde: [
      ['Desde cero: describir sin decir la palabra',
        xpMira('hoja', 'Antes de todo: aquí te **describen** algo en inglés y tú pones el nombre.', { paras: [['This person', 'works in a school.'], ['A place', 'where you buy medicine.'], ['You use it', 'to write on paper.']] }, [
          ['En la lección de avisos viste que una palabra clave delata el lugar.', {}],
          ['Aquí es al revés: te describen algo y tú pones la palabra.', {}],
          ['Es una persona y trabaja en un colegio: «teacher», profesor.', { luz: [0, 1], nota: { 0: 'teacher' } }],
          ['Un lugar donde compras medicina: «pharmacy», la droguería.', { luz: [2, 3], nota: { 1: 'pharmacy' } }],
          ['Una cosa para escribir en papel: «pen», el lapicero.', { luz: [4, 5], nota: { 2: 'pen' } }],
        ], 'Una definición en inglés describe sin nombrar: tú adivinas la palabra.'),
        xpHaz('hoja', 'Pon al margen la palabra de cada descripción.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['bakery', 'pilot', 'fork'], meta: [1, 2, 0], paras: [['This person flies a plane.'], ['You eat with it.'], ['A shop that sells bread.']], pista: 'Flies, eat y sells: cada verbo apunta a alguien o a algo.' }, 'Pilot vuela, fork sirve para comer y bakery vende pan.')],
    ],
    despues: [
      ['Más difícil: opciones del mismo tema',
        xpMira('hoja', 'Un paso más: cuando todas las opciones son del **mismo tema**, decide por cada detalle.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['You put food in it to keep it cold.'], ['oven'], ['fridge'], ['ice'], ['kitchen']] }, [
          ['Las cuatro opciones son de la cocina: por eso confunden.', { luz: [0] }],
          ['«Oven», el horno, también guarda comida, pero la calienta.', { luz: [1], nota: { 1: 'al revés' } }],
          ['«Ice» repite la idea de frío, pero no guardas comida en él.', { luz: [3], nota: { 3: 'trampa' } }],
          ['«Kitchen» es un lugar, y la pista dice «put food in it»: una cosa.', { luz: [4], nota: { 4: 'es lugar' } }],
          ['«Fridge», la nevera, cumple todo: cosa, comida y frío.', { luz: [2], nota: { 2: 'sirve' } }],
        ], 'Si todas son del mismo tema, decide por cada detalle de la pista.'),
        xpHaz('hoja', '«This person checks your teeth.» Subraya la palabra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['nurse'], ['dentist'], ['farmer']], pista: '«Teeth» son dientes. ¿Quién se ocupa solo de ellos?' }, '«Teeth» son dientes: el que los revisa es el dentist.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen te dan una **descripción** y cuatro palabras: gana la que cumple todas las pistas.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['You need this to travel to another country. It has your photo.'], ['ticket'], ['passport'], ['photo'], ['suitcase']] }, [
        ['Una descripción con dos pistas: viajar a otro país y tener tu foto.', { luz: [0] }],
        ['«Photo» repite una palabra de la pista: trampa clásica.', { luz: [3], nota: { 3: 'repite' } }],
        ['«Ticket» sirve para viajar, pero no lleva tu foto.', { luz: [1], nota: { 1: 'falta algo' } }],
        ['«Suitcase», la maleta, viaja contigo, pero tampoco tiene foto.', { luz: [4], nota: { 4: 'falta algo' } }],
        ['«Passport» cumple las dos pistas: viajar y tu foto.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'La palabra correcta cumple todas las pistas, no solo una.'),
      xpHaz('hoja', '«You look at it to know the time. You wear it on your arm.» Subraya la palabra.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['clock'], ['watch'], ['arm'], ['time']], pista: 'Dos repiten palabras de la pista y otra da la hora, pero no se lleva puesta.' }, 'Watch da la hora y se lleva en el brazo; clock va en la pared.')],
    cierre: 'Persona, lugar o cosa; el tiempo del verbo; a qué apunta, y que cumpla todas las pistas.',
  });
}
;
//#archivo js/explora-icf-en-2.js
// Preicfes · Inglés, mundo 2 «Conversaciones Cortas» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-dialogos-1', [
  ['La palabra que pregunta',
    xpMira('hoja', 'Empecemos por la idea: la palabra del comienzo dice **qué dato** se pide.', { paras: [['Where', 'is my bag?'], ['When', 'is the party?'], ['Who', 'is that man?'], ['How long', 'is the film?']] }, [
      ['«Where» pide un lugar: «under the table».', { luz: [0], nota: { 0: 'lugar' } }],
      ['«When» pide un momento: «on Friday».', { luz: [2], nota: { 1: 'momento' } }],
      ['«Who» pide una persona: «my uncle».', { luz: [4], nota: { 2: 'persona' } }],
      ['«How long» pide duración: «two hours».', { luz: [6], nota: { 3: 'duración' } }],
      ['Y «why» pide una razón: «because…».', {}],
    ], 'Where lugar, when momento, who persona, how long duración, why razón.'),
    xpHaz('hoja', '«Where did you buy it?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Yesterday morning.'], ['At the market.'], ['Because I like it.']], pista: 'Esa es un momento o una razón: se pide un lugar.' }, '«Where» pide un lugar.')],
  ['El auxiliar se repite',
    xpMira('hoja', 'Segunda idea: la respuesta corta usa el **mismo auxiliar** de la pregunta.', { paras: [['Do you like tea?', 'Yes, I do.'], ['Is she at home?', 'No, she isn\'t.'], ['Can they swim?', 'Yes, they can.'], ['Did he call?', 'No, he didn\'t.']] }, [
      ['«Do» se responde con «do».', { luz: [0, 1], nota: { 0: 'do' } }],
      ['«Is» se responde con «is».', { luz: [2, 3], nota: { 1: 'is' } }],
      ['Si pregunta con «can», se responde con «can».', { luz: [4, 5], nota: { 2: 'can' } }],
      ['Y si pregunta con «did», va «did».', { luz: [6, 7], nota: { 3: 'did' } }],
      ['Cuidado: «you» se responde con «I».', { luz: [0, 1] }],
    ], 'Do con do, is con is, can con can, did con did.'),
    xpHaz('hoja', '«Does your sister work here?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Yes, she is.'], ['Yes, I do.'], ['No, she doesn\'t.']], pista: 'Debe llevar «does» y hablar de ella.' }, '«Does» y «she» vuelven en la respuesta.')],
  ['La trampa de la palabra repetida',
    xpMira('hoja', 'Tercera idea: repetir una palabra **no es** responder.', { letras: ['?', 'a', 'b', 'c'], paras: [['How much is the ticket?'], ['The ticket is blue.'], ['Five dollars.'], ['I have a ticket.']] }, [
      ['«How much» pide un precio.', { luz: [0] }],
      ['La a repite «ticket», pero dice un color.', { luz: [1], nota: { 1: 'trampa' } }],
      ['La b no repite nada y sí responde.', { luz: [2], nota: { 2: 'responde' } }],
      ['La c repite y cuenta otra cosa.', { luz: [3], nota: { 3: 'trampa' } }],
      ['Primero piensa qué dato se pide; luego busca.', {}],
    ], 'Busca el dato que se pide, no la palabra que se repite.'),
    xpHaz('hoja', '«What time does the shop close?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The shop is closed.'], ['At nine.'], ['It is close to the park.']], pista: 'Esa repite una palabra, pero no da una hora.' }, 'Se pide una hora.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Why don\'t we go to the cinema?» Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Good idea!'], ['Because it is dark.'], ['It is in the cinema.']], pista: 'No pregunta la razón: invita.' }, '«Why don’t we» invita; se acepta o se rechaza.')],
], 'Qué dato pide, qué auxiliar usa y sin caer en la palabra repetida.');

xpLec('icf-en-dialogos-2', [
  ['Pedir y ofrecer',
    xpMira('hoja', 'Empecemos por la idea: la cortesía tiene **fórmulas** fijas.', { paras: [['Could you help me?', 'Of course.'], ['Would you like some juice?', 'Yes, please.'], ['May I come in?', 'Sure, go ahead.']] }, [
      ['«Could you» pide un favor.', { luz: [0], nota: { 0: 'pide' } }],
      ['Se acepta con «of course» o «sure».', { luz: [1] }],
      ['«Would you like» ofrece: «yes, please» o «no, thanks».', { luz: [2, 3], nota: { 1: 'ofrece' } }],
      ['«May I» pide permiso.', { luz: [4], nota: { 2: 'permiso' } }],
      ['Y se da con «go ahead».', { luz: [5] }],
    ], 'Could you pide, would you like ofrece, may I pide permiso.'),
    xpHaz('hoja', '«Would you like some cake?» Subraya la respuesta cortés.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Yes, I would go.'], ['You\'re welcome.'], ['No, thanks. I\'m full.']], pista: 'Te ofrecen algo: se acepta o se agradece.' }, 'A una oferta: «yes, please» o «no, thanks».')],
  ['Do you mind?',
    xpMira('hoja', 'Segunda idea: «Do you mind…?» pregunta si **te molesta**.', { paras: [['Do you mind if I open the window?'], ['No, not at all.'], ['Yes, I do. It\'s cold.']] }, [
      ['Significa: ¿te molesta que la abra?', { luz: [0] }],
      ['«No, not at all»: no me molesta, ábrela.', { luz: [1], nota: { 1: 'da permiso' } }],
      ['«Yes, I do»: sí me molesta.', { luz: [2], nota: { 2: 'lo niega' } }],
      ['Es al revés de lo que parece.', { luz: [1, 2] }],
      ['También sirven «of course not» y «go ahead».', {}],
    ], 'Con «Do you mind», decir no es dar permiso.'),
    xpHaz('hoja', '«Do you mind if I sit here?» Subraya la respuesta que **da permiso**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Yes, I mind.'], ['Of course not.'], ['Yes, it\'s my seat.']], pista: 'Esa dice que sí molesta.' }, '«Of course not»: claro que no me molesta.')],
  ['Quejas, gracias y disculpas',
    xpMira('hoja', 'Tercera idea: escoge según lo que la otra persona **siente**.', { paras: [['My soup is cold.', 'I\'m sorry. I\'ll bring another.'], ['Thanks a lot!', 'You\'re welcome.'], ['Come to my house!', 'I\'d love to, but I can\'t.'], ['I\'m sorry I\'m late.', 'That\'s all right.']] }, [
      ['A una queja: disculpa y solución.', { luz: [0, 1], nota: { 0: 'queja' } }],
      ['A las gracias: «you’re welcome».', { luz: [2, 3], nota: { 1: 'gracias' } }],
      ['Para rechazar: «I’d love to, but…».', { luz: [4, 5], nota: { 2: 'rechazo amable' } }],
      ['A una disculpa: «that’s all right».', { luz: [6, 7], nota: { 3: 'disculpa' } }],
      ['Ponle nombre a la situación y la fórmula sale sola.', {}],
    ], 'Queja, gracias, invitación o disculpa: cada una con su fórmula.'),
    xpHaz('hoja', 'Pon al margen la respuesta de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['That\'s all right', 'You\'re welcome', 'I\'m sorry'], meta: [1, 2, 0], paras: [['Thank you!'], ['This plate is dirty.'], ['Sorry, I broke your pen.']], pista: '¿Agradece, se queja o se disculpa?' }, 'Gracias, queja y disculpa.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Could you turn down the music? I\'m studying.» Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Sure, I\'m sorry.'], ['Yes, please.'], ['No, I\'m not studying.']], pista: 'Pide un favor porque algo le molesta.' }, 'Se acepta el favor y se ofrece disculpa.')],
], 'Nombra la situación, usa su fórmula y cuidado con «Do you mind».');

xpLec('icf-en-dialogos-3', [
  ['Cómo se siente',
    xpMira('hoja', 'Empecemos por la idea: la reacción va con el **sentimiento**.', { paras: [['I failed the test.', 'Oh, I\'m sorry to hear that.'], ['I got a scholarship!', 'Congratulations!'], ['I\'m nervous about tomorrow.', 'Don\'t worry, you\'ll be fine.']] }, [
      ['Una mala noticia: se lamenta.', { luz: [0, 1], nota: { 0: 'triste' } }],
      ['Un logro: se felicita.', { luz: [2, 3], nota: { 1: 'logro' } }],
      ['Un susto: se anima.', { luz: [4, 5], nota: { 2: 'nervios' } }],
      ['«Sorry» no siempre es disculpa: también es lamento.', { luz: [1] }],
      ['Busca primero el sentimiento.', {}],
    ], 'Triste se lamenta, un logro se felicita, un susto se anima.'),
    xpHaz('hoja', '«My grandmother is in hospital.» Subraya la reacción.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Congratulations!'], ['You\'re welcome.'], ['I\'m sorry to hear that.']], pista: 'Es una noticia triste.' }, 'Se lamenta la noticia.')],
  ['Planes y promesas',
    xpMira('hoja', 'Segunda idea: «going to» es un plan; «will», una promesa o un cálculo.', { paras: [['I\'m going to visit my aunt.'], ['Don\'t worry, I will help you.'], ['It will rain tonight.'], ['What if we sell juice?']] }, [
      ['«Going to»: ya está decidido.', { luz: [0], nota: { 0: 'plan' } }],
      ['«Will»: promesa del momento.', { luz: [1], nota: { 1: 'promesa' } }],
      ['O lo que se calcula que pasará.', { luz: [2], nota: { 2: 'cálculo' } }],
      ['«What if» y «what about» sugieren.', { luz: [3], nota: { 3: 'sugerencia' } }],
      ['Una sugerencia se acepta: «sounds great».', {}],
    ], 'Going to: plan. Will: promesa o cálculo. What if: sugerencia.'),
    xpHaz('hoja', 'Pon al margen qué hace cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['promesa', 'sugerencia', 'plan'], meta: [1, 2, 0], paras: [['What about a pizza?'], ['We are going to paint the room.'], ['I will call you, I promise.']], pista: 'Mira «what about», «going to» y «will».' }, 'Sugerir, planear y prometer.')],
  ['¿De acuerdo?',
    xpMira('hoja', 'Tercera idea: aprende a ver si alguien **acepta** o **prefiere otra cosa**.', { paras: [['So do I.'], ['You\'re right.'], ['I don\'t think so.'], ['I\'d rather stay here.']] }, [
      ['«So do I»: yo también.', { luz: [0], nota: { 0: 'de acuerdo' } }],
      ['«You’re right»: tienes razón.', { luz: [1], nota: { 1: 'de acuerdo' } }],
      ['«I don’t think so»: no lo creo.', { luz: [2], nota: { 2: 'en desacuerdo' } }],
      ['«I’d rather»: prefiero otra cosa.', { luz: [3], nota: { 3: 'otra opción' } }],
      ['«Neither do I» es «yo tampoco»: también está de acuerdo.', {}],
    ], 'So do I y neither do I coinciden; I’d rather prefiere otra cosa.'),
    xpHaz('hoja', '«I don\'t like horror films.» Subraya a quien piensa **igual**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['So do I.'], ['Neither do I.'], ['I\'d rather watch one.']], pista: 'La frase es negativa: yo tampoco.' }, 'A una negación se le responde «neither do I».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«I\'m exhausted. I worked twelve hours.» Subraya la mejor respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['You should get some rest.'], ['Congratulations on your work!'], ['At twelve o\'clock.']], pista: '«Exhausted» es muy cansado: ¿qué le aconsejas?' }, 'A alguien agotado se le aconseja descansar.')],
], 'Sentimiento, plan y acuerdo: con eso se escoge la respuesta.');
;
//#archivo js/explora-icf-en-2-pasos.js
// Preicfes · Inglés, mundo 2 «Conversaciones Cortas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (diálogos A–D con sus trampas).
{
  xpAmplia('icf-en-dialogos-1', {
    conecta: 'icf-en-verbos-1',
    desde: [
      ['Desde cero: cómo se pregunta en inglés',
        xpMira('hoja', 'Antes de todo: en inglés, una pregunta **empieza** con un verbo pequeño que ayuda.', { paras: [['You', 'are', 'happy.'], ['Are', 'you', 'happy?'], ['You', 'like', 'rice.'], ['Do', 'you', 'like', 'rice?']] }, [
          ['En la lección de la rutina viste que se pregunta con «do» y «does».', {}],
          ['Para preguntar, el inglés pone un verbo pequeño adelante.', {}],
          ['Con «are» basta cambiarlo de puesto: «Are you happy?».', { luz: [3, 4], nota: { 1: 'se voltea' } }],
          ['Con otros verbos entra un ayudante nuevo: «do».', { luz: [9], nota: { 3: 'entra do' } }],
          ['A ese verbo pequeño se le llama auxiliar: is, are, do, does, did, can.', {}],
        ], 'Una pregunta de sí o no empieza con un auxiliar: is, are, do, does, did o can.'),
        xpHaz('hoja', 'Subraya la pregunta bien formada.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['You speak English?'], ['Do you speak English?'], ['Speak you English?']], pista: 'Busca la que empieza con un auxiliar antes de «you».' }, '«Do» va primero y luego la persona.')],
    ],
    despues: [
      ['Más difícil: preguntas que engañan',
        xpMira('hoja', 'Un paso más: algunas preguntas **no se traducen** palabra por palabra.', { paras: [['What do you do?', 'I\'m a mechanic.'], ['What are you doing?', 'I\'m cooking.'], ['How often do you swim?', 'Twice a week.']] }, [
          ['Algunas preguntas no se entienden traduciendo cada palabra.', {}],
          ['«What do you do?» pregunta tu trabajo, no lo que haces ahora.', { luz: [0, 1], nota: { 0: 'trabajo' } }],
          ['«What are you doing?» sí es lo que haces en este momento.', { luz: [2, 3], nota: { 1: 'ahora' } }],
          ['«How often» pide cada cuánto: twice a week, dos veces por semana.', { luz: [4, 5], nota: { 2: 'frecuencia' } }],
          ['Lee la pregunta entera, no solo la primera palabra.', {}],
        ], 'What do you do pide el oficio; how often, cada cuánto.'),
        xpHaz('hoja', '«How often do you visit your grandparents?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['In Medellín.'], ['Every Sunday.'], ['They are fine.']], pista: 'Pide cada cuánto: busca una frecuencia.' }, '«Every Sunday» dice cada cuánto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen alguien dice una frase y tú escoges la **respuesta natural** entre cuatro.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['Is this seat free?'], ['Yes, it is free of charge.'], ['Sure, sit down.'], ['I\'m free tomorrow.'], ['It is a seat.']] }, [
        ['Alguien pregunta si el puesto está libre. ¿Qué dirías tú?', { luz: [0] }],
        ['La A repite «free», pero habla de no pagar: no tiene sentido aquí.', { luz: [1], nota: { 1: 'repite' } }],
        ['La C también usa «free» y habla de su tiempo libre.', { luz: [3], nota: { 3: 'repite' } }],
        ['La D repite «seat» y no responde nada.', { luz: [4], nota: { 4: 'repite' } }],
        ['La B no repite y es lo que dirías: siéntate.', { luz: [2], nota: { 2: 'natural' } }],
      ], 'Escoge lo que una persona diría de verdad, no lo que repite palabras.'),
      xpHaz('hoja', '«Can I borrow your pen?» Subraya la respuesta natural.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Yes, I can borrow it.'], ['Here you are.'], ['It\'s a blue pen.'], ['No, I don\'t borrow.']], pista: 'Tres opciones repiten palabras de la pregunta. ¿Qué dices al prestar algo?' }, '«Here you are» se dice al entregar algo.')],
    cierre: 'Auxiliar adelante, el dato que se pide y la respuesta natural, no la que repite.',
  });

  xpAmplia('icf-en-dialogos-2', {
    conecta: 'icf-en-dialogos-1',
    desde: [
      ['Desde cero: ser amable en inglés',
        xpMira('hoja', 'Antes de todo: cuatro palabras de cortesía que se usan **todo el día**.', { paras: [['please', 'por favor'], ['thank you', 'gracias'], ['sorry', 'perdón'], ['excuse me', 'disculpe']] }, [
          ['En la lección anterior viste que una pregunta empieza con un auxiliar.', {}],
          ['Las preguntas amables usan auxiliares suaves: could, would, may.', {}],
          ['«Please» suaviza un pedido, como el «por fa» de la casa.', { luz: [0], nota: { 0: 'pide' } }],
          ['«Thank you» agradece, y se responde «you’re welcome».', { luz: [2], nota: { 1: 'agradece' } }],
          ['«Sorry» pide perdón después; «excuse me» llama la atención antes.', { luz: [4, 6], nota: { 2: 'después', 3: 'antes' } }],
        ], 'Please pide, thank you agradece, sorry perdona y excuse me llama.'),
        xpHaz('hoja', 'Quieres pasar entre dos personas en el bus. Subraya lo que dices **antes**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Thank you.'], ['Excuse me.'], ['You\'re welcome.']], pista: 'Una agradece y otra responde a las gracias. ¿Cuál pide paso?' }, '«Excuse me» pide paso antes de molestar.')],
    ],
    despues: [
      ['Más difícil: quién hace la acción',
        xpMira('hoja', 'Un paso más: la misma puerta, tres preguntas, y en cada una la **hace alguien distinto**.', { paras: [['Could you close the door?'], ['Can I close the door?'], ['Shall I close the door?']] }, [
          ['Las tres hablan de la misma puerta, pero no de la misma persona.', {}],
          ['«Could you» pide que la otra persona lo haga.', { luz: [0], nota: { 0: 'tú lo haces' } }],
          ['«Can I» pide permiso para hacerlo yo.', { luz: [1], nota: { 1: 'yo, con permiso' } }],
          ['«Shall I» ofrece ayuda: ¿quieres que yo la cierre?', { luz: [2], nota: { 2: 'yo, ofrezco' } }],
          ['A una oferta se responde «yes, please» o «no, thanks, I’m fine».', {}],
        ], 'Could you pide un favor; can I pide permiso; shall I ofrece ayuda.'),
        xpHaz('hoja', '«Shall I carry your bag?» Subraya la respuesta que encaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Yes, please. It\'s heavy.'], ['Yes, I shall.'], ['Sorry, I can\'t carry it.']], pista: 'Te ofrecen ayuda a ti: acepta o agradece.' }, 'A una oferta se responde «yes, please» o «no, thanks».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la trampa suele ser una **fórmula de otra situación**.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['I\'m sorry, I broke your glass.'], ['You\'re welcome.'], ['Don\'t worry, it was old.'], ['Yes, it is broken.'], ['I\'d love to.']] }, [
        ['Alguien se disculpa: rompió un vaso tuyo.', { luz: [0] }],
        ['La A responde a unas gracias, no a una disculpa.', { luz: [1], nota: { 1: 'otra fórmula' } }],
        ['La C repite «broke» y no calma a nadie.', { luz: [3], nota: { 3: 'repite' } }],
        ['La D acepta una invitación, y aquí nadie invita.', { luz: [4], nota: { 4: 'otra fórmula' } }],
        ['La B tranquiliza: así se responde una disculpa.', { luz: [2], nota: { 2: 'natural' } }],
      ], 'Nombra la situación y escoge su fórmula; descarta las de otra situación.'),
      xpHaz('hoja', '«Would you like to come to my birthday party?» Subraya la respuesta natural.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Yes, I like birthdays.'], ['You\'re welcome.'], ['I\'d love to. What time?'], ['It\'s my birthday.']], pista: 'Te invitan: acepta o rechaza con amabilidad.' }, '«I’d love to» acepta y pregunta la hora.')],
    cierre: 'Please, could you, can I y shall I: cada situación tiene su fórmula amable.',
  });

  xpAmplia('icf-en-dialogos-3', {
    conecta: 'icf-en-dialogos-2',
    desde: [
      ['Desde cero: palabras para sentir',
        xpMira('hoja', 'Antes de todo: para responder bien hay que **nombrar** lo que el otro siente.', { paras: [['happy', 'feliz'], ['sad', 'triste'], ['tired', 'cansado'], ['worried', 'preocupado'], ['angry', 'bravo']] }, [
          ['En la lección anterior viste que la cortesía tiene fórmulas fijas.', {}],
          ['Para reaccionar bien, primero hay que nombrar lo que el otro siente.', {}],
          ['«Happy» es feliz y «sad», triste: las más fáciles.', { luz: [0, 2] }],
          ['«Tired» es cansado; «worried», preocupado.', { luz: [4, 6] }],
          ['«Angry» es bravo, como cuando alguien está de mal genio.', { luz: [8] }],
          ['Con «I feel» o «I am», la persona te cuenta cómo está.', {}],
        ], 'Happy, sad, tired, worried, angry: nombra la emoción antes de responder.'),
        xpHaz('hoja', '«I didn\'t sleep at all last night.» Subraya cómo se siente.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['happy'], ['tired'], ['angry']], pista: '¿Cómo queda alguien que no durmió nada?' }, 'Sin dormir se queda cansado: tired.')],
    ],
    despues: [
      ['Más difícil: yo también, con el auxiliar justo',
        xpMira('hoja', 'Un paso más: «yo también» **cambia** según el verbo que usó la otra persona.', { paras: [['I\'m hungry.', 'So am I.'], ['I can dance.', 'So can I.'], ['I went to Cali.', 'So did I.'], ['I didn\'t go.', 'Neither did I.']] }, [
          ['«Yo también» cambia según el auxiliar de la frase.', {}],
          ['Con «am», va «so am I».', { luz: [0, 1], nota: { 0: 'am' } }],
          ['Con «can», va «so can I».', { luz: [2, 3], nota: { 1: 'can' } }],
          ['Con un pasado como «went», va «so did I».', { luz: [4, 5], nota: { 2: 'did' } }],
          ['Si la frase niega, «yo tampoco» es «neither did I».', { luz: [6, 7], nota: { 3: 'tampoco' } }],
        ], 'So + el mismo auxiliar + I; si la frase niega, neither.'),
        xpHaz('hoja', '«I\'m from Cartagena.» Subraya «yo también».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['So do I.'], ['So am I.'], ['Neither am I.']], pista: 'La frase usa «am» y no niega.' }, '«I’m» pide «so am I».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la respuesta buena va con la **emoción** de quien habla.', { letras: ['?', 'A', 'B', 'C', 'D'], paras: [['I lost my job yesterday.'], ['Congratulations!'], ['Oh no, I\'m so sorry.'], ['Yes, you lost it.'], ['Sounds great!']] }, [
        ['Una mala noticia: perdió el trabajo.', { luz: [0] }],
        ['«Congratulations» felicita: va con logros, no con pérdidas.', { luz: [1], nota: { 1: 'otra emoción' } }],
        ['La C repite «lost» y suena frío.', { luz: [3], nota: { 3: 'repite' } }],
        ['«Sounds great» acepta un plan, y aquí no hay plan.', { luz: [4], nota: { 4: 'otra fórmula' } }],
        ['La B lamenta la noticia: es lo natural.', { luz: [2], nota: { 2: 'natural' } }],
      ], 'Primero la emoción del otro; luego la fórmula que va con ella.'),
      xpHaz('hoja', '«I won the school chess tournament!» Subraya la respuesta natural.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['I\'m sorry to hear that.'], ['Well done! You must be happy.'], ['Yes, I won it.'], ['Neither did I.']], pista: 'Es una buena noticia: descarta lo que lamenta o repite.' }, 'Un logro se felicita: well done.')],
    cierre: 'Nombra la emoción, mira el auxiliar y responde como lo haría una persona.',
  });
}
;
//#archivo js/explora-icf-en-3.js
// Preicfes · Inglés, mundo 3 «Gramática en Contexto» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-gramatica-1', [
  ['¿Terminó o llega hasta hoy?',
    xpMira('hoja', 'Empecemos por la idea: la **palabra de tiempo** escoge el verbo.', { paras: [['I', 'moved', 'here', 'in 2015.'], ['I', 'have lived', 'here', 'since 2015.'], ['I', 'have lived', 'here', 'for ten years.']] }, [
      ['«In 2015» es una fecha cerrada: pasado simple.', { luz: [1, 3], nota: { 0: 'terminó' } }],
      ['«Since 2015» va desde entonces hasta hoy.', { luz: [5, 7], nota: { 1: 'hasta hoy' } }],
      ['Por eso lleva «have» y participio.', { luz: [5] }],
      ['«For ten years» dice cuánto tiempo.', { luz: [11], nota: { 2: 'cuánto' } }],
      ['Con «yesterday», «ago» o «last»: pasado simple.', {}],
    ], 'Yesterday, ago, in 2015: pasado. Since y for: have + participio.'),
    xpHaz('hoja', '«She ___ three books since January.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['wrote'], ['has written'], ['writes']], pista: '«Since» llega hasta hoy: busca «has».' }, '«Since January» pide «has written».')],
  ['Lo que estaba pasando',
    xpMira('hoja', 'Segunda idea: «was + -ing» es lo que **estaba pasando** cuando algo ocurrió.', { paras: [['I', 'was cooking', 'when', 'the phone', 'rang.'], ['While', 'they', 'were sleeping,', 'it', 'rained.']] }, [
      ['«Was cooking»: la acción larga.', { luz: [1], nota: { 0: 'la larga' } }],
      ['«Rang»: la corta que la interrumpe.', { luz: [4] }],
      ['«When» trae la corta.', { luz: [2, 4] }],
      ['«While» trae la larga.', { luz: [5, 7], nota: { 1: 'while + larga' } }],
      ['Con «they» es «were».', { luz: [6, 7] }],
    ], 'Larga: was o were + -ing. Corta: pasado simple.'),
    xpHaz('hoja', '«We ___ football when it started to rain.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['play'], ['was playing'], ['were playing']], pista: 'Es la acción larga y el sujeto es «we».' }, '«We» va con «were».')],
  ['Mañana',
    xpMira('hoja', 'Tercera idea: hay varias maneras de hablar del **futuro**.', { paras: [['I am seeing the doctor at four.'], ['I am going to study medicine.'], ['I think it will be easy.'], ['If it rains, I will stay.']] }, [
      ['Con hora fijada: «am seeing».', { luz: [0], nota: { 0: 'cita' } }],
      ['Un plan: «going to».', { luz: [1], nota: { 1: 'plan' } }],
      ['Lo que se cree: «will».', { luz: [2], nota: { 2: 'predicción' } }],
      ['Después de «if» va presente; en la otra parte, «will».', { luz: [3], nota: { 3: 'condición' } }],
      ['Nunca «if it will rain».', {}],
    ], 'Cita: am -ing. Plan: going to. Predicción: will. If + presente.'),
    xpHaz('hoja', '«If you ___ the red fruits, the coffee will taste good.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['pick'], ['will pick'], ['picked']], pista: 'Después de «if» no va «will».' }, '«If» con presente y «will» en la otra parte.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Nobody ___ this door for years.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['opened'], ['has opened'], ['have opened']], pista: '«For years» llega hasta hoy y «nobody» va en singular.' }, '«Nobody» va con «has».')],
], 'Mira la palabra de tiempo, la acción larga y la condición.');

xpLec('icf-en-gramatica-2', [
  ['In, on, at',
    xpMira('hoja', 'Empecemos por la idea: de lo más **grande** a lo más **pequeño**: in, on, at.', { paras: [['in', 'July', 'in the garage'], ['on', 'Monday', 'on the table'], ['at', 'six o\'clock', 'at the door']] }, [
      ['«In»: un mes, un año, un lugar cerrado.', { luz: [0, 1, 2], nota: { 0: 'grande' } }],
      ['«On»: un día o una superficie.', { luz: [3, 4, 5], nota: { 1: 'mediano' } }],
      ['«At»: una hora o un punto.', { luz: [6, 7, 8], nota: { 2: 'pequeño' } }],
      ['«From… to» va de un punto a otro.', {}],
      ['«During» con un evento; «for» con una duración.', {}],
    ], 'In: mes o adentro. On: día o encima. At: hora o punto.'),
    xpHaz('hoja', 'Pon al margen la palabra que falta.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['on', 'at', 'in'], meta: [2, 1, 0], paras: [['___ December'], ['___ half past nine'], ['___ Saturday']], pista: 'Alguna no va ahí: mes, hora o día.' }, 'Mes con in, hora con at y día con on.')],
  ['¿Se puede contar?',
    xpMira('hoja', 'Segunda idea: **many** y **a few** cuentan; **much** y **a little**, no.', { paras: [['three apples', 'many apples', 'a few apples'], ['some water', 'much water', 'a little water']] }, [
      ['Se puede decir tres manzanas: se cuentan.', { luz: [0] }],
      ['Muchas: «many». Unas pocas: «a few».', { luz: [1, 2], nota: { 0: 'se cuentan' } }],
      ['No se dice «three waters» al medir agua.', { luz: [3] }],
      ['Mucha: «much». Un poco: «a little».', { luz: [4, 5], nota: { 1: 'no se cuenta' } }],
      ['Money, time, space y work tampoco se cuentan.', {}],
    ], 'Cuenta: many, a few. No se cuenta: much, a little.'),
    xpHaz('hoja', '«There isn\'t ___ milk, but there are ___ eggs.» Subraya las **dos**, en la pareja correcta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['many / a little'], ['much / a few'], ['a few / much']], pista: 'La leche no se cuenta; los huevos, sí.' }, 'Leche con much y huevos con a few.')],
  ['Unir ideas',
    xpMira('hoja', 'Tercera idea: la palabra que une dice **cómo** se relacionan.', { paras: [['It rained,', 'so', 'we stayed.'], ['We stayed', 'because', 'it rained.'], ['Although', 'it rained,', 'we went.'], ['It rained,', 'but', 'we went.']] }, [
      ['«So» trae el resultado.', { luz: [1], nota: { 0: 'resultado' } }],
      ['«Because» trae la causa.', { luz: [4], nota: { 1: 'causa' } }],
      ['«Although»: pasó lo que no se esperaba.', { luz: [6], nota: { 2: 'a pesar de' } }],
      ['Y «but» contrasta las dos ideas.', { luz: [10], nota: { 3: 'contraste' } }],
      ['Al revés cambia todo: «so» no es «because».', { luz: [1, 4] }],
    ], 'So: resultado. Because: causa. Although y but: contraste.'),
    xpHaz('hoja', '«___ he was tired, he finished the race.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Although'], ['Because'], ['So']], pista: 'Estaba cansado y aun así terminó.' }, 'No se esperaba que terminara.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«I looked in the room, but there wasn\'t ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['nobody'], ['somebody'], ['anybody']], pista: '«Wasn\'t» ya niega: no se niega dos veces.' }, 'En negación va «anybody».')],
], 'Lugar y tiempo, lo que se cuenta y lo que une.');

xpLec('icf-en-gramatica-3', [
  ['Más que',
    xpMira('hoja', 'Empecemos por la idea: las palabras **cortas** llevan -er; las **largas**, more.', { paras: [['cold', 'colder than'], ['big', 'bigger than'], ['happy', 'happier than'], ['expensive', 'more expensive than']] }, [
      ['Corta: se agrega -er y «than».', { luz: [0, 1] }],
      ['A veces se dobla la última letra.', { luz: [2, 3] }],
      ['Si termina en -y, cambia a -ier.', { luz: [4, 5] }],
      ['Si es larga, va «more» adelante.', { luz: [6, 7], nota: { 3: 'larga' } }],
      ['Nunca las dos: «more colder» no existe.', {}],
    ], 'Corta: -er than. Larga: more… than. Nunca las dos juntas.'),
    xpHaz('hoja', '«This bag is ___ than mine.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['more heavy'], ['heavier'], ['heaviest']], pista: 'Termina en -y y compara dos.' }, '«Heavy» pasa a «heavier».')],
  ['Igual o menos',
    xpMira('hoja', 'Segunda idea: «as… as» es **tan como**; con «not», es **menos**.', { paras: [['Leo is as tall as Ana.'], ['Leo is not as tall as Ana.'], ['Leo is shorter than Ana.']] }, [
      ['Tan alto como: iguales.', { luz: [0], nota: { 0: 'iguales' } }],
      ['No tan alto como: es menos.', { luz: [1], nota: { 1: 'menos' } }],
      ['Dice lo mismo que esta.', { luz: [1, 2], nota: { 2: 'lo mismo' } }],
      ['«Less… than» también: less tired than.', {}],
      ['Entre «as» y «as» no va -er.', { luz: [0] }],
    ], 'As… as: igual. Not as… as: menos.'),
    xpHaz('hoja', '«The train isn\'t as fast as the plane.» Subraya lo que dice **lo mismo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['The train is faster.'], ['They are equally fast.'], ['The plane is faster.']], pista: '¿Cuál de los dos es menos rápido?' }, 'El tren es menos rápido: el avión es más.')],
  ['El más de todos',
    xpMira('hoja', 'Tercera idea: para el **primero de todos** va «the» con -est o most.', { paras: [['the coldest month'], ['the most expensive house'], ['the best friend'], ['the worst day']] }, [
      ['Corta: «the» y -est.', { luz: [0], nota: { 0: 'el más frío' } }],
      ['Si es larga, va «the most».', { luz: [1], nota: { 1: 'la más cara' } }],
      ['«Good» cambia: better, the best.', { luz: [2], nota: { 2: 'el mejor' } }],
      ['«Bad» también: worse, the worst.', { luz: [3], nota: { 3: 'el peor' } }],
      ['Pista: «in the world», «of all», «of my life».', {}],
    ], 'The + -est o the most. Good: best. Bad: worst.'),
    xpHaz('hoja', '«It was ___ film of the year.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['the best'], ['better'], ['the more good']], pista: '«Of the year» escoge entre todas.' }, 'Entre todas: «the best».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Ana is taller than Leo. Leo is as tall as Sam.» Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sam is the tallest.'], ['Ana is taller than Sam.'], ['Leo is taller than Sam.']], pista: 'Leo y Sam son iguales. ¿Y Ana?' }, 'Si Leo y Sam son iguales, Ana es más alta que los dos.')],
], 'Dos se comparan con than, iguales con as… as y el primero con the.');
;
//#archivo js/explora-icf-en-3-pasos.js
// Preicfes · Inglés, mundo 3 «Gramática en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (un texto con huecos, A–D).
{
  xpAmplia('icf-en-gramatica-1', {
    conecta: 'icf-en-avisos-2',
    desde: [
      ['Desde cero: el verbo cambia con el tiempo',
        xpMira('hoja', 'Antes de todo: en inglés el **mismo verbo** cambia un poquito según el día del que hablas.', { paras: [['Today', 'I walk', 'to school.'], ['Yesterday', 'I walked', 'to school.'], ['Tomorrow', 'I will walk', 'to school.']] }, [
          ['En el mundo de los verbos viste «-ed» y «went»: así se cuenta el pasado.', {}],
          ['Aquí se arma la idea completa: el verbo cambia según el día.', {}],
          ['Hoy: «walk», el verbo tal cual.', { luz: [0, 1], nota: { 0: 'presente' } }],
          ['Ayer: se le pega «-ed» y queda «walked».', { luz: [3, 4], nota: { 1: 'pasado' } }],
          ['Mañana: «will» adelante y el verbo tal cual.', { luz: [6, 7], nota: { 2: 'futuro' } }],
          ['Algunos verbos son irregulares: go se vuelve went; buy, bought.', {}],
        ], 'Presente tal cual, pasado con -ed o irregular, futuro con will.'),
        xpHaz('hoja', '«Last Saturday we ___ to the river.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['go'], ['went'], ['will go']], pista: '«Last Saturday» ya pasó, y «go» es irregular.' }, '«Went» es el pasado de go.')],
    ],
    despues: [
      ['Más difícil: became o become, still o already',
        xpMira('hoja', 'Un paso más: formas **casi iguales** que se ponen juntas para confundir.', { paras: [['She became a doctor in May.'], ['She has become a doctor.'], ['He is still sleeping.'], ['He has already left.']] }, [
          ['Formas casi iguales: por eso aparecen juntas en las opciones.', {}],
          ['«Became» es pasado, con un momento cerrado como «in May».', { luz: [0], nota: { 0: 'pasado' } }],
          ['Con «has» va «become», la tercera forma, que no cambia.', { luz: [1], nota: { 1: 'has + become' } }],
          ['«Still» es todavía: la acción sigue pasando.', { luz: [2], nota: { 2: 'todavía' } }],
          ['«Already» es ya: pasó antes de lo que se esperaba.', { luz: [3], nota: { 3: 'ya' } }],
        ], 'Became con fecha; has become con has. Still: todavía. Already: ya.'),
        xpHaz('hoja', '«It\'s noon and my brother is ___ in bed.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['already'], ['still'], ['became']], pista: 'A mediodía sigue en la cama: ¿ya o todavía?' }, '«Still» dice que sigue en la cama.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen hay un **texto con huecos** y cuatro formas del mismo verbo.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['My grandfather ___ a farmer when he was twenty.'], ['become'], ['became'], ['has become'], ['becoming']] }, [
        ['Un hueco y cuatro formas del verbo «become», volverse.', { luz: [0] }],
        ['«When he was twenty» es un momento cerrado del pasado.', { luz: [0] }],
        ['«Become» y «becoming» no están en pasado.', { luz: [1, 4], nota: { 1: 'no', 4: 'no' } }],
        ['«Has become» llega hasta hoy: no va con «when he was».', { luz: [3], nota: { 3: 'trampa' } }],
        ['«Became» es el pasado simple: esa completa.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Busca la palabra de tiempo y escoge la forma que va con ella.'),
      xpHaz('hoja', '«I ___ my homework. Can I watch TV now?» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['still do'], ['have already done'], ['will do yesterday'], ['am doing last week']], pista: 'Ya terminó: por eso pide ver televisión. Mira «already».' }, '«Have already done»: ya la terminó.')],
    cierre: 'Mira la palabra de tiempo, la forma del verbo y cuidado con became, still y already.',
  });

  xpAmplia('icf-en-gramatica-2', {
    conecta: 'icf-en-gramatica-1',
    desde: [
      ['Desde cero: las palabras pequeñas de lugar',
        xpMira('hoja', 'Antes de todo: unas **palabras pequeñas** dicen dónde está algo.', { paras: [['in', 'dentro'], ['on', 'encima'], ['under', 'debajo'], ['next to', 'al lado']] }, [
          ['En la lección anterior viste que la palabra de tiempo escoge el verbo.', {}],
          ['Ahora, palabras pequeñas que dicen dónde está algo.', {}],
          ['«In» es dentro: el celular está in the bag.', { luz: [0], nota: { 0: 'dentro' } }],
          ['«On» es encima: el libro está on the table.', { luz: [2], nota: { 1: 'encima' } }],
          ['«Under» es debajo y «next to», al lado.', { luz: [4, 6] }],
          ['Se llaman preposiciones y casi nunca se traducen palabra por palabra.', {}],
        ], 'In dentro, on encima, under debajo, next to al lado.'),
        xpHaz('hoja', '«My phone is ___ my bag. I have to open it to get it.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['on'], ['in'], ['next to']], pista: 'Para sacarlo tiene que abrir el bolso.' }, 'Si hay que abrirlo, está dentro: in.')],
    ],
    despues: [
      ['Más difícil: few o little, who, where o which',
        xpMira('hoja', 'Un paso más: parejas que el examen pone juntas para **confundir**.', { paras: [['few', 'friends'], ['little', 'money'], ['the man', 'who', 'cooks'], ['the town', 'where', 'I live'], ['the bike', 'which', 'I bought']] }, [
          ['«Few» va con lo que se cuenta: pocos amigos.', { luz: [0, 1], nota: { 0: 'se cuenta' } }],
          ['«Little» va con lo que no se cuenta: poca plata.', { luz: [2, 3], nota: { 1: 'no se cuenta' } }],
          ['Para unir ideas, «who» se usa con personas.', { luz: [5], nota: { 2: 'persona' } }],
          ['«Where» se usa con lugares.', { luz: [8], nota: { 3: 'lugar' } }],
          ['Y «which» se usa con cosas.', { luz: [11], nota: { 4: 'cosa' } }],
        ], 'Few cuenta y little no. Who persona, where lugar, which cosa.'),
        xpHaz('hoja', '«This is the café ___ we met.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['who'], ['where'], ['which']], pista: 'El café es un lugar donde pasó algo.' }, 'Un lugar donde pasó algo: where.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen el hueco se decide con **toda la oración**: gramática y sentido.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['There were ___ people at the concert, so we got good seats.'], ['few'], ['little'], ['much'], ['a lot of']] }, [
        ['El texto tiene un hueco; la pista está en el resto de la oración.', { luz: [0] }],
        ['«People» se cuenta: «little» y «much» quedan fuera.', { luz: [2, 3], nota: { 2: 'no cuenta', 3: 'no cuenta' } }],
        ['«A lot of» encaja en gramática, pero con mucha gente no hay buenos puestos.', { luz: [4], nota: { 4: 'sin sentido' } }],
        ['«Few»: poca gente, por eso hubo buenos puestos.', { luz: [1], nota: { 1: 'sirve' } }],
        ['Revisa dos cosas: la gramática y el sentido de toda la oración.', {}],
      ], 'Gramática y sentido: la opción correcta cumple las dos.'),
      xpHaz('hoja', '«My aunt, ___ lives in Pasto, sends us coffee every month.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['where'], ['which'], ['who'], ['when']], pista: '¿El hueco habla de una persona, de un lugar o de una cosa?' }, '«My aunt» es una persona: who.')],
    cierre: 'Preposiciones de lugar y tiempo, few o little, who, where o which y el conector justo.',
  });

  xpAmplia('icf-en-gramatica-3', {
    conecta: 'icf-en-gramatica-2',
    desde: [
      ['Desde cero: palabras que describen',
        xpMira('hoja', 'Antes de comparar hace falta un **adjetivo**: la palabra que dice cómo es algo.', { paras: [['a', 'big', 'house'], ['a', 'fast', 'car'], ['an', 'old', 'man']] }, [
          ['En la lección anterior viste palabras pequeñas como in, few y who.', {}],
          ['Para comparar hace falta primero un adjetivo: dice cómo es algo.', {}],
          ['«Big» es grande y va antes de la cosa: a big house.', { luz: [1] }],
          ['Al revés del español: no se dice «a house big».', { luz: [0, 1, 2] }],
          ['«Fast» es rápido y «old» es viejo.', { luz: [4, 7] }],
          ['Los adjetivos no cambian en plural: two big houses.', {}],
        ], 'El adjetivo dice cómo es algo y va antes de la cosa, sin plural.'),
        xpHaz('hoja', 'Subraya la frase bien escrita.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['a dog black'], ['a black dog'], ['a blacks dogs']], pista: 'El adjetivo va antes y no lleva s.' }, '«Black» va antes de «dog»: a black dog.')],
    ],
    despues: [
      ['Más difícil: el doble y la mitad',
        xpMira('hoja', 'Un paso más: comparaciones con **números** que se dicen de varias maneras.', { paras: [['Juice A: 2 000 pesos'], ['Juice B: 4 000 pesos'], ['B is twice as expensive as A.'], ['A is cheaper than B.'], ['A is half the price of B.']] }, [
          ['Dos jugos: A cuesta 2 000 pesos y B cuesta 4 000.', { luz: [0, 1] }],
          ['«Twice as expensive as»: B cuesta el doble.', { luz: [2], nota: { 2: 'el doble' } }],
          ['«Cheaper than» dice lo mismo, mirado desde el otro jugo.', { luz: [3], nota: { 3: 'más barato' } }],
          ['«Half the price»: A cuesta la mitad.', { luz: [4], nota: { 4: 'la mitad' } }],
          ['Tres frases distintas y una comparación: mira quién es el sujeto.', {}],
        ], 'Twice as… as: el doble. Half: la mitad. Cambiar el sujeto voltea la palabra.'),
        xpHaz('hoja', 'Sara tiene 16 años y Tomás, 8. Subraya la que es **cierta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tomás is older than Sara.'], ['Sara is twice as old as Tomás.'], ['Sara is as old as Tomás.']], pista: '16 es el doble de 8.' }, 'Sara tiene el doble de años que Tomás.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen aparecen **cuatro formas** del mismo adjetivo y un solo hueco.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Bogotá is ___ than Cartagena in December.'], ['cold'], ['colder'], ['more cold'], ['the coldest']] }, [
        ['Un hueco y cuatro formas del mismo adjetivo: típico de esta parte.', { luz: [0] }],
        ['«Than» avisa que se comparan dos ciudades.', { luz: [0] }],
        ['«Cold» sola no compara nada.', { luz: [1], nota: { 1: 'no compara' } }],
        ['«More cold» mezcla dos reglas, y «cold» es corta.', { luz: [3], nota: { 3: 'trampa' } }],
        ['«The coldest» es para el primero de todos, no para dos.', { luz: [4], nota: { 4: 'de todos' } }],
        ['«Colder than» es la que completa.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Than pide -er o more; the pide -est o most; nunca las dos.'),
      xpHaz('hoja', '«Of all my friends, Juan is ___ person.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['the funniest'], ['funnier'], ['more funny'], ['the most funniest']], pista: '«Of all» escoge entre todos, y «funny» termina en -y.' }, 'Entre todos: the funniest.')],
    cierre: 'Adjetivo antes de la cosa; -er o more con than; the -est o the most entre todos.',
  });
}
;
//#archivo js/explora-icf-en-4.js
// Preicfes · Inglés, mundo 4 «Textos Cortos» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-corto-1', [
  ['¿Quién le escribe a quién?',
    xpMira('hoja', 'Empecemos por la idea: mira el **saludo** y la **firma** antes de leer.', { paras: [['Dear Ms Gil,', 'thank you for the books.', 'Regards, Omar'], ['Hi Tina!', 'See you at six.', 'Love, Dad']] }, [
      ['«Dear Ms Gil»: se le escribe a ella, con respeto.', { luz: [0], nota: { 0: 'formal' } }],
      ['«Regards, Omar»: escribe Omar.', { luz: [2] }],
      ['«Hi Tina!» y «Love, Dad» son de familia.', { luz: [3, 5], nota: { 1: 'informal' } }],
      ['El del saludo recibe; el de la firma escribe.', { luz: [0, 2] }],
      ['Con eso ya sabes quién es «I» y quién es «you».', {}],
    ], 'Saludo: quien recibe. Firma: quien escribe.'),
    xpHaz('hoja', '«Dear Coach, I can\'t come tomorrow. Regards, Nina.» Subraya quién **no puede ir**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The coach'], ['Nina'], ['Both']], pista: 'Quien firma es «I».' }, '«I» es Nina, que firma.')],
  ['¿Para qué?',
    xpMira('hoja', 'Segunda idea: un mensaje corto siempre **quiere algo**.', { paras: [['Could you bring a chair?'], ['The shop is closed today.'], ['Would you like to come?'], ['Thanks for the cake!']] }, [
      ['«Could you…?» pide un favor.', { luz: [0], nota: { 0: 'pide' } }],
      ['Decir que está cerrado es avisar.', { luz: [1], nota: { 1: 'avisa' } }],
      ['«Would you like…?» invita a alguien.', { luz: [2], nota: { 2: 'invita' } }],
      ['«Thanks for» agradece algo que ya pasó.', { luz: [3], nota: { 3: 'agradece' } }],
      ['Con el propósito claro, lo demás son detalles.', {}],
    ], 'Pide, avisa, invita o agradece.'),
    xpHaz('hoja', 'Pon al margen el propósito.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['invita', 'avisa', 'pide'], meta: [2, 0, 1], paras: [['Can you feed the cat, please?'], ['Would you like to have dinner with us?'], ['The meeting is now at four.']], pista: 'Alguna no va ahí: busca «can you», «would you like» y un dato nuevo.' }, 'Pide, invita y avisa.')],
  ['Los datos y lo que se entiende',
    xpMira('hoja', 'Tercera idea: subraya **qué hacer y cuándo**, y une dos datos.', { paras: [['Grandma doesn\'t eat sugar.'], ['Please buy her cake', 'at the new bakery,', 'not at Luigi\'s.']] }, [
      ['Qué hay que comprar: un pastel.', { luz: [1] }],
      ['Dónde: en la panadería nueva.', { luz: [2], nota: { 1: 'dónde' } }],
      ['Y dónde no: «not at Luigi\'s».', { luz: [3] }],
      ['Une los datos: ella no come azúcar.', { luz: [0, 2] }],
      ['Se entiende que la nueva vende pastel sin azúcar.', {}],
    ], 'Qué, dónde, cuándo; y une dos datos para entender más.'),
    xpHaz('hoja', '«Wear your boots. It rained all night and we are walking to the farm.» Subraya lo que se entiende.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['The road is muddy.'], ['The farm is closed.'], ['They are going by car.']], pista: 'Une la lluvia, las botas y que van a pie.' }, 'Llovió, van a pie y piden botas: hay barro.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Hi Leo, the film starts at 7, not 8. Don\'t eat before: we are having pizza after. Ana». Subraya lo que Leo **debe hacer**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Eat at home'], ['Arrive at eight'], ['Arrive before seven']], pista: 'Cambió la hora y hay comida después.' }, 'La película empieza a las siete y comerán después.')],
], 'Quién, para qué, qué hacer y cuándo.');

xpLec('icf-en-corto-2', [
  ['La idea de todo el texto',
    xpMira('hoja', 'Empecemos por la idea: la **idea principal** sirve para todo el texto.', { letras: ['1', '2', '3'], paras: [['Rosa makes toys from old bottles.'], ['Children bring her the bottles on Fridays.'], ['Last year she made 300 toys.']] }, [
      ['El primer renglón presenta a Rosa y sus juguetes.', { luz: [0] }],
      ['El segundo dice de dónde salen las botellas.', { luz: [1], nota: { 1: 'detalle' } }],
      ['El tercero dice cuántos hizo.', { luz: [2], nota: { 2: 'detalle' } }],
      ['Lo común: una mujer convierte botellas en juguetes.', { luz: [0], nota: { 0: 'idea' } }],
      ['«300 toys» es cierto, pero no es la idea.', { luz: [2] }],
    ], 'La idea principal cubre todo; un detalle, solo una parte.'),
    xpHaz('hoja', '«The old cinema is a school now. Students paint where the seats were. The screen is a map.» Subraya la idea principal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The screen is a map.'], ['A cinema became a school.'], ['Students like painting.']], pista: 'Debe servir para las tres oraciones.' }, 'Todo el texto habla de un cine que hoy es escuela.')],
  ['Correct, wrong, doesn\'t say',
    xpMira('hoja', 'Segunda idea: **wrong** es que el texto dice lo contrario; **doesn\'t say**, que no lo menciona.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Tom has a small boat. He fishes every morning.'], ['Tom fishes every day.'], ['Tom\'s boat is big.'], ['Tom has a brother.']] }, [
      ['«Every morning» es todos los días: correcto.', { luz: [0, 1], nota: { 1: 'correct' } }],
      ['Dice «small» y aquí «big»: lo contrario.', { luz: [0, 2], nota: { 2: 'wrong' } }],
      ['Del hermano no dice nada.', { luz: [3], nota: { 3: 'doesn\'t say' } }],
      ['Aunque pueda ser verdad, no está en el texto.', { luz: [3] }],
      ['Señala la oración; si no puedes, no lo dice.', {}],
    ], 'Correct: está. Wrong: dice lo contrario. Doesn\'t say: no está.'),
    xpHaz('hoja', 'Texto: «Lia works at night and sleeps in the morning. She has two cats». Pon al margen.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['doesn\'t say', 'correct', 'wrong'], meta: [2, 0, 1], paras: [['Lia works in the morning.'], ['Lia is a nurse.'], ['Lia has pets.']], pista: 'Alguna no va ahí: busca la oración que lo dice o lo niega.' }, 'De día duerme, no dice el oficio y los gatos son mascotas.')],
  ['La palabra por el contexto',
    xpMira('hoja', 'Tercera idea: si no conoces una palabra, **mira lo que la rodea**.', { paras: [['The bag was so heavy', 'that two men', 'could not lift it.'], ['She was exhausted:', 'she slept for ten hours.']] }, [
      ['¿«Heavy»? Dos hombres no pudieron con la bolsa.', { luz: [0, 1] }],
      ['Entonces «heavy» es pesada.', { luz: [0], nota: { 0: 'pesada' } }],
      ['¿«Exhausted»? Durmió diez horas.', { luz: [3, 4] }],
      ['Entonces es muy cansada.', { luz: [3], nota: { 1: 'muy cansada' } }],
      ['Cambia la palabra por la tuya y mira si suena.', {}],
    ], 'Lee antes y después: el contexto la explica.'),
    xpHaz('hoja', '«The soup was tasteless, so he added salt and lemon.» Subraya lo que significa «tasteless».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['sin sabor'], ['muy caliente'], ['deliciosa']], pista: '¿Por qué alguien agrega sal y limón?' }, 'Le agrega sal y limón porque no sabe a nada.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«They thought few people would come, so they brought ten chairs. People sat on the floor.» Subraya lo que se entiende.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Nobody came.'], ['More than ten people came.'], ['The chairs were broken.']], pista: '¿Por qué se sentarían en el piso?' }, 'Faltaron sillas: llegaron más de diez.')],
], 'La idea de todo, lo que se puede señalar y la palabra por su contexto.');
;
//#archivo js/explora-icf-en-4-pasos.js
// Preicfes · Inglés, mundo 4 «Textos Cortos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza desde
// cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (lectura literal, A–D). Nota dibujada con XLAB.
{
  const X = XLAB;
  // Una nota pegada sobre la mesa; v.s, v.m y v.f ponen los rótulos del saludo, el mensaje y la firma.
  const nota = v => X.foto(X.aviso(70, 26, 170, 124, ['Hi Carla,', 'I\'m at the bank.', 'Back in ten minutes.', 'Pedro'], 'papel') +
    (v.s ? X.rot(292, 54, 'saludo', 'oscuro') : '') + (v.m ? X.rot(292, 92, 'mensaje', 'oscuro') : '') + (v.f ? X.rot(292, 128, 'firma', 'oscuro') : ''), 200, 'mesa');

  xpAmplia('icf-en-corto-1', {
    conecta: 'icf-en-dialogos-2',
    desde: [
      ['Desde cero: qué es un mensaje corto',
        xpMira('dibujo', 'Antes de todo: un **mensaje corto** es una nota, un chat o un correo de pocas líneas.', { dib: nota, v: {}, alto: 200 }, [
          ['En la lección de cortesía viste que «could you» pide un favor.', {}],
          ['Un mensaje corto es una nota, un chat o un correo de pocas líneas.', {}],
          ['Arriba va el saludo: a quién se le escribe.', { s: 1 }],
          ['En el medio, el mensaje: qué pasa o qué se pide.', { s: 1, m: 1 }],
          ['Abajo va la firma: quién escribe.', { s: 1, m: 1, f: 1 }],
          ['Pedro avisa que vuelve pronto: esta vez no pide nada.', { s: 1, m: 1, f: 1 }],
        ], 'Saludo, mensaje y firma: tres partes que se leen en segundos.'),
        xpHaz('hoja', 'En esa nota, subraya **quién** vuelve en diez minutos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Carla'], ['Pedro'], ['The bank']], pista: 'Mira quién habla en primera persona, con «I».' }, '«I» es quien firma: Pedro.')],
    ],
    despues: [
      ['Más difícil: el dato que cambia',
        xpMira('hoja', 'Un paso más: muchos mensajes **corrigen** algo. Hay un dato viejo y uno nuevo.', { paras: [['The meeting is on Tuesday,', 'not Monday.'], ['Bring juice', 'instead of soda.'], ['Room 5 is closed;', 'we\'ll use Room 8.']] }, [
          ['Muchos mensajes corrigen algo: hay un dato viejo y uno nuevo.', {}],
          ['«Not Monday» tacha el dato viejo: la reunión es el martes.', { luz: [0], tacha: [1], nota: { 0: 'martes' } }],
          ['«Instead of» es en vez de: jugo, no gaseosa.', { luz: [2], tacha: [3], nota: { 1: 'jugo' } }],
          ['Un salón cerrado y otro que lo reemplaza: el 8.', { luz: [5], tacha: [4], nota: { 2: 'salón 8' } }],
          ['La pregunta casi siempre busca el dato nuevo.', {}],
        ], 'Not, instead of y closed marcan el dato viejo: responde con el nuevo.'),
        xpHaz('hoja', '«Dinner is at Grandma\'s, not at our house. Come at 7 instead of 6.» Subraya lo que es **cierto**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Dinner is at home at 6.'], ['Dinner is at Grandma\'s at 7.'], ['Dinner is at Grandma\'s at 6.']], pista: 'Quédate con el dato nuevo en los dos casos.' }, 'Donde la abuela y a las siete: los datos nuevos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen lees un mensaje corto y escoges la frase que **coincide** con él.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Hi Sam, the pool is closed today. Let\'s play tennis at 4. Bring your racket. Kim'], ['Kim wants to swim today.'], ['Kim invites Sam to play tennis.'], ['Sam must buy a racket.'], ['The tennis court is closed.']] }, [
        ['Pregunta: ¿para qué escribe Kim? La respuesta está en el texto.', { luz: [0] }],
        ['La A dice nadar, pero la piscina está cerrada: al revés.', { luz: [1], nota: { 1: 'al revés' } }],
        ['La C cambia «bring» por «buy»: traer no es comprar.', { luz: [3], nota: { 3: 'cambia' } }],
        ['La D pone «closed» en otro lugar: lo cerrado es la piscina.', { luz: [4], nota: { 4: 'cambia' } }],
        ['La B: invita a jugar tenis a las cuatro.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Compara cada opción con el texto: una palabra cambiada la vuelve falsa.'),
      xpHaz('hoja', '«Mum, I\'m at Lina\'s to study. Her dad will drive me home at 9. Don\'t wait for dinner. Eva» Subraya lo cierto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Eva will eat at home.'], ['Lina\'s dad will take Eva home.'], ['Eva will walk home at 9.'], ['Mum must pick Eva up.']], pista: 'Busca quién maneja y si Eva come en casa.' }, 'El papá de Lina la lleva a las nueve.')],
    cierre: 'Quién escribe, para qué, el dato nuevo y cada opción comparada con el texto.',
  });

  xpAmplia('icf-en-corto-2', {
    conecta: 'icf-en-corto-1',
    desde: [
      ['Desde cero: tema, idea y detalle',
        xpMira('hoja', 'Antes de todo: tres palabras para hablar de un texto: **tema**, **detalle** e **idea principal**.', { paras: [['My street has a new garden.'], ['Neighbours planted tomatoes.'], ['Kids water them after school.']] }, [
          ['En la lección anterior viste que un mensaje corto quiere algo.', {}],
          ['Un texto tiene un tema: de qué habla, en dos o tres palabras.', {}],
          ['Aquí el tema es un jardín nuevo en la calle.', { luz: [0], nota: { 0: 'tema' } }],
          ['Las demás oraciones dan detalles: quién siembra y quién riega.', { luz: [1, 2], nota: { 1: 'detalle', 2: 'detalle' } }],
          ['La idea principal junta todo: los vecinos cuidan un jardín nuevo.', { luz: [0, 1, 2] }],
        ], 'Tema: de qué habla. Detalle: un dato. Idea principal: todo junto.'),
        xpHaz('hoja', 'En ese texto, subraya un **detalle**, no la idea principal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['The neighbours look after a new garden.'], ['Kids water the plants after school.'], ['The street has a garden now.']], pista: 'Un detalle es un solo dato: quién, cuándo o cuánto.' }, 'Regar después del colegio es solo un dato.')],
    ],
    despues: [
      ['Más difícil: lo cierto que el texto no dice',
        xpMira('hoja', 'Un paso más: una opción puede ser **verdad en la vida** y no estar en el texto.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Coffee grows well in the mountains of Caldas.'], ['Colombia sells coffee to other countries.'], ['Caldas has mountains.'], ['Coffee only grows in Caldas.']] }, [
          ['Trampa frecuente: una opción cierta en la vida, pero ausente del texto.', { luz: [0] }],
          ['La a es verdad, pero aquí nadie habla de vender afuera.', { luz: [1], nota: { 1: 'doesn\'t say' } }],
          ['La b sale de «the mountains of Caldas».', { luz: [2], nota: { 2: 'correct' } }],
          ['La c exagera: «grows well» no es «solo crece ahí».', { luz: [3], nota: { 3: 'exagera' } }],
          ['Responde con el texto en la mano, no con lo que sabes.', {}],
        ], 'Si no lo puedes señalar en el texto, no lo dice, aunque sea cierto.'),
        xpHaz('hoja', 'Texto: «Owls hunt at night and sleep during the day.» Subraya lo que el texto **sí** dice.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Owls are birds.'], ['Owls are awake at night.'], ['Owls eat mice.']], pista: 'Dos son ciertas en la vida, pero el texto no las menciona.' }, '«Hunt at night» dice que de noche están despiertos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **de qué trata** el texto: una sola opción lo cubre entero.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Diana teaches dance in her garage. At first, two girls came. Now forty children learn salsa there every week.'], ['Forty children.'], ['A garage that Diana built.'], ['A dance class that grew.'], ['Salsa music in Colombia.']] }, [
        ['Pregunta: ¿de qué trata el texto? Una opción cubre todo.', { luz: [0] }],
        ['La A es un número cierto, pero es solo un detalle.', { luz: [1], nota: { 1: 'detalle' } }],
        ['La B inventa: el texto no dice que ella construyó el garaje.', { luz: [2], nota: { 2: 'no lo dice' } }],
        ['La D es demasiado amplia: habla de todo un país.', { luz: [4], nota: { 4: 'muy amplia' } }],
        ['La C junta el inicio y el ahora: una clase que creció.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'La idea principal no es un detalle, no inventa y no es más amplia que el texto.'),
      xpHaz('hoja', '«Mateo found an old bike in the street. He fixed it and gave it to his neighbour.» ¿De qué trata? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Old bikes in the city.'], ['A boy who repairs a bike and gives it away.'], ['Mateo\'s neighbour.'], ['How to fix a bike.']], pista: 'Busca la que cubre todo el texto: ni más amplia ni solo un detalle.' }, 'La B junta encontrar, arreglar y regalar.')],
    cierre: 'La idea cubre todo, el detalle es una parte y lo que no se señala, el texto no lo dice.',
  });
}
;
//#archivo js/explora-icf-en-5.js
// Preicfes · Inglés, mundo 5 «Textos Largos» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-largo-1', [
  ['Primero, de qué trata',
    xpMira('hoja', 'Empecemos por la idea: no leas todo de una vez; mira **título y primeras oraciones**.', { letras: ['título', '1', '2', '3'], paras: [['The doctor who travels by canoe'], ['Dr Mena visits twelve villages.'], ['Her canoe is also a small hospital.'], ['Last year she built a radio.']] }, [
      ['El título: una doctora que viaja en canoa.', { luz: [0] }],
      ['Párrafo 1: adónde va.', { luz: [1], nota: { 1: 'where' } }],
      ['Párrafo 2: con qué trabaja.', { luz: [2], nota: { 2: 'what with' } }],
      ['Párrafo 3: qué hizo después.', { luz: [3], nota: { 3: 'what next' } }],
      ['Ya tienes un mapa: sabes dónde buscar.', {}],
    ], 'Título y primeras oraciones: un mapa del texto.'),
    xpHaz('hoja', '«How does she talk to the villages?». Subraya dónde buscarías.', { modo: 'toca', letras: ['1', '2', '3'], meta: [2], paras: [['Dr Mena visits twelve villages.'], ['Her canoe is also a small hospital.'], ['Last year she built a radio.']], pista: '¿Cuál habla de un aparato para comunicarse?' }, 'La radio sirve para hablar con las veredas.')],
  ['La misma idea, otras palabras',
    xpMira('hoja', 'Segunda idea: la pregunta usa **otras palabras** que el texto.', { paras: [['She used to live in Cali.'], ['In the past, her home was Cali.'], ['The bus no longer stops here.'], ['The bus doesn\'t stop here any more.']] }, [
      ['«Used to live»: antes vivía, ya no.', { luz: [0], nota: { 0: 'antes' } }],
      ['«In the past» dice lo mismo.', { luz: [1], nota: { 1: 'igual' } }],
      ['«No longer»: ya no.', { luz: [2], nota: { 2: 'ya no' } }],
      ['«Any more», con «doesn\'t», también es ya no.', { luz: [3], nota: { 3: 'igual' } }],
      ['Busca la idea, no la misma palabra.', {}],
    ], 'Used to: antes. No longer y not any more: ya no.'),
    xpHaz('hoja', '«Tim gave up coffee in May.» Subraya la que dice lo mismo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tim started to drink coffee in May.'], ['Tim stopped drinking coffee in May.'], ['Tim sold coffee in May.']], pista: '«Give up» es dejar de hacer algo.' }, '«Gave up» es dejó: «stopped».')],
  ['Detalle o idea',
    xpMira('hoja', 'Tercera idea: una opción puede ser **cierta** y no ser la **idea principal**.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Ema repairs toys. She mends forty a week and gives them to schools.'], ['Ema gives repaired toys to schools.'], ['Ema mends forty toys.'], ['Ema sells toys.']] }, [
      ['Esto cuenta el texto.', { luz: [0] }],
      ['Esta lo cubre todo: idea principal.', { luz: [0, 1], nota: { 1: 'main idea' } }],
      ['Esta es cierta, pero es una parte.', { luz: [2], nota: { 2: 'detail' } }],
      ['Esta cambia la verdad.', { luz: [3], tacha: [3], nota: { 3: 'wrong' } }],
      ['Cierta no es lo mismo que principal.', {}],
    ], 'La principal cubre todo; el detalle, una parte.'),
    xpHaz('hoja', '«The lake was dirty. Neighbours cleaned it in two years. Now there are fish.» Subraya la idea principal.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['There are fish.'], ['It took two years.'], ['Neighbours brought a lake back to life.']], pista: 'Debe cubrir el antes, el cómo y el ahora.' }, 'Las otras dos son detalles ciertos.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Few people finished the race, although hundreds had started.» Subraya lo que dice.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Most runners didn\'t finish.'], ['Everybody finished.'], ['Nobody started.']], pista: '«Few» es pocos; «although», aunque.' }, 'Empezaron cientos y terminaron pocos.')],
], 'Haz el mapa, busca la idea con otras palabras y separa lo principal.');

xpLec('icf-en-largo-2', [
  ['¿Para qué escribe?',
    xpMira('hoja', 'Empecemos por la idea: pregunta **qué quiere** quien escribe.', { letras: ['A', 'B', 'C', 'D'], paras: [['You should try it at home.'], ['The bus was late again. This can\'t continue.'], ['This is how the machine works.'], ['When I was six, I met a bear.']] }, [
      ['«You should» quiere convencer o aconsejar.', { luz: [0], nota: { 0: 'to advise' } }],
      ['«This can\'t continue»: se queja.', { luz: [1], nota: { 1: 'to complain' } }],
      ['«This is how» explica algo.', { luz: [2], nota: { 2: 'to explain' } }],
      ['«When I was six» cuenta una historia.', { luz: [3], nota: { 3: 'to tell a story' } }],
      ['El propósito está en todo el texto, no en una palabra.', {}],
    ], 'To advise, to complain, to explain, to tell.'),
    xpHaz('hoja', 'Pon al margen el propósito.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['to complain', 'to thank', 'to explain'], meta: [2, 0, 1], paras: [['First, you open the box.'], ['The soup was cold and nobody apologised.'], ['You have helped us so much.']], pista: 'Alguna no va ahí: ¿enseña pasos, se queja o agradece?' }, 'Explica, se queja y agradece.')],
  ['Hecho u opinión',
    xpMira('hoja', 'Segunda idea: un **hecho** se comprueba; una **opinión** se discute.', { paras: [['The film lasts two hours.'], ['The film is too long.'], ['I think it needs music.'], ['It was made in Pasto.']] }, [
      ['Dos horas se miden: hecho.', { luz: [0], nota: { 0: 'fact' } }],
      ['«Too long» depende de quien mira.', { luz: [1], nota: { 1: 'opinion' } }],
      ['«I think» anuncia una opinión.', { luz: [2], nota: { 2: 'opinion' } }],
      ['El lugar se comprueba: hecho.', { luz: [3], nota: { 3: 'fact' } }],
      ['Adjetivos como «best» o «terrible» suelen opinar.', {}],
    ], 'Fact: se comprueba. Opinion: alguien puede no estar de acuerdo.'),
    xpHaz('hoja', 'Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['The museum opens at nine.'], ['Entrance is free on Sundays.'], ['Nobody should miss it.']], pista: 'Busca la que alguien podría discutir.' }, '«Nobody should miss it» es lo que piensa quien escribe.')],
  ['Aceptar y limitar',
    xpMira('hoja', 'Tercera idea: el autor puede **reconocer** algo y luego decir **lo suyo**.', { paras: [['I understand why people use phones.'], ['They are useful.'], ['However,', 'I don\'t want them at dinner.'], ['I am asking for one hour.']] }, [
      ['«I understand» reconoce al otro.', { luz: [0, 1], nota: { 0: 'reconoce' } }],
      ['«However» avisa un cambio.', { luz: [2] }],
      ['Lo que viene es su opinión.', { luz: [3], nota: { 2: 'su opinión' } }],
      ['Y al final, lo que pide.', { luz: [4], nota: { 3: 'lo que pide' } }],
      ['No está contra los teléfonos: pide una hora.', { luz: [0, 4] }],
    ], '«I understand… However… I am asking for…».'),
    xpHaz('hoja', '«I love dogs. However, the beach isn\'t a good place for them.» Subraya lo que piensa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He hates dogs.'], ['He doesn\'t want dogs on the beach.'], ['He wants more dogs on the beach.']], pista: 'Lo suyo viene después de «however».' }, 'Le gustan, pero no en la playa.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Thank you for your three letters. I have read them all, twice, and I still won\'t sell my house.» Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Polite but firm'], ['Afraid'], ['Very happy to sell']], pista: 'Agradece, pero ¿cambia de idea?' }, 'Es amable y no cede.')],
], 'Para qué escribe, qué opina y qué pide.');
;
//#archivo js/explora-icf-en-5-pasos.js
// Preicfes · Inglés, mundo 5 «Textos Largos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza desde
// cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (mejor título y propósito, A–D).
{
  xpAmplia('icf-en-largo-1', {
    conecta: 'icf-en-corto-2',
    desde: [
      ['Desde cero: un texto largo sin miedo',
        xpMira('hoja', 'Antes de todo: un texto largo es como un tren: cada **párrafo** es un vagón con su carga.', { letras: ['1', '2', '3', '4'], paras: [['Juana grew up near the sea.'], ['She learned to swim at four.'], ['Later she trained every morning.'], ['Today she teaches children to swim, like her father did.']] }, [
          ['En la lección de textos cortos viste que la idea principal cubre todo.', {}],
          ['Un texto largo es lo mismo, pero repartido en varios párrafos.', {}],
          ['Cada párrafo tiene su propia tarea, como los vagones de un tren.', { luz: [0, 1, 2, 3] }],
          ['Casi siempre el primero presenta y el último cierra.', { luz: [0, 3], nota: { 0: 'presenta', 3: 'cierra' } }],
          ['Los del medio cuentan cómo pasó: aquí, cómo aprendió.', { luz: [1, 2], nota: { 1: 'cuenta', 2: 'cuenta' } }],
          ['No hace falta entender cada palabra: basta saber qué hace cada párrafo.', {}],
        ], 'Un texto largo son varios párrafos, cada uno con su tarea.'),
        xpHaz('hoja', 'Otro texto, de una cocinera. Subraya el párrafo que **cierra**.', { modo: 'toca', letras: ['1', '2', '3'], meta: [2], paras: [['Rocío learned to cook with her grandmother.'], ['At twenty she opened a small restaurant.'], ['Today her restaurant uses her grandmother\'s recipes.']], pista: 'El cierre mira hacia hoy y vuelve al comienzo.' }, 'El último cierra: hoy usa las recetas de la abuela.')],
    ],
    despues: [
      ['Más difícil: la respuesta en otro párrafo y con otras palabras',
        xpMira('hoja', 'Un paso más: la pregunta usa una palabra que **no está** en el texto.', { letras: ['1', '2', '3'], paras: [['The old factory gave jobs to the town for fifty years.'], ['People were proud of it.'], ['In the end it shut down: nobody bought its radios any more.']] }, [
          ['Pregunta: why did the factory close? Busquemos la respuesta.', {}],
          ['«Close» no aparece en el texto. ¿Se rinde uno? No.', {}],
          ['«Shut down» es cerrar: la respuesta está en el párrafo 3.', { luz: [2], nota: { 2: 'aquí' } }],
          ['La razón viene después de los dos puntos: nadie compraba radios.', { luz: [2] }],
          ['«Any more» es ya no: antes sí los compraban.', { luz: [2] }],
          ['Busca la idea en todo el texto, no la palabra exacta.', {}],
        ], 'La pregunta y el texto usan palabras distintas: busca la idea.'),
        xpHaz('hoja', 'Con ese texto: «How long did the factory work?» Subraya la respuesta.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fifty years.'], ['Until people were proud.'], ['It sold radios.']], pista: '«How long» pide una duración; está en el primer párrafo.' }, '«For fifty years» es la duración.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan el **mejor título**: ni más amplio ni más estrecho que el texto.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Every year, students in Leticia count the pink dolphins of the Amazon. They use boats and cameras. This year they counted more than last year.'], ['Animals of the world'], ['A camera in a boat'], ['Young people who count river dolphins'], ['Why dolphins are pink']] }, [
        ['Pregunta clásica: ¿cuál es el mejor título para el texto?', { luz: [0] }],
        ['La A es demasiado amplia: el texto no habla de todo el mundo.', { luz: [1], nota: { 1: 'muy amplio' } }],
        ['La B es demasiado estrecha: la cámara es solo un detalle.', { luz: [2], nota: { 2: 'muy estrecho' } }],
        ['La D promete algo que el texto no explica.', { luz: [4], nota: { 4: 'no lo dice' } }],
        ['La C cubre quién, qué y dónde: ese es el título.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'El buen título no es más amplio ni más estrecho que el texto.'),
      xpHaz('hoja', '«In Barichara, old builders teach young people to make houses with earth. The houses stay cool in the heat.» Subraya el mejor título.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Houses of the world'], ['Learning to build with earth'], ['Hot days'], ['A young builder\'s hat']], pista: 'Descarta el muy amplio, el muy estrecho y el que no está en el texto.' }, 'La B cubre lo que se enseña y con qué material.')],
    cierre: 'Mapa de párrafos, la idea con otras palabras y el título justo: ni amplio ni estrecho.',
  });

  xpAmplia('icf-en-largo-2', {
    conecta: 'icf-en-largo-1',
    desde: [
      ['Desde cero: quién escribe y para quién',
        xpMira('hoja', 'Antes de todo: detrás de cada texto hay **alguien que escribe** y **alguien que lee**.', { paras: [['To: the Mayor'], ['Dear Sir,'], ['The park lights have not worked for a month.'], ['Please repair them.'], ['Yours, Luisa Díaz']] }, [
          ['En la lección anterior viste que cada párrafo tiene su tarea.', {}],
          ['Detrás de todo texto hay alguien que escribe y alguien que lee.', {}],
          ['Aquí lee el alcalde: el texto es formal, con «Dear Sir».', { luz: [0, 1], nota: { 1: 'formal' } }],
          ['Escribe Luisa, una vecina: lo dice la firma.', { luz: [4], nota: { 4: 'escribe' } }],
          ['Cuenta un problema y pide algo: se queja con respeto.', { luz: [2, 3], nota: { 2: 'problema', 3: 'pide' } }],
        ], 'Quién escribe, para quién y qué quiere: eso es el propósito.'),
        xpHaz('hoja', 'En esa carta, subraya la frase que dice **qué quiere** Luisa.', { modo: 'toca', letras: ['1', '2', '3'], meta: [1], paras: [['The park lights have not worked for a month.'], ['Please repair them.'], ['Yours, Luisa Díaz']], pista: 'El problema ya lo conoces; busca lo que pide.' }, '«Please repair them» es lo que pide.')],
    ],
    despues: [
      ['Más difícil: el tono',
        xpMira('hoja', 'Un paso más: el **tono** es cómo suena quien escribe, aunque no lo diga.', { paras: [['I can\'t wait for the trip!'], ['This is the third time I have written. I expect an answer today.'], ['I hope my son is all right there.']] }, [
          ['El tono es cómo suena quien escribe: alegre, bravo o preocupado.', {}],
          ['«Can\'t wait» y el signo de admiración: está emocionado.', { luz: [0], nota: { 0: 'excited' } }],
          ['«Third time» y «I expect»: está molesto y es firme.', { luz: [1], nota: { 1: 'angry' } }],
          ['«I hope… all right»: está preocupado por su hijo.', { luz: [2], nota: { 2: 'worried' } }],
          ['El tono no se dice: se nota en las palabras que escoge.', {}],
        ], 'El tono se nota en las palabras: excited, angry, worried, polite.'),
        xpHaz('hoja', '«Thank you for the invitation. I\'m afraid I can\'t go, but I hope it goes well.» Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Angry'], ['Polite'], ['Excited']], pista: 'Agradece, se excusa con suavidad y desea suerte.' }, 'Agradece y se excusa: es amable, polite.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **para qué** escribió el autor: mira todo el texto, sobre todo el final.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Our school needs more trees. In the afternoon the yard is too hot to play. Each student can bring one plant on Friday.'], ['To describe the school building.'], ['To complain about the students.'], ['To ask students to bring plants.'], ['To explain how trees grow.']] }, [
        ['Pregunta: ¿para qué escribió esto el autor? Mira todo el texto.', { luz: [0] }],
        ['La A habla del colegio, pero el texto no describe el edificio.', { luz: [1], nota: { 1: 'no lo hace' } }],
        ['La B: hay un problema, el calor, pero no culpa a los estudiantes.', { luz: [2], nota: { 2: 'trampa' } }],
        ['La D usa «trees», pero nadie explica cómo crecen.', { luz: [4], nota: { 4: 'repite' } }],
        ['La C: el final pide traer una planta. Ese es el propósito.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'El propósito sale de todo el texto; muchas veces se ve al final.'),
      xpHaz('hoja', '«Last week I lost my grey cat, Tito, near the church. He is friendly. Please call 300 555 0101.» ¿Para qué se escribe?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['To sell a cat.'], ['To find a lost cat.'], ['To describe a church.'], ['To complain about cats.']], pista: 'Mira lo que pide al final.' }, 'Pide que llamen: quiere encontrar a su gato.')],
    cierre: 'Quién escribe, para quién, con qué tono y para qué: todo el texto lo dice.',
  });
}
;
//#archivo js/explora-icf-en-6.js
// Preicfes · Inglés, mundo 6 «Palabras en Contexto» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-vocabulario-1', [
  ['Mira alrededor',
    xpMira('hoja', 'Empecemos por la idea: la palabra que falta debe encajar **antes y después**.', { letras: ['texto', 'a', 'b', 'c'], paras: [['It was raining, so she took her ___.'], ['umbrella'], ['sunglasses'], ['sing']] }, [
      ['«It was raining»: la pista está antes.', { luz: [0] }],
      ['Con lluvia se lleva paraguas.', { luz: [1], nota: { 1: 'encaja' } }],
      ['Gafas de sol no tiene sentido.', { luz: [2], tacha: [2] }],
      ['«Sing» es un verbo: aquí va una cosa.', { luz: [3], tacha: [3] }],
      ['Comprueba sentido y también gramática.', { luz: [0, 1] }],
    ], 'La palabra debe encajar en sentido y en gramática.'),
    xpHaz('hoja', '«The soup is too hot. ___ for a minute.» Subraya lo que encaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Run'], ['Wait'], ['Spoon']], pista: 'Debe ser una acción que tenga sentido con una sopa caliente.' }, 'Está caliente: hay que esperar.')],
  ['Cada palabra y su compañía',
    xpMira('hoja', 'Segunda idea: algunas palabras tienen su **compañía**.', { paras: [['make', 'a cake, a mistake, a noise'], ['do', 'homework, the dishes, sport'], ['say', 'something, hello'], ['tell', 'a person, a story']] }, [
      ['«Make» sirve para crear algo.', { luz: [0, 1] }],
      ['«Do» es para tareas y actividades.', { luz: [2, 3] }],
      ['«Say» lleva lo que se dice.', { luz: [4, 5] }],
      ['«Tell» lleva a quién: tell me.', { luz: [6, 7], nota: { 3: 'a quién' } }],
      ['Apréndelas en pareja, no sueltas.', {}],
    ], 'Make crea, do realiza, say algo, tell a alguien.'),
    xpHaz('hoja', '«Can you ___ me the truth?» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['say'], ['speak'], ['tell']], pista: 'Después va la persona: «me».' }, '«Tell me»: tell lleva a quién.')],
  ['Verbos con partícula',
    xpMira('hoja', 'Tercera idea: un verbo con **partícula** cambia de sentido.', { paras: [['look', 'mirar'], ['look after', 'cuidar'], ['look for', 'buscar'], ['turn down', 'rechazar']] }, [
      ['«Look» solo es mirar.', { luz: [0, 1] }],
      ['Con «after» es cuidar.', { luz: [2, 3] }],
      ['Con «for» es buscar.', { luz: [4, 5] }],
      ['«Turn down» es decir que no.', { luz: [6, 7] }],
      ['No traduzcas por partes: mira el contexto.', {}],
    ], 'La partícula manda: after cuida, for busca, down rechaza.'),
    xpHaz('hoja', '«I can\'t find my keys. I\'m looking ___ them.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['for'], ['after'], ['down']], pista: 'No las encuentra: las está buscando.' }, '«Looking for» es buscar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«She was offered a job in Paris, but she turned it down because of her mother.» Subraya lo que pasó.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['She went to Paris.'], ['She didn\'t take the job.'], ['Her mother got the job.']], pista: '«Turn down» es rechazar.' }, 'Rechazó el empleo por su mamá.')],
], 'Antes y después, la compañía y la partícula.');

xpLec('icf-en-vocabulario-2', [
  ['Familias',
    xpMira('hoja', 'Empecemos por la idea: el **final** dice qué clase de palabra es.', { paras: [['help', 'helpful', 'helpfully'], ['danger', 'dangerous', 'dangerously'], ['act', 'action', 'active']] }, [
      ['«-ful» forma adjetivos: helpful, útil.', { luz: [1], nota: { 0: 'cómo es' } }],
      ['«-ly» forma adverbios: cómo se hace.', { luz: [2, 5] }],
      ['«-ous» también forma adjetivos.', { luz: [4] }],
      ['«-tion» o «-ion» forma sustantivos.', { luz: [7], nota: { 2: 'la cosa' } }],
      ['Después de «very» va adjetivo o adverbio.', { luz: [1, 4] }],
    ], '-ful y -ous: cómo es. -ly: cómo se hace. -tion: la cosa.'),
    xpHaz('hoja', '«He drives very ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['careful'], ['care'], ['carefully']], pista: 'Dice cómo maneja: un adverbio.' }, '«Carefully» dice cómo.')],
  ['Prefijos y -ed o -ing',
    xpMira('hoja', 'Segunda idea: «un-» y «dis-» dicen **lo contrario**; -ed siente, -ing causa.', { paras: [['happy', 'unhappy'], ['agree', 'disagree'], ['I am bored.'], ['The film is boring.']] }, [
      ['«Un-» le da la vuelta a happy.', { luz: [0, 1] }],
      ['«Dis-» le da la vuelta a agree.', { luz: [2, 3] }],
      ['«Bored»: así me siento.', { luz: [4], nota: { 2: 'siente' } }],
      ['«Boring»: así es la película.', { luz: [5], nota: { 3: 'causa' } }],
      ['Decir «I am boring» sería otra cosa.', { luz: [4, 5] }],
    ], 'Un- y dis-: contrario. -ed siente, -ing causa.'),
    xpHaz('hoja', '«The news was ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['surprised'], ['surprising'], ['surprise']], pista: 'La noticia causa la sorpresa.' }, 'Lo que causa lleva «-ing».')],
  ['Conectores',
    xpMira('hoja', 'Tercera idea: el **conector** dice qué hace la segunda idea.', { paras: [['It was late.', 'However,', 'we went out.'], ['It is cheap.', 'Moreover,', 'it is near.'], ['He was ill.', 'Therefore,', 'he stayed at home.']] }, [
      ['«However» contrasta: no se esperaba.', { luz: [1, 2], nota: { 0: 'contraste' } }],
      ['«Moreover» agrega algo del mismo lado.', { luz: [4, 5], nota: { 1: 'suma' } }],
      ['«Therefore» da el resultado.', { luz: [7, 8], nota: { 2: 'resultado' } }],
      ['«Although» también contrasta, pero une en una oración.', {}],
      ['Pregunta: ¿se opone, se suma o resulta?', {}],
    ], 'However contrasta, moreover suma, therefore resulta.'),
    xpHaz('hoja', '«The room was small. ___, it was very comfortable.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['However'], ['Therefore'], ['Moreover']], pista: 'Pequeño parece malo y cómodo, bueno.' }, 'Se oponen: «however».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Although it was ___, the soup was delicious.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['tasty'], ['taste'], ['cold']], pista: '«Although» pide algo que se oponga a «delicious».' }, 'Fría, y aun así deliciosa.')],
], 'El final, el prefijo y el conector te dicen qué va.');
;
//#archivo js/explora-icf-en-6-pasos.js
// Preicfes · Inglés, mundo 6 «Palabras en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza
// desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (un texto con huecos de vocabulario, A–D).
{
  xpAmplia('icf-en-vocabulario-1', {
    conecta: 'icf-en-corto-2',
    desde: [
      ['Desde cero: una palabra, dos sentidos',
        xpMira('hoja', 'Antes de todo: el **contexto** son las palabras de alrededor, y ellas escogen el sentido.', { paras: [['I drink a', 'glass', 'of milk every morning.'], ['The window is made of', 'glass.']] }, [
          ['En la lección de textos cortos viste que el contexto explica una palabra.', {}],
          ['El contexto son las palabras que rodean el hueco o la palabra rara.', {}],
          ['Aquí «glass» es un vaso: en él se toma leche.', { luz: [1], nota: { 0: 'vaso' } }],
          ['Aquí «glass» es vidrio: de eso está hecha la ventana.', { luz: [4], nota: { 1: 'vidrio' } }],
          ['La misma palabra cambia de sentido según lo que la rodea.', { luz: [1, 4] }],
        ], 'El contexto escoge el sentido: la misma palabra puede decir dos cosas.'),
        xpHaz('hoja', '«Turn on the light, please. It\'s very dark in here.» Subraya lo que significa «light».', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['liviano'], ['luz'], ['claro de color']], pista: '¿Qué se prende cuando está oscuro?' }, '«Turn on the light»: prender la luz.')],
    ],
    despues: [
      ['Más difícil: las palabras que se disfrazan',
        xpMira('hoja', 'Un paso más: algunas palabras **se parecen** al español y significan otra cosa.', { paras: [['library', 'biblioteca, no librería'], ['actually', 'en realidad, no actualmente'], ['carpet', 'alfombra, no carpeta'], ['embarrassed', 'con vergüenza, no embarazada']] }, [
          ['Algunas palabras se parecen al español y significan otra cosa.', {}],
          ['«Library» es biblioteca: allí los libros se prestan.', { luz: [0, 1] }],
          ['«Actually» es en realidad, no actualmente.', { luz: [2, 3] }],
          ['«Carpet» es alfombra, no la carpeta del colegio.', { luz: [4, 5] }],
          ['«Embarrassed» es con vergüenza: un clásico para confundir.', { luz: [6, 7] }],
          ['Si el sentido no encaja, desconfía del parecido.', {}],
        ], 'Library, actually, carpet, embarrassed: se parecen, pero dicen otra cosa.'),
        xpHaz('hoja', '«I forgot his name. I was so embarrassed!» Subraya cómo se sintió.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Con vergüenza'], ['Embarazada'], ['Muy feliz']], pista: 'Olvidar el nombre de alguien da… ¿qué sientes?' }, 'Olvidar un nombre da vergüenza: embarrassed.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen el texto tiene huecos y escoges la palabra que **encaja** en sentido y en pareja.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['We missed the bus, so we ___ a taxi.'], ['took'], ['made'], ['missed'], ['said']] }, [
        ['Un hueco y cuatro verbos: hay que escoger el que encaja.', { luz: [0] }],
        ['«Missed» repite el verbo de antes: copiar no es responder.', { luz: [3], nota: { 3: 'repite' } }],
        ['«Made» y «said» son verbos, pero no se dice «make a taxi».', { luz: [2, 4], nota: { 2: 'no encaja', 4: 'no encaja' } }],
        ['«Take a taxi» es la pareja natural: tomar un taxi.', { luz: [1], nota: { 1: 'sirve' } }],
        ['Prueba cada opción en voz baja dentro de la oración.', {}],
      ], 'Gana la palabra que encaja en sentido y en su pareja natural.'),
      xpHaz('hoja', '«It\'s cold in here. Please ___ the window.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['close'], ['open'], ['cold'], ['look']], pista: 'Hace frío: ¿qué haces con la ventana?' }, 'Con frío se cierra la ventana: close.')],
    cierre: 'Contexto, falsos amigos, parejas de palabras y partículas: así se escoge la palabra.',
  });

  xpAmplia('icf-en-vocabulario-2', {
    conecta: 'icf-en-gramatica-2',
    desde: [
      ['Desde cero: las cuatro clases de palabras',
        xpMira('hoja', 'Antes de las familias de palabras, conoce las **cuatro clases** que más se usan.', { paras: [['noun', 'una cosa: music'], ['verb', 'una acción: play'], ['adjective', 'cómo es: loud'], ['adverb', 'cómo se hace: loudly']] }, [
          ['En la lección de palabras pequeñas viste que «so» y «because» unen ideas.', {}],
          ['Un sustantivo nombra una cosa: music, la música.', { luz: [0, 1] }],
          ['Un verbo es una acción: play, tocar.', { luz: [2, 3] }],
          ['Un adjetivo dice cómo es algo: loud, ruidosa.', { luz: [4, 5] }],
          ['Un adverbio dice cómo se hace: loudly, con mucho ruido.', { luz: [6, 7] }],
        ], 'Sustantivo cosa, verbo acción, adjetivo cómo es, adverbio cómo se hace.'),
        xpHaz('hoja', '«She sings beautifully.» Subraya la palabra que dice **cómo** canta.', { modo: 'toca', meta: [2], paras: [['She', 'sings', 'beautifully.']], pista: 'Busca la que termina en -ly.' }, '«Beautifully» es un adverbio: dice cómo canta.')],
    ],
    despues: [
      ['Más difícil: el conector que suena bien y no cuadra',
        xpMira('hoja', 'Un paso más: un conector equivocado **suena bien**, pero cambia la lógica.', { paras: [['I studied a lot.', 'However,', 'I passed.'], ['I studied a lot.', 'Therefore,', 'I passed.'], ['I didn\'t study.', 'However,', 'I passed.']] }, [
          ['Las tres oraciones se parecen; solo cambia el conector o el dato.', {}],
          ['Estudiar mucho y pasar no sorprende: «however» no cuadra.', { luz: [1], nota: { 0: 'no cuadra' } }],
          ['Aquí sí: estudió, por eso pasó. «Therefore».', { luz: [4], nota: { 1: 'resultado' } }],
          ['No estudió y pasó: eso sí sorprende. «However».', { luz: [7], nota: { 2: 'sorpresa' } }],
          ['Pregunta siempre: ¿lo segundo se esperaba o no?', {}],
        ], 'Si lo segundo se esperaba, therefore; si sorprende, however.'),
        xpHaz('hoja', '«The bus was late. ___, we missed the start of the film.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['However'], ['Therefore'], ['Although']], pista: '¿Perderse el comienzo es una sorpresa o un resultado?' }, 'Perderse el comienzo es el resultado: therefore.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen las opciones son de la **misma familia**: decide la clase y luego el sentido.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['The guide was very ___ and smiled at everybody.'], ['friend'], ['friendly'], ['friendship'], ['unfriendly']] }, [
        ['Cuatro palabras de la misma familia: hay que escoger la clase correcta.', { luz: [0] }],
        ['Después de «very» va un adjetivo: «friend» y «friendship» son cosas.', { luz: [1, 3], nota: { 1: 'cosa', 3: 'cosa' } }],
        ['«Unfriendly» es adjetivo, pero dice lo contrario de sonreír.', { luz: [4], nota: { 4: 'al revés' } }],
        ['«Friendly», amable, encaja en clase y en sentido.', { luz: [2], nota: { 2: 'sirve' } }],
        ['Primero la clase de palabra; después, el sentido.', {}],
      ], 'Mira qué clase pide el hueco y luego el sentido de la oración.'),
      xpHaz('hoja', '«The test was easy. Everybody finished it ___.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['easy'], ['easily'], ['ease'], ['uneasy']], pista: 'Dice cómo lo terminaron: hace falta un adverbio.' }, '«Easily» dice cómo: sin problema.')],
    cierre: 'Clase de palabra, prefijo, final y conector: cada pista dice qué va en el hueco.',
  });
}
;
//#archivo js/explora-icf-en-7.js
// Preicfes · Inglés, mundo 7 «Inferir y Opinar» (Explora, escena «hoja»): se explica en español con ejemplos en inglés propios.
xpLec('icf-en-inferencia-1', [
  ['Unir dos datos',
    xpMira('hoja', 'Empecemos por la idea: **inferir** es unir dos datos del texto.', { letras: ['1', '2', 'idea', 'no'], paras: [['Her umbrella is wet.'], ['She is taking off her coat.'], ['It is raining outside.'], ['She is late for work.']] }, [
      ['Primer dato: la sombrilla está mojada.', { luz: [0] }],
      ['Segundo: se quita el abrigo, acaba de llegar.', { luz: [1] }],
      ['Juntos dicen que afuera llueve.', { luz: [0, 1, 2], nota: { 2: 'se deduce' } }],
      ['Esto no tiene ningún dato.', { luz: [3], tacha: [3] }],
      ['Si no puedes señalar el dato, es imaginación.', {}],
    ], 'Dos datos señalados, una idea.'),
    xpHaz('hoja', '«Tom\'s plate is empty and he is asking for more.» Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['He cooked it.'], ['He is ill.'], ['He liked the food.']], pista: '¿Por qué pediría más?' }, 'Plato vacío y pedir más: le gustó.')],
  ['Los gestos',
    xpMira('hoja', 'Segunda idea: lo que alguien **hace** dice lo que siente.', { paras: [['She read the letter three times.'], ['He looked at the floor.'], ['They closed the door quietly.']] }, [
      ['Leerla tres veces: le importa mucho.', { luz: [0], nota: { 0: 'it matters' } }],
      ['Mirar al piso: siente pena o culpa.', { luz: [1], nota: { 1: 'ashamed' } }],
      ['Cerrar sin ruido: no quieren molestar.', { luz: [2], nota: { 2: 'careful' } }],
      ['Nadie escribió la emoción.', {}],
      ['Pregúntate por qué harías tú ese gesto.', { luz: [0, 1, 2] }],
    ], 'Gesto, razón, emoción.'),
    xpHaz('hoja', '«He kept looking at his watch.» Subraya lo que muestra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He loves his watch.'], ['He is impatient.'], ['He is asleep.']], pista: '¿Por qué alguien mira la hora muchas veces?' }, 'Mirar la hora muestra impaciencia.')],
  ['Must, might, can\'t',
    xpMira('hoja', 'Tercera idea: **must** es casi seguro, **might** es quizá, **can\'t** es imposible.', { paras: [['The lights are off and the car isn\'t there.'], ['They must be out.'], ['They might be at the cinema.'], ['They can\'t be at home.']] }, [
      ['Los datos: sin luz y sin carro.', { luz: [0] }],
      ['«Must be out»: casi seguro que salieron.', { luz: [1], nota: { 1: 'casi seguro' } }],
      ['«Might be at the cinema»: puede ser, no se sabe.', { luz: [2], nota: { 2: 'quizá' } }],
      ['«Can\'t be at home»: no puede ser.', { luz: [3], nota: { 3: 'imposible' } }],
      ['Escoge según la fuerza de la pista.', {}],
    ], 'Must: casi seguro. Might: quizá. Can\'t: imposible.'),
    xpHaz('hoja', '«He is eating a huge lunch. He ___ be hungry.» Subraya lo que completa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['must'], ['can\'t'], ['mustn\'t']], pista: 'La pista es fuerte: se come un almuerzo enorme.' }, 'Casi seguro: «must».')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Nina put the photo back in the drawer before her brother came in.» Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Her brother took the photo.'], ['She didn\'t want him to see it.'], ['The drawer was broken.']], pista: '¿Por qué la guardó antes de que entrara?' }, 'La guarda a tiempo: no quería que la viera.')],
], 'Señala los datos, mira los gestos y mide la fuerza.');

xpLec('icf-en-inferencia-2', [
  ['Fact or opinion',
    xpMira('hoja', 'Empecemos por la idea: un **hecho** se comprueba; una **opinión** se discute.', { paras: [['The park has 300 trees.'], ['The park should be bigger.'], ['In my opinion, it is dirty.'], ['It opens at six.']] }, [
      ['Los árboles se cuentan.', { luz: [0], nota: { 0: 'fact' } }],
      ['«Should» dice lo que alguien cree mejor.', { luz: [1], nota: { 1: 'opinion' } }],
      ['«In my opinion» lo anuncia.', { luz: [2], nota: { 2: 'opinion' } }],
      ['La hora se comprueba.', { luz: [3], nota: { 3: 'fact' } }],
      ['Busca should, I think, best, terrible.', {}],
    ], 'Contar o comprobar: fact. Should, I think: opinion.'),
    xpHaz('hoja', 'Subraya el **hecho**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['The bridge is 90 metres long.'], ['The bridge is ugly.'], ['They should paint it.']], pista: '¿Cuál se puede medir?' }, 'La longitud se mide.')],
  ['Opinion + reason',
    xpMira('hoja', 'Segunda idea: una opinión vale más con **razones**.', { letras: ['opinion', 'a', 'b', 'c'], paras: [['The library should open on Sundays.'], ['Many people only have free time then.'], ['The door is blue.'], ['In the next town, it is full on Sundays.']] }, [
      ['Esto es lo que opina.', { luz: [0] }],
      ['Esto responde por qué.', { luz: [1], nota: { 1: 'reason' } }],
      ['Esto no responde nada.', { luz: [2], tacha: [2] }],
      ['Esto es un hecho que la apoya.', { luz: [3], nota: { 3: 'evidence' } }],
      ['Únelas con «because»: si suena, sirve.', { luz: [0, 1] }],
    ], 'Opinion + because + reason.'),
    xpHaz('hoja', 'Opinion: «We shouldn\'t use plastic bags». Subraya la **razón**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['They are white.'], ['I have two bags.'], ['They stay in the sea for years.']], pista: 'Une con «because».' }, 'Solo esa responde por qué.')],
  ['Agree, disagree, change',
    xpMira('hoja', 'Tercera idea: alguien puede **aceptar** una parte y **cambiar** de idea.', { paras: [['You are right about the noise.'], ['But I don\'t agree with closing the bar.'], ['After the meeting, I changed my mind.']] }, [
      ['«You are right»: acepta una parte.', { luz: [0], nota: { 0: 'agrees' } }],
      ['«But I don\'t agree»: rechaza otra.', { luz: [1], nota: { 1: 'disagrees' } }],
      ['«Changed my mind»: ya piensa distinto.', { luz: [2], nota: { 2: 'change' } }],
      ['Aceptar algo no es aceptar todo.', { luz: [0, 1] }],
      ['Mira qué viene después de «but».', { luz: [1] }],
    ], 'You are right… but… changed my mind.'),
    xpHaz('hoja', '«I see your point, but I still think we need the road.» Subraya lo que piensa.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He doesn\'t want the road.'], ['He wants the road.'], ['He has no opinion.']], pista: '«Still» dice que sigue pensando lo mismo.' }, 'Entiende al otro, pero mantiene su idea.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«The film lasts three hours. I enjoyed every minute, although my brother fell asleep.» Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['It lasts three hours.'], ['It is enjoyable.'], ['Her brother fell asleep.']], pista: '¿En cuál podrían no estar de acuerdo?' }, 'La duración y el sueño son hechos.')],
], 'Comprueba hechos, pide razones y mira qué cambia.');
;
//#archivo js/explora-icf-en-7-pasos.js
// Preicfes · Inglés, mundo 7 «Inferir y Opinar», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación empieza
// desde cero, sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen (inferencia y opinión del autor, A–D).
{
  xpAmplia('icf-en-inferencia-1', {
    conecta: 'icf-en-corto-1',
    desde: [
      ['Desde cero: qué es inferir',
        xpMira('hoja', 'Antes de todo: **inferir** es descubrir lo que el texto no dice, usando lo que sí dice.', { letras: ['dato', 'idea'], paras: [['Sebastián is carrying a towel and a swimsuit.'], ['He is going to swim.']] }, [
          ['En la lección de mensajes viste que se pueden unir dos datos.', {}],
          ['Inferir es descubrir algo que el texto no dice, usando lo que sí dice.', {}],
          ['Como un detective: la toalla y el vestido de baño son pistas.', { luz: [0], nota: { 0: 'pistas' } }],
          ['Nadie escribió «va a nadar», pero las pistas lo muestran.', { luz: [1], nota: { 1: 'se infiere' } }],
          ['Si una idea no tiene pistas en el texto, es inventada.', {}],
        ], 'Inferir: sacar lo que no se dice a partir de lo que sí se dice.'),
        xpHaz('hoja', '«Valentina has a backpack, a map and hiking boots.» Subraya lo que se infiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['She is going to a party.'], ['She is going for a long walk.'], ['She is sleeping.']], pista: 'Une las pistas: el mapa y las botas.' }, 'Mapa y botas de caminar: va de caminata.')],
    ],
    despues: [
      ['Más difícil: la inferencia que se pasa',
        xpMira('hoja', 'Un paso más: una buena inferencia **no va más allá** de las pistas.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Pablo bought flowers and a cake on Sunday.'], ['Pablo bought something sweet.'], ['It was his mum\'s birthday.'], ['Pablo always buys flowers.']] }, [
          ['Una inferencia buena no va más allá de las pistas.', { luz: [0] }],
          ['«Something sweet» sale seguro: un pastel es dulce.', { luz: [1], nota: { 1: 'segura' } }],
          ['El cumpleaños de la mamá puede ser, pero nada lo dice.', { luz: [2], nota: { 2: 'quizá' } }],
          ['«Always» exagera: un domingo no es siempre.', { luz: [3], nota: { 3: 'exagera' } }],
          ['Desconfía de always, never, everybody y nobody.', {}],
        ], 'La inferencia correcta es la más segura; los absolutos exageran.'),
        xpHaz('hoja', '«Andrés smiled when he read his test result.» Subraya lo **más seguro**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['He got the best grade in the world.'], ['He was happy with his result.'], ['He never fails.']], pista: 'Una exagera y otra usa «never».' }, 'Sonreír al leerlo: quedó contento, nada más.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan **qué se puede inferir**: la buena usa todas las pistas.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['When Marta got home, the TV was on, there were two cups on the table and the dog was quiet.'], ['Marta\'s house was empty.'], ['Somebody the dog knows was at home.'], ['A thief came in.'], ['Marta drank two cups of coffee.']] }, [
        ['Pregunta típica: ¿qué se puede inferir? Las pistas están en el texto.', { luz: [0] }],
        ['La A choca con los datos: la tele encendida y dos tazas.', { luz: [1], nota: { 1: 'contradice' } }],
        ['La C asusta, pero el perro tranquilo no apoya un ladrón.', { luz: [3], nota: { 3: 'sin pistas' } }],
        ['La D usa las tazas, pero Marta apenas acaba de llegar.', { luz: [4], nota: { 4: 'trampa' } }],
        ['La B une las tres pistas: alguien conocido estaba en casa.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'La inferencia buena usa todas las pistas y no choca con ninguna.'),
      xpHaz('hoja', '«The fridge was empty. Dad wrote a list, took the car keys and two big bags.» Subraya lo que se infiere.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Dad is going to buy food.'], ['Dad is cleaning the fridge.'], ['Dad sold the car.'], ['The family never eats.']], pista: 'Une la nevera vacía, la lista y las bolsas.' }, 'Va a mercar: nevera vacía, lista y bolsas.')],
    cierre: 'Pistas señaladas, inferencias seguras y nada de absolutos: así se lee entre líneas.',
  });

  xpAmplia('icf-en-inferencia-2', {
    conecta: 'icf-en-largo-2',
    desde: [
      ['Desde cero: qué es opinar',
        xpMira('hoja', 'Antes de todo: **opinar** es decir lo que uno piensa, aunque otro piense distinto.', { paras: [['fact', 'Bogotá is about 2 600 metres high.'], ['opinion', 'Bogotá is the best city to live in.']] }, [
          ['En la lección del autor y el lector viste que un hecho se comprueba.', {}],
          ['Opinar es decir lo que uno piensa, aunque otro piense distinto.', {}],
          ['La altura de Bogotá se mide: es un hecho, «fact».', { luz: [0, 1], nota: { 0: 'se mide' } }],
          ['«The best city» depende de cada persona: es una opinión.', { luz: [2, 3], nota: { 1: 'se discute' } }],
          ['Una opinión no es mentira: es una mirada personal.', {}],
        ], 'Fact se comprueba; opinion es una mirada que se puede discutir.'),
        xpHaz('hoja', 'Subraya la **opinión**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Medellín has a metro.'], ['Medellín is the most beautiful city.'], ['Medellín is in Antioquia.']], pista: '¿Cuál podría discutir alguien de otra ciudad?' }, '«The most beautiful» depende de quien mira.')],
    ],
    despues: [
      ['Más difícil: de quién es la opinión',
        xpMira('hoja', 'Un paso más: en un texto puede haber **varias voces**: la del autor y la de otros.', { paras: [['Some parents say that video games are a waste of time.'], ['However, I believe they can teach teamwork.']] }, [
          ['En un texto puede haber dos opiniones: la del autor y la de otros.', {}],
          ['«Some parents say» es la opinión de unos padres, no del autor.', { luz: [0], nota: { 0: 'otros' } }],
          ['«However, I believe» trae la del autor.', { luz: [1], nota: { 1: 'autor' } }],
          ['La trampa: atribuirle al autor lo que dijeron otros.', { luz: [0] }],
          ['Busca «I think», «I believe» o «in my view»: ahí habla el autor.', {}],
        ], 'Say o claim: otros. I think o I believe: el autor.'),
        xpHaz('hoja', '«Many people claim that cities are too noisy. In my view, the noise shows a city full of life.» Subraya lo que piensa el **autor**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Cities are too noisy.'], ['Noise shows a lively city.'], ['Nobody likes cities.']], pista: 'Su opinión viene después de «in my view».' }, 'Lo suyo va después de «in my view».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen preguntan qué **opina el autor**: separa su voz de la de los demás.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Some people think school uniforms are boring. I agree they are not very nice. But I think they help students feel equal, so I want to keep them.'], ['Uniforms are boring and should go.'], ['Uniforms are very nice clothes.'], ['Uniforms help students feel equal.'], ['All students hate uniforms.']] }, [
        ['Pregunta: ¿qué opina el autor? Hay varias voces en el texto.', { luz: [0] }],
        ['La A es lo que piensan otros: «some people think».', { luz: [1], nota: { 1: 'otros' } }],
        ['La B dice lo contrario: él acepta que no son bonitos.', { luz: [2], nota: { 2: 'al revés' } }],
        ['La D exagera con «all»: nadie habló de todos.', { luz: [4], nota: { 4: 'exagera' } }],
        ['La C sale de «I think»: es la opinión del autor.', { luz: [3], nota: { 3: 'sirve' } }],
      ], 'Separa las voces: la opinión del autor va con I think o I believe.'),
      xpHaz('hoja', '«My friends say the new park is too small. I don\'t agree: it is small, but it is safe and clean.» Subraya lo que opina el autor.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['The park is too small to use.'], ['The park is good: it is safe and clean.'], ['All parks are dirty.'], ['The park is very big.']], pista: 'Lo de los amigos no es lo suyo; busca lo que viene después de «I don\'t agree».' }, 'Acepta que es pequeño, pero lo defiende.')],
    cierre: 'Hecho u opinión, de quién es la opinión y con qué razón la sostiene.',
  });
}
;
//#archivo js/explora-det-icf-cn-indaga.js
// Lecciones muy detalladas del mundo «icf-cn-indaga» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Indagación Científica», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Una rampa con un carrito arriba. `alt` = alto en cm (10 a 30); `d` = lo que ya rodó por el piso, en píxeles.
  const rampa = (K, alt, d, y0 = 160) => {
    const top = y0 - alt * 2.4;
    return K.p([[20, y0], [20, top], [130, y0]], 'fa') + K.l(14, y0, 328, y0, 'lm') +
      (d > 1 ? VV.carro(130 + d, y0, { w: 34, tono: 'fg' }) : VV.carro(40, top + 0.18 * (y0 - top), { w: 30, tono: 'fg' }));
  };
  // Un clavo parado dentro de un vaso; `ox` manchas de óxido (0 a 3).
  const clavo = (K, x, y, ox) => K.r(x - 2, y, 4, 40, 'fM', 1) + K.r(x - 6, y - 4, 12, 4, 'fM', 1) +
    [0, 1, 2].slice(0, ox).map(i => K.c(x, y + 8 + i * 12, 4, 'fF')).join('');
  // Tarjetas apiladas a la derecha: [título, contenido]; v.k dice cuántas van.
  const pila = (K, lista, k, x, w, alto = 40, paso = 46, y0 = 14, marca = 0) => lista.map(([t, c], i) => {
    const y = y0 + i * paso;
    return K.r(x, y, w, alto, 'fc d', 8) + K.f(k - i, K.r(x, y, w, alto, marca > 0.5 ? 'fa' : 'fc', 8) + K.t(x + w / 2, y + 16, t, 's ta') + K.t(x + w / 2, y + 33, c, 's'));
  }).join('');

  // ================================================================================== 1 · preguntas, variables y control
  {
    // Dos balones soltados desde la misma altura.
    const rebote = (v, K) => {
      let h = VV.suelo(150) + K.c(80, 48, 13, 'fn d') + K.c(260, 48, 13, 'fn d');
      h += K.f(v.a, K.l(80, 62, 80, 112, 'lm d') + K.c(80, 126, 13, 'ff') + K.t(80, 174, 'balón blando', 's tf'));
      h += K.f(v.b, K.c(260, 70, 13, 'fo') + K.ar(284, 136, 284, 72, 'lo') + K.t(260, 174, 'balón inflado', 's to'));
      h += K.f(v.q, K.t(170, 20, '¿el aire cambia el rebote?', 'ta'));
      h += K.f(v.e, K.r(112, 88, 116, 28, 'fg', 8) + K.t(170, 107, 'experimento', ''));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Tres plántulas de lenteja: germinar, promedio y masa seca.
    const plantulas = (v, K) => {
      let h = K.r(30, 12, 280, 30, 'fc', 8) + K.t(170, 32, 'informe: pregunta, prueba y resultado', 's');
      h += VV.suelo(150);
      [[70, 32, '4 cm'], [170, 40, '5 cm'], [270, 72, '9 cm']].forEach(([x, alto, et], i) => {
        const a = alto * Math.min(1, v.g), tono = v.d > 0.5 ? 'fg' : 'fo';
        h += K.c(x, 146, 5, 'fG');
        h += K.f(v.g, K.l(x, 146, x, 146 - a, v.d > 0.5 ? 'lg gr' : 'lo gr') + K.c(x - 9, 146 - a, 7, tono) + K.c(x + 9, 146 - a, 7, tono));
        h += K.f(v.m, K.t(x, 146 - alto - 13, et, 's ta'));
        h += K.t(x, 173, `planta ${i + 1}`, 's tm');
      });
      return h + K.t(170, 192, v.u || '', 'ta') + K.t(170, 211, v.t || '', 's tg');
    };
    // La rampa: qué se cambia, qué se mide y qué queda igual.
    const papeles = (v, K) => {
      let h = rampa(K, v.h, v.d);
      h += K.f(v.c, K.t(170, 20, 'cambia: la altura (10, 20, 30 cm)', 's tf') + K.cota(10, 160 - v.h * 2.4, 10, 160, '', 'tf'));
      h += K.t(170, 44, v.p || '', 's tm');
      h += K.f(v.m, K.ar(134, 176, 134 + Math.max(4, v.d), 176, 'la') + K.t(220, 193, 'se mide: la distancia', 's ta'));
      return h + K.f(v.g, K.t(170, 214, 'igual: el carrito y el piso', 's to'));
    };
    // El informe de los clavos: cuatro partes.
    const partes = (v, K) => {
      let h = '';
      [[36, 'con sal', 3], [86, 'sin sal', 1]].forEach(([x, n, ox]) => {
        h += K.r(x - 21, 60, 42, 70, 'fa', 6) + clavo(K, x, 76, v.c > 0.5 ? ox : 0) + K.t(x, 150, n, 's');
      });
      return h + pila(K, [['pregunta', '¿la sal adelanta el óxido?'], ['hipótesis', 'con sal aparecerá antes'], ['resultado', 'día 2: 5 con sal, 1 sin sal'], ['conclusión', 'la sal adelantó el óxido']], v.k, 118, 214, 40, 46, 12, v.h);
    };
    // Tres oraciones de un informe y una frase falsa que choca con una de ellas.
    const desmentir = (v, K) => {
      let h = '';
      ['1. ocho aguacates: 4 en bolsa', '2. todos en la misma cocina', '3. al día 3: maduros los de bolsa'].forEach((s, i) => {
        const y = 10 + i * 40;
        h += K.r(20, y, 300, 32, 'fc d', 8) + K.f(v.k - i, K.r(20, y, 300, 32, R(v.t) === i + 1 ? 'fo' : 'fc', 8) + K.t(170, y + 21, s, 's'));
      });
      if (v.f) h += K.r(20, 150, 300, 48, 'ff', 8) + K.t(170, 170, 'frase falsa', 's tf') + K.t(170, 189, v.f, 's');
      return h + K.f(v.t, K.t(170, 140, 'la oración marcada la desmiente', 's to'));
    };
    // Tres escalones: lo dice, se deduce, no se sabe.
    const escalones = (v, K) => {
      let h = K.t(48, 24, 'altura', 's ta') + K.t(112, 24, 'rodó', 's ta');
      [['10 cm', '40 cm'], ['20 cm', '80 cm'], ['30 cm', '120 cm']].forEach(([a, b], i) => {
        const y = 34 + i * 34;
        h += K.r(16, y, 130, 28, i === 1 && v.a > 0.5 && v.b < 0.5 ? 'fo' : 'fc', 6) + K.f(v.t, K.t(48, y + 19, a, 's') + K.t(112, y + 19, b, 's'));
      });
      [['lo dice', 'desde 20: rodó 80', 'fo'], ['se deduce', 'más alto, más lejos', 'fa'], ['no se sabe', v.n || '¿y un carro pesado?', 'ff']].forEach(([n, ej, cls], i) => {
        const y = 12 + i * 62;
        h += K.r(164, y, 168, 52, 'fc d', 8) + K.f([v.a, v.b, v.c][i], K.r(164, y, 168, 52, cls, 8) + K.t(248, y + 21, n, '') + K.t(248, y + 41, ej, 's'));
      });
      return h;
    };
    // Una balanza para pesar datos.
    const balanza = (v, K) => {
      const yl = 74 + v.t, yr = 74 - v.t;
      let h = K.t(170, 18, 'conclusión: más aire, rebota más', 's ta') + K.p([[150, 160], [190, 160], [170, 74]], 'fa') + K.l(70, yl, 270, yr, 'la gr');
      h += K.l(70, yl, 70, yl + 22, 'lm') + K.l(270, yr, 270, yr + 22, 'lm') + K.l(20, yl + 52, 120, yl + 52, 'gr') + K.l(220, yr + 52, 320, yr + 52, 'gr');
      h += K.f(v.a, K.r(22, yl + 24, 96, 26, 'fo', 6) + K.t(70, yl + 41, '90 contra 50', 's'));
      h += K.f(v.b, K.r(218, yr + 24, 104, 26, 'ff', 6) + K.t(270, yr + 41, 'otro: al revés', 's'));
      h += K.t(70, 180, 'a favor', 's to') + K.t(270, 180, 'en contra', 's tf');
      h += K.f(v.c, K.r(76, 188, 188, 26, 'fc', 6) + K.t(170, 205, 'comprado un lunes: no pesa', 's tm'));
      return h + K.f(v.q, K.t(170, 38, 'si es cierto, ¿creo más o menos?', 's tg'));
    };
    // El plan de una prueba con tres pisos.
    const plan = (v, K) => {
      const piso = R(v.f);
      let h = K.p([[14, 130], [14, 80], [70, 130]], 'fa') + VV.carro(28, 94, { w: 24, tono: 'fg' });
      h += K.r(14, 130, 100, 14, ['fc', 'fg', 'ff'][piso] || 'fc', 3) + K.t(64, 164, ['baldosa', 'madera', 'tapete'][piso] || '', 's');
      h += K.t(170, 18, v.q ? '¿el piso cambia lo que rueda?' : '', 'ta');
      [['cambio', 'el piso'], ['mido', 'los cm que rueda'], ['dejo igual', 'carro, rampa y altura'], ['repito', '4 veces en cada piso']].forEach(([a, b], i) => {
        const y = 32 + i * 42;
        h += K.r(130, y, 202, 36, 'fc d', 8) + K.f(v.k - i, K.r(130, y, 202, 36, i === 3 ? 'fo' : 'fc', 8) + K.t(231, y + 15, a, 's ta') + K.t(231, y + 31, b, 's'));
      });
      return h + K.f(v.x, K.t(64, 188, '¿salió raro?', 's tf'));
    };

    xpDetalla('icf-cn-indaga-1', {
      antes: [
        ['Desde cero: observar, preguntar, probar',
          xpMira('dibujo', 'Empecemos por lo más simple: **observar**, hacerse una **pregunta** y buscar la forma de probarla.', { dib: rebote, v: { a: 0, b: 0, q: 0, e: 0, r: 'observar: mirar con atención' }, alto: 210 }, [
            ['Observar es mirar con atención algo que pasa.', {}],
            ['Valeria suelta un balón blando: casi no rebota.', { a: 1, r: 'rebota poco' }],
            ['Después suelta uno bien inflado: sube mucho más.', { b: 1, r: 'rebota mucho' }],
            ['De ahí sale una pregunta: ¿el aire del balón cambia cuánto rebota?', { q: 1, r: 'una pregunta' }],
            ['Preparar una prueba para responderla se llama hacer un experimento.', { e: 1, r: 'una prueba' }],
            ['El aire sería la causa; el rebote, el efecto: lo que pasa por esa causa.', { r: 'causa: aire. efecto: rebote' }],
          ], 'Se observa, se pregunta y se prueba: un experimento averigua si una causa produce un efecto.'),
          xpHaz('hoja', 'Santiago estudia un balón en el parque. Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['observación', 'pregunta', 'experimento'], meta: [2, 1, 0], paras: [['Lo suelto sobre pasto y sobre cemento desde 1 m y mido'], ['¿El tipo de suelo cambia el rebote?'], ['Noté que en el pasto el balón salta poco']], pista: 'Una frase cuenta algo que se vio, otra duda y otra describe una prueba.' }, 'Primero se nota algo, luego se pregunta y después se arma la prueba.')],
      ],
      luego: {
        'Desde cero: qué es investigar': [['Desde cero: palabras de un informe',
          xpMira('dibujo', 'Lo que se investiga se cuenta en un **informe**. Vas a leer palabras nuevas: vamos una por una.', { dib: plantulas, v: { g: 0, m: 0, d: 0, u: '', t: '' }, alto: 216 }, [
            ['Un informe cuenta qué se preguntó, qué se hizo y qué salió.', {}],
            ['Germinar es que la semilla brote. La planta recién nacida es una plántula.', { g: 1 }],
            ['Estas tres plántulas de lenteja miden 4, 5 y 9 centímetros.', { m: 1 }],
            ['El promedio resume las tres. Primero se suman: 4 más 5 más 9 son 18.', { u: '4 + 5 + 9 = 18' }],
            ['Luego se reparte entre cuántas son: 18 entre 3 son 6 centímetros.', { t: '18 ÷ 3 = 6 cm: el promedio' }],
            ['La masa seca es lo que pesa la planta después de quitarle toda el agua.', { d: 1, u: 'masa seca: sin el agua', t: '' }],
            ['Una variedad es otra clase de la misma planta, como otra clase de lenteja.', { t: 'otra variedad: otra clase' }],
          ], 'El promedio resume varias medidas: se suman y se reparte la suma entre cuántas son.'),
          xpHaz('casillas', 'Tres plántulas miden **7, 8 y 12** cm.', { filas: [{ tex: 'suma de las tres', r: '27 cm' }, { tex: 'promedio', r: '9 cm' }], fichas: ['27 cm', '9 cm', '12 cm', '3 cm', '8 cm'], pista: 'Primero junta las tres medidas; después reparte esa suma entre el número de plántulas.' }, '$7 + 8 + 12 = 27$ y $27 \\div 3 = 9$ cm.')]],
        'Los nombres de las variables': [['Paso a paso: repartir los papeles',
          xpMira('dibujo', 'Repartamos los **tres papeles** en un experimento nuevo: un carrito que baja por una **rampa**, una tabla inclinada.', { dib: papeles, v: { h: 20, c: 0, d: 0, m: 0, g: 0, p: '' }, alto: 224 }, [
            ['Nicolás pregunta: ¿la altura de la rampa cambia lo lejos que rueda un carro?', {}],
            ['Primero: ¿qué cambia él a propósito? La altura: 10, 20 y 30 centímetros.', { c: 1, h: 30 }],
            ['Segundo: ¿qué mide después de soltarlo? La distancia que rueda.', { d: 150, m: 1 }],
            ['También puede contar otro resultado: los segundos que tarda en parar.', { p: 'también se mide: los segundos' }],
            ['Tercero: ¿qué deja igual? El mismo carrito y el mismo piso.', { g: 1 }],
            ['Truco: lo que se escoge antes, se cambia; lo que se lee después, se mide.', { h: 10, d: 50 }],
          ], 'Se cambia a propósito una cosa; lo que resulta se mide; lo demás se deja igual.'),
          xpHaz('hoja', '¿El largo de las alas de un avión de papel cambia lo lejos que vuela? Pon cada papel.', { modo: 'margen', rotulos: ['la cambia', 'la mide', 'la deja igual'], meta: [2, 1, 0], paras: [['La clase de papel de los aviones'], ['Los metros que vuela cada avión'], ['El largo de las alas']], pista: 'Mira qué se quiere probar, qué se averigua al lanzar y qué no debe estorbar.' }, 'Las alas se cambian, los metros se miden y el papel queda igual.')]],
        'Una hipótesis se puede tumbar': [['Paso a paso: las partes del informe',
          xpMira('dibujo', 'Un informe tiene **cuatro partes** que no se deben confundir. Probemos con clavos de hierro que se **oxidan**.', { dib: partes, v: { k: 0, c: 0, h: 0 }, alto: 206 }, [
            ['Oxidarse es cubrirse de esa capa café que le sale al hierro.', {}],
            ['La pregunta abre el trabajo: todavía no afirma nada.', { k: 1 }],
            ['La hipótesis es lo que se espera. Se escribe antes de probar.', { k: 2 }],
            ['El resultado es lo que se vio y se contó: un dato.', { c: 1, k: 3 }],
            ['La conclusión se piensa al final, mirando los resultados.', { k: 4 }],
            ['Pistas: pregunta con signos, hipótesis en futuro, resultado con números.', { h: 1 }],
          ], 'La pregunta abre, la hipótesis predice, el resultado es lo medido y la conclusión lo interpreta.'),
          xpHaz('hoja', 'Otro informe, de un carrito y una rampa. Pon al margen qué parte es cada oración.', { modo: 'margen', rotulos: ['resultado', 'conclusión', 'hipótesis', 'pregunta'], meta: [0, 3, 1, 2], paras: [['Desde 30 cm el carrito rodó 150 cm'], ['¿La altura cambia lo que rueda?'], ['En esta prueba, más alto fue más lejos'], ['Si subo la rampa, rodará más']], pista: 'Una trae signos de pregunta, otra una medida, otra habla en futuro y otra resume lo visto.' }, 'Medida: resultado. Signos: pregunta. Resumen: conclusión. Futuro: hipótesis.')],
        ['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es mostrar que es falsa con algo que **sí está escrito** en el informe.', { dib: desmentir, v: { k: 0, f: '', t: 0 }, alto: 204 }, [
            ['Vamos a revisar un informe sobre aguacates, oración por oración.', {}],
            ['Primera: se guardaron 8 aguacates verdes, 4 de ellos en bolsa de papel.', { k: 1 }],
            ['Segunda y tercera: la cocina era la misma y los de bolsa maduraron antes.', { k: 3 }],
            ['Alguien afirma que estaban en cocinas distintas. ¿Será cierto?', { f: '«estaban en cocinas distintas»' }],
            ['Busca su tema, la cocina. La segunda dice que era la misma: desmentida.', { t: 2 }],
            ['Otra: «ninguno maduró». La desmiente la tercera, que habla de madurar.', { f: '«ningún aguacate maduró»', t: 3 }],
          ], 'Toma la palabra clave de la afirmación, busca la oración que habla de eso y mira si dice lo contrario.'),
          xpHaz('hoja', 'Frase falsa: «La rampa se cambió en cada lanzamiento». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El carrito se lanzó tres veces desde cada altura'], ['Siempre se usó la misma tabla como rampa'], ['Desde más alto, el carrito rodó más'], ['La distancia se midió con una cinta']], pista: 'La palabra clave es la rampa: busca la oración que habla de ella.' }, 'Si siempre se usó la misma tabla, la rampa no cambió.')]],
        'Más difícil: el grupo de control': [['Paso a paso: lo dice o se deduce',
          xpMira('dibujo', 'Con un informe, una afirmación puede estar en **tres escalones**. **Deducir** es sacar algo que no está escrito, uniendo datos.', { dib: escalones, v: { t: 0, a: 0, b: 0, c: 0, n: '' }, alto: 200 }, [
            ['Usemos la tabla de un carrito: altura de la rampa y lo que rodó.', {}],
            ['Desde 10, 20 y 30 centímetros rodó 40, 80 y 120 centímetros.', { t: 1 }],
            ['Lo dice: «desde 20 rodó 80». Está en la tabla tal cual.', { a: 1 }],
            ['Se deduce: «a más altura, más lejos». Nadie lo escribió, pero se ve.', { b: 1 }],
            ['Ni lo dice ni se deduce: «un carro pesado llega más lejos». El peso no se cambió.', { c: 1 }],
            ['Tampoco se sabe qué pasa desde 3 metros: nadie probó tan alto.', { n: '¿y desde 3 metros?' }],
          ], 'Lo dice: está escrito. Se deduce: sale de juntar datos. Lo que no se probó, no se sabe.'),
          xpHaz('hoja', 'Clavos, día 2: había óxido en **5** clavos con sal y en **1** sin sal. Pon el escalón de cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no se sabe'], meta: [2, 0, 1], paras: [['En agua caliente se oxidarían igual'], ['Un clavo sin sal ya tenía óxido'], ['Con sal hubo más clavos oxidados']], pista: 'Mira si está escrito, si sale de comparar los dos números o si nadie lo probó.' }, 'El agua caliente no se probó; el clavo sin sal está escrito; «más con sal» sale de comparar.')],
        ['Paso a paso: pesar cada dato',
          xpMira('dibujo', 'Una conclusión se pone a prueba **pesando datos**, como en una balanza: unos la apoyan, otros la debilitan y otros no cuentan.', { dib: balanza, v: { t: 0, a: 0, b: 0, c: 0, q: 0 }, alto: 218 }, [
            ['La conclusión que vamos a pesar es: con más aire, el balón rebota más.', {}],
            ['Con más aire subió 90 cm y con menos, 50. Apoya: pesa a favor.', { a: 1, t: 16 }],
            ['Otro balón con más aire rebotó menos. Debilita: pesa en contra.', { b: 1, t: 4 }],
            ['El balón se compró un lunes. No habla del aire ni del rebote: no pesa.', { c: 1 }],
            ['Truco: imagina que el dato es cierto. ¿Crees más, menos o igual?', { q: 1 }],
          ], 'Apoya si te hace creer más, debilita si te hace creer menos y no pesa si no cambia nada.'),
          xpHaz('hoja', 'Conclusión: «la sal hace que el hierro se oxide antes». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El informe se escribió a lápiz'], ['En otros 20 clavos, los de sal fueron primero'], ['Con otro hierro, la sal no adelantó nada']], pista: 'Supón que cada dato es cierto y mira si la conclusión queda más firme o más débil.' }, 'El lápiz no importa; los 20 clavos apoyan; el otro hierro debilita.')],
        ['Paso a paso: diseñar y repetir',
          xpMira('dibujo', '**Diseñar** es decidir el plan **antes** de empezar. Armemos uno para saber si el **piso** cambia lo que rueda un carrito.', { dib: plan, v: { f: 0, k: 0, q: 0, x: 0 }, alto: 200 }, [
            ['La pregunta: ¿el piso cambia lo que rueda el carrito?', { q: 1 }],
            ['Cambio el piso, baldosa, madera o tapete, y mido los centímetros.', { k: 2, f: 1 }],
            ['Dejo igual el carrito, la rampa y la altura desde donde lo suelto.', { k: 3, f: 2 }],
            ['Una sola prueba puede salir rara: un empujón sin querer la daña.', { x: 1 }],
            ['Por eso en cada piso se prueba 4 veces y se saca el promedio.', { k: 4, x: 0 }],
            ['Si algo más cambiara entre pisos, no sabrías a qué se debe la diferencia.', { f: 0 }],
            ['Disolverse es deshacerse en el agua hasta no verse, como el azúcar en el tinto.', {}],
          ], 'El plan: una cosa que cambio, una que mido, las demás iguales y cada prueba repetida.'),
          xpHaz('casillas', '¿Un paracaídas de juguete más **grande** tarda más en caer? Arma el plan.', { filas: [{ tex: 'lo que cambio', r: 'el tamaño' }, { tex: 'lo que mido', r: 'el tiempo' }, { tex: 'lo que dejo igual', r: 'la altura' }], fichas: ['el tamaño', 'el tiempo', 'la altura', 'mi opinión', 'el gusto'], pista: 'Una cosa la escoges distinta, otra la lees en el reloj y otra no debe estorbar.' }, 'Cambia el tamaño, se mide el tiempo y todos caen desde la misma altura.')],
        ['Errores al armar experimentos',
          xpMira('dibujo', 'Antes del examen, mira **tres errores** que dañan un experimento. Búscalos paso por paso.', { dib: malBien([['cambiar piso y altura', 'cambiar solo el piso'], ['solo con bolsa', 'con bolsa y sin ella'], ['medir una sola vez', 'repetir y promediar']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: cambiar dos cosas a la vez, como el piso y también la altura.', { f1: 1 }],
            ['Así no se sabe cuál de las dos movió el resultado.', {}],
            ['Error 2: no tener con qué comparar, como guardar todo en bolsa.', { f2: 1 }],
            ['Error 3: medir una sola vez y creerle sin revisar.', { f3: 1 }],
            ['Para cazarlos, mira en cada paso en qué se diferencian los grupos.', {}],
          ], 'Entre los grupos solo puede ser distinto lo que se prueba; además hay que comparar y repetir.'),
          xpHaz('hoja', '¿La bolsa de papel madura antes el aguacate? Toca el paso que **daña** la prueba.', { modo: 'toca', meta: [2], paras: [['Compra 6 aguacates verdes el mismo día'], ['Mete 3 en bolsa de papel y deja 3 afuera'], ['Pone la bolsa junto a la estufa y los otros en la nevera'], ['Cada día anota cuáles están blandos']], pista: 'Busca el paso donde los dos grupos dejan de ser iguales en algo que no es la bolsa.' }, 'El lugar también cambiaría: no se sabría si fue la bolsa o el calor.')]],
      },
      practica: {
        'Paso a paso: repartir los papeles': ['genero-o-cita'],
        'Paso a paso: las partes del informe': ['pista-tipo'],
        'Paso a paso: desmentir con una oración': ['descarta-prueba'],
        'Paso a paso: lo dice o se deduce': ['dice-deduce'],
        'Paso a paso: pesar cada dato': ['balanza-tesis'],
        'Paso a paso: diseñar y repetir': ['completa-solucion'],
        'Errores al armar experimentos': ['caza-error'],
      },
      cierre: 'Pregunta e hipótesis antes de medir; cambia una sola cosa, compara, repite y concluye solo lo que los datos muestran.',
    });
  }

  // ============================================================================================= 2 · datos y conclusiones
  {
    // Tres baldes que se llenan con una llave.
    const baldes = (v, K) => {
      const llave = R(v.m);
      let h = K.t(170, 20, llave ? 'cambio cuánto abro la llave' : 'cambio el color del balde', 'ta');
      [[60, v.a, v.x, 'ff'], [170, v.b, v.y, 'fa'], [280, v.c, v.z, 'fo']].forEach(([x, t, et, cls], i) => {
        h += K.p([[x - 34, 64], [x + 34, 64], [x + 26, 130], [x - 26, 130]], llave ? 'fc' : cls) + K.r(x - 24, 96, 48, 32, 'fa', 3);
        if (llave) h += K.r(x - 3 - i * 2, 34, 6 + i * 4, 30, 'fa', 2);
        h += K.t(x, 150, et, 's') + K.t(x, 172, t, 'b ta');
      });
      return h + K.t(170, 200, v.r || '', 's to');
    };
    // Bloques: una base de 3 y sus múltiplos.
    const veces = (v, K) => {
      let h = K.t(170, 18, v.r || '', 'ta') + K.l(20, 162, 320, 162, 'lm');
      [3, 6, 9, 12].forEach((n, i) => {
        const x = 56 + i * 76;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(x - 20, 152 - j * 9, 40, 8, i ? 'fg' : 'fa', 2);
        h += K.f(v.n - i, g + K.t(x, 180, n, '') + (i ? K.t(x, 152 - n * 9 + 2, `× ${i + 1}`, 's tg') : ''));
      });
      return h;
    };
    // Reloj de arena y sus dos series de datos.
    const arena = (v, K) => {
      const arenas = ['fG', 'fF', 'fo'][R(v.c)] || 'fG';
      let h = K.p([[28, 34], [86, 34], [57, 90]], 'fc') + K.p([[57, 90], [86, 146], [28, 146]], 'fc') + K.p([[40, 56], [74, 56], [57, 88]], arenas) + K.p([[57, 118], [74, 144], [40, 144]], arenas);
      [[v.a, 12, 'serie 1: color de la arena', 'amarilla, roja y verde', '30, 30 y 30 s'], [v.b, 90, 'serie 2: gramos de arena', '50, 100 y 150 g', '15, 30 y 45 s']].forEach(([f, y, t, d, r]) => {
        h += K.r(108, y, 226, 66, 'fc d', 8) + K.f(f, K.r(108, y, 226, 66, 'fc', 8) + K.t(221, y + 18, t, 's ta') + K.t(221, y + 38, d, 's') + K.t(221, y + 57, r, 's tg'));
      });
      return h + K.t(170, 180, v.t || '', 's to') + K.t(170, 200, v.u || '', 's to');
    };
    // Tres columnas: antes de medir, al medir y después.
    const momentos = (v, K) => {
      let h = K.ar(14, 28, 326, 28, 'lm');
      [['antes de medir', v.a, ['la gruesa', 'tardará', 'más'], 'hipótesis', 'fg'], ['al medir', v.b, ['fina: 28 s', 'gruesa:', '41 s'], 'dato', 'fa'], ['después', v.c, ['el grosor', 'cambia el', 'tiempo'], 'conclusión', 'fo']].forEach(([t, f, l, n, cls], i) => {
        const x = 62 + i * 108;
        h += K.t(x, 18, t, 's tm') + K.r(x - 50, 42, 100, 78, 'fc d', 8);
        h += K.f(f, K.r(x - 50, 42, 100, 78, cls, 8) + l.map((s, j) => K.t(x, 63 + j * 21, s, 's')).join('') + K.t(x, 142, n, ''));
      });
      return h + K.f(v.p, K.t(170, 172, '«tardará», futuro: es hipótesis', 's tg'));
    };
    // La sombra de un palo a lo largo del día y los cinco pasos.
    const sombra = (v, K) => {
      let h = K.l(8, 146, 172, 146, 'lm') + K.c(v.x, 28 + Math.abs(v.x - 95) * 0.35, 13, 'fG') + K.r(92, 84, 6, 62, 'fa', 2);
      h += K.l(95, 149, 95 + v.l, 149, 'lg gr') + K.t(90, 172, v.t || '', 's tg');
      ['1. pregunta', '2. hipótesis', '3. diseño', '4. medir', '5. concluir'].forEach((s, i) => {
        const y = 10 + i * 34;
        h += K.r(190, y, 140, 28, 'fc d', 8) + K.f(v.k - i, K.r(190, y, 140, 28, R(v.k) === i + 1 ? 'fa' : 'fc', 8) + K.t(260, y + 19, s, 's'));
      });
      return h;
    };
    // «Nada influye» frente a tres relojes.
    const tumbar = (v, K) => {
      let h = K.r(8, 12, 164, 38, 'fc', 14) + K.t(90, 36, '«nada influye»', '') + K.f(v.o, K.l(20, 18, 160, 44, 'lf gr'));
      [[v.x, 'repite: «casi igual»', 'ff'], [v.y, 'un dato: «50 g, 15 s»', 'ff'], [v.z, 'la tumba: «sube»', 'fo']].forEach(([f, s, cls], i) => {
        const y = 64 + i * 36;
        h += K.f(f, K.r(8, y, 164, 30, cls, 8) + K.t(90, y + 20, s, 's'));
      });
      h += K.l(188, 150, 330, 150, 'lm');
      [['50 g', 15], ['100 g', 30], ['150 g', 45]].forEach(([g, s], i) => {
        const x = 210 + i * 50, alto = s * 2 * v.a;
        h += K.r(x - 16, 150 - alto, 32, alto, 'fg', 3) + K.t(x, 168, g, 's') + K.f(v.a, K.t(x, 142 - alto, `${s} s`, 's ta'));
      });
      return h;
    };
    // Dos pares de relojes: cuántas cosas cambian.
    const pares = (v, K) => {
      let h = '';
      [[6, 'par A', v.a, [['fina', 'gruesa', 1], ['100 g', '100 g', 0], ['chico', 'chico', 0]], '1 diferencia: sirve'], [174, 'par B', v.b, [['gruesa', 'fina', 1], ['100 g', '100 g', 0], ['grande', 'chico', 1]], '2 diferencias: no']].forEach(([x, t, f, filas, fin], i) => {
        h += K.r(x, 6, 160, 112, 'fc d', 10) + K.t(x + 80, 24, t, 'ta');
        ['arena', 'cantidad', 'hueco'].forEach((n, j) => {
          const y = 50 + j * 26, [a, b, d] = filas[j];
          h += K.f(f, (v.c > 0.5 && d ? K.r(x + 58, y - 16, 98, 23, i ? 'ff' : 'fo', 6) : '') + K.t(x + 6, y, n, 's tm', 'start') + K.t(x + 82, y, a, 's') + K.t(x + 130, y, b, 's'));
        });
        h += K.f(v.c, K.t(x + 80, 138, fin, i ? 's tf' : 's to'));
      });
      return h + K.t(170, 162, v.r || '', 's ta');
    };
    // Un tanque que se llena a ritmo parejo.
    const tanque = (v, K) => {
      const alto = v.l / 55 * 130;
      let h = K.r(20, 20, 80, 130, 'fc', 6) + K.r(22, 150 - alto, 76, alto, 'fa', 3) + K.t(60, 170, `${R(v.l)} L`, 'ta');
      h += K.f(v.o, K.l(14, 20, 106, 20, 'lf gr') + K.t(60, 14, 'cabe 55 L', 's tf'));
      ['0 min: 15 L', '1 min: 19 L', '2 min: 23 L', '3 min: 27 L'].forEach((s, i) => { h += K.f(v.k - i, K.t(150, 36 + i * 22, s, 's', 'start')); });
      return h + K.t(220, 134, v.r || '', 's ta') + K.t(220, 156, v.s || '', 's tg') + K.t(220, 178, v.u || '', 's to');
    };
    // Una máquina que llena botellas: tiempo proporcional.
    const botellas = (v, K) => {
      let h = '';
      [3, 6, 9, 15].forEach((n, i) => {
        const y = 14 + i * 30;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(16 + j * 13, y + 5, 9, 18, 'fa', 3) + K.r(18 + j * 13, y, 5, 6, 'fa', 1);
        h += K.f(v.k - i, g + K.t(326, y + 18, `${n * 2} s`, i === 3 ? 'tg' : 'ta', 'end') + (n < 15 ? K.t(240, y + 18, `${n} botellas`, 's tm') : K.t(240, y + 18, '15', 's tm')));
      });
      return h + K.t(170, 150, v.r || '', 's ta') + K.t(170, 174, v.q || '', 's to');
    };

    xpDetalla('icf-cn-indaga-2', {
      antes: [
        ['Desde cero: ¿influye o no influye?',
          xpMira('dibujo', 'Una **variable** es algo que puede **cambiar**: un color, un largo, un tiempo. Se dice que **influye** si al moverla cambia el resultado.', { dib: baldes, v: { m: 0, a: '', b: '', c: '', x: 'rojo', y: 'azul', z: 'verde', r: '' }, alto: 208 }, [
            ['Vamos a cronometrar cuánto tarda en llenarse un balde.', {}],
            ['Primero cambio solo el color. Tarda 40, 40 y 40 segundos.', { a: '40 s', b: '40 s', c: '40 s' }],
            ['El tiempo quedó igual: el color no influye en el llenado.', { r: 'el color no influye' }],
            ['Ahora abro más la llave cada vez: 40, 30 y 20 segundos.', { m: 1, x: 'poco', y: 'medio', z: 'mucho', b: '30 s', c: '20 s', r: '' }],
            ['El tiempo bajó cada vez: abrir la llave sí influye. El tiempo disminuye.', { r: 'abrir más: el tiempo disminuye' }],
            ['Si el resultado creciera cada vez, se diría que aumenta.', { r: 'si creciera: aumenta' }],
          ], 'Influye si el resultado cambia cuando mueves la variable; si queda igual, no influye.'),
          xpHaz('casillas', 'Cada lista es un resultado mientras una variable iba **subiendo**. ¿Qué le pasó?', { filas: [{ tex: '7, 7 y 7', r: 'no cambia' }, { tex: '12, 15 y 19', r: 'aumenta' }, { tex: '50, 41 y 33', r: 'disminuye' }], fichas: ['no cambia', 'aumenta', 'disminuye', 'se duplica'], pista: 'Lee cada lista de izquierda a derecha: ¿los números suben, bajan o siguen iguales?' }, 'Iguales: no cambia. Cada vez más: aumenta. Cada vez menos: disminuye.')],
      ],
      luego: {
        'Desde cero: qué es un dato': [['Desde cero: doble, triple y cuádruple',
          xpMira('dibujo', 'Para comparar dos datos también se pregunta **cuántas veces** creció uno. Hay palabras para eso.', { dib: veces, v: { n: 1, r: '¿cuántas veces creció?' }, alto: 190 }, [
            ['No basta decir que creció: a veces importa cuántas veces.', {}],
            ['Partimos de un dato base: una torre de 3 bloques.', { r: 'base: 3' }],
            ['Duplicar es multiplicar por 2: de 3 se pasa a 6.', { n: 2, r: 'duplicar: 3 × 2 = 6' }],
            ['Triplicar es multiplicar por 3: de 3 se pasa a 9.', { n: 3, r: 'triplicar: 3 × 3 = 9' }],
            ['Cuadruplicar es multiplicar por 4: de 3 se pasa a 12.', { n: 4, r: 'cuadruplicar: 3 × 4 = 12' }],
            ['Para saber las veces, divide el nuevo entre el viejo: 12 entre 3 son 4.', { r: '12 ÷ 3 = 4 veces' }],
          ], 'Duplicar: por 2. Triplicar: por 3. Cuadruplicar: por 4. Las veces = dato nuevo ÷ dato viejo.'),
          xpHaz('casillas', 'Compara el número nuevo con el viejo y pon qué le pasó.', { filas: [{ tex: 'de $6$ a $12$', r: 'se duplicó' }, { tex: 'de $5$ a $15$', r: 'se triplicó' }, { tex: 'de $2$ a $8$', r: 'se cuadruplicó' }], fichas: ['se duplicó', 'se triplicó', 'se cuadruplicó', 'sumó 6'], pista: 'Divide el segundo número entre el primero y mira cuántas veces salió.' }, '$12 \\div 6 = 2$, $15 \\div 5 = 3$ y $8 \\div 2 = 4$.')]],
        'Leer la tendencia': [['Paso a paso: leer dos series',
          xpMira('dibujo', 'Una **serie** es un grupo de pruebas donde se mueve **una sola variable**. Mira un **reloj de arena** casero.', { dib: arena, v: { a: 0, b: 0, c: 0, t: '', u: '' }, alto: 208 }, [
            ['La arena cae por un hueco y se cronometra cuánto tarda.', {}],
            ['Serie 1: se cambia el color. Tarda 30, 30 y 30 segundos.', { a: 1, c: 1 }],
            ['Conclusión 1: al cambiar el color, el tiempo no cambia.', { t: 'otro color: el tiempo no cambia', c: 2 }],
            ['Serie 2: se echan 50, 100 y 150 g. Tarda 15, 30 y 45 segundos.', { b: 1, c: 0 }],
            ['Conclusión 2: al echar más arena, el tiempo aumenta.', { u: 'más arena: el tiempo aumenta' }],
            ['De 50 a 150 g es el triple, y de 15 a 45 s también. Haz las dos cuentas.', { t: '150 ÷ 50 = 3', u: '45 ÷ 15 = 3' }],
          ], 'Lee cada serie por separado y, para decir cuántas veces creció algo, haz su propia división.'),
          xpHaz('casillas', 'En una olla, **200, 400 y 600** mL de agua tardan **4, 6 y 8** minutos en hervir.', { filas: [{ tex: 'agua: de 200 a 600', r: '× 3' }, { tex: 'tiempo: de 4 a 8', r: '× 2' }, { tex: 'con más agua, el tiempo', r: 'aumenta' }], fichas: ['× 3', '× 2', 'aumenta', '× 4', 'no cambia'], pista: 'Divide cada dato final entre el inicial: el agua por un lado y el tiempo por el otro.' }, '$600 \\div 200 = 3$ y $8 \\div 4 = 2$: el tiempo aumenta, pero no igual que el agua.')]],
        'Qué se puede concluir': [['Paso a paso: dato, hipótesis, conclusión',
          xpMira('dibujo', 'En un informe hay tres clases de oración. Se distinguen preguntando **cuándo** se pudo decir cada una.', { dib: momentos, v: { a: 0, b: 0, c: 0, p: 0 }, alto: 184 }, [
            ['Ahora se compara arena fina con arena gruesa en el mismo reloj.', {}],
            ['Antes de medir: «la gruesa tardará más». Es una hipótesis.', { a: 1 }],
            ['Al medir: «la fina tardó 28 s y la gruesa 41». Son datos.', { b: 1 }],
            ['Después: «el grosor del grano cambia el tiempo». Es una conclusión.', { c: 1 }],
            ['Palabras como «tardará» o «debería» delatan una hipótesis.', { p: 1 }],
            ['Un número leído en un aparato es dato; la idea que junta datos, conclusión.', {}],
          ], 'Antes de medir: hipótesis. Lo leído en el aparato: dato. La idea que junta los datos: conclusión.'),
          xpHaz('hoja', 'Se estudia la sombra de un palo. Pon qué clase de oración es cada una.', { modo: 'margen', rotulos: ['dato', 'hipótesis', 'conclusión'], meta: [1, 2, 0], paras: [['Al mediodía la sombra debería ser más corta'], ['En general, la hora cambia el largo de la sombra'], ['A las 12 la sombra midió 20 cm']], pista: 'Mira cuál se dijo antes de medir, cuál trae una medida y cuál resume todo.' }, '«Debería» es hipótesis; la idea general es conclusión; los 20 cm son un dato.')],
        ['Paso a paso: el orden del método',
          xpMira('dibujo', 'Una investigación sigue un **orden**, llamado **método**: cada paso necesita lo que dejó el anterior.', { dib: sombra, v: { k: 0, x: 45, l: 55, t: '' }, alto: 184 }, [
            ['El tema de hoy: la sombra que hace un palo clavado en el patio.', {}],
            ['Uno, la pregunta: ¿la hora cambia el largo de la sombra?', { k: 1 }],
            ['Dos, la hipótesis: al mediodía la sombra será más corta.', { k: 2, x: 95, l: 8 }],
            ['Tres, el diseño: el mismo palo, en el mismo sitio, a varias horas.', { k: 3 }],
            ['Cuatro, medir: se anota la sombra por la mañana, al mediodía y de tarde.', { k: 4, x: 45, l: 55, t: '9 a. m.' }],
            ['Cinco, concluir: se comparan las medidas y se responde la pregunta.', { k: 5, x: 145, l: -50, t: '3 p. m.' }],
          ], 'Preguntar, suponer, diseñar, medir y concluir: no se puede medir sin saber antes qué se cambia.'),
          xpHaz('hoja', 'Estudio: ¿el piso cambia el rebote de una pelota? Pon el **orden** de cada acción.', { modo: 'margen', rotulos: ['1.º', '2.º', '3.º', '4.º'], meta: [2, 0, 3, 1], paras: [['Soltar la pelota en cada piso y medir'], ['Preguntarse si el piso cambia el rebote'], ['Comparar las alturas y responder'], ['Decidir que siempre se suelta desde 1 m']], pista: 'Piensa qué necesitas tener antes de poder medir y antes de poder comparar.' }, 'Preguntar, diseñar la prueba, medir y comparar para responder.')],
        ['Paso a paso: responder «nada influye»',
          xpMira('dibujo', 'A veces alguien concluye que **nada influye**. Para mostrarle que se equivoca, hay que escoger bien la frase.', { dib: tumbar, v: { a: 0, x: 0, y: 0, z: 0, o: 0 }, alto: 178 }, [
            ['Mateo mira el reloj de arena y dice: «aquí nada influye».', {}],
            ['Miremos los datos: con 50, 100 y 150 g tardó 15, 30 y 45 s.', { a: 1 }],
            ['Repetir lo que dijo Mateo no sirve: eso no lo desmiente.', { x: 1 }],
            ['Un dato suelto, «con 50 g tardó 15 s», no compara nada: tampoco lo desmiente.', { y: 1 }],
            ['Lo tumba un cambio claro: «con más arena, siempre tardó más».', { z: 1 }],
            ['Basta una variable que cambie el resultado siempre hacia el mismo lado.', { o: 1 }],
          ], 'Para tumbar «nada influye», muestra una variable que cambie el resultado siempre en el mismo sentido.'),
          xpHaz('hoja', 'Juan dice: «el sol no cambia nada al secar ropa». Toca la frase que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['Juan está seguro de que el sol no cambia nada'], ['Toda la ropa se lavó con el mismo jabón'], ['Los cuatro días, la ropa al sol secó antes que a la sombra'], ['Toda la ropa tendida era de algodón']], pista: 'Busca la frase donde, al cambiar el sol, el resultado cambia.' }, 'Al sol siempre secó antes: el sol sí influye.')]],
        'Repetir y medir bien': [['Paso a paso: una prueba que aísla',
          xpMira('dibujo', '**Aislar** una variable es lograr que sea **la única** que cambia entre las pruebas que comparas.', { dib: pares, v: { a: 0, b: 0, c: 0, r: '' }, alto: 170 }, [
            ['Quiero probar solamente si el grosor de la arena cambia el tiempo.', {}],
            ['Par A: igual cantidad e igual hueco; una arena fina y otra gruesa.', { a: 1 }],
            ['Par B: arena gruesa por un hueco grande y fina por uno chico.', { b: 1 }],
            ['Cuenta las diferencias de cada par: en A hay una; en B hay dos.', { c: 1 }],
            ['En B, si cambia el tiempo, no se sabe si fue la arena o el hueco.', { r: 'B mezcla dos variables' }],
          ], 'Una prueba sirve para estudiar una variable solo si esa es la única distinta.'),
          xpHaz('hoja', 'Quieres probar solo la **hora** en el largo de una sombra. Toca las **dos** pruebas que sirven.', { modo: 'toca', meta: [0, 2], paras: [['Mismo palo y mismo patio, a las 8 y a las 11'], ['Palo largo a las 8 y palo corto a las 12'], ['Un palo en un solo sitio, a cuatro horas distintas'], ['A las 9 en el patio y a las 4 sobre un techo inclinado']], pista: 'En cada prueba cuenta qué cambia además de la hora.' }, 'Sirven las que dejan igual el palo y el sitio, y solo cambian la hora.')]],
        'Más difícil: ir juntos no es causar': [['Paso a paso: predecir a ritmo parejo',
          xpMira('dibujo', '**Predecir** es calcular un dato que aún no se mide. Sirve si el cambio es **constante**: lo mismo cada vez.', { dib: tanque, v: { l: 15, k: 0, o: 0, r: '', s: '', u: '' }, alto: 188 }, [
            ['Un tanque tenía 15 litros cuando abrieron la llave.', {}],
            ['En los minutos 0, 1, 2 y 3 tenía 15, 19, 23 y 27 litros.', { k: 4, l: 27 }],
            ['Restas: sube 4, 4 y 4. Es constante; si fuera irregular, sería variable.', { r: 'sube 4 L cada minuto' }],
            ['Minuto 6: al comienzo súmale 6 veces 4. Primero 6 por 4, que es 24.', { s: '6 × 4 = 24', r: '¿y en el minuto 6?' }],
            ['Después 15 más 24: en el minuto 6 habrá 39 litros.', { l: 39, s: '15 + 24 = 39 L' }],
            ['El ritmo tiene límite: con 55 litros se llena y no sube más.', { o: 1, l: 55, r: 'tope: 55 L', s: '' }],
            ['En la estufa pasa igual: junto al mar, el agua hierve cerca de 100 °C y no se calienta más.', { r: 'el agua hierve', s: 'cerca de 100 °C', u: 'y ahí se queda' }],
          ], 'Ritmo parejo: al dato inicial súmale minutos × cambio por minuto. Y mira hasta dónde puede seguir.'),
          xpHaz('casillas', 'Una vela mide **18 cm** al encenderla y pierde **2 cm** cada hora.', { filas: [{ tex: 'altura a las 4 horas', r: '10 cm' }, { tex: 'se acaba a las', r: '9 horas' }], fichas: ['10 cm', '9 horas', '8 cm', '26 cm', '18 horas'], pista: 'Calcula cuánto pierde en 4 horas y réstalo. Para el final, mira cuántas veces caben 2 en 18.' }, 'En 4 horas pierde $4 \\times 2 = 8$ cm y quedan $18 - 8 = 10$. Dura $18 \\div 2 = 9$ horas.')],
        ['Paso a paso: ¿es proporcional?',
          xpMira('dibujo', 'Ya viste la relación **directa**: si una cantidad se **duplica**, la otra también. A eso se le llama ser **proporcional**.', { dib: botellas, v: { k: 0, r: '', q: '' }, alto: 186 }, [
            ['Una máquina llena botellas. Medimos cuántos segundos tarda.', { r: 'botellas y segundos' }],
            ['Llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s.', { k: 3 }],
            ['Doble de botellas, doble de tiempo: siempre son 2 s por botella.', { r: 'siempre 2 s por botella' }],
            ['Para 15 botellas: 15 es 5 veces 3, así que son 5 veces 6 s: 30 s.', { k: 4, r: '15 = 5 × 3, y 5 × 6 = 30 s' }],
            ['No sumes de a ojo: de 9 a 15 hay 6 botellas más, que piden 12 s más.', { q: '18 + 12 = 30 s' }],
            ['El tanque no era así: a los 3 min tenía 27 L y a los 6, 39 L, no el doble.', { r: 'el tanque no es proporcional' }],
          ], 'Si es proporcional, halla cuántas veces creció una cantidad y multiplica la otra por lo mismo.'),
          xpHaz('casillas', 'Una llave da **5 L en 2 minutos**, de forma proporcional.', { filas: [{ tex: 'tiempo para 20 L', r: '8 min' }, { tex: 'litros en 6 min', r: '15 L' }], fichas: ['8 min', '15 L', '17 min', '9 L', '24 min'], pista: 'Mira cuántas veces creció el dato que te dan y haz crecer el otro igual.' }, '20 L son 4 veces 5: $4 \\times 2 = 8$ min. 6 min son 3 veces 2: $3 \\times 5 = 15$ L.')],
        ['Errores al sacar conclusiones',
          xpMira('dibujo', 'Antes del examen, **tres errores** que se repiten al calcular y al concluir.', { dib: malBien([['8 cuadernos: 12 000', '4 × 6 000 = 24 000'], ['el tanque no se llena', 'vale hasta llenarse'], ['siempre pasa así', 'pasó en lo medido']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', {}],
            ['Error 1: sumar 6 000 una sola vez más y decir 12 000, sin mirar cuántas veces creció.', { f1: 1 }],
            ['8 es 4 veces 2: se paga 4 veces 6 000, o sea 24 000.', {}],
            ['Error 2: alargar una tendencia sin límite, como un tanque sin fondo.', { f2: 1 }],
            ['Error 3: decir «siempre» cuando solo se midieron unos casos.', { f3: 1 }],
          ], 'Revisa cuántas veces creció, hasta dónde vale la tendencia y qué se midió de verdad.'),
          xpHaz('hoja', 'Una impresora sacó **10** hojas en 30 s y **30** hojas en 90 s. Toca las **dos** conclusiones bien hechas.', { modo: 'toca', meta: [0, 2], paras: [['Para 20 hojas gastaría unos 60 s'], ['Dentro de diez años seguirá igual de rápida'], ['En lo medido, gastó 3 s por hoja'], ['Es rápida porque es nueva']], pista: 'Descarta lo que habla del futuro lejano o de una causa que nadie probó.' }, 'Son 3 s por hoja y $20 \\times 3 = 60$ s; los años y la causa no se midieron.')]],
      },
      practica: {
        'Paso a paso: leer dos series': ['ajusta-alcance'],
        'Paso a paso: dato, hipótesis, conclusión': ['pinta-tipos'],
        'Paso a paso: el orden del método': ['pasos-del-proceso'],
        'Paso a paso: responder «nada influye»': ['comprueba-apuesta'],
        'Paso a paso: una prueba que aísla': ['genero-o-cita'],
        'Paso a paso: predecir a ritmo parejo': ['completa-solucion'],
        'Errores al sacar conclusiones': ['caza-error'],
      },
      cierre: 'Lee cada serie, compara cuántas veces cambió, concluye solo lo medido y revisa hasta dónde vale la tendencia.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-materia.js
// Lecciones muy detalladas del mundo «icf-cn-materia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Materia y Mezclas», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color, segundo renglón?].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 34, alto = paso - 6, y0 = o.y || 8;
    let h = '';
    filas.forEach(([k, s, f, s2], i) => {
      const y = y0 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8);
      h += K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + (s2 ? K.t(170, y + alto / 2 - 3, s, 's') + K.t(170, y + alto / 2 + 12, s2, 's') : K.t(170, y + alto / 2 + 4, s, 's')));
    });
    return h;
  };
  // Un vaso: borde, líquido, puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0, fondo = 0, tono = 'fa') => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, tono, 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 24), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };

  // ================================================================================== 1 · estados y propiedades
  {
    // Balanza, cubito y termómetro.
    const tresMedidas = (v, K) => {
      let h = '';
      [[10, 'masa'], [120, 'volumen'], [230, 'temperatura']].forEach(([x, s]) => { h += K.r(x, 10, 100, 142, 'fc d', 10) + K.t(x + 50, 30, s, 'ta'); });
      h += K.f(v.m, K.r(36, 62, 48, 28, 'fg', 5) + K.r(22, 92, 76, 8, 'fz', 3) + K.r(34, 100, 52, 20, 'fa', 5) + K.t(60, 142, 'gramos: g', 's'));
      h += K.f(v.u, K.p([[150, 70], [180, 70], [180, 100], [150, 100]], 'fa') + K.p([[150, 70], [162, 58], [192, 58], [180, 70]], 'fa') + K.p([[180, 70], [192, 58], [192, 88], [180, 100]], 'fa') + K.t(170, 142, 'cm³', 's'));
      h += K.f(v.u - 1, K.t(170, 120, 'lado: 1 cm', 's tm'));
      h += K.f(v.t, K.r(273, 46, 14, 62, 'fc', 7) + K.r(276, 76, 8, 38, 'fF', 3) + K.c(280, 116, 11, 'fF') + K.t(280, 142, 'grados: °C', 's'));
      return h + K.f(v.r, K.t(170, 176, 'masa, espacio y qué tan caliente', 's tg'));
    };
    // Los tres estados y una olla que hierve.
    const estados = (v, K) => {
      let h = '';
      [[10, 'sólido'], [120, 'líquido'], [230, 'gas']].forEach(([x, s], i) => {
        h += K.r(x, 28, 100, 80, 'fn', 8) + K.t(x + 50, 18, s, 'ta');
        let d = '';
        if (i === 0) for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) d += K.c(x + 26 + a * 12, 72 + b * 12, 5.5, 'fA');
        if (i === 1) d += VV.particulas(x + 5, 66, 90, 40, 18, { r: 5.5, a: 8, t: 1.6, semilla: 4, tono: 'fA' });
        if (i === 2) d += VV.particulas(x + 5, 33, 90, 70, 8, { r: 5.5, a: 28, t: 0.7, semilla: 9, tono: 'fA' });
        h += K.f(v.k - i, d);
      });
      h += K.f(v.d, K.r(100, 120, 140, 78, 'fn', 8) + K.t(52, 156, 'olla que', 's') + K.t(52, 172, 'hierve', 's') + VV.particulas(108, 168, 124, 28, 14, { r: 5, a: 7, semilla: 2, tono: 'fA' }));
      return h + K.f(v.d - 1, VV.particulas(108, 124, 124, 36, 4, { r: 5, a: 18, t: 0.7, semilla: 8, tono: 'fG' }) + K.t(290, 156, 'líquido', 's ta') + K.t(290, 172, 'y gas', 's tg'));
    };
    // Dos columnas de cambios: físico y químico.
    const cambios = (v, K) => {
      let h = K.r(8, 8, 158, 42, 'fc d', 8) + K.r(174, 8, 158, 42, 'fc d', 8);
      h += K.f(v.a, K.r(8, 8, 158, 42, 'fa', 8) + K.t(87, 25, 'físico', 's') + K.t(87, 42, 'la misma sustancia', 's'));
      h += K.f(v.c, K.r(174, 8, 158, 42, 'ff', 8) + K.t(253, 25, 'químico', 's') + K.t(253, 42, 'sustancias nuevas', 's'));
      h += K.f(v.b, `<path class="xl la gr" d="M46 90 Q87 56 128 90"/>` + K.t(87, 110, 'estirar un caucho', 's') + K.t(87, 127, 'sigue siendo caucho', 's ta'));
      h += K.f(v.d, `<ellipse class="xf fc" cx="253" cy="76" rx="40" ry="17"/>` + K.c(253, 76, 10, 'fG') + K.t(253, 110, 'fritar un huevo', 's') + K.t(253, 127, 'ya son otras', 's tf'));
      return h + K.f(v.e, K.p([[46, 150], [78, 144], [70, 168]], 'fa') + K.p([[90, 146], [118, 158], [88, 170]], 'fa') + K.t(224, 155, 'vidrio roto: sigue', 's') + K.t(224, 171, 'siendo vidrio', 's'));
    };
    // Tres oraciones de un párrafo y el oficio de cada una.
    const porque = (v, K) => {
      let h = '';
      [['Al salir del río, Ana sintió frío.', '', 'b', 'dato'], ['El agua de su piel, al evaporarse,', 'toma energía de la piel.', 'c', 'causa'], ['Por eso un trapo húmedo refresca', 'una frente caliente.', 'd', 'otro caso']].forEach(([a, b, k, r], i) => {
        const y = 8 + i * 52;
        h += K.r(8, y, 254, 44, 'fc d', 8) + K.f(v.a, b ? K.t(135, y + 19, a, 's') + K.t(135, y + 35, b, 's') : K.t(135, y + 27, a, 's'));
        h += K.f(v[k], K.r(268, y + 8, 68, 28, k === 'c' ? 'fo' : 'fz', 8) + K.t(302, y + 27, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 184, '¿por qué? busca la causa', 's tg'));
    };
    // Tres datos y la palabra que sale de cada comparación.
    const ajustar = (v, K) => {
      let h = '';
      [8, 72, 136].forEach(y => { h += K.r(8, y, 324, 56, 'fc d', 10); });
      h += K.f(v.a, K.t(112, 30, 'sopa: 20 °C, luego 60 °C', 's') + K.t(112, 50, '4 minutos después', 's tm') + K.r(232, 20, 92, 32, 'ff', 8) + K.t(278, 40, 'subió', 's'));
      h += K.f(v.b, K.t(112, 94, 'miel, 10 cm³: 14 g', 's tg') + K.t(112, 114, 'agua, 10 cm³: 10 g', 's ta'));
      h += K.f(v.c, K.r(232, 84, 92, 32, 'fg', 8) + K.t(278, 104, 'más densa', 's'));
      h += K.f(v.d, K.t(112, 158, 'hielo al sol: 50 g', 's') + K.t(112, 178, 'luego quedan 20 g', 's tm') + K.r(232, 148, 92, 32, 'fa', 8) + K.t(278, 168, 'bajó', 's'));
      return h + K.f(v.e, K.t(170, 212, 'cada palabra sale de comparar', 's to'));
    };
    // Dos jeringas tapadas: aire y agua.
    const jeringas = (v, K) => {
      const jeringa = (x, baja, gas) => {
        const top = 66 + baja;
        let s = K.r(x - 30, 46, 60, 104, 'fn', 6) + K.r(x - 27, top + 8, 54, 139 - top, gas ? 'fc' : 'fa', 3) + K.r(x - 27, top, 54, 8, 'fz', 2) + K.r(x - 4, top - 28, 8, 28, 'fz', 2) + K.r(x - 20, top - 36, 40, 8, 'fz', 3) + K.r(x - 10, 150, 20, 8, 'fF', 3);
        if (gas) s += VV.particulas(x - 24, top + 10, 48, 135 - top, 8, { r: 4, a: 8, semilla: 5, tono: 'fA' });
        else for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) s += K.c(x - 20 + i * 10, top + 15 + j * 10, 4.5, 'fA');
        return s;
      };
      let h = K.f(v.a, K.t(170, 18, '¿se aprietan igual?', 's tg'));
      h += K.f(v.b, jeringa(90, 44 * v.c, true) + jeringa(250, 3 * v.d, false) + K.t(90, 176, 'aire', '') + K.t(250, 176, 'agua', ''));
      h += K.f(v.c, K.t(90, 195, 'baja bastante', 's tg')) + K.f(v.d, K.t(250, 195, 'casi no baja', 's tf'));
      return h + K.f(v.e, K.t(170, 216, 'la frase queda desmentida', 's to'));
    };
    // 45 g repartidos en 50 cubitos.
    const vela = (v, K) => {
      let h = K.f(v.a, K.t(170, 20, 'vela: 45 g en 50 cm³', 'tg'));
      for (let k = 0; k < 50; k++) {
        const x = 51 + (k % 10) * 24, y = 32 + Math.floor(k / 10) * 18;
        h += K.r(x, y, 22, 16, 'fc', 3) + K.r(x, y + 16 - 14.4 * v.b, 22, 14.4 * v.b, 'fg', 2);
      }
      h += K.f(v.c, K.t(170, 140, 'en cada cm³: 0.9 g', 's tg'));
      h += K.f(v.d, K.r(40, 150, 260, 54, 'fn', 8) + K.r(43, 168, 254, 33, 'fa', 5) + K.t(236, 190, 'agua: 1 g/cm³', 's'));
      return h + K.f(v.e, K.r(70, 160, 56, 18, 'fg', 6) + K.t(170, 222, '0.9 es menor que 1: flota', 's to'));
    };

    xpDetalla('icf-cn-materia-1', {
      antes: [
        ['Desde cero: masa, volumen y temperatura',
          xpMira('dibujo', 'Antes de empezar, tres palabras que se usan para medir las cosas: **masa**, **volumen** y **temperatura**.', { dib: tresMedidas, v: { m: 0, u: 0, t: 0, r: 0 }, alto: 188 }, [
            ['A una misma cosa se le pueden hacer tres preguntas muy distintas.', {}],
            ['Masa: cuánta cosa hay en un objeto. Se mide con una balanza, en gramos, g.', { m: 1 }],
            ['Volumen: cuánto espacio ocupa. Se puede medir en centímetros cúbicos, cm³.', { u: 1 }],
            ['Un centímetro cúbico es el espacio de un cubito de 1 cm de lado.', { u: 2 }],
            ['Temperatura: qué tan caliente está algo. Se mide en grados Celsius, °C.', { t: 1 }],
            ['Una no reemplaza a otra: algo grande y frío puede tener poca masa.', { r: 1 }],
          ], 'Masa en gramos, volumen en cm³ y temperatura en °C: tres medidas distintas.'),
          xpHaz('hoja', 'Pon al margen qué se está midiendo en cada frase.', { modo: 'margen', rotulos: ['volumen', 'masa', 'temperatura'], meta: [1, 2, 0], paras: [['Una panela marca 450 g en la balanza'], ['Un jarabe está a 18 °C'], ['Una caja ocupa 300 cm³']], pista: 'Mira la unidad que acompaña a cada número.' }, 'Gramos: masa. Grados: temperatura. Centímetros cúbicos: volumen.')],
      ],
      luego: {
        'Partículas': [
          ['Paso a paso: cada estado y sus partículas',
            xpMira('dibujo', 'Una misma materia puede estar **sólida**, **líquida** o **gaseosa**: son sus **estados**. Míralos despacio.', { dib: estados, v: { k: 0, d: 0 }, alto: 206 }, [
              ['Los círculos son partículas: así se dibujan, porque son demasiado pequeñas para verlas.', {}],
              ['Sólido: están juntas y cada una vibra en su puesto. Conserva su forma.', { k: 1 }],
              ['Líquido: siguen juntas, pero resbalan. Toma la forma del vaso.', { k: 2 }],
              ['Gas: están lejos y libres. Se riega por todo el recipiente.', { k: 3 }],
              ['A veces hay dos estados a la vez. En una olla que hierve hay líquido.', { d: 1 }],
              ['Y también gas: unas resbalan juntas y otras ya vuelan separadas.', { d: 2 }],
            ], 'Sólido: vibran en su puesto. Líquido: resbalan. Gas: libres. En un cambio pueden convivir dos.'),
            xpHaz('hoja', 'Pon al margen el estado de cada cosa.', { modo: 'margen', rotulos: ['gas', 'líquido', 'sólido'], meta: [2, 0, 1], paras: [['Un anillo guardado en un cajón'], ['El aire encerrado en un balón'], ['La leche quieta en una jarra']], pista: 'Pregunta cuál conserva su forma, cuál toma la del recipiente y cuál lo llena todo.' }, 'El anillo es sólido, el aire es gas y la leche es líquida.')],
          ['Paso a paso: cambio físico o químico',
            xpMira('dibujo', 'Las cosas cambian de dos maneras: con un cambio **físico** o con un cambio **químico**.', { dib: cambios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 182 }, [
              ['Una sustancia es una clase de materia, como el agua, la sal o el cobre.', {}],
              ['Cambio físico: cambia la forma o el estado, pero la sustancia sigue siendo la misma.', { a: 1 }],
              ['Estiras un caucho: cambia de forma y sigue siendo caucho. Es físico.', { b: 1 }],
              ['Cambio químico: aparecen sustancias nuevas, distintas de las del comienzo.', { c: 1 }],
              ['Al fritar un huevo, sus sustancias se transforman en otras. Es químico.', { d: 1 }],
              ['No basta que se vea distinto: un vidrio roto sigue siendo vidrio.', { e: 1 }],
            ], 'Pregunta decisiva: al final, ¿es la misma sustancia? Sí: físico. No, hay otras: químico.'),
            xpHaz('hoja', 'Toca los **dos** cambios **químicos**.', { modo: 'toca', meta: [1, 3], paras: [['Una olla de aluminio se abolla'], ['La leche olvidada fuera de la nevera se agria'], ['Se moldea una figura de plastilina'], ['La masa de un pan se hornea y se dora']], pista: 'En cada caso pregunta si al final hay una sustancia distinta o solo otra forma.' }, 'La leche agria y el pan dorado tienen sustancias nuevas; abollar y moldear solo cambian la forma.')],
        ],
        'El tramo plano': [['Paso a paso: la oración que dice por qué',
          xpMira('dibujo', 'Un **párrafo** es un bloque de texto y cada **oración** termina en punto. No todas hacen lo mismo.', { dib: porque, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 194 }, [
            ['A veces piden la oración que explica por qué pasa algo.', {}],
            ['Mira este párrafo corto, de tres oraciones, sobre una tarde en el río.', { a: 1 }],
            ['La primera cuenta lo que pasó. Es un dato: no dice la causa.', { b: 1 }],
            ['La segunda dice la causa: para evaporarse, o sea pasar a gas, toma energía.', { c: 1 }],
            ['La tercera lleva la idea a otro caso. Tampoco es la explicación.', { d: 1 }],
            ['Pregunta «¿por qué?» y quédate con la oración que responde.', { e: 1 }],
          ], 'La oración que explica da la causa; las otras cuentan un dato o aplican la idea.'),
          xpHaz('hoja', 'Toca la oración que explica **por qué** se infló el globo.', { modo: 'toca', meta: [1], paras: [['Una botella con un globo en la boca se metió en agua caliente'], ['El aire caliente se mueve más, ocupa más espacio y empuja el globo'], ['El globo era rojo y quedó inflado un rato']], pista: 'Descarta lo que solo cuenta qué se hizo o cómo se veía.' }, 'La causa es el aire caliente, que necesita más espacio.')]],
        'Densidad': [['Paso a paso: ajustar una frase a los datos',
          xpMira('dibujo', 'Una frase sobre un experimento solo puede decir lo que sus **datos** muestran. Vamos a completar tres.', { dib: ajustar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Primero se leen los datos; después se escoge la palabra que encaja.', {}],
            ['Una sopa marca 20 °C y luego 60: la temperatura subió.', { a: 1 }],
            ['Para comparar densidades, toma el mismo volumen: 10 cm³ de cada líquido.', { b: 1 }],
            ['La miel tiene 14 g y el agua 10: la miel es más densa.', { c: 1 }],
            ['Un hielo al sol pasa de 50 g a 20 g: la cantidad de hielo bajó.', { d: 1 }],
            ['Subió, más densa, bajó: cada palabra salió de comparar dos datos.', { e: 1 }],
          ], 'Compara dos datos y elige la palabra: subió, bajó o no cambió; más, igual o menos.'),
          xpHaz('hoja', 'En 10 cm³: alcohol 8 g y agua 10 g. Un agua pasó de 15 a 40 °C. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [1, 2], paras: [['El alcohol es más denso que el agua'], ['La temperatura del agua subió 25 grados'], ['En igual volumen, el alcohol tiene menos masa'], ['El agua llegó a hervir junto al mar']], pista: 'Resta las temperaturas y compara los gramos de los dos líquidos.' }, '$40 - 15 = 25$, y 8 g son menos que 10 g en el mismo volumen.')]],
        'Más difícil: evaporar no es hervir': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar con un hecho que una frase es falsa. Probemos con dos **jeringas**.', { dib: jeringas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Vamos a poner a prueba una frase y buscar un hecho que choque con ella.', {}],
              ['Frase: «el aire y el agua se aprietan igual». La palabra clave es apretar.', { a: 1 }],
              ['Dos jeringas tapadas, con aire y con agua. Se empuja el émbolo, la parte móvil.', { b: 1 }],
              ['Con aire, el émbolo baja: entre las partículas del gas queda mucho espacio.', { c: 1 }],
              ['Con agua casi no se mueve: sus partículas ya están muy juntas.', { d: 1 }],
              ['El hecho «el agua casi no se deja apretar» tumba la frase.', { e: 1 }],
            ], 'Para desmentir: toma la palabra clave y busca un hecho sobre eso que diga lo contrario.'),
            xpHaz('hoja', 'Frase falsa: «un sólido toma la forma del vaso». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El jugo se puede pasar de un vaso a otro'], ['Una piedra conserva su forma al meterla en un vaso'], ['Hay vasos de vidrio y de plástico']], pista: 'Busca el hecho que no puede ser cierto al mismo tiempo que la frase.' }, 'La piedra es un sólido y no tomó la forma del vaso.')],
          ['Paso a paso: calcular una densidad',
            xpMira('dibujo', 'La **densidad** es la masa que le toca a cada cm³. Se calcula **dividiendo**: masa entre volumen.', { dib: vela, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 230 }, [
              ['Su unidad es g/cm³, que se lee gramos por cada centímetro cúbico.', {}],
              ['Una vela tiene 45 g de masa y ocupa 50 cm³.', { a: 1 }],
              ['Dividir es repartir en partes iguales: 45 gramos entre 50 cubitos.', { b: 1 }],
              ['A cada cubito le tocan 0.9 gramos: su densidad es 0.9 g/cm³.', { c: 1 }, '$45 \\div 50 = 0.9$'],
              ['El agua tiene 1 g/cm³: contra ese número se compara.', { d: 1 }],
              ['0.9 es menor que 1, así que flota. Lo que pasa de 1 se hunde.', { e: 1 }],
            ], 'Densidad: masa entre volumen. Menor que la del agua, flota; mayor, se hunde.'),
            xpHaz('dibujo', 'Un bloque ocupa **40 cm³**. Pon la **masa** que le da una densidad de **2 g/cm³**.', { dib: (v, K) => K.r(110, 24, 120, 74, 'fa', 8) + K.t(170, 56, '40 cm³', 'b') + K.t(170, 84, `${R(v.m)} g`, 'b tg') + K.r(90, 102, 160, 8, 'fz', 3) + K.t(170, 134, 'densidad que se busca: 2 g/cm³', 's tm'), v: { m: 10 }, metas: { m: 80 }, alto: 200,
              manijas: [{ k: 'm', min: 10, max: 150, paso: 10, et: 'masa (g)' }], pista: 'Cada uno de los 40 cubitos debe recibir los mismos gramos que pide la densidad.' }, '$80 \\div 40 = 2$ g/cm³, más que el agua: ese bloque se hunde.')],
          ['Errores sobre la materia',
            xpMira('dibujo', 'Antes del final, mira **cuatro errores** muy comunes sobre la materia y sus cambios.', { dib: (v, K) => malBien([['la partícula crece', 'cambia la separación'], ['el vapor desaparece', 'pasa al aire'], ['más espacio, más masa', 'son cosas distintas'], ['tapado gana materia', 'nada entra ni sale']])(v, K) + K.f(v.w, K.t(170, 196, 'el agua, al congelarse, ocupa más', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, w: 0 }, alto: 208 }, [
              ['Error 1: creer que al calentar cada partícula crece. Cambia la separación.', { f1: 1 }],
              ['Error 2: creer que lo evaporado desaparece. Pasó al aire como gas.', { f2: 1 }],
              ['Error 3: creer que ocupar más es tener más masa. Una almohada esponjada pesa igual.', { f3: 1 }],
              ['Error 4: creer que un frasco tapado gana materia al calentarlo. Nada entra ni sale.', { f4: 1 }],
              ['Un dato especial: el agua, al congelarse, ocupa un poco más de espacio.', { w: 1 }],
            ], 'Masa y volumen son distintos: sin que nada entre ni salga, la masa se queda igual.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una bolsa cerrada con 200 g de mantequilla sigue en 200 g al derretirse'], ['Al calentar un clavo, cada partícula se agranda'], ['Cuando un trapo se seca, su agua sigue existiendo, repartida en el aire'], ['Calentar un frasco tapado le agrega materia']], pista: 'Revisa si algo entra o sale, y qué les pasa de verdad a las partículas.' }, 'Cerrada, la masa no cambia; lo evaporado sigue existiendo en el aire.')],
        ],
      },
      practica: {
        'Paso a paso: cada estado y sus partículas': ['pista-tipo'],
        'Paso a paso: cambio físico o químico': ['genero-o-cita'],
        'Paso a paso: la oración que dice por qué': ['comprueba-apuesta'],
        'Paso a paso: ajustar una frase a los datos': ['ajusta-alcance'],
        'Paso a paso: desmentir una frase': ['descarta-prueba'],
        'Paso a paso: calcular una densidad': ['completa-solucion'],
        'Errores sobre la materia': ['caza-error'],
      },
      cierre: 'El estado depende del movimiento; en lo físico la sustancia sigue; al cambiar de estado hay tramo plano; densidad: masa entre volumen.',
    });
  }

  // ====================================================================================== 2 · mezclas y separación
  {
    // Un vinagre y un bronce parejos, y dos mezclas con partes.
    const parejas = (v, K) => {
      let h = '';
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 92, 'fc d', 10) + K.f(f, K.r(x, y, 158, 92, 'fc', 10) + dib + K.t(x + 79, y + 82, rot, 's'));
      h += caja(8, 8, v.a, 'vinagre: homogénea', vaso(K, 54, 16, 66, 50, 0.75));
      h += caja(174, 8, v.b, 'bronce: homogénea', K.r(224, 20, 58, 44, 'fg', 6));
      let ar = vaso(K, 54, 112, 66, 52, 0.75, 0, 0);
      [[68, 138], [84, 150], [100, 134], [74, 154], [104, 152]].forEach(([x, y]) => { ar += K.c(x, y, 5, 'fo'); });
      h += caja(8, 106, v.c, 'caldo con arvejas', ar);
      let gr = '';
      for (let i = 0; i < 12; i++) gr += i % 2 ? K.c(210 + (i % 6) * 17, 128 + Math.floor(i / 6) * 24, 7, 'fz') : K.r(204 + (i % 6) * 17, 122 + Math.floor(i / 6) * 24, 12, 12, 'fg', 4);
      h += caja(174, 106, v.d, 'café y maíz en grano', gr);
      return h + K.f(v.e, K.t(170, 216, 'pareja no quiere decir pura', 's tg'));
    };
    // Cada método con la diferencia que usa.
    const metodoProp = (v, K) => {
      let h = K.t(68, 18, 'mezcla', 's tm') + K.t(172, 18, 'diferencia', 's tm') + K.t(274, 18, 'método', 's tm');
      [['a', 'hierro en harina', 'lo atrae', 'imán'], ['b', 'semillas en jugo', 'tamaño', 'filtro o colador'], ['c', 'vinagre y aceite', 'densidad', 'decantación'], ['d', 'agua y metanol', 'hervor', 'destilación']].forEach(([k, caso, dif, met], i) => {
        const y = 26 + i * 40;
        h += K.r(8, y, 120, 32, 'fc d', 8) + K.r(134, y, 76, 32, 'fc d', 8) + K.r(216, y, 116, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 120, 32, 'fc', 8) + K.t(68, y + 20, caso, 's') + K.r(134, y, 76, 32, 'fg', 8) + K.t(172, y + 20, dif, 's') + K.r(216, y, 116, 32, 'fo', 8) + K.t(274, y + 20, met, 's'));
      });
      return h + K.f(v.e, K.t(170, 204, 'metanol: 65 °C · agua: 100 °C', 's ta'));
    };
    // Un relato con palabras guía.
    const relato = (v, K) => {
      let h = '';
      [['a', 'Primero', 'se cuela: salen las piedras'], ['b', 'Después', 'reposa: el barro baja'], ['c', 'Luego', 'el agua clara pasa a otro balde'], ['d', 'Al final', 'esa agua se hierve']].forEach(([k, g, s], i) => {
        const y = 10 + i * 42;
        h += K.r(8, y, 78, 34, 'fc d', 8) + K.r(92, y, 240, 34, 'fc d', 8) + K.f(v[k], K.r(8, y, 78, 34, 'fg', 8) + K.t(47, y + 22, g, 's') + K.r(92, y, 240, 34, 'fa', 8) + K.t(212, y + 22, s, 's'));
        if (i) h += K.f(v[k], K.ar(47, y - 8, 47, y, 'lg'));
      });
      return h + K.f(v.e, K.t(170, 196, 'cada paso necesita el anterior', 's to'));
    };
    // Tres escalones.
    const escalones = (v, K) => {
      let h = K.r(8, 8, 324, 46, 'fc d', 10) + K.f(v.a, K.t(170, 27, 'había 100 g de mezcla', 's') + K.t(170, 45, 'el imán sacó 30 g de hierro', 's'));
      [['b', 'lo dice', '«salieron 30 g de hierro»', 'fo'], ['c', 'se deduce', '«quedaron 70 g»', 'fg'], ['d', 'ni dice ni deja ver', '«el hierro era nuevo»', 'ff']].forEach(([k, r, s, f], i) => {
        const y = 64 + i * 46;
        h += K.r(8, y, 132, 38, 'fc d', 8) + K.r(146, y, 186, 38, 'fc d', 8) + K.f(v[k], K.r(8, y, 132, 38, f, 8) + K.r(146, y, 186, 38, 'fc', 8) + K.t(239, y + 24, s, 's')) + K.t(74, y + 24, r, 's');
      });
      return h + K.f(v.e, K.t(170, 216, 'deducir no es imaginar', 's to'));
    };
    // Balanza de una idea con tres datos.
    const balanzaAceite = (v, K) => {
      const g = v.d * 4 - v.c * 10;   // el contraejemplo pesa más que un caso a favor
      let h = K.f(v.b, K.r(30, 8, 280, 30, 'fg', 8) + K.t(170, 28, '«el aceite siempre queda debajo»', 's'));
      h += K.l(80, 82 + g, 260, 82 - g, 'gr') + K.p([[156, 122], [184, 122], [170, 84]], 'fz');
      h += K.f(v.a, K.t(80, 60 + g, 'apoya', 's to') + K.t(260, 60 - g, 'debilita', 's tf'));
      h += K.f(v.c, K.r(180, 130, 152, 40, 'ff', 8) + K.t(256, 147, 'el aceite de cocina', 's') + K.t(256, 163, 'quedó arriba', 's'));
      h += K.f(v.d, K.r(8, 130, 152, 40, 'fo', 8) + K.t(84, 147, 'el aceite de clavo', 's') + K.t(84, 163, 'quedó debajo', 's'));
      return h + K.f(v.e, K.r(70, 180, 200, 30, 'fc', 8) + K.t(170, 200, '«era amarillo»: no pesa', 's tm'));
    };
    // 15 g de azúcar en 285 g de agua.
    const parte = (v, K) => {
      let h = K.f(v.a, K.r(20, 40, 15, 40, 'fg', 3) + K.r(35, 40, 285, 40, 'fa', 3) + K.t(20, 30, 'azúcar: 15 g', 's tg', 'start') + K.t(220, 30, 'agua: 285 g', 's ta'));
      h += K.f(v.b, K.cota(20, 98, 320, 98, 'en total: 300 g', 'to'));
      h += K.f(v.c, K.t(170, 146, '15 ÷ 300 = 0.05', 'b tg'));
      h += K.f(v.d, K.t(170, 176, '0.05 × 100 = 5 %', 'b to'));
      return h + K.f(v.e, K.t(170, 204, '5 g en cada 100 g de mezcla', 's tm'));
    };

    xpDetalla('icf-cn-materia-2', {
      antes: [
        ['Desde cero: las propiedades son pistas',
          xpMira('dibujo', 'Para separar cosas revueltas hay que conocer sus **propiedades**: lo que se puede observar o medir de cada una.', { dib: renglones([['a', 'color y olor: se notan sin aparatos', 'fc'], ['b', 'imán: atrae el hierro, no la madera', 'fz'], ['c', 'densidad: decide qué queda encima', 'fg'], ['d', 'ebullición: a qué temperatura hierve', 'ff'], ['e', 'disolverse: repartirse sin verse', 'fa']], { paso: 38 }), v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Una propiedad es una seña que ayuda a distinguir una sustancia de otra.', { a: 1 }],
            ['Otra seña: un imán atrae el hierro, pero no atrae la madera.', { b: 1 }],
            ['Densidad es la masa de cada cm³: lo menos denso tiende a quedar arriba.', { c: 1 }],
            ['Temperatura de ebullición: a la que hierve. El agua, a 100 °C junto al mar.', { d: 1 }],
            ['Disolverse es repartirse en un líquido hasta no ver granos, como la sal.', { e: 1 }],
          ], 'Cada sustancia tiene sus señas: color, imán, densidad, hervor y si se disuelve.'),
          xpHaz('hoja', 'Pon al margen lo que le pasa a cada cosa.', { modo: 'margen', rotulos: ['se disuelve', 'lo atrae el imán', 'flota en agua'], meta: [1, 2, 0], paras: [['Una puntilla de hierro'], ['Un corcho'], ['Una cucharada de azúcar revuelta en agua']], pista: 'Imagina cada cosa cerca de un imán y dentro de un vaso de agua.' }, 'La puntilla es atraída, el corcho flota y el azúcar se disuelve.')],
      ],
      luego: {
        'Mezcla o compuesto': [['Paso a paso: pareja o con partes',
          xpMira('dibujo', 'Una mezcla es **homogénea** si se ve igual en todas partes, y **heterogénea** si se distinguen sus partes.', { dib: parejas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Una sola pregunta decide: mirando de cerca, ¿todo se ve igual?', {}],
            ['Vinagre: agua y ácido acético. Se ve igual en todas partes: homogénea.', { a: 1 }],
            ['Bronce: cobre y estaño fundidos juntos. También se ve parejo: homogénea.', { b: 1 }],
            ['Un caldo con arvejas deja ver las arvejas aparte: heterogénea.', { c: 1 }],
            ['Granos de café y de maíz revueltos se distinguen uno por uno: heterogénea.', { d: 1 }],
            ['Homogénea no quiere decir pura: puede llevar varias sustancias.', { e: 1 }],
          ], 'Si todo se ve igual, homogénea; si se distinguen partes, heterogénea.'),
          xpHaz('hoja', 'Toca las **dos** mezclas **heterogéneas**.', { modo: 'toca', meta: [1, 3], paras: [['Alcohol antiséptico: alcohol y agua'], ['Una mazamorra con granos de maíz'], ['Agua de panela colada, con todo disuelto'], ['Una caja con tornillos y tuercas']], pista: 'Pregunta en cuáles podrías señalar una parte distinta de otra.' }, 'En la mazamorra y en la caja se ven las partes; las otras dos se ven parejas.')]],
        'Busca la diferencia': [['Paso a paso: cada método y su propiedad',
          xpMira('dibujo', 'Cada método usa **una diferencia** entre las sustancias. Primero la encuentras y después eliges el método.', { dib: metodoProp, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['La pregunta es siempre: ¿en qué se diferencia una cosa de la otra?', {}],
            ['Limaduras de hierro en harina: al hierro lo atrae el imán.', { a: 1 }],
            ['Semillas en un jugo: son grandes y no se disuelven. Se filtran o cuelan.', { b: 1 }],
            ['Vinagre y aceite no se mezclan: quedan en capas según su densidad. Se decantan.', { c: 1 }],
            ['Agua y metanol hierven a temperaturas distintas: se destilan.', { d: 1 }],
            ['Al destilar, el primer vapor trae sobre todo lo que hierve antes: metanol.', { e: 1 }],
          ], 'Imán: atracción. Filtro: tamaño. Decantación: densidad. Destilación: temperatura de ebullición.'),
          xpHaz('hoja', 'Pon al margen la **diferencia** que usarías para separar cada mezcla.', { modo: 'margen', rotulos: ['densidad', 'atracción del imán', 'tamaño de los trozos'], meta: [2, 1, 0], paras: [['Cáscaras sueltas en una aromática'], ['Grapas de acero regadas entre granos de arroz'], ['Petróleo que flota sobre el agua de un tanque']], pista: 'Imagina cómo sacarías una cosa sin la otra.' }, 'Las cáscaras se cuelan por tamaño, las grapas salen con imán y el petróleo flota.')]],
        'Más difícil: separar en varios pasos': [
          ['Paso a paso: seguir el orden de un relato',
            xpMira('dibujo', 'Un relato de laboratorio marca el orden con **palabras guía**: primero, después, luego y al final.', { dib: relato, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Hay un balde con agua, piedras y barro, y se limpia por pasos.', {}],
              ['«Primero» abre la historia: se cuela y salen las piedras.', { a: 1 }],
              ['«Después»: se deja quieto el balde y el barro baja al fondo.', { b: 1 }],
              ['«Luego»: con cuidado se pasa el agua clara a otro balde.', { c: 1 }],
              ['«Al final»: esa agua se hierve para matar microbios.', { d: 1 }],
              ['Revisa la lógica: no se pasa el agua clara antes de que repose.', { e: 1 }],
            ], 'Busca las palabras guía y comprueba que cada paso se pueda hacer solo después del anterior.'),
            xpHaz('hoja', 'Pon al margen el orden para preparar un café colado.', { modo: 'margen', rotulos: ['primero', 'segundo', 'tercero'], meta: [2, 0, 1], paras: [['Se bota el residuo que quedó en el filtro'], ['Se muele el grano tostado'], ['Se pasa agua caliente por el café molido']], pista: 'Pregunta qué se necesita tener antes de hacer cada cosa.' }, 'Moler, pasar el agua y, de último, botar el residuo.')],
          ['Paso a paso: lo dice o se deduce',
            xpMira('dibujo', 'Hay tres escalones: lo que un texto **dice**, lo que **se deduce** de él, y lo que **ni dice ni deja deducir**.', { dib: escalones, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
              ['Texto: había 100 g de mezcla y el imán sacó 30 g de hierro.', { a: 1 }],
              ['«Salieron 30 g de hierro» está escrito en el texto: lo dice.', { b: 1 }],
              ['«Quedaron 70 g» no está escrito, pero sale de restar 30 a 100.', { c: 1 }, '$100 - 30 = 70$'],
              ['De la edad del hierro no hay nada: ni está escrito ni se puede calcular.', { d: 1 }],
              ['Se deduce solo lo que los datos obligan a pensar. Imaginar no cuenta.', { e: 1 }],
            ], 'Dice: está escrito. Deduce: sale de unir datos. Ni lo uno ni lo otro: no hay de dónde.'),
            xpHaz('hoja', 'Texto: «En 10 cm³, un aceite tiene 9 g y el agua, 10 g». Pon cada frase en su escalón.', { modo: 'margen', rotulos: ['se deduce', 'lo dice', 'ni lo uno ni lo otro'], meta: [1, 0, 2], paras: [['En 10 cm³, el agua tiene 10 g'], ['El aceite es menos denso que el agua'], ['El aceite era de girasol']], pista: 'Mira cuál se puede señalar en el texto y cuál sale de comparar.' }, 'La primera está escrita, la segunda sale de comparar 9 con 10 y la tercera no aparece.')],
          ['Paso a paso: apoya, debilita o no pesa',
            xpMira('dibujo', 'Un dato **apoya** una afirmación si la hace más creíble, la **debilita** si va en contra, o **no pesa**.', { dib: balanzaAceite, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
              ['Imagina una balanza: cada dato inclina un lado o ninguno.', { a: 1 }],
              ['Afirmación a prueba: «el aceite siempre queda debajo del agua».', { b: 1 }],
              ['«El aceite de cocina quedó arriba»: va en contra, la debilita.', { c: 1 }],
              ['«El aceite de clavo quedó debajo»: es un caso a favor, la apoya algo.', { d: 1 }],
              ['Un caso a favor no la prueba entera: ya hubo otro en contra.', {}],
              ['«El aceite era amarillo»: no dice dónde quedó. No pesa.', { e: 1 }],
            ], 'Supón que el dato es cierto y pregunta: ¿la afirmación gana, pierde o queda igual?'),
            xpHaz('hoja', 'Afirmación: «todos los metales se pegan al imán». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El trozo de hierro medía 5 cm'], ['Diez puntillas de hierro se pegaron'], ['Un alambre de cobre no se pegó']], pista: 'Pregunta si cada dato habla de pegarse o no pegarse.' }, 'El largo no pesa; las puntillas la apoyan y el cobre la debilita.')],
          ['Paso a paso: qué parte del total',
            xpMira('dibujo', 'Un **porcentaje**, %, dice cuántos gramos de cada **100 gramos de mezcla** son de una sustancia.', { dib: parte, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['Se calcula en tres pasos: total, división y multiplicar por cien.', {}],
              ['Se disuelven 15 g de azúcar en 285 g de agua.', { a: 1 }],
              ['Paso 1, el total: 15 más 285 son 300 gramos.', { b: 1 }, '$15 + 285 = 300$'],
              ['Paso 2: la parte entre el total. 15 entre 300 es 0.05.', { c: 1 }, '$15 \\div 300 = 0.05$'],
              ['Paso 3: por cien. 0.05 por 100 son 5: hay un 5 % de azúcar.', { d: 1 }, '$0.05 \\times 100 = 5$'],
              ['Compruébalo: 5 g por cada 100, tres veces, son los 15 g.', { e: 1 }],
            ], 'Porcentaje: la parte dividida entre el total de la mezcla, por cien.'),
            xpHaz('dibujo', 'Prepara **60 g** de mezcla con **30 %** de sal. Pon cuántos gramos de **sal** lleva.', { dib: (v, K) => K.r(30, 50, 280, 44, 'fa', 3) + K.r(30, 50, v.s * 280 / 60, 44, 'fg', 3) + K.t(30, 38, `sal: ${R(v.s)} g`, 'tg', 'start') + K.t(310, 38, `agua: ${60 - R(v.s)} g`, 'ta', 'end') + K.cota(30, 112, 310, 112, 'mezcla: 60 g', 'tm'), v: { s: 30 }, metas: { s: 18 }, alto: 210,
              manijas: [{ k: 's', min: 0, max: 60, paso: 3, et: 'sal (g)' }], pista: 'Busca primero cuánto es el 10 % de la mezcla y repítelo las veces que haga falta.' }, '$18 \\div 60 = 0.3$, o sea 30 %: lleva 18 g de sal y 42 g de agua.')],
          ['Errores al separar mezclas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes con las mezclas y su separación.', { dib: malBien([['parejo es puro', 'puede ser mezcla'], ['todo metal se pega', 'no todos'], ['dividir entre el agua', 'entre el total'], ['evaporar da agua', 'enfriar el vapor']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo que se ve parejo es una sola sustancia.', { f1: 1 }],
              ['Error 2: creer que cualquier metal se pega. El aluminio y el cobre no.', { f2: 1 }],
              ['Error 3: sacar el porcentaje dividiendo entre el agua y no entre el total.', { f3: 1 }],
              ['Error 4: evaporar a olla abierta y esperar guardar el agua.', { f4: 1 }],
              ['El vapor se va al aire: solo se recupera si se enfría y se recoge.', {}],
            ], 'Revisa qué hay dentro, qué atrae el imán, cuál es el total y adónde va el vapor.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un imán no sirve para sacar alambres de cobre de la arena'], ['Toda mezcla homogénea es una sustancia pura'], ['Con 9 g de sal y 51 g de agua, la sal es el 15 %'], ['Hervir a olla abierta sirve para guardar el agua']], pista: 'Piensa qué atrae el imán y, en la cuenta, suma primero las dos masas.' }, '$9 \\div 60 = 0.15$, que es 15 %, y el cobre no es atraído.')],
        ],
      },
      practica: {
        'Paso a paso: pareja o con partes': ['genero-o-cita'],
        'Paso a paso: cada método y su propiedad': ['voz-de-la-fuente'],
        'Paso a paso: seguir el orden de un relato': ['pasos-del-proceso'],
        'Paso a paso: lo dice o se deduce': ['dice-deduce'],
        'Paso a paso: apoya, debilita o no pesa': ['balanza-tesis'],
        'Paso a paso: qué parte del total': ['completa-solucion'],
        'Errores al separar mezclas': ['caza-error'],
      },
      cierre: 'Busca la diferencia entre las sustancias, elige el método, cuida el orden y calcula la parte sobre el total.',
    });
  }

  // ============================================================================================== 3 · solubilidad
  {
    // Los tres datos de un vaso.
    const datos = (v, K) => {
      let h = vaso(K, 118, 42, 104, 100, 0.68, 0, 0);
      h += K.f(v.a, K.r(8, 20, 92, 46, 'fg', 8) + K.t(54, 39, 'polvo', 's') + K.t(54, 57, '4 g', 's') + K.ar(100, 46, 130, 64, 'lg'));
      h += K.f(v.b, K.r(120, 150, 100, 28, 'fa', 8) + K.t(170, 169, 'agua: 100 g', 's'));
      h += K.f(v.c, K.r(284, 30, 14, 92, 'fc', 7) + K.r(287, 74, 8, 52, 'fF', 3) + K.c(291, 128, 11, 'fF') + K.t(291, 160, '20 °C', 's tf'));
      h += K.f(v.d, K.t(58, 100, 'máximo:', 's tg') + K.t(58, 118, 'lo más', 's tg') + K.t(58, 136, 'que cabe', 's tg'));
      return h + K.f(v.e, K.t(170, 200, 'comparar justo: mismos datos', 's to'));
    };
    // Comienzos de párrafo y preguntas.
    const comienzos = (v, K) => {
      let h = K.t(105, 18, 'comienzo de cada párrafo', 's tm') + K.t(284, 18, 'pregunta', 's tm');
      ['«El bicarbonato se usa…»', '«Para fabricarlo se parte…»', '«Hace un siglo se vendía…»'].forEach((s, i) => {
        const y = 28 + i * 46;
        h += K.r(8, y, 196, 36, 'fc d', 8) + K.f(v.a, K.r(8, y, 196, 36, 'fa', 8) + K.t(106, y + 23, s, 's'));
      });
      h += K.f(v.b, K.r(236, 74, 96, 36, 'fg', 8) + K.t(284, 97, '¿se hace?', 's') + K.ar(232, 92, 208, 92, 'lg gr'));
      h += K.f(v.c, K.r(236, 120, 96, 36, 'fo', 8) + K.t(284, 143, '¿antes?', 's') + K.ar(232, 138, 208, 138, 'lo gr'));
      h += K.f(v.d, K.t(170, 176, '«fabricarlo» responde «¿se hace?»', 's tg'));
      return h + K.f(v.e, K.t(170, 198, 'después se lee el párrafo entero', 's to'));
    };
    // Un vaso que pasa por varios nombres (polvo A: caben 60 g).
    const nombres = (v, K) => {
      const s = R(v.s);
      const [echado, disuelto, fondo, rot] = [['', 0, 0, ''], ['25 g', 5, 0, 'insaturada'], ['60 g', 12, 0, 'saturada'], ['70 g', 12, 2, 'saturada con sobrante'], ['70 g', 14, 0, 'ya fría, sigue todo disuelto'], ['70 g', 12, 2, 'estaba sobresaturada']][s];
      let h = K.r(50, 8, 240, 28, 'fc', 8) + K.t(170, 27, 'polvo A a 20 °C: caben 60 g', 's');
      h += vaso(K, 112, 50, 116, 104, 0.8, disuelto, fondo);
      if (s) h += K.t(54, 94, 'echados', 's tm') + K.t(54, 116, echado, 'b tg') + K.t(170, 176, rot, 'ta');
      if (s === 3) h += K.t(286, 100, 'abajo', 's tm') + K.t(286, 120, '10 g', 'tg');
      if (s === 5) h += K.p([[286, 52], [296, 66], [286, 80], [276, 66]], 'fG') + K.t(286, 100, 'un cristal', 's tg') + K.t(286, 116, 'y cae', 's tg') + K.t(286, 132, 'el exceso', 's tg');
      return h + K.f(v.s - 3, K.t(170, 200, 'antes se calentó y se dejó enfriar', 's tm'));
    };
    // Dos pruebas con datos: ¿cambió el tiempo o lo que sobra?
    const pruebas = (v, K) => {
      let h = K.t(120, 18, 'polvo A en el vaso', 's tm') + K.t(236, 18, 'tarda', 's tm') + K.t(302, 18, 'sobran', 's tm');
      [['a', 'en grumos', '90 s', '5 g', 'fc'], ['b', 'molido fino', '20 s', '5 g', 'fc'], ['d', 'con el doble de agua', '90 s', '0 g', 'fc']].forEach(([k, s, t, q, f], i) => {
        const y = 28 + i * 40 + (i === 2 ? 36 : 0);
        h += K.r(8, y, 196, 32, 'fc d', 8) + K.r(210, y, 56, 32, 'fc d', 8) + K.r(272, y, 60, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 196, 32, f, 8) + K.t(106, y + 20, s, 's') + K.r(210, y, 56, 32, f, 8) + K.t(238, y + 20, t, 's') + K.r(272, y, 60, 32, f, 8) + K.t(302, y + 20, q, 's'));
      });
      h += K.f(v.c, K.t(170, 122, 'cambió el tiempo: más rápido', 's ta'));
      return h + K.f(v.e, K.t(170, 188, 'cambió lo que sobra: cabe más', 's tg'));
    };
    // Una frase, su palabra clave y la prueba.
    const grasa = renglones([['a', 'frase: «el agua sola quita la grasa»', 'fg'], ['b', 'texto: «la grasa casi no se', 'fa', 'disuelve en el agua»'], ['c', 'no pueden ser ciertas las dos', 'fo'], ['d', '«la sal se disuelve»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']], { paso: 40 });
    // Tabla de un gas y un polvo.
    const series = (v, K) => {
      let h = '';
      [['10 °C', 118], ['40 °C', 192], ['70 °C', 266]].forEach(([s, x]) => { h += K.t(x, 20, s, 's tm'); });
      h += K.t(44, 52, 'polvo Y', 's tg') + K.t(44, 100, 'gas G', 's ta');
      [[118, '20 g', '12 mg'], [192, '40 g', '8 mg'], [266, '80 g', '5 mg']].forEach(([x, a, b]) => {
        h += K.r(x - 33, 32, 66, 32, 'fc d', 6) + K.r(x - 33, 80, 66, 32, 'fc d', 6);
        h += K.f(v.a, K.r(x - 33, 32, 66, 32, 'fg', 6) + K.t(x, 53, a, '')) + K.f(v.c, K.r(x - 33, 80, 66, 32, 'fa', 6) + K.t(x, 101, b, ''));
      });
      h += K.f(v.b, K.t(170, 134, 'Y: 80 es cuatro veces 20', 's tg'));
      h += K.f(v.c, K.t(170, 152, 'G: de 12 a 5, baja', 's ta'));
      h += K.f(v.d, K.r(20, 164, 300, 28, 'ff', 8) + K.t(170, 183, '30 g de Y a 40 °C: caben 40, sobra 0', 's'));
      return h + K.f(v.e, K.t(170, 214, 'mira qué sustancia y qué temperatura', 's to'));
    };
    // El máximo crece con el agua.
    const triple = (v, K) => {
      let h = K.f(v.a, vaso(K, 34, 34, 56, 50, 0.8, 6, 0) + K.t(62, 102, '100 g de agua', 's') + K.t(62, 118, 'caben 60 g', 's tg'));
      h += K.f(v.b, [0, 1, 2].map(i => vaso(K, 134 + i * 64, 34, 56, 50, 0.8, 5, 0)).join('') + K.t(226, 102, '300 g de agua', 's') + K.t(226, 118, 'caben 3 × 60 = 180 g', 's tg'));
      h += K.f(v.c, K.r(30, 130, 280, 28, 'ff', 8) + K.t(170, 149, 'echas 130 g: aún caben 180 − 130 = 50', 's'));
      h += K.f(v.d, K.t(170, 180, 'aún cabe más: está insaturada', 's to'));
      return h + K.f(v.e, K.t(170, 202, 'siempre a la misma temperatura', 's tm'));
    };

    xpDetalla('icf-cn-materia-3', {
      antes: [
        ['Desde cero: pesar, medir y calentar',
          xpMira('dibujo', 'Antes de hablar de **disolver**, tres datos que se anotan en un vaso: cuánto polvo, cuánta agua y qué temperatura.', { dib: datos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 210 }, [
            ['Todo pasa en un vaso, y de ese vaso se toman medidas.', {}],
            ['El polvo se mide en gramos, g. Una cucharadita de azúcar tiene unos 4 g.', { a: 1 }],
            ['El agua también. 100 g de agua llenan cerca de medio vaso corriente.', { b: 1 }],
            ['La temperatura se mide en grados Celsius, que se escriben °C.', { c: 1 }],
            ['Máximo quiere decir lo más que se puede: el tope de lo que cabe.', { d: 1 }],
            ['Para comparar dos sustancias, usa la misma agua y la misma temperatura.', { e: 1 }],
          ], 'Gramos de polvo, gramos de agua y grados: con esos tres datos se compara.'),
          xpHaz('hoja', 'Vas a comparar cuánta sal y cuánta azúcar caben revueltas en agua. Toca las **dos** cosas que deben ser **iguales** en ambos vasos.', { modo: 'toca', meta: [0, 2], paras: [['La cantidad de agua'], ['La sustancia que se echa'], ['La temperatura del agua'], ['El color de la cuchara']], pista: 'Debe cambiar solo lo que quieres comparar; iguala lo demás que sí influye.' }, 'Misma agua y misma temperatura; la sustancia es justo lo que cambia.')],
      ],
      luego: {
        'Desde cero: qué es disolver': [['Paso a paso: a qué párrafo ir',
          xpMira('dibujo', 'Un texto largo se divide en **párrafos**, y casi siempre las **primeras palabras** de cada uno anuncian su tema.', { dib: comienzos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['A veces solo se pide dónde buscar, sin responder todavía.', {}],
            ['Antes de leerlo todo, mira cómo empieza cada párrafo.', { a: 1 }],
            ['Pregunta «¿cómo se hace?»: busca el comienzo que habla de fabricar.', { b: 1 }],
            ['Pregunta «¿cómo era antes?»: va al comienzo que habla del pasado.', { c: 1 }],
            ['La palabra no tiene que ser idéntica: basta que hable de lo mismo.', { d: 1 }],
            ['Ya elegido el párrafo, léelo entero para hallar la respuesta.', { e: 1 }],
          ], 'Saca la palabra clave de la pregunta y búscala en los comienzos de los párrafos.'),
          xpHaz('hoja', 'Pon a cada comienzo de párrafo la pregunta que ayuda a responder.', { modo: 'margen', rotulos: ['¿quién lo usa?', '¿dónde se consigue?', '¿qué riesgos tiene?'], meta: [2, 0, 1], paras: [['«Cuidado: en gran cantidad puede hacer daño…»'], ['«Panaderos y enfermeras lo emplean a diario…»'], ['«Se vende en tiendas y droguerías…»']], pista: 'Fíjate en de qué habla cada comienzo: de personas, de lugares o de peligros.' }, 'Cuidado es riesgo; panaderos son quienes lo usan; en tiendas se consigue.')]],
        'Hasta cuánto cabe': [['Paso a paso: el nombre de cada vaso',
          xpMira('dibujo', 'Según cuánto tenga disuelto frente a su **máximo**, una **disolución** (o solución) recibe un nombre. Sigue este vaso.', { dib: nombres, v: { s: 0 }, alto: 212 }, [
            ['En 100 g de agua a 20 °C caben, como máximo, 60 g del polvo A.', {}],
            ['Con 25 g disueltos todavía cabe más: está insaturada.', { s: 1 }],
            ['Con 60 g justos ya no cabe más y no sobra: está saturada.', { s: 2 }],
            ['Si echas 70 g, quedan 10 en el fondo: saturada con sobrante.', { s: 3 }],
            ['Caliente se disuelven los 70; al enfriar sin moverla, a veces siguen disueltos.', { s: 4 }],
            ['Ahí tenía de más: sobresaturada. Un cristal hace caer el exceso.', { s: 5 }],
          ], 'Insaturada: cabe más. Saturada: llegó al máximo. Sobresaturada: tiene disuelto más que el máximo.'),
          xpHaz('dibujo', 'En 100 g de agua caben **45 g**. Pon cuánto **echar** para que quede saturada con **8 g** en el fondo.', { dib: (v, K) => vaso(K, 112, 20, 116, 108, 0.8, Math.min(v.e, 45) / 4, 0) + (v.e > 45 ? K.p([[130, 125], [170, 125 - (v.e - 45) * 0.9], [210, 125]], 'fG') : '') + K.t(54, 70, 'echados', 's tm') + K.t(54, 94, `${R(v.e)} g`, 'b tg') + K.t(284, 70, 'caben', 's tm') + K.t(284, 94, '45 g', 'b'), v: { e: 20 }, metas: { e: 53 }, alto: 210,
            manijas: [{ k: 'e', min: 0, max: 75, paso: 1, et: 'polvo que echas (g)' }], pista: 'Primero llena hasta el tope y después añade lo que quieres ver sobrar.' }, '$45 + 8 = 53$ g: se disuelven 45 y 8 quedan abajo.')]],
        'Más rápido o más': [['Paso a paso: rapidez o capacidad',
          xpMira('dibujo', 'Dos efectos distintos: disolver **más rápido** o lograr que **quepa más**. Se descubren comparando dos pruebas.', { dib: pruebas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Para saber qué logra un cambio, mide el tiempo y lo que sobra.', {}],
            ['Vaso 1: polvo en grumos. Tarda 90 s y quedan 5 g sin disolver.', { a: 1 }],
            ['Vaso 2: igual, pero molido fino. Tarda 20 s y quedan los mismos 5 g.', { b: 1 }],
            ['Solo cambió el tiempo: moler logró que fuera más rápido, no que cupiera más.', { c: 1 }],
            ['Vaso 3: en grumos, con el doble de agua. Ya no sobra nada.', { d: 1 }],
            ['Cambió lo que queda sin disolver: con más agua cabe más.', { e: 1 }],
          ], 'Si solo cambia el tiempo que tarda, es rapidez; si cambia lo que alcanza a disolverse, cabe más.'),
          xpHaz('hoja', 'Antes de cada cambio sobraban 8 g y tardaba 60 s. Toca los **dos** cambios que logran que **quepa más**.', { modo: 'toca', meta: [1, 3], paras: [['Cambio P: tarda 10 s y sobran 8 g'], ['Cambio Q: tarda 60 s y no sobra nada'], ['Cambio R: tarda 45 s y sobran 8 g'], ['Cambio S: tarda 70 s y sobran 2 g']], pista: 'No te guíes por el reloj: mira cuánto queda sin disolver.' }, 'Con Q y con S sobra menos: se disolvió más. P y R solo cambian el tiempo.')]],
        'Gases y semejantes': [['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es hallar una oración que no permite que sea cierta. Se busca por su **palabra clave**.', { dib: grasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Frase para revisar: «el agua sola quita la grasa».', { a: 1 }],
            ['La palabra clave es grasa. En un texto aparece esta oración.', { b: 1 }],
            ['Las dos no pueden ser ciertas a la vez: la frase queda desmentida.', { c: 1 }],
            ['Una oración sobre la sal habla de otra cosa: no sirve de prueba.', { d: 1 }],
            ['La prueba debe tocar el mismo asunto y decir lo contrario.', { e: 1 }],
          ], 'Busca la oración que habla de lo mismo que la frase falsa y la contradice.'),
          xpHaz('hoja', 'Frase falsa: «el alcohol y el agua no se mezclan». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [0], paras: [['El alcohol antiséptico trae alcohol y agua bien repartidos'], ['El alcohol se evapora pronto sobre la piel'], ['El agua hierve a 100 °C junto al mar']], pista: 'Pregunta cuál de los hechos choca de frente con la frase.' }, 'Si vienen bien repartidos en un mismo frasco, sí se mezclan.')]],
        'Más difícil: leer la curva y enfriar': [
          ['Paso a paso: comparar dos series',
            xpMira('dibujo', 'Una **serie** es la misma medida repetida en varias condiciones. Aquí: cuánto cabe en 100 g de agua.', { dib: series, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Hay un polvo Y y un gas G, medidos a tres temperaturas.', {}],
              ['Del polvo Y caben 20 g a 10 °C, 40 a 40 y 80 a 70.', { a: 1 }],
              ['Compara el primero con el último: 80 es cuatro veces 20.', { b: 1 }, '$80 \\div 20 = 4$'],
              ['Del gas G caben 12, 8 y 5 mg, milésimas de gramo: al calentar, baja.', { c: 1 }],
              ['Si a 40 °C echas 30 g de Y, caben 40: se disuelve todo.', { d: 1 }],
              ['Antes de afirmar, mira de qué sustancia y de qué temperatura se habla.', { e: 1 }],
            ], 'Compara extremos para ver cómo cambia, y compara lo que echas con el máximo de esa temperatura.'),
            xpHaz('casillas', 'Del polvo C caben **50 g** a 10 °C y **90 g** a 40 °C, en 100 g de agua.', { filas: [{ tex: 'de 10 a 40 °C, sube', r: '40 g' }, { tex: 'echas 100 g a 40 °C, sobran', r: '10 g' }], fichas: ['40 g', '10 g', '50 g', '90 g', '140 g'], pista: 'Resta los dos máximos; para lo que sobra, usa el máximo de esa temperatura.' }, '$90 - 50 = 40$ g y $100 - 90 = 10$ g.')],
          ['Paso a paso: cambia la cantidad de agua',
            xpMira('dibujo', 'El máximo que cabe crece con el **agua**: con el doble de agua, el doble; con el triple, el triple.', { dib: triple, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Las tablas hablan de 100 g de agua, pero puedes tener otra cantidad.', {}],
              ['En 100 g de agua caben 60 g de un polvo.', { a: 1 }],
              ['Con 300 g de agua, tres veces más, caben tres veces 60: 180 g.', { b: 1 }, '$3 \\times 60 = 180$'],
              ['Si echas 130 g, se disuelven todos y todavía caben 50.', { c: 1 }, '$180 - 130 = 50$'],
              ['Como aún cabe más, esa disolución está insaturada.', { d: 1 }],
              ['Todo vale a la misma temperatura: si cambia, cambia el máximo.', { e: 1 }],
            ], 'Ajusta el máximo a la cantidad de agua y después compáralo con lo que echaste.'),
            xpHaz('dibujo', 'En **100 g** de agua caben **80 g** de un polvo. Pon cuánto cabe en **25 g** de agua.', { dib: (v, K) => vaso(K, 40, 14, 90, 80, 0.8, 16, 0) + K.t(85, 114, '100 g de agua', 's') + K.t(85, 132, 'caben 80 g', 's tg') + vaso(K, 232, 52, 56, 42, 0.8, v.c / 8, 0) + K.t(260, 114, '25 g de agua', 's') + K.t(260, 132, `¿${R(v.c)} g?`, 's tg'), v: { c: 80 }, metas: { c: 20 }, alto: 210,
              manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'lo que cabe en 25 g (g)' }], pista: 'Mira qué parte de 100 es 25 y toma esa misma parte del polvo.' }, '25 g es la cuarta parte del agua: cabe la cuarta parte de 80, que son 20 g.')],
          ['Errores sobre disoluciones',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre lo que se disuelve.', { dib: malBien([['lo disuelto se va', 'sigue ahí y pesa'], ['agitar sube el tope', 'solo apura'], ['igual con poca agua', 'cabe menos'], ['saturar exige sobra', 'puede no sobrar']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo disuelto desaparece. Sigue ahí y suma masa.', { f1: 1 }],
              ['Error 2: creer que agitar mucho hace caber más. Solo apura.', { f2: 1 }],
              ['Error 3: usar el mismo máximo aunque haya menos agua.', { f3: 1 }],
              ['Error 4: pensar que saturada exige algo en el fondo.', { f4: 1 }],
              ['Si tiene justo el máximo ya está saturada, aunque no se vea sobrante.', {}],
            ], 'Lo disuelto sigue ahí, el máximo depende de agua y temperatura, y agitar no lo cambia.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Si en 100 g de agua caben 60 g, en 50 g de agua caben 30 g'], ['Un vaso sin nada en el fondo nunca puede estar saturado'], ['Al disolver 8 g de sal, la masa del vaso sube 8 g'], ['Agitar sin parar aumenta el máximo que cabe']], pista: 'Piensa de qué depende el máximo, qué quiere decir saturado y adónde va lo disuelto.' }, 'Con la mitad del agua cabe la mitad, y lo disuelto sigue pesando.')],
        ],
      },
      practica: {
        'Paso a paso: a qué párrafo ir': ['donde-mirar'],
        'Paso a paso: el nombre de cada vaso': ['pista-tipo'],
        'Paso a paso: rapidez o capacidad': ['genero-o-cita'],
        'Paso a paso: desmentir con una oración': ['descarta-prueba'],
        'Paso a paso: comparar dos series': ['ajusta-alcance'],
        'Paso a paso: cambia la cantidad de agua': ['completa-solucion'],
        'Errores sobre disoluciones': ['caza-error'],
      },
      cierre: 'El máximo que cabe depende del agua y la temperatura; agitar solo apura; en frío cabe más gas.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-medir.js
// Lecciones muy detalladas del mundo «icf-cn-medir» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Medir y Leer Datos», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Plano de una gráfica: eje de abajo de xmin a xm (marcas cada sx), eje izquierdo de 0 a ym (cada sy).
  const plano = (K, o) => {
    const x0 = 56, y0 = 160, W = 250, H = 118, xmin = o.xmin || 0;
    const px = a => x0 + (a - xmin) / (o.xm - xmin) * W, py = b => y0 - b / o.ym * H;
    let h = '';
    for (let a = xmin; a <= o.xm; a += o.sx) h += K.l(px(a), y0, px(a), y0 - H, 'ls') + K.t(px(a), y0 + 16, a, 's tm');
    for (let b = 0; b <= o.ym; b += o.sy) h += K.l(x0, py(b), x0 + W, py(b), 'ls') + K.t(x0 - 8, py(b) + 4, b, 's tm', 'end');
    h += K.l(x0, y0, x0 + W + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - H - 6, 'lm');
    h += K.t(x0 + W / 2, y0 + 36, o.ex, 's ta') + K.t(10, y0 - H - 14, o.ey, 's tf', 'start');
    return { h, px, py };
  };
  // Línea quebrada que se va dibujando: k = cuántos tramos van (admite partes).
  const tramos = (K, g, pts, k, cls = 'la gr') => {
    let h = K.c(g.px(pts[0][0]), g.py(pts[0][1]), 4.5, 'fa');
    for (let i = 1; i < pts.length; i++) {
      const f = Math.max(0, Math.min(1, k - (i - 1)));
      if (f <= 0) break;
      const [a, b] = pts[i - 1], [c, d] = pts[i], x = a + (c - a) * f, y = b + (d - b) * f;
      h += K.l(g.px(a), g.py(b), g.px(x), g.py(y), cls) + K.c(g.px(x), g.py(y), 4.5, 'fa');
    }
    return h;
  };

  // ================================================================================================ 1 · unidades y prefijos
  {
    // Una mesa medida con una mano grande (5 veces) y con una pequeña (7 veces).
    const manos = (v, K) => {
      let h = K.r(30, 100, 280, 14, 'fa', 3) + K.r(40, 114, 10, 34, 'fc', 2) + K.r(290, 114, 10, 34, 'fc', 2);
      for (let i = 0; i < R(v.a); i++) h += K.r(32 + i * 56, 70, 52, 24, 'fg', 8) + K.t(58 + i * 56, 87, i + 1, 's');
      for (let i = 0; i < R(v.b); i++) h += K.r(32 + i * 40, 40, 36, 24, 'ff', 8) + K.t(50 + i * 40, 57, i + 1, 's');
      if (v.a >= 0.5) h += K.t(310, 24, `mano grande: ${R(v.a)}`, 's tg', 'end');
      if (v.b >= 0.5) h += K.t(30, 24, `mano pequeña: ${R(v.b)}`, 's tf', 'start');
      h += K.f(v.c, K.l(30, 164, 310, 164, 'lo gr') + K.l(30, 156, 30, 172, 'lo') + K.l(310, 156, 310, 172, 'lo') + K.t(170, 190, 'una unidad igual para todos', 's to'));
      return h + K.f(v.m, K.t(170, 214, 'magnitud: largo · unidad: metro', 's ta'));
    };
    // Un cuaderno y los borradores que caben a lo largo.
    const borradores = (v, K) => {
      let h = K.r(50, 34, 240, 40, 'fa', 6) + K.t(170, 59, 'cuaderno', '');
      h += K.l(50, 74, 50, 116, 'lm d') + K.l(290, 74, 290, 116, 'lm d');
      for (let i = 0; i < R(v.n); i++) h += K.r(52 + i * 40, 86, 36, 24, 'fg', 5) + K.t(70 + i * 40, 103, i + 1, 's');
      return h;
    };
    // Las cuatro magnitudes con su unidad.
    const cuatro = (v, K) => {
      const k = v.k;
      let h = K.t(170, 18, '¿qué se puede medir?', 'ta');
      const nom = (x, y, m, u) => K.t(x, y, m, '') + K.t(x, y + 19, u, v.s > 0.5 ? 'tg' : 's tm');
      let a = K.r(30, 36, 110, 18, 'fg', 3);
      for (let i = 1; i < 11; i++) a += K.l(30 + i * 10, 36, 30 + i * 10, i % 5 ? 43 : 48, 'lm');
      h += K.f(k, a + nom(85, 74, 'largo', 'metro: m'));
      h += K.f(k - 1, K.r(230, 30, 50, 26, 'ff', 6) + K.l(214, 59, 296, 59, 'gr') + nom(255, 78, 'masa', 'gramo: g'));
      h += K.f(k - 2, K.r(79, 112, 12, 12, 'fc', 2) + K.r(68, 124, 34, 40, 'fa', 8) + K.r(71, 140, 28, 21, 'fA', 5) + nom(85, 184, 'volumen', 'litro: L'));
      h += K.f(k - 3, K.c(255, 138, 25, 'fc') + K.l(255, 138, 255, 120, 'gr') + K.l(255, 138, 269, 144, 'la gr') + K.c(255, 138, 3, 'fk') + nom(255, 184, 'tiempo', 'segundo: s'));
      return h;
    };
    // Regla ampliada de 0 a 3 cm (10 px por milímetro).
    const lupa = (v, K) => {
      const X = mm => 20 + mm * 10;
      let h = K.r(X(0), 52, Math.max(0, v.l) * 10, 24, 'ff', 5);
      h += K.r(10, 90, 320, 42, 'fc', 4);
      for (let mm = 0; mm <= 30; mm++) {
        h += K.l(X(mm), 90, X(mm), mm % 10 ? (mm % 5 ? 100 : 105) : 111, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm), 127, mm / 10, 's');
      }
      h += K.t(170, 148, 'cm', 's tm');
      h += K.f(v.z, K.l(X(0), 156, X(10), 156, 'lg gr') + K.t(X(5) + 8, 175, '10 mm = 1 cm', 's tg'));
      if (v.p >= 0.5) h += K.l(X(0), 40, X(20), 40, 'la gr') + K.t(X(10), 28, '2 cm', 's ta');
      if (v.p >= 1.5) h += K.l(X(20) + 2, 40, X(24), 40, 'lg gr') + K.t(X(24) + 8, 28, '4 mm', 's tg', 'start');
      if (v.p >= 2.5) h += K.t(250, 176, 'largo: 2.4 cm', 'to');
      if (v.p >= 3.5) h += K.t(170, 198, '0.4 cm = 4 décimas de cm', 's to');
      return h;
    };
    // Restar con decimales sobre la regla: de 1.3 a 5.8 cm.
    const resta = (v, K) => {
      const X = c => 30 + c * 40;
      let h = K.r(X(1.3), 34, X(5.8) - X(1.3), 20, 'ff', 5) + K.r(20, 72, 300, 36, 'fc', 4);
      for (let mm = 0; mm <= 70; mm++) {
        h += K.l(X(mm / 10), 72, X(mm / 10), mm % 10 ? (mm % 5 ? 78 : 83) : 89, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm / 10), 103, mm / 10, 's');
      }
      if (v.p >= 0.5) h += K.l(X(1.3), 28, X(1.3), 72, 'la d') + K.t(X(1.3), 20, '1.3', 'ta');
      if (v.p >= 1.5) h += K.l(X(5.8), 28, X(5.8), 72, 'lg d') + K.t(X(5.8), 20, '5.8', 'tg');
      if (v.p >= 2.5) h += K.t(200, 134, '5.8', 'b tg', 'end') + K.t(200, 158, '− 1.3', 'b ta', 'end') + K.l(140, 167, 204, 167, 'gr');
      if (v.p >= 3.5) h += K.t(200, 190, '4.5', 'b to', 'end') + K.t(210, 190, 'cm', 's to', 'start');
      if (v.p >= 4.5) h += K.ar(X(1.3), 63, X(5.8), 63, 'lo gr') + K.t(170, 214, 'comprobar: 1.3 + 4.5 = 5.8', 's to');
      return h;
    };
    // Referencias conocidas para saber si una medida tiene sentido.
    const referencias = (v, K) => {
      let h = '';
      [['largo', 'uña: 1 cm', 'paso: 1 m'], ['masa', 'billete: 1 g', 'azúcar: 1 kg'], ['volumen', 'cucharadita: 5 mL', 'leche: 1 L'], ['tiempo', 'latido: 1 s', 'minuto: 60 s']].forEach(([m, a, b], i) => {
        const y = 28 + i * 42;
        h += K.t(10, y + 5, m, 'ta', 'start') + K.f(v.k - i, K.r(78, y - 16, 128, 32, 'fc', 8) + K.t(142, y + 4, a, 's') + K.r(210, y - 16, 124, 32, 'fc', 8) + K.t(272, y + 4, b, 's'));
      });
      h += K.f(v.km, K.r(60, 188, 220, 32, 'fa', 8) + K.t(170, 209, '1 km = 1 000 m', ''));
      return h + K.f(v.q, K.r(30, 188, 280, 32, 'ff', 8) + K.t(170, 209, 'cuaderno de 30 kg: imposible', 's'));
    };
    // Las cifras se corren por las casillas al multiplicar o dividir por 10, 100, 1 000.
    const casillas = (v, K) => {
      const X = i => 34 + i * 44 + (i > 3 ? 14 : 0), Xf = i => { const a = Math.floor(i); return X(a) + (X(a + 1) - X(a)) * (i - a); };
      let h = '';
      ['1 000', '100', '10', '1', '0.1', '0.01', '0.00<tspan>1</tspan>'].forEach((t, i) => { h += K.t(X(i), 40, t, 's tm') + K.r(X(i) - 19, 52, 38, 42, 'fc', 6); });
      h += K.c(195, 88, 4.5, 'fA') + K.t(195, 112, 'punto', 's ta');
      h += K.t(Xf(3 - v.k), 80, '3', 'b') + K.t(Xf(4 - v.k), 80, '5', 'b');
      const k = R(v.k);
      if (Math.abs(v.k - k) < 0.02) for (let j = 0; j < 7; j++) if ((k > 0 && j > 4 - k && j <= 3) || (k < 0 && j >= 3 && j < 3 - k)) h += K.t(X(j), 80, '0', 'b tg');
      return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 20, 'cada casilla vale 10 veces la siguiente', 's tm');
    };
    // Escalera de unidades con los valores de 7 km.
    const escalera = (v, K) => {
      const val = v.val.split('|'), por = ['× 1 000', '× 100', '× 10'];
      let h = '';
      ['km', 'm', 'cm', 'mm'].slice(0, R(v.k)).forEach((u, i) => {
        const x = 14 + i * 80, y = 30 + i * 28;
        h += K.r(x, y, 68, 30, i ? 'fc' : 'fg', 7) + K.t(x + 34, y + 21, u, '');
        if (i) h += K.t(x + 34, y - 7, por[i - 1], 's tf');
        if (val[i]) h += K.t(x + 34, y + 49, val[i], 's ta');
      });
      return h + K.t(170, 190, v.t, 'b');
    };
    // El punto decimal corre por las casillas; v.p lugares (+ derecha). d: las cifras; n: cuántas van antes del punto.
    const punto = (d, n) => (v, K) => {
      const X = i => 50 + i * 40;
      let h = K.t(170, 28, v.t, 'b ta');
      for (let i = 0; i < 7; i++) {
        const c = d[i], cero = c == null && i < n + R(v.p);
        h += K.r(X(i) - 17, 52, 34, 40, c != null ? 'fa' : 'fc d', 6) + (c != null ? K.t(X(i), 79, c, 'b') : cero ? K.t(X(i), 79, '0', 'b tg') : '');
      }
      const base = X(n - 1) + 20, p = R(v.p);
      for (let j = 0; j < Math.abs(p); j++) {
        const a = base + Math.sign(p) * j * 40, b = a + Math.sign(p) * 40;
        h += `<path class="xl lg" d="M${K.n(a)} 112 Q ${K.n((a + b) / 2)} 134 ${K.n(b)} 112"/>`;
      }
      return h + K.c(X(n - 1) + 20 + v.p * 40, 102, 5, 'fA') + K.t(170, 152, v.r || '', 'to');
    };
    // De la unidad pequeña a la grande (y una de vuelta).
    const subir = (v, K) => {
      let h = '';
      [['380 cm', '÷ 100', '3.8 m'], ['650 g', '÷ 1 000', '0.65 kg'], ['5 kg', '× 1 000', '5 000 g']].forEach(([a, op, b], i) => {
        const y = 36 + i * 50;
        h += K.f(v.k - i, K.r(14, y - 18, 96, 36, 'fg', 8) + K.t(62, y + 5, a, '') + K.ar(118, y + 8, 218, y + 8, 'la') + K.t(166, y - 2, op, 's tf'));
        h += K.f(v.r - i, K.r(226, y - 18, 100, 36, 'fo', 8) + K.t(276, y + 5, b, ''));
      });
      return h + K.t(170, 192, v.t, 's ta');
    };
    // 300 cm cortados en trozos de 50 cm.
    const cortar = (v, K) => {
      let h = K.t(170, 26, v.t, 'ta') + K.r(20, 56, 300, 34, 'fc', 4);
      for (let i = 0; i < R(v.c); i++) h += K.r(21 + i * 50, 58, 48, 30, 'fa', 4) + K.t(45 + i * 50, 78, i + 1, 's');
      h += K.cota(20, 104, 320, 104, v.q, 'tm') + K.t(170, 154, v.r, 'b to');
      return h + K.f(v.x, K.r(40, 168, 260, 30, 'ff', 8) + K.t(170, 188, '3 ÷ 50 = 0.06 : sin sentido', 's'));
    };

    xpDetalla('icf-cn-medir-1', {
      antes: [
        ['Desde cero: ¿qué es medir?',
          xpMira('dibujo', 'Empecemos desde el principio. **Medir** es averiguar cuántas veces cabe una cosa conocida en lo que quieres saber.', { dib: manos, v: { a: 0, b: 0, c: 0, m: 0 }, alto: 224 }, [
            ['Quiero contarle a alguien qué tan larga es mi mesa.', {}],
            ['Pongo la mano abierta una y otra vez a lo largo: cabe 5 veces.', { a: 5 }],
            ['Un niño usa su mano, que es más pequeña: le caben 7.', { b: 7 }],
            ['La mesa no cambió, pero salieron dos números distintos.', {}],
            ['Por eso se usa una medida igual para todos. Se llama unidad: por ejemplo, el metro.', { c: 1 }],
            ['Lo que se mide, aquí el largo, se llama magnitud.', { m: 1 }],
          ], 'Medir es comparar con una unidad. La magnitud es lo que se mide; la unidad, con qué se compara.'),
          xpHaz('dibujo', 'Mide el cuaderno usando borradores: arrastra hasta que lo cubran justo de punta a punta.', { dib: borradores, v: { n: 0 }, metas: { n: 6 }, alto: 180,
            manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'borradores en fila' }], lee: v => `$${R(v.n)}$ borradores` }, 'El cuaderno mide 6 borradores: el borrador sirvió de unidad.')],
        ['Desde cero: cuatro magnitudes',
          xpMira('dibujo', 'En ciencias vas a medir sobre todo **cuatro cosas**. Cada una tiene su unidad y un símbolo corto.', { dib: cuatro, v: { k: 0, s: 0 }, alto: 212 }, [
            ['Una magnitud es algo que se puede medir con un número.', {}],
            ['El largo dice cuánto hay de punta a punta. Su unidad es el metro.', { k: 1 }],
            ['La masa dice cuánta materia tiene algo. Se mide en gramos.', { k: 2 }],
            ['El volumen dice cuánto espacio ocupa algo. Para líquidos se usa el litro.', { k: 3 }],
            ['El tiempo dice cuánto dura algo. Su unidad es el segundo.', { k: 4 }],
            ['El símbolo es la forma corta: m, g, L y s. Va sin punto al final.', { s: 1 }],
          ], 'Largo: metro (m). Masa: gramo (g). Volumen: litro (L). Tiempo: segundo (s).'),
          xpHaz('hoja', 'Pon al margen la magnitud que se está preguntando.', { modo: 'margen', rotulos: ['largo', 'tiempo', 'volumen'], meta: [1, 2, 0], paras: [['¿Cuánto dura una canción?'], ['¿Cuánto jugo cabe en un termo?'], ['¿Qué tan alto es un poste?']], pista: 'Pregunta si se habla de duración, de espacio ocupado o de punta a punta.' }, 'Duración: tiempo. Lo que cabe: volumen. Altura: largo.')],
      ],
      luego: {
        'Desde cero: medir es comparar': [['Paso a paso: centímetros y milímetros',
          xpMira('dibujo', 'Miremos la regla **con lupa**. Un **centímetro** (cm) se divide en 10 partes iguales llamadas **milímetros** (mm).', { dib: lupa, v: { l: 0, z: 0, p: 0 }, alto: 206 }, [
            ['Acercamos la regla. Los números grandes marcan los centímetros.', {}],
            ['Entre el 0 y el 1 hay diez espacios iguales: cada uno es un milímetro.', { z: 1 }],
            ['La barra pasa del 2 y no llega al 3. Primero: 2 centímetros completos.', { l: 24, p: 1 }],
            ['Después cuenta los espacios de más, desde el 2: son 4 milímetros.', { p: 2 }],
            ['Se escribe 2.4 cm. El punto separa los centímetros de sus partes.', { p: 3 }],
            ['Cada parte es una décima: el 4 son 4 de las 10 partes de un centímetro.', { p: 4 }],
          ], 'Antes del punto van los centímetros completos; después, los milímetros sobrantes: $2.4$ cm.'),
          xpHaz('casillas', 'Escribe cada largo como un solo número en centímetros.', { filas: [{ tex: '$3$ cm y $5$ mm', r: '3.5 cm' }, { tex: '$0$ cm y $8$ mm', r: '0.8 cm' }], fichas: ['3.5 cm', '0.8 cm', '35 cm', '8 cm', '5.3 cm'], pista: 'Los centímetros completos van antes del punto y los milímetros, después.' }, '$3$ cm y $5$ mm son $3.5$ cm; $8$ mm son $0.8$ cm, porque no completan un centímetro.')]],
        'Desde cero: cuando no empieza en cero': [['Paso a paso: restar para saber el largo',
          xpMira('dibujo', 'Ahora con decimales. Para **restar** dos marcas se escribe un número debajo del otro, con el punto alineado.', { dib: resta, v: { p: 0 }, alto: 224 }, [
            ['Esta barra empieza en 1.3 y termina en 5.8. Vamos despacio.', {}],
            ['Primero anota la marca donde empieza: 1.3 centímetros.', { p: 1 }],
            ['Ahora anota la marca donde termina: 5.8 centímetros.', { p: 2 }],
            ['Pon el final arriba y el comienzo abajo, punto debajo de punto.', { p: 3 }],
            ['Resta: 8 décimas menos 3 son 5; 5 enteros menos 1 son 4. Mide 4.5 cm.', { p: 4 }],
            ['Comprueba: desde 1.3, avanzar 4.5 centímetros te deja en 5.8.', { p: 5 }],
          ], 'Largo = marca final − marca inicial. Se restan primero las décimas y luego los enteros.'),
          xpHaz('casillas', 'Cada objeto va de una marca a otra de la regla. Pon cuánto mide.', { filas: [{ tex: 'de $3.1$ a $8.4$ cm', r: '5.3 cm' }, { tex: 'de $2.7$ a $4.9$ cm', r: '2.2 cm' }], fichas: ['5.3 cm', '2.2 cm', '8.4 cm', '11.5 cm', '7.6 cm'], pista: 'Resta la marca donde empieza de la marca donde termina.' }, '$8.4 - 3.1 = 5.3$ cm y $4.9 - 2.7 = 2.2$ cm.')]],
        'Elegir la unidad': [['Paso a paso: ¿esa medida tiene sentido?',
          xpMira('dibujo', 'Para saber si una medida es **razonable**, compárala con cosas que ya conoces. Guarda estas referencias.', { dib: referencias, v: { k: 0, q: 0, km: 0 }, alto: 226 }, [
            ['Antes de creer una medida, compárala con algo conocido.', {}],
            ['Largo: una uña tiene cerca de 1 cm de ancho; un paso largo mide cerca de 1 m.', { k: 1 }],
            ['Para distancias grandes está el kilómetro, km: son 1 000 metros.', { km: 1 }],
            ['Masa: un billete tiene cerca de 1 g; una bolsa de azúcar, 1 kg, que son 1 000 g.', { k: 2, km: 0 }],
            ['Volumen: una cucharadita son 5 mililitros, mL. En 1 litro caben 1 000 mL.', { k: 3 }],
            ['Tiempo: un latido dura cerca de 1 segundo; un minuto son 60 segundos.', { k: 4 }],
            ['Un cuaderno de 30 kg es imposible: esa es la masa de un niño.', { q: 1 }],
          ], 'Una medida es razonable si se parece a lo que ya conoces. Revisa el número y también la unidad.'),
          xpHaz('hoja', 'Toca las **dos** medidas que son imposibles.', { modo: 'toca', meta: [1, 3], paras: [['Un perro mediano de 20 kg'], ['Un celular de 40 kg'], ['Una cucharada de sopa de 15 mL'], ['Un bus largo que mide 12 cm']], pista: 'Compara cada una con la bolsa de azúcar, la cucharadita o el ancho de la uña.' }, 'Un celular de 40 kg pesaría como 40 bolsas de azúcar, y un bus no mide 12 cm, sino unos 12 m.')]],
        'Convertir sin enredos': [['Paso a paso: bajar varios escalones',
          xpMira('dibujo', '**Convertir** es escribir la misma medida con otra unidad. A veces hay que bajar **varios escalones**, de uno en uno.', { dib: escalera, v: { k: 1, val: '7', t: '7 km' }, alto: 200 }, [
            ['Pregunta: ¿cuánto son 7 km en metros, en centímetros y en milímetros?', {}],
            ['Primer escalón: 1 km son 1 000 m. Entonces 7 km son 7 000 m.', { k: 2, val: '7|7 000', t: '7 × 1 000 = 7 000' }],
            ['Segundo escalón: 1 m son 100 cm. Los 7 000 m son 700 000 cm.', { k: 3, val: '7|7 000|700 000', t: '7 000 × 100' }],
            ['Tercer escalón: 1 cm son 10 mm. Salen 7 000 000 mm.', { k: 4, val: '7|7 000|700 000|7 000 000', t: '700 000 × 10' }],
            ['Cada escalón usa el resultado del anterior, no el 7 del comienzo.', { t: 'de escalón en escalón' }],
            ['Es la misma distancia: unidad más pequeña, número más grande.', { t: 'la distancia no cambia' }],
          ], 'km a m: por 1 000. m a cm: por 100. cm a mm: por 10. Cada paso sale del anterior.'),
          xpHaz('casillas', 'Una viga mide **8 m**. Baja la escalera.', { filas: [{ tex: '$8$ m en cm', r: '800' }, { tex: '$8$ m en mm', r: '8 000' }], fichas: ['800', '8 000', '80', '80 000', '108'], pista: 'Primero pasa a centímetros y usa ese resultado para pasar a milímetros.' }, '$8 \\cdot 100 = 800$ cm y $800 \\cdot 10 = 8\\,000$ mm.')],
        ['Paso a paso: correr el punto',
          xpMira('dibujo', 'Hay un atajo para multiplicar por 10, 100 o 1 000: **correr el punto** tantos lugares como ceros haya.', { dib: punto('236', 1), v: { p: 0, t: '2.36 L → mL', r: '' }, alto: 170 }, [
            ['¿Cuántos mililitros son 2.36 litros? Un litro tiene 1 000 mL.', {}],
            ['Vamos a una unidad más pequeña: hay que multiplicar por 1 000.', { t: '2.36 × 1 000' }],
            ['El 1 000 tiene tres ceros: el punto correrá tres lugares a la derecha.', { r: '3 ceros: 3 lugares' }],
            ['Con dos saltos el punto ya pasó todas las cifras: vamos en 236.', { p: 2, r: 'van 2 saltos: 236' }],
            ['Falta un salto. En la casilla vacía se escribe un cero: 2 360.', { p: 3, r: '2.36 L = 2 360 mL' }],
            ['Si tocara dividir, el punto correría hacia la izquierda.', { r: 'dividir: a la izquierda' }],
          ], 'Por 1 000: tres lugares a la derecha. Entre 1 000: tres lugares a la izquierda.'),
          xpHaz('dibujo', 'Pasa **2 700 mL** a litros. Eso es dividir entre 1 000: mueve el punto con la perilla.', { dib: punto('2700', 4), v: { p: 0, t: '2 700 mL → L' }, metas: { p: -3 }, alto: 210,
            manijas: [{ k: 'p', min: -3, max: 3, paso: 1, et: 'lugares (negativo: izquierda)' }] }, '$2\\,700 \\div 1\\,000 = 2.7$ L: el punto corrió tres lugares a la izquierda.')],
        ['Paso a paso: subir dividiendo',
          xpMira('dibujo', 'Antes de calcular, pregunta: ¿la unidad nueva es **más grande** o **más pequeña**? Eso decide si divides o multiplicas.', { dib: subir, v: { k: 0, r: 0, t: '¿la unidad nueva es más grande?' }, alto: 204 }, [
            ['Ahora el viaje puede ir al revés: de una unidad pequeña a una grande.', {}],
            ['Para pasar 380 cm a metros: el metro es más grande, así que se divide.', { k: 1 }],
            ['Un metro tiene 100 cm. 380 entre 100 es 3.8: dos lugares a la izquierda.', { r: 1 }],
            ['650 g en kilogramos: 1 kg son 1 000 g. 650 entre 1 000 es 0.65.', { k: 2, r: 2 }],
            ['Pero 5 kg en gramos va a una unidad pequeña: 5 por 1 000 son 5 000 g.', { k: 3, r: 3 }],
            ['Revisa: unidad más grande, número más pequeño. Y al contrario.', { t: 'unidad grande, número pequeño' }],
          ], 'Hacia una unidad más grande se divide; hacia una más pequeña se multiplica.'),
          xpHaz('casillas', 'Decide si se multiplica o se divide y pon cada resultado.', { filas: [{ tex: '$720$ cm en m', r: '7.2' }, { tex: '$6$ L en mL', r: '6 000' }, { tex: '$900$ g en kg', r: '0.9' }], fichas: ['7.2', '6 000', '0.9', '72', '600', '9 000'], pista: 'Metro y kilogramo son unidades grandes; el mililitro es pequeña.' }, '$720 \\div 100 = 7.2$; $6 \\cdot 1\\,000 = 6\\,000$; $900 \\div 1\\,000 = 0.9$.')]],
        'Más difícil: el tiempo va de sesenta en sesenta': [['Paso a paso: convertir antes de repartir',
          xpMira('dibujo', '**Dividir** también es preguntar cuántas veces cabe un trozo en un total. Las dos medidas deben tener la **misma unidad**.', { dib: cortar, v: { c: 0, t: '¿cuántos trozos caben?', q: 'el total', r: '', x: 0 }, alto: 204 }, [
            ['Repartir es preguntar cuántas veces cabe un trozo en el total.', {}],
            ['Una cuerda de 3 m se corta en trozos de 50 cm. Hay dos unidades.', { t: 'trozos de 50 cm', q: '3 m' }],
            ['Primero se igualan: 3 m por 100 son 300 cm.', { q: '300 cm' }],
            ['Ahora se corta: un trozo, dos, tres.', { c: 3 }],
            ['Cuatro, cinco y seis. Se escribe 300 entre 50 igual a 6.', { c: 6, r: '300 ÷ 50 = 6 trozos' }],
            ['Si divides 3 entre 50 sin convertir, sale 0.06: ni un trozo.', { x: 1 }],
          ], 'Primero la misma unidad en las dos medidas; después se divide.'),
          xpHaz('casillas', 'Una tira de **4 m** se corta en trozos de **80 cm**.', { filas: [{ tex: 'la tira, en cm', r: '400' }, { tex: 'trozos que salen', r: '5' }], fichas: ['400', '5', '40', '20', '80'], pista: 'Convierte los metros y después mira cuántas veces cabe el trozo.' }, '$4$ m $= 400$ cm y $400 \\div 80 = 5$ trozos.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes al medir. Míralos con calma para no repetirlos.', { dib: malBien([['5 ÷ 20 = 0.25', '500 ÷ 20 = 25'], ['240 cm = 24 000 m', '240 cm = 2.4 m'], ['de 3 a 9: mide 9', 'de 3 a 9: mide 6'], ['la tiza mide 8', 'la tiza mide 8 cm']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: dividir sin tener la misma unidad. Aquí eran 5 m en trozos de 20 cm.', { f1: 1 }],
            ['5 m son 500 cm. Ahora sí: 500 entre 20 son 25 trozos.', {}],
            ['Error 2: multiplicar cuando la unidad nueva es más grande.', { f2: 1 }],
            ['El metro es más grande: 240 entre 100 son 2.4 m. Eso sí tiene sentido.', {}],
            ['Error 3: leer solo la marca final cuando el objeto no empieza en cero.', { f3: 1 }],
            ['Error 4: dar un número sin unidad. Un 8 solo no dice 8 de qué.', { f4: 1 }],
          ], 'Misma unidad antes de operar, pensar si divides o multiplicas, restar marcas y escribir la unidad.'),
          xpHaz('hoja', 'Toca las **dos** igualdades que están bien.', { modo: 'toca', meta: [0, 2], paras: [['60 cm = 0.6 m'], ['4 km = 40 m'], ['800 mL = 0.8 L'], ['2 kg = 0.002 g']], pista: 'Si la unidad de la derecha es más grande, su número debe ser más pequeño. Cuenta los lugares.' }, '$60 \\div 100 = 0.6$ m y $800 \\div 1\\,000 = 0.8$ L. En cambio, 4 km son 4 000 m y 2 kg son 2 000 g.')]],
      },
      previo: {
        'Los prefijos': [['Desde cero: por 10, 100 y 1 000',
          xpMira('dibujo', 'Para cambiar de unidad hay que **multiplicar** o **dividir** por 10, 100 o 1 000. Mira cómo se mueven las cifras.', { dib: casillas, v: { k: 0, t: '3.5' }, alto: 158 }, [
            ['Este número es 3.5: tres unidades y cinco décimas.', {}],
            ['Multiplicar por 10 corre cada cifra una casilla a la izquierda: 35.', { k: 1, t: '3.5 × 10 = 35' }],
            ['Por 100 son dos casillas. El hueco se llena con un cero: 350.', { k: 2, t: '3.5 × 100 = 350' }],
            ['Por 1 000 son tres casillas: 3 500. Tantas casillas como ceros.', { k: 3, t: '3.5 × 1 000 = 3 500' }],
            ['Dividir va al revés: entre 10, una casilla a la derecha: 0.35.', { k: -1, t: '3.5 ÷ 10 = 0.35' }],
            ['Entre 100, dos casillas: 0.035. Multiplicar agranda y dividir achica.', { k: -2, t: '3.5 ÷ 100 = 0.0<tspan>35</tspan>' }],
            ['Una centésima es 1 de 100 partes iguales; una milésima, 1 de 1 000.', { t: '0.01 y 0.00<tspan>1</tspan>' }],
          ], 'Por 10, 100, 1 000 las cifras suben 1, 2 o 3 casillas; al dividir, bajan esas mismas.'),
          xpHaz('casillas', 'Corre las cifras en tu cabeza y pon cada resultado.', { filas: [{ tex: '$6.2 \\times 100$', r: '620' }, { tex: '$47 \\div 100$', r: '0.47' }], fichas: ['620', '0.47', '62', '4.7', '6 200'], pista: 'El 100 tiene dos ceros: son dos casillas. Mira si el número debe crecer o achicarse.' }, '$6.2 \\times 100 = 620$ y $47 \\div 100 = 0.47$.')]],
      },
      practica: {
        'Paso a paso: restar para saber el largo': ['regla-mide'],
        'Paso a paso: ¿esa medida tiene sentido?': ['elige-unidad'],
        'Paso a paso: bajar varios escalones': ['escalera-unidades'],
        'Paso a paso: correr el punto': ['corre-coma'],
        'Paso a paso: subir dividiendo': ['convierte-unidades'],
        'Paso a paso: convertir antes de repartir': ['completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Medir es comparar con una unidad. Resta las marcas, revisa que la medida tenga sentido y usa la misma unidad antes de operar.',
    });
  }

  // =============================================================================================== 2 · masa, volumen y peso
  {
    // Cinco cosas: cuáles son materia.
    const materia = (v, K) => {
      const X = i => 40 + i * 65;
      let h = K.t(170, 20, v.t, 'ta');
      const cosa = [
        () => K.p([[X(0) - 24, 96], [X(0) - 16, 70], [X(0) + 4, 62], [X(0) + 22, 76], [X(0) + 24, 96]], 'fz'),
        () => K.r(X(1) - 8, 48, 16, 12, 'fc', 2) + K.r(X(1) - 17, 60, 34, 38, 'fa', 8),
        () => K.c(X(2), 68, 23, 'ff') + K.l(X(2), 91, X(2) - 6, 108, 'lm'),
        () => `<ellipse class="xf fn d" cx="${X(3)}" cy="92" rx="26" ry="8"/>`,
        () => K.t(X(4), 90, '♪', 'B tg'),
      ];
      ['piedra', 'agua', 'aire', 'sombra', 'música'].forEach((n, i) => {
        h += K.f(v.k - i, cosa[i]() + K.t(X(i), 132, n, 's')) + K.f(v.s - i, K.t(X(i), 158, i < 3 ? 'sí' : 'no', i < 3 ? 'to' : 'tf'));
      });
      return h;
    };
    // Pesas de 100 g que completan un kilogramo.
    const pesas = (v, K) => {
      let h = '';
      for (let i = 0; i < 10; i++) {
        const x = 40 + (i % 5) * 56, y = 24 + Math.floor(i / 5) * 54;
        h += i < R(v.n) ? K.r(x + 14, y, 12, 8, 'fg', 2) + K.r(x - 2, y + 8, 44, 36, 'fg', 6) + K.t(x + 20, y + 31, '100 g', 's') : K.r(x - 2, y + 8, 44, 36, 'fc d', 6);
      }
      return h + K.t(170, 164, v.r, 'b ta');
    };
    // Balanza de dos platos. v.w: pesas disponibles «200,200»; v.n: cuántas van puestas; v.t: inclinación.
    const balanza = (v, K) => {
      const yl = 112 + v.t, yr = 112 - v.t, w = v.w.split(',');
      let h = K.p([[150, 176], [190, 176], [170, 114]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(44, yl - 48, 62, 46, 'ff', 8) + K.t(75, yl - 20, 'bolsa', 's') + K.l(40, yl - 1, 110, yl - 1, 'gr') + K.l(228, yr - 1, 312, yr - 1, 'gr');
      w.slice(0, R(v.n)).forEach((m, i) => { const x = 236 + (i % 2) * 36, y = yr - 26 - Math.floor(i / 2) * 27; h += K.r(x, y, 32, 23, 'fg', 4) + K.t(x + 16, y + 16, m, 's'); });
      return h + K.t(170, 26, 'balanza de dos platos', 's tm') + K.t(170, 200, v.r || '', 'ta');
    };
    // Un cubito de 1 cm³ y un cubo de un litro.
    const espacio = (v, K) => K.t(170, 22, v.t, 'ta') +
      K.f(v.a, K.caja([70, 150], 24, 1, 1, 1, 'fg') + K.t(72, 176, '1 cm³', '')) + K.f(v.b, K.t(72, 200, '= 1 mL', 'tg')) +
      K.f(v.c, K.caja([236, 190], 7, 10, 10, 10, 'fa') + K.t(236, 214, '1 000 cm³ = 1 L', 's ta'));
    // Probeta ampliada: de v.b a v.b + 10, con 5 espacios de 2 mL.
    const rayas = (v, K) => {
      const Y = m => 164 - (m - v.b) * 11.4, y = Y(v.n);
      let h = K.p([[121, y - 7], [136, y - 2], [170, y], [204, y - 2], [219, y - 7], [219, 186], [121, 186]], 'fa');
      h += K.l(120, 24, 120, 187, 'gr') + K.l(220, 24, 220, 187, 'gr') + K.l(120, 187, 220, 187, 'gr');
      for (let i = 0; i <= 5; i++) h += K.l(120, Y(v.b + i * 2), i % 5 ? 138 : 150, Y(v.b + i * 2), i % 5 ? 'lm' : 'lg');
      h += K.t(112, Y(v.b) + 5, v.b, '', 'end') + K.t(112, Y(v.b + 10) + 5, v.b + 10, '', 'end') + K.t(170, 18, 'mL', 's tm');
      h += K.f(v.m, K.t(40, 112, 'menisco', 's tf') + K.l(68, 108, 160, y, 'lf'));
      h += K.f(v.e, `<ellipse class="xf fc" cx="296" cy="${K.n(y)}" rx="17" ry="9"/>` + K.c(292, y, 4, 'fk') + K.l(276, y, 226, y, 'lg d') + K.t(284, y + 28, 'ojo al nivel', 's tg'));
      return h + K.t(170, 212, v.r || '', 's ta');
    };
    // Dos probetas: el agua sola y con un candado hundido.
    const candado = (v, K) => {
      const tubo = (x, mL, hay) => {
        const Y = m => 176 - m * 2.8;
        let h = K.r(x - 30, 30, 60, 150, 'fc', 6) + K.r(x - 28, Y(mL), 56, 178 - Y(mL), 'fa', 3);
        for (let i = 1; i <= 10; i++) h += K.l(x - 30, Y(i * 5), x - (i % 2 ? 22 : 17), Y(i * 5), 'lm');
        if (hay) h += K.arc(x, 156, 8, 0, 180, 'lg gr') + K.r(x - 13, 156, 26, 18, 'fg', 4);
        return h;
      };
      let h = tubo(90, v.a, false) + K.t(90, 198, 'agua sola', 's tm');
      h += K.f(v.l, K.t(90, 176 - v.a * 2.8 - 8, `${R(v.a)} mL`, 'ta'));
      h += K.f(v.w, tubo(250, v.d, true) + K.t(250, 176 - v.d * 2.8 - 8, `${R(v.d)} mL`, 'tg') + K.t(250, 198, 'con el candado', 's tm'));
      return h + K.t(170, 220, v.r, 's to');
    };
    // Una caja que se llena por capas de cubitos.
    const capas = (a, b, u, cuenta) => (v, K) => {
      let h = K.caja([150, 180], u, a, b, Math.max(0.001, v.c), 'fa');
      h += K.t(284, 60, `capas: ${R(v.c)}`, 'ta');
      if (cuenta) h += K.t(284, 86, `cubitos: ${a * b * R(v.c)}`, 's tg');
      return h + K.t(170, 208, v.r || '', 's to');
    };
    // Empujar, jalar y la gravedad.
    const fuerzas = (v, K) => K.t(170, 20, 'fuerza: un empujón o un jalón', 'ta') +
      K.f(v.a, K.r(60, 70, 40, 40, 'fa', 5) + K.ar(16, 90, 56, 90, 'lf gr') + K.t(58, 142, 'empujón', 's')) +
      K.f(v.b, K.r(124, 62, 52, 60, 'fc', 5) + K.r(146, 80, 42, 22, 'fg', 4) + K.ar(190, 91, 228, 91, 'lf gr') + K.t(174, 142, 'jalón', 's')) +
      K.f(v.c, K.c(286, 58, 13, 'ff') + K.l(286, 45, 292, 38, 'lo') + K.ar(286, 76, 286, 112, 'lf gr') + K.l(250, 120, 322, 120, 'lg gr') + K.t(286, 142, 'gravedad', 's')) +
      K.f(v.n, K.t(170, 174, 'unidad de fuerza: newton (N)', 'tg')) + K.f(v.m, K.t(170, 200, 'sostener 100 g: cerca de 1 N', 's to'));
    // Balanza, probeta y dinamómetro.
    const tres = (v, K) => {
      let h = K.p([[48, 116], [72, 116], [60, 82]], 'fa') + K.l(20, 82, 100, 82, 'la gr') + K.r(22, 62, 24, 18, 'ff', 3) + K.r(74, 66, 22, 14, 'fg', 3);
      h += K.r(154, 44, 32, 74, 'fc', 4) + K.r(156, 78, 28, 38, 'fA', 2);
      for (let i = 1; i < 6; i++) h += K.l(154, 118 - i * 12, 164, 118 - i * 12, 'lm');
      const largo = 40 + 24 * v.s, zig = [];
      for (let i = 0; i <= 8; i++) zig.push([280 + (i === 0 || i === 8 ? 0 : i % 2 ? 9 : -9), 30 + largo * i / 8]);
      h += K.l(254, 30, 306, 30, 'gr') + K.pl(zig, 'lm') + K.r(266, 30 + largo, 28, 24, 'fg', 4);
      [[60, 'balanza', 'masa', 'g o kg'], [170, 'probeta', 'volumen', 'mL o L'], [280, 'dinamómetro', 'peso', 'newtons: N']].forEach(([x, n, m, u], i) => {
        h += K.t(x, 144, n, 's') + K.f(v.k - i, K.t(x, 166, m, 'ta') + K.t(x, 186, u, 's tm'));
      });
      return h + K.f(v.e, K.t(170, 212, 'regla: longitud · reloj: tiempo', 's tg'));
    };
    // El peso de la misma maleta en la Tierra y en la Luna (flechas a escala).
    const maleta = (v, K) => {
      const col = (x, lugar, g, largo, n, ver) => K.t(x, 48, lugar, '') + K.f(v.g, K.t(x, 66, g, 's tg')) +
        K.r(x - 30, 78, 60, 30, 'fa', 6) + K.t(x, 98, '20 kg', 's') + K.ar(x, 110, x, 110 + largo, 'lf gr') + K.f(ver, K.t(x, 196, n, 'b tf'));
      let h = K.t(170, 22, 'peso = masa × g', 'b ta');
      h += K.f(v.t, col(86, 'Tierra', 'g: unos 10 N/kg', 64, '200 N', 1));
      h += K.f(v.l, col(254, 'Luna', 'g: 1.6 N/kg', 11, '32 N', v.v));
      return h + K.t(170, 220, v.r || '', 's to');
    };
    // Una persona de 45 kg en dos lugares.
    const dos = (v, K) => K.t(86, 22, 'Tierra: g = 10', 'ta') + K.t(254, 22, 'Luna: g = 1.6', 'tg') +
      VV.persona(86, 62, '45 kg', 'fa') + VV.persona(254, 62, '45 kg', 'fg') + K.l(170, 36, 170, 168, 'ls d') +
      K.f(v.a, K.t(86, 118, '45 × 10', '') + K.t(86, 142, '= 450 N', 'b ta')) +
      K.f(v.b, K.t(254, 112, '45 × 1 = 45', 's')) + K.f(v.c, K.t(254, 132, '45 × 0.6 = 27', 's')) + K.f(v.d, K.t(254, 158, '45 + 27 = 72 N', 'tg')) +
      K.f(v.e, K.r(50, 178, 240, 30, 'fo', 8) + K.t(170, 198, 'masa: 45 kg en los dos', 's'));

    xpDetalla('icf-cn-medir-2', {
      antes: [
        ['Desde cero: ¿qué es la materia?',
          xpMira('dibujo', 'Esta lección habla de las cosas que te rodean. En ciencias, aquello de lo que están hechas se llama **materia**.', { dib: materia, v: { k: 0, s: 0, t: '¿qué es materia?' }, alto: 172 }, [
            ['Materia es todo lo que ocupa un espacio y tiene masa.', {}],
            ['Una piedra es materia: ocupa un lugar y cuesta levantarla.', { k: 1, s: 1 }],
            ['El agua también: llena una botella y la hace más difícil de cargar.', { k: 2, s: 2 }],
            ['El aire es materia aunque no se vea: al inflar un balón ocupa su interior.', { k: 3, s: 3 }],
            ['Una sombra no es materia: no ocupa espacio ni tiene masa. La música tampoco.', { k: 5, s: 5 }],
            ['A la materia se le pueden medir cosas distintas. Vamos una por una.', { t: '¿qué se le puede medir?' }],
          ], 'Materia es lo que ocupa espacio y tiene masa, aunque sea un gas que no se ve.'),
          xpHaz('hoja', 'Toca las **dos** cosas que son materia.', { modo: 'toca', meta: [1, 3], paras: [['El eco de un grito'], ['La arena de una playa'], ['La sombra de un poste'], ['El gas guardado en una pipeta de cocina']], pista: 'Pregunta si ocupa un espacio y si tiene masa, aunque no se vea.' }, 'La arena y el gas ocupan espacio y tienen masa; el eco y la sombra, no.')],
        ['Desde cero: gramos y kilogramos',
          xpMira('dibujo', 'La **masa** de algo se escribe en **gramos** o en **kilogramos**. Antes de usar la balanza, repasemos cómo se juntan.', { dib: pesas, v: { n: 0, r: 'g y kg' }, alto: 176 }, [
            ['La masa se mide en gramos, g, y en kilogramos, kg.', {}],
            ['Esta pesa pequeña tiene una masa de 100 gramos.', { n: 1, r: '100 g' }],
            ['Cinco pesas iguales juntan 500 gramos.', { n: 5, r: '5 × 100 = 500 g' }],
            ['Diez pesas juntan 1 000 gramos.', { n: 10, r: '10 × 100 = 1 000 g' }],
            ['A 1 000 gramos se les llama 1 kilogramo. Es la misma masa.', { r: '1 000 g = 1 kg' }],
          ], 'Las masas se suman. 1 kg = 1 000 g.'),
          xpHaz('casillas', 'Junta las masas.', { filas: [{ tex: '$3$ pesas de $200$ g', r: '600 g' }, { tex: '$2$ kg en gramos', r: '2 000 g' }], fichas: ['600 g', '2 000 g', '200 g', '203 g', '500 g'], pista: 'Repite la pesa tantas veces como haya. Cada kilogramo trae mil gramos.' }, '$3 \\cdot 200 = 600$ g y $2$ kg $= 2\\,000$ g.')],
      ],
      previo: {
        'El volumen y la probeta': [['Desde cero: el espacio que ocupa',
          xpMira('dibujo', 'Segunda pregunta sobre la materia: ¿cuánto **espacio** ocupa? Eso es el **volumen**. Tiene dos tipos de unidades.', { dib: espacio, v: { a: 0, b: 0, c: 0, t: 'volumen: espacio ocupado' }, alto: 226 }, [
            ['Volumen es cuánto espacio ocupa algo.', {}],
            ['Este dado mide 1 cm por cada lado: ocupa 1 centímetro cúbico, 1 cm³.', { a: 1 }],
            ['El 3 pequeño recuerda que cuentan tres medidas: largo, ancho y alto.', { t: 'largo, ancho y alto' }],
            ['Ese mismo espacio, lleno de líquido, se llama 1 mililitro: 1 mL.', { b: 1, t: '1 cm³ = 1 mL' }],
            ['Un cubo de 10 cm de lado guarda 1 000 dados pequeños: es 1 litro.', { c: 1, t: '1 000 mL = 1 L' }],
          ], '1 cm³ = 1 mL, y 1 000 cm³ = 1 000 mL = 1 L.'),
          xpHaz('casillas', 'El mismo espacio con otro nombre.', { filas: [{ tex: '$250$ cm³ en mL', r: '250' }, { tex: '$3$ L en cm³', r: '3 000' }], fichas: ['250', '3 000', '25', '300', '2 500'], pista: 'Un centímetro cúbico es igual a un mililitro, y un litro trae mil.' }, '$250$ cm³ $= 250$ mL y $3$ L $= 3\\,000$ cm³.')],
        ['Paso a paso: leer la probeta',
          xpMira('dibujo', 'La **probeta** es un tubo de vidrio o plástico con rayas. Antes de leerla, averigua **cuánto vale cada raya**.', { dib: rayas, v: { b: 20, n: 20, m: 0, e: 0, r: '' }, alto: 220 }, [
            ['La probeta sirve para medir el volumen de un líquido.', {}],
            ['Entre 20 y 30 mL hay 5 espacios iguales: cada raya vale 2 mL.', { r: '10 ÷ 5 = 2 mL por raya' }],
            ['El agua forma una curva llamada menisco. Se lee en su punto más bajo.', { n: 26, m: 1, r: 'se lee el fondo de la curva' }],
            ['Pon los ojos a la altura del agua, no la mires desde arriba.', { e: 1 }],
            ['El fondo de la curva está 3 rayas sobre el 20: son 20 más 6, o sea 26 mL.', { r: '20 + 3 × 2 = 26 mL' }],
          ], 'Halla cuánto vale cada raya y lee el punto más bajo del menisco, con los ojos a su altura.'),
          xpHaz('dibujo', 'Llena esta probeta hasta que marque **38 mL**.', { dib: rayas, v: { b: 30, n: 30, m: 0, e: 0, r: '' }, metas: { n: 38 }, alto: 260,
            manijas: [{ k: 'n', min: 30, max: 40, paso: 2, et: 'echa agua', rot: () => '' }] }, 'Cada raya vale 2 mL: 38 mL son cuatro rayas por encima del 30.')]],
        'El peso y la gravedad': [['Desde cero: fuerza y gravedad',
          xpMira('dibujo', 'Tercera pregunta: **con qué fuerza** cae algo. Antes hay que saber qué es una **fuerza** y qué es la **gravedad**.', { dib: fuerzas, v: { a: 0, b: 0, c: 0, n: 0, m: 0 }, alto: 210 }, [
            ['Una fuerza es un empujón o un jalón.', {}],
            ['Cuando empujas una caja, le haces una fuerza.', { a: 1 }],
            ['Cuando abres un cajón, lo jalas: también es una fuerza.', { b: 1 }],
            ['La Tierra jala hacia abajo todo lo que tiene masa. Ese jalón es la gravedad.', { c: 1 }],
            ['Las fuerzas se miden en newtons, que se escriben con una N.', { n: 1 }],
            ['Para sostener algo de 100 gramos haces cerca de 1 newton de fuerza.', { m: 1 }],
          ], 'La gravedad es el jalón de un planeta o luna. Las fuerzas se miden en newtons (N).'),
          xpHaz('hoja', 'Pon al margen qué clase de fuerza actúa.', { modo: 'margen', rotulos: ['gravedad', 'empujón', 'jalón'], meta: [1, 0, 2], paras: [['Cierras una gaveta desde afuera, hacia adentro'], ['Un mango se suelta y cae de la rama'], ['Arrastras un trineo con una cuerda']], pista: 'Mira si algo empuja, si algo tira o si nadie toca y aun así cae.' }, 'Empujar la gaveta es un empujón; el mango cae por la gravedad; la cuerda jala.')]],
      },
      luego: {
        'La masa y la balanza': [['Paso a paso: sumar las pesas',
          xpMira('dibujo', 'La **balanza de dos platos** compara dos masas. Cuando queda **derecha**, a cada lado hay la misma masa.', { dib: balanza, v: { w: '200,200,200,100', n: 0, t: 16, r: '' }, alto: 210 }, [
            ['A un lado va la bolsa; al otro se ponen pesas de masa conocida.', {}],
            ['Con 200 g el plato de las pesas sigue arriba: la bolsa tiene más masa.', { n: 1, t: 12, r: '200 g: faltan pesas' }],
            ['Con dos y tres pesas de 200 g la barra se va enderezando.', { n: 3, t: 3, r: '600 g: falta poco' }],
            ['Al sumar una de 100 g, la barra queda derecha.', { n: 4, t: 0, r: 'quedó derecha' }],
            ['Derecha quiere decir masas iguales. Entonces se suman las pesas.', { r: '200+200+200+100 = 700 g' }],
            ['En la Luna se equilibraría con las mismas pesas: compara materia.', { r: 'en la Luna: también 700 g' }],
          ], 'Balanza derecha: la masa del objeto es la suma de todas las pesas del otro plato.'),
          xpHaz('dibujo', 'Esta bolsa equilibra las pesas que ves. Arrastra **su masa**.', { dib: balanza, v: { w: '400,400,100,50', n: 4, t: 0, g: 0 }, metas: { g: 950 }, alto: 244,
            manijas: [{ k: 'g', min: 0, max: 1200, paso: 50, et: 'masa de la bolsa (g)' }], lee: v => `$${v.g}$ g` }, '$400 + 400 + 100 + 50 = 950$ g.')]],
        'El volumen y la probeta': [['Paso a paso: restar para saber el volumen',
          xpMira('dibujo', 'Un objeto de forma rara se mide **hundiéndolo** en agua. Lo que **sube** el nivel es el volumen del objeto.', { dib: candado, v: { a: 24, d: 24, l: 0, w: 0, r: '' }, alto: 228 }, [
            ['Un candado tiene curvas y huecos: con una regla no se mide su volumen.', {}],
            ['Primero se anota el agua sola: 24 mL.', { l: 1 }],
            ['Se mete el candado, que se hunde del todo: el agua sube a 39 mL.', { w: 1, d: 39 }],
            ['No hay más agua que antes: el candado la empujó hacia arriba.', { r: 'el candado empuja el agua' }],
            ['Se resta: 39 menos 24 son 15 mL. Ese es el volumen del candado.', { r: '39 − 24 = 15 mL' }],
            ['Cuidado: 39 mL es hasta dónde llega el agua, no lo que ocupa el candado.', { r: '39 es el nivel, no el objeto' }],
          ], 'Volumen del objeto = nivel con el objeto − nivel del agua sola.'),
          xpHaz('casillas', 'Al hundir dos objetos, el agua subió así. Pon el **volumen** de cada objeto.', { filas: [{ tex: 'de $55$ a $78$ mL', r: '23 mL' }, { tex: 'de $12$ a $20$ mL', r: '8 mL' }], fichas: ['23 mL', '8 mL', '78 mL', '32 mL', '133 mL'], pista: 'Quita del nivel final el agua que ya estaba antes.' }, '$78 - 55 = 23$ mL y $20 - 12 = 8$ mL.')],
        ['Paso a paso: contar cubitos por capas',
          xpMira('dibujo', 'Una caja también tiene volumen. Se cuenta cuántos **cubitos de 1 cm³** caben, **capa por capa**.', { dib: capas(4, 3, 22, true), v: { c: 0, r: '' }, alto: 214 }, [
            ['Esta caja se llena con cubitos de 1 cm³, uno junto a otro.', {}],
            ['En el piso caben 4 a lo largo y 3 a lo ancho: 4 por 3 son 12.', { r: 'piso: 4 × 3 = 12 cubitos' }],
            ['Al llenar ese piso queda una capa: 12 cm³.', { c: 1, r: '1 capa = 12 cm³' }],
            ['Con tres capas iguales son 12, 24 y 36 cm³.', { c: 3, r: '3 capas = 36 cm³' }],
            ['¿Cuántas capas dan 60 cm³? Se divide el total entre una capa.', { r: '60 ÷ 12 = ?' }],
            ['60 entre 12 son 5: hacen falta cinco capas.', { c: 5, r: '5 capas = 60 cm³' }],
          ], 'Volumen = cubitos de una capa × número de capas. Capas = volumen ÷ una capa.'),
          xpHaz('dibujo', 'El piso de esta caja es de **3 por 3** cubitos. Apila capas hasta tener **36 cm³**.', { dib: capas(3, 3, 18, false), v: { c: 1 }, metas: { c: 4 }, alto: 240,
            manijas: [{ k: 'c', min: 1, max: 7, paso: 1, et: 'capas' }] }, 'Cada capa tiene 9 cm³ y $36 \\div 9 = 4$ capas.')]],
        'El peso y la gravedad': [['Paso a paso: cada instrumento',
          xpMira('dibujo', 'Repasemos despacio los **instrumentos**: cada uno mide una magnitud y usa sus propias unidades.', { dib: tres, v: { k: 0, s: 0, e: 0 }, alto: 220 }, [
            ['Cada instrumento sirve para medir una magnitud distinta.', {}],
            ['En la balanza, un queso queda parejo con pesas conocidas: eso da su masa.', { k: 1 }],
            ['En la probeta, el jugo sube hasta una raya: dice cuánto espacio ocupa.', { k: 2 }],
            ['El dinamómetro es un resorte con gancho que se estira según el jalón.', { s: 1 }],
            ['Ese jalón de la Tierra es el peso, y se escribe en newtons.', { k: 3 }],
            ['Para el largo, o longitud, está la regla; para el tiempo, el reloj.', { e: 1 }],
          ], 'Antes de escoger aparato, di qué buscas: materia, espacio, fuerza, largo o tiempo.'),
          xpHaz('hoja', 'Pon al margen el instrumento que usarías.', { modo: 'margen', rotulos: ['balanza', 'probeta', 'dinamómetro'], meta: [1, 2, 0], paras: [['Saber cuánta leche hay en un frasco'], ['Saber con qué fuerza cuelga una sandía'], ['Saber cuánta materia hay en un paquete de café']], pista: 'Primero di la magnitud de cada caso: espacio, fuerza o materia.' }, 'La leche en la probeta, la sandía en el dinamómetro y el café en la balanza.')],
        ['Paso a paso: calcular el peso',
          xpMira('dibujo', 'El peso se puede **calcular** sin resorte: se multiplica la masa por la **gravedad** del lugar, que se escribe **g**.', { dib: maleta, v: { g: 0, t: 0, l: 0, v: 0, r: '' }, alto: 228 }, [
            ['Peso es igual a masa multiplicada por g.', {}],
            ['g dice cuántos newtons jalan a cada kilogramo. Esta g no es el gramo.', { g: 1, r: 'g: newtons por cada kg' }],
            ['Una maleta de 20 kg en la Tierra: 20 por 10 son 200 N.', { t: 1, r: '20 × 10 = 200 N' }],
            ['En la Luna g es 1.6. Para 20 por 1.6, parte el 1.6 en 1 y 0.6.', { l: 1, r: '1.6 = 1 + 0.6' }],
            ['20 por 1 es 20. Para 20 por 0.6: 20 por 6 son 120, y corre el punto: 12.', { r: '20 y 12' }],
            ['Se suman: 20 más 12 son 32 N. Pesa mucho menos allá, con igual masa.', { v: 1, r: '20 + 12 = 32 N' }],
          ], 'Peso (N) = masa (kg) × g (N por cada kg). Con 1.6: la masa más 0.6 veces la masa.'),
          xpHaz('casillas', 'Un bulto de **25 kg**. En la Tierra g = 10 N por kg; en la Luna, 1.6.', { filas: [{ tex: 'peso en la Luna', r: '40 N' }, { tex: 'peso en la Tierra', r: '250 N' }], fichas: ['40 N', '250 N', '25 N', '2.5 N', '400 N'], pista: 'Multiplica los 25 kg por la g de cada lugar. Para 1.6, parte en 1 y 0.6.' }, '$25 \\cdot 1.6 = 25 + 15 = 40$ N y $25 \\cdot 10 = 250$ N.')]],
        'Más difícil: la misma masa, distinto peso': [['Paso a paso: dos lugares, una persona',
          xpMira('dibujo', 'Resolvamos un problema completo: **cuánto pesa** alguien en dos lugares y **qué pasa con su masa**.', { dib: dos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Una joven de 45 kg quiere saber su peso en la Tierra y en la Luna.', {}],
            ['En la Tierra: 45 por 10 son 450 N.', { a: 1 }],
            ['En la Luna es 45 por 1.6. Primero 45 por 1: son 45.', { b: 1 }],
            ['Luego 45 por 0.6: 45 por 6 es 270 y, corriendo el punto, 27.', { c: 1 }],
            ['Se suma: 45 más 27 son 72 N en la Luna.', { d: 1 }],
            ['¿Y su masa allá? Sigue siendo 45 kg: no perdió materia.', { e: 1 }],
          ], 'Calcula cada peso con su g. La masa se copia igual: no depende del lugar.'),
          xpHaz('casillas', 'Un niño de **15 kg** viaja a la Luna, donde g = 1.6 N por kg.', { filas: [{ tex: 'su peso allá', r: '24 N' }, { tex: 'su masa allá', r: '15 kg' }], fichas: ['24 N', '15 kg', '150 N', '9 N', '24 kg'], pista: 'Para el peso, multiplica por 1.6. Para la masa, piensa si cambió su materia.' }, 'Peso: $15 \\cdot 1.6 = 15 + 9 = 24$ N. Masa: los mismos 15 kg.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Tres **errores** que se repiten mucho. Casi siempre vienen de mezclar las palabras masa, peso y volumen.', { dib: malBien([['su peso es 3 kg', 'masa 3 kg, peso 30 N'], ['allá pierde materia', 'igual masa, menos peso'], ['volumen: 75 mL', '75 − 54 = 21 mL']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: decir en ciencias que algo «pesa 3 kilos».', { f1: 1 }],
            ['Los kilos miden la masa. El peso va en newtons: en la Tierra, unos 30 N.', {}],
            ['Error 2: creer que un ladrillo llevado a Marte tiene menos materia.', { f2: 1 }],
            ['La materia es la misma. Lo que cambia es el jalón de la gravedad: el peso.', {}],
            ['Como pesa menos, allá cuesta menos levantarlo con los mismos brazos.', {}],
            ['Error 3: tomar el nivel final de la probeta como volumen del objeto.', { f3: 1 }],
            ['Hay que restar el agua que ya estaba: 75 menos 54 son 21 mL.', {}],
          ], 'Kilos: masa. Newtons: peso. La masa no cambia al viajar y un volumen hundido es una resta.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['En Marte una roca tiene menos masa'], ['La masa de una roca es igual en Marte'], ['En la Luna una roca pesa menos'], ['El peso se mide en kilogramos']], pista: 'Separa la materia de la roca de la fuerza con que la jalan.' }, 'La masa se conserva y el peso baja donde la gravedad es menor; el peso va en newtons.')]],
      },
      practica: {
        'Paso a paso: sumar las pesas': ['balanza-masa'],
        'Paso a paso: restar para saber el volumen': ['probeta-desplaza'],
        'Paso a paso: contar cubitos por capas': ['capas-caja'],
        'Paso a paso: cada instrumento': ['que-mide'],
        'Paso a paso: calcular el peso': ['peso-planeta'],
        'Paso a paso: dos lugares, una persona': ['completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Masa es materia (balanza, kg), volumen es espacio (probeta, mL) y peso es fuerza (N): masa por g.',
    });
  }

  // =============================================================================================== 3 · gráficas de dos ejes
  {
    // Tabla de datos de una mata de fríjol.
    const tabla = (cab, filas) => (v, K) => {
      const alto = filas.length > 4 ? 26 : 32;
      let h = K.r(56, 12, 228, 28, v.c > 0.5 ? 'fg' : 'fa', 6) + K.t(110, 31, cab[0], '') + K.t(222, 31, cab[1], '');
      filas.forEach(([a, b], i) => {
        const y = 44 + i * alto;
        h += K.f(v.k - i, K.r(56, y, 228, alto - 4, R(v.h) === i + 1 ? 'fo' : 'fc', 5) + K.t(110, y + alto / 2 + 3, a, '') + K.t(222, y + alto / 2 + 3, b, ''));
      });
      return h + K.t(170, 194, v.r || '', 's to');
    };
    // Una recta con marcas cada v.s.
    const regleta = (v, K) => {
      let h = K.t(170, 24, 'una recta con marcas', 'ta') + K.l(20, 80, 322, 80, 'gr');
      for (let i = 0; i <= 6; i++) {
        const x = 30 + i * 46.5;
        h += K.l(x, 72, x, 88, 'lm') + K.f(v.o, K.t(x, 108, R(i * v.s), 's'));
      }
      h += K.f(v.p, K.c(216, 80, 7, 'fF'));
      h += K.f(v.o, K.t(170, 136, `cada paso vale ${R(v.s)}`, 'b tg'));
      return h + K.f(v.b, K.t(216, 56, `punto: ${R(4 * v.s)}`, 'tf'));
    };
    // Armar los ejes de una gráfica: la estatura según la edad.
    const arma = (v, K) => {
      const px = e => 70 + e / 10 * 240, py = c => 150 - c / 140 * 100;
      let h = K.l(70, 150, 318, 150, 'lm') + K.l(70, 150, 70, 46, 'lm');
      h += K.f(v.t, K.t(170, 18, 'La estatura según la edad', 'b'));
      h += K.f(v.x, K.t(200, 188, 'edad (años)', 'ta'));
      h += K.f(v.y, K.t(10, 38, 'estatura (cm)', 'tf', 'start'));
      h += K.f(v.n, [2, 4, 6, 8].map(e => K.l(px(e), 150, px(e), 155, 'lm') + K.t(px(e), 168, e, 's tm')).join('') + [40, 80, 120].map(c => K.l(70, py(c), 318, py(c), 'ls') + K.t(62, py(c) + 4, c, 's tm', 'end')).join(''));
      h += K.f(v.p, [[2, 86], [4, 101], [6, 115], [8, 127]].map(([e, c]) => K.c(px(e), py(c), 5, 'fa')).join(''));
      return h + K.f(v.k, VV.persona(300, 96, '', 'fg') + K.l(278, 66, 322, 112, 'lf gr') + K.l(322, 66, 278, 112, 'lf gr') + K.t(210, 94, 'no va en un eje', 's tf'));
    };
    // Poner un punto: primero a lo largo, después hacia arriba.
    const cometa = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 25, sy: 5, ex: 'segundo', ey: 'altura (m)' });
      let h = g.h;
      h += K.l(g.px(0), g.py(0), g.px(v.a), g.py(0), 'lg gr') + K.l(g.px(v.a), g.py(0), g.px(v.a), g.py(v.b), 'la gr');
      if (v.o > 0.5) h += K.c(g.px(v.a), g.py(v.b), 6.5, 'fF');
      return h + K.t(220, 18, v.r || '', 'b to');
    };
    const libre = (g) => (v, K) => {
      const q = plano(K, g);
      return q.h + K.l(q.px(v.x), q.py(0), q.px(v.x), q.py(v.y), 'la d') + K.l(q.px(0), q.py(v.y), q.px(v.x), q.py(v.y), 'la d');
    };
    const arrastra = (xm, ym, sx, sy) => [{ k: ['x', 'y'], min: [0, 0], max: [xm, ym], paso: [sx, sy], r: 11, en: v => [56 + v.x / xm * 250, 160 - v.y / ym * 118], de: (a, b) => [(a - 56) / 250 * xm, (160 - b) / 118 * ym] }];
    // Barras con líneas de 40 en 40.
    const lineas = (v, K) => {
      const Y = m => 165 - m / 120 * 130;
      let h = '';
      for (let m = 0; m <= 120; m += 40) h += K.l(48, Y(m), 320, Y(m), m ? 'ls' : 'lm') + K.t(40, Y(m) + 4, m, 's', 'end');
      [['enero', v.a], ['febrero', v.b], ['marzo', v.c]].forEach(([m, val], i) => {
        const x = 96 + i * 80;
        h += K.r(x - 22, Y(val), 44, 165 - Y(val), i === 1 ? 'fg' : 'fa', 3) + K.t(x, 182, m, 's');
        if (v.k >= i + 0.5) h += K.t(x, Y(val) - 7, [40, 60, 110][i], 'to');
      });
      return h + K.t(180, 16, v.r || '', 'ta');
    };
    // De la tabla a las barras (líneas de 10 en 10).
    const aBarras = (v, K) => {
      const Y = m => 165 - m * 2.4;
      let h = K.t(48, 44, 'botellas', 's tm');
      [['rojo', 35], ['azul', 20], ['verde', 45]].forEach(([n, q], i) => { h += K.r(8, 54 + i * 32, 82, 28, 'fc', 6) + K.t(49, 73 + i * 32, `${n}: ${q}`, 's'); });
      for (let m = 0; m <= 50; m += 10) h += K.l(142, Y(m), 326, Y(m), v.h > 0.5 && m ? 'lg' : m ? 'ls' : 'lm') + K.t(134, Y(m) + 4, m, 's', 'end');
      [['rojo', v.a, 'ff'], ['azul', v.b, 'fa'], ['verde', v.c, 'fo']].forEach(([n, val, cls], i) => {
        const x = 174 + i * 60;
        h += K.r(x - 18, Y(val), 36, 165 - Y(val), cls, 3) + K.t(x, 182, n, 's');
      });
      return h + K.t(170, 20, v.r || '', 'ta');
    };
    // Una sola barra para subir (líneas de 20 en 20).
    const unaBarra = (v, K) => {
      const Y = m => 150 - m * 1.1;
      let h = '';
      for (let m = 0; m <= 120; m += 20) h += K.l(60, Y(m), 300, Y(m), m ? 'ls' : 'lm') + K.t(50, Y(m) + 4, m, 's', 'end');
      return h + K.r(150, Y(v.h), 60, 150 - Y(v.h), 'ff', 3);
    };
    // La temperatura de una nevera: baja, se queda y sube.
    const nevera = (v, K) => {
      const g = plano(K, { xm: 6, sx: 1, ym: 12, sy: 2, ex: 'horas', ey: '°C' });
      return g.h + tramos(K, g, [[0, 10], [2, 4], [4, 4], [6, 8]], v.k) + K.t(200, 20, v.r || '', 'b ta');
    };
    // Dos restas: cuánto cambió y cuánto duró.
    const restas = (v, K) => {
      const tanque = (x, litros, hora, ver) => K.r(x - 34, 36, 68, 84, 'fc', 6) + K.f(ver, K.r(x - 32, 118 - litros * 3.4, 64, litros * 3.4, 'fa', 3) + K.t(x, 140, `${hora}: ${R(litros)} L`, ''));
      let h = tanque(90, v.a, '7 h', v.u) + tanque(250, v.b, '11 h', v.w) + K.ar(138, 80, 202, 80, 'lm');
      h += K.f(v.e, K.t(170, 20, 'final − comienzo', 'b tg'));
      return h + K.f(v.c, K.t(170, 170, 'cambió: 22 − 10 = 12 L', 'ta')) + K.f(v.d, K.t(170, 196, 'duró: 11 − 7 = 4 h', 'tg'));
    };
    // El estanque: cuánto sube en cada hora.
    const estanque = (v, K) => {
      const g = plano(K, { xmin: 2, xm: 7, sx: 1, ym: 4, sy: 1, ex: 'hora (p. m.)', ey: 'metros' });
      let h = g.h + K.l(g.px(2), g.py(1.4), g.px(7), g.py(3.4), 'la gr') + K.c(g.px(2), g.py(1.4), 5, 'fa') + K.c(g.px(7), g.py(3.4), 5, 'fa');
      h += K.f(v.v, K.l(g.px(7) + 4, g.py(1.4), g.px(7) + 4, g.py(3.4), 'lf gr') + K.t(g.px(7) - 4, g.py(2.1), '2 m', 'tf', 'end'));
      h += K.f(v.h, K.l(g.px(2), g.py(1.4), g.px(7), g.py(1.4), 'lg gr') + K.t(g.px(4.5), g.py(1.4) + 18, '5 horas', 's tg'));
      for (let i = 0; i < R(v.s); i++) h += K.l(g.px(2 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * i), 'lo d') + K.l(g.px(3 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * (i + 1)), 'lo gr');
      return h + K.t(210, 16, v.r || '', 's to');
    };

    xpDetalla('icf-cn-medir-3', {
      antes: [
        ['Desde cero: datos en una tabla',
          xpMira('dibujo', 'Empecemos por lo que se va a dibujar: los **datos**. Lo primero suele ser anotarlos en una **tabla** de filas y columnas.', { dib: tabla(['día', 'altura (cm)'], [[1, 3], [2, 5], [3, 6], [4, 9]]), v: { k: 0, h: 0, c: 0, r: '' }, alto: 200 }, [
            ['Un dato es algo que se anota al observar o al medir.', {}],
            ['Ana mide su mata de fríjol cada día y lo apunta en una tabla.', { k: 2 }],
            ['La primera columna dice el día; la segunda, la altura en centímetros.', { c: 1 }],
            ['Cada fila junta dos datos: el día 3 va con 6 cm.', { k: 4, c: 0, h: 3 }],
            ['La tabla sirve, pero un dibujo deja ver el cambio de un solo vistazo.', { h: 0, r: 'ahora: dibujar esos datos' }],
          ], 'En una tabla, cada fila une dos datos que van juntos.'),
          xpHaz('dibujo', 'Una tienda anotó las arepas vendidas. Marca la fila del **día en que se vendieron 21**.', { dib: tabla(['día', 'arepas'], [['lunes', 12], ['martes', 18], ['miércoles', 9], ['jueves', 21], ['viernes', 15]]), v: { k: 5, h: 1, c: 0, r: '' }, metas: { h: 4 }, alto: 244,
            manijas: [{ k: 'h', min: 1, max: 5, paso: 1, et: 'mueve la marca' }] }, 'La fila del jueves une ese día con 21 arepas.')],
        ['Desde cero: la escala',
          xpMira('dibujo', 'Una gráfica usa rectas con **marcas**. La **escala** es lo que vale cada paso de una marca a la siguiente.', { dib: regleta, v: { s: 1, o: 0, p: 0, b: 0 }, alto: 150 }, [
            ['En una gráfica hay rectas con marcas igual de separadas.', {}],
            ['Si cada paso vale 1, las marcas dicen 0, 1, 2, 3.', { o: 1 }],
            ['Pongamos un punto sobre la cuarta marca después del 0.', { p: 1 }],
            ['El mismo dibujo puede ir de 5 en 5: 0, 5, 10, 15.', { s: 5 }],
            ['O de 20 en 20. A lo que vale cada paso se le llama escala.', { s: 20 }],
            ['El punto no se movió, pero ahora vale 80 en vez de 4.', { b: 1 }],
          ], 'Antes de leer una gráfica, averigua cuánto vale cada paso.'),
          xpHaz('casillas', 'La primera marca es el 0. Pon el número que se pide, contando pasos después del 0.', { filas: [{ tex: 'de $10$ en $10$, paso $3$', r: '30' }, { tex: 'de $4$ en $4$, paso $5$', r: '20' }], fichas: ['30', '20', '13', '9', '25'], pista: 'Multiplica lo que vale un paso por los pasos que diste desde el cero.' }, '$3 \\cdot 10 = 30$ y $5 \\cdot 4 = 20$.')],
      ],
      luego: {
        'Desde cero: dos ejes': [['Paso a paso: armar los ejes',
          xpMira('dibujo', 'Armemos una gráfica completa. Las dos rectas que la sostienen se llaman **ejes**, y cada una lleva algo distinto.', { dib: arma, v: { t: 0, x: 0, y: 0, k: 0, n: 0, p: 0 }, alto: 196 }, [
            ['Vamos a dibujar la estatura de un niño según su edad.', {}],
            ['Arriba va el título: dice de qué trata la gráfica.', { t: 1 }],
            ['Abajo va lo que se escoge para medir: la edad, en años.', { x: 1 }],
            ['A la izquierda va lo que resulta al medir: la estatura, en centímetros.', { y: 1 }],
            ['El niño no es un número con unidad: no va en ninguno de los ejes.', { k: 1 }],
            ['Al final se ponen números en pasos iguales y los puntos de los datos.', { k: 0, n: 1, p: 1 }],
          ], 'Título arriba; abajo lo que se escoge, a la izquierda lo que se mide; cada eje con su unidad.'),
          xpHaz('hoja', 'Vas a graficar una caminata. Pon al margen dónde va cada cosa.', { modo: 'margen', rotulos: ['en ningún eje', 'eje de abajo', 'eje de la izquierda'], meta: [2, 1, 0], paras: [['Los kilómetros que lleva recorridos'], ['Las horas que han pasado'], ['El nombre de la persona que camina']], pista: 'Una cosa la escoges para saber cuándo medir, otra la mides y otra no es una cantidad.' }, 'Las horas abajo, los kilómetros a la izquierda y el nombre en ningún eje.')]],
        'Leer un punto y una barra': [['Paso a paso: poner un punto',
          xpMira('dibujo', 'Ahora al revés: tienes un **dato** y quieres **ubicarlo**. Son dos movimientos, siempre en el mismo orden.', { dib: cometa, v: { a: 0, b: 0, o: 0, r: '' }, alto: 204 }, [
            ['Dato: a los 3 segundos, una cometa va a 15 metros de altura.', {}],
            ['Empezamos en la esquina, donde los dos ejes marcan 0.', { o: 1 }],
            ['Primero caminamos por el eje de abajo hasta el 3.', { a: 3 }],
            ['Después subimos. Cada línea vale 5: una es 5 y dos son 10.', { b: 10 }],
            ['La tercera línea es 15. Allí queda el punto.', { b: 15 }],
            ['Se escribe (3, 15): primero el de abajo y después el de la izquierda.', { r: '(3, 15)' }],
          ], 'Primero a lo largo del eje de abajo, después hacia arriba. Se escribe (abajo, izquierda).'),
          xpHaz('dibujo', 'En el segundo **7**, un ave volaba a **10 m** de altura. Arrastra el punto a ese dato.', { dib: libre({ xm: 8, sx: 1, ym: 16, sy: 2, ex: 'segundo', ey: 'altura (m)' }), v: { x: 0, y: 0 }, metas: { x: 7, y: 10 }, alto: 204,
            manijas: arrastra(8, 16, 1, 2) }, 'Siete a lo largo y diez hacia arriba: el punto (7, 10).')],
        ['Paso a paso: leer entre líneas',
          xpMira('dibujo', 'Muchas barras no terminan justo en una línea. Hay que mirar **qué parte del paso** alcanzan.', { dib: lineas, v: { a: 0, b: 0, c: 0, k: 0, r: '' }, alto: 190 }, [
            ['Aquí las líneas van de 40 en 40: 0, 40, 80 y 120.', { r: 'pasos de 40' }],
            ['La barra de enero toca justo una línea: vale 40.', { a: 40, k: 1, r: 'enero: 40' }],
            ['La de febrero queda a mitad de camino entre 40 y 80.', { b: 60, r: 'a mitad entre 40 y 80' }],
            ['La mitad de un paso de 40 es 20: febrero vale 40 más 20, o sea 60.', { k: 2, r: '40 + 20 = 60' }],
            ['Un cuarto es 1 de 4 partes iguales del paso: aquí 10. Marzo sube tres cuartos.', { c: 110, r: 'tres cuartos: 3 × 10 = 30' }],
            ['Marzo vale 80 más 30: son 110.', { k: 3, r: '80 + 30 = 110' }],
            ['¿Cuánto más es marzo que enero? Se resta: 110 menos 40 son 70.', { r: '110 − 40 = 70 más' }],
          ], 'Línea de abajo + la parte del paso que falta. «Cuánto más» se responde restando.'),
          xpHaz('casillas', 'Un **cuarto** es una de cuatro partes iguales del paso. Pon cada lectura.', { filas: [{ tex: 'a mitad entre $30$ y $40$', r: '35' }, { tex: 'a un cuarto, de $200$ a $300$', r: '225' }], fichas: ['35', '225', '70', '250', '275'], pista: 'Calcula cuánto mide el paso, parte esa cantidad y súmala a la línea de abajo.' }, '$30 + 5 = 35$; y un cuarto de 100 son 25: $200 + 25 = 225$.')],
        ['Paso a paso: de la tabla a las barras',
          xpMira('dibujo', 'También se hace el camino contrario: de una **tabla** a una gráfica de **barras**. La altura de cada barra es su número.', { dib: aBarras, v: { a: 0, b: 0, c: 0, h: 0, r: '' }, alto: 190 }, [
            ['La tabla trae las botellas que recogió cada grupo.', { r: 'de la tabla a la gráfica' }],
            ['Antes de dibujar, mira las líneas: aquí van de 10 en 10.', { h: 1, r: 'cada línea vale 10' }],
            ['El grupo rojo juntó 35: la barra llega a mitad entre 30 y 40.', { a: 35, h: 0 }],
            ['El azul juntó 20: su barra toca justo la línea del 20.', { b: 20 }],
            ['El verde juntó 45: mitad de camino entre 40 y 50.', { c: 45 }],
            ['Al final revisa barra por barra contra la tabla.', { r: 'tabla y barras coinciden' }],
          ], 'Mira cuánto vale cada línea y sube cada barra hasta su número, aunque quede entre dos líneas.'),
          xpHaz('dibujo', 'El grupo naranja juntó **90** botellas. Sube su barra hasta ese número.', { dib: unaBarra, v: { h: 0 }, metas: { h: 90 }, alto: 230,
            manijas: [{ k: 'h', min: 0, max: 120, paso: 5, et: 'altura de la barra', rot: () => '' }] }, '90 queda a mitad de camino entre las líneas de 80 y 100.')]],
        'Sube, quieto o baja': [['Paso a paso: contar la historia',
          xpMira('dibujo', 'Con la **forma** de la línea se cuenta qué pasó, **tramo por tramo**. Un tramo es un pedazo de la línea.', { dib: nevera, v: { k: 0, r: '' }, alto: 204 }, [
            ['Una gráfica se lee de izquierda a derecha, como una historia.', {}],
            ['Esta es la temperatura dentro de una nevera durante seis horas.', { r: 'una nevera' }],
            ['Primer tramo: la línea baja. La temperatura disminuye: se enfría.', { k: 1, r: 'baja: se enfría' }],
            ['Segundo tramo: va horizontal. Pasa el tiempo y la temperatura no cambia.', { k: 2, r: 'horizontal: no cambia' }],
            ['Tercer tramo: sube. La temperatura aumenta: algo la calienta.', { k: 3, r: 'sube: se calienta' }],
            ['Horizontal no quiere decir cero: aquí se quedó en 4 grados.', { r: 'se quedó en 4 °C' }],
          ], 'Mira primero qué mide el eje izquierdo; luego di si en cada tramo sube, baja o no cambia.'),
          xpHaz('hoja', 'La gráfica muestra los **litros** de un tanque. Pon qué pasa en cada tramo.', { modo: 'margen', rotulos: ['se vacía', 'se llena', 'no entra ni sale'], meta: [2, 1, 0], paras: [['Tramo 1: la línea va horizontal'], ['Tramo 2: la línea sube'], ['Tramo 3: la línea baja']], pista: 'El eje izquierdo son litros: piensa qué les pasa a los litros en cada forma.' }, 'Horizontal: los litros no cambian. Sube: se llena. Baja: se vacía.')]],
        'Qué tan rápido': [['Paso a paso: cuánto sube por hora',
          xpMira('dibujo', 'Hagamos la cuenta completa con **decimales**: cuánto subió el agua, cuánto tiempo pasó y cuánto sube **en cada hora**.', { dib: estanque, v: { v: 0, h: 0, s: 0, r: '' }, alto: 204 }, [
            ['Un estanque marca 1.4 m a las 2 p. m. y 3.4 m a las 7 p. m.', {}],
            ['Cuánto subió: 3.4 menos 1.4 son 2 metros.', { v: 1, r: '3.4 − 1.4 = 2 m' }],
            ['Cuánto tiempo pasó: 7 menos 2 son 5 horas.', { h: 1, r: '7 − 2 = 5 horas' }],
            ['Para saber lo de una hora, se reparten los 2 metros en 5 partes iguales.', { s: 5, r: '2 ÷ 5' }],
            ['2 metros son 20 décimas, y 20 entre 5 son 4 décimas: 0.4 m.', { r: '20 décimas ÷ 5 = 4 décimas' }],
            ['El agua sube 0.4 m cada hora. Comprueba: 5 veces 0.4 son 2.', { r: '0.4 m por hora' }],
          ], 'Rapidez = lo que sube ÷ el tiempo que pasó. Las dos cantidades salen de restar final menos comienzo.'),
          xpHaz('casillas', 'Un río pasa de **1 m** a **2.5 m** entre las 3 y las 6 de la tarde.', { filas: [{ tex: 'cuánto subió', r: '1.5 m' }, { tex: 'cuánto sube por hora', r: '0.5 m' }], fichas: ['1.5 m', '0.5 m', '3.5 m', '4.5 m', '0.2 m'], pista: 'Resta los niveles, cuenta las horas y reparte. Piensa en décimas.' }, '$2.5 - 1 = 1.5$ m en 3 horas: $1.5 \\div 3 = 0.5$ m por hora.')]],
        'Más difícil: comparar dos líneas': [['Errores al leer gráficas',
          xpMira('dibujo', 'Antes del examen, mira los **errores** más comunes al leer una gráfica. Casi todos vienen de leer con afán.', { dib: malBien([['mirar abajo otra vez', 'mirar a la izquierda'], ['horizontal = cero', 'horizontal = no cambia'], ['cada línea vale 1', 'mirar los números'], ['subió 6 en 3 h: 6', '6 ÷ 3 = 2 por hora']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: entrar por abajo y volver a leer la respuesta en ese mismo eje.', { f1: 1 }],
            ['Se entra por abajo, se sube hasta la línea y se lee a la izquierda.', {}],
            ['Error 2: creer que un tramo horizontal vale cero.', { f2: 1 }],
            ['Horizontal solo dice que el valor no cambia durante ese rato.', {}],
            ['Error 3: suponer que cada línea vale 1 sin mirar los números.', { f3: 1 }],
            ['Error 4: dar todo lo que subió como rapidez, sin repartirlo en el tiempo.', { f4: 1 }],
          ], 'Entra por un eje y sal por el otro, mira la escala y, para la rapidez, divide entre el tiempo.'),
          xpHaz('hoja', 'Una gráfica muestra las ventas de cada mes. Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El mes se busca abajo y lo vendido se lee a la izquierda'], ['Un tramo horizontal indica que no se vendió nada'], ['Cada eje dice qué muestra y en qué unidad'], ['El mes se lee en el eje de la izquierda']], pista: 'Recuerda qué va en cada eje y qué cuenta una línea que no sube ni baja.' }, 'El mes va abajo y las ventas a la izquierda; cada eje se rotula. Horizontal es igual venta, no cero.')]],
      },
      practica: {
        'Paso a paso: armar los ejes': ['toca-ejes'],
        'Paso a paso: poner un punto': ['pon-dato'],
        'Paso a paso: leer entre líneas': ['lee-escala'],
        'Paso a paso: de la tabla a las barras': ['pasa-tabla'],
        'Paso a paso: contar la historia': ['historia-grafica'],
        'Paso a paso: cuánto sube por hora': ['completa-solucion'],
        'Errores al leer gráficas': ['caza-error'],
      },
      previo: {
        'Qué tan rápido': [['Desde cero: dos restas',
          xpMira('dibujo', 'Para saber **qué tan rápido** cambia algo hay que saber dos cosas: **cuánto cambió** y **cuánto tiempo** pasó.', { dib: restas, v: { a: 0, b: 0, u: 0, w: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Miremos un tanque de agua en dos momentos del día.', {}],
            ['A las 7 tenía 10 litros.', { u: 1, a: 10 }],
            ['A las 11 tenía 22 litros.', { w: 1, b: 22 }],
            ['Primera resta, cuánto cambió: 22 menos 10 son 12 litros.', { c: 1 }],
            ['Segunda resta, cuánto duró: 11 menos 7 son 4 horas.', { d: 1 }],
            ['En las dos restas va primero el final y después el comienzo.', { e: 1 }],
          ], 'Cambio = valor final − valor inicial. Tiempo = hora final − hora inicial.'),
          xpHaz('casillas', 'Resta final menos comienzo.', { filas: [{ tex: 'subió de $14$ a $23$ m', r: '9 m' }, { tex: 'duró de las $2$ a las $8$', r: '6 h' }], fichas: ['9 m', '6 h', '37 m', '10 h', '4 h'], pista: 'En cada caso, quita el valor del comienzo al del final.' }, '$23 - 14 = 9$ m y $8 - 2 = 6$ horas.')]],
      },
      cierre: 'Abajo lo que se escoge y a la izquierda lo que se mide. Mira la escala; la forma cuenta la historia y la rapidez se reparte.',
    });
  }

  // ====================================================================================== 4 · directa, inversa y al cuadrado
  {
    // Boletas de cine y lo que cuestan.
    const boletas = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += K.r(26 + i * 74, 48, 66, 40, 'fg', 8) + K.t(59 + i * 74, 73, 'boleta', 's');
      if (n) h += K.t(170, 124, `${n} ${n === 1 ? 'boleta' : 'boletas'}`, '') + K.t(170, 158, `${n * 8} mil pesos`, 'B ta');
      return h;
    };
    // Antes y después: cuántas veces.
    const veces = (v, K) => {
      const col = (x, n, val, cls) => K.r(x - 36, 150 - val * 3.6, 72, val * 3.6, cls, 5) + K.t(x, 142 - val * 3.6, R(val), 'b') + K.t(x, 170, n, 's tm');
      return K.t(170, 18, v.r, 'ta') + col(100, 'antes', v.a, 'fa') + col(240, 'después', v.b, 'fg') + K.l(40, 150, 300, 150, 'lm') + K.ar(148, 120, 192, 120, 'lm');
    };
    // Tabla de lapiceros y precios.
    const lapiceros = (v, K) => {
      let h = K.t(8, 73, 'lapiceros', 's ta', 'start') + K.t(8, 117, 'miles', 's tg', 'start');
      [[4, '10', 1, 1], [1, '2.5', 2, 2], [6, '15', 3, 3], [8, '20', 4, 4]].forEach(([n, p, kn, kp], i) => {
        const x = 108 + i * 58;
        h += K.r(x - 26, 50, 52, 36, 'fa', 6) + K.r(x - 26, 94, 52, 36, 'fg', 6) + K.f(v.k - kn + 1, K.t(x, 74, n, '')) + K.f(v.k - kp + 1, K.t(x, 118, p, ''));
      });
      return h + K.t(170, 24, 'tabla de precios', 's tm') + K.t(170, 164, v.r || '', 'b to');
    };
    // Gráfica de una relación directa: kilos de yuca.
    const yuca = (v, K) => {
      const g = plano(K, { xm: 10, sx: 1, ym: 30, sy: 5, ex: 'kilos', ey: 'miles' });
      const pt = (a, b, f) => K.f(f, K.l(g.px(a), g.py(0), g.px(a), g.py(b), 'lm d') + K.l(g.px(0), g.py(b), g.px(a), g.py(b), 'lm d') + K.c(g.px(a), g.py(b), 6, 'fF'));
      return g.h + K.f(v.l, K.l(g.px(0), g.py(0), g.px(10), g.py(30), 'la gr')) + pt(5, 15, v.a) + pt(1, 3, v.b) + pt(9, 27, v.c) + K.t(210, 18, v.r || '', 's to');
    };
    const precioLibre = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 35, sy: 7, ex: 'kilos', ey: 'miles' });
      return g.h + K.c(g.px(4), g.py(14), 6, 'fa') + K.t(g.px(4) - 10, g.py(14) - 8, '4 kg: 14', 's ta', 'end') + K.l(g.px(6), g.py(0), g.px(6), g.py(35), 'lg d');
    };
    // Un total fijo que se reparte entre n personas.
    const taxi = (v, K) => {
      const n = Math.max(1, R(v.n)), w = 288 / n;
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += VV.persona(26 + w * (i + 0.5), 56, '', 'fa') + K.r(26 + i * w + 1, 80, w - 2, 36, 'fg', 5) + K.t(26 + w * (i + 0.5), 104, `${R(24 / n)} mil`, 's');
      return h + K.cota(26, 130, 314, 130, 'total fijo: 24 mil', 'tm') + K.t(170, 172, v.e || '', 'b to');
    };
    // El trabajo como un rectángulo de casillas: máquinas × horas.
    const trabajo = (v, K) => {
      const a = R(v.a), alto = 60 / a;
      let h = '';
      for (let c = 0; c < a; c++) for (let r = 0; r < alto; r++) h += K.r(24 + c * 28, 14 + r * 11, 25, 9, v.k >= 0.5 ? (v.k >= 1.5 && !c && !r ? 'fF' : 'fa') : 'fc', 2);
      h += K.t(108, 192, 'máquinas →', 's tm');
      h += K.f(v.k, K.t(268, 52, `máquinas: ${a}`, 'ta') + K.t(268, 80, a === 6 || v.k >= 3.5 ? `horas: ${alto}` : 'horas: ?', 'tg'));
      return h + K.f(v.k - 2, K.t(268, 120, 'total: 60', 'b to'));
    };
    // Un número al cuadrado como un cuadrado de puntos.
    const puntos = (v, K) => {
      const n = Math.max(1, R(v.n)), c = Math.min(22, 128 / n);
      let h = '';
      for (let i = 0; i < n * n; i++) h += K.c(40 + (i % n) * c + c / 2, 24 + Math.floor(i / n) * c + c / 2, Math.min(7, c * 0.34), 'fa');
      h += K.t(254, 62, `${n}² = ${n} × ${n}`, 'b ta');
      h += K.f(v.k, K.t(254, 94, `= ${n * n}`, 'B to'));
      if (R(v.k) === 2) h += K.t(254, 128, '5 × 2 = 10: el doble', 's tf');
      return h + K.t(104, 172, n === 1 ? '1 fila de 1' : `${n} filas de ${n}`, 's tm');
    };
    // La canica que baja por una rampa: 2 · t².
    const rampa = (v, K) => {
      const P = d => [30 + d / 32 * 288, 44 + d / 32 * 120];
      let h = K.l(30, 54, 318, 174, 'gr') + K.l(30, 174, 318, 174, 'lm') + K.c(30, 44, 7, 'fc');
      [[2, '1 s: 2 m', 'start', 8, -8], [8, '2 s: 8 m', 'start', 8, -8], [18, '3 s: 18 m', 'start', 8, -8], [32, '4 s: 32 m', 'end', -4, 32]].forEach(([d, t, a, dx, dy], i) => {
        const [x, y] = P(d);
        h += K.f(v.k - i, K.c(x, y, 7, 'fa') + (i < 3 ? K.t(x + dx, y + dy, t, 's', a) : ''));
      });
      const [x, y] = P(v.b);
      return h + K.c(x, y, 8, 'fF') + K.t(14, 200, v.r || '', 'to', 'start');
    };
    // La frenada de una moto a dos rapideces.
    const frenar = (v, K) => {
      let h = K.t(10, 24, 'a 30 km/h', 's ta', 'start') + K.t(10, 86, 'a 90 km/h', 's tf', 'start');
      h += VV.carro(46, 62, { w: 44, tono: 'fa' }) + VV.carro(46, 124, { w: 44, tono: 'ff' }) + K.l(78, 62, 320, 62, 'ls') + K.l(78, 124, 320, 124, 'ls');
      h += K.f(v.a, K.r(78, 48, 25, 12, 'fa', 3) + K.t(110, 58, '6 m', '', 'start'));
      h += K.f(v.b, K.r(78, 110, 225, 12, 'ff', 3) + K.t(190, 104, '54 m', 'tf'));
      h += K.f(v.u, K.l(153, 100, 153, 134, 'lg d gr') + K.t(153, 144, '18 m: no', 's tg'));
      return h + K.f(v.k, K.t(170, 164, 'rapidez: 90 ÷ 30 = 3 veces', 's')) + K.f(v.k - 1, K.t(170, 182, 'distancia: 3² = 9 veces', 's')) + K.f(v.b, K.t(170, 200, '9 × 6 = 54 m', 'to'));
    };

    xpDetalla('icf-cn-medir-4', {
      antes: [
        ['Desde cero: cantidades que van juntas',
          xpMira('dibujo', 'Una **cantidad** es algo que se cuenta o se mide. En ciencias interesa saber cómo **dos** de ellas cambian **juntas**.', { dib: boletas, v: { n: 0, r: 'dos cantidades' }, alto: 176 }, [
            ['Por ejemplo: las boletas de cine, los kilos de arroz o las horas de estudio.', {}],
            ['Muchas veces dos van juntas. Una boleta de cine cuesta 8 mil pesos.', { n: 1 }],
            ['Dos boletas cuestan 16 mil.', { n: 2 }],
            ['Cuatro boletas cuestan 32 mil: cambia una y cambia la otra.', { n: 4 }],
            ['A esa manera de ir juntas se le llama relación.', { r: 'boletas y pesos: una relación' }],
          ], 'Una relación dice qué le pasa a una cantidad cuando cambia la otra.'),
          xpHaz('casillas', 'Un pasaje de bus vale **3 mil** pesos. Pon lo que se paga.', { filas: [{ tex: '$3$ pasajes', r: '9 mil' }, { tex: '$5$ pasajes', r: '15 mil' }], fichas: ['9 mil', '15 mil', '6 mil', '8 mil', '12 mil'], pista: 'Se paga el valor de un pasaje tantas veces como pasajes haya.' }, '$3 \\cdot 3 = 9$ mil y $5 \\cdot 3 = 15$ mil.')],
        ['Desde cero: doble, mitad y veces',
          xpMira('dibujo', 'Para describir un cambio se usan palabras como **doble**, **mitad** o **triple**. Todas dicen **por cuánto** se multiplicó o dividió.', { dib: veces, v: { a: 6, b: 6, r: 'comparar antes y después' }, alto: 180 }, [
            ['El doble es dos veces: se multiplica por 2. Ese 2 se llama factor.', { b: 12, r: '6 × 2 = 12: el doble' }],
            ['La mitad es partir en dos: se divide entre 2.', { a: 12, b: 6, r: '12 ÷ 2 = 6: la mitad' }],
            ['El triple es tres veces: se multiplica por 3.', { a: 5, b: 15, r: '5 × 3 = 15: el triple' }],
            ['La tercera parte es dividir entre 3.', { a: 15, b: 5, r: '15 ÷ 3 = 5: un tercio' }],
            ['Para saber cuántas veces creció algo, divide el nuevo entre el de antes.', { a: 7, b: 28, r: 'de 7 a 28, ¿cuántas veces?' }],
            ['28 entre 7 es 4: creció 4 veces.', { r: '28 ÷ 7 = 4 veces' }],
            ['El resultado de dividir se llama cociente; el de multiplicar, producto.', { r: 'cociente (÷) y producto (×)' }],
          ], 'Veces que creció = valor nuevo ÷ valor de antes.'),
          xpHaz('casillas', 'Usa doble, mitad y división.', { filas: [{ tex: 'el doble de $35$', r: '70' }, { tex: 'la mitad de $90$', r: '45' }, { tex: 'veces: de $6$ a $30$', r: '5' }], fichas: ['70', '45', '5', '24', '180', '37'], pista: 'Doble multiplica, mitad divide y para las veces divide el nuevo entre el de antes.' }, '$35 \\cdot 2 = 70$, $90 \\div 2 = 45$ y $30 \\div 6 = 5$ veces.')],
      ],
      luego: {
        'Directa': [['Paso a paso: completar una tabla',
          xpMira('dibujo', 'En una relación **directa** con precios, la llave es saber cuánto vale **una sola** unidad. Con eso se llena toda la tabla.', { dib: lapiceros, v: { k: 0, r: '' }, alto: 176 }, [
            ['La tabla pone arriba cuántos lapiceros y abajo cuántos miles de pesos.', {}],
            ['Dato conocido: 4 lapiceros cuestan 10 mil.', { k: 1 }],
            ['Primero, el precio de uno: 10 entre 4 es 2.5 mil.', { k: 2, r: '10 ÷ 4 = 2.5' }],
            ['Para 6 lapiceros: 6 veces 2.5 son 15 mil.', { k: 3, r: '6 × 2.5 = 15' }],
            ['Al revés, ¿cuántos compro con 20 mil? Cuántas veces cabe 2.5 en 20.', { r: '20 ÷ 2.5 = ?' }],
            ['Cabe 8 veces: con 20 mil se compran 8 lapiceros.', { k: 4, r: '20 ÷ 2.5 = 8' }],
          ], 'Precio de uno = precio ÷ cantidad. Para hallar el precio multiplicas; para hallar la cantidad, divides.'),
          xpHaz('casillas', '**5** cuadernos iguales cuestan **30 mil**. Completa.', { filas: [{ tex: 'un cuaderno cuesta', r: '6 mil' }, { tex: '$8$ cuadernos cuestan', r: '48 mil' }, { tex: 'cuadernos con $12$ mil', r: '2' }], fichas: ['6 mil', '48 mil', '2', '5 mil', '38 mil', '4'], pista: 'Halla primero el precio de uno. Después decide si toca multiplicar o dividir.' }, '$30 \\div 5 = 6$; $8 \\cdot 6 = 48$; $12 \\div 6 = 2$.')],
        ['Paso a paso: primero una unidad',
          xpMira('dibujo', 'La misma idea vista en una **gráfica**. Para un precio nuevo se dan dos pasos: **uno** y luego **todos**.', { dib: yuca, v: { a: 0, b: 0, c: 0, l: 0, r: '' }, alto: 204 }, [
            ['En una relación directa, el precio de un kilo nunca cambia.', { r: 'mismo precio por kilo' }],
            ['5 kilos de yuca cuestan 15 mil pesos.', { a: 1, r: '5 kg: 15 mil' }],
            ['Paso uno, el valor de un kilo: 15 entre 5 son 3 mil.', { b: 1, r: '15 ÷ 5 = 3' }],
            ['Paso dos, para 9 kilos: 9 veces 3 mil, o sea 27 mil.', { c: 1, r: '9 × 3 = 27' }],
            ['En la gráfica, esos puntos quedan en una recta que sale del 0.', { l: 1, r: 'recta que sale de (0, 0)' }],
            ['La recta sirve de control: un precio bien calculado cae sobre ella.', { r: 'todos sobre la recta' }],
          ], 'Dos pasos: divide para hallar el valor de uno y multiplica por la cantidad que quieres.'),
          xpHaz('dibujo', '**4** kilos de papaya cuestan **14 mil**. Sube el punto al precio de **6** kilos.', { dib: precioLibre, v: { y: 7 }, metas: { y: 21 }, alto: 204,
            manijas: [{ k: 'y', min: 0, max: 35, paso: 0.5, r: 11, rot: v => String(v.y), en: v => [56 + 6 / 8 * 250, 160 - v.y / 35 * 118], de: (a, b) => (160 - b) / 118 * 35 }] }, 'Un kilo: $14 \\div 4 = 3.5$ mil. Seis kilos: $6 \\cdot 3.5 = 21$ mil.')]],
        'Inversa': [['Paso a paso: ¿hay algo fijo que repartir?',
          xpMira('dibujo', 'Para **reconocer** una relación inversa, busca un **total que no cambia** y que se reparte.', { dib: taxi, v: { n: 1, r: 'un taxi cuesta 24 mil', e: '' }, alto: 184 }, [
            ['La pregunta clave es: ¿hay un total fijo que se reparte?', {}],
            ['Si viaja 1 persona, paga los 24 mil completos.', { e: '1 × 24 = 24' }],
            ['Si viajan 2, cada una paga 12 mil.', { n: 2, e: '2 × 12 = 24' }],
            ['Si viajan 4, cada una paga 6 mil: más gente, parte más pequeña.', { n: 4, e: '4 × 6 = 24' }],
            ['Personas por parte siempre da 24: esa relación es inversa.', { r: 'producto fijo: inversa' }],
            ['Boletas y dinero no reparten nada fijo: crecen juntos. No es inversa.', { r: '¿crecen juntas? no es inversa' }],
          ], 'Inversa: al duplicar una, la otra queda a la mitad, porque se reparte algo fijo.'),
          xpHaz('hoja', 'Toca las **dos** parejas inversas.', { modo: 'toca', meta: [0, 2], paras: [['Grifos iguales abiertos y minutos para llenar una alberca'], ['Mangos comprados y dinero que se paga'], ['Páginas leídas cada día y días para acabar un libro'], ['Pasos dados y distancia caminada']], pista: 'Duplica la primera cosa e imagina si la segunda sube o baja.' }, 'Con el doble de grifos o de páginas diarias se tarda la mitad: la alberca y el libro son fijos.')],
        ['Paso a paso: el trabajo total',
          xpMira('dibujo', 'En problemas de **obras** y **tiempos**, lo fijo es el **trabajo total**: trabajadores multiplicados por tiempo.', { dib: trabajo, v: { a: 6, k: 0 }, alto: 196 }, [
            ['Un trabajo se puede ver como un rectángulo lleno de casillas.', {}],
            ['6 máquinas iguales trabajan 10 horas: 6 columnas de 10 casillas.', { k: 1 }],
            ['Cada casilla es lo que hace una máquina durante una hora.', { k: 2 }],
            ['En total son 6 por 10: 60 casillas de trabajo.', { k: 3 }],
            ['Con 4 máquinas, las mismas 60 casillas se acomodan en 4 columnas.', { a: 4 }],
            ['60 entre 4 son 15 horas: menos máquinas, más horas.', { k: 4 }],
          ], 'Trabajo total = cantidad × tiempo. El tiempo nuevo = trabajo total ÷ cantidad nueva.'),
          xpHaz('casillas', '**3** bombas iguales vacían un pozo en **8** horas.', { filas: [{ tex: 'trabajo total', r: '24' }, { tex: 'horas con $6$ bombas', r: '4 h' }], fichas: ['24', '4 h', '16 h', '11', '48 h'], pista: 'Multiplica bombas por horas y reparte ese total entre las bombas nuevas.' }, '$3 \\cdot 8 = 24$ y $24 \\div 6 = 4$ horas: el doble de bombas, la mitad del tiempo.')]],
        'Al cuadrado': [['Paso a paso: una caída al cuadrado',
          xpMira('dibujo', 'Hay distancias que crecen con el **cuadrado del tiempo**: se multiplica el tiempo por sí mismo y luego por un número fijo.', { dib: rampa, v: { k: 0, b: 0, r: '' }, alto: 208 }, [
            ['Una canica se suelta desde arriba en una rampa larga y pareja.', {}],
            ['Al cabo de 1 segundo ha avanzado 2 metros.', { k: 1, b: 2, r: '2 × 1² = 2' }],
            ['A los 2 segundos no lleva 4: lleva 8, porque 2² es 4 y 2 por 4 es 8.', { k: 2, b: 8, r: '2 × 2² = 8' }],
            ['A los 3 segundos: 3² es 9, y 2 por 9 son 18 metros.', { k: 3, b: 18, r: '2 × 3² = 18' }],
            ['A los 4 segundos: 2 por 16, o sea 32 metros.', { k: 4, b: 32, r: '4 s: 2 × 4² = 32 m' }],
            ['Cada segundo avanza más que el anterior: 2, luego 6, 10 y 14 metros.', { r: 'tramos: 2, 6, 10, 14 m' }],
          ], 'Distancia = número fijo × tiempo². El número fijo se saca del caso de 1 segundo.'),
          xpHaz('casillas', 'En otra rampa, la canica avanza **3 m** en 1 s y la distancia crece con el cuadrado del tiempo.', { filas: [{ tex: 'en $2$ s', r: '12 m' }, { tex: 'en $4$ s', r: '48 m' }], fichas: ['12 m', '48 m', '6 m', '24 m', '9 m'], pista: 'Primero el tiempo por sí mismo; después, por los metros del primer segundo.' }, '$3 \\cdot 2^2 = 12$ m y $3 \\cdot 4^2 = 48$ m.')]],
        'Más difícil: reconocer sin saber el tema': [['Paso a paso: cuántas veces creció',
          xpMira('dibujo', 'A veces no dan la fórmula: dan **un caso** y piden **otro**. Se resuelve mirando **cuántas veces** creció la primera cantidad.', { dib: frenar, v: { a: 0, k: 0, b: 0, u: 0 }, alto: 206 }, [
            ['A 30 km/h, o 30 kilómetros por hora, una moto frena en 6 m. ¿Y a 90?', { a: 1 }],
            ['Dato clave: la distancia de frenado crece con el cuadrado de la rapidez.', {}],
            ['Paso 1: ¿cuántas veces creció la rapidez? 90 entre 30 es 3.', { k: 1 }],
            ['Paso 2: la distancia crece ese número al cuadrado: 3² es 9.', { k: 2 }],
            ['Paso 3: multiplica la distancia conocida: 9 por 6 son 54 m.', { b: 1 }],
            ['Si fuera directa serían solo 18 m. Por eso importa saber el tipo.', { u: 1 }],
          ], 'Al cuadrado: halla las veces, elévalas al cuadrado y multiplica la cantidad conocida.'),
          xpHaz('casillas', 'Otra moto frena en **3 m** a 20 km/h. Ahora va a **100 km/h**.', { filas: [{ tex: 'veces la rapidez', r: '5' }, { tex: 'ahora frena en', r: '75 m' }], fichas: ['5', '75 m', '15 m', '25', '80 m'], pista: 'Divide las rapideces, multiplica ese número por sí mismo y úsalo con los 3 metros.' }, '$100 \\div 20 = 5$ veces; $5^2 = 25$ y $25 \\cdot 3 = 75$ m.')],
        ['Errores al reconocer relaciones',
          xpMira('dibujo', 'Tres **errores** que cambian por completo la respuesta. Antes de calcular, pregúntate qué **tipo** de relación es.', { dib: malBien([['mitad: 9 ÷ 2 días', 'mitad: 9 × 2 = 18 días'], ['todo lo que sube', 'directa: doble y doble'], ['6² = 12', '6² = 36']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: con la mitad de la gente, dividir también el tiempo.', { f1: 1 }],
            ['10 obreros tardan 9 días. Con 5, la mitad, tardan el doble: 18 días.', {}],
            ['Error 2: creer que todo lo que crece es directo.', { f2: 1 }],
            ['Un taxi cobra 5 mil fijos y 2 mil por km: 1 km vale 7 mil y 2 km, 9 mil.', {}],
            ['9 no es el doble de 7: crece, pero no es una relación directa.', {}],
            ['Error 3: tomar el cuadrado como si fuera el doble.', { f3: 1 }],
            ['6 al cuadrado es 6 por 6: da 36, no 12.', {}],
          ], 'Duplica y compara: doble es directa, mitad es inversa, cuatro veces es al cuadrado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Con la mitad de grifos, la alberca tarda el doble'], ['Si el lado de un cuadrado se triplica, su área también se triplica'], ['Si el doble de kilos cuesta el doble, es directa'], ['Con más máquinas, el mismo trabajo tarda más']], pista: 'Revisa en cada una si la respuesta tiene sentido y si hay un cuadrado.' }, 'Menos grifos, más tiempo; doble y doble es directa. El área sería 9 veces y con más máquinas se tarda menos.')]],
      },
      previo: {
        'Al cuadrado': [['Desde cero: elevar al cuadrado',
          xpMira('dibujo', 'Antes de la tercera relación, una operación: **elevar al cuadrado**. Se escribe con un **2** pequeño arriba del número.', { dib: puntos, v: { n: 1, k: 0 }, alto: 180 }, [
            ['Un número al cuadrado es ese número multiplicado por sí mismo.', {}],
            ['Se escribe 5² y se lee «cinco al cuadrado».', { n: 5 }],
            ['Son 5 filas de 5 puntos: 25. Forman un cuadrado, de ahí el nombre.', { k: 1 }],
            ['No es el doble: 5 por 2 sería 10, y 5² es 25.', { k: 2 }],
            ['Otro: 4² es 4 por 4, que da 16.', { n: 4, k: 1 }],
            ['Y 7² es 7 por 7: da 49.', { n: 7 }],
          ], '$5^2 = 5 \\cdot 5 = 25$. El 2 pequeño no multiplica: dice cuántas veces se repite el número.'),
          xpHaz('casillas', 'Calcula. Cuando hay un número delante, primero se hace el cuadrado.', { filas: [{ tex: '$8^2$', r: '64' }, { tex: '$2 \\cdot 3^2$', r: '18' }], fichas: ['64', '18', '16', '36', '12'], pista: 'Multiplica el número por sí mismo; en la segunda, multiplica por 2 al final.' }, '$8^2 = 8 \\cdot 8 = 64$ y $2 \\cdot 3^2 = 2 \\cdot 9 = 18$.')]],
      },
      practica: {
        'Paso a paso: completar una tabla': ['tabla-directa'],
        'Paso a paso: primero una unidad': ['precio-unidad'],
        'Paso a paso: ¿hay algo fijo que repartir?': ['crece-o-baja'],
        'Paso a paso: el trabajo total': ['rectangulo-trabajo'],
        'Paso a paso: una caída al cuadrado': ['caida-cuadrado'],
        'Paso a paso: cuántas veces creció': ['completa-solucion'],
        'Errores al reconocer relaciones': ['caza-error'],
      },
      cierre: 'Duplica una y mira la otra: doble es directa, mitad es inversa y cuatro veces es al cuadrado. Calcula según el tipo.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-movimiento.js
// Lecciones muy detalladas del mundo «icf-cn-movimiento» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Movimiento y Fuerzas», para quien casi no sabe nada: cada palabra, unidad y cuenta se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 38, alto = paso - 6;
    let h = '';
    filas.forEach(([k, s, f], i) => {
      const y = 8 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8) + K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + K.t(170, y + alto / 2 + 4, s, 's'));
    });
    return h;
  };

  // ======================================================================= 1 · posición, velocidad y aceleración
  {
    // Las tres cuentas.
    const cuentas = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 184, 'm: metro · s: segundo', 's ta'));
      h += K.f(v.b, K.t(58, 36, 'restar', 's tm') + K.t(200, 36, '19 m − 7 m = 12 m', 'tg'));
      h += K.f(v.c, K.t(58, 90, 'multiplicar', 's tm') + K.t(200, 90, '3 veces 4 m = 12 m', 'ta'));
      h += K.f(v.d, K.t(58, 144, 'dividir', 's tm') + K.t(200, 144, '32 m ÷ 8 = 4 m', 'to'));
      return h + K.f(v.e, K.t(170, 206, 'cambiar, juntar y repartir', 's tg'));
    };
    // Velocidad y aceleración en un bus.
    const velAc = (v, K) => {
      let h = K.t(170, 20, 'velocidad: metros cada segundo, m/s', 's ta');
      h += K.f(v.a, K.t(170, 40, 'también km/h: kilómetros cada hora', 's tg'));
      h += K.f(v.b, K.r(20, 50, 300, 28, 'ff', 8) + K.t(170, 69, 'aceleración: cambio de velocidad', 's'));
      [[62, 'antes', '4 m/s', 'c'], [170, '1 s después', '6 m/s', 'c'], [278, 'al frenar', '3 m/s', 'd']].forEach(([x, r, s, k], i) => {
        h += K.f(k === 'c' ? v.c - i : v.d, VV.carro(x, 130, { w: 54, tono: i === 2 ? 'ff' : 'fa' }) + K.t(x, 150, r, 's tm') + K.t(x, 170, s, ''));
      });
      h += K.l(14, 130, 326, 130, 'lm');
      return h + K.f(v.e, K.t(170, 196, '¿avanza, o cambia su rapidez?', 's to'));
    };
    // Dos patinadoras.
    const patines = (v, K) => {
      let h = '';
      [0, 1, 2, 3].forEach(i => { h += K.t(100 + i * 68, 18, `${i} s`, 's tm'); });
      const fila = (y, nom, datos, saltos, f, g, tono) => {
        let s = K.t(34, y + 19, nom, 's');
        datos.forEach((d, i) => { s += K.r(72 + i * 68, y, 56, 28, 'fc d', 6) + K.f(f, K.r(72 + i * 68, y, 56, 28, tono, 6) + K.t(100 + i * 68, y + 19, `${d} m`, 's')); });
        saltos.forEach((d, i) => { s += K.f(g, K.t(134 + i * 68, y + 46, `+${d}`, 's tg')); });
        return s;
      };
      h += fila(28, 'Pili', [0, 12, 20, 24], [12, 8, 4], v.a, v.a, 'fa');
      h += fila(90, 'Queta', [0, 5, 10, 15], [5, 5, 5], v.b, v.b, 'fg');
      h += K.f(v.c, K.t(170, 160, 'Pili: cada salto baja 4 m', 's tg'));
      h += K.f(v.d, K.t(170, 182, 'media: Pili 8 m/s · Queta 5 m/s', 's ta'));
      return h + K.f(v.e, K.t(170, 206, 'mira la media y cada segundo', 's to'));
    };
    // Distancia, velocidad y tiempo.
    const dvt = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'distancia = velocidad × tiempo', 's tm') + K.t(170, 47, '4 m/s × 7 s = 28 m', 'ta'));
      h += K.f(v.c, K.t(170, 81, 'tiempo = distancia ÷ velocidad', 's tm') + K.t(170, 101, '45 m ÷ 9 m/s = 5 s', 'tg'));
      h += K.f(v.d, K.t(170, 135, 'velocidad = distancia ÷ tiempo', 's tm') + K.t(170, 155, '84 km ÷ 1.5 h = 56 km/h', 'to'));
      h += K.f(v.b * (1 - v.c), K.t(170, 92, '¿cuántas veces cabe?', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'km con horas: km/h; m con s: m/s', 's ta'));
    };
    // Un robot sobre una regla.
    const robot = (v, K) => {
      const X = c => 30 + c * 18;
      let h = K.l(X(0), 100, X(15.6), 100, 'lm') + [0, 3, 6, 9, 12, 15].map(c => K.l(X(c), 95, X(c), 105, 'lm') + K.t(X(c), 124, c, 's tm')).join('') + K.t(316, 142, 'cm', 's tm');
      [0, 3, 6, 9].forEach((c, i) => { h += K.f(v.a, K.c(X(c), 100, 8, 'fa') + K.t(X(c), 78, `${i} s`, 's')); });
      h += K.f(v.b, K.c(X(6), 100, 10, 'fG') + K.t(X(6), 56, '6 cm', 's tg'));
      h += K.f(v.c, K.c(X(12), 100, 8, 'fo') + K.t(X(12), 78, '4 s', 's to') + K.ar(X(9), 40, X(12), 40, 'lo') + K.t(X(12), 28, 'si sigue igual: +3', 's to'));
      h += K.f(v.d, K.t(170, 164, '«si sigue igual»: una condición', 's ta'));
      return h + K.f(v.e, K.t(170, 188, '¿de qué color es? no se puede saber', 's tf'));
    };
    // Tres gráficas de posición, una a la vez.
    const grafica = (v, K) => {
      const g = VV.ejes(56, 160, 200, 118, { xmax: 3, ymax: 30, xp: 1, yp: 10, xl: 'segundos', yl: 'posición (m)' });
      const P = (a, b) => [g.px(a), g.py(b)], op = k => Math.max(0, 1 - Math.abs(v.p - k));
      let h = g.h;
      h += K.f(op(1), K.pl([P(0, 0), P(3, 30)], 'la gr') + K.pl([P(0, 14), P(3, 23)], 'lg gr') + K.c(...P(2, 20), 6, 'fo') + K.t(264, g.py(30) + 4, 'Lola', 's ta', 'start') + K.t(264, g.py(23) + 4, 'Beto', 's tg', 'start'));
      h += K.f(op(1) * v.n, K.t(298, 110, 'Lola: más', 's ta') + K.t(298, 126, 'inclinada', 's ta'));
      h += K.f(op(2), K.pl([P(0, 15), P(3, 15)], 'lg gr') + K.t(298, g.py(15) + 4, 'quieto', 's tg'));
      h += K.f(op(3), K.pl([P(0, 25), P(3, 4)], 'lf gr') + K.t(298, 118, 'regresa', 's tf'));
      return h + K.f(v.e, K.t(170, 218, 'signo: sentido; número: rapidez', 's to'));
    };
    // Una aceleración en dos pasos.
    const acelera = (v, K) => {
      let h = '';
      [6, 12, 18, 24, 30].forEach((s, i) => {
        const x = 14 + i * 64, punta = i === 0 || i === 4, f = punta ? v.a : v.e;
        h += K.t(x + 28, 20, `${i} s`, 's tm') + K.r(x, 30, 56, 36, 'fc d', 8) + K.f(f, K.r(x, 30, 56, 36, punta ? 'fa' : 'fo', 8) + K.t(x + 28, 53, s, ''));
      });
      h += K.t(170, 86, 'velocidad en m/s', 's tm');
      h += K.f(v.b, K.t(170, 116, 'cambio: 30 − 6 = 24 m/s', 'tg'));
      h += K.f(v.c, K.t(170, 144, 'en 4 s: 24 ÷ 4 = 6', 'ta'));
      h += K.f(v.d, K.t(170, 176, '6 m/s²: gana 6 m/s cada segundo', 's to'));
      return h + K.f(v.e, K.t(170, 200, 'comprobado: sube de 6 en 6', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-1', {
      antes: [
        ['Desde cero: restar, multiplicar y repartir',
          xpMira('dibujo', 'Para describir un viaje bastan **metros**, **segundos** y tres cuentas: **restar**, **multiplicar** y **dividir**.', { dib: cuentas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
            ['Metro, m: más o menos un paso largo. Segundo, s: lo que dura un latido.', { a: 1 }],
            ['Restar dice cuánto cambió algo: de 7 m a 19 m se avanzaron 12 m.', { b: 1 }, '$19 - 7 = 12$'],
            ['Multiplicar junta partes iguales: tres tramos de 4 m son 12 m.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Dividir reparte en partes iguales: 32 m en 8 tramos dan 4 m cada uno.', { d: 1 }, '$32 \\div 8 = 4$'],
            ['Con esas tres cuentas se resuelve todo lo que sigue.', { e: 1 }],
          ], 'Restar: cuánto cambió. Multiplicar: juntar partes iguales. Dividir: repartir.'),
          xpHaz('casillas', 'Pon el resultado de cada cuenta.', { filas: [{ tex: 'de $5$ m a $26$ m', r: '21 m' }, { tex: '$6$ tramos de $7$ m', r: '42 m' }, { tex: '$40$ m en $5$ partes', r: '8 m' }], fichas: ['21 m', '42 m', '8 m', '31 m', '13 m', '35 m'], pista: 'Decide en cada fila si hay que ver un cambio, juntar o repartir.' }, '$26 - 5 = 21$, $6 \\times 7 = 42$ y $40 \\div 5 = 8$.')],
      ],
      luego: {
        'Más rápido o más lento': [['Paso a paso: velocidad o aceleración',
          xpMira('dibujo', '**Velocidad** y **aceleración** suenan parecido y no son lo mismo. Mira un bus segundo a segundo.', { dib: velAc, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Velocidad: cuánto cambia la posición en cada segundo. Se mide en m/s.', {}],
            ['El velocímetro usa km/h, kilómetros cada hora: también es velocidad.', { a: 1 }],
            ['Aceleración: cuánto cambia la velocidad en cada segundo.', { b: 1 }],
            ['Un bus va a 4 m/s y un segundo después a 6: ganó 2 m/s.', { c: 2 }],
            ['Frenar también es acelerar: si baja a 3 m/s, su velocidad cambió.', { d: 1 }],
            ['Pregunta: ¿hablan de avanzar, o de ganar o perder rapidez?', { e: 1 }],
          ], 'Velocidad: qué tan rápido va. Aceleración: cómo va cambiando esa rapidez.'),
          xpHaz('dibujo', 'Un tren va a **8 m/s** y gana **3 m/s** cada segundo. Pon su velocidad a los **4 s**.', { dib: (v, K) => { let h = K.l(20, 84, 320, 84, 'lm') + VV.carro(170, 84, { w: 70 }) + K.t(170, 24, 'al comienzo: 8 m/s', 's tm') + K.t(170, 44, 'cada segundo: 3 m/s más', 's tg'); return h + K.t(170, 118, `a los 4 s: ${R(v.v)} m/s`, 'b ta'); }, v: { v: 8 }, metas: { v: 20 }, alto: 190,
            manijas: [{ k: 'v', min: 0, max: 32, paso: 1, et: 'velocidad a los 4 s (m/s)' }], pista: 'Suma la ganancia una vez por cada segundo que pasa.' }, '$8 + 4 \\times 3 = 20$ m/s.')]],
        'Media y signo': [
          ['Paso a paso: comparar dos movimientos',
            xpMira('dibujo', 'Dos patinadoras anotan **dónde van** cada segundo. Para compararlas se **resta** cada posición con la anterior.', { dib: patines, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Arriba de cada columna está el segundo en que se miró.', {}],
              ['Pili: 0, 12, 20 y 24 m. Avanza 12, luego 8 y luego 4.', { a: 1 }],
              ['Queta: 0, 5, 10 y 15 m. Avanza 5 en cada segundo: velocidad constante.', { b: 1 }],
              ['Pili avanza cada segundo 4 m menos que en el anterior: va frenando.', { c: 1 }],
              ['La media es todo entre todo: Pili, 24 entre 3; Queta, 15 entre 3.', { d: 1 }, '$24 \\div 3 = 8$ y $15 \\div 3 = 5$'],
              ['Compara las dos cosas: la media y lo que pasa en cada segundo.', { e: 1 }],
            ], 'Resta posiciones seguidas: saltos iguales, velocidad constante; saltos que cambian, hay aceleración.'),
            xpHaz('casillas', 'Una ciclista va en **0, 5, 15 y 30 m** en los segundos 0, 1, 2 y 3.', { filas: [{ tex: 'cuánto crece cada salto', r: '5 m' }, { tex: 'avance del último segundo', r: '15 m' }, { tex: 'velocidad media', r: '10 m/s' }], fichas: ['5 m', '15 m', '10 m/s', '30 m', '7.5 m', '15 m/s'], pista: 'Primero resta las posiciones vecinas; para la media usa todo el recorrido y todo el tiempo.' }, 'Saltos de 5, 10 y 15 m; media $30 \\div 3 = 10$ m/s.')],
          ['Paso a paso: distancia, tiempo o velocidad',
            xpMira('dibujo', 'En un viaje a velocidad constante van juntos tres datos. Con **dos** de ellos se calcula el **tercero**.', { dib: dvt, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Los tres datos son distancia, velocidad y tiempo.', {}],
              ['Distancia: velocidad por tiempo. A 4 m/s durante 7 s son 28 m.', { a: 1 }, '$4 \\times 7 = 28$'],
              ['Si falta el tiempo, pregunta cuántas veces cabe la velocidad en la distancia.', { b: 1 }],
              ['45 m a 9 m/s: 45 entre 9 son 5 segundos.', { c: 1 }, '$45 \\div 9 = 5$'],
              ['Si falta la velocidad, reparte: 84 km en 1.5 h son 56 km/h.', { d: 1 }, '$84 \\div 1.5 = 56$'],
              ['Las unidades se acompañan: kilómetros con horas, metros con segundos.', { e: 1 }],
            ], 'Distancia = velocidad × tiempo. Para el tiempo o la velocidad, divide la distancia.'),
            xpHaz('casillas', 'Completa el dato que falta en cada viaje.', { filas: [{ tex: '$6$ m/s por $11$ s: distancia', r: '66 m' }, { tex: '$54$ m a $6$ m/s: tiempo', r: '9 s' }, { tex: '$130$ km en $2$ h: velocidad', r: '65 km/h' }], fichas: ['66 m', '9 s', '65 km/h', '17 m', '324 s', '260 km/h'], pista: 'La distancia se halla multiplicando; las otras dos, repartiendo la distancia.' }, '$6 \\times 11 = 66$, $54 \\div 6 = 9$ y $130 \\div 2 = 65$.')],
          ['Paso a paso: sacar un dato de una serie',
            xpMira('dibujo', 'Una **serie** de posiciones tiene datos escritos y otros que se pueden **deducir**, si se cuentan bien los segundos.', { dib: robot, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['La primera posición es la de salida: corresponde al segundo 0.', {}],
              ['Un robot va en 0, 3, 6 y 9 cm en los segundos 0, 1, 2 y 3.', { a: 1 }],
              ['A los 2 s estaba en 6 cm: sale de emparejar cada dato con su segundo.', { b: 1 }],
              ['Suma 3 cada segundo: a los 4 s estaría en 12 cm.', { c: 1 }, '$9 + 3 = 12$'],
              ['Eso vale «si sigue igual»: es una deducción con una condición.', { d: 1 }],
              ['El color del robot no está escrito ni sale de esos números.', { e: 1 }],
            ], 'Empieza a contar en el segundo 0; deducir es calcular con los datos, no imaginar.'),
            xpHaz('dibujo', 'Una tortuga de juguete va en **0, 4, 8 y 12 cm** (segundos 0 a 3). Si sigue igual, ¿dónde está a los **6 s**?', { dib: (v, K) => { const X = c => 30 + c * 7; let h = K.l(X(0), 78, X(40), 78, 'lm') + [0, 10, 20, 30, 40].map(c => K.l(X(c), 73, X(c), 83, 'lm') + K.t(X(c), 102, c, 's tm')).join(''); [0, 4, 8, 12].forEach((c, i) => { h += K.c(X(c), 78, 6, 'fa') + K.t(X(c), 60, i, 's'); }); return h + K.c(X(v.d), 78, 8, 'fG') + K.t(170, 26, `a los 6 s: ${R(v.d)} cm`, 'b tg') + K.t(170, 124, 'puntos: segundos 0 a 3 · regla en cm', 's tm'); }, v: { d: 12 }, metas: { d: 24 }, alto: 196,
              manijas: [{ k: 'd', min: 12, max: 40, paso: 2, et: 'posición a los 6 s (cm)' }], pista: 'Halla cuánto suma cada segundo y cuenta cuántos segundos faltan desde el 3.' }, '$12 + 3 \\times 4 = 24$ cm.')],
        ],
        'Más difícil: la gráfica de velocidad': [
          ['Paso a paso: leer sin engañarse',
            xpMira('dibujo', 'Una gráfica de **posición** no es un dibujo del camino. Practica con tres situaciones que suelen confundir.', { dib: grafica, v: { p: 0, n: 0, e: 0 }, alto: 226 }, [
              ['En posición contra tiempo, cada punto dice dónde estaba en ese instante.', {}],
              ['Las líneas de Lola y Beto se cruzan a los 2 s: mismo lugar, 20 m.', { p: 1 }],
              ['La de Lola está más inclinada: iba más rápido, aunque estuvieran juntos.', { n: 1 }],
              ['Una línea horizontal dice que la posición no cambia. No muestra la forma del piso.', { p: 2 }],
              ['Una línea que baja es un regreso: la velocidad lleva signo menos.', { p: 3 }],
              ['El signo dice el sentido; qué tan rápido va lo dice el número.', { e: 1 }],
            ], 'Cruce: mismo lugar. Inclinación: rapidez. Horizontal: quieto. Signo menos: sentido de regreso.'),
            xpHaz('hoja', 'En una gráfica de posición, una línea recta baja de 30 m a 10 m en 4 s. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [0, 2], paras: [['Se devuelve, acercándose al punto cero'], ['Baja por una loma'], ['Cada segundo se acerca 5 m al cero'], ['Va frenando, porque la línea baja']], pista: 'Resta las dos posiciones y fíjate en que la línea es recta.' }, '$30 - 10 = 20$ m en 4 s: 5 m cada segundo, de regreso.')],
          ['Paso a paso: calcular una aceleración',
            xpMira('dibujo', 'La **aceleración** se halla en dos pasos: cuánto **cambió** la velocidad y en cuántos **segundos**.', { dib: acelera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Solo se necesitan la velocidad del comienzo, la del final y el tiempo.', {}],
              ['Una moto pasa de 6 m/s a 30 m/s en 4 segundos.', { a: 1 }],
              ['Paso 1, restar: de 6 a 30 la velocidad cambió 24 m/s.', { b: 1 }, '$30 - 6 = 24$'],
              ['Paso 2, repartir ese cambio en los 4 segundos: 6 en cada uno.', { c: 1 }, '$24 \\div 4 = 6$'],
              ['Se escribe 6 m/s², que se lee metros por segundo al cuadrado.', { d: 1 }],
              ['Comprueba sumando de 6 en 6: 6, 12, 18, 24 y 30.', { e: 1 }],
            ], 'Aceleración = (velocidad final − inicial) ÷ tiempo; m/s² quiere decir m/s en cada segundo.'),
            xpHaz('casillas', 'Un bus pasa de **4 m/s** a **18 m/s** en **7 s**.', { filas: [{ tex: 'cambio de velocidad', r: '14 m/s' }, { tex: 'aceleración', r: '2 m/s²' }], fichas: ['14 m/s', '2 m/s²', '22 m/s', '7 m/s²', '98 m/s²'], pista: 'Primero resta las dos velocidades; después reparte en los segundos.' }, '$18 - 4 = 14$ y $14 \\div 7 = 2$.')],
          ['Errores al describir un movimiento',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes al describir un viaje.', { dib: malBien([['rápido es acelerar', 'acelerar es cambiar'], ['metro 30: va rápido', '30 m es un lugar'], ['tiempo ÷ distancia', 'distancia ÷ tiempo'], ['signo menos: lento', 'menos: el sentido']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que ir rápido es acelerar. Rápido y parejo: aceleración cero.', { f1: 1 }],
              ['Error 2: confundir posición con velocidad. «En 30 m» no dice qué tan rápido va.', { f2: 1 }],
              ['Error 3: calcular la velocidad dividiendo el tiempo entre la distancia.', { f3: 1 }],
              ['Error 4: creer que una velocidad con signo menos es lenta.', { f4: 1 }],
              ['Antes de responder, di qué mide cada número y mira su unidad.', {}],
            ], 'Distingue lugar, velocidad y cambio de velocidad; el signo menos solo señala el sentido.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un ciclista que pasa de 3 m/s a 9 m/s está acelerando'], ['Quien está en el metro 90 va más rápido que quien está en el 10'], ['40 m en 8 s son 5 m cada segundo'], ['A −7 m/s se va más lento que a 2 m/s']], pista: 'Separa lugar, rapidez y sentido en cada frase.' }, 'Cambiar de velocidad es acelerar, y $40 \\div 8 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: velocidad o aceleración': ['genero-o-cita'],
        'Paso a paso: comparar dos movimientos': ['ajusta-alcance'],
        'Paso a paso: distancia, tiempo o velocidad': ['tres-viajes'],
        'Paso a paso: sacar un dato de una serie': ['dice-deduce'],
        'Paso a paso: leer sin engañarse': ['descarta-prueba'],
        'Paso a paso: calcular una aceleración': ['completa-solucion'],
        'Errores al describir un movimiento': ['caza-error'],
      },
      cierre: 'Posición es lugar; velocidad, cuánto cambia el lugar; aceleración, cuánto cambia la velocidad. Lee siempre los ejes.',
    });
  }

  // ====================================================================================== 2 · fuerzas y equilibrio
  {
    // Flechas, newtons, kilogramos y roce.
    const palabrasF = (v, K) => {
      let h = '';
      [[8, 8], [174, 8], [8, 100], [174, 100]].forEach(([x, y]) => { h += K.r(x, y, 158, 84, 'fc d', 10); });
      h += K.f(v.a, K.ar(30, 32, 80, 32, 'la gr') + K.ar(30, 56, 140, 56, 'lg gr') + K.t(87, 80, 'más larga, más fuerza', 's'));
      h += K.f(v.b, K.c(253, 40, 15, 'ff') + K.l(253, 25, 258, 16, 'lo gr') + K.t(253, 80, 'manzana: cerca de 1 N', 's'));
      h += K.f(v.c, K.p([[66, 118], [108, 118], [120, 154], [54, 154]], 'fg') + K.t(87, 142, '2 kg', 's') + K.t(87, 172, 'masa: kilogramos', 's'));
      h += K.f(v.d, K.l(190, 146, 316, 146, 'lm') + K.r(242, 120, 42, 26, 'fa', 4) + K.ar(242, 133, 194, 133, 'lf gr') + K.t(263, 112, 'resbala →', 's tm') + K.t(253, 172, 'roce: va en contra', 's tf'));
      return h + K.f(v.e, K.t(170, 208, 'm/s²: m/s que cambian cada segundo', 's ta'));
    };
    // ¿Cambia el movimiento?
    const cambia = renglones([['a', 'sigue quieto: fuerza neta cero', 'fo'], ['b', 'recto y siempre igual: neta cero', 'fo'], ['c', 'arranca o frena: neta distinta de cero', 'ff'], ['d', 'toma una curva: neta distinta de cero', 'ff'], ['e', 'pregunta: ¿cambia su movimiento?', 'fa']]);
    // Un caso y una regla.
    const regla = (v, K) => {
      let h = '';
      [['a', 'b', '«Sara arrastró un cajón de 15 kg.»', 'caso', 'fz'], ['a', 'c', '«Su cajón apenas avanzó.»', 'caso', 'fz'], ['a', 'd', '«Un piso rugoso frena más.»', 'regla', 'fo']].forEach(([k, k2, s, r, f], i) => {
        const y = 10 + i * 50;
        h += K.r(8, y, 250, 40, 'fc d', 8) + K.f(v[k], K.t(133, y + 25, s, 's')) + K.f(v[k2], K.r(266, y + 6, 68, 28, f, 8) + K.t(300, y + 25, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 182, 'regla: vale para cualquiera', 's to'));
    };
    // Una canica en dos pisos.
    const canica = (v, K) => {
      let h = K.f(v.a, K.r(30, 8, 280, 28, 'fg', 8) + K.t(170, 27, '«el piso rugoso frena más»', 's'));
      h += K.t(44, 66, 'baldosa', 's tm') + K.l(84, 72, 320, 72, 'lm gr') + K.t(44, 110, 'tapete', 's tm') + K.pl(Array.from({ length: 48 }, (_, i) => [84 + i * 5, 116 + (i % 2) * 5]), 'lm');
      h += K.c(96 + 190 * v.b, 64, 7, 'fA') + K.c(96 + 70 * v.b + 120 * v.c, 108, 7, 'fA');
      h += K.f(v.b * (1 - v.c), K.t(170, 144, 'más lejos en baldosa: apoya', 's to'));
      h += K.f(v.c, K.t(170, 144, 'igual en los dos: debilita', 's tf'));
      h += K.f(v.d, K.t(170, 166, 'la canica era azul: no pesa', 's tm'));
      return h + K.f(v.e, K.ar(250, 188, 196, 188, 'lf gr') + K.t(100, 192, 'roce, en contra', 's tf'));
    };
    // Restar, triplicar, pesar.
    const pesar = (v, K) => {
      let h = '';
      [8, 62, 116].forEach(y => { h += K.r(8, y, 324, 46, 'fc d', 10); });
      h += K.f(v.a, K.t(170, 27, 'empujón 90 N, roce 25 N en contra', 's') + K.t(170, 47, 'neta: 90 − 25 = 65 N', 'ta'));
      h += K.f(v.b, K.t(170, 81, 'la neta pasa de 20 N a 60 N', 's') + K.t(170, 101, 'aceleración: 3 veces', 'tg'));
      h += K.f(v.c, K.t(90, 135, 'Tierra: 1 kg', 's') + K.t(90, 155, 'pesa 10 N', 'to'));
      h += K.f(v.d, K.t(250, 135, 'Luna: 1 kg', 's') + K.t(250, 155, 'cerca de 1.6 N', 'tf'));
      return h + K.f(v.e, K.t(170, 188, 'la masa sigue siendo 1 kg', 's ta'));
    };
    // Cuatro ideas con su caso.
    const ideas = renglones([['a', 'masa y aceleración: morral lleno', 'fa'], ['b', 'pares: tú y la patineta se empujan', 'fg'], ['c', 'roce: la alfombra frena la ficha', 'ff'], ['d', 'peso y masa: en la Luna pesa menos', 'fo'], ['e', '¿rapidez, par, piso o lugar?', 'fc']]);
    // De dos fuerzas a la aceleración.
    const carrito = (v, K) => {
      let h = K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '50 kg', 's');
      h += K.f(v.a, K.ar(200, 74, 304, 74, 'lg gr') + K.t(262, 52, '260 N', 's tg') + K.ar(140, 74, 90, 74, 'lf gr') + K.t(106, 52, '60 N', 's tf'));
      h += K.f(v.b, K.t(170, 122, 'neta: 260 − 60 = 200 N', 'tg'));
      h += K.f(v.c, K.t(170, 150, '200 ÷ 50 = 4', 'ta'));
      h += K.f(v.d, K.t(170, 178, 'acelera 4 m/s²', 'to'));
      return h + K.f(v.e, K.t(170, 202, 'primero se juntan las fuerzas', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-2', {
      antes: [
        ['Desde cero: flechas, kilos y newtons',
          xpMira('dibujo', 'Para hablar de fuerzas usarás **flechas**, la unidad **newton**, la **masa** en kilogramos y la palabra **roce**.', { dib: palabrasF, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
            ['Una fuerza se dibuja con una flecha: la punta dice hacia dónde.', {}],
            ['Una flecha más larga representa una fuerza más grande.', { a: 1 }],
            ['Se mide en newtons, N. Sostener una manzana pide cerca de 1 N.', { b: 1 }],
            ['La masa es cuánta materia tiene algo y se mide en kilogramos, kg.', { c: 1 }],
            ['El roce es una fuerza que se opone a que una cosa resbale sobre otra.', { d: 1 }],
            ['Acelerar es cambiar la velocidad. La aceleración se mide en m/s².', { e: 1 }],
          ], 'Flecha: dirección y tamaño. Newtons para la fuerza, kilogramos para la masa.'),
          xpHaz('dibujo', 'Dibuja sobre la caja una fuerza de **30 N hacia la izquierda**. Cada marca vale 10 N.', { dib: (v, K) => { let h = K.l(20, 96, 320, 96, 'ls'); for (let k = 1; k <= 6; k++) h += K.l(200 + k * 20, 90, 200 + k * 20, 102, 'lm') + K.l(140 - k * 20, 90, 140 - k * 20, 102, 'lm'); h += K.r(140, 52, 60, 44, 'fa', 6); if (v.f > 0) h += K.ar(200, 74, 200 + v.f * 2, 74, 'lg gr'); if (v.f < 0) h += K.ar(140, 74, 140 + v.f * 2, 74, 'lg gr'); return h + K.t(170, 28, 'la flecha es la fuerza', 's tm') + K.t(170, 124, 'cada marca: 10 N', 's tm'); }, v: { f: 20 }, metas: { f: -30 }, alto: 190,
            manijas: [{ k: 'f', min: -60, max: 60, paso: 10, et: 'arrastra: punta de la flecha', rot: () => '' }], pista: 'Primero decide hacia qué lado apunta y después cuenta las marcas desde la caja.' }, 'La flecha sale hacia la izquierda y llega a la tercera marca: 30 N.')],
      ],
      luego: {
        'Juntar las fuerzas': [
          ['Paso a paso: ¿cambia el movimiento?',
            xpMira('dibujo', 'La **fuerza neta** es cero justo cuando el movimiento **no cambia**: ni su rapidez ni su dirección.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Un movimiento cambia si cambia la rapidez o cambia la dirección.', {}],
              ['Una maleta que sigue quieta no cambia: fuerza neta cero.', { a: 1 }],
              ['Si algo va recto y siempre igual de rápido, tampoco cambia: neta cero.', { b: 1 }],
              ['Si arranca o frena, cambia la rapidez: la neta no es cero.', { c: 1 }],
              ['En una curva a igual rapidez cambia la dirección: tampoco es cero.', { d: 1 }],
              ['No preguntes si se mueve: pregunta si su movimiento está cambiando.', { e: 1 }],
            ], 'Quieto o recto y parejo: neta cero. Arrancar, frenar o girar: neta distinta de cero.'),
            xpHaz('hoja', 'Toca los **dos** casos en que la fuerza neta **no** es cero.', { modo: 'toca', meta: [0, 2], paras: [['Una silla de la rueda de la feria da vueltas siempre igual de rápido'], ['Un cuadro cuelga quieto de una puntilla'], ['Una pelota lanzada hacia arriba sube cada vez más lento'], ['Un avión vuela recto y siempre igual de rápido']], pista: 'Busca dónde cambia la rapidez o la dirección.' }, 'La silla cambia de dirección todo el tiempo y la pelota cambia de rapidez.')],
          ['Paso a paso: la regla y el caso',
            xpMira('dibujo', 'En un texto, una oración puede contar un **caso** o dar una **regla** que sirve para cualquiera.', { dib: regla, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 192 }, [
              ['Un caso cuenta lo que le pasó a una persona o a un objeto.', {}],
              ['Mira tres oraciones sobre una tarde de trasteo.', { a: 1 }],
              ['«Sara arrastró un cajón de 15 kg» nombra a Sara y a su cajón: caso.', { b: 1 }],
              ['«Su cajón apenas avanzó» sigue hablando de ese cajón: caso.', { c: 1 }],
              ['«Un piso rugoso frena más» vale en general, no solo para Sara: regla.', { d: 1 }],
              ['La regla no usa nombres ni medidas del cuento: habla de cualquiera.', { e: 1 }],
            ], 'Caso: lo que pasó aquí. Regla: lo que vale para cualquier objeto en esa situación.'),
            xpHaz('hoja', 'Toca la oración que es una **regla**.', { modo: 'toca', meta: [2], paras: [['La bicicleta de Juan tiene las llantas bajas'], ['Juan tardó 20 minutos en llegar al colegio'], ['Cuanta más masa tiene un objeto, más fuerza cuesta arrancarlo igual de rápido']], pista: 'Busca la que no habla de una persona ni de un día en particular.' }, 'Habla de cualquier objeto: es una regla.')],
          ['Paso a paso: el roce frena',
            xpMira('dibujo', 'Sin fuerzas en contra, lo que se mueve **sigue**. En la vida diaria casi siempre hay **roce**, y por eso algo se frena.', { dib: canica, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 204 }, [
              ['Vamos a poner a prueba una idea con una canica en dos pisos.', {}],
              ['Idea: «el piso rugoso frena más». La canica sale con igual empujón.', { a: 1 }],
              ['Si llega más lejos en la baldosa que en el tapete, la idea gana apoyo.', { b: 1 }],
              ['Si llegara igual de lejos en los dos, la idea quedaría debilitada.', { c: 1 }],
              ['Que la canica sea azul no dice nada sobre el freno: no pesa.', { d: 1 }],
              ['Lo que la frena es el roce, una fuerza que va contra su movimiento.', { e: 1 }],
            ], 'Un dato apoya, debilita o no pesa; el roce es la fuerza que frena lo que resbala o rueda.'),
            xpHaz('hoja', 'Idea: «con más empujón neto, la misma caja acelera más». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['La caja era de cartón café'], ['Con el doble de empujón neto aceleró más'], ['Con empujones netos distintos aceleró siempre igual']], pista: 'Supón cierto cada dato y mira si la idea sale ganando.' }, 'El color no pesa, acelerar más la apoya y acelerar igual la debilita.')],
        ],
        'Fuerza, masa y aceleración': [['Paso a paso: restar, triplicar y pesar',
          xpMira('dibujo', 'Tres cuentas frecuentes: **restar** fuerzas contrarias, ver qué pasa si la fuerza **crece** y no confundir **peso** con **masa**.', { dib: pesar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Cada tarjeta muestra una de las tres ideas.', {}],
            ['Con 90 N de empujón y 25 N de roce en contra, la neta es 65 N.', { a: 1 }, '$90 - 25 = 65$'],
            ['Misma masa y neta tres veces mayor: la aceleración también se triplica.', { b: 1 }, '$60 \\div 20 = 3$'],
            ['El peso es la fuerza con que la Tierra atrae algo: unos 10 N por kilogramo.', { c: 1 }],
            ['En la Luna ese jalón es unas seis veces menor: el peso baja.', { d: 1 }],
            ['La masa, la materia que tiene, no cambia al viajar.', { e: 1 }],
          ], 'La aceleración crece como la fuerza neta; el peso depende del lugar y la masa no.'),
          xpHaz('casillas', 'A una caja de **18 kg** la empujan con **75 N** y el roce es de **30 N**.', { filas: [{ tex: 'fuerza neta', r: '45 N' }, { tex: 'su peso en la Tierra', r: '180 N' }, { tex: 'su masa en la Luna', r: '18 kg' }], fichas: ['45 N', '180 N', '18 kg', '105 N', '3 kg', '30 N'], pista: 'Resta las fuerzas contrarias, usa 10 N por kilogramo y piensa qué no cambia al viajar.' }, '$75 - 30 = 45$, $18 \\times 10 = 180$ y la masa sigue en 18 kg.')]],
        'Fuerzas por pares': [['Paso a paso: cada idea con su caso',
          xpMira('dibujo', 'Cuatro ideas explican casi todos los casos de fuerzas. Aprende a **reconocer** cada una en una situación.', { dib: ideas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Lee la situación y busca qué es lo que cambia o quién actúa.', {}],
            ['Un morral lleno cuesta más arrancarlo que vacío: masa y aceleración.', { a: 1 }],
            ['Al saltar de una patineta la empujas y ella te empuja: fuerzas en pares.', { b: 1 }],
            ['Una ficha desliza menos en alfombra que en vidrio: es el roce.', { c: 1 }],
            ['La misma piedra marca menos en un resorte en la Luna: peso, no masa.', { d: 1 }],
            ['Fíjate si hablan de rapidez, de dos cuerpos, del piso o del lugar.', { e: 1 }],
          ], 'Rapidez con distinta masa, dos cuerpos que se empujan, un piso que frena o un peso que cambia.'),
          xpHaz('hoja', 'Pon al margen la idea que explica cada caso.', { modo: 'margen', rotulos: ['pares de fuerzas', 'roce', 'masa y aceleración'], meta: [2, 0, 1], paras: [['Un carrito lleno de mercado arranca más despacio con el mismo empujón'], ['Una nadadora empuja la pared y sale impulsada'], ['Los frenos aprietan el aro y la bicicleta se detiene']], pista: 'Pregunta si cambia la carga, si dos cuerpos se empujan o si algo se opone al deslizar.' }, 'Carga: masa y aceleración. Pared: par de fuerzas. Frenos: roce.')]],
        'Más difícil: equilibrio no es acción y reacción': [
          ['Paso a paso: de las fuerzas a la aceleración',
            xpMira('dibujo', 'Para hallar una **aceleración** con dos fuerzas: primero la **neta** y después se **divide** entre la masa.', { dib: carrito, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['La cuenta final es la fuerza neta dividida entre la masa.', {}],
              ['Un carro de 50 kg recibe 260 N hacia adelante y 60 N hacia atrás.', { a: 1 }],
              ['Van en sentidos contrarios, así que se restan: quedan 200 N.', { b: 1 }, '$260 - 60 = 200$'],
              ['Esa neta se reparte en la masa: 200 entre 50 son 4.', { c: 1 }, '$200 \\div 50 = 4$'],
              ['Acelera 4 m/s²: cada segundo gana 4 m/s.', { d: 1 }],
              ['No dividas una sola fuerza: antes junta todas las que actúan.', { e: 1 }],
            ], 'Aceleración = fuerza neta ÷ masa; las fuerzas contrarias se restan primero.'),
            xpHaz('dibujo', 'Un carro de **40 kg** recibe **150 N** hacia adelante. Pon el **roce** que lo deja acelerando a **2 m/s²**.', { dib: (v, K) => K.l(20, 92, 320, 92, 'lm') + K.r(140, 56, 60, 36, 'fa', 5) + K.t(170, 79, '40 kg', 's') + K.ar(200, 74, 290, 74, 'lg gr') + K.t(262, 52, '150 N', 's tg') + K.ar(140, 74, 140 - v.r * 0.9, 74, 'lf gr') + K.t(84, 52, `roce: ${R(v.r)} N`, 's tf') + K.t(170, 124, 'aceleración que se busca: 2 m/s²', 's tm'), v: { r: 20 }, metas: { r: 70 }, alto: 200,
              manijas: [{ k: 'r', min: 0, max: 100, paso: 10, et: 'roce (N)' }], pista: 'Halla primero qué fuerza neta necesita esa aceleración y luego cuánto hay que restarle a la de adelante.' }, '$40 \\times 2 = 80$ N de neta, y $150 - 80 = 70$ N de roce.')],
          ['Errores sobre las fuerzas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre las fuerzas.', { dib: malBien([['neta cero: quieto', 'quieto o parejo'], ['contrarias se suman', 'se restan'], ['masa ÷ fuerza', 'fuerza ÷ masa'], ['peso en kilogramos', 'peso en newtons']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que neta cero es estar quieto. También puede ir parejo.', { f1: 1 }],
              ['Error 2: sumar fuerzas contrarias. Las que van al revés se restan.', { f2: 1 }],
              ['Error 3: dividir la masa entre la fuerza. Es la fuerza entre la masa.', { f3: 1 }],
              ['Error 4: dar el peso en kilogramos. Es una fuerza y va en newtons.', { f4: 1 }],
              ['Antes de calcular, dibuja las flechas y di sobre qué objeto actúa cada una.', {}],
            ], 'Dibuja las flechas, di sobre quién actúa cada una y usa la unidad correcta.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Sobre un barco que avanza recto y parejo, la fuerza neta es de 0 N'], ['50 N a la derecha y 20 N a la izquierda dan una neta de 70 N'], ['Si 6 kg reciben una neta de 30 N, aceleran 5 m/s²'], ['Un paquete de arroz tiene un peso de 5 kg']], pista: 'Revisa el sentido de las fuerzas, el orden de la división y las unidades.' }, 'Recto y parejo es neta cero, y $30 \\div 6 = 5$.')],
        ],
      },
      practica: {
        'Paso a paso: ¿cambia el movimiento?': ['genero-o-cita'],
        'Paso a paso: la regla y el caso': ['comprueba-apuesta'],
        'Paso a paso: el roce frena': ['balanza-tesis'],
        'Paso a paso: restar, triplicar y pesar': ['ajusta-alcance'],
        'Paso a paso: cada idea con su caso': ['pista-tipo'],
        'Paso a paso: de las fuerzas a la aceleración': ['completa-solucion'],
        'Errores sobre las fuerzas': ['caza-error'],
      },
      cierre: 'Junta las fuerzas: neta cero no cambia el movimiento; la neta entre la masa da la aceleración; los pares actúan en cuerpos distintos.',
    });
  }

  // ================================================================================================= 3 · gravedad
  {
    // Cinco palabras.
    const palabrasG = renglones([['a', 'masa: la materia de algo, en kg', 'fa'], ['b', 'fuerza: empujón o jalón, en N', 'fg'], ['c', 'velocidad: metros cada segundo, m/s', 'fo'], ['d', 'vacío: un lugar sin aire', 'fz'], ['e', 'el aire frena lo que pasa por él', 'ff']]);
    // De qué depende la atracción.
    const depende = (v, K) => {
      let h = '';
      const par = (y, r, d, grosor, rot, tono) => K.c(60, y, r, tono) + K.c(60 + d, y, 7, 'fa') + K.ar(60 + d - 10, y, 60 + r + 5, y, grosor) + K.t(284, y + 4, rot, 's');
      h += K.f(v.a, par(34, 24, 110, 'lg gr', 'más masa: más', 'fg'));
      h += K.f(v.a, par(80, 11, 110, 'lm', 'menos masa', 'fg'));
      h += K.f(v.b, par(122, 11, 170, 'ls', 'más lejos', 'fg'));
      h += K.f(v.c, K.r(8, 142, 324, 34, 'fc', 8) + K.t(170, 163, '«Medimos cuánto tarda en caer…»', 's'));
      h += K.f(v.d, K.t(170, 196, '¿quién midió? mira ese comienzo', 's tg'));
      return h + K.f(v.e, K.t(170, 216, '«medimos» y «midió»: lo mismo', 's ta'));
    };
    // Una piedra en dos lugares: datos para una tesis.
    const luna = renglones([['a', 'tesis: en la Luna se tarda más en caer', 'fg'], ['b', 'tardó más en la Luna: apoya', 'fo'], ['c', 'tardó igual en los dos: debilita', 'ff'], ['d', 'la piedra era gris: no pesa', 'fz'], ['e', 'supón el dato y mira la balanza', 'fa']]);
    // Un bulto en un resorte.
    const bulto = (v, K) => {
      const col = (x, lugar, peso, largo, f, g) => K.l(x - 30, 14, x + 30, 14, 'gr') + K.pl([[x, 14], [x - 8, 14 + largo * 0.25], [x + 8, 14 + largo * 0.5], [x - 8, 14 + largo * 0.75], [x, 14 + largo]], 'lm') +
        K.f(f, K.r(x - 34, 14 + largo, 68, 38, 'fg', 8) + K.t(x, 14 + largo + 24, '25 kg', 's')) + K.f(g, K.t(x, 144, peso, 'b ta')) + K.t(x, 166, lugar, 's tm');
      let h = col(90, 'Tierra', '250 N', 58, v.a, v.b) + col(250, 'Luna', 'cerca de 42 N', 22, v.c, v.d);
      return h + K.f(v.e, K.t(170, 196, 'ciencias: 25 kg es la masa', 's to'));
    };
    // Tres chorros de una manguera sostenida de lado.
    const manguera = (v, K) => {
      let h = K.r(14, 44, 46, 12, 'fz', 4) + K.l(36, 56, 36, 170, 'lm') + K.l(10, 170, 326, 170, 'lm');
      const chorro = (largo, cls, f) => {
        const n = Math.max(0.001, Math.min(1, f)), pts = [];
        for (let i = 0; i <= 20; i++) { const q = n * i / 20; pts.push([62 + largo * q, 50 + 115 * q * q]); }
        return K.f(f * 4, K.pl(pts, cls) + K.c(pts[20][0], pts[20][1], 5, 'fA'));
      };
      h += chorro(60, 'lm gr', v.a) + chorro(130, 'lg gr', v.b) + chorro(225, 'la gr', v.c);
      h += K.f(v.a, K.t(122, 190, '2 m/s', 's tm')) + K.f(v.b, K.t(192, 190, '4 m/s', 's tg')) + K.f(v.c, K.t(287, 190, '7 m/s', 's ta'));
      h += K.f(v.d, K.t(230, 30, 'la gravedad baja los tres', 's tf'));
      return h + K.f(v.e, K.t(170, 212, 'más velocidad de lado: más lejos', 's to'));
    };
    // Una frase, un hecho.
    const frase = renglones([['a', '«solo hay gravedad sobre lo que cae»', 'fg'], ['b', 'un libro quieto en la mesa pesa', 'fa'], ['c', 'peso es gravedad: la frase es falsa', 'fo'], ['d', '«el libro es de papel»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']]);
    // La velocidad crece parejo.
    const caida = (v, K) => {
      let h = K.l(34, 150, 320, 150, 'lm') + K.t(40, 16, 'velocidad (m/s)', 's tm', 'start');
      for (let i = 0; i <= 6; i++) {
        const x = 50 + i * 42, alto = i * 17;
        h += K.t(x, 168, `${i} s`, 's tm');
        h += K.f(v.a, K.r(x - 13, 150 - alto * v.a, 26, alto * v.a, 'fa', 3));
        if (i === 0 || i === 6) h += K.f(v.b, K.t(x, 142 - alto, i * 10, 's tg'));
      }
      h += K.f(v.d, K.l(34, 99, 320, 99, 'lg d') + K.t(100, 90, 'media: 30', 's tg'));
      h += K.f(v.c, K.t(170, 190, '(0 + 60) ÷ 2', 'ta'));
      return h + K.f(v.e, K.t(170, 212, 'sin contar el freno del aire', 's tm'));
    };

    xpDetalla('icf-cn-movimiento-3', {
      antes: [
        ['Desde cero: las palabras de la caída',
          xpMira('dibujo', 'Para entender por qué caen las cosas se necesitan unas pocas palabras: **masa**, **fuerza**, **velocidad**, **vacío** y **aire**.', { dib: palabrasG, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Estas cinco palabras te van a acompañar en toda la lección.', {}],
            ['Masa es la materia que tiene algo. Se mide en kilogramos, kg.', { a: 1 }],
            ['Fuerza es un empujón o un jalón. Se mide en newtons, N.', { b: 1 }],
            ['Velocidad es cuántos metros avanza algo en cada segundo: m/s.', { c: 1 }],
            ['Vacío es un lugar sin aire, como un tubo al que una bomba se lo sacó.', { d: 1 }],
            ['El aire estorba: empuja contra las cosas que lo atraviesan.', { e: 1 }],
          ], 'Masa en kg, fuerza en N, velocidad en m/s; vacío es sin aire.'),
          xpHaz('hoja', 'Pon al margen qué se está diciendo en cada frase.', { modo: 'margen', rotulos: ['velocidad', 'masa', 'fuerza'], meta: [1, 0, 2], paras: [['Un bulto de cemento tiene 50 kg'], ['Una piedra baja 15 metros cada segundo'], ['Halas una cuerda con 80 N']], pista: 'Mira la unidad de cada número.' }, 'Kilogramos: masa. Metros cada segundo: velocidad. Newtons: fuerza.')],
      ],
      luego: {
        'Desde cero: qué es la gravedad': [['Paso a paso: de qué depende',
          xpMira('dibujo', 'La gravedad es más fuerte o más débil según **dos cosas**. Y en un texto, esas ideas se buscan por los **comienzos**.', { dib: depende, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['La atracción entre dos cuerpos depende de sus masas y de la distancia.', {}],
            ['Con más masa, la atracción es mayor: la Tierra jala más que un cerro.', { a: 1 }],
            ['Si los cuerpos se alejan, la atracción se debilita.', { b: 1 }],
            ['En un texto, las primeras palabras de un párrafo anuncian su tema.', { c: 1 }],
            ['Si preguntan quién midió, busca el comienzo que habla de medir.', { d: 1 }],
            ['No tiene que ser la palabra exacta: basta que hable de lo mismo.', { e: 1 }],
          ], 'Más masa, más atracción; más distancia, menos. En un texto, empieza por los comienzos.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre la gravedad.', { modo: 'toca', meta: [0, 2], paras: [['Entre dos libros hay atracción, aunque no se note'], ['Cuanto más lejos están dos cuerpos, más fuerte se atraen'], ['A igual distancia, un planeta con más masa que la Tierra atraería más'], ['Solo la Tierra puede atraer cosas']], pista: 'Piensa en las dos cosas de las que depende y en quiénes se atraen.' }, 'Todo lo que tiene masa atrae, y más cuanta más masa tiene.')]],
        'Caer igual': [['Paso a paso: pruebas a favor y en contra',
          xpMira('dibujo', 'Una **tesis** es una idea que se defiende. Cada dato puede **apoyarla**, **debilitarla** o **no pesar**.', { dib: luna, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Imagina que se suelta una piedra en la Luna y otra igual en la Tierra.', {}],
            ['Tesis: desde la misma altura, en la Luna se tarda más en caer.', { a: 1 }],
            ['Dato: la piedra tardó más en la Luna que en la Tierra. Apoya.', { b: 1 }],
            ['Dato: tardó lo mismo en los dos lugares. Eso la debilita.', { c: 1 }],
            ['Dato: la piedra era gris. No dice nada de la caída: no pesa.', { d: 1 }],
            ['Para decidir, supón que el dato es cierto y mira a qué lado empuja.', { e: 1 }],
          ], 'Apoya si confirma lo que la tesis anuncia; debilita si muestra lo contrario.'),
          xpHaz('hoja', 'Tesis: «el aire frena a las hojas que caen». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [1, 2, 0], paras: [['La hoja tardó igual con aire que sin aire'], ['La hoja era de un árbol de mango'], ['En un tubo sin aire, la hoja cayó más rápido']], pista: 'Si el aire frena, piensa qué debería pasar al quitarlo.' }, 'Igual con aire y sin aire la debilita, el mango no pesa y caer más rápido sin aire la apoya.')]],
        'Masa y peso': [['Paso a paso: ¿masa o peso?',
          xpMira('dibujo', 'Para separar **masa** y **peso** haz dos preguntas: ¿en qué **unidad** va? y ¿**cambia** con el lugar?', { dib: bulto, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Vamos a colgar un bulto de arroz de un resorte.', {}],
            ['El bulto tiene 25 kg. Kilogramos: es su masa.', { a: 1 }],
            ['En la Tierra el resorte marca 250 N. Newtons: es su peso.', { b: 1 }, '$25 \\times 10 = 250$'],
            ['En la Luna el bulto sigue teniendo 25 kg.', { c: 1 }],
            ['Pero el resorte marcaría cerca de 42 N, la sexta parte.', { d: 1 }, '$250 \\div 6 \\approx 42$'],
            ['En casa se dice «pesa 25 kilos», pero en ciencias esa es su masa.', { e: 1 }],
          ], 'Masa: kilogramos, igual en todas partes. Peso: newtons, cambia con la gravedad.'),
          xpHaz('casillas', 'Una mochila tiene **8 kg**. En la Luna, escoge el número entero más cercano.', { filas: [{ tex: 'su peso en la Tierra', r: '80 N' }, { tex: 'su masa en la Luna', r: '8 kg' }, { tex: 'su peso en la Luna', r: '13 N' }], fichas: ['80 N', '8 kg', '13 N', '48 kg', '480 N', '1.3 kg'], pista: 'Usa 10 N por kilogramo en la Tierra y recuerda cuántas veces menor es el jalón en la Luna.' }, '$8 \\times 10 = 80$ N y $80 \\div 6$ es cerca de 13 N; la masa no cambia.')]],
        'Orbitar es caer': [['Paso a paso: ordenar lanzamientos',
          xpMira('dibujo', 'Lo que sale **de lado** desde cierta altura también cae. Su velocidad de salida decide **qué tan lejos** llega.', { dib: manguera, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Se sostiene una manguera de lado, siempre a la misma altura.', {}],
            ['Con el agua saliendo a 2 m/s, el chorro toca el piso cerca.', { a: 1 }],
            ['Si sale a 4 m/s, alcanza más distancia antes de tocar el piso.', { b: 1 }],
            ['A 7 m/s llega todavía más lejos.', { c: 1 }],
            ['La gravedad baja los tres chorros; cambia cuánto avanzan de lado.', { d: 1 }],
            ['Para ordenar, pregunta qué salió con más velocidad de lado.', { e: 1 }],
          ], 'A más velocidad de lado, cae más lejos; ninguno deja de caer.'),
          xpHaz('hoja', 'Tres piedras se lanzan de lado desde la misma roca. Pon dónde cae cada una.', { modo: 'margen', rotulos: ['la más cerca', 'en el medio', 'la más lejos'], meta: [2, 0, 1], paras: [['Sale a 12 m/s'], ['Sale a 3 m/s'], ['Sale a 8 m/s']], pista: 'Ordena primero las tres velocidades.' }, 'La de 3 cae más cerca, la de 8 en medio y la de 12 más lejos.')]],
        'Más difícil: con aire, la forma importa': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar un hecho que choca de frente con una frase. Así se descubre que es falsa.', { dib: frase, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
              ['Toma la frase y fíjate en su palabra más fuerte.', {}],
              ['Frase: «la gravedad solo actúa sobre lo que va cayendo».', { a: 1 }],
              ['Hecho: un libro quieto sobre la mesa tiene peso.', { b: 1 }],
              ['El peso es gravedad, y el libro no cae: la frase es falsa.', { c: 1 }],
              ['«El libro es de papel» es verdad, pero no toca lo que dice la frase.', { d: 1 }],
              ['Una buena prueba habla del mismo asunto y dice lo contrario.', { e: 1 }],
            ], 'Busca un hecho sobre el mismo asunto que no pueda ser cierto junto con la frase.'),
            xpHaz('hoja', 'Frase falsa: «lo que cae lleva siempre la misma velocidad». Toca el hecho que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['La piedra que soltaron era gris'], ['Una piedra soltada baja cada vez más rápido'], ['La piedra cayó en el patio']], pista: 'Pregunta cuál de los hechos no deja que la frase sea cierta.' }, 'Si baja cada vez más rápido, su velocidad no es siempre la misma.')],
          ['Paso a paso: velocidad final y media',
            xpMira('dibujo', 'Si algo **se suelta** y el aire no cuenta, parte de **0** y gana unos **10 m/s** cada segundo.', { dib: caida, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
              ['Una roca se suelta desde un acantilado y cae durante 6 segundos.', {}],
              ['Cada barra es su velocidad: sube de 10 en 10.', { a: 1 }],
              ['Empieza en 0 y llega a 6 veces 10: 60 m/s.', { b: 1 }, '$6 \\times 10 = 60$'],
              ['Si crece parejo, la velocidad media está justo entre la primera y la última.', { c: 1 }],
              ['Se suman las dos y se divide entre 2: la media es 30 m/s.', { d: 1 }, '$(0 + 60) \\div 2 = 30$'],
              ['Esto no cuenta el aire, que en caídas largas sí frena.', { e: 1 }],
            ], 'Velocidad final: 10 por los segundos. Media, si crece parejo: (inicial + final) ÷ 2.'),
            xpHaz('casillas', 'En un tubo muy alto y sin aire, una moneda se suelta y cae **7 segundos**.', { filas: [{ tex: 'velocidad al soltarla', r: '0 m/s' }, { tex: 'velocidad al final', r: '70 m/s' }, { tex: 'velocidad media', r: '35 m/s' }], fichas: ['0 m/s', '70 m/s', '35 m/s', '7 m/s', '17 m/s', '10 m/s'], pista: 'Piensa cómo empieza, cuánto gana por segundo y qué número queda a mitad de camino.' }, 'Parte de 0, llega a $7 \\times 10 = 70$ y la media es $70 \\div 2 = 35$.')],
          ['Errores sobre la gravedad',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre la gravedad.', { dib: malBien([['en órbita no hay', 'hay, y se orbita'], ['lo pesado gana', 'en vacío, empatan'], ['peso en kilogramos', 'peso en newtons'], ['sale ya con rapidez', 'soltado, parte de 0']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que arriba, en órbita, no hay gravedad. Sin ella no habría órbita.', { f1: 1 }],
              ['Error 2: creer que en el vacío gana lo más pesado. Llegan al tiempo.', { f2: 1 }],
              ['Error 3: escribir el peso en kilogramos. Es una fuerza: newtons.', { f3: 1 }],
              ['Error 4: creer que algo soltado sale ya con velocidad. Empieza en cero.', { f4: 1 }],
              ['Y distingue siempre la caída sin aire de la caída con aire.', {}],
            ], 'Hay gravedad en órbita; sin aire todo cae igual; el peso va en newtons.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una llave soltada, sin contar el aire, va a cerca de 10 m/s al cumplir 1 s'], ['Un satélite ya no siente la gravedad de la Tierra'], ['En un tubo sin aire, una tuerca y un corcho soltados juntos llegan a la par'], ['El peso de un perro es de 12 kg']], pista: 'Revisa cómo empieza una caída, qué mantiene una órbita y las unidades.' }, 'Parte de cero y gana 10 m/s por segundo; sin aire la masa no cambia la caída.')],
        ],
      },
      practica: {
        'Paso a paso: de qué depende': ['donde-mirar'],
        'Paso a paso: pruebas a favor y en contra': ['balanza-tesis'],
        'Paso a paso: ¿masa o peso?': ['genero-o-cita'],
        'Paso a paso: ordenar lanzamientos': ['pasos-del-proceso'],
        'Paso a paso: desmentir una frase': ['descarta-prueba'],
        'Paso a paso: velocidad final y media': ['completa-solucion'],
        'Errores sobre la gravedad': ['caza-error'],
      },
      cierre: 'La gravedad atrae según masa y distancia; sin aire todo cae igual; la masa no cambia, el peso sí; orbitar es caer.',
    });
  }
}
;
//#archivo js/explora-det-icf-cn-particulas.js
// Lecciones muy detalladas del mundo «icf-cn-particulas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «De Qué Está Hecho Todo», para quien casi no sabe nada: cada palabra y cada símbolo se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Un átomo: bolita con su símbolo (cada clase, un tono).
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Cl: 'fo', Ne: 'fv', He: 'fg', Fe: 'fz' };
  const at = (K, x, y, s, r = 14) => K.c(x, y, r, TONO[s] || 'fa') + K.t(x, y + 4, s, 's');
  // Moléculas planas, centradas en (x, y).
  const dos = (K, x, y, a, b, r = 12) => at(K, x - r * 0.85, y, a, r) + at(K, x + r * 0.85, y, b, r);
  const angulo = (K, x, y, centro, otro, r = 13) => at(K, x - r * 1.45, y + r * 0.9, otro, r) + at(K, x + r * 1.45, y + r * 0.9, otro, r) + at(K, x, y, centro, r);
  const metano = (K, x, y, r = 11) => [[-1.7, 0], [1.7, 0], [0, -1.7], [0, 1.7]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'C', r + 1);
  const amoniaco = (K, x, y, r = 11) => [[-1.7, 0.3], [1.7, 0.3], [0, 1.75]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'N', r + 1);
  const frasco = (K, x, y, w, h) => K.r(x + w * 0.22, y - 12, w * 0.56, 14, 'fa', 4) + K.r(x, y, w, h, 'fc', 14);

  // =============================================================================================== 1 · átomo y molécula
  {
    // Un papel de aluminio que se parte hasta llegar al átomo.
    const partir = (v, K) => {
      const k = R(v.k), n = [1, 2, 4][k] || 1, hueco = k ? 6 : 0, lado = (110 - hueco * (n - 1)) / n;
      let h = '';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.r(24 + i * (lado + hueco), 30 + j * (lado + hueco), lado, lado, 'fz', 3);
      h += K.t(80, 166, 'papel de aluminio', 's');
      let lupa = K.c(256, 86, 62, 'fc');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) lupa += K.c(224 + i * 16, 54 + j * 16, 7, 'fa');
      h += K.f(v.z, K.ar(142, 86, 188, 86, 'la') + lupa + K.t(256, 166, 'átomos de aluminio', 's ta'));
      h += K.f(v.o, K.c(240, 54, 12, 'ff') + K.c(272, 118, 12, 'fg'));
      return h + K.t(170, 196, v.n || '', 's tg');
    };
    // Fichas de símbolos con su nombre.
    const simbolos = (v, K) => {
      let h = '';
      const ficha = (x, y, s, n, f) => K.r(x, y, 74, 52, 'fc d', 8) + K.f(f, K.r(x, y, 74, 52, 'fa', 8) + K.t(x + 37, y + 24, s, 'b') + K.t(x + 37, y + 43, n, 's'));
      [['P', 'fósforo'], ['I', 'yodo'], ['B', 'boro'], ['K', 'potasio']].forEach(([s, n], i) => { h += ficha(10 + i * 82, 10, s, n, v.a); });
      h += ficha(10, 74, 'He', 'helio', v.b) + ficha(92, 74, 'Ca', 'calcio', v.c) + ficha(174, 74, 'Cl', 'cloro', v.c) + ficha(256, 74, 'S', 'azufre', v.d);
      h += ficha(92, 138, 'Na', 'sodio', v.d) + ficha(174, 138, 'Fe', 'hierro', v.d);
      return h + K.t(170, 210, v.r || '', 's tg');
    };
    // Armar SO₂ y N₂O.
    const armar = (v, K) => {
      let h = K.t(170, 32, v.f, 'B ta');
      if (v.f === 'SO₂') h += K.f(v.s, at(K, 170, 90, 'S', 24)) + K.f(v.o, at(K, 128, 122, 'O', 24) + at(K, 212, 122, 'O', 24));
      else h += at(K, 126, 104, 'N', 24) + at(K, 170, 104, 'N', 24) + at(K, 214, 104, 'O', 24);
      return h + K.t(170, 176, v.t || '', 'tg');
    };
    // Contar todos los átomos de una molécula.
    const total = (v, K) => {
      let h = K.t(170, 28, v.f, 'B ta');
      [['C', v.a, 'carbono'], ['H', v.b, 'hidrógeno'], ['O', v.c, 'oxígeno']].forEach(([s, n, nom], i) => {
        const x = 70 + i * 100;
        h += K.r(x - 38, 44, 76, 76, TONO[s], 10) + K.t(x, 66, s, 'b') + K.t(x, 84, nom, 's') + K.f(v.k - i, K.t(x, 110, R(n), 'b tg'));
      });
      return h + K.t(170, 148, v.s || '', 'b to');
    };
    // Cuatro moléculas de SO₂.
    const cuatro = (v, K) => {
      let h = '';
      for (let i = 0; i < R(v.n); i++) h += angulo(K, 46 + i * 83, 42, 'S', 'O', 13);
      h += K.t(170, 94, `${R(v.n)} SO₂`, 'ta');
      h += K.f(v.s, K.t(170, 118, 'azufre: 4 × 1 = 4', 'tg'));
      h += K.f(v.o, K.t(170, 142, 'oxígeno: 4 × 2 = 8', 'tf'));
      return h + K.t(170, 170, v.r || '', 's to');
    };
    // Juzgar frases: átomo, molécula, varias moléculas y quién está hecho de quién.
    const juzgar = (v, K) => {
      let h = K.r(8, 8, 90, 102, 'fc d', 10) + K.r(108, 8, 110, 102, 'fc d', 10) + K.r(228, 8, 104, 102, 'fc d', 10);
      h += K.f(v.a, at(K, 53, 52, 'Ne', 20) + K.t(53, 98, 'Ne: átomo', 's'));
      h += K.f(v.b, dos(K, 163, 52, 'Cl', 'Cl', 20) + K.t(163, 98, 'Cl₂: molécula', 's'));
      let cinco = '';
      [[255, 28], [305, 28], [255, 53], [305, 53], [280, 76]].forEach(([x, y]) => { cinco += K.c(x - 7, y, 9, 'fo') + K.c(x + 7, y, 9, 'fo'); });
      h += K.f(v.c, cinco + K.t(280, 102, '5 Cl₂', 's'));
      h += K.f(v.d, K.r(60, 122, 220, 56, 'fa', 28) + dos(K, 110, 150, 'Cl', 'Cl', 18) + K.t(205, 146, 'molécula, hecha', 's') + K.t(205, 163, 'de átomos', 's'));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Propano en dos pasos.
    const propano = (v, K) => {
      let h = '';
      [120, 170, 220].forEach(x => { h += at(K, x, 38, 'H', 12) + at(K, x, 106, 'H', 12); });
      h += at(K, 88, 72, 'H', 12) + at(K, 252, 72, 'H', 12);
      [120, 170, 220].forEach(x => { h += at(K, x, 72, 'C', 21); });
      for (let i = 0; i < R(v.n); i++) h += K.r(14 + i * 82, 126, 66, 28, 'fg', 8) + K.t(47 + i * 82, 145, 'C₃H₈', 's');
      return h + K.t(170, 176, v.r || '', 'ta') + K.t(170, 200, v.s || '', 'tg');
    };

    xpDetalla('icf-cn-particulas-1', {
      antes: [
        ['Desde cero: partir hasta lo más pequeño',
          xpMira('dibujo', 'Todo lo que ocupa espacio y tiene masa es **materia**. ¿Qué pasa si la partes en pedazos **cada vez más pequeños**?', { dib: partir, v: { k: 0, z: 0, o: 0, n: '' }, alto: 206 }, [
            ['Toma un cuadro de papel de aluminio: es materia, se ve y se toca.', {}],
            ['Lo cortas en cuatro: cada pedazo sigue siendo aluminio.', { k: 1 }],
            ['Cortas otra vez y quedan trocitos. Todavía son aluminio.', { k: 2 }],
            ['Si siguieras muchísimo más, llegarías a la pieza más pequeña que aún es aluminio: un átomo.', { z: 1, n: 'átomo: aún es aluminio' }],
            ['Son diminutos: en el ancho de un cabello caben cientos de miles en fila.', { n: 'invisibles a simple vista' }],
            ['Hay distintas clases: un átomo de oxígeno no es igual a uno de aluminio.', { o: 1, n: 'cada clase es distinta' }],
          ], 'La materia está hecha de átomos: piezas diminutas, de distintas clases, que no se ven.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre los átomos.', { modo: 'toca', meta: [1, 3], paras: [['Con buena luz, un átomo se ve a simple vista'], ['El aire de una llanta está hecho de átomos'], ['Todos los átomos son de la misma clase'], ['Una moneda tiene muchísimos átomos']], pista: 'Piensa en su tamaño, en cuántas clases hay y en que el aire también es materia.' }, 'El aire y la moneda están hechos de átomos, que son diminutos y de varias clases.')],
      ],
      luego: {
        'Desde cero: todo está hecho de átomos': [['Paso a paso: símbolos y nombres',
          xpMira('dibujo', 'Cada clase de átomo tiene un **nombre** y un **símbolo**: una o dos letras. Hay una regla para leerlos.', { dib: simbolos, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 218 }, [
            ['Un símbolo es la forma corta de escribir una clase de átomo.', {}],
            ['Unos tienen una sola mayúscula: P fósforo, I yodo, B boro y K potasio.', { a: 1 }],
            ['Otros tienen dos: la primera grande y la segunda pequeña. He es helio.', { b: 1, r: 'He es un solo átomo' }],
            ['Ca es calcio, el de los huesos, y Cl es cloro. Empiezan por C, pero no son C.', { c: 1, r: 'Ca y Cl no son carbono' }],
            ['Na es sodio y Fe es hierro: sus letras vienen del latín. S es azufre.', { d: 1, r: '' }],
            ['Una minúscula nunca va sola: pertenece a la mayúscula de antes.', { r: 'cada mayúscula abre un símbolo' }],
          ], 'Un símbolo empieza con mayúscula y puede seguir con una minúscula: He es un solo átomo.'),
          xpHaz('casillas', 'Cada mayúscula abre un símbolo. ¿Cuántas **clases** de átomo hay en cada escritura?', { filas: [{ tex: 'Ne', r: '1' }, { tex: 'HCl', r: '2' }, { tex: 'NaOH', r: '3' }], fichas: ['1', '2', '3', '4'], pista: 'Cuenta solo las letras mayúsculas; las minúsculas acompañan a la de antes.' }, 'Ne tiene un símbolo; HCl, dos: H y Cl; NaOH, tres: Na, O y H.')]],
        'El numerito de la fórmula': [['Paso a paso: armar una molécula',
          xpMira('dibujo', '**Armar** una molécula es juntar exactamente los átomos que pide su **fórmula**. Vamos con dos nuevas.', { dib: armar, v: { f: 'SO₂', s: 0, o: 0, t: '' }, alto: 188 }, [
            ['Esta fórmula es SO₂, un gas que sale de los volcanes.', {}],
            ['La S es azufre y no lleva numerito: va un solo átomo de azufre.', { s: 1, t: '1 azufre' }],
            ['La O lleva un 2 pequeño abajo: van dos oxígenos.', { o: 1, t: '2 oxígenos' }],
            ['En total, 1 más 2: tres bolitas unidas.', { t: '1 + 2 = 3 átomos' }],
            ['En N₂O el 2 está junto a la N: dos nitrógenos y un oxígeno.', { f: 'N₂O', t: '2 de N y 1 de O' }],
            ['El numerito vale solo para el símbolo que tiene justo antes.', { t: 'el numerito mira hacia atrás' }],
          ], 'El numerito cuenta los átomos del símbolo que está antes; sin numerito, hay uno.'),
          xpHaz('dibujo', 'Arma una molécula de **N₂O₄**: arrastra cuántos átomos de cada clase lleva.', { dib: (v, K) => { let h = K.t(170, 26, 'N₂O₄', 'B ta'); for (let i = 0; i < R(v.n); i++) h += at(K, 170 + (i - (R(v.n) - 1) / 2) * 38, 62, 'N', 16); for (let i = 0; i < R(v.o); i++) h += at(K, 170 + (i - (R(v.o) - 1) / 2) * 38, 108, 'O', 16); return h; }, v: { n: 0, o: 0 }, metas: { n: 2, o: 4 }, pista: 'Mira qué numerito va justo después de cada letra.', alto: 240,
            manijas: [{ k: 'n', min: 0, max: 5, paso: 1, et: 'átomos de N' }, { k: 'o', min: 0, max: 6, paso: 1, et: 'átomos de O' }] }, 'El 2 va con la N y el 4 con la O: dos nitrógenos y cuatro oxígenos.')],
        ['Paso a paso: contar todos los átomos',
          xpMira('dibujo', 'El **total** de átomos de una molécula se halla **sumando** los de cada símbolo.', { dib: total, v: { f: 'C₂H₆O', a: 2, b: 6, c: 1, k: 0, s: '' }, alto: 162 }, [
            ['El alcohol antiséptico tiene esta fórmula: C₂H₆O.', {}],
            ['Primero el carbono: su numerito es 2.', { k: 1, s: '2' }],
            ['Luego el hidrógeno, con un 6. Van 2 más 6, que son 8.', { k: 2, s: '2 + 6 = 8' }],
            ['El oxígeno no tiene numerito: vale 1. Total: 8 más 1 son 9 átomos.', { k: 3, s: '8 + 1 = 9 átomos' }],
            ['La glucosa, un azúcar de la sangre, es C₆H₁₂O₆. El 12 se lee entero.', { f: 'C₆H₁₂O₆', a: 6, b: 12, c: 6, s: '6, 12 y 6' }],
            ['Se suman: 6 más 12 más 6 son 24 átomos.', { s: '6 + 12 + 6 = 24' }],
          ], 'Total de átomos: suma los numeritos de todos los símbolos y cuenta 1 donde no haya.'),
          xpHaz('casillas', 'Pon cuántos átomos **en total** tiene cada molécula.', { filas: [{ tex: 'HCl', r: '2' }, { tex: 'HNO₃', r: '5' }, { tex: 'C₄H₁₀', r: '14' }], fichas: ['2', '5', '14', '3', '4', '11'], pista: 'Anota cuántos hay de cada símbolo, sin olvidar los que valen 1, y súmalos.' }, '$1 + 1 = 2$; $1 + 1 + 3 = 5$ y $4 + 10 = 14$.')]],
        'Varias moléculas': [['Paso a paso: multiplicar los átomos',
          xpMira('dibujo', 'Con varias moléculas iguales no hace falta contar bolita por bolita: se **multiplica**.', { dib: cuatro, v: { n: 1, s: 0, o: 0, r: '' }, alto: 182 }, [
            ['Una molécula de SO₂ trae 1 azufre y 2 oxígenos.', {}],
            ['El número grande de 4 SO₂ pide cuatro moléculas separadas.', { n: 4 }],
            ['Multiplicar es sumar lo mismo varias veces: 4 × 2 es 2 + 2 + 2 + 2.', { r: '4 × 2 = 2 + 2 + 2 + 2' }],
            ['Azufre: 4 moléculas con 1 cada una. 4 por 1 son 4.', { s: 1, r: '' }],
            ['Oxígeno: 4 moléculas con 2 cada una. 4 por 2 son 8.', { o: 1 }],
            ['El número grande vale para toda la molécula; el pequeño, para su símbolo.', { r: 'grande: toda. pequeño: su símbolo' }],
          ], 'Átomos de una clase = número de moléculas × átomos de esa clase en cada una.'),
          xpHaz('casillas', 'Hay **5 moléculas de NO₂**. ¿Cuántos átomos de cada clase hay?', { filas: [{ tex: 'átomos de N', r: '5' }, { tex: 'átomos de O', r: '10' }], fichas: ['5', '10', '7', '2', '15'], pista: 'Mira cuántos de cada clase trae una molécula y repítelo cinco veces.' }, '$5 \\times 1 = 5$ de nitrógeno y $5 \\times 2 = 10$ de oxígeno.')]],
        'Átomo o molécula': [['Paso a paso: juzgar una frase',
          xpMira('dibujo', 'Para saber si una frase de química es **cierta**, revísala con cuatro preguntas.', { dib: juzgar, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 210 }, [
            ['Vamos a usar neón, que se escribe Ne, y cloro, que se escribe Cl.', {}],
            ['Uno: ¿cuántas bolitas van unidas? El neón anda solo: es un átomo.', { a: 1 }],
            ['Dos: Cl₂ une dos átomos. Es una sola molécula, no dos.', { b: 1 }],
            ['Tres: el número grande cuenta moléculas. 5 Cl₂ son cinco.', { c: 1 }],
            ['Cuatro: ¿qué está dentro de qué? Los átomos son las piezas de las moléculas.', { d: 1 }],
            ['Nunca al revés: la pared se hace de ladrillos, no el ladrillo de paredes.', { r: 'la pieza pequeña es el átomo' }],
          ], 'Una molécula está hecha de átomos unidos; el número grande dice cuántas moléculas hay.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En 2 NH₃ hay una sola molécula'], ['En 6 N₂ hay seis moléculas'], ['En CO hay dos moléculas'], ['Una molécula de HCl tiene dos átomos']], pista: 'Separa el número grande, el pequeño y las dos letras de un mismo símbolo.' }, '2 NH₃ son dos moléculas y CO es una sola; las otras dos son ciertas.')]],
        'Más difícil: lo que se acaba primero': [['Paso a paso: contar en dos pasos',
          xpMira('dibujo', 'A veces piden **todos** los átomos de muchas moléculas. Se resuelve en **dos pasos**.', { dib: propano, v: { n: 0, r: '', s: '' }, alto: 210 }, [
            ['El gas de las pipetas de cocina trae propano, C₃H₈.', {}],
            ['Queremos todos los átomos que hay en 4 moléculas.', { n: 4 }],
            ['Paso 1, una sola molécula: 3 de carbono y 8 de hidrógeno.', { r: 'una: 3 de C y 8 de H' }],
            ['Sumados: 3 más 8 son 11 átomos en cada molécula.', { r: 'una: 3 + 8 = 11' }],
            ['Paso 2: son 4 moléculas, así que 4 por 11 son 44 átomos.', { s: 'cuatro: 4 × 11 = 44' }],
            ['Comprueba por clases: 12 de carbono y 32 de hidrógeno suman 44.', { r: 'C: 12 y H: 32', s: '12 + 32 = 44' }],
          ], 'Primero los átomos de una molécula; después multiplica por el número de moléculas.'),
          xpHaz('casillas', 'Hay **3 moléculas de C₂H₆**.', { filas: [{ tex: 'átomos en una molécula', r: '8' }, { tex: 'átomos en las tres', r: '24' }], fichas: ['8', '24', '11', '6', '18'], pista: 'Suma los dos numeritos y repite ese resultado tres veces.' }, '$2 + 6 = 8$ y $3 \\times 8 = 24$.')],
        ['Errores al contar átomos',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes al leer fórmulas.', { dib: malBien([['6 NH₃: H = 6 + 3', 'H = 6 × 3 = 18'], ['N₂O: dos oxígenos', 'dos nitrógenos'], ['CO₂: cero carbonos', 'un carbono'], ['Co: dos átomos', 'Co: un átomo']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: sumar el número grande en vez de multiplicar por él.', { f1: 1 }],
            ['Son 6 moléculas con 3 hidrógenos cada una: 18 hidrógenos.', {}],
            ['Error 2: pasarle el numerito a la letra equivocada.', { f2: 1 }],
            ['Error 3: contar cero cuando un símbolo no tiene numerito. Vale 1.', { f3: 1 }],
            ['Error 4: confundir Co, un átomo de cobalto, con CO, que une C y O.', { f4: 1 }],
          ], 'Multiplica por el número grande, mira de quién es el numerito y cuenta 1 si no hay.'),
          xpHaz('hoja', 'Toca las **dos** cuentas correctas.', { modo: 'toca', meta: [1, 3], paras: [['4 NO₂ tienen 4 + 2 = 6 oxígenos'], ['4 NO₂ tienen 4 × 2 = 8 oxígenos'], ['Una molécula de SO₃ tiene 3 azufres'], ['4 NO₂ tienen 4 nitrógenos']], pista: 'Cada molécula repite sus átomos: revisa qué número acompaña a cada letra.' }, '$4 \\times 2 = 8$ oxígenos y $4 \\times 1 = 4$ nitrógenos.')]],
      },
      practica: {
        'Paso a paso: símbolos y nombres': ['nombra-atomos'],
        'Paso a paso: armar una molécula': ['arma-molecula'],
        'Paso a paso: contar todos los átomos': ['lee-formula'],
        'Paso a paso: multiplicar los átomos': ['cuenta-atomos'],
        'Paso a paso: juzgar una frase': ['toca-moleculas'],
        'Paso a paso: contar en dos pasos': ['completa-solucion'],
        'Errores al contar átomos': ['caza-error'],
      },
      cierre: 'Los átomos forman moléculas. El numerito cuenta átomos de un símbolo y el número grande, moléculas: se multiplican.',
    });
  }

  // ====================================================================================== 2 · elemento, compuesto y mezcla
  {
    // Dos frascos, dos sustancias: hierro y cloro.
    const sustancias = (v, K) => {
      let h = frasco(K, 24, 34, 130, 110) + frasco(K, 186, 34, 130, 110);
      let fe = '';
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) fe += at(K, 41 + i * 24, 84 + j * 24, 'Fe', 12);
      h += K.f(v.a, fe + K.t(89, 166, 'hierro', ''));
      h += K.f(v.b, dos(K, 220, 62, 'Cl', 'Cl') + dos(K, 280, 78, 'Cl', 'Cl') + dos(K, 228, 114, 'Cl', 'Cl') + dos(K, 282, 124, 'Cl', 'Cl') + K.t(251, 166, 'cloro', ''));
      h += K.f(v.c, K.t(89, 184, 'gris y sólido', 's tm') + K.t(251, 184, 'gas verdoso', 's tm'));
      return h + K.t(170, 210, v.r || '', 's ta');
    };
    // Dos revisiones para saber si un frasco guarda un solo elemento.
    const revisar = (v, K) => {
      const m = R(v.m);
      let h = frasco(K, 90, 26, 160, 112);
      if (m < 2) h += dos(K, 130, 52, 'H', 'H') + dos(K, 206, 62, 'H', 'H') + dos(K, 142, 110, 'H', 'H') + (m === 0 ? at(K, 214, 108, 'Ne', 15) + at(K, 166, 80, 'Ne', 15) : dos(K, 214, 108, 'H', 'H'));
      else h += amoniaco(K, 130, 52) + amoniaco(K, 206, 58) + amoniaco(K, 170, 100);
      return h + K.t(170, 164, v.u || '', 's ta') + K.t(170, 188, v.w || '', 's to');
    };
    // Elemento o no, solo con la fórmula.
    const formulas = (v, K) => {
      let h = K.t(170, 20, 'cuenta las mayúsculas distintas', 's tm');
      [['Cl₂', '1 símbolo', 'elemento', 'fo'], ['CH₄', '2 símbolos', 'no lo es', 'ff'], ['Fe', '1 símbolo', 'elemento', 'fo']].forEach(([f, n, r, cls], i) => {
        const x = 12 + i * 110;
        h += K.r(x, 32, 96, 92, 'fc d', 10) + K.f(v.k - i, K.r(x, 32, 96, 92, cls, 10) + K.t(x + 48, 62, f, 'B') + K.t(x + 48, 90, n, 's') + K.t(x + 48, 114, r, ''));
      });
      return h + K.t(170, 148, v.r || '', 's tg');
    };
    // Hierro y azufre: revueltos o unidos.
    const polvos = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.l(50, 156, 290, 156, 'lm');
      const sitios = [[70, 144], [108, 138], [146, 146], [184, 136], [222, 145], [260, 139]];
      if (v.u < 0.5) {
        sitios.forEach(([x, y], i) => {
          if (i % 2) h += at(K, x, y, 'S', 12);
          else h += at(K, x + (90 + i * 22 - x) * v.i, y + (84 - y) * v.i, 'Fe', 12);
        });
      } else sitios.slice(0, 5).forEach(([x, y]) => { h += dos(K, x + 8, y, 'Fe', 'S', 11); });
      h += K.f(Math.max(v.i, v.g), K.r(74, 42, 156, 22, 'ff', 6) + K.t(152, 58, 'imán', 's'));
      return h + K.t(170, 180, v.s || '', 's to');
    };
    // Árbol de decisión.
    const arbol = (v, K) => {
      let h = K.r(76, 6, 188, 30, 'fa', 8) + K.t(170, 26, '¿varias sustancias?', 's');
      h += K.f(v.a, K.l(110, 36, 68, 68, 'lm') + K.t(66, 52, 'sí', 's to') + K.r(14, 70, 108, 32, 'fg', 8) + K.t(68, 91, 'mezcla', ''));
      h += K.f(v.b, K.t(68, 122, 'vinagre', 's tm'));
      h += K.f(v.c, K.l(224, 36, 240, 68, 'lm') + K.t(256, 52, 'no', 's tf') + K.r(142, 70, 190, 32, 'fa', 8) + K.t(237, 91, '¿varias clases de átomo?', 's'));
      h += K.f(v.d, K.l(204, 102, 186, 132, 'lm') + K.t(176, 120, 'no', 's tf') + K.r(138, 134, 90, 32, 'fg', 8) + K.t(183, 155, 'elemento', 's') + K.t(183, 186, 'cobre', 's tm'));
      return h + K.f(v.e, K.l(278, 102, 286, 132, 'lm') + K.t(306, 120, 'sí', 's to') + K.r(238, 134, 96, 32, 'fg', 8) + K.t(286, 155, 'compuesto', 's') + K.t(286, 186, 'sal pura', 's tm'));
    };
    // Contar clases de partícula y de átomo en una caja.
    const caja = (v, K) => {
      let h = K.r(14, 8, 312, 124, 'fc', 12);
      [[46, 36], [292, 36], [56, 102], [266, 104]].forEach(([x, y]) => { h += at(K, x, y, 'He', 12); });
      h += dos(K, 120, 40, 'C', 'O', 11) + dos(K, 188, 106, 'C', 'O', 11) + metano(K, 214, 42, 9) + metano(K, 118, 98, 9);
      return h + K.t(170, 154, v.r || '', 's ta') + K.t(170, 178, v.s || '', 's tg');
    };
    // Cuatro formas de separar.
    const separar = (v, K) => {
      let h = '';
      const panel = (x, y, f, rot, dib) => K.r(x, y, 158, 94, 'fc d', 10) + K.f(f, K.r(x, y, 158, 94, 'fc', 10) + dib + K.t(x + 79, y + 84, rot, 's'));
      h += panel(8, 8, v.k, 'colar: arroz y agua', K.p([[42, 28], [132, 28], [108, 60], [66, 60]], 'fa') + K.c(72, 36, 5, 'fg') + K.c(90, 40, 5, 'fg') + K.c(108, 35, 5, 'fg') + K.l(76, 62, 76, 70, 'la d') + K.l(98, 62, 98, 70, 'la d'));
      h += panel(174, 8, v.k - 1, 'filtrar: café molido', K.p([[210, 24], [296, 24], [262, 62], [244, 62]], 'fc') + K.c(240, 34, 4, 'fF') + K.c(253, 40, 4, 'fF') + K.c(268, 33, 4, 'fF') + K.l(253, 64, 253, 72, 'lg d'));
      h += panel(8, 110, v.k - 2, 'evaporar: panela', K.r(52, 148, 70, 28, 'fa', 6) + K.r(58, 168, 58, 6, 'fG', 2) + `<path class="xl lm d" d="M68 142 Q 60 132 68 122 M88 142 Q 80 132 88 122 M108 142 Q 100 132 108 122"/>`);
      h += panel(174, 110, v.k - 3, 'imán: clavos y aserrín', K.r(228, 120, 50, 18, 'ff', 5) + K.l(240, 140, 240, 154, 'gr') + K.l(254, 140, 254, 158, 'gr') + K.l(268, 140, 268, 152, 'gr') + K.c(212, 170, 4, 'fg') + K.c(232, 174, 4, 'fg') + K.c(280, 171, 4, 'fg') + K.c(298, 175, 4, 'fg'));
      return h + K.t(170, 224, v.r || '', 's ta');
    };
    // Un filtro: lo disuelto pasa y la arena se queda.
    const filtro = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.p([[104, 38], [236, 38], [184, 110], [156, 110]], 'fc') + K.r(128, 128, 84, 54, 'fa', 6) + K.l(170, 110, 170, 128, 'lm d');
      [[134, 52], [156, 66], [178, 50], [200, 64], [170, 82]].forEach(([x, y], i) => { h += K.c(x + (142 + i * 14 - x) * v.p, y + (150 + (i % 2) * 16 - y) * v.p, 5, 'fF'); });
      h += K.f(v.e, `<path class="xl lm d" d="M138 124 Q 126 114 138 102 M206 124 Q 194 114 206 102"/>` + K.t(272, 122, 'vapor', 's tm'));
      h += K.f(v.a, K.c(152, 60, 7, 'fG') + K.c(188, 76, 7, 'fG') + K.c(170, 96, 7, 'fG') + K.t(280, 66, 'arena', 's tg'));
      return h + K.t(170, 204, v.s || '', 's to');
    };

    xpDetalla('icf-cn-particulas-2', {
      antes: [
        ['Desde cero: partículas y sustancias',
          xpMira('dibujo', 'Una **partícula** es cada pedacito diminuto que forma una cosa: puede ser un **átomo** o una **molécula**.', { dib: sustancias, v: { a: 0, b: 0, c: 0, r: '' }, alto: 218 }, [
            ['Imagina dos frascos y una lupa capaz de ver sus partículas.', {}],
            ['En el hierro, las partículas son átomos de hierro, Fe, muy juntos.', { a: 1 }],
            ['En el gas cloro, las partículas son moléculas Cl₂, de a dos átomos.', { b: 1 }],
            ['Una sustancia es una clase de materia con partículas y propiedades propias.', { r: 'sustancia: una clase de materia' }],
            ['El hierro y el cloro son sustancias distintas: se ven y actúan distinto.', { c: 1 }],
            ['La pregunta de hoy: ¿hay una sola sustancia o varias revueltas?', { r: '¿una sustancia o varias?' }],
          ], 'Cada sustancia tiene su clase de partícula: átomos sueltos o moléculas.'),
          xpHaz('casillas', 'Según la fórmula, ¿cómo son las partículas de cada gas?', { filas: [{ tex: 'gas neón, Ne', r: 'átomos sueltos' }, { tex: 'gas hidrógeno, H₂', r: 'moléculas de 2' }, { tex: 'gas metano, CH₄', r: 'moléculas de 5' }], fichas: ['átomos sueltos', 'moléculas de 2', 'moléculas de 5', 'moléculas de 4'], pista: 'Cuenta todos los átomos que escribe cada fórmula.' }, 'Ne anda suelto, H₂ une 2 átomos y CH₄ une 5: un carbono y cuatro hidrógenos.')],
      ],
      luego: {
        'Elemento': [['Paso a paso: armar un solo elemento',
          xpMira('dibujo', 'Un frasco guarda **un solo elemento** si pasa **dos revisiones**. Vamos a hacerlas.', { dib: revisar, v: { m: 0, u: '', w: '' }, alto: 200 }, [
            ['Este frasco tiene moléculas de hidrógeno, H₂, y átomos de neón, Ne.', {}],
            ['Revisión 1: ¿todas las partículas son iguales? Aquí no: hay dos clases.', { u: '1. ¿todas iguales? no' }],
            ['Sacamos el neón y quedan solo moléculas H₂. Ahora sí son iguales.', { m: 1, u: '1. ¿todas iguales? sí' }],
            ['Revisión 2: ¿cada partícula tiene una sola clase de átomo? H y H: sí.', { w: '2. ¿una clase de átomo? sí' }],
            ['Probemos puro amoniaco, NH₃: las partículas son todas iguales.', { m: 2, u: '1. ¿todas iguales? sí', w: '' }],
            ['Pero cada una une N con H. Es una sustancia, pero no es un elemento.', { w: '2. ¿una clase de átomo? no' }],
          ], 'Un solo elemento: partículas iguales y, dentro de ellas, una sola clase de átomo.'),
          xpHaz('dibujo', 'Deja en el frasco **4** moléculas de un **elemento** y nada más.', { dib: (v, K) => { let h = frasco(K, 58, 18, 268, 118); [['Cl₂', v.a, 42], ['HCl', v.b, 76], ['CH₄', v.c, 114]].forEach(([n, q, y]) => { h += K.t(8, y + 4, n, 's', 'start'); for (let i = 0; i < R(q); i++) { const x = 88 + i * 52; h += y < 50 ? dos(K, x, y - 4, 'Cl', 'Cl', 11) : y < 100 ? dos(K, x, y - 4, 'H', 'Cl', 11) : metano(K, x, y - 4, 9); } }); return h; }, v: { a: 1, b: 2, c: 2 }, metas: { a: 4, b: 0, c: 0 }, alto: 290,
            manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'moléculas Cl₂' }, { k: 'b', min: 0, max: 5, paso: 1, et: 'moléculas HCl' }, { k: 'c', min: 0, max: 5, paso: 1, et: 'moléculas CH₄' }], pista: 'Cuenta las clases de átomo de cada molécula: solo sirve la que tiene una.' }, 'Solo Cl₂ tiene una única clase de átomo: HCl y CH₄ unen dos clases.')],
        ['Paso a paso: leer la fórmula',
          xpMira('dibujo', 'Sin ver las bolitas, la **fórmula** basta para saber si algo es un **elemento**.', { dib: formulas, v: { k: 0, r: '' }, alto: 158 }, [
            ['Cada mayúscula abre un símbolo, o sea una clase de átomo.', {}],
            ['Cl₂ tiene un solo símbolo, Cl: es un elemento, aunque lleve un 2.', { k: 1 }],
            ['CH₄ tiene dos símbolos, C y H: no es un elemento.', { k: 2 }],
            ['Fe es un símbolo de dos letras: una clase de átomo. Elemento.', { k: 3 }],
            ['El numerito dice cuántos átomos hay, no cuántas clases.', { r: 'numerito: cuántos, no qué clases' }],
          ], 'Un solo símbolo: elemento, tenga uno o varios átomos. Dos o más símbolos: no es elemento.'),
          xpHaz('hoja', 'Toca las **dos** sustancias que son **elementos**.', { modo: 'toca', meta: [1, 3], paras: [['Dióxido de azufre: SO₂'], ['Cobre: Cu'], ['Monóxido de carbono: CO'], ['Gas hidrógeno: H₂']], pista: 'Cuenta las mayúsculas de cada fórmula: solo puede haber una.' }, 'Cu y H₂ tienen un símbolo; SO₂ y CO tienen dos.')]],
        'Compuesto': [['Paso a paso: unidos o solo revueltos',
          xpMira('dibujo', 'Los mismos dos materiales pueden estar **revueltos** o **unidos**, y no es lo mismo. Mira hierro y azufre.', { dib: polvos, v: { i: 0, u: 0, g: 0, r: '', s: '' }, alto: 190 }, [
            ['Dos polvos: granitos grises de hierro y granitos amarillos de azufre.', { r: 'hierro (Fe) y azufre (S)' }],
            ['Revueltos son una mezcla: el imán levanta el hierro y deja el azufre.', { i: 1, s: 'el imán los separa' }],
            ['Si se calientan con fuerza, los átomos de hierro y azufre se unen.', { i: 0, u: 1, r: 'se unen: FeS', s: '' }],
            ['Nace el sulfuro de hierro, FeS: un compuesto, una sustancia nueva.', { s: 'una sustancia nueva' }],
            ['Ahora el imán no saca el hierro solo: habría que romper la unión.', { g: 1, s: 'el imán ya no los separa' }],
            ['Unidos, forman un compuesto; solo juntos, forman una mezcla.', { s: 'unidos o juntos: no es igual' }],
          ], 'En un compuesto los átomos quedan unidos y la sustancia es otra; en una mezcla cada una sigue igual.'),
          xpHaz('hoja', 'Pon al margen qué es cada muestra.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [0, 2, 1], paras: [['Granos de carbón y gas oxígeno, sin unirse'], ['Un alambre con solo átomos de cobre'], ['Carbono y oxígeno unidos en moléculas CO₂']], pista: 'Pregunta si hay una o varias clases de átomo y, si hay varias, si están unidas.' }, 'Sin unirse: mezcla. Una sola clase de átomo: elemento. Unidos: compuesto.')]],
        'Mezcla': [['Paso a paso: tres cajas para clasificar',
          xpMira('dibujo', 'Toda muestra cabe en una de tres cajas: **elemento**, **compuesto** o **mezcla**. Se decide con dos preguntas.', { dib: arbol, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 198 }, [
            ['Primera pregunta: ¿la muestra tiene varias sustancias?', {}],
            ['Si las tiene, es una mezcla, y ahí termina el trabajo.', { a: 1 }],
            ['El vinagre lleva agua y ácido acético, dos sustancias: mezcla.', { b: 1 }],
            ['Si hay una sola, segunda pregunta: ¿tiene varias clases de átomo?', { c: 1 }],
            ['El cobre solo tiene átomos de cobre: es un elemento.', { d: 1 }],
            ['La sal pura une sodio y cloro, siempre uno por uno: es un compuesto.', { e: 1 }],
          ], 'Primero cuenta sustancias; si es una sola, cuenta sus clases de átomo.'),
          xpHaz('hoja', 'Pon cada muestra en su caja.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [2, 1, 0], paras: [['Aluminio puro: Al'], ['Amoniaco puro: NH₃'], ['Una limonada']], pista: 'Di primero cuántas sustancias lleva cada una.' }, 'El aluminio es elemento, el amoniaco compuesto y la limonada mezcla.')],
        ['Paso a paso: contar clases en una caja',
          xpMira('dibujo', 'En una caja se pueden contar **dos cosas distintas**: clases de **partícula** y clases de **átomo**.', { dib: caja, v: { r: '', s: '' }, alto: 188 }, [
            ['La caja tiene helio, monóxido de carbono, CO, y metano, CH₄.', {}],
            ['Clases de partícula: grupos distintos. He, CO y CH₄ son 3.', { r: 'partículas: He, CO y CH₄, son 3' }],
            ['No importa cuántas haya de cada una: cuatro helios son una sola clase.', { r: 'repetidas cuentan una vez' }],
            ['Clases de átomo: símbolos distintos dentro de todas. He, C, O y H.', { s: 'átomos: He, C, O y H' }],
            ['El C está en dos clases de molécula, pero se cuenta una sola vez: son 4.', { s: 'clases de átomo: 4' }],
            ['Como hay varias sustancias juntas, esta caja es una mezcla.', { r: '3 de partícula y 4 de átomo' }],
          ], 'Clases de partícula: formas distintas. Clases de átomo: símbolos distintos. Nada se cuenta dos veces.'),
          xpHaz('casillas', 'Otra caja tiene **5 H₂**, **3 N₂** y **2 NH₃**.', { filas: [{ tex: 'clases de partícula', r: '3' }, { tex: 'clases de átomo', r: '2' }], fichas: ['3', '2', '10', '5', '4'], pista: 'Para lo primero, mira las fórmulas distintas; para lo segundo, las letras distintas.' }, 'Hay tres fórmulas distintas, pero solo dos símbolos: H y N.')],
        ['Paso a paso: separar sin romper',
          xpMira('dibujo', '**Separar** una mezcla es dejar cada sustancia aparte **sin romper** sus partículas. Hay varias herramientas.', { dib: separar, v: { k: 0, r: '' }, alto: 232 }, [
            ['Cada método aprovecha una diferencia entre las sustancias.', {}],
            ['Colar: el colador deja pasar el agua y retiene el arroz, que es grande.', { k: 1 }],
            ['Filtrar: un papel de huecos muy finos retiene el café molido.', { k: 2 }],
            ['Evaporar: el agua se vuelve vapor y la panela disuelta se queda.', { k: 3 }],
            ['Imán: atrae los clavitos de hierro y deja quieto el aserrín.', { k: 4 }],
            ['Para elegir, mira si difieren en tamaño, si algo se disolvió o si es de hierro.', { r: 'busca la diferencia' }],
          ], 'Tamaños distintos: colar o filtrar. Algo disuelto: evaporar. Hierro: imán.'),
          xpHaz('hoja', 'Pon el método más sencillo para cada mezcla.', { modo: 'margen', rotulos: ['colar', 'evaporar', 'imán'], meta: [1, 2, 0], paras: [['Azúcar disuelta en agua: quieres el azúcar'], ['Puntillas de hierro entre bolitas de plástico'], ['Lentejas remojando en agua']], pista: 'Pregunta si algo está disuelto, si es de hierro o si los pedazos son grandes.' }, 'El azúcar sale al evaporar, el hierro con imán y las lentejas colando.')]],
        'Más difícil: parecen iguales': [['Paso a paso: lo disuelto pasa el filtro',
          xpMira('dibujo', '**Disolver** es repartir una sustancia en partículas tan pequeñas que **ya no se ven**. ¿Un filtro la detiene?', { dib: filtro, v: { p: 0, e: 0, a: 0, r: '', s: '' }, alto: 212 }, [
            ['Echamos en agua un polvo de color para hacer un refresco.', { r: 'polvo de color en agua' }],
            ['Se disuelve: sus partículas se reparten entre las del agua.', { r: 'ya no se ven granitos' }],
            ['No nace una sustancia nueva: el agua sigue siendo agua.', { s: 'siguen siendo las mismas' }],
            ['Si la pasas por papel de filtro, el color atraviesa junto con el agua.', { p: 1, r: 'el color pasa el filtro', s: '' }],
            ['Para recuperar el polvo hay que dejar ir el agua, calentando hasta evaporar.', { e: 1, s: 'se va el agua, queda el color' }],
            ['La arena, en cambio, no se disuelve: esa sí se queda en el papel.', { a: 1, e: 0, s: 'la arena no pasa' }],
          ], 'Lo disuelto sigue en la mezcla y cruza el filtro; evaporando el agua vuelve a aparecer.'),
          xpHaz('hoja', 'Toca las **dos** cosas que un papel de filtro **sí** detiene en el agua.', { modo: 'toca', meta: [0, 2], paras: [['La tierra que enturbia el agua'], ['El azúcar ya disuelta'], ['El aserrín que cayó en el agua'], ['La sal ya disuelta']], pista: 'El papel solo detiene pedazos que no se han disuelto.' }, 'La tierra y el aserrín son pedazos; el azúcar y la sal disueltas pasan.')],
        ['Errores al clasificar',
          xpMira('dibujo', 'Antes del examen, **tres errores** muy comunes al clasificar sustancias.', { dib: malBien([['O₃: es compuesto', 'O₃: es elemento'], ['parejo: es puro', 'mirar partículas'], ['CH₄: C y H revueltos', 'C y H unidos']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: creer que el ozono es compuesto porque tiene tres átomos.', { f1: 1 }],
            ['Se cuentan clases, no átomos: solo hay oxígeno. Es un elemento.', {}],
            ['Error 2: creer que lo transparente y parejo es una sola sustancia.', { f2: 1 }],
            ['Error 3: llamar «revueltos» a átomos que van unidos en una molécula.', { f3: 1 }],
            ['Unidos dentro de una partícula es una cosa; partículas vecinas, otra.', {}],
          ], 'Cuenta clases de átomo, no átomos, y distingue lo unido de lo que solo está al lado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['El gas HCl puro es una mezcla de hidrógeno y cloro'], ['El fósforo blanco, P₄, es un elemento'], ['El agua de panela es un compuesto'], ['El aire es una mezcla de gases']], pista: 'En cada frase pregunta: ¿cuántas sustancias hay y cuántas clases de átomo?' }, 'P₄ tiene una sola clase de átomo y el aire varias sustancias; el HCl es un compuesto.')]],
      },
      practica: {
        'Paso a paso: armar un solo elemento': ['llena-frasco'],
        'Paso a paso: leer la fórmula': ['toca-elementos'],
        'Paso a paso: tres cajas para clasificar': ['que-sustancia'],
        'Paso a paso: contar clases en una caja': ['cuenta-clases'],
        'Paso a paso: separar sin romper': ['separa-mezcla'],
        'Paso a paso: lo disuelto pasa el filtro': ['completa-solucion'],
        'Errores al clasificar': ['caza-error'],
      },
      cierre: 'Una clase de átomo: elemento. Átomos distintos unidos: compuesto. Varias sustancias juntas sin unirse: mezcla.',
    });
  }

  // ======================================================================== 3 · calor y temperatura en las partículas
  {
    // Un termómetro grande y una bola que se mueve.
    const termo = (v, K) => {
      const Y = t => 158 - t * 1.26;
      let h = K.r(60, 22, 20, 146, 'fc', 10) + K.r(65, Y(v.t), 10, 170 - Y(v.t), 'fF', 4) + K.c(70, 176, 17, 'fF');
      h += K.f(v.m, K.l(80, Y(0), 92, Y(0), 'lm') + K.t(96, Y(0) + 4, '0 °C: el hielo se derrite', 's', 'start') + K.l(80, Y(100), 92, Y(100), 'lm') + K.t(96, Y(100) + 4, '100 °C: hierve junto al mar', 's', 'start'));
      h += K.f(v.p, K.l(80, Y(37), 92, Y(37), 'lg') + K.t(96, Y(37) + 4, '37 °C: tu cuerpo', 's tg', 'start'));
      if (v.e > 0.5) { h += K.c(296, 86, 14, 'fa'); for (let i = 0; i < R(v.e) * 2; i++) h += K.l(272 - i * 12, 76 + (i % 2) * 18, 262 - i * 12, 76 + (i % 2) * 18, 'la'); }
      return h + K.t(204, 202, v.r || '', 's ta');
    };
    // Un vaso con partículas que se agitan según su temperatura.
    const vaso = (K, x, y, w, alto, t, sem) => K.r(x - w / 2, y, w, alto, 'fa', 8) +
      VV.particulas(x - w / 2 + 4, y + 6, w - 8, alto - 12, 9, { t: Math.max(0.35, 2.6 - t * 0.027), a: 4 + t * 0.22, r: 4, semilla: sem, tono: 'fA' });
    const tres = (v, K) => {
      let h = K.t(170, 20, v.f || '', 'ta');
      h += vaso(K, 62, 40, 84, 90, 10, 1) + K.t(62, 152, '10 °C', '') + vaso(K, 278, 40, 84, 90, 80, 3) + K.t(278, 152, '80 °C', '');
      h += v.s > 0.5 ? vaso(K, 170, 40, 84, 90, R(v.m), 2) + K.t(170, 152, `${R(v.m)} °C`, 'tg') : K.r(128, 40, 84, 90, 'fc d', 8) + K.t(170, 92, '?', 'B tg');
      return h + K.t(170, 174, v.u || '', 's to');
    };
    // Tres bebidas para ordenar.
    const bebidas = (v, K) => {
      let h = '';
      [[60, 'leche', 8, 1], [170, 'chocolate', 68, 2], [280, 'avena', 35, 3]].forEach(([x, n, t, s]) => {
        const g = n === 'leche' ? v.g : 0;
        h += v.k > 0.5 ? vaso(K, x, 38 - g * 18, 76 + g * 14, 66 + g * 18, t, s) : K.r(x - 38, 38, 76, 66, 'fc d', 8);
        h += K.t(x, 124, n, 's') + K.f(v.k, K.t(x, 142, `${t} °C`, 'ta'));
      });
      ['1. chocolate: se agita más', '2. avena: queda en medio', '3. leche: se agita menos'].forEach((s, i) => { h += K.f(v.o - i, K.t(170, 164 + i * 20, s, 's tg')); });
      return h + K.t(170, 14, v.r || '', 's to');
    };
    // Calor entre dos cuerpos.
    const hacia = (v, K) => {
      const s = R(v.s);
      const [a, ta, b, tb] = s ? ['bolsa tibia', '45 °C', 'espalda', '33 °C'] : ['bolsa de hielo', '0 °C', 'rodilla', '32 °C'];
      let h = K.r(14, 40, 110, 80, s ? 'ff' : 'fa', 14) + K.r(216, 40, 110, 80, s ? 'fa' : 'ff', 26);
      h += K.t(69, 26, a, 's') + K.t(271, 26, b, 's') + K.f(v.a, K.t(69, 86, ta, 'b') + K.t(271, 86, tb, 'b'));
      if (v.d > 0.5) h += s ? VV.flecha(132, 80, 208, 80, 'lf gr', { fluye: true }) : VV.flecha(208, 80, 132, 80, 'lf gr', { fluye: true });
      return h + K.f(v.d, K.t(170, 66, 'calor', 's tf')) + K.t(170, 152, v.r || '', 's ta') + K.t(170, 174, v.u || '', 's to');
    };
    // Dos vasos iguales que se juntan: la mitad del camino.
    const mitad = (v, K) => {
      const X = t => 40 + (t - 12) / 36 * 260;
      let h = vaso(K, 76, 14, 76, 54, 12, 4) + vaso(K, 264, 14, 76, 54, 48, 5) + K.t(76, 86, '12 °C', 'ta') + K.t(264, 86, '48 °C', 'tf');
      h += K.l(40, 120, 300, 120, 'lm') + [12, 48].map(t => K.l(X(t), 113, X(t), 127, 'lm') + K.t(X(t), 142, t, 's tm')).join('');
      const m = 30 + v.g * 8;
      h += K.f(v.s, K.c(X(m), 120, 8, 'fG') + K.t(X(m), 108, v.h > 0.5 && v.g < 0.5 ? `${R(m)} °C` : '?', 'tg'));
      h += K.f(v.q, K.ar(X(12), 154, X(29), 154, 'la') + K.ar(X(48), 154, X(31), 154, 'lf') + K.t(104, 170, 'sube 18', 's ta') + K.t(236, 170, 'baja 18', 's tf'));
      return h + K.t(170, 192, v.r || '', 's to');
    };
    // Una casa tibia en una noche fría.
    const casa = (v, K) => {
      let h = K.p([[20, 70], [100, 18], [180, 70]], 'fz') + K.r(30, 70, 140, 90, 'ff', 4) + K.c(306, 34, 15, 'fG') + K.c(298, 28, 13, 'fop');
      h += VV.particulas(36, 100, 128, 54, 10, { t: 0.8 + v.c * 1.6, a: 18 - v.c * 10, r: 4, semilla: 6, tono: 'fF' });
      h += K.t(100, 92, 'adentro: 20 °C', 's') + K.t(266, 74, 'afuera: 8 °C', 's ta');
      h += K.f(v.a, VV.flecha(174, 112, 252, 112, 'lf gr', { fluye: true }) + K.t(214, 100, 'calor', 's tf'));
      h += K.f(v.e, K.r(212, 128, 44, 34, 'fa', 6) + K.r(268, 128, 44, 34, 'fa', 6) + K.t(234, 150, '15°', 's') + K.t(290, 150, '15°', 's'));
      return h + K.t(170, 184, v.r || '', 's to');
    };
    // Un huevo caliente en una taza de agua.
    const huevo = (v, K) => {
      const caliente = v.h > v.a + 2;
      let h = K.r(100, 56, 140, 112, 'fa', 14) + `<ellipse class="xf ${caliente ? 'ff' : 'fg'}" cx="170" cy="118" rx="27" ry="35"/>`;
      h += K.t(58, 24, 'huevo', 's tm') + K.t(58, 44, `${R(v.h)} °C`, 'b tf') + K.t(282, 24, 'agua', 's tm') + K.t(282, 44, `${R(v.a)} °C`, 'b ta');
      h += K.f(v.k, VV.flecha(198, 108, 234, 90, 'lf gr', { fluye: true }) + VV.flecha(142, 108, 106, 90, 'lf gr', { fluye: true }));
      return h + K.t(170, 192, v.r || '', 's to');
    };

    xpDetalla('icf-cn-particulas-3', {
      antes: [
        ['Desde cero: grados y energía',
          xpMira('dibujo', 'Dos palabras para empezar: los **grados**, con los que se escribe qué tan caliente está algo, y la **energía**.', { dib: termo, v: { t: 20, m: 0, p: 0, e: 0, r: '' }, alto: 212 }, [
            ['Un termómetro sirve para medir qué tan caliente está algo.', {}],
            ['El número se da en grados Celsius, que se escriben °C.', { r: '°C: grados Celsius' }],
            ['El hielo se derrite a 0 °C y, junto al mar, el agua hierve a 100 °C.', { m: 1, t: 100, r: '' }],
            ['Por dentro, tu cuerpo está cerca de 37 °C.', { p: 1, t: 37 }],
            ['Energía es lo que permite producir cambios. Lo que se mueve la tiene.', { e: 1, r: 'lo que se mueve tiene energía' }],
            ['Entre más rápido se mueve algo, más energía de movimiento tiene.', { e: 3, r: 'más rápido, más energía' }],
          ], 'La temperatura se escribe en grados Celsius y todo lo que se mueve tiene energía.'),
          xpHaz('dibujo', 'Un amanecer en la montaña está a **14 °C**. Pon el termómetro en esa temperatura.', { dib: (v, K) => { const Y = t => 138 - t * 2.9; let h = K.r(150, 14, 20, 138, 'fc', 10) + K.r(155, Y(v.t), 10, 150 - Y(v.t), 'fF', 4) + K.c(160, 156, 16, 'fF'); [0, 10, 20, 30, 40].forEach(t => { h += K.l(170, Y(t), 180, Y(t), 'lm') + K.t(186, Y(t) + 4, t, 's tm', 'start'); }); return h + K.t(250, 90, `${R(v.t)} °C`, 'B ta'); }, v: { t: 30 }, metas: { t: 14 }, alto: 240,
            manijas: [{ k: 't', min: 0, max: 40, paso: 2, et: 'temperatura (°C)' }], pista: 'Busca las marcas de 10 y de 20 y sube de 2 en 2 desde el 10.' }, '14 °C está entre las marcas de 10 y de 20.')],
      ],
      luego: {
        'Desde cero: partículas inquietas': [['Paso a paso: entre dos temperaturas',
          xpMira('dibujo', 'A veces se pide una temperatura que dé una agitación **intermedia**: entre la de otros dos vasos.', { dib: tres, v: { s: 0, m: 45, f: '', u: '' }, alto: 184 }, [
            ['Hay dos vasos de agua: uno a 10 °C y otro a 80 °C.', {}],
            ['A más temperatura, las partículas se agitan más rápido.', { f: 'más grados, más agitación' }],
            ['Queremos un vaso del medio: más agitado que uno y menos que el otro.', { s: 1, f: 'el del medio' }],
            ['Con 5 °C no sirve: sería el menos agitado de los tres.', { m: 5, u: '5 °C: queda por debajo' }],
            ['Con 90 °C tampoco: se agitaría más que el de la derecha.', { m: 90, u: '90 °C: queda por encima' }],
            ['Sirve cualquier valor entre 10 y 80, como 45. Hay muchas respuestas.', { m: 45, u: 'entre 10 y 80: sí sirve' }],
          ], 'Una agitación intermedia necesita una temperatura intermedia: por encima de la menor y por debajo de la mayor.'),
          xpHaz('dibujo', 'El vaso del medio debe agitarse más que a **40 °C** y menos que a **50 °C**.', { dib: (v, K) => vaso(K, 62, 20, 84, 90, 40, 1) + K.t(62, 132, '40 °C', '') + vaso(K, 170, 20, 84, 90, R(v.m), 2) + K.t(170, 132, `${R(v.m)} °C`, 'tg') + vaso(K, 278, 20, 84, 90, 50, 3) + K.t(278, 132, '50 °C', ''), v: { m: 30 }, cumple: v => v.m > 40 && v.m < 50, sol: { m: 45 }, alto: 220,
            manijas: [{ k: 'm', min: 30, max: 60, paso: 1, et: 'temperatura del vaso del medio' }], pista: 'La del medio debe quedar por encima de una y por debajo de la otra.' }, 'Cualquier valor mayor que 40 y menor que 50 sirve.')]],
        'Desde cero: qué marca el termómetro': [['Paso a paso: ordenar por agitación',
          xpMira('dibujo', 'Para **ordenar** muestras según cuánto se agitan sus partículas, basta ordenar sus **temperaturas**.', { dib: bebidas, v: { k: 0, o: 0, g: 0, r: '' }, alto: 216 }, [
            ['Tres bebidas sobre la mesa: leche, chocolate y avena.', {}],
            ['La leche está a 8 °C, el chocolate a 68 y la avena a 35.', { k: 1 }],
            ['Primero el número más grande: en el chocolate se agitan más.', { o: 1 }],
            ['Después el que sigue, 35: la avena queda en el medio.', { o: 2 }],
            ['El número más pequeño es 8: en la leche se agitan menos.', { o: 3 }],
            ['Aunque haya más leche, su agitación no sube: manda la temperatura.', { g: 1, r: 'más cantidad, igual temperatura' }],
          ], 'Mayor temperatura, mayor agitación, sin importar cuánta cantidad haya.'),
          xpHaz('hoja', 'Pon al margen cómo se agitan sus partículas, comparando las tres.', { modo: 'margen', rotulos: ['las que más', 'las del medio', 'las que menos'], meta: [1, 2, 0], paras: [['El aire de la sala: 24 °C'], ['Agua muy fría, casi helada: 1 °C'], ['El aceite de una sartén: 150 °C']], pista: 'Ordena primero los tres números de mayor a menor.' }, '150 °C es la mayor, 24 °C la del medio y 1 °C la menor.')]],
        'El calor viaja': [['Paso a paso: hacia dónde pasa',
          xpMira('dibujo', 'Para saber **hacia dónde** va el calor, compara las dos temperaturas: sale de la **más alta**.', { dib: hacia, v: { s: 0, a: 0, d: 0, r: '', u: '' }, alto: 184 }, [
            ['Sobre una rodilla golpeada se pone una bolsa de hielo.', {}],
            ['La bolsa está a 0 °C y la piel de la rodilla, cerca de 32 °C.', { a: 1 }],
            ['La rodilla está más caliente: el calor sale de ella y entra al hielo.', { d: 1, r: 'de la rodilla al hielo' }],
            ['Sientes frío porque tu piel está entregando energía.', { u: 'sentir frío: tu piel entrega calor' }],
            ['Otro caso: una bolsa de agua a 45 °C sobre la espalda a 33 °C.', { s: 1, d: 0, r: '', u: '' }],
            ['Ahora la bolsa está más caliente: el calor entra a la espalda.', { d: 1, r: 'de la bolsa a la espalda', u: 'sentir tibio: tu piel recibe calor' }],
          ], 'El calor pasa de lo que tiene más temperatura a lo que tiene menos.'),
          xpHaz('dibujo', 'Tus pies, a **31 °C**, pisan una baldosa a **17 °C**. Arrastra el sentido del calor.', { dib: (v, K) => K.r(14, 30, 110, 74, 'ff', 22) + K.t(69, 62, 'pies', '') + K.t(69, 88, '31 °C', 'b') + K.r(216, 30, 110, 74, 'fa', 6) + K.t(271, 62, 'baldosa', '') + K.t(271, 88, '17 °C', 'b') + (R(v.d) > 0 ? K.ar(134, 68, 206, 68, 'lf gr') : R(v.d) < 0 ? K.ar(206, 68, 134, 68, 'lf gr') : K.t(170, 74, '?', 'B tg')) + K.t(170, 128, R(v.d) > 0 ? 'de los pies a la baldosa' : R(v.d) < 0 ? 'de la baldosa a los pies' : 'sin paso de calor', 's ta'), v: { d: 0 }, metas: { d: 1 }, alto: 200,
            manijas: [{ k: 'd', min: -1, max: 1, paso: 1, et: 'sentido de la flecha', rot: v => (v.d > 0 ? '→' : v.d < 0 ? '←' : '0') }], pista: 'Compara las dos temperaturas: el calor sale de la más alta.' }, 'Los pies están más calientes: el calor sale de ellos hacia la baldosa.')]],
        'Hasta empatar': [['Paso a paso: la mitad del camino',
          xpMira('dibujo', 'Si juntas **cantidades iguales** de agua y no escapa calor, quedan justo en la **mitad** de las dos temperaturas.', { dib: mitad, v: { s: 0, h: 0, q: 0, g: 0, r: '' }, alto: 200 }, [
            ['Dos vasos iguales de agua, a 12 y 48 °C, se vierten en una jarra.', {}],
            ['Como hay la misma cantidad de cada uno, el final queda en la mitad.', { s: 1 }],
            ['Para hallarla, primero se suman: 12 más 48 son 60.', { r: '12 + 48 = 60' }],
            ['Después se reparte entre 2: 60 entre 2 son 30 °C.', { h: 1, r: '60 ÷ 2 = 30 °C' }],
            ['Comprueba: el frío sube 18 grados y el caliente baja 18.', { q: 1 }],
            ['Con más agua del vaso caliente, el final quedaría más cerca de 48.', { g: 1, q: 0, r: 'cantidades distintas: no es la mitad' }],
          ], 'Con cantidades iguales de agua: suma las dos temperaturas y divide entre 2.'),
          xpHaz('casillas', 'Mezclas dos vasos iguales de agua, a **16 °C** y **58 °C**, sin que escape calor.', { filas: [{ tex: 'las dos sumadas', r: '74' }, { tex: 'temperatura final', r: '37 °C' }], fichas: ['74', '37 °C', '42', '21 °C', '58 °C'], pista: 'Primero junta las dos temperaturas y después saca la mitad.' }, '$16 + 58 = 74$ y $74 \\div 2 = 37$ °C.')]],
        'Temperatura no es calor': [['Paso a paso: el frío no viaja',
          xpMira('dibujo', 'Decimos «cierra, que se entra el frío». En ciencias pasa otra cosa: lo que se mueve es el **calor**.', { dib: casa, v: { a: 0, c: 0, e: 0, r: '' }, alto: 192 }, [
            ['En una noche fría, la casa está a 20 °C y afuera hay 8.', {}],
            ['No existe una cosa llamada frío que camine. Frío es poca temperatura.', { r: 'frío: poca temperatura' }],
            ['Lo que ocurre es que sale calor de la casa hacia afuera.', { a: 1, r: 'sale calor' }],
            ['Si nada la calienta, sus partículas pierden energía y se agitan menos.', { c: 1, r: 'adentro se agitan menos' }],
            ['Dos bloques a igual temperatura, 15 y 15, no se pasan calor.', { e: 1, r: 'iguales: no pasa calor' }],
            ['Por sí solo, el calor nunca pasa de lo frío a lo caliente.', { r: 'solo de caliente a frío' }],
          ], 'No viaja el frío: viaja el calor, desde lo caliente, y solo si hay diferencia de temperatura.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['El frío del metal se sube por tu mano'], ['Tu mano le entrega calor a una baranda fría'], ['Entre dos bloques a 30 °C no pasa calor'], ['Un hielo le pasa calor a tu mano']], pista: 'Mira qué viaja, desde cuál sale y si hay diferencia de temperatura.' }, 'Sale calor de lo caliente, y con temperaturas iguales no pasa.')]],
        'Más difícil: igual temperatura, distinta energía': [['Paso a paso: contar el encuentro',
          xpMira('dibujo', 'Contar un paso de calor es responder tres cosas: **de dónde a dónde**, **qué le pasa** a cada uno y **hasta cuándo**.', { dib: huevo, v: { h: 85, a: 18, k: 0, r: '' }, alto: 202 }, [
            ['Un huevo recién cocido, a 85 °C, se mete en una taza de agua a 18.', {}],
            ['De dónde a dónde: del huevo, más caliente, hacia el agua.', { k: 1, r: 'del huevo al agua' }],
            ['Qué le pasa a cada uno: el huevo baja de temperatura y el agua sube.', { h: 58, a: 28, r: 'uno baja, el otro sube' }],
            ['Hasta cuándo: hasta que los dos marquen la misma temperatura.', { h: 36, a: 36, r: 'hasta quedar iguales' }],
            ['Ahí deja de pasar calor del uno al otro.', { k: 0, r: 'iguales: se detiene' }],
            ['No son cantidades iguales de lo mismo: el final no tiene que ser la mitad.', { r: '36 no es la mitad de camino' }],
          ], 'El calor va de lo caliente a lo frío, uno baja, el otro sube y se detiene cuando se igualan.'),
          xpHaz('casillas', 'Metes en un río a **16 °C** una botella de jugo a **28 °C** y la dejas un buen rato.', { filas: [{ tex: 'quién entrega calor', r: 'el jugo' }, { tex: 'su temperatura', r: 'baja' }, { tex: 'queda cerca de', r: '16 °C' }], fichas: ['el jugo', 'el río', 'baja', 'sube', '16 °C', '22 °C'], pista: 'Compara las temperaturas y piensa cuál de los dos es muchísimo más grande.' }, 'El jugo entrega calor y baja; el río es tan grande que casi no cambia: quedan cerca de 16 °C.')],
        ['Errores al hablar del calor',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes sobre calor y temperatura.', { dib: malBien([['el frío se mete', 'el calor sale'], ['manda el más grande', 'manda la temperatura'], ['calor = grados', 'calor: lo que pasa'], ['siempre la mitad', 'solo si son iguales']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: decir que el frío se mete en las cosas calientes.', { f1: 1 }],
            ['Error 2: creer que lo grande siempre le da calor a lo pequeño.', { f2: 1 }],
            ['Una chispa muy caliente le entrega calor a un balde tibio, no al revés.', {}],
            ['Error 3: confundir los grados de algo con la energía que pasa.', { f3: 1 }],
            ['Error 4: sacar la mitad cuando las cantidades de agua no son iguales.', { f4: 1 }],
          ], 'El calor sale de lo de mayor temperatura; no es lo mismo que los grados ni viaja ningún frío.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Una vela le entrega calor al aire de la sala'], ['La nevera le manda frío a la comida'], ['Una piscina a 24 °C le pasa calor a una taza a 70 °C'], ['Una taza a 70 °C le pasa calor a una piscina a 24 °C']], pista: 'En cada frase mira quién tiene más temperatura y qué es lo que viaja.' }, 'El calor sale de la vela y de la taza, que son las más calientes.')]],
      },
      practica: {
        'Paso a paso: entre dos temperaturas': ['agita-particulas'],
        'Paso a paso: ordenar por agitación': ['ordena-agitacion'],
        'Paso a paso: hacia dónde pasa': ['flecha-calor'],
        'Paso a paso: la mitad del camino': ['temperatura-final'],
        'Paso a paso: el frío no viaja': ['toca-calor'],
        'Paso a paso: contar el encuentro': ['completa-solucion'],
        'Errores al hablar del calor': ['caza-error'],
      },
      cierre: 'A más temperatura, más agitación. El calor va de lo caliente a lo frío hasta igualar; con vasos iguales, quedan en la mitad.',
    });
  }
}
;
//#archivo js/explora-det-icf-en-avisos.js
// Lecciones muy detalladas del mundo «icf-en-avisos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés (solo lo del mundo «Primeros Pasos»): la explicación va en español, cada palabra en inglés está a la
// vista cuando se nombra, los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea, quietos) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista, ...(quietos ? { quietos } : {}) }, idea);

  // ====================================================================================================== 1 · Signs and notices
  xpDetalla('icf-en-avisos-1', {
    antes: [
      ['Desde cero: cómo se lee un letrero',
        mira('Empecemos desde cero. Casi todo letrero tiene un **título** grande y, debajo, el **mensaje**. Mira cómo se llaman en inglés.', [['sign', 'notice'], ['title', 'message'], 'CAR PARK', 'Visitors only'], [
          ['«Sign» es letrero o señal y «notice», aviso. Suenan «sáin» y «nóutis».', [0, 1]],
          ['«Title» es el título: la línea grande que va arriba.', [2]],
          ['«Message» es el mensaje: lo que el aviso quiere decirte.', [3]],
          ['«Car park» es parqueadero. Es el título: dice de qué lugar se habla.', [4], { 2: 'título' }],
          ['«Only» quiere decir solamente: aquí solo parquean los visitantes.', [5], { 3: 'mensaje' }],
          ['Primero se lee el título y después el mensaje, sin afán.', [4, 5]],
        ], 'El título dice el lugar o el asunto; el mensaje, lo que hay que hacer o saber.'),
        mira('Los avisos usan **muy pocas palabras**: se saltan las pequeñas, como en un mensaje corto de celular.', ['STAFF ONLY', 'This door is for staff only.', 'OUT OF ORDER', 'The machine does not work.'], [
          ['«Staff», que suena «staf», es el personal: quienes trabajan en ese lugar.', [0]],
          ['«Staff only» quiere decir solo personal. Es la versión corta.', [0]],
          ['La frase completa dice: esta puerta es solo para el personal.', [1]],
          ['«Out of order» quiere decir dañado: no está funcionando.', [2]],
          ['«The machine does not work» lo explica: la máquina no sirve.', [3]],
          ['«Members» son los socios y «kitchen», la cocina.', []],
          ['Un aviso corto se entiende mejor si lo completas en tu cabeza.', [0, 2]],
        ], 'Los avisos cortos se entienden completándolos en la cabeza.'),
        margen('Pon al margen lo que quiere decir cada aviso.', ['está dañado', 'solo para socios', 'solo para quien trabaja ahí'], [1, 2, 0],
          ['MEMBERS ONLY', 'KITCHEN: STAFF ONLY', 'PHONE OUT OF ORDER'], 'Busca primero la palabra que dice quién puede o cómo está la cosa.',
          '«Members» son los socios, «staff» quienes trabajan ahí y «out of order», dañado.')],
      ['Desde cero: los lugares con avisos',
        mira('Cada aviso vive en un **lugar**. Aprende cómo se llaman en inglés los lugares que más salen.', [['library', 'museum', 'park'], ['bus station', 'airport', 'planes'], ['hospital', 'restaurant', 'classroom'], ['gym', 'office', 'theatre', 'swimming pool']], [
          ['«Library» es biblioteca y «museum», museo. Este suena «miusíam».', [0, 1]],
          ['«Park» es parque: un lugar al aire libre.', [2]],
          ['«Bus station» es la terminal de buses.', [3]],
          ['«Airport» es el aeropuerto, de donde salen los «planes», los aviones.', [4, 5]],
          ['«Hospital» es hospital, «restaurant», restaurante, y «classroom», salón de clase.', [6, 7, 8]],
          ['«Gym», que suena «yim», es gimnasio, y «office», oficina.', [9, 10]],
          ['«Theatre», que suena «zíater», es teatro, y «swimming pool», piscina: allí se nada, «swim».', [11, 12]],
        ], 'Muchos lugares se parecen al español, como hospital o restaurant; otros hay que aprenderlos.'),
        margen('Pon al margen en qué lugar pasa cada cosa.', ['airport', 'museum', 'classroom'], [1, 2, 0],
          ['Aquí se miran cuadros antiguos.', 'Aquí la profesora explica la lección.', 'Aquí aterrizan los aviones.'],
          'Piensa dónde pondrías cada escena y busca su nombre en inglés.', 'Cuadros: museum. Lección: classroom. Aviones: airport.')],
    ],
    luego: {
      '¿Dónde está el aviso?': [
        ['Paso a paso: la palabra que delata el lugar',
          mira('Cuando el aviso no dice dónde está, busca la **palabra delatora**: la que solo cabe en un lugar.', ['Do not feed the monkeys.', 'zoo', 'Collect your medicine here.', 'Fasten your life jacket.', 'boat'], [
            ['«Do not feed the monkeys» quiere decir: no les des comida a los micos.', [0]],
            ['La palabra delatora es «monkeys», micos: eso pasa en un «zoo», un zoológico.', [0, 1], { 0: 'zoo' }],
            ['«Collect» es recoger y «medicine», remedios: eso pasa en una droguería.', [2], { 2: 'droguería' }],
            ['«Fasten your life jacket»: abróchate el chaleco salvavidas.', [3]],
            ['Un chaleco salvavidas se usa en un «boat», un bote.', [3, 4], { 3: 'boat' }],
            ['«Jacket» sola es chaqueta: hay que leer las dos palabras juntas.', [3]],
          ], 'Busca la palabra que solo cabe en un lugar: monkeys, zoo; medicine, droguería; life jacket, bote.'),
          mira('Estas palabras de **personas y cosas** también delatan lugares. Aprende cada una antes de usarla.', [['patient', 'doctor'], ['waiter', 'menu'], ['board', 'lesson'], ['shower', 'get in the water'], ['turn off', 'near'], ['clean', 'after'], ['nurse', 'soup', 'lifeguard']], [
            ['«Patient», que suena «péishent», es paciente: la persona que atiende el «doctor».', [0, 1]],
            ['«Waiter» es mesero y «menu», la carta con los platos.', [2, 3]],
            ['«Board» es el tablero y «lesson», la clase o lección.', [4, 5]],
            ['«Shower» es ducharse y «get in the water», meterse al agua.', [6, 7]],
            ['«Turn off» es apagar y «near», cerca de.', [8, 9]],
            ['«Clean» es limpiar y «after», después de.', [10, 11]],
            ['«Nurse» es enfermera, «soup», sopa, y «lifeguard», salvavidas: cuida a quien nada.', [12, 13, 14]],
          ], 'patient paciente, waiter mesero, board tablero, shower ducharse, turn off apagar, clean limpiar.'),
          margen('Pon al margen dónde verías cada aviso.', ['in a restaurant', 'in a swimming pool', 'in a hospital'], [2, 0, 1],
            ['The nurse will call your name.', 'Soup of the day: chicken.', 'Swim only when the lifeguard is here.'],
            'En cada línea hay una persona o una cosa que solo cabe en un sitio.', 'Nurse: hospital. Soup: restaurante. Lifeguard: piscina.')],
        ['Paso a paso: una pregunta, un aviso',
          mira('Te hacen una pregunta y tienes varios avisos. Primero entiende la **pregunta**; luego busca el título que sirva.', [['Where', 'When', 'What'], ['go in', 'ride a bike', 'leave'], ['ZOO', 'SWIMMING POOL', 'THEATRE'], 'When does the show start?'], [
            ['«Where» pregunta dónde, «When» cuándo y «What» qué.', [0, 1, 2]],
            ['«Go in» es entrar y «ride a bike», montar en bicicleta.', [3, 4]],
            ['«Leave» es irse o salir: así se dice que un bus sale.', [5]],
            ['Lee la pregunta de abajo: «show» es función. Preguntan cuándo empieza.', [9]],
            ['En un «zoo» o en una «swimming pool» no suele haber funciones: fuera.', [6, 7], undefined, [6, 7]],
            ['Una función se ve en el «theatre»: en ese aviso buscarías la respuesta.', [8], { 2: 'aquí se busca' }],
          ], 'Entiende qué preguntan (where, when, what), halla su palabra clave y escoge el título que sirva.'),
          margen('Solo ves los títulos. Pon cada pregunta junto al aviso donde la buscarías.', ['Can I swim at night?', 'Where are the monkeys?', 'When does the plane leave?'], [1, 2, 0],
            ['ZOO', 'AIRPORT', 'SWIMMING POOL'], 'En cada pregunta hay una palabra que solo cabe en uno de los tres títulos.',
            '«Monkeys»: zoo. «Plane»: airport. «Swim»: swimming pool.')],
      ],
      '¿Ordena o informa?': [
        ['Paso a paso: rule o information',
          mira('Un aviso puede traer una **rule**, una regla que debes cumplir, o solo **information**, un dato.', [['rule', 'information'], 'Wear your helmet.', 'The office is on the second floor.', 'Lifts are closed today.'], [
            ['«Rule», que suena «rul», es regla: algo que te piden cumplir.', [0]],
            ['«Information» es información: un dato que solo te cuentan.', [1]],
            ['«Wear your helmet» empieza con un verbo: ponte el casco. Es regla.', [2], { 1: 'rule' }],
            ['«The office is on the second floor» dice que la oficina está en el segundo piso.', [3], { 2: 'information' }],
            ['«Lifts are closed today»: hoy los ascensores están cerrados. Solo informa.', [4], { 3: 'information' }],
          ], 'Rule: te pide hacer o no hacer algo. Information: te cuenta un dato, como un lugar o una hora.'),
          mira('Cada grupo tiene sus **señales**: unas palabras mandan y otras solo cuentan.', [['must', 'No + -ing', 'Please'], 'No talking in the lab.', ['opens', 'is closed', 'is cancelled'], 'The match is cancelled.'], [
            ['«Must» obliga, «No» con un verbo en «-ing» prohíbe y «Please» pide.', [0, 1, 2]],
            ['«No talking in the lab»: no hablar en el laboratorio. Es regla.', [3], { 1: 'rule' }],
            ['«Opens» es abre e «is closed», está cerrado: cuentan cómo está algo.', [4, 5]],
            ['«Is cancelled» quiere decir se canceló: ya no se va a hacer.', [6]],
            ['«The match is cancelled»: se canceló el partido. Solo informa.', [7], { 3: 'information' }],
            ['Pregúntate siempre: ¿me piden hacer algo o me cuentan algo?', [0, 4]],
          ], 'must, no + -ing y please mandan o piden; opens, is closed e is cancelled solo informan.'),
          toca('Toca las **reglas**: las que te piden hacer o no hacer algo.', [0, 2], ['Please close the door.', 'The shop is closed on Mondays.', 'No eating in the lab.', 'The first train leaves at five.'],
            'Mira cómo empieza cada una y si te pide algo a ti.', '«Please close» y «No eating» piden; las otras dos solo dan datos.')],
        ['Paso a paso: biblioteca y parque',
          mira('Los avisos largos usan palabras de **plazos**: cuándo se devuelve algo y qué pasa si te demoras.', [['borrow', 'return'], ['late', 'on time'], 'by Monday', 'If you are late, you pay a fine.', ['need', 'more', 'date']], [
            ['«Borrow» es pedir prestado y «return», devolver lo prestado.', [0, 1]],
            ['«Late» es tarde o con retraso; «on time», a tiempo.', [2, 3]],
            ['«By Monday» quiere decir a más tardar el lunes: antes también vale.', [4]],
            ['«If you are late, you pay a fine»: si te atrasas, pagas una multa.', [5]],
            ['«If» es si, la condición, y «fine», en esta frase, es multa.', [5], { 3: 'if: si' }],
            ['«Need» es necesitar, «more», más, y «date», la fecha.', [6, 7, 8]],
          ], 'borrow pedir prestado, return devolver, late tarde, by a más tardar, if si, need necesitar.'),
          mira('En un **parque** salen estas palabras sobre bicicletas, caminos y mascotas.', [['cycling', 'ride a bike'], ['grass', 'path'], ['on a lead', 'stay'], 'at all times', 'from May to July'], [
            ['«Cycling» es montar en bicicleta: dice lo mismo que «ride a bike».', [0, 1]],
            ['«Grass» es el pasto y «path», que suena «paz», el sendero.', [2, 3]],
            ['«Lead», que suena «lid», es correa: «on a lead» es con correa.', [4]],
            ['«Stay» es quedarse: así se pide no salirse de un sitio.', [5]],
            ['«At all times» quiere decir en todo momento, sin excepción.', [6]],
            ['«From May to July» es desde mayo hasta julio.', [7]],
          ], 'cycling montar en bici, grass pasto, path sendero, on a lead con correa, stay quedarse.'),
          margen('Lee estos avisos nuevos y pon qué quiere decir cada uno.', ['Devuelve la llave a más tardar a las seis.', 'No te salgas del sendero.', 'Las mascotas van con correa.'], [1, 0, 2],
            ['Please stay on the path.', 'Return the key by six.', 'Pets must be on a lead.'], '«Pets» son mascotas y «key», llave: busca de qué habla cada aviso.',
            '«Stay on the path», «return by six» y «on a lead»: tres reglas distintas.')],
        ['Paso a paso: museo, piso mojado y objetos',
          mira('Más palabras de avisos: las de un **museo** y las de un **piso mojado**.', [['free entry', 'enter', 'show your card'], ['ticket office', 'book a visit'], ['group', 'more than six people'], ['DANGER', 'wet floor'], ['stairs', 'until', 'dry'], ['the old ticket', 'more expensive']], [
            ['«Free entry» es entrada gratis, «enter», entrar, y «show your card», muestra tu carné.', [0, 1, 2]],
            ['«Ticket office» es la taquilla y «book a visit», reservar una visita.', [3, 4]],
            ['«Group» es grupo y «more than six people», más de seis personas.', [5, 6]],
            ['«Danger» es peligro y «wet floor», piso mojado.', [7, 8]],
            ['«Stairs» son las escaleras, «until», hasta que, y «dry», seco.', [9, 10, 11]],
            ['«The old ticket» es el tiquete anterior y «more expensive», más caro.', [12, 13]],
          ], 'free entry gratis, show mostrar, book reservar, danger peligro, until hasta que, dry seco.'),
          mira('La oficina de **objetos perdidos** tiene sus propias palabras.', ['LOST AND FOUND', ['lose', 'find'], ['describe', 'collect'], ['get it back', 'nobody'], 'give to charity', ['after one week', 'for ever']], [
            ['«Lost and found» es objetos perdidos: lo que se perdió y se halló.', [0]],
            ['«Lose», que suena «luz», es perder, y «find», encontrar.', [1, 2]],
            ['«Describe» es decir cómo es algo y «collect», recogerlo.', [3, 4]],
            ['«Get it back» es recuperarlo y «nobody», nadie.', [5, 6]],
            ['«Give to charity» es donarlo a quien lo necesita.', [7]],
            ['«After one week» es después de una semana y «for ever», para siempre.', [8, 9]],
          ], 'lose perder, find encontrar, collect recoger, nobody nadie, give to charity donar, for ever siempre.'),
          toca('Perdiste un paraguas. Toca el aviso que dice que **no** lo guardan para siempre.', [0], ['After two weeks, we give things to charity.', 'You can collect your things at the office.', 'Please describe your umbrella.'],
            'Busca el que habla de un plazo y de lo que pasa después.', 'Pasadas dos semanas se dona: no se guarda para siempre.')],
      ],
      'Decirlo con otras palabras': [
        ['Paso a paso: cambiar una palabra',
          mira('Dos palabras distintas pueden decir **lo mismo**. Se llaman sinónimos.', [['start', 'begin'], ['big', 'large'], ['talk', 'speak'], ['finish', 'end']], [
            ['«Start» y «begin» quieren decir lo mismo: empezar.', [0, 1]],
            ['«Big» y «large» son grande.', [2, 3]],
            ['«Talk» y «speak» son hablar.', [4, 5]],
            ['«Finish» y «end» son terminar.', [6, 7]],
            ['Para probar un sinónimo, ponlo en la oración y vuelve a leerla.', [0, 1]],
          ], 'Sinónimos: start y begin, big y large, talk y speak, finish y end.'),
          mira('Hay verbos de **dos palabras**: la palabrita de atrás cambia el sentido del verbo.', [['give', 'give back'], 'pick up', 'shut', ['turn on', 'pay for'], 'Please pick up your litter.'], [
            ['«Give» es dar y «give back», dar de vuelta: entregar lo que es de otro.', [0, 1]],
            ['«Pick up» es recoger algo, como lo que está en el piso.', [2]],
            ['«Shut», que suena «shat», es cerrar una puerta o una tienda.', [3]],
            ['«Turn on» es encender y «pay for», pagar algo.', [4, 5]],
            ['«Please pick up your litter»: recoge tu basura. «Litter» es basura botada.', [6]],
          ], 'give back entregar de vuelta, pick up recoger, shut cerrar, turn on encender, pay for pagar.'),
          margen('Pon junto a cada oración la palabra que sirve **en lugar** de la que va entre comillas.', ['large', 'begins', 'speak'], [1, 2, 0],
            ['The class «starts» at seven.', 'Do not «talk» loudly.', 'We need a «big» box.'], 'Prueba cada palabra en el sitio de la que está entre comillas.',
            '«Starts» es «begins», «talk» es «speak» y «big» es «large».')],
        ['Paso a paso: todas menos una',
          mira('**EXCEPT** quiere decir «excepto». Todas las frases salen en los avisos, **menos una**.', ['EXCEPT', 'A: The lift is broken. Go another way: use the stairs.', 'B: Call this number if you lose your card.', 'Take the stairs because the lift is broken.', 'Phone us about a lost card.', 'Buy a new card online.'], [
            ['«EXCEPT», que suena «iksépt», pide la frase que no está en ningún aviso.', [0]],
            ['«Because» es porque. La frase de las escaleras repite el aviso A.', [3, 1], { 3: 'está en A' }],
            ['«Broken» es dañado y «another way», otro camino: por eso las escaleras.', [1]],
            ['«Phone» como verbo es llamar: dice lo mismo que el aviso B.', [4, 2], { 4: 'está en B' }],
            ['«Buy a new card online» es comprar otra por internet: ningún aviso lo dice.', [5], { 5: 'no está' }],
            ['Gana la frase que no tiene aviso, aunque suene muy lógica.', [5]],
          ], 'EXCEPT: busca el aviso de cada frase; la que ningún aviso dice es la respuesta.'),
          toca('Aviso: «Painting class in room 4. Wear old clothes and bring a towel.» Toca la frase que **no** sale de él.', [2], ['Come in old clothes.', 'Take a towel with you.', 'Pay at the door.', 'Go to room 4.'],
            'Busca cada frase dentro del aviso, una por una.', 'La ropa vieja, la toalla y el salón 4 están; de pagar no se dice nada.')],
        ['Paso a paso: lo dice, se deduce o no está',
          mira('Con avisos vale la idea que ya conoces: algo **está escrito**, **se deduce** o **no aparece**.', ['BANK: Closed on Monday for repairs. Use the cash machine outside.', ['it says so', 'you can deduce it', 'it does not say'], 'The cash machine is outside.', 'You cannot go into the bank on Monday.', 'The bank is very old.', 'This card is good for one visit.'], [
            ['El banco está cerrado por «repairs», arreglos. «Cash machine» es cajero.', [0]],
            ['«It says so» es lo dice. Está escrito: el cajero queda «outside», afuera.', [1, 4], { 2: 'it says so' }],
            ['«You can deduce it»: se deduce. Eso pasa cuando sale de pensar con las pistas.', [2]],
            ['No poder entrar el lunes no está escrito, pero un banco cerrado lo deja ver.', [0, 5], { 3: 'you can deduce it' }],
            ['De la edad del banco nadie habla: «it does not say», no aparece.', [3, 6], { 4: 'it does not say' }],
            ['Ojo: «good for» es sirve para. «Good for one visit»: sirve para una visita.', [7]],
          ], 'it says so: está escrito; you can deduce it: sale de las pistas; it does not say: no hay pista.'),
          margen('Aviso: «Dogs can go into the garden, but not into the café.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['If you come with your dog, you must stay in the garden.', 'The café sells dog food.', 'Dogs cannot go into the café.'],
            'Una repite el aviso casi igual, otra hay que pensarla y de otra no hay pista.',
            'Lo del café está escrito; quedarse en el jardín con el perro se deduce; de la comida no se dice nada.')],
        ['Paso a paso: probar que es falso',
          mira('Si una frase es **falsa**, en los avisos hay una oración que la **desmiente**. Búscala por su palabra clave.', [['Wear safety glasses.', 'Food is not allowed.', 'We close at five.'], 'You can eat in the lab.', 'The lab is open all night.', ['true', 'false']], [
            ['«True» es verdad y «false», falso. «Safety glasses» son gafas de protección.', [5, 6, 0]],
            ['La primera frase dice que puedes comer. La palabra clave es «eat».', [3]],
            ['«Food is not allowed»: no se permite comida. Esa la desmiente.', [1, 3], { 1: 'false' }, [3]],
            ['La segunda dice que abre toda la noche. Busca la hora de cierre.', [4]],
            ['«We close at five»: cerramos a las cinco. Esa la desmiente.', [2, 4], { 2: 'false' }, [4]],
            ['Basta una sola oración: la que dice lo contrario, casi siempre con otras palabras.', [1, 2]],
          ], 'Saca la palabra clave de la frase falsa, búscala y halla la oración que dice lo contrario.'),
          toca('Es falso que «You can use your phone in room 2». Toca la oración que lo demuestra.', [1], ['Room 2 is next to the stairs.', 'No phones in room 2.', 'The toilets are on the left.'],
            'Saca la palabra clave de la frase falsa y búscala.', '«No phones in room 2» prohíbe el celular allí.')],
        ['Errores que quitan puntos',
          mira('Antes de seguir, mira los **errores** más comunes con los avisos. Se tacha lo malo y queda lo bueno.', [['exit = éxito', 'exit = salida'], ['push = halar', 'push = empujar; pull = halar'], ['book = solo libro', 'book = libro y reservar'], ['No running = no hay carreras', 'No running = no corras']], [
            ['«Exit» no es éxito: es la salida.', [1], undefined, [0]],
            ['«Push» no es halar: es empujar. Halar es «pull».', [3], undefined, [2]],
            ['«Book» no siempre es libro: como verbo es reservar.', [5], undefined, [4]],
            ['«No running» no habla de un torneo: te prohíbe correr.', [7], undefined, [6]],
            ['Y no escojas una opción solo porque repite palabras del aviso.', [1, 3, 5, 7]],
          ], 'Exit es salida, push es empujar, book también es reservar y No con -ing prohíbe.'),
          toca('Toca las explicaciones **correctas**.', [1, 3], ['«Entrance» es la salida.', '«Please wait» pide esperar.', '«Free» nunca quiere decir gratis.', '«No touching» prohíbe tocar.'],
            'Revisa una por una: una confunde dos puertas y otra niega de más.', '«Please wait» pide esperar y «No touching» prohíbe tocar.')],
      ],
    },
    practica: {
      'Paso a paso: la palabra que delata el lugar': ['voz-de-la-fuente'],
      'Paso a paso: una pregunta, un aviso': ['donde-mirar'],
      'Paso a paso: biblioteca y parque': ['genero-o-cita'],
      'Paso a paso: cambiar una palabra': ['cambia-palabra'],
      'Paso a paso: todas menos una': ['sella-parrafo'],
      'Paso a paso: lo dice, se deduce o no está': ['dice-deduce'],
      'Paso a paso: probar que es falso': ['descarta-prueba'],
    },
    cierre: 'Títulos, lugares, reglas y datos, sinónimos, plazos y cómo probar si una frase sale del aviso.',
  });

  // ====================================================================================================== 2 · Words and meanings
  xpDetalla('icf-en-avisos-2', {
    antes: [
      ['Desde cero: un texto y sus bordes',
        mira('Empecemos desde cero. Un texto son varias oraciones juntas y alrededor lleva datos: sus **bordes**.', [['title', 'author'], ['source', 'date'], 'Our new library', ['Mrs. Ortiz', 'school website', 'March']], [
          ['«Title» es el título: dice de qué se va a hablar.', [0]],
          ['«Author», que suena «ózor», es quien escribe.', [1]],
          ['«Source» es la fuente, de dónde sale el texto, y «date», la fecha.', [2, 3]],
          ['«Our new library» quiere decir nuestra biblioteca nueva: ese es un título.', [4], { 2: 'title' }],
          ['La autora es «Mrs. Ortiz» y la fuente, el «school website», la página del colegio.', [5, 6], { 3: 'bordes' }],
          ['La fecha es «March», marzo.', [7]],
        ], 'Antes de leer mira title, author, source y date: ya te dicen mucho del texto.'),
        mira('Según la fuente cambia la **clase de texto** y su **para qué**.', [['magazine article', 'poem', 'advertisement'], ['to describe', 'to sell', 'to invite'], ['topic', 'about'], ['a place', 'a person', 'a sport']], [
          ['«Magazine» es revista y «article», artículo: un texto que informa.', [0]],
          ['«Poem» es un poema y «advertisement», un anuncio de publicidad.', [1, 2]],
          ['«To describe» es para describir y «to sell», para vender.', [3, 4]],
          ['«To invite» es para invitar a alguien a algo.', [5]],
          ['«Topic» es el tema y «about» quiere decir sobre: de qué trata.', [6, 7]],
          ['«A place» es un lugar, «a person», una persona, y «a sport», un deporte.', [8, 9, 10]],
        ], 'topic tema, about sobre, article artículo, advertisement anuncio, describe describir, sell vender.'),
        margen('Lee cada caso y pon qué clase de texto es.', ['advertisement', 'poem', 'magazine article'], [0, 2, 1],
          ['Una tienda quiere que compres sus zapatos.', 'Una revista de ciencia explica un tema.', 'Alguien escribe versos sobre la luna.'],
          'Pregúntate quién escribe y qué quiere lograr.', 'Vender: advertisement. Revista: magazine article. Versos: poem.')],
      ['Desde cero: las palabras de un mercado',
        mira('Imagina una **plaza de mercado** un sábado. Así se llama en inglés lo que ves.', [['market', 'square', 'stall'], ['farm', 'farmer', 'mountains'], ['truck', 'basket', 'table'], ['potatoes', 'oranges', 'cheese', 'fresh flowers']], [
          ['«Market» es mercado, «square», plaza, y «stall», un puesto de venta.', [0, 1, 2]],
          ['«Farm» es finca y «farmer», campesino: quien cultiva la tierra.', [3, 4]],
          ['«Mountains», que suena «máuntens», son las montañas.', [5]],
          ['«Truck» es camión, «basket», canasta, y «table», mesa.', [6, 7, 8]],
          ['«Potatoes» son papas, «oranges», naranjas, y «cheese», queso.', [9, 10, 11]],
          ['«Fresh flowers» son flores frescas, recién cortadas.', [12]],
        ], 'market mercado, square plaza, stall puesto, farmer campesino, truck camión, basket canasta.'),
        mira('Y algunas cosas más: lo que se **come**, el **pueblo** y el **clima**.', [['bread', 'corn', 'coffee'], ['vegetables', 'fruit', 'baker'], ['town', 'city', 'town council'], ['road', 'rain'], ['smell', 'voices', 'band']], [
          ['«Bread» es pan, «corn», maíz, y «coffee», café.', [0, 1, 2]],
          ['«Vegetables» son verduras, «fruit», fruta, y «baker», panadero.', [3, 4, 5]],
          ['«Town» es pueblo, «city», ciudad, y «town council», el concejo del pueblo.', [6, 7, 8]],
          ['«Road» es carretera y «rain», lluvia o llover.', [9, 10]],
          ['«Smell» es olor y «voices», voces: lo que se huele y se oye.', [11, 12]],
          ['«Band» es una banda de músicos.', [13]],
        ], 'bread pan, corn maíz, baker panadero, town pueblo, road carretera, rain lluvia, smell olor.'),
        margen('Pon al margen la palabra que va con cada cosa.', ['truck', 'stall', 'road', 'farm'], [3, 2, 0, 1],
          ['Allí vive quien siembra la tierra.', 'Por ella pasan los carros.', 'Lleva muchas cajas pesadas.', 'Es la mesa donde alguien vende.'],
          'Piensa qué es cada cosa en español y busca su nombre.', 'Finca: farm. Carretera: road. Camión: truck. Puesto: stall.')],
      ['Desde cero: comprar, vender y pagar',
        mira('En un mercado se mueve **plata**. Mira cómo se dice comprar, vender y pagar.', [['buy', 'sell', 'pay'], ['customer', 'price'], ['cash', 'coins', 'notes'], ['phone', 'take payments'], ['cheap', 'expensive', 'free']], [
          ['«Buy» es comprar, «sell», vender, y «pay», pagar.', [0, 1, 2]],
          ['«Customer», que suena «cástomer», es cliente, y «price», precio.', [3, 4]],
          ['«Cash» es efectivo: la plata que se puede tocar.', [5]],
          ['«Coins» son las monedas y «notes», aquí, los billetes.', [6, 7]],
          ['«Take payments» es recibir pagos, por ejemplo con un «phone», un celular.', [9, 8]],
          ['«Cheap» es barato, «expensive», caro, y «free», gratis.', [10, 11, 12]],
        ], 'buy comprar, sell vender, pay pagar, customer cliente, cash efectivo, cheap barato.'),
        toca('Toca las oraciones donde alguien **vende**.', [0, 2], ['She sells eggs on Fridays.', 'I buy fruit for my family.', 'He sells cheese in the square.', 'They pay with coins.'],
          'Busca el verbo de cada una y recuerda su sentido.', '«Sells» es vende; «buy» es comprar y «pay», pagar.')],
    ],
    luego: {
      'Desde cero: describir sin decir la palabra': [
        ['Paso a paso: leer los bordes',
          mira('Te tapan el texto y solo ves los **bordes**. Con ellos apuesta de qué trata.', ['Title: Rivers in danger', 'Author: a group of scientists', 'Source: a nature magazine', 'It is about …, to …. It is ….', ['a river problem', 'warn people', 'a magazine article']], [
            ['«Rivers in danger» es ríos en peligro: el título te da el tema.', [0], { 0: 'topic' }],
            ['Escriben unos «scientists», científicos, en una revista de naturaleza.', [1, 2]],
            ['El esquema dice: trata de…, para…, y es… Se llena en orden.', [3]],
            ['«About» pregunta el tema: aquí, un problema de los ríos.', [4]],
            ['«Warn people» es alertar a la gente de un peligro: ese es el para qué.', [5]],
            ['La fuente es una revista: el texto es un artículo, «a magazine article».', [6, 2]],
          ], 'El título da el tema, quien escribe sugiere el para qué y la fuente dice la clase de texto.'),
          margen('Título: «Come to our book fair». Fuente: un afiche del colegio. Pon a qué pregunta responde cada ficha.', ['what topic?', 'what for?', 'what kind of text?'], [2, 0, 1],
            ['an invitation', 'a book fair', 'to invite families'], '«Topic» pregunta el tema; «what for», el para qué; «kind», la clase.',
            'Tema: la feria del libro. Para qué: invitar. Clase: una invitación.')],
      ],
      '¿Persona, lugar o cosa?': [
        ['Paso a paso: los verbos del mercado',
          mira('Los **verbos** cuentan lo que hace la gente. Primero conoce su sentido.', [['arrive', 'grow', 'carry'], ['help', 'use', 'know'], ['bake', 'meet'], ['need', 'have to'], ['get together', 'begin', 'began']], [
            ['«Arrive» es llegar, «grow», cultivar o crecer, y «carry», llevar cargado.', [0, 1, 2]],
            ['«Help» es ayudar, «use», usar, y «know», saber o conocer.', [3, 4, 5]],
            ['«Bake» es hornear y «meet», verse o reunirse con alguien.', [6, 7]],
            ['«Need» es necesitar y «have to», tener que: algo obligatorio.', [8, 9]],
            ['«Get together» es juntarse varias personas.', [10]],
            ['«Begin» es empezar, y su pasado es «began», empezó.', [11, 12]],
          ], 'Cada verbo dice lo que hace alguien en el mercado; se aprenden de a uno.'),
          margen('Pon al margen qué hace cada uno.', ['hornea', 'cultiva', 'llega', 'se juntan'], [1, 3, 2, 0],
            ['The farmers grow potatoes.', 'My cousins get together on Sundays.', 'The truck arrives at five.', 'Mr. Peña bakes cakes.'],
            'El verbo va justo después de quien hace la acción.', '«Grow» cultiva, «get together» se juntan, «arrives» llega y «bakes» hornea.')],
        ['Paso a paso: unir descripción y palabra',
          mira('Una descripción dice **qué clase** de cosa es y para qué sirve. Resuélvela despacio.', ['This person fixes cars.', ['mechanic', 'garage', 'wheel'], ['a person', 'a place', 'a thing'], 'A thing that you ride to school.', ['You carry … in it', 'an open place', 'in the middle']], [
            ['«This person» avisa que buscas una persona, «a person».', [0, 4], { 0: 'persona' }],
            ['«Fixes cars» es arregla carros: eso hace el «mechanic», el mecánico.', [1, 0]],
            ['«Garage» es un lugar y «wheel», una llanta: ninguna es persona.', [2, 3], undefined, [2, 3]],
            ['«A thing that you ride to school» es una cosa que montas: una bicicleta.', [7], { 3: 'bicycle' }],
            ['«You carry … in it» es llevas algo adentro: se busca una cosa.', [8, 6]],
            ['«An open place» es un lugar abierto: se busca un lugar.', [9, 5]],
            ['«In the middle» quiere decir en el centro de algo.', [10]],
          ], 'This person: persona. A place: lugar. You carry … in it: cosa. Luego mira el detalle.'),
          margen('Pon al margen la palabra de cada descripción.', ['truck', 'baker', 'stall', 'city'], [1, 3, 0, 2],
            ['A person who makes bread.', 'A big place with many streets.', 'A thing that takes boxes along the road.', 'A small shop in the market.'],
            'Mira primero si es persona, lugar o cosa, y después el detalle.', 'Pan: baker. Calles: city. Cajas: truck. Puesto del mercado: stall.')],
        ['Paso a paso: la palabra que dice lo mismo',
          mira('Para cambiar una palabra sin cambiar la idea, **léela en su oración** y prueba la nueva.', [['She', 'starts', 'work at seven.'], ['begins', 'finishes'], ['The children', 'enjoy', 'the music.'], ['like', 'sell'], 'He finished in May.'], [
            ['La oración dice que ella empieza a trabajar a las siete. Cambiemos «starts».', [1]],
            ['«Finishes» es termina: voltea la idea, así que se descarta.', [4], undefined, [4]],
            ['«Begins» es empieza: la oración sigue diciendo lo mismo.', [3, 1], { 1: 'begins' }],
            ['«Enjoy» es disfrutar. Entre vender y gustar, sirve «like».', [6, 8], { 3: 'like' }, [9]],
            ['Ojo con el tiempo: «finished» ya pasó y pide un pasado.', [10]],
            ['Para ese sirve «ended», terminó, y no «end».', [10], { 4: 'ended' }],
          ], 'Prueba la palabra en la oración: debe decir lo mismo y en el mismo tiempo.'),
          toca('Piensa en «The class finishes at one.» Toca la oración que dice **lo mismo**.', [1], ['The class begins at one.', 'The class ends at one.', 'The class meets at one.'],
            'Recuerda las parejas de palabras que dicen lo mismo.', '«Ends» quiere decir termina, igual que «finishes».')],
      ],
      'Las pistas del verbo': [
        ['Paso a paso: antes, ahora y después',
          mira('Todo hecho cae en un momento: **before** (antes), **now** (ahora) o **the future** (el futuro).', [['before', 'now', 'the future'], 'Mateo had a small shop.', 'Now he has two shops.', 'He will open a third shop.'], [
            ['«Before» es antes, «now», ahora, y «the future», el futuro.', [0, 1, 2]],
            ['«Had» es tenía o tuvo: es el pasado de tener. Va en antes.', [3], { 1: 'before' }],
            ['«Now he has two shops»: ahora tiene dos. «Has» es tiene.', [4], { 2: 'now' }],
            ['«Will open» es abrirá: «will» anuncia el futuro.', [5], { 3: 'the future' }],
            ['«Third» es tercera: es la tienda que todavía no existe.', [5]],
          ], 'had y -ed: antes. Presente y now: ahora. will + verbo: el futuro.'),
          mira('Hay **palabras de tiempo** que soplan el momento, además del verbo.', [['two years ago', 'last year'], ['now', 'every week', 'usually'], ['tomorrow', 'next year'], 'She worked there two years ago.', 'He usually walks to the farm.', ['everything', 'disappear']], [
            ['«Ago» es hace tiempo y «last year», el año pasado: son de antes.', [0, 1]],
            ['«Now», «every week», cada semana, y «usually» hablan de lo de ahora.', [2, 3, 4]],
            ['«Tomorrow» es mañana y «next year», el año que viene: futuro.', [5, 6]],
            ['«She worked there two years ago»: trabajó allí hace dos años.', [7], { 3: 'before' }],
            ['«He usually walks to the farm» es una costumbre de ahora.', [8], { 4: 'now' }],
            ['«Everything» es todo y «disappear», desaparecer.', [9, 10]],
          ], 'ago y last: antes. now, every y usually: ahora. tomorrow, next y will: futuro.'),
          margen('Pon cada hecho en su momento.', ['now', 'the future', 'before'], [2, 1, 0],
            ['They moved to Neiva ten years ago.', 'The team will play on Sunday.', 'She sells eggs every day.'],
            'Busca en cada oración la palabra de tiempo o el verbo que la delata.', '«Ago»: before. «Will»: the future. «Every day»: now.')],
      ],
      'Palabras que apuntan': [
        ['Paso a paso: seguir la flecha',
          mira('Para saber a qué apunta un pronombre, **devuélvete** y prueba el nombre en su lugar.', ['Next to the truck, a florist sells roses.', ['She', 'wraps', 'them', 'in paper.'], ['he', 'she', 'it', 'they', 'them']], [
            ['La «florist», la florista, vende «roses», rosas, junto al camión.', [0]],
            ['Sigue «She». ¿Quién es? La única mujer nombrada: la florista.', [1, 0], { 0: 'she' }],
            ['Prueba el nombre: la florista envuelve. «Wraps» es envuelve.', [2]],
            ['«Them» son varias cosas: las rosas. Las envuelve en papel.', [3, 4], { 1: 'them: roses' }],
            ['«He» es él, «she», ella, e «it», una cosa o un animal.', [5, 6, 7]],
            ['«They» va antes del verbo y «them», después: ellos y a ellos.', [8, 9]],
          ], 'Pon el nombre donde está el pronombre y relee: debe cuadrar en número y en sentido.'),
          mira('Cuando hay varios nombres, mira cuál **tiene sentido** con el verbo.', ['Sara has a cake and a knife.', 'She cuts it.', 'She cuts the knife.', 'She cuts the cake.'], [
            ['Sara tiene una torta, «cake», y un cuchillo, «knife».', [0]],
            ['«She cuts it»: ella lo corta. ¿Qué es «it»?', [1]],
            ['Prueba el cuchillo: con él se corta, nadie lo corta. No cuadra.', [2], undefined, [2]],
            ['Prueba la torta: Sara corta la torta. Tiene sentido.', [3], { 3: 'it: cake' }],
            ['Gana el nombre que puede recibir la acción del verbo.', [1, 3]],
          ], 'Entre dos nombres posibles, gana el que puede recibir la acción del verbo.'),
          margen('«Sara and Iván found a box. They opened it.» Pon a qué apunta cada palabra.', ['la caja', 'Sara e Iván'], [1, 0], ['They', 'it'],
            'Una apunta a varios y la otra a una sola cosa.', '«They» son Sara e Iván; «it» es la caja.')],
        ['Paso a paso: palabras que unen ideas',
          mira('Algunas palabras **anuncian** lo que viene: un contraste, una razón o algo más.', [['However', 'but'], ['because', 'that is why'], ['not only', 'also'], ['special', 'most important'], ['problem', 'solution', 'help']], [
            ['«However», que suena «jauéver», es sin embargo, parecido a «but», pero.', [0, 1]],
            ['«Because» es porque y «that is why», por eso.', [2, 3]],
            ['«Not only» es no solo: avisa que todavía hay algo más.', [4]],
            ['«Also» es también y «special», especial.', [5, 6]],
            ['«Most important» es lo más importante de todo.', [7]],
            ['«Problem» es problema, «solution», solución, y «help», ayuda.', [8, 9, 10]],
          ], 'however marca contraste, because una razón, that is why una consecuencia y not only algo más.'),
          margen('Pon qué anuncia la palabra de unión de cada oración.', ['una razón', 'un contraste', 'algo más'], [1, 2, 0],
            ['It is cold. However, we swim.', 'She sings and she also dances.', 'He is happy because it is Friday.'],
            'Busca en cada una la palabra que une las dos ideas.', '«However» contrasta, «also» agrega y «because» da la razón.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo tiene un **trabajo**. Dilo con una nota corta al margen.', ['At four, the lights of the fish market are on.', 'Don Héctor is a fisherman. He sells here.', 'On Sundays it is special: children paint here.', 'However, the old roof is broken.', ['shows how the day begins', 'presents a fisherman', 'says why it is special', 'explains a problem', 'tells a joke']], [
            ['«Shows how the day begins»: una hora temprana muestra cómo empieza el día.', [0, 4], { 0: 'begins' }],
            ['«Presents» es presenta: aparece Héctor, un «fisherman» o pescador.', [1, 5], { 1: 'presents' }],
            ['«Says why» es dice por qué: aquí cuenta lo que lo hace especial.', [2, 6], { 2: 'special' }],
            ['«However» abre un problema: el «roof», el techo, está dañado.', [3, 7], { 3: 'problem' }],
            ['«Tells a joke» sería contar un chiste: ningún párrafo lo hace.', [8]],
          ], 'Hora temprana: el comienzo. Nombre y oficio: presenta. However: un problema.'),
          margen('Pon qué hace cada párrafo.', ['explains a problem', 'presents a person', 'shows how the day begins'], [1, 0, 2],
            ['Mrs. Lina sells cheese. She is very friendly.', 'However, there is no water in the square.', 'At five in the morning, the first truck arrives.'],
            'Mira cómo empieza cada párrafo: un nombre, un contraste o una hora.', 'Lina: presenta. «However»: problema. La madrugada: comienzo.')],
        ['Paso a paso: hora, opinión o problema',
          mira('Una oración puede dar **una hora**, **una opinión**, **un problema** o **una solución**.', [['a time', 'an opinion', 'a problem', 'a solution'], 'By noon, the bread is gone.', 'I think it is the best café.', 'The water is dirty.', 'Now the city cleans the river.'], [
            ['«Time» es hora o momento, «opinion», opinión, y «solution», solución.', [0, 1, 3]],
            ['«By noon» es para el mediodía: antes de las doce ya no hay pan.', [4], { 1: 'a time' }],
            ['«I think» es yo creo y «best», el mejor: es una opinión.', [5], { 2: 'an opinion' }],
            ['«Dirty» es sucio: el agua sucia es un «problem».', [6, 2], { 3: 'a problem' }],
            ['«Cleans the river»: limpiar el río arregla algo. Es una solución.', [7], { 4: 'a solution' }],
            ['Las opiniones usan palabras de gusto, como «best».', [5]],
          ], 'Hora: a time. Gusto de alguien: an opinion. Lo que complica: a problem. La ayuda: a solution.'),
          margen('Pon qué da cada oración.', ['a time', 'an opinion', 'a problem', 'a solution'], [3, 1, 0, 2],
            ['The school now gives free lunch to hungry children.', 'Many people think the park is beautiful.', 'The bank opens at ten.', 'The road is broken.'],
            'Pregunta: ¿dice una hora, un gusto, algo malo o una ayuda?', 'El almuerzo gratis ayuda; «think» opina; «at ten» es hora; la vía rota es problema.')],
        ['Errores que quitan puntos',
          mira('Unas palabras **se parecen** al español y engañan. Se tacha lo malo y queda lo bueno.', [['arm = arma', 'arm = brazo'], ['carpet = carpeta', 'carpet = tapete'], ['square = solo cuadrado', 'square = también plaza'], ['sell = comprar', 'sell = vender; buy = comprar'], ['library = librería', 'library = biblioteca']], [
            ['«Arm» no es arma: es brazo.', [1], undefined, [0]],
            ['«Carpet» no es carpeta: es tapete o alfombra.', [3], undefined, [2]],
            ['«Square» es cuadrado, pero en un pueblo también es la plaza.', [5], undefined, [4]],
            ['«Sell» es vender; comprar es «buy». No los cruces.', [7], undefined, [6]],
            ['«Library» no es librería: allí prestan libros, es biblioteca.', [9], undefined, [8]],
          ], 'Ojo: arm brazo, carpet tapete, square plaza, sell vender y library biblioteca.'),
          toca('Toca las explicaciones **correctas**.', [1, 2], ['«Cash» quiere decir cajón.', '«Town» quiere decir pueblo.', 'En el mercado, «notes» son billetes.', '«Cheap» quiere decir caro.'],
            'Dos son trampas: una por parecido y otra por decir lo contrario.', '«Town» es pueblo y «notes», billetes; «cash» es efectivo y «cheap», barato.')],
      ],
    },
    practica: {
      'Paso a paso: leer los bordes': ['antes-de-leer'],
      'Paso a paso: unir descripción y palabra': ['voz-de-la-fuente'],
      'Paso a paso: la palabra que dice lo mismo': ['cambia-palabra'],
      'Paso a paso: antes, ahora y después': ['linea-vida'],
      'Paso a paso: seguir la flecha': ['tira-referente'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
      'Paso a paso: hora, opinión o problema': ['pista-tipo'],
    },
    cierre: 'Bordes, descripciones, sinónimos, tiempos del verbo, pronombres y el trabajo de cada párrafo.',
  });
}
;
//#archivo js/explora-det-icf-en-base.js
// Lecciones muy detalladas del mundo «icf-en-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// no sabe nada de inglés: la explicación va en español, cada palabra en inglés se presenta con su significado (y cómo suena),
// los ejercicios van intercalados (`practica`) y los ejemplos son distintos de los de los ejercicios.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ------------------------------------------------------------------------------------------------ dibujos
  // Bolitas para contar: v.n bolitas y la palabra v.w.
  const bolitas = (v, K) => {
    let h = '';
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(60 + (i % 6) * 44, 34 + Math.floor(i / 6) * 42, 14, 'fa');
    return h + K.t(170, 124, Math.round(v.n), 'b ta') + K.t(170, 150, v.w || '', 'b tg');
  };
  // Un número en barras de diez (v.d) y cuadritos de uno (v.u).
  const bloques = (v, K) => {
    const d = Math.round(v.d), u = Math.round(v.u);
    let h = K.t(86, 18, 'decenas', 's tm') + K.t(214, 18, 'unidades', 's tm');
    for (let i = 0; i < d; i++) {
      const x = 14 + i * 15;
      h += K.r(x, 28, 11, 100, 'fa', 2);
      for (let k = 1; k < 10; k++) h += K.l(x, 28 + k * 10, x + 11, 28 + k * 10, 'lm');
    }
    for (let j = 0; j < u; j++) h += K.r(188 + (j % 3) * 20, 114 - Math.floor(j / 3) * 20, 14, 14, 'fg', 2);
    return h + K.t(298, 86, d * 10 + u, 'b ta') + K.t(170, 154, v.w || '', 'b tg');
  };
  // El reloj: v { h, m, r }.
  const reloj = (v, K) => {
    let h = K.c(170, 80, 68, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 80, 54, 90 - i * 30); h += K.t(x, y + 4, i, 's tm'); }
    h += K.l(170, 80, ...K.at(170, 80, 32, 90 - ((v.h % 12) + v.m / 60) * 30), 'la gr') + K.l(170, 80, ...K.at(170, 80, 52, 90 - v.m * 6), 'lg gr');
    return h + K.c(170, 80, 4, 'fa') + K.t(170, 170, v.r || '', 'b tg');
  };
  // El sol recorre el día: v.p 0 mañana, 1 tarde, 2 final de la tarde, 3 noche.
  const SOL = [[60, 96], [190, 52], [282, 108], [170, 52]];
  const DIA = ['in the morning', 'in the afternoon', 'in the evening', 'at night'];
  const dia = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SOL[a][0], SOL[b][0], f), y = K.lerp(SOL[a][1], SOL[b][1], f), noche = p > 2.5;
    let h = K.l(16, 130, 324, 130, 'lm') + K.c(x, y, 18, noche ? 'fn' : 'fg');
    if (noche) h += K.c(60, 50, 3, 'fa') + K.c(100, 90, 3, 'fa') + K.c(260, 70, 3, 'fa') + K.c(290, 36, 3, 'fa');
    return h + K.t(170, 20, v.r || '', 's ta') + K.t(170, 162, DIA[Math.round(p)], 'b tg');
  };
  // La casa por dentro: v.c es el cuarto encendido.
  const CUARTOS = [['bedroom', 80, 42, 88], ['bathroom', 172, 42, 88], ['living room', 80, 106, 88], ['kitchen', 172, 106, 88], ['garden', 268, 106, 66], ['garage', 6, 106, 68]];
  const casa = (v, K) => {
    const c = Math.round(v.c);
    let h = K.p([[74, 38], [170, 8], [266, 38]], 'fn');
    CUARTOS.forEach(([t, x, y, w], i) => { h += K.r(x, y, w, 58, i === c ? 'fa' : 'fn', 6) + K.t(x + w / 2, y + 34, t, i === c ? 's' : 's tm'); });
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Carro, caja y balón: v.p 0 encima, 1 debajo, 2 al lado, 3 dentro de la caja.
  const SITIO = [[160, 44], [160, 154], [262, 154], [56, 130]];
  const balon = (v, K) => {
    const p = Math.max(0, Math.min(3, v.p)), a = Math.floor(p), b = Math.ceil(p), f = p - a;
    const x = K.lerp(SITIO[a][0], SITIO[b][0], f), y = K.lerp(SITIO[a][1], SITIO[b][1], f);
    let h = K.l(10, 168, 330, 168, 'lm') + K.r(130, 58, 60, 30, 'fa', 8) + K.r(98, 86, 124, 40, 'fa', 10) + K.c(112, 148, 19, 'fn') + K.c(208, 148, 19, 'fn');
    h += K.c(x, y, 13, 'fg') + K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'car', 's tm');
    return h + K.t(170, 18, v.r || '', 'b tg');
  };
  // Letrero en un poste: muestra el texto número v.i de la lista.
  const cartel = lista => (v, K) => K.r(160, 112, 20, 52, 'fn', 2) + K.r(24, 26, 292, 92, 'ff', 12) + K.r(34, 36, 272, 72, 'fc', 8)
    + K.t(170, 78, lista[Math.round(v.i)], 'b') + K.t(170, 188, v.r || '', 'b tg');

  const mDib = (dib, texto, v, momentos, idea, alto = 180) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const hDib = (dib, texto, v, metas, manijas, alto, pista, idea, lee) => xpHaz('dibujo', texto, { dib, v, metas, manijas, alto, pista, ...(lee ? { lee } : {}) }, idea);
  const hora = v => `${Math.round(v.h)}:${String(Math.round(v.m)).padStart(2, '0')}`;
  const AGUJAS = [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }];

  // ====================================================================================================== 1 · I am, you are
  xpDetalla('icf-en-base-1', {
    antes: [
      ['Desde cero: palabras y oraciones',
        mira('Empecemos desde cero. El inglés se escribe con **oraciones**, como el español. Mira un saludo.', ['Hello!', ['I', 'am', 'Diego.']], [
          ['«Hello» quiere decir hola. Suena «jelóu», con una jota muy suave.', [0]],
          ['«I» quiere decir yo y suena «ai». Siempre se escribe con mayúscula.', [1], { 1: 'yo' }],
          ['«Am» es soy. La oración completa dice: yo soy Diego.', [2]],
          ['«Diego» es un nombre propio, y los nombres no se traducen.', [3]],
          ['En español basta decir «soy Diego». En inglés, el «I» no se puede quitar.', [1, 2]],
        ], '«Hello» es hola e «I am» es yo soy. En inglés siempre se dice quién.'),
        mira('Casi toda oración tiene dos piezas: el **sujeto**, de quién se habla, y el **verbo**, que dice qué es o qué pasa.', [['Diego', 'is', 'happy.'], ['Laura', 'is', 'here.']], [
          ['El sujeto dice de quién se habla. En la primera oración es Diego.', [0], { 0: 'sujeto' }],
          ['«Is», que suena «iz», es el verbo: une a Diego con lo que se cuenta.', [1]],
          ['«Happy», que suena «jápi», quiere decir feliz. Diego está feliz.', [2]],
          ['En la segunda, el sujeto es Laura. «Here» quiere decir aquí.', [3, 5], { 1: 'sujeto' }],
          ['Para entender una oración, busca primero el sujeto y después el verbo.', [0, 1, 3, 4]],
        ], 'Sujeto: de quién se habla. Verbo: qué es, cómo está o qué hace. En inglés van en ese orden.'),
        toca('Toca el **sujeto** de cada oración: la palabra que dice de quién se habla.', [0, 3], [['Rosa', 'is', 'here.'], ['Andrés', 'is', 'happy.']],
          'Pregúntate de quién se cuenta algo en cada línea.', 'Rosa y Andrés son los sujetos: de ellos se habla.')],
      ['Desde cero: las personas',
        mira('Para hablar de alguien hace falta su **palabra**. Empecemos por las de la gente.', [['man', 'woman'], ['boy', 'girl'], ['friend', 'teacher', 'student']], [
          ['«Man» es hombre y «woman», mujer. Suenan «man» y «wúman».', [0, 1]],
          ['«Boy» es niño o muchacho y «girl», niña o muchacha: «bói» y «guerl».', [2, 3]],
          ['«Friend», que suena «frend», es amigo o amiga: la palabra no cambia.', [4]],
          ['«Teacher», que suena «tícher», es profesor. «English teacher» es profesor de inglés.', [5]],
          ['«Student» es estudiante. Suena «stiúdent», sin una «e» al comienzo.', [6]],
          ['Para hablar de varios se añade una «s»: «two boys» son dos muchachos.', [2], { 1: '+ s: varios' }],
        ], 'man hombre, woman mujer, boy y girl muchacho y muchacha, friend amigo, teacher profesor.'),
        mira('Ahora la **familia** y algunos oficios. Ojo: «parents» no quiere decir parientes.', [['mother', 'father', 'parents'], ['brother', 'sister', 'cousin', 'aunt'], ['driver', 'doctor', 'nurse', 'baker']], [
          ['«Mother» es mamá y «father», papá. Suenan «máder» y «fáder».', [0, 1]],
          ['«Parents» son los papás, o sea, la mamá y el papá juntos.', [2]],
          ['«Brother» es hermano y «sister», hermana. «Brothers», con «s», son hermanos.', [3, 4]],
          ['«Cousin» es primo o prima, y «aunt», que suena «ant», es tía.', [5, 6]],
          ['«Driver» es conductor y «doctor», médico o médica.', [7, 8]],
          ['«Nurse» es enfermero o enfermera, y «baker», panadero o panadera.', [9, 10]],
        ], 'mother, father, parents (los papás), brother, sister, cousin, aunt; driver, doctor, nurse, baker.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['hermana', 'profesor', 'papás'], [2, 0, 1], ['parents', 'sister', 'teacher'],
          'Una habla de dos personas, otra de la familia y otra del colegio.', '«Parents» son los papás, «sister» la hermana y «teacher» el profesor.'),
        toca('Toca las palabras que hablan de **varias** personas.', [1, 3], ['girl', 'brothers', 'man', 'friends'],
          'Mira cómo termina cada palabra.', 'La «s» del final dice que son varios: brothers y friends.')],
    ],
    luego: {
      'Desde cero: quién es quién': [
        ['Paso a paso: de nombre a pronombre',
          mira('Vamos a cambiar un nombre por su pronombre con **dos preguntas**: ¿cuántos son? y ¿quién es?', ['Diego', 'Mrs. Gómez', 'Laura and Rosa', 'Pablo and I'], [
            ['Primera pregunta: ¿es una persona o varias? Diego es una sola.', [0]],
            ['Segunda pregunta: es un muchacho. Un solo hombre es «he», que suena «ji».', [0], { 0: 'he' }],
            ['«Mrs.» quiere decir señora. Una sola mujer es «she», que suena «shi».', [1], { 1: 'she' }],
            ['«And» quiere decir y. Laura y Rosa son dos: les toca «they».', [2], { 2: 'they' }],
            ['«Pablo and I» es Pablo y yo. Si yo estoy en el grupo, es «we».', [3], { 3: 'we' }],
            ['Si hay varios y yo no estoy, siempre es «they», hombres o mujeres.', [2]],
          ], 'Varios: they (we si estoy yo). Uno solo: he si es hombre y she si es mujer.'),
          mira('¿Y las **cosas** y los animales? Una sola es «it»; varias son «they».', ['the book', 'the books', 'my dog', 'Mr. Rojas'], [
            ['«The book» es el libro. «The» sirve para decir el, la, los y las.', [0]],
            ['Es una sola cosa, así que su pronombre es «it».', [0], { 0: 'it' }],
            ['«The books», con «s», son los libros: varias cosas, «they».', [1], { 1: 'they' }],
            ['«My dog» es mi perro: «my» es mi. Un animal suele ser «it».', [2], { 2: 'it' }],
            ['«Mr.» suena «míster» y quiere decir señor.', [3]],
            ['El señor Rojas es un hombre: su pronombre es «he».', [3], { 3: 'he' }],
          ], 'Una cosa o un animal: it. Varias cosas o personas: they. Mr. es señor y Mrs., señora.'),
          margen('Cambia cada nombre por su pronombre.', ['it', 'she', 'they', 'he'], [3, 0, 1, 2], ['Andrés', 'the pencil (lápiz)', 'Rosa', 'my parents'],
            'Cuenta primero; después mira si es hombre, mujer o cosa.', 'Andrés he, el lápiz it, Rosa she y mis papás they.')],
        ['Desde cero: ser o estar',
          mira('En español hay **ser** y **estar**. El inglés usa **un solo verbo** para los dos: «to be».', [['I am', 'Rosa.'], ['I am', 'at home.'], ['I am', 'from Tunja.'], ['I am', 'eleven years old.']], [
            ['«I am Rosa» es: yo soy Rosa. Aquí «am» quiere decir soy.', [0, 1], { 0: 'soy' }],
            ['«At home» es en casa. Entonces «I am at home» es: estoy en casa.', [2, 3], { 1: 'estoy' }],
            ['«From» es de, para decir el origen: soy de Tunja.', [4, 5], { 2: 'soy de' }],
            ['La edad también usa este verbo. «Years old» son años de edad.', [7]],
            ['«I am eleven years old» es: tengo once años. «Eleven» es once.', [6, 7], { 3: 'mi edad' }],
            ['Para la edad no se usa «have», que quiere decir tener.', [6]],
            ['«Be» es solo el nombre del verbo: en la oración cambia de forma.', [0, 2, 4, 6]],
          ], '«To be» es ser o estar, y en inglés también se usa para decir la edad.'),
          mira('Estas frases de **lugar** y de **tiempo** salen en todas partes.', [['at home', 'at school', 'at work'], ['at the park', 'here'], ['today', 'new']], [
            ['«At home» es en casa y «at school», en el colegio.', [0, 1]],
            ['«At work» es en el trabajo. «Work» suena «uerk».', [2]],
            ['«At the park» es en el parque y «here» es aquí.', [3, 4]],
            ['«Today» quiere decir hoy y suena «tudéi».', [5]],
            ['«New», que suena «niu», es nuevo o nueva.', [6]],
            ['«A new friend» es un amigo nuevo: «a» quiere decir un o una.', [6]],
          ], 'at home en casa, at school en el colegio, at work en el trabajo, today hoy, new nuevo.'),
          margen('Pon al margen qué quiere decir cada oración.', ['soy de aquí', 'estoy en el trabajo', 'tengo nueve años'], [2, 0, 1],
            ['I am nine (9) years old.', 'I am from here.', 'I am at work.'], 'Fíjate en «years old», «from» y «at».', '«Years old» es la edad, «from» el origen y «at work» el lugar.')],
      ],
      'To be: soy y estoy': [
        ['Paso a paso: elegir am, is o are',
          mira('Para llenar un hueco: **primero** busca el sujeto, **después** cuéntalo y **al final** elige la forma.', [['I', '___', 'a student.'], ['My book', '___', 'red.'], ['Andrés and Julia', '___', 'at home.']], [
            ['Primera: el sujeto es «I», yo. Con «I» solo puede ir «am».', [0, 1], { 0: 'am' }],
            ['Queda «I am a student»: soy estudiante. Se pone «a» antes de «student».', [0, 1, 2]],
            ['Segunda: el sujeto es «my book», mi libro. Es una sola cosa.', [3]],
            ['Una sola cosa pide «is»: mi libro es rojo. «Red» es rojo.', [4, 5], { 1: 'is' }],
            ['Tercera: Andrés y Julia son dos personas. Entonces va «are».', [6, 7], { 2: 'are' }],
            ['«Are» también va con «you» y «we», aunque «you» sea una persona.', [7]],
          ], 'Sujeto I: am. Una persona o cosa: is. Varios, you y we: are.'),
          mira('El sujeto puede ser **largo**. Mira si en total es uno o son varios.', [['My new teacher', 'is', 'at school.'], ['The new students', 'are', 'here.'], ['My mother and I', 'are', 'ready.']], [
            ['«My new teacher» son tres palabras, pero una sola persona: «is».', [0, 1]],
            ['«The new students» termina en «s»: varios estudiantes, así que «are».', [3, 4]],
            ['«My mother and I» es mi mamá y yo, o sea nosotros: «are».', [6, 7]],
            ['«Ready», que suena «rédi», quiere decir listo o lista.', [8]],
            ['Truco: cambia el sujeto largo por un pronombre.', [0, 3, 6], { 0: 'he / she', 1: 'they', 2: 'we' }],
            ['Con el pronombre puesto, la forma de «to be» sale sola.', [1, 4, 7]],
          ], 'Cambia el sujeto largo por he, she, it, we o they y elige la forma de to be.'),
          margen('Escoge la forma de «to be» que le falta a cada oración.', ['am', 'are', 'is'], [1, 0, 2],
            ['Pablo and Elena ___ at school.', 'I ___ from Ibagué.', 'The park ___ new.'], 'Cuenta el sujeto de cada línea.', 'Dos personas: are. Yo: am. Un parque: is.')],
        ['Paso a paso: cómo es y cómo está',
          mira('Las palabras que **describen** dicen cómo es o cómo está alguien. Van después de «to be».', [['happy', 'sad', 'tired'], ['hungry', 'ready', 'nervous'], ['tall', 'short', 'big']], [
            ['«Happy» es feliz, «sad» es triste y «tired», que suena «táierd», cansado.', [0, 1, 2]],
            ['«Hungry» es con hambre. «I am hungry» quiere decir tengo hambre.', [3]],
            ['«Ready» es listo y «nervous», nervioso.', [4, 5]],
            ['«Tall» es alto, «short» es bajito y «big», grande.', [6, 7, 8]],
            ['No cambian: la misma palabra sirve para hombre, mujer o varios.', [0], { 0: 'sin «s»' }],
            ['«Very» es muy y «a little» es un poco: «very tall», muy alto.', [6]],
          ], 'happy, sad, tired, hungry, ready, nervous, tall, short, big: no cambian en femenino ni en plural.'),
          mira('Estas dicen cómo es una persona **con los demás**. Salen en muchas presentaciones.', [['friendly', 'quiet', 'talkative'], ['together', 'different'], ['good at', 'great at'], ['and', 'but', 'too']], [
            ['«Friendly» es amable. Viene de «friend», que es amigo.', [0]],
            ['«Quiet», que suena «cuáiet», es callado o tranquilo.', [1]],
            ['«Talkative» es lo contrario: conversador, alguien que habla mucho.', [2]],
            ['«Together» es juntos y «different», diferente.', [3, 4]],
            ['«Good at» es bueno en algo y «great at», muy bueno en algo.', [5, 6]],
            ['«And» es y, «but» es pero, y «too» es también.', [7, 8, 9]],
          ], 'friendly es amable, quiet callado, talkative conversador, together juntos y good at bueno en.'),
          margen('Pon al margen qué quiere decir cada oración.', ['Él es callado.', 'Ella es conversadora.', 'Tengo hambre.', 'Estamos cansados.'], [3, 1, 0, 2],
            ['We are tired.', 'She is talkative.', 'He is quiet.', 'I am hungry.'], 'Mira primero el sujeto y luego la palabra que describe.', 'We es nosotros, she ella, he él e I yo.')],
        ['Paso a paso: a quién señala el pronombre',
          mira('En un texto, el pronombre **señala hacia atrás**: a alguien que ya se nombró.', [['Julia is a nurse.', 'She is at work.'], ['Pablo is my cousin.', 'He is tall.'], ['The books are new.', 'They are here.']], [
            ['La primera oración dice que Julia es enfermera. Hay una mujer nombrada.', [0]],
            ['Después dice «She». ¿Quién es? Julia, la mujer de la que se hablaba.', [1], { 0: 'she: Julia' }],
            ['Pablo es mi primo. Luego dice «He»: ese «he» es Pablo.', [2, 3], { 1: 'he: Pablo' }],
            ['Aquí «they» no son personas: son los libros, que son varios.', [4, 5], { 2: 'they: books' }],
            ['Mira si el pronombre pide un hombre, una mujer, una cosa o varios.', [1, 3, 5]],
          ], 'El pronombre reemplaza a alguien nombrado antes: búscalo por número y por hombre o mujer.'),
          mira('Con **varias personas** en el texto, el pronombre te ayuda a descartar.', ['Mr. Rojas is a driver.', 'Marta and Elena are doctors.', 'My sister is at home.', ['He is tired,', 'they are at work', 'and she is happy.']], [
            ['Hay un hombre, dos mujeres juntas y mi hermana: tres grupos.', [0, 1, 2]],
            ['«He» pide un hombre solo. El único es el señor Rojas.', [3, 0], { 0: 'he' }],
            ['«They» pide varios. Solo Marta y Elena van de a dos.', [4, 1], { 1: 'they' }],
            ['«She» pide una sola mujer: mi hermana.', [5, 2], { 2: 'she' }],
            ['Para comprobar, pon el nombre donde está el pronombre y relee.', [3, 4, 5]],
          ], 'He: un hombre. She: una mujer. They: varios. Comprueba poniendo el nombre en su lugar.'),
          margen('«Rosa and Tomás are cousins. Mrs. Gómez is a teacher. Andrés is sad.» ¿Quién es cada pronombre?', ['Andrés', 'Mrs. Gómez', 'Rosa and Tomás'], [2, 0, 1],
            ['they', 'he', 'she'], 'Uno pide varios, otro un hombre y otro una mujer.', 'They son Rosa y Tomás, he es Andrés y she, la señora Gómez.')],
        ['Paso a paso: de quién es',
          mira('Para decir **de quién** es algo, el inglés pone una palabra antes de la cosa.', [['my book', 'your book'], ['his book', 'her book'], ['our book', 'their book']], [
            ['«My book» es mi libro y «your book», tu libro. «My» suena «mai».', [0, 1]],
            ['«His book» es el libro de él: se usa cuando el dueño es hombre.', [2], { 1: 'él / ella' }],
            ['«Her book» es el libro de ella: el dueño es una mujer.', [3]],
            ['«Our book» es nuestro libro. «Our» suena «áuer».', [4]],
            ['«Their book» es el libro de ellos o de ellas. Suena «der».', [5]],
            ['Para escoger «his» o «her» se mira al dueño, no a la cosa.', [2, 3]],
          ], 'my mi, your tu, his de él, her de ella, our nuestro, their de ellos. Manda el dueño.'),
          mira('Dos formas más: un **nombre** seguido de «\'s» y la frase «His name is».', ["Laura's bag", "the doctor's car", 'His name is Tomás.', 'Their father is a baker.'], [
            ['«Laura\'s bag» es la maleta de Laura. «Bag» es maleta o bolso.', [0]],
            ['El apóstrofo con «s» marca al dueño, que en español va al final.', [0]],
            ['«The doctor\'s car» es el carro del médico. «Car» es carro.', [1]],
            ['«Name» es nombre. La frase dice: el nombre de él es Tomás.', [2]],
            ['«Their father» es el papá de ellos: es panadero.', [3]],
          ], 'El nombre con apóstrofo y s marca al dueño; «His name is…» dice cómo se llama él.'),
          margen('¿De quién es? Pon el sentido de cada grupo.', ['la mamá de ellos', 'la amiga de ella', 'nuestro profesor', 'el colegio de él'], [3, 2, 0, 1],
            ['his school', 'our teacher', 'their mother', 'her friend'], 'La primera palabra dice quién es el dueño.', 'His de él, our nuestro, their de ellos y her de ella.')],
      ],
      'Decir que no': [
        ['Paso a paso: en el salón de clase',
          mira('Un texto sobre un colegio nombra estas **cosas**. Apréndelas antes de leer.', [['room', 'desk', 'table', 'window'], ['bag', 'book', 'dog'], ['maths', 'art', 'football']], [
            ['«Room» es salón o cuarto, «desk» es pupitre y «table», mesa.', [0, 1, 2]],
            ['«Window» es ventana y suena «uíndou».', [3]],
            ['«Bag» es maleta, «book» es libro y «dog», perro.', [4, 5, 6]],
            ['«Maths» son las matemáticas y «art», la materia de arte.', [7, 8]],
            ['«Football» es fútbol: casi igual, pero con dos «o».', [9]],
          ], 'room salón, desk pupitre, table mesa, window ventana, bag maleta, maths matemáticas, art arte.'),
          mira('Estas palabras **presentan** gente y dicen **dónde** está.', [['This is', 'my coach.'], ['The girl', 'next to me'], ['Those two', 'girls'], ['under', 'near', 'every']], [
            ['«This is» quiere decir este es o esta es. «Coach» es entrenador.', [0, 1]],
            ['«Next to me» es al lado mío: la muchacha que está junto a mí.', [2, 3]],
            ['«Those two girls» son esas dos muchachas, que están un poco lejos.', [4, 5]],
            ['«Under» es debajo de y «near» es cerca de.', [6, 7]],
            ['«Every» es cada: «every day» quiere decir todos los días.', [8]],
          ], 'This is presenta a alguien; next to al lado, under debajo, near cerca y every cada.'),
          mira('Unas palabras más de las **presentaciones** de colegio.', [['singer', 'team', 'subject'], ['favourite', 'first day', 'school nurse'], ['also', 'who', 'welcome']], [
            ['«Singer» es cantante, «team» es equipo y «subject», materia.', [0, 1, 2]],
            ['«Favourite» es favorito: «my favourite subject», mi materia favorita.', [3, 2]],
            ['«First day» es el primer día; «day» quiere decir día.', [4]],
            ['«School nurse» es la enfermera o el enfermero del colegio.', [5]],
            ['«Also» es también, «who» es quién y «welcome», bienvenido.', [6, 7, 8]],
          ], 'singer cantante, team equipo, subject materia, favourite favorito, who quién, welcome bienvenido.'),
          mira('Y las palabras **pequeñas** que completan casi todas esas oraciones.', [['in', 'of', 'class'], ['good', 'always'], ['blue', 'full of'], ['yes', 'no']], [
            ['«In» es en y «of» es de.', [0, 1]],
            ['«Class» es clase: «in class» quiere decir en clase.', [2, 0]],
            ['«Good» es bueno y «always», siempre.', [3, 4]],
            ['«Blue» es azul y «full of», lleno de.', [5, 6]],
            ['«Yes» es sí. «No» se escribe igual que en español y suena «nóu».', [7, 8]],
          ], 'in es en, of es de, class clase, good bueno, always siempre, blue azul y yes es sí.'),
          margen('Pon al margen qué quiere decir cada grupo de palabras.', ['cerca de la mesa', 'debajo del pupitre', 'esta es mi materia'], [0, 2, 1],
            ['near the table', 'This is my subject.', 'under the desk'], 'Mira la primera palabra de cada grupo.', '«Near» es cerca, «This is» presenta y «under» es debajo.')],
      ],
      'Preguntar y contestar': [
        ['Paso a paso: pregunta y respuesta corta',
          mira('Vamos a volver **pregunta** una afirmación y a contestarla, una cosa a la vez.', [['Diego', 'is', 'tall.'], ['Is', 'Diego', 'tall?'], 'Yes, he is.', "No, he isn't."], [
            ['Empezamos con la afirmación: Diego es alto.', [0, 1, 2]],
            ['Para preguntar, «is» pasa adelante: «Is Diego tall?», ¿Diego es alto?', [3, 4]],
            ['Lo demás se queda igual. En inglés solo va el signo del final.', [5]],
            ['La respuesta corta cambia el nombre por «he»: «Yes, he is».', [6]],
            ['Si no es verdad: «No, he isn\'t», que es «is not» junto.', [7]],
            ['No repitas «Diego» ni «tall»: bastan el pronombre y el verbo.', [6, 7]],
          ], 'Pregunta: verbo, sujeto y lo demás. Respuesta corta: yes o no, el pronombre y el verbo.'),
          mira('Con **varias** personas la pregunta empieza con «Are», y la respuesta también cambia.', ['Are Rosa and Elena sisters?', "No, they aren't.", 'Is Marta a baker?', "No, she isn't."], [
            ['Rosa y Elena son dos, así que la pregunta empieza con «Are».', [0]],
            ['La respuesta cambia los dos nombres por «they».', [1]],
            ['«Aren\'t» es «are not» pegado y suena «arnt».', [1]],
            ['Para una sola mujer: «Is Marta a baker?», ¿Marta es panadera?', [2]],
            ['Su respuesta usa «she»: no, ella no lo es.', [3]],
            ['Cuenta las personas para escoger «Is» o «Are» y el pronombre.', [0, 2]],
          ], 'Una persona: se pregunta con Is y se niega con isn\'t. Varias: con Are y aren\'t.'),
          margen('Todas las respuestas dicen que no. Pon la que va con cada pregunta.', ["No, they aren't.", "No, I'm not.", "No, he isn't."], [2, 1, 0],
            ['Is Tomás sad?', 'Are you a doctor?', 'Are your friends at home?'], 'Mira de quién se pregunta: un hombre, tú o varios.', 'Tomás es he; si te preguntan a ti, respondes con I; tus amigos son they.'),
          toca('Elena está lista y quieres preguntarlo. Toca la pregunta **bien hecha**.', [1], ['Elena is ready?', 'Is Elena ready?', 'Are Elena ready?'],
            'El verbo va primero y debe servir para una sola persona.', 'Elena es una sola: la pregunta empieza con «Is».')],
      ],
      'Más difícil: las formas cortas': [
        ['Paso a paso: encontrar una oración',
          mira('A veces te piden **hallar** la oración que dice algo. Hagámoslo despacio.', ['Look at the photo.', 'This is Mr. Rojas.', 'Is he a doctor?', "No, he isn't.", 'He is a baker.'], [
            ['«Look at the photo» quiere decir mira la foto.', [0]],
            ['«This is Mr. Rojas»: este es el señor Rojas. Presenta a alguien.', [1]],
            ['«Is he a doctor?» solo pregunta si es médico: todavía no responde.', [2]],
            ['«No, he isn\'t» responde que no: esta dice que no es médico.', [3], { 3: 'dice que no' }],
            ['«He is a baker» cuenta que es panadero. No niega nada.', [4]],
            ['Si te piden el «no», busca la oración que niega, no la que pregunta.', [2, 3]],
          ], 'Una respuesta corta se entiende junto con la pregunta de antes: lee las dos.'),
          toca('Subraya la oración que dice que Julia **no** está en casa.', [2], ['Julia is at the park.', 'Is she at home?', "No, she isn't.", 'Her brother is at home.'],
            'Busca una respuesta y mira qué pregunta tiene justo antes.', '«No, she isn\'t» responde a «Is she at home?».')],
        ['Paso a paso: leer una presentación',
          mira('Una presentación suele hablar de **alguien distinto en cada párrafo**. El comienzo dice de quién.', [['Hi! I am Daniela.', 'I am from Montería.'], ['This is my coach.', 'Her name is Elena.'], ['Pablo is my cousin.', 'He is very friendly.'], ['Those two girls are sisters.', 'They are great at football.']], [
            ['«Hi» es otra forma de decir hola. «I am»: habla quien escribe, Daniela.', [0], { 0: 'Daniela' }],
            ['«This is my coach»: ahora presenta a su entrenadora.', [2], { 1: 'entrenadora' }],
            ['«Pablo is my cousin»: este habla de su primo, que es amable.', [4, 5], { 2: 'primo' }],
            ['«Those two girls are sisters»: este párrafo habla de dos hermanas.', [6], { 3: 'hermanas' }],
            ['No hace falta traducir todo: busca el nombre o la palabra de persona.', [0, 2, 4, 6]],
          ], 'Para saber de quién habla un párrafo, mira su comienzo: ahí suele estar la persona.'),
          margen('Pon de quién habla cada párrafo.', ['la mamá', 'el perro', 'dos primos'], [2, 0, 1],
            ['Pablo and Andrés are cousins. They are quiet.', 'This is my mother. She is a baker.', 'My dog is Max. He is very big.'],
            'En cada párrafo busca la palabra de persona o de animal.', '«Cousins» son primos, «mother» es mamá y «dog», perro.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Hay frases que el texto **dice**, otras que **se deducen** y otras que **no aparecen**.', [['Mr. Rojas is a driver.', 'Today he is at home.'], 'He is a driver.', 'He is not at work today.', 'He is tall.'], [
            ['Primero lee el texto: Rojas es conductor y hoy está en casa.', [0, 1], { 0: 'texto' }],
            ['«He is a driver» está escrito casi igual: el texto lo dice.', [2], { 1: 'lo dice' }],
            ['«He is not at work today»: hoy no está trabajando. Eso no está escrito.', [3]],
            ['Pero si hoy está en casa, no está en el trabajo: se deduce.', [1, 3], { 2: 'se deduce' }],
            ['«He is tall», él es alto: nada habla de su estatura. No aparece.', [4], { 3: 'no aparece' }],
            ['Que algo sea posible no basta: tiene que salir del texto.', [4]],
          ], 'Lo dice: está escrito. Se deduce: sale de pensar con las pistas. No aparece: no se habla de eso.'),
          mira('Palabras que sirven para estas frases: **hijos**, **gemelos** y **tiene**.', [['son', 'daughter', 'child'], ['twins', 'married'], ['has', 'not']], [
            ['«Son», que suena «san», es hijo, y «daughter», hija.', [0, 1]],
            ['«Sons» son hijos varones. «Child» es niño o niña.', [0, 2]],
            ['«Twins» son gemelos o mellizos: hermanos que nacen en el mismo parto.', [3]],
            ['«Has» es tiene: «Elena has a dog», Elena tiene un perro.', [5]],
            ['«Not» niega: «not married» quiere decir que no está casado.', [4, 6]],
          ], 'son hijo, daughter hija, child niño, twins gemelos, married casado, has tiene, not niega.'),
          margen('«Julia is my sister. She is five (5) years old.» Pon qué pasa con cada frase.', ['lo dice', 'no aparece', 'se deduce'], [2, 1, 0],
            ['Julia is a child.', 'Julia is quiet.', 'Julia is my sister.'], 'Busca cada idea en el texto; si no está, piensa qué se sabe por la edad.',
            'Con cinco años es una niña; de si es callada no se dice nada; que es mi hermana está escrito.')],
        ['Errores que quitan puntos',
          mira('Antes del examen, mira los **errores** más comunes. Se tacha lo malo y queda lo bueno.', [['I is ready.', 'I am ready.'], ['Is happy.', 'He is happy.'], ['I have nine years.', 'I am nine years old.'], ['They are talls.', 'They are tall.']], [
            ['Con «I» nunca va «is»: se dice «I am ready».', [1], null, [0]],
            ['No quites el sujeto: para decir él es feliz hace falta «He».', [3], null, [2]],
            ['La edad no usa «have», que es tener: usa «to be».', [5], null, [4]],
            ['«Tall» no lleva «s», aunque sean varias personas.', [7], null, [6]],
            ['Revisa siempre tres cosas: sujeto, forma del verbo y palabra que describe.', [1, 3, 5, 7]],
          ], 'I va con am, el sujeto no se quita, la edad va con to be y las descripciones no llevan s.'),
          mira('Tres errores al **negar**, **preguntar** y **contestar**.', [['He not is here.', 'He is not here.'], ['Tomás is sad?', 'Is Tomás sad?'], ["Yes, he's.", 'Yes, he is.']], [
            ['«Not» va después de «is», nunca antes.', [1], null, [0]],
            ['En la pregunta, «Is» va primero: «Is Tomás sad?».', [3], null, [2]],
            ['La respuesta corta con «yes» no se junta: va completa.', [5], null, [4]],
            ['La respuesta con «no» sí se puede juntar: «No, he isn\'t».', [5]],
          ], 'El «not» va después del verbo, la pregunta empieza con él y «Yes, he is» va completo.'),
          toca('Toca las oraciones que están **bien escritas**.', [1, 3], ['We is cousins.', 'She is not ready.', 'I have ten (10) years.', 'Are they at work?'],
            'Revisa el verbo de cada una con su sujeto, y la edad.', 'Con we va are, y la edad se dice con to be, no con have.')],
      ],
    },
    practica: {
      'Paso a paso: de nombre a pronombre': ['genero-o-cita'],
      'Paso a paso: elegir am, is o are': ['llena-hueco'],
      'Paso a paso: a quién señala el pronombre': ['tira-referente'],
      'Paso a paso: pregunta y respuesta corta': ['cambia-tipo'],
      'Paso a paso: encontrar una oración': ['subraya-rasgo'],
      'Paso a paso: leer una presentación': ['mapa-margen'],
      'Paso a paso: lo dice, se deduce o no aparece': ['dice-deduce'],
    },
    cierre: 'Personas y pronombres, am, is y are, descripciones, posesivos, negar, preguntar y leer presentaciones.',
  });

  // ================================================================================================ 2 · Numbers, time and days
  xpDetalla('icf-en-base-2', {
    antes: [
      ['Desde cero: contar del 0 al 12',
        mDib(bolitas, 'Empecemos desde cero: **contar**. Cada número tiene su palabra en inglés.', { n: 0, w: '' }, [
          ['«Zero» quiere decir cero. Suena «zírou», con la «z» zumbada.', { n: 0, w: 'zero' }],
          ['«One, two, three» son uno, dos y tres: «uán», «tu», «zri».', { n: 3, w: 'one, two, three' }],
          ['«Four, five, six» son cuatro, cinco y seis: «for», «fáiv», «siks».', { n: 6, w: 'four, five, six' }],
          ['«Seven, eight, nine» son siete, ocho y nueve: «séven», «éit», «náin».', { n: 9, w: 'seven, eight, nine' }],
          ['«Ten» es diez, «eleven» es once y «twelve», doce.', { n: 12, w: 'ten, eleven, twelve' }],
        ], 'Del 0 al 12 cada número tiene palabra propia: hay que aprenderlas una por una.'),
        hDib(bolitas, 'Mueve el control hasta que haya **eight** bolitas.', { n: 0, w: '' }, { n: 8 },
          [{ k: 'n', min: 0, max: 12, paso: 1, et: 'cantidad' }], 200, 'Cuenta en inglés desde «one» hasta la palabra pedida.', '«Eight» es ocho.'),
        margen('Pon al margen la cifra de cada palabra.', ['4', '11', '2', '9'], [2, 3, 0, 1], ['two', 'nine', 'four', 'eleven'],
          'Recita en orden desde «one» y cuenta con los dedos.', 'Two 2, nine 9, four 4 y eleven 11.')],
    ],
    previo: {
      'Días y meses': [
        ['Desde cero: la semana',
          mira('«Day» es **día** y «week», **semana**. Una semana tiene siete días.', [['Monday', 'Tuesday'], ['Wednesday', 'Thursday', 'Friday'], ['Saturday', 'Sunday'], ['today', 'tomorrow']], [
            ['«Monday» es lunes y suena «mándei». «Tuesday» es martes: «tiúsdei».', [0, 1], { 0: 'inicio' }],
            ['«Wednesday» es miércoles: suena «uénsdei», sin la primera «d».', [2]],
            ['«Thursday» es jueves, «zérsdei», y «Friday» es viernes, «fráidei».', [3, 4]],
            ['«Saturday» es sábado y «Sunday», domingo.', [5, 6], { 2: 'descanso' }],
            ['Sábado y domingo forman el fin de semana.', [5, 6]],
            ['«Today» es hoy y «tomorrow», mañana, o sea el día siguiente.', [7, 8]],
          ], 'La semana va de Monday a Sunday; today es hoy y tomorrow es mañana.'),
          toca('Toca los días del **fin de semana**.', [0, 2], ['Sunday', 'Friday', 'Saturday', 'Monday'],
            'Son los dos días en que casi no hay colegio.', 'Saturday es sábado y Sunday, domingo.')],
      ],
      'Desde cero: los números': [
        ['Paso a paso: del 13 al 19',
          mDib(bloques, 'Una **barra** vale diez y un **cuadrito**, uno. Así se ven los números del 13 al 19.', { d: 1, u: 0, w: 'ten' }, [
            ['Del 13 al 19 las palabras terminan en «teen», que suena «tin» largo.', { u: 3, w: 'thirteen' }],
            ['«Thirteen» es trece: viene de «three», tres, más «teen».', { u: 3, w: 'thirteen' }],
            ['«Fourteen» es catorce y «fifteen», quince: cinco es «five», pero aquí «fif».', { u: 5, w: 'fifteen' }],
            ['«Sixteen» es dieciséis y «seventeen», diecisiete.', { u: 7, w: 'seventeen' }],
            ['«Eighteen» es dieciocho y «nineteen», diecinueve.', { u: 9, w: 'nineteen' }],
            ['Siempre es una barra de diez y algo más: eso dice «teen».', { u: 4, w: 'fourteen' }],
          ], 'Del 13 al 19: thirteen, fourteen, fifteen, sixteen, seventeen, eighteen y nineteen.'),
          margen('Pon al margen la cifra de cada palabra.', ['13', '18', '15', '17'], [1, 2, 3, 0], ['eighteen', 'fifteen', 'seventeen', 'thirteen'],
            'Quita «teen» y reconoce el número que queda.', 'Eighteen 18, fifteen 15, seventeen 17 y thirteen 13.')],
        ['Paso a paso: las decenas',
          mDib(bloques, 'Las **decenas** son grupos de diez: aquí son solo barras.', { d: 1, u: 0, w: 'ten' }, [
            ['Las decenas casi siempre terminan en «ty», que suena «ti» corto.', { d: 2, w: 'twenty' }],
            ['«Twenty» es veinte y «thirty», treinta: «tuénti» y «zérti».', { d: 3, w: 'thirty' }],
            ['«Forty» es cuarenta, sin la «u» de «four». «Fifty» es cincuenta.', { d: 5, w: 'fifty' }],
            ['«Sixty» es sesenta y «seventy», setenta.', { d: 7, w: 'seventy' }],
            ['«Eighty» es ochenta y «ninety», noventa.', { d: 9, w: 'ninety' }],
            ['Diez barras son «one hundred», que quiere decir cien.', { d: 10, w: 'one hundred' }],
          ], 'Las decenas son twenty, thirty, forty, fifty, sixty, seventy, eighty y ninety; cien es one hundred.'),
          hDib(bloques, 'Mueve las barras hasta formar **forty**.', { d: 0, u: 0, w: '' }, { d: 4 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }], 210, '«Forty» se parece a «four».', '«Forty» es cuarenta: son cuatro decenas.')],
      ],
      'La hora': [
        ['Desde cero: leer el reloj',
          mDib(reloj, 'Antes de decir la hora en inglés, miremos bien un **reloj**.', { h: 1, m: 0, r: '' }, [
            ['El reloj tiene dos agujas: la corta marca la hora.', { h: 2, r: 'hour = hora' }],
            ['La larga marca los minutos. «It\'s two» quiere decir son las dos.', { h: 2, r: "It's two" }],
            ['«O\'clock» es en punto: la aguja larga está arriba, en el 12.', { h: 5, r: "five o'clock" }],
            ['Una vuelta completa de la aguja larga son sesenta minutos.', { h: 6, r: '60 minutos' }],
            ['«Half» es la mitad: media vuelta, treinta minutos, aguja en el 6.', { m: 30, r: 'half = 30 minutos' }],
            ['«Quarter» es un cuarto: quince minutos, con la aguja en el 3.', { m: 15, r: 'quarter = 15 minutos' }],
          ], "O'clock es en punto, half son 30 minutos y quarter son 15.", 184),
          hDib(reloj, "Marca en el reloj **eleven o'clock**.", { h: 3, m: 30, r: '' }, { h: 11, m: 0 }, AGUJAS, 262,
            "«O'clock» dice dónde va la aguja larga.", "«Eleven o'clock» son las 11 en punto.", hora)],
      ],
      'In, on, at': [
        ['Paso a paso: las palabras de un horario',
          mira('Un **horario** es el aviso que dice cuándo se puede ir. Usa estas palabras.', [['open', 'closed'], ['starts', 'finishes'], ['class', 'office', 'holidays'], ['visit', 'call', 'bring']], [
            ['«Open» es abierto o abrir, y «closed», cerrado.', [0, 1]],
            ['«Starts» quiere decir empieza y «finishes», termina.', [2, 3]],
            ['«Class» es clase, «office» es oficina y «holidays», vacaciones.', [4, 5, 6]],
            ['«Visit» es visitar, «call» es llamar y «bring», traer.', [7, 8, 9]],
            ['«You can» es puedes: «You can visit» quiere decir puedes visitar.', [7]],
          ], 'open es abierto, closed cerrado, starts empieza, finishes termina y holidays son vacaciones.'),
          mira('Un **club** donde se hace deporte usa además estas.', [['door', 'café', 'shop'], ['swimming', 'football', 'dance'], ['coach', 'players', 'members', 'visitors'], ['water', 'towel', 'cap'], ['ticket', 'costs']], [
            ['«Door» es puerta, «café» es cafetería y «shop», tienda.', [0, 1, 2]],
            ['«Swimming» es natación, «football» es fútbol y «dance», baile.', [3, 4, 5]],
            ['«Coach» es entrenador o entrenadora y «players», jugadores.', [6, 7]],
            ['«Members» son los socios y «visitors», los visitantes.', [8, 9]],
            ['«Water» es agua, «towel» es toalla y «cap», gorro o gorra.', [10, 11, 12]],
            ['«Ticket» es boleta y «costs», cuesta: sirven para hablar de precios.', [13, 14]],
          ], 'swimming natación, dance baile, coach entrenador, players jugadores, visitors visitantes.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['cerrado', 'vacaciones', 'empieza', 'toalla'], [2, 3, 0, 1], ['starts', 'towel', 'closed', 'holidays'],
            'Una habla de la hora de inicio, otra de un descanso largo.', 'Starts empieza, towel toalla, closed cerrado y holidays vacaciones.')],
      ],
    },
    luego: {
      'Desde cero: los números': [
        ['Paso a paso: armar un número de dos cifras',
          mDib(bloques, 'Juntemos decenas y unidades para decir **cualquier número** hasta 99.', { d: 2, u: 0, w: 'twenty' }, [
            ['Para el 23 se dice primero la decena, «twenty», y luego «three».', { u: 3, w: 'twenty-three' }],
            ['Entre las dos palabras va un guion, que las une en un solo número.', { u: 4, w: 'twenty-four' }],
            ['En el 58, la decena es «fifty» y la unidad, «eight».', { d: 5, u: 8, w: 'fifty-eight' }],
            ['En el 36, se junta «thirty» con «six».', { d: 3, u: 6, w: 'thirty-six' }],
            ['Al revés: «ninety-four» son nueve barras y cuatro cuadritos, 94.', { d: 9, u: 4, w: 'ninety-four' }],
            ['Del 13 al 19 no hay guion: son una sola palabra.', { d: 1, u: 6, w: 'sixteen' }],
          ], 'Primero la decena terminada en -ty y luego la unidad, unidas con un guion.'),
          hDib(bloques, 'Arma con barras y cuadritos el número **sixty-two**.', { d: 0, u: 0, w: '' }, { d: 6, u: 2 },
            [{ k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }], 262,
            'La primera palabra manda las barras y la segunda, los cuadritos.', '«Sixty-two» son 6 decenas y 2 unidades: 62.'),
          margen('Pon al margen cada número en cifras.', ['27', '72', '51'], [1, 2, 0], ['seventy-two', 'fifty-one', 'twenty-seven'],
            'La palabra antes del guion son las decenas.', 'Seventy-two 72, fifty-one 51 y twenty-seven 27.')],
      ],
      'La hora': [
        ['Paso a paso: past y to',
          mDib(reloj, 'Cuando no es en punto, se usan **past** (pasadas) y **to** (para).', { h: 6, m: 0, r: "six o'clock" }, [
            ['«Past» es pasadas: «half past six» son las seis y media.', { m: 30, r: 'half past six' }],
            ['El orden es al revés: primero los minutos y después la hora.', { m: 30, r: 'minutos + past + hora' }],
            ['«Quarter past eleven»: pasó un cuarto de hora de las once, 11:15.', { h: 11, m: 15, r: 'quarter past eleven' }],
            ['Con otros minutos igual: «five past two» son las 2:05.', { h: 2, m: 5, r: 'five past two' }],
            ['«To» es para: «quarter to five» es un cuarto para las cinco, 4:45.', { h: 4, m: 45, r: 'quarter to five' }],
            ['Con «to», la aguja corta todavía no llega a la hora nombrada.', { h: 4, m: 45, r: 'aún no son las 5' }],
          ], 'Past cuenta minutos después de la hora nombrada; to, los minutos que faltan para ella.', 184),
          hDib(reloj, 'Marca en el reloj **half past ten**.', { h: 12, m: 0, r: '' }, { h: 10, m: 30 }, AGUJAS, 262,
            'La palabra antes de «past» da los minutos; la de después, la hora.', '«Half past ten» son las 10:30.', hora),
          hDib(reloj, 'Ahora con «to»: marca **quarter to eight**.', { h: 12, m: 0, r: '' }, { h: 7, m: 45 }, AGUJAS, 262,
            'Todavía no son las ocho: faltan quince minutos.', '«Quarter to eight» son las 7:45.', hora)],
      ],
      'Días y meses': [
        ['Paso a paso: los doce meses',
          mira('«Month» es **mes** y «year», **año**. Un año tiene doce meses.', [['January', 'February', 'March'], ['April', 'May', 'June'], ['July', 'August', 'September'], ['October', 'November', 'December']], [
            ['Enero, febrero y marzo: «January», «February» y «March».', [0, 1, 2]],
            ['«January» suena «yánueri» y «February», «fébrueri».', [0, 1]],
            ['Abril, mayo y junio: «April», «May» y «June», que suena «yun».', [3, 4, 5]],
            ['Julio es «July», que suena «yulái», y agosto, «August».', [6, 7]],
            ['Septiembre y octubre son «September» y «October».', [8, 9]],
            ['Noviembre y diciembre son «November» y «December».', [10, 11]],
            ['Todos se escriben con mayúscula, aunque vayan en medio de la oración.', [0, 3, 6, 9]],
          ], 'Los meses se parecen a los nuestros, de January a December, y llevan mayúscula.'),
          margen('Pon al margen qué mes es.', ['junio', 'enero', 'agosto', 'marzo'], [2, 3, 0, 1], ['August', 'March', 'June', 'January'],
            'Compara las primeras letras con el nombre en español.', 'August agosto, March marzo, June junio y January enero.')],
        ['Paso a paso: ¿día, mes u hora?',
          mira('Con una **pista** en la palabra sabes si es un día, un mes o una hora.', ['Thursday', 'April', 'half past nine', "two o'clock", 'June'], [
            ['Primera pista: si termina en «day», es un día de la semana.', [0], { 0: 'día' }],
            ['Segunda: si es uno de los doce nombres, como «April», es un mes.', [1], { 1: 'mes' }],
            ['Tercera: si dice «half» o «past», habla del reloj: es una hora.', [2], { 2: 'hora' }],
            ['Cuarta: «o\'clock» es en punto, así que también es una hora.', [3], { 3: 'hora' }],
            ['Quinta: «June» no termina en «day» ni habla del reloj: es mes.', [4], { 4: 'mes' }],
          ], 'Termina en -day: día. Nombre del calendario: mes. Past, half u o\'clock: hora.'),
          margen('¿Qué es cada una?', ['mes', 'hora', 'día'], [2, 1, 0], ['Saturday', 'quarter past one', 'November'],
            'Busca «day», o las palabras del reloj.', 'Saturday es un día, quarter past one una hora y November un mes.')],
      ],
      'In, on, at': [
        ['Paso a paso: elegir on, at, in y from',
          mira('Para llenar el hueco, mira **lo que viene después**: un día, una hora, un mes o una pareja.', [['The party is', 'on', 'Thursday.'], ['The film starts', 'at', "two o'clock."], ['My birthday is', 'in', 'June.'], ['I study', 'from', 'Monday to Wednesday.']], [
            ['«Party» es fiesta. Después viene un día: va «on».', [1, 2]],
            ['«Film» es película. Después viene una hora: va «at».', [4, 5]],
            ['«Birthday» es cumpleaños. Después viene un mes: va «in».', [7, 8]],
            ['«I study» es yo estudio. Si más adelante hay «to», va «from».', [10, 11]],
            ['«From … to …» quiere decir desde … y hasta.', [10, 11]],
            ['«Of» quiere decir de, y no sirve para decir cuándo.', [2, 5, 8]],
          ], 'Día: on. Hora: at. Mes: in. Desde y hasta: from … to.'),
          xpHaz('fichas', 'Completa: ___ April, ___ half past one y ___ Wednesday to Friday.', { slots: [{ x: 60, y: 46, w: 90, et: 'April' }, { x: 170, y: 46, w: 100, et: 'half past one' }, { x: 280, y: 46, w: 100, et: '… to Friday' }], fichas: ['on', 'at', 'from', 'in'], meta: ['in', 'at', 'from'], alto: 96, pista: 'Mira si es un mes, una hora o una pareja con «to».' },
            'Mes con in, hora con at y la pareja con from … to.')],
        ['Paso a paso: la parte del día',
          mDib(dia, 'El día se parte en **momentos**. Sigue al sol.', { p: 0, r: '' }, [
            ['«Morning» es la mañana, hasta el mediodía: «in the morning».', { p: 0, r: 'la mañana' }],
            ['«Afternoon» es la tarde, después del mediodía.', { p: 1, r: 'la tarde' }],
            ['«Evening» es el final de la tarde y el comienzo de la noche.', { p: 2, r: 'al anochecer' }],
            ['«Night» es la noche. Aquí no se usa «in»: «at night».', { p: 3, r: 'la noche' }],
            ['«A.m.» marca las horas de antes del mediodía.', { p: 0, r: 'a.m.: antes del mediodía' }],
            ['«P.m.» marca las de después: «2 p.m.» son las dos de la tarde.', { p: 1, r: 'p.m.: después del mediodía' }],
          ], 'In the morning, in the afternoon, in the evening y at night.'),
          mira('Para saber **cuándo** pasa algo, halla la actividad y su palabra de tiempo.', ['The shop opens at nine in the morning.', 'The chess class is in the afternoon.', 'On Wednesday evening there is a film.'], [
            ['«The shop opens» es la tienda abre: a las nueve de la mañana.', [0], { 0: 'mañana' }],
            ['«Chess» es ajedrez: la clase de ajedrez es por la tarde.', [1], { 1: 'tarde' }],
            ['«Wednesday evening» es el miércoles al anochecer.', [2], { 2: 'anochecer' }],
            ['«There is» quiere decir hay: ese miércoles hay una película.', [2]],
            ['Primero encuentra la actividad y después «morning», «afternoon» o «evening».', [0, 1, 2]],
          ], 'Busca la actividad y lee la palabra de tiempo que la acompaña.'),
          margen('¿En qué parte del día cae cada hora?', ['in the evening', 'in the morning', 'in the afternoon'], [1, 0, 2], ['8 a.m.', '7 p.m.', '3 p.m.'],
            'Mira primero si es a.m. o p.m. y después el número.', '8 a.m. es de mañana, 7 p.m. al anochecer y 3 p.m. de tarde.')],
      ],
      'Más difícil: -teen o -ty': [
        ['Paso a paso: cuánto cuesta',
          mira('Para leer un **precio** hay que saber quién paga y cuánto.', ['A ticket costs twenty thousand pesos.', 'Children pay twelve thousand.', 'The museum is free on Sunday.', 'Students pay ten thousand a month.', 'The first visit is free.'], [
            ['«Ticket» es boleta y «costs», cuesta: veinte mil pesos.', [0]],
            ['«Pay» es pagar. «Children» son los niños: pagan doce mil.', [1]],
            ['«Free» es gratis: el museo es gratis el domingo.', [2]],
            ['«Students» son estudiantes y «month», mes: pagan diez mil al mes.', [3]],
            ['«First» quiere decir primero o primera: la primera visita es gratis.', [4]],
            ['Para saber cuánto paga un grupo, busca su nombre y el verbo «pay».', [1]],
          ], 'costs cuesta, pay pagar, free gratis, thousand mil. Busca primero quién paga.'),
          toca('Subraya la oración que dice cuánto pagan los **jugadores**.', [2], ['A uniform costs eighteen thousand.', 'Adults pay fifteen thousand.', 'Players pay nine thousand.', 'The water is free.'],
            'Busca la palabra que significa jugadores.', '«Players» son los jugadores: pagan nueve mil.')],
        ['Paso a paso: ¿dónde está la respuesta?',
          mira('Cada pregunta se responde en **un párrafo**, o en ninguno.', ['The library opens on Monday.', 'Readers are between eight and twelve years old.', 'Guests pay five thousand pesos.'], [
            ['«Library» es biblioteca. Si preguntan cuándo abre, mira días y horas.', [0], { 0: 'cuándo' }],
            ['«Readers» son lectores y «between», entre: aquí está la edad.', [1], { 1: 'edad' }],
            ['«Guests» son invitados. Si preguntan cuánto se paga, busca «pay».', [2], { 2: 'cuánto' }],
            ['Si preguntan dónde queda, busca un lugar. Ningún párrafo lo dice.', [0, 1, 2]],
            ['Entonces la respuesta es que no está: no se inventa.', []],
          ], 'Escoge la palabra clave de la pregunta y búscala; si ningún párrafo responde, no está.'),
          margen('Pon qué pregunta responde cada párrafo.', ['¿cuánto vale?', '¿qué edad?', '¿cuándo es?'], [2, 0, 1],
            ['The painting (pintura) class is on Tuesday.', 'It costs ten thousand pesos.', 'It is for (para) children between six and nine.'],
            'Busca un día, un precio o unas edades.', 'El día responde cuándo, los pesos cuánto y «between» la edad.')],
        ['Errores que quitan puntos',
          mira('Estos son los **tropiezos** más comunes con números, horas y fechas.', [['in Friday', 'on Friday'], ['at March', 'in March'], ['half past nine = 8:30', 'half past nine = 9:30'], ['thirteen = 30', 'thirteen = 13'], ['monday', 'Monday']], [
            ['Con un día va «on», no «in»: «on Friday».', [1], null, [0]],
            ['Con un mes va «in», no «at»: «in March».', [3], null, [2]],
            ['«Half past nine» ya pasó las nueve: son las 9:30.', [5], null, [4]],
            ['«Thirteen» es 13; para treinta se dice «thirty».', [7], null, [6]],
            ['Los días van siempre con mayúscula: «Monday».', [9], null, [8]],
          ], 'On con días, in con meses, past es después, -teen no es -ty y los días llevan mayúscula.'),
          toca('Toca lo que está **bien escrito**.', [1, 3], ['on August', "at five o'clock", 'in Saturday', 'in September'],
            'Mira en cada uno si es un mes, una hora o un día.', 'La hora va con at y el mes con in; un día pide on.')],
      ],
    },
    practica: {
      'Paso a paso: armar un número de dos cifras': ['numero-ingles'],
      'Paso a paso: past y to': ['reloj-ingles'],
      'Paso a paso: ¿día, mes u hora?': ['genero-o-cita'],
      'Paso a paso: elegir on, at, in y from': ['llena-hueco'],
      'Paso a paso: la parte del día': ['linea-vida'],
      'Paso a paso: cuánto cuesta': ['subraya-rasgo'],
      'Paso a paso: ¿dónde está la respuesta?': ['sella-parrafo'],
    },
    cierre: 'Números, reloj, días, meses, on, at e in, partes del día, precios y cómo buscar una respuesta.',
  });

  // ============================================================================================================== 3 · My world
  xpDetalla('icf-en-base-3', {
    antes: [
      ['Desde cero: las cosas que te rodean',
        mira('Empecemos desde cero, con los **nombres** de las cosas que ves cada día.', [['table', 'chair', 'bed'], ['door', 'window', 'wall'], ['clock', 'lamp', 'piano'], ['book', 'ball', 'box']], [
          ['«Table» es mesa, «chair» es silla y «bed», cama.', [0, 1, 2]],
          ['«Door» es puerta, «window» es ventana y «wall», pared.', [3, 4, 5]],
          ['«Clock» es reloj de pared, «lamp» es lámpara y «piano», piano.', [6, 7, 8]],
          ['«Book» es libro, «ball» es balón y «box», caja.', [9, 10, 11]],
          ['«This is a chair» quiere decir esto es una silla.', [1]],
          ['«The» es el o la: «the door» es la puerta.', [3]],
        ], 'table es mesa, chair silla, bed cama, door puerta, window ventana, wall pared y box caja.'),
        mira('Ahora cosas que **llevas** o tienes en casa.', [['bag', 'keys', 'shoes'], ['egg', 'apple', 'umbrella'], ['cat', 'plants', 'desk']], [
          ['«Bag» es bolso o maleta, «keys» son llaves y «shoes», zapatos.', [0, 1, 2]],
          ['«Egg» es huevo y «apple», manzana.', [3, 4]],
          ['«Umbrella», que suena «ambréla», es paraguas o sombrilla.', [5]],
          ['«Cat» es gato y «plants» son plantas.', [6, 7]],
          ['«Desk» es escritorio o pupitre: una mesa para estudiar.', [8]],
        ], 'bag es bolso, keys llaves, shoes zapatos, egg huevo, umbrella paraguas y desk escritorio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['cama', 'pared', 'silla', 'ventana'], [3, 0, 1, 2], ['window', 'bed', 'wall', 'chair'],
          'Dos son para descansar el cuerpo y dos son partes de un cuarto.', 'Window ventana, bed cama, wall pared y chair silla.')],
      ['Desde cero: la familia',
        mira('«Family» es **familia**. Cada persona tiene su palabra.', [['mother', 'father', 'parents'], ['sister', 'brother', 'little'], ['grandmother', 'grandfather', 'uncle'], ['live', 'with', 'people']], [
          ['«Mother» es mamá, «father» es papá y «parents», los dos juntos.', [0, 1, 2]],
          ['«Sister» es hermana y «brother», hermano.', [3, 4]],
          ['«Little» es pequeño: «my little brother», mi hermanito.', [5, 4]],
          ['«Grandmother» es abuela y «grandfather», abuelo.', [6, 7]],
          ['«Uncle», que suena «ánkol», es tío. La tía es «aunt».', [8]],
          ['«I live with my uncle» es: vivo con mi tío.', [9, 10, 8]],
          ['«People» quiere decir personas: en una casa viven varias.', [11]],
        ], 'mother, father, parents, sister, brother, grandmother, grandfather, uncle; live vivir y with con.'),
        toca('Toca las palabras que nombran a una **mujer**.', [1, 3], ['grandfather', 'sister', 'uncle', 'grandmother'],
          'Piensa quién es cada persona en una familia.', 'Sister es hermana y grandmother, abuela.')],
    ],
    luego: {
      'Desde cero: tu gente y tu casa': [
        ['Paso a paso: dentro de la casa',
          mDib(casa, '«House» es **casa**. Cada cuarto, o «room», tiene su nombre.', { c: -1, r: '' }, [
            ['«Bedroom» es la habitación: el cuarto donde está la cama.', { c: 0, r: 'habitación' }],
            ['«Bathroom» es el baño, donde te bañas.', { c: 1, r: 'baño' }],
            ['«Living room» es la sala, donde la familia se sienta a charlar.', { c: 2, r: 'sala' }],
            ['«Kitchen» es la cocina. Ahí se prepara la «food», la comida.', { c: 3, r: 'cocina' }],
            ['«Garden» es el jardín, con «flowers», flores, y un «tree», árbol.', { c: 4, r: 'jardín' }],
            ['«Garage» es el garaje, donde se guarda el carro.', { c: 5, r: 'garaje' }],
          ], 'bedroom habitación, bathroom baño, living room sala, kitchen cocina, garden jardín.', 196),
          hDib(casa, 'Mueve la luz hasta el cuarto donde se **cocina**.', { c: 0, r: '' }, { c: 3 },
            [{ k: 'c', min: 0, max: 5, paso: 1, et: 'cuarto' }], 240, 'Recuerda el nombre del cuarto de la comida.', 'La comida se prepara en la «kitchen».'),
          margen('Pon al margen qué parte de la casa es.', ['sala', 'jardín', 'habitación'], [2, 0, 1], ['bedroom', 'living room', 'garden'],
            'Una tiene cama, otra sillones y otra flores.', 'Bedroom habitación, living room sala y garden jardín.')],
        ['Paso a paso: en la calle',
          mira('Fuera de la casa está la «street», la **calle**, con sus lugares.', [['street', 'near', 'opposite'], ['bakery', 'drugstore'], ['park', 'school', 'hospital'], ['bank', 'market', 'cinema', 'library']], [
            ['«Bakery» es panadería: allí venden «bread», que es pan.', [3]],
            ['«Drugstore» es droguería: allí venden «medicine», o sea remedios.', [4]],
            ['«Park» es parque, «school» es colegio y «hospital», hospital.', [5, 6, 7]],
            ['«Bank» es banco, «market» es mercado y «cinema», cine.', [8, 9, 10]],
            ['«Library» es biblioteca. No es una librería.', [11]],
            ['«Near» es cerca y «opposite», enfrente: «opposite the bank».', [1, 2]],
            ['En una tienda uno compra, que en inglés es «buy»: «buy bread».', [3]],
          ], 'bakery panadería, drugstore droguería, library biblioteca, near cerca y opposite enfrente.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['biblioteca', 'panadería', 'enfrente', 'droguería'], [3, 2, 0, 1], ['drugstore', 'opposite', 'library', 'bakery'],
            'Dos son tiendas, una es un lugar de libros y otra dice dónde.', 'Drugstore droguería, opposite enfrente, library biblioteca y bakery panadería.')],
        ['Paso a paso: ¿familia, casa o calle?',
          mira('Para ordenar una palabra, hazte **tres preguntas** en este orden.', ['grandfather', 'living room', 'bank', 'brother', 'garage', 'cinema'], [
            ['¿Es una persona de tu hogar? Abuelo: va en familia.', [0], { 0: 'familia' }],
            ['¿Es una parte de la casa? La sala: va en casa.', [1], { 1: 'casa' }],
            ['¿Es un lugar de afuera? El banco: va en calle.', [2], { 2: 'calle' }],
            ['«Brother» es hermano: una persona, así que es familia.', [3], { 3: 'familia' }],
            ['«Garage» es el garaje: un espacio de la casa.', [4], { 4: 'casa' }],
            ['«Cinema» es el cine: un lugar de la calle.', [5], { 5: 'calle' }],
          ], 'Persona: familia. Cuarto o espacio del hogar: casa. Tienda o lugar de afuera: calle.'),
          margen('¿A qué grupo va cada palabra?', ['calle', 'casa', 'familia'], [0, 2, 1], ['market', 'uncle', 'garden'],
            'Primero piensa qué quiere decir cada una.', 'Market es de la calle, uncle de la familia y garden de la casa.')],
        ['Paso a paso: él, ella y ellos',
          mira('Un **pronombre** reemplaza a algo ya nombrado: «he» él, «she» ella, «they» ellos.', [['My uncle is a driver.', 'He is in his car.'], ['My aunt is a nurse.', 'She is very happy.'], ['The keys are old.', 'They are in my bag.'], ['cook', 'restaurant', 'ill', 'go', 'when']], [
            ['Mi tío es conductor. «He» es él: señala a mi tío.', [0, 1], { 0: 'he: uncle' }],
            ['«Nurse» es enfermera. «She» señala a mi tía, la única mujer.', [2, 3], { 1: 'she: aunt' }],
            ['«The keys» son las llaves, varias cosas: por eso «they».', [4, 5], { 2: 'they: keys' }],
            ['«Cook» es cocinero. Como verbo, «to cook» es cocinar.', [6]],
            ['«Restaurant» es restaurante y «ill», que suena «il», enfermo.', [7, 8]],
            ['«Go» quiere decir ir y «when», cuando.', [9, 10]],
          ], 'He señala a un hombre, she a una mujer y they a varias personas o cosas.'),
          margen('«My grandfather is at home. The books are new. My sister is little.» ¿A quién señala cada pronombre?', ['sister', 'grandfather', 'books'], [2, 1, 0], ['they', 'he', 'she'],
            'Uno pide varios, otro un hombre y otro una mujer.', 'They son los libros, he es el abuelo y she, la hermana.')],
      ],
      'A, an y el plural': [
        ['Paso a paso: uno o varios',
          mira('«Singular» es **uno** y «plural», **varios**. En inglés se nota en la palabra.', [['a bank', 'an egg'], ['a nurse', 'an engineer'], ['two beds', 'three boxes'], ['one child', 'two children'], ['any']], [
            ['«A» y «an» quieren decir un o una: van solo con uno.', [0, 1]],
            ['Antes de un sonido de vocal va «an»; antes de consonante, «a».', [1, 0]],
            ['Con oficios igual: «a nurse» y «an engineer», un ingeniero.', [2, 3]],
            ['Si son varios se añade «s» y se quita la «a».', [4]],
            ['«Box» termina en «x» y recibe «es»: «three boxes».', [5]],
            ['Unas pocas cambian: «child», niño, en plural es «children».', [6, 7]],
            ['«Any» quiere decir ningún cuando se niega: pronto lo verás.', [8]],
          ], 'A y an solo para uno; an antes de sonido de vocal; plural con -s o -es.'),
          xpHaz('fichas', 'Pon cada palabra en su lugar. «Orange» quiere decir naranja.', { slots: [{ x: 60, y: 46, w: 100, et: 'a …' }, { x: 170, y: 46, w: 100, et: 'an …' }, { x: 280, y: 46, w: 100, et: 'two …' }], fichas: ['shoes', 'cinema', 'orange'], meta: ['cinema', 'orange', 'shoes'], alto: 96, pista: 'Mira cuál está en plural y cuál empieza con vocal.' },
            '«A cinema», «an orange» y «two shoes».')],
      ],
      'There is, there are': [
        ['Paso a paso: contar lo que hay',
          mira('Para decir que **hay** algo, primero cuenta: ¿es uno o son varios?', [['There is', 'a ball.'], ['There are', 'four chairs.'], ['There is', 'an apple.'], ["There aren't", 'any shoes.'], ["There isn't", 'a clock.']], [
            ['Un balón es uno solo: «There is a ball», hay un balón.', [0, 1]],
            ['Cuatro sillas son varias: se dice «There are four chairs».', [2, 3]],
            ['Una manzana es una: «There is», y «an» porque suena a vocal.', [4, 5]],
            ['«There aren\'t any shoes» quiere decir no hay ningún zapato.', [6, 7]],
            ['«Any» acompaña a lo que está en plural cuando se niega.', [7]],
            ['«There isn\'t a clock» es: no hay reloj.', [8, 9]],
          ], 'Uno: there is. Varios: there are. No hay: there isn\'t, o there aren\'t any.'),
          margen('Completa cada oración. La última dice que no hay.', ["There isn't", 'There are', 'There is'], [1, 2, 0],
            ['___ two cats.', '___ a bed.', '___ a television. (no hay televisor)'], 'Cuenta las cosas y mira si se niega.', 'Dos gatos: there are; una cama: there is; sin televisor: there isn\'t.')],
      ],
      'Dónde está': [
        ['Paso a paso: dónde queda cada cosa',
          mDib(balon, '«Where is the ball?» pregunta **dónde está** el balón. Responde una palabra de lugar.', { p: 0, r: '' }, [
            ['«On» es encima y tocando: el balón está sobre el «car», el carro.', { p: 0, r: 'on the car' }],
            ['«Under» es debajo: ahora está bajo el carro.', { p: 1, r: 'under the car' }],
            ['«Next to» son dos palabras y quieren decir al lado de.', { p: 2, r: 'next to the car' }],
            ['«In» es dentro: el balón está en la caja.', { p: 3, r: 'in the box' }],
            ['«Where» es dónde. Mira siempre la palabra que va antes del lugar.', { p: 0, r: 'Where is the ball?' }],
          ], 'On encima, under debajo, next to al lado e in dentro.', 196),
          margen('Pon al margen dónde está cada cosa.', ['debajo de la silla', 'encima de la cama', 'dentro de la maleta', 'al lado de la puerta'], [2, 3, 0, 1],
            ['in the bag', 'next to the door', 'under the chair', 'on the bed'], 'Mira la primera palabra o las dos primeras de cada línea.', 'In dentro, next to al lado, under debajo y on encima.')],
        ['Paso a paso: completar oraciones de una casa',
          mira('Para llenar un hueco, mira **lo que viene** antes y después.', ['___ three beds.', '___ a big window.', 'My aunt is ___ doctor.', 'The keys are ___ the table.', ['small', 'sleeps']], [
            ['Después dice tres camas. Son varias: va «There are».', [0], { 0: 'There are' }],
            ['Aquí hay una sola ventana: va «There is».', [1], { 1: 'There is' }],
            ['«Big» quiere decir grande y «small», pequeño.', [1, 4]],
            ['Antes de un oficio, cuando es una persona, va «a».', [2], { 2: 'a' }],
            ['Las llaves están encima de la mesa: va «on».', [3], { 3: 'on' }],
            ['«Sleeps» es duerme: «The cat sleeps», el gato duerme.', [5]],
          ], 'Varias: there are. Una: there is. Antes del oficio: a. Encima: on.'),
          margen('Escoge lo que le falta a cada oración.', ['under', 'There is', 'There are'], [2, 1, 0],
            ['___ five plants in the garden.', '___ a lamp on my desk.', 'The bag is ___ the desk. (debajo)'],
            'Cuenta las cosas; en la última te dicen el lugar.', 'Cinco plantas: there are; una lámpara: there is; debajo: under.')],
        ['Paso a paso: comprobar dónde está',
          mira('Para saber si una frase es **falsa**, busca el mismo objeto en el texto y compara.', ['In the living room there is a sofa (sofá).', 'The cat is on the sofa.', 'The ball is under the piano.', 'The keys are next to the lamp.'], [
            ['Alguien dice «The ball is on the piano». Busca «ball».', [2]],
            ['El texto dice «under», debajo: la frase es falsa.', [2], { 2: 'no es «on»' }],
            ['Otra frase: «The cat is under the sofa». El texto dice «on».', [1], { 1: 'es «on»' }],
            ['Otra: «The keys are in the lamp». Están al lado, no dentro.', [3], { 3: 'es «next to»' }],
            ['Método: halla el objeto y compara solo la palabra de lugar.', [1, 2, 3]],
          ], 'Busca el mismo objeto y compara la palabra de lugar: si cambia, la frase es falsa.'),
          toca('Es falso que «The book is under the chair». Toca la oración que lo demuestra.', [1], ['The chair is new.', 'The book is on the chair.', 'The bag is under the chair.'],
            'Busca la oración que habla del libro.', 'El libro está encima de la silla, no debajo.')],
      ],
      'Más difícil: oficios y lugares': [
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Una idea puede estar **escrita**, salir de **pensar** con las pistas o **no aparecer**.', [['My aunt is a teacher.', 'She works at a school near our house.'], 'The school is near our house.', 'My aunt works with students.', 'The school is big.', ['sell', 'cake']], [
            ['«Works» es trabaja: mi tía es profesora en un colegio cercano.', [0, 1], { 0: 'texto' }],
            ['El colegio está cerca de la casa: está escrito. Lo dice.', [2], { 1: 'lo dice' }],
            ['¿Trabaja con estudiantes? El texto no lo escribe así.', [3]],
            ['Pero es profesora en un colegio: se deduce que trabaja con estudiantes.', [0, 3], { 2: 'se deduce' }],
            ['Del tamaño del colegio nadie habla: no aparece.', [4], { 3: 'no aparece' }],
            ['Dos palabras que sirven aquí: «sell» es vender y «cake», torta.', [5, 6]],
          ], 'Lo dice: está escrito. Se deduce: sale de las pistas. No aparece: no se habla de eso.'),
          margen('«There is a bakery opposite our house.» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ['Our house is near a bakery.', 'The bread is cheap. (barato)', 'The bakery is opposite our house.'],
            'Una repite el texto, otra sale de pensarlo y de otra no se habla.', 'Si está enfrente, está cerca; del precio no se dice nada; lo otro está escrito.')],
        ['Paso a paso: mirar solo el comienzo',
          mira('La primera oración de un párrafo suele **anunciar** de qué trata.', ['My name is Rosa.', 'In my house there are two floors.', 'My uncle has a job: he is a driver.', 'Our neighbourhood is quiet.', ['what', 'nice']], [
            ['«Name» es nombre: el primer párrafo presenta a quien escribe.', [0], { 0: 'quién' }],
            ['«Floors» son pisos: el segundo habla de la casa por dentro.', [1], { 1: 'la casa' }],
            ['«Job» es oficio: la pregunta por el trabajo del tío va al tercero.', [2], { 2: 'un oficio' }],
            ['«Neighbourhood» es barrio: allí estarían las tiendas y la calle.', [3], { 3: 'el barrio' }],
            ['«What» es qué o cuál, y «nice», agradable o bonito.', [4, 5]],
            ['«Is there…?» pregunta si hay algo: piensa en qué párrafo cabría.', [1, 3]],
          ], 'Mira la palabra principal de la pregunta y busca el comienzo que promete ese tema.'),
          margen('¿Qué pregunta buscarías en cada comienzo?', ['Is there a market?', 'What is your name?', 'Is there a bathroom?'], [2, 0, 1],
            ['In our house there are four rooms.', 'Near us there are many shops. (cerca hay muchas tiendas)', 'Hi! I am a new student.'],
            'Un comienzo habla de la casa, otro de afuera y otro de quien escribe.', 'El baño es de la casa, el mercado está afuera y el nombre, en la presentación.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes: se tacha lo malo y queda lo bueno.', [['a apple', 'an apple'], ['two chair', 'two chairs'], ['There is two beds.', 'There are two beds.'], ['on the box (dentro)', 'in the box'], ['a keys', 'keys']], [
            ['Antes de un sonido de vocal va «an»: «an apple».', [1], null, [0]],
            ['Si son dos, la palabra lleva «s»: «two chairs».', [3], null, [2]],
            ['Con dos camas se usa «There are», no «There is».', [5], null, [4]],
            ['Para decir dentro se usa «in»; «on» sería encima.', [7], null, [6]],
            ['«A» nunca acompaña a un plural: «keys», sin «a».', [9], null, [8]],
          ], 'An antes de vocal, -s en plural, there are para varios, in para dentro y sin a en plural.'),
          toca('Toca las que están **bien escritas**.', [0, 2], ['an umbrella', 'a eggs', 'There are three cats.', 'two table'],
            'Revisa si es uno o son varios, y la primera letra.', '«An umbrella» y «There are three cats» están bien.')],
      ],
    },
    practica: {
      'Paso a paso: ¿familia, casa o calle?': ['genero-o-cita'],
      'Paso a paso: él, ella y ellos': ['tira-referente'],
      'Paso a paso: dónde queda cada cosa': ['pon-gato'],
      'Paso a paso: completar oraciones de una casa': ['llena-hueco'],
      'Paso a paso: comprobar dónde está': ['descarta-prueba'],
      'Paso a paso: lo dice, se deduce o no aparece': ['dice-deduce'],
      'Paso a paso: mirar solo el comienzo': ['donde-mirar'],
    },
    cierre: 'Cosas, familia, casa y calle; a, an y plural; there is y there are; el lugar y cómo leer sobre tu mundo.',
  });

  // ================================================================================================== 4 · Do it, don't do it
  const PROHIBIDOS = cartel(['NO SMOKING', 'NO JUMPING', 'NO SWIMMING', 'NO EATING']);
  const COMPLETOS = cartel(['WASH YOUR HANDS', 'YOU CAN SIT HERE', 'PLAYERS MUST COME EARLY', 'NO EATING']);
  xpDetalla('icf-en-base-4', {
    antes: [
      ['Desde cero: las primeras acciones',
        mira('«Sign» es **letrero** o señal. Casi siempre pide hacer o no hacer una acción.', [['sit', 'stand'], ['open', 'close'], ['read', 'listen'], ['wait', 'stop']], [
          ['Las acciones son verbos. «Sit down» es sentarse y «stand up», pararse.', [0, 1]],
          ['«Open» es abrir y «close», cerrar.', [2, 3]],
          ['«Read», que suena «rid», es leer, y «listen», escuchar.', [4, 5]],
          ['«Wait» es esperar y «stop», detenerse.', [6, 7]],
          ['Se usan con cosas: «door» puerta, «window» ventana y «box» caja.', [2, 3]],
        ], 'sit es sentarse, open abrir, close cerrar, read leer, listen escuchar y wait esperar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['cerrar', 'esperar', 'leer', 'abrir'], [3, 2, 0, 1], ['open', 'read', 'close', 'wait'],
          'Dos son contrarios entre sí: los de una puerta.', 'Open abrir, read leer, close cerrar y wait esperar.')],
      ['Desde cero: moverse y cuidarse',
        mira('Más **verbos** que aparecen en las reglas de un lugar.', [['run', 'walk', 'jump'], ['push', 'touch', 'shout'], ['wash', 'eat', 'talk'], ['swim', 'pay', 'smoke']], [
          ['«Run» es correr, «walk» es caminar y «jump», saltar.', [0, 1, 2]],
          ['«Push» es empujar, «touch» es tocar y «shout», gritar.', [3, 4, 5]],
          ['«Wash» es lavar, «eat» es comer y «talk», hablar.', [6, 7, 8]],
          ['«Swim» es nadar, «pay» es pagar y «smoke», fumar.', [9, 10, 11]],
          ['«Hands» son las manos: «wash your hands», lava tus manos.', [6]],
          ['«Slowly» es despacio: «walk slowly», camina despacio.', [1]],
        ], 'run es correr, walk caminar, jump saltar, push empujar, shout gritar, swim nadar y smoke fumar.'),
        toca('Toca las acciones que te llevan **de un lado a otro con los pies**.', [0, 2], ['walk', 'talk', 'run', 'wash'],
          'Piensa en cuáles se hacen para desplazarse.', 'Walk es caminar y run, correr.')],
      ['Desde cero: traer, usar y dejar',
        mira('Estos **verbos** hablan de lo que llevas contigo y de cómo comportarte.', [['take', 'bring', 'leave'], ['wear', 'ask', 'come'], ['park', 'turn off', 'return'], ['shoes', 'map', 'phone']], [
          ['«Take» es tomar o llevar, «bring» es traer y «leave», dejar.', [0, 1, 2]],
          ['«Wear» es usar puesto: «wear a uniform», usa uniforme.', [3]],
          ['«Ask» es preguntar o pedir y «come», venir.', [4, 5]],
          ['Como verbo, «park» es parquear, y «turn off», apagar.', [6, 7]],
          ['«Return» es devolver: lo prestado vuelve a su dueño.', [8]],
          ['«Shoes» son zapatos, «map» es mapa y «phone», celular.', [9, 10, 11]],
        ], 'take es llevar, bring traer, leave dejar, wear usar puesto, ask preguntar y turn off apagar.'),
        mira('Unas palabras más que aparecen en **reglas** y letreros.', [['play', 'dance'], ['helmet', 'photo'], ['on time', 'now'], ['bus stop', 'stadium']], [
          ['«Play» es jugar y también tocar un instrumento; «dance», bailar.', [0, 1]],
          ['«Helmet» es casco y «photo», foto.', [2, 3]],
          ['«On time» quiere decir a tiempo y «now», ahora.', [4, 5]],
          ['«Bus stop» es paradero de bus y «stadium», estadio.', [6, 7]],
        ], 'play es jugar o tocar, helmet casco, on time a tiempo y bus stop paradero.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['apagar', 'dejar', 'traer', 'usar puesto'], [2, 3, 0, 1], ['bring', 'wear', 'turn off', 'leave'],
          'Uno se hace con la ropa y otro con un aparato.', 'Bring traer, wear usar puesto, turn off apagar y leave dejar.')],
    ],
    luego: {
      'Desde cero: poder y deber': [
        ['Paso a paso: las cosas de una piscina',
          mira('Una **piscina** tiene sus propias reglas. Primero, sus palabras.', [['pool', 'shower', 'floor'], ['towel', 'cap', 'hair'], ['bottle', 'glass', 'plastic bag'], ['pets', 'food', 'lifeguard'], ['children', 'adult', 'wet']], [
            ['«Swimming pool», o «pool», es piscina; «shower», ducha; «floor», piso.', [0, 1, 2]],
            ['«Towel» es toalla, «cap» es gorro y «hair», cabello.', [3, 4, 5]],
            ['«Bottle» es botella, «glass» es vidrio y «plastic bag», bolsa plástica.', [6, 7, 8]],
            ['«Pets» son mascotas, «food» es comida y «lifeguard», salvavidas.', [9, 10, 11]],
            ['«Children» son niños, «adult» es adulto y «wet», mojado.', [12, 13, 14]],
            ['En inglés la ducha se «toma»: se usa el verbo «take».', [1]],
            ['«Tied back» es recogido: así se dice del cabello amarrado atrás.', [5]],
          ], 'pool es piscina, shower ducha, towel toalla, cap gorro, pets mascotas y lifeguard salvavidas.'),
          margen('Pon al margen qué quiere decir cada palabra.', ['salvavidas', 'mascotas', 'toalla', 'vidrio'], [3, 2, 0, 1], ['glass', 'towel', 'lifeguard', 'pets'],
            'Una es una persona, otra un material, otra animales y otra sirve para secarse.', 'Glass vidrio, towel toalla, lifeguard salvavidas y pets mascotas.')],
      ],
      "Don't: prohibido": [
        ['Paso a paso: ¿hazlo o no lo hagas?',
          mira('Para decidirlo basta mirar **cómo empieza** el aviso.', ['Close your eyes.', "Don't close your eyes.", 'Please sit here.', "Don't sit here.", 'Bring your bag.'], [
            ['«Close your eyes», cierra los ojos: empieza con el verbo, hazlo.', [0], { 0: 'hazlo' }],
            ['Con «Don\'t» delante, la misma frase pide no hacerlo.', [1], { 1: 'no' }],
            ['«Don\'t» es «do not» junto y suena «dóunt».', [1]],
            ['«Please» es por favor: «Please sit here» sigue pidiendo hacerlo.', [2], { 2: 'hazlo' }],
            ['«Don\'t sit here» prohíbe sentarse en ese sitio.', [3], { 3: 'no' }],
            ['«Bring your bag», trae tu maleta: sin «Don\'t», es hazlo.', [4], { 4: 'hazlo' }],
          ], 'Si empieza con el verbo, hazlo. Si empieza con Don\'t, no lo hagas.'),
          toca('Toca los avisos que piden **hacer** algo.', [1, 3], ["Don't eat here.", 'Walk, please.', "Don't touch the box.", 'Read the rules. (reglas)'],
            'Mira la primera palabra de cada aviso.', 'Los que empiezan con el verbo piden hacerlo: walk y read.')],
      ],
      "Must y mustn't": [
        ['Paso a paso: cuatro clases de frase',
          mira('Cada frase hace una cosa: **manda**, **prohíbe**, **permite** o **informa**.', ['Dry your hands.', "You can't eat here.", 'You can sit on the grass.', 'The door is open.'], [
            ['Orden: empieza con el verbo. «Dry your hands», sécate las manos.', [0], { 0: 'orden' }],
            ['Prohibición: dice que no, con «can\'t», «mustn\'t» o «Don\'t».', [1], { 1: 'prohibición' }],
            ['Permiso: lleva «can» sin «not». «Grass» es el pasto.', [2], { 2: 'permiso' }],
            ['Información: cuenta cómo está algo y no pide nada.', [3], { 3: 'información' }],
            ['Pregúntate: ¿me manda, me frena, me deja o solo me cuenta?', [0, 1, 2, 3]],
          ], 'Verbo: orden. Can\'t: prohibición. Can: permiso. Solo describe: información.'),
          margen('¿Qué hace cada frase?', ['permiso', 'información', 'orden', 'prohibición'], [3, 2, 1, 0],
            ["You can't swim today.", 'Pay here.', 'The shop is closed.', 'You can use this chair. (usar)'],
            'Busca «can», «can\'t» o un verbo al comienzo.', 'No poder prohíbe, el verbo manda, describir informa y can permite.')],
      ],
      'Más difícil: letreros sin verbo': [
        ['Paso a paso: No y una acción',
          mDib(PROHIBIDOS, 'Muchos letreros juntan **No** con un verbo que termina en **-ing**.', { i: 0, r: '' }, [
            ['«No smoking» prohíbe fumar. Suena «nóu smóukin».', { i: 0, r: 'no fumar' }],
            ['«Smoke» pierde su «e» final y recibe «ing».', { i: 0, r: 'smoke: smoking' }],
            ['«No jumping» es no saltar: «jump» más «ing».', { i: 1, r: 'no saltar' }],
            ['«No swimming» es no nadar: la «m» se repite antes de «ing».', { i: 2, r: 'no nadar' }],
            ['«No eating» es no comer. La acción es la misma, ahora prohibida.', { i: 3, r: 'no comer' }],
          ], '«No» seguido de un verbo con -ing prohíbe esa acción.', 196),
          margen('Pon al margen qué prohíbe cada letrero.', ['no tocar', 'no hablar', 'no gritar'], [2, 0, 1], ['NO SHOUTING', 'NO TOUCHING', 'NO TALKING'],
            'Quita «ing» y reconoce el verbo.', 'Shouting es gritar, touching tocar y talking hablar.')],
        ['Paso a paso: leer un letrero completo',
          mDib(COMPLETOS, 'En un letrero, busca primero la **palabra que manda** y después el resto.', { i: 0, r: '' }, [
            ['«Wash your hands» empieza con un verbo: lávate las manos.', { i: 0, r: 'una orden' }],
            ['«You can sit here»: «can» permite, puedes sentarte aquí.', { i: 1, r: 'un permiso' }],
            ['«Players» son los jugadores y «early» es temprano.', { i: 2, r: 'quién y cuándo' }],
            ['«Must» obliga: los jugadores deben llegar temprano.', { i: 2, r: 'una obligación' }],
            ['«No eating»: el «No» prohíbe comer.', { i: 3, r: 'una prohibición' }],
            ['Palabras que mandan: un verbo, «can», «must», «No» o «Don\'t».', { i: 3, r: 'mira quién manda' }],
          ], 'Halla la palabra que manda (verbo, can, must, No) y luego traduce quién y qué.', 196),
          margen('Pon en cada letrero lo que quiere decir.', ['Puedes traer comida', 'Los visitantes deben esperar', 'Cierra la puerta', 'No empujes'], [3, 2, 0, 1],
            ['NO PUSHING', 'CLOSE THE DOOR', 'YOU CAN BRING FOOD', 'VISITORS MUST WAIT'], 'Empieza por la palabra que manda en cada uno.',
            'No prohíbe, el verbo ordena, can permite y must obliga.')],
        ['Paso a paso: completar una regla',
          mira('Para llenar el hueco, decide primero si la regla **permite**, **prohíbe** u **obliga**.', ['You ___ use this table. (se permite)', 'You ___ smoke here. (no se permite)', 'The door ___ be closed. (obligatorio)', '___ shout. (se prohíbe)'], [
            ['Si se permite, va «can»: puedes usar esta mesa.', [0], { 0: 'can' }],
            ['Si no se permite, va «can\'t»: aquí no puedes fumar.', [1], { 1: "can't" }],
            ['Si es obligatorio, va «must»: la puerta debe estar cerrada.', [2], { 2: 'must' }],
            ['Después de «must», «be» va así, sin cambiar: significa ser o estar.', [2]],
            ['Si se prohíbe y falta el comienzo, va «Don\'t»: no grites.', [3], { 3: "Don't" }],
          ], 'Permite: can. No permite: can\'t. Obliga: must. Prohibición al comienzo: Don\'t.'),
          margen('Escoge la palabra que le falta a cada regla.', ['can', "Don't", 'must', "can't"], [1, 2, 3, 0],
            ['___ push the chair. (se prohíbe)', 'Players ___ wear a uniform. (obligatorio)', 'You ___ eat in the library. (no se permite)', 'You ___ take this book. (se permite)'],
            'Lee primero lo que va entre paréntesis.', "Prohibir al comienzo: Don't; obligar: must; no poder: can't; permitir: can.")],
        ['Paso a paso: encontrar el permiso',
          mira('Si piden lo que **sí** se puede, busca «can» sin «not» ni «n\'t».', ['There are rules at the library.', "You can't eat at the tables.", 'You can use the computers.', 'Visitors must speak quietly.'], [
            ['«Rules» son reglas: la primera solo anuncia que las hay.', [0]],
            ['«Can\'t eat» es no puedes comer: no es un permiso.', [1], { 1: 'no' }],
            ['«Can use» es puedes usar los «computers», computadores: es un permiso.', [2], { 2: 'sí' }],
            ['«Speak quietly» es hablar en voz baja; con «must», es obligación.', [3], { 3: 'deber' }],
            ['«Can» y «can\'t» se parecen mucho: mira bien el final.', [1, 2]],
          ], 'El permiso lleva can sin n\'t; con n\'t es prohibición y con must, obligación.'),
          toca('Subraya lo que **sí** puedes hacer en este cine.', [2], ["You can't talk now.", 'You must turn off your phone.', 'You can eat popcorn. (crispetas)'],
            'Descarta la que niega y la que obliga.', 'La frase «You can eat popcorn» da permiso.')],
        ['Paso a paso: ¿en qué parte está la regla?',
          mira('En un texto largo, cada regla vive en **un párrafo**. Búscala por su palabra clave.', ['First, wash your hands before you eat.', "Don't touch the animals or other people's food.", "Children under six need an adult: hold hands.", 'The farm closes at five.'], [
            ['«Before» es antes de: lávate las manos antes de comer.', [0]],
            ['También verás «first», que quiere decir primero.', [0]],
            ['No toques los animales. «Other» quiere decir otro: «other people».', [1]],
            ['«Under six» son menores de seis, «need» es necesitar y «hold», tomar.', [2]],
            ['«Farm» es finca y «closes», cierra: cierra a las cinco.', [3]],
            ['Si ninguna oración habla de una regla, esa regla no está en el texto.', [0, 1, 2, 3]],
          ], 'Busca la palabra clave de la regla en cada párrafo; si no aparece, no está en el texto.'),
          margen('¿De qué habla cada párrafo?', ['la comida', 'el mapa', 'los zapatos'], [1, 2, 0],
            ['Read the map before you walk.', 'Leave your shoes at the door.', "Don't give (dar) food to the animals."],
            'Busca en cada oración una cosa que conozcas.', '«Map» es mapa, «shoes» zapatos y «food», comida.')],
        ['Paso a paso: lo dice, se deduce o no aparece',
          mira('Separa lo que está **escrito**, lo que **se deduce** y lo que **no aparece**.', [['The bakery is closed on Sunday.', 'It opens on Monday.'], 'The bakery is closed on Sunday.', "You can't buy bread there on Sunday.", 'The bread is very good.', ['there', 'dangerous', 'cold', 'red']], [
            ['Lee el texto: la panadería cierra el domingo y abre el lunes.', [0, 1], { 0: 'texto' }],
            ['Si la frase repite lo escrito, el texto la dice.', [2], { 1: 'lo dice' }],
            ['«No puedes comprar pan allí el domingo»: eso no está escrito.', [3]],
            ['Pero sale de que está cerrada: entonces se deduce.', [0, 3], { 2: 'se deduce' }],
            ['Nadie habla de si el pan es bueno: no aparece.', [4], { 3: 'no aparece' }],
            ['«There» es allí, «dangerous» peligroso, «cold» frío y «red», rojo.', [5, 6, 7, 8]],
          ], 'Escrito: lo dice. Sale de una pista: se deduce. Nadie habla de eso: no aparece.'),
          margen('«The park is closed today because (porque) there is a storm (tormenta).» Pon qué pasa con cada frase.', ['no aparece', 'lo dice', 'se deduce'], [2, 0, 1],
            ["You can't play there today.", 'The park has a lake. (lago)', 'The park is closed today.'],
            'Una repite el texto y otra sale de pensar qué pasa si está cerrado.', 'Cerrado significa que no se puede jugar; del lago no se habla; lo otro está escrito.')],
        ['Errores que quitan puntos',
          mira('Mira los **errores** más comunes en las reglas.', [["Don't to run.", "Don't run."], ['You can to sit.', 'You can sit.'], ['No smoke.', 'No smoking.'], ['can: no puedes', "can't: no puedes"], ['You must to pay.', 'You must pay.']], [
            ['Después de «Don\'t» el verbo va solo, sin «to».', [1], null, [0]],
            ['Lo mismo después de «can»: «You can sit».', [3], null, [2]],
            ['En un letrero con «No», el verbo lleva «ing».', [5], null, [4]],
            ['«Can» es puedes; para no puedes se dice «can\'t».', [7], null, [6]],
            ['«Must» tampoco lleva «to»: se dice «You must pay».', [9], null, [8]],
          ], "Don't, can y must van con el verbo solo; con No, el verbo lleva -ing."),
          toca('Toca las reglas que están **bien escritas**.', [0, 2], ["You mustn't shout.", "Don't to eat.", 'No parking.', 'You can to wait.'],
            'Fíjate si sobra la palabra «to».', "«You mustn't shout» y «No parking» están bien.")],
      ],
    },
    practica: {
      'Paso a paso: ¿hazlo o no lo hagas?': ['genero-o-cita'],
      'Paso a paso: cuatro clases de frase': ['pinta-tipos'],
      'Paso a paso: leer un letrero completo': ['portadas'],
      'Paso a paso: completar una regla': ['llena-hueco'],
      'Paso a paso: encontrar el permiso': ['subraya-rasgo'],
      'Paso a paso: ¿en qué parte está la regla?': ['sella-parrafo'],
      'Paso a paso: lo dice, se deduce o no aparece': ['dice-deduce'],
    },
    cierre: "Verbos, órdenes, don't, can, must, letreros con No y cómo leer las reglas de un lugar.",
  });
}
;
//#archivo js/explora-det-icf-en-dialogos.js
// Lecciones muy detalladas del mundo «icf-en-dialogos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cómo se contesta en cada situación, en español y con
// la frase inglesa a la vista; los ejercicios van intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Everyday replies
  xpDetalla('icf-en-dialogos-1', {
    antes: [
      ['Desde cero: saludar y pedir paso',
        mira('Empecemos desde cero. Una **conversación** es un ir y venir: alguien dice algo y otro **contesta**.', [['Hello!', 'Good morning!'], ['How are you?'], ['Fine, thanks.', 'Not very well.'], ['Excuse me.', 'Don’t worry.'], ['Of course.', 'Thank you.'], ['Finally,']], [
          ['«Hello» es hola y «good morning», buenos días.', [0, 1]],
          ['«How are you?» quiere decir: ¿cómo estás?', [2]],
          ['«Fine, thanks» es bien, gracias; «not very well», no muy bien.', [3, 4]],
          ['«Excuse me», disculpe, se dice antes de preguntarle algo a alguien.', [5]],
          ['«Don’t worry» es no te preocupes.', [6]],
          ['«Of course» es claro que sí, y «thank you», gracias.', [7, 8]],
          ['«Finally» quiere decir finalmente: el último paso de una historia.', [9]],
        ], 'hello hola, how are you cómo estás, excuse me disculpe, don’t worry no te preocupes.'),
        toca('Un amigo dañó sin querer tu lápiz y te pide perdón. Toca cómo lo **tranquilizas**.', [1], ['Excuse me.', 'Don’t worry.', 'Good morning!', 'How are you?'],
          'Busca la que le quita la preocupación.', 'Con «don’t worry» le dices que no se preocupe.')],
      ['Desde cero: el paradero y el colegio',
        mira('Estas son las **cosas** de la historia de esta lección. Léelas despacio.', [['bus stop', 'umbrella', 'rain'], ['shoes', 'wet', 'dry'], ['test', 'subject', 'teacher'], ['notebook', 'key', 'student'], ['week', 'class', 'room'], ['full', 'late', 'early'], ['new', 'nervous', 'across the street']], [
          ['«Bus stop» es paradero, «umbrella», sombrilla, y «rain», lluvia o llover.', [0, 1, 2]],
          ['«Shoes» son zapatos, «wet», mojado, y «dry», seco.', [3, 4, 5]],
          ['«Test» es una prueba, «subject», la materia, y «teacher», quien enseña.', [6, 7, 8]],
          ['«Notebook» es cuaderno, «key», llave, y «student», estudiante.', [9, 10, 11]],
          ['«Week» es semana, «class», clase, y «room», salón o espacio libre.', [12, 13, 14]],
          ['«Full» es lleno, «late», tarde o retrasado, y «early», temprano.', [15, 16, 17]],
          ['«New» es nuevo, «nervous», nervioso, y «across the street», al otro lado de la calle.', [18, 19, 20]],
        ], 'umbrella sombrilla, wet mojado, subject materia, full lleno, late tarde, early temprano.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['mojado', 'materia', 'llave', 'sombrilla'], [2, 3, 0, 1],
          ['key', 'umbrella', 'wet', 'subject'], 'Piensa cuáles son objetos y cuál dice cómo quedó algo con la lluvia.',
          'key llave, umbrella sombrilla, wet mojado y subject materia.')],
      ['Desde cero: las acciones de la mañana',
        mira('Y estos son los **verbos**, o sea lo que hacen las personas de la historia.', [['forget', 'forgot'], ['remember', 'study', 'start'], ['wait', 'arrive', 'need'], ['run', 'come', 'take'], ['sit', 'stand', 'get off'], ['open', 'laugh', 'stop'], ['help', 'thank', 'leave']], [
          ['«Forget» es olvidar y su pasado es «forgot», olvidó.', [0, 1]],
          ['«Remember» es recordar, «study», estudiar, y «start», empezar.', [2, 3, 4]],
          ['«Wait» es esperar, «arrive», llegar, y «need», necesitar.', [5, 6, 7]],
          ['«Run» es correr, «come», venir, y «take», tomar o demorarse.', [8, 9, 10]],
          ['«Sit» es sentarse, «stand», estar de pie, y «get off», bajarse del bus.', [11, 12, 13]],
          ['«Open» es abrir, «laugh», reírse, y «stop», parar.', [14, 15, 16]],
          ['«Help» es ayudar, «thank», dar las gracias, y «leave», salir de un lugar.', [17, 18, 19]],
        ], 'forget olvidar, wait esperar, stand estar de pie, get off bajarse, take demorarse.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['olvidar', 'estar de pie', 'bajarse', 'empezar'], [2, 0, 3, 1],
          ['get off', 'forget', 'start', 'stand'], 'Imagina cada acción en el bus o antes de la prueba.',
          'get off bajarse, forget olvidar, start empezar y stand estar de pie.')],
      ['Desde cero: decir la hora',
        mira('En los diálogos preguntan mucho por la **hora**. Se dice distinto que en español.', [['five o’clock'], ['half past two'], ['ten to nine'], ['at noon', 'at night'], ['minutes', 'hours', 'about'], ['at last', 'on time'], ['What time is it?']], [
          ['«O’clock» marca la hora en punto: «five o’clock», las cinco.', [0]],
          ['«Half past two» es media hora pasadas las dos: las 2:30.', [1]],
          ['«Ten to nine» es diez para las nueve, o sea las 8:50.', [2]],
          ['«At» es a: «at noon», al mediodía, y «at night», de noche.', [3, 4]],
          ['«Minutes» son minutos, «hours», horas, y «about», más o menos.', [5, 6, 7]],
          ['«At last» es por fin, y «on time», a la hora justa.', [8, 9]],
          ['«What time is it?» pregunta: ¿qué hora es?', [10]],
        ], 'O’clock: en punto. Half past: y media. Ten to: diez para. About: más o menos.'),
        margen('Pon al margen la hora que dice cada frase.', ['3:30', '3:50', '9:00'], [2, 0, 1],
          ['nine o’clock', 'half past three', 'ten to four'], 'Mira si la frase dice en punto, media o minutos que faltan.',
          'Las 9:00, las 3:30 y diez para las cuatro, que son las 3:50.')],
    ],
    luego: {
      'El auxiliar se repite': [
        ['Paso a paso: qué clase de dato piden',
          mira('Las **primeras palabras** de la pregunta dicen qué dato debe traer la respuesta.', [['What time is lunch?', 'At half past twelve.'], ['How long is the trip?', 'Three days.'], ['Which bag is yours?', 'The blue one.'], ['Does the shop sell milk?', 'Yes, it does.']], [
            ['«What time» pide una hora: la respuesta suena a reloj.', [0, 1], { 0: 'hora' }],
            ['«How long» pide duración: cuánto tiempo toma algo.', [2, 3], { 1: 'duración' }],
            ['«Which» es cuál: pide escoger una cosa entre varias.', [4], { 2: 'escoger' }],
            ['«The blue one» es la azul: «one» evita repetir «bag».', [5, 4]],
            ['«Yours» quiere decir la tuya o el tuyo.', [4]],
            ['Si empieza con «Does», se responde sí o no, repitiendo «does».', [6, 7], { 3: 'sí o no' }],
            ['Antes de responder, di en español qué dato te están pidiendo.', [0, 2, 4, 6]],
          ], 'What time: hora. How long: duración. Which: cuál. Does: sí o no, con does.'),
          margen('Pon al margen la respuesta de cada pregunta.', ['At six.', 'Two weeks.', 'The small one.', 'No, he doesn’t.'], [1, 3, 0, 2],
            ['How long is the course?', 'Does Pedro drive?', 'What time is dinner?', 'Which house is yours?'], 'Nombra en cada pregunta el dato: tiempo que dura, sí o no, hora o elección.',
            'La duración son dos semanas, «does» pide sí o no, la hora es a las seis y la casa, la pequeña.')],
        ['Paso a paso: invitar o pedir un favor',
          mira('Algunas preguntas **invitan** a hacer algo; otras **piden ayuda**.', [['Why don’t you stay?'], ['Let’s play cards.'], ['Would you like to dance?'], ['Can you carry this?'], ['Could you speak slowly?']], [
            ['«Why don’t you stay?», ¿por qué no te quedas?, es una invitación.', [0], { 0: 'invitation' }],
            ['«Let’s», que junta «let us», propone: juguemos cartas.', [1], { 1: 'invitation' }],
            ['«Would you like to dance?», ¿te gustaría bailar?, también invita.', [2], { 2: 'invitation' }],
            ['«Can you carry this?», ¿puedes cargar esto?, pide ayuda.', [3], { 3: 'request' }],
            ['«Could you speak slowly?» pide con más suavidad que hables despacio.', [4], { 4: 'request' }],
            ['«Invitation» es invitación y «request for help», pedido de ayuda.', [0, 3]],
            ['Pregunta clave: ¿ofrece un plan o necesita que le hagan algo?', [2, 4]],
          ], 'Why don’t you, let’s y would you like invitan; can you y could you piden un favor.'),
          margen('Pon al margen qué hace cada frase.', ['invitation', 'request for help'], [1, 0],
            ['Could you lend (prestar) me a ruler?', 'Why don’t you join (unirte a) our team?'], 'Mira cómo empieza cada una y quién gana con lo que se pide.',
            'Prestar una regla es un favor; unirse al equipo es una invitación.')],
        ['Paso a paso: quién está hablando',
          mira('En una historia, las **comillas** encierran lo que se dice. Falta saber **quién** lo dice.', [['“I’m hungry,” says Rosa.'], ['“Me too,” answers Juan.'], ['“Do you have bread?” asks Rosa.'], ['Juan smiles. “Here you are.”']], [
            ['Las comillas muestran las palabras exactas que alguien pronuncia.', [0]],
            ['Detrás va el verbo de decir y el nombre: «says Rosa», dice Rosa.', [0], { 0: 'Rosa' }],
            ['«Answers» es contesta: ahora habla Juan.', [1], { 1: 'Juan' }],
            ['«Asks» es pregunta: vuelve a hablar Rosa.', [2], { 2: 'Rosa' }],
            ['Sin verbo de decir, mira quién actúa justo antes de las comillas.', [3], { 3: 'Juan' }],
            ['«Me too» es yo también y «here you are», aquí tienes.', [1, 3]],
          ], 'Busca says, asks o answers junto a las comillas: el nombre de al lado es quien habla.'),
          margen('«“Stop!” says Clara. “Sure,” answers the driver (conductor). Mario waves: “Bye!”» ¿Quién la dice?', ['Mario', 'Clara', 'the driver'], [2, 0, 1],
            ['“Sure.”', '“Bye!”', '“Stop!”'], 'Vuelve al texto y busca el nombre pegado a cada frase.',
            'Clara pide parar, el conductor acepta y Mario se despide.')],
      ],
      'La trampa de la palabra repetida': [
        ['Paso a paso: él, ella y la cosa',
          mira('**He**, **she** e **it** reemplazan nombres. Hay que saber **a quién** o **a qué**.', [['Camilo', 'has', 'a kite.'], ['Rita', 'has', 'a ball.'], ['He', 'flies', 'it.'], ['She', 'kicks', 'it.']], [
            ['«He» es un hombre o un niño: aquí, Camilo.', [6, 0]],
            ['«Flies» es hace volar. ¿Qué vuela? La cometa, «kite».', [7, 2]],
            ['Entonces «it», en esa línea, es la cometa.', [8, 2]],
            ['«She» es Rita, y «kicks» quiere decir patea.', [9, 10, 3]],
            ['Lo que se patea es el balón: ahí «it» es «a ball».', [11, 5]],
            ['La acción te dice cuál de las cosas puede ser «it».', [7, 10]],
          ], 'He y she son personas; it es una cosa: escoge la que encaja con la acción.'),
          toca('«Hugo has a chair and a guitar. He plays it.» Toca lo que es **it**.', [2], ['Hugo', 'a chair', 'a guitar'],
            'Mira con cuál cosa tiene sentido la acción.', 'Lo que se toca como música es la guitarra.')],
        ['Paso a paso: buscar por el comienzo',
          mira('Para saber **en qué párrafo** buscar, lee solo el **comienzo** de cada uno.', [['Marta is at the market.'], ['She talks with a seller about prices.'], ['The street is very noisy.'], ['At noon she goes home.']], [
            ['«Where is Marta?», ¿dónde está?: «at the market», en el mercado.', [0], { 0: 'lugar' }],
            ['«What do they talk about?», ¿de qué hablan?: de «prices», precios.', [1], { 1: 'tema' }],
            ['«Why» es por qué: pide un motivo.', [2]],
            ['«Why can’t she hear?», ¿por qué no oye?: «noisy», ruidoso, en el tercero.', [2], { 2: 'ruido' }],
            ['«When does she leave?», ¿cuándo se va?: el cuarto, que trae la hora.', [3], { 3: 'hora' }],
            ['Si dudas, busca una palabra del mismo tema, aunque no sea la idéntica.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y une su tema con el comienzo de un párrafo.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['What game do they play?', 'Who arrives late?', 'Where is Julián?'], [2, 0, 1],
            ['Julián is in the park.', 'His friends start a basketball match.', 'His cousin comes after the others.'], 'Piensa qué pide cada pregunta: un juego, una persona o un lugar.',
            'El lugar está en el uno, el juego en el dos y quién llega tarde en el tres.')],
        ['Paso a paso: otra forma de decirlo',
          mira('Para reemplazar una palabra, **prueba cada opción** dentro de la oración.', [['I am', 'glad', 'to see you.'], ['happy', 'angry'], ['Please', 'shut', 'the window.'], ['close', 'paint'], ['huge', '=', 'enormous']], [
            ['La pregunta es: ¿la opción cuenta la misma escena?', [1, 6]],
            ['«Glad» es contento, como «happy»; «huge» y «enormous», enorme.', [1, 3, 10, 12]],
            ['«Angry», bravo, voltea la idea: se tacha.', [], undefined, [4]],
            ['«Shut» es cerrar, y «close», como acción, también.', [6, 8]],
            ['«Paint» es pintar: es otra acción y no sirve.', [], undefined, [9]],
            ['El reemplazo puede tener varias palabras, no solamente una.', [1]],
            ['Y debe contar el mismo tiempo que la palabra que cambia.', [3, 8]],
          ], 'Sirve la opción que deja la oración con la misma idea, aunque use más palabras.'),
          toca('«Marta has a huge bag.» Toca lo que dice **lo mismo** que «huge».', [1], ['very small', 'very big', 'very old'],
            '«Huge» habla del tamaño: decide hacia qué lado.', '«Huge» es enorme, o sea muy grande.')],
        ['Paso a paso: lo contrario',
          mira('Muchas frases **falsas** dicen justo lo **contrario** de lo que cuenta el texto.', [['The café is closed today.'], ['The soup was cold.'], ['“The café is open.”'], ['“The soup was hot.”']], [
            ['Las frases entre comillas son las falsas: busca la prueba.', [2, 3]],
            ['La primera dice que el café está abierto, «open».', [2]],
            ['El texto dice «closed», cerrado: esa es la prueba.', [0], { 0: 'prueba' }, [2]],
            ['La segunda dice que la sopa estaba caliente, «hot».', [3]],
            ['El texto dice «cold», fría: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['Parejas contrarias: «open» y «closed», «hot» y «cold», «near» y «far».', [0, 1]],
          ], 'Busca la oración del mismo tema y mira si trae la palabra contraria.'),
          toca('Es falso que «Pablo is sad (triste)». Toca la oración que lo **desmiente**.', [1], ['Pablo has a dog.', 'Pablo is smiling (sonriendo) and happy.', 'Pablo lives near me.'],
            'Busca la que habla de cómo se siente.', 'Si sonríe y está feliz, no está triste.')],
        ['Errores que quitan puntos al contestar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['How long is it? — At five.', '— About an hour.'], ['Does she cook? — Yes, she is.', '— Yes, she does.'], ['Are you ready? — Yes, I do.', '— Yes, I am.'], ['Where is it? — On Monday.', '— On the table.'], ['What time is it? — It is a clock.', '— It is two o’clock.']], [
            ['«How long» pide duración: una hora de reloj no responde.', [1], undefined, [0]],
            ['La pregunta usa «does»: la respuesta también.', [3], undefined, [2]],
            ['«Are you…?» se contesta con «am», no con «do».', [5], undefined, [4]],
            ['«Where» pide un lugar, no un día.', [7], undefined, [6]],
            ['«What time» pide la hora; «clock», reloj, solo repite la idea.', [9], undefined, [8]],
            ['Mira la primera palabra y el auxiliar antes de escoger.', [1, 3, 5, 7, 9]],
          ], 'Responde el dato que se pide y usa el mismo auxiliar de la pregunta.'),
          toca('Toca los **dos** diálogos bien contestados.', [1, 2], ['Can you swim? — Yes, I do.', 'Can you swim? — Yes, I can.', 'Is he here? — No, he isn’t.', 'Is he here? — No, he doesn’t.'],
            'Compara el primer verbo de la pregunta con el de la respuesta.', '«Can» se contesta con «can» e «is» con «isn’t».')],
      ],
    },
    practica: {
      'Paso a paso: qué clase de dato piden': ['voz-de-la-fuente'],
      'Paso a paso: invitar o pedir un favor': ['genero-o-cita'],
      'Paso a paso: quién está hablando': ['pinta-voces'],
      'Paso a paso: él, ella y la cosa': ['tira-referente'],
      'Paso a paso: buscar por el comienzo': ['donde-mirar'],
      'Paso a paso: otra forma de decirlo': ['cambia-palabra'],
      'Paso a paso: lo contrario': ['descarta-prueba'],
    },
    cierre: 'Mira cómo empieza la pregunta, qué dato pide y qué auxiliar usa; luego contesta como una persona.',
  });

  // ============================================================================================================ 2 · Polite answers
  xpDetalla('icf-en-dialogos-2', {
    antes: [
      ['Desde cero: la tienda de ropa',
        mira('Empecemos desde cero con las **cosas** y la **gente** de una tienda de ropa.', [['shop', 'boss', 'rule'], ['customer', 'tourist', 'boy'], ['shirt', 'boots', 'jacket'], ['hole', 'pair', 'photo'], ['money', 'price', 'dollars'], ['Saturday', 'afternoon', 'exam']], [
          ['«Shop» es tienda, «boss», jefe, y «rule», regla o norma.', [0, 1, 2]],
          ['«Customer» es cliente, «tourist», turista, y «boy», muchacho.', [3, 4, 5]],
          ['«Shirt» es camisa, «boots», botas, y «jacket», chaqueta.', [6, 7, 8]],
          ['«Hole» es hueco o roto, «pair», par, y «photo», foto.', [9, 10, 11]],
          ['«Money» es plata, «price», precio, y «dollars», dólares.', [12, 13, 14]],
          ['«Saturday» es sábado, «afternoon», tarde, y «exam», examen.', [15, 16, 17]],
        ], 'shop tienda, boss jefe, rule regla, customer cliente, hole hueco, price precio.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['jefe', 'cliente', 'regla', 'hueco'], [2, 3, 0, 1],
          ['rule', 'hole', 'boss', 'customer'], 'Separa primero las que son personas.',
          'rule regla, hole hueco, boss jefe y customer cliente.')],
      ['Desde cero: lo que pasa en la tienda',
        mira('Ahora los **verbos**: lo que hacen quien vende y quien compra.', [['work', 'cost', 'forget'], ['remember', 'speak', 'expect'], ['show', 'buy', 'smile'], ['arrive', 'close', 'think'], ['follow', 'take a photo', 'get'], ['go home', 'come in', 'answer']], [
          ['«Work» es trabajar, «cost», costar, y «forget», olvidar.', [0, 1, 2]],
          ['«Remember» es recordar, «speak», hablar, y «expect», contar con que algo pase.', [3, 4, 5]],
          ['«Show» es mostrar, «buy», comprar, y «smile», sonreír.', [6, 7, 8]],
          ['«Arrive» es llegar, «close», cerrar, y «think», pensar.', [9, 10, 11]],
          ['«Follow» es seguir o cumplir, «take a photo», tomar una foto, y «get», conseguir.', [12, 13, 14]],
          ['«Go home» es irse a casa, «come in», entrar, y «answer», contestar.', [15, 16, 17]],
        ], 'expect contar con que pase, show mostrar, follow cumplir, get conseguir.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['mostrar', 'contar con que pase', 'cumplir'], [1, 2, 0],
          ['expect', 'follow', 'show'], 'Piensa en una regla, en una sorpresa y en una vitrina.',
          'expect contar con que pase, follow cumplir y show mostrar.')],
      ['Desde cero: cómo se siente o cómo es',
        mira('Estas palabras dicen **cómo está** alguien o **cómo es** algo.', [['angry', 'soft', 'softer'], ['expensive', 'cheap', 'a bit'], ['tiring', 'nice', 'strange'], ['kind', 'polite', 'broken'], ['foreign', 'robbery', 'hungry'], ['annoyed', 'high', 'exhausting']], [
          ['«Angry» es bravo; «soft», suave, y «softer», más suave.', [0, 1, 2]],
          ['«Expensive» es caro, «cheap», barato, y «a bit», un poco.', [3, 4, 5]],
          ['«Tiring» es cansón, que cansa; «nice», agradable, y «strange», raro.', [6, 7, 8]],
          ['«Kind» es amable, «polite», cortés, y «broken», roto o dañado.', [9, 10, 11]],
          ['«Foreign» es extranjero, «robbery», robo, y «hungry», con hambre.', [12, 13, 14]],
          ['«Annoyed» es molesto, «high», alto, y «exhausting», que deja sin fuerzas.', [15, 16, 17]],
        ], 'angry bravo, hungry con hambre, expensive caro, strange raro, kind amable.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['amable', 'raro', 'suave', 'extranjero'], [1, 2, 3, 0],
          ['strange', 'soft', 'foreign', 'kind'], 'Piensa en cómo trata alguien, en una voz y en un visitante.',
          'strange raro, soft suave, foreign extranjero y kind amable.')],
    ],
    luego: {
      'Do you mind?': [
        ['Paso a paso: ofrecer, pedir permiso o rechazar',
          mira('Pregunta **quién** va a hacer la acción y **qué busca** la frase.', [['Would you like a chair?'], ['Can I get you a taxi?'], ['May I sit down?'], ['Do you mind if I turn on the fan?'], ['I’d love to, but I’m busy.']], [
            ['«Would you like a chair?» ofrece algo: ¿quieres una silla?', [0], { 0: 'offers' }],
            ['«Can I get you…?» también ofrece: ¿te consigo un taxi?', [1], { 1: 'offers' }],
            ['«May I sit down?» pide permiso para algo que voy a hacer yo.', [2], { 2: 'permission' }],
            ['«Do you mind if I…?» pide permiso: ¿te molesta si prendo el ventilador?', [3], { 3: 'permission' }],
            ['«I’d love to, but…» rechaza con cariño: me encantaría, pero estoy ocupado.', [4], { 4: 'refuses' }],
            ['«Offers» es ofrece, «asks permission», pide permiso, y «refuses», rechaza.', [0, 2, 4]],
            ['Ojo: «Can I get you» da algo al otro; «Can I sit» pide para mí.', [1, 2]],
          ], 'Ofrecer es dar algo al otro; pedir permiso es querer hacer algo yo; rechazar es decir que no.'),
          margen('Pon al margen qué hace cada frase.', ['offers', 'asks permission', 'refuses'], [1, 2, 0],
            ['May I try these on (medírmelos)?', 'Sorry, I can’t. I’m working.', 'Would you like some help?'], 'En cada una pregunta quién haría algo y si lo acepta.',
            'Probarse algo pide permiso, «I can’t» rechaza y «would you like» ofrece.')],
        ['Paso a paso: la respuesta dice sí o no',
          mira('Una respuesta cortés rara vez dice solo **sí** o **no**. Hay que leerla completa.', [['May I borrow a chair?', 'Sure.'], ['Do you mind if I sing?', 'No, of course not.'], ['Is there a free table?', 'I’m afraid we’re full.'], ['Can you come?', 'I wish I could, but I’m ill.']], [
            ['«Borrow» es pedir prestado; «Sure» es claro: la respuesta es sí.', [0, 1], { 0: 'sí' }],
            ['Con «Do you mind», decir «no» significa: no me molesta, hazlo.', [2, 3], { 1: 'sí' }],
            ['«I’m afraid» aquí no habla de miedo: suaviza una mala noticia.', [5]],
            ['«We’re full», estamos llenos: no hay mesa, es un no.', [4, 5], { 2: 'no' }],
            ['«I wish I could» es ojalá pudiera, «ill», enfermo; tras «but» va el motivo.', [6, 7], { 3: 'no' }],
            ['«Says yes» es dice que sí; «says no», dice que no.', [1, 5]],
          ], 'Sure y of course not aceptan; I’m afraid y but suelen anunciar un no.'),
          margen('Pon al margen si la respuesta dice sí o no.', ['says yes', 'says no'], [1, 0],
            ['Can I pay later? — I’m sorry, you can’t.', 'May I wait inside? — Please do (adelante).'], 'Lee la respuesta entera y mira si deja o no deja.',
            '«You can’t» niega; «please do» invita a hacerlo.')],
      ],
      'Quejas, gracias y disculpas': [
        ['Paso a paso: la situación y su respuesta',
          mira('Antes de contestar, **nombra la situación**: gracias, un reto, una queja o un permiso.', [['Thanks for the ride!', 'My pleasure.'], ['I’m going to sing on stage tonight.', 'Good luck!'], ['This soup has a fly!', 'I’m very sorry.'], ['May I open the window?', 'Sure.']], [
            ['Agradece que lo llevaron, «ride»: «My pleasure» es con mucho gusto.', [0, 1], { 0: 'gracias' }],
            ['Va a cantar en un escenario, «stage»: «Good luck» es buena suerte.', [2, 3], { 1: 'reto' }],
            ['Una mosca, «fly», en la sopa es una queja: se pide disculpa.', [4, 5], { 2: 'queja' }],
            ['Pide abrir la ventana: «Sure» le da permiso.', [6, 7], { 3: 'permiso' }],
            ['«Thank you for…» agradece; «You’re welcome», de nada, lo responde.', [0]],
            ['«Good luck» se dice antes de algo difícil, no después.', [3]],
          ], 'Gracias: my pleasure. Reto: good luck. Queja: sorry. Permiso: sure.'),
          margen('Pon al margen la respuesta de cada frase.', ['Good luck!', 'I’m sorry about that.', 'My pleasure.'], [2, 0, 1],
            ['Thanks for the cake!', 'Tomorrow I play the final.', 'My food is cold!'], 'Di en español qué hace la persona: agradece, avisa o se queja.',
            'Las gracias, «my pleasure»; la final, «good luck»; la queja, una disculpa.')],
        ['Paso a paso: qué hace cada párrafo',
          mira('Cada párrafo de una historia **hace un trabajo**: presentar, contar un caso o cerrar.', [['Our library asks everyone to speak softly.'], ['A little girl cried because she lost a book.'], ['Then an old man wanted a newspaper.'], ['Mrs. Lara said bye and went home.']], [
            ['El primero presenta cómo portarse en la biblioteca, «library».', [0], { 0: 'presenta' }],
            ['El segundo cuenta un caso: «a sad child», una niña triste.', [1], { 1: 'caso' }],
            ['El tercero trae a otra persona: «an old reader», un lector mayor.', [2], { 2: 'caso' }],
            ['El último es la despedida, «the goodbye»: ahí se cierra.', [3], { 3: 'cierre' }],
            ['«Presents» es presenta, y «a question about…», una pregunta sobre algo.', [0]],
            ['Una etiqueta sobre algo que no pasa en ningún párrafo, sobra.', [0, 1, 2, 3]],
          ], 'Resume cada párrafo con pocas palabras y busca la etiqueta que diga lo mismo.'),
          margen('Pon al margen qué hace cada parte del viaje.', ['the arrival (la llegada)', 'the start (el comienzo)', 'a problem', 'a wedding (boda)'], [1, 2, 0],
            ['We left Cali early.', 'Then the bus broke down (se varó).', 'At night we reached (llegamos a) Pasto.'], 'Pregunta qué momento del viaje cuenta cada línea.',
            'Salir es el comienzo, vararse es un problema y llegar es la llegada.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de una pista o **no aparecer**.', [['Mr. Gil has a small bakery.'], ['This morning he sang and whistled while he worked.'], ['“He has a bakery.”', '“He is in a good mood.”', '“He is forty years old.”']], [
            ['«Bakery» es panadería. Lee primero lo que está escrito.', [0]],
            ['La primera frase está en el texto: «it says so», así lo dice.', [2, 0], { 0: 'escrito' }],
            ['Cantó y silbó, «whistled», mientras trabajaba.', [1]],
            ['Que está de buen ánimo, «in a good mood», se deduce: «you can deduce it».', [3, 1], { 1: 'pista' }],
            ['Nadie cuenta su edad: «it does not say», no lo dice.', [4]],
            ['Las acciones y el tono de voz son pistas de cómo se siente alguien.', [1]],
          ], 'Escrito: it says so. Sale de una pista: you can deduce it. Sin pistas: it does not say.'),
          margen('«Nina yawns (bosteza) and closes her eyes in class.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['Nina is sleepy (tiene sueño).', 'Nina has a brother.', 'Nina closes her eyes.'], 'Compara cada frase con lo escrito y con las pistas.',
            'Cerrar los ojos está escrito; el sueño se deduce; del hermano no se habla.')],
        ['Paso a paso: otra palabra, misma idea',
          mira('Cambiar una palabra está bien si la oración **sigue contando lo mismo**.', [['The puppy is', 'tiny.'], ['very small', 'very strong'], ['The room is', 'quiet.'], ['quite', 'calm']], [
            ['«Tiny» es diminuto: busca una opción que diga lo mismo.', [1]],
            ['«Very small», muy pequeño, cuenta lo mismo.', [2, 1]],
            ['«Very strong» es muy fuerte: es otra idea.', [], undefined, [3]],
            ['«Quiet», tranquilo, se parece en la forma a «quite», bastante.', [5, 6]],
            ['No te guíes por la forma: sirve «calm», tranquilo.', [7, 5], undefined, [6]],
            ['Prueba la opción en la oración completa antes de decidir.', [4, 7]],
          ], 'Escoge por el sentido, no porque las palabras se parezcan.'),
          toca('«The test was easy.» Toca la que dice **lo mismo**.', [0], ['It was not difficult.', 'It was not easy.', 'It was very expensive.'],
            'Piensa en contrarios: qué no fue la prueba.', 'Si fue fácil, no fue difícil.')],
        ['Paso a paso: la prueba que desmiente',
          mira('La frase falsa **cambia un detalle**: la cosa, el lugar, la cantidad o el deseo.', [['Eva wants to visit the museum.'], ['She pays with her card.'], ['“Eva wants to visit the zoo.”'], ['“She pays in cash.”']], [
            ['La primera falsa cambió el lugar: habla del zoológico, «zoo».', [2]],
            ['El texto dice «the museum»: queda desmentida.', [0], { 0: 'prueba' }, [2]],
            ['«Cash» es efectivo: billetes y monedas.', [3]],
            ['Ella paga con tarjeta, «card»: la otra frase también es falsa.', [1], { 1: 'prueba' }, [3]],
            ['La prueba es una sola oración: la que habla del mismo detalle.', [0, 1]],
          ], 'Halla el detalle cambiado y la oración del texto que dice lo correcto.'),
          toca('Es falso que «Tom works in the morning». Toca la oración que lo **desmiente**.', [1], ['Tom works at a bakery.', 'He starts at nine at night.', 'He likes warm bread.'],
            'Busca la que habla de a qué hora trabaja.', 'Si empieza a las nueve de la noche, no trabaja de mañana.')],
        ['Errores que quitan puntos al ser cortés',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“Do you mind?” — “Yes, go ahead.”', '— “No, go ahead.”'], ['“Some tea?” — “Yes, I like.”', '— “Yes, please.”'], ['“Thank you!” — “Please.”', '— “You’re welcome.”'], ['“I’m so sorry!” — “You’re welcome.”', '— “That’s OK.”'], ['You step on someone’s foot: “Thank you.”', '“Sorry!”']], [
            ['«Yes, go ahead» se contradice: «yes» dice que sí molesta.', [1], undefined, [0]],
            ['A «Some tea?» se contesta «Yes, please», no «Yes, I like».', [3], undefined, [2]],
            ['«Please» sirve para pedir; a las gracias, «You’re welcome».', [5], undefined, [4]],
            ['A una disculpa se tranquiliza: «That’s OK», está bien.', [7], undefined, [6]],
            ['Si pisas a alguien, «step on», lo que va es «Sorry».', [9], undefined, [8]],
            ['«No problem», sin problema, sirve ante unas gracias o una disculpa.', [5, 7]],
          ], 'Cada situación tiene su fórmula: no cruces la de las gracias con la de la disculpa.'),
          toca('Toca los **dos** intercambios bien contestados.', [0, 2], ['“Thanks!” — “My pleasure.”', '“Thanks!” — “Yes, please.”', '“Some bread?” — “No, thanks.”', '“Some bread?” — “You’re welcome.”'],
            'Di qué pasa en cada uno: unas gracias o un ofrecimiento.', 'A las gracias, «my pleasure»; a un ofrecimiento, «no, thanks».')],
      ],
    },
    practica: {
      'Paso a paso: ofrecer, pedir permiso o rechazar': ['pinta-tipos'],
      'Paso a paso: la respuesta dice sí o no': ['genero-o-cita'],
      'Paso a paso: la situación y su respuesta': ['voz-de-la-fuente'],
      'Paso a paso: qué hace cada párrafo': ['mapa-margen'],
      'Paso a paso: dicho, deducido o ausente': ['dice-deduce'],
      'Paso a paso: otra palabra, misma idea': ['cambia-palabra'],
      'Paso a paso: la prueba que desmiente': ['descarta-prueba'],
    },
    cierre: 'Nombra la situación, mira quién hace la acción y escoge la fórmula amable que le toca.',
  });

  // ============================================================================================================ 3 · Feelings and plans
  xpDetalla('icf-en-dialogos-3', {
    antes: [
      ['Desde cero: un viaje del curso',
        mira('Empecemos desde cero con las **cosas** de un paseo que organiza un curso.', [['class', 'trip', 'desert'], ['meeting', 'plane', 'bus'], ['money', 'family', 'fair'], ['food', 'juice', 'ticket'], ['speaker', 'pillow', 'museum'], ['floor', 'silence', 'month']], [
          ['«Class» es el curso o la clase, «trip», viaje, y «desert», desierto.', [0, 1, 2]],
          ['«Meeting» es reunión, «plane», avión, y «bus», bus.', [3, 4, 5]],
          ['«Money» es plata, «family», familia, y «fair», feria.', [6, 7, 8]],
          ['«Food» es comida, «juice», jugo, y «ticket», pasaje o boleta.', [9, 10, 11]],
          ['«Speaker» es parlante, «pillow», almohada, y «museum», museo.', [12, 13, 14]],
          ['«Floor» es piso, «silence», silencio, y «month», mes.', [15, 16, 17]],
        ], 'trip viaje, meeting reunión, plane avión, fair feria, pillow almohada.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['reunión', 'feria', 'almohada', 'avión'], [3, 2, 0, 1],
          ['plane', 'pillow', 'meeting', 'fair'], 'Piensa cuál vuela y cuál se usa para dormir.',
          'plane avión, pillow almohada, meeting reunión y fair feria.')],
      ['Desde cero: las acciones del plan',
        mira('Los **verbos** para hacer planes. Al final, tres pasados que cambian mucho.', [['dream', 'decide', 'listen'], ['agree', 'answer', 'suggest'], ['fly', 'pay', 'sell'], ['count', 'sing', 'laugh'], ['leave', 'bring', 'visit'], ['say → said', 'sell → sold', 'think → thought']], [
          ['«Dream» es soñar, «decide», decidir, y «listen», escuchar.', [0, 1, 2]],
          ['«Agree» es estar de acuerdo, «answer», contestar, y «suggest», proponer.', [3, 4, 5]],
          ['«Fly» es volar o ir en avión, «pay», pagar, y «sell», vender.', [6, 7, 8]],
          ['«Count» es contar números, «sing», cantar, y «laugh», reírse.', [9, 10, 11]],
          ['«Leave» es salir, «bring», llevar o traer, y «visit», visitar.', [12, 13, 14]],
          ['En pasado: «said», dijo; «sold», vendió; «thought», pensó.', [15, 16, 17]],
        ], 'suggest proponer, fly ir en avión, sell vender, leave salir, bring llevar.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['proponer', 'vender', 'salir'], [1, 2, 0],
          ['sell', 'leave', 'suggest'], 'Imagina cada uno en la reunión, en la feria o el día del viaje.',
          'sell vender, leave salir y suggest proponer.')],
      ['Desde cero: más palabras de ánimo',
        mira('Para entender a la gente hacen falta más palabras de **sentimiento**.', [['proud', 'excited', 'disappointed'], ['exhausted', 'worried'], ['calm', 'comfortable', 'ready'], ['brilliant', 'enough', 'almost'], ['quietly', 'at the beginning'], ['for the first time'], ['everybody', 'nobody', 'ill']], [
          ['«Proud» es orgulloso, «excited», emocionado, y «disappointed», decepcionado.', [0, 1, 2]],
          ['«Exhausted» es agotado y «worried», preocupado.', [3, 4]],
          ['«Calm» es tranquilo, «comfortable», cómodo, y «ready», listo.', [5, 6, 7]],
          ['«Brilliant» es brillante, «enough», suficiente, y «almost», casi.', [8, 9, 10]],
          ['«Quietly» es en voz baja, y «at the beginning», al comienzo.', [11, 12]],
          ['«For the first time» quiere decir por primera vez.', [13]],
          ['«Everybody» es todos, «nobody», nadie, e «ill», enfermo.', [14, 15, 16]],
        ], 'proud orgulloso, disappointed decepcionado, worried preocupado, calm tranquilo.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['orgulloso', 'decepcionado', 'cómodo', 'suficiente'], [2, 3, 0, 1],
          ['comfortable', 'enough', 'proud', 'disappointed'], 'Piensa en una silla, en una cuenta de plata y en dos maneras de sentirse.',
          'comfortable cómodo, enough suficiente, proud orgulloso y disappointed decepcionado.')],
    ],
    luego: {
      'Cómo se siente': [
        ['Paso a paso: la noticia y su reacción',
          mira('Primero nombra la noticia: ¿es **triste**, **buena**, un **problema** o una **despedida**?', [['I lost my wallet.', 'What a pity!'], ['I got the job!', 'That’s great news! Congratulations!'], ['My suitcase is too heavy.', 'Let me help you, I’ll do it.'], ['We’re leaving. Bye!', 'Enjoy your day!']], [
            ['Perder la billetera es triste: «What a pity», qué lástima.', [0, 1], { 0: 'triste' }],
            ['«I got the job», conseguí el empleo: «great news», gran noticia.', [2, 3], { 1: 'logro' }],
            ['A un logro también se dice «Congratulations!», felicitaciones.', [3]],
            ['Una maleta muy pesada es un problema: «Let me help you», te ayudo.', [4, 5], { 2: 'problema' }],
            ['Quien se va recibe un buen deseo: «Enjoy your day», disfruta tu día.', [6, 7], { 3: 'despedida' }],
            ['«Have a nice…» desea algo bueno: «Have a nice weekend».', [7]],
            ['«I’ll» junta «I will»: «I’ll call you» es yo te llamo.', [5]],
          ], 'Triste: lamenta. Logro: celebra. Problema: ofrece ayuda. Despedida: desea algo bueno.'),
          margen('Pon al margen la reacción de cada noticia.', ['What a pity!', 'Let me help you.', 'That’s great news!', 'Enjoy the party!'], [2, 3, 1, 0],
            ['I passed the exam!', 'I’m going to a party now.', 'My bike has a flat tyre (pinchada).', 'My team lost again.'], 'Di en cada línea si es logro, salida, problema o mala noticia.',
            'Pasar se celebra, la fiesta se disfruta, la llanta pide ayuda y perder da lástima.')],
        ['Paso a paso: cuando el ánimo cambia',
          mira('Para ver un **cambio** de ánimo, mira cómo estaba alguien **antes** y cómo **después**.', [['Hugo was nervous before the play.'], ['His friends told him a joke.'], ['After that, he felt calm.'], ['The play started at seven.']], [
            ['«Nervous before the play»: antes de la obra estaba nervioso.', [0], { 0: 'antes' }],
            ['Contarle un chiste, «joke», es un hecho: aún no dice cómo se siente.', [1]],
            ['«He felt calm», se sintió tranquilo: ahí aparece el cambio.', [2], { 2: 'cambio' }],
            ['La hora de la obra no dice nada sobre Hugo.', [3]],
            ['«After that», después de eso, y «felt», se sintió, suelen anunciarlo.', [2]],
            ['La apuesta es una idea; la prueba es la oración que la demuestra.', [2]],
          ], 'La prueba de un cambio es la oración con el sentimiento nuevo.'),
          toca('Toca la oración que muestra que Lía **cambió** de ánimo.', [2], ['Lía was bored (aburrida) at home.', 'Her cousin (prima) brought a game.', 'Soon (pronto) she was very excited.', 'The game had dice (dados).'],
            'Primero mira cómo estaba al comienzo y busca un sentimiento distinto.', 'De aburrida pasó a estar muy emocionada.')],
      ],
      'Planes y promesas': [
        ['Paso a paso: ubicar cada hecho',
          mira('Cada hecho tiene su **momento**. Mira el **verbo** y las palabras de tiempo.', [['On Monday we chose a song.'], ['On Wednesday we practised.'], ['On Friday we will sing.']], [
            ['«Chose», escogimos, es pasado: ocurrió el lunes.', [0], { 0: 'primero' }],
            ['«Practised», ensayamos: también es pasado, el miércoles.', [1], { 1: 'después' }],
            ['«Will sing», cantaremos, todavía no pasa.', [2], { 2: 'falta' }],
            ['«On» con un día lo ubica: el viernes es «on Friday».', [2]],
            ['Un texto puede nombrar el momento: una reunión, una feria o un viaje.', [0, 1, 2]],
            ['Lo que lleva «will» va en el momento que aún no llega.', [2]],
          ], 'Los pasados se ordenan con las palabras de tiempo; will queda para lo que viene.'),
          margen('Pon al margen cuándo pasa cada cosa.', ['primero', 'después', 'en el futuro'], [2, 0, 1],
            ['Tomorrow we will paint the wall.', 'Last Sunday we bought the paint.', 'Yesterday we cleaned the wall.'], 'Compara las palabras de tiempo: cuál queda más lejos de hoy.',
            'El domingo pasado fue antes que ayer, y mañana todavía no llega.')],
      ],
      '¿De acuerdo?': [
        ['Paso a paso: de acuerdo o no',
          mira('Alguien **propone** algo. La respuesta lo **apoya** o prefiere **otra cosa**.', [['Let’s eat pizza.'], ['I agree.'], ['That’s true.'], ['I don’t agree.'], ['I’d prefer soup.']], [
            ['La propuesta: comamos pizza. Mira qué contesta cada uno.', [0]],
            ['«I agree» es estoy de acuerdo.', [1], { 1: 'agrees' }],
            ['«That’s true», eso es cierto, también apoya.', [2], { 2: 'agrees' }],
            ['«I don’t agree» es no estoy de acuerdo: el «don’t» lo voltea.', [3], { 3: 'disagrees' }],
            ['«I’d prefer», preferiría, propone otra cosa.', [4], { 4: 'disagrees' }],
            ['«Agrees» es está de acuerdo; «disagrees», no lo está.', [1, 3]],
            ['Pregunta si quien habla seguiría con la misma idea.', [0]],
          ], 'Apoyar es seguir la misma idea; preferir otra o negarla es no estar de acuerdo.'),
          margen('Pon al margen si cada respuesta apoya o no.', ['agrees', 'disagrees'], [1, 0],
            ['I’m not sure that’s a good plan.', 'Yes, I think the same.'], 'Mira si la persona se une a la idea o la pone en duda.',
            'Dudar del plan es no apoyar; pensar igual es estar de acuerdo.')],
        ['Paso a paso: quién dijo qué',
          mira('Cada intervención trae **las palabras**, un **verbo de decir** y un **nombre**.', [['“Let’s paint it yellow,” suggested Iris.'], ['“No way,” replied Beto.'], ['“Why not white?” asked Gina quietly.']], [
            ['«Suggested», propuso: la idea del amarillo es de Iris.', [0], { 0: 'Iris' }],
            ['«Replied» es respondió, y «No way», de ninguna manera: habla Beto.', [1], { 1: 'Beto' }],
            ['«Asked», preguntó: Gina lo dijo en voz baja, «quietly».', [2], { 2: 'Gina' }],
            ['«Why not…?», ¿por qué no…?, propone otra opción.', [2]],
            ['También verás «said», dijo, y «answered», contestó.', [0, 1]],
            ['Una idea contada con otras palabras sigue siendo de quien la dijo.', [0]],
          ], 'Busca el nombre pegado al verbo de decir: said, asked, answered o suggested.'),
          margen('«“I’m cold,” said Sami. “Take my coat,” answered Lola. “Let’s go in,” suggested Ramiro.» ¿Quién?', ['Sami', 'Lola', 'Ramiro'], [1, 2, 0],
            ['offers a coat (abrigo)', 'wants to go inside', 'feels cold'], 'Vuelve al texto: une cada idea con las palabras y su nombre.',
            'Lola ofrece el abrigo, Ramiro propone entrar y Sami siente frío.')],
        ['Paso a paso: el sentimiento con otras palabras',
          mira('Antes de cambiar una palabra de ánimo, piensa **qué pasó** para sentirse así.', [['I am', 'glad', 'today.'], ['happy', 'sad'], ['The child is', 'scared.'], ['afraid', 'proud']], [
            ['«Glad» es contento, y «happy» dice lo mismo.', [1, 3]],
            ['«Sad», triste, es lo contrario: no sirve.', [], undefined, [4]],
            ['«Scared» es asustado; «afraid» cuenta lo mismo.', [6, 7]],
            ['«Proud», orgulloso, es otro sentimiento: se descarta.', [], undefined, [8]],
            ['Una opción puede ser «not» con un adjetivo: dice lo que alguien no está.', [1]],
            ['Prueba la opción en la oración y mira si la historia sigue igual.', [5, 7]],
          ], 'Sirve la opción que cuenta el mismo sentimiento, a veces con dos palabras.'),
          toca('«Leo is not well.» Toca la que dice **lo mismo**.', [0], ['Leo is ill.', 'Leo is proud.', 'Leo is ready.'],
            '«Not well» habla de la salud.', 'No estar bien de salud es estar «ill», enfermo.')],
        ['Paso a paso: la oración que desmiente',
          mira('Cada frase **falsa** cambia un detalle: el día, la hora, el transporte o el plan.', [['The team travels on Sunday.'], ['They will go by train.'], ['“The team travels on Friday.”'], ['“They will go by boat.”']], [
            ['La primera falsa habla del día: ¿viernes o domingo?', [2]],
            ['El texto dice «on Sunday»: esa oración la desmiente.', [0], { 0: 'prueba' }, [2]],
            ['La segunda habla de cómo viajan: en barco, «boat».', [3]],
            ['«By train», en tren: queda desmentida.', [1], { 1: 'prueba' }, [3]],
            ['La prueba habla del mismo tema, aunque use otras palabras.', [0, 1]],
          ], 'Mira qué detalle cambió la frase falsa y busca la oración que lo dice bien.'),
          toca('Es falso que «The concert is free (gratis)». Toca la oración que lo **desmiente**.', [1], ['The concert is in the park.', 'Each ticket costs ten dollars.', 'Many people will go.'],
            'Busca la que habla de pagar.', 'Si la boleta cuesta, el concierto no es gratis.')],
        ['Errores que quitan puntos al reaccionar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['“I lost my keys.” — “Congratulations!”', '— “Oh, I’m so sorry.”'], ['I am agree.', 'I agree.'], ['The class is long. I’m boring.', 'I’m bored.'], ['I will to help you.', 'I will help you.'], ['I’d rather to walk.', 'I’d rather walk.']], [
            ['A una mala noticia no se felicita: se lamenta.', [1], undefined, [0]],
            ['«Agree» ya es verbo: va sin «am».', [3], undefined, [2]],
            ['«Boring» es que aburre a otros; si tú lo sientes, «bored».', [5], undefined, [4]],
            ['Después de «will» el verbo va solo, sin «to».', [7], undefined, [6]],
            ['Después de «I’d rather» tampoco va «to».', [9], undefined, [8]],
            ['Revisa el sentimiento primero y luego cómo está armada la frase.', [1, 3, 5, 7, 9]],
          ], 'I agree sin am; bored para lo que sientes; will y I’d rather sin to.'),
          toca('Toca las **dos** frases bien escritas.', [1, 2], ['He will to come.', 'He will come.', 'She’d rather stay.', 'She’d rather to stay.'],
            'Fíjate en si sobra una palabra antes del verbo.', '«Will come» y «she’d rather stay» van sin «to».')],
      ],
    },
    practica: {
      'Paso a paso: la noticia y su reacción': ['voz-de-la-fuente'],
      'Paso a paso: cuando el ánimo cambia': ['comprueba-apuesta'],
      'Paso a paso: ubicar cada hecho': ['linea-vida'],
      'Paso a paso: de acuerdo o no': ['genero-o-cita'],
      'Paso a paso: quién dijo qué': ['pinta-voces'],
      'Paso a paso: el sentimiento con otras palabras': ['cambia-palabra'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
    },
    cierre: 'Nombra la emoción, mira el plan y el auxiliar, y contesta como lo haría alguien que escucha.',
  });
}
;
//#archivo js/explora-det-icf-en-gramatica.js
// Lecciones muy detalladas del mundo «icf-en-gramatica» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe inglés: primero las palabras de cada historia, luego cada idea de gramática en español con la palabra
// inglesa a la vista, y los ejercicios intercalados (`practica`) con ejemplos distintos de los suyos.
{
  // ------------------------------------------------------------------------------------------------ ayudas de la hoja
  const filas = ps => ps.map(p => [].concat(p));
  // momento: [lo que dice, trozos encendidos, notas al margen { párrafo: rótulo }, trozos tachados]
  const mira = (texto, paras, momentos, idea) => xpMira('hoja', texto, { paras: filas(paras) },
    momentos.map(([dice, luz = [], nota, tacha]) => [dice, { luz, ...(nota ? { nota } : {}), ...(tacha ? { tacha } : {}) }]), idea);
  const margen = (texto, rotulos, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'margen', rotulos, meta, paras: filas(paras), pista }, idea);
  const toca = (texto, meta, paras, pista, idea) => xpHaz('hoja', texto, { modo: 'toca', meta, paras: filas(paras), pista }, idea);

  // ============================================================================================================ 1 · Verbs and tenses
  xpDetalla('icf-en-gramatica-1', {
    antes: [
      ['Desde cero: cuándo pasa algo',
        mira('Empecemos desde cero. Un **verbo** dice la acción, y su **forma** cuenta **cuándo** pasa.', [['yesterday', 'now', 'tomorrow'], ['I cooked.', 'I cook.', 'I will cook.'], ['the past', 'the present', 'the future'], ['last', 'ago', 'next', 'tonight', 'this afternoon']], [
          ['«Yesterday» es ayer, «now», ahora, y «tomorrow», mañana.', [0, 1, 2]],
          ['«The past» es el pasado, «the present», el presente, y «the future», lo que viene.', [6, 7, 8]],
          ['«I cooked» es cociné: la terminación «-ed» manda la acción al pasado.', [3, 0]],
          ['«I cook» es yo cocino: el verbo sin nada habla del presente.', [4, 1]],
          ['«I will cook» es cocinaré: la palabra «will» anuncia el futuro.', [5, 2]],
          ['«Last» es pasado o último, como «last year», el año pasado; «ago», hace: «a week ago».', [9, 10]],
          ['«Next» es próximo, «tonight», esta noche, y «this afternoon», esta tarde.', [11, 12, 13]],
        ], 'El verbo cambia de forma según cuándo pasa; las palabras de tiempo ayudan a saberlo.'),
        toca('Toca las frases que hablan de algo que **ya pasó**.', [0, 2], ['last Monday', 'next week', 'two days ago', 'tomorrow night'],
          'Dos miran hacia atrás y dos hacia adelante.', '«Last Monday», el lunes pasado, y «two days ago», hace dos días.')],
      ['Desde cero: la gente y las cosas',
        mira('Las historias de esta lección usan estas **palabras**. Léelas en voz alta, sin afán.', [['grandfather', 'grandmother', 'uncle'], ['factory', 'river', 'garage'], ['blanket', 'box', 'spider'], ['wheel', 'chain', 'brake'], ['pedal', 'spoke', 'bicycle'], ['knee', 'hand', 'stomach']], [
          ['«Grandfather» es abuelo, «grandmother», abuela, y «uncle», tío.', [0, 1, 2]],
          ['«Factory» es fábrica, «river», río, y «garage», el cuarto del carro.', [3, 4, 5]],
          ['«Blanket» es cobija, «box», caja, y «spider», araña.', [6, 7, 8]],
          ['«Wheel» es rueda, «chain», cadena, y «brake», freno.', [9, 10, 11]],
          ['«Pedal» es pedal, «spoke», el radio de una rueda, y «bicycle», bicicleta.', [12, 13, 14]],
          ['«Knee» es rodilla, «hand», mano, y «stomach», estómago.', [15, 16, 17]],
        ], 'grandfather abuelo, factory fábrica, blanket cobija, wheel rueda, knee rodilla.'),
        mira('Y las palabras que dicen **cómo** es algo, o cómo y cuándo pasa.', [['weak', 'difficult', 'empty'], ['old', 'young', 'sad', 'afraid'], ['piece', 'sandwich', 'car'], ['together', 'slowly', 'too'], ['first time', 'one day', 'someone'], ['because of', 'still'], ['stay', 'must', 'how much']], [
          ['«Weak» es débil, «difficult», difícil, y «empty», vacío.', [0, 1, 2]],
          ['«Old» es viejo, «young», joven, «sad», triste, y «afraid», asustado.', [3, 4, 5, 6]],
          ['«Piece» es pieza, «sandwich», sánduche, y «car», carro.', [7, 8, 9]],
          ['«Together» es juntos, «slowly», despacio, y «too», también.', [10, 11, 12]],
          ['«First time» es primera vez, «one day», algún día, y «someone», alguien.', [13, 14, 15]],
          ['«Because of» es por o a causa de una cosa, y «still», todavía.', [16, 17]],
          ['«Stay» es quedarse, «must», tener que, y «how much», cuánto.', [18, 19, 20]],
        ], 'weak débil, together juntos, too también, still todavía, stay quedarse.'),
        margen('Pon al margen qué quiere decir cada grupo de palabras.', ['una caja vacía', 'una cobija vieja', 'manos débiles'], [2, 0, 1],
          ['weak hands', 'an empty box', 'an old blanket'], 'En cada grupo, la última palabra dice de qué cosa se habla.',
          '«Weak hands», manos débiles; «empty box», caja vacía; «old blanket», cobija vieja.')],
      ['Desde cero: las acciones y su pasado',
        mira('Algunos verbos **cambian** en el pasado: son irregulares y se aprenden en parejas.', [['buy', 'bought'], ['take', 'took'], ['ride', 'rode'], ['cost', 'cost'], ['find', 'found'], ['choose', 'chose'], ['tell', 'told']], [
          ['«Buy» es comprar y su pasado es «bought», compró.', [0, 1]],
          ['«Take» es llevar; en pasado es «took», llevó.', [2, 3]],
          ['«Ride» es montar en bicicleta y su pasado es «rode».', [4, 5]],
          ['«Cost», costar, no cambia: el pasado también se escribe «cost».', [6, 7]],
          ['«Find» es encontrar y pasa a «found», encontró.', [8, 9]],
          ['«Choose» es escoger y pasa a «chose», escogió.', [10, 11]],
          ['«Tell» es contar o decirle algo a alguien: en pasado, «told».', [12, 13]],
        ], 'bought, took, rode, cost, found, chose y told son pasados que no siguen la regla de -ed.'),
        mira('Y los demás **verbos** de las historias.', [['repair', 'ask', 'watch'], ['smile', 'stop', 'learn'], ['finish', 'paint', 'look for'], ['turn on', 'turn off', 'hurt'], ['know', 'bring', 'come'], ['give', 'break', 'run away'], 'look sad'], [
          ['«Repair» es arreglar, «ask», preguntar o pedir, y «watch», mirar.', [0, 1, 2]],
          ['«Smile» es sonreír, «stop», parar o dejar de, y «learn», aprender.', [3, 4, 5]],
          ['«Finish» es terminar, «paint», pintar, y «look for», buscar.', [6, 7, 8]],
          ['«Turn on» es prender, «turn off», apagar, y «hurt», doler.', [9, 10, 11]],
          ['«Know» es saber o conocer, «bring», traer, y «come», venir.', [12, 13, 14]],
          ['«Give» es dar, «break», dañarse o romper, y «run away», escaparse.', [15, 16, 17]],
          ['Cuando alguien «looks sad», se ve triste: «look» con un adjetivo es verse.', [18]],
        ], 'repair arreglar, turn off apagar, hurt doler, know saber, bring traer.'),
        margen('Vuelve a los irregulares: pon al margen qué quiere decir cada pasado.', ['compró', 'encontró', 'contó', 'montó'], [3, 2, 1, 0],
          ['rode', 'told', 'found', 'bought'], 'Recuerda primero de qué verbo en presente sale cada forma.',
          'rode montó, told contó, found encontró y bought compró.')],
    ],
    luego: {
      'Desde cero: el verbo cambia con el tiempo': [
        ['Paso a paso: ¿antes, hoy o después?',
          mira('Para saber **cuándo** pasa, mira primero **solo el verbo**.', [['My aunt', 'sold', 'her car.'], ['My aunt', 'sells', 'cars.'], ['My aunt', 'will sell', 'her car.'], ['The ticket', 'cost', 'a lot.'], ['The ticket', 'costs', 'a lot.']], [
            ['«Sold» es el pasado de «sell», vender: eso fue antes, «before».', [1], { 0: 'before' }],
            ['«Sells», con -s, habla de hoy, «now»: ella vende carros.', [4], { 1: 'now' }],
            ['«Will sell» es venderá: todavía no pasa, está en «the future».', [7], { 2: 'the future' }],
            ['Un solo tiquete y «cost» sin -s: es pasado, costó.', [9, 10], { 3: 'before' }],
            ['Para decir cuesta, hoy, haría falta la -s: «costs».', [12, 13], { 4: 'now' }],
            ['Cada frase tiene su pista dentro del verbo, aunque no diga la fecha.', [1, 4, 7, 10, 13]],
          ], 'Antes: -ed o irregular. Hoy: forma normal o con -s. Futuro: will.'),
          margen('Pon al margen el momento de cada oración.', ['before', 'now', 'the future'], [2, 0, 1],
            ['She will call me.', 'He drank (tomó) his juice (jugo).', 'Juan speaks French (francés).'], 'Mira cada verbo: ¿lleva un ayudante, una -s o cambió su forma?',
            '«Will call» es futuro, «drank» ya pasó y «speaks» es de hoy.')],
      ],
      '¿Terminó o llega hasta hoy?': [
        ['Paso a paso: have, has y el participio',
          mira('Para unir el pasado con hoy se usan **have** o **has** y una tercera forma del verbo.', [['I, you, we, they', 'have'], ['he, she, it', 'has'], ['work → worked', 'live → lived'], ['be → been', 'see → seen', 'eat → eaten'], ['Everybody', 'has', 'left.']], [
            ['Con «I», «you», «we» y «they» va «have».', [0, 1]],
            ['Con «he», «she», «it» y una sola persona o cosa va «has».', [2, 3]],
            ['La tercera forma se llama participio: en los regulares termina en -ed.', [4, 5]],
            ['Hay irregulares: «been», estado; «seen», visto; «eaten», comido.', [6, 7, 8]],
            ['Juntos cuentan algo que llega hasta hoy: «I have eaten», he comido.', [1, 8]],
            ['«Everybody», todos, también cuenta como uno: «Everybody has left».', [9, 10, 11]],
          ], 'Have o has + participio. El participio regular lleva -ed; los irregulares se aprenden.'),
          toca('Toca las oraciones **bien armadas**.', [1, 2], ['My cousins has arrived.', 'Marta has danced.', 'We have eaten.', 'The dog have slept.'],
            'En cada una cuenta el sujeto: ¿uno solo o varios?', '«Marta has» porque es una; «we have» porque somos varios.')],
        ['Paso a paso: ¿terminó o sigue?',
          mira('Ahora decide: la acción **terminó** (finished) o **llega hasta hoy** (until now).', [['We', 'moved', 'in 2008.'], ['Last Friday', 'I', 'danced.'], ['They', 'have sold', 'fruit', 'since May.'], ['Rosa', 'has studied', 'English', 'for two months.'], ['since then']], [
            ['«We moved in 2008», nos mudamos en 2008: un año cerrado, terminó.', [1, 2], { 0: 'finished' }],
            ['«Last Friday», el viernes pasado, también cierra el momento.', [3, 5], { 1: 'finished' }],
            ['«Since May», desde mayo: todavía venden fruta, llega hasta hoy.', [7, 9], { 2: 'until now' }],
            ['«For two months», dos meses ya, con «has»: Rosa sigue estudiando.', [11, 13], { 3: 'until now' }],
            ['«Since then» quiere decir desde entonces: también llega hasta ahora.', [14], { 4: 'until now' }],
            ['Cuidado: no mires solo «for»; mira si la oración lleva «have» o «has».', [11, 13]],
          ], 'Año cerrado, yesterday o last: terminó. Have o has con since o for: llega hasta hoy.'),
          margen('Pon al margen si cada oración terminó o llega hasta hoy.', ['finished', 'until now'], [1, 0],
            ['I have worked here since June.', 'My uncle sang at a party last night.'], 'Busca en cada línea las palabras de tiempo y el verbo.',
            '«Have worked… since» sigue hasta hoy; «sang… last night» ya terminó.')],
      ],
      'Mañana': [
        ['Paso a paso: will, won’t y los planes',
          mira('El futuro también se **niega**, y a veces se anuncia con un verbo en **-ing**.', [['will', 'go'], ['will not', '=', 'won’t'], ['I', 'won’t', 'be', 'late.'], ['She', 'is coming', 'today.'], ['He', 'is bringing', 'bread.']], [
            ['«Will» va antes del verbo para hablar de lo que viene: «will go», irá.', [0, 1]],
            ['«Won’t» junta «will not» y suena «uóunt».', [2, 3, 4]],
            ['«I won’t be late» quiere decir: no llegaré tarde.', [5, 6, 7, 8]],
            ['Con «is» y -ing se anuncia un plan cercano: «She is coming today».', [9, 10, 11]],
            ['«He is bringing bread»: él va a traer pan.', [12, 13, 14]],
            ['La palabra de tiempo y el sentido dicen si es ahora o más tarde.', [11]],
          ], 'Will y won’t hablan del futuro; am, is o are con -ing pueden anunciar un plan.'),
          toca('Toca las oraciones que hablan del **futuro**.', [0, 2], ['We won’t leave early.', 'I lost (perdí) my keys (llaves).', 'She will travel (viajar) soon.', 'He cooks every day.'],
            'Busca la palabra que anuncia lo que todavía no pasa.', '«Won’t leave» y «will travel» miran hacia adelante.')],
        ['Paso a paso: reconocer cada tiempo',
          mira('Cuatro formas del mismo verbo. El **ayudante** que va antes te dice cuál es.', [['She', 'sang', 'a song.'], ['She', 'was singing', 'at noon.'], ['She', 'has sung', 'many songs.'], ['She', 'won’t sing', 'tomorrow.']], [
            ['«Sang», cantó, es una acción terminada: en inglés, «a finished action».', [1], { 0: 'terminada' }],
            ['«Was singing», estaba cantando: «an action in progress», en curso.', [4], { 1: 'en curso' }],
            ['La señal de lo que estaba en curso es «was» o «were» con -ing.', [4]],
            ['«Has sung» es «something until now»: algo que llega hasta hoy.', [7], { 2: 'hasta hoy' }],
            ['«Won’t sing», no cantará, es «something about the future».', [10], { 3: 'futuro' }],
            ['«In the past» es en el pasado: así se completan esas etiquetas.', [1, 4]],
          ], 'Pasado simple: terminado. Was -ing: en curso. Has: hasta hoy. Will o won’t: futuro.'),
          margen('Pon al margen qué cuenta cada oración.', ['a finished action', 'in progress in the past', 'something until now', 'about the future'], [1, 3, 0, 2],
            ['We were eating rice.', 'It will be cold.', 'My dad repaired the door.', 'I have found my pen.'], 'En cada línea busca el ayudante; si no hay, mira la forma del verbo.',
            '«Were eating» en curso, «will be» futuro, «repaired» terminado, «have found» hasta hoy.')],
        ['Paso a paso: he, him y it',
          mira('Los **pronombres** son palabras cortas que evitan repetir un nombre.', [['Iván', 'has', 'an apple.'], ['He', 'washes it.'], ['Lucía', 'sees', 'Iván.'], ['She', 'talks to him.']], [
            ['«He» reemplaza a un hombre: en la segunda línea, a Iván.', [3, 0]],
            ['«It» reemplaza a una cosa o a un animal: aquí, a la manzana.', [4, 2]],
            ['«Washes it» es la lava: ¿qué se lava aquí? La manzana.', [4, 2]],
            ['«She» es Lucía, la mujer que habla en la última línea.', [8, 5]],
            ['«Him» también es él, cuando recibe la acción: habla con él.', [9, 7]],
            ['Prueba: pon el nombre en lugar del pronombre y mira si tiene sentido.', [3, 9]],
            ['Entre dos cosas, escoge la que sí puede recibir esa acción.', [4]],
          ], 'He y him: un hombre; she: una mujer; it: una cosa. Prueba cuál encaja con la acción.'),
          toca('«Sofía has a pencil and a book. She reads it.» Toca lo que reemplaza **it**.', [2], ['Sofía', 'a pencil', 'a book'],
            'Mira la acción y pregunta con cuál cosa tiene sentido.', 'Lo que se lee es el libro: ahí «it» es «a book».')],
        ['Paso a paso: decir lo mismo con otras palabras',
          mira('Dos expresiones pueden contar **casi lo mismo**. Primero hay que saber qué dice cada una.', [['big', '=', 'large'], ['begin', '=', 'start'], ['quick', '=', 'fast'], ['I do not live there any more.'], ['He stopped smoking.'], ['discover', 'complete', 'lose'], ['little', '=', 'small'], ['end', '=', 'finish'], ['glad', '=', 'happy']], [
            ['«Big» y «large» quieren decir grande: son sinónimos.', [0, 2]],
            ['«Begin» y «start» son empezar; «quick» y «fast», rápido.', [3, 5, 6, 8]],
            ['«Not any more» es ya no: ya no vivo allá.', [9]],
            ['«Stopped smoking» es dejó de fumar: «stop» con -ing es dejar de.', [10]],
            ['«Discover» es descubrir, «complete», completar, y «lose», perder: «lost».', [11, 12, 13]],
            ['«Little» y «small» son pequeño; «end» y «finish», terminar; «glad» y «happy», contento.', [14, 16, 17, 19, 20, 22]],
            ['El reemplazo va en el mismo tiempo: si una está en pasado, la otra también.', [3, 5]],
          ], 'Sinónimo: otra forma de decir la misma idea, en el mismo tiempo.'),
          margen('Pon al margen la palabra que puede reemplazar a una de cada oración.', ['small', 'finish', 'happy'], [2, 0, 1],
            ['She is glad today.', 'It is a little dog.', 'We end at two.'], 'En cada línea hay una palabra que tiene un sinónimo.',
            '«Glad» equivale a «happy», «little» a «small» y «end» a «finish».')],
        ['Paso a paso: ordenar una historia',
          mira('Para ordenar lo que pasó, busca **edades, años** y palabras de tiempo.', [['As a child,', 'Rosa planted a tree.'], ['Later,', 'her family moved away.'], ['Ten years later,', 'she saw the tree again.'], ['Yesterday,', 'she cleaned the garden.'], ['Tomorrow', 'she will pick the fruit.']], [
            ['«As a child», de niña, es lo más antiguo: sembró un árbol.', [0, 1], { 0: '1' }],
            ['«Later», más tarde, su familia se fue a otro lugar.', [2, 3], { 1: '2' }],
            ['«Ten years later», diez años después, volvió a ver el árbol.', [4, 5], { 2: '3' }],
            ['«Yesterday», ayer, ya está muy cerca de hoy.', [6, 7], { 3: '4' }],
            ['«Tomorrow», con «will», va de último: todavía no pasa.', [8, 9], { 4: '5' }],
            ['Orden: lo antiguo, lo que vino después, lo reciente y al final los planes.', [0, 2, 4, 6, 8]],
          ], 'Las palabras de tiempo ordenan la historia; lo que lleva will queda al final.'),
          margen('Pon el orden en que pasa: 1, 2 o 3.', ['1', '2', '3'], [2, 0, 1],
            ['Tonight Leo will play.', 'As a boy (de niño), he learned the guitar.', 'Last week he practised a lot.'], 'Compara las palabras de tiempo y fíjate cuál lleva «will».',
            'Primero la infancia, luego la semana pasada y al final esta noche.')],
        ['Paso a paso: la oración que desmiente',
          mira('Una frase **falsa** se desmiente con la oración del texto que cuenta **otra cosa**.', [['The shop opens at nine.'], ['Mrs. Díaz sells flowers.'], ['She never works on Mondays.'], ['“The shop opens at seven.”'], ['“She sells bread.”']], [
            ['Las comillas de abajo son frases falsas. Hay que cazar la prueba.', [3, 4]],
            ['La primera falsa habla de una hora: busca la hora en el texto.', [3]],
            ['«At nine», a las nueve: esa oración desmiente lo de las siete.', [0], { 0: 'prueba' }, [3]],
            ['La otra falsa habla de lo que se vende: pan, «bread».', [4]],
            ['«Sells flowers», vende flores: esa es la prueba.', [1], { 1: 'prueba' }, [4]],
            ['Ojo con «not», «never» y los números: pueden voltear la idea.', [2]],
          ], 'Mira de qué habla la frase falsa y busca la oración del texto sobre ese mismo tema.'),
          toca('Es falso que «Lalo walks to school». Toca la oración que lo **desmiente**.', [1], ['Lalo gets up early.', 'He takes the bus to school.', 'His school is big.'],
            'Busca la oración que cuenta cómo llega.', 'Si toma el bus, no va caminando.')],
        ['Errores que quitan puntos con los tiempos',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['I have seen him yesterday.', 'I saw him yesterday.'], ['She has went home.', 'She has gone home.'], ['If it will rain, we stay.', 'If it rains, we will stay.'], ['They was playing.', 'They were playing.'], ['He didn’t came.', 'He didn’t come.']], [
            ['«Yesterday» cierra el momento: va pasado simple, «I saw him».', [1], undefined, [0]],
            ['«Has» pide participio: «gone», ido. «Went» no sirve ahí.', [3], undefined, [2]],
            ['Tras «if» va el presente; «will» pasa a la otra parte.', [5], undefined, [4]],
            ['«They» son varios: van con «were».', [7], undefined, [6]],
            ['Después de «didn’t», el verbo vuelve a su forma normal: «come».', [9], undefined, [8]],
            ['Antes de escoger, mira la palabra de tiempo y el ayudante.', [1, 3, 5, 7, 9]],
          ], 'Yesterday sin have; has + participio; if sin will; they were; didn’t + forma normal.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['We have visit the museum.', 'We have visited the museum.', 'Last year we have gone there.', 'Last year we went there.'],
            'Revisa qué va después de «have» y qué pide «last year».', '«Have visited» usa participio y «last year» pide pasado simple.')],
      ],
    },
    practica: {
      'Paso a paso: ¿antes, hoy o después?': ['linea-vida'],
      'Paso a paso: ¿terminó o sigue?': ['genero-o-cita'],
      'Paso a paso: reconocer cada tiempo': ['pista-tipo'],
      'Paso a paso: he, him y it': ['tira-referente'],
      'Paso a paso: decir lo mismo con otras palabras': ['cambia-palabra'],
      'Paso a paso: ordenar una historia': ['pasos-del-proceso'],
      'Paso a paso: la oración que desmiente': ['descarta-prueba'],
    },
    cierre: 'Mira el verbo y la palabra de tiempo: así sabes si terminó, estaba pasando, llega hasta hoy o viene.',
  });

  // ============================================================================================================ 2 · Small words that matter
  xpDetalla('icf-en-gramatica-2', {
    antes: [
      ['Desde cero: la finca de café',
        mira('Empecemos desde cero con las **cosas** de una finca de café.', [['coffee', 'farm', 'farmer'], ['mountain', 'plant', 'tree'], ['banana', 'sun', 'shade'], ['fruit', 'bean', 'harvest'], ['basket', 'bag', 'cup'], ['red', 'green', 'white']], [
          ['«Coffee» es café, «farm», finca, y «farmer», quien la trabaja.', [0, 1, 2]],
          ['«Mountain» es montaña, «plant», mata o planta, y «tree», árbol.', [3, 4, 5]],
          ['«Banana» es banano, «sun», sol, y «shade», sombra.', [6, 7, 8]],
          ['«Fruit» es fruto, «bean», grano, y «harvest», cosecha.', [9, 10, 11]],
          ['«Basket» es canasto, «bag», bolsa o costal, y «cup», taza.', [12, 13, 14]],
          ['«Red» es rojo, «green», verde, y «white», blanco.', [15, 16, 17]],
        ], 'farm finca, shade sombra, bean grano, harvest cosecha, basket canasto.'),
        mira('Y las palabras de las **personas** que visitan la finca.', [['visitor', 'family', 'tour'], ['house', 'space', 'money'], ['shoes', 'hat', 'lunch'], ['photo', 'postcard', 'machine'], ['metre', 'above', 'sea level'], ['region', 'city']], [
          ['«Visitor» es visitante, «family», familia, y «tour», recorrido guiado.', [0, 1, 2]],
          ['«House» es casa, «space», espacio, y «money», plata.', [3, 4, 5]],
          ['«Shoes» son zapatos, «hat», sombrero, y «lunch», almuerzo.', [6, 7, 8]],
          ['«Photo» es foto, «postcard», tarjeta postal, y «machine», máquina.', [9, 10, 11]],
          ['«Above sea level» es sobre el nivel del mar, y se mide en «metres».', [12, 13, 14]],
          ['«Region» es región, la zona de la que se habla, y «city», ciudad.', [15, 16]],
        ], 'visitor visitante, space espacio, money plata, machine máquina, region región.'),
        margen('Vuelve a las cosas de la finca: pon al margen cada significado.', ['sombra', 'cosecha', 'canasto', 'taza'], [3, 0, 1, 2],
          ['cup', 'shade', 'harvest', 'basket'], 'Piensa en el camino del café: la mata, la recogida y la bebida.',
          'cup taza, shade sombra, harvest cosecha y basket canasto.')],
      ['Desde cero: lo que se hace en la finca',
        mira('Ahora los **verbos**: las acciones que verás en el texto del café.', [['grow', 'need', 'pick'], ['fill', 'wash', 'dry'], ['move', 'cover', 'sell'], ['pay', 'get', 'choose'], ['learn', 'walk', 'drink'], ['book', 'bring', 'wear'], ['ask', 'include', 'taste']], [
          ['«Grow» es crecer, «need», necesitar, y «pick», recoger frutos.', [0, 1, 2]],
          ['«Fill» es llenar, «wash», lavar, y «dry», secar.', [3, 4, 5]],
          ['«Move» es mover, «cover», tapar, y «sell», vender; su pasado es «sold».', [6, 7, 8]],
          ['«Pay» es pagar, «get», recibir, y «choose», escoger.', [9, 10, 11]],
          ['«Learn» es aprender, «walk», caminar, y «drink», tomar.', [12, 13, 14]],
          ['«Book» como verbo es reservar; «bring», traer, y «wear», llevar puesto.', [15, 16, 17]],
          ['«Ask» es preguntar o pedir, «include», incluir, y «taste», saber a algo.', [18, 19, 20]],
        ], 'pick recoger, dry secar, cover tapar, book reservar, wear llevar puesto, taste saber a.'),
        margen('Pon al margen qué quiere decir cada grupo.', ['tapar la mesa', 'llenar un costal', 'reservar un cuarto', 'vender el café'], [3, 2, 1, 0],
          ['sell the coffee', 'book a room', 'fill a bag', 'cover the table'], 'Empieza por el primer verbo de cada grupo.',
          'sell vender, book reservar, fill llenar y cover tapar.')],
      ['Desde cero: cómo, cuándo y cuánto',
        mira('Estas palabras pequeñas dicen **cómo** es algo, **cuándo** pasa o **cuánto** hay.', [['ready', 'bitter', 'sweet'], ['easy', 'difficult', 'hard'], ['every few hours', 'finally', 'at once'], ['too much', 'a lot of', 'only'], ['less than', 'even', 'half'], ['should', 'must', 'by hand']], [
          ['«Ready» es listo, «bitter», amargo, y «sweet», dulce.', [0, 1, 2]],
          ['«Easy» es fácil y «difficult», difícil: son contrarios.', [3, 4]],
          ['«Hard» es duro; si hablas de un oficio, es pesado, de mucho esfuerzo.', [5]],
          ['«Every few hours» es cada pocas horas, «finally», por último, y «at once», ya mismo.', [6, 7, 8]],
          ['«Too much» es demasiado, «a lot of», mucho, y «only», solamente.', [9, 10, 11]],
          ['«Less than» es menos de, «half», la mitad, y «even», incluso; con «not», ni siquiera.', [12, 13, 14]],
          ['«Should» es conviene, «must», hay que, y «by hand», a mano.', [15, 16, 17]],
        ], 'ready listo, bitter amargo, at once ya mismo, half la mitad, should conviene.'),
        mira('Unas pocas más y quedas listo para leer.', [['select', 'throw away'], ['immediately'], ['among', 'between'], ['about five', 'most people'], ['before']], [
          ['«Select» es seleccionar y «throw away», botar a la basura.', [0, 1]],
          ['«Immediately» es enseguida, sin esperar nada.', [2]],
          ['«Among» es en medio de muchos; «between», entre dos límites o por en medio de un camino.', [3, 4]],
          ['«About five» es más o menos cinco.', [5]],
          ['«Most people» es la mayoría de la gente.', [6]],
          ['«Before» quiere decir antes de, o antes de que.', [7]],
        ], 'select seleccionar, throw away botar, among entre, most la mayoría.'),
        margen('Vuelve a la primera tanda: pon el significado de cada palabra.', ['solamente', 'la mitad', 'amargo', 'listo'], [2, 3, 0, 1],
          ['bitter', 'ready', 'only', 'half'], 'Piensa en un café sin azúcar y en las cantidades.',
          'bitter amargo, ready listo, only solamente y half la mitad.')],
    ],
    luego: {
      'In, on, at': [
        ['Paso a paso: from, for, during y before',
          mira('Cuatro palabras de **tiempo**. La clave está en lo que viene **después**.', [['from', 'Monday', 'to', 'Friday'], ['for', 'two', 'weeks'], ['during', 'the match'], ['Wash your hands', 'before', 'you eat.']], [
            ['«From… to» marca dónde empieza y dónde acaba: de lunes a viernes.', [0, 1, 2, 3]],
            ['«For» mide cuánto dura algo: por dos semanas.', [4, 5, 6]],
            ['Detrás de «for» suele venir un número con horas, días o semanas.', [5, 6]],
            ['«During» va con algo que ocurre: durante el partido, «the match».', [7, 8]],
            ['«Before» pone una cosa antes de otra: lávate las manos antes de comer.', [9, 10, 11]],
            ['Detrás de «before» puede venir una acción completa: «you eat».', [10, 11]],
          ], 'From… to: de un punto a otro. For: cuánto dura. During: un evento. Before: antes de algo.'),
          toca('«She stayed with us ___ six days.» Toca la palabra que completa.', [2], ['from', 'during', 'for', 'to'],
            'Fíjate en lo que sigue al hueco: hay un número.', 'Con una cantidad de días se usa «for».'),
          margen('Pon al margen la palabra de cada hueco.', ['from… to', 'during', 'before'], [1, 2, 0],
            ['We heard thunder (truenos) ___ the storm.', 'Close the door ___ you leave.', 'We study ___ eight ___ ten.'], 'Mira qué viene después: un evento, una acción o dos horas.',
            '«During the storm», «before you leave» y «from eight to ten».')],
      ],
      '¿Se puede contar?': [
        ['Paso a paso: contar o medir',
          mira('La prueba es sencilla: ¿se puede poner un **número** delante de la palabra?', [['one chair', 'two chairs'], ['rice', 'bread', 'milk'], ['a kilo of rice', 'two glasses of milk'], ['many chairs', 'a few chairs'], ['much rice', 'a little rice']], [
            ['«One chair», «two chairs», una silla, dos sillas: se cuentan.', [0, 1]],
            ['«Rice», «bread» y «milk» son arroz, pan y leche: no se dice «two rices».', [2, 3, 4]],
            ['Se miden con kilos o vasos, pero la palabra sola no se cuenta.', [5, 6]],
            ['Para lo que se cuenta: «many», muchas, o «a few», unas pocas.', [7, 8]],
            ['Para lo que no se cuenta: «much», mucho, o «a little», un poco.', [9, 10]],
            ['Lo que se cuenta tiene plural; lo que se mide, casi nunca.', [1, 2]],
          ], 'Si admite número y plural: many o a few. Si se mide: much o a little.'),
          margen('Pon al margen qué palabras le sirven a cada una.', ['many / a few', 'much / a little'], [1, 0],
            ['sugar (azúcar)', 'pencils (lápices)'], 'Intenta poner «two» delante de cada palabra en inglés.',
            '«Sugar» se mide; «pencils» se cuentan.')],
      ],
      'Unir ideas': [
        ['Paso a paso: resultado, causa o sorpresa',
          mira('Lee **las dos ideas** por separado y pregunta qué hace la segunda con la primera.', [['The road was closed,', 'so', 'we walked.'], ['We stayed inside', 'because', 'it was cold.'], ['She ran fast,', 'although', 'her leg hurt.'], ['Call me', 'before', 'you leave.'], ['Tea', 'or', 'coffee?']], [
            ['El camino estaba cerrado y por eso caminamos: «so» trae el resultado.', [0, 1, 2], { 0: 'resultado' }],
            ['Nos quedamos adentro; el frío lo explica: «because» trae la causa.', [3, 4, 5], { 1: 'causa' }],
            ['Corrió rápido aunque le dolía la pierna: nadie lo esperaba, «although».', [6, 7, 8], { 2: 'sorpresa' }],
            ['«Before» habla de orden en el tiempo: llámame antes de irte.', [9, 10, 11], { 3: 'tiempo' }],
            ['«Or» es o: sirve para escoger entre dos cosas.', [12, 13, 14], { 4: 'escoger' }],
            ['Si cambias una palabra por otra, la oración puede quedar sin sentido.', [1, 4, 7]],
          ], 'So: resultado. Because: causa. Although: lo que no se esperaba. Before: antes. Or: escoger.'),
          margen('Pon la palabra que une cada pareja de ideas.', ['so', 'because', 'although'], [0, 2, 1],
            ['I was thirsty (con sed), ___ I drank water.', 'He passed, ___ he did not study.', 'They are happy ___ they won.'], 'Pregunta si la segunda idea es lo que pasó después, el motivo o algo raro.',
            'Tener sed lleva a tomar agua; pasar sin estudiar sorprende; ganar explica la alegría.')],
        ['Paso a paso: they, them e it',
          mira('Para no repetir, el inglés usa **pronombres**. Primero cuenta: ¿uno o varios?', [['The cats', 'are hungry.'], ['Feed', 'them.'], ['The lamp', 'is new.'], ['Do not break', 'it.']], [
            ['«Them» reemplaza a varios que reciben la acción.', [3]],
            ['«Feed them» es aliméntalos. ¿A quiénes? A los gatos.', [2, 3, 0]],
            ['«It» reemplaza a una sola cosa o a un animal.', [7]],
            ['«Do not break it»: no la rompas. Se habla de la lámpara.', [6, 7, 4]],
            ['«They» también son varios, pero ellos hacen la acción: «They are hungry».', [0, 1]],
            ['Comprueba con el verbo: ¿qué cosa puede recibir esa acción?', [2, 6]],
          ], 'They y them: varios. It: uno. Comprueba que la acción tenga sentido.'),
          toca('«I have a window and two chairs. I carry them.» Toca lo que reemplaza **them**.', [2], ['I', 'a window', 'two chairs'],
            'Esa palabra solo sirve cuando son varios.', '«Them» son las dos sillas.')],
        ['Paso a paso: encontrar el párrafo',
          mira('No hace falta releer todo: el **comienzo** de cada párrafo anuncia su tema.', [['My town is high in the mountains.'], ['Every Sunday there is a market.'], ['In the evening, bands play in the square.'], ['The old church needs new windows.']], [
            ['Pregunta «Where is the town?», ¿dónde queda?: es un lugar, párrafo uno.', [0], { 0: 'lugar' }],
            ['«What can you buy?», ¿qué se puede comprar?: el mercado, párrafo dos.', [1], { 1: 'compras' }],
            ['«Who plays at night?», ¿quién toca de noche?: las bandas, párrafo tres.', [2], { 2: 'música' }],
            ['«What does the church need?», ¿qué necesita la iglesia?: el cuatro.', [3], { 3: 'iglesia' }],
            ['«When» es cuándo: pide un momento o una hora.', [3]],
            ['«What happens?» es ¿qué pasa?: busca el comienzo que cuenta ese hecho.', [0, 1, 2, 3]],
            ['Une una palabra de la pregunta con la misma idea del comienzo.', [0, 1, 2, 3]],
          ], 'Entiende qué pide la pregunta y busca el comienzo que habla de ese tema.'),
          margen('Pon cada pregunta en el párrafo donde buscarías la respuesta.', ['When does it close?', 'Where is the school?', 'What do children learn?'], [1, 2, 0],
            ['Our school is next to the river.', 'There, children learn to swim.', 'The doors close at two.'], 'Fíjate en la palabra con que empieza cada pregunta.',
            'El lugar está en el uno, lo que aprenden en el dos y la hora en el tres.')],
        ['Paso a paso: cambiar sin cambiar la idea',
          mira('Para reemplazar una palabra, **pon cada opción** en el hueco y lee la oración entera.', [['The coffee is', 'bitter.'], ['not sweet', 'sweet'], ['Come', 'at once.'], ['immediately', 'tomorrow']], [
            ['Hay que cambiar «bitter», amargo, sin cambiar lo que se cuenta.', [1]],
            ['«Not sweet», no dulce, deja la idea igual.', [2, 1]],
            ['«Sweet», dulce, es lo contrario: se tacha.', [], undefined, [3]],
            ['«At once» es ya mismo, y «immediately» dice lo mismo.', [5, 6]],
            ['«Tomorrow», mañana, cuenta otra cosa: no sirve.', [], undefined, [7]],
            ['La trampa: el contrario cabe en la gramática, pero cambia la idea.', [1, 2]],
          ], 'Prueba cada opción: debe contar lo mismo, no lo contrario.'),
          toca('«The homework is ready.» Toca lo que dice **lo mismo** que «ready».', [0], ['finished', 'empty (vacía)', 'not ready'],
            'Descarta la contraria y la que habla de otra cosa.', '«Ready», listo, aquí cuenta lo mismo que «finished», terminado.')],
        ['Paso a paso: la prueba que desmiente',
          mira('Ante una frase **falsa**, busca en el texto su **tema** y compara los detalles.', [['The museum opens only on weekends.'], ['Children enter for free.'], ['The guides speak slowly.'], ['“It opens every day.”'], ['“Children buy a ticket.”']], [
            ['La primera frase falsa habla de los días en que abre.', [3]],
            ['El texto dice «only on weekends», solo los fines de semana.', [0], { 0: 'prueba' }],
            ['«Only», solamente, desmiente «every day», todos los días.', [0], undefined, [3]],
            ['La otra habla de niños y de boleta, «ticket»: busca «children».', [4, 1]],
            ['«For free» es gratis: entonces no compran boleta.', [1], { 1: 'prueba' }, [4]],
            ['Mira bien palabras como «only», «not», «never» y «free».', [0, 1]],
          ], 'Busca el mismo tema en el texto y mira la palabra que voltea la idea.'),
          toca('Es falso que «The park is empty at night». Toca la oración que lo **desmiente**.', [1], ['The park is next to the church.', 'Many people walk there at night.', 'It has tall trees.'],
            'Busca la oración que habla de la misma hora del día.', 'Si mucha gente camina allí de noche, no está vacío.')],
        ['Errores que quitan puntos con las palabras cortas',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['in Monday', 'on Monday'], ['many rice', 'a lot of rice'], ['because of it rained', 'because it rained'], ['for Monday to Friday', 'from Monday to Friday'], ['Although it rained, but we went.', 'Although it rained, we went.']], [
            ['Los días van con «on»: «on Monday».', [1], undefined, [0]],
            ['El arroz no se cuenta: nada de «many»; sirve «a lot of».', [3], undefined, [2]],
            ['Antes de una oración con verbo va «because», sin «of».', [5], undefined, [4]],
            ['La pareja es «from… to», no «for… to».', [7], undefined, [6]],
            ['Con «although» no se pone además «but»: sobra uno.', [9], undefined, [8]],
            ['Revisa la palabra corta y lo que viene justo después.', [1, 3, 5, 7, 9]],
          ], 'On con días, much o a lot of con lo que se mide, from… to, y nunca although con but.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 3], ['I have much books.', 'I have many books.', 'The class is in nine.', 'The class is at nine.'],
            'Revisa si la cosa se cuenta y qué palabra va con una hora.', 'Los libros llevan «many» y las horas llevan «at».')],
      ],
    },
    practica: {
      'Paso a paso: from, for, during y before': ['pista-tipo'],
      'Paso a paso: contar o medir': ['genero-o-cita'],
      'Paso a paso: resultado, causa o sorpresa': ['bisagras'],
      'Paso a paso: they, them e it': ['tira-referente'],
      'Paso a paso: encontrar el párrafo': ['donde-mirar'],
      'Paso a paso: cambiar sin cambiar la idea': ['cambia-palabra'],
      'Paso a paso: la prueba que desmiente': ['descarta-prueba'],
    },
    cierre: 'Cada palabra pequeña tiene un oficio: lugar, tiempo, cantidad o unión. Lee la oración entera.',
  });

  // ============================================================================================================ 3 · Comparing things
  xpDetalla('icf-en-gramatica-3', {
    antes: [
      ['Desde cero: dos hermanas, dos ciudades',
        mira('Empecemos desde cero con las **cosas** que se comparan en esta lección.', [['sister', 'mother', 'father'], ['city', 'town', 'capital'], ['museum', 'concert', 'traffic'], ['sea', 'fish', 'food'], ['trip', 'month', 'weekend'], ['jacket', 'internet', 'service']], [
          ['«Sister» es hermana, «mother», mamá, y «father», papá.', [0, 1, 2]],
          ['«City» es ciudad, «town», pueblo, y «capital», la ciudad principal del país.', [3, 4, 5]],
          ['«Museum» es museo, «concert», concierto, y «traffic», tráfico.', [6, 7, 8]],
          ['«Sea» es mar, «fish», pescado, y «food», comida.', [9, 10, 11]],
          ['«Trip» es viaje o trayecto, «month», mes, y «weekend», fin de semana.', [12, 13, 14]],
          ['«Jacket» es chaqueta, «internet» es internet, y «service», servicio.', [15, 16, 17]],
        ], 'city ciudad, town pueblo, sea mar, trip trayecto, jacket chaqueta.'),
        margen('Pon al margen qué quiere decir cada palabra.', ['pueblo', 'comida', 'trayecto', 'mar'], [2, 0, 3, 1],
          ['trip', 'town', 'sea', 'food'], 'Piensa cuáles son lugares y cuáles no.',
          'trip trayecto, town pueblo, sea mar y food comida.')],
      ['Desde cero: cómo es cada cosa',
        mira('Los **adjetivos** dicen cómo es algo. Estos son los que vas a comparar.', [['big', 'small', 'tiny'], ['hot', 'cold', 'high'], ['cheap', 'expensive'], ['near', 'far'], ['quiet', 'loud', 'relaxed'], ['lazy', 'tired', 'stubborn'], ['bored', 'exciting', 'terrible']], [
          ['«Big» es grande, «small», pequeño, y «tiny», diminuto.', [0, 1, 2]],
          ['«Hot» es caliente o caluroso, «cold», frío, y «high», alto.', [3, 4, 5]],
          ['«Cheap» es barato y «expensive», caro.', [6, 7]],
          ['«Near» es cerca y «far», lejos.', [8, 9]],
          ['«Quiet» es callado o tranquilo, «loud», ruidoso, y «relaxed», relajado.', [10, 11, 12]],
          ['«Lazy» es perezoso, «tired», cansado, y «stubborn», terco.', [13, 14, 15]],
          ['«Bored» es aburrido, así se siente alguien; «exciting», emocionante; «terrible», espantoso.', [16, 17, 18]],
        ], 'tiny diminuto, high alto, quiet tranquilo, loud ruidoso, stubborn terco.'),
        margen('Pon al margen qué quiere decir cada adjetivo.', ['terco', 'diminuto', 'ruidoso', 'perezoso'], [2, 0, 1, 3],
          ['loud', 'stubborn', 'tiny', 'lazy'], 'Piensa primero cuál habla de tamaño y cuál de sonido.',
          'loud ruidoso, stubborn terco, tiny diminuto y lazy perezoso.')],
      ['Desde cero: lo que hacen y dicen',
        mira('Y los **verbos** y expresiones de la historia de las dos hermanas.', [['grow up', 'visit', 'wear'], ['laugh at', 'leave', 'arrive'], ['argue', 'say', 'think'], ['listen', 'wait', 'spend'], ['on foot', 'close', 'everything'], ['never', 'however', 'on the other hand'], ['I can’t wait', 'earn', 'whole']], [
          ['«Grow up» es criarse, «visit», visitar, y «wear», llevar puesto.', [0, 1, 2]],
          ['«Laugh at» es reírse de, «leave», salir, y «arrive», llegar.', [3, 4, 5]],
          ['«Argue» es discutir, «say», decir (pasado «said»), y «think», creer.', [6, 7, 8]],
          ['«Listen» es escuchar, «wait», esperar, y «spend», pasar un tiempo.', [9, 10, 11]],
          ['«On foot» es a pie, «close», cercano, y «everything», todo.', [12, 13, 14]],
          ['«Never» es nunca; «however», sin embargo; «on the other hand», por otro lado.', [15, 16, 17]],
          ['«I can’t wait» es no veo la hora, «earn», ganar plata, y «whole», entero.', [18, 19, 20]],
        ], 'argue discutir, spend pasar tiempo, on foot a pie, never nunca, however sin embargo.'),
        margen('Pon al margen qué quiere decir cada verbo.', ['discutir', 'salir', 'pasar un tiempo'], [2, 0, 1],
          ['spend', 'argue', 'leave'], 'Recuerda en qué grupo salió cada uno: pelear, irse o quedarse un rato.',
          'spend pasar un tiempo, argue discutir y leave salir.')],
    ],
    luego: {
      'Igual o menos': [
        ['Paso a paso: la misma idea con otras palabras',
          mira('Una comparación se puede decir de **otra forma**. Primero mira quién tiene **más**.', [['My bag is not as heavy as yours.'], ['Your bag is heavier.'], ['My bag is heavier.'], ['huge', '=', 'very big'], ['great', '=', 'very good']], [
            ['Mi bolso no es tan pesado, «heavy», como el tuyo.', [0]],
            ['Entonces el tuyo pesa más: «heavier» cuenta lo mismo.', [1], { 1: 'sirve' }],
            ['La que dice que el mío pesa más lo voltea: se tacha.', [], undefined, [2]],
            ['Una palabra puede valer por dos: «huge» es muy grande.', [3, 4, 5]],
            ['Lo mismo pasa con «great», que es muy bueno.', [6, 7, 8]],
            ['Antes de escoger, di en español quién tiene más y quién menos.', [0, 1]],
          ], 'Dos frases dicen lo mismo si dejan arriba y abajo a las mismas cosas.'),
          toca('Toca la que dice **lo mismo** que «Pablo is not as old as Rita».', [1], ['Pablo is older than Rita.', 'Rita is older than Pablo.', 'They are the same age.'],
            'Primero decide quién tiene menos años.', 'Si Pablo no llega a la edad de Rita, ella es mayor.')],
      ],
      'El más de todos': [
        ['Paso a paso: ¿dos o el primero de todos?',
          mira('Hay dos tareas distintas: **comparar dos** o **escoger el primero** de un grupo.', [['Lima is', 'warmer than', 'Tunja.'], ['This is', 'the cheapest', 'shop.'], ['Eva is', 'as clever as', 'her aunt.'], ['It was', 'the most boring', 'day of my life.']], [
            ['«Than», que, avisa que se comparan dos: Lima es más cálida que Tunja.', [1, 0, 2], { 0: 'dos' }],
            ['«The cheapest», la más barata: se escoge una entre todas las tiendas.', [4, 5], { 1: 'el primero' }],
            ['«As… as», tan como, compara dos: Eva es tan lista, «clever», como su tía.', [7, 8], { 2: 'dos' }],
            ['«The most boring», el más aburrido: es el primero de todos los días.', [10], { 3: 'el primero' }],
            ['«Of my life», de mi vida, confirma que se escoge entre muchos.', [11]],
            ['En inglés: «comparing two» es comparar dos y «the top one», el primero.', [1, 4]],
          ], 'Than y as… as comparan dos; the con -est o the most escoge el primero de un grupo.'),
          margen('Pon al margen qué hace cada frase.', ['comparing two', 'the top one'], [1, 0],
            ['the oldest house in town', 'taller than my dad'], 'Mira las palabras que rodean al adjetivo: ¿cuántos entran en juego?',
            'La casa gana entre todas las del pueblo; la estatura se compara solo con papá.')],
        ['Paso a paso: voltear la comparación',
          mira('Si cambias **quién va primero**, la palabra que compara tiene que **voltearse**.', [['The tower is taller than the church.'], ['The church is shorter than the tower.'], ['My town has fewer parks than Cali.'], ['In my town the number of parks is lower.'], ['This road is better.', 'The other road is worse.']], [
            ['La torre es más alta, «taller», que la iglesia.', [0]],
            ['Visto desde la iglesia, ella es más baja, «shorter».', [1], { 1: 'volteada' }],
            ['«Fewer parks» es menos parques: se cuentan cosas.', [2]],
            ['«The number is lower» dice que la cantidad es menor; «higher», que es mayor.', [3]],
            ['«Better», mejor, y «worse», peor, también son una pareja de contrarios.', [4, 5]],
            ['Si ninguno tiene ventaja se dice «the same», lo mismo.', [0, 1]],
          ], 'Al cambiar el sujeto se usa la palabra contraria; con cantidades, higher o lower.'),
          toca('«A plane (avión) is faster than a boat.» Toca cómo es el **barco** frente al avión.', [1], ['faster', 'slower', 'as fast'],
            'Si el avión gana en velocidad, piensa qué le queda al barco.', 'El barco es «slower», más lento.'),
          margen('En la finca A hay diez perros y en la B, dos. En A hay un gato y en B, nueve. Compara la B.', ['higher', 'lower'], [1, 0],
            ['In B, the number of dogs is ___.', 'In B, the number of cats is ___.'], 'Compara en cada línea la cantidad de B con la de A.',
            'En B hay menos perros, «lower», y más gatos, «higher».')],
        ['Paso a paso: ¿de cuál de las dos habla?',
          mira('Cuando un texto habla de **dos lugares**, cada dato es de uno, del otro o de **both**, los dos.', [['My cousin lives in Tunja and I live in Neiva.'], ['Tunja is higher than my city.'], ['In Neiva, people drink more juice.'], ['Each city has a big park.']], [
            ['Primero mira quién vive dónde: yo, «I», en Neiva; mi primo en Tunja.', [0]],
            ['Para saber cuál es más alta, busca «higher»: habla de Tunja.', [1], { 1: 'Tunja' }],
            ['«My city», mi ciudad, es la de quien escribe: Neiva.', [1, 0]],
            ['Lo de tomar más jugo, «juice», está junto a Neiva.', [2], { 2: 'Neiva' }],
            ['«Each city» es cada ciudad: ese dato vale para las dos, «both».', [3], { 3: 'both' }],
          ], 'Busca la oración del dato y mira a qué lugar pertenece; si vale para ambos, es both.'),
          margen('«Cali is warm (cálida). Pasto is cool (fresca). People in both love music.» ¿De cuál habla?', ['Cali', 'Pasto', 'both'], [1, 2, 0],
            ['It is cooler.', 'People love music.', 'It is warmer.'], 'Vuelve a las tres oraciones y busca cada idea.',
            'Pasto es más fresca, Cali más cálida y la música es de las dos.')],
        ['Paso a paso: dicho, deducido o ausente',
          mira('Un dato puede estar **escrito**, **deducirse** de lo escrito o **no aparecer**.', [['Mía never eats meat.'], ['Today her aunt cooked chicken and rice.'], ['Mía had only rice.'], ['“Mía ate rice.”', '“Mía did not eat the chicken.”', '“Mía likes dogs.”']], [
            ['«It says so» es el texto lo dice: que comió arroz está escrito.', [2, 3]],
            ['«You can deduce it» es se deduce: no está igual, pero sale de las pistas.', [4]],
            ['Pistas: nunca come carne, «meat», y el pollo, «chicken», es carne.', [0, 1]],
            ['Además solo comió arroz: entonces no comió pollo.', [2, 4]],
            ['De los perros nadie habla: «it does not say», no lo dice.', [5]],
            ['No inventes: sin una pista en el texto, un dato no vale.', [0, 1, 2]],
          ], 'Escrito: it says so. Sale de pistas: you can deduce it. Sin pistas: it does not say.'),
          margen('«The pool (piscina) opens in June. It is May now.» Pon qué pasa con cada frase.', ['it says so', 'you can deduce it', 'it does not say'], [1, 2, 0],
            ['The pool is closed now.', 'The water is warm.', 'The pool opens in June.'], 'Compara cada frase con las dos oraciones y piensa en los meses.',
            'Abrir en junio está escrito; estar cerrada en mayo se deduce; del agua no se habla.')],
        ['Paso a paso: quién lo dijo',
          mira('Para saber de quién es una idea, busca el **verbo de decir** y su sujeto.', [['My friend Sol says that I talk a lot.'], ['I think that Sol is very funny.'], ['Our teacher said, “Sit down, please.”'], ['“You talk a lot.”']], [
            ['«Sol says», Sol dice: la idea que sigue es de Sol.', [0], { 0: 'Sol' }],
            ['Dice que yo hablo mucho: en el texto, «I» es quien escribe.', [0]],
            ['Dicho por Sol en voz alta sonaría «You talk a lot», tú hablas mucho.', [3, 0]],
            ['«I think», yo creo: esa idea es de quien escribe.', [1], { 1: 'writer' }],
            ['«Said», dijo, y las comillas muestran las palabras de la profesora.', [2], { 2: 'teacher' }],
            ['En «Sol says that I…», el «you» de Sol se vuelve «I» al contarlo.', [0, 3]],
          ], 'El sujeto de say, said o think es el dueño de la idea; fíjate cómo cambian I y you.'),
          margen('«Rafa says I sing badly (mal). I think Rafa dances well. Dad said, “Eat!”» ¿Quién lo diría?', ['Rafa', 'the writer', 'Dad'], [0, 2, 1],
            ['You sing badly.', 'Eat your food!', 'Rafa dances well.'], 'Busca en el texto el verbo de decir que acompaña cada idea.',
            'La crítica al canto es de Rafa, la orden es de papá y el elogio, de quien escribe.')],
        ['Paso a paso: la oración que dice que no',
          mira('Para mostrar que una frase es **falsa**, halla la oración que habla de lo mismo.', [['The library is the quietest place in town.'], ['My brother goes there twice a week.'], ['“The library is very loud.”'], ['“He goes there once a month.”']], [
            ['La primera falsa dice que la biblioteca es muy ruidosa, «loud».', [2]],
            ['El texto dice que es el lugar más tranquilo, «the quietest».', [0], { 0: 'prueba' }, [2]],
            ['La segunda falsa habla de cada cuánto va: «once a month».', [3]],
            ['«Once» es una vez y «twice», dos veces.', [1, 3]],
            ['«Twice a week», dos veces por semana, la desmiente.', [1], { 1: 'prueba' }, [3]],
            ['Compara adjetivos, números y palabras como «never» o «always», siempre.', [0, 1]],
          ], 'La prueba habla del mismo tema y trae un dato que no puede ser cierto a la vez.'),
          toca('Es falso que «Nora is the youngest in her class». Toca lo que lo **desmiente**.', [1], ['Nora likes her class.', 'Many classmates (compañeros) are younger than Nora.', 'Her class has thirty students.'],
            'Busca la oración que habla de edades.', 'Si muchos son menores que ella, no es la más joven.')],
        ['Errores que quitan puntos al comparar',
          mira('Estos son los **tropiezos** más comunes. Se tacha lo malo y queda lo bueno.', [['more big', 'bigger'], ['the most cheap', 'the cheapest'], ['as taller as', 'as tall as'], ['more good than', 'better than'], ['smaller that mine', 'smaller than mine']], [
            ['«Big» es corta: lleva -er, no «more».', [1], undefined, [0]],
            ['«Cheap» es corta: «the cheapest», sin «most».', [3], undefined, [2]],
            ['Entre «as» y «as» el adjetivo va sin -er.', [5], undefined, [4]],
            ['«Good» cambia entero: «better than».', [7], undefined, [6]],
            ['Después de la comparación va «than», no «that».', [9], undefined, [8]],
            ['Revisa el largo del adjetivo y la palabra que lo acompaña.', [1, 3, 5, 7, 9]],
          ], 'Corta: -er o -est. Nunca dos marcas a la vez. Than, con a: no that.'),
          toca('Toca las **dos** oraciones bien escritas.', [1, 2], ['She is more fast than me.', 'She is faster than me.', 'It is the most expensive car.', 'It is the expensivest car.'],
            'Cuenta si cada adjetivo es corto o largo.', '«Fast» es corto y lleva -er; «expensive» es largo y lleva «most».')],
      ],
    },
    practica: {
      'Paso a paso: la misma idea con otras palabras': ['cambia-palabra'],
      'Paso a paso: ¿dos o el primero de todos?': ['genero-o-cita'],
      'Paso a paso: voltear la comparación': ['ajusta-alcance'],
      'Paso a paso: ¿de cuál de las dos habla?': ['pinta-tipos'],
      'Paso a paso: dicho, deducido o ausente': ['dice-deduce'],
      'Paso a paso: quién lo dijo': ['pinta-voces'],
      'Paso a paso: la oración que dice que no': ['descarta-prueba'],
    },
    cierre: 'Dos se comparan con than o as… as; el primero lleva the. Mira siempre quién tiene más.',
  });
}
