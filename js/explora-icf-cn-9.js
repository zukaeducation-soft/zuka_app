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
