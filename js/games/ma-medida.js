// Preicfes · Matemáticas · mundo icf-ma-medida: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el jardín de Perímetro y área (huertas, canteros, corrales), la pista y la plaza de Figuras compuestas y
// círculos (carriles, fuentes, ventanas en arco) y los tanques de Volumen y capacidad (grifos, peceras, cajas). Nada dice el
// resultado mientras se responde: la escena muestra lo que se arma y al comprobar (o al lanzar) se ve lo que pasa de verdad.
const MAMED = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const piT = k => (k === 1 ? '\\pi' : `${N(k)}\\pi`);           // en TeX
  const piS = k => (k === 1 ? 'π' : `${N(k)}π`);                 // en pantalla
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const n2 = x => Math.round(x * 100) / 100;
  const GR = Math.PI / 180;
  const at = (x, y, r, g) => [x + r * Math.cos(g * GR), y - r * Math.sin(g * GR)];
  // XG.tacto y XG.ensayo no pasan `vive` al juego registrado: aquí se marca, para que la escena que se mueve sola cuente como dinámica.
  const tacto = (name, d) => { XG.tacto(name, d); if (d.vive && GAMES[name]) GAMES[name].vive = true; };
  const ensayo = (name, d) => { XG.ensayo(name, d); if (d.vive && GAMES[name]) GAMES[name].vive = true; };
  const ola = (K, x0, x1, y, amp, ph, cls = 'lr', paso = 12) => { const pts = []; for (let x = x0; x <= x1 + 0.1; x += paso) pts.push([x, y + amp * Math.sin(x / 22 + ph)]); return K.pl(pts, cls); };
  const elip = (cx, cy, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  const elipL = (cx, cy, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  // Cilindro de pie: base en yb, alto H (px), radio horizontal rx; `lleno` px de agua desde abajo.
  const cil = (K, cx, yb, rx, H, cls = 'fc', lleno = 0, ry = 8) => {
    let s = elip(cx, yb, rx, ry, cls) + K.r(cx - rx, yb - H, 2 * rx, H, cls, 0);
    if (lleno > 0.5) s += elip(cx, yb, rx, ry, 'ag2') + K.r(cx - rx, yb - lleno, 2 * rx, lleno, 'ag2', 0) + elip(cx, yb - lleno, rx, ry, 'ag');
    return s + K.l(cx - rx, yb - H, cx - rx, yb) + K.l(cx + rx, yb - H, cx + rx, yb) + elipL(cx, yb - H, rx, ry, '');
  };
  const DRAG = { tile: '●', slot: 'ahí' };

  // ============================================================================ Lección 1 · Perímetro y área (el jardín)
  // 1 · La huerta doble: se arma un rectángulo que cumpla a la vez la cerca (borde) y la tierra (superficie).
  const HD = { x0: 56, y0: 200, u: 16 };
  const solHD = p => { for (let w = p.wm; w >= 1; w--) for (let h = 1; h <= p.hm; h++) if (2 * (w + h) === p.P && w * h === p.A) return { w, h }; return { w: 1, h: 1 }; };
  tacto('huerta-doble', {
    guia: [['drag', 'Arrastra la esquina de la huerta: cambian su frente y su fondo.', DRAG]],
    pie: 'Arrastra la esquina de la huerta.', alto: () => 236,
    ini: () => ({ w: 1, h: 1 }),
    asas: p => [{ k: ['w', 'h'], min: [1, 1], max: [p.wm, p.hm], paso: [1, 1], cara: XG.asa.xy, en: v => [HD.x0 + v.w * HD.u, HD.y0 - v.h * HD.u], de: (x, y) => [(x - HD.x0) / HD.u, (HD.y0 - y) / HD.u] }],
    ok: (v, p) => 2 * (v.w + v.h) === p.P && v.w * v.h === p.A,
    sol: solHD,
    texto: p => { const s = solHD(p); return `${s.w} m por ${s.h} m`; },
    vivo: v => `$${N(v.w)}$ m de frente y $${N(v.h)}$ m de fondo`,
    dib(v, K, p, f) {
      const { x0, y0, u } = HD, W = v.w * u, H = v.h * u;
      let s = K.l(x0, y0, x0 + p.wm * u + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - p.hm * u - 8, 'lm');
      for (let i = 0; i <= p.wm; i++) s += K.l(x0 + i * u, y0, x0 + i * u, y0 + 4, 'lm') + (i % 2 === 0 ? K.t(x0 + i * u, y0 + 17, i, 's tm') : '');
      for (let j = 1; j <= p.hm; j += 2) s += K.l(x0 - 4, y0 - j * u, x0, y0 - j * u, 'lm') + K.t(x0 - 8, y0 - j * u + 4, j, 's tm', 'end');
      s += K.t(x0 + p.wm * u + 10, y0 + 4, 'm', 's tm', 'start');
      // El letrero con lo que pide la huerta (los datos del enunciado, no la respuesta).
      s += K.r(214, 14, 112, 44, 'fc', 6) + K.t(270, 31, `cerca: ${p.P} m`, 's tg') + K.t(270, 49, `tierra: ${p.A} m²`, 's ta');
      s += K.r(x0, y0 - H, W, H, 'su', 2);
      for (let y = y0 - u / 2; y > y0 - H + 1; y -= u / 2) s += K.l(x0 + 4, y, x0 + W - 4, y, 'lr');   // surcos
      let g = '';
      for (let i = 1; i < v.w; i++) g += K.l(x0 + i * u, y0 - H, x0 + i * u, y0, 'ls');
      for (let j = 1; j < v.h; j++) g += K.l(x0, y0 - j * u, x0 + W, y0 - j * u, 'ls');
      const ty = Math.max(4, y0 - H - 44);
      s += K.f(f, g + K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0], [x0, y0]], 'lg gr')
        + K.r(x0 + W / 2 - 46, ty, 92, 36, 'fc', 5) + K.t(x0 + W / 2, ty + 14, `cerca ${N(2 * (v.w + v.h))} m`, 's tg') + K.t(x0 + W / 2, ty + 30, `tierra ${N(v.w * v.h)} m²`, 's ta'));
      return s;
    },
    aviso: v => `Tu huerta lleva ${N(2 * (v.w + v.h))} m de cerca y ${N(v.w * v.h)} m² de tierra. La cerca suma los cuatro lados; la tierra es frente por fondo.`,
    bien: (v, p) => `${v.w} por ${v.h}: cerca 2 · (${v.w} + ${v.h}) = ${p.P} m y tierra ${v.w} · ${v.h} = ${p.A} m². Cumple las dos cosas a la vez.`,
    lee: v => `$2(${v.w} + ${v.h}) = ${2 * (v.w + v.h)}$ y $${v.w} \\cdot ${v.h} = ${v.w * v.h}$`,
  });

  // 2 · La cometa del listón: un listón se corta en dos y cada pedazo es una diagonal. El papel es la mitad de la caja.
  const CM = { x0: 44, y: 216, u: 18, cx: 170, cy: 100, s: 6 };
  const solCM = p => { for (let c = 2; c <= p.L - 2; c++) if (c * (p.L - c) === 2 * p.A) return { c }; return { c: 2 }; };
  tacto('cometa-liston', {
    guia: [['drag', 'Arrastra el corte del listón: cada pedazo es una varilla de la cometa.', DRAG]],
    pie: 'Arrastra el corte del listón.', alto: () => 240, vive: true,
    ini: () => ({ c: 3 }),
    asas: p => [{ k: 'c', min: 2, max: p.L - 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CM.x0 + v.c * CM.u, CM.y], de: x => (x - CM.x0) / CM.u }],
    ok: (v, p) => v.c * (p.L - v.c) === 2 * p.A,
    sol: solCM,
    texto: p => { const c = solCM(p).c; return `varillas de ${c} y ${p.L - c}`; },
    vivo: (v, p) => `varillas de $${N(v.c)}$ y $${N(p.L - v.c)}$`,
    dib(v, K, p, f, mem) {
      const { x0, y, u, cx, cy, s: e } = CM, c = v.c, d = p.L - c, hx = c * e, hy = d * e, r = mem.reloj || 0, bob = Math.sin(r * 1.6) * 2;
      let s = `<g transform="translate(0 ${n2(bob)})">`;
      s += K.f(f, K.r(cx - hx, cy - hy, 2 * hx, 2 * hy, 'fn d', 0) + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => K.p([[cx + a * hx, cy + b * hy], [cx, cy + b * hy], [cx + a * hx, cy]], 'fg')).join(''));
      s += K.p([[cx - hx, cy], [cx, cy - hy], [cx + hx, cy], [cx, cy + hy]], 'fa');
      s += K.l(cx - hx, cy, cx + hx, cy, 'lg gr') + K.l(cx, cy - hy, cx, cy + hy, 'la gr');
      // La cola, que se mece con el viento.
      const cola = [[cx, cy + hy]];
      for (let i = 1; i <= 5; i++) cola.push([cx - 14 * i, Math.min(196, cy + hy + 4 * i + Math.sin(r * 2.2 + i) * 5)]);
      s += K.pl(cola, 'lm') + cola.slice(1).map(([a, b]) => K.p([[a - 4, b - 3], [a + 4, b + 3], [a + 4, b - 3], [a - 4, b + 3]], 'fF sn')).join('');
      s += K.f(f, K.t(cx + hx + 8, cy - hy + 14, `caja ${N(c * d)}`, 's tm', 'start') + K.t(cx + hx + 8, cy - hy + 30, `papel ${N(c * d / 2)}`, 's ta', 'start'));
      s += '</g>';
      // El listón partido: el pedazo dorado es la varilla acostada; el otro, la parada.
      s += K.r(x0, y - 5, c * u, 10, 'fg', 3) + K.r(x0 + c * u, y - 5, d * u, 10, 'fa', 3);
      s += K.t(x0 + c * u / 2, y - 12, N(c), 's tg') + K.t(x0 + c * u + d * u / 2, y - 12, N(d), 's ta');
      return s + K.t(x0, y + 20, `listón de ${p.L} dm`, 's tm', 'start');
    },
    aviso: (v, p) => { const d = p.L - v.c; return `Con varillas de ${N(v.c)} y ${N(d)}, la caja vale ${N(v.c * d)} y la cometa, la mitad: ${N(v.c * d / 2)} de papel.`; },
    bien: (v, p) => { const d = p.L - v.c; return `Varillas de ${v.c} y ${d}: la caja vale ${v.c} · ${d} = ${v.c * d} y la cometa, la mitad: ${p.A}.`; },
    lee: (v, p) => `$\\tfrac{${v.c} \\cdot ${p.L - v.c}}{2} = ${N(v.c * (p.L - v.c) / 2)}$`,
  });

  // 3 · El cantero y el camino: dos esquinas en la cerca y la tercera, una estaca sobre el camino de piedras.
  const EC = { x0: 30, y0: 196, u: 20 };
  const enCamino = (v, p) => v.y === v.x - p.k;
  tacto('estaca-camino', {
    guia: [['drag', 'Arrastra la estaca: el cantero cambia con ella.', DRAG]],
    pie: 'Arrastra la estaca del cantero.', alto: () => 226, vive: true,
    ini: () => ({ x: 2, y: 1 }),
    asas: () => [{ k: ['x', 'y'], min: [0, 1], max: [14, 8], paso: [1, 1], cara: XG.asa.xy, en: v => [EC.x0 + v.x * EC.u, EC.y0 - v.y * EC.u], de: (x, y) => [(x - EC.x0) / EC.u, (EC.y0 - y) / EC.u] }],
    ok: (v, p) => enCamino(v, p) && p.b * v.y === 2 * p.A,
    sol: p => { const y = 2 * p.A / p.b; return { x: y + p.k, y }; },
    texto: p => `la estaca a ${2 * p.A / p.b} m de la cerca, sobre el camino`,
    vivo: (v, p) => (enCamino(v, p) ? 'La estaca está sobre el camino.' : 'La estaca no está sobre el camino.'),
    dib(v, K, p, f, mem) {
      const { x0, y0, u } = EC, X = g => x0 + g * u, Y = g => y0 - g * u, r = mem.reloj || 0;
      let s = '';
      for (let i = 0; i <= 14; i++) s += K.l(X(i), Y(0), X(i), Y(8.6), 'ls');
      for (let j = 1; j <= 8; j++) s += K.l(X(0), Y(j), X(14), Y(j), 'ls');
      for (let g = p.k + 1; g <= 14; g++) if (g - p.k <= 8) s += elip(X(g), Y(g - p.k), 9, 6, 'fz');   // el camino de piedras
      s += K.p([[X(1), Y(0)], [X(1 + p.b), Y(0)], [X(v.x), Y(v.y)]], 'su');
      s += K.l(X(0) - 6, y0, X(14) + 6, y0, 'gr');
      for (let i = 0; i <= 14; i += 2) s += K.r(X(i) - 2, y0 - 6, 4, 12, 'fz', 1);   // la cerca
      s += K.c(X(1), y0, 5, 'fG') + K.c(X(1 + p.b), y0, 5, 'fG') + K.t(X(1 + p.b / 2), y0 + 18, `${p.b} m`, 's tg');
      s += K.l(X(v.x), Y(v.y), X(v.x), Y(v.y) - 14, 'gr');   // la estaca
      // Una mariposa que va y viene sobre el jardín.
      const mx = 268 + 26 * Math.sin(r * 0.9), my = 30 + 8 * Math.sin(r * 2.3), a = 4 + 2 * Math.sin(r * 9);
      s += K.p([[mx, my], [mx - 7, my - a], [mx - 7, my + a]], 'fF sn') + K.p([[mx, my], [mx + 7, my - a], [mx + 7, my + a]], 'fF sn');
      s += K.f(f, K.l(X(v.x), Y(v.y), X(v.x), y0, 'lf d') + K.t(X(v.x) + 6, (Y(v.y) + y0) / 2 + 4, `${N(v.y)} m`, 's tf', 'start')
        + K.t((X(1) + X(1 + p.b) + X(v.x)) / 3, (2 * y0 + Y(v.y)) / 3 + 4, `${N(p.b * v.y / 2)} m²`, 's ta'));
      return s;
    },
    aviso: (v, p) => `Tu cantero tiene base ${p.b} y altura ${N(v.y)} (la distancia de la estaca a la cerca): ${N(p.b * v.y / 2)} m².${enCamino(v, p) ? '' : ' Y la estaca no quedó en el camino.'}`,
    bien: (v, p) => `La altura es la distancia de la estaca a la cerca: ${p.b} · ${v.y} ÷ 2 = ${p.A}. Correr la estaca de lado no cambia el área.`,
    lee: (v, p) => `$\\tfrac{${p.b} \\cdot ${v.y}}{2} = ${N(p.b * v.y / 2)}$`,
  });

  // 4 · Las baldosas del patio: se ve una sola baldosa; al comprobar se cubre el patio entero.
  const BP = { x0: 50, y0: 40, k: 0.8 };
  tacto('baldosa-patio', {
    guia: [['drag', 'Arrastra la esquina de la baldosa: cambia su tamaño.', DRAG]],
    pie: 'Arrastra la esquina de la baldosa.', alto: () => 222,
    ini: () => ({ L: 50 }),
    asas: () => [{ k: 'L', min: 10, max: 60, paso: 5, cara: XG.asa.xy, en: v => [BP.x0 + v.L * BP.k, BP.y0 + v.L * BP.k], de: (x, y) => ((x - BP.x0) + (y - BP.y0)) / (2 * BP.k) }],
    ok: (v, p) => Math.abs((p.W / v.L) * (p.H / v.L) - p.n) < 1e-9,
    sol: p => ({ L: Math.sqrt(p.W * p.H / p.n) }),
    texto: p => `baldosas de ${Math.sqrt(p.W * p.H / p.n)} cm`,
    vivo: v => `baldosa de $${v.L}$ cm de lado`,
    dib(v, K, p, f) {
      const { x0, y0, k } = BP, W = p.W * k, H = p.H * k, l = v.L * k;
      let s = K.r(x0, y0, W, H, 'fc', 2);
      for (let m = 1; m <= p.W / 100; m++) s += K.l(x0 + m * 80, y0 - 10, x0 + m * 80, y0 - 4, 'lm') + K.t(x0 + m * 80, y0 - 14, `${m} m`, 's tm');
      for (let m = 1; m <= p.H / 100; m++) s += K.l(x0 - 10, y0 + m * 80, x0 - 4, y0 + m * 80, 'lm') + K.t(x0 - 12, y0 + m * 80 + 4, `${m} m`, 's tm', 'end');
      for (let c = 10; c < p.W; c += 10) s += K.l(x0 + c * k, y0 - 4, x0 + c * k, y0 - 1, 'lm');
      let g = '';
      for (let x = l; x < W - 0.5; x += l) g += K.l(x0 + x, y0, x0 + x, y0 + H, 'lr');
      for (let y = l; y < H - 0.5; y += l) g += K.l(x0, y0 + y, x0 + W, y0 + y, 'lr');
      s += K.f(f, g) + K.r(x0, y0, l, l, 'fa', 1);
      s += K.f(f, K.r(x0 + W / 2 - 52, y0 + H / 2 - 13, 104, 26, 'fc', 6) + K.t(x0 + W / 2, y0 + H / 2 + 5, `${N(p.W * p.H / v.L / v.L)} baldosas`, 's ta'));
      return s + K.t(x0 + W / 2, y0 + H + 20, `patio de ${p.W / 100} m por ${p.H / 100} m`, 's tm');
    },
    aviso: (v, p) => `Con baldosas de ${v.L} cm caben ${N(p.W / v.L)} por fila y ${N(p.H / v.L)} filas: ${N(p.W * p.H / v.L / v.L)} baldosas.`,
    bien: (v, p) => { const m2 = p.W * p.H / 10000, por = p.n / m2; return `${p.n} baldosas en ${N(m2)} m² son ${N(por)} por metro cuadrado: ${N(Math.sqrt(por))} por cada metro de lado, de 100 ÷ ${N(Math.sqrt(por))} = ${v.L} cm.`; },
    lee: (v, p) => `$\\tfrac{${p.W}}{${v.L}} \\cdot \\tfrac{${p.H}}{${v.L}} = ${N(p.W * p.H / v.L / v.L)}$`,
  });

  // 5 · El corral contra el río (ensayo): la cerca no cambia; se lanza y el pasto dice cuánto encierra.
  const CR = { cx: 170, top: 58, u: 11 };
  const frente = (v, p) => p.cerca - 2 * v.h;
  ensayo('corral-rio', {
    guia: [['drag', 'Arrastra la esquina del corral y toca ▶: se llena de pasto.', DRAG]],
    pie: 'Arrastra la esquina del corral y lánzalo.', alto: () => 236, ms: 1900, vive: true, intentos: 4,
    lanza: () => [312, 214],
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.cerca / 2 - 1, paso: 1, cara: XG.asa.v, en: v => [CR.cx + frente(v, p) * CR.u / 2, CR.top + v.h * CR.u], de: (x, y) => (y - CR.top) / CR.u }],
    logra: (v, p) => v.h === p.cerca / 4,
    resultado: (v, p) => `Ese corral encierra ${N(frente(v, p) * v.h)} m² de pasto.`,
    sol: p => ({ h: p.cerca / 4 }),
    texto: p => `fondo ${p.cerca / 4} m y frente ${p.cerca / 2} m`,
    aviso: (v, p) => `Si el fondo es h, el frente es ${p.cerca} − 2h: no siempre gana el cuadrado. Prueba fondos vecinos y compara.`,
    bien: (v, p) => `Fondo ${v.h} y frente ${frente(v, p)}: ${frente(v, p) * v.h} m², el máximo. No es un cuadrado: el río ahorra un lado de cerca.`,
    lee: (v, p) => `$${N(frente(v, p))} \\cdot ${N(v.h)} = ${N(frente(v, p) * v.h)}$`,
    dib(v, K, p, t, mem) {
      const { cx, top, u } = CR, r = mem.reloj || 0, caja = (w, h) => [cx - w * u / 2, cx + w * u / 2, top + h * u];
      let s = K.r(0, 14, 340, top - 14, 'ag', 0) + ola(K, 0, 340, 28, 3, r * 2) + ola(K, 0, 340, 42, 2.5, r * 2 + 2) + K.l(0, top, 340, top, 'lm');
      s += K.t(18, 34, 'río', 's tm', 'start');
      mem.rastros.forEach(q => {
        const [a, b, y] = caja(frente(q.v, p), q.v.h);
        s += K.pl([[a, top], [a, y], [b, y], [b, top]], 'lm d rastro') + K.t(b + 4, y - 4, `${N(frente(q.v, p) * q.v.h)} m²`, 's tm rastro', 'start');
      });
      const w = frente(v, p), [a, b, y] = caja(w, v.h);
      if (t > 0) {
        const hh = (y - top) * t;
        s += K.r(a, top, b - a, hh, 'su', 0);
        if (t > 0.6) for (let k = 0; k < Math.min(6, Math.floor(w * v.h / 10)); k++) { const ox = a + 8 + (b - a - 16) * ((k * 37) % 100) / 100, oy = top + 8 + Math.max(0, hh - 16) * ((k * 61) % 100) / 100; s += elip(ox, oy, 6, 4, 'fc'); }
      }
      s += K.pl([[a, top], [a, y], [b, y], [b, top]], 'lg gr');
      for (let k = 0; k <= v.h; k += 2) s += K.r(a - 2, top + k * u - 3, 4, 6, 'fz', 1) + K.r(b - 2, top + k * u - 3, 4, 6, 'fz', 1);
      s += K.t(a - 6, (top + y) / 2 + 4, N(v.h), 's tg', 'end') + K.t(cx, y + 16, N(w), 's tg');
      if (t >= 1) s += K.r(cx - 38, (top + y) / 2 - 12, 76, 24, 'fc', 6) + K.t(cx, (top + y) / 2 + 5, `${N(w * v.h)} m²`, 'ta');
      s += K.c(30, 214, 12, 'fn') + K.c(30, 214, 7, 'fn') + K.t(48, 218, `${p.cerca} m de cerca`, 's tm', 'start');
      return s;
    },
  });

  // 6 · La huerta a escala (ensayo): la misma forma con más abono. Se lanza y el abono y la cerca se cuentan.
  const HE = { x0: 150, y0: 214, u: 13 };
  const mismaForma = (v, p) => v.w * p.b === v.h * p.a || v.w * p.a === v.h * p.b;
  ensayo('huerta-escala', {
    guia: [['drag', 'Arrastra la esquina de la huerta nueva y toca ▶ para abonarla.', DRAG]],
    pie: 'Arma la huerta nueva y lánzala.', alto: () => 240, ms: 1900,
    lanza: () => [312, 30],
    ini: () => ({ w: 1, h: 1 }),
    asas: () => [{ k: ['w', 'h'], min: [1, 1], max: [12, 10], paso: [1, 1], cara: XG.asa.xy, en: v => [HE.x0 + v.w * HE.u, HE.y0 - v.h * HE.u], de: (x, y) => [(x - HE.x0) / HE.u, (HE.y0 - y) / HE.u] }],
    logra: (v, p) => v.w * v.h === p.a * p.b * p.k && mismaForma(v, p),
    resultado: (v, p) => `Tu huerta pidió ${N(v.w * v.h)} sacos de abono y ${N(2 * (v.w + v.h))} m de cerca${mismaForma(v, p) ? '' : ', y no tiene la forma de la de antes'}.`,
    sol: p => { const q = Math.sqrt(p.k); return { w: p.a * q, h: p.b * q }; },
    texto: p => { const q = Math.sqrt(p.k); return `${p.a * q} m por ${p.b * q} m`; },
    aviso: () => 'Misma forma quiere decir que los dos lados crecen por igual. Si cada lado se multiplica por un número, el abono se multiplica por ese número dos veces.',
    bien: (v, p) => `Lados por ${N(Math.sqrt(p.k))}: ${v.w} por ${v.h}. El abono se multiplica por ${p.k} (${v.w * v.h} sacos) y la cerca solo por ${N(Math.sqrt(p.k))} (${2 * (v.w + v.h)} m).`,
    lee: v => `$${N(v.w)} \\cdot ${N(v.h)} = ${N(v.w * v.h)}$ sacos`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u } = HE;
      let s = K.l(18, y0, 330, y0, 'lm');
      // La huerta de antes, con lo que pidió.
      s += K.r(26, y0 - p.b * u, p.a * u, p.b * u, 'su', 2) + K.pl([[26, y0], [26, y0 - p.b * u], [26 + p.a * u, y0 - p.b * u], [26 + p.a * u, y0]], 'lg');
      s += K.t(26 + p.a * u / 2, y0 + 16, p.a, 's tm') + K.t(22, y0 - p.b * u / 2 + 4, p.b, 's tm', 'end');
      s += K.t(22, y0 - p.b * u - 30, `antes: ${p.a * p.b} sacos`, 's tg', 'start') + K.t(22, y0 - p.b * u - 14, `y ${2 * (p.a + p.b)} m de cerca`, 's tg', 'start');
      mem.rastros.forEach(q => { s += K.r(x0, y0 - q.v.h * u, q.v.w * u, q.v.h * u, 'fn d rastro', 0) + K.t(x0 + q.v.w * u - 3, y0 - q.v.h * u + 12, `${N(q.v.w * q.v.h)}`, 's tm rastro', 'end'); });
      const W = v.w * u, H = v.h * u, cw = Math.round(v.w), ch = Math.round(v.h);
      s += K.r(x0, y0 - H, W, H, 'su', 2);
      if (t > 0) {
        const ver = Math.floor(cw * ch * t);
        for (let k = 0; k < ver; k++) { const i = k % cw, j = Math.floor(k / cw); s += K.c(x0 + (i + 0.5) * u, y0 - (j + 0.5) * u, 3, 'fz sn'); }
        s += K.f(cl(t * 2 - 1), K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0], [x0, y0]], 'lg gr'));
      } else s += K.pl([[x0, y0], [x0, y0 - H], [x0 + W, y0 - H], [x0 + W, y0]], 'la');
      s += K.t(x0 + W / 2, y0 + 16, N(v.w), 's ta') + K.t(x0 - 4, y0 - H / 2 + 4, N(v.h), 's ta', 'end');
      if (t >= 1) { const ty = Math.max(14, y0 - H - 34); s += K.r(x0 + W / 2 - 54, ty, 108, 26, 'fc', 6) + K.t(x0 + W / 2, ty + 18, `${N(v.w * v.h)} sacos · ${N(2 * (v.w + v.h))} m`, 's ta'); }
      return s;
    },
  });

  // 7 · El abono justo (suelta): se sube la cantidad de sacos y, al soltar, el abono cae sobre el cantero.
  const AB = { gx: 304, g0: 206, gu: 4, cx: 140, cy: 120, u: 17 };
  const forma = t => {
    const { cx, cy, u } = AB;
    if (t.f === 'tri') return [[cx - t.b * u / 2, cy + t.h * u / 2], [cx + t.b * u / 2, cy + t.h * u / 2], [cx - t.b * u / 2 + t.b * u * 0.65, cy - t.h * u / 2]];
    if (t.f === 'trap') return [[cx - t.B * u / 2, cy + t.h * u / 2], [cx + t.B * u / 2, cy + t.h * u / 2], [cx + t.b * u / 2, cy - t.h * u / 2], [cx - t.b * u / 2, cy - t.h * u / 2]];
    return [[cx - t.d * u / 2, cy], [cx, cy - t.D * u / 2], [cx + t.d * u / 2, cy], [cx, cy + t.D * u / 2]];
  };
  const areaDe = t => (t.f === 'tri' ? t.b * t.h / 2 : t.f === 'trap' ? (t.B + t.b) / 2 * t.h : t.d * t.D / 2);
  XG.suelta('abono-lanza', {
    guia: [['drag', 'Sube el saco hasta los sacos que van y suéltalo: el abono cae.', DRAG]],
    pie: 'Sube los sacos y suelta.', alto: 236, ms: 1700,
    asa: () => ({ min: 0, max: 40, paso: 1, ini: 0, cara: XG.asa.v, en: x => [AB.gx, AB.g0 - x * AB.gu], de: (px, py) => (AB.g0 - py) / AB.gu }),
    meta: t => areaDe(t),
    dib(t, x, K, p, f) {
      const { gx, g0, gu, u, cx, cy } = AB, pts = forma(t), m = areaDe(t);
      let s = K.p(pts, 'su');
      if (f > 0) {
        const cub = cl(x / m) * cl(f * 1.4);
        s += `<polygon class="xf fz sn" opacity="${n2(0.7 * cub)}" points="${pts.map(q => q.map(n2).join(',')).join(' ')}"/>`;
        if (x > m && f > 0.5) for (let k = 0; k < Math.min(12, x - m); k++) s += K.c(250 + (k % 4) * 8, 200 - Math.floor(k / 4) * 8, 4, 'fz sn');
      }
      s += K.p(pts, 'fn');
      if (t.f === 'tri') s += K.t(cx, cy + t.h * u / 2 + 16, `${t.b} m`, 's tg') + K.l(pts[2][0], pts[2][1], pts[2][0], pts[0][1], 'lf d') + K.t(pts[2][0] + 6, cy + 4, `${t.h} m`, 's tf', 'start');
      else if (t.f === 'trap') s += K.t(cx, cy + t.h * u / 2 + 16, `${t.B} m`, 's tg') + K.t(cx, cy - t.h * u / 2 - 8, `${t.b} m`, 's tg') + K.l(cx, cy - t.h * u / 2, cx, cy + t.h * u / 2, 'lf d') + K.t(cx + 6, cy + 4, `${t.h} m`, 's tf', 'start');
      else s += K.l(pts[0][0], cy, pts[2][0], cy, 'lg d') + K.l(cx, pts[1][1], cx, pts[3][1], 'lf d') + K.t(pts[2][0] + 6, cy + 4, `${t.d} m`, 's tg', 'start') + K.t(cx + 6, pts[1][1] + 12, `${t.D} m`, 's tf', 'start');
      // La regla de los sacos.
      s += K.l(gx, g0, gx, g0 - 40 * gu, 'lm gr');
      for (let k = 0; k <= 40; k += 5) s += K.l(gx - 5, g0 - k * gu, gx + 5, g0 - k * gu, 'lm') + (k % 10 === 0 ? K.t(gx - 10, g0 - k * gu + 4, k, 's tm', 'end') : '');
      s += K.r(gx - 6, g0 - x * gu, 12, x * gu, 'fz', 2) + K.t(gx, g0 + 18, 'sacos', 's tm');
      return s + K.t(18, 226, 'un saco por metro cuadrado', 's tm', 'start');
    },
    falla: (t, x) => { const m = areaDe(t), e = (t.e || {})[x]; return `${x < m ? `Con ${x} sacos queda tierra sin abono.` : 'Sobran sacos: el abono se sale del cantero.'}${e ? ` ${e}` : ''}`; },
    cuenta: t => `${t.c} = ${areaDe(t)}`,
  });

  // ============================================================== Lección 2 · Figuras compuestas y círculos (pista y plaza)
  // 1 · La salida escalonada (ensayo): el carril de afuera es más largo en las curvas. Se adelanta su salida y corren.
  const PS = { cx: 170, cy: 112, xa: 95, xb: 245, R1: 48, R2: 64, xs: 110 };
  const vuelta = R => 2 * (PS.xb - PS.xa) + 2 * Math.PI * R;
  // Punto del carril de radio R a d px de la salida (sentido: por la recta de abajo hacia la derecha).
  const enCarril = (R, d) => {
    const { cy, xa, xb, xs } = PS, P = vuelta(R); let q = ((d % P) + P) % P;
    const tr = [xb - xs, Math.PI * R, xb - xa, Math.PI * R];
    if (q <= tr[0]) return [xs + q, cy + R]; q -= tr[0];
    if (q <= tr[1]) return at(xb, cy, R, -90 + q / R / GR); q -= tr[1];
    if (q <= tr[2]) return [xb - q, cy - R]; q -= tr[2];
    if (q <= tr[3]) return at(xa, cy, R, 90 + q / R / GR); q -= tr[3];
    return [xa + q, cy + R];
  };
  const pistaReal = p => ({ L1: 2 * p.recta + 2 * Math.PI * p.r, L2: 2 * p.recta + 2 * Math.PI * (p.r + p.g) });
  const marcaPi = p => Math.PI * vuelta(PS.R2) / pistaReal(p).L2;   // px que mide π metros en el carril de afuera
  ensayo('pista-escalonada', {
    guia: [['drag', 'Adelanta al corredor de afuera y toca ▶: corren la vuelta.', DRAG]],
    pie: 'Adelanta la salida del carril de afuera y lanza la carrera.', alto: () => 236, ms: 2600, vive: true, intentos: 3,
    lanza: () => [312, 214],
    ini: () => ({ s: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PS.xs + v.s * marcaPi(p), PS.cy + PS.R2], de: x => (x - PS.xs) / marcaPi(p) }],
    logra: (v, p) => v.s === 2 * p.g,
    resultado: (v, p) => { const d = 2 * p.g - v.s; return d > 0 ? `El de afuera llegó ${piS(d)} m detrás del de adentro.` : d < 0 ? `El de afuera llegó ${piS(-d)} m antes: le diste de más.` : 'Llegaron juntos a la meta.'; },
    sol: p => ({ s: 2 * p.g }),
    texto: p => `${piS(2 * p.g)} m de ventaja`,
    aviso: (v, p) => `Las rectas miden lo mismo. Las dos curvas de cada carril forman un círculo entero, y el de afuera tiene un radio ${p.g} m mayor.`,
    bien: (v, p) => `2π · ${p.r + p.g} − 2π · ${p.r} = 2π · ${p.g} = ${piS(2 * p.g)} m, unos ${N(2 * p.g * Math.PI)} m: con esa ventaja llegan juntos.`,
    lee: (v, p) => `$2\\pi \\cdot ${p.r + p.g} - 2\\pi \\cdot ${p.r} = ${piT(2 * p.g)}$`,
    dib(v, K, p, t, mem) {
      const { cx, cy, xa, xb, R1, R2, xs } = PS, r = mem.reloj || 0, mk = marcaPi(p), { L1, L2 } = pistaReal(p);
      const carril = (R, cls) => K.l(xa, cy + R, xb, cy + R, cls) + K.l(xa, cy - R, xb, cy - R, cls) + K.arc(xb, cy, R, -90, 90, cls) + K.arc(xa, cy, R, 90, 270, cls);
      let s = K.r(xa, cy - R1 + 8, xb - xa, 2 * R1 - 16, 'su sn', 0) + K.c(xa, cy, R1 - 8, 'su sn') + K.c(xb, cy, R1 - 8, 'su sn');
      s += carril(R2 + 8, 'lm') + carril(R1 - 8, 'lm') + carril((R1 + R2) / 2, 'ls');
      s += K.l(xs, cy + R1 - 8, xs, cy + R2 + 8, 'gr');   // salida y meta
      for (let k = 1; k <= p.max; k++) s += K.l(xs + k * mk, cy + R2 + 8, xs + k * mk, cy + R2 + (k % 4 ? 11 : 14), 'lm') + (k % 4 === 0 ? K.t(xs + k * mk, cy + R2 + 26, piS(k), 's tm') : '');
      // La bandera de la meta, que ondea.
      const fy = cy + R1 - 30, o = Math.sin(r * 4) * 3;
      s += K.l(xs, cy + R1 - 8, xs, fy, 'lm') + K.p([[xs, fy], [xs + 16, fy + 4 + o], [xs, fy + 10]], 'fF sn');
      mem.rastros.forEach(q => { const [x, y] = enCarril(R2, q.v.s * mk); s += K.c(x, y, 6, 'fA rastro'); });
      const T2 = L2 - v.s * Math.PI, tau = t * Math.max(L1, T2);
      const d1 = Math.min(tau, L1) / L1 * vuelta(R1), d2 = (v.s * Math.PI + Math.min(tau, T2)) / L2 * vuelta(R2);
      const [x1, y1] = enCarril(R1, d1), [x2, y2] = enCarril(R2, d2);
      s += K.c(x1, y1, 7, 'fG') + K.c(x2, y2, 7, 'fA');
      if (t >= 1) {
        const dif = 2 * p.g - v.s;
        s += K.r(cx - 70, cy - 14, 140, 28, 'fc', 6) + K.t(cx, cy + 5, dif === 0 ? 'empate' : dif > 0 ? `afuera: −${piS(dif)} m` : `afuera: +${piS(-dif)} m`, 's ta');
      }
      return s + K.t(18, 228, `carril de afuera: ${p.g} m más lejos del centro`, 's tm', 'start');
    },
  });

  // 2 · La plaza y la fuente: el borde decide el radio grande; el andén, lo que queda al quitar la fuente.
  const PF = { cx: 170, cy: 120, u: 10 };
  tacto('plaza-fuente', {
    guia: [['drag', 'Arrastra el borde de la plaza y el de la fuente.', DRAG]],
    pie: 'Arrastra el borde de la plaza (derecha) y el de la fuente (izquierda).', alto: () => 240, vive: true,
    ini: () => ({ R: 9, r: 1 }),
    asas: () => [
      { k: 'R', min: 1, max: 10, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PF.cx + v.R * PF.u, PF.cy], de: x => (x - PF.cx) / PF.u, limita: v => v.r < v.R },
      { k: 'r', min: 1, max: 9, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [PF.cx - v.r * PF.u, PF.cy], de: x => (PF.cx - x) / PF.u, limita: v => v.r < v.R }],
    ok: (v, p) => 2 * v.R === p.borde && v.R * v.R - v.r * v.r === p.anden,
    sol: p => ({ R: p.borde / 2, r: Math.sqrt(p.borde * p.borde / 4 - p.anden) }),
    texto: p => `plaza de radio ${p.borde / 2} y fuente de radio ${Math.sqrt(p.borde * p.borde / 4 - p.anden)}`,
    vivo: v => `plaza de radio $${N(v.R)}$ y fuente de radio $${N(v.r)}$`,
    dib(v, K, p, f, mem) {
      const { cx, cy, u } = PF, R = v.R * u, r = v.r * u, t = mem.reloj || 0;
      let s = K.c(cx, cy, R, 'fz');
      for (let g = 0; g < 360; g += 30) { const [a, b] = at(cx, cy, r, g), [c, d] = at(cx, cy, R, g); s += K.l(a, b, c, d, 'lr'); }
      [45, 135, 225, 315].forEach(g => { const [a, b] = at(cx, cy, (R + r) / 2, g); if (R - r > 14) s += K.c(a, b, 3, 'fG sn'); });
      s += K.c(cx, cy, r, 'ag');
      for (let k = 0; k < 3; k++) s += K.c(cx, cy, r * (0.25 + ((t * 0.45 + k / 3) % 1) * 0.7), 'fn lr');
      s += K.c(cx, cy, 3, 'fk') + K.l(cx, cy, cx + R, cy, 'lg d') + K.l(cx, cy, cx - r, cy, 'la d');
      const ty = cy - R - 8 < 14 ? cy + R + 16 : cy - R - 8;
      s += K.f(f, K.c(cx, cy, R, 'fn lg gr') + K.t(cx, ty, `borde ${piS(2 * v.R)}`, 's tg')
        + K.r(cx - 44, cy + (R + r) / 2 - 10, 88, 20, 'fc', 5) + K.t(cx, cy + (R + r) / 2 + 5, `andén ${piS(v.R * v.R - v.r * v.r)}`, 's ta'));
      return s;
    },
    aviso: v => `Tu plaza tiene ${piS(2 * v.R)} de borde y su andén mide ${piS(v.R * v.R - v.r * v.r)}: el andén es la plaza menos la fuente.`,
    bien: (v, p) => `Borde ${piS(p.borde)}: radio ${v.R}. Plaza ${piS(v.R * v.R)} menos fuente ${piS(v.r * v.r)} deja ${piS(p.anden)} de andén.`,
    lee: v => `$\\pi \\cdot ${v.R}^2 - \\pi \\cdot ${v.r}^2 = ${piT(v.R * v.R - v.r * v.r)}$`,
  });

  // 3 · El aspersor: un sector que moja un área y tiene un borde curvo; dos manijas, el ángulo y el alcance.
  const AS = { cx: 170, cy: 126, u: 11, dial: 114 };
  const angDe = (x, y) => { let g = Math.atan2(AS.cy - y, x - AS.cx) / GR; if (g <= 0.0001) g += 360; return g; };
  tacto('aspersor-sector', {
    guia: [['drag', 'Gira el aspersor por el borde y arrastra su alcance.', DRAG]],
    pie: 'Arrastra el ángulo por el borde y el alcance por dentro.', alto: () => 246, vive: true,
    ini: () => ({ t: 60, r: 2 }),
    asas: () => [
      { k: 't', min: 15, max: 360, paso: 15, en: v => at(AS.cx, AS.cy, AS.dial, v.t), de: (x, y) => angDe(x, y) },
      { k: 'r', min: 1, max: 10, paso: 1, cara: XG.asa.xy, en: v => at(AS.cx, AS.cy, v.r * AS.u, v.t / 2), de: (x, y) => Math.hypot(x - AS.cx, y - AS.cy) / AS.u }],
    ok: (v, p) => v.t * v.r === 180 * p.arco && v.t * v.r * v.r === 360 * p.area,
    sol: p => { const r = 2 * p.area / p.arco; return { t: 180 * p.arco / r, r }; },
    texto: p => { const r = 2 * p.area / p.arco; return `${180 * p.arco / r}° y ${r} m de alcance`; },
    vivo: v => `abierto $${v.t}^\\circ$ y alcance $${N(v.r)}$ m`,
    dib(v, K, p, f, mem) {
      const { cx, cy, u, dial } = AS, R = v.r * u, t = mem.reloj || 0;
      let s = K.c(cx, cy, dial, 'fn ls');
      for (let g = 0; g < 360; g += 45) { const [a, b] = at(cx, cy, dial - 5, g), [c, d] = at(cx, cy, dial + 5, g); s += K.l(a, b, c, d, 'lm'); }
      s += K.sec(cx, cy, R, 0, v.t, 'ag');
      for (let k = 0; k < 3; k++) { const rr = R * ((t * 0.5 + k / 3) % 1); if (rr > 4) s += K.arc(cx, cy, rr, 0, v.t, 'la d'); }
      s += K.l(cx, cy, cx + R, cy, 'lm') + K.l(cx, cy, ...at(cx, cy, R, v.t), 'lm');
      s += K.l(cx, cy, ...at(cx, cy, dial, v.t), 'ls d') + K.c(cx, cy, 6, 'fk');
      const [ax, ay] = at(cx, cy, R / 2, v.t / 2), [bx, by] = at(cx, cy, R + 16, v.t / 2);
      s += K.f(f, K.arc(cx, cy, R, 0, v.t, 'lg gr') + K.t(ax, ay + 4, piS(n2(v.t * v.r * v.r / 360)), 's ta') + K.t(bx, by + 4, piS(n2(v.t * v.r / 180)), 's tg'));
      return s;
    },
    aviso: v => `Ese riego moja ${piS(n2(v.t * v.r * v.r / 360))} m² y su borde curvo mide ${piS(n2(v.t * v.r / 180))} m.`,
    bien: (v, p) => `Área entre arco da r ÷ 2, así que r = ${v.r}. El círculo entero mide ${piS(v.r * v.r)}; ${v.t}° es la parte que deja ${piS(p.area)} de área y ${piS(p.arco)} de borde.`,
    lee: v => `$\\tfrac{${v.t}}{360} \\cdot \\pi \\cdot ${v.r}^2 = ${piT(n2(v.t * v.r * v.r / 360))}$`,
  });

  // 4 · La cabra y el granero (ensayo): amarrada a la esquina, el granero le tapa un cuarto de vuelta.
  const CB = { px: 150, py: 104, u: 12 };
  ensayo('cabra-cuerda', {
    guia: [['drag', 'Estira la cuerda de la cabra y toca ▶: sale a comer.', DRAG]],
    pie: 'Ajusta la cuerda y suelta a la cabra.', alto: () => 236, ms: 2400, vive: true, intentos: 3,
    lanza: () => [312, 214],
    ini: () => ({ L: 1 }),
    asas: p => [{ k: 'L', min: 1, max: p.lado, paso: 1, cara: XG.asa.xy, en: v => [CB.px + v.L * CB.u * Math.SQRT1_2, CB.py + v.L * CB.u * Math.SQRT1_2], de: (x, y) => Math.hypot(x - CB.px, y - CB.py) / CB.u }],
    logra: (v, p) => 3 * v.L * v.L === 4 * p.area,
    resultado: v => `La cabra comió ${piS(n2(0.75 * v.L * v.L))} m² de pasto.`,
    sol: p => ({ L: Math.sqrt(4 * p.area / 3) }),
    texto: p => `una cuerda de ${Math.sqrt(4 * p.area / 3)} m`,
    aviso: () => 'El granero le tapa a la cabra un cuarto de vuelta: come tres cuartos de un círculo cuyo radio es la cuerda.',
    bien: (v, p) => `¾ · π · ${v.L}² = ¾ · ${v.L * v.L}π = ${piS(p.area)}. Sin el granero comería ${piS(v.L * v.L)}.`,
    lee: v => `$\\tfrac34 \\cdot \\pi \\cdot ${N(v.L)}^2 = ${piT(n2(0.75 * v.L * v.L))}$`,
    dib(v, K, p, t, mem) {
      const { px, py, u } = CB, r = mem.reloj || 0, L = v.L * u, side = p.lado * u;
      let s = '';
      for (let k = 0; k < 6; k++) { const xx = 214 + (k * 19) % 100, yy = 30 + (k * 23) % 60, o = Math.sin(r * 2 + k) * 2; s += K.l(xx, yy, xx + o, yy - 7, 'lo'); }
      mem.rastros.forEach(q => { s += K.arc(px, py, q.v.L * u, 180, 450, 'lm d rastro'); });
      if (t > 0) s += K.sec(px, py, L, 180, 180 + 270 * t, 'su');
      s += K.r(px - side, py - side, side, side, 'fc', 2) + K.l(px - side, py - side, px, py, 'lm') + K.l(px, py - side, px - side, py, 'lm');
      s += K.t(px - side / 2, py - side / 2 + 4, 'granero', 's tm');
      const g = t > 0 ? 180 + 270 * t : -45, [gx, gy] = at(px, py, L, g), bob = t > 0 ? 0 : Math.sin(r * 3) * 1.5;
      s += K.l(px, py, gx, gy + bob, 'lg') + K.c(px, py, 4, 'fk');
      s += elip(gx, gy + bob, 9, 6, 'fc') + K.c(gx + 7, gy - 4 + bob, 4, 'fc') + K.l(gx + 9, gy - 8 + bob, gx + 12, gy - 12 + bob, 'lm');
      if (t >= 1) s += K.r(px + 14, py + 20, 80, 24, 'fc', 6) + K.t(px + 54, py + 37, `${piS(n2(0.75 * v.L * v.L))} m²`, 's ta');
      return s + K.t(18, 226, `granero de ${p.lado} m de lado`, 's tm', 'start');
    },
  });

  // 5 · El marco de la ventana: rectángulo y medio círculo. Solo el borde de afuera lleva varilla.
  const MV = { cx: 170, y0: 232, u: 11 };
  tacto('marco-ventana', {
    guia: [['drag', 'Arrastra la esquina de la ventana: cambian su ancho y su alto.', DRAG]],
    pie: 'Arrastra la esquina de la ventana.', alto: () => 250,
    ini: () => ({ w: 2, h: 2 }),
    asas: () => [{ k: ['w', 'h'], min: [2, 1], max: [12, 10], paso: [2, 1], cara: XG.asa.xy, en: v => [MV.cx + v.w * MV.u / 2, MV.y0 - v.h * MV.u], de: (x, y) => [(x - MV.cx) * 2 / MV.u, (MV.y0 - y) / MV.u] }],
    ok: (v, p) => v.w + 2 * v.h === p.recto && v.w === 2 * p.curvo,
    sol: p => ({ w: 2 * p.curvo, h: (p.recto - 2 * p.curvo) / 2 }),
    texto: p => `${2 * p.curvo} de ancho y ${(p.recto - 2 * p.curvo) / 2} de alto`,
    vivo: v => `$${N(v.w)}$ de ancho y $${N(v.h)}$ de alto (sin el arco)`,
    dib(v, K, p, f) {
      const { cx, y0, u } = MV, W = v.w * u, H = v.h * u, R = W / 2, yt = y0 - H;
      let s = '';
      for (let y = y0, row = 0; y > 10; y -= 16, row++) { s += K.l(10, y, 330, y, 'ls'); for (let x = 10 + (row % 2) * 24; x < 330; x += 48) s += K.l(x, y, x, y - 16, 'ls'); }
      s += K.r(cx - W / 2, yt, W, H, 'ag', 0) + K.sec(cx, yt, R, 0, 180, 'ag');
      s += K.l(cx - W / 2, yt, cx + W / 2, yt, 'lm d') + K.l(cx, yt - R, cx, y0, 'lm');
      s += K.pl([[cx - W / 2, yt], [cx - W / 2, y0], [cx + W / 2, y0], [cx + W / 2, yt]], 'lg gr') + K.arc(cx, yt, R, 0, 180, 'lg gr');
      s += K.t(cx + W / 2 + 8, yt + H / 2 + 4, N(v.h), 's tg', 'start');
      const ty = yt - R - 34 < 4 ? y0 - 30 : yt - R - 34;
      s += K.f(f, K.r(cx - 70, ty, 140, 24, 'fc', 6) + K.t(cx, ty + 17, `varilla ${N(v.w + 2 * v.h)} + ${piS(v.w / 2)}`, 's ta'));
      return s;
    },
    aviso: v => `Tu marco lleva ${N(v.w + 2 * v.h)} de varilla recta y ${piS(v.w / 2)} de curva: el arco es media vuelta de radio ${N(v.w / 2)}, y la línea bajo el arco no lleva varilla.`,
    bien: (v, p) => `Media vuelta de radio ${v.w / 2} mide ${piS(p.curvo)}; lo recto: ${v.w} + ${v.h} + ${v.h} = ${p.recto}. El lado bajo el arco no se cuenta.`,
    lee: v => `$${v.w} + 2 \\cdot ${v.h} + \\pi \\cdot ${N(v.w / 2)}$`,
  });

  // 6 · El patio de la casa: el patio quita piso, pero sus dos paredes de fondo agregan contorno.
  const PP = { x0: 60, x1: 280, y0: 30, y1: 206, cx: 170, u: 22 };
  const solPP = p => { const d = (p.contorno - 2 * (p.W + p.H)) / 2; return { a: (p.W * p.H - p.piso) / d, d }; };
  tacto('plano-patio', {
    guia: [['drag', 'Arrastra la esquina del patio: cambian su ancho y su fondo.', DRAG]],
    pie: 'Arrastra la esquina del patio.', alto: () => 236,
    ini: () => ({ a: 2, d: 1 }),
    asas: () => [{ k: ['a', 'd'], min: [2, 1], max: [8, 6], paso: [1, 1], cara: XG.asa.xy, en: v => [PP.cx + v.a * PP.u / 2, PP.y1 - v.d * PP.u], de: (x, y) => [(x - PP.cx) * 2 / PP.u, (PP.y1 - y) / PP.u] }],
    ok: (v, p) => p.W * p.H - v.a * v.d === p.piso && 2 * (p.W + p.H) + 2 * v.d === p.contorno,
    sol: solPP,
    texto: p => { const s = solPP(p); return `patio de ${s.a} m por ${s.d} m`; },
    vivo: v => `patio de $${N(v.a)}$ m por $${N(v.d)}$ m`,
    dib(v, K, p, f) {
      const { x0, x1, y0, y1, cx, u } = PP, a = v.a * u / 2, d = v.d * u;
      const casa = [[x0, y0], [x1, y0], [x1, y1], [cx + a, y1], [cx + a, y1 - d], [cx - a, y1 - d], [cx - a, y1], [x0, y1]];
      let s = K.p(casa, 'fc') + K.l(x0, 100, 132, 100, 'lm') + K.l(214, y0, 214, 100, 'lm');
      s += K.r(cx - a, y1 - d, 2 * a, d, 'su', 0) + K.c(cx, y1 - d / 2, Math.min(12, d / 2.6), 'fo');
      s += K.pl(casa.concat([casa[0]]), 'gr');
      s += K.t((x0 + x1) / 2, y0 - 8, `${p.W} m`, 's tm') + K.t(x1 + 8, (y0 + y1) / 2 + 4, `${p.H} m`, 's tm', 'start');
      s += K.f(f, K.pl(casa.concat([casa[0]]), 'lg gr') + K.r(x0 + 10, 44, 116, 42, 'fc', 6) + K.t(x0 + 68, 61, `piso ${N(p.W * p.H - v.a * v.d)} m²`, 's ta') + K.t(x0 + 68, 78, `contorno ${N(2 * (p.W + p.H) + 2 * v.d)} m`, 's tg'));
      return s;
    },
    aviso: (v, p) => `Ese plano tiene ${N(p.W * p.H - v.a * v.d)} m² de piso y ${N(2 * (p.W + p.H) + 2 * v.d)} m de contorno: el patio quita piso, pero sus dos paredes de fondo agregan contorno.`,
    bien: (v, p) => `Contorno ${2 * (p.W + p.H)} + 2 · ${v.d} = ${p.contorno} (las dos paredes del patio). Piso ${p.W * p.H} − ${v.a} · ${v.d} = ${p.piso}.`,
    lee: (v, p) => `$${p.W * p.H} - ${v.a} \\cdot ${v.d} = ${p.W * p.H - v.a * v.d}$`,
  });

  // 7 · La rueda de medir (suelta): se marcan las vueltas y, al soltar, la rueda rueda por el camino curvo.
  const OD = { cx: 170, cy: 104, R: 70, x0: 40, y: 214, u: 22 };
  XG.suelta('odometro-rueda', {
    guia: [['drag', 'Corre la marca hasta las vueltas que necesita y suelta la rueda.', DRAG]],
    pie: 'Marca las vueltas y suelta la rueda.', alto: 236, ms: 2200,
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: XG.asa.h, en: n => [OD.x0 + n * OD.u, OD.y], de: px => (px - OD.x0) / OD.u }),
    meta: t => t.L / t.c,
    dib(t, n, K, p, f) {
      const { cx, cy, R, x0, y, u } = OD, a0 = -90, a1 = -90 + 360 * t.frac, rw = 13;
      let s = K.c(cx, cy, R - 10, 'su') + K.arc(cx, cy, R, a0, a1, 'lg gr');
      const [fx, fy] = at(cx, cy, R, a1);
      s += K.l(fx, fy, fx, fy - 22, 'lm') + K.p([[fx, fy - 22], [fx + 14, fy - 18], [fx, fy - 13]], 'fF sn');
      const avance = f > 0 ? cl(f) * n * t.c / t.L : 0, g = a0 + 360 * t.frac * avance, [wx, wy] = at(cx, cy, R + rw, g), giro = f > 0 ? n * 360 * cl(f) : 0;
      s += K.c(wx, wy, rw, 'fc') + K.c(wx, wy, 2.5, 'fk');
      for (let k = 0; k < 3; k++) { const [a, b] = at(wx, wy, rw, giro + k * 120); s += K.l(wx, wy, a, b, 'lm'); }
      s += K.l(x0, y, x0 + 12 * u, y, 'lm gr');
      for (let k = 0; k <= 12; k++) s += K.l(x0 + k * u, y - 4, x0 + k * u, y + 4, 'lm') + (k % 2 === 0 ? K.t(x0 + k * u, y + 19, k, 's tm') : '');
      s += K.r(x0, y - 3, n * u, 6, 'fa', 2) + K.t(x0 + 12 * u + 6, y - 8, 'vueltas', 's tm', 'end');
      return s;
    },
    falla: (t, n) => { const m = t.L / t.c, e = (t.e || {})[n]; return `Con ${n} vueltas ${n < m ? 'se quedó corta' : 'se pasó'}. Compara lo que avanza una vuelta (el borde de la rueda) con lo que mide el camino.${e ? ` ${e}` : ''}`; },
    cuenta: t => `\\dfrac{${piT(t.L)}}{${piT(t.c)}} = ${t.L / t.c}`,
  });

  // ==================================================================== Lección 3 · Volumen y capacidad (tanques y piscinas)
  // 1 · El grifo y la alarma (ensayo): se da la altura del tanque y se abre el grifo; la alarma suena a su hora.
  const GA = { cx: 160, yb: 218, u: 13, rx: 14 };
  ensayo('grifo-alarma', {
    guia: [['drag', 'Sube el borde del tanque y toca ▶: se abre el grifo.', DRAG]],
    pie: 'Dale la altura al tanque y abre el grifo.', alto: () => 244, ms: 2600, vive: true, intentos: 3,
    lanza: () => [312, 222],
    ini: () => ({ h: 1 }),
    asas: () => [{ k: 'h', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => [GA.cx, GA.yb - v.h * GA.u], de: (x, y) => (GA.yb - y) / GA.u }],
    logra: (v, p) => v.h * p.r * p.r === p.caudal * p.min,
    resultado: (v, p) => { const lleno = v.h * p.r * p.r / p.caudal; return lleno < p.min ? `Se llenó a los ${N(lleno)} minutos y siguió botando agua hasta la alarma.` : lleno > p.min ? `Sonó la alarma con el agua a ${N(p.caudal * p.min / (p.r * p.r))} dm de ${N(v.h)}: le faltó.` : 'Se llenó justo cuando sonó la alarma.'; },
    sol: p => ({ h: p.caudal * p.min / (p.r * p.r) }),
    texto: p => `${p.caudal * p.min / (p.r * p.r)} dm de alto`,
    aviso: (v, p) => `La base mide π · ${p.r}² = ${piS(p.r * p.r)}; en ${p.min} minutos entran ${p.min} · ${piS(p.caudal)} = ${piS(p.min * p.caudal)}. La altura es cuántas capas de ${piS(p.r * p.r)} caben.`,
    bien: (v, p) => `${piS(p.min * p.caudal)} ÷ ${piS(p.r * p.r)} = ${v.h} dm: el tanque se llena justo con la alarma.`,
    lee: (v, p) => `$\\pi \\cdot ${p.r}^2 \\cdot ${N(v.h)} = ${piT(n2(p.r * p.r * v.h))}$`,
    dib(v, K, p, t, mem) {
      const { cx, yb, u, rx } = GA, R = p.r * rx, H = v.h * u, r = mem.reloj || 0, nivel = p.caudal * p.min * t / (p.r * p.r), lleno = Math.min(nivel, v.h) * u, bota = nivel > v.h;
      let s = K.l(20, yb + 8, 250, yb + 8, 'lm');
      mem.rastros.forEach(q => { s += elipL(cx, yb - q.v.h * u, R, 8, 'lm d rastro'); });
      s += cil(K, cx, yb, R, H, 'fc', t > 0 ? lleno : 0);
      if (bota && t > 0) s += K.l(cx - R, yb - H, cx - R - 6, yb + 6, 'la d xv-fluye') + K.l(cx + R, yb - H, cx + R + 6, yb + 6, 'la d xv-fluye') + elip(cx, yb + 10, R + 30 * cl((nivel - v.h) / 4), 4, 'ag');
      // El grifo y su chorro (solo corre al lanzar; antes gotea).
      s += K.r(50, 30, 70, 10, 'fz', 3) + K.r(110, 30, 10, 22, 'fz', 2);
      if (t > 0 && t < 1) s += `<line class="xl la xv-fluye" x1="115" y1="52" x2="115" y2="${n2(yb - lleno)}" style="stroke-width:4"/>`;
      else s += K.c(115, 56 + ((r * 40) % 30), 2.5, 'fA sn');
      s += K.t(52, 22, `${piS(p.caudal)} L por minuto`, 's tm', 'start');
      s += K.t(cx, yb + 24, `radio ${p.r} dm`, 's tm') + K.t(cx + R + 8, yb - H / 2 + 4, N(v.h), 's ta', 'start');
      // El reloj: la manecilla va de 0 a la alarma.
      const kx = 286, ky = 70, kr = 30;
      s += K.c(kx, ky, kr, 'fc') + K.t(kx, ky + kr + 16, `alarma: ${p.min} min`, 's tm');
      for (let k = 0; k < 12; k++) { const [a, b] = at(kx, ky, kr - 4, 90 - k * 30), [c, d] = at(kx, ky, kr, 90 - k * 30); s += K.l(a, b, c, d, 'lm'); }
      s += K.l(kx, ky, ...at(kx, ky, kr - 8, 90 - 360 * t), 'la gr');
      if (t >= 1) for (let k = 0; k < 3; k++) s += K.arc(kx, ky, kr + 6 + k * 5, 30 + k * 6, 150 - k * 6, 'lf');
      return s;
    },
  });

  // 2 · Dos conos y un vaso: se vacían los dos conos; el vaso debe quedar justo lleno.
  const CV = { yb: 210, u: 8, rx: 22 };
  tacto('conos-vaso', {
    guia: [['drag', 'Sube el borde del vaso hasta la altura que te parezca.', DRAG]],
    pie: 'Dale al vaso su altura.', alto: () => 236,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.a + p.b, paso: 1, cara: XG.asa.v, en: v => [250, CV.yb - v.h * CV.u], de: (x, y) => (CV.yb - y) / CV.u }],
    ok: (v, p) => 3 * v.h === p.a + p.b,
    sol: p => ({ h: (p.a + p.b) / 3 }),
    texto: p => `un vaso de ${(p.a + p.b) / 3} de alto`,
    vivo: v => `vaso de $${N(v.h)}$ de alto`,
    dib(v, K, p, f) {
      const { yb, u, rx } = CV, cono = (cx, H, frac) => {
        const top = yb - H * u, q = Math.cbrt(cl(frac));   // el agua que queda: un cono pequeño en la punta
        let s = K.p([[cx - rx, top], [cx + rx, top], [cx, yb]], 'fc');
        if (q > 0.01) s += K.p([[cx - rx * q, yb - H * u * q], [cx + rx * q, yb - H * u * q], [cx, yb]], 'ag2');
        return s + elipL(cx, top, rx, 6, '') + K.l(cx - 8, yb + 6, cx + 8, yb + 6, 'gr') + K.t(cx, top - 10, N(H), 's tg');
      };
      const vaciar = cl(f * 1.3), sube = (p.a + p.b) / 3 * vaciar, nivel = Math.min(sube, v.h), sobra = sube - v.h;
      let s = K.l(16, yb + 10, 324, yb + 10, 'lm');
      s += cono(52, p.a, 1 - vaciar) + cono(122, p.b, 1 - vaciar);
      s += cil(K, 250, yb, rx, v.h * u, 'fc', nivel * u, 6);
      if (sobra > 0.01 && f > 0.3) s += K.l(250 + rx, yb - v.h * u, 250 + rx + 6, yb + 8, 'la d') + elip(250, yb + 12, rx + 4 + sobra * 3, 3, 'ag');
      s += K.t(250 + rx + 8, yb - v.h * u / 2 + 4, N(v.h), 's ta', 'start') + K.t(87, yb + 26, 'conos de igual base', 's tm') + K.t(250, yb + 26, 'vaso', 's tm');
      return s;
    },
    aviso: (v, p) => `Cada cono llena la tercera parte de un vaso de su misma base y su misma altura. Tu vaso mide ${N(v.h)}: mira si los dos conos lo llenan, lo dejan corto o lo rebosan.`,
    bien: (v, p) => `${p.a} ÷ 3 = ${p.a / 3} y ${p.b} ÷ 3 = ${p.b / 3}: el agua sube ${v.h} y el vaso de ${v.h} queda justo lleno.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{3} + \\tfrac{${p.b}}{3} = ${N((p.a + p.b) / 3)}$`,
  });

  // 3 · La piedra en la pecera: se ajusta la piedra cúbica; al comprobar baja y el agua sube (o no) hasta la marca.
  const PZ = { x0: 26, yb: 230, u: 6, kx: 266, ky: 44 };
  tacto('piedra-pecera', {
    guia: [['drag', 'Arrastra la esquina de la piedra: cambia su tamaño.', DRAG]],
    pie: 'Ajusta el tamaño de la piedra.', alto: () => 244, vive: true, ms: 1800,
    ini: () => ({ a: 4 }),
    asas: () => [{ k: 'a', min: 2, max: 14, paso: 1, cara: XG.asa.xy, en: v => [PZ.kx + v.a * PZ.u / 2, PZ.ky + v.a * PZ.u], de: (x, y) => ((x - PZ.kx) / (PZ.u / 2) + (y - PZ.ky) / PZ.u) / 2 }],
    ok: (v, p) => v.a * v.a * v.a === p.A * p.B * p.sube,
    sol: p => ({ a: Math.round(Math.cbrt(p.A * p.B * p.sube)) }),
    texto: p => `una piedra de ${Math.round(Math.cbrt(p.A * p.B * p.sube))} cm de arista`,
    vivo: v => `piedra de $${N(v.a)}$ cm de arista`,
    dib(v, K, p, f, mem) {
      const { x0, yb, u, kx, ky } = PZ, W = p.A * u, Ht = 30 * u, r = mem.reloj || 0, lado = v.a * u;
      const baja = cl(f * 2), hunde = cl(f * 2 - 1), sube = v.a * v.a * v.a / (p.A * p.B) * hunde, nivel = Math.min(p.agua + sube, 30), ys = yb - nivel * u;
      const pxC = kx + (x0 + W / 2 - kx) * baja, pyTop = ky + ((yb - lado) - ky) * hunde;
      let s = K.r(x0, ys, W, yb - ys, 'ag', 0) + ola(K, x0, x0 + W, ys, 1.6, r * 2.4, 'la', 10);
      const fx = x0 + 16 + ((r * 18) % (W - 34));
      s += elip(fx, yb - 30, 7, 4, 'fG sn') + K.p([[fx - 7, yb - 30], [fx - 13, yb - 35], [fx - 13, yb - 25]], 'fG sn');
      s += K.pl([[x0, yb - Ht], [x0, yb], [x0 + W, yb], [x0 + W, yb - Ht]], 'gr');
      const ym = yb - (p.agua + p.sube) * u;
      s += K.l(x0 + W - 14, ym, x0 + W + 8, ym, 'lf gr') + K.t(x0 + W + 10, ym + 4, 'marca', 's tf', 'start');
      s += K.t(x0 + W / 2, yb + 14, `fondo ${p.A} por ${p.B} cm`, 's tm');
      // La grúa y la piedra.
      s += K.l(190, 18, 330, 18, 'lm gr') + K.l(pxC, 18, pxC, pyTop, 'lm');
      s += K.r(pxC - lado / 2, pyTop, lado, lado, 'fz', 3);
      s += K.f(f > 0.95 ? 1 : 0, K.t(x0 + W / 2, ys - 8, `sube ${N(sube)} cm`, 's ta'));
      return s;
    },
    aviso: (v, p) => `Una piedra de ${v.a} cm ocupa ${mil(v.a ** 3)} cm³: en un fondo de ${p.A * p.B} cm² el agua sube ${N(v.a ** 3 / (p.A * p.B))} cm.`,
    bien: (v, p) => `La franja que sube mide ${p.A} · ${p.B} · ${p.sube} = ${mil(p.A * p.B * p.sube)} cm³. Un cubo de ${v.a} · ${v.a} · ${v.a} la ocupa justo.`,
    lee: v => `$${N(v.a)}^3 = ${mil(v.a ** 3).replace(' ', '\\,')}$ cm³`,
  });

  // 4 · Forrar la caja: guardar lo pedido y gastar el papel pedido, a la vez.
  const FC = { o: [140, 222], u: 12 };
  const iso = (x, y, z) => XPK.iso(FC.o, FC.u, x, y, z);
  const solFC = p => { for (let a = 1; a <= 6; a++) for (let h = 1; h <= 12; h++) if (a * a * h === p.V && 2 * a * a + 4 * a * h === p.S) return { a, h }; return { a: 1, h: 1 }; };
  tacto('forra-caja', {
    guia: [['drag', 'Arrastra la esquina de la base y la tapa de la caja.', DRAG]],
    pie: 'Arrastra el borde de la base (derecha) y la tapa (arriba).', alto: () => 240,
    ini: () => ({ a: 2, h: 2 }),
    asas: () => [
      { k: 'a', min: 1, max: 6, paso: 1, cara: XG.asa.h, teclaH: true, en: v => iso(v.a, 0, 0), de: x => (x - FC.o[0]) / (FC.u * 0.866) },
      { k: 'h', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => iso(0, v.a, v.h), de: (x, y, v) => (FC.o[1] - v.a * FC.u * 0.4 - y) / FC.u }],
    ok: (v, p) => v.a * v.a * v.h === p.V && 2 * v.a * v.a + 4 * v.a * v.h === p.S,
    sol: solFC,
    texto: p => { const s = solFC(p); return `base de ${s.a} por ${s.a} y alto ${s.h}`; },
    vivo: v => `base $${N(v.a)}$ por $${N(v.a)}$ y alto $${N(v.h)}$`,
    dib(v, K, p, f) {
      let s = K.l(20, FC.o[1] + 6, 320, FC.o[1] + 6, 'lm') + K.caja(FC.o, FC.u, v.a, v.a, v.h, 'fa', f > 0.5);
      s += K.r(232, 18, 96, 42, 'fc', 6) + K.t(280, 35, `guardar ${p.V}`, 's ta') + K.t(280, 53, `papel ${p.S}`, 's tg');
      s += K.f(f, K.r(232, 70, 96, 42, 'fc', 6) + K.t(280, 87, `cabe ${N(v.a * v.a * v.h)}`, 's ta') + K.t(280, 105, `piel ${N(2 * v.a * v.a + 4 * v.a * v.h)}`, 's tg'));
      return s;
    },
    aviso: v => `Esa caja guarda ${N(v.a * v.a * v.h)} cubitos y su piel mide ${N(2 * v.a * v.a + 4 * v.a * v.h)}: dos tapas de ${N(v.a * v.a)} y cuatro costados de ${N(v.a * v.h)}.`,
    bien: (v, p) => `Base ${v.a} por ${v.a} y alto ${v.h}: ${v.a * v.a} · ${v.h} = ${p.V} por dentro; tapas 2 · ${v.a * v.a} y costados 4 · ${v.a * v.h}: ${p.S} de papel.`,
    lee: v => `$${v.a}^2 \\cdot ${v.h} = ${v.a * v.a * v.h}$ y $2 \\cdot ${v.a * v.a} + 4 \\cdot ${v.a * v.h} = ${2 * v.a * v.a + 4 * v.a * v.h}$`,
  });

  // 5 · La caja de las esquinas (ensayo): se cortan cuadrados en las esquinas y se doblan; ¿qué corte guarda más?
  const CE = { x0: 24, y0: 42, u: 13 };
  const volCaja = (c, p) => (p.L - 2 * c) * (p.W - 2 * c) * c;
  const mejorCorte = p => { let b = 0.5; for (let c = 0.5; c < p.W / 2; c += 0.5) if (volCaja(c, p) > volCaja(b, p)) b = c; return b; };
  ensayo('caja-esquinas', {
    guia: [['drag', 'Arrastra el corte de la esquina y toca ▶: la caja se dobla y se llena.', DRAG]],
    pie: 'Elige el corte de las esquinas y arma la caja.', alto: () => 240, ms: 2200, intentos: 4,
    lanza: () => [312, 222],
    ini: () => ({ c: 0.5 }),
    asas: p => [{ k: 'c', min: 0.5, max: p.W / 2 - 0.5, paso: 0.5, cara: XG.asa.xy, en: v => [CE.x0 + v.c * CE.u, CE.y0 + v.c * CE.u], de: (x, y) => ((x - CE.x0) + (y - CE.y0)) / (2 * CE.u) }],
    logra: (v, p) => v.c === mejorCorte(p),
    resultado: (v, p) => `Con cortes de ${N(v.c)} cm, la caja guarda ${N(volCaja(v.c, p))} cm³.`,
    sol: p => ({ c: mejorCorte(p) }),
    texto: p => `cortes de ${mejorCorte(p)} cm`,
    aviso: () => 'Cortar poco deja la caja bajita; cortar mucho, la deja angosta. Compara las corridas: la que más guarda queda en medio.',
    bien: (v, p) => `Con cortes de ${v.c}: ${p.L - 2 * v.c} · ${p.W - 2 * v.c} · ${v.c} = ${volCaja(v.c, p)} cm³, más que con ${v.c - 0.5} (${N(volCaja(v.c - 0.5, p))}) o con ${v.c + 0.5} (${N(volCaja(v.c + 0.5, p))}).`,
    lee: (v, p) => `$${N(p.L - 2 * v.c)} \\cdot ${N(p.W - 2 * v.c)} \\cdot ${N(v.c)} = ${N(volCaja(v.c, p))}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u } = CE, W = p.L * u, H = p.W * u, c = v.c * u;
      let s = K.r(x0, y0, W, H, 'fg', 2);
      [[x0, y0], [x0 + W - c, y0], [x0, y0 + H - c], [x0 + W - c, y0 + H - c]].forEach(([a, b]) => { s += K.r(a, b, c, c, 'fop', 0) + K.r(a, b, c, c, 'fn d', 0); });
      s += K.l(x0 + c, y0 + c, x0 + W - c, y0 + c, 'lm d') + K.l(x0 + c, y0 + H - c, x0 + W - c, y0 + H - c, 'lm d') + K.l(x0 + c, y0 + c, x0 + c, y0 + H - c, 'lm d') + K.l(x0 + W - c, y0 + c, x0 + W - c, y0 + H - c, 'lm d');
      s += K.t(x0 + W / 2, y0 - 8, `${p.L} cm`, 's tm') + K.t(x0 + W + 6, y0 + H / 2 + 4, `${p.W}`, 's tm', 'start');
      mem.rastros.forEach((q, j) => { s += K.r(x0, y0, q.v.c * u, q.v.c * u, 'fn d rastro', 0) + K.t(x0 + W + 24, y0 + 6 + j * 15, `${N(q.v.c)} → ${N(volCaja(q.v.c, p))} cm³`, 's tm rastro', 'start'); });
      if (t > 0) {
        const z = v.c * cl(t / 0.55), o = [250, 206], a = p.L - 2 * v.c, b = p.W - 2 * v.c, q = 5;
        s += K.caja(o, q, a, b, z, 'fc', false);
        if (t > 0.55) s += K.caja(o, q, a, b, z * cl((t - 0.55) / 0.45), 'ag2', false);
        if (t >= 1) s += K.t(250, 228, `${N(volCaja(v.c, p))} cm³`, 's ta');
      }
      return s;
    },
  });

  // 6 · El tanque de la casa: el agua tiene que alcanzar para los días pedidos.
  const TD = { x0: 40, x1: 160, yb: 150, u: 60 };
  tacto('tanque-dias', {
    guia: [['drag', 'Sube o baja el nivel del agua del tanque.', DRAG]],
    pie: 'Arrastra el nivel del agua.', alto: () => 236, vive: true,
    ini: () => ({ h: 0.2 }),
    asas: () => [{ k: 'h', min: 0.1, max: 2, paso: 0.1, cara: XG.asa.v, en: v => [(TD.x0 + TD.x1) / 2, TD.yb - v.h * TD.u], de: (x, y) => (TD.yb - y) / TD.u }],
    ok: (v, p) => Math.abs(v.h * p.a * p.b * 1000 - p.diario * p.dias) < 1e-6,
    sol: p => ({ h: Math.round(p.diario * p.dias / (p.a * p.b * 1000) * 1000) / 1000 }),
    texto: p => `${N(p.diario * p.dias / (p.a * p.b * 1000))} m de agua`,
    vivo: v => `agua hasta $${N(v.h)}$ m`,
    dib(v, K, p, f, mem) {
      const { x0, x1, yb, u } = TD, r = mem.reloj || 0, ys = yb - v.h * u, dias = v.h * p.a * p.b * 1000 / p.diario;
      let s = K.l(x0 + 10, yb, x0 - 4, 226, 'lm gr') + K.l(x1 - 10, yb, x1 + 4, 226, 'lm gr') + K.l(x0 + 4, 190, x1 - 4, 190, 'lm');
      s += K.r(x0, yb - 2 * u, x1 - x0, 2 * u, 'fc', 3) + K.r(x0, ys, x1 - x0, yb - ys, 'ag', 0) + ola(K, x0, x1, ys, 1.4, r * 2.2, 'la', 10);
      s += K.pl([[x0, yb - 2 * u], [x0, yb], [x1, yb], [x1, yb - 2 * u]], 'gr');
      s += K.r((x0 + x1) / 2 - 54, yb + 5, 108, 16, 'fc', 4) + K.t((x0 + x1) / 2, yb + 16, `fondo ${N(p.a)} m por ${N(p.b)} m`, 's tm');
      // La casa y su llave que gotea.
      s += K.pl([[x1, yb - 20], [236, yb - 20], [236, 150]], 'lm') + K.p([[200, 150], [262, 120], [324, 150]], 'fz') + K.r(206, 150, 112, 76, 'fc', 2) + K.r(270, 188, 22, 38, 'fz', 2);
      s += K.r(228, 162, 14, 6, 'fz', 2) + K.c(235, 172 + ((r * 30) % 16), 2.2, 'fA sn');
      s += K.t(262, 110, `${p.diario} L al día`, 's tm');
      // El calendario: al comprobar se pintan los días que alcanza.
      for (let k = 0; k < 8; k++) {
        const x = 182 + k * 18;
        s += K.r(x, 24, 16, 18, 'fc', 3) + K.t(x + 8, 37, k + 1, 's tm');
        if (f > 0) { const q = cl(dias * cl(f) - k); if (q > 0) s += K.r(x, 24 + 18 * (1 - q), 16, 18 * q, 'ag2', 2); }
      }
      s += K.t(182, 58, `meta: ${p.dias} días`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con el agua a ${N(v.h)} m hay ${N(v.h * p.a * p.b)} m³, o sea ${mil(v.h * p.a * p.b * 1000)} litros: alcanzan para ${N(v.h * p.a * p.b * 1000 / p.diario)} días.`,
    bien: (v, p) => `${p.dias} · ${p.diario} = ${mil(p.dias * p.diario)} L = ${N(p.dias * p.diario / 1000)} m³; en un fondo de ${N(p.a)} · ${N(p.b)} = ${N(p.a * p.b)} m² el agua sube ${N(v.h)} m.`,
    lee: (v, p) => `$${N(v.h)} \\cdot ${N(p.a * p.b)} = ${N(v.h * p.a * p.b)}$ m³`,
  });

  // 7 · ¿Hasta dónde llega? (suelta): se pone la marca y, al soltar, se vierte el agua (o la arena).
  const NV = { x0: 128, x1: 228, yb: 214, u: 11 };
  const nivelDe = t => (t.k === 'caja' ? t.vol / t.base : t.k === 'cil' ? t.vol / (t.r * t.r) : t.H / 3);
  XG.suelta('nivel-predice', {
    guia: [['drag', 'Pon la marca donde crees que llega y suelta: se vierte.', DRAG]],
    pie: 'Pon la marca y suelta.', alto: 236, ms: 1800,
    asa: () => ({ min: 0, max: 15, paso: 1, ini: 0, cara: XG.asa.v, en: x => [NV.x1 + 16, NV.yb - x * NV.u], de: (px, py) => (NV.yb - py) / NV.u }),
    meta: t => nivelDe(t),
    dib(t, x, K, p, f) {
      const { x0, x1, yb, u } = NV, lvl = nivelDe(t) * cl(f), top = yb - 15 * u;
      let s = K.l(16, yb + 6, 324, yb + 6, 'lm');
      if (t.k === 'cil') s += cil(K, (x0 + x1) / 2, yb, (x1 - x0) / 2, 15 * u, 'fc', lvl * u, 7);
      else s += K.r(x0, top, x1 - x0, 15 * u, 'fc', 0) + (lvl > 0 ? K.r(x0, yb - lvl * u, x1 - x0, lvl * u, t.k === 'pir' ? 'fg' : 'ag2', 0) : '') + K.pl([[x0, top], [x0, yb], [x1, yb], [x1, top]], 'gr');
      for (let k = 0; k <= 15; k++) s += K.l(x1 + 2, yb - k * u, x1 + (k % 5 ? 6 : 9), yb - k * u, 'lm');
      s += K.l(x0, yb - x * u, x1, yb - x * u, 'lf d');
      if (t.k === 'pir') {
        const q = 1 - cl(f * 1.2), H = t.H * u, cx = 64, w = 46;
        s += K.p([[cx - w, yb], [cx + w, yb], [cx, yb - H]], 'fc');
        if (q > 0.01) { const k = Math.cbrt(q); s += K.p([[cx - w * k, yb - H * (1 - k)], [cx + w * k, yb - H * (1 - k)], [cx, yb - H]], 'fg'); }
        s += K.t(cx, yb - H - 8, `altura ${t.H}`, 's tg') + K.t(cx, yb + 20, 'misma base', 's tm');
      } else s += K.t((x0 + x1) / 2, yb + 22, t.k === 'cil' ? `radio ${t.r}` : `fondo ${t.base} dm²`, 's tm');
      return s;
    },
    falla: (t, x) => { const m = nivelDe(t), e = (t.e || {})[x]; return `${x > m ? 'No llegó hasta tu marca.' : 'Pasó tu marca.'}${e ? ` ${e}` : ''}`; },
    cuenta: t => t.c,
  });

  return { N, mil, piS, piT, cil, ola, at };
})();
