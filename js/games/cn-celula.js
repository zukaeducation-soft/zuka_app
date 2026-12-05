// Preicfes · Ciencias · juegos del mundo «icf-cn-celula» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CELULA = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const azar = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tri = u => Math.abs((((u % 2) + 2) % 2) - 1);   // va y vuelve entre 0 y 1
  const ARR = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  const ABC = ['a', 'b', 'c'];
  const hAsa = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const vAsa = (k, x, y0, h, min, max, paso) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const riel = (K, x0, w, y, n) => { let s = K.l(x0, y, x0 + w, y, 'lm gr'); for (let i = 0; i <= n; i++) s += K.l(x0 + i / n * w, y - 4, x0 + i / n * w, y + 4, 'lm'); return s; };
  const velo = (K, o, s) => `<g opacity="${K.n(cl(o, 0, 1))}">${s}</g>`;
  const ficha = (x, y, s) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="13"/><text x="${r2(x)}" y="${r2(y + 4)}" style="text-anchor:middle;font-size:${String(s).length > 3 ? 9 : 12}px">${s}</text></g>`;
  const sello = (K, x, y, s, bien) => K.c(x, y, 13, bien ? 'bien' : 'mal') + K.t(x, y + 4, s, 's');
  const elipse = (K, x, y, rx, ry, cls, extra = '') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${K.n(Math.max(0, rx))}" ry="${K.n(Math.max(0, ry))}"${extra}/>`;
  const aro = (K, x, y, r, cls) => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}" fill="none"/>`;
  const signo = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
  const sal = (K, n, x, y, w, h, semilla = 0) => { let s = ''; for (let j = 0; j < n; j++) s += K.c(x + azar(j * 3 + semilla) * w, y + azar(j * 7 + semilla + 50) * h, 1.8, 'fk'); return s; };

  // Glóbulo rojo: disco con su hoyuelo. e = −1 arrugado, 0 normal, 1 hinchado, 1.6 o más reventado.
  const globulo = (K, x, y, r, e) => {
    if (e >= 1.6) {
      let s = K.arc(K.n(x), K.n(y), K.n(r * 1.35), 25, 150, 'lf d') + K.arc(K.n(x), K.n(y), K.n(r * 1.35), 205, 330, 'lf d');
      for (let j = 0; j < 8; j++) s += K.c(x + (azar(j + 3) - 0.5) * r * 3.2, y + (azar(j + 19) - 0.5) * r * 2.3, 2.3, 'fF sn');
      return s;
    }
    const R = r * (e < 0 ? lerp(1, 0.74, -e) : lerp(1, 1.32, Math.min(1, e)));
    if (e < -0.05) {
      const pts = [];
      for (let j = 0; j < 20; j++) { const a = j / 20 * 6.2832, q = R * (j % 2 ? lerp(1, 0.72, -e) : lerp(1, 1.14, -e)); pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q * 0.9]); }
      return K.p(pts, 'ff') + elipse(K, x, y, R * 0.34, R * 0.26, 'ff');
    }
    return elipse(K, x, y, R, R * 0.9, 'ff') + (e < 0.7 ? elipse(K, x - R * 0.06, y - R * 0.04, R * 0.46 * (1 - e * 0.6), R * 0.36 * (1 - e * 0.6), 'ff') : '')
      + `<path class="xl lf" fill="none" opacity=".6" d="M${K.n(x - R * 0.72)} ${K.n(y - R * 0.3)} A${K.n(R)} ${K.n(R * 0.9)} 0 0 1 ${K.n(x - R * 0.2)} ${K.n(y - R * 0.76)}"/>`;
  };
  // Célula vegetal: pared rígida, membrana por dentro, vacuola, cloroplastos y núcleo. Con e < 0 la membrana se despega de la pared.
  const vegetal = (K, x, y, e) => {
    const roto = e >= 1.6, k = e < 0 ? lerp(0.88, 0.6, -e) : lerp(0.88, 0.98, Math.min(1, e));
    let s = roto ? K.pl([[x - 20, y - 36], [x - 48, y - 36], [x - 48, y + 36], [x + 48, y + 36], [x + 48, y - 10]], 'lo gr d') : K.r(x - 48, y - 36, 96, 72, 'fo', 9);
    s += K.r(x - 48 * k, y - 36 * k, 96 * k, 72 * k, 'su', 12) + K.r(x - 30 * k, y - 20 * k, 46 * k, 40 * k, 'ag', 10);
    for (let j = 0; j < 6; j++) s += elipse(K, x + (-38 + (j * 31) % 76) * k, y + (-28 + (j * 23) % 56) * k, 6, 3.4, 'fo');
    return s + K.c(x + 30 * k, y + 16 * k, 8 * k, 'fa');
  };

  // ══ icf-cn-celula-1 · Célula y transporte ══

  // La membrana escoge: lo pequeño y sin carga cruza la capa de grasa, lo cargado necesita una puerta y lo enorme no pasa.
  const MP = { X: k => 34 + k * 78, Y: [34, 60, 86], top: 110, bot: 146 };
  const MPN = ['', 'cruza sola', 'por una puerta', 'no pasa'];
  XG.tacto('celula-membrana-puertas', {
    guia: ARR('Lleva cada sustancia sobre el camino de la membrana que le toca.'),
    pie: 'Arrastra cada sustancia hasta su camino.', alto: () => 212,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.sus.map((q, i) => ({ k: ABC[i], min: 0, max: 3, paso: 1, teclaH: true, en: v => [MP.X(v[ABC[i]]), MP.Y[i]], de: x => (x - 34) / 78, cara: (x, y) => ficha(x, y, q[0]) })),
    ok: (v, p) => p.sus.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.sus.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.sus.map(q => `${q[0]}: ${MPN[q[1]]}`).join('; '),
    dib(v, K, p, f) {
      let s = K.t(334, 16, 'afuera', 's tm', 'end') + K.t(334, 204, 'dentro de la célula', 's tm', 'end');
      for (let x = 14; x <= 326; x += 12) {
        if (Math.abs(x - MP.X(2)) < 22) continue;
        s += K.l(x, MP.top + 9, x, MP.top + 17, 'lg') + K.c(x, MP.top + 5, 4.5, 'fg') + K.l(x, MP.bot - 9, x, MP.bot - 17, 'lg') + K.c(x, MP.bot - 5, 4.5, 'fg');
      }
      s += K.r(MP.X(2) - 18, MP.top - 4, 12, 44, 'fa', 5) + K.r(MP.X(2) + 6, MP.top - 4, 12, 44, 'fa', 5);
      [1, 2, 3].forEach(k => { s += K.l(MP.X(k), 22, MP.X(k), MP.top - 8, 'ls d') + K.t(MP.X(k), 166, MPN[k], 's'); });
      p.sus.forEach((q, i) => {
        const k = cl(Math.round(v[ABC[i]]), 0, 3);
        if (f <= 0) return;
        const X = MP.X(q[1]) + (i - 1) * 3, y = q[1] === 3 ? MP.Y[i] + (MP.top - 12 - MP.Y[i]) * tri(f * 2) : lerp(MP.Y[i], 186, f);
        s += K.f(f, sello(K, MP.X(k), MP.Y[i], q[0], k === q[1])) + K.c(X, y, 5, 'fA');
      });
      return s;
    },
    aviso(v, p) {
      const q = p.sus.find((u, i) => v[ABC[i]] !== u[1]) || p.sus[0];
      return q[1] === 1 ? `${q[2]} es pequeño y no tiene carga: piensa qué necesita algo así para atravesar la capa de grasa.`
        : q[1] === 2 ? `${q[2]} es pequeño, pero tiene carga, y la capa de grasa rechaza lo cargado: piensa por dónde puede pasar.`
          : `${q[2]} es enorme al lado de un canal: piensa si cabe por alguno de los caminos.`;
    },
    bien: () => 'La membrana es selectiva: lo pequeño y sin carga cruza solo, lo cargado usa una puerta de proteína y lo muy grande no pasa.',
  });

  // Difusión entre dos cámaras de distinto tamaño: se iguala la concentración, no la cantidad.
  const dcSol = p => (p.izq + p.der) * p.vi / (p.vi + p.vd);
  XG.tacto('celula-difusion-camaras', {
    guia: ARR('Desliza la ficha: las partículas pasan de una cámara a la otra.'),
    pie: 'Escoge cuántas partículas quedan a la izquierda.', alto: () => 226, vive: true,
    ini: p => ({ n: p.izq }),
    asas: p => [hAsa('n', 40, 260, 196, 0, p.izq + p.der, 1)],
    ok: (v, p) => v.n === dcSol(p),
    sol: p => ({ n: dcSol(p) }),
    texto: p => `${dcSol(p)} a la izquierda y ${p.izq + p.der - dcSol(p)} a la derecha`,
    vivo: (v, p) => `izquierda: ${Math.round(v.n)} · derecha: ${p.izq + p.der - Math.round(v.n)}`,
    dib(v, K, p, f, mem) {
      const T = p.izq + p.der, n = cl(Math.round(v.n), 0, T), rel = mem.reloj || 0, xm = 30 + 280 * p.vi / (p.vi + p.vd), bien = n === dcSol(p);
      let s = K.r(30, 34, xm - 30, 120, f > 0 ? (bien ? 'bien' : 'mal') : 'ag', 4) + K.r(xm, 34, 310 - xm, 120, f > 0 ? (bien ? 'bien' : 'mal') : 'ag', 4) + K.l(xm, 34, xm, 154, 'la d');
      s += K.t((30 + xm) / 2, 24, '1 parte', 's tm') + K.t((xm + 310) / 2, 24, `${p.vd / p.vi} partes de agua`, 's tm');
      for (let j = 0; j < T; j++) {
        const izq = j < n, x0 = izq ? 36 : xm + 6, w = (izq ? xm - 30 : 310 - xm) - 12, a = azar(j * 3 + 1), b = azar(j * 5 + 2);
        s += K.c(x0 + w * tri(a * 2 + rel * (0.15 + a * 0.2)), 42 + 104 * tri(b * 2 + rel * (0.12 + b * 0.2)), 4, 'fA sn');
      }
      s += K.f(f, K.t((30 + xm) / 2, 172, `${r1(n / p.vi)} por parte`, bien ? 's to' : 's tf') + K.t((xm + 310) / 2, 172, `${r1((T - n) / p.vd)} por parte`, bien ? 's to' : 's tf'));
      return s + riel(K, 40, 260, 196, T) + K.t(170, 221, `quedan a la izquierda: ${n}`, 's ta');
    },
    aviso: (v, p) => (v.n * 2 === p.izq + p.der ? 'Repartir por mitades iguala la cantidad, no la concentración: en la cámara pequeña quedarían mucho más apretadas y seguirían saliendo.'
      : v.n > dcSol(p) ? 'A la izquierda siguen más apretadas que a la derecha: todavía pasarían más partículas hacia la derecha.'
        : 'Así quedarían más apretadas a la derecha que a la izquierda: se devolverían hasta emparejar.'),
    bien: p0 => 'La difusión se detiene cuando hay la misma cantidad en cada parte de agua, no cuando hay el mismo número a cada lado. Siguen cruzando, pero tantas de ida como de vuelta.',
  });

  // Tubo en U con membrana que solo deja pasar el agua: el nivel sube del lado más salado hasta emparejar la concentración.
  const toY = V => 166 - (V - 40) * 0.9, toSol = p => 2 * p.vol * p.a / (p.a + p.b);
  XG.tacto('celula-tubo-osmosis', {
    guia: ARR('Sube o baja el nivel del brazo izquierdo: lo que gana un lado lo pierde el otro.'),
    pie: 'Arrastra el nivel del agua del brazo izquierdo.', alto: () => 222,
    ini: p => ({ L: p.vol }),
    asas: () => [{ k: 'L', min: 40, max: 160, paso: 10, cara: XG.asa.v, en: v => [110, toY(v.L)], de: (x, y) => 40 + (166 - y) / 0.9 }],
    ok: (v, p) => v.L === toSol(p),
    sol: p => ({ L: toSol(p) }),
    texto: p => `${toSol(p)} mL a la izquierda y ${2 * p.vol - toSol(p)} mL a la derecha`,
    vivo: (v, p) => `izquierda: ${r1(v.L)} mL · derecha: ${r1(2 * p.vol - v.L)} mL`,
    dib(v, K, p, f) {
      const L = cl(v.L, 40, 160), R = 2 * p.vol - L, yl = toY(L), yr = toY(R), bien = Math.abs(L - toSol(p)) < 1e-6;
      let s = K.r(82, yl, 56, 196 - yl, 'ag', 0) + K.r(202, yr, 56, 196 - yr, 'ag', 0) + K.r(138, 170, 64, 26, 'ag', 0);
      s += sal(K, p.a * 3, 86, yl + 6, 48, 186 - yl, 1) + sal(K, p.b * 3, 206, yr + 6, 48, 186 - yr, 9);
      s += K.pl([[82, 40], [82, 196], [258, 196], [258, 40]], 'la') + K.pl([[138, 40], [138, 170], [202, 170], [202, 40]], 'la') + K.l(170, 170, 170, 196, 'lf d');
      [40, 80, 120, 160].forEach(V => { s += K.l(76, toY(V), 82, toY(V), 'lm') + K.t(72, toY(V) + 4, V, 's tm', 'end') + K.l(258, toY(V), 264, toY(V), 'lm') + K.t(268, toY(V) + 4, V, 's tm', 'start'); });
      s += K.t(110, 32, `${p.a} g de sal`, 's') + K.t(230, 32, `${p.b} g de sal`, 's') + K.t(170, 214, 'membrana: solo deja pasar el agua', 's tm');
      return s + K.f(f, K.t(100, 16, `${r1(p.a / L * 100)} g por 100 mL`, bien ? 's to' : 's tf') + K.t(240, 16, `${r1(p.b / R * 100)} g por 100 mL`, bien ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.L < p.vol ? 'El agua no se va hacia el lado con menos sal: allá hay menos sustancia disuelta. Mira cuál brazo está más concentrado.'
      : v.L > toSol(p) ? 'Con tanta agua, el brazo izquierdo quedaría menos concentrado que el derecho y el agua se devolvería.'
        : 'El brazo izquierdo todavía queda más concentrado que el derecho: seguiría entrando agua. Compara la sal con el agua de cada lado.'),
    bien: (v, p) => `El agua pasa al lado más salado hasta emparejar: ${p.a} g en ${toSol(p)} mL y ${p.b} g en ${2 * p.vol - toSol(p)} mL dan la misma concentración.`,
    lee: (v, p) => `$\\dfrac{${p.a}}{${r1(v.L)}}$ frente a $\\dfrac{${p.b}}{${r1(2 * p.vol - v.L)}}$ gramos por mL`,
  });

  // El suero: la sal que deja el agua de afuera igual de concentrada que el interior del glóbulo rojo.
  const sgC = (v, p) => v.g / p.vol * 100;
  const sgE = (v, p) => { const c = sgC(v, p), d = c - p.dentro; return Math.abs(d) < 1e-6 ? 0 : d > 0 ? -cl(d / p.dentro, 0.4, 1) : c < p.dentro * 0.45 ? 2 : cl(-d / p.dentro * 1.6, 0.4, 1); };
  XG.ensayo('celula-suero-globulo', {
    guia: ARR('Arrastra los gramos de sal del suero y toca ▶: el glóbulo muestra qué le pasa.'),
    pie: 'Escoge la sal del suero y échale los glóbulos.', alto: () => 232, ms: 2400, vive: true,
    lanza: () => [306, 208],
    ini: () => ({ g: 0 }),
    asas: p => [hAsa('g', 40, 216, 208, 0, p.max, 0.25)],
    logra: (v, p) => Math.abs(sgC(v, p) - p.dentro) < 1e-6,
    resultado: (v, p) => { const e = sgE(v, p); return e === 0 ? 'Igual concentración adentro y afuera: entra tanta agua como sale y el glóbulo no cambia.' : e < 0 ? `Con ${r2(v.g)} g hay más sal afuera que adentro: sale agua y el glóbulo se arruga.` : `Con ${r2(v.g)} g hay menos sal afuera que adentro: entra agua y el glóbulo ${e >= 1.6 ? 'revienta' : 'se hincha'}.`; },
    sol: p => ({ g: p.dentro * p.vol / 100 }), texto: p => `${p.dentro * p.vol / 100} g de sal`,
    aviso: p0 => 'Lo que debe coincidir es la proporción de sal en el agua, no los gramos: el suero tiene más de 100 mL, así que necesita más sal que la que cabe en 100 mL de sangre.',
    bien: (v, p) => `${p.dentro} g por cada 100 mL son ${p.dentro} × ${p.vol / 100} = ${r2(p.dentro * p.vol / 100)} g en ${p.vol} mL: con la misma concentración adentro y afuera, el glóbulo ni se hincha ni se arruga.`,
    lee: (v, p) => `$${r2(v.g)} \\div ${p.vol} \\times 100 = ${r2(sgC(v, p))}$ g por cada 100 mL`,
    dib(v, K, p, t, mem) {
      const g = cl(v.g, 0, p.max), e = sgE({ g }, p) * t, rel = mem.reloj || 0;
      let s = K.r(28, 52, 96, 112, 'fc', 6) + K.r(29, 70, 94, 93, 'ag', 5) + sal(K, Math.round(g * 8), 34, 76, 84, 82, 4);
      s += K.t(76, 42, `${p.vol} mL de agua`, 's tm') + K.t(76, 182, `sal: ${r2(g)} g`, 's ta');
      s += K.c(232, 104, 66, 'fc') + K.t(232, 28, 'glóbulos rojos en ese suero', 's tm');
      [[208, 88], [258, 98], [228, 136]].forEach(([x, y], j) => { s += globulo(K, x, y + Math.sin(rel * 1.3 + j * 2) * 2, 17, e); });
      if (t >= 1) s += K.t(232, 186, e === 0 ? 'no cambian' : e < 0 ? 'se arrugan' : e >= 1.6 ? 'revientan' : 'se hinchan', e === 0 ? 's to' : 's tf');
      s += riel(K, 40, 216, 208, p.max * 2);
      for (let n = 0; n <= p.max; n++) s += K.t(40 + n / p.max * 216, 227, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.g / p.max * 216, 208, 4, 'fM rastro'); });
      return s;
    },
  });

  // La bomba: subir la concentración de adentro, donde ya hay más, solo se logra gastando ATP; un canal abierto deja escapar.
  const byFin = (v, p) => Math.max(p.fuera, p.dentro + p.porAtp * Math.round(v.atp) - p.fuga * Math.round(v.can));
  XG.ensayo('celula-bomba-yodo', {
    guia: ARR('Escoge cuántos ATP gasta la bomba y cuántos canales quedan abiertos, y toca ▶.'),
    pie: 'Ajusta la bomba y los canales, y pon a correr.', alto: () => 238, ms: 2400,
    lanza: () => [306, 212],
    ini: p => ({ atp: 0, can: p.abiertos }),
    asas: p => [hAsa('atp', 40, 200, 212, 0, p.maxAtp, 1), vAsa('can', 22, 150, 66, 0, 3, 1)],
    logra: (v, p) => v.can === 0 && byFin(v, p) === p.meta,
    resultado: (v, p) => `Adentro quedó en ${byFin(v, p)}: la bomba metió ${p.porAtp * v.atp}${v.can ? ` y por ${v.can === 1 ? 'el canal abierto' : `los ${v.can} canales abiertos`} se devolvieron ${Math.min(p.fuga * v.can, p.dentro + p.porAtp * v.atp - p.fuera)}` : ''}.`,
    sol: p => ({ atp: (p.meta - p.dentro) / p.porAtp, can: 0 }), texto: p => `${(p.meta - p.dentro) / p.porAtp} ATP y los canales cerrados`,
    aviso: p0 => 'Por un canal abierto el yodo va a favor: sale, porque adentro hay más. Subir todavía más la concentración de adentro es ir en contra, y eso solo lo hace la bomba, gastando ATP.',
    bien: (v, p) => `Faltaban ${p.meta} − ${p.dentro} = ${p.meta - p.dentro} y cada ATP mete ${p.porAtp}: ${(p.meta - p.dentro) / p.porAtp} ATP, con los canales cerrados para que nada se devuelva. Ir de menos a más cuesta energía.`,
    lee: (v, p) => `$${p.dentro} + ${p.porAtp} \\times ${v.atp} - ${p.fuga} \\times ${v.can} = ${p.dentro + p.porAtp * v.atp - p.fuga * v.can}$`,
    dib(v, K, p, t, mem) {
      const atp = cl(Math.round(v.atp), 0, p.maxAtp), can = cl(Math.round(v.can), 0, 3), n = Math.round(lerp(p.dentro, byFin({ atp, can }, p), t));
      let s = K.r(40, 30, 88, 140, 'ag', 4) + K.t(84, 22, 'agua de mar', 's tm') + K.r(128, 30, 196, 140, 'su', 14) + K.t(226, 22, 'célula del alga', 's tm');
      for (let j = 0; j < p.fuera * 2; j++) s += K.c(52 + azar(j + 5) * 62, 44 + azar(j + 31) * 112, 3.5, 'fA sn');
      for (let j = 0; j < n * 2; j++) s += K.c(152 + (j % 8) * 21 + azar(j) * 6, 48 + Math.floor(j / 8) * 19 + azar(j + 70) * 5, 3.5, 'fA sn');
      s += K.c(128, 54, 13, 'fg') + K.t(128, 58, 'ATP', 's');
      [96, 122, 148].forEach((y, j) => { s += j < can ? K.r(121, y - 7, 14, 14, 'fop', 0) + K.l(121, y - 7, 135, y - 7, 'la') + K.l(121, y + 7, 135, y + 7, 'la') : K.r(123, y - 7, 10, 14, 'fz', 2); });
      if (t > 0 && t < 1) {
        if (atp > 0) for (let j = 0; j < 3; j++) s += K.c(lerp(96, 160, (t * 3 + j / 3) % 1), 54, 3.5, 'fA sn');
        [96, 122, 148].forEach((y, j) => { if (j < can) s += K.c(lerp(160, 96, (t * 3 + j / 3) % 1), y, 3.5, 'fA sn'); });
      }
      s += K.t(84, 186, `afuera: ${p.fuera} por gota`, 's tm') + K.t(226, 186, `adentro: ${n} por gota`, 's ta');
      s += K.l(22, 150, 22, 84, 'lm') + [0, 1, 2, 3].map(j => K.l(18, 150 - j * 22, 26, 150 - j * 22, 'lm')).join('') + K.t(24, 72, 'canales', 's tm') + K.t(22, 174, can, 's ta');
      s += riel(K, 40, 200, 212, p.maxAtp) + K.t(40, 233, `ATP que gasta la bomba: ${atp}`, 's ta', 'start');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.atp / p.maxAtp * 200, 212, 4, 'fM rastro'); });
      return s;
    },
  });

  // Tres vasos con distinta sal: en cada uno, el agua entra a la tajada, sale de ella o entra tanta como sale.
  const PV = { X: [62, 170, 278] }, pvDir = (p, i) => Math.sign(r2(p.dentro - p.vasos[i]));
  XG.tacto('celula-pepino-vasos', {
    guia: ARR('Corre la ficha de cada vaso hacia «entra» o «sale»; en el centro, entra tanta como sale.'),
    pie: 'Decide hacia dónde va el agua en cada vaso.', alto: () => 226,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.vasos.map((c, i) => ({ k: ABC[i], min: -1, max: 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PV.X[i] + v[ABC[i]] * 28, 194], de: x => (x - PV.X[i]) / 28 })),
    ok: (v, p) => p.vasos.every((c, i) => v[ABC[i]] === pvDir(p, i)),
    sol: p => Object.fromEntries(p.vasos.map((c, i) => [ABC[i], pvDir(p, i)])),
    texto: p => p.vasos.map((c, i) => `${c} %: ${['sale', 'entra tanta como sale', 'entra'][pvDir(p, i) + 1]}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.vasos.forEach((c, i) => {
        const X = PV.X[i], k = cl(Math.round(v[ABC[i]]), -1, 1), d = pvDir(p, i), r = 19 * (1 + 0.22 * d * f);
        s += K.t(X, 22, `${c} % de sal`, 's') + K.r(X - 42, 32, 84, 132, f > 0 ? (k === d ? 'bien' : 'mal') : 'fc', 6) + K.r(X - 41, 46, 82, 117, 'ag', 5) + sal(K, Math.round(c * 7), X - 36, 52, 72, 104, i * 11);
        s += K.c(X, 104, r, 'fo') + K.c(X, 104, r * 0.62, 'su');
        for (let j = 0; j < 6; j++) s += elipse(K, X + Math.cos(j * 1.047) * r * 0.36, 104 + Math.sin(j * 1.047) * r * 0.36, 2.6, 1.5, 'fg');
        if (k === 1) s += K.ar(X - 39, 104, X - 23, 104, 'la') + K.ar(X + 39, 104, X + 23, 104, 'la');
        if (k === -1) s += K.ar(X - 23, 104, X - 39, 104, 'la') + K.ar(X + 23, 104, X + 39, 104, 'la');
        s += K.l(X - 28, 194, X + 28, 194, 'lm gr') + K.t(X - 28, 218, 'sale', 's tm') + K.t(X + 28, 218, 'entra', 's tm');
        s += K.f(f, K.t(X, 178, `masa: ${signo(p.cambio[i])} %`, k === d ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, p.vasos.findIndex((c, j) => v[ABC[j]] !== pvDir(p, j))), c = p.vasos[i], d = pvDir(p, i);
      return d === 0 ? `En el vaso de ${c} % la concentración es la misma adentro y afuera: el agua sigue cruzando, pero ningún lado gana.`
        : `En el vaso de ${c} % hay ${d < 0 ? 'más' : 'menos'} sal afuera que dentro del pepino (${p.dentro} %): el agua va hacia donde hay más sal disuelta.`;
    },
    bien: p0 => 'El agua va hacia donde hay más sal disuelta: sale en el vaso más salado, entra en el menos salado y, con igual concentración, entra tanta como sale.',
  });

  // En movimiento: la misma gota de agua hace cosas distintas según la sal de afuera y según la célula tenga pared o no.
  const GP = { X: k => 80 + (k + 1) * 66, N: ['se arruga', 'queda igual', 'se hincha', 'revienta'] };
  const gpMeta = t => (t.fuera > t.dentro ? -1 : t.cel === 'vegetal' ? 1 : 2);
  XG.suelta('celula-gota-pared', {
    guia: ARR('Arrastra la ficha hasta lo que le pasará a la célula y suéltala: el agua empieza a cruzar.'),
    alto: 226, ms: 2200, pie: 'Arrastra la ficha y suéltala.',
    asa: () => ({ min: -1, max: 2, paso: 1, ini: 0, cara: XG.asa.h, en: x => [GP.X(x), 194], de: px => (px - 80) / 66 - 1 }),
    meta: t => gpMeta(t),
    dib(t, x, K, p, f) {
      const m = gpMeta(t), e = f > 0 ? m * f : x;
      let s = K.t(170, 14, t.medio, 's tm') + K.r(70, 22, 200, 142, 'fc', 8) + K.r(71, 36, 198, 127, 'ag', 7) + sal(K, Math.round(t.fuera * 8), 78, 42, 184, 114, 3);
      s += t.cel === 'vegetal' ? vegetal(K, 170, 98, e) : globulo(K, 170, 98, 30, e);
      s += K.l(80, 194, 278, 194, 'lm gr');
      GP.N.forEach((n, j) => { s += K.l(GP.X(j - 1), 190, GP.X(j - 1), 198, 'lm') + K.t(GP.X(j - 1), 218, n, f >= 1 && j - 1 === m ? 's to' : 's tm'); });
      if (f > 0) s += K.c(GP.X(x), 194, 6, x === m ? 'fo' : 'ff');
      return s;
    },
    falla: (t, x) => { const m = gpMeta(t); return m === 2 && x === 1 ? 'El glóbulo rojo no tiene pared que lo frene: el agua sigue entrando hasta que la membrana no aguanta más.' : t.cel === 'vegetal' && x === 2 ? 'La pared rígida de la célula vegetal resiste la presión: se llena y se pone tiesa, pero no se rompe.' : m === -1 && x > 0 ? 'Afuera hay más sal que adentro: el agua no entra a la célula, sale de ella.' : m > 0 && x < 0 ? 'Afuera no hay sal y adentro sí: el agua va hacia adentro, no hacia afuera.' : 'Compara dónde hay más sal disuelta, adentro o afuera, y recuerda si esa célula tiene pared.'; },
    cuenta: t => `${t.nom}: ${['sale agua y se arruga', '', 'entra agua, se hincha y la pared aguanta', 'entra agua hasta que revienta'][gpMeta(t) + 1]}`,
  });

  // ══ icf-cn-celula-2 · Sistemas del cuerpo y homeostasis ══

  // La dosis de insulina: las células solo toman la glucosa si hay insulina; de más, la glucosa cae demasiado.
  const idFin = (v, p) => p.g0 - p.baja * v.u, idY = g => 176 - (cl(g, 20, 280) - 40) / 240 * 140;
  XG.ensayo('celula-insulina-dosis', {
    guia: ARR('Arrastra las unidades de insulina y toca ▶: la curva muestra cómo queda la glucosa.'),
    pie: 'Escoge la dosis y aplícala.', alto: () => 240, ms: 2400,
    lanza: () => [306, 214],
    ini: () => ({ u: 0 }),
    asas: p => [hAsa('u', 40, 192, 214, 0, p.max, 1)],
    logra: (v, p) => idFin(v, p) >= p.lo && idFin(v, p) <= p.hi,
    resultado: (v, p) => { const g = idFin(v, p); return `Con ${v.u} ${v.u === 1 ? 'unidad' : 'unidades'} la glucosa queda en ${g} mg/dL: ${g > p.hi ? 'sigue alta, a las células les falta insulina para tomarla' : g < p.lo ? 'bajó demasiado, es una hipoglucemia' : 'dentro de la franja sana'}.`; },
    sol: p => ({ u: Math.ceil((p.g0 - p.hi) / p.baja) }), texto: p => `${Math.ceil((p.g0 - p.hi) / p.baja)} unidades`,
    aviso: p0 => 'La insulina es la llave para que las células tomen glucosa: con poca, el azúcar se queda en la sangre; con demasiada, las células toman de más y la glucosa cae por debajo de lo sano.',
    bien: (v, p) => `Hay que bajar de ${p.g0} hasta la franja de ${p.lo} a ${p.hi}: ${v.u} unidades bajan ${p.baja * v.u} y la dejan en ${idFin(v, p)} mg/dL. Sin insulina, la glucosa no entra a las células.`,
    lee: (v, p) => `$${p.g0} - ${p.baja} \\times ${v.u} = ${idFin(v, p)}$ mg/dL`,
    dib(v, K, p, t, mem) {
      const u = cl(Math.round(v.u), 0, p.max), fin = idFin({ u }, p);
      let s = K.t(51, 46, 'insulina', 's tm') + K.r(40, 54, 22, 104, 'fc', 6) + K.r(48, 158, 6, 14, 'fz', 1);
      for (let j = 0; j < u; j++) s += K.r(43, 144 - j * 11, 16, 9, 'fA', 2);
      s += K.t(51, 190, `${u} u`, 's ta');
      s += K.r(150, idY(p.hi), 170, idY(p.lo) - idY(p.hi), 'su', 0) + K.l(150, 176, 320, 176, 'lm') + K.l(150, 176, 150, 30, 'lm') + K.t(150, 22, 'glucosa (mg/dL)', 's tm', 'start');
      [p.g0, p.hi, p.lo].forEach(g => { s += K.t(144, idY(g) + 4, g, 's tm', 'end') + K.l(146, idY(g), 150, idY(g), 'lm'); });
      s += K.l(150, idY(70), 320, idY(70), 'lf d') + K.t(318, idY(70) + 14, 'hipoglucemia', 's tf', 'end') + K.t(235, 190, 'horas después de la dosis', 's tm');
      const pts = [];
      for (let j = 0; j <= 20; j++) { const q = j / 20 * t; pts.push([150 + q * 170, idY(lerp(p.g0, fin, 1 - (1 - q) * (1 - q)))]); }
      s += (t > 0 ? K.pl(pts, 'la gr') : '') + K.c(pts[pts.length - 1][0], pts[pts.length - 1][1], 5, 'fA');
      mem.rastros.forEach(q => { s += K.c(326, idY(idFin(q.v, p)), 3.5, 'fM rastro') + K.c(40 + q.v.u / p.max * 192, 214, 4, 'fM rastro'); });
      s += riel(K, 40, 192, 214, p.max);
      for (let n = 0; n <= p.max; n += 2) s += K.t(40 + n / p.max * 192, 234, n, 's tm');
      return s;
    },
  });

  // Tres pacientes y cuatro órganos: del dato de la sangre que se sale de lo normal al órgano que está fallando.
  const FO = { X: k => 24 + k * 66, Y: [122, 160, 198], N: ['pulmón', 'páncreas', 'riñón', 'intestino'] };
  const organo = (K, n, x, y) => (n === 'pulmón' ? elipse(K, x - 10, y, 9, 15, 'fa') + elipse(K, x + 10, y, 9, 15, 'fa') + K.l(x, y - 18, x, y - 6, 'la')
    : n === 'páncreas' ? elipse(K, x, y, 21, 7, 'fg') + K.c(x - 16, y + 2, 8, 'fg')
      : n === 'riñón' ? elipse(K, x, y, 11, 16, 'ff') + K.c(x + 8, y, 5, 'fop')
        : n === 'intestino' ? K.pl([[x - 18, y - 12], [x + 16, y - 12], [x + 16, y - 3], [x - 14, y - 3], [x - 14, y + 6], [x + 16, y + 6], [x + 16, y + 14], [x - 6, y + 14]], 'lf gr')
          : n === 'sangre' ? K.r(x - 18, y - 6, 36, 12, 'ff', 6) + K.c(x - 8, y, 3, 'fF sn') + K.c(x + 6, y, 3, 'fF sn')
            : K.p([[x - 22, y], [x - 8, y - 9], [x + 8, y - 9], [x + 22, y], [x + 8, y + 9], [x - 8, y + 9]], 'ff') + K.l(x - 14, y, x + 14, y, 'lf'));
  XG.tacto('celula-falla-organo', {
    guia: ARR('Lleva la ficha de cada paciente hasta quedar debajo del órgano que le está fallando.'),
    pie: 'Arrastra cada paciente bajo su órgano.', alto: () => 220,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.casos.map((q, i) => ({ k: ABC[i], min: 0, max: 4, paso: 1, teclaH: true, en: v => [FO.X(v[ABC[i]]), FO.Y[i]], de: x => (x - 24) / 66, cara: (x, y) => ficha(x, y, 'ABC'[i]) })),
    ok: (v, p) => p.casos.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.casos.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.casos.map((q, i) => `${'ABC'[i]}: ${FO.N[q[1] - 1]}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      FO.N.forEach((n, j) => { s += organo(K, n, FO.X(j + 1), 40) + K.t(FO.X(j + 1), 76, n, 's') + K.l(FO.X(j + 1), 84, FO.X(j + 1), 206, 'ls d'); });
      p.casos.forEach((q, i) => {
        const y = FO.Y[i], k = cl(Math.round(v[ABC[i]]), 0, 4);
        s += K.l(24, y, FO.X(4), y, 'ls') + K.t(44, y - 17, `${'ABC'[i]}: ${q[0]}`, 's', 'start');
        if (f > 0) s += K.f(f, sello(K, FO.X(k), y, 'ABC'[i], k === q[1]) + (k === q[1] ? '' : aro(K, FO.X(q[1]), y, 14, 'lo d')));
      });
      return s;
    },
    aviso(v, p) {
      const q = p.casos.find((u, i) => v[ABC[i]] !== u[1]) || p.casos[0];
      return q[1] === 1 ? 'El oxígeno entra al cuerpo por un solo sistema: busca el órgano que lo toma del aire.'
        : q[1] === 2 ? 'La glucosa baja cuando las células la toman, y para eso hace falta una hormona: busca el órgano que la fabrica.'
          : 'Los desechos de las células los saca de la sangre un filtro: busca el órgano que la limpia.';
    },
    bien: p0 => 'Ningún sistema trabaja solo: si falla el filtro, se acumulan desechos; sin la hormona, la glucosa no entra a las células; sin el que toma aire, falta oxígeno aunque sobre alimento.',
  });

  // El ritmo de la respiración: sacar por los pulmones tanto CO₂ como producen las células.
  const prCada = p => p.reposo / p.resp0, prDif = (v, p) => p.prod - v.r * prCada(p);
  XG.ensayo('celula-pulmon-ritmo', {
    guia: ARR('Arrastra las respiraciones por minuto y toca ▶: el medidor muestra el CO₂ de la sangre.'),
    pie: 'Escoge el ritmo de la respiración y pon a correr.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 210],
    ini: p => ({ r: p.resp0 }),
    asas: p => [hAsa('r', 40, 208, 210, p.min, p.max, 2)],
    logra: (v, p) => Math.abs(prDif(v, p)) < 1e-6,
    resultado: (v, p) => { const d = prDif(v, p); return `Con ${v.r} respiraciones salen ${r1(v.r * prCada(p))} mL por minuto y se producen ${p.prod}: ${d > 0 ? 'el CO₂ se acumula en la sangre' : d < 0 ? 'sale más del que se produce y baja de lo normal' : 'sale justo lo que se produce'}.`; },
    sol: p => ({ r: p.prod / prCada(p) }), texto: p => `${p.prod / prCada(p)} respiraciones por minuto`,
    aviso: p0 => 'El CO₂ lo producen las células al gastar glucosa: con más esfuerzo producen más, y la respiración tiene que sacar por minuto la misma cantidad. Mira cuánto saca cada respiración en reposo.',
    bien: (v, p) => `Cada respiración saca ${p.reposo} ÷ ${p.resp0} = ${prCada(p)} mL. Para sacar ${p.prod} mL hacen falta ${p.prod} ÷ ${prCada(p)} = ${p.prod / prCada(p)} respiraciones: más esfuerzo, más CO₂ y respiración más rápida.`,
    lee: (v, p) => `$${v.r} \\times ${prCada(p)} = ${r1(v.r * prCada(p))}$ mL por minuto`,
    dib(v, K, p, t, mem) {
      const r = cl(v.r, p.min, p.max), d = prDif({ r }, p), rel = mem.reloj || 0, k = 1 + 0.07 * Math.sin(rel * r * 0.35), niv = cl(0.5 + d / p.prod * 0.9 * t, 0.06, 0.96);
      let s = K.t(14, 18, `las células producen ${p.prod} mL de CO₂ por minuto`, 's', 'start');
      s += K.l(112, 40, 112, 66, 'la gr') + K.l(112, 66, 96, 78, 'la gr') + K.l(112, 66, 128, 78, 'la gr') + elipse(K, 86, 112, 24 * k, 40 * k, 'fa') + elipse(K, 138, 112, 24 * k, 40 * k, 'fa');
      s += K.t(112, 176, `${r1(r)} respiraciones por minuto`, 's ta');
      s += K.t(264, 40, 'CO₂ en la sangre', 's tm') + K.r(242, 48, 44, 120, 'fc', 6) + K.r(243, 167 - 118 * niv, 42, 118 * niv, Math.abs(niv - 0.5) < 0.01 ? 'ag' : 'ff', 5) + K.l(234, 108, 294, 108, 'la d') + K.t(298, 112, 'normal', 's tm', 'start');
      if (t >= 1) s += K.t(264, 184, d > 0 ? 'se acumula' : d < 0 ? 'baja de más' : 'estable', d === 0 ? 's to' : 's tf');
      s += riel(K, 40, 208, 210, (p.max - p.min) / 4);
      for (let n = p.min; n <= p.max; n += 8) s += K.t(40 + (n - p.min) / (p.max - p.min) * 208, 230, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + (q.v.r - p.min) / (p.max - p.min) * 208, 210, 4, 'fM rastro'); });
      return s;
    },
  });

  // El balance del agua: lo que entra es lo que sale. Si el sudor sube, el riñón guarda agua y la orina baja.
  const rbY = o => 180 - o / 2.5 * 110, rbNeto = (v, p) => r2(p.entra - p.sudor - p.otras - v.o);
  XG.tacto('celula-rinon-balance', {
    guia: ARR('Sube o baja el nivel del frasco: es la orina que el riñón deja salir hoy.'),
    pie: 'Arrastra el nivel de la orina.', alto: () => 222,
    ini: p => ({ o: p.ayer[1] }),
    asas: () => [{ k: 'o', min: 0, max: 2.5, paso: 0.1, cara: XG.asa.v, en: v => [290, rbY(v.o)], de: (x, y) => (180 - y) / 110 * 2.5 }],
    ok: (v, p) => Math.abs(rbNeto(v, p)) < 1e-6,
    sol: p => ({ o: r1(p.entra - p.sudor - p.otras) }),
    texto: p => `${r1(p.entra - p.sudor - p.otras)} L de orina`,
    vivo: v => `orina de hoy: ${r1(v.o)} L`,
    dib(v, K, p, f) {
      const o = cl(v.o, 0, 2.5), neto = rbNeto({ o }, p), niv = cl(0.62 + neto / 2.5 * 0.8 * f, 0.12, 0.97);
      let s = K.t(190, 44, 'agua del cuerpo', 's tm') + K.r(150, 52, 80, 124, 'fc', 14) + K.r(151, 175 - 122 * niv, 78, 122 * niv, 'ag', 12) + K.l(142, 175 - 122 * 0.62, 238, 175 - 122 * 0.62, 'la d');
      s += K.t(10, 24, `bebe y come: ${p.entra} L`, 's', 'start') + K.ar(96, 30, 152, 62, 'la');
      s += K.t(10, 104, `sudor: ${p.sudor} L`, 's', 'start') + K.ar(150, 100, 100, 100, 'la') + K.t(10, 144, `aire y heces: ${p.otras} L`, 's', 'start') + K.ar(150, 140, 116, 140, 'la');
      s += K.ar(230, 120, 262, 120, 'la') + K.t(290, 54, 'orina', 's tm') + K.r(268, 62, 44, 120, 'fc', 5) + K.r(269, rbY(o), 42, 181 - rbY(o), 'fg', 4);
      [0, 1, 2].forEach(n => { s += K.l(312, rbY(n), 318, rbY(n), 'lm') + K.t(321, rbY(n) + 4, n, 's tm', 'start'); });
      s += K.t(170, 212, `ayer, día fresco: sudor ${p.ayer[0]} L y orina ${p.ayer[1]} L`, 's tm');
      return s + K.f(f, K.t(190, 194, neto === 0 ? 'entra lo mismo que sale' : neto > 0 ? `le sobran ${neto} L` : `le faltan ${-neto} L`, neto === 0 ? 's to' : 's tf'));
    },
    aviso: (v, p) => (rbNeto(v, p) < 0 ? 'Así sale más agua de la que entra y la sangre se concentra. Hoy el sudor ya se llevó más: el riñón tiene que compensar.'
      : 'Así se queda en el cuerpo más agua de la que había: para que la sangre no se diluya, la suma de todo lo que sale debe igualar lo que entra.'),
    bien: (v, p) => `Entran ${p.entra} L y deben salir ${p.entra} L: ${p.entra} − ${p.sudor} − ${p.otras} = ${r1(p.entra - p.sudor - p.otras)} L de orina. Como el sudor subió, el riñón guarda agua: eso es homeostasis.`,
    lee: (v, p) => `$${p.sudor} + ${p.otras} + ${r1(v.o)} = ${r1(p.sudor + p.otras + v.o)}$ L que salen`,
  });

  // La curva del desayuno: sube en un porcentaje, baja y, si hay homeostasis, vuelve al valor de partida.
  const CD = { x: h => 50 + h / 3 * 260, y: g => 186 - (g - 60) / 100 * 150 };
  const cdSol = p => { const a = p.g0 * (1 + p.sube / 100); return { a, b: a - (a - p.g0) / 2, c: p.g0 }; };
  XG.tacto('celula-curva-desayuno', {
    guia: ARR('Sube cada punto hasta la glucosa que tiene la persona a esa hora.'),
    pie: 'Arrastra los tres puntos de la curva.', alto: () => 226,
    ini: p => ({ a: p.g0, b: p.g0, c: p.g0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 60, max: 160, paso: 5, cara: XG.asa.v, en: v => [CD.x(i + 1), CD.y(v[k])], de: (x, y) => 60 + (186 - y) / 150 * 100 })),
    ok: (v, p) => ABC.every(k => v[k] === cdSol(p)[k]),
    sol: p => cdSol(p),
    texto: p => { const q = cdSol(p); return `${q.a}, ${q.b} y ${q.c} mg/dL`; },
    vivo: v => `1 h: ${r1(v.a)} · 2 h: ${r1(v.b)} · 3 h: ${r1(v.c)} mg/dL`,
    dib(v, K, p, f) {
      const q = cdSol(p);
      let s = K.l(50, 186, 318, 186, 'lm') + K.l(50, 186, 50, 28, 'lm') + K.t(50, 18, 'glucosa (mg/dL)', 's tm', 'start') + K.t(184, 220, 'horas después del desayuno', 's tm');
      [60, 80, 100, 120, 140, 160].forEach(g => { s += K.l(50, CD.y(g), 318, CD.y(g), 'ls') + K.t(44, CD.y(g) + 4, g, 's tm', 'end'); });
      [0, 1, 2, 3].forEach(h => { s += K.l(CD.x(h), 186, CD.x(h), 191, 'lm') + K.t(CD.x(h), 204, h, 's tm'); });
      s += K.pl([[CD.x(0), CD.y(p.g0)], ...ABC.map((k, i) => [CD.x(i + 1), CD.y(cl(v[k], 60, 160))])], 'la gr') + K.c(CD.x(0), CD.y(p.g0), 5, 'fA');
      return s + K.f(f, K.pl([[CD.x(0), CD.y(p.g0)], ...ABC.map((k, i) => [CD.x(i + 1), CD.y(q[k])])], 'lo d') + ABC.map((k, i) => K.c(CD.x(i + 1), CD.y(q[k]), 4, 'fo')).join('') + K.t(316, CD.y(p.g0) + 16, 'vuelve al valor de partida', 's to', 'end'));
    },
    aviso: (v, p) => { const q = cdSol(p); return v.a !== q.a ? 'El porcentaje de aumento se saca del valor de antes de comer: calcula esa parte y súmasela al valor de ayunas.' : v.b !== q.b ? 'A las 2 horas baja la mitad de lo que había subido, no la mitad de toda la glucosa: mira cuánto fue la subida.' : 'Homeostasis es volver a la meta: cuando el cuerpo de una persona sana termina de corregir, la glucosa no queda en un valor nuevo.'; },
    bien: (v, p) => { const q = cdSol(p); return `Sube ${p.sube} % de ${p.g0}: ${q.a - p.g0}, hasta ${q.a}. Baja la mitad de esa subida, hasta ${q.b}, y al final vuelve a ${p.g0}: la insulina hizo que las células tomaran la glucosa.`; },
  });

  // El camino del CO₂: lo producen las células que trabajan, lo lleva la sangre y sale por los pulmones.
  const RC = { X: k => 24 + k * 58, Y: [112, 148, 184], N: ['riñón', 'sangre', 'pulmón', 'intestino', 'músculo'], Q: ['dónde se produce', 'quién lo lleva', 'por dónde sale'] };
  XG.tacto('celula-ruta-co2', {
    guia: ARR('Lleva cada ficha numerada hasta quedar debajo de la parte del cuerpo que le toca.'),
    pie: 'Arrastra las tres fichas del recorrido.', alto: () => 208,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 5, paso: 1, teclaH: true, en: v => [RC.X(v[k]), RC.Y[i]], de: x => (x - 24) / 58, cara: (x, y) => ficha(x, y, i + 1) })),
    ok: (v, p) => ABC.every((k, i) => v[k] === p.ruta[i]),
    sol: p => Object.fromEntries(ABC.map((k, i) => [k, p.ruta[i]])),
    texto: p => p.ruta.map(k => RC.N[k - 1]).join(' → '),
    dib(v, K, p, f) {
      let s = '';
      RC.N.forEach((n, j) => { s += organo(K, n, RC.X(j + 1), 36) + K.t(RC.X(j + 1), 70, n, 's') + K.l(RC.X(j + 1), 78, RC.X(j + 1), 196, 'ls d'); });
      ABC.forEach((k, i) => {
        const y = RC.Y[i], q = cl(Math.round(v[k]), 0, 5);
        s += K.l(24, y, RC.X(5), y, 'ls') + K.t(44, y - 17, RC.Q[i], 's tm', 'start');
        if (f > 0) s += K.f(f, sello(K, RC.X(q), y, i + 1, q === p.ruta[i]));
      });
      if (f > 0) s += K.f(f, K.ar(RC.X(p.ruta[0]), RC.Y[0] + 14, RC.X(p.ruta[1]) + 12, RC.Y[1] - 12, 'lo') + K.ar(RC.X(p.ruta[1]), RC.Y[1] + 14, RC.X(p.ruta[2]) - 4, RC.Y[2] - 14, 'lo'));
      return s;
    },
    aviso: v => (v.a !== 5 ? 'El CO₂ no nace en el órgano que lo expulsa: es un desecho de las células cuando gastan glucosa. Busca dónde se está gastando más en una subida trotando.'
      : v.b !== 2 ? 'Entre el lugar donde se produce y el lugar por donde sale hay distancia: piensa qué recorre todo el cuerpo recogiendo y repartiendo.'
        : 'Es un gas: sale por donde el cuerpo intercambia gases con el aire, no por donde filtra líquidos o digiere.'),
    bien: p0 => 'El CO₂ es un desecho de las células que trabajan: pasa a la sangre, que lo lleva a los pulmones, y sale al exhalar. Los pulmones lo sacan, no lo fabrican.',
  });

  // En movimiento: el termostato del cuerpo. La respuesta va en contra del cambio y debe sacar (o producir) justo lo que sobra (o falta).
  const trNeto = (t, x) => t.gana - x * t.cada, trY = T => 150 - (cl(T, 35.2, 38.8) - 35) / 4 * 110;
  XG.suelta('celula-termostato-responde', {
    guia: ARR('Arrastra la ficha hacia «sudar» o «tiritar» hasta el nivel de la respuesta, y suéltala.'),
    alto: 232, ms: 2400, pie: 'Arrastra la ficha y suéltala.',
    asa: () => ({ min: -4, max: 4, paso: 1, ini: 0, cara: XG.asa.h, en: x => [170 + x * 34, 200], de: px => (px - 170) / 34 }),
    meta: t => t.gana / t.cada,
    dib(t, x, K, p, f) {
      const neto = trNeto(t, x);
      let s = K.t(14, 16, `${t.gana > 0 ? 'gana' : 'pierde'} ${Math.abs(t.gana)} de calor por minuto`, 's', 'start') + K.t(322, 16, 'temperatura (°C)', 's tm', 'end');
      s += K.c(70, 52, 15, 'fg') + K.r(52, 70, 36, 58, 'fg', 12);
      for (let j = 0; j < Math.abs(x); j++) s += x > 0 ? elipse(K, 40 + (j % 2) * 60 + (j > 1 ? 4 : 0), 60 + Math.floor(j / 2) * 34 + f * 8, 2.6, 4.2, 'fA sn') : K.pl([[36 + (j % 2) * 62, 84 + Math.floor(j / 2) * 22], [40 + (j % 2) * 62, 88 + Math.floor(j / 2) * 22], [36 + (j % 2) * 62, 92 + Math.floor(j / 2) * 22], [40 + (j % 2) * 62, 96 + Math.floor(j / 2) * 22]], 'la');
      s += K.t(70, 148, x > 0 ? `sudor: nivel ${x}` : x < 0 ? `tiritar: nivel ${-x}` : 'sin respuesta', 's ta');
      s += K.r(160, trY(37.2), 160, trY(36.8) - trY(37.2), 'su', 0) + K.l(160, 150, 320, 150, 'lm') + K.l(160, 150, 160, 30, 'lm');
      [36, 37, 38].forEach(T => { s += K.t(154, trY(T) + 4, T, 's tm', 'end') + K.l(156, trY(T), 160, trY(T), 'lm'); });
      const pts = [];
      for (let j = 0; j <= 16; j++) { const q = j / 16 * f; pts.push([160 + q * 160, trY(37 + neto * 0.28 * q)]); }
      s += (f > 0 ? K.pl(pts, 'la gr') : '') + K.c(pts[pts.length - 1][0], pts[pts.length - 1][1], 5, 'fA');
      if (f >= 1) s += K.t(240, 170, neto === 0 ? 'se mantiene en 37 °C' : neto > 0 ? 'sigue subiendo' : 'sigue bajando', neto === 0 ? 's to' : 's tf');
      s += K.l(34, 200, 306, 200, 'lm gr') + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(n => K.l(170 + n * 34, 196, 170 + n * 34, 204, 'lm')).join('');
      return s + K.t(34, 224, '← tiritar (produce calor)', 's tm', 'start') + K.t(306, 224, 'sudar (saca calor) →', 's tm', 'end');
    },
    falla: (t, x) => { const neto = trNeto(t, x); return x * t.gana < 0 ? 'Esa respuesta va en el mismo sentido del cambio y lo empeora: la corrección siempre se opone a lo que se desvió.' : neto > 0 ? 'Así todavía le queda calor de sobra cada minuto y la temperatura sigue subiendo: la respuesta tiene que compensar todo el cambio.' : 'Así la respuesta se pasa y la temperatura se va para el otro lado: tiene que compensar justo lo que cambió, no más.'; },
    cuenta: t => `$${Math.abs(t.gana)} \\div ${t.cada} = ${Math.abs(t.gana / t.cada)}$ niveles de ${t.gana > 0 ? 'sudor' : 'tiritar'}`,
  });

  // ══ icf-cn-celula-3 · Del ADN a la proteína ══

  const COD = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', UCAG = 'UCAG';
  const aa1 = c => { const i = UCAG.indexOf(c[0]), j = UCAG.indexOf(c[1]), k = UCAG.indexOf(c[2]); return i < 0 || j < 0 || k < 0 ? '?' : COD[i * 16 + j * 4 + k]; };
  const AAN = { F: 'fenilalanina', L: 'leucina', S: 'serina', Y: 'tirosina', '*': 'pare', C: 'cisteína', W: 'triptófano', P: 'prolina', H: 'histidina', Q: 'glutamina', R: 'arginina', I: 'isoleucina', M: 'metionina', T: 'treonina', N: 'asparagina', K: 'lisina', V: 'valina', A: 'alanina', D: 'aspártico', E: 'glutámico', G: 'glicina', '?': 'nada' };
  const ab = a => (a === '*' ? 'pare' : a === '?' ? '?' : AAN[a].slice(0, 3));
  const PAR = { A: 'T', T: 'A', G: 'C', C: 'G' }, COPIA = { A: 'U', T: 'A', G: 'C', C: 'G' };
  const copia = adn => adn.split('').map(b => COPIA[b]).join('');
  const trios = s => { const o = []; for (let i = 0; i + 3 <= s.length; i += 3) o.push(s.slice(i, i + 3)); return o; };
  const traduce = arn => { const o = []; for (const c of trios(arn)) { const a = aa1(c); if (a === '*') break; o.push(a); } return o; };
  const KS = n => Array.from({ length: n }, (_, i) => `b${i}`);
  const base = (K, x, y, s, cls = 'fz') => K.r(x - 13, y - 13, 26, 26, cls, 6) + K.t(x, y + 5, s);

  // La hebra complementaria: frente a cada base del ADN va su única pareja.
  const HP = { x: i => 45 + i * 50, y: k => 170 - k * 13, B: ['?', 'A', 'T', 'G', 'C'] };
  XG.tacto('celula-hebra-pareja', {
    guia: ARR('Sube o baja cada ficha de abajo: cambia de letra. Deja frente a cada base su pareja.'),
    pie: 'Sube o baja cada ficha para escoger su base.', alto: () => 208,
    ini: p => Object.fromEntries(KS(p.hebra.length).map(k => [k, 0])),
    asas: p => KS(p.hebra.length).map((k, i) => ({ k, min: 0, max: 4, paso: 1, en: v => [HP.x(i), HP.y(v[k])], de: (x, y) => (170 - y) / 13, cara: (x, y, v) => ficha(x, y, HP.B[cl(Math.round(v[k]), 0, 4)]) })),
    ok: (v, p) => KS(p.hebra.length).every((k, i) => HP.B[v[k]] === PAR[p.hebra[i]]),
    sol: p => Object.fromEntries(KS(p.hebra.length).map((k, i) => [k, HP.B.indexOf(PAR[p.hebra[i]])])),
    texto: p => p.hebra.split('').map(b => PAR[b]).join(''),
    dib(v, K, p, f) {
      let s = K.l(24, 28, 320, 28, 'la gr') + K.l(24, 192, 320, 192, 'la gr') + [0, 1, 2, 3, 4].map(k => K.t(12, HP.y(k) + 4, k ? HP.B[k] : '·', 's tm')).join('');
      p.hebra.split('').forEach((b, i) => {
        const k = cl(Math.round(v[`b${i}`]), 0, 4), bien = HP.B[k] === PAR[b], y = HP.y(cl(v[`b${i}`], 0, 4));
        s += K.l(HP.x(i), 28, HP.x(i), 40, 'la') + base(K, HP.x(i), 53, b) + K.l(HP.x(i), y, HP.x(i), 192, 'la');
        s += K.l(HP.x(i), 68, HP.x(i), y - 14, f > 0 ? (bien ? 'lo' : 'lf d') : k ? 'lm d' : 'ls d');
        if (f > 0) s += K.f(f, sello(K, HP.x(i), y, HP.B[k], bien));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, p.hebra.split('').findIndex((b, j) => HP.B[v[`b${j}`]] !== PAR[b])), b = p.hebra[i], k = v[`b${i}`];
      return k ? `Mira la base ${i + 1}: frente a ${b} no encaja ${HP.B[k]}. Cada base del ADN tiene una sola pareja, y repetir la misma letra no es emparejarla.` : `Falta la base ${i + 1}: cada peldaño necesita sus dos letras, y frente a ${b} solo encaja una.`;
    },
    bien: (v, p) => `A con T y G con C: frente a ${p.hebra} va ${p.hebra.split('').map(b => PAR[b]).join('')}. Por eso, conociendo una tira del ADN, se puede armar la otra.`,
  });

  // La transcripción: se copia el ADN en ARN, letra por letra, con U en lugar de T; el ribosoma dice si la copia sirve.
  const TA = { x: i => 36 + i * 44, y: k => 176 - k * 11, B: ['?', 'A', 'U', 'G', 'C', 'T'] };
  const taArn = (v, p) => KS(p.adn.length).map(k => TA.B[cl(Math.round(v[k]), 0, 5)]).join('');
  XG.ensayo('celula-transcribe-arn', {
    guia: ARR('Sube o baja cada ficha para escoger la letra del ARN, y toca ▶: el ribosoma lee tu copia.'),
    pie: 'Arma el ARN mensajero letra por letra y mándalo al ribosoma.', alto: () => 240, ms: 2200,
    lanza: () => [306, 214],
    ini: p => Object.fromEntries(KS(p.adn.length).map(k => [k, 0])),
    asas: p => KS(p.adn.length).map((k, i) => ({ k, min: 0, max: 5, paso: 1, en: v => [TA.x(i), TA.y(v[k])], de: (x, y) => (176 - y) / 11, cara: (x, y, v) => ficha(x, y, TA.B[cl(Math.round(v[k]), 0, 5)]) })),
    logra: (v, p) => taArn(v, p) === copia(p.adn),
    resultado(v, p) {
      const a = taArn(v, p);
      if (a.includes('?')) return 'A tu ARN le faltan letras: hay que copiar cada base del ADN, una por una.';
      if (a.includes('T')) return 'Tu ARN lleva T y el ARN no usa esa letra: el ribosoma no puede leerlo.';
      return a === copia(p.adn) ? `El ribosoma lee ${trios(a).join(' ')} y une ${trios(a).map(c => AAN[aa1(c)]).join(' y ')}: la receta del gen.` : `El ribosoma leyó ${trios(a).join(' ')} y armó ${trios(a).map(c => AAN[aa1(c)]).join(' y ')}: no es lo que dice el gen.`;
    },
    sol: p => Object.fromEntries(KS(p.adn.length).map((k, i) => [k, TA.B.indexOf(COPIA[p.adn[i]])])), texto: p => copia(p.adn),
    aviso: p0 => 'Transcribir no es repetir la letra: cada base del ADN se copia con su pareja, y en el ARN la pareja de la A no es T, porque el ARN no tiene T.',
    bien: (v, p) => `A da U, T da A, C da G y G da C: ${p.adn} se copia ${copia(p.adn)}. El ribosoma lo lee de tres en tres: ${trios(copia(p.adn)).map(c => AAN[aa1(c)]).join(' y ')}.`,
    dib(v, K, p, t, mem) {
      const a = taArn(v, p), bueno = copia(p.adn);
      let s = K.t(14, 16, 'ADN (la hebra que se copia)', 's tm', 'start') + K.t(14, 100, 'ARN mensajero', 's tm', 'start') + [0, 1, 2, 3, 4, 5].map(k => K.t(302, TA.y(k) + 4, k ? TA.B[k] : '·', 's tm')).join('');
      p.adn.split('').forEach((b, i) => {
        const y = TA.y(cl(v[`b${i}`], 0, 5));
        s += base(K, TA.x(i), 42, b) + K.l(TA.x(i), 56, TA.x(i), y - 14, a[i] === '?' ? 'ls d' : 'lm d');
        if (t > 0) s += t >= 1 ? sello(K, TA.x(i), y, a[i], a[i] === bueno[i]) : K.c(TA.x(i), y, 13, 'fc') + K.t(TA.x(i), y + 4, a[i], 's');
      });
      s += K.l(22, 30, 270, 30, 'la gr') + (a.length > 3 ? K.l(TA.x(2) + 22, 108, TA.x(2) + 22, 190, 'ls') : '');
      const leido = a.includes('?') || a.includes('T') ? 'no puede leer esa copia' : trios(a).map(c => AAN[aa1(c)]).join(' – ');
      return s + K.t(14, 219, t > 0.5 ? `ribosoma: ${leido}` : 'ribosoma: espera el ARN', t >= 1 ? (a === bueno ? 's to' : 's tf') : 's tm', 'start');
    },
  });

  // Cuántos aminoácidos une el ribosoma: uno por codón, hasta la señal de pare (que no pone ninguno).
  const RP = { x: i => 26 + i * 16.6, b: j => 45 + j * 46 };
  XG.tacto('celula-ribosoma-pare', {
    guia: ARR('Estira la cadena: cada bolita es un aminoácido que el ribosoma alcanza a unir.'),
    pie: 'Arrastra el final de la cadena de aminoácidos.', alto: () => 212,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.arn.length / 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.n * 46, 112], de: x => (x - 22) / 46 }],
    ok: (v, p) => v.n === traduce(p.arn).length,
    sol: p => ({ n: traduce(p.arn).length }),
    texto: p => `${traduce(p.arn).length} aminoácidos`,
    vivo: v => `aminoácidos en la cadena: ${Math.round(v.n)}`,
    dib(v, K, p, f) {
      const n = cl(v.n, 0, p.arn.length / 3), cs = trios(p.arn), real = traduce(p.arn), bien = Math.round(n) === real.length;
      let s = K.t(14, 16, 'ARN mensajero', 's tm', 'start') + K.l(18, 50, 316, 50, 'la gr') + p.arn.split('').map((b, i) => K.t(RP.x(i), 42, b)).join('');
      s += K.l(22, 112, 22 + n * 46, 112, 'la gr');
      for (let j = 0; j < Math.round(n); j++) s += K.c(RP.b(j), 112, 12, f > 0 ? (j < real.length ? 'bien' : 'mal') : 'fg');
      if (f > 0) cs.forEach((c, j) => {
        const a = aa1(c), cls = j < real.length ? 'lo' : j === real.length ? 'lf' : 'lm';
        s += K.f(f, K.l(RP.x(j * 3) - 6, 56, RP.x(j * 3 + 2) + 6, 56, `${cls} gr`) + K.t(RP.x(j * 3 + 1), 72, j <= real.length ? ab(a) : '—', j < real.length ? 's to' : j === real.length ? 's tf' : 's tm'));
      });
      const uni = [...new Set(cs)];
      s += K.t(14, 148, 'parte del código genético:', 's tm', 'start');
      uni.forEach((c, j) => { s += K.t(24 + (j % 3) * 104, 166 + Math.floor(j / 3) * 16, `${c} ${AAN[aa1(c)]}`, 's', 'start'); });
      return s + K.f(f, K.t(326, 132, bien ? 'se detuvo en el pare' : `une ${real.length}, no ${Math.round(n)}`, bien ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => (v.n === p.arn.length / 3 ? 'Dividir las letras entre tres da los codones, pero revisa en la tabla qué indica cada uno: hay uno que no pone aminoácido.'
      : v.n === traduce(p.arn).length + 1 ? 'La señal de pare no añade un aminoácido: solo le dice al ribosoma que termine.'
        : 'Agrupa las letras de tres en tres desde la primera, busca cada trío en la tabla y fíjate en qué momento el ribosoma deja de leer.'),
    bien: (v, p) => `El ribosoma lee de tres en tres y une un aminoácido por codón hasta el pare: ${traduce(p.arn).map(a => AAN[a]).join(', ')}. Lo que queda después del pare no se lee.`,
  });

  // Una mutación silenciosa: cambiar una letra del codón sin que cambie el aminoácido.
  const msNuevo = (v, p) => { const i = cl(Math.round(v.pos), 1, 3) - 1; return p.codon.slice(0, i) + UCAG[cl(Math.round(v.base), 1, 4) - 1] + p.codon.slice(i + 1); };
  const msVec = p => { const o = []; for (let i = 0; i < 3; i++) for (const b of UCAG) { const c = p.codon.slice(0, i) + b + p.codon.slice(i + 1); if (!o.includes(c)) o.push(c); } return o; };
  XG.ensayo('celula-mutacion-silenciosa', {
    guia: ARR('Escoge qué letra del codón cambia y por cuál base, y toca ▶: el ribosoma vuelve a leer.'),
    pie: 'Escoge la letra que cambia y la base nueva.', alto: () => 236, ms: 2000,
    lanza: () => [306, 212],
    ini: p => ({ pos: 1, base: UCAG.indexOf(p.codon[0]) + 1 }),
    asas: () => [{ k: 'pos', min: 1, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [100 + (v.pos - 1) * 20, 80], de: x => 1 + (x - 100) / 20 },
      { k: 'base', min: 1, max: 4, paso: 1, en: v => [196, 184 - (v.base - 1) * 18], de: (x, y) => 1 + (184 - y) / 18, cara: (x, y, v) => ficha(x, y, UCAG[cl(Math.round(v.base), 1, 4) - 1]) }],
    logra: (v, p) => msNuevo(v, p) !== p.codon && aa1(msNuevo(v, p)) === aa1(p.codon),
    resultado(v, p) {
      const c = msNuevo(v, p), a = aa1(c);
      return c === p.codon ? `No cambiaste nada: el codón sigue siendo ${c}. Una mutación cambia una letra.` : a === '*' ? `${c} es una señal de pare: la proteína queda cortada ahí.` : a === aa1(p.codon) ? `${c} también indica ${AAN[a]}: la proteína sale idéntica.` : `${c} indica ${AAN[a]}: la proteína cambió un aminoácido.`;
    },
    sol(p) { for (let i = 1; i <= 3; i++) for (let b = 1; b <= 4; b++) if (this.logra({ pos: i, base: b }, p)) return { pos: i, base: b }; return { pos: 1, base: 1 }; },
    texto(p) { return `${p.codon} → ${msNuevo(this.sol(p), p)}`; },
    aviso: p0 => 'Varios codones indican el mismo aminoácido: busca en la tabla otro trío que diga lo mismo que el original y que se diferencie de él en una sola letra.',
    bien: (v, p) => `${p.codon} y ${msNuevo(v, p)} indican ${AAN[aa1(p.codon)]}: hay 64 codones para unos 20 aminoácidos, así que algunas mutaciones no cambian la proteína.`,
    dib(v, K, p, t, mem) {
      const c = msNuevo(v, p), i = cl(Math.round(v.pos), 1, 3) - 1, a = aa1(c), viejo = aa1(p.codon), cad = [aa1(p.antes), t > 0.5 ? a : viejo, aa1(p.despues)];
      let s = K.t(14, 16, 'ARN mensajero', 's tm', 'start');
      [p.antes, p.codon, p.despues].forEach((q, j) => { s += K.r(18 + j * 70, 26, 64, 30, j === 1 ? 'fc' : 'fz', 6) + q.split('').map((b, n) => K.t(30 + j * 70 + n * 20, 47, j === 1 && n === i && t > 0 ? c[i] : b, j === 1 && n === i && t > 0 ? 'tf' : '')).join(''); });
      s += K.t(120, 110, `${p.codon[i]} → ${c[i]}`, 'ta') + K.t(14, 136, 'proteína', 's tm', 'start');
      cad.forEach((q, j) => { const corta = t > 0.5 && a === '*' && j >= 1; s += (j ? K.l(50 + (j - 1) * 46 + 12, 160, 50 + j * 46 - 12, 160, corta ? 'ls d' : 'la') : '') + velo(K, corta ? 0.3 : 1, K.c(50 + j * 46, 160, 13, j === 1 && t > 0.5 ? (a === viejo ? 'bien' : 'mal') : 'fg') + K.t(50 + j * 46, 164, ab(corta && j === 1 ? '*' : q), 's')); });
      s += K.l(196, 184, 196, 130, 'lm') + UCAG.split('').map((b, j) => K.t(216, 188 - j * 18, b, 's tm')).join('');
      msVec(p).forEach((q, j) => { s += K.t(246, 28 + j * 15, `${q} ${AAN[aa1(q)]}`, q === p.codon ? 's ta' : 's', 'start'); });
      s += K.t(14, 216, t >= 1 ? (a === viejo && c !== p.codon ? 'misma proteína' : a === '*' ? 'proteína cortada' : c === p.codon ? 'sin mutación' : 'proteína distinta') : `codón nuevo: ${c}`, t >= 1 ? (a === viejo && c !== p.codon ? 's to' : 's tf') : 's ta', 'start');
      mem.rastros.forEach((q, j) => { s += K.t(120 + j * 40, 216, msNuevo(q.v, p), 's tm rastro'); });
      return s;
    },
  });

  // Quitar una letra corre la lectura: lo de antes del corte se lee igual y todo lo que sigue cambia.
  const CM = { x: i => 30 + i * 16 };
  const cmCorta = (p, k) => { const i = (cl(Math.round(k), 1, p.arn.length / 3) - 1) * 3; return p.arn.slice(0, i) + p.arn.slice(i + 1); };
  const cmIntactos = (p, k) => { const a = traduce(p.arn), b = traduce(cmCorta(p, k)); let n = 0; while (n < a.length && a[n] === b[n]) n++; return n; };
  XG.tacto('celula-corre-marco', {
    guia: ARR('Lleva la ficha bajo el codón que perderá su primera letra.'),
    pie: 'Arrastra el corte hasta un codón.', alto: () => 212,
    ini: () => ({ k: 1 }),
    asas: p => [{ k: 'k', min: 1, max: p.arn.length / 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CM.x((v.k - 1) * 3), 86], de: x => 1 + (x - 30) / 48 }],
    ok: (v, p) => cmIntactos(p, v.k) === p.meta,
    sol(p) { for (let k = 1; k <= p.arn.length / 3; k++) if (cmIntactos(p, k) === p.meta) return { k }; return { k: 1 }; },
    texto(p) { return `en el codón ${this.sol(p).k}`; },
    vivo: v => `el corte cae en el codón ${Math.round(v.k)}`,
    dib(v, K, p, f) {
      const k = cl(Math.round(v.k), 1, p.arn.length / 3), a = traduce(p.arn), nuevo = cmCorta(p, k), b = trios(nuevo).map(aa1), bien = cmIntactos(p, k) === p.meta;
      let s = K.t(14, 14, 'proteína normal', 's tm', 'start') + K.l(22, 66, 310, 66, 'la gr');
      trios(p.arn).forEach((c, j) => { s += K.t(CM.x(j * 3 + 1), 32, ab(aa1(c)), 's') + c.split('').map((q, n) => K.t(CM.x(j * 3 + n), 58, q, f > 0 && j === k - 1 && n === 0 ? 'tf' : '')).join('') + (j ? K.l(CM.x(j * 3) - 8, 40, CM.x(j * 3) - 8, 64, 'ls') : ''); });
      if (f <= 0) return s + K.t(14, 130, 'después del corte, el ribosoma vuelve a leer de tres en tres', 's tm', 'start');
      let fin = false, t2 = K.t(14, 118, 'después del corte', 's tm', 'start') + K.l(22, 160, 310, 160, 'la gr');
      trios(nuevo).forEach((c, j) => {
        const igual = b[j] === a[j] && !fin;
        t2 += c.split('').map((q, n) => K.t(CM.x(j * 3 + n), 152, q)).join('') + (j ? K.l(CM.x(j * 3) - 8, 134, CM.x(j * 3) - 8, 158, 'ls') : '') + K.t(CM.x(j * 3 + 1), 180, fin ? '—' : ab(b[j]), igual ? 's to' : 's tf');
        if (b[j] === '*') fin = true;
      });
      return s + K.f(f, t2 + K.t(326, 204, `${cmIntactos(p, k)} intactos al comienzo`, bien ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => (cmIntactos(p, v.k) < p.meta ? 'Desde el corte hacia la derecha todos los tríos se corren: ahí dañas también aminoácidos que debían salvarse.'
      : 'Lo que está antes del corte se sigue leyendo igual: así se salvan más aminoácidos de los que pide el reto.'),
    bien: (v, p) => `Quitar una letra corre el marco de lectura: los ${p.meta} codones de antes se leen igual y, desde el codón ${v.k}, todos los tríos quedan distintos.`,
  });

  // El mismo ADN en todas las células: cada una lee el gen de la proteína que necesita para su trabajo.
  const GL = { X: [62, 170, 278], y: k => 72 + k * 26 };
  XG.tacto('celula-genes-lee', {
    guia: ARR('Baja el lector de cada célula hasta el gen que esa célula lee.'),
    pie: 'Arrastra el lector de cada célula hasta un gen.', alto: () => 222,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [GL.X[i] - 34, GL.y(v[k])], de: (x, y) => (y - 72) / 26 })),
    ok: (v, p) => p.cel.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.cel.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.cel.map(q => `${q[0]}: ${p.genes[q[1] - 1]}`).join('; '),
    dib(v, K, p, f) {
      let s = '';
      p.cel.forEach((q, i) => {
        const X = GL.X[i], k = cl(Math.round(v[ABC[i]]), 0, 3), bien = k === q[1];
        s += K.t(X, 30, q[0], 's') + K.r(X - 49, 40, 98, 136, f > 0 ? (bien ? 'bien' : 'mal') : 'su', 16) + K.t(X + 12, 64, 'ADN', 's tm') + K.l(X - 34, 72, X - 34, GL.y(3), 'lm');
        p.genes.forEach((g, j) => { s += K.r(X - 20, GL.y(j + 1) - 9, 66, 18, k === j + 1 ? 'fg' : 'fc', 4) + K.t(X + 13, GL.y(j + 1) + 4, g, 's'); });
        if (f > 0) s += K.f(f, K.c(X - 34, GL.y(k), 7, bien ? 'fo' : 'ff') + K.t(X, 194, `fabrica ${p.genes[q[1] - 1]}`.replace('fabrica hemoglobina', 'hace hemoglobina'), bien ? 's to' : 's tf'));
      });
      return s + K.f(f, K.t(170, 214, 'Las tres tienen los tres genes: cada una lee el suyo.', 's tm'));
    },
    aviso(v, p) {
      const q = p.cel.find((u, i) => v[ABC[i]] !== u[1]) || p.cel[0];
      return `Revisa la célula ${q[2]}: piensa cuál es su trabajo en el cuerpo y qué proteína necesita fabricar para hacerlo.`;
    },
    bien: p0 => 'Las tres células tienen el mismo ADN, con los mismos genes. Se diferencian por el gen que leen: mismo libro, recetas distintas.',
  });

  // En movimiento: del trío del ADN al aminoácido. Primero se copia en ARN y solo entonces se busca el codón en la tabla.
  XG.suelta('celula-codon-lector', {
    guia: ARR('Arrastra el ARN de transferencia hasta el aminoácido que trae y suéltalo.'),
    alto: 232, ms: 2200, pie: 'Arrastra la ficha hasta un aminoácido y suéltala.',
    asa: (t, p) => ({ min: 0, max: p.aas.length, paso: 1, ini: 0, en: x => [24 + x * 50, 150], de: px => (px - 24) / 50, cara: (px, py) => ficha(px, py, 'ARNt') }),
    meta: (t, p) => 1 + p.aas.indexOf(aa1(copia(t.adn))),
    dib(t, x, K, p, f) {
      const arn = copia(t.adn), m = 1 + p.aas.indexOf(aa1(arn));
      let s = K.t(96, 31, 'ADN', 's tm', 'end') + K.t(96, 65, 'ARN', 's tm', 'end');
      t.adn.split('').forEach((b, i) => { const ya = f * 3 > i + 0.5; s += base(K, 122 + i * 34, 26, b) + K.l(122 + i * 34, 40, 122 + i * 34, 46, 'lm') + base(K, 122 + i * 34, 60, ya ? arn[i] : '?', ya ? 'fg' : 'fc'); });
      for (let j = 0; j < p.tabla.length; j += 3) s += K.t(170, 92 + j / 3 * 14, p.tabla.slice(j, j + 3).map(c => `${c} ${AAN[aa1(c)]}`).join(' · '), 's');
      s += K.l(24, 150, 24 + p.aas.length * 50, 150, 'lm gr');
      p.aas.forEach((a, j) => { s += K.l(74 + j * 50, 146, 74 + j * 50, 154, 'lm') + K.t(74 + j * 50, j % 2 ? 190 : 176, AAN[a], f >= 1 && j + 1 === m ? 's to' : 's tm'); });
      if (f > 0) s += K.c(24 + x * 50, 150, 8, x === m ? 'fo' : 'ff') + (f >= 1 && x !== m ? aro(K, 24 + m * 50, 150, 12, 'lo') : '');
      return s + (f >= 1 ? K.t(170, 218, `${arn} indica ${AAN[aa1(arn)]}`, x === m ? 's to' : 's tf') : '');
    },
    falla: (t, x, p) => (p.aas[x - 1] === aa1(t.adn.replace(/T/g, 'U')) ? 'Leíste el trío del ADN como si ya fuera ARN. Primero se copia con las parejas (A da U, T da A, C da G, G da C) y el codón es esa copia.'
      : 'Copia el trío letra por letra con las parejas del ARN y busca en la tabla el codón que te queda, no otro parecido.'),
    cuenta: t => `${t.adn} se copia ${copia(t.adn)}: ${AAN[aa1(copia(t.adn))]}`,
  });

  return { aa1, traduce, copia };
})();
