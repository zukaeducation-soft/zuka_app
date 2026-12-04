// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/mueve-parabola.js
// Mueve la parábola (polinomio cuadrático): arriba está la ecuación en forma estándar y abajo una
// parábola propia en una cuadrícula. Se toca o se arrastra sobre la cuadrícula para poner el vértice
// (salta a puntos enteros) y con − / + se cambia a (pasos de 0.5, sin el 0) hasta que la parábola sea
// la de la ecuación. No hay parábola fantasma: el vértice sale de completar el cuadrado.
// params = { rounds: [{ a, b, c }] }   state = { vals: [{ a, h, k }] }

GAMES['mueve-parabola'] = (() => {
  const RANGE = 6;
  const clean = v => { const r = Math.round(v * 1e9) / 1e9; return r === 0 ? 0 : r; };
  const vertexOf = r => ({ h: clean(-r.b / (2 * r.a)), k: clean(r.c - r.b * r.b / (4 * r.a)) });
  const coef = a => (a === 1 ? '' : a === -1 ? '-' : String(a));
  const signed = v => (v > 0 ? ` + ${v}` : v < 0 ? ` - ${-v}` : '');
  function texStd(r) {
    const bx = r.b === 0 ? '' : `${r.b > 0 ? ' + ' : ' - '}${Math.abs(r.b) === 1 ? '' : Math.abs(r.b)}x`;
    return `y = ${coef(r.a)}x^2${bx}${signed(r.c)}`;
  }
  function texVertex(v) {
    const sq = v.h === 0 ? 'x^2' : `(x ${v.h > 0 ? '-' : '+'} ${Math.abs(v.h)})^2`;
    return `y = ${coef(v.a)}${sq}${signed(v.k)}`;
  }
  const txt = s => s.replace(/\^2/g, '²').replace(/ - /g, ' − ').replace(/= -/, '= −').replace(/\(x - /, '(x − ');
  const same = (v, r) => { const t = vertexOf(r); return !!v && v.a === r.a && v.h === t.h && v.k === t.k; };

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => same(state.vals?.[i], r));
    return { ok, solution: params.rounds.map(r => `$${texStd(r)} = ${texVertex({ a: r.a, ...vertexOf(r) }).slice(4)}$`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const vals = params.rounds.map(() => ({ a: 1, h: 0, k: 0 })), touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], box = null, minus = null, plus = null;
    const inside = (b, x, y) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

    function layout(w, h) {
      W = w; H = h;
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * 52, y: 8, w: 44, h: 30 }));
      const side = Math.min(w - 24, h - 190);
      box = { x: (w - side) / 2, y: 82, w: side, h: side };
      minus = { x: w - 150, y: box.y + side + 12, w: 44, h: 38 };
      plus = { x: w - 56, y: box.y + side + 12, w: 44, h: 38 };
    }
    const X = x => box.x + (x + RANGE + 0.5) * box.w / (2 * RANGE + 1);
    const Y = y => box.y + (RANGE + 0.5 - y) * box.h / (2 * RANGE + 1);
    const toGrid = (px, py) => ({
      h: Math.max(-RANGE, Math.min(RANGE, Math.round((px - box.x) * (2 * RANGE + 1) / box.w - RANGE - 0.5))),
      k: Math.max(-RANGE, Math.min(RANGE, Math.round(RANGE + 0.5 - (py - box.y) * (2 * RANGE + 1) / box.h))),
    });
    const ready = () => api.ready(touched.every(Boolean));

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);
      function fit(s, x, y, sz, maxW) {
        p.textSize(sz);
        while (sz > 9 && p.textWidth(s) > maxW) { sz -= 1; p.textSize(sz); }
        p.text(s, x, y);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], v = vals[cur], good = same(v, r);
        tabs.forEach((t, i) => {
          const ok = same(vals[i], params.rounds[i]);
          const col = locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, t.x + t.w / 2, t.y + t.h / 2);
        });
        p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD);
        fit(txt(texStd(r)), W / 2, 62, 20, W - 24);

        // Cuadrícula con ejes.
        p.stroke(locked ? (good ? C.ok : C.bad) : C.line); p.strokeWeight(locked ? 2.5 : 1.5); p.fill(C.card); p.rect(box.x, box.y, box.w, box.h, 10);
        p.strokeWeight(1);
        for (let k = -RANGE; k <= RANGE; k++) {
          p.stroke(k === 0 ? C.mute : C.line);
          p.line(X(k), box.y + 4, X(k), box.y + box.h - 4); p.line(box.x + 4, Y(k), box.x + box.w - 4, Y(k));
        }
        p.noStroke(); p.fill(C.mute); p.textSize(9); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.TOP);
        for (const k of [-4, -2, 2, 4]) {
          const s = String(k).replace('-', '−');
          p.text(s, X(k), Y(0) + 2); p.textAlign(p.RIGHT, p.CENTER); p.text(s, X(0) - 3, Y(k)); p.textAlign(p.CENTER, p.TOP);
        }
        // La parábola propia, recortada a la cuadrícula.
        p.noFill(); p.stroke(locked ? (good ? C.ok : C.bad) : C.I); p.strokeWeight(3);
        p.drawingContext.save(); p.drawingContext.beginPath(); p.drawingContext.rect(box.x, box.y, box.w, box.h); p.drawingContext.clip();
        p.beginShape();
        for (let s = 0; s <= 160; s++) { const x = -RANGE - 0.5 + s * (2 * RANGE + 1) / 160, y = v.a * (x - v.h) ** 2 + v.k; if (Math.abs(y) < 40) p.vertex(X(x), Y(y)); }
        p.endShape();
        p.drawingContext.setLineDash([5, 5]); p.stroke(C.mute); p.strokeWeight(1.5); p.line(X(v.h), box.y, X(v.h), box.y + box.h); p.drawingContext.setLineDash([]);
        p.drawingContext.restore();
        p.noStroke(); p.fill(C.N); p.circle(X(v.h), Y(v.k), 16);
        p.fill(C.bg); p.circle(X(v.h), Y(v.k), 6);

        // a con − / + y la forma canónica en vivo.
        p.noStroke(); p.fill(C.mute); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text('a · abertura', 14, minus.y + 19);
        p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textSize(17); p.text(String(v.a).replace('-', '−'), (minus.x + minus.w + plus.x) / 2, minus.y + 19);
        [[minus, '−'], [plus, '+']].forEach(([b, s]) => {
          p.stroke(locked ? C.line : C.Z); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 9);
          p.noStroke(); p.fill(locked ? C.mute : C.ink); p.textSize(20); p.text(s, b.x + b.w / 2, b.y + b.h / 2);
        });
        p.fill(C.ink); p.textStyle(p.BOLD);
        fit(`${txt(texVertex(v))}   vértice (${v.h}, ${v.k})`.replace(/-(\d)/g, '−$1'), W / 2, minus.y + 62, 15, W - 24);
        if (locked && !good) { p.fill(C.ok); fit(`era ${txt(texVertex({ a: r.a, ...vertexOf(r) }))}`, W / 2, H - 10, 12, W - 24); }
      };

      function moveTo() {
        const g = toGrid(p.mouseX, p.mouseY), v = vals[cur];
        if (g.h !== v.h || g.k !== v.k) { v.h = g.h; v.k = g.k; api.sfx?.tap?.(); }
        touched[cur] = true; ready();
      }
      let dragging = false;
      p.mousePressed = () => {
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        if (inside(box, p.mouseX, p.mouseY)) { dragging = true; moveTo(); return false; }
        const d = inside(minus, p.mouseX, p.mouseY) ? -1 : inside(plus, p.mouseX, p.mouseY) ? 1 : 0;
        if (!d) return;
        const v = vals[cur];
        v.a = Math.max(-3, Math.min(3, v.a + d * 0.5));
        if (v.a === 0) v.a = d * 0.5;   // a = 0 no es parábola: se salta
        touched[cur] = true; api.sfx?.tap?.(); ready();
        return false;
      };
      p.mouseDragged = () => { if (dragging && !locked) { moveTo(); return false; } };
      p.mouseReleased = () => { dragging = false; };
    }, 1.5);

    return {
      loaded: m.ready,
      getState: () => ({ vals: vals.map(v => ({ ...v })) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, vertexOf, texStd, texVertex, RANGE };
})();
;
//#archivo js/games/balanza-exponencial.js
// Balanza exponencial (ecuaciones exponenciales y logarítmicas): cada lado de la ecuación cuelga de un
// platillo. Con − / + o arrastrando el cursor se cambia x; cada platillo muestra su valor y el brazo se
// inclina hacia el lado mayor hasta nivelarse en la solución. Si un lado no existe para ese x (un
// logaritmo de un número ≤ 0), el platillo dice «no existe» y el brazo se pone rojo: así se ve por qué
// una solución extraña no sirve.
// params = { rounds: [{ tex, txt, L, R, x, min?, max?, step?, extra? }] }  (L, R: funciones de x;
//   extra: la solución extraña que aparece al resolver, si la hay)   state = { xs: [x] }

GAMES['balanza-exponencial'] = (() => {
  const MAXT = 0.35;
  // Ángulo del brazo (positivo: baja el platillo izquierdo); null si algún lado no existe.
  function tilt(l, r) {
    if (!Number.isFinite(l) || !Number.isFinite(r)) return null;
    if (Math.abs(l - r) <= 1e-9 * Math.max(1, Math.abs(l))) return 0;
    return MAXT * (l - r) / (Math.abs(l) + Math.abs(r));
  }
  const fmt = v => {
    if (!Number.isFinite(v)) return 'no existe';
    const s = Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(2) : String(+v.toPrecision(4));
    return s.replace('-', '−');
  };
  const range = r => ({ min: r.min ?? -4, max: r.max ?? 6, step: r.step ?? 0.5 });

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => state.xs[i] != null && Math.abs(state.xs[i] - r.x) < 1e-9);
    return { ok, solution: params.rounds.map(r => `$${r.tex}$: $x = ${r.x}$`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const xs = params.rounds.map(r => r.start ?? range(r).min), touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], minus = null, plus = null, track = null, shown = 0;
    const inside = (b, x, y) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

    function layout(w, h) {
      W = w; H = h;
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * 52, y: 8, w: 44, h: 30 }));
      minus = { x: 12, y: h - 58, w: 44, h: 40 };
      plus = { x: w - 56, y: h - 58, w: 44, h: 40 };
      track = { x: 72, y: h - 58, w: w - 144, h: 40 };
    }
    const ready = () => api.ready(touched.every(Boolean));
    const setX = (i, x) => {
      const { min, max, step } = range(params.rounds[i]);
      const v = +(Math.round((Math.max(min, Math.min(max, x)) - min) / step) * step + min).toFixed(6);
      if (v !== xs[i]) api.sfx?.tap?.();
      xs[i] = v; touched[i] = true; ready();
    };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);
      function fit(s, x, y, sz, maxW) {
        p.textSize(sz);
        while (sz > 9 && p.textWidth(s) > maxW) { sz -= 1; p.textSize(sz); }
        p.text(s, x, y);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], x = xs[cur], { min, max } = range(r);
        const l = r.L(x), rr = r.R(x), t = tilt(l, rr), good = t === 0 && !VELO.on;
        tabs.forEach((tb, i) => {
          const ok = Math.abs(xs[i] - params.rounds[i].x) < 1e-9;
          const col = locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(tb.x, tb.y, tb.w, tb.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, tb.x + tb.w / 2, tb.y + tb.h / 2);
        });
        p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD);
        fit(r.txt || r.tex, W / 2, 62, 20, W - 24);

        // Balanza: el brazo gira suave hacia su ángulo; rojo si un lado no existe.
        shown += ((t ?? 0) - shown) * 0.2;
        const cx = W / 2, cy = 112, arm = Math.min(W * 0.36, 150), dx = arm * Math.cos(shown), dy = arm * Math.sin(shown);
        const beamCol = t === null ? C.bad : locked ? (good ? C.ok : C.bad) : good ? C.ok : C.mute;
        p.noStroke(); p.fill(C.line); p.triangle(cx, cy, cx - 26, cy + 150, cx + 26, cy + 150); p.rect(cx - 50, cy + 148, 100, 8, 4);
        p.stroke(beamCol); p.strokeWeight(6); p.line(cx - dx, cy + dy, cx + dx, cy - dy);
        p.noStroke(); p.fill(beamCol); p.circle(cx, cy, 14);
        const pan = (px, py, val, col, label) => {
          p.stroke(C.mute); p.strokeWeight(1.5); p.line(px, py, px - 30, py + 56); p.line(px, py, px + 30, py + 56);
          p.noStroke(); p.fill(Number.isFinite(val) ? col : C.bad); p.arc(px, py + 56, 76, 34, 0, Math.PI, p.CHORD);
          p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(11); p.textAlign(p.CENTER, p.TOP); p.text(label, px, py + 78);
          p.fill(Number.isFinite(val) ? C.ink : C.bad); fit(fmt(val), px, py + 98, 15, W / 2 - 20);
        };
        pan(cx - dx, cy + dy, l, C.Z, 'izquierda');
        pan(cx + dx, cy - dy, rr, C.I, 'derecha');
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13);
        if (t === null) { p.fill(C.bad); p.text('para este x un lado no existe', W / 2, cy + 172); }
        else if (good) { p.fill(C.ok); p.text('¡equilibrio!', W / 2, cy + 172); }

        // x: − / + y cursor.
        [[minus, '−'], [plus, '+']].forEach(([b, s]) => {
          p.stroke(locked ? C.line : C.Z); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 9);
          p.noStroke(); p.fill(locked ? C.mute : C.ink); p.textSize(20); p.textAlign(p.CENTER, p.CENTER); p.text(s, b.x + b.w / 2, b.y + b.h / 2);
        });
        const ty = track.y + 28, kx = track.x + 8 + (x - min) / (max - min) * (track.w - 16);
        p.stroke(C.line); p.strokeWeight(4); p.line(track.x + 8, ty, track.x + track.w - 8, ty);
        p.noStroke(); p.fill(locked ? C.mute : C.brand); p.circle(kx, ty, 18);
        p.fill(C.ink); p.textSize(15); p.textStyle(p.BOLD); p.text(`x = ${String(x).replace('-', '−')}`, W / 2, track.y + 6);
        if (locked && !(Math.abs(x - r.x) < 1e-9)) { p.fill(C.ok); p.textSize(12); p.text(`era x = ${String(r.x).replace('-', '−')}`, W / 2, H - 8); }
      };

      let dragging = false;
      const fromTrack = () => { const { min, max } = range(params.rounds[cur]); setX(cur, min + (p.mouseX - track.x - 8) / (track.w - 16) * (max - min)); };
      p.mousePressed = () => {
        const tb = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const { step } = range(params.rounds[cur]);
        if (inside(minus, p.mouseX, p.mouseY)) { setX(cur, xs[cur] - step); return false; }
        if (inside(plus, p.mouseX, p.mouseY)) { setX(cur, xs[cur] + step); return false; }
        if (inside(track, p.mouseX, p.mouseY)) { dragging = true; fromTrack(); return false; }
      };
      p.mouseDragged = () => { if (dragging && !locked) { fromTrack(); return false; } };
      p.mouseReleased = () => { dragging = false; };
    }, 1.3);

    return {
      loaded: m.ready,
      getState: () => ({ xs: xs.slice() }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, tilt };
})();
;
//#archivo js/games/crece-planta.js
// El semillero del interés (Álgebra 1.4, interés simple y compuesto): cuatro macetas, una por mes (0 a 3).
// Las plantas de los meses 0 y 1 ya crecieron con el dinero de la cuenta; la etiqueta dice si el interés es
// simple o compuesto. Hay que hacer crecer las de los meses 2 y 3 (arrastre o −10, −1, +1, +10): con
// interés simple la planta crece lo mismo cada mes; con compuesto crece cada vez más, porque el interés
// también gana interés.
// params = { rounds: [{ kind: 'simple' | 'compuesto', C, M1, step }] }   state = { hs: [[m2, m3]] }

GAMES['crece-planta'] = (() => {
  function targets(r) {
    if (r.kind === 'simple') { const d = r.M1 - r.C; return [r.M1 + d, r.M1 + 2 * d]; }
    const f = r.M1 / r.C;
    return [+(r.M1 * f).toFixed(2), +(r.M1 * f * f).toFixed(2)];
  }
  const near = (h, r) => { const t = targets(r); return !!h && h.every((v, k) => v != null && Math.abs(v - t[k]) <= (r.step ?? 1) / 2 + 1e-9); };
  const fmt = v => { const r = +v.toFixed(2); return Number.isInteger(r) ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(r); };

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => near(state.hs?.[i], r));
    const solution = params.rounds.map(r => { const t = targets(r); return `${r.kind}: ${fmt(r.C)}, ${fmt(r.M1)}, ${fmt(t[0])}, ${fmt(t[1])}`; }).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const st = { hs: R.map(() => [null, null]) };
    let locked = false, W = 0, H = 0, cur = 0, sel = 0, tabs = [], pots = [], soil = 0, top = 0, btns = [], drag = false;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      top = 96; soil = h - 118;
      const pw = (w - 28) / 4;
      pots = [0, 1, 2, 3].map(k => ({ cx: 14 + pw * (k + 0.5), w: pw }));
      const labels = ['−10', '−1', '+1', '+10'], bw = (w - 28 - 3 * 8) / 4;
      btns = labels.map((t, k) => ({ t, d: [-10, -1, 1, 10][k], x: 14 + k * (bw + 8), y: h - 50, w: bw, h: 36 }));
    }
    const hmax = r => Math.max(...targets(r), r.M1) * 1.25;
    // La escala arranca un poco por debajo del capital para que se note cuánto crece cada mes.
    const hmin = r => r.C * 0.8;
    const Y = (v, r) => soil - Math.max(0, (v - hmin(r)) / (hmax(r) - hmin(r))) * (soil - top);
    const fromY = (y, r) => hmin(r) + (soil - y) / (soil - top) * (hmax(r) - hmin(r));
    const ready = () => api.ready(st.hs.every(h => h.every(v => v != null)));
    function setH(k, v) {
      const r = R[cur], s = r.step ?? 1;
      st.hs[cur][k] = Math.min(Math.floor(hmax(r)), Math.max(Math.ceil(hmin(r)), Math.round(v / s) * s)); ready();
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function plant(cx, v, r, col, active) {
        const y = Y(v, r);
        p.stroke(col); p.strokeWeight(4); p.line(cx, soil, cx, y);
        const leaves = Math.max(1, Math.floor((soil - y) / 26));
        for (let k = 1; k <= leaves; k++) {
          const ly = soil - k * (soil - y) / (leaves + 0.5), dir = k % 2 ? 1 : -1;
          p.noStroke(); p.fill(col); p.ellipse(cx + dir * 9, ly, 16, 8);
        }
        p.noStroke(); p.fill(C.N); p.circle(cx, y, active ? 18 : 14);
        p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.BOTTOM); fitText(p, fmt(v), cx, y - 11, 80, 12);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], hs = st.hs[cur], ok = near(hs, r), t = targets(r);
        drawTabs(p, C, tabs, cur, i => (locked ? (near(st.hs[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : st.hs[i].every(v => v != null) ? C.Z : C.line));
        p.noStroke(); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD); p.textSize(14);
        p.fill(r.kind === 'simple' ? C.Z : C.R); p.text(`Interés ${r.kind}`, 14, 56);
        p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12); if (!(locked && !ok)) p.text('Haz crecer las plantas de los meses 2 y 3', 14, 76);
        // Macetas
        pots.forEach((pt, k) => {
          const v = k === 0 ? r.C : k === 1 ? r.M1 : hs[k - 2];
          const active = k >= 2 && sel === k - 2 && !locked;
          if (k >= 2 && active) { p.noStroke(); p.fill(C.card); p.rect(pt.cx - pt.w / 2 + 4, top - 10, pt.w - 8, soil - top + 14, 10); }
          if (v != null) {
            const col = k < 2 ? C.Q : locked ? (Math.abs(v - t[k - 2]) <= (r.step ?? 1) / 2 + 1e-9 ? C.ok : C.bad) : C.Q;
            plant(pt.cx, v, r, col, active);
          } else { p.noStroke(); p.fill(C.mute); p.textSize(22); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); p.text('?', pt.cx, (top + soil) / 2); }
          p.noStroke(); p.fill(C.N); p.rect(pt.cx - 22, soil, 44, 26, 0, 0, 8, 8);
          p.fill(C.ink); p.textStyle(p.NORMAL); p.textSize(11); p.textAlign(p.CENTER, p.TOP); p.text(`mes ${k}`, pt.cx, soil + 30);
        });
        // Cuánto creció cada mes
        p.textSize(11); p.textAlign(p.CENTER, p.CENTER);
        const vals = [r.C, r.M1, hs[0], hs[1]];
        for (let k = 1; k < 4; k++) if (vals[k] != null && vals[k - 1] != null) {
          const d = vals[k] - vals[k - 1];
          p.fill(C.mute); p.text(`${d >= 0 ? '+' : '−'}${fmt(Math.abs(d))}`, (pots[k - 1].cx + pots[k].cx) / 2, soil + 46);
        }
        btns.forEach(b => {
          p.stroke(locked ? C.line : C.brand); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 8);
          p.noStroke(); p.fill(locked ? C.mute : C.brand); p.textStyle(p.BOLD); p.textSize(14); p.textAlign(p.CENTER, p.CENTER); p.text(b.t, b.x + b.w / 2, b.y + b.h / 2);
        });
        if (locked && !ok) { p.noStroke(); p.fill(C.ok); p.textStyle(p.BOLD); p.textSize(12); p.textAlign(p.LEFT, p.CENTER); p.text(`Meses 2 y 3: ${fmt(t[0])} y ${fmt(t[1])}`, 14, 76); }
      };

      p.mousePressed = () => {
        const tb = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; sel = 0; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const b = btns.find(b => hitBox(b, p.mouseX, p.mouseY));
        if (b) { const r = R[cur], v = st.hs[cur][sel] ?? (sel ? st.hs[cur][0] ?? r.M1 : r.M1); setH(sel, v + b.d * (r.step ?? 1)); api.sfx?.tap?.(); return false; }
        const k = pots.findIndex((pt, k) => k >= 2 && Math.abs(p.mouseX - pt.cx) < pt.w / 2 && p.mouseY > top - 20 && p.mouseY < soil + 10);
        if (k >= 2) {
          sel = k - 2;
          // Tocar la maceta (abajo) solo la elige para afinar con los botones; tocar arriba la hace crecer.
          if (p.mouseY < soil - 6) { drag = true; setH(sel, fromY(p.mouseY, R[cur])); }
          api.sfx?.tap?.(); return false;
        }
      };
      p.mouseDragged = () => { if (drag && !locked) { setH(sel, fromY(p.mouseY, R[cur])); return false; } };
      p.mouseReleased = () => { drag = false; };
    }, 1.3);

    return {
      loaded: m.ready,
      getState: () => ({ hs: st.hs.map(h => [...h]) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, targets };
})();
;
//#archivo js/games/alcancias-gemelas.js
// Las alcancías gemelas (Álgebra 1.4, simple contra compuesto): dos alcancías arrancan con el mismo capital.
// La de la derecha crece con interés compuesto a una tasa fija durante n periodos; la de la izquierda, con
// interés simple a la tasa que se elija (deslizador o − / +, de décima en décima). Meta: que al final las dos
// queden al mismo nivel. La tasa simple tiene que ser MAYOR que la compuesta, porque el compuesto gana
// interés sobre el interés: ((1 + r)ⁿ − 1)/n.
// params = { rounds: [{ C, r, n }], tol, max }   state = { rates: [tasa % | null] }

GAMES['alcancias-gemelas'] = (() => {
  const equivalent = (r, n) => (((1 + r / 100) ** n - 1) / n) * 100;
  let near = (x, r, tol) => x != null && Math.abs(x - equivalent(r.r, r.n)) <= tol + 1e-9;
  const fmt = v => { const r = +v.toFixed(2); return Number.isInteger(r) ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(r); };

  near = velo(near);
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => near(state.rates?.[i], r, params.tol));
    const solution = params.rounds.map(r => `${r.r} % compuesto en ${r.n} periodos ≈ ${fmt(+equivalent(r.r, r.n).toFixed(2))} % simple`).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds, max = params.max ?? 40, step = 0.1;
    const st = { rates: R.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], jars = [], slider = null, minus = null, plus = null, drag = false;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      const jw = Math.min(110, (w - 60) / 2);
      jars = [{ x: w * 0.28 - jw / 2, y: 104, w: jw, h: h - 270 }, { x: w * 0.72 - jw / 2, y: 104, w: jw, h: h - 270 }];
      slider = { x0: 24, x1: w - 24, y: h - 104 };
      minus = { x: 14, y: h - 56, w: 64, h: 38 }; plus = { x: w - 78, y: h - 56, w: 64, h: 38 };
    }
    const setRate = v => { st.rates[cur] = Math.min(max, Math.max(0, Math.round(v / step) * step)); st.rates[cur] = +st.rates[cur].toFixed(1); api.ready(st.rates.every(x => x != null)); };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function jar(b, amounts, col, title, sub) {
        const top = amounts[amounts.length - 1], scaleTop = Math.max(...amounts, R[cur].C * (1 + max * R[cur].n / 100)) * 1.02;
        const Yv = v => b.y + b.h - (v / scaleTop) * b.h;
        p.stroke(C.line); p.strokeWeight(2); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 6, 6, 22, 22);
        // Capas: una por periodo (la primera es el capital)
        for (let k = amounts.length - 1; k >= 0; k--) {
          const c = p.color(col); c.setAlpha(k === 0 ? 90 : 120 + 120 * k / amounts.length);
          p.noStroke(); p.fill(c); p.rect(b.x + 4, Yv(amounts[k]), b.w - 8, b.y + b.h - 4 - Yv(amounts[k]), 4, 4, 18, 18);
        }
        p.stroke(C.ink); p.strokeWeight(2); p.line(b.x - 6, Yv(top), b.x + b.w + 6, Yv(top));
        p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.BOTTOM); fitText(p, fmt(top), b.x + b.w / 2, Yv(top) - 5, b.w + 30, 14);
        p.fill(col); p.textSize(13); p.textAlign(p.CENTER, p.TOP); p.text(title, b.x + b.w / 2, b.y + b.h + 8);
        p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(11); fitText(p, sub, b.x + b.w / 2, b.y + b.h + 32, b.w + 40, 11);
        return Yv(top);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], x = st.rates[cur], ok = near(x, r, params.tol);
        drawTabs(p, C, tabs, cur, i => (locked ? (near(st.rates[i], R[i], params.tol) ? C.ok : C.bad) : i === cur ? C.brand : st.rates[i] != null ? C.Z : C.line));
        p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12); p.textAlign(p.LEFT, p.TOP);
        p.text(`Las dos empiezan con ${fmt(r.C)} y pasan ${r.n} periodos. Elige la tasa simple que las iguala.`, 14, 48, W - 28, 40);
        const comp = Array.from({ length: r.n + 1 }, (_, k) => r.C * (1 + r.r / 100) ** k);
        const simp = Array.from({ length: r.n + 1 }, (_, k) => r.C * (1 + (x ?? 0) * k / 100));
        const ys = jar(jars[0], simp, C.Z, 'Simple', x == null ? 'tasa: ?' : `tasa: ${String(x.toFixed(1))} %`);
        const yc = jar(jars[1], comp, C.R, 'Compuesto', `tasa: ${String(r.r)} %`);
        if (x != null) { p.stroke(ok ? C.ok : C.mute); p.strokeWeight(1.5); p.drawingContext.setLineDash([5, 5]); p.line(jars[0].x + jars[0].w, ys, jars[1].x, yc); p.drawingContext.setLineDash([]); }
        // Deslizador de la tasa simple
        const sx = v => slider.x0 + (v / max) * (slider.x1 - slider.x0);
        p.stroke(C.line); p.strokeWeight(4); p.line(slider.x0, slider.y, slider.x1, slider.y);
        p.noStroke(); p.fill(C.mute); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
        for (let k = 0; k <= max; k += 10) p.text(`${k} %`, sx(k), slider.y + 10);
        if (x != null) { p.fill(C.Z); p.stroke(C.ink); p.strokeWeight(2); p.circle(sx(x), slider.y, 22); }
        [[minus, '−'], [plus, '+']].forEach(([b, s]) => {
          p.stroke(locked ? C.line : C.brand); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 8);
          p.noStroke(); p.fill(locked ? C.mute : C.brand); p.textSize(20); p.textAlign(p.CENTER, p.CENTER); p.text(s, b.x + b.w / 2, b.y + b.h / 2);
        });
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textSize(12);
        if (locked && !ok) { p.fill(C.ok); p.textStyle(p.BOLD); fitText(p, `≈ ${fmt(+equivalent(r.r, r.n).toFixed(2))} % simple`, W / 2, minus.y + 19, W - 170, 12); }
        else { p.fill(ok ? C.ok : C.mute); p.textStyle(ok ? p.BOLD : p.NORMAL); fitText(p, ok ? '¡Mismo nivel!' : '0.1 % por toque', W / 2, minus.y + 19, W - 170, 12); }
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const d = hitBox(plus, p.mouseX, p.mouseY) ? 1 : hitBox(minus, p.mouseX, p.mouseY) ? -1 : 0;
        if (d) { setRate((st.rates[cur] ?? R[cur].r) + d * step); api.sfx?.tap?.(); return false; }
        if (Math.abs(p.mouseY - slider.y) < 26 && p.mouseX > slider.x0 - 12 && p.mouseX < slider.x1 + 12) { drag = true; setRate((p.mouseX - slider.x0) / (slider.x1 - slider.x0) * max); return false; }
      };
      p.mouseDragged = () => { if (drag && !locked) { setRate((p.mouseX - slider.x0) / (slider.x1 - slider.x0) * max); return false; } };
      p.mouseReleased = () => { drag = false; };
    }, 1.35);

    return {
      loaded: m.ready,
      getState: () => ({ rates: [...st.rates] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, equivalent };
})();
;
//#archivo js/games/goteo-tanque.js
// El tanque que gotea (Álgebra, alg-14; spec 2026-11-18-algebra-revision): una progresión aritmética que baja. El tanque
// empieza con a₁ litros y cada hora pierde lo mismo (la diferencia es negativa). Se arrastran las horas y aparece una
// barra por hora; hay que encontrar la hora en que el nivel llega a la marca: aₙ = a₁ + (n − 1)·d.
// params = { rounds: [{ a1, d, target }] }   (d < 0)   state = { rounds: [{ n }] }   (n de 1 a 12: la n-ésima medición)
GAMES['goteo-tanque'] = (() => {
  const MAX = 12;
  const term = (r, n) => r.a1 + (n - 1) * r.d;
  const need = r => (r.target - r.a1) / r.d + 1;
  let ok = (s, r) => term(r, s.n) === r.target;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `medición ${need(r)}: ${r.a1} + ${need(r) - 1} · (${r.d}) = ${r.target}`,
    prompt: r => `Empieza con ${r.a1} L y pierde ${-r.d} L por hora. ¿En qué medición marca ${r.target}?`,
    foot: () => 'La primera medición es al empezar: entre la 1 y la n hay n − 1 horas',
    layout(G) { G.base = G.H - 150; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, w = (G.W - 40) / MAX, Y = v => G.base - (G.base - 110) * v / r.a1;
      for (let k = 1; k <= n; k++) { const v = term(r, k); p.noStroke(); p.fill(v === r.target && k === n && !VELO.on ? C.ok : C.sky); p.rect(20 + (k - 1) * w + 2, Y(Math.max(0, v)), w - 4, G.base - Y(Math.max(0, v)), 3); if (w > 18) TK.label(p, C, String(v), 20 + (k - 0.5) * w, Y(Math.max(0, v)) - 9, C.mute, 9, w); }
      p.stroke(C.ok); p.strokeWeight(2); p.drawingContext.setLineDash([5, 4]); p.line(16, Y(r.target), G.W - 16, Y(r.target)); p.drawingContext.setLineDash([]);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, MAX, n - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$a_{${n}} = ${r.a1} + ${n - 1}\\cdot(${r.d}) = ${term(r, n)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 3), y: G.tY }, text: 'Arrastra las mediciones', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 30, G.W - 30, MAX) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/poste-cerca.js
// Los postes de la cerca (Álgebra, alg-14; spec 2026-11-18-algebra-revision): términos y saltos no son lo mismo. Una
// cerca de L metros con un poste cada d metros: se arrastra cuántos postes poner y se ven los tramos. Entre el primero y
// el último hay n − 1 tramos, así que hacen falta L/d + 1 postes (los de las puntas también cuentan).
// params = { rounds: [{ L, d }] }   state = { rounds: [{ n }] }   (postes, de 2 a 13)
GAMES['poste-cerca'] = (() => {
  const MAX = 13;
  const need = r => r.L / r.d + 1;
  let ok = (s, r) => s.n === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 0.95,
    init: () => ({ n: 2 }),
    ok,
    solution: r => `${need(r)} postes: ${need(r) - 1} tramos de ${r.d} m = ${r.L} m`,
    prompt: r => `Una cerca de ${r.L} m con un poste cada ${r.d} m. ¿Cuántos postes?`,
    foot: () => 'Arrastra cuántos postes poner',
    layout(G) { G.y = G.H * 0.42; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, x0 = 24, x1 = G.W - 24, len = (n - 1) * r.d, X = m => x0 + (x1 - x0) * m / r.L;
      p.stroke(C.line); p.strokeWeight(2); p.drawingContext.setLineDash([4, 4]); p.line(x0, G.y + 30, x1, G.y + 30); p.drawingContext.setLineDash([]);
      TK.label(p, C, `${r.L} m`, G.W / 2, G.y + 46, C.mute, 11, 60);
      for (let k = 0; k < n; k++) { const x = X(Math.min(k * r.d, r.L * 1.08)); if (k) { p.stroke(C.sun); p.strokeWeight(3); p.line(X((k - 1) * r.d), G.y - 10, x, G.y - 10); p.line(X((k - 1) * r.d), G.y + 6, x, G.y + 6); } p.stroke(C.ink); p.strokeWeight(5); p.line(x, G.y - 26, x, G.y + 22); }
      TK.label(p, C, `${n - 1} tramos · ${len} m`, G.W / 2, G.y - 44, len === r.L && !VELO.on ? C.ok : C.ink, 13, 160);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, MAX - 1, n - 2, i => ((i + 2) % 2 === 0 ? String(i + 2) : null));
      RK.strip(p, C, G.fb, `$${n}\\text{ postes} \\to ${n - 1}\\text{ tramos} \\cdot ${r.d} = ${len}\\text{ m}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 2), y: G.tY }, to: { x: G.X(G.s.n + 1), y: G.tY }, text: 'Arrastra los postes', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 30, G.W - 30, MAX - 1) + 2; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/nivela-barras.js
// Nivela las barras (Álgebra, alg-14b; spec 2026-11-18-algebra-revision): la suma de una progresión aritmética es el
// número de términos por el promedio de los extremos. Las barras de los términos están en fila; se arrastra una línea de
// nivel: lo que sobra arriba de la línea llena lo que falta abajo. Cuando todo queda parejo, la línea está en el
// promedio (a₁ + aₙ)/2 y la suma es n por esa altura.
// params = { rounds: [{ a1, d, n }] }   state = { rounds: [{ h }] }   (altura de la línea, de medio en medio)
GAMES['nivela-barras'] = (() => {
  const terms = r => Array.from({ length: r.n }, (_, i) => r.a1 + i * r.d);
  const avg = r => (2 * r.a1 + (r.n - 1) * r.d) / 2;
  let ok = (s, r) => Math.abs(s.h - avg(r)) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ h: r.a1 }),
    ok,
    solution: r => `nivel ${avg(r)}: suma = ${r.n} · ${avg(r)} = ${r.n * avg(r)}`,
    prompt: r => `Nivela las barras de $${terms(r).join(' + ')}$`,
    foot: () => 'Arrastra la línea hasta que lo que sobra arriba llene lo que falta abajo',
    layout(G) { G.base = G.H - 110; G.fb = { x: 12, y: G.H - 74, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, h = G.locked && !ok(G.s, r) ? avg(r) : G.s.h, T = terms(r), top = Math.max(...T) * 1.15, Y = v => G.base - (G.base - 110) * v / top, w = (G.W - 40) / r.n;
      let over = 0, under = 0;
      T.forEach((v, i) => { const x = 20 + i * w + 3; p.noStroke(); p.fill(C.sky); p.rect(x, Y(v), w - 6, G.base - Y(v), 3); if (v > h) { p.fill(RK.al(p, C.coral, 150)); p.rect(x, Y(v), w - 6, Y(h) - Y(v)); over += v - h; } else if (v < h) { p.noFill(); p.stroke(C.mint); p.strokeWeight(1.5); p.drawingContext.setLineDash([3, 3]); p.rect(x, Y(h), w - 6, Y(v) - Y(h)); p.drawingContext.setLineDash([]); under += h - v; } });
      p.stroke(C.brand); p.strokeWeight(3); p.line(14, Y(h), G.W - 14, Y(h)); RK.knob(p, C, G.W - 22, Y(h), C.brand); G.ky = Y(h); G.Y = Y; G.top = top;
      TK.label(p, C, `sobra ${over}  ·  falta ${under}`, G.W / 2, 104, over === under && !VELO.on ? C.ok : C.mute, 12, G.W - 30);
      RK.strip(p, C, G.fb, `$S = ${r.n} \\cdot ${h} = ${r.n * h}$`, { kicker: 'n · nivel', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.ky) > 40) return false; G.grab = true; game.move(G, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.W - 22, y: G.ky }, to: { x: G.W - 22, y: G.ky - 50 }, text: 'Arrastra la línea', ty: G.base + 22 }),
    peek: G => ({ base: G.base }),
  });
  game.move = (G, y) => { const v = Math.max(0, Math.round(((G.base - y) / (G.base - 110)) * G.top * 2) / 2); if (v !== G.s.h || !G.touched[G.cur]) { G.s.h = v; G.touch(); } };
  return Object.assign(game, { avg });
})();
;
//#archivo js/games/alcancia-semanas.js
// La alcancía (Álgebra, alg-14b; spec 2026-11-18-algebra-revision): ahorrar cada semana un poco más que la anterior es
// sumar una progresión aritmética. Se arrastran las semanas; cada semana aparece su aporte y el total de la alcancía.
// Hay que encontrar la semana en que el total llega justo a la meta.
// params = { rounds: [{ a1, d, goal }] }   state = { rounds: [{ n }] }
GAMES['alcancia-semanas'] = (() => {
  const MAX = 12;
  const sum = (r, n) => (n * (2 * r.a1 + (n - 1) * r.d)) / 2;
  const need = r => { for (let n = 1; n <= MAX; n++) if (sum(r, n) === r.goal) return n; return -1; };
  let ok = (s, r) => sum(r, s.n) === r.goal;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `semana ${need(r)}: ${need(r)} · (${r.a1} + ${r.a1 + (need(r) - 1) * r.d}) / 2 = ${r.goal}`,
    prompt: r => `Ahorra ${r.a1} mil la 1.ª semana y ${r.d} mil más cada semana. ¿Cuándo junta ${r.goal} mil?`,
    foot: () => 'Arrastra las semanas',
    layout(G) { G.base = G.H - 150; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, w = (G.W - 110) / MAX, top = r.a1 + (MAX - 1) * r.d, Y = v => G.base - (G.base - 110) * v / top;
      for (let k = 1; k <= n; k++) { const v = r.a1 + (k - 1) * r.d; p.noStroke(); p.fill(C.mint); p.rect(20 + (k - 1) * w + 2, Y(v), w - 4, G.base - Y(v), 3); }
      // La alcancía con el total.
      const tot = sum(r, n), hb = 90, f = Math.min(1, tot / (r.goal * 1.3));
      p.stroke(C.ink); p.strokeWeight(2); p.fill(C.card); p.rect(G.W - 74, G.base - hb, 54, hb, 10);
      p.noStroke(); p.fill(tot === r.goal && !VELO.on ? C.ok : C.sun); p.rect(G.W - 72, G.base - hb * f, 50, hb * f - 2, 8);
      p.stroke(C.ok); p.strokeWeight(2); p.line(G.W - 80, G.base - hb / 1.3, G.W - 14, G.base - hb / 1.3);
      TK.label(p, C, `${tot}`, G.W - 47, G.base - hb - 14, C.ink, 13, 60);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, MAX, n - 1, i => ((i + 1) % 2 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$S_{${n}} = \\tfrac{${n}\\,(${r.a1} + ${r.a1 + (n - 1) * r.d})}{2} = ${tot}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 3), y: G.tY }, text: 'Arrastra las semanas', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 30, G.W - 30, MAX) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need, sum });
})();
;
//#archivo js/games/razon-terminos.js
// La razón escondida (Álgebra, alg-14c; spec 2026-11-18-algebra-revision): con dos términos de una progresión geométrica
// se halla la razón. Se ven aᵢ y aⱼ en su puesto; se arrastra la razón r y los términos de en medio se llenan
// multiplicando: hay que caer justo en el segundo término. Entre ellos hay j − i multiplicaciones: rʲ⁻ⁱ = aⱼ / aᵢ.
// params = { rounds: [{ i, ai, j, aj }] }   state = { rounds: [{ k }] }   (índice de la razón en R)
GAMES['razon-terminos'] = (() => {
  const R = [-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 4, 5];
  const need = r => R.findIndex(x => Math.abs(r.ai * x ** (r.j - r.i) - r.aj) < 1e-9);
  let ok = (s, r) => Math.abs(r.ai * R[s.k] ** (r.j - r.i) - r.aj) < 1e-9;   // vale cualquier razón que funcione (±3 si el salto es par)
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ k: 5 }),
    ok,
    solution: r => `r = ${R[need(r)]}: ${r.ai} · (${R[need(r)]})^${r.j - r.i} = ${r.aj}`,
    prompt: r => `$a_{${r.i}} = ${RK.num(r.ai)}$ y $a_{${r.j}} = ${RK.num(r.aj)}$. Halla la razón`,
    foot: () => 'Arrastra la razón: los términos de en medio se llenan solos',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, k = G.locked && !ok(G.s, r) ? need(r) : G.s.k, x = R[k], n = r.j - r.i + 1, w = Math.min(64, (G.W - 24) / n - 6);
      for (let t = 0; t < n; t++) {
        const v = r.ai * x ** t, b = { x: G.W / 2 - (n * (w + 6) - 6) / 2 + t * (w + 6), y: 150, w, h: 42 }, last = t === n - 1;
        RK.chip(p, C, b, `$${RK.num(+v.toFixed(4))}$`, { on: t === 0 || last, col: last ? (Math.abs(v - r.aj) < 1e-9 && !VELO.on ? C.ok : VELO.on ? C.sky : C.coral) : C.sky, size: 14 });
        TK.label(p, C, `$a_{${r.i + t}}$`, b.x + w / 2, b.y - 14, C.mute, 11, w);
        if (t) TK.label(p, C, `×${RK.num(x).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2')}`, b.x - 3, b.y + 58, C.mute, 10, 40);
      }
      TK.label(p, C, `meta: ${RK.num(r.aj).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2')}`, G.W / 2, 228, C.ok, 12, 120);
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, R.length, k, i => RK.num(R[i]).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2'));
      RK.strip(p, C, G.fb, `$r^{${r.j - r.i}} = \\tfrac{a_{${r.j}}}{a_{${r.i}}}\\qquad r = ${RK.num(x)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k), y: G.tY }, to: { x: G.X(G.s.k + 2), y: G.tY }, text: 'Arrastra la razón', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 24, G.W - 24, R.length); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { need, R });
})();
;
//#archivo js/games/cultivo-celulas.js
// El cultivo (Álgebra, alg-14c; spec 2026-11-18-algebra-revision): una colonia que se multiplica por r en cada
// generación. Se arrastra la generación; las células se dibujan (de a una mientras caben, luego en bloques de 10) y se
// escribe aₙ = a₁ · rⁿ⁻¹. Hay que encontrar la generación con la cantidad pedida.
// params = { rounds: [{ a1, r, target }] }   state = { rounds: [{ n }] }   (generación, de 1 a 8)
GAMES['cultivo-celulas'] = (() => {
  const MAX = 8;
  const val = (q, n) => q.a1 * q.r ** (n - 1);
  const need = q => { for (let n = 1; n <= MAX; n++) if (val(q, n) === q.target) return n; return -1; };
  let ok = (s, q) => val(q, s.n) === q.target;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ n: 1 }),
    ok,
    solution: q => `generación ${need(q)}: ${q.a1} · ${q.r}^${need(q) - 1} = ${q.target}`,
    prompt: q => `Empieza con ${q.a1} y se multiplica por ${q.r}. ¿Qué generación tiene ${q.target}?`,
    foot: () => 'Arrastra las generaciones',
    layout(G) { G.box = { x: 16, y: 100, w: G.W - 32, h: G.H * 0.46 }; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r: q, box } = G, n = G.locked && !ok(G.s, q) ? need(q) : G.s.n, v = val(q, n);
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(box.x, box.y, box.w, box.h, 14);
      const big = v > 120, units = big ? Math.ceil(v / 10) : v, cols = Math.ceil(Math.sqrt(units * box.w / box.h)), cs = Math.min(18, box.w / cols - 2);
      for (let i = 0; i < Math.min(units, 400); i++) { const x = box.x + 10 + (i % cols) * (cs + 2), y = box.y + 10 + Math.floor(i / cols) * (cs + 2); if (y + cs > box.y + box.h - 6) break; p.noStroke(); p.fill(big ? C.coral : C.mint); p.circle(x + cs / 2, y + cs / 2, cs); }
      if (big) TK.label(p, C, 'cada punto = 10 células', box.x + box.w / 2, box.y + box.h - 12, C.mute, 10, 160);
      G.X = RK.track(p, C, 34, G.W - 34, G.tY, MAX, n - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$a_{${n}} = ${q.a1}\\cdot ${q.r}^{${n - 1}} = ${v}$`, { col: G.locked || ok(G.s, q) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 2), y: G.tY }, text: 'Arrastra las generaciones', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 34, G.W - 34, MAX) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/torre-geometrica.js
// La torre geométrica (Álgebra, alg-14d; spec 2026-11-18-algebra-revision): la suma de los n primeros términos de una
// progresión geométrica. Cada término es un bloque que se apila; se arrastra cuántos términos sumar y la altura de la
// torre se escribe con la fórmula Sₙ = a(rⁿ − 1)/(r − 1). Hay que llegar justo a la altura pedida.
// params = { rounds: [{ a, r, target }] }   state = { rounds: [{ n }] }
GAMES['torre-geometrica'] = (() => {
  const MAX = 8;
  const S = (q, n) => (q.a * (q.r ** n - 1)) / (q.r - 1);
  const need = q => { for (let n = 1; n <= MAX; n++) if (Math.abs(S(q, n) - q.target) < 1e-9) return n; return -1; };
  let ok = (s, q) => s.n === need(q);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ n: 1 }),
    ok,
    solution: q => `${need(q)} términos: S = ${q.target}`,
    prompt: q => `Apila ${q.a}, ${q.a * q.r}, ${q.a * q.r * q.r}, … hasta llegar a ${q.target}`,
    foot: () => 'Arrastra cuántos términos apilar',
    layout(G) { G.base = G.H - 142; G.tY = G.H - 100; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r: q } = G, n = G.locked && !ok(G.s, q) ? need(q) : G.s.n, top = Math.max(q.target * 1.25, S(q, n)), u = (G.base - 104) / top;
      let y = G.base;
      for (let k = 0; k < n; k++) { const v = q.a * q.r ** k, h = v * u; p.stroke(C.bg); p.strokeWeight(1); p.fill(k % 2 ? C.sky : C.mint); p.rect(G.W / 2 - 50, y - h, 100, h, 2); if (h > 14) TK.label(p, C, String(v), G.W / 2, y - h / 2, C.ink, 11, 90); y -= h; }
      const ty = G.base - q.target * u; p.stroke(C.ok); p.strokeWeight(2); p.drawingContext.setLineDash([5, 4]); p.line(30, ty, G.W - 30, ty); p.drawingContext.setLineDash([]); TK.label(p, C, String(q.target), 40, ty - 10, C.ok, 11, 40);
      G.X = RK.track(p, C, 34, G.W - 34, G.tY, MAX, n - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$S_{${n}} = \\tfrac{${q.a}\\,(${q.r}^{${n}} - 1)}{${q.r} - 1} = ${S(q, n)}$`, { col: G.locked || ok(G.s, q) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 2), y: G.tY }, text: 'Arrastra los términos', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 34, G.W - 34, MAX) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/ajusta-razon.js
// La razón de la serie (Álgebra, alg-14d; spec 2026-11-18-algebra-revision): con |r| < 1 la suma infinita es a/(1 − r).
// El primer término está fijo; se arrastra la razón y las sumas parciales se dibujan como puntos que se acercan a una
// línea. Hay que elegir la razón que hace que se acerquen a la meta. Con |r| ≥ 1 los puntos se escapan.
// params = { rounds: [{ a, S }] }   state = { rounds: [{ k }] }   (índice en R)
GAMES['ajusta-razon'] = (() => {
  const R = [-0.5, -0.25, 0.25, 0.5, 0.6, 0.75, 0.8, 0.9, 1, 1.5];
  const need = q => R.findIndex(r => Math.abs(r) < 1 && Math.abs(q.a / (1 - r) - q.S) < 1e-9);
  let ok = (s, q) => s.k === need(q);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ k: 8 }),
    ok,
    solution: q => `r = ${R[need(q)]}: ${q.a} / (1 − ${R[need(q)]}) = ${q.S}`,
    prompt: q => `El primer término es ${q.a}. ¿Qué razón hace que la suma infinita sea ${q.S}?`,
    foot: () => 'Arrastra la razón y mira hacia dónde van las sumas',
    layout(G) { G.base = G.H - 150; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r: q } = G, k = G.locked && !ok(G.s, q) ? need(q) : G.s.k, r = R[k], top = q.S * 1.6, Y = v => G.base - (G.base - 108) * Math.max(-0.2 * top, Math.min(v, top)) / top, N = 12, w = (G.W - 40) / N;
      p.stroke(C.ok); p.strokeWeight(2); p.drawingContext.setLineDash([5, 4]); p.line(16, Y(q.S), G.W - 16, Y(q.S)); p.drawingContext.setLineDash([]); TK.label(p, C, `meta ${q.S}`, G.W - 40, Y(q.S) - 10, C.ok, 10, 60);
      if (Math.abs(r) < 1) { p.stroke(C.coral); p.strokeWeight(1.4); p.line(16, Y(q.a / (1 - r)), G.W - 16, Y(q.a / (1 - r))); }
      let s = 0; for (let n = 0; n < N; n++) { s += q.a * r ** n; drawDot(p, C, 20 + (n + 0.5) * w, Y(s), 9, Math.abs(r) < 1 ? C.sky : C.coral); }
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, R.length, k, i => String(R[i]));
      RK.strip(p, C, G.fb, Math.abs(r) < 1 ? `$S = \\tfrac{${q.a}}{1 - (${r})} = ${+(q.a / (1 - r)).toFixed(3)}$` : `$|r| \\ge 1:\\ \\text{no se acerca a nada}$`, { col: G.locked || ok(G.s, q) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k), y: G.tY }, to: { x: G.X(G.s.k + 3), y: G.tY }, text: 'Arrastra la razón', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 24, G.W - 24, R.length); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { need, R });
})();
;
//#archivo js/games/sigma-indices.js
// Los límites de la sigma (Álgebra, alg-15; spec 2026-11-18-algebra-revision): en Σ el índice recorre de un límite a otro.
// Se ve la suma escrita término a término y una fila de índices k; se arrastran los dos topes (desde y hasta) y la
// sigma se desarrolla sola. Hay que dejar justo los términos de la suma pedida.
// params = { rounds: [{ f: 'texto de f(k)', vals: [f(1), …, f(10)], lo, hi }] }   state = { rounds: [{ a, b }] }
GAMES['sigma-indices'] = (() => {
  let ok = (s, q) => s.a === q.lo && s.b === q.hi;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ a: 1, b: 10 }),
    ok,
    solution: q => `k de ${q.lo} a ${q.hi}`,
    prompt: q => `Escribe $${q.vals.slice(q.lo - 1, q.hi).join(' + ')}$ con una sigma`,
    foot: () => 'Arrastra los topes: desde dónde y hasta dónde va k',
    layout(G) { G.y = G.H * 0.42; G.x0 = 20; G.u = (G.W - 40) / 10; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r: q } = G, s = G.locked && !ok(G.s, q) ? { a: q.lo, b: q.hi } : G.s;
      for (let k = 1; k <= 10; k++) {
        const x = G.x0 + (k - 0.5) * G.u, on = k >= s.a && k <= s.b;
        RK.chip(p, C, { x: x - G.u / 2 + 2, y: G.y - 18, w: G.u - 4, h: 36 }, String(q.vals[k - 1]), { on, col: C.mint, size: 12 });
        TK.label(p, C, `k=${k}`, x, G.y + 30, C.mute, 9, G.u);
      }
      [['a', s.a - 0.5], ['b', s.b + 0.5]].forEach(([key, v]) => { const x = G.x0 + v * G.u - G.u / 2; RK.knob(p, C, x, G.y - 40, G.grab === key ? C.brand : C.coral); p.stroke(C.coral); p.strokeWeight(2); p.line(x, G.y - 28, x, G.y + 22); });
      const terms = q.vals.slice(s.a - 1, s.b);
      RK.strip(p, C, G.fb, `$\\sum_{k=${s.a}}^{${s.b}} ${q.f} = ${terms.length > 4 ? `${terms.slice(0, 2).join(' + ')} + \\cdots + ${terms.at(-1)}` : terms.join(' + ')}$`, { col: G.locked || ok(G.s, q) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      if (Math.abs(y - (G.y - 40)) > 30 && Math.abs(y - G.y) > 24) return false;
      const xa = G.x0 + (G.s.a - 1) * G.u, xb = G.x0 + G.s.b * G.u;
      G.grab = Math.abs(x - xa) <= Math.abs(x - xb) ? 'a' : 'b'; game.move(G, x); return true;
    },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.x0, y: G.y - 40 }, to: { x: G.x0 + 2 * G.u, y: G.y - 40 }, text: 'Arrastra los topes', ty: G.y + 56 }),
    peek: G => ({ y: G.y, x0: G.x0, u: G.u }),
  });
  game.move = (G, x) => {
    const s = G.s, k = Math.round((x - G.x0) / G.u);   // un tope está en el hueco k (entre k y k + 1)
    if (G.grab === 'a') s.a = Math.max(1, Math.min(s.b, k + 1)); else s.b = Math.max(s.a, Math.min(10, k));
    G.touch();
  };
  return game;
})();
;
//#archivo js/games/bloques-polinomio.js
// Arma el polinomio (Álgebra, alg-23a; spec 2026-11-18-algebra-revision): un polinomio se escribe con bloques. Cuadrados
// x², barras x y cuadritos 1; los rojos son negativos. Se arrastran bloques de la bandeja a la mesa (y fuera de ella para
// quitarlos); un bloque y su opuesto se anulan. Rondas 'arma': construir el polinomio pedido; rondas 'suma': la mesa ya
// tiene P y hay que agregarle Q, y queda P + Q.
// params = { rounds: [{ mode: 'arma' | 'suma', P?, Q?, target? }] }   (coeficientes [x², x, 1])   state = { rounds: [{ c: [a, b, c] }] }
GAMES['bloques-polinomio'] = (() => {
  const goal = r => (r.mode === 'suma' ? r.P.map((v, i) => v + r.Q[i]) : r.target);
  let ok = (s, r) => s.c.join() === goal(r).join();
  const poly = c => { const t = []; [[c[0], 'x^2'], [c[1], 'x'], [c[2], '']].forEach(([v, x]) => { if (!v) return; const a = Math.abs(v), body = x ? (a === 1 ? x : a + x) : String(a); t.push((v < 0 ? '-' : t.length ? '+' : '') + body); }); return t.length ? t.join(' ') : '0'; };
  const SRC = [[2, false], [1, false], [0, false], [2, true], [1, true], [0, true]];
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ c: r.mode === 'suma' ? [...r.P] : [0, 0, 0] }),
    ok,
    answered: (s, r) => s.c.join() !== (r.mode === 'suma' ? r.P : [0, 0, 0]).join(),
    solution: r => poly(goal(r)),
    prompt: r => (r.mode === 'suma' ? `Suma $${poly(r.Q)}$ al polinomio de la mesa` : `Arma $${poly(r.target)}$ con bloques`),
    foot: () => 'Arrastra bloques a la mesa; un bloque y su opuesto se anulan',
    layout(G) { G.mat = { x: 12, y: 96, w: G.W - 24, h: G.H * 0.42 }; G.trayY = G.mat.y + G.mat.h + 14; G.u = 40; G.s = 14; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, mat, u, s } = G, c = G.locked && !ok(G.s, r) ? goal(r) : G.s.c;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(mat.x, mat.y, mat.w, mat.h, 14);
      let x = mat.x + 10, y = mat.y + 10, rowH = 0; G.onMat = [];
      [2, 1, 0].forEach(k => { const n = Math.abs(c[2 - k]); for (let i = 0; i < n; i++) { const [w, h] = RK.tileSize(k, u, s); if (x + w > mat.x + mat.w - 8) { x = mat.x + 10; y += rowH + 6; rowH = 0; } G.onMat.push({ k, neg: c[2 - k] < 0, x, y, w, h }); RK.tile(p, C, k, x, y, u, s, c[2 - k] < 0); x += w + 5; rowH = Math.max(rowH, h); } });
      G.src = SRC.map(([k, neg], i) => { const [w, h] = RK.tileSize(k, u, s); const bx = 16 + (i % 3) * ((G.W - 32) / 3), by = G.trayY + Math.floor(i / 3) * 50; RK.tile(p, C, k, bx, by, u, s, neg); return { k, neg, x: bx, y: by, w, h }; });
      if (G.drag) RK.tile(p, C, G.drag.k, G.drag.x - 12, G.drag.y - 12, u, s, G.drag.neg, { lift: true });
      RK.strip(p, C, G.fb, `$${poly(c)}$`, { kicker: 'En la mesa', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) {
      const q = G.src.find(q => hitBox({ x: q.x - 4, y: q.y - 4, w: q.w + 8, h: q.h + 8 }, x, y));
      if (q) { G.drag = { k: q.k, neg: q.neg, from: 'tray', x, y }; return true; }
      const m = (G.onMat || []).find(q => hitBox(q, x, y));
      if (m) { G.drag = { k: m.k, neg: m.neg, from: 'mat', x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const inMat = hitBox(G.mat, x, y), i = 2 - d.k, v = d.neg ? -1 : 1;
      if (d.from === 'tray' && inMat) { G.s.c[i] += v; G.touch(); } else if (d.from === 'mat' && !inMat) { G.s.c[i] -= v; G.touch(); }
    },
    demo(G) { const q = G.src?.[1]; return q ? { from: { x: q.x + 6, y: q.y + 16 }, to: { x: G.mat.x + G.mat.w / 2, y: G.mat.y + G.mat.h / 2 }, text: 'Arrastra bloques a la mesa', ty: G.mat.y + 14 } : null; },
    peek: G => ({ src: G.src, mat: G.mat }),
  });
  return Object.assign(game, { goal, poly });
})();
;
//#archivo js/games/resta-voltea.js
// Restar polinomios (Álgebra, alg-23a; spec 2026-11-18-algebra-revision): restar Q es sumar su opuesto, que es Q con
// todos los bloques volteados. En la mesa está P; abajo están los bloques de Q. Cada bloque se arrastra primero al
// volteador (cambia de color: de positivo a negativo o al revés) y luego a la mesa. Si se suma sin voltear, la cuenta da
// P + Q. Hay que dejar en la mesa P − Q.
// params = { rounds: [{ P, Q }] }   (coeficientes [x², x, 1])   state = { rounds: [{ c: [..], used: [índices], flip: [índices] }] }
GAMES['resta-voltea'] = (() => {
  const pieces = r => { const o = []; r.Q.forEach((v, i) => { for (let j = 0; j < Math.abs(v); j++) o.push({ k: 2 - i, neg: v < 0 }); }); return o; };
  const goal = r => r.P.map((v, i) => v - r.Q[i]);
  let ok = (s, r) => s.used.length === pieces(r).length && s.c.join() === goal(r).join();
  const poly = c => GAMES['bloques-polinomio'].poly(c);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ c: [...r.P], used: [], flip: [] }),
    ok,
    answered: s => s.used.length > 0,
    solution: r => poly(goal(r)),
    prompt: r => `Resta: $(${poly(r.P)}) - (${poly(r.Q)})$`,
    foot: () => 'Pasa cada bloque de Q por el volteador antes de llevarlo a la mesa',
    layout(G) { G.mat = { x: 12, y: 96, w: G.W - 24, h: G.H * 0.34 }; G.qY = G.mat.y + G.mat.h + 20; G.flipB = { x: G.W - 92, y: G.qY + 56, w: 80, h: 44 }; G.u = 36; G.s = 13; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, mat, u, s } = G, done = G.locked && !ok(G.s, r), c = done ? goal(r) : G.s.c, Q = pieces(r);
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(mat.x, mat.y, mat.w, mat.h, 14);
      let x = mat.x + 10, y = mat.y + 10, rowH = 0;
      [2, 1, 0].forEach(k => { const n = Math.abs(c[2 - k]); for (let i = 0; i < n; i++) { const [w, h] = RK.tileSize(k, u, s); if (x + w > mat.x + mat.w - 8) { x = mat.x + 10; y += rowH + 6; rowH = 0; } RK.tile(p, C, k, x, y, u, s, c[2 - k] < 0); x += w + 5; rowH = Math.max(rowH, h); } });
      p.stroke(C.brand); p.strokeWeight(1.5); p.fill(RK.al(p, C.brand, 30)); p.rect(G.flipB.x, G.flipB.y, G.flipB.w, G.flipB.h, 10); TK.label(p, C, 'volteador', G.flipB.x + G.flipB.w / 2, G.flipB.y + G.flipB.h / 2, C.ink, 11, 76);
      TK.label(p, C, 'Q', 22, G.qY - 6, C.mute, 11, 20);
      G.qs = []; let qx = 34;
      Q.forEach((q, i) => { if (G.s.used.includes(i) || done) return; const [w, h] = RK.tileSize(q.k, u, s), neg = q.neg !== G.s.flip.includes(i); const b = { i, k: q.k, neg, x: qx, y: G.qY, w, h }; G.qs.push(b); if (G.drag?.i !== i) RK.tile(p, C, q.k, qx, G.qY, u, s, neg); qx += w + 5; });
      if (G.drag) RK.tile(p, C, G.drag.k, G.drag.x - 10, G.drag.y - 10, u, s, G.drag.neg, { lift: true });
      RK.strip(p, C, G.fb, `$${poly(c)}$`, { kicker: 'En la mesa', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) { const q = (G.qs || []).find(q => hitBox({ x: q.x - 3, y: q.y - 3, w: q.w + 6, h: q.h + 6 }, x, y)); if (!q) return false; G.drag = { ...q, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const s = G.s;
      if (hitBox(G.flipB, x, y)) { const k = s.flip.indexOf(d.i); if (k >= 0) s.flip.splice(k, 1); else s.flip.push(d.i); G.touch(); return; }
      if (hitBox(G.mat, x, y)) { s.c[2 - d.k] += d.neg ? -1 : 1; s.used.push(d.i); G.touch(); }
    },
    demo(G) { const q = G.qs?.[0]; return q ? { from: { x: q.x + 8, y: q.y + 12 }, to: { x: G.flipB.x + 40, y: G.flipB.y + 22 }, text: 'Primero al volteador', ty: G.flipB.y + 64 } : null; },
    peek: G => ({ qs: G.qs, mat: G.mat, flipB: G.flipB }),
  });
  return Object.assign(game, { goal, pieces });
})();
;
//#archivo js/games/diferencia-cuadrados.js
// La esquina que se mueve (Álgebra, alg-3; spec 2026-11-18-algebra-revision): (a + b)(a − b) = a² − b². Un cuadrado de
// lado a al que se le quita una esquina b × b; la tira que sobra se pasa abajo y queda un rectángulo (a + b) por (a − b).
// Se arrastran a y b hasta que el rectángulo sea el producto pedido: así 32 · 28 = 30² − 2².
// params = { rounds: [{ p, q }] }   (p > q, p + q par)   state = { rounds: [{ a, b }] }   (a de 10 a 60, b de 1 a 9)
GAMES['diferencia-cuadrados'] = (() => {
  const need = r => ({ a: (r.p + r.q) / 2, b: (r.p - r.q) / 2 });
  let ok = (s, r) => s.a + s.b === r.p && s.a - s.b === r.q;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ a: 20, b: 1 }),
    ok,
    solution: r => { const { a, b } = need(r); return `${r.p} · ${r.q} = ${a}² − ${b}² = ${a * a - b * b}`; },
    prompt: r => `Calcula $${r.p}\\cdot${r.q}$ como diferencia de cuadrados`,
    foot: () => 'Arrastra a (arriba) y b (abajo): el rectángulo mide (a + b) por (a − b)',
    layout(G) { G.t1 = G.H - 150; G.t2 = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? need(r) : G.s, k = Math.min(3.2, (G.W - 60) / (s.a + s.b) / 1, 150 / s.a), ox = 30, oy = 104;
      p.stroke(C.bg); p.strokeWeight(1.5); p.fill(C.mint); p.rect(ox, oy, (s.a - s.b) * k, s.a * k); p.fill(C.sky); p.rect(ox + (s.a - s.b) * k, oy, s.b * k, (s.a - s.b) * k);
      p.noFill(); p.stroke(C.coral); p.strokeWeight(1.5); p.drawingContext.setLineDash([3, 3]); p.rect(ox + (s.a - s.b) * k, oy + (s.a - s.b) * k, s.b * k, s.b * k); p.drawingContext.setLineDash([]);
      TK.label(p, C, `a = ${s.a}`, ox + s.a * k / 2, oy - 10, C.mute, 11, 60);
      // El rectángulo armado, a la derecha si cabe.
      const rx = ox + s.a * k + 16, rw = Math.min(G.W - rx - 12, (s.a + s.b) * k * 0.6), rh = (s.a - s.b) * k * 0.6;
      if (rw > 30) { p.stroke(C.ink); p.strokeWeight(1.5); p.fill(RK.al(p, C.brand, 60)); p.rect(rx, oy, rw, rh); TK.label(p, C, `${s.a + s.b} × ${s.a - s.b}`, rx + rw / 2, oy + rh / 2, C.ink, 11, rw); }
      G.X1 = RK.track(p, C, 70, G.W - 24, G.t1, 51, s.a - 10, i => ((i + 10) % 10 === 0 ? String(i + 10) : null)); TK.label(p, C, 'a', 40, G.t1, C.mute, 12, 20);
      G.X2 = RK.track(p, C, 70, G.W - 24, G.t2, 9, s.b - 1, i => String(i + 1)); TK.label(p, C, 'b', 40, G.t2, C.mute, 12, 20);
      RK.strip(p, C, G.fb, `$(${s.a} + ${s.b})(${s.a} - ${s.b}) = ${s.a}^2 - ${s.b}^2 = ${s.a * s.a - s.b * s.b}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const k = Math.abs(y - G.t1) < 20 ? 'a' : Math.abs(y - G.t2) < 20 ? 'b' : null; if (!k) return false; G.grab = k; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X1(G.s.a - 10), y: G.t1 }, to: { x: G.X1(G.s.a), y: G.t1 }, text: 'Arrastra a y b', ty: G.t1 - 26 }),
    peek: G => ({ t1: G.t1, t2: G.t2 }),
  });
  game.move = (G, x) => { const s = G.s; if (G.grab === 'a') s.a = RK.pick(x, 70, G.W - 24, 51) + 10; else s.b = RK.pick(x, 70, G.W - 24, 9) + 1; G.touch(); };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/binomios-comun.js
// Dos binomios con x (Álgebra, alg-3; spec 2026-11-18-algebra-revision): (x + a)(x + b) = x² + (a + b)x + ab. Se
// arrastran a y b y el rectángulo se arma con un cuadrado, a + b barras y ab cuadritos. Hay que armar el trinomio pedido:
// las barras dicen la suma y los cuadritos el producto.
// params = { rounds: [{ s, p }] }   (x² + s x + p)   state = { rounds: [{ a, b }] }   (de 1 a 9)
GAMES['binomios-comun'] = (() => {
  let ok = (st, r) => st.a + st.b === r.s && st.a * st.b === r.p;
  const answer = r => { for (let a = 1; a <= 9; a++) for (let b = a; b <= 9; b++) if (a + b === r.s && a * b === r.p) return { a, b }; return null; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ a: 1, b: 1 }),
    ok,
    solution: r => { const { a, b } = answer(r); return `(x + ${a})(x + ${b})`; },
    prompt: r => `Arma $x^2 + ${r.s}x + ${r.p}$ como $(x + a)(x + b)$`,
    foot: () => 'Arrastra a y b: mira cuántas barras y cuántos cuadritos salen',
    layout(G) { G.t1 = G.H - 150; G.t2 = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, u = 64, sz = 12, ox = 40, oy = 108;
      RK.tile(p, C, 2, ox, oy, u, sz, false);
      for (let i = 0; i < s.b; i++) RK.tile(p, C, 1, ox + u + i * sz, oy, u, sz, false, { label: false });
      for (let i = 0; i < s.a; i++) { p.stroke(C.line); p.fill(RK.al(p, C.sky, 170)); p.rect(ox, oy + u + i * sz, u, sz, 3); }
      for (let i = 0; i < s.a * s.b; i++) RK.tile(p, C, 0, ox + u + (i % s.b) * sz, oy + u + Math.floor(i / s.b) * sz, u, sz, false, { label: false });
      TK.label(p, C, `${s.a + s.b} barras · ${s.a * s.b} cuadritos`, G.W - 80, oy + 30, C.ink, 12, 140);
      G.X1 = RK.track(p, C, 70, G.W - 24, G.t1, 9, s.a - 1, i => String(i + 1)); TK.label(p, C, 'a', 40, G.t1, C.mute, 12, 20);
      G.X2 = RK.track(p, C, 70, G.W - 24, G.t2, 9, s.b - 1, i => String(i + 1)); TK.label(p, C, 'b', 40, G.t2, C.mute, 12, 20);
      RK.strip(p, C, G.fb, `$(x + ${s.a})(x + ${s.b}) = x^2 + ${s.a + s.b}x + ${s.a * s.b}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const k = Math.abs(y - G.t1) < 20 ? 'a' : Math.abs(y - G.t2) < 20 ? 'b' : null; if (!k) return false; G.grab = k; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X1(G.s.a - 1), y: G.t1 }, to: { x: G.X1(G.s.a + 2), y: G.t1 }, text: 'Arrastra a y b', ty: G.t1 - 26 }),
    peek: G => ({ t1: G.t1, t2: G.t2 }),
  });
  game.move = (G, x) => { G.s[G.grab] = RK.pick(x, 70, G.W - 24, 9) + 1; G.touch(); };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/triangulo-pascal.js
// Completa el triángulo (Álgebra, alg-24c; spec 2026-11-18-algebra-revision): en el triángulo de Pascal cada número es la
// suma de los dos de arriba. Se ven las filas hasta la n − 1 y la fila n tiene casillas vacías (las puntas son 1); se
// arrastran fichas de la bandeja a las casillas. Esa fila son los coeficientes de (a + b)ⁿ.
// params = { rounds: [{ n, extra: [números de más] }] }   state = { rounds: [{ cells: [índice de ficha | null] }] }
GAMES['triangulo-pascal'] = (() => {
  const row = n => { let r = [1]; for (let i = 0; i < n; i++) r = [1, ...r.slice(1).map((v, j) => v + r[j]), 1]; return r; };
  const inner = n => row(n).slice(1, -1);
  const chips = r => [...inner(r.n), ...r.extra].sort((a, b) => a - b);
  let ok = (s, r) => s.cells.every((c, i) => c != null && chips(r)[c] === inner(r.n)[i]);
  const answer = r => { const ch = chips(r), used = new Set(); return { cells: inner(r.n).map(v => { const i = ch.findIndex((x, k) => x === v && !used.has(k)); used.add(i); return i; }) }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ cells: inner(r.n).map(() => null) }),
    ok,
    answered: s => s.cells.some(c => c != null),
    solution: r => row(r.n).join(' '),
    prompt: r => `Completa la fila ${r.n}: cada número suma los dos de arriba`,
    foot: () => 'Arrastra fichas a las casillas vacías',
    layout(G) { G.cw = Math.min(40, (G.W - 20) / (G.r.n + 1)); G.top = 104; G.rh = 30; G.trayY = G.H - 132; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.drag = null; G.cw = Math.min(40, (G.W - 20) / (G.r.n + 1)); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, ch = chips(r), cw = G.cw = Math.min(40, (G.W - 20) / (r.n + 1));
      G.slots = [];
      for (let k = 0; k <= r.n; k++) {
        const R = row(k), y = G.top + k * G.rh;
        R.forEach((v, i) => {
          const x = G.W / 2 + (i - k / 2) * cw - cw / 2 + 2, b = { x, y, w: cw - 4, h: G.rh - 4 };
          if (k < r.n || i === 0 || i === k) RK.chip(p, C, b, String(v), { on: k === r.n, col: C.sky, size: 11, r: 6 });
          else { const c = s.cells[i - 1]; G.slots.push({ ...b, i: i - 1 }); if (c == null || G.drag?.from === i - 1) { p.noFill(); p.stroke(C.brand); p.drawingContext.setLineDash([3, 3]); p.rect(b.x, b.y, b.w, b.h, 6); p.drawingContext.setLineDash([]); } else RK.chip(p, C, b, String(ch[c]), { on: true, col: C.mint, size: 11, r: 6 }); }
        });
      }
      const free = ch.map((_, i) => i).filter(i => !s.cells.includes(i)), w = Math.min(40, (G.W - 20) / free.length - 4);
      G.tray = free.map((i, j) => ({ i, x: G.W / 2 - (free.length * (w + 4) - 4) / 2 + j * (w + 4), y: G.trayY, w, h: 30 }));
      G.tray.forEach(b => { if (!(G.drag?.c === b.i && G.drag.from == null)) RK.chip(p, C, b, String(ch[b.i]), { size: 12 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 18, y: G.drag.y - 15, w: 36, h: 30 }, String(ch[G.drag.c]), { on: true, size: 12 });
      RK.strip(p, C, G.fb, `$(a + b)^{${r.n}}:\\ ${row(r.n).map((v, i) => (i === 0 || i === r.n ? v : s.cells[i - 1] != null ? ch[s.cells[i - 1]] : '\\square')).join(',\\ ')}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const t = (G.tray || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { c: t.i, from: null, x, y }; return true; }
      const sl = (G.slots || []).find(b => hitBox(b, x, y) && G.s.cells[b.i] != null); if (sl) { G.drag = { c: G.s.cells[sl.i], from: sl.i, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const sl = (G.slots || []).find(b => hitBox({ x: b.x - 4, y: b.y - 6, w: b.w + 8, h: b.h + 12 }, x, y));
      if (d.from != null) G.s.cells[d.from] = null;
      if (sl) G.s.cells[sl.i] = d.c;
      G.touch();
    },
    demo(G) { const t = G.tray?.[0], sl = G.slots?.[0]; return t && sl ? { from: { x: t.x + t.w / 2, y: t.y + 15 }, to: { x: sl.x + sl.w / 2, y: sl.y + 13 }, text: 'Arrastra a una casilla', ty: G.trayY - 18 } : null; },
    peek: G => ({ tray: G.tray, slots: G.slots }),
  });
  return Object.assign(game, { row, answer });
})();
;
//#archivo js/games/exponentes-binomio.js
// El término buscado (Álgebra, alg-24c; spec 2026-11-18-algebra-revision): en (x + c)ⁿ los exponentes de x bajan de n a 0
// mientras los de c suben. Se arrastra el número de término k (de 0 a n) y se ve el término C(n, k)·xⁿ⁻ᵏ·cᵏ con su
// coeficiente calculado. Hay que llegar al término que tiene la potencia de x pedida.
// params = { rounds: [{ n, c, p }] }   state = { rounds: [{ k }] }
GAMES['exponentes-binomio'] = (() => {
  const C_ = (n, k) => (k === 0 || k === n ? 1 : C_(n - 1, k - 1) + C_(n - 1, k));
  let ok = (s, r) => r.n - s.k === r.p;
  const coef = (r, k) => C_(r.n, k) * r.c ** k;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ k: 0 }),
    ok,
    solution: r => `k = ${r.n - r.p}: ${coef(r, r.n - r.p)}x^${r.p}`,
    prompt: r => `En $(x + ${r.c})^{${r.n}}$, busca el término con $x^{${r.p}}$`,
    foot: () => 'Arrastra el término: los exponentes de x bajan y los del número suben',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, k = G.locked && !ok(G.s, r) ? r.n - r.p : G.s.k, w = Math.min(54, (G.W - 20) / (r.n + 1) - 4);
      for (let j = 0; j <= r.n; j++) { const b = { x: G.W / 2 - ((r.n + 1) * (w + 4) - 4) / 2 + j * (w + 4), y: 118, w, h: 44 }; RK.chip(p, C, b, `$x^{${r.n - j}}${r.c}^{${j}}$`, { on: j === k, col: j === k ? C.brand : C.sky, size: 11 }); }
      TK.label(p, C, `$C(${r.n}, ${k})\\, x^{${r.n - k}}\\cdot ${r.c}^{${k}} = ${coef(r, k)}\\,x^{${r.n - k}}$`, G.W / 2, 196, C.ink, 17, G.W - 30);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, r.n + 1, k, i => String(i));
      RK.strip(p, C, G.fb, `$\\text{término } k = ${k}:\\ ${coef(r, k)}\\,x^{${r.n - k}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k), y: G.tY }, to: { x: G.X(Math.min(G.r.n, G.s.k + 2)), y: G.tY }, text: 'Arrastra el término', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 30, G.W - 30, G.r.n + 1); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { coef });
})();
;
//#archivo js/games/diferencia-esquina.js
// La esquina que falta (Álgebra, alg-24b; spec 2026-11-18-algebra-revision): factorizar x² − c cuando c es un cuadrado.
// Al cuadrado de lado x se le quita una esquina de b por b; se arrastra b hasta que la esquina valga c. Entonces la tira
// se pasa abajo y queda el rectángulo (x + b)(x − b).
// params = { rounds: [{ c }] }   state = { rounds: [{ b }] }   (de 1 a 7)
GAMES['diferencia-esquina'] = (() => {
  let ok = (s, r) => s.b * s.b === r.c;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ b: 1 }),
    ok,
    solution: r => `x² − ${r.c} = (x + ${Math.sqrt(r.c)})(x − ${Math.sqrt(r.c)})`,
    prompt: r => `Factoriza $x^2 - ${r.c}$ quitando una esquina`,
    foot: () => 'Arrastra el lado de la esquina',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, b = G.locked && !ok(G.s, r) ? Math.sqrt(r.c) : G.s.b, X = 150, k = X / 10, ox = 24, oy = 108, good = !VELO.on && b * b === r.c;
      p.stroke(C.bg); p.strokeWeight(1.5); p.fill(C.mint); p.rect(ox, oy, X - b * k, X); p.fill(C.sky); p.rect(ox + X - b * k, oy, b * k, X - b * k);
      p.noFill(); p.stroke(C.coral); p.drawingContext.setLineDash([3, 3]); p.rect(ox + X - b * k, oy + X - b * k, b * k, b * k); p.drawingContext.setLineDash([]);
      TK.label(p, C, `${b}²`, ox + X - b * k / 2, oy + X - b * k / 2, C.coral, 11, 30); TK.label(p, C, 'x', ox + X / 2, oy - 10, C.mute, 11, 20);
      if (good) { const rx = ox + X + 18, rw = Math.min(G.W - rx - 10, (X + b * k) * 0.55), rh = (X - b * k) * 0.55; p.stroke(C.ink); p.fill(RK.al(p, C.ok, 60)); p.rect(rx, oy, rw, rh); TK.label(p, C, `(x + ${b})(x − ${b})`, rx + rw / 2, oy + rh / 2, C.ink, 11, rw); }
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 7, b - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, good ? `$x^2 - ${r.c} = (x + ${b})(x - ${b})$` : `$\\text{esquina } ${b}^2 = ${b * b}$`, { kicker: `Meta: esquina de ${r.c}`, col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.b - 1), y: G.tY }, to: { x: G.X(G.s.b + 2), y: G.tY }, text: 'Arrastra la esquina', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const b = RK.pick(x, 30, G.W - 30, 7) + 1; if (b !== G.s.b || !G.touched[G.cur]) { G.s.b = b; G.touch(); } };
  return game;
})();
;
//#archivo js/games/suma-producto.js
// Suma y producto (Álgebra, alg-24b; spec 2026-11-18-algebra-revision): x² + sx + p = (x + m)(x + n) si m + n = s y
// m·n = p. Dos fichas en la recta de los enteros; se arrastran y arriba se ven su suma y su producto. Hay que dejar la
// pareja que da la suma y el producto del trinomio (con signos: si p es negativo, una ficha va a cada lado del 0).
// params = { rounds: [{ s, p }] }   state = { rounds: [{ m, n }] }   (de −10 a 10)
GAMES['suma-producto'] = (() => {
  let ok = (st, r) => st.m + st.n === r.s && st.m * st.n === r.p;
  const answer = r => { for (let m = -10; m <= 10; m++) for (let n = m; n <= 10; n++) if (m + n === r.s && m * n === r.p) return { m, n }; return null; };
  const t = (v, x = 'x') => (v === 0 ? '' : `${v < 0 ? '-' : '+'} ${Math.abs(v) === 1 && x ? '' : Math.abs(v)}${x}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ m: 1, n: 2 }),
    ok,
    solution: r => { const { m, n } = answer(r); return `(x ${m < 0 ? '−' : '+'} ${Math.abs(m)})(x ${n < 0 ? '−' : '+'} ${Math.abs(n)})`; },
    prompt: r => `Factoriza $x^2 ${t(r.s)} ${t(r.p, '')}$`,
    foot: () => 'Arrastra las dos fichas: busca la suma y el producto',
    layout(G) { G.L = { x0: 22, x1: G.W - 22, y: G.H * 0.55, min: -10, max: 10 }; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r, L } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, X = drawNumLine(p, C, L, { step: 1, every: 5 });
      G.X = X;
      RK.knob(p, C, X(s.m), L.y - 24, C.sky); RK.knob(p, C, X(s.n), L.y + 24 + 4, C.coral);
      TK.label(p, C, `suma ${s.m + s.n} · meta ${r.s}`, G.W / 2, 116, s.m + s.n === r.s && !VELO.on ? C.ok : C.ink, 14, G.W - 30);
      TK.label(p, C, `producto ${s.m * s.n} · meta ${r.p}`, G.W / 2, 142, s.m * s.n === r.p && !VELO.on ? C.ok : C.ink, 14, G.W - 30);
      const f = v => `(x ${v < 0 ? '-' : '+'} ${Math.abs(v)})`;
      RK.strip(p, C, G.fb, `$${f(s.m)}${f(s.n)} = x^2 ${t(s.m + s.n)} ${t(s.m * s.n, '')}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.L.y) > 50) return false; G.grab = y < G.L.y ? 'm' : 'n'; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X(G.s.m), y: G.L.y - 24 }, to: { x: G.X(G.s.m + 3), y: G.L.y - 24 }, text: 'Arrastra las fichas', ty: G.L.y + 70 }),
    peek: G => ({ L: G.L }),
  });
  game.move = (G, x) => { const L = G.L, v = Math.max(L.min, Math.min(L.max, Math.round(L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min)))); G.s[G.grab] = v; G.touch(); };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/plano-complejo.js
// El plano de los complejos (Álgebra, alg-23c; spec 2026-11-18-algebra-revision): a + bi es el punto que está a de ancho
// y b de alto. Se arrastra el punto (salta a enteros) y se escribe el número que representa. Hay que ubicar el complejo
// pedido; los reales viven en el eje horizontal y los imaginarios puros en el vertical.
// params = { rounds: [{ a, b }] }   state = { rounds: [{ a, b }] }
GAMES['plano-complejo'] = (() => {
  const V = { x0: -6, x1: 6, y0: -6, y1: 6 };
  const ok = (s, r) => s.a === r.a && s.b === r.b;
  const z = (a, b) => (b === 0 ? `${a}` : `${a === 0 ? '' : a}${b < 0 ? '-' : a === 0 ? '' : '+'}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ a: 1, b: 1 }),
    ok,
    solution: r => z(r.a, r.b),
    prompt: r => `Ubica $${z(r.a, r.b)}$ en el plano complejo`,
    foot: () => 'Arrastra el punto: el ancho es la parte real y el alto la imaginaria',
    layout(G) { const s = Math.min(G.W - 32, G.H - 190); G.b = { x: (G.W - s) / 2, y: 96, w: s, h: s }; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? r : G.s, M = G.M = RK.plane(p, C, G.b, V, { lx: 'Re', ly: 'Im' });
      p.stroke(RK.al(p, C.brand, 120)); p.strokeWeight(1.4); p.drawingContext.setLineDash([4, 4]); p.line(M.X(s.a), M.Y(0), M.X(s.a), M.Y(s.b)); p.line(M.X(0), M.Y(s.b), M.X(s.a), M.Y(s.b)); p.drawingContext.setLineDash([]);
      RK.knob(p, C, M.X(s.a), M.Y(s.b), C.brand);
      RK.strip(p, C, G.fb, `$${z(s.a, s.b)}$`, { kicker: `parte real ${s.a} · parte imaginaria ${s.b}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 20 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.s.a), y: G.M.Y(G.s.b) }, to: { x: G.M.X(G.s.a - 3), y: G.M.Y(G.s.b + 2) }, text: 'Arrastra el punto', ty: G.b.y + G.b.h + 14 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, x, y) => { const a = Math.max(V.x0, Math.min(V.x1, Math.round(G.M.iX(x)))), b = Math.max(V.y0, Math.min(V.y1, Math.round(G.M.iY(y)))); if (a !== G.s.a || b !== G.s.b || !G.touched[G.cur]) { G.s.a = a; G.s.b = b; G.touch(); } };
  return Object.assign(game, { z });
})();
;
//#archivo js/games/suma-complejos.js
// Suma de complejos (Álgebra, alg-23c; spec 2026-11-18-algebra-revision): sumar complejos es poner una flecha después de
// la otra: real con real e imaginaria con imaginaria. La flecha de z₁ está fija; se arrastra la punta de z₂ (que sale de
// la punta de z₁) hasta que la suma caiga en la estrella.
// params = { rounds: [{ z1: [a, b], target: [a, b] }] }   state = { rounds: [{ a, b }] }   (z₂)
GAMES['suma-complejos'] = (() => {
  const V = { x0: -7, x1: 7, y0: -7, y1: 7 };
  const need = r => ({ a: r.target[0] - r.z1[0], b: r.target[1] - r.z1[1] });
  let ok = (s, r) => s.a === need(r).a && s.b === need(r).b;
  const z = (a, b) => GAMES['plano-complejo'].z(a, b);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ a: 1, b: 0 }),
    ok,
    solution: r => { const n = need(r); return `z₂ = ${z(n.a, n.b)}`; },
    prompt: r => `$z_1 = ${z(...r.z1)}$. ¿Qué $z_2$ suma $${z(...r.target)}$?`,
    foot: () => 'Arrastra la punta de z₂: sale de la punta de z₁',
    layout(G) { const s = Math.min(G.W - 32, G.H - 190); G.b = { x: (G.W - s) / 2, y: 96, w: s, h: s }; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? need(r) : G.s, M = G.M = RK.plane(p, C, G.b, V, { lx: 'Re', ly: 'Im' });
      const [a1, b1] = r.z1, ax = a1 + s.a, by = b1 + s.b;
      p.noStroke(); p.fill(C.ok); p.circle(M.X(r.target[0]), M.Y(r.target[1]), 14);
      p.stroke(C.sky); p.strokeWeight(3.5); p.line(M.X(0), M.Y(0), M.X(a1), M.Y(b1));
      p.stroke(C.coral); p.line(M.X(a1), M.Y(b1), M.X(ax), M.Y(by));
      p.stroke(RK.al(p, C.brand, 160)); p.strokeWeight(1.4); p.drawingContext.setLineDash([4, 4]); p.line(M.X(0), M.Y(0), M.X(ax), M.Y(by)); p.drawingContext.setLineDash([]);
      RK.knob(p, C, M.X(ax), M.Y(by), C.coral);
      RK.strip(p, C, G.fb, `$(${z(a1, b1)}) + (${z(s.a, s.b)}) = ${z(ax, by)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.r.z1[0] + G.s.a), y: G.M.Y(G.r.z1[1] + G.s.b) }, to: { x: G.M.X(G.r.z1[0] + G.s.a + 2), y: G.M.Y(G.r.z1[1] + G.s.b + 2) }, text: 'Arrastra la punta de z₂', ty: G.b.y + G.b.h + 14 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, x, y) => { const r = G.r, A = Math.max(V.x0, Math.min(V.x1, Math.round(G.M.iX(x)))), B = Math.max(V.y0, Math.min(V.y1, Math.round(G.M.iY(y)))); G.s.a = A - r.z1[0]; G.s.b = B - r.z1[1]; G.touch(); };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/modulo-circulo.js
// El módulo es una distancia (Álgebra, alg-23c; spec 2026-11-18-algebra-revision): |a + bi| = √(a² + b²) es la distancia
// del punto al origen. Se arrastra el radio de un círculo con centro en el origen hasta que pase por z; el triángulo de
// catetos a y b muestra el teorema de Pitágoras.
// params = { rounds: [{ a, b }] }   (a² + b² es un cuadrado)   state = { rounds: [{ R }] }   (de 1 a 15)
GAMES['modulo-circulo'] = (() => {
  const need = r => Math.round(Math.hypot(r.a, r.b));
  let ok = (s, r) => s.R === need(r);
  const z = (a, b) => GAMES['plano-complejo'].z(a, b);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ R: 1 }),
    ok,
    solution: r => `|${z(r.a, r.b)}| = √(${r.a * r.a} + ${r.b * r.b}) = ${need(r)}`,
    prompt: r => `Abre el círculo hasta $${z(r.a, r.b)}$: ¿cuál es su módulo?`,
    foot: () => 'Arrastra el borde del círculo',
    layout(G) { const s = Math.min(G.W - 32, G.H - 190); G.b = { x: (G.W - s) / 2, y: 96, w: s, h: s }; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, R = G.locked && !ok(G.s, r) ? need(r) : G.s.R, m = Math.max(need(r), 5) + 2, V = { x0: -m, x1: m, y0: -m, y1: m }, M = G.M = RK.plane(p, C, G.b, V, { step: m > 10 ? 2 : 1, lx: 'Re', ly: 'Im' });
      p.stroke(RK.al(p, C.sky, 160)); p.strokeWeight(1.6); p.line(M.X(0), M.Y(0), M.X(r.a), M.Y(0)); p.line(M.X(r.a), M.Y(0), M.X(r.a), M.Y(r.b));
      p.stroke(C.sky); p.strokeWeight(2.6); p.line(M.X(0), M.Y(0), M.X(r.a), M.Y(r.b)); drawDot(p, C, M.X(r.a), M.Y(r.b), 12, C.sky);
      p.noFill(); p.stroke(ok({ R }, r) || G.locked ? C.ok : C.coral); p.strokeWeight(2.4); p.circle(M.X(0), M.Y(0), 2 * (M.X(R) - M.X(0)));
      G.kx = M.X(R); RK.knob(p, C, G.kx, M.Y(0), C.coral); G.m = m;
      RK.strip(p, C, G.fb, `$\\text{radio } ${R}\\qquad |z| = \\sqrt{${r.a}^2 + ${r.b}^2}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.kx, y: G.M.Y(0) }, to: { x: G.kx + 50, y: G.M.Y(0) }, text: 'Arrastra el borde', ty: G.b.y + G.b.h + 14 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, x, y) => { const R = Math.max(1, Math.min(15, Math.round(Math.hypot(G.M.iX(x), G.M.iY(y))))); if (R !== G.s.R || !G.touched[G.cur]) { G.s.R = R; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/despeja-x.js
// Despeja x (Álgebra, alg-1; spec 2026-11-18-algebra-revision): resolver es aplicar la misma operación a los dos lados.
// La ecuación ax + b = c (o x/a + b = c) está escrita; abajo hay tarjetas de operaciones. Se arrastra una tarjeta sobre
// la ecuación y se aplica a los dos lados: la ecuación cambia. Hay que dejar x sola. Se puede deshacer arrastrando la
// ecuación hacia abajo.
// params = { rounds: [{ a, b, c, div?, cards: [[op, v], …] }] }   (op '+' o '×')   state = { rounds: [{ steps: [índices de tarjeta] }] }
GAMES['despeja-x'] = (() => {
  // La ecuación es k·x + m = n (k puede ser fracción).
  const start = r => ({ k: r.div ? 1 / r.a : r.a, m: r.b, n: r.c });
  const apply = (e, [op, v]) => (op === '+' ? { k: e.k, m: e.m + v, n: e.n + v } : { k: e.k * v, m: e.m * v, n: e.n * v });
  const state = (s, r) => s.steps.reduce((e, i) => apply(e, r.cards[i]), start(r));
  let ok = (s, r) => { const e = state(s, r); return Math.abs(e.k - 1) < 1e-9 && Math.abs(e.m) < 1e-9; };
  const fmt = v => RK.num(Math.round(v * 1e6) / 1e6);
  const lhs = e => { const k = Math.abs(e.k - 1) < 1e-9 ? 'x' : Math.abs(e.k + 1) < 1e-9 ? '-x' : `${fmt(e.k)}x`; return Math.abs(e.m) < 1e-9 ? k : `${k} ${e.m < 0 ? '-' : '+'} ${fmt(Math.abs(e.m))}`; };
  const answer = r => { const steps = [], e0 = start(r); const iPlus = r.cards.findIndex(([op, v]) => op === '+' && Math.abs(v + e0.m) < 1e-9); if (e0.m && iPlus >= 0) steps.push(iPlus); const iMul = r.cards.findIndex(([op, v]) => op === '×' && Math.abs(v * e0.k - 1) < 1e-9); if (Math.abs(e0.k - 1) > 1e-9 && iMul >= 0) steps.push(iMul); return { steps }; };
  const lab = ([op, v]) => (op === '+' ? `${v < 0 ? '-' : '+'}\\,${fmt(Math.abs(v))}` : `\\times\\,${fmt(v)}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ steps: [] }),
    ok,
    answered: s => s.steps.length > 0,
    solution: r => { const e = state(answer(r), r); return `x = ${fmt(e.n).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2')}`; },
    prompt: r => `Despeja x en $${lhs(start(r))} = ${fmt(r.c)}$`,
    foot: () => 'Arrastra una tarjeta a la ecuación: se aplica a los dos lados',
    layout(G) { G.eq = { x: 16, y: 106, w: G.W - 32, h: 64 }; G.cardY = G.H * 0.55; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, e = state(s, r);
      p.stroke(C.brand); p.strokeWeight(1.5); p.fill(RK.al(p, C.brand, 20)); p.rect(G.eq.x, G.eq.y, G.eq.w, G.eq.h, 12);
      TK.label(p, C, `$${lhs(e)} = ${fmt(e.n)}$`, G.W / 2, G.eq.y + G.eq.h / 2, C.ink, 22, G.eq.w - 20);
      TK.label(p, C, s.steps.length ? `pasos: ${s.steps.map(i => r.cards[i][0] === '+' ? `${r.cards[i][1] < 0 ? '−' : '+'}${Math.abs(r.cards[i][1])}` : `×${fmt(r.cards[i][1]).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2')}`).join('  ')}` : 'aún sin pasos', G.W / 2, G.eq.y + G.eq.h + 16, C.mute, 11, G.W - 30);
      const w = Math.min(70, (G.W - 24) / r.cards.length - 6);
      G.cards = r.cards.map((c, i) => ({ i, x: G.W / 2 - (r.cards.length * (w + 6) - 6) / 2 + i * (w + 6), y: G.cardY, w, h: 40 }));
      G.cards.forEach(b => { if (G.drag?.i !== b.i) RK.chip(p, C, b, `$${lab(r.cards[b.i])}$`, { size: 14 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 20, w, h: 40 }, `$${lab(r.cards[G.drag.i])}$`, { on: true, size: 14 });
      RK.strip(p, C, G.fb, VELO.on ? '$\\text{lo mismo a los dos lados}$' : ok(s, r) ? `$x = ${fmt(e.n)}$` : '$\\text{deja la x sola}$', { kicker: 'Lo mismo a los dos lados', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) {
      const b = (G.cards || []).find(b => hitBox(b, x, y)); if (b) { G.drag = { i: b.i, x, y }; return true; }
      if (hitBox(G.eq, x, y) && G.s.steps.length) { G.drag = { i: -1, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      if (d.i === -1) { if (y > G.eq.y + G.eq.h + 30) { G.s.steps.pop(); G.touch(); } return; }
      if (hitBox({ x: G.eq.x, y: G.eq.y - 20, w: G.eq.w, h: G.eq.h + 40 }, x, y) && G.s.steps.length < 4) { G.s.steps.push(d.i); G.touch(); }
    },
    demo(G) { const b = G.cards?.[0]; return b ? { from: { x: b.x + b.w / 2, y: b.y + 20 }, to: { x: G.W / 2, y: G.eq.y + 30 }, text: 'Arrastra una tarjeta a la ecuación', ty: G.cardY + 60 } : null; },
    peek: G => ({ cards: G.cards, eq: G.eq }),
  });
  return Object.assign(game, { answer, state });
})();
;
//#archivo js/games/simetria-parabola.js
// El eje de la parábola (Álgebra, alg-4a; spec 2026-11-18-algebra-revision): la parábola es simétrica respecto a la recta
// vertical x = h que pasa por el vértice. Hay dos puntos de la parábola a la misma altura; se arrastra la recta de simetría
// y el reflejo de uno aparece del otro lado: el eje está justo en el punto medio.
// params = { rounds: [{ a, h, k, x1 }] }   (puntos en x1 y 2h − x1)   state = { rounds: [{ e }] }   (de medio en medio)
GAMES['simetria-parabola'] = (() => {
  const V = { x0: -6, x1: 6, y0: -8, y1: 10 };
  const f = (r, x) => r.a * (x - r.h) ** 2 + r.k;
  let ok = (s, r) => Math.abs(s.e - r.h) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ e: r.h === 0 ? 1 : 0 }),
    ok,
    solution: r => `x = ${r.h}: el punto medio de ${r.x1} y ${2 * r.h - r.x1}`,
    prompt: r => `Los puntos en x = ${r.x1} y x = ${2 * r.h - r.x1} están a la misma altura. ¿Dónde está el eje?`,
    foot: () => 'Arrastra la recta de simetría: el reflejo debe caer en el otro punto',
    layout(G) { G.b = { x: 16, y: 104, w: G.W - 32, h: G.H * 0.56 }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, e = G.locked && !ok(G.s, r) ? r.h : G.s.e, M = G.M = RK.plane(p, C, G.b, V, { step: 1 }), x2 = 2 * r.h - r.x1, y = f(r, r.x1);
      RK.curve(p, G.b, M, V, x => f(r, x), C.sky, 2.6);
      drawDot(p, C, M.X(r.x1), M.Y(y), 12, C.coral); drawDot(p, C, M.X(x2), M.Y(y), 12, C.coral);
      const refl = 2 * e - r.x1; p.noFill(); p.stroke(ok({ e }, r) ? C.ok : C.brand); p.strokeWeight(2); p.circle(M.X(refl), M.Y(y), 18);
      p.stroke(C.brand); p.strokeWeight(2); p.drawingContext.setLineDash([6, 4]); p.line(M.X(e), G.b.y, M.X(e), G.b.y + G.b.h); p.drawingContext.setLineDash([]);
      RK.knob(p, C, M.X(e), G.b.y + G.b.h - 14, C.brand);
      RK.strip(p, C, G.fb, `$x = ${RK.num(e)}$`, { kicker: `Punto medio de ${r.x1} y ${x2}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.s.e), y: G.b.y + G.b.h - 14 }, to: { x: G.M.X(G.s.e + 2), y: G.b.y + G.b.h - 14 }, text: 'Arrastra el eje', ty: G.b.y + 14 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, x) => { const e = Math.max(V.x0, Math.min(V.x1, Math.round(G.M.iX(x) * 2) / 2)); if (e !== G.s.e || !G.touched[G.cur]) { G.s.e = e; G.touch(); } };
  return game;
})();
;
//#archivo js/games/forma-canonica.js
// De la forma general a la canónica (Álgebra, alg-4a; spec 2026-11-18-algebra-revision): y = x² + bx + c es una
// parábola cuyo vértice (h, k) se lee en y = (x − h)² + k. Se arrastran h y k y la parábola de trazos (la canónica) se
// mueve sobre la dada; cuando coinciden, h = −b/2 y k = c − h².
// params = { rounds: [{ b, c }] }   (b par)   state = { rounds: [{ h, k }] }   (h de −5 a 5; k de −8 a 8)
GAMES['forma-canonica'] = (() => {
  const V = { x0: -7, x1: 7, y0: -9, y1: 12 };
  const need = r => ({ h: -r.b / 2, k: r.c - (r.b / 2) ** 2 });
  let ok = (s, r) => s.h === need(r).h && s.k === need(r).k;
  const sg = v => (v < 0 ? `- ${Math.abs(v)}` : `+ ${v}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ h: 0, k: 0 }),
    ok,
    solution: r => { const { h, k } = need(r); return `y = (x ${sg(-h)})² ${sg(k)}`; },
    prompt: r => `Lleva $y = x^2 ${sg(r.b)}x ${sg(r.c)}$ a la forma $(x - h)^2 + k$`,
    foot: () => 'Arrastra h (arriba) y k (abajo) hasta que la parábola de trazos se monte encima',
    layout(G) { G.b = { x: 16, y: 100, w: G.W - 32, h: G.H * 0.44 }; G.t1 = G.H - 150; G.t2 = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? need(r) : G.s, M = RK.plane(p, C, G.b, V, { step: 2 });
      RK.curve(p, G.b, M, V, x => x * x + r.b * x + r.c, C.sky, 4);
      p.drawingContext.setLineDash([6, 5]); RK.curve(p, G.b, M, V, x => (x - s.h) ** 2 + s.k, ok(s, r) ? C.ok : C.coral, 2); p.drawingContext.setLineDash([]);
      drawDot(p, C, M.X(s.h), M.Y(s.k), 11, C.coral);
      G.X1 = RK.track(p, C, 50, G.W - 24, G.t1, 11, s.h + 5, i => (i % 2 === 0 ? String(i - 5) : null)); TK.label(p, C, 'h', 26, G.t1, C.mute, 12, 20);
      G.X2 = RK.track(p, C, 50, G.W - 24, G.t2, 17, s.k + 8, i => (i % 4 === 0 ? String(i - 8) : null)); TK.label(p, C, 'k', 26, G.t2, C.mute, 12, 20);
      RK.strip(p, C, G.fb, `$y = (x ${sg(-s.h)})^2 ${sg(s.k)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const k = Math.abs(y - G.t1) < 20 ? 'h' : Math.abs(y - G.t2) < 20 ? 'k' : null; if (!k) return false; G.grab = k; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X1(G.s.h + 5), y: G.t1 }, to: { x: G.X1(G.s.h + 3), y: G.t1 }, text: 'Arrastra h y k', ty: G.t1 - 26 }),
    peek: G => ({ t1: G.t1, t2: G.t2 }),
  });
  game.move = (G, x) => { if (G.grab === 'h') G.s.h = RK.pick(x, 50, G.W - 24, 11) - 5; else G.s.k = RK.pick(x, 50, G.W - 24, 17) - 8; G.touch(); };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/producto-cero.js
// El producto cero (Álgebra, alg-4; spec 2026-11-18-algebra-revision): si (x − p)(x − q) = 0, algún factor es cero. Dos
// barras muestran el valor de cada factor y una tercera su producto; se arrastran dos marcas por la recta y hay que
// dejarlas en los dos valores de x que anulan el producto.
// params = { rounds: [{ p, q, a? }] }   (a(x − p)(x − q) = 0)   state = { rounds: [{ m, n }] }   (de −6 a 6)
GAMES['producto-cero'] = (() => {
  let ok = (s, r) => [s.m, s.n].sort((x, y) => x - y).join() === [r.p, r.q].sort((x, y) => x - y).join();
  const f = (v, k) => `(x ${k < 0 ? '+' : '-'} ${Math.abs(k)})`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ m: 0, n: 1 }),
    ok,
    solution: r => `x = ${r.p} o x = ${r.q}`,
    prompt: r => `Resuelve $${r.a && r.a !== 1 ? r.a : ''}${f(0, r.p)}${f(0, r.q)} = 0$`,
    foot: () => 'Arrastra las dos marcas: busca dónde se anula algún factor',
    layout(G) { G.L = { x0: 22, x1: G.W - 22, y: G.H - 120, min: -6, max: 6 }; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r, L } = G, s = G.locked && !ok(G.s, r) ? { m: r.p, n: r.q } : G.s, X = drawNumLine(p, C, L, { step: 1, every: 2 });
      G.X = X;
      [s.m, s.n].forEach((v, j) => {
        const f1 = v - r.p, f2 = v - r.q, pr = (r.a || 1) * f1 * f2, bx = j === 0 ? 20 : G.W / 2 + 6, w = G.W / 2 - 26;
        TK.label(p, C, `x = ${v}`, bx + w / 2, 104, C.ink, 13, w);
        [[f1, `x ${r.p < 0 ? '+' : '-'} ${Math.abs(r.p)}`], [f2, `x ${r.q < 0 ? '+' : '-'} ${Math.abs(r.q)}`], [pr, 'producto']].forEach(([val, t], k) => { const y = 124 + k * 26; p.noStroke(); p.fill(val === 0 && !VELO.on ? C.ok : val < 0 ? C.coral : C.sky); p.rect(bx + w / 2, y, Math.max(-w / 2, Math.min(w / 2, val * 4)), 16, 3); TK.label(p, C, `${t}: ${val}`, bx + w / 2, y + 8, C.ink, 10, w); });
      });
      RK.knob(p, C, X(s.m), L.y - 22, C.sky); RK.knob(p, C, X(s.n), L.y + 26, C.coral);
      RK.strip(p, C, G.fb, `$x = ${s.m}\\quad\\text{y}\\quad x = ${s.n}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.L.y) > 46) return false; G.grab = y < G.L.y ? 'm' : 'n'; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X(G.s.m), y: G.L.y - 22 }, to: { x: G.X(G.s.m - 2), y: G.L.y - 22 }, text: 'Arrastra las marcas', ty: G.L.y + 56 }),
    peek: G => ({ L: G.L }),
  });
  game.move = (G, x) => { const L = G.L; G.s[G.grab] = Math.max(L.min, Math.min(L.max, Math.round(L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min)))); G.touch(); };
  return game;
})();
;
//#archivo js/games/discriminante-traslada.js
// ¿Cuántas veces corta? (Álgebra, alg-4; spec 2026-11-18-algebra-revision): subir o bajar la parábola cambia su
// discriminante. y = x² + bx + c: se arrastra c y la parábola sube o baja; se ven sus cortes con el eje x y Δ = b² − 4c.
// Cada ronda pide un caso: dos cortes, uno (toca) o ninguno.
// params = { rounds: [{ b, want: 2 | 1 | 0 }] }   state = { rounds: [{ c }] }   (de −8 a 12)
GAMES['discriminante-traslada'] = (() => {
  const V = { x0: -7, x1: 7, y0: -8, y1: 12 };
  const D = (r, c) => r.b * r.b - 4 * c;
  const n = d => (d > 0 ? 2 : d === 0 ? 1 : 0);
  let ok = (s, r) => n(D(r, s.c)) === r.want;
  const answer = r => { for (let c = -8; c <= 12; c++) if (n(D(r, c)) === r.want) return { c }; return null; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ c: r.want === 1 ? (r.b * r.b) / 4 + 1 : r.want === 0 ? -1 : 12 }),
    ok,
    solution: r => `c = ${answer(r).c}`,
    prompt: r => `Mueve $y = x^2 ${r.b < 0 ? '-' : '+'} ${Math.abs(r.b)}x + c$ para que corte el eje ${r.want === 2 ? 'dos veces' : r.want === 1 ? 'una sola vez' : 'ninguna vez'}`,
    foot: () => 'Arrastra c: la parábola sube o baja',
    layout(G) { G.b = { x: 16, y: 100, w: G.W - 32, h: G.H * 0.5 }; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, c = G.locked && !ok(G.s, r) ? answer(r).c : G.s.c, d = D(r, c), M = RK.plane(p, C, G.b, V, { step: 2 });
      RK.curve(p, G.b, M, V, x => x * x + r.b * x + c, ok({ c }, r) ? C.ok : C.sky, 2.6);
      if (d >= 0) [(-r.b - Math.sqrt(d)) / 2, (-r.b + Math.sqrt(d)) / 2].forEach(x => drawDot(p, C, M.X(x), M.Y(0), 11, C.coral));
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, 21, c + 8, i => (i % 4 === 0 ? String(i - 8) : null));
      RK.strip(p, C, G.fb, `$\\Delta = ${r.b}^2 - 4\\cdot${c} = ${d}$`, { kicker: d > 0 ? 'positivo: dos cortes' : d === 0 ? 'cero: toca una vez' : 'negativo: ningún corte', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.c + 8), y: G.tY }, to: { x: G.X(G.s.c + 4), y: G.tY }, text: 'Arrastra c', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const c = RK.pick(x, 24, G.W - 24, 21) - 8; if (c !== G.s.c || !G.touched[G.cur]) { G.s.c = c; G.touch(); } };
  return Object.assign(game, { answer, D });
})();
;
//#archivo js/games/bolsas-residuo.js
// Bolsas y sobrantes (Álgebra, alg-23b; spec 2026-11-18-algebra-revision): dividir es empacar. N objetos en bolsas de d:
// se arrastra cuántas bolsas llenar; lo que queda suelto es el residuo, y solo vale si es menor que una bolsa. Así se lee
// dividendo = divisor · cociente + residuo, la misma igualdad de la división de polinomios.
// params = { rounds: [{ N, d }] }   state = { rounds: [{ q }] }   (de 0 a 15)
GAMES['bolsas-residuo'] = (() => {
  let ok = (s, r) => s.q === Math.floor(r.N / r.d);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ q: 1 }),
    ok,
    solution: r => `${r.N} = ${r.d} · ${Math.floor(r.N / r.d)} + ${r.N % r.d}`,
    prompt: r => `Empaca ${r.N} en bolsas de ${r.d}: ¿cociente y residuo?`,
    foot: (r, s) => { const res = r.N - r.d * s.q; return res < 0 ? 'No alcanzan para tantas bolsas' : res >= r.d ? 'Sobra para otra bolsa: el residuo debe ser menor que el divisor' : 'El residuo es menor que una bolsa'; },
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, q = G.locked && !ok(G.s, r) ? Math.floor(r.N / r.d) : G.s.q, res = r.N - r.d * q, cols = 5, bw = (G.W - 40) / cols;
      for (let b = 0; b < Math.min(q, 15); b++) { const x = 20 + (b % cols) * bw, y = 104 + Math.floor(b / cols) * 40; p.stroke(res < 0 && b >= Math.floor(r.N / r.d) ? C.bad : C.line); p.strokeWeight(1.4); p.fill(RK.al(p, C.sky, 70)); p.rect(x + 3, y, bw - 6, 34, 8); TK.label(p, C, String(r.d), x + bw / 2, y + 17, C.ink, 12, bw); }
      const loose = Math.max(0, res);
      for (let i = 0; i < Math.min(loose, 40); i++) { p.noStroke(); p.fill(res >= r.d ? C.coral : C.sun); p.circle(28 + (i % 16) * 17, 238 + Math.floor(i / 16) * 16, 11); }
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 16, q, i => (i % 3 === 0 ? String(i) : null));
      RK.strip(p, C, G.fb, `$${r.N} = ${r.d}\\cdot${q} + ${res}$`, { kicker: `cociente ${q} · residuo ${res}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.q), y: G.tY }, to: { x: G.X(G.s.q + 4), y: G.tY }, text: 'Arrastra las bolsas', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const q = RK.pick(x, 30, G.W - 30, 16); if (q !== G.s.q || !G.touched[G.cur]) { G.s.q = q; G.touch(); } };
  return game;
})();
;
//#archivo js/games/iguala-coeficientes.js
// Iguala los coeficientes (Álgebra, alg-23b; spec 2026-11-18-algebra-revision): dos polinomios son iguales si tienen los
// mismos coeficientes. Se busca (x − c)(x² + ax + b) igual a un cúbico dado: se arrastran a y b y se ve el producto
// desarrollado junto al cúbico, coeficiente por coeficiente; cada uno que coincide se pone verde.
// params = { rounds: [{ c, P: [1, p2, p1, p0] }] }   state = { rounds: [{ a, b }] }   (de −8 a 8)
GAMES['iguala-coeficientes'] = (() => {
  const prod = (c, a, b) => [1, a - c, b - c * a, -c * b];
  const answer = r => ({ a: r.P[1] + r.c, b: r.P[2] + r.c * (r.P[1] + r.c) });
  let ok = (s, r) => prod(r.c, s.a, s.b).join() === r.P.join();
  const poly3 = P => { const t = []; [[P[0], 'x^3'], [P[1], 'x^2'], [P[2], 'x'], [P[3], '']].forEach(([v, x]) => { if (!v) return; const a = Math.abs(v); t.push((v < 0 ? '-' : t.length ? '+' : '') + (x ? (a === 1 ? x : a + x) : a)); }); return t.join(' ') || '0'; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ a: 0, b: 0 }),
    ok,
    solution: r => { const { a, b } = answer(r); return `(x ${r.c < 0 ? '+' : '−'} ${Math.abs(r.c)})(x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}x ${b < 0 ? '−' : '+'} ${Math.abs(b)})`; },
    prompt: r => `Escribe $${poly3(r.P)}$ como $(x ${r.c < 0 ? '+' : '-'} ${Math.abs(r.c)})(x^2 + ax + b)$`,
    foot: () => 'Arrastra a y b: compara coeficiente por coeficiente',
    layout(G) { G.t1 = G.H - 150; G.t2 = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, Q = prod(r.c, s.a, s.b), w = (G.W - 40) / 4;
      ['x³', 'x²', 'x', '1'].forEach((n, i) => {
        const x = 20 + i * w;
        TK.label(p, C, n, x + w / 2, 110, C.mute, 11, w);
        RK.chip(p, C, { x: x + 4, y: 122, w: w - 8, h: 32 }, String(r.P[i]), { on: true, col: C.sky, size: 14 });
        RK.chip(p, C, { x: x + 4, y: 164, w: w - 8, h: 32 }, String(Q[i]), { on: true, col: Q[i] === r.P[i] && !VELO.on ? C.ok : VELO.on ? C.sky : C.coral, size: 14 });
      });
      TK.label(p, C, 'meta', 14, 138, C.mute, 9, 30); TK.label(p, C, 'tuyo', 14, 180, C.mute, 9, 30);
      G.X1 = RK.track(p, C, 50, G.W - 24, G.t1, 17, s.a + 8, i => (i % 4 === 0 ? String(i - 8) : null)); TK.label(p, C, 'a', 28, G.t1, C.mute, 12, 20);
      G.X2 = RK.track(p, C, 50, G.W - 24, G.t2, 17, s.b + 8, i => (i % 4 === 0 ? String(i - 8) : null)); TK.label(p, C, 'b', 28, G.t2, C.mute, 12, 20);
      RK.strip(p, C, G.fb, `$(x ${r.c < 0 ? '+' : '-'} ${Math.abs(r.c)})(x^2 ${s.a < 0 ? '-' : '+'} ${Math.abs(s.a)}x ${s.b < 0 ? '-' : '+'} ${Math.abs(s.b)}) = ${poly3(Q)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 14 });
    },
    press(G, x, y) { const k = Math.abs(y - G.t1) < 20 ? 'a' : Math.abs(y - G.t2) < 20 ? 'b' : null; if (!k) return false; G.grab = k; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X1(G.s.a + 8), y: G.t1 }, to: { x: G.X1(G.s.a + 10), y: G.t1 }, text: 'Arrastra a y b', ty: G.t1 - 26 }),
    peek: G => ({ t1: G.t1, t2: G.t2 }),
  });
  game.move = (G, x) => { G.s[G.grab] = RK.pick(x, 50, G.W - 24, 17) - 8; G.touch(); };
  return Object.assign(game, { answer, poly3 });
})();
;
//#archivo js/games/llena-sintetica.js
// Llena la tabla sintética (Álgebra, alg-92; spec 2026-11-18-algebra-revision): la división sintética entre x − c. Arriba
// van los coeficientes; se baja el primero y en cada columna se multiplica por c el último de abajo y se suma. Las
// casillas de abajo están vacías; se arrastran fichas de la bandeja a cada una. La última es el residuo.
// params = { rounds: [{ coef: [..], c, extra: [números de más] }] }   state = { rounds: [{ cells: [índice de ficha | null] }] }
GAMES['llena-sintetica'] = (() => {
  const bottom = r => { const o = [r.coef[0]]; for (let i = 1; i < r.coef.length; i++) o.push(r.coef[i] + r.c * o[i - 1]); return o; };
  const chips = r => [...bottom(r), ...r.extra].sort((a, b) => a - b);
  let ok = (s, r) => s.cells.every((c, i) => c != null && chips(r)[c] === bottom(r)[i]);
  const answer = r => { const ch = chips(r), used = new Set(); return { cells: bottom(r).map(v => { const i = ch.findIndex((x, k) => x === v && !used.has(k)); used.add(i); return i; }) }; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ cells: r.coef.map(() => null) }),
    ok,
    answered: s => s.cells.some(c => c != null),
    solution: r => `abajo: ${bottom(r).join(', ')}; residuo ${bottom(r).at(-1)}`,
    prompt: r => `Divide entre $x ${r.c < 0 ? '+' : '-'} ${Math.abs(r.c)}$: llena la fila de abajo`,
    foot: () => 'Baja el primero; luego multiplica por c el de abajo y súmalo a la columna siguiente',
    layout(G) { const n = G.r.coef.length; G.cw = Math.min(56, (G.W - 70) / n); G.x0 = 60; G.y1 = 120; G.y2 = 160; G.y3 = 206; G.trayY = G.H - 134; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.drag = null; const n = G.r.coef.length; G.cw = Math.min(56, (G.W - 70) / n); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, ch = chips(r), B = bottom(r), n = r.coef.length, cw = G.cw = Math.min(56, (G.W - 70) / n);
      TK.label(p, C, String(r.c), 30, G.y1 + 14, C.brand, 16, 30);
      p.stroke(C.ink); p.strokeWeight(2); p.line(48, G.y1 - 6, 48, G.y3 + 30); p.line(48, G.y3 - 6, G.x0 + n * cw, G.y3 - 6);
      G.slots = [];
      r.coef.forEach((k, i) => {
        const x = G.x0 + i * cw;
        TK.label(p, C, String(k), x + cw / 2, G.y1 + 14, C.ink, 14, cw);
        if (i > 0) { const prev = s.cells[i - 1] != null ? ch[s.cells[i - 1]] : null; TK.label(p, C, prev == null ? '·' : String(prev * r.c), x + cw / 2, G.y2 + 10, C.mute, 12, cw); }
        const b = { x: x + 3, y: G.y3, w: cw - 6, h: 32, i };
        G.slots.push(b);
        if (s.cells[i] == null || G.drag?.from === i) { p.noFill(); p.stroke(i === n - 1 ? C.coral : C.brand); p.drawingContext.setLineDash([3, 3]); p.rect(b.x, b.y, b.w, b.h, 6); p.drawingContext.setLineDash([]); }
        else RK.chip(p, C, b, String(ch[s.cells[i]]), { on: true, col: i === n - 1 ? C.coral : C.mint, size: 13 });
      });
      TK.label(p, C, 'residuo', G.x0 + (n - 0.5) * cw, G.y3 + 46, C.coral, 10, 60);
      const free = ch.map((_, i) => i).filter(i => !s.cells.includes(i)), w = Math.min(44, (G.W - 20) / Math.max(1, free.length) - 4);
      G.tray = free.map((i, j) => ({ i, x: G.W / 2 - (free.length * (w + 4) - 4) / 2 + j * (w + 4), y: G.trayY, w, h: 30 }));
      G.tray.forEach(b => { if (!(G.drag?.c === b.i && G.drag.from == null)) RK.chip(p, C, b, String(ch[b.i]), { size: 12 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 20, y: G.drag.y - 15, w: 40, h: 30 }, String(ch[G.drag.c]), { on: true, size: 12 });
      const filled = s.cells.every(c => c != null);
      RK.strip(p, C, G.fb, filled ? `$\\text{cociente: } ${s.cells.slice(0, -1).map(c => ch[c]).join(',\\ ')}\\quad R = ${ch[s.cells.at(-1)]}$` : '$\\text{llena la fila de abajo}$', { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const t = (G.tray || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { c: t.i, from: null, x, y }; return true; }
      const sl = (G.slots || []).find(b => hitBox(b, x, y) && G.s.cells[b.i] != null); if (sl) { G.drag = { c: G.s.cells[sl.i], from: sl.i, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const sl = (G.slots || []).find(b => hitBox({ x: b.x - 4, y: b.y - 8, w: b.w + 8, h: b.h + 16 }, x, y));
      if (d.from != null) G.s.cells[d.from] = null;
      if (sl) G.s.cells[sl.i] = d.c;
      G.touch();
    },
    demo(G) { const t = G.tray?.[0], sl = G.slots?.[0]; return t && sl ? { from: { x: t.x + t.w / 2, y: t.y + 15 }, to: { x: sl.x + sl.w / 2, y: sl.y + 16 }, text: 'Arrastra a la fila de abajo', ty: G.trayY - 18 } : null; },
    peek: G => ({ tray: G.tray, slots: G.slots }),
  });
  return Object.assign(game, { bottom, answer });
})();
;
//#archivo js/games/factor-k.js
// El factor que falta (Álgebra, alg-92; spec 2026-11-18-algebra-revision): por el teorema del factor, x − c es factor de P
// si y solo si P(c) = 0. P tiene un coeficiente desconocido k; se arrastra k y se ve P(c), que es el residuo. Hay que
// dejar el residuo en cero, y la gráfica pasa entonces por (c, 0).
// params = { rounds: [{ P: [coef. con null en el lugar de k], c }] }   state = { rounds: [{ k }] }   (de −12 a 12)
GAMES['factor-k'] = (() => {
  const fill = (r, k) => r.P.map(v => (v == null ? k : v));
  const val = (P, x) => P.reduce((a, q) => a * x + q, 0);
  const need = r => { for (let k = -12; k <= 12; k++) if (val(fill(r, k), r.c) === 0) return k; return null; };
  let ok = (s, r) => val(fill(r, s.k), r.c) === 0;
  const tex = r => { const n = r.P.length - 1; return r.P.map((v, i) => { const e = n - i, x = e === 0 ? '' : e === 1 ? 'x' : `x^${e}`; const co = v == null ? 'k' : v; if (co === 0) return ''; return `${i && (co === 'k' || co > 0) ? '+' : ''}${co === 1 && x ? '' : co === -1 && x ? '-' : co}${x}`; }).join(''); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ k: 0 }),
    ok,
    solution: r => `k = ${need(r)}`,
    prompt: r => `¿Qué k hace que $x ${r.c < 0 ? '+' : '-'} ${Math.abs(r.c)}$ sea factor de $${tex(r)}$?`,
    foot: () => 'Arrastra k: el residuo es P(c)',
    layout(G) { G.b = { x: 16, y: 100, w: G.W - 32, h: G.H * 0.44 }; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, k = G.locked && !ok(G.s, r) ? need(r) : G.s.k, P = fill(r, k), V = { x0: -5, x1: 5, y0: -20, y1: 20 }, M = RK.plane(p, C, G.b, V, { step: 5 });
      RK.curve(p, G.b, M, V, x => val(P, x), C.sky, 2.4);
      const y = val(P, r.c); drawDot(p, C, M.X(r.c), M.Y(Math.max(-20, Math.min(20, y))), 12, y === 0 && !VELO.on ? C.ok : C.coral);
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, 25, k + 12, i => (i % 4 === 0 ? String(i - 12) : null));
      RK.strip(p, C, G.fb, `$P(${r.c}) = ${y}$`, { kicker: `k = ${k}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k + 12), y: G.tY }, to: { x: G.X(G.s.k + 16), y: G.tY }, text: 'Arrastra k', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 24, G.W - 24, 25) - 12; if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/tramo-signo.js
// El signo en cada tramo (Álgebra, alg-93; spec 2026-11-18-algebra-revision): entre dos ceros seguidos un polinomio no
// cambia de signo. Se arrastra una ficha de prueba por la recta; arriba se ve el signo de cada factor y el del producto.
// Hay que dejar la ficha en un tramo donde el polinomio tenga el signo pedido.
// params = { rounds: [{ zeros: [..], want: 1 | -1, a?: 1 | -1 }] }   state = { rounds: [{ x }] }   (de −5.5 a 5.5 de medio en medio)
GAMES['tramo-signo'] = (() => {
  const sg = (r, x) => Math.sign((r.a || 1) * r.zeros.reduce((a, c) => a * (x - c), 1));
  let ok = (s, r) => sg(r, s.x) === r.want && !r.zeros.includes(s.x);
  const answer = r => { for (let x = -5.5; x <= 5.5; x += 0.5) if (ok({ x }, r)) return { x }; return null; };
  const fac = c => (c === 0 ? 'x' : `x ${c < 0 ? '+' : '-'} ${Math.abs(c)}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ x: r.zeros[0] }),
    ok,
    solution: r => `por ejemplo x = ${answer(r).x}`,
    prompt: r => `¿Dónde es ${r.want > 0 ? 'positivo' : 'negativo'} $${r.a === -1 ? '-' : ''}${r.zeros.map(c => `(${fac(c)})`).join('')}$?`,
    foot: () => 'Arrastra la ficha de prueba por los tramos',
    layout(G) { G.L = { x0: 24, x1: G.W - 24, y: G.H - 112, min: -6, max: 6 }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? answer(r).x : G.s.x, w = (G.W - 40) / (r.zeros.length + 1);
      r.zeros.forEach((c, i) => { const v = Math.sign(x - c); RK.chip(p, C, { x: 20 + i * w + 4, y: 110, w: w - 8, h: 40 }, `${fac(c)}: ${v > 0 ? '+' : v < 0 ? '−' : '0'}`, { on: true, col: v > 0 ? C.sky : v < 0 ? C.coral : C.line, size: 11 }); });
      const t = sg(r, x); RK.chip(p, C, { x: 20 + r.zeros.length * w + 4, y: 110, w: w - 8, h: 40 }, `P: ${t > 0 ? '+' : t < 0 ? '−' : '0'}`, { on: true, col: t === r.want && !VELO.on ? C.ok : C.coral, size: 13 });
      const X = drawNumLine(p, C, G.L, { step: 1 }); G.X = X;
      r.zeros.forEach(c => drawDot(p, C, X(c), G.L.y, 10, C.ink));
      RK.knob(p, C, X(x), G.L.y - 24, C.brand);
      RK.strip(p, C, G.fb, `$x = ${x}:\\ P ${t > 0 ? '> 0' : t < 0 ? '< 0' : '= 0'}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.L.y) > 46) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.x), y: G.L.y - 24 }, to: { x: G.X(G.s.x + 2), y: G.L.y - 24 }, text: 'Arrastra la ficha', ty: G.L.y - 60 }),
    peek: G => ({ L: G.L }),
  });
  game.move = (G, x) => { const L = G.L, v = Math.max(-5.5, Math.min(5.5, Math.round((L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min)) * 2) / 2)); if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/prueba-candidatos.js
// Los candidatos racionales (Álgebra, alg-93; spec 2026-11-18-algebra-revision): con coeficientes enteros y el primero 1,
// un cero entero tiene que dividir al término independiente. Las fichas son los divisores con su signo; se arrastra cada
// una al probador, que calcula P(c). Hay que llevar a la caja de los ceros todos los que dan 0, y solo esos.
// params = { rounds: [{ P: [coef.], cands: [..] }] }   state = { rounds: [{ zeros: [índices], tried: [índices] }] }
GAMES['prueba-candidatos'] = (() => {
  const val = (P, x) => P.reduce((a, q) => a * x + q, 0);
  const goods = r => r.cands.map((c, i) => (val(r.P, c) === 0 ? i : -1)).filter(i => i >= 0);
  let ok = (s, r) => [...s.zeros].sort().join() === goods(r).join();
  const poly = P => GAMES['iguala-coeficientes'].poly3([...Array(4 - P.length).fill(0), ...P]);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ zeros: [], tried: [] }),
    ok,
    answered: s => s.zeros.length > 0,
    solution: r => `ceros: ${goods(r).map(i => r.cands[i]).join(', ')}`,
    prompt: r => `Encuentra los ceros enteros de $${poly(r.P)}$`,
    foot: () => 'Arrastra un candidato al probador; si da 0, llévalo a los ceros',
    layout(G) { G.tester = { x: 16, y: 104, w: G.W / 2 - 24, h: 70 }; G.box = { x: G.W / 2 + 8, y: 104, w: G.W / 2 - 24, h: 70 }; G.cy = 210; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; G.last = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { zeros: goods(r), tried: goods(r) } : G.s;
      p.stroke(C.brand); p.strokeWeight(1.4); p.fill(RK.al(p, C.brand, 18)); p.rect(G.tester.x, G.tester.y, G.tester.w, G.tester.h, 12);
      TK.label(p, C, 'probador', G.tester.x + G.tester.w / 2, G.tester.y - 10, C.mute, 10, 80);
      if (G.last != null) TK.label(p, C, `P(${r.cands[G.last]}) = ${val(r.P, r.cands[G.last])}`, G.tester.x + G.tester.w / 2, G.tester.y + G.tester.h / 2, val(r.P, r.cands[G.last]) === 0 && !VELO.on ? C.ok : C.ink, 14, G.tester.w - 8);
      p.stroke(C.ok); p.fill(RK.al(p, C.ok, 18)); p.rect(G.box.x, G.box.y, G.box.w, G.box.h, 12); TK.label(p, C, 'ceros', G.box.x + G.box.w / 2, G.box.y - 10, C.mute, 10, 60);
      G.spots = [];
      s.zeros.forEach((i, j) => G.spots.push({ i, x: G.box.x + 8 + j * 40, y: G.box.y + 18, w: 36, h: 32, z: true }));
      const free = r.cands.map((_, i) => i).filter(i => !s.zeros.includes(i)), w = Math.min(42, (G.W - 20) / Math.ceil(free.length / 2) - 4);
      free.forEach((i, j) => G.spots.push({ i, x: 16 + (j % Math.ceil(free.length / 2)) * (w + 4), y: G.cy + Math.floor(j / Math.ceil(free.length / 2)) * 40, w, h: 32 }));
      G.spots.forEach(q => { if (G.drag?.i !== q.i) RK.chip(p, C, q, String(r.cands[q.i]), { on: q.z || s.tried.includes(q.i), col: q.z ? C.ok : val(r.P, r.cands[q.i]) === 0 && !VELO.on ? C.ok : C.coral, size: 12 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 20, y: G.drag.y - 16, w: 40, h: 32 }, String(r.cands[G.drag.i]), { on: true, size: 12 });
      RK.strip(p, C, G.fb, `$\\text{ceros: } ${s.zeros.map(i => r.cands[i]).join(',\\ ') || '\\varnothing'}$`, { kicker: 'Candidatos: divisores del último coeficiente', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const q = (G.spots || []).find(q => hitBox(q, x, y)); if (!q) return false; G.drag = { i: q.i, z: !!q.z, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const s = G.s;
      if (hitBox(G.tester, x, y)) { G.last = d.i; if (!s.tried.includes(d.i)) s.tried.push(d.i); if (d.z) s.zeros.splice(s.zeros.indexOf(d.i), 1); G.touch(); return; }
      if (hitBox(G.box, x, y) && !d.z) { s.zeros.push(d.i); G.touch(); return; }
      if (d.z && !hitBox(G.box, x, y)) { s.zeros.splice(s.zeros.indexOf(d.i), 1); G.touch(); }
    },
    demo(G) { const q = G.spots?.find(q => !q.z); return q ? { from: { x: q.x + q.w / 2, y: q.y + 16 }, to: { x: G.tester.x + G.tester.w / 2, y: G.tester.y + 35 }, text: 'Arrastra al probador', ty: G.cy + 90 } : null; },
    peek: G => ({ spots: G.spots, tester: G.tester, box: G.box }),
  });
  return Object.assign(game, { goods });
})();
;
//#archivo js/games/prohibidos.js
// Los valores prohibidos (Álgebra, alg-25a; spec 2026-11-18-algebra-revision): una fracción algebraica no existe donde su
// denominador vale cero. Se arrastran cruces a la recta, a los valores que anulan el denominador (factorizado o no). Hay
// que tachar todos los prohibidos y ninguno más: el dominio es lo que queda.
// params = { rounds: [{ tex, bad: [..] }] }   state = { rounds: [{ marks: [..] }] }   (enteros de −6 a 6)
GAMES['prohibidos'] = (() => {
  const L = { min: -6, max: 6 };
  let ok = (s, r) => [...s.marks].sort((a, b) => a - b).join() === [...r.bad].sort((a, b) => a - b).join();
  ok = velo(ok);
  const game = roundsGame({
    aspect: 0.95,
    init: () => ({ marks: [] }),
    ok,
    answered: s => s.marks.length > 0,
    solution: r => `x ≠ ${r.bad.join(', ')}`,
    prompt: r => `Tacha los valores prohibidos de $${r.tex}$`,
    foot: () => 'Arrastra cruces a la recta; arrástralas afuera para quitarlas',
    layout(G) { G.L = { x0: 24, x1: G.W - 24, y: G.H * 0.5, ...L }; G.src = { x: G.W / 2 - 22, y: G.L.y + 46, w: 44, h: 32 }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { marks: r.bad } : G.s, X = drawNumLine(p, C, G.L, { step: 1, every: 2 });
      G.X = X;
      s.marks.forEach(v => { const x = X(v), y = G.L.y - 24; p.stroke(C.bad); p.strokeWeight(3); p.line(x - 8, y - 8, x + 8, y + 8); p.line(x - 8, y + 8, x + 8, y - 8); });
      RK.chip(p, C, G.src, '✕', { on: true, col: C.bad, size: 16 });
      if (G.drag) { p.stroke(C.brand); p.strokeWeight(3); p.line(G.drag.x - 8, G.drag.y - 8, G.drag.x + 8, G.drag.y + 8); p.line(G.drag.x - 8, G.drag.y + 8, G.drag.x + 8, G.drag.y - 8); }
      RK.strip(p, C, G.fb, s.marks.length ? `$x \\ne ${[...s.marks].sort((a, b) => a - b).join(',\\ ')}$` : '$\\text{sin tachar}$', { kicker: 'Dominio: todos los reales menos estos', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) {
      if (hitBox(G.src, x, y)) { G.drag = { from: null, x, y }; return true; }
      const L = G.L, v = Math.round(L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min));
      if (Math.abs(y - (L.y - 24)) < 26 && G.s.marks.includes(v)) { G.drag = { from: v, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const L = G.L, v = Math.max(L.min, Math.min(L.max, Math.round(L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min)))), m = G.s.marks;
      if (d.from != null) m.splice(m.indexOf(d.from), 1);
      if (Math.abs(y - L.y) < 46 && !m.includes(v)) m.push(v);
      G.touch();
    },
    demo: G => ({ from: { x: G.src.x + 22, y: G.src.y + 16 }, to: { x: G.X([5, -5, 6].find(v => !G.r.bad.includes(v))), y: G.L.y - 20 }, text: 'Arrastra la cruz a la recta', ty: G.src.y + 50 }),
    peek: G => ({ L: G.L, src: G.src }),
  });
  return game;
})();
;
//#archivo js/games/evalua-racional.js
// Evalúa la fracción (Álgebra, alg-25a; spec 2026-11-18-algebra-revision): el valor de una fracción algebraica es el
// numerador entre el denominador. Se arrastra x y dos barras muestran el numerador y el denominador; abajo, el cociente
// (o «no existe» si el denominador es 0). Hay que encontrar el x donde la fracción vale la meta.
// params = { rounds: [{ n: [a, b], d: [c, e], target }] }   (f = (ax + b)/(cx + e))   state = { rounds: [{ x }] }   (de −6 a 6)
GAMES['evalua-racional'] = (() => {
  const N = (r, x) => r.n[0] * x + r.n[1], D = (r, x) => r.d[0] * x + r.d[1];
  let ok = (s, r) => D(r, s.x) !== 0 && N(r, s.x) === r.target * D(r, s.x);
  const answer = r => { for (let x = -6; x <= 6; x++) if (ok({ x }, r)) return { x }; return null; };
  const lin = ([a, b]) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: r => ({ x: -r.d[1] / r.d[0] }),
    ok,
    solution: r => `x = ${answer(r).x}`,
    prompt: r => `¿Para qué x vale ${r.target} la fracción $\\dfrac{${lin(r.n)}}{${lin(r.d)}}$?`,
    foot: () => 'Arrastra x; donde el denominador es 0 la fracción no existe',
    layout(G) { G.L = { x0: 24, x1: G.W - 24, y: G.H - 112, min: -6, max: 6 }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? answer(r).x : G.s.x, n = N(r, x), d = D(r, x);
      [[n, 'numerador', C.sky], [d, 'denominador', d === 0 ? C.bad : C.coral]].forEach(([v, t, col], i) => { const y = 112 + i * 40, cx = G.W / 2; p.noStroke(); p.fill(col); p.rect(cx, y, Math.max(-G.W / 2 + 30, Math.min(G.W / 2 - 30, v * 6)), 22, 3); TK.label(p, C, `${t}: ${v}`, cx, y + 32, C.mute, 10, 120); });
      TK.label(p, C, d === 0 ? 'no existe: divide entre 0' : `f(${x}) = ${+(n / d).toFixed(3)}`, G.W / 2, 210, d === 0 ? C.bad : ok({ x }, r) ? C.ok : C.ink, 16, G.W - 30);
      const X = drawNumLine(p, C, G.L, { step: 1, every: 2 }); RK.knob(p, C, X(x), G.L.y, C.brand); G.X = X;
      RK.strip(p, C, G.fb, d === 0 ? `$f(${x})\\ \\text{no existe}$` : `$f(${x}) = \\dfrac{${n}}{${d}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.L.y) > 34) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.x), y: G.L.y }, to: { x: G.X(G.s.x + 2), y: G.L.y }, text: 'Arrastra x', ty: G.L.y - 40 }),
    peek: G => ({ L: G.L }),
  });
  game.move = (G, x) => { const L = G.L, v = Math.max(L.min, Math.min(L.max, Math.round(L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min)))); if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/denominador-comun.js
// El denominador común (Álgebra, alg-25b; spec 2026-11-18-algebra-revision): el mínimo común denominador lleva cada
// factor de los denominadores, con la mayor potencia que aparece. Arriba están las dos fracciones con sus denominadores
// factorizados; abajo, fichas de factores. Se arrastran a la caja del común denominador las fichas justas.
// params = { rounds: [{ d1: [factores], d2: [factores], chips: [factores] }] }   state = { rounds: [{ box: [índices] }] }
GAMES['denominador-comun'] = (() => {
  const lcd = r => { const o = [...r.d1], rest = [...r.d2]; r.d1.forEach(f => { const i = rest.indexOf(f); if (i >= 0) rest.splice(i, 1); }); return [...o, ...rest]; };
  let ok = (s, r) => s.box.map(i => r.chips[i]).sort().join('|') === lcd(r).sort().join('|');
  const answer = r => { const used = new Set(); return { box: lcd(r).map(f => { const i = r.chips.findIndex((c, k) => c === f && !used.has(k)); used.add(i); return i; }) }; };
  // Producto de factores con potencias: ['x', 'x', 'x+1'] → x^{2}(x+1).
  const mul = fs => { const n = new Map(); fs.forEach(f => n.set(f, (n.get(f) || 0) + 1)); return [...n].map(([f, k]) => `${f.length > 2 ? `(${f})` : f}${k > 1 ? `^{${k}}` : ''}`).join(''); };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ box: [] }),
    ok,
    answered: s => s.box.length > 0,
    solution: r => mul(lcd(r)),
    prompt: r => `Común denominador de $\\dfrac{1}{${mul(r.d1)}}$ y $\\dfrac{1}{${mul(r.d2)}}$`,
    foot: () => 'Arrastra a la caja los factores justos',
    layout(G) { G.box = { x: 16, y: 112, w: G.W - 32, h: 64 }; G.cy = G.H * 0.56; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s;
      p.stroke(C.brand); p.strokeWeight(1.4); p.fill(RK.al(p, C.brand, 18)); p.rect(G.box.x, G.box.y, G.box.w, G.box.h, 12);
      TK.label(p, C, 'común denominador', G.box.x + 70, G.box.y - 10, C.mute, 10, 140);
      G.spots = [];
      s.box.forEach((i, j) => G.spots.push({ i, inBox: true, x: G.box.x + 8 + j * 66, y: G.box.y + 14, w: 60, h: 36 }));
      const free = r.chips.map((_, i) => i).filter(i => !s.box.includes(i));
      const fw = Math.min(60, (G.W - 24) / Math.max(1, free.length) - 6); free.forEach((i, j) => G.spots.push({ i, x: G.W / 2 - (free.length * (fw + 6) - 6) / 2 + j * (fw + 6), y: G.cy, w: fw, h: 36 }));
      G.spots.forEach(q => { if (G.drag?.i !== q.i) RK.chip(p, C, q, `$${r.chips[q.i]}$`, { on: q.inBox, col: C.mint, size: q.w < 56 ? 11 : 13 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 30, y: G.drag.y - 18, w: 60, h: 36 }, `$${r.chips[G.drag.i]}$`, { on: true, size: 13 });
      RK.strip(p, C, G.fb, s.box.length ? `$${mul(s.box.map(i => r.chips[i]))}$` : '$\\text{caja vacía}$', { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const q = (G.spots || []).find(q => hitBox(q, x, y)); if (!q) return false; G.drag = { i: q.i, inBox: !!q.inBox, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d) return;
      const inB = hitBox({ x: G.box.x - 8, y: G.box.y - 16, w: G.box.w + 16, h: G.box.h + 32 }, x, y), b = G.s.box;
      if (!d.inBox && inB && b.length < 4) { b.push(d.i); G.touch(); } else if (d.inBox && !inB) { b.splice(b.indexOf(d.i), 1); G.touch(); }
    },
    demo(G) { const q = G.spots?.find(q => !q.inBox); return q ? { from: { x: q.x + 30, y: q.y + 18 }, to: { x: G.box.x + 40, y: G.box.y + 32 }, text: 'Arrastra a la caja', ty: G.cy + 56 } : null; },
    peek: G => ({ spots: G.spots, box: G.box }),
  });
  return Object.assign(game, { lcd, answer, mul });
})();
;
//#archivo js/games/resta-fracciones.js
// El signo menos de la resta (Álgebra, alg-25b; spec 2026-11-18-algebra-revision): al restar una fracción, el menos afecta
// a TODO su numerador; la que se suma no cambia. Sobre el común denominador están A − (B) + (C); se arrastra el signo menos
// sobre los términos que deben cambiar de signo. Un término que ya cambió sale de su paréntesis con el signo nuevo.
// params = { rounds: [{ A: [términos], B: [términos], C?: [términos], den }] }   (términos con signo: '3x', '-2')
// state = { rounds: [{ flip: ['b0', 'c1', …] }] }
GAMES['resta-fracciones'] = (() => {
  let ok = (s, r) => s.flip.length === r.B.length && r.B.every((_, i) => s.flip.includes(`b${i}`));
  const neg = t => (t.startsWith('-') ? `+${t.slice(1)}` : `-${t.replace(/^\+/, '')}`);
  const join = ts => ts.map((t, i) => (i === 0 ? t.replace(/^\+/, '') : t.startsWith('-') ? ` - ${t.slice(1)}` : ` + ${t.replace(/^\+/, '')}`)).join('');
  const result = (r, s) => [...r.A, ...r.B.map((t, i) => (s.flip.includes(`b${i}`) ? neg(t) : t)), ...(r.C || []).map((t, i) => (s.flip.includes(`c${i}`) ? neg(t) : t))];
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ flip: [] }),
    ok,
    answered: s => s.flip.length > 0,
    solution: r => `(${join(result(r, { flip: r.B.map((_, i) => `b${i}`) }))}) / (${r.den})`,
    prompt: r => `Opera: $\\dfrac{${join(r.A)}}{${r.den}} - \\dfrac{${join(r.B)}}{${r.den}}${r.C ? ` + \\dfrac{${join(r.C)}}{${r.den}}` : ''}$`,
    foot: () => 'Arrastra el signo menos sobre los términos que cambian de signo',
    layout(G) { G.ty = 150; G.src = { x: 20, y: 214, w: 44, h: 36 }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { flip: r.B.map((_, i) => `b${i}`) } : G.s, Cs = r.C || [], n = r.A.length + r.B.length + Cs.length, w = Math.min(58, (G.W - 40 - 44 * (Cs.length ? 2 : 1)) / n - 4);
      let x = 16; G.bt = [];
      const put = (id, tex, col) => { const b = { id, x, y: G.ty, w, h: 36 }; if (id) G.bt.push(b); RK.chip(p, C, b, `$${tex}$`, { on: true, col, size: 12 }); x += w + 4; };
      r.A.forEach(t => put(null, t, C.sky));
      const group = (key, list, sign, col) => {
        list.forEach((t, i) => { if (s.flip.includes(`${key}${i}`)) put(`${key}${i}`, neg(t), C.mint); });
        const rest = list.map((_, i) => i).filter(i => !s.flip.includes(`${key}${i}`));
        if (!rest.length) return;
        TK.label(p, C, `${sign}(`, x + 9, G.ty + 18, C.ink, 15, 26); x += 22;
        rest.forEach(i => put(`${key}${i}`, list[i], col));
        TK.label(p, C, ')', x + 2, G.ty + 18, C.ink, 15, 16); x += 12;
      };
      group('b', r.B, '−', C.coral); group('c', Cs, '+', C.sky);
      TK.label(p, C, `sobre ${r.den}`, G.W / 2, G.ty + 54, C.mute, 11, 120);
      RK.chip(p, C, G.src, '−', { on: true, col: C.brand, size: 20 });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - 18, y: G.drag.y - 18, w: 36, h: 36 }, '−', { on: true, col: C.brand, size: 20 });
      RK.strip(p, C, G.fb, `$\\dfrac{${join(result(r, s))}}{${r.den}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (hitBox(G.src, x, y)) { G.drag = { x, y }; return true; } return false; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; const b = (G.bt || []).find(b => hitBox({ x: b.x - 3, y: b.y - 8, w: b.w + 6, h: b.h + 16 }, x, y)); if (b) { const f = G.s.flip, k = f.indexOf(b.id); if (k >= 0) f.splice(k, 1); else f.push(b.id); G.touch(); } },
    demo(G) { const b = G.bt?.[G.bt.length - 1]; return b ? { from: { x: G.src.x + 22, y: G.src.y + 18 }, to: { x: b.x + b.w / 2, y: b.y + 18 }, text: 'Arrastra el menos', ty: G.src.y + 54 } : null; },
    peek: G => ({ bt: G.bt, src: G.src }),
  });
  return game;
})();
;
//#archivo js/games/elimina-variable.js
// Eliminar una incógnita (Álgebra, alg-101; spec 2026-11-18-algebra-revision): si a una ecuación se le suma otra
// multiplicada por un número, la solución no cambia; con el número justo una incógnita desaparece. Se arrastra el
// multiplicador k de la segunda ecuación y abajo se ve la suma fila 1 + k · fila 2: barras para los coeficientes de x y de
// y. Cuando la barra de y se apaga, queda una ecuación con una sola incógnita y el juego la resuelve.
// params = { rounds: [{ e1: [a, b, c], e2: [a, b, c] }] }   state = { rounds: [{ k }] }   (k entero de −4 a 4)
GAMES['elimina-variable'] = (() => {
  const K = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const sum = (r, k) => r.e1.map((v, i) => v + k * r.e2[i]);
  let ok = (s, r) => sum(r, s.k)[1] === 0;
  const answer = r => ({ k: K.find(k => ok({ k }, r)) });
  const eq = ([a, b, c]) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ k: 0 }),
    ok,
    solution: r => { const k = answer(r).k, f = sum(r, k); return `k = ${k}: ${f[0]}x = ${f[2]}, x = ${f[2] / f[0]}`; },
    prompt: r => `Elimina la y: $${eq(r.e1)}$ y $${eq(r.e2)}$`,
    foot: () => 'Arrastra k: a la fila 1 se le suma k veces la fila 2',
    layout(G) { G.tY = G.H - 112; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, k = G.locked && !ok(G.s, r) ? answer(r).k : G.s.k, f = sum(r, k), cx = G.W / 2;
      TK.label(p, C, `fila 1: $${eq(r.e1)}$`, cx, 104, C.ink, 14, G.W - 30);
      TK.label(p, C, `fila 2: $${eq(r.e2)}$   × ${k}`, cx, 132, C.ink, 14, G.W - 30);
      [['x', f[0], C.sky], ['y', f[1], f[1] === 0 && !VELO.on ? C.ok : C.coral]].forEach(([n, v, col], i) => {
        const y = 176 + i * 44; TK.label(p, C, n, 26, y + 11, C.mute, 14, 24);
        p.stroke(C.line); p.strokeWeight(1); p.line(cx, y - 4, cx, y + 26);
        p.noStroke(); p.fill(col); p.rect(cx, y, Math.max(-cx + 50, Math.min(cx - 50, v * 12)), 22, 3);
        TK.label(p, C, String(v), v >= 0 ? cx - 18 : cx + 18, y + 11, C.ink, 12, 30);
      });
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, K.length, K.indexOf(k), i => String(K[i]));
      const t = f[1] === 0 && f[0] !== 0 ? `${f[0]}x = ${f[2]} \\Rightarrow x = ${RK.num(f[2] / f[0])}` : eq(f);
      RK.strip(p, C, G.fb, `$${t}$`, { kicker: 'Fila 1 + k · fila 2', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(4), y: G.tY }, to: { x: G.X([6, 2, 7].find(i => K[i] !== answer(G.r).k)), y: G.tY }, text: 'Arrastra k', ty: G.tY - 32 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = K[RK.pick(x, 30, G.W - 30, K.length)]; if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { answer, K });
})();
;
//#archivo js/games/dos-compras.js
// Dos recibos (Álgebra, alg-101; spec 2026-11-18-algebra-revision): un sistema de ecuaciones es un par de condiciones
// que se cumplen a la vez. Dos recibos de compras con los mismos artículos; se arrastran los precios de los dos artículos y
// cada recibo se arma como una barra de bloques (un bloque por artículo, de largo su precio) frente a su total. Los dos
// recibos deben cuadrar con los mismos precios.
// params = { rounds: [{ names: [a, b], e1: [n, m, total], e2: [n, m, total], max }] }   state = { rounds: [{ p: [pa, pb] }] }   (enteros de 1 a max)
GAMES['dos-compras'] = (() => {
  const tot = (e, p) => e[0] * p[0] + e[1] * p[1];
  const ok = (s, r) => tot(r.e1, s.p) === r.e1[2] && tot(r.e2, s.p) === r.e2[2];
  const answer = r => { for (let a = 1; a <= r.max; a++) for (let b = 1; b <= r.max; b++) if (ok({ p: [a, b] }, r)) return { p: [a, b] }; return null; };
  const game = roundsGame({
    aspect: 1.15,
    init: r => (ok({ p: [1, 1] }, r) ? { p: [2, 1] } : { p: [1, 1] }),
    ok,
    solution: r => { const a = answer(r).p; return `${r.names[0]}: ${a[0]} mil; ${r.names[1]}: ${a[1]} mil`; },
    prompt: r => `¿Cuánto vale un ${r.names[0]} y cuánto un ${r.names[1]}?`,
    foot: () => 'Arrastra los dos precios hasta que los dos recibos cuadren',
    layout(G) { G.tr = [0, 1].map(i => G.H - 150 + i * 44); G.fb = { x: 12, y: G.H - 64, w: G.W - 24, h: 42 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, maxT = Math.max(r.e1[2], r.e2[2], tot(r.e1, s.p), tot(r.e2, s.p)), u = (G.W - 70) / maxT, x0 = 20;
      [r.e1, r.e2].forEach((e, k) => {
        const y = 108 + k * 70; let x = x0;
        TK.label(p, C, `recibo ${k + 1}: ${e[0]} × ${r.names[0]} + ${e[1]} × ${r.names[1]} = ${e[2]} mil`, G.W / 2, y - 10, C.mute, 10, G.W - 30);
        [0, 1].forEach(j => { for (let n = 0; n < e[j]; n++) { p.stroke(C.bg); p.strokeWeight(1.5); p.fill(j ? C.coral : C.sky); p.rect(x, y, s.p[j] * u, 26, 4); x += s.p[j] * u; } });
        const tx = x0 + e[2] * u, good = tot(e, s.p) === e[2];
        p.stroke(good ? C.ok : C.ink); p.strokeWeight(2); p.drawingContext.setLineDash([4, 3]); p.line(tx, y - 6, tx, y + 32); p.drawingContext.setLineDash([]);
        TK.label(p, C, `${tot(e, s.p)} / ${e[2]}`, Math.min(G.W - 30, Math.max(tx, x) + 26), y + 13, good ? C.ok : C.ink, 11, 52);
      });
      G.X = [0, 1].map(j => { TK.label(p, C, r.names[j], 40, G.tr[j] - 16, j ? C.coral : C.sky, 11, 80); return RK.track(p, C, 30, G.W - 30, G.tr[j], r.max, s.p[j] - 1, i => (r.max <= 10 || i % 2 === 1 ? String(i + 1) : null), j ? C.coral : C.sky); });
      RK.strip(p, C, G.fb, `$${r.e1[0]}a + ${r.e1[1]}b = ${tot(r.e1, s.p)},\\ \\ ${r.e2[0]}a + ${r.e2[1]}b = ${tot(r.e2, s.p)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { const j = G.tr.findIndex(t => Math.abs(y - t) < 20); if (j < 0) return false; G.grab = j; game.move(G, x); return true; },
    drag(G, x) { if (G.grab < 0) return false; game.move(G, x); return true; },
    release(G) { G.grab = -1; },
    demo: G => ({ from: { x: G.X[0](G.s.p[0] - 1), y: G.tr[0] }, to: { x: G.X[0](G.s.p[0] + 1), y: G.tr[0] }, text: 'Arrastra un precio', ty: G.tr[1] + 26 }),
    peek: G => ({ tr: G.tr }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, G.r.max) + 1, j = G.grab; if (v !== G.s.p[j] || !G.touched[G.cur]) { G.s.p[j] = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/corte-parabola-recta.js
// La recta que corta la parábola (Álgebra, alg-102; spec 2026-11-18-algebra-revision): en un sistema no lineal los cortes
// son los x donde las dos expresiones de y coinciden: al igualarlas queda una cuadrática. La pendiente de la recta está
// fija; se arrastra su altura n hasta que pase por el corte marcado. Entonces aparece el otro corte y la cuadrática
// factorizada.
// params = { rounds: [{ a, m, x0 }] }   (parábola y = a·x², recta y = m·x + n)   state = { rounds: [{ n }] }   (entero de −8 a 12)
GAMES['corte-parabola-recta'] = (() => {
  const V = { x0: -5, x1: 5, y0: -8, y1: 14 };
  const need = r => r.a * r.x0 ** 2 - r.m * r.x0;
  let ok = (s, r) => s.n === need(r);
  const other = r => r.m / r.a - r.x0;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: r => ({ n: need(r) === 0 ? 2 : 0 }),
    ok,
    solution: r => `n = ${need(r)}: corta en x = ${r.x0} y x = ${RK.num(other(r))}`,
    prompt: r => `Sube o baja $y = ${r.m === 0 ? '' : `${r.m === 1 ? '' : r.m === -1 ? '-' : r.m}x + `}n$ hasta que corte a $y = ${r.a === 1 ? '' : r.a}x^2$ en $x = ${r.x0}$`,
    foot: () => 'Arrastra la recta arriba o abajo',
    layout(G) { G.b = { x: 16, y: 100, w: G.W - 32, h: G.H * 0.56 }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, M = G.M = RK.plane(p, C, G.b, V, { step: 1 });
      RK.curve(p, G.b, M, V, x => r.a * x * x, C.sky, 2.6);
      RK.curve(p, G.b, M, V, x => r.m * x + n, ok({ n }, r) ? C.ok : C.coral, 2.6);
      p.noFill(); p.stroke(C.brand); p.strokeWeight(2); p.drawingContext.setLineDash([4, 3]); p.line(M.X(r.x0), G.b.y, M.X(r.x0), G.b.y + G.b.h); p.drawingContext.setLineDash([]);
      // Cortes reales: raíces de a·x² − m·x − n = 0.
      const D = r.m * r.m + 4 * r.a * n;
      if (D >= 0) [(r.m + Math.sqrt(D)) / (2 * r.a), (r.m - Math.sqrt(D)) / (2 * r.a)].forEach(x => { if (x >= V.x0 && x <= V.x1) drawDot(p, C, M.X(x), M.Y(r.a * x * x), 11, ok({ n }, r) ? C.ok : C.ink); });
      RK.knob(p, C, M.X(V.x1 - 0.6), M.Y(r.m * (V.x1 - 0.6) + n), C.coral);
      const q = `${r.a === 1 ? '' : r.a}x^2${r.m === 0 ? '' : ` ${r.m < 0 ? '+' : '-'} ${Math.abs(r.m) === 1 ? '' : Math.abs(r.m)}x`}${n === 0 ? '' : ` ${n > 0 ? '-' : '+'} ${Math.abs(n)}`} = 0`;
      RK.strip(p, C, G.fb, ok({ n }, r) ? `$${q}:\\ x = ${r.x0},\\ x = ${RK.num(other(r))}$` : `$${q}$`, { kicker: 'Igualar las dos y y pasar todo a un lado', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; G.y0 = y; G.n0 = G.s.n; return true; },
    drag(G, x, y) { if (!G.grab) return false; const d = G.M.iY(y) - G.M.iY(G.y0), n = Math.max(-8, Math.min(12, Math.round(G.n0 + d))); if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(3), y: G.M.Y(G.s.n + 3 * G.r.m) }, to: { x: G.M.X(3), y: G.M.Y(G.s.n + 3 * G.r.m + 3) }, text: 'Arrastra la recta', ty: G.b.y + 16 }),
    peek: G => ({ b: G.b, M: G.M }),
  });
  return Object.assign(game, { need });
})();
;
//#archivo js/games/parciales-tapar.js
// Fracciones parciales, coeficiente a coeficiente (Álgebra, alg-102; spec 2026-11-18-algebra-revision): al juntar
// A/(x − p) + B/(x − q) el numerador queda A(x − q) + B(x − p). Se arrastran A y B; dos barras comparan el coeficiente de x
// y el número suelto con los del numerador que hay que obtener. Las dos deben coincidir a la vez: es un sistema.
// params = { rounds: [{ p, q, c, d }] }   (numerador c·x + d)   state = { rounds: [{ A, B }] }   (enteros de −6 a 6)
GAMES['parciales-tapar'] = (() => {
  const R = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];
  const num = (r, s) => [s.A + s.B, -s.A * r.q - s.B * r.p];
  let ok = (s, r) => { const [c, d] = num(r, s); return c === r.c && d === r.d; };
  const answer = r => { for (const A of R) for (const B of R) if (ok({ A, B }, r)) return { A, B }; return null; };
  const fac = v => `x ${v < 0 ? '+' : '-'} ${Math.abs(v)}`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ A: 0, B: 0 }),
    ok,
    solution: r => { const a = answer(r); return `A = ${a.A}, B = ${a.B}`; },
    prompt: r => `Parte $\\dfrac{${r.c === 1 ? '' : r.c}x ${r.d < 0 ? '-' : '+'} ${Math.abs(r.d)}}{(${fac(r.p)})(${fac(r.q)})}$ en $\\dfrac{A}{${fac(r.p)}} + \\dfrac{B}{${fac(r.q)}}$`,
    foot: () => 'Arrastra A y B hasta que las dos barras coincidan con su meta',
    layout(G) { G.tr = [G.H - 158, G.H - 116]; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, [c, d] = num(r, s), cx = G.W / 2, u = Math.min(9, (cx - 50) / 12);
      TK.label(p, C, `$A(${fac(r.q)}) + B(${fac(r.p)}) = ${c}x ${d < 0 ? '-' : '+'} ${Math.abs(d)}$`, cx, 104, C.ink, 14, G.W - 24);
      [['x', c, r.c], ['número', d, r.d]].forEach(([n, v, t], i) => {
        const y = 134 + i * 46;
        TK.label(p, C, n, 34, y + 11, C.mute, 11, 56);
        p.stroke(C.line); p.strokeWeight(1); p.line(cx, y - 6, cx, y + 28);
        p.noStroke(); p.fill(v === t && !VELO.on ? C.ok : C.sky); p.rect(cx, y, Math.max(-cx + 70, Math.min(cx - 30, v * u)), 22, 3);
        p.stroke(C.ink); p.strokeWeight(2); p.drawingContext.setLineDash([4, 3]); p.line(cx + t * u, y - 6, cx + t * u, y + 28); p.drawingContext.setLineDash([]);
      });
      G.X = ['A', 'B'].map((k, j) => { TK.label(p, C, `${k} = ${s[k]}`, 40, G.tr[j] - 16, C.ink, 11, 70); return RK.track(p, C, 30, G.W - 30, G.tr[j], R.length, R.indexOf(s[k]), i => (i % 3 === 0 ? String(R[i]) : null), j ? C.coral : C.sky); });
      RK.strip(p, C, G.fb, `$\\dfrac{${s.A}}{${fac(r.p)}} + \\dfrac{${s.B}}{${fac(r.q)}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const j = G.tr.findIndex(t => Math.abs(y - t) < 20); if (j < 0) return false; G.grab = j; game.move(G, x); return true; },
    drag(G, x) { if (G.grab < 0) return false; game.move(G, x); return true; },
    release(G) { G.grab = -1; },
    demo: G => ({ from: { x: G.X[0](6), y: G.tr[0] }, to: { x: G.X[0]([8, 4, 9].find(i => R[i] !== answer(G.r).A)), y: G.tr[0] }, text: 'Arrastra A', ty: G.tr[0] - 34 }),
    peek: G => ({ tr: G.tr }),
  });
  game.move = (G, x) => { const v = R[RK.pick(x, 30, G.W - 30, R.length)], k = G.grab ? 'B' : 'A'; if (v !== G.s[k] || !G.touched[G.cur]) { G.s[k] = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/ajusta-exponencial.js
// La curva por dos puntos (Álgebra, alg-71; spec 2026-11-18-algebra-revision): en y = a·bˣ, a es la altura en x = 0 y b el
// factor por el que se multiplica la altura en cada paso a la derecha. Se arrastran a y b y la curva cambia en vivo; hay
// que hacerla pasar por los dos puntos marcados.
// params = { rounds: [{ a, b, pts: [[x, y], [x, y]] }] }   state = { rounds: [{ a, bi }] }   (a de 1 a 6; b de la lista B)
GAMES['ajusta-exponencial'] = (() => {
  const B = [1 / 4, 1 / 3, 1 / 2, 2, 3, 4], BT = ['\\tfrac14', '\\tfrac13', '\\tfrac12', '2', '3', '4'];
  let ok = (s, r) => s.a === r.a && Math.abs(B[s.bi] - r.b) < 1e-9;
  const answer = r => ({ a: r.a, bi: B.findIndex(b => Math.abs(b - r.b) < 1e-9) });
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => (r.a === 1 && r.b === 2 ? { a: 2, bi: 3 } : { a: 1, bi: 3 }),
    ok,
    solution: r => { const s = answer(r); return `y = ${r.a}·${BT[s.bi].replace('\\tfrac', '').replace(/(\d)(\d)/, '$1/$2')}^x`; },
    prompt: () => 'Haz pasar $y = a \\cdot b^x$ por los dos puntos',
    foot: () => 'Arrastra a (la altura en x = 0) y b (el factor de cada paso)',
    layout(G) { G.b = { x: 16, y: 96, w: G.W - 32, h: G.H * 0.5 }; G.tr = [G.H - 146, G.H - 106]; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = -1; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, top = Math.max(...r.pts.map(q => q[1])) * 1.35, V = { x0: -3, x1: 3, y0: 0, y1: Math.ceil(top) };
      const M = RK.plane(p, C, G.b, V, { step: 1 });
      RK.curve(p, G.b, M, V, x => s.a * B[s.bi] ** x, ok(s, r) ? C.ok : C.sky, 2.6);
      r.pts.forEach(([x, y]) => { const hit = Math.abs(s.a * B[s.bi] ** x - y) < 1e-9; drawDot(p, C, M.X(x), M.Y(y), 13, hit && !VELO.on ? C.ok : VELO.on ? C.sky : C.coral); });
      G.X = [RK.track(p, C, 40, G.W - 30, G.tr[0], 6, s.a - 1, i => String(i + 1), C.sky), RK.track(p, C, 40, G.W - 30, G.tr[1], B.length, s.bi, i => `$${BT[i]}$`, C.coral)];
      TK.label(p, C, 'a', 20, G.tr[0], C.mute, 13, 20); TK.label(p, C, 'b', 20, G.tr[1], C.mute, 13, 20);
      RK.strip(p, C, G.fb, `$y = ${s.a} \\cdot \\left(${BT[s.bi]}\\right)^x$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const j = G.tr.findIndex(t => Math.abs(y - t) < 20); if (j < 0) return false; G.grab = j; game.move(G, x); return true; },
    drag(G, x) { if (G.grab < 0) return false; game.move(G, x); return true; },
    release(G) { G.grab = -1; },
    demo: G => ({ from: { x: G.X[0](G.s.a - 1), y: G.tr[0] }, to: { x: G.X[0](G.s.a + 1), y: G.tr[0] }, text: 'Arrastra a', ty: G.tr[0] - 30 }),
    peek: G => ({ tr: G.tr }),
  });
  game.move = (G, x) => { const j = G.grab; if (j === 0) { const a = RK.pick(x, 40, G.W - 30, 6) + 1; if (a !== G.s.a || !G.touched[G.cur]) { G.s.a = a; G.touch(); } } else { const bi = RK.pick(x, 40, G.W - 30, B.length); if (bi !== G.s.bi || !G.touched[G.cur]) { G.s.bi = bi; G.touch(); } } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/mitad-espejo.js
// La base menor que 1 (Álgebra, alg-71; spec 2026-11-18-algebra-revision): (1/b)ˣ = b^(−x): la curva de base 1/b es el
// reflejo de bˣ en el eje y, y decrece. Se ven las dos curvas; se arrastra x y se lee la altura de (1/b)ˣ. Hay que llegar
// a la altura pedida, que solo se alcanza con x negativo cuando es mayor que 1.
// params = { rounds: [{ b, target }] }   state = { rounds: [{ x }] }   (entero de −5 a 5)
GAMES['mitad-espejo'] = (() => {
  const g = (r, x) => (1 / r.b) ** x;
  let ok = (s, r) => Math.abs(g(r, s.x) - r.target) < 1e-9;
  const answer = r => { for (let x = -5; x <= 5; x++) if (ok({ x }, r)) return { x }; return null; };
  const fr = v => (v >= 1 || v === 0 ? RK.num(v) : `\\tfrac{1}{${RK.num(1 / v)}}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ x: 0 }),
    ok,
    solution: r => `x = ${answer(r).x}`,
    prompt: r => `¿Para qué x vale ${r.target >= 1 ? r.target : `1/${1 / r.target}`} la curva $y = \\left(\\tfrac{1}{${r.b}}\\right)^x$?`,
    foot: () => 'Arrastra x; la curva clara es su reflejo, la de base mayor que 1',
    layout(G) { G.b = { x: 16, y: 96, w: G.W - 32, h: G.H * 0.56 }; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? answer(r).x : G.s.x, V = { x0: -5, x1: 5, y0: 0, y1: Math.max(4, r.target * 1.3) }, M = G.M = RK.plane(p, C, G.b, V, { step: V.y1 > 20 ? 5 : 1 });
      RK.curve(p, G.b, M, V, t => r.b ** t, RK.al(p, C.mute, 160), 1.8);
      RK.curve(p, G.b, M, V, t => g(r, t), C.sky, 2.6);
      p.stroke(C.coral); p.strokeWeight(1.4); p.drawingContext.setLineDash([5, 4]); p.line(G.b.x, M.Y(r.target), G.b.x + G.b.w, M.Y(r.target)); p.drawingContext.setLineDash([]);
      const y = g(r, x); p.stroke(C.brand); p.strokeWeight(1.6); p.line(M.X(x), M.Y(0), M.X(x), M.Y(Math.min(V.y1, y)));
      if (y <= V.y1) drawDot(p, C, M.X(x), M.Y(y), 13, ok({ x }, r) ? C.ok : C.brand);
      RK.knob(p, C, M.X(x), M.Y(0), C.brand);
      RK.strip(p, C, G.fb, `$\\left(\\tfrac{1}{${r.b}}\\right)^{${x}} = ${r.b}^{${-x}} = ${fr(y)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.s.x), y: G.M.Y(0) }, to: { x: G.M.X([-2, 2, -1].map(d => G.s.x + d).find(v => v !== answer(G.r).x)), y: G.M.Y(0) }, text: 'Arrastra x', ty: G.b.y + 16 }),
    peek: G => ({ b: G.b, M: G.M }),
  });
  game.move = (G, x) => { const v = Math.max(-5, Math.min(5, Math.round(G.M.iX(x)))); if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/exponente-buscado.js
// El logaritmo es un exponente (Álgebra, alg-72; spec 2026-11-18-algebra-revision): log_b N es cuántas veces hay que
// multiplicar por b (o dividir, si es negativo) para llegar a N desde 1. Se arrastra el exponente n y se ve la cadena de
// factores b y el resultado; hay que llegar justo a N.
// params = { rounds: [{ b, N }] }   state = { rounds: [{ n }] }   (entero de −4 a 8)
GAMES['exponente-buscado'] = (() => {
  const R = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8];
  let ok = (s, r) => Math.abs(r.b ** s.n - r.N) < 1e-9 * Math.max(1, r.N);
  const answer = r => ({ n: R.find(n => ok({ n }, r)) });
  const nt = v => (v >= 1 ? RK.num(v) : `\\tfrac{1}{${RK.num(1 / v)}}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `log_${r.b} ${r.N} = ${answer(r).n}`,
    prompt: r => `Calcula $\\log_{${r.b}} ${nt(r.N)}$: ¿cuántas veces ${r.b}?`,
    foot: () => 'Arrastra el exponente; negativo es dividir',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? answer(r).n : G.s.n, k = Math.abs(n), w = Math.min(40, (G.W - 60) / Math.max(1, k) - 4), val = r.b ** n;
      TK.label(p, C, n === 0 ? 'ningún factor: queda 1' : n > 0 ? `1 multiplicado ${k} ${k === 1 ? 'vez' : 'veces'} por ${r.b}` : `1 dividido ${k} ${k === 1 ? 'vez' : 'veces'} entre ${r.b}`, G.W / 2, 108, C.mute, 12, G.W - 30);
      for (let i = 0; i < k; i++) RK.chip(p, C, { x: G.W / 2 - (k * (w + 4) - 4) / 2 + i * (w + 4), y: 128, w, h: 34 }, n > 0 ? `×${r.b}` : `÷${r.b}`, { on: true, col: n > 0 ? C.sky : C.coral, size: 11 });
      TK.label(p, C, `$= ${nt(val)}$`, G.W / 2, 196, ok({ n }, r) ? C.ok : C.ink, 20, G.W - 40);
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, R.length, R.indexOf(n), i => (i % 2 === 0 ? String(R[i]) : null));
      RK.strip(p, C, G.fb, `$${r.b}^{${n}} = ${nt(val)}$`, { kicker: ok({ n }, r) ? `Logaritmo: ${n}` : `Meta: ${r.N >= 1 ? r.N : `1/${1 / r.N}`}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(5), y: G.tY }, to: { x: G.X(7), y: G.tY }, text: 'Arrastra el exponente', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = R[RK.pick(x, 24, G.W - 24, R.length)]; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/expande-log.js
// Abrir un logaritmo (Álgebra, alg-72; spec 2026-11-18-algebra-revision): el logaritmo convierte productos en sumas,
// cocientes en restas y exponentes en factores. El logaritmo se abre en un término por cada factor; se arrastra a cada
// término su coeficiente desde la bandeja (lo que multiplica, con signo).
// params = { rounds: [{ tex, base, parts: [[letra, coef]], tray: [números] }] }   state = { rounds: [{ c: [índice | null] }] }
GAMES['expande-log'] = (() => {
  const lay = G => { const n = G.r.parts.length, w = Math.min(110, (G.W - 30) / n - 8); G.slots = G.r.parts.map((_, i) => ({ i, x: G.W / 2 - (n * (w + 8) - 8) / 2 + i * (w + 8), y: 120, w, h: 54 })); G.ty = G.H * 0.56; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; };
  let ok = (s, r) => r.parts.every((q, i) => s.c[i] != null && Math.abs(r.tray[s.c[i]] - q[1]) < 1e-9);
  const answer = r => ({ c: r.parts.map(q => r.tray.findIndex(v => Math.abs(v - q[1]) < 1e-9)) });
  const ct = v => (v === 0.5 ? '\\tfrac12' : v === -0.5 ? '-\\tfrac12' : String(v));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ c: r.parts.map(() => null) }),
    ok,
    answered: s => s.c.some(v => v != null),
    solution: r => r.parts.map(q => `${q[1]}·log ${q[0]}`).join(' + '),
    prompt: r => `Abre $${r.tex}$ en una suma de logaritmos`,
    foot: () => 'Arrastra a cada término lo que lo multiplica (con su signo)',
    layout: G => lay(G),
    enter(G) { G.drag = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, lg = r.base ? `\\log_{${r.base}}` : '\\log';
      G.slots.forEach((b, i) => { const v = s.c[i], good = v != null && Math.abs(r.tray[v] - r.parts[i][1]) < 1e-9; RK.chip(p, C, b, `$${v == null ? '\\square' : ct(r.tray[v])}\\cdot ${lg} ${r.parts[i][0]}$`, { on: v != null, col: v == null ? C.line : G.locked ? (good ? C.ok : C.bad) : C.sky, size: 13 }); });
      const n = r.tray.length, w = Math.min(46, (G.W - 20) / n - 5);
      G.cards = r.tray.map((v, i) => ({ i, x: G.W / 2 - (n * (w + 5) - 5) / 2 + i * (w + 5), y: G.ty, w, h: 36 }));
      G.cards.forEach(b => RK.chip(p, C, b, `$${ct(r.tray[b.i])}$`, { size: 12 }));
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 18, w, h: 36 }, `$${ct(r.tray[G.drag.i])}$`, { on: true, size: 12 });
      const sum = r.parts.map((q, i) => { const v = s.c[i] == null ? null : r.tray[s.c[i]]; return v == null ? `\\square\\,${lg} ${q[0]}` : `${v < 0 ? '-' : '+'} ${ct(Math.abs(v))}\\,${lg} ${q[0]}`; }).join(' ').replace(/^\+ /, '');
      RK.strip(p, C, G.fb, `$${sum}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const b = (G.cards || []).find(b => hitBox(b, x, y)); if (b) { G.drag = { i: b.i, x, y }; return true; }
      const sl = G.slots.find(b => hitBox(b, x, y)); if (sl && G.s.c[sl.i] != null) { G.s.c[sl.i] = null; G.touch(); return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; const sl = G.slots.find(b => hitBox({ x: b.x - 6, y: b.y - 12, w: b.w + 12, h: b.h + 24 }, x, y)); if (sl) { G.s.c[sl.i] = d.i; G.touch(); } },
    demo(G) { const b = G.cards?.[0], sl = G.slots[0]; return b ? { from: { x: b.x + b.w / 2, y: b.y + 18 }, to: { x: sl.x + 18, y: sl.y + 27 }, text: 'Arrastra el coeficiente', ty: G.ty + 56 } : null; },
    peek: G => ({ cards: G.cards, slots: G.slots }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/baja-con-log.js
// Bajar el exponente con logaritmos (Álgebra, alg-73; spec 2026-11-18-algebra-revision): si en bˣ = N no se pueden igualar
// las bases, se toma logaritmo a los dos lados y el exponente baja: x·log b = log N, una ecuación lineal. Arriba, la curva
// bˣ y la altura N; abajo, dos barras: x·log b (crece con x, como una recta) y log N (fija). Se arrastra x hasta el cruce de
// la curva, que es justo donde las dos barras miden lo mismo.
// params = { rounds: [{ b, N, max }] }   state = { rounds: [{ x }] }   (x de 0 a max, de centésima en centésima)
GAMES['baja-con-log'] = (() => {
  const sol = r => Math.log(r.N) / Math.log(r.b);
  let ok = (s, r) => Math.abs(s.x - sol(r)) <= 0.03 * Math.max(1, r.max / 6);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ x: 0 }),
    ok,
    solution: r => `x = log ${r.N} ÷ log ${r.b} ≈ ${sol(r).toFixed(2)}`,
    prompt: r => `Resuelve $${r.b}^x = ${r.N}$`,
    foot: () => 'Arrastra x hasta que las dos barras midan lo mismo',
    layout(G) { G.b = { x: 16, y: 96, w: G.W - 32, h: G.H * 0.4 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? sol(r) : G.s.x, V = { x0: 0, x1: r.max, y0: 0, y1: r.N * 1.6 }, M = G.M = RK.plane(p, C, G.b, V, { step: r.max > 8 ? 2 : 1 }), good = ok({ x }, r);
      RK.curve(p, G.b, M, V, t => r.b ** t, C.sky, 2.4);
      p.stroke(C.coral); p.strokeWeight(1.4); p.drawingContext.setLineDash([5, 4]); p.line(G.b.x, M.Y(r.N), G.b.x + G.b.w, M.Y(r.N)); p.drawingContext.setLineDash([]);
      p.stroke(C.brand); p.strokeWeight(1.4); p.line(M.X(x), G.b.y, M.X(x), G.b.y + G.b.h); RK.knob(p, C, M.X(x), G.b.y + G.b.h - 12, C.brand);
      const L = x * Math.log10(r.b), R2 = Math.log10(r.N), u = (G.W - 130) / (R2 * 1.4), y0 = G.b.y + G.b.h + 18;
      [[`x · log ${r.b}`, L, C.sky], [`log ${r.N}`, R2, C.coral]].forEach(([t, v, col], i) => { TK.label(p, C, t, 56, y0 + i * 28 + 9, C.mute, 10, 100); p.noStroke(); p.fill(good ? C.ok : col); p.rect(112, y0 + i * 28, Math.min(G.W - 130, v * u), 18, 3); TK.label(p, C, v.toFixed(3), Math.min(G.W - 30, 112 + v * u + 26), y0 + i * 28 + 9, C.ink, 9, 44); });
      RK.strip(p, C, G.fb, `$x = ${x.toFixed(2)}:\\ ${r.b}^{x} \\approx ${(r.b ** x).toFixed(2)}$`, { kicker: 'x·log b = log N', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.s.x), y: G.b.y + G.b.h - 12 }, to: { x: G.M.X(G.s.x + G.r.max * 0.15), y: G.b.y + G.b.h - 12 }, text: 'Arrastra x', ty: G.b.y + 16 }),
    peek: G => ({ b: G.b, M: G.M }),
  });
  game.move = (G, x) => { const v = Math.max(0, Math.min(G.r.max, Math.round(G.M.iX(x) * 100) / 100)); if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ x: Math.round(sol(r) * 100) / 100 }), sol });
})();
;
//#archivo js/games/sube-al-exponente.js
// Del logaritmo a la potencia (Álgebra, alg-73; spec 2026-11-18-algebra-revision): log_b(x + k) = c quiere decir
// x + k = bᶜ. Se ve la curva y = log_b(x + k), que solo existe a la derecha de x = −k (zona rayada), y la altura c; se
// arrastra x por el eje hasta que la curva alcance esa altura.
// params = { rounds: [{ b, k, c }] }   state = { rounds: [{ x }] }   (de −6 a 12, de media en media)
GAMES['sube-al-exponente'] = (() => {
  const V = { x0: -6, x1: 12, y0: -4, y1: 5 };
  const need = r => r.b ** r.c - r.k;
  let ok = (s, r) => Math.abs(s.x - need(r)) < 1e-9;
  const arg = r => (r.k === 0 ? 'x' : `x ${r.k < 0 ? '-' : '+'} ${Math.abs(r.k)}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ x: need(r) === 0 ? 1 : 0 }),
    ok,
    solution: r => `x + ${r.k} = ${r.b}^${r.c}: x = ${RK.num(need(r))}`,
    prompt: r => `Resuelve $\\log_{${r.b}}(${arg(r)}) = ${r.c}$`,
    foot: () => 'Arrastra x por el eje; en la zona rayada el logaritmo no existe',
    layout(G) { G.b = { x: 16, y: 96, w: G.W - 32, h: G.H * 0.56 }; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? need(r) : G.s.x, M = G.M = RK.plane(p, C, G.b, V, { step: 1 }), wall = M.X(-r.k);
      p.noStroke(); p.fill(RK.al(p, C.bad, 30)); p.rect(G.b.x, G.b.y, Math.max(0, wall - G.b.x), G.b.h);
      p.stroke(RK.al(p, C.bad, 120)); p.strokeWeight(1); for (let yy = G.b.y; yy < G.b.y + G.b.h; yy += 12) p.line(G.b.x, yy, Math.max(G.b.x, wall), yy + 0);
      RK.curve(p, G.b, M, V, t => (t + r.k > 0 ? Math.log(t + r.k) / Math.log(r.b) : NaN), C.sky, 2.6);
      p.stroke(C.coral); p.strokeWeight(1.4); p.drawingContext.setLineDash([5, 4]); p.line(G.b.x, M.Y(r.c), G.b.x + G.b.w, M.Y(r.c)); p.drawingContext.setLineDash([]);
      const a = x + r.k, y = a > 0 ? Math.log(a) / Math.log(r.b) : null;
      if (y != null && y >= V.y0 && y <= V.y1) { p.stroke(C.brand); p.strokeWeight(1.4); p.line(M.X(x), M.Y(0), M.X(x), M.Y(y)); drawDot(p, C, M.X(x), M.Y(y), 13, ok({ x }, r) ? C.ok : C.brand); }
      RK.knob(p, C, M.X(x), M.Y(0), C.brand);
      RK.strip(p, C, G.fb, a > 0 ? `$\\log_{${r.b}}(${RK.num(a)}) ${y != null && Math.abs(y - r.c) < 1e-9 ? '=' : '\\approx'} ${RK.num(Math.round(y * 100) / 100)}$` : `$${RK.num(a)} \\le 0:\\ \\text{no existe}$`, { kicker: `x = ${String(x).replace('-', '−')}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.s.x), y: G.M.Y(0) }, to: { x: G.M.X(G.s.x + 3), y: G.M.Y(0) }, text: 'Arrastra x', ty: G.b.y + 16 }),
    peek: G => ({ b: G.b, M: G.M }),
  });
  game.move = (G, x) => { const v = Math.max(V.x0, Math.min(V.x1, Math.round(G.M.iX(x) * 2) / 2)); if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/edades-barras.js
// Problemas de edades (Álgebra, alg-1; spec 2026-11-18-algebra-revision): una ecuación lineal traduce dos condiciones. Hoy la
// madre tiene k₁ veces la edad del hijo; dentro de L años tendrá k₂ veces la de él. Se arrastra la edad del hijo hoy; las
// barras de hoy y de dentro de L años se ajustan (las dos crecen lo mismo). Hay que cumplir las dos condiciones.
// params = { rounds: [{ k1, L, k2 }] }   state = { rounds: [{ s }] }   (edad del hijo de 1 a 20)
GAMES['edades-barras'] = (() => {
  const need = r => r.L * (r.k2 - 1) / (r.k1 - r.k2);
  const ok = (st, r) => st.s === need(r);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ s: 1 }),
    ok,
    solution: r => `hijo ${need(r)}, madre ${r.k1 * need(r)}`,
    prompt: r => `La madre tiene ${r.k1} veces la edad de su hijo. En ${r.L} años tendrá ${r.k2} veces su edad.`,
    foot: () => 'Arrastra la edad del hijo hoy',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, st = G.locked && !ok(G.s, r) ? { s: need(r) } : G.s, h = st.s, m = r.k1 * h, u = (G.W - 110) / (r.k1 * 20 + r.L);
      [['hoy', h, m], [`en ${r.L} años`, h + r.L, m + r.L]].forEach(([t, a, b], i) => {
        const y = 112 + i * 76; TK.label(p, C, t, 40, y + 22, C.mute, 10, 70);
        p.noStroke(); p.fill(C.sky); p.rect(84, y, a * u, 18, 3); TK.label(p, C, `hijo ${a}`, 84 + a * u + 32, y + 9, C.ink, 10, 60);
        p.fill(C.coral); p.rect(84, y + 24, b * u, 18, 3); TK.label(p, C, `madre ${b}`, Math.min(G.W - 34, 84 + b * u + 36), y + 33, C.ink, 10, 66);
      });
      const later = (m + r.L) === r.k2 * (h + r.L);
      TK.label(p, C, `en ${r.L} años: ${m + r.L} ${later ? '=' : '≠'} ${r.k2} × ${h + r.L}`, G.W / 2, Math.min(272, G.tY - 34), later ? C.ok : C.mute, 11, G.W - 30);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 20, h - 1, i => (i % 3 === 2 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$${r.k1}x + ${r.L} = ${r.k2}(x + ${r.L})$`, { kicker: `x = ${h}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X(1), y: G.tY }, text: 'Arrastra la edad', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 20) + 1; if (v !== G.s.s || !G.touched[G.cur]) { G.s.s = v; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/resta-corrida.js
// La resta corrida (Álgebra, suma de una progresión geométrica; lección alg-14d): el truco para sumar
// S = a + ar + ar² + … es multiplicar toda la suma por la razón: sale la misma lista corrida un lugar. Arriba está
// r·S y abajo S, cada término en la columna de su valor. Se tocan las columnas con dos números iguales para tacharlos:
// al restar sobreviven solo el último de arriba y el primero de abajo, y el juego termina la cuenta.
// params = { rounds: [{ a1, r, n }] }   state = { rounds: [{ cut: [bool por pareja] }] }
// Spec 2026-11-15-escalera-de-sigma.

GAMES['resta-corrida'] = (() => {
  const term = (r, k) => r.a1 * r.r ** k;
  const sumOf = r => (term(r, r.n) - r.a1) / (r.r - 1);

  const game = roundsGame({
    aspect: 1.1,
    init: r => ({ cut: Array(r.n - 1).fill(false) }),
    ok: s => s.cut.every(Boolean),
    solution: r => `${r.r}S − S = ${term(r, r.n)} − ${r.a1}, así que S = ${term(r, r.n) - r.a1} ÷ ${r.r - 1} = ${sumOf(r)}`,
    prompt: r => `S = ${[0, 1, 2].map(k => term(r, k)).join(' + ')} + … (${r.n} términos). Tacha las parejas iguales de ${r.r}S y S`,
    foot: (r, s) => (s.cut.every(Boolean) ? 'Solo quedan el último de arriba y el primero de abajo' : 'Al multiplicar por la razón, la lista se corre un lugar'),
    draw(G) {
      const { p, C, W, s, r } = G, cols = r.n + 1, cw = (W - 56) / cols, x0 = 50, yT = 122, yB = 172, done = s.cut.every(Boolean);
      G.cols = [];
      p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(14); p.textAlign(p.RIGHT, p.CENTER);
      p.text(`${r.r}S =`, x0 - 6, yT + 16); p.text('S =', x0 - 6, yB + 16);
      for (let c = 0; c < cols; c++) {
        const x = x0 + c * cw, pair = c >= 1 && c <= r.n - 1, dead = pair && s.cut[c - 1], v = term(r, c);
        G.cols.push({ x, y: yT - 4, w: cw, h: yB + 40 - yT, pair });
        const tile = (y, col) => {
          drawTile(p, C, { x: x + 2, y, w: cw - 4, h: 30 }, v, { fill: dead ? C.card : col, ink: dead ? C.mute : undefined, size: 14, r: 7, lift: dead ? 0 : 2 });
          if (dead) { p.stroke(C.bad); p.strokeWeight(2); p.line(x + 6, y + 26, x + cw - 6, y + 4); }
        };
        if (c >= 1) tile(yT, c === r.n ? C.sun : C.sky);         // r·S ocupa las columnas 1 … n
        if (c <= r.n - 1) tile(yB, c === 0 ? C.sun : C.mint);    // S ocupa las columnas 0 … n − 1
      }
      p.stroke(C.ink); p.strokeWeight(2); p.line(x0 - 34, yB + 44, W - 8, yB + 44);
      p.noStroke(); p.fill(done ? C.ink : C.mute); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
      const left = s.cut.filter(c => !c).length;
      fitText(p, done ? `${r.r}S − S = ${term(r, r.n)} − ${r.a1} = ${term(r, r.n) - r.a1}` : `Faltan ${left} ${left === 1 ? 'pareja' : 'parejas'} por tachar`, W / 2, yB + 66, W - 20, 16);
      if (done) {
        if (r.r - 1 > 1) { p.fill(C.ink); fitText(p, `${r.r - 1}S = ${term(r, r.n) - r.a1}`, W / 2, yB + 92, W - 20, 16); }
        p.fill(C.N); fitText(p, `S = ${sumOf(r)}`, W / 2, yB + 120, W - 20, 20);
      }
    },
    press(G, x, y) {
      const c = (G.cols || []).findIndex(b => hitBox(b, x, y));
      if (c < 0) return false;
      if (G.cols[c].pair) { G.s.cut[c - 1] = !G.s.cut[c - 1]; G.touch(); }
      return true;
    },
    peek: G => ({ cols: G.cols }),
  });
  return { ...game, term, sumOf };
})();
;
//#archivo js/games/parte-sigma.js
// Parte la sigma (Álgebra, propiedades de la sumatoria; lección alg-15): la suma Σ (c·k + d) se dibuja columna por
// columna: en la columna k hay c·k piezas azules y d piezas amarillas. Las azules de todas las columnas son c veces
// Σk; las amarillas se repiten una vez por cada k, así que suman d·n (y no d: esa es la trampa). Se escribe la suma
// como «a · Σk + b» eligiendo a y b con − y +.
// params = { rounds: [{ c, d, hi }] }   (k va de 1 a hi)   state = { rounds: [{ a, b }] }
// Spec 2026-11-15-escalera-de-sigma.

GAMES['parte-sigma'] = (() => {
  const termTxt = r => (r.c === 0 ? `${r.d}` : `${r.c === 1 ? '' : r.c}k${r.d ? ` + ${r.d}` : ''}`);
  const gauss = n => (n * (n + 1)) / 2;
  const totalOf = r => r.c * gauss(r.hi) + r.d * r.hi;

  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ a: 0, b: 0 }),
    ok: (s, r) => s.a === r.c && s.b === r.d * r.hi,
    solution: r => `Σ (${termTxt(r)}) = ${r.c}·Σk + ${r.d * r.hi} = ${r.c}·${gauss(r.hi)} + ${r.d * r.hi} = ${totalOf(r)}`,
    prompt: r => `Σ (${termTxt(r)}), con k de 1 a ${r.hi}: sepárala en azules y amarillas`,
    foot: () => 'Las amarillas se repiten una vez por cada valor de k',
    layout(G) { const w = (G.W - 36) / 2; G.box = [{ x: 12, y: G.H - 64, w, h: 32 }, { x: 24 + w, y: G.H - 64, w, h: 32 }]; },
    draw(G) {
      const { p, C, W, H, s, r } = G, n = r.hi, base = H - 150, top = 100, tall = r.c * n + r.d, u = Math.min(16, (base - top) / tall), cw = Math.min(46, (W - 40) / n), x0 = W / 2 - (n * cw) / 2;
      for (let k = 1; k <= n; k++) {
        const x = x0 + (k - 1) * cw + 4, w = cw - 8;
        for (let i = 0; i < r.c * k; i++) { p.noStroke(); p.fill(C.sky); p.rect(x, base - (i + 1) * u + 1, w, u - 2, 3); }
        for (let i = 0; i < r.d; i++) { p.noStroke(); p.fill(C.sun); p.rect(x, base - (r.c * k + i + 1) * u + 1, w, u - 2, 3); }
        p.noStroke(); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(11); p.textAlign(p.CENTER, p.CENTER); p.text(`k = ${k}`, x + w / 2, base + 12);
      }
      p.stroke(C.ink); p.strokeWeight(2); p.line(x0 - 6, base, x0 + n * cw + 6, base);
      p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
      fitText(p, `Σ (${termTxt(r)}) = ${s.a} · Σk + ${s.b} = ${s.a} · ${gauss(n)} + ${s.b} = ${s.a * gauss(n) + s.b}`, W / 2, base + 38, W - 20, 15);
      drawStepper(p, C, G.box[0], s.a, 'veces Σk (azules)', C.sky);
      drawStepper(p, C, G.box[1], s.b, 'amarillas en total', C.N);
    },
    press(G, x, y) {
      const a = stepHit(G.box[0], x, y), b = stepHit(G.box[1], x, y);
      if (!a && !b) return false;
      G.s.a = Math.max(0, Math.min(9, G.s.a + a)); G.s.b = Math.max(0, Math.min(60, G.s.b + b)); G.touch();
      return true;
    },
    peek: G => ({ box: G.box, want: [G.r.c, G.r.d * G.r.hi] }),
  });
  return { ...game, termTxt, totalOf };
})();
;
//#archivo js/games/combina-vectores.js
// Combina vectores (geometría vectorial, combinaciones lineales): dos vectores u y v y una estrella.
// Con las perillas de a y b se arma el camino a·u (desde el origen) seguido de b·v; la meta es que la
// punta llegue exactamente a la estrella. Sirve para la vista por columnas de un sistema 2×2, para las
// coordenadas de un punto en otra base y para ubicar puntos de una recta.
// params = { rounds: [{ u, v, target, step, names: ['u', 'v'] }] }   state = { ab: [[a, b]] }

GAMES['combina-vectores'] = (() => {
  const RANGE = 6, LIM = 6;
  const n = v => String(+(+v).toFixed(3)).replace('-', '−');
  let hits = (ab, r) => !!ab && [0, 1].every(c => Math.abs(ab[0] * r.u[c] + ab[1] * r.v[c] - r.target[c]) < 1e-9);
  function coefs(r) {
    const d = r.u[0] * r.v[1] - r.u[1] * r.v[0];
    return [(r.target[0] * r.v[1] - r.target[1] * r.v[0]) / d, (r.u[0] * r.target[1] - r.u[1] * r.target[0]) / d].map(x => Math.round(x * 1e9) / 1e9 || 0);
  }

  hits = velo(hits);
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => hits(state.ab[i], r));
    return { ok, solution: params.rounds.map(r => { const [a, b] = coefs(r); return `a = ${n(a)}, b = ${n(b)}`; }).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const ab = params.rounds.map(() => [0, 0]), touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], view = null, knobs = [];

    function layout() {
      tabs = roundTabs(params.rounds.length, W);
      const side = Math.min(W - 24, H - 171);
      view = planeView({ x: (W - side) / 2, y: 92, w: side, h: side }, [-RANGE, RANGE], [-RANGE, RANGE]);
      const y0 = view.box.y + side + 22, step = params.rounds[cur].step || 1;
      knobs = [0, 1].map(i => ({ i, rail: practiceTrack(76, W - 55, y0 + i * 36, -LIM, LIM, step) }));
    }

    let drag = null;
    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); W = size.w; H = size.h; layout(); };
      p.onResize = () => { W = size.w; H = size.h; layout(); };

      function arrow(x0, y0, x1, y1, col, w = 3) {
        const X0 = view.X(x0), Y0 = view.Y(y0), X1 = view.X(x1), Y1 = view.Y(y1), ang = Math.atan2(Y1 - Y0, X1 - X0), L = Math.hypot(X1 - X0, Y1 - Y0);
        if (L < 2) return;
        p.stroke(col); p.strokeWeight(w); p.line(X0, Y0, X1 - Math.cos(ang) * 6, Y1 - Math.sin(ang) * 6);
        p.noStroke(); p.fill(col); p.triangle(X1, Y1, X1 - 12 * Math.cos(ang - 0.4), Y1 - 12 * Math.sin(ang - 0.4), X1 - 12 * Math.cos(ang + 0.4), Y1 - 12 * Math.sin(ang + 0.4));
      }

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], [a, b] = ab[cur], ok = hits(ab[cur], r), nm = r.names || ['u', 'v'];
        drawTabs(p, C, tabs, cur, i => (locked ? (hits(ab[i], params.rounds[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line));
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.fill(C.Z);
        fitText(p, `${nm[0]} = (${n(r.u[0])}, ${n(r.u[1])})   ${nm[1]} = (${n(r.v[0])}, ${n(r.v[1])})`, W / 2, 52, W - 24, 14);
        p.fill(ok ? C.ok : C.ink); fitText(p, `${n(a)}·${nm[0]} + ${n(b)}·${nm[1]} = (${n(a * r.u[0] + b * r.v[0])}, ${n(a * r.u[1] + b * r.v[1])})`, W / 2, 74, W - 24, 16);
        drawPlane(p, C, view);
        // Estrella.
        const sx = view.X(r.target[0]), sy = view.Y(r.target[1]);
        p.stroke(C.ink); p.strokeWeight(1); p.fill(ok ? C.ok : C.N); p.beginShape();
        for (let k = 0; k < 10; k++) { const rr = k % 2 ? 5 : 12, t = -Math.PI / 2 + k * Math.PI / 5; p.vertex(sx + rr * Math.cos(t), sy + rr * Math.sin(t)); }
        p.endShape(p.CLOSE);
        // Vectores base (tenues) y camino.
        p.drawingContext.globalAlpha = 0.35; arrow(0, 0, r.u[0], r.u[1], C.Z, 2); arrow(0, 0, r.v[0], r.v[1], C.I, 2); p.drawingContext.globalAlpha = 1;
        const mx = a * r.u[0], my = a * r.u[1], ex = mx + b * r.v[0], ey = my + b * r.v[1];
        const ctx = p.drawingContext; ctx.save(); ctx.beginPath(); ctx.rect(view.box.x, view.box.y, view.box.w, view.box.h); ctx.clip();
        arrow(0, 0, mx, my, C.Z); arrow(mx, my, ex, ey, C.I);
        ctx.restore(); p.fill(C.bg); p.stroke(C.bg); // p5 guarda el último color: lo resincroniza tras el recorte
        p.noStroke(); p.fill(ok ? C.ok : C.ink); p.circle(view.X(ex), view.Y(ey), 8);
        if (locked && !ok) { const [A, B] = coefs(r); p.fill(C.ok); p.textSize(13); p.text(`era a = ${n(A)}, b = ${n(B)}`, W / 2, view.box.y + view.box.h - 14); }
        knobs.forEach(k => drawPracticeTrack(p, C, k.rail, ab[cur][k.i], (k.i ? 'b · ' : 'a · ') + nm[k.i], n(ab[cur][k.i]), k.i ? C.I : C.Z, drag === k));
      };

      const move = x => {
        const next = drag.rail.value(x);
        if (!touched[cur] || ab[cur][drag.i] !== next) {
          ab[cur][drag.i] = next; touched[cur] = true; api.sfx?.tap?.(); api.ready(touched.every(Boolean));
        }
      };
      p.mousePressed = () => {
        if (!inCanvas(p)) return;
        const tb = tabs.findIndex(t => hitBox(t, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; drag = null; layout(); api.sfx?.tap?.(); return false; }
        if (locked) return;
        drag = knobs.find(k => k.rail.hit(p.mouseX, p.mouseY));
        if (drag) { move(p.mouseX); return false; }
      };
      p.mouseDragged = () => { if (drag && !locked) { move(p.mouseX); return false; } };
      p.mouseReleased = () => { drag = null; };
    }, 1.38, () => {
      if (locked || !knobs.length) return null;
      return knobs[0].rail.gesture(ab[cur][0]);
    });

    return {
      loaded: m.ready,
      getState: () => ({ ab: ab.map(x => x.slice()) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
      demo: m.demo,
    };
  }

  return { grade, create, coefs, LIM, demo: true };
})();
;
//#archivo js/games/bloques-area.js
// Bloques de área (Álgebra, productos notables y factorización; mundo Taller de los Bloques; spec 2026-11-19-mundos-altos):
// un producto (x + a)(x + b) es el área de un rectángulo de lados x + a y x + b, armado con un cuadrado x², barras de
// x por 1 y cuadritos de 1 por 1. El juego dibuja el rectángulo; el estudiante mueve los números con − y +.
//   mode 'factor': se da x² + s·x + p y se eligen a y b; el rectángulo cambia en vivo y cuenta sus barras y cuadritos.
//                  Gana cuando tiene justo s barras y p cuadritos (dos números que sumen s y multipliquen p).
//   mode 'expand': se da (x + a)(x + b) ya dibujado, sin contar; se dice cuántas barras x y cuántos cuadritos tiene.
// params = { rounds: [{ mode, a, b }] }   state = { rounds: [{ u, v }] }   (u, v: los dos números que se eligen)

GAMES['bloques-area'] = (() => {
  const M = t => (typeof mathStep === 'function' ? `$${plainToTex(t)}$` : t);
  const poly = (s, p) => `x² ${s < 0 ? '−' : '+'} ${Math.abs(s)}x ${p < 0 ? '−' : '+'} ${Math.abs(p)}`;
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ u: 0, v: 0 }),
    ok: (s, r) => (r.mode === 'factor' ? s.u + s.v === r.a + r.b && s.u * s.v === r.a * r.b : s.u === r.a + r.b && s.v === r.a * r.b),
    answered: s => s.u > 0 || s.v > 0,
    solution: r => `$(x + ${r.a})(x + ${r.b}) = x^2 + ${r.a + r.b}x + ${r.a * r.b}$`,
    prompt: r => (r.mode === 'factor' ? `Arma el rectángulo de área ${M(poly(r.a + r.b, r.a * r.b))}` : `Cuenta las piezas de ${M(`(x + ${r.a})(x + ${r.b})`)}`),
    foot: r => (r.mode === 'factor' ? 'Dos números que sumados den las barras y multiplicados den los cuadritos' : 'Las barras son a + b; los cuadritos llenan la esquina: a por b'),
    layout(G) { const w = (G.W - 36) / 2; G.box = [{ x: 12, y: G.H - 64, w, h: 32 }, { x: 24 + w, y: G.H - 64, w, h: 32 }]; },
    draw(G) {
      const { p, C, W, H, s, r } = G, fac = r.mode === 'factor', a = fac ? s.u : r.a, b = fac ? s.v : r.b;
      const top = 96, room = H - 64 - 44 - top, k = Math.min(15, (Math.min(W - 60, room) - 0) / (6 + Math.max(a, b, 4))), X = 6 * k, x0 = W / 2 - (X + a * k) / 2, y0 = top + (room - (X + b * k)) / 2;
      const cell = (x, y, w, h, col) => { p.noStroke(); p.fill(col); p.rect(x + 1, y + 1, w - 2, h - 2, 3); };
      cell(x0, y0, X, X, C.sky);
      for (let i = 0; i < a; i++) cell(x0 + X + i * k, y0, k, X, C.mint);
      for (let j = 0; j < b; j++) cell(x0, y0 + X + j * k, X, k, C.mint);
      for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) cell(x0 + X + i * k, y0 + X + j * k, k, k, C.sun);   // sol, no coral: en el kit y en los videos el coral es «negativo»
      p.noStroke(); p.fill(inkOn(C.sky, C.ink)); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); fitText(p, '$x^2$', x0 + X / 2, y0 + X / 2, X - 8, 18);
      p.fill(C.mute); p.textSize(12);
      fitText(p, fac || G.locked ? M(`x + ${a}`) : M('x + a'), x0 + (X + a * k) / 2, y0 - 12, W - 40, 13);
      // Lo que el juego cuenta (en «expand» solo al comprobar: contar es el ejercicio).
      const bars = a + b, units = a * b;
      p.fill(C.ink); p.textStyle(p.BOLD);
      fitText(p, fac ? `${bars} ${bars === 1 ? 'barra' : 'barras'} x · ${units} ${units === 1 ? 'cuadrito' : 'cuadritos'}` : G.locked ? `${bars} barras x · ${units} cuadritos` : `tu respuesta: ${M(poly(s.u, s.v))}`, W / 2, H - 64 - 30, W - 24, 14);
      drawStepper(p, C, G.box[0], s.u, fac ? 'a' : 'barras x', C.Q);
      drawStepper(p, C, G.box[1], s.v, fac ? 'b' : 'cuadritos', fac ? C.Q : C.N);
    },
    press(G, x, y) {
      const d0 = stepHit(G.box[0], x, y), d1 = stepHit(G.box[1], x, y), fac = G.r.mode === 'factor';
      if (!d0 && !d1) return false;
      G.s.u = Math.max(0, Math.min(fac ? 9 : 18, G.s.u + d0)); G.s.v = Math.max(0, Math.min(fac ? 9 : 81, G.s.v + d1)); G.touch();
      return true;
    },
    peek: G => ({ box: G.box, want: G.r.mode === 'factor' ? [G.r.a, G.r.b] : [G.r.a + G.r.b, G.r.a * G.r.b] }),
  });
  return { ...game, poly };
})();
;
//#archivo js/games/division-sintetica.js
// La división sintética (Álgebra, teorema del residuo y del factor; mundo Cordillera Cúbica; spec 2026-11-19-mundos-altos):
// arriba van los coeficientes de P(x). Se elige el número r con − y + y, al tocar «Dividir», el juego hace la división
// entre (x − r) paso a paso: baja el primero, multiplica por r, suma, y así hasta el final. El último número es el
// residuo, que es P(r).
//   goal 'zero':  hallar un r que deje residuo 0 (entonces x − r es factor y r es una raíz). Vale cualquier raíz.
//   goal 'value': hallar el r cuyo residuo es `value`.
// Hay pocas divisiones por ronda (4 por defecto): no alcanza para probar todos los números, así que hay que pensar
// cuáles valen la pena: los divisores del término independiente y, sobre todo, el SIGNO de los residuos ya vistos (si
// P(1) es negativo y P(3) positivo, entre los dos hay una raíz). Las divisiones hechas quedan anotadas. La respuesta es
// el r que queda elegido al comprobar, se haya dividido con él o no (spec 2026-11-21-dinamicos-mundos-altos).
// params = { rounds: [{ coef: [a_n, …, a_0], goal, value?, min?, max?, probes? }] }   state = { rounds: [{ r, tried: [r…] }] }

GAMES['division-sintetica'] = (() => {
  // Fila de abajo de la división sintética de coef entre (x − r).
  const rowOf = (coef, r) => { const out = []; coef.forEach((c, i) => out.push(i ? c + out[i - 1] * r : c)); return out; };
  const remOf = (coef, r) => rowOf(coef, r)[coef.length - 1];
  const polyTex = coef => {
    const n = coef.length - 1;
    return coef.map((c, i) => {
      if (!c) return '';
      const e = n - i, a = Math.abs(c), v = e === 0 ? `${a}` : `${a === 1 ? '' : a}x${e > 1 ? `^{${e}}` : ''}`;
      return `${i === 0 ? (c < 0 ? '-' : '') : c < 0 ? ' - ' : ' + '}${v}`;
    }).join('');
  };
  const want = r => (r.goal === 'zero' ? 0 : r.value);
  const maxOf = r => r.probes ?? 4;
  const rootsOf = r => { const o = []; for (let v = r.min ?? -6; v <= (r.max ?? 6); v++) if (remOf(r.coef, v) === want(r)) o.push(v); return o; };
  const divisor = v => (v === 0 ? 'x' : `x ${v < 0 ? '+' : '-'} ${Math.abs(v)}`);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ r: 0, tried: [] }),
    ok: (s, r) => (s.tried?.length || s.moved) && remOf(r.coef, s.r) === want(r),
    answered: s => s.tried.length > 0,
    solution: r => { const v = rootsOf(r)[0]; return `$P(${v}) = ${remOf(r.coef, v)}$: divide entre $${divisor(v)}$`; },
    prompt: r => `$P(x) = ${polyTex(r.coef)}$`,
    foot: (r, s) => (s.tried.length >= maxOf(r) ? 'Ya no quedan divisiones: deja elegido el r que crees correcto' : r.goal === 'zero' ? 'Pocas divisiones: fíjate en el signo de cada residuo' : `Busca el r que deja residuo ${negTxt(r.value)}: mira si te pasas o te falta`),
    layout(G) { G.box = { x: 12, y: G.H - 66, w: 150, h: 32 }; G.btn = { x: G.W - 12 - 132, y: G.H - 68, w: 132, h: 36 }; },
    draw(G) {
      const { p, C, W, s, r } = G, n = r.coef.length, seen = G.locked || s.tried.includes(s.r), row = rowOf(r.coef, s.r), cw = Math.min(54, (W - 76) / n), x0 = W / 2 - (n * cw) / 2 + 22, y0 = 108, rh = 40, left = maxOf(r) - s.tried.length;
      const num = (v, x, y, col) => { p.noStroke(); p.fill(col); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); fitText(p, seen || col === C.ink ? negTxt(v) : '?', x, y, cw - 6, 17); };
      // El número r, en su casilla de la izquierda.
      drawTile(p, C, { x: x0 - 50, y: y0 + rh - 16, w: 38, h: 32 }, negTxt(s.r), { fill: C.sky, size: 16, r: 8, lift: 2 });
      p.stroke(C.ink); p.strokeWeight(2); p.line(x0 - 6, y0 - 16, x0 - 6, y0 + 2 * rh + 14); p.line(x0 - 6, y0 + 2 * rh - 22, x0 + n * cw, y0 + 2 * rh - 22);
      for (let i = 0; i < n; i++) {
        const x = x0 + i * cw + cw / 2, last = i === n - 1, good = row[i] === want(r);
        num(r.coef[i], x, y0, C.ink);
        if (i) num(row[i - 1] * s.r, x, y0 + rh, C.mute);
        if (last) { p.fill(G.locked ? (good ? C.ok : C.bad) : C.card); p.stroke(G.locked ? (good ? C.ok : C.bad) : C.N); p.strokeWeight(2); p.rect(x - cw / 2 + 4, y0 + 2 * rh - 16, cw - 8, 32, 8); }
        num(row[i], x, y0 + 2 * rh, last ? (G.locked ? inkOn(good ? C.ok : C.bad, C.ink) : C.N) : C.Z);
      }
      p.noStroke(); p.textAlign(p.CENTER, p.CENTER);
      p.fill(C.ink); p.textStyle(p.BOLD);
      fitText(p, seen ? `$P(${s.r}) = ${row[n - 1]}$  ·  residuo al dividir entre $${divisor(s.r)}$` : `Toca «Dividir» para dividir entre $${divisor(s.r)}$`, W / 2, y0 + 3 * rh - 2, W - 20, 14);
      // Lo que ya se dividió, en orden de r: ahí se ve dónde cambia el signo del residuo.
      const hist = [...s.tried].sort((a, b) => a - b).map(v => `P(${negTxt(v)}) = ${negTxt(remOf(r.coef, v))}`).join('   ');
      p.fill(C.mute); p.textStyle(p.BOLD); fitText(p, hist || 'Aquí quedan anotadas tus divisiones', W / 2, y0 + 3 * rh + 22, W - 20, 12);
      drawStepper(p, C, G.box, negTxt(s.r), 'r', C.Z);
      if (!G.locked) {
        const can = left > 0 && !s.tried.includes(s.r);
        drawTile(p, C, G.btn, left > 0 ? `Dividir (${left})` : 'Sin divisiones', { fill: can ? C.coral : C.line, ink: can ? undefined : C.mute, size: 14, r: 12 });
      }
    },
    press(G, x, y) {
      const s = G.s, r = G.r, d = stepHit(G.box, x, y);
      if (d) { s.r = Math.max(r.min ?? -6, Math.min(r.max ?? 6, s.r + d)); G.touch(); return true; }
      if (hitBox(G.btn, x, y)) { if (s.tried.length < maxOf(r) && !s.tried.includes(s.r)) { s.tried.push(s.r); G.touch(); } return true; }
      return false;
    },
    peek: G => ({ box: G.box, btn: G.btn, want: rootsOf(G.r)[0], left: maxOf(G.r) - G.s.tried.length, rem: remOf(G.r.coef, G.s.r) }),
  });
  return { ...game, rowOf, remOf, polyTex, rootsOf, maxOf };
})();
;
//#archivo js/games/cancela-factores.js
// Cancela factores (Álgebra, simplificar expresiones racionales; mundo Río de Asíntotas; spec 2026-11-19-mundos-altos):
// una fracción con fichas arriba y abajo de la raya. Si las fichas están MULTIPLICANDO (factores), una de arriba se
// cancela con una igual de abajo: se puede arrastrar desde arriba. Si están SUMANDO (términos), nada se cancela: esa es la
// trampa de siempre, (x + 2)/x no es 2. Cuando ya no queda nada por cancelar se toca «Listo».
// Lo cancelado sigue contando para el dominio: el juego lo recuerda al comprobar.
// params = { rounds: [{ top: [etiquetas], bottom: [etiquetas], sumTop?: true, sumBottom?: true }] }
// state = { rounds: [{ pairs: [[i, j]], done }] }

GAMES['cancela-factores'] = (() => {
  const M = t => (typeof mathStep === 'function' ? `$${plainToTex(t)}$` : t);
  // Parejas que se pueden cancelar: solo entre factores (nunca si un piso es una suma).
  function bestPairs(r) {
    if (r.sumTop || r.sumBottom) return 0;
    const left = [...r.bottom]; let n = 0;
    for (const t of r.top) { const k = left.indexOf(t); if (k >= 0) { left.splice(k, 1); n++; } }
    return n;
  }
  const valid = (s, r) => (s.pairs || []).every(([i, j]) => !r.sumTop && !r.sumBottom && r.top[i] === r.bottom[j]);
  const restOf = (list, used, sum) => { const k = list.filter((_, i) => !used.includes(i)); return k.length ? k.map(t => (sum || k.length === 1 ? t : `(${t})`)).join(sum ? ' + ' : '') : '1'; };
  const resultTex = (s, r) => { const a = restOf(r.top, s.pairs.map(q => q[0]), r.sumTop), b = restOf(r.bottom, s.pairs.map(q => q[1]), r.sumBottom); return b === '1' ? plainToTex(a) : `\\frac{${plainToTex(a)}}{${plainToTex(b)}}`; };
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ pairs: [], done: false, pick: -1 }),
    ok: (s, r) => !!s.done && valid(s, r) && (s.pairs || []).length === bestPairs(r),
    answered: s => !!s.done,
    solution: r => { const n = bestPairs(r), top = [...r.top.keys()], pairs = []; const left = r.bottom.map((t, j) => [t, j]); if (n) for (const i of top) { const k = left.findIndex(q => q[0] === r.top[i]); if (k >= 0) { pairs.push([i, left[k][1]]); left.splice(k, 1); } } return n ? `Queda $${resultTex({ pairs }, r)}$` : 'No se cancela nada: son términos que se suman, no factores'; },
    // El mismo enunciado en todas las rondas: no delata cuáles son la trampa.
    prompt: () => 'Simplifica: cancela solo lo que multiplica a todo su piso',
    foot: () => 'Lleva un factor sobre su igual del otro piso',
    layout(G) {
      const { W, H } = G, mid = 96 + (H - 96 - 110) / 2;
      G.tile = (side, i, n) => { const w = Math.min(96, (W - 28 - (n - 1) * 18) / n), x0 = W / 2 - (n * w + (n - 1) * 18) / 2; return { x: x0 + i * (w + 18), y: side ? mid + 16 : mid - 56, w, h: 40 }; };
      G.mid = mid; G.btn = { x: W / 2 - 60, y: H - 78, w: 120, h: 36 };
    },
    draw(G) {
      const { p, C, W, s, r } = G;
      p.stroke(C.ink); p.strokeWeight(3); p.line(24, G.mid, W - 24, G.mid);
      [[r.top, 0, r.sumTop], [r.bottom, 1, r.sumBottom]].forEach(([list, side, sum]) => list.forEach((t, i) => {
        const b = G.tile(side, i, list.length), cut = s.pairs.some(q => q[side] === i), sel = !side && s.pick === i;
        drawTile(p, C, b, M(t), { fill: cut ? C.line : C.cream, ink: cut ? C.mute : undefined, size: 15, ring: sel ? C.brand : null });
        if (cut) { p.stroke(C.coral); p.strokeWeight(3); p.line(b.x + 6, b.y + b.h - 6, b.x + b.w - 6, b.y + 6); }
        if (i < list.length - 1) { p.noStroke(); p.fill(sum ? C.I : C.mute); p.textStyle(p.BOLD); p.textSize(16); p.textAlign(p.CENTER, p.CENTER); p.text(sum ? '+' : '·', b.x + b.w + 9, b.y + b.h / 2); }
      }));
      if (G.locked && !(r.sumTop || r.sumBottom) && bestPairs(r)) { p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.CENTER); fitText(p, 'Lo cancelado sigue fuera del dominio', W / 2, G.btn.y - 14, W - 24, 11); }
      if (G.follow) {
        const b = G.tile(0, s.pick, r.top.length), { x, y } = G.follow;
        p.stroke(C.brand); p.strokeWeight(2); p.line(b.x + b.w / 2, b.y + b.h / 2, x, y);
        drawTile(p, C, { x: x - b.w / 2, y: y - 19, w: b.w, h: 38 }, M(r.top[s.pick]), { size: 15 });
      }
      if (!G.locked) drawTile(p, C, G.btn, s.done ? '✓ Listo' : 'Listo', { fill: s.done ? C.mint : C.sky, size: 15, r: 12 });
    },
    press(G, x, y) {
      const s = G.s, r = G.r;
      if (hitBox(G.btn, x, y)) { s.done = !s.done; s.pick = -1; G.touch(); return true; }
      const ti = r.top.findIndex((_, i) => hitBox(G.tile(0, i, r.top.length), x, y)), bi = r.bottom.findIndex((_, j) => hitBox(G.tile(1, j, r.bottom.length), x, y));
      if (ti < 0 && bi < 0) return false;
      s.done = false;
      // Tocar una ficha ya tachada deshace su pareja.
      const k = s.pairs.findIndex(q => (ti >= 0 ? q[0] === ti : q[1] === bi));
      if (k >= 0) { s.pairs.splice(k, 1); s.pick = -1; }
      else if (ti >= 0) s.pick = s.pick === ti ? -1 : ti;
      else if (s.pick >= 0) { s.pairs.push([s.pick, bi]); s.pick = -1; }
      G.touch();
      return true;
    },
    drag(G, x, y) {
      if (G.s.pick < 0) return false;
      G.follow = { x, y };
      return true;
    },
    release(G, x, y) {
      if (!G.follow) return;
      G.follow = null;
      const { r, s } = G, j = r.bottom.findIndex((_, i) => hitBox(G.tile(1, i, r.bottom.length), x, y));
      if (j >= 0 && !s.pairs.some(q => q[1] === j)) {
        s.pairs.push([s.pick, j]); s.pick = -1; G.touch();
      }
    },
    cancel(G) { G.follow = null; },
    demo(G) {
      const { r } = G;
      const i = r.top.findIndex(t => r.bottom.includes(t)), j = r.bottom.indexOf(r.top[i]);
      const a = G.tile(0, Math.max(0, i), r.top.length), from = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
      if (i < 0 || r.sumTop || r.sumBottom) return { from, to: { x: from.x, y: G.mid }, text: 'Revisa los signos entre las piezas', ty: G.btn.y - 16 };
      const b = G.tile(1, j, r.bottom.length);
      return { from, to: { x: b.x + b.w / 2, y: b.y + b.h / 2 } };
    },
    peek: G => ({ top: G.r.top.map((_, i) => G.tile(0, i, G.r.top.length)), bottom: G.r.bottom.map((_, j) => G.tile(1, j, G.r.bottom.length)), btn: G.btn, best: bestPairs(G.r) }),
  });
  return { ...game, bestPairs, valid, resultTex };
})();
;
//#archivo js/explora-alg-mundos-9-10.js
// Álgebra · mundos 9 (Fracciones Algebraicas) y 10 (Crecimiento Exponencial), Explora. Ejemplos propios.
{
  const P = XM.pasos;
  // ---------------------------------------------------------------------------------------------------------- alg-25a
  const rio = (v, K) => { const p = XM.plano(K, -5, 5, -6, 6, { H: 200, g: 1, gy: 2 }); return p.s + K.l(p.X(v.q), 8, p.X(v.q), 192, 'lf d') + XM.curva(K, p, x => (Math.abs(x - v.q) < 0.06 ? NaN : 2 / (x - v.q))); };
  // Solo se van los factores iguales; el hueco de la original se queda.
  const vFactores = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), A = c((2.6 - v.e) * 2);
    const ficha = (x, y, w, s, t) => K.r(x, y, w, 40, t, 9) + K.t(x + w / 2, y + 26, s);
    let a = K.l(50, 92, 290, 92, 'gr') + K.f(c(1 - v.e), ficha(105, 40, 130, 'x² − 9', 'fc') + ficha(105, 104, 130, 'x² + 3x', 'fc'));
    const q = c(v.q);
    a += K.f(c(v.e), K.f(1 - q * 0.85, ficha(70, K.lerp(40, 6, q), 96, 'x + 3', 'ff') + ficha(174, K.lerp(104, 128, q), 96, 'x + 3', 'ff')) +
      ficha(174, 40, 96, 'x − 3', 'fa') + ficha(70, 104, 96, 'x', 'fg')) + K.f(c(q * 2 - 1), K.t(170, 190, '(x − 3) / x', 'B ta'));
    const P = XM.plano(K, -6, 6, -4, 6, { H: 180 }), f = x => (x - 3) / x;
    let g = P.s + XM.curva(K, P, f, 'la gr', -6, -0.35) + XM.curva(K, P, f, 'la gr', 0.35, 6) + K.l(P.X(0), P.Y(6), P.X(0), P.Y(-4), 'lf gr d') + `<circle class="xf fop xv-late" cx="${K.n(P.X(-3))}" cy="${K.n(P.Y(2))}" r="6" style="stroke:var(--fire)"/>`;
    g += K.t(P.X(-3), P.Y(2) - 12, 'hueco en −3', 's tf') + K.t(P.X(0) + 6, P.Y(5.2), 'x ≠ 0', 's tf', 'start') + K.t(170, 200, 'x ≠ 0  y  x ≠ −3', 'b');
    const mal = ficha(122, 40, 96, 'x − 3', 'fa') + K.l(80, 92, 260, 92, 'gr') + ficha(145, 104, 50, 'x', 'fg') + K.l(128, 74, 158, 46, 'lf gr') + K.l(156, 138, 186, 110, 'lf gr') + K.t(170, 180, 'esa x no es factor: no se tacha', 'tf');
    return K.f(A, a) + K.f(c(1 - 2 * Math.abs(v.e - 3)), g) + K.f(c((v.e - 3.4) * 2), mal);
  };
  xpLec('alg-25a', [
    ['Lo que no se puede', xpMira('dibujo', 'Empecemos por la idea: una fracción **no existe** donde el denominador vale 0.', { dib: rio, v: { q: 1 }, alto: 210 }, [
      ['Dos entre x − 1. En 1, el denominador se anula.', {}, '$\\tfrac{2}{x - 1}, \\ x \\neq 1$'],
      ['Cerca de 1 el resultado crece sin parar.', {}, '$\\tfrac{2}{0.01} = 200$'],
      ['La recta punteada es una **asíntota**: la curva se acerca y no la toca.', {}, '$x = 1$'],
      ['Con x + 3, el prohibido es −3.', { q: -3 }, '$\\tfrac{2}{x + 3}, \\ x \\neq -3$'],
      ['El dominio son todos los demás.', {}, '$\\mathbb{R} - \\{-3\\}$'],
    ], 'Iguala a 0 el denominador: esos valores quedan fuera.'),
    xpFila('En $\\tfrac{x + 1}{x^2 - 2x - 8}$, pon los valores prohibidos, el menor primero.', ['menor', 'mayor'], ['−2', '4'], ['2', '−4', '−1'], 'Factoriza: dos que sumen −2 y multipliquen −8.', '$(x - 4)(x + 2) = 0$.')],
    ['Cancelar factores', xpMira('dibujo', 'Segunda idea: se cancelan **factores**, nunca términos.', { dib: vFactores, v: { e: 0, q: 0 }, alto: 210 }, [
      ['Parecen no tener nada en común.', {}, '$\\tfrac{x^2 - 9}{x^2 + 3x}$'],
      ['Factorizamos arriba y abajo.', { e: 1 }, '$\\tfrac{(x+3)(x-3)}{x(x+3)}$'],
      ['El factor x + 3 se repite: se cancela.', { e: 2, q: 1 }, '$\\tfrac{x - 3}{x}$'],
      ['El −3 sigue prohibido: la original no existía ahí.', { e: 3 }, '$x \\neq 0, \\ x \\neq -3$'],
      ['No se tacha la x de x − 3: no es factor.', { e: 4 }, '$\\tfrac{x - 3}{x} \\neq -3$'],
    ], 'Factoriza primero; cancela factores; recuerda lo prohibido.'),
    xpFila('$\\tfrac{x^2 + 5x}{x^2 - 25}$: pon lo que queda arriba y abajo.', ['arriba', 'abajo'], ['x', 'x − 5'], ['x + 5', '5x', '−5'], 'Arriba x(x + 5); abajo, diferencia de cuadrados.', '$\\tfrac{x}{x - 5}$.')],
    ['Hueco o río', xpMira('dibujo', 'Tercera idea: si el factor se cancela queda un **hueco**; si no, un **río**.', { dib: (v, K) => { const p = XM.plano(K, -4, 4, -3, 5, { H: 190 }); return p.s + K.f(1 - v.r, XM.curva(K, p, x => x + 1) + K.c(p.X(1), p.Y(2), 6, 'fop') + K.c(p.X(1), p.Y(2), 6, 'fn')) + K.f(v.r, K.l(p.X(1), 8, p.X(1), 182, 'lf d') + XM.curva(K, p, x => (Math.abs(x - 1) < 0.06 ? NaN : 1 / (x - 1) + 1))); }, v: { r: 0 }, alto: 200 }, [
      ['x² − 1 entre x − 1 es la recta x + 1.', {}, '$\\tfrac{(x-1)(x+1)}{x-1}$'],
      ['Pero en 1 no existe: le falta un punto. Es un hueco.', {}, '$x \\neq 1$'],
      ['En x entre x − 1 nada se cancela.', { r: 1 }, '$\\tfrac{x}{x - 1}$'],
      ['Ahí hay un río: la curva se parte en dos orillas.', {}, '$x = 1$'],
    ], 'Factor cancelado: hueco. Factor que queda abajo: asíntota.'),
    xpFila('$\\tfrac{(x - 2)(x + 4)}{(x - 2)(x - 5)}$: di qué hay en cada prohibido.', ['en 2', 'en 5'], ['hueco', 'río'], ['nada'], '¿Cuál factor se cancela?', 'El de 2 se cancela; el de 5 queda abajo.')],
    ['Ahora sí, un problema', xpMueve('Un sensor falla donde su fórmula, $\\tfrac{2}{x + 2}$, no existe. Mueve el río de $\\tfrac{2}{x - q}$ hasta ese valor.', 270, { q: 1 }, [xpRegla('q', -4, 4, 'valor prohibido')], { q: -2 }, rio, '$x + 2 = 0$ en $x = -2$.', { lee: v => `$x \\neq ${v.q}$` })],
  ], 'Factoriza, mira lo prohibido y cancela solo factores.');

  // ---------------------------------------------------------------------------------------------------------- alg-25b
  // Con x = 3: se cortan los dos enteros en el mismo tamaño y ya se pueden juntar.
  const vTamano = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), q = c(v.q);
    const barra = (y, partes, llenas, tono) => { let s = ''; for (let i = 0; i < partes; i++) s += K.r(20 + i * 300 / partes, y, 300 / partes - 1.5, 28, i < llenas ? tono : 'fc', 3); return s; };
    let h = K.t(20, 18, 'con x = 3', 's tm', 'start') + K.t(320, 18, '2/x', 's ta', 'end') + K.t(320, 78, '3/(x + 1)', 's tg', 'end');
    h += K.f(1 - c(v.e), barra(26, 3, 2, 'fa') + barra(86, 4, 3, 'fg')) + K.f(c(v.e), barra(26, 12, 8, 'fa') + barra(86, 12, 9, 'fg'));
    h += K.f(c(v.e), K.t(170, 70, '8 doceavos', 's ta') + K.t(170, 130, '9 doceavos', 's tg'));
    let junta = '';
    for (let i = 0; i < 17; i++) { const x = 20 + (i % 12) * 25, y = 148 + Math.floor(i / 12) * 26; junta += K.r(K.lerp(20 + (i < 8 ? i : i - 8) * 25, x, q), K.lerp(i < 8 ? 26 : 86, y, q), 23.5, 22, i < 8 ? 'fa' : 'fg', 3); }
    h += K.f(c(v.e - 1), junta + K.ar(330, 58, 330, 140, 'lm'));
    return h + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 218, '2(x + 1) + 3x  arriba', 'b')) + K.f(c((v.e - 2.4) * 2), K.t(170, 220, '(5x + 2) / (x(x + 1))', 'b ta'));
  };
  // El menos de la resta voltea las dos fichas; luego se agrupa de a (x − 1).
  const vRaya = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), gira = v.q > 0.5, r = c(v.r);
    let h = K.t(20, 20, '5x', 's ta', 'start');
    for (let i = 0; i < 5; i++) h += K.f(i > 2 ? 1 - 0.85 * c(v.s * 2) : 1, K.r(20 + i * 36, 28, 30, 34, 'fa', 6) + K.t(35 + i * 36, 50, 'x', 's'));
    h += K.t(326, 114, gira ? '− 2x − 3' : '− (2x + 3)', 's tf', 'end');
    for (let i = 0; i < 2; i++) h += K.f(1 - 0.85 * c(v.s * 2), K.r(K.lerp(20 + i * 36, 128 + i * 36, c(v.s)), K.lerp(92, 28, c(v.s)), 30, 34, gira ? 'ff' : 'fa', 6) + K.t(K.lerp(35 + i * 36, 143 + i * 36, c(v.s)), K.lerp(114, 50, c(v.s)), gira ? '−x' : 'x', 's'));
    for (let i = 0; i < 3; i++) h += K.r(K.lerp(100 + i * 36, 22 + i * 36, r), K.lerp(92, 66, r), 26, 26, gira ? 'ff' : 'fa', 13) + K.t(K.lerp(113 + i * 36, 35 + i * 36, r), K.lerp(109, 83, r), gira ? '−1' : '1', 's');
    h += K.f(c(v.s * 2 - 1) * c((2.6 - v.e) * 2), [0, 1, 2].map(i => `<rect class="xf fn" x="${16 + i * 36}" y="23" width="38" height="74" rx="10" style="stroke:var(--gold)"/>`).join('') + K.t(160, 128, '3x − 3 = 3 (x − 1)', 'b tg'));
    return h + K.f(c(v.e - 2), K.r(70, 130, 200, 30, 'fg', 8) + K.t(170, 150, '3 (x − 1)') + K.l(60, 168, 280, 168, 'gr') + K.r(122, 176, 96, 30, 'fg', 8) + K.t(170, 196, 'x − 1') +
      K.f(c(v.e * 2 - 5), K.l(162, 158, 236, 134, 'lf gr') + K.l(132, 204, 208, 180, 'lf gr') + VV.chip(304, 168, '= 3', 'fa')));
  };
  // Factores arriba y abajo: las parejas iguales se anulan.
  const vFrente = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), q = c(v.q), r = c(v.r);
    const arriba = [['x', 0], ['3', 1], ['3', 2]], abajo = [['2', 0], ['3', 1], ['x', 2], ['x', 3]];
    const xa = i => K.lerp(i ? 214 + (i - 1) * 46 : 70, 108 + i * 62, q), xb = i => K.lerp(i < 2 ? 52 + i * 46 : 214 + (i - 2) * 46, 77 + i * 62, q);
    let h = K.l(K.lerp(40, 50, q), 100, K.lerp(124, 290, q), 100, 'gr') + K.f(1 - q, K.l(190, 100, 300, 100, 'gr') + K.t(157, 107, v.p > 0.5 ? '·' : '÷', 'B tg'));
    const volteo = c(v.p), y2a = K.lerp(140, 60, volteo), y2b = K.lerp(60, 140, volteo);
    arriba.forEach(([s, i]) => { h += K.f((i === 1 || i === 0) && v.r > 0.5 ? 0.15 : 1, VV.bola(xa(i), i && q < 0.5 ? y2a : 66, 19, s === 'x' ? 'fg' : 'fa', s)); });
    abajo.forEach(([s, i]) => { h += K.f((i === 1 || i === 2) && v.r > 0.5 ? 0.15 : 1, VV.bola(xb(i), i > 1 && q < 0.5 ? y2b : 134, 19, s === 'x' ? 'fg' : 'fa', s)); });
    h += K.f(r, K.l(xa(1) - 4, 84, xb(1) + 4, 116, 'lf gr') + K.l(xa(0) + 12, 82, xb(2) - 12, 118, 'lf gr') + K.t(170, 196, '3 / (2x)', 'B ta'));
    h += K.f(c((v.e - 0.5) * 2), K.t(170, 28, 'se cancela antes de multiplicar', 's tm'));
    return h + K.f(c(1 - q) * volteo, K.t(245, 190, 'volteada', 's tg'));
  };
  xpLec('alg-25b', [
    ['El mismo denominador', xpMira('dibujo', 'Empecemos por la idea: para sumar, las partes deben ser **del mismo tamaño**.', { dib: vTamano, v: { e: 0, q: 0 }, alto: 230 }, [
      ['Los denominadores son x y x + 1: distintos.', {}, '$\\text{común: } x(x+1)$'],
      ['A cada fracción se le multiplica lo que le falta, arriba y abajo.', { e: 1 }, '$\\tfrac{x+1}{x+1} = 1$'],
      ['Se suman los de arriba.', { e: 2, q: 1 }, '$2x + 2 + 3x$'],
      ['El de abajo no se suma: es el tamaño.', { e: 3 }, '$\\tfrac{5x + 2}{x(x+1)}$'],
    ], 'Común denominador: lo que le falta a cada una, arriba y abajo.'),
    xpFila('$\\tfrac{4}{x} + \\tfrac{1}{x + 2}$ sobre $x(x + 2)$: arriba queda $\\square x + \\square$.', ['de x', 'número'], ['5', '8'], ['4', '6', '2'], '4(x + 2) + x.', '$5x + 8$.')],
    ['Restar con cuidado', xpMira('dibujo', 'Segunda idea: la raya es un **paréntesis**: el menos entra a todo.', { dib: vRaya, v: { e: 0, q: 0, r: 0, s: 0 }, alto: 214 }, [
      ['Mismo denominador: se restan los de arriba.', {}, '$5x - (2x + 3)$'],
      ['El menos cambia el 2x y también el 3.', { q: 1 }, '$5x - 2x - 3$'],
      ['Queda 3x − 3, que es 3 por x − 1.', { r: 1, s: 1, e: 1 }, '$3(x - 1)$'],
      ['Se cancela y da 3, para x distinto de 1.', { e: 3 }, '$3$'],
    ], 'Pon paréntesis al numerador que se resta.'),
    xpFila('$\\tfrac{7x + 2}{x + 4} - \\tfrac{3x - 5}{x + 4}$: arriba queda $\\square x + \\square$.', ['de x', 'número'], ['4', '7'], ['−3', '10', '3'], '2 menos −5.', '$4x + 7$.')],
    ['Multiplicar y dividir', xpMira('dibujo', 'Tercera idea: multiplicar es **de frente**; dividir, por la volteada.', { dib: vFrente, v: { p: 0, q: 0, r: 0, e: 0 }, alto: 210 }, [
      ['Dividir entre una fracción es multiplicar por su recíproca.', { p: 1 }, '$\\tfrac{x}{6} \\cdot \\tfrac{9}{x^2}$'],
      ['De frente: arriba con arriba, abajo con abajo.', { q: 1 }, '$\\tfrac{9x}{6x^2}$'],
      ['Se cancelan 3 y x.', { r: 1 }, '$\\tfrac{3}{2x}$'],
      ['Mejor cancelar antes de multiplicar.', { e: 1 }, '$\\tfrac{x}{6} \\cdot \\tfrac{9}{x \\cdot x}$'],
    ], 'Voltea la segunda y cancela antes de multiplicar.'),
    xpFila('$\\tfrac{x^2}{10} \\div \\tfrac{x}{15}$: pon el resultado simplificado.', ['arriba', 'abajo'], ['3x', '2'], ['x', '5', '150'], '$\\tfrac{x^2}{10} \\cdot \\tfrac{15}{x}$.', '$\\tfrac{3x}{2}$.')],
    ['Ahora sí, un problema', xpFila('Una bomba llena en x horas y otra en $x + 5$. Juntas, en una hora: $\\tfrac1x + \\tfrac{1}{x+5}$. Arriba queda $\\square x + \\square$.', ['de x', 'número'], ['2', '5'], ['1', '10', '6'], 'x + 5 más x.', '$\\tfrac{2x + 5}{x(x + 5)}$.')],
  ], 'Mismo tamaño para sumar; de frente para multiplicar.');

  // ---------------------------------------------------------------------------------------------------------- alg-101
  const dos = (v, K) => { const p = XM.plano(K, -1, 7, -1, 7, { H: 200 }); return p.s + XM.curva(K, p, x => v.m * x + v.b) + XM.curva(K, p, x => 6 - x, 'lf gr') + (v.px != null ? K.c(p.X(v.px), p.Y(v.py), 6, 'fA') : ''); };
  // Sumar las dos ecuaciones da una recta vertical que pasa por el mismo punto.
  const vSuma = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 7, -2, 10, { H: 190, gy: 2 });
    let h = P.s + XM.curva(K, P, x => (16 - 3 * x) / 2, 'la gr') + XM.curva(K, P, x => (5 * x - 8) / 2, 'lg gr') + K.t(P.X(0.1), P.Y(9.2), '3x + 2y = 16', 's ta', 'start') + K.t(P.X(6.9), P.Y(1.4), '5x − 2y = 8', 's tg', 'end');
    h += K.f(c(1 - v.e), K.t(170, 208, '+2y  y  −2y: opuestos', 'tm'));
    h += K.f(c(v.e), K.l(P.X(3), P.Y(10), P.X(3), P.Y(-2), 'lf gr') + K.t(P.X(3) + 6, P.Y(-1.2), 'x = 3', 'tf', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 208, 'sumadas:  8x = 24', 'b tf'));
    h += K.f(c(v.e - 1), VV.punto(P.X(3), P.Y(3.5), 'fA', 6)) + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '9 + 2y = 16 → y = 3.5', 'b ta'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 208, 'por −2 la recta no cambia, sí la suma', 'to'));
  };
  // Reemplazar: el punto está en las dos rectas.
  const vReemplaza = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 7, -2, 14, { H: 190, gy: 2 }), x = Math.max(0.5, v.x);
    let h = P.s + XM.curva(K, P, t => 2 * t - 1, 'la gr') + K.t(P.X(6.9), P.Y(12.4), 'y = 2x − 1', 's ta', 'end');
    h += K.f(c(v.e), XM.curva(K, P, t => 14 - 3 * t, 'lg gr') + K.t(P.X(0.4), P.Y(13), '3x + y = 14', 's tg', 'start'));
    h += K.f(c(v.e - 1), K.l(P.X(x), P.Y(2 * x - 1), P.X(x), P.Y(14 - 3 * x), 'lf gr d') + VV.punto(P.X(x), P.Y(2 * x - 1), 'fA', 4.5) + K.c(P.X(x), P.Y(14 - 3 * x), 4.5, 'fG'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 208, '3x + (2x − 1) = 14', 'b'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '5x = 15', 'b tf'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 208, 'x = 3,  y = 2 · 3 − 1 = 5', 'b to'));
  };
  xpLec('alg-101', [
    ['Cumplir las dos', xpMira('dibujo', 'Empecemos por la idea: la solución es el punto que está **en las dos rectas**.', { dib: dos, v: { m: 1, b: 2, px: 5, py: 1 }, alto: 210 }, [
      ['La roja: los pares que suman 6.', {}, '$x + y = 6$'],
      ['El punto (5, 1) suma 6, pero no está en la otra.', {}, '$5 + 1 = 6$'],
      ['En el cruce se cumplen las dos.', { px: 2, py: 4 }, '$(2, 4)$'],
      ['Se comprueba en ambas ecuaciones.', {}, '$y = x + 2: \\ 4 = 2 + 2$'],
      ['Paralelas: ninguna. La misma recta: infinitas.', { m: -1, b: 3, px: null, py: null }, '$0 = 3 \\ \\text{no}$'],
    ], 'Una solución de un sistema cumple todas las ecuaciones.'),
    xpMueve('La roja es $x + y = 6$ y la otra, $y = x - 2$. Lleva el punto al cruce.', 300, { m: 1, b: -2, px: 1, py: 1 }, [xpRegla('px', 0, 6, 'x'), xpRegla('py', 0, 6, 'y')], { px: 4, py: 2 }, dos, '$4 + 2 = 6$ y $2 = 4 - 2$.', { lee: v => `$(${v.px}, ${v.py})$` })],
    ['Eliminar', xpMira('dibujo', 'Segunda idea: sumando las ecuaciones se **elimina** una letra.', { dib: vSuma, v: { e: 0 }, alto: 216 }, [
      ['Los de y son opuestos: 2y y −2y.', {}, '$2y - 2y = 0$'],
      ['Se suman las dos ecuaciones.', { e: 1 }, '$8x = 24$'],
      ['x vale 3; se pone en cualquiera y sale y.', { e: 2 }, '$9 + 2y = 16$'],
      ['Si no son opuestos, se multiplica antes una ecuación entera.', { e: 3 }, '$-2 \\cdot (\\ldots)$'],
    ], 'Haz opuestos los coeficientes de una letra y suma.'),
    xpFila('$2x + y = 11$ y $x - y = 1$. Pon 3x, x, y.', ['3x =', 'x', 'y'], ['12', '4', '3'], ['10', '5', '2'], 'Suma: la y se va.', '$3x = 12$; $4 - y = 1$.')],
    ['Sustituir', xpMira('dibujo', 'Tercera idea: si una letra ya está despejada, se **reemplaza** en la otra.', { dib: vReemplaza, v: { e: 0, x: 1 }, alto: 216 }, [
      ['La primera dice cuánto vale y.', {}, '$y = 2x - 1$'],
      ['Se pone ese paquete en la segunda, con paréntesis.', { e: 1 }, '$3x + (2x - 1) = 14$'],
      ['Ahora hay una sola letra.', { e: 2, x: 2.4 }, '$5x = 15$'],
      ['x es 3 y, al volver, y es 5.', { e: 3, x: 3 }, '$y = 2 \\cdot 3 - 1$'],
    ], 'Reemplaza el paquete completo y vuelve por la otra letra.'),
    xpFila('$x = y + 3$ y $2x + y = 18$. Pon 3y, y, x.', ['3y =', 'y', 'x'], ['12', '4', '7'], ['15', '5', '21'], '$2(y + 3) + y = 18$.', '$3y = 12$.')],
    ['Ahora sí, un problema', xpFila('3 jugos y 2 tortas valen 25 mil; 1 jugo y 2 tortas, 15 mil. Pon cada precio (miles).', ['jugo', 'torta'], ['5', '5'], ['10', '4', '7.5'], 'Resta las dos compras.', '2 jugos valen 10; luego $2t = 10$.')],
  ], 'El cruce: se halla eliminando o sustituyendo.');

  // ---------------------------------------------------------------------------------------------------------- alg-102
  const cor = (v, K) => { const p = XM.plano(K, -4, 4, -2, 10, { H: 200, gy: 2 }), d = Math.max(0, v.b + 1 / 4); return p.s + XM.curva(K, p, x => x * x) + XM.curva(K, p, x => x + v.b, 'lf gr') + (v.b > -0.25 ? [1, -1].map(s => { const x = 0.5 + s * Math.sqrt(d); return K.c(p.X(x), p.Y(x * x), 6, 'fA'); }).join('') : ''); };
  // Las dos fracciones simples sumadas caen sobre la curva original.
  const vPartes2 = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -6, 5, -8, 8, { H: 190, gy: 2 });
    const tres = (f, cls) => XM.curva(K, P, f, cls, -6, -2.12) + XM.curva(K, P, f, cls, -1.88, 0.88) + XM.curva(K, P, f, cls, 1.12, 5);
    const ok = Math.abs(v.A - 2) < 0.02 && Math.abs(v.B - 3) < 0.02;
    let h = P.s + tres(x => (5 * x + 1) / ((x - 1) * (x + 2)), 'la gr');
    h += K.f(c(v.e), tres(x => v.A / (x - 1) + v.B / (x + 2), ok ? 'lo gr d' : 'lg gr d'));
    h += K.f(c(v.e), K.t(24, 22, `A/(x−1) + B/(x+2)`, 's tg', 'start') + K.t(316, 22, `A = ${K.sig(Math.round(v.A))}   B = ${K.sig(Math.round(v.B))}`, 's', 'end'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '5x + 1 = A(x + 2) + B(x − 1)', 'b'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 208, '2/(x − 1) + 3/(x + 2): es la misma', 'to'));
  };
  // Un factor al cuadrado pide dos pisos.
  const vRepetido = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -3, 7, -6, 14, { H: 190, gy: 4 });
    const dos = (f, cls) => XM.curva(K, P, f, cls, -3, 1.85) + XM.curva(K, P, f, cls, 2.15, 7);
    const ok = Math.abs(v.A - 3) < 0.02 && Math.abs(v.B - 7) < 0.02;
    let a = P.s + dos(x => (3 * x + 1) / (x - 2) ** 2, 'la gr') + K.f(c(v.e), dos(x => v.A / (x - 2) + v.B / (x - 2) ** 2, ok ? 'lo gr d' : 'lg gr d') +
      K.t(24, 22, 'A/(x−2) + B/(x−2)²', 's tg', 'start') + K.t(316, 22, `A = ${Math.round(v.A)}   B = ${Math.round(v.B)}`, 's', 'end'));
    a += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 208, '3x + 1 = A(x − 2) + B', 'b'));
    const Q = XM.plano(K, -4, 4, -1, 6, { H: 180 });
    const b = Q.s + XM.curva(K, Q, x => x * x + 1, 'lg gr') + K.l(Q.X(0), Q.Y(0), Q.X(0), Q.Y(1), 'lf gr') + K.t(Q.X(0) + 8, Q.Y(0.3), 'no toca el eje', 's tf', 'start') + K.t(170, 204, 'sobre x² + 1 va  Bx + C', 'b');
    return K.f(c((2.6 - v.e) * 2), a) + K.f(c((v.e - 2.4) * 2), b);
  };
  xpLec('alg-102', [
    ['Curvas que se cruzan', xpMira('dibujo', 'Empecemos por la idea: una recta y una parábola se cruzan **0, 1 o 2 veces**.', { dib: cor, v: { b: 2 }, alto: 210 }, [
      ['y = x² con y = x + 2: dos cruces.', {}, '$x^2 = x + 2$'],
      ['Se iguala y sale una cuadrática.', {}, '$x^2 - x - 2 = 0$'],
      ['x es 2 o −1: los puntos (2, 4) y (−1, 1).', {}, '$(x - 2)(x + 1) = 0$'],
      ['Si la recta baja, los cruces se juntan y desaparecen.', { b: -1.5 }, '$\\text{discriminante} < 0$'],
    ], 'Iguala, resuelve y vuelve por la otra coordenada.'),
    xpMueve('Sube la recta $y = x + b$ hasta que uno de los cruces sea el punto $(-2, 4)$.', 270, { b: 0 }, [xpRegla('b', -1, 6, 'b')], { b: 6 }, cor, '$4 = -2 + 6$; el otro cruce es $(3, 9)$.', { lee: v => `$y = x + ${v.b}$` })],
    ['Desarmar una fracción', xpMira('dibujo', 'Segunda idea: una fracción grande es **suma de fracciones simples**.', { dib: vPartes2, v: { e: 0, A: 1, B: 1 }, alto: 216 }, [
      ['Dos factores abajo: dos fracciones simples.', { e: 1 }, '$\\tfrac{A}{x-1} + \\tfrac{B}{x+2}$'],
      ['Después se quitan denominadores.', { e: 2 }, '$5x + 1 = A(x+2) + B(x-1)$'],
      ['Con x = 1 se apaga B y queda A.', { A: 2, e: 1.4 }, '$A = 2$'],
      ['Con x = −2 se apaga A y queda B.', { B: 3 }, '$B = 3$'],
      ['Al sumarlas vuelve la original.', { e: 3 }, '$\\tfrac{2}{x-1} + \\tfrac{3}{x+2}$'],
    ], 'Escoge x que apague una letra y halla la otra.'),
    xpFila('$\\tfrac{7x - 2}{x(x - 1)} = \\tfrac{A}{x} + \\tfrac{B}{x - 1}$. Pon A y B.', ['A', 'B'], ['2', '5'], ['−2', '7', '3'], 'Con x = 0: −2 = −A. Con x = 1: 5 = B.', '$\\tfrac2x + \\tfrac{5}{x-1}$.')],
    ['Cuando se repite', xpMira('dibujo', 'Tercera idea: un factor **repetido** pide una fracción por cada potencia.', { dib: vRepetido, v: { e: 0, A: 1, B: 1 }, alto: 216 }, [
      ['El factor x − 2 está al cuadrado.', { e: 1 }, '$\\tfrac{A}{x-2} + \\tfrac{B}{(x-2)^2}$'],
      ['Después se quitan denominadores.', { e: 2 }, '$3x + 1 = A(x-2) + B$'],
      ['En 2 queda B: siete.', { B: 7, e: 1.4 }, '$B = 7$'],
      ['Y comparando los de x, A es 3.', { A: 3 }, '$A = 3$'],
      ['Un cuadrático que no se factoriza lleva Bx + C.', { e: 3 }, '$\\tfrac{Bx + C}{x^2 + 1}$'],
    ], 'Repetido: una por potencia. Cuadrático irreducible: $Bx + C$.'),
    xpFila('$\\tfrac{4x + 9}{(x + 1)^2} = \\tfrac{A}{x+1} + \\tfrac{B}{(x+1)^2}$. Pon A y B.', ['A', 'B'], ['4', '5'], ['9', '13', '−4'], 'Los de x dan A; en x = −1 queda B.', '$4(x + 1) + 5$.')],
    ['Ahora sí, un problema', xpFila('Dos números suman 11 y sus cuadrados, 73. Ponlos, el menor primero.', ['menor', 'mayor'], ['3', '8'], ['5', '6', '4'], '$x^2 + (11 - x)^2 = 73$.', '$9 + 64 = 73$.')],
  ], 'Iguala para cruzar; apaga letras para desarmar.');

  // ---------------------------------------------------------------------------------------------------------- alg-71
  const ex = (v, K) => { const p = XM.plano(K, -4, 4, -1, 9, { H: 200, gy: 2 }); return p.s + XM.curva(K, p, x => v.a * v.b ** x + v.k) + K.l(18, p.Y(v.k), 322, p.Y(v.k), 'lf d') + K.c(p.X(0), p.Y(v.a + v.k), 6, 'fA'); };
  xpLec('alg-71', [
    ['Multiplicar cada paso', xpMira('dibujo', 'Empecemos por la idea: en la exponencial cada paso **multiplica** por lo mismo.', { dib: ex, v: { a: 1, b: 2, k: 0 }, alto: 210 }, [
      ['Dos a la x: 1, 2, 4, 8… cada paso duplica.', {}, '$y = 2^x$'],
      ['Hacia la izquierda se parte a la mitad, sin llegar a 0.', {}, '$2^{-3} = \\tfrac18$'],
      ['En x = 0 siempre vale 1.', {}, '$b^0 = 1$'],
      ['Con base menor que 1, baja.', { b: 0.5 }, '$y = (\\tfrac12)^x$'],
      ['La base es positiva y distinta de 1.', {}, '$b > 0, \\ b \\neq 1$'],
    ], '$y = b^x$: crece si $b > 1$ y decrece si $0 < b < 1$.'),
    xpMueve('La curva $y = a \\cdot 2^x$ corta el eje y en **3**. Mueve a.', 270, { a: 1, b: 2, k: 0 }, [xpRegla('a', 1, 5, 'a')], { a: 3 }, ex, 'En 0 vale $a \\cdot 1 = 3$.', { lee: v => `$${v.a} \\cdot 2^0 = ${v.a}$` })],
    ['El piso', xpMira('dibujo', 'Segunda idea: la **asíntota** es el piso al que se acerca.', { dib: ex, v: { a: 1, b: 2, k: 0 }, alto: 210 }, [
      ['Sin sumar nada, el piso es 0.', {}, '$y = 0$'],
      ['Si se suma 3, todo sube: el piso también.', { k: 3 }, '$y = 2^x + 3$'],
      ['Un café se enfría hacia la temperatura del cuarto: ese es su piso.', { a: 5, b: 0.6, k: 2 }, '$y = 5 \\cdot 0.6^x + 2$'],
      ['Se acerca siempre y no lo cruza.', {}, '$y > 2$'],
    ], '$y = a \\cdot b^x + k$: asíntota $y = k$.'),
    xpMueve('Mueve k hasta que el piso sea **4** y mira por dónde corta el eje.', 270, { a: 1, b: 2, k: 0 }, [xpRegla('k', 0, 5, 'k')], { k: 4 }, ex, '$y = 2^x + 4$ corta en 5.', { lee: v => `$y = 2^x + ${v.k}$` })],
    ['El número e', xpMira('dibujo', 'Tercera idea: si el crecimiento se reparte en **muchos pedacitos**, aparece e.', { dib: (v, K) => [2, 2.25, 2.44, 2.61, 2.71].map((x, i) => K.f(v.n - i, K.r(30 + i * 58, 150 - x * 40, 46, x * 40, 'fa') + K.t(53 + i * 58, 142 - x * 40, x, 's') + K.t(53 + i * 58, 168, ['1', '2', '4', '12', '365'][i], 's tm'))).join(''), v: { n: 0 }, alto: 180 }, [
      ['Un peso al 100 % anual, pagado una vez: queda 2.', { n: 1 }, '$(1 + 1)^1$'],
      ['En dos mitades: 1.5 por 1.5.', { n: 2 }, '$(1 + \\tfrac12)^2 = 2.25$'],
      ['En doce meses sube a 2.61.', { n: 4 }, '$(1 + \\tfrac{1}{12})^{12}$'],
      ['Con 365 días, 2.71. Y ya casi no sube más.', { n: 5 }, '$e \\approx 2.718$'],
    ], '$(1 + \\tfrac1n)^n$ se acerca a $e \\approx 2.718$.'),
    xpFila('Pon los valores de $y = 3 \\cdot 2^x$.', ['x = 0', 'x = 2', 'x = −1'], ['3', '12', '1.5'], ['36', '0', '6'], 'Primero la potencia, luego por 3.', '$3$, $3 \\cdot 4$ y $3 \\div 2$.')],
    ['Ahora sí, un problema', xpFila('Un cultivo de 50 células se triplica cada día. Pon las que hay el día 1 y el día 3.', ['día 1', 'día 3'], ['150', '1350'], ['450', '600', '200'], '$50 \\cdot 3^x$.', '$50 \\cdot 27 = 1350$.')],
  ], 'Cada paso multiplica; k es el piso.');

  // ---------------------------------------------------------------------------------------------------------- alg-13b
  const ahorro = (v, K) => Array.from({ length: Math.round(v.n) + 1 }, (_, i) => { const s = 100 + v.r * i, c = 100 * (1 + v.r / 100) ** i, u = 0.5; return K.r(20 + i * 52, 170 - s * u, 20, s * u, 'fa') + K.f(v.c, K.r(42 + i * 52, 170 - c * u, 20, c * u, 'fg')); }).join('');
  // Veinticuatro meses: cada barra es la anterior por 1.01.
  const vMensual = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), n = Math.max(12, v.n), X = i => 22 + i * 12.4, base = 160;
    let h = K.l(14, base, 326, base, 'lm');
    for (let i = 0; i < Math.round(n); i++) {
      const alto = 80 * K.lerp(1, 1.01 ** (i + 1), c(v.e - 2));
      h += K.f(c(v.e), K.r(X(i), base - alto, 10, alto, i < 12 ? 'fa' : 'fg', 2));
    }
    h += [0, 12, 24].filter(m => m <= n + 0.5).map(m => K.l(X(m) - 1, base, X(m) - 1, base + 8) + K.t(X(m) - 1, base + 24, `mes ${m}`, 's tm')).join('');
    h += K.f(c(1 - v.e), VV.chip(96, 60, '12 % al año', 'fa') + VV.chip(236, 60, 'cada mes', 'fg'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 40, '12 % ÷ 12 = 1 % cada mes', 'b ta'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 40, '2 años × 12 = 24 períodos', 'b tg'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 36, '× 1.01 veinticuatro veces', 'b') + K.t(170, 60, 'M = C (1 + j/m)^(m·t)', 's tm'));
  };
  xpLec('alg-13b', [
    ['Interés simple', xpMira('dibujo', 'Empecemos por la idea: en el **simple** se gana siempre sobre lo mismo.', { dib: ahorro, v: { n: 0, r: 20, c: 0 }, alto: 180 }, [
      ['Se guardan 100 al 20 % anual simple.', {}, '$C = 100$'],
      ['Cada año se ganan 20, siempre sobre los 100.', { n: 2 }, '$I = C \\cdot i \\cdot t$'],
      ['A los 5 años se han ganado 100.', { n: 5 }, '$100 \\cdot 0.2 \\cdot 5 = 100$'],
      ['Crece en línea recta, como una escalera.', {}, '$M = C(1 + it)$'],
    ], 'Simple: $M = C(1 + it)$.'),
    xpFila('300 mil al 4 % anual simple, 5 años. Pon lo que gana por año, en total y el monto (miles).', ['por año', 'en total', 'monto'], ['12', '60', '360'], ['20', '320', '1200'], 'El 4 % de 300.', '$12 \\cdot 5 = 60$.')],
    ['Interés compuesto', xpMira('dibujo', 'Segunda idea: en el **compuesto** también ganan los intereses.', { dib: ahorro, v: { n: 1, r: 20, c: 1 }, alto: 180 }, [
      ['El primer año son iguales.', {}, '$100 \\cdot 1.2 = 120$'],
      ['El segundo, el 20 % se toma de 120: ya gana más.', { n: 2 }, '$120 \\cdot 1.2 = 144$'],
      ['Cada año multiplica por 1.2.', { n: 5 }, '$100 \\cdot 1.2^5 \\approx 249$'],
      ['Crece como una exponencial.', {}, '$M = C(1 + i)^t$'],
    ], 'Compuesto: $M = C(1 + i)^t$.'),
    xpFila('500 mil al 10 % anual compuesto. Pon el monto tras 1 y tras 2 años (miles).', ['1 año', '2 años'], ['550', '605'], ['600', '510', '1000'], 'El segundo 10 % es de 550.', '$550 \\cdot 1.1 = 605$.')],
    ['La tasa del período', xpMira('dibujo', 'Tercera idea: si capitaliza cada mes, la tasa **se reparte** y los períodos se multiplican.', { dib: vMensual, v: { e: 0, n: 12 }, alto: 192 }, [
      ['Nominal 12 % anual, capitaliza mensual.', {}, '$j = 12\\,\\%, \\ m = 12$'],
      ['Cada mes paga la doceava parte: 1 %.', { e: 1 }, '$\\tfrac{12\\,\\%}{12}$'],
      ['En dos años hay 24 períodos.', { e: 2, n: 24 }, '$2 \\cdot 12 = 24$'],
      ['Y se multiplica 24 veces.', { e: 3 }, '$M = C(1 + \\tfrac{j}{m})^{mt}$'],
    ], 'Tasa por período y número de períodos.'),
    xpFila('8 % anual, capitaliza **trimestral**, 3 años. Pon la tasa del trimestre y los períodos.', ['tasa', 'períodos'], ['2 %', '12'], ['4 %', '3', '24 %'], 'Cuatro trimestres por año.', '$8 \\div 4$ y $4 \\cdot 3$.')],
    ['Ahora sí, un problema', xpFila('1000 (miles) al 10 % compuesto 2 años, o al 11 % simple 2 años. Pon los dos montos y el mejor.', ['compuesto', 'simple', 'mejor'], ['1210', '1220', 'simple'], ['compuesto', '1200', '1110'], '1000 · 1.21; 1000 + 220.', 'En solo dos años gana el simple.')],
  ], 'Simple suma; compuesto multiplica.');

  // ---------------------------------------------------------------------------------------------------------- alg-72
  const lg = (v, K) => { const p = XM.plano(K, -3, 9, -3, 4, { H: 200 }); return p.s + K.f(v.e, XM.curva(K, p, x => 2 ** x, 'lg gr') + XM.curva(K, p, x => x, 'lm d')) + XM.curva(K, p, x => (x > 0.02 ? Math.log2(x) : NaN)) + (v.x > 0 ? K.c(p.X(v.x), p.Y(Math.log2(v.x)), 6, 'fF') : ''); };
  // 32 son cinco doses; un 8 es un grupo de tres.
  const vOtraBase = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = i => 40 + i * 52;
    let h = K.t(170, 28, v.e < 0.5 ? '8 elevado a y = 32' : '32 son cinco factores 2', 'b');
    h += K.f(c(1 - v.e), VV.chip(92, 80, '8', 'fg') + VV.chip(150, 80, '8 · 8 = 64', 'fc') + K.t(260, 85, '¿32?', 'b tf'));
    h += K.f(c(v.e), [0, 1, 2, 3, 4].map(i => VV.bola(X(i), 80, 20, i < 3 ? 'fa' : 'fg', '2')).join('') + `<circle class="xf fn d" cx="${X(5)}" cy="80" r="20"/>`);
    h += K.f(c(v.e - 1), `<rect class="xf fn" x="14" y="52" width="156" height="56" rx="16" style="stroke:var(--c-ink)"/><rect class="xf fn d" x="170" y="52" width="156" height="56" rx="16" style="stroke:var(--gold)"/>` + K.t(92, 130, 'un 8 completo', 's ta') + K.t(248, 130, '⅔ de otro 8', 's tg'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 176, 'y = 1 + ⅔ = 5/3', 'B ta'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 162, 'doses de 32  ÷  doses de 8', 's tm') + K.t(170, 188, 'log₈ 32 = log₂ 32 / log₂ 8 = 5/3', 'b'));
  };
  xpLec('alg-72', [
    ['La pregunta del exponente', xpMira('dibujo', 'Empecemos por la idea: el logaritmo pregunta **¿a qué exponente?**', { dib: lg, v: { e: 0, x: 1 }, alto: 210 }, [
      ['¿A qué exponente va el 2 para dar 8? A 3.', { x: 8 }, '$\\log_2 8 = 3$'],
      ['Para dar 4, a 2. Para dar 1, a 0.', { x: 1 }, '$\\log_2 1 = 0$'],
      ['Para dar un medio, a −1.', { x: 0.5 }, '$\\log_2 \\tfrac12 = -1$'],
      ['De 0 o de negativos no hay: ninguna potencia de 2 los da.', {}, '$x > 0$'],
      ['Es el espejo de la exponencial.', { e: 1 }, '$\\log_b x = y \\Leftrightarrow b^y = x$'],
    ], '$\\log_b x = y$ significa $b^y = x$, con $x > 0$.'),
    xpFila('Pon cada logaritmo.', ['log₃ 81', 'log₅ 1/25', 'log₁₀ 1000'], ['4', '−2', '3'], ['27', '2', '100'], '¿A qué exponente?', '$3^4$, $5^{-2}$ y $10^3$.')],
    ['Cuentas con exponentes', xpMira('dibujo', 'Segunda idea: los logaritmos **suman** donde había producto.', { dib: (v, K) => XM.barra(K, 30, [[2, 'log₂ 4 = 2', 'fa'], [3, 'log₂ 8 = 3', 'fg']], { T: 6 }) + K.f(v.n, XM.barra(K, 80, [[5, 'log₂ 32 = 5', 'ff']], { T: 6 })) + K.t(170, 140, v.p, 'ta'), v: { n: 0, p: '' }, alto: 160 }, [
      ['4 por 8 es 32. Sus exponentes: 2 y 3.', {}, '$4 \\cdot 8 = 2^2 \\cdot 2^3$'],
      ['El del producto es la suma: 5.', { n: 1 }, '$\\log (xy) = \\log x + \\log y$'],
      ['El del cociente, la resta.', { p: 'log x/y = log x − log y' }, '$\\log \\tfrac{x}{y}$'],
      ['Y el exponente baja a multiplicar.', { p: 'log xⁿ = n log x' }, '$\\log x^n = n \\log x$'],
      ['La suma no se reparte.', {}, '$\\log(x + y) \\neq \\log x + \\log y$'],
    ], 'Producto: suma. Cociente: resta. Potencia: multiplica.'),
    xpFila('Si $\\log 2 = a$ y $\\log 3 = b$, pon cada uno.', ['log 6', 'log 8', 'log 3/2'], ['a + b', '3a', 'b − a'], ['ab', 'a³', 'a − b'], '6 = 2 · 3; 8 = 2³.', 'Suma, múltiplo y resta.')],
    ['Cambiar de base', xpMira('dibujo', 'Tercera idea: con una sola base se calculan **todas**.', { dib: vOtraBase, v: { e: 0 }, alto: 200 }, [
      ['¿8 a la qué da 32? No es entero.', {}, '$8^y = 32$'],
      ['Los dos son potencias de 2.', { e: 1 }, '$2^{3y} = 2^5$'],
      ['La respuesta es cinco tercios.', { e: 2 }, '$y = \\tfrac53$'],
      ['Es un cociente de logaritmos en base 2.', { e: 3 }, '$\\log_8 32 = \\tfrac{\\log_2 32}{\\log_2 8}$'],
    ], '$\\log_b x = \\tfrac{\\log_c x}{\\log_c b}$.'),
    xpFila('$\\log_{9} 27$ en base 3: pon arriba, abajo y el resultado.', ['log₃ 27', 'log₃ 9', 'resultado'], ['3', '2', '3/2'], ['2/3', '9', '1/3'], '¿A qué exponente va el 3?', '$\\tfrac32$.')],
    ['Ahora sí, un problema', xpFila('En una escala, $L = \\log_{10} I$. Pon L para $I = 10^4$ y cuántas veces crece I si L sube 2.', ['L', 'veces'], ['4', '100'], ['40', '2', '20'], 'Cada unidad de L es por 10.', '$10^2 = 100$ veces.')],
  ], 'El logaritmo es un exponente: por eso suma.');

  // ---------------------------------------------------------------------------------------------------------- alg-73
  // Todo en doses: 32 son cinco y cada 4 es una pareja.
  const vBase = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = i => 54 + i * 58;
    let h = K.t(170, 28, '4^(x+1) = 32', 'B') + [0, 1, 2, 3, 4].map(i => VV.bola(X(i), 76, 20, 'fg', '2')).join('') + K.t(170, 116, '32 = 2⁵: cinco doses', 's tg');
    for (let k = 0; k < 3; k++) {
      const w = Math.max(0, Math.min(1, v.p - k));
      h += K.f(c(w * 4), `<rect class="xf fn" x="${X(2 * k) - 26}" y="48" width="${K.n(w * (k === 2 ? 104 : 110))}" height="56" rx="16" style="stroke:var(--c-ink)"/>` + K.t(X(2 * k) - 26 + w * 55, 140, k === 2 ? '½' : '4 = 2²', 's ta'));
    }
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 180, 'exponentes iguales:  2x + 2 = 5', 'b'));
    return h + K.f(c((v.e - 2.4) * 2), K.t(170, 180, 'x + 1 = 2½  →  x = 3/2', 'b to'));
  };
  // 3 a la x igual a 20: la curva cruza la altura 20 entre 2 y 3.
  const vBajaLog = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, 0, 4, -4, 32, { H: 186, g: 1, gy: 8 }), s = Math.log(20) / Math.log(3);
    let h = P.s + XM.curva(K, P, x => 3 ** x, 'la gr') + K.l(P.X(0), P.Y(20), P.X(4), P.Y(20), 'lg gr d') + K.t(P.X(0.15), P.Y(21.6), '20', 'tg', 'start') + K.t(P.X(1), P.Y(-3.4), '1', 's tm') + K.t(P.X(2), P.Y(-3.4), '2', 's') + K.t(P.X(3), P.Y(-3.4), '3', 's');
    h += K.f(c(1 - v.e), VV.punto(P.X(2), P.Y(9), 'fA', 5) + VV.punto(P.X(3), P.Y(27), 'fA', 5) + K.t(P.X(2) - 8, P.Y(9) - 4, '9', 'ta', 'end') + K.t(P.X(3) + 10, P.Y(27) + 4, '27', 'ta', 'start'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 1)), K.t(170, 206, 'x · log 3 = log 20', 'b'));
    h += K.f(c(v.e - 1), K.l(P.X(s), P.Y(20), P.X(s), P.Y(0), 'lf gr') + VV.punto(P.X(s), P.Y(20), 'fF', 5));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 206, 'x = log 20 / log 3 ≈ 2.73', 'b tf'));
    const m = Math.log10(20 / 3);
    return h + K.f(c((v.e - 2.4) * 2), K.c(P.X(m), P.Y(0), 6, 'fM') + K.l(P.X(m) - 9, P.Y(0) - 9, P.X(m) + 9, P.Y(0) + 9, 'lf gr') + K.t(170, 206, 'log(20/3) ≈ 0.82: no es la x', 'tf'));
  };
  // x(x − 2) = 8: dos cruces, pero el logaritmo solo existe a la derecha del 2.
  const vRevisa = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -4, 6, -3, 18, { H: 186, gy: 4 });
    let h = K.f(c(v.e - 2), K.r(P.X(-4), P.Y(18), P.X(2) - P.X(-4), P.Y(-3) - P.Y(18), 'ff sn', 0)) + P.s + XM.curva(K, P, x => x * (x - 2), 'la gr');
    h += K.f(c(v.e), K.l(P.X(-4), P.Y(8), P.X(6), P.Y(8), 'lg gr d') + K.t(P.X(0.2), P.Y(9.4), '2³ = 8', 's tg', 'start'));
    h += K.f(c(v.e - 1), VV.punto(P.X(4), P.Y(8), 'fA', 6) + K.c(P.X(-2), P.Y(8), 6, v.e > 2.5 ? 'fF' : 'fG') + K.t(P.X(4) + 8, P.Y(8) + 18, 'x = 4', 'ta', 'start') + K.t(P.X(-2) - 8, P.Y(8) + 18, 'x = −2', v.e > 2.5 ? 'tf' : 'tg', 'end'));
    h += K.f(c(v.e - 2), K.l(P.X(-2) - 10, P.Y(8) - 10, P.X(-2) + 10, P.Y(8) + 10, 'lf gr') + K.t(P.X(-1), P.Y(16), 'aquí no hay log', 's tf'));
    return h + K.t(170, 206, v.e < 0.5 ? 'log₂ x(x − 2) = 3' : v.e < 1.5 ? 'x(x − 2) = 2³' : v.e < 2.5 ? '(x − 4)(x + 2) = 0' : 'solo vale x = 4', 'b');
  };
  xpLec('alg-73', [
    ['La misma base', xpMira('dibujo', 'Empecemos por la idea: con la misma base, los **exponentes** son iguales.', { dib: vBase, v: { e: 0, p: 0 }, alto: 196 }, [
      ['4 y 32 son potencias de 2.', {}, '$4 = 2^2, \\ 32 = 2^5$'],
      ['Se escriben en esa base.', { p: 1, e: 1 }, '$2^{2(x+1)} = 2^5$'],
      ['Base igual: exponentes iguales.', { p: 2, e: 2 }, '$2x + 2 = 5$'],
      ['Y se despeja la x.', { p: 2.5, e: 3 }, '$x = \\tfrac32$'],
    ], 'Misma base: iguala exponentes.'),
    xpFila('$9^{x} = 27$: pon el exponente de 3 a cada lado y x.', ['izquierda', 'derecha', 'x'], ['2x', '3', '3/2'], ['x²', '9', '3'], '9 es 3² y 27 es 3³.', '$2x = 3$.')],
    ['Bajar con logaritmo', xpMira('dibujo', 'Segunda idea: si no hay base común, el **logaritmo baja** el exponente.', { dib: vBajaLog, v: { e: 0 }, alto: 214 }, [
      ['20 no es potencia de 3: está entre 9 y 27.', {}, '$2 < x < 3$'],
      ['Logaritmo a los dos lados.', { e: 1 }, '$x \\log 3 = \\log 20$'],
      ['Se divide: es un cociente de logaritmos.', { e: 2 }, '$x = \\tfrac{\\log 20}{\\log 3}$'],
      ['No es el logaritmo del cociente.', { e: 3 }, '$\\tfrac{\\log 20}{\\log 3} \\neq \\log\\tfrac{20}{3}$'],
    ], '$b^x = c \\Rightarrow x = \\tfrac{\\log c}{\\log b}$.'),
    xpFila('$5^x = 60$: ¿entre qué enteros está x? Ponlos.', ['más que', 'menos que'], ['2', '3'], ['12', '4', '1'], '$5^2 = 25$ y $5^3 = 125$.', '$25 < 60 < 125$.')],
    ['Ecuaciones con logaritmo', xpMira('dibujo', 'Tercera idea: se **junta en un solo logaritmo** y se sube al exponente; luego se revisa.', { dib: vRevisa, v: { e: 0 }, alto: 214 }, [
      ['Suma de logaritmos: producto adentro.', {}, '$\\log_2 x(x - 2) = 3$'],
      ['Se sube: 2 al cubo.', { e: 1 }, '$x(x - 2) = 2^3$'],
      ['De ahí salen 4 y −2.', { e: 2 }, '$(x - 4)(x + 2) = 0$'],
      ['El −2 no sirve: no hay logaritmo de un negativo.', { e: 3 }, '$x > 2$'],
    ], 'Junta, sube y descarta lo que no exista.'),
    xpFila('$\\log_3 (x + 6) = 2$: pon a cuánto es igual $x + 6$ y x.', ['x + 6 =', 'x'], ['9', '3'], ['6', '8', '0'], '3 al cuadrado.', '$x = 9 - 6$.')],
    ['Ahora sí, un problema', xpFila('Un medicamento se reduce a la mitad cada 6 horas. De 80 mg, ¿cuántas mitades hasta 10 mg y cuántas horas?', ['mitades', 'horas'], ['3', '18'], ['8', '6', '24'], '80, 40, 20, 10.', '$80 \\cdot (\\tfrac12)^3 = 10$.')],
  ], 'Misma base, bajar con logaritmo o subir al exponente.');
}
;
//#archivo js/explora-alg-mundos-6-8.js
// Álgebra · mundos 6 (Álgebra de Polinomios), 7 (Parábolas y Complejos) y 8 (Raíces de Polinomios), Explora. Ejemplos propios.
{
  const P = XM.pasos;
  // Baldosas algebraicas: a cuadrados x², b barras x y c unidades.
  const tiles = (K, a, b, c, x = 24, y = 24) => Array.from({ length: Math.round(a) }, (_, i) => K.r(x + i * 60, y, 54, 54, 'fa') + K.t(x + 27 + i * 60, y + 32, 'x²', 's')).join('')
    + Array.from({ length: Math.round(b) }, (_, i) => K.r(x + i * 22, y + 64, 18, 54, 'fg') + K.t(x + 9 + i * 22, y + 96, 'x', 's')).join('') + Array.from({ length: Math.round(c) }, (_, i) => K.r(x + i * 22, y + 128, 18, 18, 'ff')).join('');
  // ---------------------------------------------------------------------------------------------------------- alg-23a
  // Fichas de álgebra: el menos voltea el color de todas y las parejas opuestas se van.
  const vVolteo = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), A = c((1.6 - v.e) * 2), gira = v.q > 0.5;
    const x2 = (x, y, t) => K.r(x, y, 30, 30, t, 4) + K.t(x + 15, y + 20, 'x²', 's'), x1 = (x, y, t) => K.r(x, y, 12, 30, t, 3), u = (x, y, t) => K.r(x, y, 12, 12, t, 2);
    let s = K.t(14, 20, 'estaba: 5x² + 2x', 's tm', 'start');
    for (let i = 0; i < 5; i++) s += K.f(i < 3 ? 1 - 0.8 * c(v.r * 1.5) : 1, x2(14 + i * 34, 28, 'fa'));
    for (let i = 0; i < 2; i++) s += x1(192 + i * 16, 28, 'fa');
    s += K.t(14, 88, gira ? 'entra volteado: −3x² + 4x − 1' : 'se quita: (3x² − 4x + 1)', 's tm', 'start');
    for (let i = 0; i < 3; i++) s += K.f(1 - 0.8 * c(v.r * 1.5), x2(14 + i * 34, 96, gira ? 'ff' : 'fa'));
    for (let i = 0; i < 4; i++) s += x1(K.lerp(124 + i * 16, 224 + i * 16, v.r), K.lerp(96, 28, v.r), gira ? 'fa' : 'ff');
    s += u(K.lerp(196, 296, v.r), K.lerp(96, 28, v.r), gira ? 'ff' : 'fa');
    s += K.f(c(v.e) * (1 - c(v.q * 3)), K.t(300, 120, '− ( )', 'B tf', 'end'));
    s += K.f(c(v.r * 2 - 1), K.t(170, 168, '2x² + 6x − 1', 'B ta') + K.t(170, 190, 'un azul y un naranja se anulan', 's tm'));
    let mal = K.t(170, 34, 'solo el primero: mal', 'tf');
    ['−3x²', '−4x', '+1'].forEach((t, i) => { mal += VV.chip(80 + i * 90, 90, t, i ? 'ff' : 'fa') + (i ? K.l(52 + i * 90, 112, 108 + i * 90, 68, 'lf gr') : ''); });
    return K.f(A, s) + K.f(c((v.e - 1.4) * 2), mal + K.t(170, 150, 'va −3x² + 4x − 1', 'b to'));
  };
  xpLec('alg-23a', [
    ['Piezas semejantes', xpMira('dibujo', 'Empecemos por la idea: solo se juntan las piezas **de la misma forma**.', { dib: (v, K) => tiles(K, v.a, v.b, v.c), v: { a: 2, b: 3, c: 1 }, alto: 180 }, [
      ['Dos cuadrados de lado x, tres barras y una unidad.', {}, '$2x^2 + 3x + 1$'],
      ['Llegan una barra y cuatro unidades.', { b: 4, c: 5 }, '$+\\ (x + 4)$'],
      ['Las barras se suman con barras; las unidades con unidades.', {}, '$2x^2 + 4x + 5$'],
      ['El cuadrado no se junta con la barra: son formas distintas.', {}, '$x^2 + x \\neq x^3$'],
      ['El **grado** es el mayor exponente: aquí, 2.', {}, '$\\text{grado } 2$'],
    ], 'Términos semejantes: la misma letra con el mismo exponente.'),
    xpMueve('Arma $(x^2 + 2x + 3) + (x^2 + 4x)$: mueve las piezas.', 300, { a: 1, b: 2, c: 3 }, [xpRegla('a', 0, 4, 'cuadrados'), xpRegla('b', 0, 8, 'barras')], { a: 2, b: 6 }, (v, K) => tiles(K, v.a, v.b, v.c), '$2x^2 + 6x + 3$.', { lee: v => `$${v.a}x^2 + ${v.b}x + 3$` })],
    ['Restar cambia todo', xpMira('dibujo', 'Segunda idea: el menos entra a **todos** los términos.', { dib: vVolteo, v: { e: 0, q: 0, r: 0 }, alto: 198 }, [
      ['Se quita un paréntesis entero.', { e: 1 }, '$-(3x^2 - 4x + 1)$'],
      ['Cada signo de adentro cambia.', { q: 1 }, '$-3x^2 + 4x - 1$'],
      ['Se juntan los semejantes.', { r: 1 }, '$2x^2 + 6x - 1$'],
      ['El error común: cambiar solo el primero.', { e: 2 }, '$-3x^2 - 4x + 1 \\ \\text{no}$'],
    ], 'Restar un polinomio es sumar su opuesto.'),
    xpFila('$(4x^2 - x + 6) - (x^2 - 3x + 2)$: pon los coeficientes.', ['x²', 'x', 'número'], ['3', '2', '4'], ['5', '−4', '8'], '$-x + 3x$ y $6 - 2$.', '$3x^2 + 2x + 4$.')],
    ['Multiplicar es llenar', xpMira('dibujo', 'Tercera idea: un producto es **un rectángulo**: cada término con cada término.', { dib: (v, K) => { const c = [['x²', '5x'], ['2x', '10']]; return c.map((f, i) => f.map((t, j) => K.f(v.n - (i * 2 + j), K.r(80 + (j ? 110 : 0), 40 + (i ? 80 : 0), j ? 70 : 110, i ? 44 : 80, ['fa', 'fg', 'fg', 'ff'][i * 2 + j]) + K.t(80 + (j ? 145 : 55), 46 + (i ? 100 : 40), t, 'b'))).join('')).join('') + K.t(135, 30, 'x', 's') + K.t(225, 30, '5', 's') + K.t(66, 84, 'x', 's') + K.t(66, 146, '2', 's'); }, v: { n: 0 }, alto: 180 }, [
      ['Un rectángulo de lados x + 5 y x + 2.', {}, '$(x + 5)(x + 2)$'],
      ['La primera parte es x por x.', { n: 1 }, '$x^2$'],
      ['x por 5 y 2 por x: son barras.', { n: 3 }, '$5x + 2x = 7x$'],
      ['Y 2 por 5, las unidades.', { n: 4 }, '$x^2 + 7x + 10$'],
      ['Los grados se suman: 1 más 1, grado 2.', {}, '$1 + 1 = 2$'],
    ], 'Multiplicar: todos con todos; el grado se suma.'),
    xpFila('$(x + 3)(x + 6)$: pon el coeficiente de x y el número.', ['de x', 'número'], ['9', '18'], ['3', '6', '36'], 'Dos barras: 6x y 3x.', '$x^2 + 9x + 18$.')],
    ['Ahora sí, un problema', xpFila('Un patio mide $x + 4$ por $x + 7$. Pon los coeficientes de su área.', ['x²', 'x', 'número'], ['1', '11', '28'], ['4', '7', '12'], 'Llena el rectángulo en cuatro partes.', '$x^2 + 11x + 28$.')],
  ], 'Se juntan semejantes; restar cambia todo; multiplicar llena un rectángulo.');

  // ---------------------------------------------------------------------------------------------------------- alg-3
  const cuadAB = (v, K) => { const a = v.a * 18, b = v.b * 18, g = 8 * v.s; return K.r(70, 14, a, a, 'fa') + K.r(70 + a + g, 14, b, a, 'fg') + K.r(70, 14 + a + g, a, b, 'fg') + K.r(70 + a + g, 14 + a + g, b, b, 'ff') + K.t(70 + a / 2, 18 + a / 2, 'a²', 'b') + K.t(70 + a + g + b / 2, 18 + a / 2, 'ab', 's') + K.t(70 + a / 2, 20 + a + g + b / 2, 'ab', 's') + K.t(70 + a + g + b / 2, 20 + a + g + b / 2, 'b²', 's'); };
  // El cubo de a + b abierto en sus ocho piezas.
  const vCubo = (v, K) => {
    const a = 2, b = 1.1, u = 29, O = [176, 212], g = 0.75 * v.s, tonos = ['fa', 'fg', 'ff', 'fo'], e = Math.round(v.e);
    let h = '';
    for (const [i, j] of [[1, 1], [1, 0], [0, 1], [0, 0]]) for (const k of [0, 1]) {
      const nb = i + j + k, o = K.iso(O, u, i ? a + g : 0, j ? a + g : 0, k ? a + g : 0);
      const ver = e === 0 || e === 4 || (e === 1 && nb === 0) || (e === 2 && nb === 1) || (e === 3 && nb >= 2);
      h += K.caja(o, u, i ? b : a, j ? b : a, k ? b : a, ver ? (e ? tonos[nb] : 'fa') : 'fc', false);
    }
    const rot = ['arista a + b', 'a³', '3a²b: tres losas', '3ab²  y  b³', '1 · 3 · 3 · 1'][e];
    return h + K.t(14, 22, rot, 'b ta', 'start') + (e === 4 ? K.t(170, 232, 'a³ + 3a²b + 3ab² + b³', 'b') : '');
  };
  xpLec('alg-3', [
    ['El cuadrado de una suma', xpMira('dibujo', 'Empecemos por la idea: el cuadrado de una suma tiene **cuatro pedazos**.', { dib: cuadAB, v: { a: 5, b: 3, s: 0 }, alto: 190 }, [
      ['Un cuadrado de lado a más b.', {}, '$(a + b)^2$'],
      ['Se corta: un cuadrado a², uno b²…', { s: 1 }, '$a^2 + b^2$'],
      ['…y dos rectángulos iguales, ab.', { s: 2 }, '$2ab$'],
      ['Olvidar los rectángulos es el error más común.', {}, '$(a + b)^2 = a^2 + 2ab + b^2$'],
      ['Con resta, los rectángulos se quitan.', {}, '$(a - b)^2 = a^2 - 2ab + b^2$'],
    ], '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$.'),
    xpFila('$(x + 9)^2$: pon el término de x y el número.', ['de x', 'número'], ['18', '81'], ['9', '36', '99'], 'Dos rectángulos de 9 por x.', '$x^2 + 18x + 81$.')],
    ['La diferencia de cuadrados', xpMira('dibujo', 'Segunda idea: suma por diferencia **cancela** lo de en medio.', { dib: (v, K) => { const A = 100, B = 40; return K.p([[40, 20], [40 + A, 20], [40 + A, 20 + A - B], [40 + A - B, 20 + A - B], [40 + A - B, 20 + A], [40, 20 + A]], 'fa') + K.r(40 + A - B, 20 + A - B, B, B, 'fc') + K.t(90, 62, 'a² − b²', 'b') + K.f(v.m, K.r(200, 16, 60, 140, 'fg') + K.t(230, 174, 'a − b', 's') + K.t(288, 90, 'a + b', 's', 'start')); }, v: { m: 0 }, alto: 180 }, [
      ['Un cuadrado de lado a, al que se le quita uno de lado b.', {}, '$a^2 - b^2$'],
      ['Se corta la L y se arma un rectángulo.', { m: 1 }, '$(a - b)(a + b)$'],
      ['Sus lados son a menos b y a más b.', {}, '$(a + b)(a - b) = a^2 - b^2$'],
      ['Sirve para cuentas: 103 por 97.', {}, '$100^2 - 3^2 = 9\\,991$'],
    ], '$(a + b)(a - b) = a^2 - b^2$.'),
    xpFila('$52 \\cdot 48$ como $(50 + 2)(50 - 2)$: pon los cuadrados y el resultado.', ['50²', '2²', 'resultado'], ['2500', '4', '2496'], ['2504', '100', '2400'], 'Resta los cuadrados.', '$2500 - 4$.')],
    ['El cubo', xpMira('dibujo', 'Tercera idea: el cubo de una suma tiene **ocho piezas** de cuatro clases.', { dib: vCubo, v: { s: 0, e: 0 }, alto: 240 }, [
      ['Un cubo de arista a más b se corta en ocho.', { s: 1 }, '$(a + b)^3$'],
      ['Primero, el cubo grande, de arista a.', { e: 1 }, '$a^3$'],
      ['Tres losas de a por a por b.', { e: 2 }, '$3a^2b$'],
      ['Tres barras de a por b por b, y el cubito.', { e: 3 }, '$3ab^2$'],
      ['En orden: uno, tres, tres, uno.', { e: 4 }, '$a^3 + 3a^2b + 3ab^2 + b^3$'],
    ], '$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$.'),
    xpFila('$(x + 4)^3$: pon los coeficientes que siguen a $x^3$.', ['x²', 'x', 'número'], ['12', '48', '64'], ['4', '16', '24'], '3 · 4, 3 · 16 y 4 al cubo.', '$x^3 + 12x^2 + 48x + 64$.')],
    ['Ahora sí, un problema', xpFila('Un lote cuadrado pasa de lado x a lado x + 8. ¿Cuánto creció su área? Pon los coeficientes de lo que se agregó.', ['de x', 'número'], ['16', '64'], ['8', '32', '24'], '$(x + 8)^2 - x^2$.', 'Dos franjas de 8x y la esquina de 64.')],
  ], 'Los productos notables son áreas y volúmenes cortados.');

  // ---------------------------------------------------------------------------------------------------------- alg-24c
  const pascal = (v, K) => { let h = ''; for (let i = 0; i < Math.round(v.f); i++) { let c = 1; for (let j = 0; j <= i; j++) { h += K.c(170 + (j - i / 2) * 44, 24 + i * 32, 14, 'fa') + K.t(170 + (j - i / 2) * 44, 29 + i * 32, c, 's'); c = c * (i - j) / (j + 1); } } return h; };
  // De cada paréntesis sale a o b: las maneras de sacar dos b.
  const vEscoge = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = i => 100 + i * 56, parejas = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
    let h = [0, 1, 2, 3].map(i => K.r(X(i) - 25, 10, 50, 28, 'fc', 8) + K.t(X(i), 29, 'a+b', 's')).join('');
    parejas.forEach((p, r) => {
      const op = r ? c(v.n - r) : c(v.e), y = 62 + r * 27;
      let f = '';
      for (let i = 0; i < 4; i++) { const b = p.includes(i); f += VV.bola(X(i), y, 11, b ? 'fg' : 'fa', b ? 'b' : 'a'); }
      h += K.f(op, f + K.t(40, y + 4, r + 1, 's tm') + (r ? '' : K.l(X(0), 40, X(0), 50, 'lm') + K.l(X(1), 40, X(1), 50, 'lm')));
    });
    h += K.f(c(v.e - 1) * c((2.6 - v.e) * 2), K.t(326, 130, '6', 'B tg', 'end'));
    return h + K.f(c((v.e - 2.4) * 2), VV.chip(170, 228, 'seis veces a²b²  →  6a²b²', 'fg'));
  };
  // El término de x³: dos paréntesis dan el 2.
  const vTermino = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = i => 46 + i * 62, e = v.e;
    let h = '';
    for (let i = 0; i < 5; i++) {
      const dos = i === 1 || i === 3;
      h += K.r(X(i) - 27, 14, 54, 30, 'fc', 8) + K.t(X(i), 34, 'x+2', 's') + K.f(c((e - 0.5) * 2), K.l(X(i), 46, X(i), 62, 'lm') + VV.bola(X(i), 76, 13, dos ? 'fg' : 'fa', dos ? '2' : 'x'));
    }
    let pat = '', k = 0;
    for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++, k++) {
      const x = 24 + (k % 5) * 62, y = 108 + Math.floor(k / 5) * 22;
      for (let i = 0; i < 5; i++) pat += K.c(x + i * 10, y, 4, i === a || i === b ? 'fG' : 'fA');
    }
    h += K.f(c((e - 1.5) * 2), pat + K.t(170, 164, '10 maneras de escoger los dos', 's tm'));
    h += K.f(c(1 - 2 * Math.abs(e - 2)), K.t(170, 196, '10 · x³ · 2²', 'b ta'));
    return h + K.f(c((e - 2.4) * 2), K.t(170, 198, '10 · 4 = 40  →  40x³', 'b tg'));
  };
  xpLec('alg-24c', [
    ['El triángulo', xpMira('dibujo', 'Empecemos por la idea: cada número es la **suma de los dos de arriba**.', { dib: pascal, v: { f: 1 }, alto: 205 }, [
      ['Arriba, en la punta, hay un 1.', { f: 1 }, '$(a + b)^0 = 1$'],
      ['Abajo, 1 y 1; luego 1, 2, 1.', { f: 3 }, '$(a + b)^2$'],
      ['1, 3, 3, 1: son los del cubo.', { f: 4 }, '$(a + b)^3$'],
      ['El 6 sale de 3 más 3.', { f: 5 }, '$1, 4, 6, 4, 1$'],
      ['Cada fila da los coeficientes de una potencia.', { f: 6 }, '$(a + b)^5$'],
    ], 'La fila n da los coeficientes de $(a + b)^n$.'),
    xpFila('La fila 5 es 1, 5, 10, 10, 5, 1. Pon los cuatro primeros de la fila 6.', ['1.º', '2.º', '3.º', '4.º'], ['1', '6', '15', '20'], ['10', '11', '5'], 'Suma vecinos: 1 + 5, 5 + 10, 10 + 10.', '1, 6, 15, 20.')],
    ['Por qué salen esos números', xpMira('dibujo', 'Segunda idea: cuentan **de cuántas maneras** se escogen los paréntesis.', { dib: vEscoge, v: { e: 0, n: 0 }, alto: 244 }, [
      ['Cuatro paréntesis iguales. De cada uno sale a o b.', {}, '$(a + b)^4$'],
      ['Para tener a²b² se escoge b en dos de los cuatro.', { e: 1 }, '$\\binom42$'],
      ['Hay 6 maneras de escoger dos de cuatro.', { n: 6, e: 2 }, '$\\binom42 = \\tfrac{4 \\cdot 3}{2} = 6$'],
      ['Por eso el coeficiente es 6.', { e: 3 }, '$6a^2b^2$'],
    ], 'El coeficiente de $a^{n-k}b^k$ es $\\binom{n}{k}$.'),
    xpFila('Pon cada combinación.', ['C(5, 2)', 'C(7, 1)', 'C(6, 3)'], ['10', '7', '20'], ['18', '30', '6'], '5·4/2; siete; 6·5·4/6.', '10, 7 y 20.')],
    ['Un término suelto', xpMira('dibujo', 'Tercera idea: no hace falta abrir todo para hallar **un término**.', { dib: vTermino, v: { e: 0 }, alto: 210 }, [
      ['Queremos el de x al cubo.', { e: 0.01 }, '$(x + 2)^5$'],
      ['Los exponentes suman 5: el 2 va dos veces.', { e: 1 }, '$3 + 2 = 5$'],
      ['Las maneras por los factores.', { e: 2 }, '$\\binom52 x^3 \\cdot 2^2$'],
      ['El coeficiente es 40, no 10: el 2 también cuenta.', { e: 3 }, '$40x^3$'],
    ], 'Término: $\\binom{n}{k}a^{n-k}b^k$; no olvides la potencia de b.'),
    xpFila('En $(x + 3)^4$, el término con $x^2$: pon las maneras, $3^2$ y el coeficiente.', ['maneras', '3²', 'coeficiente'], ['6', '9', '54'], ['4', '12', '36'], 'Dos de cuatro; y el 3 va dos veces.', '$6 \\cdot 9 = 54$.')],
    ['Ahora sí, un problema', xpFila('De 8 bailarines se eligen 2 para abrir el show. ¿Cuántas parejas hay? ¿Y si se eligen 6?', ['2 de 8', '6 de 8'], ['28', '28'], ['56', '16', '48'], 'Elegir 6 es dejar 2 por fuera.', '$\\binom82 = \\binom86 = 28$.')],
  ], 'Pascal cuenta maneras de escoger: esos son los coeficientes.');

  // ---------------------------------------------------------------------------------------------------------- alg-24b
  const rectF = (v, K) => { const p = Math.round(v.p), q = Math.round(v.q), u = 18, X = 80; return K.r(60, 30, X, X, 'fa') + K.t(100, 74, 'x²', 'b') + Array.from({ length: p }, (_, i) => K.r(60 + X + i * u, 30, u, X, 'fg')).join('') + Array.from({ length: q }, (_, i) => K.r(60, 30 + X + i * u, X, u, 'fg')).join('') + XM.reja(K, 60 + X, 30 + X, p, q, u, 'ff'); };
  // Antes de buscar: reconocer la figura que ya se conoce.
  const vReconoce = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), A = 120, B = 46, d = A - B;
    let h = K.f(c((1.5 - v.e) * 2), K.r(100, 30, A, d, 'fa', 2) + K.r(100, 30 + d, d, B, 'fa', 2) + `<rect class="xf fn d" x="${100 + d}" y="${30 + d}" width="${B}" height="${B}"/>` +
      K.t(100 + d + B / 2, 30 + d + B / 2 + 5, 'b²', 'tm') + K.cota(100, 160, 220, 160, 'a', 'ta') + K.t(170, 200, 'a² − b² = (a − b)(a + b)', 'b'));
    h += K.f(ver(2), K.r(100, 30, d, d, 'fg', 2) + K.r(100 + d, 30, B, d, 'ff', 2) + K.r(100, 30 + d, d, B, 'ff', 2) + K.r(100 + d, 30 + d, B, B, 'fz', 2) +
      K.t(100 + d / 2, 30 + d / 2 + 5, '(a−b)²') + K.cota(100, 160, 220, 160, 'a', 'ta') + K.t(170, 200, 'a² − 2ab + b² = (a − b)²', 'b'));
    const q = c(v.q), x1 = K.lerp(24, 54, q), x2 = K.lerp(214, 194, q);
    h += K.f(c((v.e - 2.5) * 2), K.r(x1, 40, 140, 90, 'fa', 3) + K.r(x2, 40, 90, 90, 'fg', 3) + K.t(x1 + 70, 90, 'x² · (x+2)', '') + K.t(x2 + 45, 90, '5 · (x+2)', '') +
      K.l(x1 - 8, 40, x1 - 8, 130, 'lf gr') + K.f(1 - q, K.l(x2 - 8, 40, x2 - 8, 130, 'lf gr')) + K.t(x1 + 70, 152, 'x²', 's ta') + K.t(x2 + 45, 152, '5', 's tg') + K.t(170, 28, 'las dos miden x + 2 de alto', 's tf') +
      K.t(170, 200, q > 0.5 ? '(x + 2)(x² + 5)' : 'x²(x + 2) + 5(x + 2)', 'b'));
    return h;
  };
  xpLec('alg-24b', [
    ['Factor común', xpMira('dibujo', 'Empecemos por la idea: factorizar es hallar **los lados** del área.', { dib: (v, K) => K.r(40, 40, 120, 60, 'fa') + K.t(100, 76, '6x²', 'b') + K.r(160 + v.s * 20, 40, 80, 60, 'fg') + K.t(200 + v.s * 20, 76, '4x', 'b') + K.f(1 - v.s, K.t(26, 76, '2x', 's') + K.t(140, 126, '3x + 2', 'b ta')), v: { s: 1 }, alto: 140 }, [
      ['Dos áreas: 6x² y 4x.', {}, '$6x^2 + 4x$'],
      ['Comparten una altura: 2x es el mayor factor de las dos.', { s: 0 }, '$2x$'],
      ['Los largos son 3x y 2.', {}, '$6x^2 + 4x = 2x(3x + 2)$'],
      ['Se comprueba multiplicando de vuelta.', {}, '$2x \\cdot 3x + 2x \\cdot 2$'],
    ], 'Saca el mayor factor que tienen todos.'),
    xpFila('$15x^3 - 10x^2 = \\square(\\square x - \\square)$: pon las piezas.', ['afuera', 'de x', 'número'], ['5x²', '3', '2'], ['5x', '10', '15'], '¿Qué divide a los dos, en número y en x?', '$5x^2(3x - 2)$.')],
    ['Trinomio', xpMira('dibujo', 'Segunda idea: dos números que **sumen** las barras y **multipliquen** las unidades.', { dib: rectF, v: { p: 1, q: 5 }, alto: 220 }, [
      ['x² + 6x + 8. Con 1 y 5 barras salen cinco unidades: no.', {}, '$1 \\cdot 5 = 5$'],
      ['Con 2 y 4: ocho unidades. Cierra justo.', { p: 4, q: 2 }, '$4 \\cdot 2 = 8$'],
      ['Los lados son x + 4 y x + 2.', {}, '$(x + 4)(x + 2)$'],
      ['Suman 6 y multiplican 8.', {}, '$x^2 + 6x + 8$'],
      ['Con unidades negativas, los signos son distintos.', {}, '$x^2 + x - 6 = (x + 3)(x - 2)$'],
    ], '$x^2 + sx + m$: busca dos que sumen s y multipliquen m.'),
    xpMueve('Factoriza $x^2 + 8x + 15$: reparte las 8 barras hasta tener 15 unidades (la mayor al lado).', 300, { p: 1, q: 1 }, [xpRegla('p', 1, 7, 'barras al lado'), xpRegla('q', 1, 5, 'barras abajo')], { p: 5, q: 3 }, rectF, '$(x + 5)(x + 3)$.', { lee: v => `$x^2 + ${v.p + v.q}x + ${v.p * v.q}$` })],
    ['Reconocer patrones', xpMira('dibujo', 'Tercera idea: antes de buscar, mira si es un **notable** o si se puede **agrupar**.', { dib: vReconoce, v: { e: 0, q: 0 }, alto: 216 }, [
      ['Dos cuadrados que se restan.', { e: 1 }, '$a^2 - b^2$'],
      ['Dos cuadrados y el doble producto: cuadrado perfecto.', { e: 2 }, '$(a - b)^2$'],
      ['Cuatro términos: de a dos.', { e: 3 }, '$x^2(x + 2) + 5(x + 2)$'],
      ['El paréntesis repetido sale.', { q: 1 }, '$(x + 2)(x^2 + 5)$'],
    ], 'Primero factor común; luego notables; luego trinomio o agrupar.'),
    xpFila('Pon cada factorización.', ['x² − 64', 'x² + 10x + 25'], ['(x+8)(x−8)', '(x+5)²'], ['(x−8)²', '(x+5)(x−5)'], '¿Hay término con x? ¿Es el doble producto?', 'Diferencia de cuadrados y cuadrado perfecto.')],
    ['Ahora sí, un problema', xpMueve('El área de un salón es $x^2 + 9x + 14$. Halla sus lados repartiendo las 9 barras.', 300, { p: 1, q: 1 }, [xpRegla('p', 1, 8, 'barras al lado'), xpRegla('q', 1, 5, 'barras abajo')], { p: 7, q: 2 }, rectF, '$(x + 7)(x + 2)$.', { lee: v => `$x^2 + ${v.p + v.q}x + ${v.p * v.q}$` })],
  ], 'Factorizar: del área a los lados.');

  // ---------------------------------------------------------------------------------------------------------- alg-23c
  const plano = (v, K) => { const p = XM.plano(K, -8.7, 8.7, -5, 5, { H: 190 }); return p.s + K.ar(p.X(0), p.Y(0), p.X(v.a), p.Y(v.b), 'la gr') + (v.c != null ? K.f(v.k ?? 1, K.ar(p.X(0), p.Y(0), p.X(v.c), p.Y(v.d), 'lf gr')) : '') + K.t(14, 24, v.p || '', 'b ta', 'start'); };
  // Sumar es encadenar flechas; multiplicar, una tabla de cuatro casillas.
  const vComplejo = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 7, -2, 4, { H: 200 }), q = c(v.q);
    const bx = K.lerp(0, 2, q), by = K.lerp(0, 3, q);
    let h = K.f(c((1.5 - v.e) * 2), P.s + K.ar(P.X(0), P.Y(0), P.X(2), P.Y(3), 'la gr') + K.ar(P.X(bx), P.Y(by), P.X(bx + 4), P.Y(by - 1), 'lg gr') + K.t(P.X(2) - 8, P.Y(3) - 6, '2+3i', 's ta', 'end') +
      K.t(P.X(bx + 4) - 4, P.Y(by - 1) + 20, '4−i', 's tg') + K.f(c(q * 2 - 1), K.ar(P.X(0), P.Y(0), P.X(6), P.Y(2), 'lf gr') + K.c(P.X(6), P.Y(2), 5, 'fF') + K.t(P.X(6) - 6, P.Y(2) - 10, '6+2i', 'tf', 'end')));
    const cel = [[0, 0, '8', 'fa'], [1, 0, '−2i', 'fg'], [0, 1, '12i', 'fg'], [1, 1, v.e > 2.5 ? '+3' : '−3i²', v.e > 2.5 ? 'fa' : 'ff']];
    let t = K.t(130, 34, '4', 'b') + K.t(230, 34, '−i', 'b') + K.t(62, 78, '2', 'b') + K.t(62, 134, '3i', 'b');
    cel.forEach(([i, j, s, tono]) => { t += K.r(82 + i * 100, 46 + j * 56, 96, 52, tono, 8) + K.t(130 + i * 100, 77 + j * 56, s, 'b'); });
    h += K.f(c((v.e - 1.4) * 2), t);
    h += K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 188, 'i² = −1, así que −3i² = 3', 'tg'));
    return h + K.f(c((v.e - 3.4) * 2), K.t(120, 188, '8 + 3 = 11', 'b ta') + K.t(240, 188, '10i', 'b tg'));
  };
  xpLec('alg-23c', [
    ['Un número que gira', xpMira('dibujo', 'Empecemos por la idea: multiplicar por **i** es girar un cuarto de vuelta.', { dib: plano, v: { a: 3, b: 0, p: '3' }, alto: 200 }, [
      ['El 3, sobre el eje real.', {}, '$3 = 3 + 0i$'],
      ['Por i: gira 90 grados y queda en 3i.', { a: 0, b: 3, p: '3i' }, '$3 \\cdot i = 3i$'],
      ['Otra vez por i: llega a −3.', { a: -3, b: 0, p: '−3' }, '$3i^2 = -3$'],
      ['Por eso i al cuadrado es −1.', {}, '$i^2 = -1$'],
      ['Un giro más, −3i; con el cuarto giro vuelve al 3.', { a: 0, b: -3, p: '−3i' }, '$i^3 = -i, \\ i^4 = 1$'],
    ], '$i^2 = -1$; las potencias de i se repiten de cuatro en cuatro.'),
    xpFila('Pon cada potencia.', ['i⁶', 'i¹¹', 'i²⁰'], ['−1', '−i', '1'], ['i', '0'], 'Mira el residuo entre 4: 2, 3 y 0.', '$i^2$, $i^3$ e $i^0$.')],
    ['Sumar y multiplicar', xpMira('dibujo', 'Segunda idea: se suma **por partes** y se multiplica **como binomios**.', { dib: vComplejo, v: { e: 0, q: 0 }, alto: 202 }, [
      ['Real con real e imaginaria con imaginaria.', { q: 1 }, '$6 + 2i$'],
      ['El producto: todos con todos.', { e: 2 }, '$8 - 2i + 12i - 3i^2$'],
      ['Como i² es −1, el último se vuelve +3.', { e: 3 }, '$-3i^2 = 3$'],
      ['Por último se juntan las partes.', { e: 4 }, '$11 + 10i$'],
    ], 'Multiplica normal y cambia $i^2$ por $-1$.'),
    xpFila('$(1 + 2i)(3 + i)$: pon la parte real y la imaginaria.', ['real', 'imaginaria'], ['1', '7'], ['3', '5', '2'], '$3 + i + 6i + 2i^2$.', '$1 + 7i$.')],
    ['Conjugado y tamaño', xpMira('dibujo', 'Tercera idea: el **conjugado** es el reflejo; el **módulo**, el largo.', { dib: plano, v: { a: 4, b: 3, c: 4, d: 3, k: 0, p: '4 + 3i' }, alto: 200 }, [
      ['Aquí está el número 4 + 3i.', {}, '$z = 4 + 3i$'],
      ['Su reflejo sobre el eje real es el conjugado.', { d: -3, k: 1 }, '$\\bar z = 4 - 3i$'],
      ['El largo sale por Pitágoras.', {}, '$|z| = \\sqrt{16 + 9} = 5$'],
      ['Un número por su conjugado da el largo al cuadrado: real.', {}, '$z\\bar z = 25$'],
      ['Con eso se divide: se multiplica por el conjugado de abajo.', {}, '$\\tfrac1z = \\tfrac{\\bar z}{25}$'],
    ], '$z\\bar z = |z|^2$: así se quita i del denominador.'),
    xpFila('$z = 5 - 12i$. Pon la parte imaginaria del conjugado, $|z|^2$ y $|z|$.', ['imag.', '|z|²', '|z|'], ['12', '169', '13'], ['−12', '17', '119'], 'Refleja; luego 25 más 144.', '$\\bar z = 5 + 12i$ y $|z| = 13$.')],
    ['Ahora sí, un problema', xpMueve('Un dron mira hacia $2 + 4i$. Lo multiplican por i (gira 90°). Lleva la flecha roja a donde apunta.', 290, { a: 2, b: 4, c: 2, d: 4 }, [xpRegla('c', -5, 5, 'real'), xpRegla('d', -5, 5, 'imaginaria')], { c: -4, d: 2 }, plano, '$i(2 + 4i) = 2i + 4i^2 = -4 + 2i$.', { lee: v => `$${v.c} ${v.d < 0 ? '-' : '+'} ${Math.abs(v.d)}i$` })],
  ], 'Los complejos viven en un plano; i gira un cuarto de vuelta.');

  // ---------------------------------------------------------------------------------------------------------- alg-1
  const bal = (v, K) => K.l(40, 130, 300, 130, 'gr') + K.p([[170, 130], [150, 165], [190, 165]], 'fk') + XM.bolas(K, 60, 112, v.x, 'fa', 30, 13) + XM.bolas(K, 60, 84, v.u, 'fg', 20, 8) + XM.bolas(K, 200, 112, v.y, 'fa', 30, 13) + XM.bolas(K, 200, 84, Math.min(6, v.w), 'fg', 20, 8) + XM.bolas(K, 200, 62, Math.max(0, v.w - 6), 'fg', 20, 8) + K.t(170, 30, v.p, 'b ta');
  // Media x y un tercio de x son cinco sextos; juntos miden 10.
  const vSextos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), W = 48, X = i => 26 + i * W;
    let h = K.t(26, 26, 'la barra entera es x', 's tm', 'start'), arr = '';
    for (let i = 0; i < 6; i++) arr += K.r(X(i), 36, W - 2, 32, 'fc', 5) + (v.e > 2.5 ? K.t(X(i) + 23, 57, v.e > 2.5 ? 2 : '', 'b') : '');
    h += K.f(c(1 - v.e), K.r(26, 36, 286, 32, 'fc', 5) + K.t(170, 57, 'x', 'b')) + K.f(c(v.e), arr);
    let ab = '';
    for (let i = 0; i < 5; i++) ab += K.r(X(i), 108, W - 2, 32, i < 3 ? 'fa' : 'fg', 5) + (v.e > 2.5 ? K.t(X(i) + 23, 129, 2) : '');
    h += K.f(c(v.e), ab + K.t(98, 98, 'x/2 = 3 sextos', 's ta') + K.t(218, 98, 'x/3 = 2 sextos', 's tg') + K.cota(26, 152, 264, 152, 'juntos miden 10', ''));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 200, '× 6:  3x + 2x = 60', 'b ta'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 3)), K.t(170, 200, '5x = 60: cada sexto de 5x vale 10', 'tg'));
    return h + K.f(c((v.e - 3.4) * 2), K.t(170, 202, 'x = 6 · 2 = 12', 'B to'));
  };
  xpLec('alg-1', [
    ['La balanza', xpMira('dibujo', 'Empecemos por la idea: una ecuación es una **balanza en equilibrio**.', { dib: bal, v: { x: 3, u: 2, y: 1, w: 8, p: '3x + 2 = x + 8' }, alto: 175 }, [
      ['Tres cajas iguales y 2 bolitas pesan como una caja y 8 bolitas.', {}, '$3x + 2 = x + 8$'],
      ['Quitamos una caja de cada lado: sigue en equilibrio.', { x: 2, y: 0, p: '2x + 2 = 8' }, '$2x + 2 = 8$'],
      ['Quitamos 2 bolitas de cada lado.', { u: 0, w: 6, p: '2x = 6' }, '$2x = 6$'],
      ['Repartimos: cada caja pesa tres bolitas.', { x: 1, w: 3, p: 'x = 3' }, '$x = 3$'],
    ], 'Lo que se hace a un lado se hace al otro.'),
    xpFila('$5x + 4 = 2x + 19$: pon lo que queda en cada paso.', ['3x =', 'x ='], ['15', '5'], ['23', '7', '3'], 'Quita 2x de cada lado y después 4.', '$3x = 15$, $x = 5$.')],
    ['Paréntesis y fracciones', xpMira('dibujo', 'Segunda idea: primero se abren paréntesis y se **quitan denominadores**.', { dib: vSextos, v: { e: 0 }, alto: 214 }, [
      ['Medios y tercios: el común es 6.', { e: 1 }, '$\\text{mcm}(2, 3) = 6$'],
      ['Todo por 6, los dos lados completos.', { e: 2 }, '$3x + 2x = 60$'],
      ['Después se juntan las x.', { e: 3 }, '$5x = 60$'],
      ['Y se reparte: 12.', { e: 4 }, '$x = 12$'],
    ], 'Multiplica todos los términos por el mcm.'),
    xpFila('$\\tfrac{x}{4} + \\tfrac{x}{6} = 5$: pon el mcm, las x juntas y x.', ['mcm', '? · x = 60', 'x'], ['12', '5', '12'], ['24', '10', '6'], '3x más 2x.', '$5x = 60$.')],
    ['Una, ninguna o todas', xpMira('dibujo', 'Tercera idea: dos rectas se cruzan **una vez, nunca o siempre**.', { dib: (v, K) => { const p = XM.plano(K, -4, 4, -4, 6, { H: 180 }); return p.s + XM.curva(K, p, x => x + 1, 'la gr') + XM.curva(K, p, x => v.m * x + v.b, 'lf gr d'); }, v: { m: -1, b: 3 }, alto: 190 }, [
      ['Cada lado es una recta. Se cruzan en un punto: una solución.', {}, '$x + 1 = -x + 3$'],
      ['Paralelas: nunca se encuentran. Ninguna solución.', { m: 1, b: 4 }, '$x + 1 = x + 4$'],
      ['La misma recta: todos los números sirven.', { m: 1, b: 1 }, '$x + 1 = x + 1$'],
      ['Al despejar sale algo falso o algo siempre cierto.', {}, '$1 = 4 \\ \\text{o} \\ 1 = 1$'],
    ], 'Falso: ninguna. Siempre cierto: todas.'),
    xpFila('Pon cuántas soluciones tiene cada una.', ['2x + 3 = 2x', '4x = x + 9', '2(x+1) = 2x+2'], ['ninguna', 'una', 'todas'], ['dos'], 'Quita las x iguales y mira lo que queda.', 'Queda 3 = 0; 3x = 9; y 2 = 2.')],
    ['Ahora sí, un problema', xpFila('Tres cuerdas miden 96 m: la segunda es el doble de la primera y la tercera, 6 m más que la segunda. Halla las tres.', ['1.ª', '2.ª', '3.ª'], ['18', '36', '42'], ['24', '30', '32'], '$x + 2x + (2x + 6) = 96$.', '$5x = 90$, $x = 18$.')],
  ], 'Equilibrio: lo mismo a los dos lados hasta dejar sola la x.');

  // ---------------------------------------------------------------------------------------------------------- alg-4a
  const par = (v, K) => { const p = XM.plano(K, -6, 6, -5, 7, { H: 200 }); return p.s + XM.curva(K, p, x => v.a * (x - v.h) ** 2 + v.k) + K.c(p.X(v.h), p.Y(v.k), 6, 'fF') + K.l(p.X(v.h), 8, p.X(v.h), 192, 'lf d'); };
  xpLec('alg-4a', [
    ['Mover la parábola', xpMira('dibujo', 'Empecemos por la idea: toda parábola es **x² movida y estirada**.', { dib: par, v: { a: 1, h: 0, k: 0 }, alto: 210 }, [
      ['La más simple: vértice en el origen.', {}, '$y = x^2$'],
      ['Sube o baja con k.', { k: -3 }, '$y = x^2 - 3$'],
      ['Se corre con h: hacia el 2, aunque se escriba menos 2.', { h: 2 }, '$y = (x - 2)^2 - 3$'],
      ['Con a negativa se voltea.', { a: -0.5, k: 4 }, '$y = -\\tfrac12(x - 2)^2 + 4$'],
      ['El vértice siempre es (h, k) y el eje, x = h.', {}, '$V = (h, k)$'],
    ], '$y = a(x - h)^2 + k$: vértice $(h, k)$.'),
    xpMueve('Lleva el vértice a $(-3, 2)$ con a = 1.', 300, { a: 1, h: 0, k: 0 }, [xpRegla('h', -4, 4, 'h'), xpRegla('k', -4, 4, 'k')], { h: -3, k: 2 }, par, '$y = (x + 3)^2 + 2$.', { lee: v => `$y = (x ${v.h < 0 ? '+' : '-'} ${Math.abs(v.h)})^2 ${v.k < 0 ? '-' : '+'} ${Math.abs(v.k)}$` })],
    ['Completar el cuadrado', xpMira('dibujo', 'Segunda idea: de la forma general se llega al vértice **completando el cuadrado**.', { dib: (v, K) => { const u = 20; return K.r(60, 20, 80, 80, 'fa') + K.t(100, 64, 'x²', 'b') + [0, 1, 2].map(i => K.r(140 + i * u, 20, u, 80, 'fg') + K.r(60, 100 + i * u, 80, u, 'fg')).join('') + K.f(v.c, XM.reja(K, 140, 100, 3, 3, u, 'ff')); }, v: { c: 0 }, alto: 180 }, [
      ['x² + 6x: un cuadrado y seis barras, tres por lado.', {}, '$x^2 + 6x$'],
      ['Falta la esquina: 3 por 3.', { c: 1 }, '$+\\ 9$'],
      ['Con ella es un cuadrado de lado x + 3.', {}, '$x^2 + 6x + 9 = (x + 3)^2$'],
      ['Si se agregó 9, hay que quitarlo.', {}, '$x^2 + 6x + 5 = (x + 3)^2 - 4$'],
      ['El atajo: el vértice está en menos b sobre dos a.', {}, '$h = -\\tfrac{b}{2a}$'],
    ], 'La mitad de b, al cuadrado, completa; y $h = -\\tfrac{b}{2a}$.'),
    xpFila('$y = x^2 - 8x + 10$: pon h y k.', ['h', 'k'], ['4', '−6'], ['−4', '10', '26'], 'La mitad de 8; y evalúa ahí: 16 − 32 + 10.', '$(x - 4)^2 - 6$.')],
    ['Máximo o mínimo', xpMira('dibujo', 'Tercera idea: el vértice es el punto **más alto o más bajo**.', { dib: (v, K) => { const p = XM.plano(K, 0, 10, 0, 30, { H: 190, gy: 5 }); return p.s + XM.curva(K, p, x => x * (10 - x)) + K.c(p.X(v.x), p.Y(v.x * (10 - v.x)), 6, 'fA') + K.l(p.X(v.x), p.Y(0), p.X(v.x), p.Y(v.x * (10 - v.x)), 'la'); }, v: { x: 1 }, alto: 200 }, [
      ['Con 20 m de malla se cercan rectángulos: lados x y 10 − x.', {}, '$A = x(10 - x)$'],
      ['Con x = 1, área 9.', {}, '$1 \\cdot 9$'],
      ['Con 3, área 21.', { x: 3 }, '$3 \\cdot 7$'],
      ['En la mitad, la mayor: un cuadrado de 25.', { x: 5 }, '$5 \\cdot 5 = 25$'],
      ['Después baja igual: es simétrica.', { x: 8 }, '$8 \\cdot 2 = 16$'],
    ], 'Si a < 0, el vértice es el máximo; si a > 0, el mínimo.'),
    xpMueve('La ganancia es $x(8 - x)$. Lleva el punto a la ganancia **máxima**.', 260, { x: 1 }, [xpRegla('x', 0, 8, 'x')], { x: 4 }, (v, K) => { const p = XM.plano(K, 0, 8, 0, 18, { H: 190, gy: 3 }); return p.s + XM.curva(K, p, x => x * (8 - x)) + K.c(p.X(v.x), p.Y(v.x * (8 - v.x)), 6, 'fA'); }, 'En la mitad de 0 y 8.', { lee: v => `$${v.x} \\cdot ${8 - v.x} = ${v.x * (8 - v.x)}$` })],
    ['Ahora sí, un problema', xpFila('Una pelota va a altura $h = -5t^2 + 20t$. ¿En qué segundo llega más alto y a cuántos metros?', ['segundo', 'altura'], ['2', '20'], ['4', '10', '40'], '$t = -\\tfrac{20}{2(-5)}$.', '$-5 \\cdot 4 + 40 = 20$ m.')],
  ], 'Vértice y eje: con ellos se dibuja y se optimiza.');

  // ---------------------------------------------------------------------------------------------------------- alg-4
  const rz = (v, K) => { const p = XM.plano(K, -5, 5, -6, 8, { H: 200, gy: 2 }); return p.s + XM.curva(K, p, x => (x - v.r) * (x - v.s)) + K.c(p.X(v.r), p.Y(0), 6, 'fA') + K.c(p.X(v.s), p.Y(0), 6, 'fA'); };
  const ck = (v, K) => { const p = XM.plano(K, -5, 5, -6, 8, { H: 200, gy: 2 }), d = 4 - v.c; return p.s + XM.curva(K, p, x => x * x - 4 + v.c) + (d > -0.01 ? [1, -1].map(s => K.c(p.X(s * Math.sqrt(Math.max(0, d))), p.Y(0), 6, 'fA')).join('') : ''); };
  // Completar el cuadrado: falta la esquina de 3 × 3.
  const vEsquina = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = 104, t = 54, x0 = 92, y0 = 20;
    let a = K.r(x0, y0, X, X, 'fa', 2) + K.t(x0 + X / 2, y0 + X / 2 + 5, 'x²', 'b') + K.r(x0 + X, y0, t, X, 'fg', 2) + K.t(x0 + X + t / 2, y0 + X / 2 + 5, '3x') + K.r(x0, y0 + X, X, t, 'fg', 2) + K.t(x0 + X / 2, y0 + X + t / 2 + 5, '3x');
    a += `<rect class="xf fn d" x="${x0 + X}" y="${y0 + X}" width="${t}" height="${t}"/>`;
    a += K.f(c(v.e - 1), K.r(x0 + X, y0 + X, t, t, 'ff', 2) + K.t(x0 + X + t / 2, y0 + X + t / 2 + 5, '9'));
    let h = K.f(c((2.6 - v.e) * 2), a + K.t(170, 204, v.e > 1.5 ? '(x + 3)² = −2 + 9 = 7' : 'x² + 6x = −2', 'b'));
    const L = XM.linea(K, -7, 1, 110), r = Math.sqrt(7);
    h += K.f(c((v.e - 2.5) * 2) * c((4.6 - v.e) * 2), L.s + K.c(L.X(-3), 110, 6, 'fM') + K.ar(L.X(-3), 80, L.X(-3 + r), 80, 'la gr') + K.ar(L.X(-3), 80, L.X(-3 - r), 80, 'lg gr') + K.t(L.X(-3 + r / 2), 70, '+√7', 'ta') +
      K.t(L.X(-3 - r / 2), 70, '−√7', 'tg') + K.f(c(v.e - 3), K.c(L.X(-3 + r), 110, 7, 'fA') + K.c(L.X(-3 - r), 110, 7, 'fG') + K.t(170, 170, 'x = −3 ± √7', 'B ta')) + K.t(170, 30, 'x + 3 = ±√7', 'b'));
    return h + K.f(c((v.e - 4.4) * 2), VV.chip(170, 90, 'x = (−b ± √(b² − 4ac)) / 2a', 'fa') + K.t(170, 140, 'los mismos pasos, con letras', 's tm'));
  };
  xpLec('alg-4', [
    ['Donde toca el piso', xpMira('dibujo', 'Empecemos por la idea: resolver es hallar **dónde corta el eje x**.', { dib: rz, v: { r: -1, s: 3 }, alto: 210 }, [
      ['Esta parábola corta en −1 y en 3.', {}, '$x = -1, \\ x = 3$'],
      ['Sus factores dicen lo mismo.', {}, '$(x + 1)(x - 3) = 0$'],
      ['Un producto da 0 si algún factor es 0.', {}, '$x + 1 = 0 \\ \\text{o} \\ x - 3 = 0$'],
      ['Abierto: x² − 2x − 3 = 0.', {}, '$x^2 - 2x - 3 = 0$'],
    ], 'Factoriza e iguala cada factor a 0.'),
    xpMueve('Mueve los cortes a las soluciones de $x^2 - x - 6 = 0$ (la menor primero).', 300, { r: -1, s: 1 }, [xpRegla('r', -4, 0, 'menor'), xpRegla('s', 0, 4, 'mayor')], { r: -2, s: 3 }, rz, '$(x + 2)(x - 3)$.', { lee: v => `$x^2 ${-(v.r + v.s) < 0 ? '-' : '+'} ${Math.abs(v.r + v.s)}x ${v.r * v.s < 0 ? '-' : '+'} ${Math.abs(v.r * v.s)}$` })],
    ['Cuántas hay', xpMira('dibujo', 'Segunda idea: el **discriminante** cuenta los cortes.', { dib: ck, v: { c: 0 }, alto: 210 }, [
      ['x² − 4: corta dos veces.', {}, '$b^2 - 4ac = 16 > 0$'],
      ['Si sube, los cortes se acercan.', { c: 3 }, '$b^2 - 4ac = 4$'],
      ['Al tocar apenas, es una sola solución.', { c: 4 }, '$b^2 - 4ac = 0$'],
      ['Más arriba ya no toca: no hay reales.', { c: 6 }, '$b^2 - 4ac < 0$'],
    ], '$b^2 - 4ac$: positivo, dos; cero, una; negativo, ninguna real.'),
    xpMueve('Sube la parábola $x^2 - 4 + c$ hasta que tenga **una sola** solución.', 270, { c: 0 }, [xpRegla('c', 0, 8, 'c')], { c: 4 }, ck, 'Queda $x^2 = 0$.', { lee: v => `$b^2 - 4ac = ${16 - 4 * v.c}$` })],
    ['La fórmula', xpMira('dibujo', 'Tercera idea: completar el cuadrado **una vez para siempre** da la fórmula.', { dib: vEsquina, v: { e: 0 }, alto: 216 }, [
      ['No hay dos enteros que multipliquen 2 y sumen 6.', { e: 1 }, '$x^2 + 6x + 2 = 0$'],
      ['Entonces se completa el cuadrado.', { e: 2 }, '$x^2 + 6x + 9 = 7$'],
      ['Dos raíces: con más y con menos.', { e: 3 }, '$\\pm\\sqrt7$'],
      ['Y se despeja la x.', { e: 4 }, '$x = -3 \\pm \\sqrt7$'],
      ['Con letras sale la fórmula general.', { e: 5 }, '$x = \\tfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$'],
    ], '$x = \\tfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.'),
    xpFila('$2x^2 - 7x + 3 = 0$: pon el discriminante y las raíces de menor a mayor.', ['b² − 4ac', 'menor', 'mayor'], ['25', '1/2', '3'], ['73', '−3', '2'], '$49 - 24$; y $\\tfrac{7 \\pm 5}{4}$.', '$x = \\tfrac12$ y $x = 3$.')],
    ['Ahora sí, un problema', xpFila('Un huerto mide 3 m más de largo que de ancho y tiene 40 m². Halla ancho y largo.', ['ancho', 'largo'], ['5', '8'], ['−8', '10', '4'], '$x(x + 3) = 40$; una raíz no sirve de medida.', '$(x - 5)(x + 8) = 0$.')],
  ], 'Las raíces son los cortes: factor, cuadrado o fórmula.');

  // ---------------------------------------------------------------------------------------------------------- alg-23b
  // Dividir x² + 5x + 8 entre x + 2: armar un rectángulo de ancho x + 2 y ver qué sobra.
  const vReparte = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), X = 96, u = 18, x0 = 52, y0 = 22;
    let h = K.cota(x0, 180, x0 + X + 2 * u, 180, 'ancho x + 2', 'ta');
    h += K.f(c(v.e), K.r(x0, y0, X - 1, X - 1, 'fa', 2) + K.t(x0 + X / 2, y0 + X / 2 + 5, 'x²', 'b') + [0, 1].map(i => K.r(x0 + X + i * u, y0, u - 1, X - 1, 'fg', 2)).join('') + K.t(x0 - 8, y0 + X / 2 + 5, 'x', 'b ta', 'end'));
    const q = c(v.q);
    let sueltas = '';
    for (let i = 0; i < 3; i++) sueltas += K.r(K.lerp(222, x0, q), K.lerp(30 + i * 22, y0 + X + i * u, q), X - 1, u - 1, 'fg', 2);
    for (let i = 0; i < 8; i++) {
      const entra = i < 6, x = entra ? K.lerp(222 + (i % 4) * 21, x0 + X + (i % 2) * u, q) : 222 + (i % 4) * 21, y = entra ? K.lerp(104 + Math.floor(i / 4) * 21, y0 + X + Math.floor(i / 2) * u, q) : 104 + Math.floor(i / 4) * 21;
      sueltas += K.r(x, y, u - 1, u - 1, !entra && v.e > 3.5 ? 'ff' : 'fc', 2);
    }
    h += K.f(c(v.e - 1), sueltas);
    h += K.f(c(q), K.t(x0 - 8, y0 + X + 32, '+ 3', 'b tg', 'end'));
    h += K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(272, 160, 'faltan 3x + 8', 's tm'));
    h += K.f(c((v.e - 3.5) * 2) * c((4.6 - v.e) * 2), K.t(268, 160, 'sobran 2', 'tf'));
    return h + K.f(c((v.e - 4.4) * 2), K.t(170, 222, 'x² + 5x + 8 = (x + 2)(x + 3) + 2', 'b'));
  };
  // Los grados se restan.
  const vGrados = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), base = 160, H = 24;
    const torre = (x, n, tono, rot, val) => { let s = ''; for (let i = 0; i < n; i++) s += K.r(x - 22, base - (i + 1) * H, 44, H - 2, tono, 4) + K.t(x, base - i * H - 7, 'x', 's'); return s + K.t(x, base + 18, rot, 's tm') + K.t(x, base + 38, val, 's'); };
    let a = torre(44, 5, 'fa', 'dividendo', 'grado 5') + torre(120, 2, 'fg', 'divisor', 'grado 2') + K.f(c(v.e), torre(214, 3, 'fo', 'cociente', '5 − 2 = 3'));
    a += K.f(c(v.e - 1), torre(292, 1, 'ff', 'residuo', 'grado < 2') + K.l(262, base - 2 * H, 324, base - 2 * H, 'lf d') + K.t(292, base - 2 * H - 8, 'tope', 's tf'));
    const b = torre(70, 1, 'fa', 'dividendo', 'x + 1') + torre(170, 2, 'fg', 'divisor', 'x²') + torre(270, 0, 'fo', 'cociente', '0') + K.l(248, base, 292, base, 'lo gr') + K.t(170, 40, 'no cabe: cociente 0, sobra x + 1', 'tf');
    return K.f(c((2.6 - v.e) * 2), a + K.l(14, base, 326, base, 'lm')) + K.f(c((v.e - 2.5) * 2), b + K.l(14, base, 326, base, 'lm'));
  };
  // Dos curvas iguales: coeficiente por coeficiente.
  const vIguales = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 3, -2, 16, { H: 190, gy: 4 });
    const ok = Math.abs(v.a - 3) < 0.01 && Math.abs(v.b + 5) < 0.01 && Math.abs(v.c - 6) < 0.01;
    let h = P.s + XM.curva(K, P, x => 3 * x * x - 5 * x + 6, 'la gr') + K.f(c(v.e), XM.curva(K, P, x => v.a * x * x + v.b * x + v.c, ok ? 'lo gr' : 'lg gr d'));
    h += K.t(24, 22, '3x² − 5x + 6', 'ta', 'start');
    return h + K.f(c(v.e), K.t(64, 214, `a = ${K.sig(Math.round(v.a))}`, 'b') + K.t(170, 214, `b = ${K.sig(Math.round(v.b))}`, 'b') + K.t(276, 214, `c = ${K.sig(Math.round(v.c))}`, 'b') + K.f(ok ? 1 : 0, K.t(316, 22, 'iguales', 'to', 'end')));
  };
  xpLec('alg-23b', [
    ['Repartir polinomios', xpMira('dibujo', 'Empecemos por la idea: dividir polinomios es **repartir** y mirar qué sobra.', { dib: vReparte, v: { e: 0, q: 0 }, alto: 232 }, [
      ['¿Por cuánto va la x para dar x²? Por x.', { e: 1 }, '$x^2 \\div x = x$'],
      ['Se quita y queda 3x + 8.', { e: 2 }, '$5x - 2x = 3x$'],
      ['Ahora toca por 3.', { e: 3, q: 1 }, '$3x \\div x = 3$'],
      ['Sobra 2, de grado menor que el divisor: se acaba.', { e: 4 }, '$r = 2$'],
      ['Como en los números: divisor por cociente más residuo.', { e: 5 }, '$x^2 + 5x + 8 = (x + 2)(x + 3) + 2$'],
    ], 'Dividendo = divisor · cociente + residuo.'),
    xpFila('$x^2 + 7x + 15$ entre $x + 4$: pon el número del cociente $x + \\square$ y el residuo.', ['x + ?', 'residuo'], ['3', '3'], ['7', '11', '15'], '7x − 4x = 3x; y 15 − 12.', '$(x + 4)(x + 3) + 3$.')],
    ['El grado manda', xpMira('dibujo', 'Segunda idea: los **grados se restan** y el residuo es más pequeño que el divisor.', { dib: vGrados, v: { e: 0 }, alto: 206 }, [
      ['Grado 5 entre grado 2.', { e: 0.01 }, '$5 \\text{ entre } 2$'],
      ['El cociente tiene grado 3.', { e: 1 }, '$5 - 2 = 3$'],
      ['El residuo, menos de 2: a lo sumo grado 1.', { e: 2 }, '$\\text{grado } r < 2$'],
      ['Si el dividendo es menor, el cociente es 0.', { e: 3 }, '$x + 1 = (x^2)\\cdot 0 + (x + 1)$'],
    ], 'Grado del cociente = resta; residuo con menos grado que el divisor.'),
    xpFila('Grado 7 entre grado 3. Pon el grado del cociente y el mayor posible del residuo.', ['cociente', 'residuo'], ['4', '2'], ['10', '3', '7'], 'Resta; y el residuo queda por debajo del divisor.', '$7 - 3 = 4$; menos de 3.')],
    ['Polinomios iguales', xpMira('dibujo', 'Tercera idea: dos polinomios son iguales si lo son **coeficiente a coeficiente**.', { dib: vIguales, v: { e: 0, a: 1, b: 0, c: 0 }, alto: 224 }, [
      ['Estos dos valen lo mismo para toda x.', { e: 1 }, '$\\text{para toda } x$'],
      ['Entonces los de x² coinciden.', { a: 3 }, '$a = 3$'],
      ['Los de la x también.', { b: -5 }, '$b = -5$'],
      ['Y también los números sueltos.', { c: 6 }, '$c = 6$'],
    ], 'Iguales para toda x: los mismos coeficientes.'),
    xpFila('$(x + 2)(x + k) = x^2 + 9x + m$. Pon k y m.', ['k', 'm'], ['7', '14'], ['9', '11', '18'], 'Compara los de x: 2 + k = 9.', '$k = 7$ y $m = 2 \\cdot 7$.')],
    ['Ahora sí, un problema', xpFila('Un rectángulo tiene área $x^2 + 10x + 21$ y un lado $x + 3$. El otro es $x + \\square$. Pon el número y el residuo.', ['x + ?', 'residuo'], ['7', '0'], ['10', '3', '21'], 'Reparte el área entre el lado.', '$(x + 3)(x + 7)$, exacto.')],
  ], 'Dividir es repartir: divisor por cociente más residuo.');

  // ---------------------------------------------------------------------------------------------------------- alg-92
  const cub = (v, K, f) => { const p = XM.plano(K, -4, 4, -12, 12, { H: 200, gy: 4 }); return p.s + XM.curva(K, p, f) + K.c(p.X(v.x), p.Y(f(v.x)), 6, 'fF') + K.l(p.X(v.x), p.Y(0), p.X(v.x), p.Y(f(v.x)), 'lf'); };
  const F92 = x => x ** 3 - 2 * x * x - 5 * x + 6, G92 = x => x ** 3 - 7 * x + 6;
  const sint = (v, K, a, r, b, s) => a.map((t, i) => K.t(110 + i * 60, 40, t, 'b') + K.f(v.n - i, i ? K.t(110 + i * 60, 76, b[i], 'b tg') : '') + K.f(v.n - i, K.t(110 + i * 60, 124, s[i], 'b ta'))).join('') + K.t(44, 40, r, 'b tf') + K.l(80, 92, 320, 92) + K.l(70, 20, 70, 92);
  // Mover k hasta que la curva pase por cero en x = 2.
  const vAjusta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -4, 4, -16, 16, { H: 200, g: 1, gy: 4 }), y = 8 + 2 * v.k - 10;
    let h = P.s + XM.curva(K, P, x => x ** 3 + v.k * x - 10, 'la gr') + K.t(P.X(2) + 6, P.Y(0) + 18, '2', '', 'start');
    h += K.f(c(v.e), K.l(P.X(2), P.Y(0), P.X(2), P.Y(y), 'lg gr d') + VV.punto(P.X(2), P.Y(y), Math.abs(y) < 0.1 ? 'fA' : 'fG'));
    h += K.t(24, 22, `k = ${K.sig(Math.round(v.k))}`, 'b ta', 'start') + K.f(c(v.e), K.t(24, 44, `P(2) = ${K.sig(Math.round(y))}`, 'tg', 'start'));
    return h + K.f(c(v.e - 1.5), K.c(P.X(-3), P.Y(0), 7, 'fF') + K.ar(P.X(-3), P.Y(10), P.X(-3), P.Y(1.8), 'lf gr') + K.t(P.X(-3) + 10, P.Y(5), 'x + 3 usa −3', 's tf', 'start'));
  };
  xpLec('alg-92', [
    ['El residuo sin dividir', xpMira('dibujo', 'Empecemos por la idea: el residuo entre x − c es **el valor en c**.', { dib: (v, K) => cub(v, K, F92), v: { x: -1 }, alto: 210 }, [
      ['P(x) = x³ − 2x² − 5x + 6. ¿Cuánto vale en −1?', {}, '$P(-1) = 8$'],
      ['Al dividir entre x + 1 sobra justo eso: 8.', {}, '$P(x) = (x + 1)Q(x) + 8$'],
      ['En 1 vale 0: no sobra nada.', { x: 1 }, '$P(1) = 0$'],
      ['Entonces x − 1 es un **factor**.', {}, '$P(x) = (x - 1)Q(x)$'],
      ['Y también lo es x − 3.', { x: 3 }, '$P(3) = 0$'],
    ], 'Residuo entre $x - c$: $P(c)$. Si es 0, $x - c$ es factor.'),
    xpMueve('$P(x) = x^3 - 7x + 6$. Mueve el punto a la raíz **negativa**.', 270, { x: 0 }, [xpRegla('x', -3, 3, 'x')], { x: -3 }, (v, K) => cub(v, K, G92), '$P(-3) = -27 + 21 + 6 = 0$.', { lee: v => `$P(${v.x}) = ${G92(v.x)}$` })],
    ['La división corta', xpMira('dibujo', 'Segunda idea: la **sintética** baja, multiplica y suma.', { dib: (v, K) => sint(v, K, [1, -4, 1, 6], 2, ['', 2, -4, -6], [1, -2, -3, 0]), v: { n: 0 }, alto: 140 }, [
      ['x³ − 4x² + x + 6 entre x − 2. Se escriben los coeficientes y el 2.', {}, '$c = 2$'],
      ['Primero baja el 1.', { n: 1 }, '$1$'],
      ['Por 2 y se suma: −4 + 2 = −2.', { n: 2 }, '$-2$'],
      ['Otra vez: por 2 y se suma.', { n: 3 }, '$1 + (-4) = -3$'],
      ['El último es el residuo: 0.', { n: 4 }, '$x^2 - 2x - 3$'],
    ], 'Si falta una potencia, se pone 0. El último es el residuo.'),
    xpFila('$x^3 + 2x^2 - 5x - 6$ entre $x - 2$ (coeficientes 1, 2, −5, −6). Completa la fila de abajo.', ['baja', '2.º', '3.º', 'residuo'], ['1', '4', '3', '0'], ['2', '−6', '−3'], 'Baja 1; 2 + 2; −5 + 8; −6 + 6.', '$x^2 + 4x + 3$, exacto.')],
    ['Hallar un coeficiente', xpMira('dibujo', 'Tercera idea: si x − c es factor, **P(c) = 0** da una ecuación.', { dib: vAjusta, v: { e: 0, k: 5 }, alto: 200 }, [
      ['Falta la k, pero se sabe que x − 2 es factor.', { e: 1 }, '$P(2) = 0$'],
      ['Se cambia la x por 2.', { k: 3 }, '$8 + 2k - 10 = 0$'],
      ['Se despeja: k vale 1.', { k: 1 }, '$k = 1$'],
      ['Si el divisor es x + 3, se usa −3.', { e: 3 }, '$x + 3 = x - (-3)$'],
    ], 'Factor $x - c$: pon c e iguala a 0.'),
    xpFila('$x + 1$ es factor de $x^3 + kx^2 + 4$. Pon $(-1)^3 + 4$ y k.', ['sin k', 'k'], ['3', '−3'], ['5', '−5', '1'], 'Se usa −1: −1 + k + 4 = 0.', '$k = -3$.')],
    ['Ahora sí, un problema', xpFila('Una caja tiene volumen $x^3 + 6x^2 + 11x + 6$ y altura $x + 1$. La base es $x^2 + \\square x + \\square$.', ['de x', 'número'], ['5', '6'], ['7', '4', '11'], 'Sintética con −1: 1, 6 − 1, 11 − 5.', '$x^2 + 5x + 6$.')],
  ], 'P(c) es el residuo: si da 0, hay factor.');

  // ---------------------------------------------------------------------------------------------------------- alg-93
  const cruz = (v, K) => { const p = XM.plano(K, -4, 4, -8, 8, { H: 200, gy: 2 }); return p.s + XM.curva(K, p, x => v.k * (x + 2) * (x - 1) ** 2 * 0.8 * (1 - v.z) + v.z * (x + 2) * (x - 1) * (x - 3) * 0.5); };
  // Sacada la raíz 2, queda una parábola que no toca el eje: sus raíces viven fuera de la recta.
  const vBaja = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), P = XM.plano(K, -1, 4, -5, 7, { H: 180, gy: 2 });
    let a = P.s + XM.curva(K, P, x => x ** 3 - 4 * x * x + 6 * x - 4, 'la gr') + VV.punto(P.X(2), P.Y(0), 'fA') + K.t(P.X(2) + 8, P.Y(0) + 18, '2', 'ta', 'start');
    a += K.f(c(v.e - 1), XM.curva(K, P, x => x * x - 2 * x + 2, 'lg gr') + K.t(P.X(-0.9), P.Y(6.2), 'x² − 2x + 2', 's tg', 'start'));
    a += K.f(c(v.e - 2), K.ar(P.X(1), P.Y(0), P.X(1), P.Y(1), 'lf gr') + K.t(P.X(1) - 6, P.Y(0) + 18, 'no toca', 's tf', 'end'));
    let h = K.f(c((3.6 - v.e) * 2), a + K.t(170, 202, v.e > 2.5 ? 'discriminante: 4 − 8 = −4' : v.e > 1.5 ? '(x − 2)(x² − 2x + 2)' : 'P(2) = 8 − 16 + 12 − 4 = 0', 'b'));
    const Q = XM.plano(K, -1, 4, -2, 2, { H: 180 });
    h += K.f(c((v.e - 3.5) * 2), Q.s + K.l(Q.X(1), Q.Y(1), Q.X(1), Q.Y(-1), 'lm d') + VV.punto(Q.X(1), Q.Y(1), 'fG') + VV.punto(Q.X(1), Q.Y(-1), 'fG') + K.t(Q.X(1) + 12, Q.Y(1) + 4, '1 + i', 'tg', 'start') + K.t(Q.X(1) + 12, Q.Y(-1) + 4, '1 − i', 'tg', 'start') +
      K.f(c(v.e - 4), VV.punto(Q.X(2), Q.Y(0), 'fA') + K.t(Q.X(2) + 4, Q.Y(0) - 12, '2', 'ta') ) + K.t(170, 202, v.e > 4.5 ? '1 real + 2 complejas = 3' : 'un par conjugado: espejo', 'b'));
    return h;
  };
  xpLec('alg-93', [
    ['Cruzar o rebotar', xpMira('dibujo', 'Empecemos por la idea: la **multiplicidad** dice cómo toca el eje.', { dib: cruz, v: { k: 1, z: 1 }, alto: 210 }, [
      ['Tres raíces distintas: cruza tres veces.', {}, '$(x + 2)(x - 1)(x - 3)$'],
      ['Si una se repite dos veces…', { z: 0 }, '$(x + 2)(x - 1)^2$'],
      ['…en esa la curva rebota: no cambia de signo.', {}, '$(x - 1)^2 \\ge 0$'],
      ['Multiplicidad impar cruza; par rebota.', {}, '$\\text{par: rebota}$'],
      ['El grado cuenta las raíces con sus repeticiones.', {}, '$1 + 2 = 3$'],
    ], 'Impar cruza, par rebota; las multiplicidades suman el grado.'),
    xpFila('$(x - 4)^3(x + 1)^2 x$: pon el grado y qué hace en cada raíz.', ['grado', 'en 4', 'en −1'], ['6', 'cruza', 'rebota'], ['5', 'nada'], 'Suma 3, 2 y 1. Mira si es par.', 'Grado 6; cruza en 4 y rebota en −1.')],
    ['Candidatos', xpMira('dibujo', 'Segunda idea: las raíces enteras **dividen** al término suelto.', { dib: (v, K) => { const p = XM.plano(K, -4, 4, -12, 12, { H: 200, gy: 4 }), f = x => x ** 3 - x * x - 4 * x + 4; return p.s + XM.curva(K, p, f) + [-2, 1, 2].map((r, i) => K.f(v.n - i, K.c(p.X(r), p.Y(0), 6, 'fF'))).join(''); }, v: { n: 0 }, alto: 210 }, [
      ['x³ − x² − 4x + 4: el término suelto es 4.', {}, '$\\pm1, \\pm2, \\pm4$'],
      ['Se prueban los divisores: −2 da cero.', { n: 1 }, '$P(-2) = 0$'],
      ['El número 1 también.', { n: 2 }, '$P(1) = 0$'],
      ['Y el 2. Son tres: no hay más.', { n: 3 }, '$(x + 2)(x - 1)(x - 2)$'],
      ['Si hay coeficiente principal, también fracciones.', {}, '$\\tfrac{\\text{divisor de } a_0}{\\text{divisor de } a_n}$'],
    ], 'Raíz racional: divisor del último sobre divisor del primero.'),
    xpFila('En $2x^2 + \\cdots + 3$ los candidatos positivos son 1, 3 y dos fracciones. Ponlas, la menor primero.', ['menor', 'mayor'], ['1/2', '3/2'], ['2/3', '1/3', '2'], 'Arriba, divisores de 3; abajo, de 2.', '$\\tfrac12$ y $\\tfrac32$.')],
    ['Completar las raíces', xpMira('dibujo', 'Tercera idea: hallada una raíz, se **baja de grado**.', { dib: vBaja, v: { e: 0 }, alto: 212 }, [
      ['Se prueba el 2: da cero.', { e: 1 }, '$8 - 16 + 12 - 4 = 0$'],
      ['Con la sintética queda una cuadrática.', { e: 2 }, '$x^2 - 2x + 2$'],
      ['Su discriminante es negativo: raíces complejas.', { e: 3 }, '$4 - 8 = -4$'],
      ['Con coeficientes reales, van en pareja con su conjugada.', { e: 4 }, '$1 + i, \\ 1 - i$'],
      ['Grado 3: tres raíces contando las complejas.', { e: 5 }, '$1 + 2 = 3$'],
    ], 'Grado n: n raíces complejas; las no reales vienen en parejas.'),
    xpFila('Un cúbico real tiene raíces 5 y $3 + 2i$. Pon la otra y el producto de las dos complejas.', ['la otra', 'producto'], ['3 − 2i', '13'], ['−3 − 2i', '5', '−5'], 'La conjugada; y 9 + 4.', '$(3 + 2i)(3 - 2i) = 13$.')],
    ['Ahora sí, un problema', xpFila('Un puente sigue $y = x^3 - 6x^2 + 11x - 6$. Cruza el nivel 0 en tres enteros: ponlos en orden.', ['1.º', '2.º', '3.º'], ['1', '2', '3'], ['6', '−1', '4'], 'Prueba los divisores de 6.', '$(x - 1)(x - 2)(x - 3)$.')],
  ], 'Candidatos, sintética y bajar de grado hasta tener todas.');
}
