// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/cuadricula-cien.js
// Pinta el porcentaje (lección 1.3): una cuadrícula de 10 × 10 que se pinta arrastrando el dedo.
// Tres rondas («35 %», «3/4», «0,08»): hay que dejar pintadas exactamente las casillas que pide
// cada una (por ciento = de cada 100).
// params = { rounds: [{ ask, count }] }   state = { counts: (número | null)[] }

GAMES['cuadricula-cien'] = (() => {
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => state.counts[i] === r.count);
    const asks = params.rounds.map(r => r.ask), counts = params.rounds.map(r => r.count);
    const list = a => a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
    return { ok, solution: `${list(asks)} son ${list(counts)} casillas de 100` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const N = params.rounds.length;
    const cells = params.rounds.map(() => new Array(100).fill(false));
    const st = { counts: params.rounds.map(() => null) };
    let locked = false, W = 0, H = 0, round = 0, paint = null, grid = null, tabs = [], nextBtn = null;

    function layout(w, h) {
      W = w; H = h;
      const size = Math.min(w - 24, h - 130);
      grid = { x: (w - size) / 2, y: 60, s: size, c: size / 10 };
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * ((w - 24) / N), y: 8, w: (w - 24) / N - 6, h: 40 }));
      nextBtn = { x: grid.x + grid.s - 150, y: grid.y + grid.s + 12, w: 150, h: 34 };
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const cellAt = (x, y) => {
      const i = Math.floor((x - grid.x) / grid.c), j = Math.floor((y - grid.y) / grid.c);
      return i >= 0 && i < 10 && j >= 0 && j < 10 ? j * 10 + i : -1;
    };
    const count = k => cells[k].filter(Boolean).length;
    function setCell(idx, v) {
      if (idx < 0 || cells[round][idx] === v) return;
      cells[round][idx] = v;
      st.counts[round] = count(round);
      api.ready(st.counts.every(c => c !== null));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function mini(k, x, y, s) {
        for (let i = 0; i < 100; i++) {
          p.fill(cells[k][i] ? C.N : C.line); p.noStroke();   // C.N: en el tema claro el sol casi no se distingue de lo vacío
          p.rect(x + (i % 10) * s, y + Math.floor(i / 10) * s, s - 0.6, s - 0.6);
        }
      }

      p.draw = () => {
        p.background(C.bg);
        // Pestañas de ronda (con miniatura de las rondas ya tocadas).
        tabs.forEach((t, i) => {
          const good = st.counts[i] === params.rounds[i].count;
          const col = locked ? (good ? C.ok : C.bad) : i === round ? C.brand : C.line;
          p.stroke(col); p.strokeWeight(i === round ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 10);
          p.noStroke(); p.fill(i === round || locked ? C.ink : C.mute); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD); p.textSize(14);
          p.text(params.rounds[i].ask, t.x + 10, t.y + t.h / 2);
          if (st.counts[i] !== null) mini(i, t.x + t.w - 34, t.y + 5, 3);
        });
        // Cuadrícula.
        const g = cells[round];
        for (let i = 0; i < 100; i++) {
          const x = grid.x + (i % 10) * grid.c, y = grid.y + Math.floor(i / 10) * grid.c;
          p.stroke(C.line); p.strokeWeight(1); p.fill(g[i] ? C.sun : C.card);
          p.rect(x, y, grid.c, grid.c, 3);
        }
        const n = count(round), good = n === params.rounds[round].count;
        const col = locked ? (good ? C.ok : C.bad) : C.N;
        p.noStroke(); p.fill(col); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD); p.textSize(18);
        p.text(`${n} de 100`, grid.x + 2, nextBtn.y + nextBtn.h / 2);
        if (!locked && round < N - 1) {
          drawTile(p, C, nextBtn, 'Siguiente ronda →', { fill: C.sky, size: 14 });
        }
        p.fill(C.mute); p.textSize(11); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.NORMAL);
        p.text(locked && !good ? `Eran ${params.rounds[round].count} casillas` : 'Arrastra el dedo para pintar; vuelve a pasar para borrar', W / 2, H - 12);
      };

      p.mousePressed = () => {
        if (locked) return;
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { round = t; api.sfx?.tap?.(); return false; }
        if (round < N - 1 && inside(nextBtn, p.mouseX, p.mouseY)) { round++; api.sfx?.tap?.(); return false; }
        const idx = cellAt(p.mouseX, p.mouseY);
        if (idx < 0) return;
        paint = !cells[round][idx];
        setCell(idx, paint);
        return false;
      };
      p.mouseDragged = () => {
        if (locked || paint === null) return;
        setCell(cellAt(p.mouseX, p.mouseY), paint);
        return false;
      };
      p.mouseReleased = () => {
        if (paint === null) return;
        paint = null;
        api.sfx?.tap?.();
        return false;
      };
    }, 1.15);

    return {
      loaded: m.ready,
      getState: () => ({ counts: [...st.counts] }),
      lock() { locked = true; paint = null; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/rueda-porcentaje.js
// La rueda del porcentaje (lección 1.3): un pastel marcado en unidades del total (170, 180, 240)
// y una aguja que se gira; el sector sombreado dice cuántas unidades cubre y hay que dejarlo
// justo en la parte pedida para leer qué porcentaje es (ejercicios 1.9, 1.13 y 1.16).
// params = { rounds: [{ part, whole }], tol }   state = { pct: (número | null)[] }

GAMES['rueda-porcentaje'] = (() => {
  const answerOf = r => (100 * r.part) / r.whole;
  const fmt = n => String(+n.toFixed(1));

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => state.pct[i] !== null && Math.abs(state.pct[i] - answerOf(r)) <= params.tol);
    return { ok, solution: params.rounds.map(r => `${fmt(r.part)} de ${r.whole} = ${fmt(answerOf(r))} %`).join(', ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const N = params.rounds.length;
    const st = { pct: params.rounds.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], cx = 0, cy = 0, R = 0, drag = false;

    function layout(w, h) {
      W = w; H = h;
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * ((w - 24) / N), y: 8, w: (w - 24) / N - 6, h: 34 }));
      R = Math.min(w, h) * 0.3; cx = w / 2; cy = 60 + R + 24;
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const angOf = pct => -Math.PI / 2 + (pct / 100) * Math.PI * 2;  // desde las 12, sentido horario
    function setFromPointer(x, y) {
      let a = Math.atan2(y - cy, x - cx) + Math.PI / 2;
      if (a < 0) a += Math.PI * 2;
      st.pct[cur] = Math.round((a / (Math.PI * 2)) * 1000) / 10;
      api.ready(st.pct.every(v => v !== null));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], pct = st.pct[cur], ans = answerOf(r);
        tabs.forEach((t, i) => {
          const v = st.pct[i], good = v !== null && Math.abs(v - answerOf(params.rounds[i])) <= params.tol;
          const col = locked ? (good ? C.ok : C.bad) : i === cur ? C.brand : v !== null ? C.ok : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(12);
          p.text(`${fmt(params.rounds[i].part)} de ${params.rounds[i].whole}`, t.x + t.w / 2, t.y + t.h / 2);
        });
        p.noStroke(); p.fill(C.N); p.textAlign(p.CENTER, p.TOP); p.textSize(14); p.textStyle(p.BOLD);
        p.text(`¿Qué porcentaje es ${fmt(r.part)} de ${r.whole}?`, W / 2, 50);
        // Pastel y sector.
        p.stroke(C.line); p.strokeWeight(2); p.fill(C.card); p.circle(cx, cy, R * 2);
        const good = pct !== null && Math.abs(pct - ans) <= params.tol;
        const col = locked ? (good ? C.ok : C.bad) : C.brand;
        if (pct !== null && pct > 0) {
          p.noStroke(); p.fill(locked ? col : C.sun);   // la parte cubierta, rellena
          p.arc(cx, cy, R * 2, R * 2, angOf(0), angOf(pct), p.PIE);
        }
        // Marcas en unidades (cada décimo del total) y anillo exterior en % (20 marcas, sin números).
        for (let k = 0; k < 10; k++) {
          const a = angOf(k * 10), x1 = cx + Math.cos(a) * (R - 8), y1 = cy + Math.sin(a) * (R - 8);
          p.stroke(C.mute); p.strokeWeight(1.5); p.line(x1, y1, cx + Math.cos(a) * R, cy + Math.sin(a) * R);
          p.noStroke(); p.fill(pct !== null && k * 10 < pct - 3 ? inkOn(locked ? col : C.sun, C.ink) : C.mute); p.textSize(10); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
          p.text(fmt((k * r.whole) / 10), cx + Math.cos(a) * (R - 22), cy + Math.sin(a) * (R - 22));
        }
        for (let k = 0; k < 20; k++) {
          const a = angOf(k * 5);
          p.stroke(locked ? col : C.line); p.strokeWeight(k % 2 ? 1 : 2);
          p.line(cx + Math.cos(a) * (R + 6), cy + Math.sin(a) * (R + 6), cx + Math.cos(a) * (R + (k % 2 ? 10 : 14)), cy + Math.sin(a) * (R + (k % 2 ? 10 : 14)));
          if (locked && k % 4 === 0) { p.noStroke(); p.fill(col); p.textSize(10); p.text(`${k * 5} %`, cx + Math.cos(a) * (R + 26), cy + Math.sin(a) * (R + 26)); }
        }
        // Aguja.
        const a = angOf(pct ?? 0);
        p.stroke(col); p.strokeWeight(4); p.line(cx, cy, cx + Math.cos(a) * (R + 2), cy + Math.sin(a) * (R + 2));
        p.noStroke(); p.fill(col); p.circle(cx + Math.cos(a) * (R + 2), cy + Math.sin(a) * (R + 2), 22); p.fill(C.ink); p.circle(cx, cy, 10);
        // Lectura: unidades cubiertas y, al bloquear, el porcentaje.
        p.fill(col); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD); p.textSize(18);
        const units = pct === null ? null : (pct / 100) * r.whole;
        p.text(units === null ? 'gira la aguja' : `${fmt(units)} de ${r.whole}`, W / 2, cy + R + 30);
        if (locked) { p.textSize(14); p.text(`${fmt(pct ?? 0)} %  ·  correcto: ${fmt(ans)} %`, W / 2, cy + R + 56); }
        p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.CENTER);
        p.text(locked ? 'El anillo exterior marca el porcentaje' : 'Arrastra la aguja hasta cubrir la parte pedida', W / 2, H - 12);
      };

      p.mousePressed = () => {
        if (locked) return;
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (Math.hypot(p.mouseX - cx, p.mouseY - cy) <= R + 24) { drag = true; setFromPointer(p.mouseX, p.mouseY); return false; }
      };
      p.mouseDragged = () => { if (!drag) return; setFromPointer(p.mouseX, p.mouseY); return false; };
      p.mouseReleased = () => { if (!drag) return; drag = false; api.sfx?.tap?.(); return false; };
    }, 1.2);

    return {
      loaded: m.ready,
      getState: () => ({ pct: [...st.pct] }),
      lock() { locked = true; drag = false; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/lado-del-cuadrado.js
// El lado del cuadrado (lección 1.2.a, raíces): un cuadrado cuya esquina se arrastra; el área se
// calcula en vivo. Meta en cada ronda: el lado cuya área es la pedida (la raíz cuadrada). Con
// área 3 el lado es √3 ≈ 1.73: no se puede dar exacto, de ahí la tolerancia, que es sobre el lado
// (en unidades) para que el margen sea el mismo en todas las rondas. Los botones − y + ajustan fino.
// params = { rounds: [{ area }], max, step, tol }   state = { sides: [número | null] }

GAMES['lado-del-cuadrado'] = (() => {
  const fmt = n => String(+n.toFixed(2));
  const near = (s, area, tol) => s != null && Math.abs(s - Math.sqrt(area)) <= tol;

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => near(state.sides[i], r.area, params.tol));
    const solution = params.rounds.map(r => `$\\sqrt{${fmt(r.area)}} ${Number.isInteger(Math.sqrt(r.area)) || Number.isInteger(Math.sqrt(r.area) * 2) ? '=' : '\\approx'} ${fmt(Math.sqrt(r.area))}$`).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { sides: params.rounds.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], btns = [], box = null, drag = false;

    function layout(w, h) {
      W = w; H = h;
      const step = Math.min(52, (w - 124) / params.rounds.length);   // las pestañas no pisan los botones − y +
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * step, y: 8, w: step - 8, h: 30 }));
      btns = [{ x: w - 104, y: 8, w: 44, h: 30, d: -1 }, { x: w - 56, y: 8, w: 44, h: 30, d: 1 }];
      const size = Math.min(w - 110, h - 190);
      box = { x: 48, y: h - 70, size };   // esquina inferior izquierda fija; crece hacia arriba y a la derecha
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const pxPer = () => box.size / params.max;
    const side = () => st.sides[cur] ?? 0;
    const ready = () => api.ready(st.sides.every(s => s !== null));
    const setSide = v => { st.sides[cur] = +Math.max(0, Math.min(params.max, v)).toFixed(4); ready(); };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], s = side(), area = s * s, good = near(s, r.area, params.tol);
        tabs.forEach((t, i) => {
          const v = st.sides[i], ok = near(v, params.rounds[i].area, params.tol);
          const col = locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : v !== null ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, t.x + t.w / 2, t.y + t.h / 2);
        });
        btns.forEach(b => {
          p.stroke(locked ? C.line : C.Z); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 8);
          p.noStroke(); p.fill(locked ? C.mute : C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(18); p.text(b.d < 0 ? '−' : '+', b.x + b.w / 2, b.y + b.h / 2 - 1);
        });
        p.noStroke(); p.fill(C.N); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD); p.textSize(14);
        p.text(`Arrastra la esquina hasta que el área sea ${fmt(r.area)}`, 12, 46, W - 24, 36);
        // Cuadrícula de fondo (unidades) y el cuadrado.
        p.stroke(C.line); p.strokeWeight(1);
        for (let k = 0; k <= params.max; k++) { const o = k * pxPer(); p.line(box.x + o, box.y, box.x + o, box.y - box.size); p.line(box.x, box.y - o, box.x + box.size, box.y - o); }
        const px = s * pxPer();
        const col = locked ? (good ? C.ok : C.bad) : C.brand;
        p.noStroke(); p.fill(p.color(col)); p.drawingContext.globalAlpha = 0.25; p.rect(box.x, box.y - px, px, px); p.drawingContext.globalAlpha = 1;
        p.stroke(col); p.strokeWeight(2.5); p.noFill(); p.rect(box.x, box.y - px, px, px);
        p.noStroke(); p.fill(col); p.circle(box.x + px, box.y - px, 16);
        // Rótulos del lado y del área.
        p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(13); p.textAlign(p.CENTER, p.TOP); if (px > 44) p.text(`lado ${fmt(s)}`, box.x + px / 2, box.y + 6);
        p.textAlign(p.RIGHT, p.CENTER); if (px > 44) { p.push(); p.translate(box.x - 8, box.y - px / 2); p.rotate(-Math.PI / 2); p.textAlign(p.CENTER, p.BOTTOM); p.text(`lado ${fmt(s)}`, 0, 0); p.pop(); }   // con el cuadrado aún diminuto los dos rótulos se encimarían
        p.fill(locked ? col : C.ink); p.textSize(18); p.textAlign(p.CENTER, p.CENTER);
        p.text(`área = ${fmt(s)}² = ${fmt(area)}`, W / 2, 96);
        if (locked && !good) { p.fill(C.ok); p.textSize(12); p.text(`el lado era √${fmt(r.area)} ≈ ${fmt(Math.sqrt(r.area))}`, W / 2, 118); }
        const pend = st.sides.findIndex((v, i) => v === null && i !== cur);
        p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL);
        p.text(locked ? (grade(st, params).ok ? '¡Cuadrados perfectos!' : 'Mira el lado correcto en verde') : st.sides[cur] !== null && pend >= 0 ? `Ajusta fino con − y + · luego toca la pestaña ${pend + 1}` : 'Arrastra la esquina o ajusta fino con − y +', 12, H - 20, W - 24, 18);
      };

      const setFrom = (x, y) => setSide(Math.round((Math.max(x - box.x, box.y - y) / pxPer()) / params.step) * params.step);
      p.mousePressed = () => {
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const b = btns.find(b => inside(b, p.mouseX, p.mouseY));
        if (b) { setSide(side() + b.d * params.step); api.sfx?.tap?.(); return false; }
        if (p.mouseX >= box.x - 20 && p.mouseX <= box.x + box.size + 20 && p.mouseY <= box.y + 20 && p.mouseY >= box.y - box.size - 20) { drag = true; setFrom(p.mouseX, p.mouseY); return false; }
      };
      p.mouseDragged = () => { if (!drag) return; setFrom(p.mouseX, p.mouseY); return false; };
      p.mouseReleased = () => { if (!drag) return; drag = false; api.sfx?.tap?.(); return false; };
    }, 1.2);

    return {
      loaded: m.ready,
      getState: () => ({ sides: [...st.sides] }),
      lock() { locked = true; drag = false; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/lupa-densidad.js
// La lupa de la recta (Álgebra 1.1, densidad de los reales): dos banderitas marcan números casi pegados
// (⅓ y 0.34, 1.41 y √2, π y 22/7). De lejos parecen el mismo punto. Con la lupa (+ / −) la recta se amplía
// 10 veces alrededor del punto elegido y aparecen marcas nuevas; hay que soltar el punto ESTRICTAMENTE entre
// las dos banderitas. Siempre cabe otro número: entre dos reales distintos hay infinitos.
// params = { rounds: [{ a: { label, value }, b: { label, value }, view: [lo, hi] }] }   state = { xs: [x | null] }

GAMES['lupa-densidad'] = (() => {
  let inside = (x, r) => x != null && x > Math.min(r.a.value, r.b.value) && x < Math.max(r.a.value, r.b.value);
  // Un número «redondo» entre a y b: el promedio con las menos cifras posibles.
  function between(r) {
    const lo = Math.min(r.a.value, r.b.value), hi = Math.max(r.a.value, r.b.value), mid = (lo + hi) / 2;
    for (let d = 0; d <= 12; d++) { const x = +mid.toFixed(d); if (x > lo && x < hi) return x; }
    return mid;
  }
  const zoomView = (v, c, f) => { const w = (v.hi - v.lo) / f; return { lo: c - w / 2, hi: c + w / 2 }; };
  // Paso «redondo» (1, 0.1, 0.01…) para unas 10 a 100 marcas en la vista.
  const stepOf = v => 10 ** Math.floor(Math.log10((v.hi - v.lo) / 10) + 1e-9);
  const decimalsOf = st => Math.max(0, -Math.round(Math.log10(st)));

  inside = velo(inside);
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => inside(state.xs?.[i], r));
    const solution = params.rounds.map(r => `entre ${r.a.label} y ${r.b.label} está ${between(r)}`).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const st = { xs: R.map(() => null) };
    const views = R.map(r => ({ lo: r.view[0], hi: r.view[1] }));
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], line = null, zin = null, zout = null, drag = false, pulse = 0;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      line = { x0: 24, x1: w - 24, y: h * 0.5 };
      zout = { x: 14, y: h - 56, w: (w - 38) / 2, h: 42 };
      zin = { x: w / 2 + 5, y: h - 56, w: (w - 38) / 2, h: 42 };
    }
    const toPx = v => line.x0 + (v - views[cur].lo) / (views[cur].hi - views[cur].lo) * (line.x1 - line.x0);
    const toVal = px => views[cur].lo + (px - line.x0) / (line.x1 - line.x0) * (views[cur].hi - views[cur].lo);
    function setX(px) {
      const s = stepOf(views[cur]) / 10, raw = toVal(Math.min(line.x1, Math.max(line.x0, px)));
      st.xs[cur] = +(Math.round(raw / s) * s).toFixed(decimalsOf(s));
      api.ready(st.xs.every(x => x != null));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function flag(v, label, col, up) {
        let x = toPx(v), off = false;
        if (x < line.x0 - 2 || x > line.x1 + 2) { off = true; x = x < line.x0 ? line.x0 : line.x1; }
        const dy = up ? -1 : 1, top = line.y + dy * 58;
        p.stroke(col); p.strokeWeight(2);
        if (!off) p.line(x, line.y, x, top);
        // La etiqueta va en una píldora del color de la bandera.
        drawPill(p, C, off ? (x <= line.x0 ? `◀ ${label}` : `${label} ▶`) : label, Math.min(W - 30, Math.max(30, x)), top + dy * 24, col, 13);
        p.noStroke(); p.fill(col);
        if (!off) p.triangle(x, top, x + 14 * (up ? 1 : -1), top + dy * 6, x, top + dy * 12);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], v = views[cur], x = st.xs[cur], good = inside(x, r);
        drawTabs(p, C, tabs, cur, i => (locked ? (inside(st.xs[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : st.xs[i] != null ? C.Z : C.line));
        drawKicker(p, C, `Un punto entre ${r.a.label} y ${r.b.label}`, 14, 56);
        const zoom = (r.view[1] - r.view[0]) / (v.hi - v.lo);
        drawPill(p, C, `lupa ×${zoom >= 1 ? Math.round(zoom).toLocaleString('es-CO') : zoom}`, W - 50, 78, C.sun, 11);

        // Lente: un círculo suave detrás de la recta.
        p.noStroke(); p.fill(C.card); p.rect(10, line.y - 96, W - 20, 192, 16);
        // Marcas: cada paso fino y cada 10 más largas, con número.
        const s = stepOf(v), fine = s / 10, dec = decimalsOf(fine);
        p.stroke(C.ink); p.strokeWeight(2.5); p.line(line.x0, line.y, line.x1, line.y);
        const k0 = Math.ceil(v.lo / fine - 1e-9), k1 = Math.floor(v.hi / fine + 1e-9);
        const gapPx = toPx(s) - toPx(0), every = gapPx < 22 ? 5 : gapPx < 48 ? 2 : 1;
        for (let k = k0; k <= k1; k++) {
          const t = k * fine, px = toPx(t), big = Math.abs(Math.round(k / 10) * 10 - k) < 1e-6;
          p.stroke(big ? C.ink : C.line); p.strokeWeight(big ? 2 : 1);
          p.line(px, line.y - (big ? 9 : 5), px, line.y + (big ? 9 : 5));
          if (big && Math.round(k / 10) % every === 0) { p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(10); p.textAlign(p.CENTER, p.TOP); p.text(t.toFixed(Math.max(0, dec - 1)), px, line.y + 12); }
        }
        flag(r.a.value, r.a.label, C.Z, true);
        flag(r.b.value, r.b.label, C.I, false);
        // Punto del estudiante
        if (x != null) {
          const px = toPx(x), onView = px >= line.x0 - 1 && px <= line.x1 + 1;
          if (onView) drawDot(p, C, px, line.y, 16 + 3 * Math.sin(pulse), good ? C.ok : C.sun);
          pulse += 0.12;
          p.noStroke(); p.fill(good ? C.ok : C.ink); p.textStyle(p.BOLD); p.textSize(18); p.textAlign(p.CENTER, p.CENTER);
          fitText(p, `tu punto: ${x.toFixed(decimalsOf(stepOf(v) / 10))}${onView ? '' : ' (fuera de la vista)'}`, W / 2, zout.y - 38, W - 28, 18);
        } else { p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12); p.textAlign(p.CENTER, p.CENTER); p.text('Toca la recta para poner tu punto', W / 2, zout.y - 38); }
        if (locked && !good) { p.fill(C.ok); p.textStyle(p.BOLD); p.textSize(13); p.text(`Por ejemplo: ${between(r)}`, W / 2, zout.y - 14); }
        // Botones de la lupa
        [[zout, '−  alejar'], [zin, '+  acercar']].forEach(([b, t]) => {
          drawTile(p, C, b, t, { fill: locked ? C.card : C.sky, ink: locked ? C.mute : undefined, size: 14 });
        });
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const r = R[cur], v = views[cur];
        if (hitBox(zin, p.mouseX, p.mouseY)) {
          if (v.hi - v.lo > 1e-6) {
            const x = st.xs[cur], c = x != null && x > v.lo && x < v.hi ? x : (r.a.value + r.b.value) / 2;
            views[cur] = zoomView(v, c, 10);
          }
          api.sfx?.tap?.(); return false;
        }
        if (hitBox(zout, p.mouseX, p.mouseY)) {
          const c = (v.lo + v.hi) / 2, w = v.hi - v.lo;
          views[cur] = w * 10 >= r.view[1] - r.view[0] ? { lo: r.view[0], hi: r.view[1] } : zoomView(v, c, 0.1);
          api.sfx?.tap?.(); return false;
        }
        if (Math.abs(p.mouseY - line.y) < 60 && p.mouseX > line.x0 - 10 && p.mouseX < line.x1 + 10) { drag = true; setX(p.mouseX); return false; }
      };
      p.mouseDragged = () => { if (drag && !locked) { setX(p.mouseX); return false; } };
      p.mouseReleased = () => { drag = false; };
    }, 1.2);

    return {
      loaded: m.ready,
      getState: () => ({ xs: [...st.xs] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, zoomView, between };
})();
;
//#archivo js/games/pinta-venn.js
// Pinta el Venn (Álgebra 0, operaciones entre conjuntos): un diagrama de Venn de 2 o 3 círculos dentro del
// universo U. Cada toque pinta o despinta la zona tocada. Meta: pintar exactamente las zonas de la operación
// pedida (A − B, (A ∪ B)ᶜ, A ∩ (B ∪ C)…). Cada zona se identifica por los círculos en los que está (máscara
// de bits: 1 = A, 2 = B, 4 = C; 0 = fuera de todos).
// params = { rounds: [{ text, n: 2 | 3, f(a, b, c) → bool }] }   state = { masks: [[máscaras pintadas]] }

GAMES['pinta-venn'] = (() => {
  const targetMasks = r => Array.from({ length: 2 ** r.n }, (_, m) => m).filter(m => r.f(!!(m & 1), !!(m & 2), !!(m & 4)));
  const good = (ms, r) => { const t = targetMasks(r); return !!ms && ms.length === t.length && t.every(m => ms.includes(m)); };
  const NAMES = ['A', 'B', 'C'];

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => good(state.masks?.[i], r));
    const zone = (m, n) => { const inn = NAMES.slice(0, n).filter((_, k) => m & (1 << k)), out = NAMES.slice(0, n).filter((_, k) => !(m & (1 << k))); return inn.length ? inn.join(' ∩ ') + (out.length ? ` sin ${out.join(' ni ')}` : '') : 'fuera de todos'; };
    const solution = params.rounds.map(r => `${r.text}: ${targetMasks(r).map(m => zone(m, r.n)).join(', ')}`).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const st = { masks: R.map(() => []) };
    const touched = R.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], box = null, circles = [];

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      box = { x: 12, y: 102, w: w - 24, h: h - 102 - 34 };
      placeCircles();
    }
    function placeCircles() {
      const n = R[cur].n, cx = box.x + box.w / 2, cy = box.y + box.h / 2;
      if (n === 2) {
        const r = Math.min(box.w / 3.4, box.h / 2.5);
        circles = [{ x: cx - r * 0.6, y: cy, r }, { x: cx + r * 0.6, y: cy, r }];
      } else {
        const r = Math.min(box.w / 3.3, box.h / 3.3);
        circles = [{ x: cx - r * 0.58, y: cy - r * 0.4, r }, { x: cx + r * 0.58, y: cy - r * 0.4, r }, { x: cx, y: cy + r * 0.6, r }];
      }
    }
    const maskAt = (x, y) => SK.maskAt(circles, x, y);
    const toggle = m => {
      const ms = st.masks[cur], i = ms.indexOf(m);
      if (i >= 0) ms.splice(i, 1); else ms.push(m);
      touched[cur] = true; api.ready(touched.every(Boolean));
    };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], ms = st.masks[cur], tgt = targetMasks(r), S = SK.sets(C), fine = good(ms, r);
        drawTabs(p, C, tabs, cur, i => (locked ? (good(st.masks[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line));
        SK.kicker(p, C, 'Pinta las zonas de', 14, 56);
        p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
        fitText(p, r.text, W / 2, 82, W - 28, 23);
        SK.panel(p, C, box, { u: true });
        // Zonas pintadas, con su borde exacto. Al calificar: verde lo bien pintado, rojo lo que sobraba y rayado lo que faltaba.
        const fill = (masks, col, a) => SK.zones(p, box, circles, masks, { col, alpha: a });
        if (!locked) fill(ms, C.brand, 120);
        else {
          fill(ms.filter(k => tgt.includes(k)), C.ok, 130); fill(ms.filter(k => !tgt.includes(k)), C.bad, 130);
          SK.zones(p, box, circles, tgt.filter(k => !ms.includes(k)), { col: C.ok, hatch: true });
        }
        circles.forEach((c, k) => { p.noFill(); p.stroke(SK.al(p, S[k].line, 40)); p.strokeWeight(8); p.circle(c.x, c.y, 2 * c.r); p.stroke(S[k].line); p.strokeWeight(2.2); p.circle(c.x, c.y, 2 * c.r); });
        p.noStroke();
        const lab = [[-0.8, -0.8], [0.8, -0.8], [0, 1.1]];
        circles.forEach((c, k) => SK.tag(p, C, NAMES[k], c.x + lab[k][0] * c.r, Math.min(box.y + box.h - 16, c.y + lab[k][1] * c.r), S[k]));
        p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.NORMAL); p.textSize(11);
        p.fill(locked && !fine ? C.ok : C.mute);
        p.text(locked ? (fine ? '' : 'Rayado: faltaba pintar · rojo: sobraba') : 'Toca una zona para pintarla o despintarla', W / 2, H - 15);
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; placeCircles(); api.sfx?.tap?.(); return false; }
        if (locked) return;
        if (hitBox(box, p.mouseX, p.mouseY)) { toggle(maskAt(p.mouseX, p.mouseY)); api.sfx?.tap?.(); return false; }
      };
    }, 1.2);

    return {
      loaded: m.ready,
      getState: () => ({ masks: st.masks.map(x => [...x]) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, targetMasks };
})();
;
//#archivo js/games/solapa-cardinal.js
// Solapa los conjuntos (Álgebra 0, alg-0c; spec 2026-11-18-algebra-revision): el cardinal de la unión. A y B tienen
// sus puntos (personas); al arrastrar B sobre A, algunos puntos pasan a la zona común y la cuenta se escribe sola:
// n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Hay que solapar justo lo que hace falta para que la unión tenga el total dado.
// params = { rounds: [{ a, b, total, A, B }] }   (A, B: qué cuenta cada conjunto)   state = { rounds: [{ k }] }   (k = n(A ∩ B))
GAMES['solapa-cardinal'] = (() => {
  const need = r => r.a + r.b - r.total;
  // Puntos repartidos en un óvalo (rejilla que llena la zona).
  function dots(p, n, cx, cy, rx, ry, col) {
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * rx / ry))), rows = Math.ceil(n / cols);
    p.noStroke(); p.fill(col);
    for (let i = 0; i < n; i++) { const c = i % cols, rr = Math.floor(i / cols); p.circle(cx + (c - (cols - 1) / 2) * Math.min(14, (2 * rx) / cols), cy + (rr - (rows - 1) / 2) * Math.min(14, (2 * ry) / rows), 7); }
  }
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ k: 1 }),
    ok: (s, r) => s.k === need(r),
    solution: r => `n(A ∩ B) = ${r.a} + ${r.b} − ${r.total} = ${need(r)}`,
    prompt: r => `${r.a} ${r.A}, ${r.b} ${r.B}: en total son ${r.total}. Solapa B`,
    foot: () => 'Arrastra B: lo que comparten queda en la zona común',
    layout(G) { const W = G.W, H = G.H; G.cy = H * 0.46; G.R = Math.min(W * 0.25, H * 0.2); G.fb = { x: 12, y: H - 88, w: W - 24, h: 54 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, [SA, SB] = SK.sets(C), good = !VELO.on && G.s.k === need(r), k = G.locked && !good ? need(r) : G.s.k, m = Math.min(r.a, r.b);
      // La distancia entre centros sale de k: sin compartir, separados; todo compartido, el menor adentro del mayor.
      const R = G.R, f = m ? k / m : 0, d = 2 * R * (1 - f) + 0.15 * R * f, ax = G.W / 2 - d / 2, bx = G.W / 2 + d / 2;
      G.bx = bx;
      SK.membrane(p, C, ax, G.cy, R, R * 0.85, SA.line, { fill: 26 }); SK.membrane(p, C, bx, G.cy, R, R * 0.85, SB.line, { fill: 26 });
      SK.tag(p, C, 'A', ax - R * 0.7, G.cy - R * 0.85, SA); SK.tag(p, C, 'B', bx + R * 0.7, G.cy - R * 0.85, SB);
      const lensW = Math.max(0, 2 * R - d) / 2;
      dots(p, r.a - k, ax - lensW / 2 - R * 0.15, G.cy, Math.max(12, (R - lensW) * 0.6), R * 0.55, SA.line);
      dots(p, r.b - k, bx + lensW / 2 + R * 0.15, G.cy, Math.max(12, (R - lensW) * 0.6), R * 0.55, SB.line);
      if (k) dots(p, k, (ax + bx) / 2, G.cy, Math.max(8, lensW * 0.7), R * 0.6, C.brand);
      TK.label(p, C, `${r.a - k}`, ax - R * 0.55, G.cy + R * 0.95, SA.ink, 12, 40);
      TK.label(p, C, `${k}`, (ax + bx) / 2, G.cy + R * 0.95, C.ink, 12, 40);
      TK.label(p, C, `${r.b - k}`, bx + R * 0.55, G.cy + R * 0.95, SB.ink, 12, 40);
      const u = r.a + r.b - k;
      SK.formal(p, C, G.fb, `$n(A \\cup B) = ${r.a} + ${r.b} - ${k} = ${u}$`, { kicker: `Meta: ${r.total}`, col: G.locked ? C.ok : u === r.total && !VELO.on ? C.ok : SB.line, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.cy) > G.R * 1.1 || x < G.W * 0.3) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.bx, y: G.cy }, to: { x: G.bx - G.R * 0.6, y: G.cy }, text: 'Arrastra B sobre A', ty: G.cy - G.R - 22 }),
    peek: G => ({ cy: G.cy, R: G.R, need: need(G.r) }),
  });
  // El dedo fija dónde está B; de ahí sale cuántos puntos comparten.
  game.move = (G, x) => {
    const r = G.r, m = Math.min(r.a, r.b), R = G.R, d = Math.max(0.15 * R, Math.min(2 * R, 2 * (x - G.W / 2))), f = (2 * R - d) / (2 * R - 0.15 * R);
    const k = Math.max(0, Math.min(m, Math.round(f * m)));
    if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); }
  };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/mapa-escala.js
// El mapa a escala (Álgebra, alg-12f; spec 2026-11-18-algebra-revision): regla de tres con una escala. En el mapa, la
// barra de escala dice cuántos km vale 1 cm. Se arrastra el segundo pueblo sobre la regla del mapa (de medio en medio
// centímetro) hasta que la distancia en el mapa represente la distancia real pedida.
// params = { rounds: [{ cm, km, real }] }   (escala: cm centímetros = km kilómetros)   state = { rounds: [{ d }] }   (cm en el mapa)
GAMES['mapa-escala'] = (() => {
  const need = r => (r.real * r.cm) / r.km;
  let ok = (s, r) => Math.abs(s.d - need(r)) < 1e-9;
  const MAX = 10;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ d: 1 }),
    ok,
    solution: r => `${need(r)} cm en el mapa`,
    prompt: r => `Escala: ${r.cm} cm son ${r.km} km. Ubica un pueblo a ${r.real} km`,
    foot: () => 'Arrastra el segundo pueblo sobre la regla del mapa',
    layout(G) { G.map = { x: 12, y: 96, w: G.W - 24, h: G.H * 0.5 }; G.ry = G.map.y + G.map.h * 0.62; G.x0 = G.map.x + 18; G.u = (G.map.w - 36) / MAX; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r, map } = G, d = G.locked && !ok(G.s, r) ? need(r) : G.s.d;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.mint, 30)); p.rect(map.x, map.y, map.w, map.h, 12);
      p.noFill(); p.stroke(RK.al(p, C.mint, 120)); p.strokeWeight(1.2); p.beginShape(); for (let i = 0; i <= 8; i++) p.vertex(map.x + i * map.w / 8, map.y + 30 + Math.sin(i * 1.3) * 12); p.endShape();
      // Regla del mapa en centímetros.
      for (let i = 0; i <= MAX * 2; i++) { const x = G.x0 + i * G.u / 2; p.stroke(C.ink); p.strokeWeight(i % 2 ? 1 : 1.6); p.line(x, G.ry, x, G.ry + (i % 2 ? 5 : 9)); if (i % 2 === 0) TK.label(p, C, String(i / 2), x, G.ry + 18, C.mute, 10, 20); }
      TK.label(p, C, 'cm', G.x0 + MAX * G.u + 4, G.ry + 32, C.mute, 10, 30);
      const bx = G.x0 + d * G.u;
      p.stroke(C.brand); p.strokeWeight(2.5); p.drawingContext.setLineDash([5, 4]); p.line(G.x0, G.ry - 22, bx, G.ry - 22); p.drawingContext.setLineDash([]);
      drawDot(p, C, G.x0, G.ry - 22, 14, C.ink); TK.label(p, C, 'A', G.x0, G.ry - 40, C.ink, 12, 20);
      RK.knob(p, C, bx, G.ry - 22, C.brand); TK.label(p, C, 'B', bx, G.ry - 44, C.brand, 12, 20); G.bx = bx;
      // Barra de escala.
      p.stroke(C.ink); p.strokeWeight(3); p.line(map.x + 18, map.y + map.h - 18, map.x + 18 + r.cm * G.u, map.y + map.h - 18);
      TK.label(p, C, `${r.cm} cm = ${r.km} km`, map.x + 18 + r.cm * G.u + 50, map.y + map.h - 18, C.ink, 11, 100);
      RK.strip(p, C, G.fb, `$\\tfrac{${r.cm}\\text{ cm}}{${r.km}\\text{ km}} = \\tfrac{${d}\\text{ cm}}{${r.real}\\text{ km}}\\;?$`, { kicker: `En el mapa: ${d} cm`, col: G.locked ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - (G.ry - 22)) > 40) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.bx, y: G.ry - 22 }, to: { x: G.bx + 3 * G.u, y: G.ry - 22 }, text: 'Arrastra el pueblo B', ty: G.ry + 50 }),
    peek: G => ({ x0: G.x0, u: G.u, ry: G.ry }),
  });
  game.move = (G, x) => { const d = Math.max(0.5, Math.min(MAX, Math.round(((x - G.x0) / G.u) * 2) / 2)); if (d !== G.s.d || !G.touched[G.cur]) { G.s.d = d; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/tabla-compuesta.js
// La regla de tres compuesta por unidades (Álgebra, alg-12f; spec 2026-11-18-algebra-revision): si el resultado es
// proporcional a dos magnitudes a la vez, se reduce a la unidad: lo que hace un trabajador en una hora. Una cuadrícula de
// trabajadores × horas; se arrastra cuánto rinde cada casilla hasta que la primera cuadrícula dé el dato conocido. Con ese
// rendimiento, el juego llena la segunda cuadrícula y da la respuesta.
// params = { rounds: [{ who, what, m1, h1, c1, m2, h2, step, max }] }   state = { rounds: [{ k }] }   (rendimiento k·step)
GAMES['tabla-compuesta'] = (() => {
  let ok = (s, r) => s.k * r.step * r.m1 * r.h1 === r.c1;
  const answer = r => ({ k: r.c1 / (r.m1 * r.h1) / r.step });
  const grid = (p, C, x, y, m, h, cell, v, col, good) => {
    for (let i = 0; i < m; i++) for (let j = 0; j < h; j++) { p.stroke(C.bg); p.strokeWeight(1.5); p.fill(good ? C.ok : col); p.rect(x + j * cell, y + i * cell, cell, cell, 3); }
  };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ k: answer(r).k === 1 ? 2 : 1 }),
    ok,
    solution: r => `${r.c1 / (r.m1 * r.h1)} por casilla: ${r.c1 / (r.m1 * r.h1) * r.m2 * r.h2} ${r.what}`,
    prompt: r => `${r.m1} ${r.who} en ${r.h1} h: ${r.c1} ${r.what}. ¿Y ${r.m2} ${r.who} en ${r.h2} h?`,
    foot: () => 'Arrastra cuánto rinde un trabajador en una hora',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, v = s.k * r.step, cell = Math.min(22, (G.W - 60) / (r.h1 + r.h2), (G.tY - 160) / Math.max(r.m1, r.m2));
      const t1 = v * r.m1 * r.h1, good = ok(s, r);
      TK.label(p, C, `${r.m1} × ${r.h1} casillas = ${t1} (meta ${r.c1})`, 20 + r.h1 * cell / 2 + 30, 104, good ? C.ok : C.mute, 10, G.W / 2);
      grid(p, C, 20, 120, r.m1, r.h1, cell, v, C.sky, good);
      const x2 = G.W - 20 - r.h2 * cell;
      TK.label(p, C, good ? `${r.m2} × ${r.h2} = ${v * r.m2 * r.h2}` : '?', x2 + r.h2 * cell / 2, 104, C.mute, 10, G.W / 2);
      grid(p, C, x2, 120, r.m2, r.h2, cell, v, RK.al(p, C.coral, good ? 255 : 90), false);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, r.max / r.step, s.k - 1, i => ((i + 1) % 2 === 0 ? String((i + 1) * r.step) : null));
      RK.strip(p, C, G.fb, good ? `$${v}\\cdot ${r.m2}\\cdot ${r.h2} = ${v * r.m2 * r.h2}\\ \\text{${r.what}}$` : `$${v}\\ \\text{por casilla}$`, { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k - 1), y: G.tY }, to: { x: G.X([G.s.k + 1, G.s.k + 2, G.s.k + 3].find(i => i + 1 !== answer(G.r).k)), y: G.tY }, text: 'Arrastra el rendimiento', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 30, G.W - 30, G.r.max / G.r.step) + 1; if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/estira-todo.js
// ¿De qué número es? (Álgebra, alg-13; spec 2026-11-18-algebra-revision): si una parte es el p % de un total, el total
// es la parte ÷ p · 100. La barra es el total, con una regla de 0 % a 100 %; se arrastra el largo del total y la marca del
// p % se mueve con él. Hay que lograr que esa marca caiga justo en la parte conocida.
// params = { rounds: [{ part, p, step, max }] }   state = { rounds: [{ w }] }   (w múltiplo de step)
GAMES['estira-todo'] = (() => {
  let ok = (s, r) => Math.abs(s.w * r.p / 100 - r.part) < 1e-9;
  const answer = r => ({ w: r.part * 100 / r.p });
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: r => ({ w: answer(r).w === r.step * 10 ? r.step * 12 : r.step * 10 }),
    ok,
    solution: r => `${r.part} es el ${r.p} % de ${answer(r).w}`,
    prompt: r => `${r.part} es el ${r.p} % de un número. ¿De cuál?`,
    foot: () => 'Arrastra el final de la barra: es el total, el 100 %',
    layout(G) { G.y = 150; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, x0 = 24, u = (G.W - 60) / Math.max(r.max, r.part * 1.2), y = G.y, end = x0 + s.w * u, mk = x0 + s.w * r.p / 100 * u, pt = x0 + r.part * u;
      p.noStroke(); p.fill(RK.al(p, C.sky, 90)); p.rect(x0, y, s.w * u, 30, 4);
      p.fill(ok(s, r) ? C.ok : C.sky); p.rect(x0, y, Math.min(s.w, s.w * r.p / 100) * u, 30, 4);
      (s.w * u > 170 ? [0, 25, 50, 75, 100] : s.w * u > 80 ? [0, 50, 100] : [100]).forEach(q => { const x = x0 + s.w * q / 100 * u; p.stroke(C.ink); p.strokeWeight(1); p.line(x, y + 30, x, y + 38); TK.label(p, C, `${q} %`, x, y + 48, C.mute, 9, 34); });
      p.stroke(C.coral); p.strokeWeight(2); p.drawingContext.setLineDash([4, 3]); p.line(pt, y - 30, pt, y + 30); p.drawingContext.setLineDash([]);
      TK.label(p, C, `parte: ${r.part}`, pt, y - 40, C.coral, 11, 80);
      p.stroke(C.brand); p.strokeWeight(2); p.line(mk, y - 6, mk, y + 36);
      RK.knob(p, C, end, y + 15, C.brand); G.end = end;
      TK.label(p, C, `total: ${s.w}`, Math.min(G.W - 40, end), y + 74, C.ink, 12, 90);
      RK.strip(p, C, G.fb, `$${r.p}\\%\\ \\text{de}\\ ${s.w} = ${+(s.w * r.p / 100).toFixed(2)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.y - 15) > 50) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.end, y: G.y + 15 }, to: { x: G.end + 40, y: G.y + 15 }, text: 'Estira el total', ty: G.y + 96 }),
    peek: G => ({ y: G.y }),
  });
  game.move = (G, x) => { const r = G.r, u = (G.W - 60) / Math.max(r.max, r.part * 1.2), w = Math.max(r.step, Math.min(r.max, Math.round((x - 24) / u / r.step) * r.step)); if (w !== G.s.w || !G.touched[G.cur]) { G.s.w = w; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/elige-comite.js
// Elegir un comité (Álgebra, alg-24c; spec 2026-11-18-algebra-revision): las maneras de escoger k personas entre n son
// C(n, k), el coeficiente del binomio: de cada paréntesis (1 + x) se toma o no se toma la x. Se arrastra el tamaño del
// comité y se ven todos los comités posibles (si caben) y cuántos son. Hay que llegar a la cantidad pedida.
// params = { rounds: [{ n, ways }] }   state = { rounds: [{ k }] }   (k de 0 a n)
GAMES['elige-comite'] = (() => {
  const C_ = (n, k) => { let v = 1; for (let i = 1; i <= k; i++) v = v * (n - k + i) / i; return Math.round(v); };
  let ok = (s, r) => C_(r.n, s.k) === r.ways;
  const answer = r => ({ k: [...Array(r.n + 1).keys()].find(k => C_(r.n, k) === r.ways) });
  const groups = (n, k) => { const out = []; for (let m = 0; m < 2 ** n && out.length < 40; m++) { let c = 0; for (let i = 0; i < n; i++) if (m & (1 << i)) c++; if (c === k) out.push(m); } return out; };
  const L = 'ABCDEFGH';
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ k: C_(r.n, 0) === r.ways ? 1 : 0 }),
    ok,
    solution: r => `comités de ${answer(r).k} (o de ${r.n - answer(r).k}): C(${r.n}, ${answer(r).k}) = ${r.ways}`,
    prompt: r => `De ${r.n} personas, ¿de qué tamaño es el comité que se puede formar de ${r.ways} maneras?`,
    foot: () => 'Arrastra cuántas personas tiene el comité',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, list = groups(r.n, s.k), cw = Math.max(26, s.k * 9 + 14), cols = Math.max(1, Math.floor((G.W - 20) / cw));
      list.forEach((m, j) => { const x = 12 + (j % cols) * cw, y = 102 + Math.floor(j / cols) * 16; const txt = [...L.slice(0, r.n)].filter((_, i) => m & (1 << i)).join(''); TK.label(p, C, txt || '∅', x + cw / 2, y + 6, C.sky, 10, cw - 4); });
      const tot = C_(r.n, s.k);
      TK.label(p, C, `${tot} comité${tot === 1 ? '' : 's'} de ${s.k}${tot > 40 ? ' (se ven 40)' : ''}`, G.W / 2, G.tY - 40, ok(s, r) ? C.ok : C.ink, 12, G.W - 30);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, r.n + 1, s.k, i => String(i));
      RK.strip(p, C, G.fb, `$C(${r.n}, ${s.k}) = ${tot}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X(1), y: G.tY }, text: 'Arrastra el tamaño', ty: G.tY - 60 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, G.r.n + 1); if (v !== G.s.k || !G.touched[G.cur]) { G.s.k = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/factor-area.js
// Escalar una figura (Preuniversitario, pu-ge-3; spec 2026-11-18-preuda-razonamiento-completo): si las longitudes se
// multiplican por k, el área se multiplica por k² y el volumen por k³. Se ve la figura original en cuadritos (o cubitos) y se
// arrastra el factor k; la copia crece y se cuentan sus cuadritos. Hay que llegar al área (o volumen) pedido.
// params = { rounds: [{ kind: 'area' | 'vol', side, target }] }   (side: lado original en unidades)   state = { rounds: [{ k }] }   (k de 1 a 5)
GAMES['factor-area'] = (() => {
  const val = (r, k) => (r.kind === 'vol' ? (r.side * k) ** 3 : (r.side * k) ** 2);
  let ok = (s, r) => val(r, s.k) === r.target;
  const answer = r => { for (let k = 1; k <= 5; k++) if (val(r, k) === r.target) return { k }; return null; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ k: 1 }),
    ok,
    solution: r => `k = ${answer(r).k}`,
    prompt: r => (r.kind === 'vol' ? `Un cubo de ${r.side ** 3} cubitos crece hasta ${r.target}. ¿Por cuánto se multiplicó la arista?` : `Un cuadrado de ${r.side ** 2} cuadritos crece hasta ${r.target}. ¿Por cuánto se multiplicó el lado?`),
    foot: () => 'Arrastra el factor k que multiplica las longitudes',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, n = r.side * s.k, room = Math.min(G.W - 120, G.tY - 150), c = Math.min(22, room / (r.side * 5)), good = ok(s, r);
      const sq = (x, y, m, col) => { for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { p.stroke(C.bg); p.strokeWeight(1); p.fill(col); p.rect(x + i * c, y + j * c, c, c, 2); } };
      sq(20, 110, r.side, C.mint);
      TK.label(p, C, 'original', 20 + r.side * c / 2, 100, C.mute, 9, 70);
      const x0 = Math.max(30 + r.side * c + 20, G.W - 20 - n * c);
      sq(x0, 110, n, good ? C.ok : C.sky);
      if (r.kind === 'vol') TK.label(p, C, `× ${n} capas`, x0 + n * c / 2, 110 + n * c + 12, C.mute, 10, 90);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 5, s.k - 1, i => `k = ${i + 1}`);
      RK.strip(p, C, G.fb, r.kind === 'vol' ? `$${n}^3 = ${val(r, s.k)}\\ \\text{cubitos}$` : `$${n}^2 = ${val(r, s.k)}\\ \\text{cuadritos}$`, { kicker: `Las longitudes por ${s.k}`, col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X([1, 2, 3].find(i => i + 1 !== answer(G.r).k)), y: G.tY }, text: 'Arrastra el factor', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 5) + 1; if (v !== G.s.k || !G.touched[G.cur]) { G.s.k = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/tales-rectas.js
// El teorema de Tales (Preuniversitario, pu-ge-3; spec 2026-11-18-preuda-razonamiento-completo): rectas paralelas que cortan
// dos rectas que salen de un punto O dejan segmentos proporcionales: OA/AB = OA'/A'B'. Están OA, AB y OA'; se arrastra el
// punto B' sobre la segunda recta (de medio en medio) hasta que la recta BB' quede paralela a AA'.
// params = { rounds: [{ a, b, c }] }   (OA = a, AB = b, OA' = c)   state = { rounds: [{ d }] }   (A'B' de 0.5 a 12)
GAMES['tales-rectas'] = (() => {
  const need = r => r.b * r.c / r.a;
  let ok = (s, r) => Math.abs(s.d - need(r)) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: r => ({ d: need(r) === 2 ? 3 : 2 }),
    ok,
    solution: r => `A'B' = ${RK.num(need(r))}`,
    prompt: r => `OA = ${r.a}, AB = ${r.b}, OA' = ${r.c}. ¿Cuánto mide A'B' si BB' es paralela a AA'?`,
    foot: () => "Arrastra B' por la recta de arriba",
    layout(G) { G.O = { x: 24, y: G.H - 110 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { d: need(r) } : G.s, O = G.O, maxL = Math.max(r.a + r.b, r.c + 12), u = (G.W - 60) / maxL, ang = -0.55;
      const P1 = t => ({ x: O.x + t * u, y: O.y }), P2 = t => ({ x: O.x + t * u * Math.cos(ang), y: O.y + t * u * Math.sin(ang) });
      p.stroke(C.ink); p.strokeWeight(1.6); p.line(O.x, O.y, G.W - 16, O.y); const e = P2(maxL); p.line(O.x, O.y, e.x, e.y);
      const A = P1(r.a), B = P1(r.a + r.b), A2 = P2(r.c), B2 = P2(r.c + s.d), good = ok(s, r);
      p.stroke(C.sky); p.strokeWeight(2.2); p.line(A.x, A.y, A2.x, A2.y);
      p.stroke(good ? C.ok : C.coral); p.line(B.x, B.y, B2.x, B2.y);
      [[A, 'A'], [B, 'B'], [A2, "A'"], [O, 'O']].forEach(([q, t]) => { drawDot(p, C, q.x, q.y, 9, C.ink); TK.label(p, C, t, q.x, q.y + 14, C.mute, 10, 24); });
      RK.knob(p, C, B2.x, B2.y, C.brand); TK.label(p, C, "B'", B2.x, B2.y - 18, C.ink, 11, 24); G.B2 = B2;
      TK.label(p, C, String(r.a), (O.x + A.x) / 2, O.y + 14, C.ink, 10, 30); TK.label(p, C, String(r.b), (A.x + B.x) / 2, O.y + 14, C.ink, 10, 30);
      RK.strip(p, C, G.fb, `$\\dfrac{${r.a}}{${r.b}} ${VELO.on ? '\\;?\\;' : good ? '=' : '\\ne'} \\dfrac{${r.c}}{${RK.num(s.d)}}$`, { kicker: `A'B' = ${String(s.d)}`, col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.hypot(x - G.B2.x, y - G.B2.y) > 44) return false; G.grab = true; return true; },
    drag(G, x, y) {
      if (!G.grab) return false;
      const r = G.r, O = G.O, maxL = Math.max(r.a + r.b, r.c + 12), u = (G.W - 60) / maxL, ang = -0.55, t = ((x - O.x) * Math.cos(ang) + (y - O.y) * Math.sin(ang)) / u;
      const d = Math.max(0.5, Math.min(12, Math.round((t - r.c) * 2) / 2)); if (d !== G.s.d || !G.touched[G.cur]) { G.s.d = d; G.touch(); } return true;
    },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.B2.x, y: G.B2.y }, to: { x: G.B2.x + 30, y: G.B2.y - 18 }, text: "Arrastra B'", ty: G.O.y + 34 }),
    peek: G => ({ O: G.O, B2: G.B2 }),
  });
  return Object.assign(game, { answer: r => ({ d: need(r) }) });
})();
;
//#archivo js/games/corta-paralelogramo.js
// El área del paralelogramo (Preuniversitario, pu-ge-4; spec 2026-11-18-preuda-razonamiento-completo): un paralelogramo se
// corta y se vuelve un rectángulo de la misma base y la misma altura: área = base × altura (no base × lado inclinado). Está
// la altura y el lado inclinado; se arrastra la base hasta el área pedida. El triángulo recortado se ve pasar al otro lado.
// params = { rounds: [{ h, slant, target }] }   (slant: lado inclinado, solo de distractor)   state = { rounds: [{ b }] }   (base de 1 a 12)
GAMES['corta-paralelogramo'] = (() => {
  let ok = (s, r) => s.b * r.h === r.target;
  const answer = r => ({ b: r.target / r.h });
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ b: 1 }),
    ok,
    solution: r => `base ${r.target / r.h}`,
    prompt: r => `Altura ${r.h}, lado inclinado ${r.slant}. ¿Qué base da un área de ${r.target}?`,
    foot: () => 'Arrastra la base del paralelogramo',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, off = Math.sqrt(Math.max(0, r.slant ** 2 - r.h ** 2)), u = Math.min((G.W - 60) / (12 + off), (G.tY - 160) / r.h), x0 = 30, yb = G.tY - 50, good = ok(s, r);
      const pts = [[x0, yb], [x0 + s.b * u, yb], [x0 + (s.b + off) * u, yb - r.h * u], [x0 + off * u, yb - r.h * u]];
      p.stroke(C.ink); p.strokeWeight(1.6); p.fill(RK.al(p, good ? C.ok : C.sky, 120)); p.beginShape(); pts.forEach(q => p.vertex(...q)); p.endShape(p.CLOSE);
      p.noFill(); p.stroke(C.coral); p.drawingContext.setLineDash([5, 4]); p.rect(x0 + off * u, yb - r.h * u, s.b * u, r.h * u); p.drawingContext.setLineDash([]);
      p.stroke(C.brand); p.strokeWeight(1.4); p.line(x0 + off * u, yb, x0 + off * u, yb - r.h * u);
      TK.label(p, C, `h = ${r.h}`, x0 + off * u + 26, yb - r.h * u - 10, C.brand, 10, 50);
      TK.label(p, C, `${r.slant}`, x0 + off * u / 2 - 10, yb - r.h * u / 2, C.mute, 10, 30);
      TK.label(p, C, `base ${s.b}`, x0 + s.b * u / 2, yb + 12, C.ink, 10, 70);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 12, s.b - 1, i => (i % 2 === 1 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$${s.b} \\cdot ${r.h} = ${s.b * r.h}$`, { kicker: 'base × altura', col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X([2, 3, 5].find(i => i + 1 !== answer(G.r).b)), y: G.tY }, text: 'Arrastra la base', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 12) + 1; if (v !== G.s.b || !G.touched[G.cur]) { G.s.b = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/mide-circulo.js
// Radio, longitud y área del círculo (Preuniversitario, pu-ge-4; spec 2026-11-18-preuda-razonamiento-completo): L = 2πr y
// A = πr². Se arrastra el borde del círculo (radio de medio en medio) y se ven en vivo el diámetro, la longitud y el área
// (en múltiplos de π). Hay que lograr la medida pedida, sin confundir radio con diámetro.
// params = { rounds: [{ ask: 'L' | 'A' | 'd', target }] }   (L y A en múltiplos de π)   state = { rounds: [{ r }] }   (de 0.5 a 10)
GAMES['mide-circulo'] = (() => {
  const val = (ask, r) => (ask === 'L' ? 2 * r : ask === 'A' ? r * r : 2 * r);
  let ok = (s, r) => Math.abs(val(r.ask, s.r) - r.target) < 1e-9;
  const answer = r => ({ r: r.ask === 'A' ? Math.sqrt(r.target) : r.target / 2 });
  const show = v => RK.num(Math.round(v * 100) / 100);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ r: answer(r).r === 1 ? 2 : 1 }),
    ok,
    solution: r => `r = ${show(answer(r).r)}`,
    prompt: r => (r.ask === 'L' ? `Haz un círculo de longitud ${show(r.target)}π` : r.ask === 'A' ? `Haz un círculo de área ${show(r.target)}π` : `Haz un círculo de diámetro ${show(r.target)}`),
    foot: () => 'Arrastra el borde del círculo',
    layout(G) { G.c = { x: G.W / 2, y: 100 + (G.H - 280) / 2 }; G.R = Math.min(G.W / 2 - 24, (G.H - 280) / 2); G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, u = G.R / 10, good = ok(s, r);
      p.stroke(good ? C.ok : C.sky); p.strokeWeight(2.4); p.fill(RK.al(p, good ? C.ok : C.sky, 50)); p.circle(G.c.x, G.c.y, 2 * s.r * u);
      p.stroke(C.brand); p.strokeWeight(1.6); p.line(G.c.x, G.c.y, G.c.x + s.r * u, G.c.y); drawDot(p, C, G.c.x, G.c.y, 6, C.ink);
      RK.knob(p, C, G.c.x + s.r * u, G.c.y, C.brand); G.kx = G.c.x + s.r * u;
      TK.label(p, C, `r = ${show(s.r)}`, G.c.x + s.r * u / 2, G.c.y - 12, C.ink, 11, 70);
      [`d = ${show(2 * s.r)}`, `L = ${show(2 * s.r)}π`, `A = ${show(s.r * s.r)}π`].forEach((t, i) => TK.label(p, C, t, 20 + (i + 0.5) * (G.W - 40) / 3, G.c.y + G.R + 20, C.mute, 11, (G.W - 40) / 3));
      RK.strip(p, C, G.fb, r.ask === 'L' ? `$L = 2\\pi \\cdot ${show(s.r)} = ${show(2 * s.r)}\\pi$` : r.ask === 'A' ? `$A = \\pi \\cdot ${show(s.r)}^2 = ${show(s.r * s.r)}\\pi$` : `$d = 2 \\cdot ${show(s.r)} = ${show(2 * s.r)}$`, { col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.hypot(x - G.c.x, y - G.c.y) > G.R + 30) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.kx, y: G.c.y }, to: { x: G.kx + G.R * 0.25, y: G.c.y }, text: 'Arrastra el borde', ty: G.c.y + G.R + 40 }),
    peek: G => ({ c: G.c, R: G.R }),
  });
  game.move = (G, x, y) => { const v = Math.max(0.5, Math.min(10, Math.round(Math.hypot(x - G.c.x, y - G.c.y) / (G.R / 10) * 2) / 2)); if (v !== G.s.r || !G.touched[G.cur]) { G.s.r = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/triangulo-cuadricula.js
// Triángulo en la cuadrícula (Preuniversitario, pu-ge-5; spec 2026-11-18-preuda-razonamiento-completo): con la base sobre una
// línea de la cuadrícula, el área es base × altura ÷ 2, y la altura es qué tan lejos está el tercer vértice de esa línea
// (correrlo de lado no cambia el área). Se arrastra el vértice de arriba por los puntos de la cuadrícula hasta el área pedida.
// params = { rounds: [{ b, target }] }   (base de (0, 0) a (b, 0))   state = { rounds: [{ x, y }] }   (enteros, x de 0 a 8, y de 1 a 7)
GAMES['triangulo-cuadricula'] = (() => {
  let ok = (s, r) => r.b * s.y === 2 * r.target;
  const answer = r => ({ x: 1, y: 2 * r.target / r.b });
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ x: 2, y: 2 * r.target / r.b === 1 ? 2 : 1 }),
    ok,
    solution: r => `altura ${2 * r.target / r.b}`,
    prompt: r => `La base mide ${r.b}. Lleva el vértice a un punto que dé área ${r.target}`,
    foot: () => 'Arrastra el vértice de arriba por la cuadrícula',
    layout(G) { const s = Math.min(G.W - 40, G.H - 200); G.u = s / 8; G.o = { x: (G.W - s) / 2, y: 100 + s }; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, u = G.u, o = G.o, X = x => o.x + x * u, Y = y => o.y - y * u, good = ok(s, r);
      p.stroke(RK.al(p, C.line, 110)); p.strokeWeight(1); for (let i = 0; i <= 8; i++) { p.line(X(i), Y(0), X(i), Y(8)); p.line(X(0), Y(i), X(8), Y(i)); }
      p.stroke(C.ink); p.strokeWeight(2); p.fill(RK.al(p, good ? C.ok : C.sky, 120)); p.triangle(X(0), Y(0), X(r.b), Y(0), X(s.x), Y(s.y));
      p.stroke(C.brand); p.strokeWeight(1.4); p.drawingContext.setLineDash([4, 3]); p.line(X(s.x), Y(s.y), X(s.x), Y(0)); p.drawingContext.setLineDash([]);
      RK.knob(p, C, X(s.x), Y(s.y), C.brand);
      RK.strip(p, C, G.fb, `$\\dfrac{${r.b} \\cdot ${s.y}}{2} = ${RK.num(r.b * s.y / 2)}$`, { kicker: `altura ${s.y}`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const X = G.o.x + G.s.x * G.u, Y = G.o.y - G.s.y * G.u; if (Math.hypot(x - X, y - Y) > 40) return false; G.grab = true; return true; },
    drag(G, x, y) { if (!G.grab) return false; const nx = Math.max(0, Math.min(8, Math.round((x - G.o.x) / G.u))), ny = Math.max(1, Math.min(7, Math.round((G.o.y - y) / G.u))); if (nx !== G.s.x || ny !== G.s.y || !G.touched[G.cur]) { G.s.x = nx; G.s.y = ny; G.touch(); } return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.o.x + G.s.x * G.u, y: G.o.y - G.s.y * G.u }, to: { x: G.o.x + (G.s.x + 3) * G.u, y: G.o.y - G.s.y * G.u }, text: 'Arrastra el vértice', ty: G.o.y + 18 }),
    peek: G => ({ o: G.o, u: G.u }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/sombreado-resta.js
// El área sombreada es una resta (Preuniversitario, pu-ge-5; spec 2026-11-18-preuda-razonamiento-completo): la zona
// sombreada es la figura grande menos lo que se le quita. Un cuadrado con un círculo (o un cuadrado) adentro; se arrastra
// el tamaño de la figura de adentro y la cuenta «grande − chica» se ve en vivo, hasta que lo sombreado mida lo pedido.
// params = { rounds: [{ s, kind: 'circ' | 'sq', target }] }   (target: número o [a, b] = a − bπ)   state = { rounds: [{ t }] }   (radio o lado, de 1 a s)
GAMES['sombreado-resta'] = (() => {
  const shaded = (r, t) => (r.kind === 'circ' ? [r.s * r.s, t * t] : [r.s * r.s - t * t, 0]);
  let ok = (s, r) => { const [a, b] = shaded(r, s.t); return Array.isArray(r.target) ? a === r.target[0] && b === r.target[1] : a === r.target && b === 0; };
  const answer = r => { for (let t = 1; t <= r.s; t++) if (ok({ t }, r)) return { t }; return null; };
  const tt = (r, t) => { const [a, b] = shaded(r, t); return b ? `${a} - ${b}\\pi` : `${a}`; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ t: 1 }),
    ok,
    solution: r => `${r.kind === 'circ' ? 'radio' : 'lado'} ${answer(r).t}`,
    prompt: r => `Cuadrado de lado ${r.s}. Ajusta ${r.kind === 'circ' ? 'el círculo' : 'el cuadrado'} de adentro para que lo sombreado mida $${Array.isArray(r.target) ? `${r.target[0]} - ${r.target[1]}\\pi` : r.target}$`,
    foot: () => 'Arrastra el borde de la figura de adentro',
    layout(G) { const s = Math.min(G.W - 60, G.H - 210); G.box = { x: (G.W - s) / 2, y: 100, w: s }; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, b = G.box, u = b.w / r.s, cx = b.x + b.w / 2, cy = b.y + b.w / 2, good = ok(s, r);
      p.stroke(C.ink); p.strokeWeight(1.6); p.fill(good ? C.ok : C.sky); p.rect(b.x, b.y, b.w, b.w);
      p.fill(C.bg); p.stroke(C.ink); if (r.kind === 'circ') p.circle(cx, cy, 2 * s.t * u); else p.rect(cx - s.t * u / 2, cy - s.t * u / 2, s.t * u, s.t * u);
      const kx = r.kind === 'circ' ? cx + s.t * u : cx + s.t * u / 2; RK.knob(p, C, kx, cy, C.brand); G.kx = kx; G.cy = cy;
      TK.label(p, C, `${r.kind === 'circ' ? 'r' : 'lado'} = ${s.t}`, cx, cy + 14, C.ink, 11, 70);
      RK.strip(p, C, G.fb, `$${r.s}^2 - ${r.kind === 'circ' ? `\\pi \\cdot ${s.t}^2` : `${s.t}^2`} = ${tt(r, s.t)}$`, { kicker: 'grande − chica', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const b = G.box; if (!hitBox({ x: b.x, y: b.y, w: b.w, h: b.w }, x, y)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.kx, y: G.cy }, to: { x: G.kx + G.box.w * 0.15, y: G.cy }, text: 'Arrastra el borde', ty: G.box.y + G.box.w + 16 }),
    peek: G => ({ box: G.box }),
  });
  game.move = (G, x) => { const r = G.r, b = G.box, u = b.w / r.s, d = Math.abs(x - (b.x + b.w / 2)) / u, t = Math.max(1, Math.min(r.kind === 'circ' ? Math.floor(r.s / 2) : r.s - 1, Math.round(r.kind === 'circ' ? d : 2 * d))); if (t !== G.s.t || !G.touched[G.cur]) { G.s.t = t; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/prisma-capas.js
// El volumen de un prisma o un cilindro (Preuniversitario, pu-ge-6; spec 2026-11-18-preuda-razonamiento-completo): V = área de
// la base × altura: el sólido es una pila de capas iguales a la base. Se ve la base con su área; se arrastra la altura y las
// capas se apilan. Hay que llegar al volumen pedido.
// params = { rounds: [{ base: 'rect' | 'circ' | 'tri', dims: [..], target }] }   (circ: target en múltiplos de π)   state = { rounds: [{ h }] }   (de 1 a 10)
GAMES['prisma-capas'] = (() => {
  const A = r => (r.base === 'rect' ? r.dims[0] * r.dims[1] : r.base === 'tri' ? r.dims[0] * r.dims[1] / 2 : r.dims[0] ** 2);
  let ok = (s, r) => A(r) * s.h === r.target;
  const answer = r => ({ h: r.target / A(r) });
  const pi = r => (r.base === 'circ' ? '\\pi' : '');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ h: 1 }),
    ok,
    solution: r => `altura ${r.target / A(r)}`,
    prompt: r => `${r.base === 'rect' ? `Base de ${r.dims[0]} × ${r.dims[1]}` : r.base === 'tri' ? `Base triangular de base ${r.dims[0]} y altura ${r.dims[1]}` : `Cilindro de radio ${r.dims[0]}`}: ¿qué altura da volumen $${r.target}${pi(r)}$?`,
    foot: () => 'Arrastra la altura: cada capa es una copia de la base',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r), cx = G.W / 2, w = Math.min(150, G.W * 0.45), lh = Math.min(14, (G.tY - 190) / 10), yb = G.tY - 60;
      for (let i = 0; i < s.h; i++) {
        const y = yb - i * lh; p.stroke(C.bg); p.strokeWeight(1);
        p.fill(RK.al(p, good ? C.ok : i % 2 ? C.sky : C.mint, 220));
        if (r.base === 'circ') p.ellipse(cx, y, w, w * 0.32); else if (r.base === 'tri') p.triangle(cx - w / 2, y + 8, cx + w / 2, y + 8, cx + w * 0.1, y - 10); else p.quad(cx - w / 2, y + 8, cx + w / 2 - 20, y + 8, cx + w / 2, y - 8, cx - w / 2 + 20, y - 8);
      }
      TK.label(p, C, `base: $${A(r)}${pi(r)}$`, cx, yb + 28, C.mute, 11, 140);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 10, s.h - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$${A(r)}${pi(r)} \\cdot ${s.h} = ${A(r) * s.h}${pi(r)}$`, { kicker: `${s.h} capa${s.h > 1 ? 's' : ''}`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X([2, 3, 5].find(i => i + 1 !== answer(G.r).h)), y: G.tY }, text: 'Arrastra la altura', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 10) + 1; if (v !== G.s.h || !G.touched[G.cur]) { G.s.h = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/cono-tercio.js
// El cono es un tercio del cilindro (Preuniversitario, pu-ge-6; spec 2026-11-18-preuda-razonamiento-completo): un cono (o una
// pirámide) llena la tercera parte del cilindro (o prisma) de la misma base y altura: V = ⅓ · base · altura. Se arrastra la
// altura del cono; al lado, el cilindro igual con su agua a un tercio. Hay que llegar al volumen pedido.
// params = { rounds: [{ base: 'circ' | 'rect', dims: [..], target }] }   (circ: target en múltiplos de π)   state = { rounds: [{ h }] }   (de 1 a 12)
GAMES['cono-tercio'] = (() => {
  const A = r => (r.base === 'rect' ? r.dims[0] * r.dims[1] : r.dims[0] ** 2);
  const V = (r, h) => A(r) * h / 3;
  let ok = (s, r) => Math.abs(V(r, s.h) - r.target) < 1e-9;
  const answer = r => ({ h: 3 * r.target / A(r) });
  const pi = r => (r.base === 'circ' ? '\\pi' : '');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ h: 1 }),
    ok,
    solution: r => `altura ${3 * r.target / A(r)}`,
    prompt: r => `${r.base === 'circ' ? `Cono de radio ${r.dims[0]}` : `Pirámide de base ${r.dims[0]} × ${r.dims[1]}`}: ¿qué altura da volumen $${r.target}${pi(r)}$?`,
    foot: () => 'Arrastra la altura del cono',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r), yb = G.tY - 56, u = (G.tY - 190) / 12, w = Math.min(110, G.W * 0.3), hp = s.h * u, x1 = G.W * 0.3, x2 = G.W * 0.7;
      p.stroke(C.ink); p.strokeWeight(1.6); p.fill(RK.al(p, good ? C.ok : C.coral, 140)); p.triangle(x1 - w / 2, yb, x1 + w / 2, yb, x1, yb - hp); p.ellipse(x1, yb, w, w * 0.25);
      p.noFill(); p.rect(x2 - w / 2, yb - hp, w, hp); p.noStroke(); p.fill(RK.al(p, C.sky, 160)); p.rect(x2 - w / 2, yb - hp / 3, w, hp / 3);
      TK.label(p, C, 'cono', x1, yb + 22, C.mute, 10, 60); TK.label(p, C, 'cilindro: ⅓ lleno', x2, yb + 22, C.mute, 10, 120);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 12, s.h - 1, i => (i % 2 === 1 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$\\tfrac13 \\cdot ${A(r)}${pi(r)} \\cdot ${s.h} = ${RK.num(V(r, s.h))}${pi(r)}$`, { col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X([2, 4, 6].find(i => i + 1 !== answer(G.r).h)), y: G.tY }, text: 'Arrastra la altura', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 12) + 1; if (v !== G.s.h || !G.touched[G.cur]) { G.s.h = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/fila-pistas.js
// La fila con pistas (Preuniversitario, pu-or-1; spec 2026-11-18-preuda-razonamiento-completo): personas en fila, numeradas de
// izquierda a derecha, y pistas de orden. Se arrastran los nombres a los puestos; cada pista se marca ✓ cuando ya se cumple.
// Hay que acomodarlos a todos cumpliendo todas las pistas (la solución es única).
// params = { rounds: [{ names, clues: [{ t, a, b?, i?, k?, say }] }] }   state = { rounds: [{ arr }] }   (pistas: orden-kit.js)
GAMES['fila-pistas'] = ORD.slotGame({
  aspect: 1.3,
  prompt: r => `Acomoda a las ${r.names.length} personas en la fila`,
  slots: G => { const n = G.r.names.length, w = Math.min(64, (G.W - 30) / n - 6); return G.r.names.map((_, i) => ({ x: G.W / 2 - (n * (w + 6) - 6) / 2 + i * (w + 6), y: 116, w, h: 50 })); },
  label: i => `${i + 1}.º`,
  decor: G => { const { p, C } = G; p.stroke(C.line); p.strokeWeight(1); p.line(16, 172, G.W - 16, 172); TK.label(G.p, C, 'izquierda', 40, 182, C.mute, 9, 70); TK.label(G.p, C, 'derecha', G.W - 40, 182, C.mute, 9, 70); },
  clues: G => ({ x: 16, y: 200, w: G.W - 32 }),
});
;
//#archivo js/games/mesa-redonda.js
// La mesa redonda (Preuniversitario, pu-or-2; spec 2026-11-18-preuda-razonamiento-completo): girar a todos no cambia nada,
// así que la primera persona ya está sentada y las demás se ubican respecto a ella. Pistas: «frente a», «junto a», «justo a la
// derecha de» (en el sentido del reloj). Se arrastran los nombres a las sillas hasta cumplir todas las pistas.
// params = { rounds: [{ names, clues }] }   (names[0] va fija en la silla de arriba)   state = { rounds: [{ arr }] }
GAMES['mesa-redonda'] = (() => {
  const g = ORD.slotGame({
    circ: true,
    fixFirst: true,
    aspect: 1.6,
    prompt: r => `Sienta a las ${r.names.length} personas alrededor de la mesa`,
    slots: G => { const n = G.r.names.length, cx = G.W / 2, cy = 190, R = 80, w = 58; return G.r.names.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return { x: cx + R * Math.cos(a) - w / 2, y: cy + R * Math.sin(a) - 15, w, h: 30, lx: -100, ly: -100 }; }); },
    label: () => '',
    decor: G => { const { p, C } = G; p.stroke(C.line); p.strokeWeight(1.4); p.fill(RK.al(p, C.card, 200)); p.circle(G.W / 2, 190, 110); TK.label(p, C, 'mesa', G.W / 2, 190, C.mute, 10, 60); },
    clues: G => ({ x: 16, y: 292, w: G.W - 32 }),
    color: C => C.sky,
  });
  return g;
})();
;
//#archivo js/games/descarta-casos.js
// Probar y descartar (Preuniversitario, pu-or-1 a pu-or-4; spec 2026-11-18-preuda-razonamiento-completo): cuando las pistas
// dejan pocas posibilidades, se escriben todas y se tachan las que chocan con alguna pista. Hay tarjetas con acomodos
// posibles y fichas con las pistas; se arrastra una pista sobre la tarjeta que la incumple y esa tarjeta queda tachada (si la
// pista sí se cumple en esa tarjeta, no pasa nada). Hay que dejar en pie solo el acomodo que cumple todo.
// params = { rounds: [{ cands: [[nombres]], clues, circ? }] }   state = { rounds: [{ out: [índices de tarjetas tachadas] }] }
GAMES['descarta-casos'] = (() => {
  const good = r => r.cands.findIndex(a => r.clues.every(c => ORD.sat(a, c, !!r.circ)));
  let ok = (s, r) => s.out.length === r.cands.length - 1 && !s.out.includes(good(r));
  const answer = r => ({ out: r.cands.map((_, i) => i).filter(i => i !== good(r)) });
  const lay = G => { const n = G.r.cands.length, w = G.W - 40, h = Math.min(34, (G.H * 0.42) / n - 6); G.cards = G.r.cands.map((_, i) => ({ i, x: 20, y: 100 + i * (h + 6), w, h })); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: () => ({ out: [] }),
    ok,
    answered: s => s.out.length > 0,
    solution: r => r.cands[good(r)].join(', '),
    prompt: () => 'Tacha cada acomodo con la pista que incumple',
    foot: () => 'Arrastra una pista sobre la tarjeta que la incumple',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s;
      G.cards.forEach(b => { const off = s.out.includes(b.i); RK.chip(p, C, b, r.cands[b.i].join(' · '), { on: !off, col: off ? C.line : ok(s, r) ? C.ok : C.sky, size: 12 }); if (off) { p.stroke(C.bad); p.strokeWeight(2); p.line(b.x + 6, b.y + b.h / 2, b.x + b.w - 6, b.y + b.h / 2); } });
      const y0 = G.cards[G.cards.length - 1].y + 50, n = r.clues.length, w = G.W - 32;
      G.clueBoxes = r.clues.map((c, i) => ({ i, x: 16, y: y0 + i * 30, w, h: 26 }));
      G.clueBoxes.forEach(b => { if (G.drag?.i !== b.i) RK.chip(p, C, b, r.clues[b.i].say, { size: 10, col: C.mint }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 13, w, h: 26 }, r.clues[G.drag.i].say, { on: true, size: 10 });
      RK.strip(p, C, G.fb, `$\\text{quedan ${r.cands.length - s.out.length} de ${r.cands.length}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const b = (G.clueBoxes || []).find(b => hitBox(b, x, y)); if (b) { G.drag = { i: b.i, x, y }; return true; }
      const c = G.cards.find(c => hitBox(c, x, y)); if (c && G.s.out.includes(c.i)) { G.s.out.splice(G.s.out.indexOf(c.i), 1); G.touch(); return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const c = G.cards.find(c => hitBox(c, x, y)); if (!c || G.s.out.includes(c.i)) return;
      if (ORD.sat(G.r.cands[c.i], G.r.clues[d.i], !!G.r.circ) === false) { G.s.out.push(c.i); G.touch(); }
    },
    demo(G) { const b = G.clueBoxes?.[0], c = G.cards?.[0]; return b && c ? { from: { x: b.x + b.w / 2, y: b.y + 13 }, to: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, text: 'Arrastra la pista a una tarjeta', ty: b.y - 12 } : null; },
    peek: G => ({ cards: G.cards, clues: G.clueBoxes }),
  });
  return Object.assign(game, { answer, good });
})();
;
//#archivo js/games/ronda-saltos.js
// La ronda que cuenta (Preuniversitario, pu-or-2; spec 2026-11-18-preuda-razonamiento-completo): n personas en círculo; se
// cuenta desde la persona 1 en el sentido del reloj y cada k-ésima sale de la ronda, y se sigue contando desde la siguiente.
// ¿Quién queda de último? Se arrastra la corona hasta la persona que crees que se queda; el juego muestra, en el orden en que
// salen, quiénes van saliendo hasta donde va tu corona, para que puedas seguir la cuenta tú mismo.
// params = { rounds: [{ n, k }] }   state = { rounds: [{ pick }] }   (pick: número de la persona, de 1 a n)
GAMES['ronda-saltos'] = (() => {
  const order = r => { const ring = Array.from({ length: r.n }, (_, i) => i + 1), out = []; let i = 0; while (ring.length > 1) { i = (i + r.k - 1) % ring.length; out.push(ring.splice(i, 1)[0]); } return { out, last: ring[0] }; };
  let ok = (s, r) => s.pick === order(r).last;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.4,
    init: () => ({ pick: null }),
    ok,
    answered: s => s.pick != null,
    solution: r => `queda la persona ${order(r).last}`,
    prompt: r => `${r.n} personas en ronda; sale cada ${r.k}.ª al contar. ¿Quién queda?`,
    foot: () => 'Arrastra la corona hasta la persona que se queda',
    layout(G) { G.c = { x: G.W / 2, y: 196 }; G.R = Math.min(G.W / 2 - 40, 92); G.crown = { x: G.W / 2 - 30, y: G.c.y + G.R + 30, w: 60, h: 30 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { pick: order(r).last } : G.s, o = order(r);
      for (let i = 0; i < r.n; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / r.n, x = G.c.x + G.R * Math.cos(a), y = G.c.y + G.R * Math.sin(a), me = s.pick === i + 1;
        p.stroke(C.ink); p.strokeWeight(1.4); p.fill(me ? (G.locked ? (ok(s, r) ? C.ok : C.bad) : C.sun) : C.card); p.circle(x, y, 30);
        TK.label(p, C, String(i + 1), x, y, inkOn(me ? C.sun : C.card), 12, 26);
        if (me) { p.noStroke(); p.fill(C.brand); p.triangle(x - 10, y - 18, x + 10, y - 18, x, y - 30); p.triangle(x - 10, y - 18, x - 4, y - 18, x - 10, y - 28); p.triangle(x + 10, y - 18, x + 4, y - 18, x + 10, y - 28); }
      }
      TK.label(p, C, '↻ se cuenta así', G.c.x, G.c.y, C.mute, 10, 100);
      if (!G.drag && s.pick == null) RK.chip(p, C, G.crown, 'corona', { on: true, col: C.brand, size: 11 });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 30, y: G.drag.y - 15, w: 60, h: 30 }, 'corona', { on: true, col: C.brand, size: 11 });
      RK.strip(p, C, G.fb, G.locked ? `$\\text{salen: ${o.out.join(', ')}}$` : `$\\text{cuenta de ${r.k} en ${r.k}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 14 });
    },
    press(G, x, y) {
      if (G.s.pick == null && hitBox(G.crown, x, y)) { G.drag = { x, y }; return true; }
      if (G.s.pick != null) { const i = G.s.pick - 1, a = -Math.PI / 2 + i * 2 * Math.PI / G.r.n; if (Math.hypot(x - (G.c.x + G.R * Math.cos(a)), y - (G.c.y + G.R * Math.sin(a))) < 24) { G.drag = { x, y }; G.s.pick = null; return true; } }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      for (let i = 0; i < G.r.n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / G.r.n; if (Math.hypot(x - (G.c.x + G.R * Math.cos(a)), y - (G.c.y + G.R * Math.sin(a))) < 26) { G.s.pick = i + 1; break; } }
      G.touch();
    },
    demo: G => ({ from: { x: G.crown.x + 30, y: G.crown.y + 15 }, to: { x: G.c.x, y: G.c.y - G.R }, text: 'Arrastra la corona', ty: G.crown.y - 14 }),
    peek: G => ({ c: G.c, R: G.R, crown: G.crown }),
  });
  return Object.assign(game, { answer: r => ({ pick: order(r).last }), order });
})();
;
//#archivo js/games/tabla-cruces.js
// La tabla de doble entrada (Preuniversitario, pu-or-3; spec 2026-11-18-preuda-razonamiento-completo): personas en las filas
// y opciones en las columnas; cada fila y cada columna tiene un solo ✓. Las pistas negativas («Lina no estudia Medicina»)
// ya vienen tachadas con ✗ en la tabla. Se arrastran las fichas ✓ (una por persona) a las casillas; una casilla tachada no
// recibe ✓. Hay que dejar un ✓ por fila y por columna que cumpla todas las pistas.
// params = { rounds: [{ rows, cols, clues: [{ t: 'not' | 'is', a, v, say }] }] }   (a: índice de fila, v: de columna)
// state = { rounds: [{ pick: [columna | null por fila] }] }
GAMES['tabla-cruces'] = (() => {
  const crossed = (r, a, v) => r.clues.some(c => c.t === 'not' && c.a === a && c.v === v);
  const valid = (r, pick) => pick.every(x => x != null) && new Set(pick).size === pick.length && r.clues.every(c => (c.t === 'not' ? pick[c.a] !== c.v : pick[c.a] === c.v));
  const solutions = r => ORD.perms(r.cols.map((_, i) => i)).filter(p => valid(r, p));
  let ok = (s, r) => valid(r, s.pick);
  const answer = r => ({ pick: solutions(r)[0] });
  const lay = G => { const r = G.r, cw = Math.min(64, (G.W - 90) / r.cols.length), ch = 34; G.cell = (a, v) => ({ x: 84 + v * cw, y: 128 + a * ch, w: cw - 4, h: ch - 4 }); G.cw = cw; G.ch = ch; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ pick: r.rows.map(() => null) }),
    ok,
    answered: s => s.pick.some(x => x != null),
    solution: r => answer(r).pick.map((v, a) => `${r.rows[a]}: ${r.cols[v]}`).join(', '),
    prompt: () => 'Pon un ✓ por fila y por columna',
    foot: () => 'Arrastra las fichas ✓ a la tabla; sácalas para quitarlas',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r);
      r.cols.forEach((c, v) => TK.label(p, C, c, 84 + v * G.cw + (G.cw - 4) / 2, 116, C.ink, 10, G.cw));
      r.rows.forEach((nm, a) => { TK.label(p, C, nm, 44, 128 + a * G.ch + (G.ch - 4) / 2, C.ink, 11, 76); r.cols.forEach((_, v) => { const b = G.cell(a, v); p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 180)); p.rect(b.x, b.y, b.w, b.h, 4); if (crossed(r, a, v)) TK.label(p, C, '✗', b.x + b.w / 2, b.y + b.h / 2, C.bad, 14, b.w); else if (s.pick[a] === v && G.drag?.a !== a) TK.label(p, C, '✓', b.x + b.w / 2, b.y + b.h / 2, good ? C.ok : C.sky, 16, b.w); }); });
      const left = r.rows.length - s.pick.filter(x => x != null).length - (G.drag && G.drag.a == null ? 1 : 0), ty = 128 + r.rows.length * G.ch + 14;
      G.src = { x: G.W / 2 - 40, y: ty, w: 80, h: 30 };
      if (left > 0) RK.chip(p, C, G.src, `✓ × ${left}`, { on: true, col: C.brand, size: 12 });
      const pos = r.clues.filter(c => c.t === 'is');
      pos.forEach((c, i) => TK.label(p, C, c.say, G.W / 2, ty + 44 + i * 14, C.mute, 10, G.W - 30));
      if (G.drag) TK.label(p, C, '✓', G.drag.x, G.drag.y, C.brand, 22, 30);
      RK.strip(p, C, G.fb, good ? '$\\text{un ✓ por fila y por columna}$' : '$\\text{cada fila y cada columna: un solo ✓}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) {
      if (G.src && hitBox(G.src, x, y)) { G.drag = { a: null, x, y }; return true; }
      for (let a = 0; a < G.r.rows.length; a++) { const v = G.s.pick[a]; if (v != null && hitBox(G.cell(a, v), x, y)) { G.drag = { a, x, y }; return true; } }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return; const r = G.r;
      if (d.a != null) G.s.pick[d.a] = null;
      for (let a = 0; a < r.rows.length; a++) for (let v = 0; v < r.cols.length; v++) if (hitBox(G.cell(a, v), x, y) && !crossed(r, a, v)) { G.s.pick[a] = v; }
      G.touch();
    },
    demo(G) { const r = G.r, sol = answer(r).pick, v = r.cols.findIndex((_, k) => k !== sol[0] && !crossed(r, 0, k)), b = G.cell(0, v < 0 ? 0 : v); return G.src ? { from: { x: G.src.x + 40, y: G.src.y + 15 }, to: { x: b.x + b.w / 2, y: b.y + b.h / 2 }, text: 'Arrastra un ✓', ty: G.src.y - 12 } : null; },
    peek: G => ({ src: G.src }),
  });
  return Object.assign(game, { answer, solutions });
})();
;
//#archivo js/games/casilleros.js
// Los casilleros (Preuniversitario, pu-or-3; spec 2026-11-18-preuda-razonamiento-completo): cada persona guarda una cosa
// distinta en su casillero. Pistas: «la mochila no es de Ana», «el balón está en el casillero de Beto». Se arrastran las
// cosas a los casilleros hasta cumplir todas las pistas (una cosa por casillero).
// params = { rounds: [{ people, names, clues }] }   (names: cosas; pistas at / notAt con i = índice de la persona)
// state = { rounds: [{ arr }] }
GAMES['casilleros'] = ORD.slotGame({
  aspect: 1.3,
  prompt: () => '¿Qué guarda cada uno en su casillero?',
  slots: G => { const n = G.r.people.length, w = Math.min(70, (G.W - 30) / n - 6); return G.r.people.map((_, i) => ({ x: G.W / 2 - (n * (w + 6) - 6) / 2 + i * (w + 6), y: 128, w, h: 50 })); },
  label: (i, r) => r.people[i],
  decor: G => { const { p, C, r } = G, n = r.people.length, w = Math.min(70, (G.W - 30) / n - 6); for (let i = 0; i < n; i++) { const x = G.W / 2 - (n * (w + 6) - 6) / 2 + i * (w + 6); p.stroke(C.line); p.strokeWeight(1.2); p.fill(RK.al(p, C.card, 200)); p.rect(x - 3, 106, w + 6, 82, 4); p.line(x + w - 8, 112, x + w - 8, 120); } },
  clues: G => ({ x: 16, y: 206, w: G.W - 32 }),
  color: C => C.coral,
});
;
//#archivo js/games/comite-reglas.js
// El comité con reglas (Preuniversitario, pu-or-4; spec 2026-11-18-preuda-razonamiento-completo): se elige un grupo de k
// personas con condiciones como «si F está, G no», «H va solo si J va», «L tiene que ir». Se arrastran personas al comité
// (y de vuelta) y cada regla se marca ✓ o ✗ en vivo. Hay que armar un comité válido que cumpla lo que pide la ronda.
// params = { rounds: [{ names, k, rules: [{ t, a, b?, say }], need?: [nombres] }] }
//   t: 'ifNot' (si a, no b) · 'onlyIf' (a solo si b) · 'must' (a va) · 'out' (a no va) · 'either' (va a o va b)
// state = { rounds: [{ in: [nombres] }] }
GAMES['comite-reglas'] = (() => {
  const rule = (c, S) => { const A = S.includes(c.a), B = S.includes(c.b); switch (c.t) {
    case 'ifNot': return !(A && B); case 'onlyIf': return !A || B; case 'must': return A; case 'out': return !A; case 'either': return A || B; default: return false; } };
  const valid = (r, S) => S.length === r.k && r.rules.every(c => rule(c, S));
  let ok = (s, r) => valid(r, s.in) && (r.need || []).every(n => s.in.includes(n));
  const combos = (list, k) => (k === 0 ? [[]] : list.flatMap((x, i) => combos(list.slice(i + 1), k - 1).map(c => [x, ...c])));
  const answer = r => ({ in: combos(r.names, r.k).find(S => ok({ in: S }, r)) });
  const lay = G => { const n = G.r.names.length, w = Math.min(54, (G.W - 20) / n - 4); G.home = G.r.names.map((nm, i) => ({ nm, x: G.W / 2 - (n * (w + 4) - 4) / 2 + i * (w + 4), y: 108, w, h: 30 })); G.box = { x: 24, y: 152, w: G.W - 48, h: 54 }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ in: [] }),
    ok,
    answered: s => s.in.length > 0,
    solution: r => answer(r).in.join(', '),
    prompt: r => `Arma un comité de ${r.k}${r.need ? ` con ${r.need.join(' y ')}` : ''} que cumpla las reglas`,
    foot: () => 'Arrastra personas al comité y de vuelta',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r);
      G.home.forEach(b => { if (!s.in.includes(b.nm) && G.drag?.nm !== b.nm) RK.chip(p, C, b, b.nm, { size: 12, col: C.sky }); });
      p.stroke(good ? C.ok : C.brand); p.strokeWeight(1.4); p.fill(RK.al(p, C.brand, 20)); p.rect(G.box.x, G.box.y, G.box.w, G.box.h, 12);
      TK.label(p, C, `comité (${s.in.length} de ${r.k})`, G.box.x + 60, G.box.y - 8, C.mute, 10, 120);
      const w = G.home[0].w; G.inBoxes = s.in.map((nm, i) => ({ nm, x: G.box.x + 10 + i * (w + 6), y: G.box.y + 12, w, h: 30 }));
      G.inBoxes.forEach(b => { if (G.drag?.nm !== b.nm) RK.chip(p, C, b, b.nm, { on: true, size: 12, col: good ? C.ok : C.mint }); });
      r.rules.forEach((c, i) => { const v = rule(c, s.in); TK.label(p, C, `${VELO.on ? '·' : v ? '✓' : '✗'} ${c.say}`, G.W / 2, 226 + i * 15, VELO.on ? C.ink : v ? C.ok : C.bad, 10, G.W - 30); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 15, w, h: 30 }, G.drag.nm, { on: true, col: C.brand, size: 12 });
      RK.strip(p, C, G.fb, good || (VELO.on && s.in.length >= r.k) ? `$\\text{${s.in.join(', ')}}$` : `$\\text{faltan ${Math.max(0, r.k - s.in.length)}}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) {
      const b = [...(G.inBoxes || []), ...G.home.filter(b => !G.s.in.includes(b.nm))].find(b => hitBox(b, x, y)); if (!b) return false;
      G.drag = { nm: b.nm, x, y }; return true;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return; const S = G.s.in, inside = hitBox({ x: G.box.x - 6, y: G.box.y - 10, w: G.box.w + 12, h: G.box.h + 20 }, x, y);
      if (inside && !S.includes(d.nm) && S.length < G.r.k) S.push(d.nm); else if (!inside && S.includes(d.nm)) S.splice(S.indexOf(d.nm), 1);
      G.touch();
    },
    demo(G) { const b = G.home[G.home.length - 1]; return { from: { x: b.x + b.w / 2, y: b.y + 15 }, to: { x: G.box.x + 40, y: G.box.y + 27 }, text: 'Arrastra al comité', ty: G.box.y + G.box.h + 12 }; },
    peek: G => ({ home: G.home, box: G.box }),
  });
  return Object.assign(game, { answer, rule, combos, valid });
})();
;
//#archivo js/games/tiene-podria.js
// Tiene que, podría o no puede (Preuniversitario, pu-or-4; spec 2026-11-18-preuda-razonamiento-completo): con varias
// soluciones posibles, una afirmación es necesaria si pasa en todas, posible si pasa en alguna e imposible si no pasa en
// ninguna. Arriba hay un banco de pruebas: se arrastran personas al comité y se ve si cumple las reglas (así se exploran
// los casos). Abajo, cada afirmación se arrastra a su zona: «tiene que», «podría» o «no puede».
// params = { rounds: [{ names, k, rules, claims: [{ t: 'in' | 'out' | 'both', a, b?, say }] }] }   (reglas como en comite-reglas)
// state = { rounds: [{ in: [nombres], zone: [0 | 1 | 2 | null por afirmación] }] }   (0 tiene que · 1 podría · 2 no puede)
GAMES['tiene-podria'] = (() => {
  const CR = () => GAMES['comite-reglas'];
  const cases = r => CR().combos(r.names, r.k).filter(S => CR().valid(r, S));
  const holds = (c, S) => (c.t === 'in' ? S.includes(c.a) : c.t === 'out' ? !S.includes(c.a) : S.includes(c.a) && S.includes(c.b));
  const kind = (r, c) => { const L = cases(r), n = L.filter(S => holds(c, S)).length; return n === L.length ? 0 : n > 0 ? 1 : 2; };
  let ok = (s, r) => r.claims.every((c, i) => s.zone[i] === kind(r, c));
  const answer = r => ({ in: [], zone: r.claims.map(c => kind(r, c)) });
  const ZN = ['tiene que', 'podría', 'no puede'];
  const lay = G => { const n = G.r.names.length, w = Math.min(50, (G.W - 20) / n - 4); const y0 = 106 + G.r.rules.length * 13; G.home = G.r.names.map((nm, i) => ({ nm, x: G.W / 2 - (n * (w + 4) - 4) / 2 + i * (w + 4), y: y0, w, h: 26 })); G.box = { x: 24, y: y0 + 34, w: G.W - 48, h: 40 }; const zw = (G.W - 32) / 3; G.zones = ZN.map((t, z) => ({ z, x: 16 + z * zw, y: G.H - 190, w: zw - 6, h: 76 })); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.75,
    init: r => ({ in: [], zone: r.claims.map(() => null) }),
    ok,
    answered: s => s.zone.some(z => z != null),
    solution: r => r.claims.map(c => `${c.say}: ${ZN[kind(r, c)]}`).join('; '),
    prompt: r => `Comités de ${r.k}: ¿tiene que pasar, podría o no puede?`,
    foot: () => 'Prueba casos arriba; arrastra cada afirmación a su zona',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, w = G.home[0].w;
      G.home.forEach(b => { if (!s.in.includes(b.nm) && G.drag?.nm !== b.nm) RK.chip(p, C, b, b.nm, { size: 11, col: C.sky }); });
      const v = CR().valid(r, s.in);
      p.stroke(s.in.length === r.k && !VELO.on ? (v ? C.ok : C.bad) : C.line); p.strokeWeight(1.4); p.fill(RK.al(p, C.brand, 16)); p.rect(G.box.x, G.box.y, G.box.w, G.box.h, 10);
      G.inBoxes = s.in.map((nm, i) => ({ nm, x: G.box.x + 8 + i * (w + 4), y: G.box.y + 7, w, h: 26 }));
      G.inBoxes.forEach(b => { if (G.drag?.nm !== b.nm) RK.chip(p, C, b, b.nm, { on: true, size: 11, col: C.mint }); });
      TK.label(p, C, s.in.length < r.k ? `prueba un caso (${s.in.length} de ${r.k})` : VELO.on ? 'un caso posible de prueba' : v ? 'este caso cumple las reglas' : 'este caso no cumple', G.W / 2, G.box.y + G.box.h + 10, s.in.length < r.k || VELO.on ? C.mute : v ? C.ok : C.bad, 10, G.W - 30);
      r.rules.forEach((c, i) => TK.label(p, C, c.say, G.W / 2, 100 + i * 13, C.ink, 10, G.W - 30));
      G.zones.forEach(z => { p.stroke(C.line); p.strokeWeight(1.2); p.fill(RK.al(p, C.card, 170)); p.rect(z.x, z.y, z.w, z.h, 8); TK.label(p, C, ZN[z.z], z.x + z.w / 2, z.y + 10, C.ink, 10, z.w); });
      const cw = G.W - 40, n = r.claims.length;
      G.claimBoxes = r.claims.map((c, i) => { const zi = s.zone[i]; if (zi == null) return { i, x: 20, y: G.box.y + G.box.h + 24 + i * 25, w: cw, h: 22 }; const z = G.zones[zi], k = r.claims.slice(0, i).filter((_, j) => s.zone[j] === zi).length; return { i, x: z.x + 3, y: z.y + 20 + k * 18, w: z.w - 6, h: 16 }; });
      G.claimBoxes.forEach(b => { if (G.drag?.ci !== b.i) RK.chip(p, C, b, r.claims[b.i].say, { on: s.zone[b.i] != null, size: s.zone[b.i] == null ? 10 : 8, col: G.locked ? (s.zone[b.i] === kind(r, r.claims[b.i]) ? C.ok : C.bad) : C.coral }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 70, y: G.drag.y - 11, w: 140, h: 22 }, G.drag.nm ?? r.claims[G.drag.ci].say, { on: true, col: C.brand, size: 10 });
      RK.strip(p, C, G.fb, `$\\text{${s.zone.filter(z => z != null).length} de ${n} afirmaciones ubicadas}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 14 });
    },
    press(G, x, y) {
      const c = (G.claimBoxes || []).find(b => hitBox(b, x, y)); if (c) { G.drag = { ci: c.i, x, y }; return true; }
      const b = [...(G.inBoxes || []), ...G.home.filter(b => !G.s.in.includes(b.nm))].find(b => hitBox(b, x, y)); if (b) { G.drag = { nm: b.nm, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      if (d.ci != null) { const z = G.zones.find(z => hitBox(z, x, y)); G.s.zone[d.ci] = z ? z.z : null; G.touch(); return; }
      const S = G.s.in, inside = hitBox({ x: G.box.x - 6, y: G.box.y - 10, w: G.box.w + 12, h: G.box.h + 20 }, x, y);
      if (inside && !S.includes(d.nm) && S.length < G.r.k) S.push(d.nm); else if (!inside && S.includes(d.nm)) S.splice(S.indexOf(d.nm), 1);
    },
    demo(G) { const c = G.claimBoxes?.find(b => G.s.zone[b.i] == null); if (!c) return null; const z = G.zones[(kind(G.r, G.r.claims[c.i]) + 1) % 3]; return { from: { x: c.x + c.w / 2, y: c.y + 11 }, to: { x: z.x + z.w / 2, y: z.y + 40 }, text: 'Arrastra a una zona', ty: z.y - 10 }; },
    peek: G => ({ zones: G.zones, claims: G.claimBoxes }),
  });
  return Object.assign(game, { answer, kind, cases });
})();
;
//#archivo js/games/velocidad-media.js
// La velocidad media (Preuniversitario, pu-pr-3; spec 2026-11-18-preuda-razonamiento-completo): la velocidad media es la
// distancia total entre el tiempo total, no el promedio de las velocidades. Un viaje de dos tramos; arriba las barras del
// tiempo de cada tramo. Se arrastra una velocidad constante y su barra de tiempo debe igualar la suma de las otras dos.
// params = { rounds: [{ legs: [[km, km/h], [km, km/h]] }] }   state = { rounds: [{ v }] }   (km/h, de 5 en 5 hasta 120)
GAMES['velocidad-media'] = (() => {
  const D = r => r.legs[0][0] + r.legs[1][0], T = r => r.legs[0][0] / r.legs[0][1] + r.legs[1][0] / r.legs[1][1];
  const need = r => D(r) / T(r);
  let ok = (s, r) => Math.abs(s.v - need(r)) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => { const avg = (r.legs[0][1] + r.legs[1][1]) / 2; const a5 = Math.round(avg / 5) * 5; return { v: a5 === need(r) ? 10 : a5 }; },
    ok,
    solution: r => `${RK.num(need(r))} km/h`,
    prompt: r => `${r.legs[0][0]} km a ${r.legs[0][1]} km/h y ${r.legs[1][0]} km a ${r.legs[1][1]} km/h. ¿Velocidad media?`,
    foot: () => 'Arrastra la velocidad que hace el viaje en el mismo tiempo',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: need(r) } : G.s, t1 = r.legs[0][0] / r.legs[0][1], t2 = r.legs[1][0] / r.legs[1][1], tv = D(r) / s.v, u = (G.W - 60) / Math.max(T(r), tv) / 1.1, good = ok(s, r);
      TK.label(p, C, 'tiempo del viaje real', G.W / 2, 104, C.mute, 10, 200);
      p.noStroke(); p.fill(C.sky); p.rect(30, 114, t1 * u, 24, 3); p.fill(C.coral); p.rect(30 + t1 * u, 114, t2 * u, 24, 3);
      TK.label(p, C, `${RK.num(t1)} h + ${RK.num(t2)} h = ${RK.num(T(r))} h`, G.W / 2, 150, C.ink, 11, G.W - 30);
      TK.label(p, C, `a ${s.v} km/h constante`, G.W / 2, 176, C.mute, 10, 200);
      p.fill(good ? C.ok : C.mint); p.rect(30, 186, tv * u, 24, 3);
      TK.label(p, C, `${D(r)} km ÷ ${s.v} = ${RK.num(Math.round(tv * 100) / 100)} h`, G.W / 2, 222, C.ink, 11, G.W - 30);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 24, s.v / 5 - 1, i => ((i + 1) % 4 === 0 ? String((i + 1) * 5) : null));
      RK.strip(p, C, G.fb, `$v_m = \\dfrac{${D(r)}}{${RK.num(T(r))}} ${VELO.on ? '\\;?\\;' : good ? '=' : '\\ne'} ${s.v}$`, { kicker: 'Distancia total ÷ tiempo total', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.v / 5 - 1), y: G.tY }, to: { x: G.X(Math.min(23, G.s.v / 5 + 2)), y: G.tY }, text: 'Arrastra la velocidad', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = (RK.pick(x, 30, G.W - 30, 24) + 1) * 5; if (v !== G.s.v || !G.touched[G.cur]) { G.s.v = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ v: need(r) }) });
})();
;
//#archivo js/games/arbol-opciones.js
// El árbol de opciones (Preuniversitario, pu-co-1; spec 2026-11-18-preuda-razonamiento-completo): si cada decisión se toma
// después de la anterior, el árbol se abre en cada nivel y las hojas son el producto de las opciones. Se conocen el total y
// casi todos los niveles; se arrastran las ramas del nivel que falta y el árbol cuenta sus hojas.
// params = { rounds: [{ levels: [{ name, n }], miss, total }] }   (miss: nivel que falta)   state = { rounds: [{ k }] }   (de 1 a 8)
GAMES['arbol-opciones'] = (() => {
  const prod = (r, k) => r.levels.reduce((a, l, i) => a * (i === r.miss ? k : l.n), 1);
  let ok = (s, r) => prod(r, s.k) === r.total;
  const answer = r => ({ k: r.levels[r.miss].n });
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ k: r.levels[r.miss].n === 1 ? 2 : 1 }),
    ok,
    solution: r => `${r.levels[r.miss].n} ${r.levels[r.miss].name}`,
    prompt: r => `${r.total} combinaciones en total. ¿Cuántas opciones de ${r.levels[r.miss].name}?`,
    foot: () => 'Arrastra cuántas ramas tiene el nivel que falta',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, ns = r.levels.map((l, i) => (i === r.miss ? s.k : l.n)), L = ns.length, top = 104, H = G.tY - 150, good = ok(s, r);
      let nodes = [{ x: G.W / 2, y: top }];
      ns.forEach((n, lv) => {
        const y = top + (lv + 1) * H / L, total = nodes.length * n, w = (G.W - 40) / total, next = [];
        nodes.forEach((nd, j) => { for (let b = 0; b < n; b++) { const x = 20 + (j * n + b + 0.5) * w; p.stroke(lv === r.miss ? (good ? C.ok : C.coral) : C.line); p.strokeWeight(total > 40 ? 0.6 : 1.2); p.line(nd.x, nd.y, x, y); next.push({ x, y }); } });
        TK.label(p, C, `${r.levels[lv].name}: ${n}`, 54, y - H / L / 2, lv === r.miss ? C.coral : C.mute, 9, 100);
        nodes = next;
      });
      if (nodes.length <= 60) nodes.forEach(nd => drawDot(p, C, nd.x, nd.y, 4, good ? C.ok : C.sky));
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 8, s.k - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$${ns.join(' \\cdot ')} = ${prod(r, s.k)}\\ \\text{hojas}$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k - 1), y: G.tY }, to: { x: G.X([5, 6, 7].find(i => i + 1 !== answer(G.r).k)), y: G.tY }, text: 'Arrastra las ramas', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 8) + 1; if (v !== G.s.k || !G.touched[G.cur]) { G.s.k = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/placas-codigo.js
// Contar códigos casilla por casilla (Preuniversitario, pu-co-1 y pu-co-2; spec 2026-11-18-preuda-razonamiento-completo): en
// un código cada casilla tiene sus opciones; si no se puede repetir, cada casilla tiene una menos que la anterior. Se arrastra
// a cada casilla la ficha con su número de opciones; el juego multiplica.
// params = { rounds: [{ slots: [rótulo], rule, want: [n], tray: [n], ask? }] }   (ask: la pregunta; por defecto «¿Cuántos códigos hay?»)   state = { rounds: [{ put: [índice de ficha | null] }] }
GAMES['placas-codigo'] = (() => {
  let ok = (s, r) => r.want.every((w, i) => s.put[i] != null && r.tray[s.put[i]] === w);
  const answer = r => { const used = new Set(); return { put: r.want.map(w => { const i = r.tray.findIndex((t, k) => t === w && !used.has(k)); used.add(i); return i; }) }; };
  const lay = G => { const n = G.r.slots.length, w = Math.min(58, (G.W - 30) / n - 6); G.boxes = G.r.slots.map((_, i) => ({ i, x: G.W / 2 - (n * (w + 6) - 6) / 2 + i * (w + 6), y: 140, w, h: 48 })); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ put: r.slots.map(() => null) }),
    ok,
    answered: s => s.put.some(v => v != null),
    solution: r => `${r.want.join(' · ')} = ${r.want.reduce((a, b) => a * b, 1)}`,
    prompt: r => `${r.ask || '¿Cuántos códigos hay?'} ${r.rule}`,
    foot: () => 'Arrastra a cada casilla cuántas opciones tiene',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r);
      G.boxes.forEach(b => { TK.label(p, C, r.slots[b.i], b.x + b.w / 2, b.y - 10, C.mute, 9, b.w + 6); const v = s.put[b.i]; if (v != null && G.drag?.from !== b.i) RK.chip(p, C, b, String(r.tray[v]), { on: true, col: good ? C.ok : C.sky, size: 15 }); else { p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 3]); p.rect(b.x, b.y, b.w, b.h, 8); p.drawingContext.setLineDash([]); } });
      const free = r.tray.map((_, i) => i).filter(i => !s.put.includes(i) && G.drag?.i !== i), w = Math.min(50, (G.W - 20) / Math.max(1, r.tray.length) - 6);
      G.tbox = free.map((i, j) => ({ i, x: G.W / 2 - (free.length * (w + 6) - 6) / 2 + j * (w + 6), y: G.H - 112, w, h: 34 }));
      G.tbox.forEach(b => RK.chip(p, C, b, String(r.tray[b.i]), { size: 13, col: C.mint }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 17, w, h: 34 }, String(r.tray[G.drag.i]), { on: true, col: C.brand, size: 13 });
      const vals = s.put.map(v => (v == null ? '\\square' : r.tray[v])), tot = s.put.every(v => v != null) ? s.put.reduce((a, v) => a * r.tray[v], 1) : null;
      RK.strip(p, C, G.fb, `$${vals.join(' \\cdot ')}${tot != null ? ` = ${tot}` : ''}$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) {
      const t = (G.tbox || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { i: t.i, from: -1, x, y }; return true; }
      const b = G.boxes.find(b => hitBox(b, x, y)); if (b && G.s.put[b.i] != null) { G.drag = { i: G.s.put[b.i], from: b.i, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return; const P = G.s.put, b = G.boxes.find(b => hitBox({ x: b.x - 4, y: b.y - 8, w: b.w + 8, h: b.h + 16 }, x, y));
      if (d.from >= 0) P[d.from] = null;
      if (b) { const prev = P[b.i]; P[b.i] = d.i; if (prev != null && d.from >= 0) P[d.from] = prev; }
      G.touch();
    },
    demo(G) { const t = G.tbox?.[0], b = G.boxes.find(b => G.r.want[b.i] !== G.r.tray[t?.i]) || G.boxes[0]; return t ? { from: { x: t.x + t.w / 2, y: t.y + 17 }, to: { x: b.x + b.w / 2, y: b.y + 24 }, text: 'Arrastra a una casilla', ty: t.y - 12 } : null; },
    peek: G => ({ boxes: G.boxes, tray: G.tbox }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/anagramas.js
// Anagramas con letras repetidas (Preuniversitario, pu-co-2; spec 2026-11-18-preuda-razonamiento-completo): ordenar n letras
// distintas da n! maneras; si una letra se repite k veces, intercambiar sus copias no cambia la palabra, así que se divide
// entre k!. Arriba está n!; se arrastran al denominador las fichas k! de cada letra repetida y el juego hace la cuenta.
// params = { rounds: [{ word }] }   state = { rounds: [{ den: [k, k, …] }] }   (fichas 2!, 3!, 4!)
GAMES['anagramas'] = (() => {
  const reps = r => { const m = {}; [...r.word].forEach(c => { m[c] = (m[c] || 0) + 1; }); return Object.values(m).filter(k => k > 1).sort((a, b) => a - b); };
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  let ok = (s, r) => [...s.den].sort((a, b) => a - b).join() === reps(r).join();
  const TRAY = [2, 2, 3, 3, 4];
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ den: [] }),
    ok,
    answered: s => s.den.length > 0,
    solution: r => `${r.word.length}! / ${reps(r).map(k => `${k}!`).join('·')} = ${fact(r.word.length) / reps(r).reduce((a, k) => a * fact(k), 1)}`,
    prompt: r => `¿De cuántas maneras se ordenan las letras de ${r.word}?`,
    foot: () => 'Arrastra al denominador un k! por cada letra que se repite k veces',
    layout(G) { G.den = { x: G.W / 2 - 110, y: 196, w: 220, h: 44 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { den: reps(r) } : G.s, good = ok(s, r), n = r.word.length, w = Math.min(30, (G.W - 40) / n);
      [...r.word].forEach((c, i) => { const same = [...r.word].filter(x => x === c).length > 1; RK.chip(p, C, { x: G.W / 2 - n * w / 2 + i * w, y: 104, w: w - 2, h: 32 }, c, { on: true, col: same ? C.coral : C.sky, size: 14 }); });
      TK.label(p, C, `$${n}! = ${fact(n)}$`, G.W / 2, 166, C.ink, 16, 160);
      p.stroke(C.ink); p.strokeWeight(2); p.line(G.W / 2 - 110, 186, G.W / 2 + 110, 186);
      p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 3]); p.rect(G.den.x, G.den.y, G.den.w, G.den.h, 10); p.drawingContext.setLineDash([]);
      G.inDen = s.den.map((k, i) => ({ k, i, x: G.den.x + 8 + i * 50, y: G.den.y + 6, w: 44, h: 32 }));
      G.inDen.forEach(b => RK.chip(p, C, b, `$${b.k}!$`, { on: true, col: good ? C.ok : C.mint, size: 14 }));
      G.tray = TRAY.map((k, i) => ({ k, x: G.W / 2 - (TRAY.length * 50 - 6) / 2 + i * 50, y: G.H - 112, w: 44, h: 32 }));
      G.tray.forEach(b => RK.chip(p, C, b, `$${b.k}!$`, { size: 13 }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 22, y: G.drag.y - 16, w: 44, h: 32 }, `$${G.drag.k}!$`, { on: true, col: C.brand, size: 13 });
      const d = s.den.reduce((a, k) => a * fact(k), 1), v = fact(n) / d;
      RK.strip(p, C, G.fb, `$\\dfrac{${n}!}{${s.den.length ? s.den.map(k => `${k}!`).join(' \\cdot ') : '1'}} = ${Number.isInteger(v) ? v : RK.num(Math.round(v * 100) / 100)}$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) {
      const t = (G.tray || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { k: t.k, from: -1, x, y }; return true; }
      const b = (G.inDen || []).find(b => hitBox(b, x, y)); if (b) { G.s.den.splice(b.i, 1); G.drag = { k: b.k, from: b.i, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; if (hitBox({ x: G.den.x - 10, y: G.den.y - 14, w: G.den.w + 20, h: G.den.h + 28 }, x, y) && G.s.den.length < 4) G.s.den.push(d.k); G.touch(); },
    demo: G => ({ from: { x: G.tray[4].x + 22, y: G.tray[4].y + 16 }, to: { x: G.den.x + 30, y: G.den.y + 22 }, text: 'Arrastra al denominador', ty: G.tray[0].y - 12 }),
    peek: G => ({ den: G.den, tray: G.tray }),
  });
  return Object.assign(game, { answer: r => ({ den: reps(r) }), reps });
})();
;
//#archivo js/games/saludos.js
// Los saludos (Preuniversitario, pu-co-3 y pu-co-5; spec 2026-11-18-preuda-razonamiento-completo): si cada persona saluda una
// vez a cada otra, cada saludo es una pareja sin orden: hay C(n, 2) = n(n − 1)/2. Se arrastra de una persona a otra para
// trazar su saludo (cada pareja cuenta una sola vez, en cualquier sentido). Hay que trazarlos todos.
// params = { rounds: [{ n }] }   state = { rounds: [{ pairs: ['i-j'] }] }   (i < j)
GAMES['saludos'] = (() => {
  const total = r => r.n * (r.n - 1) / 2;
  let ok = (s, r) => s.pairs.length === total(r);
  const pt = (G, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / G.r.n; return { x: G.c.x + G.R * Math.cos(a), y: G.c.y + G.R * Math.sin(a) }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: () => ({ pairs: [] }),
    ok,
    answered: s => s.pairs.length > 0,
    solution: r => `${total(r)} saludos`,
    prompt: r => `${r.n} personas: cada una saluda una vez a cada otra. Traza todos los saludos`,
    foot: () => 'Arrastra de una persona a otra para trazar su saludo',
    layout(G) { G.c = { x: G.W / 2, y: 200 }; G.R = Math.min(G.W / 2 - 40, 96); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { pairs: [...Array(r.n).keys()].flatMap(i => [...Array(r.n).keys()].filter(j => j > i).map(j => `${i}-${j}`)) } : G.s, good = ok(s, r);
      s.pairs.forEach(k => { const [i, j] = k.split('-').map(Number), a = pt(G, i), b = pt(G, j); p.stroke(good ? C.ok : C.sky); p.strokeWeight(2); p.line(a.x, a.y, b.x, b.y); });
      if (G.drag) { const a = pt(G, G.drag.i); p.stroke(C.brand); p.strokeWeight(2); p.line(a.x, a.y, G.drag.x, G.drag.y); }
      for (let i = 0; i < r.n; i++) { const q = pt(G, i); p.stroke(C.ink); p.strokeWeight(1.4); p.fill(C.card); p.circle(q.x, q.y, 28); TK.label(p, C, String.fromCharCode(65 + i), q.x, q.y, C.ink, 12, 24); }
      RK.strip(p, C, G.fb, `$\\text{${s.pairs.length} saludos}$`, { kicker: good ? 'Todos: cada pareja una vez' : 'Sigue trazando', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { for (let i = 0; i < G.r.n; i++) { const q = pt(G, i); if (Math.hypot(x - q.x, y - q.y) < 22) { G.drag = { i, x, y }; return true; } } return false; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      for (let j = 0; j < G.r.n; j++) { const q = pt(G, j); if (j !== d.i && Math.hypot(x - q.x, y - q.y) < 24) { const k = `${Math.min(d.i, j)}-${Math.max(d.i, j)}`; if (!G.s.pairs.includes(k)) { G.s.pairs.push(k); G.touch(); } } }
    },
    demo: G => { const a = pt(G, 0), b = pt(G, 1); return { from: a, to: b, text: 'Arrastra de una a otra', ty: G.c.y + G.R + 30 }; },
    peek: G => ({ c: G.c, R: G.R }),
  });
  return Object.assign(game, { total });
})();
;
//#archivo js/games/diagonales.js
// Las diagonales de un polígono (Preuniversitario, pu-co-5; spec 2026-11-18-preuda-razonamiento-completo): de cada vértice salen
// diagonales a todos menos a sí mismo y a sus dos vecinos (n − 3), y cada diagonal se contaría dos veces: n(n − 3)/2. Se
// arrastra de un vértice a otro no vecino para trazar la diagonal. Hay que trazarlas todas.
// params = { rounds: [{ n }] }   state = { rounds: [{ d: ['i-j'] }] }
GAMES['diagonales'] = (() => {
  const total = r => r.n * (r.n - 3) / 2;
  let ok = (s, r) => s.d.length === total(r);
  const pt = (G, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / G.r.n; return { x: G.c.x + G.R * Math.cos(a), y: G.c.y + G.R * Math.sin(a) }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: () => ({ d: [] }),
    ok,
    answered: s => s.d.length > 0,
    solution: r => `${total(r)} diagonales`,
    prompt: r => `Traza todas las diagonales del polígono de ${r.n} lados`,
    foot: () => 'Arrastra de un vértice a otro que no sea su vecino',
    layout(G) { G.c = { x: G.W / 2, y: 200 }; G.R = Math.min(G.W / 2 - 40, 96); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, n = r.n, all = [...Array(n).keys()].flatMap(i => [...Array(n).keys()].filter(j => j > i + 1 && !(i === 0 && j === n - 1)).map(j => `${i}-${j}`)), s = G.locked && !ok(G.s, r) ? { d: all } : G.s, good = ok(s, r);
      p.stroke(C.ink); p.strokeWeight(2); p.noFill(); p.beginShape(); for (let i = 0; i < n; i++) { const q = pt(G, i); p.vertex(q.x, q.y); } p.endShape(p.CLOSE);
      s.d.forEach(k => { const [i, j] = k.split('-').map(Number), a = pt(G, i), b = pt(G, j); p.stroke(good ? C.ok : C.coral); p.strokeWeight(1.8); p.line(a.x, a.y, b.x, b.y); });
      if (G.drag) { const a = pt(G, G.drag.i); p.stroke(C.brand); p.strokeWeight(2); p.line(a.x, a.y, G.drag.x, G.drag.y); }
      for (let i = 0; i < n; i++) { const q = pt(G, i); drawDot(p, C, q.x, q.y, 12, C.brand); }
      RK.strip(p, C, G.fb, `$\\text{${s.d.length} diagonales}$`, { kicker: good ? 'Están todas' : 'Sigue trazando', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { for (let i = 0; i < G.r.n; i++) { const q = pt(G, i); if (Math.hypot(x - q.x, y - q.y) < 20) { G.drag = { i, x, y }; return true; } } return false; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return; const n = G.r.n;
      for (let j = 0; j < n; j++) { const q = pt(G, j), gap = Math.abs(j - d.i); if (Math.hypot(x - q.x, y - q.y) < 22 && gap > 1 && gap < n - 1) { const k = `${Math.min(d.i, j)}-${Math.max(d.i, j)}`; if (!G.s.d.includes(k)) { G.s.d.push(k); G.touch(); } } }
    },
    demo: G => { const a = pt(G, 0), b = pt(G, 2); return { from: a, to: b, text: 'Traza una diagonal', ty: G.c.y + G.R + 30 }; },
    peek: G => ({ c: G.c, R: G.R }),
  });
  return Object.assign(game, { total });
})();
;
//#archivo js/games/cuenta-cuadrados.js
// Contar cuadrados por tamaños (Preuniversitario, pu-co-5; spec 2026-11-18-preuda-razonamiento-completo): en una cuadrícula de
// n × n hay cuadrados de 1, de 2, …, de n; los de lado s caben (n − s + 1) veces por fila y por columna: (n − s + 1)². Para
// cada tamaño se arrastra cuántos hay (el juego muestra uno de ese tamaño moviéndose por la cuadrícula para ayudar a contar).
// params = { rounds: [{ n }] }   state = { rounds: [{ c: [conteo por tamaño] }] }   (conteos de 0 a 25)
GAMES['cuenta-cuadrados'] = (() => {
  const want = r => Array.from({ length: r.n }, (_, s) => (r.n - s) ** 2);
  let ok = (st, r) => st.c.join() === want(r).join();
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.45,
    init: r => ({ c: Array(r.n).fill(0) }),
    ok,
    answered: s => s.c.some(v => v > 0),
    solution: r => `${want(r).join(' + ')} = ${want(r).reduce((a, b) => a + b, 0)}`,
    prompt: r => `¿Cuántos cuadrados hay en una cuadrícula de ${r.n} × ${r.n}?`,
    foot: () => 'Arrastra cuántos cuadrados hay de cada tamaño',
    layout(G) { const n = G.r.n; G.u = Math.min(30, (G.W * 0.5) / n); G.o = { x: (G.W - n * G.u) / 2, y: 104 }; G.tr = Array.from({ length: n }, (_, s) => 104 + n * G.u + 34 + s * 40); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; game.layout(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { c: want(r) } : G.s, n = r.n, u = G.u, o = G.o, good = ok(s, r);
      p.stroke(C.ink); p.strokeWeight(1.4); p.noFill(); for (let i = 0; i <= n; i++) { p.line(o.x + i * u, o.y, o.x + i * u, o.y + n * u); p.line(o.x, o.y + i * u, o.x + n * u, o.y + i * u); }
      const sz = G.grab >= 0 ? G.grab + 1 : 0;
      if (sz) { const m = n - sz + 1, k = Math.floor(G.t * 1.2) % (m * m); p.stroke(C.brand); p.strokeWeight(3); p.rect(o.x + (k % m) * u, o.y + Math.floor(k / m) * u, sz * u, sz * u); }
      G.X = G.tr.map((ty, si) => { TK.label(p, C, `lado ${si + 1}: ${s.c[si]}`, 50, ty - 14, s.c[si] === want(r)[si] && G.locked ? C.ok : C.ink, 10, 90); return RK.track(p, C, 100, G.W - 24, ty, 26, s.c[si], i => (i % 5 === 0 ? String(i) : null), C.sky); });
      RK.strip(p, C, G.fb, `$${s.c.join(' + ')} = ${s.c.reduce((a, b) => a + b, 0)}$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const j = G.tr.findIndex(t => Math.abs(y - t) < 18); if (j < 0) return false; G.grab = j; game.move(G, x); return true; },
    drag(G, x) { if (G.grab < 0) return false; game.move(G, x); return true; },
    release(G) { G.grab = -1; },
    demo: G => ({ from: { x: G.X[0](0), y: G.tr[0] }, to: { x: G.X[0](3), y: G.tr[0] }, text: 'Arrastra el conteo', ty: G.tr[0] - 28 }),
    peek: G => ({ tr: G.tr }),
  });
  game.layout = G => { const n = G.r.n; G.u = Math.min(30, (G.W * 0.5) / n); G.o = { x: (G.W - n * G.u) / 2, y: 104 }; G.tr = Array.from({ length: n }, (_, s) => 104 + n * G.u + 34 + s * 40); };
  game.move = (G, x) => { const v = RK.pick(x, 100, G.W - 24, 26), j = G.grab; if (v !== G.s.c[j] || !G.touched[G.cur]) { G.s.c[j] = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ c: want(r) }) });
})();
;
//#archivo js/games/complemento-conteo.js
// Contar por el complemento (Preuniversitario, pu-co-4; spec 2026-11-18-preuda-razonamiento-completo): «al menos uno» es más
// fácil al revés: todos los casos menos los que no tienen ninguno. Dos filas de casillas: arriba el total (sin condición) y
// abajo los casos que NO sirven; se arrastran las opciones de cada casilla y el juego resta.
// params = { rounds: [{ slots: [rótulo], all: [n], none: [n], tray: [n], ask }] }
// state = { rounds: [{ a: [índice | null], b: [índice | null] }] }
GAMES['complemento-conteo'] = (() => {
  const P = l => l.reduce((x, y) => x * y, 1);
  const fit = (put, tray, want) => want.every((w, i) => put[i] != null && tray[put[i]] === w);
  let ok = (s, r) => fit(s.a, r.tray, r.all) && fit(s.b, r.tray, r.none);
  const pick = (r, want) => want.map(w => r.tray.indexOf(w));
  const answer = r => ({ a: pick(r, r.all), b: pick(r, r.none) });
  const lay = G => { const n = G.r.slots.length, w = Math.min(54, (G.W - 120) / n - 6); G.rowA = G.r.slots.map((_, i) => ({ i, x: 104 + i * (w + 6), y: 128, w, h: 40 })); G.rowB = G.rowA.map(b => ({ ...b, y: 196 })); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ a: r.slots.map(() => null), b: r.slots.map(() => null) }),
    ok,
    answered: s => s.a.some(v => v != null) || s.b.some(v => v != null),
    solution: r => `${P(r.all)} − ${P(r.none)} = ${P(r.all) - P(r.none)}`,
    prompt: r => r.ask,
    foot: () => 'Arrastra fichas: arriba todos los casos, abajo los que no sirven',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r);
      TK.label(p, C, 'todos', 50, 148, C.ink, 11, 80); TK.label(p, C, 'no sirven', 50, 216, C.coral, 11, 80);
      r.slots.forEach((t, i) => TK.label(p, C, t, G.rowA[i].x + G.rowA[i].w / 2, 116, C.mute, 9, G.rowA[i].w + 4));
      [['a', G.rowA, C.sky], ['b', G.rowB, C.coral]].forEach(([k, row, col]) => row.forEach(b => { const v = s[k][b.i]; if (v != null && !(G.drag && G.drag.k === k && G.drag.from === b.i)) RK.chip(p, C, b, String(r.tray[v]), { on: true, col: good ? C.ok : col, size: 14 }); else { p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 3]); p.rect(b.x, b.y, b.w, b.h, 8); p.drawingContext.setLineDash([]); } }));
      const w = Math.min(48, (G.W - 20) / r.tray.length - 6);
      G.tbox = r.tray.map((v, i) => ({ i, x: G.W / 2 - (r.tray.length * (w + 6) - 6) / 2 + i * (w + 6), y: G.H - 112, w, h: 32 }));
      G.tbox.forEach(b => RK.chip(p, C, b, String(r.tray[b.i]), { size: 13, col: C.mint }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 16, w, h: 32 }, String(r.tray[G.drag.i]), { on: true, col: C.brand, size: 13 });
      const full = k => s[k].every(v => v != null), A = full('a') ? P(s.a.map(v => r.tray[v])) : null, B = full('b') ? P(s.b.map(v => r.tray[v])) : null;
      RK.strip(p, C, G.fb, A != null && B != null ? `$${A} - ${B} = ${A - B}$` : '$\\text{todos} - \\text{los que no sirven}$', { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) {
      const t = (G.tbox || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { i: t.i, k: null, from: -1, x, y }; return true; }
      for (const [k, row] of [['a', G.rowA], ['b', G.rowB]]) { const b = row.find(b => hitBox(b, x, y)); if (b && G.s[k][b.i] != null) { G.drag = { i: G.s[k][b.i], k, from: b.i, x, y }; return true; } }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      if (d.k) G.s[d.k][d.from] = null;
      for (const [k, row] of [['a', G.rowA], ['b', G.rowB]]) { const b = row.find(b => hitBox({ x: b.x - 3, y: b.y - 8, w: b.w + 6, h: b.h + 16 }, x, y)); if (b) G.s[k][b.i] = d.i; }
      G.touch();
    },
    demo(G) { const t = G.tbox?.[0], b = G.rowB[0]; return t ? { from: { x: t.x + t.w / 2, y: t.y + 16 }, to: { x: b.x + b.w / 2, y: b.y + 20 }, text: 'Arrastra a una casilla', ty: t.y - 12 } : null; },
    peek: G => ({ rowA: G.rowA, rowB: G.rowB, tray: G.tbox }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/cubo-kit.js
// Kit del cubo (Preuniversitario, mundo «Razonamiento espacial»; spec 2026-11-18-preuda-razonamiento-completo): dobla un
// desarrollo plano y dice qué cara del cubo es cada cuadrado. Se recorre el desarrollo desde un cuadrado (abajo del cubo) y
// cada paso a un vecino «rueda» el cubo: el cuadrado vecino queda abajo. Caras del cubo: 0 y 1 opuestas, 2 y 3, 4 y 5.
// cells = [[col, fila], …]   →   fold(cells) = [id de cara de cada cuadrado] o null si no es un desarrollo válido.
const CUBO = (() => {
  const roll = (s, d) => {
    const { U, D, N, S, E, W } = s;
    if (d === 'E') return { U: W, D: E, N, S, E: U, W: D };
    if (d === 'W') return { U: E, D: W, N, S, E: D, W: U };
    if (d === 'N') return { U: S, D: N, N: U, S: D, E, W };
    return { U: N, D: S, N: D, S: U, E, W };          // 'S'
  };
  function fold(cells) {
    if (cells.length !== 6) return null;
    const key = c => c.join(','), idx = {}; cells.forEach((c, i) => { idx[key(c)] = i; });
    const face = Array(6).fill(null), st = Array(6).fill(null);
    face[0] = 0; st[0] = { D: 0, U: 1, N: 2, S: 3, E: 4, W: 5 };
    const Q = [0], dirs = [['E', 1, 0], ['W', -1, 0], ['N', 0, -1], ['S', 0, 1]];
    while (Q.length) {
      const i = Q.shift(), [x, y] = cells[i];
      for (const [d, dx, dy] of dirs) { const j = idx[key([x + dx, y + dy])]; if (j == null || st[j]) continue; st[j] = roll(st[i], d); face[j] = st[j].D; Q.push(j); }
    }
    if (face.some(f => f == null)) return null;                    // no está todo unido
    return new Set(face).size === 6 ? face : null;                 // dos cuadrados en la misma cara: no cierra
  }
  // Índice del cuadrado opuesto a i en un desarrollo válido.
  const opposite = (cells, i) => { const f = fold(cells); return f ? f.indexOf(f[i] ^ 1) : -1; };
  return { fold, opposite };
})();
;
//#archivo js/games/ruta-cuadras.js
// El camino más corto por cuadras (Preuniversitario, pu-es-1; spec 2026-11-18-preuda-razonamiento-completo): en una ciudad
// sin diagonales, el camino más corto mide lo horizontal más lo vertical, por cualquier ruta que no se devuelva; un
// obstáculo obliga a rodearlo. Se arrastra el dedo por las esquinas de la rejilla, de A hacia B; cada cuadra se cuenta.
// Hay que llegar a B con el menor número de cuadras posible.
// params = { rounds: [{ w, h, A: [x, y], B: [x, y], walls: [[x, y]] }] }   (walls: manzanas que no se pueden cruzar)
// state = { rounds: [{ path: [[x, y], …] }] }
GAMES['ruta-cuadras'] = (() => {
  const key = p => p.join(',');
  // Distancia más corta con BFS sobre las esquinas. El parque ocupa varias manzanas: una calle queda cerrada si pasa por
  // dentro de él, es decir, si las dos manzanas que separa son del parque.
  const isWall = (r, x, y) => (r.walls || []).some(w => w[0] === x && w[1] === y);
  const blocked = (r, a, b) => { if (a[0] === b[0]) { const y = Math.min(a[1], b[1]), x = a[0]; return isWall(r, x - 1, y) && isWall(r, x, y); } const x = Math.min(a[0], b[0]), y = a[1]; return isWall(r, x, y - 1) && isWall(r, x, y); };
  const nbrs = (r, p) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(d => [p[0] + d[0], p[1] + d[1]]).filter(q => q[0] >= 0 && q[1] >= 0 && q[0] <= r.w && q[1] <= r.h && !blocked(r, p, q));
  const shortest = r => { const seen = { [key(r.A)]: 0 }, Q = [r.A]; while (Q.length) { const p = Q.shift(); for (const q of nbrs(r, p)) if (seen[key(q)] == null) { seen[key(q)] = seen[key(p)] + 1; Q.push(q); } } return seen[key(r.B)]; };
  let ok = (s, r) => s.path.length > 0 && key(s.path[s.path.length - 1]) === key(r.B) && s.path.length - 1 === shortest(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ path: [r.A] }),
    ok,
    answered: s => s.path.length > 1,
    solution: r => `${shortest(r)} cuadras`,
    prompt: r => `Ve de A a B por el camino más corto${(r.walls || []).length ? ' (rodea el parque)' : ''}`,
    foot: () => 'Arrastra el dedo por las calles; vuelve atrás para borrar',
    layout(G) { const r = G.r; G.u = Math.min((G.W - 40) / r.w, (G.H - 220) / r.h); G.o = { x: (G.W - r.w * G.u) / 2, y: 104 + r.h * G.u }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; game.lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { path: [r.A] } : G.s, u = G.u, o = G.o, X = x => o.x + x * u, Y = y => o.y - y * u, good = ok(s, r);
      for (let i = 0; i < r.w; i++) for (let j = 0; j < r.h; j++) { const wall = (r.walls || []).some(w => w[0] === i && w[1] === j); p.noStroke(); p.fill(wall ? RK.al(p, C.mint, 160) : RK.al(p, C.card, 170)); p.rect(X(i) + 3, Y(j + 1) + 3, u - 6, u - 6, 3); }
      p.noFill(); p.stroke(good ? C.ok : C.brand); p.strokeWeight(3.5); p.beginShape(); s.path.forEach(q => p.vertex(X(q[0]), Y(q[1]))); p.endShape();
      [[r.A, 'A', C.sky], [r.B, 'B', C.coral]].forEach(([q, t, col]) => { p.noStroke(); p.fill(col); p.circle(X(q[0]), Y(q[1]), 22); TK.label(p, C, t, X(q[0]), Y(q[1]), inkOn(col), 11, 20); });
      const last = s.path[s.path.length - 1]; RK.knob(p, C, X(last[0]), Y(last[1]), C.brand);
      RK.strip(p, C, G.fb, `$\\text{${s.path.length - 1} cuadras}$`, { kicker: key(last) === key(r.B) ? (good ? 'Es el más corto' : 'Llegaste, pero hay un camino más corto') : 'Sigue hasta B', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const last = G.s.path[G.s.path.length - 1]; if (Math.hypot(x - (G.o.x + last[0] * G.u), y - (G.o.y - last[1] * G.u)) > 36) return false; G.grab = true; return true; },
    drag(G, x, y) {
      if (!G.grab) return false; const r = G.r, P = G.s.path, q = [Math.round((x - G.o.x) / G.u), Math.round((G.o.y - y) / G.u)], last = P[P.length - 1];
      if (P.length > 1 && key(q) === key(P[P.length - 2])) { P.pop(); G.touch(); return true; }
      if (nbrs(r, last).some(n => key(n) === key(q)) && !P.some(p => key(p) === key(q))) { P.push(q); G.touch(); }
      return true;
    },
    release(G) { G.grab = false; },
    demo: G => { const A = G.r.A, X = x => G.o.x + x * G.u, Y = y => G.o.y - y * G.u; return { from: { x: X(A[0]), y: Y(A[1]) }, to: { x: X(A[0] + 1), y: Y(A[1]) }, text: 'Arrastra por las calles', ty: G.o.y + 18 }; },
    peek: G => ({ o: G.o, u: G.u }),
  });
  game.lay = G => { const r = G.r; G.u = Math.min((G.W - 40) / r.w, (G.H - 220) / r.h); G.o = { x: (G.W - r.w * G.u) / 2, y: 104 + r.h * G.u }; };
  return Object.assign(game, { shortest });
})();
;
//#archivo js/games/brujula-pasos.js
// Seguir instrucciones en la rejilla (Preuniversitario, pu-es-1; spec 2026-11-18-preuda-razonamiento-completo): «3 cuadras al
// norte, 5 al este, 1 al sur…»: los movimientos opuestos se cancelan, así que basta sumar lo vertical y lo horizontal por
// separado. Se arrastra la ficha a la esquina donde termina el recorrido (desde la salida marcada).
// params = { rounds: [{ w, h, start: [x, y], moves: [['N' | 'S' | 'E' | 'O', n]] }] }   state = { rounds: [{ x, y }] }
GAMES['brujula-pasos'] = (() => {
  const D = { N: [0, 1], S: [0, -1], E: [1, 0], O: [-1, 0] }, NAME = { N: 'norte', S: 'sur', E: 'este', O: 'oeste' };
  const end = r => r.moves.reduce((p, [d, n]) => [p[0] + D[d][0] * n, p[1] + D[d][1] * n], r.start);
  let ok = (s, r) => s.x === end(r)[0] && s.y === end(r)[1];
  const lay = G => { const r = G.r; G.u = Math.min((G.W - 40) / r.w, (G.H - 250) / r.h); G.o = { x: (G.W - r.w * G.u) / 2, y: 104 + r.h * G.u }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ x: r.start[0], y: r.start[1] }),
    ok,
    solution: r => `(${end(r).join(', ')})`,
    prompt: r => r.moves.map(([d, n]) => `${n} al ${NAME[d]}`).join(', '),
    foot: () => 'Arrastra la ficha a la esquina donde termina el recorrido',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { x: end(r)[0], y: end(r)[1] } : G.s, u = G.u, o = G.o, X = x => o.x + x * u, Y = y => o.y - y * u, good = ok(s, r);
      p.stroke(RK.al(p, C.line, 120)); p.strokeWeight(1); for (let i = 0; i <= r.w; i++) p.line(X(i), Y(0), X(i), Y(r.h)); for (let j = 0; j <= r.h; j++) p.line(X(0), Y(j), X(r.w), Y(j));
      TK.label(p, C, 'N ↑', X(r.w) - 14, Y(r.h) - 10, C.mute, 10, 30);
      p.noStroke(); p.fill(C.sky); p.circle(X(r.start[0]), Y(r.start[1]), 18); TK.label(p, C, 'salida', X(r.start[0]), Y(r.start[1]) + 16, C.mute, 9, 50);
      p.fill(good ? C.ok : C.brand); p.circle(X(s.x), Y(s.y), 22);
      RK.strip(p, C, G.fb, good ? '$\\text{los opuestos se cancelan}$' : '$\\text{suma lo horizontal y lo vertical}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { if (Math.hypot(x - (G.o.x + G.s.x * G.u), y - (G.o.y - G.s.y * G.u)) > 36) return false; G.grab = true; return true; },
    drag(G, x, y) { if (!G.grab) return false; const nx = Math.max(0, Math.min(G.r.w, Math.round((x - G.o.x) / G.u))), ny = Math.max(0, Math.min(G.r.h, Math.round((G.o.y - y) / G.u))); if (nx !== G.s.x || ny !== G.s.y || !G.touched[G.cur]) { G.s.x = nx; G.s.y = ny; G.touch(); } return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.o.x + G.s.x * G.u, y: G.o.y - G.s.y * G.u }, to: { x: G.o.x + (G.s.x + 1) * G.u, y: G.o.y - (G.s.y + 1) * G.u }, text: 'Arrastra la ficha', ty: G.o.y + 26 }),
    peek: G => ({ o: G.o, u: G.u }),
  });
  return Object.assign(game, { answer: r => ({ x: end(r)[0], y: end(r)[1] }) });
})();
;
//#archivo js/games/torres-vistas.js
// Vistas de una construcción (Preuniversitario, pu-es-2; spec 2026-11-18-preuda-razonamiento-completo): la vista de frente
// muestra la torre más alta de cada columna y la de lado, la más alta de cada fila. Con esas dos vistas, ¿cuál es la
// construcción con más cubos? Cada casilla puede tener a lo sumo el menor de los dos límites. Se arrastra cada casilla de la
// vista desde arriba hacia arriba o abajo para fijar su altura; las vistas se dibujan en vivo.
// params = { rounds: [{ front: [máximo por columna], side: [máximo por fila] }] }   state = { rounds: [{ h: [[alturas]] }] }
GAMES['torres-vistas'] = (() => {
  const want = r => r.side.map(sv => r.front.map(fv => Math.min(sv, fv)));
  const views = h => ({ front: h[0].map((_, i) => Math.max(...h.map(row => row[i]))), side: h.map(row => Math.max(...row)) });
  let ok = (s, r) => s.h.flat().join() === want(r).flat().join();
  const lay = G => { const r = G.r, c = Math.min(46, (G.W - 120) / r.front.length); G.c = c; G.o = { x: 40, y: 150 }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ h: r.side.map(() => r.front.map(() => 0)) }),
    ok,
    answered: s => s.h.flat().some(v => v > 0),
    solution: r => `${want(r).flat().reduce((a, b) => a + b, 0)} cubos: ${want(r).map(row => row.join(' ')).join(' / ')}`,
    prompt: () => 'Arma la construcción con más cubos que tenga estas dos vistas',
    foot: () => 'Arrastra cada casilla hacia arriba o abajo para cambiar su altura',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { h: want(r) } : G.s, c = G.c, o = G.o, v = views(s.h), good = G.locked && ok(s, r);
      TK.label(p, C, 'desde arriba', o.x + r.front.length * c / 2, o.y - 34, C.mute, 10, 120);
      s.h.forEach((row, j) => row.forEach((hv, i) => { p.stroke(C.ink); p.strokeWeight(1.2); p.fill(RK.al(p, good ? C.ok : C.sky, 40 + hv * 50)); p.rect(o.x + i * c, o.y + j * c, c, c); TK.label(p, C, String(hv), o.x + i * c + c / 2, o.y + j * c + c / 2, C.ink, 13, c); }));
      r.front.forEach((fv, i) => { const vv = v.front[i]; TK.label(p, C, `${fv}`, o.x + i * c + c / 2, o.y - 14, VELO.on ? C.ink : vv === fv ? C.ok : C.coral, 11, c); });
      TK.label(p, C, 'frente ↑', o.x - 22, o.y - 14, C.mute, 8, 40);
      r.side.forEach((sv, j) => { const vv = v.side[j]; TK.label(p, C, `${sv}`, o.x + r.front.length * c + 14, o.y + j * c + c / 2, VELO.on ? C.ink : vv === sv ? C.ok : C.coral, 11, 24); });
      TK.label(p, C, 'lado →', o.x + r.front.length * c + 40, o.y - 14, C.mute, 8, 50);
      const tot = s.h.flat().reduce((a, b) => a + b, 0);
      RK.strip(p, C, G.fb, `$\\text{${tot} cubos}$`, { kicker: 'Los números de afuera son las vistas pedidas', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const i = Math.floor((x - G.o.x) / G.c), j = Math.floor((y - G.o.y) / G.c); if (i < 0 || j < 0 || i >= G.r.front.length || j >= G.r.side.length) return false; G.grab = { i, j, y0: y, h0: G.s.h[j][i] }; return true; },
    drag(G, x, y) { const g = G.grab; if (!g) return false; const v = Math.max(0, Math.min(4, g.h0 + Math.round((g.y0 - y) / 24))); if (v !== G.s.h[g.j][g.i] || !G.touched[G.cur]) { G.s.h[g.j][g.i] = v; G.touch(); } return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.o.x + G.c / 2, y: G.o.y + G.c / 2 }, to: { x: G.o.x + G.c / 2, y: G.o.y + G.c / 2 - 48 }, text: 'Arrastra hacia arriba', ty: G.o.y + G.r.side.length * G.c + 24 }),
    peek: G => ({ o: G.o, c: G.c }),
  });
  return Object.assign(game, { answer: r => ({ h: want(r) }) });
})();
;
//#archivo js/games/cubos-ocultos.js
// Los cubos que no se ven (Preuniversitario, pu-es-2; spec 2026-11-18-preuda-razonamiento-completo): en una construcción de
// cubos, los que sostienen a los de arriba también cuentan aunque no se vean. Se ve la construcción en perspectiva y su
// vista desde arriba con las alturas tapadas; se arrastra el total de cubos.
// params = { rounds: [{ h: [[alturas por fila]] }] }   state = { rounds: [{ n }] }   (de 1 a 40)
GAMES['cubos-ocultos'] = (() => {
  const total = r => r.h.flat().reduce((a, b) => a + b, 0);
  let ok = (s, r) => s.n === total(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `${total(r)} cubos`,
    prompt: () => '¿Cuántos cubos tiene la construcción, contando los escondidos?',
    foot: () => 'Arrastra el total de cubos',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { n: total(r) } : G.s, rows = r.h.length, cols = r.h[0].length, c = Math.min(26, (G.W - 80) / (cols + rows * 0.6)), dx = c * 0.6, dy = c * 0.5, ox = 40, oy = G.tY - 70;
      // Se dibuja de atrás (fila 0) hacia adelante y de abajo hacia arriba, para que lo de adelante tape lo de atrás.
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) for (let k = 0; k < r.h[j][i]; k++) {
        const x = ox + i * c + (rows - 1 - j) * dx, y = oy - k * c - (rows - 1 - j) * dy;
        p.stroke(C.bg); p.strokeWeight(1); p.fill(RK.al(p, C.sky, 230)); p.rect(x, y, c, c);
        p.fill(RK.al(p, C.sky, 170)); p.quad(x, y, x + c, y, x + c + dx, y - dy, x + dx, y - dy);
        p.fill(RK.al(p, C.sky, 120)); p.quad(x + c, y, x + c + dx, y - dy, x + c + dx, y - dy + c, x + c, y + c);
      }
      const good = G.locked && ok(s, r);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 40, s.n - 1, i => ((i + 1) % 5 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$\\text{${s.n} cubos}$`, { kicker: good ? 'Contaste también los de abajo' : 'Cuenta columna por columna', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X(4), y: G.tY }, text: 'Arrastra el total', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 40) + 1; if (v !== G.s.n || !G.touched[G.cur]) { G.s.n = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ n: total(r) }) });
})();
;
//#archivo js/games/caras-opuestas.js
// Caras opuestas del cubo (Preuniversitario, pu-es-3; spec 2026-11-18-preuda-razonamiento-completo): en un desarrollo, dos
// cuadrados que se tocan nunca quedan opuestos; en una fila de tres, el primero y el tercero sí. Hay un desarrollo con letras;
// junto a tres letras hay un hueco: se arrastra a cada hueco la letra que queda frente a ella al armar el cubo.
// params = { rounds: [{ cells: [[col, fila]], letters: [..], ask: [índices] }] }   state = { rounds: [{ put: [letra | null] }] }
GAMES['caras-opuestas'] = (() => {
  const want = r => r.ask.map(i => r.letters[CUBO.opposite(r.cells, i)]);
  let ok = (s, r) => s.put.join() === want(r).join();
  const lay = G => { const r = G.r, W = Math.max(...r.cells.map(c => c[0])) + 1, H = Math.max(...r.cells.map(c => c[1])) + 1; G.u = Math.min(42, (G.W - 40) / W, 180 / H); G.o = { x: (G.W - W * G.u) / 2, y: 104 }; G.slots = r.ask.map((_, k) => ({ k, x: G.W / 2 - (r.ask.length * 96 - 8) / 2 + k * 96 + 46, y: 104 + H * G.u + 22, w: 40, h: 36 })); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.5,
    init: r => ({ put: r.ask.map(() => null) }),
    ok,
    answered: s => s.put.some(v => v != null),
    solution: r => r.ask.map((i, k) => `${r.letters[i]} ↔ ${want(r)[k]}`).join(', '),
    prompt: () => 'Al armar el cubo, ¿qué letra queda frente a cada una?',
    foot: () => 'Arrastra a cada hueco la letra opuesta',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { put: want(r) } : G.s, good = ok(s, r), u = G.u, o = G.o;
      r.cells.forEach((c, i) => { const b = { x: o.x + c[0] * u, y: o.y + c[1] * u, w: u, h: u }; p.stroke(C.ink); p.strokeWeight(1.4); p.fill(r.ask.includes(i) ? RK.al(p, C.sky, 120) : RK.al(p, C.card, 200)); p.rect(b.x, b.y, u, u); TK.label(p, C, r.letters[i], b.x + u / 2, b.y + u / 2, C.ink, 14, u); });
      G.slots.forEach(b => { TK.label(p, C, `${r.letters[r.ask[b.k]]} ↔`, b.x - 26, b.y + 18, C.ink, 13, 40); const v = s.put[b.k]; if (v != null) RK.chip(p, C, b, v, { on: true, col: G.locked ? (v === want(r)[b.k] ? C.ok : C.bad) : good ? C.ok : C.mint, size: 13 }); else { p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 3]); p.rect(b.x, b.y, b.w, b.h, 8); p.drawingContext.setLineDash([]); } });
      G.tray = r.letters.map((L, i) => ({ L, x: G.W / 2 - (r.letters.length * 40 - 6) / 2 + i * 40, y: G.H - 110, w: 34, h: 32 }));
      G.tray.forEach(b => RK.chip(p, C, b, b.L, { size: 13, col: C.coral }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 17, y: G.drag.y - 16, w: 34, h: 32 }, G.drag.L, { on: true, col: C.brand, size: 13 });
      RK.strip(p, C, G.fb, VELO.on ? '$\\text{una cara para cada casilla}$' : good ? '$\\text{bien doblado}$' : '$\\text{dobla el desarrollo en tu cabeza}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const t = (G.tray || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { L: t.L, x, y }; return true; } const b = G.slots.find(b => hitBox(b, x, y)); if (b && G.s.put[b.k] != null) { G.drag = { L: G.s.put[b.k], x, y }; G.s.put[b.k] = null; return true; } return false; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; const b = G.slots.find(b => hitBox({ x: b.x - 6, y: b.y - 8, w: b.w + 12, h: b.h + 16 }, x, y)); if (b) G.s.put[b.k] = d.L; G.touch(); },
    demo(G) { const t = G.tray?.find(b => b.L !== want(G.r)[0]), b = G.slots[0]; return t ? { from: { x: t.x + 17, y: t.y + 16 }, to: { x: b.x + 20, y: b.y + 18 }, text: 'Arrastra una letra', ty: t.y - 12 } : null; },
    peek: G => ({ slots: G.slots, tray: G.tray }),
  });
  return Object.assign(game, { answer: r => ({ put: want(r) }), want });
})();
;
//#archivo js/games/dado-siete.js
// El dado: las caras opuestas suman 7 (Preuniversitario, pu-es-3; spec 2026-11-18-preuda-razonamiento-completo): en un dado
// común 1 va frente a 6, 2 frente a 5 y 3 frente a 4. Se ven tres caras (arriba, frente y derecha); se arrastran los números
// de las tres caras escondidas (abajo, atrás e izquierda) a su lugar en el desarrollo.
// params = { rounds: [{ top, front, right }] }   state = { rounds: [{ bottom, back, left }] }
GAMES['dado-siete'] = (() => {
  const want = r => ({ bottom: 7 - r.top, back: 7 - r.front, left: 7 - r.right });
  let ok = (s, r) => ['bottom', 'back', 'left'].every(k => s[k] === want(r)[k]);
  const NAMES = { bottom: 'abajo', back: 'atrás', left: 'izquierda' };
  const lay = G => { const u = 46, cx = G.W / 2; G.u = u; G.cells = { top: [cx - u / 2, 120], back: [cx - u / 2, 120 - u + u], left: [cx - 3 * u / 2, 120 + u], front: [cx - u / 2, 120 + u], right: [cx + u / 2, 120 + u], bottom: [cx - u / 2, 120 + 2 * u] }; G.cells.back = [cx - u / 2, 120 - 0]; G.cells.top = [cx - u / 2, 120 + u]; G.cells.front = [cx - u / 2, 120 + 2 * u]; G.cells.bottom = [cx - u / 2, 120 + 3 * u]; G.cells.left = [cx - 3 * u / 2, 120 + u]; G.cells.right = [cx + u / 2, 120 + u]; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: () => ({ bottom: null, back: null, left: null }),
    ok,
    answered: s => s.bottom != null || s.back != null || s.left != null,
    solution: r => `abajo ${7 - r.top}, atrás ${7 - r.front}, izquierda ${7 - r.right}`,
    prompt: r => `Se ven ${r.top} arriba, ${r.front} al frente y ${r.right} a la derecha. ¿Y las escondidas?`,
    foot: () => 'Arrastra los números a las caras escondidas del desarrollo',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? want(r) : G.s, u = G.u, good = ok(s, r);
      const known = { top: r.top, front: r.front, right: r.right };
      Object.entries(G.cells).forEach(([k, [x, y]]) => {
        const v = known[k] ?? s[k], hidden = !(k in known);
        p.stroke(C.ink); p.strokeWeight(1.4); p.fill(hidden ? RK.al(p, good ? C.ok : C.mint, 90) : RK.al(p, C.card, 220)); p.rect(x, y, u, u, 4);
        if (v != null) TK.label(p, C, String(v), x + u / 2, y + u / 2, C.ink, 18, u); else TK.label(p, C, NAMES[k], x + u / 2, y + u / 2, C.mute, 8, u - 4);
      });
      G.tray = [1, 2, 3, 4, 5, 6].map((n, i) => ({ n, x: G.W / 2 - (6 * 40 - 6) / 2 + i * 40, y: G.H - 110, w: 34, h: 34 }));
      G.tray.forEach(b => RK.chip(p, C, b, String(b.n), { size: 14, col: C.sky }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 17, y: G.drag.y - 17, w: 34, h: 34 }, String(G.drag.n), { on: true, col: C.brand, size: 14 });
      RK.strip(p, C, G.fb, good ? '$\\text{cada pareja suma 7}$' : '$\\text{opuestas: 1-6, 2-5, 3-4}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const t = (G.tray || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { n: t.n, x, y }; return true; } for (const k of ['bottom', 'back', 'left']) { const [cx, cy] = G.cells[k]; if (G.s[k] != null && hitBox({ x: cx, y: cy, w: G.u, h: G.u }, x, y)) { G.drag = { n: G.s[k], x, y }; G.s[k] = null; return true; } } return false; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; for (const k of ['bottom', 'back', 'left']) { const [cx, cy] = G.cells[k]; if (hitBox({ x: cx - 4, y: cy - 4, w: G.u + 8, h: G.u + 8 }, x, y)) G.s[k] = d.n; } G.touch(); },
    demo(G) { const [cx, cy] = G.cells.left, t = G.tray?.find(b => b.n !== 7 - G.r.right); return t ? { from: { x: t.x + 17, y: t.y + 17 }, to: { x: cx + G.u / 2, y: cy + G.u / 2 }, text: 'Arrastra un número', ty: t.y - 12 } : null; },
    peek: G => ({ cells: G.cells, tray: G.tray }),
  });
  return Object.assign(game, { answer: r => want(r) });
})();
;
//#archivo js/games/dobla-papel.js
// Doblar y perforar (Preuniversitario, pu-es-4; spec 2026-11-18-preuda-razonamiento-completo): cada doblez duplica las capas
// del papel, así que un agujero hecho con el papel doblado n veces atraviesa 2ⁿ capas y al abrir hay 2ⁿ agujeros (por cada
// agujero que se hizo). Se ve el papel doblado; se arrastra cuántos agujeros habrá al desdoblarlo y el juego lo abre.
// params = { rounds: [{ folds, holes }] }   state = { rounds: [{ n }] }   (de 1 a 32)
GAMES['dobla-papel'] = (() => {
  const total = r => 2 ** r.folds * r.holes;
  let ok = (s, r) => s.n === total(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `${total(r)} agujeros`,
    prompt: r => `Se dobla una hoja por la mitad ${r.folds} ${r.folds === 1 ? 'vez' : 'veces'} y se hace${r.holes > 1 ? 'n' : ''} ${r.holes} agujero${r.holes > 1 ? 's' : ''}. ¿Cuántos hay al abrirla?`,
    foot: () => 'Arrastra cuántos agujeros quedan al abrir la hoja',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { n: total(r) } : G.s, good = ok(s, r), x0 = 30, y0 = 110;
      // Capas del papel doblado, una sobre otra.
      const L = 2 ** r.folds, W = 90, H = 70;
      for (let i = Math.min(L, 8) - 1; i >= 0; i--) { p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 220 - i * 18)); p.rect(x0 + i * 3, y0 + i * 3, W, H, 3); }
      for (let h = 0; h < r.holes; h++) { p.noStroke(); p.fill(C.ink); p.circle(x0 + 30 + h * 22, y0 + 34, 9); }
      TK.label(p, C, `${L} capas`, x0 + W / 2, y0 + H + 30, C.mute, 10, 90);
      if (G.locked || good) {        // la hoja abierta: la cuadrícula de capas, con un agujero por capa y por perforación
        const cols = 2 ** Math.ceil(r.folds / 2), rows = 2 ** Math.floor(r.folds / 2), cw = Math.min(28, (G.W - 170) / cols), ch = Math.min(28, 120 / rows), ox = G.W - 30 - cols * cw;
        for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { p.stroke(C.line); p.fill(RK.al(p, C.card, 200)); p.rect(ox + i * cw, y0 + j * ch, cw, ch); for (let h = 0; h < r.holes; h++) { p.noStroke(); p.fill(C.ok); p.circle(ox + i * cw + (h + 1) * cw / (r.holes + 1), y0 + j * ch + ch / 2, 5); } }
        TK.label(p, C, 'abierta', ox + cols * cw / 2, y0 + rows * ch + 14, C.mute, 10, 80);
      }
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 32, s.n - 1, i => ((i + 1) % 4 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$\\text{${s.n} agujeros}$`, { kicker: 'Cada doblez duplica las capas', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X(2), y: G.tY }, text: 'Arrastra los agujeros', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 32) + 1; if (v !== G.s.n || !G.touched[G.cur]) { G.s.n = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ n: total(r) }) });
})();
;
//#archivo js/games/reloj-espejo.js
// El reloj en el espejo (Preuniversitario, pu-es-4; spec 2026-11-18-preuda-razonamiento-completo): en un espejo vertical las
// agujas se ven al otro lado del 12: la hora del espejo y la real suman 12:00. A la izquierda está el reflejo; a la derecha,
// un reloj normal: se arrastra el minutero (y el horario lo sigue) hasta mostrar la hora real.
// params = { rounds: [{ seen: minutos desde las 12:00 }] }   state = { rounds: [{ t }] }   (minutos, de 5 en 5, de 0 a 715)
GAMES['reloj-espejo'] = (() => {
  const real = r => (720 - r.seen) % 720;
  let ok = (s, r) => s.t === real(r);
  const hm = t => `${Math.floor(t / 60) || 12}:${String(t % 60).padStart(2, '0')}`;
  const face = (p, C, c, R, t, mirror, col) => {
    p.stroke(C.ink); p.strokeWeight(2); p.fill(RK.al(p, C.card, 220)); p.circle(c.x, c.y, 2 * R);
    for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + k * Math.PI / 6; p.strokeWeight(k % 3 ? 1 : 2.5); p.line(c.x + R * 0.85 * Math.cos(a), c.y + R * 0.85 * Math.sin(a), c.x + R * 0.95 * Math.cos(a), c.y + R * 0.95 * Math.sin(a)); }
    const sx = mirror ? -1 : 1, am = -Math.PI / 2 + (t % 60) / 60 * 2 * Math.PI, ah = -Math.PI / 2 + (t % 720) / 720 * 2 * Math.PI;
    p.stroke(col); p.strokeWeight(3); p.line(c.x, c.y, c.x + sx * R * 0.5 * Math.cos(ah), c.y + R * 0.5 * Math.sin(ah));
    p.strokeWeight(2); p.line(c.x, c.y, c.x + sx * R * 0.8 * Math.cos(am), c.y + R * 0.8 * Math.sin(am));
    return { mx: c.x + sx * R * 0.8 * Math.cos(am), my: c.y + R * 0.8 * Math.sin(am) };
  };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ t: r.seen }),
    ok,
    solution: r => `son las ${hm(real(r))}`,
    prompt: () => 'Este reloj se ve en un espejo. ¿Qué hora es en realidad?',
    foot: () => 'Arrastra el minutero del reloj de la derecha',
    layout(G) { G.R = Math.min(G.W * 0.21, 72); G.cL = { x: G.W * 0.27, y: 190 }; G.cR = { x: G.W * 0.73, y: 190 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { t: real(r) } : G.s, good = ok(s, r);
      face(p, C, G.cL, G.R, r.seen, true, C.coral); TK.label(p, C, 'en el espejo', G.cL.x, G.cL.y + G.R + 16, C.mute, 10, 100);
      G.hand = face(p, C, G.cR, G.R, s.t, false, good ? C.ok : C.brand); TK.label(p, C, `real: ${hm(s.t)}`, G.cR.x, G.cR.y + G.R + 16, C.ink, 11, 100);
      RK.knob(p, C, G.hand.mx, G.hand.my, C.brand);
      RK.strip(p, C, G.fb, good ? '$\\text{espejo + real} = 12{:}00$' : `$\\text{${hm(s.t)}}$`, { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.hypot(x - G.cR.x, y - G.cR.y) > G.R + 20) return false; G.grab = true; G.prevA = Math.atan2(y - G.cR.y, x - G.cR.x); return true; },
    drag(G, x, y) {
      if (!G.grab) return false;
      const a = Math.atan2(y - G.cR.y, x - G.cR.x); let d = a - G.prevA; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; G.prevA = a;
      G.acc = (G.acc || 0) + d / (2 * Math.PI) * 60; const steps = Math.trunc(G.acc / 5);
      if (steps) { G.acc -= steps * 5; G.s.t = ((G.s.t + steps * 5) % 720 + 720) % 720; G.touch(); }
      return true;
    },
    release(G) { G.grab = false; G.acc = 0; },
    demo: G => ({ from: { x: G.hand?.mx ?? G.cR.x, y: G.hand?.my ?? G.cR.y - 50 }, to: { x: G.cR.x + G.R * 0.8, y: G.cR.y }, text: 'Gira el minutero', ty: G.cR.y + G.R + 36 }),
    peek: G => ({ cR: G.cR, R: G.R }),
  });
  return Object.assign(game, { answer: r => ({ t: real(r) }) });
})();
;
//#archivo js/games/sucesion-kit.js
// Kit de las sucesiones (Preuniversitario, mundo «Secuencias y patrones»; spec 2026-11-18-preuda-razonamiento-completo): un
// juego de «el término que sigue»: se ven los términos como barras y fichas, y se arrastra la altura de la barra que falta
// (el valor que se propone). Cada juego da su propia escena de ayuda (diferencias, sumas, colores por posición).
// o = { aspect, prompt(r), foot, terms(r) → [números] (con null en el que falta), need(r), range(r) → [mín, máx] del valor, extra(G), fmt(v) → rótulo, noBars }
const SUC = (() => {
  function nextGame(o) {
    const ok = velo((s, r) => s.v === o.need(r));
    const game = roundsGame({
      aspect: o.aspect || 1.25,
      init: r => { const [lo] = o.range(r); return { v: o.need(r) === lo ? lo + 1 : lo }; },
      ok,
      solution: r => (o.fmt ? o.fmt(o.need(r)) : `${o.need(r)}`),
      prompt: o.prompt,
      foot: () => o.foot || 'Arrastra la barra que falta hasta su valor',
      layout(G) { G.b = { x: 20, y: 110, w: G.W - 40, h: G.H - 270 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
      enter(G) { G.grab = false; },
      draw(G) {
        const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: o.need(r) } : G.s, good = ok(s, r), T = o.terms(r), n = T.length, b = G.b, [lo0, hi] = o.range(r), lo = Math.min(0, lo0), Y = v => b.y + b.h - (v - lo) / (hi - lo) * b.h, w = b.w / n, y0 = Y(0);
        G.miss = T.indexOf(null); G.Y = Y; G.lo = lo; G.hi = hi; G.vlo = lo0;
        p.stroke(C.line); p.strokeWeight(1); p.line(b.x, y0, b.x + b.w, y0);
        T.forEach((t, i) => {
          const v = t == null ? s.v : t, x = b.x + i * w + w * 0.2, col = o.color ? o.color(C, i, r) : C.sky;
          if (!o.noBars) { p.noStroke(); p.fill(t == null ? (good ? C.ok : C.brand) : col); p.rect(x, Math.min(y0, Y(v)), w * 0.6, Math.abs(Y(v) - y0), 3); }
          TK.label(p, C, o.fmt ? o.fmt(v) : String(v), x + w * 0.3, Y(v) + (v >= 0 ? -10 : 10), t == null ? C.brand : C.ink, 11, w);
        });
        o.extra?.({ ...G, s, T: T.map(t => (t == null ? s.v : t)) });
        const mx = b.x + G.miss * w + w / 2; RK.knob(p, C, mx, Y(s.v), C.brand); G.kx = mx;
        RK.strip(p, C, G.fb, good ? `$\\text{sigue: ${o.fmt ? o.fmt(o.need(r)) : o.need(r)}}$` : `$\\text{¿${o.fmt ? o.fmt(s.v) : s.v}?}$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
      },
      // Arrastre relativo: cada 8 px desde donde se tocó es una unidad (en el celular la barra es corta y las unidades, muchas);
      // un toque sin arrastrar sube o baja una unidad según se toque por encima o por debajo de la punta.
      press(G, x, y) { const w = G.b.w / o.terms(G.r).length; if (Math.abs(x - G.kx) > w * 0.6 + 10 || !hitBox({ x: G.b.x, y: G.b.y - 20, w: G.b.w, h: G.b.h + 40 }, x, y)) return false; G.grab = { y0: y, v0: G.s.v, moved: false }; return true; },
      drag(G, x, y) { if (!G.grab) return false; if (Math.abs(y - G.grab.y0) > 4) G.grab.moved = true; game.set(G, G.grab.v0 + Math.round((G.grab.y0 - y) / 8)); return true; },
      release(G, x, y) { if (G.grab && !G.grab.moved) game.set(G, G.s.v + (y < G.Y(G.s.v) ? 1 : -1)); G.grab = null; },
      demo: G => ({ from: { x: G.kx, y: G.Y(G.s.v) }, to: { x: G.kx, y: G.Y(G.s.v) - 40 }, text: 'Arrastra la barra', ty: G.b.y + 10 }),
      peek: G => ({ b: G.b, kx: G.kx }),
    });
    game.set = (G, raw) => { const v = Math.max(G.vlo, Math.min(G.hi, raw)); if (v !== G.s.v || !G.touched[G.cur]) { G.s.v = v; G.touch(); } };
    return Object.assign(game, { answer: r => ({ v: o.need(r) }) });
  }
  return { nextGame };
})();
;
//#archivo js/games/diferencias-escalera.js
// Las diferencias de las diferencias (Preuniversitario, pu-se-1; spec 2026-11-18-preuda-razonamiento-completo): si las
// diferencias no son iguales, a veces lo son las diferencias de las diferencias (como en los cuadrados). Se arrastra el
// término que sigue; abajo se ven en vivo la fila de diferencias y la de segundas diferencias.
// params = { rounds: [{ seq: [términos conocidos], hi }] }   state = { rounds: [{ v }] }
GAMES['diferencias-escalera'] = SUC.nextGame({
  prompt: () => '¿Qué número sigue? Mira las diferencias de las diferencias',
  terms: r => [...r.seq, null],
  need: r => { const s = r.seq, n = s.length, d1 = s[n - 1] - s[n - 2], d2 = d1 - (s[n - 2] - s[n - 3]); return s[n - 1] + d1 + d2; },
  range: r => [0, r.hi],
  extra: G => {
    const { p, C, T } = G, b = G.b, w = b.w / T.length, y = b.y + b.h + 14;
    T.slice(1).forEach((t, i) => { const d = t - T[i]; TK.label(p, C, `${d >= 0 ? '+' : ''}${d}`, b.x + (i + 1) * w, y, C.coral, 10, w); });
    const D = T.slice(1).map((t, i) => t - T[i]);
    D.slice(1).forEach((t, i) => { const d = t - D[i]; TK.label(p, C, `${d >= 0 ? '+' : ''}${d}`, b.x + (i + 1.5) * w, y + 16, C.mute, 9, w); });
  },
});
;
//#archivo js/games/fibonacci-suma.js
// Sucesiones tipo Fibonacci (Preuniversitario, pu-se-1; spec 2026-11-18-preuda-razonamiento-completo): cada término es la suma
// de los dos anteriores. Falta uno en el medio; se arrastra su barra hasta el valor que hace que la regla se cumpla en todo
// el resto. Debajo de cada término se ve la suma de los dos anteriores y si coincide.
// params = { rounds: [{ seq: [términos con null en el que falta], hi }] }   state = { rounds: [{ v }] }
GAMES['fibonacci-suma'] = SUC.nextGame({
  prompt: () => 'Cada término es la suma de los dos anteriores. ¿Cuál falta?',
  foot: 'Arrastra la barra que falta; abajo se comprueba cada suma',
  terms: r => r.seq,
  need: r => { const k = r.seq.indexOf(null); return k >= 2 ? r.seq[k - 1] + r.seq[k - 2] : r.seq[k + 1] - r.seq[k - 1]; },
  range: r => [0, r.hi],
  extra: G => {
    const { p, C, T } = G, b = G.b, w = b.w / T.length, y = b.y + b.h + 14;
    T.forEach((t, i) => { if (i < 2) return; const sum = T[i - 1] + T[i - 2]; TK.label(p, C, `${T[i - 2]}+${T[i - 1]}`, b.x + (i + 0.5) * w, y, sum === t && !VELO.on ? C.ok : C.bad, 9, w); });
  },
});
;
//#archivo js/games/alterna-dos.js
// Dos sucesiones intercaladas (Preuniversitario, pu-se-1 y pu-se-2; spec 2026-11-18-preuda-razonamiento-completo): a veces
// los términos de las posiciones impares siguen una regla y los de las pares otra. Las barras se pintan de dos colores según
// la posición; se arrastra el término que sigue (que pertenece a una de las dos).
// params = { rounds: [{ seq: [términos conocidos], need, hi }] }   state = { rounds: [{ v }] }
GAMES['alterna-dos'] = SUC.nextGame({
  prompt: () => '¿Qué sigue? Hay dos sucesiones intercaladas',
  terms: r => [...r.seq, null],
  need: r => r.need,
  range: r => [0, r.hi],
  color: (C, i) => (i % 2 ? C.coral : C.sky),
});
;
//#archivo js/games/letras-salto.js
// Letras que saltan (Preuniversitario, pu-se-2; spec 2026-11-18-preuda-razonamiento-completo): cada letra vale su posición en
// el alfabeto sin Ñ (A = 1 … Z = 26). Las letras se ven como barras de esa altura; se arrastra la barra de la que sigue y
// abajo se leen las posiciones y los saltos entre ellas.
// params = { rounds: [{ seq: ['B', 'D', …], need: 'X' }] }   state = { rounds: [{ v }] }   (v de 1 a 26)
GAMES['letras-salto'] = (() => {
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', pos = l => ABC.indexOf(l) + 1;
  return SUC.nextGame({
    prompt: () => '¿Qué letra sigue? (sin Ñ: A = 1, …, Z = 26)',
    foot: 'Arrastra la barra: su altura es la posición de la letra',
    terms: r => [...r.seq.map(pos), null],
    need: r => pos(r.need),
    range: () => [1, 26],
    fmt: v => ABC[v - 1] || '?',
    extra: G => {
      const { p, C, T } = G, b = G.b, w = b.w / T.length, y = b.y + b.h + 14;
      T.forEach((t, i) => TK.label(p, C, String(t), b.x + (i + 0.5) * w, y, C.mute, 10, w));
      T.slice(1).forEach((t, i) => { const d = t - T[i]; TK.label(p, C, `${d >= 0 ? '+' : ''}${d}`, b.x + (i + 1) * w, y + 16, C.coral, 9, w); });
    },
  });
})();
;
//#archivo js/games/figura-patron.js
// Figuras que crecen (Preuniversitario, pu-se-2; spec 2026-11-18-preuda-razonamiento-completo): cada figura es un montón de
// puntos ordenados en filas; se ven las primeras y se arrastra la que sigue hasta que tenga los puntos justos. Abajo se ve
// cuántos puntos gana cada figura.
// params = { rounds: [{ seq: [puntos de las primeras figuras], need, cols, hi }] }   state = { rounds: [{ v }] }
GAMES['figura-patron'] = SUC.nextGame({
  prompt: () => '¿Cuántos puntos tiene la figura que sigue?',
  foot: 'Arrastra la figura que falta para darle puntos',
  terms: r => [...r.seq, null],
  need: r => r.need,
  range: r => [1, r.hi],
  noBars: true,
  extra: G => {
    const { p, C, T, r } = G, b = G.b, w = b.w / T.length, y0 = G.Y(0), cols = r.cols || 3, good = !VELO.on && G.s.v === r.need;
    T.forEach((v, i) => {
      const rows = Math.ceil(v / cols), top = G.Y(v), x0 = b.x + i * w + w * 0.15, cw = w * 0.7 / cols, rh = (y0 - top) / Math.max(rows, 1), d = Math.max(3, Math.min(cw, rh) * 0.7), miss = i === G.miss;
      p.noStroke(); p.fill(miss ? (good ? C.ok : C.brand) : C.sky);
      for (let k = 0; k < v; k++) p.circle(x0 + (k % cols + 0.5) * cw, y0 - (Math.floor(k / cols) + 0.5) * rh, d);
      TK.label(p, C, `fig ${i + 1}`, b.x + (i + 0.5) * w, y0 + 14, C.mute, 9, w);
    });
    T.slice(1).forEach((t, i) => { const d = t - T[i]; TK.label(p, C, `+${d}`, b.x + (i + 1) * w, y0 + 30, C.coral, 9, w); });
  },
});
;
//#archivo js/games/ciclo-reloj.js
// La rueda de la semana (Preuniversitario, pu-se-3; spec 2026-11-18-preuda-razonamiento-completo): los días se repiten cada 7.
// Una rueda con los siete días y una flecha que sale del día de hoy: se gira la flecha hasta el día pedido. El juego cuenta
// cuántos días avanza la flecha (k) y muestra si lo que queda, n − k, son semanas completas.
// params = { rounds: [{ start: 0 (lunes) … 6, n }] }   state = { rounds: [{ d }] }   (día 0 a 6)
GAMES['ciclo-reloj'] = (() => {
  const DAYS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
  const need = r => (r.start + r.n) % 7;
  let ok = (s, r) => s.d === need(r);
  const ang = d => -Math.PI / 2 + d * 2 * Math.PI / 7;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ d: need(r) === r.start ? (r.start + 1) % 7 : r.start }),
    ok,
    solution: r => `${r.n} = 7 · ${Math.floor(r.n / 7)} + ${r.n % 7}: ${DAYS[need(r)]}`,
    prompt: r => `Hoy es ${DAYS[r.start]}. ¿Qué día será dentro de ${r.n} días?`,
    foot: () => 'Gira la flecha hasta el día',
    layout(G) { G.R = Math.min(G.W * 0.33, 118); G.c = { x: G.W / 2, y: 92 + G.R + 10 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { d: need(r) } : G.s, good = ok(s, r), c = G.c, R = G.R, k = ((s.d - r.start) % 7 + 7) % 7, rest = r.n - k;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.circle(c.x, c.y, 2 * R);
      for (let i = 0; i < 7; i++) {
        const a = ang(i), x = c.x + R * 0.78 * Math.cos(a), y = c.y + R * 0.78 * Math.sin(a), on = i === s.d, here = i === r.start;
        p.noStroke(); p.fill(on ? (good ? C.ok : C.brand) : here ? RK.al(p, C.sky, 120) : RK.al(p, C.line, 80)); p.circle(x, y, 40);
        TK.label(p, C, DAYS[i].slice(0, 3), x, y, on ? inkOn(good ? C.ok : C.brand) : C.ink, 11, 38);
      }
      p.noFill(); p.stroke(C.coral); p.strokeWeight(2);
      if (k) p.arc(c.x, c.y, R * 0.9, R * 0.9, ang(r.start), ang(r.start + k));
      const a = ang(s.d); p.stroke(good ? C.ok : C.brand); p.strokeWeight(3); p.line(c.x, c.y, c.x + R * 0.55 * Math.cos(a), c.y + R * 0.55 * Math.sin(a));
      G.tip = { x: c.x + R * 0.55 * Math.cos(a), y: c.y + R * 0.55 * Math.sin(a) }; RK.knob(p, C, G.tip.x, G.tip.y, C.brand);
      TK.label(p, C, `avanza ${k}`, c.x, c.y + 18, C.coral, 10, 80);
      const mult = rest % 7 === 0;
      RK.strip(p, C, G.fb, `$${r.n} - ${k} = ${rest}$`, { kicker: mult ? `${rest} son ${rest / 7} semanas completas` : `${rest} no son semanas completas`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.hypot(x - G.c.x, y - G.c.y) > G.R + 16) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => { const a = ang(G.s.d + 2); return { from: G.tip || G.c, to: { x: G.c.x + G.R * 0.6 * Math.cos(a), y: G.c.y + G.R * 0.6 * Math.sin(a) }, text: 'Gira la flecha', ty: G.c.y + G.R + 22 }; },
    peek: G => ({ c: G.c, R: G.R }),
  });
  game.move = (G, x, y) => {
    if (Math.hypot(x - G.c.x, y - G.c.y) < 12) return;
    let a = Math.atan2(y - G.c.y, x - G.c.x) + Math.PI / 2; if (a < 0) a += 2 * Math.PI;
    const d = Math.round(a / (2 * Math.PI / 7)) % 7;
    if (d !== G.s.d || !G.touched[G.cur]) { G.s.d = d; G.touch(); }
  };
  return Object.assign(game, { answer: r => ({ d: need(r) }) });
})();
;
//#archivo js/games/ciclo-colores.js
// El collar que se repite (Preuniversitario, pu-se-3; spec 2026-11-18-preuda-razonamiento-completo): un collar repite siempre
// el mismo grupo de cuentas de colores. Se ven las primeras con su número; se arrastra desde la bandeja la cuenta del color que
// va en la posición pedida y se suelta en su hueco.
// params = { rounds: [{ cyc: ['coral', 'sky', …] (colores distintos de la paleta), N }] }   state = { rounds: [{ c }] }   (c: índice en cyc o −1)
GAMES['ciclo-colores'] = (() => {
  const need = r => (r.N - 1) % r.cyc.length;
  let ok = (s, r) => s.c === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ c: -1 }),
    answered: s => s.c >= 0,
    ok,
    solution: r => `${r.N} deja residuo ${r.N % r.cyc.length} al dividir entre ${r.cyc.length}: la cuenta ${need(r) + 1} del grupo`,
    prompt: r => `¿De qué color es la cuenta número ${r.N}?`,
    foot: () => 'Arrastra una cuenta de la bandeja al hueco',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; G.slot = { x: G.W / 2, y: 236 }; G.trayY = Math.max(G.H - 112, 300); },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { c: need(r) } : G.s, good = ok(s, r), k = r.cyc.length, shown = Math.min(2 * k + 1, 9), w = (G.W - 40) / shown;
      p.stroke(C.line); p.strokeWeight(1.5); p.noFill(); p.line(20, 128, G.W - 20, 128);
      for (let i = 0; i < shown; i++) { const x = 20 + (i + 0.5) * w; p.stroke(C.ink); p.strokeWeight(1); p.fill(C[r.cyc[i % k]]); p.circle(x, 128, Math.min(w * 0.7, 28)); TK.label(p, C, String(i + 1), x, 156, C.mute, 10, w); }
      TK.label(p, C, '…', G.W / 2, 190, C.mute, 16, 40);
      const sl = G.slot; p.stroke(good ? C.ok : C.brand); p.strokeWeight(2); p.fill(s.c >= 0 && G.grab < 0 ? C[r.cyc[s.c]] : RK.al(p, C.card, 120)); p.circle(sl.x, sl.y, 40);
      TK.label(p, C, `cuenta ${r.N}`, sl.x, sl.y + 34, C.ink, 12, 120);
      const tw = (G.W - 40) / k; G.tray = r.cyc.map((col, i) => ({ x: 20 + (i + 0.5) * tw, y: G.trayY, col }));
      G.tray.forEach((t, i) => { p.stroke(C.ink); p.strokeWeight(1); p.fill(C[t.col]); p.circle(t.x, t.y, 32); });
      if (G.grab >= 0) { p.stroke(C.ink); p.fill(C[r.cyc[G.grab]]); p.circle(G.gx, G.gy, 36); }
      RK.strip(p, C, G.fb, !good ? `$\\text{grupos de}\\ ${k}\\ \\text{cuentas}$` : `$${r.N} = ${k}\\cdot ${Math.floor((r.N - 1) / k)} + ${(r.N - 1) % k + 1}$`, { kicker: good ? `es la cuenta ${(r.N - 1) % k + 1} de su grupo` : '', col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const i = (G.tray || []).findIndex(t => Math.hypot(x - t.x, y - t.y) < 24); if (i < 0) return false; G.grab = i; G.gx = x; G.gy = y; return true; },
    drag(G, x, y) { if (G.grab < 0) return false; G.gx = x; G.gy = y; return true; },
    release(G) { if (G.grab < 0) return; if (Math.hypot(G.gx - G.slot.x, G.gy - G.slot.y) < 40) { G.s.c = G.grab; G.touch(); } G.grab = -1; },
    demo: G => ({ from: G.tray ? G.tray[0] : { x: 40, y: G.trayY }, to: G.slot, text: 'Arrastra al hueco', ty: G.slot.y - 34 }),
    peek: G => ({ tray: G.tray, slot: G.slot }),
  });
  return Object.assign(game, { answer: r => ({ c: need(r) }) });
})();
;
//#archivo js/games/ultima-cifra.js
// La última cifra de una potencia (Preuniversitario, pu-se-3; spec 2026-11-18-preuda-razonamiento-completo): la última cifra de
// a, a², a³… se repite en un ciclo. El juego calcula las primeras potencias y marca su última cifra; se arrastra el marcador
// de la regla 0–9 hasta la cifra en que termina aⁿ.
// params = { rounds: [{ a, n }] }   state = { rounds: [{ d }] }   (d de 0 a 9)
GAMES['ultima-cifra'] = (() => {
  const last = (a, n) => { let x = 1; for (let i = 0; i < n; i++) x = x * a % 10; return x; };
  let ok = (s, r) => s.d === last(r.a, r.n);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ d: last(r.a, r.n) === 0 ? 1 : 0 }),
    ok,
    solution: r => `$${r.a}^{${r.n}}$ termina en ${last(r.a, r.n)}`,
    prompt: r => `¿En qué cifra termina $${r.a}^{${r.n}}$?`,
    foot: () => 'Arrastra el marcador a la última cifra',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { d: last(r.a, r.n) } : G.s, good = ok(s, r), y0 = 96, rh = (G.tY - 40 - y0) / 5;
      for (let k = 1; k <= 6; k++) {
        const str = String(Math.pow(r.a, k)), y = y0 + (k - 1) * rh, tx = str.length > 9 ? '…' + str.slice(-8) : str;
        TK.label(p, C, `$${r.a}^{${k}}$`, 46, y, C.mute, 12, 60);
        TK.label(p, C, tx.length > 1 ? tx.slice(0, -1) : '', G.W * 0.48, y, C.ink, 12, G.W * 0.45);
        p.noStroke(); p.fill(RK.al(p, C.coral, 60)); p.rect(G.W * 0.8 - 13, y - 12, 26, 24, 6);
        TK.label(p, C, str.slice(-1), G.W * 0.8, y, C.ink, 14, 26);
      }
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 10, s.d, i => String(i), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, good ? `$${r.a}^{${r.n}}\\ \\text{termina en}\\ ${s.d}$` : `$\\text{¿termina en}\\ ${s.d}?$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.d), y: G.tY }, to: { x: G.X(G.s.d + 3), y: G.tY }, text: 'Arrastra el marcador', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const d = RK.pick(x, 30, G.W - 30, 10); if (d !== G.s.d || !G.touched[G.cur]) { G.s.d = d; G.touch(); } };
  return Object.assign(game, { answer: r => ({ d: last(r.a, r.n) }) });
})();
;
//#archivo js/games/codigo-kit.js
// Kit de los códigos (Preuniversitario, mundo «Codificación»; spec 2026-11-18-preuda-razonamiento-completo): una fila de
// casillas que se llena arrastrando fichas de una bandeja (las fichas no se gastan: se pueden usar varias veces). Cada juego da
// lo que se ve arriba (la clave, los ejemplos) y qué ficha va en cada casilla.
// o = { aspect, prompt(r), foot, tray(r) → [rótulos], need(r) → [índice de ficha por casilla], over(r, i) → rótulo sobre la
//       casilla i, decor(G), done(r) → texto al acertar, col(C), alt(r) → [[otras respuestas igual de válidas]] (p. ej. ¬q ∨ ¬p) }
const CODK = (() => {
  function fillGame(o) {
    const ok = velo((s, r) => [o.need(r), ...(o.alt ? o.alt(r) || [] : [])].some(nd => nd.every((k, i) => s.f[i] === k)));
    const answer = r => ({ f: o.need(r).slice() });
    const game = roundsGame({
      aspect: o.aspect || 1.25,
      init: r => ({ f: o.need(r).map(() => -1) }),
      answered: s => s.f.some(k => k >= 0),
      ok,
      solution: r => o.need(r).map(k => o.tray(r)[k]).join(' '),
      prompt: o.prompt,
      foot: () => o.foot || 'Arrastra fichas de la bandeja a las casillas',
      layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
      enter(G) { G.drag = null; },
      draw(G) {
        const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r), n = o.need(r).length, T = o.tray(r);
        o.decor?.({ ...G, s });
        const sw = Math.min(o.chipW || 46, (G.W - 32) / n - 6), sy = G.slotY || 232, x0 = (G.W - n * (sw + 6) + 6) / 2;
        G.slots = Array.from({ length: n }, (_, i) => ({ x: x0 + i * (sw + 6), y: sy, w: sw, h: 40 }));
        G.slots.forEach((b, i) => {
          if (o.over) TK.label(p, C, o.over(r, i), b.x + b.w / 2, b.y - 12, C.ink, 13, b.w + 4);
          const k = s.f[i];
          if (k >= 0) RK.chip(p, C, b, T[k], { on: true, col: good ? C.ok : (o.col?.(C) || C.sky), size: 14 });
          else { p.noFill(); p.stroke(C.line); p.strokeWeight(1.2); p.drawingContext.setLineDash([4, 3]); p.rect(b.x, b.y, b.w, b.h, 8); p.drawingContext.setLineDash([]); }
        });
        const per = Math.min(T.length, o.perRow || 7), tw = Math.min(o.chipW || 44, (G.W - 24) / per - 6), rows = Math.ceil(T.length / per), ty0 = G.H - 80 - rows * 46;
        G.tray = T.map((t, i) => { const row = Math.floor(i / per), inRow = Math.min(per, T.length - row * per), tx0 = (G.W - inRow * (tw + 6) + 6) / 2; return { x: tx0 + (i % per) * (tw + 6), y: ty0 + row * 46, w: tw, h: 38, k: i }; });
        G.tray.forEach(b => RK.chip(p, C, b, T[b.k], { on: false, size: 14 }));
        if (G.drag) RK.chip(p, C, { x: G.drag.x - tw / 2, y: G.drag.y - 19, w: tw, h: 38 }, T[G.drag.k], { on: true, col: C.brand, size: 14 });
        RK.strip(p, C, G.fb, good ? ((d => (d.includes('$') ? d : `$\\text{${d}}$`))(o.done ? o.done(r) : 'código correcto')) : VELO.on ? '$\\text{una ficha en cada casilla}$' : '$\\text{completa todas las casillas}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
      },
      press(G, x, y) {
        const t = (G.tray || []).find(b => hitBox(b, x, y));
        if (t) { G.drag = { k: t.k, x, y }; return true; }
        const i = (G.slots || []).findIndex(b => hitBox(b, x, y));
        if (i >= 0 && G.s.f[i] >= 0) { G.drag = { k: G.s.f[i], x, y }; G.s.f[i] = -1; G.touch(); return true; }
        return false;
      },
      drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
      release(G, x, y) { if (!G.drag) return; const i = (G.slots || []).findIndex(b => hitBox({ x: b.x - 6, y: b.y - 10, w: b.w + 12, h: b.h + 20 }, x, y)); if (i >= 0) { G.s.f[i] = G.drag.k; G.touch(); } G.drag = null; },
      // La mano arrastra una ficha que NO es la de la respuesta (así la demostración no regala nada).
      demo(G) { const need = o.need(G.r), n = (G.tray || []).length, k = [...Array(n).keys()].find(i => !need.includes(i)) ?? (need[0] + 1) % Math.max(n, 1), t = G.tray?.[k], sl = G.slots?.[0]; if (!t || !sl) return null; return { from: { x: t.x + t.w / 2, y: t.y + 19 }, to: { x: sl.x + sl.w / 2, y: sl.y + 20 }, text: 'Arrastra una ficha', ty: Math.min(sl.y + 58, (sl.y + 40 + Math.min(...G.tray.map(b => b.y))) / 2) }; },
      peek: G => ({ slots: G.slots, tray: G.tray }),
    });
    return Object.assign(game, { answer });
  }
  return { fillGame };
})();
;
//#archivo js/games/clave-simbolos.js
// Clave de símbolos (Preuniversitario, pu-cd-1 y pu-cd-2; spec 2026-11-18-preuda-razonamiento-completo): cada letra se cambia
// siempre por el mismo símbolo. Arriba está la tabla de la clave (o, si hay `ex`, unos ejemplos ya cifrados de donde hay que
// sacarla); se arrastran fichas para cifrar una palabra (mode 'code') o para descifrar un mensaje (mode 'decode').
// params = { rounds: [{ key: [[letra, símbolo], …], word, mode, ex?: [[palabra, cifrada], …] }] }   state = { rounds: [{ f: [ficha | −1] }] }
GAMES['clave-simbolos'] = (() => {
  const L = r => r.key.map(k => k[0]), S = r => r.key.map(k => k[1]);
  const coded = r => [...r.word].map(c => S(r)[L(r).indexOf(c)]);
  return CODK.fillGame({
    aspect: 1.3,
    prompt: r => (r.mode === 'decode' ? 'Descifra el mensaje con la clave' : `Cifra la palabra ${r.word}`),
    tray: r => (r.mode === 'decode' ? L(r) : S(r)),
    need: r => [...r.word].map(c => L(r).indexOf(c)),
    over: (r, i) => (r.mode === 'decode' ? coded(r)[i] : r.word[i]),
    done: r => (r.mode === 'decode' ? `dice ${r.word}` : `${r.word} se cifra ${coded(r).join(' ')}`),
    decor(G) {
      const { p, C, r } = G;
      if (r.ex) {
        TK.label(p, C, 'Ejemplos de la clave:', G.W / 2, 94, C.mute, 10, G.W - 30);
        r.ex.forEach(([w, c], i) => TK.label(p, C, `${w}  →  ${c}`, G.W / 2, 118 + i * 22, C.ink, 14, G.W - 30));
        return;
      }
      const n = r.key.length, cw = Math.min(40, (G.W - 30) / n);
      const x0 = (G.W - n * cw) / 2;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(x0 - 4, 96, n * cw + 8, 74, 8);
      r.key.forEach(([l, s], i) => {
        const x = x0 + (i + 0.5) * cw;
        TK.label(p, C, l, x, 114, C.ink, 14, cw);
        TK.label(p, C, '↓', x, 133, C.mute, 10, cw);
        TK.label(p, C, s, x, 152, C.coral, 15, cw);
      });
    },
  });
})();
;
//#archivo js/games/permuta-codigo.js
// El código que reordena (Preuniversitario, pu-cd-2; spec 2026-11-18-preuda-razonamiento-completo): un código que no cambia
// las letras, solo su orden. Con los ejemplos se descubre a qué lugar va cada letra, y se arrastran las letras de la palabra
// nueva a las casillas en el orden del código.
// params = { rounds: [{ ex: [[palabra, cifrada], …] (letras distintas), word }] }   state = { rounds: [{ f: [ficha | −1] }] }
GAMES['permuta-codigo'] = (() => {
  const perm = r => { const [a, b] = r.ex[0]; return [...b].map(c => a.indexOf(c)); };
  const out = r => perm(r).map(i => r.word[i]).join('');
  const tray = r => [...new Set(r.word)].sort();
  return CODK.fillGame({
    aspect: 1.3,
    prompt: r => `¿Cómo se escribe ${r.word} en este código?`,
    foot: 'Arrastra las letras en el orden del código',
    tray,
    need: r => [...out(r)].map(c => tray(r).indexOf(c)),
    over: (r, i) => `${i + 1}`,
    done: r => `${r.word} se escribe ${out(r)}`,
    col: C => C.mint,
    decor(G) {
      const { p, C, r } = G;
      TK.label(p, C, 'Ejemplos:', G.W / 2, 94, C.mute, 10, G.W - 30);
      r.ex.forEach(([w, c], i) => TK.label(p, C, `${w}  →  ${c}`, G.W / 2, 118 + i * 24, C.ink, 15, G.W - 30));
      TK.label(p, C, `${r.word}  →  ?`, G.W / 2, 118 + r.ex.length * 24 + 8, C.brand, 15, G.W - 30);
    },
  });
})();
;
//#archivo js/games/rueda-cesar.js
// La rueda de César (Preuniversitario, pu-cd-1 y pu-cd-2; spec 2026-11-18-preuda-razonamiento-completo): dos anillos con el
// alfabeto sin Ñ. El de afuera es la letra original; el de adentro, la cifrada. Se gira el anillo de adentro hasta que la pista
// se cumpla (una letra y su cifrada, o una palabra y su cifrada) y entonces el mensaje secreto se lee solo, descifrado.
// params = { rounds: [{ pair: [original, cifrada], msg: mensaje cifrado }] }   state = { rounds: [{ k }] }   (k de 0 a 25)
GAMES['rueda-cesar'] = (() => {
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', idx = c => ABC.indexOf(c);
  const shift = r => (idx(r.pair[1][0]) - idx(r.pair[0][0]) + 26) % 26;
  const enc = (w, k) => [...w].map(c => (idx(c) < 0 ? c : ABC[(idx(c) + k) % 26])).join('');
  const dec = (w, k) => enc(w, (26 - k) % 26);
  let ok = (s, r) => s.k === shift(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: r => ({ k: shift(r) === 0 ? 1 : 0 }),
    ok,
    solution: r => `clave +${shift(r)}: ${r.msg} dice ${dec(r.msg, shift(r))}`,
    prompt: r => `Si ${r.pair[0]} se cifra ${r.pair[1]}, ¿qué dice ${r.msg}?`,
    foot: () => 'Gira el anillo de adentro',
    layout(G) { G.R = Math.min(G.W * 0.42, 150); G.c = { x: G.W / 2, y: 100 + G.R }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { k: shift(r) } : G.s, good = ok(s, r), c = G.c, R = G.R, step = 2 * Math.PI / 26;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.circle(c.x, c.y, 2 * R);
      p.fill(RK.al(p, C.sky, 40)); p.circle(c.x, c.y, 2 * R * 0.72);
      const hot = new Set([...r.pair[0]].map(idx));
      for (let i = 0; i < 26; i++) {
        const a = -Math.PI / 2 + i * step;
        TK.label(p, C, ABC[i], c.x + R * 0.86 * Math.cos(a), c.y + R * 0.86 * Math.sin(a), hot.has(i) ? C.brand : C.ink, 11, 14);
        TK.label(p, C, ABC[(i + s.k) % 26], c.x + R * 0.6 * Math.cos(a), c.y + R * 0.6 * Math.sin(a), hot.has(i) ? C.coral : C.mute, 10, 14);
      }
      const a0 = -Math.PI / 2; p.stroke(C.brand); p.strokeWeight(2); p.line(c.x + R * 0.68 * Math.cos(a0), c.y + R * 0.68 * Math.sin(a0), c.x + R * 0.78 * Math.cos(a0), c.y + R * 0.78 * Math.sin(a0));
      const now = enc(r.pair[0], s.k), match = now === r.pair[1];
      TK.label(p, C, `${r.pair[0]} → ${now}`, c.x, c.y - 12, match && !VELO.on ? C.ok : C.ink, 13, R);
      TK.label(p, C, `clave +${s.k}`, c.x, c.y + 12, C.mute, 10, R);
      RK.strip(p, C, G.fb, `$\\text{${r.msg} → ${dec(r.msg, s.k)}}$`, { kicker: good ? 'mensaje descifrado' : 'el mensaje con esta clave', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const d = Math.hypot(x - G.c.x, y - G.c.y); if (d > G.R + 10) return false; G.grab = true; G.prevA = Math.atan2(y - G.c.y, x - G.c.x); G.acc = 0; return true; },
    drag(G, x, y) {
      if (!G.grab) return false;
      const a = Math.atan2(y - G.c.y, x - G.c.x); let d = a - G.prevA; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; G.prevA = a;
      G.acc += d / (2 * Math.PI / 26); const st = Math.trunc(G.acc);
      if (st) { G.acc -= st; G.s.k = ((G.s.k - st) % 26 + 26) % 26; G.touch(); }
      return true;
    },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.c.x + G.R * 0.6, y: G.c.y }, to: { x: G.c.x, y: G.c.y + G.R * 0.6 }, text: 'Gira el anillo', ty: G.c.y + G.R + 18 }),
    peek: G => ({ c: G.c, R: G.R }),
  });
  return Object.assign(game, { answer: r => ({ k: shift(r) }) });
})();
;
//#archivo js/games/altura-letras.js
// Las letras valen su lugar (Preuniversitario, pu-cd-1; spec 2026-11-18-preuda-razonamiento-completo): en el código A = 1,
// B = 2, …, Z = 26 (sin Ñ) cada letra de la palabra es una columna. A la izquierda está la regla del alfabeto; se arrastra cada
// columna hasta la altura de su letra y el juego suma lo que vale la palabra.
// params = { rounds: [{ word }] }   state = { rounds: [{ h: [altura por letra] }] }   (de 1 a 26)
GAMES['altura-letras'] = (() => {
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', pos = c => ABC.indexOf(c) + 1;
  const need = r => [...r.word].map(pos);
  let ok = (s, r) => need(r).every((v, i) => s.h[i] === v);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ h: need(r).map(v => (v === 1 ? 2 : 1)) }),
    ok,
    solution: r => `${r.word} = ${need(r).join(' + ')} = ${need(r).reduce((a, b) => a + b, 0)}`,
    prompt: r => `¿Cuánto vale ${r.word}? (A = 1, …, Z = 26, sin Ñ)`,
    foot: () => 'Sube cada columna hasta la altura de su letra',
    layout(G) { G.b = { x: 46, y: 96, w: G.W - 62, h: G.H - 230 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { h: need(r) } : G.s, good = ok(s, r), b = G.b, n = r.word.length, w = b.w / n, Y = v => b.y + b.h - v / 26 * b.h;
      G.Y = Y;
      for (let v = 1; v <= 26; v++) {
        const y = Y(v), major = v % 5 === 0 || v === 1;
        p.stroke(RK.al(p, C.line, major ? 160 : 60)); p.strokeWeight(1); p.line(b.x, y, b.x + b.w, y);
        if (major || v === 26) TK.label(p, C, `${ABC[v - 1]} ${v}`, 24, y, C.mute, 8, 40);
      }
      G.cols = [...r.word].map((ch, i) => {
        const v = s.h[i], x = b.x + i * w + w * 0.2, cw = w * 0.6, right = v === pos(ch);
        p.noStroke(); p.fill(right && good ? C.ok : C.sky); p.rect(x, Y(v), cw, b.y + b.h - Y(v), 3);
        TK.label(p, C, ABC[v - 1], x + cw / 2, Y(v) - 10, C.ink, 11, cw);
        TK.label(p, C, ch, x + cw / 2, b.y + b.h + 14, C.brand, 14, cw);
        TK.label(p, C, String(v), x + cw / 2, b.y + b.h + 32, C.mute, 10, cw);
        return { x: x + cw / 2, y: Y(v) };
      });
      const sum = s.h.reduce((a, c) => a + c, 0);
      RK.strip(p, C, G.fb, `$${s.h.join(' + ')} = ${sum}$`, { kicker: good ? `${r.word} vale ${sum}` : 'lo que vale con estas alturas', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const n = G.r.word.length, w = G.b.w / n, i = Math.floor((x - G.b.x) / w); if (i < 0 || i >= n || y < G.b.y - 20 || y > G.b.y + G.b.h + 10) return false; G.grab = i; game.move(G, y); return true; },
    drag(G, x, y) { if (G.grab < 0) return false; game.move(G, y); return true; },
    release(G) { G.grab = -1; },
    demo: G => (G.cols ? { from: G.cols[0], to: { x: G.cols[0].x, y: G.cols[0].y - 60 }, text: 'Sube la columna', ty: G.b.y + 10 } : null),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, y) => { const b = G.b, v = Math.max(1, Math.min(26, Math.round((b.y + b.h - y) / b.h * 26))); if (v !== G.s.h[G.grab] || !G.touched[G.cur]) { G.s.h[G.grab] = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ h: need(r) }) });
})();
;
//#archivo js/games/binario-luces.js
// Las luces del código binario (Preuniversitario, pu-cd-1; spec 2026-11-18-preuda-razonamiento-completo): una fila de bombillos
// que valen 16, 8, 4, 2 y 1 (cada uno el doble del de su derecha). Se tocan los bombillos para prenderlos o apagarlos hasta
// que lo que suman los prendidos sea el número pedido; abajo se lee el código de unos y ceros.
// params = { rounds: [{ n, bits }] }   state = { rounds: [{ on: [0 | 1 por bombillo] }] }
GAMES['binario-luces'] = (() => {
  const val = (on) => on.reduce((a, b) => a * 2 + b, 0);
  let ok = (s, r) => val(s.on) === r.n;
  const bitsOf = r => Array.from({ length: r.bits }, (_, i) => (r.n >> (r.bits - 1 - i)) & 1);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ on: Array(r.bits).fill(0) }),
    answered: s => s.on.some(Boolean),
    ok,
    solution: r => `${r.n} = ${bitsOf(r).join('')}`,
    prompt: r => `Prende los bombillos que suman ${r.n}`,
    foot: () => 'Toca un bombillo para prenderlo o apagarlo',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { on: bitsOf(r) } : G.s, good = ok(s, r), n = r.bits, w = (G.W - 30) / n, y = 170, d = Math.min(w * 0.7, 52);
      G.bulbs = s.on.map((b, i) => {
        const x = 15 + (i + 0.5) * w, v = 2 ** (n - 1 - i);
        if (b) { p.noStroke(); p.fill(RK.al(p, C.sun, 70)); p.circle(x, y, d * 1.5); }
        p.stroke(C.ink); p.strokeWeight(1.4); p.fill(b ? C.sun : RK.al(p, C.card, 200)); p.circle(x, y, d);
        p.noStroke(); p.fill(C.mute); p.rect(x - d * 0.18, y + d / 2 - 2, d * 0.36, 10, 2);
        TK.label(p, C, String(v), x, y - d / 2 - 14, C.mute, 11, w);
        TK.label(p, C, String(b), x, y + d / 2 + 26, b ? C.ink : C.mute, 16, w);
        return { x, y, d };
      });
      const parts = s.on.map((b, i) => (b ? 2 ** (n - 1 - i) : 0)).filter(Boolean);
      RK.strip(p, C, G.fb, `$${parts.length ? parts.join(' + ') : '0'} = ${val(s.on)}$`, { kicker: `código ${s.on.join('')}`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const i = (G.bulbs || []).findIndex(b => Math.hypot(x - b.x, y - b.y) < b.d / 2 + 8); if (i < 0) return false; G.s.on[i] = 1 - G.s.on[i]; G.touch(); return true; },
    demo: G => (G.bulbs ? { from: G.bulbs[0], to: G.bulbs[0], text: 'Toca un bombillo', ty: G.bulbs[0].y + 70 } : null),
    peek: G => ({ bulbs: G.bulbs }),
  });
  return Object.assign(game, { answer: r => ({ on: bitsOf(r) }) });
})();
;
//#archivo js/games/maquina-regla.js
// La máquina de la regla (Preuniversitario, pu-cd-2; spec 2026-11-18-preuda-razonamiento-completo): una máquina convierte
// números según una regla escondida. Se arrastra una ficha de regla a la máquina (y, si lleva número, se desliza ese número);
// la máquina prueba la regla con todos los ejemplos y marca cuáles cumple. La regla buena tiene que servir para todos; entonces
// la máquina dice qué sale con el número nuevo.
// params = { rounds: [{ ex: [[entra, sale], …], ask, op, k? }] }   state = { rounds: [{ op: índice | −1, k }] }   (k de 0 a 12)
GAMES['maquina-regla'] = (() => {
  const OPS = [
    { id: 'add', lab: '+ k', f: (x, k) => x + k, k: true },
    { id: 'sub', lab: '− k', f: (x, k) => x - k, k: true },
    { id: 'mul', lab: '× k', f: (x, k) => x * k, k: true },
    { id: 'dsum', lab: 'suma cifras', f: x => [...String(x)].reduce((a, c) => a + +c, 0) },
    { id: 'dmul', lab: 'multiplica cifras', f: x => [...String(x)].reduce((a, c) => a * +c, 1) },
    { id: 'rev', lab: 'al revés', f: x => +[...String(x)].reverse().join('') },
  ];
  const run = (s, x) => (s.op < 0 ? null : OPS[s.op].f(x, s.k));
  let ok = (s, r) => s.op >= 0 && r.ex.every(([a, b]) => run(s, a) === b);
  const answer = r => ({ op: OPS.findIndex(o => o.id === r.op), k: r.k ?? 0 });
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.4,
    init: () => ({ op: -1, k: 0 }),
    answered: s => s.op >= 0,
    ok,
    solution: r => { const s = answer(r), o = OPS[s.op]; return `regla «${o.k ? o.lab.replace('k', s.k) : o.lab}»: ${r.ask} → ${run(s, r.ask)}`; },
    prompt: () => 'Descubre la regla de la máquina',
    foot: (r, s) => (s.op >= 0 && OPS[s.op].k ? 'Desliza el número de la regla' : 'Arrastra una regla a la máquina'),
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; G.tY = G.H - 96; },
    enter(G) { G.drag = null; G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r);
      const mx = 16, mw = G.W - 32, my = 92, rowH = 24;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 210)); p.rect(mx, my, mw, (r.ex.length + 1) * rowH + 44, 10);
      G.mbox = { x: G.W / 2 - 70, y: my + 6, w: 140, h: 30 };
      p.stroke(good ? C.ok : C.brand); p.strokeWeight(1.5); p.fill(RK.al(p, good ? C.ok : C.brand, 40)); p.rect(G.mbox.x, G.mbox.y, G.mbox.w, G.mbox.h, 8);
      const o = s.op >= 0 ? OPS[s.op] : null;
      TK.label(p, C, o ? (o.k ? o.lab.replace('k', s.k) : o.lab) : 'regla: ?', G.W / 2, my + 21, C.ink, 13, 136);
      const rows = [...r.ex.map(e => [e[0], e[1]]), [r.ask, null]];
      rows.forEach(([a, b], i) => {
        const y = my + 50 + i * rowH, got = run(s, a), hit = b != null && got === b;
        TK.label(p, C, String(a), G.W * 0.2, y, C.ink, 13, 60);
        TK.label(p, C, '→', G.W * 0.36, y, C.mute, 12, 20);
        TK.label(p, C, got == null ? '?' : String(got), G.W * 0.52, y, b == null ? (good ? C.ok : C.brand) : hit && !VELO.on ? C.ok : C.bad, 13, 70);
        TK.label(p, C, b == null ? 'nuevo' : `debe dar ${b}`, G.W * 0.78, y, C.mute, 10, G.W * 0.36);
      });
      const per = 3, tw = (G.W - 32) / per - 6, ty0 = my + (r.ex.length + 1) * rowH + 56;
      G.chips = OPS.map((op, i) => ({ x: 16 + (i % per) * (tw + 6), y: ty0 + Math.floor(i / per) * 40, w: tw, h: 32, i }));
      G.chips.forEach(b => RK.chip(p, C, b, OPS[b.i].lab, { on: b.i === s.op, col: C.sky, size: 11 }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - tw / 2, y: G.drag.y - 16, w: tw, h: 32 }, OPS[G.drag.i].lab, { on: true, col: C.brand, size: 11 });
      if (o?.k) G.X = RK.track(p, C, 30, G.W - 30, G.tY, 13, s.k, i => (i % 2 === 0 ? String(i) : null), C.brand);
      else G.X = null;
      RK.strip(p, C, G.fb, good ? `$${r.ask} \\to ${run(s, r.ask)}$` : '$\\text{la regla debe servir para todos}$', { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const c = (G.chips || []).find(b => hitBox(b, x, y));
      if (c) { G.drag = { i: c.i, x, y }; return true; }
      if (G.X && Math.abs(y - G.tY) < 26) { G.grab = true; game.move(G, x); return true; }
      return false;
    },
    drag(G, x, y) { if (G.drag) { G.drag.x = x; G.drag.y = y; return true; } if (G.grab) { game.move(G, x); return true; } return false; },
    release(G, x, y) {
      if (G.drag) { const m = G.mbox; if (hitBox({ x: m.x - 20, y: m.y - 20, w: m.w + 40, h: m.h + 60 }, x, y)) { G.s.op = G.drag.i; G.touch(); } G.drag = null; }
      G.grab = false;
    },
    demo: G => { if (!G.chips || !G.mbox) return null; const c = G.chips[answer(G.r).op === 0 ? 1 : 0]; return { from: { x: c.x + c.w / 2, y: c.y + 16 }, to: { x: G.mbox.x + 70, y: G.mbox.y + 15 }, text: 'Arrastra una regla', ty: c.y + 52 }; },
    peek: G => ({ chips: G.chips, mbox: G.mbox, tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 30, G.W - 30, 13); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/grafica-kit.js
// Kit de las gráficas (Preuniversitario, mundo «Tablas y gráficas»; spec 2026-11-18-preuda-razonamiento-completo): ejes con
// rayas de escala y barras, para los juegos de leer, armar y comparar datos.
// GRAF.axes(p, C, b, lo, hi, step) → Y(v)   dibuja la escala de lo a hi con una raya cada step
// GRAF.bars(p, C, b, vals, labs, Y, o) → columnas [{ x, w, cx }]   o = { col(i), lo (piso), hl: [índices resaltados] }
// GRAF.colAt(cols, x) → índice de la columna bajo x (o −1)
const GRAF = (() => {
  function axes(p, C, b, lo, hi, step) {
    const Y = v => b.y + b.h - (v - lo) / (hi - lo) * b.h;
    for (let v = lo; v <= hi + 1e-9; v += step) {
      const y = Y(v);
      p.stroke(RK.al(p, C.line, v === lo ? 220 : 90)); p.strokeWeight(1); p.line(b.x, y, b.x + b.w, y);
      TK.label(p, C, String(Math.round(v * 100) / 100), b.x - 14, y, C.mute, 9, 26);
    }
    p.stroke(C.line); p.line(b.x, b.y, b.x, b.y + b.h);
    return Y;
  }
  function bars(p, C, b, vals, labs, Y, o = {}) {
    const n = vals.length, w = b.w / n, lo = o.lo ?? 0;
    return vals.map((v, i) => {
      const x = b.x + i * w + w * 0.18, bw = w * 0.64, top = Y(Math.max(v, lo)), hl = o.hl?.includes(i);
      p.noStroke(); p.fill(o.col ? o.col(i) : hl ? C.brand : C.sky); p.rect(x, top, bw, Y(lo) - top, 3, 3, 0, 0);
      if (labs) TK.label(p, C, labs[i], x + bw / 2, b.y + b.h + 13, hl ? C.brand : C.ink, 10, w);
      return { x, w: bw, cx: x + bw / 2, top };
    });
  }
  const colAt = (cols, x) => cols.findIndex(c => x >= c.x - 8 && x <= c.x + c.w + 8);
  return { axes, bars, colAt };
})();
;
//#archivo js/games/lee-barras.js
// Leer una gráfica de barras (Preuniversitario, pu-gr-1 y pu-gr-3; spec 2026-11-18-preuda-razonamiento-completo): la escala
// manda. Se ve una gráfica de barras (a veces con el eje que no empieza en cero) y una pregunta (el valor de una barra, la
// diferencia entre dos o el total). Se desliza el marcador de abajo hasta la respuesta; las barras de la pregunta se resaltan.
// params = { rounds: [{ bars: [[rótulo, valor]], lo, hi, step, q: 'val' | 'diff' | 'sum', a, b?, max, tstep }] }
// state = { rounds: [{ i }] }   (respuesta = i · tstep)
GAMES['lee-barras'] = (() => {
  const ans = r => { const v = r.bars.map(b => b[1]); return r.q === 'sum' ? v.reduce((a, c) => a + c, 0) : r.q === 'diff' ? Math.abs(v[r.a] - v[r.b]) : v[r.a]; };
  const n = r => Math.round(r.max / r.tstep) + 1;
  let ok = (s, r) => s.i * r.tstep === ans(r);
  const ask = r => (r.q === 'sum' ? '¿Cuánto suman todas las barras?' : r.q === 'diff' ? `¿Cuánto más tiene ${r.bars[r.a][0]} que ${r.bars[r.b][0]}?` : `¿Cuánto tiene ${r.bars[r.a][0]}?`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ i: ans(r) === 0 ? 1 : 0 }),
    ok,
    solution: r => `${ans(r)}`,
    prompt: ask,
    foot: () => 'Desliza el marcador hasta la respuesta',
    layout(G) { G.b = { x: 44, y: 96, w: G.W - 60, h: G.H - 266 }; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { i: ans(r) / r.tstep } : G.s, good = ok(s, r), lo = r.lo ?? 0;
      const Y = GRAF.axes(p, C, G.b, lo, r.hi, r.step);
      const hl = r.q === 'sum' ? r.bars.map((_, i) => i) : r.q === 'diff' ? [r.a, r.b] : [r.a];
      GRAF.bars(p, C, G.b, r.bars.map(b => b[1]), r.bars.map(b => b[0]), Y, { lo, hl });
      if (lo > 0) TK.label(p, C, `el eje empieza en ${lo}`, G.b.x + G.b.w / 2, G.b.y + G.b.h + 30, C.coral, 9, G.b.w);
      const N = n(r);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N, s.i, k => (k % Math.ceil(N / 6) === 0 ? String(k * r.tstep) : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$${s.i * r.tstep}$`, { kicker: good ? 'lectura correcta' : 'tu respuesta', col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.i), y: G.tY }, to: { x: G.X(G.s.i) + 60, y: G.tY }, text: 'Desliza el marcador', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const i = RK.pick(x, 30, G.W - 30, n(G.r)); if (i !== G.s.i || !G.touched[G.cur]) { G.s.i = i; G.touch(); } };
  return Object.assign(game, { answer: r => ({ i: ans(r) / r.tstep }) });
})();
;
//#archivo js/games/mayor-subida.js
// El tramo que más sube (Preuniversitario, pu-gr-1; spec 2026-11-18-preuda-razonamiento-completo): una gráfica de línea en el
// tiempo. Se arrastra la franja de lupa sobre un tramo (de un punto al siguiente) y el juego dice cuánto cambió ahí, en
// unidades y en porcentaje. Hay que dejarla en el tramo que pide la pregunta: el de mayor subida, mayor bajada o mayor
// aumento porcentual (que no siempre es el mismo que el de mayor subida).
// params = { rounds: [{ pts: [[rótulo, valor]], hi, step, q: 'up' | 'down' | 'pct' }] }   state = { rounds: [{ k }] }   (tramo k: de k a k+1)
GAMES['mayor-subida'] = (() => {
  const d = (r, k) => r.pts[k + 1][1] - r.pts[k][1];
  const pct = (r, k) => d(r, k) / r.pts[k][1] * 100;
  const score = (r, k) => (r.q === 'down' ? -d(r, k) : r.q === 'pct' ? pct(r, k) : d(r, k));
  const best = r => { let b = 0; for (let k = 1; k < r.pts.length - 1; k++) if (score(r, k) > score(r, b)) b = k; return b; };
  let ok = (s, r) => s.k === best(r);
  const fmt = v => (Math.round(v * 10) / 10).toString();
  const ask = { up: '¿En qué tramo subió más?', down: '¿En qué tramo bajó más?', pct: '¿En qué tramo creció más en porcentaje?' };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ k: best(r) === 0 ? 1 : 0 }),
    ok,
    solution: r => { const k = best(r); return `de ${r.pts[k][0]} a ${r.pts[k + 1][0]}`; },
    prompt: r => ask[r.q],
    foot: () => 'Arrastra la lupa de un tramo a otro',
    layout(G) { G.b = { x: 44, y: 96, w: G.W - 64, h: G.H - 230 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { k: best(r) } : G.s, good = ok(s, r), n = r.pts.length, b = G.b;
      const Y = GRAF.axes(p, C, b, 0, r.hi, r.step), X = i => b.x + (i + 0.5) * b.w / n; G.Xp = X;
      p.noStroke(); p.fill(RK.al(p, good ? C.ok : C.brand, 45)); p.quad(X(s.k), b.y, X(s.k + 1), b.y, X(s.k + 1), b.y + b.h, X(s.k), b.y + b.h);
      p.noFill(); p.stroke(C.sky); p.strokeWeight(2.4); p.beginShape(); r.pts.forEach((pt, i) => p.vertex(X(i), Y(pt[1]))); p.endShape();
      r.pts.forEach((pt, i) => { p.noStroke(); p.fill(i === s.k || i === s.k + 1 ? (good ? C.ok : C.brand) : C.sky); p.circle(X(i), Y(pt[1]), 9); TK.label(p, C, String(pt[1]), X(i), Y(pt[1]) - 12, C.ink, 10, 40); TK.label(p, C, pt[0], X(i), b.y + b.h + 13, C.mute, 9, b.w / n); });
      const dv = d(r, s.k);
      RK.strip(p, C, G.fb, `$${dv >= 0 ? '+' : ''}${dv}\\ \\ (${dv >= 0 ? '+' : ''}${fmt(pct(r, s.k))}\\%)$`, { kicker: `de ${r.pts[s.k][0]} a ${r.pts[s.k + 1][0]}`, col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (y < G.b.y - 10 || y > G.b.y + G.b.h + 20) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.Xp(G.s.k + 0.5), y: G.b.y + G.b.h / 2 }, to: { x: G.Xp(G.s.k + 2.5), y: G.b.y + G.b.h / 2 }, text: 'Arrastra la lupa', ty: G.b.y + 12 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, x) => { const n = G.r.pts.length, k = Math.max(0, Math.min(n - 2, Math.floor((x - G.b.x) / (G.b.w / n) - 0.5))); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { answer: r => ({ k: best(r) }) });
})();
;
//#archivo js/games/nivela-datos.js
// Nivelar los datos (Preuniversitario, pu-gr-2; spec 2026-11-18-preuda-razonamiento-completo): el promedio es la altura que
// tendrían todas las barras si se repartiera parejo. Se arrastra la línea de nivel: lo que sobresale por encima se pinta de un
// color y lo que falta por debajo de otro, con su cuenta. Cuando sobra lo mismo que falta, la línea está en el promedio.
// params = { rounds: [{ data: [números], labs?, hi, step }] }   state = { rounds: [{ h }] }   (de medio en medio)
GAMES['nivela-datos'] = (() => {
  const mean = r => r.data.reduce((a, b) => a + b, 0) / r.data.length;
  let ok = (s, r) => s.h === mean(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ h: mean(r) === 0.5 ? 1 : 0.5 }),
    ok,
    solution: r => `${r.data.join(' + ')} = ${r.data.reduce((a, b) => a + b, 0)}; ÷ ${r.data.length} = ${mean(r)}`,
    prompt: () => 'Lleva la línea al promedio: que sobre lo mismo que falta',
    foot: () => 'Arrastra la línea de nivel',
    layout(G) { G.b = { x: 44, y: 96, w: G.W - 92, h: G.H - 224 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { h: mean(r) } : G.s, good = ok(s, r);
      const Y = GRAF.axes(p, C, G.b, 0, r.hi, r.step); G.Y = Y;
      const cols = GRAF.bars(p, C, G.b, r.data, r.labs || r.data.map(String), Y, { col: () => RK.al(p, C.sky, 160) });
      let over = 0, under = 0;
      cols.forEach((c, i) => {
        const v = r.data[i];
        if (v > s.h) { over += v - s.h; p.noStroke(); p.fill(RK.al(p, C.coral, 200)); p.rect(c.x, Y(v), c.w, Y(s.h) - Y(v)); }
        else if (v < s.h) { under += s.h - v; p.noStroke(); p.fill(RK.al(p, C.mint, 120)); p.rect(c.x, Y(s.h), c.w, Y(v) - Y(s.h)); }
      });
      const y = Y(s.h); p.stroke(good ? C.ok : C.brand); p.strokeWeight(2.5); p.line(G.b.x, y, G.b.x + G.b.w, y); RK.knob(p, C, G.b.x + G.b.w + 14, y, C.brand);
      TK.label(p, C, String(s.h), G.b.x + G.b.w + 14, y - 14, C.brand, 11, 30);
      RK.strip(p, C, G.fb, `$\\text{sobra}\\ ${over}\\ \\cdot\\ \\text{falta}\\ ${under}$`, { kicker: good ? `promedio ${s.h}` : over > under ? 'sobra más: sube la línea' : 'falta más: baja la línea', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.Y(G.s.h)) > 26 || x < G.b.x - 10) return false; G.grab = true; game.move(G, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.b.x + G.b.w + 14, y: G.Y(G.s.h) }, to: { x: G.b.x + G.b.w + 14, y: G.Y(G.s.h) - 60 }, text: 'Sube la línea', ty: G.b.y + 10 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, y) => { const r = G.r, b = G.b, v = Math.max(0, Math.min(r.hi, Math.round((b.y + b.h - y) / b.h * r.hi * 2) / 2)); if (v !== G.s.h || !G.touched[G.cur]) { G.s.h = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ h: mean(r) }) });
})();
;
//#archivo js/games/tres-centros.js
// Media, mediana y moda en una gráfica de puntos (Preuniversitario, pu-gr-2; spec 2026-11-18-preuda-razonamiento-completo):
// cada dato es un punto apilado sobre su valor. Debajo de la recta hay tres alfileres (media, mediana, moda) que se arrastran a
// su lugar (de medio en medio). Con datos cargados a un lado, los tres no coinciden.
// params = { rounds: [{ data: [enteros], lo, hi }] }   state = { rounds: [{ m: [media, mediana, moda] }] }
GAMES['tres-centros'] = (() => {
  const NAMES = ['media', 'mediana', 'moda'];
  const vals = r => {
    const s = r.data.slice().sort((a, b) => a - b), n = s.length, mean = s.reduce((a, b) => a + b, 0) / n;
    const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    const cnt = {}; s.forEach(v => (cnt[v] = (cnt[v] || 0) + 1)); const mode = +Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
    return [mean, med, mode];
  };
  let ok = (s, r) => vals(r).every((v, i) => s.m[i] === v);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.4,
    init: r => ({ m: [r.lo, r.lo, r.lo] }),
    ok,
    solution: r => vals(r).map((v, i) => `${NAMES[i]} ${v}`).join(', '),
    prompt: () => 'Pon la media, la mediana y la moda en su lugar',
    foot: () => 'Arrastra cada alfiler sobre la recta',
    layout(G) { G.ax = { x0: 30, x1: G.W - 30, y: 200 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { m: vals(r) } : G.s, good = ok(s, r), ax = G.ax, X = v => ax.x0 + (v - r.lo) / (r.hi - r.lo) * (ax.x1 - ax.x0), want = vals(r);
      G.X = X;
      p.stroke(C.ink); p.strokeWeight(1.4); p.line(ax.x0, ax.y, ax.x1, ax.y);
      const cnt = {};
      for (let v = r.lo; v <= r.hi; v++) { p.stroke(C.line); p.line(X(v), ax.y - 3, X(v), ax.y + 3); TK.label(p, C, String(v), X(v), ax.y + 13, C.mute, 9, 20); }
      r.data.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; p.noStroke(); p.fill(C.sky); p.circle(X(v), ax.y - 10 - (cnt[v] - 1) * 14, 11); });
      const cols = [C.brand, C.coral, C.mint];
      G.pins = s.m.map((v, i) => {
        const x = X(v), y = ax.y + 40 + i * 28, right = v === want[i];
        p.stroke(cols[i]); p.strokeWeight(1.5); p.line(x, ax.y + 4, x, y - 9);
        p.noStroke(); p.fill(right && good ? C.ok : cols[i]); p.circle(x, y, 16);
        TK.label(p, C, `${NAMES[i]} ${v}`, Math.min(Math.max(x, 60), G.W - 60), y + 15, C.ink, 9, 100);
        return { x, y };
      });
      RK.strip(p, C, G.fb, good ? '$\\text{los tres centros, en su lugar}$' : `$\\text{${s.m.join(' · ')}}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const i = (G.pins || []).findIndex(q => Math.hypot(x - q.x, y - q.y) < 18); if (i < 0) return false; G.grab = i; return true; },
    drag(G, x) { if (G.grab < 0) return false; const r = G.r, ax = G.ax, v = Math.max(r.lo, Math.min(r.hi, Math.round((r.lo + (x - ax.x0) / (ax.x1 - ax.x0) * (r.hi - r.lo)) * 2) / 2)); if (v !== G.s.m[G.grab]) { G.s.m[G.grab] = v; G.touch(); } return true; },
    release(G) { G.grab = -1; },
    demo: G => (G.pins ? { from: G.pins[0], to: { x: G.pins[0].x + 80, y: G.pins[0].y }, text: 'Arrastra el alfiler', ty: 100 } : null),
    peek: G => ({ pins: G.pins, ax: G.ax }),
  });
  return Object.assign(game, { answer: r => ({ m: vals(r) }) });
})();
;
//#archivo js/games/dato-faltante.js
// El dato que falta (Preuniversitario, pu-gr-2; spec 2026-11-18-preuda-razonamiento-completo): se conoce el promedio de todos
// los datos pero falta uno. La línea del promedio pedido está marcada; se arrastra la barra que falta y el juego muestra en
// vivo el promedio que da con ese valor. Para que el promedio sea el pedido, la suma tiene que ser promedio × cantidad.
// params = { rounds: [{ data: [números con null en el que falta], mean, hi, step }] }   state = { rounds: [{ v }] }
GAMES['dato-faltante'] = (() => {
  const need = r => r.mean * r.data.length - r.data.reduce((a, b) => a + (b ?? 0), 0);
  let ok = (s, r) => s.v === need(r);
  const cur = (r, v) => r.data.map(d => d ?? v);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ v: need(r) === r.step ? 2 * r.step : r.step }),
    ok,
    solution: r => `${r.mean} · ${r.data.length} = ${r.mean * r.data.length}; falta ${need(r)}`,
    prompt: r => `El promedio de los ${r.data.length} datos es ${r.mean}. ¿Cuál falta?`,
    foot: () => 'Arrastra la barra que falta',
    layout(G) { G.b = { x: 44, y: 96, w: G.W - 60, h: G.H - 224 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: need(r) } : G.s, good = ok(s, r), D = cur(r, s.v), k = r.data.indexOf(null);
      const Y = GRAF.axes(p, C, G.b, 0, r.hi, r.step); G.Y = Y;
      G.cols = GRAF.bars(p, C, G.b, D, D.map(String), Y, { col: i => (i === k ? (good ? C.ok : C.brand) : C.sky) });
      const y = Y(r.mean); p.stroke(C.coral); p.strokeWeight(1.5); p.drawingContext.setLineDash([6, 4]); p.line(G.b.x, y, G.b.x + G.b.w, y); p.drawingContext.setLineDash([]);
      TK.label(p, C, `promedio ${r.mean}`, G.b.x + 46, y - 10, C.coral, 9, 90);
      const c = G.cols[k]; RK.knob(p, C, c.cx, c.top, C.brand);
      const sum = D.reduce((a, b) => a + b, 0), m = Math.round(sum / D.length * 100) / 100;
      RK.strip(p, C, G.fb, `$${sum} \\div ${D.length} = ${m}$`, { kicker: good ? 'el promedio da justo' : 'el promedio con este dato', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const k = G.r.data.indexOf(null), c = G.cols?.[k]; if (!c || x < c.x - 14 || x > c.x + c.w + 14 || y < G.b.y - 20 || y > G.b.y + G.b.h + 10) return false; G.grab = true; game.move(G, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, y); return true; },
    release(G) { G.grab = false; },
    demo: G => { const c = G.cols?.[G.r.data.indexOf(null)]; return c ? { from: { x: c.cx, y: c.top }, to: { x: c.cx, y: c.top - 60 }, text: 'Sube la barra', ty: G.b.y + 10 } : null; },
    peek: G => ({ b: G.b, cols: G.cols }),
  });
  game.move = (G, y) => { const r = G.r, b = G.b, v = Math.max(0, Math.min(r.hi, Math.round((b.y + b.h - y) / b.h * r.hi / r.step) * r.step)); if (v !== G.s.v || !G.touched[G.cur]) { G.s.v = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ v: need(r) }) });
})();
;
//#archivo js/games/eje-engano.js
// El eje que engaña (Preuniversitario, pu-gr-3; spec 2026-11-18-preuda-razonamiento-completo): dos barras con el eje cortado
// parecen muy distintas. A la izquierda hay una agarradera para bajar el piso del eje hasta 0 y ver la diferencia de verdad.
// Abajo se desliza cuánto por ciento más tiene la barra alta que la baja: eso no depende de dónde empiece el eje.
// params = { rounds: [{ a: [rótulo, valor], b: [rótulo, valor], floor }] }   state = { rounds: [{ p, fl }] }   (p de 0 a 100, de 5 en 5)
GAMES['eje-engano'] = (() => {
  const need = r => (r.a[1] - r.b[1]) / r.b[1] * 100;
  let ok = (s, r) => s.p === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ p: need(r) === 50 ? 45 : 50, fl: r.floor }),
    ok,
    solution: r => `${r.a[0]} tiene ${need(r)} % más que ${r.b[0]}`,
    prompt: r => `¿Cuánto por ciento más tiene ${r.a[0]} que ${r.b[0]}?`,
    foot: () => 'Baja el piso del eje y desliza el porcentaje',
    layout(G) { G.b = { x: 60, y: 96, w: G.W - 80, h: G.H - 276 }; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { p: need(r), fl: 0 } : G.s, good = ok(s, r), b = G.b, hi = r.a[1] * 1.08;
      const Y = v => b.y + b.h - (v - s.fl) / (hi - s.fl) * b.h;
      for (let k = 0; k <= 4; k++) { const v = s.fl + (hi - s.fl) * k / 4, y = Y(v); p.stroke(RK.al(p, C.line, 90)); p.strokeWeight(1); p.line(b.x, y, b.x + b.w, y); TK.label(p, C, String(Math.round(v)), b.x - 18, y, C.mute, 9, 30); }
      [r.a, r.b].forEach(([lab, v], i) => { const x = b.x + b.w * (0.15 + i * 0.45), w = b.w * 0.3; p.noStroke(); p.fill(i ? C.sky : C.coral); p.rect(x, Y(v), w, Y(s.fl) - Y(v), 3, 3, 0, 0); TK.label(p, C, `${lab}: ${v}`, x + w / 2, b.y + b.h + 14, C.ink, 10, w + 30); });
      G.hy = Y(s.fl); p.noStroke(); p.fill(C.brand); p.rect(b.x - 62, G.hy - 9, 24, 18, 5); TK.label(p, C, `piso ${s.fl}`, b.x - 50, G.hy - 18, C.brand, 8, 44); TK.label(p, C, '↓', b.x - 50, G.hy + 16, C.brand, 10, 20);
      const look = (r.a[1] - s.fl) / (r.b[1] - s.fl);
      TK.label(p, C, `a la vista: ${Math.round(look * 10) / 10} veces más alta`, b.x + b.w / 2, b.y - 6, s.fl > 0 ? C.coral : C.mute, 10, b.w);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 21, s.p / 5, k => (k % 4 === 0 ? `${k * 5}%` : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$${r.b[1]} \\cdot ${(1 + s.p / 100).toFixed(2)} = ${Math.round(r.b[1] * (1 + s.p / 100) * 100) / 100}$`, { kicker: `${s.p} % más`, col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) {
      if (Math.abs(y - G.tY) < 28) { G.grab = 'p'; game.move(G, x); return true; }
      if (x < G.b.x && Math.abs(y - G.hy) < 22) { G.grab = 'fl'; G.y0 = y; G.f0 = G.s.fl; return true; }
      return false;
    },
    drag(G, x, y) {
      if (G.grab === 'p') { game.move(G, x); return true; }
      if (G.grab === 'fl') { const r = G.r, b = G.b, f = Math.max(0, Math.min(r.floor, Math.round(G.f0 - (y - G.y0) / 80 * r.floor))); if (f !== G.s.fl) { G.s.fl = f; G.touch(); } return true; }
      return false;
    },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.b.x - 50, y: G.hy }, to: { x: G.b.x - 50, y: G.hy + 50 }, text: 'Baja el piso', ty: G.b.y + 20 }),
    peek: G => ({ tY: G.tY, b: G.b }),
  });
  game.move = (G, x) => { const v = 5 * RK.pick(x, 30, G.W - 30, 21); if (v !== G.s.p || !G.touched[G.cur]) { G.s.p = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ p: need(r), fl: 0 }) });
})();
;
//#archivo js/games/tabla-doble.js
// Comparar grupos de distinto tamaño (Preuniversitario, pu-gr-3; spec 2026-11-18-preuda-razonamiento-completo): una tabla de
// dos grupos con cuántos dicen «sí» de cuántos. Más personas no es más proporción. Cada grupo tiene su barra de 100 %; se
// arrastra la parte pintada de cada una hasta su porcentaje (de 5 en 5) y así se comparan de verdad.
// params = { rounds: [{ rows: [[grupo, sí, total]], what }] }   state = { rounds: [{ p: [porcentaje por grupo] }] }
GAMES['tabla-doble'] = (() => {
  const need = r => r.rows.map(([, y, t]) => y / t * 100);
  let ok = (s, r) => need(r).every((v, i) => s.p[i] === v);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ p: r.rows.map(() => 0) }),
    ok,
    solution: r => r.rows.map(([g, y, t], i) => `${g}: ${y} de ${t} = ${need(r)[i]} %`).join('; '),
    prompt: r => `¿Qué porcentaje ${r.what} en cada grupo?`,
    foot: () => 'Arrastra la parte pintada de cada barra',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; G.x0 = 24; G.x1 = G.W - 24; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { p: need(r) } : G.s, good = ok(s, r), X = v => G.x0 + v / 100 * (G.x1 - G.x0);
      G.rowsY = r.rows.map((_, i) => 140 + i * 92);
      r.rows.forEach(([g, y, t], i) => {
        const yy = G.rowsY[i];
        TK.label(p, C, `${g}: ${y} de ${t}`, G.W / 2, yy - 28, C.ink, 13, G.W - 30);
        p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(G.x0, yy - 14, G.x1 - G.x0, 28, 6);
        p.noStroke(); p.fill(s.p[i] === need(r)[i] && good ? C.ok : i ? C.sky : C.coral); p.rect(G.x0, yy - 14, X(s.p[i]) - G.x0, 28, 6);
        for (let k = 1; k < 10; k++) { p.stroke(RK.al(p, C.line, 120)); p.line(X(k * 10), yy + 14, X(k * 10), yy + 20); }
        RK.knob(p, C, X(s.p[i]), yy, C.brand);
        TK.label(p, C, `${s.p[i]} %`, Math.min(Math.max(X(s.p[i]), 40), G.W - 40), yy + 30, C.brand, 11, 60);
      });
      const best = good ? r.rows[need(r).indexOf(Math.max(...need(r)))][0] : null;
      RK.strip(p, C, G.fb, good ? `$\\text{mayor proporción: ${best}}$` : `$${s.p.map(v => v + '\\%').join('\\quad ')}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const i = (G.rowsY || []).findIndex(yy => Math.abs(y - yy) < 24); if (i < 0) return false; G.grab = i; game.move(G, x); return true; },
    drag(G, x) { if (G.grab < 0) return false; game.move(G, x); return true; },
    release(G) { G.grab = -1; },
    demo: G => (G.rowsY ? { from: { x: G.x0 + 4, y: G.rowsY[0] }, to: { x: G.x0 + 120, y: G.rowsY[0] }, text: 'Arrastra la barra', ty: G.rowsY[0] + 50 } : null),
    peek: G => ({ rowsY: G.rowsY, x0: G.x0, x1: G.x1 }),
  });
  game.move = (G, x) => { const v = Math.max(0, Math.min(100, Math.round((x - G.x0) / (G.x1 - G.x0) * 20) * 5)); if (v !== G.s.p[G.grab] || !G.touched[G.cur]) { G.s.p[G.grab] = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ p: need(r) }) });
})();
;
//#archivo js/games/circuito-logico.js
// El circuito lógico (Preuniversitario, pu-lo-1 a pu-lo-3; spec 2026-11-18-preuda-razonamiento-completo): dos interruptores p y
// q. En serie el bombillo prende solo si los dos están cerrados (p ∧ q); en paralelo, si alguno lo está (p ∨ q). Un interruptor
// marcado con ¬ funciona al revés (cerrado cuando su letra es falsa), y un inversor antes del bombillo niega todo. Se tocan los
// interruptores hasta que el bombillo quede como se pide.
// params = { rounds: [{ op: 'and' | 'or', neg?: [bool, bool], out?: bool, want: bool, fix?: { p?: bool, q?: bool } }] }
// state = { rounds: [{ v: [p, q] }] }
GAMES['circuito-logico'] = (() => {
  const val = (r, v) => { const a = r.neg?.[0] ? !v[0] : v[0], b = r.neg?.[1] ? !v[1] : v[1], x = r.op === 'and' ? a && b : a || b; return r.out ? !x : x; };
  const fixed = r => ['p', 'q'].map(k => r.fix?.[k]);
  let ok = (s, r) => val(r, s.v) === r.want && fixed(r).every((f, i) => f === undefined || s.v[i] === f);
  const sols = r => [[false, false], [false, true], [true, false], [true, true]].filter(v => ok({ v }, r));
  const tex = r => { const a = r.neg?.[0] ? '\\neg p' : 'p', b = r.neg?.[1] ? '\\neg q' : 'q', x = `${a} ${r.op === 'and' ? '\\wedge' : '\\vee'} ${b}`; return r.out ? `\\neg(${x})` : x; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => { const f = fixed(r), v = [f[0] ?? false, f[1] ?? false]; if (ok({ v }, r)) { const i = f[1] === undefined ? 1 : 0; v[i] = !v[i]; } return { v }; },
    ok,
    solution: r => { const v = sols(r)[0]; return `p ${v[0] ? 'V' : 'F'}, q ${v[1] ? 'V' : 'F'}`; },
    prompt: r => `${r.want ? 'Prende' : 'Apaga'} el bombillo: $${tex(r)}$`,
    foot: () => 'Toca los interruptores para abrirlos o cerrarlos',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: sols(r)[0] } : G.s, good = ok(s, r), lit = val(r, s.v), W = G.W;
      const x0 = 30, x1 = W - 30, yT = 120, yB = 290, mid = (yT + yB) / 2;
      const wire = on => { p.stroke(on ? C.sun : C.line); p.strokeWeight(on ? 3 : 2); };
      wire(lit); p.noFill();
      p.line(x0, yT, x0, yB); p.line(x0, yB, x1, yB); p.line(x1, yB, x1, yT);
      p.noStroke(); p.fill(C.mute); p.rect(x0 - 10, mid - 18, 20, 36, 4); TK.label(p, C, '+', x0, mid - 8, inkOn(C.mute), 10, 16);
      const sw = (i, x, y) => {
        const on = r.neg?.[i] ? !s.v[i] : s.v[i], fx = fixed(r)[i] !== undefined;
        p.stroke(on ? C.sun : C.ink); p.strokeWeight(3); p.line(x - 22, y, x - 12, y); p.line(x + 12, y, x + 22, y);
        if (on) p.line(x - 12, y, x + 12, y); else p.line(x - 12, y, x + 8, y - 16);
        p.noStroke(); p.fill(C.ink); p.circle(x - 12, y, 6); p.circle(x + 12, y, 6);
        TK.label(p, C, `$${r.neg?.[i] ? '\\neg ' : ''}${'pq'[i]}$`, x, y - 26, fx ? C.mute : C.brand, 13, 50);
        TK.label(p, C, s.v[i] ? `${'pq'[i]} = V` : `${'pq'[i]} = F`, x, y + 20, fx ? C.mute : C.ink, 10, 60);
        return { x, y, i, fx };
      };
      if (r.op === 'and') {
        const xa = x0 + (x1 - x0) * 0.3, xb = x0 + (x1 - x0) * 0.62;
        wire(lit); p.line(x0, yT, xa - 22, yT); p.line(xa + 22, yT, xb - 22, yT); p.line(xb + 22, yT, x1, yT);
        G.sw = [sw(0, xa, yT), sw(1, xb, yT)];
      } else {
        const xs = x0 + (x1 - x0) * 0.42, ya = yT - 10, yb = yT + 60, xl = xs - 50, xr = xs + 50;
        wire(lit); p.line(x0, yT, xl, yT); p.line(xl, ya, xl, yb); p.line(xr, ya, xr, yb); p.line(xr, yT, x1, yT);
        p.line(xl, ya, xs - 22, ya); p.line(xs + 22, ya, xr, ya); p.line(xl, yb, xs - 22, yb); p.line(xs + 22, yb, xr, yb);
        G.sw = [sw(0, xs, ya), sw(1, xs, yb)];
      }
      if (r.out) { const xi = x1 - 40; p.stroke(C.ink); p.strokeWeight(1.5); p.fill(C.card); p.rect(xi - 16, yT - 12, 32, 24, 5); TK.label(p, C, '$\\neg$', xi, yT, C.ink, 13, 30); }
      const bx = (x0 + x1) / 2;
      if (lit) { p.noStroke(); p.fill(RK.al(p, C.sun, 70)); p.circle(bx, yB, 64); }
      p.stroke(C.ink); p.strokeWeight(1.5); p.fill(lit ? C.sun : C.card); p.circle(bx, yB, 34);
      RK.strip(p, C, G.fb, `$${tex(r)} = ${lit ? 'V' : 'F'}$`, { kicker: lit ? 'el bombillo prende' : 'el bombillo está apagado', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const w = (G.sw || []).find(o => Math.hypot(x - o.x, y - o.y) < 30); if (!w) return false; if (!w.fx) { G.s.v[w.i] = !G.s.v[w.i]; G.touch(); } return true; },
    demo: G => { const w = G.sw?.find(o => !o.fx); return w ? { from: w, to: w, text: 'Toca el interruptor', ty: w.y + 42 } : null; },
    peek: G => ({ sw: G.sw }),
  });
  return Object.assign(game, { answer: r => ({ v: sols(r)[0] }) });
})();
;
//#archivo js/games/tabla-verdad.js
// La tabla de verdad (Preuniversitario, pu-lo-1 a pu-lo-3; spec 2026-11-18-preuda-razonamiento-completo): todas las
// combinaciones de p y q (o de p, q y r) en filas, y la columna de la fórmula vacía. Se toca cada casilla para ponerle V o F.
// Si hay `given`, una columna ya hecha sirve de comparación (para ver que dos fórmulas son equivalentes).
// params = { rounds: [{ tex, f(p, q, r) → bool, n: 2 | 3, given?: { tex, f } }] }   state = { rounds: [{ c: [null | true | false por fila] }] }
GAMES['tabla-verdad'] = (() => {
  const rows = r => Array.from({ length: 2 ** r.n }, (_, k) => Array.from({ length: r.n }, (_, j) => !((k >> (r.n - 1 - j)) & 1)));
  const need = r => rows(r).map(v => !!r.f(...v));
  let ok = (s, r) => need(r).every((v, i) => s.c[i] === v);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: r => ({ c: rows(r).map(() => null) }),
    answered: s => s.c.some(v => v !== null),
    ok,
    solution: r => need(r).map(v => (v ? 'V' : 'F')).join(' '),
    prompt: r => `Llena la tabla de $${r.tex}$`,
    foot: () => 'Toca cada casilla: V, F, V…',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { c: need(r) } : G.s, good = ok(s, r), R = rows(r), nc = r.n + (r.given ? 2 : 1);
      const cw = Math.min(70, (G.W - 30) / nc), x0 = (G.W - nc * cw) / 2, rh = Math.min(34, (G.H - 220) / (R.length + 1)), y0 = 96;
      const head = ['p', 'q', 'r'].slice(0, r.n).concat(r.given ? [r.given.tex] : [], [r.tex]);
      head.forEach((h, j) => { const last = j === nc - 1; p.noStroke(); p.fill(RK.al(p, last ? C.brand : C.line, last ? 60 : 90)); p.rect(x0 + j * cw + 1, y0, cw - 2, rh - 2, 4); TK.label(p, C, `$${h}$`, x0 + (j + 0.5) * cw, y0 + rh / 2, C.ink, 12, cw - 4); });
      G.cells = R.map((v, i) => {
        const y = y0 + (i + 1) * rh;
        v.forEach((b, j) => TK.label(p, C, b ? 'V' : 'F', x0 + (j + 0.5) * cw, y + rh / 2, b ? C.ok : C.bad, 12, cw));
        if (r.given) { const g = !!r.given.f(...v); TK.label(p, C, g ? 'V' : 'F', x0 + (r.n + 0.5) * cw, y + rh / 2, C.mute, 12, cw); }
        const x = x0 + (nc - 1) * cw, c = s.c[i];
        p.stroke(C.line); p.strokeWeight(1); p.fill(c === null ? RK.al(p, C.card, 200) : RK.al(p, c ? C.ok : C.bad, 70)); p.rect(x + 3, y + 2, cw - 6, rh - 4, 6);
        TK.label(p, C, c === null ? '?' : c ? 'V' : 'F', x + cw / 2, y + rh / 2, C.ink, 13, cw);
        return { x: x + 3, y: y + 2, w: cw - 6, h: rh - 4, i };
      });
      const done = s.c.filter(v => v !== null).length;
      RK.strip(p, C, G.fb, good ? '$\\text{tabla completa y correcta}$' : `$\\text{${done} de ${R.length} filas}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const c = (G.cells || []).find(b => hitBox(b, x, y)); if (!c) return false; const v = G.s.c[c.i]; G.s.c[c.i] = v === null ? true : v ? false : true; G.touch(); return true; },
    demo: G => (G.cells ? { from: { x: G.cells[0].x + G.cells[0].w / 2, y: G.cells[0].y + 12 }, to: { x: G.cells[0].x + G.cells[0].w / 2, y: G.cells[0].y + 12 }, text: 'Toca la casilla', ty: G.cells.at(-1).y + 50 } : null),
    peek: G => ({ cells: G.cells }),
  });
  return Object.assign(game, { answer: r => ({ c: need(r) }) });
})();
;
//#archivo js/games/rompe-promesa.js
// ¿Cuándo es falsa? (Preuniversitario, pu-lo-1 y pu-lo-3; spec 2026-11-18-preuda-razonamiento-completo): una frase con dos
// partes («si llueve, llevo paraguas») y un tablero de 2 × 2 con los cuatro casos posibles. Se tocan las casillas donde la
// frase queda falsa (o verdadera, según se pida). El condicional solo se rompe en un caso.
// params = { rounds: [{ say, p, q, f(p, q) → bool, want: bool }] }   state = { rounds: [{ m: [4 marcas] }] }   (casillas: p V/F × q V/F)
GAMES['rompe-promesa'] = (() => {
  const CASES = [[true, true], [true, false], [false, true], [false, false]];
  const need = r => CASES.map(([a, b]) => !!r.f(a, b) === r.want);
  let ok = (s, r) => need(r).every((v, i) => s.m[i] === v);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ m: [false, false, false, false] }),
    answered: s => s.m.some(Boolean),
    ok,
    solution: r => CASES.filter((_, i) => need(r)[i]).map(([a, b]) => `${a ? '' : 'no '}${r.p} y ${b ? '' : 'no '}${r.q}`).join('; '),
    prompt: r => `«${r.say}». Marca los casos en que es ${r.want ? 'verdad' : 'falsa'}`,
    foot: () => 'Toca las casillas para marcarlas',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { m: need(r) } : G.s, good = ok(s, r), lw = 76, cw = (G.W - 30 - lw) / 2, ch = 72, x0 = 15 + lw, y0 = 136;
      TK.label(p, C, r.q, x0 + cw, y0 - 40, C.ink, 11, 2 * cw);
      ['sí', 'no'].forEach((t, j) => TK.label(p, C, t, x0 + (j + 0.5) * cw, y0 - 18, C.mute, 10, cw));
      ['sí', 'no'].forEach((t, i) => { const yy = y0 + (i + 0.5) * ch; TK.label(p, C, t, 15 + lw / 2, yy - 9, C.ink, 11, lw - 4); TK.label(p, C, r.p, 15 + lw / 2, yy + 8, C.mute, 9, lw - 4); });
      G.cells = CASES.map((_, k) => {
        const i = Math.floor(k / 2), j = k % 2, x = x0 + j * cw, y = y0 + i * ch, on = s.m[k];
        p.stroke(C.line); p.strokeWeight(1); p.fill(on ? RK.al(p, r.want ? C.ok : C.coral, 110) : RK.al(p, C.card, 200)); p.rect(x + 3, y + 3, cw - 6, ch - 6, 8);
        if (on) TK.label(p, C, r.want ? 'verdad' : 'falsa', x + cw / 2, y + ch / 2, C.ink, 12, cw - 10);
        return { x: x + 3, y: y + 3, w: cw - 6, h: ch - 6, k };
      });
      const n = s.m.filter(Boolean).length;
      RK.strip(p, C, G.fb, good ? `$\\text{${n === 1 ? 'un solo caso' : n + ' casos'}}$` : `$\\text{${n} marcadas}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const c = (G.cells || []).find(b => hitBox(b, x, y)); if (!c) return false; G.s.m[c.k] = !G.s.m[c.k]; G.touch(); return true; },
    demo: G => (G.cells ? { from: { x: G.cells[0].x + 30, y: G.cells[0].y + 30 }, to: { x: G.cells[0].x + 30, y: G.cells[0].y + 30 }, text: 'Toca un caso', ty: G.cells[3].y + G.cells[3].h + 20 } : null),
    peek: G => ({ cells: G.cells }),
  });
  return Object.assign(game, { answer: r => ({ m: need(r) }) });
})();
;
//#archivo js/games/arma-negacion.js
// Arma la frase (Preuniversitario, pu-lo-2 y pu-lo-3; spec 2026-11-18-preuda-razonamiento-completo): arriba está una frase o una
// fórmula y lo que se pide de ella (su negación, su contrarrecíproco…). Se arrastran fichas a las casillas para escribirla; las
// fichas pueden ser símbolos ($\neg p$, $\wedge$) o palabras («algún», «no»). Sobran fichas para que no se arme sola.
// params = { rounds: [{ ask, show, tray: [fichas], need: [índice de ficha por casilla] }] }   state = { rounds: [{ f: [ficha | −1] }] }
GAMES['arma-negacion'] = CODK.fillGame({
  aspect: 1.5,
  chipW: 66,
  perRow: 4,
  prompt: r => r.ask,
  foot: 'Arrastra las fichas a las casillas',
  tray: r => r.tray,
  need: r => r.need,
  alt: r => r.alt,
  done: () => 'bien escrita',
  col: C => C.mint,
  decor(G) {
    const { p, C, r } = G;
    p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(20, 110, G.W - 40, 56, 10);
    TK.label(p, C, r.show, G.W / 2, 138, C.ink, 15, G.W - 56);
  },
});
;
//#archivo js/games/niega-todos.js
// Tumbar la frase con lo mínimo (Preuniversitario, pu-lo-2; spec 2026-11-18-preuda-razonamiento-completo): una fila de luces y
// una frase que hoy es verdad («todas están prendidas», «ninguna está prendida», «alguna está prendida»). Se tocan luces para
// cambiarlas hasta volver falsa la frase, cambiando lo menos posible. Así se ve que «todas» cae con una sola, y que «alguna»
// solo cae si se apagan todas: su negación es «ninguna».
// params = { rounds: [{ kind: 'todas' | 'ninguna' | 'alguna', on: [estado inicial] }] }   state = { rounds: [{ on: [...] }] }
GAMES['niega-todos'] = (() => {
  const SAY = { todas: 'Todas las luces están prendidas', ninguna: 'Ninguna luz está prendida', alguna: 'Alguna luz está prendida' };
  const NEG = { todas: 'alguna está apagada', ninguna: 'alguna está prendida', alguna: 'ninguna está prendida' };
  const truth = (k, on) => (k === 'todas' ? on.every(Boolean) : k === 'ninguna' ? !on.some(Boolean) : on.some(Boolean));
  const changes = (s, r) => s.on.filter((v, i) => v !== r.on[i]).length;
  const minCh = r => (r.kind === 'alguna' ? r.on.filter(Boolean).length : 1);
  let ok = (s, r) => !truth(r.kind, s.on) && changes(s, r) === minCh(r);
  const answer = r => { const on = r.on.slice(); if (r.kind === 'alguna') on.fill(false); else on[0] = !on[0]; return { on }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ on: r.on.slice() }),
    answered: (s, r) => changes(s, r) > 0,
    ok,
    solution: r => `basta que ${NEG[r.kind]}: ${minCh(r)} cambio${minCh(r) > 1 ? 's' : ''}`,
    prompt: r => `«${SAY[r.kind]}». Vuélvela falsa cambiando lo menos posible`,
    foot: () => 'Toca una luz para prenderla o apagarla',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r), n = s.on.length, w = (G.W - 30) / n, y = 180, d = Math.min(w * 0.7, 44);
      G.bulbs = s.on.map((b, i) => {
        const x = 15 + (i + 0.5) * w, ch = b !== r.on[i];
        if (b) { p.noStroke(); p.fill(RK.al(p, C.sun, 70)); p.circle(x, y, d * 1.5); }
        p.stroke(ch ? C.brand : C.ink); p.strokeWeight(ch ? 2.5 : 1.4); p.fill(b ? C.sun : RK.al(p, C.card, 200)); p.circle(x, y, d);
        return { x, y, d, i };
      });
      const t = truth(r.kind, s.on), c = changes(s, r);
      TK.label(p, C, `la frase es ${t ? 'verdad' : 'falsa'}`, G.W / 2, 246, t ? C.mute : C.coral, 12, G.W - 30);
      RK.strip(p, C, G.fb, `$\\text{${c} cambio${c === 1 ? '' : 's'}}$`, { kicker: good ? `cae: ${NEG[r.kind]}` : t ? 'sigue siendo verdad' : 'falsa, pero ¿con menos cambios?', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const i = (G.bulbs || []).findIndex(b => Math.hypot(x - b.x, y - b.y) < b.d / 2 + 8); if (i < 0) return false; G.s.on[i] = !G.s.on[i]; G.touch(); return true; },
    demo: G => (G.bulbs ? { from: G.bulbs[0], to: G.bulbs[0], text: 'Toca una luz', ty: G.bulbs[0].y + 50 } : null),
    peek: G => ({ bulbs: G.bulbs }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/flecha-deduce.js
// ¿Qué se puede concluir? (Preuniversitario, pu-lo-3; spec 2026-11-18-preuda-razonamiento-completo): una regla «si p, entonces
// q» es una flecha entre dos focos. Un dato enciende o apaga uno de ellos; el otro foco se toca para ponerle «sí», «no» o «no se
// sabe». Modus ponens y tollens permiten concluir; afirmar el consecuente o negar el antecedente no.
// params = { rounds: [{ p, q, fact: ['p' | 'q', bool] }] }   state = { rounds: [{ v: null | 'si' | 'no' | 'nose' }] }
GAMES['flecha-deduce'] = (() => {
  const need = r => { const [k, b] = r.fact; return k === 'p' ? (b ? 'si' : 'nose') : (b ? 'nose' : 'no'); };
  const NAME = { si: 'sí', no: 'no', nose: 'no se sabe' };
  let ok = (s, r) => s.v === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ v: null }),
    answered: s => s.v !== null,
    ok,
    solution: r => `${r.fact[0] === 'p' ? r.q : r.p}: ${NAME[need(r)]}`,
    prompt: r => `Regla: si ${r.p}, entonces ${r.q}`,
    foot: () => 'Toca el foco que no tiene dato: sí, no o no se sabe',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: need(r) } : G.s, good = ok(s, r), y = 190, xs = [G.W * 0.24, G.W * 0.76], R = Math.min(42, G.W * 0.12);
      p.stroke(C.ink); p.strokeWeight(2.5); p.line(xs[0] + R + 6, y, xs[1] - R - 12, y); p.noStroke(); p.fill(C.ink); p.triangle(xs[1] - R - 4, y, xs[1] - R - 16, y - 7, xs[1] - R - 16, y + 7);
      G.lamps = ['p', 'q'].map((k, i) => {
        const isFact = r.fact[0] === k, st = isFact ? (r.fact[1] ? 'si' : 'no') : s.v, x = xs[i];
        if (st === 'si') { p.noStroke(); p.fill(RK.al(p, C.sun, 70)); p.circle(x, y, R * 2.8); }
        p.stroke(isFact ? C.ink : good ? C.ok : C.brand); p.strokeWeight(isFact ? 1.4 : 2.5);
        p.fill(st === 'si' ? C.sun : st === 'no' ? RK.al(p, C.line, 200) : RK.al(p, C.card, 200)); p.circle(x, y, R * 2);
        TK.label(p, C, st === null ? '?' : st === 'nose' ? '¿?' : NAME[st], x, y, st === 'si' ? inkOn(C.sun) : C.ink, 12, R * 1.8);
        TK.label(p, C, r[k], x, y + R + 18, C.ink, 10, G.W * 0.44);
        TK.label(p, C, isFact ? 'dato' : 'conclusión', x, y - R - 14, isFact ? C.mute : C.brand, 9, 90);
        return { x, y, R, isFact };
      });
      RK.strip(p, C, G.fb, s.v === null ? '$\\text{¿qué se concluye?}$' : `$\\text{${NAME[s.v]}}$`, { kicker: good ? (s.v === 'nose' ? 'el dato no alcanza' : 'se concluye') : '', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const l = (G.lamps || []).find(o => !o.isFact && Math.hypot(x - o.x, y - o.y) < o.R + 10); if (!l) return false; const order = [null, 'si', 'no', 'nose']; G.s.v = order[(order.indexOf(G.s.v) + 1) % 4] || 'si'; G.touch(); return true; },
    demo: G => { const l = G.lamps?.find(o => !o.isFact); return l ? { from: l, to: l, text: 'Toca el foco', ty: l.y + l.R + 40 } : null; },
    peek: G => ({ lamps: G.lamps }),
  });
  return Object.assign(game, { answer: r => ({ v: need(r) }) });
})();
;
//#archivo js/games/arma-silogismo.js
// Los círculos del silogismo (Preuniversitario, pu-lo-4; spec 2026-11-18-preuda-razonamiento-completo): cada premisa se dibuja
// con círculos: «todos los A son B» pone A dentro de B, «ningún A es B» los separa y «algunos A son B» los cruza sin que uno
// quede dentro del otro. Se arrastran los círculos hasta cumplir todas las premisas; cada una se marca al cumplirse. Lo que
// queda dibujado muestra qué conclusión sale.
// params = { rounds: [{ sets: [{ k, name, r }], rels: [[k1, k2, 'sub' | 'disj' | 'cross']], sol: { k: [x, y] } }] }   (unidades: lienzo de 10 × 6)
// state = { rounds: [{ pos: { k: [x, y] } }] }
GAMES['arma-silogismo'] = (() => {
  const rel = (s, r, [a, b, t]) => {
    const A = r.sets.find(z => z.k === a), B = r.sets.find(z => z.k === b), [xa, ya] = s.pos[a], [xb, yb] = s.pos[b], d = Math.hypot(xa - xb, ya - yb);
    if (t === 'sub') return d + A.r <= B.r + 1e-9;
    if (t === 'disj') return d >= A.r + B.r - 1e-9;
    return d < A.r + B.r && d + Math.min(A.r, B.r) > Math.max(A.r, B.r);
  };
  let ok = (s, r) => r.rels.every(x => rel(s, r, x));
  const SAY = { sub: (a, b) => `todos los ${a} son ${b}`, disj: (a, b) => `ningún ${a} es ${b}`, cross: (a, b) => `algunos ${a} son ${b}` };
  const start = r => { const pos = {}; r.sets.forEach((z, i) => { pos[z.k] = [1.6 + i * 3.4, 3]; }); return pos; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ pos: start(r) }),
    answered: (s, r) => JSON.stringify(s.pos) !== JSON.stringify(start(r)),
    ok,
    solution: r => r.rels.map(([a, b, t]) => SAY[t](r.sets.find(z => z.k === a).name, r.sets.find(z => z.k === b).name)).join('; '),
    prompt: () => 'Dibuja las premisas con los círculos',
    foot: () => 'Arrastra los círculos',
    layout(G) { G.u = (G.W - 20) / 10; G.o = { x: 10, y: 150 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { pos: r.sol } : G.s, good = ok(s, r), u = G.u, o = G.o, cols = [C.sky, C.coral, C.mint];
      r.rels.forEach((x, i) => { const hit = rel(s, r, x); TK.label(p, C, `${VELO.on ? '·' : hit ? '✓' : '·'} ${SAY[x[2]](r.sets.find(z => z.k === x[0]).name, r.sets.find(z => z.k === x[1]).name)}`, G.W / 2, 96 + i * 18, hit && !VELO.on ? C.ok : C.ink, 11, G.W - 24); });
      p.stroke(C.line); p.strokeWeight(1); p.noFill(); p.rect(o.x, o.y, 10 * u, 6 * u, 10);
      r.sets.forEach((z, i) => {
        const [x, y] = s.pos[z.k], cx = o.x + x * u, cy = o.y + y * u;
        p.stroke(cols[i % 3]); p.strokeWeight(2); p.fill(RK.al(p, cols[i % 3], 40)); p.circle(cx, cy, 2 * z.r * u);
        TK.label(p, C, z.name, cx, cy - z.r * u + 12, C.ink, 10, z.r * u * 1.6);
      });
      RK.strip(p, C, G.fb, VELO.on ? '$\\text{acomoda los círculos}$' : good ? '$\\text{todas las premisas dibujadas}$' : `$\\text{${r.rels.filter(x => rel(s, r, x)).length} de ${r.rels.length} premisas}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) {
      const u = G.u, o = G.o, list = G.r.sets.slice().sort((a, b) => a.r - b.r);
      const z = list.find(z => { const [px, py] = G.s.pos[z.k]; return Math.hypot(x - (o.x + px * u), y - (o.y + py * u)) < z.r * u; });
      if (!z) return false; const [px, py] = G.s.pos[z.k]; G.grab = { k: z.k, dx: (x - o.x) / u - px, dy: (y - o.y) / u - py }; return true;
    },
    drag(G, x, y) {
      if (!G.grab) return false;
      const u = G.u, o = G.o, z = G.r.sets.find(q => q.k === G.grab.k), nx = Math.max(z.r * 0.5, Math.min(10 - z.r * 0.5, Math.round(((x - o.x) / u - G.grab.dx) * 4) / 4)), ny = Math.max(z.r * 0.5, Math.min(6 - z.r * 0.5, Math.round(((y - o.y) / u - G.grab.dy) * 4) / 4));
      const c = G.s.pos[z.k]; if (c[0] !== nx || c[1] !== ny) { G.s.pos[z.k] = [nx, ny]; G.touch(); }
      return true;
    },
    release(G) { G.grab = null; },
    demo: G => { const z = G.r.sets[0], [x, y] = G.s.pos[z.k]; const a = { x: G.o.x + x * G.u, y: G.o.y + y * G.u }; return { from: a, to: { x: a.x + 2.5 * G.u, y: a.y }, text: 'Arrastra un círculo', ty: G.o.y + 6 * G.u + 16 }; },
    peek: G => ({ u: G.u, o: G.o }),
  });
  return Object.assign(game, { answer: r => ({ pos: r.sol }) });
})();
;
//#archivo js/games/quien-miente.js
// ¿Quién miente? (Preuniversitario, pu-lo-5; spec 2026-11-18-preuda-razonamiento-completo): cada personaje dice algo. Se toca
// a cada uno para suponer si dice la verdad o miente; el juego revisa cada frase con esa suposición y marca en rojo las que no
// cuadran (un sincero que dice algo falso, o un mentiroso que dice algo verdadero). La suposición buena no choca con nada.
// params = { rounds: [{ people: [{ name, say, f(T) → bool }], cond?(T) → bool, condSay? }] }   (T[i]: true si i dice la verdad)
// state = { rounds: [{ T: [null | true | false] }] }
GAMES['quien-miente'] = (() => {
  const fits = (r, T) => T.every(t => t !== null) && r.people.every((q, i) => !!q.f(T) === T[i]) && (!r.cond || r.cond(T));
  const sols = r => { const n = r.people.length, out = []; for (let m = 0; m < 2 ** n; m++) { const T = Array.from({ length: n }, (_, i) => !!((m >> i) & 1)); if (fits(r, T)) out.push(T); } return out; };
  let ok = (s, r) => fits(r, s.T);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ T: r.people.map(() => null) }),
    answered: s => s.T.some(t => t !== null),
    ok,
    solution: r => sols(r)[0].map((t, i) => `${r.people[i].name} ${t ? 'dice la verdad' : 'miente'}`).join(', '),
    prompt: r => r.condSay || '¿Quién dice la verdad y quién miente?',
    foot: () => 'Toca a cada uno: verdad o mentira',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { T: sols(r)[0] } : G.s, good = ok(s, r), n = r.people.length, all = s.T.every(t => t !== null), rh = Math.min(72, (G.H - 200) / n);
      G.cards = r.people.map((q, i) => {
        const y = 96 + i * rh, t = s.T[i], said = all ? !!q.f(s.T) : null, clash = all && said !== t;
        p.stroke(clash ? C.bad : C.line); p.strokeWeight(clash ? 2 : 1); p.fill(RK.al(p, C.card, 210)); p.rect(16, y, G.W - 32, rh - 8, 10);
        const bx = 24, bw = 74;
        p.noStroke(); p.fill(t === null ? RK.al(p, C.line, 120) : t ? C.ok : C.coral); p.rect(bx, y + 8, bw, rh - 24, 8);
        TK.label(p, C, q.name, bx + bw / 2, y + 8 + (rh - 24) / 2 - 7, t === null ? C.ink : inkOn(t ? C.ok : C.coral), 12, bw - 6);
        TK.label(p, C, t === null ? '?' : t ? 'verdad' : 'miente', bx + bw / 2, y + 8 + (rh - 24) / 2 + 9, t === null ? C.mute : inkOn(t ? C.ok : C.coral), 9, bw - 6);
        TK.label(p, C, `«${q.say}»`, (bx + bw + G.W - 20) / 2, y + (rh - 8) / 2 - (all ? 7 : 0), C.ink, 11, G.W - bw - 60);
        if (all) TK.label(p, C, `esto sería ${said ? 'verdad' : 'falso'}`, (bx + bw + G.W - 20) / 2, y + (rh - 8) / 2 + 11, clash ? C.bad : C.mute, 9, G.W - bw - 60);
        return { x: 16, y, w: G.W - 32, h: rh - 8, i };
      });
      const condBad = all && r.cond && !r.cond(s.T);
      RK.strip(p, C, G.fb, !all ? '$\\text{supón algo de cada uno}$' : VELO.on ? '$\\text{todos tienen su papel}$' : good ? '$\\text{todo cuadra}$' : condBad ? '$\\text{no cumple la condición}$' : '$\\text{hay frases que chocan}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const c = (G.cards || []).find(b => hitBox(b, x, y)); if (!c) return false; const t = G.s.T[c.i]; G.s.T[c.i] = t === null ? true : !t; G.touch(); return true; },
    demo: G => (G.cards ? { from: { x: 60, y: G.cards[0].y + 24 }, to: { x: 60, y: G.cards[0].y + 24 }, text: 'Toca para suponer', ty: G.cards.at(-1).y + G.cards.at(-1).h + 18 } : null),
    peek: G => ({ cards: G.cards }),
  });
  return Object.assign(game, { answer: r => ({ T: sols(r)[0] }), solutions: r => sols(r).map(T => ({ T })) });
})();
;
//#archivo js/games/maquina-operador.js
// La máquina de dos entradas (Preuniversitario, pu-op-1 y pu-op-2; spec 2026-11-18-preuda-razonamiento-completo): un operador
// nuevo, como a ★ b = 2a − b, es una máquina con dos bocas. Se desliza el número de cada boca; la máquina muestra la regla con
// los números ya puestos en lugar de a y b, y su resultado. Hay que lograr el resultado pedido (si una boca viene fija, solo se
// mueve la otra).
// params = { rounds: [{ sym, tex, f(a, b), target, lo, hi, fix?: { a?, b? } }] }   state = { rounds: [{ a, b }] }
GAMES['maquina-operador'] = (() => {
  let ok = (s, r) => r.f(s.a, s.b) === r.target && (r.fix?.a === undefined || s.a === r.fix.a) && (r.fix?.b === undefined || s.b === r.fix.b);
  const sols = r => { const out = []; for (let a = r.lo; a <= r.hi; a++) for (let b = r.lo; b <= r.hi; b++) if (ok({ a, b }, r)) out.push({ a, b }); return out; };
  const sub = (r, a, b) => r.tex.replace(/(?<![\\a-zA-Z])a(?![a-zA-Z])/g, `(${a})`).replace(/(?<![\\a-zA-Z(])b(?![a-zA-Z])/g, `(${b})`).replace(/(\d)\(/g, '$1\\cdot(');
  const N = r => r.hi - r.lo + 1;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => { const s = { a: r.fix?.a ?? r.lo, b: r.fix?.b ?? r.lo }; if (ok(s, r)) s[r.fix?.b === undefined ? 'b' : 'a'] += 1; return s; },
    ok,
    solution: r => { const s = sols(r)[0]; return `$${s.a} ${r.sym} ${s.b} = ${r.target}$`; },
    prompt: r => `Con $a ${r.sym} b = ${r.tex}$, logra que salga ${r.target}`,
    foot: () => 'Desliza los números de las bocas',
    layout(G) { G.tA = G.H - 150; G.tB = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? sols(r)[0] : G.s, good = ok(s, r), v = r.f(s.a, s.b), mx = G.W / 2, my = 180;
      p.stroke(C.ink); p.strokeWeight(1.5); p.fill(RK.al(p, C.card, 220)); p.rect(mx - 110, my - 50, 220, 100, 14);
      [['a', s.a, mx - 60], ['b', s.b, mx + 60]].forEach(([k, val, x]) => { p.noStroke(); p.fill(RK.al(p, k === 'a' ? C.sky : C.coral, 140)); p.rect(x - 26, my - 80, 52, 34, 8); TK.label(p, C, `${k} = ${val}`, x, my - 63, C.ink, 12, 50); });
      TK.label(p, C, `$${sub(r, s.a, s.b)}$`, mx, my - 10, C.ink, 14, 200);
      TK.label(p, C, `$= ${v}$`, mx, my + 22, good ? C.ok : C.brand, 18, 200);
      const fa = r.fix?.a !== undefined, fbx = r.fix?.b !== undefined;
      G.XA = RK.track(p, C, 40, G.W - 30, G.tA, N(r), s.a - r.lo, k => ((r.lo + k) % 2 === 0 ? String(r.lo + k) : null), fa ? C.mute : C.sky);
      G.XB = RK.track(p, C, 40, G.W - 30, G.tB, N(r), s.b - r.lo, k => null, fbx ? C.mute : C.coral);
      TK.label(p, C, 'a', 20, G.tA, C.sky, 12, 20); TK.label(p, C, 'b', 20, G.tB, C.coral, 12, 20);
      RK.strip(p, C, G.fb, `$${s.a} ${r.sym} ${s.b} = ${v}$`, { kicker: good ? 'sale lo pedido' : `debe salir ${r.target}`, col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const r = G.r; if (Math.abs(y - G.tA) < 20 && r.fix?.a === undefined) G.grab = 'a'; else if (Math.abs(y - G.tB) < 20 && r.fix?.b === undefined) G.grab = 'b'; else return false; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => { const k = G.r.fix?.a === undefined ? 'a' : 'b', y = k === 'a' ? G.tA : G.tB, X = k === 'a' ? G.XA : G.XB; return { from: { x: X(G.s[k] - G.r.lo), y }, to: { x: X(G.s[k] - G.r.lo) + 60, y }, text: 'Desliza el número', ty: G.tA - 30 }; },
    peek: G => ({ tA: G.tA, tB: G.tB }),
  });
  game.move = (G, x) => { const r = G.r, v = r.lo + RK.pick(x, 40, G.W - 30, N(r)); if (v !== G.s[G.grab] || !G.touched[G.cur]) { G.s[G.grab] = v; G.touch(); } };
  return Object.assign(game, { answer: r => sols(r)[0] });
})();
;
//#archivo js/games/cruce-tabla.js
// El cruce de la tabla (Preuniversitario, pu-op-1 y pu-op-2; spec 2026-11-18-preuda-razonamiento-completo): una operación dada
// por tabla. El resultado de x ∘ y está en el cruce de la FILA de x con la COLUMNA de y. Se toca la casilla; con una cadena
// (x ∘ y) ∘ z, lo que salió primero pasa a ser la fila del segundo paso.
// params = { rounds: [{ set: [elementos], tab: [[resultado]], chain: [x, y, z?] }] }   state = { rounds: [{ picks: [[fila, col]] }] }
GAMES['cruce-tabla'] = (() => {
  const idx = (r, v) => r.set.indexOf(v);
  const steps = r => { const out = []; let cur = r.chain[0]; for (let k = 1; k < r.chain.length; k++) { const i = idx(r, cur), j = idx(r, r.chain[k]); out.push([i, j]); cur = r.tab[i][j]; } return out; };
  let ok = (s, r) => { const st = steps(r); return s.picks.length === st.length && st.every(([i, j], k) => s.picks[k][0] === i && s.picks[k][1] === j); };
  const expr = r => r.chain.length === 2 ? `${r.chain[0]} \\circ ${r.chain[1]}` : `(${r.chain[0]} \\circ ${r.chain[1]}) \\circ ${r.chain[2]}`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ picks: [] }),
    answered: s => s.picks.length > 0,
    ok,
    solution: r => { let cur = r.chain[0]; const parts = []; for (let k = 1; k < r.chain.length; k++) { const v = r.tab[idx(r, cur)][idx(r, r.chain[k])]; parts.push(`${cur} ∘ ${r.chain[k]} = ${v}`); cur = v; } return parts.join('; '); },
    prompt: r => `Usa la tabla: ¿cuánto es $${expr(r)}$?`,
    foot: () => 'Toca el cruce: fila del primero, columna del segundo',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { picks: steps(r) } : G.s, good = ok(s, r), n = r.set.length, cs = Math.min(46, (G.W - 60) / (n + 1)), x0 = (G.W - (n + 1) * cs) / 2, y0 = 100;
      p.noStroke(); p.fill(RK.al(p, C.brand, 70)); p.rect(x0, y0, cs, cs, 6); TK.label(p, C, '$\\circ$', x0 + cs / 2, y0 + cs / 2, C.ink, 14, cs);
      r.set.forEach((v, k) => { TK.label(p, C, String(v), x0 + (k + 1.5) * cs, y0 + cs / 2, C.coral, 13, cs); TK.label(p, C, String(v), x0 + cs / 2, y0 + (k + 1.5) * cs, C.sky, 13, cs); });
      const last = s.picks.at(-1), cols = [C.brand, C.mint];
      G.cells = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = x0 + (j + 1) * cs, y = y0 + (i + 1) * cs, k = s.picks.findIndex(q => q[0] === i && q[1] === j);
        p.stroke(C.line); p.strokeWeight(1); p.fill(k >= 0 ? RK.al(p, good ? C.ok : cols[k % 2], 120) : RK.al(p, C.card, 200)); p.rect(x + 1, y + 1, cs - 2, cs - 2, 5);
        TK.label(p, C, String(r.tab[i][j]), x + cs / 2, y + cs / 2, C.ink, 13, cs);
        G.cells.push({ x, y, w: cs, h: cs, i, j });
      }
      if (last) { const [i, j] = last; p.noStroke(); p.fill(RK.al(p, C.sky, 40)); p.rect(x0, y0 + (i + 1) * cs, cs, cs); p.fill(RK.al(p, C.coral, 40)); p.rect(x0 + (j + 1) * cs, y0, cs, cs); }
      const txt = s.picks.map(([i, j]) => `${r.set[i]} \\circ ${r.set[j]} = ${r.tab[i][j]}`).join(';\\ ');
      RK.strip(p, C, G.fb, txt ? `$${txt}$` : '$\\text{toca un cruce}$', { kicker: `paso ${Math.min(s.picks.length + 1, r.chain.length - 1)} de ${r.chain.length - 1}`, col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) {
      const c = (G.cells || []).find(b => hitBox(b, x, y)); if (!c) return false;
      const need = G.r.chain.length - 1, P = G.s.picks;
      const k = P.findIndex(q => q[0] === c.i && q[1] === c.j);
      if (k >= 0) P.splice(k); else if (P.length < need) P.push([c.i, c.j]); else P[need - 1] = [c.i, c.j];
      G.touch(); return true;
    },
    demo: G => { const c = G.cells?.[0]; return c ? { from: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, to: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, text: 'Toca el cruce', ty: G.cells.at(-1).y + G.cells.at(-1).h + 22 } : null; },
    peek: G => ({ cells: G.cells }),
  });
  return Object.assign(game, { answer: r => ({ picks: steps(r) }) });
})();
;
//#archivo js/games/neutro-buscador.js
// El que no cambia nada (Preuniversitario, pu-op-1; spec 2026-11-18-preuda-razonamiento-completo): el elemento neutro e de un
// operador cumple a ∘ e = a para TODO a. Se desliza un candidato e y el juego opera con él varios números: cada a es una barra
// gris y a ∘ e una barra de color al lado. El neutro deja todas las parejas iguales.
// params = { rounds: [{ sym, tex, f(a, b), lo, hi, as: [números a probar] }] }   state = { rounds: [{ e }] }
GAMES['neutro-buscador'] = (() => {
  const good = (r, e) => r.as.every(a => r.f(a, e) === a);
  const need = r => { for (let e = r.lo; e <= r.hi; e++) if (good(r, e)) return e; return null; };
  let ok = (s, r) => good(r, s.e);
  const N = r => r.hi - r.lo + 1;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ e: need(r) === r.lo ? r.lo + 1 : r.lo }),
    ok,
    solution: r => `e = ${need(r)}`,
    prompt: r => `Con $a ${r.sym} b = ${r.tex}$, busca $e$ con $a ${r.sym} e = a$ siempre`,
    foot: () => 'Desliza el candidato e',
    layout(G) { G.b = { x: 30, y: 104, w: G.W - 50, h: G.H - 270 }; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { e: need(r) } : G.s, g = ok(s, r), b = G.b, vals = r.as.map(a => r.f(a, s.e));
      const top = Math.max(...r.as, ...vals, 1), bot = Math.min(0, ...vals), Y = v => b.y + b.h - (v - bot) / (top - bot) * b.h, w = b.w / r.as.length;
      p.stroke(C.line); p.strokeWeight(1); p.line(b.x, Y(0), b.x + b.w, Y(0));
      r.as.forEach((a, i) => {
        const x = b.x + i * w, v = vals[i], same = !VELO.on && v === a;
        p.noStroke(); p.fill(RK.al(p, C.line, 200)); p.rect(x + w * 0.15, Math.min(Y(a), Y(0)), w * 0.3, Math.abs(Y(0) - Y(a)), 2);
        p.fill(same ? C.ok : C.coral); p.rect(x + w * 0.5, Math.min(Y(v), Y(0)), w * 0.3, Math.abs(Y(0) - Y(v)), 2);
        TK.label(p, C, `$${a} ${r.sym} ${s.e} = ${v}$`, x + w / 2, b.y + b.h + 14 + (i % 2) * 14, same ? C.ok : C.ink, 9, w * 1.6);
      });
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N(r), s.e - r.lo, k => ((r.lo + k) % 2 === 0 ? String(r.lo + k) : null), g ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$e = ${s.e}$`, { kicker: g ? 'no cambia a nadie: es el neutro' : `${r.as.filter((a, i) => vals[i] !== a).length} cambian`, col: G.locked || g ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.e - G.r.lo), y: G.tY }, to: { x: G.X(G.s.e - G.r.lo) + 60, y: G.tY }, text: 'Desliza e', ty: G.b.y + 10 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const r = G.r, e = r.lo + RK.pick(x, 30, G.W - 30, N(r)); if (e !== G.s.e || !G.touched[G.cur]) { G.s.e = e; G.touch(); } };
  return Object.assign(game, { answer: r => ({ e: need(r) }) });
})();
;
//#archivo js/games/anida-operador.js
// Operador anidado (Preuniversitario, pu-op-2; spec 2026-11-18-preuda-razonamiento-completo): una operación anidada como
// (3 ★ 1) ★ 4 se dibuja como cajas dentro de cajas. Se toca una caja para calcularla: solo se puede si adentro ya no quedan
// cajas sin calcular; entonces se cierra y queda su resultado. Así se ve que se resuelve de adentro hacia afuera.
// params = { rounds: [{ sym, tex, f(a, b), expr: número | [izq, der] }] }   state = { rounds: [{ done: [rutas calculadas] }] }
GAMES['anida-operador'] = (() => {
  const nodes = (e, path = '') => (Array.isArray(e) ? [...nodes(e[0], path + '0'), ...nodes(e[1], path + '1'), path] : []);
  let ok = (s, r) => s.done.includes('');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ done: [] }),
    answered: s => s.done.length > 0,
    ok,
    solution: r => { const out = []; const ev = e => { if (!Array.isArray(e)) return e; const a = ev(e[0]), b = ev(e[1]), v = r.f(a, b); out.push(`$${a} ${r.sym} ${b} = ${v}$`); return v; }; ev(r.expr); return out.join('; '); },
    prompt: r => `Con $a ${r.sym} b = ${r.tex}$, calcula de adentro hacia afuera`,
    foot: () => 'Toca la caja que ya se puede calcular',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.msg = 0; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { done: nodes(r.expr) } : G.s, good = ok(s, r), D = new Set(s.done);
      const val = e => (Array.isArray(e) ? r.f(val(e[0]), val(e[1])) : e);
      const closed = (e, path) => !Array.isArray(e) || D.has(path);
      p.textSize(16); p.textFont('Jost');
      const tw = t => p.textWidth(String(t)) + 14;
      const meas = (e, path) => (closed(e, path) ? tw(val(e)) : 16 + meas(e[0], path + '0') + 26 + meas(e[1], path + '1'));
      const cols = [C.sky, C.coral, C.mint, C.brand];
      G.boxes = [];
      const draw = (e, path, x, y, h, dep) => {
        if (closed(e, path)) {
          const w = tw(val(e)), fresh = Array.isArray(e);
          p.noStroke(); p.fill(fresh ? RK.al(p, C.ok, 90) : RK.al(p, C.card, 220)); p.rect(x, y - 14, w, 28, 6);
          TK.label(p, C, String(val(e)), x + w / 2, y, C.ink, 15, w);
          return w;
        }
        const w = meas(e, path);
        p.stroke(cols[dep % 4]); p.strokeWeight(2); p.fill(RK.al(p, cols[dep % 4], 30)); p.rect(x, y - h / 2, w, h, 10);
        G.boxes.push({ x, y: y - h / 2, w, h, path, ready: closed(e[0], path + '0') && closed(e[1], path + '1') });
        let cx = x + 8;
        cx += draw(e[0], path + '0', cx, y, h - 14, dep + 1);
        TK.label(p, C, `$${r.sym}$`, cx + 13, y, C.ink, 15, 24); cx += 26;
        draw(e[1], path + '1', cx, y, h - 14, dep + 1);
        return w;
      };
      const W0 = meas(r.expr, ''), depth = (e => { const d = x => (Array.isArray(x) ? 1 + Math.max(d(x[0]), d(x[1])) : 0); return d(e); })(r.expr);
      draw(r.expr, '', Math.max(10, (G.W - W0) / 2), 190, 40 + depth * 14, 0);
      if (G.msg > 0) { G.msg -= p.deltaTime || 16; TK.label(p, C, 'primero lo de adentro', G.W / 2, 270, C.bad, 12, G.W - 30); }
      RK.strip(p, C, G.fb, good ? `$\\text{resultado: ${val(r.expr)}}$` : `$\\text{${s.done.length} de ${nodes(r.expr).length} cajas}$`, { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const hit = (G.boxes || []).filter(b => hitBox(b, x, y)).sort((a, b) => b.path.length - a.path.length)[0];
      if (!hit) return false;
      if (hit.ready) { G.s.done.push(hit.path); G.touch(); } else G.msg = 1400;
      return true;
    },
    demo: G => { const b = (G.boxes || []).slice().sort((a, c) => c.path.length - a.path.length)[0]; return b ? { from: { x: b.x + 10, y: b.y + b.h / 2 }, to: { x: b.x + 10, y: b.y + b.h / 2 }, text: 'Toca la caja de adentro', ty: b.y + b.h + 40 } : null; },
    peek: G => ({ boxes: G.boxes }),
  });
  return Object.assign(game, { answer: r => ({ done: nodes(r.expr) }) });
})();
;
//#archivo js/games/busca-x-operador.js
// La x dentro del operador (Preuniversitario, pu-op-2; spec 2026-11-18-preuda-razonamiento-completo): una ecuación como
// x ⊕ 4 = 19 se resuelve reemplazando el operador por su regla. Se desliza x; el juego escribe la regla con x ya puesta, su
// valor, y lo compara con el lado derecho en una balanza que se inclina hasta quedar pareja.
// params = { rounds: [{ sym, tex, f(a, b), k, side: 'left' | 'right', target, lo, hi }] }   state = { rounds: [{ x }] }
GAMES['busca-x-operador'] = (() => {
  const val = (r, x) => (r.side === 'right' ? r.f(r.k, x) : r.f(x, r.k));
  const need = r => { for (let x = r.lo; x <= r.hi; x++) if (val(r, x) === r.target) return x; return null; };
  let ok = (s, r) => val(r, s.x) === r.target;
  const N = r => r.hi - r.lo + 1;
  const eq = r => (r.side === 'right' ? `${r.k} ${r.sym} x` : `x ${r.sym} ${r.k}`);
  const sub = (r, a, b) => r.tex.replace(/(?<![\\a-zA-Z])a(?![a-zA-Z])/g, `(${a})`).replace(/(?<![\\a-zA-Z(])b(?![a-zA-Z])/g, `(${b})`).replace(/(\d)\(/g, '$1\\cdot(');
  const show = (r, x) => (r.side === 'right' ? sub(r, r.k, x) : sub(r, x, r.k));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ x: need(r) === r.lo ? r.lo + 1 : r.lo }),
    ok,
    solution: r => `x = ${need(r)}`,
    prompt: r => `Con $a ${r.sym} b = ${r.tex}$, halla $x$: $${eq(r)} = ${r.target}$`,
    foot: () => 'Desliza x hasta que la balanza quede pareja',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { x: need(r) } : G.s, good = ok(s, r), v = val(r, s.x), cx = G.W / 2, cy = 200;
      const ang = Math.max(-0.3, Math.min(0.3, (r.target - v) * 0.03));
      p.noStroke(); p.fill(C.ink); p.triangle(cx, cy, cx - 14, cy + 40, cx + 14, cy + 40);
      p.push(); p.translate(cx, cy); p.rotate(ang);
      p.stroke(C.ink); p.strokeWeight(3); p.line(-G.W * 0.38, 0, G.W * 0.38, 0);
      [[-G.W * 0.28, `$${show(r, s.x)} = ${v}$`, good ? C.ok : C.brand], [G.W * 0.28, `$${r.target}$`, C.coral]].forEach(([x, t, col]) => {
        p.stroke(C.line); p.strokeWeight(1); p.line(x, 0, x, 22); p.noStroke(); p.fill(RK.al(p, col, 60)); p.rect(x - 62, 22, 124, 34, 8);
        TK.label(p, C, t, x, 39, C.ink, 12, 118);
      });
      p.pop();
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N(r), s.x - r.lo, k => ((r.lo + k) % 2 === 0 ? String(r.lo + k) : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$x = ${s.x}$`, { kicker: good ? 'la balanza queda pareja' : v < r.target ? 'falta peso a la izquierda' : 'sobra peso a la izquierda', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.x - G.r.lo), y: G.tY }, to: { x: G.X(G.s.x - G.r.lo) + 60, y: G.tY }, text: 'Desliza x', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const r = G.r, v = r.lo + RK.pick(x, 30, G.W - 30, N(r)); if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ x: need(r) }) });
})();
;
//#archivo js/games/corta-lo-que-queda.js
// De lo que queda (Preuniversitario, pu-ar-1; spec 2026-11-18-preuda-razonamiento-completo): «gasta 1/3 y luego 1/4 de lo que
// le queda». Cada compra es una fila: la barra de esa fila es el dinero que había ANTES de comprar (el total o lo que quedaba),
// partida en partes iguales. Se arrastra el corte hasta las partes que se gastan; la fila de abajo empieza con lo que quedó.
// params = { rounds: [{ total, steps: [[num, den, 'total' | 'resto']] }] }   state = { rounds: [{ j: [partes cortadas por fila] }] }
GAMES['corta-lo-que-queda'] = (() => {
  const run = (r, j) => { let rem = r.total; return r.steps.map(([, den, of], k) => { const base = of === 'total' ? r.total : rem, spent = base * j[k] / den; rem -= spent; return { base, spent, rem }; }); };
  let ok = (s, r) => r.steps.every(([num], k) => s.j[k] === num);
  const money = v => (Math.round(v) === v ? v.toLocaleString('es-CO') : v.toFixed(1));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ j: r.steps.map(() => 0) }),
    ok,
    solution: r => { const R = run(r, r.steps.map(s => s[0])); return R.map((x, k) => `gasta ${money(x.spent)}, quedan ${money(x.rem)}`).join('; '); },
    prompt: r => `Hay ${money(r.total)}. Corta lo que gasta cada fila`,
    foot: () => 'Arrastra el corte de cada fila',
    layout(G) { G.x0 = 20; G.x1 = G.W - 20; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { j: r.steps.map(x => x[0]) } : G.s, good = ok(s, r), R = run(r, s.j), Wt = G.x1 - G.x0;
      G.rows = R.map((x, k) => {
        const [, den] = r.steps[k], y = 124 + k * 72, bw = Wt * x.base / r.total, cut = G.x0 + bw * s.j[k] / den;
        TK.label(p, C, `gasta $\\tfrac{${r.steps[k][0]}}{${den}}$ ${r.steps[k][2] === 'total' ? 'del total' : 'de lo que queda'} (había ${money(x.base)})`, G.x0 + Wt / 2, y - 14, C.ink, 10, Wt);
        p.noStroke(); p.fill(RK.al(p, C.mint, 120)); p.rect(G.x0, y, bw, 30, 6);
        p.fill(RK.al(p, C.coral, 200)); p.rect(G.x0, y, cut - G.x0, 30, 6, 0, 0, 6);
        for (let t = 1; t < den; t++) { p.stroke(C.ink); p.strokeWeight(1); p.line(G.x0 + bw * t / den, y, G.x0 + bw * t / den, y + 30); }
        RK.knob(p, C, cut, y + 15, C.brand);
        TK.label(p, C, `gasta ${money(x.spent)} · quedan ${money(x.rem)}`, G.x0 + Wt / 2, y + 44, C.ink, 10, Wt);
        return { y, bw, den };
      });
      const last = R.at(-1).rem;
      RK.strip(p, C, G.fb, `$\\text{quedan ${money(last)}}$`, { kicker: good ? 'eso es lo que queda' : 'lo que va quedando', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const k = (G.rows || []).findIndex(rw => y > rw.y - 12 && y < rw.y + 42); if (k < 0) return false; G.grab = k; game.move(G, x); return true; },
    drag(G, x) { if (G.grab < 0) return false; game.move(G, x); return true; },
    release(G) { G.grab = -1; },
    demo: G => { const rw = G.rows?.[0]; return rw ? { from: { x: G.x0 + 4, y: rw.y + 15 }, to: { x: G.x0 + rw.bw / rw.den, y: rw.y + 15 }, text: 'Arrastra el corte', ty: rw.y - 30 } : null; },
    peek: G => ({ rows: G.rows }),
  });
  game.move = (G, x) => { const rw = G.rows[G.grab], j = Math.max(0, Math.min(rw.den, Math.round((x - G.x0) / (rw.bw / rw.den)))); if (j !== G.s.j[G.grab] || !G.touched[G.cur]) { G.s.j[G.grab] = j; G.touch(); } };
  return Object.assign(game, { answer: r => ({ j: r.steps.map(x => x[0]) }) });
})();
;
//#archivo js/games/total-original.js
// ¿Cuánto había al principio? (Preuniversitario, pu-ar-1; spec 2026-11-18-preuda-razonamiento-completo): se sabe lo que quedó
// después de unas compras con fracciones, y se busca lo que había. Se desliza el total; el juego aplica las compras a ese total,
// dibuja la barra de lo que queda y la compara con lo que se sabe que quedó.
// params = { rounds: [{ steps: [[num, den, 'total' | 'resto']], left, step, max }] }   state = { rounds: [{ t }] }
GAMES['total-original'] = (() => {
  const rest = (r, t) => { let rem = t; r.steps.forEach(([n, d, of]) => { rem -= (of === 'total' ? t : rem) * n / d; }); return rem; };
  const need = r => { for (let t = r.step; t <= r.max; t += r.step) if (Math.abs(rest(r, t) - r.left) < 1e-9) return t; return null; };
  let ok = (s, r) => Math.abs(rest(r, s.t) - r.left) < 1e-9;
  const N = r => Math.round(r.max / r.step);
  const fmt = v => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v).toLocaleString('es-CO') : v.toFixed(1));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ t: need(r) === r.step ? 2 * r.step : r.step }),
    ok,
    solution: r => `había ${fmt(need(r))}`,
    prompt: r => `Al final le quedan ${fmt(r.left)}. ¿Cuánto tenía?`,
    foot: () => 'Desliza el total hasta que quede lo que se sabe',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { t: need(r) } : G.s, good = ok(s, r), x0 = 20, Wt = G.W - 40, sc = Wt / r.max, rem = rest(r, s.t);
      p.noStroke(); p.fill(RK.al(p, C.line, 80)); p.rect(x0, 130, s.t * sc, 34, 6);
      p.fill(good ? C.ok : C.sky); p.rect(x0 + (s.t - rem) * sc, 130, rem * sc, 34, 6);
      r.steps.forEach(([n, d, of], k) => TK.label(p, C, `${k ? 'luego ' : ''}gastó $\\tfrac{${n}}{${d}}$ ${of === 'total' ? 'del total' : 'de lo que quedaba'}`, G.W / 2, 92 + k * 18, C.ink, 11, G.W - 30));
      TK.label(p, C, `total ${fmt(s.t)}`, x0 + 50, 122, C.mute, 10, 100);
      p.stroke(C.coral); p.strokeWeight(2); p.drawingContext.setLineDash([5, 4]); p.noFill(); p.rect(x0 + (s.t - r.left) * sc, 182, r.left * sc, 26, 5); p.drawingContext.setLineDash([]);
      TK.label(p, C, `debe quedar ${fmt(r.left)}`, G.W / 2, 226, C.coral, 10, G.W - 40);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N(r), s.t / r.step - 1, k => null, good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$\\text{con ${fmt(s.t)} quedan ${fmt(rem)}}$`, { kicker: good ? 'coincide' : rem < r.left ? 'queda poco: sube el total' : 'queda mucho: baja el total', col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.t / G.r.step - 1), y: G.tY }, to: { x: G.X(G.s.t / G.r.step - 1) + 70, y: G.tY }, text: 'Desliza el total', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const r = G.r, t = (RK.pick(x, 30, G.W - 30, N(r)) + 1) * r.step; if (t !== G.s.t || !G.touched[G.cur]) { G.s.t = t; G.touch(); } };
  return Object.assign(game, { answer: r => ({ t: need(r) }) });
})();
;
//#archivo js/games/nota-ponderada.js
// La nota que falta (Preuniversitario, pu-ar-2; spec 2026-11-18-preuda-razonamiento-completo): en un promedio ponderado cada
// nota pesa su porcentaje. Cada nota es una barra tan ancha como su peso y tan alta como la nota; la línea de la definitiva es
// la altura que tendría todo parejo. Se sube la barra de la nota que falta hasta que la definitiva llegue a la meta.
// params = { rounds: [{ items: [[rótulo, peso %, nota | null]], target }] }   state = { rounds: [{ g }] }   (de 0 a 5, de 0.1 en 0.1)
GAMES['nota-ponderada'] = (() => {
  const def = (r, g) => r.items.reduce((a, [, w, n]) => a + w / 100 * (n ?? g), 0);
  const r2 = v => Math.round(v * 100) / 100;
  const need = r => { for (let k = 0; k <= 50; k++) if (Math.abs(def(r, k / 10) - r.target) < 1e-9) return k / 10; return null; };
  let ok = (s, r) => Math.abs(def(r, s.g) - r.target) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ g: need(r) === 0 ? 1 : 0 }),
    ok,
    solution: r => `le falta un ${need(r)}`,
    prompt: r => `¿Qué nota necesita para que la definitiva sea ${r.target}?`,
    foot: () => 'Sube la barra de la nota que falta',
    layout(G) { G.b = { x: 40, y: 104, w: G.W - 60, h: G.H - 250 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { g: need(r) } : G.s, good = ok(s, r), b = G.b, Y = v => b.y + b.h - v / 5 * b.h;
      GRAF.axes(p, C, b, 0, 5, 1);
      let x = b.x; G.miss = null;
      r.items.forEach(([lab, w, n]) => {
        const bw = b.w * w / 100, v = n ?? s.g, miss = n === null;
        p.noStroke(); p.fill(miss ? (good ? C.ok : C.brand) : RK.al(p, C.sky, 170)); p.rect(x + 2, Y(v), bw - 4, Y(0) - Y(v), 3, 3, 0, 0);
        TK.label(p, C, `${lab} · ${w} %`, x + bw / 2, b.y + b.h + 13, C.ink, 9, bw);
        TK.label(p, C, String(v), x + bw / 2, Y(v) - 10, miss ? C.brand : C.ink, 11, bw);
        if (miss) { G.miss = { x: x + bw / 2, x0: x, x1: x + bw }; RK.knob(p, C, x + bw / 2, Y(v), C.brand); }
        x += bw;
      });
      const d = def(r, s.g), y = Y(d); p.stroke(C.coral); p.strokeWeight(2); p.drawingContext.setLineDash([6, 4]); p.line(b.x, y, b.x + b.w, y); p.drawingContext.setLineDash([]);
      TK.label(p, C, `definitiva ${r2(d)}`, b.x + b.w - 50, y - 10, C.coral, 10, 100);
      RK.strip(p, C, G.fb, `$${r.items.map(([, w, n]) => `${w / 100}\\cdot ${n ?? s.g}`).join(' + ')} = ${r2(d)}$`, { kicker: good ? 'llega justo a la meta' : `meta ${r.target}`, col: G.locked || good ? C.ok : C.brand, size: 14 });
    },
    // Arrastre relativo: 10 px por décima desde donde se tocó; un toque sin arrastrar sube o baja una décima.
    press(G, x, y) { const m = G.miss; if (!m || x < m.x0 - 6 || x > m.x1 + 6 || y < G.b.y - 20 || y > G.b.y + G.b.h + 10) return false; G.grab = { y0: y, g0: G.s.g, moved: false }; return true; },
    drag(G, x, y) { if (!G.grab) return false; if (Math.abs(y - G.grab.y0) > 4) G.grab.moved = true; game.set(G, G.grab.g0 * 10 + Math.round((G.grab.y0 - y) / 10)); return true; },
    release(G, x, y) { if (G.grab && !G.grab.moved) { const b = G.b, top = b.y + b.h - G.s.g / 5 * b.h; game.set(G, G.s.g * 10 + (y < top ? 1 : -1)); } G.grab = null; },
    demo: G => (G.miss ? { from: { x: G.miss.x, y: G.b.y + G.b.h - 10 }, to: { x: G.miss.x, y: G.b.y + G.b.h - 90 }, text: 'Sube la barra', ty: G.b.y + 10 } : null),
    peek: G => ({ b: G.b, miss: G.miss }),
  });
  game.set = (G, tenths) => { const g = Math.max(0, Math.min(50, Math.round(tenths))) / 10; if (g !== G.s.g || !G.touched[G.cur]) { G.s.g = g; G.touch(); } };
  return Object.assign(game, { answer: r => ({ g: need(r) }) });
})();
;
//#archivo js/games/cripto-letras.js
// Criptoaritmética (Preuniversitario, pu-ar-3; spec 2026-11-18-preuda-razonamiento-completo): cada letra es una cifra y letras
// distintas son cifras distintas. Cada letra tiene su rueda (se arrastra arriba o abajo para cambiar la cifra); la cuenta se
// reescribe en vivo con las cifras puestas y dice si se cumple. Un número no puede empezar en 0.
// params = { rounds: [{ letters: 'AB', show: 'AB + BA = 121', f(v) → bool, lead: 'A' }] }   (v: { letra: cifra })   state = { rounds: [{ d: [cifra por letra] }] }
GAMES['cripto-letras'] = (() => {
  const val = (r, d) => Object.fromEntries([...r.letters].map((l, i) => [l, d[i]]));
  const valid = (r, d) => new Set(d).size === d.length && [...(r.lead || '')].every(l => val(r, d)[l] !== 0) && !!r.f(val(r, d));
  const sols = r => { const n = r.letters.length, out = []; const rec = (d) => { if (d.length === n) { if (valid(r, d)) out.push(d.slice()); return; } for (let k = 0; k <= 9; k++) if (!d.includes(k)) { d.push(k); rec(d); d.pop(); } }; rec([]); return out; };
  let ok = (s, r) => valid(r, s.d);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ d: [...r.letters].map((_, i) => (i + 1) % 10) }),
    ok,
    solution: r => { const d = sols(r)[0]; return [...r.letters].map((l, i) => `${l} = ${d[i]}`).join(', '); },
    prompt: r => `Cada letra es una cifra distinta: ${r.show}`,
    foot: () => 'Arrastra cada rueda arriba o abajo',
    layout(G) { G.wy = 230; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { d: sols(r)[0] } : G.s, good = ok(s, r), v = val(r, s.d), n = r.letters.length, w = Math.min(70, (G.W - 30) / n);
      const shown = [...r.show].map(ch => (ch in v ? v[ch] : ch)).join('');
      TK.label(p, C, r.show, G.W / 2, 104, C.mute, 15, G.W - 30);
      TK.label(p, C, shown, G.W / 2, 140, good ? C.ok : C.ink, 22, G.W - 30);
      const dup = s.d.filter((x, i) => s.d.indexOf(x) !== i);
      G.wheels = [...r.letters].map((l, i) => {
        const x = (G.W - n * w) / 2 + (i + 0.5) * w, y = G.wy, bad = dup.includes(s.d[i]) || ((r.lead || '').includes(l) && s.d[i] === 0);
        p.stroke(bad ? C.bad : C.line); p.strokeWeight(bad ? 2 : 1); p.fill(RK.al(p, C.card, 220)); p.rect(x - w * 0.36, y - 46, w * 0.72, 92, 10);
        TK.label(p, C, String((s.d[i] + 9) % 10), x, y - 28, C.mute, 11, w * 0.6);
        TK.label(p, C, String(s.d[i]), x, y, C.ink, 22, w * 0.6);
        TK.label(p, C, String((s.d[i] + 1) % 10), x, y + 28, C.mute, 11, w * 0.6);
        TK.label(p, C, l, x, y - 62, C.brand, 15, w);
        return { x, y, w };
      });
      const eqOk = !!r.f(v);
      RK.strip(p, C, G.fb, VELO.on ? '$\\text{una cifra para cada letra}$' : good ? '$\\text{se cumple}$' : dup.length ? '$\\text{hay dos letras con la misma cifra}$' : eqOk ? '$\\text{revisa: ¿empieza en 0?}$' : '$\\text{la cuenta no se cumple}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const i = (G.wheels || []).findIndex(q => Math.abs(x - q.x) < q.w * 0.4 && Math.abs(y - q.y) < 52); if (i < 0) return false; G.grab = i; G.y0 = y; G.d0 = G.s.d[i]; return true; },
    drag(G, x, y) { if (G.grab < 0) return false; const d = ((G.d0 + Math.round((G.y0 - y) / 22)) % 10 + 10) % 10; if (d !== G.s.d[G.grab]) { G.s.d[G.grab] = d; G.touch(); } return true; },
    release(G, x, y) { if (G.grab >= 0 && Math.abs(y - G.y0) < 6) { const q = G.wheels[G.grab]; G.s.d[G.grab] = (G.s.d[G.grab] + (y < q.y ? 9 : 1)) % 10; G.touch(); } G.grab = -1; },
    demo: G => { const q = G.wheels?.[0]; return q ? { from: { x: q.x, y: q.y + 20 }, to: { x: q.x, y: q.y - 30 }, text: 'Arrastra la rueda', ty: q.y + 66 } : null; },
    peek: G => ({ wheels: G.wheels }),
  });
  return Object.assign(game, { answer: r => ({ d: sols(r)[0] }), solutions: r => sols(r) });
})();
;
//#archivo js/games/tablero-cifras.js
// El tablero de los números de dos cifras (Preuniversitario, pu-ar-3; spec 2026-11-18-preuda-razonamiento-completo): del 10 al
// 99, cada fila es una cifra de las decenas y cada columna una de las unidades: el número XY vale 10X + Y. Se toca un número y
// el juego revisa cada condición con él; hay que encontrar el único que las cumple todas.
// params = { rounds: [{ conds: [{ say, f(n) → bool }] }] }   state = { rounds: [{ n }] }
GAMES['tablero-cifras'] = (() => {
  const all = r => Array.from({ length: 90 }, (_, k) => k + 10).filter(n => r.conds.every(c => c.f(n)));
  let ok = (s, r) => s.n !== null && r.conds.every(c => c.f(s.n));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.6,
    init: () => ({ n: null }),
    answered: s => s.n !== null,
    ok,
    solution: r => `${all(r)[0]}`,
    prompt: () => 'Busca el número de dos cifras que cumple todo',
    foot: () => 'Toca un número para ponerlo a prueba',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { n: all(r)[0] } : G.s, good = ok(s, r), cs = Math.min(28, (G.W - 40) / 10), x0 = (G.W - 10 * cs) / 2 + 6, y0 = 96 + r.conds.length * 18;
      r.conds.forEach((c, i) => { const hit = s.n !== null && c.f(s.n); TK.label(p, C, `${s.n === null ? '·' : VELO.on ? '·' : hit ? '✓' : '✗'} ${c.say}`, G.W / 2, 92 + i * 18, s.n === null ? C.ink : hit && !VELO.on ? C.ok : C.bad, 11, G.W - 24); });
      for (let u = 0; u < 10; u++) TK.label(p, C, String(u), x0 + (u + 0.5) * cs, y0 + 6, C.coral, 9, cs);
      G.cells = [];
      for (let t = 1; t <= 9; t++) {
        TK.label(p, C, String(t), x0 - 10, y0 + 14 + (t - 0.5) * cs, C.sky, 9, 14);
        for (let u = 0; u < 10; u++) {
          const n = 10 * t + u, x = x0 + u * cs, y = y0 + 14 + (t - 1) * cs, on = s.n === n;
          p.stroke(RK.al(p, C.line, 140)); p.strokeWeight(1); p.fill(on ? (good ? C.ok : C.brand) : RK.al(p, C.card, 200)); p.rect(x, y, cs, cs, 3);
          TK.label(p, C, String(n), x + cs / 2, y + cs / 2, on ? inkOn(good ? C.ok : C.brand) : C.ink, 9, cs - 2);
          G.cells.push({ x, y, w: cs, h: cs, n });
        }
      }
      RK.strip(p, C, G.fb, s.n === null ? '$\\text{toca un número}$' : `$${s.n} = 10 \\cdot ${Math.floor(s.n / 10)} + ${s.n % 10}$`, { kicker: good ? 'cumple todas' : '', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const c = (G.cells || []).find(b => hitBox(b, x, y)); if (!c) return false; G.s.n = c.n; G.touch(); return true; },
    demo: G => { const c = G.cells?.[34]; return c ? { from: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, to: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, text: 'Toca un número', ty: G.cells.at(-1).y + 40 } : null; },
    peek: G => ({ cells: G.cells }),
  });
  return Object.assign(game, { answer: r => ({ n: all(r)[0] }), solutions: r => all(r) });
})();
;
//#archivo js/games/peor-caso-bolsa.js
// El peor caso (Preuniversitario, pu-ar-4; spec 2026-11-18-preuda-razonamiento-completo): en una bolsa hay bolas de colores y se
// sacan sin mirar. ¿Cuántas hay que sacar para estar SEGUROS de algo? Se desliza cuántas sacar y el juego las saca con la peor
// suerte posible (la que más retrasa lo pedido). Hay que hallar el menor número con el que, aun con esa mala suerte, se cumple.
// params = { rounds: [{ bag: [[color, cantidad]], kind: 'iguales' | 'color', k, color? }] }   state = { rounds: [{ n }] }
GAMES['peor-caso-bolsa'] = (() => {
  const total = r => r.bag.reduce((a, b) => a + b[1], 0);
  const worst = r => {
    const out = [];
    if (r.kind === 'iguales') { const left = r.bag.map(b => Math.min(b[1], r.k - 1)); let more = true; while (more) { more = false; r.bag.forEach((b, i) => { if (left[i] > 0) { out.push(b[0]); left[i]--; more = true; } }); } r.bag.forEach(b => { for (let j = Math.min(b[1], r.k - 1); j < b[1]; j++) out.push(b[0]); }); }
    else { r.bag.forEach(b => { if (b[0] !== r.color) for (let j = 0; j < b[1]; j++) out.push(b[0]); }); const c = r.bag.find(b => b[0] === r.color); for (let j = 0; j < c[1]; j++) out.push(r.color); }
    return out;
  };
  const meets = (r, drawn) => { const cnt = {}; drawn.forEach(c => (cnt[c] = (cnt[c] || 0) + 1)); return r.kind === 'iguales' ? Object.values(cnt).some(v => v >= r.k) : (cnt[r.color] || 0) >= r.k; };
  const need = r => { const w = worst(r); for (let n = 1; n <= w.length; n++) if (meets(r, w.slice(0, n))) return n; return null; };
  let ok = (s, r) => s.n === need(r);
  const NAME = { coral: 'rojas', sky: 'azules', mint: 'verdes', sun: 'amarillas', brand: 'moradas' };
  const ask = r => (r.kind === 'iguales' ? `¿Cuántas sacar para tener seguro ${r.k} del mismo color?` : `¿Cuántas sacar para tener seguro ${r.k} ${NAME[r.color]}?`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `${need(r)} bolas`,
    prompt: ask,
    foot: () => 'Desliza cuántas sacar; el juego saca con la peor suerte',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { n: need(r) } : G.s, good = ok(s, r), w = worst(r), T = total(r), per = Math.min(T, 10), d = Math.min(24, (G.W - 40) / per);
      TK.label(p, C, `En la bolsa: ${r.bag.map(([c, n]) => `${n} ${NAME[c]}`).join(', ')}`, G.W / 2, 96, C.ink, 11, G.W - 24);
      w.forEach((c, i) => {
        const x = (G.W - per * d) / 2 + (i % per + 0.5) * d, y = 130 + Math.floor(i / per) * d, out = i < s.n;
        p.stroke(C.ink); p.strokeWeight(out ? 1.5 : 0.6); p.fill(out ? C[c] : RK.al(p, C[c], 50)); p.circle(x, y, d * 0.8);
      });
      const m = meets(r, w.slice(0, s.n)), prev = s.n > 1 && meets(r, w.slice(0, s.n - 1));
      if (!VELO.on) TK.label(p, C, m ? (prev ? 'se cumple, pero con menos también' : 'aun con la peor suerte, se cumple') : 'con mala suerte, todavía no', G.W / 2, 130 + Math.ceil(T / per) * d + 10, m ? (prev ? C.coral : C.ok) : C.bad, 11, G.W - 24);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, T, s.n - 1, k => ((k + 1) % 5 === 0 || k === 0 ? String(k + 1) : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$\\text{sacar ${s.n}}$`, { kicker: good ? 'el menor número seguro' : '', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 3), y: G.tY }, text: 'Desliza cuántas sacar', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 30, G.W - 30, total(G.r)) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { answer: r => ({ n: need(r) }) });
})();
;
//#archivo js/games/reparto-extremo.js
// El reparto extremo (Preuniversitario, pu-ar-4; spec 2026-11-18-preuda-razonamiento-completo): se reparten dulces entre varios
// niños, cada uno con una cantidad DISTINTA y al menos 1. Se sube o se baja la columna de cada niño; el juego cuenta el total.
// Para el máximo de uno, los demás reciben lo mínimo posible; para el menor máximo, todo se reparte lo más parejo que se pueda.
// params = { rounds: [{ n, total, ask: 'max' | 'minmax' }] }   state = { rounds: [{ h: [cantidad por niño] }] }
GAMES['reparto-extremo'] = (() => {
  const target = r => { const base = r.n * (r.n - 1) / 2; if (r.ask === 'max') return r.total - base; let m = r.n; while (m * (m + 1) / 2 - (m - r.n) * (m - r.n + 1) / 2 < r.total) m++; return m; };
  const valid = (r, h) => h.every(v => v >= 1) && new Set(h).size === h.length && h.reduce((a, b) => a + b, 0) === r.total;
  let ok = (s, r) => valid(r, s.h) && Math.max(...s.h) === target(r);
  const answer = r => { const n = r.n; if (r.ask === 'max') return { h: [...Array.from({ length: n - 1 }, (_, i) => i + 1), target(r)] }; const m = target(r); const h = Array.from({ length: n }, (_, i) => m - i); let extra = h.reduce((a, b) => a + b, 0) - r.total; for (let i = n - 1; i >= 0 && extra > 0; i--) { const room = h[i] - (i === n - 1 ? 1 : h[i + 1] + 1); const t = Math.min(room, extra); h[i] -= t; extra -= t; } return { h }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ h: Array(r.n).fill(1) }),
    ok,
    solution: r => answer(r).h.join(', '),
    prompt: r => (r.ask === 'max' ? `${r.total} dulces, ${r.n} niños, todos distintos: ¿lo máximo de uno?` : `${r.total} dulces, ${r.n} niños, todos distintos: ¿el menor máximo?`),
    foot: () => 'Sube o baja la columna de cada niño',
    layout(G) { G.b = { x: 30, y: 110, w: G.W - 50, h: G.H - 240 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r), top = r.total, b = G.b;
      const Y = GRAF.axes(p, C, b, 0, top, Math.max(1, Math.ceil(top / 6)));
      const dup = s.h.filter((x, i) => s.h.indexOf(x) !== i);
      G.cols = GRAF.bars(p, C, b, s.h, s.h.map((_, i) => `niño ${i + 1}`), Y, { col: i => (dup.includes(s.h[i]) ? C.bad : good ? C.ok : C.sky) });
      G.cols.forEach((c, i) => { RK.knob(p, C, c.cx, c.top, C.brand); TK.label(p, C, String(s.h[i]), c.cx, c.top - 14, C.ink, 11, c.w); });
      const sum = s.h.reduce((a, c) => a + c, 0);
      RK.strip(p, C, G.fb, `$\\text{suma}\\ ${sum}\\ \\text{de}\\ ${r.total}\\ \\cdot\\ \\text{el mayor}\\ ${Math.max(...s.h)}$`, { kicker: dup.length ? 'hay dos iguales' : sum !== r.total ? (sum < r.total ? 'faltan dulces' : 'sobran dulces') : good ? (r.ask === 'max' ? 'lo máximo posible' : 'el menor máximo posible') : 'reparto válido, pero se puede mejorar', col: G.locked || good ? C.ok : C.brand, size: 14 });
    },
    press(G, x, y) { const i = GRAF.colAt(G.cols || [], x); if (i < 0 || y < G.b.y - 20 || y > G.b.y + G.b.h + 10) return false; G.grab = i; game.move(G, y); return true; },
    drag(G, x, y) { if (G.grab < 0) return false; game.move(G, y); return true; },
    release(G) { G.grab = -1; },
    demo: G => (G.cols ? { from: { x: G.cols[0].cx, y: G.cols[0].top }, to: { x: G.cols[0].cx, y: G.cols[0].top - 60 }, text: 'Sube la columna', ty: G.b.y + 10 } : null),
    peek: G => ({ b: G.b, cols: G.cols }),
  });
  game.move = (G, y) => { const r = G.r, b = G.b, v = Math.max(1, Math.min(r.total, Math.round((b.y + b.h - y) / b.h * r.total))); if (v !== G.s.h[G.grab] || !G.touched[G.cur]) { G.s.h[G.grab] = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/mezcla-precio.js
// La mezcla (Preuniversitario, pu-ec-2; spec 2026-11-18-preuda-razonamiento-completo): se mezclan dos productos de precios
// distintos para tener un total de kilos a un precio dado. Se desliza cuántos kilos van del primero (el resto es del segundo);
// el juego suma lo que cuesta cada montón y da el precio por kilo de la mezcla en una aguja.
// params = { rounds: [{ a: [nombre, precio], b: [nombre, precio], total, target, step }] }   state = { rounds: [{ ka }] }
GAMES['mezcla-precio'] = (() => {
  const price = (r, ka) => (ka * r.a[1] + (r.total - ka) * r.b[1]) / r.total;
  const need = r => { for (let k = 0; k <= r.total; k += r.step) if (Math.abs(price(r, k) - r.target) < 1e-9) return k; return null; };
  let ok = (s, r) => Math.abs(price(r, s.ka) - r.target) < 1e-9;
  const N = r => Math.round(r.total / r.step) + 1;
  const fm = v => Math.round(v).toLocaleString('es-CO');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ ka: need(r) === 0 ? r.step : 0 }),
    ok,
    solution: r => `${need(r)} kg de ${r.a[0]} y ${r.total - need(r)} kg de ${r.b[0]}`,
    prompt: r => `${r.total} kg de mezcla a ${fm(r.target)} el kilo: ¿cuánto de cada uno?`,
    foot: () => 'Desliza cuántos kilos van del primero',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { ka: need(r) } : G.s, good = ok(s, r), kb = r.total - s.ka, cx = [G.W * 0.25, G.W * 0.75], base = 230, u = Math.min(14, 120 / r.total * 2);
      [[r.a, s.ka, C.coral], [r.b, kb, C.sky]].forEach(([[name, pr], kg, col], i) => {
        const per = 5;
        for (let k = 0; k < kg; k++) { p.noStroke(); p.fill(col); p.rect(cx[i] - per * u / 2 + (k % per) * u, base - (Math.floor(k / per) + 1) * u, u - 1, u - 1, 2); }
        TK.label(p, C, `${name}: ${kg} kg`, cx[i], base + 14, C.ink, 11, G.W * 0.45);
        TK.label(p, C, `a ${fm(pr)} = ${fm(kg * pr)}`, cx[i], base + 30, C.mute, 9, G.W * 0.45);
      });
      const pm = price(r, s.ka), lo = Math.min(r.a[1], r.b[1]), hi = Math.max(r.a[1], r.b[1]), gx = x => 30 + (x - lo) / (hi - lo) * (G.W - 60), gy = 104;
      p.stroke(C.line); p.strokeWeight(3); p.line(30, gy, G.W - 30, gy);
      p.noStroke(); p.fill(C.coral); p.circle(gx(r.target), gy, 8);
      TK.label(p, C, `meta ${fm(r.target)}`, gx(r.target), gy - 12, C.coral, 9, 80);
      RK.knob(p, C, gx(pm), gy, good ? C.ok : C.brand);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N(r), s.ka / r.step, k => (k % 2 === 0 ? String(k * r.step) : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$\\tfrac{${fm(s.ka * r.a[1])} + ${fm(kb * r.b[1])}}{${r.total}} = ${fm(pm)}$`, { kicker: good ? 'precio justo' : 'precio por kilo de la mezcla', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.ka / G.r.step), y: G.tY }, to: { x: G.X(G.s.ka / G.r.step) + 60, y: G.tY }, text: 'Desliza los kilos', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const r = G.r, v = RK.pick(x, 30, G.W - 30, N(r)) * r.step; if (v !== G.s.ka || !G.touched[G.cur]) { G.s.ka = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ ka: need(r) }) });
})();
;
//#archivo js/games/alcancia-monedas.js
// La alcancía (Preuniversitario, pu-ec-2; spec 2026-11-18-preuda-razonamiento-completo): hay N monedas de dos valores y se sabe
// cuánto suman. Las monedas están en fila; se arrastra la divisoria: las de la izquierda son de un valor y las de la derecha
// del otro. El juego cuenta cuánto suman y lo compara con el total.
// params = { rounds: [{ n, v: [valor izq, valor der], total }] }   state = { rounds: [{ k }] }   (monedas del primer valor)
GAMES['alcancia-monedas'] = (() => {
  const sum = (r, k) => k * r.v[0] + (r.n - k) * r.v[1];
  const need = r => { for (let k = 0; k <= r.n; k++) if (sum(r, k) === r.total) return k; return null; };
  let ok = (s, r) => sum(r, s.k) === r.total;
  const fm = v => v.toLocaleString('es-CO');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ k: need(r) === 0 ? 1 : 0 }),
    ok,
    solution: r => `${need(r)} de ${fm(r.v[0])} y ${r.n - need(r)} de ${fm(r.v[1])}`,
    prompt: r => `${r.n} monedas de ${fm(r.v[0])} y ${fm(r.v[1])} suman ${fm(r.total)}. ¿Cuántas de cada una?`,
    foot: () => 'Arrastra la divisoria entre las monedas',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { k: need(r) } : G.s, good = ok(s, r), per = Math.min(r.n, 10), d = Math.min(28, (G.W - 40) / per), rows = Math.ceil(r.n / per), x0 = (G.W - per * d) / 2, y0 = 120;
      G.pos = [];
      for (let i = 0; i < r.n; i++) {
        const x = x0 + (i % per + 0.5) * d, y = y0 + Math.floor(i / per) * (d + 6), a = i < s.k, col = a ? C.sun : RK.al(p, C.line, 230);
        p.stroke(C.ink); p.strokeWeight(1); p.fill(col); p.circle(x, y, d * 0.86);
        TK.label(p, C, a ? String(r.v[0]) : String(r.v[1]), x, y, a ? inkOn(C.sun) : C.ink, 8, d * 0.8);
        G.pos.push({ x, y });
      }
      const at = i => (i < r.n ? G.pos[i] : { x: G.pos[r.n - 1].x + d, y: G.pos[r.n - 1].y }), q = s.k < r.n ? at(s.k) : at(r.n);
      G.div = { x: q.x - d / 2, y: q.y };
      p.stroke(C.brand); p.strokeWeight(3); p.line(G.div.x, q.y - d * 0.6, G.div.x, q.y + d * 0.6); RK.knob(p, C, G.div.x, q.y + d * 0.6 + 4, C.brand);
      const S = sum(r, s.k);
      TK.label(p, C, `${s.k} · ${fm(r.v[0])} + ${r.n - s.k} · ${fm(r.v[1])}`, G.W / 2, y0 + rows * (d + 6) + 18, C.ink, 12, G.W - 30);
      RK.strip(p, C, G.fb, `$\\text{suman ${fm(S)}}$`, { kicker: good ? 'justo el total' : S < r.total ? 'falta' : 'sobra', col: G.locked || good ? C.ok : C.brand, size: 17 });
      G.d = d;
    },
    press(G, x, y) { if (!G.pos || y < G.pos[0].y - 30 || y > G.pos.at(-1).y + 40) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => (G.div ? { from: G.div, to: { x: G.div.x + 3 * G.d, y: G.div.y }, text: 'Arrastra la divisoria', ty: G.div.y - 34 } : null),
    peek: G => ({ pos: G.pos }),
  });
  game.move = (G, x, y) => {
    const r = G.r; let best = 0, bd = 1e9;
    for (let k = 0; k <= r.n; k++) { const q = k < r.n ? G.pos[k] : { x: G.pos[r.n - 1].x + G.d, y: G.pos[r.n - 1].y }, dx = q.x - G.d / 2 - x, dy = q.y - y, dd = dx * dx + dy * dy * 4; if (dd < bd) { bd = dd; best = k; } }
    if (best !== G.s.k || !G.touched[G.cur]) { G.s.k = best; G.touch(); }
  };
  return Object.assign(game, { answer: r => ({ k: need(r) }) });
})();
;
//#archivo js/games/intervalo-solucion.js
// La solución de una desigualdad (Preuniversitario, pu-ec-3; spec 2026-11-18-preuda-razonamiento-completo): en la recta se
// arrastra el punto frontera, se toca el punto para dejarlo abierto o cerrado (si entra o no) y se toca un lado de la recta
// para pintar hacia dónde van las soluciones. El juego prueba en vivo un número del lado pintado en la desigualdad original.
// params = { rounds: [{ tex, f(x) → bool, lo, hi }] }   (la solución es un rayo con frontera entera)
// state = { rounds: [{ b, closed, dir }] }   (dir: −1 izquierda, 1 derecha, 0 sin pintar)
GAMES['intervalo-solucion'] = (() => {
  const need = r => { for (let b = r.lo; b <= r.hi; b++) { const L = r.f(b - 0.5), R = r.f(b + 0.5); if (L !== R) return { b, closed: !!r.f(b), dir: R ? 1 : -1 }; } return null; };
  let ok = (s, r) => { const n = need(r); return s.b === n.b && s.closed === n.closed && s.dir === n.dir; };
  const sym = s => (s.dir > 0 ? (s.closed ? '\\ge' : '>') : (s.closed ? '\\le' : '<'));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ b: need(r).b === 0 ? 1 : 0, closed: false, dir: 0 }),
    answered: s => s.dir !== 0,
    ok,
    solution: r => { const n = need(r); return `$x ${sym(n)} ${n.b}$`; },
    prompt: r => `Pinta la solución de $${r.tex}$`,
    foot: () => 'Arrastra la frontera, toca el punto y toca el lado que va',
    layout(G) { G.ax = { x0: 24, x1: G.W - 24, y: 190 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? need(r) : G.s, good = ok(s, r), ax = G.ax, X = v => ax.x0 + (v - r.lo) / (r.hi - r.lo) * (ax.x1 - ax.x0);
      G.X = X;
      if (s.dir) { p.stroke(good ? C.ok : C.brand); p.strokeWeight(6); p.line(X(s.b), ax.y, s.dir > 0 ? ax.x1 : ax.x0, ax.y); }
      p.stroke(C.ink); p.strokeWeight(1.5); p.line(ax.x0, ax.y, ax.x1, ax.y);
      for (let v = r.lo; v <= r.hi; v++) { p.strokeWeight(1); p.line(X(v), ax.y - 4, X(v), ax.y + 4); TK.label(p, C, String(v), X(v), ax.y + 16, C.mute, 8, 20); }
      p.stroke(good ? C.ok : C.brand); p.strokeWeight(2.5); p.fill(s.closed ? (good ? C.ok : C.brand) : C.bg); p.circle(X(s.b), ax.y, 16);
      RK.knob(p, C, X(s.b), ax.y - 30, C.brand);
      if (s.dir) {
        const t = s.b + s.dir * 2, val = r.f(t);
        TK.label(p, C, `prueba con x = ${t}: ${val ? 'cumple' : 'no cumple'}`, G.W / 2, ax.y + 46, VELO.on ? C.ink : val ? C.ok : C.bad, 11, G.W - 30);
        const e = r.f(s.b); TK.label(p, C, `y con x = ${s.b}: ${e ? 'cumple' : 'no cumple'}`, G.W / 2, ax.y + 64, VELO.on ? C.ink : e === s.closed ? C.ok : C.bad, 11, G.W - 30);
      }
      RK.strip(p, C, G.fb, s.dir ? `$x ${sym(s)} ${s.b}$` : '$\\text{toca un lado de la recta}$', { col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) {
      const ax = G.ax, bx = G.X(G.s.b);
      if (Math.hypot(x - bx, y - (ax.y - 30)) < 18) { G.grab = true; return true; }
      if (Math.hypot(x - bx, y - ax.y) < 14) { G.s.closed = !G.s.closed; G.touch(); return true; }
      if (Math.abs(y - ax.y) < 26 && x > ax.x0 - 10 && x < ax.x1 + 10) { G.s.dir = x > bx ? 1 : -1; G.touch(); return true; }
      return false;
    },
    drag(G, x) { if (!G.grab) return false; const r = G.r, ax = G.ax, b = Math.max(r.lo, Math.min(r.hi, Math.round(r.lo + (x - ax.x0) / (ax.x1 - ax.x0) * (r.hi - r.lo)))); if (b !== G.s.b) { G.s.b = b; G.touch(); } return true; },
    release(G) { G.grab = false; },
    demo: G => { const bx = G.X ? G.X(G.s.b) : G.W / 2; return { from: { x: bx, y: G.ax.y - 30 }, to: { x: bx + 60, y: G.ax.y - 30 }, text: 'Arrastra la frontera', ty: G.ax.y - 60 }; },
    peek: G => ({ ax: G.ax }),
  });
  return Object.assign(game, { answer: need });
})();
;
//#archivo js/games/encuesta-tres.js
// La encuesta de tres círculos (Preuniversitario, pu-cj-1 y pu-cj-2; spec 2026-11-18-preuda-razonamiento-completo): un Venn de
// tres conjuntos con sus 8 zonas. Cada zona tiene su número: se arrastra arriba o abajo sobre la zona para cambiarlo. Al lado
// están los datos de la encuesta (cuántos en A, en A y B, en los tres…) y el juego suma las zonas en vivo para cada dato. Se
// llena del centro hacia afuera.
// params = { rounds: [{ labels: [A, B, C], z: { a, b, c, ab, ac, bc, abc, none } }] }   (z: cuántos hay SOLO en cada zona)
// state = { rounds: [{ v: { a, b, c, ab, ac, bc, abc, none } }] }
GAMES['encuesta-tres'] = (() => {
  const KEYS = ['abc', 'ab', 'ac', 'bc', 'a', 'b', 'c', 'none'];
  const MASK = { a: 1, b: 2, c: 4, ab: 3, ac: 5, bc: 6, abc: 7, none: 0 };
  const data = (r, v) => {
    const inA = k => MASK[k] & 1, inB = k => MASK[k] & 2, inC = k => MASK[k] & 4, S = f => KEYS.filter(f).reduce((t, k) => t + v[k], 0);
    const [A, B, Cn] = r.labels, sh = t => (t.length > 5 ? t.slice(0, 4) + '.' : t);   // rótulos cortos: caben dos columnas a 300 px
    return [
      ['en los 3', v.abc], [`${sh(A)} y ${sh(B)}`, S(k => inA(k) && inB(k))], [`${sh(A)} y ${sh(Cn)}`, S(k => inA(k) && inC(k))], [`${sh(B)} y ${sh(Cn)}`, S(k => inB(k) && inC(k))],
      [A, S(inA)], [B, S(inB)], [Cn, S(inC)], ['total', S(() => true)],
    ];
  };
  let ok = (s, r) => KEYS.every(k => s.v[k] === r.z[k]);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.45,
    init: () => ({ v: Object.fromEntries(KEYS.map(k => [k, 0])) }),
    answered: s => KEYS.some(k => s.v[k] > 0),
    ok,
    solution: r => KEYS.map(k => `${k === 'none' ? 'ninguno' : k.toUpperCase()}: ${r.z[k]}`).join(', '),
    prompt: () => 'Llena el diagrama con la encuesta, del centro hacia afuera',
    foot: () => 'Arrastra arriba o abajo sobre una zona para cambiar su número',
    layout(G) {
      const W = G.W, cx = W / 2, cy = 200, d = Math.min(W * 0.13, 46), R = d * 1.75;
      G.c = [[cx - d, cy - d * 0.55], [cx + d, cy - d * 0.55], [cx, cy + d * 0.95]]; G.R = R; G.box = { x: 12, y: cy - R - d * 0.6 - 10, w: W - 24, h: 2 * R + d * 1.6 + 30 };
      const acc = {}; for (let x = G.box.x; x < G.box.x + G.box.w; x += 4) for (let y = G.box.y; y < G.box.y + G.box.h; y += 4) { let m = 0; G.c.forEach(([a, b], i) => { if ((x - a) ** 2 + (y - b) ** 2 < R * R) m |= 1 << i; }); (acc[m] = acc[m] || []).push([x, y]); }
      G.cent = {}; KEYS.forEach(k => { const pts = acc[MASK[k]] || [[G.box.x + 20, G.box.y + 16]]; G.cent[k] = k === 'none' ? [G.box.x + 30, G.box.y + G.box.h - 18] : [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length]; });
      G.fb = { x: 12, y: G.H - 66, w: W - 24, h: 44 };
    },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: r.z } : G.s, good = ok(s, r), cols = [C.sky, C.coral, C.mint];
      p.stroke(C.line); p.strokeWeight(1); p.noFill(); p.rect(G.box.x, G.box.y, G.box.w, G.box.h, 10);
      G.c.forEach(([x, y], i) => { p.stroke(cols[i]); p.strokeWeight(2); p.fill(RK.al(p, cols[i], 30)); p.circle(x, y, 2 * G.R); });
      TK.label(p, C, r.labels[0], G.c[0][0] - G.R * 0.7, G.c[0][1] - G.R * 0.85, cols[0], 10, 80);
      TK.label(p, C, r.labels[1], G.c[1][0] + G.R * 0.7, G.c[1][1] - G.R * 0.85, cols[1], 10, 80);
      TK.label(p, C, r.labels[2], G.c[2][0] + G.R * 0.95, G.c[2][1] + G.R * 0.8, cols[2], 10, 80);
      KEYS.forEach(k => { const [x, y] = G.cent[k], hit = s.v[k] === r.z[k]; p.noStroke(); p.fill(RK.al(p, C.card, 230)); p.rect(x - 14, y - 11, 28, 22, 6); TK.label(p, C, String(s.v[k]), x, y, G.grab?.k === k ? C.brand : good && hit && !VELO.on ? C.ok : C.ink, 13, 26); });
      TK.label(p, C, 'ninguno', G.cent.none[0], G.cent.none[1] - 20, C.mute, 9, 60);
      const want = data(r, r.z), now = data(r, s.v), y0 = G.box.y + G.box.h + 12, colW = (G.W - 24) / 2;
      want.forEach(([lab, n], i) => { const hit = now[i][1] === n, x = 12 + (i % 2) * colW + colW / 2, y = y0 + Math.floor(i / 2) * 15; TK.label(p, C, `${VELO.on ? '·' : hit ? '✓' : '·'} ${lab}: ${n} (van ${now[i][1]})`, x, y, hit && !VELO.on ? C.ok : C.ink, 9, colW - 4); });
      RK.strip(p, C, G.fb, VELO.on ? '$\\text{una cuenta para cada zona}$' : good ? '$\\text{el diagrama cuadra con la encuesta}$' : `$\\text{${want.filter((w, i) => now[i][1] === w[1]).length} de ${want.length} datos}$`, { col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const k = KEYS.find(q => Math.abs(x - G.cent[q][0]) < 22 && Math.abs(y - G.cent[q][1]) < 18); if (!k) return false; G.grab = { k, y0: y, v0: G.s.v[k] }; return true; },
    drag(G, x, y) { if (!G.grab) return false; const v = Math.max(0, Math.min(60, G.grab.v0 + Math.round((G.grab.y0 - y) / 12))); if (v !== G.s.v[G.grab.k]) { G.s.v[G.grab.k] = v; G.touch(); } return true; },
    release(G, x, y) { if (G.grab && Math.abs(y - G.grab.y0) < 5) { G.s.v[G.grab.k] += 1; G.touch(); } G.grab = null; },
    demo: G => { const [x, y] = G.cent.abc; return { from: { x, y: y + 20 }, to: { x, y: y - 40 }, text: 'Arrastra hacia arriba', ty: G.box.y + 14 }; },
    peek: G => ({ cent: G.cent }),
  });
  return Object.assign(game, { answer: r => ({ v: { ...r.z } }) });
})();
;
//#archivo js/games/solapa-barras.js
// Las barras que se solapan (Preuniversitario, pu-cj-2; spec 2026-11-18-preuda-razonamiento-completo): en una encuesta de un
// total de personas, los de A son una barra y los de B otra. Se arrastra la barra de B: lo que se monta sobre A son los que
// están en los dos. El juego cuenta la unión (lo que cubren las dos) y los de ninguno (lo que queda sin cubrir), y los compara
// con el dato que da la encuesta.
// params = { rounds: [{ labels: [A, B], total, a, b, none }] }   state = { rounds: [{ s }] }   (inicio de la barra de B)
GAMES['solapa-barras'] = (() => {
  const both = (r, s) => Math.max(0, Math.min(r.a, s + r.b) - s);
  const none = (r, s) => r.total - (r.a + r.b - both(r, s));
  const need = r => { for (let s = 0; s <= r.total - r.b; s++) if (none(r, s) === r.none) return s; return null; };
  let ok = (s, r) => none(r, s.s) === r.none;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ s: need(r) === r.total - r.b ? 0 : r.total - r.b }),
    ok,
    solution: r => `los dos: ${both(r, need(r))}`,
    prompt: r => `De ${r.total}: ${r.a} ${r.labels[0]}, ${r.b} ${r.labels[1]}, ${r.none} ninguno. ¿Cuántos los dos?`,
    foot: () => 'Arrastra la barra de abajo',
    layout(G) { G.x0 = 20; G.x1 = G.W - 20; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { s: need(r) } : G.s, good = ok(s, r), u = (G.x1 - G.x0) / r.total, X = v => G.x0 + v * u;
      p.stroke(C.line); p.strokeWeight(1); p.noFill(); p.rect(G.x0, 110, G.x1 - G.x0, 110, 8);
      TK.label(p, C, `total ${r.total}`, G.W / 2, 100, C.mute, 10, 120);
      const bo = both(r, s.s), un = r.a + r.b - bo;
      if (bo > 0) { p.noStroke(); p.fill(RK.al(p, C.brand, 70)); p.quad(X(s.s), 120, X(s.s + bo), 120, X(s.s + bo), 208, X(s.s), 208); }
      p.noStroke(); p.fill(RK.al(p, C.sky, 200)); p.rect(X(0), 126, r.a * u, 30, 5);
      p.fill(RK.al(p, C.coral, 200)); p.rect(X(s.s), 172, r.b * u, 30, 5);
      TK.label(p, C, `${r.labels[0]} ${r.a}`, X(r.a / 2), 141, inkOn(C.sky), 10, r.a * u);
      TK.label(p, C, `${r.labels[1]} ${r.b}`, X(s.s + r.b / 2), 187, inkOn(C.coral), 10, r.b * u);
      p.stroke(C.ink); p.strokeWeight(1.2); p.line(X(un), 112, X(un), 218);
      TK.label(p, C, `los dos: ${bo}`, X(s.s + bo / 2), 236, C.brand, 10, 90);
      TK.label(p, C, `ninguno: ${r.total - un}`, X((un + r.total) / 2), 254, good ? C.ok : C.ink, 10, Math.max(80, (r.total - un) * u));
      G.bx = X(s.s + r.b / 2); G.u = u;
      RK.strip(p, C, G.fb, `$${r.a} + ${r.b} - ${bo} = ${un}$`, { kicker: good ? `y ${r.total - un} en ninguno: cuadra` : `unión ${un}; ninguno ${r.total - un}`, col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (y < 166 || y > 208) return false; G.grab = { dx: x - G.bx }; return true; },
    drag(G, x) { if (!G.grab) return false; const r = G.r, s = Math.max(0, Math.min(r.total - r.b, Math.round((x - G.grab.dx - G.x0) / G.u - r.b / 2))); if (s !== G.s.s) { G.s.s = s; G.touch(); } return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.bx, y: 187 }, to: { x: G.bx - 60, y: 187 }, text: 'Arrastra la barra', ty: 272 }),
    peek: G => ({ bx: G.bx }),
  });
  return Object.assign(game, { answer: r => ({ s: need(r) }) });
})();
;
//#archivo js/games/arbol-factores.js
// El árbol de factores (Preuniversitario, pu-nu-1 y pu-nu-2; spec 2026-11-18-preuda-razonamiento-completo): un número arriba.
// Se arrastra un primo de la bandeja sobre una hoja del árbol: si la divide, la hoja se abre en dos ramas (el primo y lo que
// queda); si no, no pasa nada. Cuando todas las hojas son primos, el juego escribe la descomposición con exponentes.
// params = { rounds: [{ n }] }   state = { rounds: [{ splits: [[índice de hoja, primo]] }] }
GAMES['arbol-factores'] = (() => {
  const PR = [2, 3, 5, 7, 11];
  const isP = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  // El árbol se guarda como lista de nodos { v, kids, depth }; las hojas en orden de izquierda a derecha.
  const build = (r, splits) => {
    const nodes = [{ v: r.n, kids: null, depth: 0 }];
    const leaves = () => { const out = []; const walk = i => { const nd = nodes[i]; if (!nd.kids) out.push(i); else nd.kids.forEach(walk); }; walk(0); return out; };
    splits.forEach(([li, pr]) => { const L = leaves(), i = L[li]; if (i === undefined) return; const nd = nodes[i]; if (nd.v % pr || nd.v === pr) return; nodes.push({ v: pr, kids: null, depth: nd.depth + 1 }, { v: nd.v / pr, kids: null, depth: nd.depth + 1 }); nd.kids = [nodes.length - 2, nodes.length - 1]; });
    return { nodes, leaves: leaves() };
  };
  let ok = (s, r) => build(r, s.splits).leaves.every(i => isP(build(r, s.splits).nodes[i].v));
  const answer = r => { const splits = []; let li = 0, v = r.n; while (!isP(v)) { const pr = PR.find(q => v % q === 0) || v; splits.push([li, pr]); li += 1; v /= pr; } return { splits }; };
  const fact = n => { const f = {}; let v = n; for (let d = 2; v > 1; d++) while (v % d === 0) { f[d] = (f[d] || 0) + 1; v /= d; } return Object.entries(f).map(([b, e]) => (e > 1 ? `${b}^{${e}}` : b)).join(' \\cdot '); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: () => ({ splits: [] }),
    answered: s => s.splits.length > 0,
    ok,
    solution: r => `$${r.n} = ${fact(r.n)}$`,
    prompt: r => `Descompón ${r.n} en primos`,
    foot: () => 'Arrastra un primo sobre una hoja que divida',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r), T = build(r, s.splits), top = 104, dy = Math.min(42, (G.H - 250) / Math.max(1, ...T.nodes.map(q => q.depth)));
      const pos = {}; let col = 0; const nLeaves = T.leaves.length, cw = (G.W - 40) / Math.max(nLeaves, 1);
      const place = i => { const nd = T.nodes[i]; if (!nd.kids) { pos[i] = { x: 20 + (col + 0.5) * cw, y: top + nd.depth * dy }; col++; } else { nd.kids.forEach(place); pos[i] = { x: (pos[nd.kids[0]].x + pos[nd.kids[1]].x) / 2, y: top + nd.depth * dy }; } };
      place(0);
      T.nodes.forEach((nd, i) => { if (nd.kids) nd.kids.forEach(k => { p.stroke(C.line); p.strokeWeight(1.5); p.line(pos[i].x, pos[i].y, pos[k].x, pos[k].y); }); });
      G.leafBoxes = [];
      T.nodes.forEach((nd, i) => {
        const q = pos[i], leaf = !nd.kids, pr = !VELO.on && leaf && isP(nd.v);
        p.stroke(pr ? C.ok : C.line); p.strokeWeight(pr ? 2 : 1); p.fill(leaf ? (pr ? RK.al(p, C.ok, 70) : RK.al(p, C.card, 230)) : RK.al(p, C.line, 60)); p.circle(q.x, q.y, 34);
        TK.label(p, C, String(nd.v), q.x, q.y, C.ink, 12, 32);
        if (leaf) G.leafBoxes.push({ x: q.x, y: q.y, li: T.leaves.indexOf(i), v: nd.v });
      });
      const tw = (G.W - 40) / PR.length; G.tray = PR.map((v, i) => ({ x: 20 + i * tw + 4, y: G.H - 120, w: tw - 8, h: 36, v }));
      G.tray.forEach(b => RK.chip(p, C, b, String(b.v), { on: false, size: 14 }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 20, y: G.drag.y - 18, w: 40, h: 36 }, String(G.drag.v), { on: true, col: C.brand, size: 14 });
      const leavesTxt = T.leaves.map(i => T.nodes[i].v).sort((a, b) => a - b).join(' \\cdot ');
      RK.strip(p, C, G.fb, good ? `$${r.n} = ${fact(r.n)}$` : `$${r.n} = ${leavesTxt}$`, { kicker: good ? 'todas las hojas son primos' : '', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const t = (G.tray || []).find(b => hitBox(b, x, y)); if (!t) return false; G.drag = { v: t.v, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      if (!G.drag) return; const l = (G.leafBoxes || []).find(q => Math.hypot(x - q.x, y - q.y) < 26);
      if (l && l.v % G.drag.v === 0 && l.v !== G.drag.v) { G.s.splits.push([l.li, G.drag.v]); G.touch(); }
      G.drag = null;
    },
    demo: G => { const t = G.tray?.[0], l = G.leafBoxes?.[0]; return t && l ? { from: { x: t.x + t.w / 2, y: t.y + 18 }, to: l, text: 'Arrastra un primo', ty: t.y - 20 } : null; },
    peek: G => ({ tray: G.tray, leaves: G.leafBoxes }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/cifra-faltante.js
// La cifra que falta (Preuniversitario, pu-nu-1; spec 2026-11-18-preuda-razonamiento-completo): a un número le falta una cifra
// y tiene que ser divisible por algo. Se arrastra la rueda de la cifra; el juego aplica el criterio en vivo (la suma de cifras
// para 3 y 9, las dos últimas para 4, la suma alternada para 11) y dice si ya es divisible.
// params = { rounds: [{ tpl: '4_72', by: 3 | 4 | 9 | 11 | 6 }] }   state = { rounds: [{ d }] }   (cualquier cifra que cumpla vale)
GAMES['cifra-faltante'] = (() => {
  const num = (r, d) => +r.tpl.replace('_', d);
  let ok = (s, r) => s.d !== null && num(r, s.d) % r.by === 0;
  const first = r => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find(d => num(r, d) % r.by === 0);
  const test = (r, d) => {
    const ds = String(num(r, d)).split('').map(Number), sum = ds.reduce((a, b) => a + b, 0);
    if (r.by === 3 || r.by === 9) return `suma de cifras: ${ds.join(' + ')} = ${sum}`;
    if (r.by === 4) return `dos últimas cifras: ${ds.slice(-2).join('')}`;
    if (r.by === 11) { const alt = ds.reduce((a, b, i) => a + (i % 2 ? -b : b), 0); return `suma alternada: ${ds.map((b, i) => (i ? (i % 2 ? '− ' : '+ ') : '') + b).join(' ')} = ${alt}`; }
    return `par: ${ds.at(-1) % 2 === 0 ? 'sí' : 'no'} · suma de cifras ${sum}`;
  };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ d: num(r, 0) % r.by === 0 ? 1 : 0 }),
    ok,
    solution: r => `con ${first(r)}: ${num(r, first(r))}`,
    prompt: r => `¿Qué cifra va en el hueco de ${r.tpl.replace('_', '□')} para que sea divisible por ${r.by}?`,
    foot: () => 'Arrastra la rueda arriba o abajo',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { d: first(r) } : G.s, good = ok(s, r), chars = [...r.tpl], cw = Math.min(46, (G.W - 40) / chars.length), x0 = (G.W - chars.length * cw) / 2, y = 170;
      chars.forEach((ch, i) => {
        const x = x0 + (i + 0.5) * cw, gap = ch === '_';
        p.stroke(gap ? (good ? C.ok : C.brand) : C.line); p.strokeWeight(gap ? 2 : 1); p.fill(RK.al(p, C.card, 230)); p.rect(x - cw * 0.42, y - 30, cw * 0.84, 60, 8);
        if (gap) { TK.label(p, C, String((s.d + 9) % 10), x, y - 44, C.mute, 10, cw); TK.label(p, C, String((s.d + 1) % 10), x, y + 44, C.mute, 10, cw); G.wheel = { x, y, w: cw }; }
        TK.label(p, C, gap ? String(s.d) : ch, x, y, gap ? C.brand : C.ink, 22, cw * 0.8);
      });
      TK.label(p, C, test(r, s.d), G.W / 2, 246, C.ink, 11, G.W - 24);
      RK.strip(p, C, G.fb, `$${num(r, s.d)} \\div ${r.by} = ${Math.floor(num(r, s.d) / r.by)}\\ \\text{residuo}\\ ${num(r, s.d) % r.by}$`, { kicker: good ? 'divisible' : 'aún no es divisible', col: G.locked || good ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const w = G.wheel; if (!w || Math.abs(x - w.x) > w.w / 2 + 6 || Math.abs(y - w.y) > 56) return false; G.grab = true; G.y0 = y; G.d0 = G.s.d; return true; },
    drag(G, x, y) { if (!G.grab) return false; const d = ((G.d0 + Math.round((G.y0 - y) / 20)) % 10 + 10) % 10; if (d !== G.s.d) { G.s.d = d; G.touch(); } return true; },
    release(G, x, y) { if (G.grab && Math.abs(y - G.y0) < 5) { G.s.d = (G.s.d + (y < G.wheel.y ? 9 : 1)) % 10; G.touch(); } G.grab = false; },
    demo: G => (G.wheel ? { from: { x: G.wheel.x, y: G.wheel.y + 20 }, to: { x: G.wheel.x, y: G.wheel.y - 30 }, text: 'Arrastra la rueda', ty: G.wheel.y - 74 } : null),
    peek: G => ({ wheel: G.wheel }),
  });
  return Object.assign(game, { answer: r => ({ d: first(r) }) });
})();
;
//#archivo js/games/ritmos-mcm.js
// Los ritmos que coinciden (Preuniversitario, pu-nu-2; spec 2026-11-18-preuda-razonamiento-completo): dos cosas que se repiten
// (un bus cada a minutos, otro cada b) son dos filas de marcas en una línea de tiempo. Se arrastra el marcador por la línea;
// el juego dice si en ese momento hay marca en cada fila. La primera vez que coinciden después de 0 es el MCM.
// params = { rounds: [{ a, b, max, labels? }] }   state = { rounds: [{ t }] }
GAMES['ritmos-mcm'] = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), lcm = (a, b) => a / gcd(a, b) * b;
  let ok = (s, r) => s.t === lcm(r.a, r.b);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ t: r.a }),
    ok,
    solution: r => `a los ${lcm(r.a, r.b)}`,
    prompt: r => `Uno cada ${r.a} y otro cada ${r.b}. ¿Cuándo coinciden otra vez?`,
    foot: () => 'Arrastra el marcador por la línea de tiempo',
    layout(G) { G.x0 = 24; G.x1 = G.W - 24; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { t: lcm(r.a, r.b) } : G.s, good = ok(s, r), X = t => G.x0 + t / r.max * (G.x1 - G.x0), labs = r.labels || ['A', 'B'];
      [[r.a, 130, C.sky, labs[0]], [r.b, 190, C.coral, labs[1]]].forEach(([k, y, col, lab]) => {
        p.stroke(C.line); p.strokeWeight(1); p.line(G.x0, y, G.x1, y);
        for (let t = 0; t <= r.max; t += k) { p.noStroke(); p.fill(col); p.circle(X(t), y, 10); }
        TK.label(p, C, `${lab}: cada ${k}`, G.x0 + 50, y - 16, col, 10, 110);
      });
      for (let t = 0; t <= r.max; t += Math.max(1, Math.round(r.max / 10))) TK.label(p, C, String(t), X(t), 226, C.mute, 8, 24);
      const onA = s.t % r.a === 0, onB = s.t % r.b === 0, x = X(s.t);
      p.stroke(good ? C.ok : C.brand); p.strokeWeight(2); p.line(x, 112, x, 208); RK.knob(p, C, x, 244, C.brand);
      TK.label(p, C, `t = ${s.t}`, x, 262, C.brand, 11, 60);
      RK.strip(p, C, G.fb, `$\\text{${labs[0]}: ${onA ? 'sí' : 'no'} · ${labs[1]}: ${onB ? 'sí' : 'no'}}$`, { kicker: good ? 'la primera vez que coinciden' : onA && onB ? 'coinciden, pero ¿es la primera vez?' : '', col: G.locked || good ? C.ok : C.brand, size: 15 });
      G.X = X;
    },
    press(G, x, y) { if (y < 100 || y > 270) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.t), y: 244 }, to: { x: G.X(G.s.t) + 70, y: 244 }, text: 'Arrastra el marcador', ty: 286 }),
    peek: G => ({ x0: G.x0, x1: G.x1 }),
  });
  game.move = (G, x) => { const r = G.r, t = Math.max(1, Math.min(r.max, Math.round((x - G.x0) / (G.x1 - G.x0) * r.max))); if (t !== G.s.t || !G.touched[G.cur]) { G.s.t = t; G.touch(); } };
  return Object.assign(game, { answer: r => ({ t: lcm(r.a, r.b) }) });
})();
;
//#archivo js/games/corta-mcd.js
// Baldosas sin cortar (Preuniversitario, pu-nu-2; spec 2026-11-18-preuda-razonamiento-completo): un piso de a × b se cubre con
// baldosas cuadradas iguales, sin cortar ninguna. Se arrastra el tamaño de la baldosa; el juego la repite por el piso y pinta
// de rojo lo que sobra si no cabe justo. La baldosa más grande que cubre sin sobrar mide el MCD.
// params = { rounds: [{ a, b }] }   state = { rounds: [{ k }] }   (lado de la baldosa, de 1 a min(a, b))
GAMES['corta-mcd'] = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  let ok = (s, r) => s.k === gcd(r.a, r.b);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ k: 1 }),
    ok,
    solution: r => `baldosas de ${gcd(r.a, r.b)}: ${(r.a / gcd(r.a, r.b)) * (r.b / gcd(r.a, r.b))} baldosas`,
    prompt: r => `Piso de ${r.a} × ${r.b}: la baldosa cuadrada más grande sin cortar`,
    foot: () => 'Desliza el tamaño de la baldosa',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { k: gcd(r.a, r.b) } : G.s, good = ok(s, r), u = Math.min((G.W - 40) / r.a, (G.tY - 150) / r.b), x0 = (G.W - r.a * u) / 2, y0 = 100, k = s.k;
      const fx = Math.floor(r.a / k), fy = Math.floor(r.b / k), fits = r.a % k === 0 && r.b % k === 0;
      p.noStroke(); p.fill(RK.al(p, C.bad, 80)); p.rect(x0, y0, r.a * u, r.b * u, 4);
      for (let i = 0; i < fx; i++) for (let j = 0; j < fy; j++) { p.stroke(C.ink); p.strokeWeight(1); p.fill(RK.al(p, good ? C.ok : (i + j) % 2 ? C.sky : C.mint, 170)); p.rect(x0 + i * k * u, y0 + j * k * u, k * u, k * u); }
      p.noFill(); p.stroke(C.ink); p.strokeWeight(2); p.rect(x0, y0, r.a * u, r.b * u, 4);
      TK.label(p, C, String(r.a), x0 + r.a * u / 2, y0 - 10, C.mute, 10, 40); TK.label(p, C, String(r.b), x0 - 12, y0 + r.b * u / 2, C.mute, 10, 20);
      const mx = Math.min(r.a, r.b);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, mx, k - 1, i => ((i + 1) % Math.ceil(mx / 8) === 0 || i === 0 ? String(i + 1) : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$\\text{baldosa de ${k}}$`, { kicker: fits ? (good ? 'la más grande que cabe justo' : `cabe justo: ${fx * fy} baldosas; ¿y más grande?`) : 'sobra piso (en rojo)', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 28) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k - 1), y: G.tY }, to: { x: G.X(G.s.k - 1) + 60, y: G.tY }, text: 'Desliza el tamaño', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const r = G.r, k = RK.pick(x, 30, G.W - 30, Math.min(r.a, r.b)) + 1; if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { answer: r => ({ k: gcd(r.a, r.b) }) });
})();
;
//#archivo js/games/tabla-dados.js
// La tabla de dos dados (Preuniversitario, pu-pb-1 y pu-pb-2; spec 2026-11-18-preuda-razonamiento-completo): los 36 resultados
// de lanzar dos dados en una tabla de 6 × 6 (fila: primer dado, columna: segundo). Se tocan las casillas donde pasa el suceso
// pedido; el juego cuenta las marcadas y escribe la probabilidad como fracción simplificada.
// params = { rounds: [{ say, f(a, b) → bool }] }   state = { rounds: [{ m: [36 marcas] }] }
GAMES['tabla-dados'] = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const need = r => Array.from({ length: 36 }, (_, k) => !!r.f(Math.floor(k / 6) + 1, k % 6 + 1));
  let ok = (s, r) => need(r).every((v, k) => s.m[k] === v);
  const frac = k => { const g = gcd(k, 36) || 1; return k ? `\\tfrac{${k / g}}{${36 / g}}` : '0'; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ m: Array(36).fill(false) }),
    answered: s => s.m.some(Boolean),
    ok,
    solution: r => { const k = need(r).filter(Boolean).length; return `${k} de 36: $${frac(k)}$`; },
    prompt: r => `Dos dados: marca los resultados en que ${r.say}`,
    foot: () => 'Toca las casillas para marcarlas',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { m: need(r) } : G.s, good = ok(s, r), cs = Math.min(40, (G.W - 60) / 6), x0 = (G.W - 6 * cs) / 2 + 10, y0 = 112;
      for (let j = 0; j < 6; j++) TK.label(p, C, String(j + 1), x0 + (j + 0.5) * cs, y0 - 12, C.coral, 11, cs);
      G.cells = [];
      for (let i = 0; i < 6; i++) {
        TK.label(p, C, String(i + 1), x0 - 14, y0 + (i + 0.5) * cs, C.sky, 11, 20);
        for (let j = 0; j < 6; j++) {
          const k = i * 6 + j, x = x0 + j * cs, y = y0 + i * cs, on = s.m[k];
          p.stroke(RK.al(p, C.line, 150)); p.strokeWeight(1); p.fill(on ? RK.al(p, good ? C.ok : C.brand, 150) : RK.al(p, C.card, 210)); p.rect(x + 1, y + 1, cs - 2, cs - 2, 4);
          TK.label(p, C, `${i + 1},${j + 1}`, x + cs / 2, y + cs / 2, on ? C.ink : C.mute, 8, cs - 4);
          G.cells.push({ x, y, w: cs, h: cs, k });
        }
      }
      const k = s.m.filter(Boolean).length;
      RK.strip(p, C, G.fb, `$P = ${frac(k)}$`, { kicker: `${k} de 36 resultados`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const c = (G.cells || []).find(b => hitBox(b, x, y)); if (!c) return false; G.s.m[c.k] = !G.s.m[c.k]; G.touch(); return true; },
    demo: G => { const c = G.cells?.[7]; return c ? { from: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, to: { x: c.x + c.w / 2, y: c.y + c.h / 2 }, text: 'Toca una casilla', ty: G.cells.at(-1).y + 52 } : null; },
    peek: G => ({ cells: G.cells }),
  });
  return Object.assign(game, { answer: r => ({ m: need(r) }) });
})();
;
//#archivo js/games/urna-fraccion.js
// La urna (Preuniversitario, pu-pb-1; spec 2026-11-18-preuda-razonamiento-completo): en una urna hay bolas de otros colores y se
// echan bolas del color pedido arrastrándolas desde la bandeja (o se sacan arrastrándolas afuera). El juego escribe en vivo
// P(color) = favorables / posibles; hay que lograr la probabilidad pedida.
// params = { rounds: [{ color, others: [[color, cantidad]], target: [num, den] }] }   state = { rounds: [{ k }] }   (bolas del color pedido)
GAMES['urna-fraccion'] = (() => {
  const tot = r => r.others.reduce((a, o) => a + o[1], 0);
  const need = r => { for (let k = 0; k <= 20; k++) if (k * r.target[1] === r.target[0] * (k + tot(r))) return k; return null; };
  let ok = (s, r) => s.k * r.target[1] === r.target[0] * (s.k + tot(r));
  const NAME = { coral: 'rojas', sky: 'azules', mint: 'verdes', sun: 'amarillas', brand: 'moradas' };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ k: 0 }),
    answered: s => s.k > 0,
    ok,
    solution: r => `${need(r)} ${NAME[r.color]}`,
    prompt: r => `Echa bolas ${NAME[r.color]} hasta que $P = \\tfrac{${r.target[0]}}{${r.target[1]}}$`,
    foot: () => 'Arrastra bolas a la urna (o sácalas)',
    layout(G) { G.urn = { x: G.W / 2 - 90, y: 110, w: 180, h: 170 }; G.tray = { x: G.W / 2, y: G.H - 110 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { k: need(r) } : G.s, good = ok(s, r), u = G.urn;
      p.stroke(C.ink); p.strokeWeight(2); p.fill(RK.al(p, C.card, 160)); p.rect(u.x, u.y, u.w, u.h, 8, 8, 40, 40);
      const balls = [...Array(s.k).fill(r.color), ...r.others.flatMap(([c, n]) => Array(n).fill(c))], per = 6, d = 24;
      G.mine = [];
      balls.forEach((c, i) => { const x = u.x + 18 + (i % per) * 28, y = u.y + u.h - 20 - Math.floor(i / per) * 26; p.stroke(C.ink); p.strokeWeight(1); p.fill(C[c]); p.circle(x, y, d); if (i < s.k) G.mine.push({ x, y }); });
      p.stroke(C.ink); p.strokeWeight(1); p.fill(C[r.color]); p.circle(G.tray.x, G.tray.y, 30);
      TK.label(p, C, 'toma de aquí', G.tray.x, G.tray.y + 26, C.mute, 9, 100);
      if (G.drag) { p.fill(C[r.color]); p.circle(G.drag.x, G.drag.y, 26); }
      const n = s.k + tot(r), g = gcd(s.k, n) || 1;
      RK.strip(p, C, G.fb, `$P = \\tfrac{${s.k}}{${n}}${s.k && g > 1 ? ` = \\tfrac{${s.k / g}}{${n / g}}` : ''}$`, { kicker: good ? 'probabilidad lograda' : 'favorables / posibles', col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) {
      if (Math.hypot(x - G.tray.x, y - G.tray.y) < 24) { G.drag = { x, y, from: 'tray' }; return true; }
      const m = (G.mine || []).find(q => Math.hypot(x - q.x, y - q.y) < 14); if (m) { G.drag = { x, y, from: 'urn' }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      if (!G.drag) return; const u = G.urn, inU = x > u.x && x < u.x + u.w && y > u.y && y < u.y + u.h;
      if (G.drag.from === 'tray' && inU && G.s.k < 20) { G.s.k++; G.touch(); }
      if (G.drag.from === 'urn' && !inU && G.s.k > 0) { G.s.k--; G.touch(); }
      G.drag = null;
    },
    demo: G => ({ from: G.tray, to: { x: G.urn.x + G.urn.w / 2, y: G.urn.y + 60 }, text: 'Arrastra a la urna', ty: G.tray.y - 30 }),
    peek: G => ({ tray: G.tray, urn: G.urn }),
  });
  return Object.assign(game, { answer: r => ({ k: need(r) }) });
})();
;
//#archivo js/games/arbol-caminos.js
// El árbol de probabilidades (Preuniversitario, pu-pb-2; spec 2026-11-18-preuda-razonamiento-completo): dos o tres pasos
// independientes (monedas, tiros) en un árbol; cada rama lleva su probabilidad. Se tocan las hojas (caminos completos) donde pasa
// lo pedido; el juego multiplica a lo largo de cada camino y suma los caminos marcados.
// params = { rounds: [{ steps: [[[rótulo, num, den], …]], say, f(camino de índices) → bool }] }   state = { rounds: [{ m: [marca por hoja] }] }
GAMES['arbol-caminos'] = (() => {
  const paths = r => r.steps.reduce((acc, st) => acc.flatMap(pa => st.map((_, i) => [...pa, i])), [[]]);
  const need = r => paths(r).map(pa => !!r.f(pa));
  let ok = (s, r) => need(r).every((v, k) => s.m[k] === v);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const prob = (r, pa) => pa.reduce(([n, d], i, k) => [n * r.steps[k][i][1], d * r.steps[k][i][2]], [1, 1]);
  const add = (a, b) => { const n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1], g = gcd(n, d) || 1; return [n / g, d / g]; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: r => ({ m: paths(r).map(() => false) }),
    answered: s => s.m.some(Boolean),
    ok,
    solution: r => { const P = paths(r).filter((pa, k) => need(r)[k]).reduce((a, pa) => add(a, prob(r, pa)), [0, 1]); return `$P = \\tfrac{${P[0]}}{${P[1]}}$`; },
    prompt: r => `Marca los caminos en que ${r.say}`,
    foot: () => 'Toca las hojas del árbol',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { m: need(r) } : G.s, good = ok(s, r), P = paths(r), L = r.steps.length, hTot = G.H - 210, x0 = 30, dx = (G.W - 110) / L;
      const yOf = (lvl, idx, count) => 100 + (idx + 0.5) * hTot / count;
      let level = [[]];
      for (let l = 0; l < L; l++) {
        const next = level.flatMap(pa => r.steps[l].map((_, i) => [...pa, i])), cnt = next.length, pc = level.length;
        next.forEach((pa, k) => {
          const parent = Math.floor(k / r.steps[l].length), y1 = l ? yOf(l - 1, parent, pc) : 100 + hTot / 2, y2 = yOf(l, k, cnt), xa = x0 + l * dx, xb = x0 + (l + 1) * dx, [lab, n, d] = r.steps[l][pa[l]];
          p.stroke(C.line); p.strokeWeight(1.2); p.line(xa, y1, xb, y2);
          if (cnt <= 8) TK.label(p, C, `${lab} $\\tfrac{${n}}{${d}}$`, (xa + xb) / 2, (y1 + y2) / 2 - 8, C.mute, 8, dx);
        });
        level = next;
      }
      G.leaves = P.map((pa, k) => {
        const y = yOf(L - 1, k, P.length), x = x0 + L * dx, on = s.m[k], pr = prob(r, pa);
        p.stroke(on ? (good ? C.ok : C.brand) : C.line); p.strokeWeight(on ? 2 : 1); p.fill(on ? RK.al(p, good ? C.ok : C.brand, 90) : RK.al(p, C.card, 220)); p.rect(x + 4, y - 10, 64, 20, 6);
        TK.label(p, C, `${pa.map((i, l) => r.steps[l][i][0]).join('')} $\\tfrac{${pr[0]}}{${pr[1]}}$`, x + 36, y, C.ink, 9, 62);
        return { x: x + 4, y: y - 10, w: 64, h: 20, k };
      });
      const sum = P.filter((_, k) => s.m[k]).reduce((a, pa) => add(a, prob(r, pa)), [0, 1]);
      RK.strip(p, C, G.fb, `$P = ${sum[0] ? `\\tfrac{${sum[0]}}{${sum[1]}}` : '0'}$`, { kicker: good ? 'se multiplica por camino y se suman los caminos' : `${s.m.filter(Boolean).length} caminos marcados`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const c = (G.leaves || []).find(b => hitBox({ x: b.x - 4, y: b.y - 2, w: b.w + 8, h: b.h + 4 }, x, y)); if (!c) return false; G.s.m[c.k] = !G.s.m[c.k]; G.touch(); return true; },
    demo: G => { const c = G.leaves?.[0]; return c ? { from: { x: c.x + 30, y: c.y + 10 }, to: { x: c.x + 30, y: c.y + 10 }, text: 'Toca una hoja', ty: G.leaves.at(-1).y + 40 } : null; },
    peek: G => ({ leaves: G.leaves }),
  });
  return Object.assign(game, { answer: r => ({ m: need(r) }) });
})();
;
//#archivo js/games/area-probabilidad.js
// El área de la probabilidad (Preuniversitario, pu-pb-2; spec 2026-11-18-preuda-razonamiento-completo): un cuadrado de lado 1 es
// todo lo que puede pasar. El ancho pintado es P(A) y el alto P(B); si A y B son independientes, que pasen los dos es el
// rectángulo de la esquina: P(A) · P(B). Uno de los dos lados viene dado; se arrastra el otro hasta que el área sea la pedida.
// params = { rounds: [{ a: [num, den] | null, b: [num, den] | null, both: [num, den], grid }] }   state = { rounds: [{ v }] }   (el lado libre, en partes de grid)
GAMES['area-probabilidad'] = (() => {
  const free = r => (r.a ? 'b' : 'a');
  const known = r => r.a || r.b;
  const need = r => { const k = known(r); for (let v = 0; v <= r.grid; v++) if (k[0] * v * r.both[1] === r.both[0] * k[1] * r.grid) return v; return null; };
  let ok = (s, r) => s.v === need(r);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const fr = (n, d) => { const g = gcd(n, d) || 1; return n ? `\\tfrac{${n / g}}{${d / g}}` : '0'; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ v: need(r) === r.grid ? 1 : r.grid }),
    ok,
    solution: r => `$P(${free(r).toUpperCase()}) = ${fr(need(r), r.grid)}$`,
    prompt: r => `$P(${free(r) === 'a' ? 'B' : 'A'}) = ${fr(known(r)[0], known(r)[1])}$ y $P(A \\text{ y } B) = ${fr(r.both[0], r.both[1])}$. ¿$P(${free(r).toUpperCase()})$?`,
    foot: () => 'Arrastra el borde del lado que falta',
    layout(G) { G.S = Math.min(G.W - 80, G.H - 230); G.o = { x: (G.W - G.S) / 2, y: 104 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { v: need(r) } : G.s, good = ok(s, r), S = G.S, o = G.o, k = known(r), kv = k[0] / k[1], fv = s.v / r.grid;
      const wA = free(r) === 'a' ? fv : kv, hB = free(r) === 'b' ? fv : kv;
      p.stroke(C.ink); p.strokeWeight(1.5); p.fill(RK.al(p, C.card, 200)); p.rect(o.x, o.y, S, S);
      p.noStroke(); p.fill(RK.al(p, C.sky, 70)); p.rect(o.x, o.y, wA * S, S);
      p.fill(RK.al(p, C.coral, 70)); p.rect(o.x, o.y + S - hB * S, S, hB * S);
      p.fill(RK.al(p, good ? C.ok : C.brand, 170)); p.rect(o.x, o.y + S - hB * S, wA * S, hB * S);
      p.stroke(RK.al(p, C.line, 120)); p.strokeWeight(1); for (let i = 1; i < r.grid; i++) { p.line(o.x + i * S / r.grid, o.y, o.x + i * S / r.grid, o.y + S); p.line(o.x, o.y + i * S / r.grid, o.x + S, o.y + i * S / r.grid); }
      G.h = free(r) === 'a' ? { x: o.x + wA * S, y: o.y + S + 14 } : { x: o.x - 14, y: o.y + S - hB * S };
      RK.knob(p, C, G.h.x, G.h.y, C.brand);
      TK.label(p, C, 'A', o.x + wA * S / 2, o.y - 10, C.sky, 11, 30); TK.label(p, C, 'B', o.x + S + 12, o.y + S - hB * S / 2, C.coral, 11, 20);
      const both = [free(r) === 'a' ? s.v * k[0] : k[0] * s.v, r.grid * k[1]];
      RK.strip(p, C, G.fb, `$${free(r) === 'a' ? fr(s.v, r.grid) : fr(k[0], k[1])} \\cdot ${free(r) === 'b' ? fr(s.v, r.grid) : fr(k[0], k[1])} = ${fr(both[0], both[1])}$`, { kicker: good ? 'el área pedida' : 'área de los dos', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.hypot(x - G.h.x, y - G.h.y) > 26) return false; G.grab = true; return true; },
    drag(G, x, y) {
      if (!G.grab) return false; const r = G.r, o = G.o, S = G.S;
      const t = free(r) === 'a' ? (x - o.x) / S : (o.y + S - y) / S, v = Math.max(0, Math.min(r.grid, Math.round(t * r.grid)));
      if (v !== G.s.v) { G.s.v = v; G.touch(); } return true;
    },
    release(G) { G.grab = false; },
    demo: G => (G.h ? { from: G.h, to: free(G.r) === 'a' ? { x: G.h.x - 50, y: G.h.y } : { x: G.h.x, y: G.h.y + 50 }, text: 'Arrastra el borde', ty: G.o.y + G.S + 36 } : null),
    peek: G => ({ h: G.h }),
  });
  return Object.assign(game, { answer: r => ({ v: need(r) }) });
})();
;
//#archivo js/games/arbol-potencia.js
// El árbol de la potencia (Álgebra, potencias; lección alg-21a): un árbol en el que de cada nudo salen b ramas, nivel
// tras nivel. Con e niveles tiene b · b · … · b = bᵉ hojas. Se eligen las ramas por nudo (la base) y los niveles (el
// exponente) hasta tener exactamente las hojas pedidas. Hay metas con varias respuestas (64 = 2⁶ = 4³ = 8²).
// params = { rounds: [{ target }], maxBase?, maxExp? }   state = { rounds: [{ b, e }] }
// Spec 2026-11-15-torres-de-potencias.

GAMES['arbol-potencia'] = (() => {
  // Primera pareja (base, exponente) que da n hojas, con la base más pequeña.
  function powersOf(n, maxB = 9, maxE = 7) {
    const out = [];
    for (let b = 2; b <= maxB; b++) for (let e = 1; e <= maxE; e++) if (b ** e === n) out.push([b, e]);
    return out;
  }
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ b: 2, e: 1 }),
    ok: (s, r) => s.b ** s.e === r.target,
    solution: (r, P) => powersOf(r.target, P.maxBase, P.maxExp).map(([b, e]) => `${b}${sup(e)}`).join(' = ') + ` = ${r.target}`,
    prompt: r => `Haz un árbol con exactamente ${r.target} hojas`,
    foot: (r, s) => (s.b ** s.e === r.target ? `${Array(s.e).fill(s.b).join(' · ')} = ${r.target}` : 'Cada nivel multiplica las puntas por las ramas de cada nudo'),
    layout(G) { const w = (G.W - 36) / 2; G.box = [{ x: 12, y: G.H - 64, w, h: 32 }, { x: 24 + w, y: G.H - 64, w, h: 32 }]; },
    draw(G) {
      const { p, C, W, H, s, r } = G, n = s.b ** s.e, good = !VELO.on && n === r.target, top = 128, bot = H - 96, lv = (bot - top) / s.e;
      p.noStroke(); p.fill(good ? C.ok : C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); p.textSize(17);
      p.text(`${s.b}${sup(s.e)} = ${n} hojas`, W / 2, 94);
      // Las ramas: el nivel k tiene bᵏ puntas repartidas a lo ancho; se dibuja hasta donde se alcanzan a ver.
      const X = (k, i) => 12 + ((i + 0.5) / s.b ** k) * (W - 24), Y = k => bot - k * lv;
      p.stroke(C.Q); p.strokeWeight(5); p.line(W / 2, bot + 14, W / 2, bot);
      let last = 0;
      for (let k = 1; k <= s.e && s.b ** k <= 160; k++) {
        p.stroke(C.Q); p.strokeWeight(Math.max(1, 4 - k));
        for (let i = 0; i < s.b ** k; i++) p.line(X(k - 1, Math.floor(i / s.b)), Y(k - 1), X(k, i), Y(k));
        last = k;
      }
      const cnt = s.b ** last, d = Math.max(3, Math.min(12, (W - 24) / cnt - 1));
      p.noStroke(); p.fill(good ? C.ok : C.mint);
      for (let i = 0; i < cnt; i++) p.circle(X(last, i), Y(last), d);
      if (last < s.e) { p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL); p.text(`… y ${s.e - last} ${s.e - last === 1 ? 'nivel' : 'niveles'} más: ya no caben en el dibujo`, W / 2, top - 12); }
      drawStepper(p, C, G.box[0], s.b, 'ramas por nudo (base)');
      drawStepper(p, C, G.box[1], s.e, 'niveles (exponente)');
    },
    press(G, x, y) {
      const P = G.params, db = stepHit(G.box[0], x, y), de = stepHit(G.box[1], x, y);
      if (!db && !de) return false;
      G.s.b = Math.max(2, Math.min(P.maxBase ?? 9, G.s.b + db)); G.s.e = Math.max(1, Math.min(P.maxExp ?? 7, G.s.e + de)); G.touch();
      return true;
    },
    peek: G => ({ box: G.box }),
  });
  return { ...game, powersOf };
})();
;
//#archivo js/games/pinta-personas.js
// Pinta a las personas (Álgebra, porcentajes). Un grupo de personitas que no son 100 (20, 25, 40, 8): se tocan para
// pintarlas hasta tener el porcentaje pedido. El porcentaje es «de cada 100», así que hay que pasarlo a este total:
// parte = total · p / 100. Tocar una pintada la despinta.
// params = { rounds: [{ total, pct, what }] }   state = { painted: [número | null por ronda] }

GAMES['pinta-personas'] = (() => {
  const want = r => (r.total * r.pct) / 100;
  const okRound = (k, r) => k === want(r);

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => okRound(state.painted?.[i], r));
    return { ok, solution: params.rounds.map(r => `${want(r)} de ${r.total}`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const P = R.map(r => Array(r.total).fill(false)), touched = R.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [];

    function layout(w, h) { W = w; H = h; tabs = roundTabs(R.length, w); }
    // Cuadrícula de la ronda actual (se calcula igual al dibujar y al tocar, aunque aún no se haya redibujado).
    function grid() {
      const r = R[cur], cols = r.total <= 8 ? 4 : r.total <= 25 ? 5 : 8, rows = Math.ceil(r.total / cols);
      const top = 98, bot = H - 52, cw = (W - 24) / cols, ch = (bot - top) / rows;
      return { cols, cw, ch, s: Math.min(cw, ch) * 0.82,
        cells: Array.from({ length: r.total }, (_, i) => ({ x: 12 + (i % cols) * cw, y: top + Math.floor(i / cols) * ch, w: cw, h: ch })) };
    }
    const count = i => P[i].filter(Boolean).length;

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function person(x, y, s, col) {
        p.noStroke(); p.fill(col);
        p.circle(x, y - s * 0.28, s * 0.38);
        p.rect(x - s * 0.24, y - s * 0.06, s * 0.48, s * 0.46, s * 0.2, s * 0.2, s * 0.06, s * 0.06);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], k = count(cur), good = okRound(k, r);
        drawTabs(p, C, tabs, cur, i => (locked ? (okRound(count(i), R[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Q : C.line));
        p.textAlign(p.CENTER, p.CENTER); p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
        fitText(p, `Pinta al ${String(r.pct)} % del grupo`, W / 2, 56, W - 24, 15);
        p.fill(C.mute); p.textStyle(p.NORMAL); fitText(p, `${r.total} personas · ${r.what}`, W / 2, 78, W - 24, 12);
        // Personas en una cuadrícula que llena el espacio
        const { s, cells } = grid(), shown = locked && !good ? want(r) : null;
        cells.forEach((c, i) => {
          const on = shown == null ? P[cur][i] : i < shown;
          person(c.x + c.w / 2, c.y + c.h / 2, s, on ? (locked ? C.ok : C.sun) : C.mute);
        });
        const msg = locked && !good ? `Eran ${want(r)} de ${r.total}` : `pintadas: ${k} de ${r.total}`;
        p.fill(locked ? C.ok : C.ink); p.textStyle(p.BOLD); fitText(p, msg, W / 2, H - 26, W - 24, 15);
      };

      p.mousePressed = () => {
        const x = p.mouseX, y = p.mouseY;
        const tb = tabs.findIndex(b => hitBox(b, x, y));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const i = grid().cells.findIndex(c => hitBox(c, x, y));
        if (i >= 0) { P[cur][i] = !P[cur][i]; touched[cur] = true; api.ready(touched.every(Boolean)); api.sfx?.tap?.(); return false; }
      };
    }, 1.35);

    return {
      loaded: m.ready,
      getState: () => ({ painted: P.map((row, i) => (touched[i] ? row.filter(Boolean).length : null)) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/lanza-ficha.js
// Lanza la ficha (spec 2026-11-24-ejercicios-explora; en movimiento): sale una operación y la ficha espera en su primer número.
// Se estira el impulso (sentido y número de pasos) y al soltar la ficha sale saltando. Tres tiros; se perdona un fallo.
// params = { min, max, tope, tiros: [{ t: '-5 - (-9)', desde, d }] }   state = { n: tiros hechos, fallos }
// lanza-fraccion: lo mismo con `den`: cada marca es 1/den (desde y d se dan en marcas).
(() => {
  const MAXF = 2;
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const val = (x, p) => { if (!p.den) return `${x}`; const g = mcd(x, p.den) || 1, n = x / g, d = p.den / g; return d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`; };
  for (const name of ['lanza-ficha', 'lanza-fraccion', 'lanza-porciento', 'lanza-potencia']) XG.juego(name, {
    ini: () => ({ n: 0, fallos: 0 }),
    listo: (s, p) => s.n >= p.tiros.length || s.fallos >= MAXF,
    ok: (s, p) => s.n >= p.tiros.length && s.fallos < MAXF,
    sol: p => ({ n: p.tiros.length, fallos: 0 }),
    tira(s, k, p) {
      if (s.n >= p.tiros.length || s.fallos >= MAXF) return s;
      return k === p.tiros[s.n].d ? { ...s, n: s.n + 1 } : { ...s, fallos: s.fallos + 1 };
    },
    texto: p => p.tiros.map(t => `$${t.t} = ${t.res || val(t.desde + t.d, p)}$`).join(', '),
    monta(stage, p, ui) {
      const G = GAMES[name], cara = x => (p.den ? '' : x);
      stage.innerHTML = '<div class="xg-op-grande"></div><div class="xp-dots" aria-hidden="true"></div><div class="xg-lona"></div><div class="xg-perillas"></div>';
      const [op, dots, lona, per] = stage.children;
      const R = XG.recta(lona, { min: p.min, max: p.max, alto: 150, ...(p.marcas ? { rotulos: Object.keys(p.marcas).map(Number), et: v => p.marcas[v] } : p.cada ? { cada: p.cada } : p.den ? { rotulos: [0, p.den / 2, p.den, p.den * 1.5], et: v => ({ 0: '0', [p.den / 2]: '1/2', [p.den]: '1', [p.den * 1.5]: '3/2' })[v] } : {}) });
      let vuela = false;
      const tiro = () => p.tiros[Math.min(ui.s.n, p.tiros.length - 1)];
      const quieta = (x, cls) => { R.din.innerHTML = XG.ficha(R.X(x), R.y, cara(x), cls); };
      const pone = () => {
        dots.innerHTML = p.tiros.map((_, k) => `<i class="${k < ui.s.n ? 'done' : k === ui.s.n ? 'now' : ''}"></i>`).join('');
        op.innerHTML = tex(`$${tiro().t}$`); quieta(tiro().desde); pe?.set(0);
      };
      let pe = null;
      pe = XG.perilla(ui, per, { et: 'Impulso', min: p.piso ?? -p.tope, max: p.tope, v: 0, quieta: () => vuela || G.listo(ui.s, p),
        lee: v => (v ? `${Math.abs(v)} ${p.den ? (Math.abs(v) === 1 ? p.unidad[0] : p.unidad[1]) : Math.abs(v) === 1 ? 'paso' : 'pasos'} a la ${v > 0 ? 'derecha' : 'izquierda'}` : 'estira y suelta'), on() {}, suelta: lanza });
      function lanza(k) {
        if (!k || vuela || G.listo(ui.s, p)) return;
        vuela = true;
        const t = tiro(), dir = Math.sign(k), n = Math.abs(k);
        let i = 0, estela = '';
        ui.nota('');
        (function brinco() {
          const a = t.desde + dir * i, b = a + dir;
          if (i >= n || b < p.min || b > p.max) return cae(t.desde + dir * i, i < n);
          i++;
          ui.tween(0, 1, 170, u => {
            const x = R.X(a) + (R.X(b) - R.X(a)) * u, y = R.y - 26 * 4 * u * (1 - u);
            R.din.innerHTML = estela + XG.ficha(x, y, cara(u < 0.5 ? a : b), dir < 0 ? 'flip' : '');
          }, () => { estela += XG.arco(R.X(a), R.X(b), R.y, 11, `xp-hop${dir < 0 ? ' flip' : ''}`); XS.hop(i); brinco(); });
        })();
        function cae(x, fuera) {
          const antes = ui.s, s = G.tira(antes, k, p), bien = s.n > antes.n;
          ui.set(s);
          R.din.innerHTML = estela + `<circle class="xp-ring${bien ? ' good' : ' bad'}" cx="${R.X(x)}" cy="${R.y}" r="20"/>` + XG.ficha(R.X(x), R.y, cara(x));
          bien ? XS.merge() : XS.nope();
          ui.lee(bien ? `$${t.t} = ${t.res || val(x, p)}$` : '');
          const sentido = Math.sign(t.d) !== dir;
          ui.nota(bien ? (s.n >= p.tiros.length ? 'Ya están todos. Comprueba.' : 'Ahí es.')
            : fuera ? 'Se salió de la recta.' : sentido ? 'Era hacia el otro lado.' : n < Math.abs(t.d) ? `Faltaron ${p.unidad?.[1] || 'pasos'}.` : `Sobraron ${p.unidad?.[1] || 'pasos'}.`, !bien);
          if (!bien && s.fallos >= MAXF) ui.espera(1500, () => !ui.locked && ui.nota('Se acabaron los intentos. Comprueba para ver cómo era.', true));
          if (G.listo(s, p)) { vuela = false; dots.innerHTML = p.tiros.map((_, j) => `<i class="${j < s.n ? 'done' : ''}"></i>`).join(''); return; }
          ui.espera(1700, () => { vuela = false; ui.lee(''); ui.nota(bien ? 'Siguiente tiro.' : 'Otra vez: ya no puedes fallar más.'); pone(); });
        }
      }
      pone(); ui.nota(p.pie || 'Estira el impulso hacia donde va la operación y suelta.');
      return ok => {
        ui.nota(ok ? 'Todos en su lugar.' : 'Mira cómo era.');
        if (ok) return;
        const t = tiro();
        ui.espera(400, () => { ui.lee(`$${t.t} = ${t.res || val(t.desde + t.d, p)}$`); XG.camina(ui, R, t.desde, [t], { cara }); });
      };
    },
  });
})();
;
//#archivo js/games/preuda-cuentas-escena.js
// Ejercicios de «Las Cuatro Cuentas» (pu-ct-1 a pu-ct-4) con escenas: billetes y monedas, columnas que llevan y rompen, rectángulos de
// la tabla, platos y grupos de la división, y puntos decimales. Armazones en figura-kit, logica-kit, conteo-escena (XG.cuenta) y
// proposiciones-escena (XG.renglones, XG.frases). Todo lo que cambia entre una ronda y otra va en `params`.
(() => {
  const R = Math.round, N = x => String(R(x * 10000) / 10000);
  // El aviso del primer lugar que no cuadra: el de su trampa o, si no, el de ese lugar.
  const avisa = (metas, q, p) => { const i = metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  // Casillas que se rellenan arrastrando: cada juego solo dice dónde van y qué se dibuja detrás.
  const rotula = (nombre, d) => XG.rotula(nombre, {
    slots: d.slots, fichas: p => p.fichas, metas: d.metas || (p => p.metas), alto: d.alto, fondo: d.fondo, aviso: (q, p) => avisa(d.metas ? d.metas(p) : p.metas, q, p), bien: p => p.ok,
    texto: p => (d.metas ? d.metas(p) : p.metas).join(', '),
  });

  // ----------------------------------------------------------------------------------------- pu-ct-1 · sumar y restar por columnas
  const vale = v => 100 * R(v.c) + 10 * R(v.d) + R(v.u);
  XG.figura('ct-arma-billetes', {
    ini: () => ({ c: 0, d: 0, u: 0 }),
    manijas: p => [{ k: 'c', min: 0, max: p.maxC, paso: 1, et: 'billetes de 100' }, { k: 'd', min: 0, max: p.maxD, paso: 1, et: 'billetes de 10' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'monedas de 1' }],
    ok: (v, p) => vale(v) === p.meta,
    sol(p) { for (let c = Math.min(p.maxC, Math.floor(p.meta / 100)); c >= 0; c--) { const r = p.meta - 100 * c, d = Math.min(p.maxD, Math.floor(r / 10)), u = r - 10 * d; if (u <= 9) return { c, d, u }; } return null; },
    texto: p => { const s = GAMES['ct-arma-billetes'].solve(p); return `${s.c} de 100, ${s.d} de 10 y ${s.u} de 1`; }, alto: () => 270, ms: 900, pie: 'Mueve las tres filas.',
    dib(v, K, p, f) {
      let h = rango(R(v.c)).map(i => K.r(12 + i * 50, 8, 44, 24, 'fg', 4) + K.t(34 + i * 50, 25, '100', 's')).join('');
      h += rango(R(v.d)).map(i => { const x = 12 + (i % 10) * 30, y = 40 + Math.floor(i / 10) * 24; return K.r(x, y, 26, 19, 'fa', 3) + K.t(x + 13, y + 14, '10', 's'); }).join('');
      h += rango(R(v.u)).map(i => K.c(22 + i * 24, 102, 10, 'ff') + K.t(22 + i * 24, 107, '1', 's')).join('');
      return h + K.f(f, K.t(328, 26, vale(v), 'b ta', 'end'));
    },
    aviso: (v, p) => { const t = vale(v), d = Math.abs(t - p.meta); return `Así tienes ${t}: ${t < p.meta ? 'faltan' : 'sobran'} ${d}.`; },
    bien: v => `${R(v.c)} de 100, ${R(v.d)} de 10 y ${R(v.u)} de 1 suman ${vale(v)}.`,
  });

  XG.cuenta('ct-valor-puesto', 62, (K, p) => p.digs.map((t, i) => { const x = R(170 + (i - (p.digs.length - 1) / 2) * (324 / p.digs.length)); return K.r(x - 24, 8, 48, 46, 'fc', 8) + K.t(x, 40, t, 'B'); }).join(''));

  // Columnas de centenas, decenas y sueltas con sus piezas.
  const COL = [58, 170, 282];
  const columnas = (K, c, d, u) => ['centenas', 'decenas', 'sueltas'].map((t, i) => K.t(COL[i], 14, t, 's tm')).join('')
    + rango(c).map(i => K.r(COL[0] - 40 + (i % 3) * 28, 24 + Math.floor(i / 3) * 28, 24, 24, 'fg', 3)).join('')
    + rango(d).map(i => K.r(COL[1] - 46 + (i % 10) * 9.4, 24 + Math.floor(i / 10) * 34, 6.5, 28, 'fa', 2)).join('')
    + rango(u).map(i => K.c(COL[2] - 32 + (i % 5) * 16, 29 + Math.floor(i / 5) * 12.5, 5, 'ff')).join('')
    + K.l(114, 20, 114, 118, 'lm d') + K.l(226, 20, 226, 118, 'lm d');
  const funde = (v, p) => { const a = R(v.a), b = R(v.b); return [p.c + b, p.d + a - 10 * b, p.u - 10 * a]; };
  XG.figura('ct-funde-diez', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: 2, paso: 1, et: 'paquetes de diez sueltas' }, { k: 'b', min: 0, max: 2, paso: 1, et: 'paquetes de diez decenas' }],
    ok: (v, p) => { const [, d, u] = funde(v, p); return u >= 0 && d >= 0 && u < 10 && d < 10; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const [c, d, u] = funde(GAMES['ct-funde-diez'].solve(p), p); return `${c} centenas, ${d} decenas y ${u} sueltas`; }, alto: () => 236, ms: 900, pie: 'Cambia cada grupo de diez por una pieza más grande.',
    dib(v, K, p, f) { const [c, d, u] = funde(v, p); return columnas(K, c, d, u) + [c, d, u].map((n, i) => K.t(COL[i], 134, n, 'b')).join('') + K.f(f, K.t(330, 134, 100 * c + 10 * d + u, 'b ta', 'end')); },
    aviso: (v, p) => { const [, d, u] = funde(v, p); if (u < 0) return 'No hay tantas sueltas para armar esos paquetes.'; if (d < 0) return 'No hay tantas decenas para armar esos paquetes.'; return u > 9 ? `Quedan ${u} sueltas: con diez de ellas se arma otra decena.` : `Quedan ${d} decenas: con diez de ellas se arma una centena.`; },
    bien: (v, p) => { const [c, d, u] = funde(v, p); return `Ninguna columna pasa de 9: el número es ${100 * c + 10 * d + u}.`; },
  });

  const rota = (v, p) => { const k = R(v.k), j = R(v.j); return [p.c - k, p.d + 10 * k - j, p.u + 10 * j]; };
  const justo = p => { const j = Math.max(0, Math.ceil((p.q[2] - p.u) / 10)); return { k: Math.max(0, Math.ceil((p.q[1] - (p.d - j)) / 10)), j }; };
  XG.figura('ct-rompe-diez', {
    ini: () => ({ k: 0, j: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: 2, paso: 1, et: 'centenas que rompes', limita: v => p.c - v.k >= 0 && p.d + 10 * v.k - v.j >= 0 }, { k: 'j', min: 0, max: 2, paso: 1, et: 'decenas que rompes', limita: v => p.d + 10 * v.k - v.j >= 0 }],
    ok: (v, p) => { const s = justo(p); return v.k === s.k && v.j === s.j; }, sol: p => justo(p),
    texto: p => { const s = justo(p); return `se rompen ${s.k} ${s.k === 1 ? 'centena' : 'centenas'} y ${s.j} ${s.j === 1 ? 'decena' : 'decenas'}`; }, alto: () => 256, ms: 900, pie: 'Rompe solo lo necesario para poder quitar.',
    dib(v, K, p, f) {
      const c = rota(v, p);
      return columnas(K, ...c) + c.map((n, i) => K.t(COL[i], 134, `${n}, quitar ${p.q[i]}`, 's') + K.f(f, K.t(COL[i], 151, n >= p.q[i] ? `queda ${n - p.q[i]}` : 'no alcanza', n >= p.q[i] ? 's to' : 's tf'))).join('');
    },
    aviso: (v, p) => { const [, d, u] = rota(v, p); return u < p.q[2] ? `En las sueltas hay ${u} y hay que quitar ${p.q[2]}: rompe una decena.` : d < p.q[1] ? `Hay ${d} decenas y hay que quitar ${p.q[1]}: rompe una centena.` : 'Alcanza, pero rompiste de más: rompe solo lo necesario.'; },
    bien: (v, p) => { const c = rota(v, p); return `Ahora alcanza en cada columna: quedan ${c.reduce((a, n, i) => a + (n - p.q[i]) * 10 ** (2 - i), 0)}.`; },
  });

  // Suma con cifras borradas: «?» marca las casillas, de arriba abajo y de izquierda a derecha.
  const CX = [150, 200, 250], CY = [32, 80, 138];
  const huecos = p => p.filas.flatMap((r, i) => r.map((c, j) => (c === '?' ? [CX[j], CY[i]] : null)).filter(Boolean));
  rotula('ct-cifra-escondida', {
    slots: p => huecos(p).map(([x, y]) => ({ x, y, w: 40, h: 38 })), alto: () => 168,
    fondo: (K, p, f) => rango(3).map(k => K.f(3 * f - k, K.r(CX[2 - k] - 23, 8, 46, 154, 'fn', 10))).join('')
      + p.filas.map((r, i) => r.map((c, j) => (c === '?' ? '' : K.t(CX[j], CY[i] + 9, c, 'B'))).join('')).join('')
      + K.t(100, 89, p.sg, 'b') + K.l(86, 108, 282, 108),
  });
  XG.frases('ct-resta-comprobada');

  // En movimiento: la ficha salta por la recta de 0 a 1000 hasta el resultado.
  XG.tiros('ct-tira-recta', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 100, cara: v => v * 10, lee: v => `${v * 10}` }), meta: t => t.r / 10, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 22 + n * 0.296;
      let h = K.t(170, 28, t.s, 'B ta') + K.l(14, 104, 326, 104);
      for (let n = 0; n <= 1000; n += 100) h += K.l(X(n), n % 200 ? 100 : 96, X(n), n % 200 ? 108 : 112, 'lm') + (n % 200 ? '' : K.t(X(n), 130, n, 's tm'));
      if (v == null) return h + K.c(X(0), 104, 8, 'fa');
      const n = v * 10, x = X(n * f);
      return h + K.c(x, 104 - 46 * Math.sin(Math.PI * f), 8, f >= 1 ? (n === t.r ? 'fo' : 'ff') : 'fa') + K.f(f >= 1 ? 1 : 0, K.t(Math.max(30, Math.min(310, x)), 82, n, 'b'));
    },
    falla: (t, v) => t.e?.[v * 10] || (v * 10 > t.r ? `Cayó en ${v * 10}: te pasaste.` : `Cayó en ${v * 10}: te quedaste corto.`),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta: la ficha salta.',
  });

  // ---------------------------------------------------------------------------------------------- pu-ct-2 · tablas y multiplicación
  const OX = 70, OY = 14, U = 18;
  XG.figura('ct-estira-rectangulo', {
    ini: () => ({ w: 1, h: 1 }),
    manijas: () => [{ k: ['w', 'h'], min: [1, 1], max: [10, 10], paso: [1, 1], en: v => [OX + v.w * U, OY + v.h * U], de: (x, y) => [(x - OX) / U, (y - OY) / U] }],
    ok: (v, p) => v.w * v.h === p.n && v.w > v.h && v.h > 1,
    sol(p) { for (let h = 2; h <= 10; h++) for (let w = h + 1; w <= 10; w++) if (w * h === p.n) return { w, h }; return null; },
    texto: p => { const s = GAMES['ct-estira-rectangulo'].solve(p); return `${s.h} filas de ${s.w}`; }, alto: () => 228, ms: 900, pie: 'Arrastra la esquina que brilla.',
    dib(v, K, p, f) {
      const w = R(v.w), h = R(v.h);
      let s = rango(11).map(i => K.l(OX + i * U, OY, OX + i * U, OY + 10 * U, 'ls') + K.l(OX, OY + i * U, OX + 10 * U, OY + i * U, 'ls')).join('');
      s += K.r(OX, OY, v.w * U, v.h * U, 'fa', 2) + rango(w - 1).map(i => K.l(OX + (i + 1) * U, OY, OX + (i + 1) * U, OY + h * U, 'lr')).join('') + rango(h - 1).map(i => K.l(OX, OY + (i + 1) * U, OX + w * U, OY + (i + 1) * U, 'lr')).join('');
      return s + K.t(OX + 5 * U, OY + 10 * U + 24, `${w} de ancho`, 's ta') + K.t(OX - 8, OY + 5 * U, `${h} filas`, 's tg', 'end') + K.f(f, K.t(296, 110, w * h, 'B ta'));
    },
    aviso: (v, p) => (v.w * v.h !== p.n ? `Ese rectángulo tiene ${v.w * v.h} casillas y se piden ${p.n}.` : v.h < 2 ? 'Una sola fila no vale: se piden al menos dos.' : 'Tiene las casillas, pero debe ser más ancho que alto.'),
    bien: v => `${v.h} filas de ${v.w} son ${v.w * v.h} casillas.`,
  });

  const SR = i => [i % 2 ? 254 : 86, 32 + Math.floor(i / 2) * 60];
  XG.marca('ct-todos-rectangulos', {
    sitios: p => p.casos.map((_, i) => ({ x: SR(i)[0], y: SR(i)[1], w: 160, h: 54 })), alto: p => Math.ceil(p.casos.length / 2) * 60 + 6,
    nombre: (p, i) => `${p.casos[i][0]} filas de ${p.casos[i][1]}`,
    cara(K, p, i) { const [x, y] = SR(i), [a, b] = p.casos[i], c = Math.min(84 / b, 40 / a, 6), x0 = x - 12, y0 = y - a * c / 2; return K.t(x - 46, y + 5, `${a} × ${b}`) + K.r(x0, y0, b * c, a * c, 'fa', 1) + rango(b - 1).map(j => K.l(x0 + (j + 1) * c, y0, x0 + (j + 1) * c, y0 + a * c, 'lr')).join('') + rango(a - 1).map(j => K.l(x0, y0 + (j + 1) * c, x0 + b * c, y0 + (j + 1) * c, 'lr')).join(''); },
    sol: p => rango(p.casos.length).filter(i => p.casos[i][0] * p.casos[i][1] === p.n),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k][0] * p.casos[k][1] !== p.n); return i >= 0 ? `${p.casos[i][0]} × ${p.casos[i][1]} son ${p.casos[i][0] * p.casos[i][1]} casillas, no ${p.n}.` : 'Falta alguno: mira también los acostados y los muy largos.'; },
    bien: p => p.ok, texto: p => p.casos.filter(([a, b]) => a * b === p.n).map(([a, b]) => `${a} × ${b}`).join(', '), pie: 'Toca todos los rectángulos pedidos. Otro toque los quita.',
  });

  const TX = c => 127 + c * 72, TY = r => 64 + r * 44;
  rotula('ct-tabla-huecos', {
    slots: p => p.huecos.map(([r, c]) => ({ x: TX(c), y: TY(r), w: 54, h: 36 })), metas: p => p.huecos.map(([r, c]) => String(p.filas[r] * p.cols[c])), alto: p => p.filas.length * 44 + 48,
    fondo: (K, p, f) => K.t(58, 24, '×', 'b tm') + p.cols.map((c, j) => K.t(TX(j), 24, c, 'b ta')).join('') + p.filas.map((n, r) => K.t(58, TY(r) + 6, n, 'b tg') + p.cols.map((c, j) => K.r(TX(j) - 33, TY(r) - 21, 66, 42, 'fn', 8) + (p.huecos.some(([a, b]) => a === r && b === j) ? K.f(f, K.r(TX(j) - 33, TY(r) - 21, 66, 42, 'fa', 8)) : K.t(TX(j), TY(r) + 6, n * c))).join('')).join('') + K.l(36, 38, 330, 38, 'lm') + K.l(82, 10, 82, TY(p.filas.length - 1) + 22, 'lm'),
  });

  // Tres montones: la misma fila de arriba, cada vez el doble de columnas.
  XG.cuenta('ct-dobla-tabla', 80, (K, p) => p.g.map((g, i) => { const x = 170 + (i - 1) * 108; return rango(g).map(c => rango(p.b).map(r => K.c(x - (g - 1) * 4.2 + c * 8.4, 8 + r * 7.4, 2.9, i === 2 ? 'fg' : 'fa')).join('')).join('') + K.t(x, 76, `${g} × ${p.b}`, 's'); }).join(''));

  const partes = n => [n - (n % 10), n % 10];
  const BX = [26, 226, 316], BY = [30, 134, 186];
  rotula('ct-bloques-producto', {
    slots: () => [[126, 82], [271, 82], [126, 160], [271, 160]].map(([x, y]) => ({ x, y, w: 62, h: 36 })).concat({ x: 170, y: 218, w: 84, h: 38 }),
    metas: p => { const [at, au] = partes(p.a), [bt, bu] = partes(p.b); return [at * bt, at * bu, au * bt, au * bu, p.a * p.b].map(String); }, alto: () => 242,
    fondo(K, p, f) {
      const [at, au] = partes(p.a), [bt, bu] = partes(p.b);
      const caja = (i, j, cl) => K.r(BX[j], BY[i], BX[j + 1] - BX[j], BY[i + 1] - BY[i], cl, 3);
      return [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j], k) => caja(i, j, 'fc') + K.f(4 * f - k, caja(i, j, k % 3 ? 'fg' : 'fa'))).join('')
        + K.t(126, 22, bt, 'ta') + K.t(271, 22, bu, 'ta') + K.t(20, 87, at, 'tg', 'end') + K.t(20, 165, au, 'tg', 'end') + K.t(114, 223, 'total', 's tm', 'end');
    },
  });

  rotula('ct-producto-dos-cifras', {
    slots: () => [{ x: 244, y: 106, w: 84, h: 38 }, { x: 244, y: 152, w: 84, h: 38 }, { x: 244, y: 210, w: 84, h: 38 }],
    metas: p => [p.a * (p.b % 10), p.a * (p.b - (p.b % 10)), p.a * p.b].map(String), alto: () => 234,
    fondo: (K, p, f) => K.t(274, 34, p.a, 'B', 'end') + K.t(274, 68, `× ${p.b}`, 'B', 'end') + K.l(178, 80, 306, 80) + K.l(178, 180, 306, 180)
      + K.t(188, 111, `${p.a} × ${p.b % 10}`, '', 'end') + K.t(188, 157, `${p.a} × ${p.b - (p.b % 10)}`, '', 'end') + K.t(188, 215, 'se suman', 's tm', 'end') + K.f(f, K.r(196, 83, 96, 94, 'fn', 8)),
  });

  XG.tiros('ct-lanza-tablas', {
    perilla: () => ({ et: 'Casillas que lanzas', min: 0, max: 100, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 178, ms: 1500,
    dib(t, v, K, p, f) {
      const n = v == null ? 0 : R(v * f), filas = Math.max(t.a, Math.ceil((v || 0) / t.b)), s = Math.min(14, 134 / filas, 280 / t.b), x0 = 170 - t.b * s / 2;
      return K.r(x0 - 3, 7, t.b * s + 6, t.a * s + 6, 'fn', 4) + rango(n).map(i => K.c(x0 + (i % t.b + 0.5) * s, 10 + (Math.floor(i / t.b) + 0.5) * s, s * 0.36, i < t.r ? (f >= 1 && v === t.r ? 'fo' : 'fa') : 'ff')).join('')
        + K.t(170, 168, `${t.a} filas de ${t.b}`, 'ta');
    },
    falla: (t, v) => (v > t.r ? `${v} no cabe en el rectángulo: se pasó.` : `Con ${v} quedan casillas vacías.`), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el producto y suelta: caen las casillas.',
  });

  // -------------------------------------------------------------------------------------------------------- pu-ct-3 · dividir
  XG.figura('ct-reparte-platos', {
    ini: () => ({ a: 0 }), manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: 'galletas en cada plato' }],
    ok: (v, p) => v.a === Math.floor(p.n / p.k), sol: p => ({ a: Math.floor(p.n / p.k) }), texto: p => `${Math.floor(p.n / p.k)} por plato y sobran ${p.n % p.k}`, alto: () => 220, ms: 900, pie: 'Reparte lo máximo posible, igual en cada plato.',
    dib(v, K, p, f) {
      const a = R(v.a), w = Math.min(72, 320 / p.k), queda = p.n - a * p.k;
      let h = rango(p.k).map(i => { const x = 170 + (i - (p.k - 1) / 2) * (w + 6); return K.r(x - w / 2, 8, w, 66, 'fn', 22) + rango(a).map(j => K.c(x - 16 + (j % 3) * 16, 24 + Math.floor(j / 3) * 16, 6, j * p.k + i < p.n ? 'fg' : 'fn')).join(''); }).join('');
      h += K.t(20, 94, 'en el montón', 's tm', 'start') + rango(queda).map(i => K.c(24 + (i % 16) * 19, 110 + Math.floor(i / 16) * 18, 6, 'fa')).join('');
      return h + K.f(f, K.t(320, 94, queda < 0 ? `faltan ${-queda}` : `quedan ${queda}`, 's tg', 'end'));
    },
    aviso: (v, p) => (v.a * p.k > p.n ? `Para poner ${v.a} en cada plato se necesitan ${v.a * p.k} y solo hay ${p.n}.` : `Quedan ${p.n - v.a * p.k} en el montón: alcanza para una más en cada plato.`), bien: (v, p) => `${v.a} en cada plato y sobran ${p.n - v.a * p.k}, que no alcanzan para otra vuelta.`,
  });

  XG.figura('ct-arma-grupos', {
    ini: () => ({ g: 0 }), manijas: p => [{ k: 'g', min: 0, max: p.max, paso: 1, et: 'grupos armados' }],
    ok: (v, p) => v.g === Math.floor(p.n / p.d), sol: p => ({ g: Math.floor(p.n / p.d) }), texto: p => `${Math.floor(p.n / p.d)} grupos y sobran ${p.n % p.d}`, alto: () => 214, ms: 900, pie: 'Arma todos los grupos completos que se pueda.',
    dib(v, K, p, f) {
      const g = R(v.g);
      return rango(p.n).map(i => { const x = 35 + (i % 10) * 30, y = 18 + Math.floor(i / 10) * 25, k = Math.floor(i / p.d), en = k < g; return K.c(x, y, 9, en ? (k % 2 ? 'fg' : 'fa') : 'fc') + (en ? K.t(x, y + 4, k + 1, 's') : ''); }).join('')
        + K.t(24, 140, `grupos de ${p.d}: ${g}`, 's ta', 'start') + K.f(f, K.t(316, 140, g * p.d > p.n ? `faltan ${g * p.d - p.n}` : `sueltas: ${p.n - g * p.d}`, 's tg', 'end'));
    },
    aviso: (v, p) => (v.g * p.d > p.n ? `${v.g} grupos de ${p.d} piden ${v.g * p.d} y solo hay ${p.n}: el último queda incompleto.` : `Quedan ${p.n - v.g * p.d} sueltas: todavía sale otro grupo de ${p.d}.`), bien: (v, p) => `${v.g} grupos de ${p.d} y sobran ${p.n - v.g * p.d}.`,
  });

  // División larga de un número de tres cifras entre una: cada paso reparte una columna y «baja» la siguiente.
  const larga = (n, d) => { const c = String(n).split('').map(Number), q1 = Math.floor(c[0] / d), p2 = (c[0] % d) * 10 + c[1], q2 = Math.floor(p2 / d), p3 = (p2 % d) * 10 + c[2], q3 = Math.floor(p3 / d); return [q1, p2, q2, p3, q3, p3 % d].map(String); };
  rotula('ct-division-larga', {
    slots: () => [{ x: 224, y: 30, w: 38, h: 38 }, { x: 250, y: 108, w: 56, h: 38 }, { x: 268, y: 30, w: 38, h: 38 }, { x: 250, y: 154, w: 56, h: 38 }, { x: 312, y: 30, w: 38, h: 38 }, { x: 250, y: 200, w: 56, h: 38 }],
    metas: p => larga(p.n, p.d), alto: () => 224,
    fondo(K, p, f) { const c = String(p.n).split(''); return c.map((t, i) => K.t(36 + i * 34, 40, t, 'B') + K.f(3 * f - i, K.r(21 + i * 34, 14, 30, 36, 'fn', 8))).join('') + K.t(160, 38, `÷ ${p.d}`, 'b ta') + K.t(268, 66, 'cociente', 's tm') + K.t(214, 113, `sobra, y baja el ${c[1]}:`, '', 'end') + K.t(214, 159, `sobra, y baja el ${c[2]}:`, '', 'end') + K.t(214, 205, 'al final sobra:', '', 'end'); },
  });
  XG.cuenta('ct-devuelve-dividendo', 56, (K, p) => K.t(170, 24, p.s, 'ta') + K.t(170, 46, p.s2, 's tm'));
  XG.frases('ct-division-comprobada');
  XG.renglones('ct-que-hago-residuo', { w: 52, x: 296 });

  XG.tiros('ct-lanza-cociente', {
    perilla: () => ({ et: 'Grupos completos', min: 0, max: 20, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const u = 280 / t.n, k = v == null ? 0 : v * f;
      let h = K.t(170, 28, `${t.n} en grupos de ${t.d}`, 'b ta') + K.r(24, 56, 280, 40, 'fn', 4);
      for (let i = 0; i < Math.ceil(k - 1e-9); i++) { const a = i * t.d * u, w = Math.min(1, k - i) * t.d * u, pasa = (i + 1) * t.d > t.n; h += K.r(24 + a + 0.5, 60, w - 1, 32, pasa ? 'ff' : i % 2 ? 'fg' : 'fa', 2); }
      return h + K.l(304, 48, 304, 106, 'lg gr') + K.t(304, 124, t.n, 's tg') + K.t(24, 124, '0', 's tm') + (v != null && f >= 1 ? K.t(164, 140, `${v} × ${t.d} = ${v * t.d}`, v === t.r ? 's to' : 's tf') : '');
    },
    falla: (t, v) => (v * t.d > t.n ? `${v} grupos de ${t.d} son ${v * t.d}: se pasa de ${t.n}.` : `${v} grupos son ${v * t.d}: sobran ${t.n - v * t.d} y todavía cabe otro.`), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el número de grupos y suelta.',
  });

  // ------------------------------------------------------------------------------------------------------- pu-ct-4 · decimales
  const PA = 4, DX = c => 54 + c * 32;   // columna donde está el punto del número de arriba
  const cifras = (K, s, punto, y, cls = 'B') => s.split('').map((c, i) => K.t(DX(punto - s.indexOf('.') + i), y, c, cls)).join('');
  XG.figura('ct-alinea-puntos', {
    ini: p => ({ k: PA + (p.a.length - p.a.indexOf('.')) - (p.b.length - p.b.indexOf('.')) }),   // las últimas cifras, una debajo de otra
    manijas: () => [{ k: 'k', min: 2, max: 6, paso: 1, et: 'mueve el número de abajo', rot: () => '↔' }],
    ok: v => v.k === PA, sol: () => ({ k: PA }), texto: p => `punto debajo de punto: la suma es ${p.suma}`, alto: () => 200, ms: 900, pie: 'Desliza el número de abajo.',
    dib(v, K, p, f) {
      const k = R(v.k);
      return cifras(K, p.a, PA, 42) + cifras(K, p.b, v.k, 88) + K.t(28, 88, '+', 'b') + K.l(20, 102, 322, 102)
        + K.f(f, k === PA ? cifras(K, p.suma, PA, 136, 'B to') : K.t(170, 134, 'columnas mezcladas', 'tf'));
    },
    aviso: () => 'Quedaron mezclados décimos con unidades: pon un punto justo debajo del otro.', bien: (v, p) => `Cada cifra con las de su mismo tamaño: ${p.a} + ${p.b} = ${p.suma}.`,
  });

  const PIEZAS = [5000, 1000, 100, 50], KS = ['a', 'b', 'c', 'e'];
  const cambio = p => R((p.paga - p.vale) * 1000);
  const justaDevuelta = p => { let r = cambio(p); const s = {}; PIEZAS.forEach((v, i) => { const n = Math.min(p.max[i], Math.floor(r / v)); s[KS[i]] = n; r -= n * v; }); return s; };
  const suma = v => PIEZAS.reduce((s, x, i) => s + x * R(v[KS[i]]), 0), cuantas = v => KS.reduce((s, k) => s + R(v[k]), 0);
  XG.figura('ct-devuelta-monedas', {
    ini: () => ({ a: 0, b: 0, c: 0, e: 0 }),
    manijas: p => ['billetes de 5 mil', 'billetes de 1 mil', 'monedas de 0.1 mil', 'monedas de 0.05 mil'].map((et, i) => ({ k: KS[i], min: 0, max: p.max[i], paso: 1, et })),
    ok: (v, p) => suma(v) === cambio(p) && cuantas(v) === cuantas(justaDevuelta(p)), sol: justaDevuelta,
    texto: p => { const s = justaDevuelta(p); return PIEZAS.map((x, i) => (s[KS[i]] ? `${s[KS[i]]} de ${N(x / 1000)}` : '')).filter(Boolean).join(', ') + ' (mil)'; }, alto: () => 290, ms: 900, pie: 'Arma la devuelta con la menor cantidad de piezas.',
    dib(v, K, p, f) {
      let h = K.t(170, 15, `compra ${p.vale} mil, pagas ${p.paga} mil`, 's ta');
      h += rango(R(v.a)).map(i => K.r(10 + i * 46, 28, 42, 24, 'fg', 4) + K.t(31 + i * 46, 45, '5', 's')).join('') + rango(R(v.b)).map(i => K.r(158 + i * 34, 28, 30, 24, 'fa', 4) + K.t(173 + i * 34, 45, '1', 's')).join('');
      h += rango(R(v.c)).map(i => K.c(22 + i * 22, 72, 10, 'ff') + K.t(22 + i * 22, 76, '.1', 's')).join('') + rango(R(v.e)).map(i => K.c(240 + i * 30, 72, 13, 'fc') + K.t(240 + i * 30, 76, '.05', 's')).join('');
      return h + K.f(f, K.t(170, 100, `entregas ${N(suma(v) / 1000)} mil`, suma(v) === cambio(p) ? 's to' : 's tf'));
    },
    aviso: (v, p) => { const t = suma(v), d = N(Math.abs(t - cambio(p)) / 1000); return t === cambio(p) ? 'El valor es justo, pero se puede con menos piezas: usa primero las grandes.' : `Entregas ${N(t / 1000)} mil: ${t < cambio(p) ? 'faltan' : 'sobran'} ${d} mil.`; },
    bien: (v, p) => `La devuelta es ${N(cambio(p) / 1000)} mil, con ${cuantas(v)} piezas.`,
  });

  // Rectángulo de a × b (una cifra entera y una decimal), cortado en enteros y décimos. 110 puntos por unidad.
  const ent = x => [Math.floor(x), R((x - Math.floor(x)) * 10) / 10];
  rotula('ct-area-decimales', {
    slots(p) { const [at] = ent(p.a), [bt] = ent(p.b), x = [36 + bt * 55, 36 + bt * 110 + ent(p.b)[1] * 55], y = [28 + at * 55, 28 + at * 110 + ent(p.a)[1] * 55]; return [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => ({ x: R(x[i]), y: R(y[j]), w: 44, h: 36 })).concat({ x: 170, y: 218, w: 84, h: 38 }); },
    metas: p => { const [at, au] = ent(p.a), [bt, bu] = ent(p.b); return [at * bt, at * bu, au * bt, au * bu, p.a * p.b].map(N); }, alto: () => 242,
    fondo(K, p, f) {
      const [at, au] = ent(p.a), [bt, bu] = ent(p.b), W = p.b * 110, H = p.a * 110, xm = 36 + bt * 110, ym = 28 + at * 110;
      let h = [[36, 28, xm - 36, ym - 28], [xm, 28, 36 + W - xm, ym - 28], [36, ym, xm - 36, 28 + H - ym], [xm, ym, 36 + W - xm, 28 + H - ym]].map(([x, y, w, a], k) => K.r(x, y, w, a, 'fc', 2) + K.f(4 * f - k, K.r(x, y, w, a, k % 3 ? 'fg' : 'fa', 2))).join('');
      h += rango(R(p.b * 10) - 1).map(i => K.l(36 + (i + 1) * 11, 28, 36 + (i + 1) * 11, 28 + H, 'ls')).join('') + rango(R(p.a * 10) - 1).map(i => K.l(36, 28 + (i + 1) * 11, 36 + W, 28 + (i + 1) * 11, 'ls')).join('');
      return h + K.l(xm, 24, xm, 28 + H, 'gr') + K.l(32, ym, 36 + W, ym, 'gr') + K.t(36 + bt * 55, 18, bt, 'ta') + K.t(xm + bu * 55, 18, N(bu), 'ta') + K.t(28, 33 + at * 55, at, 'tg', 'end') + K.t(30, ym + au * 55 + 5, N(au), 's tg', 'end') + K.t(114, 223, 'total', 's tm', 'end');
    },
  });
  XG.cuenta('ct-reparte-decimales', 56, (K, p) => rango(p.n).map(i => { const x = 170 + (i - (p.n - 1) / 2) * 34; return K.c(x, 18, 9, 'fa') + K.r(x - 10, 30, 20, 16, 'fa', 7); }).join(''));
  XG.renglones('ct-punto-estima', { w: 70, x: 282 });
  XG.frases('ct-compara-decimales');

  XG.tiros('ct-lanza-decimal', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 100, cara: v => N(v / 20), lee: v => N(v / 20) }), meta: t => R(t.r * 20), alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 20 + n * 60;
      let h = K.t(170, 28, t.s, 'B ta') + K.l(12, 104, 328, 104);
      for (let i = 0; i <= 50; i++) h += K.l(X(i / 10), i % 10 ? 101 : 95, X(i / 10), i % 10 ? 107 : 113, 'lm') + (i % 10 ? '' : K.t(X(i / 10), 131, i / 10, 's tm'));
      if (v == null) return h + K.c(X(0), 104, 7, 'fa');
      const n = v / 20, x = X(n * f);
      return h + K.c(x, 104 - 46 * Math.sin(Math.PI * f), 7, f >= 1 ? (v === R(t.r * 20) ? 'fo' : 'ff') : 'fa') + K.f(f >= 1 ? 1 : 0, K.t(Math.max(30, Math.min(310, x)), 80, N(n), 'b'));
    },
    falla: (t, v) => t.e?.[N(v / 20)] || (v / 20 > t.r ? `Cayó en ${N(v / 20)}: te pasaste.` : `Cayó en ${N(v / 20)}: te quedaste corto.`),
    cuenta: t => `$${t.c} = ${N(t.r)}$`, pie: 'Estira hasta el resultado y suelta: la ficha salta.',
  });
})();
;
//#archivo js/games/lectura-oracion-escena.js
// Ejercicios de «La Oración y sus Signos» (mundo pu-oracion, Preuniversitario): quién hace qué, dónde termina una idea y las
// palabras que voltean la frase. Armazones de hoja-kit.js y tres escenas propias sobre XG.juego (interruptor-no, mueve-coma,
// mueve-solo). Dibujos en pictogramas de línea que toman el color del tema (estilos .os-* en css/explora.css).
{
  const { esc, fmt, completo, zona, zonas, toca, hilos, ordena, pinta, regla, prende } = HOJA;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc, p.luz) : '');
  const mayus = s => s.charAt(0).toUpperCase() + s.slice(1);

  // -------------------------------------------------------------------------------------------------------- pictogramas
  const FIG = {
    persona: '<circle cx="24" cy="11" r="7"/><path d="M13 44V29q0-9 11-9t11 9v15M20 44V32M28 44V32"/>',
    nina: '<circle cx="24" cy="13" r="7"/><path d="M17 8q-6 4-5 12M31 8q6 4 5 12M16 36l8-15 8 15zM21 36v8M27 36v8"/>',
    mayor: '<circle cx="22" cy="11" r="7"/><path d="M12 44V29q0-9 10-9t10 9v15M35 27v17M31 27h4"/>',
    gente: '<circle cx="16" cy="13" r="6"/><circle cx="33" cy="13" r="6"/><path d="M7 42V29q0-8 9-8t9 8v13M24 42V29q0-8 9-8t9 8v13"/>',
    perro: '<path d="M8 22l6-9 4 9h14q6 0 6 7v13M18 22v20M32 32H18M38 29l5-8"/><circle cx="14" cy="24" r="1.5"/>',
    carreta: '<path d="M5 14h27l-4 16H11zM32 14l11-4"/><circle cx="19" cy="38" r="6"/>',
    fruta: '<circle cx="17" cy="30" r="10"/><circle cx="33" cy="33" r="8"/><path d="M17 20q0-7 7-9M33 25l3-6"/>',
    reja: '<path d="M8 8v34M40 8v34M8 14h32M8 36h32M16 14v22M24 14v22M32 14v22"/>',
    abierta: '<path d="M8 8v34M40 8v34M8 14l8 4v22l-8-4M40 14l-8 4v22l8-4"/>',
    bici: '<circle cx="12" cy="32" r="8"/><circle cx="36" cy="32" r="8"/><path d="M12 32l7-14h13l4 14M19 18l7 14h10M17 14h6M32 18l-2-6h6"/>',
    llave: '<circle cx="15" cy="24" r="9"/><path d="M24 24h19M36 24v8M43 24v6"/>',
    escoba: '<path d="M36 6L22 28M16 24l14 9-6 10q-9 0-16-8z"/>',
    brocha: '<path d="M10 8h24v12H10zM22 20v8M18 28h8v15h-8z"/>',
    balon: '<circle cx="24" cy="24" r="16"/><path d="M24 14l9 7-3 11H18l-3-11zM24 8v6M33 21l7-2M30 32l4 7M18 32l-4 7M15 21l-7-2"/>',
    regadera: '<path d="M12 20h18v22H12zM30 24l13-9M30 34l11-17M12 26q-9 3 0 11M17 20q4-10 9 0"/>',
    lupa: '<circle cx="20" cy="20" r="12"/><path d="M29 29l13 13"/>',
    noche: '<path d="M31 8a17 17 0 1 0 10 27A20 20 0 0 1 31 8z"/>',
    puente: '<path d="M4 26h40M8 26v-9M24 26v-9M40 26v-9M4 17h40M10 40q14-18 28 0"/>',
  };
  const pic = (k, cls = '') => `<svg class="os-pic ${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${FIG[k] || FIG.persona}</svg>`;
  const elenco = p => `<div class="os-elenco">${p.actores.map((a, i) => `<div class="os-actor" data-t="${i}" tabindex="0" role="button">${pic(a.pic)}<span>${esc(a.n)}</span></div>`).join('')}</div>`;
  const cajas = p => `<div class="os-cajas">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>`;
  const regl = (p, rot) => `<p class="hj-apuesta"><small>${rot}</small>${esc(p.base)}</p>`;
  const lineas = (p, T) => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => T(i, t)).join('')}</article>`;
  const arriba = p => `<p class="hj-apuesta"><small>las oraciones</small>${p.oraciones.map(esc).join(' ')}</p>`;

  // ------------------------------------------------------------------------------------------------- 1 · quién hace qué
  const palabras = f => f.split(' ');
  const limpia = w => w.replace(/[.,:;]/g, '');
  const claveW = p => p.renglones.flatMap((f, i) => palabras(f).map((_, k) => `${i}.${k}`));
  const palabraDe = (p, k) => { const [i, n] = k.split('.'); return limpia(palabras(p.renglones[+i])[+n]); };
  toca('lupa-verbo', {
    modo: 'subraya', claves: claveW, texto: p => `Los verbos: ${p.va.map(k => palabraDe(p, k)).join(' · ')}`,
    escena: (p, T) => `<div class="os-lupa">${pic('lupa')}<article class="hj-hoja os-frases">${p.renglones.map((f, i) => `<p>${palabras(f).map((w, k) => T(`${i}.${k}`, w)).join(' ')}</p>`).join('')}</article></div>${doc(p)}`,
    ayuda: 'Toca una palabra para ponerle la lupa; otro toque la quita.',
  });
  hilos('quien-lo-hace', {
    destinos: p => p.actores.length, rot: (p, i) => p.actores[i].n, escena: p => elenco(p) + doc(p),
    ayuda: 'Tira un hilo desde cada acción hasta quien la hace.',
  });
  pinta('pinta-oracion', { escena: (p, T) => arriba(p) + lineas(p, T) + doc(p) });

  // Quién hace y a quién le pasa: al poner las fichas, la escena se lee en orden.
  const plural = s => /^(los|las) /i.test(s);
  const aQuien = s => (/^el /i.test(s) ? `al ${s.slice(3)}` : `a ${s}`);
  zonas('voltea-escena', {
    rot: (p, i) => `${i % 2 ? 'le pasa' : 'lo hace'} (oración ${Math.floor(i / 2) + 1})`,
    escena: p => `${p.escenas.map((f, k) => `<section class="os-cambio"><p class="os-oracion">«${esc(f.t)}»</p><div class="os-flecha"><div>${pic('persona')}<small>quién lo hace</small>${zona(2 * k, '¿quién?', '', `quién lo hace en la oración ${k + 1}`)}</div><i aria-hidden="true"></i><div>${pic('persona', 'recibe')}<small>a quién le pasa</small>${zona(2 * k + 1, '¿a quién?', '', `a quién le pasa en la oración ${k + 1}`)}</div></div><p class="os-vivo" data-d="${k}" aria-live="polite"></p></section>`).join('')}${doc(p)}`,
    vivo: (root, p, s) => p.escenas.forEach((f, k) => {
      const en = z => p.fichas[s.en.indexOf(z)], a = en(2 * k), b = en(2 * k + 1);
      root.querySelector(`.os-vivo[data-d="${k}"]`).textContent = a && b ? `${mayus(a)} ${f.verbo[plural(a) ? 1 : 0]} ${aQuien(b)}.` : 'Llena los dos lados y la oración se escribe en orden.';
    }),
    ayuda: 'Pon quién lo hace y a quién le pasa. Sobra una ficha.',
  });

  // La oración se arma mirando el dibujo.
  const o = (x, y, r, c = '') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const d = (t, c = '') => `<path class="${c}" d="${t}"/>`;
  const DIBUJOS = {
    persigue: ['Una niña corre detrás de unas frutas que ruedan por el pasillo.',
      d('M8 108H312', 'tenue') + o(74, 36, 13) + d('M62 28q-14 2-18 12M66 25q-16-8-26 0M72 49l-8 30M64 79l-20 28M64 79l24 10 4 19M70 56l24 10 18-8M70 56l-24 4-12-12')
      + o(184, 95, 13, 'fruta') + o(232, 97, 11, 'fruta') + o(280, 99, 9, 'fruta') + d('M154 90h12M150 99h16M206 92h10M255 95h10', 'tenue')],
  };
  zonas('arma-dibujo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<figure class="os-dib"><svg viewBox="0 0 320 120" role="img" aria-label="${esc(DIBUJOS[p.dibujo][0])}">${DIBUJOS[p.dibujo][1]}</svg></figure><p class="hj-frase">${p.rot.map((r, i) => zona(i, r, 'en-linea')).join(' ')}.</p>${doc(p)}`,
    ayuda: 'Arma la oración que cuenta el dibujo. Sobran fichas.',
  });
  zonas('sujeto-margen', {
    rot: (p, i) => { const w = p.lineas[i][0].replace(/\.$/, '').split(' '); return `«${w.slice(0, 3).join(' ')}${w.length > 3 ? '…' : ''}»`; },
    escena: p => `<div class="hj-pares os-margenes">${p.lineas.map(([t, n], i) => `<p><small>párrafo ${n}</small> ${esc(t)} ${zona(i, '¿quién?', 'en-linea', `quién, en la oración ${i + 1}`)}</p>`).join('')}</div>${doc(p)}`,
    ayuda: 'Pon al margen quién hace la acción en cada oración. Sobra un nombre.',
  });
  zonas('misma-escena', { varias: true, rot: (p, i) => p.rot[i], escena: p => regl(p, 'la escena') + cajas(p) + doc(p) });
  regla('perilla-quien', { tras: p => doc(p) });

  // ------------------------------------------------------------------------------------------- 2 · dónde termina una idea
  const sueltas = p => p.chorro.split(' ');
  function escrito(p, cortes) {
    let nueva = true;
    return sueltas(p).map((w, i, l) => {
      const t = nueva ? mayus(w) : w, fin = cortes.includes(String(i)) || i === l.length - 1;
      nueva = fin;
      return fin ? `${t}.` : t;
    }).join(' ');
  }
  toca('corta-ideas', {
    modo: 'subraya', claves: p => sueltas(p).slice(0, -1).map((_, i) => i), texto: p => `Las ideas terminan en: ${p.va.map(i => sueltas(p)[+i]).join(' · ')}`,
    escena: (p, T) => `<article class="hj-hoja os-chorro"><p>${sueltas(p).map((w, i, l) => (i < l.length - 1 ? T(i, w) : esc(w))).join(' ')}</p></article><p class="os-vivo" aria-live="polite"></p>${doc(p)}`,
    vivo: (root, p, s) => { root.querySelector('.os-vivo').textContent = escrito(p, s.m); },
    ayuda: 'Toca la última palabra de cada idea: abajo aparece el punto.',
  });

  const claveF = p => p.cortadas.flatMap((f, i) => f.map((_, k) => `${i}.${k}`));
  const trozo = (p, k) => { const [i, n] = k.split('.'); return p.cortadas[+i][+n]; };
  // Lo que queda de una frase al plegar trozos: sin la coma que abría el dato.
  const queda = (f, i, m) => {
    const l = f.filter((_, k) => !m.includes(`${i}.${k}`)), t = l.map(x => (l.length < f.length ? x.replace(/,$/, '') : x)).join(' ');
    return t ? mayus(t) : 'No queda nada.';
  };
  toca('pliega-incisos', {
    modo: 'tacha', claves: claveF, texto: p => `Se pliegan: ${p.va.map(k => trozo(p, k).replace(/,$/, '')).join(' · ')}`,
    escena: (p, T) => `${p.cortadas.map((f, i) => `<article class="hj-hoja os-larga"><p>${f.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</p><p class="os-vivo" data-v="${i}" aria-live="polite"></p></article>`).join('')}${doc(p)}`,
    vivo: (root, p, s) => p.cortadas.forEach((f, i) => { root.querySelector(`.os-vivo[data-v="${i}"]`).textContent = `Queda: ${queda(f, i, s.m)}`; }),
    ayuda: 'Toca el dato que se puede plegar; otro toque lo devuelve.',
  });
  hilos('dato-a-quien', {
    destinos: p => p.actores.length, rot: (p, i) => p.actores[i].n, escena: p => elenco(p) + doc(p),
    ayuda: 'Tira un hilo desde cada dato hasta quien describe.',
  });
  zonas('cuenta-ideas', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  pinta('pinta-esqueleto', { escena: (p, T) => arriba(p) + lineas(p, T) + doc(p) });
  zonas('esqueleto-largo', {
    rot: (p, i) => p.rot[i],
    escena: p => `${regl(p, 'la frase larga')}<div class="os-hueso">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Deja solo el esqueleto de la frase. Sobran fichas.',
  });
  ordena('arma-vagones', {
    tiras: p => p.tiras,
    cabeza: () => '<p class="hj-apuesta"><small>una sola frase larga</small>La primera tira es la locomotora. Engancha los demás vagones guiándote por las comas y el punto.</p>',
  });

  // ----------------------------------------------------------------------------------- 3 · palabras que voltean la frase
  toca('pinta-gente', {
    modo: 'subraya', claves: p => p.gente.map((_, i) => i), texto: p => `La regla se cumple para: ${p.va.map(i => p.gente[+i].t).join(' · ')}`,
    escena: p => `${regl(p, 'la regla')}<div class="os-gente">${p.gente.map((g, i) => `<div class="hj-t" data-k="${i}" role="button" tabindex="0" aria-pressed="false">${pic(g.pic)}<span>${esc(g.t)}</span></div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Toca a cada persona que sí puede; otro toque la suelta.',
  });
  toca('apaga-negaciones', {
    modo: 'tacha', claves: claveF, texto: p => `Quedan así: ${p.afirma.join(' ')}`,
    escena: (p, T) => `${p.cortadas.map((f, i) => `<article class="hj-hoja os-larga"><p>${f.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</p><p class="os-vivo" data-v="${i}" aria-live="polite"></p></article>`).join('')}${doc(p)}`,
    vivo: (root, p, s) => p.cortadas.forEach((f, i) => { root.querySelector(`.os-vivo[data-v="${i}"]`).textContent = `Queda: ${queda(p.cortadas[i], i, s.m)}`; }),
    ayuda: 'Toca las dos negaciones que se cancelan en cada oración.',
  });
  hilos('caso-regla', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i],
    escena: p => `${regl(p, 'las reglas')}<div class="os-destinos">${p.destinos.map((t, i) => `<div class="os-destino d${i}" data-t="${i}" tabindex="0" role="button">${pic(i ? 'reja' : 'abierta')}<span>${esc(t)}</span></div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada caso hasta lo que le pasa según las reglas.',
  });
  zonas('dice-o-contrario', { varias: true, rot: (p, i) => p.rot[i], escena: p => regl(p, 'la regla') + cajas(p) + doc(p) });
  toca('falsa-palabra', {
    modo: 'subraya', claves: claveF, texto: p => `Hay que cambiar: ${p.va.map(k => trozo(p, k).replace(/[.,]$/, '')).join(' · ')}`,
    escena: (p, T) => `${p.cortadas.map((f, i) => `<article class="hj-hoja os-larga"><p>${f.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</p></article>`).join('')}${doc(p)}`,
    ayuda: 'En cada resumen, toca el trozo que lo vuelve falso.',
  });

  // ------------------------------------------------------------------------------------------------------ escenas propias
  // Cierre común: se marca fila por fila, se dice qué falló y, si hizo falta, se muestra la buena.
  function cierre(ui, root, p, bienEn, pintaTodo, buena) {
    return ok => {
      root.classList.add('hj-fin'); ui.nota('');
      const marca = () => p.filas.forEach((f, i) => { const el = root.querySelector(`[data-fila="${i}"]`); el.classList.remove('hj-mal', 'hj-bien'); el.classList.add(bienEn(i) ? 'hj-bien' : 'hj-mal'); });
      marca();
      const fin = () => { prende(root); ui.nota(p.bien); };
      if (ok) { XS.pop(); return ui.espera(500, fin); }
      XS.nope();
      ui.nota(p.mira[p.filas.findIndex((_, i) => !bienEn(i))] || '', true);
      ui.espera(2400, () => { ui.muestra(buena); pintaTodo(); marca(); fin(); });
    };
  }

  // Un interruptor de «no» en cada oración: la reja, la bicicleta o el perro cambian a la vez.
  const oracion = (f, on) => `${f.antes} ${on ? `${f.llave} ` : ''}${f.despues}`;
  const marcaDe = si => `<svg class="os-pic ${si ? 'si' : 'no'}" viewBox="0 0 48 48" aria-hidden="true">${si ? '<path d="M10 25l10 10 18-21"/>' : '<path d="M12 12l24 24M36 12L12 36"/>'}</svg>`;
  XG.juego('interruptor-no', {
    tipo: 'interruptor', ini: p => ({ v: p.filas.map(() => 0), t: false }), listo: s => s.t,
    ok: (s, p) => p.filas.every((f, i) => s.v[i] === f.va), sol: p => ({ v: p.filas.map(f => f.va), t: true }),
    texto: p => p.filas.map(f => oracion(f, f.va)).join(' '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj hj-interruptor-no"><div class="hj-esc">${p.filas.map((f, i) => `<section class="os-fila" data-fila="${i}"><div class="os-vista"></div><p></p><button type="button" class="os-llave" role="switch" aria-checked="false" data-i="${i}">«${esc(f.llave)}»</button></section>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild;
      const pintaTodo = () => p.filas.forEach((f, i) => {
        const el = root.querySelector(`[data-fila="${i}"]`), on = ui.s.v[i] === 1, b = el.querySelector('.os-llave');
        el.querySelector('.os-vista').innerHTML = pic(f.pic === 'reja' ? (on ? 'reja' : 'abierta') : f.pic) + marcaDe(!on);
        el.querySelector('p').textContent = oracion(f, on ? 1 : 0);
        b.setAttribute('aria-checked', on); b.classList.toggle('on', on); b.setAttribute('aria-label', `«${f.llave}» en la oración ${i + 1}`);
      });
      root.addEventListener('click', e => {
        const b = e.target.closest('.os-llave'); if (!b || ui.locked) return;
        const v = [...ui.s.v]; v[+b.dataset.i] ^= 1; ui.set({ v, t: true }); XS.pop(); pintaTodo();
      });
      pintaTodo(); ui.nota('Prende o apaga cada interruptor hasta que el dibujo diga lo mismo que las reglas.');
      return cierre(ui, root, p, i => ui.s.v[i] === p.filas[i].va, pintaTodo, { v: p.filas.map(f => f.va), t: true });
    },
  });

  // Un tablero común para arrastrar una ficha por los huecos de una frase (la coma o la palabra «solo»).
  function movil(nombre, d) {
    XG.juego(nombre, {
      tipo: 'mueve', ini: p => ({ c: p.filas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
      ok: (s, p) => p.filas.every((f, i) => s.c[i] === f.va), sol: p => ({ c: p.filas.map(f => f.va) }),
      texto: p => p.filas.map(f => d.frase(f, f.va)).join(' '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre}"><div class="hj-esc">${p.filas.map((f, i) => `<section class="os-fila os-movil" data-fila="${i}"><p class="os-pide">${esc(f.pide)}</p><div class="os-vista"></div><div class="os-huecos"></div><p class="os-vivo" aria-live="polite"></p><div class="os-mano"></div></section>`).join('')}${doc(p)}</div></div>`;
        const root = stage.firstChild, F = i => root.querySelector(`[data-fila="${i}"]`);
        const ficha = i => `<button type="button" class="hj-f os-ficha" data-c="${i}" aria-label="${d.ficha}, oración ${i + 1}">${d.cara}</button>`;
        const pintaTodo = () => p.filas.forEach((f, i) => {
          const el = F(i), pos = ui.s.c[i], foco = document.activeElement;
          const tenia = foco && el.contains(foco) ? foco.dataset.drop : null;
          el.querySelector('.os-vista').innerHTML = d.vista(f, pos);
          el.querySelector('.os-huecos').innerHTML = f.palabras.map((w, k) => {
            const hueco = d.hueco(f, k) ? `<span class="os-hueco${pos === k ? ' lleno' : ''}" data-drop="${i}:${k}" tabindex="0" role="button" aria-label="${d.sitio(f, k)}${pos === k ? ', aquí está' : ''}">${pos === k ? ficha(i) : ''}</span>` : '';
            return d.antes ? hueco + `<span class="os-w">${esc(w)}</span>` : `<span class="os-w">${esc(w)}</span>` + hueco;
          }).join('');
          el.querySelector('.os-vivo').textContent = d.frase(f, pos);
          el.querySelector('.os-mano').innerHTML = pos < 0 ? ficha(i) : '';
          if (tenia) el.querySelector(`[data-drop="${tenia}"]`)?.focus({ preventScroll: true });
        });
        const pon = (i, k) => { const c = [...ui.s.c]; c[i] = c[i] === k ? -1 : k; ui.set({ c }); XS.pop(); pintaTodo(); };
        XG.arrastra(ui, root, '[data-c]', {
          onDrop: (el, z) => { const [i, k] = z.dataset.drop.split(':').map(Number); if (i === +el.dataset.c && ui.s.c[i] !== k) pon(i, k); },
          onTap: () => {},
        });
        root.addEventListener('click', e => {
          if (ui.locked || root.dataset.dragged) return;
          const z = e.target.closest('[data-drop]'); if (!z) return;
          const [i, k] = z.dataset.drop.split(':').map(Number); pon(i, k);
        });
        root.addEventListener('keydown', e => { if (ui.locked || e.target.dataset?.drop == null || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); e.target.click(); });
        pintaTodo(); ui.nota(d.ayuda);
        return cierre(ui, root, p, i => ui.s.c[i] === p.filas[i].va, pintaTodo, { c: p.filas.map(f => f.va) });
      },
    });
  }
  const escena = lista => `<div class="os-tira">${lista.map(([k, cls, t]) => `<span class="os-cuadro ${cls || ''}">${pic(k)}<small>${esc(t)}</small></span>`).join('')}</div>`;
  // La coma va después de la palabra elegida; cada posición dibuja otra cosa.
  movil('mueve-coma', {
    ficha: 'la coma', cara: ',', antes: false, hueco: (f, k) => k < f.palabras.length - 1, sitio: (f, k) => `después de «${f.palabras[k]}»`,
    frase: (f, pos) => `${f.palabras.map((w, k) => (k === pos ? `${w},` : w)).join(' ')}.`,
    vista: (f, pos) => escena(f.vistas[pos < 0 ? 'sin' : pos]),
    ayuda: 'Arrastra la coma, o toca un hueco: el dibujo muestra lo que entiende quien lee.',
  });
  // «Solo» va antes del trozo elegido y el dibujo tacha las otras posibilidades de ese trozo.
  movil('mueve-solo', {
    ficha: 'la palabra solo', cara: 'solo', antes: true, hueco: () => true, sitio: (f, k) => `antes de «${f.palabras[k]}»`,
    // Con «solo» al comienzo, la primera palabra pasa a minúscula (salvo un nombre propio).
    frase: (f, pos) => `${mayus(f.palabras.map((w, k) => (k ? w : f.propio ? w : w.charAt(0).toLowerCase() + w.slice(1))).map((w, k) => (k === pos ? `solo ${w}` : w)).join(' '))}.`,
    vista: (f, pos) => escena(f.partes.flatMap(([k, t, otro, otroT], j) => (j === pos ? [[k, 'foco', t], [otro, 'fuera', otroT]] : [[k, '', t]]))),
    ayuda: 'Arrastra «solo», o toca un hueco: el dibujo tacha lo que la frase deja por fuera.',
  });
}
;
//#archivo js/games/corta-igual.js
// Corta igual (Preuniversitario UdeA, pu-cm-2; spec 2026-11-18-preuda-mundo-1): por qué hace falta un denominador
// común. Dos barras del mismo largo muestran a/b y c/d con pedazos de distinto tamaño: así no se pueden juntar. Un
// deslizador recorta las dos barras en n pedacitos iguales; si n no es múltiplo de los dos denominadores, los cortes
// nuevos no caen sobre los viejos (se ven en rojo). Cuando encajan en las dos, la tercera barra junta (o quita) los
// pedacitos y el juego escribe la cuenta: «1/2 + 1/3 = 3/6 + 2/6 = 5/6». Vale cualquier denominador común.
// params = { rounds: [{ a: [num, den], b: [num, den], op?: '+' | '-' }] }   state = { rounds: [{ n }] }
GAMES['corta-igual'] = (() => {
  const MAXN = 24, U = 1.5;   // la barra de la suma puede pasar de 1: caben hasta 1.5 unidades
  const fits = (r, n) => n % r.a[1] === 0 && n % r.b[1] === 0;
  const lcm = (a, b) => { let n = Math.max(a, b); while (n % a || n % b) n++; return n; };
  const sign = r => (r.op === '-' ? -1 : 1);
  const pieces = (r, n) => [r.a[0] * n / r.a[1], r.b[0] * n / r.b[1]];
  const text = (r, n) => { const [x, y] = pieces(r, n); return `${r.a[0]}/${r.a[1]} ${r.op === '-' ? '−' : '+'} ${r.b[0]}/${r.b[1]} = ${x}/${n} ${r.op === '-' ? '−' : '+'} ${y}/${n} = ${x + sign(r) * y}/${n}`; };
  const game = roundsGame({
    aspect: 1.36,
    init: () => ({ n: 1 }),
    ok: (s, r) => s.n > 1 && fits(r, s.n),
    solution: r => text(r, lcm(r.a[1], r.b[1])),
    prompt: r => `Recorta las dos barras en pedacitos iguales para ${r.op === '-' ? 'restar' : 'sumar'}`,
    foot: (r, s) => (s.n === 1 ? 'Los pedazos son de distinto tamaño: así no se pueden juntar' : fits(r, s.n) ? (s.n === lcm(r.a[1], r.b[1]) ? 'Encajan en las dos: es el denominador común más pequeño' : `Encajan; también sirve ${lcm(r.a[1], r.b[1])}, que es más pequeño`) : 'Los cortes nuevos no caen sobre los viejos'),
    layout(G) { G.x0 = 20; G.uw = (G.W - 40) / U; G.slY = G.H - 62; G.px = n => 26 + (n - 1) / (MAXN - 1) * (G.W - 52); },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, x0, uw } = G, ok = !VELO.on && fits(r, s.n), n = s.n;
      TK.label(p, C, ok && n > 1 ? text(r, n) : `${r.a[0]}/${r.a[1]} ${r.op === '-' ? '−' : '+'} ${r.b[0]}/${r.b[1]}`, G.W / 2, 108, G.locked ? (ok ? C.ok : C.bad) : ok && n > 1 ? C.ok : C.ink, 17, G.W - 20);
      const bar = (y, fr, col, lab) => {
        p.noStroke(); p.fill(col); p.rect(x0, y, uw * fr[0] / fr[1], 34, 5);
        p.noFill(); p.stroke(C.ink); p.strokeWeight(2); p.rect(x0, y, uw, 34, 5);
        for (let k = 1; k < fr[1]; k++) p.line(x0 + uw * k / fr[1], y, x0 + uw * k / fr[1], y + 34);
        // Los cortes nuevos: finos; en rojo los que no caen sobre un corte viejo cuando no encaja.
        if (n > 1) for (let k = 1; k < n; k++) { const old = (k * fr[1]) % n === 0; if (old) continue; p.stroke(n % fr[1] ? C.bad : C.bg); p.strokeWeight(1.5); p.line(x0 + uw * k / n, y + 2, x0 + uw * k / n, y + 32); }
        TK.label(p, C, lab, x0 + uw + 26, y + 17, n > 1 && n % fr[1] ? C.bad : C.mute, 13, 60);
      };
      bar(138, r.a, C.sky, n > 1 && n % r.a[1] === 0 ? `${r.a[0] * n / r.a[1]}/${n}` : `${r.a[0]}/${r.a[1]}`);
      bar(186, r.b, C.coral, n > 1 && n % r.b[1] === 0 ? `${r.b[0] * n / r.b[1]}/${n}` : `${r.b[0]}/${r.b[1]}`);
      // La barra del resultado: aparece cuando los pedacitos son del mismo tamaño.
      const y = 248;
      p.noFill(); p.stroke(C.line); p.strokeWeight(2); p.rect(x0, y, uw, 34, 5);
      if (ok && n > 1) {
        const [a, b] = pieces(r, n), w = uw / n, tot = a + sign(r) * b;
        for (let k = 0; k < (r.op === '-' ? a : a + b); k++) { const gone = r.op === '-' && k >= tot; p.stroke(C.bg); p.strokeWeight(1.5); p.fill(gone ? C.line : k < a ? C.sky : C.coral); p.rect(x0 + k * w, y, w, 34, 3); if (gone) { p.stroke(C.bad); p.strokeWeight(2); p.line(x0 + k * w + 3, y + 4, x0 + (k + 1) * w - 3, y + 30); } }
        TK.label(p, C, `${tot}/${n}`, x0 + uw + 26, y + 17, C.ok, 14, 60);
      } else TK.label(p, C, 'todavía no se pueden juntar', x0 + uw / 2, y + 17, C.mute, 12, uw - 10);
      // Deslizador: en cuántos pedacitos se recorta cada barra.
      const sy = G.slY;
      p.stroke(C.line); p.strokeWeight(6); p.line(G.px(1), sy, G.px(MAXN), sy);
      for (let k = 1; k <= MAXN; k++) { p.stroke(C.bg); p.strokeWeight(1.5); p.line(G.px(k), sy - 3, G.px(k), sy + 3); if (k === 1 || k % 2 === 0) { p.noStroke(); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(9); p.textAlign(p.CENTER, p.CENTER); p.text(k, G.px(k), sy + 24); } }
      TK.label(p, C, 'pedacitos por barra', G.W / 2, sy - 26, C.mute, 11, 200);
      p.stroke(n === 1 ? C.mute : ok ? C.ok : C.bad); p.strokeWeight(3); p.fill(C.cream); p.circle(G.px(n), sy, 30);
      p.noStroke(); p.fill(inkOn(C.cream, C.ink)); p.textStyle(p.BOLD); p.textSize(13); p.textAlign(p.CENTER, p.CENTER); p.text(n, G.px(n), sy + 1);
    },
    press(G, x, y) { if (Math.abs(y - G.slY) > 30) return false; G.dragging = true; game.setN(G, x); return true; },
    drag(G, x) { if (!G.dragging) return false; game.setN(G, x); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.px(G.s.n), y: G.slY }, to: { x: G.px(G.s.n < 8 ? 10 : 4), y: G.slY }, text: 'Arrastra: recorta las barras en pedacitos', ty: G.slY - 50 }),
    peek: G => ({ slY: G.slY, px: [...Array(MAXN).keys()].map(i => G.px(i + 1)) }),
  });
  game.setN = (G, x) => { const n = Math.max(1, Math.min(MAXN, Math.round(1 + (x - 26) / (G.W - 52) * (MAXN - 1)))); if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { fits, lcm, text });
})();
;
//#archivo js/games/geo-kit.js
// Piezas de dibujo de los juegos de geometría del Preuniversitario UdeA (spec 2026-11-18-preuda-geometria). Va después
// de kit.js. Los ángulos van en grados, en sentido antihorario desde la derecha, como en el cuaderno.
const GEO = (() => {
  const rad = d => d * Math.PI / 180;
  // Punto a distancia r de (x, y) en la dirección d.
  const at = (x, y, r, d) => [x + r * Math.cos(rad(d)), y - r * Math.sin(rad(d))];
  // Dirección (0 a 360) en la que queda (x, y) visto desde (x0, y0).
  const angOf = (x0, y0, x, y) => (Math.atan2(y0 - y, x - x0) * 180 / Math.PI + 360) % 360;
  const snap = (v, s) => Math.round(v / s) * s;
  // Sector de a0 a a1 (a0 < a1) con su medida escrita afuera: así se «ve» un ángulo.
  function wedge(p, C, x, y, r, a0, a1, col, label, lr) {
    if (a1 - a0 < 0.5) return;
    const c = p.color(col); c.setAlpha(80);
    p.noStroke(); p.fill(c); p.arc(x, y, 2 * r, 2 * r, -rad(a1), -rad(a0), p.PIE);
    p.noFill(); p.stroke(col); p.strokeWeight(2); p.arc(x, y, 2 * r, 2 * r, -rad(a1), -rad(a0));
    if (label != null) { const [lx, ly] = at(x, y, lr ?? r + 15, (a0 + a1) / 2); TK.label(p, C, String(label), lx, ly, col, 13, 64); }
  }
  // Recta que pasa por (x, y) con dirección d, de largo 2·len.
  function line(p, x, y, len, d, col, w = 3) { const [a, b] = at(x, y, len, d), [c, e] = at(x, y, len, d + 180); p.stroke(col); p.strokeWeight(w); p.line(a, b, c, e); }
  // Manija para arrastrar: un punto con aro.
  function knob(p, C, x, y, col) { p.stroke(col); p.strokeWeight(3); p.fill(C.cream); p.circle(x, y, 22); }
  return { rad, at, angOf, snap, wedge, line, knob };
})();
;
//#archivo js/games/tijera-angulos.js
// Tijera de ángulos (Preuniversitario UdeA, pu-ge-1; spec 2026-11-18-preuda-geometria): dos rectas que se cruzan
// forman cuatro ángulos. Una recta está quieta; la otra se gira arrastrando su punta. El ángulo azul (el que se abre)
// muestra su medida en vivo; el ángulo por el que pregunta la ronda dice «?» hasta comprobar: hay que deducirlo.
//   'opp'  : el opuesto por el vértice debe medir `given`      → el azul mide lo mismo
//   'sup'  : el vecino (suplementario) debe medir `given`      → azul = 180 − given
//   'comp' : entre la recta y la vertical debe haber `given`   → azul = 90 − given (complementarios)
//   'ratio': el vecino debe ser `k` veces el azul              → azul = 180 / (k + 1)
// params = { rounds: [{ kind, given?, k? }] }   state = { rounds: [{ a }] }   (a de 5° en 5°, entre 5° y 175°)
GAMES['tijera-angulos'] = (() => {
  const want = r => (r.kind === 'opp' ? r.given : r.kind === 'sup' ? 180 - r.given : r.kind === 'comp' ? 90 - r.given : 180 / (r.k + 1));
  const PROMPT = {
    opp: r => `Abre la tijera: el ángulo opuesto al azul debe medir ${r.given}°`,
    sup: r => `Abre la tijera: el ángulo vecino del azul debe medir ${r.given}°`,
    comp: r => `El ángulo verde, hasta la vertical, debe medir ${r.given}°`,
    ratio: r => `El ángulo vecino debe ser ${r.k === 2 ? 'el doble' : r.k === 3 ? 'el triple' : `${r.k} veces`} del azul`,
  };
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ a: 100 }),
    ok: (s, r) => s.a === want(r),
    solution: r => `azul = ${want(r)}°`,
    prompt: r => PROMPT[r.kind](r),
    foot: r => (r.kind === 'opp' ? 'Los opuestos por el vértice son iguales' : r.kind === 'comp' ? 'Complementarios: suman 90°' : 'Los vecinos son suplementarios: suman 180°'),
    layout(G) { G.ox = G.W / 2; G.oy = (112 + G.H - 30) / 2 + 8; G.R = Math.min(G.W * 0.4, (G.H - 170) / 2); },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, ox, oy, R } = G, a = s.a, show = G.locked, q = v => (show ? `${v}°` : '?');
      // Los cuatro ángulos: azul y su opuesto, el vecino y su opuesto.
      GEO.wedge(p, C, ox, oy, 46, 0, a, C.sky, `${a}°`);
      if (r.kind === 'comp') {
        p.stroke(C.mute); p.strokeWeight(2); p.drawingContext.setLineDash([5, 5]); p.line(ox, oy, ox, oy - R); p.drawingContext.setLineDash([]);
        if (a < 90) GEO.wedge(p, C, ox, oy, 62, a, 90, C.mint, q(90 - a), 78);
        p.noFill(); p.stroke(C.mute); p.strokeWeight(1.5); p.rect(ox, oy - 12, 12, 12);
      } else {
        GEO.wedge(p, C, ox, oy, 38, a, 180, C.coral, r.kind === 'opp' ? null : q(180 - a));
        GEO.wedge(p, C, ox, oy, 46, 180, 180 + a, C.sky, r.kind === 'opp' ? q(a) : null);
        GEO.wedge(p, C, ox, oy, 38, 180 + a, 360, C.coral, null);
      }
      GEO.line(p, ox, oy, R, 0, C.ink);
      GEO.line(p, ox, oy, R, a, G.locked ? (a === want(r) ? C.ok : C.bad) : C.ink);
      drawDot(p, C, ox, oy, 9, C.ink);
      const [kx, ky] = GEO.at(ox, oy, R, a); G.kx = kx; G.ky = ky;
      GEO.knob(p, C, kx, ky, C.sky);
    },
    press(G, x, y) { if (Math.hypot(x - G.ox, y - G.oy) < 24 || y < 96 || y > G.H - 26) return false; G.dragging = true; game.turn(G, x, y); return true; },
    drag(G, x, y) { if (!G.dragging) return false; game.turn(G, x, y); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.kx, y: G.ky }, to: (([x, y]) => ({ x, y }))(GEO.at(G.ox, G.oy, G.R, G.s.a > 90 ? 50 : 130)), text: 'Arrastra la punta para girar la recta', ty: G.H - 44 }),
    peek: G => ({ o: [G.ox, G.oy], R: G.R, want: want(G.r) }),
  });
  // El dedo fija la dirección de la recta (una recta no tiene «lado»: 200° es lo mismo que 20°).
  game.turn = (G, x, y) => { let a = GEO.snap(GEO.angOf(G.ox, G.oy, x, y) % 180, 5); a = Math.max(5, Math.min(175, a)); if (a !== G.s.a || !G.touched[G.cur]) { G.s.a = a; G.touch(); } };
  return Object.assign(game, { want });
})();
;
//#archivo js/games/apice-triangulo.js
// Mueve el vértice (Preuniversitario UdeA, pu-ge-1 y pu-ge-2; spec 2026-11-18-preuda-geometria): un triángulo con la
// base quieta y el vértice de arriba suelto. Al arrastrarlo cambian los tres ángulos, pero su suma no: siempre 180°.
//   mode 'falta': se piden el ángulo A y el de arriba, C. El de arriba muestra «?»: hay que deducir B = 180 − A − C.
//   mode 'tipo' : hay que dejar el triángulo del tipo pedido (isósceles, rectángulo, equilátero u obtusángulo) con el
//                 ángulo A dado; los lados iguales se marcan con rayitas y el ángulo recto con su cuadrito.
// Los ángulos de la base saltan de 5° en 5°.
// params = { rounds: [{ mode: 'falta', A, C } | { mode: 'tipo', tipo, A }] }   state = { rounds: [{ A, B }] }
GAMES['apice-triangulo'] = (() => {
  const C3 = s => 180 - s.A - s.B;
  const TIPO = {
    isosceles: s => s.A === s.B || s.A === C3(s) || s.B === C3(s),
    rectangulo: s => s.A === 90 || s.B === 90 || C3(s) === 90,
    equilatero: s => s.A === 60 && s.B === 60,
    obtusangulo: s => Math.max(s.A, s.B, C3(s)) > 90,
  };
  const NOMBRE = { isosceles: 'isósceles', rectangulo: 'rectángulo', equilatero: 'equilátero', obtusangulo: 'obtusángulo' };
  const okOf = (s, r) => (r.mode === 'falta' ? s.A === r.A && C3(s) === r.C : s.A === r.A && TIPO[r.tipo](s) && (!r.y || TIPO[r.y](s)));
  // Una respuesta que sirve (para la solución y las pruebas).
  function answer(r) {
    if (r.mode === 'falta') return { A: r.A, B: 180 - r.A - r.C };
    for (let B = 10; B <= 160 - r.A; B += 5) if (okOf({ A: r.A, B }, r)) return { A: r.A, B };
    return null;
  }
  const game = roundsGame({
    aspect: 1.28,
    init: () => ({ A: 50, B: 25 }),
    ok: okOf,
    solution: r => { const a = answer(r); return `${a.A}°, ${a.B}° y ${180 - a.A - a.B}°`; },
    prompt: r => (r.mode === 'falta' ? `Arma un triángulo con A = ${r.A}° y C = ${r.C}°` : `Arma un triángulo ${NOMBRE[r.tipo]}${r.y ? ` y ${NOMBRE[r.y]}` : ''} con A = ${r.A}°`),
    foot: (r, s) => (r.mode === 'falta' ? 'Los tres ángulos siempre suman 180°' : `${s.A}° + ${s.B}° + ${C3(s)}° = 180°`),
    layout(G) { G.ax = 36; G.bx = G.W - 36; G.by = G.H - 78; },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, ax, bx, by } = G, c = C3(s), base = bx - ax;
      // El vértice de arriba sale de los dos ángulos de la base.
      const ta = Math.tan(GEO.rad(s.A)), tb = Math.tan(GEO.rad(s.B));
      let x = s.A === 90 ? 0 : s.B === 90 ? base : base * tb / (ta + tb), h = s.A === 90 ? base * tb : x * ta;
      // Si el triángulo es muy alto, se dibuja a escala para que quepa.
      const k = Math.min(1, (by - 118) / h), sx = ax + (base * (1 - k)) / 2, A = [sx, by], B = [sx + base * k, by], V = [sx + x * k, by - h * k];
      G.A = A; G.B = B; G.V = V;
      const col = G.locked ? (okOf(s, r) ? C.ok : C.bad) : C.ink, c3 = p.color(C.sun); c3.setAlpha(40);
      p.fill(c3); p.stroke(col); p.strokeWeight(3); p.triangle(A[0], A[1], B[0], B[1], V[0], V[1]);
      const dirAV = GEO.angOf(A[0], A[1], V[0], V[1]), dirBV = GEO.angOf(B[0], B[1], V[0], V[1]), dirVA = (dirAV + 180) % 360, dirVB = (dirBV + 180) % 360;
      GEO.wedge(p, C, A[0], A[1], 26, 0, dirAV, C.sky, `${s.A}°`, 42);
      GEO.wedge(p, C, B[0], B[1], 26, dirBV, 180, C.coral, `${s.B}°`, 42);
      GEO.wedge(p, C, V[0], V[1], 22, dirVA, dirVB, C.mint, r.mode === 'falta' && !G.locked ? '?' : `${c}°`, 38);
      // El cuadrito del ángulo recto.
      p.noFill(); p.stroke(C.ink); p.strokeWeight(1.5);
      if (s.A === 90) p.rect(A[0], A[1] - 10, 10, 10); if (s.B === 90) p.rect(B[0] - 10, B[1] - 10, 10, 10);
      if (c === 90) { p.push(); p.translate(V[0], V[1]); p.rotate(-GEO.rad(dirVA)); p.rect(0, -10, 10, 10); p.pop(); }
      TK.label(p, C, 'A', A[0] - 12, A[1] + 14, C.mute, 13, 20); TK.label(p, C, 'B', B[0] + 12, B[1] + 14, C.mute, 13, 20); TK.label(p, C, 'C', V[0], V[1] - 26, C.mute, 13, 20);
      // Rayitas en los lados iguales (frente a ángulos iguales).
      const tick = (P, Q) => { const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, d = GEO.angOf(P[0], P[1], Q[0], Q[1]) + 90, [a, b] = GEO.at(mx, my, 7, d), [e, f] = GEO.at(mx, my, 7, d + 180); p.stroke(C.ink); p.strokeWeight(2.5); p.line(a, b, e, f); };
      if (r.mode === 'tipo') { if (s.A === s.B) { tick(A, V); tick(B, V); } if (s.A === c) { tick(B, V); tick(A, B); } if (s.B === c) { tick(A, V); tick(A, B); } }
      GEO.knob(p, C, V[0], V[1], C.mint);
    },
    press(G, x, y) { if (y < 96 || y > G.by + 6) return false; G.dragging = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.dragging) return false; game.move(G, x, y); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.V[0], y: G.V[1] }, to: { x: G.W / 2 + (G.V[0] > G.W / 2 ? -50 : 50), y: Math.max(140, G.V[1] - 30) }, text: 'Arrastra el vértice de arriba', ty: G.H - 44 }),
    peek: G => ({ A: G.A, B: G.B, V: G.V }),
  });
  // El dedo fija los dos ángulos de la base (de 5° en 5°); el de arriba es lo que falta para 180°.
  game.move = (G, x, y) => {
    const a = GEO.angOf(G.ax, G.by, x, y), b = 180 - GEO.angOf(G.bx, G.by, x, y);
    let A = Math.max(10, Math.min(150, GEO.snap(a > 180 ? 10 : a, 5))), B = Math.max(10, Math.min(150, GEO.snap(b < 0 || b > 180 ? 10 : b, 5)));
    if (A + B > 170) B = 170 - A;
    if (A !== G.s.A || B !== G.s.B || !G.touched[G.cur]) { G.s.A = A; G.s.B = B; G.touch(); }
  };
  return Object.assign(game, { okOf, answer });
})();
;
//#archivo js/games/suma-poligono.js
// Parte el polígono (Preuniversitario UdeA, pu-ge-1; spec 2026-11-18-preuda-geometria): por qué los ángulos de un
// polígono de n lados suman (n − 2)·180°. Desde el vértice marcado se arrastran diagonales hasta los demás vértices:
// el polígono queda partido en triángulos, cada uno vale 180° y el juego lleva la cuenta. Hay que trazarlas todas.
// params = { rounds: [{ n }] }   state = { rounds: [{ d: [vértices unidos con el 0] }] }
GAMES['suma-poligono'] = (() => {
  const NOM = { 4: 'cuadrilátero', 5: 'pentágono', 6: 'hexágono', 7: 'heptágono', 8: 'octágono' };
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ d: [] }),
    ok: (s, r) => s.d.length === r.n - 3,
    answered: s => s.d.length > 0,
    solution: r => `${r.n - 2} triángulos: ${r.n - 2} · 180° = ${(r.n - 2) * 180}°`,
    prompt: r => `Parte el ${NOM[r.n]} en triángulos con diagonales desde el punto`,
    foot: (r, s) => (s.d.length === r.n - 3 ? `Regular: cada ángulo mide ${(r.n - 2) * 180}° ÷ ${r.n} ${Number.isInteger((r.n - 2) * 180 / r.n) ? '=' : '≈'} ${Math.round((r.n - 2) * 1800 / r.n) / 10}°` : 'Arrastra desde el punto hasta otro vértice'),
    layout(G) { G.cx = G.W / 2; G.cy = (128 + G.H - 34) / 2 + 6; G.R = Math.min(G.W * 0.38, (G.H - 190) / 2); },
    enter(G) { G.line = null; },
    draw(G) {
      const { p, C, r, s, cx, cy, R } = G, V = Array.from({ length: r.n }, (_, i) => GEO.at(cx, cy, R, 90 - i * 360 / r.n)), tri = s.d.length + 1, done = s.d.length === r.n - 3;
      G.V = V;
      // Solo se cuentan triángulos cuando todas las piezas lo son: antes, alguna pieza todavía tiene más de tres lados.
      TK.label(p, C, done ? `${tri} triángulos: ${tri} · 180° = ${tri * 180}°` : `${tri} ${tri === 1 ? 'pieza' : 'piezas'}: aún no son todas triángulos`, G.W / 2, 108, G.locked ? (done ? C.ok : C.bad) : done && !VELO.on ? C.ok : C.ink, 17, G.W - 24);
      // Los triángulos del abanico, cada uno de un tono, cuando ya están todas las diagonales de en medio.
      const cuts = [1, ...[...s.d].sort((a, b) => a - b), r.n - 1], cols = [C.sky, C.mint, C.coral, C.sun];
      for (let k = 0; k < cuts.length - 1; k++) {
        const full = cuts[k + 1] - cuts[k] === 1, c = p.color(cols[k % 4]); c.setAlpha(full ? 110 : 40);
        p.noStroke(); p.fill(c); p.beginShape(); p.vertex(V[0][0], V[0][1]); for (let i = cuts[k]; i <= cuts[k + 1]; i++) p.vertex(V[i][0], V[i][1]); p.endShape(p.CLOSE);
      }
      p.noFill(); p.stroke(C.ink); p.strokeWeight(3); p.beginShape(); V.forEach(v => p.vertex(v[0], v[1])); p.endShape(p.CLOSE);
      p.stroke(C.ink); p.strokeWeight(2); s.d.forEach(i => p.line(V[0][0], V[0][1], V[i][0], V[i][1]));
      if (G.line) { p.stroke(C.brand); p.strokeWeight(2.5); p.drawingContext.setLineDash([6, 5]); p.line(V[0][0], V[0][1], G.line.x, G.line.y); p.drawingContext.setLineDash([]); }
      V.forEach((v, i) => { if (i > 1 && i < r.n - 1 && !s.d.includes(i)) { p.noFill(); p.stroke(C.brand); p.strokeWeight(2); p.circle(v[0], v[1], 18); } else if (i) drawDot(p, C, v[0], v[1], 7, C.ink); });
      GEO.knob(p, C, V[0][0], V[0][1], C.brand);
    },
    press(G, x, y) { if (Math.hypot(x - G.V[0][0], y - G.V[0][1]) > 30) return false; G.line = { x, y }; return true; },
    drag(G, x, y) { if (!G.line) return false; G.line.x = x; G.line.y = y; return true; },
    release(G, x, y) {
      if (!G.line) return; G.line = null;
      const i = G.V.findIndex((v, k) => k > 1 && k < G.r.n - 1 && Math.hypot(x - v[0], y - v[1]) < 28);
      if (i > 0 && !G.s.d.includes(i)) { G.s.d.push(i); G.touch(); }
    },
    demo(G) { const i = [...Array(G.r.n).keys()].find(k => k > 1 && k < G.r.n - 1 && !G.s.d.includes(k)); return i ? { from: { x: G.V[0][0], y: G.V[0][1] }, to: { x: G.V[i][0], y: G.V[i][1] }, text: 'Arrastra del punto a otro vértice', ty: G.H - 44 } : null; },
    peek: G => ({ V: G.V }),
  });
  return game;
})();
;
//#archivo js/games/escalera-pared.js
// La escalera y la pared (Preuniversitario UdeA, pu-ge-2; spec 2026-11-18-preuda-geometria): una escalera de largo
// fijo apoyada en una pared. Se arrastra su pie por el piso: la punta sube o baja sola, porque el largo no cambia.
// Hay que dejar la punta justo en la ventana. La distancia del pie, la altura y el largo forman un triángulo
// rectángulo: d² + h² = L². El juego muestra d y h mientras se arrastra.
// params = { rounds: [{ L, h }] }   (h: altura de la ventana; d sale entero)   state = { rounds: [{ d }] }
GAMES['escalera-pared'] = (() => {
  const need = r => Math.sqrt(r.L * r.L - r.h * r.h);
  const game = roundsGame({
    aspect: 1.4,
    init: r => ({ d: 1 }),
    ok: (s, r) => s.d === need(r),
    solution: r => `pie a ${need(r)} m de la pared`,
    prompt: r => `La escalera mide ${r.L} m. Llévala hasta la ventana, a ${r.h} m`,
    foot: (r, s) => `pie² + altura² = ${s.d * s.d} + ${(r.L * r.L - s.d * s.d)} = ${r.L * r.L}`,
    layout(G) { G.wx = 44; G.fy = G.H - 70; },
    enter(G) { G.dragging = false; },
    draw(G) {
      const { p, C, r, s, wx, fy } = G, u = G.u = Math.min((G.W - 80) / r.L, (fy - 124) / r.L), h = Math.sqrt(r.L * r.L - s.d * s.d), ok = !VELO.on && s.d === need(r);
      // Pared con marcas de metro, piso y ventana.
      p.stroke(C.ink); p.strokeWeight(4); p.line(wx, fy, wx, fy - r.L * u - 8); p.line(wx - 8, fy, G.W - 14, fy);
      p.strokeWeight(1.5); p.stroke(C.line); for (let i = 1; i <= r.L; i++) { p.line(wx - 5, fy - i * u, wx, fy - i * u); p.line(wx + i * u, fy, wx + i * u, fy + 5); }
      const wy = fy - r.h * u;
      p.noFill(); p.stroke(C.ok); p.strokeWeight(2.5); p.rect(wx - 22, wy - 12, 18, 24, 3); p.line(wx - 13, wy - 12, wx - 13, wy + 12);
      TK.label(p, C, `${r.h} m`, wx - 13, wy - 22, C.ok, 11, 40);
      // La escalera: dos largueros y peldaños.
      const fx = wx + s.d * u, ty = fy - h * u, col = G.locked ? (ok ? C.ok : C.bad) : ok ? C.ok : C.sun;
      p.stroke(col); p.strokeWeight(5); p.line(fx, fy, wx, ty);
      p.stroke(C.bg); p.strokeWeight(2); for (let i = 1; i < r.L; i++) { const k = i / r.L, x = fx + (wx - fx) * k, y = fy + (ty - fy) * k, a = Math.atan2(ty - fy, wx - fx) + Math.PI / 2; p.line(x - 3 * Math.cos(a), y - 3 * Math.sin(a), x + 3 * Math.cos(a), y + 3 * Math.sin(a)); }
      TK.label(p, C, `${r.L} m`, (fx + wx) / 2 + 18, (fy + ty) / 2 - 10, C.N, 13, 50);
      // Las dos medidas, en vivo.
      p.stroke(C.sky); p.strokeWeight(3); p.line(wx, fy + 14, fx, fy + 14);
      TK.label(p, C, `pie: ${s.d} m`, (wx + fx) / 2 + 10, fy + 30, C.sky, 13, 110);
      p.stroke(C.coral); p.strokeWeight(3); p.line(wx + 9, fy, wx + 9, ty);
      TK.label(p, C, `altura: ${Number.isInteger(h) ? h : h.toFixed(1)} m`, wx + 62, Math.min(fy - 16, Math.max(ty + 14, 132)), C.coral, 13, 110);
      G.fx = fx; GEO.knob(p, C, fx, fy, C.sky);
    },
    press(G, x, y) { if (Math.abs(y - G.fy) > 34) return false; G.dragging = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.dragging) return false; game.move(G, x); return true; },
    release(G) { G.dragging = false; },
    demo: G => ({ from: { x: G.fx, y: G.fy }, to: { x: G.fx + 4 * G.u, y: G.fy }, text: 'Arrastra el pie de la escalera', ty: 106 }),
    peek: G => ({ wx: G.wx, fy: G.fy, u: G.u, need: need(G.r) }),
  });
  game.move = (G, x) => { const d = Math.max(0, Math.min(G.r.L, Math.round((x - G.wx) / G.u))); if (d !== G.s.d || !G.touched[G.cur]) { G.s.d = d; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/voltea-flecha.js
// Voltea la flecha (Preuniversitario UdeA, pu-cm-1; spec 2026-11-18-preuda-enteros): la regla de los signos se ve.
// Una flecha de tamaño a sale del 0. Con un deslizador se elige el multiplicador b: la flecha se repite |b| veces
// (se estira) y, si b es negativo, toda la cadena se refleja en el 0 (se voltea). Hay que llevar la punta al aro. Si a
// ya es negativa y b también, la cadena se voltea hacia la derecha: negativo por negativo, positivo. Estilo de la
// «balanza»: todo cambia en vivo mientras se arrastra, sin vidas ni reloj.
// params = { rounds: [{ a, target }] }   state = { rounds: [{ b }] }   (b entero de −6 a 6)
GAMES['voltea-flecha'] = (() => {
  const m = TK.minusTxt, B = 6;
  const par = v => (v < 0 ? `(${m(v)})` : String(v));
  const range = r => Math.max(15, Math.ceil((Math.max(Math.abs(r.target), Math.abs(r.a) * 3) + 2) / 5) * 5);
  const game = roundsGame({
    aspect: 1.32,
    init: () => ({ b: 1 }),
    ok: (s, r) => r.a * s.b === r.target,
    solution: r => `${par(r.a)} · ${par(r.target / r.a)} = ${m(r.target)}`,
    prompt: r => `Estira y voltea la flecha de ${m(r.a)} hasta llegar a ${m(r.target)}`,
    foot: (r, s) => (s.b < 0 ? 'Multiplicador negativo: la cadena se refleja en el 0' : s.b === 0 ? 'Por 0 no queda flecha' : 'Multiplicador positivo: solo se estira'),
    layout(G) {
      const R = range(G.r);
      G.L = { x0: 18, x1: G.W - 18, min: -R, max: R, y: 262 };
      G.X = v => G.L.x0 + (v + R) / (2 * R) * (G.L.x1 - G.L.x0);
      G.slY = G.H - 66; G.bx = b => 30 + (b + B) / (2 * B) * (G.W - 60);
    },
    enter(G) { G.dragging = false; game.layoutOf(G); },
    draw(G) {
      const { p, C, r, s, L, X } = G, R = L.max, v = r.a * s.b, ok = !VELO.on && v === r.target, clampV = x => Math.max(-R, Math.min(R, x));
      const col = G.locked ? (ok ? C.ok : C.bad) : ok ? C.ok : v < 0 ? C.coral : C.sky;
      TK.label(p, C, `${par(r.a)} · ${par(s.b)} = ${m(v)}`, G.W / 2, 104, G.locked ? (ok ? C.ok : C.bad) : ok ? C.ok : C.ink, 20, G.W - 24);
      drawNumLine(p, C, L, { step: 1, every: 5, size: 11 });
      // El espejo en el 0.
      p.stroke(C.mute); p.strokeWeight(1.5); p.drawingContext.setLineDash([5, 5]); p.line(X(0), L.y - 104, X(0), L.y + 8); p.drawingContext.setLineDash([]);
      TK.label(p, C, 'espejo', X(0), L.y - 114, C.mute, 10, 60);
      // El aro donde debe quedar la punta.
      const tx = X(r.target);
      p.noFill(); p.stroke(C.ok); p.strokeWeight(2.5); p.circle(tx, L.y - 34, 26);
      TK.label(p, C, m(r.target), tx, L.y - 58, C.ok, 12, 40);
      // La flecha original (arriba, delgada): es la pieza que se repite.
      const arrowTo = (x0, x1, y, c, w, head = 8) => { if (Math.abs(x1 - x0) < 1) return; p.stroke(c); p.strokeWeight(w); p.line(x0, y, x1, y); const d = Math.sign(x1 - x0); p.noStroke(); p.fill(c); p.triangle(x1 + d * head * 0.6, y, x1 - d * head, y - head, x1 - d * head, y + head); };
      arrowTo(X(0), X(r.a), L.y - 86, r.a < 0 ? C.coral : C.sky, 3, 6);
      TK.label(p, C, `flecha: ${m(r.a)}`, X(r.a / 2) + (r.a < 0 ? -30 : 30), L.y - 98, C.mute, 11, 80);
      // Con multiplicador negativo: la cadena sin voltear queda punteada al otro lado.
      if (s.b < 0) {
        const gx = X(clampV(r.a * -s.b));
        p.stroke(C.mute); p.strokeWeight(3); p.drawingContext.setLineDash([3, 6]); p.line(X(0), L.y - 34, gx, L.y - 34); p.drawingContext.setLineDash([]);
        p.noFill(); p.stroke(C.mute); p.strokeWeight(1.5); const d = Math.sign(gx - X(0)); p.arc(X(0), L.y - 44, 44, 34, Math.PI, 2 * Math.PI);
        p.noStroke(); p.fill(C.mute); p.triangle(X(0) - d * 22, L.y - 40, X(0) - d * 27, L.y - 50, X(0) - d * 17, L.y - 50);
      }
      // La cadena: |b| copias de la flecha, de punta a cola. La punta se desliza y pasa por el 0 al voltearse.
      const shown = TK.glide(G, 'v' + G.cur, clampV(v), 7), hx = X(shown);
      arrowTo(X(0), hx, L.y - 34, col, 7, 10);
      for (let i = 1; i < Math.abs(s.b); i++) { const sx = X(r.a * i * Math.sign(s.b)); if (Math.abs(sx - X(0)) < Math.abs(hx - X(0)) - 4) { p.stroke(C.bg); p.strokeWeight(2.5); p.line(sx, L.y - 40, sx, L.y - 28); } }
      drawDot(p, C, X(0), L.y - 34, 10, C.cream);
      if (Math.abs(v) > R) TK.label(p, C, `${m(v)}: se sale de la recta`, G.W / 2, L.y + 40, C.bad, 12, 220);
      else TK.label(p, C, `${Math.abs(s.b)} ${Math.abs(s.b) === 1 ? 'copia' : 'copias'}${s.b < 0 ? ', volteadas' : ''}`, G.W / 2, L.y + 40, C.mute, 12, 220);
      // El deslizador del multiplicador: a la izquierda voltea, a la derecha no.
      const y = G.slY, bx = G.bx;
      p.strokeWeight(6); p.stroke(C.coral); p.line(bx(-B), y, bx(0), y); p.stroke(C.sky); p.line(bx(0), y, bx(B), y);
      for (let b = -B; b <= B; b++) { p.stroke(C.bg); p.strokeWeight(2); p.line(bx(b), y - 3, bx(b), y + 3); p.noStroke(); p.fill(b < 0 ? C.I : b ? C.Z : C.N); p.textStyle(p.BOLD); p.textSize(10); p.textAlign(p.CENTER, p.CENTER); p.text(m(b), bx(b), y + 24); }
      TK.label(p, C, 'voltea', bx(-B / 2), y - 26, C.I, 11, 80); TK.label(p, C, 'no voltea', bx(B / 2), y - 26, C.Z, 11, 80);
      p.stroke(col); p.strokeWeight(3); p.fill(C.cream); p.circle(bx(s.b), y, 32);
      p.noStroke(); p.fill(inkOn(C.cream, C.ink)); p.textStyle(p.BOLD); p.textSize(13); p.textAlign(p.CENTER, p.CENTER); p.text(`×${par(s.b)}`, bx(s.b), y + 1);
    },
    press(G, x, y) { if (Math.abs(y - G.slY) > 30) return false; G.dragging = true; game.setB(G, x); return true; },
    drag(G, x) { if (!G.dragging) return false; game.setB(G, x); return true; },
    release(G) { G.dragging = false; },
    // La mano arrastra el multiplicador hacia el lado que voltea.
    demo: G => ({ from: { x: G.bx(G.s.b), y: G.slY }, to: { x: G.bx(G.s.b > -2 ? -3 : 3), y: G.slY }, text: 'Arrastra el multiplicador: mira la flecha', ty: G.L.y + 64 }),
    peek: G => ({ slY: G.slY, xOf: [...Array(2 * B + 1).keys()].map(i => G.bx(i - B)), need: G.r.target / G.r.a }),
  });
  // El multiplicador que corresponde al dedo; cambia de ronda → la recta toma el rango de esa ronda.
  game.setB = (G, x) => { const b = Math.max(-B, Math.min(B, Math.round((x - 30) / (G.W - 60) * 2 * B - B))); if (b !== G.s.b || !G.touched[G.cur]) { G.s.b = b; G.touch(); } };
  game.layoutOf = G => { const R = range(G.r); G.L.min = -R; G.L.max = R; G.X = v => G.L.x0 + (v + R) / (2 * R) * (G.L.x1 - G.L.x0); };
  return Object.assign(game, { range });
})();
;
//#archivo js/games/capas-operacion.js
// Capas de una operación (Preuniversitario UdeA, pu-cm-1; spec 2026-11-18-preuda-enteros): la jerarquía se decide,
// no se memoriza. La expresión aparece en fichas; el estudiante ARRASTRA un número sobre su vecino y el juego los opera
// (las dos fichas se funden en su resultado; para una potencia se juntan la base y el exponente). Si junta dos que
// todavía no tocan, pierde una vida y el juego le dice qué capa va antes: paréntesis, potencias, × y ÷ (de izquierda a
// derecha), + y − (de izquierda a derecha). Una fila de capas marca las que ya quedaron resueltas.
// item = { expr: '6 + 2 * ( 5 - 8 ) ^ 2' }   (fichas separadas por espacios; '-3' es un número negativo, así que
// '-3 ^ 2' sería (−3)²: para −3² se escribe '0 - 3 ^ 2')
// state del reto = { tk: [fichas], last: índice de la ficha recién calculada, log: [pasos] }
GAMES['capas-operacion'] = (() => {
  const OPS = ['+', '-', '*', '/', '^'], SYM = { '+': '+', '-': '−', '*': '×', '/': '÷', '^': '^' };
  const m = TK.minusTxt;
  const parse = expr => expr.trim().split(/\s+/).map(t => (OPS.includes(t) ? { op: t } : t === '(' || t === ')' ? { p: t } : { n: +t }));
  const depth = (tk, i) => tk.slice(0, i).reduce((d, t) => d + (t.p === '(' ? 1 : t.p === ')' ? -1 : 0), 0);
  // El grupo (entre paréntesis, o la expresión entera) al que pertenece la ficha i: [desde, hasta).
  function group(tk, i) {
    let a = i, d = 0;
    while (a > 0) { const t = tk[a - 1]; if (t.p === ')') d++; else if (t.p === '(') { if (!d) break; d--; } a--; }
    let b = i; d = 0;
    while (b < tk.length) { const t = tk[b]; if (t.p === '(') d++; else if (t.p === ')') { if (!d) break; d--; } b++; }
    return [a, b];
  }
  // Operaciones de un grupo que están en su mismo nivel (no dentro de paréntesis más adentro).
  const opsIn = (tk, [a, b]) => { const out = []; let d = 0; for (let j = a; j < b; j++) { const t = tk[j]; if (t.p === '(') d++; else if (t.p === ')') d--; else if (t.op && !d) out.push(j); } return out; };
  const nextIn = (tk, g) => {
    const ops = opsIn(tk, g);
    const pw = ops.filter(j => tk[j].op === '^'); if (pw.length) return pw;
    const md = ops.filter(j => '*/'.includes(tk[j].op)); if (md.length) return [md[0]];
    return ops.length ? [ops[0]] : [];
  };
  // Las operaciones que se pueden hacer ya: en cada grupo (un paréntesis o la expresión entera), la que sigue según la
  // jerarquía, siempre que sus dos vecinos ya sean números (si uno es un paréntesis sin resolver, ese va primero).
  // Así 3² − 4 · (1 − 3) deja hacer 3² o el paréntesis en cualquier orden: los dos son pasos correctos.
  function legal(tk) {
    const num = j => tk[j]?.n !== undefined, out = [], seen = new Set();
    tk.forEach((t, i) => {
      if (!t.op) return;
      const g = group(tk, i), key = g.join(); if (seen.has(key)) return; seen.add(key);
      const ops = opsIn(tk, g), pw = ops.filter(j => tk[j].op === '^');
      if (pw.length) { out.push(...pw.filter(j => num(j - 1) && num(j + 1))); return; }
      const md = ops.filter(j => '*/'.includes(tk[j].op)), f = md.length ? md[0] : ops[0];
      if (f !== undefined && num(f - 1) && num(f + 1)) out.push(f);
    });
    return out.sort((a, b) => a - b);
  }
  // Por qué no se puede hacer todavía la operación i ('' si sí se puede).
  function why(tk, i) {
    if (legal(tk).includes(i)) return '';
    const g = group(tk, i), mine = opsIn(tk, g), op = tk[i].op;
    // Mientras quede un paréntesis sin resolver en su grupo, ese va antes.
    if (tk.slice(g[0], g[1]).some(t => t.p === '(')) return 'Primero lo que está entre paréntesis';
    if (op !== '^' && mine.some(j => tk[j].op === '^')) return 'Las potencias van antes que × ÷ + −';
    if ('+-'.includes(op) && mine.some(j => '*/'.includes(tk[j].op))) return 'La multiplicación y la división van antes que la suma y la resta';
    return 'Del mismo nivel: de izquierda a derecha';
  }
  const calc = (a, op, b) => (op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : Math.pow(a, b));
  // Hace la operación i: sus dos números se vuelven uno; un paréntesis que queda con un solo número se quita.
  function apply(tk, i) {
    const r = calc(tk[i - 1].n, tk[i].op, tk[i + 1].n);
    let out = [...tk.slice(0, i - 1), { n: r, fresh: true }, ...tk.slice(i + 2)];
    for (let j = 1; j < out.length - 1; j++) if (out[j - 1].p === '(' && out[j].n !== undefined && out[j + 1].p === ')') { out = [...out.slice(0, j - 1), out[j], ...out.slice(j + 2)]; j = 0; }
    return out;
  }
  const value = expr => { let tk = parse(expr), g = 0; while (tk.length > 1 && g++ < 40) tk = apply(tk, legal(tk)[0]); return tk[0].n; };
  // La expresión como se lee: «6 + 2 × (−3)²».
  function show(tk) {
    let s = '';
    tk.forEach((t, i) => {
      if (t.op === '^') return;
      if (tk[i - 1]?.op === '^') { s += sup(t.n); return; }
      const neg = t.n < 0 && (i > 0 || tk[i + 1]?.op === '^');
      const txt = t.op ? ` ${SYM[t.op]} ` : t.p === '(' ? '(' : t.p === ')' ? ')' : neg ? `(${m(t.n)})` : m(t.n);
      s += txt;
    });
    return s.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim();
  }
  // Fichas en una sola fila centrada (un paréntesis nunca se parte): número 40 px o más, operación 32, paréntesis 14 y el
  // exponente arriba, más pequeño. Si no cabe, todo se achica por igual (G.k).
  function lay(G) {
    const tk = G.s.tk, gap = 5;
    const wOf = (t, i) => (t.op === '^' ? 0 : tk[i - 1]?.op === '^' ? 30 : t.op ? 32 : t.p ? 14 : Math.max(40, 14 + 10 * m(t.n).length));
    const tot = tk.reduce((s, t, i) => s + wOf(t, i) + (wOf(t, i) ? gap : 0), -gap);
    const k = G.k = Math.min(1, (G.W - 16) / tot), h = 44 * k, y0 = G.top + 70;
    let x = (G.W - tot * k) / 2;
    G.boxes = tk.map((t, i) => { const w = wOf(t, i) * k, up = tk[i - 1]?.op === '^', b = { x, y: up ? y0 - 16 * k : y0, w, h: up ? 30 * k : h }; if (w) x += w + gap * k; return b; });
    // El ^ se toca en el exponente: la caja del exponente sirve de botón.
    tk.forEach((t, i) => { if (t.op === '^') G.boxes[i] = G.boxes[i + 1]; });
  }
  return Object.assign(questGame({
    aspect: 1.25,
    init: it => ({ tk: parse(it.expr), last: -1, log: [] }),
    ok: (s, it) => s.tk.length === 1 && s.tk[0].n === value(it.expr),
    answer: it => ({ tk: [{ n: value(it.expr) }] }),
    solution: it => `${show(parse(it.expr))} = ${m(value(it.expr))}`,
    prompt: () => 'Junta las dos fichas que se operan primero',
    foot: () => 'Arrastra un número sobre su vecino: el juego hace la cuenta',
    layout: G => { G.grab = null; lay(G); },
    draw(G) {
      const { p, C, s } = G, tk = s.tk, g = G.grab;
      const isNum = i => tk[i]?.n !== undefined, over = g ? tk.findIndex((t, j) => j !== g.i && isNum(j) && hitBox(G.boxes[j], g.x, g.y)) : -1;
      const tile = (i, b, lifted) => {
        const t = tk[i], exp = tk[i - 1]?.op === '^', neg = t.n < 0 && !exp && (i > 0 || tk[i + 1]?.op === '^');
        drawTile(p, C, b, exp ? m(t.n) : neg ? `(${m(t.n)})` : m(t.n), { fill: exp ? C.sun : t.fresh && i === s.last ? C.mint : C.cream, size: (exp ? 14 : 18) * G.k, lift: lifted ? 5 : 2, ring: i === over ? C.brand : undefined });
      };
      tk.forEach((t, i) => {
        const b = G.boxes[i]; if (!b || t.op === '^') return;
        if (t.p) { TK.label(p, C, t.p, b.x + b.w / 2, b.y + b.h / 2, C.mute, 26 * G.k, 20); return; }
        // Las operaciones son el «pegante» entre fichas: se dibujan como signos, no como botones.
        if (t.op) { TK.label(p, C, SYM[t.op], b.x + b.w / 2, b.y + b.h / 2, C.sky, 24 * G.k, 30); return; }
        if (g && g.i === i) { p.noFill(); p.stroke(C.line); p.strokeWeight(1.5); p.drawingContext.setLineDash([4, 4]); p.rect(b.x, b.y, b.w, b.h, 8); p.drawingContext.setLineDash([]); return; }
        tile(i, b);
      });
      // Las capas: se marca la que ya no tiene operaciones pendientes.
      const left = [tk.some(t => t.p), tk.some(t => t.op === '^'), tk.some(t => t.op === '*' || t.op === '/'), tk.some(t => t.op === '+' || t.op === '-')];
      const pw = (G.W - 24 - 18) / 4, py = G.top + 150;
      ['( )', 'xⁿ', '× ÷', '+ −'].forEach((lab, k) => {
        const b = { x: 12 + k * (pw + 6), y: py, w: pw, h: 30 };
        p.noFill(); p.stroke(left[k] ? C.line : C.ok); p.strokeWeight(left[k] ? 1.5 : 2); p.rect(b.x, b.y, b.w, b.h, 15);
        TK.label(p, C, left[k] ? lab : `${lab} ✓`, b.x + b.w / 2, b.y + b.h / 2, left[k] ? C.mute : C.ok, 13, pw - 8);
      });
      // Los últimos pasos hechos, debajo.
      s.log.slice(-3).forEach((l, k, a) => TK.label(p, C, l, G.W / 2, G.bottom - 64 + (k - a.length + 1) * 22, k === a.length - 1 ? C.Q : C.mute, 14, G.W - 30));
      if (tk.length === 1) TK.label(p, C, G.solved ? '¡Resuelto!' : 'Ese es el resultado', G.W / 2, G.bottom - 20, C.ok, 14, 200);
      // La ficha que va en el dedo, por encima de todo.
      if (g) { const b = G.boxes[g.i]; tile(g.i, { x: g.x - b.w / 2, y: g.y - b.h / 2 - 6, w: b.w, h: b.h }, true); }
    },
    press(G, x, y) {
      const tk = G.s.tk, i = tk.findIndex((t, j) => t.n !== undefined && hitBox(G.boxes[j], x, y));
      if (i < 0 || tk.length === 1) return false;
      G.grab = { i, x, y }; G.api.sfx?.tap?.();
      return true;
    },
    drag(G, x, y) { if (!G.grab) return false; G.grab.x = x; G.grab.y = y; return true; },
    release(G, x, y) {
      const g = G.grab; if (!g) return;
      G.grab = null;
      const s = G.s, tk = s.tk, j = tk.findIndex((t, k) => k !== g.i && t.n !== undefined && hitBox(G.boxes[k], x, y));
      if (j < 0) return;   // se soltó en el aire: la ficha vuelve a su sitio
      const lo = Math.min(g.i, j), i = lo + 1;
      if (Math.abs(g.i - j) !== 2 || !tk[i].op) { G.a.say('Esas dos fichas no son vecinas: entre ellas hay más cosas', G.C.bad); return; }
      const reason = why(tk, i);
      if (reason) { G.bad(reason); return; }
      const a = tk[i - 1].n, b = tk[i + 1].n, r = calc(a, tk[i].op, b);
      s.log.push(tk[i].op === '^' ? `${a < 0 ? `(${m(a)})` : m(a)}${sup(b)} = ${m(r)}` : `${m(a)} ${SYM[tk[i].op]} ${b < 0 ? `(${m(b)})` : m(b)} = ${m(r)}`);
      s.tk = apply(tk, i); s.last = s.tk.findIndex(t => t.fresh); s.tk.forEach((t, k) => { if (k !== s.last) delete t.fresh; });
      lay(G);
      if (s.tk.length === 1) G.submit();
    },
    // La mano junta dos fichas vecinas (las del primer paso correcto): así se ve qué es «operar» en este juego.
    demo(G) {
      const tk = G.s.tk; if (tk.length === 1) return null;
      const i = legal(tk)[0], c = b => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
      return { from: c(G.boxes[i - 1]), to: c(G.boxes[i + 1]), text: 'Arrastra un número sobre su vecino', ty: G.top + 44 };
    },
    // Para el robot: las dos cajas que hay que juntar ahora, y un par que todavía no toca.
    peek: G => {
      const tk = G.s.tk, c = b => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
      if (tk.length === 1) return {};
      const i = legal(tk)[0], bad = tk.findIndex((t, j) => t.op && why(tk, j));
      return { from: c(G.boxes[i - 1]), to: c(G.boxes[i + 1]), wrong: bad >= 0 ? [c(G.boxes[bad - 1]), c(G.boxes[bad + 1])] : null };
    },
  }), { parse, legal, why, apply, show, value });
})();
;
//#archivo js/explora-pu-cm-2.js
// Preuniversitario · pu-cm-2 «Fracciones»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva; escena «barras»
// en js/explora-numeros.js). Cada capítulo abre explicando, sigue «tu turno» y el problema va al final. Los ejemplos no son los
// de los ejercicios de la lección (tabla de quintos, 6/9, entre 1/2 y 3/5, 11/12, 7/8 − 1/2, 1/3 de 3/4, 3/5 = 21, 1/4 + 2/3…).
EXPLORA['pu-cm-2'] = {
  caps: ['Partes iguales', 'Fracciones equivalentes', 'Comparar y sumar', 'La fracción de una cantidad', 'Ahora sí, un problema'],
  pasos: [
    // ---- Partes iguales ----
    { cap: 0, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Mira esta barra: con ella vas a descubrir **qué es una fracción**.',
      momentos: [
        { barras: [{ n: 0, d: 1 }], dice: 'Está entera, todavía sin cortar. Una fracción aparece cuando la partimos en pedazos iguales.' },
        { barras: [{ n: 0, d: 8 }], dice: 'Aquí la cortamos en 8. Ese número se escribe abajo y se llama **denominador**.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Si tomamos 3 pedazos, el 3 va arriba: es el **numerador**. Tenemos tres octavos.' },
        { barras: [{ n: 8, d: 8 }], cuenta: '$\\tfrac88 = 1$', dice: '¿Y si los tomamos todos? Volvemos a la barra completa: ocho octavos son 1.' },
        { barras: [{ n: 3, d: 8 }], cuenta: '$\\tfrac38$', dice: 'Eso sí, los pedazos deben ser iguales; con uno más grande, no sabríamos cuánto es tres octavos.' },
      ],
      idea: 'El denominador dice en cuántas partes **iguales** se corta; el numerador, cuántas se toman.' },
    { cap: 0, tipo: 'barras', meta: [4, 7], d: 7,
      texto: '**Tu turno.** Esta barra viene cortada en séptimos. Arrastra sobre ella hasta tomar cuatro.',
      idea: 'Cuatro de siete partes iguales: $\\tfrac47$.' },

    // ---- Fracciones equivalentes ----
    { cap: 1, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Dos fracciones pueden verse muy distintas y valer **la misma cantidad**. Fíjate.',
      momentos: [
        { barras: [{ n: 1, d: 2, label: '1/2' }], cuenta: '$\\tfrac12$', dice: 'Aquí tenemos media barra, o sea, un medio.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }], cuenta: '$\\tfrac12 = \\tfrac24$',
          dice: 'Cortamos cada mitad en dos. Ahora son dos cuartos, pero ¡mide exactamente lo mismo!' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }], cuenta: '$\\tfrac12 = \\tfrac24 = \\tfrac48$',
          dice: 'Otro corte más y quedan cuatro octavos. Multiplicar arriba y abajo por lo mismo no cambia el valor.' },
        { barras: [{ n: 10, d: 12, label: '10/12' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac{10}{12} = \\tfrac56$',
          dice: 'Simplificar es devolverse: si dividimos arriba y abajo entre 2, diez doceavos se vuelven cinco sextos.' },
      ],
      idea: 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción **equivalente**: la misma cantidad.' },
    { cap: 1, tipo: 'barras', meta: [1, 3], d: 3, cortar: true, dpide: 12,
      texto: '**Tu turno.** ¿Cómo se vería un tercio en una barra de 12 pedazos? Córtala con la regla de abajo y llénala.',
      idea: 'Un tercio son cuatro doceavos: $\\tfrac13 = \\tfrac{4}{12}$.' },

    // ---- Comparar y sumar ----
    { cap: 2, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Para comparar o sumar fracciones hay un truco: usar **partes del mismo tamaño**.',
      momentos: [
        { barras: [{ n: 5, d: 6, label: '5/6' }, { n: 4, d: 5, label: '4/5' }], dice: '¿Cuál es mayor, 5/6 o 4/5? A simple vista cuesta decidir, porque los pedazos no miden igual.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 = \\tfrac{25}{30} \\quad \\tfrac45 = \\tfrac{24}{30}$',
          dice: 'Cortemos las dos barras en treinta partes iguales. Ahora basta con contar: 25 contra 24.' },
        { barras: [{ n: 25, d: 30, label: '25/30' }, { n: 24, d: 30, label: '24/30' }], cuenta: '$\\tfrac56 > \\tfrac45$',
          dice: 'Gana 5/6, por muy poquito. Un atajo es multiplicar en cruz: 5 por 5 da 25, y 4 por 6 da 24.' },
        { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 1, d: 3, label: '1/3' }], cuenta: '$\\tfrac12 + \\tfrac13$',
          dice: 'Con la suma ocurre igual: un medio y un tercio no se pueden juntar así, porque son pedazos distintos.' },
        { barras: [{ n: 3, d: 6, label: '3/6' }, { n: 2, d: 6, label: '2/6' }, { n: 5, d: 6, label: '5/6' }], cuenta: '$\\tfrac36 + \\tfrac26 = \\tfrac56$',
          dice: 'En sextos sale fácil: tres más dos, cinco sextos. Sumar arriba y abajo daría 2/5, y eso está mal.' },
      ],
      idea: 'Para comparar o sumar, primero partes del mismo tamaño (el mismo denominador); luego se cuentan.' },
    { cap: 2, tipo: 'barras', meta: [7, 10], d: 2, cortar: true,
      texto: '**Tu turno.** Suma un medio y un quinto. Busca un corte en el que quepan los dos y llena el resultado.',
      idea: 'En décimos: $\\tfrac12 + \\tfrac15 = \\tfrac{5}{10} + \\tfrac{2}{10} = \\tfrac{7}{10}$.' },

    // ---- La fracción de una cantidad ----
    { cap: 3, tipo: 'muestra', escena: 'barras', en: {},
      texto: 'Ahora la barra va a valer algo. Así se calcula **la fracción de una cantidad**.',
      momentos: [
        { barras: [{ n: 0, d: 1, total: 20 }], dice: 'Imagina que son 20 dulces y quieres tres cuartos. ¿Cuántos te tocan?' },
        { barras: [{ n: 0, d: 4, total: 20 }], cuenta: '$20 \\div 4 = 5$', dice: 'Los repartimos en 4 grupos iguales: quedan 5 en cada uno.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\text{ de } 20 = 3 \\cdot 5 = 15$',
          dice: 'Tomas 3 grupos: son 15 dulces. Dividimos entre el de abajo y multiplicamos por el de arriba.' },
        { barras: [{ n: 3, d: 4, total: 20 }], cuenta: '$\\tfrac34 \\cdot 20 = \\tfrac{60}{4} = 15$',
          dice: 'Si prefieres, multiplica primero y divide después: llegas al mismo resultado.' },
      ],
      idea: 'La fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador.' },
    { cap: 3, tipo: 'barras', meta: [5, 6], d: 6, total: 42,
      texto: '**Tu turno.** En un viaje de 42 km ya recorriste cinco sextos. Marca esa parte y descubre cuántos kilómetros llevas.',
      idea: 'Cada sexto son 7 km: $\\tfrac56 \\text{ de } 42 = 35$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'barras', meta: [2, 3], d: 1, cortar: true, total: 24,
      texto: 'Ana se lleva dos tercios de una cinta de 24 m. Corta la cinta y toma su parte: ¿cuántos metros le tocan?',
      idea: 'Cada tercio son 8 m: Ana se lleva $\\tfrac23 \\text{ de } 24 = 16$ m.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-2', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Partes iguales, fracciones equivalentes, comparar y sumar con el mismo denominador, y la fracción de una cantidad.' },
  ],
};
;
//#archivo js/explora-pu-cm-3.js
// Preuniversitario · pu-cm-3 «Decimales y porcentajes»: explicación interactiva (spec 2026-11-23-explora-leccion-interactiva;
// escena «cien» en js/explora-numeros.js). Los ejemplos no son los de los ejercicios de la lección (2/5, 0.625, 5/6, 21 de 60,
// 75 % de 16, 15 % de 40, 25 % de 120, 3/5, el 80 % y el 45 % de una elección, el tanque con 14 litros…).
EXPLORA['pu-cm-3'] = {
  caps: ['De cada 100', 'Fracción, decimal y porcentaje', 'El porcentaje de una cantidad', 'Subir y bajar', 'Ahora sí, un problema'],
  pasos: [
    // ---- De cada 100 ----
    { cap: 0, tipo: 'muestra', escena: 'cien', en: {},
      texto: '¿Qué significa **por ciento**? Significa «de cada 100», y aquí lo vas a ver.',
      momentos: [
        { k: 0, dice: 'Esta cuadrícula tiene 100 casillas y todas juntas forman el total.' },
        { k: 30, cuenta: '$30\\,\\%$', dice: 'Si pintamos 30, tenemos el 30 por ciento. Así de simple.' },
        { k: 100, cuenta: '$100\\,\\% = 1$', dice: 'Cuando se pintan todas llegamos al 100 %, que es el total completo.' },
        { k: 50, cuenta: '$50\\,\\% = \\tfrac12$', dice: 'Y con 50 casillas pintadas queda justo la mitad: el 50 %.' },
      ],
      idea: 'Por ciento es «de cada 100»: el $100\\,\\%$ es el total.' },
    { cap: 0, tipo: 'cien', meta: 45,
      texto: '**Tu turno.** Ahora pinta el 45 %, arrastrando sobre la cuadrícula.',
      idea: '45 de cada 100 casillas: $45\\,\\%$.' },

    // ---- Fracción, decimal y porcentaje ----
    { cap: 1, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Lo curioso es que una misma cantidad se puede escribir de **tres formas**.',
      momentos: [
        { k: 20, cuenta: '$\\tfrac15 = \\tfrac{20}{100} = 20\\,\\%$', dice: 'Un quinto de la cuadrícula ocupa 20 casillas, o sea, el 20 %.' },
        { k: 20, cuenta: '$20\\,\\% = 0.20$', dice: 'También son 20 centésimas. Con decimales se escribe 0.20, que es lo mismo que 0.2.' },
        { k: 36, cuenta: '$\\tfrac{9}{25} = \\tfrac{36}{100} = 36\\,\\%$', dice: '¿Y si son 9 de cada 25? Multiplicamos los dos números por 4 y quedan 36 de cada 100: el 36 %.' },
        { k: 36, cuenta: '$9 \\div 25 = 0.36$', dice: 'Dividir también sirve: 9 entre 25 da 0.36. Corremos el punto dos lugares y sale 36 %.' },
      ],
      idea: 'Fracción, decimal y porcentaje son tres formas de lo mismo: $\\tfrac15 = 0.2 = 20\\,\\%$.' },
    { cap: 1, tipo: 'cien', meta: 65,
      texto: '**Tu turno.** Intenta pintar 13 de cada 20 casillas de la cuadrícula. ¿Qué porcentaje es?',
      idea: '$\\tfrac{13}{20} = \\tfrac{65}{100} = 65\\,\\%$.' },

    // ---- El porcentaje de una cantidad ----
    { cap: 2, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Veamos cómo sacar **el porcentaje de una cantidad**. Digamos que la cuadrícula vale 50 000 pesos.',
      momentos: [
        { k: 100, cuenta: '$50\\,000 \\div 100 = 500$', dice: 'Repartimos ese dinero entre las 100 casillas, y a cada una le tocan 500 pesos.' },
        { k: 10, cuenta: '$10\\,\\% \\text{ de } 50\\,000 = 5\\,000$', dice: 'Para el 10 % tomamos 10 casillas: 5 000 pesos. Es la décima parte del total.' },
        { k: 15, cuenta: '$15\\,\\% = 5\\,000 + 2\\,500 = 7\\,500$', dice: 'Con eso armamos el 15 %: al 10 % le sumamos su mitad, el 5 %. Son 7 500 pesos.' },
        { k: 15, cuenta: '$0.15 \\cdot 50\\,000 = 7\\,500$', dice: 'Hay un camino directo: escribir el porcentaje como decimal y multiplicarlo por la cantidad.' },
        { k: 25, cuenta: '$12 \\div 48 = 0.25 = 25\\,\\%$', dice: 'Al revés también funciona. ¿Qué porcentaje es 12 de 48? Dividimos 12 entre 48: da 0.25, el 25 %.' },
      ],
      idea: 'El porcentaje de una cantidad: el porcentaje en decimal por la cantidad. El $10\\,\\%$ corre el punto.' },
    { cap: 2, tipo: 'cien', meta: 30, total: 240,
      texto: '**Tu turno.** Esta vez la cuadrícula vale 240. Pinta el 30 % y mira cuánto es.',
      idea: '$0.30 \\cdot 240 = 72$.' },

    // ---- Subir y bajar ----
    { cap: 3, tipo: 'muestra', escena: 'cien', en: {},
      texto: 'Los precios suben y bajan todo el tiempo. Vas a ver que **subir y bajar** un porcentaje es multiplicar.',
      momentos: [
        { k: 100, dice: 'Unos tenis cuestan 200 000 pesos y les hacen un descuento del 20 %.' },
        { k: 100, quita: 20, cuenta: '$200\\,000 \\cdot 0.8 = 160\\,000$', dice: 'Quitamos 20 casillas y queda el 80 %. Por eso, bajar un 20 % es multiplicar por 0.8.' },
        { k: 80, cuenta: '$\\times 1.1$', dice: 'Después, el precio sube un 10 %. Ojo: ese 10 % sale del precio rebajado, no del original.' },
        { k: 88, cuenta: '$0.8 \\cdot 1.1 = 0.88$', dice: 'El 10 % de 80 son 8 casillas, y quedamos en 88 %. ¡No es lo mismo que bajar 10!' },
        { k: 80, cuenta: '$160\\,000 \\div 0.8 = 200\\,000$', dice: '¿Cómo volver al precio original? Si 160 000 es el 80 %, dividimos entre 0.8.' },
        { k: 100, cuenta: '$80 \\cdot 1.25 = 100$', dice: 'Y para volver de 80 a 100 se suben 20, la cuarta parte de 80: un 25 %, ¡no un 20 %!' },
      ],
      idea: 'Bajar un porcentaje es multiplicar por menos de 1; subir, por más de 1. Los cambios seguidos se multiplican.' },
    { cap: 3, tipo: 'cien', meta: 60, k: 100,
      texto: '**Tu turno.** Una batería llena pierde el 40 % de su carga. Deja pintado solo lo que queda.',
      idea: 'Perder el $40\\,\\%$ deja el $60\\,\\%$: se multiplica por $0.6$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'cien', meta: 55, total: 600,
      texto: 'De 600 hinchas en el estadio, el 55 % llevaba la camiseta local. La cuadrícula representa a los 600: pinta ese porcentaje. ¿Cuántos son?',
      idea: 'Cada casilla son 6 hinchas: $0.55 \\cdot 600 = 330$.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-3', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'De cada 100, las tres formas de escribirlo, el porcentaje de una cantidad y subir o bajar multiplicando.' },
  ],
};
;
//#archivo js/explora-pu-cm-4.js
// Preuniversitario · pu-cm-4 «Potencias, raíces y estimación»: explicación interactiva (spec
// 2026-11-23-explora-leccion-interactiva; escena «potencia» en js/explora-numeros.js). Los ejemplos no son los de los
// ejercicios de la lección (81 por reenvíos, la torre del 2 con 2⁶, 3⁵/3³, 0.36 m², 20, √30, 25 y −27, 2⁹·5⁶, 3⁴·3²/(3²)³, 90 cm²…).
EXPLORA['pu-cm-4'] = {
  caps: ['Multiplicar repetido', 'Al cuadrado: un área', 'Contar factores', 'Raíces', 'Ahora sí, un problema'],
  pasos: [
    // ---- Multiplicar repetido ----
    { cap: 0, tipo: 'muestra', escena: 'potencia', en: { base: 2 },
      texto: '¿Qué es una potencia? Es **multiplicar repetido**: el mismo número, varias veces.',
      momentos: [
        { base: 2, e: 1, cuenta: '$2^1 = 2$', dice: 'Tomemos el 2. Uno solo son dos puntos.' },
        { base: 2, e: 3, cuenta: '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$', dice: 'Si multiplicamos 2 por 2 por 2, los puntos se van duplicando y llegan a 8. Eso es 2 a la 3.' },
        { base: 2, e: 5, cuenta: '$2^5 = 32$', dice: 'Cada 2 que se agrega duplica todo lo anterior. Con cinco, ya vamos en 32.' },
        { base: 2, e: 3, cuenta: '$2^3 \\neq 2 \\cdot 3$', dice: 'Ojo: 2 a la 3 no es lo mismo que 2 por 3. Da 8, no 6.' },
        { base: 5, e: 0, cuenta: '$5^0 = 1$', dice: 'Y si el exponente es cero, todavía no hemos multiplicado nada: queda el 1 del que partimos.' },
      ],
      idea: 'Una potencia es multiplicar repetido: $b^n$ son $n$ factores iguales a $b$. Y $b^0 = 1$.' },
    { cap: 0, tipo: 'potencia', base: 3, meta: 3, max: 5,
      texto: '**Tu turno.** Ahora arrastra el exponente hasta que el 3 llegue a 27.',
      idea: 'Tres treses: $3^3 = 27$.' },

    // ---- Al cuadrado: un área ----
    { cap: 1, tipo: 'muestra', escena: 'potencia', en: { modo: 'lado' },
      texto: 'La expresión **al cuadrado** viene de una figura: el área de un cuadrado con ese lado.',
      momentos: [
        { s: 3, cuenta: '$3^2 = 9$', dice: 'Este tiene lado 3: son 3 filas de 3 casillas, 9 en total. Por eso 3 al cuadrado es 9.' },
        { s: 6, cuenta: '$6^2 = 36$', dice: 'Al duplicar el lado, de 3 a 6, uno esperaría el doble de casillas. Pero son 36, ¡el cuádruple!' },
        { s: 10, cuenta: '$10^2 = 100$', dice: 'Con lado 10 llegamos a 100 casillas. El área siempre es lado por lado.' },
        { s: 9, cuenta: '$(3 \\cdot 3)^2 = 9 \\cdot 9 = 81$', dice: '¿Y al triplicar el lado, de 3 a 9? Pasamos de 9 casillas a 81: nueve veces más área.' },
        { s: 3, cuenta: '$0.3^2 = 0.09$', dice: 'También sirve con decimales. Si las 100 casillas valen 1, un lado de 0.3 cubre 9: el área es 0.09.' },
      ],
      idea: 'Elevar al cuadrado es el área de un cuadrado: $n^2 = n \\cdot n$.' },
    { cap: 1, tipo: 'potencia', modo: 'lado', meta: 7, max: 10,
      texto: '**Tu turno.** Mueve el lado hasta que el cuadrado tenga 49 casillas.',
      idea: 'Lado 7: $7^2 = 49$.' },

    // ---- Contar factores ----
    { cap: 2, tipo: 'muestra', escena: 'potencia', en: { base: 2 },
      texto: 'Las leyes de las potencias no hay que memorizarlas: **salen de contar**.',
      momentos: [
        { base: 2, grupos: [3, 4], cuenta: '$2^3 \\cdot 2^4$', dice: 'Mira estos dos grupos: en uno el 2 está tres veces; en el otro, cuatro.' },
        { base: 2, grupos: [3, 4], junta: true, cuenta: '$2^3 \\cdot 2^4 = 2^7$', dice: 'Cuando los multiplicamos se juntan, y el 2 queda siete veces. Por eso se suman los exponentes.' },
        { base: 5, grupos: [2, 2, 2], cuenta: '$(5^2)^3$', dice: 'Veamos otro caso: tres grupos iguales, y en cada uno el 5 está dos veces.' },
        { base: 5, grupos: [2, 2, 2], junta: true, cuenta: '$(5^2)^3 = 5^6$', dice: 'Tres grupos de dos son seis. Al elevar una potencia, los exponentes se multiplican.' },
      ],
      idea: 'Con la misma base, al multiplicar potencias los exponentes se suman; al elevar una potencia, se multiplican.' },
    { cap: 2, tipo: 'casillas', filas: [{ tex: '$3^2 \\cdot 3^5$', r: '3⁷' }, { tex: '$(7^2)^4$', r: '7⁸' }], fichas: ['3¹⁰', '7⁸', '3⁷', '7⁶'],
      pista: 'Cuenta los factores: en el primero se juntan, en el segundo hay grupos iguales.',
      texto: '**Tu turno.** Toca la ficha de cada resultado. Basta con contar los factores, sin calcular nada.',
      idea: '$3^2 \\cdot 3^5 = 3^7$ y $(7^2)^4 = 7^8$.' },

    // ---- Raíces ----
    { cap: 3, tipo: 'muestra', escena: 'potencia', en: { modo: 'lado' },
      texto: 'Hagamos la pregunta al revés: eso es la **raíz cuadrada**.',
      momentos: [
        { s: 1, dice: 'Esta vez conocemos el área, 81 casillas, y queremos saber cuánto mide el lado.' },
        { s: 9, ms: 1800, cuenta: '$\\sqrt{81} = 9$', dice: 'Hacemos crecer el cuadrado hasta las 81 casillas, y el lado mide 9. Esa es la raíz de 81.' },
        { s: 8, cuenta: '$8^2 = 64 < 70$', dice: 'Probemos con la raíz de 70. Un lado de 8 da 64 casillas: todavía no alcanza.' },
        { s: 9, cuenta: '$64 < 70 < 81$', dice: 'Uno de 9 da 81 y se pasa. Entonces la raíz de 70 está entre 8 y 9, más cerca del 8.' },
        { s: 6, cuenta: '$\\sqrt{0.36} = 0.6$', dice: 'Para la raíz de 0.36 pintamos 36 casillas de 100. El lado mide 6 décimas: la raíz es 0.6.' },
        { s: 10, cuenta: '$71 \\cdot 19 \\approx 70 \\cdot 20 = 1\\,400$', dice: 'Estimar también ayuda. En vez de 71 por 19, pensamos en 70 por 20: da cerca de 1 400.' },
      ],
      idea: 'La raíz cuadrada busca el lado: $\\sqrt{81} = 9$ porque $9^2 = 81$. Si no es exacta, se acorrala entre dos cuadrados.' },
    { cap: 3, tipo: 'potencia', modo: 'lado', meta: 8, max: 10,
      texto: '**Tu turno.** Encuentra la raíz de 64: mueve el lado hasta que el cuadrado tenga 64 casillas.',
      idea: '$\\sqrt{64} = 8$ porque $8^2 = 64$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'potencia', base: 10, meta: 5, max: 7,
      texto: 'En un juego, cada nivel multiplica los puntos por 10 y se empieza con 1. ¿Cuántos niveles hay que pasar para llegar a 100 000? Arrastra.',
      idea: 'Cinco veces por 10: $10^5 = 100\\,000$, un 1 con cinco ceros.' },
    { cap: 4, tipo: 'cierre', clave: 'pu-cm-4', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Multiplicar repetido, el cuadrado como área, contar factores y la raíz como la pregunta al revés.' },
  ],
};
;
//#archivo js/explora-pu-cm-1.js
// Preuniversitario · pu-cm-1 «Enteros, signos y jerarquía»: explicación interactiva que reemplaza el video
// (spec 2026-11-23-explora-leccion-interactiva; tipos de paso en js/explora.js). Primero se explica y después se pide:
// cada capítulo abre con una explicación animada (`muestra`), sigue «tu turno» con la misma escena, y el problema va
// al final. Los ejemplos no repiten los de los ejercicios de la lección (js/courses/preuda-r-calculo.js).
EXPLORA['pu-cm-1'] = {
  caps: ['La recta', 'Sumar y restar', 'El menos da la vuelta', 'Las capas', 'Ahora sí, un problema'],
  pasos: [
    // ---- La recta ----
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'llegar', min: -8, max: 8, desde: 0 },
      texto: 'Empecemos por la idea: **dónde viven los enteros**. Piensa en un termómetro acostado.',
      momentos: [
        { de: 0, a: 0, marcas: [0], dice: 'El 0 es como el punto donde el agua se congela: la frontera entre dos lados.' },
        { de: 0, a: 5, ms: 1800, zona: 'pos', dice: 'Si la temperatura sube, avanzamos a la derecha: 1, 2, 3… Son los **positivos**.' },
        { de: 5, a: -5, ms: 2600, zona: 'ambas', dice: 'Si baja del 0, seguimos a la izquierda: −1, −2, −3… Son los **negativos**.' },
        { de: -5, a: -5, zona: 'ambas', marcas: [-5, -2], cuenta: '$-5 < -2$', dice: '¿Qué es más frío, −5 o −2? −5: está más lejos del 0, hacia la izquierda.' },
        { de: -5, a: -5, zona: 'ambas', cuenta: '$-5 < -2 < 0 < 3$', dice: 'Regla de oro: en la recta, el **menor** es siempre el que está más a la izquierda.' },
      ],
      idea: 'A la izquierda del 0 están los negativos; a la derecha, los positivos. Es menor el que está más a la izquierda.' },
    { cap: 0, tipo: 'recta', modo: 'llegar', min: -8, max: 8, desde: 3, meta: -2,
      texto: '**Tu turno.** Arrastra la ficha hasta $-2$.',
      idea: 'Cada entero tiene su lugar: $-2$ está dos pasos a la izquierda del 0.' },
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'espejo', min: -8, max: 8, desde: 1 },
      texto: 'Segunda idea: **el opuesto**. Imagina que en el 0 hay un espejo.',
      momentos: [
        { de: 1, a: 4, ms: 1400, cuenta: '$-(4) = -4$', dice: 'Cada número tiene un reflejo al otro lado del espejo. El reflejo del 4 es −4.' },
        { de: 4, a: 4, marcas: [4, -4], cuenta: '$-(4) = -4$', dice: '4 y −4 están a 4 pasos del 0, uno a cada lado. Se llaman **opuestos**.' },
        { de: 4, a: -6, ms: 2400, cuenta: '$-(-6) = 6$', dice: 'El reflejo de −6 es 6. Por eso −(−6) = 6: el reflejo de un reflejo vuelve al original.' },
        { de: -6, a: 0, ms: 1600, cuenta: '$-(0) = 0$', dice: '¿Y el 0? Está justo sobre el espejo: es su propio opuesto.' },
        { de: 0, a: 3, ms: 1300, cuenta: '$3 + (-3) = 0$', dice: 'Un número más su opuesto siempre da 0: ir 3 pasos y volver 3 deja en el mismo sitio.' },
      ],
      idea: 'Un número y su opuesto están igual de lejos del 0 y suman 0. Dos menos se cancelan: $-(-6) = 6$.' },
    { cap: 0, tipo: 'recta', modo: 'espejo', min: -8, max: 8, desde: 2, meta: 5,
      texto: '**Tu turno.** Mueve la ficha y déjala donde su reflejo caiga en $5$.',
      idea: 'El opuesto de $-5$ es $5$: $-(-5) = 5$.' },
    { cap: 0, tipo: 'muestra', escena: 'recta', en: { modo: 'distancia', min: -8, max: 8, ancla: -2, desde: -2 },
      texto: 'Tercera idea: **la distancia**. Cuántos pasos hay que caminar de un número a otro.',
      momentos: [
        { de: -2, a: 3, ms: 2000, cuenta: '$|3 - (-2)| = 5$', dice: 'Caminemos de −2 a 3 y contemos cada paso que da la ficha.' },
        { de: 3, a: 3, marcas: [0], cuenta: '$|3 - (-2)| = 5$', dice: 'Son 2 pasos hasta el 0 y 3 más del otro lado: 5 en total. Cruzar el 0 no cuesta nada extra.' },
        { de: 3, a: 3, cuenta: '$|3 - (-2)| = 5$', dice: 'Se escribe con barras, |3 − (−2)|. Las barras dicen: «cuenta los pasos, sin importar el sentido».' },
        { de: 3, a: -6, ms: 2400, cuenta: '$|{-6} - (-2)| = 4$', dice: 'Hacia la izquierda también se cuentan pasos: de −2 a −6 hay 4.' },
        { de: -6, a: -6, cuenta: '$|{-6} - (-2)| = 4$', dice: 'Por eso una distancia **nunca es negativa**: los pasos se cuentan, no se deben.' },
      ],
      idea: 'La distancia es cuántos pasos separan dos números. Se escribe con barras y nunca es negativa.' },
    { cap: 0, tipo: 'recta', modo: 'distancia', min: -8, max: 8, ancla: -3, desde: -3, meta: 4,
      texto: '**Tu turno.** Arrastra la ficha desde $-3$ hasta $4$ y mira cuántos pasos recorre.',
      idea: 'De $-3$ a $4$ hay 7 pasos: $|4 - (-3)| = 7$.' },
    { cap: 0, tipo: 'recta', modo: 'dos', min: -8, max: 8, ancla: 1, dist: 4, metas: [-3, 5],
      texto: 'Como la distancia se cuenta hacia los dos lados, a 4 pasos del $1$ hay **dos** lugares. Toca los dos.',
      idea: 'A una misma distancia hay dos lugares: $1 - 4$ y $1 + 4$, uno a cada lado del 1.' },

    // ---- Sumar y restar ----
    { cap: 1, tipo: 'muestra', escena: 'recta', en: { modo: 'salto', min: -8, max: 8, desde: -4 },
      texto: 'Ahora las operaciones. **Sumar es caminar** por la recta.',
      momentos: [
        { de: -4, a: -4, cuenta: '$-4$', dice: 'Salimos de −4. El número que sumamos dice hacia dónde y cuánto caminar.' },
        { de: -4, a: 1, ms: 1800, cuenta: '$-4 + 5 = 1$', dice: 'Sumar 5, un positivo, es dar 5 pasos a la **derecha**: llegamos a 1.' },
        { de: 1, a: -4, ms: 1000, cuenta: '$-4$', dice: 'Volvamos al punto de partida, el −4.' },
        { de: -4, a: -7, ms: 1500, cuenta: '$-4 + (-3) = -7$', dice: 'Sumar −3, un negativo, es dar 3 pasos a la **izquierda**: llegamos a −7.' },
        { de: -7, a: -7, cuenta: '$-4 + (-3) = -7$', dice: 'El signo dice el sentido y el número, cuántos pasos. Como ganar o gastar dinero.' },
      ],
      idea: 'Sumar es moverse: un positivo lleva a la derecha y un negativo, a la izquierda.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: -4, suma: 6, meta: 2,
      texto: '**Tu turno.** Sales de $-4$: arrastra la ficha para sumar $6$.',
      idea: 'Seis pasos a la derecha: $-4 + 6 = 2$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: 2, suma: -5, meta: -3,
      texto: 'Ahora suma $-5$ saliendo de $2$.',
      idea: 'Cinco pasos a la izquierda: $2 + (-5) = -3$.' },
    { cap: 1, tipo: 'muestra', escena: 'recta', en: { modo: 'salto', min: -8, max: 8, desde: 3 },
      texto: '¿Y restar? **Restar es caminar al revés** de lo que harías al sumar.',
      momentos: [
        { de: 3, a: 3, cuenta: '$3$', dice: 'Partimos de 3. Sumar 5 nos llevaría 5 pasos a la derecha…' },
        { de: 3, a: -2, ms: 1800, cuenta: '$3 - 5 = -2$', dice: '…así que restar 5 es ir 5 pasos al revés, a la izquierda: llegamos a −2.' },
        { de: -2, a: 3, ms: 1000, cuenta: '$3$', dice: 'Volvamos al 3. Ahora la pregunta difícil: ¿qué es restar −4?' },
        { de: 3, a: 7, ms: 1700, cuenta: '$3 - (-4) = 7$', dice: 'Sumar −4 iría a la izquierda. Restarlo es al revés: 4 pasos a la **derecha**.' },
        { de: 7, a: 7, marcas: [7], cuenta: '$3 - (-4) = 7$', dice: 'Piénsalo como dinero: si te perdonan una deuda de 4, tu saldo **sube** 4.' },
        { de: 7, a: 7, cuenta: '$3 - (-4) = 3 + 4 = 7$', dice: 'La regla: restar es sumar el opuesto. Dos menos seguidos se vuelven un más.' },
      ],
      idea: 'Restar es sumar el opuesto. Restar un negativo sube: $3 - (-4) = 3 + 4 = 7$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: 3, resta: 7, meta: -4,
      texto: '**Tu turno.** Haz $3 - 7$ con la ficha.',
      idea: 'Siete pasos a la izquierda: $3 - 7 = 3 + (-7) = -4$.' },
    { cap: 1, tipo: 'recta', modo: 'salto', min: -8, max: 8, desde: -2, resta: -6, meta: 4,
      texto: 'Y ahora $-2 - (-6)$: sal de $-2$ y camina al revés de sumar $-6$.',
      idea: 'Quitar seis deudas es ganar seis: $-2 - (-6) = -2 + 6 = 4$.' },

    // ---- El menos da la vuelta ----
    { cap: 2, tipo: 'muestra', escena: 'saltos', en: { a: -3, min: -15, max: 15, meta: 12, desde: 1 },
      texto: 'Multiplicar. La idea: **repetir saltos iguales**, como una rana que siempre salta lo mismo.',
      momentos: [
        { de: -3, a: -3, cuenta: '$(-3) \\cdot 1 = -3$', dice: 'Este salto mide −3: tres pasos hacia la izquierda.' },
        { de: -3, a: -12, ms: 2200, cuenta: '$(-3) \\cdot 4 = -12$', dice: 'Multiplicar por 4 es repetir el mismo salto 4 veces. Mira cada salto.' },
        { de: -12, a: -12, cuenta: '$(-3) \\cdot 4 = -12$', dice: 'Es como deber 3 a cuatro amigos: en total debes 12.' },
        { de: -12, a: 12, ms: 3000, cuenta: '$(-3) \\cdot (-4) = 12$', dice: 'Ahora las veces son −4. El menos de las veces hace que toda la cadena **dé la vuelta** en el 0.' },
        { de: 12, a: 12, cuenta: '$(-3) \\cdot (-4) = 12$', dice: 'Dar la vuelta a algo negativo lo vuelve positivo: menos por menos da más.' },
      ],
      idea: 'Multiplicar es repetir saltos. Multiplicar por un negativo **da la vuelta** en el 0: $(-3)(-4) = 12$.' },
    { cap: 2, tipo: 'saltos', a: 2, min: -12, max: 12, meta: -8,
      texto: '**Tu turno.** Cada salto mide $2$. Lleva la punta hasta el aro.',
      idea: 'Cuatro saltos de $2$ y una vuelta: $2 \\cdot (-4) = -8$.' },
    { cap: 2, tipo: 'saltos', a: -4, min: -16, max: 16, meta: 12,
      texto: 'Ahora los saltos miden $-4$. Lleva la punta hasta el aro.',
      idea: 'Tres saltos de $-4$ y una vuelta: $(-4)(-3) = 12$.' },
    { cap: 2, tipo: 'muestra', escena: 'signos', en: { factores: [2, 3, 2], menos: 9 },
      texto: 'Con varios factores, **cada signo menos es una vuelta**. Mira cómo cambia el resultado.',
      momentos: [
        { dice: 'Multiplicamos 2 · 3 · 2. Sin signos menos nadie da la vuelta: el producto es positivo.' },
        { i: 0, dice: 'Un menos: el producto da una vuelta y queda mirando al lado negativo.' },
        { i: 1, dice: 'Dos menos: dos vueltas. Una deshace la otra y vuelve a ser positivo.' },
        { i: 2, dice: 'Tres menos: otra vuelta más. Negativo otra vez.' },
        { dice: 'No importa **cuál** factor sea negativo, sino **cuántos**: par da positivo, impar da negativo.' },
      ],
      idea: 'Número **par** de signos menos: positivo. Número **impar**: negativo.' },
    { cap: 2, tipo: 'signos', factores: [2, 3, 1, 2], menos: 3,
      texto: '**Tu turno.** Toca los factores para volverlos negativos y deja **tres** signos menos.',
      idea: 'Tres signos menos, impar: el producto es negativo.' },

    // ---- Las capas ----
    { cap: 3, tipo: 'muestra', escena: 'capas', en: { expr: '5 + 3 * ( 2 - 6 ) ^ 2' },
      texto: 'Última idea: en una cuenta larga **el orden importa**. Se resuelve por capas, como pelar una cebolla.',
      momentos: [
        { cuenta: '$2 - 6 = -4$', dice: 'Primero, lo que está dentro del paréntesis: es una caja que se abre antes que todo.' },
        { cuenta: '$(-4)^2 = 16$', dice: 'Luego, la potencia. El menos está dentro del paréntesis, así que también se eleva.' },
        { cuenta: '$3 \\cdot 16 = 48$', dice: 'Después, multiplicaciones y divisiones: 3 por 16 da 48.' },
        { cuenta: '$5 + 48 = 53$', dice: 'Al final, sumas y restas. Si hubieras sumado 5 + 3 primero, saldría otro número.' },
      ],
      idea: 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.' },
    { cap: 3, tipo: 'capas', expr: '6 + 2 * ( 1 - 4 ) ^ 2',
      texto: '**Tu turno.** Toca la operación que va primero; el resultado se funde solo. Sigue hasta que quede un número.',
      idea: 'Capa por capa: $6 + 2 \\cdot (1 - 4)^2 = 6 + 2 \\cdot 9 = 24$.' },
    { cap: 3, tipo: 'capas', expr: '18 / 3 * 2 - 7',
      texto: '× y ÷ están en la **misma** capa: entre ellas va primero la que está más a la izquierda. Toca en orden.',
      idea: 'En $18 \\div 3 \\cdot 2$ va primero la división, por estar a la izquierda: da $12$, no $3$.' },
    { cap: 3, tipo: 'casillas', filas: [{ tex: '$-3^2$', r: '−9' }, { tex: '$(-3)^2$', r: '9' }], fichas: ['9', '−6', '−9', '6'],
      pista: 'Mira si el menos está dentro del paréntesis: solo entonces se eleva.',
      texto: 'Un detalle: en $-3^2$ la potencia va antes que el menos, que está **afuera**. En $(-3)^2$ se eleva todo. Toca cada resultado.',
      idea: 'En $(-3)^2$ el menos está adentro y se eleva: $9$. En $-3^2$ se queda afuera: $-9$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'recta', modo: 'distancia', min: -8, max: 8, ancla: -2, desde: -2, meta: 6,
      texto: 'Un equipo empezó el torneo con diferencia de gol $-2$ y lo terminó con $+6$. ¿En cuánto mejoró? Mídelo con la ficha.',
      idea: 'De $-2$ a $6$ hay $|6 - (-2)| = 8$: el equipo mejoró en 8 goles.' },
    { cap: 4, tipo: 'cierre', clave: 'gol', real: '8',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Enteros en la recta, opuestos, distancia, sumar y restar, signos y capas.' },
  ],
};
;
//#archivo js/explora-pu-ct-1.js
// Preuniversitario · pu-ct-1 «Sumar y restar por columnas» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): para quien
// casi no sabe nada. Piezas de 100, 10 y 1; llevar, prestar, comprobar y ubicar en la recta. Los ejercicios van intercalados.
// Los ejemplos no son los de los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i);
  // Tres columnas de piezas: centenas (cuadros), decenas (barras) y unidades (puntos).
  const piezas = (v, K) => {
    let h = K.t(170, 20, v.t || '', 'ta') + ['centenas', 'decenas', 'unidades'].map((n, i) => K.t([62, 172, 282][i], 42, n, 's tm')).join('');
    h += rango(v.c).map(i => K.r(18 + (i % 3) * 31, 52 + Math.floor(i / 3) * 31, 27, 27, 'fg', 3)).join('');
    h += rango(v.d).map(i => K.r(127 + (i % 10) * 9.2, 52 + Math.floor(i / 10) * 38, 6, 32, 'fa', 2)).join('');
    h += rango(v.u).map(i => K.c(250 + (i % 5) * 16, 59 + Math.floor(i / 5) * 18, 6, 'ff')).join('');
    h += K.l(116, 32, 116, 150, 'lm d') + K.l(228, 32, 228, 150, 'lm d');
    h += [v.c, v.d, v.u].map((n, i) => K.t([62, 172, 282][i], 162, R(n), 'b')).join('');
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Cuenta en vertical: a y b en columnas C, D y U. v.k = columnas del resultado que ya se ven (desde la derecha);
  // v.m2, v.m1, v.m0: lo que se anota arriba de las centenas, decenas y unidades (lo que se lleva o lo que queda al prestar).
  const CX = [140, 190, 240];
  const cuenta = (a, b, res, sg) => (v, K) => {
    const col = (s, y, cls) => String(s).padStart(3, ' ').split('').map((c, i) => (c === ' ' ? '' : K.t(CX[i], y, c, cls))).join('');
    let h = K.t(170, 18, v.t || '', 'ta') + ['C', 'D', 'U'].map((n, i) => K.t(CX[i], 38, n, 's tm')).join('');
    const hi = R(v.hi);
    if (hi) h += K.r(CX[3 - hi] - 19, 44, 38, 128, 'fn', 10);
    h += [v.m2, v.m1, v.m0].map((m, i) => (m ? K.t(CX[i], 58, m, 'tf') : '')).join('');
    h += col(a, 88, 'B') + col(b, 122, 'B') + K.t(98, 122, sg, 'b') + K.l(86, 134, 266, 134);
    const r = String(res).padStart(3, ' ').split('');
    h += r.map((c, i) => (c !== ' ' && 3 - i <= R(v.k) ? K.t(CX[i], 164, c, 'B to') : '')).join('');
    return h + K.t(170, 194, v.n || '', 's tg');
  };
  const C0 = { t: '', hi: 0, k: 0, m2: '', m1: '', m0: '', n: '' };
  // Recta de 0 a 1000 con una ficha en v.p y, si v.de >= 0, el arco del salto desde v.de.
  const recta = (v, K) => {
    const X = n => 22 + n * 0.296;
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(14, 110, 326, 110);
    for (let n = 0; n <= 1000; n += 100) h += K.l(X(n), n % 200 ? 106 : 102, X(n), n % 200 ? 114 : 118, 'lm') + (n % 200 ? '' : K.t(X(n), 136, n, 's tm'));
    if (v.de >= 0 && Math.abs(v.p - v.de) > 4) h += `<path class="xl lg" d="M${XPK.n(X(v.de))} 100 Q${XPK.n((X(v.de) + X(v.p)) / 2)} 44 ${XPK.n(X(v.p))} 100"/>`;
    return h + K.c(X(v.p), 110, 7, 'fa') + K.t(Math.max(30, Math.min(310, X(v.p))), 56, R(v.p), 'b') + K.t(170, 164, v.r || '', 'tg');
  };
  const P0 = { c: 0, d: 0, u: 0, t: '', r: '' };
  const mano = (c, d, u) => [c * 100 + d * 10 + u];

  xpLec('pu-ct-1', [
    ['Desde cero: contar con piezas',
      xpMira('dibujo', 'Empecemos desde cero: ¿cómo se cuentan muchas cosas? Armando **paquetes de diez**.', { dib: piezas, v: P0, alto: 200 }, [
        ['Cada punto es una cosa suelta, por ejemplo una moneda de 1 peso.', { u: 1, t: 'una suelta vale 1' }],
        ['Contamos: 1, 2, 3, hasta 9. En una sola columna caben nueve.', { u: 9, r: '9' }],
        ['Llega una más y son diez. Se amarran en un paquete: una **decena**.', { u: 0, d: 1, t: '10 sueltas = 1 decena', r: '10' }],
        ['Dos paquetes y tres sueltas son 23: veinte y tres.', { d: 2, u: 3, t: '2 decenas y 3 unidades', r: '23' }],
        ['Diez paquetes de diez forman un cuadro de cien: una **centena**.', { c: 1, d: 0, u: 0, t: '10 decenas = 1 centena', r: '100' }],
        ['Las sueltas también se llaman **unidades**. Es la misma palabra.', { c: 1, d: 4, u: 6, t: 'centena, decena y unidad', r: '146' }],
      ], 'Diez unidades hacen una decena, y diez decenas hacen una centena.'),
      xpHaz('casillas', 'Mira cuánto vale cada paquete y pon el número que se forma.',
        { filas: [{ tex: '$\\text{4 decenas}$', r: '40' }, { tex: '$\\text{3 centenas y 5 unidades}$', r: '305' }], fichas: ['4', '40', '305', '35', '350'], pista: 'Una decena vale diez y una centena vale cien.' },
        'Cuatro paquetes de diez son 40. Tres centenas y cinco sueltas son 305.')],
    ['El puesto de cada cifra',
      xpMira('dibujo', 'Un número se escribe con **cifras**, del 0 al 9. Lo importante es **dónde** está cada una.', { dib: piezas, v: { c: 3, d: 5, u: 2, t: '352', r: '' }, alto: 200 }, [
        ['En 352 hay tres cifras. Se leen de izquierda a derecha: 3, 5 y 2.', {}],
        ['La de la derecha cuenta unidades: aquí hay 2.', { r: '2 vale 2' }],
        ['La del medio cuenta decenas: 5 paquetes de diez valen 50.', { r: '5 vale 50' }],
        ['La de la izquierda cuenta centenas: 3 cuadros valen 300.', { r: '3 vale 300' }],
        ['Todo junto: 300 más 50 más 2 da 352.', { r: '300 + 50 + 2' }],
        ['Si no hay decenas, se escribe un 0 para guardar el puesto: 302.', { d: 0, t: '302', r: '300 + 0 + 2' }],
      ], 'La misma cifra vale distinto según el puesto. El 0 guarda un puesto vacío.'),
      xpHaz('dibujo', 'Arma el número **407** moviendo las centenas, las decenas y las unidades.', {
        dib: (v, K) => piezas({ ...v, t: 'arma el número', r: String(mano(v.c, v.d, v.u)[0]) }, K), v: { c: 0, d: 0, u: 0 }, metas: { c: 4, d: 0, u: 7 }, alto: 336,
        manijas: [{ k: 'c', min: 0, max: 9, paso: 1, et: 'centenas' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }],
        dice: v => `Llevas ${mano(v.c, v.d, v.u)[0]}.`, pista: 'El cero del medio dice que no hay ninguna decena.' }, '407 es 4 centenas, 0 decenas y 7 unidades.')],
    ['Paso a paso: armar y cambiar billetes',
      xpMira('dibujo', 'Con **dinero** pasa igual: un billete de 10 vale lo mismo que diez monedas de 1.', { dib: piezas, v: { c: 1, d: 3, u: 4, t: '134 pesos', r: '' }, alto: 200 }, [
        ['Tienes 134 pesos: un billete de 100, tres de 10 y cuatro monedas.', { r: '100 + 30 + 4' }],
        ['Cambias el billete de 100 por diez billetes de 10. No ganas ni pierdes.', { c: 0, d: 13, t: 'cambiamos 100 por diez de 10', r: '130 + 4' }],
        ['Siguen siendo 134, aunque ahora son trece billetes de 10.', { r: '134' }],
        ['Cambias uno de 10 por diez monedas. Ahora hay 14 monedas.', { d: 12, u: 14, t: 'cambiamos 10 por diez de 1', r: '120 + 14' }],
        ['Un número se puede armar de muchas maneras sin cambiar su valor.', { r: '134 en las tres formas' }],
      ], 'Cambiar una pieza por diez más pequeñas no cambia el total.'),
      xpHaz('casillas', 'Sin billetes de 100: ¿cuántos billetes de 10 faltan para completar cada número?',
        { filas: [{ tex: '$216 = \\square \\text{ de 10} + 6$', r: '21' }, { tex: '$140 = \\square \\text{ de 10}$', r: '14' }], fichas: ['21', '14', '2', '1', '4'], pista: 'Cada centena se vuelve diez billetes de 10.' },
        '216 son 21 billetes de 10 y 6 monedas. 140 son 14 billetes de 10.')],
    ['Sumar por columnas',
      xpMira('dibujo', '**Sumar** es juntar. Se juntan piezas del mismo tamaño: unidades con unidades.', { dib: cuenta(243, 135, 378, '+'), v: C0, alto: 205 }, [
        ['Escribimos 243 y debajo 135, cada cifra en su columna.', { t: '243 + 135' }],
        ['Empezamos por la derecha, las unidades: 3 más 5 da 8.', { hi: 1, k: 1, n: '3 + 5 = 8' }],
        ['Seguimos con las decenas: 4 más 3 da 7.', { hi: 2, k: 2, n: '4 + 3 = 7' }],
        ['Y por último las centenas: 2 más 1 da 3.', { hi: 3, k: 3, n: '2 + 1 = 3' }],
        ['El resultado se llama **suma** o total: 378.', { hi: 0, n: 'total: 378' }],
        ['Se alinea por la derecha: unidad debajo de unidad, nunca corrido.', { n: 'columnas ordenadas' }],
      ], 'Se suma columna por columna, empezando por las unidades de la derecha.'),
      xpHaz('casillas', 'Suma columna por columna y pon cada total.',
        { filas: [{ tex: '$52 + 36$', r: '88' }, { tex: '$614 + 205$', r: '819' }], fichas: ['88', '819', '78', '809', '864'], pista: 'Empieza por las unidades y no corras las cifras.' },
        '52 + 36 = 88 y 614 + 205 = 819.')],
    ['Paso a paso: llevar',
      xpMira('dibujo', '¿Y si una columna pasa de 9? Se **lleva**: diez unidades se vuelven una decena.', { dib: piezas, v: { c: 0, d: 7, u: 13, t: '46 + 37', r: '' }, alto: 200 }, [
        ['46 más 37: juntamos 7 decenas y 13 unidades.', { r: '6 + 7 = 13 unidades' }],
        ['13 no cabe en una sola cifra. Sacamos diez unidades.', { t: '13 unidades no caben' }],
        ['Esas diez forman una decena: quedan 3 unidades y 8 decenas.', { u: 3, d: 8, t: 'diez unidades = una decena', r: '8 decenas y 3' }],
        ['El resultado es 83. A eso se le dice «llevar una».', { r: '46 + 37 = 83' }],
      ], 'Cuando una columna llega a diez o más, diez piezas pasan como una a la columna de la izquierda.'),
      xpMira('dibujo', 'Ahora en la cuenta escrita, donde se puede llevar **dos veces**.', { dib: cuenta(268, 157, 425, '+'), v: C0, alto: 205 }, [
        ['268 más 157. Unidades: 8 más 7 da 15.', { t: '268 + 157', hi: 1, n: '8 + 7 = 15' }],
        ['Se escribe el 5 y la decena sube a la columna del medio.', { k: 1, m1: '1', n: 'escribo 5, llevo 1' }],
        ['Decenas: 6 más 5 más la 1 que llegó da 12.', { hi: 2, n: '6 + 5 + 1 = 12' }],
        ['Se escribe el 2 y una centena sube a la izquierda.', { k: 2, m2: '1', n: 'escribo 2, llevo 1' }],
        ['Centenas: 2 más 1 más la que llegó da 4.', { hi: 3, k: 3, n: '2 + 1 + 1 = 4' }],
        ['La suma es 425. Nunca olvides sumar lo que llevaste.', { hi: 0, n: 'total: 425' }],
      ], 'Se escribe la unidad de cada columna y lo que se lleva se suma en la siguiente.'),
      xpHaz('casillas', 'Suma con cuidado de lo que llevas.',
        { filas: [{ tex: '$29 + 45$', r: '74' }, { tex: '$187 + 236$', r: '423' }], fichas: ['74', '423', '64', '313', '414'], pista: 'Cuando una columna pase de nueve, anota la que llevas arriba de la siguiente.' },
        '29 + 45 = 74 y 187 + 236 = 423.')],
    ['Restar por columnas',
      xpMira('dibujo', '**Restar** es quitar. Se quita columna por columna, también desde la derecha.', { dib: cuenta(587, 243, 344, '−'), v: C0, alto: 205 }, [
        ['Tienes 587 y quitas 243. El de arriba es el que se tiene.', { t: '587 − 243' }],
        ['Unidades: a 7 le quitas 3 y quedan 4.', { hi: 1, k: 1, n: '7 − 3 = 4' }],
        ['Decenas: a 8 le quitas 4 y quedan 4.', { hi: 2, k: 2, n: '8 − 4 = 4' }],
        ['Centenas: a 5 le quitas 2 y quedan 3.', { hi: 3, k: 3, n: '5 − 2 = 3' }],
        ['Lo que queda se llama **resta** o diferencia: 344.', { hi: 0, n: 'quedan 344' }],
        ['El orden importa: se quita el de abajo al de arriba, nunca al revés.', { n: 'arriba menos abajo' }],
      ], 'Se resta columna por columna: la cifra de arriba menos la de abajo.'),
      xpHaz('casillas', 'Resta columna por columna.',
        { filas: [{ tex: '$78 - 35$', r: '43' }, { tex: '$695 - 421$', r: '274' }], fichas: ['43', '274', '113', '216', '33'], pista: 'La cifra de arriba menos la de abajo, de derecha a izquierda.' },
        '78 − 35 = 43 y 695 − 421 = 274.')],
    ['Paso a paso: prestar',
      xpMira('dibujo', '¿Y si arriba hay **menos** que abajo? Se **rompe** una decena en diez unidades.', { dib: piezas, v: { c: 0, d: 6, u: 3, t: '63 − 28', r: '' }, alto: 200 }, [
        ['63 menos 28. Hay 3 unidades y toca quitar 8: no alcanza.', { r: '3 es menos que 8' }],
        ['Rompemos una decena: se convierte en diez unidades.', { d: 5, u: 13, t: 'rompemos una decena', r: '5 decenas y 13' }],
        ['Ahora sí: a 13 le quitamos 8 y quedan 5.', { u: 5, r: '13 − 8 = 5' }],
        ['A las 5 decenas que quedaron les quitamos 2: quedan 3.', { d: 3, r: '5 − 2 = 3' }],
        ['Quedan 3 decenas y 5 unidades: 35. A esto se le dice «prestar».', { t: '63 − 28 = 35', r: '35' }],
      ], 'Si una columna no alcanza, se rompe una pieza de la columna de la izquierda.'),
      xpMira('dibujo', 'El caso difícil: la columna vecina está en **cero**. Hay que ir una columna más.', { dib: cuenta(305, 168, 137, '−'), v: C0, alto: 205 }, [
        ['305 menos 168. A 5 unidades no se les puede quitar 8.', { t: '305 − 168', hi: 1, n: '5 es menos que 8' }],
        ['Las decenas son 0: no hay nada que prestar. Vamos a las centenas.', { hi: 2, n: 'en las decenas no hay' }],
        ['Rompemos una centena: quedan 2 centenas y aparecen 10 decenas.', { m2: '2', m1: '10', n: '3 centenas → 2 y 10 decenas' }],
        ['Ahora rompemos una de esas decenas: quedan 9 y las unidades son 15.', { m1: '9', m0: '15', n: '10 decenas → 9 y 15 unidades' }],
        ['15 menos 8 es 7, 9 menos 6 es 3 y 2 menos 1 es 1.', { hi: 0, k: 3, n: '15−8, 9−6, 2−1' }],
        ['El resultado es 137. Lo prestado ya no está en su columna.', { n: 'quedan 137' }],
      ], 'Con un cero en medio, se rompe una centena en decenas y después una decena en unidades.'),
      xpHaz('casillas', 'Presta donde haga falta.',
        { filas: [{ tex: '$74 - 29$', r: '45' }, { tex: '$600 - 241$', r: '359' }], fichas: ['45', '359', '55', '441', '369'], pista: 'Después de prestar, la columna que prestó tiene una menos.' },
        '74 − 29 = 45 y 600 − 241 = 359.')],
    ['Comprobar una resta',
      xpMira('dibujo', 'Una resta se revisa con una **suma**: lo que quedó más lo que quitaste.', { dib: cuenta(137, 168, 305, '+'), v: C0, alto: 205 }, [
        ['Antes restamos 305 menos 168 y dio 137. ¿Estará bien?', { t: '¿305 − 168 = 137?' }],
        ['Sumamos lo que quedó, 137, con lo que se quitó, 168.', { n: '137 + 168' }],
        ['Unidades: 7 más 8 da 15: escribo 5 y llevo 1.', { hi: 1, k: 1, m1: '1', n: '7 + 8 = 15' }],
        ['Decenas: 3 más 6 más 1 da 10: escribo 0 y llevo 1.', { hi: 2, k: 2, m2: '1', n: '3 + 6 + 1 = 10' }],
        ['Centenas: 1 más 1 más 1 da 3.', { hi: 3, k: 3, n: '1 + 1 + 1 = 3' }],
        ['Volvió el 305 del principio: la resta estaba bien.', { hi: 0, n: 'sí, está bien' }],
      ], 'Si resultado más lo quitado devuelve el primer número, la resta está bien.'),
      xpHaz('casillas', 'Pon el número que **comprueba** cada resta.',
        { filas: [{ tex: '$91 - 46 = 45 \\;\\Rightarrow\\; 45 + 46$', r: '91' }, { tex: '$230 - 75 = 155 \\;\\Rightarrow\\; 155 + 75$', r: '230' }], fichas: ['91', '230', '45', '1', '155'], pista: 'La suma debe devolver el número del principio.' },
        'Al sumar de vuelta aparecen 91 y 230.')],
    ['La recta de los números grandes',
      xpMira('dibujo', 'Los números también viven en una **recta**: de izquierda a derecha van creciendo.', { dib: recta, v: { p: 0, de: -1, t: '', r: '' }, alto: 180 }, [
        ['Esta recta va de 0 a 1000. Cada marca pequeña son 100.', { t: 'de cien en cien', r: '' }],
        ['El 500 está justo en la mitad, entre 0 y 1000.', { p: 500, r: 'la mitad de mil' }],
        ['El 750 está entre 700 y 800, justo a mitad de camino.', { p: 750, t: '750', r: 'entre 700 y 800' }],
        ['Sumar es saltar a la derecha: desde 200, sumar 300 llega a 500.', { p: 500, de: 200, t: '200 + 300', r: '500' }],
        ['Restar es saltar a la izquierda: desde 900, quitar 250 llega a 650.', { p: 650, de: 900, t: '900 − 250', r: '650' }],
        ['Saber dónde cae un número ayuda a ver si un resultado tiene sentido.', { r: 'estimar' }],
      ], 'En la recta, sumar salta a la derecha y restar salta a la izquierda.'),
      xpHaz('dibujo', 'Lleva la ficha al resultado de $400 + 350$.', {
        dib: (v, K) => recta({ p: v.p, de: v.p > 400 ? 400 : -1, t: '400 + 350', r: '' }, K), v: { p: 400 }, metas: { p: 750 }, alto: 200,
        manijas: [{ k: 'p', min: 0, max: 1000, paso: 50, et: 'ficha' }], dice: v => `La ficha va en ${v.p}.`, pista: 'Desde 400, tres saltos de cien y uno de cincuenta.' },
        'Desde 400 se saltan 300 y 50: se llega a 750.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '58 + 27 = 75', b1: '58 + 27 = 85', f1: 0, m2: '41 − 18 = 37', b2: '41 − 18 = 23', f2: 0, m3: '30 + 5 = 80', b3: '30 + 5 = 35', f3: 0 }, alto: 190 }, [
        ['Error 1: olvidar la que se lleva. 8 más 7 da 15: hay una decena más.', { f1: 1 }],
        ['Por eso 58 más 27 es 85 y no 75.', {}],
        ['Error 2: restar la cifra pequeña de la grande para no prestar.', { f2: 1 }],
        ['A 1 no se le quita 8: se presta una decena y queda 23.', {}],
        ['Error 3: correr una cifra de columna. El 5 va en las unidades.', { f3: 1 }],
        ['Alineando bien, 30 más 5 es 35.', {}],
      ], 'Cuida lo que llevas, presta cuando toque y alinea las columnas por la derecha.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$66 + 18$', r: '84' }, { tex: '$52 - 34$', r: '18' }, { tex: '$200 + 9$', r: '209' }], fichas: ['84', '18', '209', '74', '22', '290'], pista: 'Revisa la que se lleva, el préstamo y las columnas.' },
        '66 + 18 = 84, 52 − 34 = 18 y 200 + 9 = 209.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una vendedora tiene 403 pesos y entrega 167. Después recibe 90. Pon cuánto queda al entregar, cuánto tiene al final y la suma que comprueba la resta.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'queda' }, { x: 170, y: 58, w: 96, et: 'al final' }, { x: 280, y: 58, w: 96, et: 'comprobación' }], fichas: ['236', '326', '403', '244', '146', '313'], meta: ['236', '326', '403'], alto: 106, pista: 'Entregar resta, recibir suma, y la comprobación devuelve lo del principio.' },
        '403 − 167 = 236, 236 + 90 = 326 y la comprobación 236 + 167 = 403.')],
  ], 'Piezas de 100, 10 y 1: se junta llevando, se quita prestando y se comprueba al revés.');

  xpDetalla('pu-ct-1', {
    practica: {
      'Paso a paso: armar y cambiar billetes': ['ct-arma-billetes', 'ct-valor-puesto'],
      'Paso a paso: llevar': ['ct-funde-diez', 'ct-cifra-escondida'],
      'Paso a paso: prestar': ['ct-rompe-diez'],
      'Comprobar una resta': ['ct-resta-comprobada'],
      'La recta de los números grandes': ['ct-tira-recta'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
;
//#archivo js/explora-pu-ct-2.js
// Preuniversitario · pu-ct-2 «Tablas y multiplicación» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): grupos iguales,
// filas por columnas, apoyos para las tablas, bloques y columnas, para quien casi no sabe nada. Los ejemplos no son los de los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i);
  // Rectángulo de v.f filas por v.c columnas de puntos; v.g resalta las primeras v.g filas con otro color.
  const rejilla = (v, K) => {
    const f = R(v.f), c = R(v.c), s = Math.min(26, 120 / Math.max(1, f), 280 / Math.max(1, c)), x0 = 170 - c * s / 2, y0 = 36;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) h += K.c(x0 + (j + 0.5) * s, y0 + (i + 0.5) * s, s * 0.33, i < R(v.g || 0) ? 'fg' : 'fa');
    if (f && c) h += K.r(x0 - 4, y0 - 4, c * s + 8, f * s + 8, 'fn', 8);
    return h + K.t(170, 176, v.r || '', 'b') + K.t(170, 200, v.n || '', 's tm');
  };
  // Cuatro bloques de (v.a10 + v.a1) por (v.b10 + v.b1): cada uno aparece con su producto cuando v.k lo alcanza.
  const bloques = (v, K) => {
    const B = [[40, 38, 200, 82], [244, 38, 70, 82], [40, 124, 200, 46], [244, 124, 70, 46]];
    const t = [`${R(v.a10)} × ${R(v.b10)}`, `${R(v.a10)} × ${R(v.b1)}`, `${R(v.a1)} × ${R(v.b10)}`, `${R(v.a1)} × ${R(v.b1)}`];
    const p = [v.a10 * v.b10, v.a10 * v.b1, v.a1 * v.b10, v.a1 * v.b1].map(R), cl = ['fa', 'fg', 'fg', 'fa'];
    let h = K.t(170, 16, v.top || '', 'ta') + K.t(140, 32, R(v.b10), 's') + K.t(279, 32, R(v.b1), 's') + K.t(30, 84, R(v.a10), 's', 'end') + K.t(30, 152, R(v.a1), 's', 'end');
    B.forEach(([x, y, w, a], i) => { h += K.r(x, y, w, a, R(v.k) > i ? cl[i] : 'fc', 6) + K.t(x + w / 2, y + a / 2 - 2, t[i], 's') + K.f(R(v.k) - i, K.t(x + w / 2, y + a / 2 + 18, p[i], '')); });
    return h + K.t(170, 192, v.r || '', 'b tg');
  };
  // Multiplicación en columnas: a por b, con las filas parciales que se van mostrando.
  const colum = (a, b, p1, p2, tot) => (v, K) => {
    let h = K.t(170, 18, v.t || '', 'ta') + K.t(230, 48, a, 'B', 'end') + K.t(230, 86, `× ${b}`, 'B', 'end') + K.l(130, 97, 244, 97);
    h += K.f(v.k1, K.t(230, 124, p1, 'B', 'end')) + K.f(v.k2, K.t(230, 158, p2, 'B', 'end') + K.l(130, 167, 244, 167)) + K.f(v.k3, K.t(230, 196, tot, 'B to', 'end'));
    h += K.f(v.k1, K.t(255, 122, v.e1 || '', 's tm', 'start')) + K.f(v.k2, K.t(255, 156, v.e2 || '', 's tm', 'start'));
    return h + K.t(70, 60, v.n || '', 's tg');
  };
  const V = { f: 0, c: 0, g: 0, t: '', r: '', n: '' };
  const B0 = { a10: 10, a1: 6, b10: 10, b1: 2, k: 0, top: '16 × 12', r: '' };
  const C0 = { k1: 0, k2: 0, k3: 0, t: '', n: '', e1: '', e2: '' };

  xpLec('pu-ct-2', [
    ['Desde cero: grupos iguales',
      xpMira('dibujo', 'Empecemos desde cero: **multiplicar** es contar grupos iguales sin contar de uno en uno.', { dib: rejilla, v: V, alto: 210 }, [
        ['Un grupo de 5 puntos. Son 5.', { f: 1, c: 5, t: '1 grupo de 5', r: '5' }],
        ['Dos grupos iguales: 5 y 5. Son 10.', { f: 2, t: '2 grupos de 5', r: '5 + 5 = 10' }],
        ['Tres grupos: 5 y 5 y 5. Son 15.', { f: 3, t: '3 grupos de 5', r: '5 + 5 + 5 = 15' }],
        ['Escribimos 3 × 5. El signo × se lee «por».', { r: '3 × 5 = 15', n: '× quiere decir «por»' }],
        ['También se escribe con un punto en el medio: 3 · 5.', { n: '3 · 5 es lo mismo' }],
        ['Los números que se multiplican se llaman factores, y el resultado, producto.', { n: 'factores y producto' }],
      ], 'Multiplicar es sumar el mismo número varias veces: $3 \\cdot 5 = 5 + 5 + 5 = 15$.'),
      xpHaz('casillas', 'Cada suma se puede escribir corto. Pon el producto.',
        { filas: [{ tex: '$4 + 4 + 4$', r: '12' }, { tex: '$8 + 8 + 8 + 8$', r: '32' }], fichas: ['12', '32', '16', '14', '24'], pista: 'Cuenta cuántos grupos hay y de cuánto es cada uno.' },
        'Son 3 grupos de 4, que dan 12, y 4 grupos de 8, que dan 32.'),
      xpMira('dibujo', 'Dos casos especiales que conviene tener claros: multiplicar por **1** y por **0**.', { dib: rejilla, v: V, alto: 210 }, [
        ['Un solo grupo de 8 puntos: 1 × 8 es 8.', { f: 1, c: 8, t: 'un grupo', r: '1 × 8 = 8' }],
        ['Multiplicar por 1 no cambia el número: es tenerlo una sola vez.', { n: 'por 1 queda igual' }],
        ['Ocho grupos de un punto también son 8.', { f: 8, c: 1, t: 'ocho grupos de 1', r: '8 × 1 = 8' }],
        ['Cero grupos de 8 es no tener nada: da 0.', { f: 0, c: 8, t: 'ningún grupo', r: '0 × 8 = 0' }],
        ['Cualquier número por 0 es 0, por grande que sea.', { n: 'por 0 siempre da 0' }],
      ], 'Por 1 el número queda igual; por 0 el resultado siempre es 0.'),
      xpHaz('casillas', 'Pon cada producto.',
        { filas: [{ tex: '$1 \\cdot 19$', r: '19' }, { tex: '$57 \\cdot 0$', r: '0' }], fichas: ['19', '0', '20', '57', '1'], pista: 'Una vez algo es ese mismo número; ninguna vez es nada.' },
        '1 · 19 = 19 y 57 · 0 = 0.')],
    ['Filas por columnas',
      xpMira('dibujo', 'Los grupos puestos en orden forman un **rectángulo**: filas acostadas y columnas paradas.', { dib: rejilla, v: { f: 4, c: 5, g: 0, t: '', r: '', n: '' }, alto: 210 }, [
        ['Una fila es la línea acostada. Aquí hay 4 filas.', { g: 1, t: 'una fila', n: '4 filas' }],
        ['Cada fila tiene 5 puntos: son 5 columnas.', { g: 0, t: 'columnas', n: '5 columnas' }],
        ['Las casillas son filas por columnas: 4 × 5 = 20.', { r: '4 × 5 = 20', t: 'filas × columnas' }],
        ['Si lo giramos, quedan 5 filas de 4.', { f: 5, c: 4, t: 'girado', r: '5 × 4 = 20', n: '5 filas de 4' }],
        ['Son los mismos puntos: el orden de los factores no cambia el producto.', { r: '4 × 5 = 5 × 4', n: 'se puede cambiar el orden' }],
        ['Con eso, cada tabla que aprendes sirve para dos cuentas.', { n: 'la mitad del trabajo' }],
      ], 'Un rectángulo tiene filas × columnas casillas, y girarlo no cambia cuántas son.'),
      xpHaz('dibujo', 'Arma un rectángulo de **15** puntos con **3** filas.', {
        dib: (v, K) => rejilla({ f: v.f, c: v.c, t: 'filas × columnas', r: `${v.f} × ${v.c} = ${v.f * v.c}`, n: '' }, K), v: { f: 1, c: 1 }, metas: { f: 3, c: 5 }, alto: 296,
        manijas: [{ k: 'f', min: 1, max: 6, paso: 1, et: 'filas' }, { k: 'c', min: 1, max: 8, paso: 1, et: 'columnas' }], dice: v => `Llevas ${v.f * v.c} puntos.`, pista: 'Fija las filas que se piden y estira las columnas.' },
        '3 filas de 5 son 15 puntos.')],
    ['Las tablas sin sufrir: diez y cinco',
      xpMira('dibujo', 'Dos tablas son **fáciles** y sirven de apoyo: la del 10 y la del 5.', { dib: rejilla, v: { f: 3, c: 10, g: 0, t: '', r: '', n: '' }, alto: 210 }, [
        ['3 filas de 10 son 30: tres decenas.', { t: '3 × 10', r: '30' }],
        ['Por 10 es correr las cifras: 3 se vuelve 30 y 8 se vuelve 80.', { n: 'se agrega un cero' }],
        ['Por 5 es la mitad de por 10.', { c: 5, t: '3 × 5', r: '15', n: 'la mitad de 30' }],
        ['Y 9 filas son 10 filas menos una.', { f: 6, c: 9, g: 5, t: '9 por algo = 10 veces menos 1', r: '', n: 'diez menos una' }],
        ['Para 9 × 6: diez veces 6 es 60, quito un 6 y queda 54.', { r: '9 × 6 = 60 − 6 = 54', n: '' }],
      ], 'Por 10 se agrega un cero; por 5 es la mitad; por 9 es diez veces menos una vez.'),
      xpHaz('casillas', 'Usa los apoyos: diez, la mitad y diez menos uno.',
        { filas: [{ tex: '$5 \\cdot 14$', r: '70' }, { tex: '$9 \\cdot 4$', r: '36' }], fichas: ['70', '36', '140', '45', '40'], pista: 'Por cinco es la mitad de por diez. Por nueve, diez veces y quitar una.' },
        '5 · 14 es la mitad de 140, 70. 9 · 4 es 40 − 4 = 36.'),
      xpMira('dibujo', 'La tabla del **11** y la del **2** también son amigas.', { dib: rejilla, v: { f: 2, c: 7, g: 0, t: '', r: '', n: '' }, alto: 210 }, [
        ['Por 2 es el doble: dos filas de 7 son 14.', { t: 'el doble', r: '2 × 7 = 14' }],
        ['El doble de 9 es 18: dos filas de 9.', { c: 9, r: '2 × 9 = 18' }],
        ['Por 11 es diez veces más una vez.', { f: 3, c: 11, g: 3, t: 'once veces', n: 'diez veces y una más' }],
        ['3 × 11: diez veces 3 es 30, más otro 3, son 33.', { r: '3 × 11 = 33' }],
        ['Con dos cifras iguales en el resultado es fácil de recordar: 33.', { n: '33, 44, 55' }],
      ], 'Por 2 es doblar; por 11 es diez veces y una vez más.')],
    ['Paso a paso: una tabla desde otra',
      xpMira('dibujo', 'Si no te sabes un producto, sal de uno **vecino** y suma o dobla.', { dib: rejilla, v: { f: 5, c: 6, g: 5, t: '', r: '', n: '' }, alto: 210 }, [
        ['¿Cuánto es 6 × 6? Quizá sepas 5 × 6: son 30.', { t: '5 × 6', r: '30' }],
        ['Agregamos una fila más de 6.', { f: 6, g: 5, t: 'una fila más', r: '30 + 6' }],
        ['Entonces 6 × 6 es 36.', { r: '6 × 6 = 36' }],
        ['Otro truco: doblar. 2 filas de 4 son 8.', { f: 2, c: 4, g: 0, t: 'doblar', r: '2 × 4 = 8', n: '' }],
        ['4 filas son el doble: 16.', { f: 4, g: 2, r: '4 × 4 = 16', n: 'el doble de 8' }],
        ['Y 8 filas se obtienen doblando otra vez: 32.', { f: 8, g: 4, r: '8 × 4 = 32', n: 'el doble de 16' }],
      ], 'Un producto difícil sale de uno fácil: agrega una fila o dobla el resultado.'),
      xpHaz('casillas', 'Saca cada producto desde el de arriba.',
        { filas: [{ tex: '$9 \\cdot 5 = 45 \\;\\Rightarrow\\; 9 \\cdot 6$', r: '54' }, { tex: '$4 \\cdot 9 = 36 \\;\\Rightarrow\\; 8 \\cdot 9$', r: '72' }], fichas: ['54', '72', '51', '46', '40'], pista: 'La primera agrega un grupo de nueve; la segunda dobla.' },
        '45 + 9 = 54 y el doble de 36 es 72.')],
    ['Multiplicar por diez y por cien',
      xpMira('dibujo', 'Los productos grandes empiezan por saber qué pasa con los **ceros**.', { dib: (v, K) => K.t(170, 30, v.t || '', 'ta') + K.t(170, 82, v.a || '', 'B') + K.t(170, 128, v.b || '', 'B tg') + K.l(40, 146, 300, 146, 'lm') + K.t(170, 172, v.n || '', 's tm'), v: { t: '', a: '', b: '', n: '' }, alto: 190 }, [
        ['24 × 10 son 24 decenas, o sea 240.', { t: 'por 10', a: '24 × 10', b: '240' }],
        ['Por 100 son 24 centenas: 2 400.', { t: 'por 100', a: '24 × 100', b: '2 400' }],
        ['¿Y 3 × 40? Son 3 veces 4 decenas.', { t: 'con cero al final', a: '3 × 40', b: '12 decenas' }],
        ['12 decenas son 120. Se multiplica 3 × 4 y se pone el cero.', { b: '120', n: '3 × 4, y un cero' }],
        ['Con dos ceros igual: 20 × 30 es 6 y dos ceros, 600.', { t: 'dos ceros', a: '20 × 30', b: '600', n: '2 × 3, y dos ceros' }],
      ], 'Multiplica las cifras sin ceros y al final pon todos los ceros de los dos factores.'),
      xpHaz('casillas', 'Multiplica y cuenta los ceros.',
        { filas: [{ tex: '$30 \\cdot 7$', r: '210' }, { tex: '$40 \\cdot 50$', r: '2000' }], fichas: ['210', '2000', '21', '200', '2100'], pista: 'Haz el producto sin ceros y luego agrégalos todos.' },
        '3 · 7 = 21 y un cero: 210. 4 · 5 = 20 y dos ceros: 2000.')],
    ['Paso a paso: partir en bloques',
      xpMira('dibujo', 'Para 16 × 12 se parte cada número en **decenas y sueltas**: 10 + 6 y 10 + 2.', { dib: bloques, v: B0, alto: 205 }, [
        ['El rectángulo de 16 por 12 se corta en cuatro bloques.', {}],
        ['Primer bloque: 10 filas de 10 son 100.', { k: 1 }],
        ['Segundo: 10 filas de 2 son 20.', { k: 2 }],
        ['Tercero: 6 filas de 10 son 60.', { k: 3 }],
        ['Cuarto: 6 filas de 2 son 12.', { k: 4 }],
        ['Se suman los cuatro: 100 + 20 + 60 + 12 = 192.', { r: '16 × 12 = 192' }],
      ], 'Un producto grande es la suma de cuatro productos pequeños: uno por cada bloque.'),
      xpHaz('fichas', 'Parte $15 \\cdot 13$ en bloques: pon los cuatro productos y el total.', {
        slots: [{ x: 62, y: 38, w: 88, et: '10 × 10' }, { x: 170, y: 38, w: 88, et: '10 × 3' }, { x: 278, y: 38, w: 88, et: '5 × 10' }, { x: 100, y: 108, w: 88, et: '5 × 3' }, { x: 240, y: 108, w: 88, et: 'total' }],
        fichas: ['100', '30', '50', '15', '195', '8', '180'], meta: ['100', '30', '50', '15', '195'], alto: 150, pista: 'Cada bloque es un lado por el otro; el total junta los cuatro.' },
        '100 + 30 + 50 + 15 = 195.')],
    ['Paso a paso: por columnas',
      xpMira('dibujo', 'La forma escrita hace lo mismo que los bloques, **fila por fila**. Empecemos con 34 × 6.', { dib: colum(34, 6, 24, 180, 204), v: C0, alto: 208 }, [
        ['34 son 30 y 4. El 6 multiplica a cada parte.', { t: '34 × 6' }],
        ['Primero las sueltas: 6 × 4 = 24.', { k1: 1, e1: '6 × 4' }],
        ['Luego las decenas: 6 × 30 = 180.', { k2: 1, e2: '6 × 30' }],
        ['Se suman las dos filas: 24 + 180 = 204.', { k3: 1, n: 'total' }],
        ['En la forma corta se escribe 4 y se lleva 2 para las decenas.', { n: 'llevo 2' }],
      ], 'Cada cifra multiplica por separado y las filas se suman.'),
      xpMira('dibujo', 'Ahora con **dos cifras** abajo: 32 × 24. La cifra de las decenas vale diez veces más.', { dib: colum(32, 24, 128, 640, 768), v: C0, alto: 208 }, [
        ['32 × 24: el 24 son 4 sueltas y 2 decenas.', { t: '32 × 24' }],
        ['Primera fila: 32 por las 4 sueltas, que da 128.', { k1: 1, e1: '32 × 4' }],
        ['Segunda fila: 32 por 20, no por 2. Da 640.', { k2: 1, e2: '32 × 20' }],
        ['El cero de 640 viene de que ese 2 son dos decenas.', { n: 'es por veinte' }],
        ['Se suman las filas: 128 + 640 = 768.', { k3: 1, n: 'total' }],
      ], 'La segunda fila multiplica por las decenas: lleva un cero más.'),
      xpHaz('casillas', 'Multiplica por partes y suma.',
        { filas: [{ tex: '$47 \\cdot 3$', r: '141' }, { tex: '$21 \\cdot 32$', r: '672' }], fichas: ['141', '672', '121', '105', '641'], pista: 'En la segunda, una fila es por dos y la otra por treinta.' },
        '47 · 3 = 141; 21 · 32 = 42 + 630 = 672.')],
    ['Comprobar el tamaño',
      xpMira('dibujo', 'Antes de dar un producto, **estima**: redondea a números fáciles.', { dib: (v, K) => K.r(30, 44, 280, 128, 'fn', 12) + K.t(170, 28, v.t || '', 'ta') + K.t(170, 78, v.a || '', 'B') + K.t(170, 124, v.b || '', 'B tg') + K.t(170, 160, v.c || '', 'b to') + K.t(170, 184, v.n || '', 's tm'), v: { t: '', a: '', b: '', c: '', n: '' }, alto: 195 }, [
        ['Queremos saber si 19 × 21 da 399 o da 99.', { t: '¿399 o 99?', a: '19 × 21' }],
        ['19 es casi 20 y 21 es casi 20.', { b: '20 × 20' }],
        ['20 × 20 da 400. El resultado debe estar cerca.', { c: '400', n: 'estimación' }],
        ['99 está lejísimos: es imposible. 399 sí tiene sentido.', { t: 'es 399' }],
        ['Esta revisión toma segundos y atrapa errores grandes.', { n: 'redondea y compara' }],
      ], 'Redondea los factores, multiplica de cabeza y mira si tu resultado está cerca.'),
      xpHaz('casillas', 'Escoge el producto que tiene **sentido** para cada cuenta.',
        { filas: [{ tex: '$31 \\cdot 9$', r: '279' }, { tex: '$48 \\cdot 52$', r: '2496' }], fichas: ['279', '2496', '39', '249', '2796'], pista: 'Treinta por nueve ronda trescientos; cincuenta por cincuenta, dos mil quinientos.' },
        '31 · 9 está cerca de 270 y 48 · 52 cerca de 2500.'),
      xpMira('dibujo', 'También se estima cuando uno de los números es de **dos cifras** y el otro de una.', { dib: (v, K) => K.r(30, 44, 280, 128, 'fn', 12) + K.t(170, 28, v.t || '', 'ta') + K.t(170, 78, v.a || '', 'B') + K.t(170, 124, v.b || '', 'B tg') + K.t(170, 160, v.c || '', 'b to') + K.t(170, 184, v.n || '', 's tm'), v: { t: '', a: '', b: '', c: '', n: '' }, alto: 195 }, [
        ['En una finca hay 29 surcos con 8 matas cada uno.', { t: 'una historia', a: '29 × 8' }],
        ['29 es casi 30: se calcula 30 × 8.', { b: '30 × 8 = 240' }],
        ['Como 29 es una vez menos que 30, se quita un 8.', { c: '240 − 8', n: 'quitar un grupo' }],
        ['240 menos 8 son 232 matas.', { c: '232', n: 'resultado exacto' }],
        ['Redondear y corregir es una forma rápida de multiplicar.', { t: 'redondea y corrige' }],
      ], 'Multiplica por el número redondo y quita o agrega los grupos que sobran o faltan.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '3 × 4 = 7', b1: '3 × 4 = 12', f1: 0, m2: '12 × 13 = 126', b2: '12 × 13 = 156', f2: 0, m3: '40 × 20 = 80', b3: '40 × 20 = 800', f3: 0 }, alto: 190 }, [
        ['Error 1: sumar en vez de multiplicar. Son 3 grupos de 4.', { f1: 1 }],
        ['Por eso 3 × 4 es 12 y no 7.', {}],
        ['Error 2: olvidar bloques. 12 × 13 tiene cuatro, no dos.', { f2: 1 }],
        ['100 + 30 + 20 + 6 da 156.', {}],
        ['Error 3: perder un cero. 4 × 2 da 8 y van dos ceros.', { f3: 1 }],
        ['Por eso 40 × 20 son 800.', {}],
      ], 'No confundas sumar con multiplicar, no saltes bloques y cuenta los ceros.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$6 \\cdot 5$', r: '30' }, { tex: '$14 \\cdot 11$', r: '154' }, { tex: '$50 \\cdot 30$', r: '1500' }], fichas: ['30', '154', '1500', '11', '140', '150'], pista: 'Cuenta grupos, parte en bloques y mira los ceros.' },
        '30, 154 y 1500.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una bodega hay 18 estantes con 15 cajas cada uno. Ya salieron 5 estantes completos. Pon las cajas que salieron, los estantes que quedan y las cajas que quedan.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'salieron' }, { x: 170, y: 58, w: 96, et: 'quedan estantes' }, { x: 280, y: 58, w: 96, et: 'quedan cajas' }], fichas: ['75', '13', '195', '270', '23', '85'], meta: ['75', '13', '195'], alto: 106, pista: 'Multiplica los estantes por las cajas de cada uno, primero los que salieron y luego los que quedan.' },
        'Salieron 5 · 15 = 75; quedan 18 − 5 = 13 estantes y 13 · 15 = 195 cajas.')],
  ], 'Filas por columnas: se apoya en tablas fáciles, se parte en bloques y se estima el tamaño.');

  xpDetalla('pu-ct-2', {
    practica: {
      'Filas por columnas': ['ct-estira-rectangulo', 'ct-todos-rectangulos'],
      'Paso a paso: una tabla desde otra': ['ct-tabla-huecos', 'ct-dobla-tabla'],
      'Paso a paso: partir en bloques': ['ct-bloques-producto'],
      'Paso a paso: por columnas': ['ct-producto-dos-cifras'],
      'Comprobar el tamaño': ['ct-lanza-tablas'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
;
//#archivo js/explora-pu-ct-3.js
// Preuniversitario · pu-ct-3 «Dividir y comprobar» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): repartir y agrupar,
// residuo, división larga, prueba y qué hacer con lo que sobra, para quien casi no sabe nada. Los ejemplos no son los de los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i);
  // v.n cosas; v.k platos con v.a en cada uno; el resto, en el montón.
  const platos = (v, K) => {
    const k = Math.max(1, R(v.k)), a = R(v.a), n = R(v.n), w = Math.min(64, 300 / k), queda = Math.max(0, n - a * k);
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < k; i++) { const x = 170 + (i - (k - 1) / 2) * (w + 6); h += K.r(x - w / 2, 32, w, 74, 'fn', 20); for (let j = 0; j < a && j < 12; j++) h += K.c(x - 14 + (j % 3) * 14, 46 + Math.floor(j / 3) * 15, 5.5, 'fg'); }
    h += K.t(20, 126, `en el montón: ${queda}`, 's tm', 'start') + rango(queda).map(i => K.c(24 + (i % 16) * 19, 142 + Math.floor(i / 16) * 17, 5.5, 'fa')).join('');
    return h + K.t(170, 192, v.r || '', 'b tg');
  };
  // v.n puntos en filas de 10, agrupados de a v.d; v.g grupos coloreados.
  const grupos = (v, K) => {
    const n = R(v.n), d = Math.max(1, R(v.d)), g = R(v.g);
    return K.t(170, 20, v.t || '', 'ta') + rango(n).map(i => { const k = Math.floor(i / d), en = k < g; return K.c(35 + (i % 10) * 30, 42 + Math.floor(i / 10) * 24, 8.5, en ? (k % 2 ? 'fg' : 'fa') : 'fc') + (en ? K.t(35 + (i % 10) * 30, 46 + Math.floor(i / 10) * 24, k + 1, 's') : ''); }).join('') + K.t(170, 176, v.r || '', 'b tg') + K.t(170, 196, v.n2 || '', 's tm');
  };
  // División larga de n (tres cifras) entre d. v.k = pasos visibles (0 a 6).
  const larga = (n, d) => (v, K) => {
    const c = String(n).split('').map(Number), q = [], t = [], r = [];
    let sobra = 0;
    c.forEach((x, i) => { const parcial = sobra * 10 + x; t[i] = parcial; q[i] = Math.floor(parcial / d); sobra = parcial % d; r[i] = sobra; });
    const k = R(v.k), X = i => 80 + i * 34;
    let h = K.t(170, 18, v.t || '', 'ta') + c.map((x, i) => K.t(X(i), 56, x, 'B')).join('') + K.t(196, 54, `÷ ${d}`, 'b ta') + K.l(210, 66, 320, 66, 'lm') + K.t(214, 90, 'cociente:', 's tm', 'start');
    for (let i = 0; i < 3; i++) if (k > 2 * i) { h += K.t(240 + i * 28, 122, q[i], 'B to'); if (k === 2 * i + 1) h += K.r(X(i) - 15, 28, 30, 36, 'fn', 8); }
    for (let i = 0; i < 3; i++) if (k > 2 * i + 1) h += K.t(24, 104 + i * 30, `${t[i]} entre ${d}: ${q[i]}, sobran ${r[i]}`, 's', 'start');
    return h + K.t(170, 194, v.r || '', 's tg');
  };
  const frase = (v, K) => K.t(170, 28, v.t || '', 'ta') + K.t(170, 76, v.a || '', 'B') + K.t(170, 116, v.b || '', 'b tg') + K.t(170, 150, v.c || '', 'b to') + K.l(40, 164, 300, 164, 'lm') + K.t(170, 186, v.n || '', 's tm');
  const F0 = { t: '', a: '', b: '', c: '', n: '' };
  const P0 = { n: 12, k: 3, a: 0, t: '', r: '' };
  const G0 = { n: 20, d: 5, g: 0, t: '', r: '', n2: '' };
  const L0 = { k: 0, t: '', r: '' };

  xpLec('pu-ct-3', [
    ['Desde cero: repartir',
      xpMira('dibujo', 'Empecemos desde cero: **dividir** es repartir en partes iguales. Tenemos 12 galletas y 3 niños.', { dib: platos, v: P0, alto: 205 }, [
        ['Hay 12 galletas en el montón y 3 platos vacíos.', { t: '12 galletas, 3 platos' }],
        ['Damos una a cada plato. Gastamos 3 y quedan 9.', { a: 1, t: 'primera vuelta' }],
        ['Segunda vuelta: otra a cada uno. Quedan 6.', { a: 2, t: 'segunda vuelta' }],
        ['Tercera y cuarta vuelta: el montón queda vacío.', { a: 4, t: 'cuarta vuelta' }],
        ['Cada plato quedó con 4. Se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }],
        ['El signo ÷ se lee «dividido entre». Todos reciben lo mismo.', { t: 'partes iguales' }],
      ], 'Dividir es repartir en partes iguales: $12 \\div 3 = 4$ significa 4 para cada uno.'),
      xpHaz('dibujo', 'Reparte **15** galletas en **5** platos, todas las que puedas.', {
        dib: (v, K) => platos({ n: 15, k: 5, a: v.a, t: '15 galletas, 5 platos', r: '' }, K), v: { a: 0 }, metas: { a: 3 }, alto: 250,
        manijas: [{ k: 'a', min: 0, max: 3, paso: 1, et: 'en cada plato' }], dice: v => `Van ${v.a} en cada plato.`, pista: 'Sube de una en una hasta que el montón quede vacío.' },
        '15 ÷ 5 = 3: tres para cada plato.'),
      xpMira('dibujo', 'Tres casos que conviene conocer: entre **1**, entre **sí mismo** y entre **0**.', { dib: platos, v: { n: 6, k: 1, a: 0, t: '', r: '' }, alto: 205 }, [
        ['Repartir 6 entre 1 solo plato: ese plato recibe las 6.', { a: 6, t: '6 entre 1', r: '6 ÷ 1 = 6' }],
        ['Repartir 6 entre 6 platos: cada uno recibe 1.', { k: 6, a: 1, t: '6 entre 6', r: '6 ÷ 6 = 1' }],
        ['Si no hay nada que repartir, cada plato queda en 0.', { n: 0, k: 3, a: 0, t: '0 entre 3', r: '0 ÷ 3 = 0' }],
        ['Pero entre 0 platos no se puede repartir: no tiene sentido.', { n: 6, k: 1, t: '¿entre 0?', r: 'no se puede' }],
        ['Por eso nunca se divide entre cero.', { t: 'regla', r: 'nunca entre 0' }],
      ], 'Entre 1 queda igual, entre sí mismo da 1, y entre 0 no se puede dividir.'),
      xpHaz('casillas', 'Pon cada cociente.',
        { filas: [{ tex: '$14 \\div 1$', r: '14' }, { tex: '$25 \\div 25$', r: '1' }], fichas: ['14', '1', '0', '25', '15'], pista: 'Un solo plato recibe todo; y si hay tantos platos como cosas, a cada uno le toca poco.' },
        '14 ÷ 1 = 14 y 25 ÷ 25 = 1.')],
    ['Agrupar: cuántos caben',
      xpMira('dibujo', 'Dividir también es **agrupar**: ¿cuántos grupos de 5 caben en 20?', { dib: grupos, v: G0, alto: 205 }, [
        ['Tenemos 20 puntos sueltos y queremos grupos de 5.', { t: 'grupos de 5' }],
        ['Armamos el primer grupo: se usan 5.', { g: 1 }],
        ['Otro grupo, y van 10 puntos usados.', { g: 2, r: 'van 10' }],
        ['Dos grupos más completan los 20.', { g: 4, r: '4 grupos' }],
        ['Caben 4 grupos: 20 ÷ 5 = 4.', { r: '20 ÷ 5 = 4' }],
        ['Y se revisa multiplicando: 4 grupos de 5 son 20.', { n2: '4 × 5 = 20' }],
      ], 'La división pregunta cuántos grupos caben; la multiplicación la comprueba.'),
      xpHaz('casillas', 'Pregúntate cuántos grupos caben.',
        { filas: [{ tex: '$24 \\div 6$', r: '4' }, { tex: '$35 \\div 5$', r: '7' }], fichas: ['4', '7', '6', '5', '30'], pista: 'Busca por cuánto hay que multiplicar el segundo número para llegar al primero.' },
        '6 · 4 = 24 y 5 · 7 = 35.')],
    ['Paso a paso: lo que sobra',
      xpMira('dibujo', '¿Y si no alcanza justo? Lo que sobra tiene nombre: **residuo**.', { dib: platos, v: { n: 17, k: 5, a: 0, t: '17 entre 5', r: '' }, alto: 205 }, [
        ['17 galletas y 5 platos.', {}],
        ['Una vuelta: quedan 12.', { a: 1 }],
        ['Dos vueltas: quedan 7.', { a: 2 }],
        ['Tres vueltas: quedan 2. No alcanza para otra vuelta.', { a: 3 }],
        ['Cada plato tiene 3 y sobran 2.', { r: '3 y sobran 2' }],
        ['El 3 es el cociente y el 2 es el residuo.', { r: 'cociente 3, residuo 2' }],
      ], 'El residuo es lo que sobra cuando no alcanza para otra vuelta.'),
      xpHaz('casillas', 'Halla cuántos caben y cuánto sobra.',
        { filas: [{ tex: '$\\text{23 entre 4: cociente}$', r: '5' }, { tex: '$\\text{23 entre 4: residuo}$', r: '3' }], fichas: ['5', '3', '4', '6', '1'], pista: 'Busca el múltiplo de cuatro más grande que no pase de veintitrés.' },
        '4 · 5 = 20 y 23 − 20 = 3.')],
    ['Las cuatro partes',
      xpMira('dibujo', 'Cada número de una división tiene **nombre**. Conviene saberlos porque aparecen en los problemas.', { dib: frase, v: F0, alto: 195 }, [
        ['En 29 entre 6, el número que se reparte es el dividendo.', { a: '29 ÷ 6', b: '29: dividendo' }],
        ['El que dice en cuántas partes, o de a cuánto, es el divisor.', { b: '6: divisor' }],
        ['Cuántos caben es el cociente: 4, porque 6 × 4 = 24.', { b: '4: cociente', c: '6 × 4 = 24' }],
        ['Lo que falta de 24 a 29 es el residuo: 5.', { b: '5: residuo', c: '29 − 24 = 5' }],
        ['El residuo siempre es menor que el divisor.', { n: '5 es menor que 6' }],
        ['Si sobrara 6 o más, todavía cabría otro grupo.', { n: 'si no, falta repartir' }],
      ], 'Dividendo entre divisor da cociente y residuo, y el residuo es menor que el divisor.'),
      xpHaz('fichas', 'En $43 \\div 8$, pon el divisor, el cociente y el residuo.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'divisor' }, { x: 170, y: 58, w: 96, et: 'cociente' }, { x: 280, y: 58, w: 96, et: 'residuo' }], fichas: ['8', '5', '3', '43', '40', '11'], meta: ['8', '5', '3'], alto: 106, pista: 'Ocho por un número que no pase de cuarenta y tres; lo que falta es el residuo.' },
        '8 · 5 = 40 y faltan 3: divisor 8, cociente 5 y residuo 3.')],
    ['Paso a paso: división larga',
      xpMira('dibujo', 'Con números grandes se reparte **por puestos**: primero las centenas. Mira 745 entre 5.', { dib: larga(745, 5), v: L0, alto: 205 }, [
        ['Empezamos por las centenas: 7 entre 5. Cabe una vez.', { k: 1, t: '7 centenas entre 5' }],
        ['Sobran 2 centenas, que son 20 decenas.', { k: 2 }],
        ['Con las 4 decenas hay 24 decenas. Entre 5 caben 4.', { k: 3, t: '24 decenas entre 5' }],
        ['Sobran 4 decenas, que son 40 unidades.', { k: 4 }],
        ['Con las 5 unidades hay 45. Entre 5 caben 9.', { k: 5, t: '45 unidades entre 5' }],
        ['No sobra nada: el cociente es 149.', { k: 6, r: '745 ÷ 5 = 149' }],
      ], 'Lo que sobra en un puesto pasa al siguiente multiplicado por diez.'),
      xpMira('dibujo', 'Otro ejemplo, ahora con **residuo** al final: 857 entre 6.', { dib: larga(857, 6), v: L0, alto: 205 }, [
        ['8 centenas entre 6: cabe 1 y sobran 2.', { k: 2, t: '8 centenas entre 6' }],
        ['2 centenas son 20 decenas; con las 5 hay 25.', { k: 3, t: '25 decenas entre 6' }],
        ['En 25 el 6 cabe 4 veces y sobra 1.', { k: 4 }],
        ['Esa decena son 10 unidades; con las 7 hay 17.', { k: 5, t: '17 unidades entre 6' }],
        ['Caben 2 y sobran 5. Se escribe cociente 142.', { k: 6, r: '857 ÷ 6: 142 y sobran 5' }],
      ], 'Al final puede quedar un residuo, siempre menor que el divisor.'),
      xpHaz('casillas', 'Divide por puestos: centenas, decenas y unidades.',
        { filas: [{ tex: '$648 \\div 3$', r: '216' }, { tex: '$952 \\div 7$', r: '136' }], fichas: ['216', '136', '226', '126', '206'], pista: 'Reparte las centenas y junta lo que sobre con las decenas.' },
        '648 ÷ 3 = 216 y 952 ÷ 7 = 136.')],
    ['El cero del cociente',
      xpMira('dibujo', 'Cuidado: a veces en un puesto **no cabe ninguna** vez. Hay que escribir un 0.', { dib: larga(824, 8), v: L0, alto: 205 }, [
        ['8 centenas entre 8: cabe 1 y no sobra.', { k: 2, t: '8 entre 8' }],
        ['Quedan las decenas: 2 entre 8. No cabe ni una vez.', { k: 3, t: '2 decenas entre 8' }],
        ['Se escribe 0 en el cociente y las 2 decenas siguen.', { k: 4, r: 'va un cero' }],
        ['Son 20 unidades; con las 4 hay 24.', { k: 5, t: '24 unidades entre 8' }],
        ['Caben 3. El cociente es 103, no 13.', { k: 6, r: '824 ÷ 8 = 103' }],
      ], 'Si en un puesto no cabe, se escribe 0 en el cociente y se sigue.'),
      xpHaz('casillas', 'No olvides el cero.',
        { filas: [{ tex: '$612 \\div 6$', r: '102' }, { tex: '$540 \\div 5$', r: '108' }], fichas: ['102', '108', '12', '18', '120'], pista: 'Piensa cuántas centenas le tocan a cada parte: el cociente tiene tres cifras.' },
        '612 ÷ 6 = 102 y 540 ÷ 5 = 108.')],
    ['Comprobar la división',
      xpMira('dibujo', 'Toda división se **comprueba**: se vuelven a juntar los grupos y se agrega lo que sobró.', { dib: frase, v: F0, alto: 195 }, [
        ['Dividimos 38 entre 4 y salió cociente 9 con residuo 2.', { a: '38 ÷ 4', b: 'cociente 9, residuo 2' }],
        ['Juntamos los grupos: 4 × 9 = 36.', { c: '4 × 9 = 36' }],
        ['Agregamos lo que sobró: 36 + 2 = 38.', { c: '36 + 2 = 38' }],
        ['Salió el número del principio: está bien.', { n: 'sí, está bien' }],
        ['Además el residuo 2 es menor que 4: las dos cosas se cumplen.', { n: 'residuo menor que el divisor' }],
      ], 'Divisor por cociente más residuo debe devolver el dividendo.'),
      xpHaz('casillas', 'Reconstruye el número que se dividió.',
        { filas: [{ tex: '$\\text{divisor 6, cociente 8, residuo 3}$', r: '51' }, { tex: '$\\text{divisor 11, cociente 4, residuo 9}$', r: '53' }], fichas: ['51', '53', '17', '24', '44'], pista: 'Multiplica el divisor por el cociente y suma lo que sobró.' },
        '6 · 8 + 3 = 51 y 11 · 4 + 9 = 53.'),
      xpMira('dibujo', 'La prueba también **descubre errores**. Revisemos una cuenta mal hecha.', { dib: frase, v: F0, alto: 195 }, [
        ['Alguien escribió: 58 entre 7 da 7 y sobran 9.', { t: 'revisemos', a: '58 ÷ 7', b: 'cociente 7, residuo 9' }],
        ['Multiplica y suma: 7 × 7 es 49, más 9 son 58.', { c: '49 + 9 = 58', n: 'la suma sí cuadra' }],
        ['Pero el residuo 9 es mayor que el divisor 7.', { n: '9 es mayor que 7' }],
        ['Todavía cabe otro grupo de 7 dentro de ese 9.', { b: 'cabe uno más' }],
        ['Lo correcto es cociente 8 y residuo 2.', { b: 'cociente 8, residuo 2', c: '56 + 2 = 58' }],
      ], 'Que la suma cuadre no basta: el residuo debe ser menor que el divisor.')],
    ['Qué hacer con lo que sobra',
      xpMira('dibujo', 'En los problemas, **la historia decide** qué pasa con el residuo. Una misma cuenta, tres respuestas.', { dib: grupos, v: { n: 23, d: 5, g: 4, t: '23 ÷ 5: 4 y sobran 3', r: '', n2: '' }, alto: 205 }, [
        ['23 personas van en botes de 5. Salen 4 botes llenos.', { r: '4 llenos', n2: 'sobran 3 personas' }],
        ['Si todas deben ir, se necesita otro bote: 5 botes.', { r: 'se piden 5 botes' }],
        ['Ahora, 23 flores en ramos de 5: cuántos ramos completos.', { r: '4 ramos', n2: 'las 3 sobrantes no hacen ramo' }],
        ['Y si preguntan cuántas flores sueltas quedan, la respuesta es 3.', { r: '3 sueltas' }],
        ['Lee la pregunta antes de contestar.', { r: '¿llenos, todos o sobran?' }],
      ], 'Según la pregunta se sube un grupo, se ignora el residuo o el residuo es la respuesta.'),
      xpHaz('casillas', 'Cada historia usa distinto el residuo.',
        { filas: [{ tex: '$\\text{30 sillas en filas de 7: filas llenas}$', r: '4' }, { tex: '$\\text{30 niños en mesas de 7: mesas}$', r: '5' }], fichas: ['4', '5', '2', '7', '3'], pista: 'Una pregunta por filas completas y otra en la que nadie puede quedar de pie.' },
        '30 ÷ 7 = 4 y sobran 2: 4 filas llenas, pero 5 mesas.')],
    ['Apoyarse en diez grupos',
      xpMira('dibujo', 'Para dividir de cabeza, arma primero **diez grupos** y mira cuánto falta.', { dib: frase, v: F0, alto: 195 }, [
        ['¿Cuántos grupos de 7 caben en 91?', { a: '91 ÷ 7' }],
        ['Diez grupos de 7 son 70. Todavía falta.', { b: '10 grupos: 70' }],
        ['De 70 a 91 faltan 21.', { b: 'faltan 21' }],
        ['En 21 caben 3 grupos de 7.', { c: '3 grupos más' }],
        ['En total son 10 + 3 = 13 grupos.', { c: '10 + 3 = 13', n: '91 ÷ 7 = 13' }],
      ], 'Diez veces el divisor es un buen primer paso; luego se completa lo que falta.'),
      xpHaz('casillas', 'Usa el apoyo de los diez grupos.',
        { filas: [{ tex: '$78 \\div 6$', r: '13' }, { tex: '$128 \\div 8$', r: '16' }], fichas: ['13', '16', '12', '18', '14'], pista: 'Resta diez veces el divisor y mira cuántos más caben en lo que queda.' },
        '78 = 60 + 18, son 10 + 3. 128 = 80 + 48, son 10 + 6.'),
      xpMira('dibujo', 'También sirve para **estimar** antes de dividir en columnas.', { dib: frase, v: F0, alto: 195 }, [
        ['¿Cuántas cajas de 5 salen de 430 cosas?', { t: 'estimar', a: '430 ÷ 5' }],
        ['Cien cajas serían 500: es demasiado.', { b: '100 cajas: 500', n: 'se pasa' }],
        ['Entonces salen menos de 100, pero más de 80.', { b: '80 cajas: 400' }],
        ['De 400 a 430 faltan 30, que son 6 cajas más.', { c: '80 + 6 = 86' }],
        ['Salen 86 cajas: el tamaño quedó como esperábamos.', { n: '430 ÷ 5 = 86' }],
      ], 'Busca un múltiplo grande y cercano y completa lo que falta.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '29÷5: 4 y 9', b1: '29÷5: 5 y 4', f1: 0, m2: '416÷4: 14', b2: '416÷4: 104', f2: 0, m3: '26 en 8: 3', b3: '26 en 8: 4', f3: 0 }, alto: 190 }, [
        ['Error 1: dejar un residuo mayor que el divisor.', { f1: 1 }],
        ['En 9 cabe otro 5: son 5 y sobran 4.', {}],
        ['Error 2: saltarse el cero del cociente.', { f2: 1 }],
        ['416 entre 4 es 104: en las decenas va un cero.', {}],
        ['Error 3: no subir un grupo cuando todos deben caber.', { f3: 1 }],
        ['26 personas en carros de 8 necesitan 4 carros.', {}],
      ], 'Revisa el residuo, no olvides el cero y lee qué pide la historia.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$728 \\div 7$', r: '104' }, { tex: '$\\text{residuo de } 44 \\div 6$', r: '2' }, { tex: '$\\text{carros de 6 para 44}$', r: '8' }], fichas: ['104', '2', '8', '14', '7', '1'], pista: 'Escribe el cero que haga falta y revisa quién se queda por fuera.' },
        '104, 2 y 8 carros.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se guardan 138 libros en cajas de 12 y ninguno puede quedar por fuera. Pon las cajas llenas, los libros que sobran y las cajas que hacen falta.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'llenas' }, { x: 170, y: 58, w: 96, et: 'sobran' }, { x: 280, y: 58, w: 96, et: 'hacen falta' }], fichas: ['11', '6', '12', '10', '18', '13'], meta: ['11', '6', '12'], alto: 106, pista: 'Diez cajas llevan ciento veinte libros: mira cuántos faltan y cuántas cajas más se llenan.' },
        '138 = 12 · 11 + 6: son 11 llenas, sobran 6 y hacen falta 12 cajas.')],
  ], 'Se reparte o se agrupa, se revisa que lo que sobra sea pequeño y se comprueba multiplicando.');

  xpDetalla('pu-ct-3', {
    practica: {
      'Paso a paso: lo que sobra': ['ct-reparte-platos', 'ct-arma-grupos'],
      'Paso a paso: división larga': ['ct-division-larga'],
      'Comprobar la división': ['ct-devuelve-dividendo', 'ct-division-comprobada'],
      'Qué hacer con lo que sobra': ['ct-que-hago-residuo'],
      'Apoyarse en diez grupos': ['ct-lanza-cociente'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
;
//#archivo js/explora-pu-ct-4.js
// Preuniversitario · pu-ct-4 «Cuentas con decimales» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): décimos y
// centésimos, comparar, alinear el punto, multiplicar, dividir y estimar, para quien casi no sabe nada. Los ejemplos no son los de
// los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i), N = x => String(R(x * 100) / 100);
  // Una barra que vale 1, partida en 10: v.k décimos pintados.
  const barra = (v, K) => {
    const k = R(v.k);
    return K.t(170, 24, v.t || '', 'ta') + rango(10).map(i => K.r(20 + i * 30, 46, 28, 46, i < k ? 'fa' : 'fc', 4)).join('') + K.t(20, 112, '0', 's tm') + K.t(320, 112, '1', 's tm') + K.t(170, 146, v.r || '', 'B') + K.t(170, 176, v.n || '', 's tg');
  };
  // Cuadro de 100 casillas (1 entero): v.a columnas y v.b filas marcadas; la zona común es la que cuenta.
  const cien = (v, K) => {
    const a = R(v.a), b = R(v.b), S = 13, x0 = 105, y0 = 34;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let f = 0; f < 10; f++) for (let c = 0; c < 10; c++) h += K.r(x0 + c * S, y0 + f * S, S - 2, S - 2, c < a && f < b ? 'fo' : c < a || f < b ? 'fa' : 'fc', 2);
    return h + K.t(170, 188, v.r || '', 'b') + K.t(40, 100, v.n || '', 's tg');
  };
  // Cuenta en vertical con el punto alineado: tres renglones de texto con el punto en la columna x = 190.
  const vert = (v, K) => {
    const col = (s, y, cls) => (s ? String(s).split('').map((c, i) => K.t(190 + (i - String(s).indexOf('.')) * 22, y, c, cls)).join('') : '');
    return K.t(170, 20, v.t || '', 'ta') + col(v.a, 62, 'B') + col(v.b, 98, 'B') + K.t(86, 98, v.s || '', 'b') + K.l(76, 112, 280, 112) + col(v.c, 144, 'B to') + K.f(v.g, K.r(179, 40, 22, 118, 'fn', 8)) + K.t(170, 184, v.n || '', 's tg');
  };
  const frase = (v, K) => K.t(170, 28, v.t || '', 'ta') + K.t(170, 76, v.a || '', 'B') + K.t(170, 116, v.b || '', 'b tg') + K.t(170, 150, v.c || '', 'b to') + K.l(40, 164, 300, 164, 'lm') + K.t(170, 186, v.n || '', 's tm');
  // Rectángulo de 3.5 × 1.2 en cuatro bloques; v.k = cuántos ya se calcularon.
  const bloques = (v, K) => {
    const B = [[40, 40, 190, 96], [232, 40, 60, 96], [40, 138, 190, 48], [232, 138, 60, 48]], t = ['3 × 1', '3 × 0.2', '0.5 × 1', '0.5 × 0.2'], p = ['3', '0.6', '0.5', '0.1'];
    let h = K.t(135, 28, '1', 's') + K.t(262, 28, '0.2', 's') + K.t(30, 92, '3', 's', 'end') + K.t(30, 168, '0.5', 's', 'end') + K.t(170, 16, v.top || '', 'ta');
    B.forEach(([x, y, w, a], i) => { h += K.r(x, y, w, a, R(v.k) > i ? (i % 3 ? 'fg' : 'fa') : 'fc', 5) + K.t(x + w / 2, y + a / 2 - 4, t[i], 's') + K.f(R(v.k) - i, K.t(x + w / 2, y + a / 2 + 14, p[i])); });
    return h + K.t(170, 208, v.r || '', 'b tg');
  };
  const B0 = { k: 0, top: '3.5 × 1.2', r: '' };
  const V0 = { t: '', a: '', b: '', c: '', s: '', n: '', g: 0 };
  const F0 = { t: '', a: '', b: '', c: '', n: '' };

  xpLec('pu-ct-4', [
    ['Desde cero: partir la unidad',
      xpMira('dibujo', 'Empecemos desde cero. ¿Cómo escribimos algo **más pequeño que 1**? Partiendo la unidad.', { dib: barra, v: { k: 0, t: '', r: '', n: '' }, alto: 190 }, [
        ['Esta barra completa vale 1: un entero.', { k: 10, t: 'un entero', r: '1' }],
        ['La partimos en 10 pedazos iguales. Cada uno es una décima.', { k: 1, t: 'una décima', r: '0.1' }],
        ['El punto separa los enteros, a la izquierda, de los pedazos, a la derecha.', { t: 'el punto decimal', n: '0 enteros, 1 décima' }],
        ['Tres pedazos son tres décimas: 0.3.', { k: 3, t: 'tres décimas', r: '0.3' }],
        ['Cinco décimas son la mitad: 0.5.', { k: 5, t: 'la mitad', r: '0.5', n: '' }],
        ['Diez décimas completan de nuevo el entero, que se escribe 1 o también 1.0.', { k: 10, t: 'diez décimas', r: '1.0 = 1' }],
      ], 'La primera cifra después del punto cuenta décimas: pedazos de un entero partido en 10.'),
      xpHaz('dibujo', 'Pinta **0.7** de la barra.', {
        dib: (v, K) => barra({ k: v.k, t: 'pinta las décimas', r: N(v.k / 10), n: '' }, K), v: { k: 0 }, metas: { k: 7 }, alto: 240,
        manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'décimas pintadas' }], dice: v => `Van ${v.k} décimas.`, pista: 'La cifra después del punto dice cuántos pedazos.' },
        'Siete décimas son 0.7.'),
      xpMira('dibujo', 'Un decimal puede tener **enteros** delante: se juntan barras completas y pedazos.', { dib: frase, v: F0, alto: 195 }, [
        ['El número 2.4 se lee «dos unidades y cuatro décimas».', { t: 'cómo se lee', a: '2.4' }],
        ['Son dos barras completas y cuatro pedazos de otra.', { b: '1 + 1 + 0.4' }],
        ['El número 0.8 no llega a una barra: tiene 0 enteros.', { a: '0.8', b: 'menos de un entero' }],
        ['Un número sin punto, como 7, es lo mismo que 7.0.', { a: '7 = 7.0', b: 'el punto va al final' }],
        ['También se usa la coma en vez del punto; aquí usamos el punto.', { n: '2,4 es 2.4' }],
      ], 'Antes del punto van los enteros y después los pedazos; un entero es como terminar en .0.'),
      xpHaz('casillas', 'Escribe cada número con cifras.',
        { filas: [{ tex: '$\\text{tres enteros y dos décimas}$', r: '3.2' }, { tex: '$\\text{cero enteros y cinco décimas}$', r: '0.5' }], fichas: ['3.2', '0.5', '32', '5.0', '2.3'], pista: 'Antes del punto, los enteros; después, las décimas.' },
        '3.2 y 0.5.')],
    ['Centésimas y dinero',
      xpMira('dibujo', 'Cada décima se parte otra vez en 10: aparecen las **centésimas**.', { dib: cien, v: { a: 0, b: 10, t: '', r: '', n: '' }, alto: 200 }, [
        ['Este cuadro es 1 entero partido en 100 casillas.', { a: 10, t: 'un entero: 100 casillas', r: '1.00' }],
        ['Una columna completa son 10 casillas: una décima.', { a: 1, t: 'una columna', r: '0.1' }],
        ['Una sola casilla es una centésima: 0.01.', { a: 1, b: 1, t: 'una casilla', r: '0.01' }],
        ['Cuatro columnas son 0.4, o también 0.40.', { a: 4, b: 10, t: 'cuatro columnas', r: '0.4 = 0.40' }],
        ['En dinero escrito en miles, 0.25 mil son 250 pesos.', { a: 10, b: 0, t: 'en miles', r: '0.25 mil = 250' }],
      ], 'La segunda cifra cuenta centésimas, y un cero al final no cambia el valor.'),
      xpHaz('casillas', 'Escribe en pesos cada cantidad que está en miles.',
        { filas: [{ tex: '$\\text{3.2 mil}$', r: '3200' }, { tex: '$\\text{0.75 mil}$', r: '750' }], fichas: ['3200', '750', '320', '75', '32'], pista: 'Un mil son mil pesos: una décima de mil son cien pesos.' },
        '3.2 mil son 3200 pesos y 0.75 mil son 750 pesos.')],
    ['Comparar decimales',
      xpMira('dibujo', 'Para saber cuál es mayor se comparan **cifra por cifra**, desde la izquierda.', { dib: vert, v: V0, alto: 190 }, [
        ['¿Qué es más, 0.6 o 0.55? El más largo no siempre gana.', { t: '¿0.6 o 0.55?', a: '0.6', b: '0.55' }],
        ['Igualamos las cifras: 0.6 es lo mismo que 0.60.', { a: '0.60', n: 'agregamos un cero' }],
        ['Ahora se ve: 60 centésimas contra 55.', { n: '60 contra 55' }],
        ['Gana 0.60, así que 0.6 es mayor que 0.55.', { c: '0.60', n: '0.6 es mayor' }],
        ['También sirve mirar las décimas: 6 es más que 5.', { n: 'primero las décimas' }],
      ], 'Iguala la cantidad de cifras después del punto y compara como números enteros.'),
      xpHaz('casillas', 'Escribe el número **mayor** de cada pareja.',
        { filas: [{ tex: '$0.8 \\;\\text{o}\\; 0.79$', r: '0.8' }, { tex: '$1.04 \\;\\text{o}\\; 1.4$', r: '1.4' }], fichas: ['0.8', '0.79', '1.4', '1.04'], pista: 'Pon las dos con dos cifras después del punto.' },
        '0.80 es más que 0.79 y 1.40 más que 1.04.')],
    ['Paso a paso: sumar con el punto',
      xpMira('dibujo', 'Para sumar, **el punto va debajo del punto**. Así cada tamaño queda en su columna.', { dib: vert, v: V0, alto: 190 }, [
        ['Queremos sumar 5.3 y 2.45.', { t: '5.3 + 2.45', a: '5.3', b: '2.45', s: '+' }],
        ['Los puntos quedan en la misma columna.', { g: 1, n: 'punto debajo del punto' }],
        ['Donde falta una cifra se pone un cero: 5.30.', { a: '5.30', g: 0, n: 'completo con cero' }],
        ['Sumamos desde la derecha: 0 y 5 es 5; 3 y 4 es 7.', { n: 'centésimas y décimas' }],
        ['Los enteros: 5 y 2 es 7. El resultado es 7.75.', { c: '7.75', n: 'el punto baja en su columna' }],
      ], 'Se alinea el punto, se completa con ceros y se suma como siempre.'),
      xpHaz('casillas', 'Suma alineando el punto.',
        { filas: [{ tex: '$4.2 + 0.35$', r: '4.55' }, { tex: '$6 + 1.8$', r: '7.8' }], fichas: ['4.55', '7.8', '0.77', '1.86', '4.37'], pista: 'Un entero también lleva punto al final: seis es 6.0.' },
        '4.20 + 0.35 = 4.55 y 6.0 + 1.8 = 7.8.')],
    ['Restar y dar la devuelta',
      xpMira('dibujo', 'Restar es igual: puntos alineados y, si hace falta, **se presta**.', { dib: vert, v: V0, alto: 190 }, [
        ['Pagas con 10 mil algo de 6.4 mil.', { t: '10 − 6.4', a: '10.0', b: '6.4', s: '−' }],
        ['10 se escribe 10.0 para tener décimas.', { g: 1, n: 'mismas columnas' }],
        ['A 0 décimas no se le quitan 4: se presta un entero.', { g: 0, n: 'quedan 9 y 10 décimas' }],
        ['A las 10 décimas que prestamos les quitamos 4 y quedan 6 décimas.', { n: '10 − 4 = 6 décimas' }],
        ['Y 9 menos 6 es 3. La devuelta es 3.6 mil.', { c: '3.6', n: 'devuelta: 3.6 mil' }],
        ['Se entrega con piezas de 5, 1, 0.1 y 0.05 mil: primero la más grande.', { n: 'piezas: 5, 1, 0.1, 0.05' }],
      ], 'La devuelta es lo que pagas menos lo que vale, con los puntos alineados.'),
      xpHaz('casillas', 'Halla cada devuelta, en miles.',
        { filas: [{ tex: '$\\text{pagas 5, vale 3.7}$', r: '1.3' }, { tex: '$\\text{pagas 20, vale 12.25}$', r: '7.75' }], fichas: ['1.3', '7.75', '2.7', '8.25', '2.3'], pista: 'Escribe lo pagado con los mismos decimales y presta.' },
        '5.0 − 3.7 = 1.3 y 20.00 − 12.25 = 7.75.'),
      xpMira('dibujo', 'Ahora una suma de precios en la que además hay que **llevar** de las décimas a los enteros.', { dib: vert, v: V0, alto: 190 }, [
        ['Compramos algo de 2.3 mil y otra cosa de 4.85 mil.', { t: '2.3 + 4.85', a: '2.3', b: '4.85', s: '+' }],
        ['Igualamos cifras: 2.3 es 2.30.', { a: '2.30', g: 1, n: 'completo con cero' }],
        ['Centésimas: 0 y 5 es 5. Décimas: 3 y 8 es 11, llevo 1.', { g: 0, n: 'llevo una unidad' }],
        ['Enteros: 2 más 4 más la que llevé son 7.', { c: '7.15' }],
        ['En total son 7.15 mil, o sea 7 150 pesos.', { n: '7 150 pesos' }],
      ], 'Se puede llevar de las décimas a los enteros, igual que de las unidades a las decenas.')],
    ['Multiplicar décimas',
      xpMira('dibujo', '¿Cuánto es **0.5 × 0.6**? Es la zona donde se cruzan medio cuadro y seis décimas.', { dib: cien, v: { a: 0, b: 0, t: '', r: '', n: '' }, alto: 200 }, [
        ['Marcamos 6 columnas: 0.6 del cuadro.', { a: 6, t: '0.6', r: '0.6' }],
        ['Ahora 5 filas: 0.5 del cuadro.', { b: 5, t: '0.5 y 0.6' }],
        ['Lo común son 5 filas de 6 casillas: 30.', { t: 'zona común', r: '30 casillas' }],
        ['30 de 100 casillas son 0.30.', { r: '0.5 × 0.6 = 0.30' }],
        ['Regla: 5 × 6 = 30 y se ponen dos decimales, uno por cada factor.', { n: 'dos cifras' }],
      ], 'Multiplica sin puntos y pon tantos decimales como tengan los dos factores juntos.'),
      xpHaz('casillas', 'Multiplica y cuenta los decimales.',
        { filas: [{ tex: '$0.2 \\cdot 0.8$', r: '0.16' }, { tex: '$3 \\cdot 0.9$', r: '2.7' }], fichas: ['0.16', '2.7', '1.6', '0.27', '27'], pista: 'La primera lleva dos decimales y la segunda, uno.' },
        '2 · 8 = 16 con dos decimales; 3 · 9 = 27 con uno.')],
    ['Paso a paso: área por bloques',
      xpMira('dibujo', 'Para **3.5 × 1.2** se parte cada número en enteros y décimas.', { dib: bloques, v: B0, alto: 220 }, [
        ['3.5 es 3 y 0.5; 1.2 es 1 y 0.2.', {}],
        ['Primer bloque: 3 × 1 = 3.', { k: 1 }],
        ['Segundo: 3 × 0.2 son tres veces dos décimas: 0.6.', { k: 2 }],
        ['Tercero: 0.5 × 1 = 0.5, la mitad de 1.', { k: 3 }],
        ['Cuarto: la mitad de 0.2 es 0.1.', { k: 4 }],
        ['Sumamos los cuatro bloques, de a dos: 3 + 0.6 + 0.5 + 0.1 da 4.2.', { r: '3.5 × 1.2 = 4.2' }],
      ], 'Un producto con decimales también es la suma de sus cuatro bloques.'),
      xpHaz('fichas', 'Parte $2.5 \\cdot 1.4$ en bloques y suma.', {
        slots: [{ x: 62, y: 38, w: 88, et: '2 × 1' }, { x: 170, y: 38, w: 88, et: '2 × 0.4' }, { x: 278, y: 38, w: 88, et: '0.5 × 1' }, { x: 100, y: 108, w: 88, et: '0.5 × 0.4' }, { x: 240, y: 108, w: 88, et: 'total' }],
        fichas: ['2', '0.8', '0.5', '0.2', '3.5', '8', '2.9'], meta: ['2', '0.8', '0.5', '0.2', '3.5'], alto: 150, pista: 'Multiplicar por 0.5 es sacar la mitad; al final se juntan los cuatro.' },
        '2 + 0.8 + 0.5 + 0.2 = 3.5.')],
    ['Dividir y seguir repartiendo',
      xpMira('dibujo', 'Si algo no se reparte justo, lo que sobra se **cambia por décimas** y se sigue.', { dib: frase, v: F0, alto: 195 }, [
        ['Repartimos 15 mil entre 4 personas.', { t: 'repartir 15 entre 4', a: '15 ÷ 4' }],
        ['A cada una 3 enteros: se usan 12 y sobran 3.', { b: '3 y sobran 3' }],
        ['Los 3 enteros son 30 décimas: 7 por persona y sobran 2.', { b: '30 décimas: 7 cada una', n: 'sobran 2 décimas' }],
        ['Las 2 décimas son 20 centésimas: 5 por persona.', { b: '20 centésimas: 5', n: 'ya no sobra nada' }],
        ['Juntamos lo de cada persona: 3 enteros, 7 décimas y 5 centésimas, o sea 3.75 mil.', { c: '3.75' }],
      ], 'Cada vez que sobre algo, se vuelve diez veces más en piezas diez veces más pequeñas.'),
      xpHaz('casillas', 'Sigue repartiendo hasta que no sobre.',
        { filas: [{ tex: '$13 \\div 2$', r: '6.5' }, { tex: '$9 \\div 6$', r: '1.5' }], fichas: ['6.5', '1.5', '6', '1.3', '15'], pista: 'Lo que sobra se cambia por décimas y se vuelve a repartir.' },
        '13 ÷ 2 = 6.5 y 9 ÷ 6 = 1.5.')],
    ['Estimar dónde va el punto',
      xpMira('dibujo', 'Para ubicar el punto, **estima** con números redondos.', { dib: frase, v: F0, alto: 195 }, [
        ['2.9 × 5.2 tiene las cifras 1508. ¿Dónde va el punto?', { t: 'cifras: 1508', a: '2.9 × 5.2' }],
        ['2.9 es casi 3 y 5.2 es casi 5.', { b: '3 × 5 = 15' }],
        ['El resultado debe estar cerca de 15.', { n: 'cerca de 15' }],
        ['Si fuera 150.8 sería diez veces demasiado, y 1.508 sería diez veces muy poco.', { b: '150.8 es demasiado' }],
        ['Entonces el resultado es 15.08.', { c: '15.08', b: '3 × 5 = 15' }],
      ], 'La estimación dice el tamaño: el punto va donde el número queda de ese tamaño.'),
      xpHaz('casillas', 'Ubica cada punto estimando.',
        { filas: [{ tex: '$7.8 \\cdot 2.1 \\;(1638)$', r: '16.38' }, { tex: '$41.5 \\div 5 \\;(83)$', r: '8.3' }], fichas: ['16.38', '8.3', '1.638', '83', '163.8'], pista: 'Ocho por dos ronda dieciséis; cuarenta entre cinco ronda ocho.' },
        '16.38 y 8.3 tienen el tamaño esperado.'),
      xpMira('dibujo', 'Un apoyo: multiplicar o dividir por **10** solo corre el punto.', { dib: frase, v: F0, alto: 195 }, [
        ['3.47 × 10 corre el punto un puesto a la derecha.', { t: 'por 10', a: '3.47 × 10', b: '34.7' }],
        ['Por 100 son dos puestos: 347.', { t: 'por 100', a: '3.47 × 100', b: '347' }],
        ['Dividir entre 10 lo corre un puesto a la izquierda.', { t: 'entre 10', a: '52 ÷ 10', b: '5.2' }],
        ['Entre 100 son dos puestos: 0.52.', { t: 'entre 100', a: '52 ÷ 100', b: '0.52' }],
        ['El número crece al multiplicar y se achica al dividir por 10.', { n: 'revisa el sentido' }],
      ], 'Por 10 el punto se corre un puesto a la derecha; entre 10, uno a la izquierda.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '2.5 + 1.35 = 1.60', b1: '2.5 + 1.35 = 3.85', f1: 0, m2: '0.4 × 0.2 = 0.8', b2: '0.4 × 0.2 = 0.08', f2: 0, m3: '0.4 < 0.12', b3: '0.4 > 0.12', f3: 0 }, alto: 190 }, [
        ['Error 1: alinear el final en vez del punto.', { f1: 1 }],
        ['Con punto debajo de punto sale 3.85.', {}],
        ['Error 2: perder un decimal al multiplicar.', { f2: 1 }],
        ['Son dos decimales en total: 0.08.', {}],
        ['Error 3: creer que 0.12 es mayor por ser más largo.', { f3: 1 }],
        ['40 centésimas son más que 12.', {}],
      ], 'Alinea el punto, cuenta decimales y compara con la misma cantidad de cifras.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$1.5 + 0.25$', r: '1.75' }, { tex: '$0.3 \\cdot 0.3$', r: '0.09' }, { tex: '$8 \\div 5$', r: '1.6' }], fichas: ['1.75', '0.09', '1.6', '0.4', '0.9', '1.3'], pista: 'Alinea, cuenta decimales y sigue repartiendo lo que sobre.' },
        '1.75, 0.09 y 1.6.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Tres amigos pagan en partes iguales algo de 7.5 mil, y uno entrega 4 mil. Pon lo que pone cada uno y lo que le devuelven a él.', {
        slots: [{ x: 90, y: 58, w: 110, et: 'cada uno' }, { x: 250, y: 58, w: 110, et: 'le devuelven' }], fichas: ['2.5', '1.5', '3.5', '0.5', '22.5'], meta: ['2.5', '1.5'], alto: 106, pista: 'Reparte primero los enteros y luego lo que sobre en décimas; la devuelta es lo que entregó menos su parte.' },
        '7.5 ÷ 3 = 2.5 y 4 − 2.5 = 1.5.')],
  ], 'Punto debajo de punto, decimales contados, lo que sobra se reparte y siempre se estima el tamaño.');

  xpDetalla('pu-ct-4', {
    practica: {
      'Comparar decimales': ['ct-compara-decimales'],
      'Paso a paso: sumar con el punto': ['ct-alinea-puntos'],
      'Restar y dar la devuelta': ['ct-devuelta-monedas'],
      'Paso a paso: área por bloques': ['ct-area-decimales'],
      'Dividir y seguir repartiendo': ['ct-reparte-decimales'],
      'Estimar dónde va el punto': ['ct-punto-estima', 'ct-lanza-decimal'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
;
//#archivo js/explora-pu-ge-1.js
// Preuniversitario · pu-ge-1 «Ángulos y paralelas» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const O = [170, 150];
  // Media vuelta partida por un rayo en el ángulo a.
  const media = (v, K) => {
    const R = K.at(...O, 115, v.a), D = [300, O[1]], I = [40, O[1]];
    return K.ang(O, D, R, 42, `${Math.round(v.a)}°`, 'fa', 'ta') + K.f(v.ver ?? 1, K.ang(O, R, I, 34, v.ver === 0 ? '' : `${180 - Math.round(v.a)}°`, 'fg', 'tg'))
      + K.l(...I, ...D) + K.l(...O, ...R, 'la gr') + K.c(...O, 4, 'fk');
  };
  // Dos rectas que se cruzan.
  const cruce = (v, K) => {
    const C = [170, 100], P = g => K.at(...C, 92, g), r = v.rot ?? 0, a = v.a;
    const A = P(r), B = P(r + a), A2 = P(r + 180), B2 = P(r + 180 + a), n = Math.round(a);
    return K.f(v.f1 ?? 1, K.ang(C, A, B, 40, `${n}°`, 'fa', 'ta')) + K.f(v.f2 ?? 0, K.ang(C, A2, B2, 40, `${n}°`, 'fa', 'ta'))
      + K.f(v.f3 ?? 0, K.ang(C, B, A2, 30, `${180 - n}°`, 'fg', 'tg')) + K.f(v.f4 ?? 0, K.ang(C, B2, A, 30, `${180 - n}°`, 'fg', 'tg'))
      + K.l(...A, ...A2) + K.l(...B, ...B2) + K.c(...C, 4, 'fk');
  };
  // Complemento: un cuarto de vuelta partido en dos.
  const recto = (v, K) => {
    const V = [110, 170], R = K.at(...V, 135, v.a), D = [265, 170], U = [110, 20], n = Math.round(v.a);
    return K.ang(V, D, R, 46, `${n}°`, 'fa', 'ta') + K.ang(V, R, U, 38, `${90 - n}°`, 'fg', 'tg') + K.l(...V, ...D) + K.l(...V, ...U) + K.l(...V, ...R, 'la gr') + K.c(...V, 4, 'fk');
  };
  // Paralelas en y = 60 e y = 150 con una transversal de ángulo a.
  const Y1 = 62, Y2 = 152;
  const par = (v, K) => {
    const t = Math.tan(v.a * Math.PI / 180), X = y => 170 + (107 - y) / t, P = [X(Y1), Y1], Q = [X(Y2), Y2], n = Math.round(v.a);
    const d = (W, s) => [W[0] + s * 100, W[1]], up = [X(Y1 - 40), Y1 - 40], dn = [X(Y2 + 40), Y2 + 40];
    return K.f(v.cor ?? 0, K.ang(P, d(P, 1), up, 26, `${n}°`, 'fa', 'ta') + K.ang(Q, d(Q, 1), P, 26, `${n}°`, 'fa', 'ta'))
      + K.f(v.alt ?? 0, K.ang(P, d(P, -1), Q, 26, `${n}°`, 'fa', 'ta') + K.ang(Q, d(Q, 1), P, 26, `${n}°`, 'fa', 'ta'))
      + K.f(v.con ?? 0, K.ang(P, d(P, 1), Q, 26, v.oculta ? '?' : `${180 - n}°`, 'fg', 'tg') + K.ang(Q, d(Q, 1), P, 26, `${n}°`, 'fa', 'ta'))
      + K.l(20, Y1, 320, Y1) + K.l(20, Y2, 320, Y2) + K.l(...up, ...dn, 'la gr') + K.t(312, Y1 - 8, 'ℓ₁', 'tm') + K.t(312, Y2 - 8, 'ℓ₂', 'tm');
  };
  const TX = v => { // triángulo de base 70..270 con ángulos a y b
    const A = [85, 170], B = [255, 170], ta = Math.tan(v.a * Math.PI / 180), tb = Math.tan(v.b * Math.PI / 180), x = 170 * tb / (ta + tb);
    return [A, B, [85 + x, 170 - x * ta]];
  };
  const tri = (v, K) => {
    const [A, B, C] = TX(v), a = Math.round(v.a), b = Math.round(v.b);
    const cA = v.une ?? 0, L = [C[0] - 120, C[1]], R = [C[0] + 120, C[1]];
    return K.ang(A, B, C, 32, `${a}°`, 'fa', 'ta') + K.ang(B, C, A, 32, `${b}°`, 'fg', 'tg') + (v.ext == null || v.ext < 0.5 ? K.ang(C, A, B, 26, v.oc ? '?' : `${180 - a - b}°`, 'ff', 'tf') : '')
      + K.f(cA, K.l(Math.max(6, L[0]), L[1], Math.min(334, R[0]), R[1], 'lm d') + K.ang(C, L, A, 20, '', 'fa') + K.ang(C, B, R, 20, '', 'fg'))
      + K.f(v.ext ?? 0, K.l(B[0], B[1], 330, 170, 'lm') + K.ang(B, [330, 170], C, 24, `${a + (180 - a - b)}°`, 'fo', 'to') + K.ang(C, A, B, 26, `${180 - a - b}°`, 'ff', 'tf'))
      + K.pl([A, B, C, A]);
  };
  const pol = (v, K) => {
    const n = Math.round(v.n), P = Array.from({ length: n }, (_, i) => K.at(170, 100, 88, 90 + i * 360 / n));
    let h = '';
    for (let i = 1; i < n - 1; i++) h += K.f(v.f ?? 1, K.p([P[0], P[i], P[i + 1]], ['fa', 'fg', 'ff', 'fo'][i % 4]));
    return h + K.p(P, 'fn') + K.t(40, 190, `${n} lados`, 'tm');
  };

  xpLec('pu-ge-1', [
    ['Ángulos que se completan',
      xpMira('dibujo', 'Empecemos por lo básico: ángulos que **juntos** forman algo conocido.', { dib: (v, K) => (v.cual < 0.5 ? media(v, K) : v.cual < 1.5 ? recto(v, K) : cruce(v, K)), v: { cual: 0, a: 60, ver: 1, rot: 12, f1: 1, f2: 0, f3: 0, f4: 0 }, alto: 200 }, [
        ['Un rayo parte la media vuelta en dos ángulos. Juntos siempre dan 180°: son suplementarios.', {}, '$60^\\circ + 120^\\circ = 180^\\circ$'],
        ['Si uno crece, el otro se achica lo mismo. La suma no cambia.', { a: 140 }, '$140^\\circ + 40^\\circ = 180^\\circ$'],
        ['En una esquina recta pasa igual, pero juntos dan 90°: son complementarios.', { cual: 1, a: 35 }, '$35^\\circ + 55^\\circ = 90^\\circ$'],
        ['Ahora dos rectas que se cruzan, como una tijera abierta.', { cual: 2, a: 80 }],
        ['Los ángulos de enfrente abren lo mismo: son opuestos por el vértice, y son iguales.', { f2: 1 }],
        ['Y los de al lado completan la media vuelta: 100° cada uno.', { f3: 1, f4: 1 }, '$80^\\circ + 100^\\circ = 180^\\circ$'],
      ], 'Vecinos sobre una recta suman 180°; en una esquina recta, 90°; los opuestos por el vértice son iguales.'),
      xpHaz('dibujo', 'Arrastra el rayo hasta que el ángulo dorado, el vecino, mida 115°.', { dib: media, v: { a: 120 }, metas: { a: 65 }, alto: 190,
        manijas: [{ k: 'a', min: 15, max: 165, paso: 5, en: v => XPK.at(...O, 115, v.a), de: (x, y) => (y > O[1] ? (x < O[0] ? 180 : 0) : Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI) }],
        lee: v => `$${v.a}^\\circ + ${180 - v.a}^\\circ = 180^\\circ$`, dice: v => `El tuyo mide ${v.a}° y al dorado le queda lo que falta para 180°.` }, 'Al vecino le toca lo que falta: $180^\\circ - 115^\\circ = 65^\\circ$.')],
    ['Paralelas y transversal',
      xpMira('dibujo', 'Segunda idea: una recta que corta a **dos paralelas** repite sus ángulos.', { dib: par, v: { a: 60, cor: 0, alt: 0, con: 0 }, alto: 200 }, [
        ['Dos paralelas y una recta que las atraviesa: la transversal. Se forman dos cruces idénticos.', {}],
        ['Los que están en la misma esquina de cada cruce son iguales: se llaman correspondientes.', { cor: 1 }, '$60^\\circ = 60^\\circ$'],
        ['Entre las paralelas, a lados distintos de la transversal, forman una Z: alternos internos, iguales.', { cor: 0, alt: 1 }, '$60^\\circ = 60^\\circ$'],
        ['Entre las paralelas y del mismo lado están los conjugados: esos suman 180°.', { alt: 0, con: 1 }, '$120^\\circ + 60^\\circ = 180^\\circ$'],
        ['Si la transversal se inclina cambian los números, pero no las relaciones.', { a: 105 }, '$75^\\circ + 105^\\circ = 180^\\circ$'],
      ], 'Con paralelas: correspondientes y alternos internos son iguales; conjugados internos suman 180°.'),
      xpHaz('dibujo', 'Inclina la transversal hasta que el conjugado dorado, el que no se ve, mida 125°.', { dib: par, v: { a: 90, con: 1, oculta: 1 }, metas: { a: 55 }, alto: 200,
        manijas: [{ k: 'a', min: 40, max: 140, paso: 5, en: v => [170 + 85 / Math.tan(v.a * Math.PI / 180), 22], de: x => Math.atan2(85, x - 170) * 180 / Math.PI }],
        lee: v => `$? + ${v.a}^\\circ = 180^\\circ$`, dice: v => `El ángulo de abajo mide ${v.a}°. El dorado es su conjugado.` }, 'Conjugados suman 180°: $180^\\circ - 125^\\circ = 55^\\circ$.')],
    ['Los ángulos de un triángulo',
      xpMira('dibujo', 'Tercera idea: por qué los ángulos de **cualquier** triángulo suman 180°.', { dib: tri, v: { a: 55, b: 65, une: 0, ext: 0 }, alto: 200 }, [
        ['Este triángulo tiene tres ángulos distintos. ¿Cuánto suman?', {}],
        ['Trazamos arriba una paralela a la base. Los ángulos de abajo reaparecen arriba: son alternos internos.', { une: 1 }],
        ['Arriba, los tres juntos forman media vuelta. Por eso suman 180°.', {}, '$55^\\circ + 60^\\circ + 65^\\circ = 180^\\circ$'],
        ['Cambia el triángulo y la suma sigue igual.', { a: 80, b: 35 }, '$80^\\circ + 65^\\circ + 35^\\circ = 180^\\circ$'],
        ['Si alargamos un lado aparece un ángulo exterior: mide lo mismo que los otros dos interiores juntos.', { une: 0, ext: 1 }, '$80^\\circ + 65^\\circ = 145^\\circ$'],
      ], 'Los tres ángulos de un triángulo suman 180°, y un exterior es la suma de los dos interiores lejanos.'),
      xpHaz('dibujo', 'El ángulo dorado mide 45°. Mueve el de la izquierda hasta que el de arriba, oculto, mida 70°.', { dib: tri, v: { a: 40, b: 45, oc: 1 }, metas: { a: 65 }, alto: 200,
        manijas: [{ k: 'a', min: 25, max: 75, paso: 5, en: v => TX(v)[2], de: (x, y) => Math.atan2(170 - y, x - 85) * 180 / Math.PI }],
        lee: v => `$${v.a}^\\circ + 45^\\circ + ? = 180^\\circ$`, dice: v => `Los dos de abajo suman ${v.a + 45}°. Arriba queda lo que falta para 180°.` }, 'Falta lo que queda de 180°: $180^\\circ - 45^\\circ - 70^\\circ = 65^\\circ$.')],
    ['Polígonos: cortar en triángulos',
      xpMira('dibujo', 'Cuarta idea: cualquier polígono se **corta en triángulos**.', { dib: pol, v: { n: 4, f: 0 }, alto: 200 }, [
        ['Un cuadrilátero no es un triángulo, pero podemos cortarlo desde una esquina.', {}],
        ['Salen dos triángulos, cada uno con 180°: los cuatro ángulos suman 360°.', { f: 1 }, '$2 \\cdot 180^\\circ = 360^\\circ$'],
        ['Con cinco lados salen tres triángulos: 540°.', { n: 5 }, '$3 \\cdot 180^\\circ = 540^\\circ$'],
        ['Siempre salen dos triángulos menos que lados: con ocho lados, seis triángulos.', { n: 8 }, '$(n - 2) \\cdot 180^\\circ$'],
        ['Si el polígono es regular, la suma se reparte por igual entre sus ángulos: 1 080 entre 8 son 135°.', {}, '$1080^\\circ \\div 8 = 135^\\circ$'],
      ], 'Un polígono de n lados se corta en n − 2 triángulos: sus ángulos suman $(n - 2) \\cdot 180^\\circ$.'),
      xpHaz('dibujo', 'Arrastra el número de lados hasta que los ángulos sumen 720°.', { dib: pol, v: { n: 3, f: 1 }, metas: { n: 6 }, alto: 250, manijas: [{ k: 'n', min: 3, max: 10, paso: 1 }],
        lee: v => `$${v.n - 2} \\cdot 180^\\circ = ${(v.n - 2) * 180}^\\circ$`, dice: v => `${v.n} lados: ${v.n - 2} ${v.n === 3 ? 'triángulo' : 'triángulos'}.` }, 'Cuatro triángulos, seis lados: $4 \\cdot 180^\\circ = 720^\\circ$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una escalera de tijera tiene dos patas iguales y arriba debe abrir 40°. Inclínala: ¿qué ángulo hace cada pata con el piso?', {
        dib: (v, K) => { const h = 130, d = h / Math.tan(v.a * Math.PI / 180), A = [170 - d, 170], B = [170 + d, 170], C = [170, 40]; return K.ang(A, B, C, 28, `${v.a}°`, 'fa', 'ta') + K.ang(B, C, A, 28, `${v.a}°`, 'fa', 'ta') + K.ang(C, A, B, 26, '?', 'ff', 'tf') + K.l(20, 170, 320, 170, 'lm') + K.pl([A, C, B], 'gr'); },
        v: { a: 50 }, metas: { a: 70 }, alto: 200, manijas: [{ k: 'a', min: 45, max: 85, paso: 5, en: v => [170 + 130 / Math.tan(v.a * Math.PI / 180), 170], de: x => Math.atan2(130, Math.max(1, x - 170)) * 180 / Math.PI }],
        lee: v => `$${v.a}^\\circ + ${v.a}^\\circ + ? = 180^\\circ$`, dice: v => `Las patas iguales hacen ángulos iguales con el piso: ${v.a}° cada una.` }, 'Los dos de abajo son iguales y suman $180^\\circ - 40^\\circ = 140^\\circ$: 70° cada uno.')],
  ], 'Vecinos que completan 180°, paralelas que repiten ángulos, triángulos de 180° y polígonos hechos de triángulos.');
}
;
//#archivo js/explora-pu-ge-2.js
// Preuniversitario · pu-ge-2 «Triángulos y Pitágoras» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const U = 6.5, OX = 92, OY = 168;
  let Z = U;
  const P = (x, y) => [OX + x * Z, OY - y * Z];
  const sq = x => Math.round(x * x * 10) / 10;
  // Triángulo rectángulo con los tres cuadrados; los catetos son a (hacia arriba) y b (hacia la derecha).
  const cuad = (v, K) => {
    Z = v.u ?? U;
    const { a, b } = v, m = v.f ?? 1, fc = v.fc ?? m;
    const rej = (x0, y0, n) => { let h = ''; for (let i = 1; i < n; i++) h += K.l(...P(x0 + i, y0), ...P(x0 + i, y0 + n), 'ls') + K.l(...P(x0, y0 + i), ...P(x0 + n, y0 + i), 'ls'); return h; };
    const ent = Number.isInteger(a) && Number.isInteger(b);
    return K.f(m, K.p([P(0, 0), P(b, 0), P(b, -b), P(0, -b)], 'fa') + K.p([P(0, 0), P(0, a), P(-a, a), P(-a, 0)], 'fg') + (ent ? rej(0, -b, b) + rej(-a, 0, a) : '')
      + K.t(...P(b / 2, -b / 2 - 0.7), sq(b), 'ta') + K.t(...P(-a / 2, a / 2 - 0.7), sq(a), 'tg'))
      + K.f(fc, K.p([P(b, 0), P(0, a), P(a, a + b), P(a + b, b)], 'ff') + K.t(...P((a + b) / 2, (a + b) / 2 - 0.7), v.oc ? '?' : sq(Math.hypot(a, b)), 'tf'))
      + K.p([P(0, 0), P(b, 0), P(0, a)], 'fc') + K.pl([P(0, 1), P(1, 1), P(1, 0)], 'lm') + K.pl([P(0, 0), P(b, 0), P(0, a), P(0, 0)]);
  };
  const K1 = x => String(Math.round(x * 100) / 100);
  // Triángulo rectángulo con rótulos, a escala u.
  const tri = (v, K) => {
    const u = v.u ?? 11, A = [60, 185], B = [60 + v.b * u, 185], C = [60, 185 - v.a * u];
    return K.p([A, B, C], 'fa') + K.pl([[60, 175], [70, 175], [70, 185]], 'lm') + K.t((A[0] + B[0]) / 2, 203, v.lb ?? K1(v.b), 'ta') + K.t(50, (A[1] + C[1]) / 2 + 5, v.la ?? K1(v.a), 'tg', 'end')
      + K.t((B[0] + C[0]) / 2 + 10, (B[1] + C[1]) / 2 - 8, v.lc ?? K1(Math.hypot(v.a, v.b)), 'tf', 'start');
  };
  // Los dos especiales: medio cuadrado (m = 0) y medio equilátero (m = 1).
  const esp = (v, K) => {
    if (v.m < 0.5) {
      const S = 130, x = 105, y = 30, Q = [[x, y], [x + S, y], [x + S, y + S], [x, y + S]];
      return K.p(Q, 'fc') + K.f(v.f, K.p([Q[0], Q[2], Q[3]], 'fa') + K.l(...Q[0], ...Q[2], 'lf gr') + K.ang(Q[2], Q[3], Q[0], 28, '45°', 'fg', 's') + K.t(x + S / 2 + 12, y + S / 2 - 10, 'x√2', 'tf', 'start'))
        + K.t(x + S / 2, y + S + 20, 'x') + K.t(x - 12, y + S / 2 + 5, 'x');
    }
    const A = [90, 175], B = [250, 175], C = [170, 175 - 138.6], M = [170, 175];
    return K.p([A, B, C], 'fc') + K.f(v.f, K.p([A, M, C], 'fa') + K.l(...C, ...M, 'lf gr') + K.ang(A, M, C, 26, '60°', 'fg', 's') + K.ang(C, A, M, 34, '30°', 'fg', 's') + K.t(181, 120, 'x√3', 'tf', 'start') + K.t(128, 194, 'x'))
      + K.t(118, 104, '2x', '', 'end') + K.t(222, 104, '2x', '', 'start');
  };
  const V35 = (v, K) => {
    const u = v.u ?? 4.2, k = v.k, A = [90, 190], B = [90 + 4 * k * u, 190], C = [90, 190 - 3 * k * u];
    return K.p([A, B, C], 'fa') + K.t((A[0] + B[0]) / 2, 207, `4 · ${k} = ${4 * k}`, 'ta') + K.t(82, (A[1] + C[1]) / 2 + 5, `3 · ${k} = ${3 * k}`, 'tg', 'end') + K.t((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2 - 6, `5 · ${k} = ${5 * k}`, 'tf', 'start');
  };

  xpLec('pu-ge-2', [
    ['Tres cuadrados',
      xpMira('dibujo', 'Empecemos por la idea: Pitágoras habla de **áreas de cuadrados**.', { dib: cuad, v: { a: 3, b: 4, f: 0, fc: 0, u: 8 }, alto: 225 }, [
        ['Un triángulo rectángulo: sus dos lados cortos, los catetos, forman una esquina recta.', {}],
        ['Sobre cada cateto armamos un cuadrado: uno tiene 9 casillas y el otro 16.', { f: 1 }, '$3^2 = 9 \\quad 4^2 = 16$'],
        ['Sobre el lado largo, la hipotenusa, otro cuadrado. Su área es justo la de los dos juntos: 25.', { fc: 1 }, '$9 + 16 = 25$'],
        ['Si un cuadrado tiene área 25, su lado mide 5: esa es la hipotenusa.', {}, '$c = \\sqrt{25} = 5$'],
        ['Con otros catetos pasa lo mismo: 9 más 36 son 45, y la hipotenusa es la raíz de 45.', { a: 3, b: 6 }, '$c = \\sqrt{45} \\approx 6.7$'],
      ], 'En un triángulo rectángulo, el cuadrado de la hipotenusa vale lo que los dos de los catetos: $c^2 = a^2 + b^2$.'),
      xpHaz('dibujo', 'Arrastra las puntas de los catetos hasta que el cuadrado de la hipotenusa valga 113.', { dib: cuad, v: { a: 4, b: 4 }, alto: 260, cumple: v => v.a * v.a + v.b * v.b === 113, sol: { a: 7, b: 8 },
        manijas: [{ k: 'a', min: 1, max: 12, paso: 1, r: 9, en: v => P(0, v.a), de: (x, y) => (OY - y) / U }, { k: 'b', min: 1, max: 12, paso: 1, r: 9, en: v => P(v.b, 0), de: x => (x - OX) / U }],
        lee: v => `$${v.a}^2 + ${v.b}^2 = ${v.a * v.a} + ${v.b * v.b} = ${v.a * v.a + v.b * v.b}$`, dice: v => (v.a * v.a + v.b * v.b > 113 ? 'Te pasaste: el cuadrado grande es mayor que 113.' : 'Busca dos cuadrados que juntos hagan 113.') }, '$49 + 64 = 113$: catetos 7 y 8, y la hipotenusa mide $\\sqrt{113} \\approx 10.6$.')],
    ['El lado que falta',
      xpMira('dibujo', 'Segunda idea: si falta un **cateto**, los cuadrados se restan.', { dib: tri, v: { a: 20, b: 21, lc: '29', la: '?', u: 8 }, alto: 215 }, [
        ['Aquí conocemos la hipotenusa, 29, y un cateto, 21. Falta el otro.', {}],
        ['El cuadrado grande vale 841: es lo que suman los dos chicos. Uno de ellos es 441.', {}, '$29^2 = 841 \\quad 21^2 = 441$'],
        ['Lo que sobra es el cuadrado que buscamos: 841 menos 441 son 400.', {}, '$841 - 441 = 400$'],
        ['Su lado es la raíz de 400. El cateto mide 20.', { la: '20' }, '$a = \\sqrt{400} = 20$'],
        ['Cuidado: no se restan los lados. 29 menos 21 son 8, y eso no es el cateto.', {}, '$29 - 21 \\neq 20$'],
      ], 'Hipotenusa: se suman los cuadrados. Cateto: se restan. Al final, la raíz.'),
      xpHaz('dibujo', 'La base mide 9 y la hipotenusa debe medir 15. Estira el otro cateto.', { dib: tri, v: { a: 5, b: 9, u: 12 }, metas: { a: 12 }, alto: 215,
        manijas: [{ k: 'a', min: 2, max: 14, paso: 1, en: v => [60, 185 - v.a * 12], de: (x, y) => (185 - y) / 12 }],
        lee: v => `$${v.a}^2 + 9^2 = ${v.a * v.a + 81} \\quad c \\approx ${K1(Math.hypot(v.a, 9))}$`, dice: v => `El cuadrado de la hipotenusa va en ${v.a * v.a + 81}. Debe ser 15 · 15 = 225.` }, '$225 - 81 = 144$ y $\\sqrt{144} = 12$.')],
    ['Triángulos que conviene reconocer',
      xpMira('dibujo', 'Tercera idea: hay triángulos que se **reconocen** y ahorran la cuenta.', { dib: (v, K) => (v.t < 0.5 ? V35({ k: Math.max(1, Math.round(v.k)), u: v.u }, K) : esp(v, K)), v: { t: 0, k: 1, m: 0, f: 0, u: 24 }, alto: 215 }, [
        ['El 3, 4, 5 es el más famoso: 9 más 16 son 25.', {}, '$3^2 + 4^2 = 5^2$'],
        ['Si todos los lados se multiplican por lo mismo, sigue siendo rectángulo: 18, 24 y 30.', { k: 6, u: 6 }, '$3k, \\; 4k, \\; 5k$'],
        ['Otro: cortamos un cuadrado por su diagonal. Quedan dos ángulos de 45° y dos catetos iguales.', { t: 1, m: 0, f: 1 }, '$x^2 + x^2 = 2x^2$'],
        ['La diagonal es siempre el lado por raíz de 2, un poco menos de una vez y media.', {}, '$d = x\\sqrt{2} \\approx 1.41x$'],
        ['Y medio triángulo equilátero tiene ángulos de 30°, 60° y 90°: el cateto corto es la mitad de la hipotenusa.', { m: 1 }, '$x, \\; x\\sqrt{3}, \\; 2x$'],
      ], 'Reconoce 3-4-5 y sus múltiplos, el medio cuadrado $x, x, x\\sqrt2$ y el medio equilátero $x, x\\sqrt3, 2x$.'),
      xpHaz('dibujo', 'Agranda el triángulo 3-4-5 hasta que su hipotenusa mida 35.', { dib: V35, v: { k: 1 }, metas: { k: 7 }, alto: 260, manijas: [{ k: 'k', min: 1, max: 10, paso: 1, et: 'factor' }],
        lee: v => `$${3 * v.k}, \\; ${4 * v.k}, \\; ${5 * v.k}$`, dice: v => `Todos los lados por ${v.k}: el triángulo no cambia de forma.` }, 'El factor es 7: lados 21, 28 y 35.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un parque rectangular mide 24 m por 18 m. Se cruza por la diagonal. Estira la cinta desde una esquina hasta la opuesta: ¿cuánto mide?', {
        dib: (v, K) => { const A = [58, 190], n = v.c / 30; return K.r(58, 22, 224, 168, 'fc') + K.cota(58, 196, 282, 196, '24 m') + K.t(48, 110, '18 m', 'tm', 'end') + K.l(...A, 58 + n * 224, 190 - n * 168, 'la gr'); },
        v: { c: 5 }, metas: { c: 30 }, alto: 225, manijas: [{ k: 'c', min: 2, max: 32, paso: 1, rot: v => String(v.c), en: v => [58 + v.c / 30 * 224, 190 - v.c / 30 * 168], de: (x, y) => ((x - 58) * 0.8 + (190 - y) * 0.6) / 280 * 30 }],
        lee: v => `$${v.c}^2 = ${v.c * v.c} \\qquad 24^2 + 18^2 = 900$`, dice: v => (v.c < 30 ? 'La cinta aún no llega a la esquina.' : v.c > 30 ? 'La cinta se pasó de la esquina.' : 'Justo hasta la esquina: es un 3-4-5 por 6.') }, 'Es un 3-4-5 por 6: la diagonal mide 30 m, frente a 42 m por el borde.')],
  ], 'Cuadrados que se suman para la hipotenusa, se restan para un cateto, y triángulos que se reconocen de una mirada.');
}
;
//#archivo js/explora-pu-ge-3.js
// Preuniversitario · pu-ge-3 «Semejanza y escala» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Dos rectángulos: el modelo w0 × h0 y la copia w × h (u píxeles por unidad).
  const foto = (v, K) => {
    const u = 19, x = 108, y = 190, w = v.w * u, h = v.h * u, cara = (X, Y, W, H) => K.c(X + W * 0.5, Y + H * 0.42, 1, 'sn fM') + `<ellipse class="xf fg" cx="${X + W / 2}" cy="${Y + H / 2}" rx="${W * 0.2}" ry="${H * 0.32}"/>`;
    return K.r(12, y - 3 * u, 4 * u, 3 * u, 'fc') + cara(12, y - 3 * u, 4 * u, 3 * u) + K.t(12 + 2 * u, y + 18, '4', 'tm') + K.t(12 + 2 * u, y - 3 * u - 8, 'modelo', 's tm')
      + K.r(x, y - h, w, h, 'fa') + cara(x, y - h, w, h) + K.t(x + w / 2, y + 18, N(v.w), 'ta') + K.t(x - 8, y - h / 2 + 5, N(v.h), 'tg', 'end') + K.t(20, y - 3 * u / 2 + 5, '3', 'tm');
  };
  // Sombras: objeto de altura h y sombra s; vara de referencia de altura h0 y sombra s0.
  const som = (v, K) => {
    const u = v.u ?? 16, y = 180, x1 = 30, x2 = 120, ray = (x, h, s, c) => K.l(x, y - h * u, x + s * u, y, `${c} d`);
    return K.l(10, y, 330, y, 'lm') + K.l(x1, y, x1, y - v.h0 * u, 'gr la') + K.l(x1, y + 3, x1 + v.s0 * u, y + 3, 'gr lm') + K.f(v.ray ?? 1, ray(x1, v.h0, v.s0, 'lg')) + K.t(x1 - 9, y - v.h0 * u - 4, N(v.h0), 'ta') + K.t(x1 + v.s0 * u / 2, y + 20, N(v.s0), 'tm')
      + K.f(v.obj ?? 1, K.l(x2, y, x2, y - v.h * u, 'gr lf') + K.l(x2, y + 3, x2 + v.s * u, y + 3, 'gr lm') + (v.paralelo ? ray(x2, v.h, v.h * v.s0 / v.h0, 'lg') : ray(x2, v.h, v.s, 'lg')) + K.t(x2 - 14, y - v.h * u + 5, v.lh ?? N(v.h), 'tf', 'end') + K.t(x2 + v.s * u / 2, y + 20, N(v.s), 'tm'));
  };
  const cubo = (v, K) => {
    const k = Math.max(1, Math.round(v.k));
    if (v.m > 1.5) return K.caja([170, 195], 92 / Math.max(k, 2), k, k, k, 'fa');
    if (v.m > 0.5) { const u = 150 / Math.max(k, 3); let h = ''; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) h += K.r(170 - k * u / 2 + i * u + 1, 185 - (j + 1) * u, u - 2, u - 2, 'fa'); return h; }
    const u = 250 / Math.max(k, 3); let h = ''; for (let i = 0; i < k; i++) h += K.l(45 + i * u + 3, 110, 45 + (i + 1) * u - 3, 110, 'la gr'); return h;
  };

  xpLec('pu-ge-3', [
    ['La misma forma',
      xpMira('dibujo', 'Empecemos por la idea: ser **semejante** es tener la misma forma en otro tamaño.', { dib: foto, v: { w: 4, h: 3 }, alto: 215 }, [
        ['Una foto de 4 por 3 y su copia. Todavía son iguales.', {}],
        ['Si solo se estira el ancho, la cara se deforma: ya no es la misma forma.', { w: 8 }],
        ['Para que no se deforme, el alto debe crecer igual: si el ancho se duplicó, el alto también.', { h: 6 }, '$\\tfrac84 = \\tfrac63 = 2$'],
        ['Ese 2 es la razón de semejanza. Es el mismo para todos los lados.', {}, '$k = 2$'],
        ['También sirve para achicar: todo por un medio da 2 por 1.5.', { w: 2, h: 1.5 }, '$\\tfrac24 = \\tfrac{1.5}{3} = \\tfrac12$'],
      ], 'Dos figuras son semejantes si tienen los mismos ángulos y todos los lados se multiplican por el **mismo** número, la razón.'),
      xpHaz('dibujo', 'Estira la foto de 4 por 3 hasta que tenga 10 de ancho, sin deformarla.', { dib: foto, v: { w: 5, h: 2 }, alto: 215, metas: { w: 10, h: 7.5 },
        manijas: [{ k: ['w', 'h'], min: [1, 1], max: [11, 8.5], paso: [0.5, 0.5], r: 10, en: v => [108 + v.w * 19, 190 - v.h * 19], de: (x, y) => [(x - 108) / 19, (190 - y) / 19] }],
        lee: v => `$\\tfrac{${v.w}}{4} = ${N(v.w / 4)} \\qquad \\tfrac{${v.h}}{3} = ${N(v.h / 3)}$`, dice: v => (Math.abs(v.w / 4 - v.h / 3) < 0.01 ? 'Las dos razones coinciden: no hay deformación.' : 'Las dos razones deben ser iguales.') }, 'La razón es 2.5: $4 \\cdot 2.5 = 10$ y $3 \\cdot 2.5 = 7.5$.')],
    ['Sombras y Tales',
      xpMira('dibujo', 'Segunda idea: a la misma hora, las **sombras** forman triángulos semejantes.', { dib: som, v: { h0: 2, s0: 3, h: 6, s: 9, ray: 1, obj: 0, u: 19 }, alto: 210 }, [
        ['Una vara de 2 m da una sombra de 3 m. El rayo de sol cierra un triángulo.', {}],
        ['Al lado hay un árbol con 9 m de sombra. El sol llega inclinado igual.', { obj: 1, lh: '?' }],
        ['Los rayos son paralelos: los triángulos tienen la misma forma. La sombra es 3 veces la otra.', {}, '$\\tfrac{9}{3} = 3$'],
        ['Entonces la altura también es 3 veces la de la vara: 6 m.', { lh: '6' }, '$2 \\cdot 3 = 6$'],
        ['Eso es el teorema de Tales: rectas paralelas cortan segmentos proporcionales.', {}, '$\\tfrac{2}{3} = \\tfrac{6}{9}$'],
      ], 'Con los rayos paralelos, altura y sombra guardan la misma razón en todos los objetos.'),
      xpHaz('dibujo', 'Una estaca de 1 m da 1.5 m de sombra y un poste da 9 m. Sube el poste hasta que su rayo caiga donde acaba su sombra.', { dib: som, v: { h0: 1, s0: 1.5, h: 2, s: 9, paralelo: 1, u: 21 }, metas: { h: 6 }, alto: 210,
        manijas: [{ k: 'h', min: 1, max: 8, paso: 0.5, en: v => [120, 180 - v.h * 21], de: (x, y) => (180 - y) / 21, r: 10 }],
        lee: v => `$\\tfrac{1}{1.5} = \\tfrac{${v.h}}{${N(v.h * 1.5)}}$`, dice: v => `Un poste de ${N(v.h)} m daría ${N(v.h * 1.5)} m de sombra.` }, 'La sombra es 6 veces la de la estaca: el poste mide 6 m.')],
    ['Largo, área y volumen',
      xpMira('dibujo', 'Tercera idea: al agrandar, el **área** y el **volumen** crecen más que el largo.', { dib: cubo, v: { k: 1, m: 0 }, alto: 205 }, [
        ['Un segmento se duplica: ahora mide 2 veces lo de antes.', { k: 2 }, '$\\text{largo: } \\times 2$'],
        ['Pero un cuadrado con el lado doble tiene 4 cuadritos: crece a lo ancho y a lo alto.', { m: 1 }, '$\\text{área: } \\times 4 \\quad (2^2 = 4)$'],
        ['Y un cubo con la arista doble tiene 8 cubitos: crece en tres direcciones.', { m: 2 }, '$\\text{volumen: } \\times 8 \\quad (2^3 = 8)$'],
        ['Con el lado cuatro veces más largo: 16 cuadritos.', { m: 1, k: 4 }, '$4^2 = 16$'],
        ['Y 64 cubitos. El error típico es multiplicar también el área y el volumen por 4.', { m: 2 }, '$4^3 = 64$'],
      ], 'Si los largos se multiplican por k, las áreas por $k^2$ y los volúmenes por $k^3$.'),
      xpHaz('dibujo', 'Un afiche cuadrado se agrandó y ahora gasta 25 veces el papel de antes. ¿Por cuánto se multiplicó su lado?', { dib: (v, K) => cubo({ ...v, m: 1 }, K), v: { k: 1 }, metas: { k: 5 }, alto: 255, manijas: [{ k: 'k', min: 1, max: 8, paso: 1, et: 'lado × ' }],
        lee: v => `$\\text{área: } \\times ${v.k * v.k} \\quad (${v.k}^2 = ${v.k * v.k})$`, dice: v => `Lado por ${v.k}: caben ${v.k * v.k} ${v.k === 1 ? 'afiche' : 'afiches'} de los de antes.` }, '$5^2 = 25$: el lado se multiplicó por 5, no por 25.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un plano a escala 1 : 50, una pared mide 6 cm. Estira la pared real hasta su largo verdadero, en metros.', {
        dib: (v, K) => K.t(170, 24, 'plano: 1 cm → 50 cm = 0.5 m', 'tm') + K.r(50, 46, 120, 16, 'fg') + K.t(182, 60, '6 cm', 'tg', 'start') + K.r(40, 104, v.m * 52, 34, 'fa') + [1, 2, 3, 4, 5].map(i => K.l(40 + i * 52, 138, 40 + i * 52, 146, 'lm') + K.t(40 + i * 52, 161, `${i}`, 's tm')).join('') + K.t(316, 161, 'm', 's tm'),
        v: { m: 0.5 }, metas: { m: 3 }, alto: 175, manijas: [{ k: 'm', min: 0.5, max: 5, paso: 0.5, en: v => [40 + v.m * 52, 121], de: x => (x - 40) / 52 }],
        lee: v => `$${N(v.m)} \\text{ m} = ${N(v.m * 100)} \\text{ cm} = 50 \\cdot ${N(v.m * 2)}$`, dice: v => `${N(v.m)} m reales caben en ${N(v.m * 2)} cm del plano.` }, '$6 \\cdot 50 = 300$ cm: la pared mide 3 m.')],
  ], 'La misma razón en todos los lados, sombras proporcionales, y áreas que crecen con $k^2$ y volúmenes con $k^3$.');
}
;
//#archivo js/explora-pu-ge-4.js
// Preuniversitario · pu-ge-4 «Perímetros, áreas y círculos» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Paralelogramo de base b y altura h inclinado s; c = 0..1 mueve el triángulo cortado al otro lado. tri: se ve medio.
  const U = 22;
  const para = (v, K) => {
    const x = 60, y = 180, b = v.b * U, h = v.h * U, s = v.s * U, d = (v.c ?? 0) * b;
    const T = [[x + d, y], [x + s + d, y - h], [x + s + d, y]];
    return K.p([[x + s, y], [x + b, y], [x + b + s, y - h], [x + s, y - h]], 'fa') + (v.s > 0.05 ? K.p(T, v.c > 0.02 ? 'fg' : 'fa') : '')
      + K.f(v.tri ?? 0, K.p([[x + s, y - h], [x + b + s, y - h], [x + b, y]], 'fc')) + K.cota(x + s * Math.min(1, v.c ?? 0), y + 8, x + s * Math.min(1, v.c ?? 0) + b, y + 8, N(v.b))
      + K.l(x + s, y, x + s, y - h, 'lf d') + K.t(x + s - 8, y - h / 2 + 5, N(v.h), 'tf', 'end');
  };
  const triang = (v, K) => {
    const x = 60, y = 185, b = 8 * 26, h = v.h * 26, ap = x + 130;
    return K.r(x, y - h, b, h, 'fc d') + K.p([[x, y], [x + b, y], [ap, y - h]], 'fa') + K.l(ap, y, ap, y - h, 'lf d') + K.cota(x, y + 8, x + b, y + 8, '8') + K.t(ap + 9, y - h / 2 + 5, N(v.h), 'tf', 'start');
  };
  const rombo = (v, K) => {
    const [x, y] = [170, 105], a = 120, b = v.D * 10, L = [x - a, y], R = [x + a, y], T = [x, y - b], B = [x, y + b];
    return K.f(v.caja, K.r(x - a, y - b, 2 * a, 2 * b, 'fn d', 0)) + K.p([L, T, R, B], 'fa') + K.f(v.dob, [[L, T, -1, -1], [T, R, 1, -1], [R, B, 1, 1], [B, L, -1, 1]].map(([P, Q, i, j]) => K.p([P, Q, [x + i * a, y + j * b]], 'fg')).join('')) + K.l(...L, ...R, 'lg') + K.l(...T, ...B, 'lf') + K.t(x + 60, y - 6, '12', 'tg') + K.t(x + 10, y + 50, N(v.D), 'tf', 'start');
  };
  const contorno = (v, K) => {
    const r = v.w * 10, x = 170 - r, y = 180, h = 80, yo = y - h;
    return K.r(x, yo, 2 * r, h, 'fa', 0) + K.sec(170, yo, r, 0, 180, 'fg') + K.f(v.r, K.pl([[x, yo], [x, y], [x + 2 * r, y], [x + 2 * r, yo]], 'la gr')) + K.f(v.t, K.l(x, yo, x + 2 * r, yo, 'lf d')) + K.f(v.c, K.arc(170, yo, r, 0, 180, 'lg gr')) + K.t(170, y + 18, N(v.w), 'ta') + K.t(x - 8, y - h / 2 + 5, '5', 'ta', 'end');
  };
  const trap = (v, K) => {
    const u = 15, y = 170, x = 22, B = v.B * u, b = v.b * u, h = v.h * u, o = 20, g = v.g ?? 0;
    const P = [[x, y], [x + B, y], [x + o + b, y - h], [x + o, y - h]], d = (1 - g) * 70;
    // Copia girada media vuelta alrededor del medio del lado derecho.
    const M = [(P[1][0] + P[2][0]) / 2, (P[1][1] + P[2][1]) / 2], R = P.map(p => [2 * M[0] - p[0] + d, 2 * M[1] - p[1]]);
    return K.f(v.dos ?? 0, K.p(R, 'fg')) + K.p(P, 'fa') + K.t(x + B / 2, y + 18, N(v.B), 'ta') + K.t(x + o + b / 2, y - h - 7, N(v.b), 'ta') + K.l(x + o, y, x + o, y - h, 'lf d') + K.t(x + o + 8, y - h / 2 + 5, N(v.h), 'tf', 'start')
      + K.f((v.dos ?? 0) * g, K.t(x + B + b / 2 + d, y + 18, N(v.b), 'tg'));
  };
  // Rueda que rueda: el perímetro se marca en el suelo.
  const rueda = (v, K) => {
    const r = 34, y = 130, x0 = 50, L = 2 * Math.PI * r * v.t, cx = x0 + L;
    return K.l(20, y, 330, y, 'lm') + K.l(x0, y, cx, y, 'la gr') + K.c(cx, y - r, r, 'fc') + K.arc(cx, y - r, r, -90, -90 + 360 * (1 - v.t) + 0.01, 'la gr') + K.l(cx, y - r, ...K.at(cx, y - r, r, -90 - 360 * v.t), 'lf')
      + K.f(v.d ?? 0, [0, 1, 2].map(i => K.l(x0 + i * 2 * r + 1, y + 18, x0 + (i + 1) * 2 * r - 1, y + 18, 'lg gr') + K.t(x0 + (i + 0.5) * 2 * r, y + 36, 'd', 'tg')).join(''));
  };
  // Círculo partido en gajos que se acomodan casi como un rectángulo.
  const gajos = (v, K) => {
    const n = 16, r = 58, t = v.t; let h = '';
    for (let i = 0; i < n; i++) {
      const a = 90 + i * 360 / n, up = i % 2 === 0, w = Math.PI * r / (n / 2), X = 78 + (Math.floor(i / 2)) * w + (up ? 0 : w / 2), Y = up ? 130 : 130 - r;
      const cx = K.lerp(170, X, t), cy = K.lerp(100, Y, t), rot = K.lerp(a + 180 / n, up ? 90 : 270, t);
      h += K.sec(cx, cy, r, rot - 180 / n, rot + 180 / n, up ? 'fa' : 'fg');
    }
    return h + K.f(t > 0.98 ? 1 : 0, K.cota(72, 144, 72 + Math.PI * r, 144, 'π r') + K.t(58, 106, 'r', 'tf', 'end'));
  };
  const sec = (v, K) => K.c(170, 105, 82, 'fc') + K.sec(170, 105, 82, 0, v.g, 'fa') + K.arc(170, 105, 82, 0, v.g, 'lf gr') + K.t(270, 190, `r = ${v.r}`, 'tm', 'start') + K.t(...K.at(170, 110, 40, Math.max(14, v.g / 2)), `${Math.round(v.g)}°`, 'ta');

  xpLec('pu-ge-4', [
    ['Base por altura',
      xpMira('dibujo', 'Empecemos por la idea: casi todas las áreas salen del **rectángulo**.', { dib: para, v: { b: 7, h: 5, s: 0, c: 0, tri: 0 }, alto: 225 }, [
        ['Un rectángulo de 7 por 5 tiene 5 filas de 7 cuadros: 35.', {}, '$7 \\cdot 5 = 35$'],
        ['Lo inclinamos: es un paralelogramo. La base y la altura no cambiaron.', { s: 2 }],
        ['Cortamos el triángulo de un lado y lo pasamos al otro: vuelve a ser un rectángulo.', { c: 1 }, '$b \\cdot h = 35$'],
        ['Por eso su área también es base por altura. La altura es la recta, no el lado inclinado.', { c: 0 }],
        ['Y un triángulo es la mitad: base por altura, partido en dos.', { tri: 1 }, '$\\tfrac{7 \\cdot 5}{2} = 17.5$'],
      ], 'Rectángulo y paralelogramo: $b \\cdot h$. Triángulo: la mitad. La altura siempre es perpendicular a la base.'),
      xpHaz('dibujo', 'La base del triángulo mide 8. Sube el vértice hasta que el área sea 20.', { dib: triang, v: { h: 2 }, metas: { h: 5 }, alto: 220,
        manijas: [{ k: 'h', min: 1, max: 6.5, paso: 0.5, en: v => [190, 185 - v.h * 26], de: (x, y) => (185 - y) / 26 }],
        lee: v => `$\\tfrac{8 \\cdot ${N(v.h)}}{2} = ${N(4 * v.h)}$`, dice: v => `El rectángulo punteado vale ${N(8 * v.h)} y el triángulo es la mitad.` }, '$\\tfrac{8 \\cdot 5}{2} = 20$: el rectángulo entero vale 40.')],
    ['El rombo: media caja',
      xpMira('dibujo', 'Otra mitad: un **rombo** es la mitad de la caja de sus diagonales.', { dib: rombo, v: { D: 9, caja: 0, dob: 0 }, alto: 215 }, [
        ['Un rombo tiene cuatro lados iguales. Sus diagonales, aquí 12 y 9, se cruzan en ángulo recto.', {}],
        ['Lo metemos en una caja: sus lados miden lo mismo que las diagonales, 12 y 9.', { caja: 1 }, '$12 \\cdot 9 = 108$'],
        ['Las diagonales parten el rombo en cuatro triángulos, y en las esquinas sobran otros cuatro iguales.', { dob: 1 }],
        ['Por eso el rombo es la mitad de la caja: 54.', {}, '$\\tfrac{12 \\cdot 9}{2} = 54$'],
      ], 'Rombo: la mitad del producto de las diagonales, $\\tfrac{D \\cdot d}{2}$.'),
      xpHaz('dibujo', 'Una diagonal mide 12. Estira la otra hasta que el área del rombo sea 42.', { dib: rombo, v: { D: 4, caja: 1, dob: 0 }, metas: { D: 7 }, alto: 215, manijas: [{ k: 'D', min: 2, max: 10, paso: 1, en: v => [170, 105 - v.D * 10], de: (x, y) => (105 - y) / 10 }],
        lee: v => `$\\tfrac{12 \\cdot ${v.D}}{2} = ${6 * v.D}$`, dice: v => `La caja vale ${12 * v.D} y el rombo es la mitad.` }, 'La caja debe valer 84: $\\tfrac{12 \\cdot 7}{2} = 42$.')],
    ['El trapecio: dos juntos',
      xpMira('dibujo', 'Segunda idea: un **trapecio** se entiende pegándole una copia.', { dib: trap, v: { B: 9, b: 5, h: 6, dos: 0, g: 0 }, alto: 200 }, [
        ['Un trapecio tiene dos bases paralelas: aquí 9 y 5. La altura es 6.', {}],
        ['Le ponemos al lado una copia girada media vuelta.', { dos: 1 }],
        ['Encajan: forman un paralelogramo de base 9 más 5, que es 14.', { g: 1 }, '$9 + 5 = 14$'],
        ['Ese paralelogramo vale 14 por 6, o sea 84. El trapecio es la mitad: 42.', {}, '$\\tfrac{(9 + 5) \\cdot 6}{2} = 42$'],
        ['Es lo mismo que usar el promedio de las bases, 7, por la altura.', {}, '$7 \\cdot 6 = 42$'],
      ], 'Área del trapecio: promedio de las bases por la altura, $\\tfrac{(B + b)\\,h}{2}$.'),
      xpHaz('dibujo', 'Las bases miden 10 y 4. Ajusta la altura hasta que el área sea 35.', { dib: trap, v: { B: 10, b: 4, h: 2 }, metas: { h: 5 }, alto: 196,
        manijas: [{ k: 'h', min: 1, max: 9, paso: 1, en: v => [102, 170 - v.h * 15], de: (x, y) => (170 - y) / 15, r: 10 }],
        lee: v => `$\\tfrac{(10 + 4) \\cdot ${v.h}}{2} = ${7 * v.h}$`, dice: v => `El promedio de las bases es 7, y la altura va en ${v.h}.` }, 'Promedio 7 por altura 5: $7 \\cdot 5 = 35$.')],
    ['El círculo',
      xpMira('dibujo', 'Tercera idea: de dónde salen $2\\pi r$ y $\\pi r^2$.', { dib: (v, K) => (v.m < 0.5 ? rueda(v, K) : gajos({ t: v.w }, K)), v: { m: 0, t: 0, d: 0, w: 0 }, alto: 190 }, [
        ['Una rueda da una vuelta completa y deja marcado su borde en el piso.', { t: 1 }],
        ['Ese largo son tres diámetros y un poquito más: π diámetros, unos 3.14.', { d: 1 }, '$L = \\pi d = 2\\pi r$'],
        ['Para el área, cortamos el círculo en gajos, como una naranja.', { m: 1 }],
        ['Los acomodamos punta arriba, punta abajo: casi un rectángulo.', { w: 1 }],
        ['Su largo es medio borde, π r, y su alto es r. El área es π r por r.', {}, '$A = \\pi r \\cdot r = \\pi r^2$'],
      ], 'El borde mide $2\\pi r$ y el círculo ocupa $\\pi r^2$. Cuidado con usar el diámetro donde va el radio.'),
      xpHaz('dibujo', 'Arrastra el borde hasta que la circunferencia mida 14π.', { dib: (v, K) => K.c(170, 105, v.r * 12, 'fa') + K.l(170, 105, 170 + v.r * 12, 105, 'lf') + K.c(170, 105, 3, 'fk') + K.t(40, 30, `r = ${v.r}`, 'tf'), v: { r: 2 }, metas: { r: 7 }, alto: 215,
        manijas: [{ k: 'r', min: 1, max: 8, paso: 1, en: v => [170 + v.r * 12, 105], de: (x, y) => Math.hypot(x - 170, y - 105) / 12, r: 10 }],
        lee: v => `$2\\pi \\cdot ${v.r} = ${2 * v.r}\\pi$`, dice: v => `Con radio ${v.r}, el diámetro es ${2 * v.r}.` }, '$2\\pi r = 14\\pi$, así que el radio es 7.')],
    ['El sector: una tajada',
      xpMira('dibujo', 'Cuarta idea: un **sector** es una fracción del círculo, como una tajada.', { dib: sec, v: { g: 360, r: 8 }, alto: 205 }, [
        ['El círculo entero de radio 8 vale 64π y su borde mide 16π.', {}, '$\\pi \\cdot 8^2 = 64\\pi \\quad 2\\pi \\cdot 8 = 16\\pi$'],
        ['Media vuelta, 180°, es la mitad: 32π de área y 8π de borde.', { g: 180 }, '$\\tfrac12 \\cdot 64\\pi = 32\\pi$'],
        ['Un cuarto de vuelta es la cuarta parte: 16π de área y 4π de borde.', { g: 90 }, '$\\tfrac14 \\cdot 64\\pi = 16\\pi$'],
        ['En general, la fracción es el ángulo sobre 360: 45° es la octava parte, 8π.', { g: 45 }, '$\\tfrac{45}{360} \\cdot 64\\pi = 8\\pi$'],
      ], 'Sector y arco: la fracción $\\tfrac{\\theta}{360^\\circ}$ del área y del borde del círculo.'),
      xpHaz('dibujo', 'El radio mide 4. Abre el sector hasta que su área sea 6π.', { dib: sec, v: { g: 30, r: 4 }, metas: { g: 135 }, alto: 205,
        manijas: [{ k: 'g', min: 15, max: 345, paso: 15, en: v => XPK.at(170, 105, 82, v.g), de: (x, y, v) => { const g = (Math.atan2(105 - y, x - 170) * 180 / Math.PI + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 345 : 15) : g; }, r: 10 }],
        lee: v => `$\\tfrac{${v.g}}{360} \\cdot 16\\pi = ${N(v.g / 360 * 16)}\\pi$`, dice: v => `${v.g}° de 360°: ${N(v.g / 3.6)} de cada 100 partes del círculo.` }, '6 de 16 son tres octavos: $\\tfrac38 \\cdot 360^\\circ = 135^\\circ$.')],
    ['Por el borde',
      xpMira('dibujo', 'Quinta idea: el **perímetro** es lo que se recorre por fuera.', { dib: contorno, v: { w: 8, r: 0, c: 0, t: 0 }, alto: 205 }, [
        ['Un rectángulo de 8 por 5 con medio círculo encima. ¿Cuánto mide su borde?', {}],
        ['Los tramos rectos de afuera son tres: 5, 8 y 5. Suman 18.', { r: 1 }, '$5 + 8 + 5 = 18$'],
        ['El lado de arriba quedó adentro: lo tapa el medio círculo, y por ahí no se camina.', { t: 1 }],
        ['La curva es media circunferencia de diámetro 8: la mitad de 8π.', { c: 1 }, '$\\tfrac12 \\cdot 8\\pi = 4\\pi$'],
        ['El borde mide 18 más 4π.', {}, '$18 + 4\\pi$'],
      ], 'Para el borde de una figura armada, recórrela por fuera: los lados que comparten las piezas no cuentan.'),
      xpHaz('dibujo', 'Ensancha la figura hasta que los tramos **rectos** del borde sumen 20. Los costados miden 5.', { dib: contorno, v: { w: 4, r: 1, c: 0, t: 0 }, metas: { w: 10 }, alto: 205, manijas: [{ k: 'w', min: 3, max: 12, paso: 1, en: v => [170 + v.w * 10, 140], de: x => (x - 170) / 10 }],
        lee: v => `$5 + ${v.w} + 5 = ${v.w + 10}$`, dice: () => 'Cuenta los dos costados y el piso; el lado de arriba quedó adentro.' }, 'Dos costados de 5 y un piso de 10: $5 + 10 + 5 = 20$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una ventana es un rectángulo de 4 por 3 con medio círculo encima. Pon el área de cada parte y la total.', {
        fondo: (K, v) => K.r(60, 78, 104, 78, 'fa') + K.sec(112, 78, 52, 0, 180, 'fg') + K.t(112, 174, '4', 'tm') + K.t(52, 122, '3', 'tm', 'end') + K.t(205, 62, 'medio círculo', 's tg', 'start') + K.t(205, 112, 'rectángulo', 's ta', 'start') + K.t(205, 162, 'en total', 's', 'start'),
        slots: [{ x: 245, y: 36, w: 92, h: 36 }, { x: 245, y: 86, w: 92, h: 36 }, { x: 245, y: 136, w: 92, h: 36 }], fichas: ['12', '2π', '4π', '12 + 2π', '7'], meta: ['2π', '12', '12 + 2π'], alto: 185,
        pista: 'El radio es la mitad del ancho, 2, y solo hay medio círculo.' }, 'Radio 2: medio círculo vale $\\tfrac12 \\pi 2^2 = 2\\pi$. Con el rectángulo, $12 + 2\\pi$.')],
  ], 'Base por altura, medios y promedios, $2\\pi r$ y $\\pi r^2$, y los sectores como tajadas del círculo.');
}
;
//#archivo js/explora-pu-ge-5.js
// Preuniversitario · pu-ge-5 «Áreas sombreadas y cuadrícula» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  const U = 24;
  const hueco = (v, K) => {
    const x = 170 - v.W * U / 2, y = 20, w = v.w * U, h = v.h * U;
    return K.r(x, y, v.W * U, v.H * U, 'fa') + K.f(v.f ?? 1, K.r(x + (v.W * U - w) / 2, y + (v.H * U - h) / 2, w, h, 'fc') + K.t(170, y + v.H * U / 2 + 5, `${N(v.w)} × ${N(v.h)}`, 'tm')) + K.t(170, y + v.H * U + 18, v.W, 'ta') + K.t(x - 9, y + v.H * U / 2 + 5, v.H, 'ta', 'end');
  };
  // Cuadrícula de puntos (x, y) con origen abajo a la izquierda.
  const G = 26, GX = 40, GY = 190, P = (x, y) => [GX + x * G, GY - y * G];
  const malla = (K, w, h) => { let s = ''; for (let i = 0; i <= w; i++) s += K.l(...P(i, 0), ...P(i, h), 'ls'); for (let j = 0; j <= h; j++) s += K.l(...P(0, j), ...P(w, j), 'ls'); return s; };
  const inscrito = (v, K) => {
    const A = [1, 1], B = [7, 2], C = [3, 6];
    const T = [[[1, 1], [7, 1], [7, 2]], [[7, 2], [7, 6], [3, 6]], [[3, 6], [1, 6], [1, 1]]];
    return malla(K, 10, 7) + K.f(v.caja, K.p([P(1, 1), P(7, 1), P(7, 6), P(1, 6)], 'fn d')) + T.map((t, i) => K.f(v['t' + i], K.p(t.map(q => P(...q)), 'ff'))).join('') + K.p([A, B, C].map(q => P(...q)), 'fa')
      + K.f(v.t0, K.t(...P(5.4, 1.08), '3', 's tf')) + K.f(v.t1, K.t(...P(5.8, 4.4), '8', 'tf')) + K.f(v.t2, K.t(...P(1.6, 4.2), '5', 'tf'));
  };
  const tri = (v, K) => malla(K, 10, 7) + K.p([P(1, 1), P(9, 1), P(v.x, v.y)], 'fa') + K.l(...P(v.x, v.y), ...P(v.x, 1), 'lf d');
  // Cuadrado con un semicírculo que se pasa de un lado al otro.
  const muerde = (v, K) => {
    const x = 70, y = 40, S = 120, r = S / 2, d = v.t * S;
    return K.r(x, y, S, S, 'fa') + `<path class="xf fc" d="M${x} ${y} A${r} ${r} 0 0 1 ${x} ${y + S} Z"/>` + K.f(v.pieza ?? 1, `<path class="xf fg" d="M${K.n(x + d)} ${K.n(y + (v.dy ?? 0))} a${r} ${r} 0 0 1 0 ${S} Z"/>`) + K.t(x + r, y + S + 20, '10', 'ta');
  };

  xpLec('pu-ge-5', [
    ['La grande menos lo que falta',
      xpMira('dibujo', 'Empecemos por la idea: un área con hueco es **la grande menos lo que se quita**.', { dib: hueco, v: { W: 8, H: 6, w: 3, h: 2, f: 0 }, alto: 190 }, [
        ['Una lámina de 8 por 6 tiene 48 cuadros de área.', {}, '$8 \\cdot 6 = 48$'],
        ['Le abrimos una ventana de 3 por 2: se van 6 cuadros.', { f: 1 }, '$3 \\cdot 2 = 6$'],
        ['Lo que queda sombreado es la diferencia: 48 menos 6 son 42.', {}, '$48 - 6 = 42$'],
        ['Con una ventana más grande, de 6 por 4, queda la mitad: 24.', { w: 6, h: 4 }, '$48 - 24 = 24$'],
        ['No importa dónde esté la ventana: solo cuánto ocupa.', {}],
      ], 'Área sombreada = figura grande − lo que se le quita. No hay que inventar una fórmula nueva.'),
      xpHaz('dibujo', 'Un marco de 10 por 7 lleva una foto de 5 de alto. Ajusta el ancho de la foto hasta que el marco, lo sombreado, mida 30.', { dib: hueco, v: { W: 10, H: 7, w: 3, h: 5 }, metas: { w: 8 }, alto: 212,
        manijas: [{ k: 'w', min: 2, max: 9, paso: 1, en: v => [170 + v.w * U / 2, 20 + 84], de: x => (x - 170) * 2 / U, r: 10 }],
        lee: v => `$70 - ${5 * v.w} = ${70 - 5 * v.w}$`, dice: v => `La foto ocupa ${v.w} · 5 = ${5 * v.w}.` }, '$70 - 40 = 30$: la foto mide 8 por 5.')],
    ['Triángulos en la cuadrícula',
      xpMira('dibujo', 'Segunda idea: en una cuadrícula, **encierra** la figura en una caja.', { dib: inscrito, v: { caja: 0, t0: 0, t1: 0, t2: 0 }, alto: 200 }, [
        ['Este triángulo está torcido: no tiene base horizontal. ¿Cómo medirlo?', {}],
        ['Lo encerramos en un rectángulo de 6 por 5: 30 cuadros.', { caja: 1 }, '$6 \\cdot 5 = 30$'],
        ['Sobran tres esquinas, y son triángulos fáciles. La de abajo: 6 por 1, la mitad, 3.', { t0: 1 }, '$\\tfrac{6 \\cdot 1}{2} = 3$'],
        ['La de la derecha, 4 por 4 entre 2, vale 8. La de la izquierda, 2 por 5 entre 2, vale 5.', { t1: 1, t2: 1 }, '$8 \\quad 5$'],
        ['A la caja le quitamos las tres: 30 menos 16 son 14.', {}, '$30 - 3 - 8 - 5 = 14$'],
      ], 'Figura torcida: enciérrala en un rectángulo y réstale los triángulos de las esquinas.'),
      xpHaz('dibujo', 'La base mide 8. Mueve el vértice hasta que el triángulo tenga área 20.', { dib: tri, v: { x: 5, y: 3 }, cumple: v => 4 * (v.y - 1) === 20, sol: { x: 5, y: 6 }, alto: 200,
        manijas: [{ k: ['x', 'y'], min: [0, 2], max: [10, 7], paso: 1, en: v => P(v.x, v.y), de: (x, y) => [(x - GX) / G, (GY - y) / G], r: 10 }],
        lee: v => `$\\tfrac{8 \\cdot ${v.y - 1}}{2} = ${4 * (v.y - 1)}$`, dice: v => `La altura es ${v.y - 1}. Moverlo hacia los lados no cambia el área.` }, 'Altura 5: $\\tfrac{8 \\cdot 5}{2} = 20$, esté donde esté el vértice a esa altura.')],
    ['Mover piezas',
      xpMira('dibujo', 'Tercera idea: a veces basta **mover una pieza** para ver una figura fácil.', { dib: muerde, v: { t: 1, pieza: 1 }, alto: 190 }, [
        ['Una figura rara: a la izquierda le falta medio círculo y a la derecha le sobra otro igual.', {}],
        ['Con fórmulas habría que sumar y restar medios círculos. Mejor miremos.', {}],
        ['La pieza que sobra llena justo el hueco que falta.', { t: 0 }],
        ['Queda un cuadrado de lado 10. El área es 100, sin usar π.', {}, '$10 \\cdot 10 = 100$'],
      ], 'Antes de calcular, busca si una pieza que sobra llena un hueco igual: el área no cambia al moverla.'),
      xpHaz('dibujo', 'Lleva el medio círculo dorado al hueco y mira qué figura queda.', { dib: muerde, v: { t: 1, dy: 0, pieza: 1 }, metas: { t: 0, dy: 0 }, alto: 190,
        manijas: [{ k: ['t', 'dy'], min: [0, -30], max: [1.2, 30], paso: [0.1, 10], inv: [0, 1], en: v => [70 + v.t * 120 + 24, 100 + v.dy], de: (x, y) => [(x - 94) / 120, y - 100], r: 10 }],
        lee: v => (v.t === 0 && v.dy === 0 ? '$10 \\cdot 10 = 100$' : ''), dice: v => (v.t === 0 && v.dy === 0 ? 'Encajó: es un cuadrado.' : 'Llévalo hasta que tape el hueco de la izquierda.') }, 'Lo que sobraba llenó lo que faltaba: un cuadrado de área 100.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una piscina de 8 m por 5 m tiene un andén de 1 m de ancho por todo el borde. ¿Qué área tiene el andén?', {
        fondo: K => K.r(20, 30, 150, 105, 'fg') + K.r(35, 45, 120, 75, 'fa') + K.t(95, 87, '8 × 5', 'ta') + K.t(95, 152, 'andén: 1 m a cada lado', 's tg') + K.t(192, 40, 'grande', 's tm', 'start') + K.t(192, 90, 'piscina', 's tm', 'start') + K.t(192, 140, 'andén', 's tg', 'start'),
        slots: [{ x: 285, y: 36, w: 76, h: 36 }, { x: 285, y: 86, w: 76, h: 36 }, { x: 285, y: 136, w: 76, h: 36 }], fichas: ['40', '54', '70', '30', '14'], meta: ['70', '40', '30'], alto: 170,
        pista: 'El andén agrega 1 m a cada lado: el rectángulo grande mide 10 por 7.' }, 'El grande mide 10 por 7: $70 - 40 = 30$ m² de andén.')],
  ], 'Restar lo que falta, encerrar en una caja y mover piezas: así cualquier área se vuelve fácil.');
}
;
//#archivo js/explora-pu-ge-6.js
// Preuniversitario · pu-ge-6 «Volúmenes y superficies» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  const capas = (v, K) => K.caja([170 - (v.a - v.b) * 10, 200], v.u ?? 24, v.a, v.b, Math.max(0, Math.round(v.c)), 'fa');
  // Cilindro con agua hasta la fracción n y un cono al lado.
  const eli = (K, x, y, rx, cls) => `<ellipse class="xf ${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.28}"/>`;
  const cil = (K, x, y, r, h, f, cls = 'fa') => {
    const ya = y - h * f;
    return (f > 0.01 ? `<path class="xf ${cls}" d="M${x - r} ${K.n(ya)} V${y} A${r} ${r * 0.28} 0 0 0 ${x + r} ${y} V${K.n(ya)}"/>` + eli(K, x, K.n(ya), r, cls) : '')
      + `<path class="xl" d="M${x - r} ${y - h} V${y} A${r} ${r * 0.28} 0 0 0 ${x + r} ${y} V${y - h}"/>` + eli(K, x, y - h, r, 'fn');
  };
  const cono = (K, x, y, r, h, cls) => `<path class="xf ${cls}" d="M${x - r} ${y} A${r} ${r * 0.28} 0 0 0 ${x + r} ${y} L${x} ${K.n(y - h)} Z"/>` + `<path class="xl lm d" d="M${x - r} ${y} A${r} ${r * 0.28} 0 0 1 ${x + r} ${y}"/>`;
  const tercio = (v, K) => cil(K, 230, 180, 60, 130, v.n / 3) + [0, 1, 2].map(i => K.l(296, 180 - 130 * (i + 1) / 3, 304, 180 - 130 * (i + 1) / 3, 'lm')).join('') + cono(K, 85, 180, 60, 130, 'fg') + K.t(85, 205, 'cono', 'tg') + K.t(230, 205, 'cilindro', 'ta');
  // Caja a × b × h y su desarrollo: las seis caras.
  const des = (v, K) => {
    const u = v.u ?? 17, a = v.a * u, b = v.b * u, h = v.h * u, x = 170 - a / 2, y0 = 14, s = v.s ?? 1;
    // Cruz: arriba tapa, luego frente, base y atrás; costados a los lados del frente.
    const q = (X, Y, W, H, t, cls, f = 1) => K.f(f, K.r(X, Y, W, H, cls, 1) + (t ? K.t(X + W / 2, Y + H / 2 + 5, t, 's') : ''));
    return q(x, y0, a, b, N(v.a * v.b), 'fa') + q(x, y0 + b, a, h, N(v.a * v.h), 'fg') + q(x, y0 + b + h, a, b, N(v.a * v.b), 'fa', s) + q(x, y0 + 2 * b + h, a, h, N(v.a * v.h), 'fg', s)
      + q(x - b, y0 + b, b, h, N(v.b * v.h), 'ff', s) + q(x + a, y0 + b, b, h, N(v.b * v.h), 'ff', s);
  };
  const pileta = (v, K) => {
    const o = [160, 178], u = 26, I = (x, y, z) => K.iso(o, u, x, y, z), z = 2.5, w = v.h / 2 * z;
    return K.caja(o, u, 5, 4, w, 'fa', false) + K.pl([I(0, 0, w), I(0, 0, z), I(5, 0, z), I(5, 4, z), I(0, 4, z), I(0, 0, z)], 'lm') + K.l(...I(5, 0, 0), ...I(5, 0, z), 'lm') + K.l(...I(0, 4, 0), ...I(0, 4, z), 'lm') + K.t(I(2.5, 0, 0)[0] + 14, I(2.5, 0, 0)[1] + 22, '5 m', 'tm') + K.t(I(0, 2, 0)[0] - 14, I(0, 2, 0)[1] + 22, '4 m', 'tm');
  };

  xpLec('pu-ge-6', [
    ['Capas que se apilan',
      xpMira('dibujo', 'Empecemos por la idea: el volumen de una caja se cuenta **por capas**.', { dib: capas, v: { a: 4, b: 3, c: 0 }, alto: 220 }, [
        ['La base de 4 por 3 es un piso de 12 baldosas.', {}, '$4 \\cdot 3 = 12$'],
        ['Ponemos una capa de cubitos: 12 cubitos.', { c: 1 }, '$12 \\cdot 1 = 12$'],
        ['Con tres capas iguales son 12 por 3: 36 cubitos.', { c: 3 }, '$12 \\cdot 3 = 36$'],
        ['Con cinco capas, 60. Cada capa agrega lo mismo.', { c: 5 }, '$12 \\cdot 5 = 60$'],
        ['Vale para cualquier columna recta: prismas y cilindros. Área de la base por altura.', {}, '$V = A_{\\text{base}} \\cdot h$'],
      ], 'Prismas y cilindros: volumen = área de la base × altura, porque son capas iguales.'),
      xpHaz('dibujo', 'La base es de 5 por 3. Apila capas hasta tener 90 cubitos.', { dib: capas, v: { a: 5, b: 3, c: 1, u: 21 }, metas: { c: 6 }, alto: 270, manijas: [{ k: 'c', min: 0, max: 7, paso: 1, et: 'capas' }],
        lee: v => `$5 \\cdot 3 \\cdot ${v.c} = ${15 * v.c}$`, dice: v => `${v.c} ${v.c === 1 ? 'capa' : 'capas'} de 15 cubitos.` }, '$15 \\cdot 6 = 90$: seis capas.')],
    ['Conos y pirámides: un tercio',
      xpMira('dibujo', 'Segunda idea: un cono llena **un tercio** del cilindro que lo envuelve.', { dib: tercio, v: { n: 0 }, alto: 215 }, [
        ['Un cono y un cilindro con la misma base y la misma altura.', {}],
        ['Echamos en el cilindro el agua que cabe en el cono: sube hasta la tercera parte.', { n: 1 }, '$\\tfrac13$'],
        ['Otro cono lleno: dos terceras partes.', { n: 2 }, '$\\tfrac23$'],
        ['Con el tercero se llena justo. Un cono es la tercera parte del cilindro.', { n: 3 }, '$V_{\\text{cono}} = \\tfrac13 \\pi r^2 h$'],
        ['Igual pasa con una pirámide y el prisma de su misma base y altura.', {}, '$V = \\tfrac13 A_{\\text{base}} \\cdot h$'],
        ['Y una esfera que cabe justa en un cilindro llena dos tercios de él. De ahí sale su fórmula.', { n: 2 }, '$V = \\tfrac43 \\pi r^3$'],
      ], 'Cono y pirámide: un tercio de base por altura, porque tres llenan el cilindro o el prisma.'),
      xpHaz('dibujo', 'Un cono tiene radio 2. Sube la punta hasta que su volumen sea 8π.', { dib: (v, K) => cono(K, 170, 185, 46, v.h * 18, 'fg') + K.l(170, 185, 170, 185 - v.h * 18, 'lf d') + K.l(170, 185, 216, 185, 'la') + K.t(240, 190, 'r = 2', 'ta', 'start') + K.t(112, 185 - v.h * 9, `h = ${v.h}`, 'tf', 'end'), v: { h: 2 }, metas: { h: 6 }, alto: 215,
        manijas: [{ k: 'h', min: 1, max: 9, paso: 1, en: v => [170, 185 - v.h * 18], de: (x, y) => (185 - y) / 18, r: 10 }],
        lee: v => `$\\tfrac13 \\cdot 4\\pi \\cdot ${v.h} = ${v.h % 3 ? `\\tfrac{${4 * v.h}}{3}` : 4 * v.h / 3}\\pi$`, dice: v => `La base vale 4π. El cilindro de esa altura valdría ${4 * v.h}π.` }, '$\\tfrac13 \\cdot 4\\pi \\cdot 6 = 8\\pi$.')],
    ['La piel: desarrollar la caja',
      xpMira('dibujo', 'Tercera idea: la **superficie** es la piel. Se abre la caja y se suman las caras.', { dib: des, v: { a: 5, b: 2, h: 4, s: 0 }, alto: 220 }, [
        ['Una caja de 5 por 2 de base y 4 de alto. Primero vemos la tapa y el frente.', {}, '$5 \\cdot 2 = 10 \\quad 5 \\cdot 4 = 20$'],
        ['Al abrirla aparecen todas: seis rectángulos, que van en parejas iguales.', { s: 1 }],
        ['Tapa y base: 10 cada una. Frente y atrás: 20 cada una. Costados: 8 cada uno.', {}, '$10 + 20 + 8 = 38$'],
        ['Como hay dos de cada una, la piel mide el doble: 76.', {}, '$2 \\cdot 38 = 76$'],
        ['Un cubo de arista 2 tiene seis caras iguales de 4: son 24.', { a: 2, b: 2, h: 2 }, '$6 \\cdot 4 = 24$'],
      ], 'Superficie = suma de las caras. En una caja van por parejas; en un cubo son $6a^2$.'),
      xpHaz('dibujo', 'La base mide 4 por 2. Ajusta la altura hasta que las seis caras sumen 52.', { dib: des, v: { a: 4, b: 2, h: 1 }, metas: { h: 3 }, alto: 285, manijas: [{ k: 'h', min: 1, max: 5, paso: 1, et: 'altura' }],
        lee: v => `$2 \\cdot (8 + ${4 * v.h} + ${2 * v.h}) = ${16 + 12 * v.h}$`, dice: v => `Con altura ${v.h}: caras de 8, ${4 * v.h} y ${2 * v.h}, dos de cada una.` }, '$2 \\cdot (8 + 12 + 6) = 52$: la altura es 3.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una piscina tiene fondo de 5 m por 4 m. Se le echan 24 m³ de agua. Sube el nivel: ¿hasta qué altura llega?', { dib: pileta, v: { h: 0.2 }, metas: { h: 1.2 }, alto: 240, manijas: [{ k: 'h', min: 0.2, max: 2, paso: 0.1, et: 'altura del agua (m)', rot: v => N(v.h) }],
        lee: v => `$5 \\cdot 4 \\cdot ${N(v.h)} = ${N(20 * v.h)} \\text{ m}^3$`, dice: v => `Cada metro de altura son 20 m³. Van ${N(20 * v.h)}.` }, '$24 \\div 20 = 1.2$ m. Y como 1 m³ son 1 000 litros, hay 24 000 litros.')],
  ], 'Capas para prismas y cilindros, un tercio para conos y pirámides, y la piel como suma de las caras.');
}
;
//#archivo js/explora-pu-or-1.js
// Preuniversitario · pu-or-1 «Orden en línea» (Explora, escena «fichas»). Los ejemplos no son los de los ejercicios.
{
  const fila = (n, y = 100) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * (n > 4 ? 66 : 78), y, w: n > 4 ? 62 : 72, et: String(i + 1) }));
  const pistas = (...l) => K => l.map((t, i) => K.t(170, 20 + i * 18, t, 's')).join('');

  // Una fila de puestos: la gente camina desde la banca hasta el suyo.
  const filaGente = (v, K, gente, n, titulo, mal) => {
    const W = 330 / n, P = Array.from({ length: n }, (_, i) => [5 + W * (i + 0.5), 136]);
    let h = K.t(170, 20, titulo || '', mal ? 'tf' : 'ta') + P.map(([x], i) => `<rect class="xf fn d" x="${x - W / 2 + 3}" y="102" width="${W - 6}" height="68" rx="10"/>` + K.t(x, 188, i + 1, 's tm')).join('');
    gente.forEach(([k, nombre, tono], i) => {
      const [x, y] = VV.camino(v[k], [P[0][0] + W * i, 62], P);
      h += VV.persona(x, y, nombre, tono);
    });
    return h;
  };
  const vFirmes = (v, K) => filaGente(v, K, [['a', 'Ana', 'fa'], ['l', 'Leo', 'fg'], ['m', 'Mar', 'ff'], ['p', 'Pol', 'fo']], 4, v.t);
  const vBloque = (v, K) => {
    const gente = [['e', 'Eva', 'fa'], ['f', 'Flor', 'fa'], ['g', 'Gus', 'fg'], ['h', 'Hugo', 'ff'], ['i', 'Inés', 'fo']];
    const W = 66, P = [0, 1, 2, 3, 4].map(i => [5 + W * (i + 0.5), 136]), E = VV.camino(v.e, [P[0][0], 62], P), F = VV.camino(v.f, [P[1][0], 62], P);
    return filaGente(v, K, gente, 5, v.t) + K.pl([[E[0], E[1] + 30], [E[0], E[1] + 36], [F[0], F[1] + 36], [F[0], F[1] + 30]], 'la gr');
  };
  const vPrueba = (v, K) => filaGente(v, K, [['s', 'Sol', 'fa'], ['t', 'Tito', 'fg'], ['l', 'Leo', 'ff'], ['a', 'Ana', 'ff']], 4, v.p, v.mal) + K.f(v.mal, K.t(170, 214, 'se separan: ese camino no sirve', 's tf'));
  xpLec('pu-or-1', [
    ['Dibuja la fila',
      xpMira('dibujo', 'Empecemos por la idea: las pistas de orden se **dibujan**, no se memorizan.', { dib: vFirmes, v: { a: -1, l: -1, m: -1, p: -1, t: '' }, alto: 196 }, [
        ['Cuatro personas hacen fila. Dibujamos cuatro casillas: la 1 es la primera.', {}],
        ['Primero las pistas firmes, las que dicen un puesto exacto: «Mar es la tercera».', { t: 'Mar es la tercera', m: 2 }],
        ['«Leo está justo detrás de Mar»: justo detrás es la casilla siguiente.', { t: 'Leo está justo detrás de Mar', l: 3 }],
        ['Quedan Ana y Pol. «Ana está antes que Pol»: antes no quiere decir pegada, solo más adelante.', { t: 'Ana está antes que Pol', a: 0 }],
        ['Y Pol ocupa el único lugar libre. La fila quedó armada.', { p: 1, t: 'Ana · Pol · Mar · Leo' }],
      ], 'Dibuja casillas numeradas y pon primero las pistas que dicen un puesto exacto.'),
      xpHaz('fichas', 'Ordena cuatro libros en el estante con estas pistas.', { slots: fila(4, 112), fichas: ['rojo', 'azul', 'verde', 'negro'], meta: ['verde', 'rojo', 'azul', 'negro'], alto: 158,
        fondo: pistas('El verde va en el puesto 1.', 'El negro es el último de la derecha.', 'El rojo está antes que el azul.'), pista: 'Empieza por el verde y el negro: dicen un puesto exacto.' }, 'Con el verde y el negro fijos, solo el rojo puede ir antes que el azul.')],
    ['Bloques que viajan juntos',
      xpMira('dibujo', 'Segunda idea: lo que va **pegado** viaja como un bloque.', { dib: vBloque, v: { e: -1, f: -1, g: -1, h: -1, i: -1, t: '' }, alto: 196 }, [
        ['Cinco puestos. «Flor está justo después de Eva»: son un bloque, Eva-Flor.', { t: 'bloque Eva–Flor' }],
        ['«Gus está en el centro.» El bloque no cabe partido: va antes o después de Gus.', { t: 'Gus está en el centro', g: 2 }],
        ['Probamos el bloque a la izquierda.', { e: 0, f: 1 }],
        ['Pero falta otra pista: «Hugo es el primero». Choca. El bloque debe ir a la derecha.', { t: 'Hugo es el primero', h: 0, e: 3, f: 4 }],
        ['Inés toma el lugar que queda: la segunda.', { i: 1 }],
      ], 'Junta en un bloque lo que va pegado y busca dónde cabe entero.'),
      xpHaz('fichas', 'Cinco camisetas cuelgan en fila. Cuélgalas con las pistas.', { slots: fila(5, 130), fichas: ['A', 'B', 'C', 'D', 'E'], meta: ['E', 'C', 'A', 'B', 'D'], alto: 176,
        fondo: pistas('C es la segunda.', 'B va justo después de A.', 'D es la última.', 'E está antes que A.'), pista: 'Con C en el 2 y D en el 5, ¿dónde cabe entero el bloque A-B?' }, 'Con C en el 2 y D en el 5, el bloque A-B solo cabe en 3-4, y E queda de primera.')],
    ['Probar y descartar',
      xpMira('dibujo', 'Tercera idea: si quedan dos caminos, se **prueba** cada uno hasta que uno choque.', { dib: vPrueba, v: { s: -1, t: -1, l: -1, a: -1, p: '', mal: 0 }, alto: 222 }, [
        ['Sol es la primera, Leo va justo delante de Ana, y Tito no es el último.', { s: 0, p: 'Tito no es el último', mal: 0 }],
        ['Tito puede ser el segundo o el tercero. Probemos el tercero.', { t: 2 }],
        ['Leo y Ana quedarían en 2 y 4, separados por Tito. Choca: ese camino se borra.', { l: 1, a: 3, p: 'Leo y Ana deben ir pegados', mal: 1 }],
        ['Entonces Tito es el segundo, y Leo con Ana quedan al final. Todo cumple.', { t: 1, l: 2, a: 3, p: 'Sol · Tito · Leo · Ana', mal: 0 }],
      ], 'Con dos posibilidades, supón una; si choca con una pista, la otra es la verdadera.'),
      xpHaz('fichas', 'Cuatro carros están parqueados del 1 al 4. Ubícalos.', { slots: fila(4, 112), fichas: ['rojo', 'gris', 'blanco', 'negro'], meta: ['blanco', 'negro', 'gris', 'rojo'], alto: 158,
        fondo: pistas('El blanco está justo a la izquierda del negro.', 'El gris no está en una punta.', 'El rojo no está en el 1.'), pista: 'Prueba el bloque blanco-negro en 1-2, en 2-3 y en 3-4.' }, 'En 2-3 el gris caería en una punta; en 3-4 el rojo caería en el 1. Solo queda 1-2.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una línea de metro tiene cinco estaciones. Ponlas en orden con las pistas.', { slots: fila(5, 130), fichas: ['Sol', 'Río', 'Faro', 'Luna', 'Prado'], meta: ['Sol', 'Prado', 'Río', 'Faro', 'Luna'], alto: 176,
        fondo: pistas('Río queda en el centro.', 'Prado está justo antes de Río.', 'Luna es la última.', 'Sol está antes que Faro.'), pista: 'Pon primero Río y Luna, que dicen un puesto exacto.' }, 'Fijas Río y Luna, pegas Prado a Río, y los dos puestos que quedan los decide «Sol antes que Faro».')],
  ], 'Casillas numeradas, pistas firmes primero, bloques pegados y probar hasta que un camino choque.');
}
;
//#archivo js/explora-pu-or-2.js
// Preuniversitario · pu-or-2 «Orden circular» (Explora, escenas «fichas» y «dibujo»). Los ejemplos no son los de los ejercicios.
{
  // n sillas en el sentido del reloj, la 1 arriba.
  const mesa = (n, cy = 108, r = 78, w = 62) => Array.from({ length: n }, (_, i) => { const [x, y] = XPK.at(170, cy, r * 1.0, 90 - i * 360 / n); return { x: 170 + (x - 170) * 1.35, y, w, h: 38 }; });
  const tabla = (n, cy = 108) => (K, v) => K.c(170, cy, 42, 'fc') + K.arc(170, cy, 30, 60, -60, 'lm') + K.ar(...K.at(170, cy, 30, -50), ...K.at(170, cy, 30, -62), 'lm') + (v.p ? K.t(170, cy + 5, v.p, 's ta') : '');
  // Anillo numerado con un señalador.
  const anillo = (v, K) => {
    const n = v.n, cy = 110; let h = K.c(170, cy, 92, 'fn');
    const c = ((Math.round(v.k) - 1) % n + n) % n + 1;
    for (let i = 1; i <= n; i++) { const [x, y] = K.at(170, cy, 92, 90 - (i - 1) * 360 / n); h += K.c(x, y, 15, i === c ? 'fA' : i === v.de ? 'fg' : 'fc') + K.t(x, y + 5, i, i === c ? 'tc' : ''); }
    const a0 = 90 - (v.de - 1) * 360 / n, a1 = 90 - (v.k - 1) * 360 / n;
    if (Math.abs(v.k - v.de) > 0.05) { const t = Math.max(a1, a0 - 359); h += K.arc(170, cy, 60, a0, t, 'la gr') + K.ar(...K.at(170, cy, 60, t + 4), ...K.at(170, cy, 60, t), 'la gr'); }
    return h + K.t(170, cy + 6, `${Math.round(v.k - v.de)} ${Math.round(v.k - v.de) === 1 ? 'paso' : 'pasos'}`, 'ta');
  };
  const pie = (...l) => (K, y) => l.map((t, i) => K.t(170, y + i * 17, t, 's')).join('');

  // Mesa redonda: girar a todos no cambia quién está junto a quién.
  const vGiro = (v, K) => {
    const C = [170, 118], S = a => K.at(...C, 82, 90 - a);
    let h = K.c(...C, 46, 'fc') + K.arc(...C, 32, 60, -60, 'lm') + K.ar(...K.at(...C, 32, -50), ...K.at(...C, 32, -62), 'lm');
    for (let i = 0; i < 4; i++) h += `<circle class="xf fn d" cx="${K.n(S(i * 90)[0])}" cy="${K.n(S(i * 90)[1])}" r="31"/>`;
    [['Ana', 'fa', 0, 1], ['Beto', 'fg', 1, v.b], ['Caro', 'ff', 2, v.c], ['Dani', 'fo', 3, v.d]].forEach(([n, t, i, op]) => {
      const [x, y] = S((i + v.g) * 90);
      h += K.f(op * v.on, VV.persona(x, y - 4, n, t));
    });
    return h + K.f(v.fijo, `<circle class="xl la gr xv-late" cx="${K.n(S(0)[0])}" cy="${K.n(S(0)[1])}" r="35"/>` + K.t(236, 30, 'fija', 's ta')) + K.f(v.igual, K.t(18, 22, 'mismos vecinos', 's tm', 'start'));
  };
  const vFrente = (v, K) => {
    const C = [170, 118], S = i => K.at(...C, 84, 90 - i * 60);
    let h = K.c(...C, 44, 'fc');
    for (let i = 0; i < 6; i++) h += `<circle class="xf fn d" cx="${K.n(S(i)[0])}" cy="${K.n(S(i)[1])}" r="31"/>`;
    h += K.f(v.h, K.l(...K.at(...C, 40, 90), ...K.at(...C, 40, -90), 'lg gr d') + K.t(C[0] + 6, C[1] + 5, '3 sillas', 's tg', 'start')) + K.f(v.gus * (1 - v.fl), K.arc(...C, 52, -30, -82, 'lf gr') + K.arc(...C, 52, 210, 262, 'lf gr'));
    [['Eva', 'fa', 0, v.e], ['Flor', 'fg', 1, v.fl], ['Gus', 'ff', 2, v.fl], ['Hugo', 'fo', 3, v.h], ['Inés', 'fa', 4, v.in], ['Juan', 'fg', 5, v.in]].forEach(([n, t, i, op]) => { const [x, y] = S(i); h += K.f(op, VV.persona(x, y - 4, n, t)); });
    return h;
  };
  xpLec('pu-or-2', [
    ['Fija a uno',
      xpMira('dibujo', 'Empecemos por la idea: en una mesa redonda, **girar a todos** no cambia nada.', { dib: vGiro, v: { g: 0, on: 0, b: 1, c: 1, d: 1, fijo: 0, igual: 0 }, alto: 236 }, [
        ['Cuatro amigos en una mesa redonda. Se leen en el sentido del reloj: Ana, Beto, Caro, Dani.', { on: 1 }],
        ['Si todos corren un puesto, cada uno conserva sus vecinos: es la misma mesa.', { g: 1, igual: 1 }],
        ['Por eso se fija a uno, el que quieras, y los demás se ubican respecto a él.', { g: 4, b: 0, c: 0, d: 0, fijo: 1, igual: 0 }],
        ['Beto sigue a Ana en el sentido del reloj: su puesto queda decidido.', { b: 1 }],
        ['Caro frente a Ana: al otro lado de la mesa. Dani va en el puesto que queda.', { c: 1, d: 1 }],
      ], 'En círculo, fija a una persona: girar la mesa no crea un acomodo nuevo.'),
      xpHaz('fichas', 'Lía ya está sentada. Sienta a los demás; «sigue» es en el sentido del reloj.', { slots: mesa(4), fijas: { 0: 'Lía' }, fichas: ['Marta', 'Nico', 'Pol'], meta: ['Lía', 'Marta', 'Nico', 'Pol'], alto: 250,
        fondo: (K, v) => tabla(4)(K, v) + pie('Nico está frente a Lía.', 'Marta sigue a Lía.')(K, 226), pista: 'Frente a Lía es el puesto de abajo.' }, 'Con Lía fija: Nico enfrente, Marta le sigue y Pol toma el otro lado.')],
    ['Frente a frente',
      xpMira('dibujo', 'Segunda idea: «frente a» es **media mesa** de distancia.', { dib: vFrente, v: { e: 0, h: 0, gus: 0, fl: 0, in: 0 }, alto: 236 }, [
        ['Seis sillas. Fijamos a Eva arriba.', { e: 1 }],
        ['Frente a Eva está Hugo: se cuentan tres sillas, la mitad de seis. Da igual por qué lado.', { h: 1 }],
        ['«Gus está entre Flor y Hugo»: Gus es vecino de Hugo, y Flor sigue después.', { gus: 1 }],
        ['Puede ser por un lado o por el otro. Si además Flor sigue a Eva en el reloj, es por la derecha.', { fl: 1 }],
        ['Quedan dos sillas. Con «Inés junto a Hugo», todos tienen lugar.', { in: 1 }],
      ], 'Con un número par de sillas, «frente a» es avanzar la mitad de ellas.'),
      xpHaz('fichas', 'Sienta a los cinco que faltan; «sigue» es en el sentido del reloj.', { slots: mesa(6, 108, 84, 58), fijas: { 0: 'Paz' }, fichas: ['Raúl', 'Inés', 'Toño', 'Vera', 'Beto'], meta: ['Paz', 'Inés', 'Beto', 'Raúl', 'Toño', 'Vera'], alto: 282,
        fondo: (K, v) => tabla(6, 108)(K, v) + pie('Raúl está frente a Paz. Inés sigue a Paz.', 'Beto está entre Inés y Raúl.', 'Toño es vecino de Raúl.')(K, 236), pista: 'Empieza por Raúl, frente a Paz: a tres sillas.' }, 'Raúl a media mesa, Inés después de Paz, Beto entre ellos, Toño al otro lado de Raúl y Vera donde queda.')],
    ['Dar la vuelta contando',
      xpMira('dibujo', 'Tercera idea: al contar en ronda, después del último **vuelve** el primero.', { dib: anillo, v: { n: 7, de: 5, k: 5 }, alto: 222 }, [
        ['Siete sillas numeradas en el sentido del reloj. Estamos en la 5.', {}],
        ['Avanzamos dos: llegamos a la 7, la última.', { k: 7 }, '$5 + 2 = 7$'],
        ['Un paso más y no hay silla 8: volvemos a la 1.', { k: 8 }, '$5 + 3 = 8 \\to 8 - 7 = 1$'],
        ['Avanzar 4 desde la 5 da 9, que se pasa por 2: es la silla 2.', { k: 9 }, '$5 + 4 = 9 \\to 9 - 7 = 2$'],
        ['Atajo: suma y, si te pasas, réstale el número de sillas.', {}, '$9 - 7 = 2$'],
      ], 'Contando en ronda: suma los pasos y, si te pasas, resta el número de sillas.'),
      xpHaz('dibujo', 'Hay 9 sillas. Desde la 7, arrastra el señalador 5 pasos en el sentido del reloj.', { dib: anillo, v: { n: 9, de: 7, k: 7 }, metas: { k: 12 }, alto: 225,
        manijas: [{ k: 'k', min: 7, max: 15, paso: 1, r: 13, rot: v => String((v.k - 1) % 9 + 1), en: v => XPK.at(170, 110, 92, 90 - (v.k - 1) * 40), de: (x, y, v) => { const a = 90 - Math.atan2(110 - y, x - 170) * 180 / Math.PI, k = (a / 40 + 1); return v.k + ((((k - v.k) % 9) + 13.5) % 9) - 4.5; } }],
        lee: v => `$7 + ${v.k - 7} = ${v.k}${v.k > 9 ? ` \\to ${v.k} - 9 = ${v.k - 9}` : ''}$`, dice: v => (v.k > 9 ? 'Pasaste la 9: se vuelve a contar desde la 1.' : 'Aún no das la vuelta.') }, '$7 + 5 = 12$ y $12 - 9 = 3$: la silla 3.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Cinco materas rodean una fuente. La rosa ya está. Ubica las demás; «sigue» es en el sentido del reloj.', { slots: mesa(5, 108, 84, 66), fijas: { 0: 'rosa' }, fichas: ['lirio', 'clavel', 'dalia', 'girasol'], meta: ['rosa', 'clavel', 'dalia', 'lirio', 'girasol'], alto: 280,
        fondo: (K, v) => tabla(5, 108)(K, v) + pie('El clavel sigue a la rosa.', 'La dalia es vecina del clavel.', 'El lirio no es vecino de la rosa.')(K, 232), pista: 'La rosa tiene dos vecinos: uno es el clavel. El lirio no puede ser el otro.' }, 'Clavel tras la rosa, dalia tras el clavel; el lirio no toca a la rosa, así que el girasol queda a su lado.')],
  ], 'Fijar a uno, «frente a» como media mesa, y dar la vuelta cuando se acaban las sillas.');
}
;
//#archivo js/explora-pu-or-3.js
// Preuniversitario · pu-or-3 «Tablas de doble entrada» (Explora, escena «rejilla»). Los ejemplos no son los de los ejercicios.
{
  const rot = ['', '✓', '✗'], T = (filas, cols, o = {}) => ({ f: filas.length, c: cols.length, filas, cols, estados: 3, rot, unoAUno: true, cw: 60, ch: 44, izq: 62, ...o });
  const dice = n => c => { const k = c.filter(x => x === 1).length; return k ? `${k} de ${n} ✓. Un ✓ por fila y uno por columna.` : 'Un toque pone ✓, otro pone ✗ y otro borra.'; };
  const raya = (n) => (K, g) => K.l(g.x(n), g.y(0) - 18, g.x(n), g.y(3), 'lg');

  xpLec('pu-or-3', [
    ['Tachar y marcar',
      xpMira('rejilla', 'Empecemos por la idea: para emparejar, una **tabla** donde cada pista deja una marca.', T(['Luz', 'Paco', 'Rita'], ['bus', 'bici', 'metro']), [
        ['Luz, Paco y Rita usan transportes distintos. Personas en las filas, transportes en las columnas.', {}],
        ['«Luz no va en bus ni en metro»: dos tachones en su fila.', { x: [0, 2] }],
        ['En la fila de Luz queda un solo hueco: va en bici. Ahí va el ✓.', { on: [1] }],
        ['Si la bici es de Luz, no es de nadie más: se tacha el resto de su columna.', { x: [4, 7] }],
        ['«Paco no va en metro»: a Paco solo le queda el bus.', { x: [5], on: [3] }],
        ['Y a Rita, el metro. Cada fila y cada columna tiene un solo ✓.', { x: [6], on: [8] }],
      ], 'Cada «no» es una ✗. Cuando en una fila o columna queda un solo hueco, ese es el ✓.'),
      xpHaz('rejilla', 'Cada uno toca un instrumento distinto. Nora no toca violín ni arpa. Iván no toca arpa. Marca los ✓.', T(['Nora', 'Iván', 'Sara'], ['violín', 'tambor', 'arpa'], { meta: [1, 3, 8], dice: dice(3), lleno: c => c.filter(x => x === 1).length === 3, pista: 'Empieza por Nora: le queda un solo instrumento.' }), 'A Nora le queda el tambor; a Iván, el violín, porque no toca arpa; y el arpa es de Sara.')],
    ['Un ✓ que tacha a los demás',
      xpMira('rejilla', 'Segunda idea: un ✓ **tacha** toda su fila y toda su columna, y eso destapa otro.', T(['Ana', 'Beto', 'Cris', 'Dora'], ['mango', 'uva', 'kiwi', 'pera'], { cw: 62, ch: 40 }), [
        ['Cuatro amigos y cuatro frutas. La pista más fuerte es afirmativa: «Dora eligió kiwi».', { on: [14] }],
        ['Ese ✓ tacha el resto de la fila de Dora y de la columna del kiwi.', { x: [12, 13, 15, 2, 6, 10] }],
        ['«Ana no eligió mango ni pera.» Con el kiwi ya tachado, solo le queda la uva.', { x: [0, 3], on: [1] }],
        ['La uva ya tiene dueña: se tacha para Beto y Cris.', { x: [5, 9] }],
        ['«Beto no eligió mango»: entonces pera. Y el mango queda para Cris.', { x: [4], on: [7, 8] }],
      ], 'Empieza por las pistas que afirman: su ✓ tacha fila y columna y hace aparecer los demás.'),
      xpHaz('rejilla', 'Cuatro estudiantes, cuatro colores. Teo tiene el verde. Uma no tiene ni el rojo ni el gris. Vera no tiene el gris. Marca los ✓.', T(['Teo', 'Uma', 'Vera', 'Will'], ['rojo', 'azul', 'verde', 'gris'], { cw: 62, ch: 40, meta: [2, 5, 8, 15], dice: dice(4), lleno: c => c.filter(x => x === 1).length === 4, pista: 'Con el verde de Teo tachado, ¿qué le queda a Uma?' }), 'Teo verde; a Uma solo le queda azul; a Vera, rojo; y Will se queda con el gris.')],
    ['Dos tablas que se hablan',
      xpMira('rejilla', 'Tercera idea: con **dos datos** por persona, una tabla al lado de la otra.', T(['Lina', 'Mario', 'Nadia'], ['Cali', 'Tunja', 'Pasto', 'chef', 'piloto', 'juez'], { cw: 45, izq: 58, sobre: raya(3) }), [
        ['Cada persona vive en una ciudad y tiene un oficio. Las dos tablas comparten las filas.', {}],
        ['«Lina vive en Cali» y «Mario es juez»: dos ✓, con sus tachones.', { on: [0, 11], x: [1, 2, 6, 12, 9, 10, 5, 17] }],
        ['«El piloto vive en Tunja.» Mario es juez, no piloto: entonces no vive en Tunja.', { x: [7] }],
        ['A Mario le queda Pasto, y Tunja queda para Nadia.', { on: [8, 13], x: [14] }],
        ['Si Nadia vive en Tunja, es la piloto. Y Lina es la chef.', { on: [16, 3], x: [15, 4] }],
      ], 'Una pista que une dos datos («el piloto vive en Tunja») pasa las marcas de una tabla a la otra.'),
      xpHaz('rejilla', 'Cada uno cocina un día y un plato. Gil cocina el martes. Quien cocina el lunes hace pasta. Ema hace sopa.', T(['Ema', 'Gil', 'Hugo'], ['lun', 'mar', 'mié', 'sopa', 'arroz', 'pasta'], { cw: 45, izq: 58, sobre: raya(3), meta: [2, 3, 7, 10, 12, 17], dice: c => `${c.filter(x => x === 1).length} de 6 ✓. Tres en cada tabla.`, lleno: c => c.filter(x => x === 1).length === 6, pista: 'Ema hace sopa: entonces no cocina el lunes.' }), 'Ema no es la del lunes ni la del martes: miércoles. Hugo, lunes y pasta; Gil, martes y arroz.')],
    ['Ahora sí, un problema',
      xpHaz('rejilla', 'Cumplen años en meses distintos. Olga, en julio. Ana no cumple en mayo ni en agosto. Luis no cumple en mayo. ¿Quién cumple cuándo?', T(['Ana', 'Luis', 'Olga', 'Raúl'], ['mayo', 'junio', 'julio', 'agosto'], { cw: 62, ch: 40, meta: [1, 7, 10, 12], dice: dice(4), lleno: c => c.filter(x => x === 1).length === 4, pista: 'Con julio de Olga, a Ana le queda un solo mes.' }), 'Olga julio, Ana junio; a Luis le queda agosto y a Raúl, mayo.')],
  ], 'Personas en filas, datos en columnas, ✗ por cada «no» y un solo ✓ por fila y por columna.');
}
;
//#archivo js/explora-pu-or-4.js
// Preuniversitario · pu-or-4 «Condiciones: tiene que, podría, no puede» (Explora, escenas «rejilla» y «fichas»).
// Los ejemplos no son los de los ejercicios.
{
  // Cuatro casos de dos personas; cada fila es un caso.
  const casos = (a, b, o = {}) => ({ f: 4, c: 1, filas: [`${a} y ${b}`, `solo ${a}`, `solo ${b}`, 'ninguno'], izq: 120, cw: 120, ch: 38, estados: 2, rot: ['', 'se puede', 'choca'], ...o });
  // Equipos posibles: filas = equipos, columnas = personas.
  const eq = ['PQ', 'PR', 'PS', 'QR', 'QS', 'RS'], G = 'PQRS';
  const equipos = { f: 6, c: 4, cols: [...G], filas: eq.map(e => [...e].join(' y ')), izq: 78, cw: 50, ch: 30, estados: 3, celda: (i, r, c) => (eq[r].includes(G[c]) ? '●' : '') };
  const fila = r => [0, 1, 2, 3].map(c => r * 4 + c);
  const zonas = (y = 128) => ['tiene que', 'podría', 'no puede'].map((et, i) => ({ x: 60 + i * 110, y, w: 108, h: 92, n: 3, et, ey: -54 }));

  // Cuatro casos de «si va A, va B»: quién está y si la regla lo permite.
  const casosVivos = (v, K, A, B) => {
    const caso = [[1, 1], [1, 0], [0, 1], [0, 0]];
    let h = K.t(170, 18, v.t > 0.5 ? `${A} va solo si va ${B}` : `si va ${A}, entonces va ${B}`, 'b tg');
    caso.forEach(([a, b], i) => {
      const x = 46 + i * 83, ve = Math.max(0, Math.min(1, v.n - i)), ok = !(a && !b);
      h += `<rect class="xf fn d" x="${x - 39}" y="40" width="78" height="92" rx="12"/>` + VV.persona(x - 18, 84, A, 'fa', !a) + VV.persona(x + 18, 84, B, 'fg', !b);
      h += K.f(ve, VV.chip(x, 156, ok ? 'se puede' : 'choca', ok ? 'fo' : 'ff'));
      h += K.f(v.luz ? v.luz * (v.luz && (v.cual < 0.5 ? b : i === 3)) : 0, `<rect class="xf fn" x="${x - 41}" y="38" width="82" height="96" rx="13" style="stroke:var(--c-ink);stroke-width:3"/>`);
    });
    return h;
  };
  const vSiVa = (v, K) => casosVivos(v, K, 'A', 'B') + K.f(v.luz, K.t(170, 190, 'va B: A puede estar o no', 's ta'));
  const vSoloSi = (v, K) => casosVivos(v, K, 'C', 'D') + K.f(v.luz, K.t(170, 190, 'sin D no va C: eso siempre vale', 's ta'));
  xpLec('pu-or-4', [
    ['Leer bien un «si…»',
      xpMira('dibujo', 'Empecemos por la idea: «si va A, va B» solo **obliga** cuando A va.', { dib: vSiVa, v: { n: 0, luz: 0, cual: 0, t: 0 }, alto: 202 }, [
        ['La regla: «si va A, entonces va B». Hay cuatro casos. Los revisamos uno por uno.', {}],
        ['Van los dos: A está y B también. Cumple.', { n: 1 }],
        ['Va solo A: la regla pedía a B y no está. Choca.', { n: 2 }],
        ['Va solo B: A no está, así que la regla no pide nada. Se puede.', { n: 3 }],
        ['No va ninguno: tampoco pide nada. Se puede.', { n: 4 }],
        ['Por eso, saber que va B no dice nada de A: puede ir o no.', { luz: 1 }],
      ], '«Si A, entonces B» solo prohíbe un caso: que esté A sin B.'),
      xpHaz('rejilla', 'La regla es «si va M, entonces NO va N». Toca todos los casos que se pueden.', casos('M', 'N', { meta: [1, 2, 3], dice: c => `Marcaste ${c.filter(x => x).length} de los cuatro casos.` }), 'Solo choca que vayan los dos: con M presente, N no puede estar.')],
    ['«Solo si» y la vuelta',
      xpMira('dibujo', 'Segunda idea: «C va **solo si** va D» quiere decir que C necesita a D.', { dib: vSoloSi, v: { n: 0, luz: 0, cual: 1, t: 1 }, alto: 202 }, [
        ['«C va solo si va D»: D es el permiso de C. Es igual a decir «si va C, va D».', {}],
        ['Los dos juntos: C tiene su permiso. Se puede.', { n: 1 }],
        ['Solo C, sin permiso: choca.', { n: 2 }],
        ['Solo D: tener permiso no obliga a ir. Se puede.', { n: 3 }],
        ['Y ninguno: se puede.', { n: 4 }],
        ['Mira al revés: si D no va, C tampoco. Esa vuelta siempre vale.', { luz: 1 }, '$\\text{sin D} \\Rightarrow \\text{sin C}$'],
      ], '«C solo si D» es «si C, entonces D». Y dado vuelta: sin D no hay C.'),
      xpHaz('rejilla', 'La regla es «E va solo si va F», y además F **no** va. Toca lo único que se puede.', casos('E', 'F', { meta: [3], dice: c => `Marcaste ${c.filter(x => x).length}. Recuerda: F no va.` }), 'Sin F no hay E: no va ninguno.')],
    ['Tiene que, podría, no puede',
      xpMira('rejilla', 'Tercera idea: se hace la **lista** de casos y se mira qué pasa en ella.', equipos, [
        ['Se eligen dos de P, Q, R y S. Hay seis parejas. Estas son todas.', {}],
        ['Regla 1: «si va P, va R». Chocan P con Q y P con S.', { x: [...fila(0), ...fila(2)] }],
        ['Regla 2: «Q y S no van juntos». Choca esa pareja.', { x: fila(4) }],
        ['Quedan tres casos. R está en los tres: R **tiene que** ir.', { luz: [6, 14, 22], on: [6, 14, 22] }],
        ['P está en uno de los tres: **podría** ir, pero no es seguro.', { luz: [4] }],
        ['Y P con Q no aparece en ninguno: **no puede** pasar.', { luz: fila(0) }],
      ], 'Tiene que: en todos los casos. Podría: en alguno. No puede: en ninguno.'),
      xpHaz('fichas', 'Los únicos equipos posibles son L-M-N, M-N-O y M-O-P. Lleva cada afirmación a su zona.', { slots: zonas(), fichas: ['va M', 'va N', 'van L y P', 'va O'], meta: ['va M', ['va N', 'va O'], 'van L y P'], alto: 182,
        fondo: K => K.t(170, 24, 'L-M-N', 'ta') + K.t(70, 24, 'equipos:', 's tm') + K.t(240, 24, 'M-N-O', 'ta') + K.t(170, 46, 'M-O-P', 'ta'), pista: 'Cuenta en cuántos de los tres equipos se cumple cada una.' }, 'M está en los tres; N y O, en dos; y L con P, en ninguno.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se llevan exactamente 3 de 4: mapa, radio, carpa y farol. Si va la radio, va el mapa. Carpa y farol no van juntos. Clasifica (carpa-farol: los dos).', { slots: zonas(100), fichas: ['mapa', 'radio', 'carpa', 'carpa-farol'], meta: [['mapa', 'radio'], 'carpa', 'carpa-farol'], alto: 156,
        pista: 'Lista los equipajes: se deja por fuera la carpa o el farol.' }, 'Solo hay dos equipajes: mapa, radio y carpa, o mapa, radio y farol.')],
  ], 'Un «si» prohíbe un solo caso, «solo si» pide permiso, y la lista de casos dice qué es seguro.');
}
;
//#archivo js/explora-pu-pr-1.js
// Preuniversitario · pu-pr-1 «Razones, repartos y escalas» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Vasos: a de un color y b de otro, en grupos.
  const vasos = (v, K) => {
    const A = Math.round(v.a), B = Math.round(v.b), col = v.col ?? 10; let h = '';
    const pone = (n, y, cls) => { let s = ''; for (let i = 0; i < n; i++) { const r = Math.floor(i / col), c = i % col; s += K.p([[46 + c * 28, y + r * 34], [68 + c * 28, y + r * 34], [65 + c * 28, y + 26 + r * 34], [49 + c * 28, y + 26 + r * 34]], cls); } return s; };
    h += pone(A, 28, 'fa') + pone(B, 110, 'fg');
    return h + K.t(24, 46, A, 'b ta') + K.t(24, 128, B, 'b') + K.t(46, 20, v.ea ?? 'de jugo', 's tm', 'start') + K.t(46, 102, v.eb ?? 'de agua', 's tm', 'start');
  };
  // Barra partida en partes iguales, con grupos de colores.
  const C = ['fa', 'fg', 'ff'];
  const barra = (v, K) => {
    const r = v.r, n = r.reduce((x, y) => x + y, 0), w = 300 / n; let h = '', k = 0;
    r.forEach((g, i) => { for (let j = 0; j < g; j++, k++) h += K.r(20 + k * w + 1, 60, w - 2, 44, C[i]); });
    h += K.f(v.val, Array.from({ length: n }, (_, i) => K.t(20 + (i + 0.5) * w, 87, N(v.T / n), 's')).join(''));
    k = 0; r.forEach((g, i) => { h += K.f(v.tot, K.t(20 + (k + g / 2) * w, 126, N(g * v.T / n), ['ta', 'tg', 'tf'][i])); k += g; });
    return h + K.t(170, 34, `${v.T} en total`, 'tm');
  };
  const corte = (v, K) => {
    const x = 20 + v.c / 84 * 300;
    return K.r(20, 60, x - 20, 44, 'fa') + K.r(x, 60, 320 - x, 44, 'fg') + Array.from({ length: 6 }, (_, i) => K.l(20 + (i + 1) * 300 / 7, 60, 20 + (i + 1) * 300 / 7, 104, 'ls')).join('') + K.t(20 + (x - 20) / 2, 130, N(v.c), 'ta') + K.t((x + 320) / 2, 130, N(84 - v.c), 'tg') + K.t(170, 36, '84 horas', 'tm');
  };
  const mapa = (v, K) => {
    let h = K.r(20, 20, 300, 64, 'fc') + K.c(40, 60, 5, 'fF') + K.c(40 + v.cm * 34, 60, 5, 'fF') + K.l(40, 60, 40 + v.cm * 34, 60, 'lf d') + K.t(40 + v.cm * 17, 48, `${N(v.cm)} cm`, 'tf') + K.t(310, 34, 'mapa', 's tm', 'end');
    h += K.f(v.real, K.ar(170, 92, 170, 114, 'lm') + K.t(184, 109, `× ${v.esc}`, 'ta', 'start') + K.t(170, 144, v.txt || '', 'b ta'));
    return h;
  };
  const regla = (v, K) => K.t(170, 24, 'mapa: 7 cm · escala 1 : 20 000', 'tm') + K.r(50, 38, 7 * 24, 14, 'ff') + K.r(40, 96, v.km * 125, 30, 'fa') + [0.4, 0.8, 1.2, 1.6, 2].map(k => K.l(40 + k * 125, 126, 40 + k * 125, 134, 'lm') + K.t(40 + k * 125, 149, k, 's tm')).join('') + K.t(316, 149, 'km', 's tm');

  xpLec('pu-pr-1', [
    ['Tantos por cada tantos',
      xpMira('dibujo', 'Empecemos por la idea: una **razón** dice tantos de esto por cada tantos de aquello.', { dib: vasos, v: { a: 2, b: 3, col: 10 }, alto: 190 }, [
        ['Dos vasos de jugo por cada tres de agua: la razón es 2 a 3.', {}, '$2 : 3$'],
        ['Si hacemos el doble, 4 de jugo y 6 de agua. Sabe igual: la razón no cambió.', { a: 4, b: 6 }, '$\\tfrac{2}{3} = \\tfrac{4}{6}$'],
        ['Con el triple, 6 y 9. Los dos se multiplican por el mismo número.', { a: 6, b: 9 }, '$\\tfrac{2}{3} = \\tfrac{6}{9}$'],
        ['Volvamos a 2 y 3. Si a cada uno le sumamos 1, queda 3 y 4: sabe distinto.', { a: 3, b: 4 }, '$\\tfrac{2}{3} \\neq \\tfrac{3}{4}$'],
        ['Para saber si dos razones son iguales, multiplica en cruz: 2 por 9 y 3 por 6, 18 y 18.', { a: 6, b: 9 }, '$2 \\cdot 9 = 3 \\cdot 6$'],
      ], 'Dos razones iguales forman una proporción: se multiplica (o divide) por lo mismo, y los productos en cruz coinciden.'),
      xpHaz('dibujo', 'Un tono lleva 2 tarros de azul por cada 5 de blanco. Hay 20 de blanco: ajusta los de azul.', { dib: vasos, v: { a: 2, b: 20, col: 10, ea: 'azul', eb: 'blanco' }, metas: { a: 8 }, alto: 240, manijas: [{ k: 'a', min: 1, max: 12, paso: 1, et: '' }],
        lee: v => `$\\tfrac{2}{5} \\; \\tfrac{${v.a}}{20} \\qquad 2 \\cdot 20 = 40 \\quad 5 \\cdot ${v.a} = ${5 * v.a}$`, dice: v => (5 * v.a === 40 ? 'Los productos en cruz coinciden.' : 'Los productos en cruz aún no coinciden.') }, 'De 5 a 20 es por 4: también $2 \\cdot 4 = 8$ de azul.')],
    ['Repartir por partes',
      xpMira('dibujo', 'Segunda idea: repartir en una razón es partir en **partes iguales** y darlas.', { dib: barra, v: { r: [1, 2, 3], T: 48, val: 0, tot: 0 }, alto: 150 }, [
        ['Repartimos 48 dulces entre tres niños en razón 1, 2 y 3.', {}],
        ['En total son 1 más 2 más 3: seis partes iguales.', {}, '$1 + 2 + 3 = 6$'],
        ['Cada parte vale 48 entre 6: 8 dulces.', { val: 1 }, '$48 \\div 6 = 8$'],
        ['Ahora se entregan: 1 parte son 8, 2 partes son 16 y 3 partes son 24.', { tot: 1 }, '$8 + 16 + 24 = 48$'],
        ['No se divide 48 entre 3: a cada uno le toca según sus partes.', {}],
      ], 'Suma las partes, divide el total entre ellas y multiplica por las de cada uno.'),
      xpHaz('dibujo', 'Dos personas se reparten 84 horas de trabajo en razón 3 : 4. Arrastra el corte.', { dib: corte, v: { c: 72 }, metas: { c: 36 }, alto: 150, manijas: [{ k: 'c', min: 12, max: 72, paso: 4, en: v => [20 + v.c / 84 * 300, 82], de: x => (x - 20) / 300 * 84, r: 11 }],
        lee: v => `$\\tfrac{${v.c}}{${84 - v.c}} \\qquad 84 \\div 7 = 12$`, dice: v => `La primera hace ${v.c} y la otra ${84 - v.c}.` }, 'Son 7 partes de 12 horas: $3 \\cdot 12 = 36$ y $4 \\cdot 12 = 48$.')],
    ['Escalas',
      xpMira('dibujo', 'Tercera idea: una **escala** es una razón entre el mapa y la realidad.', { dib: mapa, v: { cm: 1, real: 0, esc: '50 000', txt: '' }, alto: 165 }, [
        ['Escala 1 : 50 000 quiere decir: 1 cm del mapa son 50 000 cm de verdad.', {}, '$1 : 50\\,000$'],
        ['50 000 cm son 500 m, porque cada metro tiene 100 cm.', { real: 1, txt: '50 000 cm = 500 m' }, '$50\\,000 \\div 100 = 500$'],
        ['Si en el mapa hay 6 cm, son 6 veces 500 m: 3 000 m.', { cm: 6, txt: '6 · 500 m = 3 000 m' }, '$6 \\cdot 500 = 3\\,000$'],
        ['Y 3 000 m son 3 km. Las dos medidas de la escala van en la misma unidad.', { txt: '3 km' }, '$3\\,000 \\text{ m} = 3 \\text{ km}$'],
      ], 'Escala 1 : N: lo real es N veces lo del mapa, en la misma unidad. Luego se cambia de unidad.'),
      xpHaz('dibujo', 'En un mapa 1 : 20 000, dos colegios están a 7 cm. Estira la barra hasta la distancia real.', { dib: regla, v: { km: 0.2 }, metas: { km: 1.4 }, alto: 165, manijas: [{ k: 'km', min: 0.1, max: 2.2, paso: 0.1, en: v => [40 + v.km * 125, 111], de: x => (x - 40) / 125, r: 11 }],
        lee: v => `$${N(v.km)} \\text{ km} = ${N(v.km * 1000)} \\text{ m} = ${N(v.km * 5)} \\cdot 200 \\text{ m}$`, dice: v => `Cada centímetro son 200 m: esta barra son ${N(v.km * 5)} cm del mapa.` }, '1 cm son 200 m: $7 \\cdot 200 = 1\\,400$ m, o sea 1.4 km.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una mezcla de 640 g lleva maní, almendras y pasas en razón 4 : 1 : 3. Pon los gramos de cada una.', {
        fondo: K => [4, 1, 3].map((g, i) => Array.from({ length: g }, (_, j) => K.r(30 + ([0, 4, 5][i] + j) * 35 + 1, 24, 33, 26, C[i])).join('')).join(''),
        slots: [{ x: 70, y: 100, w: 84, et: 'maní' }, { x: 170, y: 100, w: 84, et: 'almendras' }, { x: 270, y: 100, w: 84, et: 'pasas' }], fichas: ['80', '160', '240', '320', '213'], meta: ['320', '80', '240'], alto: 150, pista: 'Son 8 partes iguales. ¿Cuánto pesa cada una?' }, '8 partes de 80 g: $4 \\cdot 80 = 320$, $80$ y $3 \\cdot 80 = 240$.')],
  ], 'Razones que se agrandan por igual, repartos por partes y escalas que son una razón.');
}
;
//#archivo js/explora-pu-pr-2.js
// Preuniversitario · pu-pr-2 «Regla de tres simple y compuesta» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Directa: dos barras que crecen a la vez.
  const dir = (v, K) => {
    const ux = 270 / v.X, uy = 270 / v.Y, x = v.x, y = v.y ?? v.x * v.k;
    return K.t(30, 36, v.ex, 's tm', 'start') + K.r(30, 44, x * ux, 32, 'fa') + K.t(30 + x * ux + 8, 66, N(x), 'ta', 'start') + K.t(30, 112, v.ey, 's tm', 'start') + K.r(30, 120, y * uy, 32, 'fg') + K.t(30 + y * uy + (v.m ? 20 : 8), 142, v.oc ? '?' : N(y), 'tg', 'start');
  };
  // Inversa: rectángulo de área fija.
  const inv = (v, K) => {
    const ux = v.ux, uy = v.uy, w = v.a * ux, h = v.b * uy, y = 190, x = 60;
    let s = K.r(x, y - h, w, h, 'fa');
    for (let i = 1; i < Math.round(v.a); i++) s += K.l(x + i * ux, y, x + i * ux, y - h, 'lr');
    return s + K.l(x, y, 325, y, 'lm') + K.l(x, y, x, 20, 'lm') + K.t(x + w / 2, y + 17, `${N(v.a)} ${v.ea}`, 'ta') + K.t(x - 8, y - h / 2 + 5, N(v.b), 'tg', 'end') + K.t(x - 8, y - h / 2 + 20, v.eb, 's tm', 'end');
  };
  // Trabajo: filas = horas, columnas = personas o máquinas; cada cuadro, una hora de una.
  const tra = (v, K) => {
    const a = Math.round(v.a), b = Math.round(v.b), u = 30, x = 170 - a * u / 2 + 10, y = 26; let s = '';
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += K.r(x + i * u + 1, y + j * u + 1, u - 2, u - 2, 'fa') + K.f(v.val ?? 0, K.t(x + (i + 0.5) * u, y + (j + 0.5) * u + 4, v.c, 's'));
    return s + K.t(x + a * u / 2, 18, `${a} ${v.ea}`, 'ta') + K.t(x - 8, y + b * u / 2 + 5, `${b} h`, 'tg', 'end');
  };

  xpLec('pu-pr-2', [
    ['Directa: crecen a la vez',
      xpMira('dibujo', 'Empecemos por la idea: en una relación **directa**, las dos crecen igual.', { dib: dir, v: { X: 10, Y: 40, x: 2, k: 4, ex: 'cuadernos', ey: 'precio (miles)' }, alto: 170 }, [
        ['Dos cuadernos cuestan 8 mil pesos.', {}, '$8 \\div 2 = 4$'],
        ['Con el doble de cuadernos, el doble de precio: 4 cuadernos, 16 mil.', { x: 4 }, '$16 \\div 4 = 4$'],
        ['Con siete, 28 mil. El cociente no cambia: cada cuaderno vale 4 mil.', { x: 7 }, '$28 \\div 7 = 4$'],
        ['Por eso el camino más corto es buscar cuánto vale uno y multiplicar.', { x: 1 }, '$1 \\to 4$'],
        ['Nueve cuadernos: 9 por 4, son 36 mil.', { x: 9 }, '$9 \\cdot 4 = 36$'],
      ], 'Directa: el cociente no cambia. Halla cuánto vale **uno** y multiplica.'),
      xpHaz('dibujo', 'Cinco metros de tela cuestan 40 mil. Estira el precio hasta el de 8 metros.', { dib: dir, v: { X: 10, Y: 100, x: 8, y: 30, ex: 'metros de tela', ey: 'precio (miles)', m: 1 }, metas: { y: 64 }, alto: 170, manijas: [{ k: 'y', min: 4, max: 90, paso: 4, en: v => [30 + v.y * 2.7, 136], de: x => (x - 30) / 2.7, r: 11 }],
        lee: v => `$\\tfrac{40}{5} = 8 \\qquad \\tfrac{${v.y}}{8} = ${N(v.y / 8)}$`, dice: v => `A ese precio, cada metro saldría a ${N(v.y / 8)} mil.` }, 'Cada metro vale 8 mil: $8 \\cdot 8 = 64$ mil.')],
    ['Inversa: una sube, la otra baja',
      xpMira('dibujo', 'Segunda idea: en una relación **inversa**, lo que no cambia es el producto.', { dib: inv, v: { a: 6, b: 10, ux: 18, uy: 8, ea: 'obreros', eb: 'días' }, alto: 215 }, [
        ['Seis obreros terminan una obra en 10 días. El área es el trabajo: 60 jornadas.', {}, '$6 \\cdot 10 = 60$'],
        ['Si van menos obreros, 4, tienen que trabajar más días: 15. El trabajo es el mismo.', { a: 4, b: 15 }, '$4 \\cdot 15 = 60$'],
        ['Con 12 obreros bastan 5 días. El rectángulo se aplasta, pero ocupa lo mismo.', { a: 12, b: 5 }, '$12 \\cdot 5 = 60$'],
        ['Doble de obreros, mitad de días. Por eso se multiplica, no se divide.', {}, '$a \\cdot b = 60$'],
        ['Si la gente cambia a mitad de camino, reparte lo que falta: 24 jornadas entre 4 obreros son 6 días.', { a: 4, b: 6 }, '$24 \\div 4 = 6$'],
        ['Pregúntate siempre: si una crece, ¿la otra crece o baja? Eso decide qué cuenta hacer.', {}],
      ], 'Inversa: el producto no cambia. Si una se duplica, la otra queda a la mitad.'),
      xpHaz('dibujo', 'El pasto alcanza para 6 vacas durante 14 días. Son 7 vacas: baja los días hasta gastar lo mismo.', { dib: inv, v: { a: 7, b: 16, ux: 18, uy: 8.5, ea: 'vacas', eb: 'días' }, metas: { b: 12 }, alto: 215, manijas: [{ k: 'b', min: 2, max: 18, paso: 1, en: v => [123, 190 - v.b * 8.5], de: (x, y) => (190 - y) / 8.5, r: 11 }],
        lee: v => `$6 \\cdot 14 = 84 \\qquad 7 \\cdot ${v.b} = ${7 * v.b}$`, dice: v => `7 vacas por ${v.b} días son ${7 * v.b} raciones.` }, 'Son 84 raciones: $84 \\div 7 = 12$ días.')],
    ['Compuesta: cuenta el trabajo',
      xpMira('dibujo', 'Tercera idea: con **tres datos**, cuenta cuadritos de trabajo.', { dib: tra, v: { a: 2, b: 3, ea: 'sastres', c: '4', val: 0 }, alto: 190 }, [
        ['Dos sastres en 3 horas hacen 24 botones. ¿Cuántos hacen 4 sastres en 5 horas?', {}],
        ['Cada cuadro es un sastre trabajando una hora: hay 2 por 3, seis cuadros.', {}, '$2 \\cdot 3 = 6$'],
        ['Los seis cuadros dan 24 botones: cada cuadro hace 4.', { val: 1 }, '$24 \\div 6 = 4$'],
        ['Con 4 sastres y 5 horas hay 20 cuadros.', { a: 4, b: 5 }, '$4 \\cdot 5 = 20$'],
        ['Veinte cuadros de 4 botones: son 80.', {}, '$20 \\cdot 4 = 80$'],
      ], 'Compuesta: reduce a **uno solo en una hora** y luego multiplica por los cuadros que haya.'),
      xpHaz('dibujo', 'Dos hornos en 3 horas hacen 30 panes. Ajusta las horas para que 4 hornos hagan 100 panes.', { dib: tra, v: { a: 4, b: 1, ea: 'hornos', c: '5', val: 1 }, metas: { b: 5 }, alto: 250, manijas: [{ k: 'b', min: 1, max: 6, paso: 1, et: 'horas' }],
        lee: v => `$4 \\cdot ${v.b} \\cdot 5 = ${20 * v.b}$`, dice: v => `${4 * v.b} cuadros de 5 panes: ${20 * v.b}.` }, 'Un horno hace 5 panes por hora; 4 hornos, 20. Para 100 hacen falta 5 horas.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con 6 litros de pintura se cubren 48 m². Estira los litros hasta cubrir 80 m².', { dib: (v, K) => dir({ ...v, x: v.y * 8, ex: 'm² cubiertos', ey: 'litros' }, K), v: { X: 110, Y: 12, y: 2, m: 1 }, metas: { y: 10 }, alto: 170, manijas: [{ k: 'y', min: 1, max: 12, paso: 1, en: v => [30 + v.y * 22.5, 136], de: x => (x - 30) / 22.5, r: 11 }],
        lee: v => `$48 \\div 6 = 8 \\qquad ${v.y} \\cdot 8 = ${8 * v.y}$`, dice: v => `${v.y} ${v.y === 1 ? 'litro cubre' : 'litros cubren'} ${8 * v.y} m².` }, 'Es directa: cada litro cubre 8 m², y $80 \\div 8 = 10$ litros.')],
  ], 'Directa guarda el cociente, inversa guarda el producto, y en la compuesta se cuentan cuadros de trabajo.');
}
;
//#archivo js/explora-pu-pr-3.js
// Preuniversitario · pu-pr-3 «Velocidad y trabajo conjunto» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  const carro = (K, x, y, cls) => K.r(x - 15, y - 13, 30, 10, cls, 4) + K.r(x - 8, y - 20, 16, 9, cls, 3) + K.c(x - 8, y - 2, 4, 'fk') + K.c(x + 8, y - 2, 4, 'fk');
  // Dos móviles en una vía de D km: uno desde la izquierda (va, sale en t = ta) y otro (vb) desde la derecha o detrás.
  const via = (v, K) => {
    const X = k => 24 + k / v.D * 292, a = v.va * v.t, b = v.modo === 'caza' ? v.vent + v.vb * v.t : v.D - v.vb * v.t;
    let h = K.l(20, 100, 320, 100, 'lm') + K.l(X(0), 96, X(0), 104, 'lm') + K.l(X(v.D), 96, X(v.D), 104, 'lm') + K.t(X(v.D), 120, `${v.D} km`, 's tm', 'end') + K.t(X(0), 120, '0', 's tm');
    h += K.l(X(0), 96, X(a), 96, 'la gr') + carro(K, X(a), 94, 'fa') + K.t(Math.max(30, X(a)), 64, `${N(a)} km`, 'ta');
    if (v.vb) h += (v.modo === 'caza' ? K.l(X(0), 106, X(b), 106, 'lg gr') : K.l(X(v.D), 106, X(b), 106, 'lg gr')) + carro(K, X(b), 94, 'fg') + K.t(Math.min(300, X(b)), v.modo === 'caza' || Math.abs(X(a) - X(b)) < 70 ? 46 : 64, `${N(v.modo === 'caza' ? b : v.vb * v.t)} km`, 'tg');
    return h + K.t(170, 18, `${N(v.t)} h`, 'b');
  };
  const media = (v, K) => {
    const u = 300 / 260, w1 = 120 * u, w2 = 120 * u, f = v.f;
    return K.t(170, 22, 'ida: 120 km a 60 km/h', 'ta') + K.r(32, 32, w1 * Math.min(1, f), 26, 'fa') + K.f(f > 0.9 ? 1 : 0, K.t(32 + w1 + 10, 50, '2 h', 'ta', 'start')) + K.t(170, 88, 'regreso: 120 km a 40 km/h', 'tg') + K.r(32, 98, w2 * Math.min(1, v.g), 26, 'fg') + K.f(v.g > 0.9 ? 1 : 0, K.t(32 + w2 + 10, 116, '3 h', 'tg', 'start')) + K.f(v.tot, K.t(170, 152, '240 km en 5 h', 'b'));
  };
  // Tanque que se llena con dos llaves: en t horas, t/A y t/B.
  const tanque = (v, K) => {
    const H = 140, y = 175, a = Math.min(1, v.t / v.A), b = v.dos ? Math.min(1 - a, v.t / v.B) : 0;
    return K.r(115, y - H * a, 110, H * a, 'fa') + K.r(115, y - H * a - H * b, 110, H * b, 'fg') + K.r(115, y - H, 110, H, 'fn') + (v.marcas ? Array.from({ length: v.marcas - 1 }, (_, i) => K.l(225, y - H * (i + 1) / v.marcas, 233, y - H * (i + 1) / v.marcas, 'lm')).join('') : '')
      + K.t(105, y - H * a / 2 + 5, a > 0.04 ? v.ta ?? '' : '', 'ta', 'end') + K.t(242, y - H * a - H * b / 2 + 5, b > 0.04 ? v.tb ?? '' : '', 'tg', 'start') + K.t(170, 24, `${N(v.t)} h`, 'b');
  };

  xpLec('pu-pr-3', [
    ['Distancia, velocidad y tiempo',
      xpMira('dibujo', 'Empecemos por la idea: la velocidad dice **cuánto avanzas en cada hora**.', { dib: via, v: { D: 300, va: 60, vb: 0, t: 0, modo: 'x', vent: 0 }, alto: 135 }, [
        ['Un carro va a 60 km/h: cada hora avanza 60 km.', { t: 1 }, '$60 \\cdot 1 = 60$'],
        ['En 3 horas avanza 60 tres veces: 180 km. Distancia es velocidad por tiempo.', { t: 3 }, '$d = v \\cdot t = 180$'],
        ['Ahora otro carro sale al tiempo desde el otro extremo, a 40 km/h.', { t: 0, vb: 40 }],
        ['Cada hora se acercan 60 más 40: 100 km. Las velocidades se suman.', { t: 1 }, '$60 + 40 = 100$'],
        ['Los separan 300 km: se encuentran en 3 horas.', { t: 3 }, '$300 \\div 100 = 3$'],
        ['Y si uno sale 2 horas antes a 60 km/h, esa salida son 120 km de ventaja.', { t: 2, vb: 0 }, '$60 \\cdot 2 = 120$'],
      ], '$d = v \\cdot t$. Si dos se acercan, sus velocidades se suman; si uno persigue a otro, se restan.'),
      xpHaz('dibujo', 'Dos ciclistas salen al tiempo desde pueblos a 105 km, a 20 y a 15 km/h. Mueve el reloj hasta que se encuentren.', { dib: via, v: { D: 105, va: 20, vb: 15, t: 0.5, modo: 'x', vent: 0 }, metas: { t: 3 }, alto: 190, manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas', rot: v => N(v.t) }],
        lee: v => `$20 \\cdot ${N(v.t)} + 15 \\cdot ${N(v.t)} = ${N(35 * v.t)}$`, dice: v => (35 * v.t > 105 ? 'Ya se cruzaron: pasaron de largo.' : `Entre los dos llevan ${N(35 * v.t)} de 105 km.`) }, 'Se acercan 35 km cada hora: $105 \\div 35 = 3$ horas.')],
    ['Velocidad media: no es el promedio',
      xpMira('dibujo', 'Segunda idea: la velocidad **media** es toda la distancia entre todo el tiempo.', { dib: media, v: { f: 0, g: 0, tot: 0 }, alto: 165 }, [
        ['De ida, 120 km a 60 km/h: se gastan 2 horas.', { f: 1 }, '$120 \\div 60 = 2$'],
        ['De regreso, los mismos 120 km a 40 km/h: se gastan 3 horas.', { g: 1 }, '$120 \\div 40 = 3$'],
        ['En total, 240 km en 5 horas.', { tot: 1 }, '$\\tfrac{240}{5} = 48$'],
        ['La media es 48 km/h, no 50. Se pasa más tiempo yendo despacio, y eso pesa más.', {}, '$48 \\neq \\tfrac{60 + 40}{2}$'],
      ], 'Velocidad media = distancia total ÷ tiempo total. No se promedian las velocidades.'),
      xpHaz('fichas', 'Un bus hace 90 km a 90 km/h y otros 90 km a 45 km/h. Pon las horas de cada tramo y la velocidad media.', { slots: [{ x: 70, y: 70, w: 84, et: 'horas, tramo 1' }, { x: 170, y: 70, w: 84, et: 'horas, tramo 2' }, { x: 270, y: 70, w: 84, et: 'media (km/h)' }], fichas: ['1', '2', '3', '60', '67.5'], meta: ['1', '2', '60'], alto: 120, fondo: K => K.r(20, 14, 150, 22, 'fa') + K.r(170, 14, 150, 22, 'fg') + K.t(95, 30, '90 km', 's') + K.t(245, 30, '90 km', 's'), pista: 'La media es 180 km entre todas las horas.' }, '1 h y 2 h: $180 \\div 3 = 60$ km/h, y no 67.5.')],
    ['Trabajar juntos: se suman las rapideces',
      xpMira('dibujo', 'Tercera idea: juntos se suma lo que cada uno hace **en una hora**.', { dib: tanque, v: { t: 0, A: 4, B: 12, dos: 0, ta: '', tb: '' }, alto: 195 }, [
        ['Una llave llena el tanque en 4 horas. En una hora llena un cuarto.', { t: 1, ta: '1/4' }, '$\\tfrac14$'],
        ['Otra llave lo llena en 12 horas: en una hora, un doceavo.', { dos: 1, tb: '1/12' }, '$\\tfrac{1}{12}$'],
        ['Abiertas las dos, en una hora llenan un cuarto más un doceavo: la tercera parte.', {}, '$\\tfrac14 + \\tfrac{1}{12} = \\tfrac13$'],
        ['Entonces en 3 horas el tanque está lleno.', { t: 3, ta: '3/4', tb: '3/12' }, '$3 \\cdot \\tfrac13 = 1$'],
        ['Al revés también: si juntas llenan 1/3 por hora y una llena 1/4, la otra llena lo que falta.', {}, '$\\tfrac13 - \\tfrac14 = \\tfrac{1}{12}$'],
        ['No se promedian ni se suman las horas: juntas tardan menos que la más rápida sola.', {}, '$3 < 4$'],
      ], 'Suma lo que cada uno hace por hora. Juntos siempre tardan menos que el más rápido.'),
      xpHaz('dibujo', 'Una bomba llena un pozo en 5 h y otra en 20 h. Mueve el reloj hasta que juntas lo llenen justo.', { dib: tanque, v: { t: 1, A: 5, B: 20, dos: 1, marcas: 4 }, metas: { t: 4 }, alto: 245, manijas: [{ k: 't', min: 0, max: 8, paso: 1, et: 'horas' }],
        lee: v => `$\\tfrac{${v.t}}{5} + \\tfrac{${v.t}}{20} = \\tfrac{${5 * v.t}}{20}$`, dice: v => (v.t > 4 ? 'El pozo ya está lleno y se riega: menos horas.' : `Llevan ${5 * v.t} de 20 partes del pozo.`) }, '$\\tfrac15 + \\tfrac{1}{20} = \\tfrac{5}{20} = \\tfrac14$ por hora: 4 horas.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un camión le lleva 160 km a un carro. El camión va a 50 km/h y el carro a 90 km/h. ¿En cuántas horas lo alcanza?', { dib: via, v: { D: 480, va: 90, vb: 50, t: 0, modo: 'caza', vent: 160 }, metas: { t: 4 }, alto: 190, manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas', rot: v => N(v.t) }],
        lee: v => `$\\text{ventaja: } 160 - 40 \\cdot ${N(v.t)} = ${N(160 - 40 * v.t)}$`, dice: v => (v.t > 4 ? 'El carro ya lo pasó.' : `El carro descuenta 40 km cada hora: faltan ${N(160 - 40 * v.t)}.`) }, 'Cada hora descuenta $90 - 50 = 40$ km: $160 \\div 40 = 4$ horas.')],
  ], '$d = v \\cdot t$, velocidades que se suman o se restan, media como total entre total, y rapideces que se suman.');
}
;
//#archivo js/explora-pu-pr-4.js
// Preuniversitario · pu-pr-4 «Porcentajes» (Explora, escena «dibujo»: la doble barra). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Doble barra: abajo el porcentaje (0–100 a lo largo de v.L píxeles), arriba la cantidad (total v.T).
  const doble = (v, K) => {
    const L = v.L ?? 290, x = 25 + v.p / 100 * L, q = v.q ?? v.p * v.T / 100;
    return K.r(25, 56, L, 40, 'fc') + K.r(25, 56, x - 25, 40, 'fa') + [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(k => K.l(25 + k / 100 * L, 96, 25 + k / 100 * L, k % 50 ? 101 : 106, 'lm')).join('')
      + K.t(25, 121, '0 %', 's tm') + K.t(25 + L, 121, '100 %', 's tm') + (v.p > 12 && v.p < 86 ? K.t(x, 121, v.ocp ? '? %' : `${N(v.p)} %`, 'ta') : '') + K.t(25, 46, '0', 's tm') + (v.p < 86 ? K.t(25 + L, 46, v.ocT ? '?' : N(v.T), 's tm') : '') + K.t(x, 46, v.ocq ? '?' : N(q), 'tg');
  };

  xpLec('pu-pr-4', [
    ['El tanto por ciento de algo',
      xpMira('dibujo', 'Empecemos por la idea: una barra con **dos reglas**, la cantidad arriba y el porcentaje abajo.', { dib: doble, v: { p: 100, T: 60, L: 290 }, alto: 140 }, [
        ['La barra entera son 60 estudiantes: el 100 %.', {}, '$100\\,\\% = 60$'],
        ['La mitad es el 50 %: 30 estudiantes.', { p: 50 }, '$50\\,\\% = 30$'],
        ['El 10 % es la décima parte: 6. Es la pieza que más sirve.', { p: 10 }, '$10\\,\\% = 6$'],
        ['El 30 % son tres piezas del 10 %: 18.', { p: 30 }, '$3 \\cdot 6 = 18$'],
        ['Y el 35 % son 18 más media pieza, 3: son 21. Es igual a 0.35 por 60.', { p: 35 }, '$0.35 \\cdot 60 = 21$'],
      ], 'El p % de N es $\\tfrac{p}{100} \\cdot N$. A mano, ármalo con piezas del 10 %, del 5 % y del 1 %.'),
      xpHaz('dibujo', 'Un viaje es de 80 km y ya va el 65 %. Arrastra hasta los kilómetros recorridos.', { dib: (v, K) => doble({ ...v, p: v.q / 0.8 }, K), v: { q: 8, T: 80, L: 290 }, metas: { q: 52 }, alto: 140, manijas: [{ k: 'q', min: 0, max: 80, paso: 4, en: v => [25 + v.q / 80 * 290, 76], de: x => (x - 25) / 290 * 80, r: 11 }],
        lee: v => `$10\\,\\% = 8 \\qquad \\tfrac{${v.q}}{80} = ${N(v.q / 0.8)}\\,\\%$`, dice: v => `${v.q} km de 80 son el ${N(v.q / 0.8)} %.` }, 'Seis piezas de 8 son 48, y media pieza más, 4: 52 km.')],
    ['¿Qué porcentaje es?',
      xpMira('dibujo', 'Segunda idea: para saber **qué porcentaje** es, compara la parte con el total.', { dib: doble, v: { p: 40, T: 25, q: 10, ocp: 1, L: 290 }, alto: 140 }, [
        ['De 25 penaltis, un arquero tapó 10. ¿Qué porcentaje es?', {}],
        ['La fracción es 10 de 25, dos quintos.', {}, '$\\tfrac{10}{25} = \\tfrac25$'],
        ['Si 25 fueran 100, se multiplicaría por 4. Los 10 también: 40.', {}, '$\\tfrac{10}{25} = \\tfrac{40}{100}$'],
        ['Es el 40 %. La cuenta corta: parte entre total, por 100.', { ocp: 0 }, '$\\tfrac{10}{25} \\cdot 100 = 40$'],
        ['Cuidado: si divides 25 entre 10 sale 2.5. La parte va arriba y el total abajo.', {}, '$\\tfrac{\\text{parte}}{\\text{total}}$'],
      ], 'Qué porcentaje es A de B: $\\tfrac{A}{B} \\cdot 100$. El total siempre va abajo.'),
      xpHaz('dibujo', 'De 40 libros, 14 son novelas. Arrastra el porcentaje hasta que coincida con 14.', { dib: doble, v: { p: 10, T: 40, L: 290 }, metas: { p: 35 }, alto: 140, manijas: [{ k: 'p', min: 0, max: 100, paso: 5, en: v => [25 + v.p * 2.9, 76], de: x => (x - 25) / 2.9, r: 11 }],
        lee: v => `$${v.p}\\,\\% \\text{ de } 40 = ${N(v.p * 0.4)}$`, dice: v => `El ${v.p} % de 40 libros son ${N(v.p * 0.4)}.` }, '$\\tfrac{14}{40} \\cdot 100 = 35$: son el 35 %.')],
    ['Al revés: hallar el total',
      xpMira('dibujo', 'Tercera idea: si se conoce la parte, se **sube** hasta el 100 %.', { dib: doble, v: { p: 30, T: 70, q: 21, ocT: 1, L: 290 }, alto: 140 }, [
        ['El 30 % de una caja son 21 naranjas. ¿Cuántas hay en total?', {}],
        ['Bajamos a la pieza del 10 %: la tercera parte de 21, que es 7.', { p: 10, q: 7 }, '$21 \\div 3 = 7$'],
        ['Y subimos al 100 %: diez piezas de 7 son 70.', { p: 100, q: 70, ocT: 0 }, '$10 \\cdot 7 = 70$'],
        ['No se le saca el 30 % a 21: esa es la parte, no el total.', { p: 30, q: 21 }, '$\\tfrac{21}{0.30} = 70$'],
      ], 'Para volver al total: divide hasta el 10 % o el 1 % y sube al 100 %.'),
      xpHaz('dibujo', 'Veintisiete jugadores son el 45 % de un club. Estira el total hasta que el 45 % sean 27.', { dib: (v, K) => { const L = v.T * 3.4; return doble({ ...v, p: 45, L }, K); }, v: { T: 32 }, metas: { T: 60 }, alto: 140, manijas: [{ k: 'T', min: 20, max: 80, paso: 4, en: v => [25 + v.T * 3.4, 76], de: x => (x - 25) / 3.4, r: 11 }],
        lee: v => `$45\\,\\% \\text{ de } ${v.T} = ${N(0.45 * v.T)}$`, dice: v => `Si el club tuviera ${v.T}, el 45 % serían ${N(0.45 * v.T)}.` }, 'El 5 % son 3 jugadores; el 100 %, veinte veces eso: 60.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un colegio de 250 personas, el 40 % toma bus. De ellas, el 30 % vive fuera de la ciudad. Completa.', { slots: [{ x: 70, y: 72, w: 92, et: 'toman bus' }, { x: 170, y: 72, w: 92, et: 'viven afuera' }, { x: 270, y: 72, w: 92, et: '% del colegio' }], fichas: ['100', '75', '30', '12 %', '70 %'], meta: ['100', '30', '12 %'], alto: 122, fondo: K => K.r(25, 16, 290, 20, 'fc') + K.r(25, 16, 116, 20, 'fa') + K.r(25, 16, 35, 20, 'fg'), pista: 'El 30 % se saca de los que toman bus, no de los 250.' }, 'El 40 % de 250 son 100; el 30 % de esos 100 son 30, y 30 de 250 son el 12 %.')],
  ], 'La parte, el porcentaje y el total: tres preguntas sobre la misma barra de dos reglas.');
}
;
//#archivo js/explora-pu-pr-5.js
// Preuniversitario · pu-pr-5 «Aumentos, descuentos e IVA» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Barras: cada una con su valor y su rótulo; u píxeles por unidad.
  const bars = (v, K) => {
    const u = v.u ?? 2;
    const fila = (x, y, cls, tcls, et, o = 1) => K.f(o, K.r(20, y, x * u, 30, cls) + K.t(20 + x * u + (v.m ? 18 : 8), y + 20, N(x), tcls, 'start') + K.t(20, y - 6, et, 's tm', 'start'));
    return fila(v.a, 26, 'fa', 'ta', v.ea ?? 'antes') + fila(v.b, 88, 'fg', 'tg', v.eb ?? 'después', v.fb ?? 1) + (v.c != null ? fila(v.c, 150, 'ff', 'tf', v.ec ?? 'al final', v.fc ?? 1) : '');
  };

  xpLec('pu-pr-5', [
    ['Subir y bajar es multiplicar',
      xpMira('dibujo', 'Empecemos por la idea: un aumento o un descuento es **un solo factor**.', { dib: bars, v: { a: 100, b: 100, u: 1.9, fb: 1 }, alto: 135 }, [
        ['Algo vale 100: es el 100 %, o sea 1 vez el precio.', {}, '$100\\,\\% = 1$'],
        ['Sube un 20 %: ahora es el 120 %, que es multiplicar por 1.2.', { b: 120 }, '$100 \\cdot 1.2 = 120$'],
        ['Si baja un 20 %, queda el 80 %: multiplicar por 0.8.', { b: 80 }, '$100 \\cdot 0.8 = 80$'],
        ['Baja un 5 %: queda el 95 %, por 0.95.', { b: 95 }, '$100 \\cdot 0.95 = 95$'],
        ['Sube un 50 %: por 1.5. El factor es 1 más o menos el porcentaje.', { b: 150 }, '$100 \\cdot 1.5 = 150$'],
      ], 'Aumentar r % es multiplicar por $1 + \\tfrac{r}{100}$; descontar, por $1 - \\tfrac{r}{100}$.'),
      xpHaz('dibujo', 'Unos zapatos de 80 mil bajan un 35 %. Arrastra hasta el precio nuevo.', { dib: bars, v: { a: 80, b: 72, u: 3, m: 1 }, metas: { b: 52 }, alto: 135, manijas: [{ k: 'b', min: 8, max: 80, paso: 4, en: v => [20 + v.b * 3, 103], de: x => (x - 20) / 3, r: 10 }],
        lee: v => `$\\tfrac{${v.b}}{80} = ${N(v.b / 80)}$`, dice: v => `${v.b} es el ${N(v.b / 0.8)} % de 80: bajó un ${N(100 - v.b / 0.8)} %.` }, 'Queda el 65 %: $80 \\cdot 0.65 = 52$ mil.')],
    ['Uno tras otro',
      xpMira('dibujo', 'Segunda idea: los cambios seguidos **se multiplican**, no se suman.', { dib: bars, v: { a: 100, b: 100, c: 100, u: 1.9, fb: 0, fc: 0, eb: 'sube 50 %', ec: 'ahora vale' }, alto: 195 }, [
        ['Una acción vale 100 y sube un 50 %.', { fb: 1, b: 150 }, '$100 \\cdot 1.5 = 150$'],
        ['Después baja un 50 %. Pero ahora el 50 % es de 150, no de 100.', { fc: 1, c: 150 }, '$50\\,\\% \\text{ de } 150 = 75$'],
        ['Queda en 75: no volvió a 100. Se perdió una cuarta parte.', { c: 75, ec: 'baja 50 %' }, '$150 \\cdot 0.5 = 75$'],
        ['Juntos son un solo factor: 1.5 por 0.5, que da 0.75.', {}, '$1.5 \\cdot 0.5 = 0.75$'],
        ['Y el orden no importa: al revés también queda en 75.', { b: 50, eb: 'baja 50 %', ec: 'sube 50 %' }, '$0.5 \\cdot 1.5 = 0.75$'],
      ], 'Porcentajes sucesivos: multiplica los factores. Cada cambio se calcula sobre el valor nuevo.'),
      xpHaz('dibujo', 'Un arriendo de 100 sube 10 % y al otro año 20 %. ¿Cuánto subió en total? Estira la barra del final.', { dib: bars, v: { a: 100, b: 110, c: 112, u: 1.8, m: 1, eb: 'sube 10 %', ec: 'sube 20 % más' }, metas: { c: 132 }, alto: 195, manijas: [{ k: 'c', min: 100, max: 150, paso: 2, en: v => [20 + v.c * 1.8, 165], de: x => (x - 20) / 1.8, r: 10 }],
        lee: v => `$\\tfrac{${v.c}}{110} \\approx ${N(v.c / 110)} \\qquad \\text{en total } +${v.c - 100}\\,\\%$`, dice: v => `De 110 a ${v.c} subió ${N(v.c - 110)}. El 20 % de 110 es 22.` }, '$1.1 \\cdot 1.2 = 1.32$: subió 32 %, no 30 %.')],
    ['Devolverse: IVA y precio de antes',
      xpMira('dibujo', 'Tercera idea: para volver al precio de antes, se **divide** entre el factor.', { dib: bars, v: { a: 50, b: 50, u: 3.8, ea: 'sin IVA', eb: 'con IVA del 19 %', fb: 0 }, alto: 135 }, [
        ['Un libro vale 50 sin IVA. Con el 19 % de IVA se multiplica por 1.19.', { fb: 1, b: 59.5 }, '$50 \\cdot 1.19 = 59.5$'],
        ['Si solo conoces el precio con IVA, el camino de vuelta es dividir.', {}, '$59.5 \\div 1.19 = 50$'],
        ['Quitarle el 19 % a 59.5 no sirve: daría 48.2, porque el 19 % era de 50.', { a: 48.2 }, '$59.5 \\cdot 0.81 \\approx 48.2$'],
        ['Igual con un descuento: si algo quedó en 40 tras bajar 20 %, antes valía 40 entre 0.8.', { a: 50, b: 40, ea: 'antes', eb: 'con 20 % menos' }, '$40 \\div 0.8 = 50$'],
      ], 'Adelante se multiplica por el factor; atrás se divide. Nunca se quita el mismo porcentaje.'),
      xpHaz('dibujo', 'Con IVA del 19 %, un mueble vale 178.5 mil. Arrastra su precio sin IVA hasta que cuadre.', { dib: (v, K) => bars({ ...v, b: v.a * 1.19, ea: 'sin IVA', eb: 'con IVA del 19 %' }, K), v: { a: 110, u: 1.1, m: 1 }, metas: { a: 150 }, alto: 135, manijas: [{ k: 'a', min: 100, max: 200, paso: 10, en: v => [20 + v.a * 1.1, 41], de: x => (x - 20) / 1.1, r: 10 }],
        lee: v => `$${v.a} \\cdot 1.19 = ${N(v.a * 1.19)}$`, dice: v => `Sin IVA ${v.a}; con IVA ${N(v.a * 1.19)}. Debe dar 178.5.` }, '$178.5 \\div 1.19 = 150$ mil.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con un descuento del 25 %, un celular quedó en 450 mil. Arrastra el precio de antes hasta que cuadre.', { dib: (v, K) => bars({ ...v, b: v.a * 0.75, ea: 'antes', eb: 'con 25 % menos' }, K), v: { a: 450, u: 0.36, m: 1 }, metas: { a: 600 }, alto: 135, manijas: [{ k: 'a', min: 400, max: 800, paso: 25, en: v => [20 + v.a * 0.36, 41], de: x => (x - 20) / 0.36, r: 10 }],
        lee: v => `$${v.a} \\cdot 0.75 = ${N(v.a * 0.75)}$`, dice: v => `Si antes valía ${v.a}, ahora valdría ${N(v.a * 0.75)}.` }, '450 son el 75 %: $450 \\div 0.75 = 600$ mil.')],
  ], 'Un factor por cada cambio, los factores se multiplican, y para devolverse se divide.');
}
;
//#archivo js/explora-pu-co-1.js
// Preuniversitario · pu-co-1 «Principio multiplicativo y árboles» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Árbol de dos niveles: a ramas y, en cada una, b.
  const arbol = (v, K) => {
    const a = v.A, b = Math.round(v.b), y0 = 24, H = 170, cls = ['fa', 'fg', 'ff', 'fo']; let h = K.c(34, 110, 6, 'fk');
    for (let i = 0; i < a; i++) {
      const y = y0 + (i + 0.5) * H / a;
      h += K.f(v.n1, K.l(34, 110, 96, y, 'lm') + K.r(96, y - 12, 62, 24, cls[i], 8) + K.t(127, y + 5, v.e1[i], 's'));
      for (let j = 0; j < b; j++) { const yy = y + (j - (b - 1) / 2) * (H / a / b); h += K.f(v.n2, K.l(158, y, 218, yy, 'lm') + K.r(218, yy - 11, 84, 22, cls[i], 8) + K.t(260, yy + 4, v.e2[j], 's')); }
    }
    return h + K.f(v.n2, K.t(322, 114, a * b, 'b ta'));
  };
  const casa = (xs, y, et) => xs.map((x, i) => ({ x, y, w: 64, et: et[i] }));
  // Cuadrícula a × n: cada casilla, una combinación.
  const cuad = (v, K) => {
    const n = Math.round(v.n), u = Math.min(30, 240 / Math.max(n, 1)); let h = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < n; j++) h += K.r(70 + j * u + 1, 30 + i * 30 + 1, u - 2, 28, ['fa', 'fg', 'ff', 'fo'][i]);
    return h + ['coco', 'mora', 'uva', 'café'].map((t, i) => K.t(60, 50 + i * 30, t, 's', 'end')).join('') + K.t(70 + n * u / 2, 22, `${n} ${n === 1 ? 'salsa' : 'salsas'}`, 'tg');
  };

  // Dos casillas y las cifras que caben en cada una.
  const vCasillas = (v, K) => {
    let h = K.t(170, 20, '¿cuántos números de 2 cifras distintas?', 's');
    const filaC = (y, f, quita, tono) => Array.from({ length: 10 }, (_, d) => {
      const x = 35 + d * 30, no = quita(d);
      return VV.bola(x, y, 12, f > 0.5 && !no ? tono : 'fc', d) + K.f(f * (no ? 1 : 0), K.l(x - 9, y + 9, x + 9, y - 9, 'lf gr'));
    }).join('');
    h += K.t(18, 48, 'decenas: sin el 0', 's ta', 'start') + filaC(72, v.d, d => d === 0, 'fa');
    h += K.f(v.u, `<circle class="xl lg gr" cx="155" cy="72" r="16"/>`);   // la que se usó de ejemplo
      h += K.f(v.u, K.t(18, 112, 'unidades: sin la cifra ya usada', 's tg', 'start') + filaC(136, v.u, d => d === 4, 'fg'));
    const caja = (x, val, t) => K.r(x - 34, 162, 68, 40, t, 10) + K.t(x, 188, val, 'b');
    h += caja(116, v.d > 0.5 ? '9' : '?', 'fa') + caja(224, v.u > 0.5 ? '9' : '?', 'fg') + K.t(170, 189, '×', 'b');
    return h + K.f(v.m, K.t(170, 228, '9 · 9 = 81 números', 'b ta'));
  };
  xpLec('pu-co-1', [
    ['El árbol de opciones',
      xpMira('dibujo', 'Empecemos por la idea: cada decisión **abre ramas**.', { dib: arbol, v: { A: 3, b: 2, n1: 0, n2: 0, e1: ['trigo', 'maíz', 'avena'], e2: ['queso', 'huevo'] }, alto: 215 }, [
        ['Vas a pedir un sánduche. Primero eliges el pan.', {}],
        ['Hay tres panes: tres ramas.', { n1: 1 }, '$3$'],
        ['Luego el relleno: queso o huevo. Cada pan se abre en dos.', { n2: 1 }],
        ['Cuenta las puntas: tres panes con dos rellenos cada uno, seis sánduches.', {}, '$3 \\cdot 2 = 6$'],
        ['No hace falta dibujarlo siempre: si se elige esto **y** aquello, se multiplica.', {}, '$m \\cdot n$'],
      ], 'Si una decisión tiene m opciones y la otra n, juntas tienen $m \\cdot n$.'),
      xpHaz('dibujo', 'Una heladería tiene 4 sabores. ¿Cuántas salsas debe haber para que existan 20 helados de un sabor con una salsa?', { dib: cuad, v: { n: 1 }, metas: { n: 5 }, alto: 225, manijas: [{ k: 'n', min: 1, max: 8, paso: 1, et: 'salsas' }],
        lee: v => `$4 \\cdot ${v.n} = ${4 * v.n}$`, dice: v => `Cada casilla es un helado: van ${4 * v.n}.` }, '$4 \\cdot 5 = 20$: con cinco salsas.')],
    ['¿Se suma o se multiplica?',
      xpMira('dibujo', 'Segunda idea: «**y**» multiplica; «**o**» suma.', { dib: (v, K) => {
        const p = (x, y, n, cls) => Array.from({ length: n }, (_, i) => K.c(x + i * 30, y, 11, cls)).join('');
        if (v.m < 0.5) return K.t(40, 40, 'novelas', 's tm', 'start') + p(50, 66, 4, 'fa') + K.t(40, 112, 'cuentos', 's tm', 'start') + p(50, 138, 3, 'fg') + K.f(v.f, K.t(220, 106, '4 + 3 = 7', 'b ta'));
        let h = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) h += K.c(60 + i * 52, 50 + j * 42, 11, 'fa') + K.c(78 + i * 52, 50 + j * 42, 11, 'fg');
        return h + K.f(v.f, K.t(290, 98, '4 · 3 = 12', 'ta'));
      }, v: { m: 0, f: 0 }, alto: 175 }, [
        ['En un estante hay 4 novelas y 3 libros de cuentos.', {}],
        ['Si te llevas **uno**, novela o cuento, hay 4 más 3: siete maneras.', { f: 1 }, '$4 + 3 = 7$'],
        ['Si te llevas una novela **y** un libro de cuentos, cada novela va con cada uno de los 3.', { m: 1, f: 0 }],
        ['Son 4 por 3: doce parejas.', { f: 1 }, '$4 \\cdot 3 = 12$'],
        ['Pregúntate: ¿hago las dos cosas, o solo una de ellas?', {}],
      ], 'Una cosa **o** la otra: se suma. Una cosa **y** después la otra: se multiplica.'),
      xpHaz('fichas', 'Lleva cada situación a su cuenta. Hay 5 camisetas, 3 gorras y 2 lápices.', { slots: [{ x: 88, y: 72, w: 156, h: 100, n: 3, et: 'se suma', ey: -56 }, { x: 252, y: 72, w: 156, h: 100, n: 3, et: 'se multiplica', ey: -56 }], fichas: ['gorra o lápiz', 'gorra y lápiz', 'una sola cosa', 'de cada una'], meta: [['gorra o lápiz', 'una sola cosa'], ['gorra y lápiz', 'de cada una']], alto: 126, pista: '¿Se hacen las dos cosas o solo una?' }, 'Elegir una sola: $3 + 2$ o $5 + 3 + 2$. Elegir de cada una: $3 \\cdot 2$ o $5 \\cdot 3 \\cdot 2$.')],
    ['Casilla por casilla',
      xpMira('dibujo', 'Tercera idea: dibuja **casillas** y escribe en cada una cuántas opciones quedan.', { dib: vCasillas, v: { d: 0, u: 0, m: 0 }, alto: 236 }, [
        ['¿Cuántos números de dos cifras distintas hay? Dos casillas: decenas y unidades.', {}],
        ['Se empieza por la casilla más exigente: las decenas no pueden ser 0. Quedan 9 opciones.', { d: 1 }],
        ['Para las unidades sí sirve el 0, pero no la cifra ya usada: 10 menos 1 son 9.', { u: 1 }],
        ['Se multiplican: 9 por 9, ochenta y un números.', { m: 1 }, '$9 \\cdot 9 = 81$'],
      ], 'Una casilla por decisión, primero la más exigente, y se multiplican.'),
      xpHaz('fichas', 'Una clave lleva dos vocales distintas y después un dígito. Pon cuántas opciones hay en cada casilla y el total.', { slots: casa([46, 126, 206], 60, ['vocal 1', 'vocal 2', 'dígito']).concat([{ x: 296, y: 60, w: 72, et: 'total' }]), fichas: ['5', '4', '10', '200', '250', '9'], meta: ['5', '4', '10', '200'], alto: 106, fondo: K => K.t(86, 65, '·', 'b') + K.t(166, 65, '·', 'b') + K.t(248, 65, '=', 'b'), pista: 'La segunda vocal no puede ser la primera. Los dígitos van del 0 al 9.' }, '$5 \\cdot 4 \\cdot 10 = 200$ claves.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una bandera de 3 franjas se pinta con 4 colores. Franjas vecinas no llevan el mismo color. Cuenta de arriba abajo: ¿cuántas banderas hay?', { slots: [40, 92, 144].map((y, i) => ({ x: 120, y, w: 150, h: 42, et: ['franja 1', 'franja 2', 'franja 3'][i], ex: 112, ey: 5 })).concat([{ x: 120, y: 206, w: 110, et: 'banderas', ex: 96, ey: 5 }]), fichas: ['4', '3', '3', '2', '36', '24', '64'], meta: ['4', '3', '3', '36'], alto: 236, pista: 'La tercera solo debe ser distinta de la segunda: puede repetir el color de la primera.' }, '$4 \\cdot 3 \\cdot 3 = 36$: la tercera solo cuida a su vecina.')],
  ], 'Árboles, «y» que multiplica, «o» que suma, y una casilla por cada decisión.');
}
;
//#archivo js/explora-pu-co-2.js
// Preuniversitario · pu-co-2 «Permutaciones» (Explora). Los ejemplos no son los de los ejercicios.
{
  const fila = (n, y, w = 54) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * (w + 10), y, w }));
  const FAC = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
  // n puestos con las opciones que quedan en cada uno.
  const puestos = (v, K) => {
    const n = Math.round(v.n), w = Math.min(50, 290 / n); let h = '';
    for (let i = 0; i < n; i++) h += K.r(170 + (i - n / 2) * w + 2, 50, w - 4, 46, 'fa', 8) + K.t(170 + (i - n / 2 + 0.5) * w, 80, n - i, 'b ta');
    return h + K.t(170, 32, `${n} personas, ${n} puestos`, 'tm');
  };

  // Cuadros que se cuelgan: cada puesto gasta una opción.
  const vCuadros = (v, K) => {
    const X = i => 74 + i * 64, orden = { C: 0, A: 1, D: 2, B: 3 }, forma = { A: (x, y) => K.c(x, y, 9, 'fa'), B: (x, y) => K.r(x - 9, y - 9, 18, 18, 'fg', 3), C: (x, y) => K.p([[x - 11, y + 9], [x, y - 11], [x + 11, y + 9]], 'ff'), D: (x, y) => K.p([[x, y - 12], [x + 12, y], [x, y + 12], [x - 12, y]], 'fo') };
    let h = [0, 1, 2, 3].map(i => `<rect class="xf fn d" x="${X(i) - 27}" y="106" width="54" height="62" rx="8"/>`).join('');
    Object.keys(orden).forEach((n, k) => {
      const j = orden[n], p = Math.max(0, Math.min(1, v.n - j)), x = K.lerp(X('ABCD'.indexOf(n)), X(j), p), y = K.lerp(44, 137, p);
      h += K.r(x - 26, y - 29, 52, 58, 'fc', 6) + forma[n](x, y - 6) + K.t(x, y + 22, n, 's');
    });
    h += [0, 1, 2, 3].map(j => K.f(v.n - j, K.t(X(j), 192, 4 - j, 'b ta'))).join('') + K.f(v.n - 1, [0, 1, 2].map(j => K.f(v.n - j - 1, K.t(X(j) + 32, 192, '·', 'b tm'))).join(''));
    return h + K.f(v.f, K.t(170, 222, '4! = 4 · 3 · 2 · 1 = 24', 'b ta'));
  };
  const vCargos = (v, K) => {
    const N = ['Ana', 'Beto', 'Ciro', 'Dora', 'Eva', 'Fito'], B = i => [34 + i * 54.4, 46], P = [[90, 130], [170, 130], [250, 130]];
    let h = P.map(([x], i) => `<rect class="xf fn d" x="${x - 32}" y="96" width="64" height="62" rx="10"/>` + K.t(x, 176, ['capitán', 'portero', 'árbitro'][i], 's tm')).join('');
    N.forEach((n, k) => {
      const j = { Dora: 0, Ana: 1, Fito: 2 }[n], p = j === undefined ? 0 : Math.max(0, Math.min(1, v.n - j)), q = j === 0 || j === 1 ? v.s : 0;
      const destino = j === undefined ? B(k) : P[j === 0 ? 0 : 1], to = j === undefined ? B(k) : P[j];
      const x = K.lerp(B(k)[0], K.lerp(to[0], j === 0 ? P[1][0] : P[0][0], q), p), y = K.lerp(B(k)[1], to[1] - q * (j === 0 ? 20 : -14) * Math.sin(Math.PI * q), p);
      h += VV.persona(x, y, n, j === undefined ? 'fc' : ['fa', 'fg', 'ff'][j]);
    });
    h += [0, 1, 2].map(j => K.f(v.n - j, K.t(P[j][0], 200, 6 - j, 'b ta'))).join('') + K.t(130, 200, v.n > 1.5 ? '·' : '', 'b tm') + K.t(210, 200, v.n > 2.5 ? '·' : '', 'b tm');
    return h + K.f(v.f, K.t(170, 226, '6 · 5 · 4 = 120', 'b ta')) + K.f(v.s, K.t(170, 18, 'cambiar cargos: otro reparto', 's tg'));
  };
  // Dos letras iguales: al cambiarlas la palabra se ve igual.
  const vIguales = (v, K) => {
    const X = [106, 170, 234], ficha = (x, y, s, t) => K.r(x - 24, y - 24, 48, 48, t, 10) + K.t(x, y + 7, s, 'b');
    const a = v.q, x1 = K.lerp(X[0], X[2], a), x2 = K.lerp(X[2], X[0], a), alza = 36 * Math.sin(Math.PI * a), solo = v.sub < 0.5;
    let h = K.f(1 - v.pal, `<path class="xl lg d xv-fluye" d="M${X[0]} 106 Q${X[1]} 152 ${X[2]} 106"/>`) + ficha(X[1], 78, 'L', 'fg') + ficha(x1, 78 - alza, solo ? 'A₁' : 'A', 'fa') + ficha(x2, 78 + alza * 0.5, solo ? 'A₂' : 'A', solo ? 'ff' : 'fa');
    h += K.f(1 - v.pal, K.t(170, 22, v.sub > 0.5 ? '6 ÷ 2' : '3! = 6 órdenes', 'b ta') + K.f(a * (1 - v.sub), K.t(170, 160, 'se ve la misma palabra', 's tg')));
    ['ALA', 'AAL', 'LAA'].forEach((w, i) => { h += K.f(v.pal, VV.chip(80 + i * 90, 150, w, 'fa')); });
    return h + K.f(v.pal, K.t(170, 28, '3! ÷ 2! = 3 palabras', 'b ta'));
  };
  // Los que van juntos se atan: primero se ordenan los paquetes, luego lo de adentro.
  const vAtados = (v, K) => {
    const X = i => 74 + i * 64, ficha = (x, y, s, t) => K.r(x - 25, y - 25, 50, 50, t, 10) + K.t(x, y + 7, s, 'b');
    const arco = 30 * Math.sin(Math.PI * v.s), m = K.lerp(X(0), X(1), v.s), n = K.lerp(X(1), X(0), v.s);
    let h = K.f(v.b, `<rect class="xf fn" x="${X(0) - 31}" y="56" width="126" height="68" rx="16" style="stroke:var(--gold)"/>` + K.pl([[X(0), 122], [X(0), 132], [X(1), 132], [X(1), 122]], 'lg gr') + K.t(X(0) + 32, 148, 'paquete', 's tg'));
    h += ficha(m, 90 - arco, 'M', 'fg') + ficha(n, 90 + arco, 'N', 'fg') + ficha(X(2), 90, 'P', 'fa') + ficha(X(3), 90, 'Q', 'fa');
    const t = ['4 fichas, M y N pegadas', 'se ordenan 3 cosas: 3! = 6', 'adentro hay 2 órdenes: 3! · 2!', '6 · 2 = 12'][Math.round(v.e)];
    h += K.t(170, 28, t, 'b ta');
    for (let i = 0; i < 12; i++) h += K.f(v.e - 2, VV.chip(40 + (i % 6) * 52, 172 + Math.floor(i / 6) * 32, ['MNPQ', 'MNQP', 'PMNQ', 'QMNP', 'PQMN', 'QPMN', 'NMPQ', 'NMQP', 'PNMQ', 'QNMP', 'PQNM', 'QPNM'][i], i < 6 ? 'fc' : 'fg'));
    return h;
  };
  xpLec('pu-co-2', [
    ['Ordenar a todos',
      xpMira('dibujo', 'Empecemos por la idea: al ordenar, cada puesto **gasta** una opción.', { dib: vCuadros, v: { n: 0, f: 0 }, alto: 236 }, [
        ['Cuatro cuadros distintos en una pared. ¿De cuántas maneras se cuelgan en fila?', {}],
        ['Para el primer puesto hay 4 opciones. Ponemos uno.', { n: 1 }],
        ['Para el segundo ya solo quedan 3.', { n: 2 }],
        ['Luego 2, y al final 1.', { n: 4 }],
        ['Se multiplican: 24 órdenes. Se escribe 4! y se lee «cuatro factorial».', { f: 1 }, '$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$'],
      ], 'Ordenar n cosas distintas: $n! = n \\cdot (n-1) \\cdots 2 \\cdot 1$ maneras.'),
      xpHaz('dibujo', 'Un grupo de amigos puede hacer fila de 5 040 maneras. Arrastra hasta descubrir cuántos son.', { dib: puestos, v: { n: 2 }, metas: { n: 7 }, alto: 170, manijas: [{ k: 'n', min: 2, max: 8, paso: 1, et: 'amigos' }],
        lee: v => `$${v.n}! = ${FAC[v.n]}$`, dice: v => `Con ${v.n} amigos hay ${FAC[v.n]} filas distintas.` }, '$7! = 5\\,040$: son siete.')],
    ['Solo algunos puestos',
      xpMira('dibujo', 'Segunda idea: si solo hay **algunos puestos**, se deja de multiplicar antes.', { dib: vCargos, v: { n: 0, s: 0, f: 0 }, alto: 236 }, [
        ['Seis amigos, y en la mesa hay tres cargos: capitán, portero y árbitro.', {}],
        ['Para capitán hay 6 opciones.', { n: 1 }],
        ['Portero: quedan 5. Árbitro: quedan 4.', { n: 3 }],
        ['Y ahí se para: no hay más puestos. Son 120 repartos.', { f: 1 }, '$6 \\cdot 5 \\cdot 4 = 120$'],
        ['Aquí el orden importa: Ana de portera y Dora de capitana no es lo mismo que al revés.', { s: 1 }],
      ], 'Con k puestos se multiplican k números que bajan de uno en uno desde n.'),
      xpHaz('fichas', 'De 7 candidatos se elige presidente y secretario. Pon las opciones de cada cargo y el total.', { slots: [{ x: 70, y: 56, w: 76, et: 'presidente' }, { x: 166, y: 56, w: 76, et: 'secretario' }, { x: 270, y: 56, w: 80, et: 'total' }], fichas: ['7', '6', '42', '49', '21', '2'], meta: ['7', '6', '42'], alto: 104, fondo: K => K.t(118, 61, '·', 'b') + K.t(218, 61, '=', 'b'), pista: 'Quien es presidente no puede ser también secretario.' }, '$7 \\cdot 6 = 42$.')],
    ['Letras repetidas',
      xpMira('dibujo', 'Tercera idea: si hay cosas **iguales**, algunos órdenes se ven idénticos.', { dib: vIguales, v: { q: 0, sub: 0, pal: 0 }, alto: 172 }, [
        ['Las letras de ALA. Si las dos A fueran distintas, habría 3! = 6 órdenes.', {}],
        ['Pero al cambiar una A por la otra, la palabra se ve igual.', { q: 1 }],
        ['Cada palabra se contó 2 veces: una por cada orden de las dos A.', { q: 0, sub: 1 }],
        ['Entonces se divide entre 2!: quedan 3 palabras. ALA, AAL y LAA.', { pal: 1 }, '$\\tfrac{3!}{2!} = 3$'],
      ], 'Con repetidas: el factorial del total entre el factorial de cada grupo de iguales.'),
      xpHaz('fichas', '¿Cuántos órdenes distintos tienen las letras de TACTO? Completa la cuenta.', { slots: [{ x: 66, y: 60, w: 80, et: '5!' }, { x: 170, y: 60, w: 80, et: '2!' }, { x: 276, y: 60, w: 80, et: 'órdenes' }], fichas: ['120', '2', '60', '24', '4', '30'], meta: ['120', '2', '60'], alto: 108, fondo: K => K.t(118, 65, '÷', 'b') + K.t(223, 65, '=', 'b'), pista: 'Son cinco letras y solo la T se repite, dos veces.' }, '$\\tfrac{5!}{2!} = \\tfrac{120}{2} = 60$.')],
    ['Los que van juntos',
      xpMira('dibujo', 'Cuarta idea: los que van **juntos** se atan y cuentan como uno.', { dib: vAtados, v: { b: 0, s: 0, e: 0 }, alto: 222 }, [
        ['Cuatro fichas en fila, con una condición: M y N van pegadas.', {}],
        ['Las atamos en un paquete. Ahora se ordenan 3 cosas: el paquete, P y Q.', { b: 1, e: 1 }],
        ['Pero dentro del paquete también hay orden: M-N o N-M, 2 maneras.', { s: 1, e: 2 }],
        ['En total, 6 por 2: doce.', { e: 3 }, '$3! \\cdot 2! = 12$'],
      ], 'Ata a los que van juntos, ordena los paquetes y multiplica por los órdenes de adentro.'),
      xpHaz('fichas', 'Cinco libros en fila, y tres son de una saga que va junta. Completa: paquetes, orden adentro y total.', { slots: [{ x: 66, y: 60, w: 80, et: 'paquetes' }, { x: 170, y: 60, w: 80, et: 'adentro' }, { x: 276, y: 60, w: 80, et: 'total' }], fichas: ['6', '6', '36', '120', '24', '12'], meta: ['6', '6', '36'], alto: 108, fondo: K => K.t(118, 65, '·', 'b') + K.t(223, 65, '=', 'b'), pista: 'La saga es un paquete: con los otros dos libros son 3 cosas. Adentro hay 3 tomos.' }, '$3! \\cdot 3! = 6 \\cdot 6 = 36$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Con 1, 3, 4, 6 y 7, sin repetir, se forman números de 3 cifras que terminen en impar. Llena las casillas en orden y el total.', { slots: [{ x: 50, y: 60, w: 70, et: 'última' }, { x: 134, y: 60, w: 70, et: 'primera' }, { x: 218, y: 60, w: 70, et: 'del medio' }, { x: 300, y: 60, w: 70, et: 'total' }], fichas: ['3', '4', '3', '36', '60', '5', '2'], meta: ['3', '4', '3', '36'], alto: 108, fondo: K => K.t(92, 65, '·', 'b') + K.t(176, 65, '·', 'b') + K.t(259, 65, '=', 'b'), pista: 'La última es la exigente: solo 1, 3 o 7.' }, '$3 \\cdot 4 \\cdot 3 = 36$: primero la casilla exigente.')],
  ], 'Factorial, puestos que se agotan, repetidas que se dividen y paquetes que van juntos.');
}
;
//#archivo js/explora-pu-co-3.js
// Preuniversitario · pu-co-3 «Combinaciones» (Explora). Los ejemplos no son los de los ejercicios.
{
  const L = 'ABCDEF', par = n => ({ f: n, c: n, filas: [...L].slice(0, n), cols: [...L].slice(0, n), izq: 30, cw: 46, ch: 36, celda: (i, r, c) => (r === c ? '' : L[r] + L[c]), hueco: (i, r, c) => r === c });
  // Las seis ordenaciones de un mismo grupo de tres.
  const seis = (v, K) => {
    const P = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']; let h = '';
    P.forEach((t, i) => { const c = i % 3, r = Math.floor(i / 3), x = K.lerp(62 + c * 108, 170, v.j), y = K.lerp(56 + r * 54, 84, v.j); h += K.f(1 - v.j * 0.6, K.r(x - 42, y - 18, 84, 36, 'fa', 9)) + K.f(1 - v.j, K.t(x, y + 6, t, 'b')); });
    return h + K.f(v.j, K.t(170, 90, '{A, B, C}', 'b ta')) + K.f(v.f, K.t(170, 152, v.p, 'b'));
  };
  const dej = (v, K) => {
    let h = ''; for (let i = 0; i < 9; i++) { const e = i < Math.round(v.k); h += K.c(34 + i * 34, 70, 14, e ? 'fA' : 'fc') + K.t(34 + i * 34, 75, 'ABCDEFGHI'[i], e ? 'tc' : 'tm'); }
    return h + K.t(170, 26, v.p, 'ta') + K.f(v.f, K.t(170, 122, 'los que van se eligen · los que no, también', 's tm'));
  };

  // Seis órdenes de los mismos tres son un solo grupo.
  const vTrios = (v, K) => {
    const O = [76, 108], N = 'ABCDEFG', P = i => K.at(...O, 56, 90 - i * 360 / 7), c = x => Math.max(0, Math.min(1, x));
    let h = K.f(c(v.t), K.p([P(0), P(1), P(2)], 'fa')) + [...N].map((n, i) => VV.nodo(...P(i), 14, n, i < 3 && v.t > 0.5 ? 'fg' : 'fc')).join('');
    ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((w, i) => {
      const x = K.lerp(200 + (i % 2) * 70, 235, v.u), y = K.lerp(60 + Math.floor(i / 2) * 36, 96, v.u);
      h += K.f(v.t * (i && v.u > 0.95 ? 0 : 1), VV.chip(x, y, v.u > 0.95 ? '{A, B, C}' : w, v.u > 0.5 ? 'fg' : 'fa'));
    });
    h += K.f(1 - c(v.t), K.t(235, 90, 'con orden:', 's tm') + K.t(235, 120, '7 · 6 · 5 = 210', 'b ta')) + K.f(c(v.t) * (1 - v.u), K.t(235, 28, 'los mismos tres', 's tg'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 200, '210 ÷ 6 = 35 grupos', 'b ta'));
    return h + K.f(c(v.e - 3), K.t(170, 192, '(7·6·5) / (3·2·1) = 35', 'b tg') + K.t(170, 216, 'tantos factores como elegidos', 's tm'));
  };
  xpLec('pu-co-3', [
    ['El orden no importa',
      xpMira('rejilla', 'Empecemos por la idea: una pareja es la misma **se diga como se diga**.', par(4), [
        ['Cuatro amigos, A, B, C y D. Se eligen dos. La fila es el primero; la columna, el segundo.', {}],
        ['Hay 4 por 3: doce casillas. Pero AB y BA son la misma pareja.', { luz: [1, 4] }, '$4 \\cdot 3 = 12$'],
        ['Tachamos las repetidas: las de abajo de la diagonal.', { x: [4, 8, 9, 12, 13, 14] }],
        ['Quedan la mitad: seis parejas. Se dividió entre 2 porque dos personas se ordenan de 2 maneras.', { on: [1, 2, 3, 6, 7, 11] }, '$\\tfrac{4 \\cdot 3}{2} = 6$'],
      ], 'Si el orden no importa, es una combinación: se cuentan los órdenes y se quitan los repetidos.'),
      xpHaz('rejilla', 'Seis frutas, A a F: un jugo lleva dos, pero A y B no se mezclan. Marca cada pareja una sola vez.', { ...par(6), cw: 42, ch: 32, hueco: (i, r, c) => r === c || r + c === 1, cumple: c => { for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (i + j > 1 && c[i * 6 + j] + c[j * 6 + i] !== 1) return false; return true; }, sol: [2, 3, 4, 5, 8, 9, 10, 11, 15, 16, 17, 22, 23, 29],
        lee: c => `$${c.filter(x => x).length} \\text{ marcadas}$`, dice: c => { for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (c[i * 6 + j] + c[j * 6 + i] > 1) return `${L[i]}${L[j]} y ${L[j]}${L[i]} son el mismo jugo: deja una.`; return 'Cada pareja, una sola vez. Puedes arrastrar.'; } }, '$\\tfrac{6 \\cdot 5}{2} - 1 = 14$ jugos: se quita el de A con B.')],
    ['Dividir entre los órdenes',
      xpMira('dibujo', 'Segunda idea: con **tres** elegidos, cada grupo se repite 6 veces.', { dib: vTrios, v: { t: 0, u: 0, e: 0 }, alto: 224 }, [
        ['De siete personas se eligen tres. Si el orden contara, serían 7 por 6 por 5: 210.', { e: 0.01 }, '$7 \\cdot 6 \\cdot 5 = 210$'],
        ['Pero estas seis filas tienen a los mismos tres: A, B y C.', { t: 1, e: 1 }, '$3! = 6$'],
        ['Son un solo grupo. Pasa igual con cada trío.', { u: 1, e: 2 }],
        ['Por eso se divide: 210 entre 6 son 35 grupos.', { e: 3 }, '$\\tfrac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1} = 35$'],
        ['Arriba, tantos factores como elegidos; abajo, el factorial de los elegidos.', { e: 4 }, '$\\binom{7}{3} = 35$'],
      ], 'Combinaciones de n en k: $\\binom{n}{k} = \\tfrac{n (n-1) \\cdots}{k!}$, con k factores arriba.'),
      xpHaz('fichas', 'De 8 canciones se eligen 3 para un viaje, sin orden. Completa la cuenta.', { slots: [{ x: 66, y: 56, w: 84, et: '8 · 7 · 6' }, { x: 170, y: 56, w: 80, et: '3!' }, { x: 276, y: 56, w: 80, et: 'grupos' }], fichas: ['336', '6', '56', '3', '112', '24'], meta: ['336', '6', '56'], alto: 104, fondo: K => K.t(119, 61, '÷', 'b') + K.t(223, 61, '=', 'b'), pista: 'Tres canciones se ordenan de 3 · 2 · 1 maneras.' }, '$\\tfrac{336}{6} = 56$ grupos.')],
    ['Elegir es también dejar',
      xpMira('dibujo', 'Tercera idea: elegir a los que van es elegir a los que **se quedan**.', { dib: dej, v: { k: 2, p: 'van 2, se quedan 7', f: 0 }, alto: 140 }, [
        ['De nueve personas van dos a un paseo: 36 maneras.', {}, '$\\binom92 = \\tfrac{9 \\cdot 8}{2} = 36$'],
        ['¿Y si van siete? La cuenta directa es larga.', { k: 7, p: 'van 7, se quedan 2' }],
        ['Pero cada grupo de siete que va deja a dos por fuera. Basta contar quiénes se quedan.', { f: 1 }],
        ['Se quedan dos: otra vez 36.', {}, '$\\binom97 = \\binom92 = 36$'],
        ['Y elegir a los nueve, o a ninguno, se puede de una sola manera.', { k: 9, p: 'van todos' }, '$\\binom99 = \\binom90 = 1$'],
      ], '$\\binom{n}{k} = \\binom{n}{n-k}$: cuenta el grupo más pequeño, el que va o el que se queda.'),
      xpHaz('fichas', 'De 10 jugadores van 8 a la cancha. Cuenta a los que se quedan: ¿cuántos son y cuántos grupos hay?', { slots: [{ x: 100, y: 56, w: 100, et: 'se quedan' }, { x: 240, y: 56, w: 100, et: 'grupos' }], fichas: ['2', '45', '8', '90', '80'], meta: ['2', '45'], alto: 104, pista: 'Se quedan 2 de 10: diez por nueve, entre dos.' }, '$\\binom{10}{8} = \\binom{10}{2} = \\tfrac{10 \\cdot 9}{2} = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'De 5 libros y 4 revistas te llevas 2 libros y 2 revistas. Completa: maneras de elegir libros, revistas y el total.', { slots: [{ x: 60, y: 56, w: 80, et: 'libros' }, { x: 166, y: 56, w: 80, et: 'revistas' }, { x: 276, y: 56, w: 80, et: 'total' }], fichas: ['10', '6', '60', '16', '20', '12'], meta: ['10', '6', '60'], alto: 104, fondo: K => K.t(113, 61, '·', 'b') + K.t(221, 61, '=', 'b'), pista: 'Libros y revistas: se hacen las dos cosas, así que se multiplica.' }, '$\\binom52 \\cdot \\binom42 = 10 \\cdot 6 = 60$.')],
  ], 'El orden no importa: se divide entre los órdenes, y elegir es también dejar.');
}
;
//#archivo js/explora-pu-co-4.js
// Preuniversitario · pu-co-4 «Conteo por casos y complemento» (Explora). Los ejemplos no son los de los ejercicios.
{
  const num = (n, c) => ({ f: Math.ceil(n / c), c, cw: 33, ch: 30, celda: i => (i < n ? String(i + 1) : ''), hueco: i => i >= n });
  const mult = (n, k) => Array.from({ length: n }, (_, i) => i).filter(i => (i + 1) % k === 0);
  const D10 = { f: 10, c: 10, cw: 30, ch: 24, celda: (i, r, c) => `${r}${c}` };
  const dados = { f: 6, c: 6, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], izq: 30, cw: 42, ch: 32 };
  const cifras = (dec, uni) => ({ f: dec.length, c: uni.length, filas: dec.map(String), cols: uni.map(String), izq: 40, cw: 60, ch: 38, celda: (i, r, c) => `${dec[r]}${uni[c]}` });
  const con7 = Array.from({ length: 100 }, (_, i) => i).filter(i => Math.floor(i / 10) === 7 || i % 10 === 7);

  xpLec('pu-co-4', [
    ['Sumar sin contar doble',
      xpMira('rejilla', 'Empecemos por la idea: al juntar dos grupos, lo que está **en los dos** se cuenta una vez.', num(30, 10), [
        ['Los números del 1 al 30. ¿Cuántos son múltiplos de 2 o de 5?', {}],
        ['Múltiplos de 2: hay 15.', { on: mult(30, 2) }, '$30 \\div 2 = 15$'],
        ['Múltiplos de 5: hay 6. Mira cuáles no estaban ya pintados.', { luz: mult(30, 5) }, '$30 \\div 5 = 6$'],
        ['El 10, el 20 y el 30 están en los dos grupos: si sumamos 15 y 6, los contamos doble.', { luz: [9, 19, 29] }],
        ['Se quitan una vez: 15 más 6 menos 3, dieciocho números.', { on: mult(30, 5) }, '$15 + 6 - 3 = 18$'],
      ], 'Uno u otro: suma los dos grupos y resta los que están en ambos.'),
      xpHaz('rejilla', 'Pinta los múltiplos de 3 o de 7, del 1 al 30.', { ...num(30, 10), meta: [...new Set([...mult(30, 3), ...mult(30, 7)])], lee: c => `$${c.filter(x => x).length} \\text{ pintados}$`, dice: c => (c[20] ? 'El 21 está en los dos grupos, pero es una sola casilla.' : 'Pinta los de 3 y los de 7.') }, '$10 + 4 - 1 = 13$: el 21 está en los dos y se cuenta una vez.')],
    ['Contar lo contrario',
      xpMira('rejilla', 'Segunda idea: «al menos uno» se cuenta mejor **al revés**.', D10, [
        ['Todas las claves de dos dígitos, del 00 al 99: son cien.', {}, '$10 \\cdot 10 = 100$'],
        ['¿Cuántas tienen al menos un 7? Puede estar adelante, atrás o en los dos lados.', { on: con7 }],
        ['Es más fácil contar las que **no** tienen 7: 9 opciones en cada puesto.', {}, '$9 \\cdot 9 = 81$'],
        ['El resto sí tiene: 100 menos 81 son 19.', {}, '$100 - 81 = 19$'],
        ['No son 20: la clave 77 está en la fila y en la columna, pero es una sola.', { luz: [77] }],
      ], 'Al menos uno = todos − ninguno.'),
      xpHaz('rejilla', 'Se lanzan dos dados (fila y columna). Pinta los resultados en que **al menos uno** es 5.', { ...dados, meta: Array.from({ length: 36 }, (_, i) => i).filter(i => Math.floor(i / 6) === 4 || i % 6 === 4), lee: c => `$${c.filter(x => x).length} \\text{ de } 36$`, dice: () => 'La fila dice el primer dado; la columna, el segundo.' }, '$36 - 5 \\cdot 5 = 11$ resultados.')],
    ['Separar en casos',
      xpMira('rejilla', 'Tercera idea: si una condición **cambia** las opciones, se separan casos.', cifras([1, 2, 3], [0, 1, 2, 3]), [
        ['Con 0, 1, 2 y 3 se forman números de dos cifras distintas. ¿Cuántos son pares?', {}],
        ['Primero, los que repiten cifra no sirven: 11, 22 y 33.', { x: [1, 6, 11] }],
        ['Caso 1: terminan en 0. Adelante puede ir 1, 2 o 3: son 3.', { on: [0, 4, 8] }, '$3$'],
        ['Caso 2: terminan en 2. Adelante no va el 0 ni el 2: quedan 1 y 3, son 2.', { on: [2, 10] }, '$2$'],
        ['Los casos no se cruzan, así que se suman: cinco números.', {}, '$3 + 2 = 5$'],
      ], 'Divide en casos que no se crucen, cuenta cada uno y suma.'),
      xpHaz('rejilla', 'Con 0, 2, 4 y 5 se forman números de dos cifras distintas. Pinta los que son pares.', { ...cifras([2, 4, 5], [0, 2, 4, 5]), meta: [0, 4, 8, 5, 9, 2, 10], lee: c => `$${c.filter(x => x).length} \\text{ números}$`, dice: () => 'Mira por columnas: los que terminan en 0, en 2 y en 4.' }, 'Terminan en 0: 3. En 2: 2. En 4: 2. En total $3 + 2 + 2 = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'De 30 familias, 18 tienen perro, 14 tienen gato y 5 no tienen ninguno. Completa: con mascota, suma y los que tienen ambos.', { slots: [{ x: 62, y: 60, w: 92, et: 'con alguna' }, { x: 170, y: 60, w: 92, et: 'perro + gato' }, { x: 278, y: 60, w: 92, et: 'ambos' }], fichas: ['25', '32', '7', '30', '2', '12'], meta: ['25', '32', '7'], alto: 108, pista: 'Con alguna: 30 menos las que no tienen. Lo que sobra en la suma se contó doble.' }, '$30 - 5 = 25$ y $18 + 14 = 32$: sobran $32 - 25 = 7$, las que tienen los dos.')],
  ], 'Sumar sin contar doble, contar lo contrario y separar en casos que no se crucen.');
}
;
//#archivo js/explora-pu-co-5.js
// Preuniversitario · pu-co-5 «Contar figuras y caminos» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Cuadrícula f × c con un cuadrado de lado s resaltado que se puede correr.
  const cuad = (v, K) => {
    const u = 40, x = 170 - v.c * u / 2, y = 20, s = Math.round(v.s); let h = '';
    for (let i = 0; i < v.f; i++) for (let j = 0; j < v.c; j++) h += K.r(x + j * u, y + i * u, u, u, 'fc', 0);
    return h + K.f(v.ver ?? 1, K.r(x + v.px * u + 2, y + v.py * u + 2, s * u - 4, s * u - 4, 'fa gr', 4)) + K.t(170, y + v.f * u + 22, v.p || '', 'ta');
  };
  const diag = (v, K) => {
    const n = Math.round(v.n), P = Array.from({ length: n }, (_, i) => K.at(170, 100, 84, 90 + i * 360 / n)); let h = '';
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) h += K.f(i === 0 ? v.una : v.todas, K.l(...P[i], ...P[j], i === 0 ? 'la' : 'lg'));
    return h + K.p(P, 'fn') + P.map((p, i) => K.c(...p, i ? 4 : 6, i ? 'fk' : 'fA')).join('');
  };
  // Esquinas de una cuadrícula de calles con el número de caminos.
  const X = i => 76 + i * 62, Y = j => 176 - j * 48, calles = (a, b) => K => { let h = ''; for (let i = 0; i <= a; i++) h += K.l(X(i), Y(0), X(i), Y(b), 'lm'); for (let j = 0; j <= b; j++) h += K.l(X(0), Y(j), X(a), Y(j), 'lm'); return h; };
  const esq = (a, b) => { const s = []; for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) s.push({ x: X(i), y: Y(j), w: 42, h: 34 }); return s; };

  // Caminos en la cuadrícula: cada esquina suma la de la izquierda y la de abajo.
  const vCaminos = (v, K) => {
    const X = i => 80 + i * 90, Y = j => 176 - j * 70, num = [[1, 1, 1], [1, 2, 3], [1, 3, 6]], paso = (i, j) => (i + j === 0 ? 0 : i === 0 || j === 0 ? 1 : i + j);
    let h = '';
    const N = v.x > 0.5 ? [[1, 1, 1], [1, 0, 1], [1, 1, 2]] : num;   /* cerrada la del centro: por ella no llega nadie */ for (let i = 0; i < 3; i++) h += K.l(X(i), Y(0), X(i), Y(2), 'lm') + K.l(X(0), Y(i), X(2), Y(i), 'lm');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const f = i + j === 0 ? 1 : Math.max(0, Math.min(1, v.n - paso(i, j) + 1)), cerrada = v.x > 0.5 && i === 1 && j === 1;
      if (i && j && f > 0.01) h += K.f(f * (v.n - paso(i, j) < 0.5 ? 1 : 0.35), K.ar(X(i - 1) + 20, Y(j), X(i) - 20, Y(j), 'lg gr') + K.ar(X(i), Y(j - 1) - 20, X(i), Y(j) + 20, 'lg gr'));
      h += VV.nodo(X(i), Y(j), 17, i + j === 0 ? 'A' : f > 0.5 ? N[i][j] : '', cerrada ? 'ff' : i === 2 && j === 2 && f > 0.5 ? 'fg' : f > 0.5 ? 'fa' : 'fc');
    }
    const ruta = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]].map(([i, j]) => [X(i), Y(j)]);
    h += K.f(v.w, K.pl(ruta, 'lo gr xv-fluye') + K.t(306, 110, 'EENN', 'b to'));
    return h + K.f(v.x, K.t(306, 60, 'cerrada', 's tf'));
  };
  xpLec('pu-co-5', [
    ['Contar por tamaños',
      xpMira('dibujo', 'Empecemos por la idea: las figuras se cuentan **por tamaños**, para no olvidar ninguna.', { dib: cuad, v: { f: 3, c: 3, s: 1, px: 0, py: 0, ver: 0, p: '' }, alto: 175 }, [
        ['En una cuadrícula de 3 por 3 hay más cuadrados de los que se ven.', {}],
        ['Los pequeños, de lado 1: nueve.', { ver: 1, px: 2, py: 2, p: 'lado 1: 9' }, '$9$'],
        ['Los de lado 2: la esquina puede estar en 2 lugares a lo ancho y 2 a lo alto. Son cuatro.', { s: 2, px: 1, py: 1, p: 'lado 2: 4' }, '$2 \\cdot 2 = 4$'],
        ['Y el grande, de lado 3: uno.', { s: 3, px: 0, py: 0, p: 'lado 3: 1' }, '$1$'],
        ['En total 9 más 4 más 1: catorce.', {}, '$9 + 4 + 1 = 14$'],
        ['Con triángulos pegados en abanico es igual: los de un pedazo, los de dos, los de tres…', {}],
      ], 'Cuenta por tamaños: para cada uno, en cuántos lugares cabe. Luego suma.'),
      xpHaz('fichas', 'Una cuadrícula de 2 filas por 4 columnas: ¿cuántos cuadrados hay de cada tamaño?', { slots: [{ x: 66, y: 140, w: 84, et: 'lado 1' }, { x: 170, y: 140, w: 84, et: 'lado 2' }, { x: 274, y: 140, w: 84, et: 'en total' }], fichas: ['8', '3', '11', '4', '2', '12'], meta: ['8', '3', '11'], alto: 186, fondo: K => { let h = ''; for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) h += K.r(94 + j * 38, 18 + i * 38, 38, 38, 'fc', 0); return h; }, pista: 'Un cuadrado de lado 2 ocupa las dos filas: solo se corre a lo ancho.' }, 'Lado 1: 8. Lado 2: cabe en 3 lugares. Total 11.')],
    ['Diagonales y parejas',
      xpMira('dibujo', 'Segunda idea: cada diagonal es una **pareja** de vértices que no son vecinos.', { dib: diag, v: { n: 6, una: 0, todas: 0 }, alto: 195 }, [
        ['Un hexágono. Desde el vértice marcado, ¿cuántas diagonales salen?', {}],
        ['A él mismo no va, y sus dos vecinos ya están unidos por lados. Quedan 6 menos 3: tres.', { una: 1 }, '$6 - 3 = 3$'],
        ['De cada uno de los 6 vértices salen 3: serían 18.', { todas: 1 }, '$6 \\cdot 3 = 18$'],
        ['Pero cada diagonal tiene dos puntas y se contó dos veces. Son 9.', {}, '$\\tfrac{6 \\cdot 3}{2} = 9$'],
      ], 'Un polígono de n lados tiene $\\tfrac{n (n - 3)}{2}$ diagonales.'),
      xpHaz('dibujo', 'Arrastra el número de lados hasta que haya exactamente 20 diagonales.', { dib: diag, v: { n: 4, una: 1, todas: 1 }, metas: { n: 8 }, alto: 250, manijas: [{ k: 'n', min: 3, max: 11, paso: 1, et: 'lados' }],
        lee: v => `$\\tfrac{${v.n} \\cdot ${v.n - 3}}{2} = ${v.n * (v.n - 3) / 2}$`, dice: v => `De cada vértice salen ${v.n - 3}.` }, '$\\tfrac{8 \\cdot 5}{2} = 20$: un octágono.')],
    ['Caminos que se suman',
      xpMira('dibujo', 'Tercera idea: a cada esquina se llega **desde la izquierda o desde abajo**.', { dib: vCaminos, v: { n: 0, x: 0, w: 0 }, alto: 206 }, [
        ['Desde A solo se camina al este o al norte. ¿De cuántas maneras se llega a cada esquina?', {}],
        ['Por el borde de abajo y por el de la izquierda hay un solo camino: derecho.', { n: 1 }],
        ['A la esquina del centro se llega desde la izquierda o desde abajo: 1 más 1, dos.', { n: 2 }, '$1 + 1 = 2$'],
        ['Cada esquina suma la de su izquierda y la de abajo: 1 más 2 son 3.', { n: 3 }, '$1 + 2 = 3$'],
        ['Y la última, 3 más 3: seis caminos.', { n: 4 }, '$3 + 3 = 6$'],
        ['Si una esquina estuviera cerrada, por ella no llegaría nadie: aportaría 0 a las siguientes.', { x: 1 }],
        ['Un camino también es una palabra, como EENN o ENEN: siempre dos E y dos N, en otro orden.', { x: 0, w: 1 }],
      ], 'Los caminos a una esquina son los de su izquierda más los de abajo.'),
      xpHaz('fichas', 'Completa los caminos que faltan hasta la esquina de arriba a la derecha.', { slots: esq(3, 3).map(s => ({ ...s, y: s.y - 2 })), fichas: ['10', '10', '20', '9', '12', '6'], fijas: { 0: 'A', 1: '1', 2: '1', 3: '1', 4: '1', 5: '2', 6: '3', 7: '4', 8: '1', 9: '3', 10: '6', 12: '1', 13: '4' }, meta: ['A', '1', '1', '1', '1', '2', '3', '4', '1', '3', '6', '10', '1', '4', '10', '20'], alto: 206, fondo: calles(3, 3), pista: 'Suma el número de la izquierda y el de abajo.' }, '$4 + 6 = 10$ dos veces, y $10 + 10 = 20$ caminos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una tira tiene 5 cuadritos en fila. Cuenta los rectángulos: ¿cuántos hay de cada largo y en total?', { slots: [0, 1, 2, 3, 4].map(i => ({ x: 34 + i * 54, y: 96, w: 48, et: `largo ${i + 1}` })).concat([{ x: 308, y: 96, w: 56, et: 'total' }]), fichas: ['5', '4', '3', '2', '1', '15', '10', '6'], meta: ['5', '4', '3', '2', '1', '15'], alto: 142, fondo: K => Array.from({ length: 5 }, (_, i) => K.r(80 + i * 36, 18, 36, 36, 'fc', 0)).join(''), pista: 'Un rectángulo de largo 2 puede empezar en 4 lugares.' }, '$5 + 4 + 3 + 2 + 1 = 15$ rectángulos.')],
  ], 'Contar por tamaños, parejas que no se cuentan doble y caminos que se suman.');
}
;
//#archivo js/explora-pu-es-1.js
// Preuniversitario · pu-es-1 «Rejillas y caminos» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const U = 32, X = i => 26 + i * U, Y = j => 186 - j * U, COL = 9, FIL = 5;
  const calles = K => { let h = ''; for (let i = 0; i <= COL; i++) h += K.l(X(i), Y(0), X(i), Y(FIL), 'ls'); for (let j = 0; j <= FIL; j++) h += K.l(X(0), Y(j), X(COL), Y(j), 'ls'); return h; };
  const rosa = K => K.t(326, 22, 'N', 's tm') + K.ar(326, 44, 326, 28, 'lm');
  const pto = (K, x, y, s, cls = 'fF', dx = -12, dy = 16) => K.c(X(x), Y(y), 6, cls) + K.t(X(x) + dx, Y(y) + dy, s, '');
  const manija = { k: ['x', 'y'], min: [0, 0], max: [COL, FIL], paso: 1, r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 26) / U, (186 - y) / U] };
  // De A a B primero al este y luego al norte; t de 0 a 1 recorre el camino.
  const camino = (v, K) => {
    const dx = v.bx - v.ax, dy = v.by - v.ay, n = Math.abs(dx) + Math.abs(dy), k = v.t * n, e = Math.min(k, Math.abs(dx)), m = k - e;
    const P = v.otro ? [[v.ax, v.ay], [v.ax, v.ay + Math.sign(dy) * Math.min(k, Math.abs(dy))], [v.ax + Math.sign(dx) * Math.max(0, k - Math.abs(dy)), v.ay + Math.sign(dy) * Math.min(k, Math.abs(dy))]] : [[v.ax, v.ay], [v.ax + Math.sign(dx) * e, v.ay], [v.ax + Math.sign(dx) * e, v.ay + Math.sign(dy) * m]];
    return calles(K) + rosa(K) + K.pl(P.map(q => [X(q[0]), Y(q[1])]), 'la gr') + K.f(v.rec ?? 0, K.l(X(v.ax), Y(v.ay), X(v.bx), Y(v.by), 'lg gr')) + pto(K, v.ax, v.ay, 'A') + pto(K, v.bx, v.by, 'B', 'fG', 12, -8);
  };
  // Recorrido por tramos; p = cuántas cuadras lleva.
  const DIR = { N: [0, 1], S: [0, -1], E: [1, 0], O: [-1, 0] };
  const ruta = (K, x, y, ms, p) => { const P = [[x, y]]; for (const [d, n] of ms) { const k = Math.min(n, Math.max(0, p)); x += DIR[d][0] * k; y += DIR[d][1] * k; p -= n; P.push([x, y]); } return K.pl(P.map(q => [X(q[0]), Y(q[1])]), 'la gr') + K.c(X(x), Y(y), 7, 'fA'); };
  const MS = [['N', 4], ['E', 5], ['S', 1], ['O', 2]];

  xpLec('pu-es-1', [
    ['Caminar por las calles',
      xpMira('dibujo', 'Empecemos por la idea: en una ciudad no se vuela, se camina **por las calles**.', { dib: camino, v: { ax: 1, ay: 1, bx: 6, by: 4, t: 0, otro: 0 }, alto: 206 }, [
        ['De A a B. Solo se puede caminar por las calles de la rejilla.', {}],
        ['Cinco cuadras al este y tres al norte: ocho cuadras.', { t: 1 }, '$5 + 3 = 8$'],
        ['Por otro camino, primero al norte y luego al este, también son ocho.', { otro: 1 }, '$3 + 5 = 8$'],
        ['Mientras no te devuelvas, todos los caminos miden igual: lo que separa a lo ancho más lo que separa a lo alto.', {}],
        ['Con B más cerca, tres y dos: cinco cuadras.', { bx: 4, by: 3 }, '$3 + 2 = 5$'],
      ], 'Distancia por calles = cuadras a lo ancho + cuadras a lo alto.'),
      xpHaz('dibujo', 'Lleva el punto a una esquina que esté a 6 cuadras de A. Hay varias: encuentra una.', { dib: (v, K) => calles(K) + pto(K, 3, 1, 'A') + K.pl([[X(3), Y(1)], [X(v.x), Y(1)], [X(v.x), Y(v.y)]], 'la gr'), v: { x: 4, y: 2 }, cumple: v => Math.abs(v.x - 3) + Math.abs(v.y - 1) === 6, sol: { x: 6, y: 4 }, alto: 206, manijas: [manija],
        lee: v => `$${Math.abs(v.x - 3)} + ${Math.abs(v.y - 1)} = ${Math.abs(v.x - 3) + Math.abs(v.y - 1)}$`, dice: v => `${Math.abs(v.x - 3)} a lo ancho y ${Math.abs(v.y - 1)} a lo alto.` }, 'Sirve cualquier esquina cuyas cuadras a lo ancho y a lo alto sumen 6.')],
    ['Juntar los movimientos',
      xpMira('dibujo', 'Segunda idea: lo que importa es **dónde terminas**, no las vueltas que diste.', { dib: (v, K) => calles(K) + rosa(K) + ruta(K, 2, 0, MS, v.p) + pto(K, 2, 0, 'A') + K.f(v.n, K.l(X(2), Y(0), X(5), Y(0), 'lg gr') + K.l(X(5), Y(0), X(5), Y(3), 'lg gr')), v: { p: 0, n: 0 }, alto: 206 }, [
        ['Desde A: cuatro cuadras al norte y cinco al este.', { p: 9 }],
        ['Luego una al sur y dos al oeste.', { p: 12 }],
        ['Caminó 12 cuadras en total.', {}, '$4 + 5 + 1 + 2 = 12$'],
        ['Norte y sur se restan: 4 menos 1, tres al norte. Este y oeste también: 5 menos 2, tres al este.', { n: 1 }, '$4 - 1 = 3 \\quad 5 - 2 = 3$'],
        ['Así que terminó a 6 cuadras de A, aunque caminó 12.', {}, '$3 + 3 = 6$'],
      ], 'Norte contra sur, este contra oeste: se restan. Lo que queda dice dónde terminas.'),
      xpHaz('dibujo', 'Desde A: 4 al este, 3 al norte, 6 al oeste y 1 al sur. Lleva el punto a donde se termina.', { dib: (v, K) => calles(K) + rosa(K) + pto(K, 4, 2, 'A'), v: { x: 5, y: 2 }, metas: { x: 2, y: 4 }, alto: 206, manijas: [manija],
        lee: v => `$${Math.abs(v.x - 4)} \\text{ al ${v.x >= 4 ? 'este' : 'oeste'}}, \\; ${Math.abs(v.y - 2)} \\text{ al ${v.y >= 2 ? 'norte' : 'sur'}}$`, dice: () => 'Junta primero este con oeste, y luego norte con sur.' }, '6 al oeste y 4 al este dejan 2 al oeste; 3 al norte y 1 al sur dejan 2 al norte.')],
    ['En línea recta',
      xpMira('dibujo', 'Tercera idea: la **línea recta** es el atajo, y se mide con Pitágoras.', { dib: camino, v: { ax: 1, ay: 1, bx: 5, by: 4, t: 1, otro: 0, rec: 0 }, alto: 206 }, [
        ['De A a B hay 4 cuadras al este y 3 al norte: 7 por las calles.', {}, '$4 + 3 = 7$'],
        ['Un pájaro va derecho: su camino es la hipotenusa de un triángulo rectángulo.', { rec: 1 }],
        ['Nueve más dieciséis son 25, y su raíz es 5.', {}, '$\\sqrt{4^2 + 3^2} = 5$'],
        ['En línea recta son 5 cuadras: menos que las 7 de caminar.', {}, '$5 < 7$'],
      ], 'Por calles se suman los lados; en línea recta se usa $\\sqrt{a^2 + b^2}$.'),
      xpHaz('fichas', 'De la plaza al hospital hay 12 cuadras al este y 5 al norte. Pon la distancia por calles y en línea recta.', { slots: [{ x: 100, y: 56, w: 100, et: 'por calles' }, { x: 240, y: 56, w: 100, et: 'línea recta' }], fichas: ['17', '13', '7', '60', '15'], meta: ['17', '13'], alto: 104, pista: 'Por calles se suma; en línea recta, 144 más 25 y la raíz.' }, '$12 + 5 = 17$ y $\\sqrt{144 + 25} = \\sqrt{169} = 13$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un parque queda a 4 cuadras de la estación M y a 4 de la estación N, al norte de ellas. Ubícalo.', { dib: (v, K) => calles(K) + pto(K, 1, 1, 'M', 'fF', 0, 20) + pto(K, 7, 1, 'N', 'fF', 0, 20), v: { x: 2, y: 4 }, cumple: v => Math.abs(v.x - 1) + Math.abs(v.y - 1) === 4 && Math.abs(v.x - 7) + Math.abs(v.y - 1) === 4 && v.y > 1, sol: { x: 4, y: 2 }, alto: 210, manijas: [manija],
        lee: v => `$M: ${Math.abs(v.x - 1) + Math.abs(v.y - 1)} \\qquad N: ${Math.abs(v.x - 7) + Math.abs(v.y - 1)}$`, dice: () => 'Las dos distancias deben dar 4. ¿Dónde está igual de lejos de M y de N?' }, 'Está a mitad de camino: 3 cuadras a lo ancho de cada una y 1 al norte, $3 + 1 = 4$.')],
  ], 'Por calles se suma, los movimientos contrarios se restan, y en línea recta manda Pitágoras.');
}
;
//#archivo js/explora-pu-es-2.js
// Preuniversitario · pu-es-2 «Vistas y cubos» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Construcción: h[fila][columna] (fila 0 = la de adelante). Se dibuja de atrás hacia adelante.
  const pila = (K, o, u, h, sube = 1, num = 0) => {
    let s = '';
    for (let r = h.length - 1; r >= 0; r--) for (let c = h[0].length - 1; c >= 0; c--) {
      const n = Math.round(h[r][c] * sube);
      for (let z = 0; z < n; z++) s += K.caja(K.iso(o, u, c, r, z), u, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false);
      if (num && n) { const p = K.iso(o, u, c + 0.5, r + 0.5, n); s += K.t(p[0], p[1] + 5, h[r][c], 's'); }
    }
    return s;
  };
  const H = [[1, 1, 2], [1, 3, 3]];
  // Vista plana: columnas de cuadros.
  const vista = (K, x, y, a, et) => a.map((n, i) => Array.from({ length: n }, (_, z) => K.r(x + i * 24, y - (z + 1) * 24, 22, 22, 'fg')).join('')).join('') + K.t(x + a.length * 12, y + 17, et, 's tm');
  const max = a => Math.max(...a);
  const cubo = (v, K) => {
    const n = 7, u = 15, o = [170, 196], I = (x, y, z) => K.iso(o, u, x, y, z), q = (P, cl) => K.p(P, cl);
    let h = K.caja(o, u, n, n, n, 'fa');
    const top = (x, y, cl) => q([I(x, y, n), I(x + 1, y, n), I(x + 1, y + 1, n), I(x, y + 1, n)], cl), fr = (x, z, cl) => q([I(x, 0, z), I(x + 1, 0, z), I(x + 1, 0, z + 1), I(x, 0, z + 1)], cl), iz = (y, z, cl) => q([I(0, y, z), I(0, y + 1, z), I(0, y + 1, z + 1), I(0, y, z + 1)], cl);
    let e = '', a = '', c = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const b = (i === 0 || i === n - 1) + (j === 0 || j === n - 1), k = b === 2 ? 'e' : b === 1 ? 'a' : 'c', cl = { e: 'fF', a: 'fG', c: 'fo' }[k], s = top(i, j, cl) + fr(i, j, cl) + iz(i, j, cl);
      if (k === 'e') e += s; else if (k === 'a') a += s; else c += s;
    }
    return h + K.f(v.c, c) + K.f(v.a, a) + K.f(v.e, e);
  };

  xpLec('pu-es-2', [
    ['Contar por torres',
      xpMira('dibujo', 'Empecemos por la idea: para no perder cubos escondidos, cuenta **por torres**.', { dib: (v, K) => pila(K, [140, 190], 34, H, v.s, v.n), v: { s: 1, n: 0 }, alto: 205 }, [
        ['Esta construcción tiene cubos que no se ven, debajo y detrás de otros.', {}],
        ['Mírala como torres. Cada torre tiene una altura: se escribe arriba.', { n: 1 }],
        ['La fila de adelante tiene torres de 1, 1 y 2: cuatro cubos.', {}, '$1 + 1 + 2 = 4$'],
        ['La de atrás, de 1, 3 y 3: siete cubos.', {}, '$1 + 3 + 3 = 7$'],
        ['En total, once. Ningún cubo flota: debajo de cada uno hay otro o el piso.', {}, '$4 + 7 = 11$'],
      ], 'Escribe la altura de cada torre y suma: así cuentas también los cubos escondidos.'),
      xpHaz('fichas', 'Cuenta los cubos de cada fila y el total. Los números dicen la altura de cada torre.', { slots: [{ x: 66, y: 196, w: 84, et: 'adelante' }, { x: 170, y: 196, w: 84, et: 'atrás' }, { x: 274, y: 196, w: 84, et: 'en total' }], fichas: ['5', '8', '13', '6', '10', '11'], meta: ['5', '8', '13'], alto: 242, fondo: K => pila(K, [150, 160], 28, [[1, 2, 2], [2, 2, 4]], 1, 1), pista: 'Adelante hay torres de 1, 2 y 2.' }, 'Adelante $1 + 2 + 2 = 5$, atrás $2 + 2 + 4 = 8$: 13 cubos.')],
    ['Las vistas',
      xpMira('dibujo', 'Segunda idea: una **vista** aplasta la construcción y deja ver solo lo más alto.', { dib: (v, K) => pila(K, [110, 170], 26, H, 1, 1) + K.f(v.f, vista(K, 210, 84, [0, 1, 2].map(c => max(H.map(r => r[c]))), 'de frente')) + K.f(v.l, vista(K, 222, 190, H.map(r => max(r)).reverse(), 'desde la izquierda')), v: { f: 0, l: 0 }, alto: 210 }, [
        ['La misma construcción, con la altura de cada torre.', {}],
        ['De frente, cada columna muestra su torre más alta: de izquierda a derecha, 1, 3 y 3.', { f: 1 }, '$1, \\; 3, \\; 3$'],
        ['Las torres bajitas de adelante no tapan a las altas, y las de atrás no se ven si son más bajas.', {}],
        ['Desde la izquierda se mira cada fila: la de atrás llega a 3 y la de adelante, a 2.', { l: 1 }, '$3, \\; 2$'],
        ['Construcciones distintas pueden tener las mismas vistas.', {}],
      ], 'En una vista, cada columna muestra la altura **máxima** de las torres que están en esa dirección.'),
      xpHaz('rejilla', 'Vista desde arriba: toca cada casilla para darle altura (0 a 3). De frente, por columnas, se debe ver 1, 3 y 2; por filas, 2 y 3.', { f: 2, c: 3, estados: 4, unoAUno: true, rot: ['0', '1', '2', '3'], filas: ['fila: 2', 'fila: 3'], cols: ['1', '3', '2'], izq: 70, cw: 64, ch: 52, cumple: c => [1, 3, 2].every((m, k) => Math.max(c[k], c[k + 3]) === m) && [2, 3].every((m, r) => Math.max(c[3 * r], c[3 * r + 1], c[3 * r + 2]) === m), sol: { 0: 1, 1: 0, 2: 2, 3: 1, 4: 3, 5: 0 },
        lee: c => `$\\text{columnas: } ${[0, 1, 2].map(k => Math.max(c[k], c[k + 3])).join(', ')} \\quad \\text{filas: } ${[0, 1].map(r => Math.max(c[3 * r], c[3 * r + 1], c[3 * r + 2])).join(', ')}$`, dice: c => `Llevas ${c.reduce((a, b) => a + b, 0)} cubos.` }, 'El 3 solo cabe donde se cruzan la columna del 3 y la fila del 3; lo demás se puede armar de varias formas.')],
    ['El cubo pintado',
      xpMira('dibujo', 'Tercera idea: si se pinta un cubo y se corta, la pintura depende del **lugar**.', { dib: cubo, v: { e: 0, a: 0, c: 0 }, alto: 215 }, [
        ['Un cubo de arista 7 se pinta por fuera y se corta en cubitos: 343.', {}, '$7^3 = 343$'],
        ['Las esquinas tienen 3 caras pintadas. Siempre son 8.', { e: 1 }, '$8$'],
        ['Los de las aristas, sin las esquinas, tienen 2: hay 12 aristas con 5 cada una.', { a: 1 }, '$12 \\cdot 5 = 60$'],
        ['Los del centro de cada cara tienen 1: son 6 caras de 5 por 5.', { c: 1 }, '$6 \\cdot 25 = 150$'],
        ['Y por dentro queda un cubo de 5 sin pintura: 125. Todo suma 343.', {}, '$5^3 = 125$'],
      ], 'Con arista n: 8 esquinas, $12(n-2)$ en aristas, $6(n-2)^2$ en caras y $(n-2)^3$ sin pintar.'),
      xpHaz('fichas', 'Un cubo de arista 5 se pinta y se corta en cubitos. ¿Cuántos tienen 3, 2 y 1 caras pintadas?', { slots: [{ x: 66, y: 56, w: 84, et: '3 caras' }, { x: 170, y: 56, w: 84, et: '2 caras' }, { x: 274, y: 56, w: 84, et: '1 cara' }], fichas: ['8', '36', '54', '60', '27', '150'], meta: ['8', '36', '54'], alto: 104, pista: 'En cada arista, quitando esquinas, quedan 3. En cada cara, 3 por 3.' }, '8 esquinas, $12 \\cdot 3 = 36$ y $6 \\cdot 9 = 54$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un bloque de 5 × 4 × 3 se pinta por fuera y se corta en cubitos de 1. ¿Cuántos hay, cuántos sin pintar y cuántos con pintura?', { slots: [{ x: 66, y: 176, w: 84, et: 'en total' }, { x: 170, y: 176, w: 84, et: 'sin pintar' }, { x: 274, y: 176, w: 84, et: 'con pintura' }], fichas: ['60', '6', '54', '24', '36', '12'], meta: ['60', '6', '54'], alto: 222, fondo: K => K.caja([160, 140], 21, 5, 4, 3, 'fa'), pista: 'Sin pintar queda un bloque de 3 por 2 por 1: se quita una capa por cada lado.' }, '$5 \\cdot 4 \\cdot 3 = 60$; adentro $3 \\cdot 2 \\cdot 1 = 6$; con pintura 54.')],
  ], 'Torres con su altura, vistas que guardan el máximo, y la pintura según el lugar.');
}
;
//#archivo js/explora-pu-es-3.js
// Preuniversitario · pu-es-3 «Desarrollos del cubo» (Explora). Los ejemplos no son los de los ejercicios.
{
  const CL = { 0: 'fc', 1: 'fa', 2: 'fg', 3: 'ff' };
  // Desarrollo: celdas [columna, fila] con letra y color de pareja (0 = sin marcar).
  const red = (K, x, y, u, cel, let_, col = []) => cel.map(([c, r], i) => K.r(x + c * u, y + r * u, u, u, CL[col[i] || 0], 2) + K.t(x + (c + 0.5) * u, y + (r + 0.5) * u + 6, let_[i], 'b')).join('');
  const N1 = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]];
  const N2 = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]];
  // Dado en perspectiva: arriba, frente y derecha.
  const dado = (K, cx, cy, u, a, f, d) => {
    const A = [[cx - u, cy - u * 0.5], [cx, cy - u], [cx + u, cy - u * 0.5], [cx, cy]], F = [[cx - u, cy - u * 0.5], [cx, cy], [cx, cy + u * 1.1], [cx - u, cy + u * 0.6]], D = [[cx, cy], [cx + u, cy - u * 0.5], [cx + u, cy + u * 0.6], [cx, cy + u * 1.1]];
    return K.p(A, 'fa') + K.p(F, 'fc') + K.p(D, 'fg') + K.t(cx, cy - u * 0.5 + 7, a, 'b') + K.t(cx - u / 2, cy + u * 0.38, f, 'b') + K.t(cx + u / 2, cy + u * 0.38, d, 'b');
  };
  const rot3 = (K, cx, cy, u) => K.t(cx, cy - u - 8, 'arriba', 's tm') + K.t(cx - u - 6, cy + u * 0.3, 'frente', 's tm', 'end') + K.t(cx + u + 6, cy + u * 0.3, 'derecha', 's tm', 'start');
  // Parejas de caras opuestas en colores.
  const par = (v, K) => red(K, 78, 24, 46, N1, ['P', 'Q', 'R', 'S', 'T', 'U'], [v.a > 0.5 ? 1 : 0, v.b > 0.5 ? 2 : 0, v.a > 0.5 ? 1 : 0, v.b > 0.5 ? 2 : 0, v.c > 0.5 ? 3 : 0, v.c > 0.5 ? 3 : 0]);

  xpLec('pu-es-3', [
    ['Caras opuestas en el molde',
      xpMira('dibujo', 'Empecemos por la idea: al doblar el molde, ¿qué caras quedan **frente a frente**?', { dib: par, v: { a: 0, b: 0, c: 0 }, alto: 180 }, [
        ['Este molde se dobla y arma un cubo. Tiene seis caras: P, Q, R, S, T y U.', {}],
        ['En una fila recta, las vecinas se tocan. La opuesta está saltando una: P y R.', { a: 1 }],
        ['Por lo mismo, Q y S son opuestas: entre ellas está R.', { b: 1 }],
        ['Las dos que sobran, una arriba y otra abajo de la fila, son las tapas: T y U.', { c: 1 }],
        ['Son tres parejas. Dos caras opuestas nunca se tocan en el molde.', {}],
        ['No todo molde cierra: si dos caras caen en el mismo sitio, otro sitio queda abierto.', {}],
      ], 'En una fila recta, la cara opuesta está **saltando una**. Las dos que sobran son opuestas.'),
      xpHaz('fichas', 'Este molde se dobla en un cubo. Pon la cara opuesta de cada una.', { slots: [{ x: 66, y: 196, w: 70, et: 'opuesta de A' }, { x: 170, y: 196, w: 70, et: 'opuesta de B' }, { x: 274, y: 196, w: 70, et: 'opuesta de E' }], fichas: ['C', 'D', 'F', 'A', 'B'], meta: ['C', 'D', 'F'], alto: 242, fondo: K => red(K, 86, 14, 42, [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]], ['A', 'B', 'C', 'D', 'E', 'F']), pista: 'A, B, C y D están en fila: salta una. Las que sobran son las tapas.' }, 'A con C, B con D, y las tapas E con F, aunque no estén en la misma columna.')],
    ['El dado suma siete',
      xpMira('dibujo', 'Segunda idea: en un dado corriente, las caras opuestas **suman 7**.', { dib: (v, K) => dado(K, 170, 100, 62, 4, 2, 1) + rot3(K, 170, 100, 62) + K.f(v.o, K.t(40, 30, 'abajo: 3', 'ta', 'start') + K.f(v.o2, K.t(40, 188, 'atrás: 5', 'ta', 'start') + K.t(232, 188, 'izquierda: 6', 'ta', 'start'))), v: { o: 0, o2: 0 }, alto: 200 }, [
        ['Un dado muestra el 4 arriba, el 2 al frente y el 1 a la derecha.', {}],
        ['Debajo del 4 está el que completa 7: el 3.', { o: 1 }, '$7 - 4 = 3$'],
        ['Atrás, detrás del 2, está el 5. Y a la izquierda, frente al 1, el 6.', { o2: 1 }, '$7 - 2 = 5 \\quad 7 - 1 = 6$'],
        ['Las tres visibles suman 7 y las escondidas 14. En total siempre son 21.', {}, '$7 + 14 = 21$'],
      ], 'Opuestas: 1 con 6, 2 con 5 y 3 con 4. Las seis caras suman 21.'),
      xpHaz('fichas', 'Se ven el 6 arriba, el 5 al frente y el 4 a la derecha. Pon las tres escondidas.', { slots: [{ x: 66, y: 190, w: 70, et: 'abajo' }, { x: 170, y: 190, w: 70, et: 'atrás' }, { x: 274, y: 190, w: 70, et: 'izquierda' }], fichas: ['1', '2', '3', '4', '5'], meta: ['1', '2', '3'], alto: 236, fondo: K => dado(K, 170, 72, 50, 6, 5, 4), pista: 'Cada escondida completa 7 con la que tiene enfrente.' }, 'Abajo $7 - 6 = 1$, atrás $7 - 5 = 2$, izquierda $7 - 4 = 3$.')],
    ['Rodar el dado',
      xpMira('dibujo', 'Tercera idea: al **volcar** el dado, cada cara pasa al sitio siguiente.', { dib: (v, K) => (v.m < 0.5 ? dado(K, 100, 96, 52, 1, 2, 4) : dado(K, 240, 96, 52, 3, 2, 1)) + K.f(v.fl, K.ar(150, 178, 200, 178, 'la gr')) + K.t(v.m < 0.5 ? 100 : 240, 28, v.p || '', 'ta'), v: { m: 0, fl: 0, p: '' }, alto: 195 }, [
        ['Arriba el 1, al frente el 2 y a la derecha el 4. Lo volcamos hacia la derecha.', {}],
        ['La cara de la derecha, el 4, es la que va a quedar contra la mesa.', { fl: 1 }],
        ['La de arriba, el 1, pasa a la derecha. Y la de la izquierda, 7 menos 4, sube: el 3.', { m: 1 }, '$7 - 4 = 3$'],
        ['El frente no cambia: el dado giró alrededor de él. Sigue el 2.', {}],
        ['Hacia adelante es igual: sube la de atrás, la de arriba pasa al frente y los lados no cambian.', {}],
        ['Cuatro vuelcos hacia el mismo lado lo dejan como al principio.', { m: 0, fl: 0 }],
      ], 'Al volcar a la derecha: arriba → derecha → abajo → izquierda → arriba. El frente y atrás no cambian.'),
      xpHaz('fichas', 'Arriba el 2, al frente el 1 y a la derecha el 4. Se vuelca una vez hacia la derecha. ¿Qué se ve ahora?', { slots: [{ x: 66, y: 190, w: 70, et: 'arriba' }, { x: 170, y: 190, w: 70, et: 'frente' }, { x: 274, y: 190, w: 70, et: 'derecha' }], fichas: ['3', '1', '2', '4', '5', '6'], meta: ['3', '1', '2'], alto: 236, fondo: K => dado(K, 170, 72, 50, 2, 1, 4), pista: 'Sube la cara de la izquierda, que es la opuesta del 4.' }, 'Sube la izquierda, $7 - 4 = 3$; el frente sigue en 1 y el 2 pasa a la derecha.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Este molde en escalera también arma un cubo. Pon la cara opuesta de cada una.', { slots: [{ x: 66, y: 196, w: 70, et: 'opuesta de 1' }, { x: 170, y: 196, w: 70, et: 'opuesta de 2' }, { x: 274, y: 196, w: 70, et: 'opuesta de 3' }], fichas: ['4', '5', '6', '1', '2', '3'], meta: ['4', '5', '6'], alto: 242, fondo: K => red(K, 86, 14, 42, N2, ['1', '2', '3', '4', '5', '6']), pista: 'Imagina que el cubo rueda por la escalera: tras tres vuelcos, 1, 2, 3, llega a la cara opuesta de la primera.' }, 'Al rodar por la escalera, la cara opuesta aparece cada tres: 1 con 4, 2 con 5 y 3 con 6.')],
  ], 'Opuestas saltando una, caras que suman 7, y vuelcos que pasan cada cara al sitio siguiente.');
}
;
//#archivo js/explora-pu-es-4.js
// Preuniversitario · pu-es-4 «Giros, espejos y dobleces» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Espejo: figura F en cuadritos y su reflejo a distancia de un eje vertical.
  const F = [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [0, 3], [0, 4]];
  const espejo = (v, K) => {
    const u = 22, ax = 170, y = 40, x = (c, s) => ax + s * (1.4 + 2 - c) * u;
    return K.l(ax, 22, ax, 170, 'lg d') + F.map(([c, r]) => K.r(x(c, -1) - u, y + r * u, u - 2, u - 2, 'fa')).join('') + K.f(v.r, F.map(([c, r]) => K.r(x(c, 1), y + r * u, u - 2, u - 2, 'fg')).join(''))
      + K.f(v.d, K.l(x(1, -1) - u / 2, y + 2 * u + 10, x(1, 1) + u / 2, y + 2 * u + 10, 'lf d') + K.t(ax, 188, 'la misma distancia', 's tf'));
  };
  // Giro de una F alrededor de su centro; g en grados, sentido del reloj.
  const giro = (v, K) => {
    const u = 26, G = [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [0, 3], [0, 4]], cx = 170, cy = 105, a = v.g * Math.PI / 180;
    const R = (x, y) => [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
    const cel = (c, r, f) => { const x = (c - 1) * u - u / 2, y = (r - 2) * u - u / 2; return [[x, y], [x + u - 2, y], [x + u - 2, y + u - 2], [x, y + u - 2]].map(f); };
    return K.c(cx, cy, 92, 'fn d') + G.map(([c, r]) => K.p(cel(c, r, ([x, y]) => [cx + x, cy + y]), 'fc')).join('') + G.map(([c, r]) => K.p(cel(c, r, ([x, y]) => R(x, y)), 'fa')).join('') + K.c(cx, cy, 4, 'fk') + K.l(cx, cy, cx + 92 * Math.sin(a), cy - 92 * Math.cos(a), 'la');
  };
  // Papel doblado d veces (0..n) con un hueco; abierto = se ven los huecos.
  const papel = (v, K) => {
    const d = Math.round(v.d), x = 40, y = 40, S = 120, w = S / 2 ** Math.ceil(d / 2), h = S / 2 ** Math.floor(d / 2);
    const c = 2 ** Math.ceil(d / 2), r = 2 ** Math.floor(d / 2);
    let A = ''; const W = S / c, HH = S / r, rad = Math.max(1.6, Math.min(W, HH) * 0.13), np = v.np || 1;
    for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) for (let k = 0; k < np; k++) { const fx = (k + 1) / (np + 1); A += K.c(190 + (i + (i % 2 ? 1 - fx : fx)) * W, y + (j + 0.5) * HH, rad, 'fF'); }
    let B = ''; for (let k = 0; k < np; k++) B += K.c(x + w * (k + 1) / (np + 1), y + h / 2, Math.max(2, rad), 'fF');
    return K.t(100, 24, 'doblado', 's tm') + K.r(x, y, S, S, 'fn d', 2) + K.r(x, y, w, h, 'fa', 2) + B + K.t(250, 24, 'abierto', 's tm') + K.r(190, y, S, S, 'fa', 2) + K.f(v.ab ?? 1, Array.from({ length: c - 1 }, (_, i) => K.l(190 + (i + 1) * W, y, 190 + (i + 1) * W, y + S, 'ls')).join('') + Array.from({ length: r - 1 }, (_, i) => K.l(190, y + (i + 1) * HH, 310, y + (i + 1) * HH, 'ls')).join('') + A) + K.t(100, 180, `${2 ** d} ${d ? 'capas' : 'capa'}`, 'ta');
  };
  const reloj = (K, cx, cy, r, h, cls) => { let s = K.c(cx, cy, r, 'fc'); for (let i = 0; i < 12; i++) { const p = K.at(cx, cy, r - 6, 90 - i * 30), q = K.at(cx, cy, r, 90 - i * 30); s += K.l(...p, ...q, 'lm'); } const m = K.at(cx, cy, r - 12, 90), t = K.at(cx, cy, r * 0.55, 90 - h * 30); return s + K.l(cx, cy, ...m, 'lm') + K.l(cx, cy, ...t, `${cls} gr`) + K.c(cx, cy, 3, 'fk'); };
  // Reflejo hacia abajo: 8 filas × 6 columnas; las 4 de arriba están dadas.
  const DADAS = [6, 7, 8, 12, 18, 19, 20], dados = Object.fromEntries(DADAS.map(i => [i, 1]));
  const meta = DADAS.map(i => (7 - Math.floor(i / 6)) * 6 + i % 6);

  xpLec('pu-es-4', [
    ['El espejo',
      xpMira('dibujo', 'Empecemos por la idea: un espejo deja cada punto a la **misma distancia**, al otro lado.', { dib: espejo, v: { r: 0, d: 0 }, alto: 200 }, [
        ['Una F frente a un espejo vertical: la línea punteada.', {}],
        ['Su reflejo queda volteado: lo que estaba cerca del espejo sigue cerca.', { r: 1 }],
        ['Cada cuadrito y su reflejo están en el mismo renglón y a la misma distancia del espejo.', { d: 1 }],
        ['Un espejo vertical cambia izquierda por derecha, pero no arriba por abajo.', {}],
        ['Por eso letras como A, M y O se ven iguales, y la F no.', { d: 0 }],
      ], 'Reflejar: mismo renglón y misma distancia al espejo, del otro lado.'),
      xpHaz('rejilla', 'El espejo está en la línea horizontal, como un lago. Pinta el reflejo de la figura.', { f: 8, c: 6, cw: 32, ch: 24, dados, meta, sobre: (K, g) => K.l(g.x(0) - 8, g.y(4), g.x(6) + 8, g.y(4), 'lg gr'), dice: c => `${c.filter((x, i) => x && !dados[i]).length} de ${meta.length}. La fila pegada a la línea se refleja pegada a la línea.` }, 'Cada cuadrito baja a la misma distancia de la línea, en su misma columna.')],
    ['Los giros',
      xpMira('dibujo', 'Segunda idea: al **girar**, la figura no se voltea: da vueltas completa.', { dib: giro, v: { g: 0 }, alto: 212 }, [
        ['La misma F, con un punto fijo en el centro.', {}],
        ['Un cuarto de vuelta en el sentido del reloj: 90°. Queda acostada.', { g: 90 }, '$90^\\circ$'],
        ['Media vuelta: 180°. Queda de cabeza.', { g: 180 }, '$180^\\circ$'],
        ['Tres cuartos, 270°, es lo mismo que un cuarto hacia el otro lado.', { g: 270 }, '$270^\\circ = -90^\\circ$'],
        ['Y con cuatro cuartos vuelve al principio. Ningún giro da el reflejo del espejo.', { g: 360 }, '$360^\\circ$'],
      ], 'Girar da vueltas; reflejar voltea. 270° a un lado es 90° al otro.'),
      xpHaz('dibujo', 'Deja la F como queda tras **cinco** cuartos de vuelta en el sentido del reloj. Gírala por la manija.', { dib: giro, v: { g: 0 }, cumple: v => v.g % 360 === 90, sol: { g: 90 }, alto: 212,
        manijas: [{ k: 'g', min: 0, max: 450, paso: 90, r: 11, en: v => [170 + 92 * Math.sin(v.g * Math.PI / 180), 105 - 92 * Math.cos(v.g * Math.PI / 180)], de: (x, y, v) => { const g = Math.atan2(x - 170, 105 - y) * 180 / Math.PI; return v.g + (((g - v.g) % 360) + 540) % 360 - 180; } }],
        lee: v => `$${v.g}^\\circ$`, dice: v => `${v.g / 90} ${v.g === 90 ? 'cuarto' : 'cuartos'} de vuelta. Cuatro cuartos no cambian nada.` }, 'Cinco cuartos son una vuelta completa y un cuarto más: queda igual que con 90°.')],
    ['Doblar y perforar',
      xpMira('dibujo', 'Tercera idea: cada doblez **duplica** las capas.', { dib: papel, v: { d: 0, ab: 0 }, alto: 195 }, [
        ['Una hoja sin doblar: una capa. Si se perfora, queda un hueco.', { ab: 1 }, '$1$'],
        ['Se dobla una vez por la mitad: dos capas. El mismo golpe deja dos huecos.', { d: 1 }, '$2$'],
        ['Dos dobleces: cuatro capas y cuatro huecos.', { d: 2 }, '$2 \\cdot 2 = 4$'],
        ['Tres dobleces: ocho. Cada doblez multiplica por 2.', { d: 3 }, '$2^3 = 8$'],
        ['Los huecos quedan en espejo a cada lado de cada doblez.', {}],
        ['Y si se perfora sobre un doblez, las dos capas unidas dejan un solo hueco: sale la mitad.', {}],
      ], 'Con d dobleces hay $2^d$ capas: cada perforación deja $2^d$ huecos.'),
      xpHaz('dibujo', 'Se hacen **dos** perforaciones en la hoja doblada y al abrirla hay 16 huecos. ¿Cuántos dobleces tenía?', { dib: papel, v: { d: 0, np: 2, ab: 1 }, metas: { d: 3 }, alto: 245, manijas: [{ k: 'd', min: 0, max: 5, paso: 1, et: 'dobleces' }],
        lee: v => `$2 \\cdot 2^{${v.d}} = ${2 * 2 ** v.d}$`, dice: v => `${2 ** v.d} ${v.d ? 'capas' : 'capa'} por 2 perforaciones: ${2 * 2 ** v.d} huecos.` }, '$16 = 2 \\cdot 8$: ocho capas, tres dobleces.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un espejo, un reloj de agujas sin números parece marcar las 10 en punto. Mueve la aguja corta del reloj real.', { dib: (v, K) => reloj(K, 90, 100, 66, 10, 'lg') + reloj(K, 250, 100, 66, v.h, 'la') + K.l(170, 24, 170, 176, 'lm d') + K.t(90, 188, 'en el espejo', 's tg') + K.t(250, 188, 'real', 's ta'), v: { h: 6 }, metas: { h: 2 }, alto: 200,
        manijas: [{ k: 'h', min: 0, max: 11, paso: 1, r: 10, en: v => XPK.at(250, 100, 38, 90 - v.h * 30), de: (x, y) => ((90 - Math.atan2(100 - y, x - 250) * 180 / Math.PI + 360) % 360) / 30 % 11.5 }],
        lee: v => `$${v.h || 12}\\!:\\!00$`, dice: () => 'El espejo cambia izquierda por derecha: la aguja a un lado del 12 se ve al otro.' }, 'La aguja real está igual de lejos del 12, al otro lado: son las 2. Juntas suman 12.')],
  ], 'El espejo voltea a la misma distancia, el giro da vueltas y cada doblez duplica las capas.');
}
;
//#archivo js/explora-pu-cd-1.js
// Preuniversitario · pu-cd-1 «Claves de sustitución» (Explora). Los ejemplos no son los de los ejercicios.
{
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', cif = (w, k) => [...w].map(l => ABC[(ABC.indexOf(l) + k + 26) % 26]).join('');
  // Disco: afuera el alfabeto normal; adentro, el corrido k lugares (debajo de A está la letra A + k).
  const disco = (v, K) => {
    let h = K.c(170, 118, 106, 'fn') + K.c(170, 118, 82, 'fn') + K.c(170, 118, 58, 'fn');
    for (let i = 0; i < 26; i++) { const a = 90 - i * 360 / 26, p = K.at(170, 118, 94, a), q = K.at(170, 118, 70, a + v.k * 360 / 26); h += K.t(p[0], p[1] + 4, ABC[i], 's') + K.t(q[0], q[1] + 4, ABC[i], 's ta'); }
    return h + K.t(170, 112, v.t ?? '', 's tm') + K.t(170, 134, v.c ?? '', 'ta');
  };
  const focos = (v, K) => [16, 8, 4, 2, 1].map((n, i) => K.c(50 + i * 60, 80, 22, v.b[i] === '1' ? 'fG' : 'fc') + K.t(50 + i * 60, 86, n, v.b[i] === '1' ? 'tc' : 'tm') + K.t(50 + i * 60, 126, v.b[i], 'b')).join('') + K.t(170, 34, v.p || '', 'ta');
  const tira = (v, K) => [...v.w].map((l, i) => { const x = 170 + (i - (v.w.length - 1) / 2) * 66; return K.r(x - 27, 34, 54, 48, 'fa', 10) + K.t(x, 66, l, 'B') + K.f(v.n, K.t(x, 112, ABC.indexOf(l) + 1, 'b tg')); }).join('') + K.t(170, 152, v.p || '', 'b ta');

  // El alfabeto como una regla numerada.
  const vAlfabeto = (v, K) => {
    const X = n => 14 + (n - 1) * 12.5, y = 120, c = x => Math.max(0, Math.min(1, x));
    let h = K.l(X(1) - 6, y, X(26) + 6, y, 'lm') + Array.from({ length: 26 }, (_, i) => K.l(X(i + 1), y - 4, X(i + 1), y + 4, 'lm')).join('') + K.t(X(1), y + 22, 'A=1', 's tm', 'start') + K.t(X(26), y + 22, 'Z=26', 's tm', 'end');
    [['S', 19, 'fa', 170], ['O', 15, 'fg', 134], ['L', 12, 'ff', 98]].forEach(([l, n, t, x0], i) => {
      const k = c(v.n - i * 0.0), x = K.lerp(x0 + (2 - i) * 0, X(n), c(v.n)), yy = K.lerp(40, 80, c(v.n));
      const sx = K.lerp([134, 170, 206][i], X(n), c(v.n));
      h += K.r(sx - 15, yy - 18, 30, 34, t, 7) + K.t(sx, yy + 5, l, 'b') + K.f(c(v.n), K.l(X(n), yy + 16, X(n), y - 6, 'la d') + K.t(X(n), y + 22, n, 's'));
    });
    let barras = '', x = 24;
    for (const [n, t] of [[19, 'fa'], [15, 'fg'], [12, 'ff']]) { barras += K.r(x, 158, n * 6.3 - 2, 26, t, 5) + K.t(x + n * 3.15, 176, n, 's'); x += n * 6.3; }
    h += K.f(c(v.s), barras + K.t(170, 210, '19 + 15 + 12 = 46', 'b ta'));
    return h + K.f(c(v.a), [['E', 5], ['J', 10], ['O', 15], ['T', 20], ['Y', 25]].map(([l, n]) => VV.chip(X(n) + (n === 25 ? -4 : 0), 20, `${l} ${n}`, 'fg')).join(''));
  };
  xpLec('pu-cd-1', [
    ['El alfabeto corrido',
      xpMira('dibujo', 'Empecemos por la idea: una clave antigua **corre** el alfabeto unos lugares.', { dib: disco, v: { k: 0, t: '', c: '' }, alto: 232 }, [
        ['Dos discos con el alfabeto. Sin girar, cada letra va consigo misma.', {}],
        ['Giramos el de adentro 5 lugares: ahora A va con F, B va con G.', { k: 5, t: 'A → F' }],
        ['Para cifrar SOL se busca cada letra afuera y se lee la de adentro: X, T, Q.', { t: 'SOL', c: 'XTQ' }],
        ['Para descifrar se hace al revés: de adentro hacia afuera. Se devuelven los 5 lugares.', { t: 'XTQ', c: 'SOL' }],
        ['Después de la Z sigue la A: la Y corrida 5 lugares es D.', { t: 'Y → D', c: '' }],
      ], 'Cifrar: avanzar k lugares. Descifrar: devolverse k. Después de Z sigue A.'),
      xpHaz('dibujo', 'En una clave, la H se cifra con N. Gira el disco de adentro hasta que coincidan.', { dib: (v, K) => disco({ k: v.k, t: 'MAR', c: cif('MAR', v.k) }, K), v: { k: 1 }, metas: { k: 6 }, alto: 232,
        manijas: [{ k: 'k', min: 0, max: 25, paso: 1, r: 10, en: v => XPK.at(170, 118, 44, 90 + v.k * 360 / 26), de: (x, y, v) => { const k = (Math.atan2(118 - y, x - 170) * 180 / Math.PI - 90) / (360 / 26); return v.k + ((((k - v.k) % 26) + 39) % 26) - 13; } }],
        lee: v => `$\\text{H} \\to \\text{${cif('H', v.k)}}$`, dice: v => `Corrido ${v.k} ${v.k === 1 ? 'lugar' : 'lugares'}: MAR se escribe ${cif('MAR', v.k)}.` }, 'De H a N hay 6 lugares: es la clave de todas las letras.')],
    ['Letras con valor',
      xpMira('dibujo', 'Segunda idea: otras claves cambian cada letra por su **número**.', { dib: vAlfabeto, v: { n: 0, s: 0, a: 0 }, alto: 222 }, [
        ['A vale 1, B vale 2… hasta Z, que vale 26. ¿Cuánto vale SOL?', {}],
        ['S es la letra 19, O es la 15 y L es la 12.', { n: 1 }],
        ['Se suman: 19 más 15 más 12 son 46.', { s: 1 }, '$19 + 15 + 12 = 46$'],
        ['Atajo para contar: E es 5, J es 10, O es 15, T es 20 y Y es 25.', { a: 1 }],
      ], 'Memoriza E 5, J 10, O 15, T 20 y cuenta desde la más cercana.'),
      xpHaz('fichas', 'Pon el valor de cada letra de MESA y el total.', { slots: [0, 1, 2, 3].map(i => ({ x: 46 + i * 62, y: 92, w: 56 })).concat([{ x: 302, y: 92, w: 64, et: 'total' }]), fichas: ['13', '5', '19', '1', '38', '37', '12'], meta: ['13', '5', '19', '1', '38'], alto: 140, fondo: K => [...'MESA'].map((l, i) => K.t(46 + i * 62, 58, l, 'B ta')).join(''), pista: 'M está después de la J (10): K 11, L 12, M 13.' }, '$13 + 5 + 19 + 1 = 38$.')],
    ['Bombillos: el binario',
      xpMira('dibujo', 'Tercera idea: con **bombillos** prendidos y apagados se escribe cualquier número.', { dib: focos, v: { b: '00000', p: '' }, alto: 150 }, [
        ['Cinco bombillos que valen 16, 8, 4, 2 y 1. Cada uno vale el doble del de su derecha.', {}],
        ['Prendemos el 8, el 4 y el 1: suman 13.', { b: '01101', p: '8 + 4 + 1 = 13' }, '$01101 \\to 13$'],
        ['Para escribir el 6: ¿cabe el 16? No. ¿El 8? No. El 4 sí, y quedan 2.', { b: '00100', p: '6 − 4 = 2' }],
        ['El 2 también: 4 más 2 son 6. Cada número se escribe de una sola manera.', { b: '00110', p: '4 + 2 = 6' }, '$00110 \\to 6$'],
      ], 'Empieza por el bombillo más grande que quepa y sigue con lo que falta.'),
      xpHaz('rejilla', 'Prende los bombillos que suman 19.', { f: 1, c: 5, cw: 60, ch: 56, celda: (i) => String([16, 8, 4, 2, 1][i]), unoAUno: true, meta: [0, 3, 4], lee: c => `$${[16, 8, 4, 2, 1].filter((_, i) => c[i]).join(' + ') || 0} = ${[16, 8, 4, 2, 1].reduce((a, n, i) => a + n * c[i], 0)}$`, dice: c => `El tablero dice ${c.join(' ')}.` }, '$16 + 2 + 1 = 19$: se escribe 1 0 0 1 1.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Cada letra se cambió por la que está 2 lugares después. Descifra NWB: ¿qué palabra era?', { slots: [0, 1, 2].map(i => ({ x: 108 + i * 64, y: 104, w: 56 })), fichas: ['L', 'U', 'Z', 'P', 'Y', 'D', 'A'], meta: ['L', 'U', 'Z'], alto: 136, fondo: K => [...'NWB'].map((l, i) => K.t(108 + i * 64, 44, l, 'B tg') + K.ar(108 + i * 64, 54, 108 + i * 64, 78, 'lm')).join(''), pista: 'Descifrar es devolverse 2. Antes de la A está la Z.' }, 'N − 2 = L, W − 2 = U y B − 2 = Z: LUZ.')],
  ], 'Correr el alfabeto, sumar el valor de las letras y prender bombillos que duplican.');
}
;
//#archivo js/explora-pu-cd-2.js
// Preuniversitario · pu-cd-2 «Deducir la regla» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Máquina con varios ejemplos (entrada → salida) y una pregunta.
  const maq = (v, K) => v.e.map(([a, b], i) => K.t(90, 42 + i * 40, a, 'b') + K.ar(112, 36 + i * 40, 142, 36 + i * 40, 'lm') + K.r(146, 20 + i * 40, 48, 32, 'fa', 9) + K.t(170, 41 + i * 40, '?', 'tm') + K.ar(198, 36 + i * 40, 228, 36 + i * 40, 'lm') + K.t(252, 42 + i * 40, b, 'b ta')).join('') + K.t(170, 34 + v.e.length * 40, v.p || '', 'tg');
  const slots = (n, y) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * 64, y, w: 56 }));
  const ej = (K, y, a, b) => K.t(120, y, a, 'b') + K.ar(156, y - 6, 188, y - 6, 'lm') + K.t(226, y, b, 'b ta');

  // Las letras cambian de puesto: 1 con 2 y 3 con 4.
  const vPuestos = (v, K) => {
    const X = i => 74 + i * 64, ficha = (x, y, s, t) => K.r(x - 25, y - 25, 50, 50, t, 10) + K.t(x, y + 7, s, 'b');
    const par = (a, b, p, l1, l2, t) => { const arco = 34 * Math.sin(Math.PI * p); return ficha(K.lerp(X(a), X(b), p), 104 - arco, l1, t) + ficha(K.lerp(X(b), X(a), p), 104 + arco * 0.6, l2, t); };
    let h = K.t(170, 24, 'LAGO → ALOG', 'b ta') + [0, 1, 2, 3].map(i => `<rect class="xf fn d" x="${X(i) - 29}" y="75" width="58" height="58" rx="12"/>` + K.t(X(i), 170, i + 1, 's tm')).join('') + par(0, 1, v.p, 'L', 'A', 'fa') + par(2, 3, v.q, 'G', 'O', 'fg');
    const doble = (a, b, cls) => K.pl([[X(a), 180], [X(a), 188], [X(b), 188], [X(b), 180]], cls);
    return h + K.f(v.p, doble(0, 1, 'la gr')) + K.f(v.q, doble(2, 3, 'lg gr')) + K.f(v.r, K.t(170, 212, 'regla: 1 ↔ 2  y  3 ↔ 4', 'b tg'));
  };
  xpLec('pu-cd-2', [
    ['La máquina de números',
      xpMira('dibujo', 'Empecemos por la idea: una regla se adivina con un ejemplo y se **comprueba** con los demás.', { dib: maq, v: { e: [['23', '6'], ['41', '4'], ['15', '5']], p: '' }, alto: 165 }, [
        ['Una máquina recibe 23 y entrega 6. ¿Qué hizo?', {}],
        ['Con un solo ejemplo hay muchas reglas: 23 menos 17, o 2 por 3…', { p: '¿23 − 17? ¿2 · 3?' }],
        ['Probamos «restar 17» con el segundo: 41 menos 17 son 24, no 4. Se descarta.', { p: '41 − 17 = 24 ✗' }],
        ['Probamos «multiplicar las cifras»: 4 por 1 son 4. Sirve.', { p: '4 · 1 = 4 ✓' }],
        ['Y con 15: 1 por 5 son 5. Cumple con todos: esa es la regla.', { p: '1 · 5 = 5 ✓' }],
      ], 'Propón una regla con un ejemplo y pruébala con **todos**. Si falla en uno, se descarta.'),
      xpHaz('fichas', 'Una máquina hace 2 → 5, 4 → 17 y 5 → 26. ¿Qué entrega con el 7? Pon la cuenta y el resultado.', { slots: [{ x: 100, y: 138, w: 110, et: 'cuenta' }, { x: 246, y: 138, w: 84, et: 'resultado' }], fichas: ['7·7+1', '7·4+1', '50', '29', '36'], meta: ['7·7+1', '50'], alto: 186, fondo: K => ej(K, 34, 2, 5) + ej(K, 66, 4, 17) + ej(K, 98, 5, 26), pista: '2 · 2 + 1, 4 · 4 + 1… ¿y con 7?' }, 'La regla es multiplicar por sí mismo y sumar 1: $49 + 1 = 50$.')],
    ['Letras que cambian de puesto',
      xpMira('dibujo', 'Segunda idea: a veces las letras son las mismas, pero **cambian de puesto**.', { dib: vPuestos, v: { p: 0, q: 0, r: 0 }, alto: 222 }, [
        ['LAGO se escribe ALOG. Están las mismas cuatro letras: solo se movieron.', {}],
        ['Mira los puestos: la primera y la segunda se intercambiaron.', { p: 1 }],
        ['La tercera y la cuarta también.', { q: 1 }],
        ['La regla habla de puestos, no de letras. Sirve para cualquier palabra de cuatro.', { r: 1 }],
      ], 'Si las letras son las mismas, numera los puestos y mira a dónde va cada uno.'),
      xpHaz('fichas', 'En ese código, LAGO se escribe ALOG. Escribe SOPA.', { slots: slots(4, 70), fichas: ['S', 'O', 'P', 'A'], meta: ['O', 'S', 'A', 'P'], alto: 106, fondo: K => K.t(170, 30, 'SOPA', 'b'), pista: 'Se cambian la 1 con la 2 y la 3 con la 4.' }, 'SOPA pasa a OSAP.')],
    ['El corrimiento que crece',
      xpMira('dibujo', 'Tercera idea: a veces cada letra avanza una **cantidad distinta**.', { dib: (v, K) => [...'SOL'].map((l, i) => { const x = 100 + i * 70, d = ['T', 'Q', 'O'][i]; return K.t(x, 50, l, 'B') + K.f(v['a' + i], K.ar(x, 60, x, 100, 'lm') + K.t(x + 18, 86, `+${i + 1}`, 'tg') + K.t(x, 130, d, 'B ta')); }).join(''), v: { a0: 0, a1: 0, a2: 0 }, alto: 150 }, [
        ['SOL se escribe TQO. ¿Es un corrimiento fijo? Vamos letra por letra.', {}],
        ['De S a T hay 1 lugar.', { a0: 1 }],
        ['De O a Q hay 2. Ya no es fijo.', { a1: 1 }],
        ['De L a O hay 3. La regla: la primera avanza 1, la segunda 2, la tercera 3.', { a2: 1 }],
      ], 'Escribe cuánto avanza cada letra: si no es igual, busca el patrón de los avances.'),
      xpHaz('fichas', 'Con esa regla (avanzar 1, 2, 3…), cifra la palabra MAR.', { slots: slots(3, 96), fichas: ['N', 'C', 'U', 'B', 'S', 'T'], meta: ['N', 'C', 'U'], alto: 130, fondo: K => [...'MAR'].map((l, i) => K.t(106 + i * 64, 42, l, 'B') + K.t(126 + i * 64, 62, `+${i + 1}`, 's tg')).join(''), pista: 'M avanza 1, A avanza 2 y R avanza 3.' }, 'M → N, A → C y R → U: NCU.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'PAN se escribe ▲●■ y PAZ se escribe ▲●◆. Escribe ZAPA con los mismos símbolos.', { slots: slots(4, 96), fichas: ['▲', '●', '●', '■', '◆', '▲'], meta: ['◆', '●', '▲', '●'], alto: 130, fondo: K => [...'ZAPA'].map((l, i) => K.t(74 + i * 64, 50, l, 'B')).join(''), pista: 'P y A son iguales en las dos palabras; lo que cambia es N y Z.' }, 'Z ◆, A ●, P ▲ y A ●: ◆●▲●.')],
  ], 'Proponer y comprobar, mirar puestos, medir avances y comparar lo que cambia.');
}
;
//#archivo js/explora-pu-gr-1.js
// Preuniversitario · pu-gr-1 «Leer gráficas» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 10) / 10);
  // Barras con eje: vals, hi, paso.
  const Y0 = 172, H = 140;
  const barras = (v, K) => {
    const n = v.vals.length, w = 250 / n, Y = x => Y0 - x / v.hi * H; let h = '';
    for (let k = 0; k <= v.hi; k += v.st) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
    v.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === v.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, v.rot[i], 's'); });
    return h + (v.lin != null ? K.l(60, Y(v.lin), 320, Y(v.lin), 'lg d') : '') + (v.nota ? K.t(190, 22, v.nota, 'tg') : '');
  };
  const cambio = (v, K) => { const Y = x => 170 - x * v.u; return K.l(40, 170, 300, 170, 'lm') + K.r(70, Y(v.a), 70, 170 - Y(v.a), 'fa') + K.r(200, Y(v.b), 70, 170 - Y(v.b), 'fg') + K.l(70, Y(v.a), 290, Y(v.a), 'lm d') + K.t(105, 188, `antes ${N(v.a)}`, 's') + K.t(235, 188, `ahora ${N(v.b)}`, 's') + K.f(v.f ?? 1, K.t(170, Y(Math.max(v.a, v.b)) - 12 < 14 ? 14 : Y(Math.max(v.a, v.b)) - 12, v.txt || '', 'tf')); };
  const COL = ['fa', 'fg', 'ff', 'fc'];
  const torta = (v, K) => { let a = 90, h = ''; v.p.forEach((x, i) => { const b = a - x * 3.6; h += K.sec(150, 104, 84, b, a, COL[i]); const m = K.at(150, 104, 56, (a + b) / 2); h += x > 7 ? K.t(m[0], m[1] + 5, v.r[i] ?? '', 's') : ''; a = b; }); return h + K.t(250, 40, v.t || '', 'tm', 'start'); };

  xpLec('pu-gr-1', [
    ['Leer el eje',
      xpMira('dibujo', 'Empecemos por la idea: antes de mirar las barras, mira **el eje**.', { dib: barras, v: { vals: [30, 60, 20, 40], hi: 70, st: 10, rot: ['ene', 'feb', 'mar', 'abr'], on: -1, nota: '' }, alto: 195 }, [
        ['Las ventas de cuatro meses. El eje de la izquierda va de 10 en 10.', {}],
        ['La barra de febrero llega hasta la línea del 60: se vendieron 60.', { on: 1, nota: '60' }],
        ['La de marzo llega a 20. Febrero superó a marzo por 40.', { on: 2, nota: '60 − 20 = 40' }, '$60 - 20 = 40$'],
        ['Para el total se suman todas: 30, 60, 20 y 40 son 150.', { on: -1, nota: '150' }, '$30 + 60 + 20 + 40 = 150$'],
        ['Fíjate siempre en cuánto vale cada línea: no siempre es de uno en uno.', { nota: '' }],
      ], 'Primero la escala del eje, luego la punta de cada barra.'),
      xpHaz('dibujo', 'Pasa la tabla a la gráfica: A = 15, B = 35, C = 25. Arrastra la punta de cada barra.', { dib: (v, K) => barras({ vals: [v.a, v.b, v.c], hi: 40, st: 10, rot: ['A', 'B', 'C'], on: -1 }, K), v: { a: 5, b: 5, c: 5 }, metas: { a: 15, b: 35, c: 25 }, alto: 195,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 40, paso: 5, r: 10, en: v => [66 + (i + 0.5) * 250 / 3, Y0 - v[k] / 40 * H], de: (x, y) => (Y0 - y) / H * 40 })),
        lee: v => `$${v.a}, \\; ${v.b}, \\; ${v.c}$`, dice: () => 'El eje va de 10 en 10: el 15 queda a mitad entre 10 y 20.' }, 'Los números que no tienen línea van a mitad de camino.')],
    ['¿Cuánto cambió, en porcentaje?',
      xpMira('dibujo', 'Segunda idea: el cambio se compara con **lo que había antes**.', { dib: cambio, v: { a: 40, b: 40, u: 1.9, txt: '', f: 1 }, alto: 200 }, [
        ['Un negocio vendía 40.', {}],
        ['Ahora vende 60. Aumentó 20 unidades.', { b: 60, txt: '+20' }, '$60 - 40 = 20$'],
        ['20 es la mitad de 40: aumentó el 50 %.', { txt: '+50 %' }, '$\\tfrac{20}{40} = 50\\,\\%$'],
        ['Al revés, si de 60 baja a 40, pierde 20 de 60: la tercera parte.', { a: 60, b: 40, txt: '−33.3 %' }, '$\\tfrac{20}{60} \\approx 33.3\\,\\%$'],
        ['La misma diferencia, distinto porcentaje: depende de dónde se empieza.', {}],
      ], 'Variación porcentual = cambio ÷ valor de **antes**.'),
      xpHaz('dibujo', 'Antes se vendían 50. Arrastra la barra de ahora hasta que el aumento sea del 30 %.', { dib: cambio, v: { a: 50, b: 55, u: 1.6, f: 0 }, metas: { b: 65 }, alto: 200, manijas: [{ k: 'b', min: 10, max: 95, paso: 5, r: 11, en: v => [235, 170 - v.b * 1.6], de: (x, y) => (170 - y) / 1.6 }],
        lee: v => `$\\tfrac{${v.b} - 50}{50} = ${Math.round((v.b - 50) / 50 * 100)}\\,\\%$`, dice: v => (v.b >= 50 ? `Aumentó ${v.b - 50} sobre 50.` : `Bajó ${50 - v.b} sobre 50.`) }, 'El 30 % de 50 son 15: $50 + 15 = 65$.')],
    ['La torta',
      xpMira('dibujo', 'Tercera idea: en una gráfica circular, **toda la vuelta** es el 100 %.', { dib: torta, v: { p: [100, 0, 0], r: ['100 %', '', ''], t: '360°' }, alto: 205 }, [
        ['La torta completa es el 100 % y da toda la vuelta: 360°.', {}, '$100\\,\\% = 360^\\circ$'],
        ['La mitad es el 50 % y mide 180°.', { p: [50, 50, 0], r: ['50 %', '50 %', ''], t: '180°' }, '$50\\,\\% = 180^\\circ$'],
        ['Un cuarto es el 25 %: un ángulo recto, 90°.', { p: [25, 75, 0], r: ['25 %', '75 %', ''], t: '90°' }, '$25\\,\\% = 90^\\circ$'],
        ['Cada 1 % son 3.6°. El 40 % mide 40 por 3.6: 144°.', { p: [40, 60, 0], r: ['40 %', '60 %', ''], t: '144°' }, '$40 \\cdot 3.6^\\circ = 144^\\circ$'],
      ], 'El 100 % son 360°, así que cada 1 % son 3.6°.'),
      xpHaz('dibujo', 'De 150 personas, 45 prefieren el café. Abre el sector del café hasta su tamaño.', { dib: (v, K) => torta({ p: [v.g / 3.6, 100 - v.g / 3.6], r: ['café', ''], t: `${v.g}°` }, K), v: { g: 36 }, metas: { g: 108 }, alto: 205,
        manijas: [{ k: 'g', min: 18, max: 342, paso: 18, r: 10, en: v => XPK.at(150, 104, 84, 90 - v.g), de: (x, y, v) => { const g = ((90 - Math.atan2(104 - y, x - 150) * 180 / Math.PI) % 360 + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 342 : 18) : g; } }],
        lee: v => `$${N(v.g / 3.6)}\\,\\% \\text{ de } 150 = ${N(v.g / 360 * 150)}$`, dice: v => `${v.g}° son el ${N(v.g / 3.6)} % de la vuelta.` }, '45 de 150 son el 30 %: $30 \\cdot 3.6^\\circ = 108^\\circ$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Las ventas fueron 10, 15, 21 y 28. Pon el aumento en porcentaje de cada tramo.', { slots: [0, 1, 2].map(i => ({ x: 80 + i * 90, y: 142, w: 76, et: ['10 → 15', '15 → 21', '21 → 28'][i] })), fichas: ['50 %', '40 %', '33 %', '5 %', '70 %'], meta: ['50 %', '40 %', '33 %'], alto: 190, fondo: K => K.pl([[60, 100], [140, 82], [220, 60], [300, 34]], 'la gr') + [[60, 100, 10], [140, 82, 15], [220, 60, 21], [300, 34, 28]].map(([x, y, t]) => K.c(x, y, 4, 'fA') + K.t(x, y - 10, t, 's')).join(''), pista: 'Divide cada aumento, 5, 6 y 7, entre el valor de antes.' }, '$\\tfrac{5}{10}$, $\\tfrac{6}{15}$ y $\\tfrac{7}{21}$: el último sube más unidades, pero el primero sube más en porcentaje.')],
  ], 'Mirar la escala, comparar con lo de antes y repartir los 360° de la torta.');
}
;
//#archivo js/explora-pu-gr-2.js
// Preuniversitario · pu-gr-2 «Promedio, mediana y moda» (Explora). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Barras que se nivelan: t = 0 los datos, t = 1 todos en el promedio.
  const nivel = (v, K) => { const d = v.d, n = d.length, m = d.reduce((a, b) => a + b, 0) / n, u = 12, w = 220 / n; let h = K.l(40, 170, 300, 170, 'lm'); d.forEach((x, i) => { const y = x + (m - x) * v.t; h += K.r(60 + i * w + 5, 170 - y * u, w - 10, y * u, 'fa', 3) + K.t(60 + (i + 0.5) * w, 188, v.t > 0.98 ? N(m) : x, 's'); }); return h + K.f(v.l, K.l(50, 170 - m * u, 296, 170 - m * u, 'lg d') + K.t(300, 170 - m * u + 5, N(m), 'tg', 'start')); };
  const fila = (n, y = 84) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * 60, y, w: 52 }));
  // Balanza: grupos de n personas sentadas en su valor, y el apoyo.
  const bal = (v, K) => { const X = x => 30 + x * 28, y = 130; let h = K.l(X(0), y, X(10), y, 'gr'); for (let k = 0; k <= 10; k++) h += K.l(X(k), y, X(k), y + 5, 'lm') + K.t(X(k), y + 20, k, 's tm'); v.g.forEach(([n, x], j) => { for (let i = 0; i < n; i++) h += K.c(X(x), y - 10 - i * 17, 8, j ? 'fG' : 'fA'); }); return h + K.f(v.a ?? 1, K.p([[X(v.x), y + 26], [X(v.x) - 14, y + 50], [X(v.x) + 14, y + 50]], 'fF')); };

  // Cinco salarios: ordenarlos, el del medio, el repetido y la línea del promedio.
  const vMedidas = (v, K) => {
    const datos = [[30, 4], [3, 1], [5, 3], [3, 2], [2, 0]], base = 168, H = x => x * 4, X = i => 58 + i * 56, e = Math.round(v.e);
    let h = K.l(20, base, 320, base, 'lm');
    datos.forEach(([val, orden], i) => {
      const x = K.lerp(X(i), X(orden), v.o), t = (e === 1 && orden === 2) || (e === 2 && val === 3) ? 'fg' : (e === 3 && val === 30) ? 'ff' : 'fa';
      h += K.r(x - 20, base - H(val), 40, H(val), t, 5) + K.t(x, base - H(val) - 7, val, '') + (e === 1 && orden === 2 ? VV.punto(x, base + 10, 'fG', 3) : '');
    });
    h += K.f(v.m, K.l(20, base - 8.6 * 4, 320, base - 8.6 * 4, 'lf gr d') + K.t(24, base - 8.6 * 4 - 8, '8.6', 'tf', 'start'));
    return h + K.t(170, 20, ['en orden', 'mediana: 3, el del medio', 'moda: 3, el más repetido', 'promedio: 43 ÷ 5 = 8.6', 'promedio 8.6 · mediana 3'][e], 'b ta') + K.f(v.o, K.t(170, 196, 'de menor a mayor', 's tm'));
  };
  xpLec('pu-gr-2', [
    ['Promedio: nivelar',
      xpMira('dibujo', 'Empecemos por la idea: el promedio es **repartir por igual**.', { dib: nivel, v: { d: [2, 8, 5, 9], t: 0, l: 0 }, alto: 200 }, [
        ['Cuatro amigos tienen 2, 8, 5 y 9 láminas.', {}],
        ['Las juntan todas: son 24.', {}, '$2 + 8 + 5 + 9 = 24$'],
        ['Y las reparten por igual: a cada uno le tocan 6. Ese es el promedio.', { t: 1, l: 1 }, '$24 \\div 4 = 6$'],
        ['Lo que les sobra a unos llena lo que les falta a otros.', { t: 0 }],
        ['Nadie tenía 6: el promedio no tiene que ser uno de los datos.', {}],
      ], 'Promedio = suma de todos ÷ cuántos son. Es el nivel donde todo queda parejo.'),
      xpHaz('dibujo', 'Los datos son 5, 10, 6 y uno más. Súbelo hasta que el promedio sea 8.', { dib: (v, K) => nivel({ d: [5, 10, 6, v.x], t: 0, l: 1 }, K), v: { x: 1 }, metas: { x: 11 }, alto: 200, manijas: [{ k: 'x', min: 0, max: 13, paso: 1, r: 10, en: v => [60 + 3.5 * 55, 170 - v.x * 12], de: (x, y) => (170 - y) / 12 }],
        lee: v => `$\\tfrac{5 + 10 + 6 + ${v.x}}{4} = ${N((21 + v.x) / 4)}$`, dice: v => `La suma va en ${21 + v.x}. Para promedio 8 con 4 datos debe ser 32.` }, '$4 \\cdot 8 = 32$ y $32 - 21 = 11$.')],
    ['Mediana y moda',
      xpMira('dibujo', 'Segunda idea: la **mediana** es el del medio y la **moda**, el más repetido.', { dib: vMedidas, v: { o: 0, m: 0, e: 0 }, alto: 206 }, [
        ['Cinco salarios. Para la mediana hay que ponerlos en orden.', { o: 1 }],
        ['La mediana es el del medio: dos a un lado y dos al otro. Es 3.', { e: 1 }],
        ['La moda es el que más se repite: también 3.', { e: 2 }],
        ['El promedio es 43 entre 5: 8.6. El 30 lo jala hacia arriba.', { e: 3, m: 1 }, '$43 \\div 5 = 8.6$'],
        ['Un dato exagerado mueve el promedio, pero casi no mueve la mediana.', { e: 4 }],
      ], 'Mediana: ordena y toma el del medio (con cantidad par, el promedio de los dos del medio). Moda: el más repetido.'),
      xpHaz('fichas', 'Los datos son 9, 3, 14, 3, 6 y 7. Pon el promedio, la mediana y la moda.', { slots: [{ x: 62, y: 58, w: 92, et: 'promedio' }, { x: 170, y: 58, w: 92, et: 'mediana' }, { x: 278, y: 58, w: 92, et: 'moda' }], fichas: ['7', '6.5', '3', '6', '14', '8.5'], meta: ['7', '6.5', '3'], alto: 106, pista: 'Ordena: 3, 3, 6, 7, 9, 14. Hay dos en el medio.' }, 'Suma 42 entre 6 es 7; en el medio están 6 y 7: 6.5; y el 3 se repite.')],
    ['No todos pesan igual',
      xpMira('dibujo', 'Tercera idea: si un grupo es más grande, **jala más** el promedio.', { dib: bal, v: { g: [[1, 2], [1, 10]], x: 6, a: 1 }, alto: 190 }, [
        ['Una persona con 2 y otra con 10. La tabla se equilibra en el centro: 6.', {}, '$\\tfrac{2 + 10}{2} = 6$'],
        ['Si en el 10 hay tres personas, el equilibrio se corre hacia ellas.', { g: [[1, 2], [3, 10]], x: 8 }],
        ['Cada una cuenta: 2 más tres veces 10 son 32, entre cuatro personas, 8.', {}, '$\\tfrac{2 + 3 \\cdot 10}{4} = 8$'],
        ['No es el promedio de 2 y 10: hay que multiplicar cada valor por cuántos lo tienen.', {}, '$8 \\neq 6$'],
      ], 'Promedio de grupos: (valor × cuántos) de cada grupo, sumado, entre el total de personas.'),
      xpHaz('dibujo', 'Un grupo de 1 persona sacó 3 y otro de 3 personas sacó 7. Mueve el apoyo al punto de equilibrio.', { dib: (v, K) => bal({ g: [[1, 3], [3, 7]], x: v.x }, K), v: { x: 4 }, metas: { x: 6 }, alto: 190, manijas: [{ k: 'x', min: 0, max: 10, paso: 0.5, r: 11, en: v => [30 + v.x * 28, 172], de: x => (x - 30) / 28 }],
        lee: () => '$\\tfrac{1 \\cdot 3 + 3 \\cdot 7}{4}$', dice: v => (v.x < 6 ? 'Todavía pesa más el lado del 7: córrelo hacia allá.' : v.x > 6 ? 'Te pasaste: ahora pesa más el lado del 3.' : 'En equilibrio.') }, '$\\tfrac{3 + 21}{4} = 6$, más cerca del grupo grande.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'El promedio de 5 números es 12. Se quita uno y el promedio de los que quedan es 11. Pon las dos sumas y el que se quitó.', { slots: [{ x: 62, y: 58, w: 92, et: 'suma de 5' }, { x: 170, y: 58, w: 92, et: 'suma de 4' }, { x: 278, y: 58, w: 92, et: 'se quitó' }], fichas: ['60', '44', '16', '1', '55', '48'], meta: ['60', '44', '16'], alto: 106, pista: 'Suma = promedio por cuántos son: 5 · 12 y 4 · 11.' }, '$60 - 44 = 16$.')],
  ], 'Nivelar, ordenar para hallar el del medio, contar repetidos y dejar que el grupo grande pese más.');
}
;
//#archivo js/explora-pu-gr-3.js
// Preuniversitario · pu-gr-3 «Qué se puede concluir» (Explora). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Dos barras con el eje empezando en f.
  const eje = (v, K) => { const H = 136, Y = x => 170 - Math.max(0, (x - v.f) / (v.top - v.f)) * H; return [0, 0.5, 1].map(t => { const x = v.f + (v.top - v.f) * t; return K.l(60, Y(x), 310, Y(x), 'ls') + K.t(52, Y(x) + 4, Math.round(x), 's tm', 'end'); }).join('') + K.r(90, Y(v.a), 70, 170 - Y(v.a), 'fa') + K.r(210, Y(v.b), 70, 170 - Y(v.b), 'fg') + K.t(125, 188, `A: ${v.a}`, 's') + K.t(245, 188, `B: ${v.b}`, 's'); };
  const grupo = (K, x, y, n, k, cols, u, cls) => { let h = ''; for (let i = 0; i < n; i++) h += K.c(x + (i % cols) * u, y + Math.floor(i / cols) * u, u * 0.36, i < k ? cls : 'fc'); return h; };
  // Ciudad de 10 × 10: al oeste casi todos opinan que sí. La muestra es un rectángulo o un puñado repartido.
  const SI = i => (i % 10) < (Math.floor(i / 10) % 2 ? 4 : 5), REP = [3, 12, 18, 27, 34, 41, 50, 59, 66, 72, 75, 88, 93, 97, 9, 20];
  const ciudad = (v, K) => { let h = ''; for (let i = 0; i < 100; i++) { const x = 70 + (i % 10) * 18, y = 18 + Math.floor(i / 10) * 17, en = v.m < 0.5 ? false : v.m < 1.5 ? i % 10 < 4 && i < 40 : REP.includes(i); h += K.c(x, y, 5.5, SI(i) ? 'fA' : 'fG') + (en ? K.c(x, y, 8.5, 'fn') : ''); } return h + K.t(258, 80, v.p || '', 'ta', 'start') + K.t(258, 104, v.q || '', 's tm', 'start'); };
  const Z = (a, b) => [{ x: 88, y: 76, w: 160, h: 112, n: 4, et: a, ey: -62 }, { x: 252, y: 76, w: 160, h: 112, n: 4, et: b, ey: -62 }];

  xpLec('pu-gr-3', [
    ['El eje que engaña',
      xpMira('dibujo', 'Empecemos por la idea: si el eje no empieza en 0, la diferencia **se agranda**.', { dib: eje, v: { a: 96, b: 100, f: 94, top: 102 }, alto: 200 }, [
        ['La barra B parece tres veces más alta que la A.', {}],
        ['Pero mira el eje: empieza en 94, no en 0.', {}],
        ['Bajemos el eje hasta 0. Las barras casi son iguales: 96 y 100.', { f: 0 }],
        ['La diferencia es de 4, apenas un poco más del 4 %.', {}, '$\\tfrac{4}{96} \\approx 4.2\\,\\%$'],
      ], 'Antes de comparar alturas, mira dónde empieza el eje. Compara los números, no el dibujo.'),
      xpHaz('dibujo', 'A vende 60 y B vende 70. Sube el piso del eje hasta que B **parezca** el doble de alta que A.', { dib: eje, v: { a: 60, b: 70, f: 0, top: 72 }, metas: { f: 50 }, alto: 250, manijas: [{ k: 'f', min: 0, max: 58, paso: 2, et: 'el eje empieza en' }],
        lee: v => `$\\tfrac{70 - ${v.f}}{60 - ${v.f}} = ${N((70 - v.f) / (60 - v.f))}$`, dice: v => `Con el piso en ${v.f}, las barras miden ${60 - v.f} y ${70 - v.f}.` }, 'Con el piso en 50 miden 10 y 20: parece el doble, y en realidad es un 17 % más.')],
    ['Cantidad no es proporción',
      xpMira('dibujo', 'Segunda idea: para comparar grupos de **distinto tamaño**, usa la proporción.', { dib: (v, K) => grupo(K, 40, 50, 40, 20, 8, 15, 'fA') + grupo(K, 190, 50, 100, 30, 10, 15, 'fG') + K.t(92, 30, '20 de 40', 'ta') + K.t(258, 30, '30 de 100', 'tg') + K.f(v.p, K.t(92, 146, '50 %', 'b ta') + K.t(258, 216, '30 %', 'b tg')), v: { p: 0 }, alto: 225 }, [
        ['En un salón, 20 tocan guitarra. En otro, 30. ¿Dónde hay más afición?', {}],
        ['30 es más que 20, pero el segundo salón es mucho más grande.', {}],
        ['Miremos de cada cien: 20 de 40 es la mitad; 30 de 100 es el 30 %.', { p: 1 }, '$\\tfrac{20}{40} = 50\\,\\% \\quad \\tfrac{30}{100} = 30\\,\\%$'],
        ['En proporción, hay más afición en el salón pequeño.', {}],
      ], 'La cantidad cuenta cuántos; la proporción dice cuántos **de cada cien**.'),
      xpHaz('fichas', 'En el barrio P reciclan 24 de 80 casas; en el Q, 18 de 45. Pon los porcentajes y dónde es mayor la proporción.', { slots: [{ x: 62, y: 58, w: 92, et: 'barrio P' }, { x: 170, y: 58, w: 92, et: 'barrio Q' }, { x: 278, y: 58, w: 92, et: 'mayor en' }], fichas: ['30 %', '40 %', 'P', 'Q', '24 %', '18 %'], meta: ['30 %', '40 %', 'Q'], alto: 106, pista: 'Divide cada cantidad entre el total de su barrio.' }, '$\\tfrac{24}{80} = 30\\,\\%$ y $\\tfrac{18}{45} = 40\\,\\%$: recicla más, en proporción, el Q.')],
    ['¿A quién se le preguntó?',
      xpMira('dibujo', 'Tercera idea: una **muestra** sirve si se parece a todos.', { dib: ciudad, v: { m: 0, p: '', q: '' }, alto: 190 }, [
        ['Una ciudad de 100 personas. Las verdes dicen que sí: son 45.', { p: '45 %', q: 'de verdad' }],
        ['Un periodista pregunta solo en un barrio, arriba a la izquierda.', { m: 1, p: '', q: '' }],
        ['Allí todos dicen que sí. Anuncia: «el 100 % está de acuerdo».', { p: '100 %', q: 'según él' }],
        ['Si escoge personas por toda la ciudad, al azar, se acerca mucho más.', { m: 2, p: '7 de 16', q: 'el 44 %' }, '$\\tfrac{7}{16} \\approx 44\\,\\%$'],
        ['Una muestra de un solo lugar no representa a todos, aunque sea grande.', {}],
      ], 'Una muestra representa a todos si se escoge al azar y de todas partes.'),
      xpHaz('fichas', 'Se quiere saber cuánto leen **todos** los estudiantes de un colegio. ¿Qué muestras sirven?', { slots: Z('sirve', 'no sirve'), fichas: ['en la biblioteca', 'lista al azar', 'solo grado once', 'sorteo en todos'], meta: [['lista al azar', 'sorteo en todos'], ['en la biblioteca', 'solo grado once']], alto: 138, pista: '¿Todos tienen la misma oportunidad de salir?' }, 'En la biblioteca y en un solo grado quedan por fuera muchos; el azar por todo el colegio no.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A 200 clientes escogidos al azar se les preguntó: 120 prefieren té. ¿Qué se concluye de esos datos?', { slots: Z('se concluye', 'no se concluye'), fichas: ['60 % de la muestra', 'todos toman té', '80 no lo prefieren', 'es por el frío'], meta: [['60 % de la muestra', '80 no lo prefieren'], ['todos toman té', 'es por el frío']], alto: 138, pista: 'Los datos dicen cuántos; no dicen por qué, ni hablan de todos.' }, '120 de 200 es el 60 % y 80 no lo eligieron. Ni el motivo ni «todos» salen de esos números.')],
  ], 'Mirar el eje, comparar proporciones y preguntar a quién se le preguntó.');
}
;
//#archivo js/explora-pu-se-1.js
// Preuniversitario · pu-se-1 «Sucesiones numéricas» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Términos en fichas con arcos que dicen qué pasa de uno a otro (v.op: rótulos; v.d, v.d2: qué tanto se ven).
  const suc = (v, K) => {
    const T = v.t, n = T.length, w = Math.min(58, 320 / n), X = i => 170 + (i - (n - 1) / 2) * w; let h = '';
    T.forEach((t, i) => { const c = v.col ? ['fa', 'fg'][i % 2] : t === '?' ? 'fg' : 'fa'; h += K.r(X(i) - w / 2 + 4, 110, w - 8, 38, c, 9) + K.t(X(i), 135, t, v.col ? ['ta', 'tg'][i % 2] : ''); });
    const arc = (a, b, y, hh, cl = 'la') => `<path class="xl ${cl}" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${y - hh} ${K.n(b)} ${y}"/>`;
    const s = v.col ? 2 : 1;
    let A = ''; for (let i = 0; i + s < n; i++) if (v.op[i] != null && v.op[i] !== '') A += arc(X(i) + 4, X(i + s) - 4, 106, v.col ? 60 : 34, v.col && i % 2 ? 'lg' : 'la') + K.t((X(i) + X(i + s)) / 2, v.col ? (i % 2 ? 52 : 68) : 80, v.op[i], v.col ? ['ta', 'tg'][i % 2] : 'ta');
    let B = ''; if (v.op2) v.op2.forEach((t, i) => { B += arc((X(i) + X(i + 1)) / 2 + 3, (X(i + 1) + X(i + 2)) / 2 - 3, 66, 26, 'lg') + K.t(X(i + 1), 44, t, 'tg'); });
    return h + K.f(v.d, A) + K.f(v.d2 ?? 0, B);
  };

  xpLec('pu-se-1', [
    ['Siempre se suma lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: para ver una sucesión, mira **qué pasa** de un término al otro.', { dib: suc, v: { t: ['4', '11', '18', '25'], op: ['+7', '+7', '+7'], d: 0 }, alto: 165 }, [
        ['Una sucesión es una fila de números con una regla escondida.', {}],
        ['De 4 a 11 se suma 7. De 11 a 18, otra vez 7. Siempre 7.', { d: 1 }],
        ['El que sigue es 25 más 7: treinta y dos.', { t: ['4', '11', '18', '25', '32'], op: ['+7', '+7', '+7', '+7'] }, '$25 + 7 = 32$'],
        ['¿Y el décimo? Desde el primero hasta el décimo hay 9 saltos, no 10.', {}, '$10 - 1 = 9$'],
        ['Entonces es 4 más 9 saltos de 7: sesenta y siete.', {}, '$4 + 9 \\cdot 7 = 67$'],
      ], 'Término n = primero + (n − 1) saltos. Los saltos son uno menos que los términos.'),
      xpHaz('fichas', 'La sucesión es 8, 14, 20, 26… Arma el término 12: saltos, lo que avanzan y el término.', { slots: [{ x: 62, y: 56, w: 92, et: 'saltos' }, { x: 170, y: 56, w: 92, et: 'avanzan' }, { x: 278, y: 56, w: 92, et: 'término 12' }], fichas: ['11', '66', '74', '12', '72', '80'], meta: ['11', '66', '74'], alto: 104, pista: 'Del primero al doce hay 11 saltos de 6.' }, '$11 \\cdot 6 = 66$ y $8 + 66 = 74$.')],
    ['Los saltos también cambian',
      xpMira('dibujo', 'Segunda idea: si los saltos no son iguales, mira **los saltos de los saltos**.', { dib: suc, v: { t: ['1', '3', '7', '13', '21'], op: ['+2', '+4', '+6', '+8'], op2: ['+2', '+2', '+2'], d: 0, d2: 0 }, alto: 165 }, [
        ['Aquí no se suma siempre lo mismo.', {}],
        ['Los saltos son 2, 4, 6 y 8. ¡Los saltos forman otra sucesión!', { d: 1 }],
        ['Cada salto crece de 2 en 2.', { d2: 1 }],
        ['El salto que sigue es 10, y el término, 21 más 10: treinta y uno.', { t: ['1', '3', '7', '13', '21', '31'], op: ['+2', '+4', '+6', '+8', '+10'], op2: ['+2', '+2', '+2', '+2'] }, '$21 + 10 = 31$'],
      ], 'Escribe las diferencias. Si no son iguales, busca la regla de las diferencias.'),
      xpHaz('fichas', 'Pon los saltos que faltan y el término que sigue en 5, 6, 9, 14, 21.', { slots: [0, 1, 2, 3, 4].map(i => ({ x: 50 + i * 54, y: 46, w: 48, h: 36 })).concat([{ x: 300, y: 98, w: 48, h: 36 }]), fijas: { 0: '+1', 1: '+3' }, fichas: ['+5', '+7', '+9', '30', '28', '+8'], meta: ['+1', '+3', '+5', '+7', '+9', '30'], alto: 126, fondo: K => [5, 6, 9, 14, 21].map((t, i) => K.t(24 + i * 54, 103, t, 'b')).join(''), pista: 'De 9 a 14 hay 5, de 14 a 21 hay 7. ¿Qué salto sigue?' }, 'Los saltos son 1, 3, 5, 7 y 9: el que sigue es $21 + 9 = 30$.')],
    ['Otras reglas',
      xpMira('dibujo', 'Tercera idea: tres reglas más que **aparecen mucho**.', { dib: suc, v: { t: ['2', '6', '18', '54'], op: ['×3', '×3', '×3'], d: 1, col: 0 }, alto: 165 }, [
        ['A veces se multiplica: cada término es 3 veces el anterior. Sigue 162.', {}, '$54 \\cdot 3 = 162$'],
        ['A veces se suman los dos anteriores: 1 más 4 son 5, 4 más 5 son 9, 5 más 9 son 14.', { t: ['1', '4', '5', '9', '14'], op: ['', '', '', ''] }, '$9 + 14 = 23$'],
        ['Y a veces hay dos sucesiones mezcladas, una por turno.', { t: ['3', '50', '6', '45', '9', '40'], op: ['+3', '−5', '+3', '−5', '', ''], col: 1 }],
        ['Los lugares impares suben de 3 en 3; los pares bajan de 5 en 5. Sigue el 12.', { t: ['3', '50', '6', '45', '9', '40', '12'], op: ['+3', '−5', '+3', '−5', '+3', '', ''] }, '$9 + 3 = 12$'],
      ], 'Prueba: ¿se suma?, ¿se multiplica?, ¿se suman los dos anteriores?, ¿son dos mezcladas?'),
      xpHaz('fichas', 'Hay dos sucesiones mezcladas: 7, 60, 9, 55, 11, 50. Pon los dos términos que siguen.', { slots: [{ x: 248, y: 62, w: 56 }, { x: 310, y: 62, w: 56 }], fichas: ['13', '45', '12', '49', '40'], meta: ['13', '45'], alto: 104, fondo: K => [7, 60, 9, 55, 11, 50].map((t, i) => K.t(24 + i * 35, 67, t, i % 2 ? 'b tg' : 'b ta')).join(''), pista: 'Salta de uno en uno: 7, 9, 11 por un lado y 60, 55, 50 por el otro.' }, 'Una sube de 2 en 2, $11 + 2 = 13$; la otra baja de 5 en 5, $50 - 5 = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En 1, 2, 6, 24… cada paso multiplica por un número distinto. Pon los multiplicadores y el término que sigue.', { slots: [0, 1, 2, 3].map(i => ({ x: 66 + i * 62, y: 46, w: 54, h: 36 })).concat([{ x: 290, y: 98, w: 56, h: 36 }]), fichas: ['×2', '×3', '×4', '×5', '120', '48', '×6'], meta: ['×2', '×3', '×4', '×5', '120'], alto: 126, fondo: K => [1, 2, 6, 24].map((t, i) => K.t(36 + i * 62, 103, t, 'b')).join(''), pista: 'De 1 a 2 es por 2, de 2 a 6 es por 3. ¿Y de 6 a 24?' }, 'Por 2, por 3, por 4 y ahora por 5: $24 \\cdot 5 = 120$.')],
  ], 'Mira los saltos, los saltos de los saltos, los productos y las sucesiones mezcladas.');
}
;
//#archivo js/explora-pu-se-2.js
// Preuniversitario · pu-se-2 «Letras y figuras» (Explora). Los ejemplos no son los de los ejercicios.
{
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', LX = i => 22 + (i % 13) * 24.6, LY = i => (i < 13 ? 70 : 132);
  // Alfabeto en dos filas con las letras marcadas.
  const abc = (v, K) => [...ABC].map((l, i) => { const on = v.m.includes(l); return K.c(LX(i), LY(i), 11.5, on ? 'fA' : 'fc') + K.t(LX(i), LY(i) + 5, l, on ? 'tc s' : 's') + K.f(v.num, K.t(LX(i), LY(i) + 27, i + 1, 's tm')); }).join('') + K.t(170, 30, v.p || '', 'b ta');
  // Cruz de brazos n: 4n + 1 puntos.
  const cruz = (v, K) => { const n = Math.round(v.n), u = Math.min(22, 90 / n); let h = K.c(170, 110, u * 0.4, 'fG'); for (let k = 1; k <= n; k++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) h += K.c(170 + a * k * u, 110 + b * k * u, u * 0.4, 'fA'); return h + K.t(40, 30, `figura ${n}`, 'tm', 'start') + K.t(300, 30, 4 * n + 1, 'b ta'); };
  // Marco de puntos alrededor de un cuadrado de lado n: 4n + 4.
  const marco = (v, K) => { const n = v.n, s = n + 2, u = Math.min(22, 168 / s); let h = ''; for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) { const b = i === 0 || j === 0 || i === s - 1 || j === s - 1; h += K.c(170 + (i - (s - 1) / 2) * u, 100 + (j - (s - 1) / 2) * u, u * 0.36, b ? 'fA' : 'fc'); } return h + K.t(20, 28, `figura ${n}`, 'tm', 'start') + K.t(316, 28, 4 * n + 4, 'b ta', 'end'); };
  // n mesas cuadradas en fila con sus sillas.
  const mesas = (v, K) => { const n = v.n, u = Math.min(40, 270 / n), x0 = 170 - n * u / 2; let h = ''; for (let i = 0; i < n; i++) h += K.r(x0 + i * u, 80, u, u, 'fg') + K.c(x0 + (i + 0.5) * u, 80 - u * 0.4, u * 0.24, 'fA') + K.c(x0 + (i + 0.5) * u, 80 + u * 1.4, u * 0.24, 'fA'); return h + K.c(x0 - u * 0.4, 80 + u / 2, u * 0.24, 'fA') + K.c(x0 + n * u + u * 0.4, 80 + u / 2, u * 0.24, 'fA') + K.t(170, 34, `${n} ${n === 1 ? 'mesa' : 'mesas'} · ${2 * n + 2} sillas`, 'ta'); };

  // Dos pistas, dos carriles: las letras avanzan de a una y los números se duplican.
  const vCarriles = (v, K) => {
    const X = i => 44 + i * 63, L = ['K', 'L', 'M', 'N', 'O'], N = [5, 10, 20, 40, 80];
    let h = '';
    for (let i = 0; i < 5; i++) {
      const ult = i === 4, yL = K.lerp(96, 50, v.p), yN = K.lerp(96, 142, v.p);
      h += K.f(ult ? v.u : 1, K.r(X(i) - 25, yL - 20, 50, 38, ult ? 'fo' : 'fa', 8) + K.t(X(i), yL + 5, L[i], 'b') + K.r(X(i) - 25, yN - 18 + (1 - v.p) * 26, 50, 34, ult ? 'fo' : 'fg', 8) + K.t(X(i), yN + 4 + (1 - v.p) * 26, N[i]));
      if (i < 4) h += K.f(v.l * (i === 3 ? v.u : 1), K.arc(X(i) + 31, 28, 28, 150, 30, 'la') + K.t(X(i) + 31, 18, '+1', 's ta')) + K.f(v.n * (i === 3 ? v.u : 1), K.arc(X(i) + 31, 164, 28, 210, 330, 'lg') + K.t(X(i) + 31, 188, '×2', 's tg'));
    }
    return h + K.f(1 - v.p, K.t(170, 40, 'K5, L10, M20, N40…', 's tm')) + K.f(v.u, K.t(170, 218, 'sigue O80', 'b to'));
  };
  xpLec('pu-se-2', [
    ['Las letras son números',
      xpMira('dibujo', 'Empecemos por la idea: cada letra tiene su **lugar** en el alfabeto.', { dib: abc, v: { m: '', num: 0, p: '' }, alto: 172 }, [
        ['El alfabeto de 26 letras, sin Ñ. Cada letra tiene un número: A es 1, B es 2…', { num: 1 }],
        ['La secuencia A, C, F, J parece rara con letras.', { m: 'ACFJ', p: 'A · C · F · J' }],
        ['Con números se ve mejor: 1, 3, 6, 10.', { p: '1 · 3 · 6 · 10' }],
        ['Los saltos son 2, 3 y 4. El que sigue es 5: 10 más 5 son 15.', { p: '+2, +3, +4, +5' }, '$10 + 5 = 15$'],
        ['La letra 15 es la O.', { m: 'ACFJO', p: 'A · C · F · J · O' }],
      ], 'Cambia las letras por su lugar en el alfabeto y busca la regla de los números.'),
      xpHaz('dibujo', 'La secuencia es B, D, G, K. Lleva el señalador hasta la letra que sigue.', { dib: (v, K) => abc({ m: 'BDGK', num: 1, p: 'B · D · G · K · ?' }, K), v: { i: 12 }, metas: { i: 15 }, alto: 172,
        manijas: [{ k: 'i', min: 0, max: 25, paso: 1, r: 13, rot: v => ABC[v.i], en: v => [LX(Math.round(v.i)), LY(Math.round(v.i))], de: (x, y) => xpClamp(Math.round((x - 22) / 24.6), 0, 12) + (y > 101 ? 13 : 0) }],
        lee: v => `$2, \\; 4, \\; 7, \\; 11, \\; ${v.i + 1}$`, dice: v => `La ${ABC[v.i]} es la letra ${v.i + 1}. De K a ${ABC[v.i]} hay un salto de ${v.i - 10}.` }, 'Los saltos son 2, 3, 4 y 5: $11 + 5 = 16$, la P.')],
    ['Figuras que crecen',
      xpMira('dibujo', 'Segunda idea: en las figuras, cuenta lo que se **agrega** cada vez.', { dib: cruz, v: { n: 1 }, alto: 210 }, [
        ['La figura 1 es una cruz de 5 puntos: uno en el centro y 4 alrededor.', {}, '$5$'],
        ['La figura 2 alarga cada brazo un punto: agrega 4.', { n: 2 }, '$5 + 4 = 9$'],
        ['La 3 agrega otros 4: trece.', { n: 3 }, '$9 + 4 = 13$'],
        ['El centro es 1 y cada figura tiene 4 brazos de n puntos: 4n + 1.', {}, '$4n + 1$'],
        ['La figura 6 tiene 4 por 6, más 1: veinticinco.', { n: 6 }, '$4 \\cdot 6 + 1 = 25$'],
      ], 'Busca la parte fija y la que crece: aquí 1 fijo y 4 más en cada figura, $4n + 1$.'),
      xpHaz('dibujo', 'Un marco de puntos rodea un cuadrado. Agranda la figura hasta que el marco tenga 36 puntos.', { dib: marco, v: { n: 1 }, metas: { n: 8 }, alto: 245, manijas: [{ k: 'n', min: 1, max: 10, paso: 1, et: 'figura' }],
        lee: v => `$4 \\cdot ${v.n} + 4 = ${4 * v.n + 4}$`, dice: v => `Cuatro lados de ${v.n} y cuatro esquinas: ${4 * v.n + 4}.` }, '$4n + 4 = 36$ cuando $n = 8$.')],
    ['Dos reglas a la vez',
      xpMira('dibujo', 'Tercera idea: si hay **letras y números** juntos, son dos reglas aparte.', { dib: vCarriles, v: { p: 0, l: 0, n: 0, u: 0 }, alto: 228 }, [
        ['K5, L10, M20, N40. No las mires juntas.', {}],
        ['Primero solo las letras: K, L, M, N. Avanzan de a una.', { p: 1, l: 1 }],
        ['Ahora solo los números: 5, 10, 20, 40. Se duplican.', { n: 1 }],
        ['La que sigue junta las dos respuestas: O80.', { u: 1 }, '$40 \\cdot 2 = 80$'],
      ], 'Separa las letras de los números, resuelve cada regla y junta las respuestas.'),
      xpHaz('fichas', 'Pon lo que sigue en Z1, X3, V6, T10: la letra y el número.', { slots: [{ x: 120, y: 58, w: 84, et: 'letra' }, { x: 220, y: 58, w: 84, et: 'número' }], fichas: ['R', 'S', 'Q', '15', '14', '20'], meta: ['R', '15'], alto: 106, pista: 'Las letras van hacia atrás de 2 en 2; los números suman 2, 3, 4…' }, 'Z, X, V, T, **R**; y 1, 3, 6, 10, **15** (se suma 5).')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una mesa cuadrada tiene 4 sillas; dos juntas en fila, 6; tres, 8. Arrastra: ¿cuántas mesas en fila hacen falta para 22 sillas?', { dib: mesas, v: { n: 1 }, metas: { n: 10 }, alto: 190, manijas: [{ k: 'n', min: 1, max: 13, paso: 1, et: 'mesas' }],
        lee: v => `$2 \\cdot ${v.n} + 2 = ${2 * v.n + 2}$`, dice: () => 'Cada mesa pone 2 sillas, y las dos puntas siempre están.' }, '$2n + 2 = 22$: diez mesas.')],
  ], 'Letras como números, figuras con una parte fija y otra que crece, y dos reglas por separado.');
}
;
//#archivo js/explora-pu-se-3.js
// Preuniversitario · pu-se-3 «Patrones cíclicos» (Explora). Los ejemplos no son los de los ejercicios.
{
  const CC = ['fF', 'fG', 'fA', 'fM'];
  // Tira de cuentas en filas de c (el largo del ciclo) hasta la n.
  const filas = (v, K) => { const c = v.c, n = Math.round(v.n), u = Math.min(22, 170 / Math.ceil(v.max / c)); let h = ''; for (let i = 0; i < n; i++) { const r = Math.floor(i / c), x = 120 + (i % c) * 34, y = 24 + r * u; h += K.c(x, y, u * 0.4, i === n - 1 && v.ult ? 'fn gr' : CC[i % c]) + (i === n - 1 ? K.c(x, y, u * 0.4, CC[i % c]) + K.c(x, y, u * 0.62, 'fn') + K.t(x + 18, y + 5, n, 's', 'start') : ''); } return h; };
  const DIAS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
  // Rueda de n rótulos con un señalador en k (se puede pasar de una vuelta).
  const rueda = (K, R, k, de) => { const n = R.length, cy = 112; let h = K.c(170, cy, 84, 'fn'); R.forEach((t, i) => { const [x, y] = K.at(170, cy, 84, 90 - i * 360 / n), on = ((Math.round(k) % n) + n) % n === i; h += K.c(x, y, 19, on ? 'fA' : i === de ? 'fg' : 'fc') + K.t(x, y + 5, t, on ? 'tc s' : 's'); }); const p = K.at(170, cy, 52, 90 - k * 360 / n); return h + K.ar(170, cy, ...p, 'la gr'); };
  const faros = (v, K) => { const X = t => 24 + t * 12.2; let h = ''; [[v.a, 60, 'fF', 'tf'], [v.b, 112, 'fG', 'tg']].forEach(([m, y, cl, tc]) => { h += K.l(X(0), y, X(24), y, 'lm') + K.t(334, y - 14, `cada ${m} s`, `s ${tc}`, 'end'); for (let t = 0; t <= 24; t += m) h += K.c(X(t), y, 6, t <= v.t + 1e-9 ? cl : 'fc'); }); return h + K.l(X(v.t), 38, X(v.t), 128, 'la') + K.t(X(v.t), 30, `${K.sig(v.t)} s`, 'ta'); };

  xpLec('pu-se-3', [
    ['Lo que se repite, sobra',
      xpMira('dibujo', 'Empecemos por la idea: en un ciclo, las **vueltas completas** no cambian nada.', { dib: filas, v: { c: 4, n: 4, max: 30 }, alto: 205 }, [
        ['Un collar repite naranja, amarillo, verde y gris. Cuatro cuentas son una vuelta.', {}],
        ['Ponemos cada vuelta en una fila. La cuenta 8 vuelve a ser gris.', { n: 8 }],
        ['¿De qué color es la 30? Veintiocho son siete vueltas completas.', { n: 28 }, '$28 = 7 \\cdot 4$'],
        ['Sobran dos: la 30 es como la segunda. Amarilla.', { n: 30 }, '$30 = 7 \\cdot 4 + 2$'],
        ['Lo único que importa es el residuo. Si es 0, es el último del ciclo.', {}],
      ], 'Divide entre el largo del ciclo: el **residuo** dice el lugar. Residuo 0 es el último.'),
      xpHaz('dibujo', 'Hoy es martes. Gira la flecha hasta el día que será dentro de 38 días.', { dib: (v, K) => rueda(K, DIAS, v.k, 1), v: { k: 1 }, cumple: v => ((v.k % 7) + 7) % 7 === 4, sol: { k: 4 }, alto: 226,
        manijas: [{ k: 'k', min: -7, max: 46, paso: 1, r: 10, en: v => XPK.at(170, 112, 52, 90 - v.k * 360 / 7), de: (x, y, v) => { const k = (90 - Math.atan2(112 - y, x - 170) * 180 / Math.PI) / (360 / 7); return v.k + ((((k - v.k) % 7) + 10.5) % 7) - 3.5; } }],
        lee: () => '$38 = 5 \\cdot 7 + 3$', dice: () => 'Cinco semanas no cambian el día. Solo cuentan los días que sobran.' }, 'Sobran 3 días: de martes a viernes.')],
    ['La última cifra',
      xpMira('dibujo', 'Segunda idea: las **últimas cifras** de las potencias también dan vueltas.', { dib: (v, K) => rueda(K, ['3', '9', '7', '1'], v.k, -1) + K.t(8, 24, v.p, 'b ta', 'start'), v: { k: 0, p: '3¹ = 3' }, alto: 226 }, [
        ['Potencias de 3. La primera termina en 3.', {}],
        ['3 por 3 son 9. Luego 27, que termina en 7.', { k: 2, p: '3³ = 27' }],
        ['27 por 3 son 81: termina en 1.', { k: 3, p: '3⁴ = 81' }],
        ['81 por 3 son 243: otra vez 3. El ciclo es 3, 9, 7, 1, de largo 4.', { k: 4, p: '3⁵ = 243' }],
        ['Para 3 a la 50: 50 entre 4 deja residuo 2. Termina como 3 a la 2, en 9.', { k: 5, p: '3⁵⁰ → …9' }, '$50 = 12 \\cdot 4 + 2$'],
      ], 'Escribe las últimas cifras hasta que se repitan y usa el residuo del exponente.'),
      xpHaz('fichas', 'Las potencias de 8 terminan en 8, 4, 2, 6 y se repite. ¿En qué termina $8^{23}$? Pon el residuo y la cifra.', { slots: [{ x: 110, y: 58, w: 110, et: 'residuo de 23 ÷ 4' }, { x: 240, y: 58, w: 100, et: 'última cifra' }], fichas: ['3', '2', '1', '4', '6', '8'], meta: ['3', '2'], alto: 106, pista: '23 son 5 vueltas de 4 y sobran 3. La tercera del ciclo es…' }, '$23 = 5 \\cdot 4 + 3$: la tercera, 2.')],
    ['Dos ciclos a la vez',
      xpMira('dibujo', 'Tercera idea: dos ciclos **coinciden** cada cierto tiempo.', { dib: faros, v: { a: 4, b: 10, t: 0 }, alto: 145 }, [
        ['Dos faros se encienden juntos. Uno alumbra cada 4 segundos; el otro, cada 10.', {}],
        ['A los 4 y a los 8 alumbra solo el primero.', { t: 8 }],
        ['A los 10, solo el segundo. A los 12 y a los 16, solo el primero.', { t: 16 }],
        ['A los 20 alumbran los dos: es el primer múltiplo común de 4 y 10.', { t: 20 }, '$\\text{mcm}(4, 10) = 20$'],
      ], 'Dos ciclos vuelven a coincidir en el mínimo común múltiplo de sus largos.'),
      xpHaz('dibujo', 'Dos campanas suenan juntas al empezar: una cada 6 s y otra cada 9 s. Mueve el tiempo hasta que vuelvan a coincidir.', { dib: faros, v: { a: 6, b: 9, t: 3 }, metas: { t: 18 }, alto: 195, manijas: [{ k: 't', min: 1, max: 24, paso: 1, et: 'segundos' }],
        lee: v => `$${v.t} \\div 6 ${v.t % 6 ? '\\text{ no}' : '\\text{ sí}'} \\qquad ${v.t} \\div 9 ${v.t % 9 ? '\\text{ no}' : '\\text{ sí}'}$`, dice: v => (v.t % 6 === 0 && v.t % 9 === 0 ? 'Suenan las dos.' : v.t % 6 === 0 ? 'Suena solo la primera.' : v.t % 9 === 0 ? 'Suena solo la segunda.' : 'Ninguna suena en este segundo.') }, 'El primer múltiplo común de 6 y 9 es 18.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un letrero escribe PERAPERAPERA… sin parar. ¿Qué letra ocupa el lugar 63? Pon las vueltas completas, el residuo y la letra.', { slots: [{ x: 62, y: 58, w: 92, et: 'vueltas' }, { x: 170, y: 58, w: 92, et: 'residuo' }, { x: 278, y: 58, w: 92, et: 'letra' }], fichas: ['15', '3', 'R', 'A', 'E', '16', '2'], meta: ['15', '3', 'R'], alto: 106, pista: '15 vueltas son 60 letras. Faltan 3.' }, '$63 = 15 \\cdot 4 + 3$: la tercera letra de PERA, la R.')],
  ], 'Las vueltas completas sobran, el residuo manda, y dos ciclos coinciden en el mínimo común múltiplo.');
}
;
//#archivo js/explora-pu-lo-1.js
// Preuniversitario · pu-lo-1 «Conectivos y tablas de verdad» (Explora). Los ejemplos no son los de los ejercicios.
{
  const VF = ['', 'V', 'F'];
  // Circuito: en serie (y), en paralelo (o) o con un inversor (no). p y q: 0 abierto, 1 cerrado.
  const llave = (K, x, y, on, t) => K.c(x, y, 4, 'fk') + K.c(x + 52, y, 4, 'fk') + K.l(x, y, x + 52 - (on > 0.5 ? 0 : 6), y - (1 - on) * 26, on > 0.5 ? 'la gr' : 'gr') + K.t(x + 26, y + 22, t, 's');
  const foco = (K, x, y, on) => K.c(x, y, 20, on ? 'fG' : 'fc') + K.t(x, y + 6, on ? 'V' : 'F', on ? 'tc' : 'tm');
  const circ = (v, K) => {
    const p = v.p > 0.5, q = v.q > 0.5;
    if (v.m < 0.5) return K.l(20, 90, 70, 90) + llave(K, 70, 90, v.p, 'p') + K.l(122, 90, 160, 90) + llave(K, 160, 90, v.q, 'q') + K.l(212, 90, 262, 90) + foco(K, 284, 90, p && q);
    if (v.m < 1.5) return K.l(20, 90, 80, 90) + K.pl([[130, 50], [80, 50], [80, 130], [130, 130]]) + llave(K, 130, 50, v.p, 'p') + llave(K, 130, 130, v.q, 'q') + K.pl([[182, 50], [232, 50], [232, 130], [182, 130]]) + K.l(232, 90, 262, 90) + foco(K, 284, 90, p || q);
    return K.l(20, 90, 70, 90) + llave(K, 70, 90, v.p, 'p') + K.l(122, 90, 150, 90) + K.p([[150, 66], [150, 114], [200, 90]], 'fg') + K.t(168, 95, '¬', 'b') + K.l(200, 90, 262, 90) + foco(K, 284, 90, !p);
  };
  // Tabla de dos letras: las dos primeras columnas están dadas.
  const D = { 0: 1, 1: 1, 3: 1, 4: 2, 6: 2, 7: 1, 9: 2, 10: 2 };
  const tabla = (cols, o = {}) => ({ f: 4, c: cols.length, cols, estados: 3, rot: VF, unoAUno: true, cw: 62, ch: 38, dados: cols.length === 3 ? D : undefined, ...o });

  xpLec('pu-lo-1', [
    ['Y, o, no: tres circuitos',
      xpMira('dibujo', 'Empecemos por la idea: los conectivos funcionan como **interruptores**.', { dib: circ, v: { m: 0, p: 0, q: 0 }, alto: 160 }, [
        ['«p **y** q»: dos interruptores uno tras otro. Si están abiertos, el bombillo no prende.', {}],
        ['Con uno solo cerrado, tampoco: la corriente se corta en el otro.', { p: 1 }],
        ['Con los dos cerrados, prende. La «y» pide que se cumplan **ambas**.', { q: 1 }, '$p \\wedge q$'],
        ['«p **o** q»: dos caminos. Con uno cerrado ya prende; con los dos, también.', { m: 1, q: 0 }, '$p \\vee q$'],
        ['Solo se apaga si ninguno está cerrado.', { p: 0 }],
        ['«**no** p»: un inversor. Si p es falsa, prende.', { m: 2 }, '$\\neg p$'],
      ], '«y»: verdadera solo con ambas. «o»: falsa solo con ninguna. «no»: lo contrario.'),
      xpHaz('fichas', 'p es verdadera y q es falsa. Pon V o F en cada una.', { slots: [{ x: 66, y: 60, w: 76, et: 'p y q' }, { x: 170, y: 60, w: 76, et: 'p o q' }, { x: 274, y: 60, w: 76, et: 'no q' }], fichas: ['V', 'F'], repite: true, meta: ['F', 'V', 'V'], alto: 108, pista: '«y» pide ambas; a «o» le basta una.' }, 'p y q: falta q, F. p o q: basta p, V. No q: q es F, así que V.')],
    ['La tabla de verdad',
      xpMira('rejilla', 'Segunda idea: la tabla escribe **todos** los casos, uno por fila.', tabla(['p', 'q', 'p ∧ q']), [
        ['Con dos letras hay cuatro casos: las dos V, una y una, y las dos F.', {}, '$2 \\cdot 2 = 4$'],
        ['La columna de «p y q» se llena fila por fila. Primera: V y V, da V.', { on: [2] }],
        ['En las otras tres falta alguna: todas dan F.', { x: [5, 8, 11] }],
        ['Una frase larga se arma por partes, con una columna para cada pedazo.', {}],
        ['Con tres letras serían ocho filas: cada letra duplica los casos.', {}, '$2^3 = 8$'],
      ], 'Una fila por caso: con n letras, $2^n$ filas. Se llena por partes.'),
      xpHaz('rejilla', 'Llena la columna de $\\neg p \\wedge q$: es verdadera solo si p es falsa **y** q es verdadera.', tabla(['p', 'q', '¬p ∧ q'], { meta: { 2: 2, 5: 2, 8: 1, 11: 2 }, dice: () => 'Un toque pone V, otro pone F. Mira cada fila por aparte.', lleno: c => [2, 5, 8, 11].every(i => c[i]), pista: 'Busca la fila donde p es F y q es V: solo esa da V.' }), 'Solo la fila de p falsa y q verdadera da V.')],
    ['El condicional: una promesa',
      xpMira('rejilla', 'Tercera idea: «si p, entonces q» es una **promesa**.', tabla(['p', 'q', 'p → q']), [
        ['«Si te quedas, te preparo café». p: te quedas. q: hay café.', {}],
        ['Te quedas y hay café: cumplió. V.', { on: [2] }],
        ['Te quedas y no hay café: rompió la promesa. F.', { x: [5] }],
        ['No te quedas: la promesa no te cubría. Con café o sin café, nadie mintió. V y V.', { on: [8, 11] }],
        ['Solo es falsa en un caso: p verdadera y q falsa.', { luz: [3, 4, 5] }],
      ], '$p \\to q$ solo es falsa cuando p es verdadera y q es falsa.'),
      xpHaz('rejilla', 'Ahora al revés: llena la columna de $q \\to p$. La promesa la hace q.', tabla(['p', 'q', 'q → p'], { meta: { 2: 1, 5: 1, 8: 2, 11: 1 }, dice: () => 'Se rompe cuando q es V y p es F.', lleno: c => [2, 5, 8, 11].every(i => c[i]), pista: 'Busca la fila donde q es V y p es F: solo esa da F.' }), 'Se rompe en la tercera fila: q verdadera y p falsa.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'p es V, q es F y r es V. Halla el valor de cada pedazo y el de la frase completa.', { slots: [{ x: 66, y: 60, w: 76, et: 'p ∧ r' }, { x: 170, y: 60, w: 76, et: 'q ∨ ¬r' }, { x: 274, y: 60, w: 84, et: '(p∧r) → (q∨¬r)' }], fichas: ['V', 'F'], repite: true, meta: ['V', 'F', 'F'], alto: 108, pista: 'Primero los pedazos. Una V que promete una F rompe la promesa.' }, 'p ∧ r es V; q ∨ ¬r es F o F, o sea F. De V a F, el condicional es falso.')],
  ], '«Y» pide ambas, «o» se conforma con una, y el condicional solo falla si promete y no cumple.');
}
;
//#archivo js/explora-pu-lo-2.js
// Preuniversitario · pu-lo-2 «Negación y De Morgan» (Explora). Los ejemplos no son los de los ejercicios.
{
  const VF = ['', 'V', 'F'];
  // Dos conjuntos: zonas por máscara (1 = A, 2 = B, 3 = ambas, 0 = afuera) que se pintan.
  const AX = 135, BX = 205, CY = 92, R = 62;
  const venn = (v, K) => {
    // Afuera de la unión: se pinta todo y se tapan los círculos.
    let h = K.r(20, 10, 300, 166, v.fuera > 0.5 ? 'fa' : 'fc', 8);
    h += v.i > 0.5 ? '<path class="xf fop" d="M170 40.8 A62 62 0 0 1 170 143.2 A62 62 0 0 1 170 40.8 Z"/>' : K.c(AX, CY, R, 'fop') + K.c(BX, CY, R, 'fop');
    return h + K.c(AX, CY, R, v.A > 0.5 ? 'fa' : 'fn') + K.c(BX, CY, R, v.B > 0.5 ? 'fg' : 'fn') + K.t(AX - 34, CY - 68, v.ta, 's') + K.t(BX + 34, CY - 68, v.tb, 's') + K.t(170, 168, v.t || '', 'ta');
  };
  const focos = (v, K) => v.b.map((x, i) => K.c(50 + i * 60, 70, 21, x ? 'fG' : 'fc')).join('') + K.t(170, 128, v.t || '', 'b ta');
  const T = (cols, o) => ({ f: 4, c: 4, cols, estados: 3, rot: VF, unoAUno: true, cw: 70, ch: 38, dados: { 0: 1, 1: 1, 4: 1, 5: 2, 8: 2, 9: 1, 12: 2, 13: 2 }, ...o });

  xpLec('pu-lo-2', [
    ['Negar es decir lo contrario, completo',
      xpMira('dibujo', 'Empecemos por la idea: negar una frase es decir cuándo **deja de ser verdad**.', { dib: venn, v: { s: 0, i: 0, A: 1, B: 1, fuera: 0, ta: 'llueve', tb: 'hace frío', t: 'llueve o hace frío' }, alto: 184 }, [
        ['«Llueve o hace frío» es verdad en cualquiera de los dos círculos.', {}],
        ['¿Cuándo es falsa? Solo afuera de los dos: ni llueve ni hace frío.', { A: 0, B: 0, fuera: 1, t: 'no llueve y no hace frío' }],
        ['La negación de una «o» es una «y» de negaciones.', {}, '$\\neg(p \\vee q) = \\neg p \\wedge \\neg q$'],
        ['Con «llueve y hace frío» pasa al revés: basta que falle una para que sea falsa.', { t: 'no llueve o no hace frío', i: 1 }, '$\\neg(p \\wedge q) = \\neg p \\vee \\neg q$'],
        ['Son las leyes de De Morgan: se niega cada parte y se cambia el conectivo.', {}],
      ], 'De Morgan: niega cada parte y cambia «y» por «o» o «o» por «y».'),
      xpHaz('fichas', 'Arma la negación de «**compré pan o leche**».', { slots: [{ x: 170, y: 32, w: 190 }, { x: 170, y: 78, w: 60 }, { x: 170, y: 124, w: 190 }], fichas: ['no compré pan', 'no compré leche', 'y', 'o', 'compré pan'], cumple: q => q[1][0] === 'y' && [...q[0], ...q[2]].sort().join() === 'no compré leche,no compré pan', sol: ['no compré pan', 'y', 'no compré leche'], alto: 150, pista: 'Para que «pan o leche» sea falso deben faltar los dos.' }, 'No compré pan **y** no compré leche: tienen que faltar los dos.')],
    ['Comprobarlo con la tabla',
      xpMira('rejilla', 'Segunda idea: dos frases dicen lo mismo si sus columnas **coinciden**.', T(['p', 'q', '¬(p∧q)', '¬p∨¬q']), [
        ['Comparemos «no es cierto que p y q» con «no p o no q».', {}],
        ['«p y q» solo es verdad en la primera fila. Su negación, solo falsa ahí.', { x: [2], on: [6, 10, 14] }],
        ['Ahora «no p o no q»: en la primera fila las dos son verdaderas, así que es F.', { x: [3] }],
        ['En las demás alguna es falsa, y con eso basta: V, V y V.', { on: [7, 11, 15] }],
        ['Las dos columnas son iguales: dicen lo mismo.', { luz: [2, 3, 6, 7, 10, 11, 14, 15] }],
      ], 'Si las columnas coinciden en todas las filas, las frases son equivalentes.'),
      xpHaz('rejilla', 'La columna de $\\neg(p \\vee q)$ ya está. Llena la de $\\neg p \\wedge \\neg q$ y compara.', T(['p', 'q', '¬(p∨q)', '¬p∧¬q'], { dados: { 0: 1, 1: 1, 2: 2, 4: 1, 5: 2, 6: 2, 8: 2, 9: 1, 10: 2, 12: 2, 13: 2, 14: 1 }, meta: { 3: 2, 7: 2, 11: 2, 15: 1 }, dice: () => 'Es V solo si p es F y q es F.', lleno: c => [3, 7, 11, 15].every(i => c[i]), pista: 'Solo una fila tiene p falsa y q falsa.' }), 'F, F, F, V: igual que la otra columna.')],
    ['Todos, alguno, ninguno',
      xpMira('dibujo', 'Tercera idea: para tumbar un «**todos**» basta un solo caso.', { dib: focos, v: { b: [1, 1, 1, 1, 1], t: 'todos prendidos' }, alto: 145 }, [
        ['«Todos los bombillos están prendidos». Ahora es verdad.', {}],
        ['¿Qué es lo mínimo para que sea falsa? Apagar uno.', { b: [1, 1, 0, 1, 1], t: 'alguno apagado' }],
        ['Su negación es «alguno está apagado», no «todos están apagados».', {}],
        ['Ahora «alguno está prendido». Para tumbarla hay que apagarlos todos.', { b: [0, 0, 0, 0, 0], t: 'ninguno prendido' }],
        ['Todos contra alguno no; alguno contra ninguno. Esas son las parejas.', { t: 'alguno ↔ ninguno' }],
      ], 'La negación de «todos son» es «alguno no es». La de «alguno es», «ninguno es».'),
      xpHaz('rejilla', 'Un cartel dice «**ningún** bombillo está prendido». Vuélvelo falso tocando lo mínimo.', { f: 1, c: 6, cw: 50, ch: 50, rot: ['○', '●'], unoAUno: true, cumple: c => c.reduce((a, b) => a + b, 0) === 1, sol: [2], dice: c => { const n = c.reduce((a, b) => a + b, 0); return n === 0 ? 'Todos apagados: el cartel dice la verdad.' : n === 1 ? 'Con uno basta: ya es falso.' : 'Prendiste de más: con menos también era falso.'; } }, 'Con uno prendido ya es falso: la negación es «**alguno** está prendido».')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Arma la negación de «**todos pagaron y ninguno llegó tarde**».', { slots: [{ x: 170, y: 32, w: 190 }, { x: 170, y: 78, w: 60 }, { x: 170, y: 124, w: 190 }], fichas: ['alguno no pagó', 'alguno llegó tarde', 'o', 'y', 'nadie pagó'], cumple: q => q[1][0] === 'o' && [...q[0], ...q[2]].sort().join() === 'alguno llegó tarde,alguno no pagó', sol: ['alguno no pagó', 'o', 'alguno llegó tarde'], alto: 150, pista: 'La «y» pasa a «o»; «todos» pasa a «alguno no», y «ninguno», a «alguno».' }, 'Alguno no pagó **o** alguno llegó tarde: basta que falle una parte.')],
  ], 'Negar cada parte, cambiar el conectivo, y tumbar un «todos» con un solo caso.');
}
;
//#archivo js/explora-pu-lo-3.js
// Preuniversitario · pu-lo-3 «El condicional» (Explora). Los ejemplos no son los de los ejercicios.
{
  // «Si p, entonces q»: el círculo de p está dentro del de q. Un punto se mueve por las tres zonas.
  const C = [170, 104];
  const circ = (v, K) => K.c(...C, 88, v.lq > 0.5 ? 'fg' : 'fc') + K.c(C[0] - 18, C[1] + 12, 44, v.lp > 0.5 ? 'fa' : 'fc') + K.t(C[0], C[1] - 58, v.q, 'tg') + K.t(C[0] - 18, C[1] + 42, v.p, 'ta') + (v.pt === 0 ? '' : K.c(v.x, v.y, 8, 'fF'));
  const enP = v => Math.hypot(v.x - C[0] + 18, v.y - C[1] - 12) < 44, enQ = v => Math.hypot(v.x - C[0], v.y - C[1]) < 88;
  const Z = (a, b) => [{ x: 88, y: 76, w: 160, h: 112, n: 4, et: a, ey: -62 }, { x: 252, y: 76, w: 160, h: 112, n: 4, et: b, ey: -62 }];

  xpLec('pu-lo-3', [
    ['Uno dentro del otro',
      xpMira('dibujo', 'Empecemos por la idea: «si p, entonces q» es un círculo **dentro** de otro.', { dib: circ, v: { p: 'abejas', q: 'insectos', lp: 0, lq: 0, x: 150, y: 108, pt: 0 }, alto: 206 }, [
        ['«Si es una abeja, es un insecto». Las abejas están dentro de los insectos.', {}],
        ['Estar en el círculo chico obliga a estar en el grande: ser abeja **basta** para ser insecto.', { pt: 1, lp: 1 }, '$p \\to q$'],
        ['Pero se puede ser insecto sin ser abeja: una hormiga.', { x: 225, y: 100, lp: 0, lq: 1 }],
        ['Y afuera del grande nadie puede ser abeja.', { x: 300, y: 60, lq: 0 }],
        ['p es suficiente para q; q es necesaria para p.', {}],
      ], '«Si p, entonces q»: p está dentro de q. p basta; q hace falta.'),
      xpHaz('dibujo', '«Si es de Cali, es colombiano». Lleva el punto a alguien que muestre que el **revés** es falso.', { dib: (v, K) => circ({ ...v, p: 'de Cali', q: 'colombianos', lp: 0, lq: 0, pt: 0 }, K), v: { x: 312, y: 30 }, cumple: v => enQ(v) && !enP(v), sol: { x: 226, y: 104 }, alto: 206,
        manijas: [{ k: ['x', 'y'], min: [20, 16], max: [320, 190], paso: 2, inv: [0, 1], r: 10, en: v => [v.x, v.y], de: (x, y) => [x, y] }],
        lee: () => '', dice: v => (enP(v) ? 'Es de Cali y colombiano: cumple las dos, no sirve.' : enQ(v) ? 'Es colombiano y no es de Cali.' : 'No es colombiano: no dice nada del revés.') }, 'Un colombiano que no es de Cali muestra que «si es colombiano, es de Cali» es falso.')],
    ['La vuelta que sí vale',
      xpMira('dibujo', 'Segunda idea: el **contrarrecíproco** niega y voltea, y dice lo mismo.', { dib: circ, v: { p: 'corcho', q: 'flota', lp: 0, lq: 0, x: 150, y: 108, pt: 0 }, alto: 206 }, [
        ['«Si es corcho, flota». El corcho está dentro de lo que flota.', {}],
        ['Algo **no flota**: está afuera del círculo grande.', { pt: 1, x: 304, y: 50 }],
        ['Entonces tampoco puede estar en el chico: no es corcho.', {}, '$\\neg q \\to \\neg p$'],
        ['Eso es el contrarrecíproco: se niegan las dos partes y se cambian de lugar.', {}],
        ['Dice exactamente lo mismo que la frase original.', {}, '$(p \\to q) = (\\neg q \\to \\neg p)$'],
      ], '$p \\to q$ equivale a $\\neg q \\to \\neg p$: negar las dos y voltear.'),
      xpHaz('fichas', 'Arma el contrarrecíproco de «**si estudia, aprueba**».', { slots: [{ x: 170, y: 40, w: 170, et: 'entonces', ey: 42 }, { x: 170, y: 118, w: 170 }], fichas: ['no aprueba', 'no estudia', 'aprueba', 'estudia'], meta: ['no aprueba', 'no estudia'], alto: 146, fondo: K => K.t(54, 45, 'si', 'ta'), pista: 'Niega las dos partes y cámbialas de lugar.' }, 'Si no aprueba, entonces no estudia.')],
    ['Las dos trampas',
      xpMira('dibujo', 'Tercera idea: hay dos conclusiones que **parecen** válidas y no lo son.', { dib: circ, v: { p: 'abejas', q: 'insectos', lp: 0, lq: 1, x: 222, y: 100, pt: 1 }, alto: 206 }, [
        ['Trampa 1: «es un insecto, luego es una abeja». El punto puede estar aquí.', {}],
        ['O aquí. Con solo saber que está en el grande no se sabe.', { x: 152, y: 116 }],
        ['Trampa 2: «no es una abeja, luego no es un insecto».', { lq: 0, x: 236, y: 120 }],
        ['Falso: puede estar en el grande sin estar en el chico.', { lq: 1 }],
        ['Solo hay dos deducciones seguras: si pasa p, pasa q; si no pasa q, no pasa p.', { lq: 0, lp: 0, pt: 0 }],
      ], 'Seguras: de p se llega a q, y de «no q» a «no p». Con q o con «no p» no se concluye nada.'),
      xpHaz('fichas', '«Si hay partido, hay trancón». ¿Con cuáles datos se puede concluir algo seguro?', { slots: Z('se concluye', 'no se sabe'), fichas: ['hay partido', 'no hay trancón', 'hay trancón', 'no hay partido'], meta: [['hay partido', 'no hay trancón'], ['hay trancón', 'no hay partido']], alto: 138, pista: 'Solo sirven p y «no q».' }, 'Con partido hay trancón; sin trancón no hay partido. Los otros dos no dicen nada.')],
    ['Ahora sí, un problema',
      xpHaz('rejilla', 'Cada tarjeta tiene letra por un lado y número por el otro. Regla: «si hay vocal, al otro lado hay par». ¿Cuáles hay que voltear para revisarla?', { f: 1, c: 4, cw: 70, ch: 74, celda: i => ['E', 'K', '4', '7'][i], unoAUno: true, meta: [0, 3], dice: c => (c[2] ? 'Con el 4: detrás puede haber vocal o consonante; nunca rompe la regla.' : c[1] ? 'La regla no habla de consonantes.' : 'Voltea solo las que podrían romper la regla.') }, 'La E (debe tener par) y el 7 (no puede tener vocal). El 4 y la K nunca la rompen.')],
  ], 'p dentro de q, el contrarrecíproco que vale, y las dos trampas que no.');
}
;
//#archivo js/explora-pu-lo-4.js
// Preuniversitario · pu-lo-4 «Cuantificadores y silogismos» (Explora, escena «dibujo»). Los ejemplos no son los de los ejercicios.
{
  const cir = (K, x, y, r, cls, t, ty) => K.c(x, y, r, cls) + K.t(x, y + (ty ?? 5), t, cls === 'fa' ? 'ta' : cls === 'fg' ? 'tg' : 'tf');
  const dos = (v, K) => cir(K, v.bx, v.by, v.br, 'fg', v.tb, -v.br + 22) + cir(K, v.ax, v.ay, v.ar, 'fa', v.ta, v.arriba ? -v.ar - 7 : v.ar > 40 ? -v.ar + 22 : 5) + K.f(v.x ?? 0, K.c(v.px ?? 170, v.py ?? 100, 7, 'fF')) + K.t(170, 196, v.t || '', '');
  const tres = (v, K) => cir(K, 130, 100, 86, 'fg', v.tb, -62) + cir(K, 118, 116, 42, 'fa', v.ta) + cir(K, v.cx, v.cy, v.cr, 'ff', v.tc, v.arriba ? -v.cr - 7 : 5);
  const rel = (v, ar, bx, by, br) => { const d = Math.hypot(v.x - bx, v.y - by); return d <= br - ar ? 'dentro' : d >= br + ar ? 'fuera' : 'cruza'; };
  const mano = { k: ['x', 'y'], min: [40, 56], max: [300, 160], paso: 2, inv: [0, 1], r: 10, en: v => [v.x, v.y], de: (x, y) => [x, y] };
  const Z = (a, b) => [{ x: 88, y: 76, w: 160, h: 112, n: 4, et: a, ey: -62 }, { x: 252, y: 76, w: 160, h: 112, n: 4, et: b, ey: -62 }];
  const base = { bx: 210, by: 100, br: 78, ax: 60, ay: 100, ar: 34, ta: 'A', tb: 'B' };

  xpLec('pu-lo-4', [
    ['Todos y ninguno',
      xpMira('dibujo', 'Empecemos por la idea: cada frase con «todos» o «ningún» es un **dibujo de círculos**.', { dib: dos, v: { ...base, ta: 'loros', tb: 'aves', t: '', x: 0, px: 258, py: 110 }, alto: 206 }, [
        ['«Todos los loros son aves»: el círculo de los loros va dentro del de las aves.', { ax: 200, ay: 110 }],
        ['No dice que todas las aves sean loros: hay espacio de sobra.', { x: 1, px: 258, py: 110 }],
        ['«Ningún pez es ave»: los círculos no se tocan.', { x: 0, ta: 'peces', ax: 62, ay: 100 }],
        ['«Ningún» se puede voltear: ningún ave es pez. Con «todos» no se puede.', {}],
      ], '«Todos los A son B»: A dentro de B. «Ningún A es B»: separados.'),
      xpHaz('dibujo', '«**Todas** las guitarras son instrumentos». Lleva el círculo de las guitarras a su sitio.', { dib: (v, K) => dos({ ...base, arriba: 1, ta: 'guitarras', tb: 'instrumentos', ax: v.x, ay: v.y }, K), v: { x: 80, y: 60 }, cumple: v => rel(v, 34, 210, 100, 78) === 'dentro', sol: { x: 210, y: 116 }, alto: 206, manijas: [mano], lee: () => '', dice: v => ({ dentro: 'Ninguna guitarra queda por fuera.', fuera: 'Así, ninguna guitarra sería instrumento.', cruza: 'Así, unas guitarras no serían instrumentos.' }[rel(v, 34, 210, 100, 78)]) }, 'Todas dentro: cada guitarra está en el círculo de los instrumentos.')],
    ['Algunos',
      xpMira('dibujo', 'Segunda idea: «**algunos**» quiere decir al menos uno en los dos.', { dib: dos, v: { ...base, ar: 60, br: 70, ax: 70, ta: 'músicos', tb: 'zurdos', t: '', x: 0, px: 165, py: 104 }, alto: 206 }, [
        ['«Algunos músicos son zurdos»: los círculos se cruzan.', { ax: 130 }],
        ['En la parte común hay al menos uno.', { x: 1, px: 165, py: 104 }],
        ['No dice que haya músicos que no sean zurdos: de esa zona no se sabe nada.', {}],
        ['Y se puede voltear: si algún músico es zurdo, algún zurdo es músico.', {}],
        ['«Algunos músicos no son zurdos» pone el punto en la otra parte.', { px: 100, py: 104 }],
      ], '«Algunos A son B»: hay al menos uno en la parte común. Se puede voltear.'),
      xpHaz('dibujo', '«**Algunos** bailarines son ingenieros, pero **no todos**». Acomoda el círculo.', { dib: (v, K) => dos({ ...base, arriba: 1, ar: 50, ta: 'bailarines', tb: 'ingenieros', ax: v.x, ay: v.y }, K), v: { x: 56, y: 80 }, cumple: v => rel(v, 50, 210, 100, 78) === 'cruza', sol: { x: 134, y: 100 }, alto: 206, manijas: [{ ...mano, min: [56, 72], max: [284, 150] }], lee: () => '', dice: v => ({ dentro: 'Así serían todos.', fuera: 'Así no sería ninguno.', cruza: 'Unos adentro y otros afuera.' }[rel(v, 50, 210, 100, 78)]) }, 'Se cruzan: unos quedan adentro y otros por fuera.')],
    ['Encadenar frases',
      xpMira('dibujo', 'Tercera idea: un **silogismo** une dos frases por el círculo que comparten.', { dib: tres, v: { ta: 'loros', tb: 'aves', tc: '', cx: 276, cy: 110, cr: 0 }, alto: 206 }, [
        ['«Todos los loros son aves» y «ninguna ave es mamífero». El círculo común es el de las aves.', {}],
        ['Los mamíferos quedan afuera de las aves.', { tc: 'mamíf.', cr: 44 }],
        ['Entonces también quedan afuera de los loros: ningún loro es mamífero.', {}],
        ['¿Y si los mamíferos tocaran a los loros? Tendrían que entrar en las aves, y eso no se puede.', { cx: 276 }],
        ['Una conclusión es segura si se cumple en **todos** los dibujos posibles.', {}],
      ], 'Dibuja las premisas. Una conclusión vale si sale en todos los dibujos posibles.'),
      xpHaz('dibujo', '«Todos los gatos son felinos» y «ningún felino es reptil». Pon los reptiles donde deben ir.', { dib: (v, K) => tres({ arriba: 1, ta: 'gatos', tb: 'felinos', tc: 'reptiles', cx: v.x, cy: v.y, cr: 36 }, K), v: { x: 190, y: 70 }, cumple: v => rel(v, 36, 130, 100, 86) === 'fuera', sol: { x: 288, y: 100 }, alto: 206, manijas: [mano], lee: () => '', dice: v => (rel(v, 36, 130, 100, 86) === 'fuera' ? 'Afuera de los felinos, y por eso afuera de los gatos.' : 'Todavía toca a los felinos.') }, 'Afuera de los felinos: entonces ningún gato es reptil.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A: pianistas, M: músicos, Z: zurdos. Todos los A son M. Algunos M son Z. ¿Qué es seguro?', { slots: Z('seguro', 'no es seguro'), fichas: ['algún Z es M', 'algún A es Z', 'todo M es A', 'sin M no hay A'], meta: [['algún Z es M', 'sin M no hay A'], ['algún A es Z', 'todo M es A']], alto: 138, pista: 'Los zurdos pueden cruzarse con los músicos sin tocar a los pianistas.' }, '«Algunos» se voltea y A está dentro de M; pero los zurdos podrían no tocar a los pianistas.')],
  ], 'Círculos dentro, separados o cruzados, y conclusiones que valen en todos los dibujos.');
}
;
//#archivo js/explora-pu-lo-5.js
// Preuniversitario · pu-lo-5 «Verdad y mentira» (Explora). Los ejemplos no son los de los ejercicios.
{
  const globo = (K, y, n, t, cls) => K.c(38, y, 16, cls) + K.t(38, y + 5, n[0], 's') + K.r(64, y - 18, 258, 36, 'fc', 12) + K.t(193, y + 5, t, 's');
  const Z = (y = 150) => [{ x: 88, y, w: 156, h: 74, n: 3, et: 'dice la verdad', ey: -42 }, { x: 252, y, w: 156, h: 74, n: 3, et: 'miente', ey: -42 }];
  const caso = (filas, cols, o = {}) => ({ f: filas.length, c: cols.length, filas, cols, izq: 92, cw: 70, ch: 40, estados: 3, rot: ['', 'V', 'F'], unoAUno: true, ...o });

  const zonasVivas = (K, y) => [[6, 'dice la verdad', 'lo'], [174, 'miente', 'lf']].map(([x, t, c]) => `<rect class="xf fn d" x="${x}" y="${y}" width="160" height="78" rx="12"/>` + K.t(x + 80, y + 94, t, 's tm')).join('');
  const globoVivo = (K, y, quien, frase, tono) => VV.chip(40, y, quien, tono) + K.t(84, y + 4, frase, 's', 'start');
  // Supón quién dice la verdad y mira si algo choca.
  const vSupon = (v, K) => {
    let h = globoVivo(K, 20, 'Ana', '«Beto miente»', 'fa') + globoVivo(K, 54, 'Beto', '«Ana y yo mentimos»', 'fg') + zonasVivas(K, 96);
    const A = VV.camino(v.a, [284, 24], [[62, 130], [230, 130]]), B = VV.camino(v.b, [316, 58], [[110, 130], [280, 130]]);
    h += VV.persona(A[0], A[1], 'Ana', 'fa') + VV.persona(B[0], B[1], 'Beto', 'fg');
    const t = ['', 'supongamos que Beto dice la verdad', '¡choca! él diría que miente', 'Beto miente y Ana no', 'todo cuadra'][Math.round(v.e)];
    return h + K.f(v.mal, K.l(86, 104, 134, 162, 'lf gr') + K.l(134, 104, 86, 162, 'lf gr')) + K.t(170, 214, t, v.mal > 0.5 ? 's tf' : 's ta');
  };
  // Dos frases contrarias: una de las dos es la verdad.
  const vContra = (v, K) => {
    let h = globoVivo(K, 20, 'Eva', '«Fue Gina»', 'fa') + globoVivo(K, 54, 'Fito', '«Yo fui»', 'fg') + globoVivo(K, 88, 'Gina', '«Yo no fui»', 'ff') + zonasVivas(K, 122);
    h += K.f(v.par, K.pl([[178, 20], [192, 20], [192, 88], [178, 88]], 'lg gr') + K.t(200, 50, 'una sí', 's tg', 'start') + K.t(200, 68, 'y una no', 's tg', 'start'));
    const P = [[40, 156], [210, 156], [88, 156], [258, 156], [136, 156], [306, 156]];
    const E = VV.camino(v.eva, [286, 24], [P[0], P[1]]), F = VV.camino(v.fito, [318, 58], [[40, 156], [258, 156]]), G = VV.camino(v.gina, [286, 96], [[88, 156], [306, 156]]);
    h += VV.persona(E[0], E[1], 'Eva', 'fa') + VV.persona(F[0], F[1], 'Fito', 'fg') + VV.persona(G[0], G[1], 'Gina', 'ff');
    return h + K.f(v.duda, K.t(170, 238, 'caben dos casos: falta una pista', 's ta'));
  };
  xpLec('pu-lo-5', [
    ['Suponer y mirar si choca',
      xpMira('dibujo', 'Empecemos por la idea: **supón** que alguien dice la verdad y mira si algo choca.', { dib: vSupon, v: { a: -1, b: -1, mal: 0, e: 0 }, alto: 222 }, [
        ['Ana dice que Beto miente. Beto dice que los dos mienten.', {}],
        ['Supongamos que Beto dice la verdad.', { b: 0, e: 1 }],
        ['Entonces los dos mienten… ¡y Beto estaría mintiendo! Choca: no puede ser.', { mal: 1, e: 2 }],
        ['Beto miente. Su frase es falsa: no mienten los dos. Entonces Ana dice la verdad.', { b: 1, a: 0, mal: 0, e: 3 }],
        ['Comprobamos: Ana dijo «Beto miente», y es cierto. Todo cuadra.', { e: 4 }],
      ], 'Supón una cosa; si choca, la contraria es la verdadera. Al final, comprueba todo.'),
      xpHaz('fichas', '¿Quién dice la verdad y quién miente?', { slots: Z(), fichas: ['Cata', 'Dino'], meta: [[], ['Cata', 'Dino']], alto: 192, fondo: K => globo(K, 26, 'Cata', '«Dino dice la verdad»', 'fa') + globo(K, 68, 'Dino', '«Solo uno de los dos miente»', 'fg'), pista: 'Si Dino dijera la verdad, Cata también: serían dos, no uno.' }, 'Si Dino dijera la verdad, Cata también, y entonces nadie mentiría: choca. Los dos mienten.')],
    ['¿Quién fue? Una tabla de casos',
      xpMira('rejilla', 'Segunda idea: si hay un culpable, revisa **cada sospechoso** en una tabla.', caso(['si fue Leo', 'si fue Mía', 'si fue Nico'], ['Leo', 'Mía', 'Nico'], { pie: 'Leo: «fue Mía» · Mía: «fue Nico» · Nico: «Mía miente»' }), [
        ['Alguien se comió el ponqué, y se sabe que **solo uno** miente.', {}],
        ['Si fue Leo: Leo miente y Mía miente. Nico acierta. Dos mentiras: no.', { x: [0, 1], on: [2] }],
        ['Si fue Mía: Leo acierta, Mía miente y Nico acierta. ¡Una sola mentira!', { on: [3, 5], x: [4] }],
        ['Si fue Nico: Leo miente, Mía acierta y Nico miente. Dos: no.', { x: [6, 8], on: [7] }],
        ['Solo la segunda fila cumple. Fue Mía.', { luz: [3, 4, 5] }],
      ], 'Una fila por sospechoso: escribe V o F en cada frase y busca la fila que cumple la condición.'),
      xpHaz('rejilla', 'P: «fue Q». Q: «yo no fui». R: «yo no fui». Solo **una** frase es verdadera. Llena la tabla: ¿quién fue?', caso(['si fue P', 'si fue Q', 'si fue R'], ['P', 'Q', 'R'], { meta: { 0: 2, 1: 1, 2: 1, 3: 1, 4: 2, 5: 1, 6: 2, 7: 1, 8: 2 }, dice: c => `${c.filter(x => x).length} de 9 casillas. Un toque pone V, otro F.`, lleno: c => c.every(x => x), pista: 'Revisa fila por fila: si fue P, la frase de P («fue Q») es falsa, y las de Q y R, verdaderas.' }), 'Con P hay dos verdades, con Q también y con R solo una: fue R.')],
    ['Atajos',
      xpMira('dibujo', 'Tercera idea: dos frases que **se contradicen** ya dan información.', { dib: vContra, v: { eva: -1, fito: -1, gina: -1, par: 0, duda: 0 }, alto: 246 }, [
        ['Alguien rompió el florero, y solo uno de los tres dice la verdad.', {}],
        ['Eva dice «fue Gina» y Gina dice «yo no fui». Una es verdad y la otra no.', { par: 1 }],
        ['La única verdad está entre ellas. Entonces Fito miente: él no fue.', { fito: 1 }],
        ['Fue Eva o Gina. Si fue Gina, Eva dice la verdad y Gina miente: cumple.', { eva: 0, gina: 1 }],
        ['Si fue Eva, Gina dice la verdad y Eva miente: también cumple. Faltaría otra pista.', { eva: 1, gina: 0, duda: 1 }],
      ], 'Frases opuestas: una es verdad y la otra mentira, sin saber cuál. Eso decide a los demás.'),
      xpHaz('fichas', 'De estos tres, **exactamente uno** miente. Ubícalos.', { slots: Z(174), fichas: ['Hugo', 'Inés', 'Juan'], meta: [['Hugo', 'Juan'], 'Inés'], alto: 214, fondo: K => globo(K, 20, 'Hugo', '«Inés miente»', 'fa') + globo(K, 58, 'Inés', '«Juan miente»', 'fg') + globo(K, 96, 'Juan', '«Hugo dice la verdad»', 'ff'), pista: 'Hugo e Inés: si Inés dijera la verdad, Hugo mentiría y Juan también.' }, 'Hugo e Inés se contradicen: uno miente. Si fuera Hugo, también mentiría Juan. Miente Inés.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una isla cada uno dice siempre la verdad o siempre miente. Kira habla por las dos. Ubícalas.', { slots: Z(132), fichas: ['Kira', 'Lola'], meta: ['Kira', 'Lola'], alto: 174, fondo: K => globo(K, 34, 'Kira', '«Al menos una de las dos miente»', 'fa'), pista: 'Si Kira mintiera, su frase sería falsa: ninguna mentiría. ¿Se puede?' }, 'Si Kira mintiera, su frase sería cierta: choca. Dice la verdad, así que miente Lola.')],
  ], 'Suponer hasta que choque, revisar a cada sospechoso y aprovechar las frases opuestas.');
}
;
//#archivo js/explora-pu-op-1.js
// Preuniversitario · pu-op-1 «Operaciones nuevas» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Máquina: entran a y b, sale r; arriba la receta y abajo la cuenta.
  const maq = (v, K) => K.t(170, 26, v.re, 'b tg') + K.r(22, 62, 62, 52, 'fa', 10) + K.t(53, 95, v.a, 'B') + K.t(106, 96, v.s, 'b') + K.r(128, 62, 62, 52, 'fa', 10) + K.t(159, 95, v.b, 'B') + K.ar(200, 88, 236, 88, 'lm') + K.r(242, 62, 78, 52, 'fg', 10) + K.t(281, 95, v.r, 'B') + K.t(170, 150, v.c || '', 'ta');
  const G = ['k', 'm', 'n'], TAB = [['k', 'm', 'n'], ['m', 'n', 'k'], ['n', 'k', 'm']];
  const tab = (T, o = {}) => ({ f: 3, c: 3, filas: G, cols: G, izq: 60, cw: 60, ch: 46, celda: (i, r, c) => T[r][c], unoAUno: true, ...o });

  xpLec('pu-op-1', [
    ['Una receta con huecos',
      xpMira('dibujo', 'Empecemos por la idea: un símbolo nuevo es una **receta**.', { dib: maq, v: { re: 'a ◆ b = 2a + 3b', a: 'a', b: 'b', s: '◆', r: '?', c: '' }, alto: 165 }, [
        ['La receta dice: el doble del primero más el triple del segundo.', {}, '$a \\diamond b = 2a + 3b$'],
        ['Para 4 ◆ 1, el 4 entra donde dice a y el 1 donde dice b.', { a: '4', b: '1', c: '2 · 4 + 3 · 1' }],
        ['Ocho más tres: once.', { r: '11' }, '$2 \\cdot 4 + 3 \\cdot 1 = 11$'],
        ['Si los cambiamos de lugar, 1 ◆ 4 da 2 más 12: catorce. El orden importa.', { a: '1', b: '4', r: '14', c: '2 · 1 + 3 · 4' }, '$2 \\cdot 1 + 3 \\cdot 4 = 14$'],
        ['Por eso primero se mira quién es a y quién es b.', {}],
      ], 'Reemplaza cada número en el lugar de su letra. El primero es a; el segundo, b.'),
      xpHaz('dibujo', 'Con $a \\diamond b = a \\cdot b + 2$, cambia la segunda entrada hasta que salga 22.', { dib: (v, K) => maq({ re: 'a ◆ b = a · b + 2', a: '5', b: v.b, s: '◆', r: 5 * v.b + 2, c: '' }, K), v: { b: 1 }, metas: { b: 4 }, alto: 215, manijas: [{ k: 'b', min: 0, max: 8, paso: 1, et: 'segunda entrada' }],
        lee: v => `$5 \\diamond ${v.b} = 5 \\cdot ${v.b} + 2 = ${5 * v.b + 2}$`, dice: v => `Sale ${5 * v.b + 2}.` }, '$5 \\cdot 4 + 2 = 22$.')],
    ['Los negativos, con paréntesis',
      xpMira('dibujo', 'Segunda idea: al reemplazar un negativo, ponle **paréntesis**.', { dib: maq, v: { re: 'a ◆ b = b² − a', a: 'a', b: 'b', s: '◆', r: '?', c: '' }, alto: 165 }, [
        ['Otra receta: el cuadrado del segundo menos el primero.', {}, '$a \\diamond b = b^2 - a$'],
        ['Con 2 ◆ (−3), el segundo es −3.', { a: '2', b: '−3', c: '(−3)² − 2' }],
        ['El cuadrado es de todo el −3, con su signo: 9. Menos 2, queda 7.', { r: '7' }, '$(-3)^2 - 2 = 7$'],
        ['Con (−4) ◆ 1 se resta un negativo: 1 menos menos 4 son 5.', { a: '−4', b: '1', r: '5', c: '1² − (−4)' }, '$1^2 - (-4) = 5$'],
      ], 'Los negativos entran con paréntesis: $(-3)^2 = 9$ y restar $-4$ es sumar 4.'),
      xpHaz('fichas', 'Con $a \\diamond b = b^2 - a$, halla cada resultado.', { slots: [{ x: 66, y: 56, w: 84, et: '1 ◆ (−5)' }, { x: 170, y: 56, w: 84, et: '(−6) ◆ 2' }, { x: 274, y: 56, w: 84, et: '10 ◆ 3' }], fichas: ['24', '10', '−1', '−26', '−2', '1'], meta: ['24', '10', '−1'], alto: 104, pista: 'El segundo se eleva al cuadrado; luego se resta el primero.' }, '$25 - 1 = 24$, $4 - (-6) = 10$ y $9 - 10 = -1$.')],
    ['Operaciones en una tabla',
      xpMira('rejilla', 'Tercera idea: a veces no hay receta, sino una **tabla**.', tab(TAB), [
        ['Una operación entre k, m y n. El primero se busca en las filas y el segundo, en las columnas.', {}],
        ['Para m ✱ n: la fila de m, la columna de n. El resultado es k.', { luz: [3, 4, 5, 2, 8], on: [5] }, '$m \\ast n = k$'],
        ['La fila y la columna de k dejan todo igual. Por eso k es el neutro.', { off: [5], luz: [0, 1, 2, 3, 6] }],
        ['Si la tabla es simétrica por la diagonal, el orden no importa.', { luz: [1, 3, 2, 6, 5, 7] }],
      ], 'Fila del primero, columna del segundo. El neutro no cambia a nadie.'),
      xpHaz('rejilla', 'En esta otra tabla, toca la casilla de **n ✱ m**.', tab([['m', 'k', 'n'], ['n', 'm', 'k'], ['k', 'n', 'm']], { meta: [7], dice: c => (c[5] ? 'Esa es m ✱ n: el primero va en las filas.' : 'El primero, n, está en las filas; el segundo, m, en las columnas.') }), 'Fila de n, columna de m: el resultado es n.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con $a \\circ b = a + b - 7$ hay un neutro: un número que no cambia a los demás. Búscalo.', { dib: (v, K) => [3, 8, 12].map((a, i) => K.t(120, 44 + i * 40, `${a} ∘ ${K.sig(v.e)} = ${K.sig(a + v.e - 7)}`, a + v.e - 7 === a ? 'b to' : 'b') + K.t(250, 44 + i * 40, a + v.e - 7 === a ? 'igual' : 'cambió', a + v.e - 7 === a ? 'to' : 'tf')).join(''), v: { e: 0 }, metas: { e: 7 }, alto: 200, manijas: [{ k: 'e', min: -3, max: 10, paso: 1, et: 'candidato' }],
        lee: v => `$a + ${v.e < 0 ? `(${v.e})` : v.e} - 7 = a ${v.e === 7 ? '' : v.e > 7 ? `+ ${v.e - 7}` : `- ${7 - v.e}`}$`, dice: () => 'Debe dejar igual al 3, al 8 y al 12.' }, 'Con 7, $a + 7 - 7 = a$: no cambia a nadie.')],
  ], 'Reemplazar en la receta, con paréntesis en los negativos, y leer tablas por fila y columna.');
}
;
//#archivo js/explora-pu-op-2.js
// Preuniversitario · pu-op-2 «Anidados y ecuaciones» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Renglones de una cuenta que se van revelando.
  const pasos = (v, K) => K.t(170, 28, v.re, 'b tg') + v.l.map((t, i) => K.f(Math.max(0, Math.min(1, v.n - i)), K.t(170, 72 + i * 38, t, i === v.l.length - 1 ? 'B ta' : 'b'))).join('');
  // Balanza de una ecuación: izquierda y derecha en números.
  const bal = (K, izq, der, ti, td) => { const a = Math.max(-14, Math.min(14, (der - izq) * 1.2)), d = a; return K.l(80, 96 - d, 260, 96 + d, 'gr') + K.p([[170, 96], [156, 140], [184, 140]], 'fc') + K.r(44, 58 - d, 84, 36, 'fa', 8) + K.t(86, 81 - d, ti, '') + K.r(212, 58 + d, 84, 36, 'fg', 8) + K.t(254, 81 + d, td, ''); };

  // La receta como una máquina: entran dos números y sale uno, que puede entrar en la siguiente.
  const maq = (K, x, y, sim, a, b, r, tono, sale = 1) => {
    let h = K.l(x - 34, y - 46, x - 18, y - 22, 'lm') + K.l(x + 34, y - 46, x + 18, y - 22, 'lm') + VV.bola(x - 40, y - 58, 15, 'fc', a) + VV.bola(x + 40, y - 58, 15, 'fc', b);
    h += K.r(x - 34, y - 22, 68, 44, tono, 12) + K.t(x, y + 8, sim, 'B') + K.ar(x, y + 22, x, y + 44, 'la gr');
    return h + K.f(sale, VV.bola(x, y + 62, 17, 'fo', r));
  };
  const vAdentro = (v, K) => {
    const e = Math.round(v.e), otro = e === 3;
    let h = K.t(170, 18, 'a ⊕ b = a + 2b', 'b tg');
    h += maq(K, 90, 112, '⊕', otro ? '1' : '3', otro ? '4' : '1', otro ? '9' : '5', 'fa', v.a);
    h += maq(K, 248, 112, '⊕', otro ? '3' : v.a > 0.5 ? '5' : '?', otro ? '9' : '4', otro ? '21' : '13', 'fg', v.b);
    const via = otro ? K.pl([[108, 174], [170, 174], [170, 32], [288, 32]], 'lo d') + K.ar(288, 32, 288, 37, 'lo') : K.pl([[108, 174], [170, 174], [170, 54]], 'lo d') + K.ar(170, 54, 191, 54, 'lo');
      return h + K.f(v.a, via) + K.t(170, 212, otro ? '3 ⊕ (1 ⊕ 4) = 21' : e ? (e > 1 ? '(3 ⊕ 1) ⊕ 4 = 13' : 'primero el paréntesis') : '(3 ⊕ 1) ⊕ 4', 'b ta');
  };
  // Con una x: se recorre la máquina al revés.
  const vIncognita = (v, K) => {
    const e = Math.round(v.e), x = e >= 2 ? '7' : 'x';
    let h = K.t(170, 18, 'a ⊕ b = a + 2b', 'b tg') + maq(K, 150, 112, '⊕', x, '4', '15', 'fa', 1);
    h += K.f(v.r, K.ar(190, 172, 190, 142, 'lf gr') + K.ar(114, 92, 100, 70, 'lf gr') + K.t(206, 166, '− 8', 'b tf', 'start'));
    const t = ['x ⊕ 4 = 15', 'x + 2 · 4 = 15', 'x = 15 − 8 = 7', '7 + 8 = 15: cumple'][e];
    return h + K.t(170, 212, t, e === 3 ? 'b to' : 'b ta');
  };
  // Dos máquinas con recetas distintas.
  const vDos = (v, K) => {
    const e = Math.round(v.e);
    let h = K.t(16, 18, 'a ⊙ b = a·b − 1', 's tg', 'start') + K.t(324, 18, 'a ⊕ b = a + 2b', 's ta', 'end');
    h += maq(K, 90, 112, '⊙', '2', '3', '5', 'fg', v.a) + maq(K, 248, 112, '⊕', v.a > 0.5 ? '5' : '?', '4', '13', 'fa', v.b);
    h += K.f(v.a, K.ar(112, 174, 190, 66, 'lo d')) + K.f(v.n, K.t(170, 52, '1.º', 's tg') + K.t(170, 128, '2.º', 's ta'));
    return h + K.t(170, 212, e === 0 ? '(2 ⊙ 3) ⊕ 4' : e === 1 ? '2 · 3 − 1 = 5' : e === 2 ? '5 + 2 · 4 = 13' : 'cada símbolo, su receta', 'b ta');
  };
  xpLec('pu-op-2', [
    ['De adentro hacia afuera',
      xpMira('dibujo', 'Empecemos por la idea: si hay paréntesis, primero lo de **adentro**.', { dib: vAdentro, v: { e: 0, a: 0, b: 0 }, alto: 222 }, [
        ['Con esta receta queremos (3 ⊕ 1) ⊕ 4.', {}, '$a \\oplus b = a + 2b$'],
        ['Adentro: 3 más el doble de 1 son 5. El paréntesis se cambia por 5.', { e: 1, a: 1 }, '$3 + 2 \\cdot 1 = 5$'],
        ['Ahora 5 ⊕ 4: 5 más 8, trece.', { e: 2, b: 1 }, '$5 + 2 \\cdot 4 = 13$'],
        ['Si el paréntesis está al otro lado cambia: 1 ⊕ 4 son 9, y 3 ⊕ 9 son 21.', { e: 3 }, '$3 + 2 \\cdot 9 = 21$'],
      ], 'Resuelve el paréntesis, ponlo como un solo número y sigue.'),
      xpHaz('fichas', 'Con $a \\oplus b = a + 2b$, calcula $(2 \\oplus 5) \\oplus 1$: primero lo de adentro y luego el final.', { slots: [{ x: 110, y: 56, w: 92, et: '2 ⊕ 5' }, { x: 230, y: 56, w: 92, et: 'resultado' }], fichas: ['12', '14', '9', '25', '7'], meta: ['12', '14'], alto: 104, pista: '2 más el doble de 5. Ese resultado es el nuevo primer número.' }, '$2 + 10 = 12$ y $12 + 2 = 14$.')],
    ['Cuando hay una x',
      xpMira('dibujo', 'Segunda idea: con una x se reemplaza igual, y queda una **ecuación**.', { dib: vIncognita, v: { e: 0, r: 0 }, alto: 222 }, [
        ['¿Qué x cumple x ⊕ 4 = 15? Aquí x es el primero y 4 el segundo.', {}],
        ['Reemplazamos: x más el doble de 4.', { e: 1 }, '$x + 2 \\cdot 4 = 15$'],
        ['Quitamos 8 a los dos lados: x es 7.', { e: 2, r: 1 }, '$x = 15 - 8 = 7$'],
        ['Comprobamos: 7 ⊕ 4 son 7 más 8, quince.', { e: 3, r: 0 }, '$7 + 8 = 15$'],
      ], 'Reemplaza, y resuelve la ecuación que queda. Al final, comprueba.'),
      xpHaz('dibujo', 'Con $a \\oplus b = a + 2b$, mueve la x hasta que $5 \\oplus x = 19$.', { dib: (v, K) => bal(K, 5 + 2 * v.x, 19, `5 + 2·${v.x}`, '19'), v: { x: 2 }, metas: { x: 7 }, alto: 205, manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'x' }],
        lee: v => `$5 + 2 \\cdot ${v.x} = ${5 + 2 * v.x}$`, dice: v => (5 + 2 * v.x < 19 ? 'Le falta peso a la izquierda.' : 5 + 2 * v.x > 19 ? 'La izquierda pesa de más.' : 'En equilibrio.') }, '$5 + 2x = 19$, así que $2x = 14$ y $x = 7$.')],
    ['Dos operaciones juntas',
      xpMira('dibujo', 'Tercera idea: con **dos símbolos**, cada uno usa su propia receta.', { dib: vDos, v: { e: 0, a: 0, b: 0, n: 0 }, alto: 222 }, [
        ['Ahora hay dos recetas. Queremos (2 ⊙ 3) ⊕ 4.', {}],
        ['Adentro está ⊙: 2 por 3, menos 1, da 5.', { e: 1, a: 1 }, '$2 \\cdot 3 - 1 = 5$'],
        ['Afuera está ⊕: 5 más el doble de 4, trece.', { e: 2, b: 1 }, '$5 + 8 = 13$'],
        ['Escribe cada receta antes de empezar, para no mezclarlas.', { e: 3, n: 1 }],
      ], 'Cada símbolo, su receta; primero el de adentro.'),
      xpHaz('fichas', 'Con $a \\oplus b = a + 2b$ y $a \\odot b = a \\cdot b - 1$, calcula $(1 \\oplus 3) \\odot 2$.', { slots: [{ x: 110, y: 56, w: 92, et: '1 ⊕ 3' }, { x: 230, y: 56, w: 92, et: 'resultado' }], fichas: ['7', '13', '2', '11', '3'], meta: ['7', '13'], alto: 104, pista: 'Adentro: 1 más el doble de 3.' }, '$1 + 6 = 7$ y $7 \\cdot 2 - 1 = 13$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con $a \\oplus b = a + 2b$, ¿qué número operado consigo mismo da 24? Mueve la x.', { dib: (v, K) => bal(K, 3 * v.x, 24, `${v.x} + 2·${v.x}`, '24'), v: { x: 2 }, metas: { x: 8 }, alto: 205, manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'x' }],
        lee: v => `$${v.x} \\oplus ${v.x} = ${v.x} + 2 \\cdot ${v.x} = ${3 * v.x}$`, dice: v => (3 * v.x < 24 ? 'Aún no llega a 24.' : 3 * v.x > 24 ? 'Se pasó de 24.' : 'En equilibrio.') }, '$x + 2x = 3x = 24$: $x = 8$.')],
  ], 'De adentro hacia afuera, reemplazar la x y no mezclar las recetas.');
}
;
//#archivo js/explora-pu-ar-1.js
// Preuniversitario · pu-ar-1 «Fracciones de lo que queda» (Explora). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Barra del total T: gastos g1 y g2 (cantidades) con su intensidad; lo que queda al final.
  const barra = (v, K) => {
    const L = 292, u = L / v.T, x1 = 24 + v.g1 * u, x2 = x1 + v.g2 * u; let h = K.r(24, 60, L, 44, 'fa', 5);
    h += K.f(v.a, K.r(24, 60, v.g1 * u, 44, 'ff', 5) + K.t(24 + v.g1 * u / 2, 88, v.e1 ?? N(v.g1), 's')) + K.f(v.b, K.r(x1, 60, v.g2 * u, 44, 'fg', 5) + K.t(x1 + v.g2 * u / 2, 88, v.e2 ?? N(v.g2), 's'));
    for (let i = 1; i < (v.n1 || 1); i++) h += K.l(24 + i * L / v.n1, 60, 24 + i * L / v.n1, 104, 'ls');
    if (v.n2) for (let i = 1; i < v.n2; i++) h += K.f(v.c2, K.l(x1 + i * (316 - x1) / v.n2, 60, x1 + i * (316 - x1) / v.n2, 104, 'lm d'));
    return h + K.t(170, 46, v.t ?? N(v.T), 'tm') + K.f(v.q, K.cota(v.b > 0.5 ? x2 : x1, 116, 316, 116, v.eq ?? `quedan ${N(v.T - v.g1 - (v.b > 0.5 ? v.g2 : 0))}`, 'ta'));
  };
  const V = { a: 0, b: 0, q: 0, c2: 0 };

  xpLec('pu-ar-1', [
    ['El segundo pedazo es de lo que queda',
      xpMira('dibujo', 'Empecemos por la idea: «de lo que queda» cambia **el todo**.', { dib: barra, v: { T: 72, g1: 12, g2: 30, n1: 6, n2: 2, ...V }, alto: 145 }, [
        ['Alguien tiene 72 mil. Gasta la sexta parte: cada sexta parte son 12 mil.', {}, '$72 \\div 6 = 12$'],
        ['Le quedan 60 mil. Ese es ahora el todo.', { a: 1, q: 1 }, '$72 - 12 = 60$'],
        ['Gasta la mitad de **lo que queda**: la mitad de 60, no de 72.', { c2: 1 }, '$60 \\div 2 = 30$'],
        ['Son 30 mil. Le quedan otros 30 mil.', { b: 1 }, '$60 - 30 = 30$'],
        ['Si hubiera tomado la mitad de 72, la cuenta saldría mal.', {}, '$\\tfrac12 \\text{ de } 60 \\neq \\tfrac12 \\text{ de } 72$'],
      ], 'Después de cada gasto hay un todo nuevo: la fracción siguiente se toma de ahí.'),
      xpHaz('fichas', 'De 84 km se recorren dos séptimos en bus y luego un tercio de lo que falta, a pie. Pon los km de bus, a pie y lo que falta.', { slots: [{ x: 62, y: 58, w: 92, et: 'en bus' }, { x: 170, y: 58, w: 92, et: 'a pie' }, { x: 278, y: 58, w: 92, et: 'faltan' }], fichas: ['24', '20', '40', '28', '32', '60'], meta: ['24', '20', '40'], alto: 106, pista: 'Un séptimo de 84 son 12. El tercio se toma de los 60 que faltan.' }, '$2 \\cdot 12 = 24$; de los 60 que faltan, un tercio es 20; faltan 40.')],
    ['Multiplicar lo que queda',
      xpMira('rejilla', 'Segunda idea: para saber qué fracción queda, se **multiplican las que quedan**.', { f: 4, c: 6, cw: 46, ch: 36, estados: 3, rot: ['', '', '✗'] }, [
        ['Un terreno de 24 cuadros. Se vende un sexto: una columna.', { x: [0, 6, 12, 18] }, '$\\tfrac16$'],
        ['Quedan cinco sextos del terreno.', {}, '$1 - \\tfrac16 = \\tfrac56$'],
        ['De lo que queda se siembra un cuarto: una fila de las columnas que quedaron.', { x: [1, 2, 3, 4, 5] }, '$\\tfrac14 \\text{ de } \\tfrac56$'],
        ['Quedan tres cuartos de cinco sextos: 15 de 24 cuadros.', { on: [7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23] }, '$\\tfrac34 \\cdot \\tfrac56 = \\tfrac{15}{24} = \\tfrac58$'],
      ], 'Si se gasta $\\tfrac16$ queda $\\tfrac56$; si luego se gasta $\\tfrac14$ de eso, queda $\\tfrac34 \\cdot \\tfrac56$.'),
      xpHaz('rejilla', 'De un lote de 20 cuadros se venden dos quintos (dos columnas) y se riega un cuarto de lo que queda. Pinta lo que sobra, cualquier pedazo de ese tamaño.', { f: 4, c: 5, cw: 48, ch: 36, cumple: c => c.reduce((a, b) => a + b, 0) === 9, sol: [0, 1, 2, 5, 6, 7, 10, 11, 12], lee: c => `$\\tfrac{${c.reduce((a, b) => a + b, 0)}}{20}$`, dice: c => `${c.reduce((a, b) => a + b, 0)} de 20 cuadros pintados.` }, '$\\tfrac35 \\cdot \\tfrac34 = \\tfrac{9}{20}$: nueve cuadros.')],
    ['Al revés: hallar el principio',
      xpMira('dibujo', 'Tercera idea: si se sabe lo que sobró, se camina **de atrás hacia adelante**.', { dib: barra, v: { T: 60, g1: 20, g2: 10, n1: 3, n2: 4, a: 1, b: 1, q: 1, c2: 1, e1: '?', e2: '?', t: '?', eq: 'sobraron 30' }, alto: 145 }, [
        ['Gastó un tercio, luego un cuarto de lo que quedaba, y le sobraron 30. ¿Cuánto tenía?', {}],
        ['Los 30 son tres cuartos de lo que había antes del segundo gasto.', {}, '$30 = \\tfrac34 \\text{ de ?}$'],
        ['Cada cuarto son 10: antes tenía 40.', { e2: '10' }, '$30 \\div 3 = 10 \\quad 4 \\cdot 10 = 40$'],
        ['Y 40 son dos tercios del principio: cada tercio son 20, así que tenía 60.', { e1: '20', t: '60' }, '$40 \\div 2 = 20 \\quad 3 \\cdot 20 = 60$'],
        ['Comprobamos: 60 menos 20 son 40; menos 10, quedan 30.', {}, '$60 - 20 - 10 = 30$'],
      ], 'De atrás hacia adelante: lo que sobró es una fracción conocida de lo que había antes.'),
      xpHaz('dibujo', 'Gastó un cuarto y luego la mitad de lo que le quedaba; le sobraron 24. Ajusta el total hasta que sobren 24.', { dib: (v, K) => barra({ T: v.T, g1: v.T / 4, g2: v.T * 3 / 8, n1: 4, n2: 2, a: 1, b: 1, q: 1, c2: 0 }, K), v: { T: 40 }, metas: { T: 64 }, alto: 195, manijas: [{ k: 'T', min: 16, max: 96, paso: 8, et: 'total' }],
        lee: v => `$\\tfrac12 \\cdot \\tfrac34 \\cdot ${v.T} = ${N(v.T * 3 / 8)}$`, dice: v => `Con ${v.T} sobrarían ${N(v.T * 3 / 8)}.` }, '24 es la mitad de 48, y 48 son tres cuartos de 64.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'De una torta se come un tercio y luego dos quintos de lo que queda. Sobran 18 porciones. ¿Cuántas había antes del segundo corte, al principio, y en el primer corte?', { slots: [{ x: 62, y: 58, w: 96, et: 'antes del 2.º' }, { x: 170, y: 58, w: 96, et: 'al principio' }, { x: 278, y: 58, w: 96, et: 'primer corte' }], fichas: ['30', '45', '15', '27', '18', '12'], meta: ['30', '45', '15'], alto: 106, pista: '18 son tres quintos de lo que había antes; y eso, dos tercios del principio.' }, '18 son tres quintos de 30, y 30 son dos tercios de 45; el primer corte fue 15.')],
  ], 'Cada gasto deja un todo nuevo, lo que queda se multiplica, y al revés se camina hacia atrás.');
}
;
//#archivo js/explora-pu-ar-2.js
// Preuniversitario · pu-ar-2 «Promedios» (Explora). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Rectángulo n × promedio: su área es la suma. Con un dato nuevo x al lado.
  const rect = (v, K) => {
    const u = v.u ?? 9, w = 34, x0 = 60, y = 178; let h = K.l(40, y, 320, y, 'lm');
    h += K.r(x0, y - v.m * u, v.n * w, v.m * u, 'fa', 3); for (let i = 1; i < v.n; i++) h += K.l(x0 + i * w, y, x0 + i * w, y - v.m * u, 'lr');
    h += K.t(x0 - 8, y - v.m * u / 2 + 5, N(v.m), 'ta', 'end') + K.t(x0 + v.n * w / 2, y + 17, `${Math.round(v.n)} datos`, 's tm');
    if (v.x != null && v.f > 0.01) h += K.f(v.f, K.r(x0 + v.n * w + 6, y - v.x * u, w, v.x * u, 'fg', 3) + K.t(x0 + v.n * w + 23, y + 17, N(v.x), 's tg'));
    return h + K.f(v.l ?? 0, K.l(50, y - (v.p ?? 0) * u, 316, y - (v.p ?? 0) * u, 'lf d') + K.t(318, y - (v.p ?? 0) * u - 6, N(v.p ?? 0), 'tf', 'end'));
  };
  // Pesos en porcentaje: tramos de una barra con su nota.
  const pesos = (v, K) => { let x = 24, h = ''; v.w.forEach((w, i) => { const L = w * 2.92; h += K.r(x, 66, L, 40, ['fa', 'fg', 'ff'][i], 5) + K.t(x + L / 2, 91, v.nt[i], 'b') + K.t(x + L / 2, 124, `${w} %`, 's tm') + K.f(v.a, K.t(x + L / 2, 152, v.ap[i], 'ta')); x += L; }); return h + K.t(170, 40, v.t || '', 'b ta'); };

  xpLec('pu-ar-2', [
    ['La suma escondida',
      xpMira('dibujo', 'Empecemos por la idea: todo promedio **esconde una suma**.', { dib: rect, v: { n: 4, m: 7, x: 0, f: 0, l: 0, p: 0 }, alto: 200 }, [
        ['Cuatro números promedian 7. No sabemos cuáles son.', {}],
        ['Pero es como si los cuatro midieran 7: un rectángulo de 4 por 7.', {}, '$4 \\cdot 7 = 28$'],
        ['Su suma es 28, sean los que sean. Esa es la llave de casi todo.', {}, '$\\text{suma} = n \\cdot \\text{promedio}$'],
        ['Seis números que promedian 12 suman 72.', { n: 6, m: 12 }, '$6 \\cdot 12 = 72$'],
      ], 'Suma = cuántos son × promedio. Con la suma se resuelven los problemas de promedios.'),
      xpHaz('dibujo', 'Seis datos suman 54. Arrastra el nivel hasta su promedio.', { dib: rect, v: { n: 6, m: 5, f: 0 }, metas: { m: 9 }, alto: 200, manijas: [{ k: 'm', min: 1, max: 16, paso: 1, r: 11, en: v => [162, 178 - v.m * 9], de: (x, y) => (178 - y) / 9 }],
        lee: v => `$6 \\cdot ${v.m} = ${6 * v.m}$`, dice: v => `Seis datos de ${v.m} suman ${6 * v.m}.` }, '$54 \\div 6 = 9$.')],
    ['Entra uno, sale uno',
      xpMira('dibujo', 'Segunda idea: si entra o sale un dato, **cambia la suma**.', { dib: rect, v: { n: 4, m: 7, x: 12, f: 0, l: 0, p: 7 }, alto: 200 }, [
        ['Cuatro números promedian 7: suman 28.', {}, '$4 \\cdot 7 = 28$'],
        ['Entra un 12. Ahora son cinco y suman 40.', { f: 1 }, '$28 + 12 = 40$'],
        ['El promedio nuevo es 40 entre 5: ocho.', { l: 1, p: 8 }, '$40 \\div 5 = 8$'],
        ['El 12 tenía 5 de más sobre el 7, y se repartieron entre los cinco: subió 1.', {}, '$12 - 7 = 5 \\quad 5 \\div 5 = 1$'],
        ['Si el que entra es igual al promedio, no cambia nada.', { x: 7, p: 7 }],
      ], 'Suma vieja ± el dato = suma nueva; divide entre la cantidad nueva.'),
      xpHaz('dibujo', 'Tres datos promedian 10. Entra otro y el promedio sube a 12. Ajusta el dato que entró.', { dib: (v, K) => rect({ n: 3, m: 10, x: v.x, f: 1, l: 1, p: (30 + v.x) / 4, u: 7 }, K), v: { x: 8 }, metas: { x: 18 }, alto: 200, manijas: [{ k: 'x', min: 0, max: 22, paso: 1, r: 11, en: v => [185, 178 - v.x * 7], de: (x, y) => (178 - y) / 7 }],
        lee: v => `$\\tfrac{30 + ${v.x}}{4} = ${N((30 + v.x) / 4)}$`, dice: v => `La suma va en ${30 + v.x}. Cuatro datos de 12 suman 48.` }, '$48 - 30 = 18$.')],
    ['Notas con peso',
      xpMira('dibujo', 'Tercera idea: si las notas **no pesan igual**, cada una aporta según su porcentaje.', { dib: pesos, v: { w: [30, 70], nt: ['5.0', '3.0'], ap: ['1.5', '2.1'], a: 0, t: '' }, alto: 168 }, [
        ['Un trabajo vale el 30 % y se sacó 5.0. El examen vale el 70 % y se sacó 3.0.', {}],
        ['El trabajo aporta el 30 % de 5: 1.5. El examen, el 70 % de 3: 2.1.', { a: 1 }, '$0.3 \\cdot 5 = 1.5 \\quad 0.7 \\cdot 3 = 2.1$'],
        ['La definitiva es la suma de los aportes: 3.6.', { t: '3.6' }, '$1.5 + 2.1 = 3.6$'],
        ['No es 4.0, el promedio simple: el examen pesa más y jala hacia abajo.', {}, '$3.6 \\neq 4.0$'],
      ], 'Promedio ponderado: suma de nota × peso, con los pesos en decimales.'),
      xpHaz('fichas', 'Un taller vale el 25 % con nota 4.0 y el final el 75 % con nota 3.2. Pon cada aporte y la definitiva.', { slots: [{ x: 62, y: 58, w: 92, et: 'taller' }, { x: 170, y: 58, w: 92, et: 'final' }, { x: 278, y: 58, w: 92, et: 'definitiva' }], fichas: ['1.0', '2.4', '3.4', '3.6', '0.8', '3.0'], meta: ['1.0', '2.4', '3.4'], alto: 106, pista: 'La cuarta parte de 4.0 y las tres cuartas partes de 3.2.' }, '$0.25 \\cdot 4 = 1.0$, $0.75 \\cdot 3.2 = 2.4$ y juntas 3.4.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Ocho hombres pesan en promedio 70 kg y dos mujeres, 55 kg. Pon la suma de ellos, la de ellas y el promedio de los diez.', { slots: [{ x: 62, y: 58, w: 92, et: 'ellos' }, { x: 170, y: 58, w: 92, et: 'ellas' }, { x: 278, y: 58, w: 92, et: 'promedio' }], fichas: ['560', '110', '67', '62.5', '670', '65'], meta: ['560', '110', '67'], alto: 106, pista: 'Diez personas pesan 560 + 110.' }, '$\\tfrac{560 + 110}{10} = 67$ kg, no 62.5.')],
  ], 'La suma escondida, lo que entra y lo que sale, y los pesos de cada nota.');
}
;
//#archivo js/explora-pu-ar-3.js
// Preuniversitario · pu-ar-3 «Criptoaritmética» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Número de dos cifras en barras de 10 y cuadritos de 1.
  const bloques = (v, K) => { let h = ''; const A = Math.round(v.a), B = Math.round(v.b); for (let i = 0; i < A; i++) h += K.r(34 + i * 18, 40, 14, 110, 'fa', 3); for (let i = 0; i < B; i++) h += K.r(230 + (i % 3) * 22, 40 + Math.floor(i / 3) * 22, 18, 18, 'fg', 3); return h + K.t(100, 172, `${A} decenas`, 'ta') + K.t(262, 172, `${B} unidades`, 'tg') + K.t(170, 30, v.t ?? `${A}${B}`, 'B'); };
  // Suma en columnas con llevada: filas de textos.
  const suma = (v, K) => { const X = [150, 200], h = K.l(116, 112, 226, 112) + K.t(120, 96, '+', 'b'); const f = (r, y, c) => r.map((t, i) => (t === '' ? '' : K.t(X[i], y, t, `B ${c[i] || ''}`))).join(''); return h + f(v.r1, 62, v.c || []) + f(v.r2, 98, v.c || []) + f(v.r3, 148, v.c || []) + K.f(v.ll, K.t(X[0], 20, '1', 's tf') + K.t(X[0] + 44, 20, '← llevo 1', 's tf', 'start')); };

  // AA + BB son once filas de A + B: sin saber cuánto vale cada letra.
  const vOnce = (v, K) => {
    const U = 30, x0 = 50, y0 = 44, H = 11, a = v.a * U, ancho = 8 * U, e = Math.round(v.e);
    const bloque = (x, w, t) => { let s = K.r(x, y0, w - 1, H * 12, t, 4); for (let i = 1; i < H; i++) s += K.l(x + 2, y0 + i * 12, x + w - 3, y0 + i * 12, 'lr'); return s; };
    const sep = K.lerp(10, 0, v.j);
    let h = bloque(x0, a, 'fa') + bloque(x0 + a + sep, ancho - a, 'fg');
    h += K.f(v.j < 0.5 ? 1 : 0, K.t(x0 + a / 2, 34, '11 · A', 'ta') + K.t(x0 + a + sep + (ancho - a) / 2, 34, '11 · B', 'tg')) + K.f(v.j, K.cota(x0, 34, x0 + ancho, 34, '', ''));
    h += K.f(v.f, K.l(x0 - 12, y0, x0 - 12, y0 + H * 12, 'lm') + K.t(x0 - 18, y0 + H * 6 + 5, '11', 'b', 'end'));
    const t = ['AA = 10·A + A = 11·A', 'BB = 11·B', '11 · A + 11 · B = 11 · (A + B)', 'A + B = 88 ÷ 11 = 8', 'AB + BA = 11 · (A + B)'][e];
    return h + K.t(170, 204, t, 'b ta') + K.t(170, 226, e === 3 ? 'la raya puede estar en cualquier parte' : '', 's tm');
  };
  xpLec('pu-ar-3', [
    ['Cada cifra según su puesto',
      xpMira('dibujo', 'Empecemos por la idea: el número $\\overline{AB}$ vale **10A + B**.', { dib: bloques, v: { a: 4, b: 7, t: '47' }, alto: 185 }, [
        ['47 son 4 barras de diez y 7 cuadritos: 40 más 7.', {}, '$47 = 10 \\cdot 4 + 7$'],
        ['Si se voltean sus cifras queda 74: 7 barras y 4 cuadritos.', { a: 7, b: 4, t: '74' }, '$74 = 10 \\cdot 7 + 4$'],
        ['Subió 27. Cambiar un cuadrito por una barra suma 9, y se cambiaron 3.', {}, '$74 - 47 = 27 = 9 \\cdot 3$'],
        ['Siempre pasa: al voltear, el número cambia 9 veces la diferencia de sus cifras.', {}, '$9 \\cdot (7 - 4)$'],
      ], '$\\overline{AB} = 10A + B$. Al voltear las cifras, cambia en 9 veces su diferencia.'),
      xpHaz('fichas', 'Un número de dos cifras: sus cifras suman 10 y, al voltearlo, **sube** 36. Pon sus cifras.', { slots: [{ x: 130, y: 58, w: 70, et: 'decenas' }, { x: 220, y: 58, w: 70, et: 'unidades' }], fichas: ['3', '7', '4', '6', '2', '8'], meta: ['3', '7'], alto: 106, pista: '36 son 9 por 4: las cifras se llevan 4. Sube, así que la mayor está en las unidades.' }, 'Se llevan 4 y suman 10: 3 y 7. El número es 37, y $73 - 37 = 36$.')],
    ['Columna por columna',
      xpMira('dibujo', 'Segunda idea: en una suma con letras, se empieza por **las unidades** y se cuida lo que se lleva.', { dib: suma, v: { r1: ['A', '7'], r2: ['2', 'B'], r3: ['6', '1'], ll: 0, c: ['ta', 'tg'] }, alto: 165 }, [
        ['A7 más 2B da 61. Cada letra es una cifra.', {}],
        ['Unidades: 7 más B debe terminar en 1. Con B = 4 da 11.', { r2: ['2', '4'] }, '$7 + 4 = 11$'],
        ['Se escribe 1 y se lleva 1 a las decenas.', { ll: 1 }],
        ['Decenas: 1 que se lleva, más A, más 2, da 6. Entonces A es 3.', { r1: ['3', '7'] }, '$1 + A + 2 = 6$'],
        ['Comprobamos: 37 más 24 son 61.', {}, '$37 + 24 = 61$'],
      ], 'Primero unidades; si pasan de 9, se lleva 1. Luego decenas, sumando lo que se llevó.'),
      xpHaz('fichas', '$\\overline{3A} + \\overline{B8} = 85$. Descubre A y B.', { slots: [{ x: 130, y: 190, w: 70, et: 'A' }, { x: 220, y: 190, w: 70, et: 'B' }], fichas: ['7', '4', '5', '3', '6'], meta: ['7', '4'], alto: 236, fondo: K => suma({ r1: ['3', 'A'], r2: ['B', '8'], r3: ['8', '5'], ll: 0, c: ['ta', 'tg'] }, K), pista: 'A + 8 termina en 5: es 15. Se lleva 1 a las decenas.' }, '$7 + 8 = 15$, se lleva 1; $1 + 3 + B = 8$, así que B = 4. Y $37 + 48 = 85$.')],
    ['Letras repetidas',
      xpMira('dibujo', 'Tercera idea: si las letras se repiten, se **juntan** como en el álgebra.', { dib: vOnce, v: { a: 3, j: 0, f: 0, e: 0 }, alto: 234 }, [
        ['AA más BB es 88. AA es diez A más una A: once A.', {}, '$\\overline{AA} = 10A + A = 11A$'],
        ['Igual, BB son once B.', { e: 1 }],
        ['Se saca el 11 común.', { j: 1, f: 1, e: 2 }],
        ['Dividimos entre 11: A más B suman 8. Lo demás no se sabe, y no hacía falta.', { a: 5, e: 3 }, '$88 \\div 11 = 8$'],
        ['También $\\overline{AB} + \\overline{BA}$ es once veces A + B.', { a: 2, e: 4 }],
      ], 'Escribe cada número con 10 y 1, junta las letras iguales y saca el factor común.'),
      xpHaz('fichas', '$\\overline{AB} + \\overline{BA} = 77$ y $A - B = 3$. Pon A + B y las dos cifras.', { slots: [{ x: 66, y: 58, w: 84, et: 'A + B' }, { x: 170, y: 58, w: 84, et: 'A' }, { x: 274, y: 58, w: 84, et: 'B' }], fichas: ['7', '5', '2', '4', '3', '11'], meta: ['7', '5', '2'], alto: 106, pista: '77 son once veces A + B. Dos cifras que suman 7 y se llevan 3.' }, '$77 \\div 11 = 7$; suman 7 y se llevan 3: 5 y 2.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En $\\overline{5A} + \\overline{A5} = 99$, A es la misma cifra. Pon cuánto suman los dos números en términos de A y el valor de A.', { slots: [{ x: 100, y: 58, w: 130, et: 'la suma es' }, { x: 256, y: 58, w: 84, et: 'A' }], fichas: ['55 + 11·A', '10 + 2·A', '4', '9', '5'], meta: ['55 + 11·A', '4'], alto: 106, pista: 'El primero vale 50 + A, y el segundo, 10 · A + 5.' }, '$50 + A + 10A + 5 = 55 + 11A = 99$: $11A = 44$ y A = 4.')],
  ], 'Diez por las decenas, columnas con lo que se lleva, y letras que se juntan.');
}
;
//#archivo js/explora-pu-ar-4.js
// Preuniversitario · pu-ar-4 «Máximos y mínimos» (Explora). Los ejemplos no son los de los ejercicios.
{
  const CL = ['fF', 'fG', 'fA', 'fM', 'fk'];
  // Bolas que salen en el peor orden: lista de colores; se ven las primeras n.
  const bolas = (v, K) => { let h = ''; const L = v.l, n = Math.round(v.n); for (let i = 0; i < n; i++) h += K.c(40 + (i % 8) * 37, 60 + Math.floor(i / 8) * 40, 14, CL[L[i]]); return h + K.t(170, 28, v.t || '', 'b ta'); };
  const rect = (v, K) => { const u = v.u ?? 14, w = v.a * u, h = (v.S - v.a) * u; return K.r(170 - w / 2, 190 - h, w, h, 'fa', 3) + K.t(170, 208, K.sig(v.a), 'ta') + K.t(170 - w / 2 - 8, 194 - h / 2, K.sig(v.S - v.a), 'tg', 'end') + K.t(170, 194 - h / 2, K.sig(v.a * (v.S - v.a)), 'b'); };
  const torres = (v, K) => v.d.map((n, i) => { const x = 40 + i * 56; let h = ''; const u = Math.min(16, 130 / Math.max(...v.d)); for (let j = 0; j < n; j++) h += K.r(x, 160 - (j + 1) * u, 36, u - 2, i === v.d.length - 1 ? 'fg' : 'fa', 2); return h + K.t(x + 18, 178, n, ''); }).join('') + K.t(170, 20, v.t || '', 'b ta');
  // Cajas de 8 con sus libros.
  const cajas = (v, K) => { let h = '', q = 43; for (let i = 0; i < v.n; i++) { const x = 30 + (i % 4) * 74, y = 26 + Math.floor(i / 4) * 66; h += K.r(x, y, 62, 50, 'fc', 6); for (let j = 0; j < 8 && q > 0; j++, q--) h += K.r(x + 5 + (j % 4) * 13.5, y + 5 + Math.floor(j / 4) * 22, 11, 18, 'fa', 2); } return h + K.t(170, 168, q > 0 ? `quedan ${q} por fuera` : 'todos guardados', q > 0 ? 'tf' : 'to'); };

  xpLec('pu-ar-4', [
    ['El peor caso',
      xpMira('dibujo', 'Empecemos por la idea: «estar **seguro**» es aguantar la peor suerte.', { dib: bolas, v: { l: [0, 1, 2, 3, 4, 4], n: 0, t: '' }, alto: 130 }, [
        ['Un cajón con medias de 5 colores, muchas de cada uno. ¿Cuántas sacar para tener **seguro** un par?', {}],
        ['Con dos podría salir un par de una vez. Pero eso sería suerte.', { n: 2, l: [0, 0, 1, 2, 3, 3] }],
        ['La peor suerte: las cinco primeras salen todas distintas.', { n: 5, l: [0, 1, 2, 3, 4, 4], t: '5 y ningún par' }],
        ['La sexta repite algún color, sea el que sea. Con 6 es seguro.', { n: 6, t: '6: par seguro' }, '$5 + 1 = 6$'],
      ], 'Imagina la peor suerte posible y suma 1.'),
      xpHaz('dibujo', 'En una urna hay 4 bolas naranjas, 6 amarillas y 3 verdes. Saca bolas en el peor orden hasta tener **seguro** 2 verdes.', { dib: bolas, v: { l: [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 2, 2, 2], n: 2 }, metas: { n: 12 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 13, paso: 1, et: 'bolas sacadas' }],
        lee: v => `$6 + 4 = 10 ${v.n > 10 ? ` \\quad ${v.n} - 10 = ${v.n - 10}` : ''}$`, dice: v => `${v.n} sacadas: ${Math.max(0, v.n - 10)} ${v.n === 11 ? 'verde' : 'verdes'} en el peor caso.` }, 'Pueden salir antes las 10 que no son verdes: $10 + 2 = 12$.')],
    ['El producto más grande',
      xpMira('dibujo', 'Segunda idea: con la misma cerca, gana **el cuadrado**.', { dib: rect, v: { a: 1, S: 8, u: 19 }, alto: 218 }, [
        ['Con 16 m de cerca, largo y ancho suman 8. Si mide 1 por 7, el área es 7.', {}, '$1 \\cdot 7 = 7$'],
        ['Con 2 por 6 ya son 12.', { a: 2 }, '$2 \\cdot 6 = 12$'],
        ['Con 3 por 5 son quince.', { a: 3 }, '$3 \\cdot 5 = 15$'],
        ['Con 4 por 4 llega a 16: lo máximo. Es el cuadrado.', { a: 4 }, '$4 \\cdot 4 = 16$'],
        ['Más allá vuelve a bajar: 6 por 2 son 12.', { a: 6 }, '$6 \\cdot 2 = 12$'],
      ], 'Si la suma es fija, el producto es mayor cuando los dos números son iguales.'),
      xpHaz('dibujo', 'Con 28 m de cerca, ajusta el ancho hasta el corral de mayor área.', { dib: rect, v: { a: 2, S: 14, u: 11.5 }, metas: { a: 7 }, alto: 265, manijas: [{ k: 'a', min: 1, max: 13, paso: 1, et: 'ancho' }],
        lee: v => `$${v.a} \\cdot ${14 - v.a} = ${v.a * (14 - v.a)}$`, dice: v => `Los lados suman 14: ${v.a} y ${14 - v.a}.` }, 'Largo y ancho suman 14: 7 por 7, 49 m².')],
    ['Repartos extremos',
      xpMira('dibujo', 'Tercera idea: para que **uno** reciba lo más posible, los demás reciben lo mínimo.', { dib: torres, v: { d: [1, 3, 4, 7], t: '' }, alto: 190 }, [
        ['Se reparten 15 monedas entre 4 amigos. Todos reciben algo y cantidades distintas.', { t: '15 monedas' }],
        ['¿Cuánto puede recibir, como mucho, uno? Los otros deben recibir lo menos posible.', {}],
        ['Lo menos, sin repetir: 1, 2 y 3. Suman 6.', { d: [1, 2, 3, 0] }, '$1 + 2 + 3 = 6$'],
        ['El resto es para el último: 9 monedas.', { d: [1, 2, 3, 9] }, '$15 - 6 = 9$'],
        ['Para el mínimo del que más recibe, se reparte lo más parejo posible.', { d: [2, 3, 4, 6] }, '$2 + 3 + 4 + 6 = 15$'],
      ], 'Máximo de uno: los demás al mínimo. Mínimo del mayor: todos lo más parejo posible.'),
      xpHaz('fichas', 'Se reparten 25 dulces entre 5 niños, todos con algo y cantidades distintas. Pon los cuatro mínimos, su suma y lo máximo que recibe uno.', { slots: [0, 1, 2, 3].map(i => ({ x: 36 + i * 54, y: 58, w: 48, et: i ? '' : 'mínimos' })).concat([{ x: 258, y: 58, w: 56, et: 'suma' }, { x: 314, y: 58, w: 48, et: 'máximo' }]), fichas: ['1', '2', '3', '4', '10', '15', '5', '21'], cumple: q => [0, 1, 2, 3].map(i => q[i][0]).sort().join('') === '1234' && q[4][0] === '10' && q[5][0] === '15', sol: ['1', '2', '3', '4', '10', '15'], alto: 106, pista: 'Lo menos posible sin repetir: 1, 2, 3 y 4.' }, '$1 + 2 + 3 + 4 = 10$ y $25 - 10 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Hay 43 libros y en cada caja caben 8. ¿Cuál es la **menor** cantidad de cajas que sirve?', { dib: cajas, v: { n: 2 }, metas: { n: 6 }, alto: 225, manijas: [{ k: 'n', min: 1, max: 8, paso: 1, et: 'cajas' }],
        lee: v => `$8 \\cdot ${v.n} = ${8 * v.n}$`, dice: v => (8 * v.n < 43 ? `Faltan ${43 - 8 * v.n} libros por guardar.` : v.n > 6 ? 'Sobran cajas enteras: con menos también cabían.' : 'Caben todos, y con una caja menos no.') }, '$5 \\cdot 8 = 40$ no alcanza; con 6 cajas sí, aunque la última no se llene.')],
  ], 'La peor suerte más uno, el cuadrado para el producto, y los demás al mínimo.');
}
;
//#archivo js/explora-pu-ec-1.js
// Preuniversitario · pu-ec-1 «Del texto a la ecuación» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Balanza: cajas x y pesas sueltas a cada lado; iq/de = [cajas, pesas].
  const plato = (K, x, y, c, p) => { let h = K.l(x - 62, y, x + 62, y, 'gr'); let k = 0; const X = i => x - 52 + i * 26; for (let i = 0; i < c; i++, k++) h += K.r(X(k % 4) , y - 26 - Math.floor(k / 4) * 28, 24, 24, 'fa', 4) + K.t(X(k % 4) + 12, y - 9 - Math.floor(k / 4) * 28, 'x', 's'); return h + (p ? K.r(x + 28, y - 26 - (c > 3 ? 28 : 0), 34, 24, 'fg', 4) + K.t(x + 45, y - 9 - (c > 3 ? 28 : 0), p, 's') : ''); };
  const bal = (v, K) => { const d = Math.max(-16, Math.min(16, v.d ?? 0)); return K.l(84, 128 + d, 256, 128 - d, 'gr') + K.p([[170, 128], [152, 178], [188, 178]], 'fc') + plato(K, 84, 128 + d, Math.round(v.c1), Math.round(v.p1)) + plato(K, 256, 128 - d, Math.round(v.c2), Math.round(v.p2)) + K.t(170, 28, v.t || '', 'b ta'); };
  // Partes iguales en barras.
  const partes = (v, K) => v.f.map(([n, e, s], i) => { const y = 34 + i * 46; let h = K.t(58, y + 21, e, 's', 'end'); for (let k = 0; k < n; k++) h += K.r(66 + k * 52, y, 50, 32, 'fa', 5) + K.t(91 + k * 52, y + 21, v.x ?? 'x', ''); return h + (s ? K.r(66 + n * 52, y, 44, 32, 'fg', 5) + K.t(88 + n * 52, y + 21, `+${s}`, 's') : ''); }).join('') + K.t(170, 34 + v.f.length * 46 + 12, v.t || '', 'ta');

  xpLec('pu-ec-1', [
    ['Traducir palabra por palabra',
      xpMira('dibujo', 'Empecemos por la idea: una frase se **traduce** a símbolos, pedazo por pedazo.', { dib: (v, K) => v.l.map(([a, b], i) => K.f(Math.max(0, Math.min(1, v.n - i)), K.t(160, 38 + i * 36, a, '', 'end') + K.ar(172, 33 + i * 36, 198, 33 + i * 36, 'lm') + K.t(212, 38 + i * 36, b, 'b ta', 'start'))).join(''), v: { l: [['un número', 'x'], ['el doble', '2x'], ['más 5', '2x + 5'], ['es 21', '2x + 5 = 21']], n: 0 }, alto: 170 }, [
        ['«El doble de un número, más 5, es 21». Al número que no se conoce lo llamamos x.', { n: 1 }],
        ['El doble es dos veces el número.', { n: 2 }, '$2x$'],
        ['Más 5: se le suma 5 a eso.', { n: 3 }, '$2x + 5$'],
        ['La palabra «es» se vuelve el signo igual.', { n: 4 }, '$2x + 5 = 21$'],
        ['Ojo: «el doble de un número más 5» puede confundir. La coma dice qué va primero.', {}],
      ], 'Ponle x a lo que no sabes; cada palabra es una operación, y «es» es el igual.'),
      xpHaz('fichas', 'Arma la ecuación: «al triple de un número le quito 4 y me da 20».', { slots: [0, 1, 2, 3, 4].map(i => ({ x: 50 + i * 60, y: 50, w: 52 })), fichas: ['3x', '−', '4', '=', '20', '+', 'x'], cumple: q => ['3x−4=20', '20=3x−4'].includes(q.map(l => l[0]).join('')), sol: ['3x', '−', '4', '=', '20'], alto: 84, pista: 'El triple es tres veces el número.' }, '$3x - 4 = 20$.')],
    ['La balanza',
      xpMira('dibujo', 'Segunda idea: una ecuación es una **balanza**: lo que hagas a un lado, hazlo al otro.', { dib: bal, v: { c1: 3, p1: 4, c2: 0, p2: 19, d: 0, t: '3x + 4 = 19' }, alto: 190 }, [
        ['Tres cajas iguales y 4 de peso equilibran 19.', {}, '$3x + 4 = 19$'],
        ['Si quitamos 4 solo de un lado, se desequilibra.', { p1: 0, d: -12, t: '' }],
        ['Quitamos 4 también del otro: quedan tres cajas y 15.', { p2: 15, d: 0, t: '3x = 15' }, '$19 - 4 = 15$'],
        ['Repartimos entre 3: una caja pesa 5.', { c1: 1, p2: 5, t: 'x = 5' }, '$15 \\div 3 = 5$'],
        ['Comprobamos: 3 por 5, más 4, son 19.', {}, '$3 \\cdot 5 + 4 = 19$'],
      ], 'Quita lo mismo a los dos lados hasta dejar sola la x; luego divide.'),
      xpHaz('dibujo', 'Aquí hay cajas a los dos lados: $4x + 1 = x + 16$. Mueve la x hasta que la balanza quede derecha.', { dib: (v, K) => bal({ c1: 4, p1: 1, c2: 1, p2: 16, d: (3 * v.x - 15) * 1.4, t: '' }, K), v: { x: 1 }, metas: { x: 5 }, alto: 240, manijas: [{ k: 'x', min: 0, max: 10, paso: 1, et: 'x' }],
        lee: v => `$4 \\cdot ${v.x} + 1 = ${4 * v.x + 1} \\qquad ${v.x} + 16 = ${v.x + 16}$`, dice: v => (v.x < 5 ? 'Pesa más la derecha.' : v.x > 5 ? 'Pesa más la izquierda.' : 'En equilibrio.') }, 'Quitando una caja y 1 de cada lado: $3x = 15$, $x = 5$.')],
    ['Todo con la misma x',
      xpMira('dibujo', 'Tercera idea: si hay varias cantidades, **escríbelas todas** con la misma x.', { dib: partes, v: { f: [[1, 'Ana', 0], [2, 'Beto', 0], [1, 'Caro', 8]], x: 'x', t: '' }, alto: 200 }, [
        ['Beto tiene el doble de Ana, y Caro, 8 más que Ana. Entre los tres, 48.', { t: 'suman 48' }],
        ['Ana es x, Beto 2x y Caro x + 8. Son cuatro cajas iguales y 8 más.', {}, '$x + 2x + x + 8 = 4x + 8$'],
        ['Quitamos el 8: cuatro cajas valen 40.', {}, '$4x = 48 - 8 = 40$'],
        ['Cada caja vale 10: Ana 10, Beto 20 y Caro 18.', { x: '10', t: '10 + 20 + 18 = 48' }, '$x = 10$'],
        ['Conviene llamar x al más pequeño, o al que se usa para describir a los otros.', {}],
      ], 'Llama x a uno, escribe los demás con esa x y súmalos.'),
      xpHaz('dibujo', 'El segundo tiene el triple del primero, y el tercero, 2 más que el primero. Suman 62. Ajusta x.', { dib: (v, K) => partes({ f: [[1, '1.º', 0], [3, '2.º', 0], [1, '3.º', 2]], x: v.x, t: `suman ${5 * v.x + 2}` }, K), v: { x: 5 }, metas: { x: 12 }, alto: 245, manijas: [{ k: 'x', min: 1, max: 20, paso: 1, et: 'x' }],
        lee: v => `$5 \\cdot ${v.x} + 2 = ${5 * v.x + 2}$`, dice: v => (5 * v.x + 2 < 62 ? 'Aún no llegan a 62.' : 5 * v.x + 2 > 62 ? 'Se pasaron de 62.' : 'Justo 62.') }, '$5x + 2 = 62$: $x = 12$, y son 12, 36 y 14.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Tres números **impares** seguidos suman 51. Encuéntralos.', { slots: [0, 1, 2].map(i => ({ x: 90 + i * 80, y: 56, w: 66, et: ['x', 'x + 2', 'x + 4'][i] })), fichas: ['15', '17', '19', '16', '13', '21'], meta: ['15', '17', '19'], alto: 104, pista: 'El del medio es la tercera parte de 51.' }, '$3x + 6 = 51$, $x = 15$: 15, 17 y 19.')],
  ], 'Traducir, equilibrar y escribir todo con la misma x.');
}
;
//#archivo js/explora-pu-ec-2.js
// Preuniversitario · pu-ec-2 «Edades, mezclas y monedas» (Explora). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Dos edades que crecen juntas.
  const edades = (v, K) => { const u = v.u ?? 4, A = v.a + v.t, B = v.b + v.t; return K.t(24, 42, v.ea, 's tm', 'start') + K.r(24, 48, v.a * u, 30, 'fa') + K.r(24 + v.a * u, 48, v.t * u, 30, 'ff') + K.t(24 + A * u + 8, 69, N(A), 'ta', 'start') + K.t(24, 106, v.eb, 's tm', 'start') + K.r(24, 112, v.b * u, 30, 'fg') + K.r(24 + v.b * u, 112, v.t * u, 30, 'ff') + K.t(24 + B * u + 8, 133, N(B), 'tg', 'start') + K.f(v.d ?? 0, K.cota(24 + B * u, 156, 24 + A * u, 156, `diferencia ${v.a - v.b}`, 'tf')); };
  // n monedas: k de las grandes.
  const monedas = (v, K) => { let h = ''; for (let i = 0; i < v.n; i++) { const g = i < Math.round(v.k), x = 36 + (i % 8) * 38, y = 50 + Math.floor(i / 8) * 42; h += K.c(x, y, g ? 17 : 13, g ? 'fG' : 'fA') + K.t(x, y + 4, g ? v.G : v.P, 'tc s'); } return h + K.t(170, 142, v.t ?? `total ${v.n * v.P + Math.round(v.k) * (v.G - v.P)}`, 'b ta'); };
  // Mezcla: dos frascos y el precio por kilo del resultado.
  const mezcla = (v, K) => { const m = (v.a * v.pa + v.b * v.pb) / (v.a + v.b), u = 13; return K.r(50, 150 - v.a * u, 70, v.a * u, 'fa') + K.t(85, 168, `${N(v.a)} ${v.un}`, 's') + K.t(85, 140 - v.a * u, v.pa, 'ta') + K.r(220, 150 - v.b * u, 70, v.b * u, 'fg') + K.t(255, 168, `${N(v.b)} ${v.un}`, 's') + K.t(255, 140 - v.b * u, v.pb, 'tg') + K.t(170, 100, N(m), 'B tf') + K.t(170, 122, 'la mezcla', 's tm'); };

  xpLec('pu-ec-2', [
    ['Las edades crecen juntas',
      xpMira('dibujo', 'Empecemos por la idea: pasan los años y la **diferencia** de edades no cambia.', { dib: edades, v: { a: 34, b: 10, t: 0, d: 0, ea: 'tía', eb: 'sobrino' }, alto: 185 }, [
        ['Una tía tiene 34 años y su sobrino 10. Se llevan 24.', { d: 1 }, '$34 - 10 = 24$'],
        ['Pasan 6 años: los dos crecen igual, 40 y 16. Se siguen llevando 24.', { t: 6 }, '$40 - 16 = 24$'],
        ['¿Cuándo tendrá la tía el doble? Cuando la diferencia sea igual a la edad del sobrino.', {}, '$2x - x = 24$'],
        ['Es decir, cuando él tenga 24 y ella 48: dentro de 14 años.', { t: 14 }, '$24 - 10 = 14$'],
        ['Con ecuación: 34 más t es el doble de 10 más t.', {}, '$34 + t = 2(10 + t)$'],
      ], 'A los dos se les suman los mismos años. La diferencia es siempre la misma.'),
      xpHaz('dibujo', 'Un padre tiene 38 años y su hija 10. Mueve los años hasta que él tenga el **doble** que ella.', { dib: edades, v: { a: 38, b: 10, t: 2, u: 3.9, d: 0, ea: 'padre', eb: 'hija' }, metas: { t: 18 }, alto: 205, manijas: [{ k: 't', min: 0, max: 24, paso: 1, et: 'años que pasan' }],
        lee: v => `$38 + ${v.t} = ${38 + v.t} \\qquad 2 \\cdot (10 + ${v.t}) = ${2 * (10 + v.t)}$`, dice: v => `Él tendría ${38 + v.t} y ella ${10 + v.t}.` }, '$38 + t = 20 + 2t$: $t = 18$, con 56 y 28 años.')],
    ['Cambiar una por otra',
      xpMira('dibujo', 'Segunda idea: supón que **todas son iguales** y cambia de a una.', { dib: monedas, v: { n: 10, k: 0, G: 5, P: 2 }, alto: 155 }, [
        ['Diez billetes, unos de 2 mil y otros de 5 mil, suman 38 mil. ¿Cuántos hay de cada uno?', { t: 'deben ser 38' }],
        ['Supongamos que todos son de 2 mil: serían 20 mil.', { t: null }, '$10 \\cdot 2 = 20$'],
        ['Cada vez que se cambia uno de 2 por uno de 5, el total sube 3.', { k: 1 }, '$20 + 3 = 23$'],
        ['Faltan 18 desde 20 hasta 38: son seis cambios.', { k: 6 }, '$18 \\div 3 = 6$'],
        ['Seis de 5 mil y cuatro de 2 mil: 30 más 8.', {}, '$6 \\cdot 5 + 4 \\cdot 2 = 38$'],
      ], 'Supón que todas valen lo menos; cada cambio sube la diferencia entre las dos.'),
      xpHaz('dibujo', 'Quince monedas de 1 y de 5 suman 39. Cambia monedas hasta lograrlo.', { dib: monedas, v: { n: 15, k: 0, G: 5, P: 1 }, metas: { k: 6 }, alto: 210, manijas: [{ k: 'k', min: 0, max: 15, paso: 1, et: 'monedas de 5' }],
        lee: v => `$5 \\cdot ${v.k} + ${15 - v.k} = ${15 + 4 * v.k}$`, dice: v => `Cada cambio sube 4. Van ${15 + 4 * v.k}.` }, 'Todas de 1 son 15; faltan 24 y cada cambio sube 4: seis monedas de 5.')],
    ['Mezclas',
      xpMira('dibujo', 'Tercera idea: en una mezcla se suma lo que **vale** cada parte.', { dib: mezcla, v: { a: 3, pa: 4, b: 3, pb: 10, un: 'kg' }, alto: 180 }, [
        ['Tres kilos de 4 mil y tres kilos de 10 mil. Mitad y mitad: la mezcla vale 7 mil el kilo.', {}, '$\\tfrac{3 \\cdot 4 + 3 \\cdot 10}{6} = 7$'],
        ['Si se pone más del barato, 6 kilos, el precio baja hacia 4.', { a: 6 }, '$\\tfrac{6 \\cdot 4 + 3 \\cdot 10}{9} = 6$'],
        ['Se suma lo que vale cada parte y se divide entre todos los kilos.', {}, '$\\tfrac{24 + 30}{9} = 6$'],
        ['El precio de la mezcla siempre queda entre los dos.', {}, '$4 < 6 < 10$'],
      ], 'Valor de la mezcla = (cantidad × precio de cada parte, sumado) ÷ cantidad total.'),
      xpHaz('dibujo', 'Hay 2 kg de maní de 8 mil. ¿Cuántos kilos de uno de 5 mil se le agregan para que la mezcla valga 6 mil?', { dib: (v, K) => mezcla({ a: 2, pa: 8, b: v.b, pb: 5, un: 'kg' }, K), v: { b: 1 }, metas: { b: 4 }, alto: 230, manijas: [{ k: 'b', min: 1, max: 8, paso: 1, et: 'kilos de 5 mil' }],
        lee: v => `$\\tfrac{2 \\cdot 8 + ${v.b} \\cdot 5}{${2 + v.b}} = ${N((16 + 5 * v.b) / (2 + v.b))}$`, dice: v => `La mezcla valdría ${N((16 + 5 * v.b) / (2 + v.b))} mil el kilo.` }, '$\\tfrac{16 + 20}{6} = 6$: cuatro kilos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Hay 14 asientos entre bancos de 3 patas y sillas de 4, y 48 patas en total. Pon las patas si todos fueran bancos, las sillas y los bancos.', { slots: [{ x: 62, y: 58, w: 96, et: 'todos bancos' }, { x: 170, y: 58, w: 96, et: 'sillas' }, { x: 278, y: 58, w: 96, et: 'bancos' }], fichas: ['42', '6', '8', '56', '7', '12'], meta: ['42', '6', '8'], alto: 106, pista: 'Cada banco que se cambia por silla agrega 1 pata. Faltan 48 − 42.' }, '$14 \\cdot 3 = 42$; faltan 6 patas, una por silla: 6 sillas y 8 bancos.')],
  ], 'Los mismos años para todos, cambios de uno por otro, y sumar lo que vale cada parte.');
}
;
//#archivo js/explora-pu-ec-3.js
// Preuniversitario · pu-ec-3 «Sistemas y desigualdades» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Recibos: filas de dibujos (cafés en azul, tortas en dorado) con su total.
  const rec = (v, K) => v.f.map(([c, t, s], i) => { const y = 40 + i * 52; let h = ''; for (let k = 0; k < c; k++) h += K.r(26 + k * 34, y - 14, 26, 28, 'fa', 6) + K.t(39 + k * 34, y + 5, 'c', 's'); for (let k = 0; k < t; k++) h += K.c(140 + k * 34, y, 14, 'fg') + K.t(140 + k * 34, y + 5, 't', 's'); return h + K.t(262, y + 5, `= ${s}`, 'b', 'start'); }).join('') + K.f(v.r ?? 0, K.l(20, 118, 320, 118, 'lm')) + K.t(170, 40 + v.f.length * 52 + 4, v.p || '', 'b ta');
  // Recta con una solución pintada desde b hacia dir.
  const X = x => 170 + x * 22, recta = (v, K) => { let h = K.l(12, 90, 328, 90, 'lm'); for (let k = -7; k <= 7; k++) h += K.l(X(k), 86, X(k), 94, 'lm') + K.t(X(k), 112, K.sig(k), k === 0 ? 's' : 's tm'); return h + (v.sol ? K.l(X(v.b) + 8 * Math.sign(v.dir), 90, v.dir > 0 ? 326 : 14, 90, 'la gr') + K.ar(X(v.b) + 8 * Math.sign(v.dir), 90, v.dir > 0 ? 328 : 12, 90, 'la gr') + K.c(X(v.b), 90, 8, v.ab ? 'fn' : 'fA') : '') + K.t(170, 40, v.t || '', 'b ta'); };
  // Dos puntos en la recta: p < q, y sus imágenes al multiplicar por k.
  const dos = (v, K) => recta({ t: v.t }, K) + K.c(X(v.p), 90, 10, 'fA') + K.t(X(v.p), 72, K.sig(Math.round(v.p * 10) / 10), 'ta') + K.c(X(v.q), 90, 10, 'fG') + K.t(X(v.q), 72, K.sig(Math.round(v.q * 10) / 10), 'tg');

  xpLec('pu-ec-3', [
    ['Dos recibos',
      xpMira('dibujo', 'Empecemos por la idea: dos condiciones a la vez se **comparan**, como dos recibos.', { dib: rec, v: { f: [[2, 3, 19], [2, 1, 9]], p: '', r: 0 }, alto: 170 }, [
        ['Dos cafés y tres tortas cuestan 19. Dos cafés y una torta, 9.', {}],
        ['Los dos recibos tienen los mismos cafés. Se diferencian en dos tortas.', { p: '3 − 1 = 2 tortas' }],
        ['Y en el precio se diferencian en 10: dos tortas valen 10.', { p: '2t = 19 − 9 = 10' }, '$19 - 9 = 10$'],
        ['Cada torta vale 5.', { p: 't = 5' }, '$t = 5$'],
        ['En el segundo recibo: dos cafés más 5 son 9, así que cada café vale 2.', { p: 'c = 2' }, '$2c + 5 = 9$'],
      ], 'Si dos ecuaciones comparten una parte, réstalas: esa parte desaparece.'),
      xpHaz('dibujo', 'Un lápiz y dos borradores cuestan 8; tres lápices y dos borradores, 12. Ajusta los dos precios.', { dib: (v, K) => [[1, 2, 8], [3, 2, 12]].map(([a, b, s], i) => { const y = 40 + i * 44, t = a * v.l + b * v.b; let h = ''; for (let k = 0; k < a; k++) h += K.r(26 + k * 34, y - 12, 26, 24, 'fa', 6) + K.t(39 + k * 34, y + 5, v.l, 's'); for (let k = 0; k < b; k++) h += K.c(146 + k * 34, y, 13, 'fg') + K.t(146 + k * 34, y + 5, v.b, 's'); return h + K.t(212, y + 5, `= ${t}`, t === s ? 'b to' : 'b tf', 'start') + K.t(290, y + 5, `(${s})`, 'tm', 'start'); }).join(''), v: { l: 5, b: 1 }, metas: { l: 2, b: 3 }, alto: 210, manijas: [{ k: 'l', min: 0, max: 8, paso: 1, et: 'lápiz' }, { k: 'b', min: 0, max: 8, paso: 1, et: 'borrador' }],
        lee: v => `$${v.l} + 2 \\cdot ${v.b} = ${v.l + 2 * v.b} \\qquad 3 \\cdot ${v.l} + 2 \\cdot ${v.b} = ${3 * v.l + 2 * v.b}$`, dice: () => 'Los dos recibos deben cuadrar a la vez. Se diferencian en dos lápices.' }, 'Dos lápices son $12 - 8 = 4$: cada uno 2, y el borrador 3.')],
    ['Suma y diferencia',
      xpMira('dibujo', 'Segunda idea: si se conocen la **suma** y la **diferencia**, se emparejan.', { dib: (v, K) => K.t(30, 46, 'mayor', 's tm', 'start') + K.r(30, 52, v.s * 14, 32, 'fa') + K.r(30 + v.s * 14, 52, v.d * 14, 32, 'ff') + K.t(30, 112, 'menor', 's tm', 'start') + K.r(30, 118, v.s * 14, 32, 'fg') + K.t(170, 28, v.p || '', 'b ta') + K.f(v.n, K.t(30 + v.s * 7, 73, v.s, 's') + K.t(30 + v.s * 7, 139, v.s, 's')) + (v.d > 0.2 ? K.t(30 + v.s * 14 + v.d * 7, 73, '4', 's') : ''), v: { s: 7, d: 4, p: '', n: 0 }, alto: 165 }, [
        ['Dos números suman 18 y el mayor le lleva 4 al menor.', { p: 'suman 18' }],
        ['Si al mayor le quitamos los 4 de ventaja, quedan iguales y suman 14.', { d: 0, p: '18 − 4 = 14' }, '$18 - 4 = 14$'],
        ['Cada uno es la mitad de 14: siete. Ese es el menor.', { n: 1, p: 'menor: 7' }, '$14 \\div 2 = 7$'],
        ['El mayor es 7 más los 4: once.', { d: 4, p: 'mayor: 11' }, '$7 + 4 = 11$'],
        ['Con ecuaciones es sumar las dos: 2x es 18 más 4.', {}, '$2x = 18 + 4 = 22$'],
      ], 'Menor = (suma − diferencia) ÷ 2. Mayor = (suma + diferencia) ÷ 2.'),
      xpHaz('fichas', 'Dos números suman 26 y se llevan 8. Pon el menor y el mayor.', { slots: [{ x: 110, y: 56, w: 92, et: 'menor' }, { x: 230, y: 56, w: 92, et: 'mayor' }], fichas: ['9', '17', '18', '8', '13'], meta: ['9', '17'], alto: 104, pista: 'Quita la ventaja: 26 − 8 = 18, y reparte entre 2.' }, '$18 \\div 2 = 9$ y $9 + 8 = 17$.')],
    ['Desigualdades',
      xpMira('dibujo', 'Tercera idea: multiplicar por un negativo **voltea** la desigualdad.', { dib: (v, K) => (v.m < 0.5 ? dos(v, K) : recta(v, K)), v: { m: 0, p: 2, q: 5, t: '2 < 5', sol: 0, b: 0, dir: 1, ab: 0 }, alto: 130 }, [
        ['2 es menor que 5: está más a la izquierda.', {}, '$2 < 5$'],
        ['Si multiplicamos los dos por −1, saltan al otro lado del cero, en espejo.', { p: -2, q: -5, t: '−2 > −5' }],
        ['Ahora −2 está a la derecha de −5: el signo se volteó.', {}, '$-2 > -5$'],
        ['Para resolver −4x < 8, se divide entre −4 y se voltea.', { m: 1, t: 'x > −2', sol: 1, b: -2, dir: 1, ab: 1 }, '$-4x < 8 \\;\\Rightarrow\\; x > -2$'],
        ['Sumar o restar no voltea nada; solo multiplicar o dividir por un negativo.', {}],
      ], 'Se despeja como una ecuación, pero al multiplicar o dividir por un negativo se voltea el signo.'),
      xpHaz('dibujo', 'Pinta la solución de $1 - 2x \\ge -7$: mueve el borde y elige hacia dónde va la flecha.', { dib: (v, K) => recta({ ...v, sol: 1, ab: 0, t: `x ${v.dir > 0 ? '≥' : '≤'} ${K.sig(v.b)}` }, K), v: { b: 0, dir: 1 }, metas: { b: 4, dir: -1 }, alto: 190,
        manijas: [{ k: 'b', min: -6, max: 6, paso: 1, r: 10, en: v => [X(v.b), 90], de: x => (x - 170) / 22 }, { k: 'dir', min: -1, max: 1, paso: 2, et: 'sentido de la flecha', rot: v => (v.dir > 0 ? '→' : '←') }],
        lee: v => `$x = ${v.b}: \\; 1 - 2 \\cdot ${v.b < 0 ? `(${v.b})` : v.b} = ${1 - 2 * v.b}$`, dice: v => { const p = v.dir > 0 ? Math.max(5, v.b + 1) : v.b; return 1 - 2 * p < -7 ? `Tu zona incluye el ${K1(p)}, y 1 − 2x da ${K1(1 - 2 * p)}: menos que −7.` : v.b < 4 ? 'Todos los de tu zona cumplen, pero quedan otros por fuera, como el 4.' : 'Todos cumplen, y no queda ninguno por fuera.'; } }, '$-2x \\ge -8$; al dividir entre $-2$ se voltea: $x \\le 4$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un taxi cobra 5 mil de arranque y 3 mil por kilómetro. Con 32 mil, ¿cuántos kilómetros como **máximo** se pueden recorrer?', { dib: (v, K) => K.t(170, 40, `5 + 3 · ${v.k} = ${5 + 3 * v.k}`, 5 + 3 * v.k > 32 ? 'B tf' : 'B ta') + K.r(30, 70, 280, 30, 'fc') + K.r(30, 70, Math.min(280, (5 + 3 * v.k) * 7), 30, 5 + 3 * v.k > 32 ? 'ff' : 'fa') + K.l(30 + 32 * 7, 62, 30 + 32 * 7, 108, 'lg gr') + K.t(30 + 32 * 7, 124, '32', 'tg'), v: { k: 2 }, metas: { k: 9 }, alto: 190, manijas: [{ k: 'k', min: 0, max: 12, paso: 1, et: 'kilómetros' }],
        lee: () => '$5 + 3k \\le 32$', dice: v => (5 + 3 * v.k > 32 ? 'Se pasó del dinero.' : v.k < 9 ? 'Todavía alcanza para más.' : 'Justo: uno más ya no alcanza.') }, '$3k \\le 27$: como máximo 9 km.')],
  ], 'Restar recibos, emparejar suma y diferencia, y voltear el signo con los negativos.');
  function K1(x) { return String(x).replace('-', '−'); }
}
;
//#archivo js/explora-pu-cj-1.js
// Preuniversitario · pu-cj-1 «Operaciones y Venn» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Dos círculos y sus cuatro zonas como caminos: a = solo A, i = ambos, b = solo B, o = afuera.
  const AX = 130, BX = 210, CY = 96, R = 68, dy = Math.sqrt(R * R - 1600), y1 = CY - dy, y2 = CY + dy;
  const P = { a: `M170 ${y1} A${R} ${R} 0 1 0 170 ${y2} A${R} ${R} 0 0 1 170 ${y1} Z`, i: `M170 ${y1} A${R} ${R} 0 0 1 170 ${y2} A${R} ${R} 0 0 1 170 ${y1} Z`, b: `M170 ${y1} A${R} ${R} 0 1 1 170 ${y2} A${R} ${R} 0 0 0 170 ${y1} Z` };
  const zona = (k, cls) => `<path class="xf ${cls} sn" d="${P[k]}"/>`;
  const venn = (v, K) => {
    let h = K.r(16, 8, 308, 190, v.o > 0.5 ? 'fa' : 'fc', 10);
    if (v.o > 0.5) h += ['a', 'i', 'b'].map(k => zona(k, 'fop')).join('');
    for (const k of ['a', 'i', 'b']) if (v[k] > 0.5) h += zona(k, 'fa');
    return h + K.c(AX, CY, R, 'fn') + K.c(BX, CY, R, 'fn') + K.t(AX - 62, 32, 'A', 'b ta') + K.t(BX + 62, 32, 'B', 'b tg');
  };
  const num = (v, K) => venn(v, K) + [['na', 105], ['ni', 170], ['nb', 235]].map(([k, x]) => K.t(x, CY + 6, v[k] ?? '', 'b')).join('') + K.t(44, 172, v.no ?? '', 'b tm') + (v.p ? K.t(170, 217, v.p, 'ta') : '');
  // Zonas para fichas: solo A, ambos, solo B y afuera.
  const Z = [{ x: 98, y: 96, w: 76, h: 112, n: 4, libre: true }, { x: 170, y: 96, w: 58, h: 100, n: 3, libre: true }, { x: 242, y: 96, w: 76, h: 112, n: 4, libre: true }, { x: 170, y: 172, w: 290, h: 24, n: 4, libre: true }];

  // Zona donde se suelta una ficha: según la distancia a los centros.
  const donde = (x, y) => { if (x < 10 || x > 330 || y < 4 || y > 202) return -1; const a = Math.hypot(x - AX, y - CY) <= R, b = Math.hypot(x - BX, y - CY) <= R; return a && b ? 1 : a ? 0 : b ? 2 : 3; };

  // Cada número camina hasta su zona del diagrama.
  const vZonas = (v, K) => {
    let h = `<rect class="xf fn" x="6" y="36" width="328" height="186" rx="14" style="stroke:var(--line)"/>` + K.c(134, 112, 66, 'fa') + K.c(206, 112, 66, 'fg') + K.t(80, 56, 'A: pares', 's ta') + K.t(276, 56, 'B: de 5', 's tg') + K.t(318, 214, 'U', 's tm', 'end');
    [['1', 0, [40, 204]], ['2', 'a', [96, 96]], ['4', 'a', [96, 134]], ['5', 'b', [244, 96]], ['10', 'i', [170, 112]], ['15', 'b', [244, 134]]].forEach(([n, z, d], i) => {
      const k = z === 0 ? v.o : v[z], x = K.lerp(40 + i * 52, d[0], k), y = K.lerp(18, d[1], k);
      h += VV.bola(x, y, 15, z === 'i' ? 'fo' : z === 'a' ? 'fa' : z === 'b' ? 'fg' : 'fc', n);
    });
    return h;
  };
  xpLec('pu-cj-1', [
    ['Cada cosa en su zona',
      xpMira('dibujo', 'Empecemos por la idea: dos círculos hacen **cuatro zonas**.', { dib: vZonas, v: { a: 0, i: 0, b: 0, o: 0 }, alto: 230 }, [
        ['A son los pares y B, los múltiplos de 5. Repartimos algunos números.', {}],
        ['El 2 y el 4 son pares y no múltiplos de 5: van solo en A.', { a: 1 }],
        ['El 10 cumple las dos cosas: va en el centro, en la intersección.', { i: 1 }],
        ['El 5 y el 15, solo en B.', { b: 1 }],
        ['Y el 1 no cumple ninguna: queda afuera, en el universo.', { o: 1 }],
      ], 'Pregunta dos veces: ¿está en A?, ¿está en B? Las respuestas dicen la zona.'),
      xpHaz('fichas', 'A: divisores de 12. B: impares. Ubica los números.', { slots: Z.map((z, i) => (i === 3 ? { ...z, y: 180, h: 34 } : z)), donde, fichas: ['1', '2', '3', '4', '5', '6', '7', '8'], meta: [['2', '4', '6'], ['1', '3'], ['5', '7'], '8'], alto: 202, fondo: K => venn({}, K), pista: 'El 1 y el 3 dividen a 12 y son impares.' }, 'Solo A: 2, 4, 6. Ambos: 1, 3. Solo B: 5, 7. Afuera: 8.')],
    ['Las operaciones se pintan',
      xpMira('dibujo', 'Segunda idea: cada operación **pinta** unas zonas.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0 }, alto: 206 }, [
        ['Unión: lo que está en A, en B o en los dos.', { a: 1, i: 1, b: 1 }, '$A \\cup B$'],
        ['Intersección: solo lo que está en los dos.', { a: 0, b: 0 }, '$A \\cap B$'],
        ['Diferencia A menos B: lo de A, quitándole lo que también es de B.', { a: 1, i: 0 }, '$A - B$'],
        ['Complemento de A: todo lo que **no** está en A, también lo de afuera.', { a: 0, b: 1, o: 1 }, '$A^c$'],
        ['Complemento de la unión: solo lo de afuera.', { b: 0 }, '$(A \\cup B)^c$'],
      ], 'Unión: todo. Intersección: lo común. Diferencia: quitar lo común. Complemento: lo que falta del universo.'),
      xpHaz('fichas', 'Pinta $(A \\cap B)^c$: lleva una mancha a cada zona que le pertenece.', { slots: Z.map((z, i) => (i === 3 ? { ...z, y: 180, h: 34, n: 2 } : { ...z, n: 2 })), donde, fichas: ['●', '●', '●', '●'], meta: ['●', null, '●', '●'], alto: 202, fondo: (K, v, q) => venn({ a: q[0].length, i: q[1].length, b: q[2].length, o: q[3].length }, K), dice: q => (q[1].length ? 'El centro es justo lo que no va.' : 'Es todo lo que no está en la intersección.'), pista: 'Va todo menos el centro: solo A, solo B y afuera.' }, 'Todo menos el centro: es lo contrario de la intersección.')],
    ['Contar sin repetir',
      xpMira('dibujo', 'Tercera idea: al contar la unión, lo común **no se cuenta dos veces**.', { dib: num, v: { a: 1, i: 1, b: 1, o: 0, na: '', ni: '', nb: '', no: '', p: '' }, alto: 224 }, [
        ['A tiene 13 elementos, B tiene 8 y en común tienen 5.', { ni: '5' }],
        ['Solo en A quedan 13 menos 5: ocho.', { na: '8' }, '$13 - 5 = 8$'],
        ['Solo en B, 8 menos 5: tres.', { nb: '3' }, '$8 - 5 = 3$'],
        ['En la unión hay 8 más 5 más 3: dieciséis.', { p: '8 + 5 + 3 = 16' }, '$13 + 8 - 5 = 16$'],
        ['Sumar 13 y 8 daría 21: los 5 comunes se contarían dos veces.', {}],
      ], '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.'),
      xpHaz('fichas', 'A tiene 14 elementos, B tiene 11 y la unión, 19. Llena las zonas.', { slots: [{ x: 98, y: 96, w: 52 }, { x: 170, y: 96, w: 44 }, { x: 242, y: 96, w: 52 }], fichas: ['8', '6', '5', '14', '11', '3'], meta: ['8', '6', '5'], alto: 202, fondo: K => venn({}, K), pista: '14 + 11 son 25, y la unión es 19: sobran los que se contaron dos veces.' }, '$25 - 19 = 6$ en común; $14 - 6 = 8$ y $11 - 6 = 5$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un grupo de 30, 16 están en A, 12 en B y 5 en los dos. Llena las cuatro zonas.', { slots: [{ x: 98, y: 96, w: 52 }, { x: 170, y: 96, w: 44 }, { x: 242, y: 96, w: 52 }, { x: 54, y: 164, w: 52, h: 34 }], fichas: ['11', '5', '7', '7', '16', '12', '2'], meta: ['11', '5', '7', '7'], alto: 202, fondo: K => venn({}, K), pista: 'Empieza por el centro. Afuera quedan 30 menos los de la unión.' }, 'Centro 5, solo A 11, solo B 7: la unión es 23 y afuera quedan 7.')],
  ], 'Cuatro zonas, operaciones que las pintan y lo común que se cuenta una sola vez.');
}
;
//#archivo js/explora-pu-cj-2.js
// Preuniversitario · pu-cj-2 «Encuestas» (Explora). Los ejemplos no son los de los ejercicios.
{
  const dos = (v, K) => K.r(16, 8, 308, 168, 'fc', 10) + K.c(130, 94, 66, 'fa') + K.c(210, 94, 66, 'fg') + K.t(62, 30, v.A, 's ta') + K.t(278, 30, v.B, 's tg') + K.t(102, 100, v.na ?? '', 'b') + K.t(170, 100, v.ni ?? '', 'b') + K.t(238, 100, v.nb ?? '', 'b') + K.t(52, 164, v.no ?? '', 'b tm') + (v.p ? K.t(170, 198, v.p, 'ta') : '');
  const C3 = [[135, 84], [205, 84], [170, 144]], tres = (v, K) => K.c(...C3[0], 62, 'fa') + K.c(...C3[1], 62, 'fg') + K.c(...C3[2], 62, 'ff') + K.t(70, 26, v.e?.[0] ?? 'A', 'ta') + K.t(270, 26, v.e?.[1] ?? 'B', 'tg') + K.t(250, 196, v.e?.[2] ?? 'C', 'tf') + [['abc', 170, 108], ['ab', 170, 70], ['ac', 132, 126], ['bc', 208, 126], ['a', 102, 74], ['b', 238, 74], ['c', 170, 176]].map(([k, x, y]) => K.t(x, y + 5, v[k] ?? '', 'b')).join('');
  // Dos barras sobre una de total T: la de B se corre y lo que se solapa es «los dos».
  const barras = (v, K) => { const u = 290 / v.M, a = v.a * u, b = v.b * u, xb = 24 + a - v.s * u; return K.t(24, 22, `${v.T - v.n} tienen alguno`, 's tm', 'start') + K.r(24, 30, (v.T - v.n) * u, 18, 'fc') + K.r(24 + (v.T - v.n) * u, 30, v.n * u, 18, 'fM') + K.r(24, 62, a, 32, 'fa') + K.t(30, 83, `A ${v.a}`, 's', 'start') + K.r(xb, 98, b, 32, 'fg') + K.t(xb + 6, 119, `B ${v.b}`, 's', 'start') + (v.s > 0 ? K.r(xb, 62, v.s * u, 68, 'ff d') + K.t(xb + v.s * u / 2, 150, `los dos ${Math.round(v.s)}`, 'tf') : '') + K.l(24 + (v.T - v.n) * u, 26, 24 + (v.T - v.n) * u, 134, 'lo d'); };

  xpLec('pu-cj-2', [
    ['Del centro hacia afuera',
      xpMira('dibujo', 'Empecemos por la idea: una encuesta se llena **desde el centro**.', { dib: dos, v: { A: 'música', B: 'cine', na: '', ni: '', nb: '', no: '', p: '50 personas' }, alto: 205 }, [
        ['De 50 personas, 28 oyen música, 20 van a cine y 9 hacen las dos cosas.', {}],
        ['Primero el centro: los 9 que hacen las dos.', { ni: '9' }],
        ['De los 28 de música, 9 ya están puestos. Solo música: 19.', { na: '19' }, '$28 - 9 = 19$'],
        ['De los 20 de cine, solo cine: 11.', { nb: '11' }, '$20 - 9 = 11$'],
        ['Adentro hay 39. De 50, afuera quedan 11 que no hacen ninguna.', { no: '11' }, '$50 - (19 + 9 + 11) = 11$'],
      ], 'Primero los que hacen las dos; luego se restan; al final, los de afuera.'),
      xpHaz('fichas', 'De 45 lectores, 24 leen novela, 19 leen poesía y 8 leen las dos. Llena el diagrama.', { slots: [{ x: 102, y: 94, w: 52 }, { x: 170, y: 94, w: 44 }, { x: 238, y: 94, w: 52 }, { x: 54, y: 156, w: 52, h: 34 }], fichas: ['16', '8', '11', '10', '24', '19', '2'], meta: ['16', '8', '11', '10'], alto: 186, fondo: K => dos({ A: 'novela', B: 'poesía' }, K), pista: 'El centro es 8. A cada grupo réstale esos 8.' }, 'Centro 8, solo novela 16, solo poesía 11 y afuera $45 - 35 = 10$.')],
    ['Cuando no dicen el centro',
      xpMira('dibujo', 'Segunda idea: si no dicen cuántos hacen las dos, **lo que sobra** los delata.', { dib: barras, v: { T: 32, M: 38, n: 3, a: 20, b: 17, s: 0 }, alto: 165 }, [
        ['De 32 personas, 20 tienen A, 17 tienen B y 3 no tienen ninguno.', {}],
        ['Con alguno hay 32 menos 3: veintinueve. Es la línea verde.', {}, '$32 - 3 = 29$'],
        ['Pero 20 más 17 son 37: la barra se pasa por 8.', {}, '$37 - 29 = 8$'],
        ['Esos 8 se contaron dos veces: se solapan las barras hasta la línea.', { s: 8 }],
        ['Ocho tienen los dos. Solo A: 12. Solo B: 9.', {}, '$12 + 8 + 9 = 29$'],
      ], 'Los dos = (A + B) − los que tienen alguno.'),
      xpHaz('dibujo', 'De 50 personas, 30 tienen A, 26 tienen B y 4 ninguno. Corre la barra B hasta que cuadre con la línea.', { dib: barras, v: { T: 50, M: 60, n: 4, a: 30, b: 26, s: 0 }, metas: { s: 10 }, alto: 165, manijas: [{ k: 's', min: 0, max: 20, paso: 1, r: 11, en: v => [24 + (v.a + v.b - v.s) * 290 / 60, 114], de: x => 56 - (x - 24) * 60 / 290 }],
        lee: v => `$30 + 26 - ${v.s} = ${56 - v.s}$`, dice: v => `Con alguno hay ${56 - v.s}. Deben ser 50 − 4 = 46.` }, '$56 - 46 = 10$ tienen los dos.')],
    ['Tres conjuntos',
      xpMira('dibujo', 'Tercera idea: con tres círculos es **lo mismo**: del centro hacia afuera.', { dib: tres, v: { e: ['inglés', 'francés', 'alemán'], abc: '', ab: '', ac: '', bc: '', a: '', b: '', c: '' }, alto: 212 }, [
        ['Los que estudian los tres idiomas son 3: van en el centro.', { abc: '3' }],
        ['Inglés y francés son 7 en total. Tres ya están en el centro: quedan 4.', { ab: '4' }, '$7 - 3 = 4$'],
        ['Inglés y alemán son 5: quedan 2. Francés y alemán son 4: queda 1.', { ac: '2', bc: '1' }, '$5 - 3 = 2 \\quad 4 - 3 = 1$'],
        ['Inglés son 15. Ya hay 3, 4 y 2 adentro: solo inglés, 6.', { a: '6' }, '$15 - 9 = 6$'],
        ['Francés son 13 en total: quedan 5. Alemán son 10: quedan 4.', { b: '5', c: '4' }],
      ], 'Centro, luego las parejas (restando el centro) y al final los que hacen una sola.'),
      xpHaz('fichas', 'En A y B hay 5, en A y C 6, en B y C 4 (contando los 2 que están en los tres) y en A 15. Llena las zonas vacías.', { slots: [{ x: 170, y: 64, w: 40, h: 36 }, { x: 126, y: 130, w: 40, h: 36 }, { x: 214, y: 130, w: 40, h: 36 }, { x: 98, y: 72, w: 42, h: 36 }], fichas: ['3', '4', '2', '6', '5', '9'], meta: ['3', '4', '2', '6'], alto: 212, fondo: K => tres({ abc: '2' }, K), pista: 'A cada pareja réstale los 2 del centro.' }, '$5 - 2 = 3$, $6 - 2 = 4$, $4 - 2 = 2$ y $15 - 2 - 3 - 4 = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una oficina de 36 todos toman té o café: 20 té y 22 café. Pon los que toman los dos, solo té y solo café.', { slots: [{ x: 66, y: 58, w: 88, et: 'los dos' }, { x: 170, y: 58, w: 88, et: 'solo té' }, { x: 274, y: 58, w: 88, et: 'solo café' }], fichas: ['6', '14', '16', '20', '22', '8'], meta: ['6', '14', '16'], alto: 106, pista: '20 + 22 son 42, y solo hay 36 personas.' }, '$42 - 36 = 6$; solo té 14 y solo café 16.')],
  ], 'Del centro hacia afuera, y lo que sobra al sumar es lo que está en los dos.');
}
;
//#archivo js/explora-pu-nu-1.js
// Preuniversitario · pu-nu-1 «Primos y divisibilidad» (Explora). Los ejemplos no son los de los ejercicios.
{
  // n puntos en filas de c: si sobra, la última fila queda incompleta.
  const puntos = (v, K) => { const n = Math.round(v.n), c = Math.max(1, Math.round(v.c)), f = Math.ceil(n / c), u = Math.min(26, 290 / c, 130 / f); let h = ''; for (let i = 0; i < n; i++) { const r = Math.floor(i / c), inc = r === f - 1 && n % c; h += K.c(170 + (i % c - (c - 1) / 2) * u, 40 + r * u, u * 0.36, inc ? 'fF' : 'fA'); } return h + K.t(170, 22, n % c ? `sobran ${n % c}` : `${f} × ${c} = ${n}`, n % c ? 'tf' : 'b ta'); };
  // Árbol de factores por pasos: lista de [número, izquierda, derecha].
  const arbol = (v, K) => { const q = Math.round(v.n); let h = K.t(120, 30, '60', 'B'), x = 120, y = 30; [['2', '30'], ['2', '15'], ['3', '5']].forEach(([a, b], i) => { if (i < q) { h += K.l(x - 6, y + 8, x - 34, y + 32, 'lm') + K.l(x + 6, y + 8, x + 34, y + 32, 'lm') + K.c(x - 42, y + 46, 15, 'fA') + K.t(x - 42, y + 51, a, 'tc') + (i === 2 ? K.c(x + 42, y + 46, 15, 'fA') + K.t(x + 42, y + 51, b, 'tc') : K.t(x + 42, y + 52, b, 'b')); x += 42; y += 46; } }); return h + K.t(182, 66, v.p || '', 'ta', 'start'); };
  const crit = (v, K) => K.t(170, 70, v.t, 'B') + K.t(170, 112, v.a || '', 'b ta') + K.t(170, 146, v.b || '', 'tg');

  // Los atajos se ven agrupando puntos.
  const vAtajos = (v, K) => {
    const e = Math.round(v.e);
    const puntos = (n, porFila, y, sobraDesde = 99) => Array.from({ length: n }, (_, i) => K.c(170 - (porFila - 1) * 11 + (i % porFila) * 22, y + Math.floor(i / porFila) * 22, 8, i >= sobraDesde ? 'ff' : 'fa')).join('');
    const cifras = (s, marca, y = 46) => [...s].map((d, i) => K.r(170 - s.length * 22 + i * 44 + 4, y - 24, 36, 40, marca(i) ? 'fg' : 'fc', 8) + K.t(170 - s.length * 22 + i * 44 + 22, y + 3, d, 'b')).join('');
    const E = [
      () => cifras('3741', () => true) + K.t(170, 92, '3 + 7 + 4 + 1 = 15', 'b tg') + puntos(15, 3, 109) + K.t(290, 160, 'de 3: sí', 'b to'),
      () => cifras('3741', () => true) + K.t(170, 92, 'suma 15', 'b tg') + puntos(15, 9, 120, 9) + K.t(170, 190, 'sobran 6: de 9, no', 'b tf'),
      () => cifras('3741', i => i === 3) + puntos(1, 2, 100, 0) + K.t(170, 140, 'última cifra: 1', 'b tg') + K.t(170, 172, 'ni de 2, ni de 5, ni de 10', 'tf'),
      () => cifras('5316', i => i > 1) + puntos(16, 4, 92) + K.t(170, 196, '16 = 4 · 4: de 4, sí', 'b to'),
      () => cifras('5316', () => true) + VV.chip(110, 100, 'par: de 2', 'fa') + VV.chip(236, 100, 'suma 15: de 3', 'fg') + K.ar(120, 118, 154, 146, 'lo') + K.ar(224, 118, 190, 146, 'lo') + K.t(170, 176, 'de 6: sí', 'B to'),
      () => puntos(6, 6, 60) + K.t(170, 104, '6 = 2 · 3', 'b') + puntos(6, 3, 130) + K.t(170, 196, '2 y 3 no comparten primos', 's tm'),
      () => K.t(170, 28, '20 puntos', 's tm') + puntos(20, 8, 56, 16) + K.t(170, 150, 'de 2 y de 4: sí', 'ta') + K.t(170, 180, 'sobran 4: de 8, no', 'b tf'),
    ];
    return E[e]();
  };
  // La última cifra solo mira las últimas cifras, y las potencias dan vueltas.
  xpLec('pu-nu-1', [
    ['Primos: los que no se acomodan',
      xpMira('dibujo', 'Empecemos por la idea: dividir es **acomodar en filas** iguales.', { dib: puntos, v: { n: 12, c: 12 }, alto: 190 }, [
        ['Doce puntos en una fila.', {}, '$12 = 1 \\cdot 12$'],
        ['También caben en filas de 4: por eso 4 y 3 son divisores de 12.', { c: 4 }, '$12 = 3 \\cdot 4$'],
        ['En filas de 5 no: sobran 2. El 5 no divide a 12.', { c: 5 }],
        ['Ahora 7 puntos. En filas de 2, de 3, de 4… siempre sobra algo.', { n: 7, c: 3 }],
        ['Solo se acomodan en una fila de 7. El 7 es **primo**: lo dividen solo 1 y él.', { c: 7 }, '$7 = 1 \\cdot 7$'],
        ['El 1 no es primo, y el 2 es el único primo par.', { n: 2, c: 2 }],
      ], 'Primo: solo se acomoda en una fila. Compuesto: forma un rectángulo.'),
      xpHaz('dibujo', 'Muestra que 35 **no** es primo: busca filas, de más de uno, en que no sobre nada.', { dib: puntos, v: { n: 35, c: 2 }, cumple: v => v.c === 5 || v.c === 7, sol: { c: 5 }, alto: 235, manijas: [{ k: 'c', min: 2, max: 12, paso: 1, et: 'puntos por fila' }],
        lee: v => `$35 \\div ${v.c} = ${Math.floor(35 / v.c)}${35 % v.c ? ` \\text{ y sobran } ${35 % v.c}` : ''}$`, dice: v => (35 % v.c ? `En filas de ${v.c} sobran ${35 % v.c}.` : 'No sobra nada: es un divisor.') }, '$35 = 5 \\cdot 7$: no es primo.')],
    ['Descomponer en primos',
      xpMira('dibujo', 'Segunda idea: todo número se arma **multiplicando primos**.', { dib: arbol, v: { n: 0, p: '' }, alto: 205 }, [
        ['Empezamos con 60. ¿Lo divide el 2? Sí.', {}],
        ['60 es 2 por 30. El 2 es primo: queda encerrado.', { n: 1 }, '$60 = 2 \\cdot 30$'],
        ['30 es 2 por 15.', { n: 2 }, '$60 = 2 \\cdot 2 \\cdot 15$'],
        ['15 es 3 por 5, y los dos son primos. Se acabó.', { n: 3 }, '$60 = 2^2 \\cdot 3 \\cdot 5$'],
        ['Los divisores de 60 salen de combinar esos primos: hay 3 por 2 por 2, doce.', { p: '(2+1)(1+1)(1+1) = 12' }, '$3 \\cdot 2 \\cdot 2 = 12$'],
      ], 'Se divide entre primos hasta llegar a 1. Divisores: suma 1 a cada exponente y multiplica.'),
      xpHaz('fichas', 'Descompón 90 en primos: pon los cuatro factores, en cualquier orden.', { slots: [0, 1, 2, 3].map(i => ({ x: 74 + i * 64, y: 56, w: 54 })), fichas: ['2', '3', '3', '5', '9', '10', '6'], cumple: q => q.map(l => l[0]).sort().join() === '2,3,3,5', sol: ['2', '3', '3', '5'], alto: 86, fondo: K => K.t(2, 61, '90 =', '', 'start') + [0, 1, 2].map(i => K.t(106 + i * 64, 61, '·', 'b')).join(''), pista: 'Todos deben ser primos: 9, 10 y 6 no lo son.' }, '$90 = 2 \\cdot 3 \\cdot 3 \\cdot 5$.')],
    ['Criterios de divisibilidad',
      xpMira('dibujo', 'Tercera idea: hay **atajos** para saber si un número se deja dividir.', { dib: vAtajos, v: { e: 0 }, alto: 208 }, [
        ['Entre 3: se suman las cifras. 3 más 7 más 4 más 1 son 15, y 15 es de 3: sí.', { e: 0.01 }, '$15 = 3 \\cdot 5$'],
        ['Entre 9 es igual: 15 no es múltiplo de 9. No se puede.', { e: 1 }],
        ['Entre 2, 5 y 10 se mira la última cifra. 1 no sirve para ninguno.', { e: 2 }],
        ['Entre 4 se miran las dos últimas: en 5 316, el 16 es de 4. Sí.', { e: 3 }, '$16 = 4 \\cdot 4$'],
        ['Entre 6 debe cumplir con 2 y con 3: 5 316 es par y sus cifras suman 15. Sí.', { e: 4 }],
        ['Basta con 2 y 3: no comparten primos y su producto es 6.', { e: 5 }],
        ['Con 2 y 4 no basta para 8: el 20 cumple los dos y no es de 8.', { e: 6 }],
      ], '3 y 9: suma de cifras. 2, 5 y 10: última cifra. 4: dos últimas. 6: entre 2 y entre 3.'),
      xpHaz('fichas', 'El número 73_ debe ser divisible entre **4**. ¿Qué cifras pueden ir al final?', { slots: [{ x: 98, y: 66, w: 150, h: 72, n: 5, et: 'sirven', ey: -44 }, { x: 248, y: 66, w: 140, h: 72, n: 5, et: 'no sirven', ey: -44 }], fichas: ['0', '2', '4', '6', '8'], meta: [['2', '6'], ['0', '4', '8']], alto: 112, pista: 'Mira las dos últimas cifras: 30, 32, 34, 36 y 38.' }, '32 y 36 son múltiplos de 4; 30, 34 y 38 no.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Los divisores de 48 van por parejas. Completa las parejas y di cuántos divisores hay.', { slots: [0, 1, 2, 3].map(i => ({ x: 48 + i * 62, y: 96, w: 52 })).concat([{ x: 302, y: 96, w: 60, et: 'divisores' }]), fichas: ['24', '16', '12', '8', '10', '9', '18'], meta: ['24', '16', '12', '8', '10'], alto: 144, fondo: K => K.t(170, 22, '1 · 48', 'tm') + [2, 3, 4, 6].map((n, i) => K.t(48 + i * 62, 64, `${n} ·`, 'b')).join(''), pista: 'Cada pareja multiplica 48. Cuenta también el 1 y el 48.' }, '1·48, 2·24, 3·16, 4·12 y 6·8: cinco parejas, 10 divisores.')],
  ], 'Filas sin sobrantes, números armados con primos, y atajos para dividir.');
}
;
//#archivo js/explora-pu-nu-2.js
// Preuniversitario · pu-nu-2 «MCM y MCD» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Dos saltadores: múltiplos de a y de b hasta t.
  const saltos = (v, K) => { const M = v.max, X = t => 20 + t * 300 / M; let h = ''; [[v.a, 70, 'la', 'fA', 'ta'], [v.b, 130, 'lg', 'fG', 'tg']].forEach(([m, y, l, f, tc]) => { h += K.l(X(0), y, X(M), y, 'lm') + K.t(330, y - 30, `de ${m} en ${m}`, `s ${tc}`, 'end'); for (let t = 0; t + m <= v.t + 1e-6; t += m) h += `<path class="xl ${l}" d="M${K.n(X(t))} ${y} Q${K.n(X(t + m / 2))} ${y - 34} ${K.n(X(t + m))} ${y}"/>` + K.c(X(t + m), y, 4, f) + K.t(X(t + m), y + 17, t + m, 's'); }); return h + (v.ok > 0.99 ? K.l(X(v.t), 30, X(v.t), 66, 'lo d') + K.l(X(v.t), 92, X(v.t), 126, 'lo d') : ''); };
  // Dos cuerdas cortadas en pedazos de s.
  const cuerdas = (v, K) => { const u = 290 / Math.max(v.a, v.b), s = Math.max(1, Math.round(v.s)); return [[v.a, 50, 'fa'], [v.b, 112, 'fg']].map(([L, y, c]) => { let h = K.t(24, y - 8, `${L} ${v.un || 'm'}`, 's tm', 'start'); for (let x = 0; x + s <= L; x += s) h += K.r(24 + x * u + 0.8, y, s * u - 1.6, 28, c, 3); const r = L % s; return h + (r ? K.r(24 + (L - r) * u, y, r * u, 28, 'ff', 2) + K.t(24 + L * u, y + 44, `sobran ${r}`, 's tf', 'end') : K.t(24 + L * u, y + 44, `${L / s} pedazos`, 's to', 'end')); }).join(''); };
  const fact = (v, K) => [['24', ['2', '2', '2', '3'], 60], ['36', ['2', '2', '3', '3'], 116]].map(([n, f, y], j) => K.t(52, y + 6, `${n} =`, 'b', 'end') + f.map((p, i) => { const com = j === 0 ? [0, 1, 3].includes(i) : [0, 1, 2].includes(i); return K.c(88 + i * 44, y, 17, v.c > 0.5 && com ? 'fA' : v.m > 0.5 && (j === 0 ? i < 3 : i > 1) ? 'fG' : 'fc') + K.t(88 + i * 44, y + 5, p, (v.c > 0.5 && com) || (v.m > 0.5 && (j === 0 ? i < 3 : i > 1)) ? 'tc' : ''); }).join('')).join('') + K.t(170, 172, v.p || '', 'b ta');

  xpLec('pu-nu-2', [
    ['MCM: cuándo coinciden',
      xpMira('dibujo', 'Empecemos por la idea: el **mínimo común múltiplo** es el primer lugar donde coinciden.', { dib: saltos, v: { a: 6, b: 8, t: 0, max: 30, ok: 0 }, alto: 165 }, [
        ['Dos ranas salen juntas. Una salta de 6 en 6 y la otra de 8 en 8.', {}],
        ['Una pisa 6 y 12; la otra, 8. Aún no coinciden.', { t: 12 }],
        ['Ya van por 18 y por 16: tampoco.', { t: 18 }],
        ['En 24 pisan las dos: es el primer múltiplo común.', { t: 24, ok: 1 }, '$\\text{mcm}(6, 8) = 24$'],
        ['Después vuelven a coincidir en 48, 72… los múltiplos de 24.', {}],
      ], 'MCM: el menor número que es múltiplo de los dos. Sirve para «¿cuándo vuelven a coincidir?».'),
      xpHaz('dibujo', 'Una rana salta de 9 en 9 y otra de 15 en 15. Avanza hasta el primer lugar donde coinciden.', { dib: (v, K) => saltos({ ...v, ok: v.t % 9 === 0 && v.t % 15 === 0 ? 1 : 0 }, K), v: { a: 9, b: 15, t: 3, max: 60 }, metas: { t: 45 }, alto: 215, manijas: [{ k: 't', min: 3, max: 60, paso: 3, et: 'lugar' }],
        lee: v => `$${v.t} \\div 9 ${v.t % 9 ? '\\text{ no}' : '\\text{ sí}'} \\qquad ${v.t} \\div 15 ${v.t % 15 ? '\\text{ no}' : '\\text{ sí}'}$`, dice: () => 'Busca el primer número que sea de 9 y de 15.' }, 'Múltiplos de 15: 15, 30, **45**; y $45 = 9 \\cdot 5$.')],
    ['MCD: el pedazo más grande',
      xpMira('dibujo', 'Segunda idea: el **máximo común divisor** es el pedazo más grande que cabe en los dos.', { dib: cuerdas, v: { a: 20, b: 30, s: 1 }, alto: 170 }, [
        ['Dos cuerdas, de 20 y 30 metros. Se cortan en pedazos iguales, sin que sobre nada.', {}],
        ['Con pedazos de 4, en la segunda sobran 2. No sirve.', { s: 4 }],
        ['Con pedazos de 5 no sobra en ninguna: el 5 divide a los dos.', { s: 5 }],
        ['Con pedazos de 10 tampoco, y son más largos.', { s: 10 }, '$\\text{mcd}(20, 30) = 10$'],
        ['Más largos no se puede: 10 es el mayor divisor común.', { s: 15 }],
      ], 'MCD: el mayor número que divide a los dos. Sirve para repartir o cortar sin que sobre.'),
      xpHaz('dibujo', 'Dos cintas de 28 y 42 cm se cortan en pedazos iguales, lo más largos posible y sin sobrantes. ¿De cuánto?', { dib: cuerdas, v: { a: 28, b: 42, s: 3, un: 'cm' }, metas: { s: 14 }, alto: 220, manijas: [{ k: 's', min: 1, max: 21, paso: 1, et: 'largo del pedazo' }],
        lee: v => `$28 \\div ${v.s} ${28 % v.s ? '\\text{ no}' : '\\text{ sí}'} \\qquad 42 \\div ${v.s} ${42 % v.s ? '\\text{ no}' : '\\text{ sí}'}$`, dice: v => (28 % v.s || 42 % v.s ? 'Sobra en alguna.' : v.s < 14 ? 'No sobra, pero hay uno más largo.' : 'No sobra, y no hay uno más largo.') }, '14 divide a 28 y a 42, y ninguno mayor lo hace.')],
    ['Con factores primos',
      xpMira('dibujo', 'Tercera idea: con los **primos** salen los dos de una vez.', { dib: fact, v: { c: 0, m: 0, p: '' }, alto: 185 }, [
        ['24 es 2 · 2 · 2 · 3 y 36 es 2 · 2 · 3 · 3.', {}],
        ['Los que comparten son dos doses y un tres.', { c: 1 }],
        ['Su producto es el MCD: 2 por 2 por 3, doce.', { p: 'MCD = 2 · 2 · 3 = 12' }, '$\\text{mcd}(24, 36) = 12$'],
        ['Para el MCM se toman todos, cada primo las veces que más aparece: tres doses y dos treses.', { c: 0, m: 1, p: 'MCM = 2 · 2 · 2 · 3 · 3 = 72' }, '$2^3 \\cdot 3^2 = 72$'],
        ['Un chequeo: el MCD por el MCM da el producto de los dos números.', {}, '$12 \\cdot 72 = 24 \\cdot 36$'],
      ], 'MCD: primos comunes. MCM: todos los primos, con el mayor exponente.'),
      xpHaz('fichas', '$40 = 2^3 \\cdot 5$ y $60 = 2^2 \\cdot 3 \\cdot 5$. Pon el MCD y el MCM.', { slots: [{ x: 110, y: 56, w: 92, et: 'MCD' }, { x: 230, y: 56, w: 92, et: 'MCM' }], fichas: ['20', '120', '10', '60', '240'], meta: ['20', '120'], alto: 104, pista: 'Comunes: dos doses y un cinco. Todos: tres doses, un tres y un cinco.' }, 'MCD $2^2 \\cdot 5 = 20$ y MCM $2^3 \\cdot 3 \\cdot 5 = 120$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '¿Con qué se resuelve cada pregunta?', { slots: [{ x: 88, y: 76, w: 160, h: 112, n: 4, et: 'MCM', ey: -62 }, { x: 252, y: 76, w: 160, h: 112, n: 4, et: 'MCD', ey: -62 }], fichas: ['¿cuándo coinciden?', 'cortar sin sobras', '¿otra vez juntos?', 'bolsas iguales'], meta: [['¿cuándo coinciden?', '¿otra vez juntos?'], ['cortar sin sobras', 'bolsas iguales']], alto: 138, pista: 'Coincidir mira hacia adelante (múltiplos); repartir mira hacia adentro (divisores).' }, 'Coincidir es MCM; cortar o repartir por igual es MCD.')],
  ], 'Coincidir es MCM, repartir sin sobras es MCD, y los primos dan los dos.');
}
;
//#archivo js/explora-pu-nu-3.js
// Preuniversitario · pu-nu-3 «Paridad, residuos y última cifra» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Puntos en parejas: grupos a y b; si j = 1 los sueltos se juntan.
  const parejas = (v, K) => { const f = (n, x, y, c, rev) => { let h = ''; const k = Math.ceil(n / 2); for (let i = 0; i < n; i++) { const col = Math.floor(i / 2); h += K.c(x + (rev ? k - 1 - col : col) * 26, y + (i % 2) * 24, 9, n % 2 && i === n - 1 ? 'fF' : c); } return h; }; const b = Math.round(v.b); const A = Math.round(v.a); return f(A, 40, 60, 'fA') + (b ? f(b, 200, 60, 'fG', 1) : '') + K.t(80, 126, `${Math.round(v.a)}`, 'b ta') + (b ? K.t(240, 126, `${b}`, 'b tg') : '') + K.t(170, 30, v.p || '', 'b') + (v.j > 0.5 ? K.l(40 + Math.floor((A - 1) / 2) * 26 + 12, 60, 188, 60, 'lo d') : ''); };
  // n puntos en grupos de d; lo que sobra va aparte.
  const grupos = (v, K) => { const d = v.d, n = Math.round(v.n), q = Math.floor(n / d) - (v.s > 0.5 ? 1 : 0), r = n - d * q; let h = ''; for (let g = 0; g < q; g++) { const x = 24 + (g % 5) * 58, y = 44 + Math.floor(g / 5) * 46; h += K.r(x, y, 50, 36, 'fc', 8); for (let i = 0; i < d; i++) h += K.c(x + 9 + (i % 4) * 11, y + 11 + Math.floor(i / 4) * 14, 4.4, 'fA'); } for (let i = 0; i < r; i++) h += K.c(40 + i * 20, 156, 6, 'fF'); return h + K.t(170, 28, `${n} = ${d} · ${q} + ${r}`, 'b ta') + K.t(330, 161, r ? `${v.s > 0.5 ? "sobran" : "residuo"} ${r}` : 'sin residuo', r ? 'tf' : 'to', 'end'); };
  const texto = (v, K) => v.l.map((t, i) => K.f(Math.max(0, Math.min(1, v.n - i)), K.t(170, 44 + i * 40, t, i === v.l.length - 1 ? 'B ta' : 'b'))).join('');
  const Z = [{ x: 88, y: 76, w: 160, h: 112, n: 4, et: 'par', ey: -62 }, { x: 252, y: 76, w: 160, h: 112, n: 4, et: 'impar', ey: -62 }];

  const vUltima = (v, K) => {
    const e = v.e, c = x => Math.max(0, Math.min(1, x));
    const cif = (x, d, m) => K.r(x - 17, 22, 34, 44, m ? 'fg' : 'fc', 8) + K.t(x, 51, d, 'b');
    const producto = (a, b, r, rot) => cif(80, a[0], 0) + cif(116, a[1], 1) + K.t(150, 51, '×', 'b') + cif(184, b[0], 0) + cif(220, b[1], 1) + K.f(r, K.l(116, 70, 154, 108, 'lg') + K.l(220, 70, 186, 108, 'lg') + VV.nodo(170, 126, 24, rot[0], 'fg') + K.t(170, 182, rot[1], 'b ta'));
    let h = K.f(c((2.6 - e) * 2), producto(['4', '7'], ['8', '3'], c((e - 0.5) * 2), e > 1.5 ? ['1', 'termina en 1'] : ['21', '7 · 3 = 21']));
    h += K.f(c(1 - 2 * Math.abs(e - 3)), producto(['4', '7'], ['4', '7'], 1, ['9', '7 · 7 = 49: en 9']));
    const O = [110, 108], dia = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    const rueda = (lista, p) => K.arc(...O, 60, 0, 360, 'lm') + lista.map((d, i) => VV.nodo(...K.at(...O, 60, 90 - i * 360 / lista.length), 15, d, Math.abs(((p % lista.length) + lista.length) % lista.length - i) < 0.5 ? 'fg' : 'fc')).join('') + K.ar(...O, ...K.at(...O, 40, 90 - p * 360 / lista.length), 'lg gr');
    h += K.f(c((e - 3.4) * 2) * c((5.6 - e) * 2), rueda(['3', '9', '7', '1'], v.p) + K.t(262, 80, 'potencias', 's tm') + K.t(262, 100, 'de 3', 's tm') + K.f(c((e - 4.5) * 2), K.t(262, 134, '18 = 4·4 + 2', 's ta') + K.t(262, 162, 'acaba en 9', 'b tg')));
    return h + K.f(c((e - 5.4) * 2), rueda(dia, v.p) + K.t(262, 80, 'los días', 's tm') + K.t(262, 108, 'cada 7 vuelven', 's ta') + K.t(262, 140, 'el residuo avanza', 's tg'));
  };
  xpLec('pu-nu-3', [
    ['Par o impar',
      xpMira('dibujo', 'Empecemos por la idea: par es **todo en parejas**; impar es que sobra uno.', { dib: parejas, v: { a: 8, b: 0, j: 0, p: '' }, alto: 145 }, [
        ['El 8 se acomoda en parejas exactas: es par.', {}],
        ['El 7 deja uno suelto: es impar.', { a: 7 }],
        ['Si se suman dos impares, 7 y 5, los dos sueltos hacen pareja: la suma es par.', { b: 5, j: 1, p: '7 + 5 = 12' }, '$\\text{impar} + \\text{impar} = \\text{par}$'],
        ['Con un impar y un par, el suelto sigue solo: impar.', { b: 6, j: 0, p: '7 + 6 = 13' }, '$\\text{impar} + \\text{par} = \\text{impar}$'],
        ['Al multiplicar, basta un factor par para que todo salga en parejas.', { a: 14, b: 0, p: '7 · 2 = 14' }, '$\\text{par} \\cdot \\text{lo que sea} = \\text{par}$'],
      ], 'Suma: impar con impar da par. Producto: solo impar por impar da impar.'),
      xpHaz('fichas', 'Sin hacer la cuenta, di si el resultado es par o impar.', { slots: Z, fichas: ['37 · 48', '95 + 61', '21 · 33', '84 + 19'], meta: [['37 · 48', '95 + 61'], ['21 · 33', '84 + 19']], alto: 138, pista: 'Mira solo si cada número es par o impar.' }, 'Un factor par da par; dos impares sumados dan par; impar por impar, impar; par más impar, impar.')],
    ['Los residuos se suman y se multiplican',
      xpMira('dibujo', 'Segunda idea: el **residuo** es lo que sobra al hacer grupos.', { dib: grupos, v: { n: 17, d: 5, s: 0 }, alto: 175 }, [
        ['17 en grupos de 5: tres grupos y sobran 2. El residuo es 2.', {}, '$17 = 5 \\cdot 3 + 2$'],
        ['24 en grupos de 5: sobran 4.', { n: 24 }, '$24 = 5 \\cdot 4 + 4$'],
        ['Si se suman, 17 más 24, los sobrantes también: 2 más 4 son 6.', { n: 41, s: 1 }, '$2 + 4 = 6$'],
        ['Con 6 sobrantes se hace otro grupo de 5 y sobra 1. Por eso 41 deja residuo 1.', { s: 0 }, '$6 = 5 + 1$'],
        ['Con productos pasa igual: se multiplican los residuos y se vuelve a dividir.', { n: 8 }, '$2 \\cdot 4 = 8 \\to 3$'],
      ], 'Cambia cada número por su residuo, haz la cuenta con ellos y saca el residuo otra vez.'),
      xpHaz('fichas', 'Residuo de $38 + 29$ entre 5, sin sumar: pon el de cada uno y el de la suma.', { slots: [{ x: 66, y: 58, w: 84, et: 'de 38' }, { x: 170, y: 58, w: 84, et: 'de 29' }, { x: 274, y: 58, w: 84, et: 'de la suma' }], fichas: ['3', '4', '2', '1', '7', '0'], meta: ['3', '4', '2'], alto: 106, pista: '3 más 4 son 7, y 7 todavía tiene un grupo de 5.' }, '$3 + 4 = 7$, y 7 deja residuo 2.')],
    ['La última cifra',
      xpMira('dibujo', 'Tercera idea: la última cifra de un producto **solo depende de las últimas cifras**.', { dib: vUltima, v: { e: 0, p: 0 }, alto: 200 }, [
        ['¿En qué termina 47 por 83? No hace falta multiplicar todo.', {}],
        ['Las decenas solo aportan decenas. Importan el 7 y el 3.', { e: 1 }, '$7 \\cdot 3 = 21$'],
        ['21 termina en 1: el producto también.', { e: 2 }, '$47 \\cdot 83 = 3\\,901$'],
        ['Con 47 al cuadrado: 7 por 7 son 49, termina en 9.', { e: 3 }],
        ['En las potencias de 3 la última cifra se repite cada cuatro: 3, 9, 7, 1, y otra vez 3.', { e: 4, p: 4 }],
        ['Para 3 a la 18: 18 entre 4 deja residuo 2. Es la segunda del ciclo, 9.', { e: 5, p: 5 }, '$18 = 4 \\cdot 4 + 2$'],
        ['Con los días es igual: cada 7 vuelve el mismo, y el residuo dice cuántos se avanzan.', { e: 6, p: 9 }],
      ], 'Para la última cifra de sumas, productos y potencias basta usar las últimas cifras.'),
      xpHaz('fichas', '¿En qué termina $123 \\cdot 456$? Pon el producto de las últimas cifras y la respuesta.', { slots: [{ x: 110, y: 58, w: 110, et: 'últimas cifras' }, { x: 240, y: 58, w: 92, et: 'termina en' }], fichas: ['18', '8', '9', '1', '6'], meta: ['18', '8'], alto: 106, pista: 'Multiplica 3 por 6 y mira en qué termina.' }, '$3 \\cdot 6 = 18$: termina en 8.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Busca el número menor que 20 que deja residuo 2 entre 3 y residuo 3 entre 4.', { dib: (v, K) => K.t(170, 40, v.n, 'B') + K.t(100, 90, `entre 3: ${v.n % 3}`, v.n % 3 === 2 ? 'b to' : 'b tf') + K.t(240, 90, `entre 4: ${v.n % 4}`, v.n % 4 === 3 ? 'b to' : 'b tf'), v: { n: 4 }, metas: { n: 11 }, alto: 165, manijas: [{ k: 'n', min: 1, max: 19, paso: 1, et: 'número' }],
        lee: v => `$${v.n} = 3 \\cdot ${Math.floor(v.n / 3)} + ${v.n % 3} = 4 \\cdot ${Math.floor(v.n / 4)} + ${v.n % 4}$`, dice: () => 'Si le sumaras 1, sería múltiplo de 3 y de 4.' }, 'Le falta 1 para ser múltiplo de 3 y de 4: $12 - 1 = 11$.')],
  ], 'Parejas y sueltos, sobrantes que se operan, y últimas cifras que mandan.');
}
;
//#archivo js/explora-pu-pb-1.js
// Preuniversitario · pu-pb-1 «Espacio muestral y Laplace» (Explora). Los ejemplos no son los de los ejercicios.
{
  const caras = (v, K) => [1, 2, 3, 4, 5, 6].map(n => K.r(26 + (n - 1) * 49, 60, 42, 42, v.s.includes(n) ? 'fA' : 'fc', 9) + K.t(47 + (n - 1) * 49, 88, n, v.s.includes(n) ? 'b tc' : 'b')).join('') + K.t(170, 32, v.p || '', 'ta');
  // Urna con r rojas (naranja) y a azules (verde).
  const urna = (v, K) => { const r = v.r, a = Math.round(v.a), n = r + a; let h = K.r(50, 20, 240, 130, 'fn', 18); for (let i = 0; i < n; i++) h += K.c(78 + (i % 7) * 31, 134 - Math.floor(i / 7) * 32, 13, i < r ? 'fF' : 'fA'); return h; };
  const escala = (v, K) => K.l(30, 90, 310, 90, 'gr') + [['0', 30], ['1/2', 170], ['1', 310]].map(([t, x]) => K.l(x, 84, x, 96) + K.t(x, 116, t, '')).join('') + K.t(30, 60, 'imposible', 's tm') + K.t(310, 60, 'seguro', 's tm') + K.f(v.f, K.c(30 + v.x * 280, 90, 9, 'fA') + K.t(Math.max(60, Math.min(285, 30 + v.x * 280)), 40, v.t || '', 'ta'));
  const D = { f: 6, c: 6, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], izq: 30, cw: 42, ch: 32 }, sum = { ...D, celda: (i, r, c) => String(r + c + 2) };
  const con = f => Array.from({ length: 36 }, (_, i) => i).filter(i => f(Math.floor(i / 6) + 1, i % 6 + 1));

  // Un dado de verdad: se encienden las caras que sirven.
  const vDado = (v, K) => {
    const PT = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]], e = Math.round(v.e);
    const sirve = n => (e === 1 || e === 2 ? n >= 3 : e === 3 ? n === 5 : true);
    let h = '';
    for (let n = 1; n <= 6; n++) {
      const x = 31 + (n - 1) * 55.6, y = 60 - (sirve(n) && (e > 0 && e < 4) ? 10 : 0);
      h += K.r(x - 23, y - 23, 46, 46, sirve(n) ? (e === 3 ? 'fg' : 'fa') : 'fc', 10) + PT[n - 1].map(([i, j]) => K.c(x + i * 12, y + j * 12, 4.2, 'fk')).join('');
    }
    const cuantos = e === 1 || e === 2 ? 4 : e === 3 ? 1 : 6;
    for (let i = 0; i < 6; i++) h += K.r(20 + i * 50, 100, 48, 20, i < cuantos ? (e === 3 ? 'fg' : 'fa') : 'fc', 4);
    return h + K.t(170, 146, ['6 resultados posibles', 'más de 2: sirven 4', 'P = 4/6 = 2/3', 'un 5: P = 1/6', 'favorables ÷ posibles'][e], 'b ta');
  };
  xpLec('pu-pb-1', [
    ['Favorables sobre posibles',
      xpMira('dibujo', 'Empecemos por la idea: la probabilidad es una **fracción** de los casos.', { dib: vDado, v: { e: 0 }, alto: 160 }, [
        ['Un dado tiene seis resultados posibles, todos igual de fáciles.', { e: 0.01 }, '$6 \\text{ posibles}$'],
        ['¿Probabilidad de sacar más de 2? Sirven 3, 4, 5 y 6: cuatro casos.', { e: 1 }],
        ['Cuatro de seis: dos tercios.', { e: 2 }, '$P = \\tfrac46 = \\tfrac23$'],
        ['¿Y de sacar un 5? Un caso de seis.', { e: 3 }, '$P = \\tfrac16$'],
        ['Favorables arriba, posibles abajo. Vale si todos los casos son igual de fáciles.', { e: 4 }],
      ], '$P = \\tfrac{\\text{casos favorables}}{\\text{casos posibles}}$, con casos igual de fáciles.'),
      xpHaz('dibujo', 'Una urna tiene 5 bolas naranjas. Echa verdes hasta que sacar naranja tenga probabilidad un tercio.', { dib: urna, v: { r: 5, a: 2 }, metas: { a: 10 }, alto: 205, manijas: [{ k: 'a', min: 0, max: 16, paso: 1, et: 'verdes' }],
        lee: v => `$P(\\text{naranja}) = \\tfrac{5}{${5 + v.a}}$`, dice: v => `Hay ${5 + v.a} bolas y 5 son naranjas.` }, 'Un tercio: 5 de 15, así que hacen falta 10 verdes.')],
    ['Dos dados: la tabla',
      xpMira('rejilla', 'Segunda idea: con dos dados los casos son **36 parejas**.', sum, [
        ['La fila es un dado y la columna, el otro. Cada casilla dice la suma.', {}, '$6 \\cdot 6 = 36$'],
        ['La suma 7 sale en seis casillas.', { on: con((a, b) => a + b === 7) }, '$P(7) = \\tfrac{6}{36} = \\tfrac16$'],
        ['La suma 12 sale en una sola: 6 y 6.', { luz: con((a, b) => a + b === 12) }, '$P(12) = \\tfrac{1}{36}$'],
        ['Por eso 7 es la suma más fácil: hay más maneras de lograrla.', {}],
        ['Ojo: 3 y 4 no es la misma casilla que 4 y 3. Son dos casos.', { luz: [15, 20] }],
      ], 'Dos dados: 36 parejas ordenadas. No todas las sumas son igual de probables.'),
      xpHaz('rejilla', 'Pinta los resultados en que la suma es 5.', { ...D, meta: con((a, b) => a + b === 5), lee: c => `$\\tfrac{${c.filter(x => x).length}}{36}$`, dice: () => 'La fila es el primer dado; la columna, el segundo.' }, '1+4, 2+3, 3+2 y 4+1: $\\tfrac{4}{36} = \\tfrac19$.')],
    ['De imposible a seguro',
      xpMira('dibujo', 'Tercera idea: toda probabilidad está **entre 0 y 1**.', { dib: escala, v: { x: 0, f: 0, t: '' }, alto: 130 }, [
        ['Cero es imposible: sacar un 7 con un dado corriente.', { f: 1, t: 'un 7' }, '$P = \\tfrac06 = 0$'],
        ['Uno es seguro: sacar un número menor que 7.', { x: 1, t: 'menor que 7' }, '$P = \\tfrac66 = 1$'],
        ['Un medio es tan fácil como difícil: sacar par.', { x: 0.5, t: 'par' }, '$P = \\tfrac36 = \\tfrac12$'],
        ['Sacar más de 1 está muy cerca de lo seguro.', { x: 5 / 6, t: 'más de 1' }, '$P = \\tfrac56$'],
        ['Si al hacer la cuenta te da más de 1, algo quedó mal.', {}],
      ], '0 es imposible, 1 es seguro, y ninguna probabilidad pasa de 1.'),
      xpHaz('fichas', 'Se saca una ficha al azar de A, B, C, D. Pon la probabilidad de cada cosa.', { slots: [{ x: 66, y: 58, w: 90, et: 'que sea Z' }, { x: 170, y: 58, w: 90, et: 'que sea B' }, { x: 274, y: 58, w: 90, et: 'una letra' }], fichas: ['0', '1/4', '1', '1/2', '4'], meta: ['0', '1/4', '1'], alto: 106, pista: 'No hay Z; hay una B entre cuatro; todas son letras.' }, 'Imposible 0, una de cuatro $\\tfrac14$, y seguro 1.')],
    ['Ahora sí, un problema',
      xpHaz('rejilla', 'Se saca una tarjeta del 1 al 12. Pinta las favorables a «sale un número **primo**».', { f: 3, c: 4, cw: 56, ch: 44, celda: i => String(i + 1), meta: [1, 2, 4, 6, 10], lee: c => `$P = \\tfrac{${c.filter(x => x).length}}{12}$`, dice: c => (c[0] ? 'El 1 no es primo.' : c[8] ? 'El 9 es 3 por 3.' : 'Primo: solo lo dividen 1 y él mismo.') }, '2, 3, 5, 7 y 11: $\\tfrac{5}{12}$.')],
  ], 'Favorables sobre posibles, 36 parejas con dos dados, y siempre entre 0 y 1.');
}
;
//#archivo js/explora-pu-pb-2.js
// Preuniversitario · pu-pb-2 «Complemento e independencia» (Explora). Los ejemplos no son los de los ejercicios.
{
  const barra = (v, K) => K.r(24, 60, 292, 44, 'fg', 6) + K.r(24, 60, 292 * v.p, 44, 'fa', 6) + (v.p > 0.12 ? K.t(24 + 146 * v.p, 88, v.ta, '') : '') + K.f(v.f, K.t(24 + 292 * (v.p + 1) / 2, 88, v.tb, '')) + K.t(24, 46, v.ea || '', 's ta', 'start') + K.f(v.f, K.t(316, 46, v.eb || '', 's tg', 'end'));
  // Bolsa con r naranjas y g verdes, y los pasos de la cuenta.
  const bolsa = (v, K) => { let h = K.r(30, 30, 130, 120, 'fn', 16); const n = Math.round(v.r) + v.g; for (let i = 0; i < n; i++) h += K.c(56 + (i % 4) * 26, 130 - Math.floor(i / 4) * 30, 11, i < Math.round(v.r) ? 'fF' : 'fA'); return h + v.l.map((t, i) => K.f(Math.max(0, Math.min(1, v.n - i)), K.t(246, 56 + i * 44, t, i === 2 ? 'B ta' : 'b'))).join(''); };
  const grid = (f, c, o) => ({ f, c, cw: 50, ch: 42, ...o });

  xpLec('pu-pb-2', [
    ['El complemento',
      xpMira('dibujo', 'Empecemos por la idea: lo que pasa y lo que **no** pasa completan 1.', { dib: barra, v: { p: 0.2, f: 0, ta: '1/5', tb: '4/5', ea: 'gana', eb: 'no gana' }, alto: 125 }, [
        ['La probabilidad de ganar una rifa es un quinto.', {}],
        ['La de no ganar es todo lo demás: cuatro quintos.', { f: 1 }, '$1 - \\tfrac15 = \\tfrac45$'],
        ['Si la de ganar sube al 60 %, la de no ganar baja al 40 %.', { p: 0.6, ta: '60 %', tb: '40 %' }, '$100\\,\\% - 60\\,\\% = 40\\,\\%$'],
        ['Sirve para «al menos uno»: es más fácil contar cuándo no sale ninguno.', { ea: 'al menos uno', eb: 'ninguno', p: 0.8, ta: '1 − ninguno', tb: '' }, '$P(\\text{al menos uno}) = 1 - P(\\text{ninguno})$'],
      ], '$P(\\text{no A}) = 1 - P(A)$. «Al menos uno» es 1 menos «ninguno».'),
      xpHaz('rejilla', 'Se lanzan dos monedas. Pinta los casos en que sale **al menos una** cara.', grid(2, 2, { cw: 70, ch: 56, filas: ['1.ª cara', '1.ª sello'], cols: ['2.ª cara', '2.ª sello'], izq: 84, celda: i => ['CC', 'CS', 'SC', 'SS'][i], meta: [0, 1, 2], lee: c => `$\\tfrac{${c.filter(x => x).length}}{4}$`, dice: () => 'Solo falla si las dos son sello.' }), 'Solo SS falla: $1 - \\tfrac14 = \\tfrac34$.')],
    ['Independientes: se multiplican',
      xpMira('rejilla', 'Segunda idea: si una cosa no afecta a la otra, las probabilidades **se multiplican**.', grid(4, 6, { cw: 44, ch: 36, estados: 3, rot: ['', '', ''] }), [
        ['Un cuadro de 24 casillas es el total. Llueve con probabilidad un medio: tres columnas.', { x: [0, 1, 2, 6, 7, 8, 12, 13, 14, 18, 19, 20] }, '$\\tfrac12$'],
        ['El bus llega tarde con probabilidad un cuarto, llueva o no: una fila.', { luz: [0, 1, 2, 3, 4, 5] }, '$\\tfrac14$'],
        ['Que pasen las dos cosas es el cruce: tres casillas.', { on: [0, 1, 2], luz: [0, 1, 2, 3, 4, 5] }],
        ['Tres de 24 es un octavo: un medio por un cuarto.', {}, '$\\tfrac12 \\cdot \\tfrac14 = \\tfrac{3}{24} = \\tfrac18$'],
      ], 'Si A y B son independientes, $P(A \\text{ y } B) = P(A) \\cdot P(B)$.'),
      xpHaz('rejilla', 'A pasa con probabilidad dos tercios y B, con un cuarto; son independientes. Pinta el cruce: «A y B».', grid(4, 3, { cw: 62, ch: 40, cols: ['A', 'A', 'no A'], filas: ['B', 'no B', 'no B', 'no B'], izq: 60, meta: [0, 1], lee: c => `$\\tfrac{${c.reduce((a, b) => a + b, 0)}}{12}$`, dice: () => 'Dos de las tres columnas, y de ellas una de las cuatro filas.' }), '$\\tfrac23 \\cdot \\tfrac14 = \\tfrac{2}{12} = \\tfrac16$.')],
    ['Sin devolver: cambia la bolsa',
      xpMira('dibujo', 'Tercera idea: si no se devuelve, el segundo paso es con **otra bolsa**.', { dib: bolsa, v: { r: 3, g: 2, l: ['3/5', '2/4', '3/10'], n: 0 }, alto: 170 }, [
        ['Una bolsa con 3 bolas naranjas y 2 verdes. Se sacan dos, sin devolver.', {}],
        ['La primera es naranja con probabilidad tres quintos.', { n: 1 }, '$\\tfrac35$'],
        ['Ahora quedan 2 naranjas y 2 verdes: la segunda, dos cuartos.', { r: 2, n: 2 }, '$\\tfrac24$'],
        ['Las dos naranjas: se multiplican. Tres décimos.', { n: 3 }, '$\\tfrac35 \\cdot \\tfrac24 = \\tfrac{6}{20} = \\tfrac{3}{10}$'],
        ['Si se devolviera la primera, sería tres quintos otra vez: nueve veinticincoavos.', { r: 3, l: ['3/5', '3/5', '9/25'] }, '$\\tfrac35 \\cdot \\tfrac35 = \\tfrac{9}{25}$'],
      ], 'Sin devolver: en el segundo paso hay una bola menos, abajo y (si salió de ese color) arriba.'),
      xpHaz('fichas', 'Hay 5 fichas verdes y 3 negras. Se sacan dos sin devolver. Pon la probabilidad de cada paso y la de que las dos sean verdes.', { slots: [{ x: 66, y: 58, w: 88, et: '1.ª verde' }, { x: 170, y: 58, w: 88, et: '2.ª, tras verde' }, { x: 274, y: 58, w: 88, et: 'las dos' }], fichas: ['5/8', '4/7', '5/14', '5/7', '25/64', '4/8'], meta: ['5/8', '4/7', '5/14'], alto: 106, pista: 'Después de sacar una verde quedan 4 verdes de 7 fichas.' }, '$\\tfrac58 \\cdot \\tfrac47 = \\tfrac{20}{56} = \\tfrac{5}{14}$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Ana acierta 2 de cada 3 tiros y Beto, 1 de cada 2. Tiran una vez, cada uno por su lado. Pon la probabilidad de que falle cada uno y de que acierte al menos uno.', { slots: [{ x: 66, y: 58, w: 88, et: 'falla Ana' }, { x: 170, y: 58, w: 88, et: 'falla Beto' }, { x: 274, y: 58, w: 92, et: 'al menos uno' }], fichas: ['1/3', '1/2', '5/6', '1/6', '2/3', '7/6'], meta: ['1/3', '1/2', '5/6'], alto: 106, pista: 'Fallan los dos con probabilidad 1/3 · 1/2.' }, 'Fallan los dos: $\\tfrac13 \\cdot \\tfrac12 = \\tfrac16$; al menos uno: $1 - \\tfrac16 = \\tfrac56$.')],
  ], 'El complemento completa 1, lo independiente se multiplica, y sin devolver cambia la bolsa.');
}
;
//#archivo js/explora-pu-el-1.js
// Preuniversitario · pu-el-1 «Prelectura» (Explora). Textos cortos propios: no son los de los ejercicios.
{
  const HIELO = { cab: ['Lo que el hielo recuerda', 'Grupo de glaciología de una universidad', 'Revista de divulgación', 'Marzo de 2025'],
    paras: [['Cada invierno, la nieve que cae sobre un nevado se aplasta y se vuelve una capa de hielo.', 'En esa capa quedan atrapados el polvo y el aire de aquel año.', 'Por eso, perforar un nevado es como leer un diario del clima.']] };

  xpLec('pu-el-1', [
    ['Los bordes del texto',
      xpMira('hoja', 'Empecemos por la idea: antes de leer un texto se leen **sus bordes**.', { ...HIELO, tapa: true }, [
        ['El texto está tapado. Solo se ven sus bordes: título, autor, fuente y fecha.', {}],
        ['El título anuncia el tema: algo sobre lo que el hielo guarda.', { luz: ['t'] }],
        ['El autor dice quién habla: científicos que estudian los glaciares.', { luz: ['a'] }],
        ['La fuente dice para qué se escribió: una revista de divulgación explica.', { luz: ['f'] }],
        ['La fecha dice de cuándo son los datos.', { luz: ['d'] }],
        ['Con eso se apuesta: explicará qué guarda el hielo. Y al destaparlo, así es.', { luz: [2], tapa: false }],
      ], 'El título anuncia el tema; el autor, quién habla; la fuente, para qué; la fecha, de cuándo es.'),
      xpHaz('hoja', 'Subraya los **dos** bordes que anuncian que este texto va a **defender una postura**.', { modo: 'toca', meta: ['t', 'f'], cab: ['Prohibir los patines no arregla los andenes', 'Vecina del barrio', 'Columna de opinión', 'Mayo de 2025'], paras: [],
        pista: 'Quién firma y cuándo no dicen si habrá postura. Busca dónde se toma partido y qué clase de texto es.' }, 'Un título que toma partido y una columna de opinión anuncian que se va a defender algo.')],
    ['La fuente dice para qué',
      xpMira('hoja', 'Segunda idea: el mismo tema cambia según **de dónde viene** el texto.', { letras: ['A', 'B', 'C'], paras: [['Informe técnico de la empresa de acueducto.'], ['Columna de opinión de un periódico.'], ['Testimonio en un libro de memorias.']] }, [
        ['Tres textos sobre el mismo río. Todavía no hemos leído ninguno.', {}],
        ['Un informe técnico registra: dirá cuánta agua lleva y qué tan limpia está.', { luz: [0], nota: { 0: 'registra datos' } }],
        ['Una columna de opinión defiende: dirá qué se debería hacer con el río.', { luz: [1], nota: { 1: 'defiende una postura' } }],
        ['Un testimonio cuenta: dirá cómo era crecer junto al río.', { luz: [2], nota: { 2: 'cuenta lo vivido' } }],
        ['Al texto que explica se le llama expositivo; al que cuenta, narrativo.', {}],
        ['¿Buscas un dato? Sirve más la fuente que mide y, entre esas, la más reciente.', { luz: [0] }],
        ['Por eso la fuente dice qué buscar, y también qué no esperar.', {}],
      ], 'Un informe registra, la divulgación explica, una columna defiende y un testimonio cuenta.'),
      xpHaz('hoja', 'Pon al margen para qué se escribió cada texto.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['contar lo vivido', 'explicar algo', 'defender una postura'], meta: [1, 2, 0],
        paras: [['«Por qué flotan los barcos de hierro», revista de ciencia para jóvenes.'], ['«El tren sí vale la pena», editorial de un diario.'], ['«Mis años en el faro», memorias de un farero.']], pista: 'Alguno no va ahí. Mira otra vez la fuente de cada uno, no solo el tema.' }, 'La fuente y el título, juntos, dicen para qué se escribió.')],
    ['La vista rápida',
      xpMira('hoja', 'Tercera idea: antes de leer todo, se pasa la vista por **el comienzo de cada párrafo**.', { paras: [['Los pulpos tienen tres corazones.', 'Dos llevan la sangre a las branquias y el otro, al resto del cuerpo.'], ['Su inteligencia también sorprende.', 'En los acuarios abren frascos y reconocen a quien los alimenta.'], ['Sin embargo, viven poco.', 'La mayoría no pasa de dos años.']] }, [
        ['Este texto tiene tres párrafos. No hace falta leerlos completos todavía.', {}],
        ['Se leen solo los comienzos: con eso se sabe de qué trata cada uno.', { luz: [0, 2, 4] }],
        ['Quedan tres pistas al margen: el cuerpo, la inteligencia y la vida.', { nota: { 0: 'cuerpo', 1: 'inteligencia', 2: 'cuánto viven' } }],
        ['Si preguntan qué hacen con los frascos, ya sabes a qué párrafo ir.', { luz: [3] }],
        ['También ayudan las palabras que se repiten: muestran el tema.', {}],
      ], 'El comienzo de cada párrafo y las palabras que se repiten dicen dónde está cada cosa.'),
      xpHaz('hoja', 'Solo ves los comienzos. Subraya el párrafo al que irías para saber **cuánto cuesta** mantener un huerto.', { modo: 'toca', meta: [2], paras: [['Los huertos de azotea empezaron como un pasatiempo.'], ['Hoy alimentan comedores enteros.'], ['Sostenerlos, eso sí, exige dinero y tiempo.'], ['Por eso algunos edificios reparten las tareas.']], pista: 'Ese comienzo anuncia otra cosa. Busca el que habla de lo que hace falta para mantenerlos.' }, 'Un buen comienzo anuncia lo que sigue: allá se vuelve a buscar el dato.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Antes de leer «Cinco mitos sobre el café», de una revista de salud, **tacha** las dos preguntas que el texto seguramente **no** va a responder.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['¿Qué creencias falsas hay sobre el café?'], ['¿Qué sintió la autora la primera vez que lo probó?'], ['¿Le hace daño al corazón?'], ['¿Cuál es la mejor cafetería de la ciudad?']], pista: 'Alguna de las tachadas sí cabe en un texto que corrige creencias sobre la salud. Busca las que pedirían otra clase de texto.' }, 'Los bordes dicen qué esperar del texto y también qué no.')],
  ], 'Antes de leer: los bordes para apostar el tema y el propósito, y una vista rápida para saber dónde está cada cosa.');
}
;
//#archivo js/explora-pu-el-2.js
// Preuniversitario · pu-el-2 «Idea central y mapa del texto» (Explora). Textos cortos propios.
xpLec('pu-el-2', [
  ['Una idea por párrafo',
    xpMira('hoja', 'Empecemos por la idea: cada párrafo tiene **una idea** que reúne lo demás.', { paras: [['En el patio del colegio, el piso llega a cincuenta grados al mediodía.', 'Los niños se quedan en los pasillos y las canchas están vacías.', 'Un patio sin árboles es un patio que no se puede usar.']] }, [
      ['Tres oraciones. ¿Cuál dice lo que dice todo el párrafo?', {}],
      ['La primera es un dato: cuánto calienta el piso.', { luz: [0], sello: { 0: 'dato' } }],
      ['La segunda es una consecuencia: las canchas vacías.', { luz: [1], sello: { 1: 'consecuencia' } }],
      ['La última las reúne: sin árboles, el patio no sirve. Esa es la idea.', { luz: [2], sello: { 2: 'idea' } }],
      ['La idea puede estar al final, al principio o en la mitad: no hay puesto fijo.', { luz: [2] }],
      ['Quedarse en un detalle es poco; decir que no debería haber patios es de más.', {}],
    ], 'La idea reúne lo que dicen las demás: ni un detalle suelto ni más de lo que dice el párrafo.'),
    xpHaz('hoja', 'Subraya la oración que **reúne** a las demás.', { modo: 'toca', meta: [1], paras: [['La nueva línea de buses ahorra veinte minutos por viaje.', 'Pero llegar más rápido no sirve si nadie puede subirse.', 'A las seis de la mañana pasan llenos y la fila da la vuelta a la manzana.', 'Muchos terminan yéndose a pie.']], pista: 'Esa aporta un dato o un caso. Busca la que los demás datos, juntos, hacen ver.' }, 'Los datos y los casos apoyan; la idea es lo que todos juntos hacen ver.')],
  ['El mapa del texto',
    xpMira('hoja', 'Segunda idea: una nota al margen por párrafo arma **el mapa** del texto.', { paras: [['Las abejas polinizan buena parte de lo que comemos.'], ['Sin embargo, su número cae cada año.'], ['Además, cada vez hay menos flores silvestres.'], ['Por eso conviene dejar franjas de flores junto a los cultivos.']] }, [
      ['Cuatro párrafos de los que solo vemos el comienzo.', {}],
      ['El primero dice por qué importan las abejas.', { luz: [0], nota: { 0: 'dice por qué importa' } }],
      ['«Sin embargo» opone: aquí aparece el problema.', { luz: [1], nota: { 1: 'plantea el problema' } }],
      ['«Además» suma otra cosa en la misma dirección.', { luz: [2], nota: { 2: 'suma otro problema' } }],
      ['«Por eso» saca una consecuencia: la propuesta.', { luz: [3], nota: { 3: 'propone algo' } }],
      ['Las palabras que retoman, como «su número», van después de lo que retoman.', { luz: [1] }],
      ['Lo que se defiende es la tesis; lo que otros discuten, una objeción; rematar es cerrar con la tesis.', {}],
    ], '«Sin embargo» opone, «además» suma, «por eso» concluye: el comienzo dice qué hace el párrafo.'),
    xpHaz('hoja', 'Pon al margen qué **hace** cada párrafo.', { modo: 'margen', rotulos: ['propone algo', 'responde a quien no está de acuerdo', 'da una razón', 'dice lo que defiende'], meta: [3, 2, 1, 0],
      paras: [['El recreo del colegio debería durar más.'], ['La razón es sencilla: moverse ayuda a concentrarse.'], ['Algunos dicen que se pierde clase; pero una clase sin atención también se pierde.'], ['Por eso conviene probar un mes con diez minutos más.']], pista: 'Algún rótulo no va ahí. Mira cómo empieza cada párrafo: ¿afirma, explica, contesta o propone?' }, 'El mapa dice qué hace cada párrafo, no de qué habla.')],
  ['Lo que sostiene y lo que adorna',
    xpMira('hoja', 'Tercera idea: un resumen se queda con lo que **sostiene** la idea central y suelta lo demás.', { letras: ['A', 'B', 'C', 'D', 'E'], paras: [['Leer en voz alta mejora la lectura.'], ['Obliga a ir despacio y a no saltarse palabras.'], ['La maestra usaba un libro de tapas verdes.'], ['Al oírse, uno nota lo que no entendió.'], ['Eran las cuatro de la tarde.']] }, [
      ['La primera es la idea central: leer en voz alta mejora la lectura.', { luz: [0], nota: { 0: 'idea central' } }],
      ['Ir despacio la sostiene: es una razón.', { luz: [1], nota: { 1: 'apoyo' } }],
      ['Oírse también la sostiene: otra razón.', { luz: [3], nota: { 3: 'apoyo' } }],
      ['El color del libro y la hora son ciertos, pero si se quitan, nada se cae.', { luz: [2, 4] }],
      ['Se tachan. Lo que queda es el resumen.', { tacha: [2, 4] }],
      ['Y un buen título dice lo mismo en pocas palabras: «Leer en voz alta sirve».', { luz: [0] }],
    ], 'La prueba: quita la oración. Si la idea central pierde apoyo, era importante; si no, era adorno.'),
    xpHaz('hoja', 'Idea central: «Al mercado se puede ir en bicicleta». **Tacha** las dos oraciones que no la sostienen.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 2], paras: [['Hay una ciclorruta que llega hasta la puerta.'], ['El mercado se fundó hace ochenta años.'], ['Los domingos venden flores.'], ['Adentro hay dónde dejar la bicicleta con llave.']], pista: 'Alguna de las tachadas sí sostiene la idea. Quita cada una y mira si sigue siendo fácil llegar en bicicleta.' }, 'Lo cierto no siempre es importante: importa lo que sostiene.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Subraya la oración que dice la **idea central** de todo el texto.', { modo: 'toca', meta: [4], paras: [['El museo abre hasta tarde los jueves.', 'Ese día entran más estudiantes que en toda la semana.'], ['Además, la mitad llega sin que nadie se lo haya pedido.', 'Una guía cuenta que algunos vuelven con sus abuelos.'], ['Cuando el horario se acomoda a la gente, la gente va al museo.']], pista: 'Esa vale para una parte. Busca la que explica por igual los dos primeros párrafos.' }, 'La idea central del texto reúne las ideas de sus párrafos.')],
], 'Una idea por párrafo, una nota al margen que diga qué hace, y para el resumen solo lo que sostiene.');
