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
