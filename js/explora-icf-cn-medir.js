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
