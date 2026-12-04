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
