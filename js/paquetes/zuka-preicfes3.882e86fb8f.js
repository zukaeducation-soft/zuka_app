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
    conecta: 'icf-en-avisos-2',
    desde: [
      ['Desde cero: lo que se hace siempre',
        xpMira('hoja', 'Para lo que pasa **todos los días** o por costumbre se usa el **presente simple**.', { paras: [['I', 'get up', 'early.'], ['We', 'eat', 'rice.'], ['They', 'play', 'football.']] }, [
          ['En la lección de palabras viste cómo describir. Ahora, lo de cada día.', {}],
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
    conecta: 'icf-en-base-4',
    desde: [
      ['Desde cero: qué es un aviso',
        xpMira('dibujo', 'Antes de todo: un **aviso** es un letrero corto que te dice qué hacer o qué saber.', { dib: unAviso, v: { i: 0 }, alto: 200 }, [
          ['En la lección de órdenes viste «don\'t» y «must»: los avisos las usan a diario.', { i: 0 }],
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
    conecta: 'icf-en-verbos-3',
    desde: [
      ['Desde cero: el verbo cambia con el tiempo',
        xpMira('hoja', 'Antes de todo: en inglés el **mismo verbo** cambia un poquito según el día del que hablas.', { paras: [['Today', 'I walk', 'to school.'], ['Yesterday', 'I walked', 'to school.'], ['Tomorrow', 'I will walk', 'to school.']] }, [
          ['En la lección de ayer viste «-ed» y «went»: así se cuenta el pasado.', {}],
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
