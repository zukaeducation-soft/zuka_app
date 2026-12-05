// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/ma-medida.js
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
;
//#archivo js/games/ma-espacio.js
// Preicfes · Matemáticas · mundo icf-ma-espacio: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
//   Lección 1 · estudio de espejos: el espejo que se coloca, el clavo del giro, el caleidoscopio, el proyector, el orden de dos
//     movimientos, el vitral que se amplía y la veleta.
//   Lección 2 · taller de cajas: el molde que se dobla en vivo, las sombras de una torre, la mesa que gira, la carpa que cierra,
//     la etiqueta que se enrolla, el molde que se repara y el dado que rueda. Trae su propio motor 3D mínimo (V3) y el plegado de
//     moldes de cubo (MOLDE), que el armazón no tenía.
//   Lección 3 · radar y coordenadas: el barco del radar, la estaca del cuadrado, el contraejemplo del radio, el dron atado al
//     rincón, la antena entre dos pueblos, el regreso en la niebla y el faro.
const MAESP = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en pantalla
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const ease = t => 1 - (1 - t) * (1 - t);
  const suave = t => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mismo = (A, B) => A.length === B.length && A.every(p => B.some(q => casi(p[0], q[0]) && casi(p[1], q[1])));
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const gira = ([x, y], [cx, cy], g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy; return [r6(cx + dx * c - dy * s), r6(cy + dx * s + dy * c)]; };
  const ang = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360;   // en pantalla, contra el reloj
  const vuelta = g => (g > 352.5 ? 0 : g);
  // Plano cartesiano en pantalla.
  const plano = G => ({ ...G, X: x => G.ox + x * G.u, Y: y => G.oy - y * G.u, gx: sx => (sx - G.ox) / G.u, gy: sy => (G.oy - sy) / G.u });
  const red = (K, G, num = true) => {
    let s = K.r(G.X(G.x0) - 6, G.Y(G.y1) - 6, (G.x1 - G.x0) * G.u + 12, (G.y1 - G.y0) * G.u + 12, 'fc', 8);
    for (let i = G.x0; i <= G.x1; i++) s += K.l(G.X(i), G.Y(G.y0), G.X(i), G.Y(G.y1), i === 0 ? 'lm' : 'lr');
    for (let j = G.y0; j <= G.y1; j++) s += K.l(G.X(G.x0), G.Y(j), G.X(G.x1), G.Y(j), j === 0 ? 'lm' : 'lr');
    if (num) {
      if (G.y0 <= 0 && G.y1 >= 0) for (let i = G.x0; i <= G.x1; i++) if (i && i % 2 === 0) s += K.t(G.X(i), G.Y(0) + 13, N(i), 's tm');
      if (G.x0 <= 0 && G.x1 >= 0) for (let j = G.y0; j <= G.y1; j++) if (j && j % 2 === 0) s += K.t(G.X(0) - 4, G.Y(j) + 4, N(j), 's tm', 'end');
    }
    return s;
  };
  const pts = (G, P) => P.map(([x, y]) => [G.X(x), G.Y(y)]);
  const lado = (dx, dy) => [dx > 0 ? `${N(dx)} a la derecha` : dx < 0 ? `${N(-dx)} a la izquierda` : '', dy > 0 ? `${N(dy)} hacia arriba` : dy < 0 ? `${N(-dy)} hacia abajo` : ''].filter(Boolean).join(' y ');
  const G1 = plano({ x0: -6, x1: 6, y0: -4, y1: 4, u: 24, ox: 170, oy: 120 });
  const enRed = v => [G1.X(v.x), G1.Y(v.y)];
  const deRed = (x, y) => [G1.gx(x), G1.gy(y)];

  // ───────────────────────────── Lección 1 · estudio de espejos ─────────────────────────────

  // 1 · El espejo que se coloca: se corre y se gira un espejo; al comprobar, la figura se dobla sobre él y cae (o no) en la silueta.
  // El error típico, reflejar en el eje equivocado o en una recta que no pasa por la mitad, se ve al doblarse.
  const NORM = { 0: [0, 1], 45: [-1, 1], 90: [1, 0], 135: [1, 1] };
  const A4 = a => [0, 45, 90, 135].reduce((b, c) => (Math.abs(c - a) < Math.abs(b - a) ? c : b), 0);
  const refleja = (P, a, d) => { const [nx, ny] = NORM[A4(a)], k = (nx * P[0] + ny * P[1] - d) / (nx * nx + ny * ny); return [r6(P[0] - 2 * k * nx), r6(P[1] - 2 * k * ny)]; };
  const pie = (a, d) => { const [nx, ny] = NORM[A4(a)], q = nx * nx + ny * ny; return [d * nx / q, d * ny / q]; };
  const recta = (a, d, tex) => {
    const A = A4(a), m = tex ? '-' : '−', s = Math.abs(d) < 1e-9 ? '' : d > 0 ? ` + ${T(d)}` : ` ${m} ${T(-d)}`, v = tex ? T(d) : N(d);
    return A === 0 ? `y = ${v}` : A === 90 ? `x = ${v}` : A === 45 ? `y = x${s}` : `y = ${m}x${s}`;
  };
  const recorta = (F, t, G) => {
    let lo = -1e9, hi = 1e9;
    [[F[0], t[0], G.x0, G.x1], [F[1], t[1], G.y0, G.y1]].forEach(([f, d, a, b]) => {
      if (Math.abs(d) < 1e-9) { if (f < a - 1e-9 || f > b + 1e-9) { lo = 1; hi = 0; } } else { const s1 = (a - f) / d, s2 = (b - f) / d; lo = Math.max(lo, Math.min(s1, s2)); hi = Math.min(hi, Math.max(s1, s2)); }
    });
    return lo > hi ? null : [[F[0] + lo * t[0], F[1] + lo * t[1]], [F[0] + hi * t[0], F[1] + hi * t[1]]];
  };
  const espejo = (K, a, d) => {
    const [nx, ny] = NORM[A4(a)], seg = recorta(pie(a, d), [-ny, nx], G1);
    if (!seg) return '';
    const [[x1, y1], [x2, y2]] = pts(G1, seg), L = Math.hypot(x2 - x1, y2 - y1) || 1, ox = -(y2 - y1) / L * 3, oy = (x2 - x1) / L * 3;
    return `<line class="xl lr" x1="${K.n(x1 + ox)}" y1="${K.n(y1 + oy)}" x2="${K.n(x2 + ox)}" y2="${K.n(y2 + oy)}" style="stroke-width:5"/>` + K.l(x1, y1, x2, y2, 'la gr');
  };
  const silEsp = p => p.fig.map(P => refleja(P, p.a, p.d));
  XG.tacto('espejo-silueta', {
    guia: [['drag', 'Corre el espejo y gíralo con su otra asa; al comprobar, la figura se dobla sobre él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca el espejo: una asa lo corre y la otra lo gira.', alto: () => 236,
    ini: p => ({ a: p.ini[0], d: p.ini[1] }),
    asas: () => [
      { k: 'd', min: -4, max: 4, paso: 0.5, cara: XG.asa.xy, en: v => { const F = pie(v.a, v.d); return [G1.X(F[0]), G1.Y(F[1])]; }, de: (x, y, v) => { const [nx, ny] = NORM[A4(v.a)]; return nx * G1.gx(x) + ny * G1.gy(y); } },
      { k: 'a', min: 0, max: 135, paso: 45, cara: XG.asa.punto, en: v => { const F = pie(v.a, v.d); return XPK.at(G1.X(F[0]), G1.Y(F[1]), 72, A4(v.a)); }, de: (x, y, v) => { const F = pie(v.a, v.d), g = ang(x, y, G1.X(F[0]), G1.Y(F[1])) % 180; return g > 157.5 ? 0 : g; } },
    ],
    ok: (v, p) => mismo(p.fig.map(P => refleja(P, v.a, v.d)), silEsp(p)),
    sol: p => ({ a: p.a, d: p.d }), texto: p => `el espejo sobre la recta ${recta(p.a, p.d)}`,
    vivo: v => `$\\text{espejo: } ${recta(v.a, v.d, true)}$`,
    dib(v, K, p, f) {
      const sil = silEsp(p), img = p.fig.map(P => refleja(P, v.a, v.d));
      let s = red(K, G1) + K.p(pts(G1, sil), 'fn d') + K.p(pts(G1, p.fig), 'fa') + espejo(K, v.a, v.d);
      if (f > 0) {
        const e = suave(f), mid = p.fig.map((P, i) => [P[0] + (img[i][0] - P[0]) * e, P[1] + (img[i][1] - P[1]) * e]);
        s += K.f(Math.min(1, f * 2), p.fig.map((P, i) => K.l(G1.X(P[0]), G1.Y(P[1]), G1.X(img[i][0]), G1.Y(img[i][1]), 'lm d')).join(''));
        s += K.p(pts(G1, mid), f >= 1 ? (mismo(img, sil) ? 'fo' : 'ff') : 'fg');
      }
      return s;
    },
    aviso: (v, p) => (A4(v.a) === A4(p.a)
      ? 'La dirección del espejo va bien, pero no pasa por la mitad entre cada punto y su silueta: cada uno debe quedar igual de lejos del espejo.'
      : 'Al doblarse, la figura cayó volteada hacia otro lado: la línea que une cada punto con su silueta debe cruzar el espejo en ángulo recto.'),
    bien: () => 'Cada vértice y su copia quedan igual de lejos del espejo, y la línea que los une lo cruza en ángulo recto.',
    lee: v => `$${recta(v.a, v.d, true)}$`,
  });

  // 2 · El clavo del giro (ensayo): se clava el centro y la figura gira un cuarto de vuelta; cada intento deja su huella.
  const silGiro = p => p.fig.map(P => gira(P, p.c, p.g));
  const caeGiro = (v, p) => mismo(p.fig.map(P => gira(P, [v.x, v.y], p.g)), silGiro(p));
  XG.ensayo('centro-giro', {
    guia: [['drag', 'Arrastra el clavo y toca ▶: la figura gira alrededor de él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava el centro del giro y lánzalo.', alto: () => 236, ms: 1900,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: caeGiro,
    resultado: (v, p) => (caeGiro(v, p) ? 'Giró un cuarto de vuelta y cayó justo sobre la silueta.' : `Giró alrededor de (${N(v.x)}, ${N(v.y)}), pero cayó corrida de la silueta.`),
    sol: p => ({ x: p.c[0], y: p.c[1] }), texto: p => `el clavo en (${N(p.c[0])}, ${N(p.c[1])})`,
    aviso: () => 'El centro queda a la misma distancia de cada vértice y de su copia, y los ve formar un ángulo recto: gira a mano un vértice un cuarto de vuelta.',
    bien: () => 'Desde el clavo, cada vértice y su copia quedan a la misma distancia y forman un ángulo recto.',
    lee: v => `$\\text{centro} = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const C = [v.x, v.y], e = suave(t);
      let s = red(K, G1) + K.p(pts(G1, silGiro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, p.fig.map(P => gira(P, [r.v.x, r.v.y], p.g))), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fk rastro'); });
      if (t > 0) p.fig.forEach(P => { const d = Math.hypot(P[0] - C[0], P[1] - C[1]); if (d > 0.01) { const a0 = Math.atan2(P[1] - C[1], P[0] - C[0]) * 180 / Math.PI; s += K.arc(G1.X(C[0]), G1.Y(C[1]), d * G1.u, a0, a0 + p.g * e, 'lm d'); } });
      const ahora = p.fig.map(P => gira(P, C, p.g * e));
      s += K.p(pts(G1, ahora), t >= 1 ? (caeGiro(v, p) ? 'fo' : 'ff') : 'fa');
      return s + K.c(G1.X(C[0]), G1.Y(C[1]), 5, 'fk') + K.c(G1.X(C[0]), G1.Y(C[1]), 2, 'fc');
    },
  });

  // 3 · El caleidoscopio: dos espejos con bisagra. La figura se refleja en el fijo y luego en el que se gira; se busca la abertura
  // con que el doble reflejo la deja girada lo pedido (dos reflejos = un giro del doble del ángulo entre los espejos).
  const KO = { x: 170, y: 136, R: 112 };
  const KM = [[40, 12], [80, 12], [80, 22], [56, 22], [56, 36], [40, 36]];
  const enK = ([x, y]) => [KO.x + x, KO.y - y];
  const refK = ([x, y], th) => { const c = Math.cos(2 * th * Math.PI / 180), s = Math.sin(2 * th * Math.PI / 180); return [x * c + y * s, x * s - y * c]; };
  XG.tacto('caleidoscopio', {
    guia: [['turn', 'Gira el segundo espejo; al comprobar, la figura se refleja en los dos.', {}]],
    pie: 'Gira el espejo móvil del caleidoscopio.', alto: () => 270,
    ini: p => ({ t: p.ini }),
    asas: () => [{ k: 't', min: 15, max: 165, paso: 15, cara: XG.asa.xy, en: v => XPK.at(KO.x, KO.y, 98, v.t), de: (x, y) => { const g = ang(x, y, KO.x, KO.y); return g > 270 ? 0 : g > 180 ? 180 : g; } }],
    ok: (v, p) => (2 * v.t) % 360 === p.g % 360,
    sol: p => ({ t: p.g / 2 }), texto: p => `los espejos abiertos ${N(p.g / 2)}°`,
    vivo: v => `$\\text{abertura: } ${T(v.t)}^\\circ$`,
    dib(v, K, p, f) {
      const th = v.t, sil = KM.map(P => gira(P, [0, 0], p.g));
      let s = K.c(KO.x, KO.y, KO.R, 'fc') + K.arc(KO.x, KO.y, KO.R - 6, 0, 359.95, 'lr') + K.sec(KO.x, KO.y, 66, 0, th, 'fa');
      s += K.p(sil.map(enK), 'fn d') + K.p(KM.map(enK), 'fa');
      const m1 = XPK.at(KO.x, KO.y, KO.R, 0), m2 = XPK.at(KO.x, KO.y, KO.R, th);
      s += K.l(KO.x, KO.y, m1[0], m1[1], 'la gr') + K.l(KO.x, KO.y, m2[0], m2[1], 'la gr') + K.c(KO.x, KO.y, 5, 'fk');
      if (f > 0) {
        const r1 = KM.map(P => [P[0], -P[1]]), r2 = r1.map(P => refK(P, th)), bien = (2 * th) % 360 === p.g % 360;
        s += K.f(Math.min(1, f * 2.2), K.p(r1.map(enK), 'fg'));
        s += K.f(Math.max(0, f * 2.2 - 1.1), K.p(r2.map(enK), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg'));
        if (f >= 1) s += K.t(KO.x, KO.y + KO.R + 18, `giró ${N((2 * th) % 360)}°`, bien ? 'to' : 'tf');
      }
      return s;
    },
    aviso: v => `Con los espejos abiertos ${N(v.t)}°, la figura quedó girada ${N((2 * v.t) % 360)}°: dos reflejos seguidos giran el doble del ángulo entre los espejos.`,
    bien: v => `Abiertos ${N(v.t)}°: un espejo la voltea, el otro la vuelve a voltear, y entre los dos la giran ${N(2 * v.t)}°.`,
  });

  // 4 · El proyector (ensayo): se pone la lámpara y el factor; al lanzar, la luz amplía la figura desde la lámpara.
  const RAIL = { x: 70, w: 180, y: 246 };
  const silPro = p => p.fig.map(([x, y]) => [p.o[0] + p.k * (x - p.o[0]), p.o[1] + p.k * (y - p.o[1])]);
  const imgPro = (v, p, m) => p.fig.map(([x, y]) => [v.x + m * (x - v.x), v.y + m * (y - v.y)]);
  XG.ensayo('proyector-homotecia', {
    guia: [['drag', 'Pon la lámpara, elige el factor en la regla y toca ▶: la luz amplía la figura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca la lámpara y el factor del proyector.', alto: () => 272, ms: 1800,
    ini: p => ({ x: p.ini[0], y: p.ini[1], k: 1 }),
    asas: () => [
      { k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed },
      { k: 'k', min: 1, max: 4, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [RAIL.x + (v.k - 1) / 3 * RAIL.w, RAIL.y], de: x => 1 + (x - RAIL.x) / RAIL.w * 3 },
    ],
    logra: (v, p) => mismo(imgPro(v, p, v.k), silPro(p)),
    resultado: (v, p) => {
      if (mismo(imgPro(v, p, v.k), silPro(p))) return 'La imagen cayó justo sobre la pantalla.';
      const k = v.k === p.k, o = v.x === p.o[0] && v.y === p.o[1];
      return k ? 'El tamaño quedó bien, pero la imagen cayó corrida.' : o ? 'Salió del lugar correcto, pero con otro tamaño.' : 'Ni el tamaño ni el lugar coinciden con la pantalla.';
    },
    sol: p => ({ x: p.o[0], y: p.o[1], k: p.k }), texto: p => `la lámpara en (${N(p.o[0])}, ${N(p.o[1])}) y factor ${N(p.k)}`,
    aviso: () => 'Las rectas que unen cada vértice con su copia pasan todas por la lámpara, y la copia queda tantas veces más lejos como dice el factor.',
    bien: (v, p) => `Las rectas de cada vértice a su copia se cruzan en la lámpara, y cada copia queda ${N(p.k)} veces más lejos que el original.`,
    lee: v => `$\\text{lámpara } (${T(v.x)}, ${T(v.y)}),\\ k = ${T(v.k)}$`,
    dib(v, K, p, t, mem) {
      const e = suave(t), m = 1 + (v.k - 1) * e, img = imgPro(v, p, m), L = [G1.X(v.x), G1.Y(v.y)];
      let s = red(K, G1) + K.p(pts(G1, silPro(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, imgPro(r.v, p, r.v.k)), 'fa rastro') + K.c(G1.X(r.v.x), G1.Y(r.v.y), 4, 'fG rastro'); });
      if (t > 0) s += K.f(Math.min(1, t * 3), img.map(Q => K.l(L[0], L[1], G1.X(Q[0]), G1.Y(Q[1]), 'lg d')).join(''));
      s += K.p(pts(G1, p.fig), 'fa');
      if (t > 0) s += K.p(pts(G1, img), t >= 1 ? (mismo(imgPro(v, p, v.k), silPro(p)) ? 'fo' : 'ff') : 'fg');
      s += K.c(L[0], L[1], 11, 'fn') + K.c(L[0], L[1], 7, 'fG');
      // La regla del factor.
      s += K.t(14, RAIL.y + 4, 'factor', 's tm', 'start') + K.l(RAIL.x, RAIL.y, RAIL.x + RAIL.w, RAIL.y, 'lm gr');
      for (let q = 1; q <= 4; q++) s += K.l(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y - 5, RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 5, 'lm') + K.t(RAIL.x + (q - 1) / 3 * RAIL.w, RAIL.y + 20, `×${q}`, 's tm');
      return s;
    },
  });

  // 5 · Dos movimientos en orden (ensayo): la figura se refleja en el eje y y luego se corre con la flecha que se arma.
  const silOrd = p => p.fig.map(([x, y]) => [-x + p.w[0], y + p.w[1]]);
  const finOrd = (v, p) => p.fig.map(([x, y]) => [-x + v.x, y + v.y]);
  XG.ensayo('orden-movimientos', {
    guia: [['drag', 'Arrastra la punta de la flecha y toca ▶: primero se refleja y luego se corre.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la flecha del corrimiento y lanza los dos movimientos.', alto: () => 236, ms: 2200,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [G1.x0, G1.y0], max: [G1.x1, G1.y1], paso: 1, cara: XG.asa.xy, en: enRed, de: deRed }],
    logra: (v, p) => mismo(finOrd(v, p), silOrd(p)),
    resultado: (v, p) => (mismo(finOrd(v, p), silOrd(p)) ? 'Primero se volteó y luego se corrió: cayó justo en la silueta.' : `Quedó ${[v.x > p.w[0] ? 'a la derecha' : v.x < p.w[0] ? 'a la izquierda' : '', v.y > p.w[1] ? 'arriba' : v.y < p.w[1] ? 'abajo' : ''].filter(Boolean).join(' y ')} de la silueta. El orden importa: la flecha se mide desde la figura ya volteada.`),
    sol: p => ({ x: p.w[0], y: p.w[1] }), texto: p => `la flecha (${N(p.w[0])}, ${N(p.w[1])})`,
    aviso: () => 'Haz los movimientos en su orden: refleja primero la figura en el eje y (la x cambia de signo) y mide la flecha desde esa figura volteada hasta la silueta.',
    bien: () => 'Al reflejar, cada x cambia de signo; luego la flecha suma lo mismo a todos los puntos y la figura cae en la silueta.',
    lee: v => `$\\vec w = (${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      let s = red(K, G1) + `<line class="xl lr" x1="${G1.X(0) + 3}" y1="${G1.Y(G1.y0)}" x2="${G1.X(0) + 3}" y2="${G1.Y(G1.y1)}" style="stroke-width:5"/>` + K.l(G1.X(0), G1.Y(G1.y0), G1.X(0), G1.Y(G1.y1), 'la gr') + K.t(G1.X(0) + 8, G1.Y(G1.y1) + 12, 'espejo', 's ta', 'start');
      s += K.p(pts(G1, silOrd(p)), 'fn d');
      mem.rastros.forEach(r => { s += K.p(pts(G1, finOrd(r.v, p)), 'fa rastro'); });
      const a = suave(Math.min(1, t / 0.5)), b = suave(Math.max(0, (t - 0.5) / 0.5));
      const ahora = p.fig.map(([x, y]) => [x * (1 - 2 * a) + v.x * b, y + v.y * b]);
      s += K.p(pts(G1, ahora), t >= 1 ? (mismo(finOrd(v, p), silOrd(p)) ? 'fo' : 'ff') : 'fa');
      if (t === 0 && (v.x || v.y)) s += K.ar(G1.X(0), G1.Y(0), G1.X(v.x), G1.Y(v.y), 'lg gr');
      return s;
    },
  });

  // 6 · El vitral que se amplía: homotecia desde la esquina marcada; la copia debe gastar tantas veces el vidrio del original.
  const VI = { x: 40, y: 228, u: 11 };
  XG.tacto('pintura-ampliada', {
    guia: [['drag', 'Arrastra la esquina de la copia; al comprobar, se llena de vitrales como el original.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la copia del vitral.', alto: () => 250,
    ini: () => ({ k: 1.5 }),
    asas: p => { const vx = p.w * VI.u, vy = p.h * VI.u; return [{ k: 'k', min: 1, max: 9, paso: 0.5, cara: XG.asa.xy, en: v => [VI.x + vx * v.k, VI.y - vy * v.k], de: (x, y) => ((x - VI.x) * vx + (VI.y - y) * vy) / (vx * vx + vy * vy) }]; },
    ok: (v, p) => casi(v.k * v.k, p.veces), sol: p => ({ k: Math.sqrt(p.veces) }), texto: p => `factor ${N(Math.sqrt(p.veces))}`,
    vivo: v => `$\\text{factor } k = ${T(v.k)}$`,
    dib(v, K, p, f) {
      const W = p.w * VI.u, H = p.h * VI.u, k = v.k, lim = Math.min(9.6, (330 - VI.x) / W, (VI.y - 8) / H);
      let s = K.r(VI.x, VI.y - H * k, W * k, H * k, 'fa', 0) + K.l(VI.x, VI.y, VI.x + W * lim, VI.y - H * lim, 'lm d');
      if (f > 0) {
        let g = '';
        for (let i = 1; i < k - 1e-9; i++) g += K.l(VI.x + i * W, VI.y, VI.x + i * W, VI.y - H * k, 'lr') + K.l(VI.x, VI.y - i * H, VI.x + W * k, VI.y - i * H, 'lr');
        const bien = casi(k * k, p.veces);
        s += K.f(f, g + K.t(326, 30, `${N(k)} × ${N(k)} = ${N(k * k)} vitrales`, bien ? 'to' : 'tf', 'end'));
      }
      s += K.r(VI.x, VI.y - H, W, H, 'fg', 0) + K.c(VI.x, VI.y, 4, 'fk') + K.t(VI.x + W + 6, VI.y - 4, 'original', 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con factor ${N(v.k)} el vidrio crece ${N(v.k)} × ${N(v.k)} = ${N(v.k * v.k)} veces, y debía crecer ${p.veces}: los lados y el área no crecen lo mismo.`,
    bien: (v, p) => `Los lados crecieron ${N(v.k)} veces y el vidrio ${N(v.k)} × ${N(v.k)} = ${p.veces} veces: caben ${p.veces} vitrales como el original.`,
    lee: v => `$k^2 = ${T(v.k * v.k)}$`,
  });

  // 7 · La veleta (suelta): se lleva la manivela al giro y, al soltar, la veleta gira contra el reloj alrededor del clavo.
  const VE = { x: 112, y: 128, dx: 262, dy: 120, dr: 50 };
  const VELA = [[-3, 0], [3, 0], [3, 50], [40, 60], [3, 70], [-3, 72]];
  const vela = (b, g) => VELA.map(P => gira(P, [0, 0], b - 90 + g)).map(([x, y]) => [VE.x + x, VE.y - y]);
  XG.suelta('gira-bandera', {
    guia: [['turn', 'Lleva la manivela al ángulo y suéltala: la veleta gira contra el reloj.', {}]],
    alto: 236, ms: 1500, pie: 'Gira la manivela y suelta.',
    asa: () => ({ min: 0, max: 315, paso: 45, ini: 0, cara: XG.asa.xy, en: x => XPK.at(VE.dx, VE.dy, VE.dr, x), de: (px, py) => vuelta(ang(px, py, VE.dx, VE.dy)) }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      let s = K.p(vela(t.b, t.g), 'fn d');
      if (f > 0) s += K.arc(VE.x, VE.y, 30, t.b, t.b + x * f, 'lg gr');
      s += K.p(vela(t.b, x * f), f >= 1 ? (x === t.g ? 'fo' : 'ff') : 'fa') + K.c(VE.x, VE.y, 5, 'fk');
      // La manivela: una rueda con sus marcas, contra el reloj desde la derecha.
      s += K.c(VE.dx, VE.dy, VE.dr + 8, 'fc') + K.c(VE.dx, VE.dy, 4, 'fk');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(VE.dx, VE.dy, VE.dr + 8, g), b = XPK.at(VE.dx, VE.dy, VE.dr + 2, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, e]) => { const q = XPK.at(VE.dx, VE.dy, VE.dr + 21, g); s += K.t(q[0], q[1] + 4, e, 's tm'); });
      const q = XPK.at(VE.dx, VE.dy, VE.dr, x);
      s += K.l(VE.dx, VE.dy, q[0], q[1], 'la gr') + (x ? K.arc(VE.dx, VE.dy, 18, 0, x, 'la') : '');
      return s + K.t(VE.x, 222, 'clavo', 's tm');
    },
    falla: (t, x) => (x === 360 - t.g ? 'Ese giro va con el reloj: contra el reloj se sube desde la derecha hacia arriba.' : `Con ${x}° la veleta no cae sobre la punteada: mira hacia dónde apuntaba el mástil antes y después.`),
    cuenta: t => `$\\text{giró } ${t.g}^\\circ$`,
  });

  // ───────────────────────────── Lección 2 · taller de cajas ─────────────────────────────
  // Un motor 3D mínimo: cámara que gira (yaw) y se inclina (pitch); se pintan las caras de atrás hacia adelante.
  const V3 = {
    cam(C, [x, y, z]) {
      const cy = Math.cos(C.yaw), sy = Math.sin(C.yaw), x1 = x * cy - y * sy, y1 = x * sy + y * cy, cp = Math.cos(C.pitch), sp = Math.sin(C.pitch);
      return [C.cx + C.s * x1, C.cy - C.s * (z * cp + y1 * sp), y1 * cp - z * sp];
    },
    ve: (C, [nx, ny, nz]) => -(nx * Math.sin(C.yaw) + ny * Math.cos(C.yaw)) * Math.cos(C.pitch) + nz * Math.sin(C.pitch) > 1e-6,
    pinta(K, C, caras) {
      return caras.map(c => { const q = c.p.map(P => V3.cam(C, P)); return { ...c, q, d: q.reduce((a, b) => a + b[2], 0) / q.length }; })
        .sort((a, b) => b.d - a.d)
        .map(c => K.p(c.q.map(z => [z[0], z[1]]), c.cls) + (c.et ? K.t(c.q.reduce((a, b) => a + b[0], 0) / c.q.length, c.q.reduce((a, b) => a + b[1], 0) / c.q.length + 5, c.et, c.tcls || 'b') : '')).join('');
    },
    rotZ: ([x, y, z], g, [cx, cy]) => { const c = Math.cos(g), s = Math.sin(g), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c, z]; },
  };
  // Cubo unidad: sus seis caras con su normal.
  const CARAS = [[[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], [[0, 1, 0], [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]]], [[-1, 0, 0], [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]], [[1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]]];
  // Construcción de cubos (lista [x, y, z]) girada g radianes alrededor de c, sin las caras escondidas.
  const torre = (cubos, g, c, C, cls) => {
    const hay = new Set(cubos.map(q => q.join(','))), out = [];
    cubos.forEach(([x, y, z]) => CARAS.forEach(([n, P]) => {
      if (hay.has([x + n[0], y + n[1], z + n[2]].join(','))) return;
      if (!V3.ve(C, V3.rotZ(n, g, [0, 0]))) return;
      out.push({ p: P.map(([a, b, e]) => V3.rotZ([x + a, y + b, z + e], g, c)), cls: n[2] === 1 ? `${cls} b` : cls });
    }));
    return out;
  };

  // Moldes de cubo que se doblan en vivo. Columna → x, fila → −y; cada cara gira 90° sobre la arista que la une con su madre.
  const MOLDE = (() => {
    const k = (c, r) => `${c},${r}`;
    function arbol(cel, raiz) {
      const idx = new Map(cel.map((q, i) => [k(q[0], q[1]), i])), padre = cel.map(() => -2), cola = [raiz];
      padre[raiz] = -1;
      while (cola.length) {
        const i = cola.shift(), [c, r] = cel[i];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr]) => { const j = idx.get(k(c + dc, r + dr)); if (j != null && padre[j] === -2) { padre[j] = i; cola.push(j); } });
      }
      return padre;
    }
    const esquinas = ([c, r]) => [[c, -r, 0], [c + 1, -r, 0], [c + 1, -r - 1, 0], [c, -r - 1, 0]];
    const bisagra = (P, Q) => { const o = [Q[0] - P[0], -(Q[1] - P[1]), 0]; return { A: [P[0] + 0.5 + o[0] * 0.5, -P[1] - 0.5 + o[1] * 0.5, 0], o, d: [-o[1], o[0], 0] }; };
    // Gira X alrededor de la bisagra b: la parte que salía en la dirección o se levanta hacia +z.
    const giraB = (X, b, th) => {
      const r = [X[0] - b.A[0], X[1] - b.A[1], X[2]], a = r[0] * b.o[0] + r[1] * b.o[1], e = r[0] * b.d[0] + r[1] * b.d[1], c = Math.cos(th), s = Math.sin(th), a2 = a * c - r[2] * s;
      return [b.A[0] + b.d[0] * e + b.o[0] * a2, b.A[1] + b.d[1] * e + b.o[1] * a2, a * s + r[2] * c];
    };
    function pliega(cel, raiz, th) {
      const padre = arbol(cel, raiz);
      return cel.map((q, i) => {
        const cadena = [];
        for (let j = i; padre[j] >= 0; j = padre[j]) cadena.push(bisagra(cel[padre[j]], cel[j]));
        return esquinas(q).map(X => cadena.reduce((Y, b) => giraB(Y, b, th), X));
      });
    }
    const centros = (cel, raiz) => pliega(cel, raiz, Math.PI / 2).map(P => [0, 1, 2].map(j => Math.round(P.reduce((a, b) => a + b[j], 0) / 4 * 1000) / 1000));
    const bloque = cel => cel.some(([c, r]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => cel.some(q => q[0] === c + a && q[1] === r + b)));
    function cierra(cel, raiz = 0) {
      if (cel.length !== 6 || bloque(cel) || arbol(cel, raiz).some(x => x === -2)) return false;
      return new Set(centros(cel, raiz).map(q => q.join(','))).size === 6;
    }
    const opuesta = (cel, raiz, i) => { const C = centros(cel, raiz); return C.findIndex((q, j) => j !== i && Math.abs(Math.hypot(q[0] - C[i][0], q[1] - C[i][1], q[2] - C[i][2]) - 1) < 1e-3); };
    return { pliega, centros, cierra, opuesta };
  })();
  // Cámara para un molde: la raíz queda quieta y el molde entero se ve centrado.
  const camMolde = (cel, raiz, s, cx, cy, yaw = 0) => {
    const xs = cel.map(q => q[0]), ys = cel.map(q => q[1]), mx = (Math.min(...xs) + Math.max(...xs) + 1) / 2, my = -(Math.min(...ys) + Math.max(...ys) + 1) / 2;
    const rc = [cel[raiz][0] + 0.5, -cel[raiz][1] - 0.5], pitch = 0.95;
    return { rc, C: { yaw, pitch, s, cx: cx - s * (mx - rc[0]), cy: cy + s * Math.sin(pitch) * (my - rc[1]) } };
  };
  const enCelda = (M, c, r) => { const P = V3.cam(M.C, [c + 0.5 - M.rc[0], -r - 0.5 - M.rc[1], 0]); return [P[0], P[1]]; };
  const deCelda = (M, x, y) => { const X = (x - M.C.cx) / M.C.s + M.rc[0], Y = (M.C.cy - y) / (M.C.s * Math.sin(M.C.pitch)) + M.rc[1]; return [X - 0.5, -Y - 0.5]; };
  const dibMolde = (K, cel, raiz, th, M, cls) => V3.pinta(K, M.C, MOLDE.pliega(cel, raiz, th).map((P, i) => ({ p: P.map(q => [q[0] - M.rc[0], q[1] - M.rc[1], q[2]]), ...cls(i) })));

  // 1 · El molde que se dobla (ensayo, predice y mira): se pone la moneda en la cara que quedará enfrente de la estrella; al lanzar,
  // el molde se dobla en vivo y se ve dónde quedó.
  const DC = { s: 44, cx: 170, cy: 112 };
  const celEn = (cel, c, r) => cel.findIndex(q => q[0] === Math.round(c) && q[1] === Math.round(r));
  XG.ensayo('dobla-caja', {
    guia: [['drag', 'Pon la moneda en la cara que crees opuesta a la estrella y toca ▶: el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la moneda y dobla el molde.', alto: () => 236, ms: 2600, intentos: 2,
    ini: p => ({ c: p.cel[p.ini][0], r: p.cel[p.ini][1] }),
    asas: p => { const M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy), xs = p.cel.map(q => q[0]), ys = p.cel.map(q => q[1]); return [{ k: ['c', 'r'], min: [Math.min(...xs), Math.min(...ys)], max: [Math.max(...xs), Math.max(...ys)], paso: 1, r: 11, cara: XG.asa.punto, limita: v => celEn(p.cel, v.c, v.r) >= 0 && celEn(p.cel, v.c, v.r) !== p.est, en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    logra: (v, p) => celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est),
    resultado: (v, p) => (celEn(p.cel, v.c, v.r) === MOLDE.opuesta(p.cel, p.raiz, p.est) ? 'La moneda quedó justo enfrente de la estrella.' : 'La moneda quedó en una cara vecina de la estrella, no enfrente.'),
    sol: p => { const j = MOLDE.opuesta(p.cel, p.raiz, p.est); return { c: p.cel[j][0], r: p.cel[j][1] }; },
    texto: () => 'la cara que no toca a la estrella',
    aviso: () => 'Dos caras en línea recta con una sola en medio quedan opuestas; si el molde da un giro, sigue la cara que se dobla sobre la estrella.',
    bien: () => 'La cara opuesta es la única que no comparte arista con la estrella: al doblar, quedan una frente a la otra.',
    dib(v, K, p, t, mem) {
      const yaw = 0.55 * ease(Math.max(0, (t - 0.68) / 0.32)), th = Math.PI / 2 * suave(Math.min(1, t / 0.68)), M = camMolde(p.cel, p.raiz, DC.s, DC.cx, DC.cy, yaw);
      const i = celEn(p.cel, v.c, v.r), bien = i >= 0 && i === MOLDE.opuesta(p.cel, p.raiz, p.est);
      let s = dibMolde(K, p.cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : t >= 1 && j === i ? (bien ? 'fo' : 'ff') : 'fa', et: j === p.est ? '★' : j === i ? '●' : '', tcls: j === p.est ? 'b tg' : 'b' }));
      if (t === 0) mem.rastros.forEach(r => { const [x, y] = enCelda(M, r.v.c, r.v.r); s += K.l(x - 7, y - 7, x + 7, y + 7, 'lf rastro') + K.l(x - 7, y + 7, x + 7, y - 7, 'lf rastro'); });
      return s;
    },
  });

  // 2 · Las sombras de la torre: se suben las torres en el plano; al encender las lámparas, sus sombras deben llenar las dos
  // siluetas pedidas, con la menor cantidad de cubos.
  const ST = { x: 50, w: 52, g: 6, tops: [140, 206], u: 10.5 };
  const KS = [['a0', 'a1', 'a2'], ['b0', 'b1', 'b2']];
  const alturas = v => KS.map(f => f.map(k => v[k]));
  const frente = h => [0, 1, 2].map(c => Math.max(h[0][c], h[1][c]));
  const ladoV = h => h.map(f => Math.max(...f));
  const suma = v => KS.flat().reduce((a, k) => a + v[k], 0);
  const cumpleST = (v, p) => { const h = alturas(v); return frente(h).join() === p.cols.join() && ladoV(h).join() === p.filas.join(); };
  const todasST = () => Array.from({ length: 15625 }, (_, n) => { const v = {}; KS.flat().forEach(k => { v[k] = n % 5; n = Math.floor(n / 5); }); return v; });
  const MINIMO = {};
  const minimo = p => { const key = p.cols.join() + '|' + p.filas.join(); if (MINIMO[key] == null) MINIMO[key] = Math.min(99, ...todasST().filter(v => cumpleST(v, p)).map(suma)); return MINIMO[key]; };
  XG.tacto('sombras-torre', {
    guia: [['slide', 'Sube o baja cada torre en el plano; al comprobar, las lámparas proyectan sus sombras.', { vert: true }]],
    pie: 'Sube las torres del plano.', alto: () => 276,
    ini: () => ({ a0: 1, a1: 1, a2: 1, b0: 1, b1: 1, b2: 1 }),
    asas: () => KS.flatMap((f, r) => f.map((k, c) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [ST.x + c * (ST.w + ST.g) + ST.w / 2, ST.tops[r] + 50 - v[k] * ST.u], de: (x, y) => (ST.tops[r] + 50 - y) / ST.u }))),
    ok: (v, p) => cumpleST(v, p) && suma(v) === minimo(p),
    sol: p => todasST().find(v => cumpleST(v, p) && suma(v) === minimo(p)),
    texto: p => `${minimo(p)} cubos, con cada sombra hecha por la torre más alta de su columna o de su fila`,
    vivo: v => `$${suma(v)}\\ \\text{cubos}$`,
    dib(v, K, p, f) {
      const h = alturas(v), F = frente(h), L = ladoV(h), bienF = F.join() === p.cols.join(), bienL = L.join() === p.filas.join();
      let s = K.t(14, 82, 'sombra de frente', 's tm', 'start') + K.l(ST.x - 4, 130, ST.x + 3 * (ST.w + ST.g), 130, 'lm');
      [0, 1, 2].forEach(c => {
        const x = ST.x + c * (ST.w + ST.g) + ST.w / 2 - 15;
        s += K.f(f, K.r(x, 130 - F[c] * 11, 30, F[c] * 11, bienF ? 'fo' : 'ff', 0));
        s += K.r(x, 130 - p.cols[c] * 11, 30, p.cols[c] * 11, 'fn d', 0);
      });
      const xl = ST.x + 3 * (ST.w + ST.g) + 6;
      s += K.t(xl, ST.tops[0] - 8, 'sombra de lado', 's tm', 'start') + K.l(xl, ST.tops[0], xl, ST.tops[1] + 56, 'lm');
      [0, 1].forEach(r => {
        const y = ST.tops[r] + 13;
        s += K.f(f, K.r(xl, y, L[r] * 12, 30, bienL ? 'fo' : 'ff', 0));
        s += K.r(xl, y, p.filas[r] * 12, 30, 'fn d', 0);
      });
      ['atrás', 'adelante'].forEach((e, r) => { s += K.t(ST.x - 6, ST.tops[r] + 32, e, 's tm', 'end'); });
      KS.forEach((fila, r) => fila.forEach((k, c) => {
        const x = ST.x + c * (ST.w + ST.g), y = ST.tops[r];
        s += K.r(x, y, ST.w, 56, 'fc', 6);
        for (let i = 0; i < Math.floor(v[k] + 1e-9); i++) s += K.r(x + 11, y + 50 - (i + 1) * ST.u + 1.5, 30, ST.u - 2, 'cu', 2);
      }));
      // La torre en perspectiva, viva.
      const o = [282, 76], u = 11, cubos = [];
      KS.forEach((fila, r) => fila.forEach((k, c) => { for (let z = 0; z < Math.floor(v[k] + 1e-9); z++) cubos.push([c, r === 0 ? 1 : 0, z]); }));
      cubos.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || a[2] - b[2]).forEach(([x, y, z]) => { s += K.caja(K.iso(o, u, x, y, z), u, 1, 1, 1, 'cu', false); });
      if (f > 0) s += K.f(f, K.t(14, 22, `${suma(v)} cubos`, cumpleST(v, p) && suma(v) === minimo(p) ? 'to' : 'tf', 'start'));
      return s;
    },
    aviso: (v, p) => {
      const h = alturas(v);
      if (frente(h).join() !== p.cols.join()) return 'La sombra de frente no coincide: en cada columna se ve solamente su torre más alta.';
      if (ladoV(h).join() !== p.filas.join()) return 'La sombra de lado no coincide: en cada fila se ve solamente su torre más alta.';
      return `Las dos sombras coinciden, pero sobran cubos (${suma(v)}): busca una torre que haga de las dos sombras a la vez.`;
    },
    bien: (v, p) => `Cada sombra la hace la torre más alta de su columna o de su fila; con ${minimo(p)} cubos no sobra ninguno.`,
  });

  // 3 · La mesa giratoria (ensayo, predice y mira): se dibuja en la tarjeta la silueta que verá el ojo de la izquierda; al lanzar,
  // la mesa gira un cuarto de vuelta (con el ojo encima) y el lado del ojo queda de frente.
  const MG = { x: 26, base: 250, u: 13, C: { yaw: -0.6, pitch: 0.62, s: 25, cx: 214, cy: 150 } };
  const izq = p => p.h.map(f => Math.max(...f));
  XG.ensayo('mesa-giratoria', {
    guia: [['slide', 'Sube las tres barras de la tarjeta y toca ▶: la mesa gira y muestra lo que ve el ojo.', { vert: true }]],
    pie: 'Dibuja en la tarjeta la silueta que verá el ojo y gira la mesa.', alto: () => 270, ms: 2600,
    ini: () => ({ a: 1, b: 1, c: 1 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 4, paso: 1, r: 11, cara: XG.asa.v, en: v => [MG.x + i * 32 + 13, MG.base - v[k] * MG.u], de: (x, y) => (MG.base - y) / MG.u })),
    logra: (v, p) => [v.a, v.b, v.c].join() === izq(p).join(),
    resultado: (v, p) => ([v.a, v.b, v.c].join() === izq(p).join() ? 'Desde la izquierda se ve justo lo que dibujaste.' : 'Desde la izquierda se ve otra silueta: compárala con tu tarjeta.'),
    sol: p => { const [a, b, c] = izq(p); return { a, b, c }; },
    texto: p => `las alturas ${izq(p).join(', ')}, de atrás hacia adelante`,
    aviso: () => 'Desde la izquierda cada fila se ve como una sola torre, la más alta; la fila de atrás queda a la izquierda del ojo.',
    bien: () => 'Cada barra es la torre más alta de su fila; la fila de atrás aparece a la izquierda del ojo y la de adelante, a la derecha.',
    lee: v => `$${v.a},\\ ${v.b},\\ ${v.c}$`,
    dib(v, K, p, t, mem) {
      const g = Math.PI / 2 * suave(t), C = MG.C, cubos = [];
      p.h.forEach((f, r) => f.forEach((n, c) => { for (let z = 0; z < n; z++) cubos.push([c - 1.5, 0.5 - r, z]); }));
      const disco = Array.from({ length: 28 }, (_, k) => V3.cam(C, [2.5 * Math.cos(k * Math.PI / 14), 2.5 * Math.sin(k * Math.PI / 14), 0])).map(q => [q[0], q[1]]);
      let s = K.p(disco, 'fc');
      const marca = V3.cam(C, V3.rotZ([0, -2.3, 0], g, [0, 0])); s += K.c(marca[0], marca[1], 3, 'fM');
      const ojo = V3.cam(C, V3.rotZ([-2.9, 0, 0.6], g, [0, 0]));
      s += V3.pinta(K, C, torre(cubos, g, [0, 0], C, 'cu'));
      s += K.c(ojo[0], ojo[1], 9, 'fc') + K.c(ojo[0], ojo[1], 4, 'fk') + K.t(ojo[0], ojo[1] - 14, 'ojo', 's tm');
      // La tarjeta.
      s += K.r(MG.x - 10, MG.base - 84, 116, 98, 'fc', 8) + K.t(MG.x + 48, MG.base - 68, 'lo que verá el ojo', 's tm') + K.l(MG.x - 4, MG.base, MG.x + 94, MG.base, 'lm');
      const real = izq(p), bien = [v.a, v.b, v.c].join() === real.join();
      if (t >= 1) real.forEach((n, i) => { s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, bien ? 'fo' : 'ff', 0); });
      mem.rastros.forEach(r => ['a', 'b', 'c'].forEach((k, i) => { s += K.l(MG.x + i * 32, MG.base - r.v[k] * MG.u, MG.x + i * 32 + 26, MG.base - r.v[k] * MG.u, 'lf rastro'); }));
      ['a', 'b', 'c'].forEach((k, i) => { const n = Math.max(0, v[k]); s += K.r(MG.x + i * 32, MG.base - n * MG.u, 26, n * MG.u, t >= 1 ? 'fn d' : 'fa', 0); });
      return s;
    },
  });

  // 4 · La carpa que cierra: se estira la cara triangular del molde; al comprobar, las cuatro caras se levantan y la punta debe
  // tocar la argolla del poste (altura, media base y cara forman un triángulo rectángulo).
  const PC = { yaw: 0, pitch: 0.95, s: 13, cx: 170, cy: 124 };
  const altoPunta = (sl, b) => (sl > b / 2 ? Math.sqrt(sl * sl - b * b / 4) : 0);
  XG.tacto('cierra-piramide', {
    guia: [['drag', 'Estira la cara del molde; al comprobar, las cuatro caras se levantan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira las caras de la carpa.', alto: () => 262,
    ini: () => ({ sl: 2 }),
    asas: p => [{ k: 'sl', min: 1, max: 8, paso: 0.5, cara: XG.asa.v, en: v => [PC.cx, PC.cy + PC.s * Math.sin(PC.pitch) * (p.b / 2 + v.sl)], de: (x, y) => (y - PC.cy) / (PC.s * Math.sin(PC.pitch)) - p.b / 2 }],
    ok: (v, p) => casi(altoPunta(v.sl, p.b), p.h), sol: p => ({ sl: Math.sqrt(p.h * p.h + p.b * p.b / 4) }), texto: p => `caras de ${N(Math.sqrt(p.h * p.h + p.b * p.b / 4))} m de alto`,
    dib(v, K, p, f) {
      const m = p.b / 2, sl = v.sl, aT = sl > m ? Math.acos(m / sl) : Math.PI / 2, a = aT * suave(f), hp = altoPunta(sl, p.b), bien = casi(hp, p.h);
      const tri = g => [[-m, -m, 0], [m, -m, 0], [0, -m - sl * Math.cos(a), sl * Math.sin(a)]].map(q => V3.rotZ(q, g, [0, 0]));
      const caras = [{ p: [[-m, -m, 0], [m, -m, 0], [m, m, 0], [-m, m, 0]], cls: 'fc' }, ...[0, 1, 2, 3].map(k => ({ p: tri(k * Math.PI / 2), cls: f >= 1 ? (bien ? 'fo' : 'ff') : k === 0 ? 'fg' : 'fa' }))];
      let s = V3.pinta(K, PC, caras);
      const b0 = V3.cam(PC, [0, 0, 0]), b1 = V3.cam(PC, [0, 0, p.h]);
      s += K.l(b0[0], b0[1], b1[0], b1[1], 'lm d') + `<ellipse class="xl lg" cx="${K.n(b1[0])}" cy="${K.n(b1[1])}" rx="7" ry="3"/>` + K.t(b1[0] + 12, b1[1] + 4, `argolla a ${p.h} m`, 's tg', 'start');
      const e = V3.cam(PC, [m, m, 0]), e2 = V3.cam(PC, [-m, m, 0]);
      s += K.t((e[0] + e2[0]) / 2, e[1] - 6, `base ${p.b} m`, 's tm');
      if (f >= 1) { const q = V3.cam(PC, [0, 0, hp]); s += K.t(q[0] - 12, q[1] - 8, sl > m ? `punta a ${N(hp)} m` : 'no se juntan', bien ? 'to' : 'tf', 'end'); }
      return s;
    },
    aviso: (v, p) => (v.sl <= p.b / 2 ? 'Con caras tan cortas, las puntas no alcanzan a juntarse sobre el centro.' : `Con caras de ${N(v.sl)} m la punta queda a ${N(altoPunta(v.sl, p.b))} m: la cara es la hipotenusa de un triángulo con la altura y media base.`),
    bien: (v, p) => `Altura ${p.h} y media base ${N(p.b / 2)}: ${p.h * p.h} + ${N(p.b * p.b / 4)} = ${N(v.sl * v.sl)}, y la cara mide ${N(v.sl)} m.`,
    lee: (v, p) => `$h = \\sqrt{${T(v.sl)}^2 - ${T(p.b / 2)}^2}$`,
  });

  // 5 · La etiqueta de la lata (ensayo): se corta la tira de un largo y, al lanzar, se enrolla sobre la tapa.
  const EL = { x: 70, y: 96, u: 6 };
  const vueltaL = p => 2 * 3.14 * p.r;
  XG.ensayo('enrolla-etiqueta', {
    guia: [['drag', 'Corta la tira a un largo y toca ▶: se enrolla sobre la tapa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la etiqueta y enróllala.', alto: () => 210, ms: 2200, lanza: () => [312, 40],
    ini: () => ({ L: 10 }),
    asas: () => [{ k: 'L', min: 5, max: 40, paso: 0.2, teclaH: true, cara: XG.asa.h, en: v => [EL.x + v.L * EL.u, EL.y + 64], de: x => (x - EL.x) / EL.u }],
    logra: (v, p) => casi(v.L, vueltaL(p)),
    resultado: (v, p) => { const d = Math.round((v.L - vueltaL(p)) * 10) / 10; return casi(d, 0) ? 'Cerró justo: sin hueco y sin montarse.' : d < 0 ? `Faltaron ${N(-d)} cm para cerrar la vuelta.` : `Sobraron ${N(d)} cm: se montó sobre sí misma.`; },
    sol: p => ({ L: Math.round(vueltaL(p) * 10) / 10 }), texto: p => `${N(vueltaL(p))} cm`,
    aviso: () => 'La etiqueta da una vuelta completa a la tapa: mide lo mismo que su circunferencia, 2 por 3.14 por el radio, y no el diámetro.',
    bien: (v, p) => `Una vuelta completa: 2 × 3.14 × ${p.r} = ${N(vueltaL(p))} cm.`,
    lee: v => `$L = ${T(v.L)}\\ \\text{cm}$`,
    dib(v, K, p, t, mem) {
      const R = p.r * EL.u, cx = EL.x, cy = EL.y - 20, L = v.L, s0 = L * suave(t), a0 = -90, aE = a0 + s0 / p.r * 180 / Math.PI, Cv = vueltaL(p);
      let s = K.c(cx, cy, R, 'fc') + K.l(cx, cy, cx + R, cy, 'lm d') + K.t(cx + R / 2, cy - 5, `${p.r} cm`, 's tm') + K.c(cx, cy, 2.5, 'fk');
      if (s0 > 0.01) {
        s += K.arc(cx, cy, R + 4, a0, a0 + Math.min(aE - a0, 359.9), 'lg gr');
        if (aE - a0 > 360) s += K.arc(cx, cy, R + 9, a0, aE - 360, 'lf gr');
      }
      // Lo que queda suelto sale tangente desde donde va el enrollado.
      const q = XPK.at(cx, cy, R + 4, aE), ta = (aE + 90) * Math.PI / 180, resto = (L - s0) * EL.u;
      if (resto > 0.5 && t > 0) s += `<line class="xl lg" x1="${K.n(q[0])}" y1="${K.n(q[1])}" x2="${K.n(q[0] + resto * Math.cos(ta))}" y2="${K.n(q[1] - resto * Math.sin(ta))}" style="stroke-width:8"/>`;
      if (t >= 1) {
        const bien = casi(L, Cv);
        if (!bien && L < Cv) s += K.arc(cx, cy, R + 4, aE, a0 + 360, 'lf gr') + K.t(cx + R + 30, cy + 4, 'hueco', 'tf', 'start');
        else s += K.t(cx + R + 30, cy + 4, bien ? 'cierra' : 'se monta', bien ? 'to' : 'tf', 'start');
      }
      // La regla y la tira que se corta.
      const y = EL.y + 76;
      if (t === 0) s += `<line class="xl lg" x1="${EL.x}" y1="${EL.y + 64}" x2="${K.n(EL.x + L * EL.u)}" y2="${EL.y + 64}" style="stroke-width:8"/>`;
      s += K.l(EL.x, y, EL.x + 40 * EL.u, y, 'lm');
      for (let c = 0; c <= 40; c++) s += K.l(EL.x + c * EL.u, y, EL.x + c * EL.u, y + (c % 5 ? 3 : 7), 'lm') + (c % 10 || !c ? '' : K.t(EL.x + c * EL.u, y + 20, c, 's tm'));
      s += K.t(EL.x - 6, y + 4, 'cm', 's tm', 'end');
      mem.rastros.forEach(r => { s += K.l(EL.x + r.v.L * EL.u, y - 8, EL.x + r.v.L * EL.u, y + 8, 'lf rastro'); });
      return s;
    },
  });

  // 6 · El molde que se repara: falta la tapa; se pega donde el molde cierre la caja y la tapa quede con su bisagra en la cara de la
  // estrella (la cara que falta tiene cuatro lugares donde cierra, uno por cada arista; solo uno la cuelga de la estrella).
  const RM = { s: 40, cx: 170, cy: 110 };
  const celRM = (p, v) => [...p.fijas, [Math.round(v.c), Math.round(v.r)]];
  const pegada = (p, v) => Math.abs(p.fijas[p.est][0] - v.c) + Math.abs(p.fijas[p.est][1] - v.r) === 1;
  const vale = (p, v) => MOLDE.cierra(celRM(p, v), p.raiz) && pegada(p, v);
  const vecina = (p, v) => !p.fijas.some(q => q[0] === v.c && q[1] === v.r) && p.fijas.some(q => Math.abs(q[0] - v.c) + Math.abs(q[1] - v.r) === 1);
  const camRM = p => camMolde([...p.fijas, p.marco[0], p.marco[1]], p.raiz, RM.s, RM.cx, RM.cy);
  XG.tacto('repara-molde', {
    guia: [['drag', 'Arrastra la tapa a un borde del molde; al comprobar, el molde se dobla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pega la tapa en un borde del molde.', alto: () => 240,
    ini: p => ({ c: p.ini[0], r: p.ini[1] }),
    asas: p => { const M = camRM(p); return [{ k: ['c', 'r'], min: p.marco[0], max: p.marco[1], paso: 1, r: 12, cara: XG.asa.xy, limita: v => vecina(p, v), en: v => enCelda(M, v.c, v.r), de: (x, y) => deCelda(M, x, y) }]; },
    ok: (v, p) => vale(p, v),
    sol: p => { for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) if (vecina(p, { c, r }) && vale(p, { c, r })) return { c, r }; return { c: 0, r: 0 }; },
    texto: () => 'la tapa pegada a la estrella, en el único borde donde el molde cierra',
    dib(v, K, p, f) {
      const M = camRM(p), cel = celRM(p, v), cierra = MOLDE.cierra(cel, p.raiz), bien = vale(p, v);
      let s = '';
      for (let c = p.marco[0][0]; c <= p.marco[1][0]; c++) for (let r = p.marco[0][1]; r <= p.marco[1][1]; r++) { if (!vecina(p, { c, r })) continue; const [x, y] = enCelda(M, c, r); s += K.c(x, y, 2.5, 'fM'); }
      const th = Math.PI / 2 * suave(cierra ? f : Math.min(f, 0.7));
      s += dibMolde(K, cel, p.raiz, th, M, j => ({ cls: j === p.est ? 'fg' : j === 5 ? (f >= 1 ? (bien ? 'fo' : 'ff') : 'fA') : 'fa', et: j === p.est ? '★' : j === 5 ? 'tapa' : '', tcls: j === p.est ? 'b tg' : 's tc' }));
      if (f >= 1) s += K.t(170, 230, cierra ? (bien ? 'cierra, y la tapa cuelga de la estrella' : 'cierra, pero la tapa no cuelga de la estrella') : 'no cierra: dos caras chocan', bien ? 'to' : 'tf');
      return s;
    },
    aviso: (v, p) => (MOLDE.cierra(celRM(p, v), p.raiz) ? 'El molde cierra, pero la bisagra de la tapa quedó en otra cara: la tapa debe ir pegada a un borde de la estrella.' : pegada(p, v) ? 'La tapa está pegada a la estrella, pero así el molde no cierra: al doblarlo, la tapa cae sobre una cara que ya está.' : 'Así el molde no cierra: al doblarlo, dos caras caen en el mismo lado de la caja.'),
    bien: () => 'Ese es el único borde de la estrella donde la tapa cae en el lado vacío de la caja: el molde cierra y la tapa cuelga de la estrella.',
  });

  // 7 · El dado que rueda (suelta): se elige el número que quedará arriba y, al soltar, el dado rueda de verdad.
  const DD = { C: { yaw: -0.5, pitch: 0.5, s: 46, cx: 120, cy: 118 }, y: 210, x0: 86, dx: 40 };
  const rodar = (et, dir) => (dir === 'adelante' ? { T: et.B, F: et.T, D: et.F, B: et.D, R: et.R, L: et.L } : { T: et.L, R: et.T, D: et.R, L: et.D, F: et.F, B: et.B });
  const etDado = t => ({ T: t.T, F: t.F, R: t.R, D: 7 - t.T, B: 7 - t.F, L: 7 - t.R });
  const arriba = t => { let e = etDado(t); for (let i = 0; i < t.n; i++) e = rodar(e, t.dir); return e.T; };
  const CARAD = [['T', [0, 0, 1], [[-0.5, -0.5, 1], [0.5, -0.5, 1], [0.5, 0.5, 1], [-0.5, 0.5, 1]]], ['D', [0, 0, -1], [[-0.5, -0.5, 0], [-0.5, 0.5, 0], [0.5, 0.5, 0], [0.5, -0.5, 0]]], ['F', [0, -1, 0], [[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, -0.5, 1], [-0.5, -0.5, 1]]], ['B', [0, 1, 0], [[-0.5, 0.5, 0], [-0.5, 0.5, 1], [0.5, 0.5, 1], [0.5, 0.5, 0]]], ['L', [-1, 0, 0], [[-0.5, -0.5, 0], [-0.5, -0.5, 1], [-0.5, 0.5, 1], [-0.5, 0.5, 0]]], ['R', [1, 0, 0], [[0.5, -0.5, 0], [0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, -0.5, 1]]]];
  const dado = (K, t, f, x) => {
    const C = DD.C, n = t.n, fin = f >= 1, w = Math.min(n - 1e-9, f * n), k = fin ? n : Math.floor(w), th = fin ? 0 : suave(w - k) * Math.PI / 2;
    let e = etDado(t); for (let i = 0; i < k; i++) e = rodar(e, t.dir);
    const ad = t.dir === 'adelante';
    const mueve = P => {
      const Q = ad ? [P[0], P[1] - k, P[2]] : [P[0] + k, P[1], P[2]];
      if (ad) { const y0 = -k - 0.5, dy = Q[1] - y0; return [Q[0], y0 + dy * Math.cos(th) - Q[2] * Math.sin(th), dy * Math.sin(th) + Q[2] * Math.cos(th)]; }
      const x0 = k + 0.5, dx = Q[0] - x0; return [x0 + dx * Math.cos(th) + Q[2] * Math.sin(th), Q[1], -dx * Math.sin(th) + Q[2] * Math.cos(th)];
    };
    const giraN = nn => (ad ? [nn[0], nn[1] * Math.cos(th) - nn[2] * Math.sin(th), nn[1] * Math.sin(th) + nn[2] * Math.cos(th)] : [nn[0] * Math.cos(th) + nn[2] * Math.sin(th), nn[1], -nn[0] * Math.sin(th) + nn[2] * Math.cos(th)]);
    const caras = CARAD.filter(([, nn]) => V3.ve(C, giraN(nn))).map(([q, , P]) => ({ p: P.map(mueve), cls: fin && q === 'T' ? (e.T === x ? 'fo' : 'ff') : q === 'T' ? 'fc b' : 'fc', et: String(e[q]) }));
    return V3.pinta(K, C, caras);
  };
  XG.suelta('dado-vuelca', {
    guia: [['drag', 'Lleva la ficha al número que quedará arriba y suelta: el dado rueda.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700, pie: 'Elige el número y suelta para que el dado ruede.',
    asa: () => ({ min: 1, max: 6, paso: 1, ini: 1, cara: (px, py, x) => `<g class="xp-tok"><circle cx="${XPK.n(px)}" cy="${XPK.n(py)}" r="14"/><text x="${XPK.n(px)}" y="${XPK.n(py + 5)}">${x}</text></g>`, en: x => [DD.x0 + (x - 1) * DD.dx, DD.y], de: px => 1 + (px - DD.x0) / DD.dx }),
    meta: t => arriba(t),
    dib(t, x, K, p, f) {
      let s = dado(K, t, f, x);
      const fl = t.dir === 'adelante' ? (t.n > 1 ? `rueda ${t.n} veces hacia ti` : 'rueda una vez hacia ti') : 'rueda una vez a la derecha';
      s += K.t(326, 26, fl, 's ta', 'end');
      for (let n = 1; n <= 6; n++) s += K.r(DD.x0 + (n - 1) * DD.dx - 15, DD.y - 15, 30, 30, 'fc', 7) + K.t(DD.x0 + (n - 1) * DD.dx, DD.y + 5, n, 's tm');
      return s + K.t(DD.x0 - 22, DD.y + 5, 'arriba:', 's tm', 'end');
    },
    falla: (t, x) => { const e = etDado(t), ad = t.dir === 'adelante'; return x === (ad ? e.F : e.R) ? 'Ese número estaba a la vista y se va hacia donde rueda el dado: arriba sube la cara del lado contrario.' : x === (ad ? e.R : e.F) ? 'Esa cara está de lado: al rodar en esa dirección no se mueve de su sitio. Arriba sube la cara del lado contrario.' : 'Arriba no queda ese: piensa qué cara viene desde el lado contrario al que rueda; las opuestas suman 7.'; },
    cuenta: t => `$\\text{arriba: } ${arriba(t)}$`,
  });

  // ───────────────────────────── Lección 3 · radar y coordenadas ─────────────────────────────

  // 1 · El radar (ensayo): el barco da vueltas alrededor de la isla; se fija el ángulo y la distancia de la sonda para que llegue
  // al mismo tiempo que el barco. La estela dice cuánto avanza el barco en un minuto.
  const RD = { x: 170, y: 140, u: 13, rim: 124 };
  const metaR = p => ({ g: (p.g0 + p.w * p.min) % 360, r: p.r0 });
  const barco = (K, x, y, g, cls) => K.p([[-9, -4], [7, -4], [11, 0], [7, 4], [-9, 4]].map(q => gira(q, [0, 0], g + 90)).map(([a, b]) => [x + a, y - b]), cls);
  XG.ensayo('radar-barco', {
    guia: [['turn', 'Gira el rayo desde el borde, corre la sonda sobre él y toca ▶ para lanzarla.', {}]],
    pie: 'Fija el ángulo y la distancia de la sonda del radar.', alto: () => 290, ms: 2600, vive: true,
    ini: () => ({ g: 0, r: 2 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.xy, en: v => XPK.at(RD.x, RD.y, RD.rim, v.g), de: (x, y) => vuelta(ang(x, y, RD.x, RD.y)) },
      { k: 'r', min: 1, max: 7, paso: 1, cara: XG.asa.punto, en: v => XPK.at(RD.x, RD.y, v.r * RD.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - RD.x) * Math.cos(a) - (y - RD.y) * Math.sin(a)) / RD.u; } },
    ],
    logra: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const m = metaR(p); return v.g === m.g && v.r === m.r ? 'La sonda y el barco llegaron juntos.' : v.g === m.g ? 'Buen rumbo, pero la sonda no cayó en el anillo del barco.' : 'Cuando la sonda llegó, el barco estaba en otro lugar.'; },
    sol: p => metaR(p), texto: p => { const m = metaR(p); return `${m.r} anillos a ${m.g}°`; },
    aviso: () => 'El barco no cambia de anillo: solo cambia su ángulo. Mira cuánto avanzó entre las marcas de la estela y súmale eso por cada minuto que tarda la sonda.',
    bien: (v, p) => `En ${p.min} minutos el barco avanza ${p.w * p.min}°: de ${p.g0}° pasa a ${metaR(p).g}°, siempre en el anillo ${p.r0}.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      const { x, y, u } = RD;
      let s = K.c(x, y, 8 * u + 6, 'fc');
      for (let r = 1; r <= 8; r++) s += K.arc(x, y, r * u, 0, 359.95, r % 2 ? 'lr' : 'lm');
      for (let g = 0; g < 360; g += 30) { const a = XPK.at(x, y, 8 * u + 6, g), b = XPK.at(x, y, 8 * u - 2, g), q = XPK.at(x, y, 8 * u + 18, g); s += K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(q[0], q[1] + 4, `${g}°`, 's tm'); }
      // El barrido que gira solo.
      if (t === 0 && mem.reloj) { const b = (mem.reloj * 50) % 360; s += `<g opacity=".28">${K.sec(x, y, 8 * u, b - 24, b, 'fo')}</g>`; }
      // El barco: estela de los minutos anteriores y su lugar.
      const gb = p.g0 + p.w * p.min * suave(t), P = XPK.at(x, y, p.r0 * u, gb);
      [2, 1].forEach(k => { const q = XPK.at(x, y, p.r0 * u, p.g0 - p.w * k); s += K.c(q[0], q[1], 3.5, k === 2 ? 'fM rastro' : 'fM'); });
      s += K.arc(x, y, p.r0 * u, p.g0 - 2 * p.w, gb, 'lm d');
      mem.rastros.forEach(r => { const q = XPK.at(x, y, r.v.r * u, r.v.g); s += K.l(q[0] - 6, q[1] - 6, q[0] + 6, q[1] + 6, 'lf rastro') + K.l(q[0] - 6, q[1] + 6, q[0] + 6, q[1] - 6, 'lf rastro'); });
      const m = metaR(p), bien = v.g === m.g && v.r === m.r;
      s += barco(K, P[0], P[1], gb, t >= 1 && bien ? 'fo' : 'fG');
      // El rayo y la sonda.
      const R = XPK.at(x, y, 8 * u, v.g), S = XPK.at(x, y, v.r * u * suave(t), v.g), D = XPK.at(x, y, v.r * u, v.g);
      s += K.l(x, y, R[0], R[1], 'la') + K.c(x, y, 4, 'fk');
      if (t > 0) s += K.c(S[0], S[1], 5, t >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
      if (t >= 1 && !bien) s += K.c(D[0], D[1], 9, 'fn d');
      return s;
    },
  });

  // 2 · La estaca del cuadrado: con A y B ya clavadas, se ponen C y D para cerrar una cerca cuadrada hacia el lago.
  const GQ = plano({ x0: 0, x1: 7, y0: -2, y1: 7, u: 22, ox: 93, oy: 214 });
  const esqCD = p => { const [a, b] = p.A, [c, d] = p.B, wx = c - a, wy = d - b; return { cx: c - wy, cy: d + wx, dx: a - wy, dy: b + wx }; };
  XG.tacto('estaca-cuadrada', {
    guia: [['drag', 'Arrastra las estacas C y D hasta cerrar la cerca; al comprobar, se miden lados y esquinas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Clava las estacas C y D.', alto: () => 264,
    ini: p => ({ cx: p.ini[0], cy: p.ini[1], dx: p.ini[2], dy: p.ini[3] }),
    asas: () => [
      { k: ['cx', 'cy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.cx), GQ.Y(v.cy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
      { k: ['dx', 'dy'], min: [GQ.x0, GQ.y0], max: [GQ.x1, GQ.y1], paso: 1, cara: XG.asa.xy, en: v => [GQ.X(v.dx), GQ.Y(v.dy)], de: (x, y) => [GQ.gx(x), GQ.gy(y)], limita: v => !(v.cx === v.dx && v.cy === v.dy) },
    ],
    ok: (v, p) => { const m = esqCD(p); return v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy; },
    sol: p => esqCD(p), texto: p => { const m = esqCD(p); return `C en (${m.cx}, ${m.cy}) y D en (${m.dx}, ${m.dy})`; },
    vivo: v => `$C(${T(v.cx)}, ${T(v.cy)})\\quad D(${T(v.dx)}, ${T(v.dy)})$`,
    dib(v, K, p, f) {
      let s = K.r(GQ.X(0), 4, 7 * GQ.u, 16, 'fa', 8) + K.t(GQ.X(3.5), 16, 'lago', 's ta') + red(K, GQ);
      const Q = [p.A, p.B, [v.cx, v.cy], [v.dx, v.dy]], S = pts(GQ, Q), m = esqCD(p), bien = v.cx === m.cx && v.cy === m.cy && v.dx === m.dx && v.dy === m.dy;
      s += K.p(S, f >= 1 ? (bien ? 'fo' : 'ff') : 'fn') + K.pl([...S, S[0]], 'lg d');
      ['A', 'B'].forEach((e, i) => { s += K.c(S[i][0], S[i][1], 6, 'fG') + K.t(S[i][0] + (i ? 10 : -10), S[i][1] + 16, e, 'b tg'); });
      s += K.t(S[2][0] + 14, S[2][1] - 8, 'C', 'b ta') + K.t(S[3][0] - 14, S[3][1] - 8, 'D', 'b ta');
      if (f > 0) {
        let r = '';
        for (let i = 0; i < 4; i++) { const P = Q[i], Q2 = Q[(i + 1) % 4], L2 = (Q2[0] - P[0]) ** 2 + (Q2[1] - P[1]) ** 2; r += K.t((S[i][0] + S[(i + 1) % 4][0]) / 2 + 8, (S[i][1] + S[(i + 1) % 4][1]) / 2 - 6, `√${L2}`, 's tm', 'start'); }
        s += K.f(f, r);
      }
      return s;
    },
    aviso: () => 'Gira la flecha de A a B un cuarto de vuelta, contra el reloj: lo que avanzaba a la derecha ahora sube y lo que subía ahora va a la izquierda. Esa flecha lleva de B a C y de A a D.',
    bien: (v, p) => { const [a, b] = p.A, [c, d] = p.B; return `De A a B se avanza (${N(c - a)}, ${N(d - b)}); girada un cuarto de vuelta queda (${N(-(d - b))}, ${N(c - a)}): los cuatro lados miden √${(c - a) ** 2 + (d - b) ** 2} y las esquinas son rectas.`; },
  });

  // 3 · El contraejemplo del radio: alguien dice que a cierta distancia del origen solo están los puntos sobre los ejes; se
  // arrastra un punto que le lleve la contraria. Al comprobar, el compás traza todos los que están a esa distancia.
  const GR = plano({ x0: -10, x1: 10, y0: -10, y1: 10, u: 11, ox: 170, oy: 122 });
  XG.tacto('otro-radio', {
    guia: [['drag', 'Arrastra el punto; al comprobar, el compás traza todos los que están a esa distancia.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el punto por la cuadrícula.', alto: () => 246,
    ini: p => ({ x: p.d, y: 0 }),
    asas: () => [{ k: ['x', 'y'], min: [GR.x0, GR.y0], max: [GR.x1, GR.y1], paso: 1, cara: XG.asa.xy, en: v => [GR.X(v.x), GR.Y(v.y)], de: (x, y) => [GR.gx(x), GR.gy(y)] }],
    ok: (v, p) => v.x !== 0 && v.y !== 0 && v.x * v.x + v.y * v.y === p.d * p.d,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `por ejemplo (${p.sol[0]}, ${p.sol[1]})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, f) {
      let s = red(K, GR);
      const P = [GR.X(v.x), GR.Y(v.y)], O = [GR.X(0), GR.Y(0)], d2 = v.x * v.x + v.y * v.y, bien = v.x !== 0 && v.y !== 0 && d2 === p.d * p.d;
      s += K.l(O[0], O[1], P[0], P[1], 'la d') + K.c(O[0], O[1], 4, 'fk');
      if (f > 0) s += K.f(f, K.arc(O[0], O[1], p.d * GR.u * Math.min(1, f * 1.2), 0, 359.95, 'lg gr') + K.pl([O, [P[0], O[1]], P], 'lm d') + K.t(P[0] + 10, P[1] - 10, `√${N(d2)}`, bien ? 'to' : 'tf', 'start'));
      return s + K.c(P[0], P[1], 5, f >= 1 ? (bien ? 'fo' : 'fF') : 'fA');
    },
    aviso: (v, p) => (v.x === 0 || v.y === 0 ? 'Ese punto está sobre un eje: es justo de los que él ya nombró. Busca uno que no esté sobre los ejes.' : `Ese punto está a √${v.x * v.x + v.y * v.y} del origen; para estar a ${p.d}, los cuadrados de sus dos coordenadas deben sumar ${p.d * p.d}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} = ${p.d * p.d}: ese punto está a ${p.d} del origen y no está sobre los ejes. La afirmación era falsa.`,
  });

  // 4 · El dron atado al rincón: el cable debe quedar tenso y el dron, sobre la línea pintada del piso. Una asa mueve su sombra en
  // el piso y la otra, su altura.
  const DR = { ox: 170, oy: 124, u: 12 };
  const iso3 = (x, y, z) => [DR.ox + (x - y) * DR.u * 0.866, DR.oy + (x + y) * DR.u * 0.4 - z * DR.u];
  XG.tacto('dron-rincon', {
    guia: [['drag', 'Mueve la sombra del dron en el piso y súbelo con la otra asa; al comprobar, el cable se tensa.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el dron: su sombra y su altura.', alto: () => 262,
    ini: () => ({ x: 2, y: 4, z: 6 }),
    asas: p => [
      { k: ['x', 'y'], min: [0, 0], max: [p.lado, p.lado], paso: 1, r: 11, cara: XG.asa.xy, en: v => iso3(v.x, v.y, 0), de: (sx, sy) => { const a = (sx - DR.ox) / (DR.u * 0.866), b = (sy - DR.oy) / (DR.u * 0.4); return [(a + b) / 2, (b - a) / 2]; } },
      { k: 'z', min: 1, max: p.alto, paso: 1, r: 11, cara: XG.asa.v, en: v => iso3(v.x, v.y, v.z), de: (sx, sy, v) => (iso3(v.x, v.y, 0)[1] - sy) / DR.u },
    ],
    ok: (v, p) => v.x === v.y && v.x * v.x + v.y * v.y + v.z * v.z === p.cable * p.cable,
    sol: p => ({ x: p.sol[0], y: p.sol[1], z: p.sol[2] }), texto: p => `el dron en (${p.sol.join(', ')})`,
    vivo: v => `$(${T(v.x)}, ${T(v.y)}, ${T(v.z)})$`,
    dib(v, K, p, f) {
      const L = p.lado, Hh = p.alto, P = iso3;
      let s = K.p([P(0, 0, 0), P(L, 0, 0), P(L, L, 0), P(0, L, 0)], 'fc') + K.p([P(0, 0, 0), P(0, 0, Hh), P(0, L, Hh), P(0, L, 0)], 'fa') + K.p([P(0, 0, 0), P(0, 0, Hh), P(L, 0, Hh), P(L, 0, 0)], 'fa');
      for (let i = 1; i < L; i++) s += K.l(...P(i, 0, 0), ...P(i, L, 0), 'lr') + K.l(...P(0, i, 0), ...P(L, i, 0), 'lr');
      const E = P(L, L, 0);
      s += K.l(...P(0, 0, 0), ...E, 'lg gr') + K.t(E[0], E[1] + 18, 'línea pintada', 's tg');
      const D = P(v.x, v.y, Math.max(1, v.z)), Sh = P(v.x, v.y, 0), O = P(0, 0, 0), c2 = v.x * v.x + v.y * v.y + v.z * v.z, bien = v.x === v.y && c2 === p.cable * p.cable;
      s += `<ellipse class="xf fM" cx="${K.n(Sh[0])}" cy="${K.n(Sh[1])}" rx="9" ry="4"/>` + K.l(Sh[0], Sh[1], D[0], D[1], 'lm d');
      s += K.c(O[0], O[1], 4, 'fk') + K.t(O[0], O[1] - 8, 'rincón', 's tm');
      if (f > 0) s += K.f(f, K.l(O[0], O[1], D[0], D[1], bien ? 'lo gr' : 'lf gr') + K.t((O[0] + D[0]) / 2 - 10, (O[1] + D[1]) / 2, `√${c2}`, bien ? 'to' : 'tf', 'end'));
      else { const M = [(O[0] + D[0]) / 2, Math.max(O[1], D[1]) + 26]; s += `<path class="xl lm d" d="M${K.n(O[0])} ${K.n(O[1])} Q${K.n(M[0])} ${K.n(M[1])} ${K.n(D[0])} ${K.n(D[1])}"/>`; }
      s += K.r(D[0] - 12, D[1] - 4, 24, 8, 'fA', 4) + K.l(D[0] - 15, D[1] - 7, D[0] - 5, D[1] - 7, 'la') + K.l(D[0] + 5, D[1] - 7, D[0] + 15, D[1] - 7, 'la');
      return s;
    },
    aviso: (v, p) => (v.x !== v.y ? 'El dron debe ir sobre la línea pintada: ahí sus dos coordenadas del piso son iguales.' : `En (${v.x}, ${v.y}, ${v.z}) el cable mediría √${v.x * v.x + v.y * v.y + v.z * v.z}: para medir ${p.cable}, los tres cuadrados deben sumar ${p.cable * p.cable}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} + ${v.z * v.z} = ${p.cable * p.cable}: el cable de ${p.cable} m queda tenso y el dron vuela sobre la línea.`,
  });

  // 5 · La antena entre dos pueblos (ensayo): se pone la antena en la carretera y, al lanzar, la señal sale en ondas; debe llegar a
  // los dos pueblos al mismo tiempo.
  const GA = plano({ x0: 0, x1: 10, y0: 0, y1: 7, u: 26, ox: 40, oy: 216 });
  const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
  XG.ensayo('antena-pueblos', {
    guia: [['drag', 'Corre la antena por la carretera y toca ▶: la señal sale en ondas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la antena en la carretera y enciéndela.', alto: () => 250, ms: 2400, lanza: () => [44, 22],
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 9, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [GA.X(v.x), GA.Y(0)], de: x => GA.gx(x) }],
    logra: (v, p) => casi(dist([v.x, 0], p.A) ** 2, dist([v.x, 0], p.B) ** 2),
    resultado: (v, p) => { const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B); return casi(a * a, b * b) ? 'La señal llegó a los dos pueblos al mismo tiempo.' : `La señal llegó primero a ${a < b ? 'A' : 'B'}: ese pueblo quedó más cerca.`; },
    sol: p => ({ x: p.sol }), texto: p => `la antena en (${N(p.sol)}, 0)`,
    aviso: () => 'La antena debe quedar igual de lejos de A y de B. Con Pitágoras, cada distancia sale de lo que se avanza de lado y de lo que se sube.',
    bien: (v, p) => `Desde (${N(v.x)}, 0): ${N((v.x - p.A[0]) ** 2)} + ${p.A[1] ** 2} = ${N((v.x - p.B[0]) ** 2)} + ${p.B[1] ** 2}, y las dos distancias son iguales.`,
    lee: (v, p) => `$\\sqrt{${T((v.x - p.A[0]) ** 2 + p.A[1] ** 2)}}\\ \\text{y}\\ \\sqrt{${T((v.x - p.B[0]) ** 2 + p.B[1] ** 2)}}$`,
    dib(v, K, p, t, mem) {
      let s = red(K, GA) + K.r(GA.X(0) - 6, GA.Y(0) - 5, 10 * GA.u + 12, 10, 'fz', 4) + K.t(GA.X(10), GA.Y(0) + 22, 'carretera', 's tm', 'end');
      const a = dist([v.x, 0], p.A), b = dist([v.x, 0], p.B), R = Math.max(a, b) * 1.08 * suave(t), Q = [GA.X(v.x), GA.Y(0)];
      mem.rastros.forEach(r => { s += K.l(GA.X(r.v.x), GA.Y(0) - 10, GA.X(r.v.x), GA.Y(0) + 10, 'lf rastro'); });
      if (t > 0) for (let k = 0; k < 3; k++) { const rr = R - k * 0.9; if (rr > 0.1) s += K.arc(Q[0], Q[1], rr * GA.u, 0, 180, k ? 'lr' : 'lg'); }
      [['A', p.A, a], ['B', p.B, b]].forEach(([e, P, d]) => {
        const S = [GA.X(P[0]), GA.Y(P[1])], luz = t > 0 && R >= d - 1e-9;
        s += K.p([[S[0] - 10, S[1] + 8], [S[0] + 10, S[1] + 8], [S[0] + 10, S[1] - 3], [S[0], S[1] - 11], [S[0] - 10, S[1] - 3]], luz ? 'fG' : 'fc') + K.t(S[0] + 15, S[1] + 4, e, 'b', 'start');
        if (t >= 1) s += K.l(Q[0], Q[1], S[0], S[1], 'lm d') + K.t((Q[0] + S[0]) / 2 + 6, (Q[1] + S[1]) / 2, `√${N(d * d)}`, casi(a * a, b * b) ? 's to' : 's tf', 'start');
      });
      return s + K.l(Q[0], Q[1], Q[0], Q[1] - 22, 'la gr') + K.c(Q[0], Q[1] - 24, 4, 'fA');
    },
  });

  // 6 · El regreso en la niebla (ensayo): el puerto no se ve; con la bitácora del viaje de ida se fija el rumbo y la distancia del
  // regreso. Al lanzar, el barco navega y la niebla se abre.
  const NB = { x: 170, y: 136, u: 13, ring: 30 };
  const metaN = p => ({ g: (p.g0 + 180) % 360, r: p.r0 });
  const puerto = p => XPK.at(NB.x, NB.y, p.r0 * NB.u, (p.g0 + 180) % 360);
  XG.ensayo('niebla-puerto', {
    guia: [['turn', 'Gira el rumbo en la rosa, corre la distancia y toca ▶: el barco navega en la niebla.', {}]],
    pie: 'Fija el rumbo y la distancia del regreso.', alto: () => 270, ms: 2400, vive: true,
    ini: () => ({ g: 0, r: 4 }),
    asas: () => [
      { k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.punto, en: v => XPK.at(NB.x, NB.y, NB.ring, v.g), de: (x, y) => vuelta(ang(x, y, NB.x, NB.y)) },
      { k: 'r', min: 4, max: 9, paso: 1, cara: XG.asa.xy, en: v => XPK.at(NB.x, NB.y, v.r * NB.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - NB.x) * Math.cos(a) - (y - NB.y) * Math.sin(a)) / NB.u; } },
    ],
    logra: (v, p) => { const m = metaN(p); return v.g === m.g && v.r === m.r; },
    resultado: (v, p) => { const E = XPK.at(NB.x, NB.y, v.r * NB.u, v.g), P = puerto(p), d = Math.hypot(E[0] - P[0], E[1] - P[1]) / NB.u; return d < 1e-6 ? 'Llegó al puerto: la niebla se abrió sobre el faro.' : `El barco quedó a ${N(Math.round(d * 10) / 10)} millas del puerto.`; },
    sol: p => metaN(p), texto: p => { const m = metaN(p); return `${m.r} millas a ${m.g}°`; },
    aviso: () => 'Para volver se hace el mismo viaje al revés: la misma distancia y el rumbo opuesto, que es media vuelta (180°) más.',
    bien: (v, p) => `${p.g0}° + 180° = ${metaN(p).g}°: misma distancia, rumbo opuesto, y el barco vuelve al puerto.`,
    lee: v => `$(${T(v.r)};\\ ${T(v.g)}^\\circ)$`,
    dib(v, K, p, t, mem) {
      let s = '';
      const E = XPK.at(NB.x, NB.y, v.r * NB.u * suave(t), v.g), Pt = puerto(p), m = metaN(p), bien = v.g === m.g && v.r === m.r, r = mem.reloj || 0;
      mem.rastros.forEach(q => { const F = XPK.at(NB.x, NB.y, q.v.r * NB.u, q.v.g); s += K.l(NB.x, NB.y, F[0], F[1], 'lm d rastro') + K.c(F[0], F[1], 4, 'fM rastro'); });
      if (t >= 1) s += K.c(Pt[0], Pt[1], 16, bien ? 'fo' : 'fg') + K.p([[Pt[0] - 4, Pt[1] + 8], [Pt[0] + 4, Pt[1] + 8], [Pt[0] + 2, Pt[1] - 10], [Pt[0] - 2, Pt[1] - 10]], 'fG') + K.t(Pt[0] + 20, Pt[1] + 4, 'puerto', 's tg', 'start');
      // La niebla, que se mueve sola.
      let n = '';
      [[40, 70, 70], [270, 90, 80], [110, 220, 80], [280, 230, 70], [200, 170, 60], [60, 170, 50]].forEach(([x, y, w], k) => { n += `<ellipse class="xf fc sn" cx="${K.n(x + Math.sin(r * 0.4 + k) * 8)}" cy="${y}" rx="${w}" ry="${K.n(w * 0.42)}"/>`; });
      s += `<g opacity=".62">${n}</g>`;
      if (t > 0) s += K.l(NB.x, NB.y, E[0], E[1], 'la gr');
      // La rosa del rumbo alrededor del barco.
      s += K.arc(NB.x, NB.y, NB.ring, 0, 359.95, 'lm');
      for (let g = 0; g < 360; g += 45) { const a = XPK.at(NB.x, NB.y, NB.ring + 4, g), b = XPK.at(NB.x, NB.y, NB.ring - 3, g); s += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      const z = XPK.at(NB.x, NB.y, NB.ring + 10, 0); s += K.t(z[0], z[1] - 6, '0°', 's tm', 'start');
      if (t === 0) { const R2 = XPK.at(NB.x, NB.y, v.r * NB.u, v.g); s += K.l(NB.x, NB.y, R2[0], R2[1], 'la d'); }
      s += barco(K, E[0], E[1], v.g - 90, 'fG');
      s += K.r(8, 6, 216, 36, 'fc', 8) + K.t(16, 21, 'bitácora de la ida:', 's tm', 'start') + K.t(16, 36, `${p.r0} millas a ${p.g0}° desde el puerto`, 's ta', 'start');
      return s;
    },
  });

  // 7 · El faro (suelta): el bote pide ayuda desde un punto del plano; se apunta el haz y, al soltar, el faro barre hasta ahí.
  const GF = plano({ x0: -6, x1: 6, y0: -6, y1: 6, u: 16, ox: 170, oy: 120 });
  const angF = t => (Math.atan2(t.y, t.x) * 180 / Math.PI + 360) % 360;
  XG.suelta('haz-del-faro', {
    guia: [['turn', 'Gira el haz del faro hacia el bote y suelta: el faro barre hasta ahí.', {}]],
    alto: 236, ms: 1600, pie: 'Apunta el haz del faro y suelta.',
    asa: () => ({ min: 0, max: 345, paso: 15, ini: 0, cara: XG.asa.xy, en: x => XPK.at(GF.ox, GF.oy, 76, x), de: (px, py) => vuelta(ang(px, py, GF.ox, GF.oy)) }),
    meta: t => Math.round(angF(t)),
    dib(t, x, K, p, f) {
      let s = red(K, GF);
      const a = x * suave(f), B = [GF.X(t.x), GF.Y(t.y)], ga = Math.round(angF(t)), H = XPK.at(GF.ox, GF.oy, 104, a);
      s += `<g opacity=".45">${K.sec(GF.ox, GF.oy, 104, a - 7, a + 7, 'fg')}</g>` + K.l(GF.ox, GF.oy, H[0], H[1], 'lg');
      const visto = f > 0 && Math.abs(((a - ga) % 360 + 540) % 360 - 180) < 8;
      if (visto || f >= 1) s += barco(K, B[0], B[1], 0, f >= 1 ? (x === ga ? 'fo' : 'fF') : 'fG');
      s += K.r(GF.ox - 6, GF.oy - 6, 12, 12, 'fk', 2) + K.c(GF.ox, GF.oy - 9, 4, 'fG');
      return s;
    },
    falla: (t, x) => { const cuad = g => Math.floor((((g % 360) + 360) % 360) / 90); return cuad(x) !== cuad(Math.round(angF(t))) ? 'El haz apuntó a otro cuadrante: mira los signos de x y de y para saber hacia dónde está el bote.' : 'El cuadrante va bien, pero el ángulo no: compara cuánto se va de lado con cuánto sube o baja.'; },
    cuenta: t => `$(${t.x}, ${t.y})\\ \\to\\ ${Math.round(angF(t))}^\\circ$`,
  });

  return { N, mismo, gira, refleja, MOLDE, V3, minimo };
})();
;
//#archivo js/games/ma-frecuencias.js
// Preicfes · Matemáticas · mundo icf-ma-frecuencias: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes, uno por lección: la jornada electoral del colegio (urnas, papeletas, torniquete), la pista de atletismo
// (cronómetros, histogramas de tiempos y la línea de las semanas) y la sala de redacción del periódico escolar (gráficas que
// engañan y se reparan). La escena nunca escribe la respuesta mientras se arma.
const MAFR = (() => {
  const n2 = x => Math.round(x * 100) / 100;
  const N = x => String(n2(x)).replace('-', '−');
  const suma = a => a.reduce((x, y) => x + y, 0);
  const rx = (r, v) => r.x0 + (v - r.min) / (r.max - r.min) * (r.x1 - r.x0);
  const dx = (r, px) => r.min + (px - r.x0) / (r.x1 - r.x0) * (r.max - r.min);
  const riel = (K, r, et) => {
    let s = K.l(r.x0, r.y, r.x1, r.y, 'lm gr');
    const k = Math.round((r.max - r.min) / (r.paso || 1));
    if (k <= 45) for (let i = 0; i <= k; i++) { const x = r.x0 + i / k * (r.x1 - r.x0); s += K.l(x, r.y - 3, x, r.y + 3, 'lm'); }
    return s + (et ? K.t(14, r.y - 9, et, 's tm', 'start') : '');
  };
  const asaRiel = (k, r, extra = {}) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => dx(r, x), ...extra });
  const COL = ['fa', 'fg', 'ff'], TCOL = ['ta', 'tg', 'tf'];
  const pap = (K, x, y, cls, w = 14, h = 9) => K.r(x - w / 2, y - h / 2, w, h, cls, 2) + K.l(x - w / 2 + 3, y, x + w / 2 - 3, y, 'lm');
  const mezcla = (n, semilla = 7) => {
    const a = Array.from({ length: n }, (_, i) => i);
    let s = semilla;
    for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const ease = t => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
  const persona = (K, x, y, cls) => K.c(x, y - 9, 3.6, cls) + K.r(x - 4, y - 5, 8, 6, cls, 2);
  const marca = (K, x, y, ok) => K.t(x, y, ok ? '✓' : '✗', ok ? 's to' : 's tf');

  // ═════════════ Lección 1 · la jornada electoral ═════════════

  // 1 · El escrutinio (ensayo, construye con condiciones: suma 100 %). La urna de vidrio deja ver las papeletas de tres
  // colores; se corta la barra del 100 % en tres pedazos y se abre la urna: cada papeleta vuela a su pedazo. Si el pedazo
  // es pequeño, las papeletas no caben; si es grande, sobra espacio. No se dice cuántas son de cada color.
  const EU = { x0: 30, x1: 310, y: 158, h: 26, ry: 214 };
  const euUrna = i => [40 + (i % 7) * 19, 44 + Math.floor(i / 7) * 15];
  const euPaso = p => 100 / suma(p.k);
  XG.ensayo('escrutinio-urna', {
    guia: [['drag', 'Corre los dos cortes de la barra y toca ▶: la urna se abre y cada papeleta vuela a su pedazo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la barra del cien por ciento en tres pedazos y abre la urna.', alto: () => 250, ms: 2600,
    lanza: () => [316, 26],
    ini: () => ({ a: 0, b: 100 }),
    asas: p => { const r = { x0: EU.x0, x1: EU.x1, y: EU.ry, min: 0, max: 100, paso: euPaso(p) }; return ['a', 'b'].map(k => asaRiel(k, r, { limita: v => v.a <= v.b })); },
    logra: (v, p) => v.a === p.k[0] * euPaso(p) && v.b === (p.k[0] + p.k[1]) * euPaso(p),
    resultado: (v, p) => {
      const cap = [v.a, v.b - v.a, 100 - v.b].map(x => Math.round(x / euPaso(p))), d = p.k.map((k, i) => cap[i] - k);
      if (d.every(x => x === 0)) return 'Cada papeleta cayó en su pedazo: los tres cuadran.';
      return d.map((x, i) => `${p.nom[i]}: ${x === 0 ? 'cuadra' : x > 0 ? `sobró sitio para ${x}` : `no cupieron ${-x}`}`).join('. ') + '.';
    },
    sol: p => ({ a: p.k[0] * euPaso(p), b: (p.k[0] + p.k[1]) * euPaso(p) }),
    texto: p => `cortes en ${p.k[0] * euPaso(p)} % y ${(p.k[0] + p.k[1]) * euPaso(p)} %`,
    aviso: (v, p) => `Son ${suma(p.k)} papeletas y la barra entera es el 100 %: cada papeleta ocupa 100 ÷ ${suma(p.k)} = ${euPaso(p)} %. Cuenta las de cada color antes de cortar.`,
    bien: (v, p) => `${p.k.map((k, i) => `${p.nom[i]}: ${k} de ${suma(p.k)} = ${k * euPaso(p)} %`).join('; ')}. Juntos, 100 %.`,
    lee: v => `$${v.a}\\,\\% + ${v.b - v.a}\\,\\% + ${100 - v.b}\\,\\% = 100\\,\\%$`,
    dib(v, K, p, t, mem) {
      const U = suma(p.k), w = (EU.x1 - EU.x0) / U, X = q => EU.x0 + q / 100 * (EU.x1 - EU.x0);
      const orden = mezcla(U, 11), color = [];
      p.k.forEach((k, i) => { for (let j = 0; j < k; j++) color.push(i); });
      let s = K.r(26, 30, 146, 80, 'fc', 8) + K.r(76, 26, 46, 6, 'fk', 2) + K.t(99, 124, 'la urna', 's tm');
      p.nom.forEach((nm, i) => { s += pap(K, 200, 52 + i * 24, COL[i]) + K.t(214, 56 + i * 24, nm, 's', 'start'); });
      const cortes = [0, v.a, v.b, 100];
      s += K.t(EU.x0, EU.y - 8, '0 %', 's tm', 'start') + K.t(EU.x1, EU.y - 8, '100 %', 's tm', 'end');
      for (let i = 0; i < 3; i++) {
        const x1 = X(cortes[i]), x2 = X(cortes[i + 1]);
        s += K.r(x1, EU.y, x2 - x1, EU.h, COL[i], 2);
        if (x2 - x1 > 40 && t === 0) s += K.t((x1 + x2) / 2, EU.y + 17, p.nom[i], 's');
      }
      for (let q = 0; q <= U; q++) s += K.l(EU.x0 + q * w, EU.y + EU.h, EU.x0 + q * w, EU.y + EU.h + 3, 'lm');
      (mem.rastros || []).forEach(r => { [r.v.a, r.v.b].forEach(c => { s += K.l(X(c), EU.y - 6, X(c), EU.y, 'lf rastro'); }); });
      if (t === 0) s += riel(K, { x0: EU.x0, x1: EU.x1, y: EU.ry, min: 0, max: 100, paso: euPaso(p) }) + K.l(X(v.a), EU.y + EU.h, X(v.a), EU.ry - 12, 'lm d') + K.l(X(v.b), EU.y + EU.h, X(v.b), EU.ry - 12, 'lm d');
      const cap = [v.a, v.b - v.a, 100 - v.b].map(x => Math.round(x * U / 100)), cuenta = [0, 0, 0];
      const destino = orden.map(oi => {
        const c = color[oi], j = cuenta[c]++;
        if (j < cap[c]) return { c, x: X(cortes[c]) + (j + 0.5) * w, y: EU.y + EU.h / 2, ok: true };
        return { c, x: X(cortes[c + 1]) - w / 2, y: EU.y - 14 - (j - cap[c]) * 10, ok: false };
      });
      orden.forEach((oi, gi) => {
        const [ux, uy] = euUrna(gi), d = destino[gi], u = ease((t - gi / U * 0.72) / 0.28);
        const x = ux + (d.x - ux) * u, y = uy + (d.y - uy) * u - Math.sin(Math.PI * u) * 34;
        s += pap(K, x, y, u >= 1 && !d.ok ? 'mal' : COL[d.c], u > 0 ? Math.min(14, w - 1.5) : 14);
      });
      if (t >= 1) {
        for (let i = 0; i < 3; i++) {
          const x1 = X(cortes[i]), x2 = X(cortes[i + 1]), dd = cap[i] - p.k[i];
          for (let j = p.k[i]; j < cap[i]; j++) s += K.r(x1 + j * w + 1, EU.y + 2, w - 2, EU.h - 4, 'fc d', 2);
          if (x2 - x1 > 14 || dd) s += K.t(Math.max(EU.x0 + 8, Math.min(EU.x1 - 8, (x1 + x2) / 2)), EU.y + EU.h + 18, dd === 0 ? '✓' : dd > 0 ? `+${dd}` : `−${-dd}`, dd === 0 ? 's to' : 's tf');
        }
      }
      return s;
    },
  });

  // 2 · Arma la encuesta (tacto, construye con condiciones): cuatro columnas de personas; las condiciones del enunciado
  // («como máximo», «el doble», «más de») solo se revisan al comprobar.
  const AE = { y0: 220, dy: 13, x: i => 70 + i * 67 };
  const aeCumple = (r, F) => (r[0] === 'suma' ? suma(r[1].map(i => F[i])) === r[2] : F[r[1][0]] === 2 * F[r[1][1]]);
  XG.tacto('arma-encuesta', {
    guia: [['drag', 'Sube o baja cada columna de personas; las condiciones se revisan al comprobar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las cuatro columnas de la encuesta.', alto: () => 250,
    ini: () => ({ f0: 0, f1: 0, f2: 0, f3: 0 }),
    asas: p => [0, 1, 2, 3].map(i => ({ k: `f${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [AE.x(i), AE.y0 - v[`f${i}`] * AE.dy - 14], de: (x, y) => (AE.y0 - 14 - y) / AE.dy })),
    ok: (v, p) => p.f.every((f, i) => v[`f${i}`] === f),
    sol: p => Object.fromEntries(p.f.map((f, i) => [`f${i}`, f])),
    texto: p => p.f.map((f, i) => `${p.val[i]}: ${f}`).join(', '),
    aviso: (v, p) => {
      const F = [0, 1, 2, 3].map(i => v[`f${i}`]);
      for (const r of p.reglas) if (!aeCumple(r, F)) return r[0] === 'suma' ? `«${r[3]}» pide ${r[2]} personas y tus columnas dan ${suma(r[1].map(i => F[i]))}.` : `«${r[2]}»: revisa esas dos columnas.`;
      return `En la gráfica hay ${suma(F)} personas y la encuesta fue a ${p.n}.`;
    },
    bien: (v, p) => `${p.f.map((f, i) => `${p.val[i]}: ${f}`).join(' · ')}. Cumple todas las condiciones y suma ${p.n}.`,
    vivo: v => `En la gráfica hay ${v.f0 + v.f1 + v.f2 + v.f3} personas.`,
    lee: v => `$${v.f0} + ${v.f1} + ${v.f2} + ${v.f3} = ${v.f0 + v.f1 + v.f2 + v.f3}$`,
    dib(v, K, p, f) {
      const F = [0, 1, 2, 3].map(i => v[`f${i}`]);
      let s = K.t(170, 22, p.titulo, 's tm') + K.l(30, AE.y0 + 2, 310, AE.y0 + 2, 'lm');
      F.forEach((h, i) => {
        for (let j = 0; j < h; j++) s += persona(K, AE.x(i), AE.y0 - j * AE.dy, 'fa');
        s += K.t(AE.x(i), AE.y0 + 18, p.val[i], 's tm') + K.t(AE.x(i) + 22, AE.y0 - h * AE.dy - 4, h, 's ta', 'start');
      });
      if (f > 0) {
        const lin = p.reglas.map(r => [aeCumple(r, F), r[0] === 'suma' ? r[3] : r[2]]);
        lin.push([suma(F) === p.n, `en total, ${p.n}`]);
        s += K.f(f, K.r(14, 32, 312, 16 * lin.length + 6, 'fc', 6) + lin.map(([ok, t], i) => marca(K, 26, 47 + i * 16, ok) + K.t(38, 47 + i * 16, t, 's', 'start')).join(''));
      }
      return s;
    },
  });

  // 3 · El voto tardío (ensayo, predice y mira): ya se contaron unos votos y llegan más para un solo candidato. Antes de
  // echarlos, se mueven las agujas de dos medidores a los porcentajes que quedarán. Al correr, cada aguja se convierte en
  // papeletas (su parte del total nuevo) y se pone junto a la urna real: si no coinciden, se ve.
  const VT = { g: [[92, 178], [248, 178]], r: 56 };
  const vtPunto = (i, val) => { const a = (180 - 1.8 * val) * Math.PI / 180, [cx, cy] = VT.g[i]; return [cx + VT.r * Math.cos(a), cy - VT.r * Math.sin(a)]; };
  const vtVal = (i, x, y) => { const [cx, cy] = VT.g[i]; let a = Math.atan2(cy - y, x - cx) * 180 / Math.PI; if (a < -90) a = 180; a = Math.max(0, Math.min(180, a)); return (180 - a) / 1.8; };
  const vtNuevo = p => p.k.map((k, i) => k + (i === p.para ? p.llegan : 0));
  XG.ensayo('voto-tardio', {
    guia: [['drag', 'Gira las dos agujas a los porcentajes que crees que quedarán y toca ▶: llegan los votos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice con las agujas y echa los votos que llegan.', alto: () => 244, ms: 3000, intentos: 2,
    lanza: () => [170, 222],
    ini: p => { const T = suma(p.k); return { pa: p.k[0] * 100 / T, pb: p.k[1] * 100 / T }; },
    asas: p => { const ps = 100 / (suma(p.k) + p.llegan); return ['pa', 'pb'].map((k, i) => ({ k, min: 0, max: 100, paso: ps, en: v => vtPunto(i, v[k]), de: (x, y) => vtVal(i, x, y) })); },
    logra: (v, p) => { const nv = vtNuevo(p), T = suma(nv); return v.pa === nv[0] * 100 / T && v.pb === nv[1] * 100 / T; },
    resultado: (v, p) => { const T = suma(vtNuevo(p)); return `Tus agujas piden ${N(v.pa * T / 100)} papeletas para ${p.nom[0]} y ${N(v.pb * T / 100)} para ${p.nom[1]}, de ${T}.`; },
    sol: p => { const nv = vtNuevo(p), T = suma(nv); return { pa: nv[0] * 100 / T, pb: nv[1] * 100 / T }; },
    texto: p => { const nv = vtNuevo(p), T = suma(nv); return `${p.nom[0]}: ${nv[0] * 100 / T} %, ${p.nom[1]}: ${nv[1] * 100 / T} %`; },
    aviso: (v, p) => `${p.nom[0]} sigue con ${p.k[0]} votos, pero el total ya no es ${suma(p.k)}: todas las partes se calculan otra vez con el total nuevo.`,
    bien: (v, p) => { const nv = vtNuevo(p), T = suma(nv); return `${p.nom[0]}: ${nv[0]} de ${T} = ${nv[0] * 100 / T} %; ${p.nom[1]}: ${nv[1]} de ${T} = ${nv[1] * 100 / T} %. Nadie le quitó votos a ${p.nom[0]} y su parte bajó.`; },
    lee: (v, p) => `$\\text{${p.nom[0]}: } ${v.pa}\\,\\% \\qquad \\text{${p.nom[1]}: } ${v.pb}\\,\\%$`,
    dib(v, K, p, t, mem) {
      const T0 = suma(p.k), nv = vtNuevo(p), T = suma(nv), u1 = Math.min(1, t / 0.5), u2 = ease((t - 0.5) / 0.45);
      const sx = i => 44 + i * 58, alto = j => 92 - j * 6;
      const llego = Math.floor(u1 * p.llegan + 1e-9);
      let s = K.l(20, 95, 200, 95, 'lm');
      p.nom.forEach((nm, i) => {
        const extra = i === p.para ? llego : 0;
        for (let j = 0; j < p.k[i] + extra; j++) s += K.r(sx(i) - 9, alto(j) - 5, 18, 4.6, COL[i], 1);
        s += K.t(sx(i), 110, nm, 's tm');
        if (u2 > 0) {
          const pr = [v.pa, v.pb, 100 - v.pa - v.pb][i], g = Math.max(0, Math.round(pr * T / 100)), ok = g === nv[i] && pr >= 0, gg = Math.round(g * u2);
          s += K.r(sx(i) + 11, alto(gg) + 1, 10, gg * 6, u2 >= 1 ? (ok ? 'bien' : 'mal') : 'fc d', 1);
        }
      });
      s += K.t(268, 22, `llegan ${p.llegan} para ${p.nom[p.para]}`, 's');
      for (let j = 0; j < p.llegan - llego; j++) s += pap(K, 232 + j * 18, 42, COL[p.para]);
      [['pa', 0], ['pb', 1]].forEach(([k, i]) => {
        const [cx, cy] = VT.g[i], antes = p.k[i] * 100 / T0;
        s += K.arc(cx, cy, VT.r, 0, 180, 'lm gr') + K.t(cx - VT.r, cy + 16, '0', 's tm') + K.t(cx + VT.r, cy + 16, '100 %', 's tm');
        for (let q = 0; q <= 100; q += 10) { const [ax, ay] = vtPunto(i, q); s += K.l(ax, ay, cx + (ax - cx) * 0.88, cy + (ay - cy) * 0.88, 'lm'); }
        const [ax, ay] = vtPunto(i, antes);
        s += K.c(cx + (ax - cx) * 0.8, cy + (ay - cy) * 0.8, 2.6, 'fM') + K.t(cx + (ax - cx) * 0.6, cy + (ay - cy) * 0.6 + 4, 'antes', 's tm');
        (mem.rastros || []).forEach(r => { const [qx, qy] = vtPunto(i, r.v[k]); s += K.l(cx, cy, qx, qy, 'lf rastro'); });
        const [nx, ny] = vtPunto(i, v[k]);
        s += K.l(cx, cy, nx, ny, 'la gr') + K.c(cx, cy, 4, 'fk') + K.t(cx, cy + 34, p.nom[i], `s ${TCOL[i]}`);
      });
      return s;
    },
  });

  // 4 · El torniquete (ensayo, de acumulados a frecuencias): el torniquete de la entrada solo cuenta acumulado y sus
  // lecturas están en los tableros de cada hora. Se arma cuánta gente entró en cada hora y se abre la puerta: el contador
  // corre y sella cada tablero con lo que de verdad marcó.
  const TQ = { x: i => 60 + i * 70, base: 233, u: 3 };
  const tqAcu = f => f.reduce((a, x) => [...a, (a.length ? a[a.length - 1] : 0) + x], []);
  const tqF = v => [0, 1, 2, 3].map(i => v[`h${i}`]);
  XG.ensayo('torniquete', {
    guia: [['drag', 'Sube cada barra con la gente que entró en esa hora y toca ▶: el torniquete cuenta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma cuántas personas entraron en cada hora y abre la puerta.', alto: () => 262, ms: 3200, vive: true,
    lanza: () => [318, 100],
    ini: () => ({ h0: 0, h1: 0, h2: 0, h3: 0 }),
    asas: p => [0, 1, 2, 3].map(i => ({ k: `h${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TQ.x(i), TQ.base - v[`h${i}`] * TQ.u], de: (x, y) => (TQ.base - y) / TQ.u })),
    logra: (v, p) => tqAcu(tqF(v)).every((x, i) => x === p.acu[i]),
    resultado: (v, p) => {
      const a = tqAcu(tqF(v)), mal = a.findIndex((x, i) => x !== p.acu[i]);
      return `El torniquete marcó ${a.join(', ')}: ${mal < 0 ? 'igual que los tableros' : `a las ${p.horas[mal]} no coincide`}.`;
    },
    sol: p => Object.fromEntries(p.acu.map((x, i) => [`h${i}`, x - (i ? p.acu[i - 1] : 0)])),
    texto: p => p.acu.map((x, i) => x - (i ? p.acu[i - 1] : 0)).join(', '),
    aviso: () => 'El torniquete suma todo lo de antes: lo que entró en una hora es lo que marcaba al final de esa hora menos lo que marcaba al empezarla.',
    bien: (v, p) => p.acu.map((x, i) => (i ? `${x} − ${p.acu[i - 1]} = ${x - p.acu[i - 1]}` : `${x}`)).join('; ') + '. Las barras son las diferencias de los tableros.',
    lee: v => `$${v.h0} + ${v.h1} + ${v.h2} + ${v.h3} = ${v.h0 + v.h1 + v.h2 + v.h3}$`,
    dib(v, K, p, t, mem) {
      const f = tqF(v), a = tqAcu(f);
      let s = '';
      p.horas.forEach((h, i) => {
        s += K.r(TQ.x(i) - 30, 10, 60, 40, 'fc', 6) + K.t(TQ.x(i), 25, h, 's tm') + K.t(TQ.x(i), 44, p.acu[i], 'b');
        (mem.rastros || []).forEach((r, j) => { s += K.t(TQ.x(i), 76 + j * 11, tqAcu(tqF(r.v))[i], 's tm rastro'); });
      });
      const hora = Math.min(3, Math.floor(t * 4)), fr = t >= 1 ? 1 : t * 4 - hora, cont = t > 0 ? Math.round((hora ? a[hora - 1] : 0) + f[hora] * fr) : 0;
      const giro = Math.sin((mem.reloj || 0) * 2 + t * 30) * 6;
      s += K.l(14, 116, 330, 116, 'ls') + K.r(26, 100, 6, 22, 'fk', 1) + K.l(29, 111, 42, 106 + giro, 'la gr');
      s += K.r(232, 96, 66, 22, 'fc', 4) + K.t(265, 112, cont, 's ta');
      if (t > 0 && t < 1) for (let j = 0; j < 3; j++) { const x = 14 + ((t * 40 + j / 3) % 1) * 210; s += persona(K, x, 116, 'fA'); }
      p.horas.forEach((h, i) => { if (t > 0 && (hora > i || t >= 1)) s += K.t(TQ.x(i), 64, a[i], a[i] === p.acu[i] ? 's to' : 's tf'); });
      s += K.l(30, TQ.base, 300, TQ.base, 'lm');
      f.forEach((x, i) => {
        s += K.r(TQ.x(i) - 18, TQ.base - x * TQ.u, 36, x * TQ.u, 'fa', 2) + K.t(TQ.x(i) + 24, TQ.base - x * TQ.u + 4, x, 's ta', 'start');
        s += K.t(TQ.x(i), TQ.base + 12, 'antes de', 's tm') + K.t(TQ.x(i), TQ.base + 24, p.horas[i], 's tm');
      });
      return s;
    },
  });

  // 5 · Urnas gemelas (tacto): dos sedes de distinto tamaño; se corre la marca del sí en la urna grande hasta que el sí sea
  // la misma parte en las dos. Las urnas tienen distinto alto: igualar alturas no sirve, hay que pensar en la parte.
  const UG = { u: 18, g: 3, base: 204 };
  const ugUrna = (K, x0, cols, total, si) => {
    const filas = Math.ceil(total / cols);
    let s = K.r(x0 - 5, UG.base - filas * 15 - 5, cols * (UG.u + UG.g) + 7, filas * 15 + 9, 'fc', 6);
    for (let i = 0; i < total; i++) { const c = i % cols, r = Math.floor(i / cols); s += K.r(x0 + c * (UG.u + UG.g), UG.base - (r + 1) * 15, UG.u, 12, i < si ? 'fa' : 'fc', 2); }
    return s;
  };
  const ugY = s => UG.base - s * 4;
  XG.tacto('urnas-gemelas', {
    guia: [['drag', 'Sube o baja la marca del sí de la urna grande; al comprobar se comparan las dos partes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la marca del sí en la urna grande.', alto: () => 246,
    ini: () => ({ s: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.b[1], paso: 1, cara: XG.asa.v, en: v => [320, ugY(v.s)], de: (x, y) => (UG.base - y) / 4 }],
    ok: (v, p) => v.s * p.a[1] === p.a[2] * p.b[1],
    sol: p => ({ s: p.a[2] * p.b[1] / p.a[1] }),
    texto: p => `${p.a[2] * p.b[1] / p.a[1]} votos por el sí en ${p.b[0]}`,
    aviso: (v, p) => `${v.s} de ${p.b[1]} es una parte ${v.s / p.b[1] > p.a[2] / p.a[1] ? 'mayor' : 'menor'} que ${p.a[2]} de ${p.a[1]}. Mira cuántos de cada grupo pequeño dijeron sí en ${p.a[0]} y repítelo en ${p.b[0]}.`,
    bien: (v, p) => `${p.a[2]} de ${p.a[1]} = ${N(100 * p.a[2] / p.a[1])} %; ${v.s} de ${p.b[1]} = ${N(100 * v.s / p.b[1])} %. Distinta cantidad, la misma parte.`,
    vivo: (v, p) => `${p.b[0]}: ${v.s} votos por el sí de ${p.b[1]}.`,
    lee: (v, p) => `$\\tfrac{${p.a[2]}}{${p.a[1]}} \\text{ y } \\tfrac{${v.s}}{${p.b[1]}}$`,
    dib(v, K, p, f) {
      const ca = 34 + p.cols[0] * 10.5, cb = 150 + p.cols[1] * 10.5;
      let s = ugUrna(K, 34, p.cols[0], p.a[1], p.a[2]) + ugUrna(K, 150, p.cols[1], p.b[1], v.s);
      s += K.t(ca, 24, `${p.a[0]}: ${p.a[1]} votos`, 's') + K.t(cb, 24, `${p.b[0]}: ${p.b[1]} votos`, 's') + K.r(30, 44, 10, 8, 'fa', 2) + K.t(44, 52, 'sí', 's ta', 'start');
      s += K.l(320, UG.base, 320, ugY(p.b[1]), 'lm gr') + K.t(320, UG.base + 16, 'sí', 's tm');
      if (f > 0) {
        const ok = v.s * p.a[1] === p.a[2] * p.b[1];
        s += K.f(f, K.t(ca, 230, `${N(100 * p.a[2] / p.a[1])} %`, 's ta') + K.t(cb, 230, `${N(100 * v.s / p.b[1])} %`, ok ? 's to' : 's tf'));
      }
      return s;
    },
  });

  // 6 · El colegio entero (tacto): de la parte en una muestra a la parte en todo el colegio. Se pinta el colegio (bloques
  // de 20) con la misma frecuencia relativa de la muestra.
  const CE = { x0: 22, x1: 312, y: 200 };
  XG.tacto('colegio-entero', {
    guia: [['drag', 'Corre la pintura por los bloques del colegio; al comprobar se comparan las dos partes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta en el colegio a los que esperas que respondan igual.', alto: () => 240,
    ini: () => ({ c: 0 }),
    asas: p => [asaRiel('c', { x0: CE.x0, x1: CE.x1, y: CE.y, min: 0, max: p.N, paso: 10 })],
    ok: (v, p) => v.c * p.m === p.k * p.N,
    sol: p => ({ c: p.k * p.N / p.m }),
    texto: p => `${p.k * p.N / p.m} estudiantes`,
    aviso: (v, p) => `${v.c} de ${p.N} no es la misma parte que ${p.k} de ${p.m}. Halla qué parte de la muestra respondió así y toma esa misma parte del colegio.`,
    bien: (v, p) => `${p.k} de ${p.m} = ${N(100 * p.k / p.m)} %, y el ${N(100 * p.k / p.m)} % de ${p.N} son ${v.c}.`,
    vivo: (v, p) => `Pintaste ${v.c} de ${p.N}.`,
    lee: v => `$${v.c}$`,
    dib(v, K, p, f) {
      let s = K.t(30, 22, `la muestra: ${p.m}`, 's tm', 'start');
      for (let i = 0; i < p.m; i++) s += K.c(36 + (i % 20) * 12, 36 + Math.floor(i / 20) * 12, 4, i < p.k ? 'fA' : 'fc');
      s += K.t(22, 82, `el colegio: ${p.N} (cada bloque, 20)`, 's tm', 'start');
      for (let b = 0; b < p.N / 20; b++) {
        const x = 22 + (b % 10) * 29, y = 92 + Math.floor(b / 10) * 21, lleno = Math.max(0, Math.min(1, (v.c - b * 20) / 20));
        s += K.r(x, y, 26, 16, 'fc', 3) + (lleno > 0 ? K.r(x, y, 26 * lleno, 16, 'fa', 3) : '');
      }
      s += riel(K, { x0: CE.x0, x1: CE.x1, y: CE.y, min: 0, max: p.N, paso: 20 });
      if (f > 0) s += K.f(f, K.t(90, 230, `muestra: ${N(100 * p.k / p.m)} %`, 's ta') + K.t(250, 230, `colegio: ${N(100 * v.c / p.N)} %`, v.c * p.m === p.k * p.N ? 's to' : 's tf'));
      return s;
    },
  });

  // 7 · La urna del total (suelta): se conoce una parte y su porcentaje; se arrastra el tamaño de la urna y, al soltar,
  // las papeletas conocidas se ponen y el puntero dice qué parte son.
  const UT = { x0: 40, x1: 300, y: 214, min: 10, max: 80 };
  XG.suelta('urna-total', {
    guia: [['drag', 'Arrastra el tamaño de la urna y suéltalo: se ve qué parte son los votos conocidos.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700,
    asa: () => ({ min: UT.min, max: UT.max, paso: 2, ini: UT.min, cara: XG.asa.h, en: x => [rx(UT, x), UT.y], de: px => dx(UT, px) }),
    meta: t => t.k * 100 / t.pc,
    falla: (t, x) => `Con ${x} votos, los ${t.k} serían el ${N(100 * t.k / x)} %, no el ${t.pc} %.`,
    cuenta: t => `$${t.pc}\\,\\% \\text{ de } ${t.k * 100 / t.pc} = ${t.k}$`,
    dib(t, x, K, p, f) {
      let s = K.r(84, 24, 172, Math.ceil(x / 10) * 11 + 8, 'fc', 6) + K.t(170, 16, `urna de ${x} votos`, 's tm');
      for (let i = 0; i < x; i++) {
        const lleno = f > 0 && i < Math.round(t.k * Math.min(1, f / 0.5));
        s += K.r(90 + (i % 10) * 16.4, 30 + Math.floor(i / 10) * 11, 14, 8, lleno ? 'fa' : 'fc d', 2);
      }
      const X = q => 40 + q / 100 * 260;
      s += K.r(40, 130, 260, 14, 'fc', 3) + K.l(X(t.pc), 124, X(t.pc), 150, 'lg gr') + K.t(X(t.pc), 120, `${t.pc} %`, 's tg');
      s += K.t(40, 162, '0 %', 's tm') + K.t(300, 162, '100 %', 's tm');
      if (f > 0.5) { const q = Math.min(100, 100 * t.k / x) * ease((f - 0.5) / 0.4); s += K.r(40, 130, X(q) - 40, 14, 'fa', 3) + K.p([[X(q), 150], [X(q) - 5, 158], [X(q) + 5, 158]], 'fk'); }
      return s + riel(K, { ...UT, paso: 10 }) + K.t(UT.x0, UT.y + 18, UT.min, 's tm') + K.t(UT.x1, UT.y + 18, UT.max, 's tm');
    },
  });

  // ═════════════ Lección 2 · la pista de atletismo ═════════════

  // 1 · El dato borroso (tacto, con varias respuestas): el tablero oficial muestra el histograma; en la planilla un tiempo
  // quedó borroso. Se arrastra a un tiempo que cuadre: cualquiera del intervalo que falta (el borde de la derecha no).
  const DP = { x0: 36, x1: 300, y: 196 };
  const dpX = (p, x) => DP.x0 + (x - p.desde) / (p.ancho * p.n) * (DP.x1 - DP.x0);
  const dpBin = (p, x) => Math.floor((x - p.desde) / p.ancho);
  const dpCuenta = (p, x) => { const h = Array(p.n).fill(0); [...p.datos, x].forEach(d => { const j = dpBin(p, d); if (j >= 0 && j < p.n) h[j]++; }); return h; };
  const dpFalta = p => { const h = Array(p.n).fill(0); p.datos.forEach(d => { h[dpBin(p, d)]++; }); return h.findIndex((x, i) => x < p.h[i]); };
  XG.tacto('dato-perdido', {
    guia: [['drag', 'Arrastra el tiempo borroso por la recta; al comprobar se arma su histograma junto al oficial.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el tiempo borroso.', alto: () => 250,
    ini: p => ({ x: p.ini }),
    asas: p => [{ k: 'x', min: p.desde, max: p.desde + p.ancho * p.n - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [dpX(p, v.x), 232], de: px => p.desde + (px - DP.x0) / (DP.x1 - DP.x0) * p.ancho * p.n }],
    ok: (v, p) => dpCuenta(p, v.x).every((h, i) => h === p.h[i]),
    sol: p => ({ x: p.sol }),
    texto: p => { const a = p.desde + dpFalta(p) * p.ancho; return `un tiempo de ${a} a ${a + p.ancho - 1} ${p.uni}`; },
    aviso: (v, p) => {
      const j = dpBin(p, v.x), a = p.desde + j * p.ancho, borde = v.x === a && j > 0;
      return `${v.x} ${p.uni} cae en [${a}, ${a + p.ancho}): esa barra quedaría con ${dpCuenta(p, v.x)[j]} y el tablero dice ${p.h[j]}.${borde ? ` El ${a} es el comienzo de ese intervalo, no el final del anterior.` : ''}`;
    },
    bien: (v, p) => { const a = p.desde + dpBin(p, v.x) * p.ancho; return `${v.x} ${p.uni} cae en [${a}, ${a + p.ancho}) y esa barra llega a ${p.h[dpBin(p, v.x)]}, como el tablero. Sirve cualquier tiempo de ${a} a ${a + p.ancho - 1}; el ${a + p.ancho} no.`; },
    vivo: (v, p) => `El tiempo borroso está en ${v.x} ${p.uni}.`,
    lee: (v, p) => `$${v.x}\\ \\text{${p.uni}}$`,
    dib(v, K, p, f) {
      const bw = (DP.x1 - DP.x0) / p.n, hy = 64 / (Math.max(...p.h) + 1);
      let s = K.r(18, 8, 304, 106, 'fc', 8) + K.t(28, 24, 'tablero oficial', 's tm', 'start');
      p.h.forEach((h, i) => { s += K.r(DP.x0 + i * bw, 94 - h * hy, bw, h * hy, 'fa', 0); });
      if (f > 0) { const c = dpCuenta(p, v.x); s += K.f(f, c.map((h, i) => K.r(DP.x0 + i * bw + 8, 94 - h * hy, bw - 16, h * hy, h === p.h[i] ? 'bien' : 'mal', 0)).join('')); }
      for (let i = 0; i <= p.n; i++) s += K.t(DP.x0 + i * bw, 108, p.desde + i * p.ancho, 's tm');
      s += K.l(DP.x0, DP.y, DP.x1, DP.y, 'lm');
      for (let x = p.desde; x <= p.desde + p.ancho * p.n; x++) { const big = (x - p.desde) % p.ancho === 0; s += K.l(dpX(p, x), DP.y, dpX(p, x), DP.y + (big ? 7 : 3), 'lm') + (big ? K.t(dpX(p, x), DP.y + 19, x, 's tm') : ''); }
      const pila = {};
      p.datos.forEach(d => { const j = pila[d] = (pila[d] || 0) + 1; s += K.c(dpX(p, d), DP.y - 6 - (j - 1) * 9, 3.8, 'fA'); });
      s += K.c(dpX(p, v.x), DP.y - 6 - (pila[v.x] || 0) * 9, 4.6, 'fc d') + K.l(dpX(p, v.x), DP.y + 2, dpX(p, v.x), 220, 'lm d');
      return s + K.t(DP.x1 + 8, DP.y + 4, p.uni, 's tm', 'start');
    },
  });

  // 2 · Funde los intervalos (ensayo, predice y mira): el histograma pasa a intervalos del doble de ancho. Se predice con
  // tres marcos la altura de cada barra nueva; al correr, las barras vecinas se montan una sobre otra.
  const FI = { x0: 50, base: 206, u: 10 };
  const fiSuma = (p, i) => p.h[2 * i] + p.h[2 * i + 1];
  XG.ensayo('funde-intervalos', {
    guia: [['drag', 'Sube cada marco a la altura que crees que tendrá la barra nueva y toca ▶: las barras se juntan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice la altura de las tres barras nuevas y júntalas.', alto: () => 250, ms: 2600, intentos: 2,
    lanza: () => [318, 28],
    ini: () => ({ n0: 0, n1: 0, n2: 0 }),
    asas: p => [0, 1, 2].map(i => ({ k: `n${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [FI.x0 + 40 * (2 * i + 1), FI.base - v[`n${i}`] * FI.u], de: (x, y) => (FI.base - y) / FI.u })),
    logra: (v, p) => [0, 1, 2].every(i => v[`n${i}`] === fiSuma(p, i)),
    resultado: (v, p) => { const b = [0, 1, 2].filter(i => v[`n${i}`] === fiSuma(p, i)).length; return b === 3 ? 'Los tres marcos quedaron justos.' : `Quedaron justos ${b} de los 3 marcos.`; },
    sol: p => ({ n0: fiSuma(p, 0), n1: fiSuma(p, 1), n2: fiSuma(p, 2) }),
    texto: p => [0, 1, 2].map(i => fiSuma(p, i)).join(', '),
    aviso: () => 'Una barra nueva cubre el tramo de dos barras viejas vecinas: los datos no cambian, solo se juntan.',
    bien: (v, p) => [0, 1, 2].map(i => `${p.h[2 * i]} + ${p.h[2 * i + 1]} = ${fiSuma(p, i)}`).join('; ') + '. Con el doble de ancho, cada barra suma dos vecinas.',
    lee: (v, p) => `$${[0, 1, 2].map(i => `[${p.desde + i * 2 * p.ancho},\\ ${p.desde + (i + 1) * 2 * p.ancho}):\\ ${v[`n${i}`]}`).join('\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const u = ease(t / 0.7);
      let s = K.t(170, 22, `de ${p.ancho} ${p.uni} a ${2 * p.ancho} ${p.uni}`, 's tm') + K.l(30, FI.base, 310, FI.base, 'lm');
      for (let i = 0; i <= 6; i++) s += K.l(FI.x0 + 40 * i, FI.base, FI.x0 + 40 * i, FI.base + (i % 2 ? 4 : 8), 'lm') + K.t(FI.x0 + 40 * i, FI.base + 20, p.desde + i * p.ancho, i % 2 ? 's tm' : 's');
      p.h.forEach((h, i) => {
        const izq = i % 2 === 0, x = FI.x0 + 40 * i - (izq ? 0 : 40 * u), y = FI.base - h * FI.u - (izq ? 0 : p.h[i - 1] * FI.u * u);
        s += K.r(x, y, 40, h * FI.u, t >= 0.7 ? 'fa' : 'fc', 0) + (t === 0 ? K.t(x + 20, y - 4, h, 's tm') : '');
      });
      (mem.rastros || []).forEach(r => { [0, 1, 2].forEach(i => { const y = FI.base - r.v[`n${i}`] * FI.u; s += K.l(FI.x0 + 80 * i + 4, y, FI.x0 + 80 * i + 76, y, 'lf rastro'); }); });
      [0, 1, 2].forEach(i => {
        const h = v[`n${i}`], ok = h === fiSuma(p, i);
        s += K.r(FI.x0 + 80 * i + 2, FI.base - h * FI.u, 76, h * FI.u, t >= 0.7 ? (ok ? 'bien' : 'mal') : 'fn d', 0);
        if (t === 0) s += K.t(FI.x0 + 80 * i + 62, FI.base - h * FI.u - 4, h, 's ta');
      });
      return s;
    },
  });

  // 3 · El ancho justo (ensayo): los tiempos vienen de dos grupos. Se escoge el ancho de los intervalos: con poco ancho hay
  // muchas barras; con mucho, las dos montañas se funden. Se busca el más ancho que todavía muestra los dos grupos.
  const AJ = { x0: 30, x1: 312, y: 168, min: 20, max: 46 };
  const ajX = x => rx(AJ, x);
  const ajBarras = (p, w) => { const nb = Math.floor((Math.max(...p.datos) - p.desde) / w) + 1; return Array.from({ length: nb }, (_, k) => p.datos.filter(x => x >= p.desde + k * w && x < p.desde + (k + 1) * w).length); };
  const ajPicos = h => { const c = h.filter((x, i) => i === 0 || x !== h[i - 1]); let n = 0; for (let i = 0; i < c.length; i++) { const l = i ? c[i - 1] : -1, r = i < c.length - 1 ? c[i + 1] : -1; if (c[i] > l && c[i] > r) n++; } return n; };
  const ajMejor = p => { let m = 0; for (let w = p.wmin; w <= p.wmax; w++) if (ajPicos(ajBarras(p, w)) >= 2) m = w; return m; };
  XG.ensayo('ancho-justo', {
    guia: [['drag', 'Corre el primer corte para escoger el ancho y toca ▶: los tiempos caen en sus barras.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el ancho de los intervalos y arma el histograma.', alto: () => 236, ms: 2400,
    lanza: () => [318, 26],
    ini: p => ({ w: p.wmin }),
    asas: p => [{ k: 'w', min: p.wmin, max: p.wmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ajX(p.desde + v.w), 212], de: x => dx(AJ, x) - p.desde }],
    logra: (v, p) => v.w === ajMejor(p),
    resultado: (v, p) => { const h = ajBarras(p, v.w), m = ajPicos(h); return `Con ancho ${v.w} salieron ${h.length} barras y ${m >= 2 ? 'se ven las dos montañas' : 'las dos montañas se fundieron en una'}.${m >= 2 && v.w < ajMejor(p) ? ' Aún cabe un ancho mayor.' : ''}`; },
    sol: p => ({ w: ajMejor(p) }),
    texto: p => `ancho de ${ajMejor(p)} ${p.uni}`,
    aviso: () => 'Con intervalos angostos hay muchas barras y la forma se ve rota; si son demasiado anchos, un intervalo se traga el hueco entre los dos grupos.',
    bien: (v, p) => `Con ${v.w} ${p.uni} quedan ${ajBarras(p, v.w).join(', ')}: dos montañas y un valle. Un ancho más y el valle desaparece.`,
    lee: (v, p) => `$\\text{ancho } ${v.w}\\ \\text{${p.uni}}$`,
    dib(v, K, p, t, mem) {
      const h = ajBarras(p, v.w), u = ease(t / 0.75), bu = 9;
      let s = K.t(150, 20, `${p.datos.length} tiempos de la carrera`, 's tm') + K.l(AJ.x0, AJ.y, AJ.x1, AJ.y, 'lm');
      for (let x = AJ.min; x <= AJ.max; x += 2) s += K.l(ajX(x), AJ.y, ajX(x), AJ.y + 4, 'lm') + ((x - AJ.min) % 6 === 0 ? K.t(ajX(x), AJ.y + 17, x, 's tm') : '');
      for (let c = p.desde; c <= AJ.max; c += v.w) s += K.l(ajX(c), 34, ajX(c), AJ.y, 'lr');
      (mem.rastros || []).forEach(r => { s += K.l(ajX(p.desde + r.v.w), AJ.y + 22, ajX(p.desde + r.v.w), AJ.y + 30, 'lf rastro'); });
      const pila = {}, alt = Array(h.length).fill(0);
      p.datos.forEach(d => {
        const j = pila[d] = (pila[d] || 0) + 1, b = Math.floor((d - p.desde) / v.w), k = alt[b]++;
        const x0 = ajX(d), y0 = 140 - (j - 1) * 8, x1 = ajX(p.desde + b * v.w + v.w / 2), y1 = AJ.y - 5 - k * bu;
        s += t === 0 ? K.c(x0, y0, 3.4, 'fA') : K.r(x0 + (x1 - x0) * u - 5, y0 + (y1 - y0) * u - 4, 10, 8, 'fA', 1);
      });
      if (t >= 0.75) h.forEach((q, i) => { s += K.r(ajX(p.desde + i * v.w), AJ.y - q * bu, ajX(p.desde + (i + 1) * v.w) - ajX(p.desde + i * v.w), q * bu, 'fa', 0); });
      return s + K.t(AJ.x1, AJ.y + 17, p.uni, 's tm', 'end');
    },
  });

  // 4 · Lo que el histograma calla (tacto): un corte cae dentro de una barra; se corre la franja con lo menos y lo más
  // que pueden ser. Al comprobar, los datos escondidos de esa barra se ven a un lado y a otro.
  const CH = { x0: 40, x1: 220, base: 190, u: 11, rx: 280, ry0: 200, ry1: 40 };
  const chY = (p, c) => CH.ry0 - c / p.max * (CH.ry0 - CH.ry1);
  const chLim = p => { const j = p.bordes.findIndex((b, i) => p.corte > b && p.corte < p.bordes[i + 1]); return { j, lo: suma(p.h.slice(0, j)), hi: suma(p.h.slice(0, j + 1)) }; };
  XG.tacto('cota-histograma', {
    guia: [['drag', 'Corre los dos extremos de la franja: lo menos y lo más que pueden ser.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre lo menos y lo más de la franja.', alto: () => 240,
    ini: p => ({ lo: 0, hi: p.max }),
    asas: p => [['lo', CH.rx - 16], ['hi', CH.rx + 16]].map(([k, x]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, limita: v => v.lo <= v.hi, en: v => [x, chY(p, v[k])], de: (px, py) => (CH.ry0 - py) / (CH.ry0 - CH.ry1) * p.max })),
    ok: (v, p) => { const L = chLim(p); return v.lo === L.lo && v.hi === L.hi; },
    sol: p => { const L = chLim(p); return { lo: L.lo, hi: L.hi }; },
    texto: p => { const L = chLim(p); return `de ${L.lo} a ${L.hi}`; },
    aviso: (v, p) => (v.lo !== chLim(p).lo ? `Lo menos: cuenta solo las barras que quedan enteras antes de ${p.corte}.` : `Lo más: la barra que corta el ${p.corte} podría tener todos sus datos antes del corte.`),
    bien: (v, p) => { const L = chLim(p), a = p.bordes[L.j], b = p.bordes[L.j + 1]; return `Seguro: ${L.lo}. La barra [${a}, ${b}) tiene ${p.h[L.j]} y pueden caer de 0 a ${p.h[L.j]} antes de ${p.corte}: de ${L.lo} a ${L.hi}.`; },
    vivo: v => `Tu franja va de ${v.lo} a ${v.hi}.`,
    lee: v => `$${v.lo} \\le \\text{cuántos} \\le ${v.hi}$`,
    dib(v, K, p, f) {
      const n = p.h.length, bw = (CH.x1 - CH.x0) / n, X = x => CH.x0 + (x - p.bordes[0]) / (p.bordes[n] - p.bordes[0]) * (CH.x1 - CH.x0), L = chLim(p);
      let s = K.l(CH.x0 - 6, CH.base, CH.x1 + 6, CH.base, 'lm');
      p.h.forEach((h, i) => { s += K.r(CH.x0 + i * bw, CH.base - h * CH.u, bw, h * CH.u, i === L.j ? 'fg' : 'fa', 0) + K.t(CH.x0 + i * bw + bw / 2, CH.base - h * CH.u - 5, h, 's'); });
      p.bordes.forEach(b => { s += K.t(X(b), CH.base + 16, b, 's tm'); });
      s += K.l(X(p.corte), 40, X(p.corte), CH.base + 4, 'lf d') + K.t(X(p.corte), 34, `${p.corte} ${p.uni}`, 's tf');
      s += K.t(CH.x0 - 20, 18, `¿cuántos ${p.que} ${p.corte} ${p.uni}?`, 's tm', 'start');
      if (f > 0) {
        const x0 = CH.x0 + L.j * bw;
        let q = '';
        for (let k = 0; k < p.h[L.j]; k++) { const yy = CH.base - 8 - Math.floor(k / 3) * 9; q += K.c(x0 + 6 + (k % 3) * 6, yy, 2.6, 'fk') + K.c(x0 + bw - 18 + (k % 3) * 6, yy, 2.6, 'fM'); }
        s += K.f(f, q + K.t(x0 + bw / 2, CH.base - p.h[L.j] * CH.u - 18, '¿dónde?', 's tg'));
      }
      s += K.l(CH.rx, CH.ry0, CH.rx, CH.ry1, 'lm gr');
      for (let c = 0; c <= p.max; c++) s += K.l(CH.rx - (c % 5 ? 3 : 6), chY(p, c), CH.rx + (c % 5 ? 3 : 6), chY(p, c), 'lm') + (c % 5 === 0 ? K.t(CH.rx + 32, chY(p, c) + 4, c, 's tm', 'start') : '');
      s += K.r(CH.rx - 5, chY(p, v.hi), 10, chY(p, v.lo) - chY(p, v.hi), 'fA', 2);
      if (f > 0) s += K.f(f, K.r(CH.rx - 3, chY(p, L.hi), 6, chY(p, L.lo) - chY(p, L.hi), 'bien', 2));
      return s;
    },
  });

  // 5 · La lupa de los tramos (ensayo): la gráfica de líneas de las semanas. Se pone la lupa sobre un tramo y se marca
  // cuánto subió; al correr, la lupa mide de verdad ese tramo.
  const LT = { x: i => 72 + i * 34, y: v => 178 - (v - 10) * 4, ry: 238, rx0: 60, rx1: 300 };
  const ltSube = p => p.val.slice(1).map((x, i) => x - p.val[i]);
  const ltMax = p => { const d = ltSube(p); return { k: d.indexOf(Math.max(...d)), m: Math.max(...d) }; };
  XG.ensayo('lupa-tramos', {
    guia: [['drag', 'Pon la lupa sobre un tramo, marca en la regla cuánto subió y toca ▶: la lupa lo mide.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la lupa sobre un tramo y marca cuánto subió.', alto: () => 262, ms: 2200,
    lanza: () => [318, 26],
    ini: () => ({ k: 0, m: 0 }),
    asas: p => [
      { k: 'k', min: 0, max: p.val.length - 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LT.x(v.k + 0.5), 207], de: x => (x - 72) / 34 - 0.5 },
      asaRiel('m', { x0: LT.rx0, x1: LT.rx1, y: LT.ry, min: 0, max: p.max, paso: 1 })],
    logra: (v, p) => { const M = ltMax(p); return v.k === M.k && v.m === M.m; },
    resultado: (v, p) => { const r = ltSube(p)[v.k]; return `En ese tramo ${r > 0 ? `subió ${r}` : r < 0 ? `bajó ${-r}` : 'no cambió'}; tu regla marcaba ${v.m}.${r === ltMax(p).m ? '' : ' Hay un tramo que sube más.'}`; },
    sol: p => ltMax(p),
    texto: p => { const M = ltMax(p); return `de la semana ${M.k + 1} a la ${M.k + 2}: subió ${M.m}`; },
    aviso: () => 'Lo que sube un tramo es el valor de llegada menos el de salida. El punto más alto no es lo mismo que la mayor subida.',
    bien: (v, p) => { const M = ltMax(p); return `De ${p.val[M.k]} a ${p.val[M.k + 1]}: sube ${M.m}, más que cualquier otro tramo. El punto más alto, ${Math.max(...p.val)}, no es donde más sube.`; },
    lee: v => `$\\text{subió } ${v.m}$`,
    dib(v, K, p, t, mem) {
      const R = { x0: LT.rx0, x1: LT.rx1, min: 0, max: p.max };
      let s = '';
      for (let g = 10; g <= 40; g += 5) s += K.l(30, LT.y(g), 316, LT.y(g), 'ls') + (g % 10 === 0 ? K.t(26, LT.y(g) + 4, g, 's tm', 'end') : '');
      s += K.pl(p.val.map((x, i) => [LT.x(i), LT.y(x)]), 'la gr');
      p.val.forEach((x, i) => { s += K.c(LT.x(i), LT.y(x), 3.6, 'fA') + K.t(LT.x(i), LT.y(x) - 9, x, 's') + K.t(LT.x(i), 196, i + 1, 's tm'); });
      s += K.t(10, 196, p.et, 's tm', 'start');
      (mem.rastros || []).forEach(r => { const q = Math.round(r.v.k); s += K.c(LT.x(q + 0.5), (LT.y(p.val[q]) + LT.y(p.val[q + 1])) / 2, 15, 'fn rastro'); });
      const kk = Math.round(v.k), cx = LT.x(v.k + 0.5), cy = (LT.y(p.val[kk]) + LT.y(p.val[kk + 1])) / 2;
      s += K.c(cx, cy, 17, 'fn') + K.l(cx + 12, cy + 12, cx + 20, cy + 22, 'lm gr') + K.l(cx, 186, cx, 200, 'lm d');
      s += riel(K, { ...R, y: LT.ry, paso: 1 }) + K.t(LT.rx0, LT.ry - 10, 'cuánto subió', 's tm', 'start');
      for (let q = 0; q <= p.max; q += 4) s += K.t(rx(R, q), LT.ry + 17, q, 's tm');
      if (t > 0) {
        const a = p.val[kk], r = p.val[kk + 1] - a, u = ease(t / 0.6);
        s += K.ar(LT.x(kk + 1) + 8, LT.y(a), LT.x(v.k + 1) + 8, LT.y(a + r * u), r >= 0 ? 'lo gr' : 'lf gr');
        if (t >= 0.6 && r > 0) s += K.r(LT.rx0, LT.ry - 5, rx(R, Math.min(r, p.max)) - LT.rx0, 10, r === v.m ? 'bien' : 'mal', 2);
      }
      return s;
    },
  });

  // 6 · La última semana (tacto, con varias respuestas): se pone el punto de la semana nueva para que sea la mayor subida
  // de todas sin pasar de un tope. Las subidas se escriben al comprobar.
  const US = { x: i => 40 + i * 52, y: v => 200 - v * 8 / 3 };
  XG.tacto('ultima-semana', {
    guia: [['drag', 'Sube o baja el punto de la última semana; al comprobar se escriben las subidas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el punto de la última semana.', alto: () => 232,
    ini: p => ({ v: p.val[p.val.length - 1] }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [US.x(p.val.length), US.y(v.v)], de: (x, y) => (200 - y) * 3 / 8 }],
    ok: (v, p) => v.v - p.val[p.val.length - 1] > Math.max(...ltSube(p)) && v.v <= p.tope,
    sol: p => ({ v: p.sol }),
    texto: p => `más de ${p.val[p.val.length - 1] + Math.max(...ltSube(p))} y hasta ${p.tope} km`,
    aviso: (v, p) => (v.v > p.tope ? `Se pasa del tope de ${p.tope}.` : `La subida de la semana ${p.val.length + 1} sería ${N(v.v - p.val[p.val.length - 1])}; ya hubo una subida de ${Math.max(...ltSube(p))}.`),
    bien: (v, p) => `Sube ${v.v - p.val[p.val.length - 1]} desde ${p.val[p.val.length - 1]}: más que cualquier otra semana, y no pasa de ${p.tope}.`,
    vivo: (v, p) => `Semana ${p.val.length + 1}: ${v.v} km.`,
    lee: v => `$${v.v}\\ \\text{km}$`,
    dib(v, K, p, f) {
      let s = '';
      for (let g = 0; g <= p.max; g += 10) s += K.l(30, US.y(g), 320, US.y(g), 'ls') + K.t(26, US.y(g) + 4, g, 's tm', 'end');
      s += K.l(30, US.y(p.tope), 320, US.y(p.tope), 'lf d') + K.t(320, US.y(p.tope) - 5, `tope ${p.tope}`, 's tf', 'end');
      const pts = [...p.val, v.v];
      s += K.pl(pts.map((x, i) => [US.x(i), US.y(x)]), 'la gr');
      pts.forEach((x, i) => { s += K.c(US.x(i), US.y(x), 3.6, 'fA') + (i < p.val.length ? K.t(US.x(i), US.y(x) - 9, x, 's') : '') + K.t(US.x(i), 218, `sem ${i + 1}`, 's tm'); });
      if (f > 0) s += K.f(f, pts.slice(1).map((x, i) => { const d = x - pts[i]; return K.t(US.x(i + 0.5), Math.max(US.y(x), US.y(pts[i])) + 16, d > 0 ? `+${d}` : N(d), i === pts.length - 2 ? 's tg' : 's tm'); }).join(''));
      return s;
    },
  });

  // 7 · ¿En qué barra cae? (suelta): un tiempo cae justo en un borde; según el corchete o el paréntesis, va en una barra o
  // en la otra. Se lleva la bola sobre una barra y, al soltarla, cae.
  const CB = { x: i => 74 + i * 48, base: 200 };
  const cbInt = (t, i) => (t.izq ? `[${t.bordes[i]}, ${t.bordes[i + 1]})` : `(${t.bordes[i]}, ${t.bordes[i + 1]}]`);
  const cbMeta = t => t.bordes.slice(0, -1).findIndex((a, i) => (t.izq ? t.dato >= a && t.dato < t.bordes[i + 1] : t.dato > a && t.dato <= t.bordes[i + 1]));
  const bola = (x, y, txt) => `<g class="xp-tok"><circle cx="${n2(x)}" cy="${n2(y)}" r="16"/><text x="${n2(x)}" y="${n2(y + 4)}" style="font-size:11px">${txt}</text></g>`;
  XG.suelta('cae-en-barra', {
    guia: [['drag', 'Lleva la bola sobre la barra donde va ese tiempo y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1400,
    asa: t => ({ min: 0, max: 5, paso: 1, ini: 5, en: x => [CB.x(x), 52], de: px => (px - 74) / 48, cara: (px, py) => bola(px, py, t.dato) }),
    meta: t => cbMeta(t),
    falla: (t, x) => {
      if (x > 4) return 'La bola no cayó en ninguna barra.';
      const a = t.bordes[x], b = t.bordes[x + 1];
      if ((t.dato === a && !t.izq) || (t.dato === b && t.izq)) return `El ${t.dato} es un borde que ${cbInt(t, x)} deja afuera: el paréntesis no lo incluye.`;
      return `El ${t.dato} no está entre ${a} y ${b}.`;
    },
    cuenta: t => `$${t.dato} \\in ${cbInt(t, cbMeta(t)).replace(', ', ',\\ ')}$`,
    dib(t, x, K, p, f) {
      let s = K.l(40, CB.base, 312, CB.base, 'lm') + K.t(40, 20, `tiempos en ${p.uni}`, 's tm', 'start');
      t.h.forEach((h, i) => {
        s += K.r(CB.x(i) - 22, CB.base - h * 14, 44, h * 14, 'fa', 0) + (f >= 0.7 && i === x ? K.r(CB.x(i) - 22, CB.base - (h + 1) * 14, 44, 14, 'fA', 0) : '');
        s += K.t(CB.x(i), CB.base + 16, cbInt(t, i), 's tm');
      });
      s += K.r(300, 70, 28, 6, 'fz', 2) + K.l(314, 76, 314, 92, 'lm');
      if (f > 0 && f < 0.7) { const j = Math.min(4, x), y = 52 + (CB.base - t.h[j] * 14 - 18 - 52) * ease(f / 0.7); s += bola(CB.x(x), y, t.dato); }
      return s;
    },
  });

  // ═════════════ Lección 3 · la sala de redacción ═════════════

  // 1 · Estira al cien (ensayo, predice y mira): dos barras de cantidades de distinto tamaño. Se predice el corte de las
  // barras del 100 %; al correr, las barras de cantidades se estiran hasta el mismo alto.
  const EC = { base: 210, top: 60, fx: [190, 262], cu: 1.6 };
  const ecPc = g => 100 * g[1] / g[2];
  XG.ensayo('estira-al-cien', {
    guia: [['drag', 'Sube el corte de cada barra del 100 % adonde crees que quedará y toca ▶: las barras se estiran.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice los cortes de las barras del cien por ciento.', alto: () => 240, ms: 2400, intentos: 2,
    lanza: () => [318, 26],
    ini: () => ({ c0: 0, c1: 0 }),
    asas: p => [0, 1].map(i => ({ k: `c${i}`, min: 0, max: 100, paso: 5, cara: XG.asa.v, en: v => [EC.fx[i] + 22, EC.base - v[`c${i}`] * 1.5], de: (x, y) => (EC.base - y) / 1.5 })),
    logra: (v, p) => p.g.every((g, i) => v[`c${i}`] === ecPc(g)),
    resultado: (v, p) => { const b = p.g.filter((g, i) => v[`c${i}`] === ecPc(g)).length; return b === 2 ? 'Los dos cortes quedaron justos.' : `Quedó justo ${b} de los 2 cortes.`; },
    sol: p => ({ c0: ecPc(p.g[0]), c1: ecPc(p.g[1]) }),
    texto: p => p.g.map(g => `${g[0]}: ${ecPc(g)} %`).join(', '),
    aviso: (v, p) => `Cada barra del 100 % mide su sede contra su propio total: divide los que ${p.que} entre el total de esa sede.`,
    bien: (v, p) => p.g.map(g => `${g[0]}: ${g[1]} de ${g[2]} = ${ecPc(g)} %`).join('. ') + '. Más personas no siempre es una parte mayor.',
    lee: (v, p) => `$\\text{${p.g[0][0]}: } ${v.c0}\\,\\% \\qquad \\text{${p.g[1][0]}: } ${v.c1}\\,\\%$`,
    dib(v, K, p, t, mem) {
      const u = ease(t / 0.65);
      let s = K.l(24, EC.base, 316, EC.base, 'lm') + K.t(70, 22, 'cantidades', 's tm') + K.t(240, 22, 'del 100 %', 's tm');
      p.g.forEach((g, i) => {
        const x0 = 40 + i * 60, H = g[2] * EC.cu, h = g[1] * EC.cu, x = x0 + (EC.fx[i] + 2 - x0) * u, sc = 1 + ((EC.base - EC.top) / H - 1) * u;
        s += K.r(x, EC.base - H * sc, 40, H * sc, 'fc', 2) + K.r(x, EC.base - h * sc, 40, h * sc, 'fa', 2);
        if (t === 0) s += K.t(x0 + 20, EC.base - H - 6, g[2], 's') + K.t(x0 + 20, EC.base - h / 2 + 4, g[1], 's ta') + K.t(x0 + 20, EC.base + 16, g[0], 's tm');
        s += K.r(EC.fx[i], EC.top, 44, EC.base - EC.top, 'fn d', 2) + K.t(EC.fx[i] + 22, EC.base + 16, g[0], 's tm');
        (mem.rastros || []).forEach(r => { const y = EC.base - r.v[`c${i}`] * 1.5; s += K.l(EC.fx[i], y, EC.fx[i] + 44, y, 'lf rastro'); });
        const y = EC.base - v[`c${i}`] * 1.5, ok = v[`c${i}`] === ecPc(g);
        s += K.l(EC.fx[i] - 4, y, EC.fx[i] + 48, y, t >= 0.65 ? (ok ? 'lo gr' : 'lf gr') : 'la gr');
      });
      return s + K.t(184, EC.top + 4, '100 %', 's tm', 'end') + K.t(184, EC.base, '0 %', 's tm', 'end');
    },
  });

  // 2 · El eje cortado (tacto, repara la escena): el periódico cortó el eje y una barra parece varias veces otra. Se corre
  // el comienzo y el tope del eje; las barras reaccionan en vivo.
  const EJ = { top: 34, base: 176, R1: { x0: 92, x1: 300, y: 214, min: 0, max: 100, paso: 20 }, R2: { x0: 92, x1: 300, y: 252, min: 100, max: 300, paso: 20 } };
  const ejTope = p => Math.ceil(Math.max(...p.val) / 20) * 20;
  XG.tacto('eje-cortado', {
    guia: [['drag', 'Corre dónde empieza y dónde termina el eje; las barras cambian en vivo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Repara el comienzo y el tope del eje.', alto: () => 272,
    ini: () => ({ b: 100, t: 300 }),
    asas: () => [asaRiel('b', EJ.R1, { limita: v => v.t > v.b }), asaRiel('t', EJ.R2, { limita: v => v.t > v.b })],
    ok: (v, p) => v.b === 0 && v.t === ejTope(p),
    sol: p => ({ b: 0, t: ejTope(p) }),
    texto: p => `eje de 0 a ${ejTope(p)}`,
    aviso: (v, p) => (v.b !== 0 ? `Con el eje desde ${v.b}, la barra de ${p.nom[2]} parece muchas veces la de ${p.nom[0]}: en barras, la altura entera es el dato, desde cero.`
      : v.t < Math.max(...p.val) ? `La barra de ${p.nom[2]} se sale del tope.` : 'Cabe, pero sobra espacio arriba: busca el tope más bajo, de 20 en 20, que alcance todas las barras.'),
    bien: (v, p) => `Desde 0, la barra de ${p.nom[2]} mide ${N(p.val[2] / p.val[0])} veces la de ${p.nom[0]}, como los datos; ${ejTope(p)} es el primer tope de 20 en 20 que la contiene.`,
    vivo: v => `El eje va de ${v.b} a ${v.t}.`,
    lee: v => `$${v.b} \\to ${v.t}$`,
    dib(v, K, p, f) {
      const H = EJ.base - EJ.top, Y = q => EJ.base - (q - v.b) / (v.t - v.b) * H, salto = (v.t - v.b) / 20 > 8 ? 40 : 20;
      let s = K.l(64, EJ.top, 64, EJ.base, 'lm') + K.l(64, EJ.base, 310, EJ.base, 'lm');
      for (let q = v.b; q <= v.t; q += salto) s += K.l(60, Y(q), 310, Y(q), 'ls') + K.t(56, Y(q) + 4, q, 's tm', 'end');
      p.val.forEach((q, i) => {
        const x = 96 + i * 72, yt = Math.max(EJ.top - 10, Y(q));
        s += K.r(x, yt, 46, EJ.base - yt, 'fa', 0) + (Y(q) < EJ.top - 10 ? K.t(x + 23, EJ.top - 14, '↑ se sale', 's tf') : '');
        s += K.t(x + 23, EJ.base + 16, p.nom[i], 's');
      });
      if (v.b > 0) s += K.pl([[58, EJ.base - 6], [64, EJ.base - 10], [70, EJ.base - 2]], 'lf');
      s += riel(K, EJ.R1, 'empieza en') + riel(K, EJ.R2, 'tope');
      if (f > 0) {
        const ver = Math.max(0, EJ.base - Y(p.val[2])) / Math.max(1, EJ.base - Y(p.val[0]));
        s += K.f(f, K.r(140, 6, 180, 34, 'fc', 6) + K.t(230, 20, `${p.nom[2]} parece ${N(ver)} veces ${p.nom[0]}`, 's') + K.t(230, 34, `y es ${N(p.val[2] / p.val[0])} veces`, 's ta'));
      }
      return s;
    },
  });

  // 3 · La torta al revés (tacto, reconstruye la causa): se ven los ángulos de la torta y una sola cantidad; se arman las
  // otras columnas de personas.
  const TR = { c: [90, 116], r: 58, x: [190, 240, 290], base: 206, u: 4 };
  const trTotal = p => p.k * 360 / p.sec[p.fijo][1];
  const trLibres = p => [0, 1, 2].filter(i => i !== p.fijo);
  XG.tacto('torta-al-reves', {
    guia: [['drag', 'Sube o baja las columnas que faltan; al comprobar se comparan con la torta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las columnas que faltan.', alto: () => 240,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => trLibres(p).map((i, j) => ({ k: 'ab'[j], min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TR.x[i], TR.base - v['ab'[j]] * TR.u - 12], de: (x, y) => (TR.base - 12 - y) / TR.u })),
    ok: (v, p) => trLibres(p).every((i, j) => v['ab'[j]] === trTotal(p) * p.sec[i][1] / 360),
    sol: p => Object.fromEntries(trLibres(p).map((i, j) => ['ab'[j], trTotal(p) * p.sec[i][1] / 360])),
    texto: p => p.sec.map(s => `${s[0]}: ${trTotal(p) * s[1] / 360}`).join(', '),
    aviso: (v, p) => `En la torta, ${p.sec[p.fijo][0]} ocupa ${p.sec[p.fijo][1]}° de 360°: esa misma parte del total son ${p.k} personas. Halla primero el total.`,
    bien: (v, p) => { const T = trTotal(p); return `${p.sec[p.fijo][1]}° de 360° es ${p.k} de ${T}. ${p.sec.filter((s, i) => i !== p.fijo).map(s => `${s[0]}: ${s[1]}° son ${T * s[1] / 360}`).join('; ')}.`; },
    vivo: (v, p) => `En las columnas hay ${v.a + v.b + p.k} personas.`,
    lee: (v, p) => `$${v.a} + ${p.k} + ${v.b} = ${v.a + v.b + p.k}$`,
    dib(v, K, p, f) {
      const [cx, cy] = TR.c;
      let a0 = 90, s = '';
      p.sec.forEach((q, i) => {
        s += K.sec(cx, cy, TR.r, a0 - q[1], a0, COL[i]);
        const m = K.at(cx, cy, TR.r * 0.6, a0 - q[1] / 2); s += K.t(m[0], m[1] + 4, `${q[1]}°`, 's');
        const e = K.at(cx, cy, TR.r + 16, a0 - q[1] / 2); s += K.t(e[0], e[1] + 4, q[0], `s ${TCOL[i]}`);
        a0 -= q[1];
      });
      for (let g = 0; g < 360; g += 30) { const [x1, y1] = K.at(cx, cy, TR.r, g), [x2, y2] = K.at(cx, cy, TR.r + 4, g); s += K.l(x1, y1, x2, y2, 'lm'); }
      const cnt = [0, 0, 0];
      cnt[p.fijo] = p.k; trLibres(p).forEach((i, j) => { cnt[i] = v['ab'[j]]; });
      s += K.l(170, TR.base, 316, TR.base, 'lm');
      cnt.forEach((c, i) => {
        for (let j = 0; j < c; j++) s += K.r(TR.x[i] - 14, TR.base - (j + 1) * TR.u + 0.6, 28, TR.u - 1.2, COL[i], 0);
        s += K.t(TR.x[i], TR.base + 16, p.sec[i][0], 's tm') + K.t(TR.x[i] + 17, TR.base - c * TR.u - 2, c, `s ${TCOL[i]}`, 'start');
      });
      if (f > 0) { const T = suma(cnt) || 1; s += K.f(f, cnt.map((c, i) => K.t(TR.x[i], TR.base + 30, `${N(c / T * 360)}°`, Math.abs(c / T * 360 - p.sec[i][1]) < 1e-6 ? 's to' : 's tf')).join('')); }
      return s;
    },
  });

  // 4 · El titular (ensayo, contraejemplo): los porcentajes de la gráfica no cambian; se corre el tamaño de la otra sede
  // hasta que, con esos mismos porcentajes, el titular quede falso. Al correr, la gente que recicla sale de cada patio.
  const TP = { x0: 96, b: 18, R: { x0: 96, x1: 312, y: 192, min: 50, max: 600, paso: 50 } };
  const tpCuenta = (p, S) => [p.a[1] * p.a[2] / 100, S * p.b[1] / 100];
  XG.ensayo('titular-personas', {
    guia: [['drag', 'Corre el tamaño del patio de la otra sede y toca ▶: sale la gente que recicla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre el tamaño de la otra sede y cuenta quiénes reciclan.', alto: () => 250, ms: 2400,
    lanza: () => [318, 26],
    ini: () => ({ S: 50 }),
    asas: () => [asaRiel('S', TP.R)],
    logra: (v, p) => { const [a, b] = tpCuenta(p, v.S); return b > a && tpCuenta(p, v.S - TP.R.paso)[1] <= a && v.S <= p.tope; },   // el menor tamaño que lo deja falso
    resultado: (v, p) => { const [a, b] = tpCuenta(p, v.S); return `Con ${v.S} en ${p.b[0]} reciclan ${b}; en ${p.a[0]}, ${a}.${v.S > p.tope ? ` Pero ${p.b[0]} pasó de ${p.tope}.` : b > a && tpCuenta(p, v.S - TP.R.paso)[1] > a ? ' Falso, pero con menos ya bastaba.' : ''}`; },
    sol: p => { let S = TP.R.min; while (tpCuenta(p, S)[1] <= tpCuenta(p, S)[0]) S += TP.R.paso; return { S }; },
    texto: p => { let S = TP.R.min; while (tpCuenta(p, S)[1] <= tpCuenta(p, S)[0]) S += TP.R.paso; return `${p.b[0]} con ${S} estudiantes`; },
    aviso: (v, p) => `Los porcentajes no cambian; cambia de cuántas personas es cada parte. Busca cuántos estudiantes necesita ${p.b[0]} para que su ${p.b[1]} % supere al ${p.a[2]} % de ${p.a[1]}.`,
    bien: (v, p) => { const [a, b] = tpCuenta(p, v.S); return `Con ${v.S}, el ${p.b[1]} % son ${b}, más que los ${a} de ${p.a[0]}: la parte es menor, pero las personas son más.`; },
    lee: (v, p) => `$${p.b[1] / 100} \\cdot ${v.S} = ${tpCuenta(p, v.S)[1]}$`,
    dib(v, K, p, t, mem) {
      const [ca, cb] = tpCuenta(p, v.S), u = ease(t / 0.6), u2 = ease((t - 0.55) / 0.4);
      let s = K.r(14, 10, 220, 76, 'fc', 6) + K.t(24, 26, p.titular, 's', 'start');
      [p.a, p.b].forEach((g, i) => {
        const pc = i ? g[1] : g[2], y = 40 + i * 22;
        s += K.t(24, y + 11, g[0], 's tm', 'start') + K.r(70, y, 120, 14, 'fc', 2) + K.r(70, y, 1.2 * pc, 14, 'fa', 2) + K.t(196, y + 11, `${pc} %`, 's', 'start');
      });
      const fila = (y, n, pc, nm) => {
        let q = K.t(14, y + 12, nm, 's tm', 'start');
        for (let b = 0; b < n / 50; b++) q += K.r(TP.x0 + b * TP.b, y, TP.b - 3, 16, 'fc', 2) + (t > 0 ? K.r(TP.x0 + b * TP.b, y, (TP.b - 3) * pc / 100 * u, 16, 'fA', 2) : '');
        return q;
      };
      s += fila(102, p.a[1], p.a[2], `${p.a[0]} ${p.a[1]}`) + fila(136, v.S, p.b[1], `${p.b[0]} ${v.S}`);
      s += K.l(rx(TP.R, p.tope) + 1, 130, rx(TP.R, p.tope) + 1, 158, 'lf d');
      (mem.rastros || []).forEach(r => { s += K.l(rx(TP.R, r.v.S), TP.R.y - 8, rx(TP.R, r.v.S), TP.R.y + 8, 'lf rastro'); });
      s += riel(K, TP.R) + K.t(rx(TP.R, p.tope), TP.R.y + 20, p.tope, 's tf');
      if (u2 > 0) {
        s += K.t(14, 228, 'reciclan', 's tm', 'start');
        s += K.r(84, 216, ca * 0.5 * u2, 9, 'fa', 2) + K.r(84, 230, cb * 0.5 * u2, 9, cb > ca ? 'bien' : 'mal', 2);
        if (t >= 1) s += K.t(90 + ca * 0.5, 224, ca, 's', 'start') + K.t(90 + cb * 0.5, 238, cb, 's', 'start');
      }
      return s;
    },
  });

  // 5 · La bolsa del dibujo (tacto, repara la escena): el periódico agrandó la bolsa en alto y en ancho a la vez. Se corre
  // la esquina hasta que el área (lo que ve el ojo) guarde la razón de los kilos.
  const BA = { x0: 130, base: 210, w: 28, h: 34 };
  const bolsa = (K, x, y, w, h, cls) => K.r(x, y + h * 0.14, w, h * 0.86, cls, Math.min(10, w / 4)) + K.p([[x + w * 0.3, y + h * 0.15], [x + w * 0.5, y], [x + w * 0.7, y + h * 0.15]], cls);
  XG.tacto('bolsa-area', {
    guia: [['drag', 'Arrastra la esquina de la bolsa grande: crece o se encoge sin deformarse.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina de la bolsa grande.', alto: () => 236,
    ini: () => ({ k: 4 }),
    asas: () => [{ k: 'k', min: 1, max: 4, paso: 0.25, cara: XG.asa.xy, en: v => [BA.x0 + BA.w * v.k, BA.base - BA.h * v.k], de: (x, y) => ((x - BA.x0) * BA.w + (BA.base - y) * BA.h) / (BA.w * BA.w + BA.h * BA.h) }],
    ok: (v, p) => Math.abs(v.k * v.k - p.b[1] / p.a[1]) < 1e-9,
    sol: p => ({ k: Math.sqrt(p.b[1] / p.a[1]) }),
    texto: p => `${Math.sqrt(p.b[1] / p.a[1])} veces más alta y más ancha`,
    aviso: (v, p) => (v.k * v.k > p.b[1] / p.a[1] ? `Así el área de ${p.b[0]} es ${N(v.k * v.k)} veces la de ${p.a[0]}: el ojo ve el área, no solo el alto.` : `Ahora el área de ${p.b[0]} es solo ${N(v.k * v.k)} veces la de ${p.a[0]}.`),
    bien: v => `${v.k} veces más alta y ${v.k} más ancha: ${v.k} · ${v.k} = ${v.k * v.k} veces el área, como los kilos.`,
    vivo: (v, p) => `${p.b[0]}: ${v.k} veces más alta y ${v.k} veces más ancha.`,
    lee: v => `$${v.k} \\times ${v.k}$`,
    dib(v, K, p, f) {
      let s = K.t(20, 22, 'reciclaje en el periódico', 's tm', 'start') + K.l(16, BA.base, 324, BA.base, 'lm');
      s += bolsa(K, 50, BA.base - BA.h, BA.w, BA.h, 'fg') + K.t(64, BA.base + 16, `${p.a[0]}: ${p.a[1]} kg`, 's');
      const W = BA.w * v.k, H = BA.h * v.k;
      s += bolsa(K, BA.x0, BA.base - H, W, H, 'fa') + K.t(BA.x0 + W / 2, BA.base + 16, `${p.b[0]}: ${p.b[1]} kg`, 's');
      if (f > 0) {
        let q = '';
        for (let i = 0; i < Math.ceil(v.k - 1e-9); i++) for (let j = 0; j < Math.ceil(v.k - 1e-9); j++) {
          const w = BA.w * Math.min(1, v.k - i), h = BA.h * Math.min(1, v.k - j);
          q += K.r(BA.x0 + i * BA.w, BA.base - j * BA.h - h, w, h, 'fn d', 0);
        }
        s += K.f(f, q + K.t(258, 54, `área: ${N(v.k * v.k)} bolsas`, 's') + K.t(258, 70, `kilos: ${p.b[1] / p.a[1]} veces`, 's ta'));
      }
      return s;
    },
  });

  // 6 · El eje estirado (tacto, repara la escena): las rayas del eje están igual de separadas pero dicen números que no
  // avanzan igual. Se corren las rayas a su sitio honesto; las barras se redibujan con el eje del estudiante.
  const EE = { x: 70, y0: 210, u: 9 };
  const eeAlto = (v, val, p) => { const t = [[0, 0], ...p.ticks.map((q, i) => [q, v[`t${i}`]]), [p.top, 20]]; for (let i = 1; i < t.length; i++) if (val <= t[i][0]) return t[i - 1][1] + (val - t[i - 1][0]) / (t[i][0] - t[i - 1][0]) * (t[i][1] - t[i - 1][1]); return 20; };
  XG.tacto('eje-estirado', {
    guia: [['drag', 'Sube o baja cada raya del eje; las barras se redibujan con tu eje.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre las rayas del eje a su sitio.', alto: () => 236,
    ini: p => Object.fromEntries(p.ticks.map((q, i) => [`t${i}`, (i + 1) * 5])),
    asas: p => p.ticks.map((q, i) => ({ k: `t${i}`, min: 1, max: 19, paso: 1, cara: XG.asa.v, limita: v => p.ticks.every((z, j) => j === 0 || v[`t${j}`] > v[`t${j - 1}`]), en: v => [EE.x, EE.y0 - v[`t${i}`] * EE.u], de: (x, y) => (EE.y0 - y) / EE.u })),
    ok: (v, p) => p.ticks.every((q, i) => v[`t${i}`] === q / p.top * 20),
    sol: p => Object.fromEntries(p.ticks.map((q, i) => [`t${i}`, q / p.top * 20])),
    texto: p => p.ticks.map(q => `${q}: a ${q}/${p.top} de la altura`).join(', '),
    aviso: (v, p) => { const i = Math.max(0, p.ticks.findIndex((q, j) => v[`t${j}`] !== q / p.top * 20)); return `La raya del ${p.ticks[i]} debe quedar a la misma parte de la altura que ${p.ticks[i]} es de ${p.top}.`; },
    bien: (v, p) => `${p.ticks.map(q => `${q} es ${q}/${p.top} de ${p.top}`).join(', ')}: cada raya a esa parte de la altura. Ahora cada barra mide lo que debe.`,
    lee: (v, p) => `$${p.ticks.map((q, i) => `${q}\\!:\\ ${v[`t${i}`]}`).join(',\\ ')}$`,
    dib(v, K, p, f) {
      let s = K.l(EE.x, EE.y0, EE.x, EE.y0 - 20 * EE.u, 'lm gr') + K.l(EE.x, EE.y0, 320, EE.y0, 'lm');
      s += K.t(EE.x - 18, EE.y0 + 4, '0', 's tm', 'end') + K.l(EE.x, EE.y0 - 20 * EE.u, 320, EE.y0 - 20 * EE.u, 'ls') + K.t(EE.x - 18, EE.y0 - 20 * EE.u + 4, p.top, 's tm', 'end');
      p.ticks.forEach((q, i) => { const y = EE.y0 - v[`t${i}`] * EE.u; s += K.l(EE.x, y, 320, y, 'ls') + K.t(EE.x - 18, y + 4, q, 's', 'end'); });
      p.val.forEach(([nm, val], i) => {
        const x = 106 + i * 54, h = eeAlto(v, val, p) * EE.u;
        s += K.r(x, EE.y0 - h, 36, h, 'fa', 0) + K.t(x + 18, EE.y0 + 16, nm, 's') + K.t(x + 18, EE.y0 - h - 5, val, 's ta');
      });
      if (f > 0) { let q = ''; for (let z = 10; z < p.top; z += 10) q += K.l(EE.x, EE.y0 - z / p.top * 20 * EE.u, EE.x + 10, EE.y0 - z / p.top * 20 * EE.u, 'lo'); s += K.f(f, q); }
      return s;
    },
  });

  // 7 · El abanico (suelta): se abre un sector de la torta arrastrando su borde por el círculo; al soltar se rellena.
  const AB = { c: [170, 120], r: 82 };
  const abMeta = t => (t.pc ? t.pc * 3.6 : t.k ? t.k / t.n * 360 : t.fr[0] / t.fr[1] * 360);
  const abPunto = g => [AB.c[0] + AB.r * Math.sin(g * Math.PI / 180), AB.c[1] - AB.r * Math.cos(g * Math.PI / 180)];
  XG.suelta('abanico-grados', {
    guia: [['drag', 'Arrastra el borde del sector alrededor del círculo y suéltalo.', { tile: '●', slot: 'ahí' }]],
    alto: 228, ms: 1500,
    asa: () => ({ min: 9, max: 351, paso: 9, ini: 9, cara: XG.asa.xy, en: x => abPunto(x), de: (px, py) => { let g = Math.atan2(px - AB.c[0], AB.c[1] - py) * 180 / Math.PI; if (g < 0) g += 360; return g; } }),
    meta: t => abMeta(t),
    falla: (t, x) => `Abriste ${x}°: es el ${N(x / 3.6)} % del círculo y se pedía el ${N(abMeta(t) / 3.6)} %.`,
    cuenta: t => '$' + (t.pc ? `${t.pc / 100} \\cdot 360^\\circ = ${abMeta(t)}^\\circ` : t.k ? `\\tfrac{${t.k}}{${t.n}} \\cdot 360^\\circ = ${abMeta(t)}^\\circ` : `\\tfrac{${t.fr[0]}}{${t.fr[1]}} \\cdot 360^\\circ = ${abMeta(t)}^\\circ`) + '$',
    dib(t, x, K, p, f) {
      const [cx, cy] = AB.c;
      let s = K.c(cx, cy, AB.r, 'fc');
      for (let g = 0; g < 360; g += 9) { const [a, b] = K.at(cx, cy, AB.r, 90 - g), [c2, d2] = K.at(cx, cy, AB.r - (g % 45 ? 4 : 9), 90 - g); s += K.l(a, b, c2, d2, 'lm'); }
      [[0, '0°'], [90, '90°'], [180, '180°'], [270, '270°']].forEach(([g, tx]) => { const [a, b] = K.at(cx, cy, AB.r + 15, 90 - g); s += K.t(a, b + 4, tx, 's tm'); });
      s += K.sec(cx, cy, AB.r, 90 - x, 90, f > 0 ? 'fA' : 'fa') + K.l(cx, cy, cx, cy - AB.r, 'lm');
      if (f > 0.5) s += K.f((f - 0.5) * 2, K.t(cx, cy + 5, `${x}°`, 'b'));
      return s;
    },
  });

  return { suma, N };
})();
;
//#archivo js/games/ma-datos.js
// Preicfes · Matemáticas · mundo icf-ma-datos: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: datos-1 la redacción del periódico «El Vigía» (Marta revisa las gráficas antes de imprimir), datos-2 el estadio
// del club juvenil (la entrenadora Paola y sus estadísticas) y datos-3 la encuestadora (Laura y los sondeos del municipio).
const MADAT = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const suma = a => a.reduce((s, x) => s + x, 0);
  const media = a => suma(a) / a.length;
  const mediana = a => { const b = [...a].sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
  const moda = a => {   // la moda única, o null si hay empate
    const c = {}; a.forEach(x => { c[x] = (c[x] || 0) + 1; });
    const mx = Math.max(...Object.values(c)), ks = Object.keys(c).filter(k => c[k] === mx);
    return ks.length === 1 && mx > 1 ? +ks[0] : null;
  };
  const DRAG = { tile: '●', slot: 'ahí' };
  // Riel horizontal de una palanca (como el tablero del taxímetro).
  const riel = (K, y, a, w, mn, mx, ps, et, val) => {
    let s = K.t(14, y + 4, et, 's tm', 'start') + K.l(a, y, a + w, y, 'lm gr');
    const n = Math.round((mx - mn) / ps);
    for (let i = 0; i <= n; i += Math.max(1, Math.round(n / 10))) s += K.l(a + i / n * w, y - 3, a + i / n * w, y + 3, 'lm');
    return s + K.t(a + w + 8, y + 4, val, 's ta', 'start');
  };
  const enR = (a, w, mn, mx, x) => a + (x - mn) / (mx - mn) * w;
  const deR = (a, w, mn, mx, px) => mn + (px - a) / w * (mx - mn);

  // ══════════════ icf-ma-datos-1 · Leer tablas y gráficas (la redacción de «El Vigía») ══════════════

  // La tinta se corrió y la gráfica perdió los números del eje. Con dos datos de la libreta del periodista se reconstruye la
  // escala: dónde empieza el eje (el piso) y cuánto vale cada raya. Al lanzar, la rotativa imprime los números.
  const RE = { base: 176, L: 22, bx: i => 64 + i * 34, a: 84, w: 150, y1: 206, y2: 228 };
  const reLee = (v, u) => v.b + v.p * u;
  const reSol = p => { const [[i, x], [j, y]] = p.saben, ui = p.barras[i][1], uj = p.barras[j][1], m = (y - x) / (uj - ui); return { b: x - m * ui, p: m }; };
  XG.ensayo('rotula-eje', {
    guia: [['drag', 'Ajusta el piso del eje y lo que vale cada raya, y toca ▶: la rotativa imprime los números.', DRAG]],
    pie: 'Reconstruye la escala del eje y lanza la rotativa.', alto: () => 244, ms: 2400,
    lanza: () => [314, 150],
    ini: p => ({ b: p.bmin, p: p.pmin }),
    asas: p => [['b', p.bmin, p.bmax, p.bpaso, RE.y1], ['p', p.pmin, p.pmax, p.ppaso, RE.y2]].map(([k, mn, mx, ps, y]) => ({ k, min: mn, max: mx, paso: ps, teclaH: true, cara: XG.asa.h, en: v => [enR(RE.a, RE.w, mn, mx, v[k]), y], de: x => deR(RE.a, RE.w, mn, mx, x) })),
    logra: (v, p) => p.saben.every(([i, x]) => casi(reLee(v, p.barras[i][1]), x)),
    resultado: (v, p) => `Con piso ${v.b} y ${v.p} por raya, ${p.saben.map(([i]) => `${p.barras[i][0]} marcaría ${r2(reLee(v, p.barras[i][1]))}`).join(' y ')}.`,
    sol: p => reSol(p), texto: p => { const s = reSol(p); return `el eje empieza en ${s.b} y cada raya vale ${s.p}`; },
    aviso: (v, p) => { const [[i, x], [j, y]] = p.saben; return `Entre ${p.barras[i][0]} y ${p.barras[j][0]} hay ${p.barras[j][1] - p.barras[i][1]} rayas y ${y - x} de diferencia: eso dice cuánto vale cada raya. Luego bájate hasta la raya de abajo.`; },
    bien: (v, p) => { const s = reSol(p); return `Cada raya vale ${s.p} y el eje no empieza en 0, sino en ${s.b}: por eso las barras se ven más distintas de lo que son.`; },
    lee: v => `$\\text{valor} = ${v.b} + ${v.p} \\cdot \\text{rayas}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(10, 10, 214, 184, 'fc', 2) + K.t(117, 26, 'VENTAS DE LA SEMANA', 's tm');
      for (let i = 0; i <= 6; i++) {
        const y = RE.base - i * RE.L;
        s += K.l(44, y, 216, y, i ? 'ls' : 'lm');
        s += t > 0 ? K.f(t, K.t(40, y + 4, r2(reLee(v, i)), 's', 'end')) : K.c(30, y, 5, 'fM rastro');
      }
      p.barras.forEach(([et, u], i) => {
        const x = RE.bx(i), top = RE.base - u * RE.L;
        s += K.r(x - 12, top, 24, RE.base - top, p.saben.some(q => q[0] === i) ? 'fg' : 'fa', 2) + K.t(x, RE.base + 14, et, 's tm');
        if (t > 0) s += K.f(t, K.t(x, top - 5, r2(reLee(v, u)), 's'));
      });
      // La libreta del periodista.
      s += K.r(232, 30, 96, 92, 'fc', 4) + K.t(280, 46, 'libreta', 's tm');
      p.saben.forEach(([i, x], k) => {
        s += K.t(240, 68 + k * 22, p.barras[i][0], 's', 'start') + K.t(320, 68 + k * 22, x, 's tg', 'end');
        if (t >= 1) s += K.r(236, 54 + k * 22, 88, 20, casi(reLee(v, p.barras[i][1]), x) ? 'bien' : 'mal', 4);
      });
      mem.rastros.forEach((r, k) => { s += K.t(280, 136 + k * 12, `${r.v.b} y ${r.v.p}`, 's tm rastro'); });
      return s + riel(K, RE.y1, RE.a, RE.w, p.bmin, p.bmax, p.bpaso, 'piso', v.b) + riel(K, RE.y2, RE.a, RE.w, p.pmin, p.pmax, p.ppaso, 'por raya', v.p);
    },
  });

  // La tabla manchada: dos casillas se borraron con la tinta. Una se recupera por su fila y la otra por su columna; al comprobar,
  // la tabla entera se llena y cuadran todos los totales.
  const TM = { x: [8, 64, 110, 156, 202, 248], y: [40, 64, 94, 124, 154], g: [282, 320], g0: 196, gh: 140 };
  const tmY = (p, x) => TM.g0 - x / p.max * TM.gh;
  XG.tacto('tabla-manchada', {
    guia: [['drag', 'Sube o baja las dos reglas de tinta hasta el número que va en cada casilla manchada.', DRAG]],
    pie: 'Arrastra las dos reglas de tinta.', alto: () => 222,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [TM.g[i], tmY(p, v[k])], de: (x, y) => (TM.g0 - y) / TM.gh * p.max })),
    ok: (v, p) => v.a === p.ver[p.a[0]][p.a[1]] && v.b === p.ver[p.b[0]][p.b[1]],
    sol: p => ({ a: p.ver[p.a[0]][p.a[1]], b: p.ver[p.b[0]][p.b[1]] }),
    texto: p => `a = ${p.ver[p.a[0]][p.a[1]]} y b = ${p.ver[p.b[0]][p.b[1]]}`,
    vivo: v => `$a = ${v.a}, \\; b = ${v.b}$`,
    dib(v, K, p, f) {
      let s = K.t(124, 26, 'LECTORES DE EL VIGÍA', 's tm');
      p.cols.forEach((c, j) => { s += K.t((TM.x[j + 1] + TM.x[j + 2]) / 2, 58, c, 's tm'); });
      for (let i = 0; i < 4; i++) s += K.l(TM.x[0], TM.y[i + 1], TM.x[5], TM.y[i + 1], i === 2 ? 'lm' : 'ls');
      s += K.l(TM.x[4], TM.y[0] + 10, TM.x[4], TM.y[4], 'lm');
      p.filas.forEach((fi, i) => {
        s += K.t(TM.x[0] + 2, TM.y[i + 1] + 20, fi, 's', 'start');
        p.ver[i].forEach((x, j) => {
          const cx = (TM.x[j + 1] + TM.x[j + 2]) / 2, cy = TM.y[i + 1] + 20, es = q => q[0] === i && q[1] === j;
          if (es(p.a) || es(p.b)) {
            const k = es(p.a) ? 'a' : 'b', bien = v[k] === x;
            s += K.r(cx - 19, cy - 15, 38, 22, f ? (bien ? 'fo' : 'ff') : 'fg', 8) + K.t(cx, cy, f ? x : `${k}: ${v[k]}`, 's');
          } else if (p.ocultos.some(q => q[0] === i && q[1] === j)) s += f ? K.f(f, K.t(cx, cy, x, 's to')) : K.c(cx, cy - 4, 9, 'fM rastro');
          else s += K.t(cx, cy, x, 's');
        });
      });
      ['a', 'b'].forEach((k, i) => {
        s += K.l(TM.g[i], TM.g0, TM.g[i], TM.g0 - TM.gh, 'lm gr') + K.t(TM.g[i], 214, k, 'b tg');
        for (let x = 0; x <= p.max; x += 10) s += K.l(TM.g[i] - 4, tmY(p, x), TM.g[i] + 4, tmY(p, x), 'lm');
      });
      return s;
    },
    aviso: (v, p) => (v.a !== p.ver[p.a[0]][p.a[1]] ? `La casilla a está en la fila de ${p.filas[p.a[0]]}: esa fila tiene su total completo. Quítale lo que ya se ve.`
      : `La casilla b está en la columna de ${p.cols[p.b[1]]}: esa columna tiene su total. Quítale lo que ya se ve.`),
    bien: () => 'Una casilla sale de su fila y la otra de su columna: en una tabla de doble entrada los totales mandan en las dos direcciones.',
    lee: (v, p) => `$${p.ver[p.a[0]].slice(0, 3).join(' + ')} = ${p.ver[p.a[0]][3]}$`,
  });

  // De las barras a la torta: la gráfica de barras tiene su escala; con ella se lee cada categoría y se abren los sectores de la
  // torta (360° es el total, que no está escrito: hay que sumar).
  const TB = { x0: 34, base: 186, h: 140, cx: 252, cy: 104, r: 66 };
  const tbAng = (x, y) => { let a = Math.atan2(x - TB.cx, TB.cy - y) * 180 / Math.PI; if (a < 0) a += 360; return a; };
  const tbEn = (a, r = TB.r) => [TB.cx + r * Math.sin(a * Math.PI / 180), TB.cy - r * Math.cos(a * Math.PI / 180)];
  const tbSol = p => { const T = suma(p.vals); return { a: p.vals[0] / T * 360, b: (p.vals[0] + p.vals[1]) / T * 360 }; };
  const TBC = ['fa', 'fg', 'fo'];
  XG.tacto('torta-desde-barras', {
    guia: [['drag', 'Gira los dos bordes de la torta hasta que cada sector tenga su parte de la vuelta.', DRAG]],
    pie: 'Arrastra los dos bordes de los sectores.', alto: () => 232,
    ini: () => ({ a: 120, b: 240 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: 6, max: 354, paso: 6, limita: v => v.a < v.b, en: v => tbEn(v[k]), de: (x, y) => tbAng(x, y) })),
    ok: (v, p) => { const s = tbSol(p); return casi(v.a, s.a) && casi(v.b, s.b); },
    sol: p => tbSol(p), texto: p => { const s = tbSol(p); return `${p.cats[0]} hasta ${s.a}° y ${p.cats[1]} hasta ${s.b}°`; },
    dib(v, K, p, f) {
      let s = K.t(90, 22, p.titulo, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) s += K.l(TB.x0, TB.base - y / p.ym * TB.h, 148, TB.base - y / p.ym * TB.h, y ? 'ls' : 'lm') + K.t(TB.x0 - 4, TB.base - y / p.ym * TB.h + 4, y, 's tm', 'end');
      p.vals.forEach((x, i) => { const bx = 56 + i * 34, top = TB.base - x / p.ym * TB.h; s += K.r(bx - 12, top, 24, TB.base - top, TBC[i], 2) + K.t(bx, TB.base + 14, p.cats[i], 's tm'); });
      const ang = [0, v.a, v.b, 360];
      for (let i = 0; i < 3; i++) s += K.sec(TB.cx, TB.cy, TB.r, 90 - ang[i + 1], 90 - ang[i], TBC[i]);
      s += K.l(TB.cx, TB.cy, TB.cx, TB.cy - TB.r, 'lm');
      if (f) {
        const T = suma(p.vals), sol = tbSol(p), sa = [0, sol.a, sol.b, 360];
        p.vals.forEach((x, i) => { const [tx, ty] = tbEn((sa[i] + sa[i + 1]) / 2, TB.r * 0.6); s += K.f(f, K.t(tx, ty + 4, `${r2(x / T * 100)} %`, 's')); });
        s += K.f(f, K.l(TB.cx, TB.cy, ...tbEn(sol.a, TB.r + 8), 'lo d') + K.l(TB.cx, TB.cy, ...tbEn(sol.b, TB.r + 8), 'lo d'));
      }
      return s + p.cats.map((c, i) => K.r(186 + i * 50, 200, 10, 10, TBC[i], 2) + K.t(199 + i * 50, 209, c, 's', 'start')).join('');
    },
    aviso: (v, p) => `Lee cada barra con la escala (las rayas van de ${p.sy} en ${p.sy}), súmalas para el total y piensa qué fracción de la vuelta le toca a cada una.`,
    bien: (v, p) => { const T = suma(p.vals); return `En total son ${T}: ${p.vals.map((x, i) => `${p.cats[i]} ${x} de ${T}`).join(', ')}. Cada fracción del total es la misma fracción de 360°.`; },
    lee: (v, p) => { const T = suma(p.vals); return `$\\tfrac{${p.vals[0]}}{${T}} \\cdot 360^\\circ = ${r2(p.vals[0] / T * 360)}^\\circ$`; },
  });

  // El precio que sube y vuelve: el café subió un porcentaje en enero; ¿cuánto debe bajar en febrero para volver a lo de diciembre?
  // La palanca pone la bajada y la gráfica corre. El error típico: bajar el mismo porcentaje que subió.
  const VP = { X: [84, 166, 248], a: 100, w: 140, ry: 222 };
  const vpY = (p, x) => 196 - (x - p.lo) / (p.hi - p.lo) * 140;
  const vpFin = (v, p) => p.antes * (1 + p.sube / 100) * (1 - v.q / 100);
  XG.ensayo('vuelve-precio', {
    guia: [['drag', 'Mueve la palanca de la bajada de febrero y toca ▶: la gráfica del precio corre.', DRAG]],
    pie: 'Pon la bajada de febrero y lanza la gráfica.', alto: () => 240, ms: 2400, vive: true,
    lanza: () => [314, 110],
    ini: () => ({ q: 0 }),
    asas: p => [{ k: 'q', min: 0, max: p.qmax, paso: p.qpaso, teclaH: true, cara: XG.asa.h, en: v => [enR(VP.a, VP.w, 0, p.qmax, v.q), VP.ry], de: x => deR(VP.a, VP.w, 0, p.qmax, x) }],
    logra: (v, p) => casi(vpFin(v, p), p.antes),
    resultado: (v, p) => { const f = vpFin(v, p); return `Bajando ${v.q} % en febrero, el café cerró en ${mil(f)}: ${casi(f, p.antes) ? 'igual que en diciembre.' : f > p.antes ? 'más caro que en diciembre.' : 'más barato que en diciembre.'}`; },
    sol: p => ({ q: r2(100 - 100 / (1 + p.sube / 100)) }), texto: p => `bajar ${r2(100 - 100 / (1 + p.sube / 100))} %`,
    aviso: (v, p) => `La subida se calculó sobre ${mil(p.antes)}; la bajada se calcula sobre el precio de enero, que es mayor. Quitar el mismo porcentaje quita más pesos.`,
    bien: (v, p) => { const e = p.antes * (1 + p.sube / 100); return `En enero vale ${mil(e)}; para volver hay que quitarle ${mil(e - p.antes)}, que de ${mil(e)} es el ${r2((e - p.antes) / e * 100)} %.`; },
    lee: (v, p) => `$${p.antes} \\cdot ${r2(1 + p.sube / 100)} \\cdot ${r2(1 - v.q / 100)} = ${r2(vpFin(v, p))}$`,
    dib(v, K, p, t, mem) {
      const Y = x => vpY(p, Math.max(p.lo, x)), e = p.antes * (1 + p.sube / 100), fin = vpFin(v, p);
      // La cinta de la bolsa que corre arriba.
      const off = t > 0 ? 0 : ((mem.reloj || 0) * 30) % 170;
      let s = K.r(10, 10, 320, 20, 'fz', 3);
      for (let k = -1; k < 2; k++) s += K.t(20 + k * 170 + off, 25, `CAFÉ ▲ ${p.sube} %  ARROZ ▼ 3 %`, 's tc', 'start');
      s += K.r(0, 8, 10, 24, 'fc sn', 0) + K.r(330, 8, 10, 24, 'fc sn', 0);
      for (let x = p.lo; x <= p.hi; x += p.sy) s += K.l(54, vpY(p, x), 280, vpY(p, x), x === p.lo ? 'lm' : 'ls') + K.t(50, vpY(p, x) + 4, mil(x), 's tm', 'end');
      ['diciembre', 'enero', 'febrero'].forEach((m, i) => { s += K.t(VP.X[i], 210, m, 's tm'); });
      s += K.l(54, Y(p.antes), 280, Y(p.antes), 'lg d') + K.c(VP.X[0], Y(p.antes), 5, 'fG') + K.c(VP.X[1], Y(e), 5, 'fA') + K.l(VP.X[0], Y(p.antes), VP.X[1], Y(e), 'la gr');
      mem.rastros.forEach(r => { s += K.l(VP.X[1], Y(e), VP.X[2], Y(vpFin(r.v, p)), 'lm rastro'); });
      if (t > 0) { const yy = e + (fin - e) * t, xx = VP.X[1] + (VP.X[2] - VP.X[1]) * t; s += K.l(VP.X[1], Y(e), xx, Y(yy), 'la gr') + K.c(xx, Y(yy), 5, 'fF'); }
      if (t >= 1) s += K.r(258, Y(fin) + 8, 62, 20, casi(fin, p.antes) ? 'bien' : 'mal', 4) + K.t(289, Y(fin) + 23, mil(fin), 's');
      return s + riel(K, VP.ry, VP.a, VP.w, 0, p.qmax, p.qpaso, 'baja feb.', `${v.q} %`);
    },
  });

  // El titular contra su gráfica: «si en marzo la línea sube más que en febrero, marzo creció más en porcentaje». Se arrastra el
  // punto de marzo hasta un caso que lo desmienta: sube más suscriptores, pero crece menos en porcentaje.
  const TC = { X: [80, 170, 260], base: 196, h: 130 };
  const tcY = (p, x) => TC.base - x / p.ym * TC.h;
  const tcOk = (v, p) => { const [a, b] = p.vals; return v.m - b > b - a && (v.m - b) / b < (b - a) / a; };
  XG.tacto('titular-contra', {
    guia: [['drag', 'Sube o baja el punto de marzo hasta un valor que desmienta el titular.', DRAG]],
    pie: 'Arrastra el punto de marzo.', alto: () => 222,
    ini: p => ({ m: p.vals[1] }),
    asas: p => [{ k: 'm', min: p.min, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [TC.X[2], tcY(p, v.m)], de: (x, y) => (TC.base - y) / TC.h * p.ym }],
    ok: (v, p) => tcOk(v, p),
    sol: p => { let m = p.vals[1] * 2 - p.vals[0] + p.paso; while (!tcOk({ m }, p) && m < p.ym) m += p.paso; return { m }; },
    texto: p => { const [a, b] = p.vals; return `más de ${2 * b - a} y menos de ${b + b * (b - a) / a}`; },
    vivo: v => `marzo: ${v.m} suscriptores`,
    dib(v, K, p, f) {
      let s = K.r(10, 10, 320, 46, 'fc', 2) + K.r(10, 10, 320, 5, 'fz', 0) + K.t(170, 32, '«Marzo sube más que febrero:', 's') + K.t(170, 49, 'creció más en porcentaje»', 's');
      for (let y = 0; y <= p.ym; y += p.sy) s += K.l(40, tcY(p, y), 300, tcY(p, y), y ? 'ls' : 'lm') + K.t(36, tcY(p, y) + 4, y, 's tm', 'end');
      const pts = [...p.vals, v.m].map((y, i) => [TC.X[i], tcY(p, y)]);
      s += K.pl(pts, 'la gr') + pts.slice(0, 2).map(([x, y]) => K.c(x, y, 5, 'fG')).join('');
      ['enero', 'febrero', 'marzo'].forEach((m, i) => { s += K.t(TC.X[i], 212, m, 's tm'); });
      if (f) {
        const [a, b] = p.vals;
        s += K.f(f, K.t(120, tcY(p, (a + b) / 2) + 18, `+${b - a} (${r2((b - a) / a * 100)} %)`, 's to') + K.t(206, tcY(p, (b + v.m) / 2) - 14, `+${v.m - b} (${r2((v.m - b) / b * 100)} %)`, `s ${tcOk(v, p) ? 'to' : 'tf'}`, 'end'));
      }
      return s;
    },
    aviso: (v, p) => { const [a, b] = p.vals; return v.m - b <= b - a ? `Así marzo no sube más que febrero, que subió ${b - a}. Primero tiene que subir más.` : `Así marzo sí crece más en porcentaje y el titular quedaría bien. El porcentaje de marzo se calcula sobre ${b}, no sobre ${a}.`; },
    bien: (v, p) => { const [a, b] = p.vals; return `Marzo sube ${v.m - b}, más que ${b - a}, pero sobre ${b} es solo el ${r2((v.m - b) / b * 100)} %, menos que el ${r2((b - a) / a * 100)} % de febrero. El titular se cae.`; },
    lee: (v, p) => `$\\tfrac{${v.m} - ${p.vals[1]}}{${p.vals[1]}} = ${r2((v.m - p.vals[1]) / p.vals[1] * 100)}\\,\\%$`,
  });

  // Dos gráficas con escalas distintas: se lee la de un municipio y se sube la barra del otro hasta lo que le toca (unas veces más).
  const DE = { base: 186, h: 136, xa: 90, xb: 250 };
  const deVal = p => p.a * p.veces;
  XG.tacto('dos-escalas', {
    guia: [['drag', 'Sube la barra de la gráfica de la derecha hasta lo que le toca, leyendo bien cada escala.', DRAG]],
    pie: 'Arrastra la barra de la derecha.', alto: () => 222,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.bm, paso: p.paso, cara: XG.asa.v, en: v => [DE.xb, DE.base - v.b / p.bm * DE.h], de: (x, y) => (DE.base - y) / DE.h * p.bm }],
    ok: (v, p) => casi(v.b, deVal(p)),
    sol: p => ({ b: deVal(p) }), texto: p => `${deVal(p)} mm`,
    dib(v, K, p, f) {
      let s = '';
      [[p.ca, DE.xa, p.am, p.as], [p.cb, DE.xb, p.bm, p.bs]].forEach(([et, x, m, st], i) => {
        const x0 = x - 50;
        s += K.r(x - 82, 12, 156, 204, 'fc', 2) + K.t(x - 4, 30, et, 's tm');
        for (let y = 0; y <= m; y += st) s += K.l(x0, DE.base - y / m * DE.h, x0 + 110, DE.base - y / m * DE.h, y ? 'ls' : 'lm') + K.t(x0 - 4, DE.base - y / m * DE.h + 4, y, 's tm', 'end');
        const val = i ? v.b : p.a, top = DE.base - val / m * DE.h;
        s += K.r(x - 16, top, 32, DE.base - top, i ? 'fg' : 'fa', 2) + K.t(x - 4, DE.base + 18, 'mm de lluvia', 's tm');
        if (f) s += K.f(f, K.t(x, top - 6, val, 's'));
      });
      return s;
    },
    aviso: (v, p) => `Primero lee la barra de ${p.ca}: sus rayas van de ${p.as} en ${p.as}. Después mira que en ${p.cb} cada raya vale ${p.bs}, no lo mismo.`,
    bien: (v, p) => `${p.ca} marca ${p.a} mm; ${p.veces} veces eso son ${deVal(p)} mm, que en la otra escala queda en otro lugar aunque las barras se parezcan.`,
    lee: (v, p) => `$${p.a} \\cdot ${p.veces} = ${deVal(p)}$`,
  });

  // En movimiento (al gimnasio): la rotativa. Se sube la barra nueva hasta su valor y, al soltarla, el rodillo la imprime.
  const PB = { base: 186, h: 140, max: 150, xa: 120, xb: 200 };
  const pbY = x => PB.base - x / PB.max * PB.h;
  XG.suelta('prensa-barra', {
    guia: [['drag', 'Sube la barra nueva hasta su valor y suéltala: la rotativa la imprime.', DRAG]],
    alto: 214, ms: 1800, pie: 'Sube la barra y suéltala.',
    asa: () => ({ min: 0, max: PB.max, paso: 2, ini: 0, cara: XG.asa.v, en: x => [PB.xb, pbY(x)], de: (px, py) => (PB.base - py) / PB.h * PB.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(10, 10, 320, 196, 'fc', 2) + K.t(290, 34, 'EL VIGÍA', 's tm');
      for (let y = 0; y <= PB.max; y += 30) s += K.l(56, pbY(y), 250, pbY(y), y ? 'ls' : 'lm') + K.t(52, pbY(y) + 4, y, 's tm', 'end');
      if (t.antes) s += K.r(PB.xa - 18, pbY(t.antes[1]), 36, PB.base - pbY(t.antes[1]), 'fa', 2) + K.t(PB.xa, PB.base + 14, t.antes[0], 's tm') + K.t(PB.xa, pbY(t.antes[1]) - 6, t.antes[1], 's');
      if (t.torta) { const [g] = t.torta; s += K.c(PB.xa, 90, 30, 'fc') + K.sec(PB.xa, 90, 30, 90 - g, 90, 'fg') + K.t(PB.xa, 140, `${g}°`, 's tm'); }
      s += K.r(PB.xb - 18, pbY(x), 36, PB.base - pbY(x), 'fg', 2) + K.t(PB.xb, PB.base + 14, t.nuevo, 's tm');
      if (f > 0) {
        const rx = 40 + 260 * Math.min(1, f);
        s += K.r(rx - 8, 18, 16, 176, 'fz', 8);
        if (f >= 1) s += K.r(PB.xb - 26, pbY(x) - 26, 52, 20, casi(x, t.r) ? 'bien' : 'mal', 4) + K.t(PB.xb, pbY(x) - 11, x, 's');
      }
      return s;
    },
    falla: (t, x) => (t.antes ? `Con ${x} el cambio sería de ${r2(x - t.antes[1])}, el ${r2((x - t.antes[1]) / t.antes[1] * 100)} % de ${t.antes[1]}.` : `Con ${x} serían ${r2(x / t.torta[1] * 360)}° de la torta, no ${t.torta[0]}°.`),
    cuenta: t => (t.antes ? `$${t.antes[1]} \\cdot ${r2(t.r / t.antes[1])} = ${t.r}$` : `$\\tfrac{${t.torta[0]}}{360} \\cdot ${t.torta[1]} = ${t.r}$`),
  });

  // ══════════════ icf-ma-datos-2 · Promedio, mediana y moda (el estadio del club juvenil) ══════════════

  // El balancín: los datos son pesas sobre una regla y el promedio es el punto de equilibrio. Un dato extremo cambia; antes de
  // verlo, se predice dónde quedará el equilibrio y dónde la mediana. El error típico: creer que la mediana se mueve igual.
  const BL = { x: u => 20 + u * 10, y: 128 };
  const blDatos = p => p.datos.map((d, i) => (i === p.cambia[0] ? p.cambia[1] : d));
  XG.ensayo('balancin-datos', {
    guia: [['drag', 'Pon el triángulo en el nuevo equilibrio y la bandera en la nueva mediana; toca ▶ y mira.', DRAG]],
    pie: 'Predice el nuevo equilibrio y la nueva mediana, y lanza.', alto: () => 226, ms: 3000,
    lanza: () => [314, 34],
    ini: p => ({ f: media(p.datos), m: mediana(p.datos) }),
    asas: () => [
      { k: 'f', min: 0, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BL.x(v.f), 172], de: x => (x - 20) / 10 },
      { k: 'm', min: 0, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BL.x(v.m), 64], de: x => (x - 20) / 10 },
    ],
    logra: (v, p) => casi(v.f, media(blDatos(p))) && casi(v.m, mediana(blDatos(p))),
    resultado: (v, p) => {
      const M = media(blDatos(p)), lado = v.f < M ? 'derecha' : v.f > M ? 'izquierda' : '';
      return `${lado ? `Sobre tu triángulo el balancín se fue a la ${lado}` : 'El balancín quedó quieto sobre tu triángulo'}; tu bandera ${casi(v.m, mediana(blDatos(p))) ? 'sí' : 'no'} quedó en el dato del centro.`;
    },
    sol: p => ({ f: media(blDatos(p)), m: mediana(blDatos(p)) }),
    texto: p => `equilibrio en ${r2(media(blDatos(p)))} y mediana en ${mediana(blDatos(p))}`,
    aviso: (v, p) => `El dato que cambió suma ${p.cambia[1] - p.datos[p.cambia[0]]} más al total: repártelo entre los ${p.datos.length} datos. Y la mediana solo mira quién queda en el centro de la fila.`,
    bien: (v, p) => { const d = blDatos(p); return `Suman ${suma(d)}: el equilibrio pasa a ${r2(media(d))}. El dato del centro sigue siendo ${mediana(d)}: a la mediana no le importa cuán lejos se fue el extremo.`; },
    lee: (v, p) => { const d = blDatos(p); return `$\\bar{x} = \\tfrac{${suma(d)}}{${d.length}} = ${r2(media(d))}, \\; \\text{Me} = ${mediana(d)}$`; },
    dib(v, K, p, t, mem) {
      const d0 = p.datos, d1 = blDatos(p), i = p.cambia[0], M = media(d1);
      const mov = Math.min(1, t * 2), pos = d0.map((x, k) => (k === i ? x + (d1[k] - x) * (t > 0 ? mov : 0) : x));
      const tilt = t > 0.5 ? Math.max(-9, Math.min(9, (M - v.f) * 1.4)) * Math.min(1, (t - 0.5) * 2) : 0, piv = t > 0.5 ? v.f : media(d0);
      const rot = (x, y) => { const a = tilt * Math.PI / 180, dx = x - BL.x(piv), dy = y - BL.y; return [BL.x(piv) + dx * Math.cos(a) - dy * Math.sin(a), BL.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
      let s = K.t(20, 22, `antes: equilibrio en ${r2(media(d0))}, mediana ${mediana(d0)}`, 's tm', 'start');
      s += K.t(20, 38, `cambia: ${d0[i]} → ${d1[i]}`, 's tf', 'start');
      s += K.l(20, 198, 320, 198, 'lm');
      for (let u = 0; u <= 30; u += 2) s += K.l(BL.x(u), 194, BL.x(u), 202, 'lm') + (u % 6 ? '' : K.t(BL.x(u), 216, u, 's tm'));
      const [a1, a2] = [rot(BL.x(0), BL.y), rot(BL.x(30), BL.y)];
      s += K.l(a1[0], a1[1], a2[0], a2[1], 'la gr');
      pos.forEach((x, k) => { const [cx, cy] = rot(BL.x(x), BL.y - 9); s += K.r(cx - 7, cy - 7, 14, 14, k === i ? 'fF' : 'fA', 3); });
      s += K.p([[BL.x(piv), BL.y + 2], [BL.x(piv) - 9, BL.y + 18], [BL.x(piv) + 9, BL.y + 18]], 'fz');
      mem.rastros.forEach(r => { s += K.c(BL.x(r.v.f), 186, 3, 'fM rastro') + K.c(BL.x(r.v.m), 50, 3, 'fM rastro'); });
      s += K.l(BL.x(v.f), 150, BL.x(v.f), 186, 'lm d') + K.t(BL.x(v.f), 160, 'promedio', 's tm') + K.l(BL.x(v.m), 72, BL.x(v.m), 104, 'lg d') + K.t(BL.x(v.m) + 14, 68, 'mediana', 's tg', 'start');
      if (t >= 0.75) { const Md = mediana(d1); s += K.f((t - 0.75) * 4, K.p([[BL.x(Md), 88], [BL.x(Md) + 12, 93], [BL.x(Md), 98]], 'fG')); }
      return s;
    },
  });

  // Cinco notas que cumplen a la vez el promedio, la mediana y la moda pedidos: los cinco jueces suben sus paletas. La fila de abajo
  // las ordena sola; los resúmenes solo salen al comprobar.
  const CN = { x: i => 60 + i * 54, y0: 186, h: 130 };
  const cnY = (p, x) => CN.y0 - (x - p.lo) / (p.hi - p.lo) * CN.h;
  const cnVals = v => [0, 1, 2, 3, 4].map(i => v[`n${i}`]);
  const cnOk = (v, p) => { const a = cnVals(v), mo = moda(a); return casi(media(a), p.media) && casi(mediana(a), p.mediana) && mo !== null && casi(mo, p.moda); };
  XG.tacto('cinco-notas', {
    guia: [['drag', 'Sube o baja la paleta de cada juez hasta que las cinco notas cumplan las tres condiciones.', DRAG]],
    pie: 'Arrastra la paleta de cada juez.', alto: () => 236,
    ini: p => Object.fromEntries([0, 1, 2, 3, 4].map(i => [`n${i}`, p.lo])),
    asas: p => [0, 1, 2, 3, 4].map(i => ({ k: `n${i}`, min: p.lo, max: p.hi, paso: p.paso, cara: XG.asa.v, en: v => [CN.x(i), cnY(p, v[`n${i}`])], de: (x, y) => p.lo + (CN.y0 - y) / CN.h * (p.hi - p.lo) })),
    ok: (v, p) => cnOk(v, p),
    sol: p => Object.fromEntries(p.ejemplo.map((x, i) => [`n${i}`, x])), texto: p => p.ejemplo.join(', '),
    dib(v, K, p, f) {
      let s = K.t(170, 20, `promedio ${p.media} · mediana ${p.mediana} · moda ${p.moda}`, 's tg');
      for (let x = p.lo; x <= p.hi; x += 1) s += K.l(30, cnY(p, x), 300, cnY(p, x), 'ls') + K.t(26, cnY(p, x) + 4, x, 's tm', 'end');
      [0, 1, 2, 3, 4].forEach(i => { const x = CN.x(i), y = cnY(p, v[`n${i}`]); s += K.l(x, y, x, CN.y0 + 4, 'lm gr') + K.r(x - 16, y - 12, 32, 24, 'fc', 6) + K.t(x, y + 4, v[`n${i}`], 's') + K.t(x, CN.y0 + 18, `juez ${i + 1}`, 's tm'); });
      // La fila ordenada (sin resúmenes).
      const ord = cnVals(v).sort((a, b) => a - b), X = x => 40 + (x - p.lo) / (p.hi - p.lo) * 260;
      s += K.l(40, 226, 300, 226, 'lm');
      const vistos = {};
      ord.forEach(x => { vistos[x] = (vistos[x] || 0) + 1; s += K.c(X(x), 222 - (vistos[x] - 1) * 8, 3.5, 'fA'); });
      if (f) { const a = cnVals(v); s += K.f(f, K.l(30, cnY(p, media(a)), 300, cnY(p, media(a)), 'lo d') + K.t(304, cnY(p, media(a)) + 4, `${r2(media(a))}`, 's to', 'start')); }
      return s;
    },
    aviso: (v, p) => {
      const a = cnVals(v), mo = moda(a);
      if (!casi(mediana(a), p.mediana)) return 'Ordénalas de menor a mayor: la del medio tiene que ser la mediana pedida.';
      if (mo === null || !casi(mo, p.moda)) return 'La moda debe repetirse más que cualquier otra nota, y sin empates.';
      return `Las cinco deben sumar ${r2(p.media * 5)}: así el promedio da lo pedido.`;
    },
    bien: (v, p) => `Suman ${r2(p.media * 5)}, la del centro es ${p.mediana} y la que más se repite es ${p.moda}: las tres condiciones a la vez.`,
    lee: v => `$${cnVals(v).sort((a, b) => a - b).join(',\\ ')}$`,
  });

  // El estadio con dos tribunas: la norte tiene su número de hinchas y su edad promedio; la sur, otra edad promedio. Se elige
  // cuántos llegan a la sur para que la edad promedio de todo el estadio sea la pedida. El error típico: promediar los dos promedios.
  const EP = { a: 84, w: 150, ry: 230 };
  const epEdad = (v, p) => (p.n1 * p.e1 + v.n * p.e2) / (p.n1 + v.n);
  XG.ensayo('estadio-promedio', {
    guia: [['drag', 'Mueve los hinchas de la tribuna sur y toca ▶: entran y el tablero calcula la edad promedio.', DRAG]],
    pie: 'Elige cuántos entran a la tribuna sur y lanza.', alto: () => 246, ms: 2600, vive: true,
    lanza: () => [316, 118],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enR(EP.a, EP.w, 0, p.max, v.n), EP.ry], de: x => deR(EP.a, EP.w, 0, p.max, x) }],
    logra: (v, p) => casi(epEdad(v, p), p.meta),
    resultado: (v, p) => `Con ${v.n} hinchas en la sur, la edad promedio del estadio fue ${r2(epEdad(v, p))} años.`,
    sol: p => ({ n: p.n1 * (p.meta - p.e1) / (p.e2 - p.meta) }), texto: p => `${p.n1 * (p.meta - p.e1) / (p.e2 - p.meta)} hinchas`,
    aviso: (v, p) => `Cada hincha de la sur tiene ${p.e2 - p.meta} años de más y cada uno de la norte ${p.meta - p.e1} de menos frente a la meta: los de más tienen que compensar justo a los de menos.`,
    bien: (v, p) => { const n = p.n1 * (p.meta - p.e1) / (p.e2 - p.meta); return `${p.n1} · ${p.meta - p.e1} = ${n} · ${p.e2 - p.meta}: lo que falta abajo lo llenan los de arriba. Con grupos de distinto tamaño, el promedio no queda en la mitad.`; },
    lee: (v, p) => `$\\tfrac{${p.n1} \\cdot ${p.e1} + ${v.n} \\cdot ${p.e2}}{${p.n1} + ${v.n}} = ${r2(epEdad(v, p))}$`,
    dib(v, K, p, t, mem) {
      const ola = k => (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 4 + k) * 3);
      let s = K.r(60, 66, 220, 108, 'fo', 10) + K.l(170, 66, 170, 174, 'lm') + K.c(170, 120, 22, 'fn') + K.r(60, 102, 20, 36, 'fn', 0) + K.r(260, 102, 20, 36, 'fn', 0);
      // Tribunas y banderas.
      s += K.r(60, 24, 220, 36, 'fz', 4) + K.r(60, 180, 220, 36, 'fz', 4);
      [[52, 24], [288, 24], [52, 180], [288, 180]].forEach(([x, y], k) => { s += K.l(x, y, x, y + 26, 'lm') + K.p([[x, y], [x + 12 * (x < 170 ? -1 : 1) + ola(k), y + 5], [x, y + 10]], 'fF'); });
      const nN = Math.round(p.n1 / p.cada), nS = Math.round(v.n / p.cada * (t > 0 ? Math.min(1, t * 1.4) : 0));
      for (let k = 0; k < nN; k++) s += K.c(68 + (k % 21) * 10, 32 + Math.floor(k / 21) * 10, 3.5, 'fc');
      for (let k = 0; k < Math.min(nS, 63); k++) s += K.c(68 + (k % 21) * 10, 188 + Math.floor(k / 21) * 10, 3.5, 'fG');
      s += K.t(8, 80, `norte`, 's tm', 'start') + K.t(8, 94, `${p.n1}`, 's tm', 'start') + K.t(8, 108, `${p.e1} años`, 's tm', 'start') + K.t(8, 160, 'sur', 's tm', 'start') + K.t(8, 174, `${p.e2} años`, 's tm', 'start');
      mem.rastros.forEach((r, k) => { s += K.t(334, 150 + k * 13, `${r.v.n}`, 's tm rastro', 'end'); });
      if (t > 0) s += K.r(124, 106, 92, 28, t >= 1 ? (casi(epEdad(v, p), p.meta) ? 'bien' : 'mal') : 'fc', 6) + K.t(170, 125, `${r2(p.e1 + (epEdad(v, p) - p.e1) * Math.min(1, t))} años`, 's');
      else s += K.t(170, 156, `meta: ${p.meta} años`, 's tg');
      return s + riel(K, EP.ry, EP.a, EP.w, 0, p.max, p.paso, 'en la sur', v.n);
    },
  });

  // El marcador dañado: un partido quedó mal digitado. La liga publicó el promedio y la mediana de verdad. Se arregla moviendo una
  // sola barra: el promedio dice cuánto sobra en total y la mediana decide cuál de las barras es la culpable.
  const MD = { x: i => 50 + i * 38, base: 190, h: 120 };
  const mdY = (p, x) => MD.base - x / p.max * MD.h;
  const mdVals = (v, p) => p.impreso.map((_, i) => v[`g${i}`]);
  const mdOk = (v, p) => { const a = mdVals(v, p); return a.filter((x, i) => x !== p.impreso[i]).length === 1 && casi(media(a), p.media) && casi(mediana(a), p.mediana); };
  XG.tacto('marcador-danado', {
    guia: [['drag', 'Sube o baja la barra del partido mal digitado; solo una está mal.', DRAG]],
    pie: 'Arrastra la barra que está mal.', alto: () => 222,
    ini: p => Object.fromEntries(p.impreso.map((x, i) => [`g${i}`, x])),
    asas: p => p.impreso.map((_, i) => ({ k: `g${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MD.x(i), mdY(p, v[`g${i}`])], de: (x, y) => (MD.base - y) / MD.h * p.max })),
    ok: (v, p) => mdOk(v, p),
    sol: p => { const s = Object.fromEntries(p.impreso.map((x, i) => [`g${i}`, x])); s[`g${p.malo}`] = p.bueno; return s; },
    texto: p => `el partido ${p.malo + 1} era ${p.bueno}`,
    dib(v, K, p, f) {
      let s = K.r(184, 8, 146, 40, 'fz', 6) + K.t(257, 24, 'LA LIGA PUBLICÓ', 's tc') + K.t(257, 41, `promedio ${p.media} · mediana ${p.mediana}`, 's tc');
      s += K.t(14, 26, 'goles por partido', 's tm', 'start');
      for (let x = 0; x <= p.max; x += 2) s += K.l(30, mdY(p, x), 314, mdY(p, x), x ? 'ls' : 'lm') + K.t(26, mdY(p, x) + 4, x, 's tm', 'end');
      p.impreso.forEach((x0, i) => {
        const x = MD.x(i), y = v[`g${i}`], cambio = y !== x0;
        s += K.r(x - 13, mdY(p, y), 26, MD.base - mdY(p, y), cambio ? 'fg' : 'fa', 2) + K.t(x, MD.base + 14, `P${i + 1}`, 's tm');
        if (cambio) s += K.l(x - 15, mdY(p, x0), x + 15, mdY(p, x0), 'lm d');
      });
      if (f) { const a = mdVals(v, p); s += K.f(f, K.l(30, mdY(p, media(a)), 314, mdY(p, media(a)), 'lo d') + K.t(318, mdY(p, media(a)) + 4, r2(media(a)), 's to', 'start') + K.t(170, 216, `mediana ${mediana(a)}`, 's to')); }
      return s;
    },
    aviso: (v, p) => {
      const a = mdVals(v, p), n = a.filter((x, i) => x !== p.impreso[i]).length;
      if (n !== 1) return 'Solo un partido quedó mal: deja las demás barras como estaban y cambia una sola.';
      if (!casi(media(a), p.media)) return `Con promedio ${p.media} en ${a.length} partidos, el total tiene que ser ${p.media * a.length}: mira cuánto sobra ahora.`;
      return 'El promedio ya cuadra, pero la mediana no: hay otra barra que, al bajar, deja el dato correcto en el centro.';
    },
    bien: (v, p) => `Con ${p.media} de promedio en ${p.impreso.length} partidos debían ser ${p.media * p.impreso.length} goles: sobraban ${suma(p.impreso) - p.media * p.impreso.length}. Dos barras podían perderlos, pero solo una deja la mediana en ${p.mediana}.`,
    lee: (v, p) => `$${[...mdVals(v, p)].sort((a, b) => a - b).join(',\\ ')}$`,
  });

  // El boletín de la escuela de fútbol: tres notas con peso. Se sube la del partido hasta lo justo y, al lanzar, los tres tubos
  // (anchos como su peso) vacían su nota en el de la nota final.
  const BP = { y0: 190, h: 130, x: [40, 100, 168], w: [36, 36, 48], fx: 262, fw: 50 };
  const bpY = x => BP.y0 - (x - 1) / 4 * BP.h;
  const bpFin = (v, p) => (p.notas[0] * p.pesos[0] + p.notas[1] * p.pesos[1] + v.x * p.pesos[2]) / 100;
  const bpSol = p => r2((p.meta * 100 - p.notas[0] * p.pesos[0] - p.notas[1] * p.pesos[1]) / p.pesos[2]);
  XG.ensayo('boletin-ponderado', {
    guia: [['drag', 'Sube la nota del partido y toca ▶: los tres tubos llenan el de la nota final.', DRAG]],
    pie: 'Ajusta la nota del partido y lanza el boletín.', alto: () => 222, ms: 2400,
    lanza: () => [314, 30],
    ini: () => ({ x: 1 }),
    asas: () => [{ k: 'x', min: 1, max: 5, paso: 0.1, cara: XG.asa.v, en: v => [BP.x[2] + BP.w[2] / 2, bpY(v.x)], de: (x, y) => 1 + (BP.y0 - y) / BP.h * 4 }],
    logra: (v, p) => Math.abs(bpFin(v, p) - p.meta) < 1e-6,
    resultado: (v, p) => `Con ${r2(v.x)} en el partido, la nota final quedó en ${r2(bpFin(v, p))}.`,
    sol: p => ({ x: bpSol(p) }), texto: p => `${bpSol(p)} en el partido`,
    aviso: () => 'No es el promedio simple de las tres: cada nota pesa su porcentaje. Calcula lo que ya aportan las dos primeras y lo que le falta a la meta.',
    bien: (v, p) => { const ya = (p.notas[0] * p.pesos[0] + p.notas[1] * p.pesos[1]) / 100; return `Las dos primeras aportan ${r2(ya)}; faltan ${r2(p.meta - ya)}, y entre ${r2(p.pesos[2] / 100)} eso da ${bpSol(p)} en el partido.`; },
    lee: (v, p) => `$${p.notas[0]} \\cdot ${r2(p.pesos[0] / 100)} + ${p.notas[1]} \\cdot ${r2(p.pesos[1] / 100)} + ${r2(v.x)} \\cdot ${r2(p.pesos[2] / 100)} = ${r2(bpFin(v, p))}$`,
    dib(v, K, p, t, mem) {
      const notas = [p.notas[0], p.notas[1], v.x];
      let s = '';
      for (let x = 1; x <= 5; x++) s += K.l(28, bpY(x), 326, bpY(x), 'ls') + K.t(24, bpY(x) + 4, x, 's tm', 'end');
      p.cats.forEach((c, i) => {
        const x = BP.x[i], w = BP.w[i], lv = 1 + (notas[i] - 1) * (t > 0 ? 1 - 0.3 * Math.min(1, t) : 1);
        s += K.r(x, bpY(5), w, BP.h, 'fc', 3) + K.r(x, bpY(lv), w, BP.y0 - bpY(lv), i === 2 ? 'fg' : 'fa', 3) + K.t(x + w / 2, BP.y0 + 14, c, 's tm') + K.t(x + w / 2, BP.y0 + 28, `${p.pesos[i]} %`, 's tm');
        if (i < 2) s += K.t(x + w / 2, bpY(notas[i]) - 5, notas[i], 's');
        if (t > 0 && t < 1) s += K.c(x + w + 4 + (BP.fx - x - w) * t, bpY(4.6) + 10 * Math.sin(t * 6 + i), 3, 'fA');
      });
      const fin = 1 + (bpFin(v, p) - 1) * Math.min(1, t);
      s += K.r(BP.fx, bpY(5), BP.fw, BP.h, 'fc', 3) + (t > 0 ? K.r(BP.fx, bpY(fin), BP.fw, BP.y0 - bpY(fin), 'fA', 3) : '') + K.t(BP.fx + BP.fw / 2, BP.y0 + 14, 'final', 's tm');
      s += K.l(BP.fx - 6, bpY(p.meta), BP.fx + BP.fw + 6, bpY(p.meta), 'lg gr') + K.t(BP.fx - 8, bpY(p.meta) + 4, `meta ${p.meta}`, 's tg', 'end');
      mem.rastros.forEach(r => { s += K.l(BP.fx, bpY(bpFin(r.v, p)), BP.fx + BP.fw, bpY(bpFin(r.v, p)), 'lm rastro'); });
      if (t >= 1) s += K.r(BP.fx - 2, bpY(fin) - 24, BP.fw + 4, 20, Math.abs(bpFin(v, p) - p.meta) < 1e-6 ? 'bien' : 'mal', 4) + K.t(BP.fx + BP.fw / 2, bpY(fin) - 9, r2(bpFin(v, p)), 's');
      return s;
    },
  });

  // Las tallas del uniforme: un diagrama de puntos (cuántos jugadores por talla) que se arma con condiciones a la vez.
  const TL = { x: i => 70 + i * 50, base: 192, d: 22 };
  const tlDatos = (v, p) => p.tallas.flatMap((t, i) => Array(Math.round(v[`c${i}`])).fill(t));
  XG.tacto('talla-camisetas', {
    guia: [['drag', 'Sube o baja cada columna de puntos (jugadores de esa talla) hasta cumplir todas las condiciones.', DRAG]],
    pie: 'Arrastra la cima de cada columna.', alto: () => 226,
    ini: p => Object.fromEntries(p.tallas.map((_, i) => [`c${i}`, 0])),
    asas: p => p.tallas.map((_, i) => ({ k: `c${i}`, min: 0, max: 5, paso: 1, cara: XG.asa.v, en: v => [TL.x(i), TL.base - v[`c${i}`] * TL.d], de: (x, y) => (TL.base - y) / TL.d })),
    ok: (v, p) => { const d = tlDatos(v, p); return d.length === p.n && moda(d) === p.moda && casi(mediana(d), p.mediana) && casi(media(d), p.media); },
    sol: p => Object.fromEntries(p.sol.map((x, i) => [`c${i}`, x])), texto: p => p.tallas.map((t, i) => `${p.sol[i]} de la ${t}`).join(', '),
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fz', 6) + K.t(170, 28, `${p.n} jugadores · moda ${p.moda} · mediana ${p.mediana} · promedio ${p.media}`, 's tc');
      s += K.l(40, TL.base + 10, 300, TL.base + 10, 'lm');
      p.tallas.forEach((t, i) => {
        for (let k = 0; k < v[`c${i}`]; k++) s += K.c(TL.x(i), TL.base - k * TL.d, 8, 'fA');
        s += K.t(TL.x(i), TL.base + 26, `talla ${t}`, 's tm');
      });
      s += K.t(330, 64, `${tlDatos(v, p).length}`, 'b', 'end') + K.t(330, 80, 'jugadores', 's tm', 'end');
      if (f) { const d = tlDatos(v, p); s += K.f(f, K.t(170, 56, d.length ? `moda ${moda(d) ?? '—'} · mediana ${mediana(d)} · promedio ${r2(media(d))}` : 'sin jugadores', 's to')); }
      return s;
    },
    aviso: (v, p) => { const d = tlDatos(v, p); return d.length !== p.n ? `Tienen que ser ${p.n} jugadores en total.` : moda(d) !== p.moda ? `La talla ${p.moda} debe tener más jugadores que cualquier otra, sin empate.` : !casi(mediana(d), p.mediana) ? 'Cuenta desde la talla más pequeña: el jugador del centro tiene que caer en la mediana pedida.' : `Las ${p.n} tallas deben sumar ${p.n * p.media} para que el promedio dé ${p.media}.`; },
    bien: (v, p) => `La moda puede quedar lejos del centro: la talla ${p.moda} es la más repetida, aunque la mediana y el promedio sean ${p.mediana}.`,
    lee: (v, p) => `$\\tfrac{${tlDatos(v, p).join(' + ') || 0}}{${p.n}}$`,
  });

  // En movimiento (al gimnasio): la línea de nivel. Se lleva la línea a la altura del promedio y, al soltarla, las barras se
  // emparejan: lo que sobra arriba llena lo que falta abajo.
  const NT = { base: 186, h: 140 };
  XG.suelta('nivel-tribuna', {
    guia: [['drag', 'Lleva la línea a la altura del promedio y suéltala: las barras se emparejan.', DRAG]],
    alto: 214, ms: 2000, pie: 'Lleva la línea de nivel y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: 0.5, ini: 0, cara: XG.asa.v, en: x => [306, NT.base - x / t.max * NT.h], de: (px, py) => (NT.base - py) / NT.h * t.max }),
    meta: t => media(t.d),
    dib(t, x, K, p, f) {
      const Y = y => NT.base - y / t.max * NT.h, M = media(t.d), n = t.d.length, w = 230 / n;
      let s = K.t(20, 22, t.et, 's tm', 'start');
      for (let y = 0; y <= t.max; y += t.max / 4) s += K.l(34, Y(y), 290, Y(y), y ? 'ls' : 'lm') + K.t(30, Y(y) + 4, r2(y), 's tm', 'end');
      t.d.forEach((d, i) => { const h = d + (M - d) * Math.min(1, f), bx = 44 + i * w; s += K.r(bx, Y(h), w - 8, NT.base - Y(h), 'fa', 2) + (f > 0 ? '' : K.t(bx + (w - 8) / 2, NT.base + 14, d, 's tm')); });
      s += K.l(34, Y(x), 300, Y(x), 'lg gr d');
      if (f >= 1) s += K.r(240, Y(x) - 26, 54, 20, casi(x, M) ? 'bien' : 'mal', 4) + K.t(267, Y(x) - 11, r2(x), 's');
      return s;
    },
    falla: (t, x) => `Con la línea en ${x}, las barras juntarían ${r2(x * t.d.length)}, pero entre todas suman ${suma(t.d)}.`,
    cuenta: t => `$\\tfrac{${t.d.join(' + ')}}{${t.d.length}} = ${r2(media(t.d))}$`,
  });

  // ══════════════ icf-ma-datos-3 · Muestras y conclusiones (la encuestadora del municipio) ══════════════

  // La encuesta del estadio: se hizo solo a la salida del partido. Se repara repartiendo las entrevistas por zonas con la misma
  // mezcla del municipio; al lanzar, la camioneta recorre las zonas y sale la composición de la muestra.
  const EE = { x: [68, 172, 276], base: 190, h: 110, z: [[14, 122], [126, 218], [222, 326]] };
  const eeY = (p, x) => EE.base - x / p.n * EE.h;
  const eeSol = p => Object.fromEntries(p.pct.map((q, i) => [`z${i}`, p.n * q / 100]));
  XG.ensayo('encuesta-estadio', {
    guia: [['drag', 'Sube las entrevistas de cada zona y toca ▶: la camioneta recorre el municipio.', DRAG]],
    pie: 'Reparte las entrevistas por zona y lanza la camioneta.', alto: () => 240, ms: 2800,
    lanza: () => [314, 220],
    ini: p => Object.fromEntries(p.pct.map((_, i) => [`z${i}`, 0])),
    asas: p => p.pct.map((_, i) => ({ k: `z${i}`, min: 0, max: p.n, paso: p.paso, cara: XG.asa.v, en: v => [EE.x[i], eeY(p, v[`z${i}`])], de: (x, y) => (EE.base - y) / EE.h * p.n })),
    logra: (v, p) => p.pct.every((q, i) => casi(v[`z${i}`], p.n * q / 100)),
    resultado: (v, p) => { const T = suma(p.pct.map((_, i) => v[`z${i}`])); return T ? `Tu muestra: ${T} entrevistas, ${p.zonas.map((z, i) => `${z} ${r2(v[`z${i}`] / T * 100)} %`).join(', ')}.` : 'La camioneta volvió sin entrevistas.'; },
    sol: p => eeSol(p), texto: p => p.zonas.map((z, i) => `${z} ${p.n * p.pct[i] / 100}`).join(', '),
    aviso: (v, p) => `Son ${p.n} entrevistas en total y cada zona lleva su parte: el porcentaje de la zona, pero de las ${p.n} entrevistas, no de la población.`,
    bien: (v, p) => `${p.zonas.map((z, i) => `${p.pct[i]} % de ${p.n} = ${p.n * p.pct[i] / 100}`).join('; ')}. La muestra ya se parece al municipio, no solo a quien va al estadio.`,
    lee: (v, p) => `$${p.pct.map((_, i) => v[`z${i}`]).join(' + ')} = ${suma(p.pct.map((_, i) => v[`z${i}`]))}$`,
    dib(v, K, p, t, mem) {
      let s = '';
      EE.z.forEach(([a, b], i) => {
        s += K.r(a, 24, b - a, 176, ['fa', 'fg', 'fo'][i], 10) + K.t((a + b) / 2, 42, p.zonas[i], 's') + K.t((a + b) / 2, 58, `${p.pct[i]} % del pueblo`, 's tm');
        const x = EE.x[i], y = eeY(p, v[`z${i}`]);
        s += K.l(x, EE.base, x, EE.base - EE.h, 'lm') + K.r(x - 9, y, 18, EE.base - y, 'fc', 3) + K.t(x + 16, y + 4, v[`z${i}`], 's', 'start');
        mem.rastros.forEach(r => { s += K.l(x - 12, eeY(p, r.v[`z${i}`]), x + 12, eeY(p, r.v[`z${i}`]), 'lm rastro'); });
      });
      // El estadio de la primera encuesta, tachado.
      s += K.r(24, 168, 26, 16, 'fc', 8) + K.l(20, 164, 54, 188, 'lf') + K.t(37, 196, 'estadio', 's tm');
      const T = suma(p.pct.map((_, i) => v[`z${i}`]));
      s += K.t(14, 224, `entrevistas: ${T} de ${p.n}`, 's tm', 'start');
      if (t > 0) { const k = Math.min(2.99, t * 3), i = Math.floor(k), x = EE.z[i][0] + (EE.z[i][1] - EE.z[i][0]) * (k - i); s += K.r(x - 12, 202, 24, 10, 'fF', 4) + K.c(x - 6, 214, 3, 'fk') + K.c(x + 6, 214, 3, 'fk'); }
      return s;
    },
  });

  // ¿En cada barrio gana la mayoría? Un porcentaje de la muestra prefiere el parque. Se pinta cuántos lo prefieren en cada barrio
  // hasta un caso que desmienta «en cada barrio la mayoría prefiere el parque».
  const MB = { g: [[22, 6], [184, 4]], c: 15, ry: 186, w: 136 };
  const mbOk = (v, p) => v.a + v.b === p.si && (2 * v.a < p.n[0] || 2 * v.b < p.n[1]);
  XG.tacto('mayoria-barrios', {
    guia: [['drag', 'Mueve el pincel de cada barrio para pintar cuántos prefieren el parque.', DRAG]],
    pie: 'Arrastra el pincel bajo cada barrio.', alto: () => 214,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: p.n[i], paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [MB.g[i][0] + v[k] / p.n[i] * MB.w, MB.ry], de: x => (x - MB.g[i][0]) / MB.w * p.n[i] })),
    ok: (v, p) => mbOk(v, p),
    sol: p => { for (let a = 0; a <= p.n[0]; a += p.paso) if (p.si - a >= 0 && p.si - a <= p.n[1] && mbOk({ a, b: p.si - a }, p)) return { a, b: p.si - a }; return { a: 0, b: 0 }; },
    texto: p => `que en algún barrio menos de la mitad prefiera el parque y que en total sean ${p.si}`,
    vivo: (v, p) => `en total: ${v.a + v.b} de ${p.n[0] + p.n[1]}`,
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fc', 4) + K.t(170, 28, '«En cada barrio la mayoría quiere el parque»', 's');
      ['a', 'b'].forEach((k, i) => {
        const [x0, filas] = MB.g[i], n = p.n[i], per = n / filas, w = MB.w / per;
        s += K.t(x0 + MB.w / 2, 56, `${p.barrios[i]}: ${n}`, 's tm');
        for (let j = 0; j < n; j++) s += K.c(x0 + (j % per) * w + w / 2, 70 + Math.floor(j / per) * MB.c, 4.5, j < v[k] ? 'fG' : 'fc');
        s += K.l(x0, MB.ry, x0 + MB.w, MB.ry, 'lm gr');
        if (f) s += K.f(f, K.t(x0 + MB.w / 2, 206, `${r2(v[k] / n * 100)} %`, `s ${2 * v[k] < n ? 'tf' : 'to'}`));
      });
      return s;
    },
    aviso: (v, p) => (v.a + v.b !== p.si ? `En total tienen que ser ${p.si} de ${p.n[0] + p.n[1]}: así la muestra completa da el porcentaje del enunciado.` : 'Así en los dos barrios gana el parque. Carga más votos en un barrio para que en el otro queden menos de la mitad.'),
    bien: (v, p) => `En total ${p.si} de ${p.n[0] + p.n[1]}, pero en ${2 * v.a < p.n[0] ? p.barrios[0] : p.barrios[1]} no llega a la mitad. Un porcentaje global no dice lo que pasa en cada grupo.`,
    lee: (v, p) => `$\\tfrac{${v.a}}{${p.n[0]}} = ${r2(v.a / p.n[0] * 100)}\\,\\%, \\; \\tfrac{${v.b}}{${p.n[1]}} = ${r2(v.b / p.n[1] * 100)}\\,\\%$`,
  });

  // El lago de los peces marcados: con la proporción de marcados en la pesca se estima cuántos peces hay. Se pone el tamaño del
  // lago (los peces se redibujan con esa proporción) y la red saca su pesca.
  const LM = { a: 84, w: 150, ry: 222 };
  const lmSol = p => p.marcados * p.pesca / p.conMarca;
  XG.ensayo('lago-marcados', {
    guia: [['drag', 'Mueve la palanca del tamaño del lago y toca ▶: la red saca una pesca.', DRAG]],
    pie: 'Estima cuántos peces hay y lanza la red.', alto: () => 240, ms: 2600, vive: true,
    lanza: () => [314, 196],
    ini: p => ({ N: p.min }),
    asas: p => [{ k: 'N', min: p.min, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [enR(LM.a, LM.w, p.min, p.max, v.N), LM.ry], de: x => deR(LM.a, LM.w, p.min, p.max, x) }],
    logra: (v, p) => casi(v.N, lmSol(p)),
    resultado: (v, p) => `En un lago de ${v.N} con ${p.marcados} marcados, una pesca de ${p.pesca} traería unos ${r2(p.pesca * p.marcados / v.N)} marcados; salieron ${p.conMarca}.`,
    sol: p => ({ N: lmSol(p) }), texto: p => `unos ${lmSol(p)} peces`,
    aviso: (v, p) => `En la pesca, ${p.conMarca} de ${p.pesca} tenían marca. En el lago entero, los ${p.marcados} marcados deben ser esa misma fracción del total.`,
    bien: (v, p) => `${p.conMarca} de ${p.pesca} es la fracción ${r2(p.conMarca / p.pesca)}; si ${p.marcados} son esa fracción del lago, hay ${p.marcados} ÷ ${r2(p.conMarca / p.pesca)} = ${lmSol(p)} peces.`,
    lee: (v, p) => `$\\tfrac{${p.marcados}}{${v.N}} \\overset{?}{=} \\tfrac{${p.conMarca}}{${p.pesca}}$`,
    dib(v, K, p, t, mem) {
      const R = (mem.reloj || 0), n = Math.round(v.N / 10), mk = Math.round(p.marcados / 10);
      let s = `<ellipse class="xf fa" cx="160" cy="108" rx="150" ry="80"/>`;
      for (let k = 0; k < n; k++) {
        const fi = k * 2.399, rad = 0.2 + 0.72 * ((k * 37) % 100) / 100, ang = fi + (t > 0 ? 0 : R * 0.3 * (k % 2 ? 1 : -1));
        const x = 160 + 132 * rad * Math.cos(ang), y = 108 + 64 * rad * Math.sin(ang);
        s += `<ellipse class="xf ${k < mk ? 'fG' : 'fc'}" cx="${K.n(x)}" cy="${K.n(y)}" rx="5" ry="2.6"/>`;
      }
      s += K.t(334, 20, `marcados: ${p.marcados}`, 's tg', 'end') + K.t(334, 36, `pesca: ${p.conMarca} de ${p.pesca}`, 's', 'end');
      mem.rastros.forEach((r, k) => { s += K.t(6, 20 + k * 13, `${r.v.N}`, 's tm rastro', 'start'); });
      if (t > 0) {
        const x = 30 + 250 * Math.min(1, t);
        s += K.l(x, 36, x, 180, 'lm gr') + K.r(x - 30, 36, 30, 144, 'fn d', 4);
        if (t >= 1) { const esp = p.pesca * p.marcados / v.N; s += K.r(104, 90, 112, 36, casi(esp, p.conMarca) ? 'bien' : 'mal', 6) + K.t(160, 106, `${r2(esp)} marcados`, 's') + K.t(160, 120, `esperados en ${p.pesca}`, 's tm'); }
      }
      return s + riel(K, LM.ry, LM.a, LM.w, p.min, p.max, p.paso, 'peces', v.N);
    },
  });

  // El afiche de campaña: con el eje cortado, una diferencia pequeña se ve enorme. Se sube el piso del eje hasta que la barra de
  // una candidata se vea las veces pedidas la del otro; el afiche solo se imprime al comprobar.
  const AP = { base: 190, h: 150 };
  const apY = (p, x) => AP.base - x / p.top * AP.h;
  const apSol = p => (p.k * p.b - p.a) / (p.k - 1);
  XG.tacto('afiche-piso', {
    guia: [['drag', 'Sube el piso del eje en la regla; el afiche se imprime al comprobar.', DRAG]],
    pie: 'Arrastra el piso del eje.', alto: () => 222,
    ini: () => ({ piso: 0 }),
    asas: p => [{ k: 'piso', min: 0, max: p.b - 1, paso: 1, cara: XG.asa.v, en: v => [44, apY(p, v.piso)], de: (x, y) => (AP.base - y) / AP.h * p.top }],
    ok: (v, p) => casi(p.a - v.piso, p.k * (p.b - v.piso)),
    sol: p => ({ piso: apSol(p) }), texto: p => `el eje empieza en ${apSol(p)} %`,
    vivo: v => `el eje empieza en ${v.piso} %`,
    dib(v, K, p, f) {
      // La regla con el piso y los datos reales, a escala desde 0.
      let s = K.t(44, 26, 'regla', 's tm');
      for (let x = 0; x <= p.top; x += 10) s += K.l(38, apY(p, x), 50, apY(p, x), 'lm') + K.t(32, apY(p, x) + 4, x, 's tm', 'end');
      s += K.l(44, AP.base, 44, apY(p, p.top), 'lm') + K.l(34, apY(p, v.piso), 126, apY(p, v.piso), 'lg d');
      s += K.r(68, apY(p, p.a), 18, AP.base - apY(p, p.a), 'fa', 2) + K.r(98, apY(p, p.b), 18, AP.base - apY(p, p.b), 'fc', 2) + K.t(77, AP.base + 14, p.nom[0], 's tm') + K.t(107, AP.base + 14, p.nom[1], 's tm');
      // El afiche.
      s += K.r(150, 14, 180, 198, 'fc', 4) + K.r(150, 14, 180, 22, 'fz', 4) + K.t(240, 30, '¡VOTA BIEN!', 's tc');
      if (!f) return s + K.t(240, 120, 'se imprime', 's tm') + K.t(240, 136, 'al comprobar', 's tm');
      const top = Math.max(p.a, p.b), Y = x => 184 - (x - v.piso) / (top - v.piso) * 124;
      s += K.f(f, K.r(186, Y(p.a), 40, 184 - Y(p.a), 'fA', 2) + K.r(254, Y(p.b), 40, 184 - Y(p.b), 'fM', 2) + K.t(206, Y(p.a) - 6, `${p.a} %`, 's') + K.t(274, Y(p.b) - 6, `${p.b} %`, 's') + K.l(170, 184, 310, 184, 'lm') + K.t(166, 188, v.piso, 's tm', 'end') + K.t(206, 202, p.nom[0], 's tm') + K.t(274, 202, p.nom[1], 's tm'));
      return s;
    },
    aviso: (v, p) => `En el afiche cada barra mide lo que su dato sobresale del piso: ${p.a} − piso y ${p.b} − piso. La primera tiene que ser ${p.k} veces la segunda.`,
    bien: (v, p) => `Desde ${apSol(p)}, ${p.nom[0]} sobresale ${p.a - apSol(p)} y ${p.nom[1]} ${p.b - apSol(p)}: se ve ${p.k} veces más alta, aunque la diferencia real es de ${p.a - p.b} puntos.`,
    lee: (v, p) => `$${p.a} - ${v.piso} = ${p.k} \\cdot (${p.b} - ${v.piso})$`,
  });

  // Juntar dos sondeos: el del centro y el de la vereda tienen tamaños distintos. Se sube el porcentaje de la vereda hasta que,
  // juntos, den lo publicado. Los tubos son anchos como su muestra: el más ancho pesa más.
  const JS = { base: 186, h: 140 };
  const jsY = x => JS.base - x / 100 * JS.h;
  const jsSol = p => (p.total * (p.n1 + p.n2) - p.p1 * p.n1) / p.n2;
  XG.tacto('junta-sondeos', {
    guia: [['drag', 'Sube o baja el nivel del sondeo de la vereda hasta que los dos juntos den lo publicado.', DRAG]],
    pie: 'Arrastra el nivel del tubo de la vereda.', alto: () => 222,
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 100, paso: 5, cara: XG.asa.v, en: v => [184, jsY(v.x)], de: (x, y) => (JS.base - y) / JS.h * 100 }],
    ok: (v, p) => casi(v.x, jsSol(p)),
    sol: p => ({ x: jsSol(p) }), texto: p => `${jsSol(p)} % en la vereda`,
    dib(v, K, p, f) {
      let s = K.t(14, 24, '% que dice sí', 's tm', 'start');
      for (let x = 0; x <= 100; x += 20) s += K.l(34, jsY(x), 320, jsY(x), x ? 'ls' : 'lm') + K.t(30, jsY(x) + 4, `${x}`, 's tm', 'end');
      const tubo = (x, w, lv, cls, et) => K.r(x, jsY(100), w, JS.h, 'fc', 4) + K.r(x, jsY(lv), w, JS.base - jsY(lv), cls, 4) + K.t(x + w / 2, JS.base + 16, et, 's tm');
      s += tubo(50, p.n1 / 2, p.p1, 'fa', `${p.lugares[0]} (${p.n1})`) + K.t(50 + p.n1 / 4, jsY(p.p1) - 6, `${p.p1} %`, 's');
      s += tubo(184 - p.n2 / 4, p.n2 / 2, v.x, 'fg', `${p.lugares[1]} (${p.n2})`);
      s += K.r(254, jsY(100), 56, JS.h, 'fc', 4) + K.l(248, jsY(p.total), 316, jsY(p.total), 'lg gr') + K.t(282, jsY(p.total) - 6, `${p.total} %`, 's tg') + K.t(282, JS.base + 16, 'publicado', 's tm');
      if (f) { const j = (p.p1 * p.n1 + v.x * p.n2) / (p.n1 + p.n2); s += K.f(f, K.r(254, jsY(j), 56, JS.base - jsY(j), 'fo', 4) + K.t(282, jsY(j) + 16, `${r2(j)} %`, 's')); }
      return s;
    },
    aviso: (v, p) => `No es el punto medio entre ${p.p1} % y lo de la vereda: el centro tiene ${p.n1} encuestados y la vereda ${p.n2}. Cuenta personas: ${p.total} % de ${p.n1 + p.n2} dicen sí.`,
    bien: (v, p) => `${p.total} % de ${p.n1 + p.n2} son ${p.total * (p.n1 + p.n2) / 100}; el centro aporta ${p.p1 * p.n1 / 100}; quedan ${(p.total * (p.n1 + p.n2) - p.p1 * p.n1) / 100} de ${p.n2}: el ${jsSol(p)} %.`,
    lee: (v, p) => `$\\tfrac{${p.p1 * p.n1 / 100} + ${r2(v.x * p.n2 / 100)}}{${p.n1 + p.n2}} = ${r2((p.p1 * p.n1 + v.x * p.n2) / (p.n1 + p.n2))}\\,\\%$`,
  });

  // Más, pero menos: el colegio con más estudiantes que reciclan no es por fuerza el de mayor porcentaje. Se arma el colegio B
  // (su tamaño y cuántos reciclan) hasta un caso que lo demuestre.
  const MP = { base: 192, h: 140, max: 200 };
  const mpY = x => MP.base - x / MP.max * MP.h;
  const mpOk = (v, p) => v.R > p.a[0] && v.R * p.a[1] < p.a[0] * v.T;
  XG.tacto('mas-pero-menos', {
    guia: [['drag', 'Arrastra el tamaño del colegio B (asa derecha) y cuántos reciclan (asa izquierda).', DRAG]],
    pie: 'Arrastra las dos asas del colegio B.', alto: () => 222,
    ini: () => ({ T: 20, R: 0 }),
    asas: () => [
      { k: 'T', min: 20, max: MP.max, paso: 20, limita: v => v.R <= v.T, cara: XG.asa.v, en: v => [268, mpY(v.T)], de: (x, y) => (MP.base - y) / MP.h * MP.max },
      { k: 'R', min: 0, max: MP.max, paso: 5, limita: v => v.R <= v.T, cara: XG.asa.v, en: v => [206, mpY(v.R)], de: (x, y) => (MP.base - y) / MP.h * MP.max },
    ],
    ok: (v, p) => mpOk(v, p),
    sol: p => { for (let T = 20; T <= MP.max; T += 20) for (let R = 0; R <= T; R += 5) if (mpOk({ T, R }, p)) return { T, R }; return { T: 20, R: 0 }; },
    texto: p => `más de ${p.a[0]} que reciclan y menos del ${r2(p.a[0] / p.a[1] * 100)} %`,
    vivo: v => `B: ${v.R} de ${v.T} reciclan`,
    dib(v, K, p, f) {
      let s = K.r(10, 8, 320, 30, 'fc', 4) + K.t(170, 28, '«Donde más reciclan, mayor porcentaje»', 's');
      for (let x = 0; x <= MP.max; x += 50) s += K.l(34, mpY(x), 300, mpY(x), x ? 'ls' : 'lm') + K.t(30, mpY(x) + 4, x, 's tm', 'end');
      const edif = (x, T, R, et) => K.r(x, mpY(T), 50, MP.base - mpY(T), 'fc', 2) + K.r(x, mpY(R), 50, MP.base - mpY(R), 'fo', 2) + K.t(x + 25, MP.base + 16, et, 's tm');
      s += edif(80, p.a[1], p.a[0], 'colegio A') + K.t(105, mpY(p.a[1]) - 6, `${p.a[0]} de ${p.a[1]}`, 's') + edif(212, v.T, v.R, 'colegio B');
      if (f) s += K.f(f, K.t(105, mpY(p.a[1]) - 22, `${r2(p.a[0] / p.a[1] * 100)} %`, 's to') + K.t(237, Math.max(52, mpY(v.T) - 8), `${r2(v.R / v.T * 100)} %`, `s ${mpOk(v, p) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.R <= p.a[0] ? `Primero B necesita más estudiantes que reciclan que A: más de ${p.a[0]}.` : 'Así B también gana en porcentaje. Haz el colegio B más grande sin que reciclen tantos.'),
    bien: (v, p) => `B tiene ${v.R} que reciclan, más que los ${p.a[0]} de A, pero sobre ${v.T} es el ${r2(v.R / v.T * 100)} %: contar y comparar proporciones no es lo mismo.`,
    lee: (v, p) => `$\\tfrac{${v.R}}{${v.T}} = ${r2(v.R / v.T * 100)}\\,\\% \\;\\text{y}\\; \\tfrac{${p.a[0]}}{${p.a[1]}} = ${r2(p.a[0] / p.a[1] * 100)}\\,\\%$`,
  });

  // En movimiento (al gimnasio): de la muestra a la ciudad. Se lleva el contador hasta la estimación y, al soltarlo, la ciudad se
  // ilumina en esa proporción.
  const EC = { x0: 30, w: 270, y: 168 };
  XG.suelta('estima-ciudad', {
    guia: [['drag', 'Lleva el contador hasta tu estimación para toda la ciudad y suéltalo.', DRAG]],
    alto: 214, ms: 1900, pie: 'Lleva el contador y suéltalo.',
    asa: t => ({ min: 0, max: t.pob / 1000, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [EC.x0 + x / (t.pob / 1000) * EC.w, EC.y], de: px => (px - EC.x0) / EC.w * t.pob / 1000 }),
    meta: t => t.pob * t.si / t.n / 1000,
    dib(t, x, K, p, f) {
      const M = t.pob / 1000, ed = 12;
      let s = K.t(20, 22, `muestra al azar: ${t.si} de ${t.n}`, 's tg', 'start');
      for (let i = 0; i < ed; i++) {
        const h = 40 + ((i * 53) % 70), bx = EC.x0 + i * (EC.w / ed), luz = f > 0 && i < Math.round(ed * (x / M) * Math.min(1, f));
        s += K.r(bx + 2, 140 - h, EC.w / ed - 4, h, luz ? 'fG' : 'fz', 2);
      }
      s += K.l(EC.x0, EC.y, EC.x0 + EC.w, EC.y, 'lm gr');
      for (let k = 0; k <= 4; k++) s += K.l(EC.x0 + k * EC.w / 4, EC.y + 6, EC.x0 + k * EC.w / 4, EC.y + 12, 'lm') + K.t(EC.x0 + k * EC.w / 4, EC.y + 26, mil(t.pob * k / 4), 's tm');
      if (f >= 1) { const cx = Math.max(40, Math.min(300, EC.x0 + x / M * EC.w)); s += K.r(cx - 34, 144, 68, 18, casi(x, t.pob * t.si / t.n / 1000) ? 'bien' : 'mal', 4) + K.t(cx, 158, mil(x * 1000), 's'); }
      return s;
    },
    falla: (t, x) => `${mil(x * 1000)} de ${mil(t.pob)} es el ${r2(x * 1000 / t.pob * 100)} %, y en la muestra fue el ${r2(t.si / t.n * 100)} %.`,
    cuenta: t => `$\\tfrac{${t.si}}{${t.n}} \\cdot ${t.pob} = ${t.pob * t.si / t.n}$`,
  });

  return { r2, casi, mil, media, mediana, moda };
})();
;
//#archivo js/games/ma-azar.js
// Preicfes · Matemáticas · mundo icf-ma-azar: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Cuatro ambientes: la heladería de la feria (sumar o multiplicar), la carpa de premios (orden o no), la ruleta nocturna
// (probabilidad simple) y la libreta de doble entrada (tablas y eventos que dependen). Nada dice la respuesta mientras se
// arma: los números que la delatan salen al comprobar o al correr la escena con lo que armó el estudiante.
const MAZAR = (() => {
  const R = Math.round;
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const C = (n, k) => (k < 0 || k > n ? 0 : fact(n) / (fact(k) * fact(n - k)));
  const P = (n, k) => (k < 0 || k > n ? 0 : fact(n) / fact(n - k));
  // Busca en una rejilla de valores enteros la primera combinación que cumple.
  const busca = (rangos, ok) => {
    const ks = Object.keys(rangos);
    const va = (i, v) => {
      if (i === ks.length) return ok(v) ? v : null;
      const [a, b] = rangos[ks[i]];
      for (let x = a; x <= b; x++) { const r = va(i + 1, { ...v, [ks[i]]: x }); if (r) return r; }
      return null;
    };
    return va(0, {});
  };
  // Palanca del tablero (como el taxímetro): se arrastra a lo largo de un riel.
  const lev = (k, y, x0, w, min, max, paso = 1) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h,
    en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const riel = (K, y, x0, w, min, max, paso, et, val) => {
    let s = K.t(12, y + 4, et, 's tm', 'start') + K.l(x0, y, x0 + w, y, 'lm gr');
    for (let q = min; q <= max + 1e-9; q += paso) s += K.l(x0 + (q - min) / (max - min) * w, y - 3, x0 + (q - min) / (max - min) * w, y + 3, 'lm');
    return s + K.t(x0 + w + 10, y + 4, val, 's ta', 'start');
  };
  const ticket = (K, x, y, w, l1, l2) => K.r(x, y, w, l2 ? 40 : 24, 'fg', 6) + K.t(x + w / 2, y + 16, l1, 's tg') + (l2 ? K.t(x + w / 2, y + 32, l2, 's tg') : '');
  const caja = (K, x, y, w, txt, bien) => K.r(x, y, w, 22, bien ? 'bien' : 'mal', 5) + K.t(x + w / 2, y + 15, txt, 's');
  const fr = (a, b) => `${a}/${b}`;
  const rastros = (K, mem, x, y, f, a = 'end') => (mem.rastros.length ? K.t(x, y, mem.rastros.map(r => f(r.v)).join('   '), 's tm rastro', a) : '');

  // ══════════════════════════ Lección 1 · la heladería de la feria: ¿se suma o se multiplica? ══════════════════════════

  // 1 · Ensayo: se arma la vitrina (sabores y toppings) y la máquina enumera las copas; deben salir las copas pedidas y,
  // a la vez, los pedidos de una sola cosa. El error de sumar cuando se multiplica sale en la misma corrida.
  const vitrina = p => v => v.a * v.b === p.copas && v.a + v.b === p.sueltos && v.b > v.a;
  XG.ensayo('heladeria-copas', {
    guia: [['drag', 'Mueve las palancas de sabores y toppings y toca ▶: la máquina arma todas las copas posibles.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la vitrina con las dos palancas y pon a correr la máquina.', alto: () => 252, ms: 2400, vive: true,
    lanza: () => [314, 222],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [lev('a', 208, 92, 150, 1, 9), lev('b', 236, 92, 150, 1, 9)],
    logra: (v, p) => vitrina(p)(v),
    resultado: v => `Tu vitrina dio ${v.a * v.b} copas de sabor y topping, y ${v.a + v.b} pedidos de una sola cosa.`,
    sol: p => busca({ a: [1, 9], b: [1, 9] }, vitrina(p)),
    texto: p => { const s = busca({ a: [1, 9], b: [1, 9] }, vitrina(p)); return `${s.a} sabores y ${s.b} toppings`; },
    aviso: (v, p) => `Una copa es un sabor y además un topping: se multiplica. Un pedido suelto es una cosa o la otra: se suma. Busca dos números que den ${p.copas} al multiplicarlos y ${p.sueltos} al sumarlos.`,
    bien: v => `${v.a} · ${v.b} = ${v.a * v.b} copas (sabor y topping) y ${v.a} + ${v.b} = ${v.a + v.b} pedidos de una sola cosa.`,
    lee: v => `$${v.a} \\cdot ${v.b} = ${v.a * v.b} \\qquad ${v.a} + ${v.b} = ${v.a + v.b}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), n = a * b, hechas = t > 0 ? Math.floor(t * n + 1e-9) : 0, bob = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4) * 1.5;
      let s = '';
      for (let i = 0; i < 10; i++) s += K.r(i * 34, 0, 34, 10, i % 2 ? 'fc' : 'ff', 0);
      s += K.t(12, 32, 'sabores', 's tm', 'start') + K.t(12, 74, 'toppings', 's tm', 'start');
      for (let i = 0; i < a; i++) s += K.c(82 + i * 16, 28 + (i % 2 ? bob : -bob), 6.5, 'fA');
      for (let j = 0; j < b; j++) s += K.r(66, 66 + j * 13, 9, 9, 'ff', 2);
      if (t > 0) for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
        const k = j * a + i;
        s += K.p([[76 + i * 16, 66 + j * 13], [88 + i * 16, 66 + j * 13], [85 + i * 16, 76 + j * 13], [79 + i * 16, 76 + j * 13]], k < hechas ? 'fA' : 'fc');
      }
      s += ticket(K, 232, 20, 98, `pedido: ${p.copas} copas`, `y ${p.sueltos} sueltos`);
      if (t > 0) s += K.t(281, 82, `copas: ${hechas}`, 's ta');
      if (t >= 1) s += caja(K, 232, 92, 98, `${n} copas`, n === p.copas) + caja(K, 232, 120, 98, `${a + b} sueltos`, a + b === p.sueltos);
      s += rastros(K, mem, 330, 168, r => `${R(r.a)}·${R(r.b)}`);
      return s + riel(K, 208, 92, 150, 1, 9, 1, 'sabores', a) + riel(K, 236, 92, 150, 1, 9, 1, 'toppings', b);
    },
  });

  // 2 · Puentes y lanchas: tramos que se recorren seguidos (se multiplican) y la ruta aparte (se suma), dos condiciones a la vez.
  const viaB = (v, p) => p.ab * R(v.x);
  const puentes = p => v => p.ab * v.x + v.y === p.total && p.ab * v.x === p.veces * v.y;
  XG.tacto('puentes-ruta', {
    guia: [['drag', 'Sube o baja el asa del río para poner puentes y corre la de abajo para poner lanchas.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 1, y: 1 }), alto: () => 222, pie: 'Arrastra los puentes del río y las lanchas de abajo.',
    asas: () => [{ k: 'x', min: 1, max: 8, paso: 1, cara: XG.asa.v, en: v => [240, 150 - v.x * 14], de: (x, y) => (150 - y) / 14 },
      { k: 'y', min: 1, max: 8, paso: 1, cara: XG.asa.h, en: v => [60 + v.y * 22, 206], de: x => (x - 60) / 22 }],
    ok: (v, p) => puentes(p)(v),
    sol: p => busca({ x: [1, 8], y: [1, 8] }, puentes(p)),
    texto: p => { const s = busca({ x: [1, 8], y: [1, 8] }, puentes(p)); return `${s.x} puentes y ${s.y} lanchas`; },
    vivo: v => `${R(v.x)} puentes · ${R(v.y)} lanchas`,
    dib(v, K, p, f) {
      const x = R(v.x), y = R(v.y);
      let s = K.r(226, 8, 28, 210, 'fa', 6);
      for (let i = 0; i < p.ab; i++) { const o = (i - (p.ab - 1) / 2) * 9; s += K.pl([[40, 110], [96 + o, 70 + o], [170, 44]], 'lm'); }
      for (let i = 0; i < x; i++) { const o = (i - (x - 1) / 2) * 8; s += K.pl([[170, 44], [236, 62 + o], [300, 110]], 'la gr'); }
      for (let j = 0; j < y; j++) s += K.pl([[40, 110], [80, 150 + j * 6], [262, 150 + j * 6], [300, 110]], 'lg d');
      [[40, 110, 'A'], [170, 44, 'B'], [300, 110, 'C']].forEach(([cx, cy, n]) => { s += K.c(cx, cy, 13, 'fz') + K.t(cx, cy + 5, n, 'b'); });
      s += K.t(40, 140, 'feria', 's tm') + K.t(300, 140, 'parqueo', 's tm') + K.t(240, 196, 'río', 's tm');
      return s + K.f(f, K.r(8, 4, 150, 50, 'fc', 6) + K.t(83, 22, `por B: ${p.ab} · ${x} = ${p.ab * x}`, 's ta') + K.t(83, 42, `directo: ${y}`, 's tg'));
    },
    aviso: (v, p) => `Por B hay ${p.ab} · ${R(v.x)} = ${viaB(v, p)} rutas y directo ${R(v.y)}: en total ${viaB(v, p) + R(v.y)}. Por B debe haber ${p.veces} veces lo de directo.`,
    bien: (v, p) => `Tramos seguidos se multiplican: ${p.ab} · ${v.x} = ${viaB(v, p)}. Ir por B o directo se suma: ${viaB(v, p)} + ${v.y} = ${p.total}.`,
    lee: (v, p) => `$${p.ab} \\cdot ${v.x} + ${v.y} = ${viaB(v, p) + v.y}$`,
  });

  // 3 · Los carnés de la feria: se corre un círculo sobre el otro hasta que el cruce cuente bien a toda la gente.
  const cxB = x => 250 - x * 5.2;
  XG.tacto('carnet-feria', {
    guia: [['drag', 'Corre el círculo de la derecha sobre el otro: lo que queda adentro de los dos es el cruce.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 222, pie: 'Arrastra el círculo de la derecha.',
    asas: p => [{ k: 'x', min: 0, max: p.b, paso: 1, cara: XG.asa.h, en: v => [cxB(v.x), 190], de: x => (250 - x) / 5.2 }],
    ok: (v, p) => p.a + p.b - v.x + p.nin === p.tot, sol: p => ({ x: p.a + p.b + p.nin - p.tot }), texto: p => `${p.a + p.b + p.nin - p.tot} compraron las dos cosas`,
    dib(v, K, p, f) {
      const x = R(v.x), c = cxB(v.x);
      let s = K.c(110, 108, 72, 'fa') + K.c(c, 108, 66, 'fg');
      s += K.t(110, 26, p.ea, 's ta') + K.t(Math.min(c, 290), 32, p.eb, 's tg') + K.t(330, 214, `ninguno: ${p.nin}`, 's tm', 'end');
      const der = Math.min(182, c + 66), izq = Math.max(c - 66, 38);
      s += K.t((38 + Math.min(izq, 182)) / 2, 114, p.a - x, 'b') + K.t((Math.max(der, 182) + c + 66) / 2, 114, p.b - x, 'b');
      if (x > 0) s += K.t((izq + der) / 2, 114, x, 'b tf');
      return s + K.f(f, K.t(150, 214, `${p.a - x} + ${x} + ${p.b - x} + ${p.nin} = ${p.a + p.b - x + p.nin}`, 's ta'));
    },
    aviso: (v, p) => `Así quedan ${p.a - R(v.x)} + ${R(v.x)} + ${p.b - R(v.x)} + ${p.nin} = ${p.a + p.b - R(v.x) + p.nin} personas, y en la feria hubo ${p.tot}.`,
    bien: (v, p) => `${p.a} + ${p.b} cuenta dos veces a los del cruce: ${p.a + p.b} + ${p.nin} − ${p.tot} = ${v.x} compraron las dos cosas.`,
    lee: (v, p) => `$${p.a} + ${p.b} - ${v.x} + ${p.nin} = ${p.tot}$`,
  });

  // 4 · Ensayo: el panel de luces. Se escoge cuántos interruptores y la máquina recorre todos los diseños: cada interruptor
  // duplica. Se logra con el menor número que alcanza lo pedido.
  const dis = n => 2 ** R(n);
  const minLuces = p => { let n = 1; while (dis(n) < p.min) n++; return n; };
  XG.ensayo('panel-patrones', {
    guia: [['drag', 'Corre la palanca para poner interruptores y toca ▶: el panel muestra todos sus diseños.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos interruptores tiene el panel y ponlo a correr.', alto: () => 228, ms: 2600,
    lanza: () => [314, 206],
    ini: () => ({ n: 1 }),
    asas: () => [lev('n', 206, 70, 180, 1, 10)],
    logra: (v, p) => dis(v.n) >= p.min && dis(v.n - 1) < p.min,
    resultado: (v, p) => `Con ${v.n} interruptores salieron ${dis(v.n)} diseños. ${dis(v.n) < p.min ? 'No alcanzan.' : dis(v.n - 1) >= p.min ? 'Alcanzan, pero sobra al menos un interruptor.' : 'Justo.'}`,
    sol: p => ({ n: minLuces(p) }),
    texto: p => `${minLuces(p)} interruptores`,
    aviso: (v, p) => `Con 1 interruptor hay 2 diseños y cada interruptor nuevo duplica los que había. Busca el primero que llegue a ${p.min}.`,
    bien: (v, p) => `${v.n - 1} interruptores dan ${dis(v.n - 1)}, que no alcanzan; ${v.n} dan ${dis(v.n)}, que sí llegan a ${p.min}.`,
    lee: v => `$2^{${v.n}} = ${dis(v.n)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), tot = 2 ** n, k = t > 0 ? Math.min(tot - 1, Math.floor(t * tot)) : 0, w = 28, x0 = 170 - n * w / 2;
      let s = K.r(12, 14, 316, 96, 'fc', 10);
      for (let i = 0; i < n; i++) {
        const on = t > 0 && ((k >> (n - 1 - i)) & 1), x = x0 + i * w + 5;
        s += K.r(x, 30, 18, 40, 'fz', 5) + K.c(x + 9, on ? 40 : 60, 7, on ? 'fG' : 'fM') + K.c(x + 9, 88, 5, on ? 'fG' : 'fc');
      }
      s += ticket(K, 20, 124, 150, `pedido: al menos ${p.min}`, 'con los menos posibles');
      if (t > 0) s += K.t(250, 140, `diseño ${k + 1}`, 'b ta');
      if (t >= 1) s += caja(K, 194, 150, 112, `${tot} diseños`, tot >= p.min && tot / 2 < p.min);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${dis(r.n)}`);
      return s + riel(K, 206, 70, 180, 1, 10, 1, 'luces', n);
    },
  });

  // 5 · La carta de sándwiches con dos combinaciones prohibidas: se alarga la carta de rellenos.
  XG.tacto('menu-veto', {
    guia: [['drag', 'Corre el borde derecho de la carta para poner más o menos rellenos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ r: 2 }), alto: () => 210, pie: 'Arrastra el borde de la carta de rellenos.',
    asas: () => [{ k: 'r', min: 2, max: 10, paso: 1, cara: XG.asa.h, en: v => [84 + v.r * 24, 186], de: x => (x - 84) / 24 }],
    ok: (v, p) => p.panes * v.r - p.veta === p.total, sol: p => ({ r: (p.total + p.veta) / p.panes }), texto: p => `${(p.total + p.veta) / p.panes} rellenos`,
    dib(v, K, p, f) {
      const r = R(v.r), panes = ['integral', 'blanco', 'maíz'];
      let s = '';
      for (let j = 0; j < r; j++) s += K.t(96 + j * 24, 26, j + 1, 's tm');
      panes.forEach((nm, i) => {
        s += K.t(80, 56 + i * 44, nm, 's', 'end');
        for (let j = 0; j < r; j++) {
          const vet = i === 0 && j < p.veta, x = 85 + j * 24, y = 36 + i * 44;
          s += K.r(x, y, 22, 34, vet ? 'fc' : 'fa', 5);
          if (vet) s += K.l(x + 4, y + 4, x + 18, y + 30, 'lf') + K.l(x + 18, y + 4, x + 4, y + 30, 'lf');
        }
      });
      s += K.l(84 + r * 24, 30, 84 + r * 24, 172, 'lm d');
      return s + K.f(f, K.t(200, 206, `${p.panes} · ${r} − ${p.veta} = ${p.panes * r - p.veta}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.r)} rellenos hay ${p.panes} · ${R(v.r)} = ${p.panes * R(v.r)} parejas, menos las ${p.veta} prohibidas: ${p.panes * R(v.r) - p.veta}.`,
    bien: (v, p) => `Cada pan va con cada relleno: ${p.panes} · ${v.r} = ${p.panes * v.r}; sin las ${p.veta} prohibidas quedan ${p.total}.`,
    lee: (v, p) => `$${p.panes} \\cdot ${v.r} - ${p.veta} = ${p.total}$`,
  });

  // 6 · El código de la taquilla: dos letras distintas y un dígito. Se arma cuántas letras hay en la rueda.
  const letras = p => busca({ k: [2, 10] }, v => v.k * (v.k - 1) * 10 === p.total);
  XG.tacto('codigo-casillas', {
    guia: [['drag', 'Sube o baja la pila de letras: la segunda casilla tiene las mismas menos la que ya se usó.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 2 }), alto: () => 214, pie: 'Arrastra la pila de letras.',
    asas: () => [{ k: 'k', min: 2, max: 10, paso: 1, cara: XG.asa.v, en: v => [96, 186 - v.k * 15], de: (x, y) => (186 - y) / 15 }],
    ok: (v, p) => v.k * (v.k - 1) * 10 === p.total, sol: p => letras(p), texto: p => `${letras(p).k} letras`,
    dib(v, K, p, f) {
      const k = R(v.k), L = 'ABCDEFGHIJ';
      let s = K.t(60, 206, '1.ª letra', 's tm') + K.t(150, 206, '2.ª letra', 's tm') + K.t(250, 206, 'dígito', 's tm');
      for (let i = 0; i < k; i++) {
        s += K.r(42, 178 - i * 15, 36, 13, 'fa', 3) + K.t(60, 189 - i * 15, L[i], 's');
        s += K.r(132, 178 - i * 15, 36, 13, i === 0 ? 'fc' : 'fa', 3) + K.t(150, 189 - i * 15, L[i], 's' + (i === 0 ? ' tm' : ''));
      }
      s += K.l(134, 190, 166, 178, 'lf');
      for (let d = 0; d < 10; d++) s += K.r(232, 178 - d * 15, 36, 13, 'fg', 3) + K.t(250, 189 - d * 15, d, 's');
      return s + K.f(f, K.t(170, 18, `${k} · ${k - 1} · 10 = ${k * (k - 1) * 10}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.k)} letras salen ${R(v.k)} · ${R(v.k) - 1} · 10 = ${R(v.k) * (R(v.k) - 1) * 10} códigos, y deben ser ${p.total}.`,
    bien: (v, p) => `La segunda letra no puede repetir la primera: ${v.k} · ${v.k - 1} · 10 = ${p.total} códigos.`,
    lee: v => `$${v.k} \\cdot ${v.k - 1} \\cdot 10 = ${v.k * (v.k - 1) * 10}$`,
  });

  // 7 · En movimiento: se apilan copas hasta el número que responde y, al soltar, se sirven una por una.
  XG.suelta('torre-copas', {
    guia: [['drag', 'Sube la torre de copas hasta el número que responde y suelta: se sirven una por una.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1600, pie: 'Apila las copas y suelta.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.v, en: x => [150, 214 - x * 6], de: (px, py) => (214 - py) / 6 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), llenas = f > 0 ? Math.floor(f * n + 1e-9) : 0;
      let s = K.r(60, 216, 220, 8, 'fz', 3);
      for (let q = 0; q <= 30; q += 5) s += K.l(104, 214 - q * 6, 112, 214 - q * 6, 'lm') + K.t(98, 218 - q * 6, q, 's tm', 'end');
      for (let i = 0; i < n; i++) { const y = 214 - (i + 1) * 6; s += K.p([[132, y], [168, y], [164, y + 6], [136, y + 6]], i < llenas ? 'fA' : 'fc'); }
      if (f >= 1) s += K.t(200, 214 - n * 6 + 4, `${n} copas`, 'ta', 'start');
      return s + K.c(260, 60, 22, 'fg') + K.t(260, 66, '?', 'b tg');
    },
    falla: (t, x) => `Apilaste ${x} copas. ${(t.e && t.e[x]) || 'Si se hace una cosa y además otra, se multiplica; si se lleva una sola, se suma.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 2 · la carpa de premios: ¿importa el orden? ══════════════════════════

  // 1 · Ensayo: candidatos y puestos. La máquina cuenta los podios (con orden) y los agrupa en comités (sin orden).
  const podio = p => v => v.k <= v.n && P(v.n, v.k) === p.podios && C(v.n, v.k) === p.comites;
  XG.ensayo('podio-o-comite', {
    guia: [['drag', 'Mueve las palancas de candidatos y puestos y toca ▶: los podios se juntan en comités.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma los candidatos y los puestos y pon a contar.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ n: 3, k: 1 }),
    asas: () => [{ ...lev('n', 212, 92, 150, 3, 10), limita: v => v.k <= v.n }, { ...lev('k', 240, 92, 150, 1, 5), limita: v => v.k <= v.n }],
    logra: (v, p) => podio(p)(v),
    resultado: v => `Con ${v.n} candidatos y ${v.k} puestos salieron ${P(v.n, v.k)} podios y ${C(v.n, v.k)} comités.`,
    sol: p => busca({ n: [3, 10], k: [1, 5] }, podio(p)),
    texto: p => { const s = busca({ n: [3, 10], k: [1, 5] }, podio(p)); return `${s.n} candidatos y ${s.k} puestos`; },
    aviso: (v, p) => `En un podio importa quién queda en cada puesto; en un comité no. Cada comité aparece en tantos podios como órdenes tienen sus miembros: ${p.podios} ÷ ${p.comites} dice cuántos órdenes.`,
    bien: v => `Con orden salen ${P(v.n, v.k)} podios; cada comité aparece ${fact(v.k)} veces, así que ${P(v.n, v.k)} ÷ ${fact(v.k)} = ${C(v.n, v.k)} comités.`,
    lee: v => `$${P(v.n, v.k)} \\div ${v.k}! = ${C(v.n, v.k)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), k = Math.min(R(v.k), n), pod = P(n, k), com = C(n, k);
      let s = '';
      for (let i = 0; i < n; i++) s += K.c(40 + i * 30, 26, 10, i < k && t > 0 ? 'fA' : 'fc') + K.t(40 + i * 30, 30, i + 1, 's');
      for (let i = 0; i < k; i++) { const h = 50 - i * 8; s += K.r(20 + i * 26, 150 - h, 24, h, i === 0 ? 'fg' : 'fa', 3) + K.t(32 + i * 26, 166, `${i + 1}.º`, 's tm'); }
      s += K.t(20, 92, 'podio', 's tm', 'start') + K.r(176, 120, 130, 30, 'fc', 8) + K.t(241, 166, 'comité', 's tm');
      for (let i = 0; i < k; i++) s += K.c(191 + i * 25, 112, 8, 'fa');
      s += ticket(K, 160, 50, 170, `pedido: ${p.podios} podios`, `y ${p.comites} comités`);
      if (t > 0) s += K.t(70, 186, `podios: ${Math.floor(Math.min(1, t * 2) * pod + 1e-9)}`, 's ta') + K.t(241, 186, `comités: ${t > 0.5 ? Math.floor((t - 0.5) * 2 * com + 1e-9) : 0}`, 's tg');
      if (t >= 1) s += K.t(156, 186, pod === p.podios && com === p.comites ? '✓' : '✗', pod === p.podios && com === p.comites ? 'b to' : 'b tf');
      s += rastros(K, mem, 330, 102, r => `${R(r.n)},${R(r.k)}`);
      return s + riel(K, 212, 92, 150, 3, 10, 1, 'candidatos', n) + riel(K, 240, 92, 150, 1, 5, 1, 'puestos', R(v.k));
    },
  });

  // 2 · Fichas iguales: se corre la raya que dice cuántas fichas son la misma letra; los órdenes que se ven distintos bajan.
  const iguales = p => busca({ a: [1, p.len] }, v => fact(p.len) / fact(v.a) === p.total);
  XG.tacto('fichas-iguales', {
    guia: [['drag', 'Corre la raya: las fichas de la izquierda son la misma letra repetida.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 1 }), alto: () => 190, pie: 'Arrastra la raya de las fichas iguales.',
    asas: p => [{ k: 'a', min: 1, max: p.len, paso: 1, cara: XG.asa.h, en: v => [37 + v.a * 46, 146], de: x => (x - 37) / 46 }],
    ok: (v, p) => fact(p.len) / fact(v.a) === p.total, sol: p => iguales(p), texto: p => `la A está ${iguales(p).a} veces`,
    dib(v, K, p, f) {
      const a = R(v.a), L = 'BCDEFGH';
      let s = K.t(170, 30, `una palabra de ${p.len} letras`, 's tm');
      for (let i = 0; i < p.len; i++) { const x = 40 + i * 46, ig = i < a; s += K.r(x, 60, 40, 48, ig ? 'fg' : 'fa', 8) + K.t(x + 20, 92, ig ? 'A' : L[i - a], 'b'); }
      s += K.l(37 + a * 46, 50, 37 + a * 46, 128, 'lf d');
      return s + K.f(f, K.t(170, 180, `${fact(p.len)} ÷ ${a}! = ${fact(p.len)} ÷ ${fact(a)} = ${fact(p.len) / fact(a)}`, 's ta'));
    },
    aviso: (v, p) => `Con la A ${R(v.a)} veces, los ${fact(p.len)} órdenes se dividen entre ${R(v.a)}! = ${fact(R(v.a))}: quedan ${fact(p.len) / fact(R(v.a))}.`,
    bien: (v, p) => `Las ${v.a} A se ordenan entre sí de ${fact(v.a)} maneras que se ven iguales: ${fact(p.len)} ÷ ${fact(v.a)} = ${p.total}.`,
    lee: (v, p) => `$\\dfrac{${p.len}!}{${v.a}!} = ${fact(p.len) / fact(v.a)}$`,
  });

  // 3 · Ensayo: el torneo todos contra todos. Se escoge cuántos equipos y el calendario dibuja cada partido.
  const equipos = p => busca({ n: [3, 14] }, v => v.n * (v.n - 1) / 2 === p.partidos);
  XG.ensayo('torneo-cruces', {
    guia: [['drag', 'Corre la palanca para poner equipos y toca ▶: se dibuja una línea por cada partido.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos equipos y arma el calendario.', alto: () => 236, ms: 2600,
    lanza: () => [314, 214],
    ini: () => ({ n: 3 }),
    asas: () => [lev('n', 214, 70, 170, 3, 14)],
    logra: (v, p) => v.n * (v.n - 1) / 2 === p.partidos,
    resultado: v => `Con ${v.n} equipos, el calendario tuvo ${v.n * (v.n - 1) / 2} partidos.`,
    sol: p => equipos(p), texto: p => `${equipos(p).n} equipos`,
    aviso: (v, p) => `Cada equipo juega con todos los demás, pero A contra B es el mismo partido que B contra A: cuenta con orden y divide entre 2 hasta llegar a ${p.partidos}.`,
    bien: v => `${v.n} · ${v.n - 1} = ${v.n * (v.n - 1)} con orden; cada partido salió dos veces: ${v.n * (v.n - 1) / 2}.`,
    lee: v => `$\\dfrac{${v.n} \\cdot ${v.n - 1}}{2} = ${v.n * (v.n - 1) / 2}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), E = n * (n - 1) / 2, m = t > 0 ? Math.floor(t * E + 1e-9) : 0, pt = i => K.at(124, 100, 80, 90 + i * 360 / n);
      let s = '', c = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (c < m) { const [a, b] = [pt(i), pt(j)]; s += K.l(a[0], a[1], b[0], b[1], 'la'); } c++; }
      for (let i = 0; i < n; i++) { const [x, y] = pt(i); s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, i + 1, 's'); }
      s += ticket(K, 236, 20, 96, `${p.partidos} partidos`);
      if (t > 0) s += K.t(284, 70, `partidos: ${m}`, 's ta');
      if (t >= 1) s += caja(K, 236, 80, 96, `${E} partidos`, E === p.partidos);
      s += rastros(K, mem, 330, 186, r => `${R(r.n)}→${R(r.n) * (R(r.n) - 1) / 2}`);
      return s + riel(K, 214, 70, 170, 3, 14, 1, 'equipos', n);
    },
  });

  // 4 · El jurado mixto: dos elecciones sin orden que se hacen a la vez. Se alarga la banca de los profesores.
  const banca = p => busca({ h: [2, 9] }, v => C(p.m, 2) * C(v.h, 2) === p.total);
  XG.tacto('jurado-bancas', {
    guia: [['drag', 'Corre el final de la banca de abajo para sentar más o menos profesores.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ h: 2 }), alto: () => 210, pie: 'Arrastra el final de la banca de abajo.',
    asas: () => [{ k: 'h', min: 2, max: 9, paso: 1, cara: XG.asa.h, en: v => [56 + v.h * 30, 150], de: x => (x - 56) / 30 }],
    ok: (v, p) => C(p.m, 2) * C(v.h, 2) === p.total, sol: p => banca(p), texto: p => `${banca(p).h} profesores`,
    dib(v, K, p, f) {
      const h = R(v.h);
      let s = K.t(16, 36, 'profesoras', 's tm', 'start') + K.r(40, 70, 36 * p.m + 10, 8, 'fz', 3);
      for (let i = 0; i < p.m; i++) s += K.c(63 + i * 36, 58, 11, 'fa');
      s += K.t(16, 120, 'profesores', 's tm', 'start') + K.r(40, 162, h * 30 + 4, 8, 'fz', 3);
      for (let i = 0; i < h; i++) s += K.c(60 + i * 30, 150, 10, 'fg');
      return s + K.f(f, K.t(170, 198, `${C(p.m, 2)} parejas · ${C(h, 2)} parejas = ${C(p.m, 2) * C(h, 2)} jurados`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.h)} profesores hay ${C(R(v.h), 2)} parejas de ellos; por ${C(p.m, 2)} parejas de profesoras dan ${C(p.m, 2) * C(R(v.h), 2)} jurados.`,
    bien: (v, p) => `De ${p.m} profesoras salen ${C(p.m, 2)} parejas y de ${v.h} profesores, ${C(v.h, 2)}: se escogen las dos cosas, ${C(p.m, 2)} · ${C(v.h, 2)} = ${p.total}.`,
    lee: (v, p) => `$\\tfrac{${p.m} \\cdot ${p.m - 1}}{2} \\cdot \\tfrac{${v.h} \\cdot ${v.h - 1}}{2} = ${p.total}$`,
  });

  // 5 · Lleva o deja: escoger los que se llevan es escoger los que se quedan. Se corre la raya del estante.
  const lleva = p => busca({ k: [0, p.n] }, v => C(p.n, v.k) === p.maneras && v.k > p.n / 2);
  XG.tacto('lleva-o-deja', {
    guia: [['drag', 'Corre la raya del estante: los libros de la izquierda se van en la maleta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 0 }), alto: () => 210, pie: 'Arrastra la raya del estante.',
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [36 + v.k * 34, 180], de: x => (x - 36) / 34 }],
    ok: (v, p) => C(p.n, v.k) === p.maneras && v.k > p.n / 2, sol: p => lleva(p), texto: p => `se lleva ${lleva(p).k} libros`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = K.r(26, 150, 290, 8, 'fz', 2);
      for (let i = 0; i < p.n; i++) { const h = 70 + (i * 37 % 5) * 8, x = 40 + i * 34, va = i < k; s += K.r(x, 150 - h - (va ? 14 : 0), 26, h, va ? 'fA' : 'fc', 3); }
      s += K.l(36 + k * 34, 40, 36 + k * 34, 166, 'lf d') + K.t(28, 24, 'se lleva', 's ta', 'start') + K.t(312, 24, 'se queda', 's tm', 'end');
      return s + K.f(f, K.t(170, 204, `escoger ${k} = dejar ${p.n - k}: ${C(p.n, k)} maneras`, 's ta'));
    },
    aviso: (v, p) => `Llevar ${R(v.k)} da ${C(p.n, R(v.k))} maneras. Escoger los que te llevas es lo mismo que escoger los que dejas.`,
    bien: (v, p) => `Llevarse ${v.k} es dejar ${p.n - v.k}: los dos dan ${p.maneras} maneras, y ${v.k} es más de la mitad.`,
    lee: (v, p) => `$\\binom{${p.n}}{${v.k}} = \\binom{${p.n}}{${p.n - v.k}} = ${p.maneras}$`,
  });

  // 6 · Dos libros amarrados: se amarran como un solo bloque que se ordena por dentro.
  const estante = p => busca({ n: [3, 8] }, v => 2 * fact(v.n - 1) === p.total);
  XG.tacto('libros-amarrados', {
    guia: [['drag', 'Corre el final del estante para poner más o menos libros; los dos amarrados van juntos.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ n: 3 }), alto: () => 200, pie: 'Arrastra el final del estante.',
    asas: () => [{ k: 'n', min: 3, max: 8, paso: 1, cara: XG.asa.h, en: v => [40 + v.n * 34, 172], de: x => (x - 40) / 34 }],
    ok: (v, p) => 2 * fact(v.n - 1) === p.total, sol: p => estante(p), texto: p => `${estante(p).n} libros`,
    dib(v, K, p, f) {
      const n = R(v.n);
      let s = K.r(26, 150, Math.max(60, n * 34 + 20), 8, 'fz', 2);
      for (let i = 0; i < n; i++) s += K.r(40 + i * 34, 76, 26, 74, i < 2 ? 'fg' : 'fa', 3);
      s += K.r(36, 104, 64, 10, 'ff', 4) + K.t(70, 64, 'amarrados', 's tf');
      return s + K.f(f, K.t(170, 194, `2 · ${n - 1}! = 2 · ${fact(n - 1)} = ${2 * fact(n - 1)}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.n)} libros, el bloque y los demás son ${R(v.n) - 1} cosas: ${R(v.n) - 1}! = ${fact(R(v.n) - 1)} órdenes, por 2 dentro del bloque.`,
    bien: (v, p) => `El bloque cuenta como un libro: ${v.n - 1}! = ${fact(v.n - 1)} órdenes, y por dentro se ordena de 2 maneras: ${p.total}.`,
    lee: v => `$2 \\cdot ${v.n - 1}! = ${2 * fact(v.n - 1)}$`,
  });

  // 7 · En movimiento: el martillo de la feria. Se sube el disco hasta el número que responde y, al soltar, sube de verdad.
  XG.suelta('martillo-feria', {
    guia: [['drag', 'Sube el disco hasta el número que responde y suelta: el martillo lo lanza.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1500, pie: 'Sube el disco y suelta.',
    asa: () => ({ min: 0, max: 45, paso: 1, ini: 0, cara: XG.asa.v, en: x => [200, 214 - x * 4], de: (px, py) => (214 - py) / 4 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const n = R(x), e = f > 0 ? 1 - (1 - f) ** 2 : 0, y = 214 - (f > 0 ? n * e : n) * 4, da = f >= 1 && n === t.r;
      let s = K.r(186, 26, 28, 194, 'fc', 6) + K.c(200, 20, 12, da ? 'fG' : 'fz');
      for (let q = 0; q <= 45; q += 5) s += K.l(214, 214 - q * 4, 222, 214 - q * 4, 'lm') + K.t(228, 218 - q * 4, q, 's tm', 'start');
      s += K.r(60, 206, 110, 14, 'fz', 4) + K.r(84, 170, 16, 40, 'fa', 3) + K.r(64, 160, 56, 18, 'ff', 4);
      s += K.r(188, y - 5, 24, 10, 'fA', 4);
      if (f >= 1) s += K.t(262, y + 4, n, 'b ta', 'start');
      return s;
    },
    falla: (t, x) => `Subió hasta ${x}. ${(t.e && t.e[x]) || 'Pregunta si cambiar el orden da otra cosa: si sí, no se divide; si no, se divide entre los órdenes.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 3 · la ruleta nocturna: favorables entre posibles ══════════════════════════

  // Giros de prueba: una sucesión fija (la misma cada vez) para que la frecuencia se acerque a la probabilidad.
  const giros = (seed, n, m) => { let s = seed % 2147483646 + 1; const r = []; for (let i = 0; i < n; i++) { s = s * 16807 % 2147483647; r.push(Math.floor((s - 1) / 2147483646 * m)); } return r; };
  const color = (q, o, c) => (q < o ? 0 : q < o + c ? 1 : 2);
  const pinta = p => v => v.o + v.c <= p.n && v.o * p.oroDe === p.n && v.c === p.veces * (p.n - v.o - v.c);

  // 1 · Ensayo, dos mundos: se pinta la ruleta (oro y coral) para que cumpla dos probabilidades; al girar 120 veces, las
  // barras de frecuencia se acercan a lo que se pintó.
  XG.ensayo('ruleta-pintada', {
    guia: [['drag', 'Pinta la ruleta con las dos palancas (oro y coral) y toca ▶: gira 120 veces y las barras cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta las casillas de la ruleta y ponla a girar.', alto: () => 262, ms: 3000, vive: true,
    lanza: () => [314, 234],
    ini: () => ({ o: 0, c: 0 }),
    asas: p => [{ ...lev('o', 220, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }, { ...lev('c', 248, 92, 150, 0, p.n), limita: v => v.o + v.c <= p.n }],
    logra: (v, p) => pinta(p)(v),
    resultado: (v, p) => { const g = giros(v.o * 13 + v.c * 7 + 5, 120, p.n).map(q => color(q, v.o, v.c)); return `En 120 giros salió oro ${g.filter(x => !x).length}, coral ${g.filter(x => x === 1).length} y gris ${g.filter(x => x === 2).length} veces.`; },
    sol: p => busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)),
    texto: p => { const s = busca({ o: [0, p.n], c: [0, p.n] }, pinta(p)); return `${s.o} de oro, ${s.c} coral y ${p.n - s.o - s.c} grises`; },
    aviso: (v, p) => `Oro debe ser una de cada ${p.oroDe} casillas. Con las que queden, coral tiene que tener ${p.veces} veces las casillas grises: reparte el resto en partes de 1 + ${p.veces}.`,
    bien: (v, p) => `${v.o} de ${p.n} es 1/${p.oroDe}; quedan ${p.n - v.o}: ${v.c} coral y ${p.n - v.o - v.c} grises, y el coral sale el doble de fácil.`,
    lee: (v, p) => `$P(\\text{oro}) = \\tfrac{${v.o}}{${p.n}} \\quad P(\\text{coral}) = \\tfrac{${v.c}}{${p.n}} \\quad P(\\text{gris}) = \\tfrac{${p.n - v.o - v.c}}{${p.n}}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = Math.max(0, Math.min(R(v.c), p.n - o)), ang = t > 0 ? (1 - (1 - t) ** 3) * 2160 : Math.sin((mem.reloj || 0) * 1.5) * 4;
      let s = '';
      for (let i = 0; i < p.n; i++) { const a = 90 - i * 360 / p.n - ang, cl = ['fG', 'ff', 'fc'][color(i, o, c)]; s += K.sec(96, 112, 80, a - 360 / p.n, a, cl); }
      s += K.c(96, 112, 10, 'fz') + K.p([[90, 20], [102, 20], [96, 36]], 'fk');
      const g = giros(o * 13 + c * 7 + 5, 120, p.n), hasta = t > 0 ? Math.floor(t * 120) : 0, cnt = [0, 0, 0];
      for (let i = 0; i < hasta; i++) cnt[color(g[i], o, c)]++;
      ['oro', 'coral', 'gris'].forEach((nm, i) => {
        const x = 206 + i * 42, h = hasta ? cnt[i] / hasta * 150 : 0;
        s += K.l(x - 4, 180, x + 34, 180, 'lm') + K.r(x, 180 - h, 30, h, ['fG', 'ff', 'fc'][i], 3) + K.t(x + 15, 196, nm, 's tm');
        if (hasta) s += K.t(x + 15, 174 - h, cnt[i], 's');
      });
      if (t > 0) s += K.t(268, 16, `giro ${hasta}`, 's ta');
      return s + riel(K, 220, 92, 150, 0, p.n, 1, 'oro', o) + riel(K, 248, 92, 150, 0, p.n, 1, 'coral', c);
    },
  });

  // 2 · Dos urnas parejas: a la urna B se le echan verdes hasta que sacar naranja sea igual de probable que en A.
  XG.tacto('urnas-parejas', {
    guia: [['drag', 'Sube el asa de la urna B para echarle bolas verdes.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ v: 0 }), alto: () => 222, pie: 'Arrastra el asa de la urna B.',
    asas: () => [{ k: 'v', min: 0, max: 20, paso: 1, cara: XG.asa.v, en: v => [322, 196 - v.v * 7.5], de: (x, y) => (196 - y) / 7.5 }],
    ok: (v, p) => p.b * p.ta === p.a * (p.b + v.v), sol: p => ({ v: p.b * p.ta / p.a - p.b }), texto: p => `${p.b * p.ta / p.a - p.b} verdes`,
    dib(v, K, p, f) {
      const n = R(v.v);
      let s = K.pl([[14, 60], [14, 206], [146, 206], [146, 60]], 'gr') + K.t(80, 46, 'urna A', 's tm');
      for (let i = 0; i < p.ta; i++) s += K.c(34 + (i % 5) * 23, 192 - Math.floor(i / 5) * 23, 9.5, i < p.a ? 'ff' : 'fo');
      s += K.pl([[164, 46], [164, 206], [308, 206], [308, 46]], 'gr') + K.t(236, 32, 'urna B', 's tm');
      for (let i = 0; i < p.b + n; i++) s += K.c(180 + (i % 6) * 23, 192 - Math.floor(i / 6) * 23, 9.5, i < p.b ? 'ff' : 'fo');
      return s + K.f(f, K.t(80, 24, `${p.a}/${p.ta}`, 'b ta') + K.t(236, 16, `${p.b}/${p.b + n}`, 'b ta'));
    },
    aviso: (v, p) => `En B quedaron ${p.b} naranjas de ${p.b + R(v.v)} bolas. En A son ${p.a} de ${p.ta}: compara qué parte del total es naranja en cada una.`,
    bien: (v, p) => `${p.b} de ${p.b + v.v} es la misma parte que ${p.a} de ${p.ta}: las dos urnas dan naranja igual de fácil.`,
    lee: (v, p) => `$\\tfrac{${p.a}}{${p.ta}} = \\tfrac{${p.b}}{${p.b + v.v}}$`,
  });

  // 3 · La tabla de dos dados: se arrastra la suma por su regla y se iluminan sus parejas.
  const pares = s => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) c++; return c; };
  const suma = p => busca({ s: [2, 12] }, v => pares(v.s) * p.den === 36 && v.s > p.mayor);
  XG.tacto('dados-suma', {
    guia: [['drag', 'Corre la ficha por la regla de las sumas: se encienden las parejas que dan esa suma.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 2 }), alto: () => 222, pie: 'Arrastra la ficha de la suma.',
    asas: () => [{ k: 's', min: 2, max: 12, paso: 1, cara: XG.asa.h, en: v => [30 + (v.s - 2) * 16.8, 206], de: x => (x - 30) / 16.8 + 2 }],
    ok: (v, p) => pares(v.s) * p.den === 36 && v.s > p.mayor, sol: p => suma(p), texto: p => `la suma ${suma(p).s}`,
    dib(v, K, p, f) {
      const s0 = R(v.s);
      let s = '';
      for (let a = 1; a <= 6; a++) { s += K.t(20, 35 + (a - 1) * 28, a, 's tm') + K.t(44 + (a - 1) * 28, 12, a, 's tm'); }
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) s += K.r(31 + (b - 1) * 28, 17 + (a - 1) * 28, 26, 26, a + b === s0 ? 'fA' : 'fc', 4);
      s += K.l(30, 206, 198, 206, 'lm gr');
      for (let q = 2; q <= 12; q++) s += K.t(30 + (q - 2) * 16.8, 192, q, 's tm');
      s += K.t(268, 60, '36 parejas', 's tm') + K.t(268, 80, 'igual de probables', 's tm');
      return s + K.f(f, K.t(268, 124, `${pares(s0)}/36`, 'B ta'));
    },
    aviso: (v, p) => `La suma ${R(v.s)} sale en ${pares(R(v.s))} de las 36 parejas; 1/${p.den} de 36 son ${36 / p.den} parejas. Y la suma debe pasar de ${p.mayor}.`,
    bien: (v, p) => `La suma ${v.s} sale en ${pares(v.s)} parejas: ${pares(v.s)}/36 = 1/${p.den}, y es mayor que ${p.mayor}.`,
    lee: v => `$\\tfrac{${pares(v.s)}}{36}$`,
  });

  // 4 · Ensayo: la chinche. Con la proporción vista en una muestra, se escoge cuántos lanzamientos hacer para esperar cierto
  // número de puntas arriba; la máquina lanza y cuenta.
  const arriba = (N, p) => Math.floor(N * p.k / p.n + 1e-9);
  const sube = (i, p) => Math.floor((i + 1) * p.k / p.n) > Math.floor(i * p.k / p.n);
  XG.ensayo('chinche-mil', {
    guia: [['drag', 'Corre la palanca para decidir cuántas chinches lanzar y toca ▶: caen y se cuentan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge cuántos lanzamientos hacer y lanza.', alto: () => 230, ms: 2600,
    lanza: () => [314, 208],
    ini: () => ({ N: 0 }),
    asas: () => [lev('N', 208, 70, 200, 0, 300, 10)],
    logra: (v, p) => v.N * p.k === p.meta * p.n,
    resultado: (v, p) => `En ${v.N} lanzamientos cayeron ${arriba(v.N, p)} con la punta arriba.`,
    sol: p => ({ N: p.meta * p.n / p.k }),
    texto: p => `${p.meta * p.n / p.k} lanzamientos`,
    aviso: (v, p) => `En la muestra cayeron ${p.k} de ${p.n} con la punta arriba. Con esa misma proporción, busca cuántos lanzamientos dan ${p.meta}.`,
    bien: (v, p) => `${p.k} de ${p.n} es la proporción; ${v.N} lanzamientos dan ${v.N} · ${p.k}/${p.n} = ${p.meta} con la punta arriba.`,
    lee: (v, p) => `$\\tfrac{${p.k}}{${p.n}} \\cdot ${v.N} = ${arriba(v.N, p)}$`,
    dib(v, K, p, t, mem) {
      const N = R(v.N / 10) * 10, hay = t > 0 ? Math.floor(t * N) : 0;
      const pin = (x, y, up, cl) => (up ? K.l(x, y + 3, x, y - 3, cl) + K.c(x, y + 3, 1.8, 'fk') : K.l(x - 3, y, x + 3, y, cl) + K.c(x - 3, y, 1.8, 'fk'));
      let s = K.t(16, 18, `muestra: ${p.n} lanzamientos`, 's tm', 'start');
      for (let i = 0; i < p.n; i++) s += pin(20 + i * 7.6, 34, sube(i, p), 'la');
      let up = 0;
      for (let i = 0; i < hay; i++) { const u = sube(i, p); if (u) up++; s += pin(22 + (i % 30) * 10, 58 + Math.floor(i / 30) * 12, u, u ? 'lg' : 'lm'); }
      s += ticket(K, 196, 2, 140, `queremos ${p.meta} arriba`);
      if (t > 0) s += K.t(170, 186, `arriba: ${up} de ${hay}`, 's ta');
      s += rastros(K, mem, 330, 186, r => `${R(r.N)}→${arriba(R(r.N), p)}`);
      return s + riel(K, 208, 70, 200, 0, 300, 10, 'lanzar', N);
    },
  });

  // 5 · La rifa más tacaña: la menor cantidad de premios con la que la rifa B ya es más probable que la A.
  const rifa = p => busca({ q: [0, p.nb] }, v => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb);
  XG.tacto('rifa-minima', {
    guia: [['drag', 'Corre la raya de la rifa B: las boletas de la izquierda tienen premio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ q: 0 }), alto: () => 206, pie: 'Arrastra la raya de los premios de la rifa B.',
    asas: p => [{ k: 'q', min: 0, max: p.nb, paso: 1, cara: XG.asa.h, en: v => [18 + v.q * 25, 188], de: x => (x - 18) / 25 }],
    ok: (v, p) => v.q * p.na > p.ka * p.nb && (v.q - 1) * p.na <= p.ka * p.nb, sol: p => rifa(p), texto: p => `${rifa(p).q} premios`,
    dib(v, K, p, f) {
      const q = R(v.q), bol = (x, y, w, pr) => K.r(x, y, w, 34, pr ? 'fg' : 'fc', 4) + (pr ? K.t(x + w / 2, y + 23, '★', 's tg') : '');
      let s = K.t(16, 30, 'rifa A', 's tm', 'start');
      for (let i = 0; i < p.na; i++) s += bol(30 + i * 28, 40, 24, i < p.ka);
      s += K.t(16, 112, 'rifa B', 's tm', 'start');
      for (let i = 0; i < p.nb; i++) s += bol(20 + i * 25, 122, 21, i < q);
      s += K.l(18 + q * 25, 116, 18 + q * 25, 166, 'lf d');
      return s + K.f(f, K.t(326, 30, `A: ${(p.ka / p.na).toFixed(2)}`, 's ta', 'end') + K.t(326, 112, `B: ${(q / p.nb).toFixed(2)}`, 's ta', 'end'));
    },
    aviso: (v, p) => `B con ${R(v.q)} premios da ${R(v.q)}/${p.nb}; A da ${p.ka}/${p.na}. Pásalas a decimal y compara; con un premio menos, B ya no debe ganar.`,
    bien: (v, p) => `${v.q}/${p.nb} ≈ ${(v.q / p.nb).toFixed(2)} supera ${p.ka}/${p.na} = ${(p.ka / p.na).toFixed(2)}, y con ${v.q - 1} premios (${((v.q - 1) / p.nb).toFixed(2)}) no alcanzaba.`,
    lee: (v, p) => `$\\tfrac{${v.q}}{${p.nb}} > \\tfrac{${p.ka}}{${p.na}}$`,
  });

  // 6 · El frasco de caramelos: lo contrario completa 1. Se pintan los de menta.
  XG.tacto('caramelos-menta', {
    guia: [['drag', 'Corre el asa bajo el frasco: los caramelos de la izquierda se vuelven de menta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ m: 0 }), alto: () => 210, pie: 'Arrastra el asa bajo el frasco.',
    asas: p => [{ k: 'm', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [64 + v.m * 10, 192], de: x => (x - 64) / 10 }],
    ok: (v, p) => (p.n - v.m) * p.no[1] === p.no[0] * p.n, sol: p => ({ m: p.n - p.no[0] * p.n / p.no[1] }), texto: p => `${p.n - p.no[0] * p.n / p.no[1]} de menta`,
    dib(v, K, p, f) {
      const m = R(v.m);
      let s = K.pl([[90, 34], [90, 172], [250, 172], [250, 34]], 'gr') + K.r(82, 22, 176, 12, 'fz', 4);
      for (let i = 0; i < p.n; i++) s += K.c(108 + (i % 6) * 25, 156 - Math.floor(i / 6) * 28, 10, i < m ? 'fo' : 'ff');
      s += K.l(64, 192, 304, 192, 'lm') + K.t(270, 60, 'menta', 's to', 'start') + K.t(270, 80, 'fresa', 's tf', 'start');
      return s + K.f(f, K.t(170, 14, `no menta: ${p.n - m}/${p.n}`, 's ta'));
    },
    aviso: (v, p) => `Con ${R(v.m)} de menta, los que no son de menta son ${p.n - R(v.m)} de ${p.n}. Lo que pasa y lo que no completan 1.`,
    bien: (v, p) => `No menta: ${p.n - v.m}/${p.n} = ${p.no[0]}/${p.no[1]}; menta: ${v.m}/${p.n}, lo que falta para 1.`,
    lee: (v, p) => `$1 - \\tfrac{${p.no[0]}}{${p.no[1]}} = \\tfrac{${v.m}}{${p.n}}$`,
  });

  // 7 · En movimiento: el dardo sobre la escala de 0 a 1. Se apunta y, al soltar, vuela.
  XG.suelta('dardo-escala', {
    guia: [['drag', 'Apunta la mira sobre la escala de 0 a 1 y suelta: el dardo vuela hasta ahí.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1300, pie: 'Apunta y suelta el dardo.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 50, cara: XG.asa.h, en: x => [30 + x * 2.8, 150], de: px => (px - 30) / 2.8 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x * 2.8, da = f >= 1 && x === t.r;
      let s = K.r(20, 70, 300, 50, 'fc', 8) + K.l(30, 95, 310, 95, 'lm gr');
      [[0, '0'], [25, '1/4'], [50, '1/2'], [75, '3/4'], [100, '1']].forEach(([q, et]) => { s += K.l(30 + q * 2.8, 84, 30 + q * 2.8, 106, 'lm') + K.t(30 + q * 2.8, 62, et, 's tm'); });
      for (let q = 5; q < 100; q += 5) if (q % 25) s += K.l(30 + q * 2.8, 90, 30 + q * 2.8, 100, 'lr');
      if (f > 0) { const px = 170 + (X - 170) * f, py = 190 - 95 * f - Math.sin(Math.PI * f) * 40; s += K.l(px, py, px, py + 18, 'la gr') + K.p([[px - 4, py], [px + 4, py], [px, py - 8]], 'fA'); }
      else s += K.l(X, 106, X, 140, 'la d');
      if (f >= 1) s += K.c(X, 95, 6, da ? 'fG' : 'fA') + K.t(X, 136, String(x / 100), 'b ta');
      return s;
    },
    falla: (t, x) => `El dardo cayó en ${x / 100}. ${(t.e && t.e[x]) || 'Cuenta los casos que sirven y divídelos entre todos los casos posibles.'}`,
    cuenta: t => `$${t.c}$`,
  });

  // ══════════════════════════ Lección 4 · la libreta de doble entrada: lo que depende ══════════════════════════

  // 1 · Ensayo: la urna de la que se sacan dos bolas sin devolver. Se arma para que la primera roja salga una parte de las
  // veces y las dos rojas, otra; al correr se dibuja el árbol con lo que salió de esa urna.
  const dosRojas = p => v => { const t = v.r + v.b; return t >= 2 && v.r * p.pri[1] === p.pri[0] * t && v.r * (v.r - 1) * p.dos[1] === p.dos[0] * t * (t - 1); };
  XG.ensayo('urna-dos-rojas', {
    guia: [['drag', 'Mete bolas rojas y blancas con las dos palancas y toca ▶: se sacan dos, sin devolver la primera.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la urna con las dos palancas y saca dos bolas.', alto: () => 254, ms: 2600,
    lanza: () => [314, 226],
    ini: () => ({ r: 0, b: 0 }),
    asas: () => [lev('r', 212, 92, 150, 0, 10), lev('b', 240, 92, 150, 0, 10)],
    logra: (v, p) => dosRojas(p)(v),
    resultado: v => { const t = v.r + v.b; return t < 2 ? 'Con menos de dos bolas no se pueden sacar dos.' : `Tu urna: primera roja ${fr(v.r, t)}; después, otra roja ${fr(Math.max(0, v.r - 1), t - 1)}.`; },
    sol: p => busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)),
    texto: p => { const s = busca({ r: [0, 10], b: [0, 10] }, dosRojas(p)); return `${s.r} rojas y ${s.b} blancas`; },
    aviso: (v, p) => `La primera roja debe salir ${fr(p.pri[0], p.pri[1])} de las veces; para la segunda hay una roja menos y una bola menos. Multiplica las dos ramas: debe dar ${fr(p.dos[0], p.dos[1])}.`,
    bien: v => `${fr(v.r, v.r + v.b)} · ${fr(v.r - 1, v.r + v.b - 1)} = ${fr(v.r * (v.r - 1), (v.r + v.b) * (v.r + v.b - 1))}: la segunda rama ya cambió porque no se devolvió la primera.`,
    lee: v => `$\\tfrac{${v.r}}{${v.r + v.b}} \\cdot \\tfrac{${Math.max(0, v.r - 1)}}{${Math.max(1, v.r + v.b - 1)}}$`,
    dib(v, K, p, t, mem) {
      const r = R(v.r), b = R(v.b), n = r + b, sale = t > 0.2 && n >= 2 && r >= 1;
      let s = K.pl([[16, 20], [16, 120], [128, 120], [128, 20]], 'gr') + K.t(72, 140, 'urna', 's tm');
      for (let i = 0; i < n; i++) s += K.c(32 + (i % 5) * 20, 108 - Math.floor(i / 5) * 20, 8, (i < r ? 'ff' : 'fc') + (sale && i === 0 ? ' rastro' : ''));
      s += ticket(K, 150, 156, 176, `1.ª roja: ${fr(p.pri[0], p.pri[1])}`, `las dos rojas: ${fr(p.dos[0], p.dos[1])}`);
      if (t > 0 && n >= 2) {
        s += K.c(160, 72, 5, 'fz') + K.f(Math.min(1, t * 2), K.l(160, 72, 236, 40, 'la gr') + K.c(236, 40, 8, 'ff') + K.t(194, 46, fr(r, n), 's ta') + K.l(160, 72, 236, 104, 'lm') + K.c(236, 104, 8, 'fc') + K.t(194, 106, fr(b, n), 's tm'));
        s += K.f(Math.max(0, t * 2 - 1), K.l(244, 40, 316, 40, 'la gr') + K.c(316, 40, 8, 'ff') + K.t(280, 32, fr(Math.max(0, r - 1), n - 1), 's ta'));
      }
      if (t >= 1 && n >= 2) s += caja(K, 150, 126, 176, `dos rojas: ${fr(r * Math.max(0, r - 1), n * (n - 1))}`, dosRojas(p)({ r, b }));
      s += rastros(K, mem, 16, 160, q => `${R(q.r)}R ${R(q.b)}B`, 'start');
      return s + riel(K, 212, 92, 150, 0, 10, 1, 'rojas', r) + riel(K, 240, 92, 150, 0, 10, 1, 'blancas', b);
    },
  });

  // 2 · La tabla del bus: se llena la casilla que falta para que, entre quienes usan bus, la probabilidad de la mañana cumpla.
  XG.tacto('tabla-bus', {
    guia: [['drag', 'Alarga la barra de la casilla «mañana · bus»: la de al lado se ajusta sola.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 210, pie: 'Arrastra la barra de la casilla que falta.',
    asas: p => [{ k: 'x', min: 0, max: p.m, paso: 1, cara: XG.asa.h, en: v => [118 + v.x * 5, 86], de: x => (x - 118) / 5 }],
    ok: (v, p) => v.x * p.cond[1] === p.cond[0] * (v.x + p.bt), sol: p => ({ x: p.cond[0] * p.bt / (p.cond[1] - p.cond[0]) }), texto: p => `${p.cond[0] * p.bt / (p.cond[1] - p.cond[0])} de la mañana usan bus`,
    dib(v, K, p, f) {
      const x = R(v.x);
      let s = K.t(165, 30, 'bus', 's ta') + K.t(275, 30, 'sin bus', 's tm');
      s += K.t(18, 90, `mañana (${p.m})`, 's', 'start') + K.t(18, 140, `tarde (${p.t})`, 's', 'start');
      s += K.l(112, 40, 112, 170, 'lm') + K.l(222, 40, 222, 170, 'lm') + K.l(14, 112, 330, 112, 'lm') + K.l(14, 40, 330, 40, 'lm');
      s += K.r(118, 78, x * 5, 16, 'fA', 3) + K.t(165, 70, x, 's');
      s += K.r(228, 78, (p.m - x) * 5, 16, 'fc', 3) + K.t(275, 70, p.m - x, 's tm');
      s += K.r(118, 128, p.bt * 5, 16, 'fA', 3) + K.t(165, 122, p.bt, 's') + K.r(228, 128, (p.t - p.bt) * 5, 16, 'fc', 3) + K.t(275, 122, p.t - p.bt, 's tm');
      s += K.t(165, 190, `usan bus: ${x + p.bt}`, 's ta');
      return s + K.f(f, K.t(278, 190, `mañana: ${x}/${x + p.bt}`, 's ta'));
    },
    aviso: (v, p) => `Entre los que usan bus hay ${R(v.x) + p.bt}, y de ellos ${R(v.x)} son de la mañana: ${R(v.x)}/${R(v.x) + p.bt}. Abajo va solo el total de los que usan bus.`,
    bien: (v, p) => `Entre los ${v.x + p.bt} que usan bus, ${v.x} son de la mañana: ${v.x}/${v.x + p.bt} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${v.x} + ${p.bt}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 3 · Ensayo: las dos alarmas en 100 noches. Se ajusta cada probabilidad de falla y la cuadrícula se llena noche a noche:
  // las dos fallan en el rectángulo que comparten (por eso se multiplica).
  const alarmas = p => v => v.a * v.b === p.ambas && v.b === p.veces * v.a;
  XG.ensayo('noches-alarma', {
    guia: [['drag', 'Ajusta cuánto falla cada alarma con las palancas y toca ▶: se llenan 100 noches.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las dos alarmas y corre las 100 noches.', alto: () => 262, ms: 3000,
    lanza: () => [314, 228],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [lev('a', 214, 92, 150, 0, 10), lev('b', 242, 92, 150, 0, 10)],
    logra: (v, p) => alarmas(p)(v),
    resultado: v => `En 100 noches fallaron las dos en ${v.a * v.b}; A falló en ${v.a * 10} y B en ${v.b * 10}.`,
    sol: p => busca({ a: [0, 10], b: [0, 10] }, alarmas(p)),
    texto: p => { const s = busca({ a: [0, 10], b: [0, 10] }, alarmas(p)); return `A falla ${s.a / 10} y B ${s.b / 10}`; },
    aviso: (v, p) => `Que fallen las dos es el rectángulo común: (falla A) · (falla B) de las 100 noches. Busca dos décimas, B igual a ${p.veces} veces A, cuyo producto dé ${p.ambas} de 100.`,
    bien: v => `${v.a / 10} · ${v.b / 10} = ${v.a * v.b / 100}: ${v.a * v.b} de 100 noches fallan las dos, y B falla el doble que A.`,
    lee: v => `$${v.a / 10} \\cdot ${v.b / 10} = ${v.a * v.b / 100}$`,
    dib(v, K, p, t, mem) {
      const a = R(v.a), b = R(v.b), hay = t > 0 ? Math.floor(t * 100) : 0;
      let s = K.r(30, 20, 140, 140, 'fc', 2);
      s += K.r(30, 164, a * 14, 6, 'ff', 2) + K.r(174, 20, 6, b * 14, 'fg', 2) + K.t(30, 186, 'falla A', 's tf', 'start') + K.t(186, 16, 'falla B', 's tg', 'start');
      let dos = 0;
      for (let k = 0; k < hay; k++) {
        const i = k % 10, j = Math.floor(k / 10), fa = i < a, fb = j < b;
        if (fa && fb) dos++;
        s += K.r(31 + i * 14, 21 + j * 14, 12, 12, fa && fb ? 'fF' : fa ? 'ff' : fb ? 'fg' : 'fa', 2);
      }
      s += ticket(K, 194, 40, 138, 'B falla el doble que A', `y las dos en ${p.ambas} de 100`);
      if (t > 0) s += K.t(263, 110, `noche ${hay}`, 's ta') + K.t(263, 128, `las dos: ${dos}`, 's tf');
      s += rastros(K, mem, 330, 186, r => `${R(r.a) / 10}·${R(r.b) / 10}`);
      return s + riel(K, 214, 92, 150, 0, 10, 1, 'falla A', a / 10) + riel(K, 242, 92, 150, 0, 10, 1, 'falla B', b / 10);
    },
  });

  // 4 · La bolsa antes y después: sale una dorada y no se devuelve. Se echan azules para que la segunda cumpla.
  XG.tacto('bolsa-segunda', {
    guia: [['drag', 'Corre el asa para echar azules; la segunda bolsa es la misma sin la dorada que salió.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0 }), alto: () => 214, pie: 'Arrastra el asa bajo la bolsa de la izquierda.',
    asas: () => [{ k: 'a', min: 0, max: 15, paso: 1, cara: XG.asa.h, en: v => [24 + v.a * 8.5, 196], de: x => (x - 24) / 8.5 }],
    ok: (v, p) => (p.d - 1) * p.cond[1] === p.cond[0] * (p.d - 1 + v.a), sol: p => ({ a: (p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1) }), texto: p => `${(p.d - 1) * p.cond[1] / p.cond[0] - (p.d - 1)} azules`,
    dib(v, K, p, f) {
      const a = R(v.a), bolsa = (x0, d) => {
        let s = K.p([[x0 + 10, 60], [x0 + 140, 60], [x0 + 130, 176], [x0 + 20, 176]], 'fc');
        for (let i = 0; i < d + a; i++) s += K.c(x0 + 34 + (i % 5) * 21, 162 - Math.floor(i / 5) * 21, 8.5, i < d ? 'fG' : 'fa');
        return s;
      };
      let s = bolsa(10, p.d) + bolsa(186, p.d - 1) + K.t(85, 50, 'antes', 's tm') + K.t(261, 50, 'después', 's tm');
      s += K.ar(150, 100, 196, 100, 'lg') + K.c(173, 82, 8.5, 'fG') + K.t(173, 26, 'sale una dorada', 's tg');
      s += K.l(24, 196, 152, 196, 'lm');
      return s + K.f(f, K.t(261, 202, `otra dorada: ${p.d - 1}/${p.d - 1 + a}`, 's ta'));
    },
    aviso: (v, p) => `Después de sacar la dorada quedan ${p.d - 1} doradas de ${p.d - 1 + R(v.a)} bolas. La segunda se mide en la bolsa de después.`,
    bien: (v, p) => `Quedan ${p.d - 1} doradas de ${p.d - 1 + v.a}: ${p.d - 1}/${p.d - 1 + v.a} = ${fr(p.cond[0], p.cond[1])}.`,
    lee: (v, p) => `$\\tfrac{${p.d - 1}}{${p.d - 1 + v.a}} = \\tfrac{${p.cond[0]}}{${p.cond[1]}}$`,
  });

  // 5 · Contraejemplo de dependencia: se ajustan los días tarde con lluvia hasta que la lluvia ya no cambie la probabilidad.
  XG.tacto('lluvia-tarde', {
    guia: [['drag', 'Corre el asa de los días con lluvia: los de la izquierda son días en que el bus llegó tarde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 0 }), alto: () => 214, pie: 'Arrastra el asa de los días con lluvia.',
    asas: p => [{ k: 'x', min: 0, max: p.ll, paso: 1, cara: XG.asa.h, en: v => [30 + v.x * 12, 100], de: x => (x - 30) / 12 }],
    ok: (v, p) => v.x * p.sec === p.st * p.ll, sol: p => ({ x: p.st * p.ll / p.sec }), texto: p => `${p.st * p.ll / p.sec} días tarde con lluvia`,
    dib(v, K, p, f) {
      const x = R(v.x), dia = (cx, cy, tarde, lluvia) => K.r(cx, cy, 20, 18, tarde ? 'ff' : 'fc', 4) + (lluvia ? K.l(cx + 6, cy + 5, cx + 4, cy + 13, 'la') + K.l(cx + 13, cy + 5, cx + 11, cy + 13, 'la') : K.c(cx + 10, cy + 9, 4, 'fg'));
      let s = K.t(16, 24, `${p.ll} días con lluvia`, 's ta', 'start');
      for (let i = 0; i < p.ll; i++) s += dia(30 + (i % 10) * 24, 34 + Math.floor(i / 10) * 24, i < x, true);
      s += K.l(30, 100, 270, 100, 'lm') + K.t(16, 128, `${p.sec} días secos`, 's tm', 'start');
      for (let i = 0; i < p.sec; i++) s += dia(30 + (i % 10) * 24, 138 + Math.floor(i / 10) * 22, i < p.st, false);
      s += K.r(290, 34, 14, 14, 'ff', 3) + K.t(288, 64, 'tarde', 's tf', 'start');
      return s + K.f(f, K.t(330, 120, `${x}/${p.ll}`, 's ta', 'end') + K.t(330, 210, `${p.st}/${p.sec}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Con lluvia llegó tarde ${R(v.x)} de ${p.ll} días; sin lluvia, ${p.st} de ${p.sec}. Para que la lluvia no cambie nada, las dos partes deben ser iguales.`,
    bien: (v, p) => `${v.x}/${p.ll} = ${p.st}/${p.sec}: llueva o no, el bus llega tarde con la misma probabilidad. Los dos hechos son independientes.`,
    lee: (v, p) => `$\\tfrac{${v.x}}{${p.ll}} = \\tfrac{${p.st}}{${p.sec}}$`,
  });

  // 6 · Dos semáforos seguidos: el cuadrado de área. Se baja el borde del verde del segundo.
  XG.tacto('dos-semaforos', {
    guia: [['drag', 'Baja el borde del verde del segundo semáforo: el rectángulo común es pasar los dos en verde.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ b: 0 }), alto: () => 210, pie: 'Arrastra el borde del verde del segundo semáforo.',
    asas: () => [{ k: 'b', min: 0, max: 8, paso: 1, cara: XG.asa.v, en: v => [202, 24 + v.b * 20], de: (x, y) => (y - 24) / 20 }],
    ok: (v, p) => p.a[0] * v.b * p.meta[1] === p.a[1] * 8 * p.meta[0], sol: p => ({ b: p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1]) }), texto: p => `el segundo en verde ${p.a[1] * 8 * p.meta[0] / (p.a[0] * p.meta[1])}/8 del tiempo`,
    dib(v, K, p, f) {
      const b = R(v.b), wa = 160 * p.a[0] / p.a[1];
      let s = K.r(30, 24, 160, 160, 'fc', 2) + K.r(30, 24, wa, 160, 'fo', 2) + K.r(30, 24, 160, b * 20, 'fg', 2) + K.r(30, 24, wa, b * 20, 'fA', 2);
      for (let i = 1; i < 8; i++) s += K.l(30, 24 + i * 20, 190, 24 + i * 20, 'lr');
      for (let i = 1; i < p.a[1]; i++) s += K.l(30 + i * 160 / p.a[1], 24, 30 + i * 160 / p.a[1], 184, 'lr');
      s += K.t(30 + wa / 2, 202, `1.º en verde: ${fr(p.a[0], p.a[1])}`, 's to') + K.t(226, 40, '2.º en verde', 's tg', 'start');
      return s + K.f(f, K.t(274, 120, `${fr(p.a[0], p.a[1])} · ${b}/8`, 's ta') + K.t(274, 140, `= ${fr(p.a[0] * b, p.a[1] * 8)}`, 's ta'));
    },
    aviso: (v, p) => `El rectángulo común ocupa ${fr(p.a[0], p.a[1])} · ${R(v.b)}/8 del cuadrado, y debe ocupar ${fr(p.meta[0], p.meta[1])}.`,
    bien: (v, p) => `${fr(p.a[0], p.a[1])} · ${v.b}/8 = ${fr(p.a[0] * v.b, p.a[1] * 8)} = ${fr(p.meta[0], p.meta[1])}: dos cosas que no se afectan se multiplican.`,
    lee: (v, p) => `$\\tfrac{${p.a[0]}}{${p.a[1]}} \\cdot \\tfrac{${v.b}}{8} = \\tfrac{${p.meta[0]}}{${p.meta[1]}}$`,
  });

  // 7 · En movimiento: la canica que rueda y cae en el vaso del porcentaje que responde.
  XG.suelta('canica-vasos', {
    guia: [['drag', 'Corre la mira sobre el vaso del porcentaje que responde y suelta: la canica rueda y cae.', { tile: '●', slot: 'ahí' }]],
    alto: 210, ms: 1600, pie: 'Apunta al vaso y suelta la canica.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 60, cara: XG.asa.h, en: x => [30 + x / 5 * 23, 120], de: px => (px - 30) / 23 * 5 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = 30 + x / 5 * 23, da = f >= 1 && x === t.r;
      let s = K.l(14, 30, 120, 70, 'lm gr') + K.l(120, 70, 320, 70, 'lm');
      for (let i = 0; i <= 12; i++) { const cx = 30 + i * 23; s += K.p([[cx - 9, 150], [cx + 9, 150], [cx + 7, 178], [cx - 7, 178]], da && i * 5 === x ? 'fo' : 'fc') + K.t(cx, 196, i * 5, 's tm'); }
      if (f > 0) {
        let bx, by;
        if (f * 1.6 < 1) { bx = 14 + (X - 14) * f * 1.6; by = bx < 120 ? 30 + (bx - 14) * 40 / 106 : 70; } else { bx = X; by = 70 + 98 * Math.min(1, (f * 1.6 - 1) / 0.6) ** 2; }
        s += K.c(bx, by - 7, 7, 'fA');
      } else s += K.c(20, 24, 7, 'fA') + K.l(X, 106, X, 144, 'la d');
      if (f >= 1) s += K.t(X, 142, `${x} %`, 'b ta');
      return s;
    },
    falla: (t, x) => `Cayó en el vaso de ${x} %. ${(t.e && t.e[x]) || 'Seguidos se multiplican; mira si la primera vez cambia lo que queda.'}`,
    cuenta: t => `$${t.c}$`,
  });

  return { fact, C, P, pares };
})();
;
//#archivo js/games/cn-medir.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-medir» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNMEDIR = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const AR = { tile: '●', slot: 'ahí' };
  // Un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda).
  const PL = (x0, y0, w, h, xm, ym, xi = 0) => ({ x0, y0, w, h, xm, ym, xi, X: x => x0 + (x - xi) / (xm - xi) * w, Y: y => y0 - y / ym * h, dx: px => xi + (px - x0) / w * (xm - xi), dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = g.xi; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x > g.xi ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, r2(x), 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, r2(y), 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  // Una probeta: el vidrio, sus rayas (cada `raya`, con número cada `num`) y el líquido hasta `lvl`.
  const probeta = (K, x, y0, w, h, max, raya, num, lvl, cls = 'fA') => {
    const Y = v => y0 - v / max * h;
    let s = K.r(x, Y(tope(lvl, 0, max)), w, y0 - Y(tope(lvl, 0, max)), `${cls} sn`, 0) + K.l(x, y0 - h - 8, x, y0, 'lm') + K.l(x + w, y0 - h - 8, x + w, y0, 'lm') + K.l(x, y0, x + w, y0, 'lm');
    for (let v = 0; v <= max + 1e-9; v += raya) { const n = Math.abs(v / num - Math.round(v / num)) < 1e-9; s += K.l(x, Y(v), x + (n ? 12 : 7), Y(v), 'lm') + (n ? K.t(x - 5, Y(v) + 4, r2(v), 's tm', 'end') : ''); }
    return s;
  };
  const resorte = (K, x, y1, y2, n = 9, w = 8) => K.pl([[x, y1], ...Array.from({ length: n }, (_, i) => [x + (i % 2 ? w : -w), y1 + (i + 0.5) * (y2 - y1) / n]), [x, y2]], 'lm');
  const sello = (K, x, y, w, ok, s) => K.r(x - w / 2, y - 14, w, 20, ok ? 'bien' : 'mal', 4) + K.t(x, y, s, 's');

  // ══ icf-cn-medir-1 · Unidades y prefijos ══

  // La regla rota: no tiene cero. La cinta empieza en una marca cualquiera y hay que cortar un pedazo de un largo dado: la
  // tijera va en comienzo + largo, no en la marca que dice el largo.
  const RR = { x: cm => 20 + cm * 30, y: 132 };
  XG.tacto('medir-regla-rota', {
    guia: [['drag', 'Lleva la tijera por la cinta hasta donde hay que cortar.', AR]],
    pie: 'Arrastra la tijera sobre la cinta.', alto: () => 204,
    ini: p => ({ c: p.a }),
    asas: p => [{ k: 'c', min: p.rota, max: p.max, paso: 0.1, teclaH: true, cara: XG.asa.h, en: v => [RR.x(v.c), 84], de: x => (x - 20) / 30 }],
    ok: (v, p) => casi(v.c, r2(p.a + p.largo)),
    sol: p => ({ c: r2(p.a + p.largo) }), texto: p => `corte en la marca ${r2(p.a + p.largo)} cm`,
    dib(v, K, p, f) {
      let s = `<path class="xf fc" d="M${RR.x(p.rota) + 4} ${RR.y} l-6 9 l7 8 l-7 9 l6 10 H${RR.x(p.max) + 8} V${RR.y} Z"/>`;
      for (let m = Math.round(p.rota * 10) + 2; m <= p.max * 10; m++) { const e = m % 10 === 0, h = m % 5 === 0; s += K.l(RR.x(m / 10), RR.y, RR.x(m / 10), RR.y + (e ? 14 : h ? 10 : 6), 'lm') + (e ? K.t(RR.x(m / 10), RR.y + 29, m / 10, 's tm') : ''); }
      s += K.t(RR.x(p.max) + 6, RR.y + 50, 'cm', 's tm', 'end') + K.t(20, 30, 'regla rota: ya no tiene el cero', 's tm', 'start');
      s += K.r(RR.x(p.a), 100, RR.x(p.max) + 8 - RR.x(p.a), 20, 'fn', 2) + K.r(RR.x(p.a), 100, RR.x(v.c) - RR.x(p.a), 20, 'fa', 2);
      s += K.l(RR.x(v.c), 64, RR.x(v.c), 126, 'la gr') + K.l(RR.x(p.a), 96, RR.x(p.a), RR.y, 'lm d');
      return s + K.f(f, K.cota(RR.x(p.a), 56, RR.x(v.c), 56, '') + K.t((RR.x(p.a) + RR.x(v.c)) / 2, 48, `${r2(v.c)} − ${p.a} = ${r2(v.c - p.a)} cm`, 's tg'));
    },
    aviso: (v, p) => (casi(v.c, p.largo) ? `Cortaste en la marca ${p.largo}, pero la cinta no empieza en el cero: el pedazo quedó de ${r2(v.c - p.a)} cm.`
      : `Tu pedazo va de la marca ${p.a} a la ${r2(v.c)}: mide ${r2(v.c - p.a)} cm y se pedían ${p.largo}.`),
    bien: (v, p) => `El largo es final menos comienzo: ${r2(p.a + p.largo)} − ${p.a} = ${p.largo} cm.`,
    lee: (v, p) => `$${r2(v.c)} - ${p.a} = ${r2(v.c - p.a)}$ cm`,
  });

  // ¿Esa medida tiene sentido? Cada objeto trae su número; se le pone la unidad. Al lanzar, cada medida se compara con algo conocido.
  const US = ['mm', 'cm', 'm', 'km'], UF = [0.001, 0.01, 1, 1000];
  const como = m => (m < 0.004 ? 'el grueso de una uña' : m < 0.04 ? 'el ancho de un dedo' : m < 0.4 ? 'una mano abierta' : m < 4 ? 'una persona de pie' : m < 60 ? 'un edificio' : m < 3000 ? 'unas cuadras' : m < 2e6 ? 'un viaje entre ciudades' : 'más que todo el país');
  const usY = i => 56 + i * 44, usU = (v, i) => tope(Math.round(v[`u${i}`]), 0, 3);
  const usBien = (v, p) => p.cosas.filter((c, i) => usU(v, i) === c.u).length;
  XG.ensayo('medir-unidad-sensata', {
    guia: [['drag', 'Corre cada ficha hasta la unidad que le da sentido a la medida y toca ▶.', AR]],
    pie: 'Pon la unidad de cada medida y lánzalas.', alto: () => 240, ms: 2200,
    lanza: () => [312, 222],
    ini: p => Object.fromEntries(p.cosas.map((_, i) => [`u${i}`, 0])),
    asas: p => p.cosas.map((_, i) => ({ k: `u${i}`, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [190 + v[`u${i}`] * 36, usY(i)], de: x => (x - 190) / 36 })),
    logra: (v, p) => usBien(v, p) === p.cosas.length,
    resultado: (v, p) => `Con tus unidades, ${usBien(v, p)} de las ${p.cosas.length} medidas tienen sentido.`,
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`u${i}`, c.u])), texto: p => p.cosas.map(c => `${c.n}: ${c.v} ${US[c.u]}`).join('; '),
    aviso: () => 'Compara cada medida con algo que conoces: una uña tiene un milímetro de grueso, una mano mide unos centímetros y una persona, menos de dos metros.',
    bien: (v, p) => `${p.cosas.map(c => `${c.v} ${US[c.u]}`).join(', ')}: primero la magnitud, después el tamaño de la unidad.`,
    dib(v, K, p, t, mem) {
      let s = US.map((u, j) => K.t(190 + j * 36, 26, u, 's tm')).join('');
      p.cosas.forEach((c, i) => {
        const y = usY(i), u = usU(v, i);
        if (t >= 1) s += K.r(6, y - 22, 172, 38, u === c.u ? 'bien' : 'mal', 6);
        s += K.t(12, y - 5, `${c.n}: ${c.v} ${US[u]}`, 's', 'start') + K.l(190, y, 298, y, 'lm') + US.map((_, j) => K.l(190 + j * 36, y - 4, 190 + j * 36, y + 4, 'lm')).join('');
        mem.rastros.forEach(q => { s += K.c(190 + usU(q.v, i) * 36, y - 12, 3, 'fM rastro'); });
        s += K.f(t, K.t(12, y + 10, `como ${como(c.v * UF[u])}`, 's tm', 'start'));
      });
      return s;
    },
  });

  // El podio: tres largos escritos en unidades distintas. Se predice el orden y, al lanzar, las tres tiras crecen a la misma escala.
  const pdY = i => 62 + i * 50, pdR = (v, i) => tope(Math.round(v[`r${i}`]), 0, 3);
  const pdPuesto = (p, i) => 1 + p.tiras.filter(q => q.m > p.tiras[i].m).length;
  XG.ensayo('medir-podio-unidades', {
    guia: [['drag', 'Dale a cada tira su puesto (1.º la más larga) y toca ▶: crecen a la misma escala.', AR]],
    pie: 'Ordena las tres tiras de la más larga a la más corta y lánzalas.', alto: () => 222, ms: 2200,
    lanza: () => [312, 198],
    ini: p => Object.fromEntries(p.tiras.map((_, i) => [`r${i}`, 0])),
    asas: p => p.tiras.map((_, i) => ({ k: `r${i}`, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [214 + v[`r${i}`] * 32, pdY(i)], de: x => (x - 214) / 32 })),
    logra: (v, p) => p.tiras.every((_, i) => pdR(v, i) === pdPuesto(p, i)),
    resultado: (v, p) => `Acertaste ${p.tiras.filter((_, i) => pdR(v, i) === pdPuesto(p, i)).length} de los ${p.tiras.length} puestos.`,
    sol: p => Object.fromEntries(p.tiras.map((_, i) => [`r${i}`, pdPuesto(p, i)])),
    texto: p => [...p.tiras].sort((a, b) => b.m - a.m).map(q => `${q.n} (${q.m} m)`).join(', '),
    aviso: () => 'Así como están escritas no se pueden comparar: pasa las tres a la misma unidad (a metros, por ejemplo) y ordena esos números.',
    bien: (v, p) => `En metros: ${p.tiras.map(q => `${q.n} ${q.m}`).join(', ')}. Con la misma unidad, el orden se ve solo.`,
    dib(v, K, p, t, mem) {
      const M = Math.max(...p.tiras.map(q => q.m)), gano = t >= 1 && p.tiras.every((_, i) => pdR(v, i) === pdPuesto(p, i));
      let s = ['–', '1.º', '2.º', '3.º'].map((u, j) => K.t(214 + j * 32, 28, u, 's tm')).join('');
      p.tiras.forEach((q, i) => {
        const y = pdY(i);
        s += K.t(12, y - 8, `${q.n}: ${q.t}`, 's', 'start') + K.r(12, y, 176, 9, 'fn', 3) + K.r(12, y, 176 * q.m / M * t, 9, 'fA', 3)
          + K.l(214, y, 310, y, 'lm') + [0, 1, 2, 3].map(j => K.l(214 + j * 32, y - 4, 214 + j * 32, y + 4, 'lm')).join('');
        mem.rastros.forEach(r => { s += K.c(214 + pdR(r.v, i) * 32, y - 12, 3, 'fM rastro'); });
        if (t >= 1) s += K.c(200, y + 4, 5, pdR(v, i) === pdPuesto(p, i) ? 'fo' : 'fF');
        if (gano) s += K.t(12, y + 23, `${q.m} m`, 's tg', 'start');
      });
      return s;
    },
  });

  // Correr el punto: las cifras no cambian; se mueve el punto hasta que el número quede en la unidad nueva.
  const PC = { x0: 30, w: 28, y: 112 };
  const pcN = p => p.cifras.length + 3, pcG = v => Math.round(v.g);
  const pcVal = (v, p) => Number((Number(p.cifras) * Math.pow(10, pcG(v) - pcN(p))).toPrecision(10));
  XG.tacto('medir-punto-corre', {
    guia: [['drag', 'Arrastra el punto entre las cifras hasta que el número quede en la unidad nueva.', AR]],
    pie: 'Arrastra el punto decimal entre las cifras.', alto: () => 212,
    ini: p => ({ g: pcN(p) }),
    asas: p => [{ k: 'g', min: 1, max: p.cifras.length + 5, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PC.x0 + v.g * PC.w, 150], de: x => (x - PC.x0) / PC.w }],
    ok: (v, p) => v.g === pcN(p) + p.por,
    sol: p => ({ g: pcN(p) + p.por }), texto: p => `${pcVal({ g: pcN(p) + p.por }, p)} ${p.a}`,
    dib(v, K, p, f) {
      const d = ['0', '0', '0', ...p.cifras, '0', '0', '0'], g = pcG(v), val = pcVal(v, p), n = tope(Math.ceil(val - 1e-9), 0, 8);
      let s = K.t(170, 34, `${Number(p.cifras)} ${p.de} = ¿cuántos ${p.a}?`, 's tm');
      d.forEach((c, i) => { const vivo = i >= 3 && i < pcN(p); s += K.r(PC.x0 + i * PC.w + 2, PC.y - 26, PC.w - 4, 36, vivo ? 'fc' : 'fn', 4) + K.t(PC.x0 + (i + 0.5) * PC.w, PC.y, c, vivo ? 'b' : 'b tm'); });
      s += K.c(PC.x0 + v.g * PC.w, PC.y + 5, 4, 'fF') + K.l(PC.x0 + v.g * PC.w, PC.y + 12, PC.x0 + v.g * PC.w, 138, 'lm d') + K.t(PC.x0 + d.length * PC.w + 4, PC.y, p.a, 's tm', 'start');
      s += K.t(PC.x0 + pcN(p) * PC.w, 76, `aquí estaba (${p.de})`, 's tm') + K.l(PC.x0 + pcN(p) * PC.w, 80, PC.x0 + pcN(p) * PC.w, 86, 'lm');
      let b = K.t(26, 186, `${val} ${p.a}:`, 's tg', 'start');
      if (val > 8) b += K.t(120, 186, 'más de ocho botellas de litro', 's tm', 'start');
      else if (val < 0.2) b += K.t(120, 186, 'menos que un sorbo', 's tm', 'start');
      else for (let i = 0; i < n; i++) { const h = 26 * tope(val - i, 0, 1); b += K.r(124 + i * 22, 168, 14, 26, 'fn', 3) + K.r(124 + i * 22, 194 - h, 14, h, 'fA sn', 3) + K.r(128 + i * 22, 162, 6, 6, 'fn', 1); }
      return s + K.f(f, b);
    },
    aviso: (v, p) => (pcG(v) > pcN(p) ? `El ${p.a} es más grande que el ${p.de}: el número tiene que achicarse, y el tuyo creció a ${pcVal(v, p)}.`
      : `Corriste el punto ${pcN(p) - pcG(v)} ${pcN(p) - pcG(v) === 1 ? 'lugar' : 'lugares'} y quedó ${pcVal(v, p)} ${p.a}: cuenta los ceros del número por el que divides.`),
    bien: (v, p) => `${Number(p.cifras)} ÷ 1 000 = ${pcVal(v, p)}: el punto corre tres lugares a la izquierda, uno por cada cero.`,
    lee: (v, p) => `$${Number(p.cifras)}$ ${p.de} $= ${pcVal(v, p)}$ ${p.a}`,
  });

  // El rollo y los pedazos: el rollo viene en metros y los pedazos en centímetros. Al comprobar, el rollo se desenrolla al lado.
  const cbCm = p => Math.round(p.largo * 100);
  XG.tacto('medir-rollo-pedazos', {
    guia: [['drag', 'Arrastra la ficha para sacar pedazos; al comprobar, el rollo se desenrolla junto a ellos.', AR]],
    pie: 'Arrastra la ficha para poner pedazos.', alto: () => 214,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.n * 24, 150], de: x => (x - 22) / 24 }],
    ok: (v, p) => v.n * p.pieza === cbCm(p),
    sol: p => ({ n: cbCm(p) / p.pieza }), texto: p => `${cbCm(p) / p.pieza} pedazos`,
    dib(v, K, p, f) {
      const n = Math.round(v.n), sc = 296 / Math.max(cbCm(p), n * p.pieza, 1);
      let s = K.c(48, 52, 26, 'fa') + K.c(48, 52, 17, 'fc') + K.c(48, 52, 7, 'fn') + K.r(48, 70, 40 * (1 - f) + 6, 8, 'fa', 1) + K.t(96, 48, `rollo de ${p.largo} m`, 's', 'start') + K.t(96, 66, `pedazos de ${p.pieza} cm`, 's tm', 'start');
      if (!f) for (let i = 0; i < n; i++) s += K.r(23 + i * 24, 116, 22, 16, 'fg', 2);
      if (!f) s += K.t(22, 108, n ? `${n} ${n === 1 ? 'pedazo' : 'pedazos'}` : 'sin pedazos todavía', 's tm', 'start');
      let b = K.r(22, 104, cbCm(p) * sc * f, 12, 'fa', 2) + K.t(22, 98, `el rollo: ${p.largo} m = ${cbCm(p)} cm`, 's tm', 'start');
      for (let i = 0; i < n; i++) b += K.r(22 + i * p.pieza * sc + 1, 124, p.pieza * sc - 2, 12, 'fg', 2);
      b += K.t(22, 190, `${n} × ${p.pieza} cm = ${n * p.pieza} cm`, 's tg', 'start');
      return s + K.f(f, b);
    },
    aviso: (v, p) => `Tus ${Math.round(v.n)} pedazos de ${p.pieza} cm suman ${Math.round(v.n) * p.pieza} cm. Pasa primero el rollo a centímetros: las dos medidas deben ir en la misma unidad.`,
    bien: (v, p) => `${p.largo} m son ${cbCm(p)} cm, y ${cbCm(p)} ÷ ${p.pieza} = ${cbCm(p) / p.pieza} pedazos.`,
    lee: (v, p) => (v.n * p.pieza === cbCm(p) ? `$${cbCm(p)} \\div ${p.pieza} = ${cbCm(p) / p.pieza}$` : ''),
  });

  // La perilla del horno: marca minutos y la receta viene en segundos. El tiempo va de 60 en 60, no de 100 en 100.
  const HO = { cx: 170, cy: 116, r: 66 };
  const hoAng = (p, m) => 240 - m / p.max * 300;
  const hoEn = (K, p, m, r = HO.r) => K.at(HO.cx, HO.cy, r, hoAng(p, m));
  const hoDe = (p, x, y) => { let a = Math.atan2(HO.cy - y, x - HO.cx) * 180 / Math.PI; if (a < -90) a += 360; return (240 - a) / 300 * p.max; };
  const hoTxt = m => `${Math.floor(m + 1e-9)} min ${Math.round((m - Math.floor(m + 1e-9)) * 60)} s`;
  XG.tacto('medir-horno-segundos', {
    guia: [['turn', 'Gira la perilla del horno hasta el tiempo de la receta.', {}]],
    pie: 'Gira la perilla del temporizador.', alto: () => 222,
    ini: () => ({ m: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.max, paso: 0.25, cara: XG.asa.punto, en: v => hoEn(XPK, p, v.m), de: (x, y) => hoDe(p, x, y) }],
    ok: (v, p) => casi(v.m * 60, p.seg),
    sol: p => ({ m: p.seg / 60 }), texto: p => hoTxt(p.seg / 60),
    dib(v, K, p, f) {
      let s = K.r(60, 14, 220, 200, 'fz', 14) + K.c(HO.cx, HO.cy, HO.r + 12, 'fc') + K.t(170, 206, 'minutos', 's tm');
      for (let q = 0; q <= p.max * 4; q++) { const m = q / 4, e = q % 4 === 0, [x1, y1] = hoEn(K, p, m, HO.r + 8), [x2, y2] = hoEn(K, p, m, HO.r + (e ? -4 : 2)), [tx, ty] = hoEn(K, p, m, HO.r - 17); s += K.l(x1, y1, x2, y2, 'lm') + (e ? K.t(tx, ty + 4, m, 's tm') : ''); }
      const [nx, ny] = hoEn(K, p, v.m, HO.r - 6);
      s += K.f(f, K.arc(HO.cx, HO.cy, HO.r - 30, hoAng(p, 0), hoAng(p, Math.max(v.m, 0.01)), 'la gr') + K.t(HO.cx, HO.cy + 34, `${hoTxt(v.m)} = ${Math.round(v.m * 60)} s`, 's tg'));
      return s + K.l(HO.cx, HO.cy, nx, ny, 'la gr') + K.c(HO.cx, HO.cy, 7, 'fk');
    },
    aviso: (v, p) => `Pusiste ${hoTxt(v.m)}, que son ${Math.round(v.m * 60)} segundos y no ${p.seg}. Un minuto tiene 60 segundos, no 100.`,
    bien: (v, p) => `${p.seg} ÷ 60: caben ${Math.floor(p.seg / 60)} minutos (${Math.floor(p.seg / 60) * 60} s) y sobran ${p.seg % 60} s, que son ${r2((p.seg % 60) / 60)} de minuto.`,
    lee: (v, p) => (casi(v.m * 60, p.seg) ? `$${Math.floor(p.seg / 60)} \\cdot 60 + ${p.seg % 60} = ${p.seg}$ s` : ''),
  });

  // En movimiento: la receta viene en litros y la probeta marca mililitros. Se pone la marca y, al soltar, se sirve.
  const VJ = { x: 150, w: 44, y0: 198, h: 160, max: 500 };
  const vjY = v => VJ.y0 - v / VJ.max * VJ.h;
  XG.suelta('medir-vierte-receta', {
    guia: [['drag', 'Sube la marca hasta donde debe llegar el líquido y suéltala: la probeta se llena.', AR]],
    alto: 222, ms: 1700, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: VJ.max, paso: 10, ini: 0, cara: XG.asa.v, en: x => [236, vjY(x)], de: (px, py) => (VJ.y0 - py) / VJ.h * VJ.max }),
    meta: t => t.v,
    dib(t, x, K, p, f) {
      let s = K.r(12, 22, 104, 58, 'fc', 8) + K.t(64, 42, 'la receta pide', 's tm') + K.t(64, 66, t.rot, 'b tg') + K.t(VJ.x + VJ.w / 2, 216, 'mL', 's tm');
      s += probeta(K, VJ.x, VJ.y0, VJ.w, VJ.h, VJ.max, 50, 100, x * f, 'fA') + K.l(VJ.x + VJ.w + 2, vjY(x), 224, vjY(x), 'lg d');
      if (f > 0 && f < 1) s += K.r(VJ.x + VJ.w / 2 - 2, 20, 4, vjY(x * f) - 20, 'fA sn', 0);
      if (f >= 1) s += sello(K, 286, vjY(x) + 4, 70, x === t.v, `${x} mL`);
      return s;
    },
    falla: (t, x) => (x * 10 === t.v || x === t.v * 10 ? `Serviste ${x} mL: corriste el punto un lugar de más o de menos. Un litro son mil mililitros.` : `Serviste ${x} mL, y ${t.rot} son otra cantidad: un litro tiene mil mililitros.`),
    cuenta: t => `$${t.c} = ${t.v}$ mL`,
  });

  // ══ icf-cn-medir-2 · Masa, volumen y peso ══

  // La balanza de platos: la bolsa viene en kilogramos y las pesas en gramos. Se arma el plato y, al lanzar, la balanza se inclina.
  const bpSuma = (v, p) => p.pesas.reduce((a, g, i) => a + g * Math.round(v[`n${i}`]), 0);
  const bpMeta = p => Math.round(p.kg * 1000);
  const bpSol = p => { for (let a = p.max; a >= 0; a--) for (let b = 0; b <= p.max; b++) for (let c = 0; c <= p.max; c++) if (a * p.pesas[0] + b * p.pesas[1] + c * p.pesas[2] === bpMeta(p)) return { n0: a, n1: b, n2: c }; return { n0: 0, n1: 0, n2: 0 }; };
  XG.ensayo('medir-balanza-pesas', {
    guia: [['drag', 'Sube cada pila para poner pesas en el plato y toca ▶: la balanza se suelta.', AR]],
    pie: 'Arma las pesas del plato y suelta la balanza.', alto: () => 232, ms: 2000,
    lanza: () => [312, 40],
    ini: () => ({ n0: 0, n1: 0, n2: 0 }),
    asas: p => p.pesas.map((_, i) => ({ k: `n${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [200 + i * 44, 196 - v[`n${i}`] * 20], de: (x, y) => (196 - y) / 20 })),
    logra: (v, p) => bpSuma(v, p) === bpMeta(p),
    resultado: (v, p) => (bpSuma(v, p) < bpMeta(p) ? 'La balanza se inclinó hacia la bolsa: a las pesas les falta masa.' : bpSuma(v, p) > bpMeta(p) ? 'La balanza se inclinó hacia las pesas: pusiste masa de más.' : 'La balanza quedó derecha: a cada lado hay la misma masa.'),
    sol: p => bpSol(p),
    texto: p => { const s = bpSol(p); return p.pesas.map((g, i) => `${s[`n${i}`]} de ${g} g`).join(', '); },
    aviso: (v, p) => `La bolsa viene en kilogramos y las pesas en gramos: pasa los ${p.kg} kg a gramos y arma ese total, empezando por las pesas grandes.`,
    bien: (v, p) => `${p.kg} kg son ${bpMeta(p)} g: ${p.pesas.map((g, i) => `${Math.round(v[`n${i}`])} × ${g}`).join(' + ')} = ${bpSuma(v, p)} g.`,
    lee: (v, p) => `$${p.pesas.map((g, i) => `${Math.round(v[`n${i}`])} \\cdot ${g}`).join(' + ')} = ${bpSuma(v, p)}$ g`,
    dib(v, K, p, t, mem) {
      const a = tope((bpSuma(v, p) - bpMeta(p)) / bpMeta(p) * 40, -13, 13) * t * Math.PI / 180, dy = 62 * Math.sin(a), dx = 62 * Math.cos(a), n = p.pesas.reduce((q, _, i) => q + Math.round(v[`n${i}`]), 0);
      let s = K.p([[96, 118], [82, 176], [110, 176]], 'fz') + K.l(96 - dx, 118 - dy, 96 + dx, 118 + dy, 'la gr') + K.c(96, 118, 4, 'fk');
      [[-1, 96 - dx, 118 - dy], [1, 96 + dx, 118 + dy]].forEach(([lado, x, y]) => {
        s += K.l(x, y, x - 20, y + 34, 'lm') + K.l(x, y, x + 20, y + 34, 'lm') + K.r(x - 24, y + 34, 48, 5, 'fk', 2);
        if (lado < 0) s += K.r(x - 16, y + 6, 32, 28, 'fa', 6) + K.t(x, y + 25, `${p.kg} kg`, 's');
        else for (let j = 0; j < n; j++) s += K.r(x - 17 + (j % 3) * 12, y + 26 - Math.floor(j / 3) * 8, 10, 7, 'fg', 1);
      });
      s += K.l(170, 198, 322, 198, 'lm') + K.t(244, 112, 'pesas para el plato', 's tm');
      p.pesas.forEach((g, i) => {
        const x = 200 + i * 44;
        for (let j = 0; j < Math.round(v[`n${i}`]); j++) s += K.r(x - 15, 178 - j * 20, 30, 18, 'fg', 3);
        s += K.t(x, 216, `${g} g`, 's tm');
      });
      mem.rastros.forEach((q, j) => { s += K.t(12, 22 + j * 14, `${bpSuma(q.v, p)} g: no`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Dos probetas con rayas que valen distinto: hay que pasar el mismo volumen de una a otra. Contar rayas no sirve.
  const DP = { y0: 196, h: 150 };
  XG.tacto('medir-dos-probetas', {
    guia: [['drag', 'Sube el nivel de la probeta B hasta que tenga el mismo volumen que la A.', AR]],
    pie: 'Sube el nivel de la probeta B.', alto: () => 222,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.mb, paso: p.rb, cara: XG.asa.v, en: v => [294, DP.y0 - v.b / p.mb * DP.h], de: (x, y) => (DP.y0 - y) / DP.h * p.mb }],
    ok: (v, p) => v.b === p.a,
    sol: p => ({ b: p.a }), texto: p => `${p.a} mL en la B`,
    dib(v, K, p, f) {
      const yb = DP.y0 - v.b / p.mb * DP.h, ya = DP.y0 - p.a / p.ma * DP.h;
      let s = probeta(K, 62, DP.y0, 46, DP.h, p.ma, p.ra, p.na, p.a, 'fA') + probeta(K, 218, DP.y0, 46, DP.h, p.mb, p.rb, p.nb, v.b, 'fA')
        + K.t(85, 26, 'A', 'b') + K.t(241, 26, 'B', 'b') + K.t(85, 214, 'mL', 's tm') + K.t(241, 214, 'mL', 's tm') + K.l(266, yb, 282, yb, 'lg d');
      return s + K.f(f, K.t(122, ya + 4, `${p.a} mL`, 's tg', 'start') + sello(K, 300, Math.max(30, yb - 22), 62, v.b === p.a, `${r2(v.b)} mL`));
    },
    aviso: (v, p) => (v.b / p.rb === p.a / p.ra ? `Contaste las mismas rayas, pero en A cada raya vale ${p.ra} mL y en B, ${p.rb} mL: no es el mismo volumen.`
      : `En B pusiste ${r2(v.b)} mL. Halla cuánto vale cada raya de A (lo que hay entre dos números, repartido en sus rayas) y lee su nivel.`),
    bien: (v, p) => `En A cada raya vale ${p.ra} mL: el nivel es ${p.a} mL. En B, con rayas de ${p.rb} mL, ese volumen queda en ${p.a}.`,
    lee: (v, p) => (v.b === p.a ? `$${Math.floor(p.a / p.na) * p.na} + ${(p.a % p.na) / p.ra} \\cdot ${p.ra} = ${p.a}$ mL` : ''),
  });

  // La piedra que va a hundirse: se predice hasta dónde subirá el agua. 1 cm³ ocupa 1 mL y el agua que había no se va.
  const PS = { x: 130, w: 50, y0: 206, h: 168 };
  const psY = (p, v) => PS.y0 - v / p.max * PS.h;
  XG.tacto('medir-piedra-sube', {
    guia: [['drag', 'Sube la banda de caucho hasta donde quedará el agua cuando la piedra se hunda.', AR]],
    pie: 'Sube la banda de caucho de la probeta.', alto: () => 232, vive: true, ms: 1700,
    ini: p => ({ v: p.antes }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [212, psY(p, v.v)], de: (x, y) => (PS.y0 - y) / PS.h * p.max }],
    ok: (v, p) => v.v === p.antes + p.vol,
    sol: p => ({ v: p.antes + p.vol }), texto: p => `${p.antes + p.vol} mL`,
    dib(v, K, p, f, mem) {
      const lvl = p.antes + p.vol * tope(f * 2 - 0.6, 0, 1), mece = f ? 0 : Math.sin((mem.reloj || 0) * 1.6) * 3, py = 22 + (psY(p, p.antes * 0.45) - 22) * f, px = PS.x + PS.w / 2 + mece;
      let s = probeta(K, PS.x, PS.y0, PS.w, PS.h, p.max, p.paso, p.num, lvl, 'fA') + K.t(PS.x + PS.w / 2, 224, 'mL', 's tm')
        + K.l(PS.x + PS.w / 2, 4, px, py, 'lm') + `<ellipse class="xf fk" cx="${K.n(px)}" cy="${K.n(py + 8)}" rx="13" ry="9"/>` + K.t(40, 40, `piedra: ${p.vol} cm³`, 's', 'start');
      s += K.r(PS.x - 3, psY(p, v.v) - 2, PS.w + 6, 4, 'fF', 2) + K.l(PS.x + PS.w + 4, psY(p, v.v), 200, psY(p, v.v), 'lg d');
      return s + K.f(f >= 1 ? 1 : 0, K.t(40, 62, `${p.antes} + ${p.vol} = ${p.antes + p.vol} mL`, 's tg', 'start'));
    },
    aviso: (v, p) => (v.v === p.vol ? 'Esa marca es el volumen de la piedra sola, pero en la probeta ya había agua: la piedra la empuja hacia arriba.'
      : v.v < p.antes ? 'El agua no baja: la piedra ocupa espacio y la empuja hacia arriba.' : `La banda quedó en ${r2(v.v)} mL. El agua sube justo lo que ocupa la piedra: cada cm³ es un mL más sobre lo que ya había.`),
    bien: (v, p) => `Había ${p.antes} mL y la piedra ocupa ${p.vol} cm³, que son ${p.vol} mL: el agua sube a ${p.antes + p.vol} mL.`,
    lee: (v, p) => (v.v === p.antes + p.vol ? `$${p.antes} + ${p.vol} = ${p.antes + p.vol}$ mL` : ''),
  });

  // La caja por capas: se arma con cubitos de 1 cm³ para un volumen dado, con una condición de forma.
  const CC = { x: 60, y: 200, u: 22 };
  const ccSol = p => { for (let a = 1; a <= p.max; a++) for (let h = a + 1; h <= p.max; h++) if (a * h * p.fondo === p.vol) return { a, h }; return { a: 1, h: 1 }; };
  XG.tacto('medir-caja-capas', {
    guia: [['drag', 'Arrastra el ancho y las capas de la caja hasta que cumpla las dos condiciones.', AR]],
    pie: 'Cambia el ancho y las capas de la caja.', alto: () => 232,
    ini: () => ({ a: 1, h: 1 }),
    asas: p => [{ k: 'a', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CC.x + v.a * CC.u, CC.y + 16], de: x => (x - CC.x) / CC.u },
      { k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [CC.x - 18, CC.y - v.h * CC.u], de: (x, y) => (CC.y - y) / CC.u }],
    ok: (v, p) => v.a * v.h * p.fondo === p.vol && v.h > v.a,
    sol: p => ccSol(p),
    texto: p => `${ccSol(p).a} de ancho y ${ccSol(p).h} capas`,
    vivo: (v, p) => `$${v.a} \\cdot ${p.fondo}$ cubitos en cada capa, ${v.h} ${v.h === 1 ? 'capa' : 'capas'}`,
    dib(v, K, p, f) {
      const a = Math.round(v.a), h = Math.round(v.h), W = a * CC.u, H = h * CC.u, ox = p.fondo * 9, oy = p.fondo * 7;
      let s = K.p([[CC.x, CC.y - H], [CC.x + ox, CC.y - H - oy], [CC.x + W + ox, CC.y - H - oy], [CC.x + W, CC.y - H]], 'fg') + K.p([[CC.x + W, CC.y], [CC.x + W + ox, CC.y - oy], [CC.x + W + ox, CC.y - H - oy], [CC.x + W, CC.y - H]], 'fz') + K.r(CC.x, CC.y - H, W, H, 'fa', 0);
      for (let i = 1; i < a; i++) s += K.l(CC.x + i * CC.u, CC.y, CC.x + i * CC.u, CC.y - H, 'lm') + K.l(CC.x + i * CC.u, CC.y - H, CC.x + i * CC.u + ox, CC.y - H - oy, 'lm');
      for (let j = 1; j < h; j++) s += K.l(CC.x, CC.y - j * CC.u, CC.x + W, CC.y - j * CC.u, 'lm') + K.l(CC.x + W, CC.y - j * CC.u, CC.x + W + ox, CC.y - j * CC.u - oy, 'lm');
      for (let k = 1; k < p.fondo; k++) s += K.l(CC.x + k * 9, CC.y - H - k * 7, CC.x + W + k * 9, CC.y - H - k * 7, 'lm') + K.l(CC.x + W + k * 9, CC.y - k * 7, CC.x + W + k * 9, CC.y - H - k * 7, 'lm');
      s += K.t(332, 30, `fondo: ${p.fondo} cubitos`, 's tm', 'end') + K.t(332, 48, `meta: ${p.vol} cm³`, 's tm', 'end') + K.t(332, 66, 'más alta que ancha', 's tm', 'end');
      return s + K.f(f, sello(K, 286, 110, 84, a * h * p.fondo === p.vol && h > a, `${a * h * p.fondo} cm³`));
    },
    aviso: (v, p) => (v.a * v.h * p.fondo !== p.vol ? `Tu caja tiene ${v.a * p.fondo} cubitos en cada capa y ${v.h} ${v.h === 1 ? 'capa' : 'capas'}: son ${v.a * v.h * p.fondo} cm³ y se pedían ${p.vol}.`
      : 'El volumen está bien, pero la caja no quedó más alta que ancha: el mismo volumen se arma con menos ancho y más capas.'),
    bien: (v, p) => `Cada capa tiene ${v.a} · ${p.fondo} = ${v.a * p.fondo} cubitos y ${p.vol} ÷ ${v.a * p.fondo} = ${v.h} capas.`,
    lee: (v, p) => `$${v.a} \\cdot ${p.fondo} \\cdot ${v.h} = ${v.a * p.fondo * v.h}$ cm³`,
  });

  // La roca que viaja de la Luna a la Tierra: se arma lo que marcarán la balanza de platos (masa) y el dinamómetro (peso).
  const RL = { a: 104, w: 170, ym: 158, yw: 196 };
  XG.ensayo('medir-roca-viaja', {
    guia: [['drag', 'Arma lo que marcarán en la Tierra la balanza y el dinamómetro, y toca ▶: la nave trae la roca.', AR]],
    pie: 'Arma las dos lecturas en la Tierra y lanza la nave.', alto: () => 226, ms: 2400, vive: true,
    lanza: () => [170, 60],
    ini: () => ({ m: 0, w: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: p.mpaso, teclaH: true, cara: XG.asa.h, en: v => [RL.a + v.m / p.mmax * RL.w, RL.ym], de: x => (x - RL.a) / RL.w * p.mmax },
      { k: 'w', min: 0, max: p.wmax, paso: p.wpaso, teclaH: true, cara: XG.asa.h, en: v => [RL.a + v.w / p.wmax * RL.w, RL.yw], de: x => (x - RL.a) / RL.w * p.wmax }],
    logra: (v, p) => v.m === p.m && v.w === p.m * p.gt,
    resultado: (v, p) => (v.m === p.m && v.w === p.m * p.gt ? 'Los dos instrumentos marcaron justo lo que armaste.' : v.m === p.m ? 'El dinamómetro no marcó lo que armaste: aquí la gravedad jala más fuerte cada kilogramo.'
      : v.w === p.m * p.gt ? 'La balanza de platos no marcó lo que armaste: compara materia con materia.' : 'Ninguno de los dos instrumentos marcó lo que armaste.'),
    sol: p => ({ m: p.m, w: p.m * p.gt }), texto: p => `${p.m} kg y ${p.m * p.gt} N`,
    aviso: (v, p) => 'La roca trae la misma materia: la balanza de platos marca igual en cualquier lugar. El dinamómetro mide la fuerza: masa por lo que jala la Tierra cada kilogramo.',
    bien: (v, p) => `La masa no cambia: ${p.m} kg. El peso sí: ${p.m} · ${p.gt} = ${p.m * p.gt} N en la Tierra (en la Luna eran ${r2(p.m * p.gl)} N).`,
    lee: (v, p) => (v.m === p.m && v.w === p.m * p.gt ? `$${p.m} \\cdot ${p.gt} = ${p.m * p.gt}$ N` : ''),
    dib(v, K, p, t, mem) {
      const fl = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5, nx = 138 + 64 * t;
      let s = K.r(8, 12, 128, 96, 'fz', 8) + K.t(72, 30, `LUNA · ${p.gl} N por kg`, 's tc') + K.t(18, 56, 'balanza', 's tm', 'start') + K.t(126, 56, `${p.m} kg`, 's', 'end') + K.t(18, 80, 'dinamómetro', 's tm', 'start') + K.t(126, 80, `${r2(p.m * p.gl)} N`, 's', 'end');
      s += K.r(204, 12, 128, 96, 'fc', 8) + K.t(268, 30, `TIERRA · ${p.gt} N por kg`, 's tm') + K.t(214, 56, 'balanza', 's tm', 'start') + K.t(322, 56, `${r2(v.m)} kg`, 's ta', 'end') + K.t(214, 80, 'dinamómetro', 's tm', 'start') + K.t(322, 80, `${r2(v.w)} N`, 's ta', 'end');
      if (t >= 1) s += K.c(208, 52, 4, v.m === p.m ? 'fo' : 'fF') + K.c(208, 76, 4, v.w === p.m * p.gt ? 'fo' : 'fF');
      s += `<g transform="translate(${K.n(nx)} ${K.n(112 + fl)})">` + K.p([[0, -6], [18, -6], [26, 0], [18, 6], [0, 6]], 'fA') + K.p([[0, -6], [-7, -11], [-3, 0], [-7, 11], [0, 6]], 'fk') + '</g>';
      [['m', 'balanza (kg)', RL.ym, p.mmax, p.mpaso], ['w', 'dinamóm. (N)', RL.yw, p.wmax, p.wpaso]].forEach(([k, et, y, mx, ps]) => {
        s += K.t(10, y + 4, et, 's tm', 'start') + K.l(RL.a, y, RL.a + RL.w, y, 'lm gr');
        for (let q = 0; q <= mx + 1e-9; q += ps * 2) s += K.l(RL.a + q / mx * RL.w, y - 3, RL.a + q / mx * RL.w, y + 3, 'lm');
        mem.rastros.forEach(r => { s += K.c(RL.a + r.v[k] / mx * RL.w, y - 12, 3, 'fM rastro'); });
        s += K.t(RL.a + RL.w + 8, y + 4, r2(v[k]), 's ta', 'start');
      });
      return s;
    },
  });

  // Cajitas a la jarra: la jarra viene en litros y las cajitas en cm³. Al lanzar, se vacían: queda a medias, justa o se riega.
  const CJ = { x: 126, y0: 150, w: 84, h: 112 };
  const cjCm = p => Math.round(p.jarra * 1000);
  XG.ensayo('medir-cajitas-jarra', {
    guia: [['drag', 'Arrastra la ficha para alistar cajitas y toca ▶: se vacían en la jarra.', AR]],
    pie: 'Alista las cajitas y vacíalas en la jarra.', alto: () => 222, ms: 2400,
    lanza: () => [300, 96],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [24 + v.n * 26, 204], de: x => (x - 24) / 26 }],
    logra: (v, p) => v.n * p.caja === cjCm(p),
    resultado: (v, p) => (v.n * p.caja < cjCm(p) ? `La jarra quedó a medias: entraron ${r2(v.n * p.caja)} cm³ y le cabe más.` : v.n * p.caja > cjCm(p) ? `Se regó: ${r2(v.n * p.caja)} cm³ no caben en la jarra.` : 'La jarra quedó llena justo hasta el borde.'),
    sol: p => ({ n: cjCm(p) / p.caja }), texto: p => `${cjCm(p) / p.caja} cajitas`,
    aviso: (v, p) => `Un litro son 1 000 cm³: pasa los ${p.jarra} L de la jarra a cm³ y mira cuántas cajitas de ${p.caja} cm³ caben.`,
    bien: (v, p) => `${p.jarra} L son ${cjCm(p)} cm³, y ${cjCm(p)} ÷ ${p.caja} = ${cjCm(p) / p.caja} cajitas.`,
    lee: (v, p) => (v.n * p.caja === cjCm(p) ? `$${cjCm(p)} \\div ${p.caja} = ${cjCm(p) / p.caja}$` : ''),
    dib(v, K, p, t, mem) {
      const n = Math.round(v.n), lleno = tope(n * p.caja / cjCm(p) * t, 0, 1), riega = n * p.caja > cjCm(p) && t > cjCm(p) / (n * p.caja);
      let s = K.r(CJ.x, CJ.y0 - CJ.h * lleno, CJ.w, CJ.h * lleno, 'fg sn', 0) + K.l(CJ.x, CJ.y0 - CJ.h - 6, CJ.x, CJ.y0, 'lm') + K.l(CJ.x + CJ.w, CJ.y0 - CJ.h - 6, CJ.x + CJ.w, CJ.y0, 'lm') + K.l(CJ.x, CJ.y0, CJ.x + CJ.w, CJ.y0, 'lm')
        + K.l(CJ.x, CJ.y0 - CJ.h, CJ.x + CJ.w, CJ.y0 - CJ.h, 'lm d') + K.t(CJ.x + CJ.w / 2, 22, `jarra de ${p.jarra} L`, 's') + K.t(14, 182, `cajitas de ${p.caja} cm³`, 's tm', 'start');
      if (riega) s += K.r(CJ.x - 6, CJ.y0 - CJ.h, 6, CJ.h, 'fg sn', 0) + K.r(CJ.x + CJ.w, CJ.y0 - CJ.h, 6, CJ.h, 'fg sn', 0) + K.r(CJ.x - 24, CJ.y0, CJ.w + 48, 4, 'fg sn', 2);
      for (let i = 0; i < n; i++) s += K.r(26 + i * 26, 192, 20, 24, i < n * t - 0.01 ? 'fn' : 'fg', 2);
      mem.rastros.forEach(q => { s += K.c(24 + q.v.n * 26, 222 - 4, 3, 'fM rastro'); });
      if (t >= 1) s += sello(K, 274, 150, 96, n * p.caja === cjCm(p), `${n * p.caja} cm³`);
      return s;
    },
  });

  // En movimiento: el dinamómetro. Se pone la marca donde quedará el indicador y, al soltar, el objeto se cuelga.
  const DN = { x: 150, w: 34, y0: 34, h: 160, max: 50 };
  const dnY = n => DN.y0 + n / DN.max * DN.h;
  XG.suelta('medir-cuelga-resorte', {
    guia: [['drag', 'Baja la marca hasta donde quedará el indicador del dinamómetro y suéltala.', AR]],
    alto: 228, ms: 1700, pie: 'Baja la marca y suéltala.',
    asa: () => ({ min: 0, max: DN.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [236, dnY(x)], de: (px, py) => (py - DN.y0) / DN.h * DN.max }),
    meta: t => r2(t.m * t.g),
    dib(t, x, K, p, f) {
      const w = r2(t.m * t.g), e = 1 - Math.pow(1 - f, 2), yi = dnY(w * e);
      let s = K.r(10, 22, 112, 76, 'fc', 8) + K.t(66, 42, t.l, 's tm') + K.t(66, 62, `${t.g} N por kg`, 's') + K.t(66, 86, `${t.m} kg`, 'b tg');
      s += K.r(DN.x, DN.y0 - 12, DN.w, DN.h + 24, 'fc', 6) + K.t(DN.x + DN.w / 2, 16, 'N', 's tm');
      for (let n = 0; n <= DN.max; n += 5) s += K.l(DN.x, dnY(n), DN.x + (n % 10 ? 6 : 10), dnY(n), 'lm') + (n % 10 ? '' : K.t(DN.x - 5, dnY(n) + 4, n, 's tm', 'end'));
      s += resorte(K, DN.x + DN.w / 2 + 4, DN.y0 - 8, yi, 9, 6) + K.r(DN.x + 12, yi - 2, DN.w - 12, 4, 'fF', 1) + K.l(DN.x + DN.w / 2 + 4, yi, DN.x + DN.w / 2 + 4, DN.y0 + DN.h + 16, 'lm');
      s += K.r(DN.x + DN.w / 2 - 10, DN.y0 + DN.h + 16, 28, 14, f > 0 ? 'fk' : 'fn', 3) + K.l(DN.x + DN.w + 2, dnY(x), 224, dnY(x), 'lg d');
      if (f >= 1) s += sello(K, 292, dnY(x) + 4, 60, x === w, `${x} N`);
      return s;
    },
    falla: (t, x) => (x === t.m ? 'Esa es la masa, en kilogramos. El dinamómetro mide la fuerza con que el lugar jala al objeto, en newtons.'
      : x === t.m * 10 && t.g !== 10 ? `Eso pesaría en la Tierra. En ${t.l} cada kilogramo es jalado con ${t.g} N.` : 'El indicador no llegó a tu marca: el peso es la masa por lo que jala ese lugar a cada kilogramo.'),
    cuenta: t => `$${t.m} \\cdot ${t.g} = ${r2(t.m * t.g)}$ N`,
  });

  // ══ icf-cn-medir-3 · Gráficas de dos ejes ══

  const lee = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] + 1e-9) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const linea = (K, g, pts, cls) => K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), cls);

  // Dos lecturas encadenadas: del día a la altura de A, y de esa altura al día de B.
  const CL = p => PL(44, 186, 272, 150, p.xm, p.ym);
  const clSol = p => { const y = lee(p.A, p.dia); for (let x = 0; x <= p.xm; x++) if (casi(lee(p.B, x), y)) return x; return 0; };
  XG.tacto('medir-cruce-lineas', {
    guia: [['drag', 'Arrastra la bandera por el eje de abajo hasta el día que responde.', AR]],
    pie: 'Arrastra la bandera por el eje de abajo.', alto: () => 222,
    ini: () => ({ x: 0 }),
    asas: p => { const g = CL(p); return [{ k: 'x', min: 0, max: p.xm, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.x), g.y0], de: x => g.dx(x) }]; },
    ok: (v, p) => v.x === clSol(p),
    sol: p => ({ x: clSol(p) }), texto: p => `el día ${clSol(p)}`,
    dib(v, K, p, f) {
      const g = CL(p), ya = lee(p.A, p.dia), yb = lee(p.B, v.x);
      let s = rejilla(K, g, p.sx, p.sy, { ex: p.ex, ey: p.ey }) + linea(K, g, p.A, 'la gr') + linea(K, g, p.B, 'lg gr d')
        + K.t(g.X(p.A[p.A.length - 1][0]) - 4, g.Y(p.A[p.A.length - 1][1]) + 16, 'A', 'b ta', 'end') + K.t(g.X(p.B[p.B.length - 1][0]) - 12, g.Y(p.B[p.B.length - 1][1]) - 4, 'B', 'b tg', 'end');
      s += K.l(g.X(v.x), g.y0, g.X(v.x), g.Y(yb), 'lm d') + K.c(g.X(v.x), g.Y(yb), 4.5, 'fG');
      return s + K.f(f, K.l(g.X(p.dia), g.y0, g.X(p.dia), g.Y(ya), 'lo d') + K.l(g.x0, g.Y(ya), g.x0 + g.w, g.Y(ya), 'lo d') + K.c(g.X(p.dia), g.Y(ya), 4.5, 'fo') + K.t(g.x0 + 6, g.Y(ya) - 6, `${r2(ya)} ${p.ey}`, 's tg', 'start'));
    },
    aviso: (v, p) => (v.x === p.dia ? `Ese es el día en que se leyó la A. Con la altura de la A ese día, busca dónde la línea B llega a esa misma altura.`
      : `El día ${r2(v.x)} la B medía ${r2(lee(p.B, v.x))} ${p.ey}, y la A no medía eso el día ${p.dia}. Sube desde el día hasta la A, mira a la izquierda y con esa altura busca la B.`),
    bien: (v, p) => `El día ${p.dia} la A medía ${r2(lee(p.A, p.dia))} ${p.ey}; la B llega a esa altura el día ${clSol(p)}.`,
    lee: (v, p) => (v.x === clSol(p) ? `A(${p.dia}) $= ${r2(lee(p.A, p.dia))}$; B(${clSol(p)}) $= ${r2(lee(p.B, clSol(p)))}$` : ''),
  });

  // Un punto corrido: la gráfica salió de la tabla, pero una fila quedó con los dos números cambiados de eje.
  const PCO = p => PL(134, 186, 190, 160, p.xm, p.ym);
  const pcoIni = p => Object.fromEntries(p.tabla.flatMap(([x, y], i) => [[`x${i}`, i === p.malo ? p.puesto[0] : x], [`y${i}`, i === p.malo ? p.puesto[1] : y]]));
  const pcoOk = (v, p, i) => v[`x${i}`] === p.tabla[i][0] && v[`y${i}`] === p.tabla[i][1];
  XG.tacto('medir-punto-corrido', {
    guia: [['drag', 'Compara cada fila de la tabla con su punto y arrastra a su lugar el que quedó mal.', AR]],
    pie: 'Arrastra el punto que no coincide con la tabla.', alto: () => 222,
    ini: p => pcoIni(p),
    asas: p => { const g = PCO(p); return p.tabla.map((_, i) => ({ k: [`x${i}`, `y${i}`], min: 0, max: [p.xm, p.ym], paso: 1, cara: XG.asa.punto, en: v => [g.X(v[`x${i}`]), g.Y(v[`y${i}`])], de: (x, y) => [g.dx(x), g.dy(y)] })); },
    ok: (v, p) => p.tabla.every((_, i) => pcoOk(v, p, i)),
    sol: p => Object.fromEntries(p.tabla.flatMap(([x, y], i) => [[`x${i}`, x], [`y${i}`, y]])), texto: p => `el punto (${p.puesto.join(', ')}) va en (${p.tabla[p.malo].join(', ')})`,
    dib(v, K, p, f) {
      const g = PCO(p);
      let s = K.r(8, 30, 96, 26 + p.tabla.length * 24, 'fc', 6) + K.t(32, 47, p.ex, 's tm') + K.t(80, 47, p.ey, 's tm') + K.l(56, 34, 56, 52 + p.tabla.length * 24, 'lm') + K.l(12, 54, 100, 54, 'lm');
      p.tabla.forEach(([x, y], i) => { s += K.t(32, 73 + i * 24, x, 's') + K.t(80, 73 + i * 24, y, 's'); });
      s += rejilla(K, g, 1, 1, { ex: p.ex, ey: p.ey });
      return s + K.f(f, linea(K, g, p.tabla, 'lo d') + p.tabla.map((q, i) => K.c(g.X(q[0]), g.Y(q[1]), 5, pcoOk(v, p, i) ? 'fo' : 'fF')).join(''));
    },
    aviso: (v, p) => (!pcoOk(v, p, p.malo) && p.tabla.every((_, i) => i === p.malo || pcoOk(v, p, i)) ? 'Revisa fila por fila: el primer número se cuenta a lo largo del eje de abajo y el segundo, hacia arriba. Una fila quedó al revés.'
      : 'Moviste un punto que estaba bien: solo uno no coincidía con su fila de la tabla.'),
    bien: (v, p) => `La fila (${p.tabla[p.malo].join(', ')}) estaba puesta como (${p.puesto.join(', ')}): primero va ${p.ex}, a lo largo, y después ${p.ey}, hacia arriba.`,
  });

  // Barras con escala: se lee una barra que queda entre dos líneas y se construye otra a partir de ella.
  const LB = { y0: 194, h: 156 };
  const lbY = (p, v) => LB.y0 - v / p.hi * LB.h;
  XG.tacto('medir-lluvia-barras', {
    guia: [['drag', 'Sube la barra del segundo mes hasta lo que llovió.', AR]],
    pie: 'Sube la barra que falta.', alto: () => 224,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.hi, paso: p.paso, cara: XG.asa.v, en: v => [236, lbY(p, v.b)], de: (x, y) => (LB.y0 - y) / LB.h * p.hi }],
    ok: (v, p) => v.b === p.uno + p.mas,
    sol: p => ({ b: p.uno + p.mas }), texto: p => `${p.uno + p.mas} mm`,
    dib(v, K, p, f) {
      let s = K.t(40, 22, 'lluvia (mm)', 's tm', 'start');
      for (let y = 0; y <= p.hi + 1e-9; y += p.st) s += K.l(56, lbY(p, y), 310, lbY(p, y), y ? 'lr' : 'lm') + K.t(50, lbY(p, y) + 4, y, 's tm', 'end');
      s += K.r(108, lbY(p, p.uno), 48, LB.y0 - lbY(p, p.uno), 'fa', 2) + K.r(212, lbY(p, v.b), 48, LB.y0 - lbY(p, v.b), 'fg', 2) + K.t(132, 212, p.rot[0], 's tm') + K.t(236, 212, p.rot[1], 's tm');
      return s + K.f(f, K.t(132, lbY(p, p.uno) - 6, p.uno, 's tg') + K.l(156, lbY(p, p.uno), 290, lbY(p, p.uno), 'lo d') + K.cota(290, lbY(p, p.uno), 290, lbY(p, v.b), `${v.b >= p.uno ? '+' : '−'}${r2(Math.abs(v.b - p.uno))}`, 's tg'));
    },
    aviso: (v, p) => (v.b === p.mas ? `Esa barra dice que llovió ${p.mas} mm en total; el enunciado dice ${p.mas} más que el primer mes.`
      : `Tu barra marca ${r2(v.b)} mm. Lee con cuidado la primera: queda entre dos líneas, y cada línea vale ${p.st}.`),
    bien: (v, p) => `${p.rot[0]} queda a un cuarto del camino entre ${Math.floor(p.uno / p.st) * p.st} y ${Math.floor(p.uno / p.st) * p.st + p.st}: ${p.uno} mm. Con ${p.mas} más: ${p.uno + p.mas} mm.`,
    lee: (v, p) => (v.b === p.uno + p.mas ? `$${p.uno} + ${p.mas} = ${p.uno + p.mas}$ mm` : ''),
  });

  // La historia del tanque: se dibuja la gráfica de lo que pasará (se llena, espera, se vacía) y el tanque la sigue.
  const TH = p => PL(124, 186, 196, 150, p.xm, p.ym);
  const thPts = (v, p) => [[0, 0], ...p.t.map((x, i) => [x, v[`y${i}`]])];
  const thSol = p => { const a = p.llena * p.t[0]; return { y0: a, y1: a, y2: Math.max(0, a - p.saca * (p.t[2] - p.t[1])) }; };
  XG.ensayo('medir-tanque-historia', {
    guia: [['drag', 'Arrastra los tres puntos para dibujar la historia del tanque y toca ▶: el tanque la sigue.', AR]],
    pie: 'Dibuja la gráfica de los litros del tanque y lánzala.', alto: () => 232, ms: 3000,
    lanza: () => [52, 208],
    ini: () => ({ y0: 0, y1: 0, y2: 0 }),
    asas: p => { const g = TH(p); return p.t.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    logra: (v, p) => { const s = thSol(p); return v.y0 === s.y0 && v.y1 === s.y1 && v.y2 === s.y2; },
    resultado: (v, p) => { const s = thSol(p); return v.y0 !== s.y0 ? `Con la llave abierta ${p.t[0]} min a ${p.llena} L por minuto, el tanque no queda en ${r2(v.y0)} L.` : v.y1 !== v.y0 ? 'Con todo cerrado el nivel no cambia: ese tramo debe quedar horizontal.'
      : v.y2 !== s.y2 ? `El desagüe saca ${p.saca} L cada minuto durante ${p.t[2] - p.t[1]} min: tu línea no baja eso.` : 'El tanque hizo lo que dice tu línea: se llenó, esperó y se vació.'; },
    sol: p => thSol(p), texto: p => { const s = thSol(p); return `${s.y0} L, ${s.y1} L y ${s.y2} L`; },
    aviso: () => 'En cada tramo, lo que cambia el nivel es litros por minuto multiplicado por los minutos que dura. Sube al llenar, queda horizontal con todo cerrado y baja al vaciar.',
    bien: (v, p) => `${p.llena} · ${p.t[0]} = ${p.llena * p.t[0]} L; con todo cerrado sigue igual; y ${p.saca} · ${p.t[2] - p.t[1]} = ${p.saca * (p.t[2] - p.t[1])} L menos: queda en ${thSol(p).y2}.`,
    dib(v, K, p, t, mem) {
      const g = TH(p), pts = thPts(v, p), ahora = p.t[2] * t, lvl = t > 0 ? lee(pts, ahora) : 0, hh = 110 * tope(lvl / p.ym, 0, 1);
      let s = rejilla(K, g, 1, p.paso * 2, { ex: 'minutos', ey: 'litros' });
      mem.rastros.forEach(q => { s += linea(K, g, thPts(q.v, p), 'lm rastro'); });
      s += linea(K, g, pts, 'la gr') + K.r(18, 170 - hh, 68, hh, 'fA sn', 0) + K.l(18, 54, 18, 170, 'lm') + K.l(86, 54, 86, 170, 'lm') + K.l(18, 170, 86, 170, 'lm') + K.t(52, 44, 'tanque', 's tm');
      if (t > 0) s += K.c(g.X(ahora), g.Y(lvl), 5.5, 'fG') + K.t(52, 188, `min ${r2(Math.round(ahora * 10) / 10)}`, 's tm');
      return s;
    },
  });

  // El doble de rápido: con un punto de la línea de A se saca su rapidez, y se traza la línea de B.
  const GD = p => PL(46, 190, 176, 156, p.xm, p.ym);
  const gdVa = p => p.a[1] / p.a[0];
  XG.ensayo('medir-globo-doble', {
    guia: [['drag', 'Arrastra el final de la línea del globo B y toca ▶: los dos globos suben.', AR]],
    pie: 'Traza la línea del globo B y lanza los globos.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [288, 214],
    ini: () => ({ e: 0 }),
    asas: p => { const g = GD(p); return [{ k: 'e', min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.x), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => casi(v.e / p.x, p.veces * gdVa(p)),
    resultado: (v, p) => `Tu globo B subió ${r2(v.e / p.x / gdVa(p))} veces tan rápido como el A, y debía ser ${p.veces} veces.`.replace(/, y debía ser (\d+) veces\.$/, (m, k) => (casi(v.e / p.x, p.veces * gdVa(p)) ? ': justo lo pedido.' : m)),
    sol: p => ({ e: p.veces * gdVa(p) * p.x }), texto: p => `${p.veces * gdVa(p) * p.x} m en el minuto ${p.x}`,
    aviso: (v, p) => `La rapidez es lo que sube dividido entre lo que avanza. Sácala para el globo A con su punto; el B debe subir ${p.veces} veces eso en cada minuto.`,
    bien: (v, p) => `A sube ${p.a[1]} ÷ ${p.a[0]} = ${gdVa(p)} m por minuto; B, ${p.veces * gdVa(p)}. En ${p.x} min: ${p.veces * gdVa(p)} · ${p.x} = ${p.veces * gdVa(p) * p.x} m.`,
    lee: (v, p) => `$${r2(v.e)} \\div ${p.x} = ${r2(v.e / p.x)}$ m por minuto`,
    dib(v, K, p, t, mem) {
      const g = GD(p), fin = x => Math.min(p.xm, x), mece = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.8) * 2, min = p.xm * t;
      let s = rejilla(K, g, 1, p.ym / 4, { ex: 'min', ey: 'm' });
      mem.rastros.forEach(q => { s += K.l(g.X(0), g.Y(0), g.X(p.x), g.Y(q.v.e), 'lm rastro'); });
      s += K.l(g.X(0), g.Y(0), g.X(fin(p.ym / gdVa(p))), g.Y(Math.min(p.ym, gdVa(p) * p.xm)), 'lg gr d') + K.c(g.X(p.a[0]), g.Y(p.a[1]), 4.5, 'fG') + K.t(g.X(p.a[0]) + 8, g.Y(p.a[1]) + 14, 'A', 'b tg', 'start');
      s += K.l(g.X(0), g.Y(0), g.X(p.x), g.Y(v.e), 'la gr') + K.t(g.X(p.x) + 16, g.Y(v.e) + 4, 'B', 'b ta', 'start');
      s += K.l(244, 190, 332, 190, 'lm') + K.l(250, 34, 250, 190, 'lr');
      [['A', 270, gdVa(p), 'fG'], ['B', 310, v.e / p.x, 'fA']].forEach(([n, x, vel, c]) => {
        const y = g.Y(tope(vel * min, 0, p.ym)) - 14;
        s += K.l(x, y + 12, x, y + 22, 'lm') + `<ellipse class="xf ${c}" cx="${K.n(x + mece)}" cy="${K.n(y)}" rx="11" ry="13"/>` + K.t(x + mece, y + 4, n, 's');
      });
      if (t > 0) s += K.t(238, 24, `min ${r2(Math.round(min * 10) / 10)}`, 's tm', 'start');
      return s;
    },
  });

  // El río que sube parejo: con dos medidas se saca la rapidez y se predice a qué hora llegará al tope.
  const RA = p => PL(46, 188, 272, 150, p.h1, p.ym, p.h0);
  const raM = p => (p.b[1] - p.a[1]) / (p.b[0] - p.a[0]);
  const raLvl = (p, h) => p.a[1] + raM(p) * (h - p.a[0]);
  const raSol = p => Math.round((p.b[0] + (p.tope - p.b[1]) / raM(p)) * 2) / 2;
  XG.tacto('medir-rio-alarma', {
    guia: [['drag', 'Arrastra el reloj por el eje de abajo hasta la hora en que el río llegará al tope.', AR]],
    pie: 'Arrastra el reloj por el eje de las horas.', alto: () => 224, ms: 1600,
    ini: p => ({ h: p.h0 }),
    asas: p => { const g = RA(p); return [{ k: 'h', min: p.h0, max: p.h1, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.h), g.y0], de: x => g.dx(x) }]; },
    ok: (v, p) => casi(v.h, raSol(p)),
    sol: p => ({ h: raSol(p) }), texto: p => `a las ${raSol(p)} horas`,
    dib(v, K, p, f) {
      const g = RA(p), hf = p.a[0] + (p.h1 - p.a[0]) * f, lv = raLvl(p, v.h);
      let s = rejilla(K, g, 2, 1, { ex: 'hora del día', ey: 'nivel (m)' }) + K.l(g.x0, g.Y(p.tope), g.x0 + g.w, g.Y(p.tope), 'lf d') + K.t(g.x0 + g.w, g.Y(p.tope) - 6, `se cierra el puente: ${p.tope} m`, 's tm', 'end');
      s += K.c(g.X(p.a[0]), g.Y(p.a[1]), 4.5, 'fG') + K.c(g.X(p.b[0]), g.Y(p.b[1]), 4.5, 'fG') + K.l(g.X(v.h), g.y0, g.X(v.h), g.y0 - g.h, 'lm d');
      if (f > 0) s += K.l(g.X(p.a[0]), g.Y(p.a[1]), g.X(hf), g.Y(Math.min(p.ym, raLvl(p, hf))), 'la gr');
      return s + K.f(f >= 1 ? 1 : 0, K.c(g.X(v.h), g.Y(tope(lv, 0, p.ym)), 5, casi(v.h, raSol(p)) ? 'fo' : 'fF') + K.t(g.X(v.h) + (v.h > 12 ? -8 : 8), g.Y(tope(lv, 0, p.ym)) + 16, `${r2(lv)} m`, 's tg', v.h > 12 ? 'end' : 'start'));
    },
    aviso: (v, p) => `A esa hora el río iría en ${r2(raLvl(p, v.h))} m. Mira cuánto subió entre las dos medidas, repártelo entre esas horas y cuenta cuántas subidas le faltan.`,
    bien: (v, p) => `Sube ${r2(p.b[1] - p.a[1])} m en ${p.b[0] - p.a[0]} horas: ${r2(raM(p))} m por hora. Le faltan ${r2(p.tope - p.b[1])} m: ${r2((p.tope - p.b[1]) / raM(p))} horas después de las ${p.b[0]}.`,
    lee: (v, p) => (casi(v.h, raSol(p)) ? `$${r2(p.tope - p.b[1])} \\div ${r2(raM(p))} = ${r2((p.tope - p.b[1]) / raM(p))}$ horas` : ''),
  });

  // En movimiento: el dron sigue subiendo (o bajando) igual. Se pone la marca donde irá y, al soltar, vuela.
  const DR = PL(44, 186, 272, 160, 10, 50);
  const drM = t => (t.b[1] - t.a[1]) / (t.b[0] - t.a[0]);
  XG.suelta('medir-dron-sigue', {
    guia: [['drag', 'Sube la marca hasta donde irá el dron y suéltala: el dron vuela.', AR]],
    alto: 226, ms: 1900, pie: 'Sube la marca y suéltala.',
    asa: t => ({ min: 0, max: 50, paso: 2, ini: 0, cara: XG.asa.v, en: x => [DR.X(t.x), DR.Y(x)], de: (px, py) => DR.dy(py) }),
    meta: t => r2(t.b[1] + drM(t) * (t.x - t.b[0])),
    dib(t, x, K, p, f) {
      const xf = t.a[0] + (t.x - t.a[0]) * f, yf = t.a[1] + drM(t) * (xf - t.a[0]), meta = r2(t.b[1] + drM(t) * (t.x - t.b[0]));
      let s = rejilla(K, DR, 2, 10, { ex: 'segundos', ey: 'altura (m)' }) + K.c(DR.X(t.a[0]), DR.Y(t.a[1]), 4.5, 'fG') + K.c(DR.X(t.b[0]), DR.Y(t.b[1]), 4.5, 'fG')
        + K.l(DR.X(t.x), DR.y0, DR.X(t.x), DR.y0 - DR.h, 'lm d') + K.l(DR.X(t.x) - 12, DR.Y(x), DR.X(t.x) + 12, DR.Y(x), 'lg gr');
      if (f > 0) s += K.l(DR.X(t.a[0]), DR.Y(t.a[1]), DR.X(xf), DR.Y(yf), 'la gr') + K.r(DR.X(xf) - 9, DR.Y(yf) - 4, 18, 8, 'fk', 3) + K.l(DR.X(xf) - 13, DR.Y(yf) - 6, DR.X(xf) + 13, DR.Y(yf) - 6, 'lm');
      if (f >= 1) s += sello(K, tope(DR.X(t.x) - 46, 70, 280), tope(DR.Y(x) - 12, 30, 170), 56, x === meta, `${x} m`);
      return s;
    },
    falla: () => 'El dron no pasó por tu marca: halla cuánto cambia la altura en cada segundo (lo que sube entre lo que avanza) y sigue desde el último punto.',
    cuenta: t => `$\\dfrac{${r2(t.b[1] - t.a[1])}}{${t.b[0] - t.a[0]}} = ${r2(drM(t))}$ m por segundo; a los ${t.x} s: $${r2(t.b[1] + drM(t) * (t.x - t.b[0]))}$ m`,
  });

  // ══ icf-cn-medir-4 · Directa, inversa y al cuadrado ══

  // Las compras al mismo precio por kilo: los puntos de una relación directa tienen el mismo cociente. Uno se anotó mal.
  const DI = p => PL(46, 190, 272, 156, p.xm, p.ym);
  XG.tacto('medir-directa-recta', {
    guia: [['drag', 'Busca el punto que no tiene el mismo precio por kilo y arrástralo a su lugar.', AR]],
    pie: 'Arrastra el punto que rompe la relación directa.', alto: () => 226,
    ini: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, i === p.malo ? p.puesto : p.k * x])),
    asas: p => { const g = DI(p); return p.xs.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    ok: (v, p) => p.xs.every((x, i) => casi(v[`y${i}`], p.k * x)),
    sol: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, p.k * x])), texto: p => `${p.xs[p.malo]} kilos cuestan ${p.k * p.xs[p.malo]} mil`,
    dib(v, K, p, f) {
      const g = DI(p);
      let s = rejilla(K, g, 2, 5, { ex: p.ex, ey: p.ey });
      s += K.f(f, K.l(g.X(0), g.Y(0), g.X(p.xm), g.Y(p.k * p.xm), 'lo d') + p.xs.map((x, i) => K.t(g.X(x) + 14, g.Y(v[`y${i}`]) + 18, `${r2(v[`y${i}`])} ÷ ${x} = ${r2(v[`y${i}`] / x)}`, 's tg', x > 6 ? 'end' : 'start')).join(''));
      return s + p.xs.map((x, i) => K.c(g.X(x), g.Y(v[`y${i}`]), 4, 'fG')).join('');
    },
    aviso: (v, p) => (!casi(v[`y${p.malo}`], p.k * p.xs[p.malo]) && p.xs.every((x, i) => i === p.malo || casi(v[`y${i}`], p.k * x)) ? 'Divide el precio entre los kilos en cada punto: en una relación directa ese cociente es siempre el mismo. Un punto no lo cumple.'
      : 'Moviste un punto que estaba bien: solo una compra se había anotado mal.'),
    bien: (v, p) => `En todos, precio ÷ kilos = ${p.k} mil por kilo: ${p.xs[p.malo]} kilos cuestan ${p.k * p.xs[p.malo]} mil, no ${p.puesto}. Los puntos quedan en una recta que sale del cero.`,
  });

  // El resorte trabado: lo que se estira es directamente proporcional a las pesas. Se cuelgan y, al comprobar, se suelta.
  const RS = { x: 206, y: 34, u: 4, hp: 10 };
  const rsUna = p => p.e1 / p.n1;
  XG.tacto('medir-resorte-pesas', {
    guia: [['drag', 'Arrastra hacia abajo para colgar pesas del resorte; al comprobar, el resorte se suelta.', AR]],
    pie: 'Cuelga pesas del resorte trabado.', alto: () => 246, vive: true, ms: 1700,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, inv: true, cara: XG.asa.v, en: v => [262, 78 + v.n * 12], de: (x, y) => (y - 78) / 12 }],
    ok: (v, p) => casi(v.n * rsUna(p), p.meta),
    sol: p => ({ n: p.meta / rsUna(p) }), texto: p => `${p.meta / rsUna(p)} pesas`,
    dib(v, K, p, f, mem) {
      const n = Math.round(v.n), e = 1 - Math.pow(1 - f, 2), ext = n * rsUna(p) * e, yb = RS.y + 26 + ext * RS.u, mece = f ? 0 : Math.sin((mem.reloj || 0) * 2.2) * 1.2;
      // A la izquierda, lo que se sabe: el mismo resorte con sus pesas de muestra.
      let s = K.l(22, 30, 110, 30, 'lm gr') + resorte(K, 50, 30, 56 + p.e1 * RS.u, 9, 7) + K.cota(86, 56, 86, 56 + p.e1 * RS.u, `${p.e1} cm`, 's tm') + K.l(64, 56, 92, 56, 'lr');
      for (let i = 0; i < p.n1; i++) s += K.r(40, 58 + p.e1 * RS.u + i * RS.hp, 20, RS.hp - 2, 'fg', 2);
      s += K.t(22, 20, `con ${p.n1} pesas`, 's tm', 'start');
      // A la derecha, el resorte trabado con su regla en centímetros (el cero, donde cuelga sin pesas).
      s += K.l(170, 30, 300, 30, 'lm gr') + K.l(176, RS.y + 26, 176, RS.y + 26 + 24 * RS.u, 'lm');
      for (let c = 0; c <= 24; c += 3) s += K.l(170, RS.y + 26 + c * RS.u, 176, RS.y + 26 + c * RS.u, 'lm') + (c % 6 ? '' : K.t(166, RS.y + 30 + c * RS.u, c, 's tm', 'end'));
      s += K.t(160, 240, 'cm', 's tm', 'end') + K.l(176, RS.y + 26 + p.meta * RS.u, 236, RS.y + 26 + p.meta * RS.u, 'lf d') + K.t(240, RS.y + 30 + p.meta * RS.u, 'meta', 's tm', 'start');
      s += resorte(K, RS.x, 30, yb, 9, 7) + K.l(180, yb, RS.x, yb, 'la') + (f ? '' : K.r(RS.x - 16, RS.y + 16, 32, 5, 'fk', 2));
      for (let i = 0; i < n; i++) s += K.r(RS.x - 10 + mece, yb + 2 + i * RS.hp, 20, RS.hp - 2, 'fg', 2);
      return s + K.f(f >= 1 ? 1 : 0, K.t(300, 60, `${r2(n * rsUna(p))} cm`, 's tg', 'end'));
    },
    aviso: (v, p) => `Con ${Math.round(v.n)} ${Math.round(v.n) === 1 ? 'pesa' : 'pesas'} el resorte se estiró ${r2(v.n * rsUna(p))} cm. Cada pesa lo estira lo mismo: halla primero cuánto estira una sola.`,
    bien: (v, p) => `Una pesa estira ${p.e1} ÷ ${p.n1} = ${rsUna(p)} cm; para ${p.meta} cm hacen falta ${p.meta} ÷ ${rsUna(p)} = ${p.meta / rsUna(p)} pesas.`,
    lee: (v, p) => `$${Math.round(v.n)} \\cdot ${rsUna(p)} = ${r2(v.n * rsUna(p))}$ cm`,
  });

  // Las llaves de la piscina: el trabajo total (llaves por horas) no cambia. Se abren llaves y el agua corre con su reloj.
  const LL = { x: 40, y0: 196, w: 196, h: 84 };
  const llHoras = (v, p) => p.n1 * p.h1 / Math.max(1, v.n);
  XG.ensayo('medir-llaves-piscina', {
    guia: [['drag', 'Arrastra la ficha para abrir más o menos llaves y toca ▶: el agua corre y el reloj cuenta.', AR]],
    pie: 'Abre las llaves que hacen falta y deja correr el agua.', alto: () => 226, ms: 2800,
    lanza: () => [296, 150],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + (v.n - 1) * 24, 70], de: x => (x - 30) / 24 + 1 }],
    logra: (v, p) => v.n * p.meta === p.n1 * p.h1,
    resultado: (v, p) => (llHoras(v, p) > p.reloj ? `Con ${r2(v.n)} ${v.n === 1 ? 'llave' : 'llaves'}, a las ${p.reloj} horas la piscina todavía no se llena.` : `Con ${r2(v.n)} llaves la piscina se llenó en ${r2(llHoras(v, p))} horas.`),
    sol: p => ({ n: p.n1 * p.h1 / p.meta }), texto: p => `${p.n1 * p.h1 / p.meta} llaves`,
    aviso: (v, p) => `El trabajo total no cambia: ${p.n1} llaves por ${p.h1} horas. Con más llaves se tarda menos, en la misma proporción: reparte ese total entre las horas de hoy.`,
    bien: (v, p) => `El trabajo es ${p.n1} · ${p.h1} = ${p.n1 * p.h1} horas de una llave; en ${p.meta} horas: ${p.n1 * p.h1} ÷ ${p.meta} = ${p.n1 * p.h1 / p.meta} llaves.`,
    lee: (v, p) => `$${Math.round(v.n)} \\cdot ${r2(llHoras(v, p))} = ${p.n1 * p.h1}$`,
    dib(v, K, p, t, mem) {
      const n = Math.round(v.n), hora = p.reloj * t, lleno = tope(hora / llHoras(v, p), 0, 1);
      let s = K.l(18, 34, 306, 34, 'lm gr') + K.t(18, 22, `${p.n1} llaves: ${p.h1} horas · hoy: ${p.meta} horas`, 's tm', 'start');
      for (let i = 0; i < p.max; i++) { const x = 30 + i * 24, on = i < n; s += K.r(x - 4, 34, 8, 12, on ? 'fA' : 'fn', 2) + K.r(x - 8, 44, 16, 5, on ? 'fA' : 'fn', 2) + (on && t > 0 && lleno < 1 ? K.l(x, 50, x, LL.y0 - LL.h * lleno, 'la') : ''); }
      mem.rastros.forEach(q => { s += K.c(30 + (q.v.n - 1) * 24, 90, 3, 'fM rastro'); });
      s += K.r(LL.x, LL.y0 - LL.h * lleno, LL.w, LL.h * lleno, 'fA sn', 0) + K.l(LL.x, LL.y0 - LL.h - 4, LL.x, LL.y0, 'lm') + K.l(LL.x + LL.w, LL.y0 - LL.h - 4, LL.x + LL.w, LL.y0, 'lm') + K.l(LL.x, LL.y0, LL.x + LL.w, LL.y0, 'lm') + K.t(LL.x + LL.w / 2, 216, 'piscina', 's tm');
      s += K.r(256, 176, 76, 26, 'fz', 6) + K.t(294, 194, t > 0 ? `${r2(Math.round(Math.min(hora, llHoras(v, p)) * 10) / 10)} h` : '0 h', 's tc');
      return s;
    },
  });

  // La curva inversa: con un caso conocido (pintores, días) se ponen los demás puntos de la misma obra.
  const CI = p => PL(46, 190, 272, 156, p.xm, p.ym);
  XG.tacto('medir-curva-inversa', {
    guia: [['drag', 'Sube cada punto hasta los días que tardaría ese número de pintores.', AR]],
    pie: 'Sube los tres puntos.', alto: () => 226,
    ini: p => Object.fromEntries(p.xs.map((_, i) => [`y${i}`, 0])),
    asas: p => { const g = CI(p); return p.xs.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    ok: (v, p) => p.xs.every((x, i) => v[`y${i}`] * x === p.x0 * p.y0),
    sol: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, p.x0 * p.y0 / x])), texto: p => p.xs.map(x => `${x} pintores: ${p.x0 * p.y0 / x} días`).join('; '),
    dib(v, K, p, f) {
      const g = CI(p), T = p.x0 * p.y0, curva = [];
      for (let x = T / p.ym; x <= p.xm + 1e-9; x += 0.25) curva.push([g.X(x), g.Y(T / x)]);
      let s = rejilla(K, g, 2, 2, { ex: 'pintores', ey: 'días' }) + K.c(g.X(p.x0), g.Y(p.y0), 5, 'fG') + K.t(g.X(p.x0) + 9, g.Y(p.y0) + 4, `${p.x0} pintores, ${p.y0} días`, 's tg', 'start');
      s += K.f(f, K.pl(curva, 'lo d') + p.xs.map((x, i) => K.t(g.X(x), g.Y(v[`y${i}`]) - 20, `${x} · ${r2(v[`y${i}`])} = ${r2(x * v[`y${i}`])}`, 's tg', x >= p.xm ? 'end' : 'middle')).join(''));
      return s + p.xs.map((x, i) => K.l(g.X(x), g.y0, g.X(x), g.Y(v[`y${i}`]), 'lm d')).join('');
    },
    aviso: (v, p) => (p.xs.every((x, i) => v[`y${i}`] > p.y0) ? 'Con más pintores no se tarda más: la obra es la misma y se reparte entre más manos.'
      : v.y0 - v.y1 === v.y1 - v.y2 && v.y0 !== v.y1 ? 'Tus puntos bajan lo mismo cada vez, en línea recta. En la inversa, al duplicar los pintores los días quedan a la mitad.'
        : 'Multiplica pintores por días en cada punto: debe dar siempre el mismo trabajo total que el caso conocido.'),
    bien: (v, p) => `El trabajo total es ${p.x0} · ${p.y0} = ${p.x0 * p.y0} días de un pintor: ${p.xs.map(x => `${p.x0 * p.y0} ÷ ${x} = ${p.x0 * p.y0 / x}`).join(', ')}. La curva baja cada vez menos.`,
  });

  // El cuadrado y la pintura: el área crece con el cuadrado del lado. Se traza el cuadrado y el rodillo gasta los tarros.
  const PP = { x: 28, y: 204, u: 17 };
  const ppTarros = (v, p) => v.L * v.L / (p.lado * p.lado);
  XG.ensayo('medir-patio-pintura', {
    guia: [['drag', 'Arrastra la esquina para agrandar el cuadrado y toca ▶: el rodillo gasta los tarros.', AR]],
    pie: 'Traza el cuadrado y lanza el rodillo.', alto: () => 232, ms: 2600,
    lanza: () => [296, 206],
    ini: p => ({ L: p.lado }),
    asas: p => [{ k: 'L', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [PP.x + v.L * PP.u, PP.y - v.L * PP.u], de: (x, y) => ((x - PP.x) + (PP.y - y)) / (2 * PP.u) }],
    logra: (v, p) => casi(ppTarros(v, p), p.veces),
    resultado: (v, p) => (casi(ppTarros(v, p), p.veces) ? 'Se pintó todo el cuadrado y no sobró ni una gota.' : ppTarros(v, p) < p.veces ? `El cuadrado de ${r2(v.L)} m de lado gastó ${r2(ppTarros(v, p))} de los ${p.veces} tarros: sobró pintura.`
      : `La pintura se acabó antes: ese cuadrado necesita ${r2(ppTarros(v, p))} tarros.`),
    sol: p => ({ L: p.lado * Math.sqrt(p.veces) }), texto: p => `${p.lado * Math.sqrt(p.veces)} m de lado`,
    aviso: (v, p) => 'El área no crece igual que el lado: si el lado se duplica, caben cuatro cuadrados de los pequeños. Busca qué número, multiplicado por sí mismo, da los tarros que hay.',
    bien: (v, p) => `Con ${p.veces} tarros se pinta ${p.veces} veces el área: el lado se multiplica por ${Math.sqrt(p.veces)}, porque ${Math.sqrt(p.veces)} · ${Math.sqrt(p.veces)} = ${p.veces}. Lado: ${p.lado * Math.sqrt(p.veces)} m.`,
    lee: (v, p) => `$\\left(\\dfrac{${r2(v.L)}}{${p.lado}}\\right)^2 = ${r2(ppTarros(v, p))}$ tarros`,
    dib(v, K, p, t, mem) {
      const S = v.L * PP.u, pint = tope(p.veces / ppTarros(v, p), 0, 1) * t, gast = Math.min(p.veces, ppTarros(v, p)) * t;
      let s = '';
      mem.rastros.forEach(q => { s += K.r(PP.x, PP.y - q.v.L * PP.u, q.v.L * PP.u, q.v.L * PP.u, 'fn rastro', 0); });
      s += K.r(PP.x, PP.y - S, S, S, 'fc', 0) + K.r(PP.x, PP.y - S * pint, S, S * pint, 'fa sn', 0);
      for (let i = p.lado; i < v.L - 1e-9; i += p.lado) s += K.l(PP.x + i * PP.u, PP.y, PP.x + i * PP.u, PP.y - S, 'lr') + K.l(PP.x, PP.y - i * PP.u, PP.x + S, PP.y - i * PP.u, 'lr');
      s += K.r(PP.x, PP.y - p.lado * PP.u, p.lado * PP.u, p.lado * PP.u, 'fg', 0) + K.t(PP.x + S / 2, PP.y + 16, `${r2(v.L)} m`, 's tm');
      s += K.t(332, 22, `1 tarro pinta ${p.lado} m × ${p.lado} m`, 's tm', 'end');
      for (let i = 0; i < p.veces; i++) { const x = 250 + (i % 3) * 28, y = 40 + Math.floor(i / 3) * 34; s += K.r(x, y, 20, 26, i < gast - 0.01 ? 'fn' : 'fa', 3) + K.l(x + 3, y - 3, x + 17, y - 3, 'lm'); }
      return s;
    },
  });

  // El frenado: la distancia crece con el cuadrado de la rapidez. Se pone el cono donde quedará el carro y se ve frenar.
  const FR = { x: d => 28 + d * 4.7, y: 128 };
  const frD = p => p.d1 * Math.pow(p.v2 / p.v1, 2);
  XG.tacto('medir-frenado-cono', {
    guia: [['drag', 'Lleva el cono hasta donde quedará detenido el carro.', AR]],
    pie: 'Arrastra el cono por la vía.', alto: () => 208, ms: 2000,
    ini: () => ({ d: 0 }),
    asas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [FR.x(v.d), 164], de: x => (x - 28) / 4.7 }],
    ok: (v, p) => casi(v.d, frD(p)),
    sol: p => ({ d: frD(p) }), texto: p => `${frD(p)} m`,
    dib(v, K, p, f) {
      const e = 1 - Math.pow(1 - f, 2), X = FR.x(frD(p) * e);
      let s = K.r(10, 22, 150, 44, 'fc', 8) + K.t(20, 40, `a ${p.v1} km/h frena en ${p.d1} m`, 's', 'start') + K.t(20, 58, `hoy viene a ${p.v2} km/h`, 's tg', 'start');
      s += K.r(12, FR.y - 16, 316, 30, 'fz', 4) + K.l(FR.x(0), FR.y - 16, FR.x(0), FR.y + 14, 'lf gr') + K.t(FR.x(0), FR.y - 22, 'frena aquí', 's tm', 'start');
      for (let d = 0; d <= p.max; d += 5) s += K.l(FR.x(d), FR.y + 14, FR.x(d), FR.y + (d % 10 ? 18 : 21), 'lm') + (d % 10 ? '' : K.t(FR.x(d), FR.y + 34, d, 's tm'));
      s += K.t(326, FR.y + 50, 'metros', 's tm', 'end') + K.p([[FR.x(v.d) - 6, FR.y + 12], [FR.x(v.d), FR.y - 8], [FR.x(v.d) + 6, FR.y + 12]], 'fF');
      s += K.f(f, K.l(FR.x(p.d1), FR.y - 16, FR.x(p.d1), FR.y + 14, 'lo d') + K.t(FR.x(p.d1) + 4, FR.y - 22, `a ${p.v1}`, 's tm', 'start'));
      s += K.r(X - 26, FR.y - 9, 26, 11, 'fA', 4) + K.r(X - 20, FR.y - 15, 13, 7, 'fA', 3) + K.c(X - 20, FR.y + 4, 3.5, 'fk') + K.c(X - 6, FR.y + 4, 3.5, 'fk');
      return s + K.f(f >= 1 ? 1 : 0, K.t(tope(X, 60, 300), FR.y - 22, `paró a los ${r2(frD(p))} m`, 's tg', 'end'));
    },
    aviso: (v, p) => (casi(v.d, p.d1 * p.v2 / p.v1) ? 'La rapidez creció unas veces, pero la distancia no crece esas mismas veces: crece con el cuadrado.'
      : casi(v.d, p.d1) ? 'Con más rapidez no puede frenar en la misma distancia.' : 'El carro no paró en tu cono. Mira cuántas veces creció la rapidez y multiplica ese número por sí mismo.'),
    bien: (v, p) => `La rapidez se multiplicó por ${p.v2 / p.v1}; la distancia, por ${p.v2 / p.v1}² = ${Math.pow(p.v2 / p.v1, 2)}: ${Math.pow(p.v2 / p.v1, 2)} · ${p.d1} = ${frD(p)} m.`,
    lee: (v, p) => (casi(v.d, frD(p)) ? `$${Math.pow(p.v2 / p.v1, 2)} \\cdot ${p.d1} = ${frD(p)}$ m` : ''),
  });

  // En movimiento: tres casos (directa, inversa, al cuadrado). Se pone la marca y, al soltar, la barra crece hasta su valor.
  const RN = { y0: 190, u: 2.6 };
  const rnY = x => RN.y0 - x * RN.u;
  const rnMeta = t => r2(t.tipo === 'd' ? t.y1 / t.x1 * t.x2 : t.tipo === 'i' ? t.x1 * t.y1 / t.x2 : t.y1 * Math.pow(t.x2 / t.x1, 2));
  XG.suelta('medir-relacion-lanza', {
    guia: [['drag', 'Sube la marca hasta el valor que falta y suéltala: la barra crece.', AR]],
    alto: 222, ms: 1700, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 1, ini: 0, cara: XG.asa.v, en: x => [262, rnY(x)], de: (px, py) => (RN.y0 - py) / RN.u }),
    meta: t => rnMeta(t),
    dib(t, x, K, p, f) {
      const m = rnMeta(t);
      let s = K.l(40, RN.y0, 300, RN.y0, 'lm') + K.l(52, rnY(60), 52, RN.y0, 'lm');
      for (let y = 0; y <= 60; y += 10) s += K.l(48, rnY(y), 52, rnY(y), 'lm') + K.t(44, rnY(y) + 4, y, 's tm', 'end');
      s += K.t(40, 20, t.uy, 's tm', 'start') + K.r(92, rnY(t.y1), 46, t.y1 * RN.u, 'fg', 2) + K.t(115, rnY(t.y1) - 6, t.y1, 's') + K.t(115, 208, `${t.x1} ${t.ux}`, 's tm')
        + K.r(182, rnY(m * f), 46, m * f * RN.u, 'fa', 2) + K.t(205, 208, `${t.x2} ${t.ux}`, 's tm') + K.l(176, rnY(x), 250, rnY(x), 'lg gr');
      if (f >= 1) s += sello(K, 300, tope(rnY(x) - 16, 30, 180), 52, x === m, `${x}`);
      return s;
    },
    falla: (t, x) => (t.tipo === 'i' && x < t.y1 === t.x2 < t.x1 ? 'Es inversa: se reparte un trabajo fijo. Con menos manos se tarda más, no menos.'
      : t.tipo === 'c' && casi(x, t.y1 * t.x2 / t.x1) ? 'Creció con el cuadrado: las veces que creció el tiempo se multiplican por sí mismas.'
        : 'La barra no llegó a tu marca. Decide primero el tipo: ¿se mantiene el cociente, se mantiene el producto o crece con el cuadrado?'),
    cuenta: t => (t.tipo === 'd' ? `$\\dfrac{${t.y1}}{${t.x1}} \\cdot ${t.x2} = ${rnMeta(t)}$` : t.tipo === 'i' ? `$\\dfrac{${t.x1} \\cdot ${t.y1}}{${t.x2}} = ${rnMeta(t)}$` : `$${t.y1} \\cdot ${r2(t.x2 / t.x1)}^2 = ${rnMeta(t)}$`),
  });

  return { r2 };
})();
;
//#archivo js/games/cn-indaga.js
// Preicfes · Ciencias · mundo icf-cn-indaga (Indagación Científica): juegos de manipulación directa de sus dos lecciones
// (spec 2026-12-04-ciencias-ejercicios). Va después de js/games/tacto-kit.js; cada juego trae su guía (`guia`).
const CNIND = (() => {
  const R = Math.round, cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);
  const r1 = x => Math.round(x * 10) / 10;
  const idx = (x, n) => cl(R(x), 0, n - 1);
  const bio = (x, y, s, nombre, o) => (typeof BIO !== 'undefined' && BIO[nombre] ? `<g data-bio="1">${BIO.en(x, y, s, nombre, o)}</g>` : '');
  const mano = [['drag', 'Arrastra las fichas redondas de la escena. Nada dice si vas bien hasta que compruebes.', { tile: '●', slot: 'ahí' }]];
  const manoLanza = txt => [['drag', txt, { tile: '●', slot: 'ahí' }]];
  const maceta = (K, x, y, w, cls = 'fg') => K.p([[x - w, y], [x + w, y], [x + w * 0.72, y + 18], [x - w * 0.72, y + 18]], cls) + K.r(x - w - 2, y - 4, w * 2 + 4, 5, cls, 2);

  // ══ icf-cn-indaga-1 · Preguntas, variables y control ══

  // 1 · Macetas justas (tacto, viva): la maceta A es la de comparar; la B arranca distinta en todo. Se arregla B para que la
  // única diferencia sea el abono. Al comprobar, las dos plantas crecen y se ve si la diferencia se le puede cobrar al abono.
  const MJ = { x0: 104, w: 160, filas: [['agua', 172, 1, 5, 1, 'vasos'], ['luz', 200, 2, 10, 2, 'h'], ['abono', 228, 0, 3, 1, 'cdas']] };
  const mjX = (f, x) => MJ.x0 + (x - f[2]) / (f[3] - f[2]) * MJ.w;
  const mjAlt = v => 4 + 2 * (3 - Math.abs(v.agua - 3)) + v.luz + 2 * v.abono;
  const mjJusto = (v, p) => v.agua === p.a.agua && v.luz === p.a.luz;
  XG.tacto('indaga-macetas-justas', {
    guia: mano, pie: 'Arregla la maceta B con las tres fichas.', alto: () => 250, vive: true, ms: 1900,
    ini: p => ({ ...p.ini }),
    asas: () => MJ.filas.map(f => ({ k: f[0], min: f[2], max: f[3], paso: f[4], teclaH: true, cara: XG.asa.h, en: v => [mjX(f, v[f[0]]), f[1]], de: x => f[2] + (x - MJ.x0) / MJ.w * (f[3] - f[2]) })),
    ok: (v, p) => mjJusto(v, p) && v.abono > 0,
    sol: p => ({ agua: p.a.agua, luz: p.a.luz, abono: 2 }),
    texto: p => `B con ${p.a.agua} vasos de agua y ${p.a.luz} h de luz, como A, y con abono`,
    vivo: v => `B: ${v.agua} vasos de agua · ${v.luz} h de luz · ${v.abono} cucharadas de abono`,
    aviso: (v, p) => {
      const d = [v.agua !== p.a.agua && 'el agua', v.luz !== p.a.luz && 'la luz'].filter(Boolean);
      if (d.length) return `Entre A y B también cambia ${d.join(' y ')}: si B crece distinto, no sabrás si fue por el abono o por eso.`;
      return 'Las dos macetas quedaron sin abono: son iguales en todo y no hay nada que comparar.';
    },
    bien: (v, p) => `A y B reciben la misma agua y la misma luz; solo B lleva abono. Los ${mjAlt(v) - mjAlt({ ...p.a, abono: 0 })} cm de más se le pueden cobrar al abono.`,
    lee: (v, p) => `A: ${mjAlt({ ...p.a, abono: 0 })} cm · B: ${mjAlt(v)} cm`,
    dib(v, K, p, f, mem) {
      const A = { ...p.a, abono: 0 }, vaiven = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.6) * 2.2;
      let s = '';
      [[A, 92, 'A'], [v, 248, 'B']].forEach(([m, x, nom]) => {
        const alt = mjAlt(m), e = 0.45 + suave(f) * alt / 14 * 0.62, top = 118 - 34 * e;
        s += K.t(x - 62, 26, nom, 'b', 'start') + K.c(x + 46, 26, 5 + m.luz * 0.9, 'fG');
        for (let i = 0; i < R(m.agua); i++) s += K.c(x - 60 + i * 10, 44, 3.2, 'ag2');
        s += `<g transform="rotate(${K.n(vaiven)} ${x} 118)">${bio(x, 118 - 17 * e, e, 'mata')}</g>` + maceta(K, x, 120, 22);
        for (let i = 0; i < R(m.abono) * 3; i++) s += K.c(x - 14 + i * 3.6, 118.5, 1.5, 'fk');
        s += K.f(f, K.t(x, Math.max(58, top - 6), `${r1(alt)} cm`, 's'));
      });
      const justo = mjJusto(v, p) && v.abono > 0;
      s += K.f(f, K.t(170, 154, justo ? 'Solo cambia el abono: la diferencia es suya' : 'Así no se sabe qué causó la diferencia', `s ${justo ? 'to' : 'tf'}`));
      MJ.filas.forEach(fl => {
        const [k, y, mn, mx, ps, u] = fl, xa = mjX(fl, A[k]);
        s += K.t(12, y + 4, k, 's tm', 'start') + K.l(MJ.x0, y, MJ.x0 + MJ.w, y, 'lm gr');
        for (let q = mn; q <= mx + 1e-9; q += ps) s += K.l(mjX(fl, q), y - 3, mjX(fl, q), y + 3, 'lm');
        s += K.p([[xa, y - 8], [xa - 5, y - 16], [xa + 5, y - 16]], 'fG') + K.t(xa + 9, y - 10, 'A', 's tg', 'start');
        s += K.t(MJ.x0 + MJ.w + 16, y + 4, `${r1(v[k])} ${u}`, 's', 'start');
      });
      return s;
    },
  });

  // 2 · Vasos con pastilla (ensayo): tres vasos, cada uno con su nivel de agua y su termómetro. La pregunta es por la
  // temperatura: tiene que ser distinta en los tres y el agua, la misma. Al lanzar, las pastillas se disuelven a su ritmo.
  const VA = { cx: [62, 170, 278], ml: [100, 150, 200], gr: [10, 25, 40, 55], seg: [90, 50, 30, 20], aj: [8, 0, -6] };
  const vaT = (v, i) => VA.seg[idx(v['t' + i], 4)] + VA.aj[idx(v['a' + i], 3)];
  const vaAguas = v => v.a1 === v.a2 && v.a2 === v.a3;
  const vaTemps = v => v.t1 !== v.t2 && v.t2 !== v.t3 && v.t1 !== v.t3;
  XG.ensayo('indaga-vasos-pastilla', {
    guia: manoLanza('En cada vaso, sube o baja el agua y el termómetro. Luego toca ▶ y las pastillas se disuelven.'),
    pie: 'Arma los tres vasos y lanza.', alto: () => 250, ms: 2600, lanza: () => [170, 226],
    ini: p => ({ ...p.ini }),
    asas: () => [1, 2, 3].flatMap(i => {
      const cx = VA.cx[i - 1];
      return [
        { k: 'a' + i, min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [cx - 6, 132 - v['a' + i] * 18], de: (x, y) => (132 - y) / 18 },
        { k: 't' + i, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [cx + 40, 162 - v['t' + i] * 19], de: (x, y) => (162 - y) / 19 },
      ];
    }),
    logra: v => vaAguas(v) && vaTemps(v),
    resultado: v => `Tiempos: ${vaT(v, 1)} s, ${vaT(v, 2)} s y ${vaT(v, 3)} s.${!vaAguas(v) ? ' Pero el agua no era la misma en los tres vasos.' : !vaTemps(v) ? ' Pero hay vasos con la misma temperatura.' : ''}`,
    sol: () => ({ a1: 1, a2: 1, a3: 1, t1: 0, t2: 1, t3: 3 }),
    texto: () => 'la misma cantidad de agua en los tres vasos y una temperatura distinta en cada uno',
    aviso: v => (!vaAguas(v) ? 'Los vasos no tenían la misma agua: un tiempo distinto podría venir del agua y no de la temperatura.' : 'Para ver el efecto de la temperatura, cada vaso necesita una temperatura distinta; lo demás, igual.'),
    bien: () => 'Misma agua, misma pastilla y tres temperaturas: lo único que cambia es lo que se quiere estudiar. Con más calor, la pastilla dura menos.',
    lee: v => [1, 2, 3].map(i => `${VA.gr[idx(v['t' + i], 4)]} °C: ${vaT(v, i)} s`).join(' · '),
    dib(v, K, p, t, mem) {
      let s = '';
      mem.rastros.forEach((r, j) => { s += K.t(170, 16 + j * 13, `intento ${j + 1}: ${[1, 2, 3].map(i => vaT(r.v, i)).join(', ')} s`, 's tm'); });
      [1, 2, 3].forEach(i => {
        const cx = VA.cx[i - 1], a = cl(v['a' + i], 0, 2), g = cl(v['t' + i], 0, 3), h = 40 + a * 18, T = vaT(v, i), pr = t > 0 ? Math.min(1, t * 98 / T) : 0, tx = cx + 40;
        s += K.r(cx - 28, 84, 50, 88, 'fc', 4) + K.r(cx - 27, 172 - h, 48, h, 'ag', 2);
        if (pr < 1) s += K.c(cx - 3, 165, 6.5 * (1 - pr), 'fz');
        if (pr > 0 && pr < 1) for (let b = 0; b < 5; b++) s += K.c(cx - 19 + b * 8, 170 - ((t * 9 + b * 0.23) % 1) * (h - 6), 2, 'fn');
        if (pr >= 1) s += K.t(cx - 3, 76, `${T} s`, 's');
        s += K.l(tx, 100, tx, 166, 'lm gr') + K.l(tx, 166, tx, 162 - g * 19, 'lf') + K.c(tx, 170, 5, 'fF');
        s += K.t(cx + 4, 190, `${VA.ml[idx(a, 3)]} mL · ${VA.gr[idx(g, 4)]} °C`, 's tm');
      });
      if (t >= 1) { const ok = vaAguas(v) && vaTemps(v); s += K.t(170, 210, ok ? 'Solo cambió la temperatura: comparación justa' : 'Cambió más de una cosa (o no cambió la temperatura)', `s ${ok ? 'to' : 'tf'}`); }
      return s;
    },
  });

  // 3 · Repartir los grupos (ensayo): ocho macetas, cuatro grandes y cuatro pequeñas. Se suben al estante «con abono» las que
  // lo van a recibir. Los dos grupos tienen que ser parejos: mismo número y la misma mezcla de tamaños.
  const RG = { x: i => 30 + i * 40, y: v => 186 - v * 96 };
  const rgAlt = (p, i, con) => (p.tam[i] ? 12 : 8) + (con ? 4 : 0);
  const rgGrupos = (v, p) => {
    const g = [[], []];
    p.tam.forEach((_, i) => g[idx(v['m' + i], 2)].push(i));
    const prom = (l, con) => (l.length ? r1(l.reduce((a, i) => a + rgAlt(p, i, con), 0) / l.length) : null);
    return { sin: g[0], con: g[1], pSin: prom(g[0], false), pCon: prom(g[1], true), gCon: g[1].filter(i => p.tam[i]).length, gSin: g[0].filter(i => p.tam[i]).length };
  };
  const rgParejo = (v, p) => { const g = rgGrupos(v, p); return g.con.length === g.sin.length && g.gCon === g.gSin; };
  XG.ensayo('indaga-reparte-grupos', {
    guia: manoLanza('Sube al estante de arriba las macetas que recibirán abono. Luego toca ▶ y deja pasar un mes.'),
    pie: 'Reparte las macetas en dos estantes y lanza.', alto: () => 256, ms: 2400, lanza: () => [170, 234],
    ini: p => Object.fromEntries(p.tam.map((_, i) => ['m' + i, 0])),
    asas: p => p.tam.map((_, i) => ({ k: 'm' + i, min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RG.x(i), RG.y(v['m' + i])], de: (x, y) => (186 - y) / 96 })),
    logra: (v, p) => rgParejo(v, p),
    resultado(v, p) {
      const g = rgGrupos(v, p);
      if (g.pCon == null || g.pSin == null) return `Todas quedaron ${g.pCon == null ? 'sin' : 'con'} abono: no hay con qué comparar.`;
      return `Con abono promediaron ${g.pCon} cm y sin abono, ${g.pSin} cm.${rgParejo(v, p) ? '' : ' Pero los grupos no eran parejos.'}`;
    },
    sol(p) {
      let g = 0, c = 0;
      return Object.fromEntries(p.tam.map((t, i) => ['m' + i, t ? (g++ < 2 ? 1 : 0) : (c++ < 2 ? 1 : 0)]));
    },
    texto: () => 'cuatro macetas con abono y cuatro sin abono, con dos grandes y dos pequeñas en cada grupo',
    aviso(v, p) {
      const g = rgGrupos(v, p);
      if (g.con.length !== g.sin.length) return 'Los grupos no tienen el mismo número de macetas: un grupo de control sirve cuando es igual al otro en todo, menos en el abono.';
      return 'Un grupo se quedó con más macetas grandes: si crece más, no sabrás si fue por el abono o por el tamaño de la maceta.';
    },
    bien: () => 'Los dos grupos tienen dos macetas grandes y dos pequeñas: lo único distinto es el abono, y los 4 cm de diferencia son suyos.',
    lee(v, p) { const g = rgGrupos(v, p); return g.pCon == null || g.pSin == null ? '' : `con abono: ${g.pCon} cm · sin abono: ${g.pSin} cm`; },
    dib(v, K, p, t, mem) {
      const g = rgGrupos(v, p);
      let s = K.l(12, 110, 328, 110, 'lm') + K.l(12, 206, 328, 206, 'lm') + K.t(14, 36, 'con abono', 's tg', 'start') + K.t(14, 134, 'sin abono (control)', 's tm', 'start');
      p.tam.forEach((big, i) => {
        const con = cl(v['m' + i], 0, 1), x = RG.x(i), y = RG.y(con), w = big ? 14 : 9.5, alt = rgAlt(p, i, con > 0.5);
        const e = (0.34 + 0.4 * suave(t) * alt / 16) * (big ? 1 : 0.82);
        s += bio(x, y + 2 - 17 * e, e, 'mata') + maceta(K, x, y + 2, w, con > 0.5 ? 'fg' : 'fz');
      });
      if (t >= 1) s += (g.pCon != null ? K.t(326, 36, `promedio: ${g.pCon} cm`, 's', 'end') : '') + (g.pSin != null ? K.t(326, 134, `promedio: ${g.pSin} cm`, 's', 'end') : '');
      mem.rastros.forEach((r, j) => { const q = rgGrupos(r.v, p); s += K.t(14, 228 + j * 13, `intento ${j + 1}: ${q.pCon == null || q.pSin == null ? 'un solo grupo' : `${q.pCon} y ${q.pSin} cm`}`, 's tm', 'start'); });
      return s;
    },
  });

  // 4 · La zona probada (tacto): se midió la espuma de la levadura en unas pocas temperaturas. Con dos fichas se marca hasta
  // dónde vale la conclusión. Al comprobar aparecen las medidas que nadie hizo: después de cierto calor, la espuma cae.
  const zx = T => 30 + (T - 10) / 50 * 280;
  const zExt = p => [Math.min(...p.datos.map(d => d[0])), Math.max(...p.datos.map(d => d[0]))];
  XG.tacto('indaga-zona-probada', {
    guia: mano, pie: 'Marca con las dos fichas la zona que los datos respaldan.', alto: () => 236, ms: 1700,
    ini: () => ({ a: 10, b: 60 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: 10, max: 60, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [zx(v[k]), 196], de: x => 10 + (x - 30) / 280 * 50, limita: v => v.a < v.b })),
    ok: (v, p) => { const [m, M] = zExt(p); return v.a === m && v.b === M; },
    sol: p => { const [m, M] = zExt(p); return { a: m, b: M }; },
    texto: p => { const [m, M] = zExt(p); return `de ${m} a ${M} °C, que es lo que se midió`; },
    aviso: (v, p) => { const [m, M] = zExt(p); return v.a < m || v.b > M ? 'Tu zona llega hasta temperaturas que nadie midió: ahí el patrón puede cambiar, y los datos no dicen nada.' : 'Dejaste por fuera temperaturas que sí se midieron y que siguen el patrón: la conclusión también las cubre.'; },
    bien: () => 'La conclusión vale para lo que se midió. Más allá, la levadura se daña con el calor y la espuma cae: sin medir, nadie podía saberlo.',
    lee: v => `conclusión válida de ${v.a} a ${v.b} °C`,
    dib(v, K, p, f) {
      const [m, M] = zExt(p), ok = v.a === m && v.b === M;
      let s = K.r(zx(v.a), 40, zx(v.b) - zx(v.a), 132, 'fa sn', 4) + K.t(170, 18, `«De ${K.n(v.a)} a ${K.n(v.b)} °C: más calor, más espuma»`, 's');
      s += K.l(22, 172, 320, 172, 'lm') + K.t(14, 52, 'cm de espuma', 's tm', 'start');
      for (let T = 10; T <= 60; T += 10) s += K.t(zx(T), 226, T, 's tm');
      s += K.t(326, 226, '°C', 's tm', 'end');
      p.datos.forEach(([T, e]) => { s += K.r(zx(T) - 8, 172 - e * 12, 16, e * 12, 'fA', 2) + K.t(zx(T), 166 - e * 12, e, 's'); });
      s += K.f(f, p.resto.map(([T, e]) => K.r(zx(T) - 8, 172 - e * 12, 16, e * 12, 'fz d', 2)).join(''));
      s += K.f(f, K.t(170, 34, ok ? 'Justo lo que se midió' : v.a < m || v.b > M ? 'La zona incluye temperaturas sin medir' : 'Quedaron medidas por fuera', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 5 · El dato que debilita (tacto): tres barras sostienen una tendencia. La cuarta se arrastra hasta un resultado que
  // vaya en contra. Al comprobar se ve si ese dato sigue la tendencia o la rompe.
  const dby = g => 180 - g * 0.75;
  XG.tacto('indaga-dato-debilita', {
    guia: mano, pie: 'Sube la cuarta barra hasta un resultado que debilite la conclusión.', alto: () => 220, ms: 1300,
    ini: () => ({ g: 0 }),
    asas: () => [{ k: 'g', min: 0, max: 200, paso: 20, cara: XG.asa.v, en: v => [250, dby(v.g)], de: (x, y) => (180 - y) / 0.75 }],
    ok: (v, p) => v.g > 0 && v.g < p.datos[p.datos.length - 1],
    sol: () => ({ g: 60 }),
    texto: p => `cualquier peso menor que ${p.datos[p.datos.length - 1]} g: rompe la tendencia`,
    aviso: () => 'Ese resultado sigue la tendencia de las otras tres barras. Eso apoya la conclusión; para debilitarla hace falta un dato que la contradiga.',
    bien: (v, p) => `Con ${p.rot[3]} pesó menos que con ${p.rot[2]}: ese dato va en contra de la conclusión y obliga a revisarla.`,
    lee: v => `cuarta medida: ${v.g} g`,
    dib(v, K, p, f) {
      const X = [70, 130, 190, 250], d = p.datos, ok = v.g > 0 && v.g < d[2];
      let s = K.t(170, 16, `«${p.frase}»`, 's') + K.l(40, 180, 300, 180, 'lm');
      d.forEach((g, i) => { s += K.r(X[i] - 14, dby(g), 28, g * 0.75, 'fA', 3) + K.t(X[i], dby(g) - 6, `${g} g`, 's'); });
      p.rot.forEach((h, i) => { s += K.t(X[i], 198, h, 's tm'); });
      s += K.l(X[0], dby(d[0]), X[3], dby(d[2] + (d[2] - d[1])), 'lm d');
      s += K.r(X[3] - 14, dby(v.g), 28, v.g * 0.75, 'fg', 3) + (v.g > 0 ? K.t(X[3] + 22, dby(v.g) + 4, `${K.n(v.g)} g`, 's', 'start') : K.t(X[3], 168, '?', 'b tm'));
      s += K.f(f, K.t(170, 36, ok ? 'Rompe la tendencia: debilita la conclusión' : 'Sigue la tendencia: la apoya', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 6 · El control del hielo (ensayo): un plato con hielo y sal ya está armado. Se arma el plato de control con tres fichas
  // (cubos, sal, lugar) y se deja derretir. El control bueno es igual en todo, menos en la sal.
  const HI = { x0: 112, w: 150, filas: [['c', 170, 1, 5], ['s', 198, 0, 3], ['l', 226, 0, 2]], lugar: ['nevera', 'mesa', 'ventana'], base: [180, 60, 35] };
  const hiX = (f, x) => HI.x0 + (x - f[2]) / (f[3] - f[2]) * HI.w;
  const hiT = m => R(HI.base[idx(m.l, 3)] * (m.s > 0.5 ? 7 : 10) * (7 + cl(m.c, 1, 5)) / 100);
  const hiOk = (v, p) => v.c === p.exp.c && v.s === 0 && v.l === p.exp.l;
  XG.ensayo('indaga-hielo-control', {
    guia: manoLanza('Arma el plato de control con las tres fichas y toca ▶: los dos platos se derriten.'),
    pie: 'Arma el plato de control y lanza.', alto: () => 248, ms: 2600, lanza: () => [306, 198],
    ini: p => ({ ...p.ini }),
    asas: () => HI.filas.map(f => ({ k: f[0], min: f[2], max: f[3], paso: 1, teclaH: true, cara: XG.asa.h, en: v => [hiX(f, v[f[0]]), f[1]], de: x => f[2] + (x - HI.x0) / HI.w * (f[3] - f[2]) })),
    logra: (v, p) => hiOk(v, p),
    resultado: (v, p) => `Con sal: ${hiT(p.exp)} min. Tu control: ${hiT(v)} min.${v.s > 0 ? ' Pero tu control también lleva sal.' : v.l !== p.exp.l ? ' Pero está en otro lugar.' : v.c !== p.exp.c ? ' Pero tiene otra cantidad de hielo.' : ''}`,
    sol: p => ({ c: p.exp.c, s: 0, l: p.exp.l }),
    texto: p => `${p.exp.c} cubos, sin sal y en la ${HI.lugar[p.exp.l]}, igual que el plato con sal`,
    aviso: (v, p) => (v.s > 0 ? 'Si el control también lleva sal, no hay con qué comparar el efecto de la sal.' : v.l !== p.exp.l ? 'El control está en otro lugar: recibe otro calor, y la diferencia de tiempos podría venir de ahí y no de la sal.' : 'El control tiene otra cantidad de hielo: más o menos cubos tardan distinto, con sal o sin ella.'),
    bien: (v, p) => `Mismo hielo y mismo lugar; solo falta la sal. Con sal tardó ${hiT(p.exp)} min y sin sal ${hiT(v)} min: la sal hizo derretir más rápido.`,
    lee: (v, p) => `con sal: ${hiT(p.exp)} min · control: ${hiT(v)} min`,
    dib(v, K, p, t, mem) {
      const Te = hiT(p.exp), Tc = hiT(v), Tm = Math.max(Te, Tc);
      let s = '';
      [[p.exp, 90, 'con sal', Te], [v, 250, 'tu control', Tc]].forEach(([m, x, nom, T]) => {
        const n = R(cl(m.c, 1, 5)), pr = t > 0 ? Math.min(1, t * Tm / T) : 0, l = idx(m.l, 3), lado = 15 * (1 - pr);
        s += K.t(x, 20, nom, 's') + K.t(x - 8, 42, HI.lugar[l], 's tm') + (l === 2 ? K.c(x + 34, 38, 8, 'fG') : l === 0 ? K.r(x + 26, 30, 14, 16, 'fa', 2) : K.l(x + 24, 44, x + 44, 44, 'lm'));
        s += K.r(x - 52, 104, 104, 9, 'fc', 4) + K.r(x - 44 * pr, 100, 88 * pr, 5, 'ag', 2);
        for (let i = 0; i < n; i++) {
          const cx = x - (n - 1) * 9 + i * 18;
          s += K.r(cx - lado / 2, 103 - lado, lado, lado, 'ag2', 2);
          if (pr < 1) for (let q = 0; q < R(cl(m.s, 0, 3)); q++) s += K.c(cx - 4 + q * 4, 101 - lado, 1.3, 'fk');
        }
        if (pr >= 1) s += K.t(x, 134, `${T} min`, 's');
      });
      if (mem.rastros.length) s += K.t(250, 150, `antes: ${mem.rastros.map(r => hiT(r.v)).join(', ')} min`, 's tm');
      const nom = { c: `cubos: ${R(v.c)}`, s: `sal: ${R(v.s)} cdas`, l: HI.lugar[idx(v.l, 3)] };
      HI.filas.forEach(f => {
        s += K.t(12, f[1] + 4, nom[f[0]], 's', 'start') + K.l(HI.x0, f[1], HI.x0 + HI.w, f[1], 'lm gr');
        for (let q = f[2]; q <= f[3]; q++) s += K.l(hiX(f, q), f[1] - 3, hiX(f, q), f[1] + 3, 'lm');
      });
      return s;
    },
  });

  // 7 · El carro y su promedio (suelta, en movimiento): cuatro corridas del mismo carro dan cuatro distancias. Se lleva la
  // bandera al promedio y se suelta: las cuatro marcas se juntan en él.
  const cpx = x => 30 + (x - 40) / 60 * 290;
  const prom = t => t.datos.reduce((a, b) => a + b, 0) / t.datos.length;
  XG.suelta('indaga-carro-promedio', {
    guia: [['drag', 'Lleva la bandera hasta el promedio de las cuatro corridas y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1700, pie: 'Lleva la bandera al promedio y suéltala.',
    asa: () => ({ min: 40, max: 100, paso: 1, ini: 40, cara: XG.asa.h, en: x => [cpx(x), 152], de: px => 40 + (px - 30) / 290 * 60 }),
    meta: t => prom(t),
    falla: (t, x) => `Tu bandera quedó ${x < prom(t) ? 'antes' : 'después'} del promedio: suma las cuatro distancias y reparte la suma entre cuatro.`,
    cuenta: t => `$\\tfrac{${t.datos.join(' + ')}}{${t.datos.length}} = ${prom(t)}\\text{ cm}$`,
    dib(t, x, K, p, f) {
      const m = prom(t), u = suave(f), px = cpx(x);
      let s = K.t(170, 18, 'Cuatro corridas del mismo carro, desde la misma altura', 's tm') + K.t(170, 38, `${t.datos.join(' · ')} cm`, 's');
      s += K.r(14, 108, 312, 22, 'fz', 6) + K.l(20, 119, 320, 119, 'lm d');
      for (let q = 40; q <= 100; q += 10) s += K.l(cpx(q), 130, cpx(q), 135, 'lm') + K.t(cpx(q), 147, q, 's tm');
      t.datos.forEach((d, i) => { const cx = lerp(cpx(d), cpx(m), u); s += K.r(cx - 9, 112, 18, 9, 'fA', 3) + K.c(cx - 5, 123, 2.6, 'fk') + K.c(cx + 5, 123, 2.6, 'fk') + (f < 0.2 ? K.t(cx, 100 - (i % 2) * 13, d, 's') : ''); });
      s += K.l(px, 108, px, 62, 'lm') + K.p([[px, 62], [px + 16, 68], [px, 74]], 'fF');
      if (f >= 1) s += K.r(110, 166, 120, 24, x === m ? 'bien' : 'mal', 5) + K.t(170, 182, `promedio: ${m} cm`, 's');
      return s;
    },
  });

  // ══ icf-cn-indaga-2 · Datos y conclusiones ══

  // 1 · Barras que dicen (tacto): dos series de barras, color de la olla y tamaño de la llama. Se arman para que digan «el
  // color no influye» y «más llama, menos tiempo». La primera barra de cada serie ya está medida.
  const BD = { x: { c1: 90, c2: 130, l1: 250, l2: 290 }, y: v => 186 - v * 10.5 };
  const bdColor = (v, p) => v.c1 === p.fijo && v.c2 === p.fijo;
  const bdLlama = (v, p) => v.l1 < p.fijo && v.l2 < v.l1 && v.l2 >= 1;
  XG.tacto('indaga-barras-dicen', {
    guia: mano, pie: 'Sube o baja las cuatro barras sueltas.', alto: () => 232, ms: 1300,
    ini: p => ({ ...p.ini }),
    asas: () => Object.keys(BD.x).map(k => ({ k, min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [BD.x[k], BD.y(v[k])], de: (x, y) => (186 - y) / 10.5 })),
    ok: (v, p) => bdColor(v, p) && bdLlama(v, p),
    sol: p => ({ c1: p.fijo, c2: p.fijo, l1: p.fijo - 2, l2: p.fijo - 4 }),
    texto: p => `las tres ollas en ${p.fijo} min y las barras de la llama cada vez más bajas`,
    aviso: (v, p) => (!bdColor(v, p) ? 'Mira las barras del color: si una olla tarda distinto que las otras, la gráfica dice que el color sí influye.' : 'Mira las barras de la llama: si no van bajando al subir la llama, la gráfica no dice que más llama acorte el tiempo.'),
    bien: () => 'Barras iguales dicen «esto no influye»; barras que bajan en orden dicen «a más llama, menos tiempo». La forma de la gráfica es la conclusión.',
    lee: () => '',
    dib(v, K, p, f) {
      const noms = [['negra', 50, p.fijo], ['gris', 90, v.c1], ['roja', 130, v.c2], ['baja', 210, p.fijo], ['media', 250, v.l1], ['alta', 290, v.l2]];
      let s = K.r(22, 34, 136, 156, 'fc', 6) + K.r(182, 34, 136, 156, 'fc', 6) + K.t(90, 222, 'color de la olla', 's tm') + K.t(250, 222, 'tamaño de la llama', 's tm');
      noms.forEach(([n, x, val], i) => {
        const fija = i % 3 === 0;
        s += K.r(x - 13, BD.y(val), 26, val * 10.5, fija ? 'fz' : 'fA', 3) + K.t(x, 204, n, 's tm') + K.t(x, BD.y(val) - (fija ? 6 : 20), `${K.n(val)} min`, 's');
      });
      s += K.f(f, K.t(90, 24, bdColor(v, p) ? 'no influye' : 'aquí sí cambia', `s ${bdColor(v, p) ? 'to' : 'tf'}`) + K.t(250, 24, bdLlama(v, p) ? 'más llama, menos tiempo' : 'no dice eso', `s ${bdLlama(v, p) ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 2 · El péndulo y sus dos tablas (ensayo, vivo): una tabla muestra que la masa no cambia el período; la otra, que con el
  // cuádruple de largo el período es el doble. Se arma el péndulo que tarda lo que pide la meta y se suelta.
  const PE = { x: 110, y: 20, u: 0.75, m0: 40, mw: 140 };
  const peT = L => R(20 * Math.sqrt(L / 100)) / 10;
  XG.ensayo('indaga-pendulo-doble', {
    guia: manoLanza('Baja o sube la pesa para cambiar el largo y mueve la ficha de la masa. Toca ▶ y el péndulo oscila.'),
    pie: 'Arma el péndulo y suéltalo.', alto: () => 260, ms: 3200, vive: true, lanza: () => [312, 236],
    ini: p => ({ ...p.ini }),
    asas: () => [
      { k: 'L', min: 25, max: 200, paso: 25, cara: XG.asa.v, inv: true, en: v => [PE.x, PE.y + v.L * PE.u], de: (x, y) => (y - PE.y) / PE.u },
      { k: 'm', min: 50, max: 200, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [PE.m0 + (v.m - 50) / 150 * PE.mw, 236], de: x => 50 + (x - PE.m0) / PE.mw * 150 },
    ],
    logra: (v, p) => peT(v.L) === p.meta,
    resultado: (v, p) => `Con ${v.L} cm y ${v.m} g, cada ida y vuelta tardó ${peT(v.L)} s.${peT(v.L) < p.meta ? ' Le faltó tiempo.' : peT(v.L) > p.meta ? ' Se pasó.' : ''}`,
    sol(p) { let L = 25; while (L < 200 && peT(L) !== p.meta) L += 25; return { L, m: p.ini.m }; },
    texto: p => { let L = 25; while (L < 200 && peT(L) !== p.meta) L += 25; return `un péndulo de ${L} cm, con cualquier masa`; },
    aviso: () => 'Mira las dos tablas: en una el tiempo no se mueve aunque cambie la masa; en la otra, al cuadruplicar el largo el tiempo se duplica.',
    bien: (v, p) => `La masa no influye. El largo sí: con el cuádruple de largo, el doble de tiempo. De 50 cm (1.4 s) a ${v.L} cm, ${p.meta} s.`,
    lee: v => `${v.L} cm · ${v.m} g · período ${peT(v.L)} s`,
    dib(v, K, p, t, mem) {
      const T = peT(v.L), len = v.L * PE.u, ang = t > 0 ? 0.4 * Math.cos(2 * Math.PI * 6 * t / T) * (1 - t * t * t) : 0.03 * Math.sin((mem.reloj || 0) * 2);
      const bx = PE.x + Math.sin(ang) * len, by = PE.y + Math.cos(ang) * len;
      let s = K.t(14, 14, `largo: ${K.n(v.L)} cm`, 's', 'start') + K.l(PE.x - 26, PE.y, PE.x + 26, PE.y, 'lm gr') + K.l(PE.x, PE.y, bx, by, 'la') + K.c(bx, by, 6 + v.m / 40, 'fA');
      s += K.r(196, 10, 132, 68, 'fc', 6) + K.t(204, 25, 'con 50 cm de largo', 's tm', 'start');
      [50, 100, 200].forEach((m, i) => { s += K.t(204, 41 + i * 14, `${m} g: 1.4 s`, 's', 'start'); });
      s += K.r(196, 84, 132, 68, 'fc', 6) + K.t(204, 99, 'con 100 g de masa', 's tm', 'start');
      [25, 50, 100].forEach((L, i) => { s += K.t(204, 115 + i * 14, `${L} cm: ${peT(L).toFixed(1)} s`, 's', 'start'); });
      s += K.t(262, 172, `meta: ${p.meta} s`, 's tg');
      s += K.r(212, 180, 100, 24, t >= 1 ? (T === p.meta ? 'bien' : 'mal') : 'fc', 5) + K.t(262, 197, t >= 1 ? `${T.toFixed(1)} s` : t > 0 ? 'midiendo…' : 'cronómetro', 's');
      mem.rastros.forEach((r, j) => { s += K.t(14, 30 + j * 13, `${K.n(r.v.L)} cm: ${peT(r.v.L).toFixed(1)} s`, 's tm', 'start'); });
      s += K.t(14, 218, 'masa', 's tm', 'start') + K.l(PE.m0, 236, PE.m0 + PE.mw, 236, 'lm gr') + K.t(PE.m0 + PE.mw + 18, 240, `${K.n(v.m)} g`, 's', 'start');
      for (let m = 50; m <= 200; m += 50) s += K.l(PE.m0 + (m - 50) / 150 * PE.mw, 233, PE.m0 + (m - 50) / 150 * PE.mw, 239, 'lm');
      return s;
    },
  });

  // 3 · La prueba que aísla (tacto, dos fichas): cinco pruebas de secado con tres condiciones. Se escogen las dos que solo se
  // diferencian en la condición que se pregunta. Los tiempos están tapados: aparecen al comprobar.
  const sy = i => 64 + i * 30;
  const sDifs = (v, p) => { const a = p.filas[idx(v.a, p.filas.length)], b = p.filas[idx(v.b, p.filas.length)]; return [0, 1, 2].filter(k => a[k] !== b[k]); };
  const sOk = (v, p) => { const d = sDifs(v, p); return v.a !== v.b && d.length === 1 && d[0] === p.aisla; };
  const sSol = p => { for (let a = 0; a < p.filas.length; a++) for (let b = a + 1; b < p.filas.length; b++) if (sOk({ a, b }, p)) return { a, b }; return { a: 0, b: 1 }; };
  XG.tacto('indaga-secado-aisla', {
    guia: [['drag', 'Lleva cada ficha a una de las dos pruebas que quieres comparar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge dos pruebas con las dos fichas.', alto: () => 222, ms: 1300,
    ini: p => ({ ...p.ini }),
    asas: p => [['a', 20], ['b', 320]].map(([k, x]) => ({ k, min: 0, max: p.filas.length - 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, sy(v[k])], de: (xx, y) => (y - 64) / 30 })),
    ok: (v, p) => sOk(v, p),
    sol: p => sSol(p),
    texto: p => { const s = sSol(p); return `las pruebas ${s.a + 1} y ${s.b + 1}: solo cambia ${p.nom[p.aisla]}`; },
    aviso(v, p) {
      const d = sDifs(v, p);
      if (v.a === v.b) return 'Las dos fichas están en la misma prueba: para comparar hacen falta dos pruebas distintas.';
      if (d.length > 1) return `Entre esas dos pruebas cambian a la vez ${d.map(k => p.nom[k]).join(' y ')}: no se puede saber cuál hizo la diferencia.`;
      return `Ese par solo se diferencia en ${p.nom[d[0]]}: aísla eso, pero la pregunta es por ${p.nom[p.aisla]}.`;
    },
    bien(v, p) { const a = p.filas[v.a], b = p.filas[v.b]; return `Las dos pruebas son iguales en todo menos en ${p.nom[p.aisla]}: los ${Math.abs(a[3] - b[3])} min de diferencia solo pueden venir de ahí.`; },
    lee(v, p) { const a = p.filas[idx(v.a, 5)], b = p.filas[idx(v.b, 5)]; return `${a[3]} min frente a ${b[3]} min`; },
    dib(v, K, p, f) {
      const ia = idx(v.a, p.filas.length), ib = idx(v.b, p.filas.length), ok = sOk({ a: ia, b: ib }, p);
      let s = K.t(64, 38, 'tela', 's tm') + K.t(134, 38, 'lugar', 's tm') + K.t(206, 38, 'ventilador', 's tm') + K.t(276, 38, 'tiempo', 's tm');
      p.filas.forEach((fl, i) => {
        const el = i === ia || i === ib, y = sy(i);
        s += K.r(38, y - 13, 264, 26, el ? (f >= 1 ? (ok ? 'bien' : 'mal') : 'fa') : 'fc', 5);
        s += K.t(64, y + 4, fl[0], 's') + K.t(134, y + 4, fl[1], 's') + K.t(206, y + 4, fl[2], 's') + (el && f > 0 ? K.f(f, K.t(276, y + 4, `${fl[3]} min`, 's')) : K.t(276, y + 4, '?', 's tm'));
      });
      s += K.f(f, K.t(170, 212, ok ? `Solo cambia ${p.nom[p.aisla]}: comparación limpia` : 'Así no queda aislado lo que se pregunta', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 4 · El calor detrás (tacto, viva): helados y bañistas suben juntos. Hay dos fichas: una regala helados y otra mueve el
  // termómetro. Se pide llenar la piscina; solo el calor lo logra. La piscina no muestra nada hasta comprobar.
  const CT = { y: T => 190 - (T - 15) * 5.5, hx: h => 92 + h * 1.6 };
  const ctHel = v => 4 * (v.T - 15) + v.h, ctBan = v => 3 * (v.T - 15);
  XG.tacto('indaga-calor-detras', {
    guia: mano, pie: 'Hay dos fichas: los helados que regalas y el termómetro.', alto: () => 250, vive: true, ms: 1900,
    ini: p => ({ ...p.ini }),
    asas: () => [
      { k: 'T', min: 15, max: 35, paso: 5, cara: XG.asa.v, en: v => [36, CT.y(v.T)], de: (x, y) => 15 + (190 - y) / 5.5 },
      { k: 'h', min: 0, max: 60, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [CT.hx(v.h), 232], de: x => (x - 92) / 1.6 },
    ],
    ok: (v, p) => ctBan(v) === p.meta,
    sol: p => ({ T: 15 + p.meta / 3, h: 0 }),
    texto: p => `un día de ${15 + p.meta / 3} °C; regalar helados no cambia la piscina`,
    vivo: v => `helados que salen hoy: ${ctHel(v)}`,
    aviso: v => (v.h > 0 ? 'Regalar helados sube los helados, pero no trae bañistas: las dos cosas subían juntas porque a las dos las mueve el calor.' : 'Con esa temperatura no llegan tantos: mira en la tabla cuántos bañistas más hay por cada 5 °C de más.'),
    bien: (v, p) => `El calor es la causa de las dos cosas: con ${v.T} °C llegan ${p.meta} bañistas, regales helados o no. Ir juntos no es causar.`,
    lee: v => `${v.T} °C · ${ctHel(v)} helados · ${ctBan(v)} bañistas`,
    dib(v, K, p, f, mem) {
      const hel = ctHel(v), ban = ctBan(v), n = R(ban / 5 * suave(f)), late = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4);
      let s = '';
      p.dias.forEach((T, i) => { s += K.t(64, 16 + i * 14, `${T} °C: ${4 * (T - 15)} helados y ${3 * (T - 15)} bañistas`, 's tm', 'start'); });
      s += K.c(304, 28, 9 + (v.T - 15) * 0.35 + late * 0.8, 'fG');
      s += K.l(36, 78, 36, 192, 'lm gr') + K.l(36, 192, 36, CT.y(v.T), 'lf') + K.c(36, 198, 6, 'fF') + K.t(36, 222, `${K.n(v.T)} °C`, 's');
      s += K.r(88, 150, 104, 34, 'fc', 5) + K.t(140, 204, `helados: ${R(hel)}`, 's');
      for (let i = 0; i < Math.min(14, R(hel / 10)); i++) { const x = 98 + (i % 7) * 14, y = 148 - Math.floor(i / 7) * 22; s += K.p([[x - 4, y - 10], [x + 4, y - 10], [x, y]], 'fg') + K.c(x, y - 13, 4.5, i < R((hel - v.h) / 10) ? 'fa' : 'fv'); }
      s += K.l(92, 232, 188, 232, 'lm gr') + K.t(200, 236, `regalas ${K.n(v.h)}`, 's tm', 'start');
      s += K.r(214, 112, 112, 72, 'ag', 10);
      for (let i = 0; i < n; i++) s += K.c(230 + (i % 4) * 27, 128 + Math.floor(i / 4) * 20, 5, 'fA');
      s += f > 0 ? K.t(270, 204, `bañistas: ${R(ban * suave(f))}`, 's') : K.t(270, 152, '¿cuántos llegan?', 's tm');
      if (f >= 1) s += K.r(222, 80, 96, 22, ban === p.meta ? 'bien' : 'mal', 5) + K.t(270, 95, `meta: ${p.meta}`, 's');
      return s;
    },
  });

  // 5 · El carro de cuerda (ensayo): dos corridas viejas dejaron su marca (vueltas de cuerda y distancia). Se le da cuerda al
  // carro para que pare en la bandera: si la distancia es proporcional a las vueltas, la cuenta sale de las dos marcas.
  const ccx = d => 24 + d * 2;
  XG.ensayo('indaga-carro-cuerda', {
    guia: manoLanza('Dale cuerda al carro con la ficha y toca ▶: el carro sale y se ve dónde para.'),
    pie: 'Dale cuerda al carro y lánzalo.', alto: () => 232, ms: 2000, lanza: () => [306, 196],
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.n * 20, 196], de: x => (x - 40) / 20 }],
    logra: (v, p) => v.n * p.u === p.meta,
    resultado: (v, p) => `Con ${v.n} vueltas el carro paró en ${v.n * p.u} cm.${v.n * p.u < p.meta ? ' Le faltó.' : v.n * p.u > p.meta ? ' Se pasó.' : ''}`,
    sol: p => ({ n: p.meta / p.u }),
    texto: p => `${p.meta / p.u} vueltas, a ${p.u} cm por vuelta`,
    aviso: p => 'Mira las dos marcas viejas: con el doble de vueltas, el doble de distancia. Saca cuánto avanza por cada vuelta.',
    bien: (v, p) => `Doble de vueltas, doble de distancia: es proporcional. Cada vuelta da ${p.u} cm, así que ${p.meta} cm piden ${p.meta} ÷ ${p.u} = ${v.n} vueltas.`,
    lee: (v, p) => `$${v.n} \\times ${p.u} = ${v.n * p.u}\\text{ cm}$`,
    dib(v, K, p, t, mem) {
      const d = v.n * p.u, X = ccx(d * suave(t)), mx = ccx(p.meta);
      let s = K.r(14, 98, 316, 24, 'fz', 6) + K.l(20, 110, 324, 110, 'lm d');
      for (let q = 0; q <= 150; q += 15) s += K.l(ccx(q), 122, ccx(q), q % 30 ? 126 : 129, 'lm') + (q % 30 ? '' : K.t(ccx(q), 142, q, 's tm'));
      s += K.t(326, 156, 'cm', 's tm', 'end');
      p.previos.forEach(n => { const x = ccx(n * p.u); s += K.l(x, 98, x, 72, 'lm') + K.t(x, 66, `${n} vueltas`, 's tm'); });
      s += K.l(mx, 98, mx, 50, 'lm') + K.p([[mx, 50], [mx + 16, 56], [mx, 62]], 'fF') + K.t(mx + 20, 48, 'meta', 's', 'start');
      mem.rastros.forEach(r => { const x = ccx(r.v.n * p.u); s += K.l(x, 122, x, 132, 'lf') + K.t(x, 156, `${K.n(r.v.n)} v`, 's tf'); });
      s += K.r(X - 14, 100, 28, 12, 'fA', 4) + K.r(X - 7, 93, 14, 8, 'fA', 3) + K.c(X - 8, 114, 3.6, 'fk') + K.c(X + 8, 114, 3.6, 'fk');
      if (t >= 1) s += K.r(110, 8, 120, 24, d === p.meta ? 'bien' : 'mal', 5) + K.t(170, 24, `paró en ${K.n(d)} cm`, 's');
      s += K.t(14, 176, `cuerda: ${K.n(v.n)} vueltas`, 's', 'start') + K.l(40, 196, 240, 196, 'lm gr');
      for (let q = 0; q <= 10; q++) s += K.l(40 + q * 20, 193, 40 + q * 20, 199, 'lm');
      return s;
    },
  });

  // 6 · El apoyo en el promedio (tacto): cuatro medidas repetidas son cuatro pesas iguales sobre una regla. Se lleva el apoyo
  // al valor que mejor las resume. Al comprobar, la regla se suelta: solo queda quieta si el apoyo está en el promedio.
  const ax = x => 30 + (x - 24) * 20;
  const aMed = p => p.datos.reduce((a, b) => a + b, 0) / p.datos.length;
  XG.tacto('indaga-apoyo-promedio', {
    guia: mano, pie: 'Lleva el apoyo al valor que resume las cuatro medidas.', alto: () => 214, ms: 1500,
    ini: () => ({ a: 24 }),
    asas: () => [{ k: 'a', min: 24, max: 38, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ax(v.a), 164], de: x => 24 + (x - 30) / 20 }],
    ok: (v, p) => v.a === aMed(p),
    sol: p => ({ a: aMed(p) }),
    texto: p => `$\\tfrac{${p.datos.join(' + ')}}{${p.datos.length}} = ${aMed(p)}$ ${p.u}`,
    aviso: (v, p) => `El apoyo quedó ${v.a < aMed(p) ? 'antes' : 'después'} del promedio y la regla se inclinó: suma las cuatro medidas y reparte la suma entre cuatro.`,
    bien: (v, p) => `El promedio es el punto de equilibrio de las medidas: (${p.datos.join(' + ')}) ÷ ${p.datos.length} = ${aMed(p)} ${p.u}.`,
    lee: (v, p) => `apoyo en ${v.a} ${p.u}`,
    dib(v, K, p, f) {
      const m = aMed(p), x = ax(v.a), ang = cl((m - v.a) * 3, -7, 7) * suave(f), ok = v.a === m;
      let s = `<g transform="rotate(${K.n(ang)} ${K.n(x)} 112)">` + K.r(20, 108, 300, 8, 'fc', 3);
      for (let q = 24; q <= 38; q++) s += K.l(ax(q), 108, ax(q), q % 2 ? 111 : 114, 'lm');
      p.datos.forEach(d => { s += K.r(ax(d) - 9, 90, 18, 18, 'fA', 3) + K.t(ax(d), 84, d, 's'); });
      s += '</g>' + K.p([[x, 117], [x - 12, 142], [x + 12, 142]], 'fz') + K.l(14, 142, 326, 142, 'lm');
      for (let q = 24; q <= 38; q += 2) s += K.t(ax(q), 200, q, 's tm');
      s += K.t(326, 186, p.u, 's tm', 'end') + K.t(170, 40, `apoyo en ${K.n(v.a)}`, 's');
      s += K.f(f, K.t(170, 22, ok ? 'En equilibrio: ahí está el promedio' : 'Se inclina: el promedio no está ahí', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 7 · La probeta que gotea (suelta, en movimiento): tres lecturas a ritmo parejo. Se marca hasta dónde llegará el agua en un
  // minuto que nadie ha medido y se suelta: el agua sube de verdad. La probeta solo llega a 100 mL.
  const py = x => 206 - x * 1.6;
  const gCrudo = t => t.niv[2] + (t.min - 3) * (t.niv[1] - t.niv[0]);
  const gReal = t => Math.min(100, gCrudo(t));
  XG.suelta('indaga-probeta-gotea', {
    guia: [['drag', 'Sube la marca hasta donde crees que llegará el agua y suéltala: la gotera sigue.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 2200, pie: 'Sube la marca y suéltala.',
    asa: t => ({ min: 0, max: 100, paso: 5, ini: t.niv[2], cara: XG.asa.v, en: x => [262, py(x)], de: (px, y) => (206 - y) / 1.6 }),
    meta: t => gReal(t),
    falla: (t, x) => `El agua quedó ${x < gReal(t) ? 'más arriba' : 'más abajo'} que tu marca: mira cuánto sube en cada minuto y cuántos minutos faltan.`,
    cuenta: t => (gCrudo(t) > 100 ? `$${t.niv[2]} + ${t.min - 3} \\times ${t.niv[1] - t.niv[0]} = ${gCrudo(t)} \\to 100\\text{ mL (se rebosa)}$` : `$${t.niv[2]} + ${t.min - 3} \\times ${t.niv[1] - t.niv[0]} = ${gCrudo(t)}\\text{ mL}$`),
    dib(t, x, K, p, f) {
      const real = gReal(t), w = lerp(t.niv[2], real, suave(f)), yx = py(x);
      let s = K.r(170, 8, 20, 12, 'fz', 3) + K.c(180, f > 0 && f < 1 ? 24 + ((f * 9) % 1) * (py(w) - 26) : 26, 2.8, 'ag2');
      s += K.r(150, 40, 60, 168, 'fc', 6) + K.r(151, py(w), 58, 207 - py(w), 'ag', 2);
      for (let g = 0; g <= 100; g += 10) s += K.l(210, py(g), g % 20 ? 214 : 217, py(g), 'lm') + (g % 20 ? '' : K.t(221, py(g) + 4, g, 's tm', 'start'));
      s += K.t(180, 226, 'mL', 's tm');
      s += K.r(12, 58, 116, 86, 'fc', 6);
      t.niv.forEach((n, i) => { s += K.t(22, 78 + i * 16, `minuto ${i + 1}: ${n} mL`, 's', 'start'); });
      s += K.t(22, 132, `minuto ${t.min}: ?`, 's tg', 'start');
      s += K.l(150, yx, 250, yx, 'lf') + K.t(282, yx + 4, `${x} mL`, 's', 'start');
      if (f >= 1) s += K.r(12, 158, 116, 26, x === real ? 'bien' : 'mal', 5) + K.t(70, 175, `llegó a ${real} mL`, 's') + (gCrudo(t) > 100 ? K.t(70, 202, 'se rebosó', 's tf') : '');
      return s;
    },
  });

  return { peT, hiT, mjAlt };
})();
;
//#archivo js/games/cn-particulas.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-particulas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Átomos y moléculas como bolitas,
// cajas de partículas, separación de mezclas y partículas que se agitan con la temperatura.
const CNPAR = (() => {
  const R = Math.round;
  const SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const sub = k => (R(k) === 1 ? '' : String(Math.max(0, R(k))).split('').map(d => SUB[+d]).join(''));
  const fx = f => f.map(([e, k]) => e + sub(k)).join('');
  const atomos = f => f.reduce((s, [, k]) => s + k, 0);
  const de = (f, e) => (f.find(q => q[0] === e) || [e, 0])[1];
  const lista = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`);
  const GUIA = t => [['drag', t, { tile: '●', slot: 'ahí' }]];

  // ── Piezas de dibujo: bolitas por clase de átomo, moléculas en racimo, cajas de partículas, rieles y partículas que se agitan.
  const COL = { H: 'fa', O: 'ff', C: 'fz', N: 'fv', He: 'fg', Cl: 'fo' };
  const bola = (K, x, y, e, r) => K.c(x, y, r, COL[e] || 'fc') + (r >= 6 ? K.t(x, y + 4, e, 's') : '');
  const mol = (K, x, y, f, r = 7) => {
    const g = f.map(([e, k]) => [e, Math.max(0, R(k))]).filter(q => q[1] > 0), exp = h => h.flatMap(([e, k]) => Array.from({ length: k }, () => e));
    const ats = exp(g);
    if (!ats.length) return '';
    if (ats.length === 1) return bola(K, x, y, ats[0], r);
    if (ats.length === 2) return bola(K, x - r, y, ats[0], r) + bola(K, x + r, y, ats[1], r);
    const c = g.find(q => q[1] === 1), resto = c ? exp(g.filter(q => q !== c)) : ats, n = resto.length;
    const rad = c ? Math.max(r * 1.7, r / Math.sin(Math.PI / Math.max(3, n))) : r / Math.sin(Math.PI / n), dobla = c && c[0] === 'O' && n === 2;
    let s = '';
    resto.forEach((e, i) => { const a = n === 2 ? (dobla ? [0.2, 0.8][i] * Math.PI : i * Math.PI) : -Math.PI / 2 + i * 2 * Math.PI / n; s += bola(K, x + rad * Math.cos(a), y + rad * Math.sin(a), e, r); });
    return s + (c ? bola(K, x, y, c[0], r) : '');
  };
  const celdas = (n, x, y, w, h) => {
    n = Math.max(0, R(n));
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * w / h))), rows = Math.max(1, Math.ceil(n / cols));
    return Array.from({ length: n }, (_, i) => [x + ((i % cols) + 0.5) * w / cols, y + (Math.floor(i / cols) + 0.5) * h / rows]);
  };
  const caja = (K, x, y, w, h, grupos, r = 6) => {
    const ms = grupos.flatMap(([f, k]) => Array.from({ length: Math.max(0, R(k)) }, () => f)).map((f, i) => [f, (i * 0.618) % 1]).sort((a, b) => a[1] - b[1]);
    const cs = celdas(ms.length, x + 5, y + 5, w - 10, h - 10);
    return K.r(x, y, w, h, 'fc', 6) + ms.map((m, i) => mol(K, cs[i][0], cs[i][1], m[0], r)).join('');
  };
  const riel = (k, min, max, paso, x0, w, y) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const rielV = (k, min, max, paso, x, y0, h) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const via = (K, x0, w, y, n) => K.l(x0, y, x0 + w, y, 'lm gr') + Array.from({ length: n + 1 }, (_, i) => K.l(x0 + i * w / n, y - 4, x0 + i * w / n, y + 4, 'lm')).join('');
  const viaV = (K, x, y0, h, n) => K.l(x, y0, x, y0 - h, 'lm gr') + Array.from({ length: n + 1 }, (_, i) => K.l(x - 4, y0 - i * h / n, x + 4, y0 - i * h / n, 'lm')).join('');
  // Partículas que vibran: la estela (su largo) dice la agitación aunque la escena esté quieta.
  const agita = (K, x, y, w, h, n, T, reloj = 0, sem = 0) => {
    const mx = Math.min(12, w / 4), my = Math.min(12, h / 3);
    let s = '';
    for (let i = 0; i < Math.max(0, R(n)); i++) {
      const bx = x + mx + ((i * 37 + sem * 11 + 7) % 100) / 100 * (w - 2 * mx), by = y + my + ((i * 61 + sem * 29 + 13) % 100) / 100 * (h - 2 * my);
      const A = 0.6 + T / 16, w0 = 2 + T / 9, ph = i * 1.7 + sem, L = 1.5 + T / 11;
      const px = bx + A * Math.sin(reloj * w0 + ph), py = by + A * Math.cos(reloj * w0 * 1.3 + ph * 2);
      s += K.l(px - L * Math.cos(ph), py - L * Math.sin(ph), px + L * Math.cos(ph), py + L * Math.sin(ph), 'lm') + K.c(px, py, 3, 'fA');
    }
    return s;
  };
  const marca = (K, x, y, ok) => K.t(x, y, ok ? '✓' : '✗', ok ? 'to' : 'tf');

  // ══ icf-cn-particulas-1 · Átomo y molécula ══

  // La etiqueta de la caja: se ven moléculas dibujadas y se arma «n XaYb» con tres controles. El error típico (sumar todos los
  // átomos en una sola molécula gigante) se puede armar: al comprobar se dibuja la caja que describe la etiqueta del estudiante.
  XG.tacto('particulas-escribe-caja', {
    guia: GUIA('Mueve los tres controles hasta que la etiqueta diga justo lo que hay en la caja.'),
    pie: 'Arma la etiqueta con los tres controles.', alto: () => 250,
    ini: () => ({ c: 1, a: 1, b: 1 }),
    asas: p => ['c', 'a', 'b'].map((k, i) => riel(k, 1, p.max, 1, 150, 120, 176 + i * 28)),
    ok: (v, p) => v.c === p.n && v.a === p.f[0][1] && v.b === p.f[1][1],
    sol: p => ({ c: p.n, a: p.f[0][1], b: p.f[1][1] }),
    texto: p => `${p.n} ${fx(p.f)}`,
    dib(v, K, p, f) {
      const e0 = p.f[0][0], e1 = p.f[1][0], c = R(v.c), a = R(v.a), b = R(v.b);
      let s = K.t(88, 13, 'lo que hay en la caja', 's tm') + caja(K, 10, 18, 156, 108, [[p.f, p.n]], 7)
        + K.f(f, K.t(252, 13, 'lo que dice tu etiqueta', 's tm') + caja(K, 174, 18, 156, 108, [[[[e0, a], [e1, b]], c]], 6))
        + K.t(170, 152, `${c} ${e0}${sub(a)}${e1}${sub(b)}`, 'b ta');
      [['moléculas', c], [`${e0} en cada una`, a], [`${e1} en cada una`, b]].forEach(([et, x], i) => {
        const y = 176 + i * 28;
        s += K.t(14, y + 4, et, 's tm', 'start') + via(K, 150, 120, y, p.max - 1) + K.t(284, y + 4, x, 's ta', 'start');
      });
      return s;
    },
    aviso: (v, p) => (v.c !== p.n && v.c * v.a === p.n * p.f[0][1] && v.c * v.b === p.n * p.f[1][1] ? 'Tu etiqueta trae los mismos átomos, pero no las mismas piezas: cuenta cuántos grupos separados hay en la caja.'
      : v.c === p.n ? 'El número grande ya está. Mira una sola molécula: ¿cuántos átomos de cada clase lleva unidos?' : 'El número grande cuenta moléculas enteras, no átomos: cuenta los grupos separados de la caja.'),
    bien: (v, p) => `Hay ${p.n} grupos iguales: ese es el número grande. Cada uno une ${p.f[0][1]} de ${p.f[0][0]} y ${p.f[1][1]} de ${p.f[1][0]}: ${fx(p.f)}.`,
    lee: (v, p) => `$${p.n} \\text{ moléculas} \\times ${atomos(p.f)} \\text{ átomos} = ${p.n * atomos(p.f)} \\text{ átomos}$`,
  });

  // Rompe las moléculas: se predice, con una marca en cada tubo, cuántos átomos de cada clase salen al separar n moléculas.
  // Al lanzar, las moléculas se rompen y los átomos caen de verdad en los tubos.
  const RT = { xs: [50, 140, 230], y0: 228, h: 132 };
  XG.ensayo('particulas-rompe-moleculas', {
    guia: GUIA('Sube la marca de cada tubo hasta donde crees que llegarán sus átomos y toca ▶.'),
    pie: 'Marca en cada tubo cuántos átomos caerán y lanza.', alto: () => 256, ms: 2200, intentos: 2,
    lanza: () => [306, 44],
    ini: p => Object.fromEntries(p.f.map((_, i) => [`k${i}`, 0])),
    asas: p => p.f.map((_, i) => rielV(`k${i}`, 0, p.max, 1, RT.xs[i] + 28, RT.y0, RT.h)),
    logra: (v, p) => p.f.every(([, k], i) => v[`k${i}`] === k * p.n),
    resultado: (v, p) => `Tubos: ${p.f.map(([e, k], i) => `el de ${e} ${v[`k${i}`] === k * p.n ? 'llegó justo' : k * p.n > v[`k${i}`] ? 'se rebosó' : 'no llegó a tu marca'}`).join('; ')}.`,
    sol: p => Object.fromEntries(p.f.map(([, k], i) => [`k${i}`, k * p.n])),
    texto: p => lista(p.f.map(([e, k]) => `${k * p.n} de ${e}`)),
    aviso: () => 'Cada molécula repite sus átomos: cuenta los de una sola y piensa cuántas veces se repiten.',
    bien: (v, p) => `Son ${p.n} moléculas de ${fx(p.f)}: ${lista(p.f.map(([e, k]) => `${p.n} × ${k} = ${p.n * k} de ${e}`))}.`,
    lee: (v, p) => `$${p.f.map(([, k]) => `${p.n} \\times ${k} = ${p.n * k}`).join(',\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const u = RT.h / p.max, cs = celdas(p.n, 10, 12, 262, 64), cae = Math.min(1, t * 1.25);
      let s = t < 0.5 ? `<g opacity="${K.n(1 - t * 2)}">${cs.map(c => mol(K, c[0], c[1], p.f, 7)).join('')}</g>` : '';
      p.f.forEach(([e, k], i) => {
        const x = RT.xs[i], val = R(v[`k${i}`]), yv = RT.y0 - v[`k${i}`] * u, real = k * p.n, hay = t > 0 ? Math.floor(Math.min(real, val) * cae + 0.001) : 0;
        s += K.r(x - 14, RT.y0 - RT.h, 28, RT.h, 'fc', 4);
        for (let q = 0; q <= p.max; q += 3) s += K.l(x - 14, RT.y0 - q * u, x - 9, RT.y0 - q * u, 'lm') + K.t(x - 18, RT.y0 - q * u + 4, q, 's tm', 'end');
        for (let j = 0; j < hay; j++) s += bola(K, x, RT.y0 - (j + 0.5) * u, e, 5);
        (mem.rastros || []).forEach(r => { s += K.l(x - 14, RT.y0 - r.v[`k${i}`] * u, x + 14, RT.y0 - r.v[`k${i}`] * u, 'lm d rastro'); });
        s += K.l(x - 16, yv, x + 16, yv, 'la gr') + K.t(x, RT.y0 - RT.h - 7, `${val} de ${e}`, 's ta');
        if (t >= 1) s += val === real ? marca(K, x, RT.y0 + 20, true) : K.t(x, RT.y0 + 20, real > val ? 'se rebosó' : 'no llegó', 's tf');
      });
      return s;
    },
  });

  // Gasta todos los átomos: con las bolitas de dos bandejas se arman dos clases de molécula, sin que sobre ni falte ninguna.
  const uso = (v, p, e) => p.mols.reduce((s, f, j) => s + v[`m${j}`] * de(f, e), 0);
  const bruto = (ks, max, ok, min = 0) => { const v = {}; const va = i => { if (i === ks.length) return ok(v); for (let x = min; x <= max; x++) { v[ks[i]] = x; if (va(i + 1)) return true; } return false; }; va(0); return { ...v }; };
  XG.tacto('particulas-gasta-todo', {
    guia: GUIA('Mueve los dos controles: las moléculas se arman con los átomos de las bandejas.'),
    pie: 'Elige cuántas moléculas de cada clase se arman.', alto: () => 236,
    ini: () => ({ m0: 0, m1: 0 }),
    asas: p => [0, 1].map(j => riel(`m${j}`, 0, p.max, 1, 118, 174, 180 + j * 34)),
    ok: (v, p) => p.hay.every(([e, k]) => uso(v, p, e) === k),
    sol: p => bruto(['m0', 'm1'], p.max, v => p.hay.every(([e, k]) => uso(v, p, e) === k)),
    texto(p) { const s = this.sol(p); return p.mols.map((f, j) => `${s[`m${j}`]} de ${fx(f)}`).join(' y '); },
    dib(v, K, p, f) {
      let s = '';
      p.hay.forEach(([e, k], i) => {
        const x = 10 + i * 165, q = k - R(uso(v, p, e));
        s += K.r(x, 14, 155, 46, 'fc', 6) + K.t(x + 8, 28, q >= 0 ? `${e} sueltos` : `faltan ${-q} de ${e}`, `s ${q >= 0 ? 'tm' : 'tf'}`, 'start');
        for (let j = 0; j < Math.max(0, q); j++) s += bola(K, x + 14 + j * 14, 44, e, 6);
      });
      p.mols.forEach((m, j) => {
        const y = 88 + j * 36, n = R(v[`m${j}`]);
        for (let q = 0; q < n; q++) s += mol(K, 34 + q * 48, y, m, 7);
        s += K.t(14, 184 + j * 34, `de ${fx(m)}`, 's tm', 'start') + via(K, 118, 174, 180 + j * 34, p.max) + K.t(304, 184 + j * 34, n, 's ta', 'start');
      });
      return s + K.f(f, K.t(170, 152, p.hay.map(([e, k]) => `${e}: gastaste ${R(uso(v, p, e))} de ${k}`).join(' · '), 's'));
    },
    aviso: (v, p) => (p.hay.some(([e, k]) => uso(v, p, e) > k) ? 'Para tantas moléculas harían falta más átomos de los que hay en las bandejas.' : 'Todavía quedan átomos sueltos: cambia una molécula por la otra clase, que gasta distinto.'),
    bien(v, p) { return `${p.mols.map((f, j) => `${v[`m${j}`]} de ${fx(f)} gastan ${lista(p.hay.map(([e]) => `${v[`m${j}`] * de(f, e)} de ${e}`))}`).join('; ')}: no sobra nada.`; },
  });

  // Más moléculas no es más átomos: se arma el contraejemplo con dos cajas (B con más moléculas y, aun así, menos átomos).
  XG.tacto('particulas-mas-no-es-mas', {
    guia: GUIA('Pon moléculas en las dos cajas hasta lograr lo que pide el enunciado.'),
    pie: 'Elige cuántas moléculas hay en cada caja.', alto: () => 240,
    ini: () => ({ a: 1, b: 1 }),
    asas: p => [riel('a', 1, p.amax, 1, 28, 120, 168), riel('b', 1, p.bmax, 1, 192, 128, 168)],
    ok: (v, p) => v.b > v.a && v.b * atomos(p.B) < v.a * atomos(p.A),
    sol(p) { return bruto(['a', 'b'], Math.max(p.amax, p.bmax), v => v.a <= p.amax && v.b <= p.bmax && this.ok(v, p), 1); },
    texto(p) { const s = this.sol(p); return `por ejemplo, ${s.a} de ${fx(p.A)} y ${s.b} de ${fx(p.B)}`; },
    dib(v, K, p, f) {
      const a = R(v.a), b = R(v.b);
      return K.t(88, 13, `A: ${a} de ${fx(p.A)}`, 's ta') + caja(K, 10, 18, 156, 124, [[p.A, a]], 7) + via(K, 28, 120, 168, p.amax - 1)
        + K.t(252, 13, `B: ${b} de ${fx(p.B)}`, 's ta') + caja(K, 174, 18, 156, 124, [[p.B, b]], 7) + via(K, 192, 128, 168, p.bmax - 1)
        + K.f(f, K.t(88, 204, `${a * atomos(p.A)} átomos`, 'b') + K.t(252, 204, `${b * atomos(p.B)} átomos`, 'b') + K.t(170, 228, `${a} y ${b} moléculas`, 's tm'));
    },
    aviso: v => (v.b <= v.a ? 'En B tiene que haber más moléculas que en A: de eso habla la frase que vas a desmentir.' : 'B tiene más moléculas y también más átomos: así la frase parece cierta. Mira cuántos átomos trae cada molécula.'),
    bien: (v, p) => `B tiene más moléculas (${v.b} contra ${v.a}), pero cada una trae ${atomos(p.B)} átomos y las de A traen ${atomos(p.A)}: ${v.b * atomos(p.B)} átomos contra ${v.a * atomos(p.A)}.`,
    lee: (v, p) => `$${v.a} \\times ${atomos(p.A)} = ${v.a * atomos(p.A)} \\qquad ${v.b} \\times ${atomos(p.B)} = ${v.b * atomos(p.B)}$`,
  });

  // Iguala los átomos: la caja A no se toca; se eligen las moléculas de B y un contador cuenta los átomos de cada caja.
  XG.ensayo('particulas-iguala-atomos', {
    guia: GUIA('Elige cuántas moléculas pones en la caja B y toca ▶: el contador cuenta los átomos.'),
    pie: 'Elige las moléculas de la caja B y lanza el contador.', alto: () => 258, ms: 1800, intentos: 2,
    lanza: () => [312, 234],
    ini: () => ({ n: 0 }),
    asas: p => [riel('n', 0, p.max, 1, 186, 130, 144)],
    logra: (v, p) => v.n * atomos(p.B) === p.A[1] * atomos(p.A[0]),
    resultado: (v, p) => `El contador marcó ${p.A[1] * atomos(p.A[0])} átomos en A y ${v.n * atomos(p.B)} en B.`,
    sol: p => ({ n: p.A[1] * atomos(p.A[0]) / atomos(p.B) }),
    texto(p) { return `${this.sol(p).n} moléculas de ${fx(p.B)}`; },
    aviso: () => 'Cuenta primero todos los átomos de A. Después mira cuántos átomos trae cada molécula de B.',
    bien: (v, p) => `A: ${p.A[1]} × ${atomos(p.A[0])} = ${p.A[1] * atomos(p.A[0])} átomos. Cada ${fx(p.B)} trae ${atomos(p.B)}: hacen falta ${v.n}.`,
    lee: (v, p) => `$${p.A[1]} \\times ${atomos(p.A[0])} = ${v.n} \\times ${atomos(p.B)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), ta = p.A[1] * atomos(p.A[0]), tb = n * atomos(p.B), u = 240 / (p.max * atomos(p.B));
      let s = K.t(88, 13, `A: ${p.A[1]} de ${fx(p.A[0])}`, 's tm') + caja(K, 10, 18, 156, 104, [p.A], 6)
        + K.t(252, 13, `B: ${n} de ${fx(p.B)}`, 's ta') + caja(K, 174, 18, 156, 104, [[p.B, n]], 6)
        + K.t(88, 148, 'esta caja no se toca', 's tm') + via(K, 186, 130, 144, p.max);
      [['A', ta, 'fa'], ['B', tb, t >= 1 ? (ta === tb ? 'bien' : 'mal') : 'fg']].forEach(([et, tot, cls], i) => {
        const y = 170 + i * 26;
        s += K.t(14, y + 11, et, 's tm', 'start') + K.r(34, y, tot * u * t, 14, cls, 3) + (t >= 1 ? K.t(40 + tot * u, y + 11, `${tot} átomos`, 's', 'start') : '');
      });
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 238 + j * 13, `antes: ${r.v.n} de ${fx(p.B)} dieron ${r.v.n * atomos(p.B)} átomos`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Columnas con una molécula dibujada y dos controles (cuántos átomos de cada clase): sirve para reparar un dibujo que no
  // coincide con su fórmula (una sola está mal) y, en la lección 2, un frasco de compuesto puro con partículas intrusas.
  const COLX = [60, 170, 280];
  const columnas = (nombre, o) => XG.tacto(nombre, {
    guia: GUIA(o.guia), pie: o.pie, alto: () => 238,
    ini: p => Object.fromEntries(p.mols.flatMap((m, i) => m.d.map((x, j) => [`q${i}${j}`, x]))),
    asas: p => p.mols.flatMap((m, i) => m.f.map((_, j) => riel(`q${i}${j}`, 0, p.max, 1, COLX[i] - 30, 60, 150 + j * 38))),
    ok: (v, p) => p.mols.every((m, i) => m.f.every(([, k], j) => v[`q${i}${j}`] === k)),
    sol: p => Object.fromEntries(p.mols.flatMap((m, i) => m.f.map(([, k], j) => [`q${i}${j}`, k]))),
    texto: p => (o.frasco ? `todas las partículas son ${fx(p.mols[0].f)}` : p.mols.filter(m => m.d.some((x, j) => x !== m.f[j][1])).map(m => `${fx(m.f)}: ${lista(m.f.map(([e, k]) => `${k} de ${e}`))}`).join('; ')),
    dib(v, K, p, f) {
      let s = o.frasco ? K.r(6, 10, 328, 114, 'fc', 10) + K.t(170, 30, `Frasco: ${p.nombre}, ${fx(p.mols[0].f)}`, '') : '';
      p.mols.forEach((m, i) => {
        const cx = COLX[i], cur = m.f.map(([e], j) => [e, R(v[`q${i}${j}`])]), bien = cur.every(([, k], j) => k === m.f[j][1]);
        if (!o.frasco) s += K.r(cx - 50, 10, 100, 114, 'fc', 6) + K.t(cx, 32, fx(m.f), 'b');
        s += mol(K, cx, 80, cur, 9);
        m.f.forEach(([e], j) => { const y = 150 + j * 38; s += K.t(cx - 42, y + 4, e, 's tm', 'end') + via(K, cx - 30, 60, y, p.max) + K.t(cx + 42, y + 4, cur[j][1], 's ta', 'start'); });
        s += K.f(f, K.t(cx, 226, bien ? (o.frasco ? `es ${fx(m.f)}` : 'coincide') : (o.frasco ? `no es ${fx(m.f)}` : 'no coincide'), `s ${bien ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => (p.mols.some((m, i) => m.d.every((x, j) => x === m.f[j][1]) && m.f.some(([, k], j) => v[`q${i}${j}`] !== k)) ? o.toco : o.falta),
    bien: (v, p) => o.bien(p),
  });
  columnas('particulas-dibujo-errado', {
    guia: 'Una de las tres moléculas no coincide con su fórmula: corrígela con sus controles.', pie: 'Corrige la molécula que no coincide con su fórmula.',
    toco: 'Cambiaste una molécula que ya coincidía con su fórmula: solo una estaba mal dibujada.',
    falta: 'Una molécula aún no coincide con su fórmula: revisa de qué símbolo es cada numerito y cuánto vale un símbolo sin numerito.',
    bien: p => { const m = p.mols.find(q => q.d.some((x, j) => x !== q.f[j][1])); return `En ${fx(m.f)} hay ${lista(m.f.map(([e, k]) => `${k} de ${e}`))}: el numerito es del símbolo que tiene antes. Las otras dos ya coincidían.`; },
  });

  // La máquina de moléculas (en movimiento): se pide un número de moléculas y, al soltar, la máquina las arma con los átomos
  // sueltos que hay. Si se piden de más, se queda sin una clase de átomo; si se piden de menos, sobra para otra.
  const MQ = { x0: 50, w: 250, y: 190 };
  const mqMeta = t => Math.min(...t.hay.map(([, k], i) => Math.floor(k / t.f[i][1])));
  XG.suelta('particulas-maquina-moleculas', {
    guia: GUIA('Arrastra el pedido hasta las moléculas que se pueden armar y suelta: la máquina las arma.'),
    pie: 'Arrastra el pedido y suelta.', alto: 226, ms: 1700,
    asa: t => ({ min: 0, max: t.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [MQ.x0 + x / t.max * MQ.w, MQ.y], de: px => (px - MQ.x0) / MQ.w * t.max }),
    meta: t => mqMeta(t),
    falla: (t, x) => (x > mqMeta(t) ? `Para ${x} moléculas de ${fx(t.f)} harían falta ${lista(t.f.map(([e, k]) => `${k * x} de ${e}`))}: una clase no alcanza.` : 'Con lo que sobró todavía se arma otra molécula: mira cuál clase de átomo se acaba primero.'),
    cuenta: t => `${t.hay.map(([e, k], i) => `${e}: $${k} \\div ${t.f[i][1]}$ alcanza para ${Math.floor(k / t.f[i][1])}`).join('; ')}. Manda la menor: ${mqMeta(t)}.`,
    dib(t, x, K, p, f) {
      const m = mqMeta(t), n = f > 0 ? Math.min(Math.floor(Math.min(x, m) * f + 0.001), m) : 0;
      let s = '';
      t.hay.forEach(([e, k], i) => {
        const bx = 10 + i * 165, q = k - n * t.f[i][1];
        s += K.r(bx, 12, 155, 44, 'fc', 6) + K.t(bx + 8, 26, `${e} sueltos`, 's tm', 'start');
        for (let j = 0; j < q; j++) s += bola(K, bx + 12 + j * Math.min(12, 132 / Math.max(1, k - 1)), 42, e, 5);
      });
      for (let j = 0; j < n; j++) s += mol(K, 34 + j * 46, 100, t.f, 7);
      s += K.t(170, 146, f > 0 ? (f < 1 ? 'armando…' : x > m ? `faltan átomos para la número ${m + 1}` : x < m ? 'sobran átomos para otra' : 'no sobra para otra') : `pedido: ${x} de ${fx(t.f)}`, f >= 1 && x !== m ? 's tf' : 's')
        + via(K, MQ.x0, MQ.w, MQ.y, t.max);
      for (let q = 0; q <= t.max; q++) s += K.t(MQ.x0 + q / t.max * MQ.w, MQ.y + 26, q, 's tm');
      return s;
    },
  });

  // ══ icf-cn-particulas-2 · Elemento, compuesto y mezcla ══

  const mira = (v, p) => { const hay = p.tipos.filter((_, i) => R(v[`t${i}`]) > 0); return { part: hay.length, at: new Set(hay.flatMap(f => f.map(q => q[0]))).size, hay }; };
  // La caja rara (contraejemplo): con partículas de tres clases se arma una caja de UNA sola clase de átomo que, sin embargo,
  // es una mezcla (dos sustancias distintas hechas del mismo átomo).
  XG.tacto('particulas-caja-rara', {
    guia: GUIA('Mete partículas en la caja con los tres controles hasta lograr lo que pide el enunciado.'),
    pie: 'Elige cuántas partículas de cada clase van en la caja.', alto: () => 248,
    ini: p => Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, 0])),
    asas: p => p.tipos.map((_, i) => riel(`t${i}`, 0, p.max, 1, 118, 152, 164 + i * 32)),
    ok: (v, p) => { const m = mira(v, p); return (m.part >= 2) === !!p.pide.mezcla && m.at === p.pide.atomos; },
    sol(p) { return bruto(p.tipos.map((_, i) => `t${i}`), p.max, v => this.ok(v, p)); },
    texto(p) { return `por ejemplo, ${mira(this.sol(p), p).hay.map(fx).join(' junto con ')}`; },
    dib(v, K, p, f) {
      const m = mira(v, p);
      let s = caja(K, 60, 12, 220, 108, p.tipos.map((t, i) => [t, v[`t${i}`]]), 6);
      p.tipos.forEach((t, i) => { const y = 164 + i * 32; s += mol(K, 30, y, t, 5) + K.t(58, y + 4, fx(t), 's tm', 'start') + via(K, 118, 152, y, p.max) + K.t(282, y + 4, R(v[`t${i}`]), 's ta', 'start'); });
      return s + K.f(f, K.t(170, 138, `${m.part} ${m.part === 1 ? 'clase' : 'clases'} de partícula · ${m.at} ${m.at === 1 ? 'clase' : 'clases'} de átomo`, 's'));
    },
    aviso: (v, p) => { const m = mira(v, p); return m.at > p.pide.atomos ? 'En la caja hay más de una clase de átomo: mira los símbolos de cada partícula que metiste.' : 'Todas las partículas de la caja son iguales: eso es una sola sustancia, no una mezcla.'; },
    bien: (v, p) => { const m = mira(v, p); return `${m.hay.map(fx).join(' y ')} están hechos del mismo átomo, pero son partículas distintas: dos sustancias juntas sin unirse. Es una mezcla con una sola clase de átomo.`; },
  });

  // El mapa de las cajas: dos cajas dibujadas y un mapa de 3 × 3 (clases de partícula, clases de átomo). Se lleva la ficha de
  // cada caja a su casilla; al comprobar, el mapa se pinta: elemento, compuesto o mezcla.
  const MP = { x0: 120, y0: 226, cw: 56, ch: 30 };
  const mpX = k => MP.x0 + (k - 0.5) * MP.cw, mpY = k => MP.y0 - (k - 0.5) * MP.ch;
  const cuenta = c => [c.length, new Set(c.flatMap(([f]) => f.map(q => q[0]))).size];
  const clase = ([np, na]) => (np > 1 ? 'mezcla' : na > 1 ? 'compuesto' : 'elemento');
  XG.tacto('particulas-mapa-cajas', {
    guia: GUIA('Lleva la ficha de cada caja a la casilla del mapa que le toca.'),
    pie: 'Lleva cada ficha a su casilla del mapa.', alto: () => 284,
    ini: () => ({ ax: 1, ay: 1, bx: 3, by: 3 }),
    asas: () => [['a', -13, 'A'], ['b', 13, 'B']].map(([k, off, et]) => ({ k: [`${k}x`, `${k}y`], min: 1, max: 3, paso: 1, r: 11,
      cara: (x, y) => `<g class="xp-tok"><circle cx="${XPK.n(x)}" cy="${XPK.n(y)}" r="11"/></g>` + XPK.t(x, y + 4, et, 's tc'),
      en: v => [mpX(v[`${k}x`]) + off, mpY(v[`${k}y`])], de: (x, y) => [(x - off - MP.x0) / MP.cw + 0.5, (MP.y0 - y) / MP.ch + 0.5] })),
    ok: (v, p) => ['a', 'b'].every((k, i) => { const c = cuenta(p.cajas[i]); return v[`${k}x`] === c[0] && v[`${k}y`] === c[1]; }),
    sol: p => { const [a, b] = p.cajas.map(cuenta); return { ax: a[0], ay: a[1], bx: b[0], by: b[1] }; },
    texto: p => p.cajas.map((c, i) => `${'AB'[i]}: ${cuenta(c)[0]} de partícula y ${cuenta(c)[1]} de átomo`).join('; '),
    dib(v, K, p, f) {
      let s = K.t(88, 13, 'caja A', 's tm') + caja(K, 10, 18, 156, 92, p.cajas[0], 6) + K.t(252, 13, 'caja B', 's tm') + caja(K, 174, 18, 156, 92, p.cajas[1], 6);
      s += K.f(f, K.r(MP.x0, MP.y0 - MP.ch, MP.cw, MP.ch, 'fo', 0) + K.r(MP.x0, MP.y0 - 3 * MP.ch, MP.cw, 2 * MP.ch, 'fa', 0) + K.r(MP.x0 + MP.cw, MP.y0 - 3 * MP.ch, 2 * MP.cw, 3 * MP.ch, 'fg', 0)
        + [['elemento', 'fo', 40], ['compuesto', 'fa', 132], ['mezcla', 'fg', 240]].map(([et, cls, x]) => K.r(x, 266, 10, 10, cls, 2) + K.t(x + 15, 275, et, 's', 'start')).join(''));
      for (let k = 0; k <= 3; k++) s += K.l(MP.x0 + k * MP.cw, MP.y0, MP.x0 + k * MP.cw, MP.y0 - 3 * MP.ch, 'lm') + K.l(MP.x0, MP.y0 - k * MP.ch, MP.x0 + 3 * MP.cw, MP.y0 - k * MP.ch, 'lm');
      for (let k = 1; k <= 3; k++) s += K.t(mpX(k), MP.y0 + 14, k, 's tm') + K.t(MP.x0 - 8, mpY(k) + 4, k, 's tm', 'end');
      return s + K.t(mpX(2), MP.y0 + 28, 'clases de partícula', 's tm') + K.t(12, mpY(2) - 3, 'clases', 's tm', 'start') + K.t(12, mpY(2) + 11, 'de átomo', 's tm', 'start');
    },
    aviso: () => 'Son dos cuentas distintas: las clases de partícula son las formas (fórmulas) diferentes; las de átomo, los símbolos diferentes. Nada se cuenta dos veces.',
    bien: (v, p) => p.cajas.map((c, i) => `${'AB'[i]}: ${cuenta(c)[0]} de partícula y ${cuenta(c)[1]} de átomo, ${clase(cuenta(c))}`).join('. ') + '.',
  });

  // Dos cajas con los mismos átomos: en A van unidos en un compuesto; en B forman una mezcla de dos elementos.
  const gasto = (v, p, e) => [v.a * de(p.A, e), v.h * de(p.B[0], e) + v.o * de(p.B[1], e)];
  XG.tacto('particulas-dos-cajas', {
    guia: GUIA('Arma las partículas de cada caja con sus controles: las dos gastan los mismos átomos.'),
    pie: 'Elige cuántas partículas de cada clase van en cada caja.', alto: () => 240,
    ini: () => ({ a: 0, h: 0, o: 0 }),
    asas: p => [riel('a', 0, p.max, 1, 50, 102, 156), riel('h', 0, p.max, 1, 214, 96, 156), riel('o', 0, p.max, 1, 214, 96, 192)],
    ok: (v, p) => p.hay.every(([e, k]) => gasto(v, p, e).every(g => g === k)),
    sol(p) { return bruto(['a', 'h', 'o'], p.max, v => this.ok(v, p)); },
    texto(p) { const s = this.sol(p); return `A: ${s.a} de ${fx(p.A)}; B: ${s.h} de ${fx(p.B[0])} y ${s.o} de ${fx(p.B[1])}`; },
    dib(v, K, p, f) {
      const a = R(v.a), h = R(v.h), o = R(v.o);
      let s = K.t(88, 13, 'A: un compuesto', 's tm') + caja(K, 10, 18, 156, 88, [[p.A, a]], 6) + K.t(252, 13, 'B: mezcla de elementos', 's tm') + caja(K, 174, 18, 156, 88, [[p.B[0], h], [p.B[1], o]], 6);
      [0, 1].forEach(i => {
        const x = 10 + i * 164, q = p.hay.map(([e, k]) => [e, k - R(gasto(v, p, e)[i])]), falta = q.some(r => r[1] < 0);
        s += K.t(x + 2, 124, falta ? 'faltan átomos' : 'sueltos:', `s ${falta ? 'tf' : 'tm'}`, 'start');
        let j = 0;
        if (!falta) q.forEach(([e, k]) => { for (let u = 0; u < k; u++) s += K.c(x + 54 + (j++) * 7.5, 120, 3.2, COL[e]); });
        s += K.f(f, K.t(x + 78, 226, p.hay.map(([e, k]) => `${R(gasto(v, p, e)[i])} de ${k} ${e}`).join(' · '), `s ${q.every(r => r[1] === 0) ? 'to' : 'tf'}`));
      });
      return s + K.t(14, 160, fx(p.A), 's tm', 'start') + via(K, 50, 102, 156, p.max) + K.t(160, 160, a, 's ta', 'start')
        + K.t(180, 160, fx(p.B[0]), 's tm', 'start') + via(K, 214, 96, 156, p.max) + K.t(318, 160, h, 's ta', 'start')
        + K.t(180, 196, fx(p.B[1]), 's tm', 'start') + via(K, 214, 96, 192, p.max) + K.t(318, 196, o, 's ta', 'start');
    },
    aviso: (v, p) => `En alguna caja sobran o faltan átomos: cada una debe gastar justo ${lista(p.hay.map(([e, k]) => `${k} de ${e}`))}.`,
    bien: (v, p) => `Los mismos átomos: en A van unidos en ${v.a} moléculas de ${fx(p.A)}, una sola sustancia; en B, ${v.h} de ${fx(p.B[0])} y ${v.o} de ${fx(p.B[1])} sin unirse, una mezcla.`,
  });

  // La cadena para separar: agua salada con arena y limadura de hierro. Se elige una herramienta para cada paso y se lanza:
  // cada paso aparta algo en un frasco. Se logra si en cada frasco queda una sola sustancia.
  const HER = ['nada', 'imán', 'filtro', 'calor'], PASOS = ['s0', 's1', 's2'];
  const separa = v => {
    let hay = ['hierro', 'arena', 'sal'], agua = true;
    return PASOS.map(k => {
      const h = R(v[k]);
      let sale = [];
      if (h === 1) sale = hay.filter(c => c === 'hierro');
      else if (h === 2 && agua) sale = hay.filter(c => c !== 'sal');
      else if (h === 3 && agua) { sale = hay.slice(); agua = false; }
      hay = hay.filter(c => !sale.includes(c));
      return sale;
    });
  };
  XG.ensayo('particulas-cadena-separa', {
    guia: GUIA('Elige la herramienta de cada paso y toca ▶: mira qué queda en cada frasco.'),
    pie: 'Elige la herramienta de cada paso y lanza.', alto: () => 256, ms: 2400,
    lanza: () => [314, 236],
    ini: () => ({ s0: 0, s1: 0, s2: 0 }),
    asas: () => PASOS.map((k, i) => riel(k, 0, 3, 1, 110, 180, 134 + i * 34)),
    logra: v => separa(v).every(f => f.length === 1),
    resultado: v => separa(v).map((f, i) => `Frasco ${i + 1}: ${f.length ? lista(f) : 'vacío'}.`).join(' '),
    sol: () => ({ s0: 1, s1: 2, s2: 3 }),
    texto: () => 'imán, después filtro y al final calor',
    aviso: () => 'En algún frasco quedaron dos cosas juntas o no quedó nada. Piensa qué aparta cada herramienta y qué deja pasar: lo disuelto cruza el filtro.',
    bien: () => 'El imán saca el hierro; el filtro detiene la arena y deja pasar el agua con la sal disuelta; al evaporar el agua queda la sal.',
    dib(v, K, p, t, mem) {
      const fr = separa(v);
      let s = K.r(14, 22, 62, 70, 'fc', 6) + K.r(16, 44, 58, 46, 'ag', 4) + K.t(45, 16, 'la mezcla', 's tm')
        + K.t(45, 58, 'agua + sal', 's') + K.t(45, 72, 'arena', 's') + K.t(45, 86, 'hierro', 's');
      fr.forEach((f, i) => {
        const x = 132 + i * 72, ve = t > 0 && t >= (i + 1) / 3 - 0.02;
        s += K.r(x - 30, 30, 60, 62, ve ? (f.length === 1 ? 'bien' : 'mal') : 'fc', 6) + K.t(x, 22, `frasco ${i + 1}`, 's tm');
        if (ve) (f.length ? f : ['vacío']).forEach((c, j) => { s += K.t(x, 52 + j * 14 + (3 - Math.max(1, f.length)) * 7, c, 's'); });
        else s += K.t(x, 66, '?', 'b tm');
      });
      HER.forEach((h, j) => { s += K.t(110 + j * 60, 112, h, 's tm'); });
      PASOS.forEach((k, i) => { const y = 134 + i * 34; s += K.t(14, y + 4, `paso ${i + 1}`, 's tm', 'start') + via(K, 110, 180, y, 3) + K.t(60, y + 4, HER[R(v[k])] || '', 's ta', 'start'); });
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 232 + j * 14, `antes: ${PASOS.map(k => HER[R(r.v[k])]).join(', ')}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // La balanza y la sal: se predice lo que marca la balanza con la sal ya disuelta y lo que queda al evaporar toda el agua.
  // Mientras no se acierta, la balanza solo dice si marcó más o menos de lo predicho.
  const BS = { x0: 118, w: 140 };
  const bsReal = p => ({ m1: p.agua + p.sal, m2: p.sal });
  const bsDice = (x, real) => (x === real ? `${real} g` : real > x ? 'marca más' : 'marca menos');
  XG.ensayo('particulas-balanza-salmuera', {
    guia: GUIA('Pon en los dos controles lo que crees que marcará la balanza y toca ▶.'),
    pie: 'Predice las dos lecturas de la balanza y lanza.', alto: () => 256, ms: 2800,
    lanza: () => [304, 150],
    ini: p => ({ m1: p.r1[0], m2: p.r2[0] }),
    asas: p => [riel('m1', p.r1[0], p.r1[1], p.paso, BS.x0, BS.w, 184), riel('m2', p.r2[0], p.r2[1], p.paso, BS.x0, BS.w, 222)],
    logra: (v, p) => v.m1 === p.agua + p.sal && v.m2 === p.sal,
    resultado: (v, p) => { const r = bsReal(p), d = (x, y) => (x === y ? 'lo que dijiste' : y > x ? 'más de lo que dijiste' : 'menos de lo que dijiste'); return `Con la sal disuelta marcó ${d(v.m1, r.m1)}; ya seca, ${d(v.m2, r.m2)}.`; },
    sol: p => bsReal(p),
    texto: p => `${p.agua + p.sal} g con la sal disuelta y ${p.sal} g al secarse`,
    aviso: () => 'Al disolverse, la sal no desaparece: sus partículas siguen en el vaso y pesan. Y cuando el agua se va, se queda todo lo que no es agua.',
    bien: (v, p) => `Disuelta: ${p.agua} + ${p.sal} = ${p.agua + p.sal} g, porque la sal sigue ahí aunque no se vea. Al evaporarse el agua quedan los ${p.sal} g de sal.`,
    lee: (v, p) => `$${p.agua} + ${p.sal} = ${p.agua + p.sal} \\text{ g}$`,
    dib(v, K, p, t, mem) {
      const r = bsReal(p), d = Math.min(1, t * 2), e = Math.max(0, t * 2 - 1), nivel = 70 * (1 - e);
      let s = K.r(60, 34, 80, 90, 'fc', 5) + K.r(62, 122 - nivel, 76, nivel, 'ag', 3) + K.r(48, 126, 104, 10, 'fz', 4) + K.t(100, 28, `agua: ${p.agua} g`, 's tm');
      for (let i = 0; i < 12; i++) {
        const gx = 70 + (i * 37 % 60), gy = t > 0 ? (e > 0 ? 118 - (i % 3) * 3 * e - (1 - e) * (i * 23 % 50) : 60 + (i * 23 % 50) * d + (1 - d) * (i % 3) * 4) : 0;
        s += t > 0 ? `<g opacity="${K.n(e > 0 ? 0.25 + 0.75 * e : 1 - d * 0.75)}">${K.r(gx, gy, 4, 4, 'fk', 1)}</g>` : K.r(170 + (i % 4) * 6, 108 - Math.floor(i / 4) * 6, 4, 4, 'fk', 1);
      }
      if (t === 0) s += K.l(162, 122, 198, 122, 'lm gr') + K.t(180, 140, `sal: ${p.sal} g`, 's tm');
      if (e > 0 && e < 1) s += K.p([[92, 150], [100, 138], [108, 150]], 'fF');
      [['con la sal disuelta', 'm1', d >= 1], ['ya seca', 'm2', e >= 1]].forEach(([et, k, ve], i) => {
        const y = 40 + i * 50, ok = R(v[k]) === r[k];
        s += K.t(262, y - 6, et, 's tm') + K.r(214, y, 96, 26, ve && t > 0 ? (ok ? 'bien' : 'mal') : 'fc', 5) + K.t(262, y + 18, ve && t > 0 ? bsDice(R(v[k]), r[k]) : '— g', 's');
      });
      [['disuelta marcará', 'm1', p.r1], ['seca quedará', 'm2', p.r2]].forEach(([et, k, rg], i) => {
        const y = 184 + i * 38, X = x => BS.x0 + (x - rg[0]) / (rg[1] - rg[0]) * BS.w;
        s += K.t(14, y + 4, et, 's tm', 'start') + via(K, BS.x0, BS.w, y, 10) + K.t(BS.x0, y - 12, `${rg[0]}`, 's tm') + K.t(BS.x0 + BS.w, y - 12, `${rg[1]}`, 's tm') + K.t(BS.x0 + BS.w + 18, y + 4, `${R(v[k])} g`, 's ta', 'start');
        (mem.rastros || []).forEach(q => { if (q.v[k] !== r[k]) s += K.l(X(q.v[k]), y - 9, X(q.v[k]), y + 9, 'lm d rastro') + K.t(X(q.v[k]) + (r[k] > q.v[k] ? 9 : -9), y - 8, r[k] > q.v[k] ? '▸' : '◂', 's tm rastro'); });
      });
      return s;
    },
  });

  columnas('particulas-repara-frasco', {
    frasco: true, guia: 'El frasco debe tener un compuesto puro: corrige las partículas que no son de esa sustancia.', pie: 'Corrige las partículas que no pertenecen al compuesto.',
    toco: 'Cambiaste una partícula que ya era del compuesto: en un compuesto puro todas son iguales a esa.',
    falta: 'Todavía hay una partícula distinta: en un compuesto puro todas las partículas unen los mismos átomos, en la misma proporción.',
    bien: p => `En un compuesto puro todas las partículas son iguales: cada una une ${lista(p.mols[0].f.map(([e, k]) => `${k} de ${e}`))}. Con otra proporción ya es otra sustancia.`,
  });

  // Lleva la muestra al separador (en movimiento): se arrastra el plato hasta una herramienta y, al soltarlo, se ve si separa.
  const LS = { x: i => 50 + i * 76, y: 150, n: ['', 'colador', 'imán', 'mechero'] };
  const LSF = ['', 'Por el colador pasan las dos cosas o no pasa ninguna: sus pedazos no se distinguen por el tamaño.', 'El imán no atrae ninguna de las dos cosas: aquí no hay hierro que sacar.', 'Calentar sirve cuando hay agua que evaporar y algo disuelto que se queda: aquí no aparta nada.'];
  XG.suelta('particulas-lleva-separador', {
    guia: GUIA('Arrastra el plato con la mezcla hasta la herramienta que la separa y suéltalo.'),
    pie: 'Arrastra el plato hasta una herramienta y suelta.', alto: 216, ms: 1500,
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LS.x(x), LS.y], de: px => (px - 50) / 76 }),
    meta: t => t.r,
    falla: (t, x) => LSF[x] || LSF[1],
    cuenta: t => `${t.a} y ${t.b}: ${LS.n[t.r]}. ${t.por}`,
    dib(t, x, K, p, f) {
      const ok = x === t.r, px = LS.x(x), pila = (cx, cy, cls, n) => Array.from({ length: n }, (_, i) => K.c(cx - 10 + (i * 7) % 22, cy - (i % 3) * 5, 2.6, cls)).join('');
      let s = K.r(40, 12, 260, 62, 'fc', 8) + K.l(20, 172, 320, 172, 'lm gr');
      if (f > 0 && ok) s += K.f(f, K.t(110, 32, t.a, 's') + pila(110, 60, 'fG', 8) + K.t(230, 32, t.b, 's') + pila(230, 60, 'fA', 8));
      else s += K.t(170, 32, f >= 1 ? 'siguen revueltos' : `${t.a} + ${t.b}`, f >= 1 ? 's tf' : 's') + pila(160, 60, 'fG', 6) + pila(172, 62, 'fA', 6);
      s += K.arc(LS.x(1), 112, 15, 180, 360, 'lm d') + K.l(LS.x(1) - 15, 112, LS.x(1) + 26, 112, 'lm gr')
        + K.arc(LS.x(2), 116, 11, 0, 180, 'lf gr') + K.l(LS.x(2) - 11, 116, LS.x(2) - 11, 128, 'lf gr') + K.l(LS.x(2) + 11, 116, LS.x(2) + 11, 128, 'lf gr')
        + K.r(LS.x(3) - 9, 118, 18, 12, 'fz', 3) + K.p([[LS.x(3) - 6, 118], [LS.x(3), 102], [LS.x(3) + 6, 118]], 'fF');
      for (let i = 1; i <= 3; i++) s += K.t(LS.x(i), 192, LS.n[i], `s ${f > 0 && i === x ? 'ta' : 'tm'}`);
      return s + K.t(LS.x(0), 192, 'la mezcla', 's tm') + K.r(px - 18, LS.y - 4, 36, 8, 'fz', 4) + (f > 0 && ok ? '' : pila(px - 2, LS.y - 6, 'fG', 4) + pila(px + 6, LS.y - 5, 'fA', 4));
    },
  });

  // ══ icf-cn-particulas-3 · Calor y temperatura en las partículas ══

  // Lee la agitación (escena viva): tres vasos sin etiqueta; sus partículas se agitan según su temperatura. Se pone cada termómetro.
  const VX = [60, 170, 280];
  XG.tacto('particulas-lee-agitacion', {
    guia: GUIA('Mira cómo se agitan las partículas de cada vaso y sube su termómetro hasta su temperatura.'),
    pie: 'Sube cada termómetro hasta la temperatura de su vaso.', alto: () => 250, vive: true,
    ini: p => Object.fromEntries(p.t.map((_, i) => [`k${i}`, 0])),
    asas: p => p.t.map((_, i) => rielV(`k${i}`, 0, p.max, 5, VX[i], 236, 110)),
    ok: (v, p) => p.t.every((x, i) => v[`k${i}`] === x),
    sol: p => Object.fromEntries(p.t.map((x, i) => [`k${i}`, x])),
    texto: p => p.t.map((x, i) => `${'ABC'[i]}: ${x} °C`).join(', '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.t.forEach((T, i) => {
        const x = VX[i], val = R(v[`k${i}`]), yv = 236 - v[`k${i}`] / p.max * 110;
        s += K.t(x, 12, `vaso ${'ABC'[i]}`, 's tm') + K.r(x - 38, 16, 76, 84, 'fc', 6) + K.r(x - 36, 30, 72, 68, 'ag', 4) + agita(K, x - 36, 30, 72, 68, 9, T, mem.reloj || 0, i * 3)
          + viaV(K, x, 236, 110, 4) + K.t(x + 20, yv + 4, `${val} °C`, 's ta', 'start') + K.f(f, K.t(x, 116, `${T} °C`, `s ${val === T ? 'to' : 'tf'}`));
        for (let q = 0; q <= 4; q++) s += K.t(x - 10, 240 - q * 27.5, q * p.max / 4, 's tm', 'end');
      });
      return s;
    },
    aviso: () => 'Más agitación quiere decir más temperatura: el vaso cuyas partículas se mueven más lleva la temperatura más alta.',
    bien: (v, p) => { const o = p.t.map((x, i) => [x, 'ABC'[i]]).sort((a, b) => b[0] - a[0]); return `El vaso ${o[0][1]} es el que más se agita: ${o[0][0]} °C. Le sigue ${o[1][1]}, con ${o[1][0]} °C, y el más quieto es ${o[2][1]}, con ${o[2][0]} °C.`; },
  });

  // Predice el contacto: dos cuerpos iguales se tocan. Se predice hacia dónde va el calor y qué le pasa a la temperatura de cada uno.
  const PC = { dice: ['baja', 'sigue igual', 'sube'], fl: ['hacia la izquierda', 'no pasa', 'hacia la derecha'] };
  const pcSol = p => { const d = Math.sign(p.a.t - p.b.t); return { d, a: -d, b: d }; };
  const pcN = (v, p) => { const s = pcSol(p); return ['d', 'a', 'b'].filter(k => R(v[k]) === s[k]).length; };
  XG.ensayo('particulas-predice-contacto', {
    guia: GUIA('Pon la flecha del calor y di si cada cuerpo sube, baja o sigue igual. Después toca ▶.'),
    pie: 'Predice el paso de calor y lanza.', alto: () => 236, ms: 2400, intentos: 2, vive: true,
    lanza: () => [304, 198],
    ini: () => ({ d: 0, a: 0, b: 0 }),
    asas: () => [riel('d', -1, 1, 1, 140, 60, 142), rielV('a', -1, 1, 1, 34, 88, 44), rielV('b', -1, 1, 1, 306, 88, 44)],
    logra: (v, p) => { const s = pcSol(p); return v.d === s.d && v.a === s.a && v.b === s.b; },
    resultado: (v, p) => { const m = (p.a.t + p.b.t) / 2, c = p.a.t > p.b.t ? [p.a, p.b] : [p.b, p.a]; return pcN(v, p) === 3 ? `El calor pasó de ${c[0].et} a ${c[1].et}: las dos quedaron a ${m} °C.` : `Acertaste ${pcN(v, p)} de 3 predicciones: revisa de cuál sale el calor.`; },
    sol: p => pcSol(p),
    texto: p => { const s = pcSol(p); return `el calor va ${PC.fl[s.d + 1]}; ${p.a.et} ${PC.dice[s.a + 1]} y ${p.b.et} ${PC.dice[s.b + 1]}`; },
    aviso: () => 'El calor sale siempre del cuerpo con más temperatura. El que entrega calor baja; el que lo recibe sube.',
    bien: (v, p) => { const m = (p.a.t + p.b.t) / 2, c = p.a.t > p.b.t ? [p.a, p.b] : [p.b, p.a]; return `El calor sale de ${c[0].et} (${c[0].t} °C) hacia ${c[1].et} (${c[1].t} °C): una baja y la otra sube, hasta quedar las dos en ${m} °C.`; },
    dib(v, K, p, t, mem) {
      const m = (p.a.t + p.b.t) / 2, d = R(v.d), s0 = pcSol(p), n = pcN(v, p), tt = n === 3 ? t : 0, Ta = p.a.t + (m - p.a.t) * tt, Tb = p.b.t + (m - p.b.t) * tt;
      let s = K.r(62, 30, 108, 74, 'fc', 4) + K.r(170, 30, 108, 74, 'fc', 4) + agita(K, 62, 52, 108, 36, 7, Ta, mem.reloj || 0, 1) + agita(K, 170, 52, 108, 36, 7, Tb, mem.reloj || 0, 5)
        + K.t(116, 48, `${R(Ta)} °C`, '') + K.t(224, 48, `${R(Tb)} °C`, '') + K.t(116, 118, p.a.et, 's tm') + K.t(224, 118, p.b.et, 's tm')
        + (d ? K.ar(170 - 24 * d, 18, 170 + 24 * d, 18, 'lf gr') : K.t(170, 22, 'no pasa calor', 's tm'))
        + via(K, 140, 60, 142, 2) + K.t(170, 168, 'la flecha del calor', 's tm');
      [[34, 'a'], [306, 'b']].forEach(([x, k]) => {
        s += viaV(K, x, 88, 44, 2) + K.t(x, 30, 'sube', 's tm') + K.t(x, 112, 'baja', 's tm');
        if (t >= 1 && n === 3) s += marca(K, x, 134, true);
      });
      if (t >= 1) s += n === 3 ? marca(K, 218, 146, true) : K.t(170, 188, `acertaste ${n} de 3 predicciones`, 's tf');
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 212 + j * 14, `antes: calor ${PC.fl[R(r.v.d) + 1]}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Calienta la olla: se mezcla agua de la llave con una cantidad igual de agua caliente. Se elige la temperatura de la olla
  // para que la mezcla quede justo en la que se quiere; cada intento muestra en qué quedó.
  const mezcla = (p, o) => (p.fria + o) / 2;
  XG.ensayo('particulas-calienta-olla', {
    guia: GUIA('Elige la temperatura de la olla y toca ▶: las dos aguas se juntan.'),
    pie: 'Elige la temperatura de la olla y lanza la mezcla.', alto: () => 232, ms: 2200,
    lanza: () => [282, 196],
    ini: p => ({ o: p.min }),
    asas: p => [rielV('o', p.min, p.max, p.paso, 200, 150, 120)],
    logra: (v, p) => mezcla(p, v.o) === p.meta,
    resultado: (v, p) => `Con la olla a ${v.o} °C la mezcla quedó a ${mezcla(p, v.o)} °C${mezcla(p, v.o) === p.meta ? '.' : mezcla(p, v.o) > p.meta ? ': muy caliente.' : ': todavía fría.'}`,
    sol: p => ({ o: 2 * p.meta - p.fria }),
    texto: p => `la olla a ${2 * p.meta - p.fria} °C`,
    aviso: () => 'Con cantidades iguales la mezcla queda en la mitad: la olla debe estar tan por encima de lo que quieres como el agua de la llave está por debajo.',
    bien: (v, p) => `De ${p.fria} a ${p.meta} hay ${p.meta - p.fria} grados: la olla debe estar otros ${p.meta - p.fria} por encima, a ${v.o} °C. (${p.fria} + ${v.o}) ÷ 2 = ${p.meta}.`,
    lee: (v, p) => `$(${p.fria} + ${v.o}) \\div 2 = ${mezcla(p, v.o)}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), mix = mezcla(p, o), yv = 150 - (v.o - p.min) / (p.max - p.min) * 120;
      let s = K.r(20, 56, 56, 66 * (1 - t * 0.9) + 4, 'fa', 5) + K.t(48, 46, `${p.fria} °C`, 's') + K.t(48, 140, 'de la llave', 's tm')
        + K.r(104, 62, 70, 60 * (1 - t * 0.9) + 4, 'ff', 5) + K.t(139, 52, `${o} °C`, 's ta') + K.t(139, 140, 'la olla', 's tm') + K.r(96, 124, 86, 5, 'fz', 2)
        + viaV(K, 200, 150, 120, 6) + K.t(212, 154, p.min, 's tm', 'start') + K.t(212, 34, p.max, 's tm', 'start')
        + K.r(240, 70, 84, 56, 'fc', 6) + K.r(242, 124 - 50 * t, 80, 50 * t, 'fg', 4) + K.t(282, 142, `quieres ${p.meta} °C`, 's tm');
      if (t > 0.6) s += K.t(282, 60, `${mix} °C`, `b ${t >= 1 ? (mix === p.meta ? 'to' : 'tf') : ''}`);
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 178 + j * 14, `olla a ${r.v.o} °C: mezcla a ${mezcla(p, r.v.o)} °C`, 's tm rastro', 'start'); });
      return s + K.l(192, yv, 208, yv, 'la gr');
    },
  });

  // Misma temperatura, distinta energía: el tanque B debe quedar a la misma temperatura que A y guardar varias veces su energía.
  // Se arrastra el nivel del agua de B y su temperatura; al comprobar salen las barras de energía guardada.
  XG.tacto('particulas-misma-temperatura', {
    guia: GUIA('Arrastra el nivel del agua del tanque B y su temperatura hasta lograr lo pedido.'),
    pie: 'Mueve el nivel del agua de B y su temperatura.', alto: () => 246, vive: true,
    ini: p => ({ n: 1, T: p.tmin }),
    asas: p => [rielV('n', 1, p.nmax, 1, 255, 118, (p.nmax - 1) * 12), riel('T', p.tmin, p.tmax, 5, 196, 120, 162)],
    ok: (v, p) => v.T === p.ta && v.n === p.veces * p.na,
    sol: p => ({ n: p.veces * p.na, T: p.ta }),
    texto: p => `${p.veces * p.na} vasos a ${p.ta} °C`,
    dib(v, K, p, f, mem) {
      const n = R(v.n), T = R(v.T), tanque = (x, k, kk, t, sem) => K.r(x, 30, 130, 102, 'fc', 5) + K.r(x + 2, 130 - kk * 12, 126, kk * 12, 'ag', 3) + agita(K, x + 2, 130 - kk * 12, 126, kk * 12, k * 3, t, mem.reloj || 0, sem);
      let s = K.t(85, 22, `A: ${p.na} vasos a ${p.ta} °C`, 's') + tanque(20, p.na, p.na, p.ta, 2) + K.t(255, 22, `B: ${n} vasos a ${T} °C`, 's ta') + tanque(190, n, v.n, v.T, 7)
        + via(K, 196, 120, 162, (p.tmax - p.tmin) / 10) + K.t(255, 186, 'temperatura de B', 's tm');
      s += K.f(f, K.t(14, 204, 'energía guardada', 's tm', 'start') + K.t(24, 220, 'A', 's tm', 'start') + K.r(40, 210, p.na * 10, 11, 'fa', 2) + K.t(24, 238, 'B', 's tm', 'start')
        + (T === p.ta ? K.r(40, 228, n * 10, 11, n === p.veces * p.na ? 'bien' : 'mal', 2) : K.t(40, 238, 'otra temperatura: otra agitación', 's tf', 'start')));
      return s;
    },
    aviso: (v, p) => (v.T !== p.ta ? 'Cambiaste la temperatura: así cambia la agitación de cada partícula, y se pedía la misma que en A.' : 'A igual temperatura, la energía guardada depende de cuántas partículas hay: compara la cantidad de agua de los dos tanques.'),
    bien: (v, p) => `Misma temperatura (${p.ta} °C): igual agitación. Con ${v.n} vasos hay ${p.veces} veces las partículas de A y, por eso, ${p.veces} veces la energía guardada.`,
  });

  // Las curvas del encuentro: una gráfica de temperatura contra tiempo. Se arrastra dónde termina cada curva cuando un cuerpo
  // pequeño y caliente cae en uno enorme y frío.
  const CR = { x0: 50, x1: 280, y0: 206, h: 170 };
  const crY = (p, x) => CR.y0 - x / p.max * CR.h;
  const crCurva = (p, a, b) => Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [CR.x0 + u * (CR.x1 - CR.x0), crY(p, b + (a - b) * Math.exp(-4.5 * u))]; });
  XG.tacto('particulas-curvas-rio', {
    guia: GUIA('Arrastra el final de cada curva hasta la temperatura en que termina después de un buen rato.'),
    pie: 'Arrastra el final de las dos curvas.', alto: () => 236,
    ini: p => ({ j: p.a.t, r: p.b.t }),
    asas: p => [rielV('j', 0, p.max, p.paso, 298, CR.y0, CR.h), rielV('r', 0, p.max, p.paso, 322, CR.y0, CR.h)],
    ok: (v, p) => v.j === p.b.t && v.r === p.b.t,
    sol: p => ({ j: p.b.t, r: p.b.t }),
    texto: p => `las dos terminan cerca de ${p.b.t} °C`,
    dib(v, K, p, f) {
      let s = K.l(CR.x0, 28, CR.x0, CR.y0, 'lm') + K.l(CR.x0, CR.y0, 290, CR.y0, 'lm') + K.t(170, 226, 'tiempo', 's tm') + K.t(CR.x0, 20, '°C', 's tm');
      for (let q = 0; q <= p.max; q += 20) s += K.l(CR.x0 - 4, crY(p, q), CR.x0, crY(p, q), 'lm') + K.t(CR.x0 - 7, crY(p, q) + 4, q, 's tm', 'end');
      s += K.f(f, K.pl(crCurva(p, p.a.t, p.b.t), 'lo d') + K.l(CR.x0, crY(p, p.b.t), CR.x1, crY(p, p.b.t), 'lo d'));
      return s + K.pl(crCurva(p, p.a.t, v.j), 'lf gr') + K.pl(crCurva(p, p.b.t, v.r), 'la gr') + K.l(CR.x1, crY(p, v.j), 298, crY(p, v.j), 'lf d') + K.l(CR.x1, crY(p, v.r), 322, crY(p, v.r), 'la d')
        + K.t(58, crY(p, p.a.t) - 7, p.a.et, 's tf', 'start') + K.t(58, crY(p, p.b.t) + 16, p.b.et, 's ta', 'start');
    },
    aviso: (v, p) => (v.j !== v.r ? 'Mientras haya diferencia de temperatura, el calor sigue pasando: al final las dos curvas tienen que encontrarse.' : `El punto medio solo sale con cantidades iguales, y aquí una es enorme: piensa cuánto cambia ${p.b.et} con el calor que recibe.`),
    bien: (v, p) => `${p.a.et[0].toUpperCase() + p.a.et.slice(1)} entrega calor y baja; ${p.b.et} es tan grande que casi no cambia: las dos curvas terminan cerca de ${p.b.t} °C.`,
  });

  // La cadena de contactos: cuatro cuerpos en fila. En cada unión se pone la flecha del calor, o se deja en el centro si no pasa.
  const CC = { jx: i => 87 + i * 80 };
  XG.tacto('particulas-cadena-calor', {
    guia: GUIA('En cada unión, corre la flecha hacia donde pasa el calor; déjala en el centro si no pasa.'),
    pie: 'Pon la flecha del calor en cada unión.', alto: () => 200,
    ini: p => Object.fromEntries(p.c.slice(1).map((_, i) => [`d${i}`, 0])),
    asas: p => p.c.slice(1).map((_, i) => riel(`d${i}`, -1, 1, 1, CC.jx(i) - 20, 40, 132)),
    ok: (v, p) => p.c.slice(1).every((c, i) => v[`d${i}`] === Math.sign(p.c[i].t - c.t)),
    sol: p => Object.fromEntries(p.c.slice(1).map((c, i) => [`d${i}`, Math.sign(p.c[i].t - c.t)])),
    texto: p => p.c.slice(1).map((c, i) => { const d = Math.sign(p.c[i].t - c.t); return d ? `de ${d > 0 ? p.c[i].et : c.et} a ${d > 0 ? c.et : p.c[i].et}` : `entre ${p.c[i].et} y ${c.et} no pasa`; }).join('; '),
    dib(v, K, p, f) {
      let s = K.t(170, 164, 'en el centro: no pasa calor', 's tm');
      p.c.forEach((c, i) => { const x = 12 + i * 80; s += K.r(x, 46, 70, 56, 'fc', 6) + K.t(x + 35, 70, c.et, 's') + K.t(x + 35, 90, `${c.t} °C`, ''); });
      p.c.slice(1).forEach((c, i) => {
        const x = CC.jx(i), d = R(v[`d${i}`]);
        s += (d ? K.ar(x - 17 * d, 28, x + 17 * d, 28, 'lf gr') : K.t(x, 32, '·', 'b tm')) + via(K, x - 20, 40, 132, 2) + K.f(f, marca(K, x, 188, d === Math.sign(p.c[i].t - c.t)));
      });
      return s;
    },
    aviso: () => 'Mira cada pareja que se toca por separado: el calor sale de la que tiene más temperatura, y si están iguales no pasa.',
    bien: (v, p) => `${p.c.slice(1).map((c, i) => { const d = Math.sign(p.c[i].t - c.t); return d ? `de ${d > 0 ? p.c[i].et : c.et} a ${d > 0 ? c.et : p.c[i].et}` : `entre ${p.c[i].et} y ${c.et} no pasa`; }).join('; ')}. El calor nunca sale del más frío.`,
  });

  // Junta los vasos (en movimiento): dos vasos iguales se vacían en una jarra. Se arrastra el termómetro a la temperatura final
  // y, al soltar, las aguas se juntan.
  const JV = { x: 252, y: x => 204 - x * 1.6 };
  XG.suelta('particulas-junta-vasos', {
    guia: GUIA('Arrastra el termómetro hasta donde quedará la mezcla y suelta: los vasos se juntan.'),
    pie: 'Arrastra el termómetro y suelta.', alto: 230, ms: 1700,
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.v, en: x => [JV.x, JV.y(x)], de: (px, py) => (204 - py) / 1.6 }),
    meta: t => (t.a + t.b) / 2,
    falla: (t, x) => (x === t.a + t.b ? 'Las temperaturas no se suman: juntar dos aguas no las pone más calientes que la más caliente.'
      : x >= Math.max(t.a, t.b) || x <= Math.min(t.a, t.b) ? 'La mezcla no puede quedar más caliente que el vaso caliente ni más fría que el frío: uno baja y el otro sube.'
        : 'Son cantidades iguales: lo que baja el vaso caliente es lo mismo que sube el frío.'),
    cuenta: t => `$(${t.a} + ${t.b}) \\div 2 = ${(t.a + t.b) / 2}$ °C`,
    dib(t, x, K, p, f) {
      const m = (t.a + t.b) / 2;
      let s = K.r(16, 28, 62, 66, 'fc', 5) + K.r(18, 30 + 62 * f, 58, 62 * (1 - f), 'fa', 3) + K.t(47, 20, `${t.a} °C`, 's')
        + K.r(16, 128, 62, 66, 'fc', 5) + K.r(18, 130 + 62 * f, 58, 62 * (1 - f), 'ff', 3) + K.t(47, 120, `${t.b} °C`, 's')
        + K.r(110, 50, 96, 130, 'fc', 6) + K.r(112, 178 - 120 * f, 92, 120 * f, 'fg', 4) + agita(K, 112, 178 - 120 * f, 92, 120 * f, f > 0 ? 10 : 0, m, f * 6, 4)
        + viaV(K, JV.x, 204, 160, 10) + K.t(JV.x, 30, `${x} °C`, 'b ta');
      for (let q = 0; q <= 100; q += 20) s += K.t(JV.x + 14, JV.y(q) + 4, q, 's tm', 'start');
      if (f >= 1) s += K.l(JV.x - 14, JV.y(m), JV.x + 14, JV.y(m), 'lo gr') + K.t(158, 42, `quedó a ${m} °C`, `s ${x === m ? 'to' : 'tf'}`);
      return s + (f > 0 ? K.l(JV.x - 10, JV.y(x), JV.x + 10, JV.y(x), 'la gr') : '');
    },
  });

  return { fx, mol, separa };
})();
;
//#archivo js/games/cn-materia.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-materia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const MATERIA = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const azar = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const ARR = [['drag', 'Arrastra las piezas de la escena hasta dejarla como debe quedar.', { tile: '●', slot: 'ahí' }]];
  const LANZA = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  // Asas sobre un riel horizontal o vertical.
  const hAsa = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const vAsa = (k, x, y0, h, min, max, paso) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const riel = (K, x0, w, y, n) => { let s = K.l(x0, y, x0 + w, y, 'lm gr'); for (let i = 0; i <= n; i++) s += K.l(x0 + i / n * w, y - 4, x0 + i / n * w, y + 4, 'lm'); return s; };
  const llama = (K, x, y, e = 1) => K.p([[x - 6 * e, y], [x, y - 15 * e], [x + 6 * e, y]], 'ff');
  const vaso = (K, x, y, w, h, niv, cls = 'ag') => (niv > 0.5 ? K.r(x + 1, y + h - niv, w - 2, niv, cls, 2) : '') + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], 'la');
  const letra = (x, y, s) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="12"/><text x="${r2(x)}" y="${r2(y + 5)}" style="text-anchor:middle">${s}</text></g>`;
  const velo = (K, o, s) => `<g opacity="${K.n(cl(o, 0, 1))}">${s}</g>`;
  // Tabla de solubilidad [[°C, g]] leída a cualquier temperatura (entre dos datos, en línea recta).
  const tabla = (S, T) => {
    if (T <= S[0][0]) return S[0][1];
    for (let i = 1; i < S.length; i++) if (T <= S[i][0]) return r1(lerp(S[i - 1][1], S[i][1], (T - S[i - 1][0]) / (S[i][0] - S[i - 1][0])));
    return S[S.length - 1][1];
  };

  // ══ icf-cn-materia-1 · Estados y propiedades ══

  // Tres frascos en un cuarto frío: con la perilla de cada uno se dejan sus partículas juntas y quietas, juntas pero resbalando
  // o libres. El estado sale de comparar la temperatura del cuarto con la de fusión y la de ebullición de cada sustancia.
  const FE = { X: [58, 168, 278], top: 86, bot: 190 }, FEN = ['sólido', 'líquido', 'gas'], ABC = ['a', 'b', 'c'];
  const feEst = (q, T) => (T < q[1] ? 0 : T < q[2] ? 1 : 2);
  const fePart = (i, j, e, rel) => {
    const a = azar(i * 31 + j), b = azar(i * 17 + j * 7 + 3);
    const S = [(j % 3 - 1) * 10, FE.bot - 8 - Math.floor(j / 3) * 10], L = j < 5 ? [-20 + j * 10, FE.bot - 8] : [-15 + (j - 5) * 10, FE.bot - 17];
    const G = [-20 + a * 40, FE.top + 12 + b * (FE.bot - FE.top - 26)];
    const P = e <= 1 ? [lerp(S[0], L[0], e), lerp(S[1], L[1], e)] : [lerp(L[0], G[0], e - 1), lerp(L[1], G[1], e - 1)];
    const amp = e <= 1 ? lerp(0.7, 2, e) : lerp(2, 6, e - 1);
    return [cl(P[0] + Math.sin(rel * (3 + a * 2) + j) * amp, -22, 20), cl(P[1] + Math.cos(rel * (2.6 + b * 2) + j * 2) * amp * (e > 1 ? 1 : 0.35), FE.top + 6, FE.bot - 5)];
  };
  XG.tacto('materia-frascos-estado', {
    guia: [['drag', 'Sube o baja la perilla de cada frasco: las partículas se sueltan o se juntan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la perilla de cada frasco.', alto: () => 214, vive: true,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => vAsa(k, FE.X[i] + 40, 172, 64, 0, 2, 1)),
    ok: (v, p) => p.sus.every((q, i) => v[ABC[i]] === feEst(q, p.T)),
    sol: p => Object.fromEntries(p.sus.map((q, i) => [ABC[i], feEst(q, p.T)])),
    texto: p => p.sus.map(q => `${q[0]}: ${FEN[feEst(q, p.T)]}`).join(', '),
    dib(v, K, p, f, mem) {
      const rel = mem.reloj || 0;
      let s = K.r(96, 6, 148, 24, 'fz', 6) + K.t(170, 23, `cuarto frío: ${K.sig(p.T)} °C`, 's tc');
      p.sus.forEach((q, i) => {
        const X = FE.X[i], e = cl(v[ABC[i]], 0, 2), bien = Math.round(e) === feEst(q, p.T);
        s += K.t(X, 48, q[0], 's') + K.t(X, 62, `derrite ${K.sig(q[1])} °C`, 's tm') + K.t(X, 75, `hierve ${K.sig(q[2])} °C`, 's tm');
        s += K.r(X - 28, FE.top, 54, FE.bot - FE.top, f > 0 ? (bien ? 'bien' : 'mal') : 'fc', 8) + K.r(X - 12, FE.top - 6, 22, 7, 'fz', 2);
        for (let j = 0; j < 9; j++) { const [x, y] = fePart(i, j, e, rel); s += K.c(X - 1 + x, y, 4, 'fA sn'); }
        s += K.l(X + 40, 172, X + 40, 108, 'lm') + [0, 1, 2].map(n => K.l(X + 36, 172 - n * 32, X + 44, 172 - n * 32, 'lm')).join('');
        s += K.f(f, K.t(X, 206, FEN[feEst(q, p.T)], bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.sus.findIndex((q, j) => v[ABC[j]] !== feEst(q, p.T)), q = p.sus[Math.max(0, i)];
      return `Revisa el frasco de ${q[0]}: ubica los ${K0(p.T)} °C frente a la temperatura a la que se derrite (${K0(q[1])}) y a la que hierve (${K0(q[2])}).`;
    },
    bien: (v, p) => `A ${K0(p.T)} °C: por debajo de la temperatura a la que se derrite, sólido; entre las dos, líquido; por encima de la que hierve, gas.`,
  });
  function K0(x) { return String(x).replace('-', '−'); }

  // La vela sobre la balanza: se derrite (cambio físico: la cera sigue en el plato) y se quema (cambio químico: se va como gas).
  const velaM = (p, min) => p.m0 - p.quema * min;
  XG.ensayo('materia-vela-balanza', {
    guia: LANZA('Arrastra los minutos que arderá la vela y toca ▶: la balanza muestra lo que queda.'),
    pie: 'Escoge los minutos y enciende la vela.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 208],
    ini: () => ({ t: 0 }),
    asas: p => [hAsa('t', 40, 216, 208, 0, p.max, 1)],
    logra: (v, p) => Math.abs(velaM(p, v.t) - p.meta) < 1e-6,
    resultado: (v, p) => `Tras ${r1(v.t)} min la balanza marca ${r1(velaM(p, v.t))} g: los ${r1(p.derrite * v.t)} g derretidos siguen en el plato.`,
    sol: p => ({ t: (p.m0 - p.meta) / p.quema }), texto: p => `${(p.m0 - p.meta) / p.quema} minutos`,
    aviso: () => 'La cera derretida sigue siendo cera y sigue en el plato. La balanza solo baja por lo que se quema, que se va al aire como gas.',
    bien: (v, p) => `Solo se van los ${r1(p.m0 - p.meta)} g que se queman: ${r1(p.m0 - p.meta)} ÷ ${p.quema} = ${r1((p.m0 - p.meta) / p.quema)} min. Derretirse es un cambio físico: esa cera sigue ahí.`,
    lee: (v, p) => `$${p.m0} - ${p.quema} \\times ${r1(v.t)} = ${r1(velaM(p, v.t))}$ g`,
    dib(v, K, p, t, mem) {
      const min = v.t * t, m = velaM(p, min), alto = Math.max(8, 84 * (1 - (p.quema + p.derrite) * min / p.m0)), charco = Math.min(46, p.derrite * min * 1.7), rel = mem.reloj || 0;
      let s = K.r(60, 150, 160, 30, 'fz', 6) + K.r(104, 157, 72, 17, 'fc', 3) + K.t(140, 170, `${r1(m).toFixed(1)} g`, 's') + K.r(50, 142, 180, 8, 'fc', 3);
      if (charco > 0.5) s += `<ellipse class="xf fg" cx="140" cy="141" rx="${K.n(14 + charco)}" ry="4"/>`;
      s += K.r(128, 140 - alto, 24, alto, 'fg', 3) + K.l(140, 140 - alto, 140, 134 - alto, 'lm');
      if (t < 1) s += llama(K, 140 + Math.sin(rel * 7) * 1.2, 134 - alto, 0.9);
      if (t > 0) for (let j = 0; j < 4; j++) { const u = (t * 3 + j / 4) % 1; s += velo(K, t < 1 ? 0.55 * (1 - u) : 0.25, K.c(140 + Math.sin(j * 2.1 + u * 5) * 9, 112 - alto - u * 34, 3 + u * 3, 'fM')); }
      s += K.r(236, 40, 98, 86, 'fc', 6) + K.t(285, 58, 'se quema', 's tm') + K.t(285, 73, `${p.quema} g cada minuto`, 's') + K.t(285, 96, 'se derrite', 's tm') + K.t(285, 111, `${p.derrite} g cada minuto`, 's');
      s += riel(K, 40, 216, 208, p.max);
      for (let n = 0; n <= p.max; n += 2) s += K.t(40 + n / p.max * 216, 196, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.t / p.max * 216, 208, 4, 'fM rastro'); });
      return s + K.t(40, 231, `minutos encendida: ${r1(v.t)}`, 's ta', 'start');
    },
  });

  // La curva de calentamiento: cuatro puntos (cuando empieza y termina de derretirse, cuando rompe a hervir y más tarde).
  const CC = { x0: 46, y0: 196, w: 278, h: 160 };
  const ccX = (p, m) => CC.x0 + m / p.tmax * CC.w, ccY = (p, T) => CC.y0 - (T - p.T0) / 160 * CC.h;
  const CCK = ['a', 'b', 'c', 'd'], CCS = [0, 0, 100, 100];
  XG.tacto('materia-curva-calor', {
    guia: [['drag', 'Sube cada punto hasta la temperatura que marca el termómetro en ese minuto.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los cuatro puntos de la gráfica.', alto: () => 228,
    ini: p => Object.fromEntries(CCK.map(k => [k, p.T0])),
    asas: p => CCK.map((k, i) => ({ k, min: p.T0, max: p.T0 + 160, paso: 10, cara: XG.asa.v, en: v => [ccX(p, p.t[i]), ccY(p, v[k])], de: (x, y) => p.T0 + (CC.y0 - y) / CC.h * 160 })),
    ok: v => CCK.every((k, i) => v[k] === CCS[i]),
    sol: () => Object.fromEntries(CCK.map((k, i) => [k, CCS[i]])),
    texto: p => `0 °C del minuto ${p.t[0]} al ${p.t[1]} y 100 °C del ${p.t[2]} al ${p.t[3]}`,
    dib(v, K, p, f) {
      let s = K.l(CC.x0, CC.y0, CC.x0 + CC.w, CC.y0, 'lm') + K.l(CC.x0, CC.y0, CC.x0, CC.y0 - CC.h, 'lm') + K.t(CC.x0 - 4, 30, '°C', 's tm', 'end');
      [0, 50, 100].forEach(T => { s += K.l(CC.x0, ccY(p, T), CC.x0 + CC.w, ccY(p, T), 'ls') + K.t(CC.x0 - 6, ccY(p, T) + 4, T, 's tm', 'end'); });
      s += K.t(CC.x0 - 6, CC.y0 + 4, K0(p.T0), 's tm', 'end');
      p.t.forEach(m => { s += K.l(ccX(p, m), CC.y0, ccX(p, m), CC.y0 + 5, 'lm') + K.t(ccX(p, m), CC.y0 + 17, m, 's tm'); });
      s += K.t(CC.x0, CC.y0 + 17, 0, 's tm') + K.t(CC.x0 + CC.w / 2 - 30, CC.y0 + 30, 'minutos', 's tm');
      const pts = [[CC.x0, ccY(p, p.T0)], ...CCK.map((k, i) => [ccX(p, p.t[i]), ccY(p, v[k])])];
      s += K.pl(pts, 'la gr');
      const bien = [[CC.x0, ccY(p, p.T0)], ...CCS.map((T, i) => [ccX(p, p.t[i]), ccY(p, T)])];
      s += K.f(f, K.pl(bien, 'lo d') + ['hielo', 'hielo + agua', 'agua', 'agua + vapor'].map((n, i) => K.t((bien[i][0] + bien[i + 1][0]) / 2, 24, n, 's to')).join('')
        + p.t.slice(0, 3).map(m => K.l(ccX(p, m), 30, ccX(p, m), CC.y0, 'ls d')).join(''));
      return s;
    },
    aviso: (v, p) => (v.a !== v.b ? `Del minuto ${p.t[0]} al ${p.t[1]} el hielo se está derritiendo: mientras dura un cambio de estado, la energía no sube la temperatura.`
      : v.c !== v.d ? `Del minuto ${p.t[2]} al ${p.t[3]} el agua ya está hirviendo: mientras hierve, la energía la vuelve vapor y la temperatura no cambia.`
        : v.a !== 0 ? 'El tramo plano del hielo va a una temperatura fija: aquella a la que se derrite. Recuerda cuál es.' : 'El segundo tramo plano va a la temperatura a la que hierve el agua junto al mar. Recuerda cuál es.'),
    bien: () => 'Mientras cambia de estado la temperatura se queda quieta: en 0 °C al derretirse y en 100 °C al hervir, a nivel del mar.',
  });

  // La probeta con tres capas: cada objeto baja hasta encontrar un líquido más denso que él. Solo se dan masa y volumen.
  const FC = { ys: [40, 72, 112, 152, 184], lane: [224, 260, 296] };
  const fcY = k => { const a = cl(k, 0, 4), i = Math.min(3, Math.floor(a)); return lerp(FC.ys[i], FC.ys[i + 1], a - i); };
  const fcK = y => { const ys = FC.ys; if (y <= ys[0]) return 0; for (let i = 0; i < 4; i++) if (y <= ys[i + 1]) return i + (y - ys[i]) / (ys[i + 1] - ys[i]); return 4; };
  const fcNivel = (p, o) => 1 + p.liq.filter(l => l[1] < o[2] / o[3]).length;
  const FCD = ['fuera', 'flota arriba de todo', 'queda entre la primera y la segunda capa', 'queda entre la segunda y la tercera capa', 'se va al fondo'];
  XG.tacto('materia-flota-capas', {
    guia: [['drag', 'Baja cada objeto por la probeta hasta la altura donde se queda quieto.', { tile: 'A', slot: 'ahí' }]],
    pie: 'Arrastra cada objeto dentro de la probeta.', alto: () => 206,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.obj.map((o, i) => ({ k: ABC[i], min: 0, max: 4, paso: 1, inv: true, en: v => [FC.lane[i], fcY(v[ABC[i]])], de: (x, y) => fcK(y), cara: (x, y) => letra(x, y, o[0]) })),
    ok: (v, p) => p.obj.every((o, i) => v[ABC[i]] === fcNivel(p, o)),
    sol: p => Object.fromEntries(p.obj.map((o, i) => [ABC[i], fcNivel(p, o)])),
    texto: p => p.obj.map(o => `${o[0]} ${FCD[fcNivel(p, o)]}`).join('; '),
    dib(v, K, p, f) {
      const cls = ['fg', 'ag', 'ff'];
      let s = K.r(202, 56, 118, 138, 'fc', 5) + K.t(196, 62, 'g/cm³', 's tm', 'end');
      p.liq.forEach((l, i) => { s += K.r(203, FC.ys[i + 1], 116, 40, cls[i], 0) + K.t(196, FC.ys[i + 1] + 24, `${l[0]} ${l[1]}`, 's tm', 'end'); });
      p.obj.forEach((o, i) => {
        const y = 78 + i * 44, n = fcNivel(p, o);
        s += K.t(10, y, `${o[0]} · ${o[1]}`, 's', 'start') + K.t(10, y + 14, `${o[2]} g · ${o[3]} cm³`, 's tm', 'start');
        s += K.f(f, K.t(10, y + 28, `${r2(o[2] / o[3])} g/cm³`, 's to', 'start') + K.arc(FC.lane[i], fcY(n), 16, 0, 360, Math.round(v[ABC[i]]) === n ? 'lo' : 'lf'));
        if (f > 0) s += letra(FC.lane[i], fcY(v[ABC[i]]), o[0]);
      });
      return s;
    },
    aviso(v, p) {
      const o = p.obj.find((q, i) => v[ABC[i]] !== fcNivel(p, q)) || p.obj[0];
      return `Revisa el objeto ${o[0]}: no importa qué tan grande o pesado sea. Reparte sus gramos entre sus cm³ y compara ese número con el de cada líquido.`;
    },
    bien: (v, p) => p.obj.map(o => `${o[0]}: ${o[2]} ÷ ${o[3]} = ${r2(o[2] / o[3])} g/cm³, ${FCD[fcNivel(p, o)]}`).join('. ') + '.',
  });

  // La olla en la montaña: la altura cambia la temperatura a la que hierve; la llama solo cambia qué tan pronto hierve.
  const OA = { x0: 40, w: 210, y0: 190, h: 110 };
  const oaXY = (p, h) => [OA.x0 + h / p.max * OA.w, OA.y0 - h / p.max * OA.h], oaTeb = (p, h) => 100 - h / p.cada;
  XG.ensayo('materia-olla-altura', {
    guia: LANZA('Lleva la olla por la ladera, escoge la llama y toca ▶: el termómetro muestra a cuánto hierve.'),
    pie: 'Lleva la olla a una altura, escoge la llama y enciende.', alto: () => 244, ms: 2800,
    lanza: () => [308, 44],
    ini: () => ({ h: 0, ll: 1 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.cada, teclaH: true, en: v => oaXY(p, v.h), de: x => (x - OA.x0) / OA.w * p.max }, hAsa('ll', 226, 60, 226, 1, 3, 1)],
    logra: (v, p) => Math.abs(oaTeb(p, v.h) - p.meta) < 1e-6,
    resultado: (v, p) => `A ${Math.round(v.h)} m el agua hirvió a ${r1(oaTeb(p, v.h))} °C y de ahí no pasó, con la llama en ${Math.round(v.ll)}.`,
    sol: p => ({ h: (100 - p.meta) * p.cada, ll: 1 }), texto: p => `a ${(100 - p.meta) * p.cada} m de altura, con cualquier llama`,
    aviso: () => 'Más llama no sube la temperatura a la que hierve el agua: solo la hace hervir antes. Lo que la cambia es la altura: cuenta cuántos grados debe bajar.',
    bien: (v, p) => `De 100 a ${p.meta} °C hay ${100 - p.meta} grados; a ${p.cada} m por grado son ${(100 - p.meta) * p.cada} m. La llama solo decide qué tan pronto hierve.`,
    lee: (v, p) => `$100 - ${Math.round(v.h)} \\div ${p.cada} = ${r1(oaTeb(p, v.h))}$ °C`,
    dib(v, K, p, t, mem) {
      const [x, y] = oaXY(p, v.h), Teb = oaTeb(p, v.h), llega = 1 / (0.8 + v.ll * 0.6), T = t > 0 ? Math.min(Teb, 15 + (Teb - 15) * t / llega) : 15;
      let s = K.p([[10, 200], [OA.x0, OA.y0], [OA.x0 + OA.w, OA.y0 - OA.h], [272, 94], [332, 200]], 'fz');
      for (let h = 0; h <= p.max; h += p.cada * 2) { const [a, b] = oaXY(p, h); s += K.l(a, b, a + 5, b + 7, 'lm') + K.t(a + 8, b + 18, `${h} m`, 's tm', 'start'); }
      mem.rastros.forEach(q => { const [a, b] = oaXY(p, q.v.h); s += K.c(a, b, 4, 'fM rastro'); });
      s += llama(K, x, y - 6, 0.45 + v.ll * 0.2) + K.r(x - 13, y - 32, 26, 15, 'fc', 3) + K.l(x - 16, y - 32, x + 16, y - 32, 'la') + K.t(x, y - 40, `${Math.round(v.h)} m`, 's ta');
      if (t > 0 && T >= Teb - 0.01) for (let j = 0; j < 3; j++) { const u = (t * (2 + v.ll) + j / 3) % 1; s += velo(K, 0.6 * (1 - u), K.c(x - 6 + j * 6, y - 50 - u * 22, 3 + u * 3, 'fM')); }
      s += K.r(14, 10, 108, 46, 'fc', 6) + K.t(68, 27, 'termómetro del agua', 's tm') + K.t(68, 46, `${r1(T)} °C`, t >= 1 ? (Math.abs(Teb - p.meta) < 1e-6 ? 'b to' : 'b tf') : 'b');
      return s + K.t(218, 230, 'llama', 's tm', 'end') + riel(K, 226, 60, 226, 2) + K.t(296, 230, Math.round(v.ll), 's ta', 'start');
    },
  });

  // La botella en el congelador: la masa no cambia, pero el hielo ocupa más (0.92 g por cm³).
  const BC = { y0: 206, h: 160 }, bcY = c => BC.y0 - (c - 250) / 250 * BC.h;
  XG.ensayo('materia-botella-congela', {
    guia: LANZA('Arrastra el nivel del agua de la botella y toca ▶: se congela y se ve cuánto ocupa el hielo.'),
    pie: 'Pon el nivel del agua y congela la botella.', alto: () => 232, ms: 2600,
    lanza: () => [300, 196],
    ini: p => ({ a: p.min }),
    asas: p => [{ k: 'a', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [150, bcY(v.a)], de: (x, y) => 250 + (BC.y0 - y) / BC.h * 250 }],
    logra: (v, p) => Math.abs(v.a / p.d - p.cap) < 0.5,
    resultado(v, p) {
      const h = v.a / p.d;
      return `${r1(v.a)} g de agua dieron ${r1(h)} cm³ de hielo: ${h > p.cap + 0.5 ? 'no cupo y la botella se rajó' : h < p.cap - 0.5 ? `sobraron ${r1(p.cap - h)} cm³` : 'llenó la botella justo'}.`;
    },
    sol: p => ({ a: Math.round(p.cap * p.d) }), texto: p => `${Math.round(p.cap * p.d)} cm³ de agua`,
    aviso: p => 'Al congelarse, el agua conserva sus gramos pero ocupa más espacio. Calcula cuántos gramos de hielo caben en la botella llena: esa es el agua que puedes poner.',
    bien: (v, p) => `La masa no cambia al congelarse: ${p.cap} cm³ de hielo son ${p.cap} × ${p.d} = ${Math.round(p.cap * p.d)} g, que como agua ocupan ${Math.round(p.cap * p.d)} cm³.`,
    lee: (v, p) => `$${r1(v.a)} \\div ${p.d} = ${r1(v.a / p.d)}$ cm³ de hielo`,
    dib(v, K, p, t, mem) {
      const vol = v.a * (1 + (1 / p.d - 1) * t), raja = vol > p.cap + 0.5, top = bcY(Math.min(vol, p.cap));
      let s = K.r(84, 24, 24, 24, 'fc', 3) + K.r(82, 18, 28, 8, 'fz', 2) + K.r(60, 46, 72, 170, t >= 1 ? (raja ? 'mal' : Math.abs(vol - p.cap) < 0.5 ? 'bien' : 'fc') : 'fc', 8);
      s += K.r(61, top, 70, 215 - top, t > 0.4 ? 'cu' : 'ag', 4);
      for (let c = 300; c <= 500; c += 50) s += K.l(60, bcY(c), 69, bcY(c), 'lm') + K.t(54, bcY(c) + 4, c, 's tm', 'end');
      s += K.t(54, 30, 'cm³', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(62, bcY(q.v.a), 130, bcY(q.v.a), 'lm d rastro'); });
      if (raja && t > 0) s += K.pl([[70, 60], [84, 78], [76, 96], [92, 118]], 'lf') + K.pl([[124, 54], [112, 74], [120, 92]], 'lf');
      s += K.r(192, 30, 136, 112, 'fz', 8) + K.t(260, 52, 'CONGELADOR', 's tc') + K.t(260, 78, '−18 °C', 'b tc') + K.t(260, 104, 'agua: 1 g cada cm³', 's tc') + K.t(260, 122, `hielo: ${p.d} g cada cm³`, 's tc');
      return s + K.t(240, 170, t > 0 ? `hielo: ${r1(vol)} cm³` : `agua: ${r1(v.a)} g`, 's', 'middle');
    },
  });

  // En movimiento: la sal sube la densidad del agua hasta igualar la del alimento, que entonces queda a media agua.
  const hsDw = (t, x) => (t.V + x) / t.V;
  XG.suelta('materia-huevo-sal', {
    guia: [['drag', 'Arrastra el salero hasta los gramos de sal y suéltalo: se disuelve y el alimento sube o se queda.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2200, pie: 'Arrastra el salero y suéltalo.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 0, cara: XG.asa.h, en: x => [50 + x / 60 * 240, 208], de: px => (px - 50) / 240 * 60 }),
    meta: t => Math.round(t.V * (t.d - 1)),
    dib(t, x, K, p, f) {
      const dw = hsDw(t, x), igual = Math.abs(dw - t.d) < 1e-9, y = lerp(150, igual ? 108 : dw > t.d ? 66 : 150, f);
      let s = K.r(96, 50, 148, 118, 'fc', 6) + K.r(97, 58, 146, 109, 'ag', 5) + velo(K, Math.min(0.45, x / 130) * f, K.r(97, 58, 146, 109, 'fM', 5));
      s += `<ellipse class="xf fg" cx="170" cy="${K.n(y)}" rx="24" ry="15"/>` + K.t(170, y + 4, t.obj, 's');
      s += K.t(14, 28, `${t.obj}: ${t.d} g/cm³`, 's', 'start') + K.t(326, 28, `agua: ${t.V} cm³`, 's tm', 'end');
      s += riel(K, 50, 240, 208, 12);
      for (let n = 0; n <= 60; n += 10) s += K.t(50 + n * 4, 194, n, 's tm');
      if (f >= 1) s += K.r(252, 86, 84, 40, igual ? 'bien' : 'mal', 6) + K.t(294, 102, 'agua salada', 's') + K.t(294, 118, `${r2(dw)} g/cm³`, 's');
      return s + K.t(170, 233, `sal: ${x} g`, 's ta');
    },
    falla: (t, x) => (hsDw(t, x) < t.d ? `Con ${x} g el agua queda en ${r2(hsDw(t, x))} g/cm³, menos densa que ${t.art} ${t.obj}: sigue en el fondo.`
      : `Con ${x} g el agua queda en ${r2(hsDw(t, x))} g/cm³, más densa que ${t.art} ${t.obj}: sube y flota.`),
    cuenta: t => `$\\dfrac{${t.V} + ${Math.round(t.V * (t.d - 1))}}{${t.V}} = ${t.d}$ g/cm³`,
  });

  // ══ icf-cn-materia-2 · Mezclas y separación ══

  // La lupa de partículas: una sustancia pura, una mezcla homogénea y una heterogénea se distinguen por lo que hay adentro.
  const LM = { X: [58, 170, 282] }, LMN = ['', 'una sola sustancia', 'mezcla homogénea', 'mezcla heterogénea'];
  const lmVista = (K, X, k, i, rel) => {
    if (k < 1) return K.t(X, 147, '?', 'b tm');
    let s = '';
    for (let j = 0; j < 12; j++) {
      const a = azar(j * 5 + 1), b = azar(j * 9 + 4), oro = k === 2 ? j % 3 === 0 : k === 3 && j >= 7, ang = j * 2.4 + a, rad = 8 + ((j * 7) % 5) * 4.4;
      let x = Math.cos(ang) * rad, y = Math.sin(ang) * rad;
      if (k === 3) { x = oro ? (j - 9) * 9 : -22 + (j % 4) * 14 + a * 4; y = oro ? 17 + (j % 2) * 7 : -18 + Math.floor(j / 4) * 12 + b * 3; }
      const m = oro && k === 3 ? 0.3 : 1.6;
      s += K.c(X + x + Math.sin(rel * (2 + a * 2) + j + i) * m, 140 + y + Math.cos(rel * (2.3 + b) + j * 2) * m, oro ? 4.6 : 4, oro ? 'fG sn' : 'fA sn');
    }
    return s;
  };
  XG.tacto('materia-lupa-mezcla', {
    guia: [['drag', 'Desliza el botón de cada lupa para cambiar la vista de partículas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Desliza cada lupa hasta su vista.', alto: () => 238, vive: true,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LM.X[i] - 30 + v[k] * 20, 200], de: x => (x - LM.X[i] + 30) / 20 })),
    ok: (v, p) => p.fr.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.fr.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.fr.map(q => `${q[0]}: ${LMN[q[1]]}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.fr.forEach((q, i) => {
        const X = LM.X[i], k = cl(Math.round(v[ABC[i]]), 0, 3), bien = k === q[1];
        s += vaso(K, X - 17, 10, 34, 40, 30) + (q[1] === 3 ? K.r(X - 16, 43, 32, 7, 'fG', 2) : '') + K.t(X, 68, q[0], 's');
        s += K.c(X, 140, 36, 'fc') + lmVista(K, X, k, i, mem.reloj || 0) + K.arc(X, 140, 36, 0, 360, f > 0 ? (bien ? 'lo' : 'lf') : 'la') + K.l(X + 26, 166, X + 40, 180, 'la gr');
        s += riel(K, X - 30, 60, 200, 3) + K.f(f, K.t(X, 230, LMN[q[1]], bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const q = p.fr.find((r, i) => v[ABC[i]] !== r[1]) || p.fr[0];
      return q[1] === 1 ? `En el frasco de ${q[0]} hay una sola sustancia: en su lupa no puede haber partículas de otra clase.`
        : q[1] === 2 ? `Que el frasco de ${q[0]} se vea parejo no lo hace puro: la otra sustancia sigue ahí, repartida por igual entre el agua.`
          : `En el frasco de ${q[0]} los granos no se reparten: quedan juntos, aparte del agua. Por eso a simple vista se distinguen dos partes.`;
    },
    bien: () => 'Pura: un solo tipo de partícula. Homogénea: dos tipos repartidos por igual. Heterogénea: dos tipos, cada uno en su zona.',
  });

  // El embudo de decantación recién agitado: se decide cuántos cm³ dejar salir para que arriba quede solo el menos denso.
  const elV = l => l[2] / l[1];
  XG.tacto('materia-embudo-llave', {
    guia: [['drag', 'Sube la marca hasta los cm³ que vas a dejar salir por la llave.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca de lo que dejarás salir.', alto: () => 230,
    ini: () => ({ s: 0 }),
    asas: p => [vAsa('s', 296, 212, 160, 0, p.max, p.paso)],
    ok: (v, p) => Math.abs(v.s - elV(p.abajo)) < 1e-6,
    sol: p => ({ s: Math.round(elV(p.abajo)) }), texto: p => `dejar salir ${Math.round(elV(p.abajo))} cm³`,
    dib(v, K, p, f) {
      const Va = elV(p.abajo), Vo = elV(p.arriba), tot = Va + Vo, e = 110 / tot, posa = Math.min(1, f * 2), sale = v.s * Math.max(0, f * 2 - 1);
      const agua = Math.max(0, Va - sale), aceite = Vo - Math.max(0, sale - Va), cae = Math.min(sale, Va), cae2 = Math.max(0, sale - Va), e2 = 66 / tot;
      let s = K.r(60, 14, 70, 114, 'fc', 10) + K.r(91, 128, 8, 20, 'fc', 1) + K.r(82, 134, 26, 5, 'fz', 2);
      s += K.r(61, 126 - agua * e, 68, agua * e, 'ag', 3) + K.r(61, 126 - (agua + aceite) * e, 68, aceite * e, 'fg', 3);
      s += velo(K, 1 - posa, K.r(61, 16, 68, 110, 'fM', 8)) + (f === 0 ? K.t(95, 74, 'turbio', 's') : '');
      s += vaso(K, 54, 152, 82, 70, 0) + K.r(55, 221 - cae * e2, 80, cae * e2, 'ag', 2) + K.r(55, 221 - (cae + cae2) * e2, 80, cae2 * e2, 'fg', 2);
      [p.arriba, p.abajo].forEach((l, i) => { s += K.t(196, 50 + i * 62, l[0], 's') + K.t(196, 65 + i * 62, `${l[2]} g`, 's tm') + K.t(196, 80 + i * 62, `${l[1]} g/cm³`, 's tm'); });
      s += K.l(296, 212, 296, 52, 'lm') + K.t(276, 36, 'dejar salir', 's tm') + K.t(296, 228, 'cm³', 's tm');
      for (let c = 0; c <= p.max; c += 50) s += K.l(292, 212 - c / p.max * 160, 300, 212 - c / p.max * 160, 'lm') + (c % 100 ? '' : K.t(286, 216 - c / p.max * 160, c, 's tm', 'end'));
      if (f >= 1) s += K.t(200, 186, 'queda en el embudo', 's tm') + K.t(200, 202, `${r1(agua)} de ${p.abajo[0]}`, agua > 0.5 ? 's tf' : 's to') + K.t(200, 216, `${r1(aceite)} de ${p.arriba[0]}`, aceite < Vo - 0.5 ? 's tf' : 's to');
      return s;
    },
    aviso: (v, p) => (v.s < elV(p.abajo) ? `Todavía quedaría ${p.abajo[0]} debajo: sale primero el líquido más denso, y su volumen es su masa entre su densidad.`
      : `Se te iría ${p.arriba[0]} al vaso: solo debe salir el líquido de abajo, el más denso. Su volumen es su masa entre su densidad.`),
    bien: (v, p) => `El más denso (${p.abajo[0]}) queda abajo y sale primero: ${p.abajo[2]} ÷ ${p.abajo[1]} = ${r1(elV(p.abajo))} cm³. Arriba quedan los ${r1(elV(p.arriba))} cm³ de ${p.arriba[0]}.`,
  });

  // Destilar: hierve primero lo que hierve a menor temperatura, y su vapor solo se recoge si el tubo se enfría.
  const dvH = (p, T) => p.liq.filter(l => T >= l[1]);
  const dvTubo = u => (u < 0.2 ? [96, 88 - u * 90] : u < 0.4 ? [96 + (u - 0.2) * 170, 70] : u < 0.9 ? [130 + (u - 0.4) * 240, 70 + (u - 0.4) * 120] : [250, 130 + (u - 0.9) * 200]);
  XG.ensayo('materia-destila-vapor', {
    guia: LANZA('Escoge la temperatura del matraz, abre o cierra el agua fría y toca ▶: se ve qué llega al frasco.'),
    pie: 'Escoge la temperatura y el agua fría, y enciende.', alto: () => 244, ms: 2800,
    lanza: () => [306, 196],
    ini: () => ({ T: 40, f: 0 }),
    asas: () => [vAsa('T', 24, 214, 140, 40, 110, 5), hAsa('f', 176, 40, 50, 0, 1, 1)],
    logra(v, p) { const h = dvH(p, v.T); return Math.round(v.f) === 1 && h.length === 1 && h[0] === p.liq[p.quiere]; },
    resultado(v, p) {
      const h = dvH(p, v.T).map(l => l[0]);
      return !h.length ? `A ${r1(v.T)} °C nada hierve: no sale vapor.` : Math.round(v.f) !== 1 ? `Hirvió ${h.join(' y ')}, pero sin agua fría el vapor se fue al aire.`
        : h.length > 1 ? `Al frasco pasaron ${h.join(' y ')}: salieron revueltos.` : `Al frasco pasó solo ${h[0]}, otra vez líquido.`;
    },
    sol: p => ({ T: Math.ceil((p.liq[0][1] + p.liq[1][1]) / 10) * 5, f: 1 }), texto: p => `entre ${p.liq[0][1]} y ${p.liq[1][1]} °C, con el agua fría abierta`,
    aviso: (v, p) => (Math.round(v.f) !== 1 ? 'Destilar es hervir y además enfriar el vapor para que vuelva a ser líquido: sin agua fría en el tubo, el vapor se pierde.'
      : `Para que salga solo ${p.liq[p.quiere][0]}, el matraz debe estar a una temperatura en la que ya hierva ese líquido y todavía no hiervan los otros.`),
    bien: (v, p) => `Entre ${p.liq[0][1]} y ${p.liq[1][1]} °C solo hierve el ${p.liq[0][0]}; su vapor se enfría en el tubo y cae líquido al frasco. Los demás se quedan en el matraz.`,
    dib(v, K, p, t, mem) {
      const h = dvH(p, v.T), frio = Math.round(v.f) === 1;
      let s = K.l(24, 214, 24, 74, 'lm') + K.t(24, 62, '°C', 's tm');
      for (let T = 40; T <= 110; T += 10) s += K.l(20, 214 - (T - 40) * 2, 28, 214 - (T - 40) * 2, 'lm') + K.t(38, 218 - (T - 40) * 2, T, 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(24, 214 - (q.v.T - 40) * 2, 4, 'fM rastro'); });
      s += K.p([[142, 82], [150, 66], [236, 109], [228, 125]], frio ? 'ag' : 'fc') + K.pl([[96, 122], [96, 70], [130, 70], [250, 130], [250, 152]], 'la gr');
      s += K.c(96, 150, 30, 'fc') + K.sec(96, 150, 29, 180, 360, 'ag') + K.t(96, 146, `${r1(v.T)} °C`, 's') + llama(K, 96, 204, 1) + K.r(84, 204, 24, 6, 'fz', 2);
      s += riel(K, 176, 40, 50, 1) + K.t(196, 32, 'agua fría', 's tm') + K.t(230, 54, frio ? 'abierta' : 'cerrada', 's ta', 'start');
      s += K.t(330, 76, 'hierven a', 's tm', 'end') + p.liq.map((l, i) => K.t(330, 92 + i * 14, `${l[0]}: ${l[1]} °C`, 's', 'end')).join('');
      s += vaso(K, 228, 152, 44, 58, t > 0 && h.length && frio ? 40 * t : 0, h.length > 1 ? 'fM' : 'fg');
      if (t > 0 && h.length) {
        for (let j = 0; j < 4; j++) { const u = (t * 4 + j / 4) % 1; s += K.c(84 + j * 8, 170 - u * 18, 2.5, 'fc'); }
        for (let j = 0; j < 3; j++) { const u = (t * 3 + j / 3) % 1; if (frio || u < 0.45) { const [x, y] = dvTubo(u); s += K.c(x, y, 3.5, u > 0.5 ? 'fg' : 'fM sn'); } }
        if (!frio) for (let j = 0; j < 3; j++) { const u = (t * 3 + j / 3) % 1; s += velo(K, 0.6 * (1 - u), K.c(250 + Math.sin(j + u * 4) * 10, 146 - u * 30, 4 + u * 4, 'fM')); }
      }
      if (t >= 1) s += K.t(250, 230, h.length && frio ? h.map(l => l[0]).join(' + ') : 'vacío', 's');
      return s;
    },
  });

  // El filtro: en el papel quedan los granos; lo disuelto pasa con el agua. Y entre los dos está toda la masa.
  XG.tacto('materia-filtro-pasa', {
    guia: [['drag', 'Sube las dos barras: los gramos que quedan en el papel y los que llegan al vaso.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las dos barras.', alto: () => 230,
    ini: () => ({ r: 0, v: 100 }),
    asas: () => [vAsa('r', 190, 200, 130, 0, 60, 10), vAsa('v', 280, 200, 130, 100, 200, 10)],
    ok: (v, p) => v.r === p.arena && v.v === p.agua + p.azucar,
    sol: p => ({ r: p.arena, v: p.agua + p.azucar }), texto: p => `${p.arena} g en el papel y ${p.agua + p.azucar} g en el vaso`,
    dib(v, K, p, f) {
      const yr = 200 - v.r / 60 * 130, yv = 200 - (v.v - 100) / 100 * 130;
      let s = K.t(80, 24, 'agua + azúcar + arena', 's tm') + K.p([[40, 40], [120, 40], [86, 94], [74, 94]], 'fc') + K.r(76, 94, 8, 24, 'fc', 1);
      s += velo(K, 1 - f, K.p([[48, 46], [112, 46], [84, 90], [76, 90]], 'fM')) + vaso(K, 44, 128, 72, 76, 30 + 24 * f);
      s += K.f(f, [0, 1, 2, 3, 4, 5].map(j => K.c(64 + j * 6.4, 62 + (j % 2) * 9 + (j === 2 || j === 3 ? 12 : 0), 3.4, 'fG sn')).join('') + [0, 1, 2, 3, 4].map(j => K.c(56 + j * 12, 186 - (j % 3) * 9, 1.6, 'fF sn')).join('')
        + K.t(126, 70, 'arena', 's to', 'start') + K.t(122, 168, 'agua y', 's to', 'start') + K.t(122, 182, 'azúcar', 's to', 'start'));
      s += K.l(168, 200, 304, 200, 'lm') + K.r(176, yr, 28, 200 - yr, f >= 1 ? (v.r === p.arena ? 'bien' : 'mal') : 'fg', 2) + K.r(266, yv, 28, 200 - yv, f >= 1 ? (v.v === p.agua + p.azucar ? 'bien' : 'mal') : 'ag', 2);
      return s + K.t(190, 218, 'en el papel', 's tm') + K.t(280, 218, 'en el vaso', 's tm') + K.t(190, yr - 19, `${r1(v.r)} g`, 's') + K.t(280, yv - 19, `${r1(v.v)} g`, 's');
    },
    aviso: (v, p) => (v.r !== p.arena ? 'El papel detiene granos, no lo que está disuelto: piensa qué sustancias pasan por sus huecos junto con el agua.'
      : 'Nada se pierde al filtrar: todo lo que no quedó en el papel llegó al vaso, también lo que va disuelto en el agua.'),
    bien: (v, p) => `En el papel, solo la arena: ${p.arena} g. Al vaso pasan el agua y el azúcar disuelta: ${p.agua} + ${p.azucar} = ${p.agua + p.azucar} g. Entre los dos está toda la mezcla.`,
  });

  // La cadena de separación: tres pasos, cuatro aparatos posibles. La corrida muestra qué sale de cada paso.
  const CSM = ['imán', 'filtro', 'olla abierta', 'destilador'], CSL = ['I', 'F', 'O', 'D'], CSX = [62, 150, 238];
  const csCorre = v => {
    let lote = ['hierro', 'arena', 'sal', 'agua'];
    const puros = [], pasos = [];
    ABC.forEach(k => {
      const m = cl(Math.round(v[k]), 0, 3);
      if (m < 2) {
        const sale = lote.filter(q => q === 'hierro' || (m === 1 && q === 'arena' && lote.includes('agua')) || (m === 1 && q === 'hierro'));
        const fuera = m === 0 ? lote.filter(q => q === 'hierro') : (lote.includes('agua') ? sale : []);
        if (fuera.length === 1) puros.push(fuera[0]);
        lote = lote.filter(q => !fuera.includes(q));
        return pasos.push({ m, a: fuera.length ? fuera.join(' + ') : 'no sale nada', b: '' });
      }
      if (!lote.includes('agua')) return pasos.push({ m, a: 'no sale nada', b: '' });
      const resto = lote.filter(q => q !== 'agua');
      if (m === 3) puros.push('agua');
      if (resto.length === 1) puros.push(resto[0]);
      lote = [];
      pasos.push({ m, a: (m === 3 ? 'agua recogida' : 'el agua se va') + (resto.length ? ', queda' : ''), b: resto.join(', ') });
    });
    return { puros, pasos, lote };
  };
  const csAparato = (K, m, x, y) => (m === 0 ? K.arc(x, y, 14, 0, 180, 'lf gr') + K.l(x - 14, y, x - 14, y + 16, 'lf gr') + K.l(x + 14, y, x + 14, y + 16, 'lf gr') + K.r(x - 18, y + 16, 8, 6, 'fz', 1) + K.r(x + 10, y + 16, 8, 6, 'fz', 1)
    : m === 1 ? K.p([[x - 20, y - 14], [x + 20, y - 14], [x + 3, y + 8], [x - 3, y + 8]], 'fc') + K.l(x, y + 8, x, y + 16, 'la') + vaso(K, x - 12, y + 12, 24, 14, 6)
      : m === 2 ? K.r(x - 16, y - 6, 32, 18, 'fz', 3) + llama(K, x, y + 26, 0.8) + K.pl([[x - 6, y - 10], [x - 9, y - 16], [x - 5, y - 22]], 'lm') + K.pl([[x + 6, y - 10], [x + 3, y - 16], [x + 7, y - 22]], 'lm')
        : K.c(x - 10, y + 2, 11, 'fc') + K.pl([[x - 10, y - 9], [x - 10, y - 18], [x + 4, y - 18], [x + 16, y - 2], [x + 16, y + 6]], 'la') + vaso(K, x + 9, y + 4, 14, 12, 5) + llama(K, x - 10, y + 26, 0.7));
  XG.ensayo('materia-cadena-separa', {
    guia: LANZA('Sube o baja el botón de cada paso para cambiar su aparato y toca ▶: la mezcla recorre la cadena.'),
    pie: 'Escoge el aparato de cada paso y pon a andar la cadena.', alto: () => 250, ms: 3200,
    lanza: () => [310, 96],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [CSX[i], 150 + v[k] * 16], de: (x, y) => (y - 150) / 16 })),
    logra: v => csCorre(v).puros.length === 4,
    resultado(v) {
      const c = csCorre(v), falta = ['hierro', 'arena', 'sal', 'agua'].filter(q => !c.puros.includes(q));
      return `Por separado salió: ${c.puros.join(', ') || 'nada'}.${falta.length ? ` Sin recuperar: ${falta.join(', ')}.` : ''}`;
    },
    sol: () => ({ a: 0, b: 1, c: 3 }), texto: () => 'imán, filtro y destilador, en ese orden',
    aviso(v) {
      const m = ABC.map(k => Math.round(v[k]));
      return m.includes(2) ? 'A olla abierta el vapor se va al aire: así el agua no se recupera. Hace falta enfriar ese vapor y recogerlo.'
        : m.indexOf(1) > -1 && (m.indexOf(0) < 0 || m.indexOf(1) < m.indexOf(0)) ? 'El filtro detiene juntos los granos de hierro y de arena: saca antes lo que tiene una propiedad que la arena no tiene.'
          : m.indexOf(3) > -1 && m.indexOf(3) < 2 ? 'Si quitas el agua antes de tiempo, la sal queda revuelta con lo demás. Lo disuelto se deja para el final.'
            : 'Cada paso debe aprovechar una diferencia: lo que un imán atrae, el tamaño de los granos y, de último, lo que está disuelto.';
    },
    bien: () => 'Imán: sale el hierro. Filtro: la arena queda en el papel. Destilador: el agua se evapora, se enfría y se recoge, y la sal queda. Lo disuelto va de último.',
    dib(v, K, p, t, mem) {
      const c = csCorre(v), act = t > 0 && t < 1 ? Math.min(2, Math.floor(t * 3)) : -1;
      let s = K.t(150, 18, 'balde: hierro + arena + sal disuelta + agua', 's tm');
      ABC.forEach((k, i) => {
        const X = CSX[i], m = cl(Math.round(v[k]), 0, 3), ya = t > (i + 0.7) / 3;
        s += K.r(X - 38, 34, 76, 100, act === i ? 'fa' : 'fc', 8) + K.t(X, 50, `paso ${i + 1}`, 's tm') + csAparato(K, m, X, 80) + K.t(X, 126, CSM[m], 's');
        s += K.l(X, 150, X, 198, 'lm') + [0, 1, 2, 3].map(n => K.l(X - 4, 150 + n * 16, X + 4, 150 + n * 16, 'lm')).join('');
        if (i < 2) s += K.ar(X + 40, 84, X + 48, 84, 'lm');
        if (ya) s += K.t(X, 222, c.pasos[i].a, 's') + K.t(X, 238, c.pasos[i].b, 's tm');
      });
      mem.rastros.forEach((q, j) => { s += K.t(310, 150 + j * 14, ABC.map(k => CSL[cl(Math.round(q.v[k]), 0, 3)]).join('·'), 's tm rastro'); });
      if (t >= 1) s += K.r(286, 196, 48, 22, c.puros.length === 4 ? 'bien' : 'mal', 5) + K.t(310, 211, `${c.puros.length} de 4`, 's');
      return s;
    },
  });

  // La torre de tamices: cada malla detiene lo que es más ancho que sus huecos.
  const ttOp = (p, k) => p.op[cl(Math.round(k), 0, p.op.length - 1)];
  const ttPiso = (p, v, g) => (g[1] > ttOp(p, v.a) ? 0 : g[1] > ttOp(p, v.b) ? 1 : 2);
  const ttQueda = (p, v) => [0, 1, 2].map(n => p.gr.filter(g => ttPiso(p, v, g) === n).map(g => g[0]));
  XG.ensayo('materia-tamices-torre', {
    guia: LANZA('Desliza el hueco de cada malla y toca ▶: la torre se sacude y cada grano cae hasta donde puede.'),
    pie: 'Escoge el hueco de las dos mallas y sacude la torre.', alto: () => 236, ms: 2400,
    lanza: () => [300, 200],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [hAsa('a', 204, 100, 84, 0, p.op.length - 1, 1), hAsa('b', 204, 100, 140, 0, p.op.length - 1, 1)],
    logra: (v, p) => ttQueda(p, v).every(q => q.length === 1),
    resultado(v, p) { const q = ttQueda(p, v).map(r => r.join(' y ') || 'nada'); return `Arriba: ${q[0]}. En medio: ${q[1]}. En la bandeja: ${q[2]}.`; },
    sol: p => ({ a: p.op.findIndex(o => o > p.gr[1][1] && o < p.gr[0][1]), b: p.op.findIndex(o => o > p.gr[2][1] && o < p.gr[1][1]) }),
    texto: p => `arriba, huecos entre ${p.gr[1][1]} y ${p.gr[0][1]} mm; abajo, entre ${p.gr[2][1]} y ${p.gr[1][1]} mm`,
    aviso: () => 'Cada malla detiene los granos más anchos que sus huecos y deja pasar los demás. Arriba debe quedarse solo el más grande; en medio, solo el mediano.',
    bien: (v, p) => `Arriba, huecos entre ${p.gr[1][1]} y ${p.gr[0][1]} mm: solo se queda el ${p.gr[0][0]}. Abajo, entre ${p.gr[2][1]} y ${p.gr[1][1]} mm: se queda el ${p.gr[1][0]} y pasa la ${p.gr[2][0]}.`,
    dib(v, K, p, t, mem) {
      const ys = [72, 128, 184], rad = [5, 2.6, 1.5], cls = ['fv', 'fc', 'fG sn'], tiembla = t > 0 && t < 1 ? Math.sin(t * 60) * 2 : 0;
      let s = K.t(170, 18, p.gr.map(g => `${g[0]} ${g[1]} mm`).join(' · '), 's tm') + `<g transform="translate(${K.n(tiembla)} 0)">` + K.l(70, 56, 70, 196, 'lm') + K.l(170, 56, 170, 196, 'lm');
      [v.a, v.b].forEach((k, i) => { const sp = 3 + ttOp(p, k) * 2.2, y = 80 + i * 56; s += K.l(70, y, 170, y, 'la'); for (let x = 72; x < 170; x += sp) s += K.l(x, y - 3, x, y + 3, 'lm'); });
      s += K.r(64, 192, 112, 8, 'fz', 3);
      p.gr.forEach((g, i) => {
        const fin = ys[ttPiso(p, v, g)];
        for (let j = 0; j < 6; j++) s += K.c(82 + j * 15 + i * 4, lerp(72 - i * 5, fin, Math.min(1, t * 1.5)) - rad[i] - (j % 2) * (i ? 3 : 0), rad[i], cls[i]);
      });
      s += '</g>' + K.t(254, 60, `malla de arriba: ${ttOp(p, v.a)} mm`, 's') + riel(K, 204, 100, 84, p.op.length - 1) + K.t(254, 116, `malla de abajo: ${ttOp(p, v.b)} mm`, 's') + riel(K, 204, 100, 140, p.op.length - 1);
      mem.rastros.forEach((q, j) => { s += K.t(204, 176 + j * 14, `${ttOp(p, q.v.a)} y ${ttOp(p, q.v.b)} mm`, 's tm rastro', 'start'); });
      return s + K.t(120, 222, 'bandeja', 's tm');
    },
  });

  // En movimiento: el sol evapora el agua de la bandeja y la sal queda toda.
  const ssMeta = t => Math.round(t.agua != null ? t.M - t.agua : t.M * t.pc / 100);
  XG.suelta('materia-salina-sol', {
    guia: [['drag', 'Arrastra tu apuesta de sal y suéltala: el sol seca la bandeja y se ve cuánta quedó.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2400, pie: 'Arrastra tu apuesta y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 0, cara: XG.asa.h, en: x => [50 + x * 4, 208], de: px => (px - 50) / 4 }),
    meta: t => ssMeta(t),
    dib(t, x, K, p, f) {
      const m = ssMeta(t), agua = 30 * (1 - f), sal = m / 60 * 22 * f;
      let s = K.c(292, 40, 17, 'fG') + [0, 1, 2, 3, 4, 5, 6, 7].map(j => { const a = j * Math.PI / 4; return K.l(292 + Math.cos(a) * 22, 40 + Math.sin(a) * 22, 292 + Math.cos(a) * 28, 40 + Math.sin(a) * 28, 'lg'); }).join('');
      s += K.t(14, 26, `bandeja: ${t.M} g de disolución`, 's', 'start') + K.t(14, 42, t.agua != null ? `hecha con ${t.agua} g de agua` : `${t.pc} % es sal`, 's tm', 'start');
      s += K.r(58, 122, 184, 42, 'fc', 4) + K.r(60, 162 - sal - agua, 180, agua, 'ag', 2) + K.r(60, 162 - sal, 180, sal, 'fz', 2);
      if (f > 0 && f < 1) for (let j = 0; j < 4; j++) { const u = (f * 3 + j / 4) % 1; s += velo(K, 0.7 * (1 - u), K.ar(84 + j * 44, 116 - u * 20, 84 + j * 44, 100 - u * 20, 'lm')); }
      if (f >= 1) s += K.r(100, 76, 140, 26, x === m ? 'bien' : 'mal', 6) + K.t(170, 93, `quedaron ${m} g de sal`, 's');
      s += riel(K, 50, 240, 208, 12);
      for (let n = 0; n <= 60; n += 10) s += K.t(50 + n * 4, 194, n, 's tm');
      return s + K.t(170, 233, `tu apuesta: ${x} g de sal`, 's ta');
    },
    falla: (t, x) => `Apostaste ${x} g y quedaron ${ssMeta(t)} g: ${t.agua != null ? 'la sal es lo que le falta al agua para completar toda la disolución' : 'el porcentaje se saca sobre toda la disolución, y la sal no se evapora'}.`,
    cuenta: t => (t.agua != null ? `$${t.M} - ${t.agua} = ${ssMeta(t)}$ g de sal` : `$${t.M} \\times ${t.pc / 100} = ${ssMeta(t)}$ g de sal`),
  });

  // ══ icf-cn-materia-3 · Solubilidad ══

  // Tres vasos con 100 g de agua a distinta temperatura: insaturado a la mitad, saturado justo y saturado con sobrante.
  const VS = { X: [54, 164, 274] }, VSP = { mitad: 'la mitad del máximo', justa: 'saturado justo', fondo: 'saturado y con fondo' };
  const vsMeta = (p, i) => (p.pide[i] === 'mitad' ? p.S[i][1] / 2 : p.pide[i] === 'justa' ? p.S[i][1] : p.S[i][1] + p.fondo);
  XG.tacto('materia-vaso-saturado', {
    guia: [['drag', 'Sube el botón de cada vaso hasta los gramos de polvo que le vas a echar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los gramos que echas a cada vaso.', alto: () => 236,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => vAsa(k, VS.X[i] + 44, 192, 96, 0, 60, 5)),
    ok: (v, p) => ABC.every((k, i) => v[k] === vsMeta(p, i)),
    sol: p => Object.fromEntries(ABC.map((k, i) => [k, vsMeta(p, i)])),
    texto: p => ABC.map((k, i) => `${vsMeta(p, i)} g a ${p.S[i][0]} °C`).join(', '),
    dib(v, K, p, f) {
      let s = '';
      ABC.forEach((k, i) => {
        const X = VS.X[i], g = v[k], cabe = p.S[i][1], fondo = Math.max(0, g - cabe), bien = g === vsMeta(p, i);
        s += K.t(X, 18, `${p.S[i][0]} °C`, 's') + K.t(X, 33, `caben ${cabe} g`, 's tm') + K.t(X, 56, `echas ${r1(g)} g`, 's ta');
        s += K.p([[X - 3 - g / 6, 88], [X + 3 + g / 6, 88], [X, 86 - g / 4]], 'fA') + vaso(K, X - 28, 96, 56, 96, 72);
        s += velo(K, f * Math.min(g, cabe) / 60 * 0.7, K.r(X - 27, 120, 54, 71, 'fA sn', 2)) + K.f(f, K.r(X - 27, 191 - fondo * 1.2, 54, fondo * 1.2, 'fA', 1));
        s += K.l(X + 44, 192, X + 44, 96, 'lm') + [0, 20, 40, 60].map(n => K.l(X + 40, 192 - n * 1.6, X + 48, 192 - n * 1.6, 'lm')).join('');
        s += K.t(X, 212, VSP[p.pide[i]], 's tm') + K.f(f, K.t(X, 228, `al fondo: ${r1(fondo)} g`, bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, ABC.findIndex((k, j) => v[k] !== vsMeta(p, j)));
      return p.pide[i] === 'mitad' ? `El vaso de ${p.S[i][0]} °C: mira cuánto le cabe a esa temperatura y pon la mitad. Así queda insaturado: todavía admite más.`
        : p.pide[i] === 'justa' ? `El vaso de ${p.S[i][0]} °C: saturado justo es tener disuelto exactamente el máximo de esa temperatura, sin que sobre nada.`
          : `El vaso de ${p.S[i][0]} °C: se disuelve hasta el máximo y lo demás se va al fondo. Echa el máximo y, además, lo que debe sobrar.`;
    },
    bien: (v, p) => ABC.map((k, i) => `A ${p.S[i][0]} °C caben ${p.S[i][1]} g: ${p.pide[i] === 'mitad' ? `la mitad son ${vsMeta(p, i)}` : p.pide[i] === 'justa' ? `saturado justo con ${vsMeta(p, i)}` : `con ${vsMeta(p, i)} sobran ${p.fondo}`}`).join('. ') + '.',
  });

  // Agitar o calentar: agitar solo apura; para que quepa más (sin agregar agua) hay que calentar.
  const acMin = p => { for (let T = 20; T <= 80; T += 10) if (tabla(p.S, T) >= p.echa) return T; return 80; };
  XG.ensayo('materia-agita-calienta', {
    guia: LANZA('Desliza el agitador y la temperatura de la plancha y toca ▶: se ve cuánto polvo queda en el fondo.'),
    pie: 'Escoge cuánto agitar y cuánto calentar, y enciende.', alto: () => 240, ms: 2800, vive: true,
    lanza: () => [312, 152],
    ini: () => ({ rpm: 0, T: 20 }),
    asas: () => [hAsa('rpm', 52, 96, 212, 0, 3, 1), hAsa('T', 190, 108, 212, 20, 80, 10)],
    logra: (v, p) => v.T === acMin(p),
    resultado(v, p) {
      const S = tabla(p.S, v.T);
      return S < p.echa ? `A ${r1(v.T)} °C caben ${S} g: quedan ${r1(p.echa - S)} g en el fondo${v.rpm > 0 ? ', por más que agites' : ''}.`
        : v.T > acMin(p) ? `Se disolvió todo, pero a ${r1(v.T)} °C calentaste más de lo necesario.` : `A ${r1(v.T)} °C caben ${S} g: se disolvieron los ${p.echa} g.`;
    },
    sol: p => ({ rpm: 0, T: acMin(p) }), texto: p => `calentar hasta ${acMin(p)} °C; agitar no cambia cuánto cabe`,
    aviso: p => 'Agitar solo apura: no cambia cuánto cabe. Busca en la tabla la primera temperatura en la que cabe todo el polvo que echaste.',
    bien: (v, p) => `A ${acMin(p)} °C caben ${tabla(p.S, acMin(p))} g, más que los ${p.echa} g: se disuelve todo. Agitar solo hace que pase más rápido.`,
    dib(v, K, p, t, mem) {
      const T = lerp(20, v.T, Math.min(1, t * 1.5)), ini = Math.max(0, p.echa - tabla(p.S, 20)), fin = Math.max(0, p.echa - tabla(p.S, v.T)), sed = lerp(ini, fin, Math.min(1, t * (1 + v.rpm))), ang = (mem.reloj || 0) * v.rpm * 3 + t * v.rpm * 30;
      let s = K.r(40, 172, 140, 20, 'fz', 4) + vaso(K, 60, 60, 100, 112, 84) + K.r(61, 171 - sed * 0.7, 98, sed * 0.7, 'fM', 1);
      s += K.l(110 - Math.cos(ang) * 14, 166, 110 + Math.cos(ang) * 14, 166, 'la gr') + K.t(110, 50, `${r1(T)} °C`, 's ta');
      s += K.t(264, 26, 'caben en 100 g de agua', 's tm') + p.S.map((q, i) => K.t(264, 46 + i * 16, `${q[0]} °C: ${q[1]} g`, 's')).join('');
      if (t >= 1) s += K.r(64, 100, 92, 24, fin > 0 ? 'mal' : v.T === acMin(p) ? 'bien' : 'fc', 5) + K.t(110, 116, fin > 0 ? `fondo: ${r1(fin)} g` : 'todo disuelto', 's');
      s += riel(K, 52, 96, 212, 3) + K.t(100, 236, `agitar: ${Math.round(v.rpm)}`, 's tm') + riel(K, 190, 108, 212, 6) + K.t(244, 236, `calentar hasta ${r1(v.T)} °C`, 's tm');
      mem.rastros.forEach(q => { s += K.c(190 + (q.v.T - 20) / 60 * 108, 212, 4, 'fM rastro'); });
      return s;
    },
  });

  // Sólido y gas al calentar: los dos cambian, pero hacia lados contrarios.
  const grY = (x, max) => 200 - x / max * 150;
  XG.tacto('materia-gas-reves', {
    guia: [['drag', 'Sube o baja la punta de cada barra hasta donde queda al calentar el agua.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las dos barras.', alto: () => 232, vive: true,
    ini: p => ({ s: p.sol[1], g: p.gas[1] }),
    asas: () => [vAsa('s', 126, 200, 150, 0, 60, 5), vAsa('g', 296, 200, 150, 0, 15, 1)],
    ok: (v, p) => v.s === p.sol[1] + p.sol[2] && v.g === p.gas[1] - p.gas[2],
    sol: p => ({ s: p.sol[1] + p.sol[2], g: p.gas[1] - p.gas[2] }), texto: p => `${p.sol[1] + p.sol[2]} g del sólido y ${p.gas[1] - p.gas[2]} mg del gas`,
    dib(v, K, p, f, mem) {
      const rel = mem.reloj || 0, ys = grY(v.s, 60), yg = grY(v.g, 15), s0 = grY(p.sol[1], 60), g0 = grY(p.gas[1], 15);
      let s = K.t(70, 16, p.sol[0], 's') + K.t(70, 30, 'sólido · en 100 g de agua', 's tm') + K.t(240, 16, p.gas[0], 's') + K.t(240, 30, 'gas · en 1 L de agua', 's tm');
      s += vaso(K, 14, 96, 66, 104, 80) + K.t(47, 86, '60 °C', 's tf') + [0, 1, 2, 3].map(j => K.r(22 + j * 13, 190 - (j % 2) * 5, 9, 9, 'fA', 1)).join('');
      s += vaso(K, 184, 96, 66, 104, 80) + K.t(217, 86, '60 °C', 's tf');
      for (let j = 0; j < 5; j++) { const u = (rel * 0.35 + j / 5) % 1; s += velo(K, 1 - u, K.c(194 + j * 11, 194 - u * 74, 2.4, 'fc')); }
      s += K.l(106, 200, 146, 200, 'lm') + K.r(114, ys, 24, 200 - ys, f >= 1 ? (v.s === p.sol[1] + p.sol[2] ? 'bien' : 'mal') : 'fa', 2) + K.l(108, s0, 144, s0, 'lm d') + K.t(104, s0 + 4, '20 °C', 's tm', 'end') + K.t(126, ys - 19, `${r1(v.s)} g`, 's');
      s += K.l(276, 200, 316, 200, 'lm') + K.r(284, yg, 24, 200 - yg, f >= 1 ? (v.g === p.gas[1] - p.gas[2] ? 'bien' : 'mal') : 'fg', 2) + K.l(278, g0, 314, g0, 'lm d') + K.t(274, g0 + 4, '20 °C', 's tm', 'end') + K.t(296, yg - 19, `${r1(v.g)} mg`, 's');
      return s + K.f(f, K.t(70, 224, 'caliente cabe más', 's to') + K.t(240, 224, 'caliente cabe menos', 's to'));
    },
    aviso: (v, p) => (v.g >= p.gas[1] ? 'Con los gases pasa al revés que con casi todos los sólidos: piensa en lo que hace el gas de una gaseosa cuando se entibia.'
      : v.s <= p.sol[1] ? 'En casi todos los sólidos, calentar el agua hace que quepa más, no menos.' : 'Vas hacia el lado correcto en las dos: ahora usa justo los cambios que da el enunciado, sumando en una y restando en la otra.'),
    bien: (v, p) => `Al sólido le cabe más en caliente: ${p.sol[1]} + ${p.sol[2]} = ${p.sol[1] + p.sol[2]} g. Al gas, menos: ${p.gas[1]} − ${p.gas[2]} = ${p.gas[1] - p.gas[2]} mg; el resto se escapa.`,
  });

  // La curva de solubilidad a partir de lo que quedó en el fondo: lo que cupo es lo echado menos lo que sobró.
  const CS = { x0: 52, y0: 186, w: 262, h: 150 };
  const csX = T => CS.x0 + (T - 10) / 80 * CS.w, csY = g => CS.y0 - g / 70 * CS.h;
  XG.tacto('materia-curva-solub', {
    guia: [['drag', 'Sube cada punto hasta los gramos que se disolvieron a esa temperatura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los cuatro puntos de la curva.', alto: () => 226,
    ini: () => Object.fromEntries(CCK.map(k => [k, 0])),
    asas: p => CCK.map((k, i) => ({ k, min: 0, max: 70, paso: 5, cara: XG.asa.v, en: v => [csX(p.T[i]), csY(v[k])], de: (x, y) => (CS.y0 - y) / CS.h * 70 })),
    ok: (v, p) => CCK.every((k, i) => v[k] === p.echa - p.fondo[i]),
    sol: p => Object.fromEntries(CCK.map((k, i) => [k, p.echa - p.fondo[i]])),
    texto: p => p.T.map((T, i) => `${p.echa - p.fondo[i]} g a ${T} °C`).join(', '),
    dib(v, K, p, f) {
      let s = K.l(CS.x0, CS.y0, CS.x0 + CS.w, CS.y0, 'lm') + K.l(CS.x0, CS.y0, CS.x0, CS.y0 - CS.h, 'lm') + K.t(CS.x0 + 6, 28, 'gramos disueltos en 100 g de agua', 's tm', 'start');
      for (let g = 10; g <= 70; g += 10) s += K.l(CS.x0, csY(g), CS.x0 + CS.w, csY(g), 'ls') + (g % 20 ? '' : K.t(CS.x0 - 6, csY(g) + 4, g, 's tm', 'end'));
      p.T.forEach((T, i) => { s += K.l(csX(T), CS.y0, csX(T), CS.y0 + 5, 'lm') + K.t(csX(T), CS.y0 + 18, `${T} °C`, 's') + K.t(csX(T), CS.y0 + 33, `fondo ${p.fondo[i]} g`, 's tm'); });
      s += K.pl(CCK.map((k, i) => [csX(p.T[i]), csY(v[k])]), 'la gr');
      return s + K.f(f, K.pl(p.T.map((T, i) => [csX(T), csY(p.echa - p.fondo[i])]), 'lo d') + K.t(250, 172, 'aquí se disuelve todo', 's to') + K.t(124, 52, 'aquí sobra: va al fondo', 's to'));
    },
    aviso: (v, p) => (CCK.every((k, i) => v[k] === p.fondo[i]) ? 'Pusiste lo que quedó en el fondo. La solubilidad es lo otro: lo que sí alcanzó a disolverse de todo lo que se echó.'
      : `De los ${p.echa} g que se echaron cada vez, lo que no está en el fondo fue lo que cupo disuelto. Revisa esa resta en cada temperatura.`),
    bien: (v, p) => `Lo disuelto es lo echado menos el fondo: ${p.fondo.map(x => `${p.echa} − ${x} = ${p.echa - x}`).join(', ')}. La curva sube: en caliente cabe más.`,
  });

  // Enfriar para cristalizar: los cristales son la diferencia entre lo que cabía en caliente y lo que cabe en frío, por el agua.
  const EC = { x0: 36, y0: 150, w: 120, h: 110 };
  const ecX = T => EC.x0 + (T - 20) / 60 * EC.w, ecY = g => EC.y0 - (g - 30) / 40 * EC.h;
  const ecCris = (p, agua, T) => Math.max(0, agua / 100 * (tabla(p.S, 80) - tabla(p.S, T)));
  const ecSol = p => {
    for (let a = 50; a <= 300; a += 50) for (let T = 20; T <= 80; T += 20) if (Math.abs(ecCris(p, a, T) - p.meta) < 0.01) return { agua: a, T };
    return { agua: 100, T: 20 };
  };
  XG.ensayo('materia-enfria-cristal', {
    guia: LANZA('Arrastra el nivel del agua y la temperatura final, y toca ▶: al enfriar caen los cristales.'),
    pie: 'Escoge el agua y hasta dónde enfriar, y pon a enfriar.', alto: () => 240, ms: 2800,
    lanza: () => [170, 220],
    ini: () => ({ agua: 50, T: 80 }),
    asas: () => [{ k: 'agua', min: 50, max: 300, paso: 50, cara: XG.asa.v, en: v => [300, 206 - v.agua / 300 * 120], de: (x, y) => (206 - y) / 120 * 300 }, hAsa('T', 36, 120, 176, 20, 80, 20)],
    logra: (v, p) => Math.abs(ecCris(p, v.agua, v.T) - p.meta) < 0.01,
    resultado: (v, p) => `Con ${r1(v.agua)} g de agua había ${r1(v.agua / 100 * tabla(p.S, 80))} g disueltos; a ${r1(v.T)} °C caben ${r1(v.agua / 100 * tabla(p.S, v.T))}: salieron ${r1(ecCris(p, v.agua, v.T))} g.`,
    sol: p => ecSol(p),
    texto(p) { const s = ecSol(p); return `${s.agua} g de agua, enfriada hasta ${s.T} °C`; },
    aviso: () => 'Los cristales son lo que cabía a 80 °C menos lo que cabe a la temperatura final. La curva habla de 100 g de agua: con otra cantidad, todo cambia en la misma proporción.',
    bien(v, p) { const k = v.agua / 100; return `Con ${v.agua} g de agua todo va por ${r1(k)}: a 80 °C caben ${r1(k * tabla(p.S, 80))} g y a ${v.T} °C, ${r1(k * tabla(p.S, v.T))}. La diferencia, ${r1(ecCris(p, v.agua, v.T))} g, sale como cristales.`; },
    dib(v, K, p, t, mem) {
      const T = lerp(80, v.T, t), cris = ecCris(p, v.agua, T), niv = v.agua / 300 * 120;
      let s = K.t(96, 18, 'caben en 100 g de agua', 's tm') + K.l(EC.x0, EC.y0, EC.x0 + EC.w, EC.y0, 'lm') + K.l(EC.x0, EC.y0, EC.x0, EC.y0 - EC.h, 'lm') + K.pl(p.S.map(q => [ecX(q[0]), ecY(q[1])]), 'la');
      p.S.forEach(q => { s += K.c(ecX(q[0]), ecY(q[1]), 3, 'fA') + K.t(ecX(q[0]) + 2, ecY(q[1]) - 8, `${q[1]} g`, 's') + K.t(ecX(q[0]), 200, q[0], 's tm'); });
      mem.rastros.forEach(q => { s += K.c(ecX(q.v.T), ecY(tabla(p.S, q.v.T)), 5, 'fM rastro'); });
      s += K.c(ecX(T), ecY(tabla(p.S, T)), 6, 'fG') + riel(K, 36, 120, 176, 3) + K.t(60, 216, 'enfriar hasta (°C)', 's tm');
      s += K.t(241, 34, `${r1(v.agua)} g de agua`, 's ta') + K.t(241, 50, t > 0 ? `${r1(T)} °C` : 'saturada a 80 °C', 's tm') + vaso(K, 196, 66, 90, 140, niv);
      s += K.r(197, 205 - cris * 0.5, 88, cris * 0.5, 'fA', 1) + [0, 100, 200, 300].map(n => K.l(286, 206 - n * 0.4, 292, 206 - n * 0.4, 'lm')).join('');
      if (t >= 1) s += K.r(196, 212, 128, 22, Math.abs(cris - p.meta) < 0.01 ? 'bien' : 'mal', 5) + K.t(260, 227, `cristales: ${r1(cris)} g`, 's');
      return s;
    },
  });

  // El agua justa: lo que cabe crece con el agua. Se busca la menor agua que disuelve todo.
  const ajCabe = (p, agua) => p.S * agua / 100, ajY = a => 206 - a / 400 * 150;
  XG.ensayo('materia-agua-justa', {
    guia: LANZA('Arrastra el nivel del agua del vaso y toca ▶: se revuelve y se ve si queda sal en el fondo.'),
    pie: 'Pon el nivel del agua y revuelve.', alto: () => 236, ms: 2400,
    lanza: () => [300, 196],
    ini: p => ({ agua: p.min }),
    asas: p => [{ k: 'agua', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [234, ajY(v.agua)], de: (x, y) => (206 - y) / 150 * 400 }],
    logra: (v, p) => Math.abs(ajCabe(p, v.agua) - p.echa) < 1e-6,
    resultado(v, p) {
      const c = ajCabe(p, v.agua);
      return c < p.echa - 1e-6 ? `En ${r1(v.agua)} g de agua caben ${r1(c)} g: quedan ${r1(p.echa - c)} g de sal en el fondo.`
        : c > p.echa + 1e-6 ? `Se disolvió todo, pero sobró agua: todavía cabrían ${r1(c - p.echa)} g más.` : `En ${r1(v.agua)} g de agua caben justo los ${p.echa} g: saturada y sin sobrante.`;
    },
    sol: p => ({ agua: Math.round(p.echa / p.S * 100) }), texto: p => `${Math.round(p.echa / p.S * 100)} g de agua`,
    aviso: p => 'Lo que cabe crece con el agua: con el doble de agua, el doble. Averigua cuántas veces cabe el máximo de 100 g en la sal que quieres disolver.',
    bien: (v, p) => `${p.echa} ÷ ${p.S} = ${r1(p.echa / p.S)} veces lo que cabe en 100 g de agua: hacen falta ${r1(p.echa / p.S)} × 100 = ${Math.round(p.echa / p.S * 100)} g de agua.`,
    lee: (v, p) => `$${p.S} \\times ${r2(v.agua / 100)} = ${r1(ajCabe(p, v.agua))}$ g caben`,
    dib(v, K, p, t, mem) {
      const sed = lerp(p.echa, Math.max(0, p.echa - ajCabe(p, v.agua)), t), hs = sed / p.echa * 30, c = ajCabe(p, v.agua);
      let s = vaso(K, 90, 40, 130, 166, 206 - ajY(v.agua)) + velo(K, t * 0.3, K.r(91, ajY(v.agua), 128, 206 - ajY(v.agua), 'fM', 2));
      if (hs > 0.5) s += K.p([[108, 205], [202, 205], [176, 205 - hs], [134, 205 - hs]], 'fc');
      for (let a = 100; a <= 400; a += 100) s += K.l(90, ajY(a), 99, ajY(a), 'lm') + K.t(84, ajY(a) + 4, a, 's tm', 'end');
      s += K.t(86, 30, 'g de agua', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(92, ajY(q.v.agua), 218, ajY(q.v.agua), 'lm d rastro'); });
      s += K.t(292, 58, `sal: ${p.echa} g`, 's') + K.t(292, 76, `caben ${p.S} g`, 's tm') + K.t(292, 90, 'en 100 g de agua', 's tm');
      if (t >= 1) s += K.r(250, 110, 86, 40, Math.abs(c - p.echa) < 1e-6 ? 'bien' : 'mal', 6) + K.t(293, 126, sed > 0.05 ? 'en el fondo' : 'se disolvió', 's') + K.t(293, 142, sed > 0.05 ? `${r1(sed)} g` : c > p.echa + 1e-6 ? 'y sobra agua' : 'justo', 's');
      return s;
    },
  });

  // En movimiento: se apuesta cuánto queda en el fondo; el máximo depende del agua que haya.
  const cfCabe = t => t.S * t.agua / 100, cfMeta = t => Math.round(t.echa - cfCabe(t));
  XG.suelta('materia-cuchara-fondo', {
    guia: [['drag', 'Arrastra tu apuesta de lo que quedará en el fondo y suéltala: el polvo cae y se revuelve.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2400, pie: 'Arrastra tu apuesta y suéltala.',
    asa: () => ({ min: 0, max: 40, paso: 2, ini: 0, cara: XG.asa.h, en: x => [50 + x * 6, 208], de: px => (px - 50) / 6 }),
    meta: t => cfMeta(t),
    dib(t, x, K, p, f) {
      const m = cfMeta(t), niv = 40 + t.agua / 200 * 60, cae = Math.min(1, f * 2.5), sed = m / 40 * 26 * Math.max(0, f * 1.6 - 0.6);
      let s = K.t(14, 22, `${t.n}: caben ${t.S} g`, 's', 'start') + K.t(14, 37, 'en 100 g de agua', 's tm', 'start') + K.t(326, 22, `vaso: ${t.agua} g de agua`, 's', 'end') + K.t(326, 37, `echas ${t.echa} g`, 's ta', 'end');
      s += vaso(K, 110, 50, 120, 120, niv) + velo(K, f * 0.45, K.r(111, 170 - niv, 118, niv, 'fA sn', 2)) + K.r(111, 169 - sed, 118, sed, 'fA', 1);
      if (f < 0.4) for (let j = 0; j < 7; j++) s += K.c(140 + j * 10, lerp(44, 164 - (j % 3) * 4, cae), 2.4, 'fA sn');
      if (f >= 1) s += K.r(240, 96, 94, 40, x === m ? 'bien' : 'mal', 6) + K.t(287, 112, 'al fondo', 's') + K.t(287, 128, `${m} g`, 's');
      s += riel(K, 50, 240, 208, 10);
      for (let n = 0; n <= 40; n += 8) s += K.t(50 + n * 6, 194, n, 's tm');
      return s + K.t(170, 233, `tu apuesta: ${x} g en el fondo`, 's ta');
    },
    falla: (t, x) => `Apostaste ${x} g y quedaron ${cfMeta(t)} g: en ${t.agua} g de agua caben ${r1(cfCabe(t))} g, y lo que pasa de ahí se va al fondo.`,
    cuenta: t => `$${t.echa} - ${r1(cfCabe(t))} = ${cfMeta(t)}$ g en el fondo`,
  });

  return { tabla };
})();
;
//#archivo js/games/cn-movimiento.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-movimiento» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNMOV = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const n1 = x => Math.round(x * 10) / 10;
  const sig = x => String(r2(x)).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lado = x => (x < 0 ? 'izquierda' : 'derecha');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const G1 = (txt, o) => [['drag', txt, o || { tile: '●', slot: 'ahí' }]];
  // Un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda).
  const PL = (x0, y0, w, h, xm, ym) => ({ x0, y0, w, h, xm, ym, X: x => x0 + x / xm * w, Y: y => y0 - y / ym * h, dx: px => (px - x0) / w * xm, dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = 0; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, x, 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, y, 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  // Valor de una quebrada [[t, y]…] en el instante t.
  const enQuebrada = (pts, t) => {
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-9) { const [a, ya] = pts[i - 1], [b, yb] = pts[i]; return ya + (yb - ya) * (t - a) / ((b - a) || 1); }
    return pts[pts.length - 1][1];
  };
  const carrito = (K, x, y, cls = 'fA') => K.r(x - 15, y - 12, 30, 11, cls, 3) + K.c(x - 9, y + 2, 3.5, 'fk') + K.c(x + 9, y + 2, 3.5, 'fk');
  const sello = (K, x, y, w, txt, ok) => K.r(x - w / 2, y - 12, w, 22, ok ? 'bien' : 'mal', 4) + K.t(x, y + 4, txt, 's');

  // ══ icf-cn-movimiento-1 · Posición, velocidad y aceleración ══

  // El viaje de la mensajera: se arma la gráfica de posición con lo que hizo en cada tramo (avanza, quieta, regresa).
  const VG = p => PL(44, 190, 276, 120, p.xm, p.ym);
  const vgT = p => { let t = 0; return p.tramos.map(([d]) => (t += d)); };
  const vgY = p => { let y = 0; return p.tramos.map(([d, v]) => (y += d * v)); };
  const VK = ['a', 'b', 'c'];
  XG.tacto('movimiento-viaje-grafica', {
    guia: G1('Sube o baja los tres puntos hasta que la gráfica cuente el viaje completo.'),
    pie: 'Arrastra los tres puntos de la gráfica.', alto: () => 226,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = VG(p), ts = vgT(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => vgY(p).every((y, i) => v[VK[i]] === y),
    sol: p => Object.fromEntries(vgY(p).map((y, i) => [VK[i], y])), texto: p => `posiciones ${vgY(p).join(', ')} m`,
    dib(v, K, p, f) {
      const g = VG(p), ts = vgT(p), ys = vgY(p), pts = [[0, 0], ...ts.map((t, i) => [t, v[VK[i]]])], SX = m => 44 + m / p.ym * 276;
      let s = K.t(44, 18, 'la calle, en metros desde la panadería', 's tm', 'start') + K.l(44, 40, 320, 40, 'lm');
      for (let m = 0; m <= p.ym; m += 4) s += K.l(SX(m), 40, SX(m), 45, 'lm') + K.t(SX(m), 58, m, 's tm');
      s += rejilla(K, g, 1, 4, { ex: 'segundos' }) + K.pl(pts.map(([t, y]) => [g.X(t), g.Y(y)]), 'la gr');
      const tau = f * p.xm, pos = tope(enQuebrada(pts, tau), 0, p.ym);
      s += K.c(SX(pos), 33, 6, 'fG') + (f > 0 && f < 1 ? K.l(g.X(tau), g.y0, g.X(tau), g.y0 - g.h, 'lg') : '');
      ts.forEach((t, i) => { s += K.f(f, K.c(g.X(t), g.Y(ys[i]), 4.5, v[VK[i]] === ys[i] ? 'fo' : 'fF')); });
      return s;
    },
    aviso(v, p) {
      const ys = vgY(p), i = ys.findIndex((y, k) => v[VK[k]] !== y), [d, vel] = p.tramos[Math.max(0, i)];
      return vel > 0 ? `En ese tramo avanza ${vel} m en cada segundo, durante ${d} s: junta esos avances para saber a qué distancia queda.`
        : vel === 0 ? 'Mientras está quieta su posición no cambia: la gráfica sigue a la misma altura, no baja a cero.'
          : 'Al regresar, la posición baja: lo que recorre de vuelta se le quita a la distancia a la que estaba.';
    },
    bien(v, p) { const ys = vgY(p), [[d1, v1], , [d3, v3]] = p.tramos; return `Avanza ${v1} × ${d1} = ${ys[0]} m; quieta, sigue en ${ys[1]} m; de regreso recorre ${-v3} × ${d3} = ${-v3 * d3} m: termina a ${ys[2]} m.`; },
    lee(v, p) { const ys = vgY(p), [[d1, v1], , [d3, v3]] = p.tramos; return `$${v1} \\cdot ${d1} = ${ys[0]}$ y $${ys[1]} - ${-v3} \\cdot ${d3} = ${ys[2]}$`; },
  });

  // Las fotos del carrito que baja: los saltos crecen parejo (acelera). Se ponen las dos fotos que siguen.
  const EX = p => x => 20 + x / p.max * 300;
  const exSig = p => { const q = p.pos, d = q.map((x, i) => (i ? x - q[i - 1] : 0)).slice(1), dd = d[d.length - 1] - d[d.length - 2], a = q[q.length - 1] + d[d.length - 1] + dd; return { d, dd, a, b: a + d[d.length - 1] + 2 * dd }; };
  XG.tacto('movimiento-estrobo', {
    guia: G1('Lleva las dos fotos que faltan a su lugar sobre la regla.'),
    pie: 'Arrastra las dos fotos que faltan.', alto: () => 204,
    ini: p => ({ a: p.pos[p.pos.length - 1], b: p.pos[p.pos.length - 1] }),
    asas: p => { const X = EX(p); return [['a', 152], ['b', 182]].map(([k, y]) => ({ k, min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [X(v[k]), y], de: x => (x - 20) / 300 * p.max })); },
    ok: (v, p) => { const e = exSig(p); return v.a === e.a && v.b === e.b; },
    sol: p => { const e = exSig(p); return { a: e.a, b: e.b }; }, texto: p => { const e = exSig(p); return `${e.a} cm y ${e.b} cm`; },
    dib(v, K, p, f) {
      const X = EX(p), e = exSig(p), n = p.pos.length;
      let s = K.t(20, 18, 'una foto cada segundo · regla en cm', 's tm', 'start') + K.r(14, 104, 312, 18, 'fz', 3);
      for (let x = 0; x <= p.max; x += 2) s += K.l(X(x), 104, X(x), x % 10 ? 109 : 113, 'lm') + (x % 10 ? '' : K.t(X(x), 136, x, 's tm'));
      p.pos.forEach((x, i) => { s += carrito(K, X(x), 98, 'fA') + K.t(X(x), i % 2 ? 62 : 76, `${i} s`, 's tm'); });
      [['a', 152, n], ['b', 182, n + 1]].forEach(([k, y, i]) => { s += K.l(X(v[k]), 100, X(v[k]), y, 'lm d') + carrito(K, X(v[k]), 98, 'fG') + K.t(X(v[k]), i % 2 ? 62 : 76, `${i} s`, 's tg'); });
      const todo = [...p.pos, e.a, e.b];
      todo.slice(1).forEach((x, i) => { s += K.f(f, K.t(X((x + todo[i]) / 2), 42, `+${x - todo[i]}`, 's to') + (i >= n - 1 ? K.c(X(x), 113, 4, v[i === n - 1 ? 'a' : 'b'] === x ? 'fo' : 'fF') : '')); });
      return s;
    },
    aviso(v, p) {
      const e = exSig(p), u = p.pos[p.pos.length - 1], d = e.d[e.d.length - 1];
      return v.a - u === d ? 'Repetiste el último salto: así iría a velocidad constante. Mira cómo cambian los saltos de una foto a la siguiente.'
        : 'Resta cada posición con la anterior: los saltos crecen siempre lo mismo. Sigue ese patrón dos veces más.';
    },
    bien(v, p) { const e = exSig(p), u = p.pos[p.pos.length - 1], d = e.d[e.d.length - 1]; return `Los saltos son ${e.d.join(', ')} cm: crecen ${e.dd} cada segundo. Siguen ${d + e.dd} y ${d + 2 * e.dd}: ${u} + ${d + e.dd} = ${e.a} y ${e.a} + ${d + 2 * e.dd} = ${e.b} cm.`; },
    lee(v, p) { const e = exSig(p); return `saltos: $${e.d.join(',\\ ')},\\ ${e.d[e.d.length - 1] + e.dd},\\ ${e.d[e.d.length - 1] + 2 * e.dd}$`; },
  });

  // Dos carritos que van al encuentro: se pone la bandera donde se cruzan y se lanzan. La velocidad con signo dice el sentido.
  const EN = p => x => 30 + x / p.L * 280;
  const enSol = p => p.L * p.va / (p.va + p.vb);
  XG.ensayo('movimiento-encuentro', {
    guia: G1('Lleva la bandera a donde crees que se cruzan y toca ▶: los dos carritos salen.'),
    pie: 'Pon la bandera y lanza los carritos.', alto: () => 222, ms: 2600, vive: true,
    lanza: () => [312, 196],
    ini: () => ({ x: 0 }),
    asas: p => { const X = EN(p); return [{ k: 'x', min: 0, max: p.L, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [X(v.x), 164], de: x => (x - 30) / 280 * p.L }]; },
    logra: (v, p) => v.x === enSol(p),
    resultado(v, p) {
      const T = v.x / p.va, b = r2(p.L - p.vb * T);
      return v.x === enSol(p) ? `A y B llegaron juntos a los ${v.x} m, a los ${r2(T)} s.`
        : `Cuando A llegó a tu bandera (${r2(v.x)} m), B ${v.x < enSol(p) ? `iba todavía en ${b} m: aún no se cruzaban` : `ya iba en ${b} m: se cruzaron antes`}.`;
    },
    sol: p => ({ x: enSol(p) }), texto: p => `se cruzan a ${enSol(p)} m de la salida de A`,
    aviso: () => 'Cada segundo A avanza y B se devuelve: entre los dos se acercan la suma de sus rapideces. Halla en cuántos segundos se acaba la distancia que los separa.',
    bien: (v, p) => { const t = p.L / (p.va + p.vb); return `Se acercan ${p.va} + ${p.vb} = ${p.va + p.vb} m cada segundo: los ${p.L} m se acaban en ${r2(t)} s. En ese tiempo A avanza ${p.va} × ${r2(t)} = ${enSol(p)} m.`; },
    lee: (v, p) => `$${p.va}\\,t = ${p.L} - ${p.vb}\\,t \\Rightarrow t = ${r2(p.L / (p.va + p.vb))}$ s`,
    dib(v, K, p, t, mem) {
      const X = EN(p), T = v.x / p.va, tau = T * t, a = p.va * tau, b = p.L - p.vb * tau, bo = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 4) * 1.2;
      let s = K.t(30, 20, `A: sale de 0 m, a ${p.va} m/s`, 's ta', 'start') + K.t(30, 38, `B: sale de ${p.L} m, a −${p.vb} m/s (viene de regreso)`, 's tg', 'start');
      for (let x = 0; x <= p.L; x += 20) s += K.l(X(x), 74, X(x), 80, 'lm') + K.t(X(x), 68, x, 's tm');
      s += K.l(24, 100, 316, 100, 'ls') + K.l(24, 134, 316, 134, 'ls');
      mem.rastros.forEach(q => { s += K.l(X(q.v.x), 84, X(q.v.x), 150, 'lm rastro'); });
      s += K.l(X(v.x), 82, X(v.x), 164, 'lf gr') + K.p([[X(v.x), 82], [X(v.x) + 14, 87], [X(v.x), 92]], 'fF');
      s += carrito(K, X(tope(a, 0, p.L)), 98 + bo, 'fA') + K.t(X(tope(a, 0, p.L)), 118, 'A', 's ta') + carrito(K, X(tope(b, 0, p.L)), 132 - bo, 'fG') + K.t(X(tope(b, 0, p.L)), 152, 'B', 's tg');
      if (t > 0 && t < 1) s += K.t(170, 200, `${n1(tau).toFixed(1)} s`, 's tm');
      if (t >= 1) s += sello(K, 150, 198, 200, `B va en ${r2(b)} m`, v.x === enSol(p));
      return s;
    },
  });

  // La ciclista que almuerza: la media reparte la distancia en todo el tiempo; la velocidad al rodar, solo en lo que rueda.
  const mcPos = (p, v, tau) => v * Math.min(tau, p.p0) + v * Math.max(0, tau - p.p0 - p.pd);
  const mcR = p => v => 60 + (v - p.vmin) / (p.vmax - p.vmin) * 200;
  XG.ensayo('movimiento-media-ciclista', {
    guia: G1('Mueve la palanca para escoger a qué velocidad rueda y toca ▶: sale el viaje completo.'),
    pie: 'Escoge la velocidad a la que rueda y lanza el viaje.', alto: () => 222, ms: 3000, vive: true,
    lanza: () => [312, 196],
    ini: p => ({ v: p.vmin }),
    asas: p => { const R = mcR(p); return [{ k: 'v', min: p.vmin, max: p.vmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [R(v.v), 190], de: x => p.vmin + (x - 60) / 200 * (p.vmax - p.vmin) }]; },
    logra: (v, p) => mcPos(p, v.v, p.T) === p.d,
    resultado(v, p) {
      const x = r2(mcPos(p, v.v, p.T));
      return x === p.d ? `Llegó justo a las ${p.T} h: rodó ${p.T - p.pd} h a ${v.v} km/h.` : x < p.d ? `A las ${p.T} h iba apenas en el km ${x}: le faltaron ${r2(p.d - x)} km.` : `Va muy rápido: a las ${p.T} h ya iría por el km ${x}, más allá del pueblo.`;
    },
    sol: p => ({ v: p.d / (p.T - p.pd) }), texto: p => `rueda a ${p.d / (p.T - p.pd)} km/h`,
    aviso: p => 'La media reparte toda la distancia en todas las horas del viaje. Pero mientras almuerza no avanza: toda la distancia la hace en las horas que rueda.',
    bien: (v, p) => `Rueda ${p.T} − ${p.pd} = ${p.T - p.pd} h: ${p.d} ÷ ${p.T - p.pd} = ${p.d / (p.T - p.pd)} km/h. Su media de todo el viaje es ${p.d} ÷ ${p.T} = ${r2(p.d / p.T)} km/h, menor porque cuenta la parada.`,
    lee: (v, p) => `$${r2(v.v)} \\cdot (${p.T} - ${p.pd}) = ${r2(mcPos(p, v.v, p.T))}$ km`,
    dib(v, K, p, t, mem) {
      const R = mcR(p), X = km => 24 + tope(km, 0, 80) * 3.6, tau = p.T * t, x = mcPos(p, v.v, tau), para = t > 0 && tau > p.p0 && tau < p.p0 + p.pd, bo = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1.2;
      let s = K.r(14, 10, 312, 26, 'fc', 6) + K.t(170, 28, `${p.d} km en ${p.T} h en total · almuerzo de ${p.pd} h`, 's');
      s += K.r(14, 84, 312, 22, 'fz', 5) + K.l(20, 95, 320, 95, 'lm d');
      for (let km = 0; km <= 75; km += 15) s += K.l(X(km), 106, X(km), 111, 'lm') + K.t(X(km), 124, km, 's tm');
      s += K.t(324, 124, 'km', 's tm', 'end') + K.l(X(p.d), 84, X(p.d), 52, 'lm') + K.p([[X(p.d), 52], [X(p.d) + 16, 57], [X(p.d), 62]], 'fF') + K.t(X(p.d) + 20, 62, 'pueblo', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(X(mcPos(p, q.v.v, p.T)), 95, 4, 'fM rastro'); });
      s += K.c(X(x) - 6, 92 + bo, 5, 'fn') + K.c(X(x) + 6, 92 + bo, 5, 'fn') + K.l(X(x) - 6, 92 + bo, X(x) + 1, 82 + bo, 'la') + K.l(X(x) + 1, 82 + bo, X(x) + 6, 92 + bo, 'la') + K.c(X(x) + 1, 76 + bo, 3.5, 'fG');
      if (t > 0) s += K.t(24, 62, `hora ${n1(tau).toFixed(1)}${para ? ' · almorzando' : ''}`, 's tm', 'start');
      if (t >= 1) s += sello(K, 150, 152, 150, `km ${r2(x)} a las ${p.T} h`, x === p.d);
      s += K.t(160, 168, `rueda a ${r2(v.v)} km/h`, 's ta') + K.l(60, 190, 260, 190, 'lm gr');
      for (let q = p.vmin; q <= p.vmax; q += 5) s += K.l(R(q), 186, R(q), 194, 'lm');
      return s;
    },
  });

  // El cruce no es la misma velocidad: se busca el segundo en que las dos gráficas suben lo mismo.
  const CZ = p => PL(44, 196, 270, 150, p.max, p.max * p.max);
  XG.tacto('movimiento-cruce-no-es', {
    guia: G1('Corre la franja hasta el segundo en que los dos carritos avanzan lo mismo.'),
    pie: 'Arrastra la franja de un segundo.', alto: () => 232,
    ini: () => ({ t: 0 }),
    asas: p => { const g = CZ(p); return [{ k: 't', min: 0, max: p.max - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.t + 0.5), 26], de: x => g.dx(x) - 0.5 }]; },
    ok: (v, p) => 2 * v.t + 1 === p.va,
    sol: p => ({ t: (p.va - 1) / 2 }), texto: p => `del segundo ${(p.va - 1) / 2} al ${(p.va + 1) / 2}`,
    dib(v, K, p, f) {
      const g = CZ(p), curva = Array.from({ length: p.max * 4 + 1 }, (_, i) => [g.X(i / 4), g.Y(i * i / 16)]), sb = (v.t + 1) * (v.t + 1) - v.t * v.t;
      let s = K.r(g.X(v.t), g.y0 - g.h, g.X(v.t + 1) - g.X(v.t), g.h, 'fn', 0) + rejilla(K, g, 1, 6, { ex: 'segundos' }) + K.t(g.x0 - 5, 40, 'm', 's tm', 'end');
      s += K.pl([[g.X(0), g.Y(0)], [g.X(p.max), g.Y(p.va * p.max)]], 'la gr') + K.pl(curva, 'lg gr');
      s += K.t(g.X(p.max) - 4, g.Y(p.va * p.max) + 16, 'A', 's ta', 'end') + K.t(g.X(p.max) - 8, g.Y(p.max * p.max) + 6, 'B', 's tg', 'end');
      s += K.f(f, K.c(g.X(v.t), g.Y(v.t * v.t), 4, 'fG') + K.c(g.X(v.t + 1), g.Y((v.t + 1) * (v.t + 1)), 4, 'fG') + K.c(g.X(v.t), g.Y(p.va * v.t), 4, 'fA') + K.c(g.X(v.t + 1), g.Y(p.va * (v.t + 1)), 4, 'fA')
        + K.r(56, 52, 96, 40, 'fc', 5) + K.t(64, 68, `A sube ${p.va} m`, 's ta', 'start') + K.t(64, 85, `B sube ${r2(sb)} m`, `s ${r2(sb) === p.va ? 'to' : 'tf'}`, 'start'));
      return s;
    },
    aviso: (v, p) => (v.t + 1 >= p.va && v.t <= p.va ? 'Ahí las gráficas se cruzan: los carritos están en el mismo lugar. Pero mira cuánto sube cada una en ese segundo: no suben lo mismo.'
      : 'Ir igual de rápido es avanzar lo mismo en un segundo: las dos gráficas tienen que verse igual de inclinadas dentro de la franja.'),
    bien: (v, p) => `Del segundo ${v.t} al ${v.t + 1}, B pasa de ${v.t * v.t} a ${(v.t + 1) * (v.t + 1)} m: avanza ${p.va} m, igual que A. El cruce, a los ${p.va} s, solo dice que están en el mismo lugar.`,
    lee: v => `$${(v.t + 1) * (v.t + 1)} - ${v.t * v.t} = ${2 * v.t + 1}$ m en un segundo`,
  });

  // La gráfica de velocidad del bus: parejo es horizontal (no cero) y ganar velocidad es subir. Al lanzar, el bus la recorre.
  const BV = p => PL(44, 190, 230, 140, p.tramos.reduce((a, q) => a + q[0], 0), p.ym);
  const bvT = p => { let t = 0; return p.tramos.map(([d]) => (t += d)); };
  const bvV = p => { let y = p.v0; return p.tramos.map(([d, a]) => (y += d * a)); };
  XG.ensayo('movimiento-velocimetro', {
    guia: G1('Sube o baja los tres puntos de la gráfica de velocidad y toca ▶: el bus la recorre.'),
    pie: 'Arma la gráfica de velocidad y lanza el bus.', alto: () => 226, ms: 2800,
    lanza: () => [312, 28],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = BV(p), ts = bvT(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    logra: (v, p) => bvV(p).every((y, i) => v[VK[i]] === y),
    resultado: (v, p) => { const ts = bvT(p); return `Tu bus iba a ${r2(v.a)} m/s a los ${ts[0]} s, a ${r2(v.b)} a los ${ts[1]} s y a ${r2(v.c)} a los ${ts[2]} s.`; },
    sol: p => Object.fromEntries(bvV(p).map((y, i) => [VK[i], y])), texto: p => `velocidades ${bvV(p).join(', ')} m/s`,
    aviso(v, p) {
      const ys = bvV(p), i = Math.max(0, ys.findIndex((y, k) => v[VK[k]] !== y));
      return p.tramos[i][1] === 0 ? 'Ir parejo es no cambiar de velocidad: en una gráfica de velocidad eso es una línea horizontal a la altura de su rapidez, no en cero.'
        : 'Cada segundo gana lo mismo: junta lo que gana en esos segundos y súmalo a la velocidad que traía.';
    },
    bien(v, p) { const ys = bvV(p), [, [d, a]] = p.tramos; return `Parejo: sigue en ${ys[0]} m/s. Luego gana ${a} × ${d} = ${a * d}: llega a ${ys[1]} m/s. Y parejo otra vez: se queda en ${ys[2]} m/s.`; },
    lee(v, p) { const ys = bvV(p), [, [d, a]] = p.tramos; return `$${ys[0]} + ${a} \\cdot ${d} = ${ys[1]}$ m/s`; },
    dib(v, K, p, t, mem) {
      const g = BV(p), ts = bvT(p), ys = bvV(p), linea = q => [[0, p.v0], ...ts.map((x, i) => [x, q[VK[i]]])], pts = linea(v), tau = t * g.xm;
      let s = rejilla(K, g, 1, p.paso * 2, { ex: 'segundos' }) + K.t(g.x0 - 5, 44, 'm/s', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.pl(linea(q.v).map(([x, y]) => [g.X(x), g.Y(y)]), 'lm rastro'); });
      s += K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), 'la gr') + K.c(g.X(0), g.Y(p.v0), 5, 'fA');
      s += K.r(282, 70, 52, 46, 'fz', 6) + K.t(308, 86, 'marca', 's tc') + K.t(308, 106, t > 0 ? `${n1(enQuebrada(pts, tau)).toFixed(1)}` : '—', 's tc');
      if (t > 0) {
        s += K.l(g.X(tau), g.y0, g.X(tau), g.y0 - g.h, 'lg');
        ts.forEach((x, i) => { if (tau >= x - 1e-9) s += K.c(g.X(x), g.Y(v[VK[i]]), 9, `fn ${v[VK[i]] === ys[i] ? 'bien' : 'mal'}`); });
      }
      return s;
    },
  });

  // En movimiento: se escoge la velocidad (con su signo) para que el carrito llegue justo a la bandera en el tiempo dado.
  const FL = { X: x => 30 + x * 3.5, S: v => 170 + v * 7 };
  XG.suelta('movimiento-flecha-llega', {
    guia: G1('Mueve la palanca de la velocidad, hacia adelante o hacia atrás, y suéltala: el carrito sale.'),
    alto: 200, ms: 2000, pie: 'Escoge la velocidad y suelta.',
    asa: () => ({ min: -20, max: 20, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [FL.S(x), 174], de: px => (px - 170) / 7 }),
    meta: t => (t.x1 - t.x0) / t.t,
    dib(t, x, K, p, f) {
      const pos = t.x0 + x * t.t * f, X = FL.X(tope(pos, 0, 80));
      let s = K.r(14, 88, 312, 22, 'fz', 5) + K.l(20, 99, 320, 99, 'lm d');
      for (let m = 0; m <= 80; m += 10) s += K.l(FL.X(m), 110, FL.X(m), 115, 'lm') + K.t(FL.X(m), 128, m, 's tm');
      s += K.l(FL.X(t.x1), 88, FL.X(t.x1), 54, 'lm') + K.p([[FL.X(t.x1), 54], [FL.X(t.x1) + 14, 59], [FL.X(t.x1), 64]], 'fF');
      s += carrito(K, X, 100) + K.ar(X, 76, X + x * 2.5, 76, 'la gr');
      s += K.t(20, 24, `tiempo: ${n1(t.t * f).toFixed(1)} de ${t.t} s`, 's tm', 'start');
      if (f >= 1) s += sello(K, 250, 22, 130, `quedó en ${sig(pos)} m`, Math.abs(pos - t.x1) < 1e-6);
      s += K.l(30, 174, 310, 174, 'lm gr') + K.l(170, 166, 170, 182, 'lm') + K.t(170, 154, `${sig(x)} m/s`, 's ta') + K.t(30, 194, '← hacia atrás', 's tm', 'start') + K.t(310, 194, 'hacia adelante →', 's tm', 'end');
      return s;
    },
    falla: (t, x) => `A ${sig(x)} m/s, en ${t.t} s queda en ${sig(t.x0 + x * t.t)} m, y la bandera está en ${t.x1} m.`,
    cuenta: t => `$\\dfrac{${t.x1} - ${t.x0}}{${t.t}} = ${r2((t.x1 - t.x0) / t.t)}$ m/s`,
  });

  // ══ icf-cn-movimiento-2 · Fuerzas y equilibrio ══

  // Contraejemplo: la caja ya se mueve hacia la derecha; se busca una fuerza neta que desmienta «la neta apunta hacia donde va».
  const CN = { ox: 110, e: 2 };
  XG.tacto('movimiento-contra-neta', {
    guia: G1('Arrastra la punta de la flecha de la fuerza neta hasta un caso que desmienta la frase.'),
    pie: 'Arrastra la punta de la fuerza neta.', alto: () => 204,
    ini: p => ({ n: p.ini }),
    asas: p => [{ k: 'n', min: -p.max, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [CN.ox + v.n * CN.e, 138], de: x => (x - CN.ox) / CN.e }],
    ok: v => v.n <= 0,
    sol: () => ({ n: 0 }), texto: () => 'neta cero, o neta hacia la izquierda',
    vivo: v => (Math.abs(v.n) < 1e-9 ? 'fuerza neta: 0 N' : `fuerza neta: ${r2(Math.abs(v.n))} N hacia la ${lado(v.n)}`),
    dib(v, K, p, f) {
      const a = v.n / p.m, T = 1.5, xs = tau => p.v0 * tau + a * tau * tau / 2, caja = (x, cl) => K.r(x - 22, 116, 44, 44, cl, 4);
      let s = K.r(20, 8, 300, 44, 'fc', 10) + K.t(170, 26, '«Si se mueve hacia la derecha, la fuerza', 's') + K.t(170, 43, 'neta apunta hacia la derecha»', 's');
      s += K.l(14, 160, 326, 160, 'lm');
      for (let m = 0; m <= 14; m += 2) s += K.l(CN.ox + m * 8, 160, CN.ox + m * 8, 165, 'lm');
      if (f > 0) [0.5, 1, 1.5].forEach(q => { if (q <= T * f) s += caja(CN.ox + xs(q) * 8, 'fn d'); });
      const X = CN.ox + xs(T * f) * 8, vel = p.v0 + a * T * f;
      s += caja(X, 'fc') + K.t(X, 152, `${p.m} kg`, 's tm') + K.ar(X - 10, 98, X - 10 + vel * 6, 98, 'lg') + K.t(X + 8, 90, `va a ${n1(vel).toFixed(1)} m/s`, 's tg');
      s += K.ar(X, 138, X + v.n * CN.e, 138, 'la gr');
      if (f >= 1) s += K.t(170, 190, vel > p.v0 + 1e-9 ? 'cada vez más rápido, hacia la derecha' : vel < p.v0 - 1e-9 ? 'frena, pero sigue hacia la derecha' : 'sigue igual, hacia la derecha', `s ${v.n <= 0 ? 'to' : 'tf'}`);
      return s;
    },
    aviso: () => 'Con la neta hacia la derecha la caja va cada vez más rápido: ese caso le da la razón a la frase. ¿Qué le pasa a algo que ya se mueve si la neta es cero o va en contra?',
    bien: (v, p) => (v.n === 0 ? `Con neta cero la caja sigue hacia la derecha a ${p.v0} m/s: se mueve sin que ninguna fuerza neta apunte hacia allá.`
      : `Con ${-v.n} N en contra la caja frena, pero sigue yendo hacia la derecha: la neta dice cómo cambia el movimiento, no hacia dónde va.`),
    lee: (v, p) => `$a = ${sig(v.n)} \\div ${p.m} = ${sig(v.n / p.m)}$ m/s²`,
  });

  // Dos carritos, una carrera: B tiene más masa. Se escoge su fuerza para que acelere igual que A.
  const DM = { x0: 44, u: 12.5, ya: 78, yb: 146, e: 5 };
  const bloques = (K, x, y, n) => Array.from({ length: n }, (_, i) => K.r(x - 14 + (i % 3) * 10, y - 21 - Math.floor(i / 3) * 9, 8, 8, 'fz', 1)).join('');
  XG.ensayo('movimiento-doble-masa', {
    guia: G1('Estira la flecha de la fuerza sobre B y toca ▶: los dos carritos arrancan a la vez.'),
    pie: 'Escoge la fuerza sobre B y lanza la carrera.', alto: () => 222, ms: 2600,
    lanza: () => [312, 198],
    ini: () => ({ f: 0 }),
    asas: p => [{ k: 'f', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [DM.x0 + 22 + v.f * DM.e, DM.yb - 6], de: x => (x - DM.x0 - 22) / DM.e }],
    logra: (v, p) => v.f * p.ma === p.fa * p.mb,
    resultado(v, p) {
      const aa = r2(p.fa / p.ma), ab = r2(v.f / p.mb);
      return ab === aa ? `Los dos aceleraron ${aa} m/s²: van juntos todo el camino.` : `B aceleró ${ab} m/s² y A, ${aa}: B se ${ab < aa ? 'quedó atrás' : 'adelantó'}.`;
    },
    sol: p => ({ f: p.fa * p.mb / p.ma }), texto: p => `${p.fa * p.mb / p.ma} N sobre B`,
    aviso: () => 'Con la misma fuerza, el que tiene más masa acelera menos. Para acelerar igual, la fuerza tiene que crecer las mismas veces que la masa.',
    bien: (v, p) => `A acelera ${p.fa} ÷ ${p.ma} = ${r2(p.fa / p.ma)} m/s². B tiene ${p.mb} kg, ${r2(p.mb / p.ma)} veces la masa: necesita ${r2(p.mb / p.ma)} veces la fuerza, ${p.fa * p.mb / p.ma} N.`,
    lee: (v, p) => `$${r2(v.f)} \\div ${p.mb} = ${r2(v.f / p.mb)}$ m/s²`,
    dib(v, K, p, t, mem) {
      const tau = 3 * t, xa = Math.min(20, p.fa / p.ma * tau * tau / 2), xb = Math.min(20, v.f / p.mb * tau * tau / 2), X = m => DM.x0 + m * DM.u;
      let s = K.t(14, 20, `A · ${p.ma} kg · lo empujan con ${p.fa} N`, 's ta', 'start') + K.t(14, 110, `B · ${p.mb} kg · fuerza: ${r2(v.f)} N`, 's tg', 'start');
      s += K.l(20, DM.ya + 6, 320, DM.ya + 6, 'ls') + K.l(20, DM.yb + 6, 320, DM.yb + 6, 'ls');
      for (let m = 0; m <= 20; m += 5) s += K.l(X(m), DM.yb + 6, X(m), DM.yb + 11, 'lm') + K.t(X(m), DM.yb + 26, m, 's tm');
      s += K.t(X(20) + 8, DM.yb + 26, 'm', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(X(Math.min(20, q.v.f / p.mb * 4.5)), DM.yb + 6, 4, 'fM rastro'); });
      s += carrito(K, X(xa), DM.ya, 'fA') + bloques(K, X(xa), DM.ya + 8, p.ma) + carrito(K, X(xb), DM.yb, 'fG') + bloques(K, X(xb), DM.yb + 8, p.mb);
      if (t === 0) s += K.ar(DM.x0 + 22, DM.ya - 6, DM.x0 + 22 + p.fa * DM.e, DM.ya - 6, 'la gr') + K.ar(DM.x0 + 22, DM.yb - 6, DM.x0 + 22 + v.f * DM.e, DM.yb - 6, 'lg gr');
      if (t >= 1) s += sello(K, 150, 200, 190, `a los 3 s · A: ${r2(xa)} m · B: ${r2(xb)} m`, v.f * p.ma === p.fa * p.mb);
      return s;
    },
  });

  // El ascensor que sube parejo: se arrastra la fuerza del cable. Parejo es neta cero: ni más ni menos que el peso.
  const AS = { cx: 170, top: 130, e: 80 };
  XG.tacto('movimiento-ascensor', {
    guia: G1('Estira hacia arriba la flecha del cable hasta la fuerza con que debe halar.'),
    pie: 'Arrastra la punta de la flecha del cable.', alto: () => 240, vive: true,
    ini: () => ({ T: 0 }),
    asas: p => [{ k: 'T', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [AS.cx, AS.top - v.T / p.max * AS.e], de: (x, y) => (AS.top - y) / AS.e * p.max }],
    ok: (v, p) => v.T === p.m * 10,
    sol: p => ({ T: p.m * 10 }), texto: p => `el cable hala con ${mil(p.m * 10)} N`,
    vivo: v => `el cable hala con ${mil(v.T)} N hacia arriba`,
    dib(v, K, p, f, mem) {
      const W = p.m * 10, a = (v.T - W) / p.m, dy = -tope(a * 4 * f * f, -22, 22), y = AS.top + dy, corre = (mem.reloj || 0) * 30;
      let s = K.r(108, 8, 124, 228, 'fn', 4);
      for (let i = 0; i < 6; i++) { const q = 12 + ((i * 40 + corre) % 220); s += K.l(108, q, 118, q, 'lm') + K.l(222, q, 232, q, 'lm'); }
      s += K.l(AS.cx, 8, AS.cx, y, 'lm') + K.r(140, y, 60, 50, 'fc', 4) + K.l(170, y + 6, 170, y + 44, 'ls') + K.t(170, y + 66, `${p.m} kg`, 's tm');
      s += K.t(54, 110, 'sube parejo', 's tm') + K.t(54, 127, `a ${p.v0} m/s`, 's tm');
      s += K.ar(AS.cx, y, AS.cx, y - v.T / p.max * AS.e, 'la gr');
      s += K.f(f, K.ar(AS.cx + 14, y + 50, AS.cx + 14, y + 50 + W / p.max * AS.e, 'lf gr') + K.t(AS.cx + 22, y + 50 + W / p.max * AS.e - 6, 'peso', 's tf', 'start')
        + K.t(282, 104, 'un segundo', 's tm') + K.t(282, 120, 'después va a', 's tm') + K.t(282, 140, `${sig(p.v0 + a)} m/s`, `s ${v.T === W ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.T > p.m * 10 ? 'Con el cable halando más que el peso sobra fuerza hacia arriba: el ascensor subiría cada vez más rápido, no parejo.'
      : 'Con el cable halando menos que el peso sobra fuerza hacia abajo: el ascensor iría frenando. Para subir parejo no puede sobrar nada.'),
    bien: (v, p) => `Pesa ${p.m} × 10 = ${mil(p.m * 10)} N. Subir parejo es no cambiar el movimiento: neta cero, el cable hala justo ${mil(p.m * 10)} N.`,
    lee: (v, p) => `$${r2(v.T)} - ${p.m * 10} = ${sig(v.T - p.m * 10)}$ N de fuerza neta`,
  });

  // Los patinadores: Ana empuja a Beto. Se arrastra la fuerza que recibe Ana: igual de grande, en sentido contrario.
  const PA = { ox: 104, e: 0.45 };
  const patin = (K, x, cls) => K.c(x, 98, 9, cls) + K.r(x - 9, 108, 18, 34, cls, 5) + K.l(x - 10, 146, x + 10, 146, 'lm gr') + K.c(x - 6, 150, 2.5, 'fk') + K.c(x + 6, 150, 2.5, 'fk');
  XG.tacto('movimiento-pares', {
    guia: G1('Estira la flecha de la fuerza que recibe Ana: escoge hacia dónde va y qué tan grande es.'),
    pie: 'Arrastra la punta de la fuerza sobre Ana.', alto: () => 204,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: -p.max, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [PA.ox + v.r * PA.e, 60], de: x => (x - PA.ox) / PA.e }],
    ok: (v, p) => v.r === -p.f,
    sol: p => ({ r: -p.f }), texto: p => `${p.f} N hacia la izquierda`,
    vivo: v => (Math.abs(v.r) < 1e-9 ? 'fuerza sobre Ana: 0 N' : `fuerza sobre Ana: ${r2(Math.abs(v.r))} N hacia la ${lado(v.r)}`),
    dib(v, K, p, f) {
      const aA = v.r / p.ma, aB = p.f / p.mb, xa = 142 + tope(aA * 15 * f * f, -90, 14), xb = 198 + aB * 15 * f * f;
      let s = K.l(14, 153, 326, 153, 'lm') + patin(K, xa, 'fG') + patin(K, xb, 'fA') + (f ? '' : K.l(xa + 9, 118, xb - 9, 118, 'lm gr'));
      s += K.t(60, 176, `Ana · ${p.ma} kg`, 's tg') + K.t(280, 176, `Beto · ${p.mb} kg`, 's ta');
      s += K.ar(236, 60, 236 + p.f * PA.e, 60, 'la gr') + K.t(236 + p.f * PA.e / 2, 48, `sobre Beto: ${p.f} N`, 's ta');
      s += K.l(PA.ox, 52, PA.ox, 68, 'lm') + K.ar(PA.ox, 60, PA.ox + v.r * PA.e, 60, 'lg gr') + K.t(PA.ox, 30, 'sobre Ana', 's tg');
      s += K.f(f, K.t(60, 194, `${sig(Math.abs(aA))} m/s²`, `s ${v.r === -p.f ? 'to' : 'tf'}`) + K.t(280, 194, `${sig(aB)} m/s²`, 's to'));
      return s;
    },
    aviso: (v, p) => (v.r === 0 ? 'Nadie empuja sin que lo empujen: si Ana empuja a Beto, Beto empuja a Ana. Esa fuerza actúa sobre ella y no se anula con la otra, que actúa sobre él.'
      : v.r > 0 ? 'La fuerza que recibe Ana va en sentido contrario a la que ella le hace a Beto: se separan, no se van juntos.'
        : 'Las dos fuerzas del par son igual de grandes, pesen lo que pesen los patinadores. Lo que cambia con la masa es cuánto acelera cada uno.'),
    bien: (v, p) => `Beto la empuja con ${p.f} N hacia la izquierda. Ana acelera ${p.f} ÷ ${p.ma} = ${r2(p.f / p.ma)} m/s² y Beto, ${p.f} ÷ ${p.mb} = ${r2(p.f / p.mb)}: misma fuerza, distinta masa.`,
    lee: (v, p) => `$${p.f} \\div ${p.ma} = ${r2(p.f / p.ma)}$ y $${p.f} \\div ${p.mb} = ${r2(p.f / p.mb)}$ m/s²`,
  });

  // El roce escondido: las fotos del velocímetro dicen cuánto acelera la caja; de ahí sale la neta y, con el empuje, el roce.
  const RO = { e: 1.2 };
  const roA = p => p.vs[1] - p.vs[0];
  XG.tacto('movimiento-roce-oculto', {
    guia: G1('Estira hacia la izquierda la flecha del roce hasta la fuerza que explica las fotos.'),
    pie: 'Arrastra la punta de la flecha del roce.', alto: () => 204,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [150 - v.r * RO.e, 150], de: x => (150 - x) / RO.e }],
    ok: (v, p) => v.r === p.emp - p.m * roA(p),
    sol: p => ({ r: p.emp - p.m * roA(p) }), texto: p => `roce de ${p.emp - p.m * roA(p)} N`,
    vivo: v => `roce: ${r2(v.r)} N hacia la izquierda`,
    dib(v, K, p, f) {
      let s = '';
      p.vs.forEach((q, i) => { s += K.r(14 + i * 80, 10, 72, 40, 'fc', 6) + K.t(50 + i * 80, 26, `a los ${i} s`, 's tm') + K.t(50 + i * 80, 43, `${q} m/s`, 's'); });
      s += K.l(14, 164, 326, 164, 'lm') + K.r(150, 124, 40, 40, 'fc', 4) + K.t(170, 118, `${p.m} kg`, 's tm');
      s += K.ar(190, 138, 190 + p.emp * RO.e, 138, 'la gr') + K.t(190 + p.emp * RO.e / 2, 128, `empuje ${p.emp} N`, 's ta');
      s += K.ar(150, 150, 150 - v.r * RO.e, 150, 'lf gr');
      const neta = p.emp - v.r;
      s += K.f(f, K.t(170, 192, `neta ${sig(neta)} N: ganaría ${sig(neta / p.m)} m/s cada segundo`, `s ${v.r === p.emp - p.m * roA(p) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `Con ese roce la neta sería de ${sig(p.emp - v.r)} N y la caja ganaría ${sig((p.emp - v.r) / p.m)} m/s cada segundo. Las fotos muestran otra cosa: mira cuánto gana de una a la siguiente.`,
    bien: (v, p) => `Gana ${roA(p)} m/s cada segundo: la neta es ${p.m} × ${roA(p)} = ${p.m * roA(p)} N. Como la empujan con ${p.emp} N, el roce se lleva ${p.emp} − ${p.m * roA(p)} = ${p.emp - p.m * roA(p)} N.`,
    lee: (v, p) => `$(${p.emp} - ${r2(v.r)}) \\div ${p.m} = ${sig((p.emp - v.r) / p.m)}$ m/s²`,
  });

  // La moto que frena: se escoge la fuerza de los frenos para que quede quieta justo a tiempo. Encadena a = Δv ÷ t con F = m · a.
  const fmR = p => F => 60 + F / p.max * 200;
  XG.ensayo('movimiento-frena-moto', {
    guia: G1('Mueve la palanca para escoger la fuerza de los frenos y toca ▶: la moto frena.'),
    pie: 'Escoge la fuerza de los frenos y lanza.', alto: () => 222, ms: 2800,
    lanza: () => [312, 196],
    ini: () => ({ F: 0 }),
    asas: p => { const R = fmR(p); return [{ k: 'F', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [R(v.F), 190], de: x => (x - 60) / 200 * p.max }]; },
    logra: (v, p) => v.F * p.T === p.m * p.v0,
    resultado(v, p) {
      const a = v.F / p.m, vf = r2(p.v0 - a * p.T);
      return v.F * p.T === p.m * p.v0 ? `Pierde ${r2(a)} m/s cada segundo y queda quieta justo a los ${p.T} s.`
        : vf > 0 ? `Con ${mil(v.F)} N pierde ${r2(a)} m/s cada segundo: a los ${p.T} s todavía iba a ${vf} m/s.` : `Con ${mil(v.F)} N pierde ${r2(a)} m/s cada segundo: quedó quieta a los ${r2(p.v0 / a)} s, antes de tiempo.`;
    },
    sol: p => ({ F: p.m * p.v0 / p.T }), texto: p => `${mil(p.m * p.v0 / p.T)} N`,
    aviso: () => 'Primero halla cuánta velocidad tiene que perder en cada segundo para llegar a cero a tiempo: esa es la aceleración. La fuerza es la masa por esa aceleración.',
    bien: (v, p) => `Debe perder ${p.v0} ÷ ${p.T} = ${r2(p.v0 / p.T)} m/s cada segundo. Fuerza = ${p.m} × ${r2(p.v0 / p.T)} = ${mil(p.m * p.v0 / p.T)} N.`,
    lee: (v, p) => `$${r2(v.F)} \\div ${p.m} = ${r2(v.F / p.m)}$ m/s cada segundo`,
    dib(v, K, p, t, mem) {
      const R = fmR(p), a = v.F / p.m, ts = a > 0 ? Math.min(p.T, p.v0 / a) : p.T, tau = Math.min(p.T * t, ts), x = p.v0 * tau - a * tau * tau / 2, vel = Math.max(0, p.v0 - a * tau), X = m => 20 + tope(m, 0, 100) * 2.95;
      let s = K.t(14, 22, `moto con conductor: ${p.m} kg · va a ${p.v0} m/s`, 's', 'start') + K.t(14, 40, `debe quedar quieta justo a los ${p.T} s`, 's tg', 'start');
      s += K.r(14, 84, 312, 22, 'fz', 5) + K.l(20, 95, 320, 95, 'lm d');
      for (let m = 0; m <= 100; m += 20) s += K.l(X(m), 106, X(m), 111, 'lm') + K.t(X(m), 124, m, 's tm');
      mem.rastros.forEach(q => { const qa = q.v.F / p.m, qt = qa > 0 ? Math.min(p.T, p.v0 / qa) : p.T; s += K.c(X(p.v0 * qt - qa * qt * qt / 2), 95, 4, 'fM rastro'); });
      s += K.r(X(x) - 13, 80, 26, 8, 'fA', 3) + K.c(X(x) - 10, 92, 5, 'fk') + K.c(X(x) + 10, 92, 5, 'fk') + K.c(X(x) + 2, 73, 4, 'fG');
      if (t > 0) s += K.r(80, 134, 180, 24, t >= 1 ? (v.F * p.T === p.m * p.v0 ? 'bien' : 'mal') : 'fc', 4) + K.t(170, 150, `${n1(p.T * t).toFixed(1)} s · va a ${n1(vel).toFixed(1)} m/s`, 's');
      s += K.t(160, 174, `los frenos hacen ${mil(v.F)} N`, 's ta') + K.l(60, 190, 260, 190, 'lm gr');
      for (let q = 0; q <= p.max; q += p.paso * 5) s += K.l(R(q), 186, R(q), 194, 'lm');
      return s;
    },
  });

  // En movimiento: sobre la caja actúan dos fuerzas; se estira la que falta para que el movimiento no cambie y se suelta.
  const suma = t => t.fs.reduce((a, b) => a + b, 0);
  XG.suelta('movimiento-equilibra-flecha', {
    guia: G1('Estira la flecha que falta, hacia un lado o hacia el otro, y suéltala: se ve qué le pasa a la caja.'),
    alto: 200, ms: 1700, pie: 'Estira la fuerza que falta y suelta.',
    asa: () => ({ min: -150, max: 150, paso: 5, ini: 0, cara: XG.asa.h, en: x => [170 + x, 122], de: px => px - 170 }),
    meta: t => -suma(t),
    dib(t, x, K, p, f) {
      const neta = suma(t) + x, dx = tope(neta * 0.6 * f * f, -90, 90), cx = 170 + dx;
      let s = K.l(14, 142, 326, 142, 'lm') + K.r(cx - 20, 102, 40, 40, 'fc', 4);
      t.fs.forEach((F, i) => {
        const y = 44 + i * 26, x0 = cx + (F > 0 ? 20 : -20), x1 = x0 + F * 0.9;
        s += K.l(x0, y, x0, 102, 'ls') + K.ar(x0, y, x1, y, 'la gr') + K.t((x0 + x1) / 2, y - 7, `${Math.abs(F)} N`, 's ta');
      });
      if (f === 0) s += K.ar(170, 122, 170 + x, 122, 'lg gr') + K.t(170, 166, x ? `${Math.abs(x)} N hacia la ${lado(x)}` : 'la fuerza que falta', 's tg');
      if (f >= 1) s += sello(K, 170, 174, 220, neta === 0 ? 'neta cero: su movimiento no cambia' : `sobran ${Math.abs(neta)} N hacia la ${lado(neta)}`, neta === 0);
      return s;
    },
    falla: (t, x) => { const n = suma(t) + x; return `Con ${Math.abs(x)} N hacia la ${lado(x)} sobran ${Math.abs(n)} N hacia la ${lado(n)}: el movimiento cambiaría.`; },
    cuenta: t => `$${t.fs.map((F, i) => (i ? (F < 0 ? `- ${-F}` : `+ ${F}`) : sig(F).replace('−', '-'))).join(' ')} ${suma(t) > 0 ? `- ${suma(t)}` : `+ ${-suma(t)}`} = 0$`,
  });

  // ══ icf-cn-movimiento-3 · Gravedad ══

  // El robot explorador en la Luna: la masa se queda; el peso baja a la sexta parte. Dos reglas con su aguja.
  const BL = { y0: 196, h: 150 };
  const blY = (x, max) => BL.y0 - x / max * BL.h;
  XG.tacto('movimiento-bascula-luna', {
    guia: G1('Sube las dos agujas: lo que marcaría la balanza y lo que marcaría el dinamómetro en la Luna.'),
    pie: 'Arrastra las dos agujas.', alto: () => 222,
    ini: () => ({ m: 0, w: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: p.mpaso, cara: XG.asa.v, en: v => [222, blY(v.m, p.mmax)], de: (x, y) => (BL.y0 - y) / BL.h * p.mmax },
      { k: 'w', min: 0, max: p.wmax, paso: p.wpaso, cara: XG.asa.v, en: v => [300, blY(v.w, p.wmax)], de: (x, y) => (BL.y0 - y) / BL.h * p.wmax }],
    ok: (v, p) => v.m === p.m && v.w === p.m * 10 / 6,
    sol: p => ({ m: p.m, w: p.m * 10 / 6 }), texto: p => `masa ${p.m} kg y peso ${p.m * 10 / 6} N`,
    vivo: v => `en la Luna: masa ${r2(v.m)} kg · peso ${r2(v.w)} N`,
    dib(v, K, p, f) {
      let s = K.r(14, 14, 138, 196, 'fc', 8) + K.t(83, 34, 'En la Tierra', 's') + K.l(83, 44, 83, 70, 'lm') + K.r(63, 70, 40, 34, 'fz', 5) + K.c(74, 82, 3.5, 'fA sn') + K.c(92, 82, 3.5, 'fA sn') + K.c(71, 108, 5, 'fk') + K.c(95, 108, 5, 'fk');
      s += K.t(24, 142, 'balanza', 's tm', 'start') + K.t(142, 142, `${p.m} kg`, 's', 'end') + K.t(24, 164, 'dinamómetro', 's tm', 'start') + K.t(142, 164, `${p.m * 10} N`, 's', 'end');
      s += K.t(24, 192, 'sus piezas: las mismas', 's tm', 'start');
      s += K.t(250, 20, 'En la Luna', 's') + K.t(206, 38, 'kg', 's tm') + K.t(284, 38, 'N', 's tm');
      s += K.l(206, BL.y0, 206, BL.y0 - BL.h, 'lm') + K.l(284, BL.y0, 284, BL.y0 - BL.h, 'lm');
      for (let q = 0; q <= p.mmax; q += p.mpaso) s += K.l(202, blY(q, p.mmax), 206, blY(q, p.mmax), 'lm') + (q % 10 ? '' : K.t(198, blY(q, p.mmax) + 4, q, 's tm', 'end'));
      for (let q = 0; q <= p.wmax; q += p.wpaso) s += K.l(280, blY(q, p.wmax), 284, blY(q, p.wmax), 'lm') + (q % 100 ? '' : K.t(276, blY(q, p.wmax) + 4, q, 's tm', 'end'));
      s += K.l(206, blY(v.m, p.mmax), 222, blY(v.m, p.mmax), 'la gr') + K.l(284, blY(v.w, p.wmax), 300, blY(v.w, p.wmax), 'la gr');
      s += K.f(f, K.c(206, blY(p.m, p.mmax), 4.5, v.m === p.m ? 'fo' : 'fF') + K.c(284, blY(p.m * 10 / 6, p.wmax), 4.5, v.w === p.m * 10 / 6 ? 'fo' : 'fF'));
      return s;
    },
    aviso: (v, p) => (v.m !== p.m ? 'La masa es la cantidad de materia: el robot no perdió piezas en el viaje. Lo que cambia con el lugar es la fuerza con que lo atraen.'
      : v.w >= p.m * 10 ? 'En la Luna la gravedad es más débil que en la Tierra: la misma masa es atraída con mucha menos fuerza.' : 'En la Luna el peso es cerca de la sexta parte del que tiene en la Tierra: reparte el peso de aquí entre seis.'),
    bien: (v, p) => `La masa sigue en ${p.m} kg: tiene la misma materia. El peso baja a la sexta parte: ${p.m * 10} ÷ 6 = ${p.m * 10 / 6} N.`,
    lee: (v, p) => `$${p.m * 10} \\div 6 = ${p.m * 10 / 6}$ N`,
  });

  // La llave en la estación: todo cae junto. Se pone la llave donde estará un segundo después de soltarla.
  const cbY = k => 188 - k * 34;
  XG.tacto('movimiento-cabina-cae', {
    guia: G1('Baja la llave hasta donde estará, dentro de la estación, un segundo después de que la suelten.'),
    pie: 'Arrastra la llave dentro de la estación.', alto: () => 232, vive: true,
    ini: p => ({ k: p.ini }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.v, en: v => [210, cbY(v.k)], de: (x, y) => (188 - y) / 34 }],
    ok: (v, p) => v.k === p.mano,
    sol: p => ({ k: p.mano }), texto: () => 'a la altura de la mano que la soltó',
    dib(v, K, p, f, mem) {
      const c = mem.reloj || 0;
      let s = '';
      for (let i = 0; i < 8; i++) s += K.c(i % 2 ? 30 + (i * 13) % 40 : 270 + (i * 17) % 50, 226 - ((i * 47 + c * 26) % 220), 1.6, 'fn sn');
      s += K.r(90, 30, 160, 176, 'fc', 12) + K.c(124, 66, 20, 'fz') + K.arc(124, 96, 30, 50, 130, 'la') + K.r(196, 34, 28, 10, 'fz', 2);
      s += K.c(150, 100, 9, 'fG') + K.r(141, 110, 18, 36, 'fG', 6) + K.l(159, 116, 178, cbY(p.mano), 'lg gr') + K.c(180, cbY(p.mano), 3.5, 'fG') + K.l(144, 146, 138, 168, 'lg gr') + K.l(156, 146, 162, 168, 'lg gr');
      for (let k = 0; k <= p.n; k++) s += K.l(232, cbY(k), 240, cbY(k), 'lm');
      s += K.t(246, 48, 'techo', 's tm', 'end') + K.t(246, 202, 'piso', 's tm', 'end') + K.r(204, cbY(v.k) - 3, 14, 6, 'fA', 2) + K.c(201, cbY(v.k), 4.5, 'fA');
      s += K.t(170, 224, 'la estación da vueltas alrededor de la Tierra', 's tm');
      s += K.f(f, K.l(183, cbY(p.mano), 232, cbY(p.mano), 'lo d') + K.c(210, cbY(p.mano), 5, 'fo') + K.t(44, 110, 'todo cae', 's to') + K.t(44, 126, 'a la vez', 's to') + K.ar(44, 136, 44, 166, 'lo'));
      return s;
    },
    aviso: (v, p) => (v.k < p.mano ? 'La llave sí cae, pero el piso, la astronauta y toda la estación caen igual de rápido: el piso nunca la alcanza.'
      : 'Nada la empuja hacia arriba ni la deja atrás: cae, como todo en la estación. Piensa cuánto cae en ese mismo segundo la mano que la soltó.'),
    bien: () => 'La llave cae, y la mano, el piso y la estación caen lo mismo: vista desde adentro se queda flotando donde la soltaron. Sí hay gravedad; lo que no hay es un piso que la detenga.',
    lee: () => 'orbitar es caer sin llegar al suelo',
  });

  // La montaña de Newton: se escoge la velocidad de lado. Poca: cae. Mucha: se aleja. La justa: órbita circular.
  const OR = { cx: 150, cy: 135, R: 46, r0: 1.15 };
  const orbitas = new Map();
  const orbita = (k, p) => {
    const key = `${r2(k)}/${p.vc}`;
    if (orbitas.has(key)) return orbitas.get(key);
    let x = 0, y = OR.r0, vx = k / p.vc * Math.sqrt(1 / OR.r0), vy = 0, ang = 0, fin = 'tope', rmax = OR.r0;
    const pts = [[x, y]], dt = 0.01;
    for (let i = 0; i < 5000; i++) {
      const r = Math.hypot(x, y), g = -1 / (r * r * r);
      vx += g * x * dt; vy += g * y * dt;
      const nx = x + vx * dt, ny = y + vy * dt;
      ang += Math.abs(Math.atan2(x * ny - y * nx, x * nx + y * ny));
      x = nx; y = ny;
      const rr = Math.hypot(x, y); rmax = Math.max(rmax, rr);
      if (i % 4 === 3) pts.push([x, y]);
      if (rr < 1) { fin = 'cae'; break; }
      if (rr > 3.4) { fin = 'lejos'; break; }
      if (ang >= 2 * Math.PI) { fin = 'vuelta'; break; }
    }
    const o = { pts, fin, ang, rmax };
    if (orbitas.size > 60) orbitas.clear();
    orbitas.set(key, o);
    return o;
  };
  const orPx = ([x, y]) => [OR.cx + x * OR.R, OR.cy - y * OR.R];
  const orTip = k => 160 + k * 14;
  XG.ensayo('movimiento-canon-orbita', {
    guia: G1('Estira la flecha para escoger la velocidad de lado y toca ▶: la bola sale desde la montaña.'),
    pie: 'Escoge la velocidad de lado y lanza la bola.', alto: () => 250, ms: 3000, intentos: 4,
    lanza: () => [312, 226],
    ini: p => ({ k: p.ini }),
    asas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [orTip(v.k), 82], de: x => (x - 160) / 14 }],
    logra: (v, p) => v.k === p.vc,
    resultado(v, p) {
      const o = orbita(v.k, p);
      return v.k === p.vc ? 'Dio la vuelta completa siempre a la misma altura: quedó en órbita circular.'
        : o.fin === 'cae' ? `Cayó al suelo: alcanzó a recorrer cerca del ${Math.round(o.ang / (2 * Math.PI) * 100)} % de la vuelta.`
          : o.fin === 'vuelta' ? 'No cayó, pero se alejó mucho más alto que la montaña: su órbita es un óvalo, no un círculo.' : 'No cayó: va tan rápido que se alejó hasta salirse del dibujo.';
    },
    sol: p => ({ k: p.vc }), texto: p => `unos ${p.vc} km/s`,
    aviso: () => 'A más velocidad de lado, más lejos cae. Si toca el suelo, le falta velocidad; si se aleja, le sobra: con la justa cae siguiendo la curva de la Tierra.',
    bien: (v, p) => `A unos ${p.vc} km/s la bola cae todo el tiempo, pero la Tierra se curva debajo de ella al mismo ritmo: nunca llega al suelo. Eso es estar en órbita.`,
    lee: v => `velocidad de lado: ${r2(v.k)} km/s`,
    dib(v, K, p, t, mem) {
      const o = orbita(v.k, p), n = t > 0 ? Math.max(2, Math.ceil(o.pts.length * t)) : 1, ya = o.pts.slice(0, n).map(orPx), [bx, by] = ya[ya.length - 1];
      let s = K.c(OR.cx, OR.cy, OR.R, 'fa') + K.t(OR.cx, OR.cy + 4, 'Tierra', 's') + K.p([[OR.cx - 7, OR.cy - OR.R + 3], [OR.cx, OR.cy - OR.R * OR.r0 + 1], [OR.cx + 7, OR.cy - OR.R + 3]], 'fz');
      s += K.t(14, 22, 'sin aire · desde una montaña altísima', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.pl(orbita(q.v.k, p).pts.map(orPx), 'lm rastro'); });
      if (t === 0) s += K.ar(OR.cx + 4, 82, orTip(v.k), 82, 'la gr') + K.t(orTip(v.k), 62, `${r2(v.k)} km/s`, 's ta');
      else s += K.pl(ya, 'la gr');
      s += K.c(bx, by, 4.5, 'fG');
      if (t >= 1) s += sello(K, 76, 236, 130, v.k === p.vc ? 'órbita circular' : o.fin === 'cae' ? 'cayó al suelo' : 'se alejó', v.k === p.vc);
      return s;
    },
  });

  // Pluma y moneda en dos tubos: con aire la pluma se retrasa; al vacío llegan juntas.
  const pmY = k => 52 + k * 28;
  const pluma = (K, x, y, cls) => K.p([[x, y - 11], [x + 5, y - 2], [x + 2, y + 9], [x - 2, y + 9], [x - 5, y - 2]], cls) + K.l(x, y - 9, x, y + 13, 'lm');
  XG.tacto('movimiento-pluma-moneda', {
    guia: G1('En cada tubo, baja la pluma hasta donde estará cuando la moneda toque el fondo.'),
    pie: 'Arrastra la pluma de cada tubo.', alto: () => 226, vive: true,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', 122], ['b', 262]].map(([k, x]) => ({ k, min: 0, max: p.n, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, pmY(v[k])], de: (q, y) => (y - 52) / 28 })),
    ok: (v, p) => v.b === p.n && v.a >= 1 && v.a < p.n,
    sol: p => ({ a: 2, b: p.n }), texto: () => 'al vacío llegan juntas; con aire la pluma va retrasada',
    dib(v, K, p, f, mem) {
      const c = mem.reloj || 0, ym = 52 + (pmY(p.n) - 52) * f * f;
      let s = K.t(100, 24, 'con aire', 's') + K.t(240, 24, 'al vacío', 's');
      [70, 210].forEach(x => { s += K.r(x, 36, 60, 172, 'fc', 8) + K.r(x - 4, 30, 68, 8, 'fz', 3) + K.r(x - 4, 206, 68, 8, 'fz', 3); });
      if (!f) for (let i = 0; i < 9; i++) s += K.c(76 + (i * 23 + Math.sin(c * 1.3 + i) * 5 + 50) % 48, 46 + (i * 37 + c * 9) % 152, 1.8, 'fA sn');
      s += K.c(84, ym, 6, 'fg') + K.c(224, ym, 6, 'fg') + pluma(K, 104, pmY(v.a), 'fG') + pluma(K, 244, pmY(v.b), 'fG');
      s += K.f(f, K.c(104, 52 + (pmY(2) - 52) * f, 4, v.a >= 1 && v.a < p.n ? 'fo' : 'fF') + K.c(244, ym, 4, v.b === p.n ? 'fo' : 'fF'));
      return s;
    },
    aviso: (v, p) => (v.b !== p.n ? 'En el tubo al vacío no hay aire que frene a la pluma: nada distingue su caída de la de la moneda.'
      : v.a >= p.n ? 'En el tubo con aire, el aire frena mucho más a la pluma que a la moneda: no pueden llegar juntas.' : 'La pluma también cae en el aire, solo que más despacio: no se queda arriba.'),
    bien: () => 'Sin aire, pluma y moneda caen igual y llegan juntas. Con aire la pluma va retrasada: el aire la frena más en proporción a su peso; no es que la gravedad la hale menos.',
    lee: () => 'sin aire, la masa no cambia la caída',
  });

  // El pozo: la piedra tarda tantos segundos en tocar el agua. Se pone el nivel del agua y se suelta la piedra.
  const pzY = d => 44 + d * 2.2;
  XG.ensayo('movimiento-pozo', {
    guia: G1('Sube o baja el nivel del agua y toca ▶: la piedra cae y el cronómetro mide.'),
    pie: 'Pon el nivel del agua y suelta la piedra.', alto: () => 250, ms: 2400,
    lanza: () => [300, 222],
    ini: p => ({ d: p.paso }),
    asas: p => [{ k: 'd', min: p.paso, max: p.max, paso: p.paso, inv: true, cara: XG.asa.v, en: v => [160, pzY(v.d)], de: (x, y) => (y - 44) / 2.2 }],
    logra: (v, p) => v.d === 5 * p.T * p.T,
    resultado(v, p) {
      const tf = Math.sqrt(v.d / 5);
      return `Con el agua a ${r2(v.d)} m, la piedra tardó ${n1(tf).toFixed(1)} s${v.d === 5 * p.T * p.T ? ': justo lo que marcó el cronómetro' : tf < p.T ? ': menos de lo que marcó el cronómetro' : ': más de lo que marcó el cronómetro'}.`;
    },
    sol: p => ({ d: 5 * p.T * p.T }), texto: p => `el agua está a ${5 * p.T * p.T} m`,
    aviso: () => 'La piedra no baja a una sola velocidad: parte de cero y va cada vez más rápido. Halla con qué velocidad llega, saca la media entre el comienzo y el final, y multiplícala por el tiempo.',
    bien: (v, p) => `A los ${p.T} s va a ${p.T} × 10 = ${10 * p.T} m/s. Su media es (0 + ${10 * p.T}) ÷ 2 = ${5 * p.T} m/s: en ${p.T} s baja ${5 * p.T} × ${p.T} = ${5 * p.T * p.T} m.`,
    lee: (v, p) => `$\\dfrac{0 + ${10 * p.T}}{2} \\cdot ${p.T} = ${5 * p.T * p.T}$ m`,
    dib(v, K, p, t, mem) {
      const tf = Math.sqrt(Math.max(0, v.d) / 5), tau = tf * t, y = t > 0 ? pzY(5 * tau * tau) : 38;
      let s = K.l(14, 44, 326, 44, 'lm') + K.r(120, 44, 80, 190, 'fc', 0) + K.r(120, pzY(v.d), 80, 234 - pzY(v.d), 'fa', 0) + K.r(110, 30, 14, 14, 'fz', 2) + K.r(196, 30, 14, 14, 'fz', 2);
      for (let d = 0; d <= p.max; d += 10) s += K.l(120, pzY(d), 127, pzY(d), 'lm') + K.t(112, pzY(d) + 4, d, 's tm', 'end');
      s += K.t(60, 28, 'hondo, en m', 's tm');
      mem.rastros.forEach(q => { s += K.l(132, pzY(q.v.d), 200, pzY(q.v.d), 'lm rastro'); });
      s += K.c(160, y, 5, 'fk');
      s += K.r(218, 56, 108, 54, 'fz', 6) + K.t(272, 74, 'cronómetro: toca', 's tc') + K.t(272, 92, `el agua a los ${p.T} s`, 's tc');
      s += K.t(272, 132, 'sin aire: gana', 's tm') + K.t(272, 148, '10 m/s cada segundo', 's tm');
      if (t > 0) s += K.r(226, 162, 92, 26, t >= 1 ? (v.d === 5 * p.T * p.T ? 'bien' : 'mal') : 'fc', 4) + K.t(272, 180, `${n1(tau).toFixed(1)} s`, 's');
      return s;
    },
  });

  // El saco que se lanza hacia abajo desde un globo: ya sale con velocidad y gana 10 m/s cada segundo.
  const SG = p => PL(44, 196, 270, 150, p.xm, p.ym);
  XG.tacto('movimiento-saco-globo', {
    guia: G1('Sube los tres puntos hasta la velocidad que lleva el saco en cada instante.'),
    pie: 'Arrastra los tres puntos de la gráfica.', alto: () => 232,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = SG(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => p.ts.every((t, i) => v[VK[i]] === p.v0 + 10 * t),
    sol: p => Object.fromEntries(p.ts.map((t, i) => [VK[i], p.v0 + 10 * t])), texto: p => p.ts.map(t => `${p.v0 + 10 * t} m/s`).join(', '),
    dib(v, K, p, f) {
      const g = SG(p), pts = [[0, p.v0], ...p.ts.map((t, i) => [t, v[VK[i]]])];
      let s = rejilla(K, g, 1, 10, { ex: 'segundos' }) + K.t(g.x0 - 5, 38, 'm/s', 's tm', 'end');
      s += K.c(84, 68, 15, 'fG') + K.l(76, 81, 80, 96, 'lm') + K.l(92, 81, 88, 96, 'lm') + K.r(78, 96, 12, 9, 'fz', 2) + K.r(98, 104, 7, 8, 'fk', 2) + K.ar(101, 114, 101, 128, 'lm');
      s += K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), 'la gr') + K.c(g.X(0), g.Y(p.v0), 5, 'fA') + K.t(g.X(0) + 9, g.Y(p.v0) - 8, `sale a ${p.v0} m/s`, 's ta', 'start');
      p.ts.forEach((t, i) => { s += K.f(f, K.c(g.X(t), g.Y(p.v0 + 10 * t), 4.5, v[VK[i]] === p.v0 + 10 * t ? 'fo' : 'fF')); });
      return s;
    },
    aviso: (v, p) => (p.ts.every((t, i) => v[VK[i]] === 10 * t) ? 'Así sería si el saco se soltara desde el reposo. Pero ya salía con velocidad: a lo que gana en la caída súmale la que traía.'
      : 'Sin aire, cada segundo gana 10 m/s: junta lo que gana en esos segundos y súmalo a la velocidad con que salió.'),
    bien: (v, p) => `Sale a ${p.v0} m/s y gana 10 cada segundo: ${p.ts.map(t => `${p.v0} + ${10 * t} = ${p.v0 + 10 * t}`).join(', ')} m/s.`,
    lee: (v, p) => `$v = ${p.v0} + 10\\,t$`,
  });

  // En movimiento: se lleva el cronómetro al instante pedido y se suelta el objeto: cae de verdad (v = 10 t, d = 5 t²).
  const SR = { S: t => 40 + t * 45 };
  XG.suelta('movimiento-suelta-reloj', {
    guia: G1('Lleva la marca del cronómetro al instante que pide el reto y suéltala: el objeto cae.'),
    alto: 200, ms: 2000, pie: 'Lleva el cronómetro al instante y suelta.',
    asa: () => ({ min: 0, max: 6, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [SR.S(x), 172], de: px => (px - 40) / 45 }),
    meta: t => (t.tipo === 'v' ? t.val / 10 : Math.sqrt(t.val / 5)),
    dib(t, x, K, p, f) {
      const tau = x * f, d = 5 * tau * tau, vel = 10 * tau, Y = m => 22 + m * 0.68, logro = t.tipo === 'v' ? 10 * x : 5 * x * x;
      let s = K.r(250, 14, 76, 8, 'fz', 2) + K.l(288, 22, 288, 146, 'ls');
      for (let m = 0; m <= 180; m += 30) s += K.l(288, Y(m), 294, Y(m), 'lm') + (m % 60 ? '' : K.t(300, Y(m) + 4, m, 's tm', 'start'));
      s += K.c(276, Y(Math.min(180, d)), 5, 'fk') + K.t(276, 158, 'm', 's tm');
      s += K.r(14, 14, 200, 30, 'fg', 6) + K.t(114, 34, t.tipo === 'v' ? `reto: que vaya a ${t.val} m/s` : `reto: que haya bajado ${t.val} m`, 's');
      s += K.t(24, 72, `tiempo: ${n1(tau).toFixed(1)} s`, 's tm', 'start') + K.t(24, 92, `va a ${n1(vel).toFixed(1)} m/s`, 's', 'start') + K.t(24, 112, `ha bajado ${n1(d).toFixed(1)} m`, 's', 'start');
      if (f >= 1) s += sello(K, 114, 136, 150, t.tipo === 'v' ? `${r2(logro)} m/s` : `${r2(logro)} m`, Math.abs(logro - t.val) < 1e-6);
      s += K.l(40, 172, 310, 172, 'lm gr');
      for (let q = 0; q <= 6; q++) s += K.l(SR.S(q), 167, SR.S(q), 177, 'lm') + K.t(SR.S(q), 194, q, 's tm');
      s += K.t(326, 194, 's', 's tm', 'end');
      return s;
    },
    falla: (t, x) => (t.tipo === 'v' ? `A los ${x} s va a ${r2(10 * x)} m/s, no a ${t.val}.` : `A los ${x} s ha bajado ${r2(5 * x * x)} m, no ${t.val}.`),
    cuenta: t => { const m = t.tipo === 'v' ? t.val / 10 : Math.sqrt(t.val / 5); return t.tipo === 'v' ? `$${t.val} \\div 10 = ${r2(m)}$ s` : `media $${r2(5 * m)}$ m/s: $${r2(5 * m)} \\cdot ${r2(m)} = ${t.val}$ m`; },
  });

  return { PL, rejilla, orbita };
})();
;
//#archivo js/games/cn-atomo.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-atomo» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNATOMO = (() => {
  const SIM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const NOM = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón', 'sodio', 'magnesio', 'aluminio', 'silicio', 'fósforo', 'azufre', 'cloro', 'argón', 'potasio', 'calcio'];
  const R = Math.round, r2 = x => Math.round(x * 100) / 100;
  const zde = z => Math.max(0, Math.min(20, R(z)));
  const carga = c => (c === 0 ? '0' : `${Math.abs(c)}${c > 0 ? '+' : '−'}`);
  const sub = n => (n === 1 ? '' : '₀₁₂₃₄₅₆'[n] || String(n));
  // Capas de un átomo con e electrones: 2, 8, 8 y lo que siga.
  const capas = e => { let q = Math.max(0, R(e)); const out = []; for (const c of [2, 8, 8, 18]) { if (q <= 0) break; out.push(Math.min(c, q)); q -= c; } return out; };
  const noble = e => [2, 10, 18].includes(R(e));
  // El átomo de capas: núcleo, anillos y electrones repartidos (los anillos vecinos giran al revés).
  const atomoD = (K, cx, cy, e, o = {}) => {
    const rs = o.r || [16, 27, 38, 49], cs = capas(e), rot = o.rot || 0, n = Math.max(cs.length, o.min || 1);
    let s = '';
    for (let i = 0; i < n; i++) s += K.arc(cx, cy, rs[i], 0, 360, 'ls');
    cs.forEach((k, i) => { for (let j = 0; j < k; j++) { const [x, y] = K.at(cx, cy, rs[i], 90 + j * 360 / k + rot * (i % 2 ? -1 : 1)); s += K.c(x, y, o.re || 3, 'fA'); } });
    return s + (o.sin ? '' : K.c(cx, cy, o.rn || 9, 'fg') + (o.nuc ? K.t(cx, cy + 4, o.nuc, 's') : ''));
  };
  const riel = (y0, y1, mn, mx) => ({ en: x => y0 + (x - mn) / (mx - mn) * (y1 - y0), de: y => mn + (y - y0) / (y1 - y0) * (mx - mn) });

  // ══ icf-cn-atomo-1 · El átomo y la tabla periódica ══

  // Isótopo e ion a la vez: tres rieles (protones, neutrones, electrones) cambian el átomo dibujado. El error típico se puede
  // armar: mover los protones (deja de ser el elemento). El nombre, la masa y la carga solo salen al comprobar.
  const II = { cx: 104, cy: 116, xs: { p: 222, n: 262, e: 302 }, r: riel(190, 60, 0, 10) };
  const iiSol = p => ({ p: p.p0, n: p.masa - p.p0, e: p.p0 - p.carga });
  XG.tacto('atomo-isotopo-ion', {
    guia: [['drag', 'Sube o baja cada riel: protones, neutrones y electrones. El átomo cambia con ellos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve los tres rieles: protones, neutrones y electrones.', alto: () => 236, vive: true,
    ini: p => ({ p: p.p0, n: p.n0, e: p.e0 }),
    asas: p => ['p', 'n', 'e'].map(k => ({ k, min: p.min[k], max: p.min[k] + 10, paso: 1, cara: XG.asa.v, en: v => [II.xs[k], II.r.en(v[k] - p.min[k])], de: (x, y) => p.min[k] + II.r.de(y) })),
    ok: (v, p) => { const s = iiSol(p); return v.p === s.p && v.n === s.n && v.e === s.e; },
    sol: iiSol, texto: p => { const s = iiSol(p); return `${s.p} protones, ${s.n} neutrones y ${s.e} electrones`; },
    dib(v, K, p, f, mem) {
      const np = R(v.p), nn = R(v.n), N = Math.max(1, np + nn), rot = f ? 0 : (mem.reloj || 0) * 14;
      let s = atomoD(K, II.cx, II.cy, v.e, { r: [30, 43, 56, 69], rot, sin: true }) + K.c(II.cx, II.cy, 19, 'fc');
      for (let i = 0, a = 0, b = 0; i < N; i++) {   // protones y neutrones revueltos en el núcleo
        const esP = (a < np && (b >= nn || a * nn <= b * np)); esP ? a++ : b++;
        const rr = 15 * Math.sqrt((i + 0.5) / N), g = i * 137.5 * Math.PI / 180;
        s += K.c(II.cx + rr * Math.cos(g), II.cy + rr * Math.sin(g), 2.3, esP ? 'fF' : 'fM');
      }
      [['p', 'protones', 'tf'], ['n', 'neutrones', 'tm'], ['e', 'electrones', 'ta']].forEach(([k, n, cl]) => {
        const x = II.xs[k];
        s += K.l(x, 60, x, 190, 'lm') + K.t(x, 36, k === 'p' ? 'p⁺' : k === 'n' ? 'n' : 'e⁻', `b ${cl}`) + K.t(x, 214, R(v[k]), 's');
        for (let q = 0; q <= 10; q += 5) s += K.l(x - 4, II.r.en(q), x + 4, II.r.en(q), 'lm');
      });
      const z = zde(v.p), bien = z === p.p0 && np + nn === p.masa && np - R(v.e) === p.carga;
      return s + K.f(f, K.r(14, 204, 180, 26, bien ? 'bien' : 'mal', 6) + K.t(104, 222, `${NOM[z] || '?'} ${np + nn} · carga ${carga(np - R(v.e))}`, 's'));
    },
    aviso: (v, p) => (v.p !== p.p0 ? `Cambiaste los protones: con ${v.p} ya no es ${NOM[p.p0]}, es ${NOM[zde(v.p)] || 'otro elemento'}. Un isótopo y un ion conservan el núcleo de protones.`
      : v.p + v.n !== p.masa ? `El número de masa suma protones y neutrones: tu átomo tiene masa ${v.p + v.n}. Los protones no se tocan: ajusta lo otro.`
        : `La carga compara protones con electrones: con ${v.p} protones y ${v.e} electrones tu carga es ${carga(v.p - v.e)}. Cada electrón de más suma una carga negativa.`),
    bien: (v, p) => { const s = iiSol(p); return `${s.p} protones: sigue siendo ${NOM[p.p0]}. Neutrones: ${p.masa} − ${s.p} = ${s.n}. Con ${s.e} electrones la carga es ${carga(p.carga)}.`; },
    lee: (v, p) => { const s = iiSol(p); return `$${p.masa} - ${s.p} = ${s.n};\\quad ${s.p} - ${s.e} = ${p.carga}$`; },
  });

  // La masa atómica de la tabla es un promedio: se reparten diez átomos entre el isótopo liviano y el pesado y se lanza la
  // muestra al medidor. La aguja dice el promedio de esa mezcla; la raya dorada es el valor de la tabla.
  const MZ = { y: 150, hy: 194, gy: 84 };
  const mzAvg = (v, p) => (v.k * p.b + (p.total - v.k) * p.a) / p.total;
  const mzG = (p, m) => 130 + (m - p.a) / (p.b - p.a) * 170;
  const mzSol = p => ({ k: R((p.prom - p.a) / (p.b - p.a) * p.total) });
  XG.ensayo('atomo-mezcla-isotopos', {
    guia: [['drag', 'Corre la raya: a su izquierda quedan los átomos pesados. Toca ▶ y el medidor saca el promedio.', { tile: '●', slot: 'ahí' }]],
    pie: 'Reparte los diez átomos entre los dos isótopos y lanza la muestra.', alto: () => 230, ms: 2200,
    lanza: () => [304, 30],
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [19 + v.k * 30, MZ.hy], de: x => (x - 19) / 30 }],
    logra: (v, p) => Math.abs(mzAvg(v, p) - p.prom) < 1e-6,
    resultado: (v, p) => `Con ${r2(v.k)} de ${p.sim} ${p.b} y ${r2(p.total - v.k)} de ${p.sim} ${p.a}, el promedio da ${mzAvg(v, p).toFixed(2)}.`,
    sol: mzSol, texto: p => `${mzSol(p).k} de cada ${p.total} átomos son ${p.nom} ${p.b}`,
    aviso: p => 'El promedio queda más cerca del isótopo que más abunda. Mira qué tan lejos está el valor de la tabla de cada isótopo: el más cercano manda.',
    bien: (v, p) => { const k = mzSol(p).k; return `(${k} × ${p.b} + ${p.total - k} × ${p.a}) ÷ ${p.total} = ${p.prom}: ${k} de cada ${p.total} átomos son ${p.nom} ${p.b}. Por eso la masa de la tabla trae decimales.`; },
    lee: (v, p) => `$\\dfrac{${r2(v.k)} \\cdot ${p.b} + ${r2(p.total - v.k)} \\cdot ${p.a}}{${p.total}} = ${r2(mzAvg(v, p))}$`,
    dib(v, K, p, t, mem) {
      const k = R(v.k), avg = mzAvg({ k }, p), cur = p.a + (avg - p.a) * t, hx = 19 + v.k * 30;
      // La casilla de la tabla.
      let s = K.r(14, 14, 86, 100, 'fc', 8) + K.t(28, 34, p.z, 's tm', 'start') + K.t(57, 72, p.sim, 'B') + K.t(57, 100, p.prom, 's tg');
      // El medidor: de la masa del liviano a la del pesado.
      s += K.l(mzG(p, p.a), MZ.gy, mzG(p, p.b), MZ.gy, 'lm gr') + K.t(mzG(p, p.a), MZ.gy + 18, p.a, 's tm') + K.t(mzG(p, p.b), MZ.gy + 18, p.b, 's tm')
        + K.l(mzG(p, p.prom), MZ.gy - 10, mzG(p, p.prom), MZ.gy + 6, 'lg gr') + K.t(mzG(p, p.prom), MZ.gy - 15, 'tabla', 's tg');
      mem.rastros.forEach(q => { s += K.c(mzG(p, mzAvg(q.v, p)), MZ.gy, 4, 'fM rastro'); });
      if (t > 0) s += K.c(mzG(p, cur), MZ.gy, 6, 'fA') + K.r(160, 106, 110, 22, t >= 1 ? (Math.abs(avg - p.prom) < 1e-6 ? 'bien' : 'mal') : 'fc', 4) + K.t(215, 121, `promedio ${cur.toFixed(2)}`, 's');
      // Los diez átomos de la muestra y la raya que los reparte.
      for (let i = 0; i < p.total; i++) { const pes = i < k, x = 34 + i * 30; s += K.c(x, MZ.y, pes ? 13 : 11, pes ? 'fa' : 'fc') + K.t(x, MZ.y + 4, pes ? p.b : p.a, 's'); }
      return s + K.l(hx, MZ.y - 20, hx, MZ.hy, 'la') + K.t(170, 222, `a la izquierda de la raya: ${p.nom} ${p.b}`, 's tm');
    },
  });

  // La casilla en la tabla: un marcador se mueve por los primeros veinte elementos (sin símbolos) y al lado se dibuja el átomo
  // de esa casilla. Hay que hallar el elemento con ciertas capas que forma cierto ion: periodo, electrones externos y octeto.
  const CT = { x0: 30, y0: 56, w: 24, h: 26, G: ['1', '2', '13', '14', '15', '16', '17', '18'] };
  const ctZ = (c, r) => { c = R(c); r = R(r); return r === 1 ? (c === 1 ? 1 : c === 8 ? 2 : 0) : r === 2 ? 2 + c : r === 3 ? 10 + c : r === 4 && c <= 2 ? 18 + c : 0; };
  const ionDe = z => { const cs = capas(z), u = cs[cs.length - 1] || 0; if (!z || noble(z) || u === 4) return 0; return cs.length === 1 ? 1 : u <= 3 ? u : u - 8; };
  const ctSol = p => { for (let r = 1; r <= 4; r++) for (let c = 1; c <= 8; c++) { const z = ctZ(c, r); if (z && capas(z).length === p.capas && ionDe(z) === p.carga) return { c, r }; } return { c: 1, r: 1 }; };
  XG.tacto('atomo-casilla-tabla', {
    guia: [['drag', 'Arrastra el marcador por la tabla: a la derecha se dibuja el átomo de esa casilla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el marcador por las casillas de la tabla.', alto: () => 236, vive: true,
    ini: () => ({ c: 1, r: 1 }),
    asas: () => [{ k: ['c', 'r'], min: [1, 1], max: [8, 4], paso: [1, 1], cara: XG.asa.xy, limita: v => ctZ(v.c, v.r) > 0,
      en: v => [CT.x0 + (v.c - 0.5) * CT.w, CT.y0 + (v.r - 0.5) * CT.h], de: (x, y) => [(x - CT.x0) / CT.w + 0.5, (y - CT.y0) / CT.h + 0.5] }],
    ok: (v, p) => { const z = ctZ(v.c, v.r); return z > 0 && capas(z).length === p.capas && ionDe(z) === p.carga; },
    sol: ctSol, texto: p => { const s = ctSol(p), z = ctZ(s.c, s.r); return `${NOM[z]}: periodo ${s.r}, grupo ${CT.G[s.c - 1]}`; },
    dib(v, K, p, f, mem) {
      const z = ctZ(v.c, v.r), cs = capas(z), u = cs[cs.length - 1] || 0, q = ionDe(z), so = ctSol(p);
      let s = K.t(126, 22, 'grupos', 's tm') + K.t(12, CT.y0 - 12, 'per.', 's tm');
      CT.G.forEach((g, i) => { s += K.t(CT.x0 + (i + 0.5) * CT.w, CT.y0 - 8, g, 's tm'); });
      for (let r = 1; r <= 4; r++) {
        s += K.t(CT.x0 - 12, CT.y0 + (r - 0.5) * CT.h + 4, r, 's tm');
        for (let c = 1; c <= 8; c++) {
          const zz = ctZ(c, r); if (!zz) continue;
          const x = CT.x0 + (c - 1) * CT.w, y = CT.y0 + (r - 1) * CT.h, yo = c === R(v.c) && r === R(v.r);
          s += K.r(x + 1, y + 1, CT.w - 2, CT.h - 2, yo ? 'fa' : 'fc', 3) + K.f(f, (c === so.c && r === so.r ? K.r(x + 1, y + 1, CT.w - 2, CT.h - 2, 'bien', 3) : '') + K.t(x + CT.w / 2, y + 18, SIM[zz], 's'));
        }
      }
      s += K.t(278, 40, 'átomo de la casilla', 's tm') + (z ? atomoD(K, 282, 108, z, { r: [12, 22, 32, 42], rot: f ? 0 : (mem.reloj || 0) * 12, rn: 6 }) : '');
      if (z) s += K.f(f, K.t(170, 196, `${NOM[z]}: ${cs.length} ${cs.length === 1 ? 'capa' : 'capas'} y ${u} ${u === 1 ? 'electrón externo' : 'electrones externos'}`, 's')
        + K.t(170, 216, q ? `${q > 0 ? 'suelta' : 'gana'} ${Math.abs(q)}: su ion tiene carga ${carga(q)}` : 'no forma iones con facilidad', `s ${q === p.carga && cs.length === p.capas ? 'to' : 'tf'}`));
      return s;
    },
    aviso(v, p) {
      const z = ctZ(v.c, v.r), cs = capas(z), u = cs[cs.length - 1] || 0, q = ionDe(z);
      return cs.length !== p.capas ? `El periodo dice las capas: tu casilla tiene ${cs.length} y se piden ${p.capas}. Cambia de fila.`
        : `Tu casilla tiene ${u} ${u === 1 ? 'electrón externo' : 'electrones externos'}: ${q ? `para quedar completa ${q > 0 ? 'suelta' : 'gana'} ${Math.abs(q)} y su ion es ${carga(q)}` : 'no forma iones'}. Busca la columna cuyo ion sea ${carga(p.carga)}.`;
    },
    bien: (v, p) => { const s = ctSol(p), z = ctZ(s.c, s.r), cs = capas(z); return `${p.capas} capas: periodo ${s.r}. Un ion ${carga(p.carga)} ${p.carga < 0 ? 'ganó' : 'soltó'} ${Math.abs(p.carga)} electrones para completar su capa: tenía ${cs[cs.length - 1]} externos, grupo ${CT.G[s.c - 1]}. Es el ${NOM[z]}.`; },
    lee: (v, p) => { const s = ctSol(p), cs = capas(ctZ(s.c, s.r)); return `$${cs.join(' + ')} = ${ctZ(s.c, s.r)}$ electrones`; },
  });

  // El salto que emite luz: se escoge de qué nivel sale el electrón y a cuál llega; al lanzar, salta y la luz sale (o entra).
  // Niveles del hidrógeno: la energía de la luz es 13.6 (1/b² − 1/a²) eV; los que llegan al nivel 2 se ven.
  const SL = { Y: [0, 200, 150, 112, 84, 64], xa: 70, xb: 270, xe: 170 };
  const slY = n => { const a = Math.max(1, Math.min(5, n)), i = Math.floor(a), j = Math.min(5, i + 1); return SL.Y[i] + (SL.Y[j] - SL.Y[i]) * (a - i); };
  const slN = y => { let m = 1; for (let n = 2; n <= 5; n++) if (Math.abs(SL.Y[n] - y) < Math.abs(SL.Y[m] - y)) m = n; return m; };
  const slE = (a, b) => r2(13.6 * Math.abs(1 / (b * b) - 1 / (a * a)));
  const slColor = e => (e > 3.1 ? 'ultravioleta, que no se ve' : e < 1.65 ? 'infrarroja, que no se ve' : e < 2 ? 'roja' : e < 2.7 ? 'verde azulada' : 'violeta');
  const slOk = (v, p) => R(v.b) === p.llega && R(v.a) === p.llega + 1;
  XG.ensayo('atomo-salto-luz', {
    guia: [['drag', 'A la izquierda, el nivel de donde sale el electrón; a la derecha, a cuál llega. Toca ▶ y salta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge de qué nivel sale el electrón y a cuál llega, y lánzalo.', alto: () => 240, ms: 2000, vive: true,
    lanza: () => [314, 220],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [['a', SL.xa], ['b', SL.xb]].map(([k, x]) => ({ k, min: 1, max: 5, paso: 1, cara: XG.asa.v, en: v => [x, slY(v[k])], de: (px, y) => slN(y) })),
    logra: slOk,
    resultado: v => { const a = R(v.a), b = R(v.b); return a > b ? `Bajó del nivel ${a} al ${b} y emitió luz de ${slE(a, b)} eV (${slColor(slE(a, b))}).` : a < b ? `Subió del nivel ${a} al ${b}: para eso absorbió energía, no emitió luz.` : 'El electrón no cambió de nivel: ni absorbe ni emite luz.'; },
    sol: p => ({ a: p.llega + 1, b: p.llega }), texto: p => `del nivel ${p.llega + 1} al nivel ${p.llega}`,
    aviso: () => 'Para emitir luz el electrón tiene que bajar, y debe terminar en el nivel pedido. Cuanto más corto es el salto, menos energía lleva la luz.',
    bien: (v, p) => `Del ${p.llega + 1} al ${p.llega}: baja (emite), termina donde se pide y es el salto más corto hacia ese nivel: ${slE(p.llega + 1, p.llega)} eV, luz ${slColor(slE(p.llega + 1, p.llega))}.`,
    lee: v => { const a = R(v.a), b = R(v.b); return a === b ? '' : `$13.6\\left(\\tfrac{1}{${Math.min(a, b)}^2} - \\tfrac{1}{${Math.max(a, b)}^2}\\right) = ${slE(a, b)}$ eV`; },
    dib(v, K, p, t, mem) {
      const ya = slY(v.a), yb = slY(v.b), sube = v.a < v.b, baja = v.a > v.b;
      let s = K.t(SL.xa, 32, 'sale de', 's tm') + K.t(SL.xb, 32, 'llega a', 's tm');
      for (let n = 1; n <= 5; n++) s += K.l(40, SL.Y[n], 300, SL.Y[n], n === p.llega ? 'lg' : 'lm') + K.t(8, SL.Y[n] + 4, `n=${n}`, 's tm', 'start');
      mem.rastros.forEach((q, i) => { s += K.l(SL.xe - 30 - i * 12, slY(q.v.a), SL.xe - 30 - i * 12, slY(q.v.b), 'lm rastro') + K.c(SL.xe - 30 - i * 12, slY(q.v.b), 3, 'fM rastro'); });
      if (t <= 0) return s + K.ar(SL.xe, ya, SL.xe, yb, 'lm d') + K.c(SL.xe, ya + Math.sin((mem.reloj || 0) * 3) * 1.5, 6, 'fA');
      const u = Math.min(1, t * 2), w = Math.max(0, t * 2 - 1), ye = ya + (yb - ya) * (sube ? w : u);
      const onda = (x0, x1, y) => { const pts = []; for (let x = x0; x <= x1 + 0.01; x += 4) pts.push([x, y + Math.sin((x - x0) / 5) * 5]); return pts.length > 1 ? K.pl(pts, 'lg gr') : ''; };
      if (baja && w > 0) s += onda(SL.xe + 10, SL.xe + 10 + w * 116, yb - 14);
      if (sube) s += onda(46 + u * 60, 46 + u * 60 + 54, ya - 14);
      s += K.c(SL.xe, ye, 6, 'fA');
      if (t >= 1) s += K.r(100, 6, 140, 22, slOk(v, p) ? 'bien' : 'mal', 4) + K.t(170, 21, baja ? `emite ${slE(R(v.a), R(v.b))} eV` : sube ? 'absorbe energía' : 'no hay salto', 's');
      return s;
    },
  });

  // La lámina de oro: se ve el resultado (casi todas las partículas pasan derecho, una rebota) y se arma la causa: el tamaño del
  // núcleo. Trece partículas en fila; rebota la que le pega al núcleo. Escala exagerada: el núcleo real es miles de veces menor.
  const LO = { cx: 150, cy: 118, R: 64, n: 13, sp: 9, u: 6 };
  const loDy = i => (i - (LO.n - 1) / 2) * LO.sp;
  const loPega = (v, i) => Math.abs(loDy(i)) < v.r * LO.u - 1e-9;
  const loCuenta = v => Array.from({ length: LO.n }, (_, i) => loPega(v, i)).filter(Boolean).length;
  XG.ensayo('atomo-lamina-oro', {
    guia: [['drag', 'Arrastra el borde del núcleo para agrandarlo o encogerlo y toca ▶: salen las partículas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Cambia el tamaño del núcleo y dispara las partículas.', alto: () => 236, ms: 2400,
    lanza: () => [310, 214],
    ini: p => ({ r: p.ini }),
    asas: () => [{ k: 'r', min: 0, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LO.cx + v.r * LO.u, LO.cy], de: x => (x - LO.cx) / LO.u }],
    logra: (v, p) => loCuenta(v) === p.rebotan,
    resultado: v => { const m = loCuenta(v); return `Con ese núcleo ${m === 1 ? 'rebotó 1' : `rebotaron ${m}`} de ${LO.n} y ${LO.n - m === 1 ? 'pasó 1' : `pasaron ${LO.n - m}`} derecho.`; },
    sol: () => ({ r: 1 }), texto: () => 'un núcleo diminuto en el centro: casi todo el átomo es vacío',
    aviso: () => 'Si casi todas pasan derecho, casi todo el átomo está vacío. Pero una rebotó: le pegó de frente a algo pequeño y muy pesado, que sí tiene que estar.',
    bien: (v, p) => `Un núcleo diminuto en un átomo casi vacío: solo la partícula que va justo al centro rebota. Así se descubrió el núcleo; en el átomo real es todavía miles de veces más pequeño.`,
    lee: v => `rebotan ${loCuenta(v)} de ${LO.n}`,
    dib(v, K, p, t, mem) {
      const rp = Math.max(0, v.r * LO.u);
      let s = K.r(4, LO.cy - 62, 12, 124, 'fz', 3) + K.l(322, LO.cy - 66, 322, LO.cy + 66, 'lm gr') + K.arc(LO.cx, LO.cy, LO.R, 0, 360, 'lm d');
      mem.rastros.forEach(q => { s += K.arc(LO.cx, LO.cy, Math.max(1, q.v.r * LO.u), 0, 360, 'lm rastro'); });
      s += rp > 0 ? K.c(LO.cx, LO.cy, rp, 'fF') : '';
      [[-34, -30], [26, 38], [40, -22], [-22, 44]].forEach(([a, b], i) => { s += K.c(LO.cx + a, LO.cy + b, 2.5, 'fA'); });
      for (let i = 0; i < LO.n; i++) {
        const dy = loDy(i), y0 = LO.cy + dy;
        let x = 16 + 306 * t, y = y0;
        if (loPega(v, i)) { const xh = LO.cx - Math.sqrt(Math.max(0, rp * rp - dy * dy)), th = (xh - 16) / 306; if (t > th) { x = xh - (t - th) * 306; y = y0 + (dy < 0 ? -1 : dy > 0 ? 1 : 0) * (t - th) * 70; } }
        if (x > 10) s += K.c(x, y, 3, 'fG') + (t > 0 && t < 1 ? K.l(x - 8 * (x < 16 + 306 * t - 1 ? -1 : 1), y, x, y, 'lg') : '');
      }
      const m = loCuenta(v);
      s += t >= 1 ? K.r(70, 8, 200, 24, m === p.rebotan ? 'bien' : 'mal', 4) + K.t(170, 25, `rebotan ${m} · pasan ${LO.n - m}`, 's')
        : K.t(170, 25, `en el experimento: rebota ${p.rebotan}, pasan ${LO.n - p.rebotan}`, 's tg');
      return s + K.t(150, 214, 'átomo de oro (núcleo en rojo)', 's tm');
    },
  });

  // Cuatro átomos en su lugar de la tabla: se estira cada uno hasta que los tamaños queden en el orden real. Hay cuatro tallas
  // y cuatro átomos: solo un orden cumple las dos reglas (crece al bajar, se encoge al avanzar). Los radios salen al comprobar.
  const CR = { na: [60, 78, 'Na', 186], mg: [150, 78, 'Mg', 160], cl: [280, 78, 'Cl', 100], k: [60, 178, 'K', 227] };
  const crR = n => 10 + n * 7;
  const crSol = { na: 3, mg: 2, cl: 1, k: 4 };
  XG.tacto('atomo-crece-radio', {
    guia: [['drag', 'Arrastra el borde de cada átomo para agrandarlo o encogerlo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el borde de cada átomo.', alto: () => 236,
    ini: () => ({ na: 2, mg: 2, cl: 2, k: 2 }),
    asas: () => Object.keys(CR).map(k => ({ k, min: 1, max: 4, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CR[k][0] + crR(v[k]), CR[k][1]], de: x => (x - CR[k][0] - 10) / 7 })),
    ok: v => v.k > v.na && v.na > v.mg && v.mg > v.cl,
    sol: () => ({ ...crSol }), texto: () => 'potasio > sodio > magnesio > cloro',
    dib(v, K, p, f) {
      let s = K.t(60, 20, 'grupo 1', 's tm') + K.t(150, 20, 'grupo 2', 's tm') + K.t(280, 20, 'grupo 17', 's tm') + K.t(215, 82, '· · ·', 's tm')
        + K.t(215, 124, 'periodo 3', 's tm') + K.t(118, 182, 'periodo 4', 's tm', 'start');
      Object.keys(CR).forEach(k => {
        const [x, y, sim, pm] = CR[k];
        s += K.c(x, y, crR(v[k]), 'fa') + K.t(x, y + 5, sim) + K.f(f, K.arc(x, y, crR(crSol[k]), 0, 360, R(v[k]) === crSol[k] ? 'lo gr' : 'lf gr'));
      });
      return s + K.f(f, K.t(118, 202, 'radios: K 227 pm · Na 186 pm', 's tg', 'start') + K.t(118, 220, 'Mg 160 pm · Cl 100 pm', 's tg', 'start'));
    },
    aviso: v => (!(v.k > v.na) ? 'El potasio está justo debajo del sodio, en el mismo grupo: tiene una capa de electrones más. Eso se tiene que notar en el tamaño.'
      : 'Sodio, magnesio y cloro están en el mismo periodo: tienen las mismas capas, pero cada paso a la derecha suma un protón que jala los electrones hacia adentro.'),
    bien: () => 'Al bajar por el grupo hay una capa más: K es mayor que Na. Al avanzar por el periodo el núcleo jala más: Na, Mg y Cl se van encogiendo.',
    lee: () => '$227 > 186 > 160 > 100$ pm',
  });

  // En movimiento: se quitan o se ponen electrones al átomo y, al soltar, se ve si la última capa quedó completa por el camino corto.
  const OC = { cx: 170, cy: 100, y: 206, u: 30 };
  const ocMeta = z => [2, 10, 18].reduce((m, g) => (Math.abs(g - z) < Math.abs(m - z) ? g : m), 2);
  XG.suelta('atomo-octeto-suelta', {
    guia: [['drag', 'Lleva la ficha a la izquierda para quitar electrones o a la derecha para ponerlos, y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1500, pie: 'Quita o pon electrones y suelta.',
    asa: t => ({ min: t.z - 4, max: t.z + 4, paso: 1, ini: t.z, cara: XG.asa.h, en: x => [OC.cx + (x - t.z) * OC.u, OC.y], de: px => t.z + (px - OC.cx) / OC.u }),
    meta: t => ocMeta(t.z),
    dib(t, x, K, p, f) {
      const e = R(x), cs = capas(e), u = cs[cs.length - 1] || 0, ok = e === ocMeta(t.z), q = t.z - e;
      let s = atomoD(K, OC.cx, OC.cy, e, { r: [20, 34, 48, 62], rot: f * 40, rn: 12, nuc: SIM[t.z], min: 3 });
      s += K.l(OC.cx - 4 * OC.u, OC.y, OC.cx + 4 * OC.u, OC.y, 'lm');
      for (let i = -4; i <= 4; i++) s += K.l(OC.cx + i * OC.u, OC.y - 4, OC.cx + i * OC.u, OC.y + 4, i ? 'lm' : 'la gr');
      s += K.t(34, OC.y + 4, 'quita', 's tm') + K.t(308, OC.y + 4, 'pone', 's tm') + K.t(22, 26, `${NOM[t.z]}`, 's', 'start') + K.t(22, 44, `${t.z} protones`, 's tm', 'start');
      if (f >= 1) s += K.r(230, 14, 100, 40, ok ? 'bien' : 'mal', 6) + K.t(280, 31, noble(e) ? 'capa completa' : `última capa: ${u}`, 's') + K.t(280, 47, `carga ${carga(q)}`, 's');
      return s;
    },
    falla: (t, x) => (noble(x) ? `Quedó completa, pero moviste ${Math.abs(x - t.z)} electrones: hay un camino más corto hacia otra capa completa.`
      : `Con ${x} electrones la última capa queda con ${capas(x).pop() || 0}: no está completa.`),
    cuenta: t => { const m = ocMeta(t.z); return `$${t.z} ${m > t.z ? '+' : '-'} ${Math.abs(m - t.z)} = ${m}$ electrones: ${SIM[t.z]} con carga ${carga(t.z - m)}`; },
  });

  // ══ icf-cn-atomo-2 · Tipos de enlace ══

  // Cada enlace covalente es un par compartido que cuenta para los dos: se le ponen hidrógenos a dos átomos hasta que cada uno
  // vea ocho electrones a su alrededor. La cuenta solo sale al comprobar.
  const CH = { xs: [90, 250], cy: 96, y: 206 };
  const chPos = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  XG.tacto('atomo-comparte-hidrogenos', {
    guia: [['drag', 'Corre cada ficha para ponerle o quitarle hidrógenos al átomo de arriba.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ponle hidrógenos a cada átomo con su ficha.', alto: () => 236,
    ini: () => ({ a: 0, b: 0 }),
    asas: () => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 4, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CH.xs[i] - 40 + v[k] * 20, CH.y], de: x => (x - CH.xs[i] + 40) / 20 })),
    ok: (v, p) => p.at[0].e + v.a === 8 && p.at[1].e + v.b === 8,
    sol: p => ({ a: 8 - p.at[0].e, b: 8 - p.at[1].e }), texto: p => p.at.map(a => `${a.n} con ${8 - a.e} hidrógenos`).join(' y '),
    dib(v, K, p, f) {
      let s = '';
      ['a', 'b'].forEach((k, i) => {
        const A = p.at[i], cx = CH.xs[i], n = R(v[k]), tot = A.e + n;
        s += K.t(cx, 22, `${A.n}: ${A.e} externos`, 's tm') + K.c(cx, CH.cy, 20, 'fa') + K.t(cx, CH.cy + 5, A.s);
        for (let j = 0; j < 4; j++) {
          const [dx, dy] = chPos[j], px = cx + dx * 30, py = CH.cy + dy * 30;
          if (j < n) s += K.c(cx + dx * 50, CH.cy + dy * 50, 11, 'fc') + K.t(cx + dx * 50, CH.cy + dy * 50 + 4, 'H', 's') + K.c(px - dy * 4, py - dx * 4, 2.6, 'fA') + K.c(px + dy * 4, py + dx * 4, 2.6, 'fG');
        }
        for (let j = 0; j < A.e - n; j++) { const [x, y] = K.at(cx, CH.cy, 27, 45 + j * 90 + (j > 3 ? 14 : 0)); s += K.c(x, y, 2.6, 'fA'); }   // los que no comparte
        s += K.l(cx - 40, CH.y, cx + 40, CH.y, 'lm');
        for (let j = 0; j <= 4; j++) s += K.l(cx - 40 + j * 20, CH.y - 3, cx - 40 + j * 20, CH.y + 3, 'lm');
        s += K.f(f, K.r(cx - 52, 166, 104, 22, tot === 8 ? 'bien' : 'mal', 4) + K.t(cx, 181, `${A.e} + ${n} = ${tot} electrones`, 's'));
      });
      return s + K.t(170, 232, 'hidrógenos que le pones a cada uno', 's tm');
    },
    aviso(v, p) { const i = p.at[0].e + v.a === 8 ? 1 : 0, A = p.at[i], n = i ? v.b : v.a; return `Con ${n} ${n === 1 ? 'hidrógeno' : 'hidrógenos'}, el ${A.n} ve ${A.e + n} electrones a su alrededor: los suyos más uno por cada par compartido. Tienen que ser ocho, ni más ni menos.`; },
    bien: (v, p) => p.at.map(a => `El ${a.n} tiene ${a.e} y le faltan ${8 - a.e}: comparte ${8 - a.e} pares con ${8 - a.e} hidrógenos.`).join(' '),
    lee: (v, p) => `$${p.at[0].e} + ${8 - p.at[0].e} = 8;\\quad ${p.at[1].e} + ${8 - p.at[1].e} = 8$`,
  });

  // ¿Dónde queda el par de electrones? Tres parejas con su electronegatividad a la vista: el par se deja en el centro (apolar),
  // corrido hacia el que jala más (polar) o del todo en el otro átomo (iónico).
  const JP = { ys: [48, 118, 188], xa: 90, xb: 250, u: 36 };
  const jpSol = P => { const d = r2(P.jb - P.ja), m = Math.abs(d) < 0.4 ? 0 : Math.abs(d) < 1.8 ? 1 : 2; return d < 0 ? -m : m; };
  const jpTipo = ['apolar', 'polar', 'iónico'];
  XG.tacto('atomo-jala-par', {
    guia: [['drag', 'Arrastra cada par de electrones: al centro, hacia un átomo o del todo dentro de él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el par de electrones de cada pareja.', alto: () => 232, vive: true,
    ini: p => Object.fromEntries(p.pares.map((P, i) => [`e${i}`, P.ini || 0])),
    asas: p => p.pares.map((P, i) => ({ k: `e${i}`, min: -2, max: 2, paso: 1, teclaH: true, r: 14, en: v => [170 + v[`e${i}`] * JP.u, JP.ys[i]], de: x => (x - 170) / JP.u,
      cara: (x, y) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="13"/></g>` })),
    ok: (v, p) => p.pares.every((P, i) => v[`e${i}`] === jpSol(P)),
    sol: p => Object.fromEntries(p.pares.map((P, i) => [`e${i}`, jpSol(P)])),
    texto: p => p.pares.map(P => `${P.a}–${P.b}: ${jpTipo[Math.abs(jpSol(P))]}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.pares.forEach((P, i) => {
        const y = JP.ys[i], e = v[`e${i}`], x = 170 + e * JP.u, so = jpSol(P), w = f ? 0 : Math.sin((mem.reloj || 0) * 4 + i * 2) * 1.6;
        s += K.l(JP.xa, y, JP.xb, y, 'ls') + K.c(JP.xa, y, 22, 'fc') + K.c(JP.xb, y, 22, 'fc') + K.t(JP.xa - 8, y + 5, P.a, '', 'end') + K.t(JP.xb + 8, y + 5, P.b, '', 'start');
        s += K.t(24, y + 4, `jala ${P.ja.toFixed(1)}`, 's tm', 'start') + K.t(316, y + 4, `jala ${P.jb.toFixed(1)}`, 's tm', 'end');
        s += K.c(x - 5, y + w, 3.4, 'fG') + K.c(x + 5, y - w, 3.4, 'fG');
        s += K.f(f, K.t(170, y - 24, `${jpTipo[Math.abs(so)]}${so ? `: se ${Math.abs(so) === 2 ? 'lo queda' : 'corre hacia'} ${so > 0 ? P.b : P.a}` : ': al centro'}`, `s ${R(e) === so ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.pares.findIndex((P, j) => v[`e${j}`] !== jpSol(P)), P = p.pares[Math.max(0, i)], so = jpSol(P), e = v[`e${Math.max(0, i)}`];
      return so === 0 ? `${P.a} y ${P.b} jalan con la misma fuerza: ninguno le gana el par al otro.`
        : e * so <= 0 ? `Entre ${P.a} y ${P.b}, compara los dos números: el par se va hacia el que jala más fuerte, y aquí no jalan igual.`
          : Math.abs(so) === 2 ? `Entre ${P.a} y ${P.b} la diferencia es enorme (${r2(Math.abs(P.jb - P.ja))}): el que jala más ya no comparte.`
            : `${P.a} y ${P.b} jalan distinto, pero la diferencia (${r2(Math.abs(P.jb - P.ja))}) no alcanza para arrancar el electrón: sigue compartido.`;
    },
    bien: (v, p) => p.pares.map(P => { const so = jpSol(P), d = r2(Math.abs(P.jb - P.ja)); return `${P.a}–${P.b}: diferencia ${d}, ${jpTipo[Math.abs(so)]}.`; }).join(' ') + ' Igual, se comparte parejo; algo distinta, el par se corre; muy distinta, pasa completo.',
    lee: (v, p) => `$${p.pares.map(P => `${Math.max(P.ja, P.jb)} - ${Math.min(P.ja, P.jb)} = ${r2(Math.abs(P.jb - P.ja))}`).join(';\\ ')}$`,
  });

  // El probador de conductividad: antes de probar, se predice en cada muestra si el bombillo enciende. Luego el probador pasa de
  // verdad por las cuatro. Conduce lo que tiene cargas que se mueven: un metal, o iones sueltos en un líquido.
  const PB = { x: i => 46 + i * 82, si: 172, no: 206 };
  const pbConduce = m => (m.tipo === 'metal' || (m.tipo === 'ion' && m.est !== 'solido') ? 1 : 0);
  const pbSol = p => Object.fromEntries(p.muestras.map((m, i) => [`m${i}`, pbConduce(m)]));
  const pbOk = (v, p) => p.muestras.every((m, i) => R(v[`m${i}`]) === pbConduce(m));
  XG.ensayo('atomo-probador-bombillo', {
    guia: [['drag', 'En cada muestra, sube la ficha a «sí» si crees que el bombillo enciende. Luego toca ▶.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice con qué muestras enciende el bombillo y lanza el probador.', alto: () => 232, ms: 3000, intentos: 2,
    lanza: () => [312, 28],
    ini: p => Object.fromEntries(p.muestras.map((m, i) => [`m${i}`, 0])),
    asas: p => p.muestras.map((m, i) => ({ k: `m${i}`, min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [PB.x(i), v[`m${i}`] > 0.5 ? PB.si : PB.no], de: (x, y) => (y < (PB.si + PB.no) / 2 ? 1 : 0) })),
    logra: pbOk,
    resultado: (v, p) => `Acertaste ${p.muestras.filter((m, i) => R(v[`m${i}`]) === pbConduce(m)).length} de las ${p.muestras.length} muestras.`,
    sol: pbSol, texto: p => `enciende con: ${p.muestras.filter(pbConduce).map(m => m.n.join(' ')).join(' y ')}`,
    aviso: () => 'El bombillo enciende si hay cargas que puedan moverse: electrones libres en un metal o iones sueltos en un líquido. Iones fijos o moléculas sin carga no sirven.',
    bien: (v, p) => p.bien,
    lee: () => '',
    dib(v, K, p, t, mem) {
      let s = t > 0 ? '' : K.t(150, 32, '¿con cuáles enciende el bombillo?', 's tm');
      s += K.t(4, PB.si + 4, 'sí', 's tm', 'start') + K.t(4, PB.no + 4, 'no', 's tm', 'start');
      p.muestras.forEach((m, i) => {
        const x = PB.x(i), si = R(v[`m${i}`]) === 1, c = pbConduce(m), ya = t > 0 && t >= (i + 0.6) / p.muestras.length;
        if (m.tipo === 'metal') s += K.pl([[x - 24, 100], [x - 12, 84], [x, 100], [x + 12, 84], [x + 24, 100]], 'lg gr');
        else if (m.est === 'solido') s += [[-12, 98], [0, 98], [12, 98], [-6, 88], [6, 88], [0, 78]].map(([a, b]) => K.r(x + a - 5, b, 10, 10, 'fc', 2)).join('');
        else s += K.r(x - 22, 60, 44, 50, 'fc', 5) + K.r(x - 20, 76, 40, 32, m.tipo === 'ion' ? 'fa' : 'fg', 3);
        s += K.t(x, 128, m.n[0], 's') + K.t(x, 142, m.n[1], 's');
        s += K.l(x, PB.si, x, PB.no, 'ls');
        mem.rastros.forEach((q, j) => { s += K.c(x + 18 + j * 8, R(q.v[`m${i}`]) ? PB.si : PB.no, 3, 'fM rastro'); });
        if (ya) {
          s += K.l(x - 6, 46, x - 6, 86, 'lm gr') + K.l(x + 6, 46, x + 6, 86, 'lm gr') + K.c(x, 32, 10, c ? 'fG' : 'fc');
          if (c) s += [0, 60, 120, 180].map(g => { const [a, b] = K.at(x, 32, 13, g), [a2, b2] = K.at(x, 32, 18, g); return K.l(a, b, a2, b2, 'lg'); }).join('');
          s += K.c(x, si ? PB.si : PB.no, 18, `fn ${si === !!c ? 'bien' : 'mal'}`);
        }
        if (t > 0) s += K.c(x, si ? PB.si : PB.no, 6, 'fF');
      });
      return s;
    },
  });

  // La estufa y la bandera: tres sólidos sin nombre con lo que se sabe de cómo conducen. Se marca cuál es el de moléculas y se
  // escoge una temperatura que lo funda solo a él. Los puntos de fusión no se ven: los delata la corrida.
  const EM = { x: i => 70 + i * 100, yb: 146, yt: 204, t0: 40, tw: 220, min: 50, max: 1000 };
  const emX = T => EM.t0 + (T - EM.min) / (EM.max - EM.min) * EM.tw;
  const emMol = p => p.muestras.findIndex(m => m.tipo === 'mol');
  const emFunde = (v, p) => p.muestras.map((m, i) => (m.pf < v.T ? i : -1)).filter(i => i >= 0);
  const emOk = (v, p) => { const f = emFunde(v, p); return f.length === 1 && f[0] === emMol(p) && R(v.m) === emMol(p); };
  XG.ensayo('atomo-estufa-molecular', {
    guia: [['drag', 'Lleva la bandera al sólido de moléculas y corre la perilla de la estufa. Toca ▶ para calentar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Marca el sólido de moléculas, escoge la temperatura y enciende la estufa.', alto: () => 236, ms: 2600,
    lanza: () => [314, 208],
    ini: () => ({ T: EM.min, m: 0 }),
    asas: () => [{ k: 'm', min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [EM.x(v.m), EM.yb], de: x => (x - 70) / 100 },
      { k: 'T', min: EM.min, max: EM.max, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [emX(v.T), EM.yt], de: x => EM.min + (x - EM.t0) / EM.tw * (EM.max - EM.min) }],
    logra: emOk,
    resultado(v, p) {
      const f = emFunde(v, p), L = f.map(i => p.muestras[i].l);
      return `A ${R(v.T)} °C ${L.length ? `${L.length === 1 ? 'fundió' : 'fundieron'} ${L.join(' y ')}` : 'no fundió ninguno'}.${f.length === 1 && f[0] === emMol(p) && R(v.m) !== emMol(p) ? ' Pero la bandera no está en el de moléculas.' : ''}`;
    },
    sol: p => ({ T: p.sol, m: emMol(p) }), texto: p => `bandera en ${p.muestras[emMol(p)].l} y una temperatura entre su punto de fusión y el del siguiente`,
    aviso: () => 'El que nunca conduce no tiene iones ni electrones libres: es de moléculas, y entre moléculas la unión es débil: se sueltan con poco calor. Los otros dos piden mucho más.',
    bien: (v, p) => p.bien,
    lee: (v, p) => `${p.muestras.map(m => `${m.l}: ${m.pf} °C`).join(' · ')}`,
    dib(v, K, p, t, mem) {
      const Tc = t > 0 ? 20 + (v.T - 20) * t : 20, gana = emOk(v, p);
      let s = '';
      p.muestras.forEach((m, i) => {
        const x = EM.x(i), fund = t > 0 && m.pf < Tc;
        s += K.r(x - 44, 8, 88, 46, 'fc', 6) + K.t(x - 36, 26, m.l, 'b', 'start') + K.t(x + 38, 24, m.d[0], 's tm', 'end') + K.t(x + 38, 40, m.d[1], 's tm', 'end');
        s += K.p([[x - 26, 70], [x + 26, 70], [x + 18, 108], [x - 18, 108]], 'fz') + (fund ? K.r(x - 19, 92, 38, 12, 'fa', 5) : K.r(x - 11, 80, 22, 24, 'fg', 2));
        if (t > 0) s += K.p([[x - 8, 124], [x, 124 - 6 - 8 * t], [x + 8, 124]], 'fF');
        if (t >= 1) s += K.t(x, 124, fund ? 'fundió' : 'sólido', `s ${fund ? 'ta' : 'tm'}`);
      });
      s += K.t(EM.x(v.m), EM.yb + 26, 'moléculas', 's ta') + (t >= 1 ? K.c(EM.x(v.m), EM.yb, 19, `fn ${gana ? 'bien' : 'mal'}`) + K.c(EM.x(v.m), EM.yb, 6, 'fF') : '');
      s += K.l(EM.t0, EM.yt, EM.t0 + EM.tw, EM.yt, 'lm gr');
      for (let T = 100; T <= EM.max; T += 100) s += K.l(emX(T), EM.yt - 4, emX(T), EM.yt + 4, 'lm') + (T % 500 ? '' : K.t(emX(T), EM.yt + 22, T, 's tm'));
      mem.rastros.forEach(q => { s += K.c(emX(q.v.T), EM.yt - 12, 3.5, 'fM rastro'); });
      return s + K.t(EM.t0, EM.yt + 22, 'estufa', 's tm', 'start') + K.t(EM.t0 + EM.tw + 6, EM.yt - 12, `${R(t > 0 ? Tc : v.T)} °C`, 's ta', 'end');
    },
  });

  // La pareja en la tabla: el tercer periodo con sus electrones externos. Arriba se marca el que entrega (M) y abajo el que
  // recibe (X) para que salga la fórmula pedida: hay que saber quién es metal y que las cargas sumen cero.
  const PT = { x0: 26, w: 36, y: 84, ym: 60, yx: 150 };
  const ptX = c => PT.x0 + (c - 0.5) * PT.w;
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const ptFormula = (m, x) => { const g = 8 - x, d = mcd(m, g); return `${SIM[10 + m]}${sub(g / d)}${SIM[10 + x]}${sub(m / d)}`; };
  const ptOk = (v, p) => v.m <= 3 && v.x >= 5 && v.x <= 7 && v.m * p.fa === (8 - v.x) * p.fb;
  const ptSol = p => { for (let m = 1; m <= 3; m++) for (let x = 5; x <= 7; x++) if (ptOk({ m, x }, p)) return { m, x }; return { m: 1, x: 7 }; };
  XG.tacto('atomo-pareja-tabla', {
    guia: [['drag', 'La ficha de arriba marca el átomo que entrega electrones; la de abajo, el que los recibe.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la ficha de arriba (entrega) y la de abajo (recibe).', alto: () => 232,
    ini: () => ({ m: 1, x: 8 }),
    asas: () => [{ k: 'm', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ptX(v.m), PT.ym], de: x => (x - PT.x0) / PT.w + 0.5 },
      { k: 'x', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ptX(v.x), PT.yx], de: x => (x - PT.x0) / PT.w + 0.5 }],
    ok: ptOk, sol: ptSol, texto: p => { const s = ptSol(p); return `${NOM[10 + s.m]} y ${NOM[10 + s.x]}: ${ptFormula(s.m, s.x)}`; },
    dib(v, K, p, f) {
      const m = Math.max(1, Math.min(8, R(v.m))), x = Math.max(1, Math.min(8, R(v.x))), vale = m <= 3 && x >= 5 && x <= 7;
      let s = K.t(170, 20, 'arriba: M, el que entrega · abajo: X, el que recibe', 's tm') + K.t(ptX(v.m), 42, 'M', 'ta') + K.t(ptX(v.x), 182, 'X', 'ta');
      for (let c = 1; c <= 8; c++) s += K.r(PT.x0 + (c - 1) * PT.w + 1, PT.y, PT.w - 2, 42, c === m || c === x ? 'fa' : 'fc', 4) + K.t(ptX(c), PT.y + 19, SIM[10 + c]) + K.t(ptX(c), PT.y + 35, `${c} e⁻`, 's tm');
      return s + K.f(f, K.r(40, 196, 260, 26, ptOk({ m, x }, p) ? 'bien' : 'mal', 6)
        + K.t(170, 214, vale ? `${SIM[10 + m]} entrega ${m} · ${SIM[10 + x]} recibe ${8 - x} → ${ptFormula(m, x)}` : m > 3 ? `${SIM[10 + m]} no es un metal: no entrega` : `${SIM[10 + x]} no recibe electrones`, 's'));
    },
    aviso: (v, p) => (v.m > 3 ? `Arriba pusiste ${NOM[10 + v.m]}: con ${v.m} electrones externos ${v.m === 8 ? 'ya está completo' : 'no los suelta con facilidad'}. Entrega el que tiene pocos: un metal.`
      : v.x === 8 ? 'Abajo pusiste argón: ya tiene ocho, no recibe ni entrega nada.'
        : v.x < 5 ? `Abajo pusiste ${NOM[10 + v.x]}: con ${v.x} electrones externos no completa ocho recibiendo. Recibe el que ya casi los tiene: un no metal.`
          : `Con ${NOM[10 + v.m]} y ${NOM[10 + v.x]} la fórmula sale ${ptFormula(v.m, v.x)}, no M${sub(p.fa)}X${sub(p.fb)}: cuenta cuántos entrega cada átomo de arriba y cuántos recibe cada uno de abajo.`),
    bien: (v, p) => { const s = ptSol(p); return `El ${NOM[10 + s.m]} entrega ${s.m} y el ${NOM[10 + s.x]} recibe ${8 - s.x}: para que las cargas sumen cero van ${p.fa} de uno y ${p.fb} del otro. ${ptFormula(s.m, s.x)}.`; },
    lee: (v, p) => { const s = ptSol(p); return `$${p.fa} \\cdot (+${s.m}) + ${p.fb} \\cdot (-${8 - s.x}) = 0$`; },
  });

  // El crisol de sal: sólida no conduce. Sin agua, hay que fundirla; se escoge la temperatura del mechero y se enciende. Se logra
  // con la menor temperatura del dial que la funde: la red se deshace, los iones se mueven y el bombillo enciende.
  const CS = { x: 306, r: riel(196, 76, 100, 1200) };
  const csOk = (v, p) => v.T > p.pf && v.T - 100 <= p.pf;
  XG.ensayo('atomo-crisol-sal', {
    guia: [['drag', 'Sube o baja la temperatura del mechero y toca ▶: el crisol se calienta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge la temperatura del mechero y enciéndelo.', alto: () => 236, ms: 2800, intentos: 4,
    lanza: () => [40, 208],
    ini: () => ({ T: 100 }),
    asas: () => [{ k: 'T', min: 100, max: 1200, paso: 100, cara: XG.asa.v, en: v => [CS.x, CS.r.en(v.T)], de: (x, y) => CS.r.de(y) }],
    logra: csOk,
    resultado: (v, p) => (v.T <= p.pf ? `A ${R(v.T)} °C la sal sigue sólida: sus iones no se mueven y el bombillo no enciende.`
      : csOk(v, p) ? `A ${R(v.T)} °C la sal fundió: los iones quedaron sueltos y el bombillo encendió.` : `A ${R(v.T)} °C fundió y encendió, pero con menos calor también se puede.`),
    sol: p => ({ T: Math.floor(p.pf / 100) * 100 + 100 }), texto: p => `${Math.floor(p.pf / 100) * 100 + 100} °C: la primera marca que pasa su punto de fusión`,
    aviso: () => 'Una sal solo conduce cuando sus iones quedan libres. Sin agua, la única salida es fundirla: las redes iónicas piden mucho calor, pero no todo el dial.',
    bien: (v, p) => `La sal funde a ${p.pf} °C: en la primera marca que lo pasa, la red se deshace, los iones Na⁺ y Cl⁻ se mueven y cierran el circuito. Una marca antes siguen fijos.`,
    lee: (v, p) => `${p.pf} °C: punto de fusión de la sal`,
    dib(v, K, p, t, mem) {
      const Tc = t > 0 ? 20 + (v.T - 20) * t : 20, fund = Tc > p.pf, h = 6 + (t > 0 ? Tc : 0) / 1200 * 26;
      // El circuito: pila, bombillo y dos electrodos dentro del crisol.
      let s = K.pl([[146, 96], [146, 44], [72, 44]], 'lm') + K.pl([[194, 96], [194, 44], [262, 44]], 'lm') + K.pl([[48, 44], [36, 44], [36, 14], [300, 14], [300, 44], [290, 44]], 'lm')
        + K.r(262, 35, 28, 18, 'fz', 3) + K.c(60, 44, 12, fund ? 'fG' : 'fc');
      if (fund) s += [30, 90, 150, 210, 270, 330].map(g => { const [a, b] = K.at(60, 44, 15, g), [a2, b2] = K.at(60, 44, 21, g); return K.l(a, b, a2, b2, 'lg'); }).join('');
      s += K.p([[112, 78], [228, 78], [216, 146], [124, 146]], 'fz') + (fund ? K.r(126, 90, 88, 50, 'fa', 6) : '');
      for (let i = 0; i < 15; i++) {   // la red: iones alternados; fundida, se mueven
        const c = i % 5, r = Math.floor(i / 5), mx = fund ? Math.sin(t * 22 + i * 1.7) * 5 : 0, my = fund ? Math.cos(t * 19 + i * 2.3) * 4 : 0;
        s += K.c(134 + c * 18 + mx, 100 + r * 15 + my, 5, (c + r) % 2 ? 'fA' : 'fF');
      }
      s += K.r(140, 178, 60, 8, 'fz', 2) + (t > 0 ? K.p([[152, 178], [170, 178 - h], [188, 178]], 'fF') : '') + K.t(170, 206, `${R(Tc)} °C`, 's') + K.t(170, 226, 'sal de cocina en el crisol', 's tm');
      s += K.l(CS.x, CS.r.en(100), CS.x, CS.r.en(1200), 'lm');
      for (let T = 100; T <= 1200; T += 100) s += K.l(CS.x - 4, CS.r.en(T), CS.x + 4, CS.r.en(T), 'lm');
      mem.rastros.forEach(q => { s += K.c(CS.x - 14, CS.r.en(q.v.T), 3.5, 'fM rastro'); });
      return s + K.t(CS.x + 14, 62, `${R(v.T)} °C`, 's ta', 'end') + K.t(CS.x, 222, 'mechero', 's tm');
    },
  });

  // En movimiento: un átomo queda fijo y se le acercan átomos del otro elemento. Al soltar, los electrones viajan del metal al no
  // metal: si ninguno sobra ni falta, las cargas suman cero.
  const EN = { fx: 70, fy: 96, y: 206, pos: [[200, 60], [276, 60], [200, 132], [276, 132]] };
  const enG = t => 8 - t.eb;
  const enMeta = t => (t.mueve === 'b' ? t.ea / enG(t) : enG(t) / t.ea);
  const enCuenta = (t, x) => { const na = t.mueve === 'a' ? x : 1, nb = t.mueve === 'b' ? x : 1; return { na, nb, da: na * t.ea, pide: nb * enG(t) }; };
  XG.suelta('atomo-entrega-suelta', {
    guia: [['drag', 'Corre la ficha para acercar más átomos y suéltala: los electrones viajan.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700, pie: 'Escoge cuántos átomos se acercan y suelta.',
    asa: () => ({ min: 0, max: 4, paso: 1, ini: 0, cara: XG.asa.h, en: x => [90 + x * 40, EN.y], de: px => (px - 90) / 40 }),
    meta: enMeta,
    dib(t, x0, K, p, f) {
      const x = R(x0), { na, nb, da, pide } = enCuenta(t, x), pasa = Math.min(da, pide), fijoMetal = t.mueve === 'b';
      const M = [], N = [];   // centros de los metales y de los no metales
      for (let i = 0; i < x; i++) (fijoMetal ? N : M).push(EN.pos[i]);
      (fijoMetal ? M : N).push([EN.fx, EN.fy]);
      let s = K.t(EN.fx, 26, fijoMetal ? `${t.an}: ${t.ea} ${t.ea === 1 ? 'externo' : 'externos'}` : `${t.bn}: ${t.eb} externos`, 's tm') + K.t(238, 22, fijoMetal ? `${t.bn}: ${t.eb} externos` : `${t.an}: ${t.ea} ${t.ea === 1 ? 'externo' : 'externos'}`, 's tm');
      const punto = (c, j, cl) => { const [a, b] = K.at(c[0], c[1], 25, 60 + j * 45); return K.c(a, b, 2.6, cl); };
      M.forEach((c, i) => { s += K.c(c[0], c[1], 18, 'fg') + K.t(c[0], c[1] + 5, t.a); for (let j = 0; j < t.ea; j++) { const e = i * t.ea + j; if (!(e < pasa && f > 0)) s += punto(c, j, 'fG'); } });
      N.forEach((c, i) => { s += K.c(c[0], c[1], 18, 'fa') + K.t(c[0], c[1] + 5, t.b); for (let j = 0; j < t.eb; j++) s += punto(c, j, 'fA'); });
      if (f > 0) for (let e = 0; e < pasa; e++) {   // los electrones que viajan
        const a = M[Math.floor(e / t.ea)], b = N[Math.floor(e / enG(t))], j = t.eb + (e % enG(t)), [qx, qy] = K.at(b[0], b[1], 25, 60 + j * 45), [px, py] = K.at(a[0], a[1], 25, 60 + (e % t.ea) * 45);
        s += K.c(px + (qx - px) * f, py + (qy - py) * f, 2.8, 'fG');
      }
      s += K.l(90, EN.y, 250, EN.y, 'lm');
      for (let i = 0; i <= 4; i++) s += K.l(90 + i * 40, EN.y - 4, 90 + i * 40, EN.y + 4, 'lm') + K.t(90 + i * 40, EN.y + 22, i, 's tm');
      s += K.t(84, EN.y + 4, `átomos de ${fijoMetal ? t.b : t.a}:`, 's tm', 'end');
      if (f >= 1) s += K.r(14, 150, 150, 24, da === pide && x > 0 ? 'bien' : 'mal', 5) + K.t(89, 167, da === pide ? 'cargas: suman cero' : da > pide ? `${da - pide === 1 ? 'sobra 1 electrón' : `sobran ${da - pide} electrones`}` : `${pide - da === 1 ? 'falta 1 electrón' : `faltan ${pide - da} electrones`}`, 's');
      return s;
    },
    falla(t, x) { const { da, pide } = enCuenta(t, x), d = Math.abs(da - pide); return `Con ${x} de ${t.mueve === 'b' ? t.bn : t.an}, ${da > pide ? (d === 1 ? 'sobra 1 electrón' : `sobran ${d} electrones`) + ' sin quien lo reciba' : (d === 1 ? 'falta 1 electrón' : `faltan ${d} electrones`) + ' para completar ocho'}: las cargas no suman cero.`; },
    cuenta: t => { const m = enMeta(t), na = t.mueve === 'a' ? m : 1, nb = t.mueve === 'b' ? m : 1; return `$${na} \\cdot (+${t.ea}) + ${nb} \\cdot (-${enG(t)}) = 0$: ${t.a}${sub(na)}${t.b}${sub(nb)}`; },
  });

  return { capas, ionDe, atomoD };
})();
;
//#archivo js/games/cn-energia.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-energia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Gravedad 10 en todo el mundo.
const CNENER = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = 10;
  const ARR = { tile: '●', slot: 'ahí' };
  const carro = (K, x, y, cl = 'fA') => K.r(x - 9, y - 13, 18, 9, cl, 3) + K.c(x - 5, y - 3, 3, 'fk') + K.c(x + 5, y - 3, 3, 'fk');

  // ══ icf-cn-energia-1 · Energía mecánica ══

  // El péndulo con aire: sale de una altura conocida y en cada ida el aire vuelve calor una energía fija. Se ponen dos banderines:
  // hasta dónde sube en la ida y hasta dónde en la vuelta. Al comprobar, el péndulo oscila de verdad.
  const PE = { cx: 170, cy: 22, L: 150 };
  const peTh = h => Math.acos(lim(1 - h / 100, -1, 1));
  const pePos = (lado, h) => { const a = peTh(h); return [PE.cx + lado * PE.L * Math.sin(a), PE.cy + PE.L * Math.cos(a)]; };
  const peAlt = y => (PE.cy + PE.L - y) / PE.L * 100;
  const peReal = p => { const k = p.m * G / 100, e0 = k * p.h; return { e0: r3(e0), e1: r3(e0 - p.q), e2: r3(e0 - 2 * p.q), d: r3((e0 - p.q) / k), i: r3((e0 - 2 * p.q) / k) }; };
  XG.tacto('energia-pendulo', {
    guia: [['drag', 'Sube cada banderín por el arco hasta donde llegará la lenteja en la ida y en la vuelta.', ARR]],
    pie: 'Arrastra los dos banderines por el arco.', alto: () => 228, vive: true, ms: 3200,
    ini: () => ({ d: 5, i: 5 }),
    asas: p => [{ k: 'd', min: 5, max: p.max, paso: p.paso, en: v => pePos(1, v.d), de: (x, y) => peAlt(y) },
      { k: 'i', min: 5, max: p.max, paso: p.paso, en: v => pePos(-1, v.i), de: (x, y) => peAlt(y) }],
    ok: (v, p) => { const R = peReal(p); return v.d === R.d && v.i === R.i; },
    sol: p => { const R = peReal(p); return { d: R.d, i: R.i }; },
    texto: p => { const R = peReal(p); return `${R.d} cm en la ida y ${R.i} cm en la vuelta`; },
    dib(v, K, p, f, mem) {
      const R = peReal(p), a0 = peTh(p.h), aD = peTh(R.d), aI = peTh(R.i);
      let ang = -a0 + (f ? 0 : Math.sin((mem.reloj || 0) * 2) * 0.01);
      if (f > 0 && f < 0.5) ang = -a0 + (aD + a0) * (1 - Math.cos(Math.PI * f / 0.5)) / 2;
      else if (f >= 0.5) ang = aD - (aD + aI) * (1 - Math.cos(Math.PI * (f - 0.5) / 0.5)) / 2;
      const bx = PE.cx + PE.L * Math.sin(ang), by = PE.cy + PE.L * Math.cos(ang);
      let s = K.r(120, 8, 100, 8, 'fz', 3);
      for (const h of [0, 20, 40, 60]) { const y = PE.cy + PE.L * (1 - h / 100); s += K.l(16, y, 324, y, 'lr') + K.t(336, y - 4, `${h}${h === 60 ? ' cm' : ''}`, 's tm', 'end'); }
      const arco = []; for (let g = -74; g <= 74; g += 4) arco.push([PE.cx + PE.L * Math.sin(g * Math.PI / 180), PE.cy + PE.L * Math.cos(g * Math.PI / 180)]);
      s += K.pl(arco, 'ls d');
      const [sx, sy] = pePos(-1, p.h), [dx, dy] = pePos(1, v.d), [ix, iy] = pePos(-1, v.i);
      s += K.c(sx, sy, 4, 'fg') + K.t(sx + 14, sy - 12, 'sale', 's tm', 'start');
      s += K.t(dx - 16, dy - 12, 'ida', 's ta', 'end') + K.t(ix + 16, iy - 12, 'vuelta', 's ta', 'start');
      if (f >= 0.5) { const [x, y] = pePos(1, R.d); s += K.c(x, y, 6, v.d === R.d ? 'fo' : 'fF'); }
      if (f >= 1) { const [x, y] = pePos(-1, R.i); s += K.c(x, y, 6, v.i === R.i ? 'fo' : 'fF'); }
      s += K.l(PE.cx, PE.cy, bx, by, 'lm') + K.c(PE.cx, PE.cy, 4, 'fk') + K.c(bx, by, 10, 'fA');
      return s + K.t(14, 206, `lenteja de ${p.m} kg`, 's tm', 'start') + K.t(326, 206, `sale quieta desde ${p.h} cm`, 's tm', 'end')
        + K.t(170, 222, `en cada ida, el aire vuelve calor ${p.q} J`, 's tg');
    },
    aviso: (v, p) => { const R = peReal(p); return v.d >= p.h ? 'Con roce no puede subir hasta donde salió: en cada ida una parte de su energía pasa a calor.'
      : v.d !== R.d ? 'Halla la energía con que sale (masa × 10 × altura, con la altura en metros), quítale lo que pasa a calor y vuelve a convertirla en altura.'
        : 'La ida la tienes. En la vuelta el aire le quita otra vez la misma energía: réstala de nuevo antes de hallar la altura.'; },
    bien: (v, p) => { const R = peReal(p); return `Sale con ${R.e0} J. Tras la ida le quedan ${R.e1} J: ${R.d} cm. Tras la vuelta, ${R.e2} J: ${R.i} cm. Lo que falta está en el aire, como calor.`; },
    lee: (v, p) => { const R = peReal(p); return `$${p.m} \\times 10 \\times h = ${R.e1} \\Rightarrow h = ${r2(R.d / 100)}\\text{ m}$`; },
  });

  // Las tres barras: un carro baja por una pista áspera. Se conoce de dónde salió, a qué altura va y con qué rapidez. Se arman las
  // barras de potencial, cinética y calor de ese instante. El total no se ve: sale de la altura de salida.
  const BA = { y0: 180, k: 0.65, xs: [200, 250, 300], py: 24 };
  const baReal = p => { const e = p.m * G * p.H, ep = p.m * G * p.y, ec = p.m * p.v * p.v / 2; return { e, p: ep, c: ec, q: e - ep - ec }; };
  XG.tacto('energia-barras', {
    guia: [['drag', 'Sube la punta de cada barra hasta la energía que tiene el carro en ese punto de la pista.', ARR]],
    pie: 'Arrastra la punta de las tres barras.', alto: () => 226,
    ini: () => ({ p: 0, c: 0, q: 0 }),
    asas: p => ['p', 'c', 'q'].map((k, i) => ({ k, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [BA.xs[i], BA.y0 - v[k] * BA.k], de: (x, y) => (BA.y0 - y) / BA.k })),
    ok: (v, p) => { const R = baReal(p); return v.p === R.p && v.c === R.c && v.q === R.q; },
    sol: p => { const R = baReal(p); return { p: R.p, c: R.c, q: R.q }; },
    texto: p => { const R = baReal(p); return `${R.p} J de potencial, ${R.c} J de cinética y ${R.q} J de calor`; },
    dib(v, K, p, f) {
      const R = baReal(p), u = BA.py, top = BA.y0 - p.H * u, X = h => 24 + (p.H - h) / p.H * 106;
      // La pista con su regla de alturas y el carro en el punto que se pregunta.
      let s = K.pl([[24, top], [130, BA.y0], [152, BA.y0]], 'la gr') + K.l(8, BA.y0, 152, BA.y0, 'lm');
      for (let h = 0; h <= p.H; h++) s += K.l(17, BA.y0 - h * u, 22, BA.y0 - h * u, 'lm') + K.t(14, BA.y0 - h * u + 4, h, 's tm', 'end');
      s += K.t(8, top - 14, 'm', 's tm', 'start') + K.c(24, top, 4, 'fg') + K.t(34, top - 6, 'sale quieto', 's tm', 'start');
      const cx = X(p.y), cy = BA.y0 - p.y * u;
      s += carro(K, cx + 4, cy - 2) + K.t(cx + 18, cy - 16, `${p.v} m/s`, 's ta', 'start');
      s += K.t(10, 204, `carro de ${p.m} kg · pista áspera`, 's tm', 'start');
      // Las barras.
      s += K.l(178, BA.y0, 326, BA.y0, 'lm');
      for (let e = 0; e <= p.max; e += 50) s += K.l(178, BA.y0 - e * BA.k, 184, BA.y0 - e * BA.k, 'lm') + K.t(175, BA.y0 - e * BA.k + 4, e, 's tm', 'end');
      s += K.t(160, BA.y0 - p.max * BA.k - 14, 'J', 's tm', 'start');
      [['p', 'potencial', 'fg'], ['c', 'cinética', 'fa'], ['q', 'calor', 'fF']].forEach(([k, n, cl], i) => {
        const x = BA.xs[i], y = BA.y0 - v[k] * BA.k;
        s += K.r(x - 15, y, 30, BA.y0 - y, cl, 2) + K.t(x, BA.y0 + 15, n, 's tm') + K.t(x, y - 18, r1(v[k]), 's');
        if (f) s += K.f(f, K.c(x, BA.y0 - R[k] * BA.k, 4, v[k] === R[k] ? 'fo' : 'fF'));
      });
      const suma = r1(v.p + v.c + v.q);
      return s + K.f(f, K.t(246, 214, `suma: ${suma} J · salió con ${R.e} J`, `s ${suma === R.e ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const R = baReal(p); return v.p !== R.p ? 'La potencial depende de la altura donde está AHORA, no de donde salió: masa × 10 × altura.'
      : v.c !== R.c ? 'La cinética es la mitad de masa × rapidez × rapidez: la rapidez entra dos veces.'
        : 'Las tres barras tienen que sumar la energía con que salió (arriba, quieto, toda era potencial): lo que falta es calor.'; },
    bien: (v, p) => { const R = baReal(p); return `Salió con ${p.m} × 10 × ${p.H} = ${R.e} J. Ahora: potencial ${R.p}, cinética ${R.c}; el resto, ${R.q} J, es calor del roce.`; },
    lee: (v, p) => { const R = baReal(p); return `$${R.p} + ${R.c} + ${R.q} = ${R.e}\\text{ J}$`; },
  });

  // La pista de dos lomos: se escoge la altura de salida para que el carrito pase el primer lomo y NO el segundo (queda en el valle,
  // donde está la bandera). Los tramos ásperos vuelven calor una energía conocida. Al lanzar, rueda de verdad.
  const LM = { y0: 190, u: 22 };
  const lmX = h => 100 - h * 80 / 6;
  const lomo = (x, a, alto) => (x > a && x < a + 60 ? alto * (1 - Math.cos(2 * Math.PI * (x - a) / 60)) / 2 : 0);
  const pista = (p, x) => (x <= 100 ? lim((100 - x) * 6 / 80, 0, 6) : lomo(x, 150, p.l1) + lomo(x, 232, p.l2));
  const lmA = p => [p.q1 / (p.m * G), p.q2 / (p.m * G)];
  const perd = (p, x) => { const [a1, a2] = lmA(p); return a1 * lim((x - 100) / 50, 0, 1) + a2 * lim((x - 210) / 22, 0, 1); };
  const lmFin = (v, p) => { const [a1, a2] = lmA(p); return v.h - a1 <= p.l1 + 1e-9 ? 'antes' : v.h - a1 - a2 <= p.l2 + 1e-9 ? 'valle' : 'sale'; };
  const lmRuta = (v, p) => {
    const fin = lmFin(v, p), x0 = lmX(v.h);
    let tope = 330;
    if (fin === 'antes') { tope = 180; for (let x = 101; x <= 180; x++) if (v.h - perd(p, x) <= pista(p, x) + 1e-9) { tope = x; break; } }
    if (fin === 'valle') { tope = 262; for (let x = 211; x <= 262; x++) if (v.h - perd(p, x) <= pista(p, x) + 1e-9) { tope = x; break; } }
    const quieto = fin === 'antes' ? Math.min(tope, 125) : fin === 'valle' ? Math.min(tope, 221) : 330;
    return { fin, x0, tope, quieto };
  };
  const lmBuenas = p => { const b = []; for (let h = 0; h <= p.max + 1e-9; h += p.paso) if (lmFin({ h }, p) === 'valle') b.push(r2(h)); return b; };
  XG.ensayo('energia-lomo', {
    guia: [['drag', 'Sube el carrito por la rampa hasta la altura de salida y toca ▶: rueda de verdad por la pista.', ARR]],
    pie: 'Escoge la altura de salida del carrito y lánzalo.', alto: () => 232, ms: 2800, vive: true,
    lanza: () => [304, 36],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [lmX(v.h), LM.y0 - v.h * LM.u], de: (x, y) => (LM.y0 - y) / LM.u }],
    logra: (v, p) => lmFin(v, p) === 'valle',
    resultado: (v, p) => ({ antes: `Desde ${r2(v.h)} m no pasó el primer lomo: el tramo áspero le quitó energía antes de subir.`,
      valle: `Desde ${r2(v.h)} m pasó el primer lomo y no le alcanzó para el segundo: quedó en el valle.`,
      sale: `Desde ${r2(v.h)} m le sobró energía: pasó los dos lomos y se fue de largo.` }[lmFin(v, p)]),
    sol: p => ({ h: lmBuenas(p)[0] }),
    texto: p => `desde ${lmBuenas(p).join(' m, o desde ')} m`,
    aviso: () => 'Pásalo todo a julios: con masa × 10 × altura sabes cuánto pide cada lomo y cuánto trae el carrito. Réstale lo que cada tramo áspero vuelve calor.',
    bien: (v, p) => { const e = p.m * G * v.h; return `Sale con ${r1(e)} J. Tras el primer tramo áspero le quedan ${r1(e - p.q1)} y el lomo pide ${r1(p.m * G * p.l1)}: pasa. Luego le quedan ${r1(e - p.q1 - p.q2)} y el segundo pide ${r1(p.m * G * p.l2)}: no pasa.`; },
    lee: (v, p) => `$${p.m} \\times 10 \\times ${r2(v.h)} - ${p.q1} = ${r1(p.m * G * v.h - p.q1)}\\text{ J}$`,
    dib(v, K, p, t, mem) {
      const Y = x => LM.y0 - pista(p, x) * LM.u, R = lmRuta(v, p);
      const pts = [[20, LM.y0 - 6 * LM.u]]; for (let x = 100; x <= 332; x += 3) pts.push([x, Y(x)]);
      let s = K.pl(pts, 'la gr') + K.l(100, LM.y0 + 4, 150, LM.y0 + 4, 'lf d') + K.l(210, LM.y0 + 4, 232, LM.y0 + 4, 'lf d')
        + K.t(125, LM.y0 + 20, `áspero: ${p.q1} J`, 's tm') + K.t(221, LM.y0 + 20, `áspero: ${p.q2} J`, 's tm')
        + K.t(180, Y(180) - 8, `${p.l1} m`, 's tg') + K.t(262, Y(262) - 8, `${p.l2} m`, 's tg');
      for (let h = 0; h <= p.max; h++) s += K.l(lmX(h) - 6, LM.y0 - h * LM.u, lmX(h) - 1, LM.y0 - h * LM.u, 'lm') + (h ? K.t(lmX(h) - 9, LM.y0 - h * LM.u + 4, h, 's tm', 'end') : '');
      s += K.t(8, 34, 'm', 's tm', 'start') + K.l(221, LM.y0, 221, LM.y0 - 22, 'lm') + K.p([[221, LM.y0 - 22], [234, LM.y0 - 17], [221, LM.y0 - 12]], 'fg');
      s += K.t(110, 26, `carrito de ${p.m} kg · sale quieto`, 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(lmX(q.v.h) + 12, LM.y0 - q.v.h * LM.u, 4, 'fM rastro'); });
      const x = t <= 0 ? R.x0 : t < 0.75 ? R.x0 + (R.tope - R.x0) * (t / 0.75) : R.tope + (R.quieto - R.tope) * ((t - 0.75) / 0.25);
      const bota = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1;
      s += carro(K, x, (x < 100 ? LM.y0 - (100 - x) * 6 / 80 * LM.u : Y(x)) + bota);
      if (t >= 1) s += K.r(104, 40, 160, 20, R.fin === 'valle' ? 'bien' : 'mal', 4) + K.t(184, 54, { antes: 'no pasó el primer lomo', valle: 'quedó en el valle', sale: 'se pasó de largo' }[R.fin], 's');
      return s;
    },
  });

  // El velocímetro: con los mismos frenos, la frenada mide varias veces más. Se gira la aguja hasta la rapidez que traía.
  const VE = { cx: 254, cy: 156, r: 54 };
  const veAng = (p, v) => 210 - v / p.max * 240;
  const veEn = (p, v, rad = VE.r) => { const a = veAng(p, v) * Math.PI / 180; return [VE.cx + rad * Math.cos(a), VE.cy - rad * Math.sin(a)]; };
  const veDe = (p, x, y) => { let a = Math.atan2(VE.cy - y, x - VE.cx) * 180 / Math.PI; if (a < -90) a += 360; return (210 - a) / 240 * p.max; };
  const veSol = p => p.v0 * Math.sqrt(p.d / p.d0);
  XG.tacto('energia-velocimetro', {
    guia: [['turn', 'Gira la aguja del velocímetro hasta la rapidez que traía el carro de la frenada larga.', {}]],
    pie: 'Gira la aguja del velocímetro.', alto: () => 228, ms: 1600,
    ini: () => ({ v: 0 }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, en: v => veEn(p, v.v), de: (x, y) => veDe(p, x, y) }],
    ok: (v, p) => Math.abs(v.v - veSol(p)) < 1e-6,
    sol: p => ({ v: r3(veSol(p)) }), texto: p => `${r1(veSol(p))} km/h`,
    dib(v, K, p, f) {
      const u = 250 / p.d, x0 = 30, tuya = p.d0 * (v.v / p.v0) * (v.v / p.v0);
      let s = K.r(10, 18, 320, 36, 'fz', 6) + K.r(10, 58, 320, 36, 'fz', 6);
      [[p.d0, 42, `a ${p.v0} km/h frenó en ${p.d0} m`], [p.d, 82, `este frenó en ${p.d} m`]].forEach(([d, y, n]) => {
        s += K.l(x0, y - 3, x0 + d * u, y - 3, 'lm') + K.l(x0, y + 3, x0 + d * u, y + 3, 'lm') + K.r(x0 + d * u, y - 6, 20, 12, 'fA', 4) + K.t(x0 + 6, y - 12, n, 's tc', 'start');
      });
      s += K.l(x0, 14, x0, 98, 'ls') + K.t(324, 12, 'ahí pisan el freno', 's tm', 'end');
      if (f) s += K.f(f, K.l(x0, 104, x0 + Math.min(tuya * u, 296) * f, 104, 'la gr') + K.t(x0, 120, `a ${r1(v.v)} km/h la frenada mide ${r1(tuya)} m`, `s ${Math.abs(tuya - p.d) < 1e-6 ? 'to' : 'tf'}`, 'start'));
      // El tablero.
      s += K.r(14, 134, 158, 80, 'fc', 8) + K.t(93, 154, 'mismos frenos,', 's') + K.t(93, 170, 'misma calle seca', 's') + K.t(93, 194, '¿a cuánto iba?', 's ta');
      s += K.c(VE.cx, VE.cy, VE.r + 12, 'fc');
      for (let q = 0; q <= p.max; q += 10) { const [x1, y1] = veEn(p, q, VE.r + 6), [x2, y2] = veEn(p, q, VE.r - 1), [tx, ty] = veEn(p, q, VE.r - 14); s += K.l(x1, y1, x2, y2, 'lm') + (q % 20 ? '' : K.t(tx, ty + 4, q, 's tm')); }
      const [nx, ny] = veEn(p, v.v, VE.r - 8);
      return s + K.l(VE.cx, VE.cy, nx, ny, 'la gr') + K.c(VE.cx, VE.cy, 4, 'fk') + K.r(VE.cx - 30, VE.cy + 22, 60, 20, 'fz', 4) + K.t(VE.cx, VE.cy + 36, `${r1(v.v)} km/h`, 's tc');
    },
    aviso: (v, p) => (Math.abs(v.v - p.v0 * p.d / p.d0) < 1e-6 ? 'La frenada creció esas veces, pero la rapidez no: la energía que los frenos vuelven calor va con la rapidez al cuadrado.'
      : 'Mira cuántas veces más larga es una frenada que la otra: esa es la energía de más. La rapidez crece menos, porque en la cinética entra dos veces.'),
    bien: (v, p) => { const k = p.d / p.d0, q = Math.sqrt(k); return `${p.d} ÷ ${p.d0} = ${r1(k)} veces la frenada: ${r1(k)} veces la energía cinética. Eso son ${r1(q)} veces la rapidez: ${p.v0} × ${r1(q)} = ${r1(veSol(p))} km/h.`; },
    lee: (v, p) => { const q = r1(Math.sqrt(p.d / p.d0)); return `$${q} \\times ${q} = ${r1(p.d / p.d0)}$`; },
  });

  // Las tres bolas: A cae desde una altura fija. Se escoge la altura de B (más pesada) para que llegue con la misma rapidez que A,
  // y la de C para que llegue con el doble. Al lanzar caen de verdad y un radar marca cada llegada.
  const TB = { y0: 196, u: 32, xs: [70, 170, 270] };
  const tbV = h => Math.sqrt(2 * G * h);
  XG.ensayo('energia-tres-bolas', {
    guia: [['drag', 'Sube o baja las bolas B y C y toca ▶: caen las tres y el radar marca cada llegada.', ARR]],
    pie: 'Escoge las alturas de B y de C y suéltalas.', alto: () => 236, ms: 2200,
    lanza: () => [316, 24],
    ini: () => ({ b: 2.5, c: 2.5 }),
    asas: p => ['b', 'c'].map((k, i) => ({ k, min: p.paso, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [TB.xs[i + 1], TB.y0 - v[k] * TB.u], de: (x, y) => (TB.y0 - y) / TB.u })),
    logra: (v, p) => v.b === p.ha && v.c === 4 * p.ha,
    resultado: v => `Mira el radar: B llegó a ${tbV(v.b).toFixed(2)} m/s y C a ${tbV(v.c).toFixed(2)} m/s.`,
    sol: p => ({ b: p.ha, c: 4 * p.ha }), texto: p => `B desde ${p.ha} m y C desde ${4 * p.ha} m`,
    aviso: (v, p) => (v.b !== p.ha ? 'Sin roce, la masa no cambia la rapidez de llegada: la energía de más que trae la bola pesada es justo la que necesita para moverse.'
      : 'Para el doble de rapidez hace falta cuatro veces la energía cinética, y sin roce toda esa energía sale de la altura.'),
    bien: (v, p) => `B pesa más, pero desde ${p.ha} m llega igual que A. C necesita 2 × 2 = 4 veces la energía: 4 × ${p.ha} = ${4 * p.ha} m.`,
    lee: (v, p) => `$v \\times v = 2 \\times 10 \\times h:\\ ${r1(2 * G * p.ha)}\\ \\text{y}\\ ${r1(8 * G * p.ha)}$`,
    dib(v, K, p, t, mem) {
      const tau = t * 1.02, hs = [p.ha, v.b, v.c], rs = [8, 12, 8], va = tbV(p.ha);
      let s = K.l(30, TB.y0, 312, TB.y0, 'lm');
      for (let h = 1; h <= p.max; h++) s += K.l(30, TB.y0 - h * TB.u, 300, TB.y0 - h * TB.u, 'lr') + K.t(26, TB.y0 - h * TB.u + 4, h, 's tm', 'end');
      s += K.t(10, 24, 'm', 's tm', 'start') + K.t(170, 16, 'sin roce', 's tm');
      mem.rastros.forEach(q => { s += K.c(TB.xs[1] + 20, TB.y0 - q.v.b * TB.u, 3, 'fM rastro') + K.c(TB.xs[2] + 20, TB.y0 - q.v.c * TB.u, 3, 'fM rastro'); });
      ['A', 'B: igual que A', 'C: doble que A'].forEach((n, i) => {
        const h = hs[i], ya = Math.max(0, h - 5 * tau * tau), x = TB.xs[i], r = rs[i], cae = t > 0 && ya <= 0;
        s += K.t(x, TB.y0 + 16, `${i === 1 ? p.mb : 1} kg`, 's tm') + K.t(x, TB.y0 + 32, n, 's');
        if (t <= 0 && i === 0) s += K.t(x + 14, TB.y0 - h * TB.u - 8, `${h} m`, 's tg', 'start');
        s += K.c(x, TB.y0 - ya * TB.u - r, r, i ? 'fA' : 'fG');
        if (cae) { const bien = i === 0 || Math.abs(tbV(h) - va * i) < 1e-6; s += K.t(x, TB.y0 - 2 * r - 8, `${tbV(h).toFixed(2)} m/s`, `s ${t >= 1 ? (bien ? 'to' : 'tf') : ''}`); }
      });
      return s;
    },
  });

  // La rampa en U (va al gimnasio): la patinadora se suelta quieta desde el borde, sin roce. Se lleva al punto donde va a la rapidez
  // pedida. Sirve cualquiera de los dos lados: la rapidez depende solo de cuánto ha bajado.
  const RU = { cx: 170, ux: 28, y0: 190, uy: 30 };
  const ruY = (p, x) => p.H * (x / 5) * (x / 5);
  const ruV = (p, x) => Math.sqrt(Math.max(0, 2 * G * (p.H - ruY(p, x))));
  XG.tacto('energia-rampa-u', {
    guia: [['drag', 'Lleva a la patinadora por la rampa hasta el punto donde va a la rapidez que pide el enunciado.', ARR]],
    pie: 'Arrastra a la patinadora por la rampa.', alto: () => 228, ms: 1500,
    ini: () => ({ x: -5 }),
    asas: () => [{ k: 'x', min: -5, max: 5, paso: 0.5, cara: XG.asa.h, teclaH: true, en: (v, p) => [RU.cx + v.x * RU.ux, RU.y0 - ruY(p, v.x) * RU.uy], de: x => (x - RU.cx) / RU.ux }],
    ok: (v, p) => Math.abs(2 * G * (p.H - ruY(p, v.x)) - p.v * p.v) < 1e-6,
    sol: p => ({ x: r3(5 * Math.sqrt((p.H - p.v * p.v / (2 * G)) / p.H)) }),
    texto: p => `a ${r2(p.H - p.v * p.v / (2 * G))} m de altura, en cualquiera de los dos lados`,
    vivo: (v, p) => `$\\text{altura} = ${r2(ruY(p, v.x))}\\text{ m}$`,
    dib(v, K, p, f) {
      const X = x => RU.cx + x * RU.ux, Y = x => RU.y0 - ruY(p, x) * RU.uy, px = X(v.x), py = Y(v.x), baja = p.H - ruY(p, v.x), vel = ruV(p, v.x);
      let s = K.t(170, 18, `se suelta quieta desde ${p.H} m · sin roce`, 's tm');
      for (let h = 0; h <= p.H; h++) s += K.l(26, RU.y0 - h * RU.uy, 314, RU.y0 - h * RU.uy, h ? 'lr' : 'lm') + (h ? K.t(RU.cx, RU.y0 - h * RU.uy - 3, `${h} m`, 's tm') : '');
      const pts = []; for (let x = -5; x <= 5.001; x += 0.25) pts.push([X(x), Y(x)]);
      s += K.pl(pts, 'la gr') + K.c(X(-5), Y(-5), 4, 'fg') + K.t(X(-5) + 10, Y(-5) - 8, 'sale', 's tm', 'start');
      s += K.l(px - 9, py - 3, px + 9, py - 3, 'lm') + K.c(px, py - 12, 7, 'fA');
      if (f) {
        const m = 2 * p.H * v.x / 25, dx = RU.ux, dy = -RU.uy * m, n = Math.hypot(dx, dy) || 1, L = vel * 4 * f, bien = Math.abs(vel - p.v) < 1e-6;
        if (L > 2) s += K.ar(px, py - 12, px + dx / n * L, py - 12 + dy / n * L, 'la');
        s += K.f(f, K.t(lim(px, 60, 280), Math.max(34, py - 30), `${r1(vel)} m/s`, `s ${bien ? 'to' : 'tf'}`)
          + K.t(170, 214, `bajó ${r2(baja)} m: v × v = 20 × ${r2(baja)} = ${r1(20 * baja)}`, 's tm'));
      }
      return s;
    },
    aviso: (v, p) => (v.x === 0 ? 'En el fondo va lo más rápido que puede: ahí toda la potencial ya es cinética, y eso es más de lo que pide el enunciado.'
      : `Ahí ha bajado ${r2(p.H - ruY(p, v.x))} m y va a ${r1(ruV(p, v.x))} m/s. La rapidez depende solo de lo que ha bajado: halla qué bajada da la rapidez pedida.`),
    bien: (v, p) => { const b = p.v * p.v / (2 * G); return `Para ir a ${p.v} m/s: v × v = ${p.v * p.v} = 20 × bajada, así que bajó ${r2(b)} m y va a ${r2(p.H - b)} m de altura. Vale en los dos lados.`; },
    lee: (v, p) => `$\\tfrac12\\,v^2 = 10 \\times ${r2(p.v * p.v / (2 * G))} \\Rightarrow v = ${p.v}\\text{ m/s}$`,
  });

  // En movimiento (va al gimnasio): se sube el carrito por la rampa y, al soltarlo, baja y pasa por el radar.
  const SC = { y0: 150, u: 24 };
  const scV = (t, h) => Math.sqrt(Math.max(0, 2 * G * h - 2 * t.r / t.m));
  const scE = (t, h) => Math.max(0, t.m * G * h - t.r);
  XG.suelta('energia-suelta-carro', {
    guia: [['drag', 'Sube el carrito por la rampa hasta la altura que escojas y suéltalo: baja y pasa por el radar.', ARR]],
    alto: 214, ms: 2000, pie: 'Sube el carrito y suéltalo.',
    asa: () => ({ min: 0, max: 5, paso: 0.2, ini: 0, en: x => [SC.y0 - x * SC.u, SC.y0 - x * SC.u], de: (px, py) => (SC.y0 - py) / SC.u }),
    meta: t => t.h,
    dib(t, x, K, p, f) {
      const g = Math.min(1, f / 0.6), h = x * (1 - g * g), X = f <= 0.6 ? SC.y0 - h * SC.u : SC.y0 + (f - 0.6) / 0.4 * 140, Y = f <= 0.6 ? SC.y0 - h * SC.u : SC.y0;
      let s = K.pl([[SC.y0 - 5 * SC.u, SC.y0 - 5 * SC.u], [SC.y0, SC.y0], [332, SC.y0]], 'la gr');
      for (let k = 1; k <= 5; k++) s += K.l(SC.y0 - k * SC.u - 6, SC.y0 - k * SC.u, SC.y0 - k * SC.u - 1, SC.y0 - k * SC.u, 'lm') + K.t(SC.y0 - k * SC.u - 9, SC.y0 - k * SC.u + 4, k, 's tm', 'end');
      s += K.t(8, 20, 'm', 's tm', 'start');
      if (t.r) s += K.l(170, SC.y0 + 4, 262, SC.y0 + 4, 'lf d') + K.t(216, SC.y0 + 20, `áspero: ${t.r} J`, 's tm');
      s += K.r(156, 12, 176, 46, 'fc', 6) + K.t(164, 30, `carrito de ${t.m} kg · ${t.r ? 'con roce' : 'sin roce'}`, 's', 'start') + K.t(164, 48, `meta: ${t.rot}`, 's tg', 'start');
      s += K.l(296, SC.y0, 296, SC.y0 - 40, 'lm') + K.r(284, SC.y0 - 56, 24, 16, 'fz', 3) + K.t(296, SC.y0 - 62, 'radar', 's tm');
      s += carro(K, X + 6, Y);
      if (f >= 1) { const bien = x === t.h; s += K.r(206, 172, 120, 24, bien ? 'bien' : 'mal', 4) + K.t(266, 189, t.e ? `${r1(scE(t, x))} J` : `${r1(scV(t, x))} m/s`, 's'); }
      return s;
    },
    falla: (t, x) => (t.e ? `Desde ${x} m pasa por el radar con ${r1(scE(t, x))} J de cinética: no es lo pedido.` : `Desde ${x} m pasa por el radar a ${r1(scV(t, x))} m/s: no es lo pedido.`),
    cuenta: t => t.cuenta,
  });

  // ══ icf-cn-energia-2 · Calor y temperatura ══

  // La cocina: tres sitios donde el calor viaja de una manera distinta. Cada sitio tiene su corredera con los tres caminos.
  const CO = { x0: 204, dx: 38, ys: [64, 124, 184], n: ['— elige —', 'conducción', 'convección', 'radiación'], sol: [1, 2, 3] };
  XG.tacto('energia-caminos-cocina', {
    guia: [['drag', 'Desliza cada corredera hasta el camino por el que viaja el calor en ese sitio de la cocina.', ARR]],
    pie: 'Desliza las tres correderas.', alto: () => 232, vive: true, ms: 900,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 3, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [CO.x0 + v[k] * CO.dx, CO.ys[i]], de: x => (x - CO.x0) / CO.dx })),
    ok: v => v.a === 1 && v.b === 2 && v.c === 3,
    sol: () => ({ a: 1, b: 2, c: 3 }), texto: () => 'el mango, conducción; el agua, convección; la mano, radiación',
    dib(v, K, p, f, mem) {
      const T = mem.reloj || 0, ll = 6 + Math.sin(T * 9) * 1.5;
      // La estufa de leña con su olla, la cuchara metida en la sopa y la mano a un lado de las brasas.
      let s = K.r(40, 176, 126, 12, 'fz', 3) + K.r(58, 190, 90, 18, 'fz', 3);
      [72, 90, 108, 126].forEach((x, i) => { s += K.p([[x - 6, 176], [x, 176 - ll - (i % 2) * 4], [x + 6, 176]], 'fF'); });
      s += K.r(62, 100, 84, 62, 'fc', 6) + K.r(66, 114, 76, 44, 'fa', 3);
      for (let i = 0; i < 3; i++) { const y = 152 - ((T * 14 + i * 13) % 36); s += K.c(84 + i * 18, y, 2, 'fn sn'); }
      s += K.ar(104, 150, 104, 122, 'lm') + K.ar(76, 124, 76, 148, 'lm') + K.ar(132, 124, 132, 148, 'lm');
      s += K.l(124, 150, 156, 70, 'lm gr') + K.c(156, 70, 5, 'fz');
      s += K.r(6, 150, 18, 30, 'fG', 6) + K.r(2, 138, 26, 16, 'fG', 6);
      [[166, 58, 1], [104, 92, 2], [16, 126, 3]].forEach(([x, y, n]) => { s += K.c(x, y, 9, 'fg') + K.t(x, y + 4, n, 's'); });
      s += K.t(96, 26, 'una olla de sopa', 's tm') + K.t(96, 42, 'sobre las brasas', 's tm');
      // Las correderas.
      const pista = ['avanza por el metal', 'lo caliente sube', 'llega sin tocar nada'];
      ['a', 'b', 'c'].forEach((k, i) => {
        const y = CO.ys[i], q = lim(Math.round(v[k]), 0, 3);
        s += K.c(188, y - 22, 8, 'fg') + K.t(188, y - 18, i + 1, 's') + K.t(264, y - 18, CO.n[q], q ? 's ta' : 's tm') + K.l(CO.x0, y, CO.x0 + 3 * CO.dx, y, 'lm gr');
        for (let j = 0; j <= 3; j++) s += K.l(CO.x0 + j * CO.dx, y - 4, CO.x0 + j * CO.dx, y + 4, 'lm');
        if (f) s += K.f(f, K.t(264, y + 24, pista[i], `s ${q === CO.sol[i] ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: v => (v.a !== 1 ? 'El mango de la cuchara no se mueve ni toca el fuego: el calor avanza por el metal, de partícula en partícula.'
      : v.b !== 2 ? 'Dentro de la olla el agua del fondo se calienta y sube, y la de arriba baja: el calor viaja con el líquido que se mueve.'
        : 'La mano no toca las brasas y está a un lado, no encima: el aire caliente sube y no le llega. Algo viaja sin necesitar materia.'),
    bien: () => 'El mango se calienta por contacto: conducción. El agua que sube y baja: convección. La mano a un lado, sin tocar: radiación.',
  });

  // La curva de enfriamiento: el tinto pierde cada 10 minutos la mitad de lo que le falta para llegar a la temperatura del salón.
  // Se arrastran los tres puntos siguientes de la curva.
  const CU = { x0: 46, y0: 200, w: 270, h: 150, tm: 30, ym: 90 };
  const cuX = t => CU.x0 + t / CU.tm * CU.w, cuY = T => CU.y0 - T / CU.ym * CU.h;
  const cuT = (p, t) => p.amb + (p.t0 - p.amb) * Math.pow(0.5, t / 10);
  XG.tacto('energia-curva-enfria', {
    guia: [['drag', 'Baja cada punto hasta la temperatura que tendrá el tinto a los 10, 20 y 30 minutos.', ARR]],
    pie: 'Arrastra los tres puntos de la curva.', alto: () => 234,
    ini: p => ({ a: p.t0, b: p.t0, c: p.t0 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [cuX(10 * (i + 1)), cuY(v[k])], de: (x, y) => (CU.y0 - y) / CU.h * CU.ym })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, i) => Math.abs(v[k] - cuT(p, 10 * (i + 1))) < 1e-6),
    sol: p => ({ a: cuT(p, 10), b: cuT(p, 20), c: cuT(p, 30) }), texto: p => `${cuT(p, 10)}, ${cuT(p, 20)} y ${cuT(p, 30)} °C`,
    dib(v, K, p, f) {
      let s = K.t(186, 14, 'un tinto en su pocillo: cada 10 minutos pierde la', 's tm') + K.t(186, 28, 'mitad de lo que le falta para llegar al salón', 's tm');
      for (let t = 0; t <= 30; t += 10) s += K.l(cuX(t), CU.y0 - CU.h, cuX(t), CU.y0, t ? 'lr' : 'lm') + K.t(cuX(t), CU.y0 + 14, t, 's tm');
      for (let T = 0; T <= 90; T += 10) s += K.l(CU.x0, cuY(T), CU.x0 + CU.w, cuY(T), T ? 'lr' : 'lm') + (T % 20 ? '' : K.t(CU.x0 - 5, cuY(T) + 4, T, 's tm', 'end'));
      s += K.t(CU.x0 + CU.w, CU.y0 + 28, 'minutos', 's tm', 'end') + K.t(8, cuY(90) + 4, '°C', 's tm', 'start');
      s += K.l(CU.x0, cuY(p.amb), CU.x0 + CU.w, cuY(p.amb), 'lg d') + K.t(CU.x0 + 8, cuY(p.amb) + 14, `el salón: ${p.amb} °C`, 's tg', 'start');
      s += K.pl([[cuX(0), cuY(p.t0)], [cuX(10), cuY(v.a)], [cuX(20), cuY(v.b)], [cuX(30), cuY(v.c)]], 'la gr') + K.c(cuX(0), cuY(p.t0), 5, 'fA') + K.t(cuX(0) + 8, cuY(p.t0) - 8, `${p.t0} °C`, 's ta', 'start');
      ['a', 'b', 'c'].forEach((k, i) => { s += K.t(cuX(10 * (i + 1)) - 2, cuY(v[k]) - 18, `${r1(v[k])}°`, 's'); });
      if (f) {
        const pts = []; for (let t = 0; t <= 30; t += 1) pts.push([cuX(t), cuY(cuT(p, t))]);
        s += K.f(f, K.pl(pts, 'lo d') + [10, 20, 30].map((t, i) => K.c(cuX(t), cuY(cuT(p, t)), 4, Math.abs(v['abc'[i]] - cuT(p, t)) < 1e-6 ? 'fo' : 'fF')).join(''));
      }
      return s;
    },
    aviso: (v, p) => ([v.a, v.b, v.c].some(x => x < p.amb) ? 'Nada se enfría por debajo del salón: cuando llega a su temperatura, el calor deja de pasar.'
      : !(v.a < p.t0 && v.b < v.a && v.c < v.b) ? 'El tinto está más caliente que el salón: solo puede perder calor, así que cada punto va más abajo que el anterior.'
        : (p.t0 - v.a === v.a - v.b && v.a - v.b === v.b - v.c) ? 'No baja parejo: cuando la diferencia con el salón se achica, el calor pasa más despacio y la curva se aplana.'
          : 'En cada punto mide lo que le falta para llegar al salón, quítale la mitad de eso y marca ahí el siguiente.'),
    bien: (v, p) => { const d = p.t0 - p.amb; return `Le faltan ${d} °C: pierde ${d / 2} y queda en ${cuT(p, 10)}. Luego le faltan ${d / 2}: pierde ${d / 4} (${cuT(p, 20)}). Luego pierde ${d / 8} (${cuT(p, 30)}). Cada vez más despacio.`; },
    lee: (v, p) => { const d = p.t0 - p.amb; return `$${p.amb} + \\tfrac{${d}}{2},\\quad ${p.amb} + \\tfrac{${d}}{4},\\quad ${p.amb} + \\tfrac{${d}}{8}$`; },
  });

  // El paseo al río: se escoge la pared del recipiente del café y la del de la gaseosa, y el color por fuera del de la gaseosa.
  // Quedan media hora al sol: el café debe seguir caliente y la gaseosa fría. Un aislante frena el calor en los dos sentidos.
  const TE = { k: [0.082, 0.04, 0.0147], n: ['metal', 'vidrio', 'icopor'], col: ['negro', 'blanco'], xs: [90, 250] };
  const teCafe = (v, p, min) => p.aire + (p.cafe - p.aire) * Math.exp(-TE.k[lim(Math.round(v.c), 0, 2)] * min);
  const teGas = (v, p, min) => { const amb = p.aire + (Math.round(v.k) ? 0 : p.sol); return amb - (amb - p.gas) * Math.exp(-TE.k[lim(Math.round(v.g), 0, 2)] * min); };
  XG.ensayo('energia-termo', {
    guia: [['drag', 'Desliza las correderas: pared de cada recipiente y color. Toca ▶ y pasa media hora al sol.', ARR]],
    pie: 'Escoge las paredes y el color, y deja pasar el tiempo.', alto: () => 240, ms: 2800, vive: true,
    lanza: () => [90, 216],
    ini: () => ({ c: 0, g: 0, k: 0 }),
    asas: () => [{ k: 'c', min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [40 + v.c * 50, 178], de: x => (x - 40) / 50 },
      { k: 'g', min: 0, max: 2, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [200 + v.g * 50, 178], de: x => (x - 200) / 50 },
      { k: 'k', min: 0, max: 1, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [225 + v.k * 50, 222], de: x => (x - 225) / 50 }],
    logra: (v, p) => teCafe(v, p, p.min) >= p.cafeMin && teGas(v, p, p.min) <= p.gasMax,
    resultado: (v, p) => `A los ${p.min} minutos el café quedó a ${Math.round(teCafe(v, p, p.min))} °C y la gaseosa a ${Math.round(teGas(v, p, p.min))} °C.`,
    sol: () => ({ c: 2, g: 2, k: 1 }), texto: () => 'icopor para los dos, y el de la gaseosa blanco por fuera',
    aviso: v => (v.c !== 2 ? 'El café pierde calor hacia el aire: necesita la pared que más frene ese paso, la que guarda aire quieto.'
      : v.g !== 2 ? 'Un aislante no calienta ni enfría: frena el calor en los dos sentidos. A la gaseosa el calor le quiere ENTRAR.'
        : 'Al sol también llega calor por radiación: lo oscuro la absorbe casi toda y lo claro la refleja.'),
    bien: () => 'El icopor frena el calor que sale del café y también el que quiere entrar a la gaseosa; el blanco refleja la radiación del sol.',
    dib(v, K, p, t, mem) {
      const min = p.min * t, T = mem.reloj || 0, grosor = [3, 6, 11];
      let s = K.t(90, 16, `meta: ${p.cafeMin} °C o más`, 's tm') + K.t(250, 16, `meta: ${p.gasMax} °C o menos`, 's tm');
      s += K.c(170, 46, 9, 'fG'); for (let i = 0; i < 8; i++) { const a = i * 45 + T * 20, [x1, y1] = K.at(170, 46, 12, a), [x2, y2] = K.at(170, 46, 17, a); s += K.l(x1, y1, x2, y2, 'lg'); }
      s += K.t(170, 78, `aire: ${p.aire} °C`, 's tm') + K.t(170, 94, `${Math.round(min)} min`, 's');
      [['c', teCafe(v, p, min), 'café', 'fF', v.c], ['g', teGas(v, p, min), 'gaseosa', 'fa', v.g]].forEach(([k, temp, n, cl, q], i) => {
        const x = TE.xs[i], w = grosor[lim(Math.round(q), 0, 2)], claro = k === 'g' && Math.round(v.k) === 1;
        const bien = k === 'c' ? temp >= p.cafeMin : temp <= p.gasMax;
        if (t >= 1) s += K.r(x - 40, 28, 80, 22, bien ? 'bien' : 'mal', 4);
        s += K.t(x, 44, `${n}: ${Math.round(temp)} °C`, 's');
        s += K.r(x - 20 - w, 60 - w / 2, 40 + 2 * w, 84 + w, k === 'g' ? (claro ? 'fc' : 'fk') : 'fz', 6) + K.r(x - 20, 62, 40, 80, 'fn', 3) + K.r(x - 20, 76, 40, 66, cl, 3);
        s += K.t(x, 164, `pared de ${TE.n[lim(Math.round(q), 0, 2)]}`, 's ta') + K.l(x - 50, 178, x + 50, 178, 'lm gr');
        for (let j = 0; j < 3; j++) s += K.l(x - 50 + j * 50, 174, x - 50 + j * 50, 182, 'lm');
        mem.rastros.forEach((r, j) => { s += K.t(i ? 322 : 18, 76 + j * 13, `${Math.round(i ? teGas(r.v, p, p.min) : teCafe(r.v, p, p.min))}°`, 's tm rastro', i ? 'end' : 'start'); });
      });
      s += K.t(250, 206, `por fuera: ${TE.col[lim(Math.round(v.k), 0, 1)]}`, 's ta') + K.l(225, 222, 275, 222, 'lm gr') + K.l(225, 218, 225, 226, 'lm') + K.l(275, 218, 275, 226, 'lm');
      return s;
    },
  });

  // El mechero: entrega los mismos julios cada minuto. Se escogen los minutos de agua y de arena para que las dos lleguen a la misma
  // temperatura. Cada grado del agua cuesta mucho más.
  const AA = { xs: [95, 245], x0: [30, 180], w: 130 };
  const aaSube = (p, s, min) => p.pot * min / (s[0] * s[1]);
  const aaMin = (p, s) => (p.meta - p.t0) * s[0] * s[1] / p.pot;
  XG.ensayo('energia-arena-agua', {
    guia: [['drag', 'Desliza los minutos de mechero de cada vaso y toca ▶: se calientan y el termómetro sube.', ARR]],
    pie: 'Escoge los minutos de mechero de cada vaso.', alto: () => 236, ms: 2800, vive: true,
    lanza: () => [170, 116],
    ini: () => ({ a: 0, s: 0 }),
    asas: p => ['a', 's'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [AA.x0[i] + v[k] / p.max * AA.w, 200], de: x => (x - AA.x0[i]) / AA.w * p.max })),
    logra: (v, p) => Math.abs(p.t0 + aaSube(p, p.agua, v.a) - p.meta) < 1e-6 && Math.abs(p.t0 + aaSube(p, p.arena, v.s) - p.meta) < 1e-6,
    resultado: (v, p) => `El agua llegó a ${r1(p.t0 + aaSube(p, p.agua, v.a))} °C y la arena a ${r1(p.t0 + aaSube(p, p.arena, v.s))} °C.`,
    sol: p => ({ a: aaMin(p, p.agua), s: aaMin(p, p.arena) }), texto: p => `${aaMin(p, p.agua)} minutos el agua y ${aaMin(p, p.arena)} la arena`,
    aviso: v => (v.a === v.s ? 'El mismo calor no sube lo mismo a los dos: cada grado del agua cuesta mucho más que cada grado de la arena.'
      : 'Calcula cuántos julios pide cada vaso: masa × lo que cuesta un grado × los grados que debe subir. Después mira cuántos minutos de mechero son.'),
    bien: (v, p) => { const d = p.meta - p.t0, qa = p.agua[0] * p.agua[1] * d, qs = p.arena[0] * p.arena[1] * d; return `Agua: ${p.agua[0]} × ${mil(p.agua[1])} × ${d} = ${mil(qa)} J, ${qa / p.pot} min. Arena: ${p.arena[0]} × ${p.arena[1]} × ${d} = ${mil(qs)} J, ${qs / p.pot} min. Al agua cada grado le cuesta más.`; },
    lee: (v, p) => { const d = p.meta - p.t0; return `$\\tfrac{${p.agua[0] * p.agua[1] * d}}{${p.pot}} = ${aaMin(p, p.agua)},\\quad \\tfrac{${p.arena[0] * p.arena[1] * d}}{${p.pot}} = ${aaMin(p, p.arena)}$`; },
    dib(v, K, p, t, mem) {
      const tau = t * Math.max(v.a, v.s, 1), T = mem.reloj || 0;
      let s = '';
      [['a', p.agua, 'agua', 'fa'], ['s', p.arena, 'arena', 'fg']].forEach(([k, su, n, cl], i) => {
        const x = AA.xs[i], min = t > 0 ? Math.min(tau, v[k]) : 0, temp = p.t0 + aaSube(p, su, min), arde = t > 0 && t < 1 && tau < v[k];
        s += K.t(x, 14, `${su[0]} kg de ${n}`, 's') + K.t(x, 28, `${mil(su[1])} J por kg y grado`, 's tm');
        if (t >= 1) s += K.r(x - 32, 34, 64, 22, Math.abs(temp - p.meta) < 1e-6 ? 'bien' : 'mal', 4);
        s += K.t(x, 50, `${r1(temp)} °C`, 's') + K.r(x - 30, 62, 60, 62, 'fc', 4) + K.r(x - 26, 80, 52, 40, cl, 2) + K.l(x - 34, 126, x + 34, 126, 'lm');
        const ll = arde ? 14 + Math.sin(T * 11 + i) * 3 + Math.sin(t * 60) * 2 : 5 + Math.sin(T * 6 + i);
        s += K.r(x - 7, 148, 14, 18, 'fz', 3) + K.p([[x - 6, 148], [x, 148 - ll], [x + 6, 148]], 'fF');
        s += K.t(x, 184, `${r1(v[k])} min de mechero`, 's ta') + K.l(AA.x0[i], 200, AA.x0[i] + AA.w, 200, 'lm gr');
        for (let q = 0; q <= p.max; q += 5) s += K.l(AA.x0[i] + q / p.max * AA.w, 196, AA.x0[i] + q / p.max * AA.w, 204, 'lm') + (q % 10 ? '' : K.t(AA.x0[i] + q / p.max * AA.w, 220, q, 's tm'));
        mem.rastros.forEach(r => { s += K.c(AA.x0[i] + r.v[k] / p.max * AA.w, 208, 3, 'fM rastro'); });
      });
      return s + K.t(170, 148, `${mil(p.pot)} J`, 's tm') + K.t(170, 162, 'por minuto', 's tm') + K.t(170, 78, `meta: ${p.meta} °C`, 's tg');
    },
  });

  // La tina: dos llaves, una de agua caliente y otra de fría. Se escogen los litros de cada una para llenar la tina con el volumen
  // y la temperatura pedidos. Al lanzar, el agua cae y el termómetro marca la mezcla.
  const MZ = { xs: [86, 254], y0: 128, u: 8 };
  const mzT = (v, p) => (v.c + v.f > 0 ? (v.c * p.tc + v.f * p.tf) / (v.c + v.f) : 0);
  const mzSol = p => { const c = p.total * (p.meta - p.tf) / (p.tc - p.tf); return { c: r3(c), f: r3(p.total - c) }; };
  XG.ensayo('energia-mezcla-tina', {
    guia: [['drag', 'Sube el nivel de cada tanque hasta los litros que usarás y toca ▶: el agua cae y se mezcla.', ARR]],
    pie: 'Escoge los litros de agua caliente y de agua fría.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 200],
    ini: () => ({ c: 0, f: 0 }),
    asas: p => ['c', 'f'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MZ.xs[i], MZ.y0 - v[k] * MZ.u], de: (x, y) => (MZ.y0 - y) / MZ.u })),
    logra: (v, p) => v.c + v.f === p.total && Math.abs(mzT(v, p) - p.meta) < 1e-6,
    resultado: (v, p) => (v.c + v.f > 0 ? `La tina quedó con ${r1(v.c + v.f)} L a ${r1(mzT(v, p))} °C.` : 'No abriste ninguna llave: la tina quedó vacía.'),
    sol: p => mzSol(p), texto: p => { const S = mzSol(p); return `${S.c} L de caliente y ${S.f} L de fría`; },
    aviso: (v, p) => (v.c === v.f && v.c > 0 ? 'Con partes iguales la mezcla queda en el punto medio de las dos temperaturas. Aquí debe quedar más cerca de una de ellas: hace falta más de esa.'
      : v.c + v.f !== p.total ? 'Son dos condiciones a la vez: entre las dos llaves deben completar los litros de la tina, y además la mezcla debe quedar en la temperatura pedida.'
        : 'Lo que cede la caliente es lo que gana la fría: litros de caliente × los grados que baja = litros de fría × los grados que sube.'),
    bien: (v, p) => { const S = mzSol(p); return `La caliente baja ${p.tc - p.meta} °C y la fría sube ${p.meta - p.tf} °C: ${S.c} × ${p.tc - p.meta} = ${S.f} × ${p.meta - p.tf}. Hace falta más fría porque cada litro suyo cambia menos.`; },
    lee: (v, p) => { const S = mzSol(p); return `$\\dfrac{${S.c} \\times ${p.tc} + ${S.f} \\times ${p.tf}}{${p.total}} = ${p.meta}\\ ^\\circ\\text{C}$`; },
    dib(v, K, p, t, mem) {
      const T = mem.reloj || 0, tot = v.c + v.f, cae = t > 0 ? t : 0;
      let s = '';
      [['c', 'caliente', p.tc, 'fF'], ['f', 'fría', p.tf, 'fa']].forEach(([k, n, temp, cl], i) => {
        const x = MZ.xs[i], q = v[k] * (1 - cae), y = MZ.y0 - q * MZ.u;
        s += K.t(x, 14, `${n}: ${temp} °C`, 's') + K.r(x - 16, MZ.y0 - p.max * MZ.u - 4, 32, p.max * MZ.u + 4, 'fc', 3) + K.r(x - 16, y, 32, MZ.y0 - y, cl, 2);
        for (let L = 0; L <= p.max; L += 2) s += K.l(x + (i ? -16 : 16), MZ.y0 - L * MZ.u, x + (i ? -22 : 22), MZ.y0 - L * MZ.u, 'lm') + (L % 4 ? '' : K.t(x + (i ? -26 : 26), MZ.y0 - L * MZ.u + 4, L, 's tm', i ? 'end' : 'start'));
        s += K.t(x + (i ? 22 : -22), MZ.y0 - v[k] * MZ.u + 4, `${r1(v[k])} L`, 's ta', i ? 'start' : 'end');
        s += K.pl([[x, MZ.y0], [x, 150], [i ? 228 : 112, 150], [i ? 228 : 112, 160]], 'lm');
        if (cae > 0 && cae < 1 && v[k] > 0) s += K.l(i ? 228 : 112, 160, i ? 228 : 112, 206, i ? 'la' : 'lf');
        mem.rastros.forEach(r => { s += K.c(x + (i ? 30 : -30), MZ.y0 - r.v[k] * MZ.u, 3, 'fM rastro'); });
      });
      for (let i = 0; i < 3 && t <= 0; i++) { const y = 26 - ((T * 9 + i * 5) % 12); s += K.c(MZ.xs[0] - 8 + i * 8, y + 4, 1.6, 'fn sn'); }
      const lleno = lim(tot * cae / (2 * p.max), 0, 1) * 44;
      s += K.r(106, 160, 128, 52, 'fc', 8) + K.r(110, 208 - lleno, 120, lleno, 'fa', 4);
      s += K.t(170, 142, `la tina: ${p.total} L a ${p.meta} °C`, 's tg');
      if (t >= 1) s += K.r(114, 172, 112, 24, tot === p.total && Math.abs(mzT(v, p) - p.meta) < 1e-6 ? 'bien' : 'mal', 4) + K.t(170, 189, tot > 0 ? `${r1(tot)} L a ${r1(mzT(v, p))} °C` : 'vacía', 's');
      return s;
    },
  });

  // Convección (va al gimnasio): dónde va la resistencia para calentar TODA el agua del tanque, y dónde el hielo para enfriar TODAS
  // las latas de la nevera de icopor. Al comprobar se ven las corrientes: lo caliente sube, lo frío baja.
  const CV = { y: q => 164 - q * 46, n: ['abajo', 'en el medio', 'arriba'] };
  XG.tacto('energia-conveccion', {
    guia: [['drag', 'Sube o baja la resistencia y la bolsa de hielo hasta el sitio donde hacen bien su trabajo.', ARR]],
    pie: 'Arrastra la resistencia y la bolsa de hielo.', alto: () => 232, ms: 1700,
    ini: () => ({ r: 1, h: 1 }),
    asas: () => [{ k: 'r', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [90, CV.y(v.r)], de: (x, y) => (164 - y) / 46 },
      { k: 'h', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [250, CV.y(v.h)], de: (x, y) => (164 - y) / 46 }],
    ok: v => v.r === 0 && v.h === 2,
    sol: () => ({ r: 0, h: 2 }), texto: () => 'la resistencia abajo y el hielo arriba',
    dib(v, K, p, f) {
      const yr = CV.y(v.r), yh = CV.y(v.h);
      let s = K.t(90, 16, 'calentar TODA el agua', 's') + K.t(250, 16, 'enfriar TODAS las latas', 's') + K.t(90, 32, 'resistencia eléctrica', 's tm') + K.t(250, 32, 'bolsa de hielo', 's tm');
      s += K.r(30, 44, 120, 142, 'fc', 6) + K.r(34, 54, 112, 128, 'fa', 3) + K.r(60, yr - 4, 60, 8, 'fF', 4);
      s += K.r(190, 44, 120, 142, 'fn', 8) + K.r(198, 52, 104, 126, 'fc', 3);
      [72, 118, 162].forEach(y => { s += K.r(204, y - 9, 12, 18, 'fg', 3) + K.r(284, y - 9, 12, 18, 'fg', 3); });
      s += K.r(222, yh - 10, 56, 20, 'fa', 6) + K.t(250, yh + 4, 'hielo', 's');
      if (f) {
        // Agua: sube desde la resistencia; lo que queda debajo no se mueve.
        const top = 60, L = (yr - 14 - top) * f;
        if (L > 6) s += K.ar(90, yr - 12, 90, yr - 12 - L, 'lf') + K.ar(44, yr - 12 - L, 44, yr - 12, 'la') + K.ar(136, yr - 12 - L, 136, yr - 12, 'la');
        const M = (170 - yh - 14) * f;
        if (M > 6) s += K.ar(250, yh + 14, 250, yh + 14 + M, 'la') + K.ar(220, yh + 14 + M, 220, yh + 14, 'lf') + K.ar(280, yh + 14 + M, 280, yh + 14, 'lf');
        s += K.f(f, K.t(90, 204, v.r < 0.5 ? 'la corriente recorre todo' : 'debajo sigue fría', `s ${v.r < 0.5 ? 'to' : 'tf'}`)
          + K.t(250, 204, v.h > 1.5 ? 'el aire frío baja a todas' : 'encima siguen tibias', `s ${v.h > 1.5 ? 'to' : 'tf'}`)
          + K.t(170, 222, 'lo caliente sube · lo frío baja', 's tm'));
      }
      return s;
    },
    aviso: v => (v.r !== 0 ? 'El agua que se calienta se vuelve más liviana y sube; no baja. Mira qué parte del tanque queda sin corriente.'
      : 'El aire que se enfría se vuelve más pesado y baja; no sube. Mira qué latas se quedan sin ese aire frío.'),
    bien: () => 'Lo caliente sube y lo frío baja: la resistencia va abajo y el hielo arriba, para que la corriente de convección lo recorra todo.',
  });

  // En movimiento (va al gimnasio): se pone el termómetro en la temperatura de equilibrio y, al soltarlo, los dos cuerpos se juntan
  // y el calor pasa del caliente al frío hasta igualarse.
  const EQ = { x: 296, y0: 184, u: 1.5 };
  const eqT = t => (t.a[0] * t.a[1] + t.b[0] * t.b[1]) / (t.a[0] + t.b[0]);
  XG.suelta('energia-suelta-equilibrio', {
    guia: [['drag', 'Sube la marca hasta la temperatura en que quedarán los dos y suéltala: el calor pasa.', ARR]],
    alto: 214, ms: 2200, pie: 'Sube la marca del termómetro y suéltala.',
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.v, en: x => [EQ.x, EQ.y0 - x * EQ.u], de: (px, py) => (EQ.y0 - py) / EQ.u }),
    meta: t => eqT(t),
    dib(t, x, K, p, f) {
      const eq = eqT(t), wa = 42 + t.a[0] * 8, wb = 42 + t.b[0] * 8, sep = 30 * (1 - Math.min(1, f * 2.5)), g = Math.max(0, (f - 0.4) / 0.6);
      const ta = t.a[1] + (eq - t.a[1]) * g, tb = t.b[1] + (eq - t.b[1]) * g, xa = 125 - wa - sep, xb = 125 + sep;
      let s = K.t(125, 20, t.n, 's tm') + K.l(14, 160, 250, 160, 'lm');
      s += K.r(xa, 160 - wa, wa, wa, 'fF', 4) + K.t(xa + wa / 2, 160 - wa / 2 - 3, `${t.a[0]} kg`, 's') + K.t(xa + wa / 2, 160 - wa / 2 + 12, `${r1(ta)} °C`, 's');
      s += K.r(xb, 160 - wb, wb, wb, 'fa', 4) + K.t(xb + wb / 2, 160 - wb / 2 - 3, `${t.b[0]} kg`, 's') + K.t(xb + wb / 2, 160 - wb / 2 + 12, `${r1(tb)} °C`, 's');
      if (f > 0.4 && f < 1) s += K.ar(xa + wa - 16, 160 - Math.min(wa, wb) - 10, xb + 16, 160 - Math.min(wa, wb) - 10, 'lf') + K.t(125, 160 - Math.min(wa, wb) - 16, 'calor', 's tf');
      // El termómetro, con la marca que se arrastra.
      s += K.r(EQ.x - 6, EQ.y0 - 100 * EQ.u - 4, 12, 100 * EQ.u + 8, 'fc', 6) + K.r(EQ.x - 3, EQ.y0 - eq * g * EQ.u, 6, eq * g * EQ.u, 'fF', 2);
      for (let q = 0; q <= 100; q += 10) s += K.l(EQ.x - 12, EQ.y0 - q * EQ.u, EQ.x - 7, EQ.y0 - q * EQ.u, 'lm') + (q % 20 ? '' : K.t(EQ.x - 16, EQ.y0 - q * EQ.u + 4, q, 's tm', 'end'));
      s += K.t(EQ.x, 206, '°C', 's tm') + K.l(EQ.x - 10, EQ.y0 - x * EQ.u, EQ.x + 26, EQ.y0 - x * EQ.u, 'la gr') + K.t(EQ.x + 28, EQ.y0 - x * EQ.u - 6, x, 's ta', 'end');
      if (f >= 1) s += K.r(70, 176, 110, 24, x === eq ? 'bien' : 'mal', 4) + K.t(125, 193, `quedan a ${r1(eq)} °C`, 's');
      return s;
    },
    falla: (t, x) => (x > Math.max(t.a[1], t.b[1]) || x < Math.min(t.a[1], t.b[1]) ? `No pueden quedar a ${x} °C: el equilibrio siempre cae entre las dos temperaturas del comienzo.`
      : t.a[0] !== t.b[0] && Math.abs(x - (t.a[1] + t.b[1]) / 2) < 3 ? 'El punto medio solo sirve con cantidades iguales: aquí la que tiene más masa jala el equilibrio hacia su temperatura.'
        : `A ${x} °C no cuadra: lo que cede el caliente tiene que ser lo mismo que gana el frío.`),
    cuenta: t => t.cuenta,
  });

  return { peReal, baReal, lmFin, lmBuenas, veSol, tbV, ruV, cuT, teCafe, teGas, aaMin, mzSol, eqT };
})();
;
//#archivo js/games/cn-celula.js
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
;
//#archivo js/games/cn-organelos.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-organelos» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Siete por lección, todos con el
// prefijo `organelos-`. La meta de cada uno es una propiedad que se calcula; la escena no dice la respuesta hasta comprobar.
const CNOG = (() => {
  const R = Math.round, n = x => Math.round(x * 100) / 100;
  const rv = v => Object.fromEntries(Object.keys(v).map(k => [k, R(v[k])]));
  const guia = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  const bio = (x, y, s, nom, o) => (typeof BIO !== 'undefined' && BIO[nom] ? BIO.en(x, y, s, nom, o) : '');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));

  // ── Piezas de dibujo: organelos a línea y relleno del tema.
  const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, rx))}" ry="${n(Math.max(0, ry))}"/>`;
  const aro = (x, y, rx, ry, cls) => `<ellipse class="xl ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(Math.max(0, rx))}" ry="${n(Math.max(0, ry))}"/>`;
  const via = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const mito = (K, x, y, s = 1) => el(x, y, 17 * s, 10 * s, 'ff') + K.pl([[x - 11 * s, y], [x - 7 * s, y - 5 * s], [x - 3 * s, y + 5 * s], [x + s, y - 5 * s], [x + 5 * s, y + 5 * s], [x + 9 * s, y - 2 * s]], 'lf');
  const cloro = (K, x, y, s = 1) => el(x, y, 16 * s, 10 * s, 'fo') + [-7, 0, 7].map(d => K.l(x + d * s, y - 5 * s, x + d * s, y + 5 * s, 'lo')).join('');
  const nucleo = (K, x, y, r = 20) => K.c(x, y, r, 'fv') + K.c(x + r * 0.25, y - r * 0.2, r * 0.28, 'fv');
  const ribos = (K, l) => l.map(([x, y]) => K.c(x, y, 2.4, 'fk')).join('');
  const hex = (K, x, y, r, cls) => K.p([0, 1, 2, 3, 4, 5].map(i => [x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]), cls);
  const sol = (K, x, y, r = 11) => K.c(x, y, r, 'fG') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return K.l(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 8) * Math.cos(a), y + (r + 8) * Math.sin(a), 'lg'); }).join('');
  const burbujas = (K, x, y0, alto, cuantas, t, ancho = 36) => Array.from({ length: Math.max(0, R(cuantas)) }, (_, i) => K.c(x - ancho / 2 + (i * 11) % ancho, y0 - ((t * alto * 1.3 + i * 17) % alto), 2.2, 'fc')).join('');

  // ── Asas: saltar entre sitios fijos, deslizar de lado y deslizar hacia arriba.
  const cerca = (pts, x, y) => pts.reduce((b, q, i) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(pts[b][0] - x, pts[b][1] - y) ? i : b), 0);
  const sitio = (k, pts, o = {}) => ({ k, min: 0, max: pts.length - 1, paso: 1, cara: XG.asa.punto, en: v => pts[tope(R(v[k]), 0, pts.length - 1)], de: (x, y) => cerca(pts, x, y), ...o });
  const desl = (k, min, max, paso, x0, x1, y) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * (x1 - x0), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) });
  const vert = (k, min, max, paso, x, y0, y1) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 + (v[k] - min) / (max - min) * (y1 - y0)], de: (px, py) => min + (py - y0) / (y1 - y0) * (max - min) });
  const marca = (K, f, x, y, ok, r = 6) => K.f(f, K.c(x, y, r, ok ? 'fo' : 'ff'));

  // ══════════════════════════════ icf-cn-organelos-1 · Las partes de la célula ══════════════════════════════

  // Una célula animal completa, con centro en (100, 112).
  const celAnimal = K => el(100, 112, 84, 76, 'fa') + aro(100, 112, 84, 76, 'la gr') + nucleo(K, 86, 100, 26) + mito(K, 136, 146) + mito(K, 46, 128, 0.85)
    + ribos(K, [[52, 76], [150, 96], [122, 62], [40, 104], [124, 176]]);

  // 1 · Los rótulos cruzados: la lámina tiene las líneas en la parte equivocada; cada punta se lleva a la parte que nombra.
  const RC = [{ n: 'membrana', at: [159, 58] }, { n: 'núcleo', at: [86, 100] }, { n: 'mitocondria', at: [136, 146] }, { n: 'ribosoma', at: [52, 76] }, { n: 'citoplasma', at: [92, 168] }];
  const rcPin = (i, s) => [RC[tope(R(s), 0, 4)].at[0], RC[tope(R(s), 0, 4)].at[1] + (i - 1) * 6];
  XG.tacto('organelos-rotulos-cruzados', {
    guia: guia('Arrastra la punta de cada línea hasta la parte de la célula que nombra su rótulo.'),
    pie: 'Arrastra la punta de cada línea.', alto: () => 212,
    ini: p => Object.fromEntries(p.rot.map((_, i) => [`r${i}`, p.ini[i]])),
    asas: p => p.rot.map((_, i) => ({ k: `r${i}`, min: 0, max: 4, paso: 1, cara: XG.asa.punto, en: v => rcPin(i, v[`r${i}`]), de: (x, y) => cerca(RC.map(q => q.at), x, y) })),
    ok: (v, p) => p.rot.every((nom, i) => RC[v[`r${i}`]].n === nom),
    sol: p => Object.fromEntries(p.rot.map((nom, i) => [`r${i}`, RC.findIndex(q => q.n === nom)])),
    texto: p => p.rot.map(nom => `${nom}: ${{ membrana: 'el borde', núcleo: 'la esfera grande', mitocondria: 'la cápsula con pliegues', ribosoma: 'el puntito', citoplasma: 'el relleno' }[nom]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = celAnimal(K);
      p.rot.forEach((nom, i) => {
        const y = 44 + i * 62, [x0, y0] = rcPin(i, v[`r${i}`]), ok = RC[v[`r${i}`]].n === nom;
        s += K.l(x0, y0, 236, y, 'lm') + K.r(236, y - 13, 96, 26, 'fc', 6) + K.t(284, y + 5, nom, 's');
        s += marca(K, f, x0, y0, ok, 7) + K.f(f, K.t(284, y + 27, `tocó: ${RC[v[`r${i}`]].n}`, `s ${ok ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => `Quedaron bien ${p.rot.filter((nom, i) => RC[v[`r${i}`]].n === nom).length} de ${p.rot.length}. Fíjate en la forma: un borde, una esfera, una cápsula con pliegues, un puntito o el relleno.`,
    bien: () => 'El borde es la membrana, la esfera grande el núcleo y la cápsula con pliegues la mitocondria.',
  });

  // 2 · La ruta de una proteína: en cada paso se elige la parte que lo hace y se lanza; la orden avanza hasta donde acierta.
  const RP = { filas: ['mitocondria', 'membrana', 'núcleo', 'ribosoma'], pasos: ['receta', 'arma', 'energía', 'sale'], va: [2, 3, 0, 1], x: j => 138 + j * 50, y: i => 62 + i * 27 };
  const rpHasta = v => { const j = RP.va.findIndex((q, i) => v[`c${i}`] !== q); return j < 0 ? 4 : j; };
  XG.ensayo('organelos-ruta-proteina', {
    guia: guia('En cada columna, sube o baja el punto hasta la parte que hace ese paso. Luego toca ▶.'),
    pie: 'Elige la parte de cada paso y lanza.', alto: () => 238, ms: 2400,
    lanza: () => [314, 206],
    ini: () => ({ c0: 0, c1: 0, c2: 0, c3: 0 }),
    asas: () => RP.pasos.map((_, j) => ({ k: `c${j}`, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [RP.x(j), RP.y(v[`c${j}`])], de: (x, y) => (y - RP.y(0)) / 27 })),
    logra: v => rpHasta(v) === 4,
    resultado: v => { const h = rpHasta(rv(v)); return h === 4 ? 'La proteína se armó con su receta, tuvo energía y salió de la célula.' : `La orden se detuvo en el paso «${RP.pasos[h]}»: ahí pusiste ${RP.filas[R(v[`c${h}`])]}.`; },
    sol: () => Object.fromEntries(RP.va.map((q, i) => [`c${i}`, q])),
    texto: () => 'receta: núcleo; arma: ribosoma; energía: mitocondria; sale: membrana',
    aviso: () => 'Sigue la orden: primero hace falta la receta que guarda el ADN, luego quien arma, quien entrega energía útil y quien controla el paso.',
    bien: () => 'El núcleo guarda la receta, el ribosoma arma la proteína, la mitocondria da la energía útil y la membrana la deja salir.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      RP.filas.forEach((nom, i) => {
        const y = RP.y(i);
        s += K.l(104, y, 306, y, 'ls') + K.t(22, y + 4, nom, 's', 'start')
          + (i === 0 ? mito(K, 12, y, 0.4) : i === 1 ? K.arc(12, y, 6, 60, 300, 'la') : i === 2 ? K.c(12, y, 6, 'fv') : K.c(12, y, 2.6, 'fk'));
      });
      RP.pasos.forEach((nom, j) => { s += K.t(RP.x(j), 38, nom, 's tm') + K.l(RP.x(j), 50, RP.x(j), 156, 'lr') + K.c(RP.x(j), RP.y(v[`c${j}`]), 4, 'fA'); });
      const h = rpHasta(v);
      RP.pasos.forEach((nom, j) => {
        const x = 16 + j * 70, hecho = t > 0 && t * 4.4 >= j + 0.5;
        s += K.r(x, 190, 62, 32, hecho ? (j < h ? 'bien' : j === h ? 'mal' : 'fc') : 'fc', 6) + K.t(x + 31, 203, nom, 's tm') + K.t(x + 31, 217, RP.filas[v[`c${j}`]], 's');
        if (j < 3) s += K.l(x + 62, 206, x + 70, 206, 'lm');
      });
      if (t > 0) { const u = Math.min(t * 4.4, h + 0.5), x = 16 + Math.min(u, 3.9) * 70 + 8; s += hex(K, x, 182, 6, h === 4 ? 'fo' : 'fG'); }
      return s + K.t(16, 180, 'la orden', 's tm', 'start');
    },
  });

  // 3 · De animal a vegetal: cinco palancas ponen o quitan partes; la célula cambia en vivo y al comprobar dice qué puede hacer.
  const AV = [['par', 'pared'], ['vac', 'vacuola grande'], ['clo', 'cloroplastos'], ['nuc', 'núcleo'], ['mit', 'mitocondrias']];
  const AVF = { par: 'Le falta la capa firme que rodea por fuera a las células de las plantas.', vac: 'Le falta la bolsa de agua que empuja y mantiene firme a la célula.', clo: 'Esa célula recibe luz y fabrica azúcar: le falta dónde hacerlo.', nuc: 'Sin núcleo no tiene dónde guardar casi todo su ADN.', mit: 'Quitaste las mitocondrias: las plantas también sacan energía útil de su azúcar.' };
  const AVS = { par: 'Esa capa firme por fuera no es de esta célula.', vac: 'Esa bolsa grande de agua no es de esta célula.', clo: 'Donde vive esta célula no llega luz: las partes verdes no trabajarían.', nuc: 'Esta célula no lleva núcleo.', mit: 'Esta célula no lleva mitocondrias.' };
  const avMal = (v, p) => AV.map(q => q[0]).find(k => R(v[k]) !== p.va[k]);
  XG.tacto('organelos-arma-vegetal', {
    guia: guia('Corre cada palanca a la derecha para poner esa parte en la célula, o a la izquierda para quitarla.'),
    pie: 'Pon o quita partes con las palancas.', alto: () => 226,
    ini: p => ({ ...p.ini }),
    asas: () => AV.map(([k], i) => desl(k, 0, 1, 1, 252, 302, 44 + i * 38)),
    ok: (v, p) => !avMal(v, p),
    sol: p => ({ ...p.va }),
    texto: p => AV.filter(([k]) => p.va[k]).map(q => q[1]).join(', '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = v.par ? via('M34 22 H164 Q182 22 182 40 V166 Q182 184 164 184 H34 Q16 184 16 166 V40 Q16 22 34 22 Z', 'xl lg gr') + K.r(26, 32, 146, 142, 'fa', 14) + via('M40 32 H158 Q172 32 172 46 V160 Q172 174 158 174 H40 Q26 174 26 160 V46 Q26 32 40 32 Z', 'xl la')
        : el(99, 104, 76, 70, 'fa') + aro(99, 104, 76, 70, 'la gr');
      if (v.vac) s += el(92, 92, 40, 30, 'fc') + aro(92, 92, 40, 30, 'la');
      if (v.clo) s += cloro(K, 146, 128) + cloro(K, 138, 58, 0.9) + cloro(K, 48, 118, 0.9);
      if (v.nuc) s += nucleo(K, 62, 150, 15);
      if (v.mit) s += mito(K, 118, 154, 0.85);
      s += ribos(K, [[140, 84], [150, 104], [60, 66], [96, 50], [100, 132]]);
      AV.forEach(([k, nom], i) => {
        const y = 44 + i * 38;
        s += K.t(277, y - 14, nom, 's') + K.l(252, y, 302, y, 'lm gr') + K.t(238, y + 4, 'no', 's tm', 'end') + K.t(316, y + 4, 'sí', 's tm', 'start') + marca(K, f, 277, y + 15, v[k] === p.va[k], 4);
      });
      const mal = avMal(v, p);
      return s + K.f(f, K.t(99, 208, mal ? 'así no es esa célula' : `célula de ${p.de}`, `s ${mal ? 'tf' : 'to'}`));
    },
    aviso: (v, p) => { const k = avMal(v, p); return k ? (p.va[k] ? AVF[k] : AVS[k]) : 'Revisa cada parte.'; },
    bien: (v, p) => `La célula de ${p.de} tiene ${AV.filter(([k]) => p.va[k]).map(q => q[1]).join(', ')}.`,
  });

  // 4 · La escala en micrómetros: se estiran la bacteria y la célula hasta que quepan las veces que dice el enunciado.
  const EM = { x: u => 20 + u * 5 };
  XG.tacto('organelos-escala-micras', {
    guia: guia('Arrastra el borde derecho de la célula y el de la bacteria hasta darles su ancho en la regla.'),
    pie: 'Estira la célula y la bacteria.', alto: () => 230,
    ini: p => ({ c: p.c0, b: p.b0 }),
    asas: p => [desl('c', 10, p.max, 2, EM.x(10), EM.x(p.max), 70), desl('b', 1, 10, 1, EM.x(1), EM.x(10), 172)],
    ok: (v, p) => v.b * p.kb === p.g && v.c === p.g * p.kc,
    sol: p => ({ c: p.g * p.kc, b: p.g / p.kb }),
    texto: p => `bacteria de ${p.g / p.kb} µm y célula de ${p.g * p.kc} µm`,
    dib(v, K, p, f) {
      const wc = v.c * 5, wb = v.b * 5, wg = p.g * 5, nc = Math.floor(v.c / p.g + 1e-9), nb = Math.floor(p.g / v.b + 1e-9);
      let s = K.t(20, 32, `célula de ${p.cel}`, 's tm', 'start') + K.r(20, 42, wc, 56, 'fa', 10) + nucleo(K, 20 + Math.min(wc * 0.5, wc - 14), 70, Math.min(12, wc * 0.2))
        + K.t(20, 118, `glóbulo rojo · ${p.g} µm`, 's tm', 'start') + el(20 + wg / 2, 134, wg / 2, 9, 'ff')
        + K.t(20, 160, 'bacteria', 's tm', 'start') + K.r(20, 166, wb, 12, 'fo', 6);
      for (let u = 0; u <= p.max; u += 10) s += K.l(EM.x(u), 196, EM.x(u), 203, 'lm') + K.t(EM.x(u), 218, u, 's tm');
      s += K.l(20, 196, EM.x(p.max), 196, 'lm') + K.t(336, 190, 'µm', 's tm', 'end');
      // Al comprobar: los glóbulos que caben en la célula y las bacterias que caben en el glóbulo.
      let r = '';
      for (let i = 0; i < Math.min(nc, 12); i++) r += aro(20 + wg * (i + 0.5), 70, wg / 2, 9, 'lf');
      for (let i = 0; i < Math.min(nb, 10); i++) r += K.r(20 + wb * i, 144, Math.max(1, wb - 1), 6, 'fo', 3);
      const okc = v.c === p.g * p.kc, okb = v.b * p.kb === p.g;
      r += K.t(334, 32, `caben ${n(v.c / p.g)} glóbulos`, `s ${okc ? 'to' : 'tf'}`, 'end') + K.t(334, 160, `caben ${n(p.g / v.b)} bacterias`, `s ${okb ? 'to' : 'tf'}`, 'end');
      return s + K.f(f, r);
    },
    aviso: (v, p) => `Con tus medidas, en la célula caben ${n(v.c / p.g)} glóbulos en fila y en el glóbulo ${n(p.g / v.b)} bacterias; debían ser ${p.kc} y ${p.kb}.`,
    bien: (v, p) => `La bacteria mide ${p.g} ÷ ${p.kb} = ${p.g / p.kb} µm y la célula ${p.g} × ${p.kc} = ${p.g * p.kc} µm.`,
    lee: (v, p) => `$${p.g} \\div ${p.kb} = ${p.g / p.kb}$ y $${p.g} \\cdot ${p.kc} = ${p.g * p.kc}$`,
  });

  // 5 · El apagón: dos células de hoja con una tarea detenida; se lleva un tapón a la parte que, al fallar, lo explica.
  const AP = { cx: [88, 252], tar: [['ene', 'energía'], ['pro', 'proteínas'], ['azu', 'azúcar'], ['pas', 'paso']], ef: ['', '', 'ene', 'pro', 'pas', 'azu'], nom: ['nada', 'núcleo', 'mitocondria', 'ribosomas', 'membrana', 'cloroplasto'],
    dice: { '': 'nada de lo que se midió', ene: 'la energía útil', pro: 'la fabricación de proteínas', azu: 'el azúcar con luz', pas: 'el control del paso' } };
  const apPts = c => [[c, 14], [c - 30, 70], [c + 30, 108], [c + 32, 60], [c - 66, 84], [c - 16, 114]];
  XG.ensayo('organelos-apagon', {
    guia: guia('Lleva cada tapón a la parte de la célula que quieres apagar y toca ▶ para ver qué tarea se detiene.'),
    pie: 'Lleva un tapón a una parte de cada célula y lanza.', alto: () => 228, ms: 2000,
    lanza: () => [170, 206],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => ['a', 'b'].map((k, i) => sitio(k, apPts(AP.cx[i]))),
    logra: (v, p) => ['a', 'b'].every((k, i) => AP.ef[R(v[k])] === p.fallas[i]),
    resultado: v => `En la primera se detuvo ${AP.dice[AP.ef[R(v.a)]]}; en la segunda, ${AP.dice[AP.ef[R(v.b)]]}.`,
    sol: p => ({ a: AP.ef.indexOf(p.fallas[0]), b: AP.ef.indexOf(p.fallas[1]) }),
    texto: p => p.fallas.map(q => AP.nom[AP.ef.indexOf(q)]).join(' y '),
    aviso: () => 'Cada parte tiene un oficio: al apagarla se detiene justo esa tarea. Busca quién arma proteínas y quién entrega la energía útil.',
    bien: p => 'Sin ribosomas no se arman proteínas y sin mitocondrias no hay energía útil: cada tarea señala a su parte.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      ['a', 'b'].forEach((k, i) => {
        const c = AP.cx[i], P = apPts(c), ap = AP.ef[v[k]], op = q => (t > 0 && v[k] === q ? ` opacity="${n(1 - t * 0.75)}"` : '');
        s += K.r(c - 70, 28, 140, 112, 'fn', 12) + via(`M${c - 56} 30 H${c + 56} Q${c + 68} 30 ${c + 68} 42 V126 Q${c + 68} 138 ${c + 56} 138 H${c - 56} Q${c - 68} 138 ${c - 68} 126 V42 Q${c - 68} 30 ${c - 56} 30 Z`, 'xl lg gr')
          + K.r(c - 62, 36, 124, 96, 'fa', 10) + `<g${op(4)}>${K.l(c - 62, 50, c - 62, 118, 'la gr')}</g>`
          + `<g${op(1)}>${nucleo(K, P[1][0], P[1][1], 17)}</g><g${op(2)}>${mito(K, P[2][0], P[2][1], 0.9)}</g>`
          + `<g${op(3)}>${ribos(K, [[P[3][0], P[3][1]], [P[3][0] - 12, P[3][1] - 10], [P[3][0] + 8, P[3][1] + 14], [c + 6, 50]])}</g><g${op(5)}>${cloro(K, P[5][0], P[5][1], 0.9)}</g>`
          + K.t(c - 64, 20, i ? 'segunda' : 'primera', 's tm', 'start');
        AP.tar.forEach(([q, nom], j) => {
          const x = c - 62 + (j % 2) * 70, y = 156 + Math.floor(j / 2) * 18, on = p.fallas[i] !== q;
          s += K.c(x, y, 5, on ? 'fG' : 'fz') + K.t(x + 9, y + 4, nom, 's', 'start');
          if (t > 0) s += K.f(t, aro(x, y, 8, 8, (ap !== q) === on ? 'lo' : 'lf'));
        });
        if (t > 0) s += K.f(t, K.t(c, 198, ap === p.fallas[i] ? 'igual a lo observado' : 'no coincide', `s ${ap === p.fallas[i] ? 'to' : 'tf'}`));
      });
      return s;
    },
  });

  // 6 · Arma una bacteria: cada pieza de la bandeja se sube para meterla; al comprobar se ve si sigue siendo una bacteria.
  const AB = [['mem', 'membrana'], ['adn', 'ADN suelto'], ['rib', 'ribosomas'], ['nuc', 'núcleo'], ['mit', 'mitocondrias']];
  const abX = i => 40 + i * 65;
  const abMal = (v, p) => AB.map(q => q[0]).find(k => R(v[k]) !== p.va[k]);
  XG.tacto('organelos-arma-bacteria', {
    guia: guia('Sube una pieza de la bandeja para meterla en la bacteria; bájala para sacarla.'),
    pie: 'Sube las piezas que lleva una bacteria.', alto: () => 234,
    ini: () => Object.fromEntries(AB.map(([k]) => [k, 0])),
    asas: () => AB.map(([k], i) => vert(k, 0, 1, 1, abX(i), 198, 166)),
    ok: (v, p) => !abMal(v, p),
    sol: p => ({ ...p.va }),
    texto: p => AB.filter(([k]) => p.va[k]).map(q => q[1]).join(', '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = K.r(58, 34, 224, 104, 'fa', 50) + (v.mem ? via('M110 34 H230 Q282 34 282 86 Q282 138 230 138 H110 Q58 138 58 86 Q58 34 110 34 Z', 'xl la gr') : via('M110 34 H230 Q282 34 282 86 Q282 138 230 138 H110 Q58 138 58 86 Q58 34 110 34 Z', 'xl lm d'));
      if (v.nuc) s += K.c(126, 86, 34, 'fv');
      if (v.adn) s += via('M104 80 C118 58 148 108 156 80 C166 54 134 60 136 88 C138 118 100 110 104 80 Z', 'xl lf');
      if (v.rib) s += ribos(K, [[84, 70], [176, 56], [196, 116], [236, 70], [252, 100], [90, 108]]);
      if (v.mit) s += mito(K, 216, 90, 1);
      s += K.l(14, 182, 326, 182, 'ls');
      AB.forEach(([k, nom], i) => { s += K.l(abX(i), 166, abX(i), 198, 'lr') + K.t(abX(i), 224, nom, `s${v[k] ? '' : ' tm'}`) + marca(K, f, abX(i), 150, v[k] === p.va[k], 4); });
      const mal = abMal(v, p);
      return s + K.f(f, K.t(170, 22, mal ? 'así no es una bacteria' : 'procariota: el ADN va suelto en el citoplasma', `s ${mal ? 'tf' : 'to'}`));
    },
    aviso: (v, p) => { const k = abMal(v, p); return k === 'nuc' ? 'Con el ADN guardado en un núcleo ya no sería una bacteria: mira cómo se llama la célula que no lo tiene.' : k === 'mit' ? 'La bacteria es una célula más sencilla: no tiene organelos envueltos en su propia membrana.' : 'Le falta algo que tiene toda célula: lo que la envuelve, sus instrucciones o quien arma las proteínas.'; },
    bien: () => 'Membrana, ADN suelto en el citoplasma y ribosomas; sin núcleo ni mitocondrias.',
  });

  // 7 · ¿Cuántas caben en fila? Se estira la fila y, al soltar, se acomoda de verdad a lo ancho de la célula.
  XG.suelta('organelos-fila-caben', {
    guia: guia('Estira la fila hasta el número que crees que cabe y suéltala: se acomoda a lo ancho.'),
    alto: 214, ms: 1700, pie: 'Estira la fila y suéltala.',
    asa: () => ({ min: 1, max: 16, paso: 1, ini: 1, cara: XG.asa.h, en: x => [30 + x * 18, 184], de: px => (px - 30) / 18 }),
    meta: t => t.W / t.b,
    dib(t, x, K, p, f) {
      const w = 290 * t.b / t.W, k = f > 0 ? Math.min(x, Math.ceil(x * f)) : 0;
      let s = K.t(24, 26, `${t.grande} · ${t.W} µm de ancho`, 's tm', 'start') + K.r(24, 36, 290, 54, 'fa', 12) + K.l(24, 98, 24, 108, 'lm') + K.l(314, 98, 314, 108, 'lm') + K.l(24, 103, 314, 103, 'lm');
      for (let i = 0; i < k; i++) { const x0 = 24 + i * w; if (x0 < 330) s += K.r(x0 + 1, 54, Math.max(1, Math.min(w, 334 - x0) - 2), 18, x0 + w > 314.5 ? 'ff' : 'fo', 6); }
      s += K.t(24, 130, `${t.chico} de ${t.b} µm`, 's tm', 'start');
      if (f === 0) for (let i = 0; i < x; i++) s += K.r(40 + i * 18 - 6, 144, 12, 8, 'fo', 4);
      s += K.l(48, 184, 318, 184, 'lm') + K.t(170, 208, `fila de ${x}`, 's');
      if (f >= 1) s += K.t(314, 124, `${x} × ${t.b} = ${x * t.b} µm`, `s ${x * t.b === t.W ? 'to' : 'tf'}`, 'end');
      return s;
    },
    falla: (t, x) => `Con ${x} en fila ocuparían ${x * t.b} µm, y el ancho es de ${t.W} µm.`,
    cuenta: t => `$${t.W} \\div ${t.b} = ${t.W / t.b}$`,
  });

  // ══════════════════════════════ icf-cn-organelos-2 · Respiración celular ══════════════════════════════

  // 1 · Entra, sale o no va: cada sustancia se corre a su lado de la mitocondria.
  const esY = i => 46 + i * 38;
  const esMal = (v, p) => p.sus.findIndex((q, i) => R(v[`s${i}`]) !== q[1]);
  XG.tacto('organelos-entra-sale', {
    guia: guia('Corre cada sustancia a «entra», a «sale» o déjala en «no va», según lo que pasa en la respiración.'),
    pie: 'Corre cada sustancia a su lado.', alto: () => 224,
    ini: p => Object.fromEntries(p.sus.map((_, i) => [`s${i}`, 0])),
    asas: p => p.sus.map((_, i) => desl(`s${i}`, -1, 1, 1, 204, 304, esY(i))),
    ok: (v, p) => esMal(v, p) < 0,
    sol: p => Object.fromEntries(p.sus.map((q, i) => [`s${i}`, q[1]])),
    texto: p => `entran ${p.sus.filter(q => q[1] < 0).map(q => q[0]).join(' y ')}; salen ${p.sus.filter(q => q[1] > 0).map(q => q[0]).join(' y ')}`,
    dib(v, K, p, f) {
      v = rv(v);
      let s = mito(K, 62, 112, 2.7) + K.t(62, 160, 'mitocondria', 's tm') + K.t(204, 22, 'entra', 's tm') + K.t(254, 22, 'no va', 's tm') + K.t(304, 22, 'sale', 's tm');
      p.sus.forEach(([nom, va], i) => {
        const y = esY(i), e = v[`s${i}`];
        s += K.t(128, y + 4, nom, 's', 'start') + K.l(204, y, 304, y, 'lm gr') + [204, 254, 304].map(x => K.l(x, y - 5, x, y + 5, 'lm')).join('');
        if (e) s += K.f(f, e < 0 ? K.ar(124, y, 100, 112 + (y - 112) * 0.35, 'la') : K.ar(100, 112 + (y - 112) * 0.35, 124, y, 'lo'));
        s += marca(K, f, 326, y, e === va, 4);
      });
      const ok = esMal(v, p) < 0;
      return s + K.f(f, K.t(62, 196, ok ? 'se carga ATP' : 'así no ocurre', `s ${ok ? 'to' : 'tf'}`));
    },
    aviso: (v, p) => { const i = esMal(v, p); return i < 0 ? 'Revisa cada sustancia.' : p.sus[i][0] === 'luz' ? 'La respiración celular ocurre igual de día, de noche y dentro del cuerpo: piensa si ese ingrediente hace falta.' : `Revisa ${p.sus[i][0]}: piensa si la célula lo gasta, si queda como residuo o si no participa.`; },
    bien: () => 'La célula gasta glucosa y oxígeno; quedan dióxido de carbono y agua, y la energía se guarda en ATP.',
  });

  // 2 · El viaje de los gases: en cada frontera se apunta hacia dónde pasa el oxígeno y hacia dónde el CO₂; al lanzar, viajan.
  const GV = { b: [114, 226], y: { o: 82, c: 140 }, z: [60, 170, 280] };
  const gvFin = v => ({ o: v.o1 ? (v.o2 ? 2 : 1) : 0, c: v.c2 ? 2 : (v.c1 ? 1 : 0) });
  XG.ensayo('organelos-gases-viaje', {
    guia: guia('En cada frontera, corre la flecha hacia donde pasa ese gas. Después toca ▶ y míralos viajar.'),
    pie: 'Apunta las cuatro flechas y lanza.', alto: () => 234, ms: 2600,
    lanza: () => [170, 206],
    ini: () => ({ o1: 0, o2: 0, c1: 1, c2: 1 }),
    asas: () => ['o1', 'o2', 'c1', 'c2'].map(k => { const bx = GV.b[k[1] - 1], y = GV.y[k[0]]; return { k, min: 0, max: 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [bx + (v[k] > 0.5 ? 15 : -15), y], de: x => (x > bx ? 1 : 0) }; }),
    logra: v => v.o1 === 1 && v.o2 === 1 && v.c1 === 0 && v.c2 === 0,
    resultado: v => { const e = gvFin(rv(v)); return `${['El oxígeno no pasó del pulmón', 'El oxígeno se quedó en la sangre', 'El oxígeno llegó a la mitocondria'][e.o]} y ${['el CO₂ salió por el pulmón', 'el CO₂ se quedó en la sangre', 'el CO₂ no salió de la célula'][e.c]}.`; },
    sol: () => ({ o1: 1, o2: 1, c1: 0, c2: 0 }),
    texto: () => 'el oxígeno va del aire a la sangre y de la sangre a la célula; el CO₂ hace el camino contrario',
    aviso: () => 'Piensa dónde se gasta el oxígeno y dónde se produce el CO₂: cada gas viaja desde donde hay más hacia donde lo necesitan o lo botan.',
    bien: () => 'El oxígeno entra: aire, sangre, célula y mitocondria. El CO₂ sale: célula, sangre y aire que exhalas.',
    dib(v, K, p, t) {
      v = rv(v);
      const e = gvFin(v), u = tope(t * 2, 0, 2);
      let s = K.r(14, 30, 92, 150, 'fc', 12) + K.r(122, 30, 96, 150, 'ff', 12) + K.r(234, 30, 92, 150, 'fa', 12)
        + K.t(60, 22, 'aire del pulmón', 's tm') + K.t(170, 22, 'sangre', 's tm') + K.t(280, 22, 'célula muscular', 's tm') + mito(K, 286, 112, 1.1);
      ['o1', 'o2', 'c1', 'c2'].forEach(k => { const bx = GV.b[k[1] - 1], y = GV.y[k[0]], d = v[k] ? 1 : -1; s += K.ar(bx - 24 * d, y, bx + 24 * d, y, k[0] === 'o' ? 'la gr' : 'lf gr'); });
      const xo = 60 + Math.min(u, e.o) * 110, xc = 280 - Math.min(u, 2 - e.c) * 110;
      s += K.c(xo - 5, GV.y.o - 20, 5, 'fA') + K.c(xo + 5, GV.y.o - 20, 5, 'fA') + K.t(xo, GV.y.o - 30, 'O₂', 's ta')
        + K.c(xc - 8, GV.y.c + 22, 4, 'fF') + K.c(xc, GV.y.c + 22, 5, 'fk') + K.c(xc + 8, GV.y.c + 22, 4, 'fF') + K.t(xc, GV.y.c + 40, 'CO₂', 's tf');
      return s;
    },
  });

  // 3 · ¿Cuántas mitocondrias? Cada célula recibe ninguna, pocas o muchísimas según el trabajo que hace.
  const CM = { x: i => 50 + i * 80, niv: ['ninguna', 'pocas', 'muchísimas'], pos: [[], [[-9, -6], [10, 8]], [[-13, -12], [11, -13], [-15, 6], [13, 4], [-1, 17], [0, -1]]] };
  XG.tacto('organelos-cuantas-mitos', {
    guia: guia('Sube o baja el punto de cada célula para darle ninguna, pocas o muchísimas mitocondrias.'),
    pie: 'Dale mitocondrias a cada célula.', alto: () => 216,
    ini: p => Object.fromEntries(p.cel.map((_, i) => [`m${i}`, p.ini ? p.ini[i] : 1])),
    asas: p => p.cel.map((_, i) => vert(`m${i}`, 0, 2, 1, CM.x(i), 196, 156)),
    ok: (v, p) => p.cel.every((q, i) => v[`m${i}`] === q[1]),
    sol: p => Object.fromEntries(p.cel.map((q, i) => [`m${i}`, q[1]])),
    texto: p => p.cel.map(q => `${q[0]}: ${CM.niv[q[1]]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = '';
      p.cel.forEach(([nom, va], i) => {
        const x = CM.x(i), e = tope(v[`m${i}`], 0, 2);
        s += K.t(x, 22, nom, 's') + K.c(x, 72, 32, 'fa') + CM.pos[e].map(([a, b]) => mito(K, x + a, 72 + b, 0.5)).join('')
          + K.l(x, 156, x, 196, 'lr') + K.t(x, 126, CM.niv[e], `s ${f >= 1 ? (e === va ? 'to' : 'tf') : 'tm'}`);
        if (f > 0) s += K.f(f, aro(x, 72, 36, 36, e === va ? 'lo' : 'lf') + K.t(x, 142, e === va ? 'justo' : e < va ? 'le falta energía' : 'le sobran', `s ${e === va ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => `Acertaste ${p.cel.filter((q, i) => v[`m${i}`] === q[1]).length} de ${p.cel.length}. Compara cuánto trabaja cada célula y recuerda cuál pierde sus organelos al madurar.`,
    bien: () => 'Más trabajo, más mitocondrias; el glóbulo rojo maduro no tiene ninguna.',
  });

  // 4 · La pista: se lleva la bandera al minuto en que cambia de ritmo, para que el tanque de oxígeno quede justo en cero.
  const PO = { x: m => 30 + m * 26 };
  const poGasto = (p, c, m) => p.a[1] * Math.min(m, c) + p.b[1] * Math.max(0, m - c);
  XG.ensayo('organelos-pista-oxigeno', {
    guia: guia('Lleva la bandera al minuto en que cambia de ritmo y toca ▶: el tanque se gasta mientras avanza.'),
    pie: 'Pon la bandera del cambio de ritmo y lanza.', alto: () => 230, ms: 3000,
    lanza: () => [312, 206],
    ini: () => ({ c: 0 }),
    asas: p => [desl('c', 0, p.min, 1, PO.x(0), PO.x(p.min), 150)],
    logra: (v, p) => poGasto(p, v.c, p.min) === p.total,
    resultado: (v, p) => { const u = poGasto(p, R(v.c), p.min); return `Gastó ${u} porciones en los ${p.min} minutos: ${u > p.total ? `le faltaron ${u - p.total}` : u < p.total ? `le sobraron ${p.total - u}` : 'el tanque quedó justo en cero'}.`; },
    sol: p => ({ c: (p.b[1] * p.min - p.total) / (p.b[1] - p.a[1]) }),
    texto: p => `cambia de ritmo en el minuto ${(p.b[1] * p.min - p.total) / (p.b[1] - p.a[1])}`,
    aviso: p => 'Cada minuto que pasa de un ritmo al otro cambia el gasto en la misma cantidad: mira cuánto sobró o faltó y repártelo.',
    bien: (v, p) => `Todo el tiempo en «${p.b[0]}» gastaría ${p.b[1] * p.min}. Cada minuto en «${p.a[0]}» ahorra ${p.b[1] - p.a[1]}: para bajar a ${p.total} hacen falta ${(p.b[1] * p.min - p.total) / (p.b[1] - p.a[1])} minutos.`,
    lee: (v, p) => `$${p.a[1]} \\cdot ${R(v.c)} + ${p.b[1]} \\cdot ${p.min - R(v.c)} = ${poGasto(p, R(v.c), p.min)}$`,
    dib(v, K, p, t, mem) {
      const c = R(v.c), m = p.min * t, u = poGasto(p, c, m), queda = p.total - u, X = PO.x(m);
      let s = K.t(14, 24, `${p.a[0]}: ${p.a[1]} por minuto`, 's', 'start') + K.t(14, 42, `${p.b[0]}: ${p.b[1]} por minuto`, 's', 'start')
        + K.r(246, 14, 80, 46, 'fc', 8) + K.r(250, 18, 72 * tope(queda / p.total, 0, 1), 38, queda < 0 ? 'ff' : 'fa', 5) + K.t(286, 42, t > 0 ? (queda >= 0 ? `quedan ${R(queda)}` : `faltan ${R(-queda)}`) : `tanque: ${p.total}`, 's')
        + K.r(PO.x(0), 142, PO.x(c) - PO.x(0), 16, 'fa', 3) + K.r(PO.x(c), 142, PO.x(p.min) - PO.x(c), 16, 'fo', 3);
      if (c > 0) s += K.t((PO.x(0) + PO.x(c)) / 2, 134, p.a[0], 's ta');
      if (c < p.min) s += K.t((PO.x(c) + PO.x(p.min)) / 2, 134, p.b[0], 's to');
      for (let k = 0; k <= p.min; k++) s += K.l(PO.x(k), 158, PO.x(k), 164, 'lm') + (k % 2 ? '' : K.t(PO.x(k), 178, k, 's tm'));
      s += K.t(PO.x(p.min) + 10, 178, 'min', 's tm', 'start') + K.l(PO.x(c), 104, PO.x(c), 142, 'lm') + K.p([[PO.x(c), 104], [PO.x(c) + 14, 109], [PO.x(c), 114]], 'fF');
      mem.rastros.forEach((r, j) => { const cc = R(r.v.c); s += K.l(PO.x(cc), 164, PO.x(cc), 186 + j * 12, 'lm rastro') + K.t(PO.x(cc) + 4, 198 + j * 12, `${poGasto(p, cc, p.min)}`, 's tm', 'start'); });
      return s + bio(X, 96, 0.9, 'persona') + K.c(X, 124, 3, 'fk');
    },
  });

  // 5 · La regla del seis al revés: se ve el CO₂ que salió y se arma lo que entró y el agua que lo acompaña.
  const RS = { y: (u, m) => 182 - u / m * 128 };
  XG.tacto('organelos-regla-seis', {
    guia: guia('Sube la punta de cada barra hasta la cantidad de moléculas que entra o sale.'),
    pie: 'Sube las barras de glucosa, oxígeno y agua.', alto: () => 218,
    ini: () => ({ g: 0, o: 0, a: 0 }),
    asas: p => [vert('g', 0, p.gmax, 1, 50, RS.y(0, p.gmax), RS.y(p.gmax, p.gmax)), vert('o', 0, p.max, 2, 124, RS.y(0, p.max), RS.y(p.max, p.max)), vert('a', 0, p.max, 2, 292, RS.y(0, p.max), RS.y(p.max, p.max))],
    ok: (v, p) => v.g * 6 === p.co2 && v.o === p.co2 && v.a === p.co2,
    sol: p => ({ g: p.co2 / 6, o: p.co2, a: p.co2 }),
    texto: p => `${p.co2 / 6} glucosas y ${p.co2} de oxígeno; salen ${p.co2} de CO₂ y ${p.co2} de agua`,
    dib(v, K, p, f) {
      const g = R(v.g), o = R(v.o), a = R(v.a), usa = Math.min(g, Math.floor(o / 6)), sale = usa * 6;
      const barra = (x, u, m, cls, nom) => K.r(x - 15, RS.y(u, m), 30, 182 - RS.y(u, m), cls, 3) + K.t(x, 204, nom, 's tm') + K.t(x, RS.y(u, m) - 20, u, 's');
      let s = K.t(87, 20, 'entran', 's tm') + K.t(256, 20, 'salen', 's tm') + K.l(22, 182, 318, 182, 'lm')
        + barra(50, g, p.gmax, 'fg', 'glucosa') + barra(124, o, p.max, 'fa', 'oxígeno') + barra(220, p.co2, p.max, 'fz', 'CO₂') + barra(292, a, p.max, 'fc', 'agua')
        + mito(K, 172, 150, 0.9) + K.ar(150, 166, 194, 166, 'lm');
      const ok = sale === p.co2 && o === p.co2 && g * 6 === p.co2;
      const r = K.t(172, 74, `saldría CO₂: ${sale}`, `s ${sale === p.co2 ? 'to' : 'tf'}`) + K.t(172, 92, g > usa ? 'sobra glucosa' : o > usa * 6 ? 'sobra oxígeno' : 'nada sobra', `s ${ok ? 'to' : 'tf'}`)
        + K.t(172, 110, `agua: ${sale}`, `s ${a === sale && ok ? 'to' : 'tf'}`);
      return s + K.f(f, r);
    },
    aviso: (v, p) => { const usa = Math.min(v.g, Math.floor(v.o / 6)); return `Con lo que pusiste se gastarían ${usa} glucosas completas y saldrían ${usa * 6} de CO₂, no ${p.co2}. La receta es fija por cada glucosa.`; },
    bien: (v, p) => `${p.co2} ÷ 6 = ${p.co2 / 6} glucosas; con ellas van ${p.co2} de oxígeno y salen ${p.co2} de agua.`,
    lee: (v, p) => `$${p.co2} \\div 6 = ${p.co2 / 6}$`,
  });

  // 6 · Dos frascos: se escoge quién va adentro y si queda con aire o tapado; al lanzar sale lo que de verdad se produce.
  const FF = { cx: [95, 245], quien: ['levadura', 'músculo'], prod: (q, x) => (x ? (q ? 'lac' : 'alc') : 'res'), dice: { res: 'CO₂ y agua', alc: 'alcohol y CO₂', lac: 'ácido láctico' } };
  XG.ensayo('organelos-frascos-fermenta', {
    guia: guia('Baja la tapa para quitar el oxígeno y corre el punto para escoger qué va adentro. Luego toca ▶.'),
    pie: 'Arma los dos frascos y lanza.', alto: () => 252, ms: 2400,
    lanza: () => [170, 204],
    ini: () => ({ q0: 0, x0: 0, q1: 0, x1: 0 }),
    asas: () => FF.cx.flatMap((c, i) => [sitio(`x${i}`, [[c, 30], [c, 52]], { cara: XG.asa.v, inv: true }), sitio(`q${i}`, [[c - 28, 204], [c + 28, 204]], { cara: XG.asa.h, teclaH: true })]),
    logra: (v, p) => [0, 1].every(i => FF.prod(R(v[`q${i}`]), R(v[`x${i}`])) === p.metas[i]),
    resultado: v => `En el primero salió ${FF.dice[FF.prod(R(v.q0), R(v.x0))]} y en el segundo, ${FF.dice[FF.prod(R(v.q1), R(v.x1))]}.`,
    sol: p => Object.fromEntries(p.metas.flatMap((m, i) => [[`q${i}`, m === 'lac' ? 1 : 0], [`x${i}`, m === 'res' ? 0 : 1]])),
    texto: p => p.metas.map(m => ({ res: 'con oxígeno', alc: 'levadura sin oxígeno', lac: 'músculo sin oxígeno' }[m])).join('; '),
    aviso: () => 'Con oxígeno la glucosa se gasta completa. Sin oxígeno hay fermentación, y lo que queda depende de quién fermenta.',
    bien: () => 'Sin oxígeno, la levadura deja alcohol y CO₂ y el músculo deja ácido láctico; con oxígeno quedan CO₂ y agua.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      FF.cx.forEach((c, i) => {
        const q = v[`q${i}`], x = v[`x${i}`], pr = FF.prod(q, x), yt = x ? 52 : 30;
        s += K.t(c, 16, x ? 'sin oxígeno' : 'con oxígeno', 's tm') + K.r(c - 46, 56, 92, 106, 'fc', 10) + K.r(c - 42, 92, 84, 66, 'fa', 7) + K.r(c - 50, yt - 5, 100, 9, 'fz', 4);
        s += q ? [0, 1, 2, 3].map(j => K.r(c - 30, 128 + j * 6, 60, 4, 'ff', 2)).join('') : [[-20, 138], [-6, 146], [8, 136], [20, 146], [0, 132], [-14, 150]].map(([a, b]) => K.c(c + a, b, 5, 'fg')).join('');
        if (t > 0 && pr !== 'lac') s += burbujas(K, c, 126, 60, 7, t, 60);
        if (t > 0) s += K.f(t, K.t(c, 112, FF.dice[pr], `s ${pr === p.metas[i] ? 'to' : 'tf'}`));
        s += K.t(c, 178, `meta: ${FF.dice[p.metas[i]]}`, 's tg') + K.l(c - 28, 204, c + 28, 204, 'lm gr') + K.t(c - 28, 230, FF.quien[0], `s${q ? ' tm' : ''}`) + K.t(c + 28, 230, FF.quien[1], `s${q ? '' : ' tm'}`);
      });
      return s;
    },
  });

  // 7 · La bomba de oxígeno: se estira la cantidad y, al soltar, la reacción corre y se ve qué sobra.
  const BO = t => (t.g != null ? { max: 48, paso: 2, u: 5.5 } : { max: 8, paso: 1, u: 33 });
  XG.suelta('organelos-bomba-oxigeno', {
    guia: guia('Estira la barra hasta la cantidad justa y suéltala: la reacción corre y se ve si algo sobra.'),
    alto: 206, ms: 1800, pie: 'Estira la cantidad y suéltala.',
    asa: t => { const b = BO(t); return { min: 0, max: b.max, paso: b.paso, ini: 0, cara: XG.asa.h, en: x => [40 + x * b.u, 176], de: px => (px - 40) / b.u }; },
    meta: t => (t.g != null ? t.g * 6 : t.o / 6),
    dib(t, x, K, p, f) {
      const g = t.g != null ? t.g : x, o = t.g != null ? x : t.o, usa = Math.min(g, Math.floor(o / 6)), hechas = usa * f;
      let s = K.t(20, 24, `glucosa: ${g}`, 's', 'start') + K.t(20, 82, `oxígeno: ${o}`, 's', 'start') + mito(K, 296, 60, 1.4);
      for (let i = 0; i < g; i++) s += `<g opacity="${n(i < Math.floor(hechas) ? 0.15 : 1)}">${hex(K, 30 + i * 28, 46, 9, 'fg')}</g>`;
      for (let i = 0; i < o; i++) s += `<g opacity="${n(i < Math.floor(hechas) * 6 ? 0.15 : 1)}">${K.c(24 + i * 5.6, 96, 2.2, 'fA')}</g>`;
      s += K.l(40, 176, 40 + BO(t).max * BO(t).u, 176, 'lm') + K.t(20, 136, `salen CO₂ y agua: ${R(hechas) * 6} de cada uno`, 's tm', 'start');
      if (f >= 1) { const ok = g * 6 === o; s += K.t(320, 136, ok ? 'nada sobra' : o > usa * 6 ? `sobran ${o - usa * 6} de oxígeno` : `sobran ${g - usa} glucosas`, `s ${ok ? 'to' : 'tf'}`, 'end'); }
      return s;
    },
    falla: (t, x) => { const g = t.g != null ? t.g : x, o = t.g != null ? x : t.o, usa = Math.min(g, Math.floor(o / 6)); return o > usa * 6 && g === usa ? `Sobraron ${o - usa * 6} moléculas de oxígeno: cada glucosa usa siempre la misma cantidad.` : `Solo se gastaron ${usa} glucosas completas: para las demás no alcanzó el oxígeno.`; },
    cuenta: t => (t.g != null ? `$${t.g} \\cdot 6 = ${t.g * 6}$` : `$${t.o} \\div 6 = ${t.o / 6}$`),
  });

  // ══════════════════════════════ icf-cn-organelos-3 · Fotosíntesis ══════════════════════════════

  // Una mata sencilla con raíz: el suelo va en y = 140 y el tallo en x.
  const mata = (K, x, hoja = 'fo') => K.r(x - 46, 140, 92, 56, 'fz', 6) + K.l(x - 52, 140, x + 52, 140, 'lm')
    + via(`M${x} 140 C${x - 4} 110 ${x + 4} 90 ${x} 62`, 'xl lo gr') + via(`M${x} 142 C${x - 8} 160 ${x - 22} 166 ${x - 28} 184 M${x} 142 C${x + 2} 164 ${x + 14} 170 ${x + 20} 186 M${x} 142 V182`, 'xl lg')
    + via(`M${x} 100 C${x - 30} 96 ${x - 40} 74 ${x - 34} 62 C${x - 14} 66 ${x - 2} 82 ${x} 100 Z`, `xf ${hoja}`) + via(`M${x} 84 C${x + 30} 80 ${x + 40} 58 ${x + 34} 46 C${x + 14} 50 ${x + 2} 66 ${x} 84 Z`, `xf ${hoja}`);

  // 1 · Cada cosa por su puerta: se sube a la hoja, se baja a la raíz o se deja afuera.
  const PU = { x: [66, 108, 232, 274, 316] };
  const puMal = (v, p) => p.cos.findIndex((q, i) => R(v[`c${i}`]) !== q[1]);
  XG.tacto('organelos-puertas', {
    guia: guia('Sube cada cosa a la hoja si entra por ahí, bájala a la raíz o déjala en medio si no entra.'),
    pie: 'Sube o baja cada cosa a su puerta.', alto: () => 212,
    ini: p => Object.fromEntries(p.cos.map((_, i) => [`c${i}`, 0])),
    asas: p => p.cos.map((_, i) => vert(`c${i}`, -1, 1, 1, PU.x[i], 172, 64)),
    ok: (v, p) => puMal(v, p) < 0,
    sol: p => Object.fromEntries(p.cos.map((q, i) => [`c${i}`, q[1]])),
    texto: p => `por la hoja: ${p.cos.filter(q => q[1] > 0).map(q => q[0]).join(' y ')}; por la raíz: ${p.cos.filter(q => q[1] < 0).map(q => q[0]).join(' y ')}`,
    dib(v, K, p, f) {
      v = rv(v);
      let s = mata(K, 170) + K.t(4, 68, 'hoja', 's tm', 'start') + K.t(4, 122, 'no entra', 's tm', 'start') + K.t(4, 176, 'raíz', 's tm', 'start');
      p.cos.forEach(([nom, va], i) => {
        const x = PU.x[i], e = v[`c${i}`], y = 118 - e * 54;
        s += K.t(x, 30, nom, 's') + K.l(x, 64, x, 172, 'lr') + [64, 118, 172].map(q => K.l(x - 4, q, x + 4, q, 'lm')).join('');
        if (e) s += K.f(f, K.ar(x + (x < 170 ? 16 : -16), y, x < 170 ? 150 : 190, e > 0 ? 76 : 166, e === va ? 'lo' : 'lf'));
        s += marca(K, f, x, 46, e === va, 4);
      });
      return s;
    },
    aviso: (v, p) => { const i = puMal(v, p); return i < 0 ? 'Revisa cada cosa.' : `Revisa ${p.cos[i][0]}: piensa si está en el aire, si está en el suelo o si la planta lo fabrica ella misma.`; },
    bien: () => 'Por la hoja entran el CO₂ y la luz; por la raíz, el agua y las sales. La glucosa no entra: la planta la fabrica.',
  });

  // 2 · ¿Dónde se fabrica azúcar? Se predice en cada parte de la mata; al lanzar sale el sol y aparece la glucosa donde es.
  const DA = { y: i => 40 + i * 38 };
  XG.ensayo('organelos-donde-azucar', {
    guia: guia('Corre a la derecha el punto de cada parte que fabrica azúcar. Luego toca ▶: sale el sol.'),
    pie: 'Marca las partes que fabrican azúcar y lanza.', alto: () => 224, ms: 2400,
    lanza: () => [36, 196],
    ini: p => Object.fromEntries(p.partes.map((_, i) => [`f${i}`, 0])),
    asas: p => p.partes.map((_, i) => desl(`f${i}`, 0, 1, 1, 262, 306, DA.y(i))),
    logra: (v, p) => p.partes.every((q, i) => v[`f${i}`] === q.si),
    resultado: (v, p) => `Acertaste ${p.partes.filter((q, i) => R(v[`f${i}`]) === q.si).length} de las ${p.partes.length} partes: solo hay azúcar nueva donde hay cloroplastos y les llega luz.`,
    sol: p => Object.fromEntries(p.partes.map((q, i) => [`f${i}`, q.si])),
    texto: p => p.partes.filter(q => q.si).map(q => q.n).join(' y '),
    aviso: () => 'Hacen falta dos cosas a la vez: células verdes, con cloroplastos, y luz que les llegue. Revisa cada parte con las dos preguntas.',
    bien: () => 'Fabrican azúcar las partes verdes que reciben luz. La raíz y la papa no son verdes, y a la hoja tapada no le llega luz.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = sol(K, 40, 34, t > 0 ? 12 : 9) + K.r(84, 148, 110, 54, 'fz', 6) + K.l(78, 148, 200, 148, 'lm')
        + via('M134 148 C130 118 138 96 134 58', 'xl lo gr') + via('M134 150 C126 168 112 172 106 190 M134 150 V186', 'xl lg') + el(170, 180, 18, 12, 'fg')
        + via('M134 104 C104 100 94 78 100 66 C120 70 132 86 134 104 Z', 'xf fo') + via('M134 88 C164 84 174 62 168 50 C148 54 136 70 134 88 Z', 'xf fo') + K.r(140, 42, 40, 50, 'fz', 4);
      if (t > 0) s += K.f(t, [[92, 60], [84, 76], [112, 54]].map(([a, b]) => K.l(52, 40, a, b, 'lg d')).join(''));
      p.partes.forEach((q, i) => {
        const y = DA.y(i), e = v[`f${i}`];
        s += K.l(q.at[0], q.at[1], 226, y, 'lm') + K.c(q.at[0], q.at[1], 2.6, 'fk') + K.t(284, y - 14, q.n, 's') + K.l(262, y, 306, y, 'lm gr') + K.t(254, y + 4, 'no', 's tm', 'end') + K.t(314, y + 4, 'sí', 's tm', 'start');
        if (t > 0 && q.si) s += K.f(t, hex(K, q.at[0] - 8, q.at[1] - 6, 5, 'fG'));
        if (t >= 1) s += K.c(284, y + 14, 4, e === q.si ? 'fo' : 'ff');
      });
      return s;
    },
  });

  // 3 · La comparación justa: se arma el vaso B para que la diferencia con el A se deba solo a la luz.
  const CJ = { base: [24, 12, 6], luz: ['cerca', 'media', 'lejos'], tasa: v => [24, 12, 6][tope(R(v.l), 0, 2)] * (R(v.c) ? 0.25 : 1) * (R(v.r) + 1), dif: v => (R(v.l) ? 1 : 0) + R(v.c) + R(v.r) };
  const cjVaso = (K, c, ramas, co2, t, tasa, nom) => K.t(c, 30, nom, 's') + K.r(c - 28, 60, 56, 92, 'fa', 6)
    + Array.from({ length: ramas }, (_, j) => { const x = c - 8 + j * 16; return via(`M${x} 150 C${x - 5} 128 ${x + 5} 110 ${x} 86 M${x} 132 l-9 -7 M${x} 120 l9 -7 M${x} 106 l-9 -7 M${x} 96 l8 -6`, 'xl lo gr'); }).join('')
    + (co2 ? '' : K.t(c, 166, 'con CO₂', 's tm')) + (co2 ? K.t(c, 166, 'sin CO₂', 's tm') : '')
    + (t > 0 ? burbujas(K, c, 96, 34, tasa / 3, t, 40) + K.t(c, 50, `${R(tasa * t)}`, 'b') : '');
  XG.ensayo('organelos-comparacion-justa', {
    guia: guia('Mueve la lámpara del vaso B y decide su agua y sus ramas. Luego toca ▶ y cuenta las burbujas.'),
    pie: 'Arma el vaso B y lanza.', alto: () => 228, ms: 2600, vive: true,
    lanza: () => [60, 198],
    ini: () => ({ l: 0, c: 0, r: 0 }),
    asas: () => [sitio('l', [[236, 100], [270, 100], [304, 100]], { cara: XG.asa.h, teclaH: true }), sitio('c', [[150, 198], [192, 198]], { cara: XG.asa.h, teclaH: true }), sitio('r', [[250, 198], [296, 198]], { cara: XG.asa.h, teclaH: true })],
    logra: v => v.l > 0 && v.c === 0 && v.r === 0,
    resultado: v => { const d = CJ.dif(v); return `A dio 24 burbujas por minuto y B dio ${R(CJ.tasa(v))}. Entre los dos vasos ${d === 0 ? 'no cambió nada' : d === 1 ? 'cambió una sola cosa' : `cambiaron ${d} cosas`}.`; },
    sol: () => ({ l: 2, c: 0, r: 0 }),
    texto: () => 'el vaso B igual al A, pero con la lámpara más lejos',
    aviso: v => (CJ.dif(v) === 0 ? 'Los dos vasos quedaron idénticos: así no se puede ver el efecto de nada.' : 'Si cambian dos cosas a la vez, no se sabe cuál de las dos produjo la diferencia. Deja igual todo lo que no quieres probar.'),
    bien: () => 'Solo cambió la luz: por eso la diferencia de burbujas se le puede atribuir a ella. Más lejos, menos fotosíntesis.',
    dib(v, K, p, t, mem) {
      v = rv(v);
      const lx = [236, 270, 304][tope(v.l, 0, 2)], on = 0.75 + 0.25 * Math.sin((mem.reloj || 0) * 2);
      let s = cjVaso(K, 60, 1, 0, t, 24, 'vaso A') + cjVaso(K, 190, v.r + 1, v.c, t, CJ.tasa(v), 'vaso B')
        + `<g opacity="${n(on)}">${K.c(106, 100, 9, 'fG')}${K.c(lx, 100, 9, 'fG')}</g>` + K.l(96, 100, 90, 100, 'lg') + K.l(236, 118, 304, 118, 'lm') + [236, 270, 304].map(x => K.l(x, 114, x, 122, 'lm')).join('')
        + K.t(270, 136, `lámpara ${CJ.luz[tope(v.l, 0, 2)]}`, 's tm') + K.t(106, 136, 'cerca', 's tm')
        + K.l(150, 198, 192, 198, 'lm gr') + K.t(150, 220, 'con CO₂', `s${v.c ? ' tm' : ''}`) + K.t(194, 220, 'sin', `s${v.c ? '' : ' tm'}`)
        + K.l(250, 198, 296, 198, 'lm gr') + K.t(250, 220, '1 rama', `s${v.r ? ' tm' : ''}`) + K.t(298, 220, '2 ramas', `s${v.r ? '' : ' tm'}`);
      mem.rastros.forEach((r, j) => { s += K.t(334, 30 + j * 13, `B: ${R(CJ.tasa(r.v))}`, 's tm', 'end'); });
      return s;
    },
  });

  // 4 · El oxígeno del invernadero: dos banderas en la línea del día, la hora de más oxígeno y la de menos.
  const OD = { x: h => 26 + h * 12, o2: h => (h <= 6 ? 50 - 2 * h : h <= 18 ? 38 + 2 * (h - 6) : 62 - 2 * (h - 18)), y: o => 128 - (o - 36) * 2.1 };
  XG.tacto('organelos-oxigeno-dia', {
    guia: guia('Corre la bandera de arriba a la hora con más oxígeno y la de abajo a la hora con menos.'),
    pie: 'Corre las dos banderas por las horas del día.', alto: () => 232,
    ini: () => ({ mx: 0, mn: 24 }),
    asas: () => [desl('mx', 0, 24, 2, OD.x(0), OD.x(24), 160), desl('mn', 0, 24, 2, OD.x(0), OD.x(24), 198)],
    ok: (v, p) => v.mx === p.oscurece && v.mn === p.amanece,
    sol: p => ({ mx: p.oscurece, mn: p.amanece }),
    texto: p => `más oxígeno a las ${p.oscurece} horas, cuando oscurece; menos a las ${p.amanece}, cuando amanece`,
    dib(v, K, p, f) {
      const mx = R(v.mx), mn = R(v.mn);
      let s = K.r(OD.x(0), 16, OD.x(24) - OD.x(0), 22, 'fz', 4) + K.r(OD.x(p.amanece), 16, OD.x(p.oscurece) - OD.x(p.amanece), 22, 'fg', 4) + K.c(OD.x(12), 27, 6, 'fG') + K.c(OD.x(2), 27, 5, 'fc') + K.c(OD.x(22), 27, 5, 'fc')
        + K.r(60, 50, 220, 84, 'fc', 8) + [96, 146, 196, 246].map(x => bio(x, 112, 0.8, 'mata')).join('') + K.l(60, 134, 280, 134, 'lm');
      const curva = K.pl(Array.from({ length: 25 }, (_, h) => [OD.x(h), OD.y(OD.o2(h))]), 'la gr') + K.c(OD.x(mx), OD.y(OD.o2(mx)), 6, mx === p.oscurece ? 'fo' : 'ff') + K.c(OD.x(mn), OD.y(OD.o2(mn)), 6, mn === p.amanece ? 'fo' : 'ff')
        + K.t(334, 60, 'oxígeno del aire', 's ta', 'end');
      s += K.f(f, K.r(OD.x(0), 44, OD.x(24) - OD.x(0), 96, 'fc', 6) + curva);
      s += K.t(170, 151, 'más oxígeno', 's tm') + K.l(OD.x(0), 160, OD.x(24), 160, 'lm') + K.t(170, 189, 'menos oxígeno', 's tm') + K.l(OD.x(0), 198, OD.x(24), 198, 'lm');
      for (let h = 0; h <= 24; h += 6) s += K.l(OD.x(h), 204, OD.x(h), 210, 'lm') + K.t(OD.x(h), 226, `${h} h`, 's tm');
      return s;
    },
    aviso: v => (v.mx === 12 ? 'Al mediodía la fotosíntesis va más rápido, pero después la planta sigue soltando oxígeno mientras haya luz: el aire todavía no llega a su tope.' : 'Mientras hay luz el oxígeno del aire sigue subiendo, y mientras está oscuro sigue bajando: busca dónde termina cada tramo.'),
    bien: (v, p) => `Sube todo el día y llega a su tope al oscurecer, a las ${p.oscurece}; baja toda la noche hasta el amanecer, a las ${p.amanece}.`,
  });

  // 5 · El frasco sellado: plantas y peces hasta que el oxígeno ni suba ni baje.
  const FE = { neto: (v, p) => p.da * R(v.pl) - p.gasta * R(v.pe) };
  XG.ensayo('organelos-frasco-equilibrio', {
    guia: guia('Corre los dos puntos para poner plantas y peces en el frasco. Luego toca ▶ y mira el oxígeno.'),
    pie: 'Pon plantas y peces y lanza.', alto: () => 230, ms: 2600, vive: true,
    lanza: () => [312, 30],
    ini: () => ({ pl: 0, pe: 0 }),
    asas: p => [desl('pl', 0, p.max, 1, 30, 150, 196), desl('pe', 0, p.max, 1, 190, 310, 196)],
    logra: (v, p) => v.pl >= 1 && v.pe >= 1 && FE.neto(v, p) === 0,
    resultado: (v, p) => (R(v.pl) < 1 || R(v.pe) < 1 ? 'El frasco necesita plantas y peces a la vez para que haya un ciclo.' : `En una hora las plantas dieron ${p.da * R(v.pl)} de oxígeno y los peces gastaron ${p.gasta * R(v.pe)}: ${FE.neto(v, p) > 0 ? 'sobra y se acumula' : FE.neto(v, p) < 0 ? 'no alcanza y baja' : 'queda parejo'}.`),
    sol: p => ({ pl: p.gasta, pe: p.da }),
    texto: p => `${p.gasta} plantas y ${p.da} peces`,
    aviso: () => 'Lo que las plantas entregan en una hora tiene que ser igual a lo que los peces gastan en esa hora: iguala los dos totales.',
    bien: (v, p) => `${p.gasta} plantas dan ${p.gasta} × ${p.da} = ${p.da * p.gasta} y ${p.da} peces gastan ${p.da} × ${p.gasta} = ${p.da * p.gasta}: lo que unas fabrican, los otros lo gastan.`,
    dib(v, K, p, t, mem) {
      v = rv(v);
      const neto = FE.neto(v, p), niv = tope(0.5 + neto * t * 0.07, 0.04, 1), ola = Math.sin((mem.reloj || 0) * 2) * 2;
      let s = K.r(60, 36, 220, 136, 'fa', 26) + K.r(96, 28, 148, 10, 'fz', 4) + K.r(18, 44, 14, 120, 'fc', 4) + K.r(20, 46 + 116 * (1 - niv), 10, 116 * niv, niv < 0.3 ? 'ff' : 'fo', 3) + K.l(14, 104, 36, 104, 'lm') + K.t(25, 30, 'O₂', 's ta');
      for (let i = 0; i < v.pl; i++) s += bio(84 + i * 26, 150, 0.7, 'alga');
      for (let i = 0; i < v.pe; i++) s += bio(250 - (i % 2) * 44 - (i > 1 ? 20 : 0) + ola, (t > 0 && neto < 0 ? 62 : 80 + (i > 1 ? 32 : 0)) + (i % 2) * 14, 0.6, 'pez');
      if (t > 0 && v.pl) s += burbujas(K, 84 + (v.pl - 1) * 13, 130, 80, 2 * v.pl, t, 26 * v.pl);
      s += K.l(30, 196, 150, 196, 'lm') + K.t(90, 220, `plantas: ${v.pl}`, 's') + K.l(190, 196, 310, 196, 'lm') + K.t(250, 220, `peces: ${v.pe}`, 's');
      if (t >= 1) s += K.t(170, 186, neto > 0 ? 'el oxígeno sube' : neto < 0 ? 'el oxígeno baja' : 'el oxígeno no cambia', `s ${neto === 0 && v.pl && v.pe ? 'to' : 'tf'}`);
      return s;
    },
  });

  // 6 · La reserva de almidón: cuatro puntos de una gráfica, dos días de sol y dos a oscuras.
  const RA = { x: d => 52 + d * 62, y: u => 182 - u * 11 };
  const raVa = p => p.dias.reduce((l, d) => [...l, l[l.length - 1] + (d ? p.fab : 0) - p.resp], [p.r0]).slice(1);
  XG.tacto('organelos-reserva-almidon', {
    guia: guia('Sube o baja cada punto hasta la reserva de almidón que queda al final de ese día.'),
    pie: 'Arrastra los puntos de la gráfica.', alto: () => 206,
    ini: p => Object.fromEntries(p.dias.map((_, i) => [`d${i}`, p.r0])),
    asas: p => p.dias.map((_, i) => vert(`d${i}`, 0, p.max, 1, RA.x(i + 1), RA.y(0), RA.y(p.max))),
    ok: (v, p) => raVa(p).every((q, i) => v[`d${i}`] === q),
    sol: p => Object.fromEntries(raVa(p).map((q, i) => [`d${i}`, q])),
    texto: p => raVa(p).join(', '),
    dib(v, K, p, f) {
      const va = raVa(p), pts = [[RA.x(0), RA.y(p.r0)], ...p.dias.map((_, i) => [RA.x(i + 1), RA.y(v[`d${i}`])])];
      let s = '';
      for (let u = 0; u <= p.max; u += 3) s += K.l(RA.x(0), RA.y(u), RA.x(4), RA.y(u), u ? 'lr' : 'lm') + K.t(RA.x(0) - 8, RA.y(u) + 4, u, 's tm', 'end');
      p.dias.forEach((d, i) => {
        const x = (RA.x(i) + RA.x(i + 1)) / 2;
        s += (d ? K.c(x, 22, 7, 'fG') : K.r(x - 9, 14, 18, 16, 'fz', 3)) + K.t(x, 44, d ? 'sol' : 'a oscuras', 's tm') + K.l(RA.x(i + 1), RA.y(0), RA.x(i + 1), RA.y(p.max), 'lr') + K.t(RA.x(i + 1), 200, `día ${i + 1}`, 's tm');
      });
      s += K.pl(pts, 'la gr') + K.c(RA.x(0), RA.y(p.r0), 5, 'fk') + K.t(RA.x(0), 200, 'hoy', 's tm');
      return s + K.f(f, K.pl([[RA.x(0), RA.y(p.r0)], ...va.map((q, i) => [RA.x(i + 1), RA.y(q)])], 'lo d') + va.map((q, i) => K.c(RA.x(i + 1), RA.y(q), 4.5, R(v[`d${i}`]) === q ? 'fo' : 'ff')).join(''));
    },
    aviso: (v, p) => { const i = p.dias.findIndex((d, j) => !d && v[`d${j}`] === (j ? v[`d${j - 1}`] : p.r0)); return i >= 0 ? 'A oscuras la planta no fabrica, pero sus células siguen vivas y gastando: la reserva no puede quedarse quieta.' : v.d0 === p.r0 + p.fab ? 'Con sol la planta fabrica, pero ese mismo día también gasta en respirar: no todo lo fabricado llega a la reserva.' : 'Cada día haz la cuenta de ese día: lo que fabrica, si hay luz, menos lo que gasta en respirar, que es todos los días.'; },
    bien: (v, p) => `Con sol guarda ${p.fab} − ${p.resp} = ${p.fab - p.resp} cada día; a oscuras gasta ${p.resp} de la reserva: ${raVa(p).join(', ')}.`,
  });

  // 7 · La lámpara y el ritmo: se lleva la lámpara a una distancia y, al soltar, la planta burbujea a ese ritmo.
  const LR = { x: k => 70 + k * 40 };
  XG.suelta('organelos-lampara-ritmo', {
    guia: guia('Lleva la lámpara a la distancia que da ese ritmo y suéltala: la planta empieza a burbujear.'),
    alto: 212, ms: 2000, pie: 'Lleva la lámpara y suéltala.',
    asa: () => ({ min: 1, max: 6, paso: 1, ini: 6, cara: XG.asa.h, en: x => [LR.x(x), 126], de: px => (px - 70) / 40 }),
    meta: (t, p) => p.tabla.findIndex(q => q * t.min === t.total) + 1,
    dib(t, x, K, p, f) {
      const tasa = x <= p.tabla.length ? p.tabla[x - 1] : 0, hay = tasa * t.min * f;
      let s = K.t(170, 20, 'burbujas por minuto según la distancia', 's tm') + p.tabla.map((q, i) => K.t(LR.x(i + 1), 40, q, 's') + K.t(LR.x(i + 1), 168, `${(i + 1) * 10}`, 's tm') + K.l(LR.x(i + 1), 146, LR.x(i + 1), 154, 'lm')).join('')
        + K.t(LR.x(6), 168, 'cm', 's tm') + K.l(LR.x(1), 150, LR.x(6), 150, 'lm') + K.r(16, 64, 46, 90, 'fa', 6) + via('M39 152 C34 130 44 112 39 88 M39 134 l-9 -7 M39 122 l9 -7 M39 108 l-9 -7', 'xl lo gr')
        + K.c(LR.x(x), 96, 10, x > p.tabla.length ? 'fz' : 'fG') + K.l(LR.x(x), 106, LR.x(x), 114, 'lm');
      if (f > 0 && tasa) s += burbujas(K, 39, 98, 30, tasa / 3, f, 30) + K.l(LR.x(x) - 14, 96, 66, 100, 'lg d');
      s += K.t(39, 56, f > 0 ? `${R(hay)}` : '0', 'b') + K.t(170, 198, `tiempo: ${t.min < 1 ? `${t.min * 60} s` : `${t.min} min`}`, 's');
      return s;
    },
    falla: (t, x, p) => (x > p.tabla.length ? 'Tan lejos la lámpara casi no alumbra la planta y no salen burbujas.' : `A ${x * 10} cm salen ${p.tabla[x - 1]} por minuto: en ese tiempo serían ${p.tabla[x - 1] * t.min}, no ${t.total}.`),
    cuenta: t => `$${t.total} \\div ${t.min} = ${t.total / t.min}$ por minuto`,
  });

  // ══════════════════════════════ icf-cn-organelos-4 · Alimento y enzimas ══════════════════════════════

  // Una cadena de piezas: 1 glucosas (hexágonos), 2 aminoácidos (círculos), 3 ácidos grasos con su glicerol.
  const pieza = (K, tipo, x, y, r = 7, cls) => (tipo === 1 ? hex(K, x, y, r, cls || 'fg') : tipo === 2 ? K.c(x, y, r - 1, cls || 'fv') : K.pl([[x - r, y - 3], [x - r / 2, y + 3], [x, y - 3], [x + r / 2, y + 3], [x + r, y - 3]], 'lf gr'));
  const cadena = (K, tipo, x0, y, k, paso = 19) => (tipo === 3
    ? K.r(x0 - 4, y - 16, 8, 32, 'ff', 3) + [-11, 0, 11].map(d => K.pl(Array.from({ length: 9 }, (_, i) => [x0 + 6 + i * 17, y + d + (i % 2 ? 3 : -3)]), 'lf gr')).join('')
    : K.l(x0, y, x0 + (k - 1) * paso, y, 'lm') + Array.from({ length: k }, (_, i) => pieza(K, tipo, x0 + i * paso, y)).join(''));

  // 1 · Las piezas de cada cadena: se corre el punto de cada molécula hasta la pieza con la que está armada.
  const PC = { x: e => 200 + e * 40, y: i => 66 + i * 58 };
  XG.tacto('organelos-piezas-cadena', {
    guia: guia('Corre el punto de cada molécula hasta la pieza con la que está armada: la cadena se dibuja sola.'),
    pie: 'Elige la pieza de cada molécula.', alto: () => 234,
    ini: p => Object.fromEntries(p.mol.map((_, i) => [`m${i}`, 0])),
    asas: p => p.mol.map((_, i) => desl(`m${i}`, 0, 3, 1, PC.x(0), PC.x(3), PC.y(i))),
    ok: (v, p) => p.mol.every((q, i) => v[`m${i}`] === q[1]),
    sol: p => Object.fromEntries(p.mol.map((q, i) => [`m${i}`, q[1]])),
    texto: p => p.mol.map(q => `${q[0]}: ${['', 'glucosas', 'aminoácidos', 'ácidos grasos y glicerol'][q[1]]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = K.t(PC.x(0), 28, '—', 's tm') + pieza(K, 1, PC.x(1), 24) + pieza(K, 2, PC.x(2), 24) + pieza(K, 3, PC.x(3), 24)
        + hex(K, 16, 218, 6, 'fg') + K.t(26, 222, 'glucosa', 's tm', 'start') + K.c(86, 218, 5, 'fv') + K.t(96, 222, 'aminoácido', 's tm', 'start') + pieza(K, 3, 170, 218, 6) + K.t(182, 222, 'ácidos grasos y glicerol', 's tm', 'start');
      p.mol.forEach(([nom, va], i) => {
        const y = PC.y(i), e = tope(v[`m${i}`], 0, 3);
        s += K.t(14, y - 22, nom, 's', 'start') + (e ? cadena(K, e, 20, y, 8) : K.l(14, y, 160, y, 'lm d')) + K.l(PC.x(0), y, PC.x(3), y, 'lm gr') + [0, 1, 2, 3].map(q => K.l(PC.x(q), y - 5, PC.x(q), y + 5, 'lm')).join('');
        s += K.f(f, K.t(334, y - 22, e === va ? 'así está armada' : 'es de otra molécula', `s ${e === va ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: (v, p) => `Acertaste ${p.mol.filter((q, i) => v[`m${i}`] === q[1]).length} de ${p.mol.length}. Cada molécula grande se arma con sus propias piezas: piensa qué queda al cortarla del todo.`,
    bien: () => 'El almidón es una cadena de glucosas; la proteína, de aminoácidos; y la grasa se arma con glicerol y ácidos grasos.',
  });

  // 2 · Sirve el plato: se suben las porciones y, al lanzar, las tres barras de nutrientes se llenan hasta donde dan.
  const SP = { x: i => 34 + i * 50, y: u => 202 - u * 20, bx: j => 204 + j * 48, by: u => 202 - u * 9, nut: ['carbos', 'proteínas', 'grasas'], let: ['C', 'P', 'G'] };
  const spTot = (v, p) => [0, 1, 2].map(j => p.com.reduce((a, c, i) => a + c.da[j] * R(v[`c${i}`]), 0));
  XG.ensayo('organelos-sirve-plato', {
    guia: guia('Sube cada alimento para servir más porciones. Luego toca ▶: las barras muestran lo que da tu plato.'),
    pie: 'Sirve las porciones y lanza.', alto: () => 234, ms: 2200,
    lanza: () => [166, 64],
    ini: p => Object.fromEntries(p.com.map((_, i) => [`c${i}`, 0])),
    asas: p => p.com.map((_, i) => vert(`c${i}`, 0, p.max, 1, SP.x(i), SP.y(0), SP.y(p.max))),
    logra: (v, p) => spTot(v, p).every((q, j) => q === p.meta[j]),
    resultado: (v, p) => { const q = spTot(v, p); return `Tu plato dio ${q[0]} de carbohidratos, ${q[1]} de proteínas y ${q[2]} de grasas.`; },
    sol: p => Object.fromEntries(p.va.map((q, i) => [`c${i}`, q])),
    texto: p => p.com.map((c, i) => `${p.va[i]} de ${c.n}`).join(', '),
    aviso: () => 'Empieza por el nutriente que viene de menos alimentos: ese fija una porción, y con ella se despejan las demás.',
    bien: (v, p) => `Con ${p.com.map((c, i) => `${p.va[i]} de ${c.n}`).join(', ')} salen justo ${p.meta.join(', ')}.`,
    dib(v, K, p, t, mem) {
      v = rv(v);
      const tot = spTot(v, p);
      let s = '';
      p.com.forEach((c, i) => {
        const x = SP.x(i), q = v[`c${i}`];
        s += K.t(14, 20 + i * 15, `${c.n}: ${c.da.map((d, j) => (d ? `${d} ${SP.let[j]}` : '')).filter(Boolean).join(' + ')}`, 's tm', 'start')
          + K.l(x, SP.y(0), x, SP.y(p.max), 'lr') + Array.from({ length: q }, (_, k) => K.r(x - 16, SP.y(k + 1) + 2, 32, 16, ['fg', 'ff', 'fo'][i % 3], 5)).join('') + K.t(x, 224, c.n, 's');
      });
      s += K.l(14, 202, 160, 202, 'lm') + K.l(186, 202, 326, 202, 'lm');
      SP.nut.forEach((nom, j) => {
        const x = SP.bx(j), u = tot[j] * t;
        s += K.r(x - 14, SP.by(16), 28, 202 - SP.by(16), 'fc', 3) + K.t(x, 224, nom, 's tm') + K.t(x, SP.by(16) - 8, SP.let[j], 's');
        mem.rastros.forEach(r => { const q = spTot(r.v, p)[j]; s += K.l(x - 14, SP.by(Math.min(q, 16)), x - 6, SP.by(Math.min(q, 16)), 'lm'); });
        if (t > 0) s += K.r(x - 14, SP.by(Math.min(u, 16)), 28, 202 - SP.by(Math.min(u, 16)), t >= 1 ? (tot[j] === p.meta[j] ? 'bien' : 'mal') : 'fa', 3) + K.t(x, Math.max(72, SP.by(Math.min(u, 16)) - 5), R(u), 's');
        s += K.l(x - 20, SP.by(p.meta[j]), x + 20, SP.by(p.meta[j]), 'lg gr');
      });
      return s;
    },
  });

  // 3 · El viaje de la proteína: tres marcas sobre el camino de la comida; al comprobar, la cadena lo recorre.
  const VD = { est: ['boca', 'estómago', 'intestino', 'sangre', 'célula'], x: e => 40 + e * 65, filas: [['a', 'empieza el corte', 122], ['b', 'quedan aminoácidos sueltos', 164], ['c', 'se arma una proteína nueva', 206]] };
  XG.tacto('organelos-viaje-digestion', {
    guia: guia('Corre cada marca hasta el lugar del camino donde ocurre lo que dice su rótulo.'),
    pie: 'Corre las tres marcas por el camino.', alto: () => 230, ms: 2400,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => VD.filas.map(([k, , y]) => desl(k, 0, 4, 1, VD.x(0), VD.x(4), y)),
    ok: (v, p) => v.a === p.va[0] && v.b === p.va[1] && v.c === p.va[2],
    sol: p => ({ a: p.va[0], b: p.va[1], c: p.va[2] }),
    texto: p => `empieza en ${VD.est[p.va[0]]}, quedan sueltos en ${VD.est[p.va[1]]} y se arma en ${VD.est[p.va[2]]}`,
    dib(v, K, p, f) {
      v = rv(v);
      let s = K.l(VD.x(0), 78, VD.x(4), 78, 'lm');
      VD.est.forEach((nom, e) => { s += K.r(VD.x(e) - 30, 64, 60, 28, e === 3 ? 'ff' : 'fc', 7) + K.t(VD.x(e), 83, nom, 's'); });
      VD.filas.forEach(([k, nom, y], i) => { s += K.t(8, y - 17, nom, 's tm', 'start') + K.l(VD.x(0), y, VD.x(4), y, 'lm') + [0, 1, 2, 3, 4].map(e => K.l(VD.x(e), y - 4, VD.x(e), y + 4, 'lm')).join('') + marca(K, f, 328, y - 21, v[k] === p.va[i], 4); });
      // La comida viaja: entera, en trozos, en piezas sueltas y vuelta a armar, según las marcas del estudiante.
      const e = f > 0 ? f * 4 : 0, X = VD.x(e), est = e >= v.c && v.c >= v.b && v.b >= v.a ? 3 : e >= v.b && v.b >= v.a ? 2 : e >= v.a ? 1 : 0;
      const hueco = est === 1 ? [0, 0, 5, 5, 5, 10, 10] : est === 2 ? [0, 5, 10, 15, 20, 25, 30] : [0, 0, 0, 0, 0, 0, 0];
      const x0 = tope(X - 30 - (est === 2 ? 15 : est === 1 ? 5 : 0), 6, 250);
      s += hueco.map((h, i) => (est === 2 || (est === 1 && (i === 2 || i === 5)) || i === 0 ? '' : K.l(x0 + (i - 1) * 9 + hueco[i - 1], 36, x0 + i * 9 + h, 36, 'lm')) + K.c(x0 + i * 9 + h, 36, 3.6, est === 3 ? 'fo' : 'fv')).join('');
      return s + K.t(X < 170 ? x0 + 96 : x0 - 8, 40, ['proteína entera', 'en trozos', 'aminoácidos sueltos', 'proteína nueva'][est], 's tm', X < 170 ? 'start' : 'end');
    },
    aviso: (v, p) => (v.a === 0 ? 'En la boca empieza a cortarse otra molécula, la del pan: busca dónde trabaja la enzima que corta proteínas.' : v.b > 2 ? 'Una molécula grande no puede pasar a la sangre: tiene que quedar en piezas pequeñas antes de cruzar la pared del intestino.' : v.b < v.a ? 'No pueden quedar piezas sueltas antes de que empiece el corte.' : v.c !== p.va[2] ? 'Ahí los aminoácidos todavía van de viaje: piensa quién los usa al final para fabricar lo suyo.' : 'Revisa el orden: cortar, soltar las piezas, pasar a la sangre y volver a armar.'),
    bien: () => 'El estómago empieza a cortar, en el intestino quedan aminoácidos sueltos que pasan a la sangre y cada célula arma con ellos sus proteínas.',
  });

  // 4 · Cada enzima con su molécula: una tabla de enzimas y tres tubos; al lanzar, se corta solo lo que encaja.
  const EE = { enz: ['sin enzima', 'lactasa', 'sacarasa', 'proteasa', 'lipasa'], x: j => 124 + j * 80, y: i => 62 + i * 25 };
  XG.ensayo('organelos-enzima-encaja', {
    guia: guia('En la columna de cada tubo, sube o baja el punto hasta la enzima que le pones. Luego toca ▶.'),
    pie: 'Elige la enzima de cada tubo y lanza.', alto: () => 244, ms: 2200,
    lanza: () => [40, 212],
    ini: p => Object.fromEntries(p.tub.map((_, j) => [`e${j}`, 0])),
    asas: p => p.tub.map((_, j) => ({ k: `e${j}`, min: 0, max: 4, paso: 1, inv: true, cara: XG.asa.v, en: v => [EE.x(j), EE.y(v[`e${j}`])], de: (x, y) => (y - EE.y(0)) / 25 })),
    logra: (v, p) => p.tub.every((q, j) => v[`e${j}`] === q[2]),
    resultado: (v, p) => { const k = p.tub.filter((q, j) => R(v[`e${j}`]) === q[2]); return `Se ${k.length === 1 ? 'cortó 1' : `cortaron ${k.length}`} de las 3 moléculas${k.length ? `: ${k.map(q => q[1]).join(' y ')}` : ''}. Las demás siguen enteras.`; },
    sol: p => Object.fromEntries(p.tub.map((q, j) => [`e${j}`, q[2]])),
    texto: p => p.tub.map(q => `${q[1]}: ${EE.enz[q[2]]}`).join('; '),
    aviso: () => 'Cada enzima encaja con una sola clase de molécula, y muchas llevan en el nombre la molécula que cortan.',
    bien: () => 'La lactasa corta lactosa, la sacarasa corta sacarosa y la proteasa corta proteínas: el nombre termina en -asa.',
    dib(v, K, p, t) {
      v = rv(v);
      let s = '';
      EE.enz.forEach((nom, i) => { s += K.l(84, EE.y(i), 316, EE.y(i), 'ls') + K.t(10, EE.y(i) + 4, nom, 's', 'start'); });
      p.tub.forEach(([en, mol, va], j) => {
        const x = EE.x(j), e = tope(v[`e${j}`], 0, 4), corta = e === va, g = t > 0 && corta ? t * 5 : 0;
        s += K.t(x, 20, en, 's') + K.t(x, 36, mol, 's tm') + K.l(x, 50, x, 172, 'lr') + K.c(x, EE.y(e), 4, 'fA')
          + K.r(x - 37, 192, 74, 40, t >= 1 ? (corta ? 'bien' : 'mal') : 'fc', 8)
          + [0, 1, 2, 3, 4].map(i => (i && !g ? K.l(x - 22 + (i - 1) * 11, 206, x - 22 + i * 11, 206, 'lm') : '') + pieza(K, va === 3 ? 2 : 1, x - 22 + i * 11 + (i - 2) * g * 0.5, 206, 5)).join('')
          + (t > 0 && e ? K.sec(x - 30 + t * 50, 222, 7, 30, 330, 'fa') : '') + (t >= 1 ? K.t(x, 226, corta ? 'cortada' : 'entera', `s ${corta ? 'to' : 'tf'}`) : '');
      });
      return s;
    },
  });

  // 5 · Los tubos y el yodo: según la historia de cada tubo, cuánto corta ahora su enzima.
  const TY = { x: i => 50 + i * 80, niv: ['no corta', 'corta poco', 'corta mucho'] };
  XG.tacto('organelos-tubos-yodo', {
    guia: guia('Sube el punto de cada tubo según cuánto almidón corta ahora su enzima: nada, poco o mucho.'),
    pie: 'Sube o baja el punto de cada tubo.', alto: () => 228,
    ini: p => Object.fromEntries(p.tub.map((_, i) => [`t${i}`, p.ini ? p.ini[i] : 0])),
    asas: p => p.tub.map((_, i) => vert(`t${i}`, 0, 2, 1, TY.x(i), 198, 162)),
    ok: (v, p) => p.tub.every((q, i) => v[`t${i}`] === q.va),
    sol: p => Object.fromEntries(p.tub.map((q, i) => [`t${i}`, q.va])),
    texto: p => p.tub.map(q => `${q.h.join(' ')}: ${TY.niv[q.va]}`).join('; '),
    dib(v, K, p, f) {
      v = rv(v);
      let s = '';
      p.tub.forEach((q, i) => {
        const x = TY.x(i), e = tope(v[`t${i}`], 0, 2);
        s += K.t(x, 18, q.h[0], 's') + K.t(x, 33, q.h[1], 's tm') + K.r(x - 13, 44, 26, 96, 'fc', 12) + K.r(x - 10, 70, 20, 67, ['fz', 'fv', 'fa'][e], 9)
          + K.l(x, 162, x, 198, 'lr') + K.t(x, 220, TY.niv[e], `s ${f >= 1 ? (e === q.va ? 'to' : 'tf') : 'tm'}`);
        // Al comprobar: la enzima de ese tubo, entera (con su muesca) o deformada por el calor.
        s += K.f(f, (q.va ? K.sec(x, 56, 8, 35, 325, 'fa') : via(`M${x - 8} 54 q4 -8 9 -2 q7 -3 5 5 q3 7 -6 5 q-9 3 -8 -8 Z`, 'xf ff')) + aro(x, 92, 20, 54, e === q.va ? 'lo' : 'lf'));
      });
      return s + K.t(170, 152, 'con yodo: oscuro = queda almidón · claro = ya se cortó', 's tm');
    },
    aviso: (v, p) => `Acertaste ${p.tub.filter((q, i) => v[`t${i}`] === q.va).length} de ${p.tub.length} tubos. Frenar y dañar no es lo mismo: revisa qué le hizo a la forma de la enzima la historia de cada tubo.`,
    bien: () => 'El frío solo la frena y a 37 °C vuelve a trabajar; la que hirvió perdió su forma y ya no corta, aunque se enfríe.',
  });

  // 6 · El pH y el baño: dos enzimas en el mismo baño de agua; se ajusta el pH de cada tubo y la temperatura.
  const PH = { cx: [80, 200], T: [5, 20, 37, 60, 90], fT: [0.3, 0.6, 1, 0.2, 0], x: (c, h) => c - 50 + (h - 1) * 100 / 12, ty: k => 172 - k * 30,
    fa: h => (h <= 3 ? 1 : h <= 5 ? 0.4 : 0), fb: h => (h >= 6 && h <= 8 ? 1 : h === 5 || h === 9 ? 0.4 : 0) };
  const phAct = v => { const fT = PH.fT[tope(R(v.T), 0, 4)]; return [PH.fa(R(v.a)) * fT, PH.fb(R(v.b)) * fT]; };
  XG.ensayo('organelos-ph-bano', {
    guia: guia('Corre el pH de cada tubo y sube o baja la temperatura del baño. Luego toca ▶ y mira cuánto cortan.'),
    pie: 'Ajusta los dos pH y la temperatura, y lanza.', alto: () => 242, ms: 2400,
    lanza: () => [300, 216],
    ini: () => ({ a: 7, b: 7, T: 0 }),
    asas: () => [desl('a', 1, 13, 1, PH.x(80, 1), PH.x(80, 13), 178), desl('b', 1, 13, 1, PH.x(200, 1), PH.x(200, 13), 178), vert('T', 0, 4, 1, 300, PH.ty(0), PH.ty(4))],
    logra: v => phAct(v).every(q => q === 1),
    resultado: v => { const q = phAct(v); return `La pepsina cortó el ${R(q[0] * 100)} % de lo que puede y la amilasa, el ${R(q[1] * 100)} %.`; },
    sol: () => ({ a: 2, b: 7, T: 2 }),
    texto: () => 'pepsina en medio muy ácido, amilasa en medio neutro y el baño a 37 °C',
    aviso: () => 'Cada enzima trabaja mejor en el medio del lugar del cuerpo donde actúa, y las dos son del cuerpo humano: piensa en su temperatura.',
    bien: () => 'La pepsina trabaja en el estómago, muy ácido (pH cerca de 2); la amilasa, en la boca, casi neutra (pH 7); y las dos a 37 °C.',
    dib(v, K, p, t) {
      v = rv(v);
      const act = phAct(v), k = tope(v.T, 0, 4);
      let s = K.r(20, 96, 250, 52, 'fa', 8) + K.t(145, 160, 'baño de agua', 's tm');
      PH.cx.forEach((c, i) => {
        const h = i ? v.b : v.a, a = act[i] * t;
        s += K.t(c, 18, i ? 'amilasa' : 'pepsina', 's') + K.t(c, 33, i ? 'con pan' : 'con clara de huevo', 's tm') + K.r(c - 17, 42, 34, 96, 'fc', 14) + K.r(c - 13, 64, 26, 70, 'fz', 10) + K.r(c - 13, 64, 26, 70 * a, 'fc', 10)
          + K.l(PH.x(c, 1), 178, PH.x(c, 13), 178, 'lm gr') + K.l(PH.x(c, 7), 172, PH.x(c, 7), 184, 'lm') + K.t(PH.x(c, 1), 204, 'ácido', 's tf', 'start') + K.t(PH.x(c, 13), 204, 'básico', 's ta', 'end') + K.t(c, 226, `pH ${h}`, 's');
        if (t >= 1) s += K.t(c, 56, `${R(act[i] * 100)} %`, `s ${act[i] === 1 ? 'to' : 'tf'}`);
      });
      s += K.r(294, PH.ty(4) - 6, 12, PH.ty(0) - PH.ty(4) + 12, 'fc', 6) + K.r(297, PH.ty(k), 6, PH.ty(0) - PH.ty(k) + 6, 'fF', 3) + PH.T.map((q, j) => K.l(286, PH.ty(j), 292, PH.ty(j), 'lm') + K.t(282, PH.ty(j) + 4, q, 's tm', 'end')).join('') + K.t(300, 30, '°C', 's tm');
      return s;
    },
  });

  // 7 · Los cortes de la enzima: se estira el tiempo y, al soltar, la enzima recorre la cadena cortando.
  XG.suelta('organelos-enzima-cortes', {
    guia: guia('Estira el tiempo hasta los segundos justos y suéltalo: la enzima corre por la cadena cortando.'),
    alto: 208, ms: 2000, pie: 'Estira el tiempo y suéltalo.',
    asa: () => ({ min: 0, max: 10, paso: 1, ini: 0, cara: XG.asa.h, en: x => [40 + x * 26, 176], de: px => (px - 40) / 26 }),
    meta: t => (t.n - 1) / t.v,
    dib(t, x, K, p, f) {
      const d = 290 / (t.n - 1), cortes = Math.min(t.n - 1, Math.floor(t.v * x * f + 1e-9)), xe = 24 + Math.min(t.v * x * f, t.n - 1) * d;
      let s = K.t(20, 24, `cadena de ${t.n} piezas · ${t.v} cortes por segundo`, 's tm', 'start');
      for (let i = 0; i < t.n; i++) s += (i && i > cortes ? K.l(24 + (i - 1) * d, 70, 24 + i * d, 70, 'lm') : '') + K.c(24 + i * d, 70 + (i <= cortes && f > 0 && i % 2 ? 5 : 0), Math.min(6, d * 0.36), i <= cortes && f > 0 ? 'fo' : 'fv');
      s += K.sec(xe, 96, 10, 60, 120 + 300, 'fa') + K.t(xe, 122, 'enzima', 's ta');
      for (let k = 0; k <= 10; k++) s += K.l(40 + k * 26, 170, 40 + k * 26, 182, 'lm') + (k % 2 ? '' : K.t(40 + k * 26, 200, k, 's tm'));
      s += K.l(40, 176, 300, 176, 'lm') + K.t(324, 200, 's', 's tm') + K.t(320, 148, `${n(x * f)} s`, 's', 'end');
      if (f >= 1) s += K.t(20, 148, t.v * x === t.n - 1 ? `${cortes} cortes: todas sueltas, justo` : t.v * x < t.n - 1 ? `faltaron ${t.n - 1 - t.v * x} cortes` : `terminó antes: sobraron ${n(x - (t.n - 1) / t.v)} s`, `s ${t.v * x === t.n - 1 ? 'to' : 'tf'}`, 'start');
      return s;
    },
    falla: (t, x) => (t.v * x < t.n - 1 ? `En ${x} s alcanza a hacer ${t.v * x} cortes y todavía quedan piezas pegadas.` : `En ${x} s podría hacer ${t.v * x} cortes, pero la cadena no necesita tantos: sobra tiempo.`),
    cuenta: t => `$(${t.n} - 1) \\div ${t.v} = ${(t.n - 1) / t.v}$ s`,
  });

  return { RC, AV, AB };
})();
;
//#archivo js/games/cn-reacciones.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-reacciones» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNREA = (() => {
  const R = x => Math.round(x);
  const r1 = x => Math.round(x * 10) / 10;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = (texto, esc = 'drag') => [[esc, texto, { tile: '●', slot: 'ahí' }]];

  // ── Rieles: una regla horizontal con su ficha, su rótulo a la izquierda y, a la derecha, lo que puso el estudiante.
  const rx = (r, x) => r.x0 + (x - r.min) / (r.max - r.min) * r.w;
  const rd = (r, px) => r.min + (px - r.x0) / r.w * (r.max - r.min);
  const asaH = (k, r) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => rd(r, x) });
  const riel = (K, r, etq, val) => {
    let s = K.t(r.x0 - 12, r.y + 4, etq, 's tm', 'end') + K.l(r.x0, r.y, r.x0 + r.w, r.y, 'lm gr');
    for (let q = r.min; q <= r.max + 1e-9; q += r.marca || r.paso || 1) s += K.l(rx(r, q), r.y - 3, rx(r, q), r.y + 3, 'lm');
    return s + K.t(r.x0 + r.w + 12, r.y + 4, val, 's ta', 'start');
  };

  // ── Moléculas: los átomos grandes en fila con su letra y los hidrógenos alrededor (bolitas claras).
  const AT = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Fe: 'fv', Mg: 'fo', Na: 'fg' };
  const mol = (K, x, y, at, e = 1, letra = true) => {
    const big = [], h = [];
    at.forEach(([el, n]) => { for (let i = 0; i < n; i++) (el === 'H' ? h : big).push(el); });
    if (!big.length) big.push(...h.splice(0));
    const w = (big.length - 1) * 12 * e;
    let s = '';
    h.forEach((_, i) => { const a = (i + 0.5) / h.length * 2 * Math.PI + 0.6; s += K.c(x + Math.cos(a) * (w / 2 + 10 * e), y + Math.sin(a) * 11 * e, 3.6 * e, 'fc'); });
    big.forEach((el, i) => { s += K.c(x - w / 2 + i * 12 * e, y, 6.8 * e, AT[el] || 'fc') + (letra ? K.t(x - w / 2 + i * 12 * e, y + 4, el, 's') : ''); });
    return s;
  };
  const cuenta = (lado, ks) => { const t = {}; lado.forEach(([, at], i) => at.forEach(([el, n]) => { t[el] = (t[el] || 0) + n * ks[i]; })); return t; };
  const dice = t => Object.keys(t).map(el => `${el}: ${r1(t[el])}`).join(' · ');

  // ── La balanza de dos platos: `ang` en grados (positivo: baja la izquierda). Lo de cada plato se dibuja desde (0, 0).
  const balanza = (K, cx, cy, L, ang, izq, der, pie = 84) => {
    const a = ang * Math.PI / 180, dx = L * Math.cos(a), dy = L * Math.sin(a);
    const plato = (x, y, inner) => K.l(x, y, x, y + 14, 'lm') + `<g transform="translate(${K.n(x)} ${K.n(y + 14)})">${inner}</g>`;
    return K.p([[cx - 9, cy + pie], [cx + 9, cy + pie], [cx + 3, cy], [cx - 3, cy]], 'fz') + K.l(cx - 30, cy + pie, cx + 30, cy + pie, 'gr')
      + K.l(cx - dx, cy + dy, cx + dx, cy - dy, 'gr') + K.c(cx, cy, 4, 'fk') + plato(cx - dx, cy + dy, izq) + plato(cx + dx, cy - dy, der);
  };
  const burbujas = (K, x, y, alto, reloj, n = 4, cls = 'fn') => Array.from({ length: n }, (_, i) => { const u = ((reloj || 0) * 0.5 + i / n) % 1; return K.c(x + Math.sin(i * 2.3 + u * 5) * 5 + (i % 2 ? 6 : -6), y - u * alto, 2 + (i % 3), cls); }).join('');
  const sello = (K, x, y, w, ok, txt) => K.r(x - w / 2, y - 14, w, 20, ok ? 'bien' : 'mal', 4) + K.t(x, y, txt, 's');

  // ══ icf-cn-reacciones-1 · Reacciones y conservación ══

  // ¿Misma sustancia o sustancia nueva? Cada caso trae una señal a la vista (burbujas, color…) y una ficha que se lleva a un lado.
  // La trampa: una señal no es prueba (el agua que hierve burbujea y sigue siendo agua). Al comprobar se ve qué había al final.
  const MN = { y: i => 62 + i * 44, x: v => 262 + (v - 1) * 46 };
  XG.tacto('reacciones-misma-o-nueva', {
    guia: G('Lleva la ficha de cada caso a «misma» o a «nueva», según lo que queda al final.'),
    pie: 'Lleva cada ficha a un lado.', alto: p => 52 + p.casos.length * 44, vive: true,
    ini: p => Object.fromEntries(p.casos.map((_, i) => [`c${i}`, 1])),
    asas: p => p.casos.map((_, i) => ({ k: `c${i}`, min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [MN.x(v[`c${i}`]), MN.y(i)], de: x => 1 + (x - 262) / 46 })),
    ok: (v, p) => p.casos.every((c, i) => v[`c${i}`] === (c.n ? 2 : 0)),
    sol: p => Object.fromEntries(p.casos.map((c, i) => [`c${i}`, c.n ? 2 : 0])),
    texto: p => p.casos.map(c => `${c.t}: ${c.n ? 'sustancia nueva' : 'la misma sustancia'}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = K.t(262, 16, 'la sustancia es…', 's tm') + K.t(216, 32, 'la misma', 's') + K.t(308, 32, 'nueva', 's');
      p.casos.forEach((c, i) => {
        const y = MN.y(i), x = v[`c${i}`], bien = x === (c.n ? 2 : 0);
        s += K.r(8, y - 19, 324, 38, 'fc', 8) + K.t(18, y - 2, c.t, '', 'start') + K.t(18, y + 13, f > 0.5 ? c.fin : c.s, `s ${f > 0.5 ? (c.n ? 'tf' : 'ta') : 'tm'}`, 'start')
          + K.l(216, y, 308, y, 'lm gr') + K.c(216, y, 3, 'fM') + K.c(308, y, 3, 'fM');
        if (c.burb && f < 0.5) s += burbujas(K, 186, y + 14, 26, (mem.reloj || 0) + i, 3);
        if (f >= 1) s += K.c(MN.x(x), y, 15, bien ? 'bien' : 'mal') + K.t(MN.x(x), y + 4, bien ? '✓' : '✗', 's');
        else if (f > 0) s += K.c(MN.x(x), y, 11, 'fa');
      });
      return s;
    },
    aviso(v, p) {
      const i = p.casos.findIndex((c, j) => v[`c${j}`] !== (c.n ? 2 : 0)), c = p.casos[Math.max(0, i)];
      if (v[`c${Math.max(0, i)}`] === 1) return `Te faltó decidir «${c.t}»: pregúntate si al final hay una sustancia que antes no estaba.`;
      return c.n ? `En «${c.t}» lo que queda ya no se comporta como lo que había: mira si apareció algo con otras propiedades.`
        : `En «${c.t}» hay una señal, pero una señal no es prueba: lo que queda al final, ¿es otra sustancia o la misma en otra forma?`;
    },
    bien: () => 'Burbujas, color o calor son pistas. La prueba es que al final haya una sustancia que antes no estaba.',
  });

  // Contar átomos: se ponen moléculas de dos sustancias hasta tener justo los átomos pedidos. Coeficiente (cuántas moléculas) por
  // subíndice (cuántos átomos en cada una). Los totales no se ven hasta comprobar.
  const CA = { a: { x0: 124, w: 140, y: 190 }, b: { x0: 124, w: 140, y: 220 } };
  const caR = (p, k) => ({ ...CA[k], min: 0, max: p.max });
  const caTot = (v, p) => cuenta(p.mols.map(m => [m.f, m.at]), [v.a, v.b]);
  XG.tacto('reacciones-cuenta-atomos', {
    guia: G('Mueve las dos fichas: cada una pone o quita moléculas de su sustancia.'),
    pie: 'Pon moléculas de cada sustancia.', alto: () => 242,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => ['a', 'b'].map(k => asaH(k, caR(p, k))),
    ok: (v, p) => { const t = caTot(v, p); return Object.keys(p.meta).every(el => t[el] === p.meta[el]); },
    sol: p => p.sol, texto: p => `${p.sol.a} de ${p.mols[0].f} y ${p.sol.b} de ${p.mols[1].f}`,
    dib(v, K, p, f) {
      const t = caTot(v, p);
      let s = K.t(170, 18, `Meta: ${Object.keys(p.meta).map(el => `${p.meta[el]} átomos de ${el}`).join(' y ')}`, 's tg');
      p.mols.forEach((m, j) => {
        const x0 = 12 + j * 162, n = R(j ? v.b : v.a);
        s += K.r(x0, 28, 154, 132, 'fc', 8) + K.t(x0 + 77, 154, m.f, 's tm');
        for (let i = 0; i < n; i++) s += mol(K, x0 + 40 + (i % 2) * 74, 50 + Math.floor(i / 2) * 34, m.at, 1);
        s += riel(K, caR(p, j ? 'b' : 'a'), m.f, `${n}`);
      });
      if (f > 0) s += K.f(f, sello(K, 170, 174, 190, Object.keys(p.meta).every(el => t[el] === p.meta[el]), `tienes ${dice(t)}`));
      return s;
    },
    aviso(v, p) {
      const t = caTot(v, p), el = Object.keys(p.meta).find(e => t[e] !== p.meta[e]) || Object.keys(p.meta)[0], m = p.mols.filter(q => q.at.some(a => a[0] === el));
      return `De ${el} tienes ${r1(t[el] || 0)}: ${m.length > 1 ? `está en las dos sustancias, así que se suman los de ${m[0].f} y los de ${m[1].f}` : `solo lo trae ${m[0].f}, y cada molécula trae los que dice su subíndice`}.`;
    },
    bien: (v, p) => `Moléculas por subíndice: ${p.mols.map((m, j) => m.at.map(([el, n]) => `${j ? v.b : v.a} × ${n} ${el}`).join(', ')).join('; ')}.`,
  });

  // La balanza de átomos: se arma la ecuación con tres coeficientes y se suelta el seguro. Si a un lado hay más átomos, se inclina.
  // Nivelada con números más grandes de la cuenta no vale: se pide la receta más pequeña.
  const TR = (p, i, n = 3) => ({ x0: 104, w: 160, y: (n === 3 ? 176 : 190) + i * 26, min: 1, max: p.max[i] || p.max });
  const baKs = v => [v.k0, v.k1, v.k2];
  const baLados = (v, p) => { const ks = baKs(v), ni = p.izq.length; return [cuenta(p.izq, ks.slice(0, ni)), cuenta(p.der, ks.slice(ni))]; };
  const baIgual = (v, p) => { const [a, b] = baLados(v, p); return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(el => a[el] === b[el]); };
  const baPeso = (t, p) => Object.keys(t).reduce((s, el) => s + t[el] * (p.masa[el] || 1), 0);
  XG.ensayo('reacciones-balanza-atomos', {
    guia: G('Mueve cuántas moléculas hay de cada sustancia y toca ▶: se suelta la balanza.'),
    pie: 'Arma la ecuación y suelta la balanza.', alto: () => 248, ms: 1700, intentos: 3,
    lanza: () => [310, 202],
    ini: () => ({ k0: 1, k1: 1, k2: 1 }),
    asas: p => [0, 1, 2].map(i => asaH(`k${i}`, TR(p, i))),
    logra: (v, p) => baKs(v).every((k, i) => k === p.sol[i]),
    resultado(v, p) {
      const [a, b] = baLados(v, p);
      if (baIgual(v, p)) return baKs(v).every((k, i) => k === p.sol[i]) ? 'Quedó nivelada: los mismos átomos a los dos lados.' : 'Quedó nivelada, pero se puede con menos moléculas de cada una.';
      return `Se inclinó: a la izquierda hay ${dice(a)} y a la derecha, ${dice(b)}.`;
    },
    sol: p => ({ k0: p.sol[0], k1: p.sol[1], k2: p.sol[2] }),
    texto: p => [...p.izq, ...p.der].map(([f], i) => `${p.sol[i] > 1 ? p.sol[i] : ''}${f}`).join(' , ').replace(' , ', ' + ').replace(' , ', ' → '),
    aviso: (v, p) => (baIgual(v, p) ? 'Está balanceada, pero no con los números más pequeños: divide todos entre lo mismo.' : 'Cuenta cada clase de átomo a los dos lados, cambia un solo coeficiente y vuelve a contar. Los subíndices no se tocan.'),
    bien(v, p) { const [a] = baLados(v, p); return `A cada lado quedan ${dice(a)}: los mismos átomos, reacomodados.`; },
    dib(v, K, p, t, mem) {
      const [a, b] = baLados(v, p), d = baPeso(a, p) - baPeso(b, p), ang = t > 0 ? tope(d, -1, 1) * 7 * Math.min(1, t * 1.6) * (baIgual(v, p) ? 0 : 1) || 0 : 0;
      const todos = [...p.izq, ...p.der], ni = p.izq.length;
      const lado = (ms, k0) => K.l(-70, 52, 70, 52, 'gr') + ms.map(([, at], j) => Array.from({ length: R(baKs(v)[k0 + j]) }, (_, i) => mol(K, -58 + i * 23, 14 + j * 24, at, 0.72, false)).join('')).join('');
      let s = balanza(K, 170, 30, 86, ang, lado(p.izq, 0), lado(p.der, ni), 100);
      s += K.t(170, 14, t > 0 ? '' : 'con seguro', 's tm');
      mem.rastros.forEach((q, j) => { s += K.t(12, 14 + j * 13, `${baKs(q.v).join(' · ')}  ✗`, 's tm rastro', 'start'); });
      if (t >= 1) s += sello(K, 84, 152, 150, baIgual(v, p), dice(a)) + sello(K, 256, 152, 150, baIgual(v, p), dice(b));
      todos.forEach(([f], i) => { s += riel(K, TR(p, i), `${i < ni ? '' : '→ '}${f}`, `${R(baKs(v)[i])}`); });
      return s;
    },
  });

  // La madera que «perdió» masa: dos pilas de masa, lo que entra (madera y oxígeno del aire) y lo que sale (ceniza y gases).
  // Se estira la barra de los gases hasta que las cuentas cuadren. El error típico: olvidar el oxígeno que entró.
  const HU = { base: 196, u: 1.2 };
  const huG = p => p.a[1] + p.b[1] - p.c[1];
  XG.tacto('reacciones-humo-pesa', {
    guia: G('Sube la barra de los gases hasta la masa que tuvieron que llevarse.'),
    pie: 'Estira la barra de los gases.', alto: () => 228, vive: true,
    ini: () => ({ g: 0 }),
    asas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [248, HU.base - (p.c[1] + v.g) * HU.u], de: (x, y) => (HU.base - y) / HU.u - p.c[1] }],
    ok: (v, p) => v.g === huG(p),
    sol: p => ({ g: huG(p) }), texto: p => `${huG(p)} g de gases`,
    vivo: (v, p) => `$${p.a[1]} + ${p.b[1]} \\;\\to\\; ${p.c[1]} + ${r1(v.g)}$`,
    dib(v, K, p, f, mem) {
      const h = x => x * HU.u, yA = HU.base - h(p.a[1]), yB = yA - h(p.b[1]), yC = HU.base - h(p.c[1]), yG = yC - h(v.g);
      let s = K.t(92, 16, 'lo que entra', 's tm') + K.t(248, 16, 'lo que sale', 's tm') + K.l(20, HU.base, 320, HU.base, 'lm')
        + K.r(62, yA, 60, h(p.a[1]), 'fz', 2) + K.t(92, yA + h(p.a[1]) / 2 + 4, `${p.a[1]} g`, 's') + K.t(56, yA + h(p.a[1]) / 2 + 4, p.a[0], 's tm', 'end')
        + K.r(62, yB, 60, h(p.b[1]), 'fa', 2) + K.t(92, yB + h(p.b[1]) / 2 + 4, `${p.b[1]} g`, 's') + K.t(56, yB + h(p.b[1]) / 2 - 3, p.b[0], 's tm', 'end') + K.t(56, yB + h(p.b[1]) / 2 + 11, 'del aire', 's tm', 'end')
        + K.ar(134, 120, 196, 120, 'lm') + K.t(165, 110, 'arde', 's tf')
        + K.r(218, yC, 60, h(p.c[1]), 'fk', 1) + K.t(286, HU.base - 14, p.c[0], 's tm', 'start') + K.t(286, HU.base - 1, `${p.c[1]} g`, 's tm', 'start')
        + K.r(218, yG, 60, h(v.g), 'fg', 2) + (v.g > 14 ? K.t(248, yG + h(v.g) / 2 + 4, `${r1(v.g)} g`, 's') : '') + K.t(286, Math.min(HU.base - 32, yG + 12), 'gases', 's tm', 'start');
      if (f <= 0) s += burbujas(K, 248, yG - 18, 22, mem.reloj, 3);
      if (f > 0) s += K.f(f, K.l(40, yB, 300, yB, `${v.g === huG(p) ? 'lo' : 'lf'} d`) + K.t(170, yB - 6, `entran ${p.a[1] + p.b[1]} g`, 's tm'));
      return s;
    },
    aviso: (v, p) => (v.g === p.a[1] - p.c[1] ? `Contaste solo la ${p.a[0]}. El ${p.b[0]} que se le unió al arder también pesa, y sale en los gases.`
      : v.g > huG(p) ? 'Sale más masa de la que entró: los átomos no se crean. Suma lo que entra y compáralo con lo que pusiste.' : 'Sale menos masa de la que entró: los átomos no se destruyen. Suma todo lo que entra, no solo lo que se ve.'),
    bien: (v, p) => `Entran ${p.a[1]} + ${p.b[1]} = ${p.a[1] + p.b[1]} g y salen ${p.c[1]} + ${huG(p)}: la masa «perdida» se fue en los gases.`,
  });

  // El quemador: una molécula de combustible entra con oxígeno y salen CO₂ y agua. Se arma con tres fichas y se enciende.
  // Orden que enseña la lección: carbono, hidrógeno y el oxígeno de último (está en los dos productos).
  const quR = (p, i) => ({ x0: 104, w: 160, y: 182 + i * 26, min: 1, max: p.max[i] });
  const quFalla = (v, p) => (v.c !== p.C ? ['C', p.C, v.c] : 2 * v.h !== p.H ? ['H', p.H, 2 * v.h] : 2 * v.o !== 2 * v.c + v.h ? ['O', 2 * v.o, 2 * v.c + v.h] : null);
  XG.ensayo('reacciones-quemador-propano', {
    guia: G('Pon cuánto oxígeno entra y cuánto CO₂ y agua salen, y toca ▶ para encender.'),
    pie: 'Arma la combustión y enciéndela.', alto: () => 254, ms: 1800, intentos: 3, vive: true,
    lanza: () => [310, 208],
    ini: () => ({ o: 1, c: 1, h: 1 }),
    asas: p => ['o', 'c', 'h'].map((k, i) => asaH(k, quR(p, i))),
    logra: (v, p) => !quFalla(v, p),
    resultado(v, p) { const q = quFalla(v, p); return q ? `No cuadra el ${q[0] === 'C' ? 'carbono' : q[0] === 'H' ? 'hidrógeno' : 'oxígeno'}: entran ${r1(q[1])} átomos y salen ${r1(q[2])}.` : 'Combustión completa: todos los átomos quedaron en CO₂ y en agua.'; },
    sol: p => ({ c: p.C, h: p.H / 2, o: (2 * p.C + p.H / 2) / 2 }),
    texto: p => `${p.f} + ${(2 * p.C + p.H / 2) / 2}O₂ → ${p.C}CO₂ + ${p.H / 2}H₂O`,
    aviso: () => 'Ve en orden: primero el carbono, luego el hidrógeno y de último el oxígeno, que está repartido en los dos productos.',
    bien: (v, p) => `${p.C} C dan ${p.C} CO₂; ${p.H} H dan ${p.H / 2} H₂O; oxígenos: ${2 * p.C} + ${p.H / 2} = ${2 * p.C + p.H / 2}, o sea ${(2 * p.C + p.H / 2) / 2} O₂.`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), c = R(v.c), h = R(v.h), llama = t > 0 ? 10 + 22 * Math.sin(Math.min(1, t) * Math.PI) : 8 + Math.sin((mem.reloj || 0) * 5) * 2;
      let s = K.r(8, 22, 132, 132, 'fc', 8) + K.r(200, 22, 132, 132, 'fc', 8) + K.t(74, 16, 'entra', 's tm') + K.t(266, 16, 'sale', 's tm')
        + mol(K, 74, 46, [['C', p.C], ['H', p.H]], 1) + K.t(74, 76, p.f, 's tm');
      for (let i = 0; i < o; i++) s += mol(K, 26 + (i % 4) * 32, 100 + Math.floor(i / 4) * 26, [['O', 2]], 0.8, false);
      for (let i = 0; i < c; i++) s += mol(K, 222 + i * 22, 44, [['C', 1], ['O', 2]], 0.55, false);
      for (let i = 0; i < h; i++) s += mol(K, 224 + i * 24, 110, [['O', 1], ['H', 2]], 0.8, false);
      s += K.t(266, 72, 'CO₂', 's tm') + K.t(266, 142, 'H₂O', 's tm')
        + K.r(160, 120, 20, 30, 'fz', 3) + K.p([[170, 118 - llama * 1.6], [170 - llama * 0.45, 118], [170 + llama * 0.45, 118]], 'ff');
      mem.rastros.forEach((q, j) => { s += K.t(170, 34 + j * 13, `${q.v.o}·${q.v.c}·${q.v.h} ✗`, 's tm rastro'); });
      if (t >= 1) { const q = quFalla(v, p); s += sello(K, 170, 168, 200, !q, q ? `${q[0]}: entran ${r1(q[1])}, salen ${r1(q[2])}` : 'cuadran C, H y O'); }
      return s + riel(K, quR(p, 0), 'O₂ que entra', `${o}`) + riel(K, quR(p, 1), 'CO₂ que sale', `${c}`) + riel(K, quR(p, 2), 'H₂O que sale', `${h}`);
    },
  });

  // El esquema de una reacción: cuántas sustancias entran, cuántas salen y qué pasa con el calor. Al comprobar dice la clase.
  const ES = { r: { x0: 150, w: 100, y: 176, min: 1, max: 3 }, p: { x0: 150, w: 100, y: 206, min: 1, max: 3 }, qy: q => 86 - q * 38 };
  const esClase = v => (v.r > 1 && v.p === 1 ? 'síntesis' : v.r === 1 && v.p > 1 ? 'descomposición' : 'ni síntesis ni descomposición');
  const esCalor = v => (v.q > 0 ? 'exotérmica' : v.q < 0 ? 'endotérmica' : 'sin cambio de calor');
  XG.tacto('reacciones-esquema-clase', {
    guia: G('Con las fichas de abajo pon cuántas sustancias entran y salen; con la del termómetro, el calor.'),
    pie: 'Arma el esquema de la reacción.', alto: () => 228, vive: true,
    ini: () => ({ r: 1, p: 1, q: 0 }),
    asas: () => [asaH('r', ES.r), asaH('p', ES.p), { k: 'q', min: -1, max: 1, paso: 1, cara: XG.asa.v, en: v => [304, ES.qy(v.q)], de: (x, y) => (86 - y) / 38 }],
    ok: (v, p) => v.r === p.r && v.p === p.p && v.q === p.q,
    sol: p => ({ r: p.r, p: p.p, q: p.q }), texto: p => `${esClase(p)}, ${esCalor(p)}`,
    dib(v, K, p, f, mem) {
      const nr = R(v.r), np = R(v.p), caja = (x, n) => Array.from({ length: n }, (_, i) => K.r(x, 86 - n * 17 + i * 34 - 13 + 17, 70, 26, 'fa', 6)).join('');
      let s = K.t(53, 16, 'entran', 's tm') + K.t(193, 16, 'salen', 's tm') + caja(18, nr) + caja(158, np) + K.ar(96, 86, 150, 86, 'gr')
        + K.r(296, 30, 16, 112, 'fc', 8) + K.c(304, 148, 12, v.q > 0 ? 'ff' : v.q < 0 ? 'fa' : 'fc') + K.l(304, 142, 304, ES.qy(v.q), v.q > 0 ? 'lf gr' : 'la gr')
        + K.t(284, 52, 'libera', 's tm', 'end') + K.t(284, 128, 'absorbe', 's tm', 'end') + K.t(304, 20, 'calor', 's tm');
      if (v.q && f <= 0) for (let i = 0; i < 3; i++) { const u = ((mem.reloj || 0) * 0.6 + i / 3) % 1; s += K.arc(304, 148, 16 + u * 14, 200, 340, v.q > 0 ? 'lf' : 'la'); }
      s += riel(K, ES.r, 'entran', `${nr}`) + riel(K, ES.p, 'salen', `${np}`);
      if (f > 0) s += K.f(f, sello(K, 130, 150, 236, v.r === p.r && v.p === p.p && v.q === p.q, `${esClase(v) === esClase({ r: 2, p: 2 }) ? 'otra clase' : esClase(v)} · ${v.q ? esCalor(v) : 'sin calor'}`));
      return s;
    },
    aviso: (v, p) => (v.r !== p.r || v.p !== p.p ? 'Cuenta las sustancias, no las moléculas: ¿cuántas distintas había antes y cuántas distintas hay después?'
      : 'Fíjate en lo que se siente alrededor: si se calienta, la reacción soltó calor; si se enfría, lo tomó de su entorno.'),
    bien: (v, p) => `${p.r === 1 ? 'Una sola sustancia da varias' : 'Varias sustancias dan una sola'}: ${esClase(p)}. Y como ${p.q > 0 ? 'calienta lo que la rodea, es exotérmica' : 'enfría lo que la rodea, es endotérmica'}.`,
  });

  // En movimiento: la balanza después de la reacción. Se lleva la aguja a lo que marcará y, al soltarla, la reacción ocurre.
  // Tres casos: el gas que se escapa, el frasco tapado y el clavo que gana oxígeno del aire.
  const BD = { x: (t, g) => 30 + (g - t.min) / (t.max - t.min) * 280, y: 174 };
  XG.suelta('reacciones-balanza-despues', {
    guia: G('Lleva la aguja a lo que marcará la balanza al final y suéltala: la reacción ocurre.'),
    alto: 204, ms: 2000, pie: 'Lleva la aguja y suéltala.',
    asa: t => ({ min: t.min, max: t.max, paso: 1, ini: t.min, cara: XG.asa.h, en: x => [BD.x(t, x), BD.y], de: px => t.min + (px - 30) / 280 * (t.max - t.min) }),
    meta: t => t.antes + t.cambia,
    dib(t, x, K, p, f) {
      const real = t.antes + t.cambia * f, fin = t.antes + t.cambia;
      let s = K.r(96, 112, 148, 14, 'fz', 4) + K.r(130, 126, 80, 22, 'fc', 4) + K.t(170, 142, f > 0 ? `${r1(real)} g` : `${t.antes} g`, 's ta')
        + K.t(170, 18, t.nom, 's tm');
      if (t.clavo) s += K.r(120, 100, 100, 7, f > 0.3 ? 'ff' : 'fz', 3) + K.p([[220, 100], [232, 103.5], [220, 107]], f > 0.3 ? 'ff' : 'fz') + (f > 0 ? Array.from({ length: 4 }, (_, i) => mol(K, 130 + i * 28, 40 + f * 44 + (i % 2) * 8, [['O', 2]], 0.7, false)).join('') : '');
      else {
        s += K.p([[140, 112], [200, 112], [196, 44], [144, 44]], 'fc') + K.r(144, 70, 52, 42, 'fa', 2) + (t.tapa ? K.r(138, 34, 64, 11, 'fz', 3) : '');
        if (f > 0) for (let i = 0; i < 5; i++) { const u = (f * 1.6 + i / 5) % 1, y = 108 - u * (t.tapa ? 56 : 96); s += K.c(152 + i * 9, t.tapa ? Math.max(50, y) : y, 3, 'fn'); }
      }
      for (let g = t.min; g <= t.max; g++) s += K.l(BD.x(t, g), BD.y - (g % 5 ? 3 : 6), BD.x(t, g), BD.y + (g % 5 ? 3 : 6), 'lm') + (g % 5 ? '' : K.t(BD.x(t, g), BD.y + 22, g, 's tm'));
      s += K.l(30, BD.y, 310, BD.y, 'lm');
      if (f > 0) s += K.p([[BD.x(t, x), BD.y - 6], [BD.x(t, x) - 7, BD.y - 20], [BD.x(t, x) + 7, BD.y - 20]], f >= 1 ? (x === fin ? 'fo' : 'ff') : 'fa') + (f >= 1 && x !== fin ? K.p([[BD.x(t, fin), BD.y - 6], [BD.x(t, fin) - 7, BD.y - 20], [BD.x(t, fin) + 7, BD.y - 20]], 'fo') : '');
      return s;
    },
    falla: (t, x) => `La balanza marcó ${t.antes + t.cambia} g, no ${x} g: ${t.tapa ? 'con la tapa puesta el gas no puede salir y sigue pesando adentro' : t.cambia < 0 ? 'el gas que se escapa se lleva su masa' : 'el oxígeno del aire que se le une también pesa'}.`,
    cuenta: t => (t.cambia ? `$${t.antes} ${t.cambia < 0 ? '-' : '+'} ${Math.abs(t.cambia)} = ${t.antes + t.cambia}$ g` : `$${t.antes}$ g: nada entra ni sale`),
  });

  // ══ icf-cn-reacciones-2 · Estequiometría ══

  // La masa molar en la balanza: a un lado, un mol de la sustancia; al otro, las pesas que el estudiante pone. Tiene seguro:
  // solo al comprobar se suelta y se ve si se quedó corta o larga. El error típico es contar un átomo de cada clase.
  const MM = { x0: 60, w: 232, y: 202 };
  const mmM = p => p.at.reduce((s, [el, n]) => s + n * p.m[el], 0);
  const mmR = p => ({ ...MM, min: p.min, max: p.max, marca: 10 });
  XG.tacto('reacciones-masa-molar', {
    guia: G('Mueve la ficha para poner pesas: tienen que pesar lo mismo que un mol.'),
    pie: 'Pon las pesas que equilibran un mol.', alto: () => 226,
    ini: p => ({ g: p.min }),
    asas: p => [asaH('g', mmR(p))],
    ok: (v, p) => v.g === mmM(p),
    sol: p => ({ g: mmM(p) }), texto: p => `${mmM(p)} g por mol`,
    dib(v, K, p, f) {
      const M = mmM(p), ang = f > 0 ? tope((M - v.g) / 6, -1, 1) * 8 * f : 0, dec = Math.floor(v.g / 10), uni = R(v.g - dec * 10);
      const izq = K.l(-56, 50, 56, 50, 'gr') + K.p([[-22, 50], [22, 50], [14, 6], [-14, 6]], 'fc') + mol(K, 0, 30, p.at, 0.8, false) + K.t(0, 66, `1 mol de ${p.nom}`, 's tm');
      let der = K.l(-56, 50, 56, 50, 'gr');
      for (let i = 0; i < dec; i++) der += K.r(-50 + (i % 4) * 22, 36 - Math.floor(i / 4) * 16, 20, 14, 'fz', 2);
      for (let i = 0; i < uni; i++) der += K.c(42, 44 - i * 5, 2.4, 'fk');
      let s = balanza(K, 170, 44, 96, ang, izq, der, 112) + K.t(14, 16, p.f, 'b', 'start') + K.t(326, 16, Object.keys(p.m).map(el => `${el} = ${p.m[el]}`).join(' · '), 's tg', 'end');
      if (f <= 0) s += K.t(170, 36, 'con seguro', 's tm');
      if (f >= 1) s += sello(K, 170, 176, 150, v.g === M, v.g === M ? 'nivelada' : v.g < M ? 'faltan pesas' : 'sobran pesas');
      return s + riel(K, mmR(p), 'pesas', `${R(v.g)} g`);
    },
    aviso(v, p) {
      const uno = p.at.reduce((s, [el]) => s + p.m[el], 0);
      return v.g === uno ? 'Sumaste un átomo de cada clase. El subíndice dice cuántos hay de cada uno: cada átomo aporta su masa.' : `${v.g < mmM(p) ? 'Faltan' : 'Sobran'} pesas. Lee la fórmula átomo por átomo: multiplica la masa de cada uno por su subíndice y suma.`;
    },
    bien: (v, p) => `${p.at.map(([el, n]) => `${n} × ${p.m[el]}`).join(' + ')} = ${mmM(p)} g: eso pesa un mol de ${p.nom}.`,
  });

  // La cuchara de moles: del frasco se sacan «paquetes» de un mol. Se arma cuánto pesa un paquete y cuántos caben, y se lanza:
  // la cuchara saca los paquetes y la balanza dice qué quedó. Cadena de dos pasos: masa molar y luego dividir.
  const GM = { m: p => ({ x0: 116, w: 150, y: 190, min: p.mmin, max: p.mmax, marca: 10 }), n: p => ({ x0: 116, w: 150, y: 220, min: 1, max: p.nmax }) };
  XG.ensayo('reacciones-gramos-moles', {
    guia: G('Pon cuánto pesa un mol y cuántos moles hay en el frasco, y toca ▶: la cuchara los saca.'),
    pie: 'Arma el paquete de un mol y cuántos caben.', alto: () => 242, ms: 2200, intentos: 3,
    lanza: () => [312, 204],
    ini: p => ({ mm: p.mmin, n: 1 }),
    asas: p => [asaH('mm', GM.m(p)), asaH('n', GM.n(p))],
    logra: (v, p) => v.mm === mmM(p) && v.n * v.mm === p.g,
    resultado: (v, p) => (v.mm !== mmM(p) ? `Un paquete de ${r1(v.mm)} g no es un mol de ${p.nom}: sacaste ${r1(v.n * v.mm)} g y no dice nada.`
      : v.n * v.mm === p.g ? `Salieron ${v.n} paquetes de un mol y el frasco quedó vacío.` : `El paquete está bien, pero ${v.n * v.mm > p.g ? 'el frasco no alcanzó para tantos' : `quedaron ${p.g - v.n * v.mm} g en el frasco`}.`),
    sol: p => ({ mm: mmM(p), n: p.g / mmM(p) }), texto: p => `${p.g} g ÷ ${mmM(p)} g = ${p.g / mmM(p)} moles`,
    aviso: (v, p) => (v.mm !== mmM(p) ? 'Primero el paquete: suma las masas de todos los átomos de la fórmula, cada una por su subíndice.' : 'El paquete ya está bien. Ahora mira cuántos de esos paquetes caben en los gramos del frasco.'),
    bien: (v, p) => `${p.at.map(([el, n]) => `${n > 1 ? `${n} × ` : ''}${p.m[el]}`).join(' + ')} = ${mmM(p)} g por mol; ${p.g} ÷ ${mmM(p)} = ${p.g / mmM(p)} moles.`,
    lee: (v, p) => `$${r1(v.n)} \\times ${r1(v.mm)} = ${r1(v.n * v.mm)}\\ \\text{g}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), sac = t > 0 ? Math.min(n, Math.floor(t * n + 1e-6)) : 0, queda = Math.max(0, p.g - sac * v.mm), niv = 70 * queda / p.g;
      let s = K.t(14, 16, p.f, 'b', 'start') + K.t(326, 16, Object.keys(p.m).map(el => `${el} = ${p.m[el]}`).join(' · '), 's tg', 'end')
        + K.r(22, 44, 76, 84, 'fc', 6) + K.r(26, 124 - niv, 68, niv, 'fz', 3) + K.r(16, 34, 88, 12, 'fz', 4) + K.t(60, 70, p.nom, 's tm')
        + K.r(12, 130, 96, 12, 'fz', 4) + K.r(30, 144, 60, 20, 'fc', 4) + K.t(60, 159, `${t > 0 ? r1(queda) : p.g} g`, 's ta');
      for (let i = 0; i < n; i++) { const lleno = i < sac, x = 126 + (i % 4) * 50, y = 52 + Math.floor(i / 4) * 54; s += K.p([[x, y], [x + 40, y], [x + 34, y + 34], [x + 6, y + 34]], 'fc') + (lleno ? K.p([[x + 3, y + 14], [x + 37, y + 14], [x + 34, y + 34], [x + 6, y + 34]], 'fz') + K.t(x + 20, y + 48, `${r1(v.mm)} g`, 's tm') : ''); }
      mem.rastros.forEach((q, j) => { s += K.t(326, 34 + j * 13, `${q.v.n} de ${q.v.mm} g ✗`, 's tm rastro', 'end'); });
      if (t >= 1) s += sello(K, 60, 180, 100, v.mm === mmM(p) && v.n * v.mm === p.g, queda > 0 ? 'sobra' : v.n * v.mm > p.g ? 'no alcanzó' : 'vacío');
      return s + riel(K, GM.m(p), 'gramos de 1 mol', `${R(v.mm)} g`) + riel(K, GM.n(p), 'moles', `${n}`);
    },
  });

  // La receta repetida: hay una cantidad de un reactivo y la ecuación balanceada. Se suben las barras del otro reactivo y del
  // producto. Al comprobar, las barras se parten en recetas completas.
  const RO = { base: 190, u: 8.4, x: [62, 170, 278] };
  const roV = p => p.hay / p.co[0];
  XG.tacto('reacciones-receta-oxido', {
    guia: G('Sube las dos barras: lo que se gasta del otro reactivo y lo que se forma.'),
    pie: 'Sube las dos barras.', alto: () => 228,
    ini: () => ({ o: 0, x: 0 }),
    asas: p => ['o', 'x'].map((k, i) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RO.x[i + 1], RO.base - v[k] * RO.u], de: (x, y) => (RO.base - y) / RO.u })),
    ok: (v, p) => v.o === roV(p) * p.co[1] && v.x === roV(p) * p.co[2],
    sol: p => ({ o: roV(p) * p.co[1], x: roV(p) * p.co[2] }), texto: p => `${roV(p) * p.co[1]} moles de ${p.nom[1]} y ${roV(p) * p.co[2]} de ${p.nom[2]}`,
    dib(v, K, p, f) {
      const vals = [p.hay, v.o, v.x], k = roV(p);
      let s = K.r(60, 6, 220, 26, 'fc', 6) + K.t(170, 24, p.eq, 'b') + K.l(16, RO.base, 324, RO.base, 'lm') + K.t(116, 120, '+', 'b tm') + K.ar(206, 116, 240, 116, 'lm');
      vals.forEach((x, i) => {
        const h = x * RO.u, cx = RO.x[i];
        s += K.r(cx - 24, RO.base - h, 48, h, i ? 'fa' : 'fz', 2) + K.t(cx, RO.base + 16, p.nom[i], 's') + K.t(cx, RO.base + 30, `${r1(x)} mol`, `s ${i ? 'ta' : 'tm'}`);
        if (f > 0) { let g = ''; for (let j = 1; j * p.co[i] <= x + 1e-9; j++) g += K.l(cx - 28, RO.base - j * p.co[i] * RO.u, cx + 28, RO.base - j * p.co[i] * RO.u, i && x !== k * p.co[i] ? 'lf d' : 'lo d'); s += K.f(f, g); }
      });
      if (f >= 1) s += K.t(16, 50, `${k} recetas completas`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => (v.o === p.co[1] && v.x === p.co[2] ? `Esa es la receta una sola vez. Con ${p.hay} moles de ${p.nom[0]} la receta se repite: todo crece las mismas veces.`
      : v.o === p.hay || v.x === p.hay ? 'No van de uno a uno: los coeficientes de la ecuación dicen cuánto de cada uno por receta.' : `Mira cuántas veces cabe la receta en el ${p.nom[0]} que hay y repite los otros dos coeficientes ese mismo número de veces.`),
    bien: (v, p) => `${p.hay} ÷ ${p.co[0]} = ${roV(p)} recetas: ${roV(p)} × ${p.co[1]} = ${v.o} de ${p.nom[1]} y ${roV(p)} × ${p.co[2]} = ${v.x} de ${p.nom[2]}.`,
  });

  // Los tanques del reactor: hay dos reactivos y una receta. Se predice cuánto producto sale y cuánto sobra de cada uno, y se
  // enciende: los tanques bajan de verdad. Una corrida fallida muestra cuál tanque se vació, pero no las cifras.
  const LT = { base: 150, u: 7.4, x: [44, 124, 262], r: (p, i) => ({ x0: 104, w: 160, y: 182 + i * 25, min: 0, max: [p.pmax, p.hay[0], p.hay[1]][i] }) };
  const ltReal = p => { const k = Math.min(Math.floor(p.hay[0] / p.co[0]), Math.floor(p.hay[1] / p.co[1])); return { k, x: k * p.co[2], a: p.hay[0] - k * p.co[0], b: p.hay[1] - k * p.co[1] }; };
  XG.ensayo('reacciones-limite-tanques', {
    guia: G('Predice cuánto producto sale y cuánto sobra de cada reactivo, y toca ▶ para encender el reactor.'),
    pie: 'Predice y enciende el reactor.', alto: () => 250, ms: 2400, intentos: 3,
    lanza: () => [312, 207],
    ini: () => ({ x: 0, a: 0, b: 0 }),
    asas: p => ['x', 'a', 'b'].map((k, i) => asaH(k, LT.r(p, i))),
    logra: (v, p) => { const q = ltReal(p); return v.x === q.x && v.a === q.a && v.b === q.b; },
    resultado(v, p) {
      const q = ltReal(p), mal = [v.x !== q.x && 'el producto', v.a !== q.a && `lo que sobra de ${p.nom[0]}`, v.b !== q.b && `lo que sobra de ${p.nom[1]}`].filter(Boolean);
      return mal.length ? `No coincidió ${mal.join(' ni ')}. Mira cuál tanque se vació.` : `Se acabó el ${q.a ? p.nom[1] : p.nom[0]}: ese era el reactivo límite.`;
    },
    sol: p => { const q = ltReal(p); return { x: q.x, a: q.a, b: q.b }; },
    texto: p => { const q = ltReal(p); return `${q.x} de ${p.nom[2]}; sobran ${q.a} de ${p.nom[0]} y ${q.b} de ${p.nom[1]}`; },
    aviso: (v, p) => (v.x === Math.floor(p.hay[1] / p.co[1]) * p.co[2] && ltReal(p).x !== v.x ? 'El que tiene menos moles no siempre es el que limita: divide lo que hay de cada uno entre lo que pide la receta.'
      : 'Averigua cuántas recetas permite cada reactivo por separado. El que permite menos manda; del otro sobra lo que no se usó.'),
    bien(v, p) { const q = ltReal(p); return `${p.nom[0]} alcanza para ${p.hay[0] / p.co[0]} recetas y ${p.nom[1]} para ${p.hay[1] / p.co[1]}: se hacen ${q.k}. Salen ${q.k} × ${p.co[2]} = ${q.x} y sobran ${q.a} y ${q.b}.`; },
    dib(v, K, p, t, mem) {
      const q = ltReal(p), niv = [p.hay[0] - (p.hay[0] - q.a) * t, p.hay[1] - (p.hay[1] - q.b) * t, q.x * t], pred = [v.a, v.b, v.x], cap = [p.hay[0], p.hay[1], p.pmax], bien = [v.a === q.a, v.b === q.b, v.x === q.x];
      let s = K.r(60, 2, 220, 24, 'fc', 6) + K.t(170, 19, p.eq, 'b');
      [0, 1, 2].forEach(i => {
        const x = LT.x[i], H = cap[i] * LT.u;
        s += K.r(x - 22, LT.base - H, 44, H, 'fc', 4) + K.r(x - 20, LT.base - niv[i] * LT.u, 40, niv[i] * LT.u, i === 2 ? 'fg' : 'fa', 2) + K.t(x, LT.base + 15, p.nom[i], 's')
          + (i < 2 ? K.t(x, LT.base - H - 6, `hay ${p.hay[i]}`, 's tm') : '');
        const y = LT.base - pred[i] * LT.u;
        s += K.p([[x + 24, y], [x + 34, y - 6], [x + 34, y + 6]], t >= 1 ? (bien[i] ? 'fo' : 'ff') : 'fG');
        mem.rastros.forEach(z => { const yz = LT.base - [z.v.a, z.v.b, z.v.x][i] * LT.u; s += K.p([[x - 24, yz], [x - 32, yz - 5], [x - 32, yz + 5]], 'fM rastro'); });
      });
      s += K.r(176, 96, 44, 54, 'fz', 6) + K.t(198, 128, t > 0 && t < 1 ? '···' : '', 's tc') + K.ar(148, 124, 174, 124, 'lm') + K.ar(222, 124, 238, 124, 'lm');
      return s + riel(K, LT.r(p, 0), `sale ${p.nom[2]}`, `${R(v.x)}`) + riel(K, LT.r(p, 1), `sobra ${p.nom[0]}`, `${R(v.a)}`) + riel(K, LT.r(p, 2), `sobra ${p.nom[1]}`, `${R(v.b)}`);
    },
  });

  // La electrólisis: se parte agua con corriente y salen dos gases. Tres fichas en cadena: gramos a moles, la receta, y de moles a
  // gramos de cada gas. Al comprobar, los tubos se llenan (dos volúmenes de H₂ por uno de O₂) y se ve si la masa cuadra.
  const EL = { n: p => ({ x0: 118, w: 150, y: 176, min: 0, max: p.nmax }), o: p => ({ x0: 118, w: 150, y: 202, min: 0, max: p.gmax, paso: p.paso, marca: p.paso * 5 }), h: p => ({ x0: 118, w: 150, y: 228, min: 0, max: p.gmax, paso: p.paso, marca: p.paso * 5 }) };
  const elSol = p => { const n = p.g / p.mm; return { n, o: n / 2 * 2 * p.m.O, h: n * 2 * p.m.H }; };
  XG.tacto('reacciones-electrolisis-gramos', {
    guia: G('Tres fichas: los moles de agua, los gramos de oxígeno y los gramos de hidrógeno que salen.'),
    pie: 'Arma la cadena de gramos a gramos.', alto: () => 248, vive: true,
    ini: () => ({ n: 0, o: 0, h: 0 }),
    asas: p => ['n', 'o', 'h'].map(k => asaH(k, EL[k](p))),
    ok: (v, p) => { const s = elSol(p); return v.n === s.n && v.o === s.o && v.h === s.h; },
    sol: p => elSol(p), texto: p => { const s = elSol(p); return `${s.n} moles de agua dan ${s.o} g de O₂ y ${s.h} g de H₂`; },
    dib(v, K, p, f, mem) {
      const suma = v.o + v.h;
      let s = K.r(60, 2, 220, 24, 'fc', 6) + K.t(170, 19, p.eq, 'b') + K.t(14, 44, `${p.g} g de agua`, 's ta', 'start') + K.t(14, 60, `H = ${p.m.H} · O = ${p.m.O}`, 's tg', 'start')
        + K.r(120, 110, 150, 40, 'fa', 6) + K.r(150, 40, 26, 92, 'fc', 4) + K.r(214, 40, 26, 92, 'fc', 4) + K.r(150, 40 + 80 * f, 26, 92 - 80 * f, 'fa', 2) + K.r(214, 40 + 40 * f, 26, 92 - 40 * f, 'fa', 2)
        + K.t(163, 36, 'H₂', 's tm') + K.t(227, 36, 'O₂', 's tm') + K.l(163, 132, 163, 146, 'gr') + K.l(227, 132, 227, 146, 'gr') + K.t(163, 162, '−', 's tm') + K.t(227, 162, '+', 's tm');
      if (f < 1) s += burbujas(K, 163, 128, 60, mem.reloj, 4) + burbujas(K, 227, 128, 60, (mem.reloj || 0) + 0.4, 2);
      if (f > 0) s += K.f(f, sello(K, 290, 84, 84, suma === p.g, `${r1(suma)} g`) + K.t(290, 62, 'gases:', 's tm') + K.t(290, 106, `agua: ${p.g} g`, 's tm'));
      return s + riel(K, EL.n(p), 'moles de agua', `${r1(v.n)}`) + riel(K, EL.o(p), 'gramos de O₂', `${r1(v.o)} g`) + riel(K, EL.h(p), 'gramos de H₂', `${r1(v.h)} g`);
    },
    aviso(v, p) {
      const s = elSol(p);
      if (v.n !== s.n) return 'Empieza por el agua: pasa sus gramos a moles dividiendo entre lo que pesa un mol de agua.';
      if (v.o + v.h !== p.g) return `Tus dos gases suman ${r1(v.o + v.h)} g y el agua pesaba ${p.g} g: la masa se conserva. Revisa la receta en moles y luego multiplica.`;
      return 'La suma cuadra, pero el reparto no: la receta da tantos moles de H₂ como de agua y la mitad de O₂, y cada gas tiene su propia masa molar.';
    },
    bien(v, p) { const s = elSol(p); return `${p.g} ÷ ${p.mm} = ${s.n} moles de agua; salen ${s.n} de H₂ (${s.n} × ${2 * p.m.H} = ${s.h} g) y ${s.n / 2} de O₂ (${s.n / 2} × ${2 * p.m.O} = ${s.o} g).`; },
  });

  // El medidor de rendimiento: primero hay que saber cuánto prometía la receta (moles por masa molar) y luego comparar con lo
  // que salió. Se gira la aguja; al comprobar aparece la barra de lo esperado junto a la de lo obtenido.
  const RM = { cx: 170, cy: 132, r: 92 };
  const rmEn = x => { const a = (180 - x * 1.8) * Math.PI / 180; return [RM.cx + RM.r * Math.cos(a), RM.cy - RM.r * Math.sin(a)]; };
  const rmDe = (x, y) => { let a = Math.atan2(RM.cy - y, x - RM.cx) * 180 / Math.PI; if (a < 0) a = x < RM.cx ? 180 : 0; return (180 - a) / 1.8; };
  const rmEsp = p => p.mol * p.mm;
  XG.tacto('reacciones-rendimiento-medidor', {
    guia: G('Gira la aguja del medidor hasta el rendimiento de la reacción.', 'turn'),
    pie: 'Gira la aguja hasta el rendimiento.', alto: () => 222,
    ini: () => ({ r: 0 }),
    asas: () => [{ k: 'r', min: 0, max: 100, paso: 5, cara: XG.asa.punto, en: v => rmEn(v.r), de: (x, y) => rmDe(x, y) }],
    ok: (v, p) => v.r === p.sale / rmEsp(p) * 100,
    sol: p => ({ r: p.sale / rmEsp(p) * 100 }), texto: p => `${p.sale} ÷ ${rmEsp(p)} = ${p.sale / rmEsp(p) * 100} %`,
    dib(v, K, p, f) {
      const [nx, ny] = rmEn(v.r), u = 1.3;
      let s = K.t(14, 16, p.eq, 'b', 'start') + K.t(326, 16, p.masas, 's tg', 'end') + K.arc(RM.cx, RM.cy, RM.r, 0, 180, 'lm gr');
      for (let q = 0; q <= 100; q += 10) { const [x, y] = rmEn(q), [tx, ty] = [RM.cx + (x - RM.cx) * 0.8, RM.cy + (y - RM.cy) * 0.8]; s += K.l(x, y, RM.cx + (x - RM.cx) * 0.92, RM.cy + (y - RM.cy) * 0.92, 'lm') + (q % 20 ? '' : K.t(tx, ty + 4, q, 's tm')); }
      s += K.l(RM.cx, RM.cy, RM.cx + (nx - RM.cx) * 0.86, RM.cy + (ny - RM.cy) * 0.86, 'la gr') + K.c(RM.cx, RM.cy, 5, 'fk') + K.t(RM.cx, RM.cy - 22, `${R(v.r)} %`, 'b ta')
        + K.t(14, 172, 'salió', 's tm', 'start') + K.r(76, 162, p.sale * u, 13, 'fg', 2) + K.t(82 + p.sale * u, 173, `${p.sale} g`, 's', 'start');
      s += K.t(14, 198, 'esperado', 's tm', 'start') + (f > 0 ? K.f(f, K.r(76, 188, rmEsp(p) * u, 13, 'fn', 2) + K.r(76, 188, rmEsp(p) * u * v.r / 100, 13, v.r === p.sale / rmEsp(p) * 100 ? 'fo' : 'ff', 2) + K.t(82 + rmEsp(p) * u, 199, `${rmEsp(p)} g`, 's', 'start')) : K.t(82, 199, '?', 's tm', 'start'));
      return s;
    },
    aviso: (v, p) => (v.r > p.sale / rmEsp(p) * 100 ? 'Te quedó muy alto. El rendimiento compara lo que salió con lo que la receta prometía: calcula primero esos gramos esperados.'
      : 'Te quedó bajo. Primero pasa los moles de producto que promete la receta a gramos, y luego mira qué parte de eso salió.'),
    bien: (v, p) => `Se esperaban ${p.mol} × ${p.mm} = ${rmEsp(p)} g. Salieron ${p.sale}: ${p.sale} ÷ ${rmEsp(p)} = ${p.sale / rmEsp(p)}, o sea ${p.sale / rmEsp(p) * 100} %.`,
  });

  // En movimiento: la mesa de la receta. Hay moléculas de dos reactivos; se lleva el contador a cuánto producto saldrá y, al
  // soltarlo, la receta se repite hasta que uno se acaba. Lo que sobra queda a la vista.
  const LR = { x: n => 40 + n * 21, y: 184 };
  const lrK = t => Math.min(Math.floor(t.hay[0] / t.co[0]), Math.floor(t.hay[1] / t.co[1]));
  XG.suelta('reacciones-llena-receta', {
    guia: G('Lleva el contador a las moléculas de producto que saldrán y suéltalo: la receta corre.'),
    alto: 214, ms: 2200, pie: 'Lleva el contador y suéltalo.',
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LR.x(x), LR.y], de: px => (px - 40) / 21 }),
    meta: t => lrK(t) * t.co[2],
    dib(t, x, K, p, f) {
      const k = lrK(t), ya = f > 0 ? Math.min(k, Math.floor(f * k + 1e-6) + (f >= 1 ? 0 : 0)) : 0, meta = k * t.co[2];
      let s = K.r(70, 2, 200, 24, 'fc', 6) + K.t(170, 19, t.eq, 'b');
      [0, 1].forEach(i => {
        s += K.t(12, 52 + i * 44, t.nom[i], 's', 'start');
        for (let j = 0; j < t.hay[i]; j++) { const usado = j < ya * t.co[i]; s += `<g${usado ? ' opacity="0.22"' : ''}>${mol(K, 62 + j * 23, 48 + i * 44, t.at[i], 0.72, false)}</g>`; }
        if (f >= 1 && t.hay[i] - k * t.co[i] > 0) s += K.t(330, 68 + i * 44, `sobran ${t.hay[i] - k * t.co[i]}`, 's tf', 'end');
      });
      s += K.l(12, 121, 328, 121, 'ls') + K.t(12, 140, t.nom[2], 's', 'start');
      for (let j = 0; j < ya * t.co[2]; j++) s += mol(K, 62 + j * 23, 136, t.at[2], 0.72, false);
      s += K.l(40, LR.y, 292, LR.y, 'lm');
      for (let n = 0; n <= 12; n++) s += K.l(LR.x(n), LR.y - 3, LR.x(n), LR.y + 3, 'lm') + (n % 2 ? '' : K.t(LR.x(n), LR.y + 20, n, 's tm'));
      if (f > 0) s += K.c(LR.x(x), LR.y, 9, f >= 1 ? (x === meta ? 'fo' : 'ff') : 'fa') + K.t(LR.x(x), LR.y - 14, x, 's');
      return s;
    },
    falla: (t, x) => `Salieron ${lrK(t) * t.co[2]} de ${t.nom[2]}, no ${x}: mira cuál reactivo se acabó primero y cuántas recetas alcanzó a dar.`,
    cuenta: t => `$${t.hay[0]} \\div ${t.co[0]} = ${r1(t.hay[0] / t.co[0])}$ y $${t.hay[1]} \\div ${t.co[1]} = ${r1(t.hay[1] / t.co[1])}$: ${lrK(t)} recetas, $${lrK(t)} \\cdot ${t.co[2]} = ${lrK(t) * t.co[2]}$`,
  });

  // ══ icf-cn-reacciones-3 · Ácidos, bases y pH ══

  // Los tubos con indicador: cada muestra tomó un color con el repollo morado o con el tornasol. Se sube la ficha de cada tubo
  // hasta ácida, neutra o básica. Al comprobar se ve qué ion manda en cada tubo.
  const RT = { x: (i, n) => 88 + i * (212 / (n - 1 || 1)), y: v => 226 - v * 27 };
  const COL = { rojo: 'ff', verde: 'fo', morado: 'fv', azul: 'fa' };
  XG.tacto('reacciones-repollo-tubos', {
    guia: G('Sube la ficha de cada tubo hasta el renglón que le toca: ácida, neutra o básica.'),
    pie: 'Sube la ficha de cada tubo.', alto: () => 246, vive: true,
    ini: p => Object.fromEntries(p.tubos.map((_, i) => [`t${i}`, 0])),
    asas: p => p.tubos.map((_, i) => ({ k: `t${i}`, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [RT.x(i, p.tubos.length), RT.y(v[`t${i}`])], de: (x, y) => (226 - y) / 27 })),
    ok: (v, p) => p.tubos.every((t, i) => v[`t${i}`] === t.z + 1),
    sol: p => Object.fromEntries(p.tubos.map((t, i) => [`t${i}`, t.z + 1])),
    texto: p => p.tubos.map((t, i) => `tubo ${i + 1}: ${['ácida', 'neutra', 'básica'][t.z]}`).join(', '),
    dib(v, K, p, f, mem) {
      const n = p.tubos.length;
      let s = '';
      ['ácida', 'neutra', 'básica'].forEach((z, j) => { s += K.l(58, RT.y(j + 1), 332, RT.y(j + 1), 'ls') + K.t(8, RT.y(j + 1) + 4, z, 's tm', 'start'); });
      p.tubos.forEach((t, i) => {
        const x = RT.x(i, n), bien = v[`t${i}`] === t.z + 1;
        s += K.t(x, 12, t.ind, 's tm') + K.r(x - 13, 18, 26, 84, 'fc', 12) + K.r(x - 11, 44 + Math.sin((mem.reloj || 0) * 2 + i) * 1.2, 22, 56, COL[t.col] || 'fc', 10) + K.t(x, 118, t.col, 's') + K.l(x, 124, x, 226, 'lr');
        if (f > 0) s += K.f(f, K.t(x, 36, ['H⁺', 'H⁺=OH⁻', 'OH⁻'][t.z], 's') + K.c(x, RT.y(v[`t${i}`]), 16, bien ? 'bien' : 'mal'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.tubos.findIndex((t, j) => v[`t${j}`] !== t.z + 1), t = p.tubos[Math.max(0, i)];
      if (v[`t${Math.max(0, i)}`] === 0) return `Falta el tubo ${Math.max(0, i) + 1}: súbelo al renglón que le corresponde por su color.`;
      return /tornasol/.test(t.ind) ? 'El tornasol no usa los mismos colores del repollo: solo tiene dos, uno para los ácidos y otro para las bases.'
        : `Revisa el tubo ${i + 1}: el repollo morado conserva su color solo en lo neutro; con un ácido se va hacia un lado y con una base hacia el otro.`;
    },
    bien: () => 'Repollo morado: rojo con ácido, morado en lo neutro y verde con base. Tornasol: rojo con ácido y azul con base.',
  });

  // Los dieces de la escala: A está fija. B y C se ponen según cuántas veces más o menos H⁺ tienen. Dos trampas: hacia dónde se
  // corre (más H⁺ es pH más bajo) y que cada paso vale por diez, no por uno.
  const PH = { x: q => 24 + q * 21, y: 112 };
  const escala = (K, y = PH.y) => { let s = K.l(PH.x(0), y, PH.x(14), y, 'gr'); for (let q = 0; q <= 14; q++) s += K.l(PH.x(q), y - 5, PH.x(q), y + 5, q === 7 ? 'gr' : 'lm') + K.t(PH.x(q), y + 20, q, 's tm'); return s; };
  const veces = n => (n === 0 ? 'igual que A' : `${Math.abs(n) > 6 ? 'muchísimas' : mil(10 ** Math.abs(n))} veces ${n > 0 ? 'menos' : 'más'} H⁺`);
  XG.tacto('reacciones-dieces-escala', {
    guia: G('Arrastra B y C sobre la escala de pH hasta donde les toca según sus H⁺.'),
    pie: 'Ubica B y C en la escala.', alto: () => 218,
    ini: p => ({ b: p.a, c: p.a }),
    asas: () => ['b', 'c'].map((k, i) => ({ k, min: 0, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PH.x(v[k]), 156 + i * 36], de: x => (x - 24) / 21 })),
    ok: (v, p) => v.b === p.a + p.kb && v.c === p.a + p.kc,
    sol: p => ({ b: p.a + p.kb, c: p.a + p.kc }), texto: p => `B en pH ${p.a + p.kb} y C en pH ${p.a + p.kc}`,
    dib(v, K, p, f) {
      let s = K.t(14, 18, `A tiene pH ${p.a}`, 's', 'start') + K.t(14, 36, `B: ${veces(p.kb)} que A`, 's ta', 'start') + K.t(14, 54, `C: ${veces(p.kc)} que A`, 's tg', 'start')
        + K.t(PH.x(0), 86, '← más ácido', 's tm', 'start') + K.t(PH.x(14), 86, 'más básico →', 's tm', 'end') + escala(K)
        + K.p([[PH.x(p.a), PH.y - 8], [PH.x(p.a) - 7, PH.y - 20], [PH.x(p.a) + 7, PH.y - 20]], 'fk') + K.t(PH.x(p.a), PH.y - 24, 'A', 's');
      ['b', 'c'].forEach((k, i) => {
        const x = PH.x(v[k]), y = 156 + i * 36, bien = v[k] === p.a + (i ? p.kc : p.kb);
        s += K.l(PH.x(0), y, PH.x(14), y, 'ls') + K.l(x, PH.y + 6, x, y, 'lr') + K.t(x < 290 ? x + 20 : x - 20, y + 4, k.toUpperCase(), `s ${i ? 'tg' : 'ta'}`, x < 290 ? 'start' : 'end');
        if (f > 0) s += K.f(f, K.t(x < 170 ? x + 36 : x - 36, y + 4, veces(R(v[k] - p.a)), `s ${bien ? 'to' : 'tf'}`, x < 170 ? 'start' : 'end'));
      });
      return s;
    },
    aviso(v, p) {
      const mb = v.b !== p.a + p.kb, d = mb ? v.b - p.a : v.c - p.a, k = mb ? p.kb : p.kc, quien = mb ? 'B' : 'C';
      if (d * k < 0 || d === 0) return `${quien} quedó del lado equivocado: tener más H⁺ es ser más ácido, y lo más ácido tiene el pH más bajo.`;
      return `${quien} va hacia ese lado, pero no ahí: cada paso de la escala vale por diez. Cuenta cuántos dieces hay que multiplicar para llegar al número.`;
    },
    bien: (v, p) => `${mil(10 ** Math.abs(p.kb))} son ${Math.abs(p.kb)} dieces: B va ${Math.abs(p.kb)} pasos hacia lo ${p.kb > 0 ? 'básico' : 'ácido'}. ${mil(10 ** Math.abs(p.kc))} son ${Math.abs(p.kc)} dieces: C va ${Math.abs(p.kc)} pasos hacia lo ${p.kc > 0 ? 'básico' : 'ácido'}.`,
  });

  // Diluir no es neutralizar: se predice el pH del jugo tras echarle agua (un paso por cada vez que el volumen se multiplica por
  // diez) y con muchísima agua más. Al lanzar, el medidor sube… y se frena en 7. Dos intentos: la corrida muestra el camino.
  const DL = { ya: 170, yb: 206 };
  const dlPasos = p => Math.round(Math.log10(p.veces));
  const dlPh = (p, t) => (t < 0.45 ? p.ph + dlPasos(p) * t / 0.45 : 7 - (7 - p.ph - dlPasos(p)) * Math.exp(-(t - 0.45) * 11));
  XG.ensayo('reacciones-diluye-limon', {
    guia: G('Pon las dos marcas de pH en la escala y toca ▶ para echar el agua.'),
    pie: 'Predice el pH al diluir y echa el agua.', alto: () => 232, ms: 3000, intentos: 2, vive: true,
    lanza: () => [306, 46],
    ini: p => ({ a: p.ph, b: p.ph }),
    asas: () => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PH.x(v[k]), i ? DL.yb : DL.ya], de: x => (x - 24) / 21 })),
    logra: (v, p) => v.a === p.ph + dlPasos(p) && v.b === 7,
    resultado: (v, p) => { const a = v.a === p.ph + dlPasos(p), b = v.b === 7; return a && b ? 'El medidor pasó por tu primera marca y se frenó en la segunda.' : `El medidor ${a ? 'sí' : 'no'} pasó por tu primera marca y ${b ? 'sí' : 'no'} terminó en la segunda.`; },
    sol: p => ({ a: p.ph + dlPasos(p), b: 7 }), texto: p => `pH ${p.ph + dlPasos(p)} y, con muchísima agua, pH 7`,
    aviso: (v, p) => (v.b > 7 ? 'El agua es neutra: por más que eches, un ácido no se vuelve base. Piensa en qué número se queda.'
      : v.b < 7 ? 'Con muchísima agua casi no quedan H⁺ del jugo en cada sorbo: lo que manda es el agua misma.' : 'Cada vez que el volumen se multiplica por diez, hay diez veces menos H⁺ en cada sorbo: un paso de pH. Cuenta los dieces.'),
    bien: (v, p) => `${mil(p.veces)} veces son ${dlPasos(p)} dieces: de pH ${p.ph} sube a ${p.ph + dlPasos(p)}. Con muchísima agua se acerca a 7 y no lo pasa: el agua no es una base.`,
    dib(v, K, p, t, mem) {
      const ph = t > 0 ? dlPh(p, t) : p.ph, niv = 20 + 46 * Math.min(1, t * 1.4), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1;
      let s = K.t(14, 16, `${p.nom}: pH ${p.ph}`, 's', 'start') + K.p([[30, 30], [110, 30], [102, 104], [38, 104]], 'fc') + K.r(40, 102 - niv + ola, 60, niv - ola, t > 0.45 ? 'fc' : 'fg', 2)
        + K.r(150, 30, 96, 30, 'fz', 6) + K.t(198, 50, t >= 1 ? 'pH casi 7' : `pH ${r1(ph)}`, 's tc');
      if (t > 0 && t < 1) s += K.p([[112, 22], [142, 12], [142, 30]], 'fa') + K.l(112, 24, 96, 50, 'la gr');
      s += escala(K, 128) + K.p([[PH.x(ph), 120], [PH.x(ph) - 7, 106], [PH.x(ph) + 7, 106]], 'fk');
      [['a', DL.ya, `con ${mil(p.veces)} veces el volumen`], ['b', DL.yb, 'con muchísima agua más']].forEach(([k, y, et], i) => {
        const x = PH.x(v[k]), bien = i ? v.b === 7 : v.a === p.ph + dlPasos(p);
        s += K.l(PH.x(0), y, PH.x(14), y, 'ls') + K.t(x < 170 ? PH.x(14) : PH.x(0), y - 8, et, 's tm', x < 170 ? 'end' : 'start');
        mem.rastros.forEach(q => { s += K.c(PH.x(q.v[k]), y, 5, 'fM rastro'); });
        if (t > 0) s += K.c(x, y, 10, t >= 1 ? (bien ? 'fo' : 'ff') : 'fa') + K.t(x, y + 4, R(v[k]), 's');
      });
      return s;
    },
  });

  // El antiácido justo: en el vaso hay H⁺ de más y cada cucharada trae OH⁻. Se ponen las cucharadas y se lanza: cada OH⁻ se
  // empareja con un H⁺ y forman agua. Si sobra de alguno, ese manda. La trampa: cada Mg(OH)₂ suelta dos OH⁻.
  const AN = { r: p => ({ x0: 116, w: 150, y: 198, min: 0, max: p.max }) };
  const anOh = (v, p) => R(v.c) * p.un * p.oh;
  XG.ensayo('reacciones-antiacido-justo', {
    guia: G('Pon las cucharadas de antiácido y toca ▶: cada OH⁻ busca un H⁺.'),
    pie: 'Pon las cucharadas y lánzalas.', alto: () => 226, ms: 2200, intentos: 3,
    lanza: () => [310, 198],
    ini: () => ({ c: 0 }),
    asas: p => [asaH('c', AN.r(p))],
    logra: (v, p) => anOh(v, p) === p.h,
    resultado(v, p) { const d = anOh(v, p) - p.h; return d === 0 ? 'Todos se emparejaron: quedó neutro, solo sal y agua.' : d < 0 ? `Sigue ácido: quedaron ${-d} H⁺ sin pareja.` : `Te pasaste: sobraron ${d} OH⁻ y quedó básico.`; },
    sol: p => ({ c: p.h / (p.un * p.oh) }), texto: p => `${p.h / (p.un * p.oh)} cucharadas`,
    aviso: (v, p) => (v.c * p.un === p.h ? 'Contaste un OH⁻ por cada unidad de antiácido. Mira el subíndice de (OH) en la fórmula: cada unidad suelta más de uno.'
      : 'Neutralizar es emparejar: un OH⁻ por cada H⁺. Averigua cuántos OH⁻ trae una cucharada y cuántas hacen falta para todos los H⁺.'),
    bien: (v, p) => `Cada cucharada trae ${p.un} × ${p.oh} = ${p.un * p.oh} OH⁻. Para ${p.h} H⁺: ${p.h} ÷ ${p.un * p.oh} = ${p.h / (p.un * p.oh)} cucharadas, y no sobra ninguno.`,
    dib(v, K, p, t, mem) {
      const oh = anOh(v, p), par = t > 0 ? Math.floor(Math.min(oh, p.h) * Math.min(1, t * 1.15)) : 0, llegan = t > 0 ? oh : 0;
      let s = K.p([[14, 24], [196, 24], [186, 150], [24, 150]], 'fc') + K.t(105, 16, t >= 1 ? '' : `${p.h} H⁺ de más`, 's tm') + K.t(266, 16, p.f, 's') + K.t(266, 32, `${p.un} por cucharada`, 's tm');
      for (let i = 0; i < p.h; i++) { const x = 40 + (i % 6) * 26, y = 46 + Math.floor(i / 6) * 26; s += i < par ? K.c(x - 4, y, 6, 'fc') + K.c(x + 5, y, 6, 'fc') : K.c(x, y, 8, 'ff') + K.t(x, y + 4, 'H⁺', 's'); }
      for (let i = par; i < llegan; i++) { const j = i - par, x = 212 + (j % 6) * 20, y = 52 + Math.floor(j / 6) * 18; if (j < 36) s += K.c(x, y + (1 - Math.min(1, t * 2)) * -20, 6.5, 'fa'); }
      if (t <= 0) for (let i = 0; i < R(v.c); i++) s += K.r(212 + (i % 5) * 22, 56 + Math.floor(i / 5) * 26, 18, 9, 'fa', 4) + K.l(230 + (i % 5) * 22 - 18, 60 + Math.floor(i / 5) * 26, 204 + (i % 5) * 22, 72 + Math.floor(i / 5) * 26, 'lm');
      mem.rastros.forEach((q, j) => { s += K.t(326, 150 + j * 13, `${q.v.c} cucharadas ✗`, 's tm rastro', 'end'); });
      if (t >= 1) s += sello(K, 105, 172, 170, oh === p.h, oh === p.h ? 'neutro' : oh < p.h ? `ácido: sobran ${p.h - oh} H⁺` : `básico: sobran ${oh - p.h} OH⁻`);
      return s + riel(K, AN.r(p), 'cucharadas', `${R(v.c)}`);
    },
  });

  // El acuario: el agua quedó básica y los peces la necesitan en 7. Se escoge qué echar (agua, vinagre o bicarbonato) y cuántas
  // medidas. El agua sola acerca a 7 sin llegar; la base lo empeora; el ácido, bien contado, lo deja justo.
  const AC = { bx: q => 196 + q * 52, n: p => ({ x0: 104, w: 150, y: 208, min: 0, max: p.max }) };
  const acPh = (v, p, t = 1) => { const q = R(v.q), n = v.n * t; return q === 0 ? p.meta + (p.ph - p.meta) * Math.pow(0.6, n) : tope(p.ph + (q === 1 ? -1 : 1) * p.paso * n, 0, 14); };
  XG.ensayo('reacciones-acuario-ajusta', {
    guia: G('Lleva la pinza al frasco que vas a usar, pon cuántas medidas y toca ▶.'),
    pie: 'Escoge qué echar y cuánto.', alto: () => 236, ms: 2200, intentos: 3, vive: true,
    lanza: () => [312, 208],
    ini: () => ({ q: 0, n: 0 }),
    asas: p => [{ k: 'q', min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [AC.bx(v.q), 132], de: x => (x - 196) / 52 }, asaH('n', AC.n(p))],
    logra: (v, p) => Math.abs(acPh(v, p) - p.meta) < 1e-9,
    resultado: (v, p) => `El pH quedó en ${r1(acPh(v, p))}.${Math.abs(acPh(v, p) - p.meta) < 1e-9 ? ' Justo para los peces.' : v.q === 0 && v.n > 0 ? ' Se acercó, pero no llega.' : ''}`,
    sol: p => ({ q: p.ph > p.meta ? 1 : 2, n: Math.abs(p.ph - p.meta) / p.paso }), texto: p => `${Math.abs(p.ph - p.meta) / p.paso} medidas de ${p.ops[p.ph > p.meta ? 1 : 2]}`,
    aviso: (v, p) => (v.q === 0 ? 'El agua solo acerca el pH a 7 sin llegar nunca. Para moverlo de verdad hace falta lo contrario de lo que sobra.'
      : (v.q === 2) === (p.ph > p.meta) ? `Echaste algo del mismo lado: el acuario está ${p.ph > 7 ? 'básico' : 'ácido'} y eso lo aleja más del 7.` : 'Vas con la sustancia correcta. Ahora cuenta cuántos pasos de medio punto hay desde donde está hasta el 7.'),
    bien: (v, p) => `El agua está ${p.ph > 7 ? 'básica' : 'ácida'} (pH ${p.ph}): se corrige con ${p.ph > 7 ? 'un ácido' : 'una base'}. De ${p.ph} a ${p.meta} hay ${Math.abs(p.ph - p.meta)} puntos: ${Math.abs(p.ph - p.meta) / p.paso} medidas de ${p.paso}.`,
    dib(v, K, p, t, mem) {
      const ph = t > 0 ? acPh(v, p, t) : p.ph, q = tope(R(v.q), 0, 2);
      let s = K.r(14, 40, 150, 110, 'fc', 6) + K.r(17, 56, 144, 91, 'fa', 3) + burbujas(K, 40, 140, 70, mem.reloj, 3) + burbujas(K, 130, 140, 60, (mem.reloj || 0) + 0.3, 2)
        + K.p([[70, 100], [100, 90], [112, 100], [100, 110]], 'fg') + K.p([[112, 100], [124, 92], [124, 108]], 'fg') + K.l(60, 146, 54, 116, 'lo gr') + K.l(64, 146, 70, 122, 'lo gr')
        + K.r(40, 10, 98, 26, 'fz', 6) + K.t(89, 28, `pH ${r1(ph)}`, 's tc');
      p.ops.forEach((o, i) => { s += K.r(AC.bx(i) - 14, 58, 28, 46, i === q ? 'fa' : 'fc', 5) + K.r(AC.bx(i) - 7, 48, 14, 10, 'fz', 2) + K.t(AC.bx(i), i === 1 ? 26 : 40, o, 's tm'); });
      s += K.l(AC.bx(0), 132, AC.bx(2), 132, 'ls') + K.l(AC.bx(v.q), 106, AC.bx(v.q), 122, 'la gr');
      if (t > 0 && t < 1) s += K.pl([[AC.bx(q), 58], [AC.bx(q) - 30, 30], [150, 44]], 'la d');
      mem.rastros.forEach((z, j) => { s += K.t(14, 170 + j * 13, `${z.v.n} de ${p.ops[tope(R(z.v.q), 0, 2)]}: pH ${r1(acPh(z.v, p))}`, 's tm rastro', 'start'); });
      if (t >= 1) s += sello(K, 250, 168, 150, Math.abs(ph - p.meta) < 1e-9, `quedó en pH ${r1(ph)}`);
      return s + riel(K, AC.n(p), 'medidas', `${R(v.n)}`);
    },
  });

  // La curva de una neutralización: se va echando base a un ácido. Se arrastra dónde da el salto la curva y dónde termina.
  // Idea: cambia poco, salta cuando se emparejan todos los H⁺ y, si se sigue echando base, termina básica.
  const CU = { x: m => 52 + m * 6.4, y: q => 178 - q * 10, fin: z => 3 + 4 * z };
  const cuPh = (p, v, m) => { const lo = p.ph0 + 0.03 * m, hi = CU.fin(v.z) + 0.02 * (m - p.total); return lo + (Math.max(lo, hi) - lo) / (1 + Math.exp(-(m - v.s) * 0.9)); };
  XG.tacto('reacciones-curva-neutraliza', {
    guia: G('Arrastra la ficha de abajo hasta donde salta la curva y la de la derecha hasta donde termina.'),
    pie: 'Arma la curva: dónde salta y dónde termina.', alto: () => 222,
    ini: () => ({ s: 0, z: 0 }),
    asas: p => [{ k: 's', min: 0, max: p.total, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [CU.x(v.s), 198], de: x => (x - 52) / 6.4 },
      { k: 'z', min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [CU.x(p.total) + 12, CU.y(CU.fin(v.z))], de: (x, y) => ((178 - y) / 10 - 3) / 4 }],
    ok: (v, p) => v.s === p.justo && v.z === 2,
    sol: p => ({ s: p.justo, z: 2 }), texto: p => `salta a los ${p.justo} mL y termina básica`,
    dib(v, K, p, f) {
      let s = K.l(CU.x(0), CU.y(0), CU.x(p.total), CU.y(0), 'lm') + K.l(CU.x(0), CU.y(0), CU.x(0), CU.y(14), 'lm') + K.t(CU.x(0) - 4, 18, 'pH', 's tm', 'end') + K.t(CU.x(p.total), 216, 'mL de base', 's tm', 'end')
        + K.l(CU.x(0), CU.y(7), CU.x(p.total), CU.y(7), 'lr d');
      for (let q = 0; q <= 14; q += 7) s += K.t(CU.x(0) - 6, CU.y(q) + 4, q, 's tm', 'end');
      for (let m = 0; m <= p.total; m += 8) s += K.l(CU.x(m), CU.y(0), CU.x(m), CU.y(0) + 4, 'lm') + K.t(CU.x(m), CU.y(0) + 16, m, 's tm');
      const pts = []; for (let m = 0; m <= p.total + 1e-9; m += 0.5) pts.push([CU.x(m), CU.y(tope(cuPh(p, v, m), 0, 14))]);
      s += K.pl(pts, 'la gr') + K.t(CU.x(p.total) - 6, CU.y(11) - 8, 'básica', 's tm', 'end') + K.t(CU.x(p.total) - 6, CU.y(3) + 14, 'ácida', 's tm', 'end');
      if (f > 0) s += K.f(f, K.l(CU.x(p.justo), CU.y(0), CU.x(p.justo), CU.y(14), 'lo d') + K.t(CU.x(p.justo) - 6, CU.y(13), 'aquí se emparejan', 's to', 'end') + K.t(CU.x(p.justo) - 6, CU.y(13) + 14, 'todos los H⁺', 's to', 'end'));
      return s;
    },
    aviso: (v, p) => (v.s !== p.justo ? 'El salto no ocurre en cualquier parte: aparece cuando ya no quedan H⁺ libres, justo cuando la base echada los empareja a todos.'
      : v.z === 1 ? 'Después del punto justo se sigue echando base: esos OH⁻ ya no tienen con quién emparejarse. La mezcla no se queda en 7.' : 'Si se echa más base de la que hacía falta, sobra OH⁻: piensa de qué lado del 7 queda la mezcla.'),
    bien: (v, p) => `Hasta los ${p.justo} mL casi no cambia; ahí se emparejan todos los H⁺ y el pH salta. Con ${p.total - p.justo} mL de base de más, sobran OH⁻: termina básica.`,
  });

  // En movimiento: ¿cómo queda la mezcla? En el vaso hay H⁺ y caen OH⁻. Se lleva la ficha a ácida, neutra o básica y, al
  // soltarla, se emparejan de verdad y forman agua: el que sobre, manda.
  const SI = { x: q => 50 + q * 80, y: 180 };
  XG.suelta('reacciones-sobra-ion', {
    guia: G('Lleva la ficha a cómo quedará la mezcla y suéltala: los iones se emparejan.'),
    alto: 210, ms: 2100, pie: 'Lleva la ficha y suéltala.',
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: XG.asa.h, en: x => [SI.x(x), SI.y], de: px => (px - 50) / 80 }),
    meta: t => (t.h > t.oh ? 1 : t.h === t.oh ? 2 : 3),
    dib(t, x, K, p, f) {
      const mn = Math.min(t.h, t.oh), par = f > 0 ? Math.floor(mn * Math.min(1, f * 1.2) + 1e-6) : 0, meta = t.h > t.oh ? 1 : t.h === t.oh ? 2 : 3;
      let s = K.p([[20, 14], [320, 14], [308, 140], [32, 140]], 'fc') + K.t(40, 38, 'H⁺', 's', 'start') + K.t(40, 122, 'OH⁻', 's', 'start');
      for (let i = par; i < t.h; i++) s += K.c(84 + i * 24, 34, 8, 'ff');
      for (let i = par; i < t.oh; i++) s += K.c(84 + i * 24, 118, 8, 'fa');
      for (let i = 0; i < par; i++) s += K.c(78 + i * 24, 76, 7, 'fc') + K.c(88 + i * 24, 76, 7, 'fc');
      if (par) s += K.t(40, 80, 'agua', 's tm', 'start');
      if (f >= 1) s += K.t(300, t.h > t.oh ? 38 : 122, t.h === t.oh ? '' : `sobran ${Math.abs(t.h - t.oh)}`, 's tf', 'end');
      s += K.l(SI.x(0), SI.y, SI.x(3), SI.y, 'lm');
      ['', 'ácida', 'neutra', 'básica'].forEach((z, i) => { s += K.c(SI.x(i), SI.y, 4, 'fM') + K.t(SI.x(i), SI.y + 22, z, 's tm'); });
      if (f > 0) s += K.c(SI.x(x), SI.y, 11, f >= 1 ? (x === meta ? 'fo' : 'ff') : 'fa');
      return s;
    },
    falla: (t, x) => `Se emparejaron ${Math.min(t.h, t.oh)} y ${t.h === t.oh ? 'no sobró ninguno' : `sobraron ${Math.abs(t.h - t.oh)} ${t.h > t.oh ? 'H⁺' : 'OH⁻'}`}: no queda ${['', 'ácida', 'neutra', 'básica'][x] || 'así'}. Manda el ion que queda sin pareja.`,
    cuenta: t => (t.h === t.oh ? `$${t.h} - ${t.oh} = 0$: neutra` : `$${Math.max(t.h, t.oh)} - ${Math.min(t.h, t.oh)} = ${Math.abs(t.h - t.oh)}$ ${t.h > t.oh ? 'H⁺ libres: ácida' : 'OH⁻ libres: básica'}`),
  });

  return { mol, balanza };
})();
