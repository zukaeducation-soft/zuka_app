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
