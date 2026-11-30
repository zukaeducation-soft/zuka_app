// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/grafica-relacion.js
// Grafica la relación (lección 1.2): en una cuadrícula hay un punto dado fijo; se arrastran en
// vertical los puntos de otras x para que la relación sea directa (y = kx) o inversa (xy = k).
// Al bloquear se dibuja la recta o la hipérbola correcta.
// params = { kind: 'directa'|'inversa', k, given: [[x, y]], xs: number[], tol, xmax, ymax }
// state = { ys: [número | null] }  (altura del punto sobre cada x de xs)

GAMES['grafica-relacion'] = (() => {
  const f = (params, x) => (params.kind === 'directa' ? params.k * x : params.k / x);

  function grade(state, params) {
    const ok = params.xs.every((x, i) => state.ys?.[i] != null && Math.abs(state.ys[i] - f(params, x)) <= params.tol);
    const rule = params.kind === 'directa' ? `y = ${params.k}x` : `xy = ${params.k}`;
    return { ok, solution: `$${rule}$: ${params.xs.map(x => `$(${x}, ${+f(params, x).toFixed(2)})$`).join(', ')}` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const ys = params.xs.map(() => null);
    let locked = false, W = 0, H = 0, mx = null, my = null, drag = -1;
    const STEP = 0.25;

    function layout(w, h) {
      W = w; H = h;
      mx = lineMap(0, params.xmax, 40, w - 16);
      my = lineMap(0, params.ymax, h - 34, 44);
    }
    const px = (x, y) => [mx.toPx(x), my.toPx(y)];
    // Un punto sin colocar descansa en el eje x; así se ve dónde falta.
    const yOf = i => (ys[i] === null ? 0 : ys[i]);

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        p.noStroke(); p.fill(C.mute); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD); p.textSize(13);
        drawKicker(p, C, params.kind === 'directa' ? 'Mueve los puntos: que sea directa' : 'Mueve los puntos: que sea inversa', W / 2, 14, { center: true });
        p.noStroke(); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD);
        p.fill(C.ink); p.textSize(12);
        p.text(params.kind === 'directa' ? 'y/x constante · recta por el origen' : 'x·y constante · si x se duplica, y se reduce a la mitad', W / 2, 25);
        // Cuadrícula y ejes.
        for (let x = 0; x <= params.xmax; x++) { p.stroke(x ? C.line + '66' : C.mute); p.strokeWeight(x ? 1 : 2); p.line(...px(x, 0), ...px(x, params.ymax)); }
        for (let y = 0; y <= params.ymax; y++) { p.stroke(y ? C.line + '66' : C.mute); p.strokeWeight(y ? 1 : 2); p.line(...px(0, y), ...px(params.xmax, y)); }
        p.noStroke(); p.fill(C.mute); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
        for (let x = 0; x <= params.xmax; x += 2) p.text(x, mx.toPx(x), my.toPx(0) + 5);
        p.textAlign(p.RIGHT, p.CENTER);
        for (let y = 0; y <= params.ymax; y += 2) p.text(y, mx.toPx(0) - 6, my.toPx(y));
        if (locked) {
          // Curva correcta.
          p.noFill(); p.stroke(C.ok); p.strokeWeight(2.5); p.beginShape();
          for (let x = params.kind === 'directa' ? 0 : params.k / params.ymax; x <= params.xmax; x += 0.05) { const y = f(params, x); if (y <= params.ymax) p.vertex(...px(x, y)); }
          p.endShape();
        }
        // Punto dado (fijo) y puntos movibles.
        params.given.forEach(([x, y]) => {
          drawDot(p, C, ...px(x, y), 14, C.sun);
          p.fill(C.ink); p.textSize(11); p.textAlign(p.LEFT, p.BOTTOM); p.text(`(${x}, ${y})`, mx.toPx(x) + 10, my.toPx(y) - 6);
        });
        params.xs.forEach((x, i) => {
          const [cx, cy] = px(x, yOf(i));
          const good = ys[i] !== null && Math.abs(ys[i] - f(params, x)) <= params.tol;
          const col = locked ? (good ? C.ok : C.bad) : (i === drag ? C.ink : ys[i] === null ? C.mute : C.brand);
          p.stroke(col); p.strokeWeight(1.5); p.line(cx, my.toPx(0), cx, cy);
          p.noStroke(); p.fill(col); p.circle(cx, cy, 18);
          p.fill(C.bg); p.textSize(10); p.textAlign(p.CENTER, p.CENTER); p.text(x, cx, cy + 1);
          if (ys[i] !== null) { p.fill(C.ink); p.textSize(11); p.textAlign(p.LEFT, p.BOTTOM); p.text(`(${x}, ${ys[i]})`, cx + 10, cy - 6); }
        });
      };

      p.mousePressed = () => {
        if (locked) return;
        drag = nearest(params.xs.map((x, i) => ({ x: mx.toPx(x), y: my.toPx(yOf(i)) })), p.mouseX, p.mouseY, 22);
        if (drag >= 0) { api.sfx?.tap?.(); return false; }
      };
      p.mouseDragged = () => {
        if (drag < 0) return;
        ys[drag] = Math.round(p.constrain(my.toVal(p.mouseY), 0, params.ymax) / STEP) * STEP;
        return false;
      };
      p.mouseReleased = () => {
        if (drag < 0) return;
        drag = -1;
        api.ready(ys.every(y => y !== null));
        return false;
      };
    }, 1.0);

    return {
      loaded: m.ready,
      getState: () => ({ ys: [...ys] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/mezcla.js
// El químico (lección 1.3): un vaso con 40 g de alcohol al que se le añade agua con un grifo
// (de 10 en 10 g); un medidor muestra el % de alcohol de la mezcla en vivo. Hay que dejar la
// mezcla con el porcentaje pedido (ejercicio 1.12 del texto guía).
// params = { solute, target, step, max }   state = { water }

GAMES['mezcla'] = (() => {
  const pctOf = (p, water) => (p.solute / (p.solute + water)) * 100;
  const answerOf = p => (100 * p.solute) / p.target - p.solute;

  function grade(state, params) {
    const ok = Math.abs(pctOf(params, state.water) - params.target) < 1e-9;
    const total = (100 * params.solute) / params.target;
    return { ok, solution: `$\\dfrac{100 \\cdot ${params.solute}}{${params.target}} = ${total}$ g de mezcla, así que ${answerOf(params)} g de agua` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { water: 0 };
    let locked = false, W = 0, H = 0, beaker = null, gauge = null, buttons = [], timer = null;
    const WATER = '#5FB8FF', ALCOHOL = C.R;

    function layout(w, h) {
      W = w; H = h;
      beaker = { x: w * 0.1, y: 56, w: w * 0.42, h: h * 0.56 };
      gauge = { x: w * 0.68, y: 56, w: 26, h: h * 0.56 };
      buttons = [
        { d: params.step, x: beaker.x, y: beaker.y + beaker.h + 42, w: beaker.w / 2 - 4, h: 36, t: `+ ${params.step} g` },
        { d: -params.step, x: beaker.x + beaker.w / 2 + 4, y: beaker.y + beaker.h + 42, w: beaker.w / 2 - 4, h: 36, t: `− ${params.step} g` },
      ];
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    function add(d) {
      st.water = Math.max(0, Math.min(params.max, st.water + d));
      api.ready(st.water > 0);
    }
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const pct = pctOf(params, st.water), good = Math.abs(pct - params.target) < 1e-9 && !VELO.on;
        const col = locked ? (good ? C.ok : C.bad) : good ? C.ok : C.brand;
        p.noStroke(); p.fill(C.N); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD); p.textSize(14);
        p.text(`${params.solute} g de alcohol. Añade agua hasta que sea el ${params.target} % de la mezcla`, 12, 8, W - 24, 40);
        // Vaso: capa de alcohol y capa de agua (escala: max + solute = vaso lleno).
        const full = params.max + params.solute, unit = beaker.h / full;
        const hA = params.solute * unit, hW = st.water * unit, bottom = beaker.y + beaker.h;
        p.noStroke(); p.fill(ALCOHOL); p.rect(beaker.x, bottom - hA, beaker.w, hA);
        p.fill(WATER); p.rect(beaker.x, bottom - hA - hW, beaker.w, hW);
        p.stroke(C.ink); p.strokeWeight(3); p.noFill(); p.rect(beaker.x, beaker.y, beaker.w, beaker.h, 0, 0, 14, 14);
        for (let g = 100; g < full; g += 100) { const y = bottom - g * unit; p.strokeWeight(1); p.line(beaker.x, y, beaker.x + 10, y); }
        p.noStroke(); p.fill(C.ink); p.textSize(12); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD);
        p.text(`alcohol ${params.solute} g`, beaker.x + 14, bottom - hA / 2);
        if (st.water > 0) p.text(`agua ${st.water} g`, beaker.x + 14, bottom - hA - hW / 2);
        p.fill(C.mute); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.NORMAL); p.textSize(11);
        p.text(`mezcla: ${params.solute + st.water} g`, beaker.x + beaker.w / 2, bottom + 8);
        // Grifo sobre el vaso.
        p.stroke(C.mute); p.strokeWeight(6); p.line(beaker.x + beaker.w / 2, beaker.y - 22, beaker.x + beaker.w / 2, beaker.y - 6);
        if (timer) { p.stroke(WATER); p.strokeWeight(4); p.line(beaker.x + beaker.w / 2, beaker.y - 4, beaker.x + beaker.w / 2, bottom - hA - hW); }
        // Medidor de % de alcohol.
        p.stroke(C.line); p.strokeWeight(2); p.fill(C.card); p.rect(gauge.x, gauge.y, gauge.w, gauge.h, 8);
        const yOf = v => gauge.y + gauge.h - (v / 100) * gauge.h;
        p.noStroke(); p.fill(col); p.rect(gauge.x + 3, yOf(pct), gauge.w - 6, gauge.y + gauge.h - yOf(pct) - 3, 4);
        p.stroke(C.ok); p.strokeWeight(2); p.line(gauge.x - 8, yOf(params.target), gauge.x + gauge.w + 8, yOf(params.target));
        p.noStroke(); p.fill(C.ok); p.textSize(11); p.textAlign(p.LEFT, p.CENTER);
        // Si «meta 20 %» no cabe a la derecha del medidor, queda solo el número.
        const meta = `meta ${params.target} %`;
        p.text(gauge.x + gauge.w + 12 + p.textWidth(meta) > W - 4 ? `${params.target} %` : meta, gauge.x + gauge.w + 12, yOf(params.target));
        p.fill(col); p.textSize(20); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD);
        p.text(`${pct.toFixed(1)} %`, gauge.x + gauge.w / 2, gauge.y + gauge.h + 8);
        p.fill(C.mute); p.textSize(10); p.textStyle(p.NORMAL); p.text('de alcohol', gauge.x + gauge.w / 2, gauge.y + gauge.h + 32);
        [0, 50, 100].forEach(v => { p.fill(C.mute); p.textSize(10); p.textAlign(p.RIGHT, p.CENTER); p.text(v, gauge.x - 4, yOf(v)); });
        buttons.forEach(b => {
          drawTile(p, C, b, b.t, { fill: locked ? C.card : C.sky, ink: locked ? C.mute : undefined, size: 14 });
        });
        p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.CENTER);
        p.text(locked && !good ? `Hacían falta ${answerOf(params)} g de agua` : 'Toca o mantén el grifo para añadir agua', W / 2, H - 12);
      };

      p.mousePressed = () => {
        if (locked) return;
        const b = buttons.find(b => inside(b, p.mouseX, p.mouseY));
        if (!b) return;
        add(b.d); api.sfx?.tap?.();
        stop(); timer = setInterval(() => add(b.d), 140);
        return false;
      };
      p.mouseReleased = () => { if (!timer) return; stop(); return false; };
    }, 1.15);

    return {
      loaded: m.ready,
      getState: () => ({ ...st }),
      lock() { locked = true; stop(); },
      destroy: () => { stop(); m.remove(); },
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/cadena-cambios.js
// La cadena de sellos (Álgebra 1.3, cambios porcentuales sucesivos): una etiqueta de precio 100 recorre una
// banda con dos estaciones de sello. Se tocan dos sellos de la bandeja (+10 %, −50 %…) para ponerlos en las
// estaciones y la etiqueta muestra el precio tras cada uno. Meta: que el efecto total sea el pedido. Los
// cambios se multiplican: +10 % y +10 % suben 21 %, no 20 %; +50 % y −50 % dejan el 75 %.
// params = { stamps: [porcentajes], rounds: [{ goal: factor total, text }] }   state = { picks: [[i, j]] }

GAMES['cadena-cambios'] = (() => {
  const fac = s => 1 + s / 100;
  const factorOf = (stamps, pk) => pk.reduce((f, i) => f * fac(stamps[i]), 1);
  let good = (stamps, pk, r) => !!pk && pk.length === 2 && pk[0] !== pk[1] && Math.abs(factorOf(stamps, pk) - r.goal) < 1e-9;
  const pct = s => `${s > 0 ? '+' : '−'}${Math.abs(s)} %`;
  const num = v => String(+v.toFixed(2));
  function example(stamps, r) {
    for (let i = 0; i < stamps.length; i++) for (let j = 0; j < stamps.length; j++) if (good(stamps, [i, j], r)) return [i, j];
    return null;
  }

  good = velo(good);
  function grade(state, params) {
    const S = params.stamps;
    const ok = params.rounds.every((r, i) => good(S, state.picks?.[i], r));
    const solution = params.rounds.map(r => { const e = example(S, r); return e ? `${pct(S[e[0]])} y ${pct(S[e[1]])}: ×${num(fac(S[e[0]]))} · ×${num(fac(S[e[1]]))} = ×${num(r.goal)}` : ''; }).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds, S = params.stamps;
    const st = { picks: R.map(() => []) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], tray = [], stations = [], tagX = 0;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      const sw = Math.min(90, (w - 60) / 3);
      stations = [0, 1].map(k => ({ x: w * (k ? 0.68 : 0.32) - sw / 2, y: 110, w: sw, h: 44 }));
      const cols = 4, tw = (w - 28 - (cols - 1) * 8) / cols, th = 40, rows = Math.ceil(S.length / cols), y0 = h - rows * (th + 8) - 26;
      tray = S.map((_, i) => ({ x: 14 + (i % cols) * (tw + 8), y: y0 + Math.floor(i / cols) * (th + 8), w: tw, h: th }));
    }
    const ready = () => api.ready(st.picks.every(pk => pk.length === 2));

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function stamp(b, s, col) {
        // Sello relleno: menta si sube, coral si baja.
        drawTile(p, C, b, pct(s), { fill: s > 0 ? C.mint : C.coral, size: 17, ring: col === C.brand ? C.sun : null });
      }
      function tag(x, y, v, col) {
        p.stroke(col); p.strokeWeight(2.5); p.fill(C.cream);
        p.beginShape(); p.vertex(x - 30, y - 18); p.vertex(x + 22, y - 18); p.vertex(x + 34, y); p.vertex(x + 22, y + 18); p.vertex(x - 30, y + 18); p.endShape(p.CLOSE);
        p.noStroke(); p.fill(col); p.circle(x + 20, y, 5);
        p.fill(inkOn(C.cream, C.ink)); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); fitText(p, num(v), x - 5, y + 1, 50, 15);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], pk = st.picks[cur], ok = good(S, pk, r);
        drawTabs(p, C, tabs, cur, i => (locked ? (good(S, st.picks[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : st.picks[i].length === 2 ? C.Z : C.line));
        p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(15); p.textAlign(p.LEFT, p.TOP);
        p.text(r.text, 14, 48, W - 28, 48);
        // Banda transportadora con las dos estaciones
        const beltY = 200;
        p.stroke(C.mute); p.strokeWeight(3); p.line(14, beltY + 22, W - 14, beltY + 22);
        for (let k = 0; k < 14; k++) { const x = 14 + ((k * 28 + (locked ? 0 : p.frameCount * 0.6)) % (W - 28)); p.strokeWeight(1.5); p.line(x, beltY + 26, x - 6, beltY + 34); }
        stations.forEach((b, k) => {
          p.stroke(C.mute); p.strokeWeight(2); p.line(b.x + b.w / 2, b.y + b.h, b.x + b.w / 2, beltY - 22);
          if (pk[k] != null) stamp(b, S[pk[k]], C.brand);
          else { p.noFill(); p.stroke(C.line); p.strokeWeight(1.5); p.drawingContext.setLineDash([4, 4]); p.rect(b.x, b.y, b.w, b.h, 10); p.drawingContext.setLineDash([]); p.noStroke(); p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.CENTER); p.text(`sello ${k + 1}`, b.x + b.w / 2, b.y + b.h / 2); }
        });
        // Etiquetas: al inicio, tras el sello 1 y tras el sello 2
        const v1 = pk[0] != null ? 100 * fac(S[pk[0]]) : null, v2 = pk.length === 2 ? v1 * fac(S[pk[1]]) : null;
        tag(44, beltY, 100, C.mute);
        if (v1 != null) tag(W / 2, beltY, v1, C.Z);
        if (v2 != null) tag(W - 50, beltY, v2, ok ? C.ok : C.N);
        // Efecto total
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER);
        if (v2 != null) {
          const d = +(v2 - 100).toFixed(2);
          p.fill(ok ? C.ok : C.ink); p.textStyle(p.BOLD); p.textSize(16);
          p.text(`total: ×${num(v2 / 100)}  (${d === 0 ? 'igual' : d > 0 ? `sube ${num(d)} %` : `baja ${num(-d)} %`})`, W / 2, beltY + 54);
        } else { p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12); p.text('Toca dos sellos de la bandeja', W / 2, beltY + 54); }
        tray.forEach((b, i) => {
          if (pk.includes(i)) drawSlot(p, C, b);
          else stamp(b, S[i], locked ? C.line : C.mute);
        });
        p.noStroke(); p.textSize(11); p.textAlign(p.CENTER, p.CENTER);
        const e = locked && !ok ? example(S, r) : null;
        if (e) { p.fill(C.ok); p.textStyle(p.BOLD); p.text(`Por ejemplo: ${pct(S[e[0]])} y luego ${pct(S[e[1]])}`, W / 2, H - 12); }
        else { p.fill(C.mute); p.textStyle(p.NORMAL); p.text('Toca un sello puesto para quitarlo', W / 2, H - 12); }
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const pk = st.picks[cur];
        const s = stations.findIndex((b, k) => pk[k] != null && hitBox(b, p.mouseX, p.mouseY));
        if (s >= 0) { pk.splice(s, 1); api.sfx?.tap?.(); ready(); return false; }
        const i = tray.findIndex((b, i) => !pk.includes(i) && hitBox(b, p.mouseX, p.mouseY));
        if (i >= 0 && pk.length < 2) { pk.push(i); api.sfx?.tap?.(); ready(); return false; }
      };
    }, 1.3);

    return {
      loaded: m.ready,
      getState: () => ({ picks: st.picks.map(pk => [...pk]) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, factorOf };
})();
;
//#archivo js/games/encuesta-venn.js
// La encuesta en Venn (Álgebra 0, cardinal de la unión): una encuesta dice cuántas personas hay en total, cuántas
// están en A, en B y en los dos. En cada zona del diagrama hay un contador con − / +: hay que poner cuántas
// personas quedan SOLO en A, en A ∩ B, SOLO en B y en ninguno. Debajo se ven en vivo las sumas de cada círculo y
// del total, para comparar con los datos. n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
// params = { rounds: [{ text, labels: [A, B], total, a, b, both }] }   state = { counts: [[soloA, ambos, soloB, ninguno]] }

GAMES['encuesta-venn'] = (() => {
  const target = r => [r.a - r.both, r.both, r.b - r.both, r.total - r.a - r.b + r.both];
  const good = (c, r) => !!c && JSON.stringify(c) === JSON.stringify(target(r));

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => good(state.counts?.[i], r));
    const solution = params.rounds.map(r => { const t = target(r), [la, lb] = r.labels || ['A', 'B']; return `solo ${la}: ${t[0]}, ambos: ${t[1]}, solo ${lb}: ${t[2]}, ninguno: ${t[3]}`; }).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const st = { counts: R.map(() => [0, 0, 0, 0]) };
    const touched = R.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], venn = null, ctrls = [], hold = null;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      const top = 112, vh = h - top - 132, rr = Math.min((w - 40) / 3.2, vh / 2.25);
      venn = { box: { x: 12, y: top, w: w - 24, h: vh }, r: rr, ca: { x: w / 2 - rr * 0.6, y: top + vh / 2 + 6 }, cb: { x: w / 2 + rr * 0.6, y: top + vh / 2 + 6 } };
      const { ca, cb, box } = venn, mid = (ca.x + cb.x) / 2;
      const spots = [{ x: ca.x - rr * 0.5, y: ca.y }, { x: mid, y: ca.y }, { x: cb.x + rr * 0.5, y: cb.y }, { x: w / 2 + 50, y: box.y + box.h + 22 }];
      ctrls = spots.map((s, i) => (i < 3
        ? { c: s, minus: { x: s.x - 31, y: s.y + 12, w: 29, h: 28 }, plus: { x: s.x + 2, y: s.y + 12, w: 29, h: 28 } }
        // «ninguno» va debajo del diagrama, en su propia fila: número entre − y +.
        : { c: { x: s.x, y: s.y + 6 }, minus: { x: s.x - 52, y: s.y - 14, w: 29, h: 28 }, plus: { x: s.x + 23, y: s.y - 14, w: 29, h: 28 } }));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        repeat();
        p.background(C.bg);
        const r = R[cur], cnt = st.counts[cur], t = target(r), [A, B] = SK.sets(C);
        drawTabs(p, C, tabs, cur, i => (locked ? (good(st.counts[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line));
        p.noStroke(); p.fill(C.ink); p.textStyle(p.NORMAL); p.textSize(13); p.textAlign(p.LEFT, p.TOP);
        p.text(r.text, 14, 46, W - 28, 62);
        const { box, ca, cb } = venn;
        SK.panel(p, C, box, { u: true });
        SK.membrane(p, C, ca.x, ca.y, venn.r, venn.r, A.line);
        SK.membrane(p, C, cb.x, cb.y, venn.r, venn.r, B.line);
        p.noStroke(); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
        p.fill(A.ink); fitText(p, r.labels[0], ca.x - venn.r * 0.35, ca.y - venn.r * 1.1, venn.r * 1.3, 13);
        p.fill(B.ink); fitText(p, r.labels[1], cb.x + venn.r * 0.35, cb.y - venn.r * 1.1, venn.r * 1.3, 13);
        ctrls.forEach((k, i) => {
          const bad = locked && cnt[i] !== t[i];
          if (locked) drawPill(p, C, String(cnt[i]), k.c.x, k.c.y - 6, bad ? C.bad : C.ok, 17);   // al calificar, en píldora: se lee sobre cualquier círculo
          else SK.serif(p, String(cnt[i]), k.c.x, k.c.y - 7, 23, C.ink);
          if (i === 3) { p.fill(C.mute); p.textSize(12); p.textStyle(p.NORMAL); p.textAlign(p.RIGHT, p.CENTER); p.text('fuera de los dos:', k.minus.x - 8, k.c.y - 6); p.textAlign(p.CENTER, p.CENTER); }
          [[k.minus, '−'], [k.plus, '+']].forEach(([b, s]) => SK.chip(p, C, b, s, { size: 16, r: 8, ink: locked ? C.mute : C.ink }));
        });
        // Sumas en vivo: cada una se enciende cuando coincide con el dato de la encuesta.
        const sA = cnt[0] + cnt[1], sB = cnt[1] + cnt[2], tot = cnt.reduce((a, b) => a + b, 0), y0 = box.y + box.h + 44, cw = (W - 24 - 6) / 2;
        [[`${r.labels[0]}: ${sA} de ${r.a}`, sA === r.a, A.line], [`${r.labels[1]}: ${sB} de ${r.b}`, sB === r.b, B.line], [`total: ${tot} de ${r.total}`, tot === r.total, C.sky]].forEach(([txt, hit], j) =>
          SK.chip(p, C, j < 2 ? { x: 12 + j * (cw + 6), y: y0, w: cw, h: 24 } : { x: W / 2 - cw / 2, y: y0 + 29, w: cw, h: 24 }, txt, { state: hit && !VELO.on ? 'ok' : 'idle', size: 12, r: 9, ink: hit || VELO.on ? C.ink : C.mute }));
        p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.CENTER);
        p.fill(locked && !good(cnt, r) ? C.ok : C.mute);
        fitText(p, locked && !good(cnt, r) ? `Era: ${t[0]}, ${t[1]}, ${t[2]} y ${t[3]} ninguno` : 'Cada zona cuenta a las personas una sola vez', W / 2, H - 12, W - 24, 11);
      };

      const bump = (i, d) => {
        const cnt = st.counts[cur];
        cnt[i] = Math.max(0, Math.min(R[cur].total, cnt[i] + d));
        touched[cur] = true; api.ready(touched.every(Boolean));
      };
      p.mousePressed = () => {
        const tb = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        for (let i = 0; i < 4; i++) {
          const d = hitBox(ctrls[i].plus, p.mouseX, p.mouseY) ? 1 : hitBox(ctrls[i].minus, p.mouseX, p.mouseY) ? -1 : 0;
          if (d) { bump(i, d); hold = { i, d, t: p.millis() + 450 }; api.sfx?.tap?.(); return false; }
        }
      };
      // Dejar presionado − o + repite el cambio (para no tocar 25 veces).
      p.mouseReleased = () => { hold = null; };
      const repeat = () => { if (hold && !locked && p.millis() > hold.t) { bump(hold.i, hold.d); hold.t = p.millis() + 90; } };
    }, 1.55);

    return {
      loaded: m.ready,
      getState: () => ({ counts: st.counts.map(c => [...c]) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, target };
})();
;
//#archivo js/games/une-rectangulos.js
// Une los rectángulos (Álgebra, alg-12b; spec 2026-11-18-algebra-revision): la distributiva al revés (factor común).
// Un rectángulo base y otros sueltos; cada producto es un rectángulo de alto × ancho. Arrastrar uno junto a la base solo
// pega si tienen el mismo alto: entonces forman un solo rectángulo y la suma se escribe como un solo producto,
// a·b + a·c = a·(b + c). Hay que juntar todos los que comparten el alto, y ninguno más.
// params = { rounds: [{ base: [alto, ancho], others: [[alto, ancho], …] }] }   state = { rounds: [{ on: [índices pegados] }] }
GAMES['une-rectangulos'] = (() => {
  const goods = r => r.others.map((o, i) => (o[0] === r.base[0] ? i : -1)).filter(i => i >= 0);
  let ok = (s, r) => [...s.on].sort().join() === goods(r).join();
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ on: [] }),
    ok,
    answered: s => s.on.length > 0,
    solution: r => { const g = goods(r), [h, w] = r.base; return `${h}·(${[w, ...g.map(i => r.others[i][1])].join(' + ')})`; },
    prompt: r => `Junta con la base $${r.base[0]}\\cdot ${r.base[1]}$ los que comparten su alto`,
    foot: () => 'Arrastra junto a la base los que tienen su mismo alto',
    layout(G) { G.top = 104; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.drag = null; G.msg = null; },
    draw(G) {
      const { p, C, r } = G, good = ok(G.s, r), s = G.locked && !good ? { on: goods(r) } : G.s;
      const maxH = Math.max(r.base[0], ...r.others.map(o => o[0])), totW = r.base[1] + r.others.reduce((a, o) => a + o[1], 0);
      const u = Math.min((G.W - 40) / totW, (G.H * 0.26) / maxH), [h0, w0] = r.base, x0 = 18, y0 = G.top + 8;
      const rect = (x, y, h, w, col, txt) => { p.stroke(col); p.strokeWeight(2); p.fill(RK.al(p, col, 60)); p.rect(x, y, w * u, h * u, 3); TK.label(p, C, txt, x + w * u / 2, y + h * u / 2, C.ink, 13, w * u - 4); };
      rect(x0, y0, h0, w0, C.mint, `${h0}·${w0}`);
      let x = x0 + w0 * u;
      s.on.forEach(i => { const [h, w] = r.others[i]; rect(x, y0, h, w, G.locked ? C.ok : C.mint, `${h}·${w}`); x += w * u; });
      p.stroke(C.ink); p.strokeWeight(1.5); p.line(x0 - 8, y0, x0 - 8, y0 + h0 * u); TK.label(p, C, String(h0), x0 - 2 - 8, y0 + h0 * u / 2, C.ink, 12, 20);
      G.dock = { x: x - 10, y: y0 - 10, w: 60, h: h0 * u + 20 };
      // Los sueltos, abajo.
      const rest = r.others.map((_, i) => i).filter(i => !s.on.includes(i)), by = G.H * 0.56;
      let bx = 18; G.spots = [];
      rest.forEach(i => { const [h, w] = r.others[i]; G.spots.push({ i, x: bx, y: by, w: w * u, h: h * u }); if (G.drag?.i !== i) rect(bx, by, h, w, C.sky, `${h}·${w}`); bx += w * u + 14; });
      if (G.drag) { const [h, w] = r.others[G.drag.i]; rect(G.drag.x - w * u / 2, G.drag.y - h * u / 2, h, w, C.brand, `${h}·${w}`); }
      if (G.msg && G.t - G.msg.t < 2.4) TK.label(p, C, G.msg.text, G.W / 2, by - 16, C.bad, 12, G.W - 30);
      const ws = [w0, ...s.on.map(i => r.others[i][1])], terms = [r.base, ...s.on.map(i => r.others[i])].map(([a, b]) => `${a}\\cdot ${b}`).join(' + ');
      RK.strip(p, C, G.fb, `$${terms} = ${h0}\\cdot(${ws.join(' + ')}) = ${h0 * ws.reduce((a, b) => a + b, 0)}$`, { kicker: 'Factor común', col: G.locked ? C.ok : C.mint, size: 16 });
    },
    press(G, x, y) {
      const q = (G.spots || []).find(q => hitBox({ x: q.x - 4, y: q.y - 4, w: q.w + 8, h: q.h + 8 }, x, y));
      if (q) { G.drag = { i: q.i, x, y, from: 'tray' }; return true; }
      if (G.s.on.length && hitBox({ x: 0, y: G.top, w: G.W, h: G.H * 0.3 }, x, y)) { G.drag = { i: G.s.on.at(-1), x, y, from: 'dock' }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const s = G.s, near = y < G.H * 0.5 && y > G.top - 20;
      if (d.from === 'dock') { if (!near) { s.on.pop(); G.touch(); } return; }
      if (!near) return;
      if (G.r.others[d.i][0] !== G.r.base[0]) { G.msg = { t: G.t, text: `Alto ${G.r.others[d.i][0]} y alto ${G.r.base[0]}: no forman un rectángulo` }; return; }
      s.on.push(d.i); G.msg = null; G.touch();
    },
    demo(G) { const q = G.spots?.[0]; return q ? { from: { x: q.x + q.w / 2, y: q.y + q.h / 2 }, to: { x: G.dock.x + 20, y: G.dock.y + G.dock.h / 2 }, text: 'Arrastra junto a la base', ty: G.H * 0.5 } : null; },
    peek: G => ({ spots: G.spots, dock: G.dock }),
  });
  return Object.assign(game, { goods });
})();
;
//#archivo js/games/llena-rectangulo.js
// Llena el rectángulo (Álgebra, alg-23a; spec 2026-11-18-algebra-revision): multiplicar es llenar un rectángulo. El marco
// mide (x + a) por (x + b): una esquina grande x por x, franjas de x por 1 y una esquina de a por b. Se arrastran bloques
// de la bandeja al marco hasta llenarlo, y el producto queda escrito: x² + (a + b)x + ab.
// params = { rounds: [{ a, b }] }   state = { rounds: [{ n: [x², x, 1] }] }
GAMES['llena-rectangulo'] = (() => {
  const need = r => [1, r.a + r.b, r.a * r.b];
  let ok = (s, r) => s.n.join() === need(r).join();
  const poly = c => GAMES['bloques-polinomio'].poly(c);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ n: [0, 0, 0] }),
    ok,
    answered: s => s.n.some(Boolean),
    solution: r => poly(need(r)),
    prompt: r => `Llena el rectángulo de $(x + ${r.a})(x + ${r.b})$`,
    foot: () => 'Arrastra bloques al marco; cada uno va donde cabe',
    layout(G) { G.u = 70; G.s = 16; G.ox = 40; G.oy = 108; G.trayY = G.H - 140; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, u, s, ox, oy } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, W = u + r.b * s, H = u + r.a * s;
      // Marco y sus zonas.
      p.noFill(); p.stroke(C.ink); p.strokeWeight(2); p.rect(ox, oy, W, H);
      p.stroke(C.line); p.strokeWeight(1); p.line(ox + u, oy, ox + u, oy + H); p.line(ox, oy + u, ox + W, oy + u);
      TK.label(p, C, 'x', ox + u / 2, oy - 10, C.mute, 11, 20); TK.label(p, C, String(r.b), ox + u + r.b * s / 2, oy - 10, C.mute, 11, 20);
      TK.label(p, C, 'x', ox - 10, oy + u / 2, C.mute, 11, 20); TK.label(p, C, String(r.a), ox - 10, oy + u + r.a * s / 2, C.mute, 11, 20);
      if (n[0]) RK.tile(p, C, 2, ox, oy, u, s, false, { label: true });
      // Barras: primero las verticales de la derecha (b), luego las horizontales de abajo (a), dibujadas acostadas.
      for (let i = 0; i < n[1]; i++) { if (i < r.b) RK.tile(p, C, 1, ox + u + i * s, oy, u, s, false, { label: false }); else { const j = i - r.b; p.stroke(C.line); p.fill(RK.al(p, C.sky, 170)); p.rect(ox, oy + u + j * s, u, s, 3); } }
      for (let i = 0; i < n[2]; i++) RK.tile(p, C, 0, ox + u + (i % r.b) * s, oy + u + Math.floor(i / r.b) * s, u, s, false, { label: false });
      G.zone = { x: ox, y: oy, w: W, h: H };
      G.src = [2, 1, 0].map((k, i) => { const [w, h] = RK.tileSize(k, 40, 14), x = 30 + i * (G.W - 60) / 3; RK.tile(p, C, k, x, G.trayY, 40, 14, false); return { k, x, y: G.trayY, w, h }; });
      if (G.drag) RK.tile(p, C, G.drag.k, G.drag.x - 10, G.drag.y - 10, 40, 14, false, { lift: true });
      RK.strip(p, C, G.fb, `$(x + ${r.a})(x + ${r.b}) = ${poly(n)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const q = (G.src || []).find(q => hitBox({ x: q.x - 4, y: q.y - 4, w: q.w + 8, h: q.h + 8 }, x, y)); if (q) { G.drag = { k: q.k, x, y, from: 'tray' }; return true; } if (hitBox(G.zone, x, y)) { G.drag = { k: -1, x, y, from: 'zone' }; return true; } return false; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d || d.from !== 'tray') return;
      if (!hitBox({ x: G.zone.x - 10, y: G.zone.y - 10, w: G.zone.w + 20, h: G.zone.h + 20 }, x, y)) return;
      const i = 2 - d.k, cap = need(G.r)[i];
      if (G.s.n[i] < cap) { G.s.n[i]++; G.touch(); }
    },
    demo(G) { const q = G.src?.[0]; return q ? { from: { x: q.x + 20, y: q.y + 20 }, to: { x: G.ox + 30, y: G.oy + 30 }, text: 'Arrastra al marco', ty: G.trayY - 16 } : null; },
    peek: G => ({ src: G.src, zone: G.zone }),
  });
  return Object.assign(game, { need });
})();
;
//#archivo js/games/encuentro-caminantes.js
// ¿Cuándo se encuentran? (Álgebra, alg-1; spec 2026-11-18-algebra-revision): dos caminantes en un mismo camino; uno sale
// adelante y el otro va más rápido. Su posición es lineal en el tiempo: a·t + b. Se arrastra el reloj y se mueven los
// dos; hay que parar el reloj cuando están en el mismo punto: a·t + b = c·t + d.
// params = { rounds: [{ A: [vel, inicio], B: [vel, inicio], max }] }   state = { rounds: [{ t }] }   (minutos enteros)
GAMES['encuentro-caminantes'] = (() => {
  const pos = (q, t) => q[0] * t + q[1];
  const need = r => (r.B[1] - r.A[1]) / (r.A[0] - r.B[0]);
  let ok = (s, r) => pos(r.A, s.t) === pos(r.B, s.t);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ t: 0 }),
    ok,
    solution: r => `t = ${need(r)}: ${r.A[0]}t + ${r.A[1]} = ${r.B[0]}t + ${r.B[1]}`,
    prompt: r => `Ana sale a ${r.A[1]} m y anda ${r.A[0]} m/min; Beto, a ${r.B[1]} m, ${r.B[0]} m/min. ¿Cuándo se juntan?`,
    foot: () => 'Arrastra el reloj',
    layout(G) { G.y1 = 150; G.y2 = 200; G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, t = G.locked && !ok(G.s, r) ? need(r) : G.s.t, D = Math.max(pos(r.A, r.max), pos(r.B, r.max)) * 1.05, X = v => 20 + (G.W - 40) * v / D;
      [[G.y1, r.A, C.sky, 'Ana'], [G.y2, r.B, C.coral, 'Beto']].forEach(([y, q, col, n]) => { p.stroke(C.line); p.strokeWeight(2); p.line(20, y + 12, G.W - 20, y + 12); const x = X(pos(q, t)); p.noStroke(); p.fill(col); p.circle(x, y, 18); TK.label(p, C, `${n}: ${pos(q, t)} m`, Math.min(G.W - 50, Math.max(50, x)), y - 18, col, 11, 90); });
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, r.max + 1, t, i => (i % 2 === 0 ? String(i) : null));
      TK.label(p, C, `t = ${t} min`, G.W / 2, G.tY - 22, C.ink, 13, 100);
      RK.strip(p, C, G.fb, `$${r.A[0]}\\cdot${t} + ${r.A[1]} = ${pos(r.A, t)} \\quad ${r.B[0]}\\cdot${t} + ${r.B[1]} = ${pos(r.B, t)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.t), y: G.tY }, to: { x: G.X(G.s.t + 4), y: G.tY }, text: 'Arrastra el reloj', ty: G.tY - 46 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const t = RK.pick(x, 30, G.W - 30, G.r.max + 1); if (t !== G.s.t || !G.touched[G.cur]) { G.s.t = t; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/amplifica-fraccion.js
// Completa cada fracción (Álgebra, alg-25b; spec 2026-11-18-algebra-revision): para llevar una fracción al común
// denominador se multiplica arriba y abajo por el factor que le falta. Ya está el común denominador; se arrastra a cada
// fracción el factor que le falta (arriba y abajo a la vez), y luego se suman los numeradores.
// params = { rounds: [{ f1: [num, [factores]], f2: [num, [factores]], chips: [..], sum }] }   state = { rounds: [{ m: [índice | null, índice | null] }] }
GAMES['amplifica-fraccion'] = (() => {
  const missing = (r, k) => { const L = GAMES['denominador-comun'].lcd({ d1: r.f1[1], d2: r.f2[1] }), own = [...(k ? r.f2 : r.f1)[1]]; return L.filter(f => { const i = own.indexOf(f); if (i >= 0) { own.splice(i, 1); return false; } return true; }); };
  let ok = (s, r) => [0, 1].every(k => { const need = missing(r, k); return need.length === 0 ? s.m[k] == null : s.m[k] != null && r.chips[s.m[k]] === need[0]; });
  const answer = r => ({ m: [0, 1].map(k => { const need = missing(r, k); return need.length ? r.chips.indexOf(need[0]) : null; }) });
  const mul = fs => GAMES['denominador-comun'].mul(fs);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ m: [null, null] }),
    ok,
    answered: s => s.m.some(v => v != null),
    solution: r => r.sum,
    prompt: r => `Suma $\\dfrac{${r.f1[0]}}{${mul(r.f1[1])}} + \\dfrac{${r.f2[0]}}{${mul(r.f2[1])}}$: completa cada fracción`,
    foot: () => 'Arrastra a cada fracción el factor que le falta',
    layout(G) { G.fr = [0, 1].map(k => ({ x: 16 + k * (G.W - 32) / 2 + 4, y: 108, w: (G.W - 32) / 2 - 8, h: 92 })); G.cy = G.H * 0.6; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s;
      [r.f1, r.f2].forEach((f, k) => {
        const b = G.fr[k], c = s.m[k] == null ? null : r.chips[s.m[k]];
        p.stroke(C.line); p.strokeWeight(1.2); p.fill(RK.al(p, C.card, 220)); p.rect(b.x, b.y, b.w, b.h, 12);
        const tex = c ? `\\dfrac{${f[0]}\\cdot ${c.length > 2 ? `(${c})` : c}}{${mul(f[1])}\\cdot ${c.length > 2 ? `(${c})` : c}}` : `\\dfrac{${f[0]}}{${mul(f[1])}}`;
        TK.label(p, C, `$${tex}$`, b.x + b.w / 2, b.y + b.h / 2, C.ink, 15, b.w - 8);
      });
      const w = Math.min(64, (G.W - 20) / r.chips.length - 6);
      G.cards = r.chips.map((_, i) => ({ i, x: G.W / 2 - (r.chips.length * (w + 6) - 6) / 2 + i * (w + 6), y: G.cy, w, h: 36 }));
      G.cards.forEach(b => { if (G.drag?.i !== b.i) RK.chip(p, C, b, `$${r.chips[b.i]}$`, { size: 13 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 18, w, h: 36 }, `$${r.chips[G.drag.i]}$`, { on: true, size: 13 });
      RK.strip(p, C, G.fb, VELO.on ? '$\\text{elige un factor para cada una}$' : ok(s, r) ? `$${r.sum}$` : '$\\text{completa las dos fracciones}$', { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const b = (G.cards || []).find(b => hitBox(b, x, y)); if (b) { G.drag = { i: b.i, x, y }; return true; }
      const k = G.fr.findIndex(f => hitBox(f, x, y)); if (k >= 0 && G.s.m[k] != null) { G.s.m[k] = null; G.touch(); return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; const k = G.fr.findIndex(f => hitBox({ x: f.x - 6, y: f.y - 10, w: f.w + 12, h: f.h + 20 }, x, y)); if (k >= 0) { G.s.m[k] = d.i; G.touch(); } },
    demo(G) { const b = G.cards?.[0]; return b ? { from: { x: b.x + b.w / 2, y: b.y + 18 }, to: { x: G.fr[0].x + G.fr[0].w / 2, y: G.fr[0].y + 46 }, text: 'Arrastra a una fracción', ty: G.cy + 56 } : null; },
    peek: G => ({ cards: G.cards, fr: G.fr }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/media-vida.js
// La vida media (Álgebra, alg-73; spec 2026-11-18-algebra-revision): una sustancia que se reduce a la mitad cada T horas
// queda en A₀·(½)^(t/T). Se arrastra el tiempo (de media vida en media vida) por la curva de decaimiento; hay que llegar al
// momento en que queda la cantidad pedida. Al final el juego muestra la ecuación y su solución con logaritmos.
// params = { rounds: [{ A0, T, target, thing, unit }] }   state = { rounds: [{ i }] }   (t = i·T, i de 0 a 6)
GAMES['media-vida'] = (() => {
  const amt = (r, i) => r.A0 * 0.5 ** i;
  const need = r => Math.round(Math.log2(r.A0 / r.target));
  let ok = (s, r) => s.i === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ i: 0 }),
    ok,
    solution: r => `t = ${need(r) * r.T} h (${need(r)} medias vidas)`,
    prompt: r => `${r.A0} ${r.unit} de ${r.thing}, mitad cada ${r.T} h: ¿cuándo quedan ${r.target}?`,
    foot: () => 'Arrastra el tiempo por la curva',
    layout(G) { G.b = { x: 16, y: 100, w: G.W - 32, h: G.H * 0.5 }; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, i = G.locked && !ok(G.s, r) ? need(r) : G.s.i, V = { x0: 0, x1: 6 * r.T, y0: 0, y1: r.A0 * 1.1 }, M = G.M = RK.plane(p, C, G.b, V, { step: r.T });
      RK.curve(p, G.b, M, V, t => r.A0 * 0.5 ** (t / r.T), C.sky, 2.6);
      p.stroke(C.coral); p.strokeWeight(1.4); p.drawingContext.setLineDash([5, 4]); p.line(G.b.x, M.Y(r.target), G.b.x + G.b.w, M.Y(r.target)); p.drawingContext.setLineDash([]);
      for (let k = 0; k <= 6; k++) TK.label(p, C, `${k * r.T}`, M.X(k * r.T), G.b.y + G.b.h + 10, C.mute, 9, 30);
      const a = amt(r, i); drawDot(p, C, M.X(i * r.T), M.Y(a), 14, ok({ i }, r) ? C.ok : C.brand);
      TK.label(p, C, `$${+a.toFixed(3)}\\ \\text{${r.unit}}$`, Math.min(G.W - 50, M.X(i * r.T) + 40), M.Y(a) - 14, C.ink, 12, 80);
      RK.strip(p, C, G.fb, ok({ i }, r) ? `$${r.A0}\\left(\\tfrac12\\right)^{t/${r.T}} = ${r.target} \\Rightarrow t = ${r.T}\\log_2 \\tfrac{${r.A0}}{${r.target}} = ${i * r.T}$` : `$t = ${i * r.T}\\ \\text{h}:\\ ${+a.toFixed(3)}\\ \\text{${r.unit}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 15 });
    },
    press(G, x, y) { if (!hitBox({ x: G.b.x, y: G.b.y, w: G.b.w, h: G.b.h + 24 }, x, y)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(0), y: G.M.Y(G.r.A0) }, to: { x: G.M.X(G.r.T), y: G.M.Y(G.r.A0 / 2) }, text: 'Arrastra el tiempo', ty: G.b.y + G.b.h + 30 }),
    peek: G => ({ b: G.b, M: G.M }),
  });
  game.move = (G, x) => { const i = Math.max(0, Math.min(6, Math.round(G.M.iX(x) / G.r.T))); if (i !== G.s.i || !G.touched[G.cur]) { G.s.i = i; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/puntos-o-porciento.js
// Puntos porcentuales o por ciento (Álgebra, alg-13d; spec 2026-11-18-algebra-revision): si una tasa pasa del 20 % al 25 %,
// subió 5 puntos, pero creció un 25 %: el cambio se mide sobre el valor de antes. Dos barras (antes y después) y la de la
// diferencia; se arrastra el cambio relativo hasta que la diferencia, comparada con la barra de antes, quede bien medida.
// params = { rounds: [{ what, from, to }] }   state = { rounds: [{ p }] }   (p de −50 a 100, de 5 en 5)
GAMES['puntos-o-porciento'] = (() => {
  const P = Array.from({ length: 31 }, (_, i) => -50 + i * 5);
  const need = r => (r.to - r.from) / r.from * 100;
  let ok = (s, r) => Math.abs(s.p - need(r)) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ p: 0 }),
    ok,
    solution: r => `${r.to - r.from > 0 ? '+' : '−'}${Math.abs(r.to - r.from)} puntos = ${need(r) > 0 ? '+' : ''}${need(r)} %`,
    prompt: r => `${r.what} pasó del ${r.from} % al ${r.to} %. ¿En qué porcentaje cambió?`,
    foot: () => 'Arrastra el cambio: se mide sobre el valor de antes',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, pc = G.locked && !ok(G.s, r) ? need(r) : G.s.p, x0 = 24, u = (G.W - 60) / Math.max(r.from, r.to, r.from * 2), y = 112;
      [['antes', r.from, C.sky], ['después', r.to, C.mint]].forEach(([t, v, col], i) => { p.noStroke(); p.fill(col); p.rect(x0, y + i * 36, v * u, 24, 4); TK.label(p, C, `${t}: ${v} %`, x0 + v * u + 46, y + i * 36 + 12, C.ink, 10, 86); });
      const pred = r.from * (1 + pc / 100), good = ok({ p: pc }, r);
      p.noStroke(); p.fill(RK.al(p, good ? C.ok : C.coral, 150)); p.rect(x0, y + 80, pred * u, 24, 4);
      TK.label(p, C, `${r.from} con ${pc > 0 ? '+' : ''}${pc} %: ${+pred.toFixed(2)}`, G.W / 2, y + 120, good ? C.ok : C.mute, 11, G.W - 30);
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, P.length, P.indexOf(pc), i => (i % 5 === 0 ? `${P[i]}` : null));
      RK.strip(p, C, G.fb, `$\\dfrac{${r.to} - ${r.from}}{${r.from}} ${VELO.on ? '\\;?\\;' : good ? '=' : '\\ne'} ${pc}\\%$`, { kicker: `${Math.abs(r.to - r.from)} puntos de diferencia`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(10), y: G.tY }, to: { x: G.X(13), y: G.tY }, text: 'Arrastra el cambio', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = P[RK.pick(x, 24, G.W - 24, P.length)]; if (v !== G.s.p || !G.touched[G.cur]) { G.s.p = v; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/espejo-figura.js
// Reflejar una figura (Preuniversitario, pu-es-4; spec 2026-11-18-preuda-razonamiento-completo): en un espejo cada casilla queda
// a la misma distancia del eje, del otro lado; un espejo vertical cambia izquierda por derecha pero no arriba por abajo. Se
// pinta arrastrando el dedo por las casillas del otro lado del eje (arrastrar sobre una pintada la borra) hasta dibujar el reflejo.
// params = { rounds: [{ n, axis: 'v' | 'h', cells: [[col, fila]] }] }   (eje en la mitad de una cuadrícula de n × n)
// state = { rounds: [{ on: ['col,fila'] }] }
GAMES['espejo-figura'] = (() => {
  const mirror = (r, [x, y]) => (r.axis === 'v' ? [r.n - 1 - x, y] : [x, r.n - 1 - y]);
  const want = r => r.cells.map(c => mirror(r, c).join(',')).sort();
  let ok = (s, r) => [...s.on].sort().join('|') === want(r).join('|');
  const lay = G => { const r = G.r; G.u = Math.min(38, (G.W - 40) / r.n); G.o = { x: (G.W - r.n * G.u) / 2, y: 106 }; };
  const side = (r, x, y) => (r.axis === 'v' ? x >= r.n / 2 : y >= r.n / 2);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.45,
    init: () => ({ on: [] }),
    ok,
    answered: s => s.on.length > 0,
    solution: r => `${want(r).length} casillas reflejadas`,
    prompt: r => `Dibuja el reflejo en el espejo ${r.axis === 'v' ? 'vertical' : 'horizontal'}`,
    foot: () => 'Arrastra el dedo por las casillas del otro lado del espejo',
    layout(G) { lay(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.paint = null; lay(G); },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { on: want(r) } : G.s, u = G.u, o = G.o, good = G.locked && ok(s, r);
      for (let x = 0; x < r.n; x++) for (let y = 0; y < r.n; y++) {
        const k = `${x},${y}`, fig = r.cells.some(c => c[0] === x && c[1] === y), on = s.on.includes(k);
        p.stroke(RK.al(p, C.line, 140)); p.strokeWeight(1); p.fill(fig ? C.sky : on ? (good ? C.ok : C.coral) : side(r, x, y) ? RK.al(p, C.card, 200) : RK.al(p, C.card, 90)); p.rect(o.x + x * u, o.y + y * u, u, u);
      }
      p.stroke(C.brand); p.strokeWeight(3); if (r.axis === 'v') p.line(o.x + r.n * u / 2, o.y - 6, o.x + r.n * u / 2, o.y + r.n * u + 6); else p.line(o.x - 6, o.y + r.n * u / 2, o.x + r.n * u + 6, o.y + r.n * u / 2);
      RK.strip(p, C, G.fb, good ? '$\\text{es su reflejo}$' : `$\\text{${s.on.length} casillas pintadas}$`, { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const c = [Math.floor((x - G.o.x) / G.u), Math.floor((y - G.o.y) / G.u)]; if (c[0] < 0 || c[1] < 0 || c[0] >= G.r.n || c[1] >= G.r.n || !side(G.r, ...c)) return false; const k = c.join(','); G.paint = !G.s.on.includes(k); game.apply(G, k); return true; },
    drag(G, x, y) { if (G.paint == null) return false; const c = [Math.floor((x - G.o.x) / G.u), Math.floor((y - G.o.y) / G.u)]; if (c[0] >= 0 && c[1] >= 0 && c[0] < G.r.n && c[1] < G.r.n && side(G.r, ...c)) game.apply(G, c.join(',')); return true; },
    release(G) { G.paint = null; },
    demo: G => { const r = G.r, a = r.axis === 'v' ? [r.n - 1, 0] : [0, r.n - 1], b = r.axis === 'v' ? [r.n - 1, 2] : [2, r.n - 1]; return { from: { x: G.o.x + (a[0] + 0.5) * G.u, y: G.o.y + (a[1] + 0.5) * G.u }, to: { x: G.o.x + (b[0] + 0.5) * G.u, y: G.o.y + (b[1] + 0.5) * G.u }, text: 'Pinta arrastrando', ty: G.o.y + r.n * G.u + 18 }; },
    peek: G => ({ o: G.o, u: G.u }),
  });
  game.apply = (G, k) => { const on = G.s.on, i = on.indexOf(k); if (G.paint && i < 0) { on.push(k); G.touch(); } else if (!G.paint && i >= 0) { on.splice(i, 1); G.touch(); } };
  return Object.assign(game, { answer: r => ({ on: want(r) }) });
})();
;
//#archivo js/games/gira-figura.js
// Girar una figura (Preuniversitario, pu-es-4; spec 2026-11-18-preuda-razonamiento-completo): girar no le cambia la «mano» a
// una figura; solo cambia hacia dónde mira. A la izquierda está la figura pedida; a la derecha, la misma figura en otra
// posición. Se arrastra alrededor de la de la derecha para girarla de cuarto en cuarto de vuelta hasta que coincidan.
// params = { rounds: [{ cells: [[x, y]], k }] }   (la figura pedida es la de la derecha girada k cuartos)   state = { rounds: [{ q }] }
GAMES['gira-figura'] = (() => {
  const rot = (cells, q) => { let c = cells.map(p => [...p]); for (let i = 0; i < ((q % 4) + 4) % 4; i++) c = c.map(([x, y]) => [-y, x]); const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  let ok = (s, r) => same(rot(r.cells, s.q), rot(r.cells, r.k));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: r => ({ q: same(rot(r.cells, 0), rot(r.cells, r.k)) ? 1 : 0 }),
    ok,
    solution: r => `${r.k} cuarto${r.k === 1 ? '' : 's'} de vuelta`,
    prompt: () => 'Gira la figura de la derecha hasta que quede como la otra',
    foot: () => 'Arrastra alrededor de la figura de la derecha para girarla',
    layout(G) { G.cL = { x: G.W * 0.27, y: 190 }; G.cR = { x: G.W * 0.73, y: 190 }; G.u = Math.min(22, G.W * 0.06); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { q: r.k } : G.s, good = G.locked && ok(s, r), u = G.u;
      const shape = (cells, c, col) => { const w = Math.max(...cells.map(q => q[0])) + 1, h = Math.max(...cells.map(q => q[1])) + 1; cells.forEach(([x, y]) => { p.stroke(C.bg); p.strokeWeight(1.5); p.fill(col); p.rect(c.x - w * u / 2 + x * u, c.y - h * u / 2 + y * u, u, u, 2); }); };
      shape(rot(r.cells, r.k), G.cL, C.sky);
      p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 4]); p.circle(G.cR.x, G.cR.y, 130); p.drawingContext.setLineDash([]);
      shape(rot(r.cells, s.q), G.cR, good ? C.ok : C.coral);
      TK.label(p, C, 'así', G.cL.x, G.cL.y + 80, C.mute, 10, 40); TK.label(p, C, '↻ gírala', G.cR.x, G.cR.y + 80, C.mute, 10, 60);
      RK.strip(p, C, G.fb, good ? '$\\text{coinciden}$' : `$\\text{girada ${((s.q % 4) + 4) % 4} cuartos}$`, { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.hypot(x - G.cR.x, y - G.cR.y) > 90) return false; G.grab = true; G.a0 = Math.atan2(y - G.cR.y, x - G.cR.x); G.q0 = G.s.q; return true; },
    drag(G, x, y) { if (!G.grab) return false; const a = Math.atan2(y - G.cR.y, x - G.cR.x), d = Math.round((a - G.a0) / (Math.PI / 2)), q = ((G.q0 + d) % 4 + 4) % 4; if (q !== G.s.q || !G.touched[G.cur]) { G.s.q = q; G.touch(); } return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.cR.x + 60, y: G.cR.y }, to: { x: G.cR.x, y: G.cR.y + 60 }, text: 'Gira la figura', ty: G.cR.y + 100 }),
    peek: G => ({ cR: G.cR }),
  });
  return Object.assign(game, { answer: r => ({ q: r.k }) });
})();
;
//#archivo js/games/ordena-mediana.js
// La mediana pide orden (Preuniversitario, pu-gr-2; spec 2026-11-18-preuda-razonamiento-completo): los datos llegan
// revueltos. Se arrastran fichas a las casillas para escribirlos de menor a mayor (cada dato tantas veces como aparezca); la
// casilla del medio (o las dos del medio) está marcada, y al quedar en orden el juego dice la mediana.
// params = { rounds: [{ data: [números] }] }   state = { rounds: [{ f: [ficha | −1] }] }
GAMES['ordena-mediana'] = (() => {
  const tray = r => [...new Set(r.data)];
  const sorted = r => r.data.slice().sort((a, b) => a - b);
  const med = r => { const s = sorted(r), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const mid = (r, i) => { const n = r.data.length; return n % 2 ? i === (n - 1) / 2 : i === n / 2 - 1 || i === n / 2; };
  return CODK.fillGame({
    aspect: 1.4,
    prompt: () => 'Ordena los datos de menor a mayor',
    foot: 'Arrastra los valores en orden; cada uno tantas veces como aparezca',
    tray,
    need: r => sorted(r).map(v => tray(r).indexOf(v)),
    over: (r, i) => (mid(r, i) ? 'medio' : ''),
    done: r => `la mediana es ${med(r)}`,
    col: C => C.mint,
    decor(G) {
      const { p, C, r } = G;
      TK.label(p, C, 'Datos:', G.W / 2, 100, C.mute, 10, 80);
      TK.label(p, C, r.data.join('   '), G.W / 2, 128, C.ink, 16, G.W - 30);
      TK.label(p, C, `${r.data.length} datos`, G.W / 2, 156, C.mute, 10, 120);
    },
  });
})();
;
//#archivo js/games/balanza-promedio.js
// La balanza del promedio (Preuniversitario, pu-gr-2; spec 2026-11-18-preuda-razonamiento-completo): cada grupo es una pila de
// bloques (uno por persona) puesta sobre su promedio en una regla. Se arrastra el apoyo por debajo de la regla: la regla se
// inclina hacia el lado que pesa más. Queda quieta justo en el promedio de todos, que se acerca al grupo más grande y no es el
// promedio de los promedios.
// params = { rounds: [{ groups: [{ lab, n, mean }], lo, hi }] }   state = { rounds: [{ f }] }   (apoyo, de medio en medio)
GAMES['balanza-promedio'] = (() => {
  const total = r => r.groups.reduce((a, g) => a + g.n, 0);
  const need = r => r.groups.reduce((a, g) => a + g.n * g.mean, 0) / total(r);
  let ok = (s, r) => s.f === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ f: r.lo === need(r) ? r.lo + 0.5 : r.lo }),
    ok,
    solution: r => `(${r.groups.map(g => `${g.n} · ${g.mean}`).join(' + ')}) ÷ ${total(r)} = ${need(r)}`,
    prompt: () => '¿Cuál es el promedio de todos juntos?',
    foot: () => 'Arrastra el apoyo hasta que la regla quede quieta',
    layout(G) { G.ax = { x0: 34, x1: G.W - 34, y: 220 }; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { f: need(r) } : G.s, good = ok(s, r), ax = G.ax, X = v => ax.x0 + (v - r.lo) / (r.hi - r.lo) * (ax.x1 - ax.x0);
      const torque = r.groups.reduce((a, g) => a + g.n * (g.mean - s.f), 0), ang = Math.max(-0.2, Math.min(0.2, torque / total(r) / (r.hi - r.lo) * 1.5));
      const fx = X(s.f), cols = [C.sky, C.coral, C.mint];
      p.push(); p.translate(fx, ax.y); p.rotate(ang);
      p.stroke(C.ink); p.strokeWeight(3); p.line(X(r.lo) - fx, 0, X(r.hi) - fx, 0);
      for (let v = r.lo; v <= r.hi; v++) { p.strokeWeight(1); p.line(X(v) - fx, -3, X(v) - fx, 3); TK.label(p, C, String(v), X(v) - fx, 12, C.mute, 8, 20); }
      r.groups.forEach((g, i) => {
        const x = X(g.mean) - fx, sz = 12, per = 3;
        for (let k = 0; k < g.n; k++) { p.noStroke(); p.fill(cols[i % 3]); p.rect(x - per * sz / 2 + (k % per) * sz, -4 - sz - Math.floor(k / per) * sz, sz - 1, sz - 1, 2); }
        TK.label(p, C, `${g.lab}: ${g.n} · prom. ${g.mean}`, x, -18 - Math.ceil(g.n / per) * sz - (i % 2) * 14, C.ink, 9, 120);
      });
      p.pop();
      p.noStroke(); p.fill(good ? C.ok : C.brand); p.triangle(fx, ax.y + 3, fx - 14, ax.y + 30, fx + 14, ax.y + 30);
      TK.label(p, C, String(s.f), fx, ax.y + 44, C.brand, 12, 50);
      RK.strip(p, C, G.fb, good ? `$\\text{promedio de todos} = ${need(r)}$` : `$\\text{apoyo en}\\ ${s.f}$`, { kicker: good ? 'la regla queda quieta' : torque > 0 ? 'se inclina a la derecha' : 'se inclina a la izquierda', col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (y < G.ax.y - 10 || y > G.ax.y + 60) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => { const r = G.r, ax = G.ax, x = ax.x0 + (G.s.f - r.lo) / (r.hi - r.lo) * (ax.x1 - ax.x0); return { from: { x, y: ax.y + 20 }, to: { x: x + 70, y: ax.y + 20 }, text: 'Arrastra el apoyo', ty: ax.y + 70 }; },
    peek: G => ({ ax: G.ax }),
  });
  game.move = (G, x) => { const r = G.r, ax = G.ax, v = Math.max(r.lo, Math.min(r.hi, Math.round((r.lo + (x - ax.x0) / (ax.x1 - ax.x0) * (r.hi - r.lo)) * 2) / 2)); if (v !== G.s.f || !G.touched[G.cur]) { G.s.f = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ f: need(r) }) });
})();
;
//#archivo js/games/mueve-kit.js
// Kit de los juegos en movimiento por preguntas (Preuniversitario UdeA, razonamiento; spec 2026-11-20-preuda-movimiento).
// Seis juegos que reciben lo mismo que vuela-precios y rompe-cambios, pero con una mecánica física distinta cada uno:
// params = { rounds: [{ title, items: [{ ask, options: [...], answer }] }], miss? }. Va después de kit.js.
// Nada se mueve si no lo mueve el estudiante: lo que avanza solo (un aro en el aire, una carga que baja) se detiene y espera.
// s = { pick: opción elegida (índice de `options`) o −1, order: orden en pantalla, wrong: posición en pantalla del último
// error }. ok(s, item) = s.pick === item.answer.
const MV = (() => {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const orderOf = it => shuffledOrder(it.options.length, it.ask);
  // Definición para questGame (cada juego hace questGame(MV.quiz({ … }))): el enunciado es la pregunta y la solución,
  // «pregunta: respuesta».
  function quiz(def) {
    return {
      aspect: 1.3,
      idle: 'Sin prisa: solo se mueve lo que tú muevas',
      prompt: it => it.ask,
      solution: it => `${it.ask}: ${it.options[it.answer]}`,
      ok: (s, it) => !!s && s.pick === it.answer,
      answer: it => ({ pick: it.answer }),
      yes: it => `${it.options[it.answer]}. ¡Bien!`,
      ...def,
      init: (it, r, G) => ({ pick: -1, wrong: -1, order: orderOf(it), ...(def.init ? def.init(it, r, G) : {}) }),
      retry: G => { const w = G.s.wrong, s = def.init ? def.init(G.item, G.round, G) : {}; G.s = { pick: -1, wrong: w, order: G.s.order, ...s }; G._gl = null; },
    };
  }
  // El objeto llegó a la opción de la posición k: se califica. Fallar quita una vida y vuelve todo al inicio.
  function choose(G, k) {
    const s = G.s, it = G.item;
    s.pick = s.order[k]; s.wrong = k;
    const miss = G.params.miss;
    return G.submit(`«${it.options[s.pick]}» no es${miss ? `: ${miss}` : ''}`);
  }
  // Tono de la opción k: verde al acertar, rojo la del último error.
  const toneOf = (G, k) => (G.solved && G.s.order[k] === G.item.answer ? G.C.ok : G.s.wrong === k && !G.solved ? G.C.bad : null);
  // Rótulo de una opción: tarjeta con borde; si no cabe en un renglón, en dos.
  function tag(p, C, txt, cx, cy, w, h, tone) {
    drawPracticePanel(p, { x: cx - w / 2, y: cy - h / 2, w, h }, C.card, tone ?? C.line, 8, tone ? 2 : 1);
    p.noStroke(); p.fill(tone === C.ok ? C.ok : C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD);
    const s = String(txt);
    p.textSize(13);
    if (p.textWidth(s) <= w - 10 || !s.includes(' ') || (typeof formulaWanted === 'function' && formulaWanted(s))) { fitText(p, s, cx, cy + 1, w - 10, 13, h - 4); return; }
    p.textSize(12);
    const lines = wrapWords(s, w - 10, t => p.textWidth(t)).slice(0, 2);
    lines.forEach((ln, i) => fitText(p, ln, cx, cy + 1 + (i - (lines.length - 1) / 2) * 14, w - 8, 12));
  }
  // Puntos de un camino para el robot (cajas de tamaño cero, como las de questGame).
  const pt = (x, y) => ({ x, y, w: 0, h: 0 });
  // Color con transparencia (0 a 255).
  const alpha = (p, col, a) => { const c = p.color(col); c.setAlpha(a); return c; };
  return { clamp, orderOf, quiz, choose, toneOf, tag, pt, alpha };
})();
;
//#archivo js/games/rana-zenon.js
// La rana que se achica (Álgebra, suma geométrica y suma infinita; juego dinámico de la lección alg-14d): una rana
// salta sobre una recta numérica y cada salto es el anterior por una misma razón (8, 4, 2, 1…). Cada toque en el estanque
// es un salto: se ve la suma que lleva. Hay tres banderas. En las preguntas cortas («da 3 saltos: ¿dónde cae?») se da
// la cantidad de saltos y se toca la bandera donde quedó; en las infinitas hay que saltar varias veces, ver que cada
// vez avanza menos y tocar la bandera a la que se acerca sin llegar nunca. No hay reloj: se salta las veces que haga falta. Tocar otra bandera quita una vida. Sin vidas, la ronda empieza
// otra vez.
// params = { rounds: [{ title, items: [{ a1, r: [num, den], n?, flags: [a, b, c], answer, max }] }], lives? }
// state = { done: [n] }      Spec 2026-11-13-juegos-dinamicos-progresiones.

GAMES['rana-zenon'] = (() => {
  const MIN_INF = 5;   // saltos que hay que dar antes de responder una suma infinita
  const ratio = it => it.r[0] / it.r[1];
  // Suma de los k primeros saltos.
  function partial(it, k) { let s = 0, t = it.a1; for (let i = 0; i < k; i++) { s += t; t *= ratio(it); } return +s.toFixed(9); }
  const limitOf = it => +(it.a1 / (1 - ratio(it))).toFixed(9);
  const answerOf = it => (it.n ? partial(it, it.n) : limitOf(it));
  const fmt = v => String(+v.toFixed(3));
  const rtxt = it => (it.r[1] === 1 ? `${it.r[0]} veces` : it.r[0] === 1 ? ({ 2: 'la mitad', 3: 'la tercera parte', 4: 'la cuarta parte', 5: 'la quinta parte' }[it.r[1]] || `1/${it.r[1]}`) : `${it.r[0]}/${it.r[1]}`);

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => (state.done?.[i] ?? 0) >= r.items.length);
    const solution = params.rounds.map(r => r.items.map(it => (it.n ? `${it.n} saltos desde ${it.a1} (${rtxt(it)} cada vez): ${fmt(answerOf(it))}` : `saltos sin fin desde ${it.a1} (${rtxt(it)} cada vez): se acerca a ${fmt(answerOf(it))}`)).join(' · ')).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const st = { done: R.map(() => 0) };
    let locked = false, W = 0, H = 0, lineY = 0, queue = [], perm = [0, 1, 2], jumps = 0, frog = 0, hop = 0, from = 0, pause = 0, result = null, n = 0;
    const a = makeArcade(R.length, params.lives ?? 3, api, {
      start(i) { st.done[i] = 0; queue = R[i].items.map((_, k) => k); load(); },
      lost(i) { st.done[i] = 0; },
    });
    const item = () => R[a.cur].items[queue[0] ?? 0];
    const X = v => 22 + (v / item().max) * (W - 44);
    const need = it => it.n || MIN_INF;

    function layout(w, h) { W = w; H = h; lineY = h * 0.6; }
    function load() { const it = item(); perm = shuffledOrder(3, `${it.a1}|${it.flags.join()}|${n++}`); jumps = 0; frog = 0; from = 0; hop = 0; pause = 0; result = null; }
    function answer(i) {
      const it = item(), good = perm[i] === it.answer;
      result = { pick: i, good }; pause = good ? 1.3 : 1.4;
      if (good) { st.done[a.cur]++; a.hit(); a.say(it.n ? `Después de ${it.n} saltos: ${it.flags[it.answer]}` : `Se acerca a ${it.flags[it.answer]} y nunca lo pasa`, C.ok); }
      else { a.say(it.n ? `No cae en ${it.flags[perm[i]]}` : `No se acerca a ${it.flags[perm[i]]}`, C.bad); a.miss(); }
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => { layout(size.w, size.h); if (a.stopped) p.redraw(); };

      function step(dt) {
        a.tick(dt);
        if (a.phase !== 'play') return;
        const it = item();
        if (hop > 0) hop = Math.max(0, hop - dt / 0.28);
        if (pause > 0) {
          pause -= dt;
          if (pause <= 0) { if (result.good) queue.shift(); else queue.push(queue.shift()); if (!queue.length) { a.win(); return; } load(); }
          return;
        }
      }

      p.draw = () => {
        p.background(C.bg);
        const dt = frameDt(p);
        if (!locked) step(dt * a.slow);
        const r = R[a.cur], it = item(), fx = X(from + (frog - from) * (1 - hop)), up = Math.sin((1 - hop) * Math.PI) * (hop > 0 ? 26 : 0);

        drawArcadeHead(p, C, a, R.length);
        p.noStroke(); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(11); p.textAlign(p.CENTER, p.CENTER);
        fitText(p, `${r.title} · primer salto ${it.a1}, luego ${rtxt(it)} cada vez`, W / 2, 40, W - 24, 11);
        if (a.phase === 'play') {
          drawPill(p, C, it.n ? `Da ${it.n} saltos: ¿dónde cae?` : 'Sin parar: ¿a cuál se acerca?', W / 2, 68, C.sun, 15);
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(13); p.textAlign(p.CENTER, p.CENTER);
          p.text(jumps ? `saltos: ${jumps} · va en ${fmt(frog)}` : 'toca el estanque para saltar', W / 2, 96);
        }

        // El estanque, la recta y las banderas.
        const water = p.color(C.sky); water.setAlpha(60);
        p.noStroke(); p.fill(water); p.rect(8, lineY, W - 16, H - lineY - 36, 12);
        p.stroke(C.ink); p.strokeWeight(3); p.line(14, lineY, W - 14, lineY);
        const stepV = it.max > 12 ? 4 : 2;
        p.textStyle(p.BOLD); p.textSize(10); p.textAlign(p.CENTER, p.CENTER);
        for (let v = 0; v <= it.max; v += stepV) { p.stroke(C.ink); p.strokeWeight(1.5); p.line(X(v), lineY - 5, X(v), lineY + 5); p.noStroke(); p.fill(C.mute); p.text(v, X(v), lineY + 16); }
        if (a.phase !== 'idle' && !(locked || a.phase === 'all')) {
          perm.forEach((k, i) => {
            const x = X(+it.flags[k]), good = k === it.answer, col = result && result.pick === i ? (good ? C.ok : C.bad) : result && result.good && good ? C.ok : [C.coral, C.sky, C.mint][i];
            const top = lineY - 44 - i * 26;   // cada bandera a una altura distinta: no se tapan si quedan juntas
            p.stroke(C.ink); p.strokeWeight(2); p.line(x, lineY, x, top);
            drawPill(p, C, it.flags[k], x + 20 > W - 26 ? x - 20 : x + 20, top + 2, col, 13);
          });
          // Los saltos ya dados (arcos) y el marcador que salta.
          p.noFill(); p.stroke(C.mint); p.strokeWeight(2);
          for (let k = 0; k < jumps - (hop > 0 ? 1 : 0); k++) { const x0 = X(partial(it, k)), x1 = X(partial(it, k + 1)); p.arc((x0 + x1) / 2, lineY, x1 - x0, Math.min(40, (x1 - x0) * 0.8), Math.PI, 0); }
          const sh = p.color(C.mint); sh.setAlpha(60); p.noStroke(); p.fill(sh); p.ellipse(fx, lineY - 1, 18 - up * 0.2, 5);
          drawDot(p, C, fx, lineY - 9 - up, 13, C.mint);
        }

        arcadeToast(p, C, a, W / 2, H - 17, locked);
        const mid = lineY + (H - lineY - 36) / 2;
        if (locked || a.phase === 'all') drawArcadeSummary(p, C, R.map((rr, i) => ({ ok: st.done[i] >= rr.items.length, text: `${rr.title}: ${Math.min(st.done[i], rr.items.length)} de ${rr.items.length}` })), 170);
        else drawArcadeBanner(p, C, a, 170, { idle: 'Sin prisa: toca el estanque para saltar', lost: 'Demasiadas banderas equivocadas' });
        if (a.phase === 'play' && pause <= 0) {
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(12); p.textAlign(p.CENTER, p.CENTER);
          p.text(jumps < need(it) ? `Salta ${need(it) - jumps} ${need(it) - jumps === 1 ? 'vez' : 'veces'} más` : 'Ahora toca la bandera', W / 2, mid);
        }
        if (!a.toast || locked || a.phase === 'idle' || a.phase === 'all') {
          p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(11); p.textAlign(p.CENTER, p.CENTER);
          p.text(locked || a.phase === 'all' ? '¡Suma completa! Ya puedes comprobar' : 'Estanque: saltar · bandera: responder', W / 2, H - 16);
        }
        arcadeStop(p, a, locked);
      };

      p.mousePressed = () => {
        if (!inCanvas(p)) return;
        const tp = a.tap(locked);
        if (tp === 'off') return;
        if (tp !== 'play' || pause > 0) return false;
        const it = item();
        // ¿Tocó una bandera? (su píldora o su asta); si no, es un salto.
        // Gana la píldora más cercana (están apiladas y pueden quedar casi una sobre otra); el asta solo si no hay píldora.
        const geo = perm.map((k, i) => { const x = X(+it.flags[k]), top = lineY - 44 - i * 26; return { x, top, px: x + 20 > W - 26 ? x - 20 : x + 20, py: top + 2 }; });
        let f = -1, bd = Infinity;
        geo.forEach((g, i) => { const dx = Math.abs(p.mouseX - g.px), dy = Math.abs(p.mouseY - g.py); if (dx <= 30 && dy <= 13 && dx + dy * 3 < bd) { bd = dx + dy * 3; f = i; } });
        if (f < 0) f = geo.findIndex(g => Math.abs(p.mouseX - g.x) < 12 && p.mouseY > g.top + 15 && p.mouseY < lineY - 12);
        if (f >= 0 && p.mouseY < lineY - 10) {
          if (jumps < need(it)) a.say(it.n ? `Primero da los ${it.n} saltos` : 'Salta más veces: mira cuánto avanza', C.sun);
          else answer(f);
          return false;
        }
        if (p.mouseY < lineY) return false;
        if (it.n && jumps >= it.n) { a.say(`Ya diste los ${it.n} saltos: toca la bandera`, C.sun); return false; }
        if (hop > 0 || jumps >= 14) return false;
        from = frog; jumps++; frog = partial(it, jumps); hop = 1; api.sfx?.tap?.();
        return false;
      };
    }, 1.3);

    return {
      loaded: m.ready,
      getState: () => ({ done: [...st.done] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
      // Para pruebas en el navegador: lo que hay en pantalla en este momento.
      peek: () => { const it = item(); return { phase: a.phase, cur: a.cur, lives: a.lives, W, H, jumps, need: need(it), pause, hopping: hop > 0, pondY: lineY + 50, flags: perm.map((k, i) => { const x = X(+it.flags[k]); return { x: x + 20 > W - 26 ? x - 20 : x + 20, y: lineY - 42 - i * 26, good: k === it.answer }; }) }; },
    };
  }

  return { grade, create, partial, limitOf, answerOf };
})();
;
//#archivo js/games/salta-la-coma.js
// Salta el punto (Álgebra, notación científica; lección alg-21b): los dígitos de un número con su punto decimal y,
// al lado, una potencia de 10. Con ◀ y ▶ se corre el punto un lugar: el número de adelante se hace diez veces más
// chico o más grande y el exponente de 10 lo compensa, así que el valor no cambia. Meta 'sci': dejar un solo dígito
// (no cero) antes del punto. Meta 'std': dejar 10⁰, o sea, escribir el número completo.
// params = { rounds: [{ digits, point, exp?, goal: 'sci' | 'std' }] }   digits: cadena; point: cuántos dígitos van antes del punto
// state = { rounds: [{ pt }] }      Spec 2026-11-15-torres-de-potencias.

GAMES['salta-la-coma'] = (() => {
  const expAt = (r, pt) => (r.exp ?? 0) + r.point - pt;
  const first = r => r.digits.search(/[1-9]/);
  // Dónde debe quedar el punto.
  const goalPt = r => (r.goal === 'sci' ? first(r) + 1 : r.point + (r.exp ?? 0));
  // El número de adelante, sin ceros de sobra: «003.840» → «3.84».
  function coefTxt(r, pt) {
    const a = r.digits.slice(0, pt).replace(/^0+(?=\d)/, '') || '0', b = r.digits.slice(pt).replace(/0+$/, '');
    return b ? `${a}.${b}` : a;
  }
  const numTxtOf = (r, pt) => `${coefTxt(r, pt)} × 10${sup(expAt(r, pt))}`;

  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ pt: r.point }),
    ok: (s, r) => s.pt === goalPt(r),
    solution: r => `${numTxtOf(r, r.point)} = ${r.goal === 'sci' ? numTxtOf(r, goalPt(r)) : coefTxt(r, goalPt(r))}`,
    prompt: r => (r.goal === 'sci' ? 'Corre el punto hasta dejar un solo dígito, que no sea cero, antes de él' : 'Corre el punto hasta que la potencia de 10 sea 10⁰: el número completo'),
    foot: (r, s) => `Cada salto cambia el exponente en 1 · saltos: ${Math.abs(s.pt - r.point)}`,
    layout(G) { G.btn = [{ x: G.W / 2 - 96, y: G.H - 76, w: 88, h: 38, d: -1 }, { x: G.W / 2 + 8, y: G.H - 76, w: 88, h: 38, d: 1 }]; },
    draw(G) {
      const { p, C, W, H, s, r } = G, n = r.digits.length, cw = Math.min(34, (W - 30) / n), x0 = W / 2 - (n * cw) / 2, y = 128;
      const a0 = Math.max(0, Math.min(s.pt - 1, first(r))), b1 = Math.max(s.pt, r.digits.replace(/0+$/, '').length);   // lo que de verdad se lee
      for (let i = 0; i < n; i++) {
        const live = i >= a0 && i < b1;
        drawTile(p, C, { x: x0 + i * cw + 2, y, w: cw - 4, h: 44 }, r.digits[i], { fill: live ? C.cream : C.card, ink: live ? undefined : C.mute, size: 22, r: 8, lift: live ? 3 : 0 });
      }
      const px = x0 + s.pt * cw;
      p.noStroke(); p.fill(C.coral); p.circle(px, y + 50, 13);
      if (s.pt !== r.point) {   // el camino del punto, salto a salto
        const dir = Math.sign(s.pt - r.point);
        p.noFill(); p.stroke(C.coral); p.strokeWeight(2);
        for (let k = r.point; k !== s.pt; k += dir) p.arc(x0 + (k + dir / 2) * cw, y + 58, cw, 20, 0, Math.PI);
      }
      const good = !VELO.on && s.pt === goalPt(r);
      p.noStroke(); p.fill(good ? C.ok : C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); p.textSize(24);
      fitText(p, numTxtOf(r, s.pt), W / 2, y + 108, W - 30, 24);
      p.fill(C.mute); p.textSize(12);
      p.text(r.goal === 'sci' ? 'entre 1 y 10, por una potencia de 10' : 'el mismo número, escrito de otra forma', W / 2, y + 128);
      G.btn.forEach(b => drawTile(p, C, b, b.d < 0 ? '◀ punto' : 'punto ▶', { fill: C.cream, size: 14, r: 10, lift: 2 }));
    },
    press(G, x, y) {
      const b = G.btn.find(q => hitBox(q, x, y));
      if (!b) return false;
      G.s.pt = Math.max(1, Math.min(G.r.digits.length, G.s.pt + b.d)); G.touch();
      return true;
    },
    peek: G => ({ btn: G.btn, goal: goalPt(G.r) }),
  });
  return { ...game, expAt, goalPt, coefTxt, numTxtOf };
})();
;
//#archivo js/games/pisa-huellas.js
// Pisa las huellas (Álgebra, progresiones aritméticas). Un caminante da pasos iguales sobre la recta: el paso 1 cae
// en a₁ y cada paso avanza d (o retrocede, si d es negativo). Dos banderas marcan dónde cayeron dos pasos conocidos.
// Con − / + se fijan a₁ y d; las huellas numeradas se mueven en vivo. Gana cuando las dos huellas pisan sus banderas:
// aₖ = a₁ + (k − 1)d.
// params = { rounds: [{ known: [[k, valor], [k, valor]], a1, d }] }   state = { ans: [[a1, d] | null por ronda] }

GAMES['pisa-huellas'] = (() => {
  const termAt = (a1, d, k) => a1 + (k - 1) * d;
  const okRound = (a, r) => Array.isArray(a) && r.known.every(([k, v]) => termAt(a[0], a[1], k) === v);

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => okRound(state.ans?.[i], r));
    return { ok, solution: params.rounds.map(r => `a₁ = ${r.a1}, d = ${r.d}`.replace(/-/g, '−')).join(' · ') };
  }

  const neg = v => String(v).replace('-', '−');

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const A = R.map(() => ({ a1: 0, d: 1, touched: false }));
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], B = {}, hold = null;

    function layout(w, h) {
      W = w; H = h; tabs = roundTabs(R.length, w);
      const bw = 44, y1 = h - 92, y2 = h - 48;
      B = { aM: { x: w - 2 * bw - 22, y: y1, w: bw, h: 36 }, aP: { x: w - bw - 12, y: y1, w: bw, h: 36 },
        dM: { x: w - 2 * bw - 22, y: y2, w: bw, h: 36 }, dP: { x: w - bw - 12, y: y2, w: bw, h: 36 } };
    }
    function change(f) {
      if (locked) return;
      const a = A[cur]; f(a); a.touched = true;
      api.ready(A.every(x => x.touched)); api.sfx?.tap?.();
    }
    // Recta fija por ronda (las banderas no se mueven): abarca los pasos correctos con margen. Las huellas que caen
    // fuera no se amontonan: se cuentan con una flecha en el borde.
    function range(r) {
      const n = Math.max(...r.known.map(k => k[0])) + 1;
      const vals = Array.from({ length: n }, (_, k) => termAt(r.a1, r.d, k + 1));
      return { n, lo: Math.min(0, ...vals) - 3, hi: Math.max(...vals) + 3 };
    }
    // Cada botón: qué hace al tocarlo (mantenerlo pulsado repite el paso).
    const ACT = {
      aM: a => { a.a1 = Math.max(-30, a.a1 - 1); }, aP: a => { a.a1 = Math.min(40, a.a1 + 1); },
      dM: a => { a.d = Math.max(-10, a.d - 1); }, dP: a => { a.d = Math.min(10, a.d + 1); },
    };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function button(b, t) {
        drawTile(p, C, b, t, { fill: C.sky, r: 9, lift: 2, size: 20 });
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], a = locked && !okRound([A[cur].a1, A[cur].d], r) ? { a1: r.a1, d: r.d } : A[cur];
        const good = okRound([A[cur].a1, A[cur].d], r);
        drawTabs(p, C, tabs, cur, i => (locked ? (okRound([A[i].a1, A[i].d], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : A[i].touched ? C.Q : C.line));
        const [[k1, v1], [k2, v2]] = r.known;
        p.textAlign(p.CENTER, p.CENTER); p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
        fitText(p, `El paso ${k1} cayó en ${neg(v1)} y el paso ${k2} en ${neg(v2)}`, W / 2, 56, W - 24, 14);
        p.fill(C.mute); p.textStyle(p.NORMAL); fitText(p, 'Elige el primer paso y el salto', W / 2, 76, W - 24, 12);
        // Recta
        if (hold && p.mouseIsPressed && !locked && p.frameCount - hold.f > 18 && p.frameCount % 4 === 0) change(ACT[hold.k]);
        const { n, lo, hi } = range(r), x0 = 16, x1 = W - 16, ly = H * 0.47;
        const X = v => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
        p.stroke(C.ink); p.strokeWeight(3); p.line(x0, ly, x1, ly);
        const every = hi - lo > 60 ? 10 : hi - lo > 30 ? 5 : hi - lo > 14 ? 2 : 1;
        for (let v = Math.ceil(lo); v <= hi; v++) {
          if (v % every) continue;
          p.stroke(C.ink); p.strokeWeight(1.5); p.line(X(v), ly - 5, X(v), ly + 5);
          if (v % (every * 2) === 0 || every >= 5) { p.noStroke(); p.fill(C.mute); p.textSize(10); p.text(neg(v), X(v), ly + 34); }
        }
        // Banderas de los pasos conocidos
        for (const [k, v] of r.known) {
          const fx = X(v);
          p.stroke(C.ink); p.strokeWeight(1.5); p.line(fx, ly, fx, ly - 46);
          p.noStroke(); p.fill(C.coral); p.triangle(fx, ly - 46, fx + 13, ly - 41.5, fx, ly - 37);
          p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(10); p.text(`paso ${k}`, fx, ly - 54);
        }
        // Huellas: arriba y abajo de la recta, alternadas, para que no se tapen
        let left = 0, right = 0;
        for (let k = 1; k <= n; k++) {
          const v = termAt(a.a1, a.d, k);
          if (v < lo) { left++; continue; }
          if (v > hi) { right++; continue; }
          const x = X(v), up = k % 2 === 1, y = up ? ly - 16 : ly + 16;
          const hit = !VELO.on && r.known.some(([kk, vv]) => kk === k && vv === v);
          const fc = hit || locked ? C.ok : C.sky;   // huellas azules; verdes cuando pisan una bandera
          p.noStroke(); p.fill(fc); p.ellipse(x, y, 14, 18);
          p.fill(inkOn(fc, C.bg)); p.textStyle(p.BOLD); p.textSize(9); p.text(k, x, y + 1);
        }
        p.noStroke(); p.fill(C.brand); p.textStyle(p.BOLD); p.textSize(11);
        if (left) { p.triangle(x0 - 6, ly, x0 + 2, ly - 5, x0 + 2, ly + 5); p.textAlign(p.LEFT, p.CENTER); p.text(`${left} huellas`, x0, ly + 54); }
        if (right) { p.triangle(x1 + 6, ly, x1 - 2, ly - 5, x1 - 2, ly + 5); p.textAlign(p.RIGHT, p.CENTER); p.text(`${right} huellas`, x1, ly + 54); }
        p.textAlign(p.CENTER, p.CENTER);
        // Controles y lectura
        p.textAlign(p.LEFT, p.CENTER); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(15);
        p.text(`a₁ = ${neg(a.a1)}`, 16, B.aM.y + 18); p.text(`d = ${neg(a.d)}`, 16, B.dM.y + 18);
        p.textAlign(p.CENTER, p.CENTER);
        button(B.aM, '−'); button(B.aP, '+'); button(B.dM, '−'); button(B.dP, '+');
        const msg = locked ? (good ? '¡Las dos huellas pisan su bandera!' : `Era a₁ = ${neg(r.a1)} y d = ${neg(r.d)}`)
          : `paso ${k2}: ${neg(a.a1)} + ${k2 - 1} · ${a.d < 0 ? `(${neg(a.d)})` : a.d} = ${neg(termAt(a.a1, a.d, k2))}`;
        p.fill(locked ? C.ok : C.mute); p.textStyle(p.NORMAL); fitText(p, msg, W / 2, B.aM.y - 18, W - 24, 12);
      };

      p.mousePressed = () => {
        const x = p.mouseX, y = p.mouseY;
        const tb = tabs.findIndex(b => hitBox(b, x, y));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        for (const k of Object.keys(ACT)) if (hitBox(B[k], x, y)) { change(ACT[k]); hold = { k, f: p.frameCount }; return false; }
      };
      p.mouseReleased = () => { hold = null; };
    }, 1.25);

    return {
      loaded: m.ready,
      getState: () => ({ ans: A.map(a => (a.touched ? [a.a1, a.d] : null)) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, termAt };
})();
;
//#archivo js/games/porcentaje-cambio.js
// El porcentaje de cambio (Álgebra, aumentos y descuentos). Una cantidad pasa de un valor viejo a uno nuevo (dos barras).
// Con −10, −1, +1, +10 se fija cuánto cambió en porcentaje: (nuevo − viejo) / viejo · 100. Una regla marca cada 10 %
// de la cantidad vieja, que es el 100 %. Enseña que el cambio se mide sobre el valor de antes y que subir y bajar no son
// simétricos (de 40 a 50 es +25 %, pero de 50 a 40 es −20 %).
// params = { rounds: [{ from, to, unit }] }   state = { pcts: [número | null por ronda] }

GAMES['porcentaje-cambio'] = (() => {
  const changeOf = r => Math.round(((r.to - r.from) / r.from) * 100 * 1e6) / 1e6;
  const okRound = (v, r) => v === changeOf(r);
  const sign = v => (v > 0 ? `+${v}` : String(v).replace('-', '−'));

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => okRound(state.pcts?.[i], r));
    return { ok, solution: params.rounds.map(r => `${r.from} → ${r.to}: ${sign(changeOf(r))} %`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const V = R.map(() => 0), touched = R.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], B = [];

    function layout(w, h) {
      W = w; H = h; tabs = roundTabs(R.length, w);
      const bw = (w - 24 - 18) / 4;
      B = [-10, -1, 1, 10].map((d, k) => ({ d, x: 12 + k * (bw + 6), y: h - 48, w: bw, h: 36 }));
    }
    function step(d) {
      if (locked) return;
      V[cur] = Math.max(-100, Math.min(300, V[cur] + d)); touched[cur] = true;
      api.ready(touched.every(Boolean)); api.sfx?.tap?.();
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], good = okRound(V[cur], r), v = locked && !good ? changeOf(r) : V[cur];
        drawTabs(p, C, tabs, cur, i => (locked ? (okRound(V[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Q : C.line));
        p.textAlign(p.CENTER, p.CENTER); p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
        fitText(p, `Pasó de ${r.from} a ${r.to}${r.unit ? ' ' + r.unit : ''}`, W / 2, 56, W - 24, 15);
        p.fill(C.mute); p.textStyle(p.NORMAL); fitText(p, '¿En qué porcentaje cambió?', W / 2, 78, W - 24, 12);
        // Barras: antes (el 100 %) y después
        const base = H - 112, top = 100, mx = Math.max(r.from, r.to) * 1.08;
        const hh = val => ((base - top) * Math.max(0, val)) / mx, bw = Math.min(64, (W - 60) / 2);
        const xa = W / 2 - bw - 12, xb = W / 2 + 12;
        // Regla de porcentajes de «antes»: una raya cada 10 % (más marcada cada 50 %), para medir sin dar la respuesta.
        for (let k = 1; r.from * k / 10 <= mx; k++) {
          const y = base - hh(r.from * k / 10), big = k % 5 === 0;
          p.stroke(C.line); p.strokeWeight(big ? 1.5 : 0.8); p.line(xa - (big ? 10 : 5), y, xb + bw, y);
          if (big) { p.noStroke(); p.fill(C.mute); p.textSize(9); p.textAlign(p.RIGHT, p.CENTER); p.text(`${k * 10} %`, xa - 12, y); p.textAlign(p.CENTER, p.CENTER); }
        }
        p.noStroke(); p.fill(C.sky); p.rect(xa, base - hh(r.from), bw, hh(r.from), 6, 6, 0, 0);
        p.fill(C.sun); p.rect(xb, base - hh(r.to), bw, hh(r.to), 6, 6, 0, 0);
        if (locked && !good) {   // al fallar: lo elegido (rojo) y lo correcto (verde) aplicados a «antes»
          const mine = r.from * (1 + V[cur] / 100);
          p.drawingContext.setLineDash([5, 4]); p.noFill(); p.strokeWeight(2);
          p.stroke(C.bad); p.rect(xb - 4, base - hh(mine), bw + 8, hh(mine));
          p.stroke(C.ok); p.rect(xb - 7, base - hh(r.to), bw + 14, hh(r.to));
          p.drawingContext.setLineDash([]);
        }
        p.stroke(C.mute); p.strokeWeight(2); p.line(16, base, W - 16, base);
        // Los valores van dentro de las barras: arriba de ellas cruzaría la regla.
        p.noStroke(); p.fill(C.bg); p.textStyle(p.BOLD); p.textSize(13);
        p.fill(inkOn(C.sky, C.bg)); p.text(String(r.from), xa + bw / 2, base - hh(r.from) + 12); p.fill(inkOn(C.sun, C.bg)); p.text(String(r.to), xb + bw / 2, base - hh(r.to) + 12);
        p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(11);
        p.text('antes (100 %)', xa + bw / 2, base + 12); p.text('después', xb + bw / 2, base + 12);
        // Lectura del cambio elegido
        p.fill(locked ? C.ok : C.brand); p.textStyle(p.BOLD);
        drawPill(p, C, `cambio: ${sign(v)} %`, W / 2, base + 38, locked ? C.ok : C.sun, 16);
        for (const b of B) {
          drawTile(p, C, b, b.d > 0 ? `+${b.d}` : `−${-b.d}`, { fill: b.d > 0 ? C.mint : C.coral, r: 9, lift: 2, size: 15 });
        }
      };

      p.mousePressed = () => {
        const x = p.mouseX, y = p.mouseY;
        const tb = tabs.findIndex(b => hitBox(b, x, y));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        const b = B.find(b => hitBox(b, x, y));
        if (b) { step(b.d); return false; }
      };
    }, 1.35);

    return {
      loaded: m.ready,
      getState: () => ({ pcts: V.map((v, i) => (touched[i] ? v : null)) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, changeOf };
})();
;
//#archivo js/games/mapa-del-texto.js
// Mapa del texto (lectura, kit LEC): a cada párrafo se le arrastra la etiqueta de lo que hace (plantea, explica, da un ejemplo,
// objeta, concluye…). Abajo se va armando el esqueleto del texto, párrafo por párrafo. Entrena «el párrafo cumple la función de».
// params = { doc, labels: [etiquetas, pueden sobrar], key: [índice de la etiqueta de cada párrafo], ask? }
GAMES['mapa-del-texto'] = LEC.drop('mapa-del-texto', {
  norm: p => {
    const want = p.key.map(k => p.labels[k]);
    return [{
      ask: p.ask || 'Arrastra a cada párrafo lo que hace en el texto.',
      chips: p.labels,
      zones: p.doc.paras.map((_, i) => ({ label: `¶${i + 1}`, cap: 1 })),
      key: p.labels.map(t => { const zs = want.map((w, i) => w === t ? i : -1).filter(i => i >= 0); return zs.length ? zs : null; }),
    }];
  },
  render: (r, u) => {
    const rows = r.zones.map((_, zi) => u.zone(zi, { cls: 'lec-row', before: `<span class="lec-first">${u.esc(u.first(u.doc.paras[zi], 6))}</span>` })).join('');
    const esq = r.zones.map((_, zi) => { const c = u.placed(zi)[0]; return `<span class="lec-bone${c == null ? ' gap' : ''}">${zi + 1} ${c == null ? '…' : u.fmt(r.chips[c])}</span>`; }).join('<span class="lec-arrow">→</span>');
    return `<div class="lec-zones lec-rows">${rows}</div><div class="lec-esq" aria-label="Esqueleto del texto">${esq}</div>${u.pool()}`;
  },
});
;
//#archivo js/games/resume-parrafo.js
// Resume el párrafo (lectura, kit LEC): para cada párrafo se arrastra la frase que dice su idea central. Sobran resúmenes que se
// quedan en un detalle o que dicen más de lo que el párrafo dice. Entrena la idea central y el «propósito principal».
// params = { doc, paras: [números de párrafo], options: [resúmenes], key: [índice del resumen de cada párrafo listado], ask? }
GAMES['resume-parrafo'] = LEC.drop('resume-parrafo', {
  norm: p => [{
    ask: p.ask || 'Arrastra a cada párrafo la frase que resume su idea central.',
    chips: p.options,
    zones: p.paras.map(n => ({ label: `¶${n}`, cap: 1 })),
    key: p.options.map((_, c) => { const j = p.key.indexOf(c); return j >= 0 ? j : null; }),
  }],
  render: (r, u) => `<div class="lec-zones lec-rows">${r.zones.map((z, zi) => u.zone(zi, { cls: 'lec-row lec-wide', before: `<span class="lec-first">${u.esc(u.first(u.doc.paras[+z.label.slice(1) - 1], 6))}</span>` })).join('')}</div>${u.pool()}`,
});
;
//#archivo js/games/donde-buscar.js
// ¿Dónde lo busco? (lectura, kit LEC): cada pregunta del examen se arrastra al párrafo al que hay que volver para responderla.
// El examen casi siempre se gana volviendo al texto; esto entrena a ubicar rápido sin releerlo entero.
// params = { doc, cards: [[pregunta, [párrafos que sirven]]], ask? }
GAMES['donde-buscar'] = LEC.drop('donde-buscar', {
  norm: p => [{
    ask: p.ask || 'Lleva cada pregunta al párrafo donde está su respuesta.',
    chips: p.cards.map(c => c[0]),
    zones: p.doc.paras.map((_, i) => ({ label: `¶${i + 1}`, cap: 0 })),
    key: p.cards.map(c => c[1].map(n => n - 1)),
  }],
  render: (r, u) => `<div class="lec-zones lec-shelf">${r.zones.map((_, zi) => u.zone(zi, { cls: 'lec-shelf-z', before: `<span class="lec-first">${u.esc(u.first(u.doc.paras[zi], 4))}</span>` })).join('')}</div>${u.pool()}`,
});
;
//#archivo js/games/lupa-evidencia.js
// Lupa de evidencia (lectura, kit LEC): cada afirmación va a una de tres cajas: el texto lo dice (con otras palabras o tal cual),
// se deduce de lo que dice, o el texto no lo dice (aunque suene razonable). Las cajas se llenan a la vista. Entrena la diferencia
// entre información explícita, inferencia y lo que el lector añade, que es la trampa más común del examen.
// params = { doc, cards: [[afirmación, 0 lo dice | 1 se deduce | 2 no lo dice]], ask? }
GAMES['lupa-evidencia'] = LEC.drop('lupa-evidencia', {
  norm: p => [{
    ask: p.ask || 'Pon cada afirmación en su caja: ¿lo dice el texto, se deduce o no lo dice?',
    chips: p.cards.map(c => c[0]),
    zones: [{ label: 'Lo dice el texto', cap: 0 }, { label: 'Se deduce', cap: 0 }, { label: 'No lo dice', cap: 0 }],
    key: p.cards.map(c => c[1]),
  }],
  render: (r, u) => {
    const icon = ['<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5 L20 20"/>', '<path d="M4 7h14M4 12h10M4 17h6"/><path d="M15 15l3 3 4-6"/>', '<circle cx="12" cy="12" r="8"/><path d="M6 18 L18 6"/>'];
    const n = r.chips.length;
    return `<div class="lec-zones lec-bins">${r.zones.map((_, zi) => u.zone(zi, { cls: 'lec-bin', before: `<svg class="lec-ico" viewBox="0 0 24 24" aria-hidden="true">${icon[zi]}</svg><span class="lec-level" style="--lv:${Math.round(100 * u.count(zi) / n)}%"></span>` })).join('')}</div>${u.pool()}`;
  },
});
;
//#archivo js/games/intruso-excepto.js
// El intruso de la pregunta EXCEPTO (lectura, kit LEC): las cuatro opciones de una pregunta «EXCEPTO» se llevan al párrafo que las
// respalda. Tres encuentran casa; la que no la encuentra va a «No aparece» y es la respuesta. Enseña el método: verificar cada
// opción contra el texto en vez de elegir la que «suena rara».
// params = { doc, ask, cards: [[opción, [párrafos] | null si es la que no está]] }
GAMES['intruso-excepto'] = LEC.drop('intruso-excepto', {
  norm: p => {
    const zones = [...p.doc.paras.map((_, i) => ({ label: `¶${i + 1}`, cap: 0 })), { label: 'No aparece', cap: 1 }];
    return [{ ask: p.ask, chips: p.cards.map(c => c[0]), zones, key: p.cards.map(c => c[1] ? c[1].map(n => n - 1) : zones.length - 1) }];
  },
  render: (r, u) => {
    const last = r.zones.length - 1;
    return `<div class="lec-zones lec-shelf">${r.zones.slice(0, last).map((_, zi) => u.zone(zi, { cls: 'lec-shelf-z' })).join('')}</div>`
      + `<div class="lec-zones lec-none">${u.zone(last, { cls: 'lec-out' })}</div>${u.pool()}`;
  },
});
;
//#archivo js/games/caso-nuevo.js
// Un caso nuevo (lectura, kit LEC): arriba la idea del texto; abajo, situaciones que el texto no menciona. Cada una se lleva a
// «Aplica la idea» o a «No la aplica». Entrena las preguntas de aplicación y analogía («un caso semejante sería…»).
// params = { doc, principle, cards: [[situación, true si aplica la idea]], ask? }
GAMES['caso-nuevo'] = LEC.drop('caso-nuevo', {
  norm: p => [{
    ask: p.ask || '¿Cuáles situaciones repiten la idea del texto?',
    chips: p.cards.map(c => c[0]),
    zones: [{ label: 'Aplica la idea', cap: 0 }, { label: 'No la aplica', cap: 0 }],
    key: p.cards.map(c => c[1] ? 0 : 1),
    principle: p.principle,
  }],
  render: (r, u) => `<p class="lec-thesis"><span class="lec-zl">La idea del texto</span>${u.fmt(r.principle)}</p>`
    + `<div class="lec-zones lec-pans">${u.zone(0, { cls: 'lec-dock' })}${u.zone(1, { cls: 'lec-dock lec-dock-no' })}</div>${u.pool()}`,
});
;
//#archivo js/games/lab-pendulo.js
// Laboratorio del péndulo (spec 2026-11-30-laboratorios-virtuales-design): se cambia la cuerda arrastrando la marca de la
// regla, se cuelga una pesa, se hala y se suelta; cada vaivén se anota en el cuaderno y su punto sale en la gráfica. Las
// misiones piden concluir con ensayos justos (solo cambia una cosa) o armar un péndulo con un período dado.
// Estado: { ensayos: [{ L, m, g }], concluye: índice | null }. params: { meta: 'm' | 'L' | 'g' | 'reloj', usa, ini, frase,
// ops, va } y en 'reloj' { g, lo, hi }. Va después de lab-kit.js.
const PENDULO = (() => {
  const G = { tierra: 9.8, marte: 3.7, luna: 1.6 };
  const LUGAR = { tierra: 'Tierra', marte: 'Marte', luna: 'Luna' };
  const EN = { tierra: 'en la Tierra', marte: 'en Marte', luna: 'en la Luna' };
  const LARGOS = Array.from({ length: 19 }, (_, i) => (i + 2) / 10);   // 0.2 a 2.0 m
  const MASAS = [50, 100, 200, 400];
  const ANGULO = 15 * Math.PI / 180;   // siempre se suelta desde aquí
  const VARS = ['L', 'm', 'g'];
  const COSA = { m: 'la pesa', L: 'la cuerda', g: 'el lugar' };

  // Período de un péndulo simple con la corrección de amplitud. La masa no aparece.
  const periodo = (L, g) => 2 * Math.PI * Math.sqrt(L / g) * (1 + ANGULO ** 2 / 16 + 11 * ANGULO ** 4 / 3072);
  // Lo que marca el cronómetro en el ensayo i (promedio de varias oscilaciones, con su pequeño error). El error cambia al
  // repetir el mismo péndulo, nunca por la masa: así no dibuja una tendencia que no existe.
  function mide(ensayos, i) {
    const e = ensayos[i], igual = x => VARS.every(v => x[v] === e[v]), n = ensayos.slice(0, i).filter(igual).length;
    return Math.round((periodo(e.L, G[e.g]) + LAB.ruido(`${e.L}|${e.g}|${n}`)) * 100) / 100;
  }
  // La cuerda más larga debe ser al menos el cuádruple de la corta: así se ve que no van en la misma proporción.
  const grupo = (ensayos, meta) => LAB.justa(ensayos, meta, VARS, meta === 'L' ? v => Math.max(...v) >= 4 * Math.min(...v) - 1e-9 : undefined);
  const justa = (ensayos, meta) => !!grupo(ensayos, meta);

  const enRango = (e, p) => { const T = periodo(e.L, G[e.g]); return e.g === p.g && T >= p.lo && T <= p.hi; };
  function solucion(p) {
    const con = o => ({ ...p.ini, ...o });
    if (p.meta === 'reloj') return { ensayos: [con({ L: LARGOS.find(L => enRango(con({ L }), p)) })], concluye: null };
    const valores = { m: [50, 100, 400], L: [0.4, 0.8, 1.6], g: ['tierra', 'marte', 'luna'] }[p.meta];
    return { ensayos: valores.map(v => con({ [p.meta]: v })), concluye: p.va };
  }
  const texto = p => {
    if (p.meta !== 'reloj') return `${p.frase} ${p.ops[p.va]}.`;
    const { ensayos } = solucion(p), e = ensayos[0];
    return `Con una cuerda de ${e.L.toFixed(1)} m ${EN[e.g]} el péndulo tarda ${mide(ensayos, 0).toFixed(2)} s.`;
  };

  const usaG = p => p.usa.includes('g');
  const columnas = p => ['cuerda', 'pesa', ...(usaG(p) ? ['lugar'] : []), 'período'];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    return [`${e.L.toFixed(1)} m`, `${e.m} g`, ...(usaG(p) ? [LUGAR[e.g]] : []), `<b>${mide(ensayos, i).toFixed(2)} s</b>`];
  };
  function grafica(ensayos, p) {
    const xs = p.meta === 'm' ? MASAS.map((m, i) => [i, `${m} g`])   // las pesas, a distancias iguales: no se enciman
      : p.meta === 'g' ? Object.keys(G).map((k, i) => [i, LUGAR[k]]) : [0.2, 0.6, 1, 1.4, 1.8].map(v => [v, `${v.toFixed(1)} m`]);
    if (p.meta === 'L' || p.meta === 'reloj') xs.push([2, '']);
    const x = e => (p.meta === 'm' ? MASAS.indexOf(e.m) : p.meta === 'g' ? Object.keys(G).indexOf(e.g) : e.L);
    return { xs, ymax: usaG(p) ? 8 : 4, et: 'período (s)', banda: p.meta === 'reloj' ? [p.lo, p.hi] : null,
      puntos: ensayos.map((e, i) => ({ x: x(e), y: mide(ensayos, i) })) };
  }

  // El aparato: la regla con su marca, las pesas, el lugar y el péndulo que se hala y se suelta.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 262, PX = 176, PY = 20, M = 108, RX = 44;   // M: píxeles por metro
    const act = { ...p.ini };   // lo que está puesto
    let ang = 0, marcha = null;
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Péndulo"></svg>
      ${usaG(p) ? '<div class="lab-lugares" role="group" aria-label="Lugar"></div>' : ''}`;
    const svg = mesa.querySelector('.lab-svg'), lugares = mesa.querySelector('.lab-lugares');
    // La escena se arma una vez; al moverse solo cambian sus atributos.
    let regla = `<line class="lab-regla" x1="${RX}" y1="${PY}" x2="${RX}" y2="${PY + M * 2}"/>`;
    for (let k = 0; k <= 10; k++) {
      const y = PY + k * 0.2 * M;
      regla += `<line class="lab-regla" x1="${RX - (k % 2 ? 3 : 6)}" y1="${y}" x2="${RX}" y2="${y}"/>`;
      if (k && !(k % 2)) regla += `<text class="lab-lb" x="${RX - 20}" y="${y + 4}">${(k * 0.2).toFixed(1)}</text>`;
    }
    const pesas = MASAS.map((m, i) => `<g class="lab-pesa" role="button" tabindex="0" data-m="${m}" transform="translate(308 ${78 + i * 46})" aria-label="Colgar la pesa de ${m} gramos">
      <rect class="lab-toque" x="-26" y="-22" width="52" height="44"/><path class="lab-hierro" d="M-6 -13 h12 v5 h7 l7 22 h-40 l7 -22 h7 z"/><text x="0" y="9">${m}</text></g>`).join('');
    svg.innerHTML = `<rect class="lab-viga" x="${PX - 62}" y="${PY - 12}" width="124" height="10" rx="3"/>${regla}
      <g class="lab-cuerdaje"><path class="lab-guia"/><circle class="lab-fantasma"/></g>
      <line class="lab-cuerda" x1="${PX}" y1="${PY - 2}"/><circle class="lab-eje" cx="${PX}" cy="${PY - 2}" r="3"/>
      <g class="lab-bola" role="button" tabindex="0"><circle class="lab-toque" r="26"/><circle class="lab-masa"/></g>
      <g class="lab-tope" role="slider" tabindex="0" aria-label="Largo de la cuerda en metros" aria-valuemin="0.2" aria-valuemax="2"><rect class="lab-toque" x="-30" y="-20" width="56" height="40"/><path class="lab-marca" d="M0 0 l9 -9 h22 v18 h-22 z"/></g>
      <text class="lab-largo" x="${RX + 44}" y="0"></text>${pesas}
      <text class="lab-crono" x="${W - 6}" y="16"></text><text class="lab-unidad" x="308" y="46">pesas (g)</text><text class="lab-unidad" x="${RX + 4}" y="${PY + M * 2 + 20}">cuerda (m)</text>`;
    const q = s => svg.querySelector(s);
    const cuerda = q('.lab-cuerda'), bola = q('.lab-bola'), masa = q('.lab-masa'), marca = q('.lab-tope'), largo = q('.lab-largo');
    const guia = q('.lab-guia'), fantasma = q('.lab-fantasma'), crono = q('.lab-crono');
    const radio = m => 8 + Math.sqrt(m) / 2.2;
    const donde = a => [PX + Math.sin(a) * act.L * M, PY - 2 + Math.cos(a) * act.L * M];
    function mueve() {
      const [x, y] = donde(ang);
      cuerda.setAttribute('x2', x); cuerda.setAttribute('y2', y);
      bola.setAttribute('transform', `translate(${x} ${y})`);
    }
    function dibuja() {
      const [gx, gy] = donde(ANGULO), r = radio(act.m), y = PY + act.L * M;
      masa.setAttribute('r', r); fantasma.setAttribute('cx', gx); fantasma.setAttribute('cy', gy); fantasma.setAttribute('r', r);
      guia.setAttribute('d', `M${PX} ${PY - 2} L${gx} ${gy}`);
      marca.setAttribute('transform', `translate(${RX} ${y})`); marca.setAttribute('aria-valuenow', act.L);
      marca.setAttribute('aria-valuetext', `${act.L.toFixed(1)} metros`);
      largo.setAttribute('y', y + 4); largo.textContent = `${act.L.toFixed(1)} m`;
      bola.setAttribute('aria-label', `Soltar el péndulo: pesa de ${act.m} gramos, cuerda de ${act.L.toFixed(1)} metros`);
      svg.querySelectorAll('.lab-pesa').forEach(g => g.classList.toggle('on', +g.dataset.m === act.m));
      lugares?.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.g === act.g); b.setAttribute('aria-pressed', b.dataset.g === act.g); });
      mueve();
    }
    // El vaivén: dos idas y vueltas a su ritmo real; al completar la primera se anota. No hay que atrapar nada.
    const quieto = () => typeof xpStill === 'function' && xpStill();
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; ang = 0; mueve(); }
    function apunta() {
      if (!marcha || marcha.anotado) return;
      marcha.anotado = true;
      const ensayos = anota(marcha.e);
      crono.textContent = `${mide(ensayos, ensayos.length - 1).toFixed(2)} s`;
      XS.tick(ensayos.length);
      nota('Anotado. Cambia lo que quieras probar y suelta otra vez.');
    }
    function suelta(lado = 1) {   // 1 hacia la derecha, -1 hacia la izquierda
      if (ui.locked || marcha) return;
      const e = { ...act }, T = periodo(e.L, G[e.g]);
      marcha = { e, anotado: false, id: 0 };
      if (quieto()) { apunta(); return detiene(); }
      let t0 = null;
      nota('Midiendo una ida y vuelta… toca la pesa para anotar ya.');
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const s = (t - t0) / 1000;
        ang = lado * ANGULO * Math.cos(2 * Math.PI * s / T); mueve();
        if (!marcha.anotado) crono.textContent = `${Math.min(s, T).toFixed(2)} s`;
        if (s >= T) apunta();
        if (s >= 2 * T) return detiene();
        marcha.id = requestAnimationFrame(paso);
      };
      ang = lado * ANGULO; mueve();
      marcha.id = requestAnimationFrame(paso);
    }
    ui.limpia(() => { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; });
    // Cambiar algo detiene el vaivén (lo ya anotado se queda).
    function pon(cambio) {
      if (ui.locked) return;
      if (marcha && !marcha.anotado) nota('Cambiaste el péndulo antes de completar la ida y vuelta: ese ensayo no se anotó.');
      detiene();
      Object.assign(act, cambio); crono.textContent = ''; dibuja();
    }
    const aLargo = y => LARGOS[Math.max(0, Math.min(LARGOS.length - 1, Math.round((y - PY) / M * 10) - 2))];
    const pulsa = key => key === 'Enter' || key === ' ';
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-pesa', abajo: el => { pon({ m: +el.dataset.m }); return false; }, tecla: (k, el) => { if (!pulsa(k)) return false; pon({ m: +el.dataset.m }); return true; } },
      { sel: '.lab-tope', arrastra: true, abajo: () => pon({}),
        mueve: ([, y]) => { const L = aLargo(y); if (L !== act.L) { pon({ L }); XS.tick(L * 10); } },
        tecla: k => {
          const paso = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[k];
          if (paso) pon({ L: LARGOS[Math.max(0, Math.min(LARGOS.length - 1, LARGOS.indexOf(act.L) + paso))] });
          return !!paso;
        } },
      { sel: '.lab-bola', arrastra: true, abajo: () => { if (!marcha) return true; apunta(); detiene(); return false; },
        mueve: ([x, y]) => { ang = Math.max(-ANGULO, Math.min(ANGULO, Math.atan2(x - PX, Math.max(8, y - PY)))); mueve(); },
        // Halar hacia un lado, o tocar la pesa sin moverla, suelta desde los 15° de ese lado.
        suelta: ([x, y], [x0, y0], cancelado) => {
          const lejos = x - x0;
          ang = 0; mueve();
          if (!cancelado && (Math.abs(lejos) > 6 || Math.hypot(lejos, y - y0) < 4)) suelta(lejos < -6 ? -1 : 1);
        },
        tecla: k => { if (!pulsa(k)) return false; if (marcha) { apunta(); detiene(); } else suelta(); return true; } },
    ]);
    if (lugares) {
      lugares.innerHTML = Object.keys(G).map(k => `<button type="button" class="xp-chip" data-g="${k}"><b>${LUGAR[k]}</b><small>g = ${G[k]}</small></button>`).join('');
      lugares.onclick = ev => { const b = ev.target.closest('button'); if (b) pon({ g: b.dataset.g }); };
    }
    dibuja();

    return {
      // Lo que enseña la corrección: el aparato y el cronómetro como en ese ensayo.
      pon(ensayos, i) { Object.assign(act, ensayos[i]); dibuja(); crono.textContent = `${mide(ensayos, i).toFixed(2)} s`; },
      limpia() { detiene(); crono.textContent = ''; },
      cierra() {
        detiene();
        svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        lugares?.querySelectorAll('button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { G, LUGAR, LARGOS, MASAS, ANGULO, COSA, periodo, mide, anota: LAB.anota, grupo, justa, enRango, solucion, texto, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-pendulo', {
  justa: (ensayos, p) => PENDULO.grupo(ensayos, p.meta),
  cumple: PENDULO.enRango,
  solucion: PENDULO.solucion,
  texto: PENDULO.texto,
  columnas: PENDULO.columnas,
  celdas: PENDULO.celdas,
  grafica: PENDULO.grafica,
  injusta: p => `En tu cuaderno no hay tres ensayos distintos donde solo cambie ${PENDULO.COSA[p.meta]}${p.meta === 'L' ? ' (y el mayor largo sea 4 veces el menor)' : ''}. Mira una prueba justa.`,
  bien: () => 'Tu péndulo cumple el tiempo pedido.',
  fallo: ensayos => `Tu último ensayo marcó ${PENDULO.mide(ensayos, ensayos.length - 1).toFixed(2)} s. Mira uno que sí cumple.`,
  aparato: PENDULO.aparato,
});
;
//#archivo js/games/lab-disolucion.js
// Laboratorio de disoluciones (spec 2026-11-30-laboratorios-virtuales-design): se ponen los gramos de soluto, el agua y la
// temperatura arrastrando sus marcas y se echa el montoncito al vaso; cada echada (un vaso nuevo) se anota con lo disuelto
// y lo que queda en el fondo. Las misiones piden preparar una concentración, concluir sobre el tope (saturación y calor) con
// ensayos justos, o disolver todo con la menor cantidad de agua.
// Estado: { ensayos: [{ s, m, w, T }], concluye }. params: { meta: 'conc' | 'm' | 'T' | 'agua', usa, ini, frase, ops, va },
// en 'conc' { muestra: { m, w }, agua } y en 'agua' { T, m }. Va después de lab-kit.js.
const DISOL = (() => {
  // Gramos que caben en 100 g de agua (los mismos valores que enseña el curso).
  const SOL = { sal: { 20: 36, 40: 36.5, 60: 37 }, nitrato: { 20: 32, 40: 64, 60: 110 } };
  const NOMBRE = { sal: 'sal', nitrato: 'nitrato de potasio' };
  const MASAS = Array.from({ length: 15 }, (_, i) => 10 + i * 10);   // 10 a 150 g
  const AGUAS = [50, 100, 150, 200, 250, 300];
  const TEMPS = [20, 40, 60];
  const VARS = ['s', 'm', 'w', 'T'];

  const r1 = v => Math.round(v * 10) / 10;
  const disuelto = e => r1(Math.min(e.m, SOL[e.s][e.T] * e.w / 100));
  const fondo = e => r1(e.m - disuelto(e));
  // Concentración como la enseña la lección: porcentaje en masa, el soluto disuelto sobre toda la disolución.
  const porcentaje = e => r1(disuelto(e) / (disuelto(e) + e.w) * 100);
  // ¿Se echa? p = donde se suelta el montón y p0 = donde se agarró (unidades del dibujo). El montón se dibuja siempre sobre el
  // vaso (su x se limita a la boca), así que basta con que quede abajo de la boca; un toque, aunque tiemble, también echa.
  const cae = ([x, y], [x0, y0]) => y > 84 || Math.hypot(x - x0, y - y0) < 12;

  // El tope se ve al cambiar la cantidad con fondo en dos o más; el efecto del calor, con fondo en las tres temperaturas.
  function grupo(ensayos, p) {
    const hayFondo = i => fondo(ensayos[i]) > 0;
    return LAB.justa(ensayos, p.meta, VARS, (_, pos) => (p.meta === 'T' ? pos.every(hayFondo) : pos.filter(hayFondo).length >= 2));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const aguaJusta = p => AGUAS.find(w => fondo({ ...p.ini, m: p.m, T: p.T, w }) === 0);
  const cumple = (e, p) => e.s === p.ini.s && (p.meta === 'conc'
    ? e.w === p.agua && fondo(e) === 0 && e.m * p.muestra.w === p.muestra.m * e.w
    : e.T === p.T && e.m === p.m && e.w === aguaJusta(p));
  function solucion(p) {
    const con = o => ({ ...p.ini, ...o });
    if (p.meta === 'conc') return { ensayos: [con({ m: p.muestra.m * p.agua / p.muestra.w, w: p.agua })], concluye: null };
    if (p.meta === 'agua') return { ensayos: [con({ m: p.m, T: p.T, w: aguaJusta(p) })], concluye: null };
    const valores = p.meta === 'm' ? [20, 60, 90].map(m => ({ m })) : TEMPS.map(T => ({ m: 120, T }));
    return { ensayos: valores.map(con), concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const e = solucion(p).ensayos[0];
    return p.meta === 'conc'
      ? `Con ${e.m} g de ${NOMBRE[e.s]} en ${e.w} g de agua la disolución queda al ${porcentaje(e)} % en masa, como la muestra.`
      : `La menor cantidad es ${e.w} g de agua: allí los ${e.m} g se disuelven del todo.`;
  };

  // Qué le faltó al último ensayo de una misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1], f = fondo(e);
    const que = p.meta === 'conc'
      ? (e.w !== p.agua ? `Se pedían ${p.agua} g de agua y tu último ensayo usó ${e.w} g.`
        : f ? `Tu último ensayo dejó ${f} g en el fondo.` : `Tu último ensayo quedó al ${porcentaje(e)} % en masa.`)
      : (e.m !== p.m || e.T !== p.T ? `Se pedían ${p.m} g a ${p.T} °C; tu último ensayo usó ${e.m} g a ${e.T} °C.`
        : f ? `Tu último ensayo dejó ${f} g en el fondo.` : 'Tu último ensayo lo disolvió todo, pero con más agua de la necesaria.');
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => [p.ini.s, 'agua', ...(p.usa.includes('T') ? ['°C'] : []), ...(p.meta === 'agua' ? [] : ['disuelto']), p.meta === 'conc' ? '% masa' : 'fondo'];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    return [`${e.m} g`, `${e.w} g`, ...(p.usa.includes('T') ? [`${e.T}`] : []), ...(p.meta === 'agua' ? [] : [`${disuelto(e)} g`]),
      `<b>${p.meta === 'conc' ? `${porcentaje(e)} %` : `${fondo(e)} g`}</b>`];
  };
  function grafica(ensayos, p) {
    const aguas = AGUAS.map(w => [w, `${w}`]);
    const [xs, x, y, min, et] = {
      conc: [aguas, e => e.w, porcentaje, 40, '% en masa, según el agua (g)'],
      m: [[0, 50, 100, 150].map(m => [m, `${m} g`]), e => e.m, disuelto, 40, 'disuelto (g), según lo echado'],
      T: [TEMPS.map(T => [T, `${T} °C`]), e => e.T, disuelto, 120, 'disuelto (g), según la temperatura'],
      agua: [aguas, e => e.w, fondo, 80, 'en el fondo (g), según el agua (g)'],
    }[p.meta];
    const puntos = ensayos.map(e => ({ x: x(e), y: y(e) }));
    const ymax = Math.max(min, Math.ceil(Math.max(0, ...puntos.map(q => q.y)) / 40) * 40);   // el eje crece con los datos
    const meta = p.meta === 'conc' ? porcentaje({ ...p.ini, ...p.muestra }) : null;
    return { xs, ymax, et, banda: meta == null ? null : [meta - 0.7, meta + 0.7], puntos };
  }

  // El aparato: la regla del soluto, el vaso cuyo nivel se sube y se baja, el termómetro y el montoncito que se echa.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 300, RX = 36, FONDO = 268, ALTO = 0.55;   // ALTO: píxeles de vaso por gramo de agua
    const usa = k => p.usa.includes(k);
    const act = { ...p.ini };
    let marcha = null, echado = false;
    const Ym = m => 236 - (m - 10) / 140 * 180, Yw = w => FONDO - w * ALTO, YT = { 20: 220, 40: 160, 60: 100 };
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Vaso para disolver"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    let regla = `<line class="lab-regla" x1="${RX}" y1="${Ym(150)}" x2="${RX}" y2="${Ym(10)}"/>`;
    for (const m of MASAS) {
      const largo = m % 30 === 0;
      regla += `<line class="lab-regla" x1="${RX - (largo ? 6 : 3)}" y1="${Ym(m)}" x2="${RX}" y2="${Ym(m)}"/>`;
      if (largo) regla += `<text class="lab-lb" x="${RX - 20}" y="${Ym(m) + 5}">${m}</text>`;
    }
    const asa = (cls, nombre, min, max) => (usa(cls === 'lab-gramos' ? 'm' : 'w')
      ? `class="${cls} lab-asa" role="slider" tabindex="0" aria-label="${nombre}" aria-valuemin="${min}" aria-valuemax="${max}"` : `class="${cls}"`);
    const termo = `<g ${usa('T') ? 'class="lab-termo lab-asa" role="slider" tabindex="0" aria-label="Temperatura del agua" aria-valuemin="20" aria-valuemax="60"' : 'class="lab-termo fijo"'}>
      <rect class="lab-toque" x="288" y="76" width="52" height="176"/><rect class="lab-tubo" x="301" y="84" width="12" height="152" rx="6"/>
      <rect class="lab-calor" x="304" width="6" rx="3"/><circle class="lab-calor" cx="307" cy="242" r="11"/>
      ${TEMPS.map(T => `<line class="lab-regla" x1="313" y1="${YT[T]}" x2="318" y2="${YT[T]}"/><text class="lab-lb" x="329" y="${YT[T] + 5}">${T}</text>`).join('')}
      <text class="lab-unidad" x="312" y="72">°C</text></g>`;
    svg.innerHTML = `${regla}<text class="lab-unidad" x="${RX + 12}" y="270">soluto (g)</text>
      <rect class="lab-liquido" x="122" width="106"/><g class="lab-dentro"></g><line class="lab-sup" x1="122" x2="228"/>
      <path class="lab-vaso" d="M118 80 L122 84 V262 Q122 268 128 268 H222 Q228 268 228 262 V84 L232 80"/>
      <g ${asa('lab-nivel', 'Gramos de agua', 50, 300)}><rect class="lab-toque" x="-4" y="-20" width="62" height="40"/><path class="lab-marca" d="M0 0 l9 -10 h46 v20 h-46 z"/><text x="32" y="5"></text></g>
      <g ${asa('lab-gramos', 'Gramos de soluto', 10, 150)}><rect class="lab-toque" x="-30" y="-20" width="56" height="40"/><path class="lab-marca" d="M0 0 l9 -9 h22 v18 h-22 z"/></g>
      <text class="lab-largo" x="${RX + 40}" y="0"></text>
      <g class="lab-monton lab-asa" role="button" tabindex="0"><rect class="lab-toque" x="-44" y="-36" width="88" height="50"/><path class="lab-polvo"/></g>
      <text class="lab-cuanto" x="175" y="16"></text>${termo}
      <text class="lab-res" x="175" y="292"></text>`;
    const q = s => svg.querySelector(s);
    const liquido = q('.lab-liquido'), dentro = q('.lab-dentro'), sup = q('.lab-sup'), nivel = q('.lab-nivel'), gramos = q('.lab-gramos');
    const monton = q('.lab-monton'), polvo = q('.lab-polvo'), largo = q('.lab-largo'), cuanto = q('.lab-cuanto'), res = q('.lab-res');
    const calor = q('rect.lab-calor'), termoG = q('.lab-termo');
    const pila = (ancho, alto) => `M${-ancho / 2} 0 Q0 ${-alto * 2} ${ancho / 2} 0 Z`;
    const reposo = () => monton.setAttribute('transform', 'translate(175 62)');
    function dibuja() {
      const yw = Yw(act.w), ym = Ym(act.m);
      liquido.setAttribute('y', yw); liquido.setAttribute('height', FONDO - yw);
      sup.setAttribute('y1', yw); sup.setAttribute('y2', yw);
      nivel.setAttribute('transform', `translate(232 ${yw})`); nivel.querySelector('text').textContent = `${act.w} g`;
      gramos.setAttribute('transform', `translate(${RX} ${ym})`);
      largo.setAttribute('y', ym + 5); largo.textContent = `${act.m} g`;
      polvo.setAttribute('d', pila(26 + act.m * 0.35, 8 + act.m * 0.13));
      cuanto.textContent = `${act.m} g de ${NOMBRE[act.s]}`;
      monton.setAttribute('aria-label', `Echar ${act.m} gramos de ${NOMBRE[act.s]} en ${act.w} gramos de agua a ${act.T} grados`);
      calor.setAttribute('y', YT[act.T]); calor.setAttribute('height', 242 - YT[act.T]);
      for (const [el, v, t] of [[nivel, act.w, `${act.w} gramos de agua`], [gramos, act.m, `${act.m} gramos`], [termoG, act.T, `${act.T} grados`]]) {
        if (el.getAttribute('role')) { el.setAttribute('aria-valuenow', v); el.setAttribute('aria-valuetext', t); }
      }
    }
    // Lo que se ve dentro del vaso después de echar: puntos disueltos (más, cuanto más concentrada) y el fondo.
    function contenido(e) {
      const yw = Yw(e.w), alto = FONDO - yw, f = fondo(e), puntos = Math.min(60, Math.round(disuelto(e) / e.w * 100));
      let h = '';
      // Repartidos sin dibujar rayas (sucesión de baja discrepancia), siempre en el mismo sitio.
      const parte = (i, k) => (0.5 + i * k) % 1;
      for (let i = 0; i < puntos; i++) h += `<circle class="lab-grano" cx="${Math.round(127 + 96 * parte(i, 0.7548776662))}" cy="${Math.round(yw + 4 + Math.max(0, alto - 9) * parte(i, 0.5698402909))}" r="1.7"/>`;
      if (f > 0) h += `<path class="lab-fondo" transform="translate(175 ${FONDO - 1})" d="${pila(104, Math.min(alto - 4, 4 + f * 0.22))}"/>`;
      dentro.innerHTML = h;
      res.textContent = f > 0 ? `disuelto ${disuelto(e)} g · fondo ${f} g` : `se disolvió todo: ${disuelto(e)} g`;
    }
    function vacia() { dentro.innerHTML = ''; res.textContent = ''; monton.removeAttribute('opacity'); reposo(); echado = false; }
    const quieto = () => typeof xpStill === 'function' && xpStill();
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function apunta() {
      if (!marcha) return;
      const e = marcha.e;
      detiene(); contenido(e); reposo(); monton.setAttribute('opacity', '.35'); echado = true;
      const ensayos = anota(e);
      XS.tick(ensayos.length);
      nota('Anotado. Para otro ensayo cambia lo que quieras: se usa un vaso nuevo.');
    }
    function echa() {
      if (ui.locked || marcha) return;
      vacia();
      marcha = { e: { ...act }, id: 0 };
      if (quieto()) return apunta();
      const yw = Yw(marcha.e.w);
      let t0 = null;
      nota('Echando y revolviendo… toca el montoncito para anotar ya.');
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 900);
        monton.setAttribute('transform', `translate(175 ${62 + (yw - 40) * k * k}) scale(${1 - 0.5 * k})`);
        if (k >= 1) return apunta();
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    ui.limpia(detiene);
    function pon(cambio) {
      if (ui.locked) return;
      if (marcha) nota('Cambiaste algo antes de que se disolviera: ese ensayo no se anotó.');
      detiene(); vacia();   // cada ensayo empieza con un vaso nuevo
      Object.assign(act, cambio); dibuja();
    }
    const cerca = (lista, v) => lista.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const gira = (k, lista, clave) => {
      const paso = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[k];
      if (paso) pon({ [clave]: lista[Math.max(0, Math.min(lista.length - 1, lista.indexOf(act[clave]) + paso))] });
      return !!paso;
    };
    const arrastrable = (sel, clave, lista, de) => ({ sel, arrastra: true,
      mueve: ([, y]) => { const v = cerca(lista, de(y)); if (v !== act[clave]) { pon({ [clave]: v }); XS.tick(lista.indexOf(v)); } },
      tecla: k => gira(k, lista, clave) });
    LAB.asas(svg, ui, W, H, [
      arrastrable('.lab-gramos.lab-asa', 'm', MASAS, y => 10 + (236 - y) / 180 * 140),
      arrastrable('.lab-nivel.lab-asa', 'w', AGUAS, y => (FONDO - y) / ALTO),
      arrastrable('.lab-termo.lab-asa', 'T', TEMPS, y => 20 + (220 - y) / 3),
      { sel: '.lab-monton', arrastra: true,
        abajo: () => { if (marcha) { apunta(); return false; } monton.removeAttribute('opacity'); return true; },
        mueve: ([x, y]) => monton.setAttribute('transform', `translate(${Math.max(122, Math.min(228, x))} ${Math.max(40, Math.min(FONDO - 20, y))})`),
        // Soltarlo dentro del vaso, o tocarlo, lo echa.
        suelta: (p1, p0, cancelado) => {
          reposo();
          if (!cancelado && cae(p1, p0)) return echa();
          if (echado) monton.setAttribute('opacity', '.35');
        },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; if (marcha) apunta(); else echa(); return true; } },
    ]);
    reposo(); dibuja();

    return {
      pon(ensayos, i) { detiene(); Object.assign(act, ensayos[i]); reposo(); dibuja(); contenido(ensayos[i]); },
      limpia() { detiene(); vacia(); },
      cierra() { detiene(); reposo(); svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { SOL, NOMBRE, MASAS, AGUAS, TEMPS, disuelto, fondo, porcentaje, cae, grupo, justa, aguaJusta, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-disolucion', {
  justa: DISOL.grupo,
  cumple: DISOL.cumple,
  solucion: DISOL.solucion,
  texto: DISOL.texto,
  columnas: DISOL.columnas,
  celdas: DISOL.celdas,
  grafica: DISOL.grafica,
  injusta: p => (p.meta === 'T'
    ? 'En tu cuaderno no están las tres temperaturas con todo lo demás igual y fondo en las tres. Mira una prueba justa.'
    : 'En tu cuaderno no hay tres cantidades distintas con todo lo demás igual y al menos dos con fondo. Mira una prueba justa.'),
  bien: p => (p.meta === 'conc' ? 'Tienen la misma concentración: la sal creció en la misma proporción que el agua.' : 'Todo disuelto y con el agua justa.'),
  fallo: DISOL.fallo,
  aparato: DISOL.aparato,
});
;
//#archivo js/games/lab-piston.js
// Laboratorio del pistón de gas (spec 2026-11-30-laboratorios-virtuales-design): se arrastran el émbolo y el termómetro,
// se escogen las partículas y se toca «Medir»; cada medida se anota con su presión. Las misiones piden concluir con ensayos
// justos (volumen, temperatura y partículas) o dejar el émbolo donde la presión vuelve a ser la del principio.
// Estado: { ensayos: [{ V, n, T }], concluye }. params: { meta: 'V' | 'T' | 'n' | 'charles', usa, ini, frase, ops, va },
// en 'charles' { T }. Va después de lab-kit.js.
const PISTON = (() => {
  const VOL = [2, 3, 4, 5, 6, 7, 8];                                // litros
  const TEMPS = Array.from({ length: 9 }, (_, i) => 200 + i * 50);   // kelvin
  const PART = [10, 20, 30];
  const VARS = ['V', 'n', 'T'];

  const r2 = v => Math.round(v * 100) / 100;
  // Gas ideal, con el 500 escogido para que las presiones salgan redondas (20 partículas, 300 K y 6 L: 2 atm).
  const presion = e => r2(e.n * e.T / (500 * e.V));
  const MAX = presion({ V: VOL[0], n: PART[PART.length - 1], T: TEMPS[TEMPS.length - 1] });
  const angulo = P => -120 + 240 * Math.min(P, MAX) / MAX;   // de la aguja del manómetro, en grados

  // Una partícula va y viene entre las paredes: onda triangular entre 0 y 1.
  const rebote = a => { const m = ((a % 2) + 2) % 2; return m <= 1 ? m : 2 - m; };
  // Cuánto de la caja (de `largo` píxeles) recorre en `dt` segundos. La rapidez en píxeles solo depende de la temperatura:
  // por eso en menos espacio choca más seguido.
  const RAPIDEZ = 60;   // píxeles por segundo a 300 K
  const avance = (dt, T, largo) => dt * RAPIDEZ * Math.sqrt(T / 300) / Math.max(1, largo);

  // Para el volumen y la temperatura hace falta un par «el doble»; con las partículas, las tres cantidades ya traen el triple.
  const conDoble = vals => vals.some(v => vals.includes(2 * v));
  const grupo = (ensayos, p) => LAB.justa(ensayos, p.meta, VARS, vals => p.meta === 'n' || conDoble(vals));
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.n === p.ini.n && e.T === p.T && presion(e) === presion(p.ini);
  function solucion(p) {
    const con = o => ({ ...p.ini, ...o });
    if (p.meta === 'charles') return { ensayos: [con({ T: p.T, V: p.ini.V * p.T / p.ini.T })], concluye: null };
    const valores = { V: [3, 4, 6].map(V => ({ V })), T: [300, 450, 600].map(T => ({ T })), n: PART.map(n => ({ n })) }[p.meta];
    return { ensayos: valores.map(con), concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const e = solucion(p).ensayos[0];
    return `Con ${e.V} L a ${e.T} K el manómetro vuelve a ${presion(e)} atm: el volumen creció en la misma proporción que los kelvin.`;
  };
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.T !== p.T ? `Se pedía calentar a ${p.T} K y tu último ensayo estaba a ${e.T} K.`
      : `Tu último ensayo marcó ${presion(e)} atm y al principio eran ${presion(p.ini)} atm.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => ['volumen', ...(p.usa.includes('n') ? ['partículas'] : []), 'temp.', 'presión'];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    return [`${e.V} L`, ...(p.usa.includes('n') ? [`${e.n}`] : []), `${e.T} K`, `<b>${presion(e)} atm</b>`];
  };
  function grafica(ensayos, p) {
    const marcas = lista => lista.map(v => [v, `${v}`]);
    const [xs, x, et] = {
      T: [marcas([0, 200, 400, 600]), e => e.T, 'presión (atm), según la temperatura (K)'],   // desde 0: se ve la proporción
      n: [marcas([0, 10, 20, 30]), e => e.n, 'presión (atm), según las partículas'],
    }[p.meta] || [marcas([2, 4, 6, 8]), e => e.V, 'presión (atm), según el volumen (L)'];
    const puntos = ensayos.map(e => ({ x: x(e), y: presion(e) }));
    const ymax = Math.max(8, Math.ceil(Math.max(0, ...puntos.map(q => q.y)) / 4) * 4);   // el eje crece con los datos
    const meta = p.meta === 'charles' ? presion(p.ini) : null;
    return { xs, ymax, et, banda: meta == null ? null : [meta - 0.2, meta + 0.2], puntos };
  }

  // El aparato: el cilindro con su émbolo, el termómetro, el manómetro que se toca para medir y las partículas.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 308, FONDO = 262, ALTO = 22;     // ALTO: píxeles de cilindro por litro
    const X0 = 108, ANCHO = 104, MX = 278, MY = 118;    // cilindro y centro del manómetro
    const usa = k => p.usa.includes(k);
    const act = { ...p.ini };
    let marcha = null, medido = false;
    const Yv = V => FONDO - V * ALTO, YT = T => 236 - (T - 200) * 0.38;
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Cilindro con émbolo, termómetro y manómetro"></svg>
      ${usa('n') ? `<div class="lab-lugares lab-cantidad">${PART.map(n => `<button type="button" class="xp-chip" data-n="${n}" aria-pressed="false"><b>${n}</b><small>partículas</small></button>`).join('')}</div>` : ''}`;
    const svg = mesa.querySelector('.lab-svg');
    const asa = (k, cls, nombre, min, max) => (usa(k) ? `class="${cls} lab-asa" role="slider" tabindex="0" aria-label="${nombre}" aria-valuemin="${min}" aria-valuemax="${max}"` : `class="${cls} fijo"`);
    const marcasV = VOL.map(V => `<line class="lab-regla" x1="${X0 - 6}" y1="${Yv(V)}" x2="${X0}" y2="${Yv(V)}"/>${V % 2 === 0 ? `<text class="lab-lb" x="${X0 - 16}" y="${Yv(V) + 5}">${V}</text>` : ''}`).join('');
    const marcasT = [200, 300, 400, 500, 600].map(T => `<line class="lab-regla" x1="34" y1="${YT(T)}" x2="40" y2="${YT(T)}"/><text class="lab-lb" x="56" y="${YT(T) + 5}">${T}</text>`).join('');
    const dial = [0, 1, 2, 3, 4, 5, 6].map(i => `<line class="lab-regla" x1="${MX}" y1="${MY - 34}" x2="${MX}" y2="${MY - 29}" transform="rotate(${-120 + i * 40} ${MX} ${MY})"/>`).join('');
    svg.innerHTML = `<rect class="lab-gas" x="${X0}" width="${ANCHO}"/><g>${'<circle class="lab-particula" r="2.6"/>'.repeat(PART.at(-1))}</g>
      <path class="lab-vaso" d="M${X0} 66 V${FONDO - 6} Q${X0} ${FONDO} ${X0 + 6} ${FONDO} H${X0 + ANCHO - 6} Q${X0 + ANCHO} ${FONDO} ${X0 + ANCHO} ${FONDO - 6} V66"/>
      ${marcasV}
      <path class="lab-conducto" d="M${X0 + ANCHO} 248 H${MX - 52} V${MY} H${MX - 40}"/>
      <g ${asa('V', 'lab-embolo', 'Volumen: posición del émbolo', VOL[0], VOL.at(-1))}><rect class="lab-toque" x="${X0 + 14}" y="-52" width="${ANCHO - 28}" height="66"/>
        <rect class="lab-vastago" x="${X0 + ANCHO / 2 - 4}" y="-32" width="8" height="28"/><rect class="lab-marca" x="${X0 + ANCHO / 2 - 24}" y="-44" width="48" height="14" rx="5"/>
        <rect class="lab-plato" x="${X0 + 2}" y="-8" width="${ANCHO - 4}" height="10" rx="3"/></g>
      <text class="lab-volumen" x="${X0 + ANCHO / 2}" y="16"></text>
      <g ${asa('T', 'lab-termo', 'Temperatura del gas', TEMPS[0], TEMPS.at(-1))}><rect class="lab-toque" x="0" y="68" width="76" height="196"/>
        <rect class="lab-tubo" x="20" y="74" width="12" height="164" rx="6"/><rect class="lab-calor" x="23" width="6" rx="3"/><circle class="lab-calor" cx="26" cy="244" r="11"/>
        ${marcasT}<text class="lab-unidad" x="52" y="62">K</text></g>
      <text class="lab-kelvin" x="40" y="282"></text><text class="lab-lb lab-celsius" x="40" y="302"></text>
      <g class="lab-medir lab-asa" role="button" tabindex="0" aria-label="Medir la presión"><rect class="lab-toque" x="232" y="66" width="92" height="170"/>
        <circle class="lab-dial" cx="${MX}" cy="${MY}" r="40"/>${dial}<line class="lab-aguja" x1="${MX}" y1="${MY}" x2="${MX}" y2="${MY - 27}"/><circle class="lab-eje" cx="${MX}" cy="${MY}" r="4"/>
        <text class="lab-presion" x="${MX}" y="${MY + 60}" aria-live="polite"></text>
        <rect class="lab-boton" x="${MX - 36}" y="196" width="72" height="38" rx="19"/><text class="lab-boton-t" x="${MX}" y="220">Medir</text></g>
      <text class="lab-cuantas" x="${X0 + ANCHO / 2}" y="292"></text>`;
    const q = s => svg.querySelector(s);
    const gasR = q('.lab-gas'), embolo = q('.lab-embolo'), termo = q('.lab-termo'), aguja = q('.lab-aguja'), lectura = q('.lab-presion');
    const calor = q('rect.lab-calor'), bolas = [...svg.querySelectorAll('.lab-particula')], chips = mesa.querySelector('.lab-cantidad');
    const quieto = () => typeof xpStill === 'function' && xpStill();

    // Las partículas: cada una con su rumbo y su sitio dentro de la caja (que cambia de alto con el émbolo).
    let bucle = null;
    const azar = (i, k) => { const x = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    const sueltas = bolas.map((_, i) => ({ ax: 2 * azar(i, 5), ay: 2 * azar(i, 6),
      vx: (0.45 + 0.8 * azar(i, 1)) * (azar(i, 2) < 0.5 ? -1 : 1), vy: (0.45 + 0.8 * azar(i, 3)) * (azar(i, 4) < 0.5 ? -1 : 1) }));
    function mueve(dt = 0) {
      const top = Yv(act.V) + 6, alto = FONDO - 4 - top, ancho = ANCHO - 10;
      bolas.forEach((c, i) => {
        const s = sueltas[i];
        c.style.display = i < act.n ? '' : 'none';
        s.ax += s.vx * avance(dt, act.T, ancho); s.ay += s.vy * avance(dt, act.T, alto);
        c.setAttribute('cx', (X0 + 5 + ancho * rebote(s.ax)).toFixed(1));
        c.setAttribute('cy', (top + alto * rebote(s.ay)).toFixed(1));
      });
    }
    function anima() {
      if (quieto() || typeof requestAnimationFrame !== 'function') return;
      let antes = null, visto = false;
      const paso = t => {
        if (svg.isConnected) visto = true; else if (visto) return;
        mueve(Math.min(50, t - (antes ?? t)) / 1000);
        antes = t;
        bucle = requestAnimationFrame(paso);
      };
      bucle = requestAnimationFrame(paso);
    }

    // El manómetro solo marca cuando se mide: P = null lo deja en blanco.
    const apunta = P => aguja.setAttribute('transform', `rotate(${angulo(P)} ${MX} ${MY})`);
    function marca(P) {
      apunta(P || 0);
      lectura.textContent = P == null ? '— atm' : `${P} atm`;
    }
    function dibuja() {
      const y = Yv(act.V);
      embolo.setAttribute('transform', `translate(0 ${y})`);
      gasR.setAttribute('y', y); gasR.setAttribute('height', FONDO - y);
      calor.setAttribute('y', YT(act.T)); calor.setAttribute('height', 244 - YT(act.T));
      q('.lab-volumen').textContent = `${act.V} L`;
      q('.lab-kelvin').textContent = `${act.T} K`;
      q('.lab-celsius').textContent = `${act.T - 273} °C`;
      q('.lab-cuantas').textContent = `${act.n} partículas`;
      for (const [el, v, t] of [[embolo, act.V, `${act.V} litros`], [termo, act.T, `${act.T} kelvin`]]) {
        if (el.getAttribute('role')) { el.setAttribute('aria-valuenow', v); el.setAttribute('aria-valuetext', t); }
      }
      chips?.querySelectorAll('button').forEach(b => { const on = +b.dataset.n === act.n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked; });
      mueve();
    }
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    // El ensayo se anota al tocar: así no queda una medida pendiente que «Comprobar» pueda cortar.
    function mide() {
      if (ui.locked) return;
      const P = presion(act);
      if (marcha) { detiene(); return marca(P); }   // otro toque con la aguja en camino: solo llega
      medido = true; marca(P);
      XS.tick(anota({ ...act }).length);
      nota('Anotado. Cambia lo que quieras y vuelve a medir.');
      if (quieto()) return;
      marcha = { id: 0 };
      let t0 = null;
      apunta(0);
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 700);
        apunta(P * (1 - (1 - k) ** 3));
        if (k >= 1) { marcha = null; return; }
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    function pon(cambio) {
      if (ui.locked) return;
      detiene(); medido = false; marca(null);
      Object.assign(act, cambio); dibuja();
    }
    const cerca = (lista, v) => lista.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const gira = (k, lista, clave) => {
      const paso = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[k];
      if (paso) pon({ [clave]: lista[Math.max(0, Math.min(lista.length - 1, lista.indexOf(act[clave]) + paso))] });
      return !!paso;
    };
    const cambia = (clave, lista, v) => { if (v !== act[clave]) { pon({ [clave]: v }); XS.tick(lista.indexOf(v)); } };
    // El émbolo se agarra por el mango o por el plato: sigue al dedo desde donde estaba, sin saltar al tocarlo.
    let desde = act.V;
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-embolo.lab-asa', arrastra: true,
        abajo: () => { desde = act.V; return true; },
        mueve: ([, y], [, y0]) => cambia('V', VOL, cerca(VOL, desde - (y - y0) / ALTO)),
        tecla: k => gira(k, VOL, 'V') },
      { sel: '.lab-termo.lab-asa', arrastra: true,
        mueve: ([, y]) => cambia('T', TEMPS, cerca(TEMPS, 200 + (236 - y) / 0.38)),
        tecla: k => gira(k, TEMPS, 'T') },
      // Mide al soltar un toque quieto: apoyar el dedo para desplazar la página no mide.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) mide(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; mide(); return true; } },
    ]);
    if (chips) chips.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked) cambia('n', PART, +b.dataset.n); };
    marca(null); dibuja(); anima();
    ui.limpia(() => { detiene(); cancelAnimationFrame(bucle); });

    return {
      pon(ensayos, i) { detiene(); Object.assign(act, ensayos[i]); medido = true; dibuja(); marca(presion(ensayos[i])); },
      limpia() { detiene(); medido = false; marca(null); },
      cierra() {
        detiene();
        marca(medido ? presion(act) : null);
        svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        chips?.querySelectorAll('button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { VOL, TEMPS, PART, presion, angulo, rebote, avance, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-piston', {
  justa: PISTON.grupo,
  cumple: PISTON.cumple,
  solucion: PISTON.solucion,
  texto: PISTON.texto,
  columnas: PISTON.columnas,
  celdas: PISTON.celdas,
  grafica: PISTON.grafica,
  injusta: p => ({
    V: 'En tu cuaderno no hay tres volúmenes, uno el doble de otro, con todo lo demás igual. Mira una prueba justa.',
    T: 'En tu cuaderno no hay tres temperaturas, una el doble de otra en kelvin, con todo lo demás igual. Mira una prueba justa.',
    n: 'En tu cuaderno no están las tres cantidades de partículas con el volumen y la temperatura iguales. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'La presión volvió a su valor: el volumen creció en la misma proporción que los kelvin.',
  fallo: PISTON.fallo,
  aparato: PISTON.aparato,
});
;
//#archivo js/games/lab-empuje.js
// Laboratorio «Empujar y rozar» (spec 2026-11-30-laboratorios-virtuales-design): se arrastra la flecha del empuje, se
// escogen la caja y el piso y se toca «Empujar 2 s»; cada carrera se anota con el roce y lo que le pasó a la velocidad. La
// caja queda en el centro y lo que corre es el piso. Las misiones piden concluir con ensayos justos (fuerza neta y masa) o
// lograr una aceleración.
// Estado: { ensayos: [{ F, m, s, v0 }], concluye }. params: { meta: 'v' | 'F' | 'm' | 'acel', usa, ini, frase, ops, va },
// en 'acel' { a }. Va después de lab-kit.js.
const EMPUJE = (() => {
  const PISOS = { hielo: 0.05, madera: 0.2, arena: 0.4 };   // coeficiente de roce, el mismo quieta y en marcha
  const MASAS = [20, 40, 60];
  const FUERZAS = Array.from({ length: 31 }, (_, i) => i * 10);   // 0 a 300 N
  const DURA = 2;   // segundos de cada carrera
  const VARS = ['F', 'm', 's', 'v0'];

  const r2 = v => Math.round(v * 100) / 100;
  const roceMax = e => Math.round(PISOS[e.s] * e.m * 10);
  // Quieta, no arranca hasta que el empuje supera el roce máximo; mientras tanto el roce iguala al empuje.
  const seMueve = e => e.v0 > 0 || e.F > roceMax(e);
  const roce = e => (seMueve(e) ? roceMax(e) : e.F);
  const cambio = e => (seMueve(e) ? (e.F - roceMax(e)) / e.m : 0);
  const acel = e => r2(cambio(e));
  const vel = (e, t) => r2(Math.max(0, e.v0 + cambio(e) * t));   // frenando se detiene: no se devuelve

  // 'v': un empuje menor, uno igual y uno mayor que el roce. 'F': tres que muevan, una fuerza neta el doble de otra.
  // 'm': las tres cajas, todas en movimiento.
  function grupo(ensayos, p) {
    const r = pos => roceMax(ensayos[pos[0]]);
    if (p.meta === 'm') return LAB.justa(ensayos, 'm', VARS, (_, pos) => pos.every(i => ensayos[i].F > roceMax(ensayos[i])));
    if (p.meta === 'v') return LAB.justa(ensayos, 'F', VARS, (vals, pos) => vals.some(F => F < r(pos)) && vals.includes(r(pos)) && vals.some(F => F > r(pos)));
    const pos = LAB.justa(ensayos, 'F', VARS, (vals, q) => {
      const mueven = vals.filter(F => F > r(q));
      return mueven.length >= 3 && mueven.some(F => mueven.includes(2 * F - r(q)));   // 2F − r tiene el doble de fuerza neta que F
    });
    return pos && pos.filter(i => ensayos[i].F > r(pos));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.s === p.ini.s && e.m === p.ini.m && e.v0 === p.ini.v0 && acel(e) === p.a;
  function solucion(p) {
    const con = o => ({ ...p.ini, ...o }), r = roceMax(p.ini);
    if (p.meta === 'acel') return { ensayos: [con({ F: p.ini.m * p.a + r })], concluye: null };
    const valores = {
      v: [0, r, 2 * r].map(F => ({ F })),
      F: [20, 40, 60].map(neta => ({ F: r + neta })),
      m: MASAS.map(m => ({ m, F: roceMax(con({ m: MASAS[MASAS.length - 1] })) + 40 })),
    }[p.meta];
    return { ensayos: valores.map(con), concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const e = solucion(p).ensayos[0], neta = e.F - roceMax(e);
    // Sin signos de fórmula (² ÷): se escribiría toda como una fórmula, que en el celular no cambia de renglón.
    return `Con ${e.F} N la fuerza neta es ${neta} N (el roce quita ${roceMax(e)}) y, repartida en ${e.m} kg, la caja gana ${acel(e)} metros por segundo en cada segundo.`;
  };
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.m !== p.ini.m ? `Se pedía la caja de ${p.ini.m} kg y tu último ensayo usó la de ${e.m} kg.`
      : `Tu último ensayo aceleró ${acel(e)} m/s² y se pedían ${p.a} m/s².`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => ['empuje', ...(p.usa.includes('m') ? ['masa'] : []), ...(p.usa.includes('s') ? ['piso'] : []), 'roce', p.meta === 'v' ? 'v (m/s)' : 'a (m/s²)'];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    return [`${e.F} N`, ...(p.usa.includes('m') ? [`${e.m} kg`] : []), ...(p.usa.includes('s') ? [e.s] : []), `${roce(e)} N`,
      `<b>${p.meta === 'v' ? `${e.v0} → ${vel(e, DURA)}` : acel(e)}</b>`];
  };
  function grafica(ensayos, p) {
    const enMasa = p.meta === 'm', enVel = p.meta === 'v';
    const tope = Math.max(100, Math.ceil(Math.max(0, ...ensayos.map(e => e.F)) / 100) * 100);
    const xs = (enMasa ? MASAS : [0, tope / 2, tope]).map(v => [v, `${v}`]);
    const puntos = ensayos.map(e => ({ x: enMasa ? e.m : e.F, y: enVel ? vel(e, DURA) : acel(e) }));
    const paso = enVel ? 8 : 4;   // el eje crece con los datos
    const ymax = Math.max(paso, Math.ceil(Math.max(0, ...puntos.map(q => q.y)) / paso) * paso);
    const et = enVel ? 'velocidad a los 2 s (m/s), según el empuje (N)' : `aceleración (m/s²), según ${enMasa ? 'la masa (kg)' : 'el empuje (N)'}`;
    const meta = enVel ? p.ini.v0 : p.meta === 'acel' ? p.a : null;
    return { xs, ymax, et, banda: meta == null ? null : [meta - ymax / 50, meta + ymax / 50], puntos };
  }

  // Medidas del dibujo (ancho 340): la caja crece con la masa y las flechas, con las fuerzas.
  const SUELO = 156, CX = 188, ESC = 0.4;   // ESC: píxeles de flecha por newton
  function dibujo(e) {
    const ancho = 44 + e.m * 0.5, alto = 40 + e.m * 0.6, izq = CX - ancho / 2, der = CX + ancho / 2;
    // La perilla va antes de la caja aun sin empuje, para no taparle la masa.
    return { ancho, alto, izq, der, y: SUELO - alto / 2, cola: izq - 16 - e.F * ESC, punta: der + 4 + roce(e) * ESC };
  }

  // El aparato: la caja sobre el piso, la flecha que se arrastra, el botón de empujar y las fichas de caja y piso.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = SUELO + 92, usa = k => p.usa.includes(k);
    const act = { ...p.ini };
    let marcha = null, ocioso = null, medido = false, corrido = 0;
    const fichas = (k, lista, texto) => (usa(k) ? `<div class="lab-lugares lab-fichas-${k}">${lista.map(v => `<button type="button" class="xp-chip" data-${k}="${v}" aria-pressed="false">${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Caja sobre el piso, con la flecha del empuje"></svg>
      ${fichas('m', MASAS, m => `<b>${m}</b><small>kg</small>`)}${fichas('s', Object.keys(PISOS), s => `<b>${s}</b>`)}`;
    const svg = mesa.querySelector('.lab-svg');
    svg.innerHTML = `<text class="lab-velocidad" x="170" y="26"></text><text class="lab-lb lab-reloj" x="170" y="47"></text>
      <rect class="lab-suelo" x="0" y="${SUELO}" width="${W}" height="14" rx="3"/><path class="lab-surcos"/>
      <rect class="lab-bulto" rx="6"/><text class="lab-kg"></text>
      <g class="lab-roce"><path class="lab-roce-f"/><text class="lab-roce-t" x="270" y="${SUELO + 36}"></text></g>
      <g ${usa('F') ? `class="lab-empuje lab-asa" role="slider" tabindex="0" aria-label="Fuerza del empuje" aria-valuemin="0" aria-valuemax="${FUERZAS.at(-1)}"` : 'class="lab-empuje fijo"'}>
        <rect class="lab-toque lab-toque-flecha" width="52" height="56"/><path class="lab-empuje-f"/><circle class="lab-perilla" r="11"/></g>
      <text class="lab-fuerza"></text><text class="lab-lb lab-nombre-piso" x="70" y="${SUELO + 36}"></text>
      <g class="lab-empujar" role="button" tabindex="0" aria-label="Empujar durante 2 segundos"><rect class="lab-toque" x="96" y="${SUELO + 40}" width="148" height="52"/>
        <rect class="lab-boton" x="104" y="${SUELO + 46}" width="132" height="40" rx="20"/><text class="lab-boton-t" x="170" y="${SUELO + 71}">Empujar 2 s</text></g>`;
    const q = s => svg.querySelector(s);
    const empuje = q('.lab-empuje'), velocidad = q('.lab-velocidad'), reloj = q('.lab-reloj'), suelo = q('.lab-suelo'), surcos = q('.lab-surcos');
    const quieto = () => typeof xpStill === 'function' && xpStill();
    const pon_ = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };

    function piso() {
      let d = '';
      for (let x = ((-corrido % 28) + 28) % 28; x <= W - 8; x += 28) d += `M${x.toFixed(1)} ${SUELO + 3} l7 8 `;
      surcos.setAttribute('d', d);
    }
    // El estado quieto: antes de empujar (lo que hay puesto) o después (cómo terminó).
    function dibuja() {
      const g = dibujo(act), r = roce(act);
      pon_(q('.lab-bulto'), { x: g.izq, y: SUELO - g.alto, width: g.ancho, height: g.alto });
      pon_(q('.lab-kg'), { x: CX, y: g.y + 5 }); q('.lab-kg').textContent = `${act.m} kg`;
      pon_(q('.lab-toque-flecha'), { x: g.cola - 26, y: g.y - 28 });
      const largo = g.izq - 4 - g.cola;
      q('.lab-empuje-f').setAttribute('d', largo > 12 ? `M${g.cola} ${g.y} H${g.izq - 13} M${g.izq - 4} ${g.y} l-11 -7 v14 z` : '');
      pon_(q('.lab-perilla'), { cx: g.cola, cy: g.y });
      pon_(q('.lab-fuerza'), { x: Math.max(30, Math.min(g.izq - 26, (g.cola + g.izq) / 2)), y: g.y - 17 }); q('.lab-fuerza').textContent = `${act.F} N`;
      q('.lab-roce-f').setAttribute('d', medido && r > 0 ? `M${g.punta} ${SUELO - 7} H${g.der + 12} M${g.der + 3} ${SUELO - 7} l11 -7 v14 z` : '');
      q('.lab-roce-t').textContent = medido ? `roce ${r} N` : '';
      suelo.setAttribute('class', `lab-suelo lab-suelo-${act.s}`);
      q('.lab-nombre-piso').textContent = `piso: ${act.s}`;
      velocidad.textContent = medido ? `v: ${act.v0} → ${vel(act, DURA)} m/s` : `v = ${act.v0} m/s`;
      reloj.textContent = medido ? `después de ${DURA} s` : act.v0 ? 'la caja ya va en marcha' : 'la caja está quieta';
      if (empuje.getAttribute('role')) { empuje.setAttribute('aria-valuenow', act.F); empuje.setAttribute('aria-valuetext', `${act.F} newtons`); }
      for (const k of ['m', 's']) mesa.querySelector(`.lab-fichas-${k}`)?.querySelectorAll('button').forEach(b => {
        const on = String(act[k]) === b.dataset[k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked;
      });
      piso();
      reposa();
    }
    function detiene() {
      if (marcha) cancelAnimationFrame(marcha.id);
      if (ocioso) cancelAnimationFrame(ocioso.id);
      marcha = ocioso = null;
    }
    // La caja que ya va en marcha: el piso corre desde antes de empujar.
    function reposa() {
      if (marcha || ocioso || medido || !act.v0 || quieto() || typeof requestAnimationFrame !== 'function') return;
      const este = ocioso = { id: 0 };
      let antes = null, visto = false;
      const paso = t => {
        if (ocioso !== este) return;
        if (svg.isConnected) visto = true; else if (visto) return;
        corrido += act.v0 * Math.min(50, t - (antes ?? t)) / 1000 * 8; antes = t; piso();
        este.id = requestAnimationFrame(paso);
      };
      este.id = requestAnimationFrame(paso);
    }
    // El ensayo se anota al tocar: así no queda una carrera pendiente que «Comprobar» pueda cortar.
    function empuja() {
      if (ui.locked) return;
      if (marcha) { detiene(); return dibuja(); }   // otro toque durante la carrera: va al final
      detiene(); medido = true;
      XS.tick(anota({ ...act }).length);
      nota(seMueve(act) ? `Anotado: la velocidad pasó de ${act.v0} a ${vel(act, DURA)} m/s.` : 'Anotado: el roce igualó el empuje y la caja no se movió.');
      dibuja();
      if (quieto()) return;
      marcha = { id: 0 };
      const e = { ...act };
      let t0 = null, antes = 0;
      velocidad.textContent = `v = ${e.v0} m/s`; reloj.textContent = 't = 0 s';
      const paso = t => {
        if (!marcha) return;
        if (!svg.isConnected) return detiene();
        t0 ??= t;
        const s = Math.min(DURA, (t - t0) / 1000);
        corrido += vel(e, s) * (s - antes) * 8; antes = s; piso();
        if (s >= DURA) { marcha = null; return dibuja(); }
        velocidad.textContent = `v = ${vel(e, s).toFixed(1)} m/s`; reloj.textContent = `t = ${s.toFixed(1)} s`;
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    function pon(cambios) {
      if (ui.locked) return;
      detiene(); medido = false;
      Object.assign(act, cambios); dibuja();
    }
    const cerca = v => FUERZAS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const cambiaF = F => { if (F !== act.F) { pon({ F }); XS.tick(F / 10); } };
    // La flecha sigue al dedo desde donde estaba: hacia la izquierda empuja más.
    let desde = act.F;
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-empuje.lab-asa', arrastra: true,
        abajo: () => { desde = act.F; return true; },
        mueve: ([x], [x0]) => cambiaF(cerca(desde - (x - x0) / ESC)),
        // Con el teclado, como todo deslizador: derecha y arriba suben (aunque el dedo empuje hacia la izquierda).
        tecla: k => {
          const F = { ArrowUp: act.F + 10, ArrowRight: act.F + 10, ArrowDown: act.F - 10, ArrowLeft: act.F - 10, Home: 0, End: FUERZAS.at(-1) }[k];
          if (F != null) cambiaF(Math.max(0, Math.min(FUERZAS.at(-1), F)));
          return F != null;
        } },
      // Empuja al soltar un toque quieto: apoyar el dedo para desplazar la página no empuja.
      { sel: '.lab-empujar', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) empuja(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; empuja(); return true; } },
    ]);
    for (const k of ['m', 's']) {
      const grupoFichas = mesa.querySelector(`.lab-fichas-${k}`);
      if (grupoFichas) grupoFichas.onclick = ev => {
        const b = ev.target.closest('button');
        if (!b || ui.locked) return;
        const v = k === 'm' ? +b.dataset.m : b.dataset.s;
        if (v !== act[k]) { pon({ [k]: v }); XS.tick(2); }
      };
    }
    dibuja();
    ui.limpia(detiene);

    return {
      pon(ensayos, i) { detiene(); Object.assign(act, ensayos[i]); medido = true; dibuja(); },
      limpia() { detiene(); medido = false; dibuja(); },
      cierra() {
        detiene(); dibuja();
        svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        mesa.querySelectorAll?.('.lab-lugares button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { PISOS, MASAS, FUERZAS, roceMax, seMueve, roce, acel, vel, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, dibujo, aparato };
})();

LAB.juego('lab-empuje', {
  justa: EMPUJE.grupo,
  cumple: EMPUJE.cumple,
  solucion: EMPUJE.solucion,
  texto: EMPUJE.texto,
  columnas: EMPUJE.columnas,
  celdas: EMPUJE.celdas,
  grafica: EMPUJE.grafica,
  injusta: p => ({
    v: 'En tu cuaderno no hay, con la misma caja, un empuje menor que el roce, uno igual y uno mayor. Mira una prueba justa.',
    F: 'En tu cuaderno no hay tres empujes que muevan la misma caja, con una fuerza neta el doble de otra. Mira una prueba justa.',
    m: 'En tu cuaderno no están las tres cajas con el mismo empuje y el mismo piso, moviéndose las tres. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'Esa es: la fuerza neta, repartida en la masa, da justo esa aceleración.',
  fallo: EMPUJE.fallo,
  aparato: EMPUJE.aparato,
});
;
//#archivo js/games/lab-circuito.js
// Laboratorio «Circuitos por casillas» (spec 2026-11-30-laboratorios-virtuales-design): una pila y tres ramas en paralelo,
// cada una con su interruptor y tres casillas en serie. Se arrastran bombillos a las casillas (o se toca la casilla), los
// bombillos brillan en vivo y al tocar «Medir» se anota la corriente que entrega la pila. Las misiones piden concluir sobre
// serie, paralelo y voltaje con ensayos justos, o armar un circuito que dé una corriente.
// Estado: { ensayos: [{ V, on: [b, b, b], s: [[0|1 ×3] ×3] }], concluye }. params: { meta: 'serie' | 'par' | 'V' | 'armar',
// usa, ini, frase, ops, va }, en 'armar' { n, I }. Va después de lab-kit.js.
const CIRCUITO = (() => {
  const R = 4;               // ohmios de cada bombillo
  const PILAS = [6, 12, 24]; // voltios
  const RAMAS = [0, 1, 2], CASILLAS = [0, 1, 2];
  const r2 = v => Math.round(v * 100) / 100;
  const copia = e => ({ V: e.V, on: [...e.on], s: e.s.map(r => [...r]) });

  // Un circuito a partir del número de bombillos de cada rama cerrada (null o nada = rama abierta).
  const arma = (V, ramas) => ({ V, on: RAMAS.map(i => ramas[i] != null),
    s: RAMAS.map(i => CASILLAS.map(j => (j < (ramas[i] || 0) ? 1 : 0))) });
  const enRama = (e, i) => e.s[i].reduce((a, b) => a + b, 0);
  const cuenta = e => RAMAS.filter(i => e.on[i]).map(i => enRama(e, i));   // bombillos de cada rama cerrada
  const corto = e => cuenta(e).includes(0);                                // un camino sin resistencia
  const bombillos = e => cuenta(e).reduce((a, b) => a + b, 0);
  const corriente = e => (corto(e) ? null : r2(cuenta(e).reduce((s, n) => s + e.V / (R * n), 0)));
  // Brillo (0 a 1) de los bombillos de una rama: crece con el voltaje que le toca a cada uno.
  const brillo = (e, i) => (!e.on[i] || corto(e) || !enRama(e, i) ? 0 : Math.min(1, e.V / enRama(e, i) / PILAS[PILAS.length - 1]));
  function describe(e) {
    const c = cuenta(e);
    if (!c.length) return 'abierto';
    if (corto(e)) return 'rama sin bombillo';
    if (c.length === 1) return c[0] === 1 ? '1 bombillo' : `${c[0]} en serie`;
    if (c.every(n => n === 1)) return `${c.length} en paralelo`;
    const orden = [...c].sort((a, b) => b - a);
    return `ramas de ${orden.slice(0, -1).join(', ')} y ${orden.at(-1)}`;
  }

  // 'serie': una sola rama; 'par': ramas de un bombillo; 'V': el mismo circuito (en cualquier rama) con las tres pilas.
  function grupo(ensayos, p) {
    const datos = ensayos.map((e, i) => {
      const c = cuenta(e), sirve = c.length > 0 && !corto(e);
      if (p.meta === 'V') return { V: e.V, t: sirve ? [...c].sort().join() : `x${i}` };
      const vale = sirve && (p.meta === 'serie' ? c.length === 1 : c.every(n => n === 1));
      return { V: e.V, k: bombillos(e), t: vale ? p.meta : `x${i}` };
    });
    return p.meta === 'V' ? LAB.justa(datos, 'V', ['V', 't']) : LAB.justa(datos, 'k', ['k', 'V', 't']);
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.V === p.ini.V && !corto(e) && bombillos(e) === p.n && corriente(e) === p.I;
  function solucion(p) {
    const V = p.ini.V;
    if (p.meta === 'armar') return { ensayos: [arma(V, [1, 2])], concluye: null };
    const ensayos = p.meta === 'V' ? PILAS.map(v => ({ ...copia(p.ini), V: v }))
      : (p.meta === 'serie' ? [[1], [2], [3]] : [[1], [1, 1], [1, 1, 1]]).map(r => arma(V, r));
    return { ensayos, concluye: p.va };
  }
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.`
    : `Con una rama de un bombillo y otra de dos en serie, la pila entrega ${corriente(solucion(p).ensayos[0])} A.`);
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.V !== p.ini.V ? `Se pedía la pila de ${p.ini.V} V.`
      : corto(e) ? 'Tu último ensayo hizo cortocircuito: una rama cerrada sin bombillo.'
        : bombillos(e) !== p.n ? `Se pedían ${p.n} bombillos conectados y tu último ensayo tenía ${bombillos(e)}.`
          : `Tu último ensayo entregó ${corriente(e)} A y se pedían ${p.I} A.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = () => ['pila', 'circuito', 'corriente'];
  const celdas = (ensayos, i) => {
    const e = ensayos[i];
    return [`${e.V} V`, describe(e), corto(e) ? '<b>corto</b>' : `<b>${corriente(e)} A</b>`];
  };
  function grafica(ensayos, p) {
    const enV = p.meta === 'V';
    const tope = Math.max(3, Math.ceil(Math.max(0, ...ensayos.map(bombillos)) / 3) * 3);
    const xs = (enV ? [0, ...PILAS] : [0, 1, 2, 3].map(k => k * tope / 3)).map(v => [v, `${v}`]);
    const puntos = ensayos.map(e => ({ x: enV ? e.V : bombillos(e), y: corriente(e) }));   // un corto no tiene punto
    const ymax = Math.max(4, Math.ceil(Math.max(0, ...puntos.map(q => q.y || 0)) / 4) * 4);
    const et = `corriente (A), según ${enV ? 'la pila (V)' : 'los bombillos'}`;
    return { xs, ymax, et, banda: p.meta === 'armar' ? [p.I - ymax / 50, p.I + ymax / 50] : null, puntos };
  }

  // El tablero (ancho 340).
  const W = 340, H = 332, XL = 36, XR = 304, YB = 252;
  const yRama = i => 52 + i * 68;
  const casilla = (i, j) => [134 + j * 58, yRama(i)];

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k);
    let act = copia(p.ini), medido = false;
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Circuito con una pila y tres ramas"></svg>
      ${usa('V') ? `<div class="lab-lugares lab-pila">${PILAS.map(v => `<button type="button" class="xp-chip" data-v="${v}" aria-pressed="false"><b>${v} V</b><small>pila</small></button>`).join('')}</div>` : ''}`;
    const svg = mesa.querySelector('.lab-svg');
    const foco = (cls, r = 13) => `<g class="${cls}"><circle class="lab-vidrio" r="${r}"/><path class="lab-filamento" d="M-6 -6 L6 6 M6 -6 L-6 6"/></g>`;
    const rama = i => {
      const y = yRama(i);
      return `<path class="lab-hilo lab-hilo-${i}" d="M${XL} ${y} H60 M88 ${y} H${XR}"/>
        <g class="lab-switch lab-sw-${i}" data-r="${i}" role="switch" tabindex="0" aria-label="Interruptor de la rama ${i + 1}">
          <rect class="lab-toque lab-toque-llave" x="44" y="${y - 32}" width="58" height="64"/><line class="lab-palanca lab-pal-${i}"/>
          <circle class="lab-borne" cx="60" cy="${y}" r="3.5"/><circle class="lab-borne" cx="88" cy="${y}" r="3.5"/></g>
        ${CASILLAS.map(j => { const [x] = casilla(i, j);
          return `<g class="lab-casilla lab-c-${i}-${j}" data-r="${i}" data-c="${j}" role="button" tabindex="0">
            <rect class="lab-toque lab-toque-casilla" x="${x - 28}" y="${y - 32}" width="56" height="64"/>
            <rect class="lab-hueco-c" x="${x - 22}" y="${y - 22}" width="44" height="44" rx="9"/><circle class="lab-halo lab-h-${i}-${j}" cx="${x}" cy="${y}" r="0"/>
            <g transform="translate(${x} ${y})">${foco('lab-foco')}</g></g>`; }).join('')}`;
    };
    svg.innerHTML = `<text class="lab-lb lab-aviso" x="170" y="18"></text>
      <path class="lab-hilo lab-tronco" d="M${XL} ${yRama(0)} V${YB} H104 M118 ${YB} H214 M266 ${YB} H${XR} V${yRama(0)}"/>
      <line class="lab-placa" x1="104" y1="${YB - 16}" x2="104" y2="${YB + 16}"/><line class="lab-placa gruesa" x1="118" y1="${YB - 9}" x2="118" y2="${YB + 9}"/>
      <text class="lab-voltios" x="150" y="${YB - 8}"></text>
      <path class="lab-hilo lab-tronco-vivo"/>
      ${RAMAS.map(rama).join('')}
      <g class="lab-fuente"><rect class="lab-toque" x="24" y="280" width="140" height="50"/><rect class="lab-bandeja" x="30" y="284" width="128" height="42" rx="10"/>
        <g transform="translate(56 305)">${foco('lab-foco muestra', 12)}</g><text class="lab-lb" x="112" y="310">arrástrame</text></g>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Medir la corriente de la pila">
        <rect class="lab-toque" x="196" y="224" width="92" height="104"/><circle class="lab-dial" cx="240" cy="${YB}" r="26"/>
        <text class="lab-amperios" x="240" y="${YB + 5}"></text><rect class="lab-boton" x="204" y="286" width="72" height="38" rx="19"/>
        <text class="lab-boton-t" x="240" y="310">Medir</text></g>
      <g class="lab-llevado" opacity="0">${foco('lab-foco', 14)}</g>`;
    const q = s => svg.querySelector(s);
    const llevado = q('.lab-llevado'), amperios = q('.lab-amperios');

    function dibuja() {
      const mal = corto(act);
      q('.lab-voltios').textContent = `${act.V} V`;
      q('.lab-aviso').textContent = mal ? '¡cortocircuito! saltó la protección' : `cada bombillo: ${R} ohmios`;
      q('.lab-aviso').setAttribute('class', `lab-lb lab-aviso${mal ? ' mal' : ''}`);
      for (const i of RAMAS) {
        const y = yRama(i), on = act.on[i], b = brillo(act, i), sw = q(`.lab-sw-${i}`);
        const palanca = q(`.lab-pal-${i}`);
        for (const [k, v] of Object.entries({ x1: 60, y1: y, x2: on ? 88 : 83, y2: on ? y : y - 19 })) palanca.setAttribute(k, v);
        sw.setAttribute('aria-checked', String(on));
        q(`.lab-hilo-${i}`).setAttribute('class', `lab-hilo lab-hilo-${i}${on && !mal && b > 0 ? ' vivo' : ''}`);
        for (const j of CASILLAS) {
          const g = q(`.lab-c-${i}-${j}`), hay = act.s[i][j];
          g.setAttribute('class', `lab-casilla lab-c-${i}-${j}${hay ? ' llena' : ''}`);
          g.setAttribute('data-b', hay);
          g.setAttribute('aria-label', `Rama ${i + 1}, casilla ${j + 1}: ${hay ? 'bombillo' : 'solo cable'}`);
          q(`.lab-h-${i}-${j}`).setAttribute('r', hay && b ? (15 + 14 * b).toFixed(1) : 0);
          q(`.lab-h-${i}-${j}`).setAttribute('opacity', (0.15 + 0.75 * b).toFixed(2));
        }
      }
      // La corriente también corre por los cables de la pila y del amperímetro, hasta la rama más alta que conduce.
      const viva = RAMAS.find(i => brillo(act, i) > 0), tronco = q('.lab-tronco-vivo');
      tronco.setAttribute('d', viva == null ? '' : `M104 ${YB} H${XL} V${yRama(viva)} M${XR} ${yRama(viva)} V${YB} H266 M214 ${YB} H118`);
      tronco.setAttribute('class', `lab-hilo lab-tronco-vivo${viva == null ? '' : ' vivo'}`);
      amperios.textContent = !medido ? '— A' : mal ? 'corto' : `${corriente(act)} A`;
      mesa.querySelector('.lab-pila')?.querySelectorAll('button').forEach(x => {
        const on = +x.dataset.v === act.V; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.disabled = ui.locked;
      });
    }
    // Todo cambio hace un circuito nuevo (lo anotado no se toca) y borra la lectura.
    function pon(cambia) {
      if (ui.locked) return;
      const e = copia(act);
      cambia(e); act = e; medido = false; dibuja(); XS.tick(2);
    }
    const ranura = ([x, y]) => RAMAS.flatMap(i => CASILLAS.map(j => ({ i, j, d: Math.hypot(x - casilla(i, j)[0], y - casilla(i, j)[1]) })))
      .filter(c => c.d < 30).sort((a, b) => a.d - b.d)[0] || null;
    const toque = ([x, y], [x0, y0]) => Math.hypot(x - x0, y - y0) < 12;
    const dato = el => [+el.dataset.r, +el.dataset.c];
    const cambiaCasilla = el => { const [i, j] = dato(el); pon(e => { e.s[i][j] = e.s[i][j] ? 0 : 1; }); };
    const sigue = ([x, y]) => { llevado.setAttribute('transform', `translate(${x.toFixed(0)} ${y.toFixed(0)})`); llevado.setAttribute('opacity', '1'); };
    const suelta = () => llevado.setAttribute('opacity', '0');
    const enBandeja = ([x, y]) => x >= 20 && x <= 170 && y >= 268;
    const ocupada = () => nota('Esa casilla ya tiene bombillo.');
    const tecla = f => (k, el) => { if (k !== 'Enter' && k !== ' ') return false; f(el); return true; };
    // Actúan al soltar un toque quieto: apoyar el dedo para desplazar la página no cambia nada.
    const boton = (sel, f) => ({ sel, suelta: (p1, p0, cancelado, el) => { if (!cancelado && toque(p1, p0)) f(el); }, tecla: tecla(f) });

    function mide() {
      if (ui.locked) return;
      medido = true; dibuja();
      XS.tick(anota(copia(act)).length);
      nota(corto(act) ? 'Anotado: ¡cortocircuito! Hay una rama cerrada sin bombillo.' : `Anotado: la pila entrega ${corriente(act)} A.`);
    }
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-fuente', arrastra: true,
        mueve: sigue,
        suelta: (p1, p0, cancelado) => {
          suelta();
          const c = !cancelado && ranura(p1);
          if (c) return act.s[c.i][c.j] ? ocupada() : pon(e => { e.s[c.i][c.j] = 1; });
          if (!cancelado && toque(p1, p0)) nota('Arrastra el bombillo hasta una casilla, o toca la casilla.');
        } },
      // Un bombillo puesto: se toca para quitarlo, se lleva a otra casilla o se devuelve a la bandeja. Soltado en cualquier
      // otro sitio se queda donde estaba (a veces el dedo solo quería desplazar la página).
      { sel: '.lab-casilla.llena', arrastra: true,
        mueve: (p1, p0, el) => { if (!toque(p1, p0)) { sigue(p1); el.classList.add('llevada'); } },
        suelta: (p1, p0, cancelado, el) => {
          suelta(); el.classList.remove('llevada');
          if (cancelado) return;
          if (toque(p1, p0)) return cambiaCasilla(el);
          const [i, j] = dato(el), c = ranura(p1);
          if (enBandeja(p1)) return pon(e => { e.s[i][j] = 0; });
          if (!c || (c.i === i && c.j === j)) return;
          if (act.s[c.i][c.j]) return ocupada();
          pon(e => { e.s[i][j] = 0; e.s[c.i][c.j] = 1; });
        },
        tecla: tecla(cambiaCasilla) },
      boton('.lab-casilla', cambiaCasilla),
      boton('.lab-switch', el => { const i = +el.dataset.r; pon(e => { e.on[i] = !e.on[i]; }); }),
      boton('.lab-medir', mide),
    ]);
    const pilas = mesa.querySelector('.lab-pila');
    if (pilas) pilas.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked && +b.dataset.v !== act.V) pon(e => { e.V = +b.dataset.v; }); };
    dibuja();

    return {
      pon(ensayos, i) { act = copia(ensayos[i]); medido = true; suelta(); dibuja(); },
      limpia() { medido = false; dibuja(); },
      cierra() {
        suelta(); dibuja();
        svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        mesa.querySelectorAll?.('.lab-lugares button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { R, PILAS, arma, cuenta, corto, bombillos, corriente, brillo, describe, casilla, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-circuito', {
  justa: CIRCUITO.grupo,
  cumple: CIRCUITO.cumple,
  solucion: CIRCUITO.solucion,
  texto: CIRCUITO.texto,
  columnas: CIRCUITO.columnas,
  celdas: CIRCUITO.celdas,
  grafica: CIRCUITO.grafica,
  injusta: p => ({
    serie: 'En tu cuaderno no están 1, 2 y 3 bombillos en una sola rama con la misma pila. Mira una prueba justa.',
    par: 'En tu cuaderno no están 1, 2 y 3 ramas de un bombillo con la misma pila. Mira una prueba justa.',
    V: 'En tu cuaderno no está el mismo circuito medido con las tres pilas. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'Las corrientes de las dos ramas suman justo lo que se pedía.',
  fallo: CIRCUITO.fallo,
  aparato: CIRCUITO.aparato,
});
;
//#archivo js/games/lab-recta.js
// Laboratorio «Recta de datos» (spec 2026-11-30-laboratorios-virtuales-design): se arrastran cinco datos sobre una recta y
// se toca «Medir»; ahí aparecen la media (un apoyo bajo la recta), la mediana (una línea) y la moda, y el ensayo se anota.
// Las misiones piden concluir con ensayos donde solo se movió un dato, o armar datos con unos centros dados.
// Estado: { ensayos: [{ d: [5 enteros] }], concluye }. params: { meta: 'extremo' | 'uno' | 'media' | 'moda', usa, ini: { d },
// frase, ops, va }, en las de armar { pide: { media, mediana, moda? } }. Va después de lab-kit.js.
const RECTA = (() => {
  const N = 5, TOPE = 12;
  const orden = d => [...d].sort((a, b) => a - b);
  const media = d => Math.round(d.reduce((a, b) => a + b, 0) / d.length * 100) / 100;
  const mediana = d => orden(d)[(d.length - 1) / 2];
  // Las que más se repiten (si alguna se repite).
  function modas(d) {
    const veces = new Map();
    orden(d).forEach(v => veces.set(v, (veces.get(v) || 0) + 1));
    const max = Math.max(...veces.values());
    return max < 2 ? [] : [...veces].filter(([, n]) => n === max).map(([v]) => v);
  }
  const modaTexto = d => { const m = modas(d); return !m.length ? 'ninguna' : m.length === 1 ? `${m[0]}` : `${m.slice(0, -1).join(', ')} y ${m.at(-1)}`; };

  // Los puntos son intercambiables: una prueba justa es un mismo grupo de cuatro datos quietos y el quinto en tres sitios
  // ('extremo': el quinto es el mayor; 'uno': dos de los sitios a 5 de distancia).
  function grupo(ensayos, p) {
    const grupos = new Map();
    ensayos.forEach((e, i) => {
      const s = orden(e.d);
      for (let k = p.meta === 'extremo' ? N - 1 : 0; k < N; k++) {
        const quietos = s.filter((_, j) => j !== k).join();
        if (!grupos.has(quietos)) grupos.set(quietos, new Map());
        grupos.get(quietos).set(s[k], i);   // de un sitio repetido queda el último ensayo
      }
    });
    for (const g of grupos.values()) {
      const sitios = [...g.keys()];
      if (g.size >= 3 && (p.meta === 'extremo' || sitios.some(v => sitios.includes(v + 5)))) return [...g.values()].sort((a, b) => a - b);
    }
    return null;
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => media(e.d) === p.pide.media && mediana(e.d) === p.pide.mediana
    && (p.pide.moda == null || modas(e.d).join() === String(p.pide.moda));
  function solucion(p) {
    const ini = p.ini.d;
    if (p.meta === 'extremo') {
      const s = orden(ini), mayor = s[N - 1];
      return { ensayos: [mayor, mayor + 3, mayor + 6].map(v => ({ d: [...s.slice(0, N - 1), v] })), concluye: p.va };
    }
    if (p.meta === 'uno') return { ensayos: [0, 5, 3].map(v => ({ d: [v, ...ini.slice(1)] })), concluye: p.va };
    return { ensayos: [{ d: p.meta === 'media' ? [2, 3, 4, 9, 12] : [3, 3, 5, 8, 11] }], concluye: null };
  }
  const pedido = p => `promedio ${p.pide.media}${p.pide.moda == null ? ' y' : ','} mediana ${p.pide.mediana}${p.pide.moda == null ? '' : ` y una sola moda, ${p.pide.moda}`}`;
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.`
    : `Por ejemplo, con ${solucion(p).ensayos[0].d.join(', ')} quedan ${pedido(p)}.`);
  // Qué le faltó al último ensayo de una misión de armar.
  function fallo(ensayos, p) {
    const { d } = ensayos[ensayos.length - 1];
    const moda = p.pide.moda == null ? '' : ` (moda ${modaTexto(d)})`;
    return `Tu último ensayo tiene promedio ${media(d)} y mediana ${mediana(d)}${moda}; se pedían ${pedido(p)}. Mira uno que sí cumple.`;
  }

  // En pantalla se llama «promedio», como en la lección (por dentro, `media`).
  const columnas = p => ['datos', 'promedio', 'mediana', ...(p.meta === 'moda' ? ['moda'] : [])];
  const celdas = (ensayos, i, p) => {
    const { d } = ensayos[i];
    return [orden(d).join(', '), `<b>${media(d)}</b>`, `<b>${mediana(d)}</b>`, ...(p.meta === 'moda' ? [modaTexto(d)] : [])];
  };
  function grafica(ensayos, p) {
    const porMayor = p.meta === 'extremo', top = Math.max(5, ensayos.length);
    const xs = (porMayor ? [0, 3, 6, 9, 12] : [...new Set([1, Math.round((1 + top) / 2), top])]).map(v => [v, `${v}`]);
    const serie = (nombre, f) => ensayos.map((e, i) => ({ x: porMayor ? Math.max(...e.d) : i + 1, y: f(e.d), serie: nombre, i }));
    const meta = p.pide ? p.pide.media : null;
    return { xs, ymax: TOPE, et: `● promedio  ○ mediana, según ${porMayor ? 'el dato mayor' : 'el ensayo'}`,
      aria: 'Gráfica del promedio y la mediana de cada ensayo',
      banda: meta == null ? null : [meta - 0.2, meta + 0.2], puntos: [...serie('media', media), ...serie('mediana', mediana)] };
  }

  // El dibujo (ancho 340): la recta de 0 a 12 y los datos apilados.
  const W = 340, H = 276, EJE = 170;
  const X = v => 26 + v * 24;
  const punto = (d, i) => [X(d[i]), 150 - d.slice(0, i).filter(v => v === d[i]).length * 23];

  function aparato(mesa, { p, ui, anota, nota }) {
    let act = [...p.ini.d], medido = false, cogido = null;
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Cinco datos sobre una recta de 0 a ${TOPE}"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    const marcas = Array.from({ length: TOPE + 1 }, (_, v) => `<line class="lab-regla" x1="${X(v)}" y1="${EJE - 4}" x2="${X(v)}" y2="${EJE + 4}"/><text class="lab-lb" x="${X(v)}" y="${EJE + 19}">${v}</text>`).join('');
    svg.innerHTML = `<text class="lab-moda-t" x="170" y="16"></text><text class="lab-mediana-t" y="34"></text>
      <line class="lab-mediana-l" y1="40" y2="${EJE + 6}"/><line class="lab-eje-l" x1="14" y1="${EJE}" x2="326" y2="${EJE}"/>${marcas}
      <path class="lab-moda-r"/>
      ${act.map((_, i) => `<g class="lab-dato lab-d-${i}" data-i="${i}" role="slider" tabindex="0" aria-label="Dato ${i + 1}" aria-valuemin="0" aria-valuemax="${TOPE}">
        <circle class="lab-toque" r="18"/><circle class="lab-ficha-d" r="10.5"/></g>`).join('')}
      <path class="lab-apoyo"/><text class="lab-media-t" y="222"></text>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Medir promedio${p.meta === 'moda' ? ', mediana y moda' : ' y mediana'}"><rect class="lab-toque" x="96" y="226" width="148" height="50"/>
        <rect class="lab-boton" x="114" y="232" width="112" height="38" rx="19"/><text class="lab-boton-t" x="170" y="256">Medir</text></g>`;
    const q = s => svg.querySelector(s);
    const dentro = x => Math.max(44, Math.min(W - 44, x));

    function dibuja() {
      act.forEach((v, i) => {
        const g = q(`.lab-d-${i}`), [x, y] = punto(act, i);
        g.setAttribute('transform', `translate(${x} ${y})`); g.setAttribute('aria-valuenow', v);
      });
      const m = media(act), md = mediana(act), conModa = medido && p.meta === 'moda';
      q('.lab-apoyo').setAttribute('d', medido ? `M${X(m)} ${EJE + 24} l-9 15 h18 z` : '');
      const mt = q('.lab-media-t'); mt.textContent = medido ? `promedio ${m}` : ''; mt.setAttribute('x', Math.max(52, Math.min(W - 52, X(m))));
      const l = q('.lab-mediana-l'); l.setAttribute('x1', X(md)); l.setAttribute('x2', X(md)); l.setAttribute('opacity', medido ? '1' : '0');
      const mdt = q('.lab-mediana-t'); mdt.textContent = medido ? `mediana ${md}` : ''; mdt.setAttribute('x', dentro(X(md)));
      q('.lab-moda-t').textContent = conModa ? `moda: ${modaTexto(act)}` : '';
      q('.lab-moda-r').setAttribute('d', conModa ? modas(act).map(v => {
        const arriba = 150 - (act.filter(x => x === v).length - 1) * 23;
        return `M${X(v) - 12} ${arriba} a12 12 0 0 1 24 0 V150 a12 12 0 0 1 -24 0 z`;
      }).join(' ') : '');
    }
    // Todo cambio hace una lista nueva (lo anotado no se toca) y esconde los centros.
    function pon(i, v) {
      if (ui.locked || v === act[i]) return;
      act = act.map((x, j) => (j === i ? v : x)); medido = false; dibuja(); XS.tick(v);
    }
    const acota = v => Math.max(0, Math.min(TOPE, Math.round(v)));
    const cercano = ([x, y]) => act.map((_, i) => { const [a, b] = punto(act, i); return [Math.hypot(x - a, y - b), i]; }).sort((a, b) => a[0] - b[0])[0][1];
    function mide() {
      if (ui.locked) return;
      medido = true; dibuja();
      XS.tick(anota({ d: [...act] }).length);
      nota(`Anotado: promedio ${media(act)} y mediana ${mediana(act)}${p.meta === 'moda' ? `, moda ${modaTexto(act)}` : ''}.`);
    }
    LAB.asas(svg, ui, W, H, [
      // Se agarra el dato más cercano a donde empezó el dedo (las zonas de toque de los apilados se cruzan).
      { sel: '.lab-dato', arrastra: true,
        abajo: () => { cogido = null; return true; },
        mueve: ([x], p0) => { cogido ??= cercano(p0); pon(cogido, acota((x - X(0)) / 24)); },
        suelta: () => { cogido = null; },
        tecla: (k, el) => {
          const i = +el.dataset.i, v = { ArrowUp: act[i] + 1, ArrowRight: act[i] + 1, ArrowDown: act[i] - 1, ArrowLeft: act[i] - 1, Home: 0, End: TOPE }[k];
          if (v != null) pon(i, acota(v));
          return v != null;
        } },
      // Mide al soltar un toque quieto: apoyar el dedo para desplazar la página no mide.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) mide(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; mide(); return true; } },
    ]);
    dibuja();

    return {
      pon(ensayos, i) { act = [...ensayos[i].d]; medido = true; dibuja(); },
      limpia() { medido = false; dibuja(); },
      cierra() { dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { N, TOPE, media, mediana, modas, punto, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-recta', {
  justa: RECTA.grupo,
  cumple: RECTA.cumple,
  solucion: RECTA.solucion,
  texto: RECTA.texto,
  columnas: RECTA.columnas,
  celdas: RECTA.celdas,
  grafica: RECTA.grafica,
  injusta: p => ({
    extremo: 'En tu cuaderno no está el dato mayor en tres sitios distintos con los otros cuatro quietos. Mira una prueba justa.',
    uno: 'En tu cuaderno no hay un solo dato en tres sitios (dos a 5 de distancia) con los otros cuatro quietos. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'Esos cinco datos tienen justo los centros que se pedían.',
  fallo: RECTA.fallo,
  aparato: RECTA.aparato,
});
;
//#archivo js/games/lab-planes.js
// Laboratorio «Rectas y planes» (spec 2026-11-30-laboratorios-virtuales-design): cada plan de alquiler es un cargo fijo más
// un valor por hora. Se arrastran dos puntos de la recta y el marcador de las horas, y «Cotizar» marca los costos y anota;
// lo cotizado antes queda punteado para comparar. Las misiones piden concluir sobre el cargo fijo, el valor por hora y el
// cruce de dos planes, o armar un plan que empate.
// Estado: { ensayos: [{ a: [fijo, porHora], b: [fijo, porHora] | null, x }], concluye }. params: { meta: 'fijo' | 'tasa' |
// 'cruce' | 'armar', usa: ['a' | 'b' | 'x'], ini, frase, ops, va }, en 'armar' { x }. Va después de lab-kit.js.
const TARIFAS = (() => {
  const FIJOS = [0, 4, 8, 12, 16, 20, 24];          // miles de pesos
  const TASAS = [0, 1, 2, 3, 4];                     // miles por hora
  const HORAS = Array.from({ length: 11 }, (_, i) => i);
  const MAXC = 70;

  const costo = (l, x) => l[0] + l[1] * x;
  const cruce = (a, b) => (a[0] - b[0]) / (b[1] - a[1]);
  const copia = e => ({ a: [...e.a], b: e.b && [...e.b], x: e.x });

  // 'fijo' y 'tasa': tres valores distintos de una sola cosa. 'cruce': una cotización antes del cruce, una en él y una después.
  function grupo(ensayos, p) {
    if (p.meta === 'cruce') {
      const xc = cruce(p.ini.a, p.ini.b), ultima = f => ensayos.reduce((k, e, i) => (f(e.x) ? i : k), -1);
      const pos = [ultima(x => x < xc), ultima(x => x === xc), ultima(x => x > xc)];
      return pos.includes(-1) ? null : pos.sort((a, b) => a - b);
    }
    // Con 0 horas el valor por hora no se nota: esas cotizaciones no sirven para compararlo.
    const datos = ensayos.map((e, i) => ({ f: e.a[0], r: e.a[1], x: p.meta === 'tasa' && !e.x ? `n${i}` : e.x }));
    return LAB.justa(datos, p.meta === 'fijo' ? 'f' : 'r', ['f', 'r', 'x']);
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => !!e.b && e.x === p.x && String(e.a) === String(p.ini.a) && e.b[0] < e.a[0] && costo(e.b, p.x) === costo(e.a, p.x);
  function solucion(p) {
    const con = o => ({ ...copia(p.ini), ...o });
    if (p.meta === 'armar') return { ensayos: [con({ b: [12, 2], x: p.x })], concluye: null };
    const [f, r] = p.ini.a;
    const ensayos = p.meta === 'fijo' ? [4, 12, 20].map(v => con({ a: [v, r] }))
      : p.meta === 'tasa' ? [1, 2, 3].map(v => con({ a: [f, v] }))
        : [cruce(p.ini.a, p.ini.b)].flatMap(x => [x - 3, x, x + 3]).map(x => con({ x }));
    return { ensayos, concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const { b } = solucion(p).ensayos[0];
    return `Por ejemplo, B con ${b[0]} fijos y ${b[1]} por hora cuesta ${costo(b, p.x)} con ${p.x} horas, igual que A.`;
  };
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.b[0] >= e.a[0] ? `El cargo fijo de tu plan B, ${e.b[0]}, no es menor que ${e.a[0]}.`
      : costo(e.b, p.x) !== costo(e.a, p.x) ? `Con ${p.x} horas tu plan B cuesta ${costo(e.b, p.x)} y el A cuesta ${costo(e.a, p.x)}.`
        : `Tu último ensayo se cotizó con ${e.x} horas: había que cotizarlo con ${p.x}.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => ({ cruce: ['horas', 'A', 'B', 'menor'], armar: ['plan B', 'horas', 'A', 'B'] }[p.meta] || ['fijo', 'por hora', 'horas', 'costo']);
  const celdas = (ensayos, i, p) => {
    const { a, b, x } = ensayos[i];
    if (p.meta === 'cruce') {
      const A = costo(a, x), B = costo(b, x);
      return [`${x}`, `${A}`, `${B}`, `<b>${A < B ? 'A' : B < A ? 'B' : 'igual'}</b>`];
    }
    if (p.meta === 'armar') return [`${b[0]} y ${b[1]}/h`, `${x}`, `${costo(a, x)}`, `<b>${costo(b, x)}</b>`];
    return [`${a[0]}`, `${a[1]}`, `${x}`, `<b>${costo(a, x)}</b>`];
  };
  const grafica = () => null;   // el plano del aparato ya es la gráfica

  // El plano (ancho 340): 0 a 10 horas y 0 a 70 miles.
  const W = 340, H = 332;
  const X = h => 40 + h * 28, Y = c => 240 - c * 3;

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k), planes = p.ini.b ? ['a', 'b'] : ['a'];
    let act = copia(p.ini), medido = false, hechos = [];
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Plano de costo según las horas"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    const rejilla = Array.from({ length: MAXC / 10 + 1 }, (_, i) => `<line class="lab-reja" x1="${X(0)}" y1="${Y(i * 10)}" x2="${X(10)}" y2="${Y(i * 10)}"/><text class="lab-lb" x="22" y="${Y(i * 10) + 5}">${i * 10}</text>`).join('')
      + HORAS.map(h => `<line class="lab-reja" x1="${X(h)}" y1="${Y(0)}" x2="${X(h)}" y2="${Y(0) + 5}"/><text class="lab-lb" x="${X(h)}" y="${Y(0) + 19}">${h}</text>`).join('');
    const asa = (l, cls, nombre, max) => (usa(l)
      ? `<g class="${cls}-${l} lab-asa" data-l="${l}" role="slider" tabindex="0" aria-label="${nombre} del plan ${l.toUpperCase()}" aria-valuemin="0" aria-valuemax="${max}"><circle class="lab-toque" r="18"/><circle class="lab-nudo lab-nudo-${l}" r="9"/></g>` : '');
    svg.innerHTML = `<text class="lab-unidad lab-izq" x="6" y="16">miles de pesos</text>${rejilla}
      <g class="lab-sombras"></g>
      ${planes.map(l => `<path class="lab-plan lab-plan-${l}"/><text class="lab-nombre lab-nombre-${l}" x="329"></text>`).join('')}
      <line class="lab-x-l" y1="${Y(MAXC)}" y2="${Y(0)}"/>
      ${planes.map(l => asa(l, 'lab-pf', 'Cargo fijo', FIJOS.at(-1)) + asa(l, 'lab-pt', 'Valor por hora', TASAS.at(-1))).join('')}
      ${planes.map(l => `<circle class="lab-marca-c lab-marca-${l}" r="5"/><text class="lab-costo lab-costo-${l}"></text>`).join('')}
      <g class="lab-x-k${usa('x') ? ' lab-asa' : ' fijo'}" ${usa('x') ? 'role="slider" tabindex="0" aria-label="Horas de alquiler" aria-valuemin="0" aria-valuemax="10"' : ''}>
        <rect class="lab-toque" x="-26" y="-14" width="52" height="30"/><rect class="lab-marca" x="-22" y="-11" width="44" height="22" rx="11"/><text class="lab-x-t" y="5"></text></g>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Cotizar con estas horas"><rect class="lab-toque" x="96" y="292" width="148" height="40"/>
        <rect class="lab-boton" x="114" y="296" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="318">Cotizar</text></g>`;
    const q = s => svg.querySelector(s);
    const recta = l => `M${X(0)} ${Y(l[0])} L${X(10)} ${Y(costo(l, 10))}`;
    const pone = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };

    function dibuja() {
      const fin = {};
      for (const l of planes) {
        const r = act[l];
        q(`.lab-plan-${l}`).setAttribute('d', recta(r));
        fin[l] = Y(costo(r, 10));
        const nombre = q(`.lab-nombre-${l}`);
        nombre.textContent = l.toUpperCase();
        // Si las dos rectas terminan juntas, las letras se separan.
        nombre.setAttribute('y', fin[l] + 5 + (l === 'b' && Math.abs(fin.b - fin.a) < 14 ? (fin.b <= fin.a ? -14 : 14) : 0));
        for (const [cls, h, v, texto] of [['lab-pf', 0, r[0], `${r[0]} mil`], ['lab-pt', 5, r[1], `${r[1]} mil por hora`]]) {
          if (!usa(l)) continue;
          const g = q(`.${cls}-${l}.lab-asa`);
          pone(g, { transform: `translate(${X(h)} ${Y(costo(r, h))})`, 'aria-valuenow': v, 'aria-valuetext': texto });
        }
      }
      pone(q('.lab-x-l'), { x1: X(act.x), x2: X(act.x) });
      const k = q(`.lab-x-k${usa('x') ? '.lab-asa' : ''}`);
      k.setAttribute('transform', `translate(${X(act.x)} 278)`); q('.lab-x-t').textContent = `${act.x} h`;
      if (usa('x')) { k.setAttribute('aria-valuenow', act.x); k.setAttribute('aria-valuetext', `${act.x} horas`); }
      const altos = planes.map(l => Y(costo(act[l], act.x)));
      planes.forEach((l, i) => {
        const punto = q(`.lab-marca-${l}`), rotulo = q(`.lab-costo-${l}`), c = costo(act[l], act.x);
        pone(punto, { cx: X(act.x), cy: Y(c), opacity: medido ? 1 : 0 });
        rotulo.textContent = medido ? `${l.toUpperCase()} ${c}` : '';
        // Las rectas suben hacia la derecha: el rótulo va arriba a la izquierda, donde no lo cruzan. De dos costos juntos,
        // el de abajo va abajo a la derecha. Pegado al borde izquierdo va a la derecha. Nunca baja hasta los números de
        // las horas ni, al final de la recta, hasta su letra.
        const junto = planes.length > 1 && Math.abs(altos[0] - altos[1]) < 18, baja = junto && (i === 1 ? altos[1] >= altos[0] : altos[0] > altos[1]);
        const orilla = act.x < 2, abajo = (junto ? baja : orilla) && Y(c) + 20 <= 248;
        const hacia = abajo || orilla ? 24 : -24;
        pone(rotulo, { x: Math.max(40, Math.min(act.x >= 9 ? 300 : 316, X(act.x) + hacia)), y: Y(c) + (abajo ? 20 : -9) });
      });
      // Las rectas cotizadas antes, punteadas (solo las del plan que se mueve).
      const vistas = new Set();
      for (const e of hechos) for (const l of planes) if (usa(l) && String(e[l]) !== String(act[l])) vistas.add(recta(e[l]));
      q('.lab-sombras').innerHTML = [...vistas].map(d => `<path class="lab-sombra" d="${d}"/>`).join('');
    }
    // Todo cambio hace un ensayo nuevo (lo anotado no se toca) y esconde los costos.
    function pon(cambia) {
      if (ui.locked) return;
      const e = copia(act);
      cambia(e);
      if (JSON.stringify(e) === JSON.stringify(act)) return;
      act = e; medido = false; dibuja(); XS.tick(2);
    }
    const cerca = (lista, v) => lista.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const enY = y => (Y(0) - y) / 3;
    const teclas = (k, lista, v) => {
      const i = lista.indexOf(v), j = { ArrowUp: i + 1, ArrowRight: i + 1, ArrowDown: i - 1, ArrowLeft: i - 1, Home: 0, End: lista.length - 1 }[k];
      return j == null ? null : lista[Math.max(0, Math.min(lista.length - 1, j))];
    };
    const punto = (cls, i, lista, deY) => planes.filter(usa).map(l => ({ sel: `.${cls}-${l}.lab-asa`, arrastra: true,
      mueve: ([, y]) => pon(e => { e[l][i] = cerca(lista, deY(y, e[l])); }),
      tecla: k => { const v = teclas(k, lista, act[l][i]); if (v != null) pon(e => { e[l][i] = v; }); return v != null; } }));
    function cotiza() {
      if (ui.locked) return;
      medido = true;
      hechos = anota(copia(act));
      dibuja(); XS.tick(hechos.length);
      nota(`Anotado: con ${act.x} horas, ${planes.map(l => `${planes.length > 1 ? `${l.toUpperCase()} cuesta ` : 'cuesta '}${costo(act[l], act.x)}`).join(' y ')} mil.`);
    }
    LAB.asas(svg, ui, W, H, [
      ...punto('lab-pf', 0, FIJOS, y => enY(y)),
      ...punto('lab-pt', 1, TASAS, (y, r) => (enY(y) - r[0]) / 5),
      ...(usa('x') ? [{ sel: '.lab-x-k.lab-asa', arrastra: true,
        mueve: ([x]) => pon(e => { e.x = cerca(HORAS, (x - X(0)) / 28); }),
        tecla: k => { const v = teclas(k, HORAS, act.x); if (v != null) pon(e => { e.x = v; }); return v != null; } }] : []),
      // Cotiza al soltar un toque quieto: apoyar el dedo para desplazar la página no cotiza.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) cotiza(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; cotiza(); return true; } },
    ]);
    dibuja();

    return {
      pon(ensayos, i) { hechos = ensayos; act = copia(ensayos[i]); medido = true; dibuja(); },
      limpia() { hechos = []; medido = false; dibuja(); },
      cierra() { dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { FIJOS, TASAS, HORAS, costo, cruce, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-planes', {
  justa: TARIFAS.grupo,
  cumple: TARIFAS.cumple,
  solucion: TARIFAS.solucion,
  texto: TARIFAS.texto,
  columnas: TARIFAS.columnas,
  celdas: TARIFAS.celdas,
  grafica: TARIFAS.grafica,
  injusta: p => ({
    fijo: 'En tu cuaderno no hay tres cargos fijos distintos con lo mismo por hora y las mismas horas. Mira una prueba justa.',
    tasa: 'En tu cuaderno no hay tres valores por hora con el mismo cargo fijo y las mismas horas, más de cero. Mira una prueba justa.',
    cruce: 'En tu cuaderno falta una cotización antes del cruce, justo en él o después. Mira unas que cubran las tres.',
  }[p.meta]),
  bien: () => 'Los dos planes se juntan justo en esas horas.',
  fallo: TARIFAS.fallo,
  aparato: TARIFAS.aparato,
});
;
//#archivo js/games/base-escena.js
// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): tres juegos dibujados sobre XG.figura.
// Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que eligió el estudiante.
//   termometro-cambio  params { desde, cambios: [±n…], min, max }            v { t }  temperatura final
//   corre-coma         params { n: '0.36', por: 100 | 10 | 0.1 | 0.01 … }     v { k }  lugares que se corre el punto (+ derecha)
//   maquina-formula    params { a, b, meta, min, max, et }                  v { x }  lo que entra a «× a, luego + b»
(() => {
  const M = n => String(n).replace('-', '−');                         // menos tipográfico en el dibujo
  const S = n => (n < 0 ? `− ${-n}` : `+ ${n}`);                      // cambio con su signo, para los textos
  const ST = n => (n < 0 ? `- ${-n}` : `+ ${n}`);                     // lo mismo en TeX
  const fin = p => p.cambios.reduce((a, c) => a + c, p.desde);

  // ---------------------------------------------------------------------------------------------- termómetro
  const X = (t, p) => 34 + (t - p.min) / (p.max - p.min) * 272;
  XG.figura('termometro-cambio', {
    ini: p => ({ t: p.desde }),
    manijas: p => [{ k: 't', min: p.min, max: p.max, paso: 1, et: 'temperatura al final (°C)' }],
    ok: (v, p) => v.t === fin(p), sol: p => ({ t: fin(p) }),
    texto: p => `$${p.desde} ${p.cambios.map(ST).join(' ')} = ${fin(p)}$ °C`,
    alto: () => 236,
    pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const y = 132, paso = p.max - p.min > 16 ? 5 : 2;
      let h = p.cambios.map((c, i) => K.r(24 + i * 104, 10, 96, 28, 'fc', 8) + K.t(72 + i * 104, 29, `${i ? 'luego ' : ''}${c < 0 ? 'baja' : 'sube'} ${Math.abs(c)} °C`, `s ${c < 0 ? 'tg' : 'ta'}`)).join('');
      // tubo con el cero marcado: a la izquierda, bajo cero
      h += K.r(30, y - 9, 280, 18, 'fc', 9) + K.r(30, y - 9, Math.max(0, X(Math.min(0, p.max), p) - 30), 18, 'fg sn', 9);
      h += K.r(33, y - 5, Math.max(0, X(v.t, p) - 33), 10, v.t < 0 ? 'fG' : 'fA', 5);
      for (let t = Math.ceil(p.min / paso) * paso; t <= p.max; t += paso) h += K.l(X(t, p), y + 11, X(t, p), y + 17, t ? 'lm' : 'la gr') + K.t(X(t, p), y + 31, M(t), `s ${t ? 'tm' : 'ta'}`);
      // el punto de partida
      h += K.l(X(p.desde, p), y - 30, X(p.desde, p), y - 11, 'la d') + K.t(X(p.desde, p), y - 36, `antes ${M(p.desde)}`, 's ta');
      if (f > 0) {   // los cambios recorren el termómetro, uno tras otro
        let a = p.desde;
        p.cambios.forEach((c, i) => {
          const k = Math.max(0, Math.min(1, f * p.cambios.length - i)), b = a + c * k, yy = y - 54 - i * 14;
          if (k > 0) h += K.l(X(a, p), yy, X(b, p), yy, `${c < 0 ? 'lg' : 'la'} gr`) + K.c(X(b, p), yy, 3.5, c < 0 ? 'fG' : 'fA');
          a += c;
        });
        if (f >= 1) h += K.l(X(fin(p), p), y - 80, X(fin(p), p), y + 11, `${v.t === fin(p) ? 'lo' : 'lg'} d`);
      }
      return h;
    },
    lee: (v, p) => `$\\text{de } ${p.desde} \\text{ a } ${v.t}\\text{: cambió } ${v.t - p.desde > 0 ? '+' : ''}${v.t - p.desde}$`,
    aviso: (v, p) => (v.t > fin(p) ? 'Quedó más caliente de la cuenta. Recorre los cambios uno por uno desde el principio.' : 'Quedó más frío de la cuenta. Recorre los cambios uno por uno desde el principio.'),
    bien: (v, p) => `Desde ${M(p.desde)} °C ${p.cambios.map(c => (c < 0 ? `baja ${-c}` : `sube ${c}`)).join(' y luego ')}: termina en ${M(fin(p))} °C.`,
  });

  // ---------------------------------------------------------------------------------------------- correr el punto
  const lugares = por => Math.round(Math.log10(por));
  function corre(n, k) {
    const [e, d = ''] = String(n).split('.'), dig = e + d;
    let pos = e.length + k, s;
    if (pos <= 0) s = `0.${'0'.repeat(-pos)}${dig}`;
    else if (pos >= dig.length) s = dig + '0'.repeat(pos - dig.length);
    else s = `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    s = s.replace(/^0+(?=\d)/, '');
    return s;
  }
  XG.figura('corre-coma', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: -3, max: 3, paso: 1, et: '← corre el punto →' }],
    ok: (v, p) => v.k === lugares(p.por), sol: p => ({ k: lugares(p.por) }),
    texto: p => `$${p.n} \\times ${p.por} = ${corre(p.n, lugares(p.por))}$`,
    alto: () => 214,
    pie: 'Mueve la perilla: a la derecha el punto corre a la derecha.',
    dib(v, K, p, f) {
      // Siete casillas a cada lado del punto de antes: las cifras se quedan quietas y el punto se mueve.
      const [e, d = ''] = String(p.n).split('.'), W = 26, x0 = 170, y = 96;
      const cx = i => x0 + (i - 0.5) * W;   // i = 1 la primera cifra después del punto de antes
      let h = K.t(170, 28, `${p.n} × ${p.por}`, 'b');
      // Casilla i: i ≤ 0 la parte entera (0 es la última cifra), i ≥ 1 los decimales. El punto queda entre las casillas k y k + 1.
      // Los ceros que hay que agregar salen en gris: a la derecha si el punto pasa los decimales, a la izquierda si pasa la parte entera.
      for (let i = -4; i <= 5; i++) {
        const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], tiene = c != null;
        const cero = !tiene && ((i > d.length && i <= v.k) || (i <= -e.length && i >= v.k));
        h += K.r(cx(i) - 11, y - 18, 22, 30, tiene ? 'fa' : 'fc d', 5);
        if (tiene) h += K.t(cx(i), y + 4, c, 'b');
        else if (cero) h += K.t(cx(i), y + 4, '0', 'b tm');
      }
      const px = x0 + v.k * W;   // el punto, entre casillas
      h += K.c(px, y + 10, 4.6, 'fA');
      if (f > 0) {   // el punto salta de casilla en casilla hasta donde quedó
        const n = Math.abs(v.k), k = Math.min(n, f * n), dir = Math.sign(v.k);
        for (let j = 0; j < Math.floor(k); j++) { const a = x0 + dir * j * W, b = a + dir * W; h += `<path class="xl la" d="M${K.n(a)} ${y + 20} Q ${K.n((a + b) / 2)} ${y + 40} ${K.n(b)} ${y + 20}"/>`; }
        h += K.c(x0, y + 10, 3, 'fM');
        if (f >= 1) h += K.t(170, 154, `= ${corre(p.n, v.k)}`, `b ${v.k === lugares(p.por) ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => (v.k ? `$\\text{el punto corre } ${Math.abs(v.k)} \\text{ ${Math.abs(v.k) === 1 ? 'lugar' : 'lugares'} a la ${v.k > 0 ? 'derecha' : 'izquierda'}}$` : ''),
    aviso: (v, p) => (Math.sign(v.k) !== Math.sign(lugares(p.por))
      ? (p.por > 1 ? 'Multiplicar por más de 1 agranda: el punto va a la derecha.' : 'Multiplicar por menos de 1 achica: el punto va a la izquierda.')
      : `Cuenta los ceros de ${p.por}: dicen cuántos lugares corre el punto.`),
    bien: (v, p) => `${p.n} × ${p.por} = ${corre(p.n, lugares(p.por))}: el punto corre ${Math.abs(lugares(p.por))} ${Math.abs(lugares(p.por)) === 1 ? 'lugar' : 'lugares'}.`,
  });

  // ---------------------------------------------------------------------------------------------- máquina de dos pasos
  const sale = (x, p) => p.a * x + p.b;
  XG.figura('maquina-formula', {
    ini: p => ({ x: p.min }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, et: p.et || 'lo que entra' }],
    ok: (v, p) => sale(v.x, p) === p.meta, sol: p => ({ x: (p.meta - p.b) / p.a }),
    texto: p => `$${p.a} \\cdot ${(p.meta - p.b) / p.a} ${ST(p.b)} = ${p.meta}$, así que entra $${(p.meta - p.b) / p.a}$`,
    alto: () => 196,
    pie: 'Elige lo que entra y comprueba: la máquina lo procesa.',
    dib(v, K, p, f) {
      const y = 70, m = p.a * v.x, s = sale(v.x, p);
      let h = K.c(36, y, 22, 'fc') + K.t(36, y + 6, M(v.x), 'b ta');
      h += K.l(58, y, 90, y, 'lm') + K.r(90, y - 24, 70, 48, 'fa', 10) + K.t(125, y + 7, `× ${p.a}`, 'b');
      h += K.l(160, y, 192, y, 'lm') + K.r(192, y - 24, 70, 48, 'fg', 10) + K.t(227, y + 7, `${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}`, 'b');
      h += K.l(262, y, 284, y, 'lm') + K.c(306, y, 22, 'fc');
      h += K.t(306, y + 44, `debe salir ${M(p.meta)}`, 's tm');
      if (f > 0) {
        const k1 = Math.min(1, f * 2), k2 = Math.max(0, f * 2 - 1);
        h += K.c(58 + 32 * k1, y - 34, 4, 'fA') + K.t(176, y - 34, k1 >= 1 ? M(m) : '', 's ta');
        if (k2 > 0) h += K.c(262 + 22 * k2, y - 34, 4, 'fG');
        if (f >= 1) h += K.t(306, y + 6, M(s), `b ${s === p.meta ? 'to' : 'tg'}`);
      } else h += K.t(306, y + 6, '?', 'b tm');
      return h;
    },
    lee: v => `$\\text{entra } ${v.x}$`,
    aviso: (v, p) => (sale(v.x, p) > p.meta ? `Con ${M(v.x)} sale ${M(sale(v.x, p))}: se pasa. Deshaz los pasos al revés: primero quita el ${p.b}.` : `Con ${M(v.x)} sale ${M(sale(v.x, p))}: no alcanza. Deshaz los pasos al revés: primero quita el ${p.b}.`),
    bien: (v, p) => `${M(p.meta)} ${p.b < 0 ? '+' : '−'} ${Math.abs(p.b)} = ${M(p.meta - p.b)} y ${M(p.meta - p.b)} ÷ ${p.a} = ${M((p.meta - p.b) / p.a)}: al revés, en orden inverso.`,
  });
})();
;
//#archivo js/games/potencias-plano-escena.js
// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): cuatro juegos sobre
// XG.figura. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que eligió el estudiante.
//   patio-cuadrado  params { n, max, et }                                   v { l }  baldosas por lado de un patio cuadrado
//   saltos-de-diez  params { a: { t, e, txt }, b: { t, e, txt }, lo, hi }   v { k }  saltos de × 10 para ir del tamaño b al a
//   ubica-punto     params { P: [x, y], et, otros: [{ t, P }] }             v { x, y }  el lugar de un punto en el plano
//   mide-tramo      params { A: [x, y], B: [x, y], et: [A, B], u }          v { d }  la distancia entre dos puntos de una misma línea
(() => {
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');

  // ------------------------------------------------------------------------------------------------- patio cuadrado
  // Un patio cuadrado de l por l baldosas. Al comprobar, las n baldosas entran una tras otra: sobran o faltan.
  XG.figura('patio-cuadrado', {
    ini: () => ({ l: 1 }),
    manijas: p => [{ k: 'l', min: 1, max: p.max, paso: 1, et: `${p.et || 'baldosas'} por lado` }],
    ok: (v, p) => v.l * v.l === p.n, sol: p => ({ l: Math.round(Math.sqrt(p.n)) }),
    texto: p => { const r = Math.round(Math.sqrt(p.n)); return `Lado $${r}$, porque $${r} \\cdot ${r} = ${p.n}$`; },
    alto: () => 236, ms: 1800, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const l = Math.round(v.l), c = Math.min(14, 136 / l), x0 = 220 - l * c / 2, y0 = 22, cu = l * l, pon = Math.floor(Math.min(cu, p.n) * Math.min(1, f));
      // las baldosas que hay, en un montón a la izquierda
      let h = '';
      for (let i = 0; i < 5; i++) h += K.r(26 + i * 3, 104 - i * 9, 54, 12, i % 2 ? 'fa' : 'fA', 2);
      h += K.t(56, 136, `${mil(p.n)}`, 'b ta') + K.t(56, 154, p.et || 'baldosas', 's tm');
      h += K.r(x0, y0, l * c, l * c, 'fc', 2);
      for (let i = 1; i < l; i++) h += K.l(x0 + i * c, y0, x0 + i * c, y0 + l * c, 'lr') + K.l(x0, y0 + i * c, x0 + l * c, y0 + i * c, 'lr');
      for (let i = 0; i < pon; i++) h += K.r(x0 + (i % l) * c + 0.8, y0 + Math.floor(i / l) * c + 0.8, c - 1.6, c - 1.6, Math.floor(i / l) % 2 ? 'fa' : 'fA', 1.5);
      h += K.t(x0 + l * c / 2, y0 + l * c + 14, `lado ${l}`, 's tm');
      if (f >= 1) h += cu === p.n ? K.t(220, 190, 'no sobra ni falta ninguna', 's to')
        : cu < p.n ? K.t(220, 190, `sobran ${mil(p.n - cu)} ${p.et || 'baldosas'}`, 's tg') : K.t(220, 190, `faltan ${mil(cu - p.n)} ${p.et || 'baldosas'}`, 's tg');
      return h;
    },
    lee: v => `$${Math.round(v.l)} \\cdot ${Math.round(v.l)} = ${milT(Math.round(v.l) ** 2)}$`,
    aviso: (v, p) => (v.l * v.l < p.n ? `Un cuadrado de ese lado es pequeño: sobran ${p.et || 'baldosas'}.` : `Un cuadrado de ese lado es grande: faltan ${p.et || 'baldosas'}.`),
    bien: (v, p) => `${v.l} por ${v.l} son ${mil(p.n)}: la raíz cuadrada es el lado.`,
  });

  // ------------------------------------------------------------------------------------------------- saltos de diez
  // Una escalera de potencias de 10. El tamaño b está marcado; la ficha salta k veces × 10 desde b. Al comprobar aparece a.
  const X10 = (e, p) => 30 + (e - p.lo) / (p.hi - p.lo) * 280;
  XG.figura('saltos-de-diez', {
    ini: () => ({ k: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.hi - p.b.e, paso: 1, et: 'saltos de × 10' }],
    ok: (v, p) => v.k === p.a.e - p.b.e, sol: p => ({ k: p.a.e - p.b.e }),
    texto: p => { const d = p.a.e - p.b.e; return `$10^{${p.a.e}} \\div 10^{${p.b.e}} = 10^{${d}}$: ${d} saltos, $${milT(10 ** d)}$ veces`; },
    alto: () => 214, ms: 1600, pie: 'Mueve la perilla: cada salto multiplica por 10.',
    dib(v, K, p, f) {
      const y = 90, k = Math.round(v.k), fin = p.b.e + k;
      let h = K.r(20, 8, 300, 30, 'fc', 8) + K.t(170, 28, `${p.a.t}: ${p.a.txt}`, 's ta');
      h += K.l(X10(p.lo, p), y, X10(p.hi, p), y, 'lm');
      for (let e = p.lo; e <= p.hi; e++) h += K.l(X10(e, p), y - 6, X10(e, p), y + 6, e === 0 ? 'la' : 'lm') + K.t(X10(e, p), y + 24, `10${SUP(e)}`, `s ${e === 0 ? 'ta' : 'tm'}`);
      h += K.c(X10(p.b.e, p), y, 6, 'fg') + K.t(X10(p.b.e, p), y + 40, p.b.t, 's tg') + K.t(X10(p.b.e, p), y + 54, p.b.txt, 's tm');
      // los saltos que se piden: arcos de × 10
      for (let i = 0; i < k; i++) {
        const a = X10(p.b.e + i, p), b = X10(p.b.e + i + 1, p), on = f > 0 && i < Math.ceil(f * k);
        h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, on ? 'la gr' : 'lm d');
        if (on) h += K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta');
      }
      h += K.c(X10(fin, p), y, 7, 'fA');
      if (f >= 1) h += K.l(X10(p.a.e, p), 40, X10(p.a.e, p), y - 8, `${k === p.a.e - p.b.e ? 'lo' : 'lg'} d`);
      return h;
    },
    lee: (v, p) => `$10^{${p.b.e}} \\cdot 10^{${Math.round(v.k)}} = 10^{${p.b.e + Math.round(v.k)}}$`,
    aviso: (v, p) => (v.k > p.a.e - p.b.e ? `Te pasaste: ${p.a.txt} es 10${SUP(p.a.e)}.` : `Faltan saltos: ${p.a.txt} es 10${SUP(p.a.e)}.`),
    bien: (v, p) => `${p.a.e - p.b.e} saltos de × 10: ${mil(10 ** (p.a.e - p.b.e))} veces.`,
  });

  // ------------------------------------------------------------------------------------------------- el plano
  const N = 6, U = 17, PX = x => 170 + x * U, PY = y => 112 - y * U;
  const red = K => {
    let h = '';
    for (let i = -N; i <= N; i++) h += K.l(PX(i), PY(-N), PX(i), PY(N), i ? 'lr' : 'lm') + K.l(PX(-N), PY(i), PX(N), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 14, M(i), 's tm') + K.t(PX(0) - 6, PY(i) + 4, M(i), 's tm', 'end');
    return h + K.t(PX(N) + 2, PY(0) - 6, 'x', 's tm', 'end') + K.t(PX(0) + 6, PY(N) + 10, 'y', 's tm', 'start');
  };
  const lugar = (K, t, [x, y], cls = 'fa') => K.r(PX(x) - 5, PY(y) - 5, 10, 10, cls, 2) + K.t(PX(x) + (x < 0 || x > 3 ? -9 : 9), PY(y) - 8, t, 's tm', x < 0 || x > 3 ? 'end' : 'start');

  // Se arrastra el punto a (x, y). Al comprobar, se camina desde el origen: primero de lado (x), luego de alto (y).
  XG.figura('ubica-punto', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1500, pie: 'Arrastra el punto.',
    manijas: () => [{ k: ['x', 'y'], min: [-N, -N], max: [N, N], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok: (v, p) => v.x === p.P[0] && v.y === p.P[1], sol: p => ({ x: p.P[0], y: p.P[1] }),
    texto: p => `$(${p.P[0]}, ${p.P[1]})$: ${Math.abs(p.P[0])} a la ${p.P[0] < 0 ? 'izquierda' : 'derecha'} y ${Math.abs(p.P[1])} hacia ${p.P[1] < 0 ? 'abajo' : 'arriba'}`,
    dib(v, K, p, f) {
      let h = red(K) + (p.otros || []).map(o => lugar(K, o.t, o.P)).join('') + K.c(PX(0), PY(0), 3.5, 'fF');
      if (f > 0) {   // la caminata de lo que se eligió: primero de lado, luego de alto
        const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1);
        h += K.l(PX(0), PY(0), PX(v.x * a), PY(0), 'la gr') + (b > 0 ? K.l(PX(v.x), PY(0), PX(v.x), PY(v.y * b), 'la gr') : '');
      }
      if (f >= 1) h += lugar(K, p.et, p.P, 'fA');
      return h;
    },
    lee: v => `$(${v.x}, ${v.y})$`,
    aviso: (v, p) => (v.x === p.P[1] && v.y === p.P[0] && p.P[0] !== p.P[1] ? 'Cambiaste el orden: el primer número es x, de lado; el segundo es y, de alto.'
      : Math.abs(v.x) === Math.abs(p.P[0]) && Math.abs(v.y) === Math.abs(p.P[1]) ? 'Mira los signos: x negativa va a la izquierda; y negativa, hacia abajo.' : 'Cuenta desde el origen: primero de lado, después de alto.'),
    bien: (v, p) => `${p.et} está en (${p.P.join(', ')}).`,
  });

  // Dos puntos en una misma fila (o columna); la cinta mide de uno a otro. Al comprobar, la cinta se tiende desde A.
  const largo = p => Math.abs(p.B[0] - p.A[0]) + Math.abs(p.B[1] - p.A[1]);
  XG.figura('mide-tramo', {
    ini: () => ({ d: 0 }), alto: () => 260, ms: 1500, pie: 'Mueve la perilla.',
    manijas: () => [{ k: 'd', min: 0, max: 12, paso: 1, et: 'distancia' }],
    ok: (v, p) => v.d === largo(p), sol: p => ({ d: largo(p) }),
    texto: p => { const i = p.A[1] === p.B[1] ? 0 : 1, m = Math.max(p.A[i], p.B[i]), n = Math.min(p.A[i], p.B[i]); return `$${m} - ${n < 0 ? `(${n})` : n} = ${largo(p)}$${p.u ? ` ${p.u}` : ''}`; },
    dib(v, K, p, f) {
      const ejes = K.l(PX(-N), PY(0), PX(N), PY(0), 'lm') + K.l(PX(0), PY(-N), PX(0), PY(N), 'lm') + K.t(PX(N) + 2, PY(0) - 6, 'x', 's tm', 'end') + K.t(PX(0) + 6, PY(N) + 10, 'y', 's tm', 'start') + K.t(PX(0) - 4, PY(0) + 14, '0', 's tm', 'end');
      const pt = (Q, t) => K.c(PX(Q[0]), PY(Q[1]), 5, 'fa') + K.t(PX(Q[0]), PY(Q[1]) - 10, `${t} (${M(Q[0])}, ${M(Q[1])})`, 's ta');
      let h = ejes + pt(p.A, p.et?.[0] || 'A') + pt(p.B, p.et?.[1] || 'B');
      if (f > 0) {
        const hz = p.A[1] === p.B[1], s = Math.sign(hz ? p.B[0] - p.A[0] : p.B[1] - p.A[1]) || 1, L = Math.round(v.d) * Math.min(1, f);
        const [x1, y1] = [PX(p.A[0]), PY(p.A[1])], [x2, y2] = hz ? [PX(p.A[0] + s * L), y1] : [x1, PY(p.A[1] + s * L)];
        h += K.l(x1, y1, x2, y2, `${f >= 1 && Math.round(v.d) === largo(p) ? 'lo' : 'la'} gr`);
        if (f >= 1) h += hz ? K.t((x1 + x2) / 2, y1 + 18, `${Math.round(v.d)}`, 's ta') : K.t(x1 + 10, (y1 + y2) / 2 + 4, `${Math.round(v.d)}`, 's ta', 'start');
      }
      return h;
    },
    lee: (v, p) => `$${Math.round(v.d)}$ ${p.u || ''}`,
    aviso: (v, p) => { const i = p.A[1] === p.B[1] ? 0 : 1, cruza = p.A[i] * p.B[i] < 0; return v.d === Math.abs(Math.abs(p.A[i]) - Math.abs(p.B[i])) && cruza ? 'Los puntos están a lados distintos del cero: se suman los dos tramos.' : v.d > largo(p) ? 'La cinta se pasó del punto.' : 'La cinta no alcanza el punto.'; },
    bien: (v, p) => `De un punto al otro hay ${largo(p)}${p.u ? ` ${p.u}` : ''}.`,
  });

  // En movimiento: un dron vuela por las calles de A a B (primero de lado, después de alto) con las cuadras que se le den.
  // tiros [{ q, A, B, r, c, e }]
  const XD = x => 170 + x * 20, YD = y => 75 - y * 11;
  XG.tiros('dron-cuadras', {
    perilla: () => ({ et: 'Cuadras', min: 0, max: 16, lee: v => `${v} ${v === 1 ? 'cuadra' : 'cuadras'}` }), meta: t => t.r, alto: 138, ms: 1700,
    dib(t, v, K, p, f) {
      let h = '';
      for (let i = -6; i <= 6; i++) h += K.l(XD(i), YD(-5), XD(i), YD(5), i ? 'lr' : 'lm');
      for (let i = -5; i <= 5; i++) h += K.l(XD(-6), YD(i), XD(6), YD(i), i ? 'lr' : 'lm');
      for (const [Q, s] of [[t.A, 'A'], [t.B, 'B']]) h += K.c(XD(Q[0]), YD(Q[1]), 4.5, 'fa') + K.t(XD(Q[0]) + 7, YD(Q[1]) - 6, s, 's ta', 'start');
      const dx = Math.abs(t.B[0] - t.A[0]), k = v == null ? 0 : Math.max(0, v * f), a = Math.min(k, dx), b = Math.max(0, k - dx);
      const sx = Math.sign(t.B[0] - t.A[0]) || 1, sy = Math.sign(t.B[1] - t.A[1]) || 1, x = t.A[0] + sx * a, y = t.A[1] + sy * b;
      if (k > 0) h += K.l(XD(t.A[0]), YD(t.A[1]), XD(x), YD(t.A[1]), 'la gr') + (b > 0 ? K.l(XD(x), YD(t.A[1]), XD(x), YD(y), 'la gr') : '');
      const dy = Math.max(10, YD(y) - 12);   // el dron vuela un poco por encima de su camino
      return h + K.r(XD(x) - 7, dy - 4, 14, 8, 'fA', 3) + K.l(XD(x) - 9, dy - 6, XD(x) - 3, dy - 6, 'la') + K.l(XD(x) + 3, dy - 6, XD(x) + 9, dy - 6, 'la');
    },
    falla: (t, v) => t.e?.[v] || (v > t.r ? 'Se pasó del punto B.' : 'No llegó al punto B.'), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira las cuadras y suelta: el dron sale.',
  });
})();
;
//#archivo js/games/lineal-escena.js
// Ejercicios de «Funciones Lineales» (Preicfes, icf-ma-lineal; spec 2026-11-25-preicfes-estructura) con el plano y las barras de la
// explicación. Armazones en figura-kit y conteo-escena. La escena no dice el resultado mientras se responde.
(() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const neutro = ['Se pasó. Comprueba ese número en el enunciado.', 'Le faltó. Comprueba ese número en el enunciado.'];
  // Plano: x de 0 a p.xm y y de 0 a p.ym, con rayas cada p.sx y p.sy.
  const PX = (p, x) => 52 + x / p.xm * 256, PY = (p, y) => 180 - y / p.ym * 150;
  const plano = (K, p) => {
    let h = '';
    for (let x = 0; x <= p.xm + 1e-9; x += p.sx || 1) h += K.l(PX(p, x), 30, PX(p, x), 180, x ? 'lr' : 'lm') + K.t(PX(p, x), 196, N(x), 's tm');
    for (let y = 0; y <= p.ym + 1e-9; y += p.sy || 1) h += K.l(52, PY(p, y), 308, PY(p, y), y ? 'lr' : 'lm') + (y && Math.round(y / (p.sy || 1)) % (p.ym / (p.sy || 1) > 8 ? 2 : 1) === 0 ? K.t(45, PY(p, y) + 4, N(y), 's tm', 'end') : '');
    return h + K.t(308, 212, p.ex || 'x', 's tm', 'end') + K.t(40, 16, p.ey || 'y', 's tm', 'start');
  };
  const linea = (K, p, pts, cls) => K.pl(pts.map(([x, y]) => [PX(p, x), PY(p, y)]), cls);

  // Un punto fijo A y otro que se arrastra: la recta entre los dos debe cambiar m por cada 1.
  const llega = p => { for (let x = p.xm; x > p.a[0]; x--) { const y = p.a[1] + p.m * (x - p.a[0]); if (y >= 0 && y <= p.ym && Number.isInteger(y)) return { x, y }; } return null; };
  XG.figura('pendiente-escalon', {
    ini: p => ({ x: p.xm, y: p.a[1] }), alto: () => 218, ms: 900, pie: 'Arrastra el punto.',
    manijas: p => [{ k: ['x', 'y'], min: [p.a[0] + 1, 0], max: [p.xm, p.ym], paso: 1, r: 10, en: v => [PX(p, v.x), PY(p, v.y)], de: (x, y) => [(x - 52) / 256 * p.xm, (180 - y) / 150 * p.ym] }],
    ok: (v, p) => Math.abs((v.y - p.a[1]) - p.m * (v.x - p.a[0])) < 1e-9,
    sol: llega, texto: p => `por ejemplo, (${llega(p).x}, ${llega(p).y})`,
    dib: (v, K, p, f) => plano(K, p) + linea(K, p, [p.a, [v.x, v.y]], 'la gr') + K.f(f, linea(K, p, [p.a, [v.x, p.a[1]], [v.x, v.y]], 'lg d')) + K.c(PX(p, p.a[0]), PY(p, p.a[1]), 6, 'fG') + K.t(PX(p, p.a[0]) - 12, PY(p, p.a[1]) - 8, 'A', 'b tg') + (f ? K.c(PX(p, v.x), PY(p, v.y), 7, 'fA') : ''),
    aviso: (v, p) => `De A a tu punto avanza ${v.x - p.a[0]} y ${v.y < p.a[1] ? 'baja' : 'sube'} ${Math.abs(v.y - p.a[1])}: compara con lo que se pide por cada 1.`, bien: (v, p) => `Cambia ${N(v.y - p.a[1])} en ${v.x - p.a[0]}: ${N(p.m)} por cada 1.`,
  });
  // Se arma la recta con lo que vale en 0 y lo que vale en xm.
  XG.figura('tarifa-recta', {
    ini: () => ({ b: 0, e: 0 }), alto: () => 218, ms: 900, pie: 'Arrastra los dos extremos de la recta.',
    manijas: p => [{ k: 'b', min: 0, max: p.ym, paso: p.sy, r: 10, en: v => [PX(p, 0), PY(p, v.b)], de: (x, y) => (180 - y) / 150 * p.ym }, { k: 'e', min: 0, max: p.ym, paso: p.sy, r: 10, en: v => [PX(p, p.xm), PY(p, v.e)], de: (x, y) => (180 - y) / 150 * p.ym }],
    ok: (v, p) => v.b === p.b && v.e === p.b + p.m * p.xm, sol: p => ({ b: p.b, e: p.b + p.m * p.xm }), texto: p => `empieza en ${N(p.b)} y llega a ${N(p.b + p.m * p.xm)}`,
    dib: (v, K, p, f) => plano(K, p) + linea(K, p, [[0, v.b], [p.xm, v.e]], 'la gr') + (f ? K.c(PX(p, 0), PY(p, v.b), 7, 'fA') + K.c(PX(p, p.xm), PY(p, v.e), 7, 'fA') : ''),
    aviso: (v, p) => (v.b !== p.b ? `Tu recta empieza en ${N(v.b)}: mira cuánto hay antes de avanzar.` : `Tu recta cambia ${N((v.e - v.b) / p.xm)} por cada 1.`), bien: (v, p) => `Empieza en ${N(p.b)} y cambia ${N(p.m)} por cada 1.`,
  });
  // Barras: lo fijo y x veces m. La escena solo muestra los datos hasta comprobar.
  const barra = (K, y, fijo, m, n, u, f) => K.r(30, y, fijo * u, 28, 'fg', 0) + (f ? Array.from({ length: n }, (_, i) => K.f(Math.min(1, Math.max(0, f * n - i)), K.r(30 + (fijo + i * m) * u, y, m * u, 28, 'fa', 0))).join('') : '');
  XG.figura('llega-presupuesto', {
    ini: () => ({ x: 0 }), alto: () => 176, ms: 1200, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: p.et }], ok: (v, p) => p.b + p.m * v.x === p.total, sol: p => ({ x: (p.total - p.b) / p.m }), texto: p => `${(p.total - p.b) / p.m}`,
    dib: (v, K, p, f) => { const u = 270 / Math.max(p.total, f ? p.b + p.m * v.x : 0); return K.t(30, 24, `fijo ${N(p.b)} · ${N(p.m)} por cada ${p.uno}`, 's tm', 'start') + K.r(30, 34, p.total * u, 18, 'fn', 0) + K.t(Math.max(250, 30 + p.total * u), 24, N(p.total), 's', 'end') + barra(K, 62, p.b, p.m, v.x, u, f); },
    aviso: (v, p) => `Con ${v.x} se llega a ${N(p.b + p.m * v.x)}.`, bien: (v, p) => `${N(p.b)} + ${N(p.m)} · ${v.x} = ${N(p.total)}.`,
  });
  XG.figura('vacia-tanque', {
    ini: () => ({ x: 0 }), alto: () => 206, ms: 1200, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'minutos' }], ok: (v, p) => p.b - p.m * v.x === p.q, sol: p => ({ x: (p.b - p.q) / p.m }), texto: p => `${(p.b - p.q) / p.m} minutos`,
    dib: (v, K, p, f) => { const alt = Math.max(0, p.b - p.m * v.x * f) / p.b * 110; return K.r(110, 14, 120, 116, 'fn', 4) + K.r(112, 128 - alt, 116, alt, 'fa', 2) + K.t(240, 24, `${N(p.b)} L`, 's tm', 'start') + K.t(240, 124, `−${N(p.m)} L/min`, 's tm', 'start') + K.f(f, K.l(104, 128 - p.q / p.b * 110, 236, 128 - p.q / p.b * 110, 'lf d')); },
    aviso: (v, p) => (p.b - p.m * v.x < 0 ? 'A esa hora ya no quedaba agua.' : `En ${v.x} minutos quedan ${N(p.b - p.m * v.x)}.`), bien: (v, p) => `${N(p.b)} − ${N(p.m)} · ${v.x} = ${N(p.q)}.`,
  });
  const cruce = p => (p.c[0] - p.a[0]) / (p.a[1] - p.c[1]);
  XG.figura('cruce-planes', {
    ini: () => ({ x: 0 }), alto: () => 206, ms: 1200, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: p.et }], ok: (v, p) => p.a[0] + p.a[1] * v.x === p.c[0] + p.c[1] * v.x, sol: p => ({ x: cruce(p) }), texto: p => `${cruce(p)}`,
    dib: (v, K, p, f) => { const u = 280 / Math.max(p.a[0] + p.a[1] * p.max, p.c[0] + p.c[1] * p.max); return [[p.a, 'A', 30], [p.c, 'B', 92]].map(([t, n, y]) => K.t(30, y - 6, `${n}: fijo ${N(t[0])} · ${N(t[1])} por cada ${p.uno}`, 's tm', 'start') + barra(K, y, t[0], t[1], v.x, u, f)).join(''); },
    aviso: (v, p) => { const a = p.a[0] + p.a[1] * v.x, c = p.c[0] + p.c[1] * v.x; return `Con ${v.x}, A vale ${N(a)} y B, ${N(c)}: se llevan ${N(Math.abs(a - c))}.`; }, bien: (v, p) => `Los dos valen ${N(p.a[0] + p.a[1] * v.x)}.`,
  });
  // Desde dónde y hacia dónde conviene un plan.
  const ZX = (p, x) => 34 + x / p.max * 272;
  XG.figura('zona-conviene', {
    ini: () => ({ x: 0, d: 1 }), alto: () => 190, ms: 900, pie: 'Mueve el borde y cambia el lado.',
    manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, r: 12, en: v => [ZX(p, v.x), 46], de: x => (x - 34) / 272 * p.max }, { k: 'd', min: -1, max: 1, paso: 2, et: 'el lado', rot: v => (v.d > 0 ? '→' : '←') }],
    ok: (v, p) => v.x === p.x && v.d === p.d, sol: p => ({ x: p.x, d: p.d }), texto: p => `${p.d > 0 ? 'más' : 'menos'} de ${p.x}`,
    dib: (v, K, p, f) => { let h = K.l(34, 80, 306, 80, 'lm'); for (let i = 0; i <= p.max; i += p.st || 1) h += K.l(ZX(p, i), 76, ZX(p, i), 84, 'lm') + K.t(ZX(p, i), 100, i, 's tm'); return h + K.l(ZX(p, v.x), 46, ZX(p, v.x), 80, 'lg') + (v.d > 0 ? K.r(ZX(p, v.x), 68, 306 - ZX(p, v.x), 12, 'fa', 0) : K.r(34, 68, ZX(p, v.x) - 34, 12, 'fa', 0)) + K.t(170, 22, p.et, 's tm') + (f ? K.c(ZX(p, v.x), 46, 8, 'fG') : ''); },
    aviso: (v, p) => (v.x === p.x ? 'El borde está bien: prueba con un número de ese lado.' : `Con ${v.x}, ¿los dos planes cuestan lo mismo?`), bien: (v, p) => p.ok,
  });
  // Se ponen medidas bajo una gráfica de puntos unidos, o bajo una tabla.
  XG.cuenta('lee-pendiente', 222, (K, p) => plano(K, p) + linea(K, p, p.q, 'la gr') + (p.marca || p.q).map(([x, y]) => K.c(PX(p, x), PY(p, y), 5, 'fG')).join(''));
  XG.cuenta('historia-grafica', 222, (K, p) => plano(K, p) + linea(K, p, p.q, 'la gr') + p.q.slice(1).map(([x, y], i) => K.t((PX(p, x) + PX(p, p.q[i][0])) / 2, (PY(p, y) + PY(p, p.q[i][1])) / 2 - 9, 'ABCD'[i], 'b tg')).join(''));
  XG.cuenta('tabla-lineal', 92, (K, p) => { const n = p.t.length, w = 232 / n; return K.t(16, 34, p.ex, 's tm', 'start') + K.t(16, 72, p.ey, 's tm', 'start') + p.t.map(([x, y], i) => K.r(96 + i * w, 12, w - 4, 34, 'fc', 4) + K.r(96 + i * w, 50, w - 4, 34, 'fc', 4) + K.t(94 + (i + 0.5) * w, 34, N(x), 's') + K.t(94 + (i + 0.5) * w, 72, y == null ? '?' : N(y), y == null ? 'b tf' : 's')).join(''); });
  XG.ascensor('sube-tarifa', 60, 1, neutro);
})();
;
//#archivo js/games/expresion-escena.js
// Ejercicios de expresiones algebraicas (Preicfes, icf-ma-ecuaciones; spec 2026-11-25-preicfes-estructura): áreas con letras, términos
// semejantes y factor común. Armazones en figura-kit y conteo-escena. La escena no dice el resultado mientras se responde.
(() => {
  // Rectángulo de lados x + a y x + b partido en cuatro.
  XG.cuenta('area-letras', 150, (K, p) => { const x = 96, y = 24, u = 84, a = 50, b = 36; return K.r(x, y, u, u, 'fa', 0) + K.r(x + u, y, a, u, 'fg', 0) + K.r(x, y + u, u, b, 'fg', 0) + K.r(x + u, y + u, a, b, 'ff', 0) + K.t(x + u / 2, 16, 'x', 's tm') + K.t(x + u + a / 2, 16, p.a, 's tm') + K.t(x - 10, y + u / 2 + 4, 'x', 's tm', 'end') + K.t(x - 10, y + u + b / 2 + 4, p.b, 's tm', 'end'); });
  // Términos en fila: los de la misma clase llevan el mismo color.
  XG.cuenta('junta-terminos', 70, (K, p) => p.t.map((s, i) => { const w = 300 / p.t.length; return K.r(20 + i * w, 14, w - 6, 40, ['fa', 'fg', 'ff'][p.c[i]], 6) + K.t(20 + (i + 0.5) * w - 3, 39, s, 's'); }).join(''));
  // Dos rectángulos pegados: cuál es el alto común más grande.
  XG.figura('factor-comun', {
    ini: () => ({ k: 1 }), alto: () => 190, ms: 1000, pie: 'Mueve el alto.',
    manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: 'alto común' }], ok: (v, p) => v.k === p.k, sol: p => ({ k: p.k }), texto: p => `${p.k}(${p.a / p.k}${p.x} + ${p.b / p.k})`,
    dib(v, K, p, f) { const k = Math.max(1, Math.round(v.k)), h = 24 + k * 5; return K.r(50, 20, 150, h, 'fa', 0) + K.r(200, 20, 90, h, 'fg', 0) + K.t(125, 26 + h / 2, `${p.a}${p.x}`, 'b') + K.t(245, 26 + h / 2, p.b, 'b') + K.t(42, 24 + h / 2, k, 's tm', 'end') + K.f(f, K.t(125, 38 + h, p.a % k ? 'no cabe justo' : `${p.a / k}${p.x}`, 's tm') + K.t(245, 38 + h, p.b % k ? 'no cabe justo' : p.b / k, 's tm')); },
    aviso: (v, p) => (p.a % v.k || p.b % v.k ? `${v.k} no divide a los dos.` : `${v.k} divide a los dos, pero todavía se puede sacar más.`), bien: (v, p) => `${p.a}${p.x} + ${p.b} = ${p.k}(${p.a / p.k}${p.x} + ${p.b / p.k}).`,
  });
  // x² y dos tiras de a·x: cuántos cuadritos faltan en la esquina.
  XG.figura('cuadrado-falta', {
    ini: () => ({ c: 0 }), alto: () => 214, ms: 1000, pie: 'Mueve los cuadritos.',
    manijas: p => [{ k: 'c', min: 0, max: p.max, paso: 1, et: 'cuadritos de la esquina' }], ok: (v, p) => v.c === p.a * p.a, sol: p => ({ c: p.a * p.a }), texto: p => `${p.a * p.a}: (x + ${p.a})²`,
    dib(v, K, p, f) {
      const u = 13, L = 84, x = 110, y = 16; let h = K.r(x, y, L, L, 'fa', 0) + K.t(x + L / 2, y + L / 2 + 5, 'x²', 'b');
      for (let i = 0; i < p.a; i++) h += K.r(x + L + i * u, y, u - 1, L, 'fg', 0) + K.r(x, y + L + i * u, L, u - 1, 'fg', 0);
      if (f) for (let i = 0; i < Math.round(v.c); i++) { const r = Math.floor(i / p.a), c = i % p.a; h += K.f(Math.min(1, f * 2), K.r(x + L + c * u, y + L + r * u, u - 1, u - 1, r < p.a ? 'ff' : 'fF', 0)); }
      return h + K.t(x - 12, y + L / 2 + 5, 'x', 's tm', 'end') + K.t(x - 12, y + L + p.a * u / 2 + 4, p.a, 's tm', 'end');
    },
    aviso: (v, p) => (v.c < p.a * p.a ? 'Queda un hueco en la esquina.' : 'Sobran cuadritos: se salen del cuadrado.'), bien: (v, p) => `x² + ${2 * p.a}x + ${p.a * p.a} = (x + ${p.a})².`,
  });
  XG.frases('equivalen-no');
})();
;
//#archivo js/games/validar-escena.js
// Ejercicios de «Validar Procedimientos» (Preicfes, icf-ma-argumenta; spec 2026-11-25-preicfes-estructura): si los datos alcanzan o sobran.
// Armazones en proposiciones-escena (renglones y frases).
(() => {
  XG.renglones('alcanza-o-no', { w: 104, x: 278 });   // cada renglón es un dato: con él, ¿alcanza o no alcanza?
  XG.frases('datos-que-sobran');                      // se tocan los datos que no hacen falta
  XG.frases('vale-o-no');                             // se tocan los procedimientos que sí valen
})();
;
//#archivo js/games/finanzas-escena.js
// Ejercicios de «Dinero y Créditos» (Preicfes, icf-ma-finanzas; spec 2026-11-25-preicfes-estructura): interés simple y compuesto, cuotas,
// IVA y descuentos. Armazones en figura-kit, conteo-escena y proposiciones-escena. La escena no dice el resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], R = x => Math.round(x * 100) / 100;
  // ------------------------------------------------------------------------------------------- interés simple y compuesto
  // Cuántos periodos de interés simple: cada uno agrega un bloque igual.  params { C, i (interés de cada periodo), meta, max, et }
  XG.figura('plazo-simple', {
    ini: () => ({ n: 0 }), alto: () => 170, ms: 900, pie: 'Mueve el plazo.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.et }],
    ok: (v, p) => p.C + p.i * v.n === p.meta, sol: p => ({ n: (p.meta - p.C) / p.i }), texto: p => `${(p.meta - p.C) / p.i} ${p.et}`,
    dib(v, K, p, f) { const w = 210 / p.max, n = Math.round(v.n); return K.r(20, 30, 80, 48, 'fa', 4) + K.t(60, 60, p.C, 'b') + Array.from({ length: n }, (_, i) => K.r(100 + i * w, 30, Math.max(2, w - 1), 48, 'fg', 2)).join('') + K.f(f, K.t(170, 102, `${p.C} + ${n} · ${p.i} = ${p.C + n * p.i}`, 'b')); },
    aviso: (v, p) => (p.C + p.i * v.n < p.meta ? 'Todavía no llega a la meta.' : 'Se pasó de la meta.'), bien: (v, p) => `${v.n} veces ${p.i} y lo que había: ${p.meta}.`,
  });
  // Primer periodo en que el compuesto alcanza la meta.  params { C, r (%), meta, max }
  const saldo = (p, n) => p.C * (1 + p.r / 100) ** n, primero = p => { let n = 0; while (saldo(p, n) < p.meta) n++; return n; };
  XG.figura('plazo-compuesto', {
    ini: () => ({ n: 0 }), alto: () => 220, ms: 1200, pie: 'Mueve los años.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'años' }],
    ok: (v, p) => v.n === primero(p), sol: p => ({ n: primero(p) }), texto: p => `${primero(p)} años`,
    dib(v, K, p, f) {
      const n = Math.round(v.n), hi = (p.meta + f * (Math.max(p.meta, saldo(p, n)) - p.meta)) * 1.08, w = Math.min(34, 280 / (n + 1)), y = x => 136 - 110 * x / hi; let h = K.l(20, 136, 320, 136, 'lm');
      for (let i = 0; i <= n; i++) { const a = 136 - y(i ? saldo(p, i) : p.C), q = i ? 4 + f * (a - 4) : a; h += K.r(30 + i * w, 136 - q, w - 5, q, i ? 'fg' : 'fa', 2); }
      return h + K.f(f, K.l(20, y(p.meta), 320, y(p.meta), 'la d') + K.t(316, y(p.meta) - 6, p.meta, 's ta', 'end') + K.t(170, 20, `${p.C} · ${R(1 + p.r / 100)}^${n} = ${R(saldo(p, n))}`.replace(/\^(\d+)/, (_, d) => [...d].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')), 'b')) + K.t(30 + w / 2, 152, 'hoy', 's tm');
    },
    aviso: (v, p) => (saldo(p, v.n) < p.meta ? 'Con esos años todavía no llega.' : 'Llega, pero había llegado antes.'), bien: (v, p) => `Ese es el primer año en que alcanza ${p.meta}.`,
  });
  XG.renglones('simple-o-compuesto', { w: 110, x: 274 });
  XG.renglones('tabla-ahorro', { w: 84, x: 266 });
  XG.renglones('traduce-tasa', { w: 76, x: 278 });
  XG.frases('da-el-saldo');
  XG.ascensor('sube-interes', 100, 2, neutro);

  // ---------------------------------------------------------------------------------------------- IVA, descuentos y cuotas
  // Precio antes del impuesto.  params { final, iva, min, max, paso }
  XG.figura('antes-del-iva', {
    ini: p => ({ x: p.min }), alto: () => 180, ms: 900, pie: 'Mueve el precio sin IVA.', manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, et: 'precio sin IVA' }],
    ok: (v, p) => Math.abs(v.x * (1 + p.iva / 100) - p.final) < 1e-6, sol: p => ({ x: R(p.final / (1 + p.iva / 100)) }), texto: p => `${R(p.final / (1 + p.iva / 100))}`,
    dib(v, K, p, f) { const u = 230 / (p.max * (1 + p.iva / 100)), w = v.x * u, t = w * p.iva / 100; return K.r(30, 24, w, 44, 'fa', 3) + K.t(30 + w / 2, 51, K.sig(v.x), 'b') + K.r(30 + w, 24, t, 44, 'ff', 3) + K.t(34 + w + t, 51, `+ ${p.iva} %`, 's tm', 'start') + K.f(f, K.t(170, 96, `${R(v.x)} + ${R(v.x * p.iva / 100)} = ${R(v.x * (1 + p.iva / 100))}`, 'b')); },
    aviso: (v, p) => (v.x * (1 + p.iva / 100) < p.final ? 'Con ese precio, el total queda por debajo.' : 'Con ese precio, el total se pasa.'), bien: (v, p) => `${v.x} por ${R(1 + p.iva / 100)} da ${p.final}.`,
  });
  // Un solo descuento que equivale a dos seguidos.  params { a, b, max }
  const unico = p => R(100 - (100 - p.a) * (100 - p.b) / 100);
  XG.figura('un-solo-descuento', {
    ini: () => ({ d: 0 }), alto: () => 210, ms: 1000, pie: 'Mueve el descuento único.', manijas: p => [{ k: 'd', min: 0, max: p.max, paso: 1, et: 'descuento único (%)' }],
    ok: (v, p) => v.d === unico(p), sol: p => ({ d: unico(p) }), texto: p => `${unico(p)} %`,
    dib(v, K, p, f) { const u = 2.4, x = 50, q1 = 100 - p.a, q2 = 100 - unico(p); return K.r(x, 20, 240, 36, 'fc', 3) + K.r(x, 20, (100 - v.d) * u, 36, 'fa', 3) + K.t(x, 14, 'uno solo', 's tm', 'start') + K.t(x, 78, `${p.a} % y después ${p.b} %`, 's tm', 'start') + K.r(x, 84, 240, 36, 'fc', 3) + K.f(f, K.r(x, 84, q1 * u, 36, 'ff', 3) + K.r(x, 84, q2 * u, 36, 'fg', 3) + K.t(x + q2 * u / 2, 107, `queda ${q2} %`, 's')); },
    aviso: (v, p) => (v.d === p.a + p.b ? 'El segundo descuento se hace sobre lo que quedó, no sobre el precio inicial.' : v.d < unico(p) ? 'Ese descuento deja pagando más que los dos.' : 'Ese descuento deja pagando menos que los dos.'), bien: (v, p) => `Queda el ${100 - v.d} %: ${R(1 - p.a / 100)} · ${R(1 - p.b / 100)}.`,
  });
  // Cuántas cuotas.  params { total, ini, cuota, max }
  XG.figura('cuotas-justas', {
    ini: () => ({ n: 0 }), alto: () => 170, ms: 900, pie: 'Mueve el número de cuotas.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'cuotas' }],
    ok: (v, p) => p.ini + v.n * p.cuota === p.total, sol: p => ({ n: (p.total - p.ini) / p.cuota }), texto: p => `${(p.total - p.ini) / p.cuota} cuotas`,
    dib(v, K, p, f) { const w = 220 / p.max, n = Math.round(v.n); return K.r(20, 30, 70, 48, 'ff', 4) + K.t(55, 60, p.ini, 'b') + Array.from({ length: n }, (_, i) => K.r(92 + i * w, 30, Math.max(2, w - 2), 48, 'fa', 2)).join('') + K.f(f, K.t(170, 102, `${p.ini} + ${n} · ${p.cuota} = ${p.ini + n * p.cuota}`, 'b')); },
    aviso: (v, p) => (p.ini + v.n * p.cuota < p.total ? 'Con esas cuotas falta por pagar.' : 'Con esas cuotas se paga de más.'), bien: (v, p) => `${p.ini} y ${v.n} de ${p.cuota} completan ${p.total}.`,
  });
  XG.renglones('recibo-pago', { w: 84, x: 266 });
  XG.renglones('cuota-partes', { w: 84, x: 266 });
  XG.frases('oferta-mejor');
  XG.ascensor('sube-cuota', 100, 2, neutro);
})();
;
//#archivo js/games/quimica-escena.js
// Ejercicios de «Reacciones y Cantidades» (Preicfes, icf-cn-reacciones; spec 2026-11-25-preicfes-estructura): átomos que se conservan,
// reactivo límite y pH. Armazones en figura-kit, conteo-escena y proposiciones-escena. La escena no cuenta mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'];
  // Balancear: un coeficiente por sustancia.  params { izq: [[fórmula, { átomo: n }]], der: […], sol: [coeficientes], max }
  const todas = p => [...p.izq, ...p.der], el = p => [...new Set(todas(p).flatMap(s => Object.keys(s[1])))];
  const cuenta = (v, p, lado, e) => todas(p).reduce((s, [, a], i) => s + ((i < p.izq.length) === (lado === 0) ? (a[e] || 0) * Math.round(v[`c${i}`]) : 0), 0);
  const cuadra = (v, p) => el(p).every(e => cuenta(v, p, 0, e) === cuenta(v, p, 1, e));
  const mcd = (a, b) => (b ? mcd(b, a % b) : a), comun = v => Object.values(v).reduce(mcd);
  XG.figura('balancea-atomos', {
    ini: p => Object.fromEntries(todas(p).map((_, i) => [`c${i}`, 1])), alto: p => 110 + todas(p).length * 44, ms: 1000, pie: 'Mueve cuántas moléculas hay de cada sustancia.',
    manijas: p => todas(p).map((s, i) => ({ k: `c${i}`, min: 1, max: p.max, paso: 1, et: s[0] })),
    ok: (v, p) => cuadra(v, p) && comun(v) === 1, sol: p => Object.fromEntries(p.sol.map((n, i) => [`c${i}`, n])), texto: p => `${p.izq.map((s, i) => (p.sol[i] > 1 ? p.sol[i] + ' ' : '') + s[0]).join(' + ')} → ${p.der.map((s, i) => { const n = p.sol[p.izq.length + i]; return (n > 1 ? n + ' ' : '') + s[0]; }).join(' + ')}`,
    dib(v, K, p, f) {
      const tx = (ss, o) => ss.map((s, i) => { const n = Math.round(v[`c${o + i}`]); return `${n > 1 ? n + ' ' : ''}${s[0]}`; }).join(' + '), E = el(p);
      return K.t(170, 24, `${tx(p.izq, 0)} → ${tx(p.der, p.izq.length)}`, 'b') + K.f(f, E.map((e, i) => { const a = cuenta(v, p, 0, e), b = cuenta(v, p, 1, e), x = 170 + (i - (E.length - 1) / 2) * 100; return K.r(x - 44, 36, 88, 30, a === b ? 'fa' : 'ff', 6) + K.t(x, 56, `${e}: ${a} y ${b}`, 's'); }).join(''));
    },
    aviso(v, p) { const e = el(p).find(x => cuenta(v, p, 0, x) !== cuenta(v, p, 1, x)); return e ? `No cuadra ${e}: hay ${cuenta(v, p, 0, e)} antes y ${cuenta(v, p, 1, e)} después.` : 'Cuadra, pero se puede simplificar.'; }, bien: () => 'Hay los mismos átomos antes y después.',
  });
  // Reactivo límite: cuántos conjuntos se arman.  params { hay: [[nombre, cantidad, pide]], que, max }
  const sale = p => Math.min(...p.hay.map(([, n, k]) => Math.floor(n / k)));
  XG.figura('paquetes-limite', {
    ini: () => ({ n: 0 }), alto: p => 96 + p.hay.length * 42, ms: 1000, pie: 'Mueve cuántos se forman.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.que }],
    ok: (v, p) => v.n === sale(p), sol: p => ({ n: sale(p) }), texto: p => `${sale(p)} ${p.que}`,
    dib(v, K, p, f) { return p.hay.map(([t, n, k], j) => { const u = Math.min(16, 230 / n), y = 26 + j * 42, usa = Math.round(v.n) * k * f; return K.t(14, y - 8, `${t} (${k} por cada uno)`, 's tm', 'start') + Array.from({ length: n }, (_, i) => K.c(22 + i * u, y + 8, u * 0.38, i < usa ? 'ff' : 'fa')).join('') + K.f(f, K.t(326, y + 13, n - Math.round(v.n) * k < 0 ? 'falta' : `sobran ${n - Math.round(v.n) * k}`, 's tm', 'end')); }).join(''); },
    aviso(v, p) { const r = p.hay.find(([, n, k]) => v.n * k > n); return r ? `No alcanza ${r[0]}.` : 'Alcanza, pero todavía se puede formar otro.'; }, bien(v, p) { const r = p.hay.find(([, n, k]) => Math.floor(n / k) === v.n); return `Se acaba primero ${r[0]}.`; },
  });
  // Escala de pH.  params { base, k (pasos con signo: negativo, más ácida), et }
  XG.figura('nivel-ph', {
    ini: p => ({ h: p.base }), alto: () => 180, ms: 900, pie: 'Mueve la muestra B.', manijas: () => [{ k: 'h', min: 0, max: 14, paso: 1, et: 'pH de B' }],
    ok: (v, p) => v.h === p.base + p.k, sol: p => ({ h: p.base + p.k }), texto: p => `pH ${p.base + p.k}`,
    dib(v, K, p, f) { const x = q => 30 + q * 20, h = v.h; return Array.from({ length: 15 }, (_, i) => K.r(x(i) - 9, 50, 18, 26, i < 7 ? 'ff' : i > 7 ? 'fg' : 'fc', 2) + K.t(x(i), 68, i, 's')).join('') + K.t(x(p.base), 24, 'A', 'b ta') + K.l(x(p.base), 30, x(p.base), 48, 'la') + K.c(x(h), 90, 6, 'fF') + K.f(f, K.t(170, 118, `${Math.abs(h - p.base)} pasos: ${h === p.base ? 'igual' : `10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.min(9, Math.abs(Math.round(h - p.base)))]} veces más ${h < p.base ? 'ácida' : 'básica'}`}`, 'b')); },
    aviso: (v, p) => (Math.sign(v.h - p.base) !== Math.sign(p.k) ? 'Ese lado es el contrario: mira hacia dónde es más ácido.' : 'El lado es ese; cada paso de pH es por 10.'), bien: (v, p) => `${Math.abs(p.k)} pasos de pH: por 10 en cada paso.`,
  });
  XG.frases('conserva-atomos');
  XG.renglones('masa-cerrada', { w: 84, x: 270 });
  XG.renglones('relacion-moles', { w: 64, x: 280 });
  XG.ascensor('sube-moles', 100, 2, neutro);
})();
;
//#archivo js/games/curvas-escena.js
// Ejercicios de «Funciones que Curvan» (Preicfes, icf-ma-curvas; spec 2026-11-25-preicfes-estructura): parábolas, exponenciales, ondas,
// dominio y rango. Armazones en figura-kit, conteo-escena y proposiciones-escena. La curva aparece al comprobar.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], R = x => Math.round(x * 100) / 100;
  // Plano de [x0, x1] por [y0, y1] en un cuadro de 300 por alto.
  const plano = ([x0, x1, y0, y1], alto = 130) => { const X = x => 24 + (x - x0) / (x1 - x0) * 296, Y = y => 10 + (y1 - y) / (y1 - y0) * alto; return { X, Y, ejes: K => K.l(24, Y(0), 320, Y(0), 'lm') + K.l(X(0), 10, X(0), 10 + alto, 'lm'), curva: (K, f, cls = 'la gr', a = x0, b = x1) => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Math.max(4, Math.min(16 + alto, Y(f(x))))]; }), cls) }; };
  // ------------------------------------------------------------------------------------------------------ cuadráticas
  // El eje de una parábola que sale y vuelve al suelo.  params { r1, r2, h, max, et }
  XG.figura('vertice-parabola', {
    ini: () => ({ x: 0 }), alto: () => 222, ms: 1000, pie: 'Mueve el punto de mayor altura.', manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: p.et }],
    ok: (v, p) => v.x === (p.r1 + p.r2) / 2, sol: p => ({ x: (p.r1 + p.r2) / 2 }), texto: p => `${(p.r1 + p.r2) / 2}`,
    dib(v, K, p, f) { const g = plano([0, p.max, 0, p.h * 1.15]), m = (p.r1 + p.r2) / 2, d = (p.r2 - p.r1) / 2; return g.ejes(K) + K.c(g.X(p.r1), g.Y(0), 5, 'fa') + K.c(g.X(p.r2), g.Y(0), 5, 'fa') + K.t(g.X(p.r1), g.Y(0) + 16, p.r1 || '', 's') + K.t(g.X(p.r2), g.Y(0) + 16, p.r2, 's') + K.l(g.X(v.x), 12, g.X(v.x), g.Y(0), 'lg d') + K.f(f, g.curva(K, x => p.h * (1 - ((x - m) / d) ** 2), 'la gr', p.r1, p.r2)); },
    aviso: (v, p) => (v.x < (p.r1 + p.r2) / 2 ? 'Ahí todavía va subiendo.' : 'Ahí ya va bajando.'), bien: (v, p) => `A mitad de camino entre ${p.r1} y ${p.r2}.`,
  });
  // Corral con una cantidad fija de cerca: lado que da la mayor área.  params { total, muro (bool) }
  const otro = (p, x) => (p.muro ? p.total - 2 * x : p.total / 2 - x), mejor = p => p.total / 4;
  XG.figura('ancho-maximo', {
    ini: () => ({ x: 1 }), alto: () => 204, ms: 1000, pie: 'Mueve el lado.', manijas: p => [{ k: 'x', min: 1, max: p.total / 2 - 1, paso: 1, et: 'lado (m)' }],
    ok: (v, p) => v.x === mejor(p), sol: p => ({ x: mejor(p) }), texto: p => `${mejor(p)} m`,
    dib(v, K, p, f) { const u = Math.min(250 / (p.muro ? p.total : p.total / 2), 108 / (p.total / 2)), w = otro(p, v.x) * u, h = v.x * u, x = 170 - w / 2; return (p.muro ? K.r(30, 14, 280, 8, 'fk', 0) : '') + K.r(x, 24, w, h, 'fa', 0) + K.t(x - 8, 28 + h / 2, R(v.x), 's tm', 'end') + K.f(f, K.t(170, 30 + h / 2, `${R(v.x)} · ${R(otro(p, v.x))} = ${R(v.x * otro(p, v.x))}`, 'b')); },
    aviso: (v, p) => `Con ese lado el área no es la mayor: prueba con uno ${v.x < mejor(p) ? 'más grande' : 'más pequeño'}.`, bien: (v, p) => `${v.x} por ${otro(p, v.x)}: ${v.x * otro(p, v.x)}.`,
  });
  // Dos ceros de x² + bx + c.  params { b, c, r: [menor, mayor], lo, hi, eq }
  XG.figura('raices-parabola', {
    ini: p => ({ a: p.lo, b: p.hi }), alto: () => 232, ms: 1000, pie: 'Mueve los dos cortes.', manijas: p => [{ k: 'a', min: p.lo, max: p.hi, paso: 1, et: 'corte menor' }, { k: 'b', min: p.lo, max: p.hi, paso: 1, et: 'corte mayor' }],
    ok: (v, p) => v.a === p.r[0] && v.b === p.r[1], sol: p => ({ a: p.r[0], b: p.r[1] }), texto: p => p.r.join(' y '),
    dib(v, K, p, f) { const y0 = (p.c - p.b * p.b / 4), g = plano([p.lo - 1, p.hi + 1, Math.min(-2, y0 * 1.2), Math.max(6, -y0)], 104); return g.ejes(K) + K.c(g.X(v.a), g.Y(0), 6, 'fF') + K.c(g.X(v.b), g.Y(0), 6, 'fg') + K.f(f, g.curva(K, x => x * x + p.b * x + p.c)); },
    aviso(v, p) { const g = x => x * x + p.b * x + p.c, m = [v.a, v.b].find(x => g(x) !== 0); return m != null ? `En ${m} la expresión vale ${g(m)}, no 0.` : 'Falta el otro corte, o están cambiados.'; }, bien: (v, p) => `En ${p.r[0]} y en ${p.r[1]} vale 0.`,
  });
  XG.renglones('lee-parabola', { w: 72, x: 280 });
  XG.renglones('abre-arriba', { w: 110, x: 272 });
  XG.frases('punto-en-curva');
  XG.ascensor('sube-parabola', 100, 2, neutro);
  // ----------------------------------------------------------------------------------------- exponenciales y logaritmos
  // Cuántas veces se duplica (o se parte).  params { C, k, meta, max, et }
  XG.figura('veces-factor', {
    ini: () => ({ n: 0 }), alto: () => 160, ms: 1000, pie: 'Mueve cuántas veces.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.et }],
    ok: (v, p) => Math.abs(p.C * p.k ** v.n - p.meta) < 1e-9, sol: p => ({ n: Math.round(Math.log(p.meta / p.C) / Math.log(p.k)) }), texto: p => `${Math.round(Math.log(p.meta / p.C) / Math.log(p.k))}`,
    dib(v, K, p, f) { const n = Math.round(v.n), w = Math.min(44, 290 / (n + 1)); return Array.from({ length: n + 1 }, (_, i) => K.c(30 + i * w, 44, i ? 5 : 9, i ? 'fg' : 'fa') + (i ? K.l(30 + (i - 1) * w + 8, 44, 30 + i * w - 8, 44, 'lm') : '')).join('') + K.t(30, 24, p.C, 's') + K.f(f, K.t(170, 88, `${p.C} → ${R(p.C * p.k ** n)}`, 'b')); },
    aviso: (v, p) => `Con ese número llega a ${R(p.C * p.k ** v.n)}.`, bien: (v, p) => `${v.n} veces por ${R(p.k)}: ${R(p.meta)}.`,
  });
  XG.renglones('tabla-exponencial', { w: 72, x: 280 });
  XG.renglones('crece-como', { w: 112, x: 272 });
  XG.renglones('log-es', { w: 60, x: 284 });
  XG.renglones('sube-o-baja-base', { w: 100, x: 276 });
  XG.frases('igual-potencia');
  XG.ascensor('sube-logaritmo', 40, 1, neutro);
  // ----------------------------------------------------------------------------------------------------------- periódicas
  // Centro y amplitud de una onda que va de mín a máx.  params { min, max, hi }
  XG.figura('amplitud-onda', {
    ini: () => ({ m: 0, a: 0 }), alto: () => 236, ms: 1100, pie: 'Mueve la línea media y la amplitud.', manijas: p => [{ k: 'm', min: 0, max: p.hi, paso: 1, et: 'línea media' }, { k: 'a', min: 0, max: p.hi / 2, paso: 1, et: 'amplitud' }],
    ok: (v, p) => v.m === (p.max + p.min) / 2 && v.a === (p.max - p.min) / 2, sol: p => ({ m: (p.max + p.min) / 2, a: (p.max - p.min) / 2 }), texto: p => `media ${(p.max + p.min) / 2}, amplitud ${(p.max - p.min) / 2}`,
    dib(v, K, p, f) { const g = plano([0, 10, 0, p.hi], 108); return g.ejes(K) + K.l(24, g.Y(p.max), 320, g.Y(p.max), 'lm') + K.l(24, g.Y(p.min), 320, g.Y(p.min), 'lm') + K.t(330, g.Y(p.max) + 4, p.max, 's tm') + K.t(330, g.Y(p.min) + 4, p.min, 's tm') + K.l(24, g.Y(v.m), 320, g.Y(v.m), 'lg d') + K.f(f, g.curva(K, x => v.m + v.a * Math.sin(x * Math.PI / 2.5))); },
    aviso: (v, p) => (v.m !== (p.max + p.min) / 2 ? 'La línea media no queda a igual distancia del máximo y del mínimo.' : 'La amplitud va de la línea media al máximo.'), bien: (v, p) => `De ${p.min} a ${p.max}: media ${v.m} y amplitud ${v.a}.`,
  });
  // Periodo: cuánto tarda una vuelta.  params { n, total, max, u }
  XG.figura('periodo-onda', {
    ini: () => ({ t: 1 }), alto: () => 196, ms: 1100, pie: 'Mueve lo que dura una vuelta.', manijas: p => [{ k: 't', min: 1, max: p.max, paso: 1, et: `periodo (${p.u})` }],
    ok: (v, p) => v.t * p.n === p.total, sol: p => ({ t: p.total / p.n }), texto: p => `${p.total / p.n} ${p.u}`,
    dib(v, K, p, f) { const g = plano([0, p.total, -1.3, 1.3], 100); return K.l(24, g.Y(0), 320, g.Y(0), 'lm') + g.curva(K, x => Math.sin(2 * Math.PI * x * p.n / p.total) * (0.001 + f), 'la gr', 0, p.total) + K.f(f, K.r(24, g.Y(1.2), g.X(Math.min(p.total, v.t)) - 24, g.Y(-1.2) - g.Y(1.2), 'ff', 0)) + K.t(320, 124, `${p.total} ${p.u}`, 's tm', 'end'); },
    aviso: (v, p) => (v.t * p.n < p.total ? `${p.n} vueltas de ${v.t} no completan ${p.total}.` : `${p.n} vueltas de ${v.t} se pasan de ${p.total}.`), bien: (v, p) => `${p.n} vueltas de ${v.t}: ${p.total}.`,
  });
  XG.renglones('lee-onda', { w: 72, x: 280 });
  XG.renglones('en-que-momento', { w: 72, x: 280 });
  // Altura de una cabina en una rueda: ángulo desde la horizontal de la derecha.  params { r, c (altura del centro), y, g, max }
  XG.figura('altura-rueda', {
    ini: () => ({ g: 0 }), alto: () => 232, ms: 1000, pie: 'Gira la cabina.', manijas: p => [{ k: 'g', min: 0, max: p.max, paso: 15, et: 'ángulo (°)' }],
    ok: (v, p) => v.g === p.g, sol: p => ({ g: p.g }), texto: p => `${p.g}°`,
    dib(v, K, p, f) { const u = 62 / p.r, cx = 150, cy = 92, [x, y] = K.at(cx, cy, 62, v.g); return K.arc(cx, cy, 62, 0, 360, 'lm') + K.l(cx - 80, cy, cx + 80, cy, 'lm d') + K.l(cx, cy, x, y, 'la') + K.c(x, y, 8, 'fF') + K.l(40, cy + p.c * u, 300, cy + p.c * u, 'lm') + K.t(334, cy - 8, `centro a ${p.c} m`, 's tm', 'end') + K.f(f, K.l(x, y, x, cy + p.c * u, 'lg d') + K.t(x + 10, cy + 30, `${R(p.c + p.r * Math.sin(v.g * Math.PI / 180))} m`, 'b', 'start')); },
    aviso(v, p) { const h = R(p.c + p.r * Math.sin(v.g * Math.PI / 180)); return Math.abs(h - p.y) < 0.01 ? 'La altura es esa, pero no es la primera vez que pasa.' : `Ahí está a ${h} m.`; }, bien: (v, p) => `${p.c} del centro y ${R(p.y - p.c)} por el giro: ${p.y} m.`,
  });
  XG.frases('es-periodica');
  XG.ascensor('sube-onda', 60, 1, neutro);
  // ------------------------------------------------------------------------------------------------ dominio, rango y cortes
  // Rango leído en la gráfica.  params { f, dom: [a, b], win, lo, hi }
  XG.figura('rango-ventana', {
    ini: p => ({ a: p.win[2], b: p.win[3] }), alto: () => 236, ms: 1000, pie: 'Mueve el piso y el techo.', manijas: p => [{ k: 'a', min: p.win[2], max: p.win[3], paso: 1, et: 'valor menor' }, { k: 'b', min: p.win[2], max: p.win[3], paso: 1, et: 'valor mayor' }],
    ok: (v, p) => v.a === p.lo && v.b === p.hi, sol: p => ({ a: p.lo, b: p.hi }), texto: p => `de ${p.lo} a ${p.hi}`,
    dib(v, K, p, f) { const g = plano(p.win, 110), [a, b] = p.dom; let h = g.ejes(K) + g.curva(K, p.f, 'la gr', a, b) + K.c(g.X(a), g.Y(p.f(a)), 5, 'fa') + K.c(g.X(b), g.Y(p.f(b)), 5, 'fa'); for (let y = p.win[2]; y <= p.win[3]; y++) h += K.l(g.X(0) - 3, g.Y(y), g.X(0) + 3, g.Y(y), 'lm') + (y % 2 === 0 && y ? K.t(g.X(0) - 7, g.Y(y) + 4, y, 's tm', 'end') : ''); return h + K.f(f, K.l(24, g.Y(v.a), 320, g.Y(v.a), 'lg d') + K.l(24, g.Y(v.b), 320, g.Y(v.b), 'lg d')); },
    aviso: (v, p) => (v.a > p.lo || v.b < p.hi ? 'Parte de la curva queda por fuera.' : 'Hay alturas a las que la curva no llega.'), bien: (v, p) => `La curva va de ${p.lo} a ${p.hi}.`,
  });
  // Cortes de una recta ax + by = c con los ejes.  params { a, b, c, max }
  XG.figura('corte-ejes', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 232, ms: 1000, pie: 'Mueve los dos cortes.', manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'corte con el eje x' }, { k: 'y', min: 0, max: p.max, paso: 1, et: 'corte con el eje y' }],
    ok: (v, p) => v.x * p.a === p.c && v.y * p.b === p.c, sol: p => ({ x: p.c / p.a, y: p.c / p.b }), texto: p => `(${p.c / p.a}, 0) y (0, ${p.c / p.b})`,
    dib(v, K, p, f) { const g = plano([-1, p.max + 1, -1, p.max + 1], 108); return g.ejes(K) + K.c(g.X(v.x), g.Y(0), 6, 'fF') + K.c(g.X(0), g.Y(v.y), 6, 'fg') + K.f(f, K.l(g.X(v.x), g.Y(0), g.X(0), g.Y(v.y), 'la gr')); },
    aviso: (v, p) => (v.x * p.a !== p.c ? `Con y = 0 y x = ${v.x} no da ${p.c}.` : `Con x = 0 y y = ${v.y} no da ${p.c}.`), bien: (v, p) => `(${v.x}, 0) y (0, ${v.y}).`,
  });
  XG.frases('dominio-valores');
  XG.frases('es-funcion');
  XG.renglones('lee-cortes', { w: 72, x: 280 });
  XG.renglones('contexto-dominio', { w: 120, x: 268 });
  XG.ascensor('sube-funcion', 60, 1, neutro);
})();
;
//#archivo js/games/ondas-escena.js
// Ejercicios de «Ondas, Luz y Sonido» (Preicfes, icf-cn-ondas; spec 2026-11-25-preicfes-estructura). Armazones en figura-kit, conteo-escena y
// proposiciones-escena. La escena no dice el resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100;
  const onda = (K, y, A, n, cls = 'la gr', x0 = 24, x1 = 316) => K.pl(Array.from({ length: 121 }, (_, i) => [x0 + (x1 - x0) * i / 120, y - A * Math.sin(2 * Math.PI * n * i / 120)]), cls);
  // Longitud de onda para una rapidez y una frecuencia.  params { v, f, max, u }
  XG.figura('largo-onda', {
    ini: () => ({ l: 1 }), alto: () => 176, ms: 1000, pie: 'Mueve la longitud de onda.', manijas: p => [{ k: 'l', min: 1, max: p.max, paso: 1, et: `longitud de onda (${p.u})` }],
    ok: (v, p) => v.l * p.f === p.v, sol: p => ({ l: p.v / p.f }), texto: p => `${p.v / p.f} ${p.u}`,
    dib(v, K, p, f) { return K.l(24, 60, 316, 60, 'lm') + onda(K, 60, 26, p.max / v.l) + K.f(f, K.t(170, 118, `${N(v.l)} · ${p.f} = ${N(v.l * p.f)} ${p.u}/s`, 'b')); },
    aviso: (v, p) => (v.l * p.f < p.v ? 'Con esa longitud viajaría más despacio.' : 'Con esa longitud viajaría más rápido.'), bien: (v, p) => `${v.l} por ${p.f}: ${p.v}.`,
  });
  // Frecuencia: vibraciones en cierto tiempo.  params { n, t, max }
  XG.figura('cuenta-vibraciones', {
    ini: () => ({ f: 0 }), alto: () => 176, ms: 1000, pie: 'Mueve la frecuencia.', manijas: p => [{ k: 'f', min: 0, max: p.max, paso: 1, et: 'frecuencia (Hz)' }],
    ok: (v, p) => v.f * p.t === p.n, sol: p => ({ f: p.n / p.t }), texto: p => `${p.n / p.t} Hz`,
    dib(v, K, p, f) { const q = Array.from({ length: p.t + 1 }, (_, i) => 24 + 292 * i / p.t); return onda(K, 56, 24, p.n) + K.t(316, 100, `${p.t} s`, 's tm', 'end') + K.f(f, q.map(x => K.l(x, 24, x, 88, 'lg d')).join('')); },
    aviso: (v, p) => `Con ${v.f} por segundo, en ${p.t} s habría ${v.f * p.t}.`, bien: (v, p) => `${p.n} en ${p.t} s: ${v.f} cada segundo.`,
  });
  // Espejo: ángulo de salida medido desde la normal.  params { g }
  XG.figura('refleja-angulo', {
    ini: () => ({ a: 0 }), alto: () => 206, ms: 1000, pie: 'Mueve el rayo que sale.', manijas: () => [{ k: 'a', min: 0, max: 80, paso: 5, et: 'ángulo desde la normal (°)' }],
    ok: (v, p) => v.a === p.g, sol: p => ({ a: p.g }), texto: p => `${p.g}°`,
    dib(v, K, p, f) { const c = [170, 130], a = K.at(...c, 104, 90 + p.g), b = K.at(...c, 104, 90 - v.a); return K.l(40, 130, 300, 130, 'gr') + K.l(170, 20, 170, 130, 'lm d') + K.l(...a, ...c, 'la gr') + K.l(...c, ...b, 'lg gr') + K.t(46, 22, `${p.con ? `con el espejo: ${90 - p.g}°` : `con la normal: ${p.g}°`}`, 's tm', 'start') + K.f(f, K.arc(...c, 40, 90, 90 + p.g, 'la') + K.arc(...c, 40, 90 - p.g, 90, 'lo')); },
    aviso: (v, p) => (p.con && v.a === 90 - p.g ? 'Ese es el ángulo con el espejo: se mide desde la normal.' : v.a < p.g ? 'Sale demasiado pegado a la normal.' : 'Sale demasiado inclinado.'), bien: (v, p) => `Llega a ${p.g}° de la normal y sale a ${p.g}°.`,
  });
  // Eco.  params { v (m/s), t (s), max, paso }
  XG.figura('eco-distancia', {
    ini: () => ({ d: 0 }), alto: () => 180, ms: 1100, pie: 'Mueve la distancia a la pared.', manijas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, et: 'distancia (m)' }],
    ok: (v, p) => 2 * v.d === p.v * p.t, sol: p => ({ d: p.v * p.t / 2 }), texto: p => `${p.v * p.t / 2} m`,
    dib(v, K, p, f) { const x = 40 + 250 * v.d / p.max; return K.c(30, 64, 10, 'fa') + K.r(x + 4, 24, 12, 80, 'fk', 2) + K.l(42, 56, x, 56, 'la') + K.l(42, 74, x, 74, 'lg') + K.t(60, 46, 'ida', 's ta', 'start') + K.t(60, 92, 'vuelta', 's tg', 'start') + K.f(f, K.t(170, 122, `2 · ${N(v.d)} = ${N(2 * v.d)} m`, 'b')); },
    aviso: (v, p) => (v.d === p.v * p.t ? 'Eso es lo que recorrió en ida y vuelta.' : 2 * v.d < p.v * p.t ? 'El eco volvería antes.' : 'El eco tardaría más.'), bien: (v, p) => `Ida y vuelta: ${p.v * p.t} m.`,
  });
  XG.renglones('se-acerca-normal', { w: 118, x: 268 });
  XG.renglones('tono-o-volumen', { w: 96, x: 278 });
  XG.ascensor('sube-rapidez', 100, 2, neutro);
})();
;
//#archivo js/games/medir-escena.js
// Preicfes · Ciencias · mundo base «Medir y Leer Datos» (spec 2026-11-30-preicfes-cn-medir): instrumentos de medida y gráficas de
// dos ejes sobre XG.figura. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
// Va después de conteo-escena.js, proposiciones-escena.js y espacio-escena.js (usa sus armazones).
//   regla-mide       params { a, b, max, et }            v { l }  largo en cm (a y b en mm, el objeto va de a a b)
//   probeta-desplaza params { antes, despues, max, paso } v { v }  volumen de la piedra en mL
//   llena-probeta    params { meta, max, paso, pide }     v { v }  mL que se llenan
//   balanza-masa     params { pesas: [g…], max, paso }    v { g }  masa del objeto en gramos
//   peso-planeta     params { m, g, lugar, max, paso }    v { w }  peso en newtons (m en kg)
//   pon-dato         params { xm, ym, sx, sy, ex, ey, x, y, otros } v { x, y }  el punto del dato
//   caida-cuadrado   params { k, t, max, paso }           v { d }  distancia caída: k · t²
(() => {
  const N = x => String(Math.round(x * 100) / 100);
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------------ la regla
  const RX = (mm, p) => 30 + mm / p.max * 280;
  XG.figura('regla-mide', {
    ini: () => ({ l: 0 }),
    manijas: p => [{ k: 'l', min: 0, max: p.max / 10, paso: 0.1, et: 'largo (cm)' }],
    ok: (v, p) => R(v.l * 10) === p.b - p.a, sol: p => ({ l: (p.b - p.a) / 10 }),
    texto: p => `$${N(p.b / 10)} - ${N(p.a / 10)} = ${N((p.b - p.a) / 10)}$ cm`,
    alto: () => 200, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const y = 96;
      let h = K.r(RX(p.a, p), 30, RX(p.b, p) - RX(p.a, p), 22, 'fa', 6) + K.t((RX(p.a, p) + RX(p.b, p)) / 2, 22, p.et, 's ta');
      h += K.l(RX(p.a, p), 52, RX(p.a, p), y, 'lm d') + K.l(RX(p.b, p), 52, RX(p.b, p), y, 'lm d');
      h += K.r(22, y, 296, 46, 'fc', 4);
      for (let mm = 0; mm <= p.max; mm++) {
        const big = mm % 10 === 0, med = mm % 5 === 0;
        h += K.l(RX(mm, p), y, RX(mm, p), y + (big ? 18 : med ? 13 : 8), big ? 'la' : 'lm');
        if (big) h += K.t(RX(mm, p), y + 34, mm / 10, 's');
      }
      h += K.t(170, y + 62, 'cm', 's tm');
      if (f > 0) {
        const x2 = RX(p.a + R(v.l * 10) * Math.min(1, f), p), ok = R(v.l * 10) === p.b - p.a;
        h += K.l(RX(p.a, p), 70, x2, 70, `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t((RX(p.a, p) + x2) / 2, 66, `${N(v.l)} cm`, `s ${ok ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `$${N(v.l)}$ cm`,
    aviso: (v, p) => (R(v.l * 10) === p.b && p.a ? 'Esa es la marca donde termina: el objeto no empieza en el cero.' : R(v.l * 10) > p.b - p.a ? 'Quedó más largo que el objeto.' : 'Quedó más corto que el objeto.'),
    bien: (v, p) => `Mide ${N((p.b - p.a) / 10)} cm.`,
  });

  // ------------------------------------------------------------------------------------------------------ la probeta
  // Una probeta: marcas cada (max/10); nivel en mL; piedra opcional dentro.
  const probeta = (K, x, mL, p, cls, rotulo, piedra) => {
    const Y = v => 188 - v / p.max * 150;
    let h = K.r(x - 26, 36, 52, 154, 'fc', 6) + K.r(x - 24, Y(mL), 48, 188 - Y(mL), cls, 3);
    for (let i = 1; i <= 10; i++) h += K.l(x - 26, Y(p.max * i / 10), x - (i % 5 ? 18 : 12), Y(p.max * i / 10), 'lm');
    for (const i of [5, 10]) h += K.t(x - 30, Y(p.max * i / 10) + 4, mil(p.max * i / 10), 's tm', 'end');
    if (piedra) h += K.c(x, 176, 11, 'fF');
    return h + K.t(x, 206, rotulo, 's tm');
  };
  XG.figura('probeta-desplaza', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'volumen de la piedra (mL)' }],
    ok: (v, p) => v.v === p.despues - p.antes, sol: p => ({ v: p.despues - p.antes }),
    texto: p => `$${p.despues} - ${p.antes} = ${p.despues - p.antes}$ mL`,
    alto: () => 240, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = probeta(K, 92, p.antes, p, 'fa', 'antes') + probeta(K, 248, p.despues, p, 'fa', 'con la piedra', true);
      h += K.t(92, Y(p.antes) - 6, `${p.antes} mL`, 's ta') + K.t(248, Y(p.despues) - 6, `${p.despues} mL`, 's ta');
      if (f > 0) {
        const alto = Math.min(1, f) * v.v, ok = v.v === p.despues - p.antes;
        h += K.l(290, Y(p.antes), 290, Y(p.antes + alto), `${ok && f >= 1 ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(296, Y(p.antes + v.v / 2) + 4, `${v.v}`, `s ${ok ? 'to' : 'tg'}`, 'start');
      }
      return h;
    },
    lee: v => `$${v.v}$ mL`,
    aviso: (v, p) => (v.v === p.despues ? 'Ese es el nivel con la piedra: falta quitar el agua que ya había.' : v.v > p.despues - p.antes ? 'La piedra subió menos que eso.' : 'La piedra hizo subir más el agua.'),
    bien: (v, p) => `La piedra ocupa ${v.v} mL.`,
  });
  XG.figura('llena-probeta', {
    ini: () => ({ v: 0 }),
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'mililitros' }],
    ok: (v, p) => v.v === p.meta, sol: p => ({ v: p.meta }),
    texto: p => `${p.pide} son $${mil(p.meta)}$ mL`,
    alto: () => 240, ms: 1400, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const Y = q => 188 - q / p.max * 150;
      let h = K.r(100, 8, 140, 22, 'fc', 8) + K.t(170, 24, `Pide: ${p.pide}`, 's ta') + probeta(K, 170, v.v, p, 'fa', `${mil(v.v)} mL`);
      if (f >= 1) h += K.l(140, Y(p.meta), 200, Y(p.meta), `${v.v === p.meta ? 'lo' : 'lg'} d gr`) + K.t(208, Y(p.meta) + 4, 'la raya buena', 's tm', 'start');
      return h;
    },
    lee: v => `$${mil(v.v)}$ mL`,
    aviso: (v, p) => (v.v > p.meta ? 'Pasaste la cantidad pedida: revisa cuántos mililitros tiene un litro.' : 'Falta líquido: revisa cuántos mililitros tiene un litro.'),
    bien: (v, p) => `${p.pide}: ${mil(v.v)} mL.`,
  });

  // ------------------------------------------------------------------------------------------------------ la balanza
  XG.figura('balanza-masa', {
    ini: () => ({ g: 0 }),
    manijas: p => [{ k: 'g', min: 0, max: p.max, paso: p.paso, et: 'masa del objeto (g)' }],
    ok: (v, p) => v.g === p.pesas.reduce((a, b) => a + b, 0), sol: p => ({ g: p.pesas.reduce((a, b) => a + b, 0) }),
    texto: p => `$${p.pesas.join(' + ')} = ${mil(p.pesas.reduce((a, b) => a + b, 0))}$ g`,
    alto: () => 206, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      // Mientras se responde, la balanza está derecha. Al comprobar, a la izquierda va la masa dicha: el lado pesado baja.
      const total = p.pesas.reduce((a, b) => a + b, 0), g = f >= 1 ? (v.g === total ? 0 : v.g < total ? -12 : 12) : 0, yl = 112 + g, yr = 112 - g;
      let h = K.p([[150, 188], [190, 188], [170, 130]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(24, yl - 46, 72, 44, 'fa', 8) + K.t(60, yl - 19, '?', 'B') + K.t(60, yl - 52, 'objeto', 's tm');
      const w = Math.min(34, 110 / p.pesas.length);
      p.pesas.forEach((m, i) => { const x = 252 - p.pesas.length * w / 2 + i * w; h += K.r(x + 1, yr - 24 - (i % 2) * 28, w - 2, 22, 'fg', 4) + K.t(x + w / 2, yr - 8 - (i % 2) * 28, m, 's'); });
      if (f >= 1) h += K.t(170, 204, v.g === total ? 'quedó derecha' : 'se inclinó', `s ${v.g === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${mil(v.g)}$ g`,
    aviso: (v, p) => (v.g > p.pesas.reduce((a, b) => a + b, 0) ? 'Ese objeto tendría más masa que las pesas: la balanza bajaría de su lado.' : 'Faltan gramos: suma todas las pesas.'),
    bien: v => `El objeto tiene ${mil(v.g)} g.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dinamómetro
  XG.figura('peso-planeta', {
    ini: () => ({ w: 0 }),
    manijas: p => [{ k: 'w', min: 0, max: p.max, paso: p.paso, et: 'peso (newtons)' }],
    ok: (v, p) => Math.abs(v.w - p.m * p.g) < 1e-6, sol: p => ({ w: R(p.m * p.g * 100) / 100 }),
    texto: p => `$P = m \\cdot g = ${p.m} \\cdot ${p.g} = ${N(p.m * p.g)}$ N`,
    alto: () => 220, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const total = p.m * p.g, y = 60 + (f >= 1 ? Math.min(70, 70 * v.w / p.max) : 40) * 1;
      let h = K.r(10, 8, 320, 30, 'fc', 8) + K.t(170, 28, `${p.lugar}: g = ${p.g} N por cada kg`, 's ta') + K.l(110, 44, 230, 44, 'la gr') + K.l(170, 44, 170, 56, 'lm');
      let zig = []; for (let i = 0; i <= 10; i++) zig.push([170 + (i % 2 ? 12 : -12), 56 + (y - 56) * i / 10]);
      h += K.pl(zig, 'lm') + K.r(130, y, 80, 46, 'fa', 8) + K.t(170, y + 28, `${p.m} kg`, 'b');
      if (f >= 1) h += K.t(170, 214, v.w === total ? `el resorte marca ${N(total)} N` : 'el resorte marca otra cosa', `s ${v.w === total ? 'to' : 'tg'}`);
      return h;
    },
    lee: v => `$${N(v.w)}$ N`,
    aviso: (v, p) => (v.w === p.m ? 'Esa es la masa en kilogramos: el peso es la masa multiplicada por g.' : v.w > p.m * p.g ? 'Quedó más peso del que corresponde.' : 'Quedó menos peso del que corresponde.'),
    bien: (v, p) => `${p.m} kg pesan ${N(v.w)} N allí.`,
  });

  // ------------------------------------------------------------------------------------------------------ el dato en el plano
  const PX = (x, p) => 52 + x / p.xm * 262, PY = (y, p) => 172 - y / p.ym * 142;
  XG.figura('pon-dato', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1200, pie: 'Arrastra el punto.',
    manijas: p => [{ k: ['x', 'y'], min: [0, 0], max: [p.xm, p.ym], paso: [p.sx, p.sy], r: 10, en: v => [PX(v.x, p), PY(v.y, p)], de: (a, b) => [(a - 52) / 262 * p.xm, (172 - b) / 142 * p.ym] }],
    ok: (v, p) => v.x === p.x && v.y === p.y, sol: p => ({ x: p.x, y: p.y }),
    texto: p => `${p.ex} $${p.x}$ y ${p.ey} $${p.y}$`,
    dib(v, K, p, f) {
      let h = '';
      for (let x = 0; x <= p.xm; x += p.sx) h += K.l(PX(x, p), 30, PX(x, p), 172, x ? 'lr' : 'lm') + K.t(PX(x, p), 188, x, 's tm');
      for (let y = 0; y <= p.ym; y += p.sy) h += K.l(52, PY(y, p), 314, PY(y, p), y ? 'lr' : 'lm') + K.t(46, PY(y, p) + 4, y, 's tm', 'end');
      h += K.t(188, 206, p.ex, 's ta') + K.t(54, 20, p.ey, 's ta', 'start');
      h += (p.otros || []).map(([a, b]) => K.c(PX(a, p), PY(b, p), 4.5, 'fa')).join('');
      if (f >= 1) h += K.l(PX(p.x, p), PY(0, p), PX(p.x, p), PY(p.y, p), 'lo d') + K.l(PX(0, p), PY(p.y, p), PX(p.x, p), PY(p.y, p), 'lo d');
      return h;
    },
    lee: (v, p) => `$(${v.x}, ${v.y})$`,
    aviso: (v, p) => (v.x === p.y && v.y === p.x ? 'Quedaron cambiados: el primer valor va en el eje de abajo.' : v.x !== p.x ? `Revisa el eje de abajo: ${p.ex}.` : `Revisa el eje de la izquierda: ${p.ey}.`),
    bien: (v, p) => `Ese dato va en ${p.ex} ${v.x} y ${p.ey} ${v.y}.`,
  });

  // ------------------------------------------------------------------------------------------------------ al cuadrado
  XG.figura('caida-cuadrado', {
    ini: () => ({ d: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, et: 'metros caídos' }],
    ok: (v, p) => v.d === p.k * p.t * p.t, sol: p => ({ d: p.k * p.t * p.t }),
    texto: p => `$${p.k} \\cdot ${p.t}^2 = ${p.k * p.t * p.t}$ m`,
    alto: () => 246, ms: 1700, pie: 'Mueve la perilla. Al comprobar, la pelota cae.',
    dib(v, K, p, f) {
      const top = 34, H = 170, Y = m => top + m / p.max * H;
      let h = K.t(84, 22, 'segundos → metros', 's tm') + K.l(190, top, 190, top + H, 'lm');
      for (let t = 1; t < p.t; t++) h += K.c(190, Y(p.k * t * t), 5, 'fa') + K.t(206, Y(p.k * t * t) + 4, `${t} s: ${p.k * t * t} m`, 's', 'start');
      h += K.c(190, Y(0), 5, 'fa') + K.t(174, Y(0) + 4, '0 s: 0 m', 's', 'end') + K.t(206, top + H + 22, `${p.t} s: ¿cuántos metros?`, 's ta', 'middle');
      const d = f > 0 ? v.d * Math.min(1, f) : 0;
      h += K.c(190, Y(d), 9, 'fF');
      if (f >= 1) h += K.l(160, Y(p.k * p.t * p.t), 220, Y(p.k * p.t * p.t), `${v.d === p.k * p.t * p.t ? 'lo' : 'lg'} d gr`);
      return h;
    },
    lee: v => `$${v.d}$ m`,
    aviso: (v, p) => { const k = p.k, t = p.t; return v.d === k * (t - 1) ** 2 + k * (2 * t - 3) ? 'No suma lo mismo cada segundo: las diferencias van creciendo.' : v.d === k * t * (t - 1) || v.d === k * t ? 'No es proporcional al tiempo: crece con el tiempo al cuadrado.' : v.d > k * t * t ? 'Cayó menos que eso.' : 'Cayó más que eso.'; },
    bien: (v, p) => `En ${p.t} segundos cae ${v.d} m.`,
  });

  // ------------------------------------------------------------------------------------------------------ renglones, frases y cuenta
  XG.renglones('convierte-unidades', { w: 84, x: 270 });
  XG.renglones('que-mide', { w: 112, x: 264 });
  XG.renglones('tipo-relacion', { w: 100, x: 270 });
  XG.frases('elige-unidad', 'Toca todas las medidas razonables.');
  XG.frases('toca-ejes', 'Toca todas las oraciones correctas.');
  XG.cuenta('escalera-unidades', 108, (K, p, f) => {
    const w = 320 / p.escalones.length;
    return p.escalones.map((t, i) => K.r(10 + i * w + 3, 16 + i * 14, w - 6, 34, i === 0 ? 'fa' : 'fc', 8) + K.t(10 + (i + 0.5) * w, 38 + i * 14, t, 'b') + (i ? K.t(10 + (i + 0.5) * w, 66 + i * 14, p.por[i - 1], 's ta') : '')).join('');
  });
  XG.ascensor('sube-medida', 400, 10, ['Subió de más: revisa por cuánto se multiplica o se divide.', 'Se quedó corto: revisa por cuánto se multiplica o se divide.']);
  XG.ascensor('sube-dato', 60, 1, ['Te pasaste: vuelve a leer los datos.', 'Te quedaste corto: vuelve a leer los datos.']);
})();
;
//#archivo js/games/particulas-escena.js
// Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): átomos como bolitas con su
// símbolo, frascos de partículas y calor entre dos vasos, sobre XG.figura. Ninguno dice el resultado mientras se responde.
// Va después de conteo-escena.js y proposiciones-escena.js (usa sus armazones).
//   arma-molecula     params { atomos: [a, b], meta: [n, m], max }          v { a, b }  cuántos átomos de cada uno
//   cuenta-atomos     params { n, atomos: [a, b], sub: [n, m], max }        v { a, b }  átomos que hay en n moléculas
//   llena-frasco      params { pide, tipos: [{ f, atomos }], max }          v { t0, t1, t2 }
//   cuenta-clases     params { caja: [{ f, atomos, n }] }                   v { s, a }  clases de sustancia y de átomo
//   agita-particulas  params { a, c }                                       v { t }     una temperatura entre a y c
//   flecha-calor      params { a: { t, et }, b: { t, et } }                 v { d }     1: de A a B · -1: de B a A · 0: no pasa
//   temperatura-final params { a, b }  (dos vasos iguales)                  v { t }
(() => {
  // Cada átomo lleva siempre su símbolo y el mismo tono que en la explicación: H claro, O rojizo, C gris, N azul, He violeta.
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', He: 'fv' };
  const bola = (K, x, y, e, r = 13) => K.c(x, y, r, TONO[e] || 'fa') + K.t(x, y + r * 0.34, e, r < 11 ? 's' : 'b');
  // Una molécula: el átomo que va solo en el centro y los demás alrededor.
  const molecula = (K, x, y, atomos, r = 13) => {
    if (!atomos.length) return '';
    if (atomos.length === 1) return bola(K, x, y, atomos[0], r);
    if (atomos.length === 2) return bola(K, x - r * 0.8, y, atomos[0], r) + bola(K, x + r * 0.8, y, atomos[1], r);
    const veces = e => atomos.filter(q => q === e).length;
    const c = [...atomos].sort((p, q) => veces(p) - veces(q))[0], otros = [...atomos];
    otros.splice(otros.indexOf(c), 1);
    // El CO₂ va en línea recta y el agua, doblada.
    if (otros.length === 2 && c === 'C') return bola(K, x - r * 1.5, y, otros[0], r) + bola(K, x + r * 1.5, y, otros[1], r) + bola(K, x, y, c, r);
    if (otros.length === 2) return bola(K, x - r * 1.25, y + r * 0.6, otros[0], r) + bola(K, x + r * 1.25, y + r * 0.6, otros[1], r) + bola(K, x, y - r * 0.4, c, r);
    return otros.map((e, i) => { const g = Math.PI * (0.5 + 2 * i / otros.length); return bola(K, x + Math.cos(g) * r * 1.55, y - Math.sin(g) * r * 1.55, e, r); }).join('') + bola(K, x, y, c, r);
  };
  const lista = p => p.atomos.flatMap((e, i) => Array(p.meta[i]).fill(e));
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', He: 'helio' };

  // ------------------------------------------------------------------------------------------------------ armar una molécula
  XG.figura('arma-molecula', {
    ini: () => ({ a: 0, b: 0 }), alto: () => 262, ms: 1200, pie: 'Pon cuántos átomos de cada clase.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[0]}` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[1]}` }],
    ok: (v, p) => v.a === p.meta[0] && v.b === p.meta[1], sol: p => ({ a: p.meta[0], b: p.meta[1] }),
    texto: p => `${p.meta[0]} de ${NOMBRE[p.atomos[0]]} y ${p.meta[1]} de ${NOMBRE[p.atomos[1]]}`,
    dib(v, K, p, f) {
      const at = [...Array(v.a).fill(p.atomos[0]), ...Array(v.b).fill(p.atomos[1])], bien = v.a === p.meta[0] && v.b === p.meta[1];
      let h = K.r(20, 12, 300, 140, 'fn', 14);
      if (!at.length) h += K.t(170, 88, 'la molécula está vacía', 's tm');
      // Mientras se arma, los átomos van en fila; juntos solo se ven al comprobar.
      else if (f < 1) h += at.map((e, i) => bola(K, 170 + (i - (at.length - 1) / 2) * 32, 82, e, 14)).join('');
      else h += molecula(K, 170, 76, bien ? lista(p) : at.slice(0, 5), 18) + K.t(170, 144, bien ? 'molécula armada' : 'así no es', `s ${bien ? 'to' : 'tg'}`);
      return h;
    },
    lee: (v, p) => `${v.a} de ${p.atomos[0]} y ${v.b} de ${p.atomos[1]}`,
    aviso: (v, p) => (v.a === p.meta[1] && v.b === p.meta[0] && p.meta[0] !== p.meta[1] ? 'Quedaron cambiados: el numerito va con el símbolo que tiene antes.' : v.a !== p.meta[0] ? `Revisa cuántos átomos de ${p.atomos[0]} pide la fórmula.` : `Revisa cuántos átomos de ${p.atomos[1]} pide la fórmula.`),
    bien: (v, p) => `Tiene ${p.meta[0] + p.meta[1]} átomos unidos.`,
  });

  // ------------------------------------------------------------------------------------------------------ varias moléculas
  XG.figura('cuenta-atomos', {
    ini: () => ({ a: 0, b: 0 }), alto: p => 142 + Math.ceil(p.n / 3) * 76, ms: 1500, pie: 'Cuenta los átomos de todas las moléculas.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[0]}` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[1]}` }],
    ok: (v, p) => v.a === p.n * p.sub[0] && v.b === p.n * p.sub[1], sol: p => ({ a: p.n * p.sub[0], b: p.n * p.sub[1] }),
    texto: p => `${p.atomos[0]}: $${p.n} \\cdot ${p.sub[0]} = ${p.n * p.sub[0]}$ y ${p.atomos[1]}: $${p.n} \\cdot ${p.sub[1]} = ${p.n * p.sub[1]}$`,
    dib(v, K, p, f) {
      const una = p.atomos.flatMap((e, i) => Array(p.sub[i]).fill(e)), vis = Math.ceil(p.n * Math.min(1, f));
      return Array.from({ length: p.n }, (_, i) => {
        const fila = Math.floor(i / 3), enFila = Math.min(3, p.n - fila * 3), x = 170 + (i % 3 - (enFila - 1) / 2) * 108, y = 42 + fila * 76;
        return K.r(x - 50, y - 32, 100, 66, 'fn', 12) + (i < vis ? molecula(K, x, y + 2, una, 13) : K.t(x, y + 7, '?', 'B tm'));
      }).join('') + K.t(170, 34 + Math.ceil(p.n / 3) * 76, `${p.n} moléculas iguales`, 's tm');
    },
    lee: (v, p) => `${v.a} de ${p.atomos[0]} y ${v.b} de ${p.atomos[1]}`,
    aviso: (v, p) => (v.a === p.sub[0] && v.b === p.sub[1] ? 'Esos son los átomos de una sola molécula: hay varias.' : v.a !== p.n * p.sub[0] ? `Revisa los átomos de ${p.atomos[0]}: cuántos trae cada molécula y cuántas hay.` : `Revisa los átomos de ${p.atomos[1]}: cuántos trae cada molécula y cuántas hay.`),
    bien: (v, p) => `${v.a + v.b} átomos en ${p.n} moléculas.`,
  });

  // ------------------------------------------------------------------------------------------------------ llenar un frasco
  const puestos = (v, p) => p.tipos.map((t, i) => ({ ...t, n: v[`t${i}`] || 0 })).filter(t => t.n > 0);
  const esElemento = t => new Set(t.atomos).size === 1;
  const total = l => l.reduce((a, t) => a + t.n, 0);
  const PIDE = {
    elemento: l => l.length === 1 && esElemento(l[0]),
    compuesto: l => l.length === 1 && !esElemento(l[0]),
    mezcla: l => l.length >= 2,
    'mezcla-elementos': l => l.length >= 2 && l.every(esElemento),
  };
  const cumple = (v, p) => { const l = puestos(v, p); return total(l) >= 3 && PIDE[p.pide](l); };
  const MINIMA = { elemento: [0], compuesto: [0], mezcla: [0, 1], 'mezcla-elementos': [0, 1] };
  const solFrasco = p => {
    const el = p.tipos.map((t, i) => (esElemento(t) ? i : -1)).filter(i => i >= 0), co = p.tipos.map((t, i) => (esElemento(t) ? -1 : i)).filter(i => i >= 0);
    const usa = p.pide === 'elemento' ? [el[0]] : p.pide === 'compuesto' ? [co[0]] : p.pide === 'mezcla-elementos' ? el.slice(0, 2) : MINIMA.mezcla;
    return Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, usa.includes(i) ? (usa.length > 1 ? 2 : 3) : 0]));
  };
  XG.figura('llena-frasco', {
    ini: p => Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, 0])), alto: p => 188 + p.tipos.length * 44, ms: 1200, pie: 'Pon al menos tres partículas.',
    manijas: p => p.tipos.map((t, i) => ({ k: `t${i}`, min: 0, max: p.max, paso: 1, et: `partículas de ${t.f}` })),
    ok: (v, p) => cumple(v, p), sol: p => solFrasco(p),
    texto: p => `Sirve, por ejemplo: ${puestos(solFrasco(p), p).map(t => `${t.n} de ${t.f}`).join(' y ')}`,
    dib(v, K, p, f) {
      const l = puestos(v, p), todas2 = l.flatMap(t => Array(t.n).fill(t));
      let h = K.r(18, 8, 304, 146, 'fn', 22) + K.l(18, 26, 322, 26, 'lm');
      h += todas2.slice(0, 18).map((t, i) => molecula(K, 58 + (i % 6) * 45 + (Math.floor(i / 6) % 2) * 8, 52 + Math.floor(i / 6) * 40, t.atomos, 9)).join('');
      if (!todas2.length) h += K.t(170, 94, 'el frasco está vacío', 's tm');
      return h + (f >= 1 ? K.t(170, 172, cumple(v, p) ? 'cumple lo pedido' : 'no cumple lo pedido', `s ${cumple(v, p) ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => puestos(v, p).map(t => `${t.n} ${t.f}`).join(' + ') || 'vacío',
    aviso(v, p) {
      const l = puestos(v, p);
      if (total(l) < 3) return 'Pon al menos tres partículas en el frasco.';
      if (p.pide === 'elemento' || p.pide === 'compuesto') return l.length > 1 ? 'Hay partículas distintas revueltas: eso es una mezcla.' : p.pide === 'elemento' ? 'Esa partícula une átomos distintos.' : 'Esa partícula tiene una sola clase de átomo.';
      return l.length < 2 ? 'Todas las partículas son iguales: no hay mezcla.' : 'Metiste una partícula que une átomos distintos.';
    },
    bien: (v, p) => ({ elemento: 'Una sola clase de partícula, con una sola clase de átomo.', compuesto: 'Una sola clase de partícula, con átomos distintos unidos.', mezcla: 'Partículas distintas, cada una por su lado.', 'mezcla-elementos': 'Dos elementos revueltos, sin unirse.' }[p.pide]),
  });

  // ------------------------------------------------------------------------------------------------------ cuántas clases
  const clases = p => ({ s: p.caja.length, a: new Set(p.caja.flatMap(t => t.atomos)).size });
  XG.figura('cuenta-clases', {
    ini: () => ({ s: 0, a: 0 }), alto: () => 276, ms: 1200, pie: 'Cuenta en el frasco.',
    manijas: () => [{ k: 's', min: 0, max: 5, paso: 1, et: 'clases de partícula' }, { k: 'a', min: 0, max: 5, paso: 1, et: 'clases de átomo' }],
    ok: (v, p) => v.s === clases(p).s && v.a === clases(p).a, sol: p => clases(p),
    texto: p => `${clases(p).s} clases de partícula y ${clases(p).a} clases de átomo`,
    dib(v, K, p, f) {
      // Las partículas van revueltas, siempre en el mismo orden.
      const l = p.caja.flatMap(t => Array(t.n).fill(t)), m = l.map((t, i) => ({ t, k: (i * 7 + 3) % l.length, i })).sort((x, y) => x.k - y.k || x.i - y.i);
      let h = K.r(18, 8, 304, 134, 'fn', 22);
      h += m.map(({ t }, i) => molecula(K, 62 + (i % 5) * 54 + (Math.floor(i / 5) % 2) * 10, 44 + Math.floor(i / 5) * 54, t.atomos, 10)).join('');
      return h + (f >= 1 ? K.t(170, 166, p.caja.map(t => t.f).join('  ·  '), 'b ta') : '');
    },
    lee: v => `${v.s} de partícula, ${v.a} de átomo`,
    aviso: (v, p) => (v.s !== clases(p).s ? 'Revisa las clases de partícula: cuenta los grupos que son distintos entre sí.' : 'Revisa las clases de átomo: mira solo los símbolos.'),
    bien: (v, p) => (p.caja.length > 1 ? 'Hay varias sustancias: es una mezcla.' : 'Hay una sola sustancia.'),
  });

  // ------------------------------------------------------------------------------------------------------ la agitación
  // Un vaso con partículas; la estela de cada una crece con la temperatura.
  const vaso = (K, x, t, et, ocultaT) => {
    let h = K.r(x - 48, 28, 96, 118, 'fn', 12);
    const largo = t == null ? 0 : 8 + t / 100 * 18;
    for (let i = 0; i < 9; i++) {
      const px = x + (i % 3 - 1) * 28, py = 52 + Math.floor(i / 3) * 34, g = (i * 73) % 360 * Math.PI / 180;
      if (largo) h += K.l(px - Math.cos(g) * largo, py - Math.sin(g) * largo, px, py, t > 55 ? 'lg gr' : 'la');
      h += K.c(px, py, 6, 'fa');
    }
    return h + K.t(x, 18, et, 's ta') + K.t(x, 166, ocultaT ? '? °C' : `${t} °C`, 'b');
  };
  const entre = (v, p) => v.t > p.a && v.t < p.c;
  XG.figura('agita-particulas', {
    ini: () => ({ t: 0 }), alto: () => 250, ms: 1200, pie: 'Mueve la temperatura del vaso B.',
    manijas: () => [{ k: 't', min: 0, max: 100, paso: 5, et: 'temperatura de B (°C)' }],
    ok: (v, p) => entre(v, p), sol: p => ({ t: Math.round((p.a + p.c) / 10) * 5 }),
    texto: p => `Cualquier temperatura mayor que ${p.a} °C y menor que ${p.c} °C`,
    dib(v, K, p, f) { return vaso(K, 62, p.a, 'A') + vaso(K, 170, v.t, 'B') + vaso(K, 278, p.c, 'C') + (f >= 1 ? K.t(170, 190, entre(v, p) ? 'B quedó en medio' : 'B no quedó en medio', `s ${entre(v, p) ? 'to' : 'tg'}`) : ''); },
    lee: v => `$${v.t}$ °C`,
    aviso: (v, p) => (v.t <= p.a ? 'Así las partículas de B no se agitan más que las de A.' : 'Así las partículas de B no se agitan menos que las de C.'),
    bien: v => `A ${v.t} °C se agitan más que en A y menos que en C.`,
  });

  // ------------------------------------------------------------------------------------------------------ el calor
  const hacia = p => Math.sign(p.a.t - p.b.t);
  const cuerpo = (K, x, o) => K.r(x - 52, 42, 104, 92, 'fn', 14) + K.t(x, 30, o.et, 's ta') + K.t(x, 98, `${o.t} °C`, 'B');
  XG.figura('flecha-calor', {
    ini: () => ({ d: 2 }), alto: () => 232, ms: 1200, pie: 'Mueve la flecha del calor.',
    manijas: () => [{ k: 'd', min: -1, max: 2, paso: 1, et: 'hacia dónde pasa el calor', rot: v => ['←', '=', '→', '?'][v.d + 1] }],
    ok: (v, p) => v.d === hacia(p), sol: p => ({ d: hacia(p) }),
    texto: p => (hacia(p) > 0 ? `El calor pasa de ${p.a.et} a ${p.b.et}` : hacia(p) < 0 ? `El calor pasa de ${p.b.et} a ${p.a.et}` : 'No pasa calor: están a la misma temperatura'),
    dib(v, K, p, f) {
      let h = cuerpo(K, 66, p.a) + cuerpo(K, 274, p.b);
      if (v.d === 1) h += K.l(124, 88, 214, 88, 'lg gr') + K.p([[216, 88], [200, 78], [200, 98]], 'fG');
      else if (v.d === -1) h += K.l(126, 88, 216, 88, 'lg gr') + K.p([[124, 88], [140, 78], [140, 98]], 'fG');
      else if (v.d === 0) h += K.t(170, 94, 'no pasa', 's tm');
      else h += K.t(170, 94, '¿?', 'B tm');
      return h + (f >= 1 ? K.t(170, 168, v.d === hacia(p) ? 'así va el calor' : 'así no va', `s ${v.d === hacia(p) ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => (v.d === 1 ? `de ${p.a.et} a ${p.b.et}` : v.d === -1 ? `de ${p.b.et} a ${p.a.et}` : v.d === 0 ? 'no pasa calor' : ''),
    aviso: (v, p) => (v.d === 2 ? 'Mueve la flecha para responder.' : v.d === 0 ? 'Tienen temperaturas distintas: algo de calor pasa.' : hacia(p) === 0 ? 'Compara las dos temperaturas.' : 'Compara las temperaturas: el tamaño y el nombre no deciden.'),
    bien: (v, p) => (hacia(p) ? 'Va del más caliente al más frío.' : 'Con igual temperatura no hay paso de calor.'),
  });

  // ------------------------------------------------------------------------------------------------------ hasta empatar
  const medio = p => (p.a + p.b) / 2;
  XG.figura('temperatura-final', {
    ini: () => ({ t: 0 }), alto: () => 250, ms: 1500, pie: 'Mueve la temperatura de la mezcla.',
    manijas: () => [{ k: 't', min: 0, max: 100, paso: 5, et: 'temperatura final (°C)' }],
    ok: (v, p) => v.t === medio(p), sol: p => ({ t: medio(p) }),
    texto: p => `$(${p.a} + ${p.b}) \\div 2 = ${medio(p)}$ °C`,
    dib(v, K, p, f) { return vaso(K, 62, p.a, 'un vaso') + vaso(K, 170, p.b, 'otro igual') + K.t(116, 96, '+', 'B') + K.t(224, 96, '=', 'B') + vaso(K, 278, v.t, 'mezcla') + (f >= 1 ? K.t(170, 190, v.t === medio(p) ? 'quedaron parejos' : 'no es esa', `s ${v.t === medio(p) ? 'to' : 'tg'}`) : ''); },
    lee: v => `$${v.t}$ °C`,
    aviso: (v, p) => (v.t === p.a + p.b ? 'Las temperaturas no se suman: la mezcla no queda más caliente que el agua caliente.' : v.t > Math.max(p.a, p.b) || v.t < Math.min(p.a, p.b) ? 'La mezcla queda entre las dos temperaturas.' : v.t > medio(p) ? 'Quedó más cerca del vaso caliente, y son iguales.' : 'Quedó más cerca del vaso frío, y son iguales.'),
    bien: v => `Los dos vasos son iguales: quedan en la mitad, ${v.t} °C.`,
  });

  // ------------------------------------------------------------------------------------------------------ frases y renglones
  XG.frases('toca-moleculas', 'Toca todas las oraciones correctas.');
  XG.frases('toca-elementos', 'Toca todos los elementos.');
  XG.frases('toca-calor', 'Toca todas las oraciones correctas.');
  XG.renglones('nombra-atomos', { w: 112, x: 262 });
  XG.renglones('lee-formula', { w: 76, x: 272 });
  XG.renglones('que-sustancia', { w: 112, x: 262 });
  XG.renglones('separa-mezcla', { w: 100, x: 266 });
  XG.renglones('ordena-agitacion', { w: 108, x: 264 });
  XG.renglones('calor-o-temperatura', { w: 112, x: 262 });
  XG.ascensor('sube-atomos', 30, 1, ['Subió de más: revisa qué te piden contar.', 'Se quedó corto: revisa qué te piden contar.']);
  XG.ascensor('sube-grados', 100, 5, ['Quedó más caliente de lo que toca.', 'Quedó más frío de lo que toca.']);
})();
;
//#archivo js/games/gases-escena.js
// Ejercicios de «Gases y Disoluciones» y «Electricidad y Magnetismo» (Preicfes; spec 2026-11-25-preicfes-estructura). Armazones en
// figura-kit, conteo-escena y proposiciones-escena. La escena no dice el resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100;
  const bolas = (K, x, y, w, h, n) => Array.from({ length: n }, (_, i) => K.c(x + 8 + ((i * 37) % 97) / 97 * (w - 16), y + 8 + ((i * 59) % 83) / 83 * (h - 16), 3.2, 'ff')).join('');
  // Émbolo: presión por volumen no cambia.  params { P, V, P2, max, paso }
  XG.figura('boyle-embolo', {
    ini: p => ({ v: p.V }), alto: () => 186, ms: 1000, pie: 'Mueve el émbolo.', manijas: p => [{ k: 'v', min: p.paso, max: p.max, paso: p.paso, et: 'volumen (L)' }],
    ok: (v, p) => v.v * p.P2 === p.P * p.V, sol: p => ({ v: p.P * p.V / p.P2 }), texto: p => `${N(p.P * p.V / p.P2)} L`,
    dib(v, K, p, f) { const w = 230 * v.v / p.max; return K.r(30, 24, 250, 70, 'fn', 4) + K.r(30, 24, w, 70, 'fa', 2) + bolas(K, 30, 24, Math.max(26, w), 70, 18) + K.r(30 + w, 20, 10, 78, 'fk', 2) + K.f(f, K.t(170, 122, `${p.P2} · ${N(v.v)} = ${N(p.P2 * v.v)}`, 'b')); },
    aviso: (v, p) => (v.v * p.P2 === p.P * p.V ? '' : v.v === p.V * p.P2 / p.P ? 'A más presión, menos volumen: van al contrario.' : v.v * p.P2 > p.P * p.V ? 'Con ese volumen el producto es mayor que antes.' : 'Con ese volumen el producto es menor que antes.'), bien: (v, p) => `${p.P} · ${p.V} = ${p.P2} · ${N(v.v)}.`,
  });
  // Globo: volumen proporcional a la temperatura en kelvin.  params { V, T, T2, max, paso }
  XG.figura('charles-globo', {
    ini: p => ({ v: p.V }), alto: () => 200, ms: 1000, pie: 'Mueve el volumen del globo.', manijas: p => [{ k: 'v', min: p.paso, max: p.max, paso: p.paso, et: 'volumen (L)' }],
    ok: (v, p) => v.v * p.T === p.V * p.T2, sol: p => ({ v: p.V * p.T2 / p.T }), texto: p => `${N(p.V * p.T2 / p.T)} L`,
    dib(v, K, p, f) { const r = x => 46 * Math.cbrt(x / p.max); return K.c(90, 66, r(p.V), 'fc') + K.t(90, 128, `${p.T} K: ${p.V} L`, 's tm') + K.c(240, 66, r(v.v), 'fa') + K.t(240, 128, `${p.T2} K`, 's tm') + K.f(f, K.t(170, 20, `${N(v.v)} ÷ ${p.T2} = ${N(v.v / p.T2 * 1000) / 1000}`, 'b')); },
    aviso: (v, p) => (Math.sign(v.v - p.V) !== Math.sign(p.T2 - p.T) ? 'Si sube la temperatura, el volumen sube; si baja, baja.' : 'La dirección es esa; volumen y kelvin cambian en la misma proporción.'), bien: (v, p) => `${p.V} es a ${p.T} como ${N(v.v)} es a ${p.T2}.`,
  });
  XG.renglones('gas-sube-baja', { w: 96, x: 278 });
  XG.ascensor('sube-gas', 100, 2, neutro);
  // ------------------------------------------------------------------------------------------------------- concentración
  const vaso = (K, x, y, w, h, q, cls) => K.r(x, y, w, h, 'fn', 3) + K.r(x, y + h * (1 - q), w, h * q, cls, 2);
  // Agua total para llegar a una concentración.  params { g, meta (g/L), max, paso }
  XG.figura('concentra-agua', {
    ini: p => ({ l: p.paso }), alto: () => 190, ms: 1000, pie: 'Mueve el volumen de la disolución.', manijas: p => [{ k: 'l', min: p.paso, max: p.max, paso: p.paso, et: 'disolución (L)' }],
    ok: (v, p) => N(v.l * p.meta) === p.g, sol: p => ({ l: N(p.g / p.meta) }), texto: p => `${N(p.g / p.meta)} L`,
    dib(v, K, p, f) { const q = v.l / p.max; return vaso(K, 110, 16, 120, 96, q, 'fa') + Array.from({ length: 16 }, (_, i) => K.c(122 + (i * 43 % 97), 112 - 4 - (i * 29 % 89) / 89 * Math.max(4, 96 * q - 8), 2.6, 'ff')).join('') + K.t(244, 66, `${p.g} g`, 's tm', 'start') + K.f(f, K.t(170, 132, `${p.g} ÷ ${N(v.l)} = ${N(p.g / v.l)} g/L`, 'b')); },
    aviso: (v, p) => (p.g / v.l > p.meta ? 'Así queda más concentrada.' : 'Así queda menos concentrada.'), bien: (v, p) => `${p.g} g en ${v.l} L: ${p.meta} g por litro.`,
  });
  // Agua que se agrega para bajar la concentración.  params { V, C, C2, max, paso }
  XG.figura('diluye-agua', {
    ini: () => ({ a: 0 }), alto: () => 190, ms: 1000, pie: 'Mueve el agua que agregas.', manijas: p => [{ k: 'a', min: 0, max: p.max, paso: p.paso, et: 'agua agregada (L)' }],
    ok: (v, p) => N((p.V + v.a) * p.C2) === N(p.V * p.C), sol: p => ({ a: N(p.V * p.C / p.C2 - p.V) }), texto: p => `${N(p.V * p.C / p.C2 - p.V)} L`,
    dib(v, K, p, f) { const u = 96 / (p.V + p.max); return K.r(120, 14, 100, 96, 'fn', 3) + K.r(120, 110 - p.V * u, 100, p.V * u, 'ff', 0) + K.r(120, 110 - (p.V + v.a) * u, 100, v.a * u, 'fa', 0) + K.t(112, 114 - p.V * u / 2, `${p.V} L`, 's tm', 'end') + K.f(f, K.t(170, 132, `${N(p.V * p.C)} g ÷ ${N(p.V + v.a)} L = ${N(p.V * p.C / (p.V + v.a))} g/L`, 'b')); },
    aviso: (v, p) => (N(v.a) === N(p.V * p.C / p.C2) ? 'Ese es el volumen final: se pide el agua que se agrega.' : (p.V + v.a) * p.C2 < p.V * p.C ? 'Todavía queda muy concentrada.' : 'Quedó demasiado diluida.'), bien: (v, p) => `${N(p.V * p.C)} g en ${N(p.V + v.a)} L.`,
  });
  XG.renglones('concentracion-tabla', { w: 88, x: 276 });
  XG.renglones('mas-o-menos-concentrada', { w: 104, x: 276 });
  // ----------------------------------------------------------------------------------------------------------- circuitos
  const pila = (K, x, y, t) => K.l(x - 10, y, x + 10, y, 'gr') + K.l(x - 5, y + 8, x + 5, y + 8, 'gr') + K.t(x - 16, y + 9, t, 's tm', 'end');
  const res = (K, x, y, t, cls = 'fa') => K.r(x - 22, y - 9, 44, 18, cls, 3) + K.t(x, y + 4, t, 's');
  // Ley de Ohm.  params { V, R, max, paso }
  XG.figura('corriente-resistor', {
    ini: () => ({ i: 0 }), alto: () => 190, ms: 1000, pie: 'Mueve la corriente.', manijas: p => [{ k: 'i', min: 0, max: p.max, paso: p.paso, et: 'corriente (A)' }],
    ok: (v, p) => N(v.i * p.R) === p.V, sol: p => ({ i: N(p.V / p.R) }), texto: p => `${N(p.V / p.R)} A`,
    dib: (v, K, p, f) => K.pl([[80, 56], [80, 20], [260, 20], [260, 100], [80, 100], [80, 64]], 'gr') + pila(K, 80, 56, `${p.V} V`) + res(K, 170, 20, `${p.R} Ω`) + Array.from({ length: 6 }, (_, j) => K.c(100 + j * 30, 100, 2 + 3 * v.i / p.max, 'fg')).join('') + K.f(f, K.t(170, 70, `${N(v.i)} · ${p.R} = ${N(v.i * p.R)} V`, 'b')),
    aviso: (v, p) => (v.i * p.R < p.V ? 'Con esa corriente sobraría voltaje.' : 'Para esa corriente haría falta más voltaje.'), bien: (v, p) => `${v.i} por ${p.R}: ${p.V} V.`,
  });
  // Dos resistencias en serie.  params { V, I, R1, max }
  XG.figura('serie-resistencia', {
    ini: () => ({ r: 0 }), alto: () => 190, ms: 1000, pie: 'Mueve la otra resistencia.', manijas: p => [{ k: 'r', min: 0, max: p.max, paso: 1, et: 'resistencia (Ω)' }],
    ok: (v, p) => p.I * (p.R1 + v.r) === p.V, sol: p => ({ r: p.V / p.I - p.R1 }), texto: p => `${p.V / p.I - p.R1} Ω`,
    dib: (v, K, p, f) => K.pl([[80, 56], [80, 20], [260, 20], [260, 100], [80, 100], [80, 64]], 'gr') + pila(K, 80, 56, `${p.V} V`) + res(K, 132, 20, `${p.R1} Ω`) + res(K, 208, 20, '?', 'ff') + K.t(170, 92, `${p.I} A`, 's tm') + K.f(f, K.t(170, 64, `${p.I} · (${p.R1} + ${N(v.r)}) = ${N(p.I * (p.R1 + v.r))} V`, 's')),
    aviso: (v, p) => (v.r === p.V / p.I ? 'Esa es la resistencia total: falta quitar la que ya está.' : p.I * (p.R1 + v.r) < p.V ? 'Con esa resistencia pasaría más corriente.' : 'Con esa resistencia pasaría menos corriente.'), bien: (v, p) => `${p.R1} + ${v.r} = ${p.V / p.I} Ω en total.`,
  });
  XG.renglones('paralelo-ramas', { w: 84, x: 280 });
  XG.frases('que-prende');
  XG.ascensor('sube-vatios', 100, 2, neutro);
  XG.renglones('atrae-repele', { w: 104, x: 276 });
  XG.renglones('fuerza-cambia', { w: 96, x: 278 });
})();
;
//#archivo js/games/dispersion-escena.js
// Ejercicios de «Dispersión y Comparación», «Números y Sucesiones» y «Ciencia y Sociedad» (Preicfes; spec
// 2026-11-25-preicfes-estructura). Armazones en figura-kit, conteo-escena, logica-kit y proposiciones-escena. La escena no dice el
// resultado mientras se responde.
(() => {
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'], N = x => Math.round(x * 100) / 100, sum = d => d.reduce((a, b) => a + b, 0);
  const EJE = (K, hi, y, paso = 1, lo = 0) => { const X = x => 24 + (x - lo) / (hi - lo) * 292; let h = K.l(24, y, 316, y, 'lm'); for (let i = lo; i <= hi; i += paso) h += K.l(X(i), y - 4, X(i), y + 4, 'lm') + K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  const puntos = (K, d, X, y, cls = 'fa') => { const n = {}; return d.map(x => { n[x] = (n[x] || 0) + 1; return K.c(X(x), y - 4 - n[x] * 13, 6, cls); }).join(''); };
  // ---------------------------------------------------------------------------------------------- rango, varianza, desviación
  // Punto de equilibrio: las desviaciones suman 0.  params { d, hi }
  XG.figura('desvios-cero', {
    ini: () => ({ m: 0 }), alto: () => 210, ms: 1000, pie: 'Mueve el punto de apoyo.', manijas: p => [{ k: 'm', min: 0, max: p.hi, paso: 1, et: 'apoyo' }], ok: (v, p) => v.m * p.d.length === sum(p.d), sol: p => ({ m: sum(p.d) / p.d.length }), texto: p => `${sum(p.d) / p.d.length}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1), s = sum(p.d.map(x => x - v.m)); return h + puntos(K, p.d, X, 92) + K.l(X(v.m), 92, X(v.m), 70, 'lg d') + K.p([[X(v.m), 115], [X(v.m) - 8, 129], [X(v.m) + 8, 129]], 'fg') + K.f(f, K.t(170, 148, `desviaciones: ${s > 0 ? '+' : ''}${N(s)}`, 'b')); },
    aviso: (v, p) => (v.m * p.d.length < sum(p.d) ? 'Las desviaciones de la derecha pesan más.' : 'Las desviaciones de la izquierda pesan más.'), bien: (v) => `Alrededor de ${v.m} las desviaciones suman 0: es el promedio.`,
  });
  // Cambia el dato mayor hasta un rango pedido.  params { d (sin el mayor), rango, hi }
  XG.figura('mueve-rango', {
    ini: p => ({ x: Math.max(...p.d) }), alto: () => 190, ms: 900, pie: 'Mueve el dato mayor.', manijas: p => [{ k: 'x', min: Math.max(...p.d), max: p.hi, paso: 1, et: 'dato mayor' }], ok: (v, p) => v.x - Math.min(...p.d) === p.rango, sol: p => ({ x: Math.min(...p.d) + p.rango }), texto: p => `${Math.min(...p.d) + p.rango}`,
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 92, p.hi > 12 ? 2 : 1); return h + puntos(K, p.d, X, 92) + K.c(X(v.x), 75, 6, 'ff') + K.f(f, K.l(X(Math.min(...p.d)), 120, X(v.x), 120, 'la gr') + K.t(170, 138, `${N(v.x)} − ${Math.min(...p.d)} = ${N(v.x - Math.min(...p.d))}`, 'b')); },
    aviso: (v, p) => (v.x === p.rango ? 'Ese es el rango: falta contarlo desde el dato menor.' : v.x - Math.min(...p.d) < p.rango ? 'Con ese dato el rango es menor.' : 'Con ese dato el rango es mayor.'), bien: (v, p) => `De ${Math.min(...p.d)} a ${v.x} hay ${p.rango}.`,
  });
  XG.renglones('varianza-pasos', { w: 80, x: 280 });
  XG.frases('mas-disperso');
  XG.renglones('suma-igual', { w: 84, x: 278 });
  XG.renglones('elige-regular', { w: 92, x: 276 });
  XG.ascensor('sube-varianza', 60, 1, neutro);
  // --------------------------------------------------------------------------------------------------- percentiles y cajas
  const mediana = d => (d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2), cuart = d => { const m = Math.floor(d.length / 2); return [mediana(d.slice(0, m)), mediana(d), mediana(d.slice(-m))]; };
  // Arma la caja de unos datos ordenados.  params { d, hi }
  XG.figura('arma-caja', {
    ini: () => ({ a: 0, b: 0, c: 0 }), alto: () => 300, ms: 1000, pie: 'Mueve los tres cortes.', manijas: p => [['a', 'primer cuartil'], ['b', 'mediana'], ['c', 'tercer cuartil']].map(([k, et]) => ({ k, min: 0, max: p.hi, paso: 1, et })),
    ok(v, p) { const q = cuart(p.d); return v.a === q[0] && v.b === q[1] && v.c === q[2]; }, sol(p) { const [a, b, c] = cuart(p.d); return { a, b, c }; }, texto: p => cuart(p.d).join(', '),
    dib(v, K, p, f) { const [X, h] = EJE(K, p.hi, 84, p.hi > 12 ? 2 : 1), lo = Math.min(...p.d), hi = Math.max(...p.d); return h + puntos(K, p.d, X, 84) + K.f(f, K.l(X(lo), 124, X(hi), 124, 'gr') + K.r(X(Math.min(v.a, v.c)), 110, Math.abs(X(v.c) - X(v.a)), 28, 'fa', 2) + K.l(X(v.b), 110, X(v.b), 138, 'lg gr')); },
    aviso(v, p) { const q = cuart(p.d); return v.b !== q[1] ? 'La mediana deja la misma cantidad de datos a cada lado.' : v.a !== q[0] ? 'El primer cuartil es la mediana de la mitad de abajo.' : 'El tercer cuartil es la mediana de la mitad de arriba.'; }, bien: (v) => `Cuartiles ${v.a}, ${v.b} y ${v.c}.`,
  });
  const caja = (K, q, X, y, cls) => K.l(X(q[0]), y, X(q[4]), y, 'gr') + K.l(X(q[0]), y - 8, X(q[0]), y + 8, 'gr') + K.l(X(q[4]), y - 8, X(q[4]), y + 8, 'gr') + K.r(X(q[1]), y - 12, X(q[3]) - X(q[1]), 24, cls, 2) + K.l(X(q[2]), y - 12, X(q[2]), y + 12, 'lg gr');
  XG.renglones('lee-caja', { w: 72, x: 282, y0: 118, fondo(K, p) { const [X, h] = EJE(K, p.hi, 58, p.paso); return h + caja(K, p.q, X, 26, 'fa'); } });
  XG.renglones('compara-cajas', { w: 72, x: 282, y0: 148, fondo(K, p) { const [X, h] = EJE(K, p.hi, 92, p.paso); return h + caja(K, p.A, X, 20, 'fa') + caja(K, p.B, X, 60, 'ff') + K.t(10, 24, 'A', 'b ta', 'start') + K.t(10, 64, 'B', 'b tf', 'start'); } });
  // Cuántos quedan por debajo de un percentil.  params { n, pc, max }
  XG.figura('percentil-puesto', {
    ini: () => ({ k: 0 }), alto: () => 190, ms: 900, pie: 'Mueve cuántos quedan por debajo.', manijas: p => [{ k: 'k', min: 0, max: p.n, paso: p.paso || 1, et: 'por debajo' }], ok: (v, p) => v.k * 100 === p.n * p.pc, sol: p => ({ k: p.n * p.pc / 100 }), texto: p => `${p.n * p.pc / 100}`,
    dib(v, K, p, f) { const w = 292 * v.k / p.n; return K.r(24, 40, 292, 34, 'fc', 3) + K.r(24, 40, w, 34, 'fa', 3) + K.t(24, 30, '0', 's tm') + K.t(316, 30, `${p.n} personas`, 's tm', 'end') + K.f(f, K.t(170, 104, `${N(v.k)} de ${p.n}: ${N(v.k / p.n * 100)} %`, 'b')); },
    aviso: (v, p) => (v.k === p.pc ? 'El percentil es un porcentaje, no el número de personas.' : v.k * 100 < p.n * p.pc ? 'Son menos que ese porcentaje.' : 'Son más que ese porcentaje.'), bien: (v, p) => `${v.k} de ${p.n} es el ${p.pc} %.`,
  });
  XG.frases('dice-la-caja');
  XG.ascensor('sube-percentil', 100, 2, neutro);
  // ------------------------------------------------------------------------------------------------------------ correlación
  // Predice con la tendencia.  params { pts, m, b, x, tol, hx, hy }
  XG.figura('predice-nube', {
    ini: () => ({ y: 0 }), alto: () => 224, ms: 1000, pie: 'Mueve la predicción.', manijas: p => [{ k: 'y', min: 0, max: p.hy, paso: 1, et: 'predicción' }], ok: (v, p) => Math.abs(v.y - (p.m * p.x + p.b)) <= p.tol, sol: p => ({ y: p.m * p.x + p.b }), texto: p => `cerca de ${p.m * p.x + p.b}`,
    dib(v, K, p, f) { const X = x => 36 + x / p.hx * 280, Y = y => 140 - y / p.hy * 124; return K.l(36, 140, 320, 140, 'lm') + K.l(36, 10, 36, 140, 'lm') + p.pts.map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('') + K.l(X(p.x), 140, X(p.x), 12, 'lm d') + K.t(X(p.x), 156, p.x, 's tm') + K.c(X(p.x), Y(v.y), 7, 'ff') + [p.hy / 2, p.hy].map(y => K.t(30, Y(y) + 4, y, 's tm', 'end')).join('') + K.f(f, K.l(X(0), Y(p.b), X(p.hx), Y(p.m * p.hx + p.b), 'lg d')); },
    aviso: (v, p) => (v.y < p.m * p.x + p.b ? 'Queda por debajo de la tendencia.' : 'Queda por encima de la tendencia.'), bien: (v, p) => `La tendencia pasa cerca de ${p.m * p.x + p.b}.`,
  });
  // El punto que se sale de la tendencia.  params { pts: [[x, y]], raro, hx, hy }
  const PX = (p, q) => [40 + q[0] / p.hx * 264, 150 - q[1] / p.hy * 130];
  XG.marca('punto-raro', {
    sitios: p => p.pts.map(q => ({ x: PX(p, q)[0], y: PX(p, q)[1], w: 24, h: 24 })), cara: (K, p, i) => K.c(...PX(p, p.pts[i]), 5, 'fa'), alto: () => 176, nombre: (p, i) => `punto ${i + 1}`, fondo: K => K.l(30, 160, 320, 160, 'lm') + K.l(30, 8, 30, 160, 'lm'),
    sol: p => [p.raro], aviso: () => 'Ese sigue la tendencia de los demás, o falta uno: busca el que está lejos del grupo.', bien: p => p.ok, texto: p => `(${p.pts[p.raro].join(', ')})`, pie: 'Toca el punto que se sale.',
  });
  XG.renglones('signo-correlacion', { w: 92, x: 276 });
  XG.renglones('fuerza-r', { w: 116, x: 270 });
  XG.renglones('tercer-factor', { w: 130, x: 262 });
  XG.frases('causa-o-no');
  XG.ascensor('sube-nube', 60, 1, neutro);

  // ===================================================================================== Números y Sucesiones
  // Punto de una fracción en la recta.  params { n, d, hi }
  XG.figura('fraccion-recta', {
    ini: () => ({ k: 0 }), alto: () => 180, ms: 900, pie: 'Mueve el punto.', manijas: p => [{ k: 'k', min: 0, max: p.hi * p.partes, paso: 1, et: 'marcas' }], ok: (v, p) => v.k * p.d === p.n * p.partes, sol: p => ({ k: p.n * p.partes / p.d }), texto: p => `${p.n * p.partes / p.d} marcas`,
    dib(v, K, p, f) { const T = p.hi * p.partes, X = k => 30 + k / T * 280; let h = K.l(30, 60, 310, 60, 'gr'); for (let i = 0; i <= T; i++) h += K.l(X(i), i % p.partes ? 55 : 50, X(i), i % p.partes ? 65 : 70, 'lm') + (i % p.partes ? '' : K.t(X(i), 86, i / p.partes, 's')); return h + K.c(X(v.k), 60, 7, 'ff') + K.t(170, 24, p.et, 'b') + K.f(f, K.t(170, 110, `${N(v.k)} de ${p.partes}: ${N(v.k / p.partes)}`, 'b')); },
    aviso: (v, p) => (v.k * p.d < p.n * p.partes ? 'Ese punto vale menos.' : 'Ese punto vale más.'), bien: (v, p) => `${v.k} marcas de ${p.partes} por unidad.`,
  });
  // Exponente de una notación científica.  params { m, et, e, lo, hi }
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  XG.figura('coma-cientifica', {
    ini: () => ({ e: 0 }), alto: () => 170, ms: 900, pie: 'Mueve el exponente.', manijas: p => [{ k: 'e', min: p.lo, max: p.hi, paso: 1, et: 'exponente' }], ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }), texto: p => `${p.m} · 10${SUP(p.e)}`,
    dib(v, K, p, f) { const e = Math.round(v.e); return K.t(170, 40, p.et, 'B') + K.t(170, 84, `${p.m} · 10${SUP(e)}`, 'B ta') + K.f(f, K.t(170, 112, e === p.e ? 'son iguales' : 'no son iguales', 's tm')); },
    aviso: (v, p) => (Math.sign(v.e) !== Math.sign(p.e) ? 'Mira si el número es mayor que 10 o menor que 1.' : Math.abs(v.e) > Math.abs(p.e) ? 'Corriste la coma de más.' : 'A la coma le faltó correr.'), bien: (v, p) => `La coma corre ${Math.abs(p.e)} lugares.`,
  });
  XG.renglones('fraccion-decimal', { w: 76, x: 280 });
  XG.renglones('opera-cientifica', { w: 96, x: 272 });
  XG.frases('entre-los-dos');
  XG.renglones('a-que-conjunto', { w: 112, x: 270 });
  XG.ascensor('sube-fraccion', 100, 2, neutro);
  // Cuánto se cruzan dos grupos.  params { a, b, total, A, B, fuera }
  XG.figura('cruce-grupos', {
    ini: () => ({ k: 0 }), alto: () => 200, ms: 1000, pie: 'Mueve los que están en los dos.', manijas: p => [{ k: 'k', min: 0, max: Math.min(p.a, p.b), paso: 1, et: 'en los dos' }], ok: (v, p) => p.a + p.b - v.k + p.fuera === p.total, sol: p => ({ k: p.a + p.b + p.fuera - p.total }), texto: p => `${p.a + p.b + p.fuera - p.total}`,
    dib(v, K, p, f) { return K.r(20, 10, 300, 126, 'fn', 6) + K.c(130, 74, 50, 'fa') + K.c(210, 74, 50, 'fg') + K.t(28, 26, `${p.A}: ${p.a}`, 's ta', 'start') + K.t(312, 26, `${p.B}: ${p.b}`, 's tg', 'end') + K.t(170, 79, Math.round(v.k), 'b') + K.t(300, 128, p.fuera, 's tm') + K.f(f, K.t(112, 79, p.a - Math.round(v.k), 'b') + K.t(228, 79, p.b - Math.round(v.k), 'b')); },
    aviso(v, p) { const t = p.a + p.b - v.k + p.fuera; return t > p.total ? 'Así habría más personas que el total: se están contando dos veces.' : 'Así sobrarían personas sin ubicar.'; }, bien: (v, p) => `${p.a} + ${p.b} − ${v.k} + ${p.fuera} = ${p.total}.`,
  });
  // Zonas de dos conjuntos.  params { pide, zonas, mira: [por zona], ok }
  const ZN = [[104, 84, 'solo A'], [170, 84, 'A y B'], [236, 84, 'solo B'], [298, 146, 'fuera']];
  XG.marca('pinta-zona', {
    sitios: () => ZN.map(([x, y]) => ({ x, y, w: 44, h: 40 })), cara: (K, p, i, on) => K.t(ZN[i][0], ZN[i][1] + 6, on ? '✓' : '', 'b ta'), alto: () => 176, nombre: (p, i) => ZN[i][2], fondo: K => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(70, 30, 'A', 'b ta') + K.t(270, 30, 'B', 'b tg'),
    sol: p => p.zonas, aviso(on, p) { const i = on.findIndex((x, k) => x !== p.zonas.includes(k)); return p.mira[i]; }, bien: p => p.ok, texto: p => p.zonas.map(i => ZN[i][2]).join('; '), pie: 'Toca todas las zonas que cumplen.',
  });
  XG.rotula('llena-zonas', {
    slots: () => [{ x: 102, y: 84, w: 50, h: 38 }, { x: 170, y: 84, w: 46, h: 38 }, { x: 238, y: 84, w: 50, h: 38 }, { x: 290, y: 146, w: 50, h: 34 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${ZN[i][2]}: ${m}`).join('; '), alto: () => 176, fondo: (K, p) => K.r(12, 8, 316, 160, 'fn', 8) + K.c(134, 84, 62, 'fa') + K.c(206, 84, 62, 'fg') + K.t(66, 28, p.A, 's ta') + K.t(274, 28, p.B, 's tg'),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok,
  });
  XG.renglones('cuantos-conjunto', { w: 64, x: 284 });
  XG.frases('verdad-conjuntos');
  XG.ascensor('sube-conjunto', 60, 1, neutro);
  // Qué término vale lo pedido.  params { a, d (suma) | r (razón), meta, max }
  const term = (p, n) => (p.r ? p.a * p.r ** (n - 1) : p.a + p.d * (n - 1)), cual = p => { let n = 1; while (n < p.max && Math.abs(term(p, n) - p.meta) > 1e-9) n++; return n; };
  XG.figura('que-termino', {
    ini: () => ({ n: 1 }), alto: () => 176, ms: 900, pie: 'Mueve el lugar.', manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'lugar' }], ok: (v, p) => Math.abs(term(p, v.n) - p.meta) < 1e-9, sol: p => ({ n: cual(p) }), texto: p => `el lugar ${cual(p)}`,
    dib(v, K, p, f) { const n = Math.round(v.n); return [1, 2, 3].map(i => K.r(28 + (i - 1) * 62, 30, 54, 38, 'fa', 5) + K.t(55 + (i - 1) * 62, 55, N(term(p, i)), 'b')).join('') + K.t(224, 55, '…', 'b') + K.r(246, 30, 66, 38, 'ff', 5) + K.t(279, 55, p.meta, 'b') + K.t(279, 84, `lugar ${n}`, 's tm') + K.f(f, K.t(170, 110, `en el lugar ${n} está ${N(term(p, n))}`, 's')); },
    aviso(v, p) { return `En el lugar ${v.n} está ${N(term(p, v.n))}.`; }, bien: (v, p) => `En el lugar ${v.n} está ${p.meta}.`,
  });
  XG.renglones('suma-o-multiplica', { w: 108, x: 272 });
  XG.renglones('se-acerca-a', { w: 76, x: 280 });
  XG.renglones('lugar-lejano', { w: 76, x: 280 });
  XG.frases('tiene-limite');
  // Cuántas mitades hasta que falte a lo sumo 1/tope.  params { tope, max }
  XG.figura('mitades-faltan', {
    ini: () => ({ n: 0 }), alto: () => 176, ms: 1000, pie: 'Mueve cuántos pasos.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'pasos' }], ok: (v, p) => v.n === Math.ceil(Math.log2(p.tope)), sol: p => ({ n: Math.ceil(Math.log2(p.tope)) }), texto: p => `${Math.ceil(Math.log2(p.tope))} pasos`,
    dib(v, K, p, f) { const n = Math.round(v.n); return K.l(30, 60, 310, 60, 'lm') + K.t(30, 84, '0', 's') + K.t(310, 84, 'meta', 's') + [1, 2, 3].map(i => K.c(30 + 280 * (1 - 0.5 ** i), 60, 4, 'fa')).join('') + K.f(f, K.r(30, 54, 280 * (1 - 0.5 ** n), 12, 'fg', 2) + K.t(170, 110, n ? `falta 1/${2 ** n}` : 'falta todo', 'b')); },
    aviso: (v, p) => (2 ** v.n < p.tope ? `Con ${v.n} todavía falta ${v.n ? `1/${2 ** v.n}` : 'todo'}.` : 'Ya alcanzaba con menos pasos.'), bien: (v) => `Falta 1/${2 ** v.n}.`,
  });
  XG.ascensor('sube-sucesion', 100, 2, neutro);

  // ======================================================================================== Ciencia y Sociedad
  XG.renglones('riesgo-grupos', { w: 84, x: 278 });
  XG.renglones('solida-o-no', { w: 100, x: 276 });
  XG.frases('buena-evidencia');
  // Huella: cuántos para compensar.  params { gasta, cada, max, et, u }
  XG.figura('compensa-justo', {
    ini: () => ({ n: 0 }), alto: () => 170, ms: 900, pie: 'Mueve la cantidad.', manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: p.et }], ok: (v, p) => v.n * p.cada === p.gasta, sol: p => ({ n: p.gasta / p.cada }), texto: p => `${p.gasta / p.cada} ${p.et}`,
    dib(v, K, p, f) { const u = 270 / (p.max * p.cada), n = Math.round(v.n), w = p.cada * u; return K.r(30, 22, p.gasta * u, 26, 'ff', 2) + K.t(34, 40, `${p.gasta} ${p.u}`, 's', 'start') + Array.from({ length: n }, (_, i) => K.r(30 + i * (f ? w : 5), 58, f ? Math.max(2, w - 1) : 4, 26, 'fa', 1)).join('') + K.f(f, K.t(170, 104, `${n} · ${p.cada} = ${n * p.cada} ${p.u}`, 'b')); },
    aviso: (v, p) => (v.n * p.cada < p.gasta ? 'No alcanza.' : 'Sobra: se puede con menos.'), bien: (v, p) => `${v.n} por ${p.cada}: ${p.gasta} ${p.u}.`,
  });
  XG.ascensor('sube-evidencia', 100, 2, neutro);
})();
;
//#archivo js/games/inferir-escena.js
// Ejercicios de lectura sobre la hoja · Preicfes «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir). Van por datos.
{
  const { esc, completo, hoja, zona, zonas, toca } = HOJA;
  // Dos pistas arriba y, debajo, lo que juntas permiten saber. Sobran fichas: detalles y conclusiones que se pasan.
  zonas('suma-pistas', {
    varias: true, rot: (p, i) => ['pista', 'deducción'][i],
    escena: p => `${hoja(p, { nums: p.nums })}<div class="hj-marco"><small>dos pistas del texto</small>${zona(0, 'las pistas', '', 'las pistas')}</div><div class="hj-marco"><small>entonces se puede saber que…</small>${zona(1, 'la deducción', '', 'la deducción')}</div>${completo(p.doc)}`,
    ayuda: 'Lleva arriba las dos pistas y abajo lo que juntas permiten saber. Sobran fichas.',
  });
  // Se tachan las palabras que opinan; lo que queda es el hecho.
  const trozos = p => p.texto.split('|');
  toca('quita-opinion', {
    modo: 'tacha', claves: p => trozos(p).map((_, i) => i).filter(i => i % 2),
    texto: p => `Queda: ${trozos(p).filter((_, i) => !p.va.includes(i)).join('').replace(/\s+/g, ' ').replace(/ ([,.;])/g, '$1').trim()}`,
    ayuda: 'Toca una palabra para tacharla; otro toque la devuelve.',
    escena: (p, T) => `<article class="hj-hoja hj-orden"><p>${trozos(p).map((t, i) => (i % 2 ? T(i, t) : esc(t))).join('')}</p></article>${completo(p.doc)}`,
  });
}
;
//#archivo js/games/ingles-base-escena.js
// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): huecos de gramática sobre la hoja y tres
// escenas que se mueven (un número, un reloj y un gato que cambia de lugar). Ninguna dice la respuesta mientras se responde.
// Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   llena-hueco    params { lineas: [[antes, después]], fichas, va, mira, doc }
//   numero-ingles  params { n }                       v { t, u }  decenas y unidades
//   reloj-ingles   params { h, m }                    v { h, m }  hora y minutos
//   pon-gato       params { meta: 'on' | 'under' | 'next' | 'in' }   v { p }
(() => {
  const { esc, completo, zona, zonas } = HOJA;
  zonas('llena-hueco', {
    rot: (p, i) => `hueco ${i + 1}`,
    escena: p => `<div class="hj-pares">${p.lineas.map(([a, b], i) => `<p>${esc(a)} ${zona(i, '…', 'en-linea', `hueco ${i + 1}`)} ${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Lleva a cada hueco la palabra que completa la oración. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------------ el número
  XG.figura('numero-ingles', {
    ini: () => ({ t: 0, u: 0 }), alto: () => 236, ms: 1000, pie: 'Mueve las decenas y las unidades.',
    manijas: () => [{ k: 't', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }],
    ok: (v, p) => v.t * 10 + v.u === p.n, sol: p => ({ t: Math.floor(p.n / 10), u: p.n % 10 }), texto: p => `Es el ${p.n}`,
    dib(v, K, p, f) {
      let h = K.r(96, 12, 66, 88, 'fc', 10) + K.r(178, 12, 66, 88, 'fc', 10) + K.t(129, 70, v.t, 'B') + K.t(211, 70, v.u, 'B');
      return h + (f >= 1 ? K.t(170, 128, v.t * 10 + v.u === p.n ? 'ese es' : 'no es ese', `s ${v.t * 10 + v.u === p.n ? 'to' : 'tg'}`) : '');
    },
    lee: v => `${v.t * 10 + v.u}`,
    aviso: (v, p) => (v.t === p.n % 10 && v.u === Math.floor(p.n / 10) ? 'Las cifras quedaron al revés: en inglés se dicen primero las decenas.' : v.t !== Math.floor(p.n / 10) ? 'Revisa la primera palabra: dice las decenas.' : 'Revisa la última palabra: dice las unidades.'),
    bien: (v, p) => `Armaste el ${p.n}.`,
  });

  // ------------------------------------------------------------------------------------------------------ el reloj
  const reloj = (K, h, m) => {
    let s = K.c(170, 96, 84, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 96, 68, 90 - i * 30); s += K.t(x, y + 4, i, 's tm'); }
    s += K.l(170, 96, ...K.at(170, 96, 40, 90 - ((h % 12) + m / 60) * 30), 'la gr') + K.l(170, 96, ...K.at(170, 96, 56, 90 - m * 6), 'lg gr');
    return s + K.c(170, 96, 4, 'fA');
  };
  const dice = v => `${v.h}:${String(v.m).padStart(2, '0')}`;
  XG.figura('reloj-ingles', {
    ini: () => ({ h: 12, m: 0 }), alto: () => 288, ms: 1200, pie: 'Mueve la hora y los minutos.',
    manijas: () => [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }],
    ok: (v, p) => v.h === p.h && v.m === p.m, sol: p => ({ h: p.h, m: p.m }), texto: p => `Son las ${dice(p)}`,
    dib(v, K, p, f) { return reloj(K, v.h, v.m) + (f >= 1 ? K.t(300, 24, v.h === p.h && v.m === p.m ? 'esa es' : 'no es esa', `s ${v.h === p.h && v.m === p.m ? 'to' : 'tg'}`, 'end') : ''); },
    lee: v => dice(v),
    aviso: (v, p) => (v.m !== p.m ? (p.m === 30 ? 'Revisa los minutos: «half» es la media hora.' : p.m === 15 ? 'Revisa los minutos: «quarter» son quince.' : 'Revisa los minutos.') : 'Los minutos están bien: revisa la hora.'),
    bien: (v, p) => `Marcaste las ${dice(p)}.`,
  });

  // ------------------------------------------------------------------------------------------------------ el gato
  const LUGAR = ['on', 'under', 'next', 'in'];
  const SITIO = [[160, 78], [160, 150], [272, 150], [56, 134]], CASA = [170, 26];
  const sitio = i => SITIO[i] || CASA;
  const gato = (K, x, y) => K.p([[x - 13, y - 12], [x - 10, y - 24], [x - 3, y - 15]], 'fg') + K.p([[x + 13, y - 12], [x + 10, y - 24], [x + 3, y - 15]], 'fg') + K.c(x, y - 6, 14, 'fg') + K.c(x - 5, y - 9, 1.8, 'fk') + K.c(x + 5, y - 9, 1.8, 'fk') + K.l(x - 4, y - 1, x + 4, y - 1, 'lm');
  const NOMBRE = { on: 'on the table', under: 'under the table', next: 'next to the table', in: 'in the box' };
  XG.figura('pon-gato', {
    ini: () => ({ p: -1 }), alto: () => 196, ms: 1000, pie: 'Arrastra el gato a su lugar.',
    manijas: () => [{ k: 'p', min: -1, max: 3, paso: 1, r: 18, en: v => sitio(v.p).map((c, i) => c - (i ? 6 : 0)),
      de: (x, y) => { let best = -1, d = 1e9; [CASA, ...SITIO].forEach((s, i) => { const q = Math.hypot(s[0] - x, s[1] - 6 - y); if (q < d) { d = q; best = i - 1; } }); return best; } }],
    ok: (v, p) => v.p === LUGAR.indexOf(p.meta), sol: p => ({ p: LUGAR.indexOf(p.meta) }), texto: p => `The cat is ${NOMBRE[p.meta]}`,
    dib(v, K, p, f) {
      // Mesa, caja y piso; el gato va donde está la manija.
      let h = K.l(10, 168, 330, 168, 'lm') + K.r(100, 86, 120, 10, 'fa', 3) + K.l(110, 96, 110, 168, 'la gr') + K.l(210, 96, 210, 168, 'la gr');
      h += gato(K, ...sitio(v.p));
      h += K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'table', 's tm');
      return h + (f >= 1 ? K.t(330, 20, v.p === LUGAR.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === LUGAR.indexOf(p.meta) ? 'to' : 'tg'}`, 'end') : '');
    },
    lee: v => (v.p < 0 ? '' : 'gato puesto'),
    aviso: (v, p) => ({ on: '«On» es encima, tocando la superficie.', under: '«Under» es debajo.', next: '«Next to» es al lado.', in: '«In» es dentro de algo.' }[p.meta]),
    bien: (v, p) => `The cat is ${NOMBRE[p.meta]}.`,
  });
})();
;
//#archivo js/games/ingles-verbos-escena.js
// Preicfes · Inglés · mundo base «El Verbo Paso a Paso» (spec 2026-11-30-preicfes-en-verbos): un verbo que cambia al mover la
// perilla, una semana para elegir la palabra de frecuencia y una línea del tiempo donde se pone la oración. Ninguna dice la
// respuesta mientras se responde. Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   pon-verbo     params { filas: [{ antes, topes, va, despues }], mira, doc }   (HOJA.regla)
//   frecuencia    params { dias: [7 marcas 0/1], meta, quien }       v { a }  never · sometimes · usually · always
//   linea-tiempo  params { frase, meta }                              v { p }  in the past · usually · right now
(() => {
  const { completo, regla } = HOJA;
  regla('pon-verbo', { tras: p => completo(p.docs || p.doc) });

  // ------------------------------------------------------------------------------------------------------ la frecuencia
  const ADV = ['never', 'sometimes', 'usually', 'always'];
  const DIAS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  XG.figura('frecuencia', {
    ini: () => ({ a: -1 }), alto: () => 200, ms: 1000, pie: 'Mueve la perilla hasta la palabra de la semana.',
    manijas: () => [{ k: 'a', min: -1, max: 3, paso: 1, et: 'qué tan seguido', rot: v => (v.a < 0 ? '?' : String(v.a + 1)) }],
    ok: (v, p) => v.a === ADV.indexOf(p.meta), sol: p => ({ a: ADV.indexOf(p.meta) }), texto: p => `La palabra es «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.t(170, 20, p.quien, 's ta');
      DIAS.forEach((d, i) => { const x = 14 + i * 45; h += K.r(x, 32, 40, 50, p.dias[i] ? 'fa' : 'fc', 8) + K.t(x + 20, 50, d, 's tm') + (p.dias[i] ? K.t(x + 20, 72, '✓', 'b') : ''); });
      h += K.t(170, 112, v.a < 0 ? '?' : ADV[v.a], 'B');
      return h + (f >= 1 ? K.t(170, 134, v.a === ADV.indexOf(p.meta) ? 'esa es' : 'no es esa', `s ${v.a === ADV.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.a < 0 ? '' : ADV[v.a]),
    aviso: (v, p) => (v.a > ADV.indexOf(p.meta) ? 'Esa palabra habla de más veces de las que muestra la semana.' : 'Esa palabra habla de menos veces de las que muestra la semana.'),
    bien: (v, p) => `Con esa semana va «${p.meta}».`,
  });

  // ------------------------------------------------------------------------------------------------------ la línea del tiempo
  const CUANDO = ['in the past', 'usually', 'right now'];
  const X = [62, 170, 278], CASA = [170, 62], sitio = i => (i < 0 ? CASA : [X[i], 112]);
  XG.figura('linea-tiempo', {
    ini: () => ({ p: -1 }), alto: () => 186, ms: 1000, pie: 'Arrastra la marca al momento de la oración.',
    manijas: () => [{ k: 'p', min: -1, max: 2, paso: 1, r: 14, en: v => sitio(v.p), de: (x, y) => { let best = -1, d = 1e9; [-1, 0, 1, 2].forEach(i => { const [a, b] = sitio(i), q = Math.hypot(a - x, b - y); if (q < d) { d = q; best = i; } }); return best; } }],
    ok: (v, p) => v.p === CUANDO.indexOf(p.meta), sol: p => ({ p: CUANDO.indexOf(p.meta) }), texto: p => `Va en «${p.meta}»`,
    dib(v, K, p, f) {
      let h = K.r(10, 8, 320, 28, 'fc', 8) + K.t(170, 27, p.frase, 's ta') + K.l(30, 112, 310, 112, 'lm');
      X.forEach((x, i) => { h += K.c(x, 112, 7, 'fa') + K.t(x, 146, CUANDO[i], 's'); });
      const [a, b] = sitio(v.p); h += K.c(a, b, 12, 'fg');
      return h + (f >= 1 ? K.t(170, 174, v.p === CUANDO.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === CUANDO.indexOf(p.meta) ? 'to' : 'tg'}`) : '');
    },
    lee: v => (v.p < 0 ? '' : CUANDO[v.p]),
    aviso: () => 'Mira la forma del verbo y las palabras de tiempo de la oración.',
    bien: (v, p) => `La oración habla de «${p.meta}».`,
  });
})();
;
//#archivo js/games/cuadrados-pitagoras.js
// Los cuadrados de Pitágoras (Preuniversitario UdeA, pu-ge-2; spec 2026-11-18-preuda-geometria): un triángulo
// rectángulo en una cuadrícula con sus catetos sueltos (se arrastran sus puntas, de 1 en 1). Sobre cada cateto crece
// su cuadrado entero (con sus casillas), y abajo una tira junta las casillas de los dos: esa es el área del cuadrado de la hipotenusa. Hay que
// lograr que esa área sea la pedida (25 → la hipotenusa mide 5). Así aparecen las ternas 3-4-5, 6-8-10 y 5-12-13.
// params = { rounds: [{ c2 }], max? }   state = { rounds: [{ a, b }] }   (a: cateto horizontal; b: vertical)
GAMES['cuadrados-pitagoras'] = (() => {
  const root = n => (Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : `√${n}`);
  const game = roundsGame({
    aspect: 1.42,
    init: () => ({ a: 2, b: 1 }),
    ok: (s, r) => s.a * s.a + s.b * s.b === r.c2,
    solution: (r, P) => { const m = game.size(r, P); for (let a = 1; a <= m; a++) for (let b = a; b <= m; b++) if (a * a + b * b === r.c2) return `${a}² + ${b}² = ${r.c2}: catetos ${a} y ${b}, hipotenusa ${root(r.c2)}`; return ''; },
    prompt: r => `Arma un triángulo rectángulo con hipotenusa ${root(r.c2)}`,
    foot: (r, s) => (s.a * s.a + s.b * s.b === r.c2 ? 'El cuadrado de la hipotenusa es la suma de los otros dos' : `El cuadrado de la hipotenusa debe tener ${r.c2} casillas`),
    // La cuadrícula se ajusta a la ronda: el triángulo va arriba a la derecha del ángulo recto y cada cuadrado crece
    // entero hacia afuera (el del cateto horizontal hacia abajo, el del vertical hacia la izquierda).
    layout(G) { G.oxy = () => { const m = game.size(G.r, G.params), top = 104, bot = G.H - 84, u = Math.min((G.W - 24) / (2 * m), (bot - top) / (2 * m)); return { m, u, ox: G.W / 2, oy: top + m * u + (bot - top - 2 * m * u) / 2 }; }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r, s } = G, { m, u, ox, oy } = G.oxy(), c2 = s.a * s.a + s.b * s.b, ok = !VELO.on && c2 === r.c2;
      G.u = u; G.ox = ox; G.oy = oy; G.m = m;
      // Cuadrícula tenue en la zona del triángulo.
      p.stroke(C.line); p.strokeWeight(1); for (let i = 0; i <= m; i++) { p.line(ox + i * u, oy, ox + i * u, oy - m * u); p.line(ox, oy - i * u, ox + m * u, oy - i * u); }
      // Los dos cuadrados, con sus casillas.
      const sq = (x, y, n, col, txt) => {
        const c = p.color(col); c.setAlpha(110); p.noStroke(); p.fill(c); p.rect(x, y, n * u, n * u);
        p.stroke(col); p.strokeWeight(1); for (let i = 0; i <= n; i++) { p.line(x + i * u, y, x + i * u, y + n * u); p.line(x, y + i * u, x + n * u, y + i * u); }
        p.strokeWeight(2.5); p.noFill(); p.rect(x, y, n * u, n * u);
        if (n * u >= 34) TK.label(p, C, txt, x + n * u / 2, y + n * u / 2, C.ink, 13, n * u - 4);
      };
      sq(ox, oy, s.a, C.sky, `${s.a * s.a}`); sq(ox - s.b * u, oy - s.b * u, s.b, C.coral, `${s.b * s.b}`);
      // El triángulo.
      const col = G.locked ? (ok ? C.ok : C.bad) : ok ? C.ok : C.ink, t = p.color(C.sun); t.setAlpha(70);
      p.fill(t); p.stroke(col); p.strokeWeight(3); p.triangle(ox, oy, ox + s.a * u, oy, ox, oy - s.b * u);
      p.noFill(); p.stroke(C.mute); p.strokeWeight(1.5); p.rect(ox, oy - 8, 8, 8);
      TK.label(p, C, ok ? root(c2) : `√${c2}`, ox + s.a * u / 2 + 22, oy - s.b * u / 2 - 14, ok ? C.ok : C.N, 14, 70);
      G.ka = { x: ox + s.a * u, y: oy }; G.kb = { x: ox, y: oy - s.b * u };
      GEO.knob(p, C, G.ka.x, G.ka.y, C.sky); GEO.knob(p, C, G.kb.x, G.kb.y, C.coral);
      // La tira: las casillas de los dos cuadrados, juntas, frente a las que se piden.
      const y = G.H - 64, w = G.W - 40, k = w / Math.max(r.c2, c2, 1);
      p.noStroke(); p.fill(C.sky); p.rect(20, y, s.a * s.a * k, 16, 3); p.fill(C.coral); p.rect(20 + s.a * s.a * k, y, s.b * s.b * k, 16, 3);
      p.noFill(); p.stroke(ok ? C.ok : C.ink); p.strokeWeight(2); p.rect(20, y - 3, r.c2 * k, 22, 4);
      TK.label(p, C, `${s.a}² + ${s.b}² = ${s.a * s.a} + ${s.b * s.b} = ${c2}`, G.W / 2, y + 32, ok ? C.ok : C.mute, 13, w);
    },
    press(G, x, y) { const near = k => Math.hypot(x - k.x, y - k.y) < 26; G.grab = near(G.ka) ? 'a' : near(G.kb) ? 'b' : null; return !!G.grab; },
    drag(G, x, y) {
      if (!G.grab) return false;
      const m = G.m, v = Math.max(1, Math.min(m, Math.round(G.grab === 'a' ? (x - G.ox) / G.u : (G.oy - y) / G.u)));
      if (v !== G.s[G.grab]) { G.s[G.grab] = v; G.touch(); }
      return true;
    },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.ka.x, y: G.ka.y }, to: { x: G.ka.x + 3 * G.u, y: G.ka.y }, text: 'Arrastra las puntas de los catetos', ty: 106 }),
    peek: G => ({ ka: G.ka, kb: G.kb, u: G.u }),
  });
  // Lado de la cuadrícula de una ronda: lo justo para que quepan sus catetos (y uno más, para pasarse).
  game.size = (r, P) => Math.min(P.max || 12, Math.ceil(Math.sqrt(r.c2)) + 1);
  return game;
})();
;
//#archivo js/games/apunta-chorro.js
// Apunta el chorro (Álgebra, parábola y vértice; juego dinámico de alg-4a; spec 2026-11-21-dinamicos-mundos-altos):
// la fuente de Caro. Cada reto da la fórmula del chorro; hay que tocar en la cuadrícula el punto donde da la vuelta
// (el vértice) y luego «Lanzar»: el agua sale y, si el vértice está bien, pasa justo por la linterna. La fórmula puede
// venir armada, y = a(x − h)² + k, o sin armar (hay que completar el cuadrado o usar h = −b ÷ 2a).
// params = { rounds: [{ title, items: [{ a, h, k, std?: true }] }], lives? }   state = { done: [n] }
// La cuadrícula va de x = −5 a 5 y de y = −1 a 9.

GAMES['apunta-chorro'] = (() => {
  const sg = (v, first) => (v < 0 ? (first ? '-' : ' - ') : first ? '' : ' + ');
  const co = (c, first) => `${sg(c, first)}${Math.abs(c) === 1 ? '' : Math.abs(c)}`;
  const tex = it => {
    if (!it.std) return `y = ${it.a === 1 ? '' : it.a === -1 ? '-' : it.a}${it.h ? `(x ${it.h < 0 ? '+' : '-'} ${Math.abs(it.h)})^2` : 'x^2'}${it.k ? `${sg(it.k)}${Math.abs(it.k)}` : ''}`;
    const b = -2 * it.a * it.h, c = it.a * it.h * it.h + it.k;
    return `y = ${co(it.a, true)}x^2${b ? `${co(b)}x` : ''}${c ? `${sg(c)}${Math.abs(c)}` : ''}`;
  };
  return questGame({
    aspect: 1.4,
    init: () => ({ pt: null }),
    ok: (s, it) => !!s.pt && s.pt[0] === it.h && s.pt[1] === it.k,
    answer: it => ({ pt: [it.h, it.k] }),
    solution: it => `$${tex(it)}$: vértice $(${it.h}, ${it.k})$`,
    prompt: it => `$${tex(it)}$`,
    foot: (it, s) => (s.pt ? 'Toca «Lanzar» para soltar el agua' : 'Toca el punto donde el chorro da la vuelta'),
    no: (it, s) => (s.pt[0] !== it.h ? 'El chorro da la vuelta en otro x' : 'La altura del vértice es otra'),
    layout(G) {
      G.btn = { x: G.W / 2 - 60, y: G.bottom - 38, w: 120, h: 34 };
      const u = Math.min((G.W - 30) / 10, (G.btn.y - G.top - 16) / 10);
      G.grid = { u, x0: G.W / 2, y0: G.top + 8 + 9 * u };
      G.at = (x, y) => [G.grid.x0 + x * u, G.grid.y0 - y * u];
    },
    draw(G) {
      const { p, C, s, item: it } = G, { u } = G.grid;
      p.stroke(C.line); p.strokeWeight(1);
      for (let x = -5; x <= 5; x++) p.line(...G.at(x, -1), ...G.at(x, 9));
      for (let y = -1; y <= 9; y++) p.line(...G.at(-5, y), ...G.at(5, y));
      p.stroke(C.ink); p.strokeWeight(2); p.line(...G.at(-5, 0), ...G.at(5, 0)); p.line(...G.at(0, -1), ...G.at(0, 9));
      p.noStroke(); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(9); p.textAlign(p.CENTER, p.CENTER);
      for (let x = -4; x <= 4; x += 2) if (x) p.text(negTxt(x), G.at(x, 0)[0], G.at(x, 0)[1] + 9);
      for (let y = 2; y <= 8; y += 2) p.text(y, G.at(0, y)[0] - 9, G.at(0, y)[1]);
      if (G.solved) {   // el chorro: la parábola, recortada a la cuadrícula
        p.noFill(); p.stroke(C.sky); p.strokeWeight(3.5); p.beginShape();
        for (let x = -5; x <= 5.001; x += 0.1) { const y = it.a * (x - it.h) ** 2 + it.k; if (y >= -1 && y <= 9) p.vertex(...G.at(x, y)); }
        p.endShape();
      }
      if (s.pt) { const [x, y] = G.at(...s.pt); drawDot(p, C, x, y, 12, G.solved ? C.ok : C.sun); drawPill(p, C, `(${negTxt(s.pt[0])}, ${negTxt(s.pt[1])})`, x, y - 18, G.solved ? C.ok : C.sun, 11); }
      drawBtn(p, C, G.btn, 'Lanzar', G.solved, G.solved ? C.ok : s.pt ? C.coral : C.line);
    },
    press(G, x, y) {
      if (hitBox(G.btn, x, y)) { if (G.s.pt) G.submit(); return true; }
      const { u, x0, y0 } = G.grid, gx = Math.round((x - x0) / u), gy = Math.round((y0 - y) / u);
      if (gx < -5 || gx > 5 || gy < -1 || gy > 9) return false;
      G.s.pt = [gx, gy]; G.api.sfx?.tap?.();
      return true;
    },
    peek: G => { const q = (x, y) => { const [a, b] = G.at(x, y); return { x: a - 2, y: b - 2, w: 4, h: 4 }; }; return { solve: [q(G.item.h, G.item.k), G.btn], wrongs: [q(G.item.h + 1, G.item.k), G.btn] }; },
  });
})();
;
//#archivo js/games/donde-cae.js
// ¿Dónde cae el agua? (Álgebra, ecuaciones cuadráticas; juego dinámico de alg-4; spec 2026-11-21-dinamicos-mundos-altos):
// la boquilla de la fuente está en x = 0 y el agua solo cae hacia adelante. El agua toca el suelo donde la altura vale
// cero: en las raíces de la ecuación. Se ponen baldes en las marcas del suelo donde va a caer y luego «Abrir el agua».
// Como en el video, a veces una raíz no sirve (queda detrás de la boquilla), a veces hay una sola (raíz doble) y a
// veces el agua no toca el suelo nunca (no hay raíces reales): entonces no se pone ningún balde.
// params = { rounds: [{ title, items: [{ eq (TeX), roots: [raíces reales] }] }], lives? }   state = { done: [n] }
// Las marcas van de 1 a 8.

GAMES['donde-cae'] = (() => {
  const valid = it => [...new Set(it.roots.filter(r => r > 0))].sort((a, b) => a - b);
  const picked = s => s.on.map((v, i) => (v ? i + 1 : 0)).filter(Boolean);
  return questGame({
    aspect: 1.15,
    init: () => ({ on: Array(8).fill(false) }),
    ok: (s, it) => picked(s).join() === valid(it).join(),
    answer: it => ({ on: Array.from({ length: 8 }, (_, i) => valid(it).includes(i + 1)) }),
    solution: it => `$${it.eq}$: ${valid(it).length ? `cae en ${valid(it).join(' y ')}` : 'no cae adelante'}`,
    prompt: it => `$${it.eq}$`,
    foot: () => 'Pon un balde donde cae el agua (adelante de la boquilla) y abre',
    no: (it, s) => { const v = valid(it), g = picked(s); return g.some(x => !v.includes(x)) ? (it.roots.length ? 'Ahí la altura no vale cero' : 'Esta ecuación no tiene raíces reales: el agua no toca el suelo') : it.roots.some(r => r <= 0) && !v.length ? 'La raíz queda detrás de la boquilla' : 'Falta un balde'; },
    layout(G) {
      G.btn = { x: G.W / 2 - 74, y: G.bottom - 40, w: 148, h: 34 };
      const y = G.btn.y - 54, step = (G.W - 60) / 8;
      G.gy = y; G.mark = i => ({ x: 30 + i * step - step / 2 + 4, y: y - 30, w: step - 8, h: 50 }); G.X = i => 30 + i * step;
    },
    draw(G) {
      const { p, C, W, s, item: it } = G, y = G.gy;
      p.stroke(C.ink); p.strokeWeight(3); p.line(14, y, W - 14, y);
      // La boquilla en 0.
      p.noStroke(); p.fill(C.mute); p.rect(G.X(0) - 7, y - 22, 14, 22, 3); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(10); p.textAlign(p.CENTER, p.CENTER); p.text('0', G.X(0), y + 12);
      for (let i = 1; i <= 8; i++) {
        const x = G.X(i), on = s.on[i - 1];
        p.stroke(C.ink); p.strokeWeight(2); p.line(x, y - 5, x, y + 5);
        p.noStroke(); p.fill(on ? C.N : C.mute); p.textStyle(p.BOLD); p.textSize(11); p.text(i, x, y + 14);
        if (on) { const good = G.solved; p.fill(good ? C.ok : C.sky); p.quad(x - 12, y - 22, x + 12, y - 22, x + 8, y - 3, x - 8, y - 3); }
      }
      if (G.solved) for (const r of valid(it)) {   // el chorro hasta cada balde
        p.noFill(); p.stroke(C.sky); p.strokeWeight(3); p.beginShape();
        for (let t = 0; t <= 1.001; t += 0.05) p.vertex(G.X(0) + (G.X(r) - G.X(0)) * t, y - 22 - Math.sin(Math.PI * t) * Math.min(120, G.gy - G.top - 30));
        p.endShape();
      }
      if (G.solved && !valid(it).length) { p.noStroke(); p.fill(C.ok); p.textStyle(p.BOLD); fitText(p, it.roots.length ? 'La raíz queda detrás: ningún balde' : 'Sin raíces reales: ningún balde', W / 2, G.top + 30, W - 20, 14); }
      drawBtn(p, C, G.btn, 'Abrir el agua', G.solved, G.solved ? C.ok : C.coral);
    },
    press(G, x, y) {
      if (hitBox(G.btn, x, y)) { G.submit(); return true; }
      for (let i = 1; i <= 8; i++) if (hitBox(G.mark(i), x, y)) { G.s.on[i - 1] = !G.s.on[i - 1]; G.api.sfx?.tap?.(); return true; }
      return false;
    },
    peek: G => { const v = valid(G.item), off = G.s.on.map((on, i) => (on !== v.includes(i + 1) ? i + 1 : 0)).filter(Boolean); return { solve: [...off.map(i => G.mark(i)), G.btn], wrongs: [G.mark(v.includes(8) ? 7 : 8), G.btn] }; },
  });
})();
;
//#archivo js/games/lirios-laguna.js
// Los lirios de la laguna (Álgebra, función exponencial; juego dinámico de alg-71; spec
// 2026-11-21-dinamicos-mundos-altos): como en el video, los lirios se duplican cada día y un día dado cubren toda la
// laguna. La pregunta va hacia atrás: ¿qué día estaba medio llena, o a la cuarta parte, o con tantos lirios? Con
// «◀ día» y «día ▶» se mueve el calendario y la laguna se dibuja como estaba ese día; con «Este día» se responde.
// La sorpresa del video: la mitad no está a medio camino, sino un solo día antes.
// params = { rounds: [{ title, items: [{ full, ask: 'half' | 'quarter' | 'eighth' | número de lirios }] }], lives? }
// state = { done: [n] }      (el día `full` hay 2^full lirios y la laguna está llena)

GAMES['lirios-laguna'] = (() => {
  const back = { half: 1, quarter: 2, eighth: 3 };
  const dayOf = it => (typeof it.ask === 'number' ? Math.round(Math.log2(it.ask)) : it.full - back[it.ask]);
  const askTxt = it => (typeof it.ask === 'number' ? `tenía ${it.ask} lirios` : it.ask === 'half' ? 'estaba medio llena' : it.ask === 'quarter' ? 'estaba a la cuarta parte' : 'estaba a la octava parte');
  return questGame({
    aspect: 1.3,
    init: it => ({ day: it.full }),
    ok: (s, it) => s.day === dayOf(it),
    answer: it => ({ day: dayOf(it) }),
    solution: it => `Llena el día ${it.full}: ${askTxt(it)} el día ${dayOf(it)}`,
    prompt: it => `Se llena el día ${it.full}. ¿Qué día ${askTxt(it)}?`,
    foot: () => 'Cada día hacia atrás hay la mitad de lirios',
    no: (it, s) => (s.day < dayOf(it) ? 'Ese día había menos lirios' : 'Ese día había más lirios'),
    layout(G) {
      const w = (G.W - 24 - 2 * 8) / 3, y = G.bottom - 42; G.btn = [0, 1, 2].map(i => ({ x: 12 + i * (w + 8), y, w, h: 36 }));
      const side = Math.min(G.W - 60, y - G.top - 44); G.pond = { x: G.W / 2 - side / 2, y: G.top + 8, s: side };
    },
    draw(G) {
      const { p, C, W, s, item: it } = G, q = G.pond, cells = 64 * 2 ** (s.day - it.full), n = 8, cs = q.s / n;
      p.noStroke(); p.fill(shade(C.sky, 0.55)); p.rect(q.x, q.y, q.s, q.s, 14);
      // 64 casillas: se llenan por columnas (así la mitad y la cuarta parte se ven de un vistazo).
      for (let i = 0; i < 64; i++) {
        const c = Math.floor(i / n), r = i % n, f = Math.max(0, Math.min(1, cells - i));
        if (f <= 0) break;
        p.fill(G.solved ? C.ok : C.mint); p.circle(q.x + c * cs + cs / 2, q.y + r * cs + cs / 2, (cs - 4) * Math.sqrt(f));
      }
      p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
      fitText(p, `Día ${s.day}`, W / 2, q.y + q.s + 14, W - 20, 16);
      drawBtn(p, C, G.btn[0], '◀ día', false, C.cream); drawBtn(p, C, G.btn[1], 'día ▶', false, C.cream); drawBtn(p, C, G.btn[2], 'Este día', G.solved, G.solved ? C.ok : C.coral);
    },
    press(G, x, y) {
      const s = G.s, it = G.item, i = G.btn.findIndex(b => hitBox(b, x, y));
      if (i < 0) return false;
      if (i === 2) { G.submit(); return true; }
      s.day = Math.max(0, Math.min(it.full, s.day + (i ? 1 : -1))); G.api.sfx?.tap?.();
      return true;
    },
    peek: G => { const n = dayOf(G.item) - G.s.day; return { solve: [...Array(Math.abs(n)).fill(G.btn[n > 0 ? 1 : 0]), G.btn[2]], wrong: n ? G.btn[2] : null }; },
  });
})();
;
//#archivo js/games/dos-bancos.js
// Los dos bancos (Álgebra, interés simple y compuesto; juego dinámico de alg-13b; spec
// 2026-11-21-dinamicos-mundos-altos): como Beto en el video, se quiere saber en qué año un ahorro llega a su meta
// (duplicarse, por ejemplo). Se dan el tipo de interés y la tasa, y cómo va el ahorro los tres primeros años. Se toca
// en el calendario el año en que se cree que llega y luego «Correr los años»: el juego hace crecer el ahorro año por
// año y se ve si la apuesta era el primer año en que alcanza la meta. Con interés simple cada año suma lo mismo; con
// compuesto, cada año multiplica.
// params = { rounds: [{ title, items: [{ kind: 'simple' | 'comp', rate (%), goal (factor, p. ej. 2) }] }], lives? }
// state = { done: [n] }

GAMES['dos-bancos'] = (() => {
  const amount = (it, n) => (it.kind === 'simple' ? 1 + (it.rate / 100) * n : (1 + it.rate / 100) ** n);
  const yearOf = it => { for (let n = 1; n <= 16; n++) if (amount(it, n) >= it.goal - 1e-9) return n; return 0; };
  const goalTxt = it => (it.goal === 2 ? 'se duplica' : it.goal === 3 ? 'se triplica' : `llega a ${it.goal} veces`);
  const fmt = v => String(+v.toFixed(2));
  return questGame({
    aspect: 1.3,
    init: () => ({ year: 0 }),
    ok: (s, it) => s.year === yearOf(it),
    answer: it => ({ year: yearOf(it) }),
    solution: it => `${it.kind === 'simple' ? 'Simple' : 'Compuesto'} al ${it.rate} %: ${goalTxt(it)} en el año ${yearOf(it)}`,
    prompt: it => `Interés ${it.kind === 'simple' ? 'simple' : 'compuesto'} del ${it.rate} % anual: ¿en qué año ${goalTxt(it)}?`,
    foot: it => (it.kind === 'simple' ? 'Simple: cada año suma lo mismo' : 'Compuesto: cada año multiplica lo que ya había'),
    no: (it, s) => (s.year < yearOf(it) ? 'Ese año todavía no alcanza la meta' : 'Ya había llegado un año antes'),
    layout(G) {
      G.btn = { x: G.W / 2 - 84, y: G.bottom - 40, w: 168, h: 34 };
      const w = (G.W - 24 - 7 * 6) / 8, y0 = G.btn.y - 92; G.cell = n => ({ x: 12 + ((n - 1) % 8) * (w + 6), y: y0 + Math.floor((n - 1) / 8) * 40, w, h: 34 });
      G.chart = { y: G.top + 8, h: y0 - G.top - 34 };
    },
    draw(G) {
      const { p, C, W, s, item: it } = G, ch = G.chart, shown = G.solved ? yearOf(it) : Math.max(3, s.ran || 0), bw = (W - 40) / 17, top = it.goal * 1.15, Y = v => ch.y + ch.h - (v / top) * ch.h;
      p.stroke(C.coral); p.strokeWeight(2); p.drawingContext.setLineDash([6, 5]); p.line(14, Y(it.goal), W - 14, Y(it.goal)); p.drawingContext.setLineDash([]);
      p.noStroke(); p.fill(C.I); p.textStyle(p.BOLD); p.textSize(10); p.textAlign(p.RIGHT, p.CENTER); p.text(`meta ×${it.goal}`, W - 14, Y(it.goal) - 8);
      for (let n = 0; n <= shown; n++) { const v = Math.min(top, amount(it, n)); p.noStroke(); p.fill(n === shown && G.solved ? C.ok : n ? C.sky : C.mute); p.rect(20 + n * bw, Y(v), bw - 4, ch.y + ch.h - Y(v), 3); }
      p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
      fitText(p, `Por cada peso: ${[0, 1, 2, 3].map(n => fmt(amount(it, n))).join(' → ')} → …`, W / 2, ch.y + ch.h + 16, W - 20, 13);
      for (let n = 1; n <= 16; n++) drawTile(p, C, G.cell(n), n, { fill: s.year === n ? (G.solved ? C.ok : C.sun) : C.cream, size: 14, r: 8, lift: 2 });
      drawBtn(p, C, G.btn, 'Correr los años', G.solved, G.solved ? C.ok : s.year ? C.coral : C.line);
    },
    press(G, x, y) {
      if (hitBox(G.btn, x, y)) { if (G.s.year) { G.s.ran = G.s.year; G.submit(); } return true; }   // aun fallando, los años corren hasta la apuesta
      for (let n = 1; n <= 16; n++) if (hitBox(G.cell(n), x, y)) { G.s.year = n; G.api.sfx?.tap?.(); return true; }
      return false;
    },
    peek: G => { const n = yearOf(G.item); return { solve: [G.cell(n), G.btn], wrongs: [G.cell(n === 16 ? 15 : n + 1), G.btn] }; },
  });
})();
;
//#archivo js/games/regla-de-calculo.js
// La regla de cálculo (Álgebra, propiedades de los logaritmos; juego dinámico de alg-72; spec
// 2026-11-21-dinamicos-mundos-altos): dos reglas con las potencias de una base puestas a la misma distancia (cada
// paso es un exponente más). Así se multiplicó durante siglos: sumar distancias es multiplicar números, porque el
// logaritmo de un producto es la suma de los logaritmos. Para a × b se corre la regla de arriba con ◀ ▶ hasta que su 1
// quede sobre a, y se toca en la regla de abajo el número que queda debajo de b. Para dividir se hace al revés.
// params = { rounds: [{ title, items: [{ base, a, b, div?: true }] }], lives? }   (a y b potencias de la base)
// state = { done: [n] }      Las reglas muestran base⁰ … base⁶.

GAMES['regla-de-calculo'] = (() => {
  const lg = (it, v) => Math.round(Math.log(v) / Math.log(it.base));
  // Producto: el 1 de arriba sobre a, y se lee debajo de b. Cociente a ÷ b: b de arriba sobre a, y se lee debajo del 1.
  const shiftOf = it => (it.div ? lg(it, it.a) - lg(it, it.b) : lg(it, it.a));
  const pickOf = it => (it.div ? lg(it, it.a) - lg(it, it.b) : lg(it, it.a) + lg(it, it.b));
  return questGame({
    aspect: 1.15,
    init: () => ({ shift: 0, pick: -1 }),
    ok: (s, it) => s.pick === pickOf(it) && (s.shift === shiftOf(it) || (!it.div && s.shift === lg(it, it.b))),
    answer: it => ({ shift: shiftOf(it), pick: pickOf(it) }),
    solution: it => (it.div ? `$${it.a} \\div ${it.b} = ${it.base ** pickOf(it)}$: exponentes ${lg(it, it.a)} − ${lg(it, it.b)} = ${pickOf(it)}` : `$${it.a} \\times ${it.b} = ${it.base ** pickOf(it)}$: exponentes ${lg(it, it.a)} + ${lg(it, it.b)} = ${pickOf(it)}`),
    prompt: it => (it.div ? `Divide con la regla: $${it.a} \\div ${it.b}$` : `Multiplica con la regla: $${it.a} \\times ${it.b}$`),
    foot: it => (it.div ? `Pon el ${it.b} de arriba sobre el ${it.a} y lee debajo del 1` : `Pon el 1 de arriba sobre un factor y lee debajo del otro`),
    no: (it, s) => (s.shift !== shiftOf(it) && !(!it.div && s.shift === lg(it, it.b)) ? 'La regla de arriba no está en su lugar' : 'Lee el número que queda justo debajo'),
    retry: G => { G.s.pick = -1; },
    layout(G) {
      const y = G.bottom - 42; G.btn = [{ x: 12, y, w: 70, h: 36 }, { x: 90, y, w: 70, h: 36 }];
      const step = (G.W - 40) / 7; G.step = step; G.y0 = G.top + (y - G.top) / 2 - 8;
      G.low = k => ({ x: 20 + k * step, y: G.y0 + 4, w: step, h: 44 });
    },
    draw(G) {
      const { p, C, W, s, item: it } = G, st = G.step, y0 = G.y0;
      p.noStroke(); p.fill(C.card); p.stroke(C.line); p.strokeWeight(1.5); p.rect(14, y0 + 2, W - 28, 48, 8);
      for (let k = 0; k <= 6; k++) {
        const b = G.low(k), on = s.pick === k;
        if (on) { p.noStroke(); p.fill(G.solved ? C.ok : C.sun); p.rect(b.x + 2, b.y, b.w - 4, b.h - 2, 6); }
        p.stroke(C.ink); p.strokeWeight(2); p.line(b.x + b.w / 2, y0 + 2, b.x + b.w / 2, y0 + 12);
        p.noStroke(); p.fill(on ? inkOn(C.sun, C.ink) : C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); fitText(p, String(it.base ** k), b.x + b.w / 2, y0 + 26, b.w - 4, 15);
        p.fill(C.mute); p.textSize(9); p.text(k, b.x + b.w / 2, y0 + 62);
      }
      p.fill(C.mute); p.textSize(9); p.textAlign(p.LEFT, p.CENTER); p.text('exponente', 16, y0 + 76);
      // La regla de arriba, corrida `shift` pasos.
      const ux = 14 + s.shift * st;
      p.fill(shade(C.sky, 0.9)); p.noStroke(); p.rect(ux, y0 - 46, W - 28, 46, 8);
      for (let k = 0; k <= 6; k++) {
        const x = ux + 6 + k * st + st / 2; if (x > W - 4) break;
        p.stroke(C.cream); p.strokeWeight(2); p.line(x, y0 - 10, x, y0);
        p.noStroke(); p.fill(C.cream); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); fitText(p, String(it.base ** k), x, y0 - 26, st - 4, 15);
      }
      drawBtn(p, C, G.btn[0], '◀', false, C.cream); drawBtn(p, C, G.btn[1], '▶', false, C.cream);
      p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textAlign(p.LEFT, p.TOP); p.textSize(11); p.text('Corre la regla y toca el resultado abajo', 172, G.btn[0].y + 4, W - 180, 30);   // en caja: en celular angosto va en dos renglones, sin pisar el botón
    },
    press(G, x, y) {
      const s = G.s, i = G.btn.findIndex(b => hitBox(b, x, y));
      if (i >= 0) { s.shift = Math.max(0, Math.min(6, s.shift + (i ? 1 : -1))); s.pick = -1; G.api.sfx?.tap?.(); return true; }
      for (let k = 0; k <= 6; k++) if (hitBox(G.low(k), x, y)) { s.pick = k; G.submit(); return true; }
      return false;
    },
    peek: G => { const it = G.item, n = shiftOf(it) - G.s.shift, b = G.low(pickOf(it)), w = G.low((pickOf(it) + 1) % 7); return { solve: [...Array(Math.abs(n)).fill(G.btn[n > 0 ? 1 : 0]), { x: b.x + b.w / 2 - 2, y: b.y + 20, w: 4, h: 4 }], wrong: { x: w.x + w.w / 2 - 2, y: w.y + 20, w: 4, h: 4 } }; },
  });
})();
;
//#archivo js/explora-lab.js
// Explora · ilustraciones realistas para Ciencias, Sociales e Inglés (spec 2026-11-28-preicfes-paso-a-paso). Piezas SVG con luz,
// sombra y volumen (vidrio, líquidos, madera, papel viejo, metal) para dibujar experimentos y escenas «como en una foto» dentro de la
// escena `dibujo` (ancho 340). Todo va dentro de un marco con su propio fondo (`XLAB.foto`), como una fotografía: por eso sus colores
// son fijos y se ven igual en tema claro y oscuro; los rótulos sobre la foto van en placas (`XLAB.rot`).
//   dib: (v, K) => XLAB.foto(XLAB.vaso(110, 160, 60, 80, v.n, 'agua') + XLAB.rot(110, 186, 'con sal'), 200, 'lab')
// Va después de explora-escenas.js.
const XLAB = (() => {
  const n = x => Math.round(x * 100) / 100;
  const LIQ = { agua: ['#9fd8f5', '#4aa3d8'], te: ['#e0a560', '#9a5a1e'], leche: ['#ffffff', '#e4e0d6'], rojo: ['#f4877d', '#c0392b'],
    azul: ['#7aa7ff', '#2949b8'], verde: ['#9be08a', '#3e9b35'], morado: ['#c79bf0', '#6c3aa8'], aceite: ['#ffe27a', '#d6a419'],
    turbio: ['#c9b48c', '#8a7350'], cafe: ['#a0703f', '#4b2b12'] };
  const id = 'xlb';
  const DEFS = `<defs>
    <linearGradient id="${id}-vidrio" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".18" stop-color="#e8f4fb" stop-opacity=".18"/><stop offset=".75" stop-color="#e8f4fb" stop-opacity=".1"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
    <linearGradient id="${id}-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ea"/><stop offset="1" stop-color="#b9c4cb"/></linearGradient>
    <linearGradient id="${id}-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5764a"/><stop offset=".12" stop-color="#8a5a30"/><stop offset="1" stop-color="#5e3a1c"/></linearGradient>
    <linearGradient id="${id}-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8e6"/><stop offset="1" stop-color="#d6ecf7"/></linearGradient>
    <linearGradient id="${id}-pasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fae4a"/><stop offset="1" stop-color="#4b7a2a"/></linearGradient>
    <linearGradient id="${id}-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e6c4"/><stop offset=".6" stop-color="#e8d5a6"/><stop offset="1" stop-color="#cfb27a"/></linearGradient>
    <linearGradient id="${id}-metal" x1="0" x2="1"><stop offset="0" stop-color="#8d969c"/><stop offset=".45" stop-color="#e9eef0"/><stop offset="1" stop-color="#6f787e"/></linearGradient>
    <linearGradient id="${id}-llama" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f6bff"/><stop offset=".35" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a" stop-opacity=".2"/></linearGradient>
    <linearGradient id="${id}-hoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd16a"/><stop offset="1" stop-color="#2f7d2a"/></linearGradient>
    <linearGradient id="${id}-seca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c35a"/><stop offset="1" stop-color="#9c7a22"/></linearGradient>
    <linearGradient id="${id}-barro" x1="0" x2="1"><stop offset="0" stop-color="#b4552e"/><stop offset=".5" stop-color="#d9754a"/><stop offset="1" stop-color="#8f3f1f"/></linearGradient>
    <linearGradient id="${id}-ladrillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d4"/><stop offset="1" stop-color="#c8bca6"/></linearGradient>
    <radialGradient id="${id}-sol"><stop offset="0" stop-color="#fff7c2"/><stop offset=".55" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb020" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-luz"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffe680" stop-opacity=".8"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-celula" cx=".4" cy=".35"><stop offset="0" stop-color="#fbe7f0"/><stop offset="1" stop-color="#e7a9c4"/></radialGradient>
    <radialGradient id="${id}-cel-v" cx=".4" cy=".35"><stop offset="0" stop-color="#e6f7d6"/><stop offset="1" stop-color="#a9d98a"/></radialGradient>
    <radialGradient id="${id}-nucleo" cx=".35" cy=".35"><stop offset="0" stop-color="#b98be0"/><stop offset="1" stop-color="#6a3c9a"/></radialGradient>
    <radialGradient id="${id}-piel" cx=".4" cy=".35"><stop offset="0" stop-color="#e9b48c"/><stop offset="1" stop-color="#a86b45"/></radialGradient>
    <filter id="${id}-sombra" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>`;
  const g = (s, extra = '') => `<g ${extra}>${s}</g>`;
  const sombra = (x, y, w) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w / 2)}" ry="${n(Math.max(2, w / 12))}" fill="#000" opacity=".28" filter="url(#${id}-sombra)"/>`;
  const L = (x1, y1, x2, y2, c = '#333', w = 1.2, extra = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const liq = k => LIQ[k] || LIQ.agua;
  const lg = (k, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const [a, b] = liq(k); return `<linearGradient id="${id}-l-${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; };
  const LDEFS = `<defs>${Object.keys(LIQ).map(k => lg(k)).join('')}</defs>`;

  const X = {
    LIQ: Object.keys(LIQ),
    // Marco de foto: fondo 'lab' (pared y mesa), 'campo', 'ciudad', 'papel', 'mesa', 'noche' o 'agua'. H = alto del dibujo.
    foto(cuerpo, H = 200, fondo = 'lab', yMesa = H - 34) {
      let f = '';
      if (fondo === 'lab' || fondo === 'mesa') {
        f = `<rect x="0" y="0" width="340" height="${H}" fill="url(#${id}-pared)"/>`;
        if (fondo === 'lab') for (let y = 18; y < yMesa - 10; y += 22) f += L(0, y, 340, y, '#ffffff', 0.6, 'opacity=".35"') + L(0, y + 1, 340, y + 1, '#8e9aa2', 0.5, 'opacity=".25"');
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-mesa)"/>` + L(0, yMesa, 340, yMesa, '#c79a6a', 1.5);
        for (let k = 0; k < 6; k++) f += `<path d="M0 ${n(yMesa + 8 + k * 5)} Q170 ${n(yMesa + 5 + k * 6)} 340 ${n(yMesa + 9 + k * 5)}" stroke="#4a2c12" stroke-width=".5" fill="none" opacity=".35"/>`;
      } else if (fondo === 'campo') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/><path d="M0 ${n(yMesa - 30)} Q60 ${n(yMesa - 70)} 130 ${n(yMesa - 40)} T260 ${n(yMesa - 50)} T340 ${n(yMesa - 34)} V${H} H0Z" fill="#8fae9a" opacity=".7"/>` +
          `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-pasto)"/>`;
      } else if (fondo === 'ciudad') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/>`;
        [[0, 60, 70], [52, 40, 100], [86, 54, 58], [150, 46, 90], [204, 70, 64], [262, 40, 110], [300, 50, 76]].forEach(([x, w, h]) => {
          f += `<rect x="${x}" y="${n(yMesa - h)}" width="${w}" height="${h}" fill="#8796a3"/>`;
          for (let yy = yMesa - h + 8; yy < yMesa - 8; yy += 12) for (let xx = x + 6; xx < x + w - 6; xx += 10) f += `<rect x="${xx}" y="${n(yy)}" width="5" height="6" fill="#d9e4ec" opacity=".75"/>`;
        });
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="#6f7479"/>` + L(0, yMesa + (H - yMesa) / 2, 340, yMesa + (H - yMesa) / 2, '#f2f2f2', 2, 'stroke-dasharray="14 10"');
      } else if (fondo === 'papel') {
        f = `<rect width="340" height="${H}" fill="#5b4a36"/>`;
      } else if (fondo === 'noche') {
        f = `<rect width="340" height="${H}" fill="#121a2b"/>` + [[30, 20], [90, 44], [150, 16], [220, 36], [290, 22], [318, 60], [60, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".8"/>`).join('');
      } else if (fondo === 'agua') {
        f = `<rect width="340" height="${H}" fill="#2a6f97"/><rect width="340" height="${n(H * 0.25)}" fill="#5fa8d3" opacity=".6"/>`;
      }
      // En las lecciones vivas (Matemáticas y Ciencias, spec explicaciones-vivas) el fondo de foto se cambia por una superficie
      // lisa del tema con su línea de suelo: lo decide css/explora.css.
      const suelo = /^(lab|mesa|campo|ciudad)$/.test(fondo) ? L(16, yMesa, 324, yMesa, '#8a969c', 1.4, 'class="xlab-suelo"') : '';
      const plano = `<g class="xlab-plano xlab-p-${fondo}"><rect x="1" y="1" width="338" height="${H - 2}" rx="14" fill="none"/>${suelo}</g>`;
      return `<g class="xlab">${DEFS}${LDEFS}<clipPath id="${id}-marco-${H}"><rect x="1" y="1" width="338" height="${H - 2}" rx="10"/></clipPath>` +
        `<g clip-path="url(#${id}-marco-${H})"><g class="xlab-fondo">${f}</g>${plano}${cuerpo}</g><rect class="xlab-borde" x="1" y="1" width="338" height="${H - 2}" rx="10" fill="none" stroke="#000" stroke-opacity=".25"/></g>`;
    },
    // Placa con texto (rótulo sobre la foto).
    rot(x, y, s, tono = 'claro') {
      const w = Math.max(26, String(s).replace(/<[^>]+>/g, '').length * 6.4 + 14), osc = tono === 'oscuro';
      return `<rect x="${n(x - w / 2)}" y="${n(y - 12)}" width="${n(w)}" height="17" rx="8.5" fill="${osc ? '#1d2328' : '#ffffff'}" fill-opacity=".92" stroke="#000" stroke-opacity=".15"/>` + T(x, y + 1, s, osc ? '#ffffff' : '#1d2328', 11);
    },
    // Flecha sobre la foto.
    flecha(x1, y1, x2, y2, c = '#ffffff') {
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return L(x1, y1, x2, y2, '#000', 3.6, 'opacity=".35" stroke-linecap="round"') + L(x1, y1, x2, y2, c, 2, 'stroke-linecap="round"') + `<path d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    },
    // Vaso de precipitado: base en (x, y), ancho w, alto h, nivel 0 a 1. o: { hielo, burbujas, marcas, solido (0 a 1, al fondo) }.
    vaso(x, y, w, h, nivel = 0.5, k = 'agua', o = {}) {
      const x0 = x - w / 2, top = y - h, ly = y - 3 - (h - 10) * Math.max(0, Math.min(1, nivel));
      let s = sombra(x, y + 1, w * 1.05);
      if (nivel > 0.01) s += `<path d="M${n(x0 + 3)} ${n(ly)} H${n(x0 + w - 3)} V${n(y - 4)} Q${n(x0 + w - 3)} ${n(y - 1)} ${n(x0 + w - 6)} ${n(y - 1)} H${n(x0 + 6)} Q${n(x0 + 3)} ${n(y - 1)} ${n(x0 + 3)} ${n(y - 4)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>` +
        `<ellipse cx="${n(x)}" cy="${n(ly)}" rx="${n(w / 2 - 3)}" ry="2.4" fill="#ffffff" opacity=".45"/>`;
      if (o.solido) s += `<path d="M${n(x0 + 4)} ${n(y - 2)} Q${n(x)} ${n(y - 2 - 14 * o.solido)} ${n(x0 + w - 4)} ${n(y - 2)}Z" fill="#f4f1ea" stroke="#bdb6a6" stroke-width=".6"/>`;
      for (let i = 0; i < (o.hielo || 0); i++) s += X.hielo(x0 + 12 + (i % 3) * (w - 24) / 2, ly - 2 + Math.floor(i / 3) * 9, 13, (i * 23) % 30 - 15);
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x0 + 8 + ((i * 37) % (w - 16)))}" cy="${n(y - 8 - ((i * 53) % Math.max(4, y - ly - 10)))}" r="${1.4 + (i % 3) * 0.7}" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".85"/>`;
      s += `<path d="M${n(x0 - 3)} ${n(top)} Q${n(x0)} ${n(top)} ${n(x0)} ${n(top + 4)} V${n(y - 4)} Q${n(x0)} ${n(y)} ${n(x0 + 4)} ${n(y)} H${n(x0 + w - 4)} Q${n(x0 + w)} ${n(y)} ${n(x0 + w)} ${n(y - 4)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3" stroke-opacity=".8"/>`;
      if (o.marcas !== false) for (let k = 1; k <= 4; k++) { const yy = y - 3 - (h - 10) * k / 5; s += L(x0 + w - 13, yy, x0 + w - 3, yy, '#ffffff', 1, 'opacity=".8"'); }
      s += L(x0 + 4, top + 8, x0 + 4, y - 8, '#ffffff', 2.2, 'opacity=".6" stroke-linecap="round"');
      return g(s);
    },
    // Tubo de ensayo vertical en (x, y = fondo), alto h.
    tubo(x, y, h = 70, nivel = 0.4, k = 'agua', o = {}) {
      const r = o.r || 8, top = y - h, ly = y - (h - r) * nivel;
      let s = '';
      if (nivel > 0.01) s += `<path d="M${n(x - r + 1.5)} ${n(ly)} V${n(y - r)} A${r - 1.5} ${r - 1.5} 0 0 0 ${n(x + r - 1.5)} ${n(y - r)} V${n(ly)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<path d="M${n(x - r)} ${n(top)} V${n(y - r)} A${r} ${r} 0 0 0 ${n(x + r)} ${n(y - r)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>` +
        `<rect x="${n(x - r - 2)}" y="${n(top - 3)}" width="${n(2 * r + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>` + L(x - r + 2.5, top + 6, x - r + 2.5, y - r - 2, '#fff', 1.6, 'opacity=".6"');
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x - 3 + (i * 5) % 7)}" cy="${n(y - 8 - i * 7)}" r="1.5" fill="none" stroke="#fff" stroke-width=".8"/>`;
      return g(s);
    },
    // Gradilla con tubos: lista de [nivel, líquido].
    gradilla(x, y, tubos) {
      const w = tubos.length * 26 + 16;
      let s = sombra(x, y + 1, w);
      tubos.forEach(([nv, k], i) => { s += X.tubo(x - w / 2 + 21 + i * 26, y - 6, 62, nv, k); });
      s += `<rect x="${n(x - w / 2)}" y="${n(y - 34)}" width="${n(w)}" height="7" rx="2" fill="#c9965f" stroke="#7a5229" stroke-width=".8"/><rect x="${n(x - w / 2)}" y="${n(y - 7)}" width="${n(w)}" height="7" rx="2" fill="#b07d48" stroke="#7a5229" stroke-width=".8"/>`;
      return g(s);
    },
    // Probeta graduada en (x, y = base).
    probeta(x, y, h = 120, nivel = 0.5, k = 'agua', et = '') {
      const w = 22, top = y - h, ly = y - 8 - (h - 16) * nivel;
      let s = sombra(x, y + 1, 40) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 6)} H${n(x - 14)}Z" fill="#dfe9ef" stroke="#5d7684"/>`;
      if (nivel > 0.01) s += `<path d="M${n(x - w / 2 + 2)} ${n(ly + 2)} Q${n(x)} ${n(ly + 5)} ${n(x + w / 2 - 2)} ${n(ly + 2)} V${n(y - 7)} H${n(x - w / 2 + 2)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${w}" height="${n(h - 6)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 8 - (h - 16) * i / 10; s += L(x - w / 2, yy, x - w / 2 + (i % 5 ? 5 : 9), yy, '#33424b', 0.8); }
      if (et) s += X.rot(x + 34, ly + 4, et);
      return g(s);
    },
    // Erlenmeyer en (x, y = base), tamaño s (≈ 1).
    matraz(x, y, s = 1, nivel = 0.4, k = 'agua', o = {}) {
      const w = 70 * s, h = 86 * s, cu = 12 * s, top = y - h, hb = h * 0.62, ly = y - 3 - hb * nivel;
      const ancho = yy => (yy > y - hb ? cu / 2 + (w / 2 - cu / 2) * (1 - (y - yy) / hb) : cu / 2);
      let q = sombra(x, y + 1, w);
      if (nivel > 0.01) q += `<path d="M${n(x - ancho(ly) + 2)} ${n(ly)} H${n(x + ancho(ly) - 2)} L${n(x + w / 2 - 3)} ${n(y - 3)} H${n(x - w / 2 + 3)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>`;
      for (let i = 0; i < (o.burbujas || 0); i++) q += `<circle cx="${n(x - w / 4 + (i * 13) % (w / 2))}" cy="${n(y - 6 - (i * 9) % Math.max(4, y - ly - 8))}" r="1.6" fill="none" stroke="#fff" stroke-width=".9"/>`;
      q += `<path d="M${n(x - cu / 2)} ${n(top)} V${n(y - hb)} L${n(x - w / 2)} ${n(y - 3)} Q${n(x - w / 2)} ${n(y)} ${n(x - w / 2 + 4)} ${n(y)} H${n(x + w / 2 - 4)} Q${n(x + w / 2)} ${n(y)} ${n(x + w / 2)} ${n(y - 3)} L${n(x + cu / 2)} ${n(y - hb)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3"/>` +
        `<rect x="${n(x - cu / 2 - 2)}" y="${n(top - 3)}" width="${n(cu + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>`;
      if (o.tapon) q += `<rect x="${n(x - cu / 2 - 1)}" y="${n(top - 10)}" width="${n(cu + 2)}" height="12" rx="2" fill="#7b4f2a"/>`;
      if (o.globo) q += `<path d="M${n(x - cu / 2)} ${n(top + 2)} C${n(x - 26 * o.globo - 6)} ${n(top - 40 * o.globo)} ${n(x + 26 * o.globo + 6)} ${n(top - 40 * o.globo)} ${n(x + cu / 2)} ${n(top + 2)}Z" fill="#e8434f" stroke="#a51f2a" stroke-width=".8"/>`;
      return g(q);
    },
    // Mechero con llama 0 a 1.
    mechero(x, y, llama = 1) {
      let s = sombra(x, y + 1, 46) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 8)} H${n(x - 14)}Z" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>` +
        `<rect x="${n(x - 5)}" y="${n(y - 44)}" width="10" height="37" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>`;
      if (llama > 0.01) s += `<path d="M${n(x)} ${n(y - 44 - 34 * llama)} C${n(x + 9)} ${n(y - 58)} ${n(x + 7)} ${n(y - 46)} ${n(x)} ${n(y - 44)} C${n(x - 7)} ${n(y - 46)} ${n(x - 9)} ${n(y - 58)} ${n(x)} ${n(y - 44 - 34 * llama)}Z" fill="url(#${id}-llama)"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 56)}" r="${n(22 * llama)}" fill="url(#${id}-luz)" opacity=".5"/>`;
      return g(s);
    },
    // Soporte universal con aro a la altura ya (lo que se apoya va encima).
    soporte(x, y, h = 140, ya = 80) {
      return g(sombra(x + 20, y + 1, 70) + `<rect x="${n(x - 16)}" y="${n(y - 6)}" width="72" height="6" rx="2" fill="#3e464c"/>` + `<rect x="${n(x - 3)}" y="${n(y - h)}" width="5" height="${n(h - 6)}" fill="url(#${id}-metal)"/>` +
        L(x, y - ya, x + 36, y - ya, '#59626a', 3) + `<ellipse cx="${n(x + 52)}" cy="${n(y - ya)}" rx="18" ry="4" fill="none" stroke="#59626a" stroke-width="3"/>`);
    },
    // Termómetro vertical: valor 0 a 1 y texto de la lectura.
    termometro(x, y, h = 110, val = 0.5, et = '') {
      const top = y - h, ly = y - 12 - (h - 22) * val;
      let s = `<rect x="${n(x - 6)}" y="${n(top)}" width="12" height="${n(h - 8)}" rx="6" fill="#f6f8f9" stroke="#7d8b93"/>` + `<circle cx="${n(x)}" cy="${n(y - 6)}" r="9" fill="#d7263d" stroke="#8b1222"/>` +
        `<rect x="${n(x - 2.2)}" y="${n(ly)}" width="4.4" height="${n(y - 8 - ly)}" fill="#d7263d"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 12 - (h - 22) * i / 10; s += L(x + 6, yy, x + (i % 5 ? 9 : 12), yy, '#56646c', 0.8); }
      if (et) s += X.rot(x + 30, ly + 4, et);
      return g(s);
    },
    // Balanza digital con su pantalla.
    balanza(x, y, lectura = '0.0 g') {
      return g(sombra(x, y + 1, 104) + `<path d="M${n(x - 50)} ${n(y)} H${n(x + 50)} L${n(x + 44)} ${n(y - 22)} H${n(x - 44)}Z" fill="#e9edef" stroke="#7a868d"/>` +
        `<rect x="${n(x - 42)}" y="${n(y - 30)}" width="84" height="8" rx="2" fill="url(#${id}-metal)" stroke="#6b757b"/>` +
        `<rect x="${n(x - 26)}" y="${n(y - 18)}" width="52" height="13" rx="2" fill="#1f2b22"/>` + T(x, y - 8, lectura, '#9cff8a', 10, 'middle', 600));
    },
    // Cubo de hielo.
    hielo(x, y, s = 14, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})"><rect x="${n(x - s / 2)}" y="${n(y - s / 2)}" width="${n(s)}" height="${n(s)}" rx="3" fill="#eaf7ff" fill-opacity=".85" stroke="#9cc7de"/>` +
        L(x - s / 2 + 3, y - s / 2 + 3, x - s / 2 + s * 0.6, y - s / 2 + 3, '#ffffff', 1.4) + `</g>`;
    },
    // Planta en maceta: alto h, salud 0 (seca) a 1 (verde), o: { hojas, flor }.
    planta(x, y, h = 60, salud = 1, o = {}) {
      const hj = o.hojas ?? 6, col = salud > 0.5 ? `${id}-hoja` : `${id}-seca`, inc = (1 - salud) * 18;
      let s = sombra(x, y + 1, 50) + `<path d="M${n(x - 20)} ${n(y - 34)} H${n(x + 20)} L${n(x + 15)} ${n(y)} H${n(x - 15)}Z" fill="url(#${id}-barro)"/>` +
        `<rect x="${n(x - 23)}" y="${n(y - 38)}" width="46" height="7" rx="2" fill="#c4643a"/><ellipse cx="${n(x)}" cy="${n(y - 37)}" rx="19" ry="3" fill="#4a3120"/>`;
      const top = y - 38 - h;
      s += `<path d="M${n(x)} ${n(y - 37)} Q${n(x + 4 + inc / 2)} ${n((y - 37 + top) / 2)} ${n(x + inc)} ${n(top)}" stroke="#3d7a2c" stroke-width="3" fill="none"/>`;
      for (let i = 0; i < hj; i++) {
        const t = (i + 1) / (hj + 1), yy = y - 37 - h * t, xx = x + inc * t * t, lado = i % 2 ? 1 : -1, cai = (1 - salud) * 30;
        s += `<path d="M${n(xx)} ${n(yy)} q${n(lado * 12)} ${n(-10 + cai / 3)} ${n(lado * 24)} ${n(-2 + cai)} q${n(-lado * 12)} ${n(6)} ${n(-lado * 24)} ${n(2 - cai)}Z" fill="url(#${col})" stroke="#2a5a1e" stroke-width=".6"/>`;
      }
      if (o.flor) s += `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${n(x + inc + 7 * Math.cos(a * Math.PI / 180))}" cy="${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))}" rx="6" ry="4" transform="rotate(${a} ${n(x + inc + 7 * Math.cos(a * Math.PI / 180))} ${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))})" fill="#f5a3c7"/>`).join('')}<circle cx="${n(x + inc)}" cy="${n(top - 4)}" r="4" fill="#ffd23f"/></g>`;
      return g(s);
    },
    sol: (x, y, r = 22) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2)}" fill="url(#${id}-sol)"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.7)}" fill="#ffe25a"/>`,
    // Lámpara de escritorio apuntando abajo; on 0 a 1.
    lampara(x, y, on = 1) {
      return g(`<rect x="${n(x - 18)}" y="${n(y - 5)}" width="36" height="5" rx="2" fill="#2f3539"/>` + L(x, y - 5, x - 10, y - 70, '#3b4247', 3) + L(x - 10, y - 70, x + 30, y - 96, '#3b4247', 3) +
        `<path d="M${n(x + 22)} ${n(y - 104)} L${n(x + 50)} ${n(y - 90)} L${n(x + 40)} ${n(y - 76)}Z" fill="#2f6f8f"/>` + (on > 0.01 ? `<path d="M${n(x + 45)} ${n(y - 83)} L${n(x + 95)} ${n(y)} L${n(x + 5)} ${n(y)}Z" fill="#fff3a8" opacity="${n(0.35 * on)}"/>` : ''));
    },
    // Resorte colgado de (x, y) con largo largo y una pesa abajo con su texto.
    resorte(x, y, largo = 60, pesa = '') {
      let d = `M${n(x)} ${n(y)} v6`, k = 10, paso = (largo - 12) / k;
      for (let i = 0; i < k; i++) d += ` l${i % 2 ? -9 : 9} ${n(paso / 2)} l${i % 2 ? 9 : -9} ${n(paso / 2)}`;
      d += ' v6';
      let s = `<rect x="${n(x - 40)}" y="${n(y - 8)}" width="80" height="8" fill="url(#${id}-metal)"/>` + `<path d="${d}" stroke="#6e7b83" stroke-width="2" fill="none"/>`;
      if (pesa) s += `<rect x="${n(x - 16)}" y="${n(y + largo)}" width="32" height="26" rx="3" fill="url(#${id}-metal)" stroke="#4d565c"/>` + T(x, y + largo + 17, pesa, '#1d2328', 10);
      return g(s);
    },
    // Imán de barra con N (rojo) y S (azul), ancho w, girado rot grados.
    iman(x, y, w = 90, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})">${sombra(x, y + 13, w)}<rect x="${n(x - w / 2)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#d63a3a"/><rect x="${n(x)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#3a5fd6"/>` +
        L(x - w / 2 + 2, y - 7, x + w / 2 - 2, y - 7, '#fff', 1.4, 'opacity=".45"') + T(x - w / 4, y + 4, 'N', '#fff', 12) + T(x + w / 4, y + 4, 'S', '#fff', 12) + `</g>`;
    },
    // Pila con + y −.
    pila(x, y, et = '1.5 V') {
      return g(sombra(x, y + 14, 60) + `<rect x="${n(x - 28)}" y="${n(y - 11)}" width="56" height="22" rx="4" fill="#2b2f33"/><rect x="${n(x + 6)}" y="${n(y - 11)}" width="22" height="22" rx="0" fill="#d9a400"/>` +
        `<rect x="${n(x + 28)}" y="${n(y - 4)}" width="5" height="8" fill="url(#${id}-metal)"/>` + L(x - 26, y - 8, x + 26, y - 8, '#fff', 1.2, 'opacity=".4"') + T(x - 10, y + 4, et, '#fff', 9) + T(x + 17, y + 4, '+', '#2b2f33', 12));
    },
    // Bombillo encendido de 0 a 1.
    bombillo(x, y, on = 1) {
      return g((on > 0.01 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(36 * on)}" fill="url(#${id}-luz)"/>` : '') +
        `<path d="M${n(x - 9)} ${n(y + 12)} C${n(x - 22)} ${n(y)} ${n(x - 14)} ${n(y - 20)} ${n(x)} ${n(y - 20)} C${n(x + 14)} ${n(y - 20)} ${n(x + 22)} ${n(y)} ${n(x + 9)} ${n(y + 12)}Z" fill="${on > 0.3 ? '#fff6b8' : '#eef3f5'}" fill-opacity=".9" stroke="#8a969c"/>` +
        `<path d="M${n(x - 4)} ${n(y + 10)} L${n(x - 3)} ${n(y - 4)} L${n(x + 3)} ${n(y - 4)} L${n(x + 4)} ${n(y + 10)}" stroke="${on > 0.3 ? '#ff9b1a' : '#7d878c'}" stroke-width="1.2" fill="none"/>` +
        `<rect x="${n(x - 9)}" y="${n(y + 12)}" width="18" height="12" rx="2" fill="url(#${id}-metal)" stroke="#5b646a"/>`);
    },
    // Cable por una lista de puntos.
    cable: (pts, c = '#c0392b') => `<polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linejoin="round"/><polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="${c}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    // Microscopio de perfil, tamaño s.
    microscopio(x, y, s = 1) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      return g(sombra(x, y + 1, 80 * s) + `<path d="M${P(-36, 0)} H${n(x + 36 * s)} L${P(30, -10)} H${n(x - 30 * s)}Z" fill="#2f3539"/>` +
        `<path d="M${P(14, -10)} C${P(30, -40)} ${P(30, -90)} ${P(8, -110)}" stroke="#3b4247" stroke-width="${n(12 * s)}" fill="none" stroke-linecap="round"/>` +
        `<rect x="${n(x - 26 * s)}" y="${n(y - 52 * s)}" width="${n(44 * s)}" height="${n(5 * s)}" fill="#4a5258"/>` +
        `<path d="M${P(-6, -112)} L${P(2, -66)} L${P(-10, -64)} L${P(-18, -110)}Z" fill="url(#${id}-metal)" stroke="#4d565c"/>` +
        `<rect x="${n(x - 22 * s)}" y="${n(y - 126 * s)}" width="${n(14 * s)}" height="${n(18 * s)}" rx="2" transform="rotate(-12 ${P(-15, -117).replace(' ', ' ')})" fill="#2f3539"/>` +
        `<circle cx="${n(x - 4 * s)}" cy="${n(y - 30 * s)}" r="${n(6 * s)}" fill="#fff3a8" stroke="#8a969c"/>`);
    },
    // Célula vista al microscopio: tipo 'animal' o 'vegetal'.
    celula(x, y, r = 50, tipo = 'animal') {
      let s = '';
      if (tipo === 'vegetal') {
        s += `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="8" fill="url(#${id}-cel-v)" stroke="#4f8a2e" stroke-width="4"/>` +
          `<rect x="${n(x - r * 0.55)}" y="${n(y - r * 0.45)}" width="${n(r * 0.9)}" height="${n(r * 0.8)}" rx="14" fill="#d7efe9" opacity=".8"/>`;
        for (let i = 0; i < 7; i++) s += `<ellipse cx="${n(x - r * 0.8 + ((i * 41) % (r * 1.6)))}" cy="${n(y - r * 0.6 + ((i * 29) % (r * 1.2)))}" rx="7" ry="4" fill="#3e9b35" stroke="#256b20" stroke-width=".6"/>`;
        s += `<circle cx="${n(x + r * 0.55)}" cy="${n(y + r * 0.3)}" r="${n(r * 0.22)}" fill="url(#${id}-nucleo)"/>`;
      } else {
        s += `<path d="M${n(x - r)} ${n(y)} C${n(x - r)} ${n(y - r * 0.9)} ${n(x + r * 0.7)} ${n(y - r)} ${n(x + r)} ${n(y - r * 0.2)} C${n(x + r * 1.1)} ${n(y + r * 0.7)} ${n(x - r * 0.3)} ${n(y + r)} ${n(x - r)} ${n(y)}Z" fill="url(#${id}-celula)" stroke="#b5527d" stroke-width="1.6"/>`;
        for (let i = 0; i < 6; i++) s += `<ellipse cx="${n(x - r * 0.6 + ((i * 37) % (r * 1.3)))}" cy="${n(y - r * 0.4 + ((i * 23) % (r * 0.9)))}" rx="6" ry="3" fill="#f08a4b" opacity=".8"/>`;
        s += `<circle cx="${n(x + r * 0.05)}" cy="${n(y + r * 0.05)}" r="${n(r * 0.26)}" fill="url(#${id}-nucleo)"/>`;
      }
      return g(s);
    },
    // Lupa: aro en (x, y) de radio r, mango hacia abajo a la derecha.
    lupa(x, y, r = 26) {
      return g(L(x + r * 0.7, y + r * 0.7, x + r * 1.6, y + r * 1.6, '#3b2a1c', 7, 'stroke-linecap="round"') + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#dff3ff" fill-opacity=".35" stroke="#3b4247" stroke-width="4"/>` +
        `<path d="M${n(x - r * 0.6)} ${n(y - r * 0.2)} A${n(r * 0.7)} ${n(r * 0.7)} 0 0 1 ${n(x - r * 0.1)} ${n(y - r * 0.65)}" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`);
    },
    // Cronómetro con su texto.
    cronometro(x, y, r = 22, et = '00:10') {
      return g(sombra(x, y + r + 2, r * 2) + `<rect x="${n(x - 4)}" y="${n(y - r - 8)}" width="8" height="7" fill="#5b646a"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width="1.5"/>` +
        `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 5)}" fill="#f7f9fa"/>` + T(x, y + 4, et, '#1d2328', 10));
    },
    // Regla de madera: largo en px y marcas cada `cada` px.
    regla(x, y, largo = 200, cada = 20) {
      let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(largo)}" height="16" rx="2" fill="#f0d08a" stroke="#a37a2c"/>`;
      for (let k = 0; k * cada <= largo; k++) s += L(x + k * cada, y, x + k * cada, y + (k % 5 ? 5 : 9), '#5a4214', 0.8);
      return g(s);
    },
    gota: (x, y, s = 10, k = 'agua') => `<path d="M${n(x)} ${n(y - s)} C${n(x + s * 0.8)} ${n(y)} ${n(x + s * 0.7)} ${n(y + s * 0.8)} ${n(x)} ${n(y + s * 0.8)} C${n(x - s * 0.7)} ${n(y + s * 0.8)} ${n(x - s * 0.8)} ${n(y)} ${n(x)} ${n(y - s)}Z" fill="url(#${id}-l-${k})" stroke="#2c6f99" stroke-width=".6"/>`,
    // Árbol de copa redonda.
    arbol(x, y, s = 1, salud = 1) {
      const c = salud > 0.5 ? ['#5c9e3c', '#3a7424'] : ['#c9a441', '#8a6d1f'];
      return g(sombra(x, y + 1, 50 * s) + `<path d="M${n(x - 4 * s)} ${n(y)} L${n(x - 3 * s)} ${n(y - 34 * s)} L${n(x + 3 * s)} ${n(y - 34 * s)} L${n(x + 4 * s)} ${n(y)}Z" fill="#6b4423"/>` +
        [[0, -52, 22], [-14, -40, 16], [14, -42, 17], [0, -36, 15]].map(([a, b, r], i) => `<circle cx="${n(x + a * s)}" cy="${n(y + b * s)}" r="${n(r * s)}" fill="${c[i % 2]}"/>`).join('') +
        `<circle cx="${n(x - 6 * s)}" cy="${n(y - 58 * s)}" r="${n(6 * s)}" fill="#fff" opacity=".15"/>`);
    },
    // Pez de lado, mirando a la derecha.
    pez(x, y, s = 1, c = '#f39c32') {
      return g(`<path d="M${n(x - 22 * s)} ${n(y)} C${n(x - 10 * s)} ${n(y - 14 * s)} ${n(x + 14 * s)} ${n(y - 12 * s)} ${n(x + 22 * s)} ${n(y)} C${n(x + 14 * s)} ${n(y + 12 * s)} ${n(x - 10 * s)} ${n(y + 14 * s)} ${n(x - 22 * s)} ${n(y)}Z" fill="${c}"/>` +
        `<path d="M${n(x - 20 * s)} ${n(y)} L${n(x - 32 * s)} ${n(y - 10 * s)} L${n(x - 30 * s)} ${n(y + 10 * s)}Z" fill="${c}"/><circle cx="${n(x + 13 * s)}" cy="${n(y - 3 * s)}" r="${n(2.2 * s)}" fill="#1d2328"/>` +
        `<path d="M${n(x - 4 * s)} ${n(y - 9 * s)} Q${n(x + 2 * s)} ${n(y)} ${n(x - 4 * s)} ${n(y + 9 * s)}" stroke="#fff" stroke-opacity=".4" fill="none"/>`);
    },
    // ---------------------------------------------------------------------------------------------------- sociales e inglés
    // Documento antiguo con renglones de texto (lista de cadenas cortas) y sello.
    documento(x, y, w = 150, h = 120, lineas = [], o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<path d="M${n(x)} ${n(y + 4)} Q${n(x + w / 2)} ${n(y - 3)} ${n(x + w)} ${n(y + 2)} L${n(x + w - 2)} ${n(y + h)} Q${n(x + w / 2)} ${n(y + h + 4)} ${n(x + 2)} ${n(y + h - 2)}Z" fill="url(#${id}-papel)" stroke="#9c7b45" stroke-width=".8"/>`;
      if (o.titulo) s += T(x + w / 2, y + 20, o.titulo, '#3b2a12', 12, 'middle', 600);
      lineas.forEach((t, i) => { s += T(x + 12, y + (o.titulo ? 38 : 22) + i * 15, t, '#3b2a12', 10, 'start', 500); });
      if (o.sello) s += `<circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="14" fill="#a3242a"/><circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="9" fill="none" stroke="#e7a2a2" stroke-width="1"/>` + T(x + w - 26, y + h - 20, o.sello, '#f3d3d3', 8);
      if (o.fecha) s += T(x + 12, y + h - 10, o.fecha, '#6b4f22', 9, 'start', 500);
      return g(s);
    },
    // Hoja de periódico con titular y columnas.
    periodico(x, y, w = 150, h = 110, titular = '', o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#f2f0ea" stroke="#9a978e"/>` +
        T(x + w / 2, y + 14, o.nombre || 'EL DIARIO', '#1d2328', 11, 'middle', 600) + L(x + 6, y + 19, x + w - 6, y + 19, '#1d2328', 1.2) + T(x + 8, y + 34, titular, '#1d2328', 11, 'start', 600);
      const cols = 3, cw = (w - 16 - (cols - 1) * 6) / cols;
      for (let c = 0; c < cols; c++) for (let r = 0; r < Math.floor((h - 50) / 7); r++) s += L(x + 8 + c * (cw + 6), y + 46 + r * 7, x + 8 + c * (cw + 6) + cw * (r % 4 === 3 ? 0.6 : 1), y + 46 + r * 7, '#8d8a82', 1.6);
      if (o.foto) s += `<rect x="${n(x + 8)}" y="${n(y + 44)}" width="${n(cw)}" height="30" fill="#b8c3c9"/>`;
      return g(s);
    },
    // Urna de votación con un voto entrando (entra 0 a 1).
    urna(x, y, s = 1, entra = 0.5) {
      const w = 70 * s, h = 60 * s;
      return g(sombra(x, y + 1, w * 1.1) + `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#e9f1f7" fill-opacity=".75" stroke="#6d8696" stroke-width="1.4"/>` +
        `<rect x="${n(x - w / 2 - 3)}" y="${n(y - h - 6)}" width="${n(w + 6)}" height="7" rx="2" fill="#3f5d73"/><rect x="${n(x - 14 * s)}" y="${n(y - h - 4)}" width="${n(28 * s)}" height="3" fill="#0e1b24"/>` +
        `<rect x="${n(x - 11 * s)}" y="${n(y - h - 4 - 26 * s * (1 - entra))}" width="${n(22 * s)}" height="${n(28 * s)}" fill="#fffdf6" stroke="#9a978e" transform="rotate(-4 ${n(x)} ${n(y - h)})"/>` +
        T(x, y - h / 2 + 4, 'VOTO', '#3f5d73', 11) + `<rect x="${n(x - w / 2 + 4)}" y="${n(y - h + 3)}" width="5" height="${n(h - 8)}" fill="#fff" opacity=".5"/>`);
    },
    // Edificio: 'capitolio', 'fabrica', 'casa', 'colegio', 'hospital'. Base en (x, y), ancho w.
    edificio(x, y, w = 110, tipo = 'casa', o = {}) {
      let s = sombra(x, y + 1, w * 1.05);
      if (tipo === 'capitolio') {
        const h = w * 0.55;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - 8)}" width="${n(w)}" height="8" fill="#cfc6b4"/><rect x="${n(x - w / 2 + 6)}" y="${n(y - h)}" width="${n(w - 12)}" height="${n(h - 8)}" fill="url(#${id}-ladrillo)"/>`;
        for (let k = 0; k < 8; k++) s += `<rect x="${n(x - w / 2 + 12 + k * (w - 30) / 7)}" y="${n(y - h + 8)}" width="6" height="${n(h - 18)}" fill="#f7f3ea" stroke="#b5ab96" stroke-width=".6"/>`;
        s += `<path d="M${n(x - w / 2)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.2)} L${n(x + w / 2)} ${n(y - h)}Z" fill="#e3dccd" stroke="#b5ab96"/>`;
        if (o.bandera !== false) s += L(x, y - h - w * 0.2, x, y - h - w * 0.2 - 26, '#555', 1.4) + `<rect x="${n(x)}" y="${n(y - h - w * 0.2 - 26)}" width="18" height="5" fill="#fcd116"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 21)}" width="18" height="2.5" fill="#003893"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 18.5)}" width="18" height="2.5" fill="#ce1126"/>`;
      } else if (tipo === 'fabrica') {
        const h = w * 0.4;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#9a6b52"/>` + [0, 1, 2].map(k => `<path d="M${n(x - w / 2 + k * w / 3)} ${n(y - h)} l${n(w / 3)} ${n(-h * 0.4)} v${n(h * 0.4)}Z" fill="#7d533e"/>`).join('') +
          `<rect x="${n(x + w / 2 - 24)}" y="${n(y - h - 50)}" width="14" height="50" fill="#8a5c45"/>`;
        for (let k = 0; k < 4; k++) s += `<rect x="${n(x - w / 2 + 10 + k * (w - 20) / 4)}" y="${n(y - h / 2)}" width="12" height="10" fill="#e8d9a8"/>`;
        if (o.humo !== 0) for (let k = 0; k < 4; k++) s += `<circle cx="${n(x + w / 2 - 17 + k * 9)}" cy="${n(y - h - 58 - k * 12)}" r="${8 + k * 3}" fill="#7d7f82" opacity="${n((o.humo ?? 1) * (0.55 - k * 0.1))}"/>`;
      } else if (tipo === 'colegio' || tipo === 'hospital') {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="${tipo === 'hospital' ? '#eef3f6' : '#f0d9a8'}" stroke="#9aa3a8"/>`;
        for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) s += `<rect x="${n(x - w / 2 + 8 + k * (w - 16) / 5)}" y="${n(y - h + 8 + r * h * 0.42)}" width="${n((w - 16) / 5 - 6)}" height="${n(h * 0.28)}" fill="#a9c7da"/>`;
        s += tipo === 'hospital' ? `<rect x="${n(x - 4)}" y="${n(y - h - 22)}" width="8" height="20" fill="#d7263d"/><rect x="${n(x - 10)}" y="${n(y - h - 16)}" width="20" height="8" fill="#d7263d"/>` : `<path d="M${n(x - w / 2 - 4)} ${n(y - h)} L${n(x)} ${n(y - h - 20)} L${n(x + w / 2 + 4)} ${n(y - h)}Z" fill="#b24a30"/>`;
      } else {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#f2e6cf" stroke="#b3a27f"/><path d="M${n(x - w / 2 - 6)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.32)} L${n(x + w / 2 + 6)} ${n(y - h)}Z" fill="#b5492b"/>` +
          `<rect x="${n(x - 9)}" y="${n(y - h * 0.55)}" width="18" height="${n(h * 0.55)}" fill="#7a4b26"/><rect x="${n(x - w / 2 + 10)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/><rect x="${n(x + w / 2 - 28)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/>`;
      }
      return g(s);
    },
    // Persona de pie, tamaño s, color de la ropa, o: { cartel: 'texto' }.
    persona(x, y, s = 1, ropa = '#3f6fb5', o = {}) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      let q = sombra(x, y + 1, 26 * s) + `<path d="M${P(-5, 0)} L${P(-4, -26)} L${P(4, -26)} L${P(5, 0)}" stroke="#2b3440" stroke-width="${n(5 * s)}" fill="none"/>` +
        `<path d="M${P(-10, -24)} Q${P(-11, -50)} ${P(0, -52)} Q${P(11, -50)} ${P(10, -24)}Z" fill="${ropa}"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 60 * s)}" r="${n(8 * s)}" fill="url(#${id}-piel)"/><path d="M${P(-8, -62)} Q${P(0, -73)} ${P(8, -62)}" fill="#2a1c12"/>`;
      if (o.cartel) q += L(x + 12 * s, y - 30 * s, x + 12 * s, y - 86 * s, '#6b4423', 2) + `<rect x="${n(x + 12 * s - 26)}" y="${n(y - 108 * s)}" width="52" height="24" rx="2" fill="#fffdf6" stroke="#9a978e"/>` + T(x + 12 * s, y - 92 * s, o.cartel, '#1d2328', 9);
      return g(q);
    },
    // Moneda y billete.
    moneda: (x, y, r = 14, et = '$') => g(`<circle cx="${n(x)}" cy="${n(y + 2)}" r="${n(r)}" fill="#8a6d1f"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#e2b93b" stroke="#9c7a22"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 4)}" fill="none" stroke="#b8901f"/>` + T(x, y + 4, et, '#6b4f12', 10)),
    billete: (x, y, w = 90, et = '$ 50 000') => g(sombra(x + w / 2, y + w * 0.45 + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w * 0.45)}" rx="3" fill="#bfe0c8" stroke="#4d8a5c"/><circle cx="${n(x + w * 0.25)}" cy="${n(y + w * 0.22)}" r="${n(w * 0.13)}" fill="#8cc29c"/>` + T(x + w * 0.66, y + w * 0.28, et, '#24543a', 10)),
    // Río sinuoso de izquierda a derecha a la altura y.
    rio: (y, ancho = 16) => `<path d="M0 ${n(y)} C90 ${n(y - 20)} 150 ${n(y + 24)} 230 ${n(y)} S320 ${n(y - 10)} 340 ${n(y + 4)}" stroke="#4f97c9" stroke-width="${ancho}" fill="none"/><path d="M0 ${n(y - 3)} C90 ${n(y - 23)} 150 ${n(y + 21)} 230 ${n(y - 3)}" stroke="#bfe3f7" stroke-width="1.4" fill="none" opacity=".7"/>`,
    // Aviso realista (para Inglés): tipo 'metal' (gris con tornillos), 'verde', 'peligro' (amarillo), 'papel' (nota pegada), 'rojo'.
    aviso(x, y, w = 170, h = 80, lineas = [], tipo = 'metal', o = {}) {
      const C = { metal: ['#e9eef0', '#56646c', '#1d2328'], verde: ['#1f7a4a', '#0f4d2d', '#ffffff'], peligro: ['#ffd23f', '#1d2328', '#1d2328'], papel: ['#fff7b8', '#c9b85a', '#2b2b2b'], rojo: ['#c62828', '#7f1515', '#ffffff'], azul: ['#1f5fae', '#0f3a6e', '#ffffff'] }[tipo] || ['#e9eef0', '#56646c', '#1d2328'];
      let s = '';
      if (o.poste) s += `<rect x="${n(x + w / 2 - 4)}" y="${n(y + h)}" width="8" height="${n(o.poste)}" fill="url(#${id}-metal)"/>`;
      s += sombra(x + w / 2, y + h + 3, w) + (tipo === 'papel' ? `<path d="M${n(x)} ${n(y)} H${n(x + w)} V${n(y + h - 8)} L${n(x + w - 10)} ${n(y + h)} H${n(x)}Z" fill="${C[0]}" stroke="${C[1]}"/><rect x="${n(x + w / 2 - 18)}" y="${n(y - 6)}" width="36" height="11" fill="#e9eef0" fill-opacity=".7"/>`
        : `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="${C[0]}" stroke="${C[1]}" stroke-width="2"/><rect x="${n(x + 5)}" y="${n(y + 5)}" width="${n(w - 10)}" height="${n(h - 10)}" rx="4" fill="none" stroke="${C[2]}" stroke-opacity=".5"/>`);
      if (tipo === 'peligro') s += `<path d="M${n(x + 22)} ${n(y + 14)} L${n(x + 36)} ${n(y + 38)} H${n(x + 8)}Z" fill="#1d2328"/>` + T(x + 22, y + 35, '!', '#ffd23f', 14);
      if (tipo === 'metal' || tipo === 'verde' || tipo === 'azul' || tipo === 'rojo') [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]].forEach(([a, b]) => { s += `<circle cx="${n(x + a)}" cy="${n(y + b)}" r="2" fill="url(#${id}-metal)" stroke="#555" stroke-width=".4"/>`; });
      const x0 = tipo === 'peligro' ? x + 44 + (w - 44) / 2 : x + w / 2, dy = h / (lineas.length + 1);
      lineas.forEach((t, i) => { s += T(x0, y + dy * (i + 1) + 4, t, C[2], i === 0 ? 12 : 10, 'middle', i === 0 ? 600 : 500); });
      return g(s);
    },
  };
  return X;
})();
;
//#archivo js/explora-icf-ma-potencias.js
// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (cuadrados
// que crecen, exponentes, el punto que se corre, la escalera de × 10, el plano con su punto); solo la práctica del examen es A–D.
// Ejemplos propios, que no salen en los ejercicios de la lección (js/courses/preicfes-ma-potencias.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];
  const M = n => String(Math.round(n)).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // El número n con el punto corrido k lugares (k > 0 a la derecha).
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const conEsp = s => { const [e, d] = s.split('.'); return mil(e) + (d ? `.${d}` : ''); };
  // Cifras quietas en sus casillas y el punto que se mueve. v { n, k, t }
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -6; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      if (x < 6 || x > 334) continue;
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');
  };
  // (−4)² frente a −4²: dos tarjetas; a y b revelan cada resultado. v { a, b }
  const signo = (v, K) => {
    const card = (x, tit, paso, res, on, cls) => K.r(x, 14, 150, 106, 'fc', 10) + K.t(x + 75, 44, tit, 'b ta') + K.t(x + 75, 74, paso, 's') + (on ? K.t(x + 75, 104, res, `b ${cls}`) : '');
    return card(10, '(−4)²', '(−4) · (−4)', '= 16', v.a >= 0.5, 'ta') + card(180, '−4²', '−(4 · 4)', '= −16', v.b >= 0.5, 'tg');
  };
  // Una recta de números con el cuadrado de cada entero encima; la bandera en x. v { x, lo, hi }
  const encierra = (v, K) => {
    const lo = v.lo ?? 2, hi = v.hi ?? 7, X = t => 34 + (t - lo) / (hi - lo) * 272, y = 84;
    let h = K.l(X(lo), y, X(hi), y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t, 's') + K.t(X(t), y - 20, `${t * t}`, 's tm');
    h += K.t(34, 40, 'cuadrados:', 's tm', 'start');
    if (v.x != null) h += K.l(X(v.x), y - 52, X(v.x), y, 'la') + K.p([[X(v.x), y - 52], [X(v.x) + 20, y - 45], [X(v.x), y - 38]], 'fA');
    return h + K.t(170, 136, v.t || '', 'ta');
  };
  // La escalera de potencias de diez: b marcado y la ficha k saltos más arriba. v { k, b, tb, lo, hi, t }
  const escalera = (v, K) => {
    const lo = v.lo, hi = v.hi, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = Math.round(v.k);
    let h = K.l(X(lo), y, X(hi), y, 'lm') + K.t(170, 22, v.t || '', 'ta');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(v.b + i), b = X(v.b + i + 1); h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, 'la gr') + K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta'); }
    return h + K.c(X(v.b), y, 6, 'fg') + K.t(X(v.b), y + 44, v.tb || '', 's tg') + K.c(X(v.b + v.k), y, 7, 'fA');
  };
  // Un número grande y su forma m · 10^k. v { n, m, k }
  const cient = (v, K) => {
    const k = Math.round(v.k);
    return K.t(170, 34, conEsp(v.n), 'B') + K.t(170, 80, `${v.m} · 10${SUP(k)}`, 'B ta') + K.t(170, 110, `= ${conEsp(corre(v.m, k))}`, 's tm');
  };
  // Renglones que aparecen uno a uno. v { n, l: [...] }
  const pasos = (v, K) => v.l.slice(0, Math.round(v.n)).map((s, i) => K.t(170, 30 + i * 32, s, i === v.l.length - 1 ? 'b ta' : 's')).join('');

  // El plano de −5 a 5. v { x, y, pts: [[x, y, rótulo]], cam: [x0, y0] desde donde se camina, ref: 'x' | 'y', oculto, et }
  const PU = 16, PX = x => 170 + x * PU, PY = y => 96 - y * PU;
  const plano = (v, K) => {
    let h = '';
    for (let i = -5; i <= 5; i++) h += K.l(PX(i), PY(-5), PX(i), PY(5), i ? 'lr' : 'lm') + K.l(PX(-5), PY(i), PX(5), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    h += K.t(PX(5) + 4, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(5) + 9, 'y', 's tm', 'start');
    if (v.ref) h += v.ref === 'x' ? K.l(PX(-5), PY(0), PX(5), PY(0), 'lg gr') : K.l(PX(0), PY(-5), PX(0), PY(5), 'lg gr');
    for (const [x, y, t] of v.pts || []) h += K.c(PX(x), PY(y), 4.5, 'fa') + (t ? K.t(PX(x) + (izq(x) ? -8 : 8), PY(y) + (bajo(y) ? 18 : -7), t, 's ta', izq(x) ? 'end' : 'start') : '');
    if (v.cam) { const [a, b] = v.cam; h += K.l(PX(a), PY(b), PX(v.x), PY(b), 'la gr') + K.l(PX(v.x), PY(b), PX(v.x), PY(v.y), 'la gr'); }
    if (v.cinta) { const [a, b] = v.cinta; h += K.l(PX(a), PY(b), PX(a + (v.d || 0)), PY(b), 'la gr'); }
    // El rótulo va debajo del punto, salvo cuando caería sobre los números del eje x.
    if (!v.oculto && v.x != null) h += K.c(PX(v.x), PY(v.y), 6, 'fA') + (v.et ? K.t(PX(v.x) + (v.x < 0 ? -9 : 9), PY(v.y) + (v.y > -0.5 && v.y < 1.6 ? -10 : 16), v.et, 's ta', v.x < 0 ? 'end' : 'start') : '');
    return h;
  };
  // Un punto pegado por debajo al eje x lleva su rótulo abajo (y a la izquierda si x es negativa), lejos de los números.
  const bajo = y => y < 0 && y >= -2.5, izq = x => x > 2 || x < 0;
  const pv = o => ({ x: 0, y: 0, cam: null, ref: null, et: '', oculto: 0, d: 0, ...o });
  const libre = (x, y) => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / PU, (96 - b) / PU] }];

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Un cuadrado de cuadritos que crece fila a fila: lado por lado.
  const cuadritos = (v, K) => {
    const u = 28, s = v.s, n = Math.round(s);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(s - i) * clip(s - j), K.r(26 + i * u, 176 - (j + 1) * u, u - 3, u - 3, 'fa', 4));
    h += K.f(clip(s), K.t(n === 1 ? 22 : 26 + n * u / 2, 195, n === 1 ? 'una fila de 1' : `${n} filas de ${n}`, 's tm', n === 1 ? 'start' : 'middle'));
    h += K.f(clip(s), VV.num(258, 66, `${n} · ${n} = ${n * n}`)) + K.f(v.e, K.t(258, 108, `${n}² = ${n * n}`, 'B tg'));
    return h + K.f(v.no, `<rect class="xl lf gr" x="22" y="${176 - 2 * u - 2}" width="${5 * u + 5}" height="${2 * u + 3}" rx="7"/>` + K.t(258, 148, '5 · 2 = 10', 'b tf') + K.t(258, 170, 'son solo dos filas', 's tf'));
  };
  // 49 cuadritos sueltos que se acomodan en un cuadrado: la raíz es el lado cuando no sobra ninguno.
  const tapete = (v, K) => {
    const u = 20, s = v.s, n = Math.round(s), sueltos = Math.max(0, 49 - n * n);
    let h = K.f(clip(s), `<rect class="xl lm d" x="14" y="${K.n(176 - s * u - 2)}" width="${K.n(s * u + 2)}" height="${K.n(s * u + 2)}" rx="4"/>`), t = '';
    for (let i = 0; i < 49; i++) {
      const a = Math.floor(Math.sqrt(i)), k = i - a * a, col = k <= a ? a : k - a - 1, fil = k <= a ? k : a, f = clip(s - a), lado = mez(9, 17, f);
      t += K.r(mez(188 + 12 * (i % 5), 16 + col * u, f), mez(150 - 12 * Math.floor(i / 5), 176 - (fil + 1) * u, f), lado, lado, f > 0.99 ? 'fa' : 'fg', 3);
    }
    h += K.f(v.q, t + K.t(86, 196, n ? `lado: ${n}` : 'lado: ?', 'b ta') + K.f(clip(sueltos), K.t(217, 22, `sueltos: ${sueltos}`, 's tg')));
    h += K.f(v.r, VV.num(284, 66, '√49') + K.t(284, 102, '= 7', 'B ta') + K.t(284, 123, 'el lado', 's tm'));
    return h + K.f(v.d, K.t(284, 150, '7² = 49', 'b tg') + VV.flecha(250, 160, 318, 160, 'lg', { fluye: true }) + VV.flecha(318, 172, 250, 172, 'la', { fluye: true }) + K.t(284, 192, '√49 = 7', 'b ta'));
  };
  // El cuadrado de lado 3 repetido: al doble caben 4 y al triple, 9.
  const crece = (v, K) => {
    const u = 17, s = v.s, n = Math.round(s), m = Math.round(s / 3);
    let h = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const ver = i + j ? clip((s - 3 * Math.max(i, j)) / 3) : 1, x = 24 + i * 3 * u, y = 176 - (j + 1) * 3 * u;
      let b = '';
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) b += K.r(x + p * u, y + q * u, u - 2, u - 2, (i + j) % 2 ? 'fg' : 'fa', 3);
      h += K.f(ver, b + K.f(v.c, `<rect class="xl gr" x="${x - 1}" y="${y - 1}" width="${3 * u}" height="${3 * u}" rx="5"/>`));
    }
    h += K.f(v.c, Array.from({ length: m >= 2 ? m * m : 0 }, (_, k) => K.t(24 + (k % m) * 3 * u + 1.5 * u - 1, 176 - (Math.floor(k / m) * 3 + 1.5) * u + 6, k + 1, 'B')).join(''));
    h += K.f(clip(s - 2), VV.num(262, 52, `lado ${n}`) + K.t(262, 82, `área ${n * n}`, 'b'));
    return h + K.f(clip((s - 4) / 2), VV.chip(262, 118, `lado × ${m}`, 'fa') + VV.chip(262, 150, `área × ${m * m}`, 'fg'));
  };
  // Los dos números cuyo cuadrado es 49, uno a cada lado del cero.
  const gemelos = (v, K) => {
    const X = t => 170 + t * 18.5, y = 134, x2 = mez(7, -7, v.y);
    let h = K.l(14, y, 326, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, M(t), t ? 's tm' : 's');
    h += K.f(v.q, K.r(138, 14, 64, 64, 'fg', 6) + K.t(170, 55, '49', 'B tg') + K.t(170, 96, '? · ?', 'b') + K.t(128, 52, '?', 'b tm') + K.t(212, 52, '?', 'b tm'));
    h += K.f(v.x, VV.punto(X(7 * clip(v.x)), y) + K.t(330, 112, '7 · 7 = 49', 's ta', 'end'));
    h += K.f(v.y, VV.punto(X(x2), y, 'fF') + K.t(10, 112, '(−7)(−7) = 49', 's tf', 'start'));
    h += K.f(v.d, K.cota(X(-7), 174, X(0) - 2, 174, '7 pasos', 'tf') + K.cota(X(0) + 2, 174, X(7), 174, '7 pasos', 'ta'));
    return h + K.f(v.r, `<circle class="xl lo gr xv-late" cx="${X(7)}" cy="${y}" r="15"/>` + K.t(170, 218, '√49 = 7: la positiva', 'b to'));
  };
  // Un uno al que le salen tantos ceros como dice el exponente.
  const ceros = (v, K) => {
    const e = v.e, n = Math.round(e), x0 = 170 - (40 * (1 + e) - 4) / 2;
    const nombre = ['uno', 'diez', 'cien', 'mil', 'diez mil', 'cien mil', 'un millón'][n] || '';
    let h = VV.num(170, 34, `10${SUP(n)}`);
    for (let i = 0; i < 6; i++) h += K.f(clip(i ? e - i : 2 * e - 1), VV.chip(170 + (i - (e - 1) / 2) * 46, 70, '10', 'fa'));
    h += K.f(1 - 2 * e, K.t(170, 75, 'ningún factor', 'tm'));
    h += K.r(x0, 102, 36, 50, 'fa', 7) + K.t(x0 + 18, 137, '1', 'B ta');
    for (let i = 1; i <= 6; i++) h += K.f(clip(e - i + 1), K.r(x0 + 40 * i, 102, 36, 50, 'fg', 7) + K.t(x0 + 40 * i + 18, 137, '0', 'B tg'));
    return h + K.t(170, 182, nombre, 'b') + K.t(170, 204, `ceros: ${n}`, 's tm');
  };
  // Dos trenes de factores 10 que se enganchan; con m, los números de adelante se multiplican aparte.
  const vagones = (v, K) => {
    const a = v.a, b = v.b, sitio = Math.ceil(a - 0.001), hueco = mez(44, 4, v.j), extra = 80 * clip(v.m), total = extra + 38 * (sitio + b) - 8 + hueco;
    const x0 = 170 - total / 2, xa = x0 + extra, xb = xa + 38 * sitio - 4 + hueco, na = Math.round(a), nb = Math.round(b);
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(a - i), K.r(xa + 38 * i, 42, 34, 40, 'fa', 6) + K.t(xa + 38 * i + 17, 68, '10', 'b ta'));
    for (let i = 0; i < 3; i++) h += K.f(clip(b - i), K.r(xb + 38 * i, 42, 34, 40, 'fg', 6) + K.t(xb + 38 * i + 17, 68, '10', 'b tg'));
    h += K.f(2 * v.m - 1, K.r(x0, 42, 70, 40, 'ff', 6) + K.t(x0 + 35, 68, '3 · 2', 'b tf'));
    h += K.f(1 - 2 * v.j, K.t(xa + (38 * a - 4) / 2, 106, `10${SUP(na)}`, 'b ta') + K.t(xb + (38 * b - 4) / 2, 106, `10${SUP(nb)}`, 'b tg'));
    h += K.f(2 * v.j - 1, K.cota(xa, 96, xb + 38 * b - 4, 96, '') + K.t(xa + (38 * (a + b) - 8 + hueco) / 2, 130, `10${SUP(na + nb)}`, 'B to'));
    h += K.f(v.n, K.t(170, 164, v.m > 0.5 ? '3 000 · 20 = 60 000' : '100 · 1 000 = 100 000', 'b'));
    return K.f(v.g, h) + K.f(v.est, VV.chip(170, 192, '2 800 · 19 ≈ 3 000 · 20', 'fc', 'tg'));
  };

  // ------------------------------------------------------------------------------------- 1 · cuadrado y raíz cuadrada
  xpLec('icf-ma-potencias-1', [
    ['La raíz es el lado',
      xpMira('dibujo', 'La **raíz cuadrada** hace lo contrario del cuadrado: da el área y pregunta por el lado.', { dib: tapete, v: { q: 0, s: 0, r: 0, d: 0 }, alto: 204 }, [
        ['Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', { q: 1 }],
        ['Probemos lados: con 5 hay 25 cuadritos, muy pocos.', { s: 5 }, '$5^2 = 25$'],
        ['Con 7 hay justo 49: el lado es 7.', { s: 7 }, '$7^2 = 49$'],
        ['Eso se escribe con el signo de raíz: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ['La raíz deshace el cuadrado: elevar 7 da 49 y sacar raíz vuelve a 7.', { d: 1 }, '$\\sqrt{7^2} = 7$'],
      ], 'La raíz cuadrada es el lado del cuadrado que tiene esa área: $\\sqrt{49} = 7$ porque $7 \\cdot 7 = 49$.'),
      xpHaz('potencia', 'Un tapete cuadrado tiene **81** cuadritos. Arrastra el lado hasta que el cuadrado tenga 81.', { modo: 'lado', meta: 9, max: 12 }, '$\\sqrt{81} = 9$, porque $9 \\cdot 9 = 81$.')],
    ['El signo y la potencia',
      xpMira('dibujo', 'Con números negativos hay que mirar **qué toma el cuadrado**: el número con su signo o solo el número.', { dib: signo, v: { a: 0, b: 0 }, alto: 130 }, [
        ['A la izquierda, el menos está dentro del paréntesis: se multiplica dos veces.', {}],
        ['Menos por menos da más: el resultado es 16.', { a: 1 }, '$(-4)^2 = 16$'],
        ['A la derecha no hay paréntesis: el cuadrado solo toma el 4.', { a: 1 }],
        ['Primero 4 por 4, que es 16, y después el menos: queda −16.', { a: 1, b: 1 }, '$-4^2 = -16$'],
        ['Primero la potencia y después el signo de afuera.', { a: 1, b: 1 }],
      ], 'Con paréntesis, el cuadrado toma el signo: $(-4)^2 = 16$. Sin paréntesis, solo el número: $-4^2 = -16$.'),
      xpHaz('fichas', 'Pon el valor de cada potencia.', { slots: fila('(−7)²', '−7²'), fichas: ['49', '−49', '14', '−14'], meta: ['49', '−49'], alto: 96, pista: 'Mira si el menos está dentro del paréntesis.' }, '$(-7)^2 = 49$ y $-7^2 = -49$.')],
    ['Raíces que no son exactas',
      xpMira('dibujo', 'Casi ninguna raíz es exacta. Para estimarla se **encierra** entre dos cuadrados conocidos.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, alto: 150 }, [
        ['¿Cuánto es la raíz de 20? Ningún entero por sí mismo da 20.', { x: 2 }],
        ['4 por 4 son 16, que se queda corto.', { x: 4 }, '$4^2 = 16$'],
        ['5 por 5 son 25, que se pasa.', { x: 5 }, '$5^2 = 25$'],
        ['Como 20 está entre 16 y 25, su raíz está entre 4 y 5.', { x: 4.5 }, '$4 < \\sqrt{20} < 5$'],
        ['Y está más cerca de 4.5: 4.5 por 4.5 da 20.25.', { x: 4.5 }, '$4.5^2 = 20.25$'],
      ], 'Una raíz no exacta se encierra entre los dos cuadrados conocidos más cercanos.'),
      xpHaz('dibujo', 'Arrastra la bandera hasta $\\sqrt{12}$, en décimas: el cuadrado de tu número debe quedar lo más cerca posible de 12.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, metas: { x: 3.5 }, alto: 196,
        manijas: [{ k: 'x', min: 2, max: 7, paso: 0.1, et: 'tu número' }], lee: v => `$${v.x}^2 = ${Math.round(v.x * v.x * 100) / 100}$`, dice: v => (v.x * v.x > 12.25 ? 'Su cuadrado se pasa de 12.' : v.x * v.x < 12.25 ? 'Su cuadrado se queda corto.' : 'Muy cerca de 12.') }, '$9 < 12 < 16$: está entre 3 y 4. Y $3.5^2 = 12.25$ es lo más cerca de 12.')],
    ['Si el lado crece',
      xpMira('dibujo', 'Cuando el lado de un cuadrado se multiplica, el área crece **mucho más**: por el número al cuadrado.', { dib: crece, v: { s: 0, c: 0 }, alto: 190 }, [
        ['Un cuadrado de lado 3 tiene 9 cuadritos.', { s: 3 }, '$3^2 = 9$'],
        ['Si el lado se duplica, a 6, el área no se duplica: son 36 cuadritos.', { s: 6 }, '$6^2 = 36$'],
        ['36 son 4 veces 9: lado por 2, área por 4.', { c: 1 }, '$2^2 = 4$'],
        ['Si el lado se triplica, a 9, hay 81 cuadritos: 9 veces los de antes.', { s: 9 }, '$3^2 = 9$'],
      ], 'Si el lado se multiplica por un número, el área se multiplica por ese número al cuadrado.'),
      xpHaz('potencia', 'Un cuadrado de lado 2 tiene 4 cuadritos. Arrastra el lado hasta uno con **16 veces** esos cuadritos.', { modo: 'lado', meta: 8, max: 10 }, '16 veces 4 son 64: lado 8. El lado creció 4 veces, porque $4^2 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Una huerta cuadrada tiene **169** matas, una en cada cuadrito. Arrastra el lado hasta que la huerta tenga 169.', { modo: 'lado', meta: 13, max: 15 }, '$\\sqrt{169} = 13$: 13 matas por lado.')],
  ], 'El cuadrado es un área y la raíz es su lado; el signo depende del paréntesis y las raíces no exactas se encierran.');

  xpAmplia('icf-ma-potencias-1', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: el cuadrado es un área',
        xpMira('dibujo', '**Elevar al cuadrado** es multiplicar un número por sí mismo. Se ve como los cuadritos de un cuadrado.', { dib: cuadritos, v: { s: 0, e: 0, no: 0 }, alto: 204 }, [
          ['En la lección de enteros multiplicar era repetir. Aquí repetimos el mismo número.', { s: 1 }],
          ['Un cuadrado de lado 3: 3 filas de 3 cuadritos.', { s: 3 }, '$3 \\cdot 3 = 9$'],
          ['Eso se escribe con un 2 pequeño arriba: 3 al cuadrado.', { e: 1 }, '$3^2 = 9$'],
          ['Con lado 5 son 5 filas de 5: 25 cuadritos.', { s: 5 }, '$5^2 = 25$'],
          ['Ojo: 5 al cuadrado no es 5 por 2. Es 5 por 5.', { no: 1 }, '$5^2 \\neq 10$'],
        ], 'Elevar al cuadrado es multiplicar un número por sí mismo: $5^2 = 5 \\cdot 5 = 25$, los cuadritos de un cuadrado de lado 5.'),
        xpHaz('potencia', 'Arrastra el lado hasta un cuadrado de **36** cuadritos.', { modo: 'lado', meta: 6, max: 10 }, '$6^2 = 36$: lado 6.'),
        xpHaz('fichas', 'Pon el valor de cada cuadrado.', { slots: fila('8²', '10²', '1²'), fichas: ['64', '100', '1', '16', '20', '2'], meta: ['64', '100', '1'], alto: 96, pista: 'Multiplica cada número por sí mismo, no por 2.' }, '$8^2 = 64$, $10^2 = 100$ y $1^2 = 1$.')],
    ],
    despues: [
      ['Más difícil: dos números con el mismo cuadrado',
        xpMira('dibujo', 'Si un número al cuadrado da 49, **hay dos respuestas**: una positiva y una negativa.', { dib: gemelos, v: { q: 0, x: 0, y: 0, d: 0, r: 0 }, alto: 226 }, [
          ['¿Qué número multiplicado por sí mismo da 49?', { q: 1 }],
          ['El 7, porque 7 por 7 es 49.', { x: 1 }, '$7 \\cdot 7 = 49$'],
          ['Pero también el −7: menos por menos da más.', { y: 1 }, '$(-7)(-7) = 49$'],
          ['Los dos están a 7 pasos del cero, uno a cada lado.', { d: 1 }, '$x^2 = 49 \\Rightarrow x = 7 \\text{ o } x = -7$'],
          ['El signo de raíz da solo el positivo: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ], 'Si $x^2 = 49$, x puede ser 7 o −7. El signo de raíz, $\\sqrt{49}$, da solo el 7.'),
        xpHaz('fichas', 'Pon los **dos** números que al cuadrado dan **100**.', { slots: fila('el positivo', 'el negativo'), fichas: ['10', '−10', '50', '−50'], meta: ['10', '−10'], alto: 96, pista: 'Piensa qué número por sí mismo da 100 y no olvides el negativo.' }, '$10^2 = 100$ y $(-10)^2 = 100$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un jardín cuadrado tiene un área de 144 m². Para ponerle una cerca alrededor se necesitan:', { letras: ABCD, paras: [['12 m'], ['36 m'], ['48 m'], ['72 m']] }, [
        ['Primero el lado: qué número por sí mismo da 144.', {}, '$\\sqrt{144} = 12$'],
        ['La A se queda con un solo lado: la cerca rodea los cuatro.', { luz: [0], nota: { 0: 'un solo lado' } }],
        ['La B parte el área entre 4: eso no da ningún lado.', { luz: [1], nota: { 1: '144 ÷ 4' } }],
        ['La D parte el área entre 2: tampoco.', { luz: [3], nota: { 3: '144 ÷ 2' } }],
        ['Cuatro lados de 12 son 48 m. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$4 \\cdot 12 = 48$'],
      ], 'El área da el lado con la raíz; la cerca suma los cuatro lados.'),
      xpHaz('hoja', 'Una baldosa cuadrada tiene 81 cm² de área. Toca su perímetro.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['9 cm'], ['36 cm'], ['20.25 cm'], ['18 cm']], pista: 'Saca primero el lado con la raíz y luego suma los cuatro lados.' }, '$\\sqrt{81} = 9$ y $4 \\cdot 9 = 36$ cm.')],
    cierre: 'El cuadrado es un área y la raíz, su lado; el signo depende del paréntesis; si el lado se multiplica, el área crece al cuadrado.',
  });

  // ----------------------------------------------------------------------------------------- 2 · potencias de diez
  xpLec('icf-ma-potencias-2', [
    ['Multiplicar potencias de diez',
      xpMira('dibujo', 'Multiplicar potencias de diez es **juntar los ceros**: los exponentes se suman.', { dib: vagones, v: { a: 2, b: 3, g: 0, j: 0, n: 0, m: 0, est: 0 }, alto: 208 }, [
        ['100 por 1 000: el primero tiene dos dieces y el segundo, tres.', { g: 1 }],
        ['Juntos son cinco dieces multiplicados: cinco ceros.', { j: 1 }, '$10^2 \\cdot 10^3 = 10^5$'],
        ['Por eso 100 por 1 000 da 100 000: los ceros se juntan.', { n: 1 }, '$100 \\cdot 1\\,000 = 100\\,000$'],
        ['Con números distintos de 10 se multiplican aparte: 3 000 por 20 son 6 con cuatro ceros.', { a: 3, b: 1, m: 1 }, '$3 \\cdot 2 \\cdot 10^{3+1} = 60\\,000$'],
        ['Para estimar, cada número se redondea a una cifra con ceros: 2 800 es casi 3 000.', { est: 1 }, '$2\\,800 \\cdot 19 \\approx 3\\,000 \\cdot 20$'],
      ], 'Al multiplicar potencias de diez se suman los exponentes: $10^2 \\cdot 10^3 = 10^5$.'),
      xpHaz('fichas', 'Junta los ceros: pon el resultado de cada producto.', { slots: fila('10² · 10⁴', '10⁵ · 10³'), fichas: ['10⁶', '10⁸', '10¹⁵', '10⁹'], meta: ['10⁶', '10⁸'], alto: 96, pista: 'Los exponentes se suman: 2 + 4 y 5 + 3.' }, '$10^{2+4} = 10^6$ y $10^{5+3} = 10^8$.')],
    ['Hacia lo pequeño',
      xpMira('dibujo', 'Con **exponente negativo** el número es menor que 1: el punto corre a la izquierda.', { dib: coma, v: { k: 0, n: '1', t: '1' }, alto: 130 }, [
        ['Empecemos en 1. Dividir entre 10 corre el punto un lugar a la izquierda.', { k: -1, t: '10⁻¹' }, '$10^{-1} = 0.1$'],
        ['Otra vez: una centésima.', { k: -2, t: '10⁻²' }, '$10^{-2} = 0.01$'],
        ['Y otra: una milésima. El exponente dice cuántos lugares.', { k: -3, t: '10⁻³' }, '$10^{-3} = 0.001$'],
        ['Por eso un milímetro es una milésima de metro.', { k: -3, t: '1 mm' }, '$1 \\text{ mm} = 10^{-3} \\text{ m}$'],
      ], 'Un exponente negativo achica: $10^{-3} = 0.001$, el punto corre tres lugares a la izquierda.'),
      xpHaz('dibujo', 'Corre el punto para multiplicar **45** por $10^{-2}$.', { dib: coma, v: { k: 0, n: '45', t: '45 × 10⁻²' }, metas: { k: -2 }, alto: 196,
        manijas: [{ k: 'k', min: -4, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('45', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$45 \\times 10^{-2} = 0.45$: dos lugares a la izquierda.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe un número muy grande o muy pequeño como un número entre 1 y 10 por una potencia de diez.', { dib: coma, v: { k: 0, n: '52000', t: '52 000' }, alto: 130 }, [
        ['52 000 tiene muchos ceros. Corramos el punto hasta dejar un solo número antes.', { k: 0 }],
        ['Cuatro lugares a la izquierda: queda 5.2.', { k: -4, t: '5.2' }, '$5.2$'],
        ['Para no cambiar el número, se multiplica por diez a la cuatro.', { k: -4, t: '5.2 · 10⁴' }, '$52\\,000 = 5.2 \\cdot 10^4$'],
        ['Con un número pequeño, como 0.0009, el exponente sale negativo.', { n: '9', k: -4, t: '9 · 10⁻⁴' }, '$0.0009 = 9 \\cdot 10^{-4}$'],
      ], 'Notación científica: un número entre 1 y 10 por una potencia de diez. Si el número es menor que 1, el exponente es negativo.'),
      xpHaz('dibujo', 'Escribe **6 300 000** en notación científica: mueve el exponente.', { dib: cient, v: { n: '6300000', m: '6.3', k: 0 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -4, max: 8, paso: 1, et: 'exponente' }], dice: v => (v.k === 6 ? 'Es el mismo número.' : 'No es el mismo número.') }, '$6\\,300\\,000 = 6.3 \\cdot 10^6$.')],
    ['Cuántas veces más',
      xpMira('dibujo', 'Para saber **cuántas veces más grande** es algo, se cuentan los saltos de × 10 entre los dos.', { dib: escalera, v: { k: 0, b: 0, lo: -2, hi: 4, tb: 'persona', t: 'una persona: 10⁰ = 1 m' }, alto: 150 }, [
        ['Una persona mide más o menos 1 m: diez a la cero.', {}],
        ['Un edificio mide 100 m. Saltemos de 10 en 10.', { k: 2, t: 'un edificio: 10² = 100 m' }, '$10^0 \\cdot 10^2 = 10^2$'],
        ['Dos saltos de × 10: el edificio es 100 veces más alto.', { k: 2, t: 'dos saltos: 100 veces' }, '$10^2 \\div 10^0 = 10^2 = 100$'],
        ['La cuenta es restar los exponentes: 2 menos 0.', { k: 2, t: 'exponentes: 2 − 0 = 2' }, '$2 - 0 = 2$'],
      ], 'Para comparar potencias de diez se restan los exponentes: cada salto de × 10 es diez veces más.'),
      xpHaz('dibujo', 'Una pulga mide $10^{-3}$ m y un perro, 1 m. Salta desde la pulga hasta el perro.', { dib: escalera, v: { k: 0, b: -3, lo: -4, hi: 2, tb: 'pulga', t: 'un perro: 1 m' }, metas: { k: 3 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'saltos de × 10' }], lee: v => `$10^{-3} \\cdot 10^{${v.k}} = 10^{${v.k - 3}}$` }, 'Tres saltos: el perro es $10^3 = 1\\,000$ veces más largo.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Un gigabyte son **mil millones** de bytes. Arrastra el exponente de 10 hasta mil millones.', { base: 10, meta: 9, max: 10 }, '$10^9 = 1\\,000\\,000\\,000$: un uno con nueve ceros.')],
  ], 'El exponente cuenta los ceros; al multiplicar se suman, al dividir se restan, y un exponente negativo achica.');

  xpAmplia('icf-ma-potencias-2', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: un uno con ceros',
        xpMira('dibujo', 'Una **potencia** repite un factor. Con el 10, el exponente cuenta los ceros.', { dib: ceros, v: { e: 0 }, alto: 212 }, [
          ['Antes elevamos al cuadrado: dos factores iguales. Puede haber más.', { e: 1 }, '$10^1 = 10$'],
          ['Dos factores de 10: un uno con dos ceros.', { e: 2 }, '$10^2 = 100$'],
          ['Tres factores: un uno con tres ceros, mil.', { e: 3 }, '$10^3 = 1\\,000$'],
          ['Seis factores: un millón. No hace falta contar, basta mirar el exponente.', { e: 6 }, '$10^6 = 1\\,000\\,000$'],
          ['Y sin ningún factor, diez a la cero vale 1.', { e: 0 }, '$10^0 = 1$'],
        ], 'En una potencia de diez el exponente cuenta los ceros: $10^4 = 10\\,000$, y $10^0 = 1$.'),
        xpHaz('potencia', 'Arrastra el exponente hasta **100 000**.', { base: 10, meta: 5, max: 7 }, '$10^5 = 100\\,000$: cinco ceros.')],
    ],
    despues: [
      ['Más difícil: operar en notación científica',
        xpMira('dibujo', 'Para multiplicar en notación científica, se multiplican **aparte** los números y las potencias.', { dib: pasos, v: { n: 0, l: ['(4 · 10³) · (3 · 10⁵)', '4 · 3 = 12', '10³ · 10⁵ = 10⁸', '12 · 10⁸ = 1.2 · 10⁹'] }, alto: 150 }, [
          ['Queremos multiplicar 4 por diez a la 3, por 3 por diez a la 5.', { n: 1 }],
          ['Primero los números: 4 por 3 son 12.', { n: 2 }, '$4 \\cdot 3 = 12$'],
          ['Después las potencias: los exponentes se suman, 3 más 5.', { n: 3 }, '$10^3 \\cdot 10^5 = 10^8$'],
          ['12 no está entre 1 y 10: se corre el punto y sube un exponente.', { n: 4 }, '$12 \\cdot 10^8 = 1.2 \\cdot 10^9$'],
        ], 'Números con números y potencias con potencias; al final se deja un número entre 1 y 10.'),
        xpHaz('fichas', 'Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: pon cada parte.', { slots: fila('números', 'potencias', 'resultado'), fichas: ['8', '10¹⁰', '8 · 10¹⁰', '6', '10²⁴', '8 · 10²⁴'], meta: ['8', '10¹⁰', '8 · 10¹⁰'], alto: 96, pista: 'Multiplica 2 por 4 y suma los exponentes 4 y 6.' }, '$2 \\cdot 4 = 8$ y $10^{4+6} = 10^{10}$: $8 \\cdot 10^{10}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'La distancia de la Tierra a Marte, en su punto más cercano, es de unos 55 000 000 km. En notación científica es:', { letras: ABCD, paras: [['55 · 10⁶ km'], ['5.5 · 10⁷ km'], ['5.5 · 10⁶ km'], ['5.5 · 10⁻⁷ km']] }, [
        ['Corremos el punto hasta dejar un solo número antes: 5.5.', {}, '$5.5$'],
        ['La A vale lo mismo, pero 55 no está entre 1 y 10.', { luz: [0], nota: { 0: 'no es científica' } }],
        ['La C contó solo los seis ceros: el punto corrió siete lugares.', { luz: [2], nota: { 2: 'un lugar menos' } }],
        ['La D tiene el exponente negativo: sería un número pequeñísimo.', { luz: [3], nota: { 3: 'signo' } }],
        ['Siete lugares: 5.5 por diez a la 7. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$55\\,000\\,000 = 5.5 \\cdot 10^7$'],
      ], 'Corre el punto hasta dejar un solo número antes y cuenta los lugares; si el número es pequeño, el exponente es negativo.'),
      xpHaz('hoja', 'Toca cómo se escribe $0.00008$ en notación científica.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['8 · 10⁵'], ['8 · 10⁻⁴'], ['8 · 10⁻⁵'], ['0.8 · 10⁻⁴']], pista: 'Cuenta los lugares que corre el punto hasta quedar después del 8.' }, 'El punto corre 5 lugares: $8 \\cdot 10^{-5}$.')],
    cierre: 'El exponente cuenta los ceros o los lugares del punto; para comparar, se restan los exponentes.',
  });

  // ------------------------------------------------------------------------------------------ 3 · el plano cartesiano
  xpLec('icf-ma-potencias-3', [
    ['Moverse en el plano',
      xpMira('dibujo', 'Moverse de lado **cambia la x**; moverse de alto **cambia la y**.', { dib: plano, v: pv({ x: -2, y: 4, et: '(−2, 4)' }), alto: 196 }, [
        ['Una ficha está en (−2, 4).', {}],
        ['Va 5 a la derecha: a la x se le suman 5.', { x: 3, cam: [-2, 4], et: '(3, 4)' }, '$-2 + 5 = 3$'],
        ['Luego baja 3: a la y se le restan 3.', { y: 1, cam: [-2, 4], et: '(3, 1)' }, '$4 - 3 = 1$'],
        ['Llegó a (3, 1). Derecha y arriba suman; izquierda y abajo restan.', { cam: [-2, 4] }, '$(-2 + 5, 4 - 3) = (3, 1)$'],
      ], 'A la derecha se suma a la x y a la izquierda se resta; arriba se suma a la y y abajo se resta.'),
      xpHaz('dibujo', 'Sales de $(1, -2)$. Muévete **3 a la izquierda** y **4 hacia arriba**: arrastra el punto.', { dib: plano, v: pv({ x: 1, y: -2, oculto: 1, pts: [[1, -2, 'salida']] }), metas: { x: -2, y: 2 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(1 - 3, -2 + 4) = (-2, 2)$.')],
    ['Signos y reflejos',
      xpMira('dibujo', 'Los ejes parten el plano en **cuatro** partes. Los signos dicen en cuál está un punto.', { dib: plano, v: pv({ x: 3, y: 2, et: '(3, 2)' }), alto: 196 }, [
        ['(3, 2): los dos positivos, arriba a la derecha.', {}],
        ['Si la x es negativa, el punto pasa a la izquierda: (−3, 2).', { x: -3, et: '(−3, 2)', ref: 'y' }, '$(3, 2) \\to (-3, 2)$'],
        ['Es su reflejo en el eje y, como en un espejo: igual de lejos, del otro lado.', { ref: 'y' }],
        ['En el eje x el reflejo cambia la y: (3, 2) pasa a (3, −2).', { x: 3, y: -2, et: '(3, −2)', ref: 'x' }, '$(3, 2) \\to (3, -2)$'],
      ], 'x negativa, a la izquierda; y negativa, abajo. Reflejar en el eje y cambia el signo de x; en el eje x, el de y.'),
      xpHaz('dibujo', 'Arrastra el punto al reflejo de $(2, 4)$ en el **eje y**, la línea resaltada.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, ref: 'y', pts: [[2, 4, '(2, 4)']] }), metas: { x: -2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'En el eje y solo cambia el signo de x: $(-2, 4)$.')],
    ['Las esquinas de un rectángulo',
      xpMira('dibujo', 'En un **rectángulo**, los lados opuestos se caminan igual. Así se halla una esquina que falta.', { dib: plano, v: pv({ x: 2, y: -2, oculto: 1, pts: [[-3, 1, 'A'], [-3, -2, 'B'], [2, -2, 'C']] }), alto: 196 }, [
        ['A, B y C son tres esquinas seguidas. Falta la cuarta, D.', {}],
        ['De B a A se suben 3: la x no cambia.', {}, '$(-3, -2) \\to (-3, 1)$'],
        ['De C a D también se suben 3: D tiene la x de C.', { x: 2, y: 1, oculto: 0, et: 'D', cam: [2, -2] }, '$(2, -2 + 3)$'],
        ['D queda en (2, 1): la x de C y la y de A.', { x: 2, y: 1, oculto: 0, et: 'D (2, 1)' }, '$D = (2, 1)$'],
      ], 'En un rectángulo, la esquina que falta toma la x de una vecina y la y de la otra.'),
      xpHaz('dibujo', 'A, B y C son tres esquinas seguidas de un rectángulo. Arrastra el punto a la cuarta esquina.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[1, 4, 'A'], [1, -1, 'B'], [-3, -1, 'C']] }), metas: { x: -3, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'La x de C y la y de A: $(-3, 4)$.')],
    ['Distancia en una misma línea',
      xpMira('dibujo', 'Si dos puntos están **a la misma altura**, la distancia es la resta de sus x.', { dib: plano, v: pv({ x: -3, y: -1, oculto: 1, cinta: [-3, -1], d: 0, pts: [[-3, -1, '(−3, −1)'], [4, -1, '(4, −1)']] }), alto: 196 }, [
        ['Dos puntos con la misma y: −1. ¿Qué tan lejos están?', {}],
        ['De −3 al cero hay 3 pasos.', { d: 3 }, '$3$'],
        ['Y del cero al 4, 4 más: 7 en total.', { d: 7 }, '$3 + 4 = 7$'],
        ['La cuenta es la x mayor menos la menor: 4 − (−3) = 7.', { d: 7 }, '$4 - (-3) = 7$'],
        ['Quien hace 4 − 3 = 1 olvida el tramo del otro lado del cero.', { d: 7 }, '$4 - 3 = 1 \\text{ no}$'],
      ], 'Con la misma y, la distancia es la x mayor menos la menor; si cruza el cero, se suman los dos tramos.'),
      xpHaz('dibujo', 'Mide la distancia de $(-5, 3)$ a $(2, 3)$: arrastra la cinta desde el primero.', { dib: plano, v: pv({ oculto: 1, cinta: [-5, 3], d: 0, pts: [[-5, 3, '(−5, 3)'], [2, 3, '(2, 3)']] }), metas: { d: 7 }, alto: 236,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'largo de la cinta' }] }, '$2 - (-5) = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La casa de Ana está en $(-3, -2)$. La de Beto queda **5 a la derecha** y **6 arriba** de la de Ana. Arrastra el punto a la casa de Beto.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, -2, 'Ana']] }), metas: { x: 2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(-3 + 5, -2 + 6) = (2, 4)$.')],
  ], 'Primero x, de lado, y después y, de alto; moverse suma o resta, reflejar cambia un signo y las distancias rectas restan.');

  xpAmplia('icf-ma-potencias-3', {
    conecta: 'icf-ma-potencias-2',
    desde: [
      ['Desde cero: dos números para un lugar',
        xpMira('dibujo', 'El **plano cartesiano** ubica un lugar con dos números: cuánto ir de lado y cuánto de alto.', { dib: plano, v: pv({ x: 0, y: 0, et: '(0, 0)' }), alto: 196 }, [
          ['Antes la recta tenía un solo número. Ahora hay dos rectas que se cruzan.', {}],
          ['El eje x va de lado y el eje y, de alto. Se cruzan en el origen.', {}, '$(0, 0)$'],
          ['Para ir a (3, 2), primero 3 a la derecha…', { x: 3, cam: [0, 0] }, '$x = 3$'],
          ['…y después 2 hacia arriba.', { y: 2, cam: [0, 0], et: '(3, 2)' }, '$(3, 2)$'],
          ['El orden importa: (2, 3) es otro lugar.', { x: 2, y: 3, et: '(2, 3)' }, '$(2, 3) \\neq (3, 2)$'],
        ], 'En un par (x, y) el primer número va de lado y el segundo, de alto, siempre desde el origen (0, 0).'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(4, 1)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: 4, y: 1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '4 a la derecha y 1 hacia arriba.'),
        xpHaz('dibujo', 'Ahora hasta $(-3, -4)$: los negativos van a la izquierda y hacia abajo.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: -3, y: -4 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '3 a la izquierda y 4 hacia abajo.')],
    ],
    despues: [
      ['Más difícil: por las calles y a mitad de camino',
        xpMira('dibujo', 'Entre dos puntos que no están en la misma línea, se puede ir **por las calles** o buscar el **punto medio**.', { dib: plano, v: pv({ x: -2, y: -1, oculto: 1, pts: [[-2, -1, '(−2, −1)'], [2, 3, '(2, 3)']] }), alto: 196 }, [
          ['De (−2, −1) a (2, 3). Por las calles se camina de lado y de alto.', {}],
          ['De lado, de −2 a 2: 4 cuadras.', { x: 2, oculto: 0, cam: [-2, -1] }, '$2 - (-2) = 4$'],
          ['De alto, de −1 a 3: 4 más. Por las calles son 8.', { y: 3, oculto: 0, cam: [-2, -1] }, '$4 + 4 = 8$'],
          ['A mitad de camino está el promedio de las x y el de las y.', { x: 0, y: 1, cam: null, et: '(0, 1)' }, '$\\left(\\tfrac{-2 + 2}{2}, \\tfrac{-1 + 3}{2}\\right) = (0, 1)$'],
        ], 'Por las calles se suman el tramo de lado y el de alto; el punto medio promedia las x y las y.'),
        xpHaz('dibujo', 'Arrastra el punto al **medio** entre $(-3, 2)$ y $(5, -4)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, 2, ''], [5, -4, '']] }), metas: { x: 1, y: -1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$\\tfrac{-3 + 5}{2} = 1$ y $\\tfrac{2 - 4}{2} = -1$: $(1, -1)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un plano, el punto A = (−2, 3) se traslada 4 unidades a la derecha y 5 hacia abajo. Queda en:', { letras: ABCD, paras: [['(−6, 8)'], ['(2, 8)'], ['(2, −2)'], ['(3, −1)']] }, [
        ['A la derecha se suma a la x: −2 + 4 = 2.', {}, '$-2 + 4 = 2$'],
        ['La A movió todo al revés: restó a la x y sumó a la y.', { luz: [0], nota: { 0: 'al revés' } }],
        ['La B bajó sumando: hacia abajo se resta.', { luz: [1], nota: { 1: 'abajo suma' } }],
        ['La D mezcló los movimientos: sumó 5 a la x y restó 4 a la y.', { luz: [3], nota: { 3: 'mezcló' } }],
        ['3 − 5 = −2: queda en (2, −2). La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$(2, -2)$'],
      ], 'Derecha suma a la x, abajo resta a la y: un movimiento para cada coordenada.'),
      xpHaz('hoja', 'Toca la distancia entre $(-6, 1)$ y $(2, 1)$.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['4'], ['8'], ['−8'], ['6']], pista: 'Tienen la misma y: resta las x con su signo.' }, '$2 - (-6) = 8$.')],
    cierre: 'Primero x, de lado; luego y, de alto. Moverse suma o resta, reflejar cambia un signo y una distancia que cruza el cero suma dos tramos.',
  });
}
;
//#archivo js/explora-icf-ma-3.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Árbol de a ramas y, en cada una, b: se ve la primera o las dos partes.
  const arbol = (v, K) => {
    let h = ''; const a = Math.round(v.a), b = Math.round(v.b), n = a * b, Y = k => 24 + (k + 0.5) * 160 / n;
    for (let i = 0; i < a; i++) { const y = Y(i * b + (b - 1) / 2); h += K.l(40, 104, 140, y, 'lg gr') + K.c(140, y, 6, 'fA'); for (let j = 0; j < b; j++) h += K.f(v.f, K.l(140, y, 260, Y(i * b + j), 'lm') + K.c(260, Y(i * b + j), 5, 'fG')); }
    return h + K.c(40, 104, 7, 'fF') + K.f(v.f, K.t(300, 108, n, 'b tg')) + K.t(170, 204, v.t || '', 's ta');
  };
  // Dos círculos que se cruzan: solo a, los dos, solo b.
  const venn = (v, K) => K.c(140, 100, 70, 'fa') + K.c(210, 100, 70, 'fg') + K.t(105, 106, v.a, 'b') + K.t(245, 106, v.b, 'b') + K.f(v.f, K.t(175, 106, v.m, 'b tf')) + K.t(170, 196, v.t || '', 's ta');
  // Bolsa: k de un color entre n; las primeras se marcan.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 60 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fG')).join('') + K.t(170, 160, v.t || '', 'ta');
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 80, et: e }));

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Buses y trenes: con «y» cada bus se une con cada tren; con «o» se escoge uno solo entre todos.
  const eleccion = (v, K) => {
    const YB = i => 48 + 34 * i, YT = j => 30 + 27 * j;
    let h = '', l = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) l += K.f(clip(v.y * 24 - (i * 6 + j)), K.l(80, YB(i) + 11, 260, YT(j) + 11, 'lm'));
    h += K.f(clip(v.y * 2), l);
    let m = K.t(55, 20, 'buses', 'ta') + K.t(285, 20, 'trenes', 'tg');
    for (let i = 0; i < 4; i++) m += K.r(30, YB(i), 50, 22, 'fa', 6) + K.t(55, YB(i) + 16, `B${i + 1}`, 's') + K.c(40, YB(i) + 23, 3, 'fk') + K.c(70, YB(i) + 23, 3, 'fk');
    for (let j = 0; j < 6; j++) m += K.r(260, YT(j), 50, 22, 'fg', 6) + K.t(285, YT(j) + 16, `T${j + 1}`, 's');
    h += K.f(v.a, m);
    h += K.f(2 * v.y - 1, K.r(122, 76, 96, 32, 'fc', 10) + K.t(170, 98, '24 viajes', 'b ta'));
    h += K.f(v.o, `<rect class="xl lg d gr" x="20" y="28" width="70" height="154" rx="12"/><rect class="xl lg d gr" x="250" y="24" width="70" height="170" rx="12"/>` + K.t(170, 86, '10 opciones', 'b tg') + K.t(170, 110, 'eliges una', 's tm') +
      VV.flecha(150, 124, 92, YB(1) + 11, 'lg gr', { fluye: true }) + VV.punto(82, YB(1) + 11, 'fG', 5));
    h += K.f(v.q, VV.chip(88, 209, 'y: 4 · 6 = 24', 'fa') + VV.chip(252, 209, 'o: 4 + 6 = 10', 'fg'));
    return h + K.f(v.r, K.t(170, 236, '«y» multiplica · «o» suma', 'b'));
  };
  // Cuatro situaciones en las que dos cosas cambian de lugar: ¿resulta otra cosa o la misma?
  const cambia = (v, K) => {
    const P = [[6, 4], [176, 4], [6, 116], [176, 116]], keys = [v.a, v.b, v.c, v.d];
    const nom = ['oro y plata', 'dos sabores', 'clave de 3', 'equipo de 4'], importa = [true, false, true, false];
    let h = '';
    P.forEach(([x, y], i) => {
      const cx = x + 79, cy = y + 46, t = clip(keys[i]), sube = Math.sin(Math.PI * t);
      h += K.r(x, y, 158, 106, 'fc', 12) + K.t(cx, y + 16, nom[i], 's');
      if (i === 0) {
        h += K.r(cx - 42, cy + 4, 36, 22, 'fg', 4) + K.r(cx + 6, cy + 10, 36, 16, 'fz', 3) + K.t(cx - 24, cy + 20, '1.º', 's') + K.t(cx + 24, cy + 22, '2.º', 's');
        h += VV.bola(cx - 24 + 48 * t, cy - 6 - 8 * sube, 9, 'fa', 'A') + VV.bola(cx + 24 - 48 * t, cy - 6 + 12 * sube, 9, 'ff', 'B');
      } else if (i === 1) {
        h += K.p([[cx - 20, cy + 4], [cx + 20, cy + 4], [cx + 13, cy + 28], [cx - 13, cy + 28]], 'fa') +
          K.c(cx + 20 * sube, cy - 3 - 15 * t, 9, 'fG') + K.c(cx - 20 * sube, cy - 18 + 15 * t, 9, 'fF');
      } else if (i === 2) {
        [['1', -34 + 68 * t, -22 * sube], ['2', 0, 0], ['3', 34 - 68 * t, 22 * sube]].forEach(([d, dx, dy]) => { h += K.r(cx + dx - 12, cy - 4 + dy, 24, 20, 'fa', 5) + K.t(cx + dx, cy + 12 + dy, d, 'b'); });
      } else {
        ['A', 'B', 'C', 'D'].forEach((n, k) => { const [px, py] = K.at(cx, cy + 2, 17, 90 * k + 180 * t); h += VV.bola(px, py, 9, 'fg', n); });
      }
      const dice = v.e > 0.5 ? (importa[i] ? 'permutación' : 'combinación') : importa[i] ? 'importa' : 'no importa';
      h += K.f(2 * t - 1, VV.chip(cx, y + 89, dice, importa[i] ? 'ff' : 'fa'));
    });
    return h;
  };
  // Siete corredoras y tres puestos: cada puesto que se llena deja una opción menos.
  const podio = (v, K) => {
    const X = i => 41 + 43 * i, sube = { 3: [170, 118, v.a], 1: [90, 134, v.b], 5: [250, 144, v.c] };
    let h = K.r(60, 150, 60, 42, 'fc', 5) + K.r(140, 134, 60, 58, 'fg', 5) + K.r(220, 160, 60, 32, 'ff', 5) + K.t(90, 208, 'plata', 's tm') + K.t(170, 208, 'oro', 's tm') + K.t(250, 208, 'bronce', 's tm');
    h += K.f(2 * v.a - 1, K.t(170, 172, '7', 'B')) + K.f(2 * v.b - 1, K.t(90, 180, '6', 'B')) + K.f(2 * v.c - 1, K.t(250, 184, '5', 'B'));
    const quedan = 7 - [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 7; i++) { const s = sube[i], t = s ? clip(s[2]) : 0; h += K.f(v.r, VV.bola(mez(X(i), s ? s[0] : 0, t), mez(52, s ? s[1] : 0, t), 13, t > 0.5 ? 'fa' : 'fc', i + 1)); }
    h += K.f(v.r * (1 - 2 * v.t), K.t(14, 94, `quedan ${quedan}`, 's tm', 'start'));
    return h + K.f(v.t, K.t(170, 22, '7 · 6 · 5 = 210', 'b to'));
  };
  // Tres personas en seis órdenes son un solo grupo; por eso se divide.
  const seisUno = (v, K) => {
    const ORD = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];
    let h = K.f(v.g, ['A', 'B', 'C'].map((n, i) => VV.bola(136 + 34 * i, 22, 13, ['fa', 'fg', 'ff'][i], n)).join(''));
    ORD.forEach((s, i) => { const x = 70 + 100 * (i % 3), y = 50 + 36 * Math.floor(i / 3); h += K.f(clip(v.o * 6 - i), K.r(x - 34, y, 68, 28, v.s > 0.5 ? 'fa' : 'fc', 7) + K.t(x, y + 20, s, 'b')); });
    h += K.f(v.s, `<rect class="xl lg d gr" x="24" y="42" width="292" height="80" rx="22"/>` + K.t(170, 140, 'un solo grupo: 6 órdenes', 'tg'));
    let b = '';
    for (let i = 0; i < 35; i++) b += K.f(clip(v.n * 35 - i), K.r(31 + 8 * i, 152, 6, 18, 'fa', 2));
    h += K.f(v.n, b + K.t(170, 190, '210 ÷ 6 = 35 grupos', 'ta'));
    let d = '';
    for (let i = 0; i < 7; i++) d += K.c(74 + 32 * i, 214, 9, i < 5 ? 'fA' : 'fG');
    return h + K.f(v.m, d + `<rect class="xl la" x="60" y="201" width="156" height="26" rx="13"/>` + K.t(170, 246, 'escoger 5 es dejar 2: 21', 'tg'));
  };
  // Las caras del dado que sirven se encienden y la marca se mueve entre 0 y 1.
  const dado = (v, K) => {
    const PIP = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    let h = '';
    PIP.forEach((l, i) => {
      const x = 45 + 50 * i, f = Math.max(i === 2 ? v.tres : 0, i % 2 ? v.par : 0, v.all);
      h += K.f(v.d, K.r(x - 20, 24, 40, 40, 'fc', 9) + K.f(f, K.r(x - 20, 24, 40, 40, 'fa', 9)) + l.map(([a, b]) => K.c(x + 10 * a, 44 + 10 * b, 3.4, 'fk')).join(''));
    });
    h += K.l(40, 142, 300, 142, 'gr') + [0, 1 / 6, 1 / 3, 0.5, 2 / 3, 5 / 6, 1].map(t => K.l(40 + 260 * t, 136, 40 + 260 * t, 148, 'lm')).join('');
    h += K.t(40, 168, '0', 'b') + K.t(300, 168, '1', 'b') + K.t(14, 188, 'imposible', 's tm', 'start') + K.t(326, 188, 'seguro', 's tm', 'end');
    const dice = v.all > 0.5 ? 'menos de 7: 1' : v.par > 0.5 ? 'par: 1/2' : v.tres > 0.5 ? 'un 3: 1/6' : 'un 7: 0';
    const x = 40 + 260 * v.m;
    return h + K.f(v.q, VV.flecha(Math.max(70, Math.min(270, x)), 112, x, 132, 'la') + VV.chip(Math.max(70, Math.min(270, x)), 98, dice, 'fa') + VV.punto(x, 142));
  };
  // Lo contrario completa el 100 %; con dos dados se cuentan las parejas de cada suma.
  const parejas = (v, K) => {
    let h = K.f(v.a, K.r(20, 14, 90, 24, 'fa', 6) + K.r(110, 14, 210, 24, 'fg', 6) + K.t(65, 31, 'llueve 30 %', 's') + K.t(215, 31, 'no llueve 70 %', 's'));
    let g = '';
    for (let a = 1; a <= 6; a++) {
      g += K.t(40 + 23 * a - 12, 56, a, 's ta') + K.t(30, 61 + 23 * a - 7, a, 's tg');
      for (let b = 1; b <= 6; b++) {
        const x = 40 + 23 * (a - 1), y = 62 + 23 * (b - 1), s = a + b;
        g += K.r(x, y, 21, 21, 'fc', 4) + (s === 3 ? K.f(v.s3, K.r(x, y, 21, 21, 'fA', 4)) : '') + (s === 2 ? K.f(v.s2, K.r(x, y, 21, 21, 'fG', 4)) : '') + (s === 7 ? K.f(v.c, K.r(x, y, 21, 21, 'ff', 4)) : '');
      }
    }
    h += K.f(v.g, g + K.t(194, 76, '36 parejas', 'b', 'start'));
    h += K.f(v.s3, K.t(194, 102, 'suma 3: 2 de 36', 's ta', 'start')) + K.f(v.s2, K.t(194, 124, 'suma 2: 1 de 36', 's tg', 'start'));
    let b = K.l(196, 192, 320, 192, 'lm');
    [[2, 1, 'fG'], [3, 2, 'fA'], [7, 6, 'ff']].forEach(([s, n, t], i) => { const x = 214 + 42 * i; b += K.r(x - 12, 192 - 8 * n * clip(v.c), 24, 8 * n * clip(v.c), t, 3) + K.t(x, 210, `${s}`, 's tm'); });
    b += K.t(298, 138, '6 de 36', 's tf');
    return h + K.f(v.c, b);
  };
  // Veinte personas; el lazo encierra a quienes cuentan como total y se pintan las que sirven.
  const entre = (v, K) => {
    const X = i => 82 + 24 * i, borde = n => 70 + 24 * n, rt = borde(v.rt), rb = borde(v.rb), medio = 76, bajo = 76 + 50 * clip(v.bt), f = Math.round(v.f);
    let h = '';
    for (let fil = 0; fil < 2; fil++) {
      h += K.t(8, 56 + 50 * fil, fil ? 'hombres' : 'mujeres', 's tm', 'start');
      for (let i = 0; i < 10; i++) {
        const gafas = i < (fil ? 2 : 4), dentro = fil ? v.bt > 0.5 && i + 0.5 < v.rb : i + 0.5 < v.rt, sirve = f === 0 ? !fil : f === 1 ? gafas : !fil && gafas;
        let p = K.c(X(i), 52 + 50 * fil, 9, sirve && dentro ? (f === 1 ? 'fG' : 'fA') : 'fc');
        if (gafas) p += `<circle class="xl" cx="${X(i) - 4}" cy="${49 + 50 * fil}" r="3.4"/><circle class="xl" cx="${X(i) + 4}" cy="${49 + 50 * fil}" r="3.4"/>`;
        h += K.f(v.g * (dentro ? 1 : 0.3), p);
      }
    }
    h += K.f(v.g, K.pl([[70, 30], [rt, 30], [rt, medio], [rb, medio], [rb, bajo], [70, bajo], [70, 30]], 'lf gr'));
    const [frac, dice] = v.s > 0.5 ? ['4/10  y  4/6', 'el mismo 4, otro total'] : f === 0 ? ['10/20', 'entre todos: mujer'] : f === 1 ? ['6/20', 'entre todos: con gafas'] : v.rt > 7 ? ['4/10', 'entre las mujeres: gafas'] : ['4/6', 'entre los de gafas: mujer'];
    return h + K.f(v.g, K.t(170, 164, frac, 'B ta') + K.t(170, 192, dice, v.s > 0.5 ? 'tg' : 'tm'));
  };
  // Un cuadrado de área 1: las columnas son lo que hace A y las franjas, lo que hace B.
  const cuadro = (v, K) => {
    let h = K.f(v.i, K.r(96, 34, 160, 152, 'fc', 4));
    h += K.f(v.d, K.r(96, 34, 80, 152, 'fa', 3) + K.r(176, 34, 80, 38, 'fa', 3) + K.t(88, 100, 'alguno:', 's ta', 'end') + K.t(300, 70, '5/8', 'B ta'));
    h += K.f(v.c, K.r(176, 72, 80, 114, 'ff', 3) + K.t(300, 134, '3/8', 'B tf') + K.t(300, 156, 'ninguno', 's tf'));
    h += K.f(v.e, K.r(96, 34, 80, 38, 'fG', 3) + K.t(170, 214, 'aquí aciertan los dos: se contaría doble', 's tg'));
    let l = K.l(176, 34, 176, 186, '');
    for (let k = 1; k < 4; k++) l += K.l(96, 34 + 38 * k, 256, 34 + 38 * k, k === 1 ? '' : 'lm');
    return h + K.f(v.i, l) + K.f(v.a, K.t(136, 24, 'A acierta', 's') + K.t(216, 24, 'A falla', 's') + K.t(88, 57, 'B acierta', 's', 'end') + K.t(88, 133, 'B falla', 's', 'end'));
  };

  xpLec('icf-ma-azar-1', [
    ['Y multiplica',
      xpMira('dibujo', 'Empecemos por la idea: si haces una cosa **y además** otra, los casos se multiplican.', { dib: arbol, v: { a: 2, b: 3, f: 0, t: '' }, alto: 212 }, [
        ['Dos camisas: dos ramas.', {}],
        ['Con cada camisa van tres pantalones.', { f: 1 }],
        ['Son seis pintas: cada rama se abre en tres.', { t: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
        ['Con tres camisas habría nueve.', { a: 3, t: '3 · 3 = 9' }, '$3 \\cdot 3 = 9$'],
        ['No se suma: cada una va con cada una.', {}],
      ], 'Una cosa y además otra: se multiplica.'),
      xpHaz('dibujo', 'Hay 3 sopas. Mueve los jugos hasta que haya **15** almuerzos de sopa y jugo.', { dib: (v, K) => arbol({ a: 3, b: v.b, f: 1 }, K), v: { b: 2 }, metas: { b: 5 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 7, paso: 1, et: 'jugos' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Cada sopa va con cada jugo.' }, '$3 \\cdot 5 = 15$.')],
    ['O suma',
      xpMira('dibujo', 'Segunda idea: si escoges **una sola** cosa, los casos se suman.', { dib: eleccion, v: { a: 0, y: 0, o: 0, q: 0, r: 0 }, alto: 244 }, [
        ['Hay 4 buses y 6 trenes.', { a: 1 }],
        ['Ir en bus y volver en tren: dos decisiones.', { y: 1 }, '$4 \\cdot 6 = 24$'],
        ['Ir en bus o en tren: una sola decisión.', { y: 0, o: 1 }, '$4 + 6 = 10$'],
        ['Pregúntate si al final tienes una cosa o dos.', { q: 1 }],
        ['Y multiplica; o, escogiendo una sola, suma.', { r: 1 }],
      ], 'Dos decisiones se multiplican; una sola elección entre grupos se suma.'),
      xpHaz('fichas', '6 libros y 3 revistas. Pon cuántas maneras hay de llevar un libro **y** una revista, y de llevar **una sola** cosa.', { slots: fila('libro y revista', 'una sola'), fichas: ['18', '9', '63', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'La primera son dos decisiones; la segunda, una.' }, '$6 \\cdot 3 = 18$ y $6 + 3 = 9$.')],
    ['Lo que se cuenta dos veces',
      xpMira('dibujo', 'Tercera idea: lo que está en **los dos** grupos se cuenta una sola vez.', { dib: venn, v: { a: 12, b: 8, m: 4, f: 0, t: '' }, alto: 204 }, [
        ['A nadar van 16 y a correr 12.', { t: '16 nadan · 12 corren' }],
        ['Pero 4 hacen las dos cosas: están en el centro.', { f: 1 }],
        ['Solo nadan 12 y solo corren 8.', {}, '$16 - 4 = 12 \\quad 12 - 4 = 8$'],
        ['Si sumas 16 y 12, los 4 entran dos veces.', { t: '16 + 12 = 28' }, '$16 + 12 = 28$'],
        ['Por eso se quitan una vez: son 24.', { t: '28 − 4 = 24' }, '$28 - 4 = 24$'],
      ], 'Alguno = suma de los dos grupos − los que están en ambos.'),
      xpHaz('fichas', '10 cantan, 7 bailan y 3 hacen las dos. Pon cuántos solo cantan y cuántos hacen alguna.', { slots: fila('solo cantan', 'alguna'), fichas: ['7', '14', '17', '13', '20'], meta: ['7', '14'], alto: 96, pista: 'Quita los 3 a los que cantan; y a la suma, una sola vez.' }, '$10 - 3 = 7$ y $10 + 7 - 3 = 14$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una clave lleva una vocal y luego dos dígitos que pueden repetirse. Pon las opciones de cada casilla y el total.', { slots: fila('vocal', 'dígito', 'dígito', 'total').map(s => ({ ...s, w: 62 })), fichas: ['5', '10', '10', '500', '9', '450', '25'], meta: ['5', '10', '10', '500'], alto: 96, pista: 'Los dígitos se pueden repetir: no se pierde ninguno.' }, '$5 \\cdot 10 \\cdot 10 = 500$.')],
  ], 'Y multiplica, o suma, y lo repetido se quita una vez.');

  xpLec('icf-ma-azar-2', [
    ['¿Importa el orden?',
      xpMira('dibujo', 'Empecemos por la idea: cambia dos de lugar y mira si el resultado **es otro**.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Si cambias oro y plata, gana otro: importa.', { a: 1 }],
        ['Mango y mora o mora y mango: el mismo vaso.', { b: 1 }],
        ['123 no abre lo que abre 321.', { c: 1 }],
        ['El equipo es el mismo aunque los nombres estén al revés.', { d: 1 }],
        ['Con orden es permutación; sin orden, combinación.', { e: 1 }],
      ], 'Cambia el orden: si sale otra cosa, importa.'),
      xpHaz('hoja', 'Subraya los **dos** casos en que el orden **no** importa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Escoger tres cartas para quedarse'], ['Presidenta y secretaria'], ['Dos amigos para ir al cine'], ['Las letras de una placa']], pista: 'En alguno, cambiar de lugar cambia el resultado.' }, 'Las cartas y los amigos son los mismos.')],
    ['Con orden',
      xpMira('dibujo', 'Segunda idea: con orden, cada puesto **gasta** una opción.', { dib: podio, v: { r: 0, a: 0, b: 0, c: 0, t: 0 }, alto: 214 }, [
        ['Siete corredoras y tres medallas.', { r: 1 }],
        ['Para el oro hay siete.', { a: 1 }],
        ['Para la plata quedan seis.', { b: 1 }],
        ['Para el bronce, cinco.', { c: 1 }],
        ['Se multiplican: 210 podios.', { t: 1 }, '$7 \\cdot 6 \\cdot 5 = 210$'],
      ], 'Con orden: n por (n − 1) por… tantas veces como puestos.'),
      xpHaz('fichas', '9 personas, capitán y portero. Pon las opciones de cada puesto y el total.', { slots: fila('capitán', 'portero', 'total'), fichas: ['9', '8', '72', '81', '36', '17'], meta: ['9', '8', '72'], alto: 96, pista: 'Quien es capitán ya no puede ser portero.' }, '$9 \\cdot 8 = 72$.')],
    ['Sin orden se divide',
      xpMira('dibujo', 'Tercera idea: sin orden, cada grupo se contó **varias veces**.', { dib: seisUno, v: { g: 0, o: 0, s: 0, n: 0, m: 0 }, alto: 252 }, [
        ['Escoge a Ana, Beto y Caro.', { g: 1 }],
        ['Contando con orden aparecen seis veces.', { o: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
        ['Pero es el mismo grupo.', { s: 1 }],
        ['Con 7 personas: 210 con orden, entre 6.', { n: 1 }, '$210 \\div 6 = 35$'],
        ['Y escoger 5 de 7 es lo mismo que dejar 2.', { m: 1 }, '$\\tfrac{7 \\cdot 6}{2} = 21$'],
      ], 'Sin orden: cuenta con orden y divide entre los órdenes del grupo.'),
      xpHaz('fichas', 'De 6 personas se escogen 2 sin orden. Pon las parejas con orden y sin orden.', { slots: fila('con orden', 'sin orden'), fichas: ['30', '15', '12', '36', '60'], meta: ['30', '15'], alto: 96, pista: 'Cada pareja salió dos veces.' }, '$6 \\cdot 5 = 30$ y $30 \\div 2 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '4 médicas y 3 enfermeros; se escogen 2 médicas y 1 enfermero. Pon cada elección y el total.', { slots: fila('médicas', 'enfermero', 'total'), fichas: ['6', '3', '18', '12', '9', '35'], meta: ['6', '3', '18'], alto: 96, pista: 'Las médicas van sin orden: 4 por 3 entre 2.' }, '$6 \\cdot 3 = 18$.')],
  ], 'Orden, puestos y división: esas tres preguntas bastan.');

  xpLec('icf-ma-azar-3', [
    ['Favorables entre posibles',
      xpMira('dibujo', 'Empecemos por la idea: la probabilidad es **qué parte** de los casos sirve.', { dib: bolsa, v: { n: 8, k: 2, t: '' }, alto: 176 }, [
        ['Ocho bolas; dos de un color.', {}],
        ['Sirven dos de ocho: un cuarto.', { t: '2 de 8' }, '$\\tfrac28 = \\tfrac14$'],
        ['Con cuatro de ocho, la mitad.', { k: 4, t: '4 de 8' }, '$\\tfrac48 = \\tfrac12$'],
        ['Cuatro de dieciséis: otra vez un cuarto.', { n: 16, t: '4 de 16' }, '$\\tfrac{4}{16} = \\tfrac14$'],
        ['Más favorables no es más probable: mira el total.', {}],
      ], 'Favorables entre posibles; y se compara la parte, no la cantidad.'),
      xpHaz('dibujo', 'Hay 12 bolas. Mueve las del color hasta que su probabilidad sea $\\tfrac13$.', { dib: (v, K) => bolsa({ n: 12, k: v.k }, K), v: { k: 1 }, metas: { k: 4 }, alto: 220, manijas: [{ k: 'k', min: 0, max: 12, paso: 1, et: 'del color' }], lee: v => `$\\tfrac{${v.k}}{12}$`, dice: () => 'Un tercio de doce.' }, '$\\tfrac{4}{12} = \\tfrac13$.')],
    ['De 0 a 1',
      xpMira('dibujo', 'Segunda idea: va de **0** (imposible) a **1** (seguro).', { dib: dado, v: { d: 0, q: 0, m: 0, tres: 0, par: 0, all: 0 }, alto: 196 }, [
        ['Un dado de seis caras.', { d: 1 }],
        ['Que salga 7 es imposible.', { q: 1 }],
        ['Que salga 3: una de seis.', { m: 0.1667, tres: 1 }],
        ['Que salga par: tres de seis.', { m: 0.5, tres: 0, par: 1 }],
        ['Menor que 7: siempre.', { m: 1, par: 0, all: 1 }],
      ], 'Nunca es negativa ni pasa de 1.'),
      xpHaz('fichas', 'Una tarjeta del 1 al 5. Pon la probabilidad de que sea mayor que 3 y de que sea mayor que 5.', { slots: fila('mayor que 3', 'mayor que 5'), fichas: ['2/5', '0', '3/5', '1', '5/2'], meta: ['2/5', '0'], alto: 96, pista: 'Cuenta las que sirven: el 3 no es mayor que 3.' }, 'Sirven el 4 y el 5; mayor que 5 no hay.')],
    ['Lo contrario y dos dados',
      xpMira('dibujo', 'Tercera idea: lo que pasa y lo que no **completan 1**; con dos dados se cuentan **parejas**.', { dib: parejas, v: { a: 0, g: 0, s3: 0, s2: 0, c: 0 }, alto: 216 }, [
        ['Si llueve con 30 %, no llueve con 70 %.', { a: 1 }],
        ['Dos dados: 36 parejas ordenadas.', { g: 1 }, '$6 \\cdot 6 = 36$'],
        ['La suma 3 sale de dos parejas.', { s3: 1 }],
        ['La suma 2, de una sola.', { s2: 1 }],
        ['Por eso no todas las sumas son igual de fáciles.', { c: 1 }],
      ], 'Contrario: 1 menos. Dos dados: 36 parejas ordenadas.'),
      xpHaz('fichas', 'Pon en cuántas parejas la suma es 4 y la probabilidad de que **no** sea 4.', { slots: fila('parejas', 'no es 4'), fichas: ['3', '33/36', '2', '3/36', '1/11'], meta: ['3', '33/36'], alto: 96, pista: 'Busca las parejas ordenadas, como (1, 3), y réstalas de 36.' }, 'Tres parejas; las otras 33 no.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Urna A: 3 rojas de 6. Urna B: 4 rojas de 10. Pon la probabilidad de roja en cada una.', { slots: fila('urna A', 'urna B'), fichas: ['1/2', '2/5', '3/4', '1/3', '4/6'], meta: ['1/2', '2/5'], alto: 96, pista: 'Divide entre todas las bolas de su urna.' }, 'B tiene más rojas, pero A es más probable.')],
  ], 'Parte del total, entre 0 y 1, y lo contrario completa.');

  xpLec('icf-ma-azar-4', [
    ['¿Sobre quiénes?',
      xpMira('dibujo', 'Empecemos por la idea: la pregunta dice **entre quiénes** se escoge.', { dib: entre, v: { g: 0, rt: 10, rb: 10, bt: 1, f: 0, s: 0 }, alto: 200 }, [
        ['Entre todos, la probabilidad de una mujer es 10 de 20.', { g: 1 }, '$\\tfrac{10}{20}$'],
        ['Entre todos, con gafas: 6 de 20.', { f: 1 }, '$\\tfrac{6}{20}$'],
        ['Entre las mujeres, con gafas: 4 de 10.', { f: 2, bt: 0 }, '$\\tfrac{4}{10}$'],
        ['Entre los de gafas, mujer: 4 de 6.', { rt: 4, rb: 2, bt: 1 }, '$\\tfrac46$'],
        ['El mismo 4, sobre totales distintos.', { s: 1 }],
      ], 'Primero di entre quiénes se escoge: ese es el total.'),
      xpHaz('fichas', 'De 30 trabajan 12 de noche; de esos, 3 en moto. Pon la de moto **entre los de la noche** y la de noche **entre todos**.', { slots: fila('moto | noche', 'noche'), fichas: ['1/4', '2/5', '1/10', '3/30', '12/3'], meta: ['1/4', '2/5'], alto: 96, pista: 'La primera se divide entre 12.' }, '$\\tfrac{3}{12} = \\tfrac14$ y $\\tfrac{12}{30} = \\tfrac25$.')],
    ['Con o sin devolver',
      xpMira('dibujo', 'Segunda idea: si no se devuelve, la **segunda vez** cambia.', { dib: bolsa, v: { n: 5, k: 3, t: '' }, alto: 176 }, [
        ['Tres naranjas de cinco.', { t: '3/5' }],
        ['Saco una y la devuelvo: sigue igual.', { t: 'otra vez 3/5' }, '$\\tfrac35 \\cdot \\tfrac35$'],
        ['Saco una naranja y la guardo.', { n: 4, k: 2, t: 'quedan 2 de 4' }],
        ['Ahora la segunda es 2 de 4.', {}, '$\\tfrac35 \\cdot \\tfrac24$'],
        ['Cambian los dos números: las que sirven y el total.', {}],
      ], 'Sin devolver hay una menos en el total, y quizá una menos que sirve.'),
      xpHaz('fichas', '4 rojas y 4 blancas. Sale una roja y **no** se devuelve. Pon la probabilidad de otra roja y de blanca.', { slots: fila('otra roja', 'blanca'), fichas: ['3/7', '4/7', '4/8', '3/8', '1/2'], meta: ['3/7', '4/7'], alto: 96, pista: 'Quedan 7 bolas.' }, 'Quedan 3 rojas y 4 blancas de 7.')],
    ['Al menos uno',
      xpMira('dibujo', 'Tercera idea: «al menos uno» es **todo menos ninguno**.', { dib: cuadro, v: { i: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Uno acierta con un medio y otro con un cuarto.', { i: 1 }],
        ['Fallan con un medio y tres cuartos.', { a: 1 }],
        ['Que fallen los dos: se multiplica.', { c: 1 }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
        ['Lo demás es que acierte alguno.', { d: 1 }, '$1 - \\tfrac38 = \\tfrac58$'],
        ['Sumar los aciertos contaría dos veces cuando aciertan ambos.', { e: 1 }],
      ], 'Alguno = 1 − ninguno.'),
      xpHaz('fichas', 'Dos focos fallan con 1/3 cada uno, sin afectarse. Pon la de que fallen ambos y la de que alguno sirva.', { slots: fila('fallan ambos', 'alguno sirve'), fichas: ['1/9', '8/9', '2/3', '4/9', '1/6'], meta: ['1/9', '8/9'], alto: 96, pista: 'Multiplica los fallos y réstalo de 1.' }, '$\\tfrac13 \\cdot \\tfrac13 = \\tfrac19$ y $1 - \\tfrac19$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '2 verdes y 4 azules; se sacan dos **sin devolver**. Pon la de azul primero y la de dos azules.', { slots: fila('1.ª azul', 'dos azules'), fichas: ['2/3', '2/5', '4/9', '3/5', '7/6'], meta: ['2/3', '2/5'], alto: 96, pista: 'Después de una azul quedan cinco bolas: ¿cuántas son azules?' }, '$\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
  ], 'Entre quiénes, qué queda y todo menos ninguno.');
}
;
//#archivo js/explora-icf-ma-3-pasos.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde contar
// parejas en una tabla, ordenar en fila, qué es la probabilidad y cómo se lee una tabla con totales, hasta las trampas que más
// salen (sumar en vez de multiplicar, contar con orden lo que no lo tiene, casos que no son igual de probables, el total equivocado).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Bolsa: k rojas (de color) entre n bolas.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 50 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fc')).join('') + K.t(170, 150, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const camisa = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${[[-14, -9], [-6, -13], [0, -8], [6, -13], [14, -9], [10, -2], [7, -3], [7, 13], [-7, 13], [-7, -3], [-10, -2]].map(([a, b]) => `${XPK.n(x + a * e)} ${XPK.n(y + b * e)}`).join(' L')} Z"/>`;
  const gorra = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Q${XPK.n(x - 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x)} ${XPK.n(y - 11 * e)} Q${XPK.n(x + 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x + 12 * e)} ${XPK.n(y + 5 * e)} L${XPK.n(x + 19 * e)} ${XPK.n(y + 8 * e)} L${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Z"/>`;
  // Camisas en las filas y gorras en las columnas: cada casilla es una pinta.
  const combos = (v, K) => {
    const CX = c => 180 + 84 * c, FY = f => 96 + 44 * f, ropa = ['ff', 'fa', 'fg'], cubre = ['fk', 'fM'];
    let h = '';
    h += K.f(v.h, K.r(10, FY(0) - 21, 306, 42, 'fg', 10) + K.r(CX(0) - 40, 16, 80, 204, 'fa', 10));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 2; c++) {
      const k = f * 2 + c;
      h += K.f(v.g, K.r(CX(c) - 37, FY(f) - 19, 74, 38, 'fc', 8)) + K.f(clip(v.n - k), camisa(CX(c) - 15, FY(f), ropa[f]) + gorra(CX(c) + 14, FY(f), cubre[c], 0.9));
    }
    h += K.f(v.i, ['gorra 1', 'gorra 2'].map((n, c) => gorra(CX(c) - 3, 40, cubre[c]) + K.t(CX(c), 66, n, 's')).join('') +
      ['naranja', 'azul', 'dorada'].map((n, f) => K.t(18, FY(f) + 4, n, 's', 'start') + camisa(96, FY(f), ropa[f])).join(''));
    h += K.f(v.g * (1 - 2 * v.i), K.t(170, 40, 'filas por columnas', 'tm'));
    h += K.f(v.n, K.t(60, 44, `pintas: ${Math.round(v.n)}`, 'b ta'));
    return h + K.f(v.x, K.t(170, 238, '3 · 2 = 6', 'b to'));
  };
  // Una clave de tres dígitos: al quitar el 7 de cada rueda quedan las que no tienen ninguno.
  const clave7 = (v, K) => {
    const sin = v.x > 0.5;
    let h = '';
    [66, 170, 274].forEach(cx => {
      let s = K.r(cx - 46, 14, 92, 62, 'fc', 10);
      s += K.f(1 - 2 * v.t, K.t(cx, 55, '?', 'B tm'));
      let d = '';
      for (let k = 0; k < 10; k++) { const x = cx - 32 + 16 * (k % 5), y = 40 + 24 * Math.floor(k / 5); d += (k === 7 ? K.f(v.x, K.r(x - 8, y - 14, 16, 19, 'ff', 4)) : '') + K.t(x, y, k, 's') + (k === 7 ? K.f(v.x, K.l(x - 8, y + 5, x + 8, y - 14, 'lf gr')) : ''); }
      h += K.f(v.s, s + K.f(2 * v.t - 1, d + K.t(cx, 94, `${sin ? 9 : 10} opciones`, `s ${sin ? 'tf' : 'ta'}`)));
    });
    h += K.f(v.e * (1 - 2 * v.t), VV.chip(70, 118, '7 2 5', 'fa') + VV.chip(170, 118, '4 7 7', 'fg') + VV.chip(270, 118, '7 7 7', 'ff') + K.t(170, 154, 'un 7, dos o tres: muchos casos', 's tm'));
    h += K.f(2 * v.t - 1, K.t(170, 122, sin ? 'sin 7: 9 · 9 · 9 = 729' : 'todas: 10 · 10 · 10 = 1 000', `b ${sin ? 'tf' : 'ta'}`));
    h += K.f(v.d, K.r(30, 146, 280, 24, 'fc', 6) + K.r(234, 146, 76, 24, 'fF', 6) + K.t(132, 188, '729 sin ningún 7', 's tm') + K.t(272, 188, '271 con 7', 's tf'));
    return h + K.f(v.a, `<rect class="xl lg gr" x="231" y="142" width="82" height="32" rx="8"/>` + K.t(170, 216, '1 000 − 729 = 271', 'b to'));
  };
  // Tres libros pasan a tres puestos: cada vez queda una opción menos.
  const estante = (v, K) => {
    const X = i => 90 + 80 * i, sube = [v.a, v.b, v.c], puestos = sube.filter(x => x > 0.5).length;
    let h = K.f(v.s, [0, 1, 2].map(i => `<rect class="xl lm d" x="${X(i) - 18}" y="38" width="36" height="66" rx="5"/>`).join('') + K.l(52, 108, 288, 108, 'gr'));
    h += K.f(v.a, K.t(X(0), 28, '3', 'b ta')) + K.f(v.b, K.t(X(1), 28, '2', 'b tg')) + K.f(v.c, K.t(X(2), 28, '1', 'b tf'));
    h += K.f(v.l * (1 - 2 * v.g), K.l(52, 200, 288, 200, 'lm'));
    [0, 1, 2].forEach(i => { const y = mez(142, 42, sube[i]); h += K.f(v.l, K.r(X(i) - 14, y, 28, 56, ['fa', 'fg', 'ff'][i], 5) + K.t(X(i), y + 34, 'ABC'[i], 'b')); });
    h += K.f(v.l * (1 - 2 * v.c), K.t(34, 130, `quedan ${3 - puestos}`, 's tm', 'start'));
    h += K.f(2 * v.c - 1, K.t(170, 134, v.g > 0.5 ? '3! = 3 · 2 · 1 = 6' : '3 · 2 · 1 = 6', 'b to'));
    let o = '';
    ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((s, k) => {
      const x = 70 + 100 * (k % 3), y = 148 + 28 * Math.floor(k / 3);
      let m = '';
      [...s].forEach((n, i) => { m += K.r(x - 33 + 23 * i, y, 20, 22, ['fa', 'fg', 'ff']['ABC'.indexOf(n)], 4) + K.t(x - 23 + 23 * i, y + 16, n, 's'); });
      o += K.f(clip(v.g * 6 - k), m);
    });
    return h + o;
  };
  // Cinco amigos en fila: primero uno fijo; después dos amarrados como un bloque.
  const amarrados = (v, K) => {
    const X = s => 50 + 60 * s, t = clip(v.sw), arco = 17 * Math.sin(Math.PI * t), Y = 84;
    let h = K.f(v.l, `<rect class="xl lg gr" x="${X(0) - 22}" y="${Y - 24}" width="44" height="48" rx="8"/>` + K.t(X(0), 132, 'fija', 's tg') + K.l(92, 116, 308, 116, 'la') + K.t(200, 136, '4! = 24', 'b ta'));
    h += K.f(v.j, `<rect class="xf fg" x="22" y="${Y - 34}" width="116" height="68" rx="30"/>` + K.t(80, 40, 'bloque', 's tg'));
    h += K.f(v.n, VV.bola(X(1) - 60 * t, Y - arco, 16, 'fa', 'A') + VV.bola(X(0) + 60 * t, Y + arco, 16, 'ff', 'B') + ['C', 'D', 'E'].map((n, i) => VV.bola(X(i + 2), Y, 16, 'fc', n)).join(''));
    h += K.f(v.k, [80, 170, 230, 290].map((x, i) => K.t(x, 140, `pieza ${i + 1}`, 's tm')).join('') + K.t(170, 164, '4 piezas: 4! = 24', 'b ta'));
    h += K.f(v.j * (1 - v.sw), K.t(80, 20, 'dentro: 2 maneras', 's tg'));
    return h + K.f(v.t, K.t(170, 202, '24 · 2 = 48', 'B to'));
  };
  // Dos monedas distintas: cuatro casos igual de fáciles.
  const monedas = (v, K) => {
    const moneda = (x, y, r, cara, tono) => K.c(x, y, r, tono) + K.c(x, y, r * 0.72, 'fn') + K.t(x, y + (r > 18 ? 6 : 4), cara, r > 18 ? 'b' : 's');
    let h = K.f(v.c, `<g class="xv-flota">${moneda(130, 42, 24, 'C', v.d > 0.5 ? 'fa' : 'fc')}</g><g class="xv-flota" style="--xd:-1.4s">${moneda(210, 42, 24, 'S', v.d > 0.5 ? 'fg' : 'fc')}</g>`);
    h += K.f(v.d, K.t(130, 86, '1.ª', 's ta') + K.t(210, 86, '2.ª', 's tg'));
    h += K.f(v.t, VV.chip(64, 122, '2 caras', 'fc') + VV.chip(170, 122, 'una y una', 'fc') + VV.chip(276, 122, '2 sellos', 'fc') + K.t(170, 168, '¿1/3 cada uno? es trampa', 'tf'));
    ['CC', 'CS', 'SC', 'SS'].forEach((s, i) => { const x = 50 + 80 * i; h += K.f(clip(v.f * 4 - i), K.r(x - 33, 108, 66, 40, 'fc', 9) + moneda(x - 15, 128, 12, s[0], 'fa') + moneda(x + 15, 128, 12, s[1], 'fg')); });
    h += K.f(v.m, `<rect class="xl lf gr" x="93" y="100" width="154" height="56" rx="14"/>` + K.t(170, 176, 'una y una: 2 casos', 'tf'));
    return h + K.f(v.r, K.t(170, 206, '2 de 4 = 1/2', 'b to'));
  };
  // Tablas de doble entrada: tres filas por tres columnas.
  const TX = c => 130 + 74 * c, TY = f => 62 + 40 * f;
  const tabla = (K, filas, cols, celdas, ver) => {
    let h = cols.map((n, c) => K.t(TX(c), 30, n, c === 2 ? 's tg' : 's')).join('');
    filas.forEach((n, f) => { h += K.t(10, TY(f) + 5, n, f === 2 ? 's tg' : 's', 'start'); cols.forEach((_, c) => { h += K.r(TX(c) - 34, TY(f) - 17, 68, 34, 'fc', 7); }); });
    return { fondo: h, cifras: () => celdas.map((d, i) => K.f(ver(i), K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, d, 'b'))).join('') };
  };
  const celda = (K, f, c, tono) => K.r(TX(c) - 34, TY(f) - 17, 68, 34, tono, 7);
  const jornadas = (v, K) => {
    const T = tabla(K, ['usa bus', 'no usa', 'total'], ['mañana', 'tarde', 'total'], T4, () => v.n);
    let h = T.fondo + K.f(v.a, celda(K, 0, 0, 'fa'));
    h += K.f(v.s, celda(K, 0, 0, 'fa') + celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    h += K.f(v.c, celda(K, 0, 0, 'fa') + celda(K, 1, 0, 'fa') + celda(K, 2, 0, 'fg'));
    h += K.f(v.u, celda(K, 2, 2, 'fg') + `<rect class="xl lo gr xv-late" x="${TX(2) - 28}" y="${TY(2) - 13}" width="56" height="26" rx="6"/>`);
    h += T.cifras();
    const dice = v.u > 0.5 ? ['en total: 60 estudiantes', 'ta'] : v.c > 0.5 ? ['columna: 12 + 18 = 30', 'tg'] : v.s > 0.5 ? ['fila: 12 + 8 = 20', 'tg'] : v.a > 0.5 ? ['mañana y usa bus: 12', 'ta'] : ['bus según la jornada', 'tm'];
    return K.f(v.t, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };
  const huecos = (v, K) => {
    const val = ['9', '6', '15', '11', '14', '25', '20', '20', '40'], llave = { 1: v.k1, 3: v.k3, 4: v.k4, 5: v.k5 };
    const T = tabla(K, ['con gafas', 'sin gafas', 'total'], ['niñas', 'niños', 'total'], val, i => (i in llave ? 2 * llave[i] - 1 : 1));
    let h = T.fondo + K.f(v.hh, `<rect class="xf fg" x="${K.n(TX(v.hx) - 34)}" y="${K.n(TY(v.hy) - 17)}" width="68" height="34" rx="7"/>`);
    h += K.f(v.p, celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    for (const i of [1, 3, 4, 5]) h += K.f(1 - 2 * llave[i], K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, '?', 'b tm'));
    h += T.cifras();
    const dice = v.p > 0.5 ? ['niño, entre los de gafas: 6/15', 'to'] : v.k5 > 0.5 ? ['11 + 14 = 25', 'tg'] : v.k4 > 0.5 ? ['20 − 6 = 14', 'tg'] : v.k3 > 0.5 ? ['20 − 9 = 11', 'tg'] : v.k1 > 0.5 ? ['15 − 9 = 6', 'tg'] : ['faltan datos: usa los totales', 'tm'];
    return K.f(v.n, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };

  xpAmplia('icf-ma-azar-1', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: contar parejas en una tabla',
        xpMira('dibujo', 'Contar combinaciones es contar **casillas**: cada fila es una opción de una cosa y cada columna, una opción de la otra.', { dib: combos, v: { g: 0, i: 0, h: 0, n: 0, x: 0 }, alto: 244 }, [
          ['En la lección de regla de tres viste que un rectángulo de 4 por 6 tiene 24 cuadros.', { g: 1 }],
          ['Contar combinaciones es lo mismo. Tienes 3 camisas y 2 gorras.', { i: 1 }],
          ['Cada fila es una camisa y cada columna, una gorra.', { h: 1 }],
          ['Cada casilla es una pinta: camisa naranja con la gorra 1, por ejemplo.', { n: 1 }],
          ['Se cuentan las casillas: 3 filas por 2 columnas, 6 pintas.', { n: 6, h: 0 }, '$3 \\cdot 2 = 6$'],
          ['Contar una por una sirve con pocas; multiplicar sirve siempre.', { x: 1 }],
        ], 'Cada pareja posible es una casilla: filas por columnas.'),
        xpHaz('rejilla', 'Hay 4 jugos y 3 empanadas. Marca **todas** las combinaciones de un jugo con una empanada.', { f: 4, c: 3, filas: ['mora', 'lulo', 'mango', 'piña'], cols: ['carne', 'pollo', 'queso'], meta: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 4 \\cdot 3$`, dice: c => `${c.filter(x => x === 1).length} combinaciones marcadas.` }, '$4 \\cdot 3 = 12$ combinaciones.')],
    ],
    despues: [
      ['Más difícil: al menos uno',
        xpMira('dibujo', 'Cuando piden «**al menos uno**», casi siempre es más fácil contar **todo** y quitar lo que **no** sirve.', { dib: clave7, v: { s: 0, e: 0, t: 0, x: 0, d: 0, a: 0 }, alto: 224 }, [
          ['Una clave tiene 3 dígitos del 0 al 9. ¿Cuántas tienen al menos un 7?', { s: 1 }],
          ['Contarlas directo es enredado: un 7, dos 7 o tres 7, en distintos puestos.', { e: 1 }],
          ['Mejor contar todas: 10 opciones en cada puesto, 1 000 claves.', { t: 1 }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
          ['Ahora las que no tienen ningún 7: quedan 9 opciones en cada puesto.', { x: 1 }, '$9 \\cdot 9 \\cdot 9 = 729$'],
          ['Las que tienen algún 7 son el resto.', { d: 1 }, '$1\\,000 - 729 = 271$'],
          ['Al menos uno: todas menos las que no tienen ninguno.', { a: 1 }],
        ], 'Al menos uno = todos los casos − los que no tienen ninguno.'),
        xpHaz('fichas', 'Una placa lleva 2 letras de entre A, B, C, D y E, que se pueden repetir. Pon cuántas hay en total y cuántas tienen **al menos una A**.', { slots: fila('total', 'con alguna A'), fichas: ['25', '9', '16', '10', '5'], meta: ['25', '9'], alto: 96, pista: 'Cuenta todas y quita las que no tienen ninguna A: sin A quedan 4 letras por puesto.' }, '$5 \\cdot 5 = 25$, sin A $4 \\cdot 4 = 16$, y $25 - 16 = 9$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un restaurante ofrece 3 sopas, 5 platos fuertes y 2 postres. Un almuerzo lleva sopa, plato y postre. ¿Cuántos almuerzos distintos hay?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 + 5 + 2 = 10'], ['3 · 5 · 2 = 30'], ['3 · 5 = 15, porque el postre no cambia el almuerzo.'], ['5 · 2 = 10, porque la sopa siempre se sirve.']] }, [
        ['Un almuerzo lleva tres decisiones: una sopa, y un plato, y un postre.', {}],
        ['A suma: eso contaría escoger una sola cosa de todo el menú.', { luz: [0], nota: { 0: 'suma' } }],
        ['C y D dejan por fuera una decisión, y cada una cambia el almuerzo.', { luz: [2, 3], nota: { 2: 'falta una', 3: 'falta una' } }],
        ['Cada sopa va con cada plato, y cada pareja con cada postre: se multiplica.', {}],
        ['B: 3 por 5 por 2 son 30 almuerzos. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$3 \\cdot 5 \\cdot 2 = 30$'],
      ], 'Cuenta las decisiones: si son varias seguidas, multiplica todas.'),
      xpHaz('hoja', 'Para ir al colegio, Ana puede ir a pie por 3 caminos o en bus por 2 rutas. Subraya de cuántas maneras puede ir.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['6, porque 3 · 2 = 6.'], ['5, porque escoge una sola manera: a pie o en bus.'], ['3, porque a pie es lo más común.'], ['2, porque son dos medios de transporte.']], pista: 'Pregúntate si Ana toma una decisión o dos para hacer el viaje.' }, 'Una sola elección entre los dos grupos: $3 + 2 = 5$.')],
    cierre: 'Varias decisiones se multiplican, una sola elección suma, y al menos uno es todo menos ninguno.',
  });

  xpAmplia('icf-ma-azar-2', {
    conecta: 'icf-ma-azar-1',
    desde: [
      ['Desde cero: ordenar en fila',
        xpMira('dibujo', 'Ordenar cosas en fila es tomar **decisiones seguidas**, y en cada puesto queda **una opción menos**.', { dib: estante, v: { l: 0, s: 0, a: 0, b: 0, c: 0, g: 0 }, alto: 204 }, [
          ['En la lección anterior viste que una decisión y otra se multiplican.', { l: 1 }],
          ['Ordenar tres libros en un estante son tres decisiones seguidas.', { s: 1 }],
          ['Para el primer puesto hay 3 libros.', { a: 1 }],
          ['Para el segundo quedan 2, porque uno ya se usó.', { b: 1 }],
          ['Para el último queda 1. En total hay 6 órdenes.', { c: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
          ['A 3 · 2 · 1 se le llama 3 factorial, y se escribe 3!.', { g: 1 }, '$3! = 6$'],
        ], 'n cosas en fila: n · (n − 1) · … · 1, que se escribe n!.'),
        xpHaz('fichas', 'Cinco fotos van en una fila de 5 marcos. Pon las opciones del **primer** marco y el **total** de órdenes.', { slots: fila('primer marco', 'total'), fichas: ['5', '120', '25', '60', '15'], meta: ['5', '120'], alto: 96, pista: 'En cada marco queda una foto menos. Multiplica hasta llegar a 1.' }, '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.')],
    ],
    despues: [
      ['Más difícil: filas con condiciones',
        xpMira('dibujo', 'Si alguien tiene un puesto **obligado**, se fija primero. Si dos deben ir **juntos**, se amarran como un bloque.', { dib: amarrados, v: { n: 0, sw: 0, l: 0, j: 0, k: 0, t: 0 }, alto: 214 }, [
          ['Cinco amigos se toman una foto en fila. ¿Y si Ana debe ir primera?', { n: 1 }],
          ['Su puesto ya está decidido: los otros 4 se ordenan libres.', { sw: 1, l: 1 }, '$4! = 24$'],
          ['Ahora Ana y Beto deben quedar juntos. Se amarran como un solo bloque.', { l: 0, j: 1 }],
          ['Quedan 4 piezas, el bloque y 3 amigos, que se ordenan de 24 maneras.', { k: 1 }],
          ['Dentro del bloque puede ir Ana y Beto, o Beto y Ana: 2 maneras.', { sw: 0 }],
          ['En total, 24 por 2: 48 fotos con los dos juntos.', { t: 1 }, '$24 \\cdot 2 = 48$'],
        ], 'Fija lo obligado, amarra lo que va junto y cuenta lo demás.'),
        xpHaz('fichas', 'Cuatro libros van en un estante. Pon cuántos órdenes hay si el de arte va **al final**, y cuántos si en cambio dos libros deben ir **juntos**.', { slots: fila('arte al final', 'dos juntos'), fichas: ['6', '12', '24', '4', '8'], meta: ['6', '12'], alto: 96, pista: 'Con el de arte fijo se ordenan 3. Con el bloque hay 3 piezas, y el bloque se voltea.' }, '$3! = 6$ y $3! \\cdot 2 = 12$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'De 8 estudiantes se escogen 2 para representar al curso, con los mismos deberes. Camilo dice que hay 56 maneras. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque hay 8 para el primero y 7 para el segundo.'], ['No, porque cada pareja se contó dos veces: son 28.'], ['No, porque son 8 + 7 = 15.'], ['Sí, porque 8 · 7 = 56 siempre da las parejas.']] }, [
        ['Pregunta primero si importa el orden. Los dos tienen los mismos deberes.', {}],
        ['No importa: Ana y Beto es la misma pareja que Beto y Ana.', {}],
        ['A da una razón cierta, 8 por 7, pero concluye mal: contó con orden.', { luz: [0], nota: { 0: 'contó con orden' } }],
        ['D generaliza: 8 · 7 cuenta parejas con orden, no grupos.', { luz: [3], nota: { 3: 'siempre' } }],
        ['C suma, y con dos decisiones seguidas nunca se suma.', { luz: [2], nota: { 2: 'suma' } }],
        ['B divide entre los 2 órdenes de cada pareja. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$56 \\div 2 = 28$'],
      ], 'Decide si importa el orden antes de leer las razones de cada opción.'),
      xpHaz('hoja', 'De 6 canciones, una emisora escoge 3 para un concurso, sin orden. Rita dice que hay 120 maneras. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Sí, porque 6 · 5 · 4 = 120.'], ['No: son 120 entre 2, o sea 60.'], ['No: cada grupo de 3 se contó 6 veces, así que son 20.'], ['Sí, porque el orden de las canciones siempre importa.']], pista: 'Si el orden no importa, ¿de cuántas maneras se puede ordenar un mismo grupo de 3?' }, 'Un grupo de 3 se ordena de $3! = 6$ maneras: $120 \\div 6 = 20$.')],
    cierre: 'En fila, n factorial; con condiciones, fija y amarra; sin orden, divide entre los órdenes del grupo.',
  });

  xpAmplia('icf-ma-azar-3', {
    conecta: 'icf-ma-azar-2',
    desde: [
      ['Desde cero: qué es la probabilidad',
        xpMira('dibujo', 'La **probabilidad** mide qué tan fácil es que algo pase cuando no sabes qué va a salir. Se calcula **contando**.', { dib: bolsa, v: { n: 10, k: 0, t: '' }, alto: 170 }, [
          ['En la lección de permutaciones aprendiste a contar todos los casos posibles.', {}],
          ['Algo es aleatorio cuando no sabes qué va a salir, como sacar una bola sin mirar.', {}],
          ['Los casos posibles son todo lo que puede salir: aquí, 10 bolas.', { t: '10 posibles' }],
          ['Los favorables son los que te sirven. Si quieres roja, hay 3 rojas.', { k: 3, t: '3 favorables' }],
          ['La probabilidad es favorables entre posibles: 3 de 10.', { t: '3 de 10' }, '$\\tfrac{3}{10} = 0.3 = 30\\,\\%$'],
          ['Fracción, decimal o porcentaje: es el mismo número dicho de tres formas.', {}],
        ], 'Probabilidad = casos favorables ÷ casos posibles.'),
        xpHaz('fichas', 'Se lanza un dado normal. Pon los casos posibles, los favorables a «sale un número mayor que 4» y la probabilidad.', { slots: fila('posibles', 'favorables', 'probabilidad'), fichas: ['6', '2', '1/3', '4', '1/2'], meta: ['6', '2', '1/3'], alto: 96, pista: 'Mayores que 4 son los que pasan del 4: el 4 no cuenta.' }, 'Sirven el 5 y el 6: $\\tfrac26 = \\tfrac13$.')],
    ],
    despues: [
      ['Más difícil: casos igual de probables',
        xpMira('dibujo', 'Para dividir favorables entre posibles, los casos tienen que ser **igual de probables**. Si no, la cuenta engaña.', { dib: monedas, v: { c: 0, t: 0, d: 0, f: 0, m: 0, r: 0 }, alto: 216 }, [
          ['Se lanzan dos monedas. ¿Qué tan probable es que salga una cara y un sello?', { c: 1 }],
          ['Tentación: hay tres resultados, dos caras, mixto y dos sellos. Entonces 1/3. Trampa.', { t: 1 }],
          ['Piensa las monedas como distintas: la primera y la segunda.', { t: 0, d: 1 }],
          ['Salen cuatro casos, todos igual de fáciles.', { f: 1 }],
          ['El mixto sale de dos maneras: cara y sello, o sello y cara.', { m: 1 }],
          ['Entonces es 2 de 4, la mitad, no un tercio.', { r: 1 }, '$\\tfrac24 = \\tfrac12$'],
        ], 'Los casos deben ser igual de probables: separa la primera de la segunda.'),
        xpHaz('fichas', 'Se lanzan tres monedas. Pon cuántos casos hay en total y la probabilidad de que salgan **exactamente dos caras**.', { slots: fila('casos', 'dos caras'), fichas: ['8', '3/8', '6', '1/3', '3/6'], meta: ['8', '3/8'], alto: 96, pista: 'Cada moneda tiene 2 caras. El sello puede quedar en la primera, la segunda o la tercera.' }, '$2 \\cdot 2 \\cdot 2 = 8$ casos, y 3 tienen dos caras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una ruleta tiene 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál afirmación es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Rojo es más probable que azul: 4 de 8 frente a 3 de 8.'], ['La probabilidad de verde es 1/3, porque hay tres colores.'], ['La de azul es 3/5, porque hay 3 azules y 5 que no.'], ['Si salió rojo tres veces, ahora es más probable azul.']] }, [
        ['Primero los casos posibles: 8 casillas iguales. Ese es el total.', {}],
        ['B cuenta colores, no casillas, y los colores no son igual de probables.', { luz: [1], nota: { 1: 'cuenta colores' } }],
        ['C divide entre las que no sirven. Siempre se divide entre el total.', { luz: [2], nota: { 2: 'mal total' } }],
        ['D cree que la ruleta recuerda. Cada giro empieza igual que el primero.', { luz: [3], nota: { 3: 'sin memoria' } }],
        ['A compara 4 de 8 con 3 de 8, sobre el mismo total. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Divide siempre entre el total de casos igual de probables.'),
      xpHaz('hoja', 'Una caja tiene 5 lápices negros, 3 rojos y 2 azules. Se saca uno sin mirar. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La de rojo es 3/7, porque hay 3 rojos y 7 que no.'], ['La de azul es 1/3, porque hay tres colores.'], ['La de negro es 1/2, porque son 5 de 10.'], ['Si salen dos negros y se devuelven, el siguiente será rojo seguro.']], pista: 'Cuenta todos los lápices de la caja: ese es el total de casos posibles.' }, 'Hay 10 lápices y 5 son negros: $\\tfrac{5}{10} = \\tfrac12$.')],
    cierre: 'Favorables entre posibles, con casos igual de probables; y el azar no tiene memoria.',
  });

  const T4 = ['12', '8', '20', '18', '22', '40', '30', '30', '60'];
  xpAmplia('icf-ma-azar-4', {
    conecta: 'icf-ma-azar-3',
    desde: [
      ['Desde cero: una tabla con totales',
        xpMira('dibujo', 'Las preguntas de este tema casi siempre traen una **tabla de doble entrada con totales**. Antes de calcular, hay que saber leerla.', { dib: jornadas, v: { t: 0, n: 0, a: 0, s: 0, c: 0, u: 0 }, alto: 200 }, [
          ['En la lección anterior viste que la probabilidad es favorables entre posibles.', { t: 1 }],
          ['Esta tabla cuenta 60 estudiantes según su jornada y si usan bus.', { n: 1 }],
          ['Cada casilla de adentro cruza dos cosas: 12 son de la mañana y usan bus.', { a: 1 }],
          ['La última columna suma cada fila: 20 usan bus en total.', { a: 0, s: 1 }, '$12 + 8 = 20$'],
          ['La última fila suma cada columna: 30 son de la mañana.', { s: 0, c: 1 }, '$12 + 18 = 30$'],
          ['Y la esquina es el total de todos: 60 estudiantes.', { c: 0, u: 1 }],
        ], 'Adentro, los cruces; en los bordes, los totales; en la esquina, todos.'),
        xpHaz('rejilla', 'Toca la casilla que dice cuántos estudiantes de la **tarde** **no** usan bus.', { f: 3, c: 3, filas: ['usa bus', 'no usa', 'total'], cols: ['mañana', 'tarde', 'total'], izq: 70, celda: i => T4[i], unoAUno: true, meta: [4] }, 'Fila «no usa», columna «tarde»: son 22.')],
    ],
    despues: [
      ['Más difícil: completar la tabla',
        xpMira('dibujo', 'A veces la tabla llega **incompleta**. Con los totales se llenan los huecos restando, y después se calcula.', { dib: huecos, v: { n: 0, k1: 0, k3: 0, k4: 0, k5: 0, p: 0, hx: 1, hy: 0, hh: 0 }, alto: 200 }, [
          ['A veces la tabla llega incompleta. Los totales ayudan a llenarla.', { n: 1 }],
          ['Con gafas hay 15 y 9 son niñas: los niños con gafas son 6.', { k1: 1, hh: 1 }, '$15 - 9 = 6$'],
          ['Las niñas son 20 y 9 tienen gafas: 11 niñas sin gafas.', { k3: 1, hx: 0, hy: 1 }, '$20 - 9 = 11$'],
          ['Los niños son 20 y 6 tienen gafas: 14 niños sin gafas.', { k4: 1, hx: 1 }, '$20 - 6 = 14$'],
          ['Sin gafas en total hay 11 más 14: 25. Y cuadra, porque 15 + 25 = 40.', { k5: 1, hx: 2 }],
          ['Entre los de gafas, la probabilidad de niño es 6 de 15.', { p: 1, hh: 0 }, '$\\tfrac{6}{15} = \\tfrac25$'],
        ], 'Llena los huecos restando de los totales y revisa que todo cuadre.'),
        xpHaz('fichas', 'De 50 clientes, 30 pagan con tarjeta. Compraron ropa 25, y 18 de ellos con tarjeta. Pon los de ropa en efectivo y la de tarjeta **entre** los de ropa.', { slots: fila('ropa, efectivo', 'tarjeta | ropa'), fichas: ['7', '18/25', '18/30', '12', '25/50'], meta: ['7', '18/25'], alto: 96, pista: 'Los de ropa son 25: ese es el total de la segunda pregunta.' }, '$25 - 18 = 7$ y $\\tfrac{18}{25}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se encuestó a 80 personas: 30 viven en el campo, y de ellas 12 tienen moto. Si se escoge al azar una persona **del campo**, ¿qué probabilidad hay de que tenga moto?', { letras: ['A', 'B', 'C', 'D'], paras: [['12/80'], ['12/30'], ['30/80'], ['12/50, porque 50 no viven en el campo.']] }, [
        ['La frase clave es «una persona del campo»: el total ya no son las 80.', {}],
        ['A divide entre todos: sería la de campo y moto entre los 80.', { luz: [0], nota: { 0: 'total de todos' } }],
        ['C es la probabilidad de vivir en el campo: responde otra pregunta.', { luz: [2], nota: { 2: 'otra pregunta' } }],
        ['D divide entre los que no son del campo: el grupo equivocado.', { luz: [3], nota: { 3: 'otro grupo' } }],
        ['B toma las 12 con moto entre las 30 del campo. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$\\tfrac{12}{30} = \\tfrac25$'],
      ], 'Busca la frase que dice entre quiénes se escoge: ese es el total.'),
      xpHaz('hoja', 'En una caja hay 4 jugos de mora y 2 de lulo. Se sacan dos **sin devolver**. Subraya la probabilidad de que los dos sean de mora.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['4/6 · 4/6 = 4/9'], ['4/6 · 3/5 = 2/5'], ['4/6 + 3/5'], ['2/6 · 1/5']], pista: 'Después de sacar el primero, ¿cuántos jugos quedan en la caja y cuántos son de mora?' }, 'Quedan 5 jugos y 3 de mora: $\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
    cierre: 'Lee entre quiénes se escoge, llena la tabla con los totales y, sin devolver, cambia el total.',
  });
}
;
//#archivo js/explora-icf-ma-4.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de b × h en cuadros de 20, con su triángulo (f) y la punta en x.
  const rect = (v, K) => { const u = 18, x0 = 60, y0 = 160, b = v.b * u, h = v.h * u; let s = K.r(x0, y0 - h, b, h, 'fn', 2);
    for (let i = 1; i < v.b - 0.01; i++) s += K.l(x0 + i * u, y0 - h, x0 + i * u, y0, 'ls'); for (let j = 1; j < v.h - 0.01; j++) s += K.l(x0, y0 - j * u, x0 + b, y0 - j * u, 'ls');
    return s + K.f(v.f, K.p([[x0, y0], [x0 + b, y0], [x0 + v.x * u, y0 - h]], 'fa')) + K.t(x0 + b / 2, 182, Math.round(v.b), 's tm') + K.t(x0 - 14, y0 - h / 2, Math.round(v.h), 's tm') + K.t(190, 16, v.t || '', 'ta'); };
  // Trapecio de bases B y b y el rectángulo del promedio (f).
  const trap = (v, K) => { const u = 16, c = 170, B = v.B * u / 2, b = v.k * u / 2, m = (v.B + v.k) * u / 4; return K.p([[c - B, 150], [c + B, 150], [c + b, 70], [c - b, 70]], 'fa') + K.f(v.f, K.r(c - m, 70, 2 * m, 80, 'fg', 0)) + K.t(c, 168, Math.round(v.B), 's tm') + K.t(c, 60, Math.round(v.k), 's tm') + K.t(c, 24, v.t || '', 'ta'); };
  // Círculo de radio r (u = 12) con sector a grados.
  const circ = (v, K) => K.c(170, 92, v.r * 12, 'fn') + K.sec(170, 92, v.r * 12, 0, v.a, 'fa') + K.c(170, 92, v.q * 12, 'fF') + K.l(170, 92, 170 + v.r * 12, 92, 'lg') + K.t(170 + v.r * 6, 84, `r = ${Math.round(v.r)}`, 's') + K.t(170, 186, v.t || '', 'ta');
  // Figura compuesta: casa.
  const casa = (v, K) => K.r(110, 90, 120, 70, 'fa', 0) + K.p([[110, 90], [230, 90], [170, 90 - v.t0]], 'fg') + K.f(v.f, K.r(110, 30, 120, 130, '', 0) + K.p([[110, 30], [170, 30], [110, 90]], 'fF') + K.p([[230, 30], [170, 30], [230, 90]], 'fF')) + K.t(170, 182, v.t || '', 'ta');
  const pila = (v, K) => K.caja([170, 170], 20, 4, 3, v.c, 'fa') + K.t(60, 40, v.t || '', 'ta', 'start');
  // Cilindro y cono de igual base; n: tercios llenos.
  const cono = (v, K) => K.p([[60, 40], [140, 40], [100, 160]], 'fg') + K.r(200, 40, 80, 120, 'fn', 4) + K.r(200, 160 - v.n * 40, 80, v.n * 40, 'fa', 2) + K.t(100, 180, 'cono', 's tm') + K.t(240, 180, 'cilindro', 's tm') + K.t(170, 20, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un cubo de 2 m: sus seis caras desarmadas suman la piel y por dentro caben ocho metros cúbicos de mil litros.
  const piel = (v, K) => {
    const u = 24, I = (x, y, z) => K.iso([80, 108], u, x, y, z);
    let h = K.caja([80, 108], u, 2, 2, 2, 'fa') + K.f(v.f * (1 - v.v), K.p([I(0, 0, 0), I(2, 0, 0), I(2, 0, 2), I(0, 0, 2)], 'fG')) + K.t(80, 128, 'lado: 2 m', 's tm');
    h += K.f(v.f * (1 - 5 * v.n), K.t(244, 64, 'una cara', 's tm') + K.t(244, 94, '2 · 2 = 4', 'b tg'));
    const caras = [[190, 52], [222, 52], [254, 52], [286, 52], [222, 20], [222, 84]];
    caras.forEach(([x, y], i) => { h += K.f(clip(v.n * 6 - i), K.r(x, y, 30, 30, 'fg', 3) + K.t(x + 15, y + 20, '4', 's')); });
    h += K.f(clip(v.n * 6 - 5), K.t(254, 140, 'piel: 6 · 4 = 24 m²', 'tg'));
    h += K.f(v.v, K.t(80, 148, 'dentro: 8 m³', 'ta'));
    let l = '';
    for (let i = 0; i < 8; i++) l += K.f(clip(v.l * 8 - i), K.r(46 + 32 * i, 158, 24, 22, 'fa', 3) + K.t(58 + 32 * i, 193, '1 m³', 's tm'));
    h += l + K.f(v.l, K.t(170, 214, '8 · 1 000 = 8 000 litros', 'b ta'));
    return h + K.f(v.c, K.t(170, 234, '1 litro = 1 000 cm³', 's tm'));
  };

  xpLec('icf-ma-medida-1', [
    ['Borde y superficie',
      xpMira('dibujo', 'Empecemos por la idea: **rodear** no es lo mismo que **cubrir**.', { dib: rect, v: { b: 8, h: 5, f: 0, x: 4, t: '' }, alto: 196 }, [
        ['Cubrir: ocho cuadros por fila, cinco filas.', { t: 'área: 40' }, '$8 \\cdot 5 = 40$'],
        ['Rodear: se suman los cuatro lados.', { t: 'perímetro: 26' }, '$2 \\cdot (8 + 5) = 26$'],
        ['Con el mismo borde, otro rectángulo: 10 por 3.', { b: 10, h: 3, t: 'perímetro: 26' }],
        ['Y su área es otra, aunque el borde no cambió.', { t: 'área: 30' }, '$10 \\cdot 3 = 30$'],
        ['El borde no decide la superficie.', {}],
      ], 'Perímetro: se rodea, en metros. Área: se cubre, en metros cuadrados.'),
      xpHaz('fichas', 'Una cancha mide 12 m por 7 m. Pon su borde y su superficie.', { slots: fila('borde (m)', 'superficie (m²)'), fichas: ['38', '84', '19', '48', '24'], meta: ['38', '84'], alto: 96, pista: 'El borde suma los cuatro lados; la superficie multiplica.' }, '$2 \\cdot 19 = 38$ y $12 \\cdot 7 = 84$.')],
    ['Medio rectángulo',
      xpMira('dibujo', 'Segunda idea: el triángulo es **la mitad** de su rectángulo.', { dib: rect, v: { b: 8, h: 6, f: 0, x: 3, t: '' }, alto: 196 }, [
        ['El rectángulo tiene 48 cuadros.', { t: '48' }],
        ['El triángulo ocupa la mitad: 24.', { f: 1, t: '24' }, '$\\tfrac{8 \\cdot 6}{2} = 24$'],
        ['Si la punta se corre a un lado, sigue valiendo 24.', { x: 7 }],
        ['Solo importan la base y la altura.', { x: 1 }],
        ['La altura va derecha, nunca por el lado inclinado.', {}],
      ], 'Triángulo: base por altura entre 2.'),
      xpHaz('dibujo', 'La base mide 10. Mueve la altura hasta que el triángulo tenga área **25**.', { dib: (v, K) => rect({ b: 10, h: v.h, f: 1, x: 4 }, K), v: { h: 2 }, metas: { h: 5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 7, paso: 1, et: 'altura' }], lee: v => `$10 \\cdot ${v.h} \\div 2 = ${5 * v.h}$`, dice: () => 'Es la mitad del rectángulo.' }, '$10 \\cdot 5 \\div 2 = 25$.')],
    ['El promedio de las bases',
      xpMira('dibujo', 'Tercera idea: un trapecio vale lo mismo que un rectángulo con el **promedio** de sus bases.', { dib: trap, v: { B: 14, k: 6, f: 0, t: '' }, alto: 180 }, [
        ['Una base mide 14 y la otra, 6.', {}],
        ['A mitad de camino está el 10.', { t: 'promedio: 10' }, '$(14 + 6) \\div 2 = 10$'],
        ['Las puntas que sobran llenan los huecos.', { f: 1 }],
        ['Con altura 5, el área es 50.', { t: 'área: 50' }, '$10 \\cdot 5 = 50$'],
        ['Y un rombo: la mitad del rectángulo de sus diagonales.', {}],
      ], 'Trapecio: promedio de bases por altura. Rombo: diagonales entre 2.'),
      xpHaz('fichas', 'Un trapecio tiene bases 11 y 5 y altura 4. Pon el promedio de las bases y el área.', { slots: fila('promedio', 'área'), fichas: ['8', '32', '16', '64', '220'], meta: ['8', '32'], alto: 96, pista: 'Suma las bases, parte en dos y multiplica por la altura.' }, '$(11 + 5) \\div 2 = 8$ y $8 \\cdot 4 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A un cuadrado de lado 3 se le triplican los lados. Pon por cuánto se multiplican su borde y su área.', { slots: fila('borde', 'área'), fichas: ['3', '9', '6', '27', '12'], meta: ['3', '9'], alto: 96, pista: 'Calcula el borde y el área antes y después.' }, 'Borde: 12 a 36, por 3. Área: 9 a 81, por 9.')],
  ], 'Rodear suma lados; cubrir cuenta cuadros; y si los lados crecen, el área crece más.');

  xpLec('icf-ma-medida-2', [
    ['El círculo',
      xpMira('dibujo', 'Empecemos por la idea: el borde mide $2\\pi r$ y la superficie, $\\pi r^2$.', { dib: circ, v: { r: 3, a: 0, q: 0, t: '' }, alto: 200 }, [
        ['Radio 3: el borde mide seis veces π.', { t: 'borde: 6π' }, '$2 \\cdot 3 = 6$'],
        ['La superficie mide nueve veces π.', { a: 360, t: 'área: 9π' }, '$3 \\cdot 3 = 9$'],
        ['Con radio 6, el borde se duplica.', { r: 6, t: 'borde: 12π' }, '$2 \\cdot 6 = 12$'],
        ['Pero la superficie se hace cuatro veces mayor.', { t: 'área: 36π' }, '$6 \\cdot 6 = 36$'],
        ['Una rueda que da una vuelta avanza su borde.', { t: '1 vuelta = 12π' }],
      ], 'Borde 2πr, superficie πr². Una vuelta avanza el borde.'),
      xpHaz('fichas', 'Un disco tiene **diámetro** 10. Pon su borde y su superficie, contados en π.', { slots: fila('borde', 'superficie'), fichas: ['10', '25', '20', '100', '5'], meta: ['10', '25'], alto: 96, pista: 'El radio es la mitad del diámetro.' }, 'Radio 5: borde $10\\pi$ y superficie $25\\pi$.')],
    ['Partes y anillos',
      xpMira('dibujo', 'Segunda idea: un sector es **una fracción**; un anillo, **una resta**.', { dib: circ, v: { r: 6, a: 90, q: 0, t: '' }, alto: 200 }, [
        ['Noventa grados son un cuarto de la vuelta.', { t: '90 de 360 = un cuarto' }, '$90 \\div 360 = \\tfrac14$'],
        ['Un cuarto de 36π son 9π.', { t: '9π' }, '$36 \\div 4 = 9$'],
        ['Con 180 grados es la mitad: 18π.', { a: 180, t: '18π' }],
        ['Ahora un anillo: se quita un círculo de radio 3.', { a: 360, q: 3, t: '36π − 9π' }, '$36 - 9 = 27$'],
        ['Se restan las superficies, nunca los radios.', { t: '27π' }],
      ], 'Sector: fracción del círculo. Anillo: afuera menos adentro.'),
      xpHaz('dibujo', 'El círculo mide $36\\pi$. Abre el sector hasta que mida **15π**.', { dib: (v, K) => circ({ r: 6, a: v.a, q: 0 }, K), v: { a: 60 }, metas: { a: 150 }, alto: 260, manijas: [{ k: 'a', min: 30, max: 330, paso: 30, et: 'grados' }], lee: v => `$36 \\cdot ${v.a} \\div 360 = ${v.a / 10}$`, dice: () => '¿Qué fracción del círculo es?' }, '15 de 36 son cinco de cada doce partes: 150°.')],
    ['Sumar piezas o quitar sobras',
      xpMira('dibujo', 'Tercera idea: una figura rara se **corta** en piezas o se **completa**.', { dib: casa, v: { t0: 60, f: 0, t: '' }, alto: 200 }, [
        ['La pared mide 12 por 7: son 84.', { t: 'pared: 84' }, '$12 \\cdot 7 = 84$'],
        ['El techo es un triángulo de base 12 y altura 6.', { t: 'techo: 36' }, '$\\tfrac{12 \\cdot 6}{2} = 36$'],
        ['Sumando las dos piezas: 120.', { t: '84 + 36 = 120' }],
        ['También: la caja completa mide 12 por 13.', { f: 1, t: 'caja: 156' }, '$12 \\cdot 13 = 156$'],
        ['Y sobran dos esquinas de 18: quedan 120.', { t: '156 − 36 = 120' }],
      ], 'Suma las piezas o quita lo que sobra: da igual.'),
      xpHaz('fichas', 'A una placa de 9 por 6 se le quita un cuadrado de lado 3 en una esquina. Pon lo que se quita y lo que queda.', { slots: fila('se quita', 'queda'), fichas: ['9', '45', '12', '42', '54'], meta: ['9', '45'], alto: 96, pista: 'El cuadrado mide lado por lado.' }, '$3 \\cdot 3 = 9$ y $54 - 9 = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un jardín redondo de radio 4 m lleva alrededor un camino de 1 m de ancho. Pon, en π, el área del jardín y la del camino.', { slots: fila('jardín', 'camino'), fichas: ['16', '9', '25', '1', '8'], meta: ['16', '9'], alto: 96, pista: 'El borde de afuera del camino tiene radio 5.' }, '$16\\pi$ y $25\\pi - 16\\pi = 9\\pi$.')],
  ], 'Borde, superficie, fracción de la vuelta y afuera menos adentro.');

  xpLec('icf-ma-medida-3', [
    ['Por capas',
      xpMira('dibujo', 'Empecemos por la idea: el volumen es **una capa repetida**.', { dib: pila, v: { c: 1, t: '' }, alto: 190 }, [
        ['Una capa de 4 por 3 tiene doce cubos.', { t: '12' }, '$4 \\cdot 3 = 12$'],
        ['Con tres capas ya hay treinta y seis.', { c: 3, t: '36' }, '$12 \\cdot 3 = 36$'],
        ['Con cinco capas hay sesenta cubos.', { c: 5, t: '60' }, '$12 \\cdot 5 = 60$'],
        ['Con un cilindro es igual: base redonda por altura.', {}, '$\\pi r^2 \\cdot h$'],
        ['Radio 2 y altura 5: veinte veces π.', {}, '$4 \\cdot 5 = 20$'],
      ], 'Prisma o cilindro: área de la base por altura.'),
      xpHaz('dibujo', 'Cada capa es de 4 por 3. Apila hasta tener **48** cubos.', { dib: pila, v: { c: 1 }, metas: { c: 4 }, alto: 250, manijas: [{ k: 'c', min: 1, max: 6, paso: 1, et: 'capas' }], lee: v => `$12 \\cdot ${v.c} = ${12 * v.c}$`, dice: () => 'Cada capa tiene doce.' }, '$48 \\div 12 = 4$.')],
    ['La tercera parte',
      xpMira('dibujo', 'Segunda idea: un cono llena **un tercio** del cilindro de igual base y altura.', { dib: cono, v: { n: 0, t: '' }, alto: 192 }, [
        ['Tienen la misma base y la misma altura.', {}],
        ['Se vacía un cono: un tercio del cilindro.', { n: 1, t: 'un tercio' }],
        ['Se vacía otro cono: ya van dos tercios.', { n: 2, t: 'dos tercios' }],
        ['Con el tercero el cilindro queda lleno.', { n: 3, t: 'lleno' }],
        ['Igual pasa con la pirámide y su prisma.', {}, '$\\tfrac13 \\cdot base \\cdot h$'],
        ['Y una esfera justa llena dos tercios de su cilindro.', { n: 2, t: 'esfera: dos tercios' }],
      ], 'Cono y pirámide: un tercio. Esfera: dos tercios de su cilindro.'),
      xpHaz('fichas', 'Un cilindro mide $30\\pi$. Pon, en π, el cono y la esfera justa de igual base y altura.', { slots: fila('cono', 'esfera'), fichas: ['10', '20', '15', '30', '60'], meta: ['10', '20'], alto: 96, pista: 'Un tercio y dos tercios.' }, '$30 \\div 3 = 10$ y el doble, 20.')],
    ['Piel y litros',
      xpMira('dibujo', 'Tercera idea: la **piel** suma caras y la **capacidad** se pasa a litros.', { dib: piel, v: { f: 0, n: 0, v: 0, l: 0, c: 0 }, alto: 244 }, [
        ['Un cubo de 2 metros: cada cara mide 4.', { f: 1 }, '$2 \\cdot 2 = 4$'],
        ['Tiene seis caras: su piel mide 24.', { n: 1 }, '$6 \\cdot 4 = 24$'],
        ['Su volumen es de ocho metros cúbicos.', { v: 1 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
        ['Cada metro cúbico tiene mil litros.', { l: 1 }, '$8 \\cdot 1\\,000 = 8\\,000$'],
        ['Y un litro son mil centímetros cúbicos.', { c: 1 }],
      ], 'Piel: suma de caras. 1 m³ = 1 000 L; 1 L = 1 000 cm³.'),
      xpHaz('fichas', 'Una caja mide 3 por 2 de base y 4 de alto, en metros. Pon su piel y los litros que caben.', { slots: fila('piel (m²)', 'litros'), fichas: ['52', '24000', '26', '2400', '24'], meta: ['52', '24000'], alto: 96, pista: 'Las caras son 6, 12 y 8, cada una dos veces.' }, '$2 \\cdot 26 = 52$ y $24 \\cdot 1\\,000 = 24\\,000$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A una caja de 2 por 3 por 5 se le duplican las tres medidas. Pon el volumen de antes y por cuánto se multiplica.', { slots: fila('antes', 'se multiplica por'), fichas: ['30', '8', '2', '6', '4'], meta: ['30', '8'], alto: 96, pista: 'Se duplica tres veces: largo, ancho y alto.' }, '$2 \\cdot 3 \\cdot 5 = 30$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
  ], 'Capas, tercios, caras y litros: con eso se mide cualquier recipiente.');
}
;
//#archivo js/explora-icf-ma-4-pasos.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es medir
// (palito y cuadrito), radio, diámetro y π, y qué es el volumen, hasta las trampas que más salen (perímetro frente a área, m² a
// cm², radio frente a diámetro, m³ a litros) y el formato del examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de 5 por 3 en cuadros de 28: `lado` resalta el borde de abajo; k cuadros pintados.
  const malla = (v, K) => {
    const u = 28, x0 = 100, y0 = 140; let h = '';
    for (let i = 0; i < 15; i++) h += K.r(x0 + (i % 5) * u, y0 - (Math.floor(i / 5) + 1) * u, u, u, i < Math.round(v.k) ? 'fa' : 'fc', 0);
    if (v.lado) { h += K.l(x0, y0, x0 + 5 * u, y0, 'lg gr'); for (let i = 0; i <= 5; i++) h += K.l(x0 + i * u, y0 - 5, x0 + i * u, y0 + 5, 'lg'); }
    if (v.uno) h += K.r(x0, y0 - u, u, u, 'fA', 0);
    return h + K.t(x0 + 2.5 * u, y0 + 22, '5 m', 's tm') + K.t(x0 - 10, y0 - 1.5 * u + 4, '3 m', 's tm', 'end') + K.t(170, 22, v.t || '', 'ta');
  };
  // Un metro cuadrado partido en 10 × 10; las primeras f filas pintadas.
  const metro = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(110 + (i % 10) * 12, 24 + Math.floor(i / 10) * 12, 12, 12, Math.floor(i / 10) < Math.round(v.f) ? 'fa' : 'fc', 0);
    return h + K.t(170, 162, '100 cm', 's tm') + K.t(102, 88, '100 cm', 's tm', 'end') + K.t(240, 80, v.t || '', 'ta', 'start');
  };
  // Círculo de radio 3 (u = 12): radio, diámetro y el borde estirado, medido en diámetros.
  const circulo = (v, K) => {
    const c = [170, 66], r = 36; let h = K.c(c[0], c[1], r, 'fc') + K.c(c[0], c[1], 3, 'fk');
    if (v.r) h += K.l(c[0], c[1], c[0] + r, c[1], 'lg gr') + K.t(c[0] + r / 2, c[1] - 6, v.rr || 'r = 3', 's tg');
    if (v.d) h += K.l(c[0] - r, c[1] + 0.1, c[0] + r, c[1] + 0.1, 'lf gr') + K.t(c[0], c[1] + 18, v.dd || 'd = 6', 's tf');
    if (v.e) {
      const L = Math.PI * 2 * r, x0 = 170 - L / 2;
      h += K.l(x0, 140, x0 + L, 140, 'la gr');
      for (let k = 0; k <= 3; k++) h += K.l(x0 + k * 2 * r, 134, x0 + k * 2 * r, 146, 'lf') + (k < 3 ? K.t(x0 + (k + 0.5) * 2 * r, 160, 'd', 's tf') : '');
      h += K.t(x0 + L + 5, 145, '+0.14', 's tm', 'start');
    }
    return h + K.t(170, 186, v.t || '', 'ta');
  };
  // Caja de a × b × c cubitos.
  const caja = (v, K) => K.caja([150, 150], 22, v.a, v.b, v.c, 'fa') + K.t(270, 40, v.t || '', 'ta', 'middle');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un metro cúbico: cien centímetros en cada dirección, así que el cambio de unidad va al cubo.
  const alcubo = (v, K) => {
    let h = K.f(v.q, K.caja([90, 128], 40, 1, 1, 1, 'fa', false) + K.t(90, 38, '1 m³', 'b ta'));
    h += K.f(v.a, K.t(46, 142, '100 cm', 's tg') + K.t(136, 142, '100 cm', 's tg') + K.t(132, 90, '100 cm', 's tg', 'start') + K.t(252, 46, '100 · 100 · 100', 'b tg'));
    h += K.f(v.b, K.t(252, 80, '1 000 000 cm³', 'b ta')) + K.f(v.l, K.t(252, 116, '= 1 000 litros', 'b to'));
    let r = K.l(24, 196, 84, 196, 'la gr') + K.t(54, 230, 'largo: 100', 's') + K.r(140, 164, 44, 44, 'fa', 3) + K.t(162, 230, 'área: 100²', 's') +
      K.caja([268, 210], 26, 1, 1, 1, 'fa', false) + K.t(268, 230, 'volumen: 100³', 's');
    return h + K.f(v.r, r);
  };

  xpAmplia('icf-ma-medida-1', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: medir con palitos y cuadritos',
        xpMira('dibujo', '**Medir** es contar cuántas veces cabe una unidad. Para un borde la unidad es un palito; para una superficie, un cuadrito.', { dib: malla, v: { k: 0, lado: 0, uno: 0, t: '' }, alto: 180 }, [
          ['En la lección de cuadrados viste que filas por columnas cuentan los cuadritos.', {}],
          ['Medir es contar cuántas veces cabe una unidad. Para un borde, un palito de 1 m.', { lado: 1 }],
          ['El lado de abajo mide 5 palitos: 5 metros.', { lado: 1, t: 'borde: metros' }],
          ['Para una superficie, la unidad es un cuadrito de 1 m por 1 m: un metro cuadrado.', { uno: 1, lado: 0, t: '1 m²' }],
          ['Aquí caben 5 por 3 cuadritos: 15 metros cuadrados.', { k: 15, uno: 0, t: '15 m²' }, '$5 \\cdot 3 = 15$'],
          ['Metros para bordes, metros cuadrados para superficies: nunca se mezclan.', { k: 15, lado: 1 }],
        ], 'Borde en metros (m), superficie en metros cuadrados (m²).'),
        xpHaz('hoja', 'Se va a comprar **guardaescoba**, la tira que va pegada a lo largo del borde del piso. Subraya qué hay que medir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El área del piso, en m².'], ['El perímetro del piso, en m.'], ['El volumen del cuarto, en m³.']], pista: 'La tira no cubre el piso: va pegada al borde, alrededor.' }, 'La tira rodea el cuarto: se mide el perímetro, en metros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de área',
        xpMira('dibujo', 'Un metro tiene 100 cm, pero un **metro cuadrado** no tiene 100 cm². Mira por qué.', { dib: metro, v: { f: 0, t: '' }, alto: 176 }, [
          ['Un metro tiene 100 centímetros. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', {}],
          ['Tentación: decir 100. Pero un metro cuadrado es un cuadrado de 100 por 100.', {}],
          ['Cada fila del dibujo son 100 cuadritos de 1 cm², y hay 100 filas.', { f: 1, t: '100' }],
          ['En total, 100 por 100: 10 000 centímetros cuadrados.', { f: 10, t: '10 000' }, '$100 \\cdot 100 = 10\\,000$'],
          ['Al pasar áreas, el cambio de unidad se eleva al cuadrado.', {}, '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$'],
        ], '1 m² = 100 · 100 = 10 000 cm²: en área el cambio va al cuadrado.'),
        xpHaz('fichas', 'Una baldosa mide 50 cm por 50 cm. Pon su área en cm² y cuántas baldosas cubren **1 m²**.', { slots: fila('área (cm²)', 'en 1 m²'), fichas: ['2 500', '4', '100', '2', '250'], meta: ['2 500', '4'], alto: 96, pista: 'Un metro cuadrado tiene 10 000 cm². ¿Cuántas veces cabe la baldosa?' }, '$50 \\cdot 50 = 2\\,500$ y $10\\,000 \\div 2\\,500 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lote rectangular mide 20 m por 10 m. Para cercarlo con una vuelta de alambre, Lucía compra 200 m. ¿Hizo bien la cuenta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 20 · 10 = 200.'], ['No, porque la cerca rodea el lote: 2 · (20 + 10) = 60 m.'], ['No, porque bastan 30 m: 20 + 10.'], ['Sí, porque un lote grande necesita mucho alambre.']] }, [
        ['Antes de leer las opciones: cercar es rodear, así que se pide el perímetro.', {}],
        ['Se suman los cuatro lados: 60 m. Entonces la respuesta es No.', {}, '$20 + 10 + 20 + 10 = 60$'],
        ['A multiplica: eso es el área, la superficie, en metros cuadrados.', { luz: [0], nota: { 0: 'es el área' } }],
        ['C suma solo dos lados: le falta la otra mitad del borde.', { luz: [2], nota: { 2: 'dos lados' } }],
        ['D da una razón que suena bien, pero no sale de ninguna cuenta.', { luz: [3], nota: { 3: 'sin cuenta' } }],
        ['B rodea los cuatro lados. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Decide primero si la situación pide rodear o cubrir.'),
      xpHaz('hoja', 'Un salón de 8 m por 5 m se cubrirá con baldosas de 1 m². Diego dice que necesita 26 baldosas. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 · (8 + 5) = 26.'], ['No, necesita 40, porque cubrir es contar cuadros: 8 · 5.'], ['No, necesita 13: 8 + 5.'], ['Sí, porque las baldosas se ponen por el borde.']], pista: 'Las baldosas cubren todo el piso. ¿Eso es rodear o cubrir?' }, 'Cubrir es área: $8 \\cdot 5 = 40$ baldosas.')],
    cierre: 'Rodear suma lados en metros; cubrir cuenta cuadros en m²; y 1 m² son 10 000 cm².',
  });

  xpAmplia('icf-ma-medida-2', {
    conecta: 'icf-ma-medida-1',
    desde: [
      ['Desde cero: radio, diámetro y π',
        xpMira('dibujo', 'El círculo no tiene lados. Para medirlo se usan su **radio**, su **diámetro** y un número especial: **π**.', { dib: circulo, v: { r: 0, d: 0, e: 0, t: '' }, alto: 196 }, [
          ['En la lección de perímetro y área viste que rodear suma lados y cubrir cuenta cuadros.', {}],
          ['El círculo no tiene lados. Su centro es el punto del medio.', { t: 'centro' }],
          ['El radio va del centro hasta el borde. Aquí mide 3.', { r: 1, t: 'radio' }],
          ['El diámetro cruza de borde a borde por el centro: son dos radios, 6.', { r: 1, d: 1, t: 'diámetro = 2 radios' }],
          ['Si estiras el borde, mide un poco más de 3 diámetros: unas 3.14 veces.', { d: 1, e: 1, t: 'borde ≈ 3.14 diámetros' }],
          ['Ese número, 3.14…, se llama π. Por eso el borde es π por el diámetro.', { d: 1, e: 1, t: 'borde = π · d' }, '$\\pi \\cdot 6 = 2\\pi \\cdot 3$'],
        ], 'Diámetro = 2 radios; el borde del círculo mide π por el diámetro.'),
        xpHaz('fichas', 'Una rueda tiene **radio** 20 cm. Pon su diámetro y lo que avanza en una vuelta, con $\\pi \\approx 3.14$.', { slots: fila('diámetro', 'una vuelta (cm)'), fichas: ['40', '125.6', '62.8', '10', '1256'], meta: ['40', '125.6'], alto: 96, pista: 'El diámetro son dos radios. En una vuelta, la rueda avanza su borde.' }, '$d = 40$ y $3.14 \\cdot 40 = 125.6$ cm.')],
    ],
    despues: [
      ['Más difícil: radio frente a diámetro',
        xpMira('dibujo', 'La trampa más común con círculos: el problema da el **diámetro** y la fórmula del área pide el **radio**.', { dib: circulo, v: { r: 0, d: 1, e: 0, dd: 'd = 30 cm', t: '' }, alto: 196 }, [
          ['Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', {}],
          ['La fórmula del área usa el radio, no el diámetro: primero se parte en dos.', { r: 1, rr: 'r = 15', t: 'radio 15' }],
          ['El área es π por 15 al cuadrado: 225π cm².', { r: 1, rr: 'r = 15', t: '225π' }, '$\\pi \\cdot 15^2 = 225\\pi$'],
          ['Quien usa el 30 obtiene 900π: cuatro veces más. Trampa.', { t: '900π: trampa' }, '$30^2 = 900$'],
          ['Dos pizzas de 20 cm de diámetro, con radio 10, dan 200π entre las dos.', { t: '2 · 100π' }, '$2 \\cdot \\pi \\cdot 10^2 = 200\\pi$'],
          ['Una sola de 30 cm, con 225π, trae más que las dos de 20.', { t: '225π > 200π' }],
        ], 'Si te dan el diámetro, pártelo en dos antes de usar πr².'),
        xpHaz('fichas', 'Un tapete redondo mide **4 m de diámetro**. Pon su radio y su área, contada en π.', { slots: fila('radio (m)', 'área (en π)'), fichas: ['2', '4', '16', '8', '1'], meta: ['2', '4'], alto: 96, pista: 'Parte el diámetro en dos y eleva ese número al cuadrado.' }, 'Radio 2: $\\pi \\cdot 2^2 = 4\\pi$ m².')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A una lámina cuadrada de 10 cm de lado se le recorta el círculo más grande posible. ¿Cuál expresión da el área que **sobra**, en cm²?', { letras: ['A', 'B', 'C', 'D'], paras: [['100 − 25π'], ['100 − 100π'], ['40 − 10π'], ['100 − 10π']] }, [
        ['Sobra el cuadrado menos el círculo: hay que hallar las dos áreas.', {}],
        ['El cuadrado de lado 10 tiene 100 cm².', {}, '$10 \\cdot 10 = 100$'],
        ['El círculo más grande toca los cuatro lados: su diámetro es 10 y su radio, 5.', {}],
        ['B usa 10 como radio: confunde el radio con el diámetro.', { luz: [1], nota: { 1: 'diámetro' } }],
        ['C resta bordes y D usa π por el diámetro, la fórmula del borde. No son áreas.', { luz: [2, 3], nota: { 2: 'bordes', 3: 'borde' } }],
        ['A resta π por 5 al cuadrado. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }, '$100 - 25\\pi \\approx 21.5$'],
      ], 'En una figura compuesta, halla cada pieza con su fórmula y luego suma o resta.'),
      xpHaz('hoja', 'Un parque cuadrado de 20 m de lado tiene en el centro una fuente redonda de **6 m de diámetro**. Subraya el área de prado que queda, en m².', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['400 − 36π'], ['400 − 9π'], ['80 − 6π'], ['400 − 6π']], pista: 'La fuente da el diámetro. ¿Qué número va al cuadrado en el área del círculo?' }, 'Radio 3: $400 - 9\\pi$ m² de prado.')],
    cierre: 'El radio es la mitad del diámetro; el área usa el radio al cuadrado, y lo compuesto se suma o se resta.',
  });

  xpAmplia('icf-ma-medida-3', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es el volumen',
        xpMira('dibujo', 'El **volumen** es cuánto espacio ocupa algo. Se mide con **cubitos**, como el área se medía con cuadritos.', { dib: caja, v: { a: 1, b: 1, c: 1, t: '' }, alto: 176 }, [
          ['En la lección de círculos viste que el área del círculo es π por el radio al cuadrado.', {}],
          ['El volumen es cuánto espacio ocupa algo. Se mide con cubitos.', {}],
          ['Un cubito de 1 cm de largo, ancho y alto es un centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
          ['Una caja de 3 por 2 por 2 se llena con 12 cubitos: 12 cm³.', { a: 3, b: 2, c: 2, t: '12 cm³' }, '$3 \\cdot 2 \\cdot 2 = 12$'],
          ['La capacidad es cuánto líquido cabe adentro de un recipiente.', { t: 'capacidad' }],
          ['Un cubo de 10 cm de lado guarda justo 1 litro: 1 000 cm³.', { t: '1 L = 1 000 cm³' }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
        ], 'Volumen en cubitos (cm³, m³); capacidad en litros: 1 L = 1 000 cm³.'),
        xpHaz('fichas', 'Un cartón de leche mide 10 cm por 10 cm de base y 20 cm de alto. Pon su volumen en cm³ y en litros.', { slots: fila('cm³', 'litros'), fichas: ['2 000', '2', '200', '20', '0.2'], meta: ['2 000', '2'], alto: 96, pista: 'Multiplica las tres medidas. Cada 1 000 cm³ es un litro.' }, '$10 \\cdot 10 \\cdot 20 = 2\\,000$ cm³: 2 litros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de volumen',
        xpMira('dibujo', 'Así como 1 m² son 10 000 cm², un **metro cúbico** guarda muchísimos centímetros cúbicos: el cambio va **al cubo**.', { dib: alcubo, v: { q: 0, a: 0, b: 0, l: 0, r: 0 }, alto: 238 }, [
          ['Un metro tiene 100 cm. ¿Cuántos cm³ tiene un metro cúbico?', { q: 1 }],
          ['Un metro cúbico es un cubo de 100 por 100 por 100 centímetros.', { a: 1 }],
          ['Son 100 por 100 por 100: un millón de centímetros cúbicos.', { b: 1 }, '$100^3 = 1\\,000\\,000$'],
          ['Cada litro son 1 000 cm³, así que en 1 m³ caben 1 000 litros.', { l: 1 }, '$1\\,000\\,000 \\div 1\\,000 = 1\\,000$'],
          ['Largo: por 100. Área: por 100 al cuadrado. Volumen: por 100 al cubo.', { r: 1 }],
        ], '1 m³ = 1 000 000 cm³ = 1 000 litros.'),
        xpHaz('fichas', 'Un tanque de **2 m³** se llena con baldes de 10 litros. Pon los litros del tanque y cuántos baldes hacen falta.', { slots: fila('litros', 'baldes'), fichas: ['2 000', '200', '20', '2 000 000', '20 000'], meta: ['2 000', '200'], alto: 96, pista: 'Cada metro cúbico son 1 000 litros. Después reparte en baldes de 10.' }, '$2 \\cdot 1\\,000 = 2\\,000$ L y $2\\,000 \\div 10 = 200$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque cilíndrico tiene 1 m de radio y 2 m de alto. ¿Cuántos litros le caben? Usa $\\pi \\approx 3.14$.', { letras: ['A', 'B', 'C', 'D'], paras: [['6.28 litros'], ['6 280 litros'], ['25 120 litros'], ['2 093 litros']] }, [
        ['Cilindro: área de la base por la altura. La base es un círculo de radio 1.', {}],
        ['Base: π por 1 al cuadrado, 3.14 m². Por 2 de alto: 6.28 m³.', {}, '$3.14 \\cdot 1^2 \\cdot 2 = 6.28$'],
        ['A deja metros cúbicos y los llama litros: unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['C usa 2 como radio: confunde el radio con el diámetro.', { luz: [2], nota: { 2: 'diámetro' } }],
        ['D toma un tercio, como si fuera un cono. Pero es un cilindro.', { luz: [3], nota: { 3: 'es un cono' } }],
        ['Cada metro cúbico son 1 000 litros: 6 280 litros. B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula el volumen en m³ y conviértelo a litros al final.'),
      xpHaz('hoja', 'Una piscina mide 5 m de largo, 3 m de ancho y 1.2 m de hondo. Subraya cuántos litros le caben.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['18 litros'], ['18 000 litros'], ['9.2 litros'], ['1 800 litros']], pista: 'Multiplica las tres medidas en metros y fíjate en la unidad del resultado.' }, '$5 \\cdot 3 \\cdot 1.2 = 18$ m³, que son 18 000 litros.')],
    cierre: 'Volumen es base por altura en cubitos; 1 L = 1 000 cm³ y 1 m³ = 1 000 L.',
  });
}
;
//#archivo js/explora-icf-ma-5.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a 24 (o v.h): recta y = b + m x, con el escalón entre p y q.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const ejes = (K, h) => { let s = ''; for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm'); for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : ''); return s; };
  const plano = (v, K) => { const h = 24, f = x => v.b + v.m * x, seg = (b, m, cls) => K.pl([[X(0), Y(b, h)], [X(8), Y(b + m * 8, h)]], cls); return ejes(K, h) + seg(v.b, v.m, 'la gr') + K.f(v.e, K.pl([[X(v.p), Y(f(v.p), h)], [X(v.q), Y(f(v.p), h)], [X(v.q), Y(f(v.q), h)]], 'lg gr') + K.c(X(v.p), Y(f(v.p), h), 5, 'fG') + K.c(X(v.q), Y(f(v.q), h), 5, 'fG')) + K.f(v.s, seg(v.b2, v.m2, 'lf gr')) + K.t(180, 20, v.t || '', 'ta'); };
  const D = { b: 4, m: 2, p: 1, q: 3, e: 0, s: 0, b2: 12, m2: 1, t: '' };
  // Barra de fijo más n pedazos.
  const barra = (v, K) => { const u = 7; return K.r(30, 60, v.b * u, 34, 'fg', 0) + Array.from({ length: Math.round(v.n) }, (_, i) => K.r(30 + (v.b + i * v.m) * u, 60, v.m * u, 34, 'fa', 0)).join('') + K.t(30, 48, 'fijo', 's tm', 'start') + K.t(170, 128, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres tasas: la carretera partida en horas, el precio partido en kilos y el hongo que crece cada día.
  const unidades = (v, K) => {
    const uni = (y, num, que, cada, cls, on) => K.f(on, K.t(294, y, num, `b ${cls}`)) + K.f(v.n, K.t(294, y + 18, que, `s ${cls}`)) + K.f(v.p, K.t(294, y + 34, cada, 's'));
    let h = K.t(20, 18, '180 km en 3 h', 's tm', 'start') + K.l(20, 54, 236, 54, 'lm');
    for (let i = 0; i < 4; i++) h += K.l(20 + 72 * i, 49, 20 + 72 * i, 59, 'lm');
    for (let i = 0; i < 3; i++) h += K.f(lim(v.a * 3 - i), K.l(20 + 72 * i, 54, 20 + 72 * (i + lim(v.a * 3 - i)), 54, 'la gr') + K.t(56 + 72 * i, 74, '60 km', 's ta'));
    h += VV.carro(20 + 216 * v.a, 51, { w: 30, rueda: v.a * 720 }) + uni(40, '60', 'km', 'por hora', 'ta', lim(v.a * 4 - 3));
    let kg = K.t(20, 98, 'de 2 a 6 kg: sube $12', 's tm', 'start');
    for (let i = 0; i < 4; i++) kg += K.r(20 + 55 * i, 106, 50, 26, 'fc', 5) + K.f(lim(v.b * 4 - i), K.r(20 + 55 * i, 106, 50, 26, 'fg', 5) + K.t(45 + 55 * i, 123, '$3', 's'));
    h += K.f(lim(v.b * 5), kg) + uni(112, '3', '$', 'por kilo', 'tg', lim(v.b * 4 - 3));
    let mm = K.t(20, 158, '20 mm en 5 días', 's tm', 'start') + K.l(14, 212, 240, 212, 'lm');
    for (let i = 0; i < 5; i++) mm += K.r(26 + 44 * i, 212 - 8 * (i + 1) * lim(v.c * 5 - i), 28, 8 * (i + 1) * lim(v.c * 5 - i), 'ff', 4) + K.t(40 + 44 * i, 228, i + 1, 's tm');
    return h + K.f(lim(v.c * 5), mm) + uni(180, '4', 'mm', 'por día', 'tf', lim(v.c * 5 - 4));
  };
  // El total de 50: el fijo se aparta, el resto se parte en horas de 7 y al final se vuelve a armar.
  const quitaFijo = (v, K) => {
    const dy = 58 * v.q * (1 - v.c);
    let h = K.t(170, 28, 'total: 50', 'b') + K.r(30, 46, 280, 34, 'fn d', 4);
    let b = '';
    if (v.r < 0.5) b = K.r(114, 46, 196, 34, 'fa', 4) + K.t(212, 68, v.q > 0.5 ? '50 − 15 = 35' : '7 por cada hora', 's');
    else for (let i = 0; i < 5; i++) b += K.r(114 + 39.2 * i + 2 * v.r, 46, 39.2 - 4 * v.r, 34, 'fa', 4) + K.t(133.6 + 39.2 * i, 68, '7', 's');
    h += K.f(v.a, b + K.r(30, 46 + dy, 82, 34, 'fg', 4) + K.t(71, 68 + dy, 'fijo 15', 's'));
    h += K.f(v.r, K.cota(116, 94, 308, 94, '5 horas', 'ta')) + K.f(v.c, K.t(212, 136, '15 + 35 = 50 ✓', 'to'));
    let mal = '';
    for (let i = 0; i < 7; i++) mal += K.r(30 + 40 * i, 160, 37, 24, 'ff d', 3);
    return h + K.f(v.e, mal + K.l(152, 154, 188, 190, 'lf gr') + K.l(188, 154, 152, 190, 'lf gr') + K.t(170, 208, '50 ÷ 7 reparte también el fijo', 's tf'));
  };
  // Cuánto cuesta cada plan: el fijo (color lleno) y lo que crece con los viajes.
  const planes = (v, K) => {
    const fila2 = (y, letra, fijo, por, n, tono, lleno, cls) => K.t(30, y - 8, n > 0.5 ? `${letra}: ${fijo} + ${por === 1 ? '' : `${por} · `}${Math.round(n)}` : `${letra}: ${fijo} fijos + ${por} por viaje`, 's tm', 'start') +
      K.r(30, y, fijo * 6, 28, lleno, 4) + K.r(30 + fijo * 6, y, por * n * 6, 28, tono, 4) + K.f(lim(n), K.t(38 + (fijo + por * n) * 6, y + 20, Math.round(fijo + por * n), `b ${cls}`, 'start'));
    return K.f(v.f, fila2(40, 'A', 4, 3, v.na, 'fa', 'fA', 'ta') + fila2(110, 'B', 16, 1, v.nb, 'fg', 'fG', 'tg')) + (v.q ? VV.chip(170, 176, v.q, 'fo') : '');
  };

  xpLec('icf-ma-lineal-1', [
    ['Por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: la **pendiente** es lo que sube entre lo que avanza.', { dib: plano, v: { ...D }, alto: 204 }, [
        ['Un tanque empieza con cuatro litros y se va llenando.', {}],
        ['Del minuto 1 al 3 avanza dos minutos.', { e: 1 }, '$3 - 1 = 2$'],
        ['Y sube de 6 a 10: cuatro litros.', {}, '$10 - 6 = 4$'],
        ['Cuatro litros en dos minutos: dos por minuto.', { t: '2 litros por minuto' }, '$4 \\div 2 = 2$'],
        ['En otro tramo, del 2 al 7, también da dos.', { p: 2, q: 7 }, '$10 \\div 5 = 2$'],
      ], 'Pendiente: lo que sube entre lo que avanza, igual en toda la recta.'),
      xpHaz('fichas', 'De la semana 2 a la 8 una planta pasa de 9 a 27 cm. Pon lo que avanza, lo que sube y la pendiente.', { slots: fila('avanza', 'sube', 'por semana'), fichas: ['6', '18', '3', '8', '27', '12'], meta: ['6', '18', '3'], alto: 96, pista: 'Resta las semanas, resta los centímetros y reparte.' }, '$18 \\div 6 = 3$ cm por semana.')],
    ['Sube, baja o nada',
      xpMira('dibujo', 'Segunda idea: el **signo** dice si crece o baja.', { dib: plano, v: { ...D, b: 4, m: 2 }, alto: 204 }, [
        ['Si sube hacia la derecha, es positiva.', { t: 'pendiente 2' }],
        ['Más empinada: cambia más rápido.', { b: 0, m: 3, t: 'pendiente 3' }],
        ['Horizontal: no cambia, la pendiente es cero.', { b: 12, m: 0, t: 'pendiente 0' }],
        ['Si baja hacia la derecha, es negativa.', { b: 20, m: -2, t: 'pendiente −2' }],
        ['Una batería que se gasta baja; un ahorro sube.', {}],
      ], 'Positiva sube, negativa baja, cero no cambia.'),
      xpHaz('dibujo', 'La recta empieza en 20. Mueve la pendiente hasta que en 8 llegue a **4**.', { dib: (v, K) => plano({ ...D, b: 20, m: v.m }, K), v: { m: 0 }, metas: { m: -2 }, alto: 250, manijas: [{ k: 'm', min: -2.5, max: 0.5, paso: 0.5, et: 'pendiente' }], lee: v => `$20 + 8 \\cdot (${v.m}) = ${20 + 8 * v.m}$`, dice: () => 'Mira cuánto tiene que bajar en ocho pasos.' }, 'Baja 16 en 8: pendiente −2.')],
    ['Con unidades',
      xpMira('dibujo', 'Tercera idea: la pendiente lleva **dos unidades**.', { dib: unidades, v: { a: 0, b: 0, c: 0, n: 0, p: 0 }, alto: 236 }, [
        ['180 kilómetros en 3 horas: se reparten.', { a: 1 }, '$180 \\div 3 = 60$'],
        ['De 2 a 6 kilos el precio sube 12.', { b: 1 }, '$12 \\div 4 = 3$'],
        ['Un hongo crece 20 milímetros en 5 días.', { c: 1 }, '$20 \\div 5 = 4$'],
        ['Primero se nombra lo que cambia.', { n: 1 }],
        ['Después, por cada cuánto: kilómetros por hora.', { p: 1 }],
      ], 'Lo que cambia por cada unidad de lo que avanza.'),
      xpHaz('fichas', 'Un camión gasta 45 galones en 360 km. Pon los km por galón y los galones para 80 km.', { slots: fila('km por galón', 'para 80 km'), fichas: ['8', '10', '0.125', '16', '40'], meta: ['8', '10'], alto: 96, pista: 'Reparte los kilómetros entre los galones.' }, '$360 \\div 45 = 8$ y $80 \\div 8 = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una vela mide 22 cm a la 1 hora y 13 cm a las 4. Pon cuánto baja por hora, cuánto medía al encenderla y a qué hora se acaba, redondeada a la siguiente hora.', { slots: fila('por hora', 'al comienzo', 'se acaba'), fichas: ['3', '25', '9', '4', '22', '8'], meta: ['3', '25', '9'], alto: 96, pista: 'Baja 9 en 3 horas; al comienzo tenía una hora más de vela.' }, '$9 \\div 3 = 3$; $22 + 3 = 25$; $25 \\div 3$ pasa de 8.')],
  ], 'Sube entre avanza, con su signo y sus dos unidades.');

  xpLec('icf-ma-lineal-2', [
    ['Fijo más por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: muchos cobros son **un fijo más algo por cada unidad**.', { dib: barra, v: { b: 10, m: 4, n: 0, t: '' }, alto: 148 }, [
        ['Entrar vale diez mil: se paga una sola vez.', { t: '10' }],
        ['Cada juego vale cuatro mil: uno.', { n: 1, t: '10 + 4 = 14' }],
        ['Con tres juegos se suman tres veces cuatro.', { n: 3, t: '10 + 4 · 3 = 22' }, '$10 + 4 \\cdot 3 = 22$'],
        ['Con x juegos: diez más cuatro equis.', { t: '10 + 4x' }, '$y = 10 + 4x$'],
        ['El fijo no se multiplica: se paga una vez.', {}],
      ], 'Total = fijo + cambio · cantidad.'),
      xpHaz('fichas', 'Una pizzería cobra 18 por la base y 3 por ingrediente. Pon lo fijo, el cambio y el precio con 4 ingredientes.', { slots: fila('fijo', 'cambio', 'con 4'), fichas: ['18', '3', '30', '21', '84', '12'], meta: ['18', '3', '30'], alto: 96, pista: 'La base se paga una vez; cada ingrediente suma.' }, '$18 + 3 \\cdot 4 = 30$.')],
    ['En el plano',
      xpMira('dibujo', 'Segunda idea: lo fijo es **donde empieza** la recta; el cambio, **su inclinación**.', { dib: plano, v: { ...D, b: 0, m: 2 }, alto: 204 }, [
        ['Sin fijo, la recta empieza en cero.', { t: 'y = 2x' }],
        ['Con un fijo de seis, empieza más arriba.', { b: 6, t: 'y = 6 + 2x' }],
        ['Si cada unidad vale menos, se inclina menos.', { m: 1, t: 'y = 6 + x' }],
        ['Si se gasta, baja: se resta.', { b: 20, m: -2, t: 'y = 20 − 2x' }],
        ['Leerla al revés: empieza en 20 y pierde 2 cada vez.', {}],
      ], 'Corta el eje en lo fijo y se inclina según el cambio.'),
      xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**.', { dib: (v, K) => plano({ ...D, b: v.b, m: v.m }, K), v: { b: 0, m: 0 }, metas: { b: 8, m: 1.5 }, alto: 290, manijas: [{ k: 'b', min: 0, max: 12, paso: 2, et: 'fijo' }, { k: 'm', min: 0, max: 1.5, paso: 0.5, et: 'por cada uno' }], lee: v => `$y = ${v.b} + ${v.m}x$`, dice: () => 'Mira dónde empieza y cuánto sube por paso.' }, 'Empieza en 8 y sube 1.5 por paso.')],
    ['Devolverse',
      xpMira('dibujo', 'Tercera idea: si se conoce el total, **se quita lo fijo y se reparte**.', { dib: quitaFijo, v: { a: 0, q: 0, r: 0, c: 0, e: 0 }, alto: 218 }, [
        ['Pagué 50: quince fijos y siete por hora.', { a: 1 }, '$15 + 7x = 50$'],
        ['Lo fijo se quita de los dos lados.', { q: 1 }, '$50 - 15 = 35$'],
        ['Lo que queda se reparte entre siete.', { r: 1 }, '$35 \\div 7 = 5$'],
        ['Se comprueba: quince más siete por cinco.', { c: 1 }, '$15 + 35 = 50$'],
        ['Dividir antes de quitar el fijo es el error típico.', { e: 1 }],
      ], 'Quita lo fijo, reparte y comprueba.'),
      xpHaz('fichas', 'Un celular tiene 96 fotos y toma 12 por día. Pon cuántas faltan para 180 y en cuántos días se llega.', { slots: fila('faltan', 'días'), fichas: ['84', '7', '15', '276', '8'], meta: ['84', '7'], alto: 96, pista: 'Quita las que ya tiene.' }, '$180 - 96 = 84$ y $84 \\div 12 = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Por 3 clases se pagan 44 y por 8 clases, 84, con matrícula incluida. Pon lo de cada clase, la matrícula y lo de 10 clases.', { slots: fila('por clase', 'matrícula', '10 clases'), fichas: ['8', '20', '100', '10', '24', '80'], meta: ['8', '20', '100'], alto: 96, pista: 'De 3 a 8 clases sube 40 en cinco clases.' }, '$40 \\div 5 = 8$; $44 - 24 = 20$; $20 + 80 = 100$.')],
  ], 'Fijo más cambio por cantidad; y para devolverse, quita y reparte.');

  xpLec('icf-ma-lineal-3', [
    ['El cruce',
      xpMira('dibujo', 'Empecemos por la idea: dos planes empatan **en el cruce**.', { dib: plano, v: { ...D, b: 4, m: 2, s: 0, b2: 12, m2: 1 }, alto: 204 }, [
        ['El plan A empieza en 4 y sube 2 por cada uno.', { t: 'A: 4 + 2x' }],
        ['El plan B empieza en 12 y sube solo 1.', { s: 1, t: 'B: 12 + x' }],
        ['Al comienzo se llevan ocho.', {}, '$12 - 4 = 8$'],
        ['Con cada unidad A se acerca uno.', {}, '$2 - 1 = 1$'],
        ['Se alcanzan en ocho: los dos valen veinte.', { t: 'x = 8, los dos 20' }, '$8 \\div 1 = 8$'],
      ], 'Empate: lo que se llevan entre lo que se acercan.'),
      xpHaz('fichas', 'A: 3 fijos y 5 por día. B: 15 fijos y 2 por día. Pon cuánto se llevan al comienzo, cuánto se acercan por día y el día del empate.', { slots: fila('se llevan', 'se acercan', 'empate'), fichas: ['12', '3', '4', '18', '7', '6'], meta: ['12', '3', '4'], alto: 96, pista: 'Resta los fijos, resta los cambios y reparte.' }, '$12 \\div 3 = 4$ días: los dos valen 23.')],
    ['De cada lado',
      xpMira('dibujo', 'Segunda idea: **antes** del cruce gana el de menor fijo; **después**, el que sube menos.', { dib: plano, v: { ...D, b: 2, m: 2, s: 1, b2: 10, m2: 0 }, alto: 204 }, [
        ['B cobra diez fijos y ya no sube.', { t: 'empatan en 4' }],
        ['A empieza en dos y sube dos por cada uno.', {}],
        ['Con dos unidades A va en seis: gana A.', { t: 'antes: gana A' }, '$2 + 2 \\cdot 2 = 6$'],
        ['Con siete, A va en dieciséis: gana B.', { t: 'después: gana B' }, '$2 + 2 \\cdot 7 = 16$'],
        ['Prueba siempre un número de cada lado.', {}],
      ], 'Antes del cruce, menor fijo; después, menor pendiente.'),
      xpHaz('fichas', 'A: 6 por clase. B: 30 fijos y 1 por clase. Empatan en 6. Pon lo que cuesta cada uno con 10 clases.', { slots: fila('A', 'B'), fichas: ['60', '40', '36', '310', '31'], meta: ['60', '40'], alto: 96, pista: 'Usa diez clases en cada plan.' }, 'A 60 y B 40: después del empate gana B.')],
    ['Decidir',
      xpMira('dibujo', 'Tercera idea: se decide con **lo que vas a usar**.', { dib: planes, v: { f: 0, na: 0, nb: 0, q: '' }, alto: 196 }, [
        ['A: cuatro fijos y tres por viaje. B: dieciséis y uno.', { f: 1 }],
        ['Con tres viajes, A cuesta trece.', { na: 3 }, '$4 + 9 = 13$'],
        ['Y B cuesta diecinueve: conviene A.', { nb: 3, q: '3 viajes: conviene A' }, '$16 + 3 = 19$'],
        ['Con doce viajes, A cuesta cuarenta.', { na: 12, q: '' }, '$4 + 36 = 40$'],
        ['Y B, veintiocho: ahora conviene B.', { nb: 12, q: '12 viajes: conviene B' }, '$16 + 12 = 28$'],
      ], 'No hay plan mejor: hay plan mejor para tu cantidad.'),
      xpHaz('fichas', 'A: 25 fijos y 2 por GB. B: 5 por GB. Usas 10 GB. Pon lo que cuesta cada uno.', { slots: fila('A', 'B'), fichas: ['45', '50', '27', '70', '15'], meta: ['45', '50'], alto: 96, pista: 'Calcula los dos con diez.' }, 'A 45 y B 50: para 10 GB conviene A.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Comprar una impresora cuesta 240 y cada hoja sale a 1. En la tienda cada hoja vale 4 y no hay fijo. Pon cuánto se ahorra por hoja y con cuántas hojas se recupera.', { slots: fila('ahorro', 'hojas'), fichas: ['3', '80', '60', '5', '240'], meta: ['3', '80'], alto: 96, pista: 'Resta lo de cada hoja y reparte lo fijo.' }, '$4 - 1 = 3$ y $240 \\div 3 = 80$.')],
  ], 'Halla el cruce, prueba cada lado y decide con tu cantidad.');
}
;
//#archivo js/explora-icf-ma-5-pasos.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano
// cartesiano, la letra que guarda un número y la tabla para comparar, hasta las trampas que más salen (lo empinado que depende de la
// escala, el fijo cambiado por la pendiente, el empate que no es entero, el «siempre» que no se cumple).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a h. Punto (px, py) con sus guías; recta de (0, b) con pendiente m si `lin`.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const plano = (v, K) => {
    const h = v.h || 24; let s = '';
    for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm');
    for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : '');
    if (v.ex) s += K.t(308, 170, v.ex, 's tg', 'end');
    if (v.ey) s += K.t(58, 26, v.ey, 's ta', 'start');
    if (v.lin) s += K.pl([[X(0), Y(v.b, h)], [X(8), Y(v.b + v.m * 8, h)]], 'la gr');
    if (v.pt) s += K.l(X(v.px), 176, X(v.px), Y(v.py, h), 'lg d') + K.l(52, Y(v.py, h), X(v.px), Y(v.py, h), 'lg d') + K.c(X(v.px), Y(v.py, h), 6, 'fG');
    return s + K.t(190, 20, v.t || '', 'ta');
  };
  const P0 = { h: 24, b: 0, m: 0, lin: 0, pt: 0, px: 0, py: 0, ex: '', ey: '', t: '' };

  const lim = x => Math.max(0, Math.min(1, x));
  // La letra como caja: arriba la caja x, abajo lo que cada frase le hace; al final todas se llenan con 4.
  const cajaLetra = (v, K) => {
    const llena = v.f > 0.5, caja = (x, y) => K.r(x, y, 32, 32, 'fa', 6) + K.t(x + 16, y + 22, llena ? '4' : 'x', llena ? 'b tg' : 'b');
    const fila2 = (y, on, expr, dice, cuerpo, res) => K.f(on, K.t(16, y + 14, expr, 'b ta', 'start') + K.t(16, y + 31, dice, 's tm', 'start') + cuerpo + K.f(v.f, K.t(304, y + 22, `= ${res}`, 'b tg')));
    let h = K.f(v.s, K.pl([[20, 56], [40, 56], [40, 44], [60, 44], [60, 32], [80, 32], [80, 20]], 'lm gr') + VV.punto(80, 20, 'fG', 4) + K.t(54, 72, 'por unidad', 's tm'));
    h += K.f(v.k, `<g class="xv-flota">${caja(150, 20)}</g>` + K.t(196, 41, llena ? 'x vale 4' : '¿qué número?', llena ? 'tg' : 's tm', 'start'));
    let unos = '';
    for (let i = 0; i < 5; i++) unos += K.r(172 + 17 * i, 143, 14, 14, 'fg', 3);
    h += fila2(84, v.a, '2x', 'el doble', caja(130, 84) + caja(168, 84), 8);
    h += fila2(134, v.b, 'x + 5', 'aumentado en 5', caja(130, 134) + unos, 9);
    return h + fila2(184, v.c, '3x − 1', 'triple menos 1', caja(130, 184) + caja(168, 184) + caja(206, 184) + K.t(248, 206, '−', 'b tf') + K.r(258, 193, 14, 14, 'ff d', 3), 11);
  };
  // C = 50 + 20m en columnas mes a mes; con signo negativo, cada mes resta.
  const mensual = (v, K) => {
    const baja = v.d > 0.5;
    let h = K.f(v.e, K.t(114, 26, 'C =', 'b', 'end') + K.t(140, 26, baja ? '150' : '50', 'b tg') + K.t(172, 26, baja ? '−' : '+', 'b') + K.t(206, 26, '20m', 'b ta') +
      K.l(24, 196, 328, 196, 'lm') + [0, 1, 2, 3, 4, 5].map(i => K.t(55 + 50 * i, 212, i, 's tm')).join('') + K.t(180, 228, 'meses (m)', 's tm'));
    h += K.f(v.f, K.t(138, 46, 'fijo', 's tg')) + K.f(v.g, K.t(216, 46, baja ? 'resta cada mes' : 'por cada mes', 's ta'));
    for (let i = 0; i < 6; i++) {
      const x = 40 + 50 * i, sube = 50 + 20 * i, total = sube + (150 - 20 * i - sube) * v.d, alto = total * 0.85;
      const col = baja ? K.r(x, 68.5, 30, 127.5, 'fn d', 3) + K.r(x, 196 - alto, 30, alto, 'fa', 3)
        : K.r(x, 196 - Math.min(50, total) * 0.85, 30, Math.min(50, total) * 0.85, 'fg', 3) + (total > 50.5 ? K.r(x, 196 - alto, 30, alto - 42.5, 'fa', 3) : '');
      h += K.f(i ? lim(v.n - i + 1) : v.f, col + K.t(x + 15, 190 - alto, Math.round(total), 's'));
    }
    return h + K.f(v.h, K.pl([[284, 48], [326, 48], [326, 199], [284, 199], [284, 48]], 'lf gr'));
  };
  // La tabla de los dos planes, con sus columnas dibujadas debajo.
  const comparaTabla = (v, K) => {
    const X = i => 62 + 45 * i, C = i => X(i) + 20.5;
    let g = K.t(30, 18, 'usos', 's tm') + K.t(30, 43, 'A', 'ta') + K.t(30, 69, 'B', 'tg') + K.l(50, 212, 330, 212, 'lm');
    for (let i = 0; i < 6; i++) g += K.t(C(i), 18, i + 1, 's tm') + K.r(X(i), 27, 41, 22, 'fc', 5) + K.r(X(i), 53, 41, 22, 'fc', 5);
    let ejemplo = K.r(78, 104, 76, 34, 'fg', 6) + K.t(116, 126, 'fijo', 's');
    for (let i = 0; i < 3; i++) ejemplo += K.r(158 + 38 * i, 104, 34, 34, 'fa', 6) + K.t(175 + 38 * i, 126, 'uso', 's');
    let h = K.f(v.e * (1 - lim(v.t * 3)), ejemplo) + K.f(v.t, g) + K.f(lim(v.h), K.r(X(Math.max(1, v.h) - 1) - 2, 25, 45, 52, Math.round(v.h) === 5 ? 'fo' : 'fa', 7));
    for (let i = 0; i < 6; i++) {
      const on = lim(v.n - i), a = 12 + 2 * i, b = 4 * (i + 1);
      h += K.f(on, K.t(C(i), 43, a, 's ta') + K.t(C(i), 69, b, 's tg') + K.r(C(i) - 16, 212 - 4 * a * on, 15, 4 * a * on, 'fa', 2) + K.r(C(i) + 1, 212 - 4 * b * on, 15, 4 * b * on, 'fg', 2));
    }
    h += K.f(lim((v.h - 4.5) * 2), v.h > 5.5 ? VV.chip(284, 101, 'B más caro', 'fg') : VV.chip(C(4), 101, 'empate', 'fo'));
    return h + (v.f > 0.5 ? K.f(lim(2 * v.f - 1), K.t(112, 234, 'A: 10 + 2x', 'ta') + K.t(244, 234, 'B: 4x', 'tg')) : K.f(v.e, K.t(170, 234, 'cobro = fijo + por uso · usos', 's tm')));
  };
  // Las rectas de las copias: la distancia se acorta, el cruce cae en 3.5 y se prueban 3 y 4.
  const copias = (v, K) => {
    const E = VV.ejes(46, 186, 260, 150, { xmax: 5, ymax: 16, xp: 1, yp: 4, xl: 'copias', yl: 'miles' }), P = (x, y) => [E.px(x), E.py(y)];
    let h = E.h + K.f(lim(v.a * 3), K.pl([P(0, 0), P(5 * v.a, 15 * v.a)], 'la gr') + K.pl([P(0, 7), P(5 * v.a, 7 + 5 * v.a)], 'lg gr')) +
      K.f(v.a, K.t(318, E.py(15) + 4, 'A', 'ta') + K.t(318, E.py(12) + 4, 'B', 'tg'));
    h += K.f(v.g, K.l(...P(0, 0), ...P(0, 7), 'lf gr') + K.t(52, E.py(7) - 10, '7 mil', 's tf', 'start'));
    for (let x = 1; x <= 3; x++) h += K.f(lim(v.k * 3 - x + 1), K.l(...P(x, 3 * x), ...P(x, 7 + x), 'lf gr') + K.t(E.px(x), E.py(7 + x) - 10, 7 - 2 * x, 's tf'));
    h += K.f(v.c, K.l(...P(3.5, 0), ...P(3.5, 10.5), 'lf d') + K.c(...P(3.5, 10.5), 5, 'fF') + K.t(E.px(3.5), 204, '3.5', 's tf'));
    h += K.f(v.d, VV.punto(...P(4, 12), 'fA', 5) + VV.punto(...P(4, 11), 'fG', 5) + K.t(E.px(4) - 8, E.py(12) - 7, '12', 's ta', 'end') + K.t(E.px(4) + 10, E.py(11) + 19, '11', 's tg', 'start'));
    h += K.f(v.e, K.l(...P(3, 0), ...P(3, 9), 'lm d') + K.l(...P(4, 0), ...P(4, 11), 'lm d') + K.c(...P(3, 9), 5, 'fA') + K.c(...P(3, 10), 5, 'fG'));
    return h + (v.q ? VV.chip(142, 48, v.q, v.c > 0.5 && v.d < 0.5 ? 'ff' : 'fc') : '');
  };

  xpAmplia('icf-ma-lineal-1', {
    conecta: 'icf-ma-proporcion-4',
    desde: [
      ['Desde cero: el plano cartesiano',
        xpMira('dibujo', 'Una gráfica se dibuja en un **plano**: dos reglas que se cruzan. Cada punto guarda **dos** números a la vez.', { dib: plano, v: { ...P0 }, alto: 200 }, [
          ['En la lección de tasas viste que una tasa dice cuánto cambia algo por cada unidad.', {}],
          ['Un plano tiene dos reglas. La horizontal es para lo que avanza, como el tiempo.', { ex: 'minutos →' }],
          ['La vertical es para lo que se mide, como los litros de un tanque.', { ey: '↑ litros' }],
          ['Un punto junta las dos: (2, 10) es «a los 2 minutos hay 10 litros».', { pt: 1, px: 2, py: 10, t: '(2, 10)' }],
          ['Primero se camina a la derecha y después se sube: el orden importa.', { pt: 1, px: 2, py: 10, t: '(x, y)' }],
          ['Si unes los puntos de una misma situación, sale su gráfica.', { lin: 1, b: 6, m: 2, t: 'la gráfica' }],
        ], 'Un punto (x, y): primero lo que avanza, después lo que se mide.'),
        xpHaz('dibujo', 'Ubica el punto **(5, 16)**: a los 5 minutos hay 16 litros.', { dib: plano, v: { ...P0, ex: 'minutos →', ey: '↑ litros', pt: 1, px: 1, py: 4 }, metas: { px: 5, py: 16 }, alto: 200,
          manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 24], paso: [1, 2], r: 10, en: v => [X(v.px), Y(v.py, 24)], de: (x, y) => [(x - 52) / 32, (176 - y) / 144 * 24] }],
          lee: v => `$(${v.px}, ${v.py})$`, dice: () => 'Primero a la derecha, después hacia arriba.' }, 'Cinco a la derecha y dieciséis hacia arriba.')],
    ],
    despues: [
      ['Más difícil: lo empinado engaña',
        xpMira('dibujo', 'Dos gráficas pueden **verse** igual de empinadas y tener pendientes muy distintas. Manda la **escala** del eje.', { dib: plano, v: { ...P0, lin: 1, b: 0, m: 3, h: 24 }, alto: 200 }, [
          ['Dos gráficas pueden verse igual de empinadas y tener pendientes distintas.', {}],
          ['En esta, el eje vertical llega a 24: de 0 a 8 sube 24. La pendiente es 3.', { t: '24 ÷ 8 = 3' }, '$24 \\div 8 = 3$'],
          ['Ahora el eje llega a 240, y la recta se ve idéntica.', { h: 240, m: 30, t: '' }],
          ['Pero sube 240 en 8: la pendiente es 30, diez veces más.', { t: '240 ÷ 8 = 30' }, '$240 \\div 8 = 30$'],
          ['Lo empinado depende de la escala; la pendiente sale de los números.', {}],
        ], 'No compares pendientes a ojo: lee los números de los ejes.'),
        xpHaz('fichas', 'Una gráfica pasa por (2, 150) y (6, 350). Pon lo que **sube**, lo que **avanza** y la **pendiente**.', { slots: fila('sube', 'avanza', 'pendiente'), fichas: ['200', '4', '50', '100', '25'], meta: ['200', '4', '50'], alto: 96, pista: 'Resta las y, resta las x, y divide lo que sube entre lo que avanza.' }, '$350 - 150 = 200$, $6 - 2 = 4$ y $200 \\div 4 = 50$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque tiene 50 litros y pierde 5 litros por minuto. ¿Cuál tabla representa la situación en los minutos 0, 1 y 2?', { letras: ['A', 'B', 'C', 'D'], paras: [['50, 45, 40'], ['50, 55, 60'], ['45, 40, 35'], ['50, 45, 35']] }, [
        ['Revisa tres cosas: dónde empieza, si sube o baja y cuánto cambia cada vez.', {}],
        ['B sube 5 cada minuto, pero el tanque pierde agua: signo equivocado.', { luz: [1], nota: { 1: 'signo' } }],
        ['C baja bien, pero empieza en 45: el punto de partida es 50.', { luz: [2], nota: { 2: 'partida' } }],
        ['D empieza bien, pero baja 5 y luego 10: el cambio no es parejo.', { luz: [3], nota: { 3: 'no es parejo' } }],
        ['A empieza en 50 y baja 5 cada minuto. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Revisa punto de partida, signo del cambio y que el cambio sea parejo.'),
      xpHaz('hoja', 'Un celular tiene 90 % de batería y pierde 4 % por hora. Subraya la tabla que lo representa en las horas 0, 1 y 2.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['90, 94, 98'], ['86, 82, 78'], ['90, 86, 82'], ['90, 86, 78']], pista: 'Mira el primer número, si sube o baja y si cambia siempre lo mismo.' }, 'Empieza en 90 y baja 4 cada hora.')],
    cierre: 'Lee los ejes, calcula sube entre avanza con números y revisa partida, signo y cambio parejo.',
  });

  xpAmplia('icf-ma-lineal-2', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: la letra que guarda un número',
        xpMira('dibujo', 'En álgebra, una **letra** es una caja donde va un número que todavía no sabemos. Las palabras dicen qué se le hace.', { dib: cajaLetra, v: { s: 0, k: 0, a: 0, b: 0, c: 0, f: 0 }, alto: 226 }, [
          ['En la lección de pendiente viste lo que cambia por cada unidad.', { s: 1 }],
          ['Una letra, como x, es una caja con un número que todavía no conocemos.', { k: 1 }],
          ['«El doble de un número» se escribe 2x: dos veces lo que haya en la caja.', { a: 1 }],
          ['«Un número aumentado en 5» es x + 5.', { b: 1 }],
          ['«El triple de un número, menos 1» es 3x − 1: primero el triple, luego se resta.', { c: 1 }],
          ['Si x vale 4, la caja se llena: 2x es 8, x + 5 es 9 y 3x − 1 es 11.', { f: 1 }],
        ], 'Una letra guarda un número; las palabras dicen qué operaciones se le hacen.'),
        xpHaz('fichas', 'Traduce: «la **mitad** de un número» y «un número **disminuido en 7**».', { slots: fila('la mitad', 'disminuido en 7'), fichas: ['x/2', 'x − 7', '2x', '7 − x', 'x + 7'], meta: ['x/2', 'x − 7'], alto: 96, pista: 'Disminuir es quitarle al número, así que él va primero.' }, 'La mitad es $\\tfrac{x}{2}$ y disminuido en 7 es $x - 7$.')],
    ],
    despues: [
      ['Más difícil: leer la expresión',
        xpMira('dibujo', 'El examen también va al revés: te da la expresión y pregunta qué **significa** cada número.', { dib: mensual, v: { e: 0, f: 0, g: 0, n: 0, h: 0, d: 0 }, alto: 232 }, [
          ['Un gimnasio cobra C = 50 + 20m, en miles, donde m son los meses.', { e: 1 }, '$C = 50 + 20m$'],
          ['El número solo, 50, no depende de m: se paga una vez. Es el fijo.', { f: 1 }],
          ['El 20 va pegado a m: se paga 20 por cada mes. Es la pendiente.', { g: 1, n: 5 }],
          ['Con 5 meses: 50 más 20 por 5, son 150 mil.', { h: 1 }, '$50 + 20 \\cdot 5 = 150$'],
          ['Si el número pegado a la letra es negativo, cada unidad resta en vez de sumar.', { h: 0, d: 1 }],
        ], 'Número solo: fijo. Número pegado a la letra: lo que cambia por cada unidad.'),
        xpHaz('hoja', 'Una tarjeta de bus tiene un saldo S = 40 000 − 2 500v, con v los viajes. Subraya qué significa el **2 500**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo que había en la tarjeta al comienzo.'], ['Lo que se descuenta en cada viaje.'], ['Los viajes que se pueden hacer.']], pista: 'Mira a qué está pegado ese número y si suma o resta.' }, 'Va pegado a v con signo menos: se resta en cada viaje.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lavandería cobra 6 000 por el servicio y 2 500 por cada kilo de ropa. ¿Cuál expresión da el cobro C por k kilos?', { letras: ['A', 'B', 'C', 'D'], paras: [['C = 6 000k + 2 500'], ['C = 6 000 + 2 500k'], ['C = 8 500k'], ['C = 6 000 + 2 500']] }, [
        ['Separa lo que se paga una vez de lo que se paga por cada kilo.', {}],
        ['El 6 000 se paga una vez: va solo. El 2 500 va pegado a k.', {}],
        ['A los cambia: cobraría 6 000 por cada kilo.', { luz: [0], nota: { 0: 'cambiados' } }],
        ['C multiplica todo por k: el fijo terminaría cobrándose por kilo.', { luz: [2], nota: { 2: 'fijo por kilo' } }],
        ['D no tiene letra: daría lo mismo con 1 kilo que con 10.', { luz: [3], nota: { 3: 'sin letra' } }],
        ['B es fijo más 2 500 por kilo. Con 2 kilos da 11 000.', { luz: [1], nota: { 1: 'correcta' } }, '$6\\,000 + 2\\,500 \\cdot 2 = 11\\,000$'],
      ], 'Lo fijo va solo y lo que se cobra por cada uno va pegado a la letra.'),
      xpHaz('hoja', 'Un tanque tiene 800 litros y se le sacan 25 por día. Subraya la expresión de los litros L que quedan después de d días.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['L = 800d − 25'], ['L = 25d − 800'], ['L = 800 − 25d'], ['L = 800 + 25d']], pista: 'Pruébala con d = 0 y con d = 1: ¿cuánta agua debería haber?' }, 'Empieza en 800 y cada día resta 25.')],
    cierre: 'Lo fijo va solo, lo que cambia va pegado a la letra, y la expresión se prueba con un número.',
  });

  const TA = i => String(i < 5 ? 10 + 2 * (i + 1) : 4 * (i - 4));
  const TB = i => String(i < 5 ? 6 + 3 * (i + 1) : 5 * (i - 4));
  xpAmplia('icf-ma-lineal-3', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: comparar con una tabla',
        xpMira('dibujo', 'Para comparar dos planes no hace falta nada raro: una **tabla** con los dos, lado a lado, uso por uso.', { dib: comparaTabla, v: { e: 0, t: 0, n: 0, h: 0, f: 0 }, alto: 242 }, [
          ['En la lección anterior escribiste cobros como fijo más algo por cada unidad.', { e: 1 }],
          ['Para comparar dos planes, lo más sencillo es hacer una tabla.', { t: 1 }],
          ['A cobra 10 fijos y 2 por cada uso. B no tiene fijo y cobra 4 por uso.', { n: 1, f: 1 }],
          ['Con pocos usos, B es más barato: con 2 usos, 8 contra 14.', { n: 2, h: 2 }],
          ['Con 5 usos cuestan lo mismo: 20 cada uno. Ahí empatan.', { n: 5, h: 5 }],
          ['Después del empate, el que sube más rápido, B, se vuelve el más caro.', { n: 6, h: 6 }],
        ], 'Con los dos planes lado a lado se ve cuál conviene y dónde empatan.'),
        xpHaz('rejilla', 'Plan A: 6 fijos y 3 por uso. Plan B: 5 por uso. Toca las **dos** casillas donde cuestan **lo mismo**.', { f: 2, c: 5, filas: ['plan A', 'plan B'], cols: ['1', '2', '3', '4', '5'], izq: 64, celda: TB, unoAUno: true, meta: [2, 7] }, 'Con 3 usos los dos cobran 15.')],
    ],
    despues: [
      ['Más difícil: el empate que no es entero',
        xpMira('dibujo', 'A veces el empate cae en un número que **no existe** en la vida real, como 3.5 copias. Entonces se prueban los enteros.', { dib: copias, v: { a: 0, g: 0, k: 0, c: 0, d: 0, e: 0, q: '' }, alto: 226 }, [
          ['A cobra 3 000 por copia. B cobra 7 000 fijos y 1 000 por copia.', { a: 1 }],
          ['Al comienzo, B va 7 000 más caro.', { g: 1 }],
          ['Pero en cada copia B se acerca 2 000.', { k: 1 }, '$3\\,000 - 1\\,000 = 2\\,000$'],
          ['Empatarían en 3.5 copias, que no existen.', { c: 1, q: '3.5 copias no existen' }, '$7\\,000 \\div 2\\,000 = 3.5$'],
          ['Con 4 copias, A cobra 12 000 y B, 11 000: conviene B desde 4.', { d: 1, q: 'desde 4: conviene B' }, '$4 \\cdot 3\\,000 = 12\\,000 \\quad 7\\,000 + 4\\,000 = 11\\,000$'],
          ['Si el empate no es entero, prueba los enteros de cada lado.', { e: 1, q: 'prueba 3 y 4 copias' }],
        ], 'Si el empate no es entero, prueba el entero de antes y el de después.'),
        xpHaz('fichas', 'Un plan cobra 2 500 por hora. Otro cobra 7 000 fijos más 1 000 por hora. Pon el empate, redondeado, y desde qué hora entera conviene el de fijo.', { slots: fila('empate (≈ h)', 'conviene desde'), fichas: ['4.7', '5', '4', '2.8', '7'], meta: ['4.7', '5'], alto: 96, pista: 'Divide la diferencia de fijos entre lo que se acerca por hora, y prueba los enteros vecinos.' }, '$7\\,000 \\div 1\\,500 \\approx 4.7$: desde la hora 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto, sin fijo. Ana habla 30 minutos y dice que le conviene B. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['No, porque A cobra menos por minuto.'], ['Sí, porque con 30 minutos B cuesta 30 000 y A, 35 000.'], ['Sí, porque B no tiene fijo y siempre es más barato.'], ['No, porque los planes empatan en 40 minutos.']] }, [
        ['Haz tu cuenta con los 30 minutos de Ana antes de leer los porqués.', {}],
        ['A cuesta 20 000 más 500 por 30: 35 000. B cuesta 30 000.', {}, '$20\\,000 + 15\\,000 = 35\\,000$'],
        ['B sale más barato: la respuesta es Sí, y las del No caen.', { luz: [0, 3], nota: { 0: 'es Sí', 3: 'es Sí' } }],
        ['A y D dicen datos ciertos, pero no deciden para 30 minutos.', { luz: [0, 3] }],
        ['C dice «siempre», y después de 40 minutos B sale más caro.', { luz: [2], nota: { 2: 'siempre' } }],
        ['B da la cuenta para la cantidad de Ana. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula con la cantidad que se usa y desconfía del «siempre».'),
      xpHaz('hoja', 'Taller X: 30 000 fijos y 10 000 por hora. Taller Y: 18 000 por hora. Luis necesita 5 horas y dice que le conviene Y. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque Y no cobra fijo.'], ['No: con 5 horas X cobra 80 000 y Y, 90 000.'], ['Sí, porque Y siempre es más barato.'], ['No, porque X cobra más por hora.']], pista: 'Calcula lo que cobra cada taller por 5 horas antes de leer los porqués.' }, 'X: $30\\,000 + 50\\,000 = 80\\,000$; Y: $90\\,000$.')],
    cierre: 'Tabla o cruce para ver el empate; a cada lado gana uno distinto; decide con tu cantidad.',
  });
}
;
//#archivo js/explora-icf-ma-6.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Recta con un rayo a g grados.
  const rayo = (v, K) => { const [x, y] = K.at(170, 150, 120, v.g); return K.l(30, 150, 310, 150, 'lm gr') + K.sec(170, 150, 50, 0, v.g, 'fa') + K.f(v.f, K.sec(170, 150, 40, v.g, 180, 'fg')) + K.l(170, 150, x, y, 'la gr') + K.t(170, 182, v.t || '', 'ta'); };
  // Triángulo con ángulos a y b en la base.
  const tri = (v, K) => { const L = 220, ta = Math.tan(v.a * Math.PI / 180), tb = Math.tan(v.b * Math.PI / 180), h = L / (1 / ta + 1 / tb), x = h / ta, A = [60, 160], B = [280, 160], C = [60 + x, 160 - h]; return K.p([A, B, C], 'fn') + K.ang(A, B, C, 26, `${Math.round(v.a)}°`, 'fa') + K.ang(B, A, C, 26, `${Math.round(v.b)}°`, 'fg') + K.f(v.f, K.ang(C, A, B, 22, `${Math.round(180 - v.a - v.b)}°`, 'ff')) + K.t(170, 192, v.t || '', 'ta'); };
  // Tres varillas.
  const vara = (v, K) => [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'ff']].map(([n, c], i) => K.r(50, 30 + i * 40, n * 18, 24, c, 2) + K.t(42, 47 + i * 40, Math.round(n), 's tm', 'end')).join('') + K.t(170, 170, v.t || '', 'ta');
  // Cuadrados sobre los lados: 3, 4 y 5.
  const pit = (v, K) => { const u = v.u, x = 130, y = 130; return K.p([[x, y], [x + 4 * u, y], [x, y - 3 * u]], 'fn') + K.f(v.p, K.r(x - 3 * u, y - 3 * u, 3 * u, 3 * u, 'fa', 0) + K.t(x - 1.5 * u, y - 1.5 * u + 5, '9')) + K.f(v.q, K.r(x, y, 4 * u, 4 * u, 'fg', 0) + K.t(x + 2 * u, y + 2 * u + 5, '16')) + K.f(v.r, K.p([[x, y - 3 * u], [x + 4 * u, y], [x + 7 * u, y - 4 * u], [x + 3 * u, y - 7 * u]], 'ff') + K.t(x + 3.5 * u, y - 3.5 * u + 5, '25')) + K.t(170, 216, v.t || '', 'ta'); };
  // Dos triángulos semejantes: palo y árbol.
  const som = (v, K) => K.l(20, 160, 320, 160, 'lm') + K.p([[50, 160], [50 + 2 * 9, 160], [50, 160 - 9 * 5]], 'fa') + K.t(40, 144, '5', 's tm', 'end') + K.t(60, 178, '2', 's tm') + K.p([[150, 160], [150 + 2 * 9 * v.k, 160], [150, 160 - 9 * 5 * v.k]], 'fg') + K.t(150 + 9 * v.k, 178, Math.round(2 * v.k), 's tm') + K.f(v.f, K.t(144, 160 - 22 * v.k, Math.round(5 * v.k), 's tg', 'end')) + K.t(250, 24, v.t || '', 'ta');
  // Cuadrado k × k.
  const cuad = (v, K) => { const n = Math.round(v.k), u = 24; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(170 + (i - n / 2) * u, 24 + j * u, u - 1, u - 1, 'fa', 1); return s + K.t(170, 186, v.t || '', 'ta'); };
  // Triángulo rectángulo con θ a la izquierda.
  const rec = (v, K) => { const x = 70, y = 150, b = 40 * v.e, h = 30 * v.e; return K.p([[x, y], [x + b, y], [x + b, y - h]], 'fn') + K.l(x, y, x + b, y, 'lg gr') + K.l(x + b, y, x + b, y - h, 'lf gr') + K.l(x, y, x + b, y - h, 'la gr') + K.t(x + 24, y - 6, 'θ', 's') + K.f(v.f, K.t(x + b / 2, y + 18, `ady ${4 * Math.round(v.e)}`, 's tg') + K.t(x + b + 8, y - h / 2, `op ${3 * Math.round(v.e)}`, 's tf', 'start') + K.t(x + b / 2 - 14, y - h / 2 - 8, `hip ${5 * Math.round(v.e)}`, 's ta', 'end')) + K.t(170, 190, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // El cuadrado de 20 menos el de 12: lo que queda se acomoda en un cuadrado de 16 por 16.
  const restaCuadrados = (v, K) => {
    let h = K.p([[30, 150], [78, 150], [30, 86]], 'fn') + K.r(30, 141, 9, 9, 'fn', 0) +
      K.f(v.e, K.l(30, 86, 78, 150, 'la gr') + K.l(30, 150, 78, 150, 'lg gr') + K.t(54, 169, '12', 's tg') + K.t(60, 112, '20', 's ta', 'start')) +
      K.f(v.d, K.l(30, 86, 30, 150, 'lf gr')) + K.t(22, 123, v.d > 0.5 ? '16' : '?', v.d > 0.5 ? 'b tf' : 'b', 'end');
    h += K.f(v.a * (1 - lim(v.d * 2)), K.r(170, 30, 140, 140, 'fa', 3));
    const L = [[170, 30], [310, 30], [310, 86], [226, 86], [226, 170], [170, 170]], S = [[184, 44], [296, 44], [296, 156], [240, 156], [240, 156], [184, 156]];
    h += K.f(v.c, K.p(L.map((q, i) => [K.lerp(q[0], S[i][0], v.d), K.lerp(q[1], S[i][1], v.d)]), 'ff'));
    h += K.f(v.b * (1 - lim(v.d * 2)), K.r(226, 86, 84, 84, 'fg', 0) + K.t(268, 134, '144', 'b'));
    let rejilla = '';
    for (let k = 1; k < 16; k++) rejilla += K.l(184 + 7 * k, 44, 184 + 7 * k, 156, 'lr') + K.l(184, 44 + 7 * k, 296, 44 + 7 * k, 'lr');
    h += K.f(lim(v.d * 5 - 4), rejilla) + (v.d > 0.8 ? K.r(216, K.lerp(64, 106, v.d) - 18, 48, 25, 'fc', 6) : '') + K.f(v.c, K.t(240, K.lerp(64, 106, v.d), '256', 'b'));
    return h + K.t(240, 20, v.t, 'ta') + K.f(lim(v.d * 2 - 1), K.t(240, 188, 'lado 16', 'tf'));
  };
  // El triángulo 3, 4, 5 que crece diez veces: primero un lado (se deforma) y luego los otros.
  const familia = (v, K) => {
    const u = 3.4, x = 40, y = 160, alto = 3 * v.a * u, ancho = 4 * v.b * u, igual = Math.abs(v.a - v.b) < 0.01;
    let h = K.p([[x, y], [x + ancho, y], [x, y - alto]], igual ? 'fa' : 'fn d') + K.l(x, y, x, y - alto, 'la gr') + K.l(x, y, x + ancho, y, 'lg gr');
    h += K.f(v.e, K.t(x - 8, y - alto / 2 + 3, Math.round(3 * v.a), 'ta', 'end') + K.t(x + ancho / 2, y + 19, Math.round(4 * v.b), 'tg') +
      (igual ? K.t(x + ancho / 2 + 10, y - alto / 2 - 5, Math.round(5 * v.a), '', 'start') : ''));
    h += K.f(v.q, K.r(x, y - 9, 9, 9, 'fn', 0) + K.t(262, 34, '900 + 1 600', 'ta') + K.t(262, 56, '= 2 500 ✓', 'to'));
    return h + K.f(v.f, VV.chip(262, 104, '5, 12, 13', 'fg') + K.p([[244, 142], [280, 142], [280, 127]], 'fg') + VV.chip(262, 164, '8, 15, 17', 'ff') + K.p([[240, 204], [285, 204], [285, 180]], 'ff'));
  };
  // Tales: tres paralelas parten dos rectas; los trozos están a escala (4 y 6, 10 y 15).
  const tales = (v, K) => {
    let h = '';
    for (const y of [44, 76, 124]) h += K.l(16, y, 322, y, v.f > 0.5 ? 'la gr' : 'lm') + K.f(v.f, K.pl([[300, y - 5], [308, y], [300, y + 5]], 'la gr'));
    h += K.l(48.3, 34.4, 65.7, 133.6, 'lm') + K.l(87, 38.4, 300, 129.6, 'lm');
    h += K.f(v.a, K.l(50, 44, 55.6, 76, 'la gr') + K.l(55.6, 76, 64, 124, 'lg gr') + K.t(42, 65, '4', 'ta', 'end') + K.t(48, 105, '6', 'tg', 'end'));
    h += K.f(v.b, VV.chip(70, 162, '6 = 4 × 1.5', 'fc'));
    h += K.f(v.c, K.l(100, 44, 174.8, 76, 'la gr') + K.t(147, 57, '10', 'ta', 'start') + K.t(242, 96, v.d > 0.5 ? '15' : '?', 'tg', 'start'));
    h += K.f(v.d, K.l(174.8, 76, 287, 124, 'lg gr') + VV.chip(250, 162, '15 = 10 × 1.5', 'fc'));
    return h + K.f(v.f, VV.chip(220, 20, 'teorema de Tales', 'fa'));
  };
  // Mirar la punta de un cerro desde 60 m: con la tangente sale la altura, sin subir.
  const cerro = (v, K) => {
    let h = VV.suelo(170, 14, 328) + K.p([[150, 170], [256, 19], [322, 170]], 'fc') + K.c(32, 150, 6, 'fa') + K.l(32, 156, 32, 164, 'la') + K.l(32, 164, 27, 170, 'la') + K.l(32, 164, 37, 170, 'la');
    h += K.f(v.a, K.l(40, 170, 40 + 216 * v.a, 170 - 151 * v.a, v.e > 0.5 ? 'lf gr' : 'la gr') + K.cota(40, 186, 256, 186, '60 m', 'tg'));
    h += K.f(v.b, K.sec(40, 170, 34, 0, 35, 'fa') + K.t(86, 160, 'θ', 's') + VV.chip(88, 50, 'tan θ = 0.7', 'fa'));
    h += K.f(v.c, K.l(256, 170, 256, 19, 'lm d') + K.r(246, 160, 10, 10, 'fn', 0) + K.f(v.d, K.l(256, 170, 256, 170 - 151 * v.d, 'lg gr')) +
      K.t(248, 138, v.d > 0.02 ? `h = ${Math.round(42 * v.d)} m` : 'h = ?', 'tg', 'end'));
    return h + (v.q ? VV.chip(88, 84, v.q, 'fg') : '') + K.f(v.e, K.t(124, 22, 'con la hipotenusa: seno', 'tf'));
  };

  xpLec('icf-ma-forma-1', [
    ['Media vuelta',
      xpMira('dibujo', 'Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.', { dib: rayo, v: { g: 60, f: 0, t: '' }, alto: 194 }, [
        ['Un rayo sobre la recta abre sesenta grados.', { t: '60°' }],
        ['El que falta completa la media vuelta.', { f: 1, t: '60° + 120°' }, '$180 - 60 = 120$'],
        ['Si el rayo se abre, el vecino se cierra.', { g: 110, t: '110° + 70°' }, '$180 - 110 = 70$'],
        ['En la mitad, los dos miden noventa.', { g: 90, t: '90° + 90°' }],
        ['Al cruzarse dos rectas, los de enfrente son iguales.', {}],
      ], 'Vecinos: suman 180°. Opuestos: iguales.'),
      xpHaz('dibujo', 'Gira el rayo hasta que el vecino mida **45°**.', { dib: (v, K) => rayo({ g: v.g, f: 1 }, K), v: { g: 60 }, metas: { g: 135 }, alto: 250, manijas: [{ k: 'g', min: 15, max: 165, paso: 15, et: 'ángulo' }], lee: v => `$180 - ${v.g} = ${180 - v.g}$`, dice: () => 'Los dos llenan media vuelta.' }, '$180 - 45 = 135$.')],
    ['Tres ángulos',
      xpMira('dibujo', 'Segunda idea: los tres ángulos de un triángulo suman **180°**.', { dib: tri, v: { a: 60, b: 50, f: 0, t: '' }, alto: 200 }, [
        ['Uno mide sesenta y otro, cincuenta.', {}],
        ['El tercero completa media vuelta.', { f: 1, t: '60 + 50 + 70' }, '$180 - 110 = 70$'],
        ['Si cambia uno, los otros se acomodan.', { a: 40, t: '40 + 50 + 90' }, '$180 - 90 = 90$'],
        ['Nunca se pasa ni falta.', { a: 50, b: 50, t: '50 + 50 + 80' }],
        ['El exterior de una punta suma los otros dos.', {}],
      ], 'Interiores: 180°. Exterior: la suma de los dos lejanos.'),
      xpHaz('fichas', 'En un triángulo, dos ángulos miden 35° y 85°. Pon el tercero y el exterior que está junto a él.', { slots: fila('tercero', 'su exterior'), fichas: ['60', '120', '50', '95', '145'], meta: ['60', '120'], alto: 96, pista: 'El exterior es vecino del tercero, o la suma de los otros dos.' }, '$180 - 120 = 60$ y $35 + 85 = 120$.')],
    ['¿Cierra?',
      xpMira('dibujo', 'Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.', { dib: vara, v: { a: 5, b: 4, c: 6, t: '' }, alto: 182 }, [
        ['Cinco y cuatro juntas hacen nueve.', { t: '5 + 4 = 9' }],
        ['La de seis es menor que nueve: cierra.', { t: '6 < 9: cierra' }],
        ['Con diez, las otras no la alcanzan.', { c: 10, t: '10 > 9: no cierra' }],
        ['Con nueve queda una línea, sin triángulo.', { c: 9, t: '9 = 9: no cierra' }],
        ['Y con una muy corta la de cinco y la de cuatro no se juntan.', { c: 1, t: '4 + 1 = 5: no cierra' }],
      ], 'El tercer lado va entre la resta y la suma de los otros.'),
      xpHaz('fichas', 'Dos lados miden 8 y 3. Pon el entero más corto y el más largo que sirven.', { slots: fila('más corto', 'más largo'), fichas: ['6', '10', '5', '11', '3'], meta: ['6', '10'], alto: 96, pista: 'Más que la resta y menos que la suma.' }, 'Entre 5 y 11, sin tocarlos: de 6 a 10.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un triángulo isósceles tiene dos lados de 4 y 9. Pon el lado que se repite y el perímetro.', { slots: fila('se repite', 'perímetro'), fichas: ['9', '22', '4', '17', '13'], meta: ['9', '22'], alto: 96, pista: 'Prueba si 4, 4 y 9 cierra.' }, '4, 4 y 9 no cierra: es 9, 9 y 4, que suma 22.')],
  ], 'Media vuelta, tres ángulos y el largo que cierra.');

  xpLec('icf-ma-forma-2', [
    ['Cuadrados sobre los lados',
      xpMira('dibujo', 'Empecemos por la idea: en un triángulo **rectángulo**, dos cuadrados llenan el tercero.', { dib: pit, v: { u: 15, p: 0, q: 0, r: 0, t: '' }, alto: 224 }, [
        ['Los catetos miden tres y cuatro.', {}],
        ['El cuadrado sobre el de tres tiene nueve.', { p: 1 }, '$3^2 = 9$'],
        ['El cuadrado sobre el de cuatro, dieciséis.', { q: 1 }, '$4^2 = 16$'],
        ['Juntos llenan el de la hipotenusa: veinticinco.', { r: 1 }, '$9 + 16 = 25$'],
        ['Entonces la hipotenusa mide cinco.', { t: '3, 4 y 5' }, '$5^2 = 25$'],
      ], 'Hipotenusa al cuadrado = suma de los catetos al cuadrado.'),
      xpHaz('fichas', 'Los catetos miden 7 y 24. Pon la suma de sus cuadrados y la hipotenusa.', { slots: fila('suma', 'hipotenusa'), fichas: ['625', '25', '31', '527', '62'], meta: ['625', '25'], alto: 96, pista: 'Eleva cada uno, suma y busca qué número al cuadrado da eso.' }, '$49 + 576 = 625 = 25^2$.')],
    ['Falta un cateto',
      xpMira('dibujo', 'Segunda idea: para un **cateto** se resta.', { dib: restaCuadrados, v: { e: 0, a: 0, b: 0, c: 0, d: 0, t: '' }, alto: 196 }, [
        ['La hipotenusa mide veinte y un cateto, doce.', { e: 1 }],
        ['El cuadrado grande tiene cuatrocientos.', { a: 1, t: '400' }, '$20^2 = 400$'],
        ['El del cateto, ciento cuarenta y cuatro.', { b: 1, t: '400 y 144' }, '$12^2 = 144$'],
        ['Lo que falta para llenar el grande.', { c: 1, t: '400 − 144 = 256' }, '$400 - 144 = 256$'],
        ['Y el cateto mide dieciséis.', { d: 1, t: '256 = 16 · 16' }, '$16^2 = 256$'],
      ], 'Hipotenusa: suma. Cateto: resta.'),
      xpHaz('fichas', 'Hipotenusa 29 y cateto 20. Pon la resta de los cuadrados y el otro cateto.', { slots: fila('resta', 'cateto'), fichas: ['441', '21', '9', '1 241', '35'], meta: ['441', '21'], alto: 96, pista: 'Quita el cuadrado del cateto al de la hipotenusa.' }, '$841 - 400 = 441 = 21^2$.')],
    ['Familias y atajos',
      xpMira('dibujo', 'Tercera idea: los múltiplos de una **familia** también sirven.', { dib: familia, v: { a: 1, b: 1, e: 0, q: 0, f: 0 }, alto: 210 }, [
        ['Toma tres, cuatro y cinco.', { e: 1 }],
        ['Multiplica por diez el primero.', { a: 10 }],
        ['Y los otros dos también.', { b: 10 }],
        ['Sigue siendo rectángulo: se agrandó parejo.', { q: 1 }, '$900 + 1\\,600 = 2\\,500$'],
        ['Otras familias: 5, 12, 13 y 8, 15, 17.', { f: 1 }],
      ], 'Reconoce 3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'),
      xpHaz('fichas', 'Un parque mide 27 m por 36 m. Pon lo que mide la diagonal y cuánto ahorra cruzar por ella.', { slots: fila('diagonal', 'ahorro'), fichas: ['45', '18', '63', '9', '31'], meta: ['45', '18'], alto: 96, pista: 'Es la familia 3-4-5 por nueve.' }, '$9 \\cdot 5 = 45$ y $63 - 45 = 18$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un árbol se quiebra a 5 m del suelo y la punta cae a 12 m del pie. Pon la parte caída y la altura que tenía.', { slots: fila('parte caída', 'altura'), fichas: ['13', '18', '17', '12', '7'], meta: ['13', '18'], alto: 96, pista: 'La parte caída es la hipotenusa.' }, '$25 + 144 = 13^2$ y $5 + 13 = 18$.')],
  ], 'Dos cuadrados llenan el tercero: suma o resta.');

  xpLec('icf-ma-forma-3', [
    ['Misma forma',
      xpMira('dibujo', 'Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.', { dib: som, v: { k: 1, f: 0, t: '' }, alto: 190 }, [
        ['Un palo de 5 da una sombra de 2.', {}],
        ['Un poste da una sombra de 6: el triple.', { k: 3, t: 'sombra × 3' }, '$6 \\div 2 = 3$'],
        ['El Sol llega igual: los ángulos no cambian.', {}],
        ['Entonces la altura también es el triple.', { f: 1, t: 'altura × 3' }, '$5 \\cdot 3 = 15$'],
        ['No se suma: se multiplica.', {}],
      ], 'Halla por cuánto creció un lado y úsalo en los demás.'),
      xpHaz('fichas', 'Dos triángulos son semejantes: 5, 7 y 9; y 20, ?, ?. Pon los otros dos.', { slots: fila('el de 7', 'el de 9'), fichas: ['28', '36', '22', '24', '35'], meta: ['28', '36'], alto: 96, pista: 'Mira por cuánto se multiplicó el 5.' }, 'Por 4: $7 \\cdot 4 = 28$ y $9 \\cdot 4 = 36$.')],
    ['Paralelas',
      xpMira('dibujo', 'Segunda idea: las **paralelas** parten dos rectas en la misma razón.', { dib: tales, v: { a: 0, b: 0, c: 0, d: 0, f: 0 }, alto: 184 }, [
        ['En una recta los trozos miden 4 y 6.', { a: 1 }],
        ['El segundo es uno y medio veces el primero.', { b: 1 }, '$6 \\div 4 = 1.5$'],
        ['En la otra recta, el primero mide 10.', { c: 1 }],
        ['El segundo guarda la razón.', { d: 1 }, '$10 \\cdot 1.5 = 15$'],
        ['A eso se le llama teorema de Tales.', { f: 1 }],
      ], 'Tales: la razón entre los trozos es la misma.'),
      xpHaz('fichas', 'Los trozos de una recta miden 3 y 12; en la otra, el primero mide 5. Pon la razón y el segundo trozo.', { slots: fila('razón', 'segundo'), fichas: ['4', '20', '14', '9', '15'], meta: ['4', '20'], alto: 96, pista: 'Divide el segundo entre el primero.' }, '$12 \\div 3 = 4$ y $5 \\cdot 4 = 20$.')],
    ['Al escalar',
      xpMira('dibujo', 'Tercera idea: si los lados crecen por k, el **área** crece por k².', { dib: cuad, v: { k: 1, t: '' }, alto: 196 }, [
        ['Un cuadrado de lado uno: una baldosa.', { t: 'lado 1: 1' }],
        ['Con el lado doble, cuatro baldosas.', { k: 2, t: 'lado 2: 4' }, '$2^2 = 4$'],
        ['Con el triple, nueve.', { k: 3, t: 'lado 3: 9' }, '$3^2 = 9$'],
        ['Un cubo crece con el factor al cubo.', {}, '$3^3 = 27$'],
        ['El perímetro crece igual que el lado.', {}],
      ], 'Largo: k. Área: k². Volumen: k³.'),
      xpHaz('fichas', 'Una maqueta crece por 5. Pon por cuánto se multiplican su pintura y su volumen.', { slots: fila('pintura', 'volumen'), fichas: ['25', '125', '5', '10', '15'], meta: ['25', '125'], alto: 96, pista: 'La pintura cubre superficie.' }, '$5^2 = 25$ y $5^3 = 125$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un plano 1 : 50 una sala mide 8 cm por 6 cm. Pon su largo real en metros y su área real en m².', { slots: fila('largo (m)', 'área (m²)'), fichas: ['4', '12', '24', '3', '48'], meta: ['4', '12'], alto: 96, pista: 'Cada centímetro son 50 cm: medio metro.' }, '8 cm son 4 m y 6 cm son 3 m: $4 \\cdot 3 = 12$.')],
  ], 'Un mismo factor para los lados; su cuadrado para el área.');

  xpLec('icf-ma-forma-4', [
    ['Tres nombres',
      xpMira('dibujo', 'Empecemos por la idea: los lados se nombran **desde θ**.', { dib: rec, v: { e: 3, f: 0, t: '' }, alto: 198 }, [
        ['Este es el ángulo desde el que miramos.', {}],
        ['El cateto de enfrente es el opuesto; el que lo toca, el adyacente.', { f: 1 }],
        ['La hipotenusa está frente al ángulo recto.', {}],
        ['Seno: opuesto sobre hipotenusa.', { t: 'sen θ = 9/15' }, '$\\tfrac{9}{15} = 0.6$'],
        ['Coseno: adyacente sobre hipotenusa.', { t: 'cos θ = 12/15' }, '$\\tfrac{12}{15} = 0.8$'],
        ['Tangente: opuesto sobre adyacente.', { t: 'tan θ = 9/12' }, '$\\tfrac{9}{12} = 0.75$'],
      ], 'Seno op/hip, coseno ady/hip, tangente op/ady.'),
      xpHaz('fichas', 'Opuesto 8, adyacente 6, hipotenusa 10. Pon el seno y la tangente.', { slots: fila('sen', 'tan'), fichas: ['8/10', '8/6', '6/10', '6/8', '10/8'], meta: ['8/10', '8/6'], alto: 96, pista: 'El seno lleva abajo la hipotenusa; la tangente, el adyacente.' }, 'sen = 8/10 y tan = 8/6.')],
    ['Solo importa el ángulo',
      xpMira('dibujo', 'Segunda idea: al agrandar el triángulo la **razón** no cambia.', { dib: rec, v: { e: 1, f: 0, t: '' }, alto: 198 }, [
        ['Uno pequeño: opuesto 3 e hipotenusa 5.', { f: 1, t: '3/5 = 0.6' }],
        ['Al doble: seis y diez.', { e: 2, t: '6/10 = 0.6' }],
        ['Al triple: nueve y quince.', { e: 3, t: '9/15 = 0.6' }],
        ['Los lados cambian; el seno, no.', {}],
        ['Por eso basta saber el ángulo para saber la razón.', {}],
      ], 'Cada ángulo tiene su seno, su coseno y su tangente.'),
      xpHaz('fichas', 'La tangente de un ángulo es 3/4. Si el adyacente mide 20, pon el opuesto y la hipotenusa.', { slots: fila('opuesto', 'hipotenusa'), fichas: ['15', '25', '19', '35', '12'], meta: ['15', '25'], alto: 96, pista: 'Todo creció por cinco.' }, 'Por 5: 15, 20 y 25.')],
    ['Medir sin llegar',
      xpMira('dibujo', 'Tercera idea: con un **ángulo** y un lado se halla otro.', { dib: cerro, v: { a: 0, b: 0, c: 0, d: 0, e: 0, q: '' }, alto: 208 }, [
        ['Desde sesenta metros se mira la punta de un cerro.', { a: 1 }],
        ['La tangente de ese ángulo es 0.7.', { b: 1 }],
        ['Altura sobre distancia es la tangente.', { c: 1, q: 'h ÷ 60 = 0.7' }, '$\\tfrac{h}{60} = 0.7$'],
        ['Entonces la altura es distancia por tangente.', { d: 1, q: 'h = 60 · 0.7' }, '$60 \\cdot 0.7 = 42$'],
        ['Si tienes la hipotenusa, usa el seno.', { e: 1 }],
      ], 'Escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('fichas', 'Una rampa de 12 m forma 30° con el piso (seno 0.5). Pon la altura que sube y la de una de 20 m igual de inclinada.', { slots: fila('de 12 m', 'de 20 m'), fichas: ['6', '10', '24', '12', '15'], meta: ['6', '10'], alto: 96, pista: 'La rampa es la hipotenusa.' }, '$12 \\cdot 0.5 = 6$ y $20 \\cdot 0.5 = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A 40 m de un edificio se ve el techo a 45° (tangente 1), con los ojos a 1.5 m del piso. Pon lo que sube desde los ojos y la altura total.', { slots: fila('desde los ojos', 'total'), fichas: ['40', '41.5', '38.5', '45', '60'], meta: ['40', '41.5'], alto: 96, pista: 'Falta sumar la altura de los ojos.' }, '$40 \\cdot 1 = 40$ y $40 + 1.5 = 41.5$.')],
  ], 'Nombra los lados desde θ y escoge la razón.');
}
;
//#archivo js/explora-icf-ma-6-pasos.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es un
// ángulo, el cuadrado y la raíz, los nombres del triángulo rectángulo, la misma forma con otro tamaño y dividir dos lados, hasta las
// trampas que más salen (paralelas, Pitágoras escondido, el trozo en lugar del lado, k frente a k², la razón mal escogida).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const nombre = g => (g < 89.5 ? 'agudo' : g < 90.5 ? 'recto' : g < 179.5 ? 'obtuso' : 'llano');
  // Ángulo de g grados con vértice en (170, 150).
  const angulo = (v, K) => {
    const [x, y] = K.at(170, 150, 120, v.g);
    return K.l(170, 150, 300, 150, 'lm gr') + K.sec(170, 150, 40, 0, v.g, 'fa') + K.l(170, 150, x, y, 'la gr') + K.c(170, 150, 4, 'fk') +
      K.t(310, 40, `${Math.round(v.g)}°`, 'b', 'end') + K.t(310, 62, v.n ? nombre(v.g) : '', 'ta', 'end') + K.t(170, 182, v.t || '', 's tm');
  };
  // Dos paralelas cortadas por una recta a 65°: k = 1 un ángulo, 2 su copia abajo, 3 los opuestos, 4 los vecinos.
  const PA = [150, 60], PB = [150 - 70 / Math.tan(65 * Math.PI / 180), 130];
  const paralelas = (v, K) => {
    const [x1, y1] = K.at(PA[0], PA[1], 50, 65), [x2, y2] = K.at(PB[0], PB[1], 50, 245);
    let h = K.l(30, 60, 310, 60, 'lm gr') + K.l(30, 130, 310, 130, 'lm gr') + K.l(x1, y1, x2, y2, 'la gr');
    for (const [P, on] of [[PA, v.k >= 1], [PB, v.k >= 2]]) {
      if (on) h += K.sec(P[0], P[1], 20, 0, 65, 'fg');
      if (v.k >= 3 && P === PA) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 3 && P === PB) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 4) h += K.sec(P[0], P[1], 20, 65, 180, 'ff') + K.sec(P[0], P[1], 20, 245, 360, 'ff');
    }
    return h + K.t(170, 178, v.t || '', 'ta') + (v.k >= 1 ? K.t(310, 24, '65°', 's tg', 'end') : '') + (v.k >= 4 ? K.t(310, 44, '115°', 's tf', 'end') : '');
  };
  // Cuadrado de k × k baldosas.
  const cuadro = (v, K) => {
    const n = Math.round(v.k), u = 22; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(120 - n * u / 2 + i * u, 20 + j * u, u - 2, u - 2, 'fa', 2);
    return s + K.t(250, 80, v.t || '', 'ta', 'start');
  };
  // Triángulo rectángulo: catetos 160 × 90, ángulo recto abajo a la derecha.
  const rectangulo = (v, K) => {
    const A = [70, 150], B = [230, 150], C = [230, 60];
    return K.p([A, B, C], 'fn') + K.r(218, 138, 12, 12, 'fn', 0) +
      (v.c ? K.l(A[0], A[1], B[0], B[1], 'lg gr') + K.l(B[0], B[1], C[0], C[1], 'lg gr') + K.t(150, 170, 'cateto', 's tg') + K.t(240, 110, 'cateto', 's tg', 'start') : '') +
      (v.h ? K.l(A[0], A[1], C[0], C[1], 'lf gr') + K.t(134, 92, 'hipotenusa', 's tf', 'end') : '') + K.t(170, 28, v.t || '', 'ta');
  };
  // Techo isósceles de lados 10 y base 12 (u = 12), con la altura.
  const techo = (v, K) => {
    const u = 12, A = [170 - 6 * u, 160], B = [170 + 6 * u, 160], C = [170, 160 - 8 * u];
    return K.p([A, B, C], 'fa') + K.t(130, 104, '10', 's', 'end') + K.t(210, 104, '10', 's', 'start') +
      (v.a ? K.l(170, 160, 170, C[1], 'lg gr') + K.r(170, 148, 12, 12, 'fn', 0) + K.t(134, 178, '6', 's tm') + K.t(206, 178, '6', 's tm') : K.t(170, 178, '12', 's tm')) +
      (v.hh ? K.t(178, 120, v.hh, 's tg', 'start') : '') + K.t(296, 40, v.t || '', 'ta', 'end');
  };
  // Dos fotos: la de 2 × 3 y otra de w × h (u = 20), con una cara adentro.
  const foto = (v, K) => {
    const u = 20, cara = (x, y, w, h) => `<ellipse class="xf fg" cx="${K.n(x + w / 2)}" cy="${K.n(y + h * 0.45)}" rx="${K.n(w * 0.28)}" ry="${K.n(h * 0.28)}"/>`;
    const fw = v.w * u, fh = v.h * u;
    return K.r(30, 190 - 3 * u, 2 * u, 3 * u, 'fc', 2) + cara(30, 190 - 3 * u, 2 * u, 3 * u) + K.t(50, 204, '2 × 3', 's tm') +
      K.r(120, 190 - fh, fw, fh, 'fc', 2) + cara(120, 190 - fh, fw, fh) + K.t(120 + fw / 2, 204, `${String(Math.round(v.w * 10) / 10)} × ${String(Math.round(v.h * 10) / 10)}`, 's tm') + K.t(320, 24, v.t || '', 'ta', 'end');
  };
  // Triángulo con una paralela a la base que corta un tercio desde la punta.
  const encaje = (v, K) => {
    const A = [170, 20], B = [50, 170], C = [290, 170], D = [A[0] + (B[0] - A[0]) / 3, A[1] + 50], E = [A[0] + (C[0] - A[0]) / 3, A[1] + 50];
    return K.p([A, B, C], 'fn') + K.f(v.p, K.p([A, D, E], 'fa')) + K.l(D[0], D[1], E[0], E[1], 'lg gr') +
      (v.l ? K.t(D[0] - 10, (A[1] + D[1]) / 2 + 6, '4', 's tg', 'end') + K.t((D[0] + B[0]) / 2 - 10, (D[1] + B[1]) / 2, v.l > 1 ? '8' : '', 's tf', 'end') + K.t(72, 110, v.l > 1 ? '' : '12', 's tm', 'end') : '') +
      K.t(170, 188, '15', 's tm') + (v.b ? K.t(170, D[1] - 6, v.b, 's tg') : '') + K.t(330, 30, v.t || '', 'ta', 'end');
  };
  // Rampa: sube e y avanza 4e (u = 28).
  const rampa = (v, K) => {
    const u = 28, x0 = 50, y0 = 160, b = 4 * v.e * u, h = v.e * u;
    return K.p([[x0, y0], [x0 + b, y0], [x0 + b, y0 - h]], 'fa') + K.r(x0 + b - 10, y0 - 10, 10, 10, 'fn', 0) + K.ang([x0, y0], [x0 + b, y0], [x0 + b, y0 - h], 34, '', 'fg') +
      K.t(x0 + b / 2, y0 + 18, `avanza ${Math.round(4 * v.e)}`, 's tm') + K.t(x0 + b + 6, y0 - h / 2 + 4, `sube ${Math.round(v.e)}`, 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
  };
  // Notables: m = 0 equilátero de lado 2, 1 partido en dos (30°-60°-90°), 2 cuadrado con su diagonal (45°).
  const notables = (v, K) => {
    const m = Math.round(v.m);
    if (m === 2) return K.r(120, 50, 100, 100, 'fn', 0) + K.l(120, 150, 220, 50, 'la gr') + K.ang([120, 150], [220, 150], [220, 50], 30, '45°', 'fg') + K.t(170, 168, '1', 's tm') + K.t(230, 104, '1', 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
    const A = [110, 170], B = [230, 170], C = [170, 170 - 103.92];
    let h = K.p([A, B, C], m ? "fn" : "fa") + K.t(132, 112, '2', 's', 'end') + K.t(208, 112, '2', 's', 'start');
    if (m === 1) h += K.p([C, [170, 170], B], 'fa') + K.l(170, 170, C[0], C[1], 'lg gr') + K.t(200, 186, '1', 's tg') + K.t(164, 128, '√3', 's tg', 'end') + K.ang(C, [170, 170], B, 22, '30°', 'fg');
    else h += K.t(170, 186, '2', 's tm');
    return h + K.t(170, 30, v.t || '', 'ta');
  };

  xpAmplia('icf-ma-forma-1', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es un ángulo',
        xpMira('dibujo', 'Un **ángulo** es cuánto se abre un rayo respecto a otro. Se mide en **grados**, y la vuelta completa tiene 360.', { dib: angulo, v: { g: 0, n: 0, t: '' }, alto: 196 }, [
          ['En la lección de círculos viste que un sector es una fracción de la vuelta de 360°.', {}],
          ['Un ángulo es la abertura entre dos rayos que salen del mismo punto: el vértice.', { g: 50, t: 'vértice' }],
          ['Media vuelta forma una recta y mide 180°.', { g: 180, n: 1, t: '' }],
          ['Un cuarto de vuelta mide 90°: el ángulo recto, como la esquina de un cuaderno.', { g: 90, n: 1 }],
          ['Un ángulo de menos de 90° se llama agudo.', { g: 40, n: 1 }],
          ['Uno de más de 90° y menos de 180° se llama obtuso.', { g: 130, n: 1 }],
        ], 'Vuelta 360°, recta 180°, recto 90°; menos de 90° agudo, más, obtuso.'),
        xpHaz('dibujo', 'Abre el ángulo hasta **135°**: un recto y medio recto más.', { dib: angulo, v: { g: 30, n: 1 }, metas: { g: 135 }, alto: 240, manijas: [{ k: 'g', min: 0, max: 180, paso: 15, et: 'grados' }],
          lee: v => `$${v.g}^\\circ$`, dice: () => 'Medio recto son 45°.' }, '$90^\\circ + 45^\\circ = 135^\\circ$: un ángulo obtuso.')],
    ],
    despues: [
      ['Más difícil: ángulos entre paralelas',
        xpMira('dibujo', 'Cuando una recta corta dos **paralelas** aparecen ocho ángulos. Parecen muchos, pero solo hay **dos** medidas.', { dib: paralelas, v: { k: 0, t: '' }, alto: 190 }, [
          ['Dos rectas paralelas nunca se cruzan, como los rieles de un tren.', {}],
          ['Una tercera recta las corta y forma cuatro ángulos en cada cruce: ocho en total.', { t: 'ocho ángulos' }],
          ['Este ángulo mide 65°.', { k: 1, t: '65°' }],
          ['Los dos cruces son copias: abajo, en la misma posición, también mide 65°.', { k: 2, t: 'copia' }],
          ['El de enfrente, opuesto por el vértice, es igual: otro 65° en cada cruce.', { k: 3, t: 'opuestos' }],
          ['Los vecinos sobre una recta suman 180°: los que faltan miden 115°.', { k: 4, t: '65° y 115°' }, '$180 - 65 = 115$'],
        ], 'Entre paralelas solo hay dos medidas, y entre las dos suman 180°.'),
        xpHaz('fichas', 'Una recta corta dos paralelas y uno de los ángulos mide 70°. Pon las dos medidas que aparecen en los ocho ángulos.', { slots: fila('iguales a él', 'los otros'), fichas: ['70°', '110°', '20°', '90°', '140°'], meta: ['70°', '110°'], alto: 96, pista: 'Los vecinos sobre una recta completan media vuelta.' }, 'Cuatro miden 70° y cuatro, $180 - 70 = 110^\\circ$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pablo tiene palitos de 4 cm, 6 cm y 11 cm y dice que con ellos arma un triángulo. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 4 + 6 + 11 = 21, que es un número grande.'], ['Sí, porque 11 − 6 = 5 y 4 es menor que 5.'], ['No, porque 4 + 6 = 10, que no alcanza a 11.'], ['No, porque los tres lados deben ser iguales.']] }, [
        ['Prueba clave: los dos lados cortos juntos deben pasar al largo.', {}],
        ['4 + 6 = 10, menos que 11: los cortos no alcanzan. Es No.', {}, '$4 + 6 = 10 < 11$'],
        ['A suma los tres: ese número no decide nada.', { luz: [0], nota: { 0: 'no decide' } }],
        ['B hace una resta cierta, pero que 4 sea menor que 5 dice justo que no cierra.', { luz: [1], nota: { 1: 'concluye mal' } }],
        ['D exige lados iguales: eso es solo el triángulo equilátero.', { luz: [3], nota: { 3: 'falso' } }],
        ['C compara los cortos con el largo. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Haz la prueba con los dos lados cortos antes de leer los porqués.'),
      xpHaz('hoja', 'Un triángulo tiene ángulos de 50° y 75°. Marta dice que el tercero es obtuso. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 50 + 75 = 125, que pasa de 90.'], ['No, porque el tercero mide 55°, menos de 90.'], ['Sí, porque todo triángulo tiene un ángulo obtuso.'], ['No, porque el tercero mide 125°.']], pista: 'Halla primero el tercer ángulo: los tres suman 180°.' }, '$180 - 125 = 55^\\circ$: es agudo.')],
    cierre: 'Vuelta 360°, recta 180°; entre paralelas, dos medidas; y los lados cortos deben pasar al largo.',
  });

  xpAmplia('icf-ma-forma-2', {
    conecta: 'icf-ma-forma-1',
    desde: [
      ['Desde cero: el cuadrado y la raíz',
        xpMira('dibujo', 'Para Pitágoras hacen falta dos operaciones: **elevar al cuadrado** y su contraria, **sacar la raíz cuadrada**.', { dib: cuadro, v: { k: 1, t: '' }, alto: 170 }, [
          ['En la lección de ángulos viste que un ángulo recto mide 90°, como una esquina.', {}],
          ['Elevar al cuadrado es multiplicar un número por sí mismo: 3² es 3 por 3.', { k: 3, t: '3² = 3 · 3' }],
          ['Se llama así porque es el área de un cuadrado de ese lado: 9 baldosas.', { t: '3² = 9' }],
          ['Un cuadrado de lado 5 tiene 25 baldosas: 5² = 25.', { k: 5, t: '5² = 25' }],
          ['La raíz cuadrada va al revés: un cuadrado de 25 baldosas tiene lado 5.', { t: '√25 = 5' }],
          ['Con números grandes es igual: la raíz de 144 es 12, porque 12 por 12 da 144.', {}, '$\\sqrt{144} = 12$'],
        ], 'Cuadrado: el número por sí mismo. Raíz: el lado del cuadrado que da ese número.'),
        xpHaz('fichas', 'Pon el valor de $7^2$ y de $\\sqrt{81}$.', { slots: fila('7²', '√81'), fichas: ['49', '9', '14', '40.5', '3'], meta: ['49', '9'], alto: 96, pista: 'Al cuadrado no es por 2. La raíz busca el número que, por sí mismo, da 81.' }, '$7 \\cdot 7 = 49$ y $9 \\cdot 9 = 81$.')],
      ['Desde cero: los nombres del triángulo rectángulo',
        xpMira('dibujo', 'Pitágoras solo vale en el **triángulo rectángulo**, y usa los nombres de sus lados.', { dib: rectangulo, v: { c: 0, h: 0, t: '' }, alto: 186 }, [
          ['Un triángulo rectángulo tiene un ángulo recto, marcado con un cuadradito.', { t: 'ángulo recto' }],
          ['Los dos lados que forman el ángulo recto se llaman catetos.', { c: 1, t: 'catetos' }],
          ['El lado de enfrente del ángulo recto se llama hipotenusa.', { h: 1, t: 'hipotenusa' }],
          ['La hipotenusa es siempre el lado más largo.', { t: 'la más larga' }],
          ['Si el triángulo no tiene ángulo recto, Pitágoras no sirve.', { t: '' }],
        ], 'Catetos: los del ángulo recto. Hipotenusa: la de enfrente, la más larga.'),
        xpHaz('hoja', 'Un triángulo rectángulo tiene lados de 9, 12 y 15. Subraya la **hipotenusa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['9'], ['12'], ['15']], pista: 'La hipotenusa está enfrente del ángulo recto. ¿Cómo es comparada con los otros?' }, 'La hipotenusa es la más larga: 15.')],
    ],
    despues: [
      ['Más difícil: Pitágoras escondido',
        xpMira('dibujo', 'Muchas veces el triángulo rectángulo **no está a la vista**: hay que trazarlo, por ejemplo con una altura.', { dib: techo, v: { a: 0, hh: '', t: '' }, alto: 196 }, [
          ['Un techo es un triángulo con dos lados de 10 m y una base de 12 m. ¿Qué tan alto es?', {}],
          ['La altura baja derecho desde la punta y parte la base en dos: 6 y 6.', { a: 1 }],
          ['Aparecen dos triángulos rectángulos, cada uno con hipotenusa 10 y cateto 6.', { a: 1, t: '10 y 6' }],
          ['La altura es el otro cateto: 100 menos 36 da 64, y la raíz es 8.', { a: 1, hh: '8', t: 'altura 8' }, '$\\sqrt{100 - 36} = 8$'],
          ['Con la altura sale el área del techo: 12 por 8 entre 2, son 48 m².', { a: 1, hh: '8', t: 'área 48' }, '$\\tfrac{12 \\cdot 8}{2} = 48$'],
        ], 'Traza la altura o la diagonal: ahí aparece el triángulo rectángulo.'),
        xpHaz('fichas', 'Un triángulo tiene dos lados de 17 y una base de 16. Pon la mitad de la base y la altura.', { slots: fila('mitad de la base', 'altura'), fichas: ['8', '15', '16', '9', '25'], meta: ['8', '15'], alto: 96, pista: 'La altura parte la base en dos. Después, hipotenusa 17 y un cateto conocido.' }, '$\\sqrt{289 - 64} = \\sqrt{225} = 15$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tabla de 25 dm se apoya en un muro, con el pie a 7 dm. Juan halla la altura: 1) 25² + 7² = 674; 2) √674 ≈ 26; 3) llega a 26 dm. ¿Dónde está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: la tabla es la hipotenusa, así que se resta: 625 − 49 = 576.'], ['En el paso 2: la raíz de 674 no se acerca a 26.'], ['En el paso 3: debió dar la respuesta en metros.'], ['No hay error.']] }, [
        ['Antes de los pasos: ¿puede la altura ser mayor que la tabla misma?', {}],
        ['No: la tabla es la hipotenusa, el lado más largo. 26 dm no puede ser.', { luz: [3], nota: { 3: 'no cuadra' } }],
        ['B revisa la raíz, pero la de 674 sí es casi 26: esa cuenta está bien.', { luz: [1], nota: { 1: 'cuenta bien' } }],
        ['C cambia la unidad, y eso no arregla el error.', { luz: [2], nota: { 2: 'no arregla' } }],
        ['El error está en el paso 1: para un cateto se resta. Da 24 dm.', { luz: [0], nota: { 0: 'correcta' } }, '$\\sqrt{625 - 49} = \\sqrt{576} = 24$'],
      ], 'Antes de seguir los pasos, revisa que la hipotenusa quede como el lado más largo.'),
      xpHaz('hoja', 'Una pantalla mide 24 de ancho y 10 de alto. Ana halla la diagonal: 1) 24 + 10 = 34; 2) 34² = 1 156; 3) la diagonal es 34. ¿Dónde está el error?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['En el paso 1: se suman los cuadrados, 576 + 100 = 676, y la diagonal es 26.'], ['En el paso 2: 34² no es 1 156.'], ['En el paso 3: la diagonal es 1 156.'], ['No hay error.']], pista: 'Recuerda qué se suma en Pitágoras: ¿los lados o sus cuadrados?' }, '$\\sqrt{576 + 100} = \\sqrt{676} = 26$.')],
    cierre: 'Busca el ángulo recto: hipotenusa al cuadrado es la suma; un cateto, la resta.',
  });

  xpAmplia('icf-ma-forma-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: misma forma, otro tamaño',
        xpMira('dibujo', 'Dos figuras son **semejantes** si tienen la misma forma, aunque una sea más grande. Piensa en ampliar una foto.', { dib: foto, v: { w: 2, h: 3, t: '' }, alto: 214 }, [
          ['En la lección de escalas viste que una escala multiplica todas las medidas por el mismo número.', {}],
          ['Dos figuras son semejantes si tienen la misma forma, aunque cambie el tamaño.', { t: 'copia igual' }],
          ['Esta foto mide 2 por 3. Ampliada al doble mide 4 por 6: misma forma.', { w: 4, h: 6, t: 'por 2' }],
          ['Si solo estiras el ancho, 4 por 3, la cara se deforma: no es semejante.', { w: 4, h: 3, t: 'deformada' }],
          ['El número por el que se multiplica se llama factor, o razón de semejanza.', { w: 4, h: 6, t: 'factor 2' }],
          ['En las semejantes los ángulos no cambian, y todos los lados crecen por el mismo factor.', {}],
        ], 'Semejantes: misma forma, mismos ángulos, todos los lados por el mismo factor.'),
        xpHaz('dibujo', 'Amplía la foto de 2 por 3 sin deformarla: el ancho ya es **5**. Lleva el alto hasta donde le toca.', { dib: foto, v: { w: 5, h: 4 }, metas: { h: 7.5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, et: 'alto' }],
          lee: v => `$5 \\div 2 = 2.5 \\quad ${v.h} \\div 3 = ${Math.round(v.h / 3 * 100) / 100}$`, dice: () => 'Los dos lados deben crecer por el mismo factor.' }, 'Factor 2.5: el alto es $3 \\cdot 2.5 = 7.5$.')],
    ],
    despues: [
      ['Más difícil: el triángulo dentro del triángulo',
        xpMira('dibujo', 'Una paralela a la base corta un triángulo y deja otro pequeño arriba. Son semejantes, pero hay una **trampa**.', { dib: encaje, v: { p: 0, l: 0, b: '', t: '' }, alto: 200 }, [
          ['Una recta paralela a la base corta el triángulo y deja otro pequeño arriba.', {}],
          ['El pequeño y el grande son semejantes: tienen los mismos ángulos.', { p: 1 }],
          ['El lado del grande mide 12 y el del pequeño, 4: el factor es un tercio.', { p: 1, l: 1, t: '4 de 12' }],
          ['La base grande mide 15, así que la pequeña mide 15 entre 3: 5.', { p: 1, l: 1, b: '5', t: 'base 5' }, '$15 \\cdot \\tfrac{4}{12} = 5$'],
          ['Trampa: comparar con el trozo de abajo, que mide 8. Eso da 7.5 y está mal.', { p: 1, l: 2, b: '¿7.5?', t: 'trampa' }],
          ['Se compara lado completo con lado completo, siempre desde el vértice.', { p: 1, l: 1, b: '5', t: '' }],
        ], 'Compara el lado completo del pequeño con el lado completo del grande.'),
        xpHaz('fichas', 'Un lado de un triángulo mide 20 y una paralela a la base lo corta a 5 de la punta. La base mide 16. Pon el factor y la base del triángulo pequeño.', { slots: fila('factor', 'base pequeña'), fichas: ['1/4', '4', '1/3', '5.3', '12'], meta: ['1/4', '4'], alto: 96, pista: 'Compara 5 con el lado completo, no con el trozo que queda abajo.' }, '$\\tfrac{5}{20} = \\tfrac14$ y $16 \\cdot \\tfrac14 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos terrenos tienen la misma forma y el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 m², porque el lado es el triple.'], ['360 m², porque el área crece por 3².'], ['43 m², porque 40 + 3.'], ['1 080 m², porque 40 · 27.']] }, [
        ['Piden un área: el factor de los lados no sirve tal cual.', {}],
        ['Si los lados se triplican, el área crece por 3 por 3: nueve veces.', {}, '$3^2 = 9$'],
        ['A usa el factor de los lados: multiplica solo una vez.', { luz: [0], nota: { 0: 'k, no k²' } }],
        ['C suma el factor, y en semejanza se multiplica.', { luz: [2], nota: { 2: 'suma' } }],
        ['D usa 3 al cubo: eso sería un volumen, no un área.', { luz: [3], nota: { 3: 'volumen' } }],
        ['B: 40 por 9, 360 m². Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$40 \\cdot 9 = 360$'],
      ], 'Largo por k, área por k², volumen por k³.'),
      xpHaz('hoja', 'Dos tanques tienen la misma forma y el grande mide el doble de alto. El pequeño guarda 50 litros. Subraya lo que guarda el grande.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['100 litros'], ['200 litros'], ['400 litros'], ['52 litros']], pista: 'Litros son volumen. ¿Cuántas veces se multiplica el factor 2 en un volumen?' }, 'El volumen crece por $2^3 = 8$: $50 \\cdot 8 = 400$.')],
    cierre: 'Misma forma, mismo factor: lados por k, área por k², volumen por k³, lado completo con lado completo.',
  });

  xpAmplia('icf-ma-forma-4', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: dividir dos lados',
        xpMira('dibujo', 'La trigonometría empieza con algo sencillo: **dividir** dos lados de un triángulo rectángulo. Piensa en una **rampa**.', { dib: rampa, v: { e: 1, t: '' }, alto: 186 }, [
          ['En la lección de semejanza viste que al agrandar un triángulo, todos sus lados crecen igual.', {}],
          ['Piensa en una rampa que sube 1 metro por cada 4 que avanza.', { t: '1 de 4' }],
          ['Una rampa más larga pero igual de inclinada sube 2 por cada 8.', { e: 2, t: '2 de 8' }],
          ['Al dividir lo que sube entre lo que avanza, da lo mismo en las dos: 0.25.', { t: '0.25' }, '$\\tfrac14 = \\tfrac28 = 0.25$'],
          ['Esa división no depende del tamaño: depende solo de la inclinación, del ángulo.', {}],
          ['Dividir lados de un triángulo rectángulo es justo lo que hace la trigonometría.', {}],
        ], 'Si el ángulo no cambia, la división entre dos lados tampoco cambia.'),
        xpHaz('fichas', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m. Pon la división de la primera y lo que sube la segunda.', { slots: fila('sube ÷ avanza', 'sube la otra'), fichas: ['0.25', '5', '4', '0.15', '8'], meta: ['0.25', '5'], alto: 96, pista: 'Igual de inclinada quiere decir la misma división.' }, '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$.')],
    ],
    despues: [
      ['Más difícil: los ángulos notables',
        xpMira('dibujo', 'Los ángulos de **30°**, **45°** y **60°** salen tanto que conviene saber sus razones. Se sacan de figuras conocidas.', { dib: notables, v: { m: 0, t: '' }, alto: 196 }, [
          ['Hay ángulos que salen tanto que conviene saber sus razones de memoria.', { t: 'equilátero de lado 2' }],
          ['Parte el triángulo equilátero por la mitad: queda uno de 30°, 60° y 90°.', { m: 1, t: '30°, 60° y 90°' }],
          ['El lado frente a 30° mide 1, la mitad de la hipotenusa: sen 30° = 1/2.', { m: 1, t: 'sen 30° = 1/2' }],
          ['La altura mide raíz de 3, por Pitágoras: 4 menos 1 es 3.', { m: 1, t: 'altura √3' }, '$\\sqrt{2^2 - 1^2} = \\sqrt3$'],
          ['Ahora parte un cuadrado por su diagonal: quedan dos ángulos de 45°.', { m: 2, t: 'medio cuadrado' }],
          ['Los dos catetos son iguales, así que tan 45° = 1.', { m: 2, t: 'tan 45° = 1' }],
        ], 'Medio equilátero: sen 30° = 1/2. Medio cuadrado: tan 45° = 1.'),
        xpHaz('fichas', 'Un triángulo de 30°, 60° y 90° tiene hipotenusa 10. Pon el cateto opuesto a 30° y el seno de 30° en decimal.', { slots: fila('opuesto a 30°', 'sen 30°'), fichas: ['5', '0.5', '10', '0.3', '8.66'], meta: ['5', '0.5'], alto: 96, pista: 'Frente a 30° está la mitad de la hipotenusa.' }, 'La mitad de 10 es 5, y $\\tfrac{5}{10} = 0.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A 30 m de un árbol, su punta se ve con un ángulo de 35° sobre el suelo. ¿Cuál expresión da la altura h del árbol?', { letras: ['A', 'B', 'C', 'D'], paras: [['h = 30 · tan 35°'], ['h = 30 · sen 35°'], ['h = 30 ÷ tan 35°'], ['h = tan 35° ÷ 30']] }, [
        ['Ubica lo que tienes desde el ángulo: los 30 m son el cateto adyacente.', {}],
        ['Lo que buscas, la altura, está enfrente del ángulo: es el opuesto.', {}],
        ['La razón que une opuesto y adyacente es la tangente.', {}, '$\\tan 35^\\circ = \\tfrac{h}{30}$'],
        ['B usa el seno, que necesita la hipotenusa, y no la tienes.', { luz: [1], nota: { 1: 'sin hipotenusa' } }],
        ['C y D despejan mal: si h entre 30 da la tangente, h queda multiplicando.', { luz: [2, 3], nota: { 2: 'despeje', 3: 'despeje' } }],
        ['A multiplica 30 por la tangente. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Nombra los lados desde el ángulo y escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('hoja', 'Una cuerda de 50 m va de la punta de una antena al suelo y forma 60° con el suelo. Subraya la expresión de la altura h de la antena.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['h = 50 · tan 60°'], ['h = 50 · cos 60°'], ['h = 50 · sen 60°'], ['h = 50 ÷ sen 60°']], pista: 'La cuerda es la hipotenusa. ¿La altura está enfrente del ángulo o junto a él?' }, 'Opuesto entre hipotenusa es el seno: $h = 50 \\cdot \\operatorname{sen} 60^\\circ$.')],
    cierre: 'Dividir lados da razones que solo dependen del ángulo; nombra desde θ y escoge la que une lo que tienes.',
  });
}
;
//#archivo js/explora-icf-ma-7.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza: a y c cajas x, b y d pesas a cada lado.
  const bal = (v, K) => { const cajas = (x, n, m) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + (i % 4) * 26, 92 - Math.floor(i / 4) * 26, 24, 24, 'fa', 3) + K.t(x + 12 + (i % 4) * 26, 108 - Math.floor(i / 4) * 26, 'x', 's')).join('') + (m > 0.5 ? K.t(x + 50, 136, `+ ${Math.round(m)}`, 'b tg') : ''); return K.l(30, 118, 310, 118, 'gr') + K.l(170, 118, 170, 160, 'lm') + K.l(140, 162, 200, 162, 'lm') + cajas(36, v.a, v.b) + cajas(196, v.c, v.d) + K.t(170, 30, v.t || '', 'ta'); };
  // Rectángulo (x + a)(x + b).
  const rec = (v, K) => { const x = 90, y = 30, u = 80; return K.r(x, y, u, u, 'fa', 0) + K.f(v.p, K.r(x + u, y, 60, u, 'fg', 0) + K.r(x, y + u, u, 40, 'fg', 0)) + K.f(v.q, K.r(x + u, y + u, 60, 40, 'ff', 0)) + K.t(x + u / 2, y - 8, 'x', 's tm') + K.t(x + u + 30, y - 8, '5', 's tm') + K.t(x - 8, y + u / 2, 'x', 's tm', 'end') + K.t(x - 8, y + u + 24, '2', 's tm', 'end') + K.t(x + u / 2, y + u / 2 + 5, 'x²', 'b') + K.f(v.p, K.t(x + u + 30, y + u / 2 + 5, '5x') + K.t(x + u / 2, y + u + 25, '2x')) + K.f(v.q, K.t(x + u + 30, y + u + 25, '10')) + K.t(170, 178, v.t || '', 'ta'); };
  // Recta numérica con un rayo desde b hacia d; lleno si e.
  const ray = (v, K) => { const X = n => 170 + n * 24; let s = K.l(20, 70, 320, 70, 'lm'); for (let i = -6; i <= 6; i++) s += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, i, 's tm'); return s + (v.d > 0 ? K.r(X(v.b), 62, 320 - X(v.b), 16, 'fa', 0) : K.r(20, 62, X(v.b) - 20, 16, 'fa', 0)) + K.c(X(v.b), 70, 8, v.e > 0.5 ? 'fG' : 'fn') + K.t(170, 34, v.t || '', 'ta'); };
  // Recibos: filas de cuadros y círculos con total.
  const rbo = (v, K) => [[3, v.p, v.s], [3, v.q, v.r]].map(([a, b, t], k) => { const y = 34 + k * 56; return Array.from({ length: a }, (_, i) => K.r(30 + i * 32, y, 26, 26, 'fa', 3)).join('') + Array.from({ length: Math.round(b) }, (_, i) => K.c(142 + i * 30, y + 13, 12, 'fg')).join('') + K.t(316, y + 18, Math.round(t), 'b', 'end'); }).join('') + K.t(170, 168, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres edades como barras a escala (x = 10): al juntarlas sale 4x + 12 = 52.
  const tresEdades = (v, K) => {
    const x = v.r > 0.5 ? '10' : 'x';
    const caja = (px, y) => K.r(px, y, 42, 28, 'fa', 4) + K.t(px + 21, y + 20, x, 'b'), cuatro = (px, y) => K.r(px, y, 16, 28, 'fg', 3) + K.t(px + 8, y + 19, '4', 's');
    let h = K.f(v.a, K.t(60, 37, 'Ana', 's tm', 'end') + caja(70, 18) + K.t(214, 38, 'x', 'ta', 'start'));
    h += K.f(v.b, K.t(60, 75, 'Beto', 's tm', 'end') + caja(70, 56) + cuatro(114, 56) + K.t(214, 76, 'x + 4', 'ta', 'start'));
    h += K.f(v.c, K.t(60, 113, 'Caro', 's tm', 'end') + caja(70, 94) + cuatro(114, 94) + caja(132, 94) + cuatro(176, 94) + K.t(214, 114, '2(x + 4)', 'ta', 'start'));
    let junto = K.t(185, 150, '4x + 12 = 52', 'b');
    for (let i = 0; i < 4; i++) junto += caja(70 + 44 * i, 160);
    for (let i = 0; i < 3; i++) junto += cuatro(247 + 18 * i, 160);
    return h + K.f(v.g, junto) + K.f(v.r, K.cota(70, 196, 244, 196, '40 ÷ 4 = 10', 'ta') + K.cota(247, 196, 299, 196, '12', 'tg'));
  };
  // El menor y el mayor como barras: se aparta el 9, se reparte, se devuelve y se comprueba.
  const comprueba = (v, K) => {
    const aparte = 60 * v.q * (1 - v.r), menor = v.q > 0.5 ? '14' : 'x';
    let h = K.t(170, 22, 'x + x + 9 = 37', v.t > 0.5 ? 'b tf' : 'b');
    h += K.f(v.a, K.t(52, 59, 'menor', 's tm', 'end') + K.t(52, 95, 'mayor', 's tm', 'end') + K.r(60, 40, 84, 28, 'fa', 4) + K.t(102, 59, menor) +
      K.r(60, 76, 84, 28, 'fa', 4) + K.t(102, 95, menor) + K.r(144 + aparte, 76, 54, 28, 'fg', 4) + K.t(171 + aparte, 95, '9'));
    h += K.f(v.q * (1 - v.r), K.t(264, 59, '28 ÷ 2 = 14', 's ta')) + K.f(v.r, K.cota(60, 112, 198, 112, '23', 'tg'));
    h += K.f(v.s, K.r(60, 146, 84, 28, 'fa', 4) + K.t(102, 165, '14') + K.r(144, 146, 138, 28, 'fg', 4) + K.t(213, 165, '23') + K.t(290, 165, '37 ✓', 'to', 'start'));
    return h + K.f(v.t, VV.flecha(308, 142, 244, 22, 'lf', { fluye: true }) + K.t(170, 200, 'si no cuadra, revisa la ecuación', 's tf'));
  };
  // Juntar lo semejante con fichas de álgebra: lo que se resta se empareja con una ficha igual y se apaga.
  const semejantes = (v, K) => {
    const anillo = (x, y, w, h) => K.f(v.c, K.r(x, y, w, h, 'fn d', 8)), apaga = (on, s) => K.f(1 - 0.8 * on, s);
    let h = K.t(170, 22, '3x² + 5x + 7 − 3x − 3', 'b'), f = '';
    for (let i = 0; i < 3; i++) f += K.r(20 + 36 * i, 42, 30, 30, 'fa', 3) + K.t(35 + 36 * i, 62, 'x²', 's');
    for (let i = 0; i < 5; i++) f += i < 3 ? apaga(v.c, K.r(148 + 16 * i, 42, 9, 30, 'fg', 2) + K.r(148 + 16 * i, 84, 9, 30, 'ff', 2)) : K.r(148 + 16 * i, 42, 9, 30, 'fg', 2);
    for (let i = 0; i < 4; i++) f += K.r(256 + 17 * i, 42, 12, 12, 'fg', 2);
    for (let j = 0; j < 3; j++) f += apaga(v.d, K.r(256 + 17 * j, 60, 12, 12, 'fg', 2) + K.r(256 + 17 * j, 92, 12, 12, 'ff', 2));
    h = K.f(v.a, h + f + K.t(172, 134, '−3x', 's tf') + K.t(279, 134, '−3', 's tf'));
    for (let i = 0; i < 3; i++) h += anillo(144.5 + 16 * i, 38, 16, 80);
    for (let j = 0; j < 3; j++) h += K.f(v.d, K.r(253.5 + 17 * j, 56, 17, 52, 'fn d', 8));
    h += K.f(v.b * (1 - v.c), K.pl([[14, 36], [128, 36], [128, 78], [14, 78], [14, 36]], 'la gr'));
    h += K.f(v.b, K.t(71, 164, '3x²', 'b ta')) + K.f(v.c, K.t(180, 164, '2x', 'b tg')) + K.f(v.d, K.t(279, 164, '4', 'b tf'));
    return h + K.f(v.e, K.t(135, 62, '≠', 'b tf') + K.t(170, 196, '3x² + 2x + 4', 'b'));
  };
  // Factor común: 10 barras y 15 unidades se acomodan en 5 filas iguales.
  const factorComun = (v, K) => {
    let f = '';
    for (let r = 0; r < 5; r++) {
      const y = 48 + 20 * r;
      for (let j = 0; j < 2; j++) f += K.r(20 + 54 * j + 50 * v.k, y, 50, 16, 'fa', 3) + K.t(45 + 54 * j + 50 * v.k, y + 12, 'x', 's');
      for (let j = 0; j < 3; j++) f += K.r(232 + 18 * j - 50 * v.k, y, 14, 16, 'fg', 2) + K.t(239 + 18 * j - 50 * v.k, y + 12, '1', 's');
    }
    let h = K.f(v.a, f + K.t(72 + 50 * v.k, 168, '10x', 'ta') + K.t(257 - 50 * v.k, 168, '15', 'tg'));
    h += K.f(lim(v.k * 5 - 4), K.l(62, 48, 62, 144, 'lf gr') + K.t(52, 102, '5', 'b tf', 'end'));
    h += K.f(v.c, K.l(72, 39, 172, 39, 'la gr') + K.t(122, 29, '2x', 'b ta')) + K.f(v.d, K.l(183, 39, 231, 39, 'lg gr') + K.t(207, 29, '3', 'b tg'));
    return h + K.f(v.f, K.pl([[66, 44], [236, 44], [236, 148], [66, 148], [66, 44]], 'lf') + K.t(170, 198, '= 5(2x + 3)', 'b'));
  };
  // Doce animales: primero todos gallinas; cada cambio por una vaca suma dos patas.
  const granja = (v, K) => {
    const vacas = Math.round(v.c), patas = Math.round(24 * v.g + 2 * v.c);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = 45 + 50 * (i % 6), y = 38 + 62 * Math.floor(i / 6), vaca = v.c > i + 0.5;
      let a = vaca ? `<ellipse class="xf fg" cx="${x}" cy="${y}" rx="18" ry="12"/>` + K.l(x + 10, y - 10, x + 7, y - 18, 'lg') + K.l(x + 16, y - 7, x + 20, y - 15, 'lg')
        : v.g > 0.5 ? K.c(x - 2, y, 11, 'fa') + K.c(x + 9, y - 10, 5, 'fa') + K.l(x + 14, y - 10, x + 19, y - 8, 'la')
          : K.c(x, y, 12, 'fc') + K.t(x, y + 5, '?', 'tm');
      a += K.f(v.g, (vaca ? [-12, -5, 5, 12] : [-6, 3]).map(o => K.l(x + o, y + 12, x + o, y + 23, vaca ? 'lg' : 'la')).join(''));
      h += K.f(v.a, a);
    }
    h += K.f(v.a, VV.barra(34, 158, 272, 14, patas / 34, 'fa', `patas contadas: ${patas}`, 'meta: 34'));
    return h + K.f(v.f, patas < 34 ? K.t(266, 193, `faltan ${34 - patas}`, 'tf') : K.t(170, 193, `${vacas} vacas y ${12 - vacas} gallinas ✓`, 'to'));
  };
  // Suma 36 y diferencia 6: se quita la ventaja, se reparte, se devuelve; en el plano es un cruce.
  const sumaDif = (v, K) => {
    const aparte = 40 * v.q * (1 - v.m), t = v.r > 0.5 ? '15' : '?';
    let h = K.f(v.a, K.t(62, 40, 'menor', 's tm', 'end') + K.t(62, 74, 'mayor', 's tm', 'end') + K.r(70, 22, 120, 26, 'fa', 4) + K.t(130, 40, t) +
      K.r(70, 56, 120, 26, 'fa', 4) + K.t(130, 74, t) + K.f(1 - 0.55 * v.q * (1 - v.m), K.r(190 + aparte, 56, 48, 26, 'fg', 4) + K.t(214 + aparte, 74, '6')) +
      K.t(298, 40, v.m > 0.5 ? 'suman 36' : v.q > 0.5 ? 'quedan 30' : 'suman 36', 's'));
    h += K.f(v.m, K.cota(70, 92, 238, 92, '21', 'tg'));
    const E = VV.ejes(70, 232, 200, 100, { xmax: 36, ymax: 36, xp: 12, yp: 12 }), P = (x, y) => [E.px(x), E.py(y)];
    return h + K.f(v.p, E.h + K.l(...P(0, 36), ...P(36, 0), 'lg gr') + K.l(...P(0, 6), ...P(30, 36), 'lf gr') + K.t(212, 195, 'suman 36', 's tg', 'start') +
      K.t(244, 143, 'se llevan 6', 's tf', 'start') + VV.punto(...P(15, 21), 'fA', 5) + K.t(136, 178, '(15, 21)', 's ta', 'end') + K.t(278, 236, 'menor', 's tm', 'start') + K.t(76, 128, 'mayor', 's tm', 'start'));
  };
  // Los puntos 3 y 5 en la recta: sumar y doblar conservan el orden; por −1 lo voltean.
  const volteo = (v, K) => {
    const X = n => 170 + 15 * n, num = n => String(Math.round(n)).replace('-', '−');
    let h = K.l(14, 92, 326, 92, 'lm');
    for (let i = -10; i <= 10; i++) h += K.l(X(i), i % 2 ? 89 : 86, X(i), i % 2 ? 95 : 98, 'lm') + (i % 2 ? '' : K.t(X(i), 116, num(i), 's tm'));
    h += K.f(v.q ? 1 : v.g, K.c(X(3), 92, 5, 'fc') + K.c(X(5), 92, 5, 'fc'));   // de dónde parte cada operación: 3 y 5
    h += K.c(X(v.a), 92, 7, 'fa') + K.c(X(v.b), 92, 7, 'fg') + K.t(X(v.b), 54, num(v.b), 'b tg') + K.t(X(v.a), 76, num(v.a), 'b ta');
    return h + (v.q ? VV.chip(170, 20, v.q, 'fc') : '') + K.t(170, 152, v.t.replace('<', '&lt;').replace('>', '&gt;'), 'B') + K.f(v.e, VV.punto(X(v.b), 92, 'fG', 6) + K.t(170, 180, 'el mayor quedó como el menor', 's tf'));
  };
  // La frase, el signo y la recta: hacia dónde se pinta y si el 10 entra.
  const palabras = (v, K) => {
    const X = n => 170 + 34 * (n - 10), fin = X(10 + 4 * v.d * v.r);
    let h = K.t(170, 28, v.t, 'b') + K.t(170, 62, v.s.replace('<', '&lt;').replace('>', '&gt;'), 'B ta') + K.l(18, 94, 322, 94, 'lm');
    for (let i = 6; i <= 14; i++) h += K.l(X(i), 89, X(i), 99, 'lm') + K.t(X(i), 120, i, 's tm');
    h += K.f(1 - 0.75 * v.n, K.r(Math.min(170, fin), 88, Math.abs(fin - 170), 12, 'fa', 2) + VV.flecha(170, 94, fin, 94, 'la gr', { fluye: true }));
    h += K.f(v.r, (v.e > 0.5 ? K.c(170, 94, 9, 'fG') : K.c(170, 94, 9, 'fc') + K.arc(170, 94, 9, 0, 360, 'lg gr')) + K.t(170, 148, v.e > 0.5 ? 'el 10 entra' : 'el 10 no entra', 'tg'));
    return h + K.f(v.n, [11, 12, 13, 14].map(i => K.c(X(i), 94, 7, 'fF')).join('') + K.t(170, 178, 'personas: 11, 12, 13, 14, …', 's tf'));
  };

  xpLec('icf-ma-ecuaciones-1', [
    ['La balanza',
      xpMira('dibujo', 'Empecemos por la idea: una ecuación es una **balanza derecha**.', { dib: bal, v: { a: 4, b: 3, c: 2, d: 13, t: '4x + 3 = 2x + 13' }, alto: 176 }, [
        ['Cuatro cajas y 3 pesan lo mismo que dos cajas y 13.', {}],
        ['Se quitan dos cajas de cada lado.', { a: 2, c: 0, t: '2x + 3 = 13' }],
        ['Se quitan tres de cada lado.', { b: 0, d: 10, t: '2x = 10' }],
        ['Y se reparte en dos: cada caja pesa cinco.', { a: 1, d: 5, t: 'x = 5' }],
        ['Siempre lo mismo en los dos lados.', {}],
      ], 'Lo que haces en un lado lo haces en el otro.'),
      xpHaz('fichas', '$6x + 2 = 4x + 14$. Pon lo que queda al quitar $4x$ y 2, y el valor de x.', { slots: fila('2x =', 'x ='), fichas: ['12', '6', '16', '8', '10'], meta: ['12', '6'], alto: 96, pista: 'Quita lo mismo de los dos lados.' }, '$2x = 12$ y $x = 6$.')],
    ['De la frase a la letra',
      xpMira('dibujo', 'Segunda idea: se le pone **x** a lo que no se sabe y lo demás se escribe con ella.', { dib: tresEdades, v: { a: 0, b: 0, c: 0, g: 0, r: 0 }, alto: 218 }, [
        ['No sabemos cuánto tiene Ana: le decimos equis.', { a: 1 }],
        ['Beto tiene cuatro más que Ana.', { b: 1 }],
        ['Caro tiene el doble de Beto, con los cuatro incluidos.', { c: 1 }],
        ['Si juntos tienen 52, se suman las tres.', { g: 1 }, '$4x + 12 = 52$'],
        ['Cuarenta en cuatro partes: Ana tiene diez.', { r: 1 }, '$x = 10$'],
      ], 'Una sola letra, y todo escrito con ella.'),
      xpHaz('fichas', 'Iris tiene x años; su tío, el triple menos 5. Pon la edad del tío y la suma de las dos.', { slots: fila('tío', 'suma'), fichas: ['3x − 5', '4x − 5', '5 − 3x', '3x − 4', '4x + 5'], meta: ['3x − 5', '4x − 5'], alto: 96, pista: 'Al triple se le quitan 5; después suma x.' }, '$x + 3x - 5 = 4x - 5$.')],
    ['Comprobar',
      xpMira('dibujo', 'Tercera idea: el valor se **lleva al enunciado**.', { dib: comprueba, v: { a: 0, q: 0, r: 0, s: 0, t: 0 }, alto: 210 }, [
        ['Dos números suman 37 y uno tiene 9 más.', { a: 1 }, '$x + x + 9 = 37$'],
        ['Sin los nueve quedan 28: el menor es catorce.', { q: 1 }, '$28 \\div 2 = 14$'],
        ['El mayor tiene nueve más.', { r: 1 }],
        ['Se comprueba: suman lo que dice el enunciado.', { s: 1 }, '$14 + 23 = 37$'],
        ['Si no cuadra, se revisa la ecuación, no el enunciado.', { t: 1 }],
      ], 'Responde lo que preguntan y comprueba.'),
      xpHaz('fichas', 'Tres números seguidos suman 63. Pon el menor y el mayor.', { slots: fila('menor', 'mayor'), fichas: ['20', '22', '21', '19', '23'], meta: ['20', '22'], alto: 96, pista: 'El del medio es el promedio.' }, '$63 \\div 3 = 21$: 20, 21 y 22.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un terreno es 8 m más largo que ancho y su cerca mide 76 m. Pon el ancho y el largo.', { slots: fila('ancho', 'largo'), fichas: ['15', '23', '30', '38', '19'], meta: ['15', '23'], alto: 96, pista: 'Medio borde es un ancho y un largo: 38.' }, '$2a + 8 = 38$: 15 y 23.')],
  ], 'Nombra, plantea, equilibra y comprueba.');

  xpLec('icf-ma-ecuaciones-2', [
    ['Lo semejante se junta',
      xpMira('dibujo', 'Empecemos por la idea: se juntan los de la **misma clase**.', { dib: semejantes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
        ['Tenemos $3x^2 + 5x + 7 - 3x - 3$.', { a: 1 }],
        ['De equis cuadrado solo hay uno.', { b: 1 }],
        ['Cinco equis menos tres equis.', { c: 1 }, '$5x - 3x = 2x$'],
        ['Y de números, siete menos tres.', { d: 1 }, '$7 - 3 = 4$'],
        ['Equis y equis cuadrado no se juntan.', { e: 1 }],
      ], 'x con x, x² con x², números con números.'),
      xpHaz('fichas', 'Junta $9x + 4 - 6x + 2$.', { slots: fila('de x', 'números'), fichas: ['3x', '6', '15x', '2', '9x'], meta: ['3x', '6'], alto: 96, pista: 'El signo va con su término.' }, '$3x + 6$.')],
    ['Un producto es un rectángulo',
      xpMira('dibujo', 'Segunda idea: $(x + 5)(x + 2)$ es un **rectángulo** con cuatro pedazos.', { dib: rec, v: { p: 0, q: 0, t: '' }, alto: 186 }, [
        ['El cuadrado grande mide equis por equis.', {}],
        ['Una franja mide cinco por equis y otra, dos por equis.', { p: 1 }],
        ['La esquina mide cinco por dos.', { q: 1 }, '$5 \\cdot 2 = 10$'],
        ['Las franjas se juntan: siete equis.', { t: 'x² + 7x + 10' }, '$5x + 2x = 7x$'],
        ['Al revés: de la suma se vuelve al rectángulo.', {}],
      ], 'Cuatro pedazos; las dos franjas se juntan.'),
      xpHaz('fichas', '$(x + 3)(x + 8)$: pon las franjas juntas y la esquina.', { slots: fila('franjas', 'esquina'), fichas: ['11x', '24', '24x', '11', '5x'], meta: ['11x', '24'], alto: 96, pista: 'Las franjas se suman; la esquina se multiplica.' }, '$x^2 + 11x + 24$.')],
    ['Sacar lo común',
      xpMira('dibujo', 'Tercera idea: el **factor común** es el alto que comparten.', { dib: factorComun, v: { a: 0, k: 0, c: 0, d: 0, f: 0 }, alto: 210 }, [
        ['Tenemos diez equis más quince.', { a: 1 }, '$10x + 15$'],
        ['Cinco divide a los dos: es el alto.', { k: 1 }],
        ['Diez equis entre cinco.', { c: 1 }, '$10x \\div 5 = 2x$'],
        ['Y quince repartido entre cinco.', { d: 1 }, '$15 \\div 5 = 3$'],
        ['Queda cinco por todo el paréntesis.', { f: 1 }, '$5(2x + 3)$'],
      ], 'Saca lo que divide a todos y déjalo afuera.'),
      xpHaz('fichas', '$14x + 35$. Pon el factor común y lo que queda adentro.', { slots: fila('factor', 'adentro'), fichas: ['7', '2x + 5', '14', '2x + 35', '5x + 2'], meta: ['7', '2x + 5'], alto: 96, pista: 'Busca el número más grande que divide a los dos.' }, '$7(2x + 5)$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Si $a + b = 12$, pon el valor de $5a + 5b$ y el de $5a + 5b - 8$.', { slots: fila('5a + 5b', 'menos 8'), fichas: ['60', '52', '17', '9', '68'], meta: ['60', '52'], alto: 96, pista: 'Saca el 5 y usa la suma.' }, '$5 \\cdot 12 = 60$ y $60 - 8 = 52$.')],
  ], 'Junta, arma el rectángulo y saca lo común.');

  xpLec('icf-ma-ecuaciones-3', [
    ['Comparar recibos',
      xpMira('dibujo', 'Empecemos por la idea: al **restar**, lo igual desaparece.', { dib: rbo, v: { p: 2, q: 5, s: 19, r: 25, t: '' }, alto: 178 }, [
        ['Tres cuadros y dos círculos valen 19.', {}],
        ['Tres cuadros y cinco círculos, 25.', {}],
        ['Los cuadros son iguales: no cuentan en la diferencia.', { t: '5 − 2 = 3 círculos más' }],
        ['Tres círculos más valen seis más: dos cada uno.', { t: '25 − 19 = 6' }, '$6 \\div 3 = 2$'],
        ['Sin los círculos, tres cuadros valen quince.', { t: '19 − 4 = 15' }, '$15 \\div 3 = 5$'],
      ], 'Resta los recibos: solo queda lo distinto.'),
      xpHaz('fichas', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Pon un pan y un tinto.', { slots: fila('pan', 'tinto'), fichas: ['3', '4', '9', '5', '8'], meta: ['3', '4'], alto: 96, pista: 'Tres panes más valen 9 más.' }, '$9 \\div 3 = 3$ y $(11 - 3) \\div 2 = 4$.')],
    ['Suponer que todos son iguales',
      xpMira('dibujo', 'Segunda idea: **supón** que todos son de una clase y corrige.', { dib: granja, v: { a: 0, g: 0, f: 0, c: 0 }, alto: 202 }, [
        ['Doce animales, entre gallinas y vacas, con 34 patas.', { a: 1 }],
        ['Si todas fueran gallinas habría 24 patas.', { g: 1 }, '$12 \\cdot 2 = 24$'],
        ['Faltan diez patas para completar.', { f: 1 }, '$34 - 24 = 10$'],
        ['Cambiar una gallina por una vaca suma dos.', { c: 1 }, '$4 - 2 = 2$'],
        ['Hay cinco vacas y siete gallinas.', { c: 5 }, '$10 \\div 2 = 5$'],
      ], 'Supón, mira lo que falta y reparte entre lo que sube cada cambio.'),
      xpHaz('fichas', 'Hay 16 boletas de 3 y de 8 que suman 78. Pon lo que sumarían todas de 3 y cuántas son de 8.', { slots: fila('todas de 3', 'de 8'), fichas: ['48', '6', '10', '30', '128'], meta: ['48', '6'], alto: 96, pista: 'Faltan 30 y cada cambio sube 5.' }, '$16 \\cdot 3 = 48$; $30 \\div 5 = 6$.')],
    ['Suma y diferencia',
      xpMira('dibujo', 'Tercera idea: con la **suma** y la **diferencia** se hallan los dos.', { dib: sumaDif, v: { a: 0, q: 0, r: 0, m: 0, p: 0 }, alto: 256 }, [
        ['Dos números suman 36 y se llevan 6.', { a: 1 }],
        ['Se quita la ventaja.', { q: 1 }, '$36 - 6 = 30$'],
        ['Quedan dos iguales: el menor.', { r: 1 }, '$30 \\div 2 = 15$'],
        ['El mayor tiene seis más.', { m: 1 }, '$15 + 6 = 21$'],
        ['En el plano es el punto donde se cruzan dos rectas.', { p: 1 }],
      ], 'Quita la ventaja, reparte y devuélvela.'),
      xpHaz('fichas', 'Dos hermanos tienen juntos 52 años y se llevan 8. Pon la edad de cada uno.', { slots: fila('menor', 'mayor'), fichas: ['22', '30', '44', '26', '34'], meta: ['22', '30'], alto: 96, pista: 'Quita los 8 y parte en dos.' }, '$44 \\div 2 = 22$ y $22 + 8 = 30$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se mezclan 4 L de jugo puro con agua hasta que el jugo sea el 20 % de todo. Pon el total de litros y el agua agregada.', { slots: fila('total', 'agua'), fichas: ['20', '16', '8', '24', '5'], meta: ['20', '16'], alto: 96, pista: '4 L son la quinta parte del total.' }, '$4 \\cdot 5 = 20$ y $20 - 4 = 16$.')],
  ], 'Compara, supón o usa suma y diferencia.');

  xpLec('icf-ma-ecuaciones-4', [
    ['Muchas respuestas',
      xpMira('dibujo', 'Empecemos por la idea: una desigualdad la cumplen **muchos** números.', { dib: ray, v: { b: 2, d: 1, e: 0, t: 'x > 2' }, alto: 110 }, [
        ['Los mayores que dos se pintan hacia la derecha.', {}],
        ['El dos no entra: el círculo queda vacío.', {}],
        ['Con mayor o igual, sí entra: se llena.', { e: 1, t: 'x ≥ 2' }],
        ['Menores que tres: hacia la izquierda.', { b: 3, d: -1, e: 0, t: 'x < 3' }],
        ['Prueba un número pintado para comprobar.', { t: '1 < 3' }],
      ], 'Pinta hacia donde se cumple y decide si el borde entra.'),
      xpHaz('dibujo', 'Pinta $x \\le -1$: mueve el borde, el lado y si entra.', { dib: ray, v: { b: 0, d: 1, e: 0 }, metas: { b: -1, d: -1, e: 1 }, alto: 270, manijas: [{ k: 'b', min: -5, max: 5, paso: 1, et: 'borde' }, { k: 'd', min: -1, max: 1, paso: 2, et: 'lado' }, { k: 'e', min: 0, max: 1, paso: 1, et: 'entra' }], lee: v => `$x ${v.d > 0 ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: () => 'Menor o igual: hacia la izquierda y con el borde.' }, 'El borde −1 entra y se pinta a la izquierda.')],
    ['El signo que se voltea',
      xpMira('dibujo', 'Segunda idea: multiplicar o dividir por un **negativo** voltea el signo.', { dib: volteo, v: { a: 3, b: 5, g: 0, e: 0, q: '', t: '' }, alto: 190 }, [
        ['Tres es menor que cinco.', { t: '3 < 5' }],
        ['Si a los dos se les suma cuatro, sigue igual.', { a: 7, b: 9, q: '3 y 5, + 4', t: '7 < 9' }],
        ['Si los dos se doblan, también.', { a: 6, b: 10, q: '3 y 5, · 2', t: '6 < 10' }],
        ['Con menos uno quedan al otro lado del cero.', { a: -3, b: -5, g: 1, q: '3 y 5, · (−1)', t: '−3 > −5' }],
        ['El más grande pasó a ser el más pequeño.', { e: 1 }],
      ], 'Solo un negativo que multiplica o divide lo voltea.'),
      xpHaz('fichas', 'Resuelve $-3x < 12$ y $2x - 1 \\ge 9$.', { slots: fila('primera', 'segunda'), fichas: ['x > −4', 'x ≥ 5', 'x < −4', 'x ≥ 4', 'x ≤ 5'], meta: ['x > −4', 'x ≥ 5'], alto: 96, pista: 'En la primera se divide entre un negativo.' }, '$x > -4$ y $2x \\ge 10$.')],
    ['Como máximo, al menos',
      xpMira('dibujo', 'Tercera idea: las palabras dicen **qué signo** va.', { dib: palabras, v: { r: 0, d: -1, e: 1, n: 0, t: '', s: '' }, alto: 190 }, [
        ['«Como máximo 10» permite diez o menos.', { r: 1, t: '«como máximo 10»', s: 'x ≤ 10' }],
        ['«Al menos 10» permite diez o más.', { d: 1, t: '«al menos 10»', s: 'x ≥ 10' }],
        ['«Menos de 10» no deja entrar al diez.', { d: -1, e: 0, t: '«menos de 10»', s: 'x < 10' }],
        ['Y «más de 10» tampoco.', { d: 1, t: '«más de 10»', s: 'x > 10' }],
        ['Si son personas o cajas, la respuesta es entera.', { n: 1 }],
      ], 'Máximo ≤, al menos ≥; con «de» el borde no entra.'),
      xpHaz('fichas', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Pon lo que queda para juegos y cuántos como máximo.', { slots: fila('queda', 'máximo'), fichas: ['72', '8', '11', '128', '9'], meta: ['72', '8'], alto: 96, pista: 'Quita la entrada y reparte.' }, '$100 - 28 = 72$ y $72 \\div 9 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ascensor aguanta 500 kg. Suben 2 personas de 70 y cajas de 25. Pon los kilos libres y las cajas como máximo.', { slots: fila('libres', 'cajas'), fichas: ['360', '14', '15', '430', '20'], meta: ['360', '14'], alto: 96, pista: 'Las cajas no se parten.' }, '$500 - 140 = 360$; $360 \\div 25 = 14.4$: 14.')],
  ], 'Pinta, cuida el signo y lee bien las palabras.');
}
;
//#archivo js/explora-icf-ma-7-pasos.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (qué es una letra, despejar, el plano), sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza de dulces: una caja (x o su valor) con n dulces sueltos a la izquierda y r dulces a la derecha.
  const caja = (v, K) => {
    let h = K.l(20, 118, 320, 118, 'lm') + K.r(24, 62, 52, 52, 'fa', 6) + K.t(50, 96, v.k ? String(Math.round(v.k)) : 'x', 'b') + K.t(170, 98, '=', 'b');
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(96 + i * 22, 102, 9, 'fg');
    for (let i = 0; i < Math.round(v.r); i++) h += K.c(196 + (i % 6) * 22, 102 - Math.floor(i / 6) * 22, 9, 'fg');
    return h + K.t(170, 150, v.t || '', 'ta');
  };
  // Piezas de álgebra: a cuadrados grandes (x²), b barras (x) y c cuadraditos (1).
  const piezas = (v, K) => {
    let h = '', x = 20;
    for (let i = 0; i < Math.round(v.a); i++) { h += K.r(x, 30, 48, 48, 'fa', 3); x += 54; }
    for (let i = 0; i < Math.round(v.b); i++) { h += K.r(x, 30, 14, 48, 'fg', 2); x += 20; }
    for (let i = 0; i < Math.round(v.c); i++) h += K.r(x + (i % 2) * 18, 30 + Math.floor(i / 2) * 18, 14, 14, 'ff', 2);
    return h + K.t(170, 118, v.t || '', 'ta');
  };
  // Plano de 0 a 10: la recta x + y = 10 (a), la recta y = x − 4 (b) y su cruce (p).
  const cruce = (v, K) => {
    const X = x => 40 + x * 24, Y = y => 170 - y * 15;
    let h = K.l(X(0), Y(0), X(10.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(10.5), 'lm');
    for (let i = 2; i <= 10; i += 2) h += K.t(X(i), Y(0) + 15, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end');
    h += K.f(v.a, K.l(X(0), Y(10), X(10), Y(0), 'la gr') + K.t(X(1.2), Y(9.6), 'suman 10', 's ta', 'start'));
    h += K.f(v.b, K.l(X(4), Y(0), X(10), Y(6), 'lg gr') + K.t(X(9.6), Y(6.4), 'uno 4 más', 's tg', 'end'));
    return h + K.f(v.p, K.l(X(7), Y(3), X(7), Y(0), 'lg d') + K.l(X(0), Y(3), X(7), Y(3), 'lg d') + K.c(X(7), Y(3), 7, 'fF') + K.t(318, 40, v.t || '', 'b', 'end'));
  };
  // Recta de −6 a 6 con dos puntos a y b y el letrero s arriba.
  const recta = (v, K) => {
    const X = n => 170 + n * 24;
    let h = K.l(20, 70, 320, 70, 'lm');
    for (let i = -6; i <= 6; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, String(i).replace('-', '−'), 's tm');
    return h + K.c(X(v.a), 70, 7, 'fa') + K.c(X(v.b), 70, 7, 'fg') + K.t(170, 34, v.s || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // El paseo: el bus se paga una vez y cada persona suma 45; la barra de 525 está a escala.
  const paseo = (v, K) => {
    let bus = K.r(20, 18, 92, 38, 'fg', 8) + K.c(38, 58, 7, 'fk') + K.c(94, 58, 7, 'fk') + K.t(66, 51, '120 mil', 's');
    for (let i = 0; i < 4; i++) bus += K.r(28 + 20 * i, 23, 16, 13, 'fc', 3);
    let h = K.f(v.a, bus + K.t(228, 80, '45 mil por persona', 's ta')) + K.f(v.b, K.t(66, 82, 'una sola vez', 's tg'));
    for (let i = 0; i < 9; i++) {
      const x = 142 + 20 * i;
      h += K.f(lim(v.k - i), `<g class="xv-flota" style="--xd:${-i * 0.35}s">` + K.c(x, 26, 6, 'fa') + K.l(x, 32, x, 48, 'la') + K.l(x - 6, 39, x + 6, 39, 'la') + K.l(x, 48, x - 5, 59, 'la') + K.l(x, 48, x + 5, 59, 'la') + '</g>');
    }
    if (v.e > 0.5 && v.k < 5 && v.n < 0.5) h += K.t(280, 46, '…', 'b ta');
    h += K.f(v.e, K.t(170, 104, '45x + 120 = 525', 'b')) + K.f(v.g, K.t(298, 104, 'x = 9', 'b ta'));
    h += K.f(v.b, K.r(20, 116, 68.6, 28, 'fg', 3) + K.t(54, 135, '120', 's'));
    h += K.f(v.e * (1 - lim(v.n * 4)), K.r(88.6, 116, 231.4, 28, 'fa d', 3) + K.t(204, 135, '45x', 's'));
    for (let i = 0; i < 9; i++) h += K.f(lim(v.n - i), K.r(88.6 + 25.7 * i, 116, 24.7, 28, 'fa', 2) + K.t(101 + 25.7 * i, 135, '45', 's'));
    h += K.f(v.g, K.cota(20, 154, 320, 154, '525 mil'));
    let mal = '';
    for (let i = 0; i < 11; i++) mal += K.r(20 + 25.7 * i, 184, 24.7, 22, 'ff d', 2);
    return h + K.f(v.w, mal + K.r(302.7, 184, 17.2, 22, 'ff', 2) + K.t(170, 226, '525 ÷ 45 ≈ 11.7 personas: mal', 's tf'));
  };
  // Reemplazar x = −2: el paréntesis entra a la fórmula y los cuadritos cuentan cada resultado.
  const reemplaza = (v, K) => {
    let h = K.t(136, 34, '3 ·', 'B', 'end') + K.t(156, 34, '(', v.p > 0.5 ? 'B tf' : 'B') + K.t(224, 34, ')²', v.p > 0.5 ? 'B tf' : 'B') + (v.a < 0.35 ? K.t(188, 34, 'x', 'B ta') : '');
    h += VV.chip(188, 78 - 53 * v.a, v.a > 0.35 ? '−2' : 'x = −2', 'fg');
    for (let g = 0; g < 3; g++) {
      let q = '';
      for (let c = 0; c < 4; c++) q += K.r(92 + 52 * g + 15 * (c % 2), 58 + 15 * Math.floor(c / 2), 14, 14, 'fa', 2);
      h += K.f(lim(v.n * 3 - g), q + K.t(106.5 + 52 * g, 104, '4', 's ta'));
    }
    h += K.f(v.n, K.t(262, 80, '= 12', 'b ta', 'start'));
    let r = '';
    for (let c = 0; c < Math.round(36 * v.m); c++) r += K.r(40 + 12 * (c % 6), 118 + 12 * Math.floor(c / 6), 11, 11, 'fg', 2);
    h += r + K.f(v.m, K.t(220, 144, '(3 · (−2))²', 'tg') + K.t(220, 172, '= (−6)² = 36', 'b tg'));
    return h + K.f(v.e, K.t(170, 214, 'sin paréntesis: 3 · −2² = −12', 'tf') + K.t(170, 236, 'es el error típico', 's tf'));
  };
  // Cien boletas y 2 600 mil: se suponen todas generales y cada VIP completa 30 más.
  const concierto = (v, K) => {
    const vip = Math.round(v.n), plata = Math.round(2000 * v.d + 30 * v.n), mil = x => (x >= 1000 ? `${Math.floor(x / 1000)} ${String(x % 1000).padStart(3, '0')}` : x);
    let g = '';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) g += K.r(50 + 12 * i, 28 + 12 * j, 10, 10, j === 4 && i < vip ? 'fg' : v.d > 0.5 ? 'fa' : 'fc', 2);
    let h = K.f(v.a, K.t(170, 18, '100 boletas · 2 600 mil')) + K.f(v.b, g + K.t(90, 110, 'g + v = 100', 'ta')) + K.f(v.c, K.t(250, 110, '20g + 50v = 2 600', 'tg'));
    h += K.f(v.a, VV.barra(30, 142, 280, 14, plata / 2600, 'fg', `dinero: ${mil(plata)} mil`, 'meta: 2 600'));
    h += v.d > 0.02 ? (vip >= 20 ? K.t(170, 180, '20 VIP y 80 generales ✓', 'to') : K.t(170, 180, `faltan ${mil(2600 - plata)} mil`, 'tf')) : K.f(v.c, K.t(170, 180, 'general: 20 mil · VIP: 50 mil', 's tm'));
    return h + K.f(v.e, K.pl([[44, 95], [136, 95], [136, 117], [44, 117], [44, 95]], 'la') + K.pl([[182, 95], [318, 95], [318, 117], [182, 117], [182, 95]], 'lg') +
      K.t(159, 112, '≠', 'b tf') + VV.chip(170, 214, 'una cuenta boletas, la otra pesos', 'ff'));
  };
  // Meta de 150 mil con ventas de 12 mil: 12.5 no existe, 12 no alcanza, 13 sí.
  const ventas = (v, K) => {
    let h = K.f(v.a, K.t(30, 26, `${Math.round(v.n * 10) / 10} ventas → ${Math.round(12 * v.n)} mil`, 'b', 'start') + K.l(30, 112, 318, 112, 'lm') +
      K.l(300, 60, 300, 120, 'lf gr') + K.t(300, 52, 'meta 150', 's tf'));
    for (let i = 0; i < 13; i++) {
      const f = lim(v.n - i);
      if (f > 0.02) h += K.r(30 + 21.6 * i, 76, 21.6 * f - 1, 32, f < 0.99 ? 'ff d' : i === 12 ? 'fo' : 'fa', 3) + (f > 0.99 && i < 12 ? K.t(40.3 + 21.6 * i, 97, '12', 's') : '');
    }
    h += K.f(v.g, K.r(289.2, 76, 10.8, 32, 'ff d', 1));
    return h + K.t(170, 144, v.q, v.q.includes('✓') ? 'to' : 'ta') + K.t(170, 174, v.w, 'tf');
  };

  xpAmplia('icf-ma-ecuaciones-1', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: la letra y despejar',
        xpMira('dibujo', 'Antes de plantear: una **letra** es una caja cerrada que guarda un número que todavía no sabemos.', { dib: caja, v: { n: 0, r: 0, k: 0, t: '' }, alto: 160 }, [
          ['En «De la situación a la ecuación» viste que una letra representa lo que no se sabe.', {}],
          ['Aquí la letra es una caja cerrada: adentro hay dulces que no vemos.', { t: 'x = ¿cuántos hay?' }],
          ['La caja y tres dulces sueltos pesan como once dulces.', { n: 3, r: 11, t: 'x + 3 = 11' }],
          ['Despejar es dejar sola la caja: se quitan tres dulces de cada lado.', { n: 0, r: 8, t: 'x = 11 − 3' }],
          ['En la caja hay ocho. Se comprueba: ocho más tres da once.', { k: 8, t: 'x = 8' }, '$8 + 3 = 11$'],
        ], 'Despejar es dejar la letra sola haciendo lo mismo en los dos lados.'),
        xpHaz('fichas', 'Una caja y 5 dulces pesan como 12 dulces. Pon lo que se quita de cada lado y lo que hay en la caja.', { slots: fila('se quita', 'en la caja'), fichas: ['5', '7', '12', '17', '6'], meta: ['5', '7'], alto: 96, pista: 'Para dejar la caja sola, quita lo que la acompaña, en los dos lados.' }, '$x + 5 = 12$, así que $x = 7$.')],
    ],
    despues: [
      ['Más difícil: una vez o por persona',
        xpMira('dibujo', 'El dato que más despista: lo que se paga **una vez** y lo que se paga **por persona**.', { dib: paseo, v: { a: 0, b: 0, e: 0, k: 0, n: 0, g: 0, w: 0 }, alto: 232 }, [
          ['Un paseo cobra un bus de 120 mil para todos y 45 mil por persona.', { a: 1, k: 1 }],
          ['El bus se paga una sola vez: va suelto.', { b: 1 }],
          ['Lo de cada persona se repite: va con la letra.', { e: 1, k: 4 }, '$45x + 120 = 525$'],
          ['Pagaron 525 mil: se quita el bus y se reparte. Fueron nueve.', { k: 9, n: 9, g: 1 }, '$405 \\div 45 = 9$'],
          ['Error típico: repartir 525 entre 45 sin quitar el bus.', { w: 1 }, '$525 \\div 45 \\approx 11.7$'],
        ], 'Lo que se repite va con la letra; lo que se paga una vez va suelto.'),
        xpHaz('fichas', 'Una cancha cobra 60 mil de alquiler y 8 mil por jugador. Pagaron 172 mil. Pon lo que pagaron los jugadores y cuántos eran.', { slots: fila('jugadores', 'cuántos'), fichas: ['112', '14', '21', '172', '8'], meta: ['112', '14'], alto: 96, pista: 'Primero quita lo que se paga una sola vez.' }, '$172 - 60 = 112$ y $112 \\div 8 = 14$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Lina pagó 30 mil por **un** estuche de 6 mil y varios cuadernos de 4 mil. ¿Qué ecuación da los cuadernos c?', { letras: ['A', 'B', 'C', 'D'], paras: [['4c + 6 = 30'], ['6c + 4 = 30'], ['10c = 30'], ['4c = 30 + 6']] }, [
        ['Antes de mirar opciones: qué se repite y qué se paga una vez.', {}],
        ['Esta pone el precio del estuche con la c: cambia los papeles.', { luz: [1], nota: { 1: 'papeles cambiados' } }],
        ['Esta cobra el estuche con cada cuaderno: confunde total y unidad.', { luz: [2], nota: { 2: 'estuche repetido' } }],
        ['Esta suma el estuche al total en vez de quitarlo.', { luz: [3], nota: { 3: 'signo al revés' } }],
        ['Cuatro por cada cuaderno y un estuche suelto: esta sí.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba: con seis cuadernos, 24 más 6 da 30.', { luz: [0] }, '$4 \\cdot 6 + 6 = 30$'],
      ], 'Busca la ecuación que respeta qué se repite y qué va una vez, y compruébala.'),
      xpHaz('hoja', 'Un taller cobra 15 mil por revisar la moto y 9 mil por cada repuesto. La cuenta fue de 51 mil. Subraya la ecuación de los repuestos r.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['15r + 9 = 51'], ['9r = 51 + 15'], ['9r + 15 = 51'], ['24r = 51']], pista: 'La revisión se cobra una sola vez; ¿cuál número va con la r?' }, '$9r + 15 = 51$: fueron cuatro repuestos.')],
    cierre: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto, y siempre comprobar.',
  });

  xpAmplia('icf-ma-ecuaciones-2', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: piezas, potencias y coeficientes',
        xpMira('dibujo', 'Una **expresión** es una cuenta con letras. Se puede armar con piezas, como un rompecabezas.', { dib: piezas, v: { a: 0, b: 0, c: 0, t: '' }, alto: 130 }, [
          ['En la lección anterior viste que la letra guarda un número que no sabemos.', {}],
          ['Una barra de largo x y ancho 1 vale x.', { b: 1, t: 'x' }],
          ['Un cuadrado de lado x vale x por x: se escribe x².', { a: 1, b: 0, t: 'x² = x · x' }],
          ['Cada cuadradito suelto vale uno: son los números.', { b: 1, c: 3, t: 'x² + x + 3' }],
          ['El número delante de la letra cuenta piezas iguales: es el coeficiente.', { b: 4, t: 'x² + 4x + 3' }],
        ], 'x² es x por x; el coeficiente cuenta cuántas piezas iguales hay.'),
        xpHaz('fichas', 'Hay 2 cuadrados grandes, 5 barras y 1 cuadradito. Pon el coeficiente de x² y el de x.', { slots: fila('de x²', 'de x'), fichas: ['2', '5', '1', '7', '10'], meta: ['2', '5'], alto: 96, pista: 'El coeficiente cuenta las piezas de una misma clase.' }, 'Se escribe $2x^2 + 5x + 1$.')],
    ],
    despues: [
      ['Más difícil: reemplazar con negativos',
        xpMira('dibujo', 'Al **reemplazar** un negativo, el paréntesis decide el resultado. Mira $3x^2$ con $x = -2$.', { dib: reemplaza, v: { a: 0, p: 0, n: 0, m: 0, e: 0 }, alto: 244 }, [
          ['Reemplazar es poner el número donde está la letra, entre paréntesis.', { a: 1 }],
          ['El paréntesis protege el signo: menos dos al cuadrado.', { p: 1 }],
          ['Primero la potencia y después el producto: da doce.', { n: 1 }, '$(-2)^2 = 4$'],
          ['Si el tres también está adentro del paréntesis, todo se eleva: treinta y seis.', { m: 1 }],
          ['Sin paréntesis saldría menos doce: es el error típico.', { e: 1 }],
        ], 'Reemplaza con paréntesis y haz primero la potencia.'),
        xpHaz('fichas', 'Con $x = -3$, pon el valor de $2x^2$ y el de $5 - x$.', { slots: fila('2x²', '5 − x'), fichas: ['18', '8', '−18', '2', '36'], meta: ['18', '8'], alto: 96, pista: 'Pon −3 entre paréntesis; menos por menos da más.' }, '$2 \\cdot 9 = 18$ y $5 - (-3) = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un rectángulo mide x de ancho; el largo es el doble del ancho más 4. ¿Qué expresión da su **perímetro**?', { letras: ['A', 'B', 'C', 'D'], paras: [['6x + 8'], ['3x + 4'], ['2x² + 4x'], ['4x + 8']] }, [
        ['Primero se escribe el largo con la letra: dos x más cuatro.', {}, '$2x + 4$'],
        ['Esta suma un ancho y un largo: es medio perímetro.', { luz: [1], nota: { 1: 'medio borde' } }],
        ['Esta multiplica ancho por largo: es el área, no el borde.', { luz: [2], nota: { 2: 'es el área' } }],
        ['Esta cuenta solo los dos largos y olvida los anchos.', { luz: [3], nota: { 3: 'faltan anchos' } }],
        ['Dos anchos y dos largos dan seis x más ocho: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$2x + 2(2x + 4)$'],
        ['Prueba con x = 1: lados 1 y 6, borde 14.', { luz: [0] }, '$6 + 8 = 14$'],
      ], 'Escribe cada parte con la letra y prueba con un número pequeño.'),
      xpHaz('hoja', 'Una huerta mide x de ancho y su largo es el triple del ancho menos 2. Subraya la expresión de su **área**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['8x − 4'], ['3x² − 2x'], ['4x − 2'], ['3x − 2x²']], pista: 'El área multiplica ancho por largo; el perímetro los suma.' }, '$x(3x - 2) = 3x^2 - 2x$.')],
    cierre: 'Las piezas iguales se cuentan, el paréntesis cuida el signo y cada expresión dice qué mide.',
  });

  xpAmplia('icf-ma-ecuaciones-3', {
    conecta: 'icf-ma-lineal-3',
    desde: [
      ['Desde cero: dos pistas a la vez',
        xpMira('dibujo', 'Un **sistema** son dos pistas que deben cumplirse al mismo tiempo. Cada pista es una recta.', { dib: cruce, v: { a: 0, b: 0, p: 0, t: '' }, alto: 190 }, [
          ['En «Comparar planes» viste que dos rectas se cruzan donde los planes cuestan igual.', {}],
          ['Pista uno: dos números suman diez. Hay muchas parejas.', { a: 1 }],
          ['Pista dos: el primero tiene cuatro más. También hay muchas.', { b: 1 }],
          ['Solo una pareja cumple las dos: donde se cruzan.', { p: 1, t: '(7, 3)' }],
          ['Siete más tres da diez y siete menos tres da cuatro.', {}, '$7 + 3 = 10, \\; 7 - 3 = 4$'],
        ], 'La solución de un sistema cumple todas las pistas a la vez.'),
        xpHaz('fichas', 'Dos números suman 12 y el primero es el doble del segundo. Pon la pareja que cumple las dos pistas.', { slots: fila('primero', 'segundo'), fichas: ['8', '4', '6', '10', '2'], meta: ['8', '4'], alto: 96, pista: 'Prueba parejas que sumen 12 y mira en cuál uno es el doble del otro.' }, '$8 + 4 = 12$ y 8 es el doble de 4.')],
    ],
    despues: [
      ['Más difícil: cuántas y cuánto dinero',
        xpMira('dibujo', 'En un concierto se vendieron 100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas de cada una?', { dib: concierto, v: { a: 0, b: 0, c: 0, d: 0, n: 0, e: 0 }, alto: 236 }, [
          ['El examen da dos totales: cuántas cosas y cuánto dinero.', { a: 1 }],
          ['Las boletas, sin importar el precio, suman cien.', { b: 1 }],
          ['El dinero usa el precio de cada clase.', { c: 1 }],
          ['Si todas fueran generales serían dos mil: faltan seiscientos.', { d: 1 }, '$2\\,600 - 2\\,000 = 600$'],
          ['Cada VIP suma treinta más: veinte VIP y ochenta generales.', { n: 20 }, '$20 \\cdot 50 + 80 \\cdot 20 = 2\\,600$'],
          ['Trampa: mezclar boletas con pesos en la misma ecuación.', { e: 1 }],
        ], 'Una ecuación cuenta las cosas y la otra cuenta el dinero.'),
        xpHaz('fichas', 'Una papelería vendió 40 cuadernos, unos de 8 mil y otros de 4 mil, por 248 mil. Pon cuántos de cada precio vendió.', { slots: fila('de 8 mil', 'de 4 mil'), fichas: ['22', '18', '20', '31', '9'], meta: ['22', '18'], alto: 96, pista: 'Supón que todos son de 4 mil y mira cuánto falta; cada uno de 8 suma 4 más.' }, '$40 \\cdot 4 = 160$; faltan 88 y $88 \\div 4 = 22$ de 8 mil.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. Con a el precio de la arepa y g el de la gaseosa, ¿qué sistema sirve?', { letras: ['A', 'B', 'C', 'D'], paras: [['2a + 3g = 13 y a + 2g = 8'], ['2a + 3a = 13 y g + 2g = 8'], ['5(a + g) = 13 y 3(a + g) = 8'], ['2a + 3g = 8 y a + 2g = 13']] }, [
        ['Cada compra da una ecuación: cantidad por precio, igual a su total.', {}],
        ['Esta cruza los totales: cada compra quedó con el de la otra.', { luz: [3], nota: { 3: 'totales cruzados' } }],
        ['Esta junta arepas con arepas y gaseosas con gaseosas: mezcla.', { luz: [1], nota: { 1: 'mezcla' } }],
        ['Esta suma las cantidades como si todo costara lo mismo.', { luz: [2], nota: { 2: 'un solo precio' } }],
        ['Esta respeta cada compra con su total: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba con a = 2 y g = 3: dan 13 y 8.', { luz: [0] }, '$4 + 9 = 13, \\; 2 + 6 = 8$'],
      ], 'Una ecuación por compra, cada una con su propio total.'),
      xpHaz('hoja', 'Se compraron 9 cosas entre manillas (m) de 2 mil y llaveros (l) de 1 mil, por 14 mil. Subraya el sistema que sirve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['m + l = 14 y 2m + l = 9'], ['m + l = 9 y 2m + l = 14'], ['m + 2l = 14 y m + l = 9'], ['3(m + l) = 14 y m + l = 9']], pista: 'Una ecuación cuenta las cosas y la otra el dinero, cada una con su precio.' }, 'Con 5 manillas y 4 llaveros: $10 + 4 = 14$.')],
    cierre: 'Dos pistas a la vez: una ecuación por cada total y la pareja que cumple las dos.',
  });

  xpAmplia('icf-ma-ecuaciones-4', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: mayor y menor',
        xpMira('dibujo', 'Una **desigualdad** no iguala: compara. Dice cuál número es mayor, y eso se ve en la recta.', { dib: recta, v: { a: 3, b: 5, s: '' }, alto: 112 }, [
          ['En «Plantear ecuaciones» un solo valor equilibraba la balanza.', {}],
          ['En la recta, el número mayor siempre queda a la derecha.', { s: 'el 5 está a la derecha del 3' }],
          ['Tres es menor que cinco: el pico del signo apunta al menor.', { s: '3 < 5' }],
          ['Con negativos, menos cinco queda a la izquierda de menos tres.', { a: -5, b: -3, s: '−5 < −3' }],
          ['Por eso menos cinco es menor, aunque el cinco parezca grande.', {}],
        ], 'El mayor queda a la derecha; el pico del signo apunta al menor.'),
        xpHaz('fichas', 'Pon el signo que va entre cada pareja de números.', { slots: fila('−2 ? 1', '0.5 ? 0.25', '−7 ? −9'), fichas: ['<', '>', '>', '='], meta: ['<', '>', '>'], alto: 96, pista: 'Imagina la recta: el que queda más a la derecha es el mayor.' }, '$-2 < 1$, $0.5 > 0.25$ y $-7 > -9$.')],
    ],
    despues: [
      ['Más difícil: redondear hacia arriba',
        xpMira('dibujo', 'Con «como máximo» se redondea hacia abajo. Con «**al menos**», hacia **arriba**.', { dib: ventas, v: { a: 0, n: 0, g: 0, q: '', w: '' }, alto: 190 }, [
          ['Un vendedor gana 12 mil por venta y quiere al menos 150 mil.', { a: 1 }, '$12v \\ge 150$'],
          ['Se divide: da doce y medio.', { n: 12.5, q: '150 ÷ 12 = 12.5' }, '$150 \\div 12 = 12.5$'],
          ['Doce ventas dan 144 mil: no alcanzan.', { n: 12, g: 1, q: 'faltan 6 mil' }, '$12 \\cdot 12 = 144$'],
          ['Necesita trece ventas como mínimo.', { n: 13, g: 0, q: 'pasa de la meta ✓' }, '$12 \\cdot 13 = 156$'],
          ['Redondear a doce es la trampa más común.', { w: '12 no sirve: redondea hacia arriba' }],
        ], '«Al menos» redondea hacia arriba: con menos no alcanza.'),
        xpHaz('fichas', 'Un bus lleva 45 personas. Van 200 al paseo. Pon el resultado de la división y los buses que hacen falta como mínimo.', { slots: fila('división', 'buses'), fichas: ['4.44', '5', '4', '45', '6'], meta: ['4.44', '5'], alto: 96, pista: 'Con cuatro buses, ¿caben todos?' }, '$200 \\div 45 \\approx 4.44$: con 4 quedan 20 por fuera, hacen falta 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para subir a un juego hay que medir **al menos** 120 cm y **menos de** 190 cm. ¿Qué intervalo muestra quién puede subir?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 ≤ h < 190'], ['120 < h ≤ 190'], ['120 ≤ h ≤ 190'], ['h < 120 o h ≥ 190']] }, [
        ['Se traduce cada frase a un signo, borde por borde.', {}],
        ['«Al menos 120» deja entrar al 120. «Menos de 190» no deja entrar al 190.', {}],
        ['Esta cambia los dos bordes: deja fuera a quien mide 120 justos.', { luz: [1], nota: { 1: 'bordes cambiados' } }],
        ['Esta deja subir a quien mide 190 justos.', { luz: [2], nota: { 2: 'sobra el 190' } }],
        ['Esta muestra a los que no pueden subir.', { luz: [3], nota: { 3: 'lo contrario' } }],
        ['Esta respeta los dos bordes: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide cada borde por separado: ¿entra o no entra?'),
      xpHaz('hoja', 'Una tarifa es para quienes tienen **más de** 12 años y **como máximo** 17. Subraya el intervalo de la edad e.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['12 ≤ e ≤ 17'], ['12 < e ≤ 17'], ['12 < e < 17'], ['e > 17']], pista: 'Lee cada borde aparte: ¿entra el 12? ¿entra el 17?' }, 'El 12 no entra y el 17 sí.')],
    cierre: 'El mayor va a la derecha, un negativo voltea el signo y cada palabra decide si el borde entra.',
  });
}
;
//#archivo js/explora-icf-ma-8.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos conjuntos, uno dentro del otro; p es un punto que se mueve.
  const dentro = (v, K) => K.c(170, 96, 76, 'fa') + K.c(150, 104, 36, 'fg') + K.t(150, 108, v.a, 's') + K.t(206, 50, v.b, 's') + K.f(v.f, K.c(v.x, v.y, 7, 'fF')) + K.t(170, 194, v.t || '', 'ta');
  // Rectángulo de base b y altura h.
  const rec = (v, K) => K.r(170 - v.b * 8, 150 - v.h * 14, v.b * 16, v.h * 14, 'fa', 0) + K.t(170, 168, Math.round(v.b), 's tm') + K.t(162 - v.b * 8, 154 - v.h * 7, Math.round(v.h), 's tm', 'end') + K.t(170, 24, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Dos conjuntos: los de 10 dentro de los pares (y, después, los cuadrados dentro de los de lados iguales).
  const bastaFalta = (v, K) => {
    const rombo = v.d > 0.5;
    let h = K.c(170, 112, 96, 'fa') + K.c(140, 128, 44, 'fg') + K.t(170, 42, rombo ? '4 lados iguales' : 'pares', 'ta') + K.t(140, 112, rombo ? 'cuadrados' : 'de 10', 's tg');
    h += K.f(v.a, (rombo ? K.r(130, 132, 20, 20, 'fG', 1) : K.c(130, 142, 6, 'fG') + K.t(130, 164, '20', 's')) + VV.flecha(62, 188, 108, 160, 'la gr', { fluye: true }) + VV.chip(36, 197, 'basta', 'fa'));
    h += K.f(v.b, (rombo ? K.p([[308, 42], [299, 57], [317, 57]], 'fk') : K.c(308, 50, 6, 'fk') + K.t(308, 72, '7', 's')) + K.t(308, 32, '✗', 'b tf') + VV.chip(290, 197, 'hace falta', 'fc'));
    h += K.f(v.c, rombo ? K.p([[216, 82], [227, 96], [216, 110], [205, 96]], 'fF') : K.c(216, 96, 6, 'fF') + K.t(229, 101, '6', 's tf', 'start'));
    return h + K.f(v.e, K.arc(216, 96, 20, 0, 360, 'lf d') + K.t(212, 68, 'contraejemplo', 's tf'));
  };
  // El 12 % de 500 en una cuadrícula de 100: cada casilla vale 5.
  const dosCaminos = (v, K) => {
    let g = K.t(90, 22, '500 en 100 casillas', 's tm');
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) g += K.r(20 + 14 * i, 36 + 14 * j, 13, 13, i === 0 && j < Math.round(v.n) ? 'fa' : i === 1 && j < Math.round(v.m) ? 'fg' : 'fc', 2);
    let h = K.f(v.g, g) + K.f(lim(v.n / 10), K.t(252, 60, '10 % = 50', 'b ta')) + K.f(lim(v.m / 2), K.t(252, 92, '2 % = 10', 'b tg'));
    h += K.f(v.s, K.pl([[19, 35], [48, 35], [48, 64], [34, 64], [34, 176], [19, 176], [19, 35]], 'la gr') + K.t(252, 128, '50 + 10 = 60', 'b to'));
    return h + K.f(v.o, VV.flecha(252, 150, 252, 136, 'lf', { fluye: true }) + K.t(252, 170, '500 · 0.12 = 60', 'b tf') + K.t(252, 194, 'dos caminos, mismo 60', 's'));
  };
  // Un «todos» que cae con el 9: los primos solo forman una fila; el 9 se arma en cuadrado.
  const nueve = (v, K) => {
    let h = K.f(v.a, K.r(46, 10, 248, 30, 'fc', 8) + K.t(170, 30, '«todos los impares son primos»')) + K.f(v.x, K.l(60, 25, 280, 25, 'lf'));
    h += K.f(v.a, K.t(30, 71, '3', 'b ta') + K.t(30, 101, '5', 'b ta') + K.t(30, v.s > 0.5 ? 145 : 135, '9', 'b ta'));
    const fila2 = (n, y) => Array.from({ length: n }, (_, i) => `<g class="xv-flota" style="--xd:${-i * 0.25}s">` + K.c(60 + 16 * i, y, 5.5, 'fa') + '</g>').join('') + K.t(300, y + 6, '✓', 'b to');
    h += K.f(v.b, fila2(3, 66)) + K.f(v.c, fila2(5, 96));
    let q = '';
    for (let i = 0; i < 9; i++) q += K.c(60 + 16 * i + (16 * (i % 3) - 16 * i) * v.s, 130 + (16 * Math.floor(i / 3) - 6) * v.s, 5.5, v.s > 0.5 ? 'ff' : 'fa');
    h += K.f(lim(v.s * 4), q) + K.f(lim(2 * v.s - 1), K.t(120, 145, '3 · 3', 'b tf', 'start') + K.t(300, 146, '✗', 'b tf'));
    return h + K.f(v.x, K.t(170, 192, 'falsa: bastó el 9', 'b tf'));
  };
  // El número pasa por dos pruebas: la condición (arriba) y la conclusión sobre su cuadrado (abajo).
  const dosPruebas = (v, K) => {
    const X = x => 40 + 65 * x, S = s => 40 + 26 * s, x = v.x, s = x * x, izq = S(s) < X(x);
    let h = K.f(v.z, K.r(170, 62, 142, 16, 'fa', 3) + K.r(170, 142, 142, 16, 'fg', 3) + K.t(170, 34, 'número: mayor que 2', 'ta') + K.t(170, 192, 'cuadrado: mayor que 5', 'tg'));
    h += K.l(30, 70, 316, 70, 'lm') + K.l(30, 150, 316, 150, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 96, i, 's tm');
    for (const i of [0, 5, 10]) h += K.l(S(i), 145, S(i), 155, 'lm') + K.t(S(i), 172, i, 's tm');
    h += K.f(v.e, K.r(170, 62, 15.3, 16, 'fF', 2)) + K.f(v.p, VV.flecha(X(x), 104, S(s), 139, 'la', { fluye: true }) + VV.punto(X(x), 70, 'fA', 6) + VV.punto(S(s), 150, 'fG', 6) +
      K.t(X(x), 56, Math.round(x * 10) / 10, 'b ta') + K.t(S(s) + (izq ? -11 : 11), 136, Math.round(s * 100) / 100, 'b tg', izq ? 'end' : 'start'));
    const dice = v.q.includes('contra') && !(x > 2) ? '' : v.q;   // aún no pasa de 2
    return h + K.t(170, 218, dice, v.q.includes('contra') ? 'b tf' : '') + K.f(v.e, K.t(170, 240, 'mira decimales, cero y negativos', 's tf'));
  };
  // Pares dibujados por parejas: con letras se juntan en 2(a + b); abajo, grupos de 3 y de 4.
  const siempre = (v, K) => {
    let h = '';
    const par = (x, tono) => K.c(x, 38, 6, tono) + K.c(x, 54, 6, tono);
    h += K.f(v.n, K.t(112, 20, '4 + 6 = 10') + par(60, 'fa') + par(76, 'fa') + [134, 150, 166].map(x => par(x - 40 * v.j, 'fg')).join(''));
    h += K.f(v.l, v.j < 0.5 ? K.t(68, 80, '2a', 'b ta') + K.t(150 - 40 * v.j, 80, '2b', 'b tg') : K.t(93, 80, '2(a + b)', 'b'));
    h += K.f(v.j, VV.chip(252, 46, 'siempre par', 'fo')) + K.l(16, 92, 324, 92, 'ls');
    let tres = K.t(42, 126, '5 · 3', 'b');
    for (let c = 0; c < 5; c++) tres += K.r(76 + 20 * c - 8, 100, 16, 47, 'fn d', 8) + [0, 1, 2].map(r => K.c(76 + 20 * c, 108 + 15.5 * r, 5, 'fa')).join('');
    h += K.f(v.t, tres + VV.chip(250, 123, 'siempre de 3', 'fo'));
    const cuatro = (y, n, rot) => {
      let s = K.t(80, y + 5, rot, '', 'end');
      for (let i = 0; i < n; i++) s += K.c(100 + 14 * i + 10 * Math.floor(i / 4), y, 5.5, i >= 8 ? 'fF' : 'fg');
      return s + K.r(92, y - 10, 58, 20, 'fn d', 10) + K.r(158, y - 10, 58, 20, 'fn d', 10);
    };
    return h + K.f(v.w, K.t(170, 161, 'impar + 3: ¿múltiplo de 4?', 's tf') + cuatro(180, 8, '5 + 3') + K.t(296, 186, '✓', 'b to') + cuatro(208, 10, '7 + 3') + K.t(296, 214, '✗', 'b tf') + VV.chip(170, 235, 'a veces', 'ff'));
  };
  // La información alcanza o no: litros de un tanque de 6 cubos; el color y el precio no cambian nada.
  const tanque = (v, K) => {
    const rojo = v.r > 0.5, caro = v.p > 0.5;
    let h = K.caja([140, 180], 40, 3, 2, 1, rojo ? 'ff' : 'fo') + K.f(v.q, K.t(170, 20, '¿cuántos litros le caben?', 'b ta'));
    h += VV.chip(282, 50, rojo ? 'color: rojo' : 'color: verde', 'fc') + VV.chip(72, 50, caro ? 'costó 1.8 millones' : 'costó 900 mil', 'fc');
    h += K.f(v.r, K.l(232, 50, 332, 50, 'lf')) + K.f(v.p, K.l(14, 50, 130, 50, 'lf'));
    h += K.f(v.m, K.t(200, 180, '3 m', 's ta', 'start') + K.t(94, 183, '2 m', 's ta', 'end') + K.t(252, 117, '1 m', 's ta', 'start') + K.t(170, 212, '6 cubos de 1 m³ = 6 000 L', 'ta'));
    return h + K.f(v.e, K.pl([[71, 148], [140, 180], [244, 132], [244, 92]], 'la gr') + VV.punto(244, 132, 'fA', 4));
  };
  // Cada dato deja candidatos; juntos queda uno solo.
  const candidatos = (v, K) => {
    const X = i => 38 + 18 * i;
    const fila2 = (y, rot, sirve, tono, on, nota, cls) => {
      let s = K.t(38, y - 8, rot, 's tm', 'start') + K.t(306, y - 8, nota, `s ${cls}`, 'end');
      for (let i = 0; i < 15; i++) s += K.r(X(i), y, 16, 20, sirve(i + 1) ? tono : 'fc', 3) + K.t(X(i) + 8, y + 14, i + 1, 's');
      return K.f(on, s);
    };
    const nota = 'no alcanza';   // cada dato, por separado
    let h = K.t(170, 20, '¿cuánto vale n?', 'b');
    h += fila2(52, 'dato 1: n menor que 8', n => n < 8, 'fa', v.a, nota, 'tf') + fila2(104, 'dato 2: n múltiplo de 5', n => n % 5 === 0, 'fg', v.b, nota, 'tf');
    h += fila2(152, 'los dos a la vez', n => n === 5, 'fo', v.c, '', 'to');
    for (const y of [52, 104, 152]) h += K.f(v.c, K.pl([[X(4) - 2, y - 2], [X(4) + 18, y - 2], [X(4) + 18, y + 22], [X(4) - 2, y + 22], [X(4) - 2, y - 2]], 'lo gr'));
    h += K.f(v.e, K.l(16, 82, 324, 82, 'lf d'));
    return h + (v.e > 0.5 ? K.t(170, 194, 'el 2 se prueba sin mirar el 1', 'tf') : K.f(v.d, K.t(170, 194, 'juntos alcanzan: n = 5 ✓', 'to')));
  };

  xpLec('icf-ma-argumenta-1', [
    ['Si… entonces',
      xpMira('dibujo', 'Empecemos por la idea: «si es de 6, es par» pone un conjunto **dentro** de otro.', { dib: dentro, v: { a: 'de 6', b: 'pares', f: 0, x: 150, y: 120, t: '' }, alto: 202 }, [
        ['Todos los múltiplos de 6 están entre los pares.', {}],
        ['El 18 está adentro: es de 6 y es par.', { f: 1, t: '18' }],
        ['El 8 es par y no es de 6: la frase no va al revés.', { x: 214, y: 110, t: '8' }],
        ['El 7 no es par: tampoco puede ser de 6.', { x: 290, y: 60, t: '7' }],
        ['Si no es par, no es de 6: eso sí vale.', {}],
      ], 'Vale de ida; y de vuelta solo si se niegan las dos.'),
      xpHaz('hoja', '«Si llueve, el piso se moja». El piso está seco. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Llovió.'], ['No llovió.'], ['No se sabe.']], pista: 'Si hubiera llovido, ¿cómo estaría el piso?' }, 'Al negar lo segundo se niega lo primero.')],
    ['Basta o hace falta',
      xpMira('dibujo', 'Segunda idea: una condición puede **bastar** o solo **hacer falta**.', { dib: bastaFalta, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
        ['Todo el que es de 10 es par: basta.', { a: 1 }],
        ['Sin ser par no se puede ser de 10.', { b: 1 }],
        ['Pero el 6 es par y no es de 10: solo hace falta.', { c: 1 }],
        ['El rombo tiene 4 lados iguales y no es cuadrado.', { d: 1 }],
        ['Busca un caso que cumpla lo primero y falle lo segundo.', { e: 1 }],
      ], 'Basta: con eso alcanza. Hace falta: sin eso no se puede.'),
      xpHaz('hoja', 'Pon al margen qué es, para que un triángulo sea **equilátero**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['basta', 'hace falta'], meta: [1, 0], paras: [['Tener dos ángulos iguales'], ['Tener tres ángulos de 60°']], pista: 'Alguna no va ahí: ¿un isósceles siempre es equilátero?' }, 'Dos iguales no alcanzan; tres de 60°, sí.')],
    ['Paso a paso',
      xpMira('dibujo', 'Tercera idea: un procedimiento vale si **cada paso** se justifica.', { dib: dosCaminos, v: { g: 0, n: 0, m: 0, s: 0, o: 0 }, alto: 206 }, [
        ['Se quiere el 12 % de 500.', { g: 1 }],
        ['El 10 % es la décima parte: cincuenta.', { n: 10 }, '$500 \\div 10 = 50$'],
        ['El 2 % son dos veces el 1 %: diez.', { m: 2 }, '$2 \\cdot 5 = 10$'],
        ['Al juntarlos se obtiene sesenta.', { s: 1 }, '$50 + 10 = 60$'],
        ['Otro camino también vale: 500 por 0.12.', { o: 1 }, '$500 \\cdot 0.12 = 60$'],
      ], 'Dos caminos distintos valen si cada paso es cierto.'),
      xpHaz('hoja', 'Para hallar el 15 % de 80, subraya el procedimiento **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['80 por 0.15'], ['10 % más la mitad de ese 10 %'], ['80 entre 15']], pista: 'Calcula los tres: dos dan lo mismo.' }, 'Los dos primeros dan 12; el otro, 5.33.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Si un número es de 9, es de 3». Luis dice: «21 es de 3; entonces es de 9». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['21 no es de 3.'], ['Usó la frase al revés.'], ['La frase es falsa.']], pista: 'Mira en qué dirección la usó.' }, 'Ser de 3 no basta para ser de 9.')],
  ], 'Dirección, condición y cada paso con su razón.');

  xpLec('icf-ma-argumenta-2', [
    ['Uno basta',
      xpMira('dibujo', 'Empecemos por la idea: un «todos» cae con **un solo** caso.', { dib: nueve, v: { a: 0, b: 0, c: 0, s: 0, x: 0 }, alto: 206 }, [
        ['La frase habla de todos los impares.', { a: 1 }],
        ['El tres la cumple.', { b: 1 }],
        ['El cinco también la cumple.', { c: 1 }],
        ['El nueve es 3 por 3: no es primo.', { s: 1 }],
        ['Con uno solo, la frase ya es falsa.', { x: 1 }],
      ], 'Mil a favor no la prueban; uno en contra la tumba.'),
      xpHaz('hoja', '«Todo múltiplo de 4 es múltiplo de 8». Subraya el que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['16'], ['20'], ['10']], pista: 'Debe ser de 4 y no ser de 8.' }, '20 es de 4 y no de 8; 10 ni siquiera es de 4.')],
    ['Cumplir y fallar',
      xpMira('dibujo', 'Segunda idea: el contraejemplo **cumple** la condición y **falla** la conclusión.', { dib: dosPruebas, v: { z: 0, p: 0, x: 3, e: 0, q: '' }, alto: 248 }, [
        ['Condición: mayor que 2. Conclusión: cuadrado mayor que 5.', { z: 1 }],
        ['El tres cumple las dos: no la tumba.', { p: 1, q: 'cumple las dos: no la tumba' }],
        ['El uno no cumple la condición: no cuenta.', { x: 1, q: 'no cumple la condición: no cuenta' }],
        ['El 2.1 cumple la condición y falla la conclusión.', { x: 2.1, q: '¡contraejemplo!' }],
        ['Los decimales, el cero y los negativos suelen tumbar.', { e: 1 }],
      ], 'Cumple la primera parte y falla la segunda.'),
      xpHaz('hoja', '«Si sumo dos números, el resultado es mayor que el primero». Subraya la pareja que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['2 y 9'], ['10 y 1'], ['4 y 0']], pista: 'Busca una suma que no pase del primero.' }, '$4 + 0 = 4$, que no es mayor que 4.')],
    ['Siempre o a veces',
      xpMira('dibujo', 'Tercera idea: para decir **siempre** hace falta una razón general.', { dib: siempre, v: { n: 0, l: 0, j: 0, t: 0, w: 0 }, alto: 250 }, [
        ['Probar con dos pares no basta.', { n: 1 }],
        ['Se escriben con letras: valen por todos.', { l: 1 }],
        ['Es dos veces algo: siempre es par.', { j: 1 }],
        ['Multiplicar por 3 siempre da de 3.', { t: 1 }],
        ['Cinco más tres es ocho; siete más tres es diez, que no es múltiplo de 4.', { w: 1 }],
      ], 'Razón general: siempre. Un caso que falla: a veces.'),
      xpHaz('hoja', 'Pon al margen si ocurre siempre o a veces, con n entero.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['a veces', 'siempre'], meta: [1, 0], paras: [['n + n es par'], ['n · n es par']], pista: 'Alguna no va ahí: prueba con 3.' }, '$2n$ siempre es par; $3 \\cdot 3 = 9$ no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Cuando el perímetro aumenta, el área aumenta». Subraya el cambio que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['De 4 por 4 a 5 por 5'], ['De 4 por 4 a 9 por 1'], ['De 2 por 3 a 2 por 6']], pista: 'Calcula perímetro y área antes y después.' }, 'El perímetro pasa de 16 a 20 y el área, de 16 a 9.')],
  ], 'Uno tumba, cumple y falla, y «siempre» pide razón.');

  xpLec('icf-ma-argumenta-3', [
    ['¿Una sola respuesta?',
      xpMira('dibujo', 'Empecemos por la idea: la información **alcanza** si solo hay una respuesta.', { dib: rec, v: { b: 6, h: 4, t: '' }, alto: 180 }, [
        ['Se sabe que el perímetro es 20. ¿Cuál es el área?', { t: 'perímetro 20' }],
        ['Puede ser 6 por 4: área 24.', { t: 'área 24' }, '$6 \\cdot 4 = 24$'],
        ['También 8 por 2: área 16.', { b: 8, h: 2, t: 'área 16' }, '$8 \\cdot 2 = 16$'],
        ['Dos respuestas: no alcanza.', { t: 'no alcanza' }],
        ['Si además es cuadrado, solo queda 5 por 5.', { b: 5, h: 5, t: 'área 25' }, '$20 \\div 4 = 5$'],
      ], 'Dos respuestas posibles: no alcanza.'),
      xpHaz('hoja', '¿Alcanza para saber el precio de un lápiz? Subraya el dato que **sí**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Dos lápices y un borrador valen 7'], ['Un lápiz vale menos que un borrador'], ['Cinco lápices valen 10']], pista: 'Busca el que deja un solo precio.' }, '$10 \\div 5 = 2$.')],
    ['Lo que sobra',
      xpMira('dibujo', 'Segunda idea: un dato **sobra** si la respuesta no cambia al cambiarlo.', { dib: tanque, v: { q: 0, m: 0, r: 0, p: 0, e: 0 }, alto: 222 }, [
        ['Lo que se pide son los litros.', { q: 1 }],
        ['Las medidas hacen falta.', { m: 1 }],
        ['Si fuera rojo le cabría lo mismo.', { r: 1 }],
        ['Y si costara el doble, también.', { p: 1 }],
        ['Primero la pregunta, después los datos.', { e: 1 }],
      ], 'Cambia el dato: si la respuesta no cambia, sobra.'),
      xpHaz('hoja', 'Se pide la edad promedio de 3 hermanos. **Tacha** lo que sobra.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sus edades suman 45'], ['Viven en Pasto'], ['Son tres']], pista: 'Cambia cada dato y mira si cambia el promedio.' }, '$45 \\div 3 = 15$, vivan donde vivan.')],
    ['Solos o juntos',
      xpMira('dibujo', 'Tercera idea: prueba cada dato **por separado** y luego **juntos**.', { dib: candidatos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
        ['Con el primero puede ser 1, 2, 3…', { a: 1 }],
        ['Con el segundo, 5, 10, 15…', { b: 1 }],
        ['Con los dos, solo el 5.', { c: 1 }],
        ['Juntos, los dos datos alcanzan.', { d: 1 }],
        ['No uses el dato 1 cuando pruebas el 2.', { e: 1 }],
      ], 'Uno, el otro y los dos: en ese orden.'),
      xpHaz('hoja', '¿Es x mayor que y? Dato 1: x + 2 = y. Dato 2: x es par. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Basta el dato 1.'], ['Basta el dato 2.'], ['Hacen falta los dos.']], pista: 'Con el primero, ¿quién es mayor?' }, 'Si $y = x + 2$, y es mayor: se responde que no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Entre Ana y Beto recogieron 30 tapas; Ana recogió más». Subraya lo que se puede afirmar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ana recogió 20.'], ['Ana recogió más de 15.'], ['Beto recogió 14.']], pista: 'Busca lo que vale en todos los casos posibles.' }, 'Con 16 y 14 o con 29 y 1, Ana siempre pasa de 15.')],
  ], 'Una respuesta, lo que sobra y cada dato por separado.');
}
;
//#archivo js/explora-icf-ma-8-pasos.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es una
// afirmación y una razón hasta los «Sí, porque…» del examen, los contraejemplos y el dato que falta.
{
  // Ocho personas; las primeras g llevan gafas; x marca a la que rompe el «todos».
  const salon = (v, K) => {
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 37;
      h += K.c(x, 80, 14, 'fc');
      if (i < Math.round(v.g)) h += K.c(x - 6, 78, 5, 'fa') + K.c(x + 6, 78, 5, 'fa') + K.l(x - 1, 78, x + 1, 78, 'lm');
      if (v.x && i === 7) h += K.arc(x, 80, 20, 0, 360, 'lo gr');
    }
    return h + K.t(170, 134, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Afirmaciones que se revisan: una se apoya con una razón y la otra cae con un caso.
  const revisa = (v, K) => {
    const bien = v.p > 0.5, mal = v.x > 0.5;
    const tarjeta2 = (y, frase, si, cls, marca, tcls) => K.r(16, y, 240, 28, 'fc', 8) + K.t(136, y + 19, frase) + K.c(292, y + 14, 14, si ? cls : 'fc') + K.t(292, y + 19, si ? marca : '¿?', si ? tcls : 'tm');
    let h = K.f(v.e, VV.chip(170, 18, 'x = 8 → 8 + 3 = 11 ✓', 'fc'));
    h += K.f(v.a, tarjeta2(38, '«15 es múltiplo de 5»', bien, 'fo', 'V', 'b to'));
    let p = K.t(170, 108, '3 grupos de 5: 15 = 5 · 3', 's ta');
    for (let g = 0; g < 3; g++) p += K.r(31 + 100 * g, 73, 78, 20, 'fn d', 10);
    for (let i = 0; i < 15; i++) p += K.f(lim(v.r * 15 - i), K.c(40 + 100 * Math.floor(i / 5) + 15 * (i % 5), 83, 5.5, 'fa'));
    h += K.f(v.r, p) + K.f(v.b, tarjeta2(118, '«todo par termina en 2»', mal, 'ff', 'F', 'b tf')) + K.f(v.x, K.l(46, 133, 226, 133, 'lf'));
    let pares = K.t(170, 205, '14 es par y termina en 4', 's tf');
    for (let i = 0; i < 7; i++) pares += K.c(41 + 43 * i, 170, 14, i === 6 ? 'ff' : 'fc') + K.t(41 + 43 * i, 175, 2 * i + 2, 's');
    h += K.f(v.x, pares + K.arc(299, 170, 19, 0, 360, 'lf gr'));
    return h + K.f(v.f, VV.chip(90, 232, 'afirmación', 'fa') + VV.flecha(144, 232, 222, 232, 'la gr', { fluye: true }) + VV.chip(256, 232, 'razón', 'fg'));
  };
  // «Subió 20 % y bajó 20 %»: las barras muestran que el segundo 20 % es más grande.
  const subeBaja = (v, K) => {
    const alto = 100 + 20 * v.c, queda = 120 - 24 * v.d;
    let h = K.f(v.a, K.t(170, 20, '«+20 % y −20 %: queda igual»')) + K.f(v.x, K.l(62, 15, 278, 15, 'lf')) + K.f(v.b, K.t(170, 44, '¿ +20 − 20 = 0 ?', 's tg'));
    h += K.l(46, 200, 300, 200, 'lm');
    h += K.f(lim(v.c * 3), K.r(60, 90, 50, 110, 'fa', 4) + K.t(85, 190, '100', 's') + K.t(85, 217, 'antes', 's tm') +
      K.r(150, 90, 50, 110, 'fa', 4) + K.r(150, 200 - 1.1 * alto, 50, 1.1 * (alto - 100), 'fg', 2) + K.t(175, 190, Math.round(alto), 's') + K.t(175, 217, 'sube 20 %', 's tm') +
      K.t(206, 83, `+${Math.round(alto - 100)}`, 's tg', 'start'));
    h += K.f(lim(v.d * 3), K.r(240, 200 - 1.1 * queda, 50, 1.1 * queda, 'fa', 4) + K.r(240, 68, 50, 1.1 * (120 - queda), 'ff d', 2) + K.t(265, 190, Math.round(queda), 's') +
      K.t(265, 217, 'baja 20 %', 's tm') + K.t(296, 80, `−${Math.round(120 - queda)}`, 's tf', 'start'));
    h += K.f(v.e, K.l(52, 90, 296, 90, 'lo d') + K.t(46, 94, '100', 's to', 'end'));
    return h + K.t(170, 240, v.q, 'tf');
  };
  // Si a > b, ¿a² > b²? Los cuadrados de lado |a| y |b| muestran quién tiene más área.
  const areas = (v, K) => {
    const X = n => 140 + 28 * n, la = Math.abs(v.a) * 18, lb = Math.abs(v.b) * 18, mayor = v.a * v.a > v.b * v.b, num = x => String(Math.round(x)).replace('-', '−');
    let h = K.f(v.c, K.t(170, 18, '«si a > b, entonces a² > b²»'.replace(/>/g, '&gt;'))) + K.f(v.k, K.l(66, 13, 274, 13, 'lf'));
    let r = K.l(22, 64, 318, 64, 'lm');
    for (let i = -4; i <= 6; i++) r += K.l(X(i), 60, X(i), 68, 'lm') + K.t(X(i), 85, num(i), 's tm');
    r += VV.punto(X(v.a), 64, 'fA', 6) + K.c(X(v.b), 64, 6, 'fG') + K.t(X(v.a), 49, 'a', 's ta') + K.t(X(v.b), 49, 'b', 's tg');
    r += K.r(50, 200 - la, la, la, 'fa', 3) + K.r(210, 200 - lb, lb, lb, 'fg', 3) + K.t(90, 219, `a² = ${Math.round(v.a * v.a)}`, 'ta') + K.t(240, 219, `b² = ${Math.round(v.b * v.b)}`, 'tg') +
      K.t(175, 165, mayor ? '&gt;' : '&lt;', mayor ? 'B to' : 'B tf');
    h += K.f(v.s, r) + K.f(v.f, K.t(170, 35, 'con a y b positivos: sí ✓', 's to'));
    return h + K.t(170, 240, v.q.replace(/>/g, '&gt;').replace(/</g, '&lt;'), v.q.includes('<') || v.q.includes('falsa') ? 'tf' : 'to');
  };
  // Una pregunta y sus datos: sin el precio no hay respuesta.
  const cuadernos = (v, K) => {
    const c = v.c > 0.5, p = v.p > 0.5;
    let h = K.f(v.e, VV.chip(86, 18, c ? 'dato: 4 cuadernos' : 'pista 1', 'fa') + VV.chip(252, 18, p ? 'dato: 3 mil cada uno' : 'pista 2', 'fg'));
    h += K.f(v.a, K.t(170, 56, '¿cuánto pagó Sara?', 'b'));
    for (let i = 0; i < 4; i++) {
      const x = 48 + 68 * i;
      h += K.f(lim(v.c * 4 - i), `<g class="xv-flota" style="--xd:${-i * 0.5}s">` + K.r(x, 74, 40, 50, 'fa', 5) + K.l(x + 8, 74, x + 8, 124, 'la') + K.l(x + 16, 88, x + 32, 88, 'lm') + K.l(x + 16, 98, x + 32, 98, 'lm') + '</g>');
      h += K.f(v.t, VV.chip(x + 20, 144, p ? '3 mil' : '?', p ? 'fg' : 'ff'));
    }
    const texto = p ? '4 · 3 = 12 mil' : v.t > 0.5 ? 'falta el precio' : '?';
    return h + K.f(v.a, K.r(70, 172, 200, 32, p ? 'fo' : 'fc', 10) + K.t(170, 193, texto, p ? 'to' : v.t > 0.5 ? 'tf' : 'tm')) + K.f(v.p, VV.flecha(170, 158, 170, 171, 'lg', { fluye: true }));
  };
  // La cuarta nota: el promedio por cuatro da el total y de ahí sale la que falta.
  const notas = (v, K) => {
    let h = K.l(24, 26, 50, 26, 'lo d') + K.t(56, 30, 'promedio 3.5', 's to', 'start'), c = '';
    [3, 4, 3].forEach((n, i) => { c += K.r(30 + 52 * i, 180 - 24 * n, 34, 24 * n, 'fa', 4) + K.t(47 + 52 * i, 171, n, 'b') + K.t(47 + 52 * i, 198, `${i + 1}ª`, 's tm'); });
    const f = v.f;
    // El hueco no va a escala: no delata la cuarta nota.
    c += K.r(186, 124 - 40 * f, 34, 56 + 40 * f, 'fn d', 4) + K.t(203, 198, '4ª', 's tm') + (f > 0.02 ? K.r(186, 180 - 96 * f, 34, 96 * f, 'fg', 4) : '') +
      (f > 0.5 ? K.t(203, 171, Math.round(4 * f), 'b tg') : K.t(203, 157, '?', 'b'));
    h = K.f(v.a, h + c + K.l(22, 96, 232, 96, 'lo d'));
    h += K.f(v.t, K.r(266, 54, 34, 126, 'fn d', 3) + K.t(283, 44, '14 puntos', 's') + K.t(283, 198, 'total', 's tm'));
    h += K.f(v.k, K.r(266, 153, 34, 27, 'fa', 2) + K.r(266, 117, 34, 36, 'fa', 2) + K.r(266, 90, 34, 27, 'fa', 2) + K.t(283, 141, '10', 'b'));
    h += K.f(v.f, K.r(266, 54, 34, 36, 'fg', 2) + K.t(283, 78, '4', 'b tg') + K.t(170, 224, '14 − 10 = 4', 'b tg'));
    return h + K.f(v.e, VV.chip(170, 240, 'antes de pedirlo, calcúlalo', 'fo'));
  };

  xpAmplia('icf-ma-argumenta-1', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: afirmación y razón',
        xpMira('dibujo', 'Antes de validar: una **afirmación** es una frase que puede ser verdadera o falsa, y una **razón** dice por qué.', { dib: revisa, v: { e: 0, a: 0, p: 0, r: 0, b: 0, x: 0, f: 0 }, alto: 248 }, [
          ['En «Plantear ecuaciones» comprobaste un valor llevándolo al enunciado.', { e: 1 }],
          ['Una afirmación se puede revisar: es verdadera o es falsa.', { a: 1 }],
          ['La razón dice por qué: cinco por tres da quince.', { r: 1, p: 1 }],
          ['Esta otra suena bien, pero hay que revisarla.', { b: 1 }],
          ['El 14 es par y termina en cuatro: la afirmación es falsa.', { x: 1 }],
          ['Razonar es mostrar la razón, no solo decir la respuesta.', { f: 1 }],
        ], 'Una afirmación se revisa con una razón o con un caso.'),
        xpHaz('hoja', 'Subraya la afirmación **verdadera**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Todo número que termina en 0 es par.'], ['Todo número de dos cifras es mayor que 50.'], ['Todo múltiplo de 3 es impar.']], pista: 'Prueba cada frase con dos o tres números.' }, 'Terminar en 0 es ser múltiplo de 10, y 10 es par.')],
    ],
    despues: [
      ['Más difícil: la razón que suena bien',
        xpMira('dibujo', 'Un razonamiento puede **sonar** lógico y tener la conclusión falsa. Camila dice:', { dib: subeBaja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, x: 0, q: '' }, alto: 248 }, [
          ['La conclusión: el precio quedó igual.', { a: 1 }],
          ['La razón parece cierta: más veinte y menos veinte se anulan.', { b: 1 }],
          ['Se prueba con un precio: cien sube a ciento veinte.', { c: 1 }, '$100 \\cdot 1.2 = 120$'],
          ['El 20 % que baja se saca de 120, no de 100.', { d: 1 }, '$120 \\cdot 0.8 = 96$'],
          ['Quedó en 96: la conclusión es falsa.', { e: 1, x: 1, q: 'falso: quedó en 96' }],
          ['Prueba con un número antes de creerle a la razón.', { q: 'primero, prueba con un número' }],
        ], 'Antes de aceptar una razón, pruébala con un número.'),
        xpHaz('hoja', 'Dani: «Si duplico el lado de un cuadrado, su área se duplica». Subraya lo que sirve para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Lado 3: área 9. Lado 6: área 36.'], ['Un cuadrado tiene 4 lados iguales.'], ['El doble de 3 es 6.']], pista: 'Busca la que calcula el área antes y después.' }, 'De 9 pasa a 36: se multiplica por 4, no por 2.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda: «3 camisetas de 20 mil por solo 50 mil: ahorras más del 15 %». ¿Es cierto?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque se ahorran 10 de 60, más del 15 %.'], ['Sí, porque 50 es menos que 60.'], ['No, porque el descuento es de 10 mil, no de 15.'], ['Sí, porque 10 es el 20 % de 50.']] }, [
        ['Primero tu cuenta: sin oferta son 60 y se ahorran 10.', {}, '$10 \\div 60 \\approx 16.7\\,\\%$'],
        ['Pasa del 15 %: se descartan las que dicen «No».', { tacha: [2], nota: { 2: 'dice No' } }],
        ['Esta es cierta, pero no prueba que pase del 15 %.', { luz: [1], nota: { 1: 'no lo prueba' } }],
        ['Esta saca el porcentaje sobre 50: la base es el precio de antes.', { luz: [3], nota: { 3: 'base mala' } }],
        ['Esta compara lo ahorrado con lo que costaba: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide Sí o No con tu cuenta y luego elige el «porque» que lo demuestra.'),
      xpHaz('hoja', 'Andrés: «Si gano 2 de cada 5 partidos, gano más de la mitad». Subraya la respuesta correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 de 5 es el 40 %.'], ['No, porque 2 de 5 es el 40 %, menos de la mitad.'], ['No, porque 5 es impar.'], ['Sí, porque gana dos partidos.']], pista: 'Decide primero Sí o No con tu cuenta; después mira si el «porque» lo demuestra.' }, '$2 \\div 5 = 0.4$, que es menos que 0.5.')],
    cierre: 'Haz tu propia cuenta, decide Sí o No y elige la razón que de verdad lo demuestra.',
  });

  xpAmplia('icf-ma-argumenta-2', {
    conecta: 'icf-ma-argumenta-1',
    desde: [
      ['Desde cero: todos, algunos y ninguno',
        xpMira('dibujo', 'Tres palabras mandan en una afirmación: **todos**, **algunos** y **ninguno**. Mira este salón de ocho.', { dib: salon, v: { g: 0, x: 0, t: '' }, alto: 150 }, [
          ['En la lección anterior viste que una afirmación puede ser verdadera o falsa.', {}],
          ['Si los ocho usan gafas, «todos usan gafas» es verdad.', { g: 8, t: 'todos' }],
          ['Si uno no usa, ya no son todos: esa persona es el contraejemplo.', { g: 7, x: 1, t: 'uno no: ya no son todos' }],
          ['«Algunos usan gafas» se cumple con que haya uno solo.', { g: 1, x: 0, t: 'algunos' }],
          ['«Ninguno usa gafas» cae si aparece uno con gafas.', { t: 'ninguno: falso' }],
        ], 'Un «todos» cae con un solo caso en contra: el contraejemplo.'),
        xpHaz('hoja', '«Todos los meses tienen 30 días o más». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Enero'], ['Febrero'], ['Abril']], pista: 'Busca un mes que no cumpla la frase.' }, 'Febrero tiene 28 o 29 días.')],
    ],
    despues: [
      ['Más difícil: negativos, ceros y decimales',
        xpMira('dibujo', 'Los contraejemplos difíciles se esconden en los **negativos**, el **cero** y los **decimales**.', { dib: areas, v: { c: 0, s: 0, a: 5, b: 2, k: 0, f: 0, q: '' }, alto: 248 }, [
          ['La frase compara dos números y sus cuadrados.', { c: 1 }],
          ['Con cinco y dos, la frase funciona.', { s: 1, q: '5 > 2 y 25 > 4: se cumple' }],
          ['Con uno y menos tres: uno es mayor, pero su cuadrado es menor.', { a: 1, b: -3, q: '1 > −3, pero 1 < 9' }],
          ['Un solo caso así basta para decir que es falsa.', { k: 1, q: 'la frase es falsa' }],
          ['Con positivos sí es cierta: así se arregla.', { a: 4, b: 3, f: 1, q: '4 > 3 y 16 > 9' }],
        ], 'Si los positivos no la tumban, prueba con negativos, cero o decimales.'),
        xpHaz('hoja', '«Al dividir un número entre 2, el resultado es menor que el número». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10'], ['−4'], ['3']], pista: 'Prueba con un número negativo.' }, '$-4 \\div 2 = -2$, y $-2$ es mayor que $-4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Afirmación: «La suma de dos números primos siempre es par». ¿Qué pareja muestra que es **falsa**?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 y 5: suman 8'], ['2 y 7: suman 9'], ['4 y 9: suman 13'], ['7 y 7: suman 14']] }, [
        ['Un contraejemplo cumple la condición y falla la conclusión.', {}],
        ['Estos son primos y suman par: apoyan la frase, no la tumban.', { luz: [0], nota: { 0: 'cumple' } }],
        ['Esta tampoco: catorce es par.', { luz: [3], nota: { 3: 'cumple' } }],
        ['Suma impar, pero cuatro y nueve no son primos: no cuenta.', { luz: [2], nota: { 2: 'no son primos' } }],
        ['Dos y siete son primos y suman nueve: la tumba.', { luz: [1], nota: { 1: 'contraejemplo' } }],
        ['El dos, el único primo par, suele ser la clave.', { luz: [1] }],
      ], 'El contraejemplo debe cumplir la condición: si no, no cuenta.'),
      xpHaz('hoja', 'Afirmación: «Todo número que termina en 4 es múltiplo de 4». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['24'], ['44'], ['14'], ['40']], pista: 'Debe terminar en 4 y no dividirse exacto entre 4.' }, '14 termina en 4 y $14 \\div 4 = 3.5$.')],
    cierre: 'Un contraejemplo cumple la condición y falla la conclusión; búscalo en negativos, el cero y el 2.',
  });

  xpAmplia('icf-ma-argumenta-3', {
    conecta: 'icf-ma-ecuaciones-3',
    desde: [
      ['Desde cero: pregunta y datos',
        xpMira('dibujo', 'Todo problema tiene una **pregunta** (lo que se quiere saber) y unos **datos** (lo que ya se sabe).', { dib: cuadernos, v: { e: 0, a: 0, c: 0, t: 0, p: 0 }, alto: 212 }, [
          ['En «Sistemas» viste que con dos cosas desconocidas hacen falta dos pistas.', { e: 1 }],
          ['La pregunta es lo que se quiere saber.', { a: 1 }],
          ['Los datos son lo que ya se sabe.', { c: 1 }],
          ['Con cuántos cuadernos no basta: falta el precio.', { t: 1 }],
          ['Con los dos datos sale una sola respuesta: doce mil.', { p: 1 }],
        ], 'La información alcanza cuando deja una sola respuesta.'),
        xpHaz('hoja', 'Se quiere el alto de una caja cuyo volumen es 60. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El color de la caja'], ['El área de la base'], ['El peso de la caja']], pista: 'El volumen es el área de la base por el alto.' }, 'Con el área de la base: alto = 60 ÷ base.')],
    ],
    despues: [
      ['Más difícil: el dato escondido',
        xpMira('dibujo', 'A veces el dato no aparece escrito, pero **se puede sacar** de otros. ¿Cuál fue la cuarta nota de Ana?', { dib: notas, v: { a: 0, t: 0, k: 0, f: 0, e: 0 }, alto: 256 }, [
          ['Parece que falta la cuarta nota.', { a: 1 }],
          ['Pero el promedio esconde el total de puntos.', { t: 1 }, '$3.5 \\cdot 4 = 14$'],
          ['Las tres notas conocidas suman diez.', { k: 1 }, '$3 + 4 + 3 = 10$'],
          ['La que falta es cuatro: la información sí alcanza.', { f: 1 }],
          ['Antes de decir «falta un dato», mira si se puede calcular.', { e: 1 }],
        ], 'Un promedio por la cantidad de datos da el total.'),
        xpHaz('hoja', 'Un bus salió a las 7:10 y llegó a las 9:40, siempre a 60 km/h. Subraya lo que **sí** se puede saber.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La distancia recorrida'], ['El número de pasajeros'], ['El precio del pasaje']], pista: 'Del reloj sale el tiempo; con la velocidad, ¿qué más sale?' }, 'Viajó 2.5 h: $2.5 \\cdot 60 = 150$ km.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En grado 11 hay 120 estudiantes y el 30 % de **todo** el colegio usa bus. ¿Qué dato falta para saber cuántos de 11 usan bus?', { letras: ['A', 'B', 'C', 'D'], paras: [['El total de estudiantes del colegio.'], ['El porcentaje de los de 11 que usa bus.'], ['Cuántos buses tiene el colegio.'], ['Ninguno: son 36.']] }, [
        ['Primero, qué se pregunta: los de once que usan bus.', {}],
        ['El 30 % es de todo el colegio, no de once.', {}],
        ['Esta aplica ese 30 % a once: supone lo que no se sabe.', { luz: [3], nota: { 3: 'supone' } }],
        ['Con el total del colegio solo se sabe cuántos usan bus en todo.', { luz: [0], nota: { 0: 'no basta' } }],
        ['Los buses no dicen quién los usa.', { luz: [2], nota: { 2: 'sobra' } }],
        ['El porcentaje propio de once sí da una sola respuesta.', { luz: [1], nota: { 1: 'falta este' } }],
      ], 'El dato que falta es el que deja una sola respuesta a lo que se pregunta.'),
      xpHaz('hoja', 'Se quiere el área de un terreno triangular y se sabe que su base mide 40 m. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El perímetro del terreno.'], ['La altura sobre esa base.'], ['El precio del metro cuadrado.'], ['Ninguno: el área es 20 m².']], pista: 'El área de un triángulo es base por altura entre dos.' }, 'Con la altura h: área $= 40 \\cdot h \\div 2$.')],
    cierre: 'Lee la pregunta, saca lo que se puede calcular y pide solo el dato que deja una respuesta.',
  });
}
;
//#archivo js/explora-icf-ma-9.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Columnas de saldo: s es simple, c compuesto (años mostrados n).
  const cols = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 4; i++) { const a = 200 * (1 + 0.5 * i) / 12, b = 200 * 1.5 ** i / 12, x = 34 + i * 60; h += K.f(v.n - i + 1, K.r(x, 150 - a, 20, a, 'fa', 2) + K.f(v.c, K.r(x + 23, 150 - b, 20, b, 'fg', 2)) + K.t(x + 20, 166, i, 's tm')); } return h + K.t(170, 20, v.t, 'ta'); };
  // Barra de precio: q es el porcentaje que queda.
  const barra = (v, K) => K.r(50, 60, 240, 46, 'fc', 3) + K.r(50, 60, v.q * 2.4, 46, 'fa', 3) + K.t(50 + v.q * 1.2, 89, `${Math.round(v.q)} %`, 'b') + K.t(170, 30, v.t, 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Interés simple: sobre el capital (la columna va cortada) se apila cada mes el mismo bloque de 6.
  const bloques = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '200 mil al 3 % mensual') + K.l(20, 190, 322, 190, 'lm'));
    for (let m = 0; m <= 3; m++) {
      const x = 36 + 76 * m;
      let c = K.r(x, 130, 46, 60, 'fa', 3) + K.pl([[x - 3, 165], [x + 12, 157], [x + 30, 165], [x + 49, 157]], 'lm gr') + K.t(x + 23, 182, '200', 's') +
        K.t(x + 23, 207, m ? `mes ${m}` : 'hoy', 's tm') + K.t(x + 23, 123 - 22 * m, 200 + 6 * m, 'b');
      for (let k = 0; k < m; k++) c += K.r(x, 108 - 22 * k, 46, 21, 'fg', 3) + K.t(x + 23, 123 - 22 * k, '+6', 's');
      h += K.f(m ? lim(v.n - m + 1) : v.a, c);
    }
    return h + K.f(v.i, `<g class="xv-flota">${VV.chip(148, 42, 'interés de un mes: 6 mil', 'fg')}</g>`);
  };
  // La tasa y el tiempo en el mismo periodo: se cuentan casillas de un mes.
  const meses = (v, K) => {
    const X = i => 16 + 22 * i;
    const fila2 = (y, rot, n, tono, cifra, total, cls) => {
      let s = K.t(16, y - 8, rot, 's tm', 'start');
      for (let i = 0; i < 12; i++) s += K.r(X(i), y, 20, 22, 'fc', 3) + K.f(lim(n - i), K.r(X(i), y, 20, 22, tono, 3) + K.t(X(i) + 10, y + 15, cifra, 's'));
      return s + K.f(lim(n), K.t(309, y + 17, total, `b ${cls}`));
    };
    let h = K.f(lim(v.n1), fila2(28, '2 % mensual, por 6 meses', v.n1, 'fa', '2', `${2 * Math.round(v.n1)} %`, 'ta'));
    h += K.f(lim(v.n2), fila2(82, '2 % mensual, por 1 año', v.n2, 'fg', '2', `${2 * Math.round(v.n2)} %`, 'tg'));
    h += K.f(v.n3, fila2(142, '12 % anual, por 1 mes', v.n3, 'ff', '1', '1 %', 'tf') + K.r(15, 141, 264, 24, 'fn d', 4));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.c - i), K.t(X(i) + 10, 118, i + 1, 's tg'));
    return h + K.f(v.x, K.pl([[13, 79], [39, 79], [39, 107], [13, 107], [13, 79]], 'lf gr') + K.t(170, 188, '2 % · 1 para un año: ¡mal!', 'tf'));
  };
  // IVA: ir es multiplicar por 1.19; volver, dividir. Quitar el 19 % del total no regresa.
  const iva = (v, K) => {
    let h = K.f(v.a, K.r(30, 46, 240, 30, 'fa', 3) + K.t(150, 66, '300 sin IVA', 's'));
    h += K.f(v.b, K.r(270, 46, 45.6, 30, 'fg', 3) + K.t(293, 66, '57', 's'));
    h += K.f(v.c, K.l(30, 36, 315.6, 36, 'lm') + K.l(30, 31, 30, 41, 'lm') + K.l(315.6, 31, 315.6, 41, 'lm') + K.t(172, 26, 'con IVA: 357', 'b'));
    h += K.f(v.d, VV.flecha(70, 108, 270, 108, 'lg gr', { fluye: true }) + K.t(170, 100, '· 1.19', 'tg') + VV.flecha(270, 136, 70, 136, 'la gr', { fluye: true }) + K.t(170, 128, '÷ 1.19', 'ta'));
    const queda = 357 - 67.83 * v.e;
    return h + K.f(lim(v.e * 3), K.l(270, 158, 270, 194, 'lm d') + K.t(284, 156, '300', 's tm', 'start') + K.r(30, 162, 0.8 * queda, 28, 'ff', 3) +
      K.t(145, 181, '357 − 19 % = 289.17', 's') + K.t(170, 214, 'no vuelve a 300: faltan 10.83', 's tf'));
  };
  // Una deuda de 300: la cuota se parte en interés y abono; solo el abono la achica. Todo a la misma escala.
  const cuota = (v, K) => {
    const deuda = 300 - 50 * v.q;
    let h = K.t(30, 20, 'deuda', 's tm', 'start') + K.f(v.a, K.r(30, 28, 0.9 * deuda, 30, 'fa', 3) + K.t(30 + 0.45 * deuda, 48, `${Math.round(deuda)} mil`, 's'));
    h += K.f(v.q, K.r(30 + 0.9 * deuda, 28, 0.9 * (300 - deuda), 30, 'fg d', 2));
    h += K.f(v.b, K.t(30, 82, 'cuota', 's tm', 'start') + K.r(30, 90, 8.1 * v.b, 24, 'ff', 1) + K.t(30, 133, 'interés 9', 's tf', 'start'));
    h += K.f(v.c, K.r(39, 90, 45 * v.c, 24, 'fg', 2) + K.t(116, 133, 'abono 50', 's tg', 'start') + K.t(180, 108, 'cuota: 9 + 50 = 59', '', 'start'));
    h += K.f(v.q, VV.flecha(88, 88, 270, 62, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(30, 156, 'solo los intereses, ampliados', 's tm', 'start') + K.t(78, 181, 'mes 1', 's', 'end') + K.r(88, 168, 126, 18, 'ff', 3) + K.t(222, 182, '9 mil', 's tf', 'start') +
      K.t(78, 207, 'mes 2', 's', 'end') + K.r(88, 194, 105, 18, 'ff', 3) + K.t(201, 208, '7.5 mil', 's tf', 'start'));
  };

  xpLec('icf-ma-finanzas-1', [
    ['Simple: suma lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: con interés **simple** cada periodo **suma lo mismo**.', { dib: bloques, v: { a: 0, i: 0, n: 0 }, alto: 212 }, [
        ['Se prestan 200 mil al 3 % mensual simple.', { a: 1 }],
        ['El interés de un mes son seis mil.', { i: 1 }, '$0.03 \\cdot 200 = 6$'],
        ['Al primer mes se deben 206 mil.', { n: 1 }],
        ['Al segundo se suman otros seis.', { n: 2 }],
        ['Y al tercero, los mismos seis.', { n: 3 }, '$200 + 3 \\cdot 6 = 218$'],
      ], 'Capital por tasa por tiempo: siempre lo mismo.'),
      xpHaz('fichas', 'Se prestan 150 mil al 6 % mensual simple. Pon el interés de un mes y el de cinco.', { slots: fila('un mes', 'cinco meses'), fichas: ['9', '45', '6', '30', '180'], meta: ['9', '45'], alto: 96, pista: 'Saca el 6 % de 150 y repítelo.' }, '$0.06 \\cdot 150 = 9$ y $5 \\cdot 9 = 45$.')],
    ['Compuesto: multiplica',
      xpMira('dibujo', 'Segunda idea: con interés **compuesto** cada periodo **multiplica** lo que hay.', { dib: cols, v: { n: 0, c: 0, t: '200 mil al 50 %' }, alto: 176 }, [
        ['Hoy hay 200 mil en los dos ahorros.', { n: 0, c: 1 }],
        ['Al año 1 dan lo mismo: 300 mil.', { n: 1 }, '$200 \\cdot 1.5 = 300$'],
        ['Al año 2 el compuesto ya va adelante.', { n: 2 }, '$300 \\cdot 1.5 = 450$'],
        ['El simple suma cien; el otro gana sobre lo ganado.', { n: 3 }],
        ['Cada año la distancia es mayor.', { n: 4, t: 'simple y compuesto' }],
      ], 'El interés también gana interés.'),
      xpHaz('fichas', 'Se ponen 1 000 al 10 % anual compuesto. Pon el saldo de los años 1 y 2.', { slots: fila('año 1', 'año 2'), fichas: ['1 100', '1 210', '1 200', '1 010', '1 300'], meta: ['1 100', '1 210'], alto: 96, pista: 'El segundo año se saca el 10 % de lo que ya había.' }, '$1\\,000 \\cdot 1.1 \\cdot 1.1 = 1\\,210$.')],
    ['El mismo periodo',
      xpMira('dibujo', 'Tercera idea: la **tasa** y el **tiempo** deben hablar del mismo periodo.', { dib: meses, v: { n1: 0, n2: 0, n3: 0, x: 0, c: 0 }, alto: 198 }, [
        ['Mes con mes: son seis veces.', { n1: 6 }],
        ['Un año son doce meses: doce veces.', { n2: 12 }],
        ['Con interés simple, un mes es la doceava parte.', { n3: 1 }],
        ['Usar un uno cuando son meses es el error típico.', { x: 1 }],
        ['Primero se cuentan los periodos.', { c: 12 }],
      ], 'Cuenta cuántos periodos de la tasa caben en el tiempo.'),
      xpHaz('hoja', '5 % trimestral simple durante un año. Subraya el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['5 %'], ['60 %'], ['20 %']], pista: '¿Cuántos trimestres tiene un año?' }, '$4 \\cdot 5 = 20$ %.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'A: 100 mil al 12 % anual simple. B: 100 mil al 11 % anual compuesto. Subraya quién tiene más a los **2 años**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A'], ['B'], ['Igual']], pista: 'Calcula los dos saldos del año 2.' }, 'A tiene 124; B, $100 \\cdot 1.11^2 = 123.21$.')],
  ], 'Sumar lo mismo, multiplicar por lo mismo y cuidar el periodo.');

  xpLec('icf-ma-finanzas-2', [
    ['El IVA',
      xpMira('dibujo', 'Empecemos por la idea: con IVA del 19 % se multiplica por 1.19; para **volver** se **divide**.', { dib: iva, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
        ['Sin IVA cuesta 300 mil.', { a: 1 }],
        ['El IVA son 57 mil.', { b: 1 }, '$0.19 \\cdot 300 = 57$'],
        ['Con IVA se pagan 357 mil.', { c: 1 }, '$300 \\cdot 1.19 = 357$'],
        ['Para volver, se divide entre 1.19.', { d: 1 }, '$357 \\div 1.19 = 300$'],
        ['Quitar el 19 % de 357 no devuelve a 300.', { e: 1 }],
      ], 'Ir: por 1.19. Volver: entre 1.19.'),
      xpHaz('fichas', 'Con un impuesto del 10 % se pagan 550 mil. Pon el precio sin impuesto y el impuesto.', { slots: fila('sin impuesto', 'impuesto'), fichas: ['500', '50', '495', '55', '540'], meta: ['500', '50'], alto: 96, pista: 'Divide entre 1.1.' }, '$550 \\div 1.1 = 500$: el impuesto son 50.')],
    ['Descuento sobre descuento',
      xpMira('dibujo', 'Segunda idea: el segundo descuento se hace sobre **lo que quedó**.', { dib: barra, v: { q: 100, t: 'precio completo' }, alto: 130 }, [
        ['El precio completo es el 100 %.', {}],
        ['Con 50 % queda la mitad.', { q: 50, t: '50 % menos' }],
        ['Otro 20 % se saca de esa mitad.', { q: 40, t: 'y 20 % de lo que quedó' }, '$0.5 \\cdot 0.8 = 0.4$'],
        ['Queda el 40 %: un descuento del 60 %.', { t: 'descuento total: 60 %' }],
        ['No es el 70 %: los porcentajes no se suman.', {}],
      ], 'Se multiplican las partes que quedan.'),
      xpHaz('fichas', '10 % de descuento y después otro 10 %. Pon el porcentaje que queda y el descuento total.', { slots: fila('queda', 'descuento'), fichas: ['81', '19', '80', '20', '90'], meta: ['81', '19'], alto: 96, pista: 'Multiplica 0.9 por 0.9.' }, '$0.9 \\cdot 0.9 = 0.81$: descuento del 19 %.')],
    ['La cuota',
      xpMira('dibujo', 'Tercera idea: cada cuota paga **interés** y **abona** a la deuda.', { dib: cuota, v: { a: 0, b: 0, c: 0, q: 0, e: 0 }, alto: 220 }, [
        ['Se deben 300 mil al 3 % mensual.', { a: 1 }],
        ['El interés del mes son nueve mil.', { b: 1 }, '$0.03 \\cdot 300 = 9$'],
        ['Además se abonan cincuenta a la deuda.', { c: 1 }, '$9 + 50 = 59$'],
        ['Solo el abono baja la deuda.', { q: 1 }, '$300 - 50 = 250$'],
        ['El mes siguiente el interés será menor.', { e: 1 }, '$0.03 \\cdot 250 = 7.5$'],
      ], 'Interés de lo que se debe, más lo que se abona.'),
      xpHaz('hoja', 'Se deben 400 mil y se paga una cuota de 60, de los cuales 12 son interés. Subraya lo que queda debiendo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['340 mil'], ['352 mil'], ['388 mil']], pista: 'Separa el interés del abono.' }, 'Se abonan 48: $400 - 48 = 352$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una moto vale 4 000 mil. Subraya la forma de pago en que se **paga menos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 cuotas de 350'], ['5 % de descuento de contado'], ['1 000 ya y 10 cuotas de 290']], pista: 'Halla el total de cada una.' }, '4 200, 3 800 y 3 900: gana la de contado.')],
  ], 'Dividir para volver, multiplicar lo que queda y separar el interés.');
}
;
//#archivo js/explora-icf-ma-9-pasos.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es el capital,
// la tasa y un multiplicador hasta las tablas de saldo y los pasos con error que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Capital (barra larga), interés i (pedazo que se suma) y el total s.
  const plata = (v, K) => K.r(40, 60, 240, 40, 'fa', 3) + K.t(160, 86, 'capital', 'b') +
    K.f(v.i, K.r(284, 60, 24, 40, 'fg', 3) + K.t(296, 50, 'interés', 's tg')) +
    K.f(v.s, K.cota(40, 118, 308, 118, 'capital + interés')) + K.t(170, 30, v.t || '', 'ta');
  // Precio: el 100 % es la barra punteada; q es el porcentaje que se paga (más de 100 si hay impuesto).
  const precio = (v, K) => {
    const q = v.q, w = Math.min(q, 100) * 2.2;
    return K.r(30, 60, 220, 40, 'fn', 3) + K.r(30, 60, w, 40, 'fa', 3) + K.f(q > 100.5 ? 1 : 0, K.r(252, 60, (q - 100) * 2.2, 40, 'fg', 3)) +
      K.t(30 + w / 2, 86, `${Math.round(q)} %`, 'b') + K.t(170, 132, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Descuento e IVA en los dos órdenes: las barras recorren cada paso y terminan en el mismo sitio.
  const orden = (v, K) => {
    const valor = (t, medio) => (t <= 1 ? 1000 + (medio - 1000) * t : medio + (1071 - medio) * (t - 1));
    const num = x => (x >= 1000 ? `1 ${String(x - 1000).padStart(3, '0')}` : String(x));
    const fila2 = (y, rot, t, medio, tono) => {
      const x = valor(t, medio);
      return K.f(lim(t * 4), K.t(40, y - 7, rot, 's tm', 'start') + K.r(40, y, 0.2 * x, 22, tono, 3) + K.t(46 + 0.2 * x, y + 17, num(Math.round(x)), 'b', 'start'));
    };
    let h = fila2(28, v.a > 1.2 ? 'con IVA: 1 190; después, − 10 %' : 'primero IVA, después descuento', v.a, 1190, 'fa') +
      fila2(78, v.b > 1.2 ? 'con descuento: 900; después, + 19 %' : 'primero descuento, después IVA', v.b, 900, 'fg');
    h += K.f(v.k, K.l(254.2, 24, 254.2, 108, 'lo d') + K.t(254, 123, 'iguales', 's to'));
    h += K.f(v.w, K.t(40, 135, '− 10 % + 19 % = + 9 %: ¡mal!', 's tf', 'start') + K.r(40, 142, 200 + 18 * v.w, 22, 'ff', 3) + K.t(46 + 200 + 18 * v.w, 159, num(Math.round(1000 + 90 * v.w)), 'b tf', 'start'));
    return h + K.f(v.r, K.t(170, 192, 'sube 19 % y baja 10 %', 'b ta') + K.t(170, 213, 'en total, un 7.1 % más que el precio', 's'));
  };
  // Cuánto tarda en duplicarse: recta (simple) contra curva (compuesto), a escala desde ×1.
  const duplica = (v, K) => {
    const E = VV.ejes(46, 190, 262, 150, { xmax: 10, ymin: 1, ymax: 2.4, xp: 2, xl: 'años' }), P = (t, y) => [E.px(t), E.py(y)];
    const s = v.s, c = v.c, comp = t => Math.pow(1.1, t), pts = [];
    for (let t = 0; t < c; t += 0.25) pts.push(P(t, comp(t)));
    pts.push(P(c, comp(c)));
    let h = E.h + K.t(40, E.py(1) + 4, '×1', 's tm', 'end') + K.t(40, E.py(2) + 4, '×2', 's tm', 'end') + K.l(...P(0, 2), ...P(10, 2), 'lm d') + K.t(52, E.py(2) - 7, 'el doble', 's tm', 'start');
    h += K.f(lim(s * 3), K.l(...P(0, 1), ...P(s, 1 + 0.1 * s), 'la gr') + K.t(E.px(5) + 10, E.py(1.5) + 17, 'simple', 's ta', 'start'));
    h += K.f(lim(s) * (1 - lim(s - 1)), K.l(...P(1, 1), ...P(1, 1.1), 'lg gr') + K.t(E.px(1) - 2, E.py(1.1) - 9, '+0.1', 's tg', 'end'));
    h += K.f(lim(s - 9), VV.punto(...P(10, 2), 'fA', 5) + K.t(332, E.py(2) - 15, '10 años', 's ta', 'end'));
    h += K.f(lim(c), VV.curva(pts, 'lg gr') + K.t(60, 40, 'compuesto: × 1.1 cada año', 's tg', 'start'));
    if (c > 6.5) {
      const dos = c >= 7.5;
      h += VV.punto(...P(c, comp(c)), 'fG', 5) + K.t(E.px(c) - 8, E.py(comp(c)) - 12, dos ? '8 años' : `×${comp(c).toFixed(2)}`, 's tg', 'end');
    }
    return h + K.f(v.e, K.l(...P(8, 1.8), ...P(8, comp(8)), 'lf gr') + K.t(252, 173, 'interés sobre interés', 's tf', 'end'));
  };

  xpAmplia('icf-ma-finanzas-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: capital, interés y tasa',
        xpMira('dibujo', 'Antes de las fórmulas: el **interés** es lo que se paga por usar plata ajena, y es un **porcentaje** de esa plata.', { dib: plata, v: { i: 0, s: 0, t: '' }, alto: 150 }, [
          ['En «Porcentajes y cambios» viste que el 10 % es la décima parte.', {}],
          ['El capital es la plata que se presta o se ahorra.', { t: 'capital: 200 mil' }],
          ['El interés es lo que se paga por usar esa plata.', { i: 1, t: 'interés' }],
          ['La tasa dice qué porcentaje del capital es el interés.', { t: 'tasa: 10 % al año' }],
          ['El 10 % de 200 mil son 20 mil en un año.', { t: '10 % de 200 = 20' }, '$0.10 \\cdot 200 = 20$'],
          ['Al final se devuelve el capital más el interés.', { s: 1, t: '200 + 20 = 220 mil' }],
        ], 'Interés = tasa por capital; al final se paga capital más interés.'),
        xpHaz('fichas', 'Se ahorran 300 mil al 5 % anual. Pon el interés de un año y lo que hay al final de ese año.', { slots: fila('interés', 'al final'), fichas: ['15', '315', '5', '305', '350'], meta: ['15', '315'], alto: 96, pista: 'El 1 % de 300 es 3; el 5 % son cinco veces eso.' }, '$0.05 \\cdot 300 = 15$ y $300 + 15 = 315$.')],
    ],
    despues: [
      ['Más difícil: ¿cuándo se duplica?',
        xpMira('dibujo', 'Una pregunta típica: cuánto tarda la plata en **duplicarse**, con simple y con compuesto, al 10 % anual.', { dib: duplica, v: { s: 0, c: 0, e: 0 }, alto: 228 }, [
        ['Al 10 % simple, cada año suma la décima parte del inicio.', { s: 1 }],
        ['Para sumar otro capital completo hacen falta diez años.', { s: 10 }, '$10 \\cdot 10\\,\\% = 100\\,\\%$'],
        ['En compuesto, se multiplica por 1.1 año tras año.', { c: 7 }, '$1.1^7 \\approx 1.95$'],
        ['En el año ocho ya pasa del doble.', { c: 8 }, '$1.1^8 \\approx 2.14$'],
        ['El compuesto llega antes porque el interés también gana interés.', { e: 1 }],
      ], 'El compuesto se duplica antes: el interés gana interés.'),
        xpHaz('fichas', 'Al 15 % anual, pon el primer año en que el capital se duplica con interés simple y con compuesto.', { slots: fila('simple', 'compuesto'), fichas: ['7', '5', '6', '4', '15'], meta: ['7', '5'], alto: 96, pista: 'En simple cuenta cuántos 15 % hacen 100 %; en compuesto multiplica por 1.15 hasta pasar de 2.' }, 'Simple: 7 años (105 %). Compuesto: $1.15^5 \\approx 2.01$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se ahorran 100 mil al 10 % anual **compuesto**. ¿Qué tabla muestra el saldo, en miles, en los años 0, 1, 2 y 3?', { letras: ['A', 'B', 'C', 'D'], paras: [['100, 110, 121, 133.1'], ['100, 110, 120, 130'], ['110, 121, 133.1, 146.41'], ['0, 10, 21, 33.1']] }, [
        ['Mira primero el punto de partida: en el año cero hay cien.', {}],
        ['Esta empieza en 110: tiene la forma buena y el arranque malo.', { luz: [2], nota: { 2: 'arranque malo' } }],
        ['Esta muestra solo el interés ganado, no el saldo.', { luz: [3], nota: { 3: 'solo interés' } }],
        ['Esta sube siempre diez: es interés simple.', { luz: [1], nota: { 1: 'simple' } }],
        ['Esta multiplica por 1.1 desde cien: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$121 \\cdot 1.1 = 133.1$'],
      ], 'Revisa el punto de partida y si cada paso suma o multiplica.'),
      xpHaz('hoja', 'Una deuda de 50 mil crece al 20 % mensual compuesto. Subraya la tabla de los meses 0, 1, 2 y 3, en miles.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['50, 60, 70, 80'], ['60, 72, 86.4, 103.68'], ['50, 60, 72, 86.4'], ['0, 10, 22, 36.4']], pista: 'Revisa el mes 0 y si cada paso suma lo mismo o multiplica por lo mismo.' }, '$50 \\cdot 1.2 = 60$, $60 \\cdot 1.2 = 72$ y $72 \\cdot 1.2 = 86.4$.')],
    cierre: 'El interés es un porcentaje del dinero: simple suma lo mismo, compuesto multiplica; revisa siempre el arranque.',
  });

  xpAmplia('icf-ma-finanzas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: el multiplicador',
        xpMira('dibujo', 'Un descuento quita un pedazo del precio y un impuesto lo agrega. Todo se resume en un **multiplicador**.', { dib: precio, v: { q: 100, t: '' }, alto: 145 }, [
          ['En la lección anterior viste que el interés es un porcentaje que se suma.', {}],
          ['El precio completo es el cien por ciento.', { t: 'precio completo' }],
          ['Un descuento del 30 % quita un pedazo: queda el 70 %.', { q: 70, t: 'descuento del 30 %' }, '$1 - 0.30 = 0.70$'],
          ['Por eso lo que se paga es el precio por 0.7.', { t: 'se multiplica por 0.7' }],
          ['Un impuesto del 19 % agrega un pedazo: queda el 119 %.', { q: 119, t: 'impuesto del 19 %' }],
          ['Ese precio es el de antes por 1.19.', { t: 'se multiplica por 1.19' }, '$1 + 0.19 = 1.19$'],
        ], 'Descuento: 1 menos el porcentaje. Aumento: 1 más el porcentaje.'),
        xpHaz('fichas', 'Pon el multiplicador de un descuento del 15 % y el de un aumento del 8 %.', { slots: fila('descuento', 'aumento'), fichas: ['0.85', '1.08', '0.15', '1.8', '0.92'], meta: ['0.85', '1.08'], alto: 96, pista: 'Al 1 réstale o súmale el porcentaje escrito como decimal.' }, '$1 - 0.15 = 0.85$ y $1 + 0.08 = 1.08$.')],
    ],
    despues: [
      ['Más difícil: descuento e IVA juntos',
        xpMira('dibujo', 'Un televisor de 1 000 mil tiene 10 % de descuento y paga IVA del 19 %. ¿Importa el orden?', { dib: orden, v: { a: 0, b: 0, k: 0, w: 0, r: 0 }, alto: 220 }, [
          ['Con el IVA primero son 1 190; con el descuento después, 1 071.', { a: 2 }, '$1\\,000 \\cdot 1.19 \\cdot 0.9$'],
          ['Con el descuento primero son 900; con el IVA después, 1 071.', { b: 2 }, '$1\\,000 \\cdot 0.9 \\cdot 1.19$'],
          ['Da lo mismo: son multiplicaciones y el orden no importa.', { k: 1 }],
          ['Trampa: restar 10 y sumar 19 como si fuera un 9 % más.', { w: 1 }, '$1\\,000 \\cdot 1.09 = 1\\,090$'],
          ['El cambio real es por 1.071: un 7.1 % más.', { r: 1 }, '$1.19 \\cdot 0.9 = 1.071$'],
        ], 'Los porcentajes seguidos se multiplican, no se suman.'),
        xpHaz('fichas', 'Unos tenis de 200 mil tienen 25 % de descuento y luego IVA del 19 %. Pon el precio con descuento y el precio final.', { slots: fila('con descuento', 'final'), fichas: ['150', '178.5', '188', '169', '238'], meta: ['150', '178.5'], alto: 96, pista: 'Multiplica por 0.75 y después por 1.19.' }, '$200 \\cdot 0.75 = 150$ y $150 \\cdot 1.19 = 178.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un celular cuesta 595 mil **con** IVA del 19 %. Para hallar el precio sin IVA, Laura hizo estos pasos. ¿En cuál está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: el IVA es del 19 %.'], ['Paso 2: el 19 % de 595 es 113.05.'], ['Paso 3: 595 − 113.05 = 481.95.'], ['Paso 4: sin IVA cuesta 481.95.']] }, [
        ['Haz tu cuenta primero: sin IVA es 595 entre 1.19.', {}, '$595 \\div 1.19 = 500$'],
        ['El primer paso es cierto: el IVA es del 19 %.', { luz: [0], nota: { 0: 'bien' } }],
        ['Aquí saca el 19 % de 595, que ya trae IVA: la base está mal.', { luz: [1], nota: { 1: 'error' } }],
        ['Los pasos tres y cuatro hacen bien su cuenta, pero arrastran el error.', { luz: [2, 3], nota: { 2: 'arrastra', 3: 'arrastra' } }],
        ['El error está donde nace, no donde se nota.', { luz: [1] }],
      ], 'Busca el primer paso que falla: los siguientes solo lo arrastran.'),
      xpHaz('hoja', 'Se deben 500 mil al 2 % mensual y se paga una cuota de 80 mil. Subraya el paso **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Interés del mes: 2 % de 500 = 10.'], ['Abono a la deuda: 80 − 10 = 70.'], ['Deuda nueva: 500 − 80 = 420.'], ['El mes siguiente el interés será menor.']], pista: 'Solo el abono baja la deuda; el interés no.' }, 'La deuda nueva es $500 - 70 = 430$.')],
    cierre: 'Cada porcentaje es un multiplicador; para quitar el IVA se divide, y solo el abono baja la deuda.',
  });
}
;
//#archivo js/explora-icf-ma-10.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Parábola y = −(x − 2)(x − 10)/4 con eje e y vértice v; c enciende los ceros.
  const para = (v, K) => { const X = x => 30 + x * 23, Y = y => 140 - y * 26; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => -(x - 2) * (x - 10) / 4, X, Y, 2, 10) + K.f(v.c, K.c(X(2), 140, 5, 'fF') + K.c(X(10), 140, 5, 'fF') + K.t(X(2), 158, 2, 's') + K.t(X(10), 158, 10, 's')) + K.f(v.e, K.l(X(6), 20, X(6), 140, 'lg d') + K.t(X(6), 158, 6, 's')) + K.f(v.v, K.c(X(6), Y(4), 6, 'fg') + K.t(X(6) + 14, Y(4) - 6, '4', 's', 'start')); };
  // Barras que multiplican por k.
  const expo = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 5; i++) { const q = v.k > 1 ? 4 * v.k ** i : 128 * v.k ** i; h += K.f(v.n - i + 1, K.r(34 + i * 48, 150 - Math.min(132, q), 34, Math.min(132, q), 'fa', 2) + K.t(51 + i * 48, 166, i, 's tm')); } return h + K.t(170, 16, v.t, 'ta'); };
  // Onda con media m y amplitud a; q enciende el periodo.
  const onda = (v, K) => { const X = x => 24 + x * 24, Y = y => 140 - y * 10; return K.l(24, 140, 320, 140, 'lm') + curva(K, x => 6 + 4 * Math.sin(x * Math.PI / 3), X, Y, 0, 12) + K.f(v.m, K.l(24, Y(6), 320, Y(6), 'lg d') + K.t(330, Y(6) + 4, 6, 's tg')) + K.f(v.a, K.l(X(1.5), Y(6), X(1.5), Y(10), 'lo gr') + K.t(X(1.5) + 8, Y(8) + 4, 4, 's', 'start')) + K.f(v.q, K.l(X(1.5), 24, X(7.5), 24, 'la') + K.t(X(4.5), 18, 'periodo 6', 's ta')) + K.t(170, 162, v.t, 's tm'); };
  // Máquina: entra x, sale y.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r, 'b') + K.l(40, 70, 112, 70, 'gr') + K.l(228, 70, 300, 70, 'gr') + K.t(70, 60, Math.round(v.x), 'b') + K.f(v.s, K.t(268, 60, Math.round(v.y), 'b')) + K.t(170, 130, v.t, 'ta');
  const c01 = x => Math.max(0, Math.min(1, x));
  // y = x² − 7x + 12: un punto baja por la curva hasta donde la altura es cero.
  const ceros = (v, K) => {
    const X = x => 40 + (x - 1) * 54, Y = y => 134 - y * 14, f = x => x * x - 7 * x + 12, x = v.x;
    let h = K.t(170, 20, 'y = x² − 7x + 12', 'b') + K.f(v.f, K.t(170, 44, '= (x − 3)(x − 4)', 'b tg'));
    h += K.l(24, 134, 316, 134, 'lm') + K.f(v.a, K.l(24, 134, 316, 134, 'lg gr') + K.t(318, 154, 'altura 0', 's tg', 'end'));
    [1, 2, 3, 4, 5].forEach(i => { h += K.t(X(i), 154, i, (i === 3 && v.p > 0.5) || (i === 4 && v.c > 0.5) ? 'b tg' : 's tm'); });
    h += curva(K, f, X, Y, 1.2, 5.8) + K.f(v.p, K.c(X(3), 134, 6, 'fF')) + K.f(v.c, K.c(X(4), 134, 6, 'fF'));
    h += K.l(X(x), 134, X(x), Y(f(x)), 'la gr') + VV.punto(X(x), Y(f(x)), 'fA', 5);
    h += K.f(c01(v.f * (1 - 2 * v.p)), K.t(170, 188, '3 · 4 = 12   y   3 + 4 = 7', 'ta'));
    const cero = q => (Math.abs(q) < 0.005 ? 'fg' : 'fc');
    h += K.f(c01(2 * v.p - 1), VV.chip(62, 182, `x − 3 = ${K.sig(x - 3)}`, cero(x - 3)) + VV.chip(174, 182, `x − 4 = ${K.sig(x - 4)}`, cero(x - 4)) + VV.chip(284, 182, `y = ${K.sig(f(x))}`, cero(f(x))));
    return h + K.f(v.s, K.t(170, 216, 'x − 3 = 0 cuando x = 3, no −3', 's tf'));
  };
  // El signo de x²: la parábola se voltea; después, el ingreso p(40 − p) con sus ceros y su máximo.
  const abre = (v, K) => {
    const a = v.a, antes = c01(1 - 2 * v.i), luego = c01(2 * v.i - 1);
    let h = '';
    h += K.f(antes, K.t(170, 22, `y = ${K.sig(Math.round(a * 10) / 10)}x²`, 'b') + K.l(34, 118, 306, 118, 'lm') +
      curva(K, x => a * x * x, x => 170 + x * 40, y => 118 - y * 9, -2, 2, a < 0 ? 'lg gr' : 'la gr') + K.c(170, 118, 6, 'fF') +
      VV.flecha(58, 118, 58, 118 - a * 30, a < 0 ? 'lg gr' : 'la gr', { fluye: true }) +
      K.f(Math.abs(a) / 1.5, VV.chip(170, a > 0 ? 144 : 92, a > 0 ? 'mínimo' : 'máximo', a > 0 ? 'fa' : 'fg')));
    const X = p => 40 + p * 6.5, Y = y => 180 - y * 0.31, I = p => p * (40 - p);
    let g = K.t(170, 22, 'p(40 − p) = 40p − p²', 'b') + K.l(28, 180, 316, 180, 'lm') + K.t(318, 198, 'p', 's tm', 'end');
    if (v.q > 0.02) g += curva(K, I, X, Y, 0, 40 * v.q, 'lg gr');
    g += K.t(X(0), 198, '0', 's tm') + K.f(v.c, K.c(X(0), 180, 6, 'fF') + K.c(X(40), 180, 6, 'fF') + K.t(X(40), 198, '40', 's') +
      K.l(X(20), Y(400), X(20), 180, 'la d') + K.t(X(20), 198, '20', 's ta') + K.t(170, 216, 'mitad de 0 y 40', 's tm'));
    g += K.f(v.m, K.l(X(v.p), 180, X(v.p), Y(I(v.p)), 'la gr') + VV.punto(X(v.p), Y(I(v.p)), 'fA', 5) + K.f(c01((v.p - 17) / 3), K.t(170, 41, 'máximo: 400', 's tg')));
    return h + K.f(luego, g);
  };
  // Escalera de potencias: el logaritmo cuenta los saltos.
  const escalones = (v, K) => {
    const B = { dos: ['1', '2', '4', '8', '16', '32'], diez: ['1', '10', '…', '1 000', '10 000'], gran: ['1', '10', '…', '…', '…', '10⁵', '10⁶'] }[v.b];
    const gap = B.length > 6 ? 46 : 56, X = i => 170 + (i - (B.length - 1) / 2) * gap, por = v.b === 'dos' ? '×2' : '×10', fin = Math.round(v.n + v.m);
    let h = K.t(170, 24, v.r, 'tm');
    B.forEach((s, i) => { h += K.r(X(i) - 21, 92, 42, 36, i === fin ? 'fg' : i < fin ? 'fa' : 'fc', 8) + K.t(X(i), 115, s, 's'); });
    for (let k = 0; k < B.length - 1; k++) {
      const f = c01(v.n + v.m - k), oro = k >= Math.round(v.n);
      h += K.f(f, `<path class="xl ${oro ? 'lg' : 'la'} gr" d="M${K.n(X(k))} 84 Q${K.n(X(k) + gap / 2)} 52 ${K.n(X(k + 1))} 84"/>` + K.t(X(k) + gap / 2, 56, por, oro ? 's tg' : 's ta'));
    }
    return h + K.f(c01(fin), K.t(170, 154, fin === 1 ? '1 salto' : `${fin} saltos`, 's tm')) + K.t(170, 188, v.t, 'b ta');
  };
  // Un punto que gira: su altura es el seno.
  const giro = (v, K) => {
    const cx = 96, cy = 112, R = 72, q = K.at(cx, cy, R, v.g), s = Math.sin(v.g * Math.PI / 180), y = cy - R * s;
    let h = K.arc(cx, cy, R, 0, 360, 'lm') + K.l(14, cy, 182, cy, 'lm') + K.l(cx, cy, q[0], q[1], 'la gr') + K.arc(cx, cy, 18, 0, v.g % 360, 'la');
    h += K.f(v.h, K.l(q[0], cy, q[0], q[1], 'lg gr') + K.l(q[0], q[1], 232, y, 'lg d')) + VV.punto(q[0], q[1], 'fA', 6) + K.t(cx, 210, `${Math.round(v.g)}°`, 'b ta');
    h += K.l(240, cy - R, 240, cy + R, 'lm') + K.t(256, cy - R + 4, '1', 's tm', 'start') + K.t(256, cy + 4, '0', 's tm', 'start') + K.t(256, cy + R + 4, '−1', 's tm', 'start');
    h += K.f(v.h, K.r(233, Math.min(cy, y), 14, Math.abs(cy - y), 'fg', 3) + K.t(292, 102, 'seno', 's tm') + K.t(292, 128, K.sig(Math.round(s * 100) / 100 || 0), 'b tg'));
    return h + K.f(v.r, K.l(190, cy - R, 250, cy - R, 'lf d') + K.l(190, cy + R, 250, cy + R, 'lf d') + K.t(292, 30, 'tope: 1', 's tf') + K.t(292, 206, 'fondo: −1', 's tf'));
  };
  // Máquina con límites: lo que puede entrar y lo que puede salir, sobre la recta.
  const entra = (v, K) => {
    const X = x => 40 + (x + 3) * 26;
    let h = K.t(170, 20, v.h, 'ta') + K.r(112, 38, 116, 56, 'fa', 10) + K.t(170, 72, v.r, 'b') + VV.chip(46, 66, v.e, v.m > 0.5 ? 'ff' : 'fc') +
      VV.flecha(88, 66, 108, 66, 'lm', { fluye: true });
    h += K.f(v.m, K.l(90, 40, 104, 54, 'lf gr') + K.l(104, 40, 90, 54, 'lf gr'));
    if (v.s) h += VV.flecha(232, 66, 262, 66, 'la', { fluye: true }) + VV.chip(290, 66, v.s, 'fg');
    h += K.l(26, 142, 332, 142, 'lm');
    for (let i = -3; i <= 8; i++) h += K.l(X(i), 138, X(i), 146, 'lm') + K.t(X(i), 166, K.sig(i), 's tm');
    h += K.f(v.l, K.l(X(v.lo), 142, 332, 142, 'la gr'));
    h += K.f(v.o, K.c(X(7), 142, 7, 'fop') + `<circle class="xl lf gr" cx="${X(7)}" cy="142" r="7"/>`) + K.f(v.c, K.c(X(v.lo), 142, 7, 'fA'));
    for (let i = 0; i <= 8; i++) h += K.f(c01(v.d * 9 - i), K.c(X(i), 142, 6, 'fA'));
    h += K.f(v.z, [0.5, -2].map(x => K.l(X(x) - 6, 120, X(x) + 6, 132, 'lf gr') + K.l(X(x) + 6, 120, X(x) - 6, 132, 'lf gr')).join(''));
    return h + K.t(170, 198, v.t, 'tg');
  };
  // y = 2x − 10 y sus dos cortes.
  const cortes = (v, K) => {
    const X = x => 70 + x * 30, Y = y => 70 - y * 10, p = v.p;
    let h = K.l(30, 70, 316, 70, 'lm') + K.l(70, 10, 70, 194, 'lm') + K.t(320, 62, 'x', 's tm') + K.t(58, 18, 'y', 's tm') + K.t(240, 150, 'y = 2x − 10', 'b ta');
    h += K.f(v.a, K.l(70, 10, 70, 194, 'lg gr') + K.c(X(0), Y(-10), 6, 'fg') + K.t(82, 178, '(0, −10)', 's tg', 'start'));
    h += K.f(v.b, K.l(30, 70, 316, 70, 'lf gr'));
    if (v.l > 0.02) h += K.l(X(0), Y(-10), X(8 * v.l), Y(16 * v.l - 10), 'la gr');
    h += K.f(v.b, VV.punto(X(p), Y(2 * p - 10), 'fF', 5)) + K.f(c01(p - 4), K.t(212, 58, '(5, 0)', 's tf', 'end'));
    return h + K.t(170, 216, v.t, 'ta');
  };

  xpLec('icf-ma-curvas-1', [
    ['Simetría',
      xpMira('dibujo', 'Empecemos por la idea: la parábola es **simétrica** y su vértice está en el medio.', { dib: para, v: { c: 0, e: 0, v: 0 }, alto: 168 }, [
        ['Un chorro sube y baja dibujando esta curva.', {}],
        ['Sale en dos y cae en diez.', { c: 1 }],
        ['El eje está a mitad de camino.', { e: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['Ahí está el punto más alto.', { v: 1 }],
        ['En el eje está dónde; en la altura, cuánto.', {}],
      ], 'El eje está entre dos puntos de igual altura.'),
      xpHaz('fichas', 'Un salto empieza en 1 m y cae en 7 m. Pon el eje y cuánto hay del eje a la caída.', { slots: fila('eje', 'hasta caer'), fichas: ['4', '3', '8', '6', '7'], meta: ['4', '3'], alto: 96, pista: 'Busca la mitad entre 1 y 7.' }, '$\\tfrac{1 + 7}{2} = 4$ y $7 - 4 = 3$.')],
    ['Los ceros',
      xpMira('dibujo', 'Segunda idea: los **ceros** salen de escribirla como **producto**.', { dib: ceros, v: { x: 1.3, a: 0, f: 0, p: 0, c: 0, s: 0 }, alto: 228 }, [
        ['Se busca dónde la altura es cero.', { a: 1, x: 2 }],
        ['Multiplicados dan doce; sumados, siete.', { f: 1, x: 2.5 }],
        ['Un producto es cero si un factor es cero.', { p: 1, x: 3 }],
        ['Por eso hay dos cortes.', { c: 1, x: 4 }],
        ['Cuidado con el signo: x − 3 es cero cuando x vale 3.', { s: 1, x: 3 }],
      ], 'Producto igual a 0: alguno de los dos es 0.'),
      xpHaz('fichas', 'y = (x − 2)(x + 5). Pon los dos ceros, de menor a mayor.', { slots: fila('menor', 'mayor'), fichas: ['−5', '2', '−2', '5', '0'], meta: ['−5', '2'], alto: 96, pista: 'Mira qué x hace 0 cada paréntesis.' }, '$x + 5 = 0$ da $-5$; $x - 2 = 0$ da 2.')],
    ['Máximo o mínimo',
      xpMira('dibujo', 'Tercera idea: el **signo** de x² dice hacia dónde **abre**.', { dib: abre, v: { a: 0.2, i: 0, q: 0, c: 0, m: 0, p: 0 }, alto: 224 }, [
        ['Positivo: abre hacia arriba, hay mínimo.', { a: 2 }],
        ['Negativo: abre hacia abajo, hay máximo.', { a: -2 }],
        ['Aquí, al multiplicar, queda menos p al cuadrado.', { i: 1, q: 1 }],
        ['Sus ceros son cero y cuarenta.', { c: 1 }, '$\\tfrac{0 + 40}{2} = 20$'],
        ['El máximo se halla reemplazando.', { m: 1, p: 20 }, '$20 \\cdot 20 = 400$'],
      ], 'Ceros, mitad y reemplazo.'),
      xpHaz('hoja', 'Subraya la que tiene **máximo**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['y = x² − 9'], ['y = 9 − x²'], ['y = (x + 9)²']], pista: 'Busca el x² negativo.' }, 'Con $-x^2$ abre hacia abajo.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Altura: h = −5t² + 30t. Pon el instante más alto y el instante en que cae.', { slots: fila('más alto (s)', 'cae (s)'), fichas: ['3', '6', '30', '5', '45'], meta: ['3', '6'], alto: 96, pista: 'Vale 0 al salir y al caer.' }, '$-5t(t - 6) = 0$: cae en 6 y el eje es 3.')],
  ], 'Simetría, ceros y signo.');

  xpLec('icf-ma-curvas-2', [
    ['Por lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en una exponencial cada paso **multiplica** por lo mismo.', { dib: expo, v: { n: 0, k: 2, t: 'por 2' }, alto: 176 }, [
        ['Se empieza con cuatro.', {}],
        ['Cada paso duplica lo que hay.', { n: 2 }],
        ['Al principio parece poco.', { n: 3 }],
        ['Después se dispara hacia arriba.', { n: 5 }, '$4 \\cdot 2^5 = 128$'],
        ['Eso no lo hace una recta.', {}],
      ], 'Inicio por base a la x.'),
      xpHaz('fichas', 'y = 5 · 3ˣ. Pon el valor en x = 0 y en x = 2.', { slots: fila('x = 0', 'x = 2'), fichas: ['5', '45', '0', '30', '15'], meta: ['5', '45'], alto: 96, pista: 'Todo número no cero a la cero es 1.' }, '$5 \\cdot 1 = 5$ y $5 \\cdot 9 = 45$.')],
    ['También baja',
      xpMira('dibujo', 'Segunda idea: con base entre **0 y 1** baja, sin llegar a **0**.', { dib: expo, v: { n: 0, k: 0.5, t: 'por 0.5' }, alto: 176 }, [
        ['Hay ciento veintiocho gramos.', {}],
        ['Cada hora queda la mitad.', { n: 1 }],
        ['Y la mitad de la mitad.', { n: 2 }, '$128 \\cdot 0.5^2 = 32$'],
        ['Cada vez baja menos.', { n: 4 }],
        ['Se acerca a cero y no llega.', { n: 5 }],
      ], 'Perder 20 % es quedar con 0.8.'),
      xpHaz('fichas', 'Cada año se pierde el 25 %. Pon por cuánto se multiplica y lo que queda de 80 en un año.', { slots: fila('por', 'queda'), fichas: ['0.75', '60', '0.25', '20', '55'], meta: ['0.75', '60'], alto: 96, pista: 'Piensa en la parte que queda.' }, '$80 \\cdot 0.75 = 60$.')],
    ['El logaritmo',
      xpMira('dibujo', 'Tercera idea: el **logaritmo** pregunta por el **exponente**.', { dib: escalones, v: { n: 0, m: 0, b: 'dos', r: 'base 2: cada salto multiplica', t: '' }, alto: 204 }, [
        ['A qué exponente se eleva dos para dar ocho.', { n: 3, t: 'log₂ 8 = 3' }],
        ['En base diez cuenta los ceros.', { n: 4, b: 'diez', r: 'base 10: cada salto multiplica', t: 'log₁₀ 10 000 = 4' }],
        ['Al multiplicar, los exponentes se suman.', { n: 3, m: 2, b: 'dos', r: 'base 2: cada salto multiplica', t: '3 + 2 = 5' }],
        ['Es la misma cuenta, vista de otro modo.', { t: '8 · 4 = 32 = 2⁵' }],
        ['Por eso sirve para números enormes.', { n: 6, m: 0, b: 'gran', r: 'base 10: cada salto multiplica', t: 'log₁₀ 1 000 000 = 6' }],
      ], 'El logaritmo es el exponente que falta.'),
      xpHaz('fichas', 'Pon log₂ 64 y log₁₀ 100.', { slots: fila('log₂ 64', 'log₁₀ 100'), fichas: ['6', '2', '32', '10', '8'], meta: ['6', '2'], alto: 96, pista: 'Pregunta por el exponente.' }, '$2^6 = 64$ y $10^2 = 100$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un video tiene 100 vistas y se triplica cada día. Subraya el día en que pasa de 2 500.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Día 2'], ['Día 3'], ['Día 8']], pista: 'Multiplica por 3 día tras día.' }, '300, 900, 2 700.')],
  ], 'Multiplicar, bajar sin llegar y buscar el exponente.');

  xpLec('icf-ma-curvas-3', [
    ['Se repite',
      xpMira('dibujo', 'Empecemos por la idea: el **periodo** es lo que tarda en **repetirse**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: '' }, alto: 170 }, [
        ['Este nivel sube y baja.', {}],
        ['De una cresta a la siguiente hay un periodo.', { q: 1 }],
        ['Pasado ese tiempo hace lo mismo.', { t: 'se repite cada 6' }],
        ['De cresta a valle hay medio periodo.', {}],
        ['Con el periodo se sabe lo que pasará.', {}],
      ], 'De cresta a cresta: un periodo.'),
      xpHaz('fichas', 'Un péndulo hace 10 idas y vueltas en 40 s. Pon el periodo y el tiempo de cresta a valle.', { slots: fila('periodo', 'medio'), fichas: ['4', '2', '10', '40', '8'], meta: ['4', '2'], alto: 96, pista: 'Divide el tiempo entre las repeticiones.' }, '$40 \\div 10 = 4$ y la mitad, 2.')],
    ['Centro y amplitud',
      xpMira('dibujo', 'Segunda idea: la **amplitud** se mide desde la **línea media**.', { dib: onda, v: { m: 0, a: 0, q: 0, t: 'de 2 a 10' }, alto: 170 }, [
        ['Va de dos a diez.', {}],
        ['La línea media está en seis.', { m: 1 }, '$\\tfrac{2 + 10}{2} = 6$'],
        ['De ahí al máximo hay cuatro.', { a: 1 }, '$10 - 6 = 4$'],
        ['De mínimo a máximo hay dos amplitudes.', {}],
        ['Se escribe seis más cuatro por el seno.', { t: 'y = 6 + 4 sen(…)' }],
      ], 'Centro más y menos amplitud.'),
      xpHaz('fichas', 'Una onda va de 5 a 25. Pon la línea media y la amplitud.', { slots: fila('media', 'amplitud'), fichas: ['15', '10', '20', '30', '5'], meta: ['15', '10'], alto: 96, pista: 'Busca el centro primero.' }, '$\\tfrac{5 + 25}{2} = 15$ y $25 - 15 = 10$.')],
    ['El seno',
      xpMira('dibujo', 'Tercera idea: el **seno** es la **altura** de un punto que gira: de **−1 a 1**.', { dib: giro, v: { g: 0, h: 0, r: 0 }, alto: 220 }, [
        ['Empieza a la derecha, sin altura.', { h: 1 }],
        ['A los treinta grados sube la mitad.', { g: 30 }],
        ['En lo más alto vale uno.', { g: 90 }],
        ['Abajo vale menos uno.', { g: 270 }],
        ['Nunca pasa de ahí.', { g: 450, r: 1 }],
      ], 'El seno va de −1 a 1.'),
      xpHaz('hoja', 'Subraya el valor que el seno **no** puede tener.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.3'], ['−1'], ['1.2']], pista: 'Va de −1 a 1.' }, '1.2 se sale.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un resorte: y = 8 + 3 sen(…). Pon el máximo y el mínimo.', { slots: fila('máximo', 'mínimo'), fichas: ['11', '5', '8', '3', '24'], meta: ['11', '5'], alto: 96, pista: 'El seno llega a 1 y a −1.' }, '$8 + 3$ y $8 - 3$.')],
  ], 'Periodo, centro con amplitud y seno.');

  xpLec('icf-ma-curvas-4', [
    ['Una sola salida',
      xpMira('dibujo', 'Empecemos por la idea: en una **función** cada entrada tiene **una sola** salida.', { dib: maq, v: { r: '2x + 1', x: 3, y: 7, s: 0, t: '' }, alto: 146 }, [
        ['A la máquina entra un tres.', {}],
        ['Sale un siete, siempre.', { s: 1 }, '$2 \\cdot 3 + 1 = 7$'],
        ['Dos entradas pueden dar la misma salida.', { r: 'x²', x: -3, y: 9, t: '3 y −3 dan 9' }],
        ['Pero una entrada no puede dar dos.', { t: 'una entrada, una salida' }],
        ['Si da dos, no es función.', {}],
      ], 'Una entrada, una salida.'),
      xpHaz('hoja', 'Subraya la que **no** es función.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(1, 5), (2, 5)'], ['(3, 1), (3, 2)'], ['(0, 0), (4, 8)']], pista: 'Busca una entrada repetida.' }, 'El 3 tiene dos salidas.')],
    ['Dominio y rango',
      xpMira('dibujo', 'Segunda idea: **dominio**, lo que puede entrar; **rango**, lo que puede salir.', { dib: entra, v: { h: 'dominio: lo que puede entrar', r: '1 ÷ (x − 7)', e: 'x = 5', s: '', m: 0, lo: -3, l: 0, o: 0, c: 0, d: 0, z: 0, t: '' }, alto: 208 }, [
        ['No se puede dividir entre cero.', { e: 'x = 7', m: 1, l: 1, o: 1, t: 'x = 7 no entra' }],
        ['Ni sacar raíz cuadrada de un negativo.', { r: '√(x − 1)', e: 'x = 0', lo: 1, o: 0, c: 1, t: 'entran desde 1' }],
        ['Un cuadrado nunca es negativo.', { h: 'rango: lo que puede salir', r: 'x²', e: 'x = −1', s: '1', m: 0, lo: 0, t: 'salen desde 0' }],
        ['El contexto también pone límites.', { h: 'el contexto pone límites', r: 'boletas', e: '0, 1, 2…', s: '', l: 0, c: 0, d: 1, t: 'solo 0, 1, 2, 3…' }],
        ['No hay media boleta ni menos dos.', { z: 1, t: 'ni media boleta ni −2' }],
      ], 'Entra: dominio. Sale: rango.'),
      xpHaz('hoja', 'Subraya el valor que **no** puede entrar en 8 ÷ (x + 2).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['−2'], ['0'], ['2']], pista: 'Busca cuál hace 0 el denominador.' }, '$-2 + 2 = 0$.')],
    ['Cortes',
      xpMira('dibujo', 'Tercera idea: sobre un eje, la **otra** coordenada es **0**.', { dib: cortes, v: { l: 0, a: 0, b: 0, p: 0, t: '' }, alto: 226 }, [
        ['Tomemos y igual a dos x menos diez.', { l: 1 }],
        ['En el eje y, la x es cero.', { a: 1, t: 'eje y: x = 0' }, '$2 \\cdot 0 - 10 = -10$'],
        ['En el eje x, la y es cero.', { b: 1, p: 2.5, t: 'eje x: y = 0' }, '$0 = 2x - 10$'],
        ['Se despeja: x es cinco.', { p: 5 }],
        ['Son dos cuentas distintas, una por eje.', { t: 'x = 0 da un corte; y = 0, el otro' }],
      ], 'Eje y: x = 0. Eje x: y = 0.'),
      xpHaz('fichas', 'y = 3x + 12. Pon el corte con el eje y y con el eje x.', { slots: fila('eje y', 'eje x'), fichas: ['12', '−4', '4', '3', '−12'], meta: ['12', '−4'], alto: 96, pista: 'Cambia por 0 la x y después la y.' }, 'Con $x = 0$, 12; con $y = 0$, $-4$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un taxi cobra 5 + 2k (miles) por k kilómetros, hasta 30 km. Subraya el **rango**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['De 0 a 30'], ['De 0 a 65'], ['De 5 a 65']], pista: 'Halla el menor y el mayor cobro.' }, 'Con 0 km, 5; con 30, 65.')],
  ], 'Una salida, lo que entra y sale, y los cortes.');
}
;
//#archivo js/explora-icf-ma-10-pasos.js
// Preicfes · Matemáticas, mundo 10 «Funciones que Curvan», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano, las
// potencias y lo que se repite hasta las gráficas, tablas y expresiones que el examen pide reconocer.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const curva = (K, f, X, Y, a, b, cls = 'la gr') => K.pl(Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return [X(x), Y(f(x))]; }), cls);
  // Puntos de y = x²: aparecen n de la lista; c une la curva.
  const PX = [0, 1, 2, 3, -1, -2, -3];
  const cuadrado = (v, K) => {
    const X = x => 170 + x * 40, Y = y => 170 - y * 16;
    let h = K.l(40, Y(0), 300, Y(0), 'lm') + K.l(170, 16, 170, Y(0), 'lm');
    for (let i = -3; i <= 3; i++) if (i) h += K.t(X(i), Y(0) + 16, String(i).replace('-', '−'), 's tm');
    h += K.f(v.c, curva(K, x => x * x, X, Y, -3, 3));
    PX.slice(0, Math.round(v.n)).forEach(x => { h += K.c(X(x), Y(x * x), 5, 'fF') + K.t(X(x) + (x < 0 ? -9 : 9), Y(x * x) - 6, x * x, 's', x < 0 ? 'end' : 'start'); });
    return h;
  };
  // Balón h = −t² + 8t: c los ceros, e el eje, v el vértice.
  const balon = (v, K) => {
    const X = t => 40 + t * 30, Y = h => 160 - h * 8;
    return K.l(30, 160, 300, 160, 'lm') + curva(K, t => -t * t + 8 * t, X, Y, 0, 8) +
      K.f(v.c, K.c(X(0), 160, 5, 'fF') + K.c(X(8), 160, 5, 'fF') + K.t(X(0), 178, '0 s', 's') + K.t(X(8), 178, '8 s', 's')) +
      K.f(v.e, K.l(X(4), 26, X(4), 160, 'lg d') + K.t(X(4), 178, '4 s', 's tg')) +
      K.f(v.v, K.c(X(4), Y(16), 6, 'fg') + K.t(X(4) + 12, Y(16) + 4, '16 m', 'b', 'start'));
  };
  // Cuatro gráficas pequeñas (altura contra tiempo, en 0..1); n: rótulo de cada una.
  const GR = [t => 3.6 * t * (1 - t), t => 0.3 + 2.1 * t - 2.4 * t * t, t => 0.3 - t + 1.2 * t * t, t => 0.3 - 0.3 * t];
  const graficas = (v, K) => GR.map((f, i) => {
    const ox = 14 + (i % 2) * 166, oy = 10 + Math.floor(i / 2) * 92, X = t => ox + 20 + t * 126, Y = h => oy + 72 - h * 60;
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.l(ox + 20, oy + 72, ox + 150, oy + 72, 'lm') + K.l(ox + 20, oy + 8, ox + 20, oy + 72, 'lm') +
      curva(K, f, X, Y, 0, 1) + K.t(ox + 14, oy + 24, 'ABCD'[i], 'b') + K.t(ox + 148, oy + 20, (v.n || [])[i] || '', 's tm', 'end');
  }).join('') + K.t(170, 206, v.t || '', 'ta');
  // Rueda de radio 10 m (70 px): cabina en el ángulo g; h dibuja su altura sobre el centro.
  const rueda = (v, K) => {
    const q = K.at(110, 100, 70, v.g);
    return K.arc(110, 100, 70, 0, 360, 'lm') + K.l(30, 100, 290, 100, 'lr') + K.l(110, 100, q[0], q[1], 'la gr') + K.c(q[0], q[1], 8, 'fa') +
      K.f(v.h, K.l(q[0], q[1], q[0], 100, 'lg d')) + K.l(250, 100, 250, q[1], 'lo gr') + K.c(250, q[1], 5, 'fF') + K.t(262, q[1] + 4, v.r || '', 's', 'start') +
      K.t(110, 190, v.t || '', 'ta');
  };
  // Marea y = 3 + 2 sen(2πt/12), de 0 a 12 h: m línea media, a amplitud, h medio periodo, q periodo.
  const marea = (v, K) => {
    const X = t => 30 + t * 22, Y = y => 150 - y * 22;
    return K.l(30, 150, 300, 150, 'lm') + [0, 3, 6, 9, 12].map(t => K.t(X(t), 166, `${t} h`, 's tm')).join('') + curva(K, t => 3 + 2 * Math.sin(t * Math.PI / 6), X, Y, 0, 12) +
      K.f(v.m, K.l(30, Y(3), 300, Y(3), 'lg d') + K.t(306, Y(3) + 4, '3', 's tg', 'start')) +
      K.f(v.a, K.l(X(3), Y(3), X(3), Y(5), 'lo gr') + K.t(X(3) + 8, Y(4) + 4, '2', 's', 'start')) +
      K.f(v.h, K.l(X(3), 22, X(9), 22, 'lg') + K.t(X(6), 16, 'medio periodo: 6 h', 's tg')) +
      K.f(v.q, K.l(X(0), 34, X(12), 34, 'la') + K.t(X(6), 46, 'periodo: 12 h', 's ta'));
  };
  // Máquina: entra x, sale y con la regla r.
  const maq = (v, K) => K.r(120, 40, 100, 60, 'fa', 8) + K.t(170, 76, v.r || '', 'b') + K.ar(40, 70, 112, 70, 'gr') + K.ar(228, 70, 300, 70, 'gr') +
    K.t(70, 60, String(Math.round(v.x)), 'b') + K.f(v.s, K.t(268, 60, String(Math.round(v.y)), 'b')) + K.t(170, 132, v.t || '', 'ta');
  // Tanque V = 500 − 25t: e el inicio, c el final, d el dominio y el rango.
  const tanque = (v, K) => {
    const X = t => 50 + t * 12, Y = q => 160 - q * 0.26;
    return K.l(50, 160, 300, 160, 'lm') + K.l(50, 20, 50, 160, 'lm') + K.l(X(0), Y(500), X(20), Y(0), 'la gr') +
      K.f(v.e, K.c(X(0), Y(500), 6, 'fF') + K.t(34, Y(500) + 4, '500 L', 's tm', 'end')) +
      K.f(v.c, K.c(X(20), Y(0), 6, 'fF') + K.t(X(20), 178, '20 min', 's tm')) +
      K.f(v.d, K.l(X(0), 188, X(20), 188, 'lo gr') + K.t(X(10), 204, 'dominio: 0 a 20 min', 's') + K.l(42, Y(0), 42, Y(500), 'lg gr') + K.t(150, 40, 'rango: 0 a 500 L', 's tg'));
  };
  // Una bacteria que se parte en dos cada hora: cada hija sale del lugar de su madre.
  const bacterias = (v, K) => {
    const X = (L, i) => 76 + (i + 0.5) * 232 / 2 ** L, Y = L => 28 + L * 48;
    let h = '';
    for (let L = 0; L <= 3; L++) {
      const f = L ? Math.max(0, Math.min(1, v.h - L + 1)) : 1;
      if (f <= 0.01) continue;
      let g = K.t(14, Y(L) + 4, `hora ${L}`, 's tm', 'start') + K.t(326, Y(L) + 5, 2 ** L, 'b ta', 'end');
      for (let i = 0; i < 2 ** L; i++) {
        const mx = L ? X(L - 1, Math.floor(i / 2)) : X(0, 0), my = L ? Y(L - 1) : Y(0), x = K.lerp(mx, X(L, i), f), y = K.lerp(my, Y(L), f);
        if (L) g += K.l(mx, my + 12, x, y - 12, 'lm');
        g += `<g class="xv-flota" style="--xd:${K.n(-((i * 7 + L) % 9) / 3)}s">${K.c(x, y, 11, L % 2 ? 'fg' : 'fa')}${K.c(x - 3, y - 2, 2.5, 'fk')}</g>`;
      }
      h += K.f(f, g);
    }
    return h + K.f(v.f, K.t(176, 218, 'y = 2', 'b ta', 'end') + K.t(179, 208, 't', 'tg', 'start'));
  };
  // Dos tablas en barras: sumar lo mismo frente a multiplicar por lo mismo; z aleja la vista hasta el paso 10.
  const crecen = (v, K) => {
    const esc = K.lerp(3.4, 0.066, v.z), base = 150;
    let h = K.t(86, 18, v.a > 0.5 ? 'A: lineal' : 'tabla A', 'ta') + K.t(244, 18, v.b > 0.5 ? 'B: exponencial' : 'tabla B', 'tg');
    [[[3, 6, 9, 12, 30], 12, 'fa', v.a, '+3', 's ta'], [[3, 6, 12, 24, 1536], 182, 'fg', v.b, '×2', 's tg']].forEach(([d, x0, tono, ver, op, cls]) => {
      h += K.l(x0 - 4, base, x0 + 142, base, 'lm');
      d.forEach((q, i) => {
        const f = i < 4 ? Math.max(0, Math.min(1, v.n - i)) : v.z, x = x0 + i * 29, alto = Math.min(q * esc * f, 102);
        h += K.f(f, K.r(x, base - alto, 22, alto, tono, Math.min(3, alto / 2)) + K.t(x + 11, base - alto - 6, q > 999 ? '1 536' : q, 's'));
        if (i < 3) h += K.f(ver * Math.max(0, Math.min(1, v.n - i - 1)), K.t(x + 25.5, 170, op, cls));
      });
      h += K.f(v.z, K.t(x0 + 127, 188, 'paso 10', 's tm'));
    });
    return h + K.t(170, 210, v.t, 'ta');
  };

  xpAmplia('icf-ma-curvas-1', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: el plano y el cuadrado',
        xpMira('dibujo', 'Antes de la parábola: cada punto del plano es una pareja (x, y), y **x²** es x por x.', { dib: cuadrado, v: { n: 0, c: 0 }, alto: 192 }, [
          ['En «Pendiente como razón de cambio» viste que en una recta y sube siempre lo mismo.', {}],
          ['Cada punto es una pareja: cuánto a la derecha y cuánto arriba.', { n: 1 }],
          ['Si y es x por x, con uno da uno y con dos da cuatro.', { n: 3 }, '$1^2 = 1, \\; 2^2 = 4$'],
          ['Los saltos crecen: uno, tres, cinco. No es una recta.', { n: 4 }, '$3^2 = 9$'],
          ['Con negativos da lo mismo: menos dos al cuadrado es cuatro.', { n: 7 }, '$(-2)^2 = 4$'],
          ['Al unir los puntos sale una parábola, simétrica, con su punto más bajo en el centro.', { n: 7, c: 1 }],
        ], 'En y = x² los saltos crecen y la curva es simétrica.'),
        xpHaz('fichas', 'Para $y = x^2$, pon el valor de y cuando $x = 4$ y cuando $x = -5$.', { slots: fila('x = 4', 'x = −5'), fichas: ['16', '25', '8', '−25', '10'], meta: ['16', '25'], alto: 96, pista: 'Multiplica el número por sí mismo; menos por menos da más.' }, '$4 \\cdot 4 = 16$ y $(-5)(-5) = 25$.')],
    ],
    despues: [
      ['Más difícil: tiempo o altura',
        xpMira('dibujo', 'De la misma curva se preguntan **tres** cosas distintas. Un balón: $h = -t^2 + 8t$, en metros y segundos.', { dib: balon, v: { c: 0, e: 0, v: 0 }, alto: 186 }, [
          ['El balón sale del suelo y vuelve a él a los ocho segundos.', { c: 1 }, '$-t(t - 8) = 0$'],
          ['Sube durante la mitad del tiempo: cuatro segundos.', { e: 1 }],
          ['La altura máxima se halla reemplazando ese tiempo.', { v: 1 }, '$-16 + 32 = 16$'],
          ['Trampa: dar el 4 cuando piden la altura, o el 16 cuando piden el tiempo.', {}],
          ['Mira siempre qué pide y en qué unidad: metros o segundos.', {}],
        ], 'Ceros: cuándo sale y cae. Mitad: cuándo está arriba. Reemplazo: qué tan alto.'),
        xpHaz('fichas', 'Una pelota: $h = -2t^2 + 12t$, en metros y segundos. Pon el tiempo de la altura máxima y esa altura.', { slots: fila('tiempo (s)', 'altura (m)'), fichas: ['3', '18', '6', '36', '12'], meta: ['3', '18'], alto: 96, pista: 'Busca los ceros, toma la mitad y reemplaza.' }, 'Ceros 0 y 6; en $t = 3$: $-18 + 36 = 18$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una piedra se lanza hacia arriba desde un puente de 15 m y cae al río. ¿Qué gráfica de altura contra tiempo la representa?', { dib: graficas, v: { n: ['', '', '', ''], t: '' }, alto: 214 }, [
        ['La piedra sale de 15 m: la gráfica debe empezar arriba del suelo.', { t: 'empieza en 15 m' }],
        ['Esta sube y baja, pero empieza en cero: punto de partida malo.', { n: ['partida mala', '', '', ''] }],
        ['Esta abre hacia arriba: la piedra no baja primero.', { n: ['partida mala', '', 'forma mala', ''] }],
        ['Esta es una recta: la piedra no baja siempre igual.', { n: ['partida mala', '', 'forma mala', 'es recta'] }],
        ['Esta empieza en 15, sube, frena y cae: sirve.', { n: ['partida mala', 'sirve', 'forma mala', 'es recta'] }],
      ], 'En una gráfica mira el punto de partida, la forma y el final.'),
      xpHaz('hoja', 'Un dron despega de una terraza de 10 m, sube un rato y luego baja hasta el suelo. Subraya la descripción de su gráfica.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Empieza en 0, sube y vuelve a 0.'], ['Empieza en 10, sube y termina en 0.'], ['Empieza en 10 y baja siempre.'], ['Empieza en 10, baja y luego sube.']], pista: 'Revisa dónde empieza, qué hace primero y dónde termina.' }, 'Parte de 10, sube primero y termina en el suelo.')],
    cierre: 'x² da saltos que crecen y una curva simétrica; mira partida, forma y si piden tiempo o altura.',
  });

  xpAmplia('icf-ma-curvas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: qué es una potencia',
        xpMira('dibujo', 'Una **potencia** es una multiplicación repetida: la **base** se multiplica tantas veces como dice el **exponente**.', { dib: bacterias, v: { h: 0, f: 0 }, alto: 228 }, [
          ['En «Interés simple y compuesto» viste que el compuesto multiplica cada año.', {}],
          ['Una bacteria se parte en dos cada hora: a la hora uno hay dos.', { h: 1 }],
          ['A la hora dos, cada una se parte otra vez: cuatro.', { h: 2 }, '$2 \\cdot 2 = 4$'],
          ['A la hora tres hay ocho: dos multiplicado tres veces.', { h: 3 }, '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$'],
          ['La base es el dos; el exponente, las horas. Se escribe y = 2 a la t.', { f: 1 }, '$y = 2^t$'],
        ], 'Base: lo que se multiplica. Exponente: cuántas veces.'),
        xpHaz('fichas', 'Pon el valor de $5^3$ y el de $2^6$.', { slots: fila('5³', '2⁶'), fichas: ['125', '64', '15', '12', '32'], meta: ['125', '64'], alto: 96, pista: 'Multiplica la base por sí misma tantas veces como diga el exponente.' }, '$5 \\cdot 5 \\cdot 5 = 125$ y $2^6 = 64$.')],
    ],
    despues: [
      ['Más difícil: ¿lineal o exponencial?',
        xpMira('dibujo', 'Al comienzo una tabla lineal y una exponencial se parecen. Para distinguirlas, **resta** o **divide** datos seguidos.', { dib: crecen, v: { n: 0, a: 0, b: 0, z: 0, t: '' }, alto: 218 }, [
          ['Las dos empiezan en tres y siguen en seis.', { n: 2 }],
          ['En A las diferencias son siempre tres: es lineal.', { n: 4, a: 1 }],
          ['En B cada dato entre el anterior da siempre dos: es exponencial.', { b: 1 }],
          ['En el paso diez, A va en 30 y B ya pasa de 1 500.', { z: 1 }, '$3 \\cdot 2^9 = 1\\,536$'],
          ['Diferencia constante: lineal. Cociente constante: exponencial.', { t: 'resta o divide datos seguidos' }],
        ], 'Resta: si da igual, es lineal. Divide: si da igual, es exponencial.'),
        xpHaz('hoja', 'Subraya la tabla que crece de forma **exponencial**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['5, 10, 15, 20'], ['5, 15, 45, 135'], ['5, 8, 11, 14']], pista: 'Divide cada número entre el anterior.' }, 'Cada dato es el anterior por 3.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lago tiene 400 peces y cada año pierde el 25 % de los que hay. ¿Qué expresión da los peces después de t años?', { letras: ['A', 'B', 'C', 'D'], paras: [['400 · 0.25ᵗ'], ['400 − 0.25t'], ['400 · 0.75ᵗ'], ['0.75 · 400t']] }, [
        ['Pierde un cuarto cada año: queda el 75 % de lo que había.', {}, '$1 - 0.25 = 0.75$'],
        ['Esta multiplica por lo que se pierde, no por lo que queda.', { luz: [0], nota: { 0: 'tasa, no lo que queda' } }],
        ['Esta resta siempre lo mismo: sería una recta.', { luz: [1], nota: { 1: 'lineal' } }],
        ['Esta pone la t multiplicando: crecería en vez de bajar.', { luz: [3], nota: { 3: 'crece' } }],
        ['Esta multiplica cada año por 0.75: sirve.', { luz: [2], nota: { 2: 'sirve' } }, '$400 \\cdot 0.75 = 300$'],
      ], 'En la base va lo que queda: 1 menos la pérdida.'),
      xpHaz('hoja', 'Un carro de 60 millones pierde el 15 % de su valor cada año. Subraya su valor, en millones, después de t años.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['60 · 0.15ᵗ'], ['60 − 0.15t'], ['60 · 1.15ᵗ'], ['60 · 0.85ᵗ']], pista: 'Piensa en el porcentaje que queda, no en el que se pierde.' }, 'Queda el 85 % cada año: $60 \\cdot 0.85^t$.')],
    cierre: 'Exponencial multiplica por lo mismo: divide datos seguidos y pon en la base lo que queda.',
  });

  xpAmplia('icf-ma-curvas-3', {
    conecta: 'icf-ma-forma-4',
    desde: [
      ['Desde cero: lo que se repite',
        xpMira('dibujo', 'Algo es **periódico** si se repite igual cada cierto tiempo, como un semáforo o una rueda de chicago.', { dib: rueda, v: { g: 0, h: 0, r: '', t: '' }, alto: 200 }, [
          ['En «Razones trigonométricas» viste que el seno es el cateto opuesto sobre la hipotenusa.', {}],
          ['Una cabina da vueltas en una rueda de 10 m de radio.', { g: 90, r: '10 m', t: 'arriba: 10 m sobre el centro' }],
          ['Su altura sobre el centro es el radio por el seno del ángulo.', { g: 30, h: 1, r: '5 m', t: 'a 30°: 10 · sen 30°' }, '$10 \\cdot 0.5 = 5$'],
          ['Abajo del centro, la altura es negativa.', { g: 270, h: 0, r: '−10 m', t: 'abajo: −10 m' }],
          ['Al completar la vuelta todo se repite: eso es un periodo.', { g: 360, r: '0 m', t: 'una vuelta: un periodo' }],
        ], 'Lo periódico se repite; la altura en una rueda es radio por seno.'),
        xpHaz('fichas', 'Una rueda tiene radio 8 m. Pon la altura de la cabina sobre el centro a 90° y a 30°.', { slots: fila('a 90°', 'a 30°'), fichas: ['8', '4', '−8', '0', '16'], meta: ['8', '4'], alto: 96, pista: 'A 90° está en lo más alto; el seno de 30° es la mitad.' }, '$8 \\cdot 1 = 8$ y $8 \\cdot 0.5 = 4$.')],
    ],
    despues: [
      ['Más difícil: leer una marea',
        xpMira('dibujo', 'Una tabla de mareas da la altura del agua cada tres horas: 3, 5, 3, 1 y 3 m. De ahí salen centro, amplitud y periodo.', { dib: marea, v: { m: 0, a: 0, h: 0, q: 0 }, alto: 176 }, [
          ['Va de uno a cinco metros: la línea media es tres.', { m: 1 }, '$\\tfrac{1 + 5}{2} = 3$'],
          ['La amplitud es dos, no cuatro: se mide desde el medio.', { a: 1 }, '$5 - 3 = 2$'],
          ['De la marea alta a la baja pasan seis horas: es medio periodo.', { h: 1 }],
          ['El periodo completo es de doce horas.', { q: 1 }],
          ['Trampa: dar el seis como periodo o el cuatro como amplitud.', {}],
        ], 'Amplitud desde el centro; de alto a bajo es medio periodo.'),
        xpHaz('fichas', 'Una boya sube y baja entre 2 m y 8 m y tarda 5 s de lo más alto a lo más bajo. Pon la amplitud y el periodo.', { slots: fila('amplitud', 'periodo (s)'), fichas: ['3', '10', '6', '5', '2.5'], meta: ['3', '10'], alto: 96, pista: 'El centro es 5; de arriba a abajo es medio periodo.' }, '$8 - 5 = 3$ y $2 \\cdot 5 = 10$ s.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un cuarto frío oscila entre −4 °C y 6 °C y repite su ciclo cada 8 horas. ¿Qué expresión lo describe?', { letras: ['A', 'B', 'C', 'D'], paras: [['T = 1 + 5 · sen(…), periodo 8 h'], ['T = 1 + 10 · sen(…), periodo 8 h'], ['T = 2 + 4 · sen(…), periodo 8 h'], ['T = 1 + 5 · sen(…), periodo 4 h']] }, [
        ['Primero el centro: la mitad entre menos cuatro y seis es uno.', {}, '$\\tfrac{-4 + 6}{2} = 1$'],
        ['La amplitud va del centro al máximo: cinco.', {}, '$6 - 1 = 5$'],
        ['Esta usa todo el rango como amplitud: llegaría a once.', { luz: [1], nota: { 1: 'rango, no amplitud' } }],
        ['Esta tiene el centro mal: no baja hasta menos cuatro.', { luz: [2], nota: { 2: 'centro malo' } }, '$2 - 4 = -2$'],
        ['Esta tiene centro y amplitud bien, pero el periodo a la mitad.', { luz: [3], nota: { 3: 'medio periodo' } }],
        ['Esta cumple las tres cosas: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Revisa centro, amplitud y periodo, una cosa a la vez.'),
      xpHaz('hoja', 'El brillo de una luz va de 20 a 80 y se repite cada 2 s. Subraya la expresión que lo describe.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['B = 50 + 60 · sen(…), periodo 2 s'], ['B = 50 + 30 · sen(…), periodo 1 s'], ['B = 50 + 30 · sen(…), periodo 2 s'], ['B = 30 + 50 · sen(…), periodo 2 s']], pista: 'Halla el centro y luego la distancia del centro al máximo.' }, 'Centro 50, amplitud 30 y periodo 2 s.')],
    cierre: 'Lo periódico se repite: centro a la mitad, amplitud desde el centro y periodo de cresta a cresta.',
  });

  xpAmplia('icf-ma-curvas-4', {
    conecta: 'icf-ma-curvas-1',
    desde: [
      ['Desde cero: entrada y salida',
        xpMira('dibujo', 'Una **función** es una regla, como una máquina: le entra un número y le sale otro.', { dib: maq, v: { r: 'x + 3', x: 2, y: 5, s: 0, t: '' }, alto: 146 }, [
          ['En «Cuadráticas» hallaste alturas reemplazando el tiempo en una fórmula.', {}],
          ['La regla de esta máquina es sumar tres.', { t: 'regla: sumar 3' }],
          ['Si entra dos, sale cinco.', { s: 1, t: 'entra 2, sale 5' }, '$2 + 3 = 5$'],
          ['La entrada se llama x y la salida, y.', { t: 'x entra, y sale' }],
          ['Cada pareja es un punto del plano: aquí, el (2, 5).', { t: 'punto (2, 5)' }],
        ], 'Una función toma una entrada x y da una salida y.'),
        xpHaz('fichas', 'La regla es «el doble menos uno». Pon la salida cuando entra 4 y cuando entra 0.', { slots: fila('entra 4', 'entra 0'), fichas: ['7', '−1', '8', '1', '3'], meta: ['7', '−1'], alto: 96, pista: 'Primero el doble y después quita uno.' }, '$2 \\cdot 4 - 1 = 7$ y $2 \\cdot 0 - 1 = -1$.')],
    ],
    despues: [
      ['Más difícil: el contexto pone límites',
        xpMira('dibujo', 'En un problema real, la fórmula vale **solo mientras tenga sentido**. Un tanque: $V = 500 - 25t$.', { dib: tanque, v: { e: 0, c: 0, d: 0 }, alto: 212 }, [
          ['Un tanque de 500 litros pierde 25 litros por minuto.', {}],
          ['El tiempo no puede ser negativo: empieza en cero, con 500 litros.', { e: 1 }],
          ['Se vacía cuando V es cero: a los veinte minutos.', { c: 1 }, '$500 \\div 25 = 20$'],
          ['Dominio: de 0 a 20 minutos. Rango: de 0 a 500 litros.', { d: 1 }],
          ['Trampa: dar minutos cuando piden el rango, que va en litros.', {}],
        ], 'Dominio en la unidad de lo que entra; rango en la de lo que sale.'),
        xpHaz('fichas', 'Un celular tiene 80 % de batería y gasta 4 % por hora. Pon cuántas horas dura y el mayor valor del rango.', { slots: fila('horas', 'mayor %'), fichas: ['20', '80', '100', '4', '16'], meta: ['20', '80'], alto: 96, pista: 'Divide la batería entre lo que gasta en una hora.' }, '$80 \\div 4 = 20$ h; la batería va de 0 a 80 %.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para $f(x) = (x - 1)(x - 5)$, ¿qué afirmación es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Corta el eje x en −1 y en −5.'], ['Corta el eje y en 5.'], ['Su valor mínimo es 5.'], ['Corta el eje x en 1 y en 5, y el eje y en −5.']] }, [
        ['Con y igual a cero salen los cortes con el eje x: uno y cinco.', {}, '$x - 1 = 0 \\; o \\; x - 5 = 0$'],
        ['Con x igual a cero sale el corte con el eje y.', {}, '$(-1)(-5) = 5$'],
        ['Esta cambia los signos de los ceros.', { luz: [0], nota: { 0: 'signos' } }],
        ['Esta confunde el corte con el eje y con el punto más bajo.', { luz: [2], nota: { 2: 'mínimo −4' } }, '$f(3) = 2 \\cdot (-2) = -4$'],
        ['Esta tiene los ceros bien y el corte con y mal: media verdad.', { luz: [3], nota: { 3: 'media verdad' } }],
        ['Corta el eje y en cinco: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Eje x: y = 0. Eje y: x = 0. Una opción a medias es falsa.'),
      xpHaz('hoja', '$g(x) = 2x - 8$, con x entre 0 y 10. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Corta el eje x en 8.'], ['Su rango va de −8 a 12.'], ['Su dominio va de −8 a 12.'], ['Corta el eje y en 4.']], pista: 'Calcula g en los bordes del dominio y donde vale cero.' }, '$g(0) = -8$ y $g(10) = 12$.')],
    cierre: 'Una salida por entrada; dominio lo que entra, rango lo que sale, y cada corte con su cero.',
  });
}
;
//#archivo js/explora-icf-ma-11.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U, red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const L = [[1, 1], [3, 1], [1, 3]], poli = (K, ps, c) => K.p(ps.map(([a, b]) => [X(a), Y(b)]), c);
  // Triángulo y su imagen: t traslada, e refleja en y, g gira, k amplía.
  const mov = (v, K) => { const q = v.g * Math.PI / 180, f = ([a, b]) => { let m = a * v.k + v.dx, n = b * v.k + v.dy; m *= v.e; return [m * Math.cos(q) - n * Math.sin(q), m * Math.sin(q) + n * Math.cos(q)]; }; return red(K) + poli(K, L, 'fa') + poli(K, L.map(f), 'fg') + K.t(170, 204, v.t, 'ta'); };
  // Torres vistas.
  const H = [[1, 2], [3, 1]];
  const torres = (v, K) => { let s = ''; for (let r = 1; r >= 0; r--) for (let c = 1; c >= 0; c--) for (let z = 0; z < H[r][c]; z++) s += K.caja(K.iso([96, 150], 26, c, r, z), 26, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); return s + K.f(v.f, [3, 2].map((n, c) => Array.from({ length: n }, (_, z) => K.r(232 + c * 32, 130 - z * 32, 30, 30, 'fa', 2)).join('')).join('') + K.t(263, 182, 'de frente', 's ta')) + K.t(170, 202, v.t, 'ta'); };
  // Tira de cuatro y dos tapas; d enciende las opuestas.
  const CE = [['1', 1, 1], ['2', 2, 1], ['3', 3, 1], ['4', 4, 1], ['5', 2, 0], ['6', 2, 2]], molde = (v, K) => CE.map(([t, c, f], i) => { const par = [0, 2].includes(i) ? v.a : [1, 3].includes(i) ? v.b : v.c; return K.r(40 + c * 46, 14 + f * 46, 44, 44, par > 0.5 ? (i < 2 || i === 4 || i > 0 ? ['fa', 'fg', 'fa', 'fg', 'ff', 'ff'][i] : 'fc') : 'fc', 3) + K.t(62 + c * 46, 42 + f * 46, t, 'b'); }).join('') + K.t(170, 176, v.t, 'ta');
  // Plano polar: giro g y pasos r.
  const polar = (v, K) => { const q = K.at(150, 100, v.r * 24, v.g); return [1, 2, 3].map(i => K.arc(150, 100, i * 24, 0, 360, 'lr')).join('') + K.l(70, 100, 260, 100, 'lm') + K.l(150, 20, 150, 180, 'lm') + K.arc(150, 100, 18, 0, Math.max(0.3, v.g), 'lo gr') + K.l(150, 100, ...q, 'la gr') + K.c(...q, 6, 'fF') + K.t(170, 202, v.t, 'ta'); };
  // Cuatro cuerpos y sus moldes: las piezas se abren desde la base.
  const desarrollos = (v, K) => {
    const fin = v.ok > 0.5, rot = (x, y, s, f) => K.t(x, y, s, f > 0.5 ? (fin ? 's tg' : 's ta') : 's tm');
    let h = rot(85, 112, fin ? 'prisma: 5 caras' : v.a > 0.5 ? 'prisma: 3 rectángulos' : 'prisma', v.a) +
      rot(255, 112, fin ? 'pirámide: 5 caras' : v.b > 0.5 ? 'pirámide: 4 triángulos' : 'pirámide', v.b) +
      rot(85, 232, fin ? 'cilindro: 3 piezas' : v.c > 0.5 ? 'cilindro: 2 círculos' : 'cilindro', v.c) +
      rot(255, 232, fin ? 'cono: 2 piezas' : v.d > 0.5 ? 'cono: 1 sector' : 'cono', v.d);
    const a = v.a, w = 30 * a;
    h += K.f(a, K.r(70 - w, 34, 30, 36, 'fa', 2) + K.r(70 + w, 34, 30, 36, 'fa', 2) + K.r(70, 34, 30, 36, 'fa', 2) +
      K.p([[70, 34], [100, 34], [85, 34 - 26 * a]], 'fg') + K.p([[70, 70], [100, 70], [85, 70 + 26 * a]], 'fg'));
    const b = 26 * v.b;
    h += K.f(v.b, K.p([[237, 36], [273, 36], [255, 36 - b]], 'fa') + K.p([[237, 72], [273, 72], [255, 72 + b]], 'fa') +
      K.p([[237, 36], [237, 72], [237 - b, 54]], 'fa') + K.p([[273, 36], [273, 72], [273 + b, 54]], 'fa') + K.r(237, 36, 36, 36, 'fg', 0));
    const c = v.c;
    h += K.f(c, K.c(85, 163 - 26 * c, 13, 'fg') + K.c(85, 171 + 26 * c, 13, 'fg') + K.r(44, 150, 82, 34, 'fa', 2));
    const d = v.d;
    h += K.f(d, K.sec(255, 130, 54, 270 - 60 * d, 270 + 60 * d, 'fa') + K.c(255, 166 + 36 * d, 18, 'fg'));
    return h;
  };
  // Dos puntos: se resta para hallar los lados y se promedia para el medio.
  const restas = (v, K) => {
    const X = x => 36 + x * 18, Y = y => 220 - y * 18;   // la misma escala en los dos ejes
    let h = '';
    for (let i = 1; i <= 9; i++) h += K.l(X(i), Y(0), X(i), Y(11), 'ls');
    for (let j = 1; j <= 11; j++) h += K.l(X(0), Y(j), X(9), Y(j), 'ls');
    h += K.l(X(0), Y(0), X(9) + 6, Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(11) - 6, 'lm');
    const c = v.c;
    h += K.f(c, K.l(X(1), Y(2), X(1 + 6 * c), Y(2), 'la gr') + K.l(X(7), Y(2), X(7), Y(2 + 8 * c), 'lg gr') + K.t(X(4), Y(2) + 17, '6', 'b ta') + K.t(X(7) + 8, Y(5), '8', 'b tg', 'start'));
    h += K.f(v.h, K.l(X(1), Y(2), X(1 + 6 * v.h), Y(2 + 8 * v.h), 'lf gr') + K.t(X(4) - 12, Y(6) - 8, '10', 'b tf', 'end'));
    h += K.f(v.p, VV.punto(X(1), Y(2), 'fA', 5) + VV.punto(X(7), Y(10), 'fA', 5) + K.t(X(1) - 4, Y(2) + 17, '(1, 2)', 's', 'start') + K.t(X(7), Y(10) - 12, '(7, 10)', 's'));
    h += K.f(v.m, K.c(X(1 + 3 * v.m), Y(2 + 4 * v.m), 7, 'fG') + K.t(X(4) + 11, Y(6) + 15, '(4, 6)', 's tg', 'start'));
    return h + K.f(v.r, K.t(292, 70, 'restar', 's tm') + K.t(292, 92, '6 y 8', 'b ta') + K.t(292, 140, 'promediar', 's tm') + K.t(292, 162, '(4, 6)', 'b tg'));
  };
  // Una sala en perspectiva: derecha, fondo y altura hasta el bombillo.
  const sala = (v, K) => {
    const I = (x, y, z) => K.iso([146, 200], 20, x, y, z), L = (a, b, cls) => K.l(a[0], a[1], b[0], b[1], cls), p = I(v.x, v.y, v.z);
    let h = K.p([I(0, 0, 0), I(5, 0, 0), I(5, 4, 0), I(0, 4, 0)], 'fc');
    [[5, 0], [5, 4], [0, 4]].forEach(([x, y]) => { h += L(I(x, y, 0), I(x, y, 6), 'ls'); });
    h += L(I(0, 0, 6), I(5, 0, 6), 'ls') + L(I(5, 0, 6), I(5, 4, 6), 'ls') + L(I(5, 4, 6), I(0, 4, 6), 'ls') + L(I(0, 4, 6), I(0, 0, 6), 'ls');
    h += L(I(0, 0, 0), I(5.5, 0, 0), 'lm') + L(I(0, 0, 0), I(0, 4.6, 0), 'lm') + L(I(0, 0, 0), I(0, 0, 6), 'lm') +
      K.t(I(5.5, 0, 0)[0] + 8, I(5.5, 0, 0)[1] + 4, 'x', 's tm') + K.t(I(0, 4.6, 0)[0] - 8, I(0, 4.6, 0)[1] + 4, 'y', 's tm') + K.t(I(0, 0, 6)[0] - 10, I(0, 0, 6)[1] + 4, 'z', 's tm');
    if (v.x > 0.05) h += L(I(0, 0, 0), I(v.x, 0, 0), 'la gr') + K.f(v.x / 4, K.t(I(2, 0, 0)[0] + 10, I(2, 0, 0)[1] + 18, Math.round(v.x), 'b ta'));
    if (v.y > 0.05) h += L(I(v.x, 0, 0), I(v.x, v.y, 0), 'lg gr') + K.f(v.y / 2, K.t(I(4, 1, 0)[0] + 14, I(4, 1, 0)[1] - 3, Math.round(v.y), 'b tg'));
    if (v.z > 0.05) h += L(I(v.x, v.y, 0), p, 'lf gr') + K.f(v.z / 5, K.t(I(4, 2, 2.5)[0] + 10, I(4, 2, 2.5)[1] + 4, Math.round(v.z), 'b tf', 'start'));
    h += K.f(v.d, L(I(0, 0, 0), I(4 * v.d, 2 * v.d, 5 * v.d), 'd') + K.t(I(2, 1, 2.5)[0] - 8, I(2, 1, 2.5)[1] - 2, '≈ 6.7', 's', 'end'));
    h += K.f(v.b, `<g class="xv-flota">${VV.punto(p[0], p[1], 'fG', 7)}</g>`);
    return h + K.t(292, 100, '(x, y, z)', 's tm') + K.t(292, 124, `(${Math.round(v.x)}, ${Math.round(v.y)}, ${Math.round(v.z)})`, 'b ta');
  };

  xpLec('icf-ma-espacio-1', [
    ['Trasladar y reflejar',
      xpMira('dibujo', 'Empecemos por la idea: **trasladar** mueve todo igual; **reflejar** pasa al otro lado.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Este triángulo está arriba a la derecha.', {}],
        ['Se traslada: cada punto se mueve lo mismo.', { dx: -4, dy: -3, t: '4 a la izquierda, 3 abajo' }],
        ['A cada coordenada se le suma lo suyo.', {}, '$(1, 1) \\to (-3, -2)$'],
        ['Ahora se refleja en el eje vertical.', { dx: 0, dy: 0, e: -1, t: 'reflejo en el eje y' }],
        ['Queda igual de lejos: la x cambia de signo.', {}, '$(3, 1) \\to (-3, 1)$'],
      ], 'Trasladar suma; reflejar cambia un signo.'),
      xpHaz('fichas', 'Pon la imagen de (2, −1) al trasladarlo 3 arriba, y al reflejarlo en el eje x.', { slots: fila('trasladado', 'reflejado'), fichas: ['(2, 2)', '(2, 1)', '(5, −1)', '(−2, −1)'], meta: ['(2, 2)', '(2, 1)'], alto: 96, pista: 'Arriba cambia la y; el eje x cambia su signo.' }, '$-1 + 3 = 2$ y $-1$ pasa a 1.')],
    ['Rotar',
      xpMira('dibujo', 'Segunda idea: al **rotar**, cada punto gira sin cambiar su **distancia** al centro.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['El centro está en el origen.', {}],
        ['Un cuarto de vuelta contra el reloj.', { g: 90, t: '90°' }, '$(3, 1) \\to (-1, 3)$'],
        ['Media vuelta: cambian los dos signos.', { g: 180, t: '180°' }, '$(3, 1) \\to (-3, -1)$'],
        ['Tres cuartos de vuelta.', { g: 270, t: '270°' }],
        ['Los lados y los ángulos no cambiaron.', {}],
      ], 'Gira sin cambiar de tamaño ni de forma.'),
      xpHaz('fichas', 'Pon la imagen de (0, 5) con 90° contra el reloj y con 180°.', { slots: fila('90°', '180°'), fichas: ['(−5, 0)', '(0, −5)', '(5, 0)', '(0, 5)'], meta: ['(−5, 0)', '(0, −5)'], alto: 96, pista: 'Lo de arriba pasa a la izquierda.' }, 'Un cuarto: a la izquierda; media vuelta: abajo.')],
    ['Homotecia',
      xpMira('dibujo', 'Tercera idea: la **homotecia** multiplica las distancias al **centro**.', { dib: mov, v: { dx: 0, dy: 0, e: 1, g: 0, k: 1, t: '' }, alto: 212 }, [
        ['Factor uno: queda igual.', { t: 'factor 1' }],
        ['Con la mitad, todo se encoge.', { k: 0.5, t: 'factor 0.5' }, '$(3, 1) \\to (1.5, 0.5)$'],
        ['Con 1.3, se agranda.', { k: 1.3, t: 'factor 1.3' }],
        ['Con factor negativo, pasa al otro lado.', { k: -1, t: 'factor −1' }],
        ['Los lados van por el factor; el área, por su cuadrado.', {}],
      ], 'Lados por k; área por k al cuadrado.'),
      xpHaz('fichas', 'Un cuadrado de lado 3 se amplía con factor 2. Pon el lado y el área nuevos.', { slots: fila('lado', 'área'), fichas: ['6', '36', '18', '9', '5'], meta: ['6', '36'], alto: 96, pista: 'Halla el lado y después el área.' }, '$3 \\cdot 2 = 6$ y $6 \\cdot 6 = 36$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un punto (4, 0) gira 90° contra el reloj y luego se traslada 2 a la derecha. Subraya dónde queda.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['(6, 4)'], ['(2, 4)'], ['(−2, 4)']], pista: 'Haz un movimiento a la vez.' }, '$(4, 0) \\to (0, 4) \\to (2, 4)$.')],
  ], 'Sumar, cambiar signos, girar y multiplicar.');

  xpLec('icf-ma-espacio-2', [
    ['Vistas',
      xpMira('dibujo', 'Empecemos por la idea: de cada lado solo se ve la torre **más alta**.', { dib: torres, v: { f: 0, t: '' }, alto: 210 }, [
        ['Hay cuatro torres: dos adelante y dos atrás.', {}],
        ['Adelante miden uno y dos.', { t: 'adelante: 1 y 2' }],
        ['Atrás miden tres y uno.', { t: 'atrás: 3 y 1' }],
        ['De frente se ven tres y dos.', { f: 1, t: 'la más alta de cada columna' }],
        ['En total hay siete cubos.', {}, '$1 + 2 + 3 + 1 = 7$'],
      ], 'La vista muestra la más alta; el total suma todas.'),
      xpHaz('fichas', 'Una columna tiene torres de 4, 2 y 1. Pon lo que se ve de frente y los cubos que tiene.', { slots: fila('se ve', 'tiene'), fichas: ['4', '7', '2', '1', '8'], meta: ['4', '7'], alto: 96, pista: 'La más alta y la suma.' }, 'Se ve la de 4; hay $4 + 2 + 1 = 7$.')],
    ['Desarrollos',
      xpMira('dibujo', 'Segunda idea: en un molde, **salta una** cara para hallar la **opuesta**.', { dib: molde, v: { a: 0, b: 0, c: 0, t: '' }, alto: 186 }, [
        ['Cuatro caras en fila dan la vuelta.', {}],
        ['La primera y la tercera quedan opuestas.', { a: 1, t: '1 frente a 3' }],
        ['La segunda y la cuarta también.', { b: 1, t: '2 frente a 4' }],
        ['Las tapas, una frente a la otra.', { c: 1, t: '5 frente a 6' }],
        ['Dos caras opuestas nunca se tocan.', {}],
      ], 'En fila, salta una.'),
      xpHaz('hoja', 'En una tira M-N-O-P de un cubo, subraya la opuesta de **N**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['M'], ['O'], ['P']], pista: 'Salta una cara.' }, 'N, se salta O, y sigue P.')],
    ['Otros cuerpos',
      xpMira('dibujo', 'Tercera idea: cada cuerpo tiene su **molde**.', { dib: desarrollos, v: { a: 0, b: 0, c: 0, d: 0, ok: 0 }, alto: 240 }, [
        ['Un rectángulo por cada lado de la base.', { a: 1 }],
        ['Un triángulo por cada lado de la base.', { b: 1 }],
        ['El rectángulo da la vuelta al círculo.', { c: 1 }],
        ['El sector se cierra en punta.', { d: 1 }],
        ['Al doblarlo no debe sobrar ni faltar cara.', { ok: 1 }],
      ], 'Cuenta bases y caras.'),
      xpHaz('fichas', 'Prisma de base hexagonal. Pon cuántos hexágonos y cuántos rectángulos lleva su molde.', { slots: fila('hexágonos', 'rectángulos'), fichas: ['2', '6', '1', '8', '4'], meta: ['2', '6'], alto: 96, pista: 'Dos bases y una cara por lado.' }, 'Dos bases y seis caras.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De frente se ve un rectángulo y desde arriba un círculo. Subraya el cuerpo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Cilindro'], ['Cono'], ['Esfera']], pista: 'Descarta por la vista de frente.' }, 'El cono se vería como triángulo y la esfera, como círculo.')],
  ], 'La más alta, salta una y cada cuerpo con su molde.');

  xpLec('icf-ma-espacio-3', [
    ['Cartesianas',
      xpMira('dibujo', 'Empecemos por la idea: con **restas** se hallan lados y con **promedios**, el medio.', { dib: restas, v: { p: 0, c: 0, h: 0, m: 0, r: 0 }, alto: 238 }, [
        ['Dos puntos en el plano.', { p: 1 }],
        ['Se restan las x y se restan las y.', { c: 1 }, '$7 - 1 = 6, \\; 10 - 2 = 8$'],
        ['Con Pitágoras sale la distancia.', { h: 1 }, '$\\sqrt{36 + 64} = 10$'],
        ['Con promedios, el punto medio.', { m: 1 }, '$\\tfrac{1 + 7}{2} = 4$'],
        ['Restar para medir, promediar para el medio.', { r: 1 }],
      ], 'Restar para medir; promediar para el medio.'),
      xpHaz('fichas', 'De (2, 1) a (5, 5). Pon la distancia y la x del punto medio.', { slots: fila('distancia', 'x del medio'), fichas: ['5', '3.5', '7', '3', '4'], meta: ['5', '3.5'], alto: 96, pista: 'Los lados miden 3 y 4.' }, '$\\sqrt{9 + 16} = 5$ y $\\tfrac{2 + 5}{2} = 3.5$.')],
    ['Polares',
      xpMira('dibujo', 'Segunda idea: en **polares** se **gira** y se **camina**.', { dib: polar, v: { g: 0, r: 2, t: '' }, alto: 210 }, [
        ['Se empieza mirando a la derecha.', { t: '2 pasos a 0°' }],
        ['Un cuarto de vuelta: arriba.', { g: 90, t: '2 pasos a 90°' }],
        ['Media vuelta: a la izquierda.', { g: 180, r: 3, t: '3 pasos a 180°' }],
        ['Se gira contra el reloj.', { g: 225, t: '3 pasos a 225°' }],
        ['Una vuelta más no cambia nada.', {}, '$225 + 360 = 585$'],
      ], 'Giro desde la derecha y pasos.'),
      xpHaz('hoja', 'Subraya el punto polar de (0, 7).', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['7 pasos a 0°'], ['7 pasos a 90°'], ['90 pasos a 7°']], pista: '¿Hacia dónde está?' }, 'Está arriba: un cuarto de vuelta.')],
    ['En el espacio',
      xpMira('dibujo', 'Tercera idea: en **3D** se agrega la **altura**, z.', { dib: sala, v: { b: 0, x: 0, y: 0, z: 0, d: 0 }, alto: 218 }, [
        ['Un bombillo está en una sala.', { b: 1 }],
        ['Cuatro metros hacia la derecha.', { x: 4 }],
        ['Dos metros hacia el fondo.', { y: 2 }],
        ['Y cinco de altura.', { z: 5 }, '$(4, 2, 5)$'],
        ['La distancia suma tres cuadrados.', { d: 1 }, '$\\sqrt{16 + 4 + 25}$'],
      ], 'Derecha, fondo y altura.'),
      xpHaz('fichas', 'De (0, 0, 0) a (2, 6, 9). Pon la suma de los cuadrados y la distancia.', { slots: fila('suma', 'distancia'), fichas: ['121', '11', '17', '81', '9'], meta: ['121', '11'], alto: 96, pista: 'Suma 4, 36 y 81.' }, '$\\sqrt{121} = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un barco está a 8 pasos, a 270° del faro. Subraya dónde está.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Al norte (arriba)'], ['Al oeste (izquierda)'], ['Al sur (abajo)']], pista: 'Tres cuartos de vuelta desde la derecha.' }, 'Derecha, arriba, izquierda, abajo.')],
  ], 'Restar, girar y agregar la altura.');
}
;
//#archivo js/explora-icf-ma-11-pasos.js
// Preicfes · Matemáticas, mundo 11 «Movimientos y Vistas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde ubicar un
// punto, contar caras y medir con restas hasta los movimientos, vistas y distancias que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const sg = n => String(n).replace('-', '−');
  // Cuadrícula de −4 a 4 con un punto (px, py) y sus guías.
  const U = 20, X = x => 170 + x * U, Y = y => 100 - y * U;
  const red = K => { let h = ''; for (let i = -4; i <= 4; i++) h += K.l(X(i), Y(-4), X(i), Y(4), i ? 'lr' : 'lm') + K.l(X(-4), Y(i), X(4), Y(i), i ? 'lr' : 'lm'); return h; };
  const punto = (v, K) => red(K) + K.l(X(v.px), Y(0), X(v.px), Y(v.py), 'lg d') + K.l(X(0), Y(v.py), X(v.px), Y(v.py), 'lg d') +
    K.c(X(v.px), Y(v.py), 6, 'fF') + K.t(170, 198, v.t || '', 'ta');
  // Cubo grande con una cara (c), una arista (a) y un vértice (p) resaltados.
  const cubo = (v, K) => {
    const o = [150, 160], u = 64, I = (x, y, z) => K.iso(o, u, x, y, z);
    return K.caja(o, u, 1, 1, 1, 'fa', false) + K.f(v.c, K.p([I(0, 0, 1), I(1, 0, 1), I(1, 1, 1), I(0, 1, 1)], 'fg')) +
      K.f(v.a, K.l(...I(0, 0, 0), ...I(0, 0, 1), 'lo gr')) + K.f(v.p, K.c(...I(0, 0, 1), 7, 'fF')) + K.t(170, 196, v.t || '', 'ta');
  };
  // Dos moldes de seis cuadrados: la cruz (a) y la fila (b); x tacha la fila.
  const moldes = (v, K) => {
    const q = (x, y, cls) => K.r(x, y, 22, 22, cls, 2);
    let h = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]].map(([c, f]) => q(30 + c * 24, 30 + f * 24, v.a ? 'fg' : 'fc')).join('');
    h += Array.from({ length: 6 }, (_, i) => q(182 + i * 24, 54, v.b ? 'fa' : 'fc')).join('');
    return h + K.f(v.a, K.t(78, 122, 'cierra', 's tg')) + K.f(v.b, K.t(254, 122, 'no cierra', 's ta')) +
      K.f(v.x, K.l(178, 50, 330, 80, 'lo gr') + K.l(178, 80, 330, 50, 'lo gr')) + K.t(170, 150, v.t || '', 'ta');
  };
  // Torre de cubos (columnas de 3, 1 y 1) y cuatro vistas posibles; n: rótulo de cada vista.
  const VI = [[3, 1, 1], [1, 1, 1], [1, 1, 3], [5]];
  const vistas = (v, K) => {
    let h = '';
    [[2, 0], [1, 0], [0, 0], [0, 1], [0, 2]].forEach(([c, z]) => { h += K.caja(K.iso([40, 140], 22, c, 0, z), 22, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); });
    VI.forEach((cols, i) => {
      const ox = 146 + (i % 2) * 98, oy = 8 + Math.floor(i / 2) * 92;
      h += K.r(ox, oy, 92, 86, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 86, oy + 18, (v.n || [])[i] || '', 's tm', 'end');
      cols.forEach((n, c) => { for (let z = 0; z < n; z++) h += K.r(ox + 26 + c * 14, oy + 70 - z * 11, 13, 10, 'fa', 1); });
    });
    return h + K.t(70, 178, v.t || '', 's ta');
  };
  // Cuadrícula de 0 a 8: de (1, 1) a (3, 5) en escalera (h, vv) y en línea recta (d).
  const G = x => 90 + x * 20, H = y => 180 - y * 20;
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(G(i), H(0), G(i), H(8), i ? 'lr' : 'lm') + K.l(G(0), H(i), G(8), H(i), i ? 'lr' : 'lm');
    return h + K.c(G(1), H(1), 6, 'fa') + K.c(G(3), H(5), 6, 'fa') + K.t(G(1) - 8, H(1) + 16, '(1, 1)', 's', 'end') + K.t(G(3) + 10, H(5) - 6, '(3, 5)', 's', 'start') +
      K.f(v.h, K.l(G(1), H(1), G(3), H(1), 'lo gr') + K.t(G(2), H(1) + 16, '2', 'b')) +
      K.f(v.vv, K.l(G(3), H(1), G(3), H(5), 'lg gr') + K.t(G(3) + 10, H(3), '4', 'b', 'start')) +
      K.f(v.d, K.l(G(1), H(1), G(3), H(5), 'la gr') + K.t(G(1) - 6, H(3), '√20', 'b ta', 'end'));
  };
  // Polar: 10 m a g grados desde (50, 170), 12 px por metro; x e y encienden las proyecciones.
  const dron = (v, K) => {
    const q = K.at(50, 170, 120, v.g);
    return K.l(30, 170, 320, 170, 'lm') + K.l(50, 20, 50, 186, 'lm') + K.arc(50, 170, 28, 0, Math.max(0.3, v.g), 'lo gr') + K.t(88, 160, `${Math.round(v.g)}°`, 's') +
      K.l(50, 170, q[0], q[1], 'la gr') + K.c(q[0], q[1], 7, 'fF') + K.t(q[0] + 10, q[1] - 6, '10 m', 's', 'start') +
      K.f(v.y, K.l(q[0], q[1], q[0], 170, 'lg d') + K.t(q[0] + 8, (q[1] + 170) / 2, 'altura 5', 's tg', 'start')) +
      K.f(v.x, K.l(50, 178, q[0], 178, 'lo gr') + K.t((50 + q[0]) / 2, 196, 'a la derecha 8.7', 's'));
  };
  // El punto (2, 1) con dos órdenes de los mismos movimientos: una recta para cada orden.
  const ordenes = (v, K) => {
    const Q = x => 170 + x * 25;
    const recta = y => {
      let s = K.l(14, y, 326, y, 'lm') + K.l(170, y - 30, 170, y + 8, 'lm d');
      for (let i = -5; i <= 5; i++) s += K.l(Q(i), y - 3, Q(i), y + 3, 'lm') + K.t(Q(i), y + 18, K.sig(i), 's tm');
      return s + `<circle class="xl lm" cx="${Q(2)}" cy="${y - 8}" r="6"/>`;
    };
    const arco = (a, b, y, alto) => `<path class="xl lf d" d="M${Q(a)} ${y} Q${(Q(a) + Q(b)) / 2} ${y - alto} ${Q(b)} ${y}"/>` + K.l(Q(b), y, Q(b) + 9, y - 2, 'lf') + K.l(Q(b), y, Q(b) + 4, y - 9, 'lf');
    let h = K.t(14, 22, '1: reflejar, luego correr', 's ta', 'start') + recta(78) + K.t(Q(2) + 9, 64, '(2, 1)', 's tm', 'start');
    h += K.f(v.h, arco(2, -2, 66, 46) + K.c(Q(-2), 70, 6, 'fa') + VV.flecha(Q(-2) + 8, 70, Q(1) - 8, 70, 'la gr', { fluye: true }) + K.t(Q(-2) - 10, 66, '(−2, 1)', 's tm', 'end') + K.t(Q(1), 119, '(1, 1)', 'b ta'));
    h += VV.punto(Q(v.a), 70, 'fA', 6);
    h += K.t(14, 138, '2: correr, luego reflejar', 's tg', 'start') + recta(178) + K.t(Q(2) - 9, 168, '(2, 1)', 's tm', 'end');
    h += K.f(v.c, VV.flecha(Q(2) + 8, 170, Q(5) - 8, 170, 'lg gr', { fluye: true }) + K.t(Q(5), 158, '(5, 1)', 's tm'));
    h += K.f(v.r, arco(5, -5, 166, 40) + K.t(Q(-5) + 6, 222, '(−5, 1)', 'b tg')) + VV.punto(Q(v.b), 170, 'fG', 6);
    return h + K.f(v.f, K.t(214, 222, 'dos lugares distintos', 'tf'));
  };

  xpAmplia('icf-ma-espacio-1', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: ubicar un punto',
        xpMira('dibujo', 'Para mover figuras hay que saber **ubicar** puntos: cada uno tiene dos números, primero x y después y.', { dib: punto, v: { px: 0, py: 0, t: '(0, 0): el centro' }, alto: 206 }, [
          ['En «Tales y semejanza» viste figuras con la misma forma y distinto tamaño.', {}],
          ['El punto (2, 3) está dos a la derecha y tres arriba del centro.', { px: 2, py: 3, t: '(2, 3)' }],
          ['Los negativos van a la izquierda o hacia abajo.', { px: -3, py: -1, t: '(−3, −1)' }],
          ['El primer número siempre es el de los lados; el segundo, el de altura.', { px: 1, py: -2, t: '(1, −2)' }],
          ['Mover una figura es cambiar los números de sus puntos.', { px: 3, py: -2, t: '(1, −2) → (3, −2)' }],
        ], 'Primero x (lados) y después y (altura); los negativos van a la izquierda o abajo.'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(-2, 3)$.', { dib: punto, v: { px: 1, py: -1, t: '' }, alto: 206, metas: { px: -2, py: 3 },
          manijas: [{ k: ['px', 'py'], min: -4, max: 4, paso: 1, en: v => [X(v.px), Y(v.py)], de: (x, y) => [(x - 170) / U, (100 - y) / U] }],
          dice: v => `Está en (${sg(v.px)}, ${sg(v.py)}).`, pista: 'Dos a la izquierda y tres arriba.' }, '$(-2, 3)$: dos a la izquierda, tres arriba.')],
    ],
    despues: [
      ['Más difícil: el orden de los movimientos',
        xpMira('dibujo', 'Con **dos** movimientos seguidos, el **orden** puede cambiar el resultado. Punto (2, 1).', { dib: ordenes, v: { a: 2, h: 0, c: 0, b: 2, r: 0, f: 0 }, alto: 232 }, [
          ['Orden 1: reflejar en el eje y y luego correr 3 a la derecha.', { a: -2 }],
          ['Reflejar da (−2, 1); correr tres da (1, 1).', { a: 1, h: 1 }, '$-2 + 3 = 1$'],
          ['Orden 2: primero correr 3 a la derecha da (5, 1).', { b: 5, c: 1 }],
          ['Y reflejar (5, 1) da (−5, 1): otro lugar.', { b: -5, r: 1 }],
          ['Haz los movimientos uno a la vez y en el orden que dicen.', { f: 1 }],
        ], 'Un movimiento a la vez y en el orden del enunciado.'),
        xpHaz('fichas', 'El punto (3, 2) gira 180° con centro en el origen y luego baja 4. Pon el punto tras el giro y el final.', { slots: fila('tras el giro', 'final'), fichas: ['(−3, −2)', '(−3, −6)', '(3, −2)', '(−3, 2)', '(−7, −2)'], meta: ['(−3, −2)', '(−3, −6)'], alto: 96, pista: 'Media vuelta cambia los dos signos; bajar cambia la y.' }, '$(3, 2) \\to (-3, -2) \\to (-3, -6)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un triángulo con vértices (1, 1), (4, 1) y (1, 3) pasa a (−1, 1), (−4, 1) y (−1, 3). ¿Qué movimiento se hizo?', { letras: ['A', 'B', 'C', 'D'], paras: [['Traslación de 2 a la izquierda.'], ['Reflexión en el eje y.'], ['Rotación de 180°.'], ['Reflexión en el eje x.']] }, [
        ['Compara punto por punto: la x cambia de signo y la y se queda.', {}],
        ['Correr dos a la izquierda sirve para el primer punto, pero no para (4, 1).', { luz: [0], nota: { 0: 'un solo punto' } }, '$4 - 2 = 2$'],
        ['La media vuelta también cambiaría el signo de la y.', { luz: [2], nota: { 2: 'cambia y' } }],
        ['El reflejo en el eje x cambiaría la y, no la x.', { luz: [3], nota: { 3: 'cambia y' } }],
        ['Cambia solo el signo de x: es el reflejo en el eje y.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Revisa todos los vértices, no solo uno.'),
      xpHaz('hoja', 'Un cuadrado de lado 2 con un vértice en (1, 1) pasa a tener lado 6 y ese vértice en (3, 3). Subraya el movimiento.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Traslación de 2 a la derecha y 2 arriba.'], ['Homotecia de factor 3 con centro en el origen.'], ['Rotación de 90°.'], ['Homotecia de factor 2 con centro en el origen.']], pista: 'Mira qué pasó con el tamaño, no solo con un vértice.' }, 'El lado pasa de 2 a 6 y $(1, 1) \\to (3, 3)$: factor 3.')],
    cierre: 'Cada movimiento cambia los números de los puntos; hazlos en orden y revisa todos los vértices.',
  });

  xpAmplia('icf-ma-espacio-2', {
    conecta: 'icf-ma-medida-3',
    desde: [
      ['Desde cero: caras, aristas y vértices',
        xpMira('dibujo', 'Un cuerpo sólido tiene **caras** (las partes planas), **aristas** (los bordes) y **vértices** (las esquinas).', { dib: cubo, v: { c: 0, a: 0, p: 0, t: '' }, alto: 204 }, [
          ['En «Volumen y capacidad» contaste cubitos para medir lo que cabe en una caja.', {}],
          ['Las caras son los cuadrados planos: un cubo tiene seis.', { c: 1, t: '6 caras' }],
          ['Donde se juntan dos caras hay una arista: tiene doce.', { a: 1, t: '12 aristas' }],
          ['Donde se juntan tres aristas hay un vértice: tiene ocho.', { p: 1, t: '8 vértices' }],
          ['Desde un solo lado se ven, como máximo, tres caras.', { t: 'se ven 3 de 6' }],
        ], 'Caras planas, aristas en los bordes y vértices en las esquinas.'),
        xpHaz('fichas', 'Una caja de zapatos es un prisma rectangular. Pon cuántas caras y cuántas aristas tiene.', { slots: fila('caras', 'aristas'), fichas: ['6', '12', '8', '4', '24'], meta: ['6', '12'], alto: 96, pista: 'Tiene la misma forma que un cubo, aunque sus lados sean distintos.' }, 'Como el cubo: 6 caras y 12 aristas.')],
    ],
    despues: [
      ['Más difícil: el molde que no cierra',
        xpMira('dibujo', 'No toda figura de seis cuadrados se dobla en un cubo. Compara una **cruz** con una **fila**.', { dib: moldes, v: { a: 0, b: 0, x: 0, t: '' }, alto: 160 }, [
          ['La cruz sí cierra: cuatro dan la vuelta y dos tapan.', { a: 1 }],
          ['Seis en fila no: al dar la vuelta, la quinta cae sobre la primera.', { b: 1, x: 1 }],
          ['Regla útil: más de cuatro en una fila nunca cierra.', { t: 'más de 4 en fila: no' }],
          ['Y las dos tapas deben quedar a lados distintos de la tira.', { t: 'una tapa arriba, otra abajo' }],
        ], 'Cuatro en fila como máximo y una tapa a cada lado.'),
        xpHaz('hoja', 'Subraya el molde que **sí** se dobla en un cubo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Fila de 4, con una tapa arriba y otra abajo del segundo cuadrado.'], ['Fila de 5, con una tapa arriba.'], ['Fila de 4, con dos tapas arriba, una junto a la otra.']], pista: 'Más de cuatro en fila no cierra, y dos tapas del mismo lado chocan.' }, 'Es la cruz: cuatro dan la vuelta y las tapas quedan opuestas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Una fila de 3 cubos tiene 2 cubos más encima del de la izquierda. ¿Qué se ve **de frente**?', { dib: vistas, v: { n: ['', '', '', ''], t: '' }, alto: 196 }, [
        ['De frente se ve, en cada columna, la torre más alta.', { t: 'columnas: 3, 1 y 1' }],
        ['Esta es la vista desde arriba: tres cuadrados en fila.', { n: ['', 'arriba', '', ''] }],
        ['Esta está al revés: así se vería desde atrás.', { n: ['', 'arriba', 'atrás', ''] }],
        ['Esta apila todos los cubos: suma en vez de mirar.', { n: ['', 'arriba', 'atrás', 'suma'] }],
        ['Columna de tres a la izquierda y dos sueltos: sirve.', { n: ['sirve', 'arriba', 'atrás', 'suma'] }],
      ], 'Cada vista muestra la torre más alta de cada columna, desde su lado.'),
      xpHaz('hoja', 'Una fila de 4 cubos tiene 1 cubo más encima del **segundo** desde la izquierda. Subraya las alturas que se ven de frente, de izquierda a derecha.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['1, 2, 1, 1'], ['1, 1, 2, 1'], ['2, 1, 1, 1'], ['5']], pista: 'Cuenta columna por columna, de izquierda a derecha.' }, 'Solo la segunda columna tiene dos cubos.')],
    cierre: 'Caras, aristas y vértices; cada vista muestra la torre más alta, y no todo molde se dobla en cubo.',
  });

  xpAmplia('icf-ma-espacio-3', {
    conecta: 'icf-ma-espacio-1',
    desde: [
      ['Desde cero: medir con restas',
        xpMira('dibujo', 'Para medir entre dos puntos se camina en **escalera** y después se usa **Pitágoras**.', { dib: escalera, v: { h: 0, vv: 0, d: 0 }, alto: 196 }, [
          ['En la lección de movimientos ubicaste puntos con dos números en el plano.', {}],
          ['A la derecha se camina dos: tres menos uno.', { h: 1 }, '$3 - 1 = 2$'],
          ['Hacia arriba se camina cuatro: cinco menos uno.', { vv: 1 }, '$5 - 1 = 4$'],
          ['La línea recta es la hipotenusa de ese triángulo.', { d: 1 }, '$\\sqrt{2^2 + 4^2} = \\sqrt{20}$'],
          ['Mide un poco menos de cinco: la raíz no siempre es exacta.', {}, '$\\sqrt{20} \\approx 4.47$'],
        ], 'Restas para los lados y Pitágoras para la recta.'),
        xpHaz('fichas', 'De (1, 2) a (6, 14). Pon cuánto se camina hacia arriba y la distancia en línea recta.', { slots: fila('arriba', 'distancia'), fichas: ['12', '13', '5', '17', '169'], meta: ['12', '13'], alto: 96, pista: 'Resta las y; después usa Pitágoras con 5 y 12.' }, '$\\sqrt{25 + 144} = \\sqrt{169} = 13$.')],
    ],
    despues: [
      ['Más difícil: de polar a cartesiano',
        xpMira('dibujo', 'La cuerda de una cometa mide **10 m** y forma **30°** con el piso. ¿Qué tan alta está y cuánto se alejó?', { dib: dron, v: { g: 0, x: 0, y: 0 }, alto: 200 }, [
          ['El ángulo se mide desde la derecha, contra el reloj.', { g: 30 }],
          ['Su altura es la distancia por el seno: cinco metros.', { y: 1 }, '$10 \\cdot \\tfrac{1}{2} = 5$'],
          ['Lo que avanza a la derecha es la distancia por el coseno.', { x: 1 }, '$10 \\cdot 0.87 \\approx 8.7$'],
          ['Trampa: un rumbo de brújula se mide desde el norte, no desde la derecha.', {}],
          ['Lee siempre desde dónde y hacia dónde se mide el ángulo.', {}],
        ], 'Altura: distancia por seno. Avance: distancia por coseno.'),
        xpHaz('fichas', 'Un punto está a 6 pasos a 150°. Pon su altura y hacia qué lado queda.', { slots: [{ x: 110, y: 46, w: 84, et: 'altura' }, { x: 230, y: 46, w: 104, et: 'lado' }], fichas: ['3', 'izquierda', 'derecha', '5.2', '6'], meta: ['3', 'izquierda'], alto: 96, pista: 'El seno de 150° es igual al de 30°; pasado 90° se está a la izquierda.' }, '$6 \\cdot 0.5 = 3$, a la izquierda del centro.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una bodega la esquina es (0, 0, 0). Una caja está en (3, 4, 12), en metros. ¿A qué distancia está de la esquina?', { letras: ['A', 'B', 'C', 'D'], paras: [['19 m'], ['5 m'], ['13 m'], ['169 m']] }, [
        ['En el espacio se suman tres cuadrados, uno por cada dirección.', {}, '$9 + 16 + 144 = 169$'],
        ['Esta suma las coordenadas: camina por las aristas, no en línea recta.', { luz: [0], nota: { 0: 'por las aristas' } }],
        ['Esta solo mira el piso: olvida la altura.', { luz: [1], nota: { 1: 'sin altura' } }, '$\\sqrt{9 + 16} = 5$'],
        ['Esta se quedó sin sacar la raíz.', { luz: [3], nota: { 3: 'sin raíz' } }],
        ['La raíz de 169 es trece: sirve.', { luz: [2], nota: { 2: 'sirve' } }],
      ], 'Tres cuadrados, se suman y se saca la raíz.'),
      xpHaz('hoja', 'Un cable va de la esquina (0, 0, 0) de un cuarto a un gancho en (6, 2, 3), en metros. Subraya el largo del cable tenso.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['11 m'], ['7 m'], ['49 m'], ['√40 m']], pista: 'Eleva al cuadrado las tres coordenadas, suma y saca la raíz.' }, '$\\sqrt{36 + 4 + 9} = \\sqrt{49} = 7$.')],
    cierre: 'Restas para los lados y Pitágoras para la distancia; en polares, desde la derecha; en 3D, tres cuadrados.',
  });
}
;
//#archivo js/explora-icf-ma-12.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones» (Explora). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const eje = (K, y) => { const X = x => 30 + x * 28; let h = K.l(30, y, 310, y, 'lm'); for (let i = 0; i <= 10; i++) h += K.t(X(i), y + 18, i, 's tm'); return [X, h]; };
  // Tres datos alrededor del 5, a distancia s; m enciende el promedio y c los cuadrados.
  const datos = (v, K) => { const [X, h] = eje(K, 110); return h + K.f(v.c, K.r(X(5), 110 - v.s * 28, v.s * 28, v.s * 28, 'fg', 0)) + [5 - v.s, 5, 5 + v.s].map(x => K.c(X(x), 98, 7, 'fa')).join('') + K.f(v.m, K.l(X(5), 40, X(5), 110, 'lo d') + K.t(X(5) - 8, 44, 'promedio', 's tm', 'end')) + K.t(170, 152, v.t, 'ta'); };
  // Caja 1-3-5-8-10: k tramos encendidos.
  const caja = (v, K) => { const [X, h] = eje(K, 110), Q = [1, 3, 5, 8, 10]; return h + K.l(X(1), 70, X(10), 70, 'gr') + K.r(X(3), 54, X(8) - X(3), 32, 'fa', 2) + K.l(X(5), 54, X(5), 86, 'lg gr') + [0, 1, 2, 3].map(i => K.f(v.k - i, K.l(X(Q[i]), 34, X(Q[i + 1]), 34, i % 2 ? 'lo gr' : 'la gr') + K.t((X(Q[i]) + X(Q[i + 1])) / 2, 26, '25 %', 's'))).join('') + K.t(170, 152, v.t, 'ta'); };
  // Nube con pendiente s (1, −1 o 0) y línea l.
  const R = [0.4, -0.5, 0.2, -0.3, 0.5, -0.2, 0.3, -0.4], nube = (v, K) => { const X = x => 50 + x * 27, Y = y => 130 - y * 13; return K.l(40, 130, 310, 130, 'lm') + K.l(40, 10, 40, 130, 'lm') + R.map((r, i) => K.c(X(i + 1), Y(4.5 + v.s * (i - 3.5) + r * (2 + 5 * v.d)), 5, 'fa')).join('') + K.f(v.l, K.l(X(0.5), Y(4.5 - v.s * 4), X(8.5), Y(4.5 + v.s * 4), 'lg d')) + K.t(170, 156, v.t, 'ta'); };
  // Dos círculos con zonas: n solo A, centro, solo B, fuera.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(84, 28, 'A', 'b ta') + K.t(256, 28, 'B', 'b tg') + K.f(v.b, K.t(170, 78, '4', 'b')) + K.f(v.a, K.t(112, 78, '6', 'b') + K.t(228, 78, '3', 'b')) + K.f(v.u, K.t(300, 128, '7', 'b')) + K.t(170, 162, v.t, 'ta');
  // Camino que recorre la mitad de lo que falta.
  const mitad = (v, K) => { const q = 1 - 0.5 ** v.n; return K.l(30, 80, 310, 80, 'lm') + K.r(30, 70, 280 * q, 20, 'fa', 2) + K.t(30, 108, '0', 's') + K.t(310, 108, '1', 's') + K.t(170, 140, v.t, 'ta'); };
  const c01 = x => Math.max(0, Math.min(1, x));
  // Dos datos y su desviación: off corre todos, k los multiplica y c trae un grupo más parejo.
  const desviacion = (v, K) => {
    const X = x => 26 + x * 6, k = v.k, sd = Math.round(5 * k), dos = v.c > 0.5;
    let h = K.t(20, 22, dos ? 'A: desviación 5' : `varianza: ${Math.round(25 * k * k)}`, dos ? 'ta' : 'tm', 'start') +
      K.t(20, 44, dos ? 'B: desviación 2' : `desviación: ${sd}`, dos ? 'tg' : 'b ta', 'start');
    h += K.f(v.off / 100, K.t(320, 22, '+100 a cada dato', 's tg', 'end')) + K.f((k - 1) / 2, K.t(320, 44, '×3 a cada dato', 's tg', 'end'));
    h += K.l(18, 150, 322, 150, 'lm');
    for (let t = 0; t <= 40; t += 10) h += K.l(X(t), 146, X(t), 154, 'lm') + K.t(X(t), 172, t + Math.round(v.off), 's tm');
    h += K.f(v.q, K.r(X(10 * k), 150 - 30 * k, 30 * k, 30 * k, 'fg', 0)) + K.l(X(10 * k), 52, X(10 * k), 156, 'lm d');
    h += VV.punto(X(5 * k), 142, 'fA', 6) + VV.punto(X(15 * k), 142, 'fA', 6);
    h += K.l(X(10 * k), 188, X(15 * k), 188, 'la gr') + K.t(X(12.5 * k), 206, sd, 'b ta');
    h += K.f(v.c, K.l(X(30), 80, X(30), 118, 'lm d') + VV.punto(X(28), 102, 'fG', 6) + VV.punto(X(32), 102, 'fG', 6) + K.l(X(30), 124, X(32), 124, 'lg gr') + K.t(X(30), 70, 'B', 'b tg') + K.t(X(5), 118, 'A', 'b ta'));
    return h + K.f(v.f, K.t(226, 206, 'B es más parejo, no «mejor»', 's tf'));
  };
  // 200 personas en fila (cada punto, 5): las de menor puntaje que Ana.
  const percentil = (v, K) => {
    let h = K.t(170, 18, '200 personas, de menor a mayor puntaje', 's tm');
    for (let i = 0; i < Math.round(v.n); i++) {
      const x = 58 + (i % 10) * 25, y = 40 + Math.floor(i / 10) * 24;
      h += i === 30 && v.b > 29 ? VV.punto(x, y, 'fG', 8) : K.c(x, y, 8, i < Math.round(v.b) ? 'fa' : 'fc');
    }
    h += K.f(v.b - 29, K.t(44, 116, 'Ana', 's tg', 'end'));
    h += K.t(170, 135, 'cada punto: 5 personas', 's tm');
    h += K.f(v.d, VV.barra(40, 160, 260, 16, 0.75 * v.d, 'fA', '150 por debajo', v.p > 0.5 ? '75 %' : '') + K.t(170, 196, '150 ÷ 200 = 0.75', 'ta'));
    h += K.f(v.p, K.t(170, 220, 'percentil 75', 'b tg'));
    return h + K.f(v.l, K.t(170, 238, 'es su lugar, no su nota', 's tf'));
  };
  // Siete datos en orden: mediana, medio de cada mitad y la caja.
  const cuartiles = (v, K) => {
    const D = [2, 3, 5, 6, 9, 11, 14], C = i => 37 + 44 * i, X = x => 30 + x * 20;
    let h = '';
    D.forEach((d, i) => {
      const t = i === 3 && v.m > 0.5 ? 'fg' : (i === 1 && v.a > 0.5) || (i === 5 && v.b > 0.5) ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(C(i) - 19, 30, 38, 34, t, 8) + K.t(C(i), 52, d, 'b'));
    });
    h += K.f(v.m, K.t(C(3), 20, 'mediana', 's tg'));
    h += K.f(v.a, K.l(18, 75, 144, 75, 'la gr') + K.t(C(1), 20, 'Q1', 's ta'));
    h += K.f(v.b, K.l(194, 75, 322, 75, 'la gr') + K.t(C(5), 20, 'Q3', 's ta'));
    h += K.f(v.c, K.l(24, 160, 320, 160, 'lm') + K.l(X(2), 130, X(14), 130, 'gr') + K.r(X(3), 116, (X(11) - X(3)) * v.c, 28, 'fa', 3) + K.l(X(6), 116, X(6), 144, 'lg gr') +
      [2, 3, 6, 11, 14].map(x => K.l(X(x), 156, X(x), 164, 'lm') + K.t(X(x), 178, x, 's tm')).join('') + K.t(X(8.5), 104, 'caja: 11 − 3 = 8', 'tg'));
    return h;
  };
  // Paraguas y choques suben juntos: la lluvia mueve a los dos.
  const causa = (v, K) => {
    let h = VV.chip(62, 116, 'paraguas', 'fa') + VV.chip(278, 116, 'choques', 'fg');
    [0, 1, 2].forEach(i => {
      const alto = [20, 36, 52][i] * v.a, choque = K.lerp(alto, 12 * v.a, v.e);
      h += K.f(v.a, K.r(36 + i * 20, 204 - alto, 14, alto, 'fa', 3) + K.r(250 + i * 20, 204 - choque, 14, choque, 'fg', 3));
    });
    h += K.l(26, 204, 100, 204, 'lm') + K.l(240, 204, 314, 204, 'lm');
    h += K.f(v.x, VV.flecha(108, 116, 232, 116, 'lm') + K.l(160, 106, 180, 126, 'lf gr') + K.l(180, 106, 160, 126, 'lf gr'));
    h += K.f(v.l * (1 - 0.8 * v.e), K.c(146, 44, 17, 'fc') + K.c(170, 34, 22, 'fc') + K.c(196, 45, 16, 'fc') + K.r(134, 44, 74, 18, 'fc', 9) + K.t(171, 48, 'lluvia', 's ta') +
      VV.particulas(142, 66, 58, 26, 9, { tono: 'fA', r: 2.5, t: 0.5, a: 9 }) + VV.flecha(132, 62, 82, 98, 'la gr', { fluye: true }) + VV.flecha(210, 62, 260, 98, 'la gr', { fluye: true }));
    h += K.f(v.e, K.t(170, 160, 'día seco', 's tm') + K.t(170, 180, 'se reparten', 's') + K.t(170, 196, 'paraguas', 's'));
    h += K.f(v.e, K.t(170, 226, 'los choques no suben', 'tg'));
    return h + K.f(v.z, VV.chip(170, 30, 'o casualidad', 'ff'));
  };
  // Una misma cantidad escrita de varias formas, y uno que no termina ni se repite.
  const mismo = (v, K) => {
    let h = K.t(170, 22, v.t, 'b ta') + K.r(30, 34, 280, 30, 'fc', 4) + K.r(30, 34, 112, 30, 'fa', 4);
    for (let i = 1; i < 5; i++) h += K.l(30 + i * 56, 34, 30 + i * 56, 64, 'gr');
    h += K.f(v.d, [0, 1, 2, 3, 4].map(i => K.l(58 + i * 56, 34, 58 + i * 56, 64, 'lm')).join(''));
    h += K.f(v.c, Array.from({ length: 99 }, (_, i) => ((i + 1) % 10 ? K.l(32.8 + i * 2.8, 34, 32.8 + i * 2.8, 40, 'ls') : '')).join(''));
    h += K.f(v.m, K.l(30, 80, 310, 80, 'lm') + K.t(30, 98, '0', 's tm') + K.t(310, 98, '1', 's tm') + VV.punto(30 + 280 * 0.4 * v.m, 80, 'fA', 5) + K.t(142, 98, '0.4', 's ta'));
    h += K.f(v.u, K.r(30, 112, 280, 22, 'fc', 4) + K.r(30, 112, 280 / 3, 22, 'fg', 4) + K.l(30 + 280 / 3, 112, 30 + 280 / 3, 134, 'gr') + K.l(30 + 560 / 3, 112, 30 + 560 / 3, 134, 'gr') +
      K.t(170, 154, '1/3 = 0.33… racional', 's tg'));
    const X = x => 30 + (x - 1) * 280;
    return h + K.f(v.r, K.t(170, 182, '√3 = 1.<tspan>7320508…</tspan> irracional', 's tf') + K.l(30, 200, 310, 200, 'lm') +
      [1, 1.7, 1.8, 2].map(x => K.l(X(x), 196, X(x), 204, 'lm') + K.t(X(x), 220, x, 's tm')).join('') + VV.punto(X(K.lerp(1, 1.732, v.r)), 200, 'fF', 5));
  };
  // Sumar exige décimos iguales; «de» es el cruce de dos franjas.
  const partes = (v, K) => {
    let h = K.r(30, 20, 280, 28, 'fc', 3) + K.f(1 - v.s, K.r(30, 60, 280, 28, 'fc', 3)) + K.r(30, 20, 140 * v.p, 28, 'fa', 3) +
      K.r(K.lerp(30, 170, v.s), K.lerp(60, 20, v.s), 56 * v.p, 28, 'fg', 3);
    h += K.f(v.t, Array.from({ length: 9 }, (_, i) => K.l(58 + i * 28, 20, 58 + i * 28, 48, 'lm') + K.f(1 - v.s, K.l(58 + i * 28, 60, 58 + i * 28, 88, 'lm'))).join(''));
    h += K.t(170, 112, v.s > 0.5 ? '5/10 + 2/10 = 7/10' : v.t > 0.5 ? '5/10 + 2/10' : '1/2 + 1/5', 'b ta');
    let g = K.r(100, 132, 140, 90, 'fc', 0) + K.r(100, 132, 84 * v.a, 90, 'fa', 0) + K.r(100, 132, 140, 60 * v.a, 'fg', 0);
    for (let i = 1; i < 5; i++) g += K.l(100 + i * 28, 132, 100 + i * 28, 222, 'lm');
    g += K.l(100, 162, 240, 162, 'lm') + K.l(100, 192, 240, 192, 'lm') + K.t(92, 167, '2/3', 'tg', 'end') + K.t(142, 242, '3/5', 'ta');
    h += K.f(v.a, g);
    return h + K.f(v.r, K.r(100, 132, 84, 60, 'fn', 0) + K.l(100, 192, 184, 192, 'lf gr') + K.l(184, 132, 184, 192, 'lf gr') +
      K.t(252, 156, '6 de 15', 'tf', 'start') + K.t(252, 180, '= 2/5', 'b tf', 'start'));
  };
  // La coma salta lugar por lugar y el exponente lleva la cuenta.
  const cientifica = (v, K) => {
    const sup = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n], n = Math.round(7 - v.c), m = Math.round(v.d - 1);
    let h = K.t(170, 18, '7 200 000', 'ta');
    '7200000'.split('').forEach((d, i) => { h += K.f(v.h * 7 - i, K.r(46 + i * 36, 42, 32, 34, i ? 'fc' : 'fa', 6) + K.t(62 + i * 36, 65, d, 'b')); });
    for (let j = 0; j < 6; j++) { const x = 296 - j * 36; h += K.f(7 - v.c - j, `<path class="xl lg" d="M${x} 38 Q${x - 18} 22 ${x - 36} 38"/>`); }
    h += K.c(44 + v.c * 36, 80, 5, 'fF');
    const mant = String(7200000 / 10 ** n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    h += K.t(170, 108, `${n > 3 ? Number((7.2 * 10 ** (6 - n)).toFixed(1)) : mant} · 10${sup(n)}`, 'b ta');
    h += K.f(v.q, `<circle class="xl lf d" cx="80" cy="80" r="11"/>` + VV.chip(170, 132, 'adelante: entre 1 y 10', 'fg'));
    let g = '';
    '0003'.split('').forEach((d, i) => { g += K.r(100 + i * 36, 152, 32, 34, i === 3 ? 'fa' : 'fc', 6) + K.t(116 + i * 36, 175, d, 'b'); });
    g += K.c(98 + v.d * 36, 190, 5, 'fF') + K.t(170, 214, `${Number((0.003 * 10 ** m).toFixed(3))} · 10${m ? '⁻' + sup(m) : sup(0)}`, 'b tg');
    h += K.f(v.s, g);
    return h + K.f(v.m, K.t(170, 240, '10⁶ · 10² = 10⁸, porque 6 + 2 = 8', 'tf'));
  };
  // Dos conjuntos en un universo: se enciende la región de cada operación.
  const operaciones = (v, K) => {
    const T = 42.55, B = 157.45, zona = (f, cls, d) => K.f(f, `<path class="xf ${cls} sn" d="${d}"/>`);
    let h = K.r(14, 14, 312, 168, 'fn', 8) + K.t(28, 34, 'U', 'tm');
    h += zona(v.k, 'ff', 'M14 14 H326 V182 H14 Z M60 100 a70 70 0 1 0 140 0 a70 70 0 1 0 -140 0 Z').replace('class=', 'fill-rule="evenodd" class=');
    h += zona(v.a, 'fa', `M170 ${T} A70 70 0 1 0 170 ${B} A70 70 0 0 1 170 ${T} Z`) + zona(v.i, 'fg', `M170 ${T} A70 70 0 0 1 170 ${B} A70 70 0 0 1 170 ${T} Z`) +
      zona(v.b, 'fa', `M170 ${T} A70 70 0 1 1 170 ${B} A70 70 0 0 0 170 ${T} Z`);
    h += K.arc(130, 100, 70, 0, 360, 'la gr') + K.arc(210, 100, 70, 0, 360, 'lg gr') + K.t(66, 42, 'A', 'b ta') + K.t(272, 42, 'B', 'b tg');
    h += K.f(v.n, [[1, 104, 86], [2, 104, 126], [3, 170, 86], [4, 170, 126], [5, 240, 106], [6, 38, 164], [7, 304, 164]].map(([t, x, y]) => K.t(x, y, t, 'b')).join(''));
    return h + K.t(170, 206, v.t, 'ta');
  };
  // Cantan y bailan: la barra suma de más y se corre para contar una sola vez lo repetido.
  const union = (v, K) => {
    let h = K.f(v.l, `<path class="xf ff sn" d="M170 30.8 A56 56 0 0 1 170 109.2 A56 56 0 0 1 170 30.8 Z"/>`) + K.arc(130, 70, 56, 0, 360, 'la gr') + K.arc(210, 70, 56, 0, 360, 'lg gr');
    const p = (x, y, cls) => K.c(x, y, 5, cls);
    h += K.f(v.a, [[96, 52], [118, 52], [88, 74], [110, 74], [132, 74], [96, 96], [118, 96]].map(([x, y]) => p(x, y, 'fA')).join('') +
      [46, 58, 70, 82, 94].map(y => p(170, y, 'fF')).join('') + [[226, 52], [248, 64], [228, 88], [250, 90]].map(([x, y]) => p(x, y, 'fG')).join('') +
      K.t(46, 20, 'cantan: 12', 's ta') + K.t(296, 20, 'bailan: 9', 's tg'));
    h += K.f(v.l, K.t(170, 144, 'las dos: 5', 's tf'));
    const x = 190 - v.q * 65;
    h += K.f(v.d, K.r(34, 156, 156, 20, 'fa', 3) + K.r(x, 156, 117, 20, 'fg', 3) + K.r(125, 156, 65, 20, 'ff', 3) + K.r(x, 156, 65, 20, 'ff', 3) +
      K.t(170, 196, v.q > 0.5 ? `21 − 5 = 16 en alguno` : '12 + 9 = 21: sobran 5', 'ta'));
    return h + K.f(v.c, K.t(170, 220, '12 + 9 − 16 = 5 en las dos', 'tf'));
  };
  // Sucesión aritmética sobre la recta: saltos iguales de 6.
  const saltos = (v, K) => {
    const X = q => 20 + q * 5, n = Math.round(v.n);
    let h = K.t(170, 28, `saltos: ${n}`, 'b ta') + K.l(24, 100, 326, 100, 'lm');
    for (let i = 0; i <= 9; i++) {
      const x = X(4 + 6 * i), f = i ? c01(v.n - i + 1) : v.s;
      if (i) h += K.f(f, `<path class="xl lg" d="M${x - 30} 94 Q${x - 15} 62 ${x} 94"/>` + K.t(x - 15, 70, '+6', 's tg'));
      h += K.f(f, VV.punto(x, 100, 'fA', 5) + K.t(x, 122, 4 + 6 * i, 's')) + K.f(v.l * f, K.t(x, 142, i + 1, 's tm'));
    }
    h += K.f(v.l, K.t(170, 160, 'arriba el valor; abajo el lugar', 's tm'));
    return h + K.f(v.f, K.l(40, 172, 310, 172, 'lf gr') + K.l(40, 166, 40, 178, 'lf') + K.l(310, 166, 310, 178, 'lf') + K.t(170, 196, '4 + 9 · 6 = 4 + 54 = 58', 'b tf'));
  };
  // Barras de una sucesión: multiplicar por lo mismo, o ninguna de las dos.
  const razon = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.l(24, 170, 320, 170, 'lm');
    [v.a, v.b, v.c, v.d, v.e].forEach((q, i) => {
      const x = 34 + i * 60;
      const alto = Math.min(q * v.k, 126);
      if (q > 0.5) h += K.r(x, 170 - alto, 40, alto, i === 4 ? 'fg' : 'fa', Math.min(4, alto / 2)) + K.t(x + 20, 164 - alto, Math.round(q), 's');
    });
    (v.g || []).forEach((s, i) => { h += K.t(84 + i * 60, 190, s, 's tg'); });
    (v.r || []).forEach((s, i) => { h += K.t(84 + i * 60, 210, s, 's tf'); });
    return h;
  };

  xpLec('icf-ma-dispersion-1', [
    ['Regados o juntos',
      xpMira('dibujo', 'Empecemos por la idea: con el **mismo promedio**, los datos pueden estar juntos o **regados**.', { dib: datos, v: { s: 1, m: 0, c: 0, t: '' }, alto: 162 }, [
        ['Tres datos: cuatro, cinco y seis.', { m: 1 }],
        ['Ahora tres, cinco y siete: igual promedio.', { s: 2 }],
        ['Y uno, cinco y nueve: más regados.', { s: 4, t: 'mismo promedio, más dispersión' }],
        ['El rango mira solo los extremos.', {}, '$9 - 1 = 8$'],
        ['Hace falta mirar a todos los datos.', {}],
      ], 'Rango: el mayor menos el menor.'),
      xpHaz('fichas', 'Datos 2, 6, 7 y 13. Pon el promedio y el rango.', { slots: fila('promedio', 'rango'), fichas: ['7', '11', '6.5', '13', '28'], meta: ['7', '11'], alto: 96, pista: 'Suma y reparte; resta los extremos.' }, '$28 \\div 4 = 7$ y $13 - 2 = 11$.')],
    ['Varianza',
      xpMira('dibujo', 'Segunda idea: la **varianza** promedia los **cuadrados** de las desviaciones.', { dib: datos, v: { s: 2, m: 1, c: 0, t: '' }, alto: 162 }, [
        ['Las desviaciones son menos dos, cero y dos.', {}],
        ['Suman cero: por eso no sirven solas.', {}, '$-2 + 0 + 2 = 0$'],
        ['Se elevan al cuadrado.', { c: 1 }, '$4 + 0 + 4 = 8$'],
        ['Y esos cuadrados se promedian.', { t: 'varianza: 8 entre 3' }, '$8 \\div 3 \\approx 2.67$'],
        ['Más lejos, cuadrados más grandes.', { s: 3, t: 'varianza: 18 entre 3' }],
      ], 'Restar, elevar, promediar.'),
      xpHaz('fichas', 'Datos 4 y 10. Pon la suma de los cuadrados de las desviaciones y la varianza.', { slots: fila('suma', 'varianza'), fichas: ['18', '9', '6', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'El promedio es 7: se apartan 3.' }, '$9 + 9 = 18$ y $18 \\div 2 = 9$.')],
    ['Desviación estándar',
      xpMira('dibujo', 'Tercera idea: la **desviación estándar** es la **raíz** de la varianza.', { dib: desviacion, v: { q: 0, off: 0, k: 1, c: 0, f: 0 }, alto: 214 }, [
        ['Vuelve a la unidad de los datos.', { q: 1 }],
        ['Correr los datos no los separa.', { off: 100 }],
        ['Multiplicar sí los separa.', { off: 0, k: 3 }],
        ['Sirve para saber quién es más regular.', { k: 1, q: 0, c: 1 }],
        ['No dice quién es mejor, sino más parejo.', { f: 1 }],
      ], 'Raíz de la varianza.'),
      xpHaz('hoja', 'Dos máquinas llenan botellas de 500 mL en promedio. Subraya la **más confiable**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Desviación de 1 mL'], ['Desviación de 12 mL'], ['Da igual: mismo promedio']], pista: 'Busca la que varía menos.' }, 'Varía menos: casi todas quedan cerca de 500.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La varianza de unos tiempos (en s) es 36. Pon la desviación, y la desviación si todos tardan 4 s más.', { slots: fila('desviación', 'con 4 s más'), fichas: ['6', '6', '10', '18', '40'], meta: ['6', '6'], alto: 96, pista: 'Correr los datos no los separa.' }, '$\\sqrt{36} = 6$, y no cambia.')],
  ], 'Rango, cuadrados y raíz.');

  xpLec('icf-ma-dispersion-2', [
    ['Percentil',
      xpMira('dibujo', 'Empecemos por la idea: el **percentil** dice qué porcentaje queda **por debajo**.', { dib: percentil, v: { n: 0, b: 0, d: 0, p: 0, l: 0 }, alto: 246 }, [
        ['Doscientas personas hicieron una prueba.', { n: 40 }],
        ['Ciento cincuenta sacaron menos que Ana.', { b: 30 }],
        ['Se divide entre el total.', { d: 1 }],
        ['Ana está en el percentil 75.', { p: 1 }],
        ['No es su nota: es su lugar entre los demás.', { l: 1 }],
      ], 'Los de abajo entre el total.'),
      xpHaz('fichas', 'De 80 personas, 56 están por debajo. Pon el percentil y cuántas no están por debajo.', { slots: fila('percentil', 'no están'), fichas: ['70', '24', '56', '80', '30'], meta: ['70', '24'], alto: 96, pista: 'Divide 56 entre 80.' }, '$56 \\div 80 = 70\\%$ y $80 - 56 = 24$.')],
    ['La caja',
      xpMira('dibujo', 'Segunda idea: la caja parte los datos en **cuatro** grupos **iguales**.', { dib: caja, v: { k: 0, t: '' }, alto: 162 }, [
        ['Bigotes en uno y diez; caja de tres a ocho.', {}],
        ['La cuarta parte está hasta el primer corte.', { k: 1 }],
        ['La línea de adentro es la mediana.', { k: 2, t: 'mediana 5' }],
        ['La caja guarda la mitad central.', { k: 3, t: 'de 3 a 8: la mitad' }],
        ['Cada tramo tiene igual cantidad de datos.', { k: 4, t: 'tramo largo: más regados' }],
      ], 'Cuatro tramos, un cuarto en cada uno.'),
      xpHaz('fichas', 'Cuartiles 8, 11 y 20. Pon el largo de la caja y el porcentaje de datos hasta 11.', { slots: fila('caja', '%'), fichas: ['12', '50', '9', '25', '75'], meta: ['12', '50'], alto: 96, pista: '11 es la mediana.' }, '$20 - 8 = 12$ y la mitad queda hasta 11.')],
    ['Hallar los cortes',
      xpMira('dibujo', 'Tercera idea: se **ordena** y se busca el **medio** de cada mitad.', { dib: cuartiles, v: { n: 0, m: 0, a: 0, b: 0, c: 0 }, alto: 186 }, [
        ['Datos en orden: 2, 3, 5, 6, 9, 11 y 14.', { n: 7 }],
        ['El del medio es seis.', { m: 1 }],
        ['A la izquierda: 2, 3 y 5. Su medio es tres.', { a: 1 }],
        ['A la derecha: 9, 11 y 14. Su medio es once.', { b: 1 }],
        ['La caja mide ocho.', { c: 1 }, '$11 - 3 = 8$'],
      ], 'Ordenar, el medio y el medio de cada mitad.'),
      xpHaz('fichas', 'Datos: 1, 4, 4, 7, 8, 10 y 13. Pon el primer cuartil y la mediana.', { slots: fila('Q1', 'mediana'), fichas: ['4', '7', '8', '10', '1'], meta: ['4', '7'], alto: 96, pista: 'El del medio y el medio de los tres primeros.' }, 'El cuarto es 7; el medio de 1, 4 y 4 es 4.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'La caja de M va de 30 a 34; la de N, de 20 a 45. Subraya lo que se puede asegurar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['N tiene más datos'], ['La mitad central de M es más pareja'], ['M tiene mayor promedio']], pista: 'Compara el largo de las cajas.' }, 'La caja de M es más corta; lo demás no se sabe.')],
  ], 'Por debajo, cuatro tramos y el medio de cada mitad.');

  xpLec('icf-ma-dispersion-3', [
    ['La nube',
      xpMira('dibujo', 'Empecemos por la idea: en la **nube**, cada punto es un caso con **dos** datos.', { dib: nube, v: { s: 0.9, d: 0, l: 0, t: '' }, alto: 166 }, [
        ['Estos puntos suben de izquierda a derecha.', { t: 'correlación positiva' }],
        ['La línea de tendencia pasa por la mitad.', { l: 1 }],
        ['Si bajan, la correlación es negativa.', { s: -0.9, t: 'correlación negativa' }],
        ['Si no hay rumbo, casi no hay relación.', { s: 0, d: 1, l: 0, t: 'casi ninguna' }],
        ['Con la línea se puede predecir.', { s: 0.9, d: 0, l: 1, t: 'predecir' }],
      ], 'Sube, baja o no tiene rumbo.'),
      xpHaz('hoja', 'Subraya el par con correlación **negativa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Estudio y nota'], ['Velocidad y tiempo de viaje'], ['Estatura y talla de zapato']], pista: 'Una sube y la otra baja.' }, 'Más rápido, menos tiempo.')],
    ['Qué tan fuerte',
      xpMira('dibujo', 'Segunda idea: el **coeficiente** va de **−1 a 1**; cerca de los extremos es **fuerte**.', { dib: nube, v: { s: 1, d: -0.4, l: 1, t: 'r = 1' }, alto: 166 }, [
        ['Todos en línea y subiendo: uno.', {}],
        ['Algo regados: cerca de 0.9.', { d: 0.2, t: 'r ≈ 0.9' }],
        ['Muy regados: mucho más débil.', { s: 0.4, d: 0.6, t: 'r ≈ 0.3' }],
        ['En línea y bajando: menos uno.', { s: -1, d: -0.4, t: 'r = −1' }],
        ['El signo da el sentido, no la fuerza.', {}],
      ], 'Signo: sentido. Cercanía a 1 o −1: fuerza.'),
      xpHaz('hoja', 'Subraya la correlación **más fuerte**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['0.6'], ['0.1'], ['−0.92']], pista: 'No mires el signo: mira qué tan lejos está de 0.' }, '−0.92 está más cerca de −1.')],
    ['No es causa',
      xpMira('dibujo', 'Tercera idea: **ir juntas no es causar**.', { dib: causa, v: { a: 0, x: 0, l: 0, e: 0, z: 0 }, alto: 236 }, [
        ['Los días con más paraguas hay más choques.', { a: 1 }],
        ['Pero los paraguas no tienen la culpa.', { x: 1 }],
        ['Una tercera cosa mueve a las dos.', { l: 1 }],
        ['Un experimento cambia una sola cosa: paraguas en un día seco.', { e: 1 }],
        ['También puede ser pura casualidad.', { z: 1, e: 0, l: 0 }],
      ], 'Busca la tercera cosa.'),
      xpHaz('hoja', 'Los pueblos con más cigüeñas tienen más bebés. Subraya la mejor explicación.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los pueblos grandes tienen más techos y más familias'], ['Las cigüeñas traen bebés'], ['Los bebés atraen cigüeñas']], pista: '¿Qué hace aumentar las dos cosas?' }, 'El tamaño del pueblo explica las dos.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'La tendencia es y = 2x + 15. Pon lo que predice para x = 10 y el x en que predice 25.', { slots: fila('x = 10', 'y = 25'), fichas: ['35', '5', '25', '10', '65'], meta: ['35', '5'], alto: 96, pista: 'Reemplaza y después despeja.' }, '$20 + 15 = 35$ y $(25 - 15) \\div 2 = 5$.')],
  ], 'Rumbo, fuerza y cuidado con la causa.');

  xpLec('icf-ma-numeros-1', [
    ['El mismo número',
      xpMira('dibujo', 'Empecemos por la idea: una fracción, un decimal y un porcentaje pueden ser el **mismo** número.', { dib: mismo, v: { d: 0, m: 0, c: 0, u: 0, r: 0, t: '2/5' }, alto: 228 }, [
        ['Dos quintos son cuatro décimos.', { d: 1, t: '2/5 = 4/10' }],
        ['Es decir, cero punto cuatro.', { m: 1, t: '2/5 = 4/10 = 0.4' }],
        ['O cuarenta de cada cien.', { c: 1, t: '2/5 = 0.4 = 40 %' }],
        ['Un tercio se repite: es racional.', { u: 1 }],
        ['Este ni termina ni se repite.', { r: 1 }],
      ], 'La raya de la fracción es una división.'),
      xpHaz('fichas', 'Pon 9/20 como decimal y 0.08 como porcentaje.', { slots: fila('9/20', '0.08'), fichas: ['0.45', '8 %', '0.92', '80 %', '9.20'], meta: ['0.45', '8 %'], alto: 96, pista: 'Lleva 9/20 a denominador 100.' }, '$\\tfrac{45}{100}$ y $\\tfrac{8}{100}$.')],
    ['Sumar y multiplicar',
      xpMira('dibujo', 'Segunda idea: para **sumar** hacen falta partes **iguales**; para **multiplicar**, no.', { dib: partes, v: { p: 0, t: 0, s: 0, a: 0, r: 0 }, alto: 250 }, [
        ['Medios y quintos son de distinto tamaño.', { p: 1 }],
        ['Se pasan todos a décimos.', { t: 1 }],
        ['Y se suman: siete décimos.', { s: 1 }],
        ['«De» se vuelve multiplicación.', { a: 1 }],
        ['Se multiplica arriba y abajo.', { r: 1 }],
      ], 'Sumar: igualar partes. De: multiplicar.'),
      xpHaz('fichas', 'Pon 1/4 + 1/6, y 3/4 de 2/3.', { slots: fila('suma', 'de'), fichas: ['5/12', '1/2', '2/10', '5/7', '1/12'], meta: ['5/12', '1/2'], alto: 96, pista: 'Usa doceavos en la suma.' }, '$\\tfrac{3 + 2}{12}$ y $\\tfrac{6}{12}$.')],
    ['Notación científica',
      xpMira('dibujo', 'Tercera idea: un número **entre 1 y 10** por una **potencia de 10**.', { dib: cientifica, v: { h: 0, c: 7, q: 0, d: 1, s: 0, m: 0 }, alto: 250 }, [
        ['Siete millones doscientos mil.', { h: 1 }, '$7\\,200\\,000$'],
        ['El número queda entre uno y diez.', { q: 1 }],
        ['La coma corrió seis lugares.', { c: 1 }, '$7.2 \\cdot 10^6$'],
        ['Los pequeños llevan exponente negativo.', { s: 1, d: 4 }, '$0.003 = 3 \\cdot 10^{-3}$'],
        ['Al multiplicar, los exponentes se suman.', { m: 1 }, '$10^6 \\cdot 10^2 = 10^8$'],
      ], 'Grandes: positivo. Pequeños: negativo.'),
      xpHaz('fichas', 'Pon el exponente de 950 000 y el de 0.00095, con 9.5 adelante.', { slots: fila('950 000', '0.00095'), fichas: ['5', '−4', '4', '−5', '6'], meta: ['5', '−4'], alto: 96, pista: 'Cuenta los lugares que corre la coma.' }, '$9.5 \\cdot 10^5$ y $9.5 \\cdot 10^{-4}$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un libro de 2 · 10² hojas mide 2 · 10⁻² m de grueso. Subraya el grueso de cada hoja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10⁴ m'], ['10⁻⁴ m'], ['4 · 10⁰ m']], pista: 'Divide y resta los exponentes.' }, '$\\tfrac{2}{2} = 1$ y $-2 - 2 = -4$.')],
  ], 'El mismo número, partes iguales y potencias.');

  xpLec('icf-ma-numeros-2', [
    ['Cuatro zonas',
      xpMira('dibujo', 'Empecemos por la idea: con **dos** grupos hay **cuatro** zonas.', { dib: venn, v: { a: 0, b: 0, u: 0, t: '' }, alto: 172 }, [
        ['Veinte personas; diez en A y siete en B.', { t: '20 en total' }],
        ['Cuatro están en los dos: al centro.', { b: 1 }],
        ['Quedan seis solo en A y tres solo en B.', { a: 1 }, '$10 - 4 \\; y \\; 7 - 4$'],
        ['Los demás quedan afuera.', { u: 1 }, '$20 - 13 = 7$'],
        ['Se llena del centro hacia afuera.', { t: 'del centro hacia afuera' }],
      ], 'Centro, lunas y afuera.'),
      xpHaz('fichas', 'De 30: 18 en A, 14 en B y 8 en los dos. Pon solo A y los de afuera.', { slots: fila('solo A', 'afuera'), fichas: ['10', '6', '18', '8', '2'], meta: ['10', '6'], alto: 96, pista: 'Empieza por el centro.' }, '$18 - 8 = 10$; $30 - 24 = 6$.')],
    ['Operaciones',
      xpMira('dibujo', 'Segunda idea: **unión**, **intersección**, **diferencia** y **complemento**.', { dib: operaciones, v: { n: 0, a: 0, i: 0, b: 0, k: 0, t: '' }, alto: 214 }, [
        ['Dos conjuntos con elementos comunes.', { n: 1, t: 'A y B comparten el 3 y el 4' }],
        ['En alguno de los dos, sin repetir.', { a: 1, i: 1, b: 1, t: 'unión: {1, 2, 3, 4, 5}' }],
        ['En los dos a la vez.', { a: 0, b: 0, t: 'intersección: {3, 4}' }],
        ['En A, pero no en B.', { a: 1, i: 0, t: 'A − B: {1, 2}' }],
        ['Todo lo demás del universo.', { a: 0, k: 1, t: 'complemento de A: {5, 6, 7}' }],
      ], 'Alguno, los dos, uno y no el otro, lo demás.'),
      xpHaz('hoja', 'P = {a, e, o} y Q = {e, i}. Subraya **P − Q**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['{e}'], ['{i}'], ['{a, o}']], pista: 'Quita de P lo que también está en Q.' }, 'La e está en los dos: quedan a y o.')],
    ['Contar la unión',
      xpMira('dibujo', 'Tercera idea: al sumar, los **repetidos** se cuentan **dos** veces.', { dib: union, v: { a: 0, l: 0, d: 0, q: 0, c: 0 }, alto: 228 }, [
        ['Doce cantan y nueve bailan.', { a: 1 }],
        ['Cinco hacen las dos cosas.', { l: 1 }],
        ['Al sumar se contaron dos veces.', { d: 1 }, '$12 + 9 = 21$'],
        ['Se quitan una vez.', { q: 1 }, '$21 - 5 = 16$'],
        ['Con esa cuenta también se halla el cruce.', { c: 1 }, '$12 + 9 - 16 = 5$'],
      ], 'Sumar y quitar una vez lo repetido.'),
      xpHaz('fichas', 'En alguno hay 40; A tiene 25 y B, 23. Pon los de los dos y los de solo B.', { slots: fila('los dos', 'solo B'), fichas: ['8', '15', '48', '17', '23'], meta: ['8', '15'], alto: 96, pista: 'Suma y resta lo que pasa de 40.' }, '$48 - 40 = 8$ y $23 - 8 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'De 100 hogares, 70 tienen internet y 50 televisión por cable; 15 no tienen nada. Subraya cuántos tienen las dos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['20'], ['35'], ['85']], pista: 'Quita primero los 15.' }, '$70 + 50 - 85 = 35$.')],
  ], 'Zonas, operaciones y repetidos.');

  xpLec('icf-ma-numeros-3', [
    ['Sumar lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: en la **aritmética** siempre se **suma** lo mismo.', { dib: saltos, v: { s: 0, n: 0, f: 0, l: 0 }, alto: 206 }, [
        ['Empieza en cuatro y suma seis.', { s: 1 }],
        ['El segundo es diez.', { n: 1 }],
        ['Al lugar diez se llega con nueve saltos.', { n: 9 }, '$9 \\cdot 6 = 54$'],
        ['Cuatro más 54 son 58.', { f: 1 }],
        ['Siempre un salto menos que el lugar.', { l: 1 }],
      ], 'Primero más (lugar − 1) saltos.'),
      xpHaz('fichas', '9, 13, 17… Pon el salto y el término del lugar 6.', { slots: fila('salto', 'lugar 6'), fichas: ['4', '29', '33', '24', '6'], meta: ['4', '29'], alto: 96, pista: 'Son cinco saltos.' }, '$9 + 5 \\cdot 4 = 29$.')],
    ['Multiplicar por lo mismo',
      xpMira('dibujo', 'Segunda idea: en la **geométrica** siempre se **multiplica** por lo mismo.', { dib: razon, v: { a: 0, b: 0, c: 0, d: 0, e: 0, k: 1.5, g: [], r: [], t: '' }, alto: 218 }, [
        ['Se divide uno entre el anterior: dos.', { a: 5, b: 10, c: 20, d: 40, g: ['× 2', '× 2', '× 2'], t: '5, 10, 20, 40' }],
        ['También puede ir bajando.', { a: 81, b: 27, c: 9, d: 3, g: ['× 1/3', '× 1/3', '× 1/3'], t: '81, 27, 9, 3' }],
        ['Cuatro pasos para el lugar cinco.', { a: 5, b: 10, c: 20, d: 40, e: 80, g: ['× 2', '× 2', '× 2', '× 2'], t: 'lugar 5: 5 · 2⁴ = 80' }],
        ['Los saltos crecen: no es ni una ni otra.', { a: 1, b: 3, c: 6, d: 10, e: 0, k: 10, g: ['+ 2', '+ 3', '+ 4'], t: '1, 3, 6, 10' }],
        ['Resta y divide para saber.', { r: ['× 3', '× 2', '× 1.67'] }],
      ], 'Primero por razón a la (lugar − 1).'),
      xpHaz('fichas', '2, 10, 50… Pon la razón y el lugar 5.', { slots: fila('razón', 'lugar 5'), fichas: ['5', '1250', '250', '8', '6250'], meta: ['5', '1250'], alto: 96, pista: 'Multiplica por 5 cuatro veces.' }, '$2 \\cdot 5^4 = 1\\,250$.')],
    ['El límite',
      xpMira('dibujo', 'Tercera idea: algunas sucesiones se **acercan** a un número sin pasarlo.', { dib: mitad, v: { n: 0, t: '' }, alto: 150 }, [
        ['Cada paso recorre la mitad de lo que falta.', {}],
        ['Primero se recorre la mitad.', { n: 1, t: '1/2' }, '$\\tfrac12$'],
        ['Luego van tres cuartos del camino.', { n: 2, t: '3/4' }],
        ['Luego van siete octavos del camino.', { n: 3, t: '7/8' }],
        ['Se acerca a uno todo lo que se quiera.', { n: 8, t: 'se acerca a 1' }],
      ], 'El límite es a donde se acerca.'),
      xpHaz('hoja', 'Subraya a qué se acerca 7 − 1/n.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['7'], ['6'], ['0']], pista: 'Piensa en un n enorme.' }, 'La fracción casi desaparece.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un remedio: 20 mg hoy y cada día la mitad. Subraya a cuánto se acerca el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['30 mg'], ['40 mg'], ['Crece sin parar']], pista: 'Siempre falta lo último que se tomó.' }, '$20 + 10 + 5 + \\ldots$ se acerca a 40.')],
  ], 'Sumar, multiplicar y acercarse.');
}
;
//#archivo js/explora-icf-ma-12-pasos.js
// Preicfes · Matemáticas, mundos 12 «Dispersión y Comparación» y 13 «Números y Sucesiones», paso a paso (spec
// 2026-11-28-preicfes-paso-a-paso): desde el promedio, la mediana, la fracción y el conjunto hasta lo que pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Ahorros de cuatro amigos (a, b, c, e, en miles); m enciende el promedio 5 y d las desviaciones.
  const ahorros = (v, K) => {
    const Y = q => 150 - q * 14;
    return [v.a, v.b, v.c, v.e].map((q, i) => {
      const x = 60 + i * 64;
      return K.r(x, Y(q), 36, q * 14, 'fa', 3) + K.t(x + 18, 168, String(Math.round(q)), 's tm') + K.f(v.d, K.l(x + 18, Y(q), x + 18, Y(5), 'lo gr'));
    }).join('') + K.l(40, 150, 320, 150, 'lm') + K.f(v.m, K.l(40, Y(5), 320, Y(5), 'lg d') + K.t(322, Y(5) + 4, '5', 's tg', 'start')) + K.t(170, 22, v.t || '', 'ta');
  };
  // Siete tiempos que se ordenan (o de 0 a 1); m resalta la mediana.
  const DES = [9, 3, 7, 1, 12, 5, 8], ORD = [...DES].sort((a, b) => a - b);
  const ordena = (v, K) => DES.map((n, i) => {
    const x = K.lerp(40 + i * 43, 40 + ORD.indexOf(n) * 43, v.o);
    return K.r(x - 16, 50, 32, 32, v.m && n === 7 ? 'fg' : 'fc', 4) + K.t(x, 72, n, 'b');
  }).join('') + K.f(v.m, K.t(169, 110, 'mediana: 7', 's tg')) + K.t(170, 128, v.t || '', 'ta');
  // Dos cajas sobre una recta de 0 a 12: A (2, 4, 6, 7, 10) y B (3, 5, 8, 11, 12).
  const cajas = (v, K) => {
    const X = x => 30 + x * 23, una = (q, y, cls) => K.l(X(q[0]), y + 12, X(q[4]), y + 12, 'gr') + K.r(X(q[1]), y, X(q[3]) - X(q[1]), 24, cls, 2) +
      K.f(v.m, K.l(X(q[2]), y, X(q[2]), y + 24, 'lo gr'));
    let h = K.l(30, 140, 310, 140, 'lm');
    for (let i = 0; i <= 12; i += 2) h += K.t(X(i), 158, i, 's tm');
    return h + una([2, 4, 6, 7, 10], 40, 'fa') + una([3, 5, 8, 11, 12], 90, 'fg') + K.t(16, 57, 'A', 'b ta') + K.t(16, 107, 'B', 'b tg') +
      K.f(v.q, K.l(X(8), 82, X(12), 82, 'lg gr') + K.t(X(10), 78, 'la mitad de B', 's tg')) + K.f(v.l, K.t(170, 22, 'caja más larga: más regados', 's')) + K.t(170, 176, v.t || '', 'ta');
  };
  // Horas de estudio y puntaje: aparecen n puntos; l guía de Ana; r tendencia; o un punto raro; e predicción lejana.
  const PT = [[1, 30], [2, 40], [3, 42], [4, 55], [5, 58], [6, 70]];
  const nube = (v, K) => {
    const X = x => 50 + x * 36, Y = y => 160 - y * 1.8;
    let h = K.l(40, 160, 320, 160, 'lm') + K.l(40, 20, 40, 160, 'lm') + K.t(318, 176, 'horas', 's tm', 'end') + K.t(46, 18, 'puntaje', 's tm', 'start');
    for (let i = 1; i <= 6; i++) h += K.t(X(i), 176, i, 's tm');
    h += K.f(v.r, K.l(X(0.6), Y(26.8), X(6.4), Y(73.2), 'lg d'));
    h += K.f(v.e, K.l(X(6.4), Y(73.2), X(7.4), Y(81.2), 'lo d') + K.t(X(7.4), Y(81.2) + 24, '¿?', 'b', 'end'));
    h += PT.slice(0, Math.round(v.n)).map(([x, y]) => K.c(X(x), Y(y), 5, 'fa')).join('');
    h += K.f(v.l, K.l(X(2), Y(40), X(2), 160, 'lg d') + K.l(40, Y(40), X(2), Y(40), 'lg d') + K.t(X(2) + 8, Y(40) - 6, 'Ana (2, 40)', 's', 'start'));
    return h + K.f(v.o, K.c(X(5.5), Y(22), 6, 'fF') + K.t(X(5.5) - 10, Y(22) + 4, 'raro', 's', 'end'));
  };
  // Barra partida en d pedazos iguales, con n pintados.
  const barra = (v, K) => {
    const d = Math.round(v.d), w = 260 / d;
    let h = '';
    for (let i = 0; i < d; i++) h += K.r(40 + i * w, 50, w - 3, 40, i < Math.round(v.n) ? 'fa' : 'fc', 3);
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Un conjunto: e pone a martes y miércoles adentro; f pone el lunes afuera.
  const conjunto = (v, K) => K.r(16, 8, 308, 140, 'fn', 6) + K.c(130, 80, 62, 'fa') + K.t(312, 28, 'días de la semana', 's tm', 'end') + K.t(130, 32, 'empiezan por m', 's ta') +
    K.f(v.e, K.t(130, 76, 'martes', 'b') + K.t(130, 100, 'miércoles', 'b')) + K.f(v.f, K.t(260, 90, 'lunes', 'b')) + K.t(170, 170, v.t || '', 'ta');
  // Venn de fútbol (F) y baloncesto (B) en un grupo de 40.
  const venn = (v, K) => K.r(16, 8, 308, 130, 'fn', 6) + K.c(134, 73, 52, 'fa') + K.c(206, 73, 52, 'fg') + K.t(80, 28, 'F', 'b ta') + K.t(262, 28, 'B', 'b tg') +
    K.f(v.b, K.t(170, 78, '7', 'b')) + K.f(v.a, K.t(112, 78, '11', 'b')) + K.f(v.c, K.t(228, 78, '8', 'b')) + K.f(v.u, K.t(300, 128, '14', 'b')) + K.t(170, 160, v.t || '', 'ta');
  // Cuatro diagramas de teatro (T) y canto (C); n: rótulo de cada uno.
  const DG = [[[45, 40, 22], [115, 40, 22]], [[80, 44, 16], [80, 40, 34]], [[80, 40, 34], [80, 44, 16]], [[64, 40, 26], [100, 40, 26]]];
  const diagramas = (v, K) => DG.map((cs, i) => {
    const ox = 14 + (i % 2) * 166, oy = 8 + Math.floor(i / 2) * 92;
    const [t, c] = cs, nt = i === 2 ? 'C' : 'T';
    return K.r(ox, oy, 156, 84, (v.n || [])[i] === 'sirve' ? 'fg' : 'fn', 6) + K.t(ox + 14, oy + 22, 'ABCD'[i], 'b') + K.t(ox + 150, oy + 18, (v.n || [])[i] || '', 's tm', 'end') +
      (i === 1 ? K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg') + K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') : i === 2 ? K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')
        : K.c(ox + t[0], oy + t[1] + 4, t[2], 'fa') + K.c(ox + c[0], oy + c[1] + 4, c[2], 'fg')) +
      (i === 1 ? K.t(ox + 80, oy + 52, 'T', 's') + K.t(ox + 80, oy + 24, 'C', 's') : i === 2 ? K.t(ox + 80, oy + 52, 'C', 's') + K.t(ox + 80, oy + 24, 'T', 's')
        : K.t(ox + t[0] - (i === 3 ? 10 : 0), oy + 48, nt, 's') + K.t(ox + c[0] + (i === 3 ? 10 : 0), oy + 48, 'C', 's'));
  }).join('') + K.t(170, 196, v.t || '', 'ta');
  // n cuadrados hechos con palillos.
  const palillos = (v, K) => {
    const n = Math.round(v.n), x0 = 40, y0 = 40, s = 44;
    let h = '';
    for (let k = 0; k <= n; k++) h += K.l(x0 + k * s, y0, x0 + k * s, y0 + s, 'la gr');
    for (let k = 0; k < n; k++) h += K.l(x0 + k * s, y0, x0 + (k + 1) * s, y0, 'la gr') + K.l(x0 + k * s, y0 + s, x0 + (k + 1) * s, y0 + s, 'la gr');
    return h + K.t(170, 124, v.t || '', 'ta');
  };
  // Dos grupos con el mismo rango: puntos apilados sobre dos rectas.
  const engano = (v, K) => {
    const X = x => 20 + x * 32, L = [[76, [[2, 0], [5, 0], [5, 1], [5, 2], [8, 0]], 'fA'], [176, [[2, 0], [2, 1], [5, 0], [8, 0], [8, 1]], 'fG']];
    let h = K.f(v.p, K.l(X(5), 24, X(5), 80, 'lm d') + K.l(X(5), 124, X(5), 180, 'lm d') + K.t(X(5), 16, 'promedio 5', 's tm'));
    L.forEach(([y, d, tono], g) => {
      h += K.l(X(1), y, X(9), y, 'lm') + K.t(20, y - 8, 'AB'[g], g ? 'b tg' : 'b ta');
      d.forEach(([x, k], i) => { h += K.f(v.d * 5 - i, K.c(X(x), y - 11 - k * 15, 6.5, tono)); });
      h += K.f(v.r, K.l(X(2), y + 12, X(8), y + 12, 'lf gr') + K.l(X(2), y + 6, X(2), y + 18, 'lf') + K.l(X(8), y + 6, X(8), y + 18, 'lf') + K.t(X(3.5), y + 30, 'rango 6', 's tf'));
    });
    h += K.f(v.a, `<ellipse class="xl la d" cx="${X(5)}" cy="50" rx="16" ry="28"/>` + K.t(322, 46, 'apretado', 's ta', 'end'));
    h += K.f(v.b, VV.flecha(X(5) - 6, 136, X(2) + 6, 136, 'lg gr', { fluye: true }) + VV.flecha(X(5) + 6, 136, X(8) - 6, 136, 'lg gr', { fluye: true }) +
      K.t(X(3.5), 129, '3', 's tg') + K.t(X(6.5), 129, '3', 's tg') + K.t(322, 130, 'regado', 's tg', 'end'));
    h += K.f(v.e, K.t(322, 106, 'desviación ≈ 1.9', 's ta', 'end') + K.t(322, 206, 'desviación ≈ 2.7', 's tg', 'end'));
    return h + K.f(v.m, K.t(170, 228, 'B está más disperso', 'tg'));
  };
  // 3/8, 0.4 y 35 %: cada uno como barra y todos sobre la misma recta.
  const comparar = (v, K) => {
    let h = K.f(v.a, VV.barra(20, 28, 300, 14, 0.375 * v.a, 'fA', '3/8 = 3 ÷ 8', '0.<tspan>375</tspan>')) +
      K.f(v.b, VV.barra(20, 70, 300, 14, 0.4 * v.b, 'fG', '0.4', '0.<tspan>400</tspan>')) + K.f(v.c, VV.barra(20, 112, 300, 14, 0.35 * v.c, 'fF', '35 % = 35 ÷ 100', '0.<tspan>350</tspan>'));
    const X = x => 40 + (x - 0.3) * 1733;
    h += K.f(v.o, K.l(24, 176, 320, 176, 'lm') + [0.3, 0.35, 0.4, 0.45].map(x => K.l(X(x), 171, X(x), 181, 'lm') + K.t(X(x), 198, x.toFixed(2), 's tm')).join('') +
      [[0.35, '35 %', 'fF', 'tf'], [0.375, '3/8', 'fA', 'ta'], [0.4, '0.4', 'fG', 'tg']].map(([x, s, f, c]) => VV.punto(X(K.lerp(0.3, x, v.o)), 176, f, 6) + K.t(X(x), 156, s, 's ' + c)).join(''));
    return h + K.f(v.t, VV.flecha(X(0.375), 226, X(0.375), 206, 'la') + VV.chip(X(0.375), 240, 'queda en medio', 'fa'));
  };
  // Diez términos en barras: el décimo solo, o todos emparejados en cinco columnas de 24.
  const parejas = (v, K) => {
    const X = i => 22 + i * 30, A = i => (3 + 2 * i) * 5, p = v.p;
    let h = K.t(170, 20, p > 0.5 ? 'cinco parejas de 24' : '3, 5, 7… cada vez 2 más', 'tm') + K.l(14, 170, 326, 170, 'lm');
    for (let i = 0; i < 10; i++) {
      const arriba = i > 4, j = arriba ? 9 - i : i, x = K.lerp(X(i), X(j), p), pie = arriba ? 170 - p * A(j) : 170;
      const tono = i === 9 && v.t > 0.5 ? 'ff' : arriba && p > 0.5 ? 'fg' : i === 9 && v.k > 0.5 ? 'fg' : v.s > 0.5 ? 'fa' : 'fc';
      h += K.f(v.n - i, K.r(x, pie - A(i), 22, A(i), tono, 3) + K.f(1 - 20 * p, K.t(x + 11, pie - A(i) - 6, 3 + 2 * i, i === 9 && v.k > 0.5 ? 'b tg' : 's')));
    }
    for (let j = 0; j < 5; j++) h += K.f(4 * p - 3, K.t(X(j) + 11, 44, '24', 's tg'));
    h += K.f(4 * p - 3, K.t(248, 108, '5 · 24', 'b ta') + K.t(248, 134, '= 120', 'b ta'));
    h += K.f(v.k * (1 - v.t), K.t(170, 196, 'término 10: 3 + 9 · 2 = 21', 'tg'));
    return h + K.f(2 * v.t - 1, K.t(170, 196, 'término 10: 21, pero la suma: 120', 'tf'));
  };

  xpAmplia('icf-ma-dispersion-1', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: qué tan lejos del promedio',
        xpMira('dibujo', 'Antes de la varianza: la **desviación** de un dato es cuánto se aleja del **promedio**.', { dib: ahorros, v: { a: 2, b: 4, c: 6, e: 8, m: 0, d: 0, t: '' }, alto: 180 }, [
          ['En «Promedio, mediana y moda» viste que el promedio reparte todo en partes iguales.', {}],
          ['Cuatro amigos ahorraron 2, 4, 6 y 8 mil.', { t: 'ahorros en miles' }],
          ['Si lo juntan y lo reparten igual, cada uno tendría cinco.', { m: 1, t: 'promedio: 5' }, '$20 \\div 4 = 5$'],
          ['La desviación de cada dato es lo que le falta o le sobra para llegar al promedio.', { d: 1 }],
          ['El de 2 queda a tres por debajo; el de 8, a tres por encima.', { t: 'se alejan 3, 1, 1 y 3' }],
          ['La dispersión dice qué tan lejos quedan, en general, del promedio.', {}],
        ], 'Desviación: distancia de un dato al promedio.'),
        xpHaz('fichas', 'Datos: 10, 12, 14 y 16. Pon el promedio y cuánto se aleja de él el 10.', { slots: fila('promedio', 'se aleja'), fichas: ['13', '3', '6', '12', '52'], meta: ['13', '3'], alto: 96, pista: 'Suma, reparte entre 4 y luego resta.' }, '$52 \\div 4 = 13$ y $13 - 10 = 3$.')],
    ],
    despues: [
      ['Más difícil: el rango engaña',
        xpMira('dibujo', 'El **rango** solo mira los dos extremos. Dos grupos pueden tener el mismo rango y estar muy distinto de regados.', { dib: engano, v: { d: 0, p: 0, r: 0, a: 0, b: 0, m: 0, e: 0 }, alto: 236 }, [
          ['Los dos grupos van de dos a ocho y su promedio es cinco.', { d: 1, p: 1, r: 1 }, '$25 \\div 5 = 5$'],
          ['En A, tres datos están justo en el promedio.', { a: 1 }],
          ['En B, cuatro datos están a tres de distancia.', { b: 1 }],
          ['B está más disperso aunque el rango sea igual.', { m: 1 }],
          ['Por eso la desviación estándar mira a todos los datos.', { e: 1 }],
        ], 'El rango mira dos datos; la desviación mira a todos.'),
        xpHaz('hoja', 'Los tres grupos tienen promedio 7. Subraya el de **mayor** desviación estándar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['7, 7, 7, 7'], ['4, 6, 8, 10'], ['1, 7, 7, 13']], pista: 'Mira qué tan lejos del 7 quedan los datos, y cuánto pesan los lejanos.' }, 'Se alejan 6, 0, 0 y 6: sus cuadrados suman 72.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos atletas tienen el mismo promedio, 12.0 s, en 100 m. La desviación de Juan es 0.2 s y la de Pedro, 0.9 s. ¿Qué conclusión es válida?', { letras: ['A', 'B', 'C', 'D'], paras: [['Juan es más rápido.'], ['Los tiempos de Juan son más parejos.'], ['Pedro corrió más carreras.'], ['Pedro siempre corre más lento.']] }, [
        ['La desviación dice qué tan parejos son, no quién gana.', {}],
        ['Con el mismo promedio, ninguno es más rápido en general.', { luz: [0], nota: { 0: 'no lo dice' } }],
        ['La desviación no cuenta cuántas carreras hubo.', { luz: [2], nota: { 2: 'no lo dice' } }],
        ['«Siempre» es un absoluto que los datos no permiten.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Menor desviación: tiempos más parecidos entre sí. Sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Menor desviación es más parejo, no mejor ni más rápido.'),
      xpHaz('hoja', 'Dos panaderías venden en promedio 50 panes al día; la desviación de A es 4 y la de B, 15. Subraya la conclusión válida.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['A vende más panes.'], ['B nunca vende 50 panes.'], ['Las ventas de A cambian menos de un día a otro.'], ['B tiene más clientes.']], pista: 'La desviación mide cuánto cambian los datos, no cuánto se vende.' }, 'Desviación 4 frente a 15: A es más estable.')],
    cierre: 'La dispersión mide qué tan lejos del promedio quedan los datos; menor desviación es más parejo, no mejor.',
  });

  xpAmplia('icf-ma-dispersion-2', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: ordenar y el del medio',
        xpMira('dibujo', 'Percentiles y cajas se construyen con una sola idea: **ordenar** los datos y buscar el **del medio**.', { dib: ordena, v: { o: 0, m: 0, t: '' }, alto: 140 }, [
          ['En «Promedio, mediana y moda» viste que la mediana es el dato del medio.', {}],
          ['Siete tiempos de llegada, en minutos, en desorden.', { t: 'en desorden' }],
          ['Primero se ordenan de menor a mayor.', { o: 1, t: 'en orden' }],
          ['El del medio deja tres a cada lado: es siete.', { m: 1, t: 'tres a cada lado' }],
          ['Con un número par de datos, se promedian los dos del centro.', { t: 'par: promedio de los dos centrales' }],
        ], 'Ordena; la mediana deja la misma cantidad de datos a cada lado.'),
        xpHaz('fichas', 'Datos: 6, 2, 9, 4, 11, 7. Pon los dos del centro y la mediana.', { slots: fila('centro 1', 'centro 2', 'mediana'), fichas: ['6', '7', '6.5', '4', '9'], meta: ['6', '7', '6.5'], alto: 96, pista: 'Ordena primero; con seis datos, el medio queda entre el tercero y el cuarto.' }, '2, 4, 6, 7, 9, 11: la mediana es $\\tfrac{6 + 7}{2} = 6.5$.')],
    ],
    despues: [
      ['Más difícil: comparar dos cajas',
        xpMira('dibujo', 'El examen pone **dos cajas** juntas y pide comparar. Cada caja tiene un cuarto de los datos en cada tramo.', { dib: cajas, v: { m: 0, q: 0, l: 0, t: '' }, alto: 184 }, [
          ['La línea de adentro es la mediana: seis en A y ocho en B.', { m: 1 }],
          ['La mediana no es el promedio: el promedio puede ser otro.', { t: 'mediana no es promedio' }],
          ['En B, la mitad de los datos pasa de ocho; en A, menos de la cuarta parte.', { q: 1 }],
          ['Una caja más larga indica datos más regados, no más datos.', { l: 1 }],
          ['Las dos pueden tener la misma cantidad de datos.', { t: 'mismo número de datos' }],
        ], 'La caja muestra dónde está cada cuarto, no cuántos datos hay.'),
        xpHaz('hoja', 'Una caja tiene mínimo 10, cuartiles 20, 25 y 30, y máximo 50. Subraya qué parte de los datos está entre 20 y 30.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['25 %'], ['50 %'], ['75 %']], pista: 'Entre el primer y el tercer cuartil está la caja.' }, 'La caja guarda la mitad central: dos cuartos.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una prueba de 400 estudiantes, Sara quedó en el percentil 90. ¿Qué afirmación es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sara sacó 90 puntos.'], ['Sara respondió bien el 90 % de las preguntas.'], ['Unos 360 estudiantes sacaron menos que Sara.'], ['Solo 10 estudiantes sacaron más que Sara.']] }, [
        ['El percentil es un lugar en la fila, no una nota.', {}],
        ['Esta toma el 90 como puntaje.', { luz: [0], nota: { 0: 'no es nota' } }],
        ['Esta lo toma como el porcentaje de preguntas buenas.', { luz: [1], nota: { 1: 'no es aciertos' } }],
        ['Esta confunde el 10 % con 10 personas: serían cuarenta.', { luz: [3], nota: { 3: '10 % no es 10' } }, '$0.10 \\cdot 400 = 40$'],
        ['El 90 % de 400 son 360 por debajo: sirve.', { luz: [2], nota: { 2: 'sirve' } }, '$0.9 \\cdot 400 = 360$'],
      ], 'Percentil p: el p % de los datos queda por debajo.'),
      xpHaz('hoja', 'De 250 aspirantes, Tomás quedó en el percentil 60. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Tomás sacó 60 puntos.'], ['Unos 150 aspirantes sacaron menos que Tomás.'], ['60 aspirantes sacaron más que él.'], ['Tomás acertó el 60 % de la prueba.']], pista: 'El percentil dice qué parte de los aspirantes quedó por debajo.' }, '$0.6 \\cdot 250 = 150$ por debajo.')],
    cierre: 'Ordena y busca el medio; la caja parte en cuartos y el percentil es un lugar en la fila, no una nota.',
  });

  xpAmplia('icf-ma-dispersion-3', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: un punto por persona',
        xpMira('dibujo', 'Un **diagrama de dispersión** pone un punto por cada caso, con **dos** datos: uno en cada eje.', { dib: nube, v: { n: 0, l: 0, r: 0, o: 0, e: 0 }, alto: 184 }, [
          ['En «Pendiente como razón de cambio» viste que una recta que sube tiene pendiente positiva.', {}],
          ['Aquí cada punto es una persona: horas de estudio y puntaje.', { n: 1 }],
          ['Ana estudió dos horas y sacó 40: su punto va en (2, 40).', { n: 2, l: 1 }],
          ['Con más personas aparece una nube de puntos.', { n: 6, l: 0 }],
          ['Si la nube sube, a más horas suele haber más puntaje.', { r: 1 }],
        ], 'Cada punto es un caso con dos datos; la nube muestra cómo van juntos.'),
        xpHaz('hoja', 'Cada punto es un día: temperatura y helados vendidos. La nube sube. Subraya lo que se puede leer.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Los días más calientes suelen venderse más helados.'], ['Cada grado más vende exactamente 10 helados más.'], ['El calor no tiene relación con los helados.']], pista: 'Una nube que sube dice «suele», no «exactamente».' }, 'Una nube que sube: correlación positiva.')],
    ],
    despues: [
      ['Más difícil: el punto raro y predecir lejos',
        xpMira('dibujo', 'Dos trampas: un **punto raro** que cambia la lectura y **predecir** muy lejos de los datos medidos.', { dib: nube, v: { n: 6, l: 0, r: 1, o: 0, e: 0 }, alto: 184 }, [
          ['Esta nube sube con claridad.', {}],
          ['Aparece un punto raro: mucho estudio y poco puntaje.', { o: 1 }],
          ['Debilita la correlación, pero no la vuelve negativa.', {}],
          ['Otra trampa: alargar la línea muy lejos de los datos.', { e: 1 }],
          ['Con datos de 1 a 6 horas, predecir para 20 horas no es confiable.', {}],
        ], 'Un punto raro debilita; predecir fuera de los datos no es confiable.'),
        xpHaz('hoja', 'Con niños de 2 a 10 años, la línea es estatura = 6 · edad + 80, en cm. Subraya la predicción **menos** confiable.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['A los 5 años: 110 cm'], ['A los 8 años: 128 cm'], ['A los 40 años: 320 cm']], pista: 'Busca la edad que queda fuera de los datos medidos.' }, 'Los 40 años están lejos de los datos: nadie mide 3.2 m.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En 30 ciudades, donde hay más bibliotecas hay menos delitos (r = −0.7). ¿Qué conclusión se apoya en los datos?', { letras: ['A', 'B', 'C', 'D'], paras: [['Construir bibliotecas baja los delitos.'], ['Hay una relación negativa y bastante fuerte entre las dos.'], ['No hay relación porque r es negativo.'], ['Toda ciudad con muchas bibliotecas tiene pocos delitos.']] }, [
        ['Los datos muestran que van juntas, no que una cause la otra.', {}],
        ['Esta afirma una causa: haría falta un experimento.', { luz: [0], nota: { 0: 'causa' } }],
        ['Esta lee el signo como si no hubiera relación.', { luz: [2], nota: { 2: 'signo' } }],
        ['Esta generaliza a todas: una correlación admite excepciones.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['Negativa y bastante fuerte, sin hablar de causa: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Correlación dice sentido y fuerza; nunca causa ni «todos».'),
      xpHaz('hoja', 'En 50 familias, las que tienen más carros gastan más en comida (r = 0.6). Subraya la conclusión que se apoya en los datos.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Comprar un carro hace gastar más en comida.'], ['Las familias con más carros suelen gastar más en comida.'], ['No hay relación: 0.6 está lejos de 1.'], ['Toda familia con dos carros gasta más que una con uno.']], pista: 'Descarta las que hablan de causa, de siempre o de ninguna relación.' }, 'Positiva y moderada: «suelen», sin causa.')],
    cierre: 'Cada punto es un caso; la nube dice si van juntas y qué tan fuerte, pero ir juntas no es causar.',
  });

  xpAmplia('icf-ma-numeros-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** parte un entero en pedazos iguales y toma algunos.', { dib: barra, v: { d: 5, n: 0, t: '' }, alto: 136 }, [
          ['En «Porcentajes y cambios» viste que el 25 % es la cuarta parte.', {}],
          ['El de abajo, el denominador, dice en cuántos pedazos iguales se parte.', { t: 'denominador: 5 pedazos' }],
          ['El de arriba, el numerador, dice cuántos pedazos se toman.', { n: 3, t: '3/5' }],
          ['La raya es una división: tres entre cinco da 0.6.', { t: '3/5 = 0.6' }, '$3 \\div 5 = 0.6$'],
          ['Y 0.6 es lo mismo que 60 de cada 100: el 60 %.', { t: '3/5 = 0.6 = 60 %' }],
        ], 'Abajo, en cuántas partes; arriba, cuántas se toman.'),
        xpHaz('fichas', 'Una barra está partida en 8 pedazos iguales y se pintan 2. Pon la fracción simplificada y su decimal.', { slots: fila('fracción', 'decimal'), fichas: ['1/4', '0.25', '1/8', '0.28', '4/2'], meta: ['1/4', '0.25'], alto: 96, pista: 'Dos de ocho es lo mismo que una de cuatro.' }, '$\\tfrac{2}{8} = \\tfrac{1}{4} = 0.25$.')],
    ],
    despues: [
      ['Más difícil: comparar formas distintas',
        xpMira('dibujo', 'Para comparar números escritos de distinta forma, se pasan **todos a decimal**. ¿Cuál es mayor: 3/8, 0.4 o 35 %?', { dib: comparar, v: { a: 0, b: 0, c: 0, o: 0, t: 0 }, alto: 254 }, [
          ['Tres octavos es tres entre ocho.', { a: 1 }, '$3 \\div 8 = 0.375$'],
          ['Al decimal se le agregan ceros para comparar cifra por cifra.', { b: 1 }],
          ['El porcentaje se divide entre cien.', { c: 1 }],
          ['Ya en decimales, se ordenan sin problema.', { o: 1 }],
          ['Trampa: creer que 3/8 es grande porque el ocho es grande.', { t: 1 }],
        ], 'Todo a decimal, con las mismas cifras, y después se compara.'),
        xpHaz('fichas', 'Pon el **mayor** y el **menor** de: 2/3, 0.6 y 65 %.', { slots: fila('mayor', 'menor'), fichas: ['2/3', '0.6', '65 %'], meta: ['2/3', '0.6'], alto: 96, pista: 'Pasa todos a decimal: 2 entre 3 da 0.666…' }, '0.666…, 0.6 y 0.65.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una célula mide $2 \\cdot 10^{-5}$ m y un grano de arena, $5 \\cdot 10^{-4}$ m. ¿Cuántas veces más grande es el grano?', { letras: ['A', 'B', 'C', 'D'], paras: [['2.5 veces'], ['25 veces'], ['250 veces'], ['0.04 veces']] }, [
        ['Cuántas veces más grande: se divide el grande entre el pequeño.', {}, '$\\tfrac{5 \\cdot 10^{-4}}{2 \\cdot 10^{-5}}$'],
        ['Los números de adelante: cinco entre dos es 2.5.', {}],
        ['Las potencias se restan: menos cuatro menos menos cinco es uno.', {}, '$10^{-4 - (-5)} = 10^1$'],
        ['Esta olvidó la potencia de diez.', { luz: [0], nota: { 0: 'sin la potencia' } }],
        ['Esta dividió al revés: daría menos de uno.', { luz: [3], nota: { 3: 'al revés' } }],
        ['2.5 por 10 da 25: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Divide los números de adelante y resta los exponentes.'),
      xpHaz('hoja', 'Un glóbulo rojo mide $8 \\cdot 10^{-6}$ m y una hormiga, $4 \\cdot 10^{-3}$ m. Subraya cuántas veces más larga es la hormiga.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['50 veces'], ['500 veces'], ['5 000 veces'], ['0.002 veces']], pista: 'Divide los números de adelante y resta los exponentes; 4 entre 8 da 0.5.' }, '$0.5 \\cdot 10^{3} = 500$.')],
    cierre: 'Fracción, decimal y porcentaje son el mismo número; para comparar, a decimal; en potencias, resta exponentes.',
  });

  xpAmplia('icf-ma-numeros-2', {
    conecta: 'icf-ma-azar-4',
    desde: [
      ['Desde cero: qué es un conjunto',
        xpMira('dibujo', 'Un **conjunto** es una colección bien definida: se sabe con seguridad quién está y quién no.', { dib: conjunto, v: { e: 0, f: 0, t: '' }, alto: 180 }, [
          ['En «Tablas y eventos dependientes» contaste casos en una tabla de dos entradas.', {}],
          ['Ejemplo: los días de la semana que empiezan por m.', { t: 'el rectángulo es el universo' }],
          ['Martes y miércoles cumplen: son sus elementos y van adentro.', { e: 1, t: 'elementos: adentro' }],
          ['El lunes no empieza por m: queda afuera, pero en el universo.', { f: 1, t: 'el resto: afuera' }],
          ['«Los días bonitos» no sería un conjunto: depende del gusto.', { t: 'bien definido: sin gustos' }],
        ], 'Conjunto: se sabe quién está; el rectángulo es el universo.'),
        xpHaz('hoja', 'Subraya la colección que **sí** es un conjunto bien definido.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las canciones bonitas'], ['Los números pares menores que 10'], ['Las personas altas del barrio']], pista: 'Busca la que no depende del gusto de cada quien.' }, '{2, 4, 6, 8}: no hay duda de quién está.')],
    ],
    despues: [
      ['Más difícil: «juega fútbol» no es «solo fútbol»',
        xpMira('dibujo', 'De 40 estudiantes, 18 juegan fútbol, 15 baloncesto y 7 los dos. Las palabras **solo** y **ninguno** mandan.', { dib: venn, v: { a: 0, b: 0, c: 0, u: 0, t: '' }, alto: 172 }, [
          ['«Juegan fútbol» incluye a los que también juegan baloncesto.', { t: '18 incluye a los 7' }],
          ['Siete juegan los dos: van al centro.', { b: 1, t: 'centro: 7' }],
          ['Solo fútbol: dieciocho menos siete, once.', { a: 1, t: 'solo F: 11' }, '$18 - 7 = 11$'],
          ['Solo baloncesto: quince menos siete, ocho.', { c: 1, t: 'solo B: 8' }, '$15 - 7 = 8$'],
          ['Ninguno: cuarenta menos los que están adentro.', { u: 1, t: 'ninguno: 14' }, '$40 - 26 = 14$'],
          ['Trampa: restar 18 y 15 de 40 sin quitar el cruce.', {}, '$40 - 33 = 7$'],
        ], 'Llena el centro primero; «solo» resta el cruce.'),
        xpHaz('fichas', 'De 50 personas, 30 leen noticias en el celular, 25 en papel y 12 de las dos formas. Pon solo papel y ninguna.', { slots: fila('solo papel', 'ninguna'), fichas: ['13', '7', '25', '12', '5'], meta: ['13', '7'], alto: 96, pista: 'Empieza por el centro, 12, y después cuenta los de adentro.' }, '$25 - 12 = 13$; adentro hay 43 y $50 - 43 = 7$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('dibujo', 'Todos los que hacen teatro (T) también cantan (C), pero algunos que cantan no hacen teatro. ¿Qué diagrama lo representa?', { dib: diagramas, v: { n: ['', '', '', ''], t: '' }, alto: 200 }, [
        ['«Todos los de teatro cantan»: nadie de teatro queda fuera de canto.', { t: 'T no se sale de C' }],
        ['Separados diría que nadie hace las dos cosas.', { n: ['nadie ambas', '', '', ''] }],
        ['Aquí canto está dentro de teatro: está invertido.', { n: ['nadie ambas', '', 'invertido', ''] }],
        ['Al cruzarse, queda gente de teatro que no canta.', { n: ['nadie ambas', '', 'invertido', 'T sobra'] }],
        ['Teatro dentro de canto, y canto con gente de sobra: sirve.', { n: ['nadie ambas', 'sirve', 'invertido', 'T sobra'] }],
      ], '«Todos los A son B»: el círculo de A va dentro del de B.'),
      xpHaz('hoja', 'Todas las aves tienen plumas y ningún reptil tiene plumas. Subraya cómo quedan los conjuntos de reptiles (R) y aves (A).', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['R y A se cruzan.'], ['R queda dentro de A.'], ['R y A quedan separados.'], ['A queda dentro de R.']], pista: 'Si un reptil no tiene plumas, ¿puede ser ave?' }, 'Ningún reptil es ave: no se tocan.')],
    cierre: 'Un conjunto deja claro quién está; llena el diagrama del centro hacia afuera y lee bien «todos» y «solo».',
  });

  xpAmplia('icf-ma-numeros-3', {
    conecta: 'icf-ma-curvas-2',
    desde: [
      ['Desde cero: una lista con lugares',
        xpMira('dibujo', 'Una **sucesión** es una lista en orden: primero, segundo, tercero… Cada lugar tiene su número.', { dib: palillos, v: { n: 0, t: '' }, alto: 136 }, [
          ['En «Exponenciales y logarítmicas» viste cantidades que se multiplican paso a paso.', {}],
          ['Con palillos, un cuadrado usa cuatro.', { n: 1, t: 'lugar 1: 4 palillos' }],
          ['Dos cuadrados pegados usan siete: el lado del medio se comparte.', { n: 2, t: '4, 7' }],
          ['Tres usan diez: cada cuadrado nuevo suma tres.', { n: 3, t: '4, 7, 10' }],
          ['Para el lugar n: uno más tres por n.', { n: 4, t: 'lugar n: 1 + 3n' }, '$1 + 3 \\cdot 4 = 13$'],
        ], 'La regla del lugar n permite saltar a cualquier término.'),
        xpHaz('fichas', 'Con la regla 1 + 3n, pon cuántos palillos usan 10 cuadrados y cuántos cuadrados se hacen con 61 palillos.', { slots: fila('10 cuadrados', 'con 61'), fichas: ['31', '20', '30', '21', '40'], meta: ['31', '20'], alto: 96, pista: 'Reemplaza n = 10; para 61, quita uno y divide entre tres.' }, '$1 + 30 = 31$ y $(61 - 1) \\div 3 = 20$.')],
    ],
    despues: [
      ['Más difícil: término o suma',
        xpMira('dibujo', 'El examen distingue **el término** de un lugar y **la suma** de varios. Sucesión 3, 5, 7…', { dib: parejas, v: { n: 0, k: 0, s: 0, p: 0, t: 0 }, alto: 206 }, [
          ['La sucesión 3, 5, 7… suma dos cada vez.', { n: 10 }],
          ['El término diez está a nueve saltos del tres.', { k: 1 }, '$3 + 9 \\cdot 2 = 21$'],
          ['La suma de los diez primeros junta todos los términos.', { k: 0, s: 1 }],
          ['Se emparejan primero y último: cinco parejas de 24.', { p: 1 }, '$5 \\cdot 24 = 120$'],
          ['Trampa: responder 21 cuando piden la suma.', { k: 1, t: 1 }],
        ], 'Término: un lugar. Suma: todos hasta ese lugar.'),
        xpHaz('fichas', '2, 6, 10, 14… Pon el término 8 y la suma de los 8 primeros.', { slots: fila('término 8', 'suma de 8'), fichas: ['30', '128', '32', '34', '256'], meta: ['30', '128'], alto: 96, pista: 'Siete saltos de 4; luego empareja el primero con el último.' }, '$2 + 7 \\cdot 4 = 30$ y $4 \\cdot 32 = 128$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tira de papel de 2 m se dobla por la mitad una y otra vez. ¿Qué afirmación sobre su largo es correcta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Tras el tercer doblez mide 0.5 m.'], ['Su largo se acerca a 0.'], ['Pierde 0.5 m en cada doblez.'], ['Tras 4 dobleces mide 0.']] }, [
        ['Cada doblez multiplica el largo por un medio: 1, 0.5, 0.25…', {}, '$2 \\cdot \\tfrac{1}{2} = 1$'],
        ['Esta cuenta un doblez de menos: 0.5 m es tras el segundo.', { luz: [0], nota: { 0: 'un paso menos' } }],
        ['Esta resta siempre lo mismo: sería aritmética.', { luz: [2], nota: { 2: 'resta' } }],
        ['Esta dice que llega a cero: solo se acerca.', { luz: [3], nota: { 3: 'no llega' } }],
        ['El largo se achica sin fin hacia cero: sirve.', { luz: [1], nota: { 1: 'sirve' } }],
      ], 'Multiplicar por menos de 1 acerca a cero sin llegar.'),
      xpHaz('hoja', 'Un tanque pierde la mitad de su agua cada semana; hoy tiene 80 litros. Subraya la afirmación correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En 2 semanas tiene 40 litros.'], ['Cada semana pierde 40 litros.'], ['El agua se acerca a 0 sin llegar a 0.'], ['En 4 semanas queda vacío.']], pista: 'Escribe 80, 40, 20, 10… y mira qué hace la lista.' }, '80, 40, 20, 10, 5… cada vez la mitad.')],
    cierre: 'Una sucesión es una lista con lugares: halla la regla, separa término de suma y mira a qué se acerca.',
  });
}
;
//#archivo js/explora-icf-lc.js
// Preicfes · Lectura Crítica, mundo 1 «Lo que Dice el Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-literal-1', [
  ['Volver al texto',
    xpMira('hoja', 'Empecemos por la idea: la respuesta casi siempre **está escrita**. Hay que volver a buscarla.', { paras: [['La feria abre los jueves.', 'Desde agosto, también los domingos.'], ['Los puestos de comida cierran a las seis.']] }, [
      ['Te preguntan: ¿qué días abre la feria?', {}],
      ['De memoria dirías «los jueves».', { luz: [0] }],
      ['Pero el texto agrega algo: también los domingos.', { luz: [1], sello: { 1: 'dato' } }],
      ['Con las dos oraciones la respuesta está completa.', { luz: [0, 1] }],
      ['Recordar no es lo mismo que leer: vuelve y señala.', {}],
    ], 'La respuesta se señala con el dedo en el texto, no se recuerda.'),
    xpHaz('hoja', 'Subraya la oración que dice **por qué** cerró la biblioteca.', { modo: 'toca', meta: [2], paras: [['La biblioteca cerró el lunes.', 'Tenía doce mil libros.'], ['Una gotera dañó el techo de la sala.', 'Volverá a abrir en marzo.']], pista: 'Esa no dice la causa del cierre.' }, 'El dato que responde «por qué» es la causa.')],
  ['Qué hace cada párrafo',
    xpMira('hoja', 'Segunda idea: cada párrafo tiene un **oficio** dentro del texto.', { paras: [['Cada año se botan toneladas de ropa.'], ['Pasa porque sale muy barata y dura poco.'], ['En un barrio abrieron un taller para remendar.'], ['Reparar es la mejor manera de no comprar.']] }, [
      ['El primero muestra un problema.', { luz: [0], nota: { 0: 'problema' } }],
      ['El segundo dice por qué pasa.', { luz: [1], nota: { 1: 'causa' } }],
      ['El tercero da un ejemplo de salida.', { luz: [2], nota: { 2: 'ejemplo' } }],
      ['El último recoge todo en una idea.', { luz: [3], nota: { 3: 'conclusión' } }],
      ['Con ese mapa sabes a qué párrafo volver.', {}],
    ], 'No preguntes de qué habla un párrafo: pregunta qué hace.'),
    xpHaz('hoja', 'Pon al margen qué hace cada párrafo.', { modo: 'margen', rotulos: ['propone', 'plantea el problema', 'da un ejemplo'], meta: [1, 2, 0], paras: [['El parque está oscuro de noche.'], ['El viernes, por ejemplo, un niño se cayó.'], ['La junta debería poner tres lámparas.']], pista: 'Alguno no va ahí. Busca «por ejemplo» y «debería».' }, 'Las palabras «por ejemplo» y «debería» delatan el oficio.')],
  ['Dice, se deduce o no está',
    xpMira('hoja', 'Tercera idea: una opción puede estar **escrita**, **deducirse** o ser **inventada**.', { letras: ['1', 'a', 'b', 'c'], paras: [['El tren salió a las ocho y llegó a las once.'], ['El tren salió a las ocho.'], ['El viaje duró tres horas.'], ['El tren iba lleno.']] }, [
      ['Arriba está todo lo que sabemos.', { luz: [0] }],
      ['Que salió a las ocho está escrito.', { luz: [0, 1], nota: { 1: 'lo dice' } }],
      ['Que duró tres horas sale de juntar las dos horas.', { luz: [0, 2], nota: { 2: 'se deduce' } }],
      ['Que iba lleno no sale de ninguna parte.', { luz: [3], nota: { 3: 'no está' } }],
      ['Sonar posible no basta: hay que poder señalar de dónde sale.', {}],
    ], 'Si no puedes señalar de dónde sale, la opción es inventada.'),
    xpHaz('hoja', 'Texto: «Nora riega el jardín cada noche desde que no llueve». **Tacha** las dos inventadas.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['Nora riega de noche.'], ['Nora odia el verano.'], ['Cuando llovía no regaba todas las noches.'], ['El jardín es de su abuela.']], pista: 'Alguna de las tachadas sale de «desde que no llueve».' }, 'Lo del verano y la abuela suena posible, pero nadie lo escribió.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La rana vive en el páramo, canta al amanecer y come mosquitos». De la rana se dice todo, **EXCEPTO**… Subráyala.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Dónde vive'], ['Cuándo canta'], ['Cuánto mide'], ['Qué come']], pista: 'Esa sí está en la oración. Busca la que se queda sin lugar.' }, 'En un EXCEPTO, la respuesta es la que no encuentras.')],
], 'Vuelve al texto, usa el mapa de párrafos y pide siempre la prueba escrita.');

xpLec('icf-lc-literal-2', [
  ['La palabra en su lugar',
    xpMira('hoja', 'Empecemos por la idea: una palabra vale lo que vale **en esa oración**.', { letras: ['A', 'B', 'C'], paras: [['El río', 'corre', 'hacia el sur.'], ['Ana', 'corre', 'con los gastos.'], ['El rumor', 'corre', 'por el barrio.']] }, [
      ['Tres veces la misma palabra.', { luz: [1, 4, 7] }],
      ['El río corre: fluye.', { luz: [0, 1, 2], nota: { 0: 'fluye' } }],
      ['Ana corre con los gastos: los paga.', { luz: [3, 4, 5], nota: { 1: 'paga' } }],
      ['El rumor corre: se extiende.', { luz: [6, 7, 8], nota: { 2: 'se extiende' } }],
      ['La prueba: cambia la palabra y lee la oración completa.', {}],
    ], 'Prueba cada opción en la oración: se queda la que no cambia el sentido.'),
    xpHaz('hoja', 'Pon al margen lo que significa «levantar» en cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['construir', 'alzar', 'despertar'], meta: [1, 2, 0], paras: [['Levantar la caja del piso.'], ['Levantar al niño a las seis.'], ['Levantar una casa en un año.']], pista: 'Alguna no encaja: ponla en la oración y léela.' }, 'Caja, niño y casa dicen cuál es el sentido.')],
  ['Hilos hacia atrás',
    xpMira('hoja', 'Segunda idea: palabras como «ella», «lo» o «este» **apuntan** a algo ya dicho.', { paras: [['La jardinera', 'trasplantó', 'el rosal', 'en mayo.'], ['Ella', 'sabía que', 'este', 'no aguanta el sol.']] }, [
      ['Alguien sabía algo: «Ella». ¿Quién es?', { luz: [4] }],
      ['Femenino y sabe algo: es la jardinera.', { luz: [0, 4], sello: { 4: 'jardinera' } }],
      ['Y algo no aguanta el sol: «este». ¿Qué es?', { luz: [6] }],
      ['Masculino y es una planta: el rosal.', { luz: [2, 6], sello: { 6: 'rosal' } }],
      ['Género, número y sentido: las tres pruebas.', {}],
      ['Si al ponerlo en su lugar suena absurdo, no era ese.', {}],
    ], 'Busca hacia atrás lo que concuerda en género, número y sentido.'),
    xpHaz('hoja', 'Subraya a qué apunta **«las»** en «… y las guardó en el cajón».', { modo: 'toca', meta: [2], paras: [['Pedro abrió', 'el sobre,', 'contó las monedas', 'sobre la mesa', 'y las guardó en el cajón.']], pista: 'Debe ser femenino, plural y caber en un cajón.' }, '«Las» es femenino y plural: solo las monedas.')],
  ['Bisagras y signos',
    xpMira('hoja', 'Tercera idea: conectores y signos dicen **cómo se unen** las ideas.', { paras: [['Llovió toda la noche;', 'sin embargo,', 'el río no creció.'], ['Por eso', 'nadie evacuó.'], ['Hubo un solo «héroe»:', 'el que llegó tarde a todo.']] }, [
      ['«Sin embargo» opone: se esperaba que creciera.', { luz: [1], nota: { 0: 'contraste' } }],
      ['«Por eso» trae la consecuencia.', { luz: [3], nota: { 1: 'consecuencia' } }],
      ['Las comillas de «héroe» no citan: se burlan.', { luz: [5], nota: { 2: 'ironía' } }],
      ['Y los dos puntos anuncian la explicación.', { luz: [5, 6] }],
      ['Tapa el conector y di tú qué pasa entre las dos ideas.', {}],
    ], 'El conector dice si la idea choca, resulta o suma; el signo, cómo leerla.'),
    xpHaz('hoja', 'Subraya el conector que anuncia una **consecuencia**.', { modo: 'toca', meta: [3], paras: [['Aunque', 'el bus llegó tarde,', 'nadie protestó;'], ['así que', 'salimos tranquilos', 'y además', 'cantando.']], pista: 'Ese no presenta un resultado. Busca el conector que lo anuncia.' }, '«Así que» trae lo que resulta.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La ley buscaba frenar la tala; no obstante, esta aumentó». Subraya a qué apunta **«esta»**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['la ley'], ['la tala'], ['la búsqueda']], pista: 'Ponla en su lugar: ¿qué pudo aumentar, si la ley quería frenarlo?' }, '«Esta» recoge lo más cercano, y solo la tala aumenta.')],
], 'Prueba la palabra en su oración, tira el hilo hacia atrás y lee los conectores.');
;
//#archivo js/explora-icf-lc-pasos.js
// Preicfes · Lectura Crítica, mundo 1 «Lo que Dice el Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada
// explicación empieza desde cero (dato, oración, párrafo, contexto, referente), sube al caso que despista y termina mostrando cómo
// lo pregunta el examen, con las trampas de cada opción. Textos breves propios.
{
  xpAmplia('icf-lc-literal-1', {
    conecta: 'icf-lc-bases-4',
    desde: [
      ['Desde cero: qué es un dato',
        xpMira('hoja', 'Antes de las palabras difíciles: un **texto** es un grupo de oraciones sobre algo. Cada **dato** es una cosa que el texto afirma.', { paras: [['La tienda de doña Rosa abre a las seis.'], ['Vende pan, leche y huevos.'], ['Los sábados les fía a los vecinos.']] }, [
          ['Ya leíste por párrafos. Ahora, más de cerca: un texto corto de tres oraciones.', { luz: [0, 1, 2] }],
          ['Cada oración afirma algo: eso es un dato.', { luz: [0], nota: { 0: 'dato' } }],
          ['Este dato dice qué vende la tienda.', { luz: [1], nota: { 1: 'dato' } }],
          ['Y este dice cuándo fía y a quién.', { luz: [2], nota: { 2: 'dato' } }],
          ['Una pregunta literal pide un dato que está escrito.', {}],
          ['Leer con lupa es buscar ese dato, palabra por palabra.', {}],
        ], 'Un dato es lo que el texto afirma; la pregunta literal lo pide tal cual.'),
        xpHaz('hoja', 'Pregunta: **¿quién** viaja gratis? Subraya la oración que lo responde.', { modo: 'toca', meta: [2], paras: [['El bus a Girardot sale cada hora.'], ['El pasaje cuesta 35 000 pesos.'], ['Los niños menores de cinco años no pagan.']], pista: 'Esa oración habla del horario o del precio. Busca la que dice quién no paga.' }, 'La respuesta está escrita: los niños menores de cinco años.')],
      ['Desde cero: oración y párrafo',
        xpMira('hoja', 'Otra pieza básica: la **oración** y el **párrafo**. Con ellas se arma todo texto.', { paras: [['Mi barrio tiene una cancha.', 'Allí juegan los niños por la tarde.'], ['El año pasado se dañó la malla.', 'Los vecinos hicieron una rifa para arreglarla.']] }, [
          ['Una oración empieza con mayúscula y termina en punto.', { luz: [0] }],
          ['Esta es otra oración: dice algo más.', { luz: [1] }],
          ['Juntas forman un párrafo: las dos hablan de la cancha.', { luz: [0, 1], nota: { 0: 'párrafo 1' } }],
          ['Con el punto aparte empieza otro párrafo.', { luz: [2], nota: { 1: 'párrafo 2' } }],
          ['Este segundo párrafo cuenta un problema y su arreglo.', { luz: [2, 3] }],
        ], 'Oración: una idea con su punto. Párrafo: varias oraciones sobre lo mismo.'),
        xpHaz('hoja', 'Pon al margen de qué habla cada párrafo.', { modo: 'margen', rotulos: ['lo que cambió', 'cómo es el lugar'], meta: [1, 0], paras: [['La biblioteca queda junto al parque.', 'Tiene dos pisos.'], ['En enero pintaron las paredes.', 'También cambiaron las sillas.']], pista: 'Alguno no va ahí: uno describe el lugar y otro cuenta lo que se hizo.' }, 'Uno describe y el otro cuenta un cambio.')],
    ],
    despues: [
      ['Más difícil: cierto, pero no está',
        xpMira('hoja', 'Un paso más: la opción más peligrosa es la que **es verdad en el mundo**, pero el texto no la dice.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El café crece mejor a la sombra de árboles altos, que lo protegen del sol fuerte.'], ['La sombra protege al café del sol fuerte.'], ['Colombia vende mucho café a otros países.'], ['El café nunca crece al sol.']] }, [
          ['Arriba, el texto. Abajo, tres opciones.', { luz: [0] }],
          ['La primera dice lo mismo con otras palabras.', { luz: [1], nota: { 1: 'lo dice' } }],
          ['La segunda es cierta en el mundo, pero el texto no la dice.', { luz: [2], tacha: [2], nota: { 2: 'no está' } }],
          ['La tercera usa «nunca»: el texto dice «mejor», no «solo».', { luz: [3], tacha: [3], nota: { 3: 'exagera' } }],
          ['Palabras como nunca, siempre y todos piden una prueba igual de fuerte.', {}],
        ], 'Que algo sea verdad en el mundo no basta: tiene que estar en el texto.'),
        xpHaz('hoja', 'Texto: «La guadua crece rápido y se usa para construir casas en el Eje Cafetero». **Tacha** las dos que el texto no dice.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1, 2], paras: [['La guadua sirve para construir.'], ['La guadua es la planta más rápida del mundo.'], ['La guadua es más barata que el ladrillo.']], pista: 'Una de las tachadas sí está en el texto, dicha de otra forma.' }, 'Lo del mundo entero y lo del ladrillo nadie lo escribió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen la pregunta literal empieza con «Según el texto…». Las opciones falsas casi siempre **suenan bien**.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['En la vereda, la escuela tiene una sola maestra. Ella enseña a los cinco grados en el mismo salón, por turnos.'], ['La maestra enseña a varios grados en un salón.'], ['La escuela necesita más maestras.'], ['Todos los niños de la vereda estudian allí.'], ['Los cinco grados tienen salones distintos.']] }, [
        ['La pregunta: según el texto, ¿qué es cierto de la escuela?', { luz: [0] }],
        ['B puede ser verdad, pero el texto no lo dice: es una opinión.', { luz: [2], nota: { 2: 'no está' } }],
        ['C usa «todos»: el texto no habla de todos los niños.', { luz: [3], nota: { 3: 'absoluto' } }],
        ['D usa las palabras del texto, pero dice lo contrario.', { luz: [4], nota: { 4: 'lo cambia' } }],
        ['A dice lo mismo con otras palabras: esa es.', { luz: [1], nota: { 1: 'lo dice' } }],
        ['Antes de elegir, señala en el texto la frase que la respalda.', { luz: [0, 1] }],
      ], 'La correcta se puede señalar en el texto; las trampas suenan bien, pero no.'),
      xpHaz('hoja', 'Texto: «El mercado campesino llega a la plaza cada quince días, con frutas de seis veredas». Según el texto, ¿qué es cierto?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El mercado es más barato que el supermercado.'], ['Llega todas las semanas.'], ['Trae frutas de varias veredas.'], ['Todas las frutas del pueblo vienen de ahí.']], pista: 'Esa opción suena posible, pero no la puedes señalar en el texto. Busca la que repite el dato con otras palabras.' }, 'Seis veredas son varias: el dato está escrito.')],
    cierre: 'Señala el dato en el texto, mira qué hace cada párrafo y desconfía de lo que suena bien pero no está.',
  });

  xpAmplia('icf-lc-literal-2', {
    conecta: 'icf-lc-literal-1',
    desde: [
      ['Desde cero: contexto y referente',
        xpMira('hoja', 'Antes de las palabras difíciles: una palabra puede tener **varios sentidos**, y algunas palabras solo **apuntan** a otras.', { paras: [['Juan', 'tomó', 'el bus.'], ['Juan', 'tomó', 'una decisión.'], ['Juan', 'lo', 'perdió por llegar tarde.']] }, [
          ['En la lección de datos del texto viste que la respuesta se señala, no se recuerda.', {}],
          ['Aquí «tomó» significa subirse al bus.', { luz: [1, 2], nota: { 0: 'se subió' } }],
          ['Aquí la misma palabra significa decidir.', { luz: [4, 5], nota: { 1: 'decidió' } }],
          ['El sentido depende de las palabras vecinas: eso es el contexto.', { luz: [1, 4] }],
          ['«Lo» no dice nada solo: apunta al bus, su referente.', { luz: [7], sello: { 7: 'el bus' } }],
          ['Contexto para el sentido; referente para lo que se apunta.', {}],
        ], 'Contexto: las palabras vecinas dan el sentido. Referente: aquello a lo que apunta un «lo» o un «ella».'),
        xpHaz('hoja', '«Marta compró una mesa y la pintó de verde». Subraya el **referente** de «la».', { modo: 'toca', meta: [2], paras: [['Marta', 'compró', 'una mesa', 'y la pintó de verde.']], pista: 'Pon cada opción en lugar de «la»: ¿qué se pinta de verde?' }, 'Lo que se pinta de verde es la mesa.')],
    ],
    despues: [
      ['Más difícil: el sinónimo que no encaja',
        xpMira('hoja', 'Un paso más: un sinónimo de diccionario puede **romper** la oración. Siempre se prueba en el texto.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El equipo', 'sufrió', 'una dura', 'derrota.'], ['El equipo sufrió una rígida derrota.'], ['El equipo sufrió una lenta derrota.'], ['El equipo sufrió una dolorosa derrota.']] }, [
          ['Te piden cambiar «dura» sin cambiar el sentido.', { luz: [2] }],
          ['«Rígida» es sinónimo de dura, pero de una piedra.', { luz: [4], tacha: [4], nota: { 1: 'otro sentido' } }],
          ['«Lenta» cabe en la oración, pero dice otra cosa.', { luz: [5], tacha: [5], nota: { 2: 'cambia' } }],
          ['En una derrota, «dura» habla de dolor, no de algo sólido.', { luz: [2] }],
          ['«Dolorosa» conserva lo que la oración quería decir.', { luz: [6], nota: { 3: 'encaja' } }],
        ], 'El sinónimo correcto es el que sirve en esa oración, no en el diccionario.'),
        xpHaz('hoja', '«La empresa **despidió** a veinte trabajadores». Subraya lo que significa en esta oración.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Les dijo adiós.'], ['Los sacó del empleo.'], ['Los acompañó a la puerta.']], pista: 'Esa opción es otro sentido de «despedir», el de las visitas. Piensa en un trabajo.' }, 'Con «trabajadores» al lado, despedir es quitar el empleo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el texto, la palabra X puede reemplazarse por…» o «la expresión Y se refiere a…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La junta pidió arreglar la vía. El municipio aceptó, pero la obra se frenó por falta de plata.'], ['se detuvo'], ['se calmó'], ['se aceleró'], ['se canceló para siempre']] }, [
        ['La pregunta: ¿qué palabra puede reemplazar a «frenó»?', { luz: [0] }],
        ['B sirve para calmar a una persona brava, no para una obra.', { luz: [2], nota: { 2: 'otro sentido' } }],
        ['C dice lo contrario: sentido opuesto en la misma oración.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D exagera: el texto no dice que no vuelva a empezar.', { luz: [4], nota: { 4: 'absoluto' } }],
        ['A conserva el sentido: la obra se detuvo.', { luz: [1], nota: { 1: 'encaja' } }],
        ['Método: lee la oración con cada opción y escucha si cambia.', {}],
      ], 'Pon cada opción en la oración: la que no cambia el sentido es la buena.'),
      xpHaz('hoja', '«La rectora habló con los padres. Ellos le contaron que el bus llega tarde». Subraya a quién se refiere «ellos».', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['A la rectora'], ['A los padres'], ['Al bus'], ['A los niños del bus']], pista: '«Ellos» es masculino y plural: busca quién se nombró antes y cabe en esa forma.' }, 'Los padres son los únicos nombrados en masculino plural.')],
    cierre: 'Prueba cada palabra en su oración, busca el referente hacia atrás y no te fíes del sinónimo del diccionario.',
  });
}
;
//#archivo js/explora-icf-lc-bases.js
// Preicfes · Lectura Crítica · mundo base «Leer por Partes» (spec 2026-11-30-preicfes-lc-bases): explicación de cada lección,
// desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja»: el texto es la escena. Los «Tu turno»
// se hacen sobre el texto (subrayar, tachar, poner una nota al margen); solo la práctica del examen trae opciones A–D. Textos
// breves propios, distintos de los de los ejercicios (js/courses/preicfes-lc-bases.js).
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------- 1 · tema e idea principal
  xpLec('icf-lc-bases-1', [
    ['Tema e idea principal',
      xpMira('hoja', 'El **tema** dice de qué habla un texto. La **idea principal** dice qué afirma el texto sobre ese tema.', { paras: [['Las abejas visitan miles de flores al día.'], ['Al pasar de una a otra, llevan polen.'], ['Sin ese polen, muchas plantas no darían fruto.']] }, [
        ['El tema es fácil de ver: las abejas.', { luz: [0], nota: { 0: 'tema' } }],
        ['Pero ¿qué dice el texto de las abejas?', {}],
        ['Que llevan polen de una flor a otra.', { luz: [1] }],
        ['Y que sin ese polen muchas plantas no darían fruto.', { luz: [2] }],
        ['La idea principal: las abejas ayudan a que las plantas den fruto.', { luz: [1, 2], nota: { 2: 'idea principal' } }],
      ], 'El tema dice de qué habla el texto; la idea principal, qué dice de ese tema.'),
      xpHaz('hoja', 'Subraya la oración que dice la **idea principal**: las demás son ejemplos.', { modo: 'toca', meta: [0], paras: [['Los perros hacen muchos trabajos.', 'Guían a personas que no ven,', 'buscan gente bajo los escombros', 'y cuidan rebaños.']], pista: 'Esa es un ejemplo. Busca la oración que reúne a todas las demás.' }, 'Los tres trabajos son ejemplos de la primera oración: los perros hacen muchos trabajos.')],
    ['Dónde se esconde la idea',
      xpMira('hoja', 'La idea principal suele estar **al comienzo** o **al final**. Es la oración que recoge a las demás.', { paras: [['Antes, en la vereda, los niños estudiaban con velas.'], ['El año pasado llegaron paneles solares a cada casa.'], ['Ahora hay luz para leer y la tienda abre de noche.'], ['La energía del sol cambió la vida de la vereda.']] }, [
        ['A veces la idea principal va primero y después vienen los ejemplos.', {}],
        ['Otras veces llega al final, después de contar lo que pasó.', {}],
        ['Aquí las tres primeras cuentan los hechos: antes, la llegada y ahora.', { luz: [0, 1, 2] }],
        ['La última los recoge todos: esa es la idea principal.', { luz: [3], nota: { 3: 'idea principal' } }],
        ['Pregúntale a cada oración: ¿esta resume a las otras?', {}],
      ], 'La idea principal suele estar al comienzo o al final: es la oración que recoge a las demás.'),
      xpHaz('hoja', 'Subraya la oración que **recoge** a las demás.', { modo: 'toca', meta: [3], paras: [['El parque tenía basura en los prados.'], ['Los vecinos hicieron una jornada de limpieza.'], ['Sembraron flores y pintaron las bancas.'], ['Entre todos, el parque volvió a ser un lugar bonito.']], pista: 'Esa cuenta un solo hecho. Busca la que dice lo que lograron todos esos hechos juntos.' }, 'La última recoge la basura, la limpieza y las flores: el parque volvió a ser bonito.')],
    ['Ni detalle ni exageración',
      xpMira('hoja', 'Una buena idea principal tiene la **talla justa**: no se queda en un detalle ni dice más que el texto.', { letras: ['texto', '1', '2', '3'], paras: [['Las lluvias dañaron la vía y varias veredas quedaron incomunicadas una semana.'], ['La vía se dañó.'], ['Las lluvias dejaron incomunicadas varias veredas.'], ['Las lluvias destruyeron todo el país.']] }, [
        ['Arriba, el texto. Abajo, tres resúmenes.', { luz: [0] }],
        ['El primero es cierto, pero se queda en una parte: un detalle.', { luz: [1], nota: { 1: 'detalle' } }],
        ['El tercero dice «todo el país»: el texto habla de varias veredas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['El segundo cubre todo el texto sin agregar nada: es el justo.', { luz: [2], nota: { 2: 'justa' } }],
        ['Desconfía de palabras como «todo», «siempre» o «nunca».', {}],
      ], 'La idea justa cubre todo el texto; un detalle se queda corto y una exageración dice más de lo escrito.'),
      xpHaz('hoja', '«El colegio abrió una biblioteca con libros de las familias y los niños leen más». Pon al margen la talla de cada resumen.', { modo: 'margen', rotulos: ['justa', 'dice de más', 'se queda en un detalle'], meta: [2, 0, 1], paras: [['Las familias donaron libros.'], ['Una biblioteca nueva hizo que los niños leyeran más.'], ['Ahora todos los niños del país leen.']], pista: 'Ese resumen no tiene esa talla. Compara cuánto del texto cubre cada uno.' }, 'Los libros donados son un detalle; «todos los niños del país» exagera; la del medio es la justa.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que dice la idea principal de **todo** el texto.', { modo: 'toca', meta: [4], paras: [['Doña Inés vende empanadas en la esquina del colegio.', 'Las hace desde las cuatro de la mañana.'], ['Con ese negocio pagó el estudio de sus tres hijos.'], ['Hoy uno es enfermero y otra, profesora.'], ['Su puesto de empanadas le cambió el futuro a su familia.']], pista: 'Esa oración cuenta un hecho. Busca la que reúne todo lo que pasó.' }, 'La última oración recoge todo: el puesto de empanadas le cambió el futuro a su familia.')],
  ], 'El tema es de qué habla el texto; la idea principal, qué dice de él, con la talla justa.');

  xpAmplia('icf-lc-bases-1', {
    conecta: null,
    desde: [
      ['Desde cero: de qué habla un texto',
        xpMira('hoja', 'Antes de responder nada, una pregunta sencilla: **¿de qué hablan todas las oraciones?** Eso es el tema.', { paras: [['Título: Gatos de día, gatos de noche'], ['Los gatos duermen casi todo el día.'], ['Cazan de noche, cuando hay silencio.'], ['Por eso, de día, buscan un rincón tibio.']] }, [
          ['Antes de leer, el título ya avisa de qué se va a hablar.', { luz: [0], nota: { 0: 'el aviso' } }],
          ['Tres oraciones. ¿De qué hablan todas?', { luz: [1, 2, 3] }],
          ['La primera habla de gatos que duermen; la segunda, de gatos que cazan.', { luz: [1, 2] }],
          ['La tercera, de gatos que buscan dónde dormir.', { luz: [3] }],
          ['Todas hablan de lo mismo, como anunciaba el título: los gatos. Ese es el tema.', { luz: [0, 1, 2, 3], nota: { 1: 'tema: los gatos' } }],
        ], 'El tema es de qué hablan todas las oraciones. El título suele anunciarlo antes de leer.'),
        xpHaz('hoja', 'Pon al margen el **tema** de cada grupo de oraciones.', { modo: 'margen', rotulos: ['la lluvia', 'un partido', 'las abejas'], meta: [0, 2, 1], paras: [['Ayer llovió toda la tarde.', 'Las calles se llenaron de charcos.'], ['Las abejas visitan las flores.', 'Con el néctar hacen miel.'], ['El partido terminó dos a uno.', 'El gol llegó en el último minuto.']], pista: 'Ese no es el tema de ese grupo. Mira de qué hablan sus dos oraciones.' }, 'Cada grupo habla de una sola cosa: la lluvia, las abejas y un partido.'),
        xpHaz('hoja', 'Una oración se coló. Subraya la que **no habla del tema**.', { modo: 'toca', meta: [2], paras: [['El río Magdalena es el principal río de Colombia.'], ['Atraviesa el país de sur a norte.'], ['Mi primo tiene una bicicleta roja.'], ['Desemboca en el mar Caribe, cerca de Barranquilla.']], pista: 'Esa sí habla del río. Busca la que habla de otra cosa.' }, 'Todas hablan del río Magdalena, menos la de la bicicleta.')],
    ],
    despues: [
      ['Más difícil: la idea que no está escrita',
        xpMira('hoja', 'A veces **ninguna oración** dice la idea principal. Entonces hay que armarla con lo que tienen en común todas.', { paras: [['En marzo, la quebrada se secó.'], ['En abril, se murieron los peces.'], ['En mayo, los vecinos tuvieron que comprar agua.']] }, [
          ['Ninguna de las tres resume a las otras.', {}],
          ['Hay que juntarlas: ¿qué tienen en común?', { luz: [0, 1, 2] }],
          ['Todo empezó cuando la quebrada se secó.', { luz: [0], nota: { 0: 'la causa' } }],
          ['Los peces y la compra de agua son sus consecuencias.', { luz: [1, 2] }],
          ['Idea armada: la sequía de la quebrada trajo problemas al pueblo.', { luz: [0, 1, 2] }],
        ], 'Si ninguna oración dice la idea principal, se arma juntando lo que tienen en común todas.'),
        xpHaz('hoja', '«El bus pasa cada hora. La carretera tiene huecos. El puesto de salud queda a dos horas.» **Tacha** las dos que no sirven como idea principal.', { modo: 'tacha', meta: [1, 2], paras: [['Llegar a los servicios es difícil en la vereda.'], ['El bus es amarillo.'], ['En la vereda nadie se enferma.']], pista: 'Esa sí junta las tres oraciones. Tacha las que no salen del texto.' }, 'La idea armada es que llegar a los servicios es difícil. El color del bus no está y que nadie se enferme es inventado.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen, la idea principal se pregunta así: «¿Cuál enunciado expresa mejor la idea principal del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La radio comunitaria transmite las noticias de la vereda, avisa cuándo llega el médico y pone la música de las fiestas. Para muchos, es la voz del pueblo.'], ['La radio pone música en las fiestas.'], ['La radio comunitaria es la voz que une al pueblo.'], ['Todas las radios del país son comunitarias.'], ['El médico llega a la vereda.']] }, [
        ['Primero, el tema: la radio comunitaria.', { luz: [0] }],
        ['La A es un detalle: la música es solo una de las tres cosas.', { luz: [1], nota: { 1: 'detalle' } }],
        ['La C exagera: el texto habla de una radio, no de todas.', { luz: [3], nota: { 3: 'exagera' } }],
        ['La D no habla del tema: habla del médico.', { luz: [4], nota: { 4: 'otro tema' } }],
        ['La B recoge todo el texto. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'Descarta los detalles, las exageraciones y lo que habla de otro tema: queda la idea justa.'),
      xpHaz('hoja', '«Los manglares frenan las olas y son casa de peces y cangrejos. Sin ellos, la costa quedaría desprotegida.» Toca la idea principal.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Los cangrejos viven en los manglares.'], ['Los manglares protegen la costa y la vida que hay en ella.'], ['Todas las costas del mundo tienen manglares.'], ['Las olas son muy fuertes.']], pista: 'Esa opción es un detalle o dice de más. Busca la que recoge todo el texto.' }, 'Los manglares protegen la costa y a los animales: eso recoge las dos oraciones.')],
    cierre: 'El tema es de qué habla el texto; la idea principal, qué dice de él: al comienzo, al final o armada, con la talla justa.',
  });

  // ------------------------------------------------------------------------------------- 2 · palabras que no conozco
  xpLec('icf-lc-bases-2', [
    ['Las pistas alrededor',
      xpMira('hoja', 'El texto deja **pistas** junto a la palabra difícil: la explica, da un ejemplo o dice lo contrario.', { paras: [['La niña era', 'tímida:', 'casi nunca hablaba en clase.'], ['Hay animales', 'nocturnos,', 'como el búho y el murciélago.'], ['El arcoíris es', 'efímero;', 'las montañas, en cambio, duran siempre.']] }, [
        ['Tímida: lo que sigue a los dos puntos la explica.', { luz: [1, 2], nota: { 0: 'explica' } }],
        ['Nocturnos: el búho y el murciélago son ejemplos.', { luz: [4, 5], nota: { 1: 'ejemplo' } }],
        ['Efímero: «en cambio» lo opone a algo que dura siempre.', { luz: [7, 8], nota: { 2: 'contraste' } }],
        ['Así se sabe que efímero es lo que dura poco.', { sello: { 7: 'dura poco' } }],
        ['Ojo: «como» también compara con algo de otra clase: «suave como una almohada».', {}],
        ['Explicación, ejemplo, comparación y contraste: pistas distintas.', {}],
      ], 'Las pistas están alrededor de la palabra: una explicación, un ejemplo o un contraste.'),
      xpHaz('hoja', 'Pon al margen qué tipo de pista ayuda en cada oración.', { modo: 'margen', rotulos: ['contrasta', 'explica', 'da un ejemplo'], meta: [1, 2, 0], paras: [['La fruta estaba', 'madura,', 'es decir, lista para comer.'], ['Hay deportes', 'acuáticos,', 'como la natación y el remo.'], ['Juan es', 'locuaz;', 'su hermano, en cambio, casi no habla.']], pista: 'Esa pista es de otro tipo. Mira la palabra que viene después: «es decir», «como» o «en cambio».' }, '«Es decir» explica, «como» da ejemplos y «en cambio» contrasta.')],
    ['Palabras que apuntan',
      xpMira('hoja', 'Palabras como **lo**, **ella**, **esos** o **uno** no dicen nada solas: **apuntan** a algo dicho antes.', { paras: [['Laura', 'encontró', 'un perro', 'en la calle.'], ['Lo', 'llevó a su casa', 'y le puso agua.']] }, [
        ['¿Qué llevó Laura a su casa? El texto dice «lo».', { luz: [4] }],
        ['Busca hacia atrás algo masculino y singular.', {}],
        ['«Un perro»: es masculino, es uno y se puede llevar.', { luz: [2, 4], sello: { 4: 'el perro' } }],
        ['Ponlo en su lugar: «llevó el perro a su casa». Tiene sentido.', {}],
      ], 'Una palabra que apunta se entiende buscando hacia atrás lo que concuerda en género, número y sentido.'),
      xpHaz('hoja', 'Subraya a qué apunta **«ella»** en «… y ella les dio la bienvenida».', { modo: 'toca', meta: [2], paras: [['Los niños', 'llegaron a la escuela.', 'La maestra', 'los esperaba en la puerta', 'y ella les dio la bienvenida.']], pista: 'Debe ser femenino, singular y poder dar la bienvenida.' }, '«Ella» es femenino y singular, y quien da la bienvenida es la maestra.')],
    ['Probar el significado',
      xpMira('hoja', 'Una palabra puede tener **varios significados**. Se queda el que encaja en la oración.', { paras: [['Me senté en el', 'banco', 'del parque.'], ['Fui al', 'banco', 'a pagar la luz.']] }, [
        ['La misma palabra, dos veces: banco.', { luz: [1, 4] }],
        ['En el parque, un banco es un asiento.', { luz: [0, 1, 2], nota: { 0: 'asiento' } }],
        ['Para pagar, un banco es una entidad de dinero.', { luz: [3, 4, 5], nota: { 1: 'entidad' } }],
        ['La prueba: cambia la palabra por el significado y lee toda la oración.', {}],
      ], 'Se prueba cada significado dentro de la oración: se queda el que no cambia el sentido.'),
      xpHaz('hoja', 'Pon al margen qué quiere decir **«pesado»** en cada oración.', { modo: 'margen', rotulos: ['muy profundo', 'que pesa mucho', 'cansón, aburrido'], meta: [1, 2, 0], paras: [['La maleta estaba', 'pesada.'], ['El viaje fue', 'pesado', 'y largo.'], ['Tenía un sueño', 'pesado', 'y no oyó la alarma.']], pista: 'Ese significado no encaja en esa oración. Ponlo en lugar de la palabra y léela.' }, 'La maleta pesa, el viaje cansa y el sueño es profundo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'No sabes qué es **reciclar**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['En la escuela aprendimos a reciclar:', 'transformar el papel y el plástico usados en cosas nuevas', 'en vez de botarlos.']], pista: 'Ese trozo no dice qué es reciclar. Mira lo que viene justo después de los dos puntos.' }, 'Los dos puntos anuncian la explicación: reciclar es transformar lo usado en cosas nuevas.')],
  ], 'No te detengas: busca la pista alrededor, tira el hilo hacia atrás y prueba el significado en la oración.');

  xpAmplia('icf-lc-bases-2', {
    conecta: 'icf-lc-bases-1',
    desde: [
      ['Desde cero: no te detengas',
        xpMira('hoja', 'Una palabra que no conoces **no es una pared**. Sigue leyendo: casi siempre la explicación está al lado.', { paras: [['El cóndor es un ave', 'carroñera:', 'se alimenta de animales muertos.'], ['La guadua', '(una caña gigante)', 'crece en el Eje Cafetero.']] }, [
          ['En la lección anterior buscamos el tema. Ahora, una palabra rara: carroñera.', { luz: [1] }],
          ['Muchos dejan de leer aquí. No hace falta.', {}],
          ['Sigue leyendo: los dos puntos traen la explicación.', { luz: [2] }],
          ['Carroñera: que se alimenta de animales muertos.', { luz: [1, 2], sello: { 1: 'come animales muertos' } }],
          ['Los paréntesis también aclaran: la guadua es una caña gigante.', { luz: [3, 4], sello: { 4: 'aclara' } }],
        ], 'Ante una palabra rara, sigue leyendo: la explicación suele estar al lado.'),
        xpHaz('hoja', 'No sabes qué es una **vereda**. Subraya el trozo que lo explica.', { modo: 'toca', meta: [1], paras: [['Mi tía vive en una vereda,', 'una zona del campo con casas separadas,', 'a una hora del pueblo.']], pista: 'Ese trozo no dice qué es una vereda. Busca el que viene justo después de la palabra.' }, 'Después de la coma viene la explicación: una zona del campo con casas separadas.'),
        xpHaz('hoja', 'Subraya la palabra que el texto explica con **«es decir»**.', { modo: 'toca', meta: [1], paras: [['El río estaba', 'crecido,', 'es decir,', 'tenía mucha más agua que de costumbre.']], pista: 'Esa no es la palabra que se explica. Busca la que va justo antes de «es decir».' }, '«Es decir» explica la palabra anterior: crecido, con mucha más agua que de costumbre.')],
    ],
    despues: [
      ['Más difícil: palabras que no se dicen en serio',
        xpMira('hoja', 'A veces una expresión **no se dice en serio**: no hay que leerla al pie de la letra.', { paras: [['Esa noticia', 'cayó como un baldado de agua fría', 'en la familia.']] }, [
          ['¿Alguien echó agua fría? No.', { luz: [1] }],
          ['Es una forma de decir: la noticia llegó de golpe y dolió.', { sello: { 1: 'sorpresa triste' } }],
          ['La pista es la situación: una noticia y una familia.', { luz: [0, 2] }],
          ['Pregúntate qué sentiría alguien en esa situación.', {}],
        ], 'Si una expresión no tiene sentido al pie de la letra, piensa qué se quiere decir en esa situación.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada expresión.', { modo: 'margen', rotulos: ['lo regañó', 'es muy hábil', 'se puso muy nervioso'], meta: [1, 2, 0], paras: [['Mi abuelo tiene', 'manos de oro', 'para arreglar radios.'], ['Antes del examen,', 'se le hizo un nudo en el estómago.'], ['El profesor', 'le jaló las orejas', 'por llegar tarde.']], pista: 'Esa no es la idea de esa expresión. Piensa en la situación de la oración.' }, 'Manos de oro es ser hábil; el nudo en el estómago son los nervios; jalar las orejas es regañar.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta: «En el texto, la palabra… significa». Se prueba cada opción en la oración.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El bosque de niebla es húmedo: las nubes lo atraviesan casi todos los días.'], ['Seco'], ['Con mucha agua en el aire'], ['Muy oscuro'], ['Lleno de animales']] }, [
        ['Los dos puntos traen la pista: las nubes lo atraviesan.', { luz: [0] }],
        ['La A dice lo contrario: con nubes todos los días no es seco.', { luz: [1], nota: { 1: 'contrario' } }],
        ['La C y la D pueden ser ciertas de un bosque, pero no son lo que dice la palabra.', { luz: [3, 4], nota: { 3: 'otra idea', 4: 'otra idea' } }],
        ['La B encaja con la pista: nubes es agua en el aire. Es la correcta.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'La opción correcta encaja con la pista del texto y no cambia el sentido de la oración.'),
      xpHaz('hoja', '«Tras la sequía, el río quedó exhausto: apenas un hilo de agua bajaba entre las piedras.» Toca lo que significa **exhausto** aquí.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Muy limpio'], ['Casi sin agua'], ['Muy ruidoso'], ['Lleno de peces']], pista: 'Esa opción no encaja con «apenas un hilo de agua». Lee lo que viene después de los dos puntos.' }, 'Después de los dos puntos dice que apenas bajaba un hilo de agua: exhausto es casi sin agua.')],
    cierre: 'Ante una palabra rara, sigue leyendo: busca la pista, tira el hilo hacia atrás y prueba el significado en la oración.',
  });

  // ------------------------------------------------------------------------------------------ 3 · conectores básicos
  xpLec('icf-lc-bases-3', [
    ['Sumar y oponer',
      xpMira('hoja', 'Algunos conectores **suman** una idea y otros la **oponen**.', { paras: [['Ana estudia de día', 'y además', 'trabaja de noche.'], ['Ana estudia mucho;', 'sin embargo,', 'perdió el examen.']] }, [
        ['«Y además» suma: Ana hace las dos cosas.', { luz: [1], nota: { 0: 'suma' } }],
        ['«Sin embargo» opone: se esperaba otra cosa.', { luz: [4], nota: { 1: 'opone' } }],
        ['Quien estudia mucho debería pasar. Por eso sorprende.', { luz: [3, 5] }],
        ['Otros que suman: también, y. Otros que oponen: pero, en cambio.', {}],
      ], '«Y», «además» y «también» suman; «pero», «sin embargo» y «en cambio» oponen.'),
      xpHaz('hoja', 'Pon al margen qué hace el conector de cada oración.', { modo: 'margen', rotulos: ['opone', 'suma'], meta: [1, 0], paras: [['El pan estaba caliente', 'y además', 'era barato.'], ['El pan estaba caliente,', 'pero', 'se había quemado.']], pista: 'Ese conector hace otra cosa. ¿Lo segundo se agrega a lo primero o va en contra?' }, '«Y además» agrega algo bueno; «pero» presenta algo en contra.')],
    ['Ejemplo y orden',
      xpMira('hoja', 'Hay conectores que traen un **ejemplo** y otros que ponen las cosas **en orden**.', { paras: [['Hay frutas de clima frío,', 'por ejemplo,', 'la fresa y la mora.'], ['Primero', 'se lava la fruta;', 'luego', 'se pica;', 'finalmente', 'se sirve.']] }, [
        ['«Por ejemplo» trae casos de lo que se acaba de decir.', { luz: [1, 2], nota: { 0: 'ejemplo' } }],
        ['«Primero», «luego» y «finalmente» ordenan en el tiempo.', { luz: [3, 5, 7], nota: { 1: 'orden' } }],
        ['Con ellos se sabe qué va antes y qué va después.', {}],
        ['Para ordenar razones se usa «en primer lugar» y «en segundo lugar».', {}],
      ], '«Por ejemplo» y «como» traen un caso; «primero», «luego» y «finalmente» ordenan.'),
      xpHaz('hoja', 'Subraya el conector que anuncia un **ejemplo**.', { modo: 'toca', meta: [1], paras: [['Hay deportes de equipo,', 'como', 'el fútbol,', 'y además', 'deportes individuales.']], pista: 'Ese no presenta un caso. Busca la palabra que va justo antes del fútbol.' }, '«Como» presenta el fútbol como ejemplo de deporte de equipo.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué hace cada párrafo según el conector con que empieza.', { modo: 'margen', rotulos: ['muestra lo contrario', 'agrega otra razón', 'presenta una consecuencia'], meta: [1, 2, 0], paras: [['Además,', 'la bicicleta no contamina.'], ['Por eso,', 'cada vez más gente la usa.'], ['Sin embargo,', 'faltan ciclorrutas seguras.']], pista: 'Ese no es el oficio de ese conector. Léelo y di si suma, concluye u opone.' }, '«Además» agrega, «por eso» concluye y «sin embargo» opone.')],
  ], 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen, dan ejemplos u ordenan.');

  xpAmplia('icf-lc-bases-3', {
    conecta: 'icf-lc-bases-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Un **conector** es una palabra que une dos ideas y dice **cómo** se relacionan, como una bisagra.', { paras: [['Llovió mucho.', 'Por eso', 'se suspendió el partido.']] }, [
          ['Antes leímos palabras sueltas. Ahora miramos las que unen ideas.', {}],
          ['Dos ideas: llovió y se suspendió el partido.', { luz: [0, 2] }],
          ['En medio hay una bisagra: «por eso».', { luz: [1] }],
          ['Dice que lo segundo pasó a causa de lo primero.', { sello: { 1: 'consecuencia' } }],
          ['Si cambias la bisagra, cambia la relación entre las ideas.', {}],
        ], 'Un conector une dos ideas y dice cómo se relacionan.'),
        xpHaz('hoja', 'Subraya el **conector** que une estas dos ideas.', { modo: 'toca', meta: [1], paras: [['Quería ir al río,', 'pero', 'empezó a llover.']], pista: 'Ese trozo es una idea. Busca la palabra pequeña que las une.' }, '«Pero» une las dos ideas: quería ir y empezó a llover.')],
      ['Por qué y entonces: causa y consecuencia',
        xpMira('hoja', 'Otros conectores dicen **por qué** pasa algo (la causa) o **qué resulta** (la consecuencia).', { paras: [['El puente se cayó', 'porque', 'el río creció.'], ['El río creció;', 'por eso', 'el puente se cayó.']] }, [
          ['La misma historia, contada de dos maneras.', {}],
          ['«Porque» presenta la causa: el río creció.', { luz: [1, 2], nota: { 0: 'causa' } }],
          ['«Por eso» presenta la consecuencia: el puente se cayó.', { luz: [4, 5], nota: { 1: 'consecuencia' } }],
          ['Causa: porque, pues, ya que. Consecuencia: por eso, así que, por lo tanto.', {}],
        ], '«Porque», «pues» y «ya que» dan la causa; «por eso», «así que» y «por lo tanto», la consecuencia.'),
        xpHaz('hoja', 'Pon al margen qué presenta el conector en cada oración.', { modo: 'margen', rotulos: ['la consecuencia', 'la causa'], meta: [1, 0], paras: [['No salimos', 'porque', 'hacía frío.'], ['Hacía frío,', 'así que', 'no salimos.']], pista: 'Ese no es. ¿Lo que sigue al conector dice por qué pasó o qué resultó?' }, '«Porque» da la causa (el frío); «así que» da la consecuencia (no salir).')],
    ],
    despues: [
      ['Más difícil: «aunque» y lo que de verdad importa',
        xpMira('hoja', '**«Aunque»** reconoce algo, pero lo importante viene en la **otra parte** de la oración.', { paras: [['Aunque', 'el camino era largo,', 'llegamos a tiempo.']] }, [
          ['«Aunque» reconoce algo: el camino era largo.', { luz: [0, 1] }],
          ['Pero lo que importa viene después: llegamos a tiempo.', { luz: [2], sello: { 2: 'lo importante' } }],
          ['Es como decir: era largo, pero llegamos.', {}],
          ['«Sin embargo» funciona igual: lo que sigue pesa más.', {}],
        ], 'Con «aunque» o «sin embargo», lo que de verdad dice el autor está en la otra parte.'),
        xpHaz('hoja', 'Subraya la parte que dice **lo que de verdad importa** para quien escribe.', { modo: 'toca', meta: [2], paras: [['Aunque', 'la película era larga,', 'nadie se aburrió.']], pista: 'Esa parte solo se reconoce. Busca lo que viene después de la coma.' }, 'Que la película era larga se reconoce; lo importante es que nadie se aburrió.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta qué conector completa una oración o qué relación marca uno.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El café es una bebida muy popular; ___, muchas personas no lo toman de noche.'], ['por eso'], ['además'], ['sin embargo'], ['por ejemplo']] }, [
        ['Primero di tú qué hace la segunda idea: ¿suma, opone o resulta?', { luz: [0] }],
        ['Es popular, pero de noche no lo toman: las ideas chocan.', {}],
        ['La A diría que no tomarlo de noche resulta de ser popular. No.', { luz: [1], nota: { 1: 'no resulta' } }],
        ['La B y la D suman o dan un caso, y aquí las ideas chocan.', { luz: [2, 4], nota: { 2: 'no suma', 4: 'no es caso' } }],
        ['La C opone. Es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Antes de mirar las opciones, di qué hace la segunda idea frente a la primera.'),
      xpHaz('hoja', '«La carretera estaba cerrada; ___, tuvimos que dar la vuelta por el pueblo.» Toca el conector que completa la oración.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['sin embargo'], ['por lo tanto'], ['por ejemplo'], ['además']], pista: 'Ese conector no marca un resultado. ¿Dar la vuelta es consecuencia de que la vía esté cerrada?' }, 'Dar la vuelta es la consecuencia de la carretera cerrada: «por lo tanto».')],
    cierre: 'Los conectores dicen cómo se unen las ideas: suman, oponen, explican, concluyen u ordenan. Con «aunque», lo importante va después.',
  });

  // ---------------------------------------------------------------------------- 4 · un texto largo, párrafo a párrafo
  xpLec('icf-lc-bases-4', [
    ['Primero la pregunta',
      xpMira('hoja', 'Ante un texto largo, se lee **primero la pregunta**: dice dónde buscar y qué buscar.', { paras: [['Según', 'el párrafo 2,', '¿qué hacen', 'los voluntarios', 'los sábados?']] }, [
        ['La pregunta tiene partes que guían.', {}],
        ['«El párrafo 2» dice dónde buscar.', { luz: [1], sello: { 1: 'dónde' } }],
        ['«Los voluntarios» dice de quién se habla.', { luz: [3], sello: { 3: 'de quién' } }],
        ['«Qué hacen los sábados» dice qué se busca.', { luz: [2, 4], sello: { 4: 'qué' } }],
        ['Con eso no hay que releer todo: se va directo al párrafo 2.', {}],
      ], 'Antes de leer las opciones, mira qué pide la pregunta: dónde buscar y qué buscar.'),
      xpHaz('hoja', 'Subraya el trozo de la pregunta que dice **dónde** buscar.', { modo: 'toca', meta: [1], paras: [['¿Qué dice', 'el último párrafo', 'sobre', 'los precios?']], pista: 'Ese trozo dice qué se busca, no dónde. Busca el que nombra una parte del texto.' }, '«El último párrafo» dice dónde buscar; «los precios», qué buscar.')],
    ['Resumir cada parte',
      xpMira('hoja', 'Cada etiqueta del mapa es una **idea pequeña**. Juntas, en orden, son el **resumen** del texto.', { paras: [['1 · empezó con diez mesas'], ['2 · llegaron editoriales de otras ciudades'], ['3 · hoy recibe miles de visitantes'], ['4 · quieren llevarla a los barrios']] }, [
        ['Este es el mapa de un texto sobre una feria del libro.', { luz: [0, 1, 2, 3] }],
        ['Cada etiqueta dice lo que hace un párrafo.', { luz: [0] }],
        ['Se juntan en orden: empezó pequeña y creció.', { luz: [0, 1] }],
        ['Hoy es grande y quiere ir a los barrios.', { luz: [2, 3] }],
        ['Lo que no está en el mapa, como un detalle, no va en el resumen.', {}],
      ], 'Un resumen junta las etiquetas del mapa en orden; los detalles se quedan por fuera.'),
      xpHaz('hoja', 'Este resumen tiene dos oraciones que sobran: **tacha** las dos.', { modo: 'tacha', meta: [1, 3], paras: [['El salón no tenía ventiladores.'], ['La pintura era verde.'], ['Los padres compraron tres en un bazar.'], ['Un padre llevó tamales.'], ['Ahora los niños se concentran mejor.']], pista: 'Esa oración hace falta. Tacha las que son detalles.' }, 'El problema, la compra y el resultado hacen falta; la pintura y los tamales son detalles.')],
    ['El mapa lleva a la respuesta',
      xpMira('hoja', 'Con el mapa no hay que releer todo: se va **directo** al párrafo donde está la respuesta.', { paras: [['1 · el comienzo de la feria'], ['2 · cómo creció'], ['3 · cómo es hoy'], ['4 · los planes']] }, [
        ['Pregunta: ¿qué quieren hacer los organizadores?', {}],
        ['Querer hacer algo es un plan.', {}],
        ['El mapa dice que los planes están en el párrafo 4.', { luz: [3], nota: { 3: 'aquí' } }],
        ['Se lee solo ese párrafo, con calma.', {}],
      ], 'El mapa sirve para ir directo al párrafo de la respuesta.'),
      xpHaz('hoja', 'Con este mapa, ¿en qué párrafo buscas **cuánto costaron** los ventiladores? Tócalo.', { modo: 'toca', meta: [1], paras: [['1 · el calor del salón'], ['2 · el bazar y la compra'], ['3 · los niños ahora']], pista: 'Ese párrafo no habla de comprar. Busca el que habla de la compra.' }, 'El precio está donde se cuenta la compra: el párrafo 2.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pregunta: ¿qué hizo el pueblo **después** de la inundación? Toca el párrafo donde está la respuesta.', { modo: 'toca', meta: [2], paras: [['El río se desbordó en octubre.'], ['El agua entró a cuarenta casas.'], ['Después, los vecinos sembraron árboles en la orilla.'], ['Hoy el río tiene un muro de árboles.']], pista: 'Ese párrafo no cuenta lo que hizo el pueblo. Busca el que empieza con «Después».' }, '«Después» anuncia lo que hicieron los vecinos: sembrar árboles en la orilla.')],
  ], 'Lee primero la pregunta, ponle una etiqueta a cada párrafo y usa el mapa para ir directo a la respuesta.');

  xpAmplia('icf-lc-bases-4', {
    conecta: 'icf-lc-bases-3',
    desde: [
      ['Desde cero: un párrafo a la vez',
        xpMira('hoja', 'Un texto largo asusta, pero no se lee de un tirón: se lee **un párrafo a la vez** y se le pone una etiqueta.', { paras: [['La feria del libro empezó con diez mesas en la plaza.'], ['Al año siguiente llegaron editoriales de otras ciudades.'], ['Hoy recibe miles de visitantes y tiene talleres para niños.'], ['Los organizadores quieren llevarla a los barrios.']] }, [
          ['Los conectores ya nos ayudaron a unir ideas. Ahora, párrafos enteros.', {}],
          ['Lee el primero y ponle una etiqueta: cómo empezó.', { luz: [0], nota: { 0: 'el comienzo' } }],
          ['El siguiente: cómo creció.', { luz: [1], nota: { 1: 'crece' } }],
          ['Luego, cómo es hoy.', { luz: [2], nota: { 2: 'hoy' } }],
          ['Y al final, lo que viene: los planes.', { luz: [3], nota: { 3: 'los planes' } }],
        ], 'Un texto largo se lee párrafo a párrafo, poniéndole a cada uno una etiqueta corta.'),
        xpHaz('hoja', 'Pon al margen la etiqueta de cada párrafo.', { modo: 'margen', rotulos: ['el resultado', 'el problema', 'la solución'], meta: [1, 2, 0], paras: [['El salón no tenía ventiladores y hacía mucho calor.'], ['Los padres hicieron un bazar y compraron tres.'], ['Ahora los niños se concentran mejor en las tardes.']], pista: 'Esa etiqueta no va con ese párrafo. ¿Cuenta lo que pasaba, lo que se hizo o lo que cambió?' }, 'Primero el problema, luego la solución y al final el resultado.')],
    ],
    despues: [
      ['Más difícil: las preguntas EXCEPTO',
        xpMira('hoja', 'En una pregunta **EXCEPTO** se busca cada opción en el texto. La que **no está** es la respuesta.', { paras: [['El mercado vende', 'frutas,', 'verduras', 'y queso.']] }, [
          ['La pregunta: el mercado vende todo esto, EXCEPTO… frutas, verduras, queso o pescado.', {}],
          ['Se busca cada opción. Frutas: sí está.', { luz: [1] }],
          ['Verduras: sí. Queso: también.', { luz: [2, 3] }],
          ['Pescado no aparece: esa es la respuesta.', {}],
          ['En un texto largo, el mapa dice en qué párrafo buscar cada opción.', {}],
        ], 'En una pregunta EXCEPTO se busca cada opción; la que no está en el texto es la respuesta.'),
        xpHaz('hoja', '«(1) El barrio tiene biblioteca. (2) También tiene un parque.» Pon al margen dónde está cada cosa.', { modo: 'margen', rotulos: ['no está', 'párrafo 2', 'párrafo 1'], meta: [2, 1, 0], paras: [['Una biblioteca'], ['Un parque'], ['Un cine']], pista: 'Revisa: ¿el texto nombra eso y en qué parte?' }, 'La biblioteca está en el 1 y el parque en el 2; el cine no está: en una pregunta EXCEPTO, esa sería la respuesta.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Con un texto largo, el examen pregunta qué hace un párrafo o dónde está un dato. El mapa responde.', { letras: ['mapa', 'A', 'B', 'C', 'D'], paras: [['1 · cómo nació el club · 2 · quiénes van · 3 · qué leen · 4 · qué les falta'], ['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']] }, [
        ['La pregunta: para saber qué libros leen, ¿a qué párrafo vas?', { luz: [0] }],
        ['La A habla de cómo nació el club, no de los libros.', { luz: [1], nota: { 1: 'el origen' } }],
        ['La B habla de las personas, no de los libros.', { luz: [2], nota: { 2: 'las personas' } }],
        ['La D habla de lo que falta.', { luz: [4], nota: { 4: 'lo que falta' } }],
        ['«Qué leen» está en el párrafo 3. La C es la correcta.', { luz: [3], nota: { 3: 'correcta' } }],
      ], 'Ponle etiqueta a cada párrafo y la pregunta te dice a cuál ir.'),
      xpHaz('hoja', 'Mapa: 1 · la idea; 2 · cómo funciona; 3 · los resultados; 4 · los problemas. ¿Dónde se habla de lo que le falta al proyecto? Tócalo.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['párrafo 1'], ['párrafo 2'], ['párrafo 3'], ['párrafo 4']], pista: 'Ese párrafo habla de otra cosa. ¿Lo que falta es un resultado o un problema?' }, 'Lo que le falta al proyecto es un problema: párrafo 4.')],
    cierre: 'Lee primero la pregunta, avanza un párrafo a la vez con su etiqueta y usa el mapa para responder, también en las preguntas EXCEPTO.',
  });
}
;
//#archivo js/explora-icf-lc-inferir.js
// Preicfes · Lectura Crítica · mundo base «Leer entre Líneas» (spec 2026-11-30-preicfes-lc-inferir): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso), con la escena «hoja». Los «Tu turno» se hacen sobre
// el texto; solo la práctica del examen trae opciones A–D. Textos breves propios, distintos de los de los ejercicios.
{
  const ABCD = ['A', 'B', 'C', 'D'];

  // ------------------------------------------------------------------------------------------------- 1 · deducir con pistas
  xpLec('icf-lc-inferir-1', [
    ['Pista más pista',
      xpMira('hoja', 'Una pista sola deja muchas puertas abiertas. **Dos o tres juntas** dejan casi una sola.', { paras: [['El perro ladra junto a la puerta.'], ['Trae la correa en el hocico.'], ['Son las cinco, la hora de su paseo.']] }, [
        ['Un perro que ladra puede tener hambre o susto.', { luz: [0] }],
        ['Si además trae la correa, quedan menos posibilidades.', { luz: [0, 1] }],
        ['Y como es la hora del paseo, ya casi no hay duda.', { luz: [0, 1, 2] }],
        ['Deducción: el perro quiere salir a la calle.', { nota: { 2: 'quiere salir' } }],
      ], 'Varias pistas juntas hacen mucho más segura una deducción.'),
      xpHaz('hoja', 'Toca las **dos** pistas que juntas muestran que alguien acaba de cocinar.', { modo: 'toca', meta: [0, 1], paras: [['La olla todavía está caliente.'], ['En el aire huele a cilantro.'], ['La cocina tiene baldosas blancas.'], ['El reloj de la pared es antiguo.']], pista: 'Esa no cambia si alguien cocina o no. Busca lo que solo pasa cuando se acaba de cocinar.' }, 'La olla caliente y el olor muestran que hace poco se cocinó; las baldosas y el reloj no dicen nada de eso.')],
    ['Causas y sentimientos',
      xpMira('hoja', 'Los **gestos** y las **acciones** dejan ver cómo se siente alguien y por qué pasa algo.', { paras: [['Camila miró el reloj por quinta vez.'], ['Movía el pie sin parar.'], ['Cuando oyó su nombre, respiró hondo.']] }, [
        ['Ninguna oración dice cómo se siente Camila.', {}],
        ['Pero mira el reloj una y otra vez: está esperando algo.', { luz: [0] }],
        ['Mueve el pie sin parar: no está tranquila.', { luz: [1] }],
        ['Al oír su nombre respira hondo: le toca a ella.', { luz: [2] }],
        ['Deducción: Camila está nerviosa porque espera su turno.', { nota: { 1: 'nerviosa' } }],
      ], 'Los gestos y las acciones muestran sentimientos que el texto no nombra.'),
      xpHaz('hoja', 'Pon al margen cómo se siente cada persona.', { modo: 'margen', rotulos: ['siente orgullo', 'siente tristeza', 'siente miedo'], meta: [2, 0, 1], paras: [['Al ver la sombra,', 'Leo se tapó hasta la cabeza.'], ['Mostró el diploma a todos', 'y no paraba de sonreír.'], ['Guardó la foto de su abuela', 'y se quedó mirando el piso.']], pista: 'Ese sentimiento no explica lo que hace. Mira sus gestos.' }, 'Taparse muestra miedo, mostrar el diploma orgullo y mirar el piso con la foto, tristeza.')],
    ['Sin pasarse',
      xpMira('hoja', 'Una deducción dice **solo lo que las pistas permiten**. Si inventa, es una suposición.', { letras: ['texto', '1', '2'], paras: [['La vecina sale cada mañana con una caja de herramientas.'], ['Quizá su trabajo es arreglar cosas.'], ['Es la mejor electricista del país.']] }, [
        ['Hay una sola pista: la caja de herramientas.', { luz: [0] }],
        ['Se puede pensar que en su trabajo usa herramientas.', { luz: [1], nota: { 1: 'se deduce' } }],
        ['Que sea la mejor del país no sale de ninguna parte.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['Antes de aceptar una idea, señala la pista que la apoya.', { luz: [0, 1] }],
      ], 'Si no puedes señalar la pista, no es una deducción: es una suposición.'),
      xpHaz('hoja', '«El niño llegó con las rodillas raspadas y la bicicleta torcida.» **Tacha** las dos ideas que se pasan.', { modo: 'tacha', meta: [1, 2], paras: [['Parece que se cayó de la bicicleta.'], ['Nunca volverá a montar.'], ['Lo atropelló un camión rojo.']], pista: 'Esa sí tiene dos pistas que la apoyan. Tacha las que nadie puede señalar en el texto.' }, 'La caída tiene pistas; que no vuelva a montar y el camión rojo son inventos.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** pistas que muestran que esta familia se está mudando.', { modo: 'toca', meta: [0, 1], paras: [['La sala estaba llena de cajas marcadas.'], ['Los cuadros ya no colgaban en las paredes.'], ['El gato dormía junto a la ventana.'], ['Era un martes por la tarde.']], pista: 'Eso puede pasar cualquier día en cualquier casa. Busca lo que solo se ve cuando alguien se va.' }, 'Las cajas marcadas y las paredes sin cuadros apuntan a una mudanza.')],
  ], 'Deducir es saber lo que no está escrito a partir de pistas que sí lo están, sin pasarse.');

  xpAmplia('icf-lc-inferir-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: lo que no se dice',
        xpMira('hoja', 'Un texto no lo cuenta todo. A veces hay que **leer entre líneas**.', { paras: [['Juan entró a la casa empapado.'], ['Traía los zapatos llenos de barro.'], ['Dejó un paraguas roto junto a la puerta.']] }, [
          ['En la lección de las voces viste quién dice cada cosa. Hoy: lo que nadie dice.', {}],
          ['El texto no dice en ningún lado que haya llovido.', {}],
          ['Pero Juan entró empapado, con barro y con un paraguas.', { luz: [0, 1, 2] }],
          ['Con esas pistas se sabe que afuera llovió.', { nota: { 2: 'llovió' } }],
          ['Eso es deducir: saber algo no escrito gracias a pistas que sí lo están.', {}],
        ], 'Deducir es saber algo que no está escrito gracias a pistas que sí lo están.'),
        xpHaz('hoja', 'Toca las **pistas** de que van a celebrar un cumpleaños.', { modo: 'toca', meta: [0, 1, 3], paras: [['En la mesa había una torta con nueve velas.'], ['Del techo colgaban globos.'], ['La casa queda en la carrera quinta.'], ['Todos esperaban escondidos para gritar.']], pista: 'La dirección no cambia si hay fiesta o no. Toca lo que solo pasa en una celebración.' }, 'La torta, los globos y la gente escondida anuncian un cumpleaños sorpresa.'),
        xpHaz('hoja', 'Pon al margen lo que se **deduce** de cada escena.', { modo: 'margen', rotulos: ['es de madrugada', 'tiene mucho frío', 'va a viajar'], meta: [1, 0, 2], paras: [['Ana tiritaba', 'y se frotaba los brazos.'], ['Los faroles seguían encendidos', 'y empezaban a cantar los gallos.'], ['Cerró la maleta', 'y revisó el pasaje.']], pista: 'Esa idea no sale de esas pistas. Piensa en qué momento o situación pasa algo así.' }, 'Tiritar muestra frío, los gallos con faroles la madrugada y la maleta con el pasaje, un viaje.')],
    ],
    despues: [
      ['Más difícil: decir lo contrario',
        xpMira('hoja', 'A veces las pistas muestran que alguien quiere decir **lo contrario** de lo que dice.', { paras: [['Andrés llegó una hora tarde.'], ['La profesora miró el reloj y arrugó la frente.'], ['«¡Qué puntual!», le dijo.']] }, [
          ['La frase dice una cosa: que Andrés es puntual.', { luz: [2] }],
          ['Pero llegó una hora tarde.', { luz: [0] }],
          ['Y ella arruga la frente mientras mira el reloj.', { luz: [1] }],
          ['Las pistas muestran que quiso decir lo contrario.', { nota: { 2: 'al revés' } }],
          ['Es una ironía: un reclamo vestido de elogio.', {}],
        ], 'Cuando las pistas chocan con las palabras, alguien puede estar diciendo lo contrario.'),
        xpHaz('hoja', '«—Qué rico almuerzo —dijo Nico…» Toca la pista que muestra que **no** le gustó.', { modo: 'toca', meta: [1], paras: [['—Qué rico almuerzo —dijo Nico,'], ['y empujó el plato lleno hacia el centro.'], ['Era la una de la tarde.']], pista: 'Busca lo que hace con la comida, no lo que dice ni la hora.' }, 'Si le gustara, comería: empujar el plato lleno muestra lo contrario de sus palabras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen se pregunta así: «De la información anterior **se puede deducir** que…».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que abrieron la ciclorruta, el parqueadero de bicicletas del colegio no alcanza.'], ['Más estudiantes llegan en bicicleta.'], ['Todos los estudiantes tienen bicicleta.'], ['La ciclorruta está pintada de azul.'], ['El colegio cerró el parqueadero.']] }, [
        ['La pista: el parqueadero de bicicletas ya no alcanza.', { luz: [0] }],
        ['La B dice «todos»: la pista no llega tan lejos.', { luz: [2], nota: { 2: 'se pasa' } }],
        ['La C habla de un color que nadie menciona.', { luz: [3], nota: { 3: 'sin pista' } }],
        ['La D choca con el texto: el parqueadero se usa.', { luz: [4], nota: { 4: 'contradice' } }],
        ['La A sale de la pista: es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Descarta lo que exagera, lo que no tiene pista y lo que contradice el texto.'),
      xpHaz('hoja', '«Don Luis ahora abre a las cinco y pone un termo de tinto en la puerta.» ¿Qué se puede deducir?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['Ya no vende pan.'], ['Quiere atraer a quienes madrugan.'], ['Todo el barrio toma tinto.'], ['Va a cerrar la tienda.']], pista: 'Esa opción no tiene pista o dice de más. Piensa para quién sirve abrir temprano con tinto.' }, 'Abrir temprano y ofrecer tinto muestra que busca clientes madrugadores.')],
    cierre: 'Deducir es juntar pistas: lo que se ve en los gestos y los hechos, sin inventar ni exagerar.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · para qué se escribió
  xpLec('icf-lc-inferir-2', [
    ['La forma delata',
      xpMira('hoja', 'La **fuente**, los **verbos** y la **forma** avisan para qué se escribió.', { paras: [['Fuente: manual de la licuadora'], ['1. Desconecta el aparato antes de limpiarlo.'], ['Fuente: columna de opinión'], ['Creo que el barrio merece un parque.']] }, [
        ['La fuente avisa antes de leer: un manual enseña a usar algo.', { luz: [0] }],
        ['Sus verbos dan órdenes y los pasos van numerados.', { luz: [1] }],
        ['Una columna de opinión quiere defender una idea.', { luz: [2] }],
        ['«Creo» y «merece» delatan que busca convencer.', { luz: [3] }],
      ], 'La fuente, los verbos y la forma adelantan para qué se escribió un texto.'),
      xpHaz('hoja', 'Toca la oración que delata que este texto quiere **convencer**.', { modo: 'toca', meta: [2], paras: [['El parque mide media hectárea.'], ['Tiene dos canchas y un columpio.'], ['¡Firma para que no lo vendan!']], pista: 'Esa solo da un dato. Busca la que te pide algo.' }, '«¡Firma!» le pide al lector que actúe; las otras dos solo describen.')],
    ['Cuatro propósitos',
      xpMira('hoja', 'Casi todo texto busca una de cuatro cosas: **informar**, **contar**, **instruir** o **convencer**.', { paras: [['El dengue se transmite por la picadura de un zancudo.'], ['Mi abuelo tuvo dengue y pasó una semana en cama.'], ['Voltea las vasijas donde se acumule agua.'], ['¡Cuida hoy mismo tu patio!']] }, [
        ['Informar es dar datos sin pedirte nada.', { luz: [0], nota: { 0: 'informa' } }],
        ['Contar es narrar lo que le pasó a alguien.', { luz: [1], nota: { 1: 'cuenta' } }],
        ['Instruir es decir cómo se hace algo.', { luz: [2], nota: { 2: 'instruye' } }],
        ['Convencer es pedirte que pienses o hagas algo.', { luz: [3], nota: { 3: 'convence' } }],
      ], 'Informa quien da datos, cuenta quien narra, instruye quien da pasos y convence quien pide.'),
      xpHaz('hoja', 'Pon al margen lo que hace cada texto.', { modo: 'margen', rotulos: ['instruye', 'informa', 'cuenta'], meta: [1, 2, 0], paras: [['Las plantas fabrican su alimento en las hojas.'], ['Aquella tarde, Rita perdió su sombrero.'], ['Lava, pela y pica la fruta.']], pista: 'Ese rótulo no va ahí. ¿Da un dato, narra algo o dice qué hacer?' }, 'Las hojas son un dato, el sombrero una historia y lavar la fruta, un paso.')],
    ['La parte y el todo',
      xpMira('hoja', 'Un texto puede **contar** o **informar** en una parte para lograr **otra cosa** en conjunto.', { paras: [['Mi prima se cayó por culpa del andén roto.'], ['En la cuadra hay siete huecos más.'], ['La alcaldía tiene que arreglarlo ya.']] }, [
        ['La primera oración cuenta un caso.', { luz: [0], nota: { 0: 'cuenta' } }],
        ['La segunda da un dato.', { luz: [1], nota: { 1: 'informa' } }],
        ['La última pide algo.', { luz: [2], nota: { 2: 'pide' } }],
        ['El caso y el dato sirven para apoyar la petición.', { luz: [0, 1] }],
        ['Por eso el propósito de todo el texto es convencer.', { luz: [2] }],
      ], 'El propósito de todo el texto es aquello a lo que sirven sus partes.'),
      xpHaz('hoja', '«El caño trae basura. Mi hijo vio allí un pez muerto. ¡Limpiémoslo el sábado!» **Tacha** lo que no es el propósito.', { modo: 'tacha', meta: [0, 2], paras: [['Enseñar cómo viven los peces.'], ['Lograr que limpien el caño.'], ['Contar la vida de un niño.']], pista: 'Ese sí es lo que busca el texto. Tacha los que solo tocan un detalle.' }, 'El pez y el niño son parte del argumento: el texto quiere que limpien el caño.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya la oración que muestra **para qué** se escribió todo el texto.', { modo: 'toca', meta: [2], paras: [['Cada año, muchos perros quedan en la calle.'], ['Manchas pasó dos inviernos bajo un puente.'], ['Antes de comprar un perro, adopta uno.']], pista: 'Esa cuenta o informa. Busca la que le pide algo a quien lee.' }, 'El dato y la historia de Manchas apoyan la petición: adoptar.')],
  ], 'Para saber el propósito, mira la fuente, los verbos y, sobre todo, lo que el texto busca lograr en conjunto.');

  xpAmplia('icf-lc-inferir-2', {
    conecta: 'icf-lc-inferir-1',
    desde: [
      ['Desde cero: todo texto busca algo',
        xpMira('hoja', 'Nadie escribe porque sí: detrás de cada texto hay un **para qué**.', { paras: [['Receta: pica dos tomates.'], ['Noticia: ayer subió el río.'], ['Aviso: ¡cierra la llave!']] }, [
          ['En la lección de las pistas dedujiste lo que no estaba escrito.', {}],
          ['Hoy se deduce para qué escribió cada autor.', {}],
          ['La receta quiere que hagas algo paso a paso.', { luz: [0] }],
          ['La noticia quiere que sepas lo que pasó.', { luz: [1] }],
          ['El aviso quiere que actúes enseguida.', { luz: [2] }],
        ], 'Todo texto se escribe para algo: informar, contar, enseñar a hacer o convencer.'),
        xpHaz('hoja', 'Pon al margen qué quiere cada texto.', { modo: 'margen', rotulos: ['que lo apoyes', 'que oigas una historia', 'que sepas hacer algo'], meta: [2, 0, 1], paras: [['Corta el papel y dóblalo por la mitad.'], ['Compra en la tienda del barrio: ¡apóyala!'], ['Había una vez un sapo que quería volar.']], pista: 'Ese no es el propósito de ese texto. ¿Te enseña, te pide o te cuenta?' }, 'Doblar enseña a hacer, «apóyala» pide algo y el sapo abre una historia.'),
        xpHaz('hoja', 'Toca los textos que solo quieren **informar**.', { modo: 'toca', meta: [0, 2], paras: [['El museo abre de martes a domingo.'], ['¡No te pierdas el mejor museo!'], ['La entrada cuesta 5 000 pesos.'], ['Una noche, el celador del museo vio un dragón.']], pista: 'Ese te anima a ir o te cuenta una historia. Busca los que solo dan un dato.' }, 'El horario y el precio son datos; el otro invita y el último narra.')],
    ],
    despues: [
      ['Más difícil: el propósito disfrazado',
        xpMira('hoja', 'Un texto puede **parecer** un cuento o una noticia y querer **vender** o convencer.', { paras: [['Pedro siempre llegaba cansado al trabajo.'], ['Un día probó el colchón Nube.'], ['Hoy duerme feliz. ¡Pide el tuyo!']] }, [
          ['Al comienzo parece un cuento sobre Pedro.', { luz: [0, 1] }],
          ['Pero mira cómo termina.', { luz: [2] }],
          ['«Pide el tuyo» le habla directo a quien lee.', { nota: { 2: 'la petición' } }],
          ['Es publicidad: la historia está ahí para vender.', { nota: { 1: 'quiere vender' } }],
        ], 'Aunque empiece como cuento, mira el final: ahí se ve lo que de verdad busca.'),
        xpHaz('hoja', 'Toca la parte que delata que esta «noticia» es en realidad **publicidad**.', { modo: 'toca', meta: [1], paras: [['Expertos recuerdan la importancia de tomar agua.'], ['Por eso las botellas Manantial son su única opción.'], ['El cuerpo la necesita todos los días.']], pista: 'Eso podría salir en una noticia. Busca la parte que empuja a comprar una marca.' }, 'Nombrar una marca como «única opción» muestra que quieren vender.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es el **propósito principal** del texto?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Lavarse las manos evita enfermedades. Moja, enjabona y frota veinte segundos. ¡Hazlo antes de comer!'], ['Contar la historia del jabón.'], ['Lograr que la gente se lave bien las manos.'], ['Vender una marca de toallas.'], ['Describir una cocina.']] }, [
        ['El texto informa, da pasos y termina pidiendo algo.', { luz: [0] }],
        ['La A habla de una historia que nadie cuenta.', { luz: [1], nota: { 1: 'no está' } }],
        ['La C y la D hablan de cosas que ni se nombran.', { luz: [3, 4] }],
        ['La B recoge el dato, los pasos y la petición.', { luz: [2], nota: { 2: 'correcta' } }],
      ], 'El propósito principal debe explicar todas las partes del texto, no solo una.'),
      xpHaz('hoja', '«El colibrí bate las alas muy rápido y puede quedarse quieto en el aire.» ¿Para qué se escribió?', { modo: 'toca', letras: ABCD, meta: [3], paras: [['Para convencer de comprar un colibrí.'], ['Para enseñar a cazar aves.'], ['Para contar un recuerdo de infancia.'], ['Para informar cómo es el colibrí.']], pista: 'El texto no pide nada ni narra un recuerdo. ¿Qué hace con los datos?' }, 'Solo describe cómo vuela el ave: su propósito es informar.')],
    cierre: 'Informar, contar, instruir o convencer: la fuente, los verbos y el final delatan el propósito.',
  });

  // --------------------------------------------------------------------------------------------------- 3 · hecho y opinión
  xpLec('icf-lc-inferir-3', [
    ['Palabras que avisan',
      xpMira('hoja', 'Algunas palabras **avisan** que viene una opinión.', { paras: [['Para mí, el mango es la mejor fruta.'], ['Deberían sembrar más árboles.'], ['La finca produce mango en junio.']] }, [
        ['«Para mí» avisa que viene un juicio personal.', { luz: [0] }],
        ['«La mejor» califica: otra persona puede pensar distinto.', { nota: { 0: 'opinión' } }],
        ['«Deberían» dice cómo tendrían que ser las cosas.', { luz: [1], nota: { 1: 'opinión' } }],
        ['La tercera dice cuándo produce: eso se puede revisar.', { luz: [2], nota: { 2: 'hecho' } }],
      ], '«Creo», «mejor», «deberían» o «lamentablemente» suelen anunciar una opinión.'),
      xpHaz('hoja', 'Toca las **palabras que avisan** una opinión.', { modo: 'toca', meta: [1, 4], paras: [['La obra,', 'lamentablemente,', 'empezó en abril.'], ['El puente', 'debería', 'tener barandas.']], pista: 'Eso dice qué cosa es o cuándo pasó. Busca la palabra que juzga o pide.' }, '«Lamentablemente» juzga y «debería» dice cómo tendría que ser el puente.')],
    ['Lo que alguien dijo',
      xpMira('hoja', 'Que alguien opine algo **es un hecho**; lo que opina **sigue siendo opinión**.', { paras: [['El alcalde habló el lunes en la radio.'], ['«Este es el parque más lindo del país».']] }, [
        ['Que habló el lunes se puede revisar en la grabación.', { luz: [0], nota: { 0: 'hecho' } }],
        ['Las comillas guardan la voz de otra persona.', { luz: [1] }],
        ['Lo que dijo es un juicio suyo.', { luz: [1], nota: { 1: 'opinión' } }],
        ['Que lo diga una autoridad no lo vuelve un hecho.', { luz: [0, 1] }],
      ], 'Reportar una opinión no la convierte en un hecho.'),
      xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', rotulos: ['opinión citada', 'hecho que se reporta'], meta: [1, 0], paras: [['La entrenadora declaró tras el partido:'], ['«Jugamos como reinas».']], pista: 'Piensa cuál se puede comprobar con una grabación y cuál es un juicio.' }, 'Que declaró es comprobable; «como reinas» es lo que ella opina.')],
    ['Opinión con apoyo',
      xpMira('hoja', 'Los **hechos** pueden apoyar una opinión sin convertirla en hecho.', { paras: [['Conviene poner un semáforo en la esquina.'], ['En un año hubo seis choques allí.'], ['Además, la esquina es muy fea.']] }, [
        ['La primera es una opinión: dice qué conviene.', { luz: [0], nota: { 0: 'opinión' } }],
        ['La segunda es un hecho que la apoya.', { luz: [1], nota: { 1: 'apoyo' } }],
        ['La tercera es otra opinión y no apoya el semáforo.', { luz: [2], nota: { 2: 'no apoya' } }],
        ['Con buenos hechos, una opinión pesa más.', { luz: [0, 1] }],
      ], 'Una opinión con hechos pesa más, pero sigue siendo opinión.'),
      xpHaz('hoja', 'Toca el **hecho** que apoya la idea de arreglar la gotera del salón.', { modo: 'toca', meta: [1], paras: [['El salón es feísimo.'], ['Ayer se mojaron tres computadores.'], ['A nadie debería gustarle ese salón.']], pista: 'Esa es un juicio. Busca algo que se pueda contar y que muestre el daño.' }, 'Los tres computadores mojados se pueden comprobar y muestran por qué arreglarla.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Subraya las **dos** oraciones que se pueden comprobar.', { modo: 'toca', meta: [0, 2], paras: [['La feria fue el sábado.'], ['Estuvo espectacular.'], ['Se vendieron 80 boletas.'], ['Ojalá la repitan pronto.']], pista: 'Esa dice cómo le pareció a alguien o qué desea. Busca fechas y cuentas.' }, 'La fecha y las boletas se revisan; «espectacular» y «ojalá» son juicios y deseos.')],
  ], 'Un hecho se comprueba; una opinión se juzga. Las palabras que califican o piden la delatan.');

  xpAmplia('icf-lc-inferir-3', {
    conecta: 'icf-lc-inferir-2',
    desde: [
      ['Desde cero: se comprueba o se juzga',
        xpMira('hoja', 'Hay oraciones que se **comprueban** y oraciones que se **discuten**.', { paras: [['La cancha mide 28 metros de largo.'], ['La cancha es la más bonita.']] }, [
          ['En la lección del propósito viste textos que informan y textos que convencen.', {}],
          ['Esta oración se revisa con un metro.', { luz: [0], nota: { 0: 'hecho' } }],
          ['Esta otra depende del gusto de cada quien.', { luz: [1], nota: { 1: 'opinión' } }],
          ['Si ninguna medida o registro puede decidirlo, es una opinión.', { luz: [1] }],
          ['Los hechos sirven para informar; las opiniones suelen querer convencer.', {}],
        ], 'Un hecho se puede comprobar; una opinión dice lo que alguien juzga o prefiere.'),
        xpHaz('hoja', 'Toca las oraciones que son **hechos**.', { modo: 'toca', meta: [0, 2], paras: [['El colegio tiene 12 salones.'], ['Las clases de arte son aburridas.'], ['El recreo dura 30 minutos.'], ['El uniforme es horrible.']], pista: 'Esa depende de quién la diga. Busca lo que se puede contar o medir.' }, 'Los salones se cuentan y el recreo se mide con un reloj.'),
        xpHaz('hoja', 'Ahora **tacha** las opiniones.', { modo: 'tacha', meta: [1, 3], paras: [['El bus pasa a las 6:15.'], ['Es el peor bus de la ciudad.'], ['El pasaje cuesta 2 900 pesos.'], ['Viajar en él es un fastidio.']], pista: 'Eso se puede revisar con un reloj o un recibo. Tacha lo que juzga.' }, '«El peor» y «un fastidio» juzgan; la hora y el pasaje se comprueban.')],
    ],
    despues: [
      ['Más difícil: la opinión disfrazada',
        xpMira('hoja', 'Algunas opiniones se **visten de hecho** para que nadie las discuta.', { paras: [['Es un hecho que el fútbol es el mejor deporte.'], ['En el curso, 18 de 30 prefieren el fútbol.'], ['Todo el mundo sabe que es el más emocionante.']] }, [
          ['Empezar con «es un hecho» no vuelve hecho un juicio.', { luz: [0], nota: { 0: 'opinión' } }],
          ['Los 18 de 30 sí se pueden contar en el curso.', { luz: [1], nota: { 1: 'hecho' } }],
          ['«Todo el mundo sabe» presiona, pero no prueba nada.', { luz: [2], nota: { 2: 'opinión' } }],
          ['Y ojo: algo comprobable puede resultar falso; por eso se revisa.', { luz: [1] }],
        ], 'Una opinión puede vestirse de hecho: pregunta qué cuenta o registro la probaría.'),
        xpHaz('hoja', 'Toca el único **hecho**.', { modo: 'toca', meta: [1], paras: [['Sin duda, es la canción más bella.'], ['La canción dura tres minutos.'], ['Cualquiera sabe que su letra es genial.']], pista: 'Esa suena segura, pero juzga. Busca lo que se puede medir.' }, 'La duración se mide; «sin duda» y «cualquiera sabe» no prueban nada.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál de los siguientes enunciados es una **opinión**?».', { letras: ABCD, paras: [['La biblioteca abrió en 2019.'], ['Tiene tres mil libros.'], ['Es el lugar más agradable del pueblo.'], ['Cierra los domingos.']] }, [
        ['La A se revisa en un documento: es un hecho.', { luz: [0] }],
        ['La B se puede contar libro por libro.', { luz: [1] }],
        ['La D se comprueba yendo un domingo.', { luz: [3] }],
        ['La C juzga con «más agradable»: es la opinión.', { luz: [2], nota: { 2: 'opinión' } }],
      ], 'Descarta lo que se puede contar, medir o revisar: lo que queda juzgando es la opinión.'),
      xpHaz('hoja', '¿Cuál de estos enunciados es un **hecho**? Tócalo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['Cada empanada cuesta 2 000 pesos.'], ['Comer empanada alegra la tarde.'], ['Deberían hacerlas más grandes.'], ['Son las más ricas del barrio.']], pista: 'Esa depende del gusto o dice cómo deberían ser. Busca lo que se comprueba.' }, 'El precio se revisa al pagar; las demás son gustos o deseos.')],
    cierre: 'Hecho es lo que se comprueba; opinión, lo que se juzga, aunque venga citada o disfrazada.',
  });
}
;
//#archivo js/explora-icf-lc-2.js
// Preicfes · Lectura Crítica, mundo 2 «Cómo se Arma un Texto» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-estructura-1', [
  ['El oficio de un párrafo',
    xpMira('hoja', 'Empecemos por la idea: un párrafo se entiende por lo que **hace** frente al anterior.', { paras: [['El semáforo dura doce segundos.'], ['Una persona mayor necesita veinte para cruzar.'], ['Se podría alargar solo de día.'], ['Quienes manejan dirán que habrá trancón.'], ['Pero un trancón se espera; una vida, no.']] }, [
      ['El primero da un dato.', { luz: [0], nota: { 0: 'dato' } }],
      ['El segundo muestra por qué es un problema.', { luz: [1], nota: { 1: 'problema' } }],
      ['El tercero propone algo.', { luz: [2], nota: { 2: 'propuesta' } }],
      ['El cuarto deja hablar a quien no está de acuerdo.', { luz: [3], nota: { 3: 'objeción' } }],
      ['Y el último le responde.', { luz: [4], nota: { 4: 'respuesta' } }],
    ], 'Dato, problema, propuesta, objeción, respuesta: cada uno trabaja para el otro.'),
    xpHaz('hoja', 'Pon al margen el oficio de cada párrafo.', { modo: 'margen', rotulos: ['objeción', 'propuesta', 'problema'], meta: [2, 1, 0], paras: [['El patio se inunda cada mes.'], ['Conviene abrir un desagüe.'], ['Algunos creen que es muy costoso.']], pista: 'Alguno no va ahí: busca «conviene» y «algunos creen».' }, '«Conviene» propone y «algunos creen» objeta.')],
  ['Las primeras palabras',
    xpMira('hoja', 'Segunda idea: los **comienzos** anuncian lo que viene.', { paras: [['La primera causa', 'es el ruido.'], ['Por ejemplo,', 'un taladro a medianoche.'], ['En conclusión,', 'hay que fijar un horario.']] }, [
      ['«La primera causa»: espera otra más.', { luz: [0], nota: { 0: 'vendrá otra' } }],
      ['«Por ejemplo»: un caso de lo dicho.', { luz: [2], nota: { 1: 'ejemplo' } }],
      ['«En conclusión»: lo que resulta de todo.', { luz: [4], nota: { 2: 'cierre' } }],
      ['Con solo los comienzos ya tienes el mapa.', { luz: [0, 2, 4] }],
      ['Si un comienzo no encaja con el anterior, el orden está mal.', {}],
    ], 'Lee los comienzos: ahí está el mapa del texto.'),
    xpHaz('hoja', 'Subraya el comienzo que anuncia una **segunda** razón.', { modo: 'toca', meta: [2], paras: [['Hay que sembrar árboles.', 'Dan sombra.'], ['Además,', 'sus raíces detienen la lluvia.'], ['Por eso', 'la plaza los necesita.']], pista: 'Ese no suma otra razón. Busca la palabra que agrega.' }, '«Además» suma otra razón a la anterior.')],
  ['Sostener o adornar',
    xpMira('hoja', 'Tercera idea: no todo **sostiene** la idea; algo solo la adorna.', { letras: ['idea', 'a', 'b', 'c'], paras: [['La feria ayuda al barrio.'], ['Da trabajo a cuarenta familias.'], ['Las carpas son azules.'], ['Los arriendos se pagan con sus ventas.']] }, [
      ['Arriba está la idea.', { luz: [0] }],
      ['El trabajo la sostiene.', { luz: [1], nota: { 1: 'sostiene' } }],
      ['El color de las carpas no cambia nada.', { luz: [2], tacha: [2], nota: { 2: 'adorna' } }],
      ['Pagar arriendos también la sostiene.', { luz: [3], nota: { 3: 'sostiene' } }],
      ['La prueba: quítala y mira si la idea sigue igual de firme.', {}],
    ], 'Si al quitarla la idea no pierde fuerza, era un adorno.'),
    xpHaz('hoja', 'Idea: «La bicicleta ahorra dinero». **Tacha** las dos que no la sostienen.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [1, 3], paras: [['No usa gasolina.'], ['Es roja.'], ['Repararla cuesta poco.'], ['Se inventó hace dos siglos.']], pista: 'Alguna de las tachadas habla de gastar menos.' }, 'El color y la fecha no hablan de dinero.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Los peces mueren. Primero se pensó en un veneno. Sin embargo, el agua estaba limpia». Subraya la función de la última.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Da un ejemplo de veneno.'], ['Concluye que hubo veneno.'], ['Descarta lo que se pensó.']], pista: 'Mira qué hace «Sin embargo» con la idea anterior.' }, '«Sin embargo» tumba la explicación del veneno.')],
], 'Oficio, comienzos y sostén: así se arma un texto.');

xpLec('icf-lc-estructura-2', [
  ['Oponer y limitar',
    xpMira('hoja', 'Empecemos por la idea: hay conectores que **chocan** y otros que **ponen un tope**.', { paras: [['Estudió mucho;', 'sin embargo,', 'perdió.'], ['El carro es rápido;', 'ahora bien,', 'gasta demasiado.'], ['Aunque', 'llovía,', 'salimos.']] }, [
      ['«Sin embargo»: pasó lo contrario de lo esperado.', { luz: [1], nota: { 0: 'choca' } }],
      ['«Ahora bien»: no lo niega, le pone un tope.', { luz: [4], nota: { 1: 'limita' } }],
      ['«Aunque»: hay un obstáculo que no bastó.', { luz: [6], nota: { 2: 'no bastó' } }],
      ['También: pero, no obstante, en cambio.', {}],
      ['Tapa el conector: ¿las ideas van al mismo lado o no?', {}],
    ], 'Sin embargo opone, ahora bien limita y aunque reconoce un obstáculo.'),
    xpHaz('hoja', 'Subraya la oración en la que dos ideas **chocan**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Además, trajo pan.'], ['Prometió venir, pero no llegó.'], ['Llegó, así que comimos.']], pista: 'En esa las ideas se suman o una resulta de la otra.' }, '«Pero» opone la promesa y lo que pasó.')],
  ['Causa y consecuencia',
    xpMira('hoja', 'Segunda idea: mira si el conector trae la **causa** o el **resultado**.', { paras: [['El río creció', 'ya que', 'llovió tres días.'], ['Llovió tres días;', 'por lo tanto,', 'el río creció.']] }, [
      ['Los mismos dos hechos.', { luz: [0, 2] }],
      ['Después de «ya que» viene la causa.', { luz: [1, 2], nota: { 0: 'trae la causa' } }],
      ['Después de «por lo tanto», el resultado.', { luz: [4, 5], nota: { 1: 'trae el resultado' } }],
      ['Con la causa: porque, puesto que, debido a.', {}],
      ['Con el resultado: por eso, así que, de modo que.', {}],
    ], 'Ya que y porque: causa. Por lo tanto y por eso: resultado.'),
    xpHaz('hoja', 'Subraya la **causa**: «La tienda cerró puesto que nadie compraba».', { modo: 'toca', meta: [2], paras: [['La tienda cerró', 'puesto que', 'nadie compraba.']], pista: 'Pregunta por qué cerró. La respuesta es la causa.' }, 'Va después de «puesto que».')],
  ['Sumar, ejemplificar, recoger',
    xpMira('hoja', 'Tercera idea: otros conectores **agregan**, **muestran** o **resumen**.', { paras: [['Además,', 'da empleo.'], ['Por ejemplo,', 'a diez panaderos.'], ['Es decir,', 'mueve la economía.'], ['En resumen,', 'conviene cuidarlo.']] }, [
      ['«Además» agrega otra idea del mismo lado.', { luz: [0], nota: { 0: 'suma' } }],
      ['«Por ejemplo» muestra un caso.', { luz: [2], nota: { 1: 'caso' } }],
      ['«Es decir» lo dice de otra manera.', { luz: [4], nota: { 2: 'repite distinto' } }],
      ['«En resumen» recoge lo dicho.', { luz: [6], nota: { 3: 'recoge' } }],
      ['Si cambias uno por otro de su familia, el sentido sigue.', {}],
    ], 'Además suma, por ejemplo muestra, es decir aclara, en resumen recoge.'),
    xpHaz('hoja', 'Pon al margen lo que hace cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['aclara', 'suma', 'muestra un caso'], meta: [1, 2, 0], paras: [['Incluso, …'], ['Así, en mi barrio, …'], ['O sea, …']], pista: 'Alguno no va ahí: prueba con una frase tuya.' }, '«Incluso» suma, «en mi barrio» es un caso y «o sea» aclara.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«La cosecha fue buena. ___, los precios bajaron y nadie ganó». Subraya el conector.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Por ejemplo'], ['Es decir'], ['No obstante'], ['Además de eso, por suerte']], pista: 'Con una buena cosecha se esperaba ganar. ¿Qué pasó?' }, 'Se esperaba lo contrario: hace falta oponer.')],
], 'Choca, limita, causa, resultado, suma o recoge: di qué hace y escoge.');

xpLec('icf-lc-estructura-3', [
  ['¿Quién habla?',
    xpMira('hoja', 'Empecemos por la idea: en un texto pueden sonar **varias voces**.', { paras: [['Llegué al muelle de noche.'], ['«Ese barco no vuelve»,', 'dijo el pescador.'], ['Según la capitanía,', 'había salido el martes.'], ['Pienso que', 'nadie quería preocuparse.']] }, [
      ['«Llegué»: habla el narrador.', { luz: [0], nota: { 0: 'narrador' } }],
      ['Las comillas traen la voz del pescador.', { luz: [1, 2], nota: { 1: 'pescador' } }],
      ['«Según» trae la voz de la capitanía.', { luz: [3], nota: { 2: 'capitanía' } }],
      ['«Pienso que» vuelve al narrador: es su opinión.', { luz: [5], nota: { 3: 'opina el narrador' } }],
      ['Una idea sin marca es de quien escribe.', {}],
    ], 'Comillas, «según» y «pienso» dicen de quién es cada idea.'),
    xpHaz('hoja', 'Subraya la oración que **no** es del narrador.', { modo: 'toca', meta: [1], paras: [['El parque estaba vacío.', '«Aquí espantan», advirtió la niña.', 'Yo me senté en la banca.']], pista: 'Esa la cuenta quien narra. Busca las comillas.' }, 'Las comillas son de la niña.')],
  ['Directa o indirecta',
    xpMira('hoja', 'Segunda idea: se puede **citar** con las palabras exactas o **contar** lo que otro dijo.', { paras: [['«No tengo miedo»,', 'dijo Ana.'], ['Ana dijo que', 'no tenía miedo.'], ['Ana negó', 'tener miedo.']] }, [
      ['Con comillas: sus palabras exactas.', { luz: [0], nota: { 0: 'directa' } }],
      ['Con «dijo que»: las cuenta otro.', { luz: [2], nota: { 1: 'indirecta' } }],
      ['El verbo cambia: «tengo» pasa a «tenía».', { luz: [0, 3] }],
      ['«Negó» ya interpreta lo que dijo.', { luz: [4], nota: { 2: 'interpreta' } }],
      ['El verbo de decir puede traer un juicio: confesó, insistió.', {}],
    ], 'Comillas: exacta. «Que»: contada. Y el verbo puede juzgar.'),
    xpHaz('hoja', 'Subraya la cita **indirecta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['«Cierro a las ocho», avisó Leo.'], ['Leo avisó que cerraba a las ocho.'], ['Leo cierra a las ocho.']], pista: 'Esa trae las palabras exactas o no cita a nadie.' }, '«Avisó que» cuenta lo que Leo dijo.')],
  ['Voces que no coinciden',
    xpMira('hoja', 'Tercera idea: dos voces pueden contar **lo mismo** y sonar distinto.', { paras: [['El alcalde habla de una «reubicación».'], ['Los vendedores la llaman desalojo.'], ['El periódico dice que se movieron los puestos.']] }, [
      ['Los tres hablan del mismo hecho.', { luz: [0, 1, 2] }],
      ['El alcalde escoge una palabra suave.', { luz: [0], nota: { 0: 'la suaviza' } }],
      ['Los vendedores, una dura.', { luz: [1], nota: { 1: 'la denuncia' } }],
      ['El periódico intenta no juzgar.', { luz: [2], nota: { 2: 'neutral' } }],
      ['La palabra escogida muestra el interés de cada uno.', {}],
    ], 'Cada voz escoge sus palabras según lo que quiere mostrar.'),
    xpHaz('hoja', 'Pon al margen cómo cuenta cada voz la misma multa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['se queja', 'informa', 'la celebra'], meta: [1, 2, 0], paras: [['Le cobraron cien mil pesos.'], ['Por fin hicieron justicia.'], ['Me robaron cien mil pesos.']], pista: 'Alguno no va ahí: mira qué palabra juzga.' }, '«Por fin» celebra y «robaron» se queja.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Según la directora, el coro mejoró. A mí me sonó igual». Subraya quién cree que mejoró.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La directora'], ['Quien escribe'], ['El coro']], pista: 'Busca de quién es la idea que va después de «según».' }, '«Según» le da la idea a la directora.')],
], 'Marca de voz, manera de citar y palabra escogida.');
