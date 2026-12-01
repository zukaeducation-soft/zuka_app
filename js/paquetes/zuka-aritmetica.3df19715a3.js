// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/ubica-en-recta.js
// Ubica en la recta (lección 1.1): soltar cada número sobre la recta real en su lugar.
// params = { min, max, tol, points: [{ label, tex, value }] }   state = { values: [número | null] }

GAMES['ubica-en-recta'] = (() => {
  function grade(state, params) {
    const ok = params.points.every((pt, i) => state.values[i] !== null && Math.abs(state.values[i] - pt.value) < params.tol);
    if (ok) return { ok: true, solution: 'Todos los puntos están en su lugar.' };
    return { ok: false, solution: params.points.map(pt => `$${pt.tex} \\approx ${pt.value.toFixed(2)}$`).join(', ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const values = params.points.map(() => null);
    let locked = false, chips = [], map = null, lineY = 0, drag = -1, grab = { x: 0, y: 0 }, W = 0;
    const CH = 34;

    function layout(w, h) {
      W = w;
      lineY = h * 0.56;
      map = lineMap(params.min, params.max, 26, w - 26);
      const cw = Math.min(70, (w - 24) / params.points.length - 8);
      chips = params.points.map((pt, i) => {
        const hx = 12 + i * (cw + 8) + ((w - 24) - params.points.length * (cw + 8) + 8) / 2, hy = 16;
        return { ...pt, i, w: cw, h: CH, hx, hy, x: hx, y: hy };
      });
      arrange();
    }
    // Las fichas colocadas cuelgan sobre su punto de la recta; de izquierda a derecha, cada una
    // toma el nivel más bajo donde no choca con la anterior de ese nivel (hasta 3 niveles).
    function arrange() {
      const ends = [-Infinity, -Infinity, -Infinity];
      chips.forEach(c => { if (values[c.i] === null) { c.tx = c.hx; c.ty = c.hy; } });
      chips.filter(c => values[c.i] !== null).sort((a, b) => values[a.i] - values[b.i]).forEach(c => {
        c.tx = map.toPx(values[c.i]) - c.w / 2;
        let lv = ends.findIndex(e => c.tx > e + 4);
        if (lv < 0) lv = ends.indexOf(Math.min(...ends));
        ends[lv] = c.tx + c.w;
        c.ty = lineY - 30 - lv * (CH + 6) - CH;
      });
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => { layout(size.w, size.h); chips.forEach(c => { c.x = c.tx; c.y = c.ty; }); };

      function axis(y, mp, from, to, step, labels) {
        p.stroke(C.ink); p.strokeWeight(3); p.line(mp.toPx(from) - 6, y, mp.toPx(to) + 6, y);
        p.textAlign(p.CENTER, p.TOP); p.textSize(14); p.textStyle(p.BOLD);
        for (let k = Math.ceil(from / step - 1e-9); k * step <= to + 1e-9; k++) {
          const v = k * step, x = mp.toPx(v), whole = Math.abs(v - Math.round(v)) < 1e-9;
          // Marcas y números con el color del signo: negativos coral, el cero sol, positivos tinta.
          const zero = Math.abs(v) < 1e-9;
          p.stroke(zero ? C.sun : C.ink); p.strokeWeight(whole ? 2 : 1); p.line(x, y - (whole ? 8 : 4), x, y + (whole ? 8 : 4));
          if (labels && whole) { p.noStroke(); p.fill(zero ? C.N : v < 0 ? C.I : C.ink); p.text(String(Math.round(v)).replace('-', '−'), x, y + 12); }
        }
      }

      // Lupa: amplía ±0.5 alrededor del valor exacto y muestra dónde quedó la ficha.
      function lens(cx, cy, r, pt, v) {
        p.push();
        p.fill(C.card); p.stroke(C.brand); p.strokeWeight(3); p.circle(cx, cy, r * 2);
        p.drawingContext.save(); p.drawingContext.beginPath(); p.drawingContext.arc(cx, cy, r - 2, 0, Math.PI * 2); p.drawingContext.clip();
        const mp = lineMap(pt.value - 0.5, pt.value + 0.5, cx - r, cx + r);
        axis(cy, mp, pt.value - 0.5, pt.value + 0.5, 0.1, false);
        p.noStroke(); p.fill(C.ok); p.circle(mp.toPx(pt.value), cy, 12);
        if (v !== null) { p.fill(Math.abs(v - pt.value) < params.tol && !VELO.on ? C.ok + '99' : C.bad); p.circle(mp.toPx(v), cy, 10); }
        p.drawingContext.restore();
        p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.TOP); p.textSize(13); p.textStyle(p.BOLD);
        p.text(`${pt.label} ≈ ${pt.value.toFixed(2).replace('-', '−')}`, cx, cy + r + 4);
        p.pop();
      }

      p.draw = () => {
        p.background(C.bg);
        axis(lineY, map, params.min, params.max, 1, true);
        if (locked) params.points.forEach(pt => { p.noStroke(); p.fill(C.ok); p.circle(map.toPx(pt.value), lineY, 9); });
        chips.forEach(c => {
          if (c.i !== drag) { c.x = p.lerp(c.x, c.tx, 0.25); c.y = p.lerp(c.y, c.ty, 0.25); }
          const v = values[c.i], good = v !== null && Math.abs(v - c.value) < params.tol;
          const color = locked ? (good ? C.ok : C.bad) : (c.i === drag ? C.brand : v !== null ? C.brand : C.line);
          if (v !== null && c.i !== drag) {
            // Palito desde la ficha hasta su punto en la recta.
            const x = map.toPx(v);
            p.stroke(color); p.strokeWeight(2); p.line(c.x + c.w / 2, c.y + c.h, x, lineY - 6);
            p.noStroke(); p.fill(color); p.triangle(x - 6, lineY - 12, x + 6, lineY - 12, x, lineY - 1);
          }
          drawTile(p, C, c, c.label, { size: Math.min(18, c.w / 3), fill: v !== null && !locked ? C.sun : C.cream, lift: c.i === drag ? 5 : 3, ring: locked ? color : null });
        });
        if (drag >= 0) {
          // Lectura en vivo: el valor donde caería la ficha y una guía hasta la recta.
          const c = chips[drag], x = Math.max(map.toPx(params.min), Math.min(map.toPx(params.max), c.x + c.w / 2)), v = map.toVal(x);
          p.stroke(C.brand); p.strokeWeight(1.5); p.drawingContext.setLineDash([4, 4]); p.line(x, c.y + c.h, x, lineY); p.drawingContext.setLineDash([]);
          drawPill(p, C, `≈ ${v.toFixed(2).replace('-', '−')}`, x, c.y + c.h + 20, C.brand, 13);
        }
        if (locked) {
          // Hasta tres lupas, empezando por las fichas peor ubicadas.
          const worst = params.points.map((pt, i) => ({ pt, v: values[i], d: values[i] === null ? 99 : Math.abs(values[i] - pt.value) }))
            .sort((a, b) => b.d - a.d).slice(0, 3);
          const r = Math.min(46, (W - 40) / 6);
          worst.forEach((o, k) => lens(W / 2 + (k - (worst.length - 1) / 2) * (r * 2 + 16), lineY + 40 + r, r, o.pt, o.v));
        }
      };

      p.mousePressed = () => {
        if (locked) return;
        for (let k = chips.length - 1; k >= 0; k--) {
          const c = chips[k];
          if (p.mouseX >= c.x && p.mouseX <= c.x + c.w && p.mouseY >= c.y && p.mouseY <= c.y + c.h) {
            drag = c.i; grab = { x: p.mouseX - c.x, y: p.mouseY - c.y }; api.sfx?.tap?.();
            return false;
          }
        }
      };
      p.mouseDragged = () => {
        if (drag < 0) return;
        const c = chips[drag];
        c.x = p.constrain(p.mouseX - grab.x, 0, size.w - c.w);
        c.y = p.constrain(p.mouseY - grab.y, 0, size.h - c.h);
        return false;
      };
      p.mouseReleased = () => {
        if (drag < 0) return;
        const c = chips[drag], cx = c.x + c.w / 2, cy = c.y + c.h;
        // Vale soltar la ficha sobre la recta o justo encima de ella; si no, vuelve arriba.
        const onLine = cy > lineY - 110 && cy < lineY + 40 && cx >= map.toPx(params.min) - 10 && cx <= map.toPx(params.max) + 10;
        values[c.i] = onLine ? Math.min(params.max, Math.max(params.min, map.toVal(cx))) : null;
        drag = -1;
        arrange();
        api.ready(values.every(v => v !== null));
        return false;
      };
    }, 1.1);

    return {
      loaded: m.ready,
      getState: () => ({ values: [...values] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/reparto.js
// Reparto proporcional (lección 1.2): una barra representa el total; dos separadores arrastrables
// la parten en tres montos que se ven en vivo. Correcto si cada parte queda en la razón pedida.
// params = { total, parts: [p1, p2, p3], tol }   state = { cuts: [fracción, fracción] } (0–1, en cualquier orden)

GAMES['reparto'] = (() => {
  const fmt = n => Math.round(n).toLocaleString('es-CO');
  const shares = params => { const s = params.parts.reduce((a, b) => a + b, 0); return params.parts.map(p => p / s); };
  const amounts = (cuts, total) => { const [a, b] = [...cuts].sort((x, y) => x - y); return [a * total, (b - a) * total, (1 - b) * total]; };

  function grade(state, params) {
    const want = shares(params).map(s => s * params.total), got = amounts(state.cuts, params.total);
    const ok = got.every((g, i) => Math.abs(g - want[i]) <= params.tol * params.total);
    return { ok, solution: `${params.parts.join(' + ')} = ${params.parts.reduce((a, b) => a + b, 0)} partes; cada parte vale ${fmt(params.total / params.parts.reduce((a, b) => a + b, 0))}: ${want.map(fmt).join(' / ')}` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { cuts: [1 / 3, 2 / 3] };
    let locked = false, W = 0, H = 0, bar = null, drag = -1;
    const COLS = [C.Q, C.N, C.R];

    function layout(w, h) { W = w; H = h; bar = { x: 16, y: h * 0.42, w: w - 32, h: 44 }; }
    const cx = f => bar.x + f * bar.w;

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const cuts = [...st.cuts].sort((a, b) => a - b), got = amounts(st.cuts, params.total);
        const want = shares(params);
        p.noStroke(); p.fill(C.mute); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD); p.textSize(13);
        drawKicker(p, C, `Reparte ${fmt(params.total)} en la razón ${params.parts.join(' : ')}`, W / 2, 16, { center: true });
        p.noStroke(); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD);
        p.fill(C.ink); p.textSize(12); p.text('Arrastra los separadores', W / 2, 30);
        // Barra en tres tramos.
        const edges = [0, ...cuts, 1];
        for (let i = 0; i < 3; i++) {
          const x0 = cx(edges[i]), x1 = cx(edges[i + 1]);
          const good = Math.abs(got[i] - want[i] * params.total) <= params.tol * params.total;
          p.noStroke(); p.fill(COLS[i]); p.rect(x0, bar.y, x1 - x0, bar.h, i === 0 ? 10 : 0, i === 2 ? 10 : 0, i === 2 ? 10 : 0, i === 0 ? 10 : 0);
          // Monto y porcentaje de cada tramo, debajo (alternando alturas si el tramo es angosto).
          p.fill(locked ? (good ? C.ok : C.bad) : C.ink); p.textAlign(p.CENTER, p.TOP); p.textSize(13);
          const ty = bar.y + bar.h + 10 + (i % 2) * 34;
          p.text(fmt(got[i]), (x0 + x1) / 2, ty);
          p.fill(C.mute); p.textSize(11); p.text(`${Math.round((edges[i + 1] - edges[i]) * 100)} %`, (x0 + x1) / 2, ty + 16);
        }
        if (locked) {
          // Cortes correctos marcados en verde.
          let acc = 0; want.slice(0, 2).forEach(s => { acc += s; p.stroke(C.ok); p.strokeWeight(3); p.line(cx(acc), bar.y - 14, cx(acc), bar.y + bar.h + 6); });
        }
        // Separadores.
        st.cuts.forEach((f, i) => {
          const x = cx(f);
          p.stroke(i === drag ? C.ink : C.brand); p.strokeWeight(4); p.line(x, bar.y - 8, x, bar.y + bar.h + 8);
          p.noStroke(); p.fill(i === drag ? C.ink : C.brand); p.circle(x, bar.y - 16, 22);
          p.fill(C.bg); p.textAlign(p.CENTER, p.CENTER); p.textSize(12); p.text('⇔', x, bar.y - 15);
        });
        // Marcas de referencia en la barra: décimos.
        p.stroke(C.bg); p.strokeWeight(1);
        for (let k = 1; k < 10; k++) p.line(cx(k / 10), bar.y + bar.h - 6, cx(k / 10), bar.y + bar.h);
        p.noStroke(); p.fill(C.mute); p.textSize(11); p.textAlign(p.CENTER, p.TOP);
        p.text(`Partes: ${params.parts.join(' + ')} = ${params.parts.reduce((a, b) => a + b, 0)} · ¿cuánto vale una parte?`, W / 2, H - 22);
      };

      p.mousePressed = () => {
        if (locked) return;
        if (Math.abs(p.mouseY - (bar.y + bar.h / 2)) > 40) return;
        drag = st.cuts.map((f, i) => [Math.abs(p.mouseX - cx(f)), i]).sort((a, b) => a[0] - b[0])[0][1];
        api.sfx?.tap?.();
        return false;
      };
      p.mouseDragged = () => {
        if (drag < 0) return;
        // Ajuste fino al 0.5 % para que los montos salgan redondos.
        st.cuts[drag] = Math.round(p.constrain((p.mouseX - bar.x) / bar.w, 0, 1) * 200) / 200;
        return false;
      };
      p.mouseReleased = () => { if (drag >= 0) { drag = -1; api.ready(true); return false; } };
    }, 0.72);

    return {
      loaded: m.ready,
      getState: () => ({ cuts: [...st.cuts] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/compas-raiz.js
// El compás de la raíz (Álgebra 1.1, irracionales en la recta): sobre la recta hay una banderita en √n. Con
// − / + se eligen los catetos a (sobre la recta) y b (hacia arriba) de un rectángulo con esquina en el 0;
// su diagonal mide √(a² + b²). Al tocar «Girar», el compás clavado en el 0 acuesta la diagonal sobre la recta:
// cae justo en la banderita cuando a² + b² = n. Así se construye un irracional exacto con regla y compás.
// params = { rounds: [{ n }], max }   state = { legs: [[a, b] | null] }

GAMES['compas-raiz'] = (() => {
  let fits = (lg, n) => !!lg && lg[0] >= 1 && lg[1] >= 1 && lg[0] * lg[0] + lg[1] * lg[1] === n;
  function legsFor(n, max) {
    for (let a = 1; a <= max; a++) for (let b = a; b <= max; b++) if (a * a + b * b === n) return [a, b];
    return null;
  }
  fits = velo(fits);
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => fits(state.legs?.[i], r.n));
    const solution = params.rounds.map(r => { const l = legsFor(r.n, params.max); return l ? `√${r.n}: ${l[0]}² + ${l[1]}² = ${r.n}` : ''; }).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds, max = params.max;
    const st = { legs: R.map(() => [1, 1]) };
    const swung = R.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], btns = [], go = null, ang = 0, view = null;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      const top = 70, bottom = h - 120;
      const unit = Math.min((w - 40) / Math.ceil(Math.sqrt(2) * max + 0.6), (bottom - top) / (max + 0.6));
      view = { x0: 22, y0: bottom, u: unit };
      // Dos pares − valor + que ocupan cada uno media fila, con margen entre ellos.
      const bw = 38, y = h - 96, half = (w - 28 - 12) / 2;
      btns = [
        { k: 0, d: -1, x: 14, y, w: bw, h: 34 }, { k: 0, d: 1, x: 14 + half - bw, y, w: bw, h: 34 },
        { k: 1, d: -1, x: 26 + half, y, w: bw, h: 34 }, { k: 1, d: 1, x: w - 14 - bw, y, w: bw, h: 34 },
      ];
      go = { x: 14, y: h - 52, w: w - 28, h: 38 };
    }
    const X = v => view.x0 + v * view.u, Y = v => view.y0 - v * view.u;

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], [a, b] = st.legs[cur], d = Math.hypot(a, b), good = fits(st.legs[cur], r.n);
        const full = Math.atan2(b, a);
        ang = swung[cur] ? Math.max(0, ang - 0.05) : full;
        drawTabs(p, C, tabs, cur, i => (locked ? (fits(st.legs[i], R[i].n) ? C.ok : C.bad) : i === cur ? C.brand : swung[i] ? (fits(st.legs[i], R[i].n) ? C.Q : C.Z) : C.line));
        drawKicker(p, C, 'Haz caer el compás en la banderita', 14, 56);

        // Cuadrícula y recta
        const nMax = Math.floor((W - 30 - view.x0) / view.u);
        p.stroke(C.line); p.strokeWeight(0.7);
        for (let x = 0; x <= nMax; x++) p.line(X(x), Y(0), X(x), Y(max));
        for (let y = 0; y <= max; y++) p.line(X(0), Y(y), X(nMax), Y(y));
        p.stroke(C.ink); p.strokeWeight(2.5); p.line(X(0) - 8, Y(0), W - 12, Y(0));
        p.noStroke(); p.fill(C.mute); p.textSize(11); p.textAlign(p.CENTER, p.TOP);
        for (let x = 0; x <= nMax; x++) p.text(x, X(x), Y(0) + 6);
        // Banderita en √n
        const fx = X(Math.sqrt(r.n));
        p.stroke(C.I); p.strokeWeight(2); p.line(fx, Y(0), fx, Y(0) - 34);
        p.noStroke(); p.fill(C.I); p.triangle(fx, Y(0) - 34, fx + 18, Y(0) - 28, fx, Y(0) - 22);
        drawPill(p, C, `√${r.n}`, fx, Y(0) - 48, C.coral, 13);
        // Rectángulo a × b y su diagonal (girando con el compás)
        const tint = p.color(C.sky); tint.setAlpha(90); p.stroke(C.sky); p.strokeWeight(2.5); p.fill(tint);
        p.rect(X(0), Y(b), a * view.u, b * view.u);
        p.noFill(); p.stroke(C.mute); p.strokeWeight(1.2); p.drawingContext.setLineDash([4, 4]);
        p.arc(X(0), Y(0), 2 * d * view.u, 2 * d * view.u, -full, 0); p.drawingContext.setLineDash([]);
        const ex = X(0) + d * view.u * Math.cos(ang), ey = Y(0) - d * view.u * Math.sin(ang);
        p.stroke(good && ang === 0 && !VELO.on ? C.ok : C.sun); p.strokeWeight(5); p.line(X(0), Y(0), ex, ey);
        p.noStroke(); p.fill(C.ink); p.circle(X(0), Y(0), 9);
        drawDot(p, C, ex, ey, 9, good && ang === 0 && !VELO.on ? C.ok : C.sun);
        if (swung[cur] && ang === 0) {
          drawPill(p, C, good ? '¡Justo en la banderita!' : `Cayó en √${a * a + b * b}`, W / 2, 78, good ? C.ok : C.bad, 13);
        }
        // Controles
        p.textAlign(p.CENTER, p.CENTER);
        [['a', a, 0], ['b', b, 2]].forEach(([nm, v, k]) => {
          const b1 = btns[k], b2 = btns[k + 1];
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(16); p.text(`${nm} = ${v}`, (b1.x + b1.w + b2.x) / 2, b1.y + b1.h / 2);
          [[b1, '−'], [b2, '+']].forEach(([bt, s]) => drawTile(p, C, bt, s, { fill: locked ? C.card : C.sky, ink: locked ? C.mute : undefined, r: 8, lift: 2, size: 18 }));
        });
        drawTile(p, C, go, '', { fill: locked ? C.card : C.sun });
        p.noStroke(); p.fill(locked ? C.ink : inkOn(C.sun, C.ink)); p.textSize(14); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
        const sol = locked && !good ? legsFor(r.n, max) : null;
        fitText(p, sol ? `Con a = ${sol[0]} y b = ${sol[1]}: ${sol[0]}² + ${sol[1]}² = ${r.n}` : `Girar el compás  (${a}² + ${b}² = ${a * a + b * b})`, W / 2, go.y + go.h / 2, go.w - 16, 14);
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; ang = swung[t] ? 0 : Math.atan2(st.legs[t][1], st.legs[t][0]); api.sfx?.tap?.(); return false; }
        if (locked) return;
        const lg = st.legs[cur];
        const bi = btns.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (bi >= 0) { const bt = btns[bi]; lg[bt.k] = Math.min(max, Math.max(1, lg[bt.k] + bt.d)); swung[cur] = false; api.ready(swung.every(Boolean)); api.sfx?.tap?.(); return false; }
        if (hitBox(go, p.mouseX, p.mouseY)) { swung[cur] = true; api.ready(swung.every(Boolean)); api.sfx?.tap?.(); return false; }
      };
    }, 1.25);

    return {
      loaded: m.ready,
      getState: () => ({ legs: st.legs.map((l, i) => (swung[i] ? [...l] : null)) }),
      lock() { locked = true; swung.fill(true); },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, legsFor };
})();
;
//#archivo js/games/duplica-magnitud.js
// Duplica y mira (Álgebra 1.2, magnitudes directa e inversamente proporcionales): cada ronda cuenta una
// situación con dos magnitudes. «Antes» muestra sus barras; en «Después» la primera ya cambió (×2, ×3…) y
// hay que subir o bajar la barra de la segunda hasta su valor (arrastre o − / +). La flecha dice por cuánto
// se multiplicó cada una. Al comprobar se revela el tipo: directa (y/x fijo), inversa (x·y fijo) o ninguna.
// params = { rounds: [{ text, nx, ny, ux, uy, x0, y0, x1, y1, step, ymax }] }   state = { ys: [y | null] }

GAMES['duplica-magnitud'] = (() => {
  const EPS = 1e-9;
  function kindOf(x0, y0, x1, y1) {
    if (Math.abs(y1 / y0 - x1 / x0) < EPS) return 'directa';
    if (Math.abs(x1 * y1 - x0 * y0) < EPS) return 'inversa';
    return 'ninguna';
  }
  const near = (y, r) => y != null && Math.abs(y - r.y1) <= r.step / 2 + EPS;
  const fmt = v => { const r = +v.toFixed(2); return Number.isInteger(r) ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(r); };
  const times = (a, b) => { const k = b / a; return k >= 1 ? `×${fmt(k)}` : `÷${fmt(1 / k)}`; };

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => near(state.ys?.[i], r));
    const solution = params.rounds.map(r => `${fmt(r.y1)} ${r.uy || ''} (${kindOf(r.x0, r.y0, r.x1, r.y1)})`.replace('  ', ' ')).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const st = { ys: R.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], area = null, bars = [], minus = null, plus = null, drag = false;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      area = { y0: 166, y1: h - 100 };
      const bw = Math.min(46, (w - 60) / 6), cx = [w * 0.27, w * 0.73];
      bars = [cx[0] - bw - 6, cx[0] + 6, cx[1] - bw - 6, cx[1] + 6].map(x => ({ x, w: bw }));
      minus = { x: 14, y: h - 52, w: 64, h: 38 }; plus = { x: w - 78, y: h - 52, w: 64, h: 38 };
    }
    const scaleX = r => Math.max(r.x0, r.x1) * 1.15;
    const py = (v, top) => area.y1 - (v / top) * (area.y1 - area.y0);
    function setY(my) {
      const r = R[cur], v = (area.y1 - my) / (area.y1 - area.y0) * r.ymax;
      st.ys[cur] = Math.min(r.ymax, Math.max(0, Math.round(v / r.step) * r.step));
      api.ready(st.ys.every(y => y != null));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function bar(b, v, top, col, label, live) {
        const y = py(v, top);
        p.noStroke(); p.fill(C.card); p.rect(b.x, area.y0, b.w, area.y1 - area.y0, 8);
        p.fill(col); p.rect(b.x, y, b.w, area.y1 - y, 8);
        if (live) { p.stroke(C.ink); p.strokeWeight(2); p.line(b.x - 4, y, b.x + b.w + 4, y); }
        p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.BOTTOM);
        fitText(p, label, b.x + b.w / 2, y - 4, b.w + 30, 13);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], y1 = st.ys[cur], good = near(y1, r), xt = scaleX(r);
        drawTabs(p, C, tabs, cur, i => (locked ? (near(st.ys[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : st.ys[i] != null ? C.Z : C.line));
        p.noStroke(); p.fill(C.ink); p.textStyle(p.NORMAL); p.textSize(13); p.textAlign(p.LEFT, p.TOP);
        p.text(r.text, 14, 48, W - 28, 60);
        // Encabezados de las columnas y leyenda de colores
        p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.fill(C.mute);
        p.text('Antes', W * 0.27, 118); p.text('Después', W * 0.73, 118);
        p.textSize(11); p.textStyle(p.NORMAL);
        p.fill(C.N); p.text(`■ ${r.nx}`, W * 0.27, 136); p.fill(C.Z); p.text(`■ ${r.ny}`, W * 0.73, 136);
        bar(bars[0], r.x0, xt, C.sun, `${fmt(r.x0)}`, false);
        bar(bars[1], r.y0, r.ymax, C.sky, `${fmt(r.y0)}`, false);
        bar(bars[2], r.x1, xt, C.sun, `${fmt(r.x1)}`, false);
        if (y1 != null) bar(bars[3], y1, r.ymax, good && locked ? C.ok : C.sky, `${fmt(y1)}`, !locked);
        else { p.noStroke(); p.fill(C.card); p.rect(bars[3].x, area.y0, bars[3].w, area.y1 - area.y0, 8); p.fill(C.mute); p.textSize(22); p.textStyle(p.BOLD); p.text('?', bars[3].x + bars[3].w / 2, (area.y0 + area.y1) / 2); }
        // Cuánto se multiplicó cada una (debajo de las barras)
        p.noStroke(); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
        const yy = area.y1 + 16;
        p.fill(C.N); fitText(p, `${r.nx} ${times(r.x0, r.x1)}`, W * 0.3, yy, W * 0.42, 12);
        if (y1) { p.fill(C.Z); fitText(p, `${r.ny} ${times(r.y0, y1)}`, W * 0.72, yy, W * 0.42, 12); }
        // Botones y pie
        [[minus, '−'], [plus, '+']].forEach(([b, s]) => {
          drawTile(p, C, b, s, { fill: locked ? C.card : C.sky, ink: locked ? C.mute : undefined, r: 8, lift: 2, size: 20 });
        });
        p.noStroke(); p.textSize(12); p.textAlign(p.CENTER, p.CENTER);
        if (locked) {
          const k = kindOf(r.x0, r.y0, r.x1, r.y1);
          p.fill(good ? C.ok : C.bad); p.textStyle(p.BOLD);
          fitText(p, `${fmt(r.y1)} ${r.uy || ''}`, W / 2, minus.y + 10, W - 170, 13); fitText(p, `relación ${k}`, W / 2, minus.y + 28, W - 170, 13);
        } else { p.fill(C.mute); p.textStyle(p.NORMAL); fitText(p, `Arrastra la barra azul de «Después»`, W / 2, minus.y + minus.h / 2, W - 170, 12); }
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const r = R[cur];
        if (hitBox(minus, p.mouseX, p.mouseY) || hitBox(plus, p.mouseX, p.mouseY)) {
          const d = hitBox(plus, p.mouseX, p.mouseY) ? 1 : -1, y = st.ys[cur] ?? r.y0;
          st.ys[cur] = Math.min(r.ymax, Math.max(0, +(y + d * r.step).toFixed(6)));
          api.ready(st.ys.every(y => y != null)); api.sfx?.tap?.(); return false;
        }
        const b = bars[3];
        if (p.mouseX > b.x - 24 && p.mouseX < b.x + b.w + 24 && p.mouseY > area.y0 - 20 && p.mouseY < area.y1 + 10) { drag = true; setY(p.mouseY); return false; }
      };
      p.mouseDragged = () => { if (drag && !locked) { setY(p.mouseY); return false; } };
      p.mouseReleased = () => { drag = false; };
    }, 1.3);

    return {
      loaded: m.ready,
      getState: () => ({ ys: [...st.ys] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, kindOf };
})();
;
//#archivo js/games/estira-barra.js
// La barra elástica (Álgebra 1.3, porcentajes): la barra punteada es el 100 % de una cantidad. Hay que
// estirarla o encogerla (arrastre del tirador o − / +, de 1 % en 1 %) hasta lo que pide la ronda: «el 60 %
// más» es estirarla al 160 %, «el 15 % menos» es dejarla en el 85 %, «la quinta parte» es el 20 %. Encima
// se ve el porcentaje y debajo cuánto vale la barra.
// params = { rounds: [{ base, text, pct }], max }   state = { pcts: [p | null] }

GAMES['estira-barra'] = (() => {
  const valueAt = (base, pct) => +(base * pct / 100).toFixed(6);
  const fmt = v => { const r = +v.toFixed(2); return Number.isInteger(r) ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(r); };

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => state.pcts?.[i] === r.pct);
    const solution = params.rounds.map(r => `${r.pct} % de ${fmt(r.base)} = ${fmt(valueAt(r.base, r.pct))}`).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds, max = params.max ?? 200;
    const st = { pcts: R.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], bar = null, minus = null, plus = null, drag = false;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(R.length);
      bar = { x0: 20, x1: w - 20, y: h * 0.48, h: 46 };
      minus = { x: 14, y: h - 52, w: 64, h: 38 }; plus = { x: w - 78, y: h - 52, w: 64, h: 38 };
    }
    const X = pct => bar.x0 + (pct / max) * (bar.x1 - bar.x0);
    function setPct(mx) {
      const v = Math.round((mx - bar.x0) / (bar.x1 - bar.x0) * max);
      st.pcts[cur] = Math.min(max, Math.max(0, v));
      api.ready(st.pcts.every(x => x != null));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = R[cur], pc = st.pcts[cur] ?? 100, good = st.pcts[cur] === r.pct;
        drawTabs(p, C, tabs, cur, i => (locked ? (st.pcts[i] === R[i].pct ? C.ok : C.bad) : i === cur ? C.brand : st.pcts[i] != null ? C.Z : C.line));
        p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(17); p.textAlign(p.LEFT, p.TOP);
        p.text(r.text, 14, 50, W - 28, 50);
        p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12);
        p.text(`La barra punteada es el 100 % = ${fmt(r.base)}`, 14, 104);

        // Regla de porcentajes
        p.stroke(C.line); p.strokeWeight(1);
        for (let k = 0; k <= max; k += 10) {
          const big = k % 50 === 0, x = X(k);
          p.line(x, bar.y - bar.h / 2 - (big ? 14 : 7), x, bar.y - bar.h / 2 - 2);
          if (big) { p.noStroke(); p.fill(C.mute); p.textSize(10); p.textAlign(p.CENTER, p.BOTTOM); p.text(`${k}%`, x, bar.y - bar.h / 2 - 15); p.stroke(C.line); }
        }
        // El 100 % de referencia y la barra elástica
        const col = locked ? (good ? C.ok : C.bad) : pc > 100 ? C.mint : pc < 100 ? C.coral : C.sky;
        p.noStroke(); p.fill(col); p.rect(bar.x0, bar.y - bar.h / 2, Math.max(0, X(pc) - bar.x0), bar.h, 10);
        p.noFill(); p.stroke(C.ink); p.strokeWeight(2); p.drawingContext.setLineDash([6, 5]);
        p.rect(bar.x0, bar.y - bar.h / 2 - 6, X(100) - bar.x0, bar.h + 12, 12); p.drawingContext.setLineDash([]);
        // Tirador
        p.stroke(C.creamD); p.strokeWeight(2); p.fill(C.cream); p.rect(X(pc) - 9, bar.y - 30, 18, 60, 8);
        p.stroke(C.mute); p.strokeWeight(1.5); p.line(X(pc) - 3, bar.y - 10, X(pc) - 3, bar.y + 10); p.line(X(pc) + 3, bar.y - 10, X(pc) + 3, bar.y + 10);
        // Lecturas
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER);
        drawPill(p, C, `${pc} %`, W / 2, bar.y + 62, col, 24);
        p.fill(C.ink); p.textSize(16); p.text(`vale ${fmt(valueAt(r.base, pc))}`, W / 2, bar.y + 94);
        const diff = pc - 100;
        p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12);
        p.text(diff === 0 ? 'igual que el original' : diff > 0 ? `el original y ${diff} % más` : `el original menos el ${-diff} %`, W / 2, bar.y + 120);
        [[minus, '−'], [plus, '+']].forEach(([b, s]) => {
          drawTile(p, C, b, s, { fill: locked ? C.card : C.sky, ink: locked ? C.mute : undefined, r: 8, lift: 2, size: 20 });
        });
        if (locked && !good) { p.fill(C.ok); p.textStyle(p.BOLD); p.textSize(12); fitText(p, `Era el ${r.pct} %: ${fmt(valueAt(r.base, r.pct))}`, W / 2, minus.y + 19, W - 170, 12); }
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(b => hitBox(b, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const d = hitBox(plus, p.mouseX, p.mouseY) ? 1 : hitBox(minus, p.mouseX, p.mouseY) ? -1 : 0;
        if (d) { st.pcts[cur] = Math.min(max, Math.max(0, (st.pcts[cur] ?? 100) + d)); api.ready(st.pcts.every(x => x != null)); api.sfx?.tap?.(); return false; }
        if (Math.abs(p.mouseY - bar.y) < 50 && p.mouseX > bar.x0 - 10 && p.mouseX < bar.x1 + 10) { drag = true; setPct(p.mouseX); return false; }
      };
      p.mouseDragged = () => { if (drag && !locked) { setPct(p.mouseX); return false; } };
      p.mouseReleased = () => { drag = false; };
    }, 1.15);

    return {
      loaded: m.ready,
      getState: () => ({ pcts: [...st.pcts] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, valueAt };
})();
;
//#archivo js/games/tamiz-rango.js
// El tamiz (Álgebra 0, alg-0a; spec 2026-11-18-algebra-revision): de la comprensión a la extensión, con palabras. Una
// tira ordenada (los días de la semana, los meses, las letras) y dos corchetes que se arrastran por los huecos: lo que
// queda adentro se enciende y abajo se escribe el conjunto por extensión con su cardinal. Hay que dejar adentro justo lo
// que cumple la regla («desde», «hasta», «después de», «antes de»). Si los corchetes se juntan no queda nada: el vacío.
// Esta unidad aún no usa números ni desigualdades (spec 2026-11-11-conjuntos-desde-cero).
// params = { rounds: [{ text, name, labels: [..], lo, hi }] }   (cumplen labels[lo..hi]; lo > hi = vacío)
// state = { rounds: [{ L, R }] }   (corchetes en medios: quedan adentro las posiciones k con L < k < R)
GAMES['tamiz-rango'] = (() => {
  const inside = s => { const o = []; for (let k = Math.ceil(s.L); k < s.R; k++) if (k > s.L) o.push(k); return o; };
  const want = r => { const o = []; for (let k = r.lo; k <= r.hi; k++) o.push(k); return o; };
  const answer = r => ({ L: r.lo - 0.5, R: Math.max(r.lo, r.hi + 1) - 0.5 });
  const tset = (r, ks) => (ks.length ? `\\{${ks.map(k => `\\text{${r.labels[k]}}`).join(', ')}\\}` : '\\varnothing');
  const last = r => r.labels.length - 1;
  const game = roundsGame({
    aspect: 1.1,
    init: r => ({ L: -0.5, R: last(r) + 0.5 }),
    ok: (s, r) => inside(s).join() === want(r).join(),
    solution: r => `${r.name} = ${want(r).length ? `{${want(r).map(k => r.labels[k]).join(', ')}}` : '∅'}`,
    prompt: r => `${r.name}: ${r.text}`,
    foot: () => 'Arrastra los corchetes por los huecos de la tira',
    layout(G) { game.layoutFor(G); },
    enter(G) { G.grab = null; game.layoutFor(G); },
    draw(G) {
      game.layoutFor(G);
      const { p, C, r } = G, ok = game.isOk(G), s = G.locked && !ok ? answer(r) : G.s, inn = inside(s), A = SK.sets(C)[0];
      const X = v => G.x0 + (v + 0.5) * G.u;
      // La banda del conjunto, entre los dos corchetes.
      p.noStroke(); p.fill(SK.al(p, A.line, 40)); p.rect(X(s.L), G.y - 26, X(s.R) - X(s.L), 52, 8);
      r.labels.forEach((lab, k) => {
        const on = inn.includes(k), w = Math.min(44, G.u - 4);
        SK.chip(p, C, { x: X(k) - w / 2, y: G.y - 15, w, h: 30 }, lab, { state: on ? (G.locked ? 'ok' : 'on') : 'idle', size: 12, r: 8 });
      });
      // Los corchetes con su manija.
      [['L', '['], ['R', ']']].forEach(([key, ch]) => {
        const x = X(s[key]), c = G.grab === key ? C.brand : A.line;
        p.stroke(c); p.strokeWeight(3); p.noFill();
        const d = key === 'L' ? 7 : -7; p.line(x + d, G.y - 34, x, G.y - 34); p.line(x, G.y - 34, x, G.y + 34); p.line(x, G.y + 34, x + d, G.y + 34);
        p.stroke(c); p.fill(C.card); p.circle(x, G.y + 52, 22); p.noStroke(); p.fill(c); p.textAlign(p.CENTER, p.CENTER); p.textSize(13); p.text(ch, x, G.y + 52);
      });
      SK.formal(p, C, G.fb, `$${r.name} = ${tset(r, inn)}\\qquad n(${r.name}) = ${inn.length}$`, { kicker: 'Por extensión', col: G.locked ? C.ok : A.line, size: 16 });
    },
    press(G, x, y) {
      if (y < G.y - 50 || y > G.y + 70) return false;
      const X = v => G.x0 + (v + 0.5) * G.u, dl = Math.abs(x - X(G.s.L)), dr = Math.abs(x - X(G.s.R));
      G.grab = dl < dr || (dl === dr && x < X(G.s.L)) ? 'L' : 'R'; game.move(G, x); return true;
    },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo(G) { const X = v => G.x0 + (v + 0.5) * G.u; return { from: { x: X(G.s.L), y: G.y + 52 }, to: { x: X(G.s.L + 2), y: G.y + 52 }, text: 'Arrastra cada corchete', ty: G.y - 62 }; },
    peek: G => ({ y: G.y, u: G.u, x0: G.x0, want: want(G.r) }),
  });
  game.layoutFor = G => { G.u = (G.W - 28) / G.r.labels.length; G.x0 = 14; G.y = G.H * 0.44; G.fb = { x: 12, y: G.H - 92, w: G.W - 24, h: 58 }; };
  game.isOk = G => inside(G.s).join() === want(G.r).join();
  // El dedo lleva el corchete al hueco más cercano; los dos corchetes no se cruzan.
  game.move = (G, x) => {
    const v = Math.max(-0.5, Math.min(last(G.r) + 0.5, Math.round((x - G.x0) / G.u) - 0.5)), s = G.s, nv = G.grab === 'L' ? Math.min(v, s.R) : Math.max(v, s.L);
    if (nv !== s[G.grab] || !G.touched[G.cur]) { s[G.grab] = nv; G.touch(); }
  };
  return Object.assign(game, { inside, want, answer });
})();
;
//#archivo js/games/cajas-anidadas.js
// Cajas dentro de cajas (Álgebra 0, alg-0a; spec 2026-11-18-algebra-revision): un conjunto puede tener conjuntos como
// elementos. Arriba está la caja A (una membrana) y abajo una bandeja con números sueltos y bolsas: {2, 3} es una bolsa
// con dos fichas, ∅ es una bolsa vacía y {∅} es una bolsa que guarda una bolsa vacía. Se arrastran a A las piezas que
// pide la notación, y A cuenta sus elementos: una bolsa cuenta como uno solo, tenga lo que tenga adentro.
// params = { rounds: [{ name, target: [etiquetas], tray: [etiquetas] }] }   (etiquetas: '1', '{2, 3}', '∅', '{∅}')
// state = { rounds: [{ in: [índices de la bandeja] }] }
GAMES['cajas-anidadas'] = (() => {
  const kids = l => (l === '∅' ? [] : l.startsWith('{') ? l.slice(1, -1).split(', ') : null);   // null = ficha suelta
  const tex = l => (l === '∅' ? '\\varnothing' : l.startsWith('{') ? `\\{${kids(l).map(tex).join(', ')}\\}` : l);
  let same = (s, r) => s.in.map(i => r.tray[i]).sort().join('|') === [...r.target].sort().join('|');
  const sizeOf = l => { const k = kids(l); return k === null ? { w: 40, h: 30 } : { w: Math.max(44, 18 + k.length * 30), h: 38 }; };
  // Dibuja una pieza centrada en (x, y): ficha o bolsa con lo que tiene adentro.
  function piece(p, C, l, x, y, st, col) {
    const k = kids(l), { w, h } = sizeOf(l);
    if (k === null) return SK.chip(p, C, { x: x - w / 2, y: y - h / 2, w, h }, l, { state: st, col, size: 14, r: 9 });
    SK.membrane(p, C, x, y, w / 2, h / 2, st === 'bad' ? C.bad : st === 'ok' ? C.ok : col, { fill: st === 'idle' ? 14 : 40, w: 1.6 });
    k.forEach((c, j) => {
      const cx = x - (k.length - 1) * 15 + j * 30;
      if (c === '∅') SK.membrane(p, C, cx, y, 11, 8, col, { fill: 10, w: 1.2 });
      else SK.chip(p, C, { x: cx - 12, y: y - 10, w: 24, h: 20 }, c, { state: 'idle', size: 11, r: 7 });
    });
  }
  same = velo(same);
  const game = roundsGame({
    aspect: 1.4,
    init: () => ({ in: [] }),
    ok: same,
    answered: s => s.in.length > 0,
    solution: r => `${r.name} = {${r.target.join(', ')}}: ${r.target.length} elemento${r.target.length === 1 ? '' : 's'}`,
    prompt: r => `Arma $${r.name} = \\{${r.target.map(tex).join(', ')}\\}$`,
    foot: () => 'Arrastra a la membrana las piezas que pide la notación',
    layout(G) { const W = G.W, H = G.H; G.box = { x: W / 2, y: H * 0.36, rx: W / 2 - 22, ry: H * 0.13 }; G.fb = { x: 12, y: H - 84, w: W - 24, h: 52 }; G.trayY = H * 0.6; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, box } = G, A = SK.sets(C)[0], good = same(G.s, r);
      const s = G.locked && !good ? { in: r.target.map(t => r.tray.indexOf(t)) } : G.s;
      SK.membrane(p, C, box.x, box.y, box.rx, box.ry, A.line, { fill: 24 });
      SK.tag(p, C, r.name, box.x - box.rx + 2, box.y, A);
      // Lo que está adentro, en fila.
      G.spots = {};
      // Si lo de adentro no cabe en una fila, va en dos.
      const ws = s.in.map(i => sizeOf(r.tray[i]).w), tot = ws.reduce((a, b) => a + b + 10, -10), two = tot > 2 * box.rx - 40, half = two ? Math.ceil(s.in.length / 2) : s.in.length;
      const rowW = (j0, j1) => ws.slice(j0, j1).reduce((a, b) => a + b + 10, -10);
      let x = box.x - rowW(0, half) / 2;
      s.in.forEach((i, j) => { if (j === half) x = box.x - rowW(half) / 2; const cx = x + ws[j] / 2, cy = two ? box.y + (j < half ? -21 : 21) : box.y; x += ws[j] + 10; if (G.drag?.i === i) return; G.spots[i] = { x: cx, y: cy }; piece(p, C, r.tray[i], cx, cy, G.locked ? 'ok' : 'on', A.line); });
      // La bandeja: dos filas.
      const rest = r.tray.map((_, i) => i).filter(i => !s.in.includes(i)), rows = [rest.slice(0, Math.ceil(rest.length / 2)), rest.slice(Math.ceil(rest.length / 2))];
      rows.forEach((row, ri) => {
        const ws2 = row.map(i => sizeOf(r.tray[i]).w), t2 = ws2.reduce((a, b) => a + b + 12, -12); let xx = G.W / 2 - t2 / 2;
        row.forEach((i, j) => { const cx = xx + ws2[j] / 2; xx += ws2[j] + 12; if (G.drag?.i === i) return; G.spots[i] = { x: cx, y: G.trayY + ri * 46 }; piece(p, C, r.tray[i], cx, G.trayY + ri * 46, 'idle', A.line); });
      });
      if (G.drag) piece(p, C, r.tray[G.drag.i], G.drag.x, G.drag.y, 'on', C.brand);
      const els = s.in.map(i => tex(r.tray[i]));
      SK.formal(p, C, G.fb, `$${r.name} = ${els.length ? `\\{${els.join(', ')}\\}` : '\\varnothing'}\\qquad n(${r.name}) = ${els.length}$`, { kicker: 'Lo que hay adentro', col: G.locked ? C.ok : A.line });
    },
    press(G, x, y) {
      const hit = Object.entries(G.spots || {}).find(([i, q]) => { const { w, h } = sizeOf(G.r.tray[i]); return Math.abs(x - q.x) < w / 2 + 4 && Math.abs(y - q.y) < h / 2 + 4; });
      if (!hit) return false;
      G.drag = { i: +hit[0], x, y }; return true;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      if (!G.drag) return;
      const i = G.drag.i, b = G.box, inBox = ((x - b.x) / b.rx) ** 2 + ((y - b.y) / b.ry) ** 2 < 1.1, s = G.s, k = s.in.indexOf(i);
      if (inBox && k < 0) s.in.push(i); else if (!inBox && k >= 0) s.in.splice(k, 1);
      G.drag = null; G.touch();
    },
    demo(G) { const i = G.r.tray.findIndex((t, j) => !G.s.in.includes(j) && G.r.target.includes(t)), q = G.spots?.[i]; return q ? { from: q, to: { x: G.box.x, y: G.box.y }, text: 'Arrastra cada pieza a la membrana', ty: G.H - 104 } : null; },
    peek: G => ({ spots: G.spots, box: G.box }),
  });
  return Object.assign(game, { tex, kids });
})();
;
//#archivo js/games/gemelos.js
// Gemelos (Álgebra 0, alg-0a; spec 2026-11-18-algebra-revision): igualdad e inclusión de conjuntos. A y B son dos
// membranas con sus elementos, escritos en otro orden y a veces repetidos. Un hilo une cada elemento con su gemelo del
// otro lado. Cada ronda pide una relación (A = B, A ⊆ B o A ∩ B = ∅) y se logra sacando a la papelera lo que estorba,
// sin sacar nada de más. Los repetidos no estorban: un conjunto no cambia por escribir dos veces el mismo elemento.
// params = { rounds: [{ A: [..], B: [..], goal: '=' | 'sub' | 'disj' }] }   state = { rounds: [{ outA: [índices], outB: [índices] }] }
GAMES['gemelos'] = (() => {
  // Lo que hay que sacar de cada lado, lo mínimo.
  function need(r) {
    const inA = v => r.A.includes(v), inB = v => r.B.includes(v), idx = (L, f) => L.map((v, i) => (f(v) ? i : -1)).filter(i => i >= 0);
    if (r.goal === '=') return { A: idx(r.A, v => !inB(v)), B: idx(r.B, v => !inA(v)) };
    if (r.goal === 'sub') return { A: idx(r.A, v => !inB(v)), B: [] };
    return { A: [], B: idx(r.B, inA) };
  }
  const sorted = a => [...a].sort((x, y) => x - y).join();
  let ok = (s, r) => { const n = need(r); return sorted(s.outA) === n.A.join() && sorted(s.outB) === n.B.join(); };
  const GOAL = { '=': ['Haz que A = B', 'A = B'], sub: ['Haz que A ⊆ B', 'A ⊆ B'], disj: ['Haz que A y B sean disjuntos: saca solo de B', 'A ∩ B = ∅'] };
  const tset = xs => (xs.length ? `\\{${[...new Set(xs)].join(', ')}\\}` : '\\varnothing');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.45,
    init: () => ({ outA: [], outB: [] }),
    ok,
    answered: s => s.outA.length + s.outB.length > 0,
    solution: r => { const n = need(r); return `sacar ${[...n.A.map(i => r.A[i]), ...n.B.map(i => r.B[i])].join(', ')}`; },
    prompt: r => GOAL[r.goal][0],
    foot: () => 'Arrastra a la papelera lo que estorba; los hilos unen elementos iguales',
    layout(G) { const W = G.W, H = G.H; const cy = (112 + H - 162) / 2; G.cA = { x: W * 0.27, y: cy }; G.cB = { x: W * 0.73, y: cy }; G.rx = W * 0.2; G.ry = (H - 274) / 2; G.bin = { x: W / 2 - 50, y: H - 150, w: 100, h: 44 }; G.fb = { x: 12, y: H - 92, w: W - 24, h: 54 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, [SA, SB] = SK.sets(C), good = ok(G.s, r), n = need(r);
      const s = G.locked && !good ? { outA: n.A, outB: n.B } : G.s;
      const pos = (side, i) => { const L = r[side], c = side === 'A' ? G.cA : G.cB, gap = Math.min(36, (2 * G.ry - 30) / L.length); return { x: c.x, y: c.y - (L.length - 1) * gap / 2 + i * gap }; };
      G.pos = pos;
      SK.membrane(p, C, G.cA.x, G.cA.y, G.rx, G.ry, SA.line, { fill: 20 }); SK.membrane(p, C, G.cB.x, G.cB.y, G.rx, G.ry, SB.line, { fill: 20 });
      SK.tag(p, C, 'A', G.cA.x, G.cA.y - G.ry - 2, SA); SK.tag(p, C, 'B', G.cB.x, G.cB.y - G.ry - 2, SB);
      // Hilos entre gemelos que siguen adentro.
      r.A.forEach((v, i) => { if (s.outA.includes(i)) return; r.B.forEach((w, j) => { if (w !== v || s.outB.includes(j)) return; const a = pos('A', i), b = pos('B', j); p.noFill(); p.stroke(SK.al(p, C.brand, 170)); p.strokeWeight(1.6); p.bezier(a.x + 22, a.y, a.x + 70, a.y, b.x - 70, b.y, b.x - 22, b.y); }); });
      // La papelera.
      p.stroke(C.line); p.strokeWeight(1.2); p.fill(SK.al(p, C.card, 200)); p.rect(G.bin.x, G.bin.y, G.bin.w, G.bin.h, 10);
      TK.label(p, C, 'papelera', G.bin.x + G.bin.w / 2, G.bin.y - 9, C.mute, 10, 90);
      const gone = [...s.outA.map(i => ['A', i]), ...s.outB.map(i => ['B', i])];
      G.spots = [];
      ['A', 'B'].forEach(side => r[side].forEach((v, i) => {
        const out = (side === 'A' ? s.outA : s.outB).includes(i);
        if (out) return;
        const q = pos(side, i); G.spots.push({ side, i, x: q.x, y: q.y });
        if (G.drag?.side === side && G.drag.i === i) return;
        SK.chip(p, C, { x: q.x - 20, y: q.y - 14, w: 40, h: 28 }, v, { state: 'on', col: side === 'A' ? SA.line : SB.line, size: 14, r: 9 });
      }));
      gone.forEach(([side, i], k) => { const x = G.bin.x + 18 + (k % 4) * 22, y = G.bin.y + 14 + Math.floor(k / 4) * 18; G.spots.push({ side, i, x, y, out: true }); if (!(G.drag?.side === side && G.drag.i === i)) SK.chip(p, C, { x: x - 10, y: y - 9, w: 20, h: 18 }, r[side][i], { state: G.locked ? 'ok' : 'idle', size: 10, r: 6 }); });
      if (G.drag) SK.chip(p, C, { x: G.drag.x - 20, y: G.drag.y - 14, w: 40, h: 28 }, r[G.drag.side][G.drag.i], { state: 'on', col: C.brand, size: 14, r: 9 });
      const keep = side => r[side].filter((_, i) => !(side === 'A' ? s.outA : s.outB).includes(i));
      SK.formal(p, C, G.fb, `$A = ${tset(keep('A'))}\\quad B = ${tset(keep('B'))}$`, { raw: true, kicker: `Meta: ${GOAL[r.goal][1]}`, col: G.locked ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const q = (G.spots || []).find(q => Math.abs(x - q.x) < (q.out ? 12 : 22) && Math.abs(y - q.y) < (q.out ? 10 : 15));
      if (!q) return false;
      G.drag = { side: q.side, i: q.i, out: !!q.out, x, y }; return true;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const L = d.side === 'A' ? G.s.outA : G.s.outB, b = G.bin, inBin = x > b.x - 10 && x < b.x + b.w + 10 && y > b.y - 16 && y < b.y + b.h + 10;
      if (!d.out && inBin) { L.push(d.i); G.touch(); } else if (d.out && !inBin) { L.splice(L.indexOf(d.i), 1); G.touch(); }
    },
    demo(G) { const n = need(G.r), q = n.A.length ? G.pos?.('A', n.A[0]) : n.B.length ? G.pos?.('B', n.B[0]) : null; return q ? { from: q, to: { x: G.bin.x + G.bin.w / 2, y: G.bin.y + 20 }, text: 'Arrastra a la papelera lo que estorba', ty: 108 } : null; },
    peek: G => ({ spots: G.spots, bin: G.bin, need: need(G.r) }),
  });
  return Object.assign(game, { need });
})();
;
//#archivo js/games/escalera-inclusion.js
// Muñecas de conjuntos (Álgebra 0, alg-0b; spec 2026-11-18-algebra-revision): la inclusión como muñecas rusas. Abajo
// hay varios conjuntos sueltos; se arrastran al centro uno por uno y cada nuevo envuelve al anterior, pero solo entra si
// lo contiene (si no, rebota y dice qué le falta). Hay que armar la cadena más larga ⊆ ⊆ ⊆. El vacío cabe dentro de
// cualquiera: por eso una cadena larga empieza por él.
// params = { rounds: [{ sets: [[elementos]] }] }   state = { rounds: [{ tower: [índices, del más pequeño al más grande] }] }
GAMES['escalera-inclusion'] = (() => {
  const sub = (X, Y) => X.every(v => Y.includes(v)) && X.length < Y.length;
  const valid = (t, r) => t.every((k, j) => j === 0 || sub(r.sets[t[j - 1]], r.sets[k]));
  // Largo de la cadena más larga (los conjuntos son pocos: se prueba desde cada uno).
  function longest(r) {
    const memo = {}, from = i => (memo[i] ??= 1 + Math.max(0, ...r.sets.map((Y, j) => (sub(r.sets[i], Y) ? from(j) : 0))));
    return Math.max(...r.sets.map((_, i) => from(i)));
  }
  function chain(r) {   // una cadena más larga (para la solución)
    const L = longest(r), go = t => { if (t.length === L) return t; for (let j = 0; j < r.sets.length; j++) if (!t.includes(j) && (!t.length || sub(r.sets[t.at(-1)], r.sets[j]))) { const o = go([...t, j]); if (o) return o; } return null; };
    return go([]);
  }
  const txt = X => (X.length ? `{${X.join(', ')}}` : '∅');
  const tex = X => (X.length ? `\\{${X.join(', ')}\\}` : '\\varnothing');
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ tower: [] }),
    ok: (s, r) => valid(s.tower, r) && s.tower.length === longest(r),
    answered: s => s.tower.length > 0,
    solution: r => chain(r).map(i => txt(r.sets[i])).join(' ⊆ '),
    prompt: () => 'Arma la cadena más larga: cada uno debe contener al de adentro',
    foot: (r, s) => (s.tower.length ? 'Para sacar el último, arrástralo afuera' : 'Arrastra al centro el que va más adentro'),
    layout(G) { const W = G.W, H = G.H; G.c = { x: W / 2, y: H * 0.42 }; G.fb = { x: 12, y: H - 84, w: W - 24, h: 52 }; G.cardY = H * 0.6; },
    enter(G) { G.drag = null; G.msg = null; },
    draw(G) {
      const { p, C, r } = G, good = game.okOf(G.s, r), s = G.locked && !good ? { tower: chain(r) } : G.s, A = SK.sets(C)[0];
      // Las muñecas: cada conjunto de la torre envuelve al anterior.
      const n = s.tower.length;
      for (let j = n - 1; j >= 0; j--) {
        const k = j + 1, rx = 26 + k * (G.W * 0.38 - 26) / Math.max(n, 3), ry = rx * 0.6;
        SK.membrane(p, C, G.c.x, G.c.y, rx, ry, G.locked ? C.ok : A.line, { fill: 14, w: j === n - 1 ? 2 : 1.4 });
        TK.label(p, C, txt(r.sets[s.tower[j]]), G.c.x, G.c.y - ry + 8, A.ink, 11, rx * 1.6);
      }
      if (!n) { p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 4]); p.ellipse(G.c.x, G.c.y, 120, 66); p.drawingContext.setLineDash([]); TK.label(p, C, 'centro', G.c.x, G.c.y, C.mute, 11, 80); }
      // Las tarjetas sueltas.
      const rest = r.sets.map((_, i) => i).filter(i => !s.tower.includes(i)), w = Math.min(96, (G.W - 24) / Math.ceil(rest.length / 2) - 8);
      G.cards = {};
      rest.forEach((i, j) => {
        const row = j % 2, col = Math.floor(j / 2), cols = Math.ceil(rest.length / 2), x = G.W / 2 - (cols * (w + 8) - 8) / 2 + col * (w + 8), y = G.cardY + row * 40;
        G.cards[i] = { x, y, w, h: 32 };
        if (G.drag?.i !== i) SK.chip(p, C, G.cards[i], txt(r.sets[i]), { state: 'idle', size: 13, r: 10 });
      });
      if (G.drag) SK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 16, w, h: 32 }, txt(r.sets[G.drag.i]), { state: 'on', col: C.brand, size: 13, r: 10 });
      if (G.msg && G.t - G.msg.t < 2.4) TK.label(p, C, G.msg.text, G.W / 2, G.cardY - 22, C.bad, 12, G.W - 30);
      SK.formal(p, C, G.fb, `$${s.tower.length ? s.tower.map(i => tex(r.sets[i])).join(' \\subseteq ') : '\\text{(vacía)}'}$`, { kicker: `Cadena · ${s.tower.length} de ${r.sets.length}`, col: G.locked ? C.ok : A.line, size: 16 });
    },
    press(G, x, y) {
      const hit = Object.entries(G.cards || {}).find(([, b]) => hitBox(b, x, y));
      if (hit) { G.drag = { i: +hit[0], x, y, from: 'tray' }; return true; }
      const t = G.s.tower, top = t.at(-1);
      if (top != null && Math.hypot(x - G.c.x, y - G.c.y) < G.W * 0.42) { G.drag = { i: top, x, y, from: 'tower' }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const t = G.s.tower, inCenter = Math.abs(x - G.c.x) < G.W * 0.42 && Math.abs(y - G.c.y) < G.H * 0.2;
      if (d.from === 'tower') { if (!inCenter) { t.pop(); G.touch(); } return; }
      if (!inCenter) return;
      const X = G.r.sets[d.i], top = t.at(-1);
      if (top != null && !sub(G.r.sets[top], X)) { const miss = G.r.sets[top].filter(v => !X.includes(v)); G.msg = { t: G.t, text: miss.length ? `${txt(X)} no contiene a ${miss.join(', ')}` : `${txt(X)} no es más grande que ${txt(G.r.sets[top])}` }; return; }
      t.push(d.i); G.msg = null; G.touch();
    },
    demo(G) { const b = Object.values(G.cards || {})[0]; return b ? { from: { x: b.x + b.w / 2, y: b.y + 16 }, to: G.c, text: 'Arrastra al centro', ty: G.c.y + 70 } : null; },
    peek: G => ({ cards: G.cards, c: G.c, chain: chain(G.r) }),
  });
  game.okOf = (s, r) => valid(s.tower, r) && s.tower.length === longest(r);
  return Object.assign(game, { longest, chain, sub });
})();
;
//#archivo js/games/arbol-partes.js
// El árbol de las partes (Álgebra 0, alg-0b; spec 2026-11-18-algebra-revision): por qué un conjunto de n elementos
// tiene 2ⁿ subconjuntos. Cada elemento que se arrastra al árbol agrega un piso: cada rama se parte en dos, «sin» y «con»
// ese elemento, y las hojas (los subconjuntos) se duplican. Sacar el último elemento quita su piso. Hay que dejar el
// árbol con las hojas que pide la ronda; con ningún elemento queda una sola hoja: el vacío.
// params = { rounds: [{ target, pool: [etiquetas] }] }   state = { rounds: [{ n }] }   (n: elementos en el árbol)
GAMES['arbol-partes'] = (() => {
  const need = r => Math.round(Math.log2(r.target));
  const leaves = (pool, n) => { let L = [[]]; for (let k = 0; k < n; k++) L = L.flatMap(x => [x, [...x, pool[k]]]); return L; };
  const txt = X => (X.length ? `{${X.join(',')}}` : '∅');
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ n: 1 }),
    ok: (s, r) => 2 ** s.n === r.target,
    solution: r => `${need(r)} elemento${need(r) === 1 ? '' : 's'}: 2^${need(r)} = ${r.target} subconjuntos`,
    prompt: r => (r.target === 1 ? 'Haz el árbol de A = ∅: ¿cuántos subconjuntos tiene?' : `Haz crecer el árbol hasta tener ${r.target} subconjuntos`),
    foot: () => 'Arrastra un elemento al árbol para agregar un piso; sácalo para quitarlo',
    layout(G) { const W = G.W, H = G.H; G.top = 104; G.bot = H * 0.56; G.trayY = H - 124; G.fb = { x: 12, y: H - 84, w: W - 24, h: 52 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, good = !VELO.on && 2 ** G.s.n === r.target, n = G.locked && !good ? need(r) : G.s.n, A = SK.sets(C)[0];
      const levels = Math.max(n, 1), dy = (G.bot - G.top) / levels, xAt = (lev, k) => 16 + (k + 0.5) * (G.W - 32) / 2 ** lev;
      // Las ramas: a la izquierda «sin», a la derecha «con».
      for (let lev = 0; lev < n; lev++) for (let k = 0; k < 2 ** lev; k++) {
        const x = xAt(lev, k), y = G.top + lev * dy;
        p.strokeWeight(lev < 3 ? 2 : 1.2); p.stroke(C.line); p.line(x, y, xAt(lev + 1, 2 * k), y + dy); p.stroke(A.line); p.line(x, y, xAt(lev + 1, 2 * k + 1), y + dy);
      }
      for (let lev = 0; lev < n; lev++) TK.label(p, C, r.pool[lev], 12, G.top + (lev + 0.5) * dy, A.ink, 12, 20);
      // Las hojas.
      const L = leaves(r.pool, n), y = G.top + n * dy;
      L.forEach((X, k) => {
        const x = xAt(n, k);
        if (n <= 3) SK.chip(p, C, { x: x - 18 * (n > 2 ? 0.9 : 1.3), y: y + 4, w: 36 * (n > 2 ? 0.9 : 1.3), h: 22 }, txt(X), { state: G.locked ? 'ok' : 'on', size: 10, r: 7 });
        else { p.noStroke(); p.fill(G.locked ? C.ok : A.line); p.circle(x, y + 8, n > 4 ? 6 : 9); }
      });
      if (!n) SK.chip(p, C, { x: G.W / 2 - 22, y: G.top - 4, w: 44, h: 26 }, '∅', { state: 'on', size: 13 });
      else { p.noStroke(); p.fill(C.ink); p.circle(xAt(0, 0), G.top, 8); }
      // La bandeja de elementos que aún no están en el árbol.
      G.tok = {};
      r.pool.forEach((v, k) => { if (k < n) return; const x = G.W / 2 - (r.pool.length - n - 1) * 22 + (k - n) * 44; G.tok[k] = { x, y: G.trayY }; if (G.drag?.k !== k) SK.chip(p, C, { x: x - 18, y: G.trayY - 14, w: 36, h: 28 }, v, { state: 'idle', size: 14 }); });
      if (G.drag) SK.chip(p, C, { x: G.drag.x - 18, y: G.drag.y - 14, w: 36, h: 28 }, r.pool[G.drag.k], { state: 'on', col: C.brand, size: 14 });
      SK.formal(p, C, G.fb, `$n(A) = ${n}\\qquad n(P(A)) = 2^{${n}} = ${2 ** n}$`, { kicker: 'Subconjuntos de A', col: G.locked ? C.ok : A.line, size: 17 });
    },
    press(G, x, y) {
      const hit = Object.entries(G.tok || {}).find(([, q]) => Math.abs(x - q.x) < 22 && Math.abs(y - q.y) < 18);
      if (hit && +hit[0] === G.s.n) { G.drag = { k: +hit[0], x, y, from: 'tray' }; return true; }
      if (hit) { G.drag = { k: G.s.n, x, y, from: 'tray' }; return true; }
      if (G.s.n > 0 && y > G.top - 20 && y < G.bot + 30) { G.drag = { k: G.s.n - 1, x, y, from: 'tree' }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const onTree = y < G.bot + 30 && y > G.top - 30;
      if (d.from === 'tray' && onTree && G.s.n < G.r.pool.length) { G.s.n++; G.touch(); }
      else if (d.from === 'tree' && !onTree) { G.s.n--; G.touch(); }
    },
    demo(G) { const q = G.tok?.[G.s.n]; return q ? { from: q, to: { x: G.W / 2, y: (G.top + G.bot) / 2 }, text: 'Arrastra un elemento al árbol', ty: G.bot + 12 } : null; },
    peek: G => ({ tok: G.tok, top: G.top, bot: G.bot, need: need(G.r) }),
  });
  return Object.assign(game, { need, leaves });
})();
;
//#archivo js/games/goma-diferencia.js
// La goma (Álgebra 0, alg-0c; spec 2026-11-18-algebra-revision): diferencia, complemento y diferencia simétrica se
// hacen borrando. Arriba está el diagrama de A y B con sus elementos; abajo, el punto de partida de la operación
// (A para A − B, U para el complemento, A ∪ B para la diferencia simétrica). Se arrastran a la goma los elementos que
// hay que quitar, y la escritura formal muestra lo que queda. Lo borrado se puede devolver.
// params = { rounds: [{ op: 'A-B' | 'B-A' | 'Ac' | 'AdB', U, A, B }] }   state = { rounds: [{ gone: [etiquetas] }] }
GAMES['goma-diferencia'] = (() => {
  const uni = (X, Y) => [...X, ...Y.filter(v => !X.includes(v))];
  const start = r => (r.op === 'A-B' ? r.A : r.op === 'B-A' ? r.B : r.op === 'Ac' ? r.U : uni(r.A, r.B));
  const target = r => start(r).filter(v => (r.op === 'A-B' ? !r.B.includes(v) : r.op === 'B-A' ? !r.A.includes(v) : r.op === 'Ac' ? !r.A.includes(v) : !(r.A.includes(v) && r.B.includes(v))));
  const left = (s, r) => start(r).filter(v => !s.gone.includes(v));
  let ok = (s, r) => left(s, r).join() === target(r).join();
  const OP = { 'A-B': ['A - B', 'Parte de A y borra lo que también está en B'], 'B-A': ['B - A', 'Parte de B y borra lo que también está en A'], Ac: ['A^c', 'Parte de U y borra lo que está en A'], AdB: ['A \\,\\triangle\\, B', 'Parte de A ∪ B y borra lo que está en los dos'] };
  const tset = xs => (xs.length ? `\\{${xs.join(', ')}\\}` : '\\varnothing');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.45,
    init: () => ({ gone: [] }),
    ok,
    answered: s => s.gone.length > 0,
    solution: r => `${OP[r.op][0].replace(/\\,|\\triangle|\^c/g, m => (m === '^c' ? 'ᶜ' : m === '\\triangle' ? 'Δ' : ''))} = {${target(r).join(', ')}}`,
    prompt: r => OP[r.op][1],
    foot: () => 'Arrastra a la goma lo que hay que quitar',
    layout(G) {
      const W = G.W, H = G.H; G.box = { x: 12, y: 96, w: W - 24, h: H * 0.34 }; G.cs = SK.venn2(G.box, 0.55, 4);
      G.trayY = G.box.y + G.box.h + 30; G.eraser = { x: W - 86, y: G.trayY + 46, w: 74, h: 40 }; G.fb = { x: 12, y: H - 86, w: W - 24, h: 52 };
    },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, box, cs } = G, [SA, SB] = SK.sets(C), good = ok(G.s, r), s = G.locked && !good ? { gone: start(r).filter(v => !target(r).includes(v)) } : G.s;
      SK.panel(p, C, box, { u: true });
      SK.membrane(p, C, cs[0].x, cs[0].y, cs[0].r, cs[0].r, SA.line, { fill: 22 }); SK.membrane(p, C, cs[1].x, cs[1].y, cs[1].r, cs[1].r, SB.line, { fill: 22 });
      SK.tag(p, C, 'A', cs[0].x - cs[0].r * 0.7, cs[0].y - cs[0].r * 0.75, SA); SK.tag(p, C, 'B', cs[1].x + cs[1].r * 0.7, cs[1].y - cs[1].r * 0.75, SB);
      // Elementos en su zona del diagrama.
      const zone = v => (r.A.includes(v) ? (r.B.includes(v) ? 'AB' : 'A') : r.B.includes(v) ? 'B' : 'U'), cnt = {}, tot = {};
      r.U.forEach(v => { tot[zone(v)] = (tot[zone(v)] || 0) + 1; });
      r.U.forEach(v => {
        const z = zone(v), i = (cnt[z] = (cnt[z] || 0) + 1) - 1, n = tot[z];
        // Los de afuera de A y de B van en columnas junto al borde derecho del universo.
        const pos = z === 'U' ? { x: box.x + box.w - 16 - Math.floor(i / 4) * 20, y: box.y + 30 + (i % 4) * 22 }
          : { x: z === 'A' ? cs[0].x - cs[0].r * 0.45 : z === 'B' ? cs[1].x + cs[1].r * 0.45 : (cs[0].x + cs[1].x) / 2, y: cs[0].y + (i - (n - 1) / 2) * 22 };
        p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textSize(13); p.text(v, pos.x, pos.y);
      });
      // La bandeja con lo que queda y la goma con lo borrado.
      const rest = start(r).filter(v => !s.gone.includes(v)), w = 36;
      G.spots = [];
      rest.forEach((v, i) => { const x = 18 + (i % 6) * (w + 6), y = G.trayY + Math.floor(i / 6) * 36; G.spots.push({ v, x, y, out: false }); if (G.drag?.v !== v) SK.chip(p, C, { x, y, w, h: 28 }, v, { state: G.locked ? 'ok' : 'on', col: SA.line, size: 13, r: 9 }); });
      const e = G.eraser;
      p.stroke(C.coral); p.strokeWeight(1.6); p.fill(SK.al(p, C.coral, 40)); p.rect(e.x, e.y, e.w, e.h, 10);
      TK.label(p, C, 'goma', e.x + e.w / 2, e.y - 9, C.mute, 10, 60);
      s.gone.forEach((v, i) => { const x = e.x + 3 + (i % 4) * 17.5, y = e.y + 3 + Math.floor(i / 4) * 18; G.spots.push({ v, x, y, out: true }); if (G.drag?.v !== v) SK.chip(p, C, { x, y, w: 16, h: 16 }, v, { state: 'idle', size: 9, r: 5 }); });
      if (G.drag) SK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 14, w, h: 28 }, G.drag.v, { state: 'on', col: C.brand, size: 13, r: 9 });
      SK.formal(p, C, G.fb, `$${OP[r.op][0]} = ${tset(rest)}$`, { kicker: 'Lo que queda', col: G.locked ? C.ok : SA.line, size: 17 });
    },
    press(G, x, y) {
      const q = (G.spots || []).find(q => x > q.x - 4 && x < q.x + (q.out ? 18 : 40) && y > q.y - 4 && y < q.y + (q.out ? 18 : 30));
      if (!q) return false; G.drag = { v: q.v, out: q.out, x, y }; return true;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const e = G.eraser, inE = x > e.x - 14 && x < e.x + e.w + 14 && y > e.y - 18 && y < e.y + e.h + 14, g = G.s.gone;
      if (!d.out && inE) { g.push(d.v); G.touch(); } else if (d.out && !inE) { g.splice(g.indexOf(d.v), 1); G.touch(); }
    },
    demo(G) { const t = target(G.r), q = G.spots?.find(q => !q.out && !t.includes(q.v)); return q ? { from: { x: q.x + 18, y: q.y + 14 }, to: { x: G.eraser.x + 36, y: G.eraser.y + 20 }, text: 'Arrastra a la goma', ty: G.trayY - 14 } : null; },
    peek: G => ({ spots: G.spots, eraser: G.eraser, target: target(G.r) }),
  });
  return Object.assign(game, { target, start });
})();
;
//#archivo js/games/busca-b.js
// ¿Quién es B? (Álgebra 0, alg-0c; spec 2026-11-18-algebra-revision): las operaciones al revés. A está fijo; B empieza
// vacío. Se arrastran elementos del universo a B (si también están en A caen en la zona común) hasta que se cumplan las
// dos pistas de la ronda, por ejemplo A ∪ B = … y A ∩ B = …. Cada pista se pone verde cuando se cumple.
// params = { rounds: [{ U, A, conds: [['union' | 'inter' | 'BmA' | 'AmB', [..]], …] }] }   state = { rounds: [{ B: [..] }] }
GAMES['busca-b'] = (() => {
  const val = (k, A, B) => (k === 'union' ? [...A, ...B.filter(v => !A.includes(v))] : k === 'inter' ? A.filter(v => B.includes(v)) : k === 'BmA' ? B.filter(v => !A.includes(v)) : A.filter(v => !B.includes(v)));
  const eq = (X, Y) => X.length === Y.length && X.every(v => Y.includes(v));
  const holds = (B, r) => r.conds.map(([k, X]) => eq(val(k, r.A, B), X));
  let ok = (s, r) => holds(s.B, r).every(Boolean);
  // La B que pide la ronda (se prueban todos los subconjuntos de U: son pocos).
  const answer = r => { for (let m = 0; m < 2 ** r.U.length; m++) { const B = r.U.filter((_, i) => m & (1 << i)); if (holds(B, r).every(Boolean)) return B; } return null; };
  const NAME = { union: 'A \\cup B', inter: 'A \\cap B', BmA: 'B - A', AmB: 'A - B' };
  const tset = xs => (xs.length ? `\\{${xs.join(', ')}\\}` : '\\varnothing');
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.3,
    init: () => ({ B: [] }),
    ok,
    answered: s => s.B.length > 0,
    solution: r => `B = {${answer(r).join(', ')}}`,
    prompt: r => `$A = ${tset(r.A)}$. ¿Quién es $B$?`,
    foot: () => 'Arrastra elementos del universo a B (o sácalos) hasta cumplir las dos pistas',
    layout(G) {
      const W = G.W, H = G.H; G.box = { x: 12, y: 92, w: W - 24, h: H * 0.34 }; G.cs = SK.venn2(G.box, 0.5, 2);
      G.trayY = G.box.y + G.box.h + 14; G.cy = G.trayY + 50;
    },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, box, cs } = G, [SA, SB] = SK.sets(C), good = ok(G.s, r), B = G.locked && !good ? answer(r) : G.s.B;
      SK.panel(p, C, box, { u: true });
      SK.membrane(p, C, cs[0].x, cs[0].y, cs[0].r, cs[0].r, SA.line, { fill: 22 }); SK.membrane(p, C, cs[1].x, cs[1].y, cs[1].r, cs[1].r, SB.line, { fill: 22, dash: !B.length });
      SK.tag(p, C, 'A', cs[0].x - cs[0].r * 0.7, cs[0].y - cs[0].r * 0.75, SA); SK.tag(p, C, 'B', cs[1].x + cs[1].r * 0.7, cs[1].y - cs[1].r * 0.75, SB);
      // A solo (fijos), la zona común y B solo.
      G.spots = [];
      const col = (list, x, kind) => list.forEach((v, i) => { const y = cs[0].y + (i - (list.length - 1) / 2) * 24; if (kind !== 'A') G.spots.push({ v, x: x - 15, y: y - 11, w: 30, h: 22 }); if (G.drag?.v === v) return; SK.chip(p, C, { x: x - 15, y: y - 11, w: 30, h: 22 }, v, { state: kind === 'A' ? 'idle' : G.locked ? 'ok' : 'on', col: kind === 'A' ? SA.line : SB.line, size: 12, r: 7 }); });
      col(r.A.filter(v => !B.includes(v)), cs[0].x - cs[0].r * 0.5, 'A');
      col(r.A.filter(v => B.includes(v)), (cs[0].x + cs[1].x) / 2, 'AB');
      col(B.filter(v => !r.A.includes(v)), cs[1].x + cs[1].r * 0.5, 'B');
      // El universo: lo que no está en B.
      const rest = r.U.filter(v => !B.includes(v)), w = Math.min(34, (G.W - 24) / Math.max(rest.length, 1) - 4);
      TK.label(p, C, 'universo', 40, G.trayY - 4, C.mute, 10, 70);
      rest.forEach((v, i) => { const x = 14 + i * (w + 4); G.spots.push({ v, x, y: G.trayY + 4, w, h: 28, tray: true }); if (G.drag?.v !== v) SK.chip(p, C, { x, y: G.trayY + 4, w, h: 28 }, v, { state: 'idle', size: 13, r: 9 }); });
      if (G.drag) SK.chip(p, C, { x: G.drag.x - 16, y: G.drag.y - 13, w: 32, h: 26 }, G.drag.v, { state: 'on', col: C.brand, size: 13, r: 9 });
      // Las dos pistas, cada una con su valor actual.
      const h = holds(B, r);
      r.conds.forEach(([k, X], j) => {
        const b = { x: 12, y: G.cy + j * 50, w: G.W - 24, h: 44 };
        SK.formal(p, C, b, `$${NAME[k]} = ${tset(X)}$`, { raw: true, kicker: `ahora: ${tset(val(k, r.A, B)).replace(/\\\{|\\\}/g, m => (m === '\\{' ? '{' : '}')).replace('\\varnothing', '∅')}`, col: h[j] && !VELO.on ? C.ok : SB.line, size: 15 });
      });
    },
    press(G, x, y) { const q = (G.spots || []).find(q => hitBox(q, x, y)); if (!q) return false; G.drag = { v: q.v, tray: !!q.tray, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const c = G.cs[1], inB = Math.hypot(x - c.x, y - c.y) < c.r + 10, B = G.s.B;
      if (d.tray && inB && !B.includes(d.v)) { B.push(d.v); G.touch(); } else if (!d.tray && !inB) { B.splice(B.indexOf(d.v), 1); G.touch(); }
    },
    demo(G) { const want = answer(G.r) || [], q = G.spots?.find(q => q.tray && want.includes(q.v)); return q ? { from: { x: q.x + q.w / 2, y: q.y + 14 }, to: { x: G.cs[1].x + G.cs[1].r * 0.4, y: G.cs[1].y }, text: 'Arrastra a B', ty: G.box.y + 18 } : null; },
    peek: G => ({ spots: G.spots, cs: G.cs, answer: answer(G.r) }),
  });
  return Object.assign(game, { answer, holds });
})();
;
//#archivo js/games/pares-cero.js
// Pares cero (Álgebra, alg-11; spec 2026-11-18-algebra-revision): sumar y restar enteros con fichas. Cada ficha + vale 1
// y cada ficha − vale −1; una + sobre una − se anulan (un par cero). Para restar se QUITAN fichas; si no hay de las que
// hay que quitar, se agregan pares cero (no cambian el valor) y luego se quitan. Así se ve por qué 3 − (−4) = 7.
// params = { rounds: [{ op: '+' | '-', a, b }] }   state = { rounds: [{ P, N, rem }] }   (fichas + y − en la mesa; quitadas)
GAMES['pares-cero'] = (() => {
  const start = r => (r.op === '+' ? { P: Math.max(r.a, 0) + Math.max(r.b, 0), N: Math.max(-r.a, 0) + Math.max(-r.b, 0), rem: 0 } : { P: Math.max(r.a, 0), N: Math.max(-r.a, 0), rem: 0 });
  const res = r => (r.op === '+' ? r.a + r.b : r.a - r.b);
  let ok = (s, r) => Math.min(s.P, s.N) === 0 && (r.op === '+' || s.rem === Math.abs(r.b)) && s.P - s.N === res(r);
  // Una manera de llegar (para la solución y las pruebas).
  function answer(r) {
    const s = start(r);
    if (r.op === '-') { const need = Math.abs(r.b), have = r.b > 0 ? s.P : s.N; if (have < need) { s.P += need - have; s.N += need - have; } if (r.b > 0) s.P -= need; else s.N -= need; s.rem = need; }
    const m = Math.min(s.P, s.N); s.P -= m; s.N -= m; return s;
  }
  const expr = r => `${RK.num(r.a)} ${r.op} ${RK.par(r.b)}`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: start,
    ok,
    solution: r => `${expr(r).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/g, '$1/$2')} = ${res(r)}`,
    prompt: r => `Calcula $${expr(r)}$ con fichas`,
    foot: r => (r.op === '-' ? 'Restar es quitar. Si no hay qué quitar, agrega pares cero' : 'Arrastra una ficha sobre una de signo contrario: se anulan'),
    layout(G) {
      const W = G.W, H = G.H; G.mat = { x: 12, y: 96, w: W - 24, h: H * 0.42 };
      G.pair = { x: 16, y: G.mat.y + G.mat.h + 14, w: 70, h: 40 }; G.bin = { x: W - 96, y: G.pair.y, w: 80, h: 40 }; G.fb = { x: 12, y: H - 86, w: W - 24, h: 52 };
    },
    enter(G) { G.drag = null; G.msg = null; },
    draw(G) {
      const { p, C, r, mat } = G, good = ok(G.s, r), s = G.locked && !good ? answer(r) : G.s;
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 200)); p.rect(mat.x, mat.y, mat.w, mat.h, 14);
      // Fichas: arriba las +, abajo las −.
      const t = 24, gap = 5, per = Math.floor((mat.w - 16) / (t + gap));
      G.tiles = [];
      const row = (n, sign, y0) => { for (let i = 0; i < n; i++) { const x = mat.x + 10 + (i % per) * (t + gap), y = y0 + Math.floor(i / per) * (t + gap); G.tiles.push({ sign, x, y }); } };
      row(s.P, 1, mat.y + 12); row(s.N, -1, mat.y + mat.h / 2 + 6);
      G.tiles.forEach((q, i) => { if (G.drag?.i === i) return; game.tile(p, C, q.x, q.y, t, q.sign); });
      // Par cero para agregar y papelera para quitar (solo al restar).
      p.stroke(C.line); p.strokeWeight(1); p.fill(C.card); p.rect(G.pair.x, G.pair.y, G.pair.w, G.pair.h, 10);
      game.tile(p, C, G.pair.x + 8, G.pair.y + 8, t, 1); game.tile(p, C, G.pair.x + 38, G.pair.y + 8, t, -1);
      TK.label(p, C, 'par cero', G.pair.x + G.pair.w / 2, G.pair.y + G.pair.h + 10, C.mute, 10, 80);
      if (r.op === '-') { p.stroke(C.coral); p.strokeWeight(1.4); p.fill(RK.al(p, C.coral, 30)); p.rect(G.bin.x, G.bin.y, G.bin.w, G.bin.h, 10); TK.label(p, C, `quitar · ${s.rem} de ${Math.abs(r.b)}`, G.bin.x + G.bin.w / 2, G.bin.y + G.bin.h / 2, C.ink, 11, 76); }
      if (G.drag) game.tile(p, C, G.drag.x - t / 2, G.drag.y - t / 2, t, G.drag.sign, true);
      if (G.msg && G.t - G.msg.t < 2.4) TK.label(p, C, G.msg.text, G.W / 2, G.pair.y + G.pair.h + 26, C.bad, 11, G.W - 30);
      RK.strip(p, C, G.fb, `$${expr(r)}\\quad\\to\\quad ${s.P} - ${s.N} = ${s.P - s.N}$`, { kicker: 'En la mesa', col: G.locked ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) {
      const i = (G.tiles || []).findIndex(q => x > q.x - 3 && x < q.x + 27 && y > q.y - 3 && y < q.y + 27);
      if (i >= 0) { G.drag = { i, sign: G.tiles[i].sign, x, y }; return true; }
      if (hitBox(G.pair, x, y)) { G.drag = { i: -1, sign: 0, x, y }; return true; }
      return false;
    },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const s = G.s, r = G.r, inMat = hitBox(G.mat, x, y), say = text => { G.msg = { t: G.t, text }; };
      if (d.i === -1) { if (inMat) { s.P++; s.N++; G.touch(); } return; }
      if (r.op === '-' && hitBox(G.bin, x, y)) {
        if (Math.sign(r.b) !== d.sign) return say(`Hay que quitar fichas ${r.b > 0 ? '+' : '−'}`);
        if (s.rem >= Math.abs(r.b)) return say('Ya quitaste todas las que resta la cuenta');
        if (d.sign > 0) s.P--; else s.N--; s.rem++; G.touch(); return;
      }
      const other = G.tiles.find((q, k) => k !== d.i && q.sign === -d.sign && x > q.x - 6 && x < q.x + 30 && y > q.y - 6 && y < q.y + 30);
      if (other) { s.P--; s.N--; G.touch(); }
    },
    demo(G) { const a = G.tiles?.find(q => q.sign > 0), b = G.tiles?.find(q => q.sign < 0); return a && b ? { from: { x: a.x + 12, y: a.y + 12 }, to: { x: b.x + 12, y: b.y + 12 }, text: 'Una + sobre una −: se anulan', ty: G.mat.y + G.mat.h - 14 } : { from: { x: G.pair.x + 35, y: G.pair.y + 20 }, to: { x: G.mat.x + G.mat.w / 2, y: G.mat.y + 40 }, text: 'Agrega un par cero', ty: G.mat.y + G.mat.h - 14 }; },
    peek: G => ({ tiles: G.tiles, mat: G.mat, pair: G.pair, bin: G.bin }),
  });
  game.tile = (p, C, x, y, t, sign, lift) => {
    const col = sign > 0 ? C.sky : C.coral;
    p.stroke(col); p.strokeWeight(lift ? 2.4 : 1.6); p.fill(RK.al(p, col, lift ? 120 : 70)); p.rect(x, y, t, t, 6);
    p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(15); p.text(sign > 0 ? '+' : '−', x + t / 2, y + t / 2 + 1);
  };
  return Object.assign(game, { answer, res, start });
})();
;
//#archivo js/games/flecha-resta.js
// La flecha del cambio (Álgebra, alg-11; spec 2026-11-18-algebra-revision): restar mide un cambio. Se arrastran la cola
// de una flecha al valor de antes y la punta al valor de después; la flecha dice cuánto cambió, con su signo:
// después − antes. Si va a la izquierda el cambio es negativo, aunque los dos números sean positivos.
// params = { min, max, rounds: [{ text, from, to }] }   state = { rounds: [{ t, h }] }   (cola y punta, enteros)
GAMES['flecha-resta'] = (() => {
  let ok = (s, r) => s.t === r.from && s.h === r.to;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 0.95,
    init: () => ({ t: 0, h: 1 }),
    ok,
    solution: r => `${r.to} − (${r.from}) = ${r.to - r.from}`,
    prompt: r => r.text,
    foot: () => 'La cola va en el valor de antes y la punta en el de después',
    layout(G) { G.L = { x0: 22, x1: G.W - 22, y: G.H * 0.5, min: G.params.min ?? -9, max: G.params.max ?? 9 }; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r, L } = G, good = ok(G.s, r), s = G.locked && !good ? { t: r.from, h: r.to } : G.s;
      const X = drawNumLine(p, C, L, { step: 1, every: 3 }), d = s.h - s.t, col = d > 0 ? C.mint : d < 0 ? C.coral : C.mute;
      G.X = X;
      if (d) RK.arrow(p, X(s.t), X(s.h), L.y - 34, col, 5);
      TK.label(p, C, `${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d)}`, (X(s.t) + X(s.h)) / 2, L.y - 54, col, 15, 60);
      p.stroke(col); p.strokeWeight(1.4); p.drawingContext.setLineDash([3, 4]); p.line(X(s.t), L.y - 34, X(s.t), L.y); p.line(X(s.h), L.y - 34, X(s.h), L.y); p.drawingContext.setLineDash([]);
      p.noFill(); p.stroke(C.ink); p.strokeWeight(3); p.circle(X(s.t), L.y + 40, 20);
      RK.knob(p, C, X(s.h), L.y + 40, col);
      TK.label(p, C, 'antes', X(s.t), L.y + 62, C.mute, 10, 60); TK.label(p, C, 'después', X(s.h), L.y + 62, C.mute, 10, 60);
      RK.strip(p, C, G.fb, `$${RK.num(s.h)} - ${RK.par(s.t)} = ${RK.num(d)}$`, { kicker: 'Cambio = después − antes', col: G.locked ? C.ok : col, size: 18 });
    },
    press(G, x, y) {
      if (Math.abs(y - (G.L.y + 40)) > 34) return false;
      G.grab = Math.abs(x - G.X(G.s.h)) <= Math.abs(x - G.X(G.s.t)) ? 'h' : 't'; game.move(G, x); return true;
    },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: G.X(G.s.h), y: G.L.y + 40 }, to: { x: G.X(G.s.h + 4), y: G.L.y + 40 }, text: 'Arrastra la cola y la punta', ty: G.L.y + 86 }),
    peek: G => ({ L: G.L }),
  });
  game.move = (G, x) => {
    const L = G.L, v = Math.max(L.min, Math.min(L.max, Math.round(L.min + (x - L.x0) / (L.x1 - L.x0) * (L.max - L.min))));
    if (v !== G.s[G.grab] || !G.touched[G.cur]) { G.s[G.grab] = v; G.touch(); }
  };
  return game;
})();
;
//#archivo js/games/agrupa-fraccion.js
// Agrupa la barra (Álgebra, alg-11b; spec 2026-11-18-algebra-revision): simplificar es agrupar partes. Una barra partida
// en `den` partes iguales con `num` pintadas. Se arrastra la manija para juntar las partes de a k: si k no reparte
// justo la barra o corta un pedazo pintado, el grupo sale en rojo. La fracción más simple sale con el grupo más grande
// que sirve (el máximo común divisor).
// params = { rounds: [{ num, den }] }   state = { rounds: [{ k }] }
GAMES['agrupa-fraccion'] = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const fits = (k, r) => r.den % k === 0 && r.num % k === 0;
  const game = roundsGame({
    aspect: 0.95,
    init: () => ({ k: 1 }),
    ok: (s, r) => s.k === gcd(r.num, r.den),
    solution: r => { const g = gcd(r.num, r.den); return `de a ${g}: ${r.num}/${r.den} = ${r.num / g}/${r.den / g}`; },
    prompt: r => `Simplifica $\\tfrac{${r.num}}{${r.den}}$ agrupando partes`,
    foot: (r, s) => (fits(s.k, r) ? 'Busca el grupo más grande que sirva' : `De a ${s.k} no sirve: algún grupo queda cortado`),
    layout(G) { G.bar = { x: 16, y: G.H * 0.36, w: G.W - 32, h: 54 }; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r, bar } = G, g = gcd(r.num, r.den), k = G.locked && G.s.k !== g ? g : G.s.k, u = bar.w / r.den, good = fits(k, r);
      for (let i = 0; i < r.den; i++) {
        const on = i < r.num;
        p.stroke(C.line); p.strokeWeight(1); p.fill(on ? C.sky : C.card); p.rect(bar.x + i * u, bar.y, u, bar.h);
      }
      // Los grupos de a k, con su borde grueso.
      for (let j = 0; j * k < r.den; j++) {
        const x = bar.x + j * k * u, w = Math.min(k, r.den - j * k) * u, cut = (j * k < r.num && (j + 1) * k > r.num) || w < k * u - 0.5;
        p.noFill(); p.stroke(G.locked ? C.ok : cut ? C.bad : C.ink); p.strokeWeight(3); p.rect(x + 1.5, bar.y - 6, w - 3, bar.h + 12, 6);
      }
      const hx = bar.x + k * u;
      RK.knob(p, C, hx, bar.y + bar.h + 30, good ? C.brand : C.bad);
      TK.label(p, C, `de a ${k}`, hx, bar.y + bar.h + 54, C.mute, 11, 60);
      G.hx = hx;
      const tex = good ? `$\\tfrac{${r.num}}{${r.den}} = \\tfrac{${r.num / k}}{${r.den / k}}$` : `$\\text{de a } ${k}\\text{: no se puede}$`;
      RK.strip(p, C, G.fb, tex, { kicker: good ? `Grupos de ${k} partes` : 'Algún grupo queda cortado', col: G.locked ? C.ok : good ? C.mint : C.bad, size: 20 });
    },
    press(G, x, y) { if (Math.abs(y - (G.bar.y + G.bar.h + 30)) > 30 && !(y > G.bar.y && y < G.bar.y + G.bar.h)) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.hx, y: G.bar.y + G.bar.h + 30 }, to: { x: G.hx + 2 * G.bar.w / G.r.den, y: G.bar.y + G.bar.h + 30 }, text: 'Arrastra para agrupar', ty: G.bar.y - 26 }),
    peek: G => ({ bar: G.bar }),
  });
  game.move = (G, x) => { const r = G.r, k = Math.max(1, Math.min(r.den, Math.round((x - G.bar.x) / (G.bar.w / r.den)))); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { gcd });
})();
;
//#archivo js/games/espiral-teodoro.js
// La espiral de raíces (Álgebra, alg-11c; spec 2026-11-18-algebra-revision): la espiral de Teodoro. Cada triángulo
// rectángulo nuevo tiene un cateto de 1 y como otro cateto la hipotenusa anterior, así que sus hipotenusas miden √2, √3,
// √4, √5… Se arrastra la punta alrededor para agregar o quitar triángulos hasta la raíz pedida; el compás lleva esa
// hipotenusa a la recta, entre dos enteros, porque casi ninguna es entera.
// params = { rounds: [{ n }] }   state = { rounds: [{ k }] }   (k triángulos: la última hipotenusa mide √(k + 1))
GAMES['espiral-teodoro'] = (() => {
  const MAXK = 12;
  // Puntas de la espiral: la j-ésima está a distancia √(j + 1) del centro.
  const tips = () => { const o = [[1, 0]]; for (let j = 1; j <= MAXK; j++) { const [x, y] = o[j - 1], d = Math.hypot(x, y); o.push([x - y / d, y + x / d]); } return o; };
  const T = tips(), ang = T.map(([x, y]) => { let a = Math.atan2(y, x); return a < 0 ? a + 2 * Math.PI : a; });
  const game = roundsGame({
    aspect: 1.45,
    init: () => ({ k: 1 }),
    ok: (s, r) => s.k + 1 === r.n,
    solution: r => `${r.n - 1} triángulos: √${r.n} ≈ ${Math.sqrt(r.n).toFixed(3)}`,
    prompt: r => `Arma la espiral hasta la hipotenusa $\\sqrt{${r.n}}$`,
    foot: () => 'Arrastra la punta alrededor del centro: cada triángulo suma uno bajo la raíz',
    layout(G) { G.u = Math.min((G.W - 40) / 7.6, (G.H * 0.5) / 7.2); G.o = { x: G.W / 2, y: 96 + G.u * 3.7 }; G.L = { x0: 26, x1: G.W - 26, y: G.H - 108, min: 0, max: 4 }; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r, u, o } = G, k = G.locked && G.s.k + 1 !== r.n ? r.n - 1 : G.s.k, P = j => [o.x + T[j][0] * u, o.y - T[j][1] * u];
      for (let j = 1; j <= k; j++) {
        const [ax, ay] = P(j - 1), [bx, by] = P(j), last = j === k;
        p.fill(RK.al(p, j % 2 ? C.sky : C.mint, last ? 80 : 36)); p.stroke(C.line); p.strokeWeight(1); p.triangle(o.x, o.y, ax, ay, bx, by);
        p.stroke(C.ink); p.strokeWeight(2); p.line(ax, ay, bx, by);
      }
      const [hx, hy] = P(k);
      p.stroke(C.brand); p.strokeWeight(3.5); p.line(o.x, o.y, hx, hy);
      TK.label(p, C, `√${k + 1}`, (o.x + hx) / 2 + 10, (o.y + hy) / 2 - 10, C.brand, 14, 50);
      RK.knob(p, C, hx, hy, C.brand); G.tip = { x: hx, y: hy };
      // El compás lleva la hipotenusa a la recta.
      const X = drawNumLine(p, C, G.L, { step: 1 }), v = Math.sqrt(k + 1);
      p.noFill(); p.stroke(RK.al(p, C.brand, 150)); p.strokeWeight(1.4); p.drawingContext.setLineDash([4, 4]); p.line(X(0), G.L.y - 22, X(v), G.L.y - 22); p.drawingContext.setLineDash([]);
      drawDot(p, C, X(v), G.L.y, 12, C.brand);
      RK.strip(p, C, G.fb, `$\\sqrt{${k + 1}} \\approx ${v.toFixed(3)}$`, { col: G.locked ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.hypot(x - G.tip.x, y - G.tip.y) > 34 && Math.hypot(x - G.o.x, y - G.o.y) > G.u * 3.8) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => { const [x, y] = T[Math.min(MAXK, G.s.k + 2)]; return { from: G.tip, to: { x: G.o.x + x * G.u, y: G.o.y - y * G.u }, text: 'Gira la punta', ty: 104 }; },
    peek: G => ({ o: G.o, u: G.u, tips: T }),
  });
  // El ángulo del dedo elige la punta más cercana.
  game.move = (G, x, y) => {
    let a = Math.atan2(G.o.y - y, x - G.o.x); if (a < 0) a += 2 * Math.PI;
    let best = 1; for (let j = 1; j <= MAXK; j++) if (Math.abs(ang[j] - a) < Math.abs(ang[best] - a)) best = j;
    if (best !== G.s.k || !G.touched[G.cur]) { G.s.k = best; G.touch(); }
  };
  return Object.assign(game, { tips: T, ang });
})();
;
//#archivo js/games/agrupa-amigos.js
// Números amigos (Álgebra, alg-12b; spec 2026-11-18-algebra-revision): la conmutativa y la asociativa dejan sumar en el
// orden y con los paréntesis que se quiera. Cuatro números sueltos y dos platos: se arrastran de a dos a cada plato y
// cada plato muestra su suma. Hay que formar parejas que den cifras redondas (centenas), para que la cuenta salga fácil.
// params = { rounds: [{ nums: [4 números], unit }] }   state = { rounds: [{ plates: [[i, j], [k, l]] }] }
GAMES['agrupa-amigos'] = (() => {
  const sum = (r, P) => P.reduce((a, i) => a + r.nums[i], 0);
  let ok = (s, r) => s.plates.every(P => P.length === 2 && sum(r, P) % r.unit === 0);
  // Las parejas buenas (para la solución y las pruebas).
  function answer(r) { const n = r.nums; for (let j = 1; j < 4; j++) { const a = [0, j], b = [1, 2, 3].filter(k => k !== j); if ((n[0] + n[j]) % r.unit === 0 && (n[b[0]] + n[b[1]]) % r.unit === 0) return { plates: [a, b] }; } return null; }
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ plates: [[], []] }),
    ok,
    answered: s => s.plates.some(P => P.length),
    solution: r => { const a = answer(r); return a.plates.map(P => `(${P.map(i => r.nums[i]).join(' + ')})`).join(' + ') + ` = ${r.nums.reduce((x, y) => x + y, 0)}`; },
    prompt: r => `Suma $${r.nums.join(' + ')}$ en parejas redondas`,
    foot: () => 'El orden y los paréntesis no cambian una suma: arrastra de a dos a cada plato',
    layout(G) { const W = G.W, H = G.H; G.trayY = 104; G.pl = [0, 1].map(k => ({ x: 14 + k * (W - 28) / 2 + 4, y: H * 0.42, w: (W - 28) / 2 - 8, h: 92 })); G.fb = { x: 12, y: H - 84, w: W - 24, h: 52 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, good = ok(G.s, r), s = G.locked && !good ? answer(r) : G.s, w = 58, h = 36;
      G.spots = [];
      const free = r.nums.map((_, i) => i).filter(i => !s.plates.some(P => P.includes(i)));
      free.forEach((i, j) => { const x = G.W / 2 - (free.length * (w + 8) - 8) / 2 + j * (w + 8); G.spots.push({ i, x, y: G.trayY, w, h }); });
      s.plates.forEach((P, k) => {
        const b = G.pl[k], full = P.length === 2, round = !VELO.on && full && sum(r, P) % r.unit === 0;
        p.stroke(G.locked ? C.ok : round ? C.ok : C.line); p.strokeWeight(round ? 2 : 1.2); p.fill(RK.al(p, C.card, 220)); p.rect(b.x, b.y, b.w, b.h, 14);
        P.forEach((i, j) => G.spots.push({ i, x: b.x + 8 + j * (b.w - 16 - w) , y: b.y + 10, w, h }));
        TK.label(p, C, P.length ? `= ${sum(r, P)}` : 'plato', b.x + b.w / 2, b.y + b.h - 18, round ? C.ok : C.mute, 15, b.w - 10);
      });
      G.spots.forEach(q => { if (G.drag?.i !== q.i) RK.chip(p, C, q, r.nums[q.i], { on: s.plates.some(P => P.includes(q.i)), col: C.mint, size: 16 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - h / 2, w, h }, r.nums[G.drag.i], { on: true, size: 16 });
      const tex = s.plates.map(P => (P.length ? `(${P.map(i => r.nums[i]).join(' + ')})` : '\\square')).join(' + ');
      RK.strip(p, C, G.fb, `$${tex}${ok(s, r) ? ` = ${r.nums.reduce((x, y) => x + y, 0)}` : ''}$`, { kicker: 'Reagrupada', col: G.locked ? C.ok : C.mint, size: 17 });
    },
    press(G, x, y) { const q = (G.spots || []).find(q => hitBox(q, x, y)); if (!q) return false; G.drag = { i: q.i, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const s = G.s, k = G.pl.findIndex(b => hitBox({ x: b.x - 6, y: b.y - 10, w: b.w + 12, h: b.h + 20 }, x, y));
      s.plates.forEach(P => { const j = P.indexOf(d.i); if (j >= 0) P.splice(j, 1); });
      if (k >= 0 && s.plates[k].length < 2) s.plates[k].push(d.i);
      G.touch();
    },
    demo(G) { const q = G.spots?.[0]; return q ? { from: { x: q.x + q.w / 2, y: q.y + q.h / 2 }, to: { x: G.pl[0].x + G.pl[0].w / 2, y: G.pl[0].y + 30 }, text: 'Arrastra a un plato', ty: G.pl[0].y + G.pl[0].h + 18 } : null; },
    peek: G => ({ spots: G.spots, pl: G.pl }),
  });
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/deshaz-camino.js
// Deshaz el camino (Álgebra, alg-12b; spec 2026-11-18-algebra-revision): los inversos. Un número pasa por dos puertas
// (sumar, multiplicar) y sale cambiado. Para volver al número de partida se ponen en las puertas de regreso las tarjetas
// que deshacen cada paso: el opuesto deshace una suma y el recíproco deshace un producto, y se deshace en orden
// contrario: lo último que se hizo es lo primero que se deshace. El valor se ve en cada tramo.
// params = { rounds: [{ x, ops: [[op, v], [op, v]], cards: [[op, v], …] }] }   (op '+' o '×'; v número)
// state = { rounds: [{ slots: [índice de tarjeta | null, …] }] }
GAMES['deshaz-camino'] = (() => {
  const apply = (x, [op, v]) => (op === '+' ? x + v : x * v);
  const inv = ([op, v]) => (op === '+' ? ['+', -v] : ['×', 1 / v]);
  const same = (a, b) => a[0] === b[0] && Math.abs(a[1] - b[1]) < 1e-9;
  let ok = (s, r) => s.slots.every((c, i) => c != null && same(r.cards[c], inv(r.ops[r.ops.length - 1 - i])));
  const lab = ([op, v]) => (op === '+' ? `+\\,${RK.par(v)}` : `\\times\\,${RK.par(v)}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: r => ({ slots: r.ops.map(() => null) }),
    ok,
    answered: s => s.slots.some(c => c != null),
    solution: r => `deshacer con ${[...r.ops].reverse().map(o => { const [op, v] = inv(o); return op === '+' ? `+ (${v})` : `× ${RK.num(v).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2')}`; }).join(', luego ')}`,
    prompt: r => `Regresa al ${r.x} deshaciendo los pasos`,
    foot: () => 'Arrastra a las puertas de regreso las tarjetas que deshacen cada paso',
    layout(G) {
      const W = G.W, H = G.H, n = 2, gw = (W - 40) / 5;
      G.go = { y: 112 }; G.back = { y: H * 0.42 };
      G.gx = i => 20 + gw * (0.5 + 2 * i + 1) - gw / 2; G.gw = gw; G.cardY = H * 0.6; G.fb = { x: 12, y: H - 84, w: W - 24, h: 52 };
      G.slot = i => ({ x: 20 + gw * (2 * i + 1), y: G.back.y - 18, w: gw, h: 36 });
    },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, good = ok(G.s, r), s = G.locked && !good ? { slots: [...r.ops].reverse().map(o => r.cards.findIndex(c => same(c, inv(o)))) } : G.s, gw = G.gw;
      // Ida: x → puerta 1 → puerta 2 → y.
      const vals = [r.x]; r.ops.forEach(o => vals.push(apply(vals.at(-1), o)));
      const box = (i, y, v, col) => RK.chip(p, C, { x: 20 + gw * 2 * i, y: y - 16, w: gw, h: 32 }, `$${RK.num(v)}$`, { on: true, col, size: 15 });
      TK.label(p, C, 'ida', 30, G.go.y - 26, C.mute, 10, 40);
      vals.forEach((v, i) => box(i, G.go.y, v, C.sky));
      r.ops.forEach((o, i) => { const x = 20 + gw * (2 * i + 1); RK.arrow(p, x + 4, x + gw - 6, G.go.y, C.line, 2); TK.label(p, C, `$${lab(o)}$`, x + gw / 2, G.go.y - 16, C.ink, 13, gw + 10); });
      // Regreso: y → puerta → puerta → ¿x?
      TK.label(p, C, 'regreso', 36, G.back.y - 30, C.mute, 10, 60);
      const back = [vals.at(-1)]; s.slots.forEach(c => back.push(c == null || back.at(-1) == null ? null : apply(back.at(-1), r.cards[c])));
      back.forEach((v, i) => { if (v == null) { p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([4, 4]); p.rect(20 + gw * 2 * i, G.back.y - 16, gw, 32, 9); p.drawingContext.setLineDash([]); } else box(i, G.back.y, v, i === back.length - 1 ? (Math.abs(v - r.x) < 1e-9 && !VELO.on ? C.ok : VELO.on ? C.sky : C.coral) : C.sky); });
      G.spots = [];
      s.slots.forEach((c, i) => { const b = G.slot(i); p.stroke(C.brand); p.strokeWeight(1.4); p.fill(RK.al(p, C.brand, 24)); p.rect(b.x + 4, b.y, b.w - 8, b.h, 9); if (c != null) { G.spots.push({ c, from: i, ...b }); if (G.drag?.c !== c) TK.label(p, C, `$${lab(r.cards[c])}$`, b.x + b.w / 2, b.y + b.h / 2, C.ink, 13, b.w); } });
      // Tarjetas.
      const free = r.cards.map((_, i) => i).filter(i => !s.slots.includes(i)), cw = Math.min(70, (G.W - 24) / free.length - 6);
      free.forEach((c, j) => { const b = { x: G.W / 2 - (free.length * (cw + 6) - 6) / 2 + j * (cw + 6), y: G.cardY, w: cw, h: 36, c, from: -1 }; G.spots.push(b); if (G.drag?.c !== c) RK.chip(p, C, b, `$${lab(r.cards[c])}$`, { size: 13 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - cw / 2, y: G.drag.y - 18, w: cw, h: 36 }, `$${lab(r.cards[G.drag.c])}$`, { on: true, size: 13 });
      const end = back.at(-1);
      RK.strip(p, C, G.fb, end == null ? `$\\text{faltan puertas}$` : `$${RK.num(vals.at(-1))} \\to ${RK.num(end)}$`, { kicker: end != null && Math.abs(end - r.x) < 1e-9 ? 'De vuelta al inicio' : `Meta: volver al ${r.x}`, col: G.locked ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { const q = (G.spots || []).find(q => hitBox(q, x, y)); if (!q) return false; G.drag = { c: q.c, from: q.from, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) {
      const d = G.drag; if (!d) return; G.drag = null;
      const s = G.s, k = s.slots.findIndex((_, i) => hitBox({ ...G.slot(i), y: G.slot(i).y - 14, h: 64 }, x, y));
      if (d.from >= 0) s.slots[d.from] = null;
      if (k >= 0) { const prev = s.slots[k]; s.slots[k] = d.c; if (prev != null && d.from >= 0) s.slots[d.from] = prev; }
      G.touch();
    },
    demo(G) { const q = G.spots?.find(q => q.from < 0), b = G.slot(0); return q ? { from: { x: q.x + q.w / 2, y: q.y + 18 }, to: { x: b.x + b.w / 2, y: b.y + 18 }, text: 'Arrastra a la puerta de regreso', ty: G.cardY + 56 } : null; },
    peek: G => ({ spots: G.spots, slot: [0, 1].map(i => G.slot(i)) }),
  });
  return Object.assign(game, { inv, apply });
})();
;
//#archivo js/games/resta-opuesto.js
// Restar es sumar el opuesto (Álgebra, alg-12c; spec 2026-11-18-algebra-revision): a − b se hace con flechas. La flecha
// de a sale del 0. La de b está abajo: primero se voltea (se arrastra su punta al otro lado de su cola: queda −b) y
// luego se pega su cola a la punta de a. Donde termina es a + (−b) = a − b. Pegarla sin voltear sería sumar b.
// params = { min, max, rounds: [{ a, b }] }   state = { rounds: [{ flip, att }] }
GAMES['resta-opuesto'] = (() => {
  let ok = s => s.flip && s.att;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ flip: false, att: false }),
    ok,
    answered: s => s.flip || s.att,
    solution: r => `${r.a} − (${r.b}) = ${r.a} + (${-r.b}) = ${r.a - r.b}`,
    prompt: r => `Calcula $${RK.num(r.a)} - ${RK.par(r.b)}$ sumando el opuesto`,
    foot: (r, s) => (!s.flip ? 'Voltea la flecha de abajo: arrastra su punta al otro lado' : !s.att ? 'Ahora arrastra la flecha y pega su cola a la punta de arriba' : 'Donde termina está el resultado'),
    layout(G) { G.L = { x0: 22, x1: G.W - 22, y: G.H * 0.36, min: G.params.min ?? -12, max: G.params.max ?? 12 }; G.yb = G.H * 0.62; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r, L } = G, s = G.locked && !ok(G.s) ? { flip: true, att: true } : G.s;
      const X = drawNumLine(p, C, L, { step: 1, every: 3 }), bv = s.flip ? -r.b : r.b;
      G.X = X;
      RK.arrow(p, X(0), X(r.a), L.y - 26, C.sky, 5); TK.label(p, C, `$${RK.num(r.a)}$`, (X(0) + X(r.a)) / 2, L.y - 44, C.sky, 13, 40);
      // La flecha de b: abajo, o pegada en la punta de a.
      const t0 = s.att ? r.a : 0, y = s.att ? L.y - 26 : G.yb, col = s.flip ? C.mint : C.coral;
      if (G.drag?.what === 'move') { const dx = G.drag.x - G.drag.x0; RK.arrow(p, X(0) + dx, X(bv) + dx, G.drag.y, col, 5); }
      else RK.arrow(p, X(t0), X(t0 + bv), y, col, 5);
      if (!s.att) { drawDot(p, C, X(0), G.yb, 10, C.ink); RK.knob(p, C, X(bv), G.yb + 26, col); TK.label(p, C, `$${s.flip ? '-' : ''}${RK.par(r.b)}$`, (X(0) + X(bv)) / 2, G.yb - 18, col, 13, 60); }
      if (s.att) { p.stroke(C.brand); p.strokeWeight(1.4); p.drawingContext.setLineDash([3, 4]); p.line(X(r.a + bv), L.y - 26, X(r.a + bv), L.y); p.drawingContext.setLineDash([]); drawDot(p, C, X(r.a + bv), L.y, 13, C.brand); }
      G.bt = { x: X(bv), y: G.yb + 26 }; G.bbody = { x: Math.min(X(0), X(bv)), y: G.yb - 14, w: Math.abs(X(bv) - X(0)) + 1, h: 28 };
      const tex = s.att ? `${RK.num(r.a)} + ${RK.par(bv)} = ${RK.num(r.a + bv)}` : `${RK.num(r.a)} - ${RK.par(r.b)} = ${RK.num(r.a)} + ${s.flip ? RK.par(-r.b) : '\\square'}`;
      RK.strip(p, C, G.fb, `$${tex}$`, { kicker: s.flip ? 'Con el opuesto' : 'Primero el opuesto', col: G.locked ? C.ok : col, size: 17 });
    },
    press(G, x, y) {
      if (G.s.att) { if (Math.abs(y - (G.L.y - 26)) < 22) { G.s.att = false; G.touch(); return true; } return false; }
      if (Math.hypot(x - G.bt.x, y - G.bt.y) < 26) { G.drag = { what: 'flip', x, y }; return true; }
      if (hitBox(G.bbody, x, y)) { G.drag = { what: 'move', x, y, x0: x }; return true; }
      return false;
    },
    drag(G, x, y) {
      const d = G.drag; if (!d) return false; d.x = x; d.y = y;
      if (d.what === 'flip') { const f = Math.sign(x - G.X(0)) !== Math.sign(G.r.b); if (f !== G.s.flip) { G.s.flip = f; G.touch(); } }
      return true;
    },
    release(G, x, y) {
      const d = G.drag; G.drag = null; if (!d || d.what !== 'move') return;
      const tail = G.X(0) + (x - d.x0);
      if (Math.abs(tail - G.X(G.r.a)) < 24 && Math.abs(y - (G.L.y - 26)) < 50) { G.s.att = true; G.touch(); }
    },
    demo(G) { return !G.s.flip ? { from: G.bt, to: { x: 2 * G.X(0) - G.bt.x, y: G.bt.y }, text: 'Voltea la flecha', ty: G.yb + 60 } : { from: { x: G.X(0) + 10, y: G.yb }, to: { x: G.X(G.r.a) + 10, y: G.L.y - 26 }, text: 'Pégala en la punta', ty: G.yb + 60 }; },
    peek: G => ({ L: G.L, yb: G.yb }),
  });
  return game;
})();
;
//#archivo js/games/parte-flecha.js
// Parte la flecha (Álgebra, alg-12c; spec 2026-11-18-algebra-revision): dividir es multiplicar por el recíproco. La
// flecha de a se parte en |b| pedazos iguales arrastrando la tijera (una marca de corte que se puede correr) y un pedazo
// es a · (1/|b|). Si b es negativo, además se voltea el pedazo (se arrastra su punta al otro lado del 0). Así salen la
// división y su signo: (−12) ÷ 3 = −4 y 15 ÷ (−5) = −3.
// params = { min, max, rounds: [{ a, b }] }   state = { rounds: [{ n, flip }] }
GAMES['parte-flecha'] = (() => {
  let ok = (s, r) => s.n === Math.abs(r.b) && s.flip === r.b < 0;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.25,
    init: () => ({ n: 1, flip: false }),
    ok,
    solution: r => `${r.a} ÷ (${r.b}) = ${r.a} · (1/${r.b}) = ${r.a / r.b}`,
    prompt: r => `Calcula $${RK.num(r.a)} \\div ${RK.par(r.b)}$ partiendo la flecha`,
    foot: (r, s) => (s.n !== Math.abs(r.b) ? 'Corre la tijera: la flecha se parte en pedazos iguales' : 'Si el divisor es negativo, voltea el pedazo'),
    layout(G) { G.L = { x0: 22, x1: G.W - 22, y: G.H * 0.45, min: G.params.min ?? -18, max: G.params.max ?? 18 }; G.yb = G.H * 0.66; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r, L } = G, s = G.locked && !ok(G.s, r) ? { n: Math.abs(r.b), flip: r.b < 0 } : G.s;
      const X = drawNumLine(p, C, L, { step: 1, every: 3 }), piece = r.a / s.n, pv = s.flip ? -piece : piece;
      G.X = X;
      RK.arrow(p, X(0), X(r.a), L.y - 26, C.sky, 5);
      for (let i = 1; i < s.n; i++) { const x = X(piece * i); p.stroke(C.ink); p.strokeWeight(2); p.line(x, L.y - 36, x, L.y - 16); }
      G.cut = { x: X(piece), y: L.y - 52 };
      p.noStroke(); p.fill(C.brand); p.triangle(G.cut.x, L.y - 38, G.cut.x - 8, L.y - 54, G.cut.x + 8, L.y - 54); RK.knob(p, C, G.cut.x, L.y - 64, C.brand);
      TK.label(p, C, `${s.n} pedazo${s.n === 1 ? '' : 's'}`, G.W / 2, L.y + 44, C.mute, 11, 120);
      // El pedazo, abajo: se puede voltear.
      const col = s.flip ? C.mint : C.coral;
      RK.arrow(p, X(0), X(pv), G.yb, col, 5); drawDot(p, C, X(0), G.yb, 10, C.ink); RK.knob(p, C, X(pv), G.yb + 26, col);
      G.tip = { x: X(pv), y: G.yb + 26 };
      RK.strip(p, C, G.fb, `$${RK.num(r.a)} \\cdot \\tfrac{1}{${s.flip ? '-' : ''}${s.n}} = ${RK.num(pv)}$`, { kicker: 'Dividir = multiplicar por el recíproco', col: G.locked ? C.ok : col, size: 18 });
    },
    press(G, x, y) {
      if (Math.hypot(x - G.cut.x, y - (G.L.y - 64)) < 30 || (Math.abs(y - (G.L.y - 26)) < 22)) { G.grab = 'cut'; game.cut(G, x); return true; }
      if (Math.hypot(x - G.tip.x, y - G.tip.y) < 28) { G.grab = 'flip'; return true; }
      return false;
    },
    drag(G, x) {
      if (G.grab === 'cut') { game.cut(G, x); return true; }
      if (G.grab === 'flip') { const f = Math.sign(x - G.X(0)) !== Math.sign(G.r.a); if (f !== G.s.flip) { G.s.flip = f; G.touch(); } return true; }
      return false;
    },
    release(G) { G.grab = null; },
    demo(G) { return { from: { x: G.cut.x, y: G.L.y - 64 }, to: { x: G.X(G.r.a / 3), y: G.L.y - 64 }, text: 'Corre la tijera', ty: G.yb + 60 }; },
    peek: G => ({ L: G.L, yb: G.yb }),
  });
  // La tijera marca el largo de un pedazo; el número de pedazos es el que más se le acerca (de 1 a 9).
  game.cut = (G, x) => {
    const a = G.r.a, v = G.L.min + (x - G.L.x0) / (G.L.x1 - G.L.x0) * (G.L.max - G.L.min);
    let best = 1; for (let n = 1; n <= 9; n++) if (Math.abs(a / n - v) < Math.abs(a / best - v)) best = n;
    if (best !== G.s.n || !G.touched[G.cur]) { G.s.n = best; G.touch(); }
  };
  return game;
})();
;
//#archivo js/games/espejo-desigualdad.js
// El orden en el espejo (Álgebra, alg-12d; spec 2026-11-18-algebra-revision): sumar conserva el orden, multiplicar por
// un positivo también y por un negativo lo voltea. Arriba, a < b en la recta. Se arrastra el número que se suma o el
// factor; abajo aparecen las imágenes y el signo entre ellas se escribe solo (< o >). Hay que llevar la imagen de a al
// punto marcado, y mirar qué le pasa al orden.
// params = { rounds: [{ op: '+' | '×', a, b, target }] }   state = { rounds: [{ k }] }
GAMES['espejo-desigualdad'] = (() => {
  const KS = { '+': [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6], '×': [-3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3] };
  const app = (r, v, k) => (r.op === '+' ? v + k : v * k);
  const need = r => KS[r.op].find(k => app(r, r.a, k) === r.target);
  let ok = (s, r) => app(r, r.a, s.k) === r.target;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ k: r.op === '+' ? 0 : 1 }),
    ok,
    solution: r => { const k = need(r), A = app(r, r.a, k), B = app(r, r.b, k); return `${r.op === '+' ? 'sumar' : 'multiplicar por'} ${k}: ${A} ${A < B ? '<' : '>'} ${B}`; },
    prompt: r => `Lleva a a la bandera ${r.op === '+' ? 'sumando' : 'multiplicando'}`,
    foot: (r, s) => (r.op === '×' && s.k < 0 ? 'Por un negativo, el orden se voltea' : 'Arrastra el control de abajo'),
    layout(G) { const W = G.W, H = G.H; G.L1 = { x0: 22, x1: W - 22, y: 132, min: -9, max: 9 }; G.L2 = { x0: 22, x1: W - 22, y: H * 0.5, min: -9, max: 9 }; G.trackY = H * 0.68; G.fb = { x: 12, y: H - 84, w: W - 24, h: 52 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { k: need(r) } : G.s, K = KS[r.op];
      const X1 = drawNumLine(p, C, G.L1, { step: 1, every: 3 }), X2 = drawNumLine(p, C, G.L2, { step: 1, every: 3 }), A = app(r, r.a, s.k), B = app(r, r.b, s.k);
      drawDot(p, C, X1(r.a), G.L1.y, 13, C.sky); drawDot(p, C, X1(r.b), G.L1.y, 13, C.coral);
      TK.label(p, C, 'a', X1(r.a), G.L1.y - 18, C.sky, 13, 20); TK.label(p, C, 'b', X1(r.b), G.L1.y - 18, C.coral, 13, 20);
      p.stroke(C.ok); p.strokeWeight(2); p.line(X2(r.target), G.L2.y - 6, X2(r.target), G.L2.y - 40); p.noStroke(); p.fill(C.ok); p.triangle(X2(r.target), G.L2.y - 40, X2(r.target) + 13, G.L2.y - 34, X2(r.target), G.L2.y - 28);
      p.stroke(RK.al(p, C.line, 200)); p.strokeWeight(1); p.drawingContext.setLineDash([3, 4]); p.line(X1(r.a), G.L1.y, X2(Math.max(-9, Math.min(9, A))), G.L2.y); p.line(X1(r.b), G.L1.y, X2(Math.max(-9, Math.min(9, B))), G.L2.y); p.drawingContext.setLineDash([]);
      drawDot(p, C, X2(A), G.L2.y, 13, C.sky); drawDot(p, C, X2(B), G.L2.y, 13, C.coral);
      const kx = i => 26 + i * (G.W - 52) / (K.length - 1), ki = K.indexOf(s.k);
      p.stroke(C.line); p.strokeWeight(2); p.line(kx(0), G.trackY, kx(K.length - 1), G.trackY);
      K.forEach((k, i) => { if (i % (r.op === '+' ? 2 : 2) === 0 || k === s.k) TK.label(p, C, `${k}`.replace('-', '−'), kx(i), G.trackY + 22, k === s.k ? C.brand : C.mute, 10, 28); });
      RK.knob(p, C, kx(ki), G.trackY, C.brand); G.kx = kx; G.knob = { x: kx(ki), y: G.trackY };
      TK.label(p, C, r.op === '+' ? `sumar ${s.k}`.replace('-', '−') : `multiplicar por ${s.k}`.replace('-', '−'), G.W / 2, G.trackY - 22, C.ink, 13, 200);
      const sg = A < B ? '<' : A > B ? '>' : '=';
      RK.strip(p, C, G.fb, `$${RK.num(r.a)} < ${RK.num(r.b)} \\;\\Rightarrow\\; ${RK.num(A)} ${sg} ${RK.num(B)}$`, { kicker: sg === '>' ? 'El orden se volteó' : 'El orden se conserva', col: G.locked ? C.ok : sg === '>' ? C.coral : C.mint, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.trackY) > 34) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: G.knob, to: { x: G.knob.x - 60, y: G.knob.y }, text: 'Arrastra el control', ty: G.trackY + 50 }),
    peek: G => ({ trackY: G.trackY, kx: KS[G.r.op].map((_, i) => G.kx(i)), need: need(G.r) }),
  });
  game.move = (G, x) => { const K = KS[G.r.op]; let b = 0; for (let i = 1; i < K.length; i++) if (Math.abs(G.kx(i) - x) < Math.abs(G.kx(b) - x)) b = i; if (K[b] !== G.s.k || !G.touched[G.cur]) { G.s.k = K[b]; G.touch(); } };
  return Object.assign(game, { need, KS });
})();
;
//#archivo js/games/rejilla-razon.js
// Pinta la razón (Álgebra, alg-12; spec 2026-11-18-algebra-revision): razones equivalentes. Una rejilla de baldosas; se
// pinta pasando el dedo (si se empieza sobre una pintada, se despinta). Abajo se escribe pintadas : blancas y su forma
// simple. Hay que pintar en la razón pedida, y en una rejilla de 15 la razón 2 : 3 obliga a pintar 6, no 2.
// params = { rounds: [{ rows, cols, p, q }] }   state = { rounds: [{ on: [índices] }] }
GAMES['rejilla-razon'] = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  let ok = (s, r) => { const x = s.on.length, y = r.rows * r.cols - x; return x > 0 && x * r.q === y * r.p; };
  const need = r => (r.rows * r.cols * r.p) / (r.p + r.q);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ on: [] }),
    ok,
    answered: s => s.on.length > 0,
    solution: r => `${need(r)} pintadas y ${r.rows * r.cols - need(r)} blancas`,
    prompt: r => `Pinta: pintadas a blancas como ${r.p} : ${r.q}`,
    foot: () => 'Pasa el dedo por las baldosas para pintarlas',
    layout(G) { const r = G.r; G.cs = Math.min((G.W - 40) / r.cols, (G.H * 0.5) / r.rows); G.gx = (G.W - G.cs * r.cols) / 2; G.gy = 100; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.mode = null; game.lay(G); },
    draw(G) {
      game.lay(G);
      const { p, C, r } = G, n = r.rows * r.cols, s = G.locked && !ok(G.s, r) ? { on: [...Array(need(r)).keys()] } : G.s;
      for (let i = 0; i < n; i++) { const x = G.gx + (i % r.cols) * G.cs, y = G.gy + Math.floor(i / r.cols) * G.cs; p.stroke(C.line); p.strokeWeight(1); p.fill(s.on.includes(i) ? C.mint : C.card); p.rect(x + 2, y + 2, G.cs - 4, G.cs - 4, 5); }
      const x = s.on.length, y = n - x, g = gcd(x, y) || 1;
      RK.strip(p, C, G.fb, `$${x} : ${y}${x && y ? ` = ${x / g} : ${y / g}` : ''}$`, { kicker: `Pintadas : blancas · meta ${r.p} : ${r.q}`, col: G.locked || ok(G.s, r) ? C.ok : C.mint, size: 20 });
    },
    press(G, x, y) { const i = game.cell(G, x, y); if (i < 0) return false; G.mode = !G.s.on.includes(i); game.set(G, i); return true; },
    drag(G, x, y) { if (G.mode == null) return false; const i = game.cell(G, x, y); if (i >= 0) game.set(G, i); return true; },
    release(G) { G.mode = null; },
    demo: G => ({ from: { x: G.gx + G.cs / 2, y: G.gy + G.cs / 2 }, to: { x: G.gx + G.cs * 2.5, y: G.gy + G.cs / 2 }, text: 'Pasa el dedo para pintar', ty: G.gy + G.cs * G.r.rows + 20 }),
    peek: G => ({ gx: G.gx, gy: G.gy, cs: G.cs, need: need(G.r) }),
  });
  game.lay = G => { const r = G.r; G.cs = Math.min((G.W - 40) / r.cols, (G.H * 0.5) / r.rows); G.gx = (G.W - G.cs * r.cols) / 2; G.gy = 100; };
  game.cell = (G, x, y) => { const c = Math.floor((x - G.gx) / G.cs), w = Math.floor((y - G.gy) / G.cs); return c >= 0 && c < G.r.cols && w >= 0 && w < G.r.rows ? w * G.r.cols + c : -1; };
  game.set = (G, i) => { const on = G.s.on, k = on.indexOf(i); if (G.mode && k < 0) { on.push(i); G.touch(); } else if (!G.mode && k >= 0) { on.splice(k, 1); G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/receta-escala.js
// La receta (Álgebra, alg-12; spec 2026-11-18-algebra-revision): al cambiar las porciones, cada ingrediente cambia en la
// misma razón. Una receta para `base` porciones con sus barras de ingredientes; se arrastra la manija de las porciones y
// todas las barras crecen o se encogen juntas. Hay que llegar a las porciones donde el ingrediente marcado da la meta.
// params = { rounds: [{ base, items: [[nombre, cantidad, unidad]], goal: [índice, cantidad] }] }   state = { rounds: [{ n }] }
GAMES['receta-escala'] = (() => {
  const need = r => (r.goal[1] * r.base) / r.items[r.goal[0]][1];
  let ok = (s, r) => s.n === need(r);
  const MAX = 12;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: r => ({ n: r.base }),
    ok,
    solution: r => `${need(r)} porciones`,
    prompt: r => { const [name, , u] = r.items[r.goal[0]]; return `¿Para cuántas porciones se usan ${r.goal[1]} ${u} de ${name}?`; },
    foot: r => `La receta es para ${r.base} porciones`,
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, k = n / r.base;
      r.items.forEach(([name, q, u], i) => {
        const y = 108 + i * 46, max = q * MAX / r.base, w = (G.W - 130) * (q * k) / max, mark = i === r.goal[0];
        TK.label(p, C, name, 44, y + 12, C.ink, 12, 76);
        p.noStroke(); p.fill(mark ? C.coral : C.sky); p.rect(86, y, Math.max(2, w), 24, 5);
        TK.label(p, C, `${+(q * k).toFixed(1)} ${u}`, Math.min(G.W - 34, 86 + w + 30), y + 12, mark ? C.coral : C.mute, 11, 56);
        if (mark) { const gx = 86 + (G.W - 130) * r.goal[1] / max; p.stroke(C.ok); p.strokeWeight(2); p.line(gx, y - 6, gx, y + 30); }
      });
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, MAX, n - 1, i => ((i + 1) % 2 === 0 || i === 0 ? String(i + 1) : null));
      TK.label(p, C, `${n} porciones`, G.W / 2, G.tY - 22, C.ink, 13, 120);
      RK.strip(p, C, G.fb, `$\\times\\,\\tfrac{${n}}{${r.base}}$ en cada ingrediente`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 2), y: G.tY }, text: 'Arrastra las porciones', ty: G.tY - 46 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 30, G.W - 30, MAX) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/factor-cambio.js
// El factor del cambio (Álgebra, alg-13c; spec 2026-11-18-algebra-revision): cambiar un r % es multiplicar por un factor,
// y el cambio se mide sobre el valor de antes. Se arrastra el factor en una regla (de 0.50 a 1.50) y la barra de antes se
// estira o se encoge; hay que dejarla igual a la de después. El cambio porcentual se escribe solo: de 40 a 50 es +25 %,
// pero de 50 a 40 es −20 %.
// params = { rounds: [{ from, to }] }   state = { rounds: [{ k }] }   (k: índice del factor, de 0.50 a 1.50 de 0.05 en 0.05)
GAMES['factor-cambio'] = (() => {
  const F = Array.from({ length: 21 }, (_, i) => +(0.5 + i * 0.05).toFixed(2));
  const need = r => F.findIndex(f => Math.abs(f * r.from - r.to) < 1e-9);
  let ok = (s, r) => s.k === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ k: 10 }),
    ok,
    solution: r => { const f = F[need(r)]; return `× ${f}: ${f > 1 ? '+' : '−'}${Math.round(Math.abs(f - 1) * 100)} %`; },
    prompt: r => `Pasó de ${r.from} a ${r.to}. ¿Por cuánto se multiplicó?`,
    foot: () => 'Arrastra el factor hasta que las dos barras queden iguales',
    layout(G) { G.y1 = 124; G.y2 = 184; G.tY = G.H - 120; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, k = G.locked && !ok(G.s, r) ? need(r) : G.s.k, f = F[k], u = (G.W - 70) / (Math.max(r.from, r.to) * 1.5);
      TK.label(p, C, 'antes', 30, G.y1 - 16, C.mute, 10, 50); TK.label(p, C, 'después', 34, G.y2 - 16, C.mute, 10, 60);
      p.noStroke(); p.fill(RK.al(p, C.sky, 90)); p.rect(20, G.y1, r.from * u, 24, 5); p.fill(C.sky); p.rect(20, G.y1, r.from * f * u, 24, 5);
      TK.label(p, C, `${r.from} × ${f} = ${+(r.from * f).toFixed(2)}`, Math.min(G.W - 70, 20 + r.from * f * u + 60), G.y1 + 12, C.ink, 11, 120);
      p.fill(C.coral); p.rect(20, G.y2, r.to * u, 24, 5); TK.label(p, C, String(r.to), 20 + r.to * u + 20, G.y2 + 12, C.ink, 12, 40);
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, F.length, k, i => (i % 4 === 0 ? F[i].toFixed(1) : null));
      const pc = Math.round((f - 1) * 100);
      RK.strip(p, C, G.fb, `$\\times\\,${f}\\;\\Rightarrow\\;${pc >= 0 ? '+' : '-'}${Math.abs(pc)}\\,\\%$`, { kicker: 'Cambio sobre el valor de antes', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.k), y: G.tY }, to: { x: G.X(G.s.k + 4), y: G.tY }, text: 'Arrastra el factor', ty: G.tY - 36 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const k = RK.pick(x, 24, G.W - 24, F.length); if (k !== G.s.k || !G.touched[G.cur]) { G.s.k = k; G.touch(); } };
  return Object.assign(game, { need, F });
})();
;
//#archivo js/games/semanas-rebaja.js
// Semana a semana (Álgebra, alg-13d; spec 2026-11-18-algebra-revision): un cambio porcentual repetido es una potencia del
// factor. Cada semana el precio cambia el mismo r %; se arrastra el número de semanas y aparecen las barras de cada
// semana. Hay que encontrar la primera semana en que el precio cruza la línea marcada (la mitad, el 30 %…).
// params = { rounds: [{ r, line }] }   (r en %, negativo = rebaja; line: % del precio inicial)   state = { rounds: [{ n }] }
GAMES['semanas-rebaja'] = (() => {
  const MAX = 12;
  const val = (r, n) => 100 * (1 + r.r / 100) ** n;
  const need = r => { for (let n = 1; n <= MAX; n++) if (r.r < 0 ? val(r, n) < r.line : val(r, n) > r.line) return n; return -1; };
  let ok = (s, r) => s.n === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ n: 1 }),
    ok,
    solution: r => `semana ${need(r)}: 100 × ${1 + r.r / 100}^${need(r)} ≈ ${val(r, need(r)).toFixed(1)}`,
    prompt: r => `Cada semana ${r.r < 0 ? 'baja' : 'sube'} el ${Math.abs(r.r)} %. ¿Cuándo ${r.r < 0 ? 'baja de' : 'pasa de'} ${r.line}?`,
    foot: () => 'Arrastra las semanas: busca la primera que cruza la línea',
    layout(G) { G.base = G.H - 150; G.top = 104; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, n = G.locked && !ok(G.s, r) ? need(r) : G.s.n, top = Math.max(100, val(r, MAX), r.line) * 1.05, Y = v => G.base - (G.base - G.top) * v / top, w = (G.W - 40) / (MAX + 1);
      for (let k = 0; k <= n; k++) { const v = val(r, k), cross = r.r < 0 ? v < r.line : v > r.line; p.noStroke(); p.fill(k === 0 ? C.line : cross ? C.coral : C.sky); p.rect(20 + k * w + 2, Y(v), w - 4, G.base - Y(v), 3); }
      p.stroke(C.ok); p.strokeWeight(2); p.drawingContext.setLineDash([5, 4]); p.line(16, Y(r.line), G.W - 16, Y(r.line)); p.drawingContext.setLineDash([]); TK.label(p, C, String(r.line), G.W - 22, Y(r.line) - 10, C.ok, 11, 30);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, MAX, n - 1, i => ((i + 1) % 2 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$100 \\times ${1 + r.r / 100}^{${n}} \\approx ${val(r, n).toFixed(1)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 3), y: G.tY }, text: 'Arrastra las semanas', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 30, G.W - 30, MAX) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need, val });
})();
;
//#archivo js/games/sube-y-baja.js
// Sube y baja (Álgebra, alg-13d; spec 2026-11-18-algebra-revision): subir un x % y luego bajar el mismo x % no devuelve
// al precio de antes: queda 100 · (1 + x)(1 − x) = 100(1 − x²). Se arrastra el porcentaje y se ven las tres barras: antes,
// después de subir y después de bajar. Hay que encontrar el porcentaje que deja el precio final pedido.
// params = { rounds: [{ end }] }   (precio final partiendo de 100)   state = { rounds: [{ x }] }   (x de 5 en 5, de 5 a 60)
GAMES['sube-y-baja'] = (() => {
  const end = x => 100 * (1 + x / 100) * (1 - x / 100);
  const need = r => { for (let x = 5; x <= 60; x += 5) if (Math.abs(end(x) - r.end) < 1e-9) return x; return -1; };
  let ok = (s, r) => s.x === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ x: 5 }),
    ok,
    solution: r => `${need(r)} %: 100 × ${1 + need(r) / 100} × ${1 - need(r) / 100} = ${r.end}`,
    prompt: r => `Sube un x % y baja el mismo x %: queda en ${r.end}. ¿Cuánto es x?`,
    foot: () => 'Arrastra el porcentaje',
    layout(G) { G.base = G.H - 160; G.tY = G.H - 112; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? need(r) : G.s.x, vals = [100, 100 * (1 + x / 100), end(x)], Y = v => G.base - (G.base - 104) * v / 165, w = (G.W - 60) / 3;
      vals.forEach((v, i) => { p.noStroke(); p.fill([C.line, C.mint, C.coral][i]); p.rect(30 + i * w + 8, Y(v), w - 16, G.base - Y(v), 4); TK.label(p, C, `${+v.toFixed(2)}`, 30 + i * w + w / 2, Y(v) - 12, C.ink, 12, w); TK.label(p, C, ['antes', `+${x} %`, `−${x} %`][i], 30 + i * w + w / 2, G.base + 12, C.mute, 10, w); });
      p.stroke(C.ok); p.strokeWeight(2); p.drawingContext.setLineDash([5, 4]); p.line(24, Y(r.end), G.W - 24, Y(r.end)); p.drawingContext.setLineDash([]);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 12, x / 5 - 1, i => ((i + 1) % 2 === 0 ? `${(i + 1) * 5}` : null));
      RK.strip(p, C, G.fb, `$100 \\times ${1 + x / 100} \\times ${1 - x / 100} = ${+end(x).toFixed(2)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.x / 5 - 1), y: G.tY }, to: { x: G.X(G.s.x / 5 + 3), y: G.tY }, text: 'Arrastra el porcentaje', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = (RK.pick(x, 30, G.W - 30, 12) + 1) * 5; if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { need, end });
})();
;
//#archivo js/games/escalera-potencias.js
// La escalera de potencias (Álgebra, alg-21a; spec 2026-11-18-algebra-revision): subir un escalón es multiplicar por la
// base y bajar uno es dividir. Se arrastra la marca por la escalera; cada escalón por el que pasa muestra su valor, así
// se ve que b⁰ = 1 y que los exponentes negativos son fracciones. Hay que llegar al exponente que da el valor pedido.
// params = { rounds: [{ base, num, den }] }   (valor pedido num/den)   state = { rounds: [{ e }] }   (de −4 a 4)
GAMES['escalera-potencias'] = (() => {
  const val = (b, e) => b ** e;
  const need = r => { for (let e = -4; e <= 4; e++) if (Math.abs(val(r.base, e) - r.num / r.den) < 1e-12) return e; return null; };
  let ok = (s, r) => s.e === need(r);
  const frac = (b, e) => (e >= 0 ? `${b ** e}` : `\\tfrac{1}{${b ** -e}}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.2,
    init: () => ({ e: 1 }),
    ok,
    solution: r => `${r.base}^${need(r)} = ${r.den === 1 ? r.num : `${r.num}/${r.den}`}`,
    prompt: r => `¿Qué exponente de ${r.base} da $${r.den === 1 ? r.num : `\\tfrac{${r.num}}{${r.den}}`}$?`,
    foot: (r) => `Subir es × ${r.base}; bajar es ÷ ${r.base}`,
    layout(G) { G.y0 = 104; G.y1 = G.H - 96; G.x = G.W * 0.42; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; G.seen = new Set([0, 1]); },
    draw(G) {
      const { p, C, r } = G, e = G.locked && !ok(G.s, r) ? need(r) : G.s.e, Y = k => G.y1 - (k + 4) * (G.y1 - G.y0) / 8;
      if (!G.seen) G.seen = new Set([0, 1]);
      for (let k = Math.min(1, e); k <= Math.max(1, e); k++) G.seen.add(k);
      p.stroke(C.line); p.strokeWeight(3); p.line(G.x - 40, Y(-4) + 10, G.x - 40, Y(4) - 10); p.line(G.x + 40, Y(-4) + 10, G.x + 40, Y(4) - 10);
      for (let k = -4; k <= 4; k++) {
        p.stroke(k === 0 ? C.sun : C.line); p.strokeWeight(k === 0 ? 3 : 2); p.line(G.x - 40, Y(k), G.x + 40, Y(k));
        TK.label(p, C, `$${r.base}^{${k}}$`, G.x - 70, Y(k), C.mute, 12, 50);
        if (G.seen.has(k) || G.locked) TK.label(p, C, `$${frac(r.base, k)}$`, G.x + 82, Y(k), k === e ? C.brand : C.ink, 13, 70);
      }
      RK.knob(p, C, G.x, Y(e), C.brand); G.ky = Y(e); G.Y = Y;
      RK.strip(p, C, G.fb, `$${r.base}^{${e}} = ${frac(r.base, e)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 19 });
    },
    press(G, x, y) { if (Math.abs(x - G.x) > 70) return false; G.grab = true; game.move(G, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.x, y: G.ky }, to: { x: G.x, y: G.Y(-1) }, text: 'Arrastra la marca por la escalera', ty: G.y0 - 8 }),
    peek: G => ({ x: G.x, y0: G.y0, y1: G.y1 }),
  });
  game.move = (G, y) => { const e = Math.max(-4, Math.min(4, Math.round(-4 + ((G.y1 - y) / (G.y1 - G.y0)) * 8))); if (e !== G.s.e || !G.touched[G.cur]) { G.s.e = e; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/cancela-pisos.js
// Cancela factores (Álgebra, alg-21b; spec 2026-11-18-algebra-revision): dividir potencias de la misma base es cancelar
// por parejas. Arriba hay a copias de x y abajo b copias; se arrastra una de arriba sobre una de abajo y las dos se van
// (x/x = 1). Lo que queda dice el exponente: arriba si a > b, abajo (exponente negativo) si b > a, y 1 si son iguales.
// params = { rounds: [{ a, b, v }] }   (v: la letra)   state = { rounds: [{ k }] }   (parejas canceladas)
GAMES['cancela-pisos'] = (() => {
  let ok = (s, r) => s.k === Math.min(r.a, r.b);
  const res = r => r.a - r.b;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ k: 0 }),
    ok,
    answered: s => s.k > 0,
    solution: r => `${r.v}^${r.a} / ${r.v}^${r.b} = ${r.v}^${res(r)}`,
    prompt: r => `Simplifica $\\dfrac{${r.v}^{${r.a}}}{${r.v}^{${r.b}}}$ cancelando por parejas`,
    foot: () => 'Arrastra una ficha de arriba sobre una de abajo',
    layout(G) { G.yt = G.H * 0.36; G.yb = G.H * 0.56; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, k = G.locked && !ok(G.s, r) ? Math.min(r.a, r.b) : G.s.k, w = Math.min(34, (G.W - 30) / Math.max(r.a, r.b) - 4);
      p.stroke(C.ink); p.strokeWeight(2.5); p.line(20, (G.yt + G.yb) / 2 + 8, G.W - 20, (G.yt + G.yb) / 2 + 8);
      G.top = []; G.bot = [];
      const row = (n, y, list) => { const x0 = G.W / 2 - (n * (w + 4) - 4) / 2; for (let i = 0; i < n; i++) { const b = { x: x0 + i * (w + 4), y: y - 16, w, h: 32, gone: i < k }; list.push(b); if (b.gone) { p.noFill(); p.stroke(C.line); p.drawingContext.setLineDash([3, 3]); p.rect(b.x, b.y, w, 32, 8); p.drawingContext.setLineDash([]); } else if (!(G.drag && list === G.top && G.drag.i === i)) RK.chip(p, C, b, `$${r.v}$`, { on: true, col: list === G.top ? C.sky : C.coral, size: 15 }); } };
      row(r.a, G.yt, G.top); row(r.b, G.yb + 16, G.bot);
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 16, w, h: 32 }, `$${r.v}$`, { on: true, col: C.brand, size: 15 });
      const ra = r.a - k, rb = r.b - k;
      const tex = `\\dfrac{${r.v}^{${r.a}}}{${r.v}^{${r.b}}} = ${ra && rb ? `\\dfrac{${r.v}^{${ra}}}{${r.v}^{${rb}}}` : ra ? `${r.v}^{${ra}}` : rb ? `\\dfrac{1}{${r.v}^{${rb}}} = ${r.v}^{${-rb}}` : '1'}`;
      RK.strip(p, C, G.fb, `$${tex}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const i = G.top.findIndex(b => !b.gone && hitBox(b, x, y)); if (i < 0) return false; G.drag = { i, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; if (G.bot.some(b => !b.gone && hitBox({ x: b.x - 6, y: b.y - 6, w: b.w + 12, h: b.h + 12 }, x, y)) && G.s.k < Math.min(G.r.a, G.r.b)) { G.s.k++; G.touch(); } },
    demo(G) { const a = G.top.find(b => !b.gone), b = G.bot.find(b => !b.gone); return a && b ? { from: { x: a.x + a.w / 2, y: a.y + 16 }, to: { x: b.x + b.w / 2, y: b.y + 16 }, text: 'Arrastra sobre una de abajo', ty: G.yb + 60 } : null; },
    peek: G => ({ top: G.top, bot: G.bot }),
  });
  return game;
})();
;
//#archivo js/games/copias-potencia.js
// Copias de una potencia (Álgebra, alg-21b; spec 2026-11-18-algebra-revision): potencia de una potencia. Una caja con la
// potencia de adentro (a factores) se copia arrastrando la manija: cada copia es una vez más el exponente de afuera. Los
// factores se cuentan solos: (xᵃ)ᵇ tiene a · b factores. Hay que llegar a la potencia pedida.
// params = { rounds: [{ a, total, v }] }   state = { rounds: [{ b }] }   (copias, de 1 a 6)
GAMES['copias-potencia'] = (() => {
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ b: 1 }),
    ok: (s, r) => s.b * r.a === r.total,
    solution: r => `(${r.v}^${r.a})^${r.total / r.a} = ${r.v}^${r.total}`,
    prompt: r => `Escribe $${r.v}^{${r.total}}$ como $(${r.v}^{${r.a}})^{?}$`,
    foot: () => 'Arrastra la manija para hacer copias de la caja',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, b = G.locked && G.s.b * r.a !== r.total ? r.total / r.a : G.s.b, cw = Math.min(22, (G.W - 60) / r.a - 2), h = 26;
      for (let j = 0; j < b; j++) {
        const y = 104 + j * (h + 8), x0 = G.W / 2 - (r.a * (cw + 2) + 8) / 2;
        p.stroke(C.brand); p.strokeWeight(1.5); p.noFill(); p.rect(x0 - 4, y - 3, r.a * (cw + 2) + 6, h + 6, 7);
        for (let i = 0; i < r.a; i++) RK.chip(p, C, { x: x0 + i * (cw + 2), y, w: cw, h }, r.v, { on: true, col: C.sky, size: 11, r: 5 });
      }
      G.X = RK.track(p, C, 40, G.W - 40, G.tY, 6, b - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$(${r.v}^{${r.a}})^{${b}} = ${r.v}^{${r.a} \\cdot ${b}} = ${r.v}^{${r.a * b}}$`, { col: G.locked || b * r.a === r.total && !VELO.on ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.b - 1), y: G.tY }, to: { x: G.X(G.s.b + 1), y: G.tY }, text: 'Arrastra para copiar', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const b = RK.pick(x, 40, G.W - 40, 6) + 1; if (b !== G.s.b || !G.touched[G.cur]) { G.s.b = b; G.touch(); } };
  return game;
})();
;
//#archivo js/games/fraccion-exponente.js
// El exponente fraccionario (Álgebra, alg-22a; spec 2026-11-18-algebra-revision): a^(m/n) es sacar la raíz n-ésima y
// elevar a la m. Se arrastran dos reglas: el índice de la raíz (abajo de la fracción) y la potencia (arriba). El número
// pasa primero por la raíz y luego por la potencia, y se ve cada paso. Hay que llevar la base al valor pedido.
// params = { rounds: [{ a, target }] }   state = { rounds: [{ n, m }] }   (n de 1 a 4; m de 1 a 4)
GAMES['fraccion-exponente'] = (() => {
  const val = (a, n, m) => Math.round((a ** (1 / n)) ** m * 1e6) / 1e6;
  let ok = (s, r) => Math.abs(val(r.a, s.n, s.m) - r.target) < 1e-6;
  const answer = r => { for (let n = 1; n <= 4; n++) for (let m = 1; m <= 4; m++) if (ok({ n, m }, r)) return { n, m }; return null; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.1,
    init: () => ({ n: 1, m: 1 }),
    ok,
    solution: r => { const a = answer(r); return `${r.a}^(${a.m}/${a.n}) = ${r.target}`; },
    prompt: r => `¿Qué exponente fraccionario lleva ${r.a} a ${r.target}?`,
    foot: () => 'Conviene sacar la raíz primero: el número se achica',
    layout(G) { G.t1 = G.H - 150; G.t2 = G.H - 104; G.fb = { x: 12, y: G.H - 70, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, root = Math.round(r.a ** (1 / s.n) * 1e6) / 1e6, v = val(r.a, s.n, s.m);
      const box = (x, txt, col) => RK.chip(p, C, { x: x - 40, y: 124, w: 80, h: 44 }, txt, { on: true, col, size: 17 });
      box(G.W * 0.17, `$${r.a}$`, C.sky); RK.arrow(p, G.W * 0.17 + 42, G.W * 0.5 - 44, 146, C.line, 2);
      TK.label(p, C, `$\\sqrt[${s.n}]{\\;}$`, G.W * 0.34, 128, C.ink, 14, 50);
      box(G.W * 0.5, `$${+root.toFixed(3)}$`, C.mint); RK.arrow(p, G.W * 0.5 + 42, G.W * 0.83 - 44, 146, C.line, 2);
      TK.label(p, C, `$(\\;)^{${s.m}}$`, G.W * 0.67, 128, C.ink, 14, 50);
      box(G.W * 0.83, `$${+v.toFixed(3)}$`, Math.abs(v - r.target) < 1e-6 && !VELO.on ? C.ok : VELO.on ? C.sky : C.coral);
      RK.track(p, C, 70, G.W - 30, G.t1, 4, s.n - 1, i => String(i + 1)); TK.label(p, C, 'raíz', 34, G.t1, C.mute, 11, 40);
      RK.track(p, C, 70, G.W - 30, G.t2, 4, s.m - 1, i => String(i + 1)); TK.label(p, C, 'potencia', 34, G.t2, C.mute, 11, 56);
      RK.strip(p, C, G.fb, `$${r.a}^{${s.m}/${s.n}} = (\\sqrt[${s.n}]{${r.a}})^{${s.m}} = ${+v.toFixed(3)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { const k = Math.abs(y - G.t1) < 20 ? 'n' : Math.abs(y - G.t2) < 20 ? 'm' : null; if (!k) return false; G.grab = k; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = null; },
    demo: G => ({ from: { x: 70, y: G.t1 }, to: { x: 70 + (G.W - 100) / 3 * 2, y: G.t1 }, text: 'Arrastra la raíz y la potencia', ty: G.t1 - 30 }),
    peek: G => ({ t1: G.t1, t2: G.t2 }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 70, G.W - 30, 4) + 1; if (v !== G.s[G.grab] || !G.touched[G.cur]) { G.s[G.grab] = v; G.touch(); } };
  return Object.assign(game, { answer });
})();
;
//#archivo js/games/suma-raices.js
// La raíz no se reparte (Álgebra, alg-22a; spec 2026-11-18-algebra-revision): √(a + b) no es √a + √b. Dos cuadrados de
// áreas a y b; se arrastra el lado de un tercer cuadrado hasta que su área sea a + b. Al lado se ve la tira √a + √b,
// que es más larga: la raíz de una suma no se reparte.
// params = { rounds: [{ a, b }] }   (a + b es un cuadrado perfecto)   state = { rounds: [{ s }] }   (lado, de 1 a 12)
GAMES['suma-raices'] = (() => {
  const need = r => Math.round(Math.sqrt(r.a + r.b));
  let ok = (s, r) => s.s * s.s === r.a + r.b;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ s: 1 }),
    ok,
    solution: r => `lado ${need(r)}: √${r.a + r.b} = ${need(r)}, no √${r.a} + √${r.b} = ${+(Math.sqrt(r.a) + Math.sqrt(r.b)).toFixed(2)}`,
    prompt: r => `Arma un cuadrado con el área de los dos: ${r.a} + ${r.b}`,
    foot: () => 'Arrastra el lado del cuadrado nuevo',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, sd = G.locked && !ok(G.s, r) ? need(r) : G.s.s, sa = Math.sqrt(r.a), sb = Math.sqrt(r.b), u = Math.min(14, (G.W - 60) / (sa + sb + need(r) + 2));
      const sq = (x, side, col, txt) => { p.stroke(col); p.strokeWeight(2); p.fill(RK.al(p, col, 60)); p.rect(x, 200 - side * u, side * u, side * u, 2); TK.label(p, C, txt, x + side * u / 2, 200 + 12, C.ink, 11, 70); };
      sq(16, sa, C.sky, `${r.a}`); sq(24 + sa * u, sb, C.mint, `${r.b}`); sq(G.W - 16 - sd * u, sd, ok(G.s, r) || G.locked ? C.ok : C.coral, `${sd}² = ${sd * sd}`);
      // La tira √a + √b frente al lado nuevo.
      const y = 236; p.noStroke(); p.fill(C.sky); p.rect(16, y, sa * u, 8); p.fill(C.mint); p.rect(16 + sa * u, y, sb * u, 8); p.fill(C.coral); p.rect(16, y + 14, sd * u, 8);
      TK.label(p, C, `√${r.a} + √${r.b} ≈ ${(sa + sb).toFixed(2)}`, 16 + (sa + sb) * u + 60, y + 4, C.mute, 10, 120);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 12, sd - 1, i => ((i + 1) % 2 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$\\sqrt{${r.a} + ${r.b}} = \\sqrt{${r.a + r.b}}${ok({ s: sd }, r) ? ` = ${sd}` : ''} \\ne \\sqrt{${r.a}} + \\sqrt{${r.b}}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.s - 1), y: G.tY }, to: { x: G.X(G.s.s + 3), y: G.tY }, text: 'Arrastra el lado', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 12) + 1; if (v !== G.s.s || !G.touched[G.cur]) { G.s.s = v; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/racionaliza-uno.js
// El uno disfrazado (Álgebra, alg-22b; spec 2026-11-18-algebra-revision): racionalizar es multiplicar por 1 escrito como
// √n/√n. La fracción tiene una raíz abajo; abajo hay tarjetas que valen 1 (√2/√2, √3/√3, 2/2…). Se arrastra una sobre la
// fracción y se multiplica: solo la que tiene la misma raíz deja el denominador sin raíz. La fracción vale lo mismo.
// params = { rounds: [{ k, n, cards: [m, …] }] }   (k/√n; cada tarjeta es √m/√m, o m/m si m es negativo)   state = { rounds: [{ c }] }
GAMES['racionaliza-uno'] = (() => {
  let ok = (s, r) => s.c != null && r.cards[s.c] === r.n;
  const cardTex = m => (m > 0 ? `\\dfrac{\\sqrt{${m}}}{\\sqrt{${m}}}` : `\\dfrac{${-m}}{${-m}}`);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.05,
    init: () => ({ c: null }),
    ok,
    answered: s => s.c != null,
    solution: r => `× √${r.n}/√${r.n}: ${r.k}√${r.n}/${r.n}`,
    prompt: r => `Quita la raíz de abajo en $\\dfrac{${r.k}}{\\sqrt{${r.n}}}$`,
    foot: () => 'Arrastra una tarjeta que valga 1 sobre la fracción',
    layout(G) { G.f = { x: G.W / 2 - 70, y: 104, w: 140, h: 76 }; G.cy = G.H * 0.56; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.drag = null; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { c: r.cards.indexOf(r.n) } : G.s, m = s.c == null ? null : r.cards[s.c];
      p.stroke(C.brand); p.strokeWeight(1.5); p.fill(RK.al(p, C.brand, 22)); p.rect(G.f.x, G.f.y, G.f.w, G.f.h, 12);
      TK.label(p, C, m == null ? `$\\dfrac{${r.k}}{\\sqrt{${r.n}}}$` : `$\\dfrac{${r.k}}{\\sqrt{${r.n}}}\\cdot${cardTex(m)}$`, G.f.x + G.f.w / 2, G.f.y + G.f.h / 2, C.ink, 18, G.f.w - 10);
      const w = Math.min(70, (G.W - 30) / r.cards.length - 8);
      G.cards = r.cards.map((mm, i) => ({ i, x: G.W / 2 - (r.cards.length * (w + 8) - 8) / 2 + i * (w + 8), y: G.cy, w, h: 58 }));
      G.cards.forEach(b => { if (G.drag?.i !== b.i) RK.chip(p, C, b, `$${cardTex(r.cards[b.i])}$`, { on: s.c === b.i, size: 15 }); });
      if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 29, w, h: 58 }, `$${cardTex(r.cards[G.drag.i])}$`, { on: true, size: 15 });
      let tex = `\\dfrac{${r.k}}{\\sqrt{${r.n}}}`;
      if (m != null) tex = m > 0 ? (m === r.n ? `\\dfrac{${r.k}\\sqrt{${r.n}}}{${r.n}}` : `\\dfrac{${r.k}\\sqrt{${m}}}{\\sqrt{${r.n * m}}}`) : `\\dfrac{${r.k * -m}}{${-m}\\sqrt{${r.n}}}`;
      RK.strip(p, C, G.fb, `$${tex}$`, { kicker: m == null ? 'Elige un uno disfrazado' : m === r.n ? 'Abajo ya no hay raíz' : 'Abajo sigue habiendo raíz', col: G.locked || ok(G.s, r) ? C.ok : C.coral, size: 18 });
    },
    press(G, x, y) { const b = (G.cards || []).find(b => hitBox(b, x, y)); if (!b) return false; G.drag = { i: b.i, x, y }; return true; },
    drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; },
    release(G, x, y) { const d = G.drag; G.drag = null; if (!d) return; if (hitBox({ x: G.f.x - 20, y: G.f.y - 20, w: G.f.w + 40, h: G.f.h + 40 }, x, y)) { G.s.c = d.i; G.touch(); } },
    demo(G) { const b = G.cards?.[0]; return b ? { from: { x: b.x + b.w / 2, y: b.y + 29 }, to: { x: G.f.x + G.f.w / 2, y: G.f.y + G.f.h / 2 }, text: 'Arrastra una tarjeta a la fracción', ty: G.cy + 80 } : null; },
    peek: G => ({ cards: G.cards, f: G.f }),
  });
  return game;
})();
;
//#archivo js/games/copias-raiz.js
// Copias de una raíz (Álgebra, alg-22b; spec 2026-11-18-algebra-revision): meter el coeficiente al radical. k√n son k
// segmentos de largo √n puestos en fila. Debajo hay un solo segmento √m; se arrastra m hasta que mida lo mismo que la
// fila. Así se ve que k√n = √(k²·n), y comparar dos radicales es fácil cuando los dos están adentro.
// params = { rounds: [{ k, n }] }   state = { rounds: [{ m }] }   (de 1 a 100)
GAMES['copias-raiz'] = (() => {
  const need = r => r.k * r.k * r.n;
  let ok = (s, r) => s.m === need(r);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ m: 10 }),
    ok,
    solution: r => `${r.k}√${r.n} = √${need(r)}`,
    prompt: r => `Escribe $${r.k}\\sqrt{${r.n}}$ como una sola raíz`,
    foot: () => 'Arrastra hasta que el segmento de abajo mida lo mismo que la fila',
    layout(G) { G.tY = G.H - 110; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, m = G.locked && !ok(G.s, r) ? need(r) : G.s.m, u = (G.W - 40) / Math.sqrt(100), y1 = 140, y2 = 196;
      for (let i = 0; i < r.k; i++) { const x = 20 + i * Math.sqrt(r.n) * u; p.stroke(i % 2 ? C.sky : C.mint); p.strokeWeight(8); p.line(x + 1, y1, x + Math.sqrt(r.n) * u - 1, y1); TK.label(p, C, `√${r.n}`, x + Math.sqrt(r.n) * u / 2, y1 - 16, C.mute, 10, 40); }
      const L = Math.sqrt(m) * u, good = ok({ m }, r);
      p.stroke(good || G.locked ? C.ok : C.coral); p.strokeWeight(8); p.line(20, y2, 20 + L, y2); TK.label(p, C, `√${m} ≈ ${Math.sqrt(m).toFixed(2)}`, Math.min(G.W - 60, 20 + L + 50), y2 + 18, C.ink, 11, 100);
      p.stroke(C.line); p.strokeWeight(1); p.drawingContext.setLineDash([3, 4]); p.line(20 + r.k * Math.sqrt(r.n) * u, y1 - 10, 20 + r.k * Math.sqrt(r.n) * u, y2 + 10); p.drawingContext.setLineDash([]);
      G.X = RK.track(p, C, 24, G.W - 24, G.tY, 100, m - 1, i => ((i + 1) % 20 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$${r.k}\\sqrt{${r.n}} = \\sqrt{${r.k}^2 \\cdot ${r.n}} \\;\\;?\\;\\; \\sqrt{${m}}$`, { col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.m - 1), y: G.tY }, to: { x: G.X(G.s.m + 20), y: G.tY }, text: 'Arrastra m', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const m = RK.pick(x, 24, G.W - 24, 100) + 1; if (m !== G.s.m || !G.touched[G.cur]) { G.s.m = m; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/persecucion.js
// La persecución (Preuniversitario, pu-pr-3; spec 2026-11-18-preuda-razonamiento-completo): si uno sale con ventaja y el de
// atrás va más rápido, cada hora le descuenta la diferencia de velocidades: lo alcanza en ventaja ÷ (v₂ − v₁). Se arrastra
// el tiempo y los dos carros avanzan por la carretera; hay que dejarlos justo en el mismo punto.
// params = { rounds: [{ head, v1, v2 }] }   (head: km de ventaja del primero)   state = { rounds: [{ t }] }   (horas, de media en media hasta 8)
GAMES['persecucion'] = (() => {
  const need = r => r.head / (r.v2 - r.v1);
  const ok = (s, r) => Math.abs(s.t - need(r)) < 1e-9;
  const game = roundsGame({
    aspect: 1,
    init: () => ({ t: 0.5 }),
    ok,
    solution: r => `${RK.num(need(r))} h`,
    prompt: r => `Un carro sale con ${r.head} km de ventaja a ${r.v1} km/h; otro lo sigue a ${r.v2} km/h. ¿Cuándo lo alcanza?`,
    foot: () => 'Arrastra el tiempo',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { t: need(r) } : G.s, good = ok(s, r), x1 = r.head + r.v1 * s.t, x2 = r.v2 * s.t, L = r.head + r.v1 * 8, u = (G.W - 50) / L, y = 150;
      p.stroke(C.line); p.strokeWeight(14); p.line(25, y, G.W - 25, y); p.strokeWeight(1); p.stroke(C.bg); p.drawingContext.setLineDash([8, 6]); p.line(25, y, G.W - 25, y); p.drawingContext.setLineDash([]);
      const car = (x, col, dy) => { p.noStroke(); p.fill(col); p.rect(25 + x * u - 12, y + dy - 7, 24, 14, 4); };
      car(x1, good ? C.ok : C.sky, -14); car(x2, good ? C.ok : C.coral, 14);
      TK.label(p, C, `${RK.num(x1)} km`, 25 + x1 * u, y - 32, C.sky, 10, 60); TK.label(p, C, `${RK.num(x2)} km`, 25 + x2 * u, y + 34, C.coral, 10, 60);
      TK.label(p, C, `distancia entre ellos: ${RK.num(Math.abs(x1 - x2))} km`, G.W / 2, y + 64, good ? C.ok : C.ink, 11, G.W - 30);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 16, Math.round(s.t * 2) - 1, i => ((i + 1) % 2 === 0 ? String((i + 1) / 2) : null));
      RK.strip(p, C, G.fb, `$${r.head} - (${r.v2} - ${r.v1}) \\cdot ${RK.num(s.t)} = ${RK.num(r.head - (r.v2 - r.v1) * s.t)}$`, { kicker: 'Cada hora descuenta la diferencia', col: G.locked || good ? C.ok : C.brand, size: 17 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X(1), y: G.tY }, text: 'Arrastra el tiempo', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = (RK.pick(x, 30, G.W - 30, 16) + 1) / 2; if (v !== G.s.t || !G.touched[G.cur]) { G.s.t = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ t: need(r) }) });
})();
;
//#archivo js/games/laberinto-valor.js
// Laberinto de valores (evaluaciones). Una cuadrícula de casillas con números o afirmaciones; se traza un
// camino de la entrada (verde) a la salida (bandera) pisando solo las casillas que cumplen la regla del
// enunciado. Se avanza tocando o arrastrando por casillas vecinas (arriba, abajo, izquierda, derecha); tocar
// la última casilla del camino la quita, y tocar una anterior recorta el camino hasta ahí (al soltar el dedo,
// si no se movió a otra casilla: arrastrar desde la punta alarga el camino).
// params = { rule, rounds: [{ cols, cells: [{ t, ok }], start, end }] }   state = { paths: [[índice, …] por ronda] }

GAMES['laberinto-valor'] = (() => {
  const adj = (a, b, cols) => {
    const ra = Math.floor(a / cols), ca = a % cols, rb = Math.floor(b / cols), cb = b % cols;
    return Math.abs(ra - rb) + Math.abs(ca - cb) === 1;
  };
  const valid = (path, r) => Array.isArray(path) && path.length > 1 && path[0] === r.start && path[path.length - 1] === r.end
    && new Set(path).size === path.length && path.every(k => r.cells[k]?.ok)
    && path.every((k, i) => i === 0 || adj(path[i - 1], k, r.cols));

  // Camino más corto por casillas válidas (BFS), o null.
  function shortest(r) {
    const prev = new Map([[r.start, -1]]), q = [r.start];
    if (!r.cells[r.start]?.ok) return null;
    while (q.length) {
      const k = q.shift();
      if (k === r.end) { const p = []; for (let x = k; x !== -1; x = prev.get(x)) p.unshift(x); return p; }
      const row = Math.floor(k / r.cols), col = k % r.cols, rows = Math.ceil(r.cells.length / r.cols);
      [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]].forEach(([a, b]) => {
        if (a < 0 || b < 0 || a >= rows || b >= r.cols) return;
        const n = a * r.cols + b;
        if (r.cells[n]?.ok && !prev.has(n)) { prev.set(n, k); q.push(n); }
      });
    }
    return null;
  }

  function solve(params) {
    const paths = params.rounds.map(shortest);
    return paths.every(Boolean) ? { paths } : null;
  }

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => valid(state.paths?.[i], r));
    const solution = params.rounds.map(r => (shortest(r) || []).map(k => r.cells[k].t).join(' → ')).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const P = R.map(r => [r.start]);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], dragging = false;
    // Casilla ya recorrida que se tocó: quitarla o recortar el camino se hace al soltar, y solo si el dedo no
    // salió de ella. Así arrastrar desde la punta alarga el camino, y un toque que se cancela no borra nada.
    let pending = -1;

    function layout(w, h) { W = w; H = h; tabs = R.length > 1 ? roundTabs(R.length, w) : []; }
    const geo = () => {
      const r = R[cur], rows = Math.ceil(r.cells.length / r.cols), top = R.length > 1 ? 84 : 52;
      const s = Math.min((W - 20) / r.cols, (H - top - 12) / rows);
      return { r, rows, s, x0: (W - s * r.cols) / 2, y0: top };
    };
    const cellAt = (x, y) => {
      const g = geo(), c = Math.floor((x - g.x0) / g.s), rr = Math.floor((y - g.y0) / g.s);
      return c >= 0 && rr >= 0 && c < g.r.cols && rr < g.rows ? rr * g.r.cols + c : -1;
    };
    const update = () => api.ready(P.every((p, i) => p[p.length - 1] === R[i].end));

    // Toque en una casilla: quitar la última, recortar o avanzar a una vecina libre.
    function touch(k, fromDrag) {
      const p = P[cur], r = R[cur];
      if (k < 0 || !r.cells[k]) return;
      const at = p.indexOf(k);
      if (at >= 0) {
        if (fromDrag) { if (at === p.length - 2) p.pop(); }
        else if (at === p.length - 1 && p.length > 1) p.pop();
        else p.length = at + 1;
      } else if (adj(p[p.length - 1], k, r.cols) && p[p.length - 1] !== r.end) {
        p.push(k); api.sfx?.tap?.();
      } else return;
      update();
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const g = geo(), r = g.r, path = P[cur], good = valid(path, r);
        if (tabs.length) drawTabs(p, C, tabs, cur, i => (locked ? (valid(P[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : P[i].length > 1 ? C.R : C.line));
        p.textAlign(p.CENTER, p.CENTER); p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
        fitText(p, params.rule, W / 2, g.y0 - 22, W - 24, 15);
        const show = locked && !good ? shortest(r) || [] : path;
        const pathCol = locked ? C.ok : C.brand;
        r.cells.forEach((cell, k) => {
          const x = g.x0 + (k % r.cols) * g.s, y = g.y0 + Math.floor(k / r.cols) * g.s, pad = 3;
          const on = show.includes(k), wrongStep = locked && !good && path.includes(k) && !cell.ok;
          p.stroke(wrongStep ? C.bad : on ? pathCol : C.line); p.strokeWeight(on || wrongStep ? 3 : 1.5);
          p.fill(on ? p.color(...hexA(pathCol, 0.18)) : C.card);
          p.rect(x + pad, y + pad, g.s - 2 * pad, g.s - 2 * pad, 10);
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
          const cy = y + g.s / 2 + (k === r.start || k === r.end ? g.s * 0.1 : 0), maxW = g.s - 12, fs = Math.min(17, g.s * 0.3);
          p.textSize(11);
          // Corte en el espacio más cercano al centro que no quede dentro de |…|.
          const sp = [...cell.t].reduce((best, ch, i) => (ch === ' ' && (cell.t.slice(0, i).split('|').length % 2 === 1)
            && (best < 0 || Math.abs(i - cell.t.length / 2) < Math.abs(best - cell.t.length / 2)) ? i : best), -1);
          if (p.textWidth(cell.t) > maxW && sp > 0) {   // texto largo en casilla angosta: dos líneas
            fitText(p, cell.t.slice(0, sp), x + g.s / 2, cy - 8, maxW, Math.min(fs, 14));
            fitText(p, cell.t.slice(sp + 1), x + g.s / 2, cy + 8, maxW, Math.min(fs, 14));
          } else fitText(p, cell.t, x + g.s / 2, cy, maxW, fs);
          if (k === r.start || k === r.end) {
            p.fill(k === r.start ? C.ok : C.N); p.textSize(Math.min(10, g.s * 0.15)); p.textStyle(p.BOLD);
            p.text(k === r.start ? 'ENTRADA' : 'SALIDA ⚑', x + g.s / 2, y + 3 + g.s * 0.12);
          }
        });
        // Puentes entre casillas seguidas del camino (en el borde, sin tapar el texto)
        p.stroke(pathCol); p.strokeWeight(6); p.strokeCap(p.ROUND);
        const ctr = k => [g.x0 + (k % r.cols + 0.5) * g.s, g.y0 + (Math.floor(k / r.cols) + 0.5) * g.s];
        show.forEach((k, i) => {
          if (!i) return;
          const [ax, ay] = ctr(show[i - 1]), [bx, by] = ctr(k), mx = (ax + bx) / 2, my = (ay + by) / 2;
          const dx = Math.sign(bx - ax) * 9, dy = Math.sign(by - ay) * 9;
          p.line(mx - dx, my - dy, mx + dx, my + dy);
        });
      };

      p.mousePressed = () => {
        const x = p.mouseX, y = p.mouseY;
        const tb = tabs.findIndex(b => hitBox(b, x, y));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const k = cellAt(x, y);
        if (k < 0) return;
        dragging = true;
        if (P[cur].includes(k)) pending = k; else touch(k, false);
        return false;
      };
      p.mouseDragged = () => {
        if (!dragging || locked) return;
        const k = cellAt(p.mouseX, p.mouseY);
        if (k !== pending) pending = -1;
        if (k >= 0 && k !== P[cur][P[cur].length - 1]) touch(k, true);
        return false;
      };
      p.mouseReleased = () => {
        if (pending >= 0 && dragging && !locked) touch(pending, false);
        pending = -1; dragging = false;
      };
    }, (() => {   // alto para que las casillas salgan cuadradas con el ancho disponible (también a 260 px)
      const w = Math.max(240, Math.floor(host.clientWidth || 320)), top = R.length > 1 ? 84 : 52;
      return Math.max(...R.map(r => (top + Math.ceil(r.cells.length / r.cols) * ((w - 20) / r.cols) + 12) / w));
    })());

    // Color con transparencia a partir de un hex de la paleta.
    function hexA(hex, a) {
      const n = parseInt(hex.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255, Math.round(a * 255)];
    }

    return {
      loaded: m.ready,
      getState: () => ({ paths: P.map(p => [...p]) }),
      lock() { locked = true; dragging = false; pending = -1; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, solve };
})();
;
//#archivo js/games/domino-equivalencias.js
// Dominó de equivalencias (evaluaciones). Arriba está la cara de salida y abajo la de llegada; en la bandeja,
// fichas de dominó con dos caras. Se tocan fichas para ponerlas en la cadena: la cara izquierda de cada
// ficha debe valer lo mismo que la cara derecha de la anterior (escrita de otra forma: 0.25 y 1/4), y la
// última debe llegar a la cara final. Sobran fichas trampa. Tocar una ficha de la cadena la devuelve a la
// bandeja junto con las que van después.
// params = { rounds: [{ start: { t, v }, end: { t, v }, need, tiles: [{ a, av, b, bv }] }] }
// state = { chains: [[índice de ficha, …] por ronda] }

GAMES['domino-equivalencias'] = (() => {
  const same = (x, y) => (typeof x === 'number' && typeof y === 'number' ? Math.abs(x - y) < 1e-9 : String(x) === String(y));
  const valid = (c, r) => Array.isArray(c) && c.length === r.need && new Set(c).size === c.length && c.every(k => r.tiles[k])
    && same(r.start.v, r.tiles[c[0]].av) && c.every((k, i) => i === 0 || same(r.tiles[c[i - 1]].bv, r.tiles[k].av))
    && same(r.tiles[c[c.length - 1]].bv, r.end.v);

  function chainOf(r) {
    const walk = (c, last) => {
      if (c.length === r.need) return same(last, r.end.v) ? c : null;
      for (let k = 0; k < r.tiles.length; k++) {
        if (c.includes(k) || !same(r.tiles[k].av, last)) continue;
        const got = walk([...c, k], r.tiles[k].bv);
        if (got) return got;
      }
      return null;
    };
    return walk([], r.start.v);
  }

  function solve(params) {
    const chains = params.rounds.map(chainOf);
    return chains.every(Boolean) ? { chains } : null;
  }

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => valid(state.chains?.[i], r));
    const solution = params.rounds.map(r => [r.start.t, ...(chainOf(r) || []).map(k => `[${r.tiles[k].a} | ${r.tiles[k].b}]`), r.end.t].join(' → ')).join(' · ');
    return { ok, solution };
  }

  // Alto del lienzo según el contenido (no según el ancho): así cabe igual en un celular de 300 px.
  const aspectFor = (host, px) => Math.max(1, px / Math.max(240, Math.floor(host.clientWidth || 320)));

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const CH = R.map(() => []);
    // Columnas de la bandeja: se deciden una vez, con el ancho inicial, igual que el alto del lienzo.
    const cols = Math.floor(host.clientWidth || 320) < 340 ? 1 : 2;
    const TRAY = R.map((r, i) => shuffledOrder(r.tiles.length, `dom${i}${r.tiles.map(t => t.a).join()}`));
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], hits = [];

    function layout(w, h) { W = w; H = h; tabs = R.length > 1 ? roundTabs(R.length, w) : []; }

    // Cara con texto: si no cabe a 12 px y tiene espacios, va en dos líneas (corte cerca del centro).
    function faceText(p, t, cx, cy, maxW) {
      p.textSize(12);
      const sp = [...t].reduce((best, ch, i) => (ch === ' ' && (best < 0 || Math.abs(i - t.length / 2) < Math.abs(best - t.length / 2)) ? i : best), -1);
      if (p.textWidth(t) > maxW && sp > 0) { fitText(p, t.slice(0, sp), cx, cy - 7, maxW, 13); fitText(p, t.slice(sp + 1), cx, cy + 8, maxW, 13); }
      else fitText(p, t, cx, cy, maxW, 16);
    }
    function tile(p, x, y, w, h, a, b, col, fillCol) {
      p.stroke(col); p.strokeWeight(2.5); p.fill(fillCol || C.card); p.rect(x, y, w, h, 9);
      p.strokeWeight(1.5); p.line(x + w / 2, y + 6, x + w / 2, y + h - 6);
      p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
      faceText(p, a, x + w / 4, y + h / 2, w / 2 - 10); faceText(p, b, x + 3 * w / 4, y + h / 2, w / 2 - 10);
    }
    function face(p, x, y, w, h, t, col, dashed) {
      p.stroke(col); p.strokeWeight(2.5); p.fill(C.card);
      if (dashed) p.drawingContext.setLineDash([6, 5]);
      p.rect(x, y, w, h, 9); p.drawingContext.setLineDash([]);
      p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); faceText(p, t, x + w / 2, y + h / 2, w - 12);
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg); hits = [];
        const r = R[cur], chain = locked && !valid(CH[cur], r) ? (chainOf(r) || []) : CH[cur], good = valid(CH[cur], r);
        if (tabs.length) drawTabs(p, C, tabs, cur, i => (locked ? (valid(CH[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : CH[i].length ? C.R : C.line));
        const top = tabs.length ? 50 : 10, tw = Math.min(W - 40, 250), th = 38, hw = tw / 2, x0 = (W - tw) / 2;
        const col = locked ? C.ok : C.brand;
        p.textAlign(p.CENTER, p.CENTER);
        // Cara de salida: ocupa la mitad derecha, para que la primera ficha se enganche debajo por la izquierda.
        p.noStroke(); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(10); p.text('SALIDA', x0 + hw / 2, top + th / 2);
        face(p, x0 + hw, top, hw, th, r.start.t, C.ok, false);
        // Cada unión va en diagonal de la cara derecha de arriba a la cara izquierda de abajo: esas son las que valen lo mismo.
        const link = (y1, y2) => { p.stroke(C.mute); p.strokeWeight(2); p.line(x0 + 3 * hw / 2, y1, x0 + hw / 2, y2); p.noStroke(); p.fill(C.mute); p.circle(x0 + hw / 2, y2, 5); };
        let y = top + th + 16;
        chain.forEach((k, i) => {
          const t = r.tiles[k];
          link(y - 16, y);
          tile(p, x0, y, tw, th, t.a, t.b, col);
          hits.push({ x: x0, y, w: tw, h: th, chain: i });
          y += th + 16;
        });
        // Cara de llegada
        const done = chain.length === r.need;
        if (done) link(y - 16, y);
        p.noStroke(); p.fill(C.mute); p.textSize(10); p.textStyle(p.BOLD); p.text('LLEGADA', x0 + 3 * hw / 2, y + th / 2);
        face(p, x0, y, hw, th, r.end.t, locked && done ? C.ok : C.N, !done);
        y += th + 18;
        // Bandeja
        p.stroke(C.line); p.strokeWeight(1); p.line(12, y - 8, W - 12, y - 8);
        p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12);
        p.text(locked ? (good ? '¡Cadena completa!' : 'Así se encadenaban') : 'Toca una ficha para ponerla en la cadena', W / 2, y + 2);
        y += 16;
        const free = TRAY[cur].filter(k => !CH[cur].includes(k)), bw = cols === 1 ? Math.min(W - 24, 260) : (W - 36) / 2;
        free.forEach((k, j) => {
          const x = cols === 1 ? (W - bw) / 2 : 12 + (j % 2) * (bw + 12), yy = y + Math.floor(j / cols) * (th + 10), t = r.tiles[k];
          tile(p, x, yy, bw, th, t.a, t.b, locked ? C.line : C.R);
          hits.push({ x, y: yy, w: bw, h: th, tray: k });
        });
      };

      p.mousePressed = () => {
        const x = p.mouseX, y = p.mouseY;
        const tb = tabs.findIndex(b => hitBox(b, x, y));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const h = hits.find(b => hitBox(b, x, y));
        if (!h) return;
        const c = CH[cur];
        if (h.tray != null) { if (c.length < R[cur].need) c.push(h.tray); else return api.sfx?.bad?.(), false; }
        else c.length = h.chain;
        api.sfx?.tap?.();
        api.ready(CH.every((ch, i) => ch.length === R[i].need));
        return false;
      };
    }, aspectFor(host, Math.max(...R.map(r => (R.length > 1 ? 50 : 10) + 54 * (r.need + 1) + 38 + 34 + 48 * Math.ceil(r.tiles.length / cols) + 6))));

    return {
      loaded: m.ready,
      getState: () => ({ chains: CH.map(c => [...c]) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, solve };
})();
;
//#archivo js/games/piramide-numerica.js
// Pirámide numérica (evaluaciones). Cada bloque es la suma (o el producto) de los dos bloques que lo
// sostienen. Algunos bloques están vacíos: se arrastran fichas desde la bandeja (también se puede tocar
// una ficha y luego el bloque). Hay fichas trampa (el signo cambiado, el exponente equivocado…).
// Tocar un bloque lleno devuelve su ficha.
// params = { op: 'sum' | 'prod', rows: [[{ t, v } | null, …] desde la fila de abajo], tokens: [{ t, v }] }
// state = { fill: [[índice de ficha | null, …] por fila] }

GAMES['piramide-numerica'] = (() => {
  const apply = (op, a, b) => (op === 'prod' ? a * b : a + b);
  const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  const blanks = params => params.rows.flatMap((row, r) => row.map((c, k) => (c === null ? [r, k] : null)).filter(Boolean));

  function consistent(params, fill) {
    const val = (r, k) => (params.rows[r][k] ? params.rows[r][k].v : params.tokens[fill?.[r]?.[k]]?.v);
    const used = blanks(params).map(([r, k]) => fill?.[r]?.[k]);
    if (used.some(u => u == null || !params.tokens[u]) || new Set(used).size !== used.length) return false;
    for (let r = 1; r < params.rows.length; r++) {
      for (let k = 0; k < params.rows[r].length; k++) if (!near(val(r, k), apply(params.op, val(r - 1, k), val(r - 1, k + 1)))) return false;
    }
    return true;
  }

  function solve(params) {
    const B = blanks(params), fill = params.rows.map(row => row.map(() => null));
    const go = i => {
      if (i === B.length) return consistent(params, fill);
      for (let t = 0; t < params.tokens.length; t++) {
        if (B.some(([r, k], j) => j < i && fill[r][k] === t)) continue;
        fill[B[i][0]][B[i][1]] = t;
        if (go(i + 1)) return true;
      }
      fill[B[i][0]][B[i][1]] = null;
      return false;
    };
    return go(0) ? { fill: fill.map(r => [...r]) } : null;
  }

  function grade(state, params) {
    const s = solve(params);
    const solution = s ? blanks(params).map(([r, k]) => params.tokens[s.fill[r][k]].t).join(', ') : '';
    return { ok: consistent(params, state.fill), solution: `Los bloques vacíos (de abajo hacia arriba): ${solution}` };
  }

  // Alto del lienzo según el contenido (no según el ancho): así cabe igual en un celular de 300 px.
  const aspectFor = (host, px) => Math.max(1, px / Math.max(240, Math.floor(host.clientWidth || 320)));

  function create(host, params, api) {
    const C = api.palette, rows = params.rows, toks = params.tokens;
    const fill = rows.map(row => row.map(() => null));
    const order = shuffledOrder(toks.length, `pir${toks.map(t => t.t).join()}`);
    let locked = false, W = 0, H = 0, drag = null, sel = null, sol = null;

    const geo = () => {
      const n = rows[0].length, bw = Math.min((W - 16) / n, 84), bh = 42, base = 66 + rows.length * (bh + 6);
      return { n, bw, bh, base, x: (r, k) => W / 2 + (k - (rows[r].length - 1) / 2) * bw - bw / 2, y: r => base - (r + 1) * (bh + 6) };
    };
    const trayGeo = () => {
      const per = Math.min(toks.length, 4), cw = Math.min(76, (W - 16 - (per - 1) * 8) / per), ch = 38, g = geo(), y0 = g.base + 40;
      return { per, cw, ch, pos: j => ({ x: (W - (per * cw + (per - 1) * 8)) / 2 + (j % per) * (cw + 8), y: y0 + Math.floor(j / per) * (ch + 10) }) };
    };
    const placed = t => fill.some(row => row.includes(t));
    const blankAt = (x, y) => {
      const g = geo();
      for (let r = 0; r < rows.length; r++) for (let k = 0; k < rows[r].length; k++) {
        if (rows[r][k] === null && hitBox({ x: g.x(r, k), y: g.y(r), w: g.bw, h: g.bh }, x, y)) return [r, k];
      }
      return null;
    };
    const tokenAt = (x, y) => {
      const tg = trayGeo();
      const j = order.findIndex((t, j) => !placed(t) && hitBox({ ...tg.pos(j), w: tg.cw, h: tg.ch }, x, y));
      return j >= 0 ? order[j] : null;
    };
    const update = () => api.ready(blanks(params).every(([r, k]) => fill[r][k] != null));
    const place = (t, [r, k]) => { fill[r][k] = t; api.sfx?.tap?.(); update(); };

    function block(p, x, y, w, h, txt, kind) {
      const col = { given: C.line, blank: C.brand, filled: C.R, ok: C.ok, bad: C.bad }[kind];
      p.stroke(col); p.strokeWeight(kind === 'given' ? 1.5 : 2.5); p.fill(kind === 'given' ? C.card : C.bg);
      if (kind === 'blank') p.drawingContext.setLineDash([5, 4]);
      p.rect(x + 2, y, w - 4, h, 8); p.drawingContext.setLineDash([]);
      p.noStroke(); p.fill(kind === 'given' ? C.mute : C.ink); p.textStyle(p.BOLD);
      if (txt) fitText(p, txt, x + w / 2, y + h / 2, w - 12, 17);
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); W = size.w; H = size.h; };
      p.onResize = () => { W = size.w; H = size.h; };

      p.draw = () => {
        p.background(C.bg);
        const g = geo(), tg = trayGeo(), good = locked && consistent(params, fill);
        p.textAlign(p.CENTER, p.CENTER); p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
        fitText(p, params.op === 'prod' ? 'Bloque = producto de los dos de abajo' : 'Bloque = suma de los dos de abajo', W / 2, 18, W - 20, 14);
        p.fill(C.mute); p.textStyle(p.NORMAL); fitText(p, 'Arrastra fichas a los bloques vacíos', W / 2, 38, W - 20, 12);
        rows.forEach((row, r) => row.forEach((c, k) => {
          const x = g.x(r, k), y = g.y(r);
          if (c) return block(p, x, y, g.bw, g.bh, c.t, 'given');
          const showSol = locked && !good;
          const t = showSol ? sol?.fill[r][k] : fill[r][k];
          block(p, x, y, g.bw, g.bh, t != null ? toks[t].t : '', locked ? (good || showSol ? 'ok' : 'bad') : t != null ? 'filled' : 'blank');
        }));
        p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(11);
        if (locked && !good) p.text('Así quedaba la pirámide', W / 2, g.base + 18);
        order.forEach((t, j) => {
          if (placed(t) || (drag && drag.t === t)) return;
          const q = tg.pos(j);
          p.stroke(sel === t ? C.brand : C.N); p.strokeWeight(sel === t ? 3 : 2); p.fill(C.card); p.rect(q.x, q.y, tg.cw, tg.ch, 19);
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); fitText(p, toks[t].t, q.x + tg.cw / 2, q.y + tg.ch / 2, tg.cw - 10, 16);
        });
        if (drag) {
          p.stroke(C.brand); p.strokeWeight(3); p.fill(C.card); p.rect(drag.x - tg.cw / 2, drag.y - tg.ch / 2, tg.cw, tg.ch, 19);
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); fitText(p, toks[drag.t].t, drag.x, drag.y, tg.cw - 10, 16);
        }
      };

      p.mousePressed = () => {
        if (locked) return;
        const x = p.mouseX, y = p.mouseY, t = tokenAt(x, y);
        if (t != null) { drag = { t, x, y, x0: x, y0: y }; return false; }
        const b = blankAt(x, y);
        if (!b) return;   // un toque en vacío (o un desplazamiento) no quita la ficha elegida
        if (sel != null) { place(sel, b); sel = null; } else if (fill[b[0]][b[1]] != null) { fill[b[0]][b[1]] = null; api.sfx?.tap?.(); update(); }
        return false;
      };
      p.mouseDragged = () => { if (drag) { drag.x = p.mouseX; drag.y = p.mouseY; return false; } };
      p.mouseReleased = () => {
        if (!drag) return;
        const d = drag; drag = null;
        if (Math.hypot(d.x - d.x0, d.y - d.y0) < 8) { sel = sel === d.t ? null : d.t; api.sfx?.tap?.(); return; }
        const b = blankAt(d.x, d.y);
        if (b) { place(d.t, b); sel = null; }
      };
    }, aspectFor(host, 66 + params.rows.length * 48 + 40 + 48 * Math.ceil(params.tokens.length / 4) + 24));

    return {
      loaded: m.ready,
      getState: () => ({ fill: fill.map(r => [...r]) }),
      lock() { locked = true; drag = null; sel = null; sol = solve(params); },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, solve };
})();
;
//#archivo js/games/detective-pasos.js
// Detective de pasos (evaluaciones). Una solución resuelta paso a paso tiene un error escondido. Se toca
// la línea donde está el error y luego, con ‹ ›, se elige cómo debía quedar ese paso. Las líneas que siguen
// al error lo arrastran (son coherentes con él): el error es el primer paso que no se justifica.
// params = { rounds: [{ title?, steps: [texto], wrong, fixes: [texto], fix }] }
// state = { picks: [{ line, fix } por ronda] }

GAMES['detective-pasos'] = (() => {
  const right = (pk, r) => !!pk && pk.line === r.wrong && pk.fix === r.fix;

  function solve(params) { return { picks: params.rounds.map(r => ({ line: r.wrong, fix: r.fix })) }; }

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => right(state.picks?.[i], r));
    const solution = params.rounds.map(r => `El error está en el paso ${r.wrong + 1}: debía ser «${r.fixes[r.fix]}»`).join(' · ');
    return { ok, solution };
  }

  // Alto del lienzo según el contenido (no según el ancho): así cabe igual en un celular de 300 px.
  const aspectFor = (host, px) => Math.max(1, px / Math.max(240, Math.floor(host.clientWidth || 320)));

  function create(host, params, api) {
    const C = api.palette, R = params.rounds;
    const PK = R.map(() => ({ line: null, fix: null }));
    const ORD = R.map((r, i) => shuffledOrder(r.fixes.length, `det${i}${r.fixes.join()}`));
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], hits = [];

    function layout(w, h) { W = w; H = h; tabs = R.length > 1 ? roundTabs(R.length, w) : []; }
    const update = () => api.ready(PK.every(pk => pk.line != null && pk.fix != null));

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg); hits = [];
        const r = R[cur], pk = locked && !right(PK[cur], r) ? { line: r.wrong, fix: r.fix } : PK[cur], good = right(PK[cur], r);
        if (tabs.length) drawTabs(p, C, tabs, cur, i => (locked ? (right(PK[i], R[i]) ? C.ok : C.bad) : i === cur ? C.brand : PK[i].line != null ? C.R : C.line));
        let y = tabs.length ? 52 : 12;
        p.textAlign(p.CENTER, p.CENTER); p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD);
        fitText(p, r.title || 'Toca el paso que tiene el error', W / 2, y + 8, W - 24, 15);
        y += 26;
        const lh = 40;
        r.steps.forEach((s, k) => {
          const sel = pk.line === k, x = 12, w = W - 24;
          const col = sel ? (locked ? C.ok : C.bad) : C.line;
          p.stroke(col); p.strokeWeight(sel ? 3 : 1.5); p.fill(sel ? C.bg : C.card); p.rect(x, y, w, lh, 9);
          p.noStroke(); p.fill(C.mute); p.textStyle(p.BOLD); p.textSize(11); p.text(k + 1, x + 14, y + lh / 2);
          p.fill(C.ink); p.textStyle(sel ? p.BOLD : p.NORMAL);
          const txt = sel && pk.fix != null ? r.fixes[pk.fix] : s;
          if (sel && pk.fix != null) { p.fill(locked ? C.ok : C.brand); p.textStyle(p.BOLD); }
          fitText(p, txt, x + w / 2 + 8, y + lh / 2, w - 44, 16);
          hits.push({ x, y, w, h: lh, line: k });
          y += lh + 6;
        });
        // Selector de la corrección
        y += 8;
        p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL);
        if (pk.line == null) { fitText(p, 'Primero señala la línea equivocada', W / 2, y + 20, W - 24, 13); return; }
        fitText(p, locked ? (good ? '¡Bien visto!' : 'El error y su corrección') : `¿Cómo debía quedar el paso ${pk.line + 1}?`, W / 2, y + 8, W - 24, 13);
        y += 22;
        // La corrección ocupa todo el ancho (cabe a 260 px); las flechas van debajo.
        const bw = 52, bh = 40, mid = { x: 12, y, w: W - 24, h: bh }, ay = y + bh + 8;
        [['‹', W / 2 - bw - 34, -1], ['›', W / 2 + 34, 1]].forEach(([s, x, d]) => {
          p.stroke(locked ? C.line : C.brand); p.strokeWeight(2); p.fill(C.card); p.rect(x, ay, bw, bh, 9);
          p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(22); p.text(s, x + bw / 2, ay + bh / 2 - 2);
          hits.push({ x, y: ay, w: bw, h: bh, step: d });
        });
        p.stroke(pk.fix != null ? (locked ? C.ok : C.brand) : C.line); p.strokeWeight(2); p.fill(C.card); p.rect(mid.x, mid.y, mid.w, mid.h, 9);
        p.noStroke(); p.fill(pk.fix != null ? C.ink : C.mute); p.textStyle(pk.fix != null ? p.BOLD : p.NORMAL);
        fitText(p, pk.fix != null ? r.fixes[pk.fix] : 'Usa ‹ › para elegir', mid.x + mid.w / 2, mid.y + mid.h / 2, mid.w - 12, 15);
        if (pk.fix != null) {
          const n = r.fixes.length, at = ORD[cur].indexOf(pk.fix);
          p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(11); p.text(`${at + 1} de ${n}`, W / 2, ay + bh / 2);
        }
      };

      p.mousePressed = () => {
        const x = p.mouseX, y = p.mouseY;
        const tb = tabs.findIndex(b => hitBox(b, x, y));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const h = hits.find(b => hitBox(b, x, y));
        if (!h) return;
        const pk = PK[cur];
        if (h.line != null) { if (pk.line !== h.line) { pk.line = h.line; pk.fix = null; } }
        else {
          const o = ORD[cur], at = pk.fix == null ? (h.step > 0 ? -1 : 0) : o.indexOf(pk.fix);
          pk.fix = o[(at + h.step + o.length) % o.length];
        }
        api.sfx?.tap?.(); update();
        return false;
      };
    }, aspectFor(host, (R.length > 1 ? 52 : 12) + 26 + 46 * Math.max(...R.map(r => r.steps.length)) + 8 + 22 + 40 + 8 + 40 + 12));

    return {
      loaded: m.ready,
      getState: () => ({ picks: PK.map(pk => ({ ...pk })) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, solve };
})();
;
//#archivo js/games/ari-escena-operar.js
// Juegos del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): bloques de diez, rectas,
// columnas, rectángulos, platos y cajas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo
// que se eligió. Armazones de figura-kit.js, conteo-escena.js (XG.cuenta) y proposiciones-escena.js (XG.renglones, XG.frases).
// Valor posicional y redondeo
//   op-bloques-arma     { n, dado }                  v { c, d, u }  centenas, decenas y unidades
//   op-escribe-numero   { frase: [renglones], metas, fichas, mira, ok }   cifras en su puesto (cinco puestos)
//   op-toca-valor       { cifra, vale, nums }        se tocan los números donde la cifra vale eso
//   op-signo-orden      { pares: [[a, b]], metas, fichas, mira, ok }      < > =
//   op-ubica-numero     { n, min, max, paso }        v { v }  el número en la recta
//   op-redondea-marca   { n, a, min, max }           v { v }  la marca a la que se redondea
//   op-se-redondea      { a, r, nums }               se tocan los que se redondean a r
//   op-lanza-redondeo   { tiros: [{ q, n, a, base }] }
//   op-estima-compra    XG.cuenta { precios: [[nombre, valor]], et, ops, metas, fichas, mira, ok }
// Sumar y restar
//   op-junta-bloques    { a, b }   v { d, u }        op-quita-bloques  { a, b }   v { d, u }
//   op-columna-suma     { a, b, metas, … }           op-columna-resta  { a, b, metas, … }
//   op-familia-cuentas  XG.frases                    op-ajusta-salto   { a, b, r }  v { k }
//   op-saltos-completar { pts: [4 números], metas, … }                    op-cuanto-falta   { tiros: [{ q, de, a }] }
// Multiplicar
//   op-rectangulo       { n }  v { c, f }            op-misma-cantidad  XG.frases
//   op-parte-rectangulo { a, corte: [x, y], metas }  op-cuadros-cuatro  { a: [d, u], b: [d, u], metas }
//   op-corre-lugares    { n, por }  v { k }          op-columna-producto { a, b, metas }
//   op-pareja-facil     XG.cuenta { nums }           op-tiro-total      { tiros: [{ q, f, c }] }
// Dividir
//   op-reparte-platos   { total, n, cosa }  v { q }  op-llena-cajas     { total, caja, cosa }  v { c }
//   op-arma-igualdad    { total, d, metas }          op-residuos-valen  { d, nums }
//   op-numero-escondido { d, c, r, max }  v { n }    op-division-larga  { D, d, metas }
//   op-que-sobra        XG.renglones                 op-saltos-resto    { tiros: [{ q, D, d }] }
// Orden de las operaciones
//   op-primero-toca     { expr, va: [k], mira, ok }  op-por-capas       XG.renglones { expr }
//   op-signos-recibo    { paga, n, precio, extra, metas }                 op-baldosas-potencia { cuenta, n, trampas }  v { s }
//   op-pon-signos       { nums, meta, metas }        op-mismo-valor     XG.frases
//   op-tiro-orden       { tiros: [{ q, e, r, err }] }
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');           // 25 000
  const mt = n => mil(n).replace(/ /g, '\\,');                                // lo mismo en TeX
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, aviso: avisa, bien: p => p.ok, texto: p => p.metas.join(', '), ...d }); ariGuia(nombre, 'rotula'); };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };
  // Piezas: una barra vale 10 y un cuadrito vale 1.
  const barra = (K, x, y, h, cls = 'fa', w = 7) => K.r(x, y, w, h, cls, 1) + Array.from({ length: 9 }, (_, i) => K.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lm')).join('');
  const equis = (K, x, y, w, h) => K.l(x, y, x + w, y + h, 'lf gr') + K.l(x + w, y, x, y + h, 'lf gr');

  // ================================================================================================ valor posicional y redondeo
  const vale = v => 100 * v.c + 10 * v.d + v.u;
  figura('op-bloques-arma', {
    ini: () => ({ c: 0, d: 0, u: 0 }),
    manijas: () => [{ k: 'c', min: 0, max: 9, paso: 1, et: 'placas de cien' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'barras de diez' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'cuadritos sueltos' }],
    ok: (v, p) => v.c === Math.floor(p.n / 100) && v.d === Math.floor(p.n / 10) % 10 && v.u === p.n % 10,
    sol: p => ({ c: Math.floor(p.n / 100), d: Math.floor(p.n / 10) % 10, u: p.n % 10 }),
    texto: p => `${Math.floor(p.n / 100)} centenas, ${Math.floor(p.n / 10) % 10} decenas y ${p.n % 10} unidades: $${p.n}$`,
    alto: () => 290, ms: 1200, pie: 'Mueve las tres perillas.',
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i < R(v.c); i++) { const x = 8 + (i % 5) * 40, y = 10 + Math.floor(i / 5) * 40; h += K.r(x, y, 34, 34, 'fg', 2) + [1, 2, 3].map(j => K.l(x + j * 8.5, y, x + j * 8.5, y + 34, 'lm') + K.l(x, y + j * 8.5, x + 34, y + j * 8.5, 'lm')).join(''); }
      for (let i = 0; i < R(v.d); i++) h += barra(K, 214 + i * 9.5, 10, 74, 'fa', 6);
      for (let i = 0; i < R(v.u); i++) h += K.r(305 + (i % 3) * 11, 10 + Math.floor(i / 3) * 12, 8, 8, 'ff', 1);
      h += K.t(104, 108, 'cientos', 's tg') + K.t(254, 108, 'dieces', 's ta') + K.t(318, 108, 'unos', 's tf');
      const n = R(v.c) * 100 + R(v.d) * 10 + R(v.u);
      return h + K.f(f, K.t(170, 138, `${R(v.c) * 100} + ${R(v.d) * 10} + ${R(v.u)} = ${mil(n)}`, `b ${n === p.n ? 'to' : 'tg'}`));
    },
    lee: v => `$${v.c * 100} + ${v.d * 10} + ${v.u} = ${mt(vale(v))}$`,
    aviso: (v, p) => p.trampas?.[vale(v)] || `Armaste ${mil(vale(v))}: es ${vale(v) > p.n ? 'más' : 'menos'} de lo pedido. Diez barras de diez se cambian por una placa de cien.`,
    bien: v => `${v.c} centenas, ${v.d} decenas y ${v.u} unidades son ${mil(vale(v))}.`,
  });

  const PUESTOS = [['dec.', 'de mil'], ['unid.', 'de mil'], ['', 'cent.'], ['', 'dec.'], ['', 'unid.']];
  rotula('op-escribe-numero', {
    slots: () => [0, 1, 2, 3, 4].map(i => ({ x: 46 + i * 62, y: 112, w: 50, h: 42 })), alto: () => 140, texto: p => p.metas.join(''),
    fondo: (K, p, f) => p.frase.map((t, i) => K.t(170, 20 + i * 22, t, 'ta')).join('') + PUESTOS.map(([a, b], i) => K.t(46 + i * 62, 68, a, 's tm') + K.t(46 + i * 62, 83, b, 's tm')).join('')
      + K.f(f, K.l(145, 62, 145, 138, 'la d')),
  });

  const veces = (n, c, v) => Math.floor(n / (v / c)) % 10 === c;
  marca('op-toca-valor', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 68 + Math.floor(i / 3) * 60, mil(p.nums[i]), 'b'), alto: p => 36 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `¿Dónde el ${p.cifra} vale ${mil(p.vale)}?`, 'ta'), sol: p => idx(p.nums.length, i => veces(p.nums[i], p.cifra, p.vale)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !veces(p.nums[k], p.cifra, p.vale));
      return i < 0 ? `Falta otro: busca el ${p.cifra} contando los puestos desde la derecha.` : `En ${mil(p.nums[i])} el ${p.cifra} no vale ${mil(p.vale)}: cuenta su puesto desde la derecha.`;
    },
    bien: p => `En todos esos, el ${p.cifra} está en el puesto que lo hace valer ${mil(p.vale)}.`, texto: p => p.nums.filter(n => veces(n, p.cifra, p.vale)).map(mil).join('; '), pie: 'Toca todos los que cumplen.',
  });

  rotula('op-signo-orden', {
    slots: p => p.pares.map((_, i) => ({ x: 170, y: 32 + i * 54, w: 50, h: 42 })), alto: p => p.pares.length * 54 + 8,
    texto: p => p.pares.map(([a, b], i) => `${a} ${p.metas[i]} ${b}`).join('; '),
    fondo: (K, p, f) => p.pares.map(([a, b], i) => K.t(134, 38 + i * 54, a, 'b', 'end') + K.t(206, 38 + i * 54, b, 'b', 'start') + K.f(f, K.l(40, 58 + i * 54, 300, 58 + i * 54, 'ls'))).join(''),
  });

  const rx = (v, p) => 30 + (v - p.min) / (p.max - p.min) * 280;
  const recta = (K, p, y, paso, rot) => {
    let h = K.l(18, y, 322, y, 'lm');
    for (let q = p.min; q <= p.max; q += paso) h += K.l(rx(q, p), y - 7, rx(q, p), y + 7, 'lm') + (rot(q) ? K.t(rx(q, p), y + 30, mil(q), 's') : '');
    return h;
  };
  figura('op-ubica-numero', {
    ini: p => ({ v: p.min }),
    manijas: p => [{ k: 'v', min: p.min, max: p.max, paso: p.paso, en: v => [rx(v.v, p), 90], de: x => p.min + (x - 30) / 280 * (p.max - p.min) }],
    ok: (v, p) => v.v === p.n, sol: p => ({ v: p.n }),
    texto: p => `$${mt(p.n)}$ queda ${(p.n - p.min) / p.paso} marcas después de $${mt(p.min)}$`,
    alto: () => 168, ms: 1200, pie: 'Arrastra el punto que brilla.',
    dib(v, K, p, f) {
      let h = K.t(170, 30, `Ubica el ${mil(p.n)}`, 'b ta') + recta(K, p, 90, p.paso, q => q === p.min || q === p.max);
      if (f > 0) {
        const x = rx(p.min, p) + (rx(v.v, p) - rx(p.min, p)) * Math.min(1, f), bien = v.v === p.n;
        h += K.l(rx(p.min, p), 66, x, 66, `${bien ? 'lo' : 'lg'} gr`);
        if (f >= 1) h += K.t(Math.max(62, Math.min(278, rx(v.v, p))), 152, `ahí va el ${mil(v.v)}`, `s ${bien ? 'to' : 'tg'}`);
      }
      return h;
    },
    aviso: (v, p) => `Ahí está el ${mil(v.v)}, ${v.v < p.n ? 'antes' : 'después'} de lo pedido. Mira cuánto vale cada marca entre ${mil(p.min)} y ${mil(p.max)}.`,
    bien: (v, p) => `Cada marca vale ${mil(p.paso)}: contando desde ${mil(p.min)} se llega a ${mil(p.n)}.`,
  });

  const red = (n, a) => Math.floor((n + a / 2) / a) * a;
  figura('op-redondea-marca', {
    ini: p => ({ v: p.min }),
    manijas: p => [{ k: 'v', min: p.min, max: p.max, paso: p.a, en: v => [rx(v.v, p), 94], de: x => p.min + (x - 30) / 280 * (p.max - p.min) }],
    ok: (v, p) => v.v === red(p.n, p.a), sol: p => ({ v: red(p.n, p.a) }),
    texto: p => `$${mt(p.n)} \\approx ${mt(red(p.n, p.a))}$`,
    alto: () => 170, ms: 1200, pie: 'Arrastra el punto hasta la marca.',
    dib(v, K, p, f) {
      const x = rx(p.n, p);
      let h = recta(K, p, 94, p.a, () => true) + K.t(Math.max(40, Math.min(300, x)), 28, mil(p.n), 'b tg') + K.l(x, 38, x, 80, 'lg') + K.c(x, 80, 4, 'fG');
      if (f > 0) {
        const bien = v.v === red(p.n, p.a);
        h += K.l(x, 60, x + (rx(v.v, p) - x) * Math.min(1, f), 60, `${bien ? 'lo' : 'lf'} gr`);
        if (f >= 1) h += K.t(170, 154, `de ${mil(p.n)} a ${mil(v.v)} hay ${mil(Math.abs(p.n - v.v))}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso: (v, p) => `Hasta ${mil(v.v)} hay ${mil(Math.abs(p.n - v.v))} de distancia. Hay una marca más cercana a ${mil(p.n)}.`,
    bien: (v, p) => `${mil(v.v)} es la marca más cercana: está a solo ${mil(Math.abs(p.n - v.v))} de ${mil(p.n)}.`,
  });

  marca('op-se-redondea', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 68 + Math.floor(i / 3) * 60, mil(p.nums[i]), 'b'), alto: p => 36 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `Los que se redondean a ${mil(p.r)}`, 'ta'), sol: p => idx(p.nums.length, i => red(p.nums[i], p.a) === p.r),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && red(p.nums[k], p.a) !== p.r);
      return i < 0 ? 'Falta alguno: mira también los que están por encima, sin llegar a la mitad.' : `El ${mil(p.nums[i])} se redondea a ${mil(red(p.nums[i], p.a))}, no a ${mil(p.r)}.`;
    },
    bien: p => `Todos esos están más cerca de ${mil(p.r)} que de las otras marcas, o justo en la mitad de abajo.`, texto: p => p.nums.filter(n => red(n, p.a) === p.r).map(mil).join('; '), pie: 'Toca todos los que cumplen.',
  });

  tiros('op-lanza-redondeo', {
    perilla: t => ({ et: 'Marca', min: 0, max: 10, cara: v => (t.a >= 1000 ? `${v}` : `${t.base + v * t.a}`), lee: v => mil(t.base + v * t.a) }),   // en los miles la ficha dice cuántos miles
    meta: t => (red(t.n, t.a) - t.base) / t.a, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 30 + (q - t.base) / (10 * t.a) * 280, y = 104, r = red(t.n, t.a);
      let h = K.l(18, y, 322, y, 'lm');
      for (let k = 0; k <= 10; k++) h += K.l(X(t.base + k * t.a), y - 6, X(t.base + k * t.a), y + 6, 'lm');
      h += K.t(30, y + 28, mil(t.base), 's') + K.t(310, y + 28, mil(t.base + 10 * t.a), 's') + K.c(X(t.n), y, 5, 'fG') + K.t(Math.max(40, Math.min(300, X(t.n))), 24, mil(t.n), 'b tg') + K.l(X(t.n), 34, X(t.n), y - 8, 'lm d');
      if (v != null) {
        const x2 = X(t.base + v * t.a), bx = X(t.n) + (x2 - X(t.n)) * f, by = y - 52 * Math.sin(Math.PI * f), bien = t.base + v * t.a === r;
        h += K.c(bx, by, 8, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 145, `cae en ${mil(t.base + v * t.a)}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => `Hasta ${mil(t.base + v * t.a)} hay ${mil(Math.abs(t.n - t.base - v * t.a))}: no es la marca que manda la regla del redondeo.`,
    cuenta: t => `$${mt(t.n)} \\approx ${mt(red(t.n, t.a))}$`, pie: 'Estira hasta la marca y suelta: la bola salta.',
  });

  XG.cuenta('op-estima-compra', 70, (K, p, f) => p.precios.map(([n, v], i) => {
    const x = 170 + (i - (p.precios.length - 1) / 2) * 108;
    return K.r(x - 50, 8, 100, 52, 'fc', 8) + K.t(x, 28, n, 's tm') + K.t(x, 50, `$ ${v}`, 'ta') + K.f(f, K.l(x - 40, 66, x + 40, 66, 'la'));
  }).join(''));
  ariGuia('op-estima-compra', 'rotula');

  // ================================================================================================== sumar y restar
  const grupo = (K, x0, n, y = 22) => {
    let h = '';
    for (let i = 0; i < Math.floor(n / 10); i++) h += barra(K, x0 + i * 10, y, 42, 'fa', 7);
    for (let i = 0; i < n % 10; i++) h += K.r(x0 + 96 + (i % 3) * 12, y + Math.floor(i / 3) * 13, 9, 9, 'ff', 1);
    return h;
  };
  const piezas = (K, d, u, y, cd, cu) => {
    let h = '';
    for (let i = 0; i < d; i++) h += barra(K, 18 + i * 13, y, 46, cd, 9);
    for (let i = 0; i < u; i++) h += K.r(156 + (i % 10) * 17, y + 4 + Math.floor(i / 10) * 22, 13, 13, cu, 2);
    return h;
  };
  const dosPerillas = () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'barras de diez' }, { k: 'u', min: 0, max: 19, paso: 1, et: 'cuadritos sueltos' }];
  figura('op-junta-bloques', {
    ini: () => ({ d: 0, u: 0 }), manijas: dosPerillas,
    ok: (v, p) => v.u <= 9 && 10 * v.d + v.u === p.a + p.b, sol: p => ({ d: Math.floor((p.a + p.b) / 10), u: (p.a + p.b) % 10 }),
    texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 280, ms: 1300, pie: 'Arma el total abajo.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u);
      let h = K.t(70, 14, `${p.a}`, 'ta') + K.t(240, 14, `${p.b}`, 'tf') + grupo(K, 16, p.a) + grupo(K, 186, p.b) + K.l(170, 8, 170, 70, 'lm d') + K.t(170, 92, 'tu total', 's tm') + piezas(K, d, u, 102, 'fg', 'fg');
      return h + K.f(f, K.t(170, 172, `${10 * d} + ${u} = ${10 * d + u}`, `b ${u <= 9 && 10 * d + u === p.a + p.b ? 'to' : 'tg'}`));
    },
    lee: v => `$${10 * v.d} + ${v.u} = ${10 * v.d + v.u}$`,
    aviso: (v, p) => (v.u > 9 ? 'Quedaron 10 o más cuadritos sueltos: cambia diez de ellos por una barra.'
      : `Tu total vale ${10 * v.d + v.u}: ${10 * v.d + v.u > p.a + p.b ? 'sobran piezas' : 'faltan piezas. Revisa la barra que sale al juntar los cuadritos'}.`),
    bien: (v, p) => `${p.a % 10} + ${p.b % 10} = ${p.a % 10 + p.b % 10} cuadritos: diez se vuelven una barra. Total ${p.a + p.b}.`,
  });

  figura('op-quita-bloques', {
    ini: () => ({ d: 0, u: 0 }), manijas: dosPerillas,
    ok: (v, p) => v.u <= 9 && 10 * v.d + v.u === p.a - p.b, sol: p => ({ d: Math.floor((p.a - p.b) / 10), u: (p.a - p.b) % 10 }),
    texto: p => `$${p.a} - ${p.b} = ${p.a - p.b}$`, alto: () => 280, ms: 1500, pie: 'Arma abajo lo que queda.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), au = p.a % 10, bu = p.b % 10, presta = f > 0.4 && au < bu;
      const td = Math.floor(p.a / 10) - (presta ? 1 : 0), tu = au + (presta ? 10 : 0);
      let h = K.t(170, 16, `Hay ${p.a} y se quitan ${p.b}`, 'ta') + piezas(K, td, tu, 24, 'fa', 'fa');
      if (presta) h += K.t(240, 78, 'una barra rota', 's tg');
      if (f >= 0.7) {
        for (let i = 0; i < Math.floor(p.b / 10); i++) h += equis(K, 18 + (td - 1 - i) * 13, 36, 9, 22);
        for (let i = 0; i < bu; i++) { const j = tu - 1 - i; h += equis(K, 156 + (j % 10) * 17, 28 + Math.floor(j / 10) * 22, 13, 13); }
      }
      h += K.t(170, 92, 'queda', 's tm') + piezas(K, d, u, 102, 'fg', 'fg');
      return h + K.f(f * 2 - 1, K.t(170, 172, `quedan ${p.a - p.b}`, `b ${u <= 9 && 10 * d + u === p.a - p.b ? 'to' : 'tg'}`));
    },
    lee: v => `$${10 * v.d} + ${v.u} = ${10 * v.d + v.u}$`,
    aviso(v, p) {
      const n = 10 * v.d + v.u, alreves = 10 * (Math.floor(p.a / 10) - Math.floor(p.b / 10)) + Math.abs(p.a % 10 - p.b % 10);
      if (v.u > 9) return 'Quedaron 10 o más cuadritos sueltos: cambia diez de ellos por una barra.';
      if (n === alreves && p.a % 10 < p.b % 10) return `Restaste la cifra pequeña de la grande: hay ${p.a % 10} sueltos y toca quitar ${p.b % 10}. Rompe una barra.`;
      return `Dejaste ${n}: ${n > p.a - p.b ? 'quedan piezas de más' : 'se quitaron piezas de más'}.`;
    },
    bien: (v, p) => `Después de quitar ${p.b} a ${p.a} quedan ${v.d} barras y ${v.u} cuadritos.`,
  });

  rotula('op-columna-suma', {
    slots: () => [{ x: 205, y: 34, w: 40, h: 34 }, { x: 150, y: 34, w: 40, h: 34 }, { x: 150, y: 164, w: 46, h: 40 }, { x: 205, y: 164, w: 46, h: 40 }, { x: 260, y: 164, w: 46, h: 40 }],
    alto: () => 210, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`,
    fondo(K, p, f) {
      const a = String(p.a), b = String(p.b);
      return K.t(62, 39, 'llevo', 's tm') + [0, 1, 2].map(i => K.t(150 + i * 55, 86, a[i], 'b') + K.t(150 + i * 55, 114, b[i], 'b') + K.t(150 + i * 55, 204, ['cent.', 'dec.', 'unid.'][i], 's tm')).join('')
        + K.t(100, 114, '+', 'b') + K.l(88, 128, 292, 128) + K.f(f, K.ar(248, 70, 224, 52, 'la') + K.ar(193, 70, 169, 52, 'la'));
    },
  });

  rotula('op-columna-resta', {
    slots: () => [{ x: 150, y: 64, w: 50, h: 38 }, { x: 210, y: 64, w: 50, h: 38 }, { x: 270, y: 64, w: 50, h: 38 }, { x: 150, y: 150, w: 50, h: 38 }, { x: 210, y: 150, w: 50, h: 38 }, { x: 270, y: 150, w: 50, h: 38 }],
    alto: () => 194, texto: p => `$${p.a} - ${p.b} = ${p.a - p.b}$`,
    fondo(K, p, f) {
      const a = String(p.a), b = String(p.b);
      return [0, 1, 2].map(i => K.t(150 + i * 60, 30, a[i], 'b') + K.t(150 + i * 60, 112, b[i], 'b') + K.t(150 + i * 60, 190, ['cent.', 'dec.', 'unid.'][i], 's tm')).join('')
        + K.t(62, 69, 'cambio', 's tm') + K.t(62, 155, 'quedan', 's tm') + K.t(100, 112, '−', 'b') + K.l(88, 124, 302, 124) + K.f(f, [150, 210, 270].map(x => K.l(x - 12, 32, x + 12, 14, 'lg')).join(''));
    },
  });

  XG.frases('op-familia-cuentas'); ariGuia('op-familia-cuentas', 'marca');

  const ax = k => 220 + k * 14;
  figura('op-ajusta-salto', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, en: v => [ax(v.k), 112], de: x => (x - 220) / 14 }],
    ok: (v, p) => v.k === p.b - p.r, sol: p => ({ k: p.b - p.r }),
    texto: p => `$${p.a} + ${p.r} ${p.b < p.r ? '-' : '+'} ${Math.abs(p.b - p.r)} = ${p.a + p.b}$`,
    alto: () => 184, ms: 1300, pie: 'Arrastra el punto: un paso por marca.',
    dib(v, K, p, f) {
      let h = K.t(170, 18, `${p.a} + ${p.b}`, 'b ta') + K.l(20, 112, 320, 112, 'lm');
      for (let k = -6; k <= 6; k++) h += K.l(ax(k), 106, ax(k), k ? 118 : 126, k ? 'lm' : 'lg gr');
      h += `<path class="xl la" d="M40 106 Q130 28 220 106"/>` + K.t(130, 56, `+ ${p.r}`, 'ta') + K.c(40, 112, 5, 'fA') + K.t(40, 142, p.a, 's') + K.t(220, 142, p.a + p.r, 's tg');
      if (f > 0) {
        const x = 220 + (ax(v.k) - 220) * Math.min(1, f), bien = v.k === p.b - p.r;
        h += `<path class="xl ${bien ? 'lo' : 'lf'}" d="M220 104 Q${K.n((220 + x) / 2)} 66 ${K.n(x)} 104"/>`;
        if (f >= 1) h += K.t(170, 172, `caes en ${p.a + p.r + v.k}`, `b ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso(v, p) {
      const k = p.b - p.r;
      if (!v.k) return `Quedaste en ${p.a} + ${p.r}, pero había que sumar ${p.b}. Falta corregir.`;
      if (Math.sign(v.k) !== Math.sign(k)) return `${p.b} es ${k < 0 ? 'menos' : 'más'} que ${p.r}: la corrección va hacia el otro lado.`;
      return `El lado es el correcto, pero entre ${p.b} y ${p.r} no hay ${Math.abs(v.k)} de diferencia.`;
    },
    bien: (v, p) => `Saltar ${p.r} y ${p.b < p.r ? 'devolverse' : 'avanzar'} ${Math.abs(v.k)} es lo mismo que sumar ${p.b}.`,
  });

  const PX = [32, 112, 212, 308];
  rotula('op-saltos-completar', {
    slots: () => [{ x: 72, y: 38, w: 54, h: 38 }, { x: 162, y: 38, w: 54, h: 38 }, { x: 260, y: 38, w: 54, h: 38 }, { x: 214, y: 168, w: 70, h: 40 }],
    alto: () => 196, texto: p => `$${mt(p.pts[3])} - ${mt(p.pts[0])} = ${p.metas[3]}$`,
    fondo(K, p, f) {
      let h = K.l(16, 102, 324, 102, 'lm');
      for (let i = 0; i < 3; i++) h += `<path class="xl la" d="M${PX[i]} 96 Q${(PX[i] + PX[i + 1]) / 2} 52 ${PX[i + 1]} 96"/>`;
      h += p.pts.map((n, i) => K.c(PX[i], 102, 5, i === 0 ? 'fA' : i === 3 ? 'fG' : 'fM') + K.t(PX[i], 128, mil(n), 's')).join('');
      return h + K.t(170, 173, 'los tres saltos suman', 's tm', 'end') + K.f(f, K.l(32, 142, 32 + 276 * f, 142, 'lo gr'));
    },
  });

  tiros('op-cuanto-falta', {
    perilla: () => ({ et: 'Cuánto avanza', min: 0, max: 60, cara: v => `${v}`, lee: v => `avanza ${v}` }), meta: t => t.a - t.de, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 24 + (q - t.de) / 62 * 292, y = 100;
      let h = K.l(14, y, 328, y, 'lm') + K.c(X(t.de), y, 6, 'fA') + K.t(X(t.de), y + 28, t.de, 's ta') + K.l(X(t.a), 48, X(t.a), y + 8, 'lg gr') + K.p([[X(t.a), 48], [X(t.a) - 22, 56], [X(t.a), 64]], 'fg') + K.t(X(t.a), y + 28, t.a, 's tg');
      if (v != null) {
        const x = X(t.de + v * f), bien = t.de + v === t.a;
        h += `<path class="xl ${f >= 1 && !bien ? 'lf' : 'la'}" d="M${K.n(X(t.de))} ${y - 8} Q${K.n((X(t.de) + x) / 2)} 20 ${K.n(x)} ${y - 8}"/>` + K.c(x, y - 8, 7, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 148, `${t.de} + ${v} = ${t.de + v}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => t.e?.[v] || `${t.de} + ${v} llega a ${t.de + v}: ${t.de + v > t.a ? `se pasa de ${t.a}` : `todavía no llega a ${t.a}`}.`,
    cuenta: t => `$${t.a} - ${t.de} = ${t.a - t.de}$`, pie: 'Estira lo que falta y suelta: la ficha salta.',
  });

  // ================================================================================================== multiplicar
  const CX = 44, CY = 30, U = 24;
  figura('op-rectangulo', {
    ini: () => ({ c: 1, f: 1 }),
    manijas: () => [{ k: ['c', 'f'], min: [1, 1], max: [10, 10], paso: [1, 1], r: 11, en: v => [CX + v.c * U, CY + v.f * U], de: (x, y) => [(x - CX) / U, (y - CY) / U] }],
    ok: (v, p) => v.c * v.f === p.n && v.c > v.f,
    sol(p) { for (let f = 1; f <= 10; f++) { const c = p.n / f; if (Number.isInteger(c) && c <= 10 && c > f) return { c, f }; } return null; },
    texto(p) { const s = this.sol(p) || { c: 0, f: 0 }; return `$${s.f} \\times ${s.c} = ${p.n}$`; },
    alto: () => 290, ms: 1300, pie: 'Arrastra la esquina que brilla.',
    dib(v, K, p, f) {
      const c = R(v.c), r = R(v.f), bien = c * r === p.n && c > r;
      let h = '';
      for (let i = 0; i <= 10; i++) h += K.l(CX + i * U, CY, CX + i * U, CY + 240, 'ls') + K.l(CX, CY + i * U, CX + 240, CY + i * U, 'ls');
      for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) h += K.r(CX + i * U + 2, CY + j * U + 2, U - 4, U - 4, f > j / r && f > 0 ? (bien ? 'fo' : 'ff') : 'fa', 4);
      return h + K.t(170, 20, f >= 1 ? `${r} filas de ${c} = ${r * c}` : `filas: ${r} · en cada una: ${c}`, f >= 1 ? `b ${bien ? 'to' : 'tg'}` : 'ta');
    },
    aviso: (v, p) => (v.c * v.f !== p.n ? `Tienes ${v.f} filas de ${v.c}: son ${v.c * v.f} cuadros, y deben ser ${p.n}.` : 'Son los cuadros justos, pero debe haber más en cada fila que filas.'),
    bien: (v, p) => `${v.f} filas de ${v.c} son ${p.n}: ${v.f} × ${v.c} = ${p.n}.`,
  });

  XG.frases('op-misma-cantidad'); ariGuia('op-misma-cantidad', 'marca');

  const anchos = p => { const a = R(260 * p.corte[0] / (p.corte[0] + p.corte[1])); return [a, 260 - a]; };
  rotula('op-parte-rectangulo', {
    slots: p => { const [w1, w2] = anchos(p); return [{ x: 46 + w1 / 2, y: 78, w: 66, h: 40 }, { x: 46 + w1 + w2 / 2, y: 78, w: Math.min(56, w2 - 8), h: 40 }, { x: 220, y: 156, w: 76, h: 40 }]; },
    alto: () => 184, texto: p => `$${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}$`,
    fondo(K, p, f) {
      const [w1, w2] = anchos(p);
      return K.r(46, 42, w1, 72, 'fa', 4) + K.r(46 + w1, 42, w2, 72, 'fg', 4) + K.t(46 + w1 / 2, 30, p.corte[0], 'ta') + K.t(46 + w1 + w2 / 2, 30, p.corte[1], 'tg') + K.t(24, 84, p.a, 'b')
        + K.t(172, 161, 'las dos partes juntas', 's tm', 'end') + K.f(f, K.l(46, 126, 46 + 260 * f, 126, 'lo gr'));
    },
  });

  rotula('op-cuadros-cuatro', {
    slots: () => [{ x: 145, y: 76, w: 72, h: 40 }, { x: 276, y: 76, w: 60, h: 40 }, { x: 145, y: 134, w: 72, h: 40 }, { x: 276, y: 134, w: 60, h: 40 }, { x: 244, y: 200, w: 84, h: 40 }],
    alto: () => 228, texto: p => `$${p.metas.slice(0, 4).join(' + ')} = ${p.metas[4]}$`,
    fondo(K, p, f) {
      const [ad, au] = p.a, [bd, bu] = p.b;
      return K.r(60, 46, 170, 60, 'fa', 4) + K.r(236, 46, 80, 60, 'fg', 4) + K.r(60, 110, 170, 48, 'fg', 4) + K.r(236, 110, 80, 48, 'ff', 4)
        + K.t(145, 32, ad, 'b ta') + K.t(276, 32, au, 'b tg') + K.t(34, 82, bd, 'b ta') + K.t(34, 140, bu, 'b tg')
        + K.t(192, 205, 'los cuatro juntos', 's tm', 'end') + K.f(f, K.l(60, 168, 60 + 256 * f, 168, 'lo gr'));
    },
  });

  const PL = ['c. mil', 'd. mil', 'u. mil', 'cien', 'dec.', 'unid.'], lx = i => 35 + i * 54;
  const ceros = p => Math.round(Math.log10(p.por));
  figura('op-corre-lugares', {
    ini: () => ({ k: 0 }), manijas: () => [{ k: 'k', min: 0, max: 4, paso: 1, et: 'puestos que se corren' }],
    ok: (v, p) => v.k === ceros(p), sol: p => ({ k: ceros(p) }),
    texto: p => `$${p.n} \\times ${mt(p.por)} = ${mt(p.n * p.por)}$`, alto: () => 214, ms: 1200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), s = String(p.n), bien = k === ceros(p);
      let h = K.t(170, 16, `${p.n} × ${mil(p.por)}`, 'ta') + K.t(8, 40, 'antes', 's tm', 'start');
      for (let i = 0; i < 6; i++) h += K.r(lx(i) - 23, 48, 46, 32, 'fc', 5) + K.r(lx(i) - 23, 104, 46, 32, 'fc d', 5) + K.t(lx(i), 96, PL[i], 's tm');
      for (let j = 0; j < s.length; j++) { const d = s[s.length - 1 - j]; h += K.t(lx(5 - j), 70, d, 'b') + K.t(lx(5 - j - k), 126, d, 'b ta'); }
      if (f > 0) {
        for (let j = 0; j < k; j++) h += K.f(f, K.t(lx(5 - j), 126, '0', 'b tg'));
        if (f >= 1) h += K.t(170, 156, `= ${mil(p.n * 10 ** k)}`, `b ${bien ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: v => `corren $${v.k}$ puestos`,
    aviso: (v, p) => `${v.k < ceros(p) ? 'Se corrió muy poco' : 'Se corrió demasiado'}: mira cuántos ceros tiene ${mil(p.por)}; cada uno sube las cifras un puesto.`,
    bien: (v, p) => `Por ${mil(p.por)} las cifras suben ${v.k} ${v.k === 1 ? 'puesto' : 'puestos'} y los huecos se llenan con ceros.`,
  });

  rotula('op-columna-producto', {
    slots: () => [{ x: 200, y: 90, w: 96, h: 38 }, { x: 200, y: 134, w: 96, h: 38 }, { x: 200, y: 190, w: 96, h: 40 }],
    alto: () => 218, texto: p => `$${p.metas[0].replace(/ /g, '\\,')} + ${p.metas[1].replace(/ /g, '\\,')} = ${p.metas[2].replace(/ /g, '\\,')}$`,
    fondo(K, p, f) {
      const u = p.b % 10, d = p.b - u;
      return K.t(238, 24, p.a, 'b', 'end') + K.t(238, 48, `× ${p.b}`, 'b', 'end') + K.l(146, 60, 254, 60) + K.t(134, 95, `${p.a} × ${u}`, '', 'end') + K.t(134, 139, `${p.a} × ${d}`, '', 'end')
        + K.l(146, 162, 254, 162) + K.t(134, 195, 'total', 's tm', 'end') + K.f(f, K.t(258, 95, 'unidades', 's tm', 'start') + K.t(258, 139, 'decenas', 's tm', 'start'));
    },
  });

  XG.cuenta('op-pareja-facil', 66, (K, p, f) => p.nums.map((n, i) => K.r(48 + i * 90, 12, 64, 40, i === 1 ? 'fg' : 'fa', 8) + K.t(80 + i * 90, 39, n, 'b') + (i ? K.t(35 + i * 90, 39, '×', 'b') : '')).join('') + K.f(f, K.l(48, 60, 48 + 244 * f, 60, 'lo gr')));
  ariGuia('op-pareja-facil', 'rotula');

  tiros('op-tiro-total', {
    perilla: () => ({ et: 'Total', min: 0, max: 50, cara: v => `${v * 10}`, lee: v => `${v * 10}` }), meta: t => t.f * t.c / 10, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 20 + n / 500 * 300;
      let h = K.t(320, 20, `${t.f} filas de ${t.c}`, 'ta', 'end');
      for (let i = 0; i < t.f; i++) h += K.r(20, 10 + i * 10, t.c * 2, 7, 'fa', 2);
      h += K.r(20, 112, 300, 22, 'fc', 5);
      for (let n = 0; n <= 500; n += 100) h += K.l(X(n), 134, X(n), 140, 'lm') + K.t(X(n), 156, n, 's tm');
      if (v != null) {
        const bien = v * 10 === t.f * t.c;
        h += K.r(20, 114, (X(v * 10) - 20) * f, 18, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fg', 4);
        if (f >= 1) h += K.l(X(t.f * t.c), 100, X(t.f * t.c), 142, 'lg gr d') + K.t(320, 96, `tu total: ${v * 10}`, `s ${bien ? 'to' : 'tf'}`, 'end');
      }
      return h;
    },
    falla: (t, v) => t.e?.[v * 10] || `${v * 10} ${v * 10 > t.f * t.c ? 'es más' : 'es menos'} que ${t.f} grupos de ${t.c}.`,
    cuenta: t => `$${t.f} \\times ${t.c} = ${t.f * t.c}$`, pie: 'Estira hasta el total y suelta.',
  });

  // ================================================================================================== dividir
  figura('op-reparte-platos', {
    ini: () => ({ q: 0 }), manijas: () => [{ k: 'q', min: 0, max: 10, paso: 1, et: 'en cada plato' }],
    ok: (v, p) => v.q === Math.floor(p.total / p.n), sol: p => ({ q: Math.floor(p.total / p.n) }),
    texto: p => `$${p.total} = ${p.n} \\times ${Math.floor(p.total / p.n)} + ${p.total % p.n}$`, alto: () => 226, ms: 1200, pie: 'Pon la misma cantidad en cada plato.',
    dib(v, K, p, f) {
      const q = R(v.q), w = 308 / p.n, resto = p.total - p.n * q, bien = q === Math.floor(p.total / p.n);
      let h = K.t(170, 16, `${p.total} ${p.cosa} en ${p.n} platos`, 'ta');
      for (let i = 0; i < p.n; i++) {
        const x = 16 + i * w + w / 2;
        h += K.r(x - w / 2 + 3, 28, w - 6, 106, 'fc', 12);
        for (let j = 0; j < q; j++) h += K.c(x + (j % 2 ? 10 : -10), 40 + Math.floor(j / 2) * 20, 8, 'fg');
      }
      if (f > 0) {
        if (resto >= 0) { for (let j = 0; j < Math.min(resto, 30); j++) h += K.f(f, K.c(18 + j * 10.4, 146, 4.5, 'fF')); h += K.f(f, K.t(170, 164, `sobran ${resto}`, `s ${bien ? 'to' : 'tf'}`)); }
        else h += K.f(f, K.t(170, 156, `faltan ${-resto}: no alcanza`, 's tf'));
      }
      return h;
    },
    lee: v => `$${v.q}$ en cada plato`,
    aviso: (v, p) => (p.n * v.q > p.total ? `Con ${v.q} en cada plato se necesitan ${p.n * v.q} y solo hay ${p.total}.` : `Sobran ${p.total - p.n * v.q}: todavía alcanza para dar uno más a cada plato.`),
    bien: (v, p) => `${v.q} en cada plato y sobran ${p.total % p.n}: ya no alcanza para otra vuelta.`,
  });

  figura('op-llena-cajas', {
    ini: () => ({ c: 0 }), manijas: () => [{ k: 'c', min: 0, max: 10, paso: 1, et: 'cajas llenas' }],
    ok: (v, p) => v.c === Math.floor(p.total / p.caja), sol: p => ({ c: Math.floor(p.total / p.caja) }),
    texto: p => `$${p.total} = ${p.caja} \\times ${Math.floor(p.total / p.caja)} + ${p.total % p.caja}$`, alto: () => 236, ms: 1200, pie: 'Elige cuántas cajas se llenan.',
    dib(v, K, p, f) {
      const c = R(v.c), resto = p.total - p.caja * c, bien = c === Math.floor(p.total / p.caja), cols = Math.ceil(p.caja / 2);
      let h = K.t(170, 16, `${p.total} ${p.cosa}, cajas de ${p.caja}`, 'ta');
      for (let i = 0; i < c; i++) {
        const x = 14 + (i % 5) * 64, y = 28 + Math.floor(i / 5) * 46;
        h += K.r(x, y, 56, 38, 'fc', 6);
        for (let j = 0; j < p.caja; j++) h += K.c(x + 28 + ((j % cols) - (cols - 1) / 2) * Math.min(14, 48 / cols), y + 11 + Math.floor(j / cols) * 16, Math.min(6, 22 / cols), 'fg');
      }
      if (f > 0) {
        if (resto >= 0) { for (let j = 0; j < Math.min(resto, 60); j++) h += K.f(f, K.c(20 + (j % 30) * 10.3, 128 + Math.floor(j / 30) * 12, 4.2, 'fF')); h += K.f(f, K.t(170, 166, `sueltos: ${resto}`, `s ${bien ? 'to' : 'tf'}`)); }
        else h += K.f(f, K.t(170, 146, `faltan ${-resto} para llenarlas`, 's tf'));
      }
      return h;
    },
    lee: v => `$${v.c}$ cajas`,
    aviso: (v, p) => (p.caja * v.c > p.total ? `${v.c} cajas piden ${p.caja * v.c} y solo hay ${p.total}.` : `Quedan ${p.total - p.caja * v.c} sueltos: con ellos se llena por lo menos otra caja.`),
    bien: (v, p) => `Se llenan ${v.c} cajas y quedan ${p.total % p.caja} sueltos, menos de ${p.caja}.`,
  });

  rotula('op-arma-igualdad', {
    slots: () => [46, 126, 206, 292].map(x => ({ x, y: 100, w: 52, h: 42 })), alto: () => 166,
    texto: p => `$${p.metas[0]} = ${p.metas[1]} \\times ${p.metas[2]} + ${p.metas[3]}$`,
    fondo: (K, p, f) => K.t(170, 28, `${p.total} ÷ ${p.d}`, 'B ta') + K.t(170, 56, 'completa la comprobación', 's tm') + K.t(86, 106, '=', 'b') + K.t(166, 106, '×', 'b') + K.t(249, 106, '+', 'b')
      + ['repartido', 'grupos de', 'veces', 'sobra'].map((t, i) => K.t([46, 126, 206, 292][i], 142, t, 's tm')).join('') + K.f(f, K.l(20, 154, 20 + 300 * f, 154, 'lo gr')),
  });

  marca('op-residuos-valen', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 92 + Math.floor(i / 3) * 60, w: 92, h: 46 })),
    cara: (K, p, i) => K.t(62 + (i % 3) * 108, 98 + Math.floor(i / 3) * 60, p.nums[i], 'b'), alto: p => 64 + Math.ceil(p.nums.length / 3) * 60,
    fondo: (K, p) => K.t(170, 22, `Se reparte en grupos de ${p.d}`, 'ta') + K.t(170, 48, '¿Cuánto puede sobrar?', ''), sol: p => idx(p.nums.length, i => p.nums[i] < p.d),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && p.nums[k] >= p.d);
      if (i >= 0) return p.nums[i] === p.d ? `Si sobran ${p.d}, alcanza para armar otro grupo completo.` : `Con ${p.nums[i]} sobrantes todavía cabe otro grupo de ${p.d}.`;
      return p.nums.some((n, k) => n === 0 && !on[k]) ? 'Falta alguno: también puede pasar que no sobre nada.' : `Falta alguno: sirve todo lo que sea menor que ${p.d}.`;
    },
    bien: p => `El residuo siempre es menor que ${p.d}, y puede ser cero.`, texto: p => p.nums.filter(n => n < p.d).join(', '), pie: 'Toca todos los que pueden sobrar.',
  });

  figura('op-numero-escondido', {
    ini: () => ({ n: 0 }), manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'el número escondido' }],
    ok: (v, p) => v.n === p.d * p.c + p.r, sol: p => ({ n: p.d * p.c + p.r }),
    texto: p => `$${p.d} \\times ${p.c} + ${p.r} = ${p.d * p.c + p.r}$`, alto: () => 196, ms: 1600, pie: 'Mueve el número.',
    dib(v, K, p, f) {
      const n = R(v.n), X = q => 20 + q / p.max * 300, q = Math.floor(n / p.d), r = n % p.d, bien = n === p.d * p.c + p.r;
      let h = K.t(170, 18, `entre ${p.d} da ${p.c} y sobra ${p.r}`, 'ta') + K.l(12, 92, 328, 92, 'lm');
      for (let k = 0; k <= p.max; k += 10) h += K.l(X(k), 86, X(k), 98, 'lm') + K.t(X(k), 114, k, 's tm');
      h += K.c(X(v.n), 92, 6, 'fA') + K.t(Math.max(24, Math.min(316, X(v.n))), 50, n, 'b ta') + K.l(X(v.n), 56, X(v.n), 84, 'la');
      if (f > 0) {
        const hasta = Math.min(1, f) * q;
        for (let k = 0; k < Math.floor(hasta); k++) h += `<path class="xl lg" d="M${K.n(X(k * p.d))} 90 Q${K.n(X((k + 0.5) * p.d))} 66 ${K.n(X((k + 1) * p.d))} 90"/>`;
        if (f >= 1) h += K.l(X(q * p.d), 80, X(n), 80, 'lf gr') + K.t(170, 136, `${n} ÷ ${p.d}: da ${q} y sobra ${r}`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    aviso(v, p) {
      if (v.n === p.d * p.c) return `Ahí caben ${p.c} grupos de ${p.d}, pero no sobra nada. Faltan los que sobraron.`;
      return `El ${v.n} entre ${p.d} da ${Math.floor(v.n / p.d)} y sobra ${v.n % p.d}: no es lo que dice la pista.`;
    },
    bien: (v, p) => `${p.c} grupos de ${p.d} son ${p.c * p.d}, y ${p.r} que sobran: ${v.n}.`,
  });

  rotula('op-division-larga', {
    slots: () => [[190, 66], [276, 66], [104, 114], [190, 114], [276, 114], [104, 162], [190, 162], [276, 162]].map(([x, y]) => ({ x, y, w: 54, h: 38 })),
    alto: () => 188, texto: p => `$${p.D} \\div ${p.d} = ${p.metas[0]}${p.metas[3]}${p.metas[6]}$`,
    fondo: (K, p, f) => K.t(34, 20, `${p.D} ÷ ${p.d}`, 'ta', 'start') + K.t(104, 38, 'reparto', 's tm') + K.t(190, 38, 'a cada uno', 's tm') + K.t(276, 38, 'sobra', 's tm')
      + ['cent.', 'dec.', 'unid.'].map((t, i) => K.t(36, 71 + i * 48, t, 's tm')).join('') + K.t(104, 72, String(p.D)[0], 'b') + K.f(f, K.ar(252, 80, 132, 98, 'la') + K.ar(252, 128, 132, 146, 'la')),
  });

  XG.renglones('op-que-sobra', { w: 64, x: 292 }); ariGuia('op-que-sobra', 'rotula');

  tiros('op-saltos-resto', {
    perilla: () => ({ et: 'Saltos', min: 0, max: 12, cara: v => `${v}`, lee: v => `${v} ${v === 1 ? 'salto' : 'saltos'}` }), meta: t => Math.floor(t.D / t.d), alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const X = q => 18 + q / (t.D * 1.2) * 300, y = 96, m = Math.floor(t.D / t.d);
      let h = K.t(18, 22, `saltos de ${t.d}`, 'ta', 'start') + K.t(322, 22, `meta: ${t.D}`, 'tg', 'end') + K.l(10, y, 330, y, 'lm') + K.c(X(0), y, 5, 'fA') + K.t(X(0), y + 28, 0, 's') + K.l(X(t.D), 44, X(t.D), y + 8, 'lg gr') + K.t(X(t.D), y + 28, t.D, 's tg');
      if (v != null) {
        const hasta = v * f;
        for (let k = 0; k < Math.ceil(hasta); k++) {
          const a = X(k * t.d), b = X(Math.min(k + 1, hasta) * t.d);
          h += `<path class="xl ${(k + 1) * t.d > t.D ? 'lf' : 'la'}" d="M${K.n(a)} ${y - 2} Q${K.n((a + b) / 2)} ${y - 40} ${K.n(b)} ${y - 2}"/>`;
        }
        if (f >= 1) h += K.t(170, 146, v === m ? `sobran ${t.D - m * t.d}` : `llegas a ${v * t.d}`, `s ${v === m ? 'to' : 'tf'}`) + (v === m ? K.l(X(m * t.d), y, X(t.D), y, 'lo gr') : '');
      }
      return h;
    },
    falla: (t, v) => (v * t.d > t.D ? `${v} saltos de ${t.d} llegan a ${v * t.d}: se pasan de ${t.D}.` : `Quedan ${t.D - v * t.d} hasta ${t.D}: todavía cabe otro salto de ${t.d}.`),
    cuenta: t => `$${t.D} = ${t.d} \\times ${Math.floor(t.D / t.d)} + ${t.D % t.d}$`, pie: 'Estira los saltos que caben y suelta.',
  });

  // ================================================================================================== el orden de las operaciones
  const esOp = t => '+−×÷'.includes(t);
  // Posición de cada trozo de la cuenta: los signos son más anchos porque se tocan.
  const fila = p => {
    const t = p.expr.split(' '), w = t.map(x => (esOp(x) ? 44 : x.length > 1 ? 30 : 22)), total = w.reduce((a, b) => a + b, 0);
    let x = 170 - total / 2;
    return t.map((s, i) => { const c = x + w[i] / 2; x += w[i]; return { s, x: R(c) }; });
  };
  const signos = p => fila(p).filter(t => esOp(t.s));
  marca('op-primero-toca', {
    sitios: p => signos(p).map(t => ({ x: t.x, y: 62, w: 38, h: 44 })), cara: (K, p, i) => K.t(signos(p)[i].x, 69, signos(p)[i].s, 'b ta'), alto: () => 100,
    nombre: (p, i) => `signo ${i + 1}: ${signos(p)[i].s}`,
    fondo: (K, p) => K.t(170, 20, '¿Cuál signo se hace primero?', 's tm') + fila(p).filter(t => !esOp(t.s)).map(t => K.t(t.x, 69, t.s, 'b')).join(''),
    sol: p => p.va, aviso(on, p) { const i = on.findIndex((x, k) => x && !p.va.includes(k)); return i < 0 ? 'Falta marcar el signo que va primero.' : p.mira[i]; },
    bien: p => p.ok, pie: 'Toca un solo signo.',
    texto(p) {
      const t = p.expr.split(' '), donde = t.map((x, j) => j).filter(j => esOp(t[j]));
      return `Primero ${p.va.map(k => t.slice(donde[k] - 1, donde[k] + 2).join(' ')).join(', ')}`;
    },
  });

  XG.renglones('op-por-capas', { w: 156, x: 240, y0: 74, fondo: (K, p) => K.t(170, 28, p.expr, 'b ta') }); ariGuia('op-por-capas', 'rotula');

  const calc = (nums, ops) => {
    const n = [nums[0]], s = [];
    ops.forEach((o, i) => { const b = nums[i + 1]; if (o === '×') n.push(n.pop() * b); else if (o === '÷') n.push(n.pop() / b); else { s.push(o); n.push(b); } });
    return n.slice(1).reduce((a, b, i) => (s[i] === '+' ? a + b : a - b), n[0]);
  };
  rotula('op-signos-recibo', {
    slots: () => [{ x: 170, y: 48, w: 46, h: 40 }, { x: 102, y: 116, w: 46, h: 40 }, { x: 214, y: 116, w: 46, h: 40 }], alto: () => 176,
    texto: p => `$${mt(p.paga)} - (${p.n} \\times ${mt(p.precio)} + ${mt(p.extra)}) = ${mt(p.paga - p.n * p.precio - p.extra)}$`,
    fondo: (K, p, f) => K.t(110, 54, mil(p.paga), 'b') + K.t(204, 54, '(lo de abajo)', 's tm', 'start') + K.t(46, 123, '(', 'B') + K.t(64, 122, p.n, 'b') + K.t(158, 122, mil(p.precio), 'b') + K.t(274, 122, mil(p.extra), 'b') + K.t(312, 123, ')', 'B')
      + K.t(170, 20, 'la devuelta', 's tm') + K.f(f, K.t(170, 166, `queda ${mil(p.paga - p.n * p.precio - p.extra)}`, 'ta')),
  });

  figura('op-baldosas-potencia', {
    ini: () => ({ s: 1 }), manijas: () => [{ k: 's', min: 1, max: 10, paso: 1, et: 'lado del cuadrado' }],
    ok: (v, p) => v.s * v.s === p.n, sol: p => ({ s: Math.round(Math.sqrt(p.n)) }),
    texto: p => `$${p.tex} = ${p.n} = ${Math.round(Math.sqrt(p.n))}^2$`, alto: () => 222, ms: 1200, pie: 'Mueve el lado.',
    dib(v, K, p, f) {
      const s = R(v.s), x0 = 170 - s * 6.5, bien = s * s === p.n;
      let h = K.t(170, 16, `baldosas: ${p.cuenta}`, 'ta');
      for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) h += K.r(x0 + i * 13, 26 + j * 13, 11, 11, f > 0.5 ? (bien ? 'fo' : 'ff') : 'fa', 2);
      return h + K.f(f * 2 - 1, K.t(326, 44, `${s} × ${s}`, 's', 'end') + K.t(326, 64, `= ${s * s}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$${v.s} \\times ${v.s}$`,
    aviso: (v, p) => p.trampas?.[v.s] || `Con lado ${v.s} van ${v.s * v.s} baldosas: ${v.s * v.s > p.n ? 'quedarían huecos sin llenar' : 'sobrarían baldosas'}.`,
    bien: (v, p) => `La cuenta da ${p.n}, y un cuadrado de lado ${v.s} usa ${v.s} × ${v.s} = ${p.n}.`,
  });

  rotula('op-pon-signos', {
    slots: () => [60, 134, 208].map(x => ({ x, y: 62, w: 40, h: 42 })), alto: () => 128,
    texto: p => `$${p.nums.map((n, i) => `${i ? ` ${{ '+': '+', '−': '-', '×': '\\times', '÷': '\\div' }[p.metas[i - 1]]} ` : ''}${n}`).join('')} = ${p.meta}$`,
    bien: p => `${p.nums.map((n, i) => `${i ? ` ${p.metas[i - 1]} ` : ''}${n}`).join('')} = ${p.meta}, haciendo primero × y ÷.`,
    fondo: (K, p, f) => K.t(170, 20, `Debe dar ${p.meta}`, 'ta') + p.nums.map((n, i) => K.t(23 + i * 74, 69, n, 'b')).join('') + K.t(279, 69, '=', 'b') + K.t(312, 69, p.meta, 'b ta')
      + K.f(f, K.t(170, 112, 'primero × y ÷, después + y −', 's tm')),
    aviso(q, p) {
      const ops = q.map(l => l[0]), v = calc(p.nums, ops);
      return Number.isInteger(v) && v >= 0 ? `Así la cuenta da ${v}, y debe dar ${p.meta}. Recuerda qué se hace primero.` : `Así no sale un número natural. Debe dar ${p.meta}: prueba otro signo.`;
    },
  });

  XG.frases('op-mismo-valor'); ariGuia('op-mismo-valor', 'marca');

  tiros('op-tiro-orden', {
    perilla: () => ({ et: 'Resultado', min: 0, max: 40, cara: v => `${v}`, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = q => 20 + q * 7.5, y = 104;
      let h = K.t(170, 34, t.e, 'B ta') + K.l(12, y, 328, y, 'lm');
      for (let k = 0; k <= 40; k += 5) h += K.l(X(k), y - 6, X(k), y + 6, 'lm') + K.t(X(k), y + 26, k, 's tm');
      if (v != null) {
        const x = X(0) + (X(v) - X(0)) * f, by = y - 46 * Math.sin(Math.PI * f), bien = v === t.r;
        h += K.c(x, by, 8, f >= 1 && !bien ? 'ff' : f >= 1 ? 'fo' : 'fa');
        if (f >= 1) h += K.t(170, 62, bien ? `da ${v}` : `${v} no es`, `s ${bien ? 'to' : 'tf'}`);
      }
      return h;
    },
    falla: (t, v) => t.err?.[v] || `${t.e} no da ${v}: revisa qué operación va primero.`,
    cuenta: t => `$${t.tex} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta.',
  });
}
;
//#archivo js/games/ari-escena-divisibilidad.js
// Juegos del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): múltiplos y divisores, criterios,
// primos, máximo común divisor y mínimo común múltiplo. Armazones XG.figura, XG.rotula, XG.tiros, XG.marca (figura-kit,
// logica-kit) y XG.cuenta (conteo-escena). Mientras se responde la escena no dice el resultado; al comprobar lo ejecuta.
{
  const R = Math.round, rango = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), mcm = (a, b) => a / gcd(a, b) * b, cifras = n => [...String(n)].reduce((a, c) => a + +c, 0);
  const figura = (n, d) => { XG.figura(n, d); ariGuia(n, 'figura'); };
  const rotula = (n, d) => { XG.rotula(n, d); ariGuia(n, 'rotula'); };
  const tiros = (n, d) => { XG.tiros(n, d); ariGuia(n, 'tiros'); };
  const marca = (n, d) => { XG.marca(n, d); ariGuia(n, 'marca'); };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  // Tocar tarjetas: va(p, i) dice si la tarjeta i sirve; no(p, i), por qué no.
  const toca = (name, d) => {
    const si = p => rango(d.sitios(p).length, i => i).filter(i => d.va(p, i));
    marca(name, {
      sitios: d.sitios, cara: d.cara, fondo: d.fondo, alto: d.alto, sol: si, nombre: d.nombre, pie: d.pie,
      aviso(on, p) { const i = on.findIndex((x, k) => x && !d.va(p, k)); return i >= 0 ? d.no(p, i) : d.falta(p); },
      bien: p => p.ok, texto: p => si(p).map(i => d.dice(p, i)).join(', '),
    });
  };
  // Tarjetas en una rejilla de `cols` columnas.
  const malla = (n, cols, y0, dy, w, h) => rango(n, i => ({ x: 170 + (i % cols - (cols - 1) / 2) * (w + 8), y: y0 + Math.floor(i / cols) * dy, w, h }));

  // ------------------------------------------------------------------------------------------------ 1 · múltiplos y divisores
  const solRect = p => rango(p.max, i => i + 1).find(c => p.n % c === 0 && c >= p.lo && c <= p.hi);
  figura('dv-rectangulos', {
    ini: () => ({ c: 1 }), manijas: p => [{ k: 'c', min: 1, max: p.max, paso: 1, et: 'baldosas en cada fila' }],
    ok: (v, p) => p.n % v.c === 0 && v.c >= p.lo && v.c <= p.hi, sol: p => ({ c: solRect(p) }),
    texto: p => `filas de ${solRect(p)}: salen ${p.n / solRect(p)} filas`, alto: () => 244, ms: 1700, pie: 'Mueve cuántas van en cada fila.',
    dib(v, K, p, f) {
      const c = R(v.c);
      let h = K.t(170, 18, `${p.n} baldosas · filas de ${c}`, 'b');
      if (!f) {
        const u = Math.min(20, 300 / c);
        h += rango(c, i => K.r(170 - c * u / 2 + i * u + 1, 34, u - 2, 18, 'fa', 3)).join('') + K.t(170, 74, 'las que hay que acomodar', 's tm');
        return h + rango(p.n, i => K.r(45 + (i % 14) * 18, 86 + Math.floor(i / 14) * 16, 13, 11, 'fc', 2)).join('');
      }
      const filas = Math.ceil(p.n / c), u = Math.min(20, 300 / c, 130 / filas), van = Math.ceil(f * p.n), sobra = p.n % c;
      h += rango(van, i => K.r(170 - c * u / 2 + (i % c) * u + 0.5, 32 + Math.floor(i / c) * u + 0.5, u - 1, u - 1, i >= p.n - sobra ? 'ff' : 'fa', 1)).join('');
      return h + (f >= 1 ? K.t(170, 180, sobra ? `sobran ${sobra}` : `${filas} filas completas`, sobra ? 'tf' : 'to') : '');
    },
    aviso: (v, p) => (p.n % v.c ? `Con filas de ${v.c} sobran ${p.n % v.c} baldosas.` : `El ${v.c} reparte exacto, pero la fila debe tener entre ${p.lo} y ${p.hi}.`),
    bien: (v, p) => `${p.n / v.c} filas de ${v.c}: no sobra ninguna.`,
  });

  figura('dv-sobrantes', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `${p.obj} que quitas` }],
    ok: (v, p) => v.q === p.n % p.k, sol: p => ({ q: p.n % p.k }),
    texto: p => `quitar ${p.n % p.k}: quedan ${p.n - p.n % p.k}`, alto: () => 224, ms: 1700, pie: 'Mueve cuántos quitas.',
    dib(v, K, p, f) {
      const q = R(v.q), m = p.n - q;
      let h = K.t(170, 16, `${p.n} ${p.obj} · quitas ${q}`, '');
      if (!f) return h + rango(p.n, i => { const x = 71 + (i % 10) * 22, y = 38 + Math.floor(i / 10) * 22; return K.c(x, y, 8, i >= m ? 'ff' : 'fg') + (i >= m ? K.l(x - 6, y - 6, x + 6, y + 6, 'lf') : ''); }).join('');
      const cajas = Math.floor(m / p.k), sueltos = m % p.k, ven = Math.ceil(f * cajas), por = Math.ceil(p.k / 2);
      h += rango(ven, b => { const x = 14 + (b % 5) * 64, y = 28 + Math.floor(b / 5) * 42; return K.r(x, y, 58, 36, 'fa', 6) + rango(p.k, j => K.c(x + 29 + (j % por - (por - 1) / 2) * 12, y + 11 + Math.floor(j / por) * 14, 4.5, 'fg')).join(''); }).join('');
      if (f >= 1) h += rango(sueltos, j => K.c(30 + j * 18, 40 + Math.ceil(cajas / 5) * 42, 7, 'fF')).join('') + K.t(170, 160, sueltos ? `por fuera quedan ${sueltos}` : `${cajas} cajas completas`, sueltos ? 'tf' : 'to');
      return h;
    },
    aviso: (v, p) => ((p.n - v.q) % p.k ? `Quitando ${v.q}, por fuera de las cajas todavía quedan ${(p.n - v.q) % p.k}.` : 'Así no sobra nada, pero quitaste más de lo necesario.'),
    bien: (v, p) => `Quedan ${p.n - v.q}: caben justo en ${(p.n - v.q) / p.k} cajas.`,
  });

  const PX = i => 24 + i * 41.7;
  rotula('dv-parejas', {
    slots: p => p.metas.map((_, j) => ({ x: R(PX(7 - j)), y: 108, w: 38, h: 40 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.chicos.map((d, j) => `${d} · ${p.metas[j]}`).join(', '), alto: () => 166, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => K.t(170, 14, `parejas que multiplican ${p.n}`, 's tm') + p.chicos.map((d, j) => {
      const a = PX(j), b = PX(7 - j), alto = (4 - j) * 14;
      return K.pl(rango(17, t => [a + (b - a) * t / 16, 86 - alto * Math.sin(Math.PI * t / 16)]), ['la', 'lg', 'lf', 'lo'][j]) + K.r(a - 19, 88, 38, 40, 'fa', 8) + K.t(a, 114, d, 'b');
    }).join('') + K.f(f, K.t(170, 154, `cada arco une dos que multiplican ${p.n}`, 's to')),
  });

  figura('dv-primer-multiplo', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'saltos de la rana' }],
    ok: (v, p) => v.s === Math.floor(p.muro / p.a) + 1, sol: p => ({ s: Math.floor(p.muro / p.a) + 1 }),
    texto: p => `${Math.floor(p.muro / p.a) + 1} saltos: cae en el ${(Math.floor(p.muro / p.a) + 1) * p.a}`, alto: () => 182, ms: 1700, pie: 'Mueve la cantidad de saltos.',
    dib(v, K, p, f) {
      const X = t => 16 + t * 308 / (p.a * p.max), s = R(v.s), arco = (i, cls) => K.pl(rango(13, t => [X(i * p.a + p.a * t / 12), 100 - 30 * Math.sin(Math.PI * t / 12)]), cls);
      let h = K.t(170, 16, `saltos de ${p.a} · das ${s}`, '') + K.l(10, 100, 330, 100, 'lm') + K.l(X(p.muro), 46, X(p.muro), 108, 'lf gr') + K.t(Math.max(50, Math.min(290, X(p.muro))), 40, `muro en ${p.muro}`, 's tf') + K.t(X(0), 122, '0', 's tm');
      if (!f) return h + arco(0, 'la d') + K.c(X(0), 100, 7, 'fA');
      const van = f * s;
      h += rango(Math.floor(van + 1e-6), i => arco(i, 'la') + K.c(X((i + 1) * p.a), 100, 3, 'fA') + K.t(X((i + 1) * p.a), 122, (i + 1) * p.a, 's')).join('');
      const t = van - Math.floor(van);
      return h + K.c(X(van * p.a), 100 - 30 * Math.sin(Math.PI * t), 7, f >= 1 ? 'fG' : 'fA');
    },
    aviso: (v, p) => (v.s * p.a <= p.muro ? `Con ${v.s} saltos caes en ${v.s * p.a}: todavía no pasas el muro.` : `El ${v.s * p.a} ya pasó el muro, pero antes cae en otro que también lo pasa.`),
    bien: (v, p) => `El ${v.s * p.a} es el primer múltiplo de ${p.a} después del ${p.muro}.`,
  });

  const sitiosMult = () => rango(20, i => ({ x: 38 + (i % 5) * 66, y: 24 + Math.floor(i / 5) * 40, w: 58, h: 34 }));
  toca('dv-toca-multiplos', {
    sitios: sitiosMult, cara: (K, p, i) => { const s = sitiosMult()[i]; return K.t(s.x, s.y + 6, p.desde + i, 'b'); }, alto: () => 166,
    va: (p, i) => (p.desde + i) % p.k === 0, dice: (p, i) => p.desde + i, no: (p, i) => `El ${p.desde + i} entre ${p.k} deja ${(p.desde + i) % p.k}: no es múltiplo.`,
    falta: p => `Falta un múltiplo: avanza de ${p.k} en ${p.k} y no te saltes ninguno.`, pie: 'Toca todos los múltiplos.',
  });

  const FY = i => 128 + i * 44;
  rotula('dv-palabras-division', {
    slots: p => p.metas.map((_, i) => ({ x: 170, y: FY(i), w: 100, h: 36 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.lineas.map((l, i) => `${l[0]} ${p.metas[i]} ${l[1]}`).join('; '), alto: p => FY(p.metas.length - 1) + 24, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => rango(p.a * p.b, i => K.r(170 - p.b * 9 + (i % p.b) * 18 + 1, 8 + Math.floor(i / p.b) * 18 + 1, 16, 16, 'fa', 3)).join('')
      + K.t(170, p.a * 18 + 26, `${p.a} filas de ${p.b} son ${p.a * p.b}`, 's tm') + p.lineas.map((l, i) => K.t(112, FY(i) + 5, l[0], '', 'end') + K.t(228, FY(i) + 5, l[1], '', 'start')).join('')
      + K.f(f, K.r(170 - p.b * 9 - 3, 5, p.b * 18 + 6, p.a * 18 + 6, 'fn', 4)),
  });

  const cumple = ([t, a, b], n) => (t === 'multiplo' ? n % a === 0 : t === 'divide' ? a % n === 0 : n % a === b);
  const dicho = ([t, a, b]) => (t === 'multiplo' ? `es múltiplo de ${a}` : t === 'divide' ? `es divisor de ${a}` : `entre ${a} sobran ${b}`);
  const cuentaDe = ([t, a], n) => (t === 'divide' ? `${a} ÷ ${n} deja ${a % n}` : `${n} ÷ ${a} deja ${n % a}`);
  const secreto = p => rango(p.max - p.min + 1, i => p.min + i).find(n => p.conds.every(c => cumple(c, n)));
  figura('dv-numero-secreto', {
    ini: p => ({ n: p.min }), manijas: p => [{ k: 'n', min: p.min, max: p.max, paso: 1, et: 'número de la caja' }],
    ok: (v, p) => p.conds.every(c => cumple(c, v.n)), sol: p => ({ n: secreto(p) }), texto: p => `el número es ${secreto(p)}`, alto: () => 224, ms: 1200, pie: 'Mueve el número.',
    dib(v, K, p, f) {
      const n = R(v.n);
      return p.conds.map((c, i) => { const y = 8 + i * 32, ok = cumple(c, n); return K.r(14, y, 312, 26, f >= 1 ? (ok ? 'fo' : 'ff') : 'fc', 8) + K.t(24, y + 18, dicho(c), 's', 'start') + K.f(f, K.t(316, y + 18, cuentaDe(c, n), 's', 'end')); }).join('')
        + K.r(130, 108, 80, 44, 'fa', 10) + K.t(170, 140, n, 'B');
    },
    aviso: (v, p) => { const c = p.conds.find(c => !cumple(c, v.n)); return `Con el ${v.n} falla una pista: ${cuentaDe(c, v.n)}.`; },
    bien: v => `El ${v.n} cumple todas las pistas.`,
  });

  const RX = n => 16 + n * 308 / 60;
  tiros('dv-rana-salta', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 60, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      let h = K.t(170, 18, `la rana salta de ${t.k} en ${t.k}`, '') + K.l(10, 108, 330, 108, 'lm') + rango(7, i => K.l(RX(i * 10), 104, RX(i * 10), 112, 'lm') + K.t(RX(i * 10), 130, i * 10, 's tm')).join('');
      if (t.muro != null) h += K.l(RX(t.muro), 52, RX(t.muro), 108, 'lf d gr') + K.t(RX(t.muro), 44, `marca ${t.muro}`, 's tf');
      const x = (v || 0) * f;
      for (let a = 0; a < x - 0.01; a += t.k) {
        const fin = Math.min(a + t.k, v), hasta = Math.min(1, (x - a) / (fin - a));
        h += K.pl(rango(9, i => { const u = hasta * i / 8; return [RX(a + (fin - a) * u), 108 - 28 * Math.sin(Math.PI * u)]; }), 'la');
      }
      const base = Math.floor(x / t.k) * t.k, tope = Math.min(base + t.k, v || 0), u = tope > base ? (x - base) / (tope - base) : 0;
      return h + K.c(RX(x), 108 - 28 * Math.sin(Math.PI * Math.min(1, u)), 8, f >= 1 && v != null ? (v === t.r ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => (v % t.k ? `La rana no cae en el ${v}: ${v} entre ${t.k} deja ${v % t.k}.` : `El ${v} sí es un salto de la rana, pero no el que se pide.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el número y suelta: la rana salta.',
  });

  // ------------------------------------------------------------------------------------------------ 2 · criterios
  rotula('dv-sobras-nueve', {
    slots: () => [{ x: 62, y: 134, w: 56, h: 40 }, { x: 170, y: 134, w: 56, h: 40 }, { x: 278, y: 134, w: 56, h: 40 }, { x: 214, y: 202, w: 64, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `sobran ${p.metas.slice(0, 3).join(', ')}; en total ${p.metas[3]}`, alto: () => 228, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const [c, d, u] = [...p.n].map(Number);
      let h = K.t(62, 14, `${c} de cien`, 's') + K.t(170, 14, `${d} de diez`, 's') + K.t(278, 14, `${u} sueltas`, 's');
      h += rango(c, i => { const x = 25 + (i % 3) * 26, y = 24 + Math.floor(i / 3) * 26; return K.r(x, y, 22, 22, 'fa', 3) + K.f(f, K.c(x + 17, y + 17, 3.5, 'fF')); }).join('');
      h += rango(d, i => K.r(144, 24 + i * 8, 52, 6, 'fg', 2) + K.f(f, K.c(193, 27 + i * 8, 3, 'fF'))).join('');
      h += rango(u, i => K.c(252 + (i % 4) * 17, 32 + Math.floor(i / 4) * 17, 6, f >= 1 ? 'fF' : 'fc')).join('');
      return h + K.t(170, 172, 'arriba: sobran al hacer grupos de 9', 's tm') + K.t(170, 207, 'en total sobran', '', 'end');
    },
  });

  const num = (p, d) => Number(`${p.a}${d}${p.b}`), digito = p => rango(10, d => d).find(d => num(p, d) % p.por === 0);
  figura('dv-cifra-hueco', {
    ini: () => ({ d: 0 }), manijas: () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'cifra escondida' }],
    ok: (v, p) => num(p, v.d) % p.por === 0, sol: p => ({ d: digito(p) }), texto: p => `la cifra es ${digito(p)}: ${num(p, digito(p))}`, alto: () => 214, ms: 1500, pie: 'Mueve la cifra.',
    dib(v, K, p, f) {
      const d = R(v.d), s = [...p.a, String(d), ...p.b], hueco = p.a.length, S = cifras(num(p, d));
      let h = s.map((c, i) => { const x = 170 + (i - (s.length - 1) / 2) * 46; return K.r(x - 20, 14, 40, 46, i === hueco ? 'fg' : 'fc', 8) + K.t(x, 47, c, 'B'); }).join('');
      if (!f) return h + K.t(170, 96, `debe ser divisible entre ${p.por}`, 'ta');
      h += K.t(170, 80, `las cifras suman ${S}`, 's') + rango(Math.ceil(f * S), i => { const g = Math.floor(i / p.por), x = 20 + (g % 2) * 156 + (i % p.por) * 16, y = 96 + Math.floor(g / 2) * 18; return K.c(x, y, 6, i >= S - S % p.por ? 'ff' : 'fa'); }).join('');
      return h + (f >= 1 ? K.t(170, 154, S % p.por ? `sobran ${S % p.por}` : `grupos de ${p.por} exactos`, S % p.por ? 's tf' : 's to') : '');
    },
    aviso: (v, p) => `Con ${v.d} las cifras suman ${cifras(num(p, v.d))}: al armar grupos de ${p.por} sobran ${cifras(num(p, v.d)) % p.por}.`,
    bien: (v, p) => `El ${num(p, v.d)} es divisible entre ${p.por}: sus cifras suman ${cifras(num(p, v.d))}.`,
  });

  rotula('dv-parte-cien', {
    slots: p => p.metas.map((_, i) => ({ x: 282, y: 108 + i * 46, w: 60, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.metas.join(', '), alto: () => 224, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => K.t(170, 16, `${p.n} = ${p.c} cientos y ${p.r}`, 'ta') + rango(p.c, i => { const x = 71 + (i % 9) * 22, y = 28 + Math.floor(i / 9) * 22; return K.r(x, y, 18, 18, f >= 1 ? 'fo' : 'fa', 3); }).join('')
      + ['de cada cien, entre 4, sobran', 'lo que falta revisar es', `${p.r} es 4 veces`].map((t, i) => K.t(242, 113 + i * 46, t, 's', 'end')).join(''),
  });

  const SEIS = () => malla(6, 3, 94, 54, 96, 44);
  toca('dv-dos-puertas', {
    sitios: SEIS, cara: (K, p, i) => K.t(SEIS()[i].x, SEIS()[i].y + 6, p.nums[i], 'b'), alto: () => 174,
    fondo: K => K.r(42, 8, 112, 44, 'fa', 10) + K.t(98, 35, 'puerta del 2', 's') + K.r(186, 8, 112, 44, 'fg', 10) + K.t(242, 35, 'puerta del 3', 's') + K.ar(158, 30, 182, 30, 'lm'),
    va: (p, i) => p.nums[i] % 6 === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => (p.nums[i] % 2 ? `El ${p.nums[i]} es impar: no pasa la puerta del 2.` : `Las cifras del ${p.nums[i]} suman ${cifras(p.nums[i])}: no pasa la puerta del 3.`),
    falta: () => 'Falta otro número que pasa por las dos puertas.', pie: 'Toca los que pasan las dos puertas.',
  });

  const paso = p => p.por.reduce(mcm, 1), meta = p => rango(p.max + 1, k => k).find(k => (p.n + k) % paso(p) === 0);
  figura('dv-odometro', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'kilómetros que avanzas' }],
    ok: (v, p) => v.k === meta(p), sol: p => ({ k: meta(p) }), texto: p => `avanzar ${meta(p)} km, hasta ${p.n + meta(p)}`, alto: () => 214, ms: 1200, pie: 'Avanza y mira el marcador.',
    dib(v, K, p, f) {
      const k = R(v.k), s = String(p.n + k);
      let h = K.t(170, 18, `desde ${p.n} avanzas ${k}`, 's tm') + [...s].map((c, i) => { const x = 170 + (i - (s.length - 1) / 2) * 44; return K.r(x - 19, 30, 38, 46, 'fc', 6) + K.t(x, 63, c, 'B'); }).join('');
      p.por.forEach((d, i) => { const x = 170 + (i - (p.por.length - 1) / 2) * 130, si = (p.n + k) % d === 0; h += K.c(x, 108, 15, f >= 0.5 ? (si ? 'fo' : 'ff') : 'fc') + K.t(x, 142, `entre ${d}`, 's') + (f >= 1 ? K.t(x, 113, si ? '✓' : '✗', 'b') : ''); });
      return h;
    },
    aviso(v, p) { const m = p.n + v.k, d = p.por.find(d => m % d); return d ? `El ${m} no sirve: entre ${d} sobran ${m % d}.` : `El ${m} sirve, pero antes había otro más cercano.`; },
    bien: (v, p) => `El ${p.n + v.k} es el primero que es divisible entre ${p.por.join(' y entre ')}.`,
  });

  rotula('dv-once-zigzag', {
    slots: () => [0, 1, 2].map(i => ({ x: 270, y: 106 + i * 44, w: 60, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `sumas ${p.metas[0]} y ${p.metas[1]}; diferencia ${p.metas[2]}`, alto: () => 218, aviso: avisa, bien: p => p.ok,
    fondo: (K, p, f) => [...p.n].map((c, i) => { const x = 80 + i * 60, l = p.n.length - i; return K.r(x - 22, 8, 44, 46, l % 2 ? 'fg' : 'fa', 8) + K.t(x, 41, c, 'B') + K.t(x, 72, `${l}º`, 's tm'); }).join('')
      + ['amarillas: 1º y 3º suman', 'las otras: 2º y 4º suman', 'la diferencia es'].map((t, i) => K.t(230, 111 + i * 44, t, 's', 'end')).join('')
      + K.f(f, K.r(8, 4, 324, 56, 'fn', 10)),
  });

  tiros('dv-falta-sumar', {
    perilla: () => ({ et: 'Cuánto sumas', min: 0, max: 9, cara: v => v, lee: v => `suma ${v}` }), meta: t => t.r, alto: 154, ms: 1400,
    dib(t, v, K, p, f) {
      const X = i => 26 + i * 32, k = (v || 0) * f, ok = v != null && (t.n + v) % t.d === 0;
      let h = K.r(110, 8, 120, 42, 'fc', 8) + K.t(170, 38, f >= 1 && v != null ? t.n + v : t.n, 'B') + K.t(170, 68, `se busca: divisible entre ${t.d}`, 's ta') + K.l(14, 104, 326, 104, 'lm');
      h += rango(10, i => K.l(X(i), 100, X(i), 108, 'lm') + K.t(X(i), 126, `+${i}`, 's tm')).join('');
      return h + K.c(X(k), 104, 8, f >= 1 && v != null ? (ok ? 'fo' : 'ff') : 'fA') + (f >= 1 && v != null ? K.t(170, 148, ok ? 'división exacta' : `sobran ${(t.n + v) % t.d}`, ok ? 's to' : 's tf') : '');
    },
    falla: (t, v) => ((t.n + v) % t.d ? `Queda ${t.n + v}: entre ${t.d} deja ${(t.n + v) % t.d}.` : 'Así queda exacto, pero se podía sumando menos.'),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta lo que hay que sumar y suelta.',
  });

  // ------------------------------------------------------------------------------------------------ 3 · primos y factorización
  const cribados = p => rango((p.hasta - p.desde) / 2 + 1, i => p.desde + 2 * i);
  const CR = i => ({ x: 33 + (i % 6) * 55, y: 48 + Math.floor(i / 6) * 46, w: 48, h: 38 });
  toca('dv-criba', {
    sitios: p => cribados(p).map((_, i) => CR(i)), cara: (K, p, i) => K.t(CR(i).x, CR(i).y + 6, cribados(p)[i], 'b'), alto: p => CR(cribados(p).length - 1).y + 24,
    fondo: (K, p) => K.t(170, 18, `sin los pares · turno del ${p.k}`, 's ta'),
    va: (p, i) => cribados(p)[i] % p.k === 0 && cribados(p)[i] !== p.k, dice: (p, i) => cribados(p)[i],
    no: (p, i) => { const n = cribados(p)[i]; return n === p.k ? `El ${n} no se tacha: es el primo que está tachando.` : `El ${n} entre ${p.k} deja ${n % p.k}: el ${p.k} no lo tacha.`; },
    falta: p => `Falta uno: cuenta de ${p.k} en ${p.k} a partir del ${p.k}.`, pie: 'Toca los que se tachan.',
  });

  const ultimoPrimo = p => p.primos.reduce((a, q, i) => (q * q <= p.n ? i : a), 0);
  figura('dv-hasta-raiz', {
    ini: () => ({ i: 0 }), manijas: p => [{ k: 'i', min: 0, max: p.primos.length - 1, paso: 1, et: 'último primo que pruebas', rot: v => String(p.primos[R(v.i)]) }],
    ok: (v, p) => v.i === ultimoPrimo(p), sol: p => ({ i: ultimoPrimo(p) }), texto: p => `basta probar hasta el ${p.primos[ultimoPrimo(p)]}`, alto: () => 226, ms: 1400, pie: 'Mueve hasta dónde pruebas.',
    dib(v, K, p, f) {
      const i = R(v.i), q = p.primos[i], sig = p.primos[i + 1];
      let h = K.t(170, 26, `¿es primo el ${p.n}?`, 'b') + p.primos.map((m, j) => { const x = 170 + (j - (p.primos.length - 1) / 2) * 52; return K.r(x - 22, 44, 44, 36, j <= i ? 'fa' : 'fc', 8) + K.t(x, 68, m, ''); }).join('') + K.t(170, 102, `pruebas ${i + 1} ${i ? 'primos' : 'primo'}`, 's tm');
      return h + K.f(f, K.t(170, 128, `${q} · ${q} = ${q * q}`, q * q <= p.n ? 'to' : 'tf')) + (sig ? K.f(f * 2 - 1, K.t(170, 152, `${sig} · ${sig} = ${sig * sig}`, sig * sig > p.n ? 'tg' : 'tf')) : '');
    },
    aviso(v, p) { const q = p.primos[v.i], s = p.primos[v.i + 1]; return q * q > p.n ? `${q} · ${q} = ${q * q} ya pasa de ${p.n}: no hace falta llegar tan lejos.` : `Después del ${q} sigue el ${s}, y ${s} · ${s} = ${s * s} no pasa de ${p.n}.`; },
    bien: (v, p) => `Basta probar hasta el ${p.primos[v.i]}: con el siguiente ya se pasa de ${p.n}.`,
  });

  const prod = (v, p) => p.primos.reduce((a, q, i) => a * q ** R(v[`x${i}`]), 1);
  const expo = (n, q) => { let k = 0; while (n % q === 0) { n /= q; k++; } return k; };
  const desarma = (n, ps) => ps.flatMap(q => Array(expo(n, q)).fill(q)).join(' · ');
  figura('dv-ladrillos', {
    ini: p => Object.fromEntries(p.primos.map((_, i) => [`x${i}`, 0])), manijas: p => p.primos.map((q, i) => ({ k: `x${i}`, min: 0, max: p.max, paso: 1, et: `ladrillos del ${q}` })),
    ok: (v, p) => prod(v, p) === p.n, sol: p => Object.fromEntries(p.primos.map((q, i) => [`x${i}`, expo(p.n, q)])), texto: p => `${p.n} = ${desarma(p.n, p.primos)}`, alto: () => 272, ms: 1100, pie: 'Pon los ladrillos de cada primo.',
    dib(v, K, p, f) {
      let h = K.t(326, 30, `meta: ${p.n}`, 'ta', 'end');
      p.primos.forEach((q, i) => { const y = 8 + i * 32; h += K.t(34, y + 18, `del ${q}`, 's tm') + rango(R(v[`x${i}`]), j => K.r(60 + j * 38, y, 34, 26, ['fa', 'fg', 'ff'][i % 3], 5) + K.t(77 + j * 38, y + 18, q, '')).join(''); });
      return h + K.f(f, K.t(170, 118, `el producto es ${prod(v, p)}`, prod(v, p) === p.n ? 'to' : 'tf'));
    },
    aviso: (v, p) => `Con esos ladrillos el producto es ${prod(v, p)} y se busca ${p.n}.`,
    bien: (v, p) => `${p.n} = ${desarma(p.n, p.primos)}.`,
  });

  const cuantos = (l, q) => l.filter(x => x === q).length, primosDe = n => { const out = []; for (let d = 2; n > 1; d++) while (n % d === 0) { out.push(d); n /= d; } return out; };
  const total = p => p.bloques.reduce((a, b) => a * b, 1);
  toca('dv-quien-divide', {
    sitios: () => malla(6, 3, 92, 54, 96, 44), cara: (K, p, i) => { const s = malla(6, 3, 92, 54, 96, 44)[i]; return K.t(s.x, s.y + 6, p.nums[i], 'b'); }, alto: () => 172,
    fondo: (K, p) => { const x0 = 192 - p.bloques.length * 22; return K.t(x0 - 10, 37, `${total(p)} =`, 'b', 'end') + p.bloques.map((q, i) => K.r(x0 + i * 44, 12, 38, 36, 'fa', 6) + K.t(x0 + i * 44 + 19, 36, q, 'b')).join(''); },
    va: (p, i) => total(p) % p.nums[i] === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const l = primosDe(p.nums[i]), q = l.find(q => cuantos(l, q) > cuantos(p.bloques, q)); return `Para armar el ${p.nums[i]} faltan ladrillos del ${q}.`; },
    falta: () => 'Falta otro número que sí se arma con los ladrillos de arriba.', pie: 'Toca los que dividen al número.',
  });

  rotula('dv-dos-caminos', {
    slots: () => [180, 220, 270, 310].map(x => ({ x, y: 136, w: 36, h: 36 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `126 = ${p.metas.join(' · ')}`, alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const linea = (a, b, c, d) => K.l(a, b, c, d, 'lm'), primo = (x, y, t) => K.c(x, y, 13, 'fa') + K.t(x, y + 5, t, '');
      let h = K.t(74, 22, '126', 'b') + linea(68, 28, 44, 52) + linea(80, 28, 100, 52) + primo(40, 66, 2) + K.t(104, 70, '63', 'b') + linea(98, 76, 80, 98) + linea(110, 76, 128, 98) + primo(76, 112, 7) + K.t(130, 116, '9', 'b') + linea(124, 122, 112, 144) + linea(136, 122, 146, 144) + primo(108, 158, 3) + primo(148, 158, 3);
      h += K.t(245, 22, '126', 'b') + linea(238, 28, 206, 56) + linea(252, 28, 284, 56) + K.t(200, 74, '6', 'b') + K.t(290, 74, '21', 'b');
      h += linea(194, 80, 180, 116) + linea(206, 80, 220, 116) + linea(284, 80, 270, 116) + linea(296, 80, 310, 116);
      return h + K.t(70, 190, 'un camino', 's tm') + K.t(245, 190, 'otro camino', 's tm') + K.f(f, K.r(160, 114, 170, 44, 'fn', 8));
    },
  });

  const cadena = (t, k) => { let n = t.n, i = 0; while (i < k && n % t.p === 0) { n /= t.p; i++; } return { n, i }; };
  tiros('dv-torre-factores', {
    perilla: () => ({ et: 'Veces que está', min: 0, max: 6, cara: v => v, lee: v => `${v} ${v === 1 ? 'vez' : 'veces'}` }), meta: t => t.r, alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const k = Math.floor((v || 0) * f + 1e-6), X = i => 24 + i * 48;
      let h = K.t(170, 18, `¿cuántos ${t.p} hay dentro del ${t.n}?`, '') + K.c(X(0), 70, 19, 'fc') + K.t(X(0), 75, t.n, '');
      for (let i = 1; i <= k; i++) {
        const antes = cadena(t, i - 1), ahora = cadena(t, i);
        h += K.l(X(i - 1) + 20, 70, X(i) - 20, 70, 'lm');
        if (ahora.i < i) { h += K.c(X(i), 70, 19, 'ff') + K.t(X(i), 76, '✗', 'b'); break; }
        h += K.c(X(i), 70, 19, 'fa') + K.t(X(i), 75, antes.n / t.p, '') + K.r(X(i) - 17, 98, 34, 26, 'fg', 5) + K.t(X(i), 116, t.p, '');
      }
      if (f >= 1 && v != null) h += K.t(170, 144, v === t.r ? 'ya no queda ninguno por sacar' : v < t.r ? 'todavía queda por sacar' : 'esa división no es exacta', v === t.r ? 's to' : 's tf');
      return h;
    },
    falla: (t, v) => (v < t.r ? `Sacaste ${v}: lo que queda, ${cadena(t, v).n}, todavía se divide entre ${t.p}.` : `Son demasiadas: llega una división entre ${t.p} que no es exacta.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta las veces y suelta: el número se divide.',
  });

  // ------------------------------------------------------------------------------------------------ 4 · máximo común divisor
  const COM = () => malla(8, 4, 100, 50, 72, 40);
  toca('dv-comunes', {
    sitios: COM, cara: (K, p, i) => K.t(COM()[i].x, COM()[i].y + 6, p.nums[i], 'b'), alto: () => 174,
    fondo: (K, p) => { const u = 240 / Math.max(p.a, p.b); return [p.a, p.b].map((n, i) => K.t(60, 24 + i * 30, n, 'b', 'end') + K.r(72, 10 + i * 30, n * u, 18, i ? 'fg' : 'fa', 4)).join(''); },
    va: (p, i) => p.a % p.nums[i] === 0 && p.b % p.nums[i] === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const d = p.nums[i], n = p.a % d ? p.a : p.b; return `El ${n} entre ${d} deja ${n % d}: el ${d} no es común.`; },
    falta: () => 'Falta un divisor que sirve para los dos números.', pie: 'Toca los divisores comunes.',
  });

  figura('dv-bolsas', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'bolsas iguales' }],
    ok: (v, p) => v.n === gcd(p.a, p.b), sol: p => ({ n: gcd(p.a, p.b) }), texto: p => `${gcd(p.a, p.b)} bolsas, con ${p.a / gcd(p.a, p.b)} y ${p.b / gcd(p.a, p.b)}`, alto: () => 232, ms: 1700, pie: 'Mueve cuántas bolsas armas.',
    dib(v, K, p, f) {
      const n = R(v.n);
      if (!f) {
        let y = 16, h = '';
        [[p.a, p.na, 'fa'], [p.b, p.nb, 'fg']].forEach(([m, nom, c]) => { h += K.t(170, y, `${m} ${nom}`, 's') + rango(m, i => K.c(37 + (i % 20) * 14, y + 14 + Math.floor(i / 20) * 14, 5, c)).join(''); y += 20 + Math.ceil(m / 20) * 14 + 14; });
        return h + K.t(170, 164, `repartir en ${n} ${n === 1 ? 'bolsa' : 'bolsas'}`, 'ta');
      }
      const qa = Math.floor(p.a / n), qb = Math.floor(p.b / n), sa = p.a % n, sb = p.b % n;
      let h = rango(Math.ceil(f * n), i => { const x = 16 + (i % 6) * 52, y = 8 + Math.floor(i / 6) * 36; return K.r(x, y, 48, 31, 'fc', 7) + K.t(x + 15, y + 20, qa, 's ta') + K.t(x + 33, y + 20, qb, 's tg'); }).join('');
      if (f >= 1) h += K.t(170, 168, sa || sb ? `sobran ${sa} ${p.na} y ${sb} ${p.nb}` : 'no sobra nada', sa || sb ? 's tf' : 's to');
      return h;
    },
    aviso: (v, p) => (p.a % v.n || p.b % v.n ? `Con ${v.n} bolsas iguales sobran ${p.a % v.n} ${p.na} y ${p.b % v.n} ${p.nb}.` : 'No sobra nada, pero se pueden armar más bolsas.'),
    bien: (v, p) => `${v.n} bolsas, cada una con ${p.a / v.n} ${p.na} y ${p.b / v.n} ${p.nb}.`,
  });

  const grupos = p => [p.izq, p.med, p.der, [p.mcd]], metasV = p => grupos(p).flat();
  const juzgaV = (q, p) => { let i = 0; return grupos(p).flatMap(g => { const queda = [...g]; return g.map(() => { const k = queda.indexOf(q[i++]?.[0]); if (k < 0) return false; queda.splice(k, 1); return true; }); }); };
  const colu = (x, n) => rango(n, j => ({ x, y: 92 + (j - (n - 1) / 2) * 40, w: 36, h: 36 }));
  rotula('dv-venn-primos', {
    slots: p => [...colu(92, p.izq.length), ...colu(170, p.med.length), ...colu(248, p.der.length), { x: 214, y: 202, w: 56, h: 36 }],
    fichas: p => p.fichas, metas: metasV, juzga: juzgaV, texto: p => `en el centro ${p.med.join(' · ')}: el MCD es ${p.mcd}`, alto: () => 226,
    bien: p => `El centro guarda ${p.med.join(' · ')}: multiplicados dan ${p.mcd}.`,
    aviso(q, p) {
      const i = juzgaV(q, p).indexOf(false), a = p.izq.length, b = a + p.med.length, c = b + p.der.length;
      if (i < a) return `A la izquierda van los primos que solo le quedan al ${p.na}.`;
      if (i < b) return 'En el centro van solo los primos que tienen los dos, emparejados.';
      if (i < c) return `A la derecha van los primos que solo le quedan al ${p.nb}.`;
      return 'El MCD se obtiene multiplicando lo que quedó en el centro.';
    },
    fondo: (K, p, f) => K.c(126, 92, 76, 'fa') + K.c(214, 92, 76, 'fg') + K.t(38, 24, p.na, 'b ta') + K.t(302, 24, p.nb, 'b tg') + K.t(176, 207, 'MCD =', 'b', 'end')
      + K.f(f, K.t(38, 168, 'solo uno', 's tm') + K.t(170, 179, 'de los dos', 's to') + K.t(302, 168, 'solo uno', 's tm')),
  });

  // Los cuadrados más grandes posibles, uno tras otro, hasta llenar el rectángulo de A × B.
  const cuadros = (A, B) => { const out = []; let x = 0, y = 0, w = A, h = B, c = 0; while (w > 0 && h > 0) { const s = Math.min(w, h); out.push([x, y, s, c]); if (w >= h) { x += s; w -= s; if (w < s) c++; } else { y += s; h -= s; if (h < s) c++; } } return out; };
  rotula('dv-cuadrados-euclides', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: 174 + i * 44, w: 56, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 286, aviso: avisa, bien: p => p.ok,
    fondo(K, p, f) {
      const u = 280 / p.A, x0 = 36, y0 = 8;
      let h = K.r(x0, y0, p.A * u, p.B * u, 'fc', 0) + K.t(x0 - 8, y0 + p.B * u / 2 + 5, p.B, 's', 'end') + K.t(x0 + p.A * u / 2, y0 + p.B * u + 17, p.A, 's');
      const q = cuadros(p.A, p.B);
      h += q.slice(0, Math.ceil((f || 0) * q.length)).map(([x, y, s, c]) => K.r(x0 + x * u, y0 + y * u, s * u, s * u, ['fa', 'fg', 'ff', 'fo'][c % 4], 0) + K.t(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, 's')).join('');
      return h + [`cuadrados de lado ${p.B} que caben`, 'ancho de la franja que sobra', 'lado del último cuadrado'].map((t, i) => K.t(246, 179 + i * 44, t, 's', 'end')).join('');
    },
  });

  const PAR = () => rango(6, i => ({ x: i % 2 ? 248 : 92, y: 28 + Math.floor(i / 2) * 52, w: 140, h: 42 }));
  toca('dv-primos-entre-si', {
    sitios: PAR, cara: (K, p, i) => K.t(PAR()[i].x, PAR()[i].y + 6, `${p.pares[i][0]} y ${p.pares[i][1]}`, 'b'), alto: () => 158,
    va: (p, i) => gcd(...p.pares[i]) === 1, dice: (p, i) => `${p.pares[i][0]} y ${p.pares[i][1]}`,
    no: (p, i) => { const [a, b] = p.pares[i]; return `El ${a} y el ${b} se pueden dividir los dos entre ${gcd(a, b)}.`; },
    falta: () => 'Falta otra pareja: busca si comparten algún divisor además del 1.', pie: 'Toca las parejas primas entre sí.',
  });

  XG.cuenta('dv-reparte-trozos', 74, (K, p, f) => {
    const u = 270 / Math.max(p.a, p.b);
    return [p.a, p.b].map((n, i) => { const y = 12 + i * 34; return K.t(44, y + 14, n, 's', 'end') + K.r(52, y, n * u, 20, i ? 'fg' : 'fa', 3) + rango(Math.floor((f || 0) * (n / p.s - 1) + 1e-6), j => K.l(52 + (j + 1) * p.s * u, y - 3, 52 + (j + 1) * p.s * u, y + 23, 'gr')).join(''); }).join('');
  });
  ariGuia('dv-reparte-trozos', 'rotula');

  tiros('dv-corta-cinta', {
    perilla: () => ({ et: 'Largo del trozo (cm)', min: 0, max: 20, cara: v => v, lee: v => `${v} cm` }), meta: t => t.r, alto: 154, ms: 1700,
    dib(t, v, K, p, f) {
      const u = 292 / Math.max(t.a, t.b);
      let h = '';
      [t.a, t.b].forEach((n, i) => {
        const y = 30 + i * 54;
        h += K.t(24, y - 8, `cinta de ${n} cm`, 's', 'start') + K.r(24, y, n * u, 24, i ? 'fg' : 'fa', 3);
        if (!v || !f) return;
        const van = Math.floor(f * Math.floor(n / v) + 1e-6);
        h += rango(van, j => K.l(24 + (j + 1) * v * u, y - 3, 24 + (j + 1) * v * u, y + 27, 'gr')).join('');
        if (f >= 1 && n % v) h += K.r(24 + (n - n % v) * u, y, (n % v) * u, 24, 'ff', 2);
      });
      if (f >= 1 && v) h += K.t(170, 144, t.a % v || t.b % v ? `sobran ${t.a % v} y ${t.b % v} cm` : 'no sobra nada', t.a % v || t.b % v ? 's tf' : 's to');
      return h;
    },
    falla: (t, v) => (!v ? 'Cada trozo tiene que medir algo.' : t.a % v || t.b % v ? `Con trozos de ${v} cm sobran ${t.a % v} y ${t.b % v} cm.` : `Con ${v} cm no sobra nada, pero hay un trozo más largo.`),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el largo y suelta: las cintas se cortan.',
  });

  // ------------------------------------------------------------------------------------------------ 5 · mínimo común múltiplo
  const OCHO = () => malla(8, 4, 58, 50, 72, 40);
  toca('dv-multiplos-comunes', {
    sitios: OCHO, cara: (K, p, i) => K.t(OCHO()[i].x, OCHO()[i].y + 6, p.nums[i], 'b'), alto: () => 132,
    fondo: (K, p) => K.t(170, 20, `múltiplos de ${p.a} y también de ${p.b}`, 'ta'),
    va: (p, i) => p.nums[i] % p.a === 0 && p.nums[i] % p.b === 0, dice: (p, i) => p.nums[i],
    no: (p, i) => { const n = p.nums[i], d = n % p.a ? p.a : p.b; return `El ${n} entre ${d} deja ${n % d}: no está en las dos listas.`; },
    falta: () => 'Falta otro número que está en las dos listas.', pie: 'Toca los múltiplos comunes.',
  });

  const ruedas = p => { const k = Math.min(60 / Math.max(p.a, p.b), 132 / (p.a + p.b)), r1 = p.a * k, r2 = p.b * k, x1 = 170 - r1 - r2 - 5 + r1; return { r1, r2, x1, x2: x1 + r1 + r2 + 10 }; };
  const vueltas = p => mcm(p.a, p.b) / p.a;
  figura('dv-engranajes', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'vueltas de la rueda pequeña' }],
    ok: (v, p) => v.n === vueltas(p), sol: p => ({ n: vueltas(p) }), texto: p => `${vueltas(p)} vueltas de la pequeña`, alto: () => 264, ms: 2200, pie: 'Mueve las vueltas. Al comprobar giran.',
    dib(v, K, p, f) {
      const n = R(v.n), { r1, r2, x1, x2 } = ruedas(p), y = 100;
      const rueda = (x, r, dientes, giro, cls) => K.c(x, y, r, cls) + rango(dientes, i => { const g = giro + i * 360 / dientes; return K.l(...K.at(x, y, r, g), ...K.at(x, y, r + 5, g), 'gr'); }).join('') + K.l(x, y, ...K.at(x, y, r - 4, 90 + giro), 'lf gr') + K.c(...K.at(x, y, r - 7, 90 + giro), 5, 'fF') + K.c(x, y, 4, 'fk');
      let h = K.t(170, 16, `vueltas de la pequeña: ${n}`, 's') + K.l(x1, y - r1 - 16, x1, y - r1 - 8, 'lg gr') + K.l(x2, y - r2 - 16, x2, y - r2 - 8, 'lg gr');
      const g = f * n * 360;
      h += rueda(x1, r1, p.a, -g, 'fa') + rueda(x2, r2, p.b, g * p.a / p.b, 'fg') + K.t(x1, 184, `${p.a} dientes`, 's ta') + K.t(x2, 184, `${p.b} dientes`, 's tg');
      if (f >= 1) { const ok = n * p.a % p.b === 0; h += K.t(170, 202, ok ? 'las dos marcas vuelven arriba' : 'la marca grande quedó corrida', ok ? 's to' : 's tf'); }
      return h;
    },
    aviso: (v, p) => (v.n * p.a % p.b ? `Con ${v.n} vueltas pasan ${v.n * p.a} dientes: la grande no completa vueltas enteras.` : 'Las marcas coinciden, pero ya habían coincidido antes.'),
    bien: (v, p) => `Pasan ${v.n * p.a} dientes: ${v.n} vueltas de la pequeña y ${v.n * p.a / p.b} de la grande.`,
  });

  figura('dv-balanza-mcm', {
    ini: p => ({ m: p.paso }), manijas: p => [{ k: 'm', min: p.paso, max: p.max, paso: p.paso, et: 'el MCM' }],
    ok: (v, p) => p.g * v.m === p.a * p.b, sol: p => ({ m: p.a * p.b / p.g }), texto: p => `MCM = ${p.a * p.b / p.g}`, alto: () => 222, ms: 1200, pie: 'Mueve el MCM.',
    dib(v, K, p, f) {
      const m = R(v.m), I = p.a * p.b, D = p.g * m, t = f * Math.max(-1, Math.min(1, (I - D) / I * 2)) * 16, yl = 62 + t, yr = 62 - t;
      const plato = (x, y, s, cls) => K.l(x, y, x, y + 14, 'lm') + K.r(x - 56, y + 14, 112, 38, cls, 8) + K.t(x, y + 39, s, 'b');
      let h = K.t(170, 18, `MCD = ${p.g}`, 'ta') + K.p([[154, 132], [186, 132], [170, 68]], 'fc') + K.l(78, yl, 262, yr, 'la gr') + K.c(170, 62, 5, 'fA') + plato(78, yl, `${p.a} × ${p.b}`, 'fa') + plato(262, yr, `${p.g} × ${m}`, 'fg');
      if (f >= 1) h += K.t(78, 148, I, 'ta') + K.t(262, 148, D, I === D ? 'to' : 'tf');
      return h;
    },
    aviso: (v, p) => `${p.g} × ${v.m} = ${p.g * v.m} y ${p.a} × ${p.b} = ${p.a * p.b}: la balanza no queda pareja.`,
    bien: (v, p) => `Quedan iguales: ${p.a} × ${p.b} = ${p.g} × ${v.m}.`,
  });

  const CAL = d => [50 + ((d - 1) % 6) * 48, 40 + Math.floor((d - 1) / 6) * 34];
  figura('dv-calendario', {
    ini: () => ({ d: 1 }),
    manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, en: v => CAL(R(v.d)), rot: v => String(R(v.d)),
      de: (x, y) => { const c = Math.max(0, Math.min(5, R((x - 50) / 48))), f = Math.max(0, Math.min(Math.ceil(p.max / 6) - 1, R((y - 40) / 34))); return Math.min(p.max, f * 6 + c + 1); } }],
    ok: (v, p) => v.d === mcm(p.a, p.b), sol: p => ({ d: mcm(p.a, p.b) }), texto: p => `el día ${mcm(p.a, p.b)}`, alto: () => 234, ms: 1800, pie: 'Arrastra la marca hasta el día.',
    dib(v, K, p, f) {
      const d = R(v.d);
      let h = K.t(170, 16, 'día 0: hoy se hicieron las dos', 's tm');
      h += rango(p.max, i => {
        const k = i + 1, [x, y] = CAL(k), visto = f > 0 && k <= f * p.max, a = k % p.a === 0, b = k % p.b === 0;
        return K.r(x - 21, y - 14, 42, 28, visto && a && b ? 'fo' : 'fc', 6) + K.t(x, y + 5, k, 's') + (visto && a ? K.c(x - 14, y - 7, 4, 'fG') : '') + (visto && b ? K.c(x + 14, y - 7, 4, 'fA') : '');
      }).join('');
      const [x, y] = CAL(d);
      h += K.r(x - 23, y - 16, 46, 32, 'fn', 8);
      return h + K.f(f, K.c(18, 220, 4, 'fG') + K.t(28, 224, p.na, 's tg', 'start') + K.c(182, 220, 4, 'fA') + K.t(192, 224, p.nb, 's ta', 'start'));
    },
    aviso: (v, p) => (v.d % p.a || v.d % p.b ? `El día ${v.d} no coinciden: no toca ${v.d % p.a ? p.na : p.nb}.` : `El día ${v.d} coinciden, pero ya habían coincidido antes.`),
    bien: (v, p) => `El día ${v.d} vuelven a tocar las dos tareas.`,
  });

  const LX = s => 34 + s * 7.2;
  tiros('dv-luces-juntas', {
    perilla: () => ({ et: 'Segundo', min: 0, max: 40, cara: v => v, lee: v => `segundo ${v}` }), meta: t => t.r, alto: 154, ms: 1900,
    dib(t, v, K, p, f) {
      const hasta = (v || 0) * f;
      let h = '';
      [t.a, t.b].forEach((n, i) => {
        const y = 44 + i * 52;
        h += K.t(34, y - 18, `cada ${n} segundos`, 's', 'start') + K.l(LX(0), y, LX(40), y, 'lm') + K.c(LX(0), y, 6, i ? 'fG' : 'fA');
        h += rango(Math.floor(hasta / n + 1e-6), j => K.c(LX((j + 1) * n), y, 6, i ? 'fG' : 'fA')).join('');
      });
      h += rango(5, i => K.t(LX(i * 10), 124, i * 10, 's tm')).join('');
      if (f >= 1 && v) { const si = v % t.a === 0 && v % t.b === 0; h += K.l(LX(v), 34, LX(v), 108, si ? 'lo gr d' : 'lf gr d') + K.t(170, 146, si ? `en el ${v} encienden las dos` : `en el ${v} no encienden las dos`, si ? 's to' : 's tf'); }
      return h;
    },
    falla: (t, v) => (!v ? 'En el segundo 0 salen juntas: busca la próxima vez.' : v % t.a || v % t.b ? `En el segundo ${v} no encienden las dos.` : 'Ahí coinciden, pero ya habían coincidido antes.'),
    cuenta: t => `$${t.c}$`, pie: 'Estira hasta el segundo y suelta: las luces corren.',
  });
}
;
//#archivo js/games/ari-escena-signos.js
// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): juegos propios sobre XG.figura, XG.rotula y
// XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se hizo. En una figura las
// manijas desaparecen al calificar: por eso con f > 0 el dibujo pinta lo que eligió el estudiante.
//   sg-altura       params { cero, cosas: [{ n, el, v }] }                         v { h0, h1, h2 }  alturas sobre y bajo el 0
//   sg-orden        params { nums, extra }                                         rótulos: del más frío al más caliente
//   sg-espejo       params { expr, a, veces, min, max }                            v { x }  opuesto repetido
//   sg-gemelos      params { d, min, max }                                         v { a, b }  los dos con |x| = d
//   sg-pasos-entre  params { a, b, na, nb, min, max }                              v { d }  pasos entre dos números
//   sg-sonar        params { tiros: [{ q, r, c, e? }] }                            posición en la recta (−10 a 10)
//   sg-neutros      params { r, n }                                                v { p, q }  fichas +1 y −1
//   sg-salto-falta  params { de, a, na, nb, min, max }                             v { d }  número que se suma
//   sg-opuesto-suma params { filas: [{ izq, base, m: [opuesto, resultado] }], fichas }
//   sg-magico       params { celdas: [9], huecos, suma, extra }                    cuadro mágico con signos
//   sg-piramide     params { filas, huecos: [[fila, col]], extra, mira }           cada ladrillo suma los dos de abajo
//   sg-ascensor     params { tiros }                                               piso (−10 a 10)
//   sg-patron       params { n, veces, dadas, fichas }                             la columna que explica menos por menos
//   sg-pelicula     params { vel, t, min, max }                                    v { x }  dónde estaba o estará
//   sg-reparte      params { d, n, L }                                             v { q }  cociente con signo
//   sg-potencias    params { filas: [{ e, m, abre, mira }], extra }
//   sg-orden-pasos  params { va, et, metas, fichas, mira, ok }
//   sg-voltea       params { tiros }                                               resultado (−15 a 15)
{
  const M = n => String(n).replace('-', '−');                          // menos tipográfico en el dibujo
  const R = n => M(Math.round(n));
  const P = n => (n < 0 ? `(${M(n)})` : `${n}`);                        // negativo entre paréntesis, en el dibujo
  const T = n => (n < 0 ? `(${n})` : `${n}`);                           // lo mismo en TeX
  const clip = x => Math.max(0, Math.min(1, x));
  const entre = (x, a, b) => Math.max(a, Math.min(b, x));
  const primero = (q, metas) => metas.findIndex((m, k) => q[k][0] !== m);
  // Recta horizontal de min a max a la altura y; `cada` dice qué números se escriben.
  const recta = (K, min, max, y, cada = 1) => {
    const X = v => 20 + (v - min) / (max - min) * 300;
    let h = K.l(10, y, 330, y, 'lm');
    for (let v = min; v <= max; v++) {
      h += K.l(X(v), y - (v ? 4 : 9), X(v), y + (v ? 4 : 9), v ? 'lm' : 'la gr');
      if (v % cada === 0) h += K.t(X(v), y + 24, M(v), v ? 's tm' : 's ta');
    }
    return { h, X, de: x => min + (x - 20) / 300 * (max - min) };
  };
  const curva = (x1, x2, y, alto, cls) => `<path class="xl ${cls}" d="M${Math.round(x1 * 10) / 10} ${y} Q${Math.round((x1 + x2) * 5) / 10} ${Math.round((y - alto) * 10) / 10} ${Math.round(x2 * 10) / 10} ${y}"/>`;

  // ============================================================================================ lección 1 · orden y distancia
  const YA = v => 114 - v * 12, XA = i => 120 + i * 80;
  XG.figura('sg-altura', {
    ini: p => Object.fromEntries(p.cosas.map((c, i) => [`h${i}`, 0])),
    manijas: p => p.cosas.map((c, i) => ({ k: `h${i}`, min: -8, max: 8, paso: 1, r: 12, rot: v => R(v[`h${i}`]), en: v => [XA(i), YA(v[`h${i}`])], de: (x, y) => (114 - y) / 12 })),
    ok: (v, p) => p.cosas.every((c, i) => v[`h${i}`] === c.v),
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`h${i}`, c.v])),
    texto: p => p.cosas.map(c => `${c.n}: ${M(c.v)}`).join(', '),
    alto: () => 244, pie: 'Arrastra cada punto hacia arriba o hacia abajo. Cada marca es un metro.',
    dib(v, K, p, f) {
      let h = K.r(52, YA(0), 286, 96, 'fa', 4) + K.l(44, YA(8), 44, YA(-8), 'lm');
      for (let k = -8; k <= 8; k++) h += K.l(40, YA(k), 48, YA(k), k ? 'lm' : 'la gr') + (k % 2 ? '' : K.t(34, YA(k) + 4, M(k), k ? 's tm' : 's ta', 'end'));
      h += K.l(48, YA(0), 338, YA(0), 'la gr') + K.t(322, YA(0) - 7, p.cero, 's ta');
      p.cosas.forEach((c, i) => {
        h += K.l(XA(i), YA(8), XA(i), YA(-8), 'lm d') + K.t(XA(i), 236, c.n, 's');
        if (f > 0) {
          const y = YA(v[`h${i}`] * clip(f * 1.25)), bien = Math.round(v[`h${i}`]) === c.v;
          h += K.l(XA(i), YA(0), XA(i), y, 'lg gr') + K.c(XA(i), y, 9, 'fg');
          if (f >= 1) h += K.t(XA(i) + 24, YA(v[`h${i}`]) + 5, bien ? '✓' : '✗', bien ? 'b to' : 'b tg');
        }
      });
      return h;
    },
    aviso(v, p) {
      const i = p.cosas.findIndex((c, k) => v[`h${k}`] !== c.v), c = p.cosas[i];
      return Math.sign(v[`h${i}`]) !== Math.sign(c.v)
        ? `${c.el} está ${c.v > 0 ? 'por encima' : 'por debajo'} del 0: su número es ${c.v > 0 ? 'positivo' : 'negativo'}.`
        : `${c.el}: cuenta otra vez los metros desde el 0, una marca por cada metro.`;
    },
    bien: () => 'Por encima del 0 van los positivos y por debajo, los negativos.',
  });
  ariGuia('sg-altura', 'figura');

  const orden = p => [...p.nums].sort((a, b) => a - b).map(M);
  XG.rotula('sg-orden', {
    slots: p => p.nums.map((_, i) => ({ x: 224, y: 164 - i * 42, w: 88, h: 36 })),
    fichas: p => [...orden(p), ...p.extra.map(M)], metas: orden, alto: () => 190,
    texto: p => orden(p).join(' < '),
    fondo: (K, p, f) => K.r(42, 22, 16, 142, 'fc', 8) + K.c(50, 166, 14, 'fg') + K.r(46, 164 - 136 * f, 8, 136 * f, 'fg sn', 4)
      + K.t(118, 43, 'más caliente', 's ta') + K.t(118, 169, 'más frío', 's tm')
      + K.f(f, K.ar(296, 180, 296, 180 - 156 * f, 'la gr') + K.t(296, 14, 'crece', 's ta')),
    aviso(q, p) {
      const m = orden(p), i = primero(q, m);
      if (!m.includes(q[i][0])) return `El ${q[i][0]} no está en la lista: mira bien el signo de cada número.`;
      return i === 0 ? 'Abajo va el más frío: entre los negativos, el que está más lejos del 0.' : 'Compara de a dos: el menor es el que queda más a la izquierda en la recta, y va más abajo.';
    },
    bien: p => `De abajo hacia arriba: ${orden(p).join(' < ')}.`,
  });
  ariGuia('sg-orden', 'rotula');

  const fin = p => (p.veces % 2 ? -p.a : p.a);
  XG.figura('sg-espejo', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v.x), en: v => [20 + (v.x - p.min) / (p.max - p.min) * 300, 126], de: x => p.min + (x - 20) / 300 * (p.max - p.min) }],
    ok: (v, p) => v.x === fin(p), sol: p => ({ x: fin(p) }),
    texto: p => `${p.expr} = ${M(fin(p))}`,
    alto: () => 180, pie: 'Arrastra el punto hasta el valor de la expresión.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 126, p.max - p.min > 16 ? 2 : 1);
      let h = K.t(170, 28, p.expr, 'B ta') + L.h + K.l(L.X(0), 58, L.X(0), 112, 'la d') + K.t(L.X(0), 52, 'espejo', 's tm');
      h += K.l(L.X(p.a), 94, L.X(p.a), 126, 'lg') + K.c(L.X(p.a), 126, 5, 'fg') + K.t(entre(L.X(p.a), 40, 300), 86, `sale de ${M(p.a)}`, 's tg');
      if (f > 0) {
        for (let i = 0; i < p.veces; i++) {
          const g = clip(f * p.veces - i), de = i % 2 ? -p.a : p.a, x = L.X(de) + (L.X(-de) - L.X(de)) * g;
          if (g > 0) h += curva(L.X(de), x, 126, 56 - i * 14, i % 2 ? 'lf gr' : 'la gr') + (g < 1 ? K.c(x, 126 - (56 - i * 14) * 2 * g * (1 - g), 5, 'fA') : '');
        }
        h += K.c(L.X(v.x), 126, 8, 'fn');
        if (f >= 1) h += K.c(L.X(fin(p)), 126, 5, 'fo') + K.t(170, 172, `${p.expr} = ${M(fin(p))}`, Math.round(v.x) === fin(p) ? 'to' : 'tg');
      }
      return h;
    },
    aviso: (v, p) => (v.x === -fin(p) ? 'Quedaste del lado contrario: cuenta cuántas veces se pide el opuesto.' : 'El opuesto queda a la misma distancia del 0: cuenta las marcas desde el centro.'),
    bien: (v, p) => `${p.veces} ${p.veces === 1 ? 'vuelta' : 'vueltas'} sobre el espejo del 0: termina en ${M(fin(p))}.`,
  });
  ariGuia('sg-espejo', 'figura');

  XG.figura('sg-gemelos', {
    ini: () => ({ a: -1, b: 1 }),
    manijas: p => ['a', 'b'].map(k => {
      const y = k === 'a' ? 70 : 162, X = v => 20 + (v - p.min) / (p.max - p.min) * 300;
      return { k, min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v[k]), en: v => [X(v[k]), y], de: x => p.min + (x - 20) / 300 * (p.max - p.min) };
    }),
    ok: (v, p) => Math.abs(v.a) === p.d && Math.abs(v.b) === p.d && v.a !== v.b,
    sol: p => ({ a: -p.d, b: p.d }),
    texto: p => `$|{-${p.d}}| = ${p.d}$ y $|${p.d}| = ${p.d}$`,
    alto: () => 192, pie: 'Hay dos puntos: arrastra cada uno a su lugar.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 108, p.max - p.min > 16 ? 2 : 1);
      let h = K.t(170, 24, `distancia al 0: ${p.d} pasos`, 'ta') + L.h + K.l(L.X(v.a), 82, L.X(v.a), 104, 'la') + K.l(L.X(v.b), 136, L.X(v.b), 150, 'lg');
      if (f > 0) {
        h += K.r(L.X(Math.min(0, v.a * f)), 96, Math.abs(L.X(v.a * f) - L.X(0)), 8, 'fA', 2) + K.r(L.X(Math.min(0, v.b * f)), 139, Math.abs(L.X(v.b * f) - L.X(0)), 8, 'fg', 2);
        h += K.c(L.X(v.a), 70, 9, 'fa') + K.c(L.X(v.b), 162, 9, 'fg');
        if (f >= 1) h += K.t(88, 48, `|${R(v.a)}| = ${Math.abs(Math.round(v.a))}`, Math.abs(Math.round(v.a)) === p.d ? 'to' : 'tg') + K.t(252, 48, `|${R(v.b)}| = ${Math.abs(Math.round(v.b))}`, Math.abs(Math.round(v.b)) === p.d ? 'to' : 'tg');
      }
      return h;
    },
    aviso: (v, p) => (Math.abs(v.a) !== p.d || Math.abs(v.b) !== p.d ? 'Cuenta las marcas desde el 0: algún punto no está a la distancia pedida.' : 'Los dos quedaron en el mismo lugar: hay uno a cada lado del 0.'),
    bien: (v, p) => `Los dos están a ${p.d} pasos del 0, uno a cada lado.`,
  });
  ariGuia('sg-gemelos', 'figura');

  const pasos = p => Math.abs(p.a - p.b);
  XG.figura('sg-pasos-entre', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 20, paso: 1, et: 'pasos entre las dos banderas' }],
    ok: (v, p) => v.d === pasos(p), sol: p => ({ d: pasos(p) }),
    texto: p => `$|{${p.a}} - ${T(p.b)}| = ${pasos(p)}$`,
    alto: () => 200, pie: 'Mueve la perilla. Al comprobar se caminan los pasos.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 100, p.max - p.min > 16 ? 2 : 1), dir = Math.sign(p.b - p.a);
      let h = L.h;
      [[p.a, p.na, 'fa', 'ta'], [p.b, p.nb, 'fg', 'tg']].forEach(([x, n, c, t]) => { h += K.l(L.X(x), 56, L.X(x), 100, 'lm') + K.c(L.X(x), 100, 5, c) + K.t(entre(L.X(x), 54, 286), 48, `${n}: ${M(x)}`, `s ${t}`); });
      if (f > 0) {
        const n = v.d * f;
        let k = 0;
        for (let i = 0; i < n - 0.02; i++) {
          const a = p.a + dir * i, b = p.a + dir * (i + 1);
          if (b < p.min || b > p.max) break;
          h += curva(L.X(a), L.X(b), 100, 24, i % 2 ? 'lg gr' : 'la gr'); k = i + 1;
        }
        h += K.t(170, 22, `${k} ${k === 1 ? 'paso' : 'pasos'}`, f >= 1 ? (Math.round(v.d) === pasos(p) ? 'b to' : 'b tg') : 'b ta') + K.c(L.X(entre(p.a + dir * n, p.min, p.max)), 100, 6, 'fn');
      }
      return h;
    },
    lee: v => `$\\text{pasos: } ${Math.round(v.d)}$`,
    aviso: (v, p) => (v.d === 0 ? 'Sin pasos no se llega: cuenta las marcas de una bandera a la otra.' : v.d < pasos(p) ? 'Se queda corto: cuenta una por una las marcas hasta la otra bandera.' : 'Se pasa de la otra bandera: cuenta de nuevo, marca por marca.'),
    bien: (v, p) => `Entre ${M(p.a)} y ${M(p.b)} hay ${pasos(p)} pasos.`,
  });
  ariGuia('sg-pasos-entre', 'figura');

  // Tiros sobre una escena con signo: la perilla va de 0 a 2·off y se lee restando off (el 0 de la perilla no lanza).
  const lanzar = (name, { off, et, lee, alto, dib, avisos }) => {
    XG.tiros(name, {
      perilla: () => ({ et, min: 0, max: 2 * off, cara: v => v - off, lee: v => lee(M(v - off)) }),
      meta: t => t.r + off, alto, ms: 1400,
      dib: (t, v, K, p, f) => dib(K, v == null ? null : v - off, f, v != null && v - off === t.r),
      falla(t, v) {
        const n = v - off;
        return t.e?.[n] || (n === -t.r ? avisos[2] : n > t.r ? avisos[0] : avisos[1]);
      },
      cuenta: t => `$${t.c}$`, pie: 'Estira hasta tu respuesta y suelta.',
    });
    ariGuia(name, 'tiros');
  };
  lanzar('sg-sonar', {
    off: 10, et: 'Dónde cae la señal', lee: n => `en ${n}`, alto: 150,
    avisos: ['La señal cayó a la derecha del lugar: cuenta de nuevo en la recta.', 'La señal cayó a la izquierda del lugar: cuenta de nuevo en la recta.', 'Cayó al otro lado del 0: revisa el signo.'],
    dib(K, n, f, si) {
      const L = recta(K, -10, 10, 112, 2);
      let h = L.h + K.p([[142, 30], [198, 30], [188, 44], [152, 44]], 'fa') + K.l(170, 30, 170, 14, 'la gr') + K.p([[170, 14], [186, 20], [170, 26]], 'fg');
      if (n == null || f <= 0) return h;
      const x = 170 + (L.X(n) - 170) * f, y = 50 + 62 * f - 36 * Math.sin(Math.PI * f);
      h += K.l(170, 50, x, y, 'lm d') + K.c(x, y, 7, 'fA') + K.arc(x, y, 8 + 10 * f, 20, 160, 'la');
      if (f >= 1) h += K.c(L.X(n), 112, 11, 'fn') + K.t(entre(L.X(n), 24, 316), 82, M(n), si ? 'b to' : 'b tg');
      return h;
    },
  });

  // ============================================================================================ lección 2 · sumar y restar
  const XF = i => 34 + i * 30;
  XG.figura('sg-neutros', {
    ini: () => ({ p: 0, q: 0 }),
    manijas: () => [{ k: 'p', min: 0, max: 10, paso: 1, et: 'fichas de +1' }, { k: 'q', min: 0, max: 10, paso: 1, et: 'fichas de −1' }],
    ok: (v, p) => v.p + v.q === p.n && v.p - v.q === p.r,
    sol: p => ({ p: (p.n + p.r) / 2, q: (p.n - p.r) / 2 }),
    texto: p => `${(p.n + p.r) / 2} fichas de +1 y ${(p.n - p.r) / 2} fichas de −1`,
    alto: () => 232, pie: 'Mueve las dos perillas para poner fichas en la mesa.',
    dib(v, K, p, f) {
      const a = Math.round(v.p), b = Math.round(v.q), par = Math.min(a, b), k = Math.floor(par * clip(f * 1.15) + 0.001);
      let h = K.t(170, 20, `en la mesa: ${a + b} fichas`, 'ta');
      for (let i = 0; i < a; i++) h += K.f(i < k ? 0.25 : 1, K.c(XF(i), 54, 12, 'fa') + K.t(XF(i), 58, '+1', 's'));
      for (let i = 0; i < b; i++) h += K.f(i < k ? 0.25 : 1, K.r(XF(i) - 12, 82, 24, 24, 'ff', 5) + K.t(XF(i), 98, '−1', 's'));
      for (let i = 0; i < k; i++) h += K.l(XF(i), 66, XF(i), 82, 'lg gr');
      if (f > 0) h += K.t(170, 130, f >= 1 ? `quedan: ${M(a - b)}` : 'cada pareja vale 0', f >= 1 ? (a - b === p.r && a + b === p.n ? 'b to' : 'b tg') : 's tm');
      return h;
    },
    lee: v => `$${Math.round(v.p)} + (${v.q ? '-' : ''}${Math.round(v.q)}) = ${Math.round(v.p) - Math.round(v.q)}$`,
    aviso: (v, p) => (v.p + v.q !== p.n ? `Van ${v.p + v.q} fichas en la mesa y deben ser ${p.n}.` : 'Son las fichas justas, pero al cancelar las parejas no queda lo pedido: mira cuáles deben sobrar.'),
    bien: (v, p) => `Cada pareja de +1 y −1 vale 0: al final quedan ${M(p.r)}.`,
  });
  ariGuia('sg-neutros', 'figura');

  const salto = p => p.a - p.de;
  XG.figura('sg-salto-falta', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: -14, max: 14, paso: 1, et: 'número que se suma' }],
    ok: (v, p) => v.d === salto(p), sol: p => ({ d: salto(p) }),
    texto: p => `$${p.de} + ${T(salto(p))} = ${p.a}$`,
    alto: () => 192, pie: 'Mueve la perilla: positivo camina a la derecha y negativo, a la izquierda.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 94, p.max - p.min > 16 ? 2 : 1);
      let h = L.h + K.c(L.X(p.de), 94, 6, 'fa') + K.t(entre(L.X(p.de), 48, 292), 54, `${p.na}: ${M(p.de)}`, 's ta') + K.c(L.X(p.a), 94, 11, 'fn') + K.t(entre(L.X(p.a), 48, 292), 54, `${p.nb}: ${M(p.a)}`, 's tg');
      h += K.l(L.X(p.de), 62, L.X(p.de), 88, 'la d') + K.l(L.X(p.a), 62, L.X(p.a), 80, 'lg d');
      if (f > 0) {
        const x = entre(p.de + v.d * f, p.min, p.max);
        h += K.ar(L.X(p.de), 74, L.X(x), 74, v.d < 0 ? 'lf gr' : 'la gr') + K.c(L.X(x), 94, 6, 'fg');
        if (f >= 1) { const d = Math.round(v.d); h += K.t(170, 24, `${M(p.de)} + ${P(d)} = ${M(p.de + d)}`, d === salto(p) ? 'b to' : 'b tg'); }
      }
      return h;
    },
    lee: (v, p) => `$${p.de} + ${T(Math.round(v.d))} = ${p.de + Math.round(v.d)}$`,
    aviso: (v, p) => (v.d === 0 ? 'Sumar 0 no mueve nada: la meta está en otro lugar.' : Math.sign(v.d) !== Math.sign(salto(p)) ? 'El salto va hacia el otro lado: mira si la meta está a la derecha o a la izquierda.' : 'El sentido está bien, pero no el tamaño: cuenta los pasos hasta la meta.'),
    bien: (v, p) => `De ${M(p.de)} a ${M(p.a)} se llega sumando ${M(salto(p))}.`,
  });
  ariGuia('sg-salto-falta', 'figura');

  const metasR = p => p.filas.flatMap(f => f.m);
  XG.rotula('sg-opuesto-suma', {
    slots: p => p.filas.flatMap((_, j) => [{ x: 196, y: 30 + j * 54, w: 52, h: 40 }, { x: 282, y: 30 + j * 54, w: 56, h: 40 }]),
    fichas: p => p.fichas, metas: metasR, alto: p => p.filas.length * 54 + 16,
    texto: p => p.filas.map(f => `${f.izq} = ${f.base} + ${f.m[0].startsWith('−') ? `(${f.m[0]})` : f.m[0]} = ${f.m[1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, j) => { const y = 35 + j * 54; return K.t(100, y, q.izq, '', 'end') + K.t(113, y, '=', 'tm') + K.t(165, y, `${q.base} +`, '', 'end') + K.t(238, y, '=', 'tm') + K.f(f, K.t(196, y + 26, 'el opuesto', 's ta')); }).join(''),
    aviso(q, p) {
      const i = primero(q, metasR(p));
      return i % 2 === 0 ? 'Cambia la resta por una suma y pon el opuesto del número que se restaba.' : 'Ahora haz la suma ya cambiada: parte del primer número y camina según el signo del segundo.';
    },
    bien: () => 'Restar es sumar el opuesto: cambian la operación y el signo del segundo número.',
  });
  ariGuia('sg-opuesto-suma', 'rotula');

  const huecosM = p => p.huecos.map(i => p.celdas[i]);
  const XM3 = c => 106 + c * 64, YM3 = r => 52 + r * 48;
  XG.rotula('sg-magico', {
    slots: p => p.huecos.map(i => ({ x: XM3(i % 3), y: YM3(Math.floor(i / 3)), w: 56, h: 40 })),
    fichas: p => [...huecosM(p), ...p.extra], metas: huecosM, alto: () => 198,
    texto: p => p.huecos.map(i => `fila ${Math.floor(i / 3) + 1}, columna ${i % 3 + 1}: ${p.celdas[i]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(170, 18, `cada línea de tres suma ${p.suma}`, 'ta');
      p.celdas.forEach((c, i) => { if (!p.huecos.includes(i)) h += K.r(XM3(i % 3) - 28, YM3(Math.floor(i / 3)) - 20, 56, 40, 'fc', 8) + K.t(XM3(i % 3), YM3(Math.floor(i / 3)) + 5, c, 'b'); });
      for (let k = 0; k < 3; k++) h += K.f(f * 3 - k, K.t(300, YM3(k) + 5, `= ${p.suma}`, 's to') + K.t(XM3(k), 190, `= ${p.suma}`, 's to'));
      return h;
    },
    aviso: (q, p) => `Busca una fila, columna o diagonal de esa casilla que ya tenga dos números: las tres deben sumar ${p.suma}.`,
    bien: p => `Todas las filas, columnas y diagonales suman ${p.suma}.`,
  });
  ariGuia('sg-magico', 'rotula');

  const XP3 = (r, c) => 170 + (c - r / 2) * 76, YP3 = r => 30 + r * 48;
  const metasP = p => p.huecos.map(([r, c]) => p.filas[r][c]);
  XG.rotula('sg-piramide', {
    slots: p => p.huecos.map(([r, c]) => ({ x: XP3(r, c), y: YP3(r), w: 64, h: 40 })),
    fichas: p => [...metasP(p), ...p.extra], metas: metasP, alto: () => 180,
    texto: p => p.filas.map(f => f.join('  ')).join(' / '),
    fondo(K, p, f) {
      let h = '';
      p.filas.forEach((fila, r) => fila.forEach((v, c) => { if (!p.huecos.some(([a, b]) => a === r && b === c)) h += K.r(XP3(r, c) - 32, YP3(r) - 20, 64, 40, 'fc', 6) + K.t(XP3(r, c), YP3(r) + 5, v, 'b'); }));
      h += K.t(170, 172, 'cada ladrillo suma los dos de abajo', 's tm');
      for (let r = 0; r < 2; r++) for (let c = 0; c <= r; c++) h += K.f(f * 3 - (2 - r), K.l(XP3(r + 1, c), YP3(r + 1) - 18, XP3(r, c) - 16, YP3(r) + 18, 'la gr') + K.l(XP3(r + 1, c + 1), YP3(r + 1) - 18, XP3(r, c) + 16, YP3(r) + 18, 'la gr'));
      return h;
    },
    aviso: (q, p) => p.mira[primero(q, metasP(p))],
    bien: () => 'Cada ladrillo quedó igual a la suma de los dos que lo sostienen.',
  });
  ariGuia('sg-piramide', 'rotula');

  const YS = n => 118 - n * 10;
  lanzar('sg-ascensor', {
    off: 10, et: 'Piso donde queda', lee: n => `piso ${n}`, alto: 232,
    avisos: ['Quedó más arriba de lo que da la cuenta: haz los movimientos uno por uno.', 'Quedó más abajo de lo que da la cuenta: haz los movimientos uno por uno.', 'Quedó al otro lado de la calle: revisa el signo del resultado.'],
    dib(K, n, f, si) {
      let h = K.r(130, 8, 80, 220, 'fn', 8);
      for (let k = -10; k <= 10; k++) h += K.l(130, YS(k), k % 2 ? 136 : 140, YS(k), k ? 'lm' : 'la gr') + (k % 2 ? '' : K.t(118, YS(k) + 4, M(k), k ? 's tm' : 's ta', 'end'));
      h += K.l(210, YS(0), 300, YS(0), 'lg gr') + K.t(268, YS(0) - 8, 'calle', 's tg') + K.t(268, YS(0) + 20, 'sótanos', 's tm');
      const y = n == null ? YS(0) : YS(n * f), piso = n == null ? 0 : Math.round(n * f);
      return h + K.l(176, 8, 176, y - 10, 'lm') + K.r(150, y - 10, 52, 20, f >= 1 && n != null ? (si ? 'fo' : 'ff') : 'fa', 5) + K.t(176, y + 5, M(piso), 's');
    },
  });

  // ============================================================================================ lección 3 · multiplicar y dividir
  const metasT = p => p.veces.slice(p.dadas).map(k => M(k * p.n));
  XG.rotula('sg-patron', {
    slots: p => p.veces.slice(p.dadas).map((_, i) => ({ x: 222, y: 26 + (i + p.dadas) * 42, w: 60, h: 36 })),
    fichas: p => p.fichas, metas: metasT, alto: p => p.veces.length * 42 + 8,
    texto: p => p.veces.map(k => `${P(k)} · ${P(p.n)} = ${M(k * p.n)}`).join('; '),
    fondo: (K, p, f) => p.veces.map((k, i) => {
      const y = 31 + i * 42;
      return K.t(150, y, `${P(k)} · ${P(p.n)}`, 'b', 'end') + K.t(168, y, '=', 'tm') + (i < p.dadas ? K.t(222, y, M(k * p.n), 'b') : '')
        + (i ? K.f(f * p.veces.length - i, K.t(298, y - 20, `${p.n < 0 ? '+' : '−'}${Math.abs(p.n)}`, 'to') + K.ar(274, y - 36, 274, y - 8, 'lo')) : '');
    }).join(''),
    aviso: () => 'Mira cuánto cambia el resultado de un renglón al siguiente y sigue con el mismo paso hacia abajo.',
    bien: p => `Cada renglón ${p.n < 0 ? 'sube' : 'baja'} ${Math.abs(p.n)}: por eso un negativo por un negativo sale positivo.`,
  });
  ariGuia('sg-patron', 'rotula');

  const estaba = p => p.vel * p.t;
  const cuando = t => (t < 0 ? `hace ${-t} s` : `dentro de ${t} s`);
  XG.figura('sg-pelicula', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v.x), en: v => [20 + (v.x - p.min) / (p.max - p.min) * 300, 104], de: x => p.min + (x - 20) / 300 * (p.max - p.min) }],
    ok: (v, p) => v.x === estaba(p), sol: p => ({ x: estaba(p) }),
    texto: p => `$${T(p.vel)} \\cdot ${T(p.t)} = ${estaba(p)}$ m`,
    alto: () => 172, pie: 'Arrastra el punto al metro donde está en ese momento.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 104, 3);
      let h = K.t(170, 20, `velocidad: ${M(p.vel)} metros por segundo`, 's ta') + K.t(170, 42, `pregunta: ${cuando(p.t)}`, 's tg') + L.h;
      h += K.l(L.X(0), 66, L.X(0), 90, 'la d') + K.t(L.X(0), 62, 'ahora', 's tm');
      if (f > 0) {
        const x = estaba(p) * f, px = L.X(x);
        h += K.l(L.X(0), 78, px, 78, p.t < 0 ? 'lf gr' : 'la gr') + K.c(px, 70, 6, 'fA') + K.l(px, 76, px, 88, 'la gr') + K.c(L.X(v.x), 104, 9, 'fn');
        if (f >= 1) h += K.c(L.X(estaba(p)), 104, 5, 'fo') + K.t(170, 154, `${P(p.vel)} · ${P(p.t)} = ${M(estaba(p))}`, Math.round(v.x) === estaba(p) ? 'b to' : 'b tg');
      }
      return h;
    },
    lee: v => `$\\text{posición: } ${Math.round(v.x)}$`,
    aviso: (v, p) => (v.x === 0 ? 'En el 0 está ahora; en otro momento está en otro lugar.'
      : v.x === -estaba(p) ? (p.t < 0 ? 'Hacia atrás en el tiempo se deshace el camino: estaba al otro lado.' : 'Revisa hacia qué lado camina: lo dice el signo de la velocidad.')
      : 'Cuenta los metros: recorre los de un segundo tantas veces como segundos pasen.'),
    bien: (v, p) => `${cuando(p.t)[0].toUpperCase()}${cuando(p.t).slice(1)}: metro ${M(estaba(p))}, porque ${P(p.vel)} · ${P(p.t)} = ${M(estaba(p))}.`,
  });
  ariGuia('sg-pelicula', 'figura');

  const coc = p => p.n / p.d;
  XG.figura('sg-reparte', {
    ini: () => ({ q: 0 }),
    manijas: () => [{ k: 'q', min: -10, max: 10, paso: 1, et: 'cociente: veces que se repite' }],
    ok: (v, p) => v.q === coc(p), sol: p => ({ q: coc(p) }),
    texto: p => `$${p.n} \\div ${T(p.d)} = ${coc(p)}$, porque $${T(p.d)} \\cdot ${T(coc(p))} = ${p.n}$`,
    alto: () => 204, pie: 'Mueve la perilla hasta que la cadena de saltos caiga en el aro.',
    dib(v, K, p, f) {
      const X = x => 170 + x * 144 / p.L;
      let h = K.t(170, 26, `${M(p.n)} ÷ ${P(p.d)}`, 'B ta') + K.t(170, 50, `salto: ${M(p.d)}   ¿cuántas veces?`, 's tm');
      h += K.l(12, 100, 328, 100, 'lm') + K.l(X(0), 91, X(0), 109, 'la gr') + K.t(X(0), 124, '0', 's ta') + K.c(X(p.n), 100, 10, 'fn') + K.t(entre(X(p.n), 30, 310), 124, M(p.n), 's tg');
      if (f > 0) {
        const n = Math.abs(v.q) * f, paso = p.d * Math.sign(v.q);
        let x = 0;
        for (let i = 0; i < n - 0.02; i++) {
          const g = clip(n - i), a = paso * i, b = paso * (i + g);
          if (Math.abs(X(a + paso) - 170) > 156) break;
          h += curva(X(a), X(b), 100, 30 * g, v.q < 0 ? 'lf gr' : 'la gr'); x = b;
        }
        h += K.c(X(x), 100, 5, 'fg');
        if (f >= 1) { const q = Math.round(v.q); h += K.t(170, 144, `${P(p.d)} · ${P(q)} = ${M(p.d * q)}`, q === coc(p) ? 'b to' : 'b tg'); }
      }
      return h;
    },
    lee: (v, p) => `$${T(p.d)} \\cdot ${T(Math.round(v.q))} = ${p.d * Math.round(v.q)}$`,
    aviso: (v, p) => (v.q === 0 ? 'Con cero repeticiones el producto es 0: no llega al dividendo.' : v.q === -coc(p) ? 'El tamaño está bien, pero cae al otro lado: revisa el signo del cociente.' : 'Multiplica el divisor por tu número y compara con el dividendo.'),
    bien: (v, p) => `${M(p.n)} ÷ ${P(p.d)} = ${M(coc(p))}: la cadena cae justo en el aro.`,
  });
  ariGuia('sg-reparte', 'figura');

  const metasQ = p => p.filas.map(f => f.m);
  XG.rotula('sg-potencias', {
    slots: p => p.filas.map((_, i) => ({ x: 178, y: 28 + i * 48, w: 64, h: 40 })),
    fichas: p => [...metasQ(p), ...p.extra], metas: metasQ, alto: p => p.filas.length * 48 + 10,
    texto: p => p.filas.map(f => `${f.e} = ${f.m}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, i) => { const y = 33 + i * 48; return K.t(126, y, q.e, 'b', 'end') + K.t(136, y, '=', 'tm') + K.f(f * p.filas.length - i, K.t(276, y, q.abre, 's ta')); }).join(''),
    aviso: (q, p) => p.filas[primero(q, metasQ(p))].mira,
    bien: () => 'El menos solo se repite cuando está dentro del paréntesis.',
  });
  ariGuia('sg-potencias', 'rotula');

  XG.rotula('sg-orden-pasos', {
    slots: p => p.metas.map((_, i) => ({ x: 246, y: 72 + i * 46, w: 72, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => p.metas.length * 46 + 52,
    texto: p => p.va.join(' = '),
    fondo(K, p, f) {
      const k = Math.min(p.va.length - 1, Math.floor(f * (p.va.length - 1) + 0.001));
      return K.t(170, 28, p.va[k], f > 0 ? 'b to' : 'b ta') + p.et.map((t, i) => K.t(200, 77 + i * 46, t, 's', 'end')).join('');
    },
    aviso: (q, p) => p.mira[primero(q, p.metas)],
    bien: p => p.ok,
  });
  ariGuia('sg-orden-pasos', 'rotula');

  lanzar('sg-voltea', {
    off: 15, et: 'Resultado', lee: n => `en ${n}`, alto: 150,
    avisos: ['Cayó a la derecha del resultado: revisa la cuenta paso a paso.', 'Cayó a la izquierda del resultado: revisa la cuenta paso a paso.', 'Cayó al otro lado del 0: cuenta los signos menos.'],
    dib(K, n, f, si) {
      const L = recta(K, -15, 15, 108, 3);
      let h = L.h + K.t(68, 20, 'negativos', 's tf') + K.t(272, 20, 'positivos', 's ta') + K.l(170, 24, 170, 96, 'lm d');
      if (n == null || f <= 0) return h + K.c(170, 96, 9, 'fa');
      const x = 170 + (L.X(n) - 170) * f, y = 96 - 160 * f * (1 - f);
      h += curva(170, x, 96, 80 * f, n < 0 ? 'lf d' : 'la d') + K.c(x, y, 9, n < 0 ? 'ff' : 'fa');
      if (f >= 1) h += K.c(L.X(n), 108, 11, 'fn') + K.t(entre(L.X(n), 24, 316), 74, M(n), si ? 'b to' : 'b tg');
      return h;
    },
  });
}
;
//#archivo js/games/ari-escena-fracciones.js
// Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): juegos dibujados sobre XG.figura, XG.rotula,
// XG.marca y XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que eligió el
// estudiante y muestra por qué.
{
  const R = Math.round;
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const mcm = (a, b) => a / mcd(a, b) * b;
  const tf = (n, d) => `\\tfrac{${n}}{${d}}`;
  const red = (n, d) => { const g = mcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };
  // Barra partida en d partes iguales; se llenan n a partir de la parte `desde`.
  const barra = (K, x, y, w, h, d, n, cls = 'fa', desde = 0) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (const i of rango(Math.min(n, d - desde))) s += K.r(x + (desde + i) * w / d, y, w / d, h, cls, 2);
    for (let i = 1; i < d; i++) s += K.l(x + i * w / d, y, x + i * w / d, y + h, 'lm');
    return s;
  };
  // Torta partida en d porciones iguales, con n pintadas desde arriba.
  const torta = (K, x, y, r, d, n, cls = 'fg') => rango(d).map(i => K.sec(x, y, r, 90 - i * 360 / d, 90 - (i + 1) * 360 / d, i < n ? cls : 'fc')).join('');

  // ============================================================================== 1 · qué es una fracción
  // Armar la torta: en cuántas partes y cuántas se comieron.  params { d, quedan }   v { d, n }
  figura('fr-torta', {
    ini: () => ({ d: 2, n: 0 }),
    manijas: () => [{ k: 'd', min: 2, max: 12, paso: 1, et: 'partes iguales' }, { k: 'n', min: 0, max: 12, paso: 1, et: 'porciones comidas' }],
    ok: (v, p) => v.d === p.d && v.n === p.d - p.quedan, sol: p => ({ d: p.d, n: p.d - p.quedan }),
    texto: p => `$${p.d}$ partes y $${p.d - p.quedan}$ comidas: $${tf(p.d - p.quedan, p.d)}$`, alto: () => 262, pie: 'Mueve las dos perillas.',
    dib(v, K, p, f) {
      const d = R(v.d), n = R(v.n), dos = n > d;
      let h = torta(K, dos ? 106 : 170, 76, 60, d, Math.min(n, d));
      if (dos) h += torta(K, 238, 76, 60, d, n - d);
      return h + K.f(f, K.t(170, 160, `${n} de ${d}: ${n}/${d} comidas`, v.d === p.d && n === p.d - p.quedan ? 'b to' : 'b tf'));
    },
    lee: v => `$${tf(R(v.n), R(v.d))}$`,
    aviso: (v, p) => (v.d !== p.d ? 'El número de partes sale de cuántas personas se reparten la torta.' : v.n === p.quedan ? 'Pintaste las que siguen en la bandeja: se piden las comidas.' : 'Cuenta cuántas porciones faltan en la bandeja: esas son las comidas.'),
    bien: (v, p) => `De ${p.d} porciones quedan ${p.quedan}, así que se comieron ${p.d - p.quedan}.`,
  });

  // La fracción de un grupo: al comprobar, los objetos se acomodan en grupos iguales.  params { total, d, n, cosas }   v { k }
  figura('fr-grupo', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, et: `${p.cosas} que se toman` }],
    ok: (v, p) => v.k * p.d === p.total * p.n, sol: p => ({ k: p.total * p.n / p.d }),
    texto: p => `$${p.total} \\div ${p.d} = ${p.total / p.d}$ y $${p.n} \\cdot ${p.total / p.d} = ${p.total * p.n / p.d}$`, alto: () => 180, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), cada = p.total / p.d, cols = Math.min(10, p.total), gw = Math.min(58, 320 / p.d);
      let h = '';
      for (const i of rango(p.total)) {
        const x0 = 170 + (i % cols - (cols - 1) / 2) * 30, y0 = 36 + Math.floor(i / cols) * 30;
        const g = Math.floor(i / cada), j = i % cada, x1 = 170 + (g - (p.d - 1) / 2) * gw + (j % 2 - 0.5) * 19, y1 = 32 + Math.floor(j / 2) * 20;
        h += K.c(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 8, i < k ? 'fg' : 'fc');
      }
      const alto = Math.ceil(cada / 2) * 20 + 6;
      for (const g of rango(p.d)) h += K.f(f * 2 - 1, K.r(170 + (g - (p.d - 1) / 2) * gw - 23, 19, 46, alto, g < p.n ? 'fn gr' : 'fn d', 8));
      return h + K.f(f * 2 - 1, K.t(170, 118, `${p.n} grupos de ${cada} son ${p.n * cada}`, 'to'));
    },
    lee: (v, p) => `$\\text{${R(v.k)} de ${p.total}}$`,
    aviso: (v, p) => (v.k === p.total / p.d ? 'Ese es un solo grupo: el número de arriba pide más de uno.' : v.k * p.d > p.total * p.n ? `Tomaste de más. Reparte los ${p.total} en ${p.d} grupos iguales y toma solo ${p.n}.` : `Te faltan. Reparte los ${p.total} en ${p.d} grupos iguales y toma ${p.n}.`),
    bien: (v, p) => `${p.d} grupos de ${p.total / p.d}; se toman ${p.n}: ${v.k} ${p.cosas}.`,
  });

  // Parte de un grupo con dos clases.  params { a, b, na, nb, et, metas, fichas, mira, trampas, ok }
  rotula('fr-del-conjunto', {
    slots: p => p.metas.map((_, i) => ({ x: 274, y: 104 + i * 48, w: 76, h: 40 })), alto: p => 104 + p.metas.length * 48 - 18,
    fondo(K, p, f) {
      const n = p.a + p.b, u = Math.min(32, 300 / n), X = i => 170 + (i - (n - 1) / 2) * u;
      let h = rango(n).map(i => K.c(X(i), 30, 11, i < p.a ? 'fa' : 'fg')).join('');
      h += K.t(24, 68, `${p.a} ${p.na}`, 'ta', 'start') + K.t(316, 68, `${p.b} ${p.nb}`, 'tg', 'end');
      h += K.f(f, K.r(X(0) - 15, 15, (n - 1) * u + 30, 30, 'fn gr', 15) + K.t(170, 68, `en total ${n}`, 'to'));
      return h + p.et.map((t, i) => K.t(222, 109 + i * 48, t, '', 'end')).join('');
    },
  });

  // La fracción en la recta: cada unidad partida en d.  params { d, hi, n }   v { k }
  figura('fr-en-recta', {
    ini: () => ({ k: 0 }), alto: () => 136, ms: 1600, pie: 'Arrastra el punto por la recta.',
    manijas: p => [{ k: 'k', min: 0, max: p.d * p.hi, paso: 1, en: v => [22 + v.k * 296 / (p.d * p.hi), 76], de: x => (x - 22) * p.d * p.hi / 296 }],
    ok: (v, p) => v.k === p.n, sol: p => ({ k: p.n }), texto: p => `${p.n} saltos de $${tf(1, p.d)}$ desde el 0`,
    dib(v, K, p, f) {
      const T = p.d * p.hi, X = k => 22 + k * 296 / T, k = R(v.k);
      let h = K.l(14, 76, 326, 76, 'gr');
      for (let i = 0; i <= T; i++) h += i % p.d ? K.l(X(i), 71, X(i), 81, 'lm') : K.l(X(i), 64, X(i), 88, '') + K.t(X(i), 108, i / p.d, 'b');
      for (const i of rango(Math.ceil(f * k))) h += K.arc((X(i) + X(i + 1)) / 2, 66, (X(1) - X(0)) / 2, 180, 0, 'lg');
      return h + K.f(f, K.t(170, 30, `${k} saltos de 1/${p.d} llegan a ${k}/${p.d}`, k === p.n ? 'to' : 'tf'));
    },
    aviso: (v, p) => (v.k < p.n ? `Todavía no llegas: cada marca vale 1/${p.d} y se cuentan desde el 0.` : `Te pasaste: cuenta las marcas de 1/${p.d} desde el 0, sin saltarte los enteros.`),
    bien: (v, p) => `Son ${p.n} saltos de 1/${p.d} desde el 0.`,
  });

  // Escribir la fracción de cada dibujo.  params { figs: [{ t: 'barra' | 'torta' | 'doble', d, n, c }], metas, fichas, mira, trampas, ok }
  rotula('fr-lee-dibujo', {
    slots: p => p.figs.map((_, i) => ({ x: 62 + i * 108, y: 140, w: 72, h: 40 })), alto: () => 166,
    fondo: (K, p, f) => p.figs.map((g, i) => {
      const x = 62 + i * 108;
      const d = g.t === 'barra' ? barra(K, x - 46, 38, 92, 34, g.d, g.n, 'fg') : g.t === 'torta' ? torta(K, x, 55, 32, g.d, g.n)
        : torta(K, x - 26, 55, 24, g.d, Math.min(g.d, g.n)) + torta(K, x + 26, 55, 24, g.d, Math.max(0, g.n - g.d));
      return d + K.f(f, K.t(x, 107, g.c, 's to'));
    }).join(''),
  });

  // De fracción impropia a número mixto.  params { n, d, maxE }   v { e, s }
  figura('fr-mixto', {
    ini: () => ({ e: 0, s: 0 }),
    manijas: p => [{ k: 'e', min: 0, max: p.maxE, paso: 1, et: `${p.cosa || 'tortas'} completas` }, { k: 's', min: 0, max: p.d + 2, paso: 1, et: 'porciones sueltas' }],
    ok: (v, p) => v.e === Math.floor(p.n / p.d) && v.s === p.n % p.d, sol: p => ({ e: Math.floor(p.n / p.d), s: p.n % p.d }),
    texto: p => `$${tf(p.n, p.d)} = ${Math.floor(p.n / p.d)}\\,${tf(p.n % p.d, p.d)}$`, alto: () => 220, ms: 1100, pie: 'Arma las completas y las sueltas.',
    dib(v, K, p, f) {
      const e = R(v.e), s = R(v.s), partes = [...rango(e).map(() => p.d), ...rango(Math.ceil(s / p.d)).map(i => Math.min(p.d, s - i * p.d))];
      let h = partes.map((n, i) => torta(K, 170 + (i - (partes.length - 1) / 2) * 50, 46, 22, p.d, n, i < e ? 'fg' : 'fa')).join('');
      if (!partes.length) h = K.t(170, 52, 'todavía no hay porciones', 's tm');
      const t = e * p.d + s;
      return h + K.f(f, K.t(170, 100, `${e} · ${p.d} + ${s} = ${t} porciones`, t === p.n && s < p.d ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${R(v.e)} \\cdot ${p.d} + ${R(v.s)} = ${R(v.e) * p.d + R(v.s)}$`,
    aviso(v, p) { const t = v.e * p.d + v.s; return t !== p.n ? `Así hay ${t} porciones y deben ser exactamente ${p.n}.` : `Con ${v.s} sueltas todavía se arma otra torta completa.`; },
    bien: (v, p) => `${v.e} tortas de ${p.d} porciones y ${v.s} sueltas son las ${p.n}.`,
  });

  // En movimiento: la rana salta de 1/d en 1/d.  params { tiros: [{ q, d, n, m: 'meta', c }] }
  tiros('fr-tiro-saltos', {
    perilla: () => ({ et: 'Saltos', min: 0, max: 16, lee: v => `${v} ${v === 1 ? 'salto' : 'saltos'}` }), meta: t => t.n, alto: 146, ms: 1700,
    dib(t, v, K, p, f) {
      const X = u => 20 + u * 75, m = t.n / t.d;
      let h = K.l(14, 96, 326, 96, 'gr');
      for (let i = 0; i <= 4 * t.d; i++) h += i % t.d ? K.l(X(i / t.d), 91, X(i / t.d), 101, 'lm') : K.l(X(i / t.d), 85, X(i / t.d), 107, '') + K.t(X(i / t.d), 128, i / t.d, 'b');
      h += K.l(X(m), 40, X(m), 96, 'la d') + K.t(X(m), 30, `meta ${t.m}`, 'ta');
      const k = (v || 0) * f;
      for (const i of rango(Math.floor(k))) h += K.arc((X(i / t.d) + X((i + 1) / t.d)) / 2, 96, 37.5 / t.d, 180, 0, 'lg');
      return h + K.c(X(k / t.d), 96 - (k % 1 ? Math.sin(Math.PI * (k % 1)) * 18 : 0), 7, f >= 1 && v === t.n ? 'fo' : 'fG');
    },
    falla: (t, v) => (v < t.n ? 'Se quedó antes de la meta: cuenta todos los pedazos, también los de los enteros.' : 'Se pasó de la meta: cuenta los pedazos que caben hasta la línea.'),
    cuenta: t => t.c, pie: 'Estira hasta el número de saltos y suelta.',
  });

  // ============================================================================== 2 · equivalentes, simplificar y comparar
  // Amplificar: factor arriba, factor abajo y numerador nuevo.  params { a: [n, d], d, metas, fichas, mira, trampas, ok }
  rotula('fr-amplifica', {
    slots: () => [{ x: 170, y: 24, w: 66, h: 38 }, { x: 170, y: 100, w: 66, h: 38 }, { x: 280, y: 42, w: 62, h: 38 }], alto: () => 190,
    fondo(K, p, f) {
      let h = K.t(62, 50, p.a[0], 'B') + K.l(44, 62, 80, 62, 'gr') + K.t(62, 92, p.a[1], 'B') + K.t(222, 70, '=', 'B');
      h += K.ar(90, 36, 130, 26, 'lm') + K.ar(210, 26, 244, 36, 'lm') + K.ar(90, 88, 130, 98, 'lm') + K.ar(210, 98, 244, 88, 'lm');
      h += K.l(252, 66, 308, 66, 'gr') + K.t(280, 96, p.d, 'B');
      return h + K.f(f, barra(K, 20, 130, 300, 22, p.a[1], p.a[0], 'fa') + barra(K, 20, 160, 300, 22, p.d, p.a[0] * p.d / p.a[1], 'fg'));
    },
  });

  // Simplificar: agrupar la barra en bloques iguales, lo más grandes posible.  params { n, d }   v { g }
  figura('fr-simplifica', {
    ini: () => ({ g: 1 }), manijas: () => [{ k: 'g', min: 1, max: 12, paso: 1, et: 'pedazos en cada bloque' }],
    ok: (v, p) => v.g === mcd(p.n, p.d), sol: p => ({ g: mcd(p.n, p.d) }),
    texto: p => { const g = mcd(p.n, p.d); return `bloques de ${g}: $${tf(p.n, p.d)} = ${tf(p.n / g, p.d / g)}$`; }, alto: () => 172, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const g = R(v.g), u = 300 / p.d, bien = p.n % g === 0 && p.d % g === 0;
      let h = barra(K, 20, 36, 300, 40, p.d, p.n, 'fg');
      for (let i = 0; i < p.d; i += g) h += K.r(20 + i * u + 1.5, 32, Math.min(g, p.d - i) * u - 3, 48, 'fn gr', 6);
      return h + K.t(170, 20, `${p.n} pintados de ${p.d}`, 's tm') + K.f(f, K.t(170, 108, bien ? `en bloques: ${p.n / g} de ${p.d / g}` : 'hay bloques mezclados o incompletos', bien && g === mcd(p.n, p.d) ? 'to' : 'tf'));
    },
    lee: (v, p) => { const g = R(v.g); return p.n % g === 0 && p.d % g === 0 ? `$${tf(p.n, p.d)} = ${tf(p.n / g, p.d / g)}$` : ''; },
    aviso: (v, p) => (p.n % v.g || p.d % v.g ? 'Con ese tamaño queda un bloque incompleto o con pintados y sin pintar a la vez.' : 'Esos bloques sirven, pero se pueden armar otros más grandes.'),
    bien: (v, p) => `Cada bloque tiene ${v.g}: quedan ${p.n / v.g} de ${p.d / v.g}.`,
  });

  // Escalera de simplificar.  params { ini, div, metas: [fracción, '÷ k', fracción], fichas, mira, trampas, ok }
  rotula('fr-escalera', {
    slots: () => [{ x: 122, y: 74, w: 66, h: 40 }, { x: 198, y: 28, w: 56, h: 38 }, { x: 284, y: 74, w: 66, h: 40 }], alto: () => 140,
    fondo: (K, p, f) => K.t(36, 80, p.ini, 'b') + K.ar(64, 74, 84, 74, 'lm') + K.t(74, 56, p.div, 'tg') + K.ar(160, 74, 246, 74, 'lm') +
      K.f(f, K.t(170, 126, `${p.ini} = ${p.metas[0]} = ${p.metas[2]}`, 'to')),
  });

  // Tocar las fracciones que valen lo mismo.  params { a: [n, d], fichas: ['8/12', …] }
  const par = s => s.split('/').map(Number);
  const vale = (s, a) => par(s)[0] * a[1] === a[0] * par(s)[1];
  const sit3 = (n, y0) => rango(n).map(i => ({ x: 62 + (i % 3) * 108, y: y0 + Math.floor(i / 3) * 56, w: 98, h: 46 }));
  marca('fr-gemelas', {
    sitios: p => sit3(p.fichas.length, 62), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 69 + Math.floor(i / 3) * 56, p.fichas[i], 'b'),
    fondo: (K, p) => K.t(170, 22, `¿cuáles valen ${p.a.join('/')}?`, 'b ta'), alto: p => 34 + Math.ceil(p.fichas.length / 3) * 56,
    sol: p => rango(p.fichas.length).filter(i => vale(p.fichas[i], p.a)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !vale(p.fichas[k], p.a)); return i >= 0 ? `${p.fichas[i]} simplificada es ${red(...par(p.fichas[i]))}, no ${p.a.join('/')}.` : 'Falta alguna: simplifica cada fracción antes de decidir.'; },
    bien: p => `Todas las marcadas se simplifican hasta ${p.a.join('/')}.`, texto: p => p.fichas.filter(s => vale(s, p.a)).join(', '), pie: 'Toca todas las que valen lo mismo.',
  });

  // Poner <, > o = entre dos fracciones.  params { pares: [[[n, d], [n, d]]], metas, fichas, mira, trampas, ok }
  rotula('fr-signos', {
    slots: p => p.pares.map((_, i) => ({ x: 170, y: 26 + i * 62, w: 52, h: 38 })), alto: p => p.pares.length * 62 + 4,
    fondo: (K, p, f) => p.pares.map(([a, b], i) => {
      const y = 26 + i * 62;
      return K.t(74, y + 6, a.join('/'), 'b') + K.t(266, y + 6, b.join('/'), 'b') + K.f(f, barra(K, 16, y + 22, 116, 12, a[1], a[0], 'fa') + barra(K, 208, y + 22, 116, 12, b[1], b[0], 'fg'));
    }).join(''),
  });

  // En movimiento: numerador de la equivalente.  params { tiros: [{ q, a: [n, d], d }] }
  const eq = t => t.a[0] * t.d / t.a[1];
  tiros('fr-tiro-equivale', {
    perilla: t => ({ et: 'Numerador', min: 0, max: t.d, lee: v => `${v} de ${t.d}` }), meta: eq, alto: 160, ms: 1500,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f;
      let h = K.t(20, 24, `${t.a[0]}/${t.a[1]}`, 'b ta', 'start') + barra(K, 20, 32, 300, 30, t.a[1], t.a[0], 'fa');
      h += K.t(20, 92, `?/${t.d}`, 'b tg', 'start') + barra(K, 20, 100, 300, 30, t.d, 0) + K.r(20, 100, k * 300 / t.d, 30, f >= 1 ? (v === eq(t) ? 'fo' : 'ff') : 'fg', 3);
      return h + K.l(20 + 300 * t.a[0] / t.a[1], 26, 20 + 300 * t.a[0] / t.a[1], 138, 'la d') + K.f(f >= 1 ? 1 : 0, K.t(320, 92, `${v}/${t.d}`, 'b', 'end'));
    },
    falla: (t, v) => (v === t.a[0] + t.d - t.a[1] ? 'Sumaste lo mismo arriba y abajo: se multiplica por el mismo número.' : v > eq(t) ? 'La barra de abajo quedó más larga que la de arriba.' : 'La barra de abajo quedó más corta que la de arriba.'),
    cuenta: t => `$${tf(...t.a)} = ${tf(eq(t), t.d)}$`, pie: 'Estira hasta el numerador y suelta.',
  });

  // ============================================================================== 3 · sumar y restar
  // Lo que queda de una barra.  params { d, a, b, na, nb }   v { k }
  figura('fr-junta', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.d, paso: 1, et: 'cuadros que quedan' }],
    ok: (v, p) => v.k === p.d - p.a - p.b, sol: p => ({ k: p.d - p.a - p.b }),
    texto: p => `$${tf(p.d, p.d)} - ${tf(p.a, p.d)} - ${tf(p.b, p.d)} = ${tf(p.d - p.a - p.b, p.d)}$`, alto: () => 186, ms: 1400, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), u = 300 / p.d, t = p.a + p.b + k;
      let h = barra(K, 20, 36, 300, 44, p.d, 0) + K.r(320 - k * u, 36, k * u, 44, 'fa', 3);
      h += K.f(f * 2, K.r(20, 32, p.a * u, 26, 'ff', 4) + K.t(20 + p.a * u / 2, 24, p.na, 's tf'));
      h += K.f(f * 2 - 0.6, K.r(20 + p.a * u, 58, p.b * u, 26, 'fg', 4) + K.t(20 + (p.a + p.b / 2) * u, 100, p.nb, 's tg'));
      return h + K.f(f * 2 - 1, K.t(170, 120, `${p.a} + ${p.b} + ${k} = ${t} cuadros`, t === p.d ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${tf(R(v.k), p.d)}$`,
    aviso: (v, p) => (v.k === p.a + p.b ? 'Eso es lo que se comieron entre los dos, no lo que queda.' : v.k > p.d - p.a - p.b ? 'Marcaste más de lo que sobra: los pedazos se montan unos sobre otros.' : 'Marcaste menos de lo que sobra: quedan cuadros sin dueño.'),
    bien: (v, p) => `Comieron ${p.a + p.b} de ${p.d}; quedan ${v.k}.`,
  });

  // El menor número de pedazos que sirve para las dos barras.  params { a: [n, d], b: [n, d], max }   v { m }
  figura('fr-comun', {
    ini: () => ({ m: 1 }), manijas: p => [{ k: 'm', min: 1, max: p.max, paso: 1, et: 'pedazos en cada barra' }],
    ok: (v, p) => v.m === mcm(p.a[1], p.b[1]), sol: p => ({ m: mcm(p.a[1], p.b[1]) }),
    texto: p => { const m = mcm(p.a[1], p.b[1]); return `$${m}$ pedazos: $${tf(...p.a)} = ${tf(p.a[0] * m / p.a[1], m)}$ y $${tf(...p.b)} = ${tf(p.b[0] * m / p.b[1], m)}$`; }, alto: () => 196,
    pie: 'Los cortes punteados deben caer sobre las rayas.',
    dib(v, K, p, f) {
      const m = R(v.m);
      let h = '';
      [[p.a, 26, 'fa'], [p.b, 84, 'fg']].forEach(([q, y, c]) => { h += barra(K, 40, y, 280, 34, q[1], q[0], c) + K.t(20, y + 22, q.join('/'), 's'); for (let i = 1; i < m; i++) h += K.l(40 + i * 280 / m, y - 8, 40 + i * 280 / m, y + 42, 'lf d'); });
      const parte = q => (m % q[1] === 0 ? `${q.join('/')} = ${q[0] * m / q[1]}/${m}` : `${q.join('/')} no cabe`);
      return h + K.f(f, K.t(96, 142, parte(p.a), m % p.a[1] ? 's tf' : 's to') + K.t(250, 142, parte(p.b), m % p.b[1] ? 's tf' : 's to'));
    },
    lee: v => `$${R(v.m)} \\text{ pedazos}$`,
    aviso(v, p) { const x = v.m % p.a[1], y = v.m % p.b[1]; return !x && !y ? 'Sirve para las dos, pero hay un número más pequeño que también sirve.' : x && y ? `Con ${v.m} no coinciden las rayas de ninguna de las dos barras.` : `Con ${v.m} los cortes no caen sobre las rayas de la barra de ${(x ? p.a : p.b).join('/')}.`; },
    bien: v => `${v.m} es el primer número que divide las dos barras sin romper rayas.`,
  });

  // Armar la suma: cada fracción en el tamaño común y el total.  params { a, b, d, metas, fichas, mira, trampas, ok }
  rotula('fr-suma-arma', {
    slots: () => [{ x: 60, y: 62, w: 78, h: 40 }, { x: 170, y: 62, w: 78, h: 40 }, { x: 282, y: 62, w: 78, h: 40 }], alto: () => 146,
    fondo: (K, p, f) => { const x = p.a[0] * p.d / p.a[1], y = p.b[0] * p.d / p.b[1]; return K.t(60, 24, p.a.join('/'), 'b ta') + K.t(115, 24, '+', 'b') + K.t(170, 24, p.b.join('/'), 'b tg') + K.t(115, 68, '+', 'b') + K.t(226, 68, '=', 'b') + K.f(f, barra(K, 20, 104, 300, 28, p.d, x, 'fa') + K.r(20 + x * 300 / p.d, 104, y * 300 / p.d, 28, 'fg', 3)); },
  });

  // Marcar en una cinta hasta dónde llega lo usado.  params { d, u: [partes de 1/d], hi, t: [rótulos] }   v { k }
  figura('fr-cinta', {
    ini: () => ({ k: 0 }), alto: () => 150, ms: 1600, pie: 'Arrastra el corte.',
    manijas: p => [{ k: 'k', min: 0, max: p.d * p.hi, paso: 1, en: v => [20 + v.k * 300 / (p.d * p.hi), 46], de: x => (x - 20) * p.d * p.hi / 300 }],
    ok: (v, p) => v.k === p.u[0] + p.u[1], sol: p => ({ k: p.u[0] + p.u[1] }), texto: p => `$${tf(p.u[0], p.d)} + ${tf(p.u[1], p.d)} = ${tf(p.u[0] + p.u[1], p.d)}$ de metro`,
    dib(v, K, p, f) {
      const T = p.d * p.hi, u = 300 / T, k = R(v.k), s = p.u[0] + p.u[1];
      let h = K.r(20, 62, 300, 30, 'fc', 3) + K.r(20, 62, k * u, 30, 'fa', 3);
      for (let i = 0; i <= T; i++) h += i % p.d ? K.l(20 + i * u, 86, 20 + i * u, 92, 'lm') : K.l(20 + i * u, 56, 20 + i * u, 98, '') + K.t(20 + i * u, 114, `${i / p.d} m`, 's');
      h += K.f(f * 2, K.r(20, 66, p.u[0] * u, 12, 'ff', 3)) + K.f(f * 2 - 0.6, K.r(20 + p.u[0] * u, 66, p.u[1] * u, 12, 'fg', 3));
      return h + K.f(f * 2 - 1, K.t(170, 138, `usado: ${p.t[0]} + ${p.t[1]} = ${s}/${p.d} m`, k === s ? 'to' : 'tf'));
    },
    aviso(v, p) { const s = p.u[0] + p.u[1]; return v.k === p.d * p.hi - s ? 'Ahí queda marcado lo que sobra: se pide hasta dónde llega lo usado.' : v.k < s ? `Falta cinta: pasa los dos pedazos a ${p.d} partes por metro y júntalos.` : `Marcaste de más: pasa los dos pedazos a ${p.d} partes por metro y júntalos.`; },
    bien: (v, p) => `${p.u[0]} + ${p.u[1]} = ${v.k} partes de 1/${p.d} de metro.`,
  });

  // Tocar las sumas que dan 1.  params { casos: [{ t, v: [num, den] }] }
  const sit2 = (n, y0) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * 58, w: 158, h: 48 }));
  const cara2 = (K, p, i, y0) => K.t(87 + (i % 2) * 166, y0 + 6 + Math.floor(i / 2) * 58, p.casos[i].t, 'b');
  marca('fr-suman-uno', {
    sitios: p => sit2(p.casos.length, 62), cara: (K, p, i) => cara2(K, p, i, 62), fondo: K => K.t(170, 22, '¿cuáles dan exactamente 1?', 'b ta'), alto: p => 36 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].v[0] === p.casos[i].v[1]),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].v[0] !== p.casos[k].v[1]); return i >= 0 ? `${p.casos[i].t} da ${red(...p.casos[i].v)}: no completa el entero.` : 'Falta otra: pasa cada suma a pedazos del mismo tamaño.'; },
    bien: () => 'En esas, arriba y abajo quedan iguales: un entero completo.', texto: p => p.casos.filter(c => c.v[0] === c.v[1]).map(c => c.t).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // En movimiento: llenar el frasco hasta el resultado.  params { tiros: [{ q, d, a, b, c }] }   (a y b en partes de 1/d)
  tiros('fr-tiro-suma', {
    perilla: t => ({ et: 'Numerador', min: 0, max: 12, lee: v => `${v} de ${t.d}` }), meta: t => t.a + t.b, alto: 210, ms: 1500,
    dib(t, v, K, p, f) {
      const H = 168, u = H / 12, y = k => 190 - k * u, k = (v || 0) * f, m = t.a + t.b;
      let h = K.r(130, y(12), 80, H, 'fc', 6) + K.r(130, y(k), 80, k * u, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fa', 3);
      for (let i = 0; i <= 12; i++) h += K.l(210, y(i), i % t.d ? 218 : 226, y(i), i % t.d ? 'lm' : '') + (i % t.d ? '' : K.t(234, y(i) + 5, i / t.d, 's', 'start'));
      return h + K.t(20, 36, `cada raya`, 's tm', 'start') + K.t(20, 60, `vale 1/${t.d}`, 'b ta', 'start') + K.f(f >= 1 ? 1 : 0, K.t(66, 120, `${v}/${t.d}`, 'b'));
    },
    falla: (t, v) => (v > t.a + t.b ? 'El frasco quedó más lleno que el resultado de la cuenta.' : 'Al frasco le falta: pasa las dos fracciones al tamaño de las rayas.'),
    cuenta: t => t.c, pie: 'Estira hasta el numerador del resultado y suelta.',
  });

  // ============================================================================== 4 · multiplicar y dividir
  // Varias veces una fracción.  params { a: [n, d], m }   v { k } (en partes de 1/d)
  figura('fr-veces', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: 3 * p.a[1], paso: 1, et: `partes de 1/${p.a[1]} de litro` }],
    ok: (v, p) => v.k === p.m * p.a[0], sol: p => ({ k: p.m * p.a[0] }), texto: p => `$${p.m} \\cdot ${tf(...p.a)} = ${tf(p.m * p.a[0], p.a[1])}$ de litro`, alto: () => 210, ms: 1600, pie: 'Llena las jarras.',
    dib(v, K, p, f) {
      const [n, d] = p.a, k = R(v.k), s = p.m * n, u = 66 / d;
      let h = rango(p.m).map(i => { const x = 170 + (i - (p.m - 1) / 2) * 46; return K.r(x - 14, 8, 28, 36, 'fc', 5) + K.r(x - 14, 44 - 36 * n / d * (1 - Math.min(1, Math.max(0, f * p.m - i))), 28, 36 * n / d * (1 - Math.min(1, Math.max(0, f * p.m - i))), 'fg', 3); }).join('');
      h += K.t(12, 30, `${p.m} de`, 's tm', 'start') + K.t(12, 46, `${n}/${d} L`, 's tg', 'start');
      for (const j of [0, 1, 2]) {
        const x = 62 + j * 82, lleno = Math.max(0, Math.min(d, k - j * d));
        h += K.r(x, 58, 56, 66, 'fc', 6) + K.r(x, 124 - lleno * u, 56, lleno * u, 'fa', 3);
        for (let i = 1; i < d; i++) h += K.l(x, 124 - i * u, x + 10, 124 - i * u, 'lm');
        h += K.t(x + 28, 140, '1 L', 's tm');
      }
      return h + K.f(f, K.t(322, 96, `${s}/${d}`, 'b to', 'end'));
    },
    lee: (v, p) => `$${tf(R(v.k), p.a[1])}$`,
    aviso: (v, p) => (v.k === p.a[0] ? 'Eso es un solo vaso: hay que echar todos.' : v.k === p.m + p.a[0] ? 'Los vasos no se suman con la cantidad de arriba: cada vaso aporta lo mismo.' : v.k > p.m * p.a[0] ? 'Pusiste más jugo del que hay en los vasos.' : 'Quedó jugo en los vasos sin echar.'),
    bien: (v, p) => `${p.m} veces ${p.a[0]} partes son ${v.k} partes de 1/${p.a[1]}.`,
  });

  // Multiplicar fracciones: arriba, abajo y simplificado.  params { a, b, metas, fichas, mira, trampas, ok }
  rotula('fr-producto', {
    slots: () => [{ x: 160, y: 30, w: 60, h: 38 }, { x: 160, y: 82, w: 60, h: 38 }, { x: 282, y: 56, w: 68, h: 40 }], alto: () => 196,
    fondo(K, p, f) {
      const [a, b] = [p.a, p.b], C = 168 / a[1], F = 76 / b[1];
      let h = K.t(54, 62, `${a.join('/')} · ${b.join('/')}`, 'b') + K.t(112, 62, '=', 'b') + K.l(130, 56, 190, 56, 'gr') + K.t(222, 62, '=', 'b');
      let g = K.r(86, 112, 168, 76, 'fc', 2) + K.r(86, 112, a[0] * C, 76, 'fa', 2) + K.r(86, 112, a[0] * C, b[0] * F, 'fg', 2);
      for (let i = 1; i < a[1]; i++) g += K.l(86 + i * C, 112, 86 + i * C, 188, 'lm');
      for (let i = 1; i < b[1]; i++) g += K.l(86, 112 + i * F, 254, 112 + i * F, 'lm');
      return h + K.f(f, g);
    },
  });

  // Cuántas veces cabe un vaso.  params { a: [n, d], b: [n, d], max, vaso, oculta }   v { k }.  b[1] es múltiplo de a[1].
  // `vaso`: cómo se llama el recipiente; `oculta`: cuánto hay no se ve hasta comprobar (primero hay que calcularlo).
  const vaso = (p, n) => `${p.vaso || 'vaso'}${n === 1 ? '' : 's'}`;
  const cabe = p => p.a[0] * p.b[1] / (p.a[1] * p.b[0]);
  figura('fr-cabe', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: `${vaso(p)} que se llenan` }],
    ok: (v, p) => v.k === cabe(p), sol: p => ({ k: cabe(p) }), texto: p => `$${tf(...p.a)} \\div ${tf(...p.b)} = ${cabe(p)}$ ${vaso(p, cabe(p))}`, alto: () => 198, ms: 1800, pie: 'Mueve cuántos vasos.',
    dib(v, K, p, f) {
      const k = R(v.k), d = p.b[1], L = Math.ceil(p.a[0] / p.a[1]), T = L * d, u = 300 / T, hay = p.a[0] * d / p.a[1], w = p.b[0] * u;
      const ver = !p.oculta || f > 0;
      let h = K.t(20, 18, ver ? `hay ${p.a.join('/')} L` : 'hay: calcúlalo', 'ta', 'start') + K.t(320, 18, `${vaso(p, 1)}: ${p.b.join('/')} L`, 'tg', 'end');
      h += K.r(20, 28, 300, 30, 'fc', 3) + (ver ? K.r(20, 28, hay * u, 30, 'fa', 3) : '');
      for (let i = 0; i <= T; i++) h += i % d ? K.l(20 + i * u, 52, 20 + i * u, 58, 'lm') : K.l(20 + i * u, 28, 20 + i * u, 64, '') + K.t(20 + i * u, 79, `${i / d} L`, 's tm');
      for (const i of rango(k)) {
        const q = Math.max(0, Math.min(1, f * 1.4 - i * 0.04)), x0 = 170 + (i - (k - 1) / 2) * 28 - 10, y0 = 98;
        h += K.r(x0 + (20 + i * w - x0) * q, y0 + (88 - y0) * q, 20 + (w - 22) * q, 22, q >= 1 ? (k === cabe(p) ? 'fo' : 'fg') : 'fg', 4);
      }
      return h + K.f(f * 2 - 1, K.t(170, 134, k === cabe(p) ? `caben ${k} veces justas` : k > cabe(p) ? 'se salen de lo que hay' : 'queda sin servir', k === cabe(p) ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${R(v.k)} \\text{ ${vaso(p, R(v.k))}}$`,
    aviso: (v, p) => (v.k > cabe(p) ? `Con tantos ${vaso(p)} se necesita más de lo que hay.` : `Todavía alcanza para llenar más ${vaso(p)}.`),
    bien: (v, p) => `En ${p.a.join('/')} L cabe ${v.k} veces un ${vaso(p, 1)} de ${p.b.join('/')} L.`,
  });

  // Dividir es multiplicar por la fracción volteada.  params { a, b, metas, fichas, mira, trampas, ok }
  rotula('fr-voltea', {
    slots: () => [{ x: 166, y: 76, w: 62, h: 40 }, { x: 276, y: 76, w: 70, h: 40 }], alto: () => 160,
    fondo: (K, p, f) => K.t(170, 26, `${p.a.join('/')} ÷ ${p.b.join('/')}`, 'B ta') + K.t(76, 82, `= ${p.a.join('/')} ·`, 'b') + K.t(219, 82, '=', 'b') +
      K.f(f, barra(K, 20, 106, 300, 18, p.a[1], p.a[0], 'fa') + barra(K, 20, 130, 300, 18, p.b[1], p.b[0], 'fg') + K.l(20 + 300 * p.a[0] / p.a[1], 100, 20 + 300 * p.a[0] / p.a[1], 154, 'la d')),
  });

  // Repartir una fracción entre varios.  params { a: [n, d], m, maxN, maxD }   v { n, d }
  figura('fr-reparte', {
    ini: () => ({ n: 1, d: 1 }), manijas: p => [{ k: 'd', min: 1, max: p.maxD, paso: 1, et: 'partes de la pizza entera' }, { k: 'n', min: 1, max: p.maxN, paso: 1, et: 'partes para cada uno' }],
    ok: (v, p) => v.n * p.m * p.a[1] === p.a[0] * v.d, sol: p => { const g = mcd(p.a[0], p.a[1] * p.m); return { n: p.a[0] / g, d: p.a[1] * p.m / g }; },
    texto: p => `$${tf(...p.a)} \\div ${p.m} = ${tf(...red(p.a[0], p.a[1] * p.m).split('/'))}$ para cada uno`, alto: () => 262, ms: 1800, pie: 'Arma la porción de cada uno.',
    dib(v, K, p, f) {
      const n = R(v.n), d = R(v.d), g = n / d * 360, hay = p.a[0] / p.a[1] * 360, bien = n * p.m * p.a[1] === p.a[0] * d;
      let h = K.c(110, 78, 62, 'fc') + K.sec(110, 78, 62, 90, 90 - hay, 'fa') + K.t(250, 30, `quedó ${p.a.join('/')}`, 'ta') + K.t(250, 54, `somos ${p.m}`, 's tm');
      if (!f) { h += torta(K, 270, 104, 34, d, Math.min(n, d)) + K.t(270, 156, 'una porción', 's tm'); return h; }
      for (const i of rango(p.m)) { const q = Math.max(0, Math.min(1, f * p.m - i)), a = 90 - i * g; if (q > 0 && i * g < 359) h += K.sec(110, 78, 62, a, a - Math.min(g, 360 - i * g) * q, i % 2 ? 'fg' : 'ff'); }
      return h + K.arc(110, 78, 68, 90, 90 - Math.max(0.3, hay), 'lo gr') + K.f(f * 2 - 1, K.t(250, 100, `${p.m} porciones de`, 's') + K.t(250, 120, `${n}/${d}`, bien ? 'b to' : 'b tf') + K.t(170, 162, bien ? 'gastan justo lo que quedó' : 'no gastan justo lo que quedó', bien ? 's to' : 's tf'));
    },
    lee: v => `$${tf(R(v.n), R(v.d))}$`,
    aviso: (v, p) => (v.n * p.m * p.a[1] > p.a[0] * v.d ? `Con esa porción, las ${p.m} juntas piden más pizza de la que quedó.` : `Con esa porción, las ${p.m} juntas dejan pizza sin repartir.`),
    bien: (v, p) => `${p.m} porciones de ${v.n}/${v.d} hacen justo ${p.a.join('/')}.`,
  });

  // Tocar las cuentas cuyo resultado pasa de n.  params { n, casos: [{ t, v: [num, den] }] }
  const mayor = (c, p) => c.v[0] > p.n * c.v[1];
  marca('fr-crece', {
    sitios: p => sit2(p.casos.length, 62), cara: (K, p, i) => cara2(K, p, i, 62), fondo: (K, p) => K.t(170, 22, `¿cuáles dan más de ${p.n}?`, 'b ta'), alto: p => 36 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => mayor(p.casos[i], p)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !mayor(p.casos[k], p)); return i >= 0 ? `${p.casos[i].t} da ${red(...p.casos[i].v)}: no pasa de ${p.n}.` : 'Falta alguna: mira si el pedazo que multiplica o divide es mayor o menor que 1.'; },
    bien: () => 'Por menos de 1 se achica; entre menos de 1 se agranda.', texto: p => p.casos.filter(c => mayor(c, p)).map(c => c.t).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // En movimiento: cuántas veces cabe el bloque.  params { tiros: [{ q, b: [n, d], t: [n, d], c }] }
  const veces = t => t.t[0] * t.b[1] / (t.t[1] * t.b[0]);
  tiros('fr-tiro-cabe', {
    perilla: () => ({ et: 'Bloques', min: 0, max: 12, lee: v => `${v} ${v === 1 ? 'bloque' : 'bloques'}` }), meta: veces, alto: 146, ms: 1700,
    dib(t, v, K, p, f) {
      const m = veces(t), T = t.t[0] / t.t[1], W = 210, w = W / m, k = (v || 0) * f;
      let h = K.t(20, 22, `barra de ${red(...t.t)}`, 'ta', 'start') + K.r(20, 34, W, 34, 'fa', 4) + K.t(320, 22, `bloque de ${t.b.join('/')}`, 'tg', 'end');
      for (let i = 0; i <= Math.floor(T); i++) h += K.l(20 + i / T * W, 34, 20 + i / T * W, 68, '') + K.t(20 + i / T * W, 124, i, 's tm');
      for (const i of rango(Math.ceil(k))) h += K.f(Math.min(1, k - i), K.r(20 + i * w + 1, 76, w - 2, 24, f >= 1 ? (v === m ? 'fo' : 'ff') : 'fg', 4));
      return h + K.l(20 + W, 28, 20 + W, 106, 'la d');
    },
    falla: (t, v) => (v > veces(t) ? 'Los bloques se salen de la barra: caben menos veces.' : 'Queda barra sin cubrir: el bloque cabe más veces.'),
    cuenta: t => t.c, pie: 'Estira hasta cuántos bloques caben y suelta.',
  });

  // ============================================================================== 5 · problemas
  // La fracción de una cantidad.  params { total, f: [n, d], paso, u }   v { k }
  figura('fr-de-cantidad', {
    ini: () => ({ k: 0 }), alto: () => 160, ms: 1500, pie: 'Arrastra el punto.',
    manijas: p => [{ k: 'k', min: 0, max: p.total, paso: p.paso, rot: v => `${R(v.k)}`, en: v => [24 + v.k * 292 / p.total, 36], de: x => (x - 24) * p.total / 292 }],
    ok: (v, p) => v.k * p.f[1] === p.total * p.f[0], sol: p => ({ k: p.total * p.f[0] / p.f[1] }),
    texto: p => `$${p.total} \\div ${p.f[1]} = ${p.total / p.f[1]}$ y $${p.f[0]} \\cdot ${p.total / p.f[1]} = ${p.total * p.f[0] / p.f[1]}$`,
    dib(v, K, p, f) {
      const [n, d] = p.f, u = 292 / d, cada = p.total / d;
      let h = K.r(24, 62, 292, 40, 'fc', 4) + K.r(24, 62, v.k * 292 / p.total, 40, 'fa', 3) + K.l(24 + v.k * 292 / p.total, 48, 24 + v.k * 292 / p.total, 102, 'gr');
      h += K.t(24, 122, '0', 's') + K.t(316, 122, `${p.total}${p.u}`, 's', 'end');
      for (const i of rango(d)) h += K.f(f * 1.6 - i / d * 0.6, K.r(24 + i * u + 1, 66, u - 2, 32, i < n ? 'fn gr' : 'fn d', 4) + K.t(24 + (i + 0.5) * u, 88, R(cada), 's'));
      return h + K.f(f * 2 - 1, K.t(170, 146, `${n} partes de ${cada} son ${n * cada}`, 'to'));
    },
    aviso: (v, p) => (v.k * p.f[1] === p.total ? 'Ese es un solo pedazo: el número de arriba pide varios.' : v.k * p.f[1] > p.total * p.f[0] ? `Marcaste de más: parte ${p.total} en ${p.f[1]} pedazos iguales y toma ${p.f[0]}.` : `Marcaste de menos: parte ${p.total} en ${p.f[1]} pedazos iguales y toma ${p.f[0]}.`),
    bien: (v, p) => `${p.total} entre ${p.f[1]} es ${p.total / p.f[1]}; por ${p.f[0]}, ${v.k}.`,
  });

  // Lo que queda de lo que quedaba.  params { total, f1: [n, d], f2: [n, d], na, nb, cosas }   v { k }
  const tras = p => { const a = p.total * p.f1[0] / p.f1[1], b = (p.total - a) * p.f2[0] / p.f2[1]; return { a, b, q: p.total - a - b }; };
  figura('fr-resto', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, et: `${p.cosas} que quedan` }],
    ok: (v, p) => v.k === tras(p).q, sol: p => ({ k: tras(p).q }),
    texto: p => { const t = tras(p); return `$${p.total} - ${t.a} = ${p.total - t.a}$ y $${p.total - t.a} - ${t.b} = ${t.q}$`; }, alto: () => 196, ms: 1900, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), t = tras(p), cols = 12;
      let h = '';
      for (const i of rango(p.total)) {
        const x = 38 + (i % cols) * 24, y = 20 + Math.floor(i / cols) * 24, sale = i < t.a ? 'ff' : i < t.a + t.b ? 'fg' : '';
        const gris = sale && f > (sale === 'ff' ? 0.15 : 0.55);
        h += K.c(x, y, 9, gris ? sale : i >= p.total - k ? 'fa' : 'fc');
      }
      return h + K.f(f * 3 - 0.4, K.t(20, 126, `${t.a} ${p.na}`, 'tf', 'start')) + K.f(f * 3 - 1.5, K.t(320, 126, `${t.b} ${p.nb}`, 'tg', 'end')) + K.f(f * 3 - 2, K.t(170, 142, `quedan ${t.q}`, k === t.q ? 'b to' : 'b tf'));
    },
    lee: v => `$\\text{quedan } ${R(v.k)}$`,
    aviso(v, p) { const t = tras(p); return v.k === p.total - t.a ? 'Esos son los que había antes del segundo movimiento: falta restarlo.' : v.k === t.b ? 'Ese número es lo que salió en el segundo movimiento, no lo que queda.' : v.k > t.q ? 'Quedaron de más: la segunda fracción se saca de lo que había después de la primera.' : 'Quedaron de menos: la segunda fracción no se saca del total.'; },
    bien: (v, p) => { const t = tras(p); return `Primero salen ${t.a}; de los ${p.total - t.a} salen ${t.b}; quedan ${v.k}.`; },
  });

  // Elegir la operación de cada situación.  params { et: [[renglón, renglón]], idea: [palabra], metas, fichas, mira, trampas, ok }
  rotula('fr-que-operacion', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: 28 + i * 62, w: 96, h: 38 })), alto: p => p.metas.length * 62 + 4,
    fondo: (K, p, f) => p.et.map(([a, b], i) => K.t(6, 24 + i * 62, a, 's', 'start') + K.t(6, 42 + i * 62, b, 's', 'start') + K.f(f, K.t(284, 61 + i * 62, p.idea[i], 's ta'))).join(''),
  });

  // Repartir un total en tres trozos con dos cercas.  params { total, f1, f2, paso, na, nb, nc, u }   v { a, b }
  const cercas = p => { const a = p.total * p.f1[0] / p.f1[1]; return { a, b: a + p.total * p.f2[0] / p.f2[1] }; };
  figura('fr-reparto', {
    ini: p => ({ a: p.paso, b: p.total - p.paso }), alto: () => 178, ms: 1200, pie: 'Arrastra las dos cercas.',
    manijas: p => [{ k: 'a', min: 0, max: p.total, paso: p.paso, rot: v => `${R(v.a)}`, en: v => [22 + v.a * 296 / p.total, 26], de: x => (x - 22) * p.total / 296 },
      { k: 'b', min: 0, max: p.total, paso: p.paso, rot: v => `${R(v.b)}`, en: v => [22 + v.b * 296 / p.total, 122], de: x => (x - 22) * p.total / 296 }],
    ok: (v, p) => v.a === cercas(p).a && v.b === cercas(p).b, sol: cercas,
    texto: p => { const c = cercas(p); return `cercas en ${c.a} y en ${c.b}: quedan $${p.total} - ${c.a} - ${c.b - c.a} = ${p.total - c.b}$`; },
    dib(v, K, p, f) {
      const X = n => 22 + n * 296 / p.total, c = cercas(p), b = Math.max(v.a, v.b);
      let h = K.r(22, 50, 296, 48, 'fc', 4) + K.r(22, 50, X(v.a) - 22, 48, 'fa', 3) + K.r(X(v.a), 50, X(b) - X(v.a), 48, 'fg', 3);
      h += K.l(X(v.a), 40, X(v.a), 98, 'gr') + K.l(X(v.b), 50, X(v.b), 108, 'gr') + K.t(22, 152, '0', 's tm') + K.t(318, 152, `${p.total} ${p.u}`, 's tm', 'end');
      return h + K.f(f, K.l(X(c.a), 46, X(c.a), 102, 'lo gr d') + K.l(X(c.b), 46, X(c.b), 102, 'lo gr d') + K.t(170, 170, `${p.na} ${c.a}, ${p.nb} ${c.b - c.a}, ${p.nc} ${p.total - c.b}`, 's to'));
    },
    aviso: (v, p) => { const c = cercas(p); return v.a !== c.a ? `La cerca de arriba cierra ${p.na}: ${p.f1.join('/')} de ${p.total}.` : v.b === c.b - c.a ? 'La segunda cerca se mide desde donde termina el primer trozo, no desde el 0.' : `Entre las dos cercas va ${p.nb}: ${p.f2.join('/')} de los ${p.total}.`; },
    bien: (v, p) => `${p.na}: ${v.a}; ${p.nb}: ${v.b - v.a}; ${p.nc}: ${p.total - v.b}.`,
  });

  // En movimiento: llenar la barra con la cantidad.  params { tiros: [{ q, tipo: 'parte' | 'queda' | 'todo', t, f, r, c }] }
  tiros('fr-tiro-cantidad', {
    perilla: () => ({ et: 'Cantidad', min: 0, max: 40, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const U = 7.4, [n, d] = t.f, k = (v || 0) * f, cls = f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fa';
      let h = '';
      if (t.tipo === 'todo') {
        h += K.t(22, 22, `${n}/${d} del total son ${t.t}`, 'ta', 'start') + K.r(22, 36, 296, 20, 'fc d', 3);
        h += K.r(22, 66, k * U, 34, cls, 3);
        for (let i = 1; i < d; i++) h += K.l(22 + i * k * U / d, 66, 22 + i * k * U / d, 100, 'lm');
        h += K.r(22, 106, k * U * n / d, 14, 'fg', 3) + K.l(22 + t.t * U, 60, 22 + t.t * U, 128, 'la d') + K.t(22 + t.t * U, 144, `${t.t}`, 's ta');
        return h + K.f(f >= 1 ? 1 : 0, K.t(318, 144, `total ${v}`, 's', 'end'));
      }
      h += K.t(22, 22, t.tipo === 'parte' ? `total ${t.t}` : `total ${t.t}, sale ${n}/${d}`, 'ta', 'start') + barra(K, 22, 36, t.t * U, 30, d, t.tipo === 'queda' ? n : 0, 'fg');
      h += K.r(22, 84, k * U, 34, cls, 3) + K.l(22 + t.t * U, 30, 22 + t.t * U, 124, 'lm d');
      return h + K.t(22, 142, t.tipo === 'parte' ? `lo que pides: ${n}/${d}` : 'lo que queda', 's tm', 'start') + K.f(f >= 1 ? 1 : 0, K.t(318, 142, `${v}`, 'b', 'end'));
    },
    falla: (t, v) => (v > t.r ? 'Te pasaste: vuelve a mirar cuál es el todo y cuánto vale cada pedazo.' : 'Te quedaste corto: halla primero cuánto vale un solo pedazo.'),
    cuenta: t => t.c, pie: 'Estira hasta la cantidad y suelta.',
  });
}
;
//#archivo js/games/ari-escena-decimales.js
// Juegos del mundo ari-decimales de Aritmética (spec 2026-12-01-aritmetica-mundos): décimas y centésimas, sumas y restas con
// el punto en columna, productos y divisiones, fracciones, decimales periódicos y notación científica. Todas las cantidades
// se calculan con enteros (un número es «k con d decimales») para que no aparezcan errores de coma flotante. Ninguna escena
// dice el resultado mientras se responde; al comprobar ejecuta lo que eligió el estudiante.
{
  const R = Math.round;
  // '3.75' → [375, 2]
  const lee = s => { const [e, f = ''] = String(s).split('.'); return [Number(e + f), f.length]; };
  // El entero k con d decimales: fmt(375, 2) = '3.75'; corto quita los ceros que sobran al final.
  const fmt = (k, d) => {
    const s = String(Math.abs(R(k))).padStart(d + 1, '0'), n = R(k) < 0 ? '−' : '';
    return d ? `${n}${s.slice(0, -d)}.${s.slice(-d)}` : n + s;
  };
  const corto = (k, d) => (d ? fmt(k, d).replace(/0+$/, '').replace(/\.$/, '') : fmt(k, 0));
  const de = (s, d) => { const [k, n] = lee(s); return k * 10 ** (d - n); };   // el número s en unidades de 10^-d
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const fig = (n, d) => { XG.figura(n, d); ariGuia(n, 'figura'); };
  const rot = (n, d) => { XG.rotula(n, d); ariGuia(n, 'rotula'); };
  const tir = (n, d) => { XG.tiros(n, d); ariGuia(n, 'tiros'); };
  const mar = (n, d) => { XG.marca(n, d); ariGuia(n, 'marca'); };
  const curva = (x1, x2, y, h, cls) => `<path class="xl ${cls}" d="M${XPK.n(x1)} ${y} Q${XPK.n((x1 + x2) / 2)} ${XPK.n(y - h)} ${XPK.n(x2)} ${y}"/>`;

  // =============================================================================== 1 · décimas, centésimas y milésimas
  // Cuadrado de 100: columnas completas (décimas) y cuadritos sueltos (centésimas).  params { n: centésimas }  v { d, c }
  fig('de-cuadrado-cien', {
    ini: () => ({ d: 0, c: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 9, paso: 1, et: 'columnas completas' }, { k: 'c', min: 0, max: 9, paso: 1, et: 'cuadritos sueltos' }],
    ok: (v, p) => 10 * v.d + v.c === p.n, sol: p => ({ d: Math.floor(p.n / 10), c: p.n % 10 }),
    texto: p => `${fmt(p.n, 2)}: ${Math.floor(p.n / 10)} columnas y ${p.n % 10} cuadritos sueltos`,
    alto: () => 262, ms: 1200, pie: 'Mueve las dos perillas. El cuadrado completo vale 1.',
    dib(v, K, p, f) {
      const d = R(v.d), c = R(v.c), x0 = 22, y0 = 8, u = 15;
      let h = '';
      for (let i = 0; i < 100; i++) {
        const col = Math.floor(i / 10), fila = i % 10, on = col < d, su = col === d && fila >= 10 - c;
        h += K.r(x0 + col * u + 0.7, y0 + fila * u + 0.7, u - 1.4, u - 1.4, on ? 'fa' : su ? 'fg' : 'fc', 2);
      }
      h += K.t(262, 34, `pinta ${fmt(p.n, 2)}`, 'b');
      h += K.t(262, 70, `${d} ${d === 1 ? 'columna' : 'columnas'}`, 's ta') + K.t(262, 92, `${c} ${c === 1 ? 'cuadrito' : 'cuadritos'}`, 's tg');
      return h + K.f(f, K.t(262, 128, `${fmt(10 * d, 2)} + ${fmt(c, 2)}`, 's') + K.t(262, 152, `= ${fmt(10 * d + c, 2)}`, `b ${10 * d + c === p.n ? 'to' : 'tg'}`));
    },
    lee: v => `$\\tfrac{${R(v.d)}}{10} + \\tfrac{${R(v.c)}}{100} = ${fmt(10 * R(v.d) + R(v.c), 2)}$`,
    aviso: (v, p) => (10 * v.c + v.d === p.n ? 'Cambiaste los papeles: la primera cifra después del punto son columnas y la segunda, cuadritos.'
      : 10 * v.d + v.c > p.n ? 'Pintaste de más. Una columna vale una décima y un cuadrito, una centésima.' : 'Todavía falta pintar. Una columna vale una décima y un cuadrito, una centésima.'),
    bien: (v, p) => `${v.d} décimas y ${v.c} centésimas son ${p.n} cuadritos de 100.`,
  });

  // Tabla de posiciones: se arma el número que dice el enunciado.  params { n: '4.075', extra: [cifras de sobra] }
  const COL = [['unidades', 44], ['décimas', 128], ['centésimas', 208], ['milésimas', 288]];
  const cif = p => { const [e, d = ''] = String(p.n).split('.'); return [e, ...(d + '000').slice(0, 3)]; };
  rot('de-tabla-posicion', {
    slots: () => COL.map(([, x]) => ({ x, y: 76, w: 62, h: 42 })), fichas: p => [...cif(p), ...p.extra], metas: cif,
    texto: p => `${p.n}: ${cif(p).map((c, i) => `${c} en ${COL[i][0]}`).join(', ')}`, alto: () => 114,
    fondo: K => COL.map(([t, x]) => K.t(x, 36, t, 's ta')).join('') + K.c(86, 90, 4, 'fk') + K.l(12, 46, 328, 46, 'lm') + K.t(86, 36, 'punto', 's tm'),
    aviso(q, p) {
      const m = cif(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return i === 0 ? 'A la izquierda del punto van las unidades enteras: mira cuántas dice la frase.'
        : `Revisa las ${COL[i][0]}. Las milésimas llenan tres casillas después del punto: pon un 0 donde no haya nada.`;
    },
    bien: p => `Así se escribe ${p.n}: cada cifra vale según su casilla.`,
  });

  // Se tocan los números que cumplen frente a uno de referencia.  params { ref: '0.6', op: 'mayor' | 'menor' | 'igual', nums }
  const mil = s => de(s, 3);
  const cumple = (p, i) => (p.op === 'mayor' ? mil(p.nums[i]) > mil(p.ref) : p.op === 'menor' ? mil(p.nums[i]) < mil(p.ref) : mil(p.nums[i]) === mil(p.ref));
  const sitio2 = (i, y0) => ({ x: 88 + (i % 2) * 164, y: y0 + Math.floor(i / 2) * 54, w: 150, h: 44 });
  mar('de-compara-decimales', {
    sitios: p => p.nums.map((_, i) => sitio2(i, 76)),
    cara: (K, p, i) => { const s = sitio2(i, 76); return K.t(s.x, s.y + 6, p.nums[i], 'b'); },
    fondo: (K, p) => K.t(170, 20, `compara con ${p.ref}`, 'b ta') + K.l(20, 36, 320, 36, 'lm') + K.l(20, 30, 20, 42, 'lm') + K.l(320, 30, 320, 42, 'lm') + K.c(20 + mil(p.ref) * 0.3, 36, 6, 'fG') + K.t(20, 24, '0', 's tm') + K.t(320, 24, '1', 's tm'),
    alto: p => 44 + Math.ceil(p.nums.length / 2) * 54 + 6,
    sol: p => idx(p.nums.length, i => cumple(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !cumple(p, k));
      if (i >= 0) return `En milésimas, ${p.nums[i]} son ${mil(p.nums[i])} y ${p.ref} son ${mil(p.ref)}: no cumple.`;
      return 'Falta alguno. Completa con ceros hasta que todos tengan tres cifras después del punto.';
    },
    bien: p => `Se comparan igualando las cifras: ${p.ref} son ${mil(p.ref)} milésimas.`,
    texto: p => p.nums.filter((_, i) => cumple(p, i)).join(', '), pie: 'Toca todos los que cumplen.',
  });

  // Lupa sobre la recta: un tramo partido en diez.  params { a, n, dec }  (enteros con dec decimales; n entre a y a + 10)
  const ZX = k => 30 + k * 28;
  fig('de-zoom-recta', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: 0, max: 10, paso: 1, en: v => [ZX(v.k), 148], de: x => (x - 30) / 28 }],
    ok: (v, p) => v.k === p.n - p.a, sol: p => ({ k: p.n - p.a }),
    texto: p => `${fmt(p.n, p.dec)} está ${p.n - p.a} pasos de ${fmt(1, p.dec)} después de ${fmt(p.a, p.dec)}`,
    alto: () => 200, ms: 1200, pie: 'Arrastra el punto por la recta de abajo.',
    dib(v, K, p, f) {
      const a0 = Math.floor(p.a / 100) * 100, T = u => 60 + (u - a0) * 2.2;
      let h = K.t(170, 18, `busca ${fmt(p.n, p.dec)}`, 'b ta') + K.l(60, 52, 280, 52, 'lm') + K.l(60, 46, 60, 58, 'lm') + K.l(280, 46, 280, 58, 'lm');
      h += K.t(52, 56, fmt(a0, p.dec), 's tm', 'end') + K.t(288, 56, fmt(a0 + 100, p.dec), 's tm', 'start');
      h += K.r(T(p.a), 46, 22, 12, 'fa', 2) + K.l(T(p.a), 60, 30, 112, 'lm d') + K.l(T(p.a + 10), 60, 310, 112, 'lm d');
      h += K.l(30, 148, 310, 148, 'gr');
      for (let k = 0; k <= 10; k++) h += K.l(ZX(k), k % 10 ? 141 : 136, ZX(k), k % 10 ? 155 : 160, k % 10 ? 'lm' : 'la');
      h += K.t(30, 180, fmt(p.a, p.dec), 's ta') + K.t(310, 180, fmt(p.a + 10, p.dec), 's ta');
      if (f > 0) {
        const k = R(v.k);
        for (let j = 0; j < Math.floor(k * f + 1e-6); j++) h += curva(ZX(j), ZX(j + 1), 136, 16, 'la');
        if (f >= 1) h += K.t(Math.max(40, Math.min(300, ZX(k))), 108, fmt(p.a + k, p.dec), `b ${p.a + k === p.n ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: (v, p) => `$\\text{${R(v.k)} pasos de ${fmt(1, p.dec)}: } ${fmt(p.a + R(v.k), p.dec)}$`,
    aviso: (v, p) => `Cada rayita vale ${fmt(1, p.dec)}. ${p.a + v.k > p.n ? 'Quedaste más allá' : 'Todavía no llegas'}: cuenta desde ${fmt(p.a, p.dec)}.`,
    bien: (v, p) => `Desde ${fmt(p.a, p.dec)} se cuentan ${p.n - p.a} rayitas hasta ${fmt(p.n, p.dec)}.`,
  });

  // Redondear: se lleva el punto a la marca más cercana.  params { n, dec, a, paso (potencia de 10), a2: 'a las décimas' }
  const largo = p => R(Math.log10(p.paso));
  const marca = (p, k) => fmt((p.a + k * p.paso) / p.paso, p.dec - largo(p));
  const cerca = p => Math.floor((p.n - p.a) / p.paso + 0.5);
  fig('de-redondea-marca', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: 0, max: 10, paso: 1, en: v => [ZX(v.k), 112], de: x => (x - 30) / 28 }],
    ok: (v, p) => v.k === cerca(p), sol: p => ({ k: cerca(p) }),
    texto: p => `${fmt(p.n, p.dec)} ${p.a2} es ${marca(p, cerca(p))}`,
    alto: () => 176, ms: 1400, pie: 'Arrastra el punto hasta la marca elegida.',
    dib(v, K, p, f) {
      let h = K.t(170, 24, `redondea ${fmt(p.n, p.dec)} ${p.a2}`, 'b ta') + K.l(30, 112, 310, 112, 'gr');
      for (let k = 0; k <= 10; k++) h += K.l(ZX(k), 104, ZX(k), 120, 'lm') + K.t(ZX(k), 142, marca(p, k), `s ${k === R(v.k) ? 'ta' : 'tm'}`);
      if (f > 0) {
        const x = ZX((p.n - p.a) / p.paso), k = R(v.k);
        h += K.f(f * 2, K.l(x, 64, x, 112, 'lg gr') + K.c(x, 62, 5, 'fG') + K.t(Math.max(40, Math.min(300, x)), 50, fmt(p.n, p.dec), 's tg'));
        if (f > 0.5) h += K.l(x, 90, x + (ZX(k) - x) * Math.min(1, (f - 0.5) * 2), 90, `${k === cerca(p) ? 'lo' : 'lf'} gr`);
        if (f >= 1) h += K.t(170, 166, `queda ${marca(p, k)}`, `b ${k === cerca(p) ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: (v, p) => `$${fmt(p.n, p.dec)} \\approx ${marca(p, R(v.k))}$`,
    aviso: (v, p) => `Esa marca no es la más cercana. Mira entre cuáles dos queda ${fmt(p.n, p.dec)} y cuál tiene más cerca.`,
    bien: (v, p) => `${marca(p, cerca(p))} es la marca más cercana a ${fmt(p.n, p.dec)}.`,
  });

  // En movimiento: dardos a una recta.  params { tiros: [{ q, lo, dec, m }] }  (cada marca vale una unidad de dec decimales)
  const RT = v => 30 + v * 14;
  const rectaTiro = (K, v, m, f, rot) => {
    let h = K.l(30, 92, 310, 92, 'gr');
    for (let k = 0; k <= 20; k++) h += K.l(RT(k), k % 10 ? 86 : 80, RT(k), k % 10 ? 98 : 104, k % 10 ? 'lm' : 'la');
    for (const k of [0, 10, 20]) h += K.t(RT(k), 122, rot(k), 's ta');
    if (f >= 1) h += K.l(RT(m), 48, RT(m), 92, 'lo d');
    if (v != null) {
      const y = 30 + 56 * f, x = RT(v);
      h += K.l(x, y - 26, x, y - 8, 'lg gr') + K.p([[x - 7, y - 10], [x + 7, y - 10], [x, y + 4]], f >= 1 ? (v === m ? 'fo' : 'ff') : 'fg');
      if (f >= 1) h += K.t(Math.max(40, Math.min(300, x)), 142, rot(v), `b ${v === m ? 'to' : 'tg'}`);
    }
    return h;
  };
  tir('de-dardo-recta', {
    perilla: t => ({ et: 'Lugar en la recta', min: 0, max: 20, cara: () => '', lee: v => fmt(t.lo + v, t.dec) }), meta: t => t.m, alto: 152, ms: 1300,
    dib: (t, v, K, p, f) => rectaTiro(K, v, t.m, f, k => fmt(t.lo + k, t.dec)),
    falla: (t, v) => (v > t.m ? 'El dardo quedó a la derecha: ese número es mayor que el pedido.' : 'El dardo quedó a la izquierda: ese número es menor que el pedido.'),
    cuenta: t => `$${fmt(t.lo + t.m, t.dec)}$`, pie: 'Estira hasta el lugar del número y suelta.',
  });

  // ===================================================================================== 2 · sumar y restar decimales
  const opera = (a, op, b) => (op === '+' ? a + b : a - b);
  // Poner el segundo número debajo del primero.  params { a, b, op }  v { k }  columnas que se corre el punto de abajo
  const dd = s => lee(s)[1];
  fig('de-alinea-puntos', {
    ini: p => ({ k: dd(p.a) - dd(p.b) }),
    manijas: () => [{ k: 'k', min: -2, max: 2, paso: 1, et: '← corre el número de abajo →' }],
    ok: v => v.k === 0, sol: () => ({ k: 0 }),
    texto: p => { const d = Math.max(dd(p.a), dd(p.b)); return `punto debajo de punto: $${p.a} ${p.op === '+' ? '+' : '-'} ${p.b} = ${fmt(opera(de(p.a, d), p.op, de(p.b, d)), d)}$`; },
    alto: () => 220, ms: 1200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k), d = Math.max(dd(p.a), dd(p.b));
      const fila = (s, y, corre, cls) => {
        const punto = s.indexOf('.');
        return [...s].map((c, i) => {
          const x = 170 + (i - punto + corre) * 30;
          return c === '.' ? K.c(x, y - 3, 4, 'fk') : K.r(x - 13, y - 25, 26, 34, cls, 6) + K.t(x, y, c, 'b');
        }).join('');
      };
      let h = fila(String(p.a), 40, 0, 'fa') + fila(String(p.b), 86, k, 'fg') + K.t(18, 86, p.op, 'B') + K.l(14, 104, 326, 104, 'gr');
      h += K.f(f, K.l(170, 10, 170, 146, `${k ? 'lf' : 'lo'} d`));
      if (f >= 1) {
        if (k) h += K.t(170, 140, 'los puntos no quedan en columna', 's tf');
        else {
          const r = fmt(opera(de(p.a, d), p.op, de(p.b, d)), d);
          h += fila(r, 136, 0, 'fo');
          for (const [s, y] of [[String(p.a), 40], [String(p.b), 86]]) for (let j = dd(s) + 1; j <= d; j++) h += K.t(170 + j * 30, y, '0', 'b tm');
        }
      }
      return h;
    },
    lee: (v, p) => { const d = Math.max(dd(p.a), dd(p.b)); return R(v.k) ? '$\\text{puntos en distinta columna}$' : `$${p.a} ${p.op === '+' ? '+' : '-'} ${p.b} = ${fmt(opera(de(p.a, d), p.op, de(p.b, d)), d)}$`; },
    aviso: (v, p) => (v.k === dd(p.a) - dd(p.b) ? 'Emparejaste las últimas cifras: así juntas décimas con centésimas. Manda el punto.'
      : 'El punto de abajo debe quedar justo debajo del punto de arriba.'),
    bien: () => 'Punto bajo punto: décimas con décimas y centésimas con centésimas.',
  });

  // Completar el cero y el resultado.  params { a, b, op, extra }  (uno con 1 decimal y el otro con 2; resultado menor que 10)
  const res2 = p => opera(de(p.a, 2), p.op, de(p.b, 2));
  const metasC = p => ['0', ...fmt(res2(p), 2).replace('.', '')];
  const CC = [130, 204, 252];   // unidades, décimas, centésimas
  rot('de-columnas-cero', {
    slots: p => [{ x: CC[2], y: dd(p.a) < 2 ? 34 : 82, w: 40, h: 36 }, ...CC.map(x => ({ x, y: 148, w: 40, h: 38 }))],
    fichas: p => [...metasC(p), ...p.extra], metas: metasC,
    texto: p => `$${p.a} ${p.op === '+' ? '+' : '-'} ${p.b} = ${fmt(res2(p), 2)}$`, alto: () => 172,
    fondo(K, p) {
      const fila = (s, y) => { const t = fmt(de(s, dd(s)), dd(s)).replace('.', ''); return [...t].map((c, i) => K.t(CC[i], y + 6, c, 'b')).join('') + K.c(167, y + 8, 3.6, 'fk'); };
      return fila(p.a, 34) + fila(p.b, 82) + K.t(70, 90, p.op, 'B ta') + K.l(54, 112, 290, 112, 'gr') + K.c(167, 156, 3.6, 'fk');
    },
    aviso(q, p) {
      const m = metasC(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return i === 0 ? 'La casilla vacía no tiene centésimas: escribe la cifra que no cambia el número.'
        : `Revisa las ${['unidades', 'décimas', 'centésimas'][i - 1]}: empieza por la derecha y no olvides lo que ${p.op === '+' ? 'llevas' : 'prestas'}.`;
    },
    bien: p => `${p.a} ${p.op} ${p.b} = ${fmt(res2(p), 2)}, columna por columna.`,
  });

  // Dos tipos de bolsas sobre la balanza.  params { pa, pb (centésimas de kilo), meta, max }  v { a, b }
  const peso = (v, p) => R(v.a) * p.pa + R(v.b) * p.pb;
  fig('de-balanza-bolsas', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `bolsas de ${corto(p.pa, 2)} kg` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `bolsas de ${corto(p.pb, 2)} kg` }],
    ok: (v, p) => peso(v, p) === p.meta,
    sol(p) { for (let a = 0; a <= p.max; a++) for (let b = 0; b <= p.max; b++) if (a * p.pa + b * p.pb === p.meta) return { a, b }; return null; },
    texto(p) { const s = this.sol(p); return `${s.a} de ${corto(p.pa, 2)} y ${s.b} de ${corto(p.pb, 2)}: ${corto(p.meta, 2)} kg`; },
    alto: () => 262, ms: 1500, pie: 'Mueve las dos perillas. La balanza marca al comprobar.',
    dib(v, K, p, f) {
      let h = K.t(20, 20, `de ${corto(p.pa, 2)} kg`, 's ta', 'start') + K.t(20, 74, `de ${corto(p.pb, 2)} kg`, 's tg', 'start');
      for (let i = 0; i < R(v.a); i++) h += K.p([[24 + i * 38, 56], [54 + i * 38, 56], [48 + i * 38, 30], [30 + i * 38, 30]], 'fa');
      for (let i = 0; i < R(v.b); i++) h += K.p([[22 + i * 38, 112], [56 + i * 38, 112], [49 + i * 38, 82], [29 + i * 38, 82]], 'fg');
      const t = R(peso(v, p) * Math.min(1, f));
      h += K.l(14, 118, 266, 118, 'gr') + K.r(90, 128, 160, 34, 'fc', 8) + K.t(170, 150, f > 0 ? `${corto(t, 2)} kg` : '? kg', `b ${f >= 1 ? (peso(v, p) === p.meta ? 'to' : 'tg') : 'tm'}`);
      return h + K.t(300, 40, 'meta', 's tm') + K.t(300, 62, `${corto(p.meta, 2)} kg`, 'ta');
    },
    lee: (v, p) => `$${R(v.a)} \\times ${corto(p.pa, 2)} + ${R(v.b)} \\times ${corto(p.pb, 2)} = ${corto(peso(v, p), 2)}$`,
    aviso: (v, p) => (peso(v, p) > p.meta ? `Pesa ${corto(peso(v, p), 2)} kg: se pasa de la meta. Cambia alguna cantidad de bolsas.` : `Pesa ${corto(peso(v, p), 2)} kg: no llega a la meta. Cambia alguna cantidad de bolsas.`),
    bien: (v, p) => `Justo ${corto(p.meta, 2)} kilos sobre la balanza.`,
  });

  // Lo que falta para llenar la jarra.  params { hay, meta, max (centésimas de litro), paso }  v { x }
  fig('de-jarra-falta', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: 0, max: p.max - p.hay, paso: p.paso, et: 'centésimas de litro que echas' }],
    ok: (v, p) => v.x === p.meta - p.hay, sol: p => ({ x: p.meta - p.hay }),
    texto: p => `$${corto(p.meta, 2)} - ${corto(p.hay, 2)} = ${corto(p.meta - p.hay, 2)}$ L`,
    alto: () => 232, ms: 1500, pie: 'Elige cuánto echar. 100 centésimas de litro son 1 litro.',
    dib(v, K, p, f) {
      const Y = c => 166 - Math.min(p.max, c) / p.max * 148, x = R(v.x);
      let h = K.r(92, 14, 84, 152, 'fc', 8) + K.r(94, Y(p.hay), 80, 166 - Y(p.hay), 'fa', 3);
      for (let c = 0; c <= p.max; c += 50) h += K.l(92, Y(c), 104, Y(c), 'lm') + K.t(84, Y(c) + 4, `${corto(c, 2)} L`, 's tm', 'end');
      h += K.l(84, Y(p.meta), 188, Y(p.meta), 'lg d gr') + K.t(194, Y(p.meta) + 4, `llegar a ${corto(p.meta, 2)} L`, 's tg', 'start');
      h += K.t(194, Y(p.hay) + 4, `hay ${corto(p.hay, 2)} L`, 's ta', 'start') + K.t(260, 190, `echas ${corto(x, 2)} L`, 'b');
      if (f > 0) { const top = Y(p.hay + x * Math.min(1, f)); h += K.r(94, top, 80, Y(p.hay) - top, p.hay + x === p.meta && f >= 1 ? 'fo' : 'fg', 2); }
      return h;
    },
    lee: (v, p) => `$${corto(p.hay, 2)} + ${corto(R(v.x), 2)} = ${corto(p.hay + R(v.x), 2)}$`,
    aviso: (v, p) => (v.x === p.meta ? 'Eso es todo lo que debe quedar: ya había una parte en la jarra.' : p.hay + v.x > p.meta ? 'Se pasa de la raya: lo que falta es la diferencia entre la meta y lo que hay.' : 'No llega a la raya: lo que falta es la diferencia entre la meta y lo que hay.'),
    bien: (v, p) => `Faltaban ${corto(p.meta - p.hay, 2)} litros para llegar a ${corto(p.meta, 2)}.`,
  });

  // La vuelta contando hacia arriba.  params { precio (décimas de mil), billete (miles) }  v { a, b }
  const vsol = p => ({ a: (10 - p.precio % 10) % 10, b: p.billete - Math.ceil(p.precio / 10) });
  fig('de-vuelta-saltos', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: 0, max: 9, paso: 1, et: 'salto corto (centenas)' }, { k: 'b', min: 0, max: 10, paso: 1, et: 'salto largo (miles)' }],
    ok: (v, p) => v.a === vsol(p).a && v.b === vsol(p).b, sol: vsol,
    texto: p => { const s = vsol(p); return `$${fmt(s.a, 1)} + ${s.b} = ${fmt(10 * s.b + s.a, 1)}$ mil de vuelta`; },
    alto: () => 240, ms: 1700, pie: 'Fija los dos saltos. Se ven al comprobar.',
    dib(v, K, p, f) {
      const lo = Math.floor(p.precio / 10) * 10, hi = p.billete * 10, X = t => Math.min(334, 26 + (t - lo) / (hi - lo) * 288), a = R(v.a), b = R(v.b), y = 112;
      let h = K.t(20, 22, `precio ${fmt(p.precio, 1)} mil`, 's ta', 'start') + K.t(320, 22, `pagas ${p.billete} mil`, 's tg', 'end');
      h += K.t(90, 48, `salto 1: ${fmt(a, 1)}`, 'ta') + K.t(250, 48, `salto 2: ${b}`, 'tg') + K.l(14, y, 328, y, 'gr');
      for (let t = lo; t <= hi; t += 10) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t / 10, 's tm');
      h += K.c(X(p.precio), y, 6, 'fA') + K.c(X(hi), y, 6, 'fG');
      if (f > 0) {
        const k1 = Math.min(1, f * 2), k2 = Math.max(0, f * 2 - 1), m = p.precio + a;
        if (a) h += curva(X(p.precio), X(p.precio + a * k1), y - 4, 34, 'la gr');
        if (b && k2 > 0) h += curva(X(m), X(m + 10 * b * k2), y - 4, 56, 'lg gr');
        if (f >= 1) h += K.c(X(m + 10 * b), y, 5, this.ok(v, p) ? 'fo' : 'fF') + K.t(170, 74, `vuelta ${fmt(10 * b + a, 1)} mil`, `b ${this.ok(v, p) ? 'to' : 'tg'}`);
      }
      return h;
    },
    lee: (v, p) => `$${fmt(p.precio, 1)} + ${fmt(R(v.a), 1)} + ${R(v.b)} = ${fmt(p.precio + R(v.a) + 10 * R(v.b), 1)}$`,
    aviso(v, p) {
      const s = vsol(p);
      if (v.a !== s.a) return `El primer salto va de ${fmt(p.precio, 1)} hasta el número entero que sigue.`;
      return v.b > s.b ? `Te pasaste: el segundo salto termina en el billete de ${p.billete}.` : `Falta recorrido: el segundo salto termina en el billete de ${p.billete}.`;
    },
    bien: (v, p) => `La vuelta son los dos saltos juntos: ${fmt(p.billete * 10 - p.precio, 1)} mil.`,
  });

  // Compras que alcanzan con la plata que hay.  params { tope (miles), casos: [[precios como texto]] }
  const total = c => c.reduce((s, x) => s + de(x, 2), 0);
  mar('de-alcanza-plata', {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 54 + i * 44, w: 320, h: 38 })),
    cara: (K, p, i) => K.t(170, 59 + i * 44, p.casos[i].join('  +  '), 'b'),
    fondo: (K, p) => K.t(170, 20, `tienes ${p.tope} mil`, 'b ta'), alto: p => 34 + p.casos.length * 44 + 6,
    sol: p => idx(p.casos.length, i => total(p.casos[i]) <= p.tope * 100),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && total(p.casos[k]) > p.tope * 100);
      if (i >= 0) return `${p.casos[i].join(' + ')} da ${corto(total(p.casos[i]), 2)}: pasa de ${p.tope}.`;
      return 'Falta una compra que sí alcanza: suma punto bajo punto, sin adivinar.';
    },
    bien: p => `Las marcadas suman ${p.tope} o menos.`,
    texto: p => p.casos.filter(c => total(c) <= p.tope * 100).map(c => `${c.join(' + ')} = ${corto(total(c), 2)}`).join('; '), pie: 'Toca las compras que alcanzan.',
  });

  // El tiquete de la tienda.  params { items: [[nombre, precio]], paga, extra }
  const suma = p => total(p.items.map(i => i[1]));
  const metasT = p => [corto(suma(p), 2), corto(p.paga * 100 - suma(p), 2)];
  rot('de-tiquete-tienda', {
    slots: () => [{ x: 266, y: 132, w: 76, h: 36 }, { x: 266, y: 206, w: 76, h: 36 }], fichas: p => [...metasT(p), ...p.extra], metas: metasT,
    texto: p => `total ${metasT(p)[0]} mil y vuelta ${metasT(p)[1]} mil`, alto: () => 234,
    fondo: (K, p) => K.r(20, 6, 300, 222, 'fc', 8) + p.items.map(([n, x], i) => K.t(40, 32 + i * 28, n, '', 'start') + K.t(292, 32 + i * 28, x, 'ta', 'end')).join('')
      + K.l(36, 104, 304, 104, 'lm d') + K.t(40, 137, 'Total', 'b', 'start') + K.t(40, 174, 'Pagas con', '', 'start') + K.t(292, 174, p.paga, 'tg', 'end') + K.t(40, 211, 'Vuelta', 'b', 'start'),
    aviso: (q, p) => (q[0][0] !== metasT(p)[0] ? 'Revisa el total: pon los precios punto debajo de punto y suma de derecha a izquierda.' : 'El total está bien. La vuelta es lo que pagas menos el total.'),
    bien: p => `Total ${metasT(p)[0]} y de ${p.paga} te devuelven ${metasT(p)[1]} mil.`,
  });

  // En movimiento: la jarra se llena hasta el resultado.  params { tiros: [{ q, c, r (centésimas de litro, de 5 en 5) }] }
  tir('de-sirve-jarra', {
    perilla: () => ({ et: 'Litros que sirves', min: 0, max: 40, cara: () => '', lee: v => `${corto(v * 5, 2)} L` }), meta: t => t.r / 5, alto: 152, ms: 1500,
    dib(t, v, K, p, f) {
      const Y = c => 140 - c / 200 * 124, q = v == null ? 0 : v * 5 * f, ok = v != null && v * 5 === t.r;
      let h = K.r(128, 10, 84, 130, 'fc', 8) + (q > 0 ? K.r(130, Y(q), 80, 140 - Y(q), f >= 1 ? (ok ? 'fo' : 'ff') : 'fa', 3) : '');
      for (let c = 0; c <= 200; c += 50) h += K.l(128, Y(c), 142, Y(c), 'lm') + K.t(120, Y(c) + 4, `${corto(c, 2)} L`, 's tm', 'end');
      if (f >= 1) h += K.l(124, Y(t.r), 222, Y(t.r), `${ok ? 'lo' : 'lg'} d gr`) + K.t(228, Y(t.r) + 4, 'aquí', 's tm', 'start');
      return h + (v == null ? '' : K.t(290, 40, `${corto(v * 5, 2)} L`, 'b'));
    },
    falla: (t, v) => (v * 5 > t.r ? 'Serviste de más. Haz la cuenta con los puntos en columna.' : 'Te quedaste corto. Haz la cuenta con los puntos en columna.'),
    cuenta: t => `$${t.c} = ${corto(t.r, 2)}$`, pie: 'Estira hasta los litros justos y suelta.',
  });

  // ================================================================================ 3 · multiplicar y dividir decimales
  const valor = ([a, op, b]) => (op === '×' ? lee(a)[0] * lee(b)[0] / 10 ** (lee(a)[1] + lee(b)[1]) : de(a, 3) / de(b, 3));
  const num = x => String(R(x * 1e6) / 1e6);
  const igualA = (p, i) => Math.abs(valor(p.casos[i]) - Number(p.meta)) < 1e-9;
  mar('de-cuentas-iguales', {
    sitios: p => p.casos.map((_, i) => sitio2(i, 62)),
    cara: (K, p, i) => { const s = sitio2(i, 62); return K.t(s.x, s.y + 6, p.casos[i].join(' '), 'b'); },
    fondo: (K, p) => K.t(170, 22, `¿cuáles dan ${p.meta}?`, 'b ta'), alto: p => 30 + Math.ceil(p.casos.length / 2) * 54 + 6,
    sol: p => idx(p.casos.length, i => igualA(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !igualA(p, k));
      if (i >= 0) return `${p.casos[i].join(' ')} da ${num(valor(p.casos[i]))}, no ${p.meta}.`;
      return 'Falta alguna. Mira hacia dónde corre el punto en cada cuenta y cuántos lugares.';
    },
    bien: p => `Todas esas dan ${p.meta}: el punto termina en el mismo lugar.`,
    texto: p => p.casos.filter((_, i) => igualA(p, i)).map(c => c.join(' ')).join(', '), pie: 'Toca todas las que dan ese número.',
  });

  // Área de un rectángulo dentro del cuadrado de lado 1.  params { w (décimas), area (centésimas) }  v { h }
  fig('de-area-decimal', {
    ini: () => ({ h: 0 }),
    manijas: () => [{ k: 'h', min: 0, max: 10, paso: 1, et: 'alto (en décimas)' }],
    ok: (v, p) => v.h * p.w === p.area, sol: p => ({ h: p.area / p.w }),
    texto: p => `$${fmt(p.w, 1)} \\times ${fmt(p.area / p.w, 1)} = ${corto(p.area, 2)}$: alto ${fmt(p.area / p.w, 1)}`,
    alto: () => 238, ms: 1400, pie: 'Sube el rectángulo. El cuadrado completo mide 1 por 1.',
    dib(v, K, p, f) {
      const h0 = R(v.h), x0 = 110, y0 = 10, u = 15, Y = n => y0 + (10 - n) * u;
      let h = K.r(x0, y0, 150, 150, 'fc', 2) + (h0 ? K.r(x0, Y(h0), p.w * u, h0 * u, 'fa', 2) : '');
      for (let i = 1; i < 10; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + 150, 'ls') + K.l(x0, y0 + i * u, x0 + 150, y0 + i * u, 'ls');
      const pintar = R(p.w * h0 * Math.min(1, f));
      for (let i = 0; i < (f > 0 ? pintar : 0); i++) h += K.r(x0 + (i % p.w) * u + 2, Y(Math.floor(i / p.w) + 1) + 2, u - 4, u - 4, h0 * p.w === p.area ? 'fo' : 'fg', 2);
      h += K.l(x0, 166, x0 + p.w * u, 166, 'la gr') + K.t(x0 + p.w * u / 2, 184, `ancho ${fmt(p.w, 1)}`, 's ta');
      h += K.t(54, Y(h0 / 2) + 4, `alto ${fmt(h0, 1)}`, 's tg') + K.t(300, 40, 'área', 's tm') + K.t(300, 62, corto(p.area, 2), 'b ta');
      return h + (f >= 1 ? K.t(300, 100, `da ${corto(p.w * h0, 2)}`, `s ${h0 * p.w === p.area ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => `$${fmt(p.w, 1)} \\times ${fmt(R(v.h), 1)} = ${corto(p.w * R(v.h), 2)}$`,
    aviso: (v, p) => (v.h * p.w > p.area ? 'El área quedó grande. Cada cuadrito es una centésima: cuenta filas por columnas.' : 'El área quedó pequeña. Cada cuadrito es una centésima: cuenta filas por columnas.'),
    bien: (v, p) => `${p.w} columnas por ${v.h} filas son ${p.area} centésimas.`,
  });

  // Dónde va el punto del producto.  params { a, b }  v { k }  cifras después del punto
  const prod = p => lee(p.a)[0] * lee(p.b)[0], decs = p => lee(p.a)[1] + lee(p.b)[1];
  fig('de-punto-producto', {
    ini: () => ({ k: 0 }),
    manijas: () => [{ k: 'k', min: 0, max: 5, paso: 1, et: 'cifras después del punto' }],
    ok: (v, p) => v.k === decs(p), sol: p => ({ k: decs(p) }),
    texto: p => `$${p.a} \\times ${p.b} = ${fmt(prod(p), decs(p))}$`,
    alto: () => 204, ms: 1200, pie: 'Corre el punto del resultado con la perilla.',
    dib(v, K, p, f) {
      const k = R(v.k);
      let h = K.t(170, 28, `${p.a} × ${p.b}`, 'b ta') + K.t(170, 56, `sin puntos: ${lee(p.a)[0]} × ${lee(p.b)[0]} = ${prod(p)}`, 's tm');
      h += K.r(80, 68, 180, 48, 'fc', 10) + K.t(170, 101, fmt(prod(p), k), 'B');
      return h + K.f(f, K.t(170, 142, `${lee(p.a)[1]} + ${lee(p.b)[1]} = ${decs(p)} cifras decimales`, `s ${k === decs(p) ? 'to' : 'tg'}`));
    },
    lee: (v, p) => `$${p.a} \\times ${p.b} \\;\\to\\; ${fmt(prod(p), R(v.k))}$`,
    aviso: (v, p) => (v.k < decs(p) ? 'Ese resultado es demasiado grande. Cuenta las cifras decimales de los dos factores.' : 'Ese resultado es demasiado pequeño. Cuenta las cifras decimales de los dos factores.'),
    bien: (v, p) => `Los factores tienen ${decs(p)} cifras decimales en total, y el producto también.`,
  });

  // Qué cuentas agrandan o achican.  params { base, pide: 'menos' | 'más', casos: [[op, número]] }
  const final = (p, i) => valor([p.base, p.casos[i][0], p.casos[i][1]]);
  const sirve = (p, i) => (p.pide === 'menos' ? final(p, i) < Number(p.base) : final(p, i) > Number(p.base));
  mar('de-agranda-achica', {
    sitios: p => p.casos.map((_, i) => sitio2(i, 62)),
    cara: (K, p, i) => { const s = sitio2(i, 62); return K.t(s.x, s.y + 6, `${p.base} ${p.casos[i].join(' ')}`, 'b'); },
    fondo: (K, p) => K.t(170, 22, `¿cuáles dan ${p.pide} de ${p.base}?`, 'b ta'), alto: p => 30 + Math.ceil(p.casos.length / 2) * 54 + 6,
    sol: p => idx(p.casos.length, i => sirve(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !sirve(p, k));
      if (i >= 0) { const [op, n] = p.casos[i]; return `${p.base} ${op} ${n} da ${num(final(p, i))}: ${op === '×' ? 'multiplicar' : 'dividir'} por ${n} no sirve aquí.`; }
      return 'Falta alguna. Compara cada número con 1 y mira si multiplica o divide.';
    },
    bien: () => 'Por menos de 1: multiplicar achica y dividir agranda.',
    texto: p => p.casos.map((c, i) => [c, i]).filter(([, i]) => sirve(p, i)).map(([c, i]) => `${p.base} ${c.join(' ')} = ${num(final(p, i))}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Quitar el punto del divisor.  params { a, b, extra }
  const metasD = p => {
    const [ai, ad] = lee(p.a), [bi, bd] = lee(p.b);
    const nuevo = bd >= ad ? corto(ai * 10 ** (bd - ad), 0) : corto(ai, ad - bd);
    return [nuevo, String(bi), corto(R(de(p.a, 3) * 10 / de(p.b, 3)), 1)];
  };
  rot('de-corre-los-dos', {
    slots: () => [64, 170, 276].map(x => ({ x, y: 112, w: 76, h: 40 })), fichas: p => [...metasD(p), ...p.extra], metas: metasD,
    texto: p => { const m = metasD(p); return `$${p.a} \\div ${p.b} = ${m[0]} \\div ${m[1]} = ${m[2]}$`; }, alto: () => 146,
    fondo: (K, p) => K.t(170, 30, `${p.a} ÷ ${p.b}`, 'B ta') + K.t(170, 58, 'multiplica los dos por lo mismo', 's tm') + K.t(117, 118, '÷', 'b') + K.t(223, 118, '=', 'b') + K.t(170, 80, '↓', 'tm'),
    aviso(q, p) {
      const m = metasD(p), i = m.findIndex((x, k) => q[k][0] !== x);
      return i === 0 ? `El de arriba se multiplica por lo mismo que ${p.b}, para que ${p.b} quede entero.` : i === 1 ? `Corre el punto de ${p.b} hasta que no queden decimales.` : 'Los dos números nuevos están bien: falta hacer esa división.';
    },
    bien: p => `${p.a} ÷ ${p.b} da lo mismo que ${metasD(p)[0]} ÷ ${metasD(p)[1]}.`,
  });

  // Cuántos pedazos caben.  params { total, pieza (centésimas), u: 'm', que, max }  v { n }
  fig('de-cuantas-caben', {
    ini: () => ({ n: 1 }),
    manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: p.que }],
    ok: (v, p) => v.n * p.pieza === p.total, sol: p => ({ n: p.total / p.pieza }),
    texto: p => `$${corto(p.total, 2)} \\div ${corto(p.pieza, 2)} = ${p.total / p.pieza}$ ${p.que}`,
    alto: () => 196, ms: 1800, pie: 'Elige cuántos salen. Se cortan al comprobar.',
    dib(v, K, p, f) {
      const n = R(v.n), w = 300 * p.pieza / p.total, puestos = Math.floor(n * Math.min(1, f) + 1e-6);
      let h = K.t(20, 22, `hay ${corto(p.total, 2)} ${p.u}`, 'ta', 'start') + K.r(20, 32, 300, 28, 'fa', 4);
      h += K.t(20, 86, `cada uno: ${corto(p.pieza, 2)} ${p.u}`, 's tg', 'start') + K.r(20, 94, w, 22, f > 0 ? 'fc' : 'fg', 3);
      for (let i = 0; i < puestos; i++) { const x = 20 + i * w; if (x < 332) h += K.r(x + 1, 94, Math.min(w - 2, 334 - x), 22, i * p.pieza >= p.total ? 'ff' : 'fg', 3); }
      h += f > 0 ? K.l(320, 28, 320, 122, 'lm d') : '';
      return h + K.t(320, 22, `${n} ${p.que}`, 's', 'end') + (f >= 1 ? K.t(170, 140, n === p.total / p.pieza ? 'justo' : n * p.pieza > p.total ? 'no alcanza' : 'sobra', `b ${n === p.total / p.pieza ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => `$${R(v.n)} \\times ${corto(p.pieza, 2)} = ${corto(R(v.n) * p.pieza, 2)}$`,
    aviso: (v, p) => (v.n * p.pieza > p.total ? `Para ${v.n} se necesitan ${corto(v.n * p.pieza, 2)} ${p.u}: no alcanza.` : `Con ${v.n} se usan ${corto(v.n * p.pieza, 2)} ${p.u}: todavía sobra.`),
    bien: (v, p) => `Caben ${v.n} pedazos justos, sin sobrar nada.`,
  });

  // Repartir un líquido en jarras iguales.  params { total (décimas de litro), n, max }  v { q }
  fig('de-reparte-jarras', {
    ini: () => ({ q: 0 }),
    manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: 'décimas de litro en cada una' }],
    ok: (v, p) => v.q * p.n === p.total, sol: p => ({ q: p.total / p.n }),
    texto: p => `$${fmt(p.total, 1)} \\div ${p.n} = ${fmt(p.total / p.n, 1)}$ L en cada jarra`,
    alto: () => 232, ms: 1500, pie: 'Elige cuánto lleva cada jarra.',
    dib(v, K, p, f) {
      const q = R(v.q), W = 300 / p.n;
      let h = K.t(170, 20, `reparte ${fmt(p.total, 1)} L en ${p.n} jarras`, 'ta');
      for (let i = 0; i < p.n; i++) { const x = 20 + i * W + 6, alto = q / p.max * 96; h += K.r(x, 36, W - 12, 98, 'fc', 5) + (q ? K.r(x + 1, 133 - alto, W - 14, alto, 'fa', 3) : ''); }
      h += K.t(170, 152, `${fmt(q, 1)} L cada una`, 's');
      return h + (f > 0 ? K.f(f, K.t(170, 172, `se usan ${fmt(R(q * p.n * Math.min(1, f)), 1)} L de ${fmt(p.total, 1)}`, `s ${q * p.n === p.total ? 'to' : 'tg'}`)) : '');
    },
    lee: (v, p) => `$${p.n} \\times ${fmt(R(v.q), 1)} = ${fmt(p.n * R(v.q), 1)}$`,
    aviso: (v, p) => (v.q * p.n > p.total ? 'No alcanza para llenar así todas las jarras.' : 'Sobra líquido sin repartir.'),
    bien: (v, p) => `${p.n} jarras de ${fmt(v.q, 1)} litros usan justo todo.`,
  });

  // En movimiento: el cohete vuela hasta el resultado.  params { tiros: [{ q, c, r (décimas, hasta 40) }] }
  const CX = v => 20 + v * 7.5;
  tir('de-cohete-cuenta', {
    perilla: () => ({ et: 'Hasta dónde vuela', min: 0, max: 40, cara: () => '', lee: v => corto(v, 1) }), meta: t => t.r, alto: 140, ms: 1600,
    dib(t, v, K, p, f) {
      let h = K.l(20, 100, 320, 100, 'gr');
      for (let i = 0; i <= 40; i++) h += K.l(CX(i), i % 10 ? 96 : 91, CX(i), i % 10 ? 104 : 109, i % 10 ? 'ls' : 'la');
      for (let i = 0; i <= 4; i++) h += K.t(CX(i * 10), 126, i, 's ta');
      const x = CX((v || 0) * f), y = 74 - 36 * Math.sin(Math.PI * f), ok = v === t.r;
      if (f >= 1) h += K.l(CX(t.r), 30, CX(t.r), 100, 'lo d');
      h += K.p([[x - 12, y - 8], [x + 4, y - 8], [x + 14, y], [x + 4, y + 8], [x - 12, y + 8]], f >= 1 ? (ok ? 'fo' : 'ff') : 'fa') + K.c(x - 1, y, 3, 'fk');
      return h + (f >= 1 && v != null ? K.t(Math.max(30, Math.min(310, CX(v))), 20, corto(v, 1), `b ${ok ? 'to' : 'tg'}`) : '');
    },
    falla: (t, v) => (v > t.r ? 'El cohete se pasó. Estima primero el tamaño del resultado.' : 'El cohete quedó corto. Estima primero el tamaño del resultado.'),
    cuenta: t => `$${t.c} = ${corto(t.r, 1)}$`, pie: 'Estira hasta el resultado y suelta.',
  });

  // ============================================================================ 4 · fracciones y notación científica
  // Llevar una fracción a denominador 10, 100 o 1 000.  params { n, d, den, max }  v { k }
  fig('de-amplifica-cien', {
    ini: () => ({ k: 1 }),
    manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: 'multiplica arriba y abajo por' }],
    ok: (v, p) => v.k * p.d === p.den, sol: p => ({ k: p.den / p.d }),
    texto: p => { const k = p.den / p.d; return `$\\tfrac{${p.n}}{${p.d}} = \\tfrac{${p.n * k}}{${p.den}} = ${corto(p.n * k, R(Math.log10(p.den)))}$`; },
    alto: () => 204, ms: 1300, pie: 'Mueve la perilla: cada parte se vuelve a cortar.',
    dib(v, K, p, f) {
      const k = R(v.k), W = 300 / p.d, ok = k * p.d === p.den;
      let h = K.t(170, 28, `lleva ${p.n}/${p.d} a partes de ${p.den}`, 'ta') + K.r(20, 48, 300, 48, 'fc', 3) + K.r(20, 48, W * p.n, 48, 'fa', 3);
      if (p.d * k <= 120) for (let i = 1; i < p.d * k; i++) h += K.l(20 + i * W / k, 48, 20 + i * W / k, 96, 'ls');
      for (let i = 1; i < p.d; i++) h += K.l(20 + i * W, 42, 20 + i * W, 102, 'gr');
      h += K.t(170, 124, `cada parte en ${k}`, 's tm');
      return h + K.f(f, K.t(170, 148, `${p.n * k} de ${p.d * k} partes`, `b ${ok ? 'to' : 'tg'}`));
    },
    lee: (v, p) => `$\\tfrac{${p.n} \\times ${R(v.k)}}{${p.d} \\times ${R(v.k)}} = \\tfrac{${p.n * R(v.k)}}{${p.d * R(v.k)}}$`,
    aviso: (v, p) => `Quedan ${p.d * v.k} partes y se buscan ${p.den}. ¿Cuántas veces cabe ${p.d} en ${p.den}?`,
    bien: (v, p) => { const k = p.den / p.d; return `${p.n * k} de ${p.den} se escribe ${corto(p.n * k, R(Math.log10(p.den)))}.`; },
  });

  // La raya del período.  params { pre: '3', per: '18', frac: '7/22' }  v { i, l }
  const digs = p => (p.pre + p.per.repeat(8)).slice(0, 7);
  const rehace = (v, p) => { const s = digs(p), i = R(v.i) - 1; return (s.slice(0, i) + s.slice(i, i + R(v.l)).repeat(8)).slice(0, 7); };
  const PX = j => 80 + j * 33;
  fig('de-sombrero-periodo', {
    ini: () => ({ i: 4, l: 3 }),
    manijas: () => [{ k: 'i', min: 1, max: 4, paso: 1, et: 'la raya empieza en la cifra' }, { k: 'l', min: 1, max: 4, paso: 1, et: 'cifras que cubre' }],
    ok: (v, p) => v.i === p.pre.length + 1 && v.l === p.per.length, sol: p => ({ i: p.pre.length + 1, l: p.per.length }),
    texto: p => `${p.frac} = 0.${p.pre} y se repite ${p.per}`,
    alto: () => 248, ms: 1600, pie: 'Pon la raya sobre las cifras que se repiten.',
    dib(v, K, p, f) {
      const s = digs(p), i = R(v.i) - 1, l = R(v.l);
      let h = K.t(20, 20, `${p.frac} =`, 's ta', 'start') + K.t(34, 66, '0', 'B') + K.c(52, 64, 3.6, 'fk');
      for (let j = 0; j < 7; j++) h += K.r(PX(j) - 14, 40, 28, 36, j >= i && j < i + l ? 'fa' : 'fc', 6) + K.t(PX(j), 66, s[j], 'b');
      h += K.t(318, 66, '…', 'b') + K.l(PX(i) - 12, 32, PX(i + l - 1) + 12, 32, 'la gr');
      if (f > 0) {
        const r = rehace(v, p);
        h += K.t(170, 102, 'repitiendo lo que cubre tu raya:', 's tm');
        for (let j = 0; j < Math.min(7, Math.ceil(f * 7)); j++) h += K.t(PX(j), 130, r[j], `b ${r[j] === s[j] ? 'to' : 'tf'}`);
        h += K.t(34, 130, '0', 'b') + K.c(52, 128, 3, 'fk');
      }
      return h;
    },
    lee: (v, p) => (rehace(v, p) === digs(p) ? '$\\text{las cifras coinciden}$' : '$\\text{las cifras no coinciden}$'),
    aviso(v, p) {
      if (rehace(v, p) !== digs(p)) return 'Al repetir eso no salen las mismas cifras. Busca el grupo que vuelve una y otra vez.';
      return v.l > p.per.length ? 'Salen las mismas cifras, pero hay un grupo más corto que hace lo mismo.' : 'Salen las mismas cifras, pero la raya puede empezar antes.';
    },
    bien: (v, p) => `El grupo ${p.per} se repite sin fin: ese es el período.`,
  });

  // Qué fracciones dan un decimal que termina.  params { fracs: [[n, d]], pide: 'acaba' | 'repite' }
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const termina = ([n, d]) => { let q = d / mcd(n, d); while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q === 1; };
  // Los primeros decimales de n/d por división larga.
  const decimales = ([n, d]) => {
    let r = n % d, s = '';
    for (let i = 0; i < 3 && r; i++) { r *= 10; s += Math.floor(r / d); r %= d; }
    return `${Math.floor(n / d)}${s ? `.${s}` : ''}${r ? '…' : ''}`;
  };
  const toca = (p, i) => termina(p.fracs[i]) === (p.pide === 'acaba');
  const G3 = i => ({ x: 62 + (i % 3) * 108, y: 62 + Math.floor(i / 3) * 60, w: 96, h: 48 });
  mar('de-acaba-repite', {
    sitios: p => p.fracs.map((_, i) => G3(i)),
    cara: (K, p, i) => K.t(G3(i).x, G3(i).y + 7, p.fracs[i].join('/'), 'b'),
    fondo: (K, p) => K.t(170, 20, p.pide === 'acaba' ? '¿cuáles terminan?' : '¿cuáles se repiten sin fin?', 'b ta'), alto: p => 28 + Math.ceil(p.fracs.length / 3) * 60 + 6,
    sol: p => idx(p.fracs.length, i => toca(p, i)),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !toca(p, k));
      if (i >= 0) return `${p.fracs[i].join('/')} es ${decimales(p.fracs[i])}: ${termina(p.fracs[i]) ? 'termina' : 'no termina'}.`;
      return 'Falta alguna. Divide arriba entre abajo y mira si en algún momento no sobra nada.';
    },
    bien: p => (p.pide === 'acaba' ? 'En esas la división llega a no dejar sobra.' : 'En esas siempre vuelve a sobrar lo mismo.'),
    texto: p => p.fracs.filter((_, i) => toca(p, i)).map(q => `${q.join('/')} = ${decimales(q)}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // El exponente de la notación científica.  params { n: '52000', m: '5.2', e, lo, hi }  v { e }
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d;
    const pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  // Para mostrar: los miles con espacio (25 000); en TeX, con espacio fino.
  const miles = s => String(s).replace(/^\d{4,}(?=\.|$)/, x => x.replace(/\B(?=(\d{3})+$)/g, ' '));
  const milesTex = s => miles(s).replace(/ /g, '\\,');
  fig('de-exponente-diez', {
    ini: () => ({ e: 0 }),
    manijas: p => [{ k: 'e', min: p.lo, max: p.hi, paso: 1, et: 'exponente del 10' }],
    ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }),
    texto: p => `$${milesTex(p.n)} = ${p.m} \\times 10^{${p.e}}$`,
    alto: () => 204, ms: 1300, pie: 'Mueve el exponente.',
    dib(v, K, p, f) {
      const e = R(v.e), sale = corre(p.m, R(e * Math.min(1, f)));
      let h = K.t(170, 30, miles(p.n), 'B ta') + K.t(170, 52, 'se quiere escribir así:', 's tm') + K.r(70, 62, 200, 44, 'fc', 10) + K.t(170, 92, `${p.m} × 10${SUP(e)}`, 'b');
      return h + K.f(f * 3, K.t(170, 130, `eso vale ${miles(sale)}`, `b ${f >= 1 ? (e === p.e ? 'to' : 'tg') : 'tm'}`));
    },
    lee: (v, p) => `$${p.m} \\times 10^{${R(v.e)}} = ${milesTex(corre(p.m, R(v.e)))}$`,
    aviso: (v, p) => (Math.sign(v.e) !== Math.sign(p.e) ? 'Mira si el número es mayor que 10 o menor que 1: eso decide el signo.'
      : Math.abs(v.e) > Math.abs(p.e) ? 'El punto corrió lugares de más.' : 'Al punto le faltó correr lugares.'),
    bien: (v, p) => `El punto corre ${Math.abs(p.e)} lugares a la ${p.e > 0 ? 'derecha' : 'izquierda'}.`,
  });

  // Armar la notación científica.  params { n, m, e, extra }
  const metasN = p => [p.m, M(p.e)];
  rot('de-arma-cientifica', {
    slots: () => [{ x: 108, y: 104, w: 80, h: 40 }, { x: 262, y: 80, w: 56, h: 36 }], fichas: p => [...metasN(p), ...p.extra], metas: metasN,
    texto: p => `$${milesTex(p.n)} = ${p.m} \\times 10^{${p.e}}$`, alto: () => 132,
    fondo: (K, p) => K.t(170, 32, miles(p.n), 'B ta') + K.t(44, 110, '=', 'b') + K.t(196, 110, '× 10', 'b'),
    aviso: (q, p) => (q[0][0] !== p.m ? 'El primer número lleva una sola cifra distinta de cero antes del punto.'
      : 'Cuenta los lugares que corre el punto. Si el número es menor que 1, el exponente es negativo.'),
    bien: p => `${p.m} por 10 a la ${M(p.e)} es otra forma de escribir ${p.n}.`,
  });

  // En movimiento: la flecha va al lugar que vale la fracción.  params { tiros: [{ q, f: [n, d] }] }  (rayas de 0.05)
  const marcaF = t => 20 * t.f[0] / t.f[1];
  tir('de-flecha-fraccion', {
    perilla: () => ({ et: 'Lugar en la recta', min: 0, max: 20, cara: () => '', lee: v => fmt(v * 5, 2) }), meta: marcaF, alto: 152, ms: 1300,
    dib: (t, v, K, p, f) => rectaTiro(K, v, marcaF(t), f, k => corto(k * 5, 2)),
    falla: (t, v) => (v > marcaF(t) ? 'Quedó más grande que la fracción. Pásala a partes de 100.' : 'Quedó más pequeña que la fracción. Pásala a partes de 100.'),
    cuenta: t => `$\\tfrac{${t.f[0]}}{${t.f[1]}} = ${corto(marcaF(t) * 5, 2)}$`, pie: 'Estira hasta el decimal de la fracción y suelta.',
  });
}
;
//#archivo js/games/ari-escena-logaritmos.js
// Juegos del mundo ari-logaritmos de Aritmética (spec 2026-12-01-aritmetica-mundos), sobre XG.figura, XG.rotula, XG.marca y
// XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
//   lg-dobla-papel    params { meta, max }                                   v { k }     dobleces para llegar a las capas pedidas
//   lg-arma-frase     params { pot, metas: [base, número, exponente], fichas, por }       escribir una potencia como logaritmo
//   lg-regla-diez     params { marcas: [k…], metas: [número…], fichas }                   cada número en la marca de su logaritmo
//   lg-ascensor       params { b, t, e, min, max }                           v { e }     el piso (exponente) de un número
//   lg-entre-dos      params { b, x, max }                                   v { k }     entre qué enteros cae un logaritmo
//   lg-valen          params { t, cartas: [[texto, va, aviso]], ok, falta }               tocar las expresiones que valen lo pedido
//   lg-salta-potencias params { max, tiros: [{ q, b, x, r }] }                            saltos de × b desde 1 (en movimiento)
//   lg-junta-factores params { b, m, n, max }                                v { r }     logaritmo de un producto
//   lg-tacha-factores params { b, m, n, max }                                v { r }     logaritmo de un cociente
//   lg-copia-grupos   params { b, base, n, e, max }                          v { g, c }  logaritmo de una potencia
//   lg-un-solo-log    params { filas: [{ t, b, op }], metas, fichas }                     juntar dos logaritmos en uno
//   lg-regla-dato     params { x, d, saltos: [[décimas, rótulo]], trampas? } v { d }     un logaritmo a partir de log 2 ≈ 0.3
//   lg-expande        params { ex, t: [3 términos], metas, fichas, mira, ok }             separar con las tres leyes
//   lg-lanza-leyes    params { max, tiros: [{ q, r, c }] }                                resultados con las leyes (en movimiento)
//   lg-tres-preguntas params { q: [3], tipo: [3], metas, fichas, mira, por }              potencia, raíz y logaritmo
//   lg-camino-vuelta  params { cadenas: [[ini, ida, medio]], metas, fichas, mira, ok }    la operación que devuelve al inicio
//   lg-parte-raiz     params { b, n, e, r, rad, max }                        v { k }     logaritmo de una raíz
//   lg-capas          params { partes: [a, b, c], metas: [5], fichas, mira, ok }          a + b · c por capas
//   lg-dentro-primero params { capas: [[texto, valor]…] de afuera a adentro, r, max, trampas? } v { r }
//   lg-hueco-justo    params { f: 'raiz' | 'cuadrado' | 'log2', opciones, k: [texto, valor], op: '+' | '−', T }  v { i }
//   lg-linea-mala     params { ex, lineas, mala, mira, ok }                               tocar la primera línea equivocada
//   lg-lanza-mezcla   params { max, tiros: [{ q, r, c }] }                                expresiones mezcladas (en movimiento)
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = n => mil(n).replace(/ /g, '\\,');
  const M = n => String(n).replace('-', '−');
  const SUB = n => [...String(n)].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
  const LOG = b => (b === 10 ? 'log' : `log${SUB(b)}`);
  const LT = b => (b === 10 ? '\\log' : `\\log_{${b}}`);
  const clip = x => Math.max(0, Math.min(1, x));
  const por = (b, n) => (n > 0 ? Array(n).fill(b).join(' · ') : '1');
  const veces = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  // Fila de n fichas cuadradas centrada en cx; cada una con su rótulo.
  const fila = (K, cx, y, n, w, t, cls) => Array.from({ length: n }, (_, i) => {
    const x = cx - (n * w) / 2 + i * w;
    return K.r(x + 1, y, w - 2, 20, typeof cls === 'function' ? cls(i) : cls, 4) + (t ? K.t(x + w / 2, y + 14, t, 's') : '');
  }).join('');

  // ================================================================================== lección 1 · qué es un logaritmo
  const doblesDe = p => R(Math.log2(p.meta));
  XG.figura('lg-dobla-papel', {
    ini: () => ({ k: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'dobleces' }],
    ok: (v, p) => 2 ** v.k === p.meta, sol: p => ({ k: doblesDe(p) }),
    texto: p => `$\\log_2 ${p.meta} = ${doblesDe(p)}$, porque $2^{${doblesDe(p)}} = ${p.meta}$`,
    alto: () => 250, ms: 1900, pie: 'Mueve la perilla: cada paso es un doblez más.',
    dib(v, K, p, f) {
      const k = R(v.k);
      let h = K.t(170, 22, `hay que llegar a ${p.meta} capas`, 'ta');
      if (!(f > 0)) {   // la hoja se ve cada vez más pequeña; las capas no se cuentan todavía
        const w = 220 / 2 ** Math.ceil(k / 2), a = 104 / 2 ** Math.floor(k / 2);
        h += K.r(60, 40, 220, 104, 'fn d', 4) + K.r(170 - w / 2, 92 - a / 2, w, a, 'fa', 3);
        h += K.t(170, 166, `la hoja, con ${veces(k, 'doblez', 'dobleces')}`, 's tm') + K.t(170, 184, '¿cuántas capas quedan?', 's tm');
        return h;
      }
      const i = Math.floor(clip(f) * k + 1e-6), n = 2 ** i, bien = n === p.meta;
      if (n <= 32) for (let j = 0; j < n; j++) h += K.r(80, 144 - (j + 1) * (104 / n), 180, Math.max(1, 104 / n - 1), j % 2 ? 'fa' : 'fg', 1);
      else h += K.r(80, 40, 180, 104, 'fA', 3) + K.t(170, 98, 'muchas capas', 'b');
      h += K.t(170, 166, `capas: ${n}`, f >= 1 && bien ? 'b to' : 'b tg');
      h += K.t(170, 186, i ? (i <= 6 ? `${por(2, i)} = ${n}` : `${veces(i, 'doblez', 'dobleces')} de × 2`) : 'sin doblar: 1 capa', 's tm');
      return h;
    },
    lee: v => `$2^{${R(v.k)}} = ${2 ** R(v.k)}$`,
    aviso: (v, p) => (2 ** v.k < p.meta ? `Con ${veces(v.k, 'doblez', 'dobleces')} quedan ${2 ** v.k} capas: todavía faltan dobleces.` : `Con ${veces(v.k, 'doblez', 'dobleces')} quedan ${2 ** v.k} capas: te pasaste.`),
    bien: (v, p) => `${veces(doblesDe(p), 'doblez', 'dobleces')} dan ${p.meta} capas: log₂ ${p.meta} = ${doblesDe(p)}.`,
  });
  ariGuia('lg-dobla-papel', 'figura');

  // Una potencia a la vista y el logaritmo con tres huecos: la base (abajo), el número y lo que vale.
  XG.rotula('lg-arma-frase', {
    slots: () => [{ x: 96, y: 118, w: 40, h: 34 }, { x: 170, y: 94, w: 78, h: 38 }, { x: 276, y: 94, w: 48, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 192,
    texto: p => `$\\log_{${p.metas[0]}} ${p.metas[1].replace(/ /g, '\\,')} = ${p.metas[2]}$`,
    fondo: (K, p, f) => K.r(70, 8, 200, 40, 'fc', 10) + K.t(170, 36, p.pot, 'b ta') + K.t(48, 102, 'log', 'B') + K.t(230, 101, '=', 'b')
      + K.t(96, 154, 'base', 's tm') + K.t(170, 136, 'número', 's tm') + K.t(276, 136, 'vale', 's tm') + K.f(f, K.t(170, 182, p.por, 's ta')),
    aviso: (q, p) => (q[0][0] !== p.metas[0] ? 'El número pequeño de abajo es la base: el que se multiplica por sí mismo.'
      : q[1][0] !== p.metas[1] ? 'Al lado de «log» va el número al que se quiere llegar: el resultado de la potencia.'
        : 'Lo que vale un logaritmo es el exponente de la potencia.'),
    bien: p => `${p.por}.`,
  });
  ariGuia('lg-arma-frase', 'rotula');

  // Una regla marcada con el valor del logaritmo (base 10): se cuelga cada número en su marca.
  const MX = k => 44 + k * 42;
  XG.rotula('lg-regla-diez', {
    slots: p => p.marcas.map(k => ({ x: MX(k), y: 116, w: 72, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => 176,
    texto: p => p.metas.map((m, i) => `$\\log ${m.replace(/ /g, '\\,')} = ${p.marcas[i]}$`).join('; '),
    fondo(K, p, f) {
      let h = K.t(170, 18, 'cada marca es el valor de log (base 10)', 's tm') + K.l(30, 56, 310, 56, 'gr');
      for (let k = 0; k <= 6; k++) h += K.l(MX(k), 50, MX(k), 62, p.marcas.includes(k) ? 'la gr' : 'lm') + K.t(MX(k), 42, k, p.marcas.includes(k) ? 'b ta' : 's tm');
      for (const k of p.marcas) h += K.l(MX(k), 62, MX(k), 96, 'la d') + K.f(f, K.t(MX(k), 158, `10${'⁰¹²³⁴⁵⁶'[k]}`, 'b ta'));
      return h + K.t(170, 173, 'los números', 's tm');
    },
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m), k = p.marcas[i]; return `En la marca ${k} va el 10 multiplicado ${veces(k, 'vez', 'veces')}: cuenta los ceros.`; },
    bien: () => 'En base 10, el logaritmo de un 1 seguido de ceros es la cantidad de ceros.',
  });
  ariGuia('lg-regla-diez', 'rotula');

  // El edificio de las potencias: piso 0 vale 1; subir multiplica por la base y bajar divide.
  const AY = (e, p) => 38 + (p.max - e) * 22;
  const valor = (b, e) => (e < 0 ? `1/${mil(b ** -e)}` : mil(b ** e));
  XG.figura('lg-ascensor', {
    ini: () => ({ e: 0 }),
    manijas: p => [{ k: 'e', min: p.min, max: p.max, paso: 1, r: 11, en: v => [150, AY(v.e, p)], de: (x, y) => p.max - (y - 38) / 22, rot: v => M(R(v.e)) }],
    ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }),
    texto: p => `piso $${p.e}$: $${LT(p.b)} ${p.t.includes('/') ? `\\tfrac{1}{${p.t.split('/')[1]}}` : p.t} = ${p.e}$`,
    alto: p => AY(p.min, p) + 22, ms: 1700, pie: 'Arrastra la cabina al piso.',
    dib(v, K, p, f) {
      const e = R(v.e), bien = e === p.e;
      let h = K.t(170, 16, `busca el piso donde está ${p.t}`, 'ta');
      h += K.r(96, AY(p.max, p) - 12, 108, (p.max - p.min) * 22 + 24, 'fn', 6);
      for (let g = p.min; g <= p.max; g++) {
        const y = AY(g, p), visto = g === 0 || (f > 0 && Math.abs(g) <= Math.abs(e) * clip(f) + 1e-6 && g * e >= 0);
        h += K.l(96, y + 11, 204, y + 11, g === 0 || g === 1 ? 'lm' : 'lr') + K.t(86, y + 4, `piso ${M(g)}`, g === 0 ? 's tg' : 's tm', 'end');
        h += K.t(214, y + 4, visto ? valor(p.b, g) : '?', visto ? (g === e && f >= 1 ? (bien ? 's to' : 's tf') : 's ta') : 's tm', 'start');
      }
      h += K.t(300, AY(2, p) + 4, `↑ × ${p.b}`, 's ta') + K.t(300, AY(-2, p) + 4, `↓ ÷ ${p.b}`, 's tg');
      return h + K.r(130, AY(v.e, p) - 10, 40, 20, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 5);
    },
    lee: (v, p) => { const e = R(v.e); return e < 0 ? `$${p.b}^{${e}} = \\tfrac{1}{${milT(p.b ** -e)}}$` : `$${p.b}^{${e}} = ${milT(p.b ** e)}$`; },
    aviso: (v, p) => {
      const e = R(v.e);
      if (e === -p.e && e !== 0) return p.e < 0 ? 'Subiste: arriba los números crecen. Una fracción como esa está bajo el piso 0.' : 'Bajaste: abajo quedan fracciones. Ese número está arriba.';
      return `En el piso ${M(e)} está ${valor(p.b, e)}: ${e < p.e ? 'hay que ir más arriba' : 'hay que ir más abajo'}.`;
    },
    bien: (v, p) => `En el piso ${M(p.e)} está ${p.t}: ${LOG(p.b)} ${p.t} = ${M(p.e)}.`,
  });
  ariGuia('lg-ascensor', 'figura');

  // Una ventana de un paso en la recta de los exponentes: ¿entre cuáles dos queda el logaritmo?
  const abajo = p => Math.floor(Math.log(p.x) / Math.log(p.b) + 1e-9);
  const EX = (t, p) => 26 + t * 288 / p.max;
  XG.figura('lg-entre-dos', {
    ini: () => ({ k: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.max - 1, paso: 1, r: 12, en: v => [EX(v.k + 0.5, p), 92], de: x => (x - 26) * p.max / 288 - 0.5 }],
    ok: (v, p) => v.k === abajo(p), sol: p => ({ k: abajo(p) }),
    texto: p => { const k = abajo(p); return `entre $${k}$ y $${k + 1}$, porque $${p.b}^{${k}} = ${milT(p.b ** k)}$ y $${p.b}^{${k + 1}} = ${milT(p.b ** (k + 1))}$`; },
    alto: () => 196, ms: 1800, pie: 'Arrastra la ventana por la recta.',
    dib(v, K, p, f) {
      const k = R(v.k), bien = k === abajo(p);
      let h = K.t(170, 22, `¿dónde queda ${LOG(p.b)} ${mil(p.x)}?`, 'b ta') + K.t(170, 44, 'la ventana va de un entero al siguiente', 's tm');
      h += K.r(EX(v.k, p), 62, EX(1, p) - EX(0, p), 60, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 6);
      h += K.l(18, 122, 322, 122, 'gr');
      for (let t = 0; t <= p.max; t++) {
        h += K.l(EX(t, p), 116, EX(t, p), 128, 'lm') + K.t(EX(t, p), 144, t, 's');
        if (f > 0 && t / p.max <= clip(f) + 1e-6) h += K.t(EX(t, p), 164, mil(p.b ** t), `s ${p.b ** t < p.x ? 'ta' : 'tg'}`);
      }
      h += K.t(170, 188, f > 0 ? `abajo: las potencias de ${p.b}` : 'arriba de la recta: exponentes', 's tm');
      return h;
    },
    lee: (v, p) => `$${p.b}^{${R(v.k)}} = ${milT(p.b ** R(v.k))} \\qquad ${p.b}^{${R(v.k) + 1}} = ${milT(p.b ** (R(v.k) + 1))}$`,
    aviso: (v, p) => (v.k < abajo(p) ? `Esa ventana se queda corta: ${p.b} elevado a ${v.k + 1} da ${mil(p.b ** (v.k + 1))}, que no llega a ${mil(p.x)}.` : `Esa ventana se pasa: ${p.b} elevado a ${v.k} ya da ${mil(p.b ** v.k)}, más que ${mil(p.x)}.`),
    bien: (v, p) => { const k = abajo(p); return `${mil(p.x)} está entre ${mil(p.b ** k)} y ${mil(p.b ** (k + 1))}: su logaritmo está entre ${k} y ${k + 1}.`; },
  });
  ariGuia('lg-entre-dos', 'figura');

  // Se tocan las tarjetas que valen lo que pide el rótulo.
  const buenas = p => p.cartas.map((_, i) => i).filter(i => p.cartas[i][1]);
  const lugar = i => ({ x: 87 + (i % 2) * 166, y: 60 + Math.floor(i / 2) * 52 });
  XG.marca('lg-valen', {
    sitios: p => p.cartas.map((_, i) => ({ ...lugar(i), w: 158, h: 44 })),
    cara: (K, p, i) => K.t(lugar(i).x, lugar(i).y + 5, p.cartas[i][0]),
    fondo: (K, p) => K.t(170, 22, p.t, 'ta'), alto: p => 36 + Math.ceil(p.cartas.length / 2) * 52,
    nombre: (p, i) => p.cartas[i][0],
    sol: buenas,
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.cartas[k][1]); return i >= 0 ? p.cartas[i][2] : p.falta; },
    bien: p => p.ok, texto: p => buenas(p).map(i => p.cartas[i][0]).join(', '), pie: 'Toca todas las que valen eso. Otro toque las quita.',
  });
  ariGuia('lg-valen', 'marca');

  // En movimiento: desde 1, cada salto multiplica por la base; hay que caer justo en el número.
  XG.tiros('lg-salta-potencias', {
    perilla: (t, p) => ({ et: 'Saltos', min: 0, max: p.max, lee: v => veces(v, 'salto', 'saltos') }), meta: t => t.r, alto: 150, ms: 1900,
    dib(t, v, K, p, f) {
      const X = i => 24 + i * 292 / p.max, n = v == null ? 0 : v, pos = n * clip(f), i = Math.floor(pos + 1e-6), t1 = pos - i;
      let h = K.t(170, 20, `de 1 hasta ${mil(t.x)}, multiplicando por ${t.b}`, 'ta') + K.l(16, 92, 324, 92, 'lm');
      for (let k = 0; k <= p.max; k++) h += K.c(X(k), 92, 3.5, k <= i && n ? 'fA' : 'fc');
      for (let k = 0; k < i; k++) h += K.arc((X(k) + X(k + 1)) / 2, 92, (X(1) - X(0)) / 2, 0, 180, 'la');
      h += K.c(X(pos), 82 - Math.sin(Math.PI * t1) * 26, 9, f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fA');
      h += K.t(170, 128, `vas en ${mil(t.b ** i)}`, f >= 1 ? (v === t.r ? 'b to' : 'b tf') : 'b tg');
      return h + K.t(170, 146, veces(i, 'salto', 'saltos'), 's tm');
    },
    falla: (t, v) => (v < t.r ? `Con ${veces(v, 'salto', 'saltos')} llegas a ${mil(t.b ** v)}: todavía falta.` : `Con ${veces(v, 'salto', 'saltos')} llegas a ${mil(t.b ** v)}: te pasaste.`),
    cuenta: t => `$${LT(t.b)} ${milT(t.x)} = ${t.r}$`, pie: 'Estira los saltos y suelta.',
  });
  ariGuia('lg-salta-potencias', 'tiros');

  // ================================================================================== lección 2 · leyes
  const cuanto = (id, d) => XG.figura(id, {
    ini: () => ({ r: 0 }), manijas: p => [{ k: 'r', min: 0, max: p.max, paso: 1, et: d.et }], sol: p => ({ r: d.res(p) }), ok: (v, p) => v.r === d.res(p),
    texto: d.texto, alto: p => d.alto(p), ms: d.ms || 1800, pie: 'Mueve la perilla.', dib: d.dib, lee: (v, p) => d.lee(v, p), aviso: d.aviso, bien: d.bien,
  });
  // La fila de casillas que arma el estudiante: tantas como diga la perilla, sin comparar todavía.
  const mias = (K, r, y, f, bien) => (r ? fila(K, 170, y, r, Math.min(22, 316 / r), '', f >= 1 ? (bien ? 'fo' : 'ff') : 'fc d') : K.r(130, y, 80, 20, 'fn d', 4))
    + K.t(170, y + 38, `tu respuesta: ${r}`, f >= 1 ? (bien ? 's to' : 's tf') : 's tm');

  cuanto('lg-junta-factores', {
    et: 'valor del logaritmo', res: p => p.m + p.n, alto: () => 244,
    texto: p => `$${LT(p.b)} (${p.b ** p.m} \\cdot ${p.b ** p.n}) = ${p.m} + ${p.n} = ${p.m + p.n}$`,
    dib(v, K, p, f) {
      const w = Math.min(22, 316 / (p.m + p.n)), k = Math.floor(clip(f) * (p.m + p.n) + 1e-6);
      let h = K.t(170, 22, `${LOG(p.b)} (${p.b ** p.m} · ${p.b ** p.n})`, 'b ta');
      h += K.r(70, 38, 80, 34, 'fa', 8) + K.t(110, 61, p.b ** p.m, 'b') + K.t(170, 61, '·', 'b') + K.r(190, 38, 80, 34, 'fg', 8) + K.t(230, 61, p.b ** p.n, 'b');
      if (f > 0) h += fila(K, 170, 90, k, w, String(p.b), i => (i < p.m ? 'fa' : 'fg')) + K.t(170, 128, f >= 1 ? `${p.m} factores y ${p.n} factores: ${p.m + p.n}` : 'los factores se juntan', 's ta');
      else h += K.t(170, 106, 'factores escondidos', 's tm');
      return h + mias(K, R(v.r), 142, f, v.r === p.m + p.n);
    },
    lee: (v, p) => `$${p.m} + ${p.n} = ${p.m + p.n}$`,
    aviso: (v, p) => (v.r === p.m * p.n ? 'Multiplicaste los dos logaritmos: al multiplicar los números, sus factores se juntan y se suman.'
      : v.r > p.m + p.n ? 'Sobran factores: cuenta cuántos tiene cada número y júntalos.' : 'Faltan factores: hay que contar los de los dos números.'),
    bien: (v, p) => `${p.m} factores más ${p.n} factores son ${p.m + p.n}.`,
  });
  ariGuia('lg-junta-factores', 'figura');

  cuanto('lg-tacha-factores', {
    et: 'valor del logaritmo', res: p => p.m - p.n, alto: () => 244,
    texto: p => `$${LT(p.b)} (${milT(p.b ** p.m)} \\div ${milT(p.b ** p.n)}) = ${p.m} - ${p.n} = ${p.m - p.n}$`,
    dib(v, K, p, f) {
      const w = Math.min(22, 316 / p.m), x0 = 170 - p.m * w / 2, k = Math.floor(clip(f * 1.15) * p.n + 1e-6);
      let h = K.t(170, 22, `${LOG(p.b)} (${mil(p.b ** p.m)} ÷ ${mil(p.b ** p.n)})`, 'b ta');
      if (f > 0) {
        h += fila(K, 170, 40, p.m, w, String(p.b), i => (i < k ? 'fc' : 'fa')) + K.l(x0, 68, x0 + p.m * w, 68, 'gr') + fila(K, x0 + p.n * w / 2, 76, p.n, w, String(p.b), i => (i < k ? 'fc' : 'fg'));
        for (let i = 0; i < k; i++) h += K.l(x0 + i * w + 2, 60, x0 + (i + 1) * w - 2, 40, 'lf gr') + K.l(x0 + i * w + 2, 96, x0 + (i + 1) * w - 2, 76, 'lf gr');
        h += K.t(170, 128, f >= 1 ? `de ${p.m} factores se van ${p.n}: quedan ${p.m - p.n}` : 'se tachan por parejas', 's ta');
      } else h += K.r(60, 44, 220, 48, 'fc', 10) + K.t(170, 66, `${mil(p.b ** p.m)} arriba`, 's tm') + K.t(170, 84, `${mil(p.b ** p.n)} abajo`, 's tm');
      return h + mias(K, R(v.r), 142, f, v.r === p.m - p.n);
    },
    lee: (v, p) => `$${p.m} - ${p.n} = ${p.m - p.n}$`,
    aviso: (v, p) => (v.r * p.n === p.m ? 'Dividiste los dos logaritmos: al dividir los números se tachan factores, así que se restan.'
      : v.r === p.m + p.n ? 'Sumaste: dividir quita factores, no los junta.' : v.r > p.m - p.n ? 'Quedan menos factores: tacha uno de arriba por cada uno de abajo.' : 'Tachaste de más: solo se van tantos como haya abajo.'),
    bien: (v, p) => `${p.m} factores menos ${p.n} factores son ${p.m - p.n}.`,
  });
  ariGuia('lg-tacha-factores', 'figura');

  // Grupos de factores en filas de tres.
  const grupos = (K, g, c, b, y, cls) => Array.from({ length: g }, (_, i) => {
    const enFila = Math.min(3, g - Math.floor(i / 3) * 3), x = 170 + (i % 3 - (enFila - 1) / 2) * 106, yy = y + Math.floor(i / 3) * 30;
    return K.r(x - 50, yy - 3, 100, 26, 'fn', 7) + fila(K, x, yy, c, 15, String(b), cls);
  }).join('');
  XG.figura('lg-copia-grupos', {
    ini: () => ({ g: 1, c: 1 }),
    manijas: p => [{ k: 'g', min: 1, max: p.max, paso: 1, et: 'cuántos grupos' }, { k: 'c', min: 1, max: p.max, paso: 1, et: 'factores en cada grupo' }],
    ok: (v, p) => v.g === p.e && v.c === p.n, sol: p => ({ g: p.e, c: p.n }),
    texto: p => `$${LT(p.b)} (${p.base}^{${p.e}}) = ${p.e} \\cdot ${p.n} = ${p.e * p.n}$`,
    alto: () => 292, ms: 1900, pie: 'Mueve las dos perillas hasta armar la potencia.',
    dib(v, K, p, f) {
      const g = R(v.g), c = R(v.c), bien = g === p.e && c === p.n;
      let h = K.t(170, 20, `${LOG(p.b)} (${p.base}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[p.e]}): arma los grupos`, 'ta');
      h += grupos(K, g, c, p.b, 36, 'fa') + K.t(170, 108, `${veces(g, 'grupo', 'grupos')} de ${veces(c, 'factor', 'factores')}`, f >= 1 ? (bien ? 's to' : 's tf') : 's tm');
      if (f > 0) h += grupos(K, Math.floor(clip(f) * p.e + 1e-6), p.n, p.b, 118, 'fg') + K.t(170, 188, f >= 1 ? `la potencia: ${p.e} copias de ${p.base}, ${p.e * p.n} factores` : `cada copia de ${p.base}`, 's ta');
      return h;
    },
    lee: (v, p) => `$${p.e} \\cdot ${p.n} = ${p.e * p.n}$`,
    aviso: (v, p) => (v.g === p.n && v.c === p.e ? 'Los cambiaste: el exponente dice cuántas copias hay; el número, cuántos factores tiene cada copia.'
      : v.g !== p.e ? `El exponente de afuera dice cuántas veces se copia el ${p.base}.` : `Cada grupo es un ${p.base}: cuenta cuántos ${p.b} multiplicados lo forman.`),
    bien: (v, p) => `${p.e} grupos de ${p.n} factores: ${p.e * p.n}.`,
  });
  ariGuia('lg-copia-grupos', 'figura');

  XG.rotula('lg-un-solo-log', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 134, y: 62 + i * 92, w: 72, h: 38 }, { x: 250, y: 62 + i * 92, w: 52, h: 38 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => 16 + p.filas.length * 92,
    texto: p => p.filas.map((q, i) => `${q.t} = ${LOG(q.b)} ${p.metas[2 * i]} = ${p.metas[2 * i + 1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, i) => {
      const y = 62 + i * 92;
      return K.t(170, y - 30, q.t, 'b ta') + K.t(90, y + 5, `= ${LOG(q.b)}`, '', 'end') + K.t(197, y + 5, '=', 'b')
        + K.f(f, K.t(170, y + 36, q.op === '+' ? 'suma de logaritmos: se multiplica adentro' : 'resta de logaritmos: se divide adentro', 's tm'));
    }).join(''),
    aviso(q, p) {
      const i = p.metas.findIndex((m, k) => q[k][0] !== m), r = p.filas[Math.floor(i / 2)];
      return i % 2 ? `Pregunta a qué exponente va el ${r.b} para dar el número de adentro.` : r.op === '+' ? 'Sumar logaritmos multiplica los números de adentro, no los suma.' : 'Restar logaritmos divide los números de adentro, no los resta.';
    },
    bien: () => 'Dos logaritmos de la misma base se juntan en uno solo.',
  });
  ariGuia('lg-un-solo-log', 'rotula');

  // La regla de los logaritmos en base 10: de 0 a 3, en décimas.
  const DX = d => 24 + d * 292 / 30;
  XG.figura('lg-regla-dato', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 30, paso: 1, r: 12, en: v => [DX(v.d), 112], de: x => (x - 24) * 30 / 292, rot: v => (R(v.d) / 10).toFixed(1) }],
    ok: (v, p) => v.d === p.d, sol: p => ({ d: p.d }),
    texto: p => `$\\log ${milT(p.x)} \\approx ${p.saltos.map(s => (s[0] / 10).toFixed(s[0] % 10 ? 1 : 0)).join(' + ')} = ${(p.d / 10).toFixed(1)}$`,
    alto: () => 192, ms: 2000, pie: 'Arrastra la marca a lo largo de la regla.',
    dib(v, K, p, f) {
      let h = K.t(170, 20, `¿dónde cae el ${mil(p.x)}?`, 'b ta') + K.t(170, 40, 'dato: log 2 ≈ 0.3', 's tg') + K.l(18, 112, 322, 112, 'gr');
      for (let d = 0; d <= 30; d++) h += K.l(DX(d), d % 10 ? 108 : 102, DX(d), d % 10 ? 116 : 122, d % 10 ? 'lr' : 'lm');
      for (const d of [0, 10, 20, 30]) h += K.t(DX(d), 142, d / 10, 's');
      for (const [d, n] of [[0, '1'], [3, '2'], [10, '10'], [20, '100'], [30, '1 000']]) h += K.t(Math.min(DX(d), 316), 92, n, 's ta');
      h += K.t(170, 160, 'abajo, el logaritmo; arriba, el número', 's tm');
      if (f > 0) {
        let a = 0;
        p.saltos.forEach(([d, t], i) => {
          const k = clip(f * p.saltos.length - i);
          if (k > 0) h += K.ar(DX(a), 56 + (i % 2) * 14, DX(a + d * k), 56 + (i % 2) * 14, i % 2 ? 'lg gr' : 'la gr') + K.t(DX(a + d / 2), 53 + (i % 2) * 14, t, `s ${i % 2 ? 'tg' : 'ta'}`);
          a += d;
        });
        if (f >= 1) h += K.l(DX(p.d), 84, DX(p.d), 128, `${v.d === p.d ? 'lo' : 'lg'} gr d`) + K.t(170, 182, `el ${mil(p.x)} cae en ${(p.d / 10).toFixed(1)}`, v.d === p.d ? 's to' : 's tg');
      }
      return h;
    },
    lee: v => `$\\text{marca } ${(R(v.d) / 10).toFixed(1)}$`,
    aviso: (v, p) => p.trampas?.[R(v.d)] || (v.d > p.d ? `Quedó a la derecha. Escribe el ${mil(p.x)} como un producto de dieces y de doses.` : `Quedó a la izquierda. Escribe el ${mil(p.x)} como un producto de dieces y de doses.`),
    bien: (v, p) => `Se suman los saltos de cada factor: log ${mil(p.x)} ≈ ${(p.d / 10).toFixed(1)}.`,
  });
  ariGuia('lg-regla-dato', 'figura');

  XG.rotula('lg-expande', {
    slots: () => [{ x: 40, y: 92, w: 36, h: 38 }, { x: 140, y: 92, w: 36, h: 38 }, { x: 236, y: 92, w: 36, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 150,
    texto: p => `${p.ex} = ${p.metas[0]} · ${p.t[0]} ${p.metas[1]} ${p.t[1]} ${p.metas[2]} ${p.t[2]}`,
    fondo: (K, p, f) => K.r(60, 12, 220, 40, 'fc', 10) + K.t(170, 39, p.ex, 'b ta') + K.t(12, 97, '=', 'b') + K.t(91, 97, `· ${p.t[0]}`) + K.t(188, 97, p.t[1]) + K.t(286, 97, p.t[2])
      + K.f(f, K.t(170, 140, 'potencia: baja; producto: suma; cociente: resta', 's ta')),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: p => p.ok,
  });
  ariGuia('lg-expande', 'rotula');

  // En movimiento: una torre de pisos que sube hasta el valor que se diga.
  XG.tiros('lg-lanza-leyes', {
    perilla: (t, p) => ({ et: 'Valor', min: 0, max: p.max, lee: v => `${v}` }), meta: t => t.r, alto: 160, ms: 1800,
    dib(t, v, K, p, f) {
      const w = 292 / p.max, n = v == null ? 0 : v, k = n * clip(f), bien = v === t.r;
      let h = K.t(170, 20, 'cada ficha vale 1', 's tm') + K.l(24, 104, 316, 104, 'gr');
      for (let i = 0; i < p.max; i++) h += K.l(24 + (i + 1) * w, 104, 24 + (i + 1) * w, 110, 'lm');
      for (let i = 0; i < Math.ceil(k - 1e-6); i++) {
        const a = clip(k - i);
        h += K.r(24 + i * w + 1, 78 - (1 - a) * 40, w - 2, 24, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 4);
      }
      for (let i = 0; i <= p.max; i += 2) h += K.t(24 + i * w, 126, i, 's tm');
      return h + K.t(170, 152, v == null ? 'estira hasta el valor' : `llegaste a ${Math.round(k)}`, f >= 1 ? (bien ? 'b to' : 'b tf') : 'b tg');
    },
    falla: (t, v) => (v > t.r ? 'Es menos. Convierte primero cada número en un exponente y aplica la ley.' : 'Es más. Convierte primero cada número en un exponente y aplica la ley.'),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el valor y suelta.',
  });
  ariGuia('lg-lanza-leyes', 'tiros');

  // ================================================================================== lección 3 · las tres juntas
  XG.rotula('lg-tres-preguntas', {
    slots: p => p.q.map((_, i) => ({ x: 204, y: 34 + i * 50, w: 66, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => p.q.map((q, i) => `${q} = ${p.metas[i]}`).join('; '),
    fondo: (K, p, f) => p.q.map((q, i) => K.t(132, 40 + i * 50, q, 'b ta', 'end') + K.t(152, 40 + i * 50, '=', 'b') + K.t(292, 39 + i * 50, p.tipo[i], 's tm')
      + K.f(f, K.t(170, 172 + i * 18, p.por[i], 's ta'))).join(''),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: () => 'La potencia busca el resultado, la raíz la base y el logaritmo el exponente.',
  });
  ariGuia('lg-tres-preguntas', 'rotula');

  XG.rotula('lg-camino-vuelta', {
    slots: p => p.cadenas.map((_, i) => ({ x: 230, y: 54 + i * 58, w: 70, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: p => 20 + p.cadenas.length * 58,
    texto: p => p.cadenas.map(([a, op, m], i) => `${a} → ${op} → ${m} → ${p.metas[i]} → ${a}`).join('; '),
    fondo: (K, p, f) => K.t(170, 18, 'la última máquina devuelve el número del inicio', 's tm') + p.cadenas.map(([a, op, m], i) => {
      const y = 54 + i * 58;
      return K.t(28, y + 5, a, 'b ta') + K.ar(54, y, 100, y, 'lm') + K.t(77, y - 10, op, 's') + K.t(128, y + 5, m, 'b') + K.ar(156, y, 190, y, 'lm')
        + K.ar(268, y, 290, y, 'lm') + K.t(314, y + 5, a, 'b ta') + (f > 0 && f < 1 ? K.c(28 + 286 * f, y + 18, 5, 'fA') : '');
    }).join(''),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: p => p.ok,
  });
  ariGuia('lg-camino-vuelta', 'rotula');

  cuanto('lg-parte-raiz', {
    et: 'valor del logaritmo', res: p => p.e / p.r, alto: () => 244,
    texto: p => `$${LT(p.b)} \\sqrt[${p.r}]{${p.n}} = ${p.e} \\div ${p.r} = ${p.e / p.r}$`,
    dib(v, K, p, f) {
      const w = Math.min(22, 288 / p.e), parte = p.e / p.r, sep = clip(f * 1.6 - 0.6) * 12;
      let h = K.t(170, 28, `${LOG(p.b)} ${p.rad}${p.n}`, 'B ta') + K.t(170, 50, `raíz de índice ${p.r}`, 's tm');
      if (f > 0) {
        const k = Math.floor(clip(f * 1.6) * p.e + 1e-6);
        for (let j = 0; j < p.r; j++) h += fila(K, 170 + (j - (p.r - 1) / 2) * (parte * w + sep), 72, Math.max(0, Math.min(parte, k - j * parte)), w, String(p.b), j && f >= 1 ? 'fc' : 'fA');
        h += K.t(170, 116, f >= 1 ? `${p.e} factores en ${p.r} partes iguales: ${parte} cada una` : `${p.n} tiene ${p.e} factores`, 's ta');
      } else h += K.r(70, 66, 200, 36, 'fc', 10) + K.t(170, 89, `¿qué factores hay en ${p.n}?`, 's tm');
      return h + mias(K, R(v.r), 142, f, v.r === parte);
    },
    lee: (v, p) => `$${p.e} \\div ${p.r} = ${p.e / p.r}$`,
    aviso: (v, p) => (v.r === p.e ? 'Ese es el logaritmo del número sin la raíz. La raíz reparte esos factores.'
      : v.r === p.e - p.r ? 'Restaste el índice: la raíz reparte en partes iguales, así que se divide.' : v.r > p.e / p.r ? 'Es menos: reparte los factores en tantas partes como diga el índice.' : 'Es más: cuenta bien los factores del número y repártelos.'),
    bien: (v, p) => `${p.e} factores repartidos entre ${p.r}: ${p.e / p.r}.`,
  });
  ariGuia('lg-parte-raiz', 'figura');

  const LUG = [[60, 66], [170, 66], [282, 66], [226, 128], [143, 188]];
  XG.rotula('lg-capas', {
    slots: () => LUG.map(([x, y], i) => ({ x, y, w: i === 4 ? 80 : 66, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => `${p.partes[0]} + ${p.partes[1]} · ${p.partes[2]} = ${p.metas[0]} + ${p.metas[1]} · ${p.metas[2]} = ${p.metas[0]} + ${p.metas[3]} = ${p.metas[4]}`,
    fondo: (K, p, f) => p.partes.map((t, i) => K.t(LUG[i][0], 30, t, 'b ta')).join('') + K.t(115, 30, '+', 'b') + K.t(228, 30, '·', 'b')
      + K.l(170, 86, 214, 108, 'lm') + K.l(282, 86, 238, 108, 'lm') + K.l(226, 148, 168, 170, f > 0.4 ? 'la gr' : 'lm') + K.l(60, 86, 122, 170, f > 0.4 ? 'la gr' : 'lm')
      + K.t(290, 134, 'producto', 's tm') + K.t(236, 194, 'total', 's tm'),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: p => p.ok,
  });
  ariGuia('lg-capas', 'rotula');

  // Cajas una dentro de otra: se resuelve desde la de más adentro.
  XG.figura('lg-dentro-primero', {
    ini: () => ({ r: 0 }),
    manijas: p => [{ k: 'r', min: 0, max: p.max, paso: 1, et: 'valor de toda la expresión' }],
    ok: (v, p) => v.r === p.r, sol: p => ({ r: p.r }),
    texto: p => [...p.capas].reverse().map(c => `${c[0].replace('( … )', '').replace('…', '□').trim()} → ${c[1]}`).join('; '),
    alto: p => p.capas.length * 40 + 100, ms: 2200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const n = p.capas.length, H = n * 40 + 14, abiertas = Math.floor(clip(f) * n + 1e-6);
      let h = '';
      p.capas.forEach(([t, val], i) => {
        const resuelta = f > 0 && n - 1 - i < abiertas;
        h += K.r(14 + i * 24, 8 + i * 28, 312 - i * 48, H - i * 40, resuelta ? (i === 0 ? (v.r === p.r ? 'fo' : 'ff') : 'fa') : 'fc', 10)
          + K.t(170, 8 + i * 28 + (i === n - 1 ? (H - i * 40) / 2 + 5 : 19), resuelta ? `${t}  →  ${val}` : t, resuelta ? 'ta' : '');
      });
      return h + K.t(170, H + 26, `tu respuesta: ${R(v.r)}`, f >= 1 ? (v.r === p.r ? 's to' : 's tf') : 's tm');
    },
    lee: (v, p) => `$\\text{vale } ${p.r}$`,
    aviso: (v, p) => p.trampas?.[R(v.r)] || (v.r > p.r ? 'Es menos. Empieza por la caja de más adentro y resuelve una capa a la vez.' : 'Es más. Empieza por la caja de más adentro y resuelve una capa a la vez.'),
    bien: (v, p) => `De adentro hacia afuera se llega a ${p.r}.`,
  });
  ariGuia('lg-dentro-primero', 'figura');

  // Balanza con un hueco: se escoge el número que deja los dos lados iguales.
  const HF = { raiz: { t: x => `√${x}`, v: x => Math.sqrt(x) }, cuadrado: { t: x => `${x}²`, v: x => x * x }, log2: { t: x => `log₂ ${x}`, v: x => R(Math.log2(x)) } };
  const lado = (x, p) => HF[p.f].v(x) + (p.op === '−' ? -p.k[1] : p.k[1]);
  const buena = p => p.opciones.findIndex(x => lado(x, p) === p.T);
  XG.figura('lg-hueco-justo', {
    ini: () => ({ i: 0 }),
    manijas: p => [{ k: 'i', min: 0, max: p.opciones.length - 1, paso: 1, et: 'número del hueco', rot: v => `${p.opciones[R(v.i)]}` }],
    ok: (v, p) => lado(p.opciones[R(v.i)], p) === p.T, sol: p => ({ i: buena(p) }),
    texto: p => { const x = p.opciones[buena(p)]; return `El hueco es ${x}: ${HF[p.f].t(x)} ${p.op} ${p.k[0]} = ${HF[p.f].v(x)} ${p.op} ${p.k[1]} = ${p.T}`; },
    alto: () => 222, ms: 1500, pie: 'Mueve la perilla para llenar el hueco.',
    dib(v, K, p, f) {
      const x = p.opciones[R(v.i)], L = lado(x, p), g = Math.max(-18, Math.min(18, (L - p.T) * 4)) * clip(f), yl = 78 + g, yr = 78 - g;
      let h = K.p([[154, 146], [186, 146], [170, 80]], 'fa') + K.l(86, yl, 254, yr, 'gr');
      h += K.r(8, yl - 52, 156, 40, f >= 1 ? (L === p.T ? 'fo' : 'ff') : 'fc', 8) + K.t(86, yl - 27, `${HF[p.f].t(x)} ${p.op} ${p.k[0]}`, 'ta') + K.l(86, yl - 12, 86, yl, 'lm');
      h += K.r(216, yr - 52, 76, 40, 'fg', 8) + K.t(254, yr - 25, p.T, 'b') + K.l(254, yr - 12, 254, yr, 'lm');
      h += K.t(86, 124, f >= 1 ? `vale ${L}` : 'vale ?', f >= 1 ? (L === p.T ? 'b to' : 'b tf') : 'b tm');
      return h + K.t(254, 124, 'meta', 's tm');
    },
    lee: (v, p) => { const x = p.opciones[R(v.i)]; return `$\\text{lado izquierdo} = ${HF[p.f].v(x)} ${p.op === '−' ? '-' : '+'} ${p.k[1]} = ${lado(x, p)}$`; },
    aviso: (v, p) => { const x = p.opciones[R(v.i)], L = lado(x, p); return `Con ${x} el lado izquierdo vale ${M(L)}: ${L > p.T ? 'sobra, prueba un número menor' : 'falta, prueba un número mayor'}.`; },
    bien: (v, p) => { const x = p.opciones[buena(p)]; return `${HF[p.f].t(x)} vale ${HF[p.f].v(x)}, y ${HF[p.f].v(x)} ${p.op} ${p.k[1]} = ${p.T}.`; },
  });
  ariGuia('lg-hueco-justo', 'figura');

  XG.marca('lg-linea-mala', {
    sitios: p => p.lineas.map((_, i) => ({ x: 170, y: 76 + i * 46, w: 300, h: 38 })),
    cara: (K, p, i) => K.t(40, 81 + i * 46, `${i + 1}.`, 's tm') + K.t(170, 81 + i * 46, p.lineas[i]),
    fondo: (K, p) => K.t(170, 18, 'la cuenta', 's tm') + K.t(170, 42, p.ex, 'b ta'), alto: p => 54 + p.lineas.length * 46,
    nombre: (p, i) => `línea ${i + 1}: ${p.lineas[i]}`,
    sol: p => [p.mala],
    aviso(on, p) {
      if (on.filter(Boolean).length > 1) return 'Marca una sola: la primera línea donde la cuenta dejó de ser cierta.';
      const i = on.findIndex(Boolean);
      return i >= 0 && i !== p.mala ? p.mira[i] : 'Revisa línea por línea y toca la primera que no sale de la anterior.';
    },
    bien: p => p.ok, texto: p => `línea ${p.mala + 1}: ${p.lineas[p.mala]}`, pie: 'Toca la primera línea equivocada.',
  });
  ariGuia('lg-linea-mala', 'marca');

  // En movimiento: una bola sale en arco y cae sobre el número de la recta que se diga.
  XG.tiros('lg-lanza-mezcla', {
    perilla: (t, p) => ({ et: 'Resultado', min: 0, max: p.max, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const X = n => 22 + n * 296 / p.max, a = clip(f), bien = v === t.r, n = v == null ? 0 : v;
      let h = K.l(14, 108, 326, 108, 'gr');
      for (let i = 0; i <= p.max; i++) h += K.l(X(i), i % 5 ? 105 : 101, X(i), i % 5 ? 111 : 115, 'lm') + (i % 5 ? '' : K.t(X(i), 132, i, 's tm'));
      const pts = Array.from({ length: 21 }, (_, i) => { const s = i / 20 * a; return [X(n * s), 98 - Math.sin(Math.PI * s) * 70]; });
      if (a > 0 && n) h += K.pl(pts, 'la d');
      const [x, y] = pts[pts.length - 1];
      h += K.c(x, y, 9, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
      if (f >= 1) h += K.t(Math.max(28, Math.min(312, x)), 82, n, bien ? 'b to' : 'b tf');
      return h;
    },
    falla: (t, v) => (v > t.r ? 'Cayó más allá. Calcula primero potencias, raíces y logaritmos; luego multiplica y al final suma o resta.' : 'Se quedó corto. Calcula primero potencias, raíces y logaritmos; luego multiplica y al final suma o resta.'),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta.',
  });
  ariGuia('lg-lanza-mezcla', 'tiros');
}
;
//#archivo js/games/ari-escena-medidas.js
// Juegos del mundo «Magnitudes y Medidas» de Aritmética (spec 2026-12-01-aritmetica-mundos): reglas, balanzas, jarras, losas,
// tanques, relojes y carros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
//   md-que-unidad     params { cosas: [[dibujo, texto]], fichas, metas, mira, trampas?, ok }
//   md-tabla-punto    params { n: '2.75', de: 'km', a: 'm', us: [7 unidades] }          v { c }  columna tras la que va el punto
//   md-balanza-bolsas params { total, bolsa, max, et, cada, que }                       v { n }  bolsas (total y bolsa en g)
//   md-jarra-mezcla   params { partes: [[nombre, rótulo, mL]], max, paso }              v { v }  mililitros en la jarra
//   md-pasa-de        params { marca, casos: [{ t, si, no }], falta, ok }
//   md-lanza-cinta, md-lanza-agua, md-lanza-carro   params { tiros: [{ q, r, paso, max, u, c, e? }] }
//   md-lote           params { area, borde }                                            v { a, h }  largo y alto del rectángulo
//   md-pinta-dm       params { m2: '0.45', k: 45 }                                      v { d }  dm² pintados
//   md-hectarea       params { ancho, max, paso }                                       v { l }  largo del lote en metros
//   md-escalera-saltos params { filas: [[u, u, u], [u, u, u]], fichas, metas, mira, trampas?, ok }
//   md-tanque-litros  params { a, b, litros, max }                                      v { h }  altura del agua en dm
//   md-envases-litro  params { meta (cm³), pide, casos: [[a, b, c]], falta, ok }
//   md-litros-cubos   params { cuerpos, fichas, metas, mira, trampas?, ok }
//   md-bloques-hora   params { total }                                                  v { h, m }
//   md-dial-hora      params { h: '0.4', m: 24 }                                        v { m }  minutos pintados
//   md-linea-llegada  params { sale, dura: [h, min], desde, hasta } (minutos del día)   v { t }  hora de llegada
//   md-reloj-antes    params { fin: [h, min], dura: [h, min] }                          v { h, m }  hora en que empezó
//   md-rapidez-hora   params { d, t, max }                                              v { v }  km en cada hora
//   md-mas-rapido     params { limite, casos: [{ t, v, no }], falta, ok }
//   md-puente-vel     params { v, fichas, metas, mira, trampas?, ok }
{
  const R = Math.round;
  const fmt = x => { const [e, d] = String(R(x * 1e6) / 1e6).split('.'); return e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? `.${d}` : ''); };
  const tx = x => fmt(x).replace(/ /g, '\\,');
  const idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const dos = n => String(n).padStart(2, '0');
  const hm = t => `${Math.floor(t / 60)}:${dos(t % 60)}`;
  // Casillas que se llenan con fichas.
  const rotula = (nombre, d) => {
    XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d });
    ariGuia(nombre, 'rotula');
  };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  // Tarjetas que se tocan, en dos columnas.  d = { casos(p), si(c, p), cara(c), arriba(p), mira(i, p), y0, paso }
  const toca = (nombre, d) => {
    const sol = p => idx(d.casos(p).length, i => d.si(d.casos(p)[i], p));
    const X = i => 88 + (i % 2) * 164, Y = i => d.y0 + Math.floor(i / 2) * d.paso;
    XG.marca(nombre, {
      sitios: p => d.casos(p).map((_, i) => ({ x: X(i), y: Y(i), w: 156, h: 44 })),
      cara: (K, p, i) => K.t(X(i), Y(i) + 5, d.cara(d.casos(p)[i]), 's'),
      alto: p => Y(d.casos(p).length - 1) + 30, fondo: (K, p) => K.t(170, 20, d.arriba(p), 'ta'), sol,
      aviso(on, p) { const s = sol(p), i = on.findIndex((x, k) => x && !s.includes(k)); return i >= 0 ? d.mira(i, p) : p.falta; },
      bien: p => p.ok, texto: p => sol(p).map(i => d.cara(d.casos(p)[i])).join('; '), pie: 'Toca todas las que cumplen.',
    });
    ariGuia(nombre, 'marca');
  };
  // En movimiento: se estira hasta un valor, al soltar la escena lo recorre y debe llegar justo a la marca.
  const lanza = (nombre, alto, dib, avisos, pie) => {
    XG.tiros(nombre, {
      alto, ms: 1500, pie,
      perilla: t => ({ et: t.u, min: 0, max: t.max / t.paso, cara: v => v * t.paso, lee: v => `${fmt(v * t.paso)} ${t.u}` }),
      meta: t => t.r / t.paso,
      dib(t, v, K, p, f) {
        const m = t.r / t.paso;
        const k = v == null ? 0 : (v === m ? 1 : v < m ? 0.12 + 0.78 * v / m : Math.min(1.26, 1.1 + 0.16 * (v - m) / m)) * f;
        return dib(K, k, v != null && f >= 1 ? `${fmt(v * t.paso)} ${t.u}` : '', v === m && f >= 1);
      },
      falla: (t, v) => t.e?.[v * t.paso] || avisos[v * t.paso > t.r ? 0 : 1],
      cuenta: t => `$${t.c}$`,
    });
    ariGuia(nombre, 'tiros');
  };

  // ============================================================================== lección 1 · longitud, masa y capacidad
  const ICONO = {
    puerta: (K, x, y) => K.r(x - 9, y - 16, 18, 32, 'fa', 2) + K.c(x + 4, y + 1, 2, 'fk'),
    huevo: (K, x, y) => K.c(x, y + 2, 11, 'fg') + K.c(x, y - 4, 7, 'fg sn'),
    cuchara: (K, x, y) => K.c(x - 8, y, 8, 'fa') + K.l(x, y, x + 16, y, 'la gr'),
    via: (K, x, y) => K.p([[x - 16, y + 15], [x - 5, y - 15], [x + 5, y - 15], [x + 16, y + 15]], 'fc') + K.l(x, y - 11, x, y + 12, 'lg d'),
    bulto: (K, x, y) => K.p([[x - 14, y + 15], [x - 10, y - 8], [x - 3, y - 15], [x + 3, y - 15], [x + 10, y - 8], [x + 14, y + 15]], 'fg'),
    lapiz: (K, x, y) => K.r(x - 17, y - 4, 26, 9, 'fg', 2) + K.p([[x + 9, y - 4], [x + 18, y + 0.5], [x + 9, y + 5]], 'ff'),
    botellon: (K, x, y) => K.r(x - 12, y - 8, 24, 24, 'fa', 6) + K.r(x - 5, y - 16, 10, 8, 'fa', 2),
    moneda: (K, x, y) => K.c(x, y, 13, 'fg') + K.c(x, y, 7, 'fn'),
  };
  rotula('md-que-unidad', {
    slots: p => p.cosas.map((_, i) => ({ x: 296, y: 28 + i * 48, w: 60, h: 40 })), alto: p => p.cosas.length * 48 + 10,
    fondo: (K, p) => p.cosas.map(([d, t], i) => ICONO[d](K, 24, 28 + i * 48) + K.t(48, 33 + i * 48, t, 's', 'start')).join(''),
  });

  // La tabla de unidades: las cifras quietas en sus columnas y el punto que se corre.
  const col = (p, u) => p.us.indexOf(u);
  const valor = (p, c) => R(Number(p.n) * 10 ** (c - col(p, p.de)) * 1e8) / 1e8;
  figura('md-tabla-punto', {
    ini: p => ({ c: col(p, p.de) }), alto: () => 162, ms: 1200, pie: 'Arrastra el punto de columna en columna.',
    manijas: () => [{ k: 'c', min: 0, max: 6, paso: 1, r: 10, en: v => [16 + (v.c + 1) * 44, 112], de: x => (x - 16) / 44 - 1 }],
    ok: (v, p) => v.c === col(p, p.a), sol: p => ({ c: col(p, p.a) }),
    texto: p => `$${p.n}$ ${p.de} son $${tx(valor(p, col(p, p.a)))}$ ${p.a}`,
    dib(v, K, p, f) {
      const [e, d = ''] = String(p.n).split('.'), dig = e + d, uno = col(p, p.de) - e.length + 1, fin = uno + dig.length - 1;
      let h = '';
      for (let i = 0; i < 7; i++) {
        const x = 16 + i * 44, c = i >= uno && i <= fin ? dig[i - uno] : null, cero = c == null && ((i > fin && i <= v.c) || (i < uno && i >= v.c));
        h += K.t(x + 22, 28, p.us[i], i === col(p, p.a) && f >= 1 ? 'to' : 's') + K.r(x + 2, 38, 40, 44, c == null ? 'fc' : 'fa', 6);
        if (c != null) h += K.t(x + 22, 66, c, 'b'); else if (cero) h += K.t(x + 22, 66, '0', 'b tm');
      }
      const px = 16 + (v.c + 1) * 44;
      h += K.c(px, 76, 5, 'fF') + K.l(px, 82, px, 100, 'lm d') + K.t(8, 140, `escrito en ${p.de}: ${p.n}`, 's tm', 'start');
      if (f >= 1) h += K.t(332, 156, `= ${fmt(valor(p, v.c))} ${p.us[v.c]}`, v.c === col(p, p.a) ? 'b to' : 'b tg', 'end');
      return h;
    },
    lee: (v, p) => `$\\text{punto después de la columna ${p.us[v.c]}}$`,
    aviso: (v, p) => (v.c < col(p, p.a) ? `El punto quedó en ${p.us[v.c]}: baja escalones hasta la columna ${p.a}.` : `El punto quedó en ${p.us[v.c]}: sube escalones hasta la columna ${p.a}.`),
    bien: (v, p) => `Con el punto en ${p.a} se lee ${fmt(valor(p, v.c))} ${p.a}.`,
  });

  const una = p => p.uno || 'bolsa', varias = (n, p) => `${n} ${una(p)}${n === 1 ? '' : 's'}`;
  figura('md-balanza-bolsas', {
    ini: () => ({ n: 0 }), alto: () => 250, ms: 1400, pie: 'Mueve la perilla: cada paso pone uno más en el plato.',
    manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: `${una(p)}s en el plato` }],
    ok: (v, p) => v.n * p.bolsa === p.total, sol: p => ({ n: p.total / p.bolsa }),
    texto: p => `$${tx(p.total)} \\div ${tx(p.bolsa)} = ${p.total / p.bolsa}$ ${una(p)}s`,
    dib(v, K, p, f) {
      const junto = v.n * p.bolsa, g = f >= 1 ? (junto === p.total ? 0 : junto < p.total ? 14 : -14) : 0, yl = 120 + g, yr = 120 - g;
      let h = K.p([[150, 168], [190, 168], [170, 120]], 'fa') + K.l(40, yl, 306, yr, 'la gr');
      h += K.r(38, yl - 52, 76, 48, 'fg', 8) + K.t(76, yl - 22, p.et, 'b') + K.t(76, 22, p.que, 's tm') + K.t(264, 22, `cada ${una(p)}: ${p.cada}`, 's ta');
      for (let i = 0; i < v.n; i++) h += K.r(216 + (i % 4) * 24, yr - 24 - Math.floor(i / 4) * 22, 21, 19, 'fa', 5);
      if (f >= 1) h += K.t(170, 188, `${varias(v.n, p)}: ${fmt(junto)} g`, junto === p.total ? 'to' : 'tg');
      return h;
    },
    lee: (v, p) => `$${v.n}$ ${una(p)}${v.n === 1 ? '' : 's'}`,
    aviso: (v, p) => (v.n * p.bolsa > p.total ? 'Pusiste más masa de la que hay al otro lado: la balanza bajó.' : 'Todavía no alcanzas la masa del otro lado: faltan.'),
    bien: (v, p) => `${v.n} × ${p.cada} pesan lo mismo que ${p.et}.`,
  });

  const total = p => p.partes.reduce((a, x) => a + x[2], 0);
  figura('md-jarra-mezcla', {
    ini: () => ({ v: 0 }), alto: () => 250, ms: 1700, pie: 'Mueve la perilla: la jarra se llena.',
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, et: 'mililitros en la jarra' }],
    ok: (v, p) => v.v === total(p), sol: p => ({ v: total(p) }),
    texto: p => `$${p.partes.map(x => tx(x[2])).join(' + ')} = ${tx(total(p))}$ mL`,
    dib(v, K, p, f) {
      const Y = q => 180 - q / p.max * 150, tono = ['fa', 'fg', 'ff'];
      let h = p.partes.map(([n, et], i) => K.r(12, 28 + i * 52, 108, 42, tono[i], 8) + K.t(66, 45 + i * 52, n, 's') + K.t(66, 63 + i * 52, et, '')).join('');
      h += K.r(190, Y(v.v), 62, 180 - Y(v.v), 'fa', 2) + K.r(188, 28, 66, 154, 'fn', 6);
      for (let q = 0; q <= p.max; q += 250) h += K.l(188, Y(q), q % 500 ? 196 : 204, Y(q), 'lm') + (q && !(q % 500) ? K.t(182, Y(q) + 4, fmt(q), 's tm', 'end') : '');
      h += K.t(182, 196, 'mL', 's tm', 'end');
      if (f > 0) {   // cada parte se vierte en una columna al lado
        let a = 0;
        p.partes.forEach((x, i) => { const k = Math.max(0, Math.min(1, f * p.partes.length - i)); if (k > 0) h += K.r(264, Y(a + x[2] * k), 22, Y(a) - Y(a + x[2] * k), tono[i], 1); a += x[2]; });
        if (f >= 1) h += K.l(186, Y(total(p)), 290, Y(total(p)), v.v === total(p) ? 'lo gr' : 'lg d gr') + K.t(294, Y(total(p)) + 4, fmt(total(p)), v.v === total(p) ? 's to' : 's tg', 'start');
      }
      return h;
    },
    lee: v => `$${tx(v.v)}$ mL`,
    aviso: (v, p) => (v.v > total(p) ? 'La jarra quedó con más de lo que se echó: revisa la conversión a mL.' : 'Todavía falta líquido: pasa todo a mililitros antes de sumar.'),
    bien: (v, p) => `En la jarra quedan ${fmt(total(p))} mL.`,
  });

  toca('md-pasa-de', {
    casos: p => p.casos, si: c => c.si, cara: c => c.t, arriba: p => `la marca: ${p.marca}`, mira: (i, p) => p.casos[i].no, y0: 62, paso: 54,
  });

  lanza('md-lanza-cinta', 140, (K, k, lee, bien) => {
    const x = 40 + 200 * k;
    let h = K.r(8, 62, 34, 34, 'fg', 8) + K.c(25, 79, 6, 'fk') + K.r(40, 72, x - 40, 14, 'fa', 2);
    for (let q = 54; q < x; q += 14) h += K.l(q, 72, q, 79, 'lm');
    h += K.l(240, 40, 240, 102, bien ? 'lo gr' : 'lg d gr') + K.t(240, 30, 'aquí', 's tm');
    return h + (lee ? K.t(Math.max(60, Math.min(284, x)), 126, lee, bien ? 'b to' : 'b tg') : '');
  }, ['La cinta se pasó de la marca: revisa por cuánto se multiplica.', 'La cinta se quedó corta: la unidad pequeña cabe más veces.'], 'Estira hasta tu número y suelta: la cinta sale.');

  // ============================================================================================ lección 2 · área y volumen
  const lx = a => 40 + a * 24, ly = h => 206 - h * 24;
  // El rectángulo que cumple: acostado (más largo que ancho), con esa área y ese borde.
  const lote = p => { for (let h = 1; h <= 8; h++) { const a = p.area / h; if (Number.isInteger(a) && a > h && a <= 10 && 2 * (a + h) === p.borde) return { a, h }; } return { a: 1, h: 1 }; };
  figura('md-lote', {
    ini: () => ({ a: 1, h: 1 }), alto: () => 244, ms: 1300, pie: 'Arrastra la esquina del rectángulo.',
    manijas: () => [{ k: ['a', 'h'], min: [1, 1], max: [10, 8], paso: [1, 1], r: 10, en: v => [lx(v.a), ly(v.h)], de: (x, y) => [(x - 40) / 24, (206 - y) / 24] }],
    ok: (v, p) => v.a * v.h === p.area && 2 * (v.a + v.h) === p.borde && v.a > v.h,
    sol: lote, texto: p => `${lote(p).a} m de largo y ${lote(p).h} m de ancho`,
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i <= 10; i++) h += K.l(lx(i), ly(8), lx(i), ly(0), 'ls');
      for (let j = 0; j <= 8; j++) h += K.l(lx(0), ly(j), lx(10), ly(j), 'ls');
      h += K.r(lx(0), ly(v.h), v.a * 24, v.h * 24, 'fa', 2) + K.t(lx(v.a / 2), 222, `${v.a} m`, 's ta') + K.t(34, ly(v.h / 2) + 4, `${v.h} m`, 's ta', 'end');
      if (f > 0) {
        const n = Math.floor(f * v.a * v.h);
        for (let i = 0; i < n; i++) h += K.c(lx(i % v.a) + 12, ly(Math.floor(i / v.a)) - 12, 3.5, 'fA');
        if (f >= 1) h += K.t(170, 240, `área ${v.a * v.h} m² · borde ${2 * (v.a + v.h)} m`, v.a * v.h === p.area && 2 * (v.a + v.h) === p.borde && v.a > v.h ? 's to' : 's tg');
      }
      return h;
    },
    lee: v => `$\\text{${v.a} m de largo y ${v.h} m de ancho}$`,
    aviso(v, p) {
      const A = v.a * v.h === p.area, B = 2 * (v.a + v.h) === p.borde;
      if (A && B) return 'Área y borde sirven, pero quedó parado: el largo va acostado.';
      if (A) return 'Adentro caben las losas pedidas, pero el borde no mide lo que se pidió.';
      if (B) return 'El borde está bien, pero adentro no caben las losas que se pidieron.';
      return 'Ni las losas de adentro ni el borde cumplen: revisa las dos cuentas.';
    },
    bien: v => `${v.a} · ${v.h} = ${v.a * v.h} m² y el borde mide ${2 * (v.a + v.h)} m.`,
  });

  figura('md-pinta-dm', {
    ini: () => ({ d: 0 }), alto: () => 248, ms: 1200, pie: 'Mueve la perilla: las baldosas se pintan.',
    manijas: () => [{ k: 'd', min: 0, max: 100, paso: 5, et: 'baldosas de 1 dm² pintadas' }],
    ok: (v, p) => v.d === p.k, sol: p => ({ d: p.k }), texto: p => `$${p.m2} \\cdot 100 = ${p.k}$ dm²`,
    dib(v, K, p, f) {
      let h = K.r(95, 24, 150, 150, 'fc', 2);
      for (let r = 0; r < 10; r++) { const n = Math.max(0, Math.min(10, v.d - r * 10)); if (n) h += K.r(95, 24 + r * 15, n * 15, 15, 'fa', 1); }
      for (let i = 1; i < 10; i++) h += K.l(95 + i * 15, 24, 95 + i * 15, 174, 'ls') + K.l(95, 24 + i * 15, 245, 24 + i * 15, 'ls');
      h += K.t(170, 16, '1 m', 's ta') + K.t(88, 103, '1 m', 's ta', 'end') + K.t(8, 20, `pide ${p.m2} m²`, 's', 'start');
      if (f > 0) {
        const filas = Math.floor(f * v.d / 10);
        for (let r = 1; r <= filas; r++) h += K.t(252, 24 + r * 15 - 3, r * 10, 's tm', 'start');
        if (f >= 1) h += K.t(170, 192, `${v.d} dm² = ${fmt(v.d / 100)} m²`, v.d === p.k ? 'to' : 'tg');
      }
      return h;
    },
    lee: v => `$${v.d}$ dm² pintados`,
    aviso: (v, p) => (v.d > p.k ? 'Pintaste más piso del pedido: un metro cuadrado tiene 100 baldosas.' : 'Falta pintar: un metro cuadrado tiene 100 baldosas, no 10.'),
    bien: (v, p) => `${p.m2} m² son ${p.k} de las 100 baldosas.`,
  });

  const HA = 10000, hx = (l, p) => 34 + l * 270 / p.max, ph = p => p.ancho * 270 / p.max;
  figura('md-hectarea', {
    ini: () => ({ l: 0 }), alto: p => Math.max(220, Math.ceil(44 + 100 * 270 / p.max) + 42), ms: 1500, pie: 'Arrastra el borde derecho del lote.',
    manijas: p => [{ k: 'l', min: 0, max: p.max, paso: p.paso, r: 10, en: v => [hx(v.l, p), 44 + ph(p) / 2], de: x => (x - 34) * p.max / 270 }],
    ok: (v, p) => v.l * p.ancho === HA, sol: p => ({ l: HA / p.ancho }),
    texto: p => `$10\\,000 \\div ${p.ancho} = ${HA / p.ancho}$ m de largo`,
    dib(v, K, p, f) {
      const alto = Math.max(220, Math.ceil(44 + 100 * 270 / p.max) + 42), y = 44 + ph(p);
      let h = K.l(34, 44, 304, 44, 'ls') + K.l(34, y, 304, y, 'ls') + K.r(34, 44, v.l * 270 / p.max, ph(p), 'fa', 2) + K.l(34, 44, 34, y, 'la gr');
      h += K.t(30, 44 + ph(p) / 2 + 4, `${p.ancho} m`, 's ta', 'end') + K.t(170, 20, `el ancho es fijo: ${p.ancho} m`, 's tm');
      if (f > 0) {
        h += K.f(f, K.r(34, 44, 100 * 270 / p.max, 100 * 270 / p.max, 'fn d', 2) + K.t(40, 38, 'una hectárea', 's tg', 'start'));
        if (f >= 1) h += K.t(170, alto - 10, `${v.l} m × ${p.ancho} m = ${fmt(v.l * p.ancho)} m²`, v.l * p.ancho === HA ? 'to' : 'tg');
      }
      return h;
    },
    lee: v => `$${v.l}$ m de largo`,
    aviso: (v, p) => (v.l === 100 ? 'Con 100 m de largo solo sale una hectárea si el ancho también es 100 m.' : v.l * p.ancho > HA ? 'El lote se pasó de una hectárea: multiplica largo por ancho.' : 'Al lote le falta terreno para ser una hectárea completa.'),
    bien: v => `El lote mide ${v.l} m de largo y ocupa una hectárea.`,
  });

  rotula('md-escalera-saltos', {
    slots: () => [0, 1].flatMap(r => [{ x: 103, y: 36 + r * 86, w: 76, h: 40 }, { x: 237, y: 36 + r * 86, w: 76, h: 40 }]), alto: () => 160,
    fondo: (K, p) => p.filas.map((us, r) => { const y = 36 + r * 86; return us.map((u, i) => K.r(10 + i * 134, y - 20, 52, 40, r ? 'fg' : 'fa', 8) + K.t(36 + i * 134, y + 6, u, 'b')).join('') + [103, 237].map(x => K.ar(x - 34, y + 30, x + 34, y + 30, 'lm')).join(''); }).join(''),
  });

  // El tanque: base fija en decímetros y el agua que sube.
  const TU = p => Math.min(13, 220 / ((p.a + p.b) * 0.866));
  figura('md-tanque-litros', {
    ini: () => ({ h: 0 }), alto: () => 262, ms: 1500, pie: 'Mueve la perilla: el agua sube.',
    manijas: p => [{ k: 'h', min: 0, max: p.max, paso: 1, et: 'altura del agua (dm)' }],
    ok: (v, p) => v.h * p.a * p.b === p.litros, sol: p => ({ h: p.litros / (p.a * p.b) }),
    texto: p => `$${p.litros} \\div (${p.a} \\cdot ${p.b}) = ${p.litros / (p.a * p.b)}$ dm`,
    dib(v, K, p, f) {
      const u = TU(p), o = [170 - (p.a - p.b) * u * 0.433, 196], I = (x, y, z) => K.iso(o, u, x, y, z);
      const linea = (a, b) => K.l(a[0], a[1], b[0], b[1], 'lm');
      let h = v.h ? K.caja(o, u, p.a, p.b, v.h, 'fa', false) : K.p([I(0, 0, 0), I(p.a, 0, 0), I(p.a, p.b, 0), I(0, p.b, 0)], 'fc');
      for (const [x, y] of [[0, 0], [p.a, 0], [0, p.b], [p.a, p.b]]) h += linea(I(x, y, 0), I(x, y, p.max));
      h += K.pl([I(0, 0, p.max), I(p.a, 0, p.max), I(p.a, p.b, p.max), I(0, p.b, p.max), I(0, 0, p.max)], 'lm');
      for (let z = 1; z < p.max; z++) h += linea(I(0, p.b, z), [I(0, p.b, z)[0] + 6, I(0, p.b, z)[1] + 2]);
      const A = I(p.a / 2, 0, 0), B = I(0, p.b / 2, 0);
      h += K.t(A[0] + 16, A[1] + 14, `${p.a} dm`, 's ta', 'start') + K.t(B[0] - 16, B[1] + 14, `${p.b} dm`, 's ta', 'end') + K.t(8, 20, `meta: ${p.litros} L`, 's', 'start');
      if (f > 0) {
        const capas = Math.floor(f * v.h);
        for (let z = 1; z <= capas; z++) h += K.pl([I(0, p.b, z), I(0, 0, z), I(p.a, 0, z)], 'lg');
        if (f >= 1) h += K.t(332, 22, `${v.h * p.a * p.b} L`, v.h * p.a * p.b === p.litros ? 'b to' : 'b tg', 'end');
      }
      return h;
    },
    lee: v => `$${v.h}$ dm de agua`,
    aviso: (v, p) => (v.h * p.a * p.b > p.litros ? 'Entró más agua de la pedida: cada capa vale largo por ancho.' : 'Falta agua: cuenta cuántos litros pone cada capa de un decímetro.'),
    bien: (v, p) => `${p.a} · ${p.b} · ${v.h} = ${p.litros} dm³, que son ${p.litros} L.`,
  });

  const cubica = c => c[0] * c[1] * c[2];
  toca('md-envases-litro', {
    casos: p => p.casos, si: (c, p) => cubica(c) === p.meta, cara: c => `${c[0]} × ${c[1]} × ${c[2]} cm`, arriba: p => `¿cuáles guardan ${p.pide}?`, y0: 58, paso: 54,
    mira: (i, p) => `Ese guarda ${fmt(cubica(p.casos[i]))} cm³: ${cubica(p.casos[i]) > p.meta ? 'más' : 'menos'} de lo pedido.`,
  });

  rotula('md-litros-cubos', {
    slots: p => p.cuerpos.map((_, i) => ({ x: 276, y: 30 + i * 50, w: 92, h: 40 })), alto: p => p.cuerpos.length * 50 + 10,
    fondo: (K, p) => p.cuerpos.map(([c, lado], i) => { const y = 30 + i * 50; return K.caja([32, y + lado * 0.9], lado, 1, 1, 1, i % 2 ? 'fg' : 'fa', false) + K.t(62, y + 5, c, '', 'start') + K.l(180, y, 222, y, 'lm d'); }).join(''),
  });

  lanza('md-lanza-agua', 160, (K, k, lee, bien) => {
    const y = 144 - 92 * k;
    let h = K.r(60, 6, 76, 10, 'fg', 4) + K.r(124, 14, 12, 10, 'fg', 2) + (k > 0 ? K.r(110, y, 100, 144 - y, 'fa', 2) : '');
    h += K.l(110, 20, 110, 144, 'gr') + K.l(110, 144, 210, 144, 'gr') + K.l(210, 144, 210, 20, 'gr');
    h += K.l(104, 52, 216, 52, bien ? 'lo gr' : 'lg d gr') + K.t(222, 56, 'hasta aquí', 's tm', 'start');
    return h + (lee ? K.t(276, 112, lee, bien ? 'b to' : 'b tg') : '');
  }, ['El agua se pasó de la raya: revisa la cuenta antes de soltar.', 'El agua no llegó a la raya: revisa cuántos caben.'], 'Estira hasta tu cantidad y suelta: sale el agua.');

  // ========================================================================================= lección 3 · tiempo y velocidad
  figura('md-bloques-hora', {
    ini: () => ({ h: 0, m: 0 }), alto: () => 232, ms: 1300, pie: 'Mueve las dos perillas.',
    manijas: () => [{ k: 'h', min: 0, max: 5, paso: 1, et: 'horas completas' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos que sobran' }],
    ok: (v, p) => v.h * 60 + v.m === p.total, sol: p => ({ h: Math.floor(p.total / 60), m: p.total % 60 }),
    texto: p => `$${p.total} = ${Math.floor(p.total / 60)} \\cdot 60 + ${p.total % 60}$ minutos`,
    dib(v, K, p, f) {
      let h = K.t(170, 18, `hay que armar ${p.total} minutos`, 'ta');
      const n = Math.floor(f * v.h);   // al comprobar, cada bloque se cuenta
      for (let i = 0; i < 5; i++) h += i < v.h ? K.r(20 + i * 60, 30, 56, 36, 'fa', 6) + K.t(48 + i * 60, 54, i < n ? '60 ✓' : '60', 'b') : K.r(20 + i * 60, 30, 56, 36, 'fn d', 6);
      h += K.r(20, 76, 56, 26, 'fn d', 6) + (v.m ? K.r(20, 76, v.m * 56 / 60, 26, 'fg', 6) : '') + K.t(84, 94, `${v.m} min sueltos`, 's', 'start');
      if (f >= 1) h += K.t(170, 124, `${v.h} · 60 + ${v.m} = ${v.h * 60 + v.m} min`, v.h * 60 + v.m === p.total ? 'to' : 'tg');
      return h;
    },
    lee: v => `$${v.h}$ h $${v.m}$ min`,
    aviso: (v, p) => (v.h * 100 + v.m === p.total ? 'Cada hora vale 60 minutos, no 100.' : v.h * 60 + v.m > p.total ? 'Armaste más minutos de los que hay: quita un poco.' : 'Faltan minutos: cada bloque grande vale 60.'),
    bien: (v, p) => `${p.total} minutos son ${v.h} h ${v.m} min.`,
  });

  const DX = (m, r) => [170 + r * Math.sin(m * Math.PI / 30), 112 - r * Math.cos(m * Math.PI / 30)];
  const minDe = (x, y) => ((Math.atan2(x - 170, 112 - y) * 30 / Math.PI) + 60) % 60;
  figura('md-dial-hora', {
    ini: () => ({ m: 0 }), alto: () => 224, ms: 1300, pie: 'Arrastra el punto alrededor del reloj.',
    manijas: () => [{ k: 'm', min: 0, max: 58, paso: 2, r: 10, en: v => DX(v.m, 78), de: (x, y) => { const m = minDe(x, y); return m > 59 ? 0 : m; } }],
    ok: (v, p) => v.m === p.m, sol: p => ({ m: p.m }), texto: p => `$${p.h} \\cdot 60 = ${p.m}$ minutos`,
    dib(v, K, p, f) {
      let h = K.c(170, 112, 78, 'fc') + K.sec(170, 112, 78, 90 - v.m * 6, 90, 'fa');
      for (let m = 0; m < 60; m += 5) { const a = DX(m, 71), b = DX(m, 78); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      for (const m of [0, 15, 30, 45]) { const [x, y] = DX(m, 96); h += K.t(x, y + 4, m, 's tm'); }
      h += K.t(8, 24, `pide ${p.h} h`, 'ta', 'start') + K.l(170, 112, ...DX(v.m, 62), 'la gr') + K.c(170, 112, 4, 'fk');
      if (f > 0) {
        const n = Math.floor(f * v.m / 6);
        for (let i = 1; i <= n; i++) { const a = DX(i * 6, 40), b = DX(i * 6, 78); h += K.l(a[0], a[1], b[0], b[1], 'lg'); }
        if (f >= 1) h += K.t(334, 198, `${v.m} min`, v.m === p.m ? 'b to' : 'b tg', 'end') + K.t(334, 216, 'pintados', 's tm', 'end');
      }
      return h;
    },
    lee: v => `$${v.m}$ minutos`,
    aviso: (v, p) => (v.m === R(Number(p.h) * 100) ? 'Los decimales de una hora no son minutos: la hora se parte en 60.' : v.m > p.m ? 'Pintaste más de lo pedido: toma esa parte de 60 minutos.' : 'Falta pintar: toma esa parte de los 60 minutos.'),
    bien: (v, p) => `${p.h} de una hora son ${p.m} minutos.`,
  });

  const llega = p => p.sale + p.dura[0] * 60 + p.dura[1];
  const TX = (t, p) => 26 + (t - p.desde) / (p.hasta - p.desde) * 288;
  figura('md-linea-llegada', {
    ini: p => ({ t: p.sale }), alto: () => 190, ms: 1700, pie: 'Arrastra la bandera por la línea del día.',
    manijas: p => [{ k: 't', min: p.desde, max: p.hasta, paso: 5, r: 10, rot: v => hm(R(v.t)), en: v => [TX(v.t, p), 148], de: x => p.desde + (x - 26) / 288 * (p.hasta - p.desde) }],
    ok: (v, p) => v.t === llega(p), sol: p => ({ t: llega(p) }), texto: p => `llega a las ${hm(llega(p))}`,
    dib(v, K, p, f) {
      let h = K.l(18, 100, 322, 100, 'gr');
      for (let t = p.desde; t <= p.hasta; t += 15) h += K.l(TX(t, p), t % 60 ? 97 : 93, TX(t, p), t % 60 ? 103 : 107, 'lm') + (t % 60 ? '' : K.t(TX(t, p), 123, hm(t), 's tm'));
      const sx = TX(p.sale, p);
      h += K.l(sx, 58, sx, 100, 'la d') + K.t(Math.max(44, Math.min(296, sx)), 52, `sale ${hm(p.sale)}`, 's ta') + K.t(170, 22, `el viaje dura ${p.dura[0]} h ${p.dura[1]} min`, '');
      h += K.l(TX(v.t, p), 100, TX(v.t, p), 132, 'lg');
      if (f > 0) {   // el viaje salta hora por hora y al final los minutos
        const pasos = [...Array(p.dura[0]).fill(60), p.dura[1]];
        let a = p.sale;
        pasos.forEach((d, i) => { const k = Math.max(0, Math.min(1, f * pasos.length - i)); if (k > 0 && d) { const x1 = TX(a, p), x2 = TX(a + d * k, p); h += `<path class="xl la" d="M${K.n(x1)} 98 Q${K.n((x1 + x2) / 2)} 62 ${K.n(x2)} 98"/>` + (k >= 1 ? K.t((x1 + x2) / 2, 74, d === 60 ? '+1 h' : `+${d}`, 's ta') : ''); } a += d; });
        if (f >= 1) h += K.l(TX(llega(p), p), 82, TX(llega(p), p), 108, v.t === llega(p) ? 'lo gr' : 'lg gr') + K.t(170, 184, `llega a las ${hm(llega(p))}`, v.t === llega(p) ? 's to' : 's tg');
      }
      return h;
    },
    lee: v => `$\\text{bandera en las ${hm(v.t)}}$`,
    aviso: (v, p) => (v.t === p.sale + p.dura[0] * 60 ? 'Pusiste las horas, pero faltan los minutos del viaje.' : v.t > llega(p) ? 'La bandera se pasó: recuerda que cada 60 minutos hacen una hora.' : 'Todavía no llega: suma primero las horas y después los minutos.'),
    bien: (v, p) => `Sale ${hm(p.sale)} y llega ${hm(llega(p))}.`,
  });

  // Reloj de manecillas: la hora avanza un poco con los minutos, como en uno de verdad.
  const inicio = p => { const t = ((p.fin[0] * 60 + p.fin[1] - p.dura[0] * 60 - p.dura[1]) % 720 + 720) % 720; return { h: Math.floor(t / 60) || 12, m: t % 60 }; };
  const AH = v => (v.h % 12) * 5 + v.m / 12;   // posición de la manecilla corta, en «minutos» del círculo
  figura('md-reloj-antes', {
    ini: () => ({ h: 12, m: 0 }), alto: () => 244, ms: 1700, pie: 'Arrastra las dos manecillas. Espacio cambia de una a otra.',
    manijas: () => [{ k: 'm', min: 0, max: 55, paso: 5, r: 10, en: v => DX(v.m, 74), de: (x, y) => { const m = minDe(x, y); return m > 57.5 ? 0 : m; } },
      { k: 'h', min: 1, max: 12, paso: 1, r: 10, en: v => DX(AH(v), 40), de: (x, y, v) => ((R((minDe(x, y) - v.m / 12) / 5) % 12) + 12) % 12 || 12 }],
    ok: (v, p) => v.h === inicio(p).h && v.m === inicio(p).m, sol: p => inicio(p),
    texto: p => `empezó a las ${inicio(p).h}:${dos(inicio(p).m)}`,
    dib(v, K, p, f) {
      let h = K.c(170, 112, 90, 'fc');
      for (let n = 1; n <= 12; n++) { const [x, y] = DX(n * 5, 101); h += K.t(x, y + 4, n, 's'); }
      for (let m = 0; m < 60; m += 5) { const a = DX(m, 84), b = DX(m, 90); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      h += K.l(170, 112, ...DX(v.m, 74), 'la gr') + K.l(170, 112, ...DX(AH(v), 40), 'lg gr') + K.c(170, 112, 5, 'fk');
      h += K.t(6, 18, `terminó ${p.fin[0]}:${dos(p.fin[1])}`, 's ta', 'start') + K.t(334, 18, `duró ${p.dura[0]} h ${p.dura[1]}`, 's ta', 'end');
      if (f > 0) {   // el reloj avanza lo que duró, desde donde se dejó
        const t = (v.h % 12) * 60 + v.m + f * (p.dura[0] * 60 + p.dura[1]), bien = v.h === inicio(p).h && v.m === inicio(p).m;
        h += K.l(170, 112, ...DX(t % 60, 62), 'lf d') + K.l(170, 112, ...DX((t % 720) / 12, 30), 'lf d');
        if (f >= 1) { const z = R(t) % 720; h += K.t(170, 238, `${v.h}:${dos(v.m)} más ${p.dura[0]} h ${p.dura[1]} min da ${Math.floor(z / 60) || 12}:${dos(z % 60)}`, bien ? 's to' : 's tg'); }
      }
      return h;
    },
    lee: v => `$\\text{marca las ${v.h}:${dos(v.m)}}$`,
    aviso(v, p) {
      const s = inicio(p), suma = (p.fin[0] * 60 + p.fin[1] + p.dura[0] * 60 + p.dura[1]) % 720;
      if ((v.h % 12) * 60 + v.m === suma) return 'Sumaste el tiempo: desde la hora final hay que retroceder.';
      return v.m !== s.m ? 'Revisa los minutos: si no alcanzan, cambia una hora por 60 minutos.' : 'Los minutos van bien; revisa la hora, incluida la que cambiaste.';
    },
    bien: v => `Empezó a las ${v.h}:${dos(v.m)}.`,
  });

  figura('md-rapidez-hora', {
    ini: () => ({ v: 0 }), alto: () => 224, ms: 1800, pie: 'Mueve la perilla: la aguja marca la rapidez.',
    manijas: p => [{ k: 'v', min: 0, max: p.max, paso: 1, et: 'kilómetros en cada hora' }],
    ok: (v, p) => v.v * p.t === p.d, sol: p => ({ v: p.d / p.t }), texto: p => `$${p.d} \\div ${p.t} = ${p.d / p.t}$ km/h`,
    dib(v, K, p, f) {
      const g = 180 - v.v / p.max * 180;
      let h = K.t(170, 18, `debe hacer ${p.d} km en ${p.t} horas`, 'ta') + K.arc(170, 108, 70, 0, 180, 'gr');
      for (let i = 0; i <= 6; i++) { const a = K.at(170, 108, 62, i * 30), b = K.at(170, 108, 70, i * 30); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
      h += K.l(170, 108, ...K.at(170, 108, 56, g), 'la gr') + K.c(170, 108, 5, 'fk') + K.t(88, 112, '0', 's tm', 'end') + K.t(252, 112, p.max, 's tm', 'start') + K.t(170, 130, `${v.v} km/h`, 'b');
      if (f > 0) {   // cada hora avanza el mismo tramo
        const X = km => Math.min(330, 20 + km / p.d * 250);
        h += K.l(20, 158, 330, 158, 'lm');
        for (let i = 0; i < p.t; i++) { const k = Math.max(0, Math.min(1, f * p.t - i)); if (k > 0) h += K.r(X(i * v.v), 152, X((i + k) * v.v) - X(i * v.v), 12, i % 2 ? 'fg' : 'fa', 2); }
        h += K.l(270, 146, 270, 170, v.v * p.t === p.d && f >= 1 ? 'lo gr' : 'lg gr') + K.t(276, 146, 'meta', 's tm', 'start');
      }
      return h;
    },
    lee: v => `$${v.v}$ km/h`,
    aviso: (v, p) => (v.v === p.d ? 'Ese es todo el camino: hay que repartirlo entre las horas.' : v.v * p.t > p.d ? 'Va muy rápido: en esas horas pasaría de la meta.' : 'Va muy lento: en esas horas no alcanza a llegar.'),
    bien: (v, p) => `${p.t} tramos de ${v.v} km completan los ${p.d} km.`,
  });

  toca('md-mas-rapido', {
    casos: p => p.casos, si: (c, p) => c.v > p.limite, cara: c => c.t, arriba: p => `más rápido que ${p.limite} km/h`, mira: (i, p) => p.casos[i].no, y0: 62, paso: 54,
  });

  rotula('md-puente-vel', {
    slots: () => [62, 118, 174].map(y => ({ x: 202, y, w: 80, h: 40 })), alto: () => 200,
    fondo: (K, p) => K.t(170, 20, 'la misma rapidez, en otras unidades', 's tm') + [[`${p.v} km =`, 'm'], ['1 h =', 's'], [`${p.v} km/h =`, 'm/s']].map(([a, b], i) => K.t(152, 67 + i * 56, a, '', 'end') + K.t(250, 67 + i * 56, b, 'ta', 'start')).join('')
      + K.pl([[296, 62], [310, 62], [310, 118], [296, 118]], 'lm d') + K.pl([[310, 90], [322, 90], [322, 174], [296, 174]], 'lm d'),
  });

  lanza('md-lanza-carro', 140, (K, k, lee, bien) => {
    const x = 42 + 198 * k;
    let h = K.l(6, 98, 334, 98, 'gr') + K.r(x - 36, 72, 36, 17, 'fa', 6) + K.r(x - 28, 62, 18, 11, 'fa', 4) + K.c(x - 28, 91, 6, 'fk') + K.c(x - 8, 91, 6, 'fk');
    h += K.l(240, 40, 240, 98, bien ? 'lo gr' : 'lg d gr') + K.t(240, 30, 'meta', 's tm');
    return h + (lee ? K.t(Math.max(60, Math.min(278, x)), 126, lee, bien ? 'b to' : 'b tg') : '');
  }, ['El carro se pasó de la meta: revisa la cuenta.', 'El carro no alcanzó la meta: revisa la cuenta.'], 'Estira hasta tu respuesta y suelta: el carro arranca.');
}
;
//#archivo js/explora-alg-0a.js
// Álgebra · alg-0a «¿Qué es un conjunto? Notación y pertenencia»: explicación interactiva que reemplaza el video
// (spec 2026-11-23-explora-leccion-interactiva; motor en js/explora.js, escena «conjunto»). Mismo formato que pu-cm-1:
// cada capítulo abre con una explicación que corre sola (`muestra`), sigue «tu turno» y el problema va al final.
// Los ejemplos (bandera, semáforo, vocales, dado, pares, COLOMBIA, TOMATE, heladería) no salen en los ejercicios.
EXPLORA['alg-0a'] = {
  caps: ['¿Qué es un conjunto?', 'Pertenecer', 'Dos formas de escribirlo', 'Sin repetidos ni orden', 'Ahora sí, un problema'],
  pasos: [
    // ---- ¿Qué es un conjunto? ----
    { cap: 0, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'B', items: ['verde', 'amarillo', 'negro', 'azul', 'blanco', 'rojo'] },
      texto: 'Empecemos por la idea más básica de las matemáticas: **qué es un conjunto**.',
      momentos: [
        { dice: 'Un conjunto es una colección de objetos. A cada objeto que está en él se le llama **elemento**.' },
        { pon: ['amarillo', 'azul', 'rojo'], cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: 'B: los colores de la bandera de Colombia. Entran el amarillo, el azul y el rojo.' },
        { marca: 'verde', cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: '¿Y el verde? No está en la bandera, así que se queda afuera. Nadie lo discute.' },
        { cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: 'Eso es estar **bien definido**: ante cualquier objeto se sabe, sin discutir, si entra o no.' },
        { cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: '«Los colores más bonitos» no sería un conjunto: cada persona elegiría distinto.' },
      ],
      idea: 'Un conjunto es una colección **bien definida** de objetos; cada objeto es un **elemento**.' },
    { cap: 0, tipo: 'conjunto', nombre: 'S', items: ['azul', 'rojo', 'negro', 'verde', 'blanco', 'amarillo'], meta: ['rojo', 'amarillo', 'verde'],
      texto: '**Tu turno.** Arma S, el conjunto de las luces de un semáforo: arrastra adentro cada color que le corresponde.',
      idea: 'Una regla clara decide qué entra: $S = \\{\\text{rojo}, \\text{amarillo}, \\text{verde}\\}$.' },

    // ---- Pertenecer ----
    { cap: 1, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'V', items: ['m', 'a', 'e', 's', 'i', 'o', 'u', 'r'] },
      texto: 'Segunda idea: **pertenecer**. Para decir si algo está o no en un conjunto hay un símbolo.',
      momentos: [
        { pon: ['a', 'e', 'i', 'o', 'u'], cuenta: '$V = \\{a, e, i, o, u\\}$', dice: 'V es el conjunto de las vocales. Sus cinco elementos entran uno por uno.' },
        { marca: 'e', cuenta: '$e \\in V$', dice: 'La e está adentro. Se escribe e ∈ V y se lee «e pertenece a V».' },
        { marca: 'm', cuenta: '$m \\notin V$', dice: 'La m se queda afuera: m ∉ V, «m no pertenece a V». Es el mismo símbolo, tachado.' },
        { cuenta: '$e \\in V, \\quad m \\notin V$', dice: 'Costumbre: los conjuntos se nombran con mayúscula y sus elementos, casi siempre, con minúscula.' },
      ],
      idea: '$\\in$ se lee «pertenece a» y $\\notin$, «no pertenece a». Los conjuntos se nombran con mayúscula.' },
    { cap: 1, tipo: 'conjunto', nombre: 'D', items: ['1', '2', '3', '4', '5', '6'], meta: ['5', '6'],
      texto: '**Tu turno.** D es el conjunto de las caras de un dado mayores que 4. Arrastra adentro solo las que pertenecen.',
      idea: '$5 \\in D$ y $6 \\in D$, pero $4 \\notin D$.' },

    // ---- Dos formas de escribirlo ----
    { cap: 2, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'P', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
      texto: 'Tercera idea: un conjunto se puede escribir **de dos formas**.',
      momentos: [
        { dice: 'La primera forma es la más directa: nombrar todos sus elementos, uno por uno.' },
        { pon: ['2', '4', '6', '8'], cuenta: '$P = \\{2, 4, 6, 8\\}$', dice: 'Por **extensión**: los elementos entre llaves y separados por comas.' },
        { cuenta: '$P = \\{x : x \\text{ es par},\\ 0 < x < 10\\}$', dice: 'Por **comprensión**: se escribe la regla que cumplen. Los dos puntos se leen «tal que».' },
        { marca: '6', cuenta: '$6 \\in P$', dice: 'Se lee: «los x tales que x es par y está entre 0 y 10». El 6 cumple: está adentro.' },
        { marca: '7', cuenta: '$7 \\notin P$', dice: 'El 7 no es par: no cumple la regla, así que se queda afuera.' },
        { cuenta: '$\\{x : x \\text{ es par}\\}$', dice: 'Si quitamos el tope de 10 es otro conjunto, con infinitos pares: solo se puede escribir por comprensión.' },
      ],
      idea: 'Por **extensión** se nombran los elementos; por **comprensión** se da la regla. «:» se lee «tal que».' },
    { cap: 2, tipo: 'conjunto', nombre: 'T', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], meta: ['3', '6', '9'],
      texto: '**Tu turno.** Escribe por extensión $T = \\{x : x \\text{ es múltiplo de } 3,\\ 0 < x < 10\\}$ arrastrando adentro sus elementos.',
      idea: 'Por extensión, $T = \\{3, 6, 9\\}$.' },

    // ---- Sin repetidos ni orden ----
    { cap: 3, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'K', items: ['c', 'o', 'l', 'o', 'm', 'b', 'i', 'a'] },
      texto: 'Cuarta idea: en un conjunto **nada se repite** y **el orden no importa**.',
      momentos: [
        { dice: 'K es el conjunto de las letras de la palabra COLOMBIA. Metamos las letras una por una.' },
        { pon: ['c', 'o', 'l'], cuenta: '$K = \\{c, o, l\\}$', dice: 'Entran la c, la o y la l…' },
        { pon: ['o'], cuenta: '$K = \\{c, o, l\\}$', dice: '¡Otra o! Ya estaba adentro, así que se funde con la primera: en un conjunto nada se repite.' },
        { pon: ['m', 'b', 'i', 'a'], cuenta: '$K = \\{c, o, l, m, b, i, a\\}$', dice: 'Entran las demás. La palabra tiene ocho letras, pero el conjunto tiene siete elementos.' },
        { mezcla: true, cuenta: '$\\{c, o, l, m, b, i, a\\} = \\{a, b, c, i, l, m, o\\}$', dice: 'Si los ordenamos de otra forma, sigue siendo el mismo conjunto: el orden no importa.' },
        { cuenta: '$n(K) = 7$', dice: 'El número de elementos se llama **cardinal** y se escribe n(K). Aquí, n(K) = 7.' },
      ],
      idea: 'En un conjunto no hay repetidos ni importa el orden. El **cardinal** $n(A)$ es cuántos elementos tiene.' },
    { cap: 3, tipo: 'conjunto', nombre: 'R', items: ['t', 'o', 'u', 'm', 'a', 't', 'p', 'e'], meta: ['t', 'o', 'm', 'a', 'e'], cardinal: true,
      texto: '**Tu turno.** Arma R, el conjunto de las letras de TOMATE. Mete las dos t y mira qué pasa; deja afuera lo que no está en la palabra.',
      idea: '$R = \\{t, o, m, a, e\\}$ y $n(R) = 5$, aunque TOMATE tenga seis letras.' },
    { cap: 3, tipo: 'casillas', filas: [{ tex: '$n(\\{1, 1, 2\\})$', r: '2' }, { tex: '$n(\\{x, y, z, x\\})$', r: '3' }], fichas: ['3', '2', '4', '1'],
      pista: 'Cuenta los elementos distintos: lo repetido cuenta una sola vez.',
      texto: 'El cardinal no cuenta repetidos. Toca la ficha con el cardinal de cada conjunto.',
      idea: 'Lo repetido cuenta una sola vez: $n(\\{1, 1, 2\\}) = 2$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'conjunto', nombre: 'H', items: ['fresa', 'vainilla', 'coco', 'fresa', 'mora', 'vainilla', 'limón', 'fresa', 'mora'], meta: ['fresa', 'vainilla', 'mora'], cardinal: true,
      texto: 'Pedidos de hoy en una heladería: fresa, vainilla, fresa, mora, vainilla, fresa, mora. Arma H, el conjunto de sabores vendidos. ¿Cuántos son?',
      idea: 'Siete pedidos, pero $H = \\{\\text{fresa}, \\text{vainilla}, \\text{mora}\\}$ y $n(H) = 3$.' },
    { cap: 4, tipo: 'cierre', clave: 'alg-0a', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Conjunto y elemento, $\\in$ y $\\notin$, extensión y comprensión, sin repetidos ni orden, y el cardinal.' },
  ],
};
;
//#archivo js/explora-ari-operar.js
// Explicaciones del mundo ari-operar «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): desde cero, con bloques de
// diez, rectas, rectángulos y repartos. Los ejemplos son distintos de los ejercicios y del gimnasio.
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const barra = (K, x, y, h, cls = 'fa', w = 7) => K.r(x, y, w, h, cls, 1) + Array.from({ length: 9 }, (_, i) => K.l(x, y + (i + 1) * h / 10, x + w, y + (i + 1) * h / 10, 'lm')).join('');
  const placa = (K, x, y, s, cls = 'fg') => K.r(x, y, s, s, cls, 2) + [1, 2, 3].map(j => K.l(x + j * s / 4, y, x + j * s / 4, y + s, 'lm') + K.l(x, y + j * s / 4, x + s, y + j * s / 4, 'lm')).join('');
  const equis = (K, x, y, w, h) => K.l(x, y, x + w, y + h, 'lf gr') + K.l(x + w, y, x, y + h, 'lf gr');
  const arco = (K, a, b, y, alto, cls = 'la') => (Math.abs(b - a) < 1 ? '' : `<path class="xl ${cls}" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${y - alto} ${K.n(b)} ${y}"/>`);
  // Tres errores: a la izquierda lo que sale mal y a la derecha lo que es.
  const errores = (v, K) => {
    const fila = (y, mal, bien, f) => K.f(f, K.r(12, y - 22, 154, 34, 'ff', 8) + K.t(89, y, mal, '') + K.l(28, y - 5, 150, y - 5, 'lf') + K.r(174, y - 22, 154, 34, 'fo', 8) + K.t(251, y, bien, ''));
    return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
  };

  // ============================================================================== 1 · el sistema decimal y el redondeo
  const frijoles = (v, K) => {
    const n = R(v.n);
    let h = '';
    for (let j = 0; j < Math.ceil(n / 10); j++) if (v.g > 0.5 && (j + 1) * 10 <= n) h += K.r(58, 18 + j * 26, 226, 22, 'fg', 10);
    for (let i = 0; i < n; i++) h += K.c(72 + (i % 10) * 22, 29 + Math.floor(i / 10) * 26, 7, 'fa');
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 152, v.r, 's tm');
  };
  const bloques = (v, K) => {
    const c = R(v.c), d = R(v.d), u = R(v.u);
    let h = '';
    for (let i = 0; i < c; i++) h += placa(K, 10 + (i % 5) * 34, 16 + Math.floor(i / 5) * 34, 30);
    for (let i = 0; i < d; i++) h += barra(K, 190 + i * 9.5, 16, 64, 'fa', 6);
    for (let i = 0; i < u; i++) h += K.r(292 + (i % 3) * 13, 16 + Math.floor(i / 3) * 13, 10, 10, 'ff', 1);
    return h + K.t(90, 104, 'cientos', 's tg') + K.t(232, 104, 'dieces', 's ta') + K.t(310, 104, 'unos', 's tf') + K.t(170, 134, v.t, 'b') + K.t(170, 160, v.r, 's tm');
  };
  const puestos = (v, K) => {
    const hh = R(v.h);
    let h = '';
    ['miles', 'centenas', 'decenas', 'unidades'].forEach((n, i) => {
      const x = 62 + i * 72, on = hh === 4 - i || hh === 5;
      h += K.r(x - 30, 40, 60, 54, on ? 'fg' : 'fc', 8) + K.t(x, 78, 3, 'B') + K.t(x, 26, n, 's tm');
    });
    return h + K.t(170, 128, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const grupos3 = (v, K) => {
    const g = R(v.g), sep = v.sep * 26;
    let h = '';
    ['5', '2', '0', '7', '0'].forEach((d, i) => {
      const x = 88 + i * 36 + (i > 1 ? sep / 2 : -sep / 2), on = (g === 1 && i < 2) || (g === 2 && i > 1);
      h += K.r(x - 16, 30, 32, 44, on ? 'fg' : 'fc', 6) + K.t(x, 60, d, 'b');
    });
    if (v.sep > 0.5) h += K.t(93, 94, 'miles', 's tg') + K.t(235, 94, 'unidades', 's ta');
    return h + K.t(170, 128, v.t, 'ta') + K.t(170, 154, v.r, '');
  };
  const compara = (v, K) => {
    let h = '';
    if (v.m < 0.5) {
      const X = q => 20 + q * 30;
      h += K.l(12, 80, 328, 80, 'lm');
      for (let q = 0; q <= 10; q++) h += K.l(X(q), 74, X(q), 86, 'lm') + K.t(X(q), 106, q, 's tm');
      h += K.c(X(3), 80, 7, 'fa') + K.c(X(8), 80, 7, 'fg') + K.t(X(3), 56, 3, 'b ta') + K.t(X(8), 56, 8, 'b tg');
    } else {
      const col = R(v.col);
      if (col >= 0) h += K.r(51 + col * 22, 24, 22, 84, 'fn', 6);
      [[v.a, 54, 'ta'], [v.b, 98, 'tg']].forEach(([n, y, c]) => String(n).split('').forEach((d, i) => { h += K.t(62 + i * 22, y, d, `B ${c}`); }));
      h += K.t(262, 76, v.s, 'B');
    }
    return h + K.t(170, 140, v.t, '') + K.t(170, 166, v.r, 's tm');
  };
  const cerca = (v, K) => {
    const X = q => 40 + (q - 600) * 2.6, y = 92;
    let h = K.l(24, y, 316, y, 'lm');
    for (let q = 600; q <= 700; q += 10) h += K.l(X(q), y - (q % 100 ? 5 : 10), X(q), y + (q % 100 ? 5 : 10), q % 100 ? 'lm' : 'la gr');
    h += K.t(X(600), y + 32, 600, 'ta') + K.t(X(700), y + 32, 700, 'ta') + K.c(X(663), y, 6, 'fG') + K.t(X(663), 28, 663, 'b tg') + K.l(X(663), 36, X(663), y - 8, 'lg d');
    h += K.f(v.f1, arco(K, X(600), X(663), y - 12, 60, 'lm') + K.t(104, 56, 63, 'tm')) + K.f(v.f2, arco(K, X(663), X(700), y - 12, 40, 'lo gr') + K.t(278, 56, 37, 'to'));
    return h + K.t(170, 154, v.t, 'ta') + K.t(170, 178, v.r, 's tm');
  };
  const recta300 = (v, K) => {
    const X = q => 40 + (q - 300) * 2.6;
    let h = K.l(24, 70, 316, 70, 'lm');
    for (let q = 300; q <= 400; q += 10) h += K.l(X(q), 64, X(q), 76, 'lm');
    return h + K.t(X(300), 100, 300, '') + K.t(X(400), 100, 400, '') + K.t(170, 26, 'Lleva el punto al 360', 'ta');
  };

  xpLec('ari-operar-1', [
    ['Desde cero: contar con paquetes',
      xpMira('dibujo', 'Antes de hacer cuentas: ¿cómo contamos? Con **diez cifras**, del 0 al 9, y con **paquetes de diez**.', { dib: frijoles, v: { n: 1, g: 0, t: '', r: '' }, alto: 170 }, [
        ['Imagina que cuentas fríjoles sobre la mesa, uno por uno.', { n: 7, t: '7', r: 'una sola cifra' }],
        ['Con nueve todavía alcanza una sola cifra: el 9.', { n: 9, t: '9' }],
        ['Al llegar a diez ya no hay otra cifra: los amarramos en un paquete.', { n: 10, g: 1, t: '10', r: 'un paquete y nada suelto' }],
        ['Ese paquete se llama decena: una decena son diez unidades.', { r: '1 decena = 10 unidades' }],
        ['Siguen llegando fríjoles: ahora hay dos paquetes y tres sueltos.', { n: 23, t: '23', r: '2 decenas y 3 unidades' }],
        ['Se escribe 23: el 2 cuenta paquetes y el 3 cuenta sueltos.', { r: 'la cifra dice cuántos hay de cada uno' }],
        ['Con dos cifras alcanza para contar desde cero hasta noventa y nueve cosas.', { r: 'después de 99 viene el 100' }],
      ], 'Diez unidades forman una decena. Un número dice cuántos paquetes hay y cuántos quedan sueltos.'),
      xpHaz('casillas', 'Junta los paquetes de diez y los sueltos de cada cantidad.',
        { filas: [{ tex: '$\\text{4 decenas y 6 sueltos}$', r: '46' }, { tex: '$\\text{7 decenas y 0 sueltos}$', r: '70' }], fichas: ['46', '64', '70', '7', '13'], pista: 'La primera cifra cuenta los paquetes; la segunda, los que quedaron sueltos.' },
        'El 0 dice que no quedó ningún suelto, pero guarda su puesto.')],
    ['Cada puesto vale diez veces más',
      xpMira('dibujo', 'Cada **puesto** de un número vale **diez veces** el de su derecha: unidades, decenas, **centenas** (cientos) y miles.', { dib: bloques, v: { c: 0, d: 0, u: 0, t: '', r: '' }, alto: 172 }, [
        ['Un cuadrito suelto es una unidad, o sea, uno.', { u: 1, t: '1', r: 'una unidad' }],
        ['Diez cuadritos pegados forman una barra: una decena.', { u: 0, d: 1, t: '10', r: 'una decena' }],
        ['Diez barras juntas forman una placa: una centena, que es cien.', { d: 0, c: 1, t: '100', r: 'una centena' }],
        ['Ahora mira esta cantidad: 2 placas, 4 barras y 6 cuadritos.', { c: 2, d: 4, u: 6, t: '246', r: '2 centenas, 4 decenas, 6 unidades' }],
        ['Son 200, 40 y 6. Todo junto: doscientos cuarenta y seis.', { r: '200 + 40 + 6 = 246' }],
        ['Diez placas forman la pieza siguiente: mil. Siempre de diez en diez.', { c: 10, d: 0, u: 0, t: '1 000', r: '10 centenas = 1 000' }],
        ['Un cero en un puesto avisa que allí no quedó ninguna pieza suelta.', { c: 3, d: 0, u: 8, t: '308', r: 'ninguna barra: va un 0' }],
      ], 'Diez piezas de un puesto se cambian por una del puesto siguiente: 10 unidades, 1 decena; 10 decenas, 1 centena.'),
      xpHaz('dibujo', 'Arma el número **135** con las perillas: elige cuántas placas, barras y cuadritos.',
        { dib: (v, K) => { let h = ''; for (let i = 0; i < R(v.c); i++) h += placa(K, 10 + i * 34, 16, 30); for (let i = 0; i < R(v.d); i++) h += barra(K, 190 + i * 9.5, 16, 64, 'fa', 6); for (let i = 0; i < R(v.u); i++) h += K.r(292 + (i % 3) * 13, 16 + Math.floor(i / 3) * 13, 10, 10, 'ff', 1); return h + K.t(90, 104, 'cientos', 's tg') + K.t(232, 104, 'dieces', 's ta') + K.t(310, 104, 'unos', 's tf'); },
          v: { c: 0, d: 0, u: 0 }, alto: 266, manijas: [{ k: 'c', min: 0, max: 5, paso: 1, et: 'placas' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'barras' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'cuadritos' }], metas: { c: 1, d: 3, u: 5 },
          lee: v => `$${v.c * 100 + v.d * 10 + v.u}$`, pista: 'Lee el número cifra por cifra: cientos, dieces y unos.' },
        'Una placa, tres barras y cinco cuadritos: $100 + 30 + 5 = 135$.')],
    ['Cuánto vale cada cifra',
      xpMira('dibujo', 'La misma cifra puede valer mucho o poco. Su **valor** depende del puesto donde esté.', { dib: puestos, v: { h: 0, t: '', r: '' }, alto: 172 }, [
        ['Mira este número: la cifra 3 aparece cuatro veces seguidas.', { t: '3 333', r: 'mismas cifras, distinto valor' }],
        ['El 3 de la derecha está en las unidades: vale 3.', { h: 1, t: '3', r: 'tres unidades' }],
        ['El que sigue hacia la izquierda está en las decenas: vale 30.', { h: 2, t: '30', r: 'tres decenas' }],
        ['El siguiente está en las centenas: vale 300.', { h: 3, t: '300', r: 'tres centenas' }],
        ['El de más a la izquierda está en los miles: vale 3 000.', { h: 4, t: '3 000', r: 'tres miles' }],
        ['Si juntas los cuatro valores, vuelve a salir el número completo.', { h: 5, t: '3 000 + 300 + 30 + 3', r: '= 3 333' }],
        ['Cada paso hacia la izquierda hace que la cifra valga diez veces más.', { r: 'de 3 a 30, de 30 a 300' }],
      ], 'Los puestos se cuentan desde la derecha: unidades, decenas, centenas y miles.'),
      xpHaz('casillas', '¿Cuánto **vale** la cifra que se nombra? Cuenta su puesto desde la derecha.',
        { filas: [{ tex: '$\\text{el 8 en 5 819}$', r: '800' }, { tex: '$\\text{el 7 en 2 471}$', r: '70' }], fichas: ['800', '8', '70', '7', '8 000'], pista: 'Cuenta desde la derecha: primero unidades, después decenas, después centenas.' },
        'El 8 está en las centenas y el 7 en las decenas.')],
    ['Leer y escribir números',
      xpMira('dibujo', 'Los números largos se leen en **grupos de tres** cifras, contados desde la derecha.', { dib: grupos3, v: { sep: 0, g: 0, t: '', r: '' }, alto: 172 }, [
        ['Este número tiene cinco cifras. Así, pegado, cuesta leerlo.', { t: '52070' }],
        ['Cuenta tres cifras desde la derecha y deja un espacio.', { sep: 1, t: '52 070' }],
        ['El grupo de la izquierda se lee y se le agrega la palabra «mil».', { g: 1, r: 'cincuenta y dos mil' }],
        ['El grupo de la derecha se lee tal cual: setenta.', { g: 2, r: 'cincuenta y dos mil setenta' }],
        ['El cero guarda un puesto vacío: sin él, las cifras cambiarían de lugar.', { r: '52 070 no es 5 270' }],
        ['Mil veces mil es un millón: se escribe con dos grupos de ceros.', { g: 0, t: '1 000 000', r: 'un millón' }],
        ['Para escribir lo que oyes, llena primero los miles y completa tres cifras más.', { t: '12 005', r: 'doce mil cinco' }],
      ], 'Separa de tres en tres desde la derecha. Donde la frase no nombra un puesto, se escribe 0.'),
      xpHaz('casillas', 'Escribe con cifras cada número. No dejes puestos vacíos.',
        { filas: [{ tex: '$\\text{seis mil doce}$', r: '6 012' }, { tex: '$\\text{treinta mil cien}$', r: '30 100' }], fichas: ['6 012', '612', '30 100', '3 100', '6 120'], pista: 'Antes de la palabra «mil» va un grupo; después van siempre tres cifras.' },
        'Después de los miles siempre quedan tres puestos, aunque haya ceros.')],
    ['¿Cuál es mayor?',
      xpMira('dibujo', '**Ordenar** es decidir cuál número es mayor y cuál menor. Los signos **<** y **>** lo dicen en corto.', { dib: compara, v: { m: 0, a: '', b: '', s: '', col: -1, t: '', r: '' }, alto: 180 }, [
        ['En la recta, el número que queda más a la derecha es el mayor.', { t: '8 es mayor que 3' }],
        ['Con números grandes, primero cuenta cuántas cifras tiene cada uno.', { m: 1, a: '985', b: '1020', t: '985 tiene 3 cifras; 1 020 tiene 4' }],
        ['Más cifras significa un número más grande. Se escribe con el signo «menor que».', { s: '<', t: '985 < 1 020', r: '< se lee «menor que»' }],
        ['Si tienen las mismas cifras, compara de izquierda a derecha.', { a: '4725', b: '4685', s: '', col: 0, t: 'empatan en los miles', r: '' }],
        ['En las centenas, 7 es más que 6: ahí se decide todo.', { col: 1, s: '>', t: '4 725 > 4 685', r: '> se lee «mayor que»' }],
        ['La parte abierta del signo siempre mira al número más grande.', { r: 'abierto al mayor, punta al menor' }],
      ], 'Más cifras, mayor. Con las mismas cifras manda la primera, desde la izquierda, que sea distinta.'),
      xpHaz('casillas', 'Escoge el número que se pide en cada pareja.',
        { filas: [{ tex: '$\\text{mayor: 7 020 o 7 200}$', r: '7 200' }, { tex: '$\\text{menor: 1 000 o 999}$', r: '999' }], fichas: ['7 200', '7 020', '999', '1 000'], pista: 'Cuenta primero las cifras; si empatan, ve comparando desde la izquierda.' },
        '7 200 gana en las centenas y 999 tiene menos cifras que 1 000.'),
      xpHaz('dibujo', 'Entre 300 y 400 cada marca vale **10**. Pon el punto donde va el 360.',
        { dib: recta300, v: { x: 300 }, alto: 130, manijas: [{ k: 'x', min: 300, max: 400, paso: 10, en: v => [40 + (v.x - 300) * 2.6, 70], de: x => 300 + (x - 40) / 2.6 }], metas: { x: 360 }, pista: 'Cuenta las marcas desde 300, de diez en diez.' },
        'Desde 300, seis marcas de a diez llegan al 360.')],
    ['Redondear: la marca más cercana',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca fácil que esté **cerca**. Sirve para hacerse una idea rápida.', { dib: cerca, v: { f1: 0, f2: 0, t: '', r: '' }, alto: 188 }, [
        ['Vamos a redondear 663 a la centena: mira entre qué centenas cae.', { t: 'está entre 600 y 700' }],
        ['Desde 600 hasta 663 hay 63 pasos.', { f1: 1, t: 'se aleja 63 del 600' }],
        ['Desde 663 hasta 700 faltan solo 37 pasos.', { f2: 1, t: 'le faltan 37 para 700' }],
        ['Gana la marca más cercana: 663 se redondea a 700.', { t: '663 ≈ 700', r: '≈ se lee «aproximadamente»' }],
        ['Atajo: mira la cifra que sigue, aquí las decenas. Es 6.', { r: 'de 5 a 9 sube; de 0 a 4 se queda' }],
        ['Si cae justo en la mitad, como 650, por acuerdo se sube.', { t: '650 ≈ 700' }],
        ['Para la decena o los miles se hace igual, mirando la cifra que sigue.', { t: '663 ≈ 660', r: 'a la decena: el 3 no sube' }],
      ], 'Redondear: busca las dos marcas vecinas y quédate con la más cercana. La mitad exacta sube.'),
      xpHaz('casillas', 'Redondea cada número como se pide.',
        { filas: [{ tex: '$\\text{843 a la decena}$', r: '840' }, { tex: '$\\text{1 760 a la centena}$', r: '1 800' }, { tex: '$\\text{2 399 a los miles}$', r: '2 000' }], fichas: ['840', '850', '1 800', '1 700', '2 000', '3 000'], pista: 'Mira solo la cifra que está justo a la derecha del puesto al que redondeas.' },
        'Un 3 se queda abajo, un 6 sube y 399 no llega a la mitad de mil.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los **tres tropiezos** más comunes con los números. Míralos para no caer.', { dib: errores, v: { m1: 'quince mil: 1 500', b1: 'es 15 000', f1: 0, m2: '1 000 < 998', b2: '1 000 > 998', f2: 0, m3: '449 ≈ 500', b3: '449 ≈ 400', f3: 0 }, alto: 190 }, [
        ['Primer error: olvidar que después de «mil» van tres cifras.', { f1: 1 }],
        ['Quince mil lleva el 15 y después tres ceros.', {}],
        ['Segundo error: comparar la primera cifra sin contar cuántas hay.', { f2: 1 }],
        ['Mil tiene cuatro cifras: es mayor que 998, que tiene tres.', {}],
        ['Tercer error: redondear paso a paso, primero a 450 y luego a 500.', { f3: 1 }],
        ['Se mira una sola vez: las decenas son 4, así que 449 baja.', {}],
      ], 'Cuenta los puestos, cuenta las cifras antes de comparar y redondea de un solo golpe.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$\\text{dos mil nueve}$', r: '2 009' }, { tex: '$\\text{551 a la centena}$', r: '600' }, { tex: '$\\text{mayor: 809 o 98}$', r: '809' }], fichas: ['2 009', '209', '600', '500', '809', '98'], pista: 'Cuenta los puestos que hay después de la palabra mil y las cifras de cada número.' },
        'Los miles piden tres puestos más, 51 pasa de la mitad y 809 tiene más cifras.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'A un concierto entraron **2 748** personas por la puerta norte y **3 190** por la sur. Completa el informe.',
        { filas: [{ tex: '$\\text{más gente}$', r: '3 190' }, { tex: '$\\text{norte, centenas}$', r: '2 700' }, { tex: '$\\text{sur, miles}$', r: '3 000' }], fichas: ['3 190', '2 748', '2 700', '2 800', '3 000', '4 000'], pista: 'Compara desde los miles y, para redondear, mira la cifra que sigue.' },
        '3 190 gana en los miles; 2 748 está más cerca de 2 700; 3 190 está más cerca de 3 000.')],
  ], 'Puestos de diez en diez, valor de cada cifra, orden y redondeo: con eso ya manejas cualquier número natural.');
  EXPLORA['ari-operar-1'].practica = {
    'Cada puesto vale diez veces más': ['op-bloques-arma'], 'Cuánto vale cada cifra': ['op-toca-valor'], 'Leer y escribir números': ['op-escribe-numero'],
    '¿Cuál es mayor?': ['op-signo-orden', 'op-ubica-numero'], 'Redondear: la marca más cercana': ['op-redondea-marca', 'op-se-redondea'], 'Ahora sí, un problema': ['op-lanza-redondeo'],
  };

  // ============================================================================== 2 · sumar y restar
  const montones = (v, K) => {
    const a = R(v.a), b = R(v.b), q = R(v.q);
    let h = '';
    for (let i = 0; i < a - q; i++) h += K.c(40 + (i % 6) * 22, 36 + Math.floor(i / 6) * 24, 8, 'fa');
    for (let i = 0; i < b; i++) h += K.c(200 + (i % 6) * 22, 36 + Math.floor(i / 6) * 24, 8, 'fg');
    for (let i = 0; i < q; i++) { const j = a - q + i; h += K.f(0.35, K.c(40 + (j % 6) * 22, 36 + Math.floor(j / 6) * 24, 8, 'ff')) + equis(K, 34 + (j % 6) * 22, 30 + Math.floor(j / 6) * 24, 12, 12); }
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 152, v.r, 's tm');
  };
  const piezas = (v, K) => {
    const d = R(v.d), u = R(v.u), q = R(v.q), s = R(v.s);
    let h = '';
    for (let i = 0; i < d; i++) { h += barra(K, 20 + i * 13, 18, 54, i === d - 1 && v.nueva > 0.5 ? 'fg' : 'fa', 9); if (i >= d - s) h += equis(K, 20 + i * 13, 32, 9, 26); }
    for (let i = 0; i < u; i++) { const x = 156 + (i % 10) * 17, y = 22 + Math.floor(i / 10) * 24; h += K.r(x, y, 13, 13, 'ff', 2); if (i >= u - q) h += equis(K, x, y, 13, 13); }
    return h + K.t(70, 94, 'barras de diez', 's tm') + K.t(240, 94, 'sueltos', 's tm') + K.t(170, 126, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const todo = (v, K) => {
    let h = K.t(170, 22, 'todo: 44', 'b') + K.r(40, 34, 260, 28, 'fc', 6) + K.f(v.f1, K.r(40, 76, 154, 32, 'fa', 6) + K.t(117, 98, 26, 'b ta')) + K.f(v.f2, K.r(194, 76, 106, 32, 'fg', 6) + K.t(247, 98, 18, 'b tg'));
    return h + K.t(170, 136, v.t, 'b ta') + K.t(170, 164, v.r, 's tm');
  };
  const salto = (v, K) => {
    const A = 40, B = 250, C = 238;
    let h = K.l(20, 98, 320, 98, 'lm') + K.c(A, 98, 5, 'fA') + K.t(A, 122, 235, 's');
    h += K.f(v.f1, arco(K, A, B, 92, 110, 'la') + K.t(140, 30, '+ 100', 'ta') + K.t(B + 8, 122, 335, 's tg'));
    h += K.f(v.f2, arco(K, B, C, 92, 40, 'lf gr') + K.t(268, 60, '− 1', 'tf') + K.t(C - 14, 122, 334, 's to'));
    return h + K.t(170, 152, v.t, 'b ta') + K.t(170, 178, v.r, 's tm');
  };
  const completa = (v, K) => {
    const X = [30, 78, 170, 306], et = [268, 270, 300, 500], cuanto = ['+ 2', '+ 30', '+ 200'], n = R(v.n);
    let h = K.l(16, 92, 324, 92, 'lm') + X.map((x, i) => K.c(x, 92, 5, i === 0 ? 'fA' : i === 3 ? 'fG' : 'fM') + K.t(x, 118, et[i], 's')).join('');
    for (let i = 0; i < n; i++) h += arco(K, X[i], X[i + 1], 86, 60, 'la') + K.t((X[i] + X[i + 1]) / 2, 40, cuanto[i], 'ta');
    return h + K.t(170, 150, v.t, 'b ta') + K.t(170, 176, v.r, 's tm');
  };

  const columnas = (v, K) => {
    const n = R(v.n);
    let h = K.t(78, 30, 'llevo', 's tm');
    ['4', '7', '9'].forEach((d, i) => { h += K.t(140 + i * 46, 60, d, 'B') + K.t(140 + i * 46, 102, ['3', '5', '6'][i], 'B') + (n >= 3 - i ? K.t(140 + i * 46, 146, ['8', '3', '5'][i], 'B ta') : ''); });
    if (n >= 1) h += K.c(186, 25, 12, 'fg') + K.t(186, 30, 1, '');
    if (n >= 2) h += K.c(140, 25, 12, 'fg') + K.t(140, 30, 1, '');
    return h + K.t(96, 102, '+', 'B') + K.l(86, 114, 254, 114) + K.t(170, 172, v.t, 'b ta') + K.t(170, 194, v.r, 's tm');
  };

  xpLec('ari-operar-2', [
    ['Desde cero: juntar y quitar',
      xpMira('dibujo', '**Sumar** es juntar y **restar** es quitar. Todo empieza con montones de cosas, como estas fichas.', { dib: montones, v: { a: 7, b: 0, q: 0, t: '', r: '' }, alto: 170 }, [
        ['Tienes 7 fichas sobre la mesa.', { t: '7' }],
        ['Un amigo te regala 5 más. Júntalas con las tuyas.', { b: 5, t: '7 + 5' }],
        ['Al contar todas salen 12. El signo + se lee «más».', { t: '7 + 5 = 12', r: 'el resultado se llama suma o total' }],
        ['Ahora otra historia: tienes 11 fichas y no hay regalo.', { a: 11, b: 0, t: '11', r: '' }],
        ['Gastas 4: se tachan. El signo − se lee «menos».', { q: 4, t: '11 − 4' }],
        ['Quedan 7. El resultado de una resta se llama diferencia.', { t: '11 − 4 = 7', r: 'diferencia: lo que queda o lo que falta' }],
      ], 'Sumar junta cantidades; restar quita una cantidad de otra o mide cuánto falta.'),
      xpHaz('casillas', 'Junta o quita según el signo.',
        { filas: [{ tex: '$6 + 9$', r: '15' }, { tex: '$14 - 6$', r: '8' }], fichas: ['15', '8', '3', '20', '54'], pista: 'El signo + manda juntar las dos cantidades; el signo − manda quitar la segunda.' },
        'Seis y nueve juntos son quince; a catorce se le quitan seis y quedan ocho.')],
    ['Sumar llevando',
      xpMira('dibujo', 'Para sumar números grandes se juntan **barras con barras** y **sueltos con sueltos**. Vamos con 26 + 18.', { dib: piezas, v: { d: 2, u: 6, q: 0, s: 0, nueva: 0, t: '26', r: '' }, alto: 172 }, [
        ['El 26 son 2 barras de diez y 6 cuadritos sueltos.', {}],
        ['Llega el 18: 1 barra y 8 sueltos. Quedan 3 barras y 14 sueltos.', { d: 3, u: 14, t: '26 + 18', r: '6 + 8 = 14 sueltos' }],
        ['Con 14 sueltos hay de sobra para armar otra barra: diez se pegan.', { d: 4, u: 4, nueva: 1, r: 'diez sueltos = 1 barra' }],
        ['Esa barra nueva se «lleva» a la columna de las decenas.', { r: 'decenas: 2 + 1 + 1 que se llevó' }],
        ['Quedan 4 barras y 4 sueltos: 26 + 18 = 44.', { t: '26 + 18 = 44' }],
        ['En columnas es igual: se empieza por la derecha y se lleva a la izquierda.', { r: 'con cientos pasa lo mismo: 257 + 186' }],
      ], 'Se suma de derecha a izquierda; cada grupo de diez pasa como 1 al puesto de la izquierda.'),
      xpHaz('casillas', 'Suma **257 + 186** puesto por puesto, empezando por las unidades.',
        { filas: [{ tex: '$\\text{unidades: se escribe}$', r: '3' }, { tex: '$\\text{decenas: se escribe}$', r: '4' }, { tex: '$\\text{total}$', r: '443' }], fichas: ['3', '4', '443', '13', '14', '333'], pista: 'En cada puesto escribe solo la última cifra y lleva la otra al puesto siguiente.' },
        '$7 + 6 = 13$, $5 + 8 + 1 = 14$ y $2 + 1 + 1 = 4$: da 443.')],
    ['Paso a paso: sumar en columnas',
      xpMira('dibujo', 'Los bloques se escriben en **columnas**: unidades bajo unidades y decenas bajo decenas. Sumemos 479 + 356.', { dib: columnas, v: { n: 0, t: '', r: '' }, alto: 200 }, [
        ['Pon un número debajo del otro, bien alineados por la derecha.', { t: '479 + 356' }],
        ['Unidades: 9 más 6 son 15. Escribe el 5 y lleva 1 a las decenas.', { n: 1, r: '9 + 6 = 15' }],
        ['Decenas: 7 más 5, más el 1 que venía, son 13. Escribe 3 y lleva 1.', { n: 2, r: '7 + 5 + 1 = 13' }],
        ['Centenas: 4 más 3, más el 1 que llegó, son 8.', { n: 3, r: '4 + 3 + 1 = 8' }],
        ['El resultado es 835. Está cerca de 480 más 360, así que suena bien.', { t: '479 + 356 = 835', r: 'estimar ayuda a revisar' }],
      ], 'De derecha a izquierda: una cifra por puesto, y cada paquete de diez pasa al puesto de la izquierda.'),
      xpHaz('casillas', 'Suma **568 + 247** en columnas.',
        { filas: [{ tex: '$\\text{unidades: se escribe}$', r: '5' }, { tex: '$\\text{decenas: se escribe}$', r: '1' }, { tex: '$\\text{total}$', r: '815' }], fichas: ['5', '1', '815', '15', '11', '705'], pista: 'Empieza por la derecha y no olvides sumar lo que llevas.' },
        '$8 + 7 = 15$, $6 + 4 + 1 = 11$ y $5 + 2 + 1 = 8$.')],
    ['Restar prestando',
      xpMira('dibujo', '¿Y si no alcanza para quitar? Se **rompe una barra** en diez sueltos. Vamos con 42 − 17.', { dib: piezas, v: { d: 4, u: 2, q: 0, s: 0, nueva: 0, t: '42 − 17', r: '' }, alto: 172 }, [
        ['Hay 4 barras y 2 sueltos. Hay que quitar 1 barra y 7 sueltos.', {}],
        ['De 2 sueltos no se pueden quitar 7. Hay que conseguir más.', { r: '2 − 7 no alcanza' }],
        ['Rompemos una barra: quedan 3 barras y 12 sueltos. Es lo mismo.', { d: 3, u: 12, t: '42 = 30 + 12' }],
        ['Ahora sí: quitamos 7 sueltos y quedan 5.', { q: 7, r: '12 − 7 = 5' }],
        ['Quitamos 1 barra y quedan 2. Resultado: 25.', { s: 1, t: '42 − 17 = 25', r: '3 barras − 1 barra = 2' }],
        ['Eso es «prestar»: una pieza grande se cambia por diez pequeñas.', { r: 'la cantidad no cambia al romper' }],
      ], 'Si en un puesto no alcanza, pide una pieza al de la izquierda: vale diez en el puesto donde estás.'),
      xpHaz('casillas', 'Resta **431 − 158**. Primero fíjate cuánto queda arriba después de prestar.',
        { filas: [{ tex: '$\\text{unidades de arriba}$', r: '11' }, { tex: '$\\text{decenas de arriba}$', r: '12' }, { tex: '$\\text{resultado}$', r: '273' }], fichas: ['11', '12', '273', '1', '3', '327'], pista: 'Las unidades piden una decena; después las decenas piden una centena.' },
        '431 se arma como 3 centenas, 12 decenas y 11 unidades: la resta da 273.')],
    ['Una deshace la otra',
      xpMira('dibujo', 'Suma y resta son **la misma historia** vista al revés: un **todo** partido en dos **partes**.', { dib: todo, v: { f1: 0, f2: 0, t: '', r: '' }, alto: 176 }, [
        ['Mira una barra completa: vale 44.', { t: '44' }],
        ['Se parte en dos pedazos: uno de 26 y otro de 18.', { f1: 1, f2: 1, r: 'dos partes forman el todo' }],
        ['Si juntas las partes, sale el todo.', { t: '26 + 18 = 44' }],
        ['También sirve al revés de orden: juntar no depende de cuál va primero.', { t: '18 + 26 = 44' }],
        ['Si al todo le quitas una parte, queda la otra.', { f1: 0.2, t: '44 − 26 = 18' }],
        ['Así se comprueba una resta: sumando lo que quedó con lo que quitaste.', { f1: 1, f2: 0.2, t: '44 − 18 = 26', r: 'comprobar: 26 + 18 = 44' }],
      ], 'Todo = parte + parte. Restar una parte del todo deja la otra: la resta se comprueba sumando.'),
      xpHaz('casillas', 'Sabemos que $75 - 19 = 56$. Completa sin volver a hacer la resta.',
        { filas: [{ tex: '$56 + 19$', r: '75' }, { tex: '$75 - 56$', r: '19' }], fichas: ['75', '19', '56', '94', '37'], pista: 'Busca cuál es el todo y cuáles las dos partes.' },
        '75 es el todo; 56 y 19 son las partes.')],
    ['Atajo: redondear y corregir',
      xpMira('dibujo', 'Un truco para sumar **de cabeza**: salta un número redondo y después **corrige**. Vamos con 235 + 99.', { dib: salto, v: { f1: 0, f2: 0, t: '235 + 99', r: '' }, alto: 188 }, [
        ['Sumar 99 es incómodo, pero 99 está pegado a 100.', { r: '99 es 1 menos que 100' }],
        ['Primero saltamos 100: desde 235 llegamos a 335.', { f1: 1, t: '235 + 100 = 335' }],
        ['Pero sumamos 1 de más. Hay que devolverse un paso.', { f2: 1, r: 'sobró 1' }],
        ['Llegamos a 334. Esa es la suma.', { t: '235 + 99 = 334' }],
        ['Si el número es un poco mayor que el redondo, se avanza más.', { r: '+ 102 es + 100 y luego + 2' }],
      ], 'Salta el número redondo y corrige: si sumaste de más, devuélvete; si sumaste de menos, avanza.'),
      xpHaz('casillas', 'Haz cada suma con el atajo del número redondo.',
        { filas: [{ tex: '$146 + 98$', r: '244' }, { tex: '$420 + 203$', r: '623' }], fichas: ['244', '248', '623', '617', '246'], pista: 'En una sumaste de más al redondear y en la otra de menos.' },
        '$146 + 100 - 2 = 244$ y $420 + 200 + 3 = 623$.')],
    ['Atajo: contar lo que falta',
      xpMira('dibujo', 'Restar también es preguntar **cuánto falta**. Para 500 − 268, subimos desde 268 hasta 500.', { dib: completa, v: { n: 0, t: '500 − 268', r: '' }, alto: 188 }, [
        ['Empezamos en 268 y queremos llegar a 500.', { r: '¿cuánto hay que sumar?' }],
        ['Primer salto: 2 pasos hasta la decena redonda, 270.', { n: 1, t: '+ 2' }],
        ['Segundo salto: 30 pasos hasta la centena, 300.', { n: 2, t: '+ 2 + 30' }],
        ['Último salto: 200 pasos hasta 500.', { n: 3, t: '+ 2 + 30 + 200' }],
        ['Juntando los saltos faltaban 232. Eso es la resta.', { t: '500 − 268 = 232', r: 'comprobar: 268 + 232 = 500' }],
      ], 'Para restar de cabeza, sube desde el número pequeño hasta el grande por marcas redondas y junta los saltos.'),
      xpHaz('casillas', 'Cuenta hacia arriba: ¿cuánto hay de **187** a **250**?',
        { filas: [{ tex: '$\\text{de 187 a 190}$', r: '3' }, { tex: '$\\text{de 190 a 250}$', r: '60' }, { tex: '$250 - 187$', r: '63' }], fichas: ['3', '60', '63', '7', '70', '137'], pista: 'Primero llega a la decena redonda y desde ahí salta hasta la meta.' },
        'Los dos saltos juntos son la diferencia: $3 + 60 = 63$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Mira los **tres errores** que más se repiten al sumar y restar.', { dib: errores, v: { m1: '28 + 35 = 53', b1: '28 + 35 = 63', f1: 0, m2: '52 − 38 = 26', b2: '52 − 38 = 14', f2: 0, m3: '70 − 6 = 10', b3: '70 − 6 = 64', f3: 0 }, alto: 190 }, [
        ['Error 1: olvidar la decena que se llevaba.', { f1: 1 }],
        ['De 8 más 5 sale 13: ese diez hay que sumarlo.', {}],
        ['Error 2: restar la cifra pequeña de la grande porque «sí alcanza».', { f2: 1 }],
        ['Las unidades son 2 menos 8: se pide prestado, no se voltea.', {}],
        ['Error 3: poner el 6 debajo de las decenas.', { f3: 1 }],
        ['Cada cifra va en su puesto: unidades debajo de unidades.', {}],
      ], 'No olvides lo que llevas, nunca voltees la resta y alinea los números por la derecha.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$49 + 24$', r: '73' }, { tex: '$61 - 25$', r: '36' }, { tex: '$90 - 7$', r: '83' }], fichas: ['73', '63', '36', '44', '83', '20'], pista: 'Revisa lo que se lleva, pide prestado cuando no alcance y alinea por la derecha.' },
        'Llevando, prestando y alineando salen 73, 36 y 83.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En un cine había **215** personas. Salieron **78** y después entraron **96**. Lleva la cuenta.',
        { filas: [{ tex: '$\\text{tras salir}$', r: '137' }, { tex: '$\\text{tras entrar}$', r: '233' }, { tex: '$\\text{cambio total}$', r: '18' }], fichas: ['137', '233', '18', '163', '293', '174'], pista: 'Primero quita los que salieron y a ese resultado súmale los que entraron.' },
        '$215 - 78 = 137$, $137 + 96 = 233$: terminan 18 personas más que al comienzo.')],
  ], 'Llevar, prestar y los atajos son la misma idea: cambiar diez piezas de un puesto por una del otro.');
  EXPLORA['ari-operar-2'].practica = {
    'Sumar llevando': ['op-junta-bloques'], 'Paso a paso: sumar en columnas': ['op-columna-suma'], 'Restar prestando': ['op-quita-bloques', 'op-columna-resta'], 'Una deshace la otra': ['op-familia-cuentas'],
    'Atajo: redondear y corregir': ['op-ajusta-salto'], 'Atajo: contar lo que falta': ['op-saltos-completar'], 'Ahora sí, un problema': ['op-cuanto-falta'],
  };

  // ============================================================================== 3 · multiplicar
  const bolsas = (v, K) => {
    const g = R(v.g), n = R(v.n);
    let h = '';
    for (let i = 0; i < g; i++) { const x = 20 + i * 62; h += K.r(x, 18, 56, 76, 'fc', 12); for (let j = 0; j < n; j++) h += K.c(x + 16 + (j % 2) * 24, 34 + Math.floor(j / 2) * 22, 8, 'fa'); }
    return h + K.t(170, 128, v.t, 'b ta') + K.t(170, 156, v.r, 's tm');
  };
  const cuadros = (v, K) => {
    const f = R(v.f), c = R(v.c), k = R(v.k), u = 19, x0 = 170 - c * u / 2;
    let h = '';
    for (let j = 0; j < f; j++) for (let i = 0; i < c; i++) h += K.r(x0 + i * u + 1.5, 14 + j * u + 1.5, u - 3, u - 3, k && i >= k ? 'fg' : 'fa', 3);
    if (k && k < c) h += K.l(x0 + k * u, 8, x0 + k * u, 20 + f * u, 'lf gr');
    return h + K.t(170, 146, v.t, 'b ta') + K.t(170, 172, v.r, 's tm');
  };
  const lugares = (v, K) => {
    const k = R(v.k);
    let h = '';
    ['miles', 'cent.', 'dec.', 'unid.'].forEach((n, i) => { h += K.r(48 + i * 64, 36, 52, 46, 'fc', 8) + K.t(74 + i * 64, 24, n, 's tm'); });
    ['3', '6'].forEach((d, j) => { h += K.t(74 + (2 + j) * 64 - v.k * 64, 68, d, 'B ta'); });
    for (let j = 0; j < k; j++) h += K.t(74 + (3 - j) * 64, 68, '0', 'B tg');
    return h + K.t(170, 122, v.t, 'b ta') + K.t(170, 150, v.r, 's tm');
  };
  const cuatro = (v, K) => {
    const caja = (x, y, w, hh, cls, t, f) => K.r(x, y, w, hh, cls, 4) + K.f(f, K.t(x + w / 2, y + hh / 2 + 5, t, ''));
    return K.t(150, 22, 20, 'ta') + K.t(284, 22, 1, 'tg') + K.t(32, 60, 10, 'ta') + K.t(32, 110, 3, 'tg')
      + caja(56, 32, 190, 48, 'fa', '20 × 10 = 200', v.a) + caja(252, 32, 66, 48, 'fg', '10', v.b) + caja(56, 86, 190, 40, 'fg', '20 × 3 = 60', v.c) + caja(252, 86, 66, 40, 'ff', '3', v.d)
      + K.t(170, 156, v.t, 'b ta') + K.t(170, 180, v.r, 's tm');
  };
  const orden = (v, K) => {
    const dentro = R(v.p);
    let h = '';
    [5, 18, 2].forEach((n, i) => { h += K.r(64 + i * 78, 34, 56, 46, (dentro === 1 && i < 2) || (dentro === 2 && i !== 1) ? 'fg' : 'fc', 10) + K.t(92 + i * 78, 63, n, 'B') + (i ? K.t(53 + i * 78, 63, '×', 'b') : ''); });
    return h + K.t(170, 118, v.t, 'b ta') + K.t(170, 148, v.r, 's tm');
  };

  const renglonesProd = (v, K) => {
    const n = R(v.n);
    let h = K.t(180, 26, '43', 'B', 'end') + K.t(180, 64, '× 25', 'B', 'end') + K.l(90, 75, 192, 75);
    if (n >= 1) h += K.t(180, 100, '215', 'b ta', 'end') + K.t(210, 100, '43 × 5', 's tm', 'start');
    if (n >= 2) h += K.t(180, 126, '860', 'b tg', 'end') + K.t(210, 126, '43 × 20', 's tm', 'start');
    if (n >= 3) h += K.l(90, 136, 192, 136) + K.t(180, 160, '1 075', 'b to', 'end');
    return h + K.t(170, 188, v.t, 'ta') + K.t(170, 210, v.r, 's tm');
  };

  xpLec('ari-operar-3', [
    ['Desde cero: grupos iguales',
      xpMira('dibujo', '**Multiplicar** es contar **grupos iguales** sin contar de uno en uno. Empecemos con bolsas de naranjas.', { dib: bolsas, v: { g: 1, n: 5, t: '', r: '' }, alto: 172 }, [
        ['Una bolsa trae 5 naranjas.', { t: '5', r: '1 grupo de 5' }],
        ['Dos bolsas iguales: 5 y otras 5, son 10.', { g: 2, t: '5 + 5 = 10', r: '2 grupos de 5' }],
        ['Tres bolsas: sumamos el 5 tres veces y da 15.', { g: 3, t: '5 + 5 + 5 = 15', r: '3 grupos de 5' }],
        ['En corto se escribe 3 × 5. El signo × se lee «por».', { t: '3 × 5 = 15', r: 'cuántos grupos × cuánto trae cada uno' }],
        ['Cinco bolsas son 5 × 5, que es 25.', { g: 5, t: '5 × 5 = 25', r: '5 grupos de 5' }],
        ['Los números que se multiplican se llaman factores; el resultado, producto.', { r: 'factor × factor = producto' }],
        ['Cuando una historia diga «cinco grupos de seis», piensa en 5 × 6.', { g: 5, n: 6, t: '5 × 6 = 30', r: '5 grupos de 6' }],
      ], 'Multiplicar es sumar el mismo número varias veces: $3 \\times 5 = 5 + 5 + 5 = 15$.'),
      xpHaz('casillas', 'Cada multiplicación cuenta grupos iguales.',
        { filas: [{ tex: '$4 \\times 3$', r: '12' }, { tex: '$2 \\times 9$', r: '18' }], fichas: ['12', '7', '18', '11', '43'], pista: 'El primer número dice cuántos grupos hay y el segundo cuánto trae cada grupo.' },
        'Cuatro grupos de 3 son 12 y dos grupos de 9 son 18.')],
    ['El rectángulo y el giro',
      xpMira('dibujo', 'Si ordenas los grupos en **filas** (acostadas), queda un **rectángulo**. Las **columnas** son las de pie.', { dib: cuadros, v: { f: 1, c: 8, k: 0, t: '', r: '' }, alto: 180 }, [
        ['Esta es una fila de 8 baldosas.', { t: '1 × 8 = 8' }],
        ['Con 5 filas iguales tenemos un rectángulo.', { f: 5, t: '5 × 8', r: '5 filas, 8 en cada una' }],
        ['Se cuentan filas por columnas: son 40 baldosas.', { t: '5 × 8 = 40' }],
        ['Ahora gíralo: quedan 8 filas de 5 baldosas.', { f: 6, c: 5, t: 'al girar cambian filas y columnas', r: '' }],
        ['No entró ni salió ninguna: 8 × 5 también es 40.', { t: '8 × 5 = 5 × 8 = 40', r: 'el orden de los factores no importa' }],
        ['Las tablas de multiplicar son rectángulos: saber una te regala la otra.', { r: 'si sabes 8 × 9, ya sabes 9 × 8' }],
      ], 'Filas × columnas cuenta un rectángulo, y girarlo no cambia la cantidad.'),
      xpHaz('casillas', 'Usa el giro del rectángulo para completar.',
        { filas: [{ tex: '$9 \\times 4$', r: '36' }, { tex: '$\\text{4 filas de 9}$', r: '9 + 9 + 9 + 9' }], fichas: ['36', '13', '9 + 9 + 9 + 9', '9 + 4', '32'], pista: 'El mismo rectángulo se cuenta por filas o por columnas: mira cuántas filas hay y cuánto trae cada una.' },
        'Los dos factores se pueden cambiar de puesto.')],
    ['Partir el rectángulo',
      xpMira('dibujo', 'Una cuenta grande se **parte en dos fáciles**. Mira 6 × 14 cortando la columna 10.', { dib: cuadros, v: { f: 6, c: 14, k: 0, t: '6 × 14', r: '' }, alto: 180 }, [
        ['Este rectángulo tiene 6 filas y 14 columnas.', {}],
        ['Cortamos después de la columna 10. Quedan dos pedazos.', { k: 10, r: '14 = 10 + 4' }],
        ['El pedazo grande es 6 × 10: son 60.', { t: '6 × 10 = 60' }],
        ['El pedazo pequeño es 6 × 4: son 24.', { t: '6 × 4 = 24', r: 'el 6 multiplica a los dos' }],
        ['Juntamos los pedazos: 60 y 24 son 84.', { t: '6 × 14 = 60 + 24 = 84' }],
        ['A esto se le llama repartir: el 6 se reparte entre el 10 y el 4.', { r: 'se llama propiedad distributiva' }],
        ['Puedes cortar donde quieras, pero cortar en las decenas es lo más cómodo.', { r: 'decenas por un lado, unidades por otro' }],
      ], 'Parte un factor en pedazos cómodos, multiplica cada pedazo y suma.'),
      xpHaz('casillas', 'Calcula **8 × 12** partiendo el 12 en 10 y 2.',
        { filas: [{ tex: '$8 \\times 10$', r: '80' }, { tex: '$8 \\times 2$', r: '16' }, { tex: '$8 \\times 12$', r: '96' }], fichas: ['80', '16', '96', '82', '10', '90'], pista: 'Multiplica el 8 por cada pedazo y después junta los dos resultados.' },
        '$80 + 16 = 96$.')],
    ['Multiplicar por 10, 100 y 1 000',
      xpMira('dibujo', 'Multiplicar por **10** es facilísimo: cada cifra **sube un puesto** y queda un 0 a la derecha.', { dib: lugares, v: { k: 0, t: '36', r: '' }, alto: 166 }, [
        ['El 36 tiene 3 decenas y 6 unidades.', {}],
        ['Diez veces 36: cada unidad se vuelve decena y cada decena, centena.', { k: 1, t: '36 × 10' }],
        ['El puesto vacío se llena con un cero: 360.', { t: '36 × 10 = 360', r: 'un cero, un puesto' }],
        ['Por 100 las cifras suben dos puestos: 3 600.', { k: 2, t: '36 × 100 = 3 600', r: 'dos ceros, dos puestos' }],
        ['Por 40 se multiplica por 4 y después por 10.', { k: 1, t: '36 × 40 = 144 × 10', r: '36 × 40 = 1 440' }],
      ], 'Por 10, 100 o 1 000 las cifras suben uno, dos o tres puestos y los huecos se llenan con ceros.'),
      xpHaz('casillas', 'Multiplica subiendo los puestos.',
        { filas: [{ tex: '$8 \\times 100$', r: '800' }, { tex: '$15 \\times 1\\,000$', r: '15 000' }, { tex: '$5 \\times 30$', r: '150' }], fichas: ['800', '80', '15 000', '1 500', '150', '35'], pista: 'Cuenta los ceros del segundo número: cada uno sube las cifras un puesto.' },
        'Dos puestos, tres puestos, y 5 × 3 = 15 con un puesto más.')],
    ['Dos cifras por dos cifras',
      xpMira('dibujo', 'Con dos cifras por dos cifras, el rectángulo se corta en **cuatro pedazos**. Vamos con 21 × 13.', { dib: cuatro, v: { a: 0, b: 0, c: 0, d: 0, t: '21 × 13', r: '' }, alto: 188 }, [
        ['Partimos 21 en 20 y 1, y partimos 13 en 10 y 3.', { r: 'cuatro rectángulos' }],
        ['El pedazo grande es 20 por 10: son 200.', { a: 1 }],
        ['El de la derecha es 1 por 10, y el de abajo 20 por 3.', { b: 1, c: 1, r: '10 y 60' }],
        ['El de la esquina es 1 por 3: son 3.', { d: 1, r: '1 × 3 = 3' }],
        ['Sumamos los cuatro: 200, 10, 60 y 3 dan 273.', { t: '21 × 13 = 273' }],
        ['En columnas se hace igual en dos renglones: por 3 y por 10.', { r: '63 + 210 = 273' }],
      ], 'Se multiplica cada parte de un número por cada parte del otro y se suman los resultados.'),
      xpHaz('casillas', 'Haz **34 × 26** en dos renglones: primero por 6 y luego por 20.',
        { filas: [{ tex: '$34 \\times 6$', r: '204' }, { tex: '$34 \\times 20$', r: '680' }, { tex: '$34 \\times 26$', r: '884' }], fichas: ['204', '680', '884', '68', '272', '1 884'], pista: 'El 2 del 26 vale veinte: multiplica por 2 y sube un puesto.' },
        '$204 + 680 = 884$.')],
    ['Paso a paso: en columnas',
      xpMira('dibujo', 'En **columnas** se hacen dos renglones: uno por las **unidades** y otro por las **decenas**. Vamos con 43 × 25.', { dib: renglonesProd, v: { n: 0, t: '', r: '' }, alto: 218 }, [
        ['El 25 es 20 y 5: haremos un renglón para cada parte.', { t: '25 = 20 + 5' }],
        ['Primer renglón: 43 por 5 son 215.', { n: 1, r: '200 + 15' }],
        ['Segundo renglón: el 2 vale veinte, así que 43 por 20 son 860.', { n: 2, r: '43 × 2 = 86, y sube un puesto' }],
        ['Se suman los dos renglones: 215 más 860 son 1 075.', { n: 3, t: '43 × 25 = 1 075' }],
        ['Si olvidas el cero del segundo renglón, el resultado queda muy pequeño.', { r: '43 × 25 pasa de mil' }],
      ], 'Un renglón por las unidades, otro por las decenas terminado en cero, y al final la suma.'),
      xpHaz('casillas', 'Haz **52 × 31** en dos renglones.',
        { filas: [{ tex: '$52 \\times 1$', r: '52' }, { tex: '$52 \\times 30$', r: '1 560' }, { tex: '$52 \\times 31$', r: '1 612' }], fichas: ['52', '1 560', '1 612', '156', '208', '53'], pista: 'El 3 de 31 vale treinta: su renglón termina en cero.' },
        '$52 + 1\\,560 = 1\\,612$.')],
    ['Cambiar el orden para ir rápido',
      xpMira('dibujo', 'Cuando hay **varios factores**, puedes juntar primero los que quieras. Elige la pareja más cómoda.', { dib: orden, v: { p: 0, t: '5 × 18 × 2', r: '' }, alto: 166 }, [
        ['Tenemos tres factores: 5, 18 y 2.', {}],
        ['De izquierda a derecha toca 5 por 18: se puede, pero cuesta.', { p: 1, r: '5 × 18 = 90, y luego × 2' }],
        ['Mira que 5 y 2 forman un 10 redondo.', { p: 2, r: '5 × 2 = 10' }],
        ['Después, 10 por 18 sale de inmediato: 180.', { t: '10 × 18 = 180' }],
        ['El resultado es el mismo por los dos caminos.', { r: 'cambiar el orden no cambia el producto' }],
        ['Otras parejas cómodas son 4 con 25, que da 100, y 2 con 50.', { p: 0, r: 'búscalas antes de calcular' }],
      ], 'En una multiplicación puedes reordenar los factores: busca parejas que den 10, 100 o 1 000.'),
      xpHaz('casillas', 'Busca la pareja cómoda en **2 × 37 × 50**.',
        { filas: [{ tex: '$2 \\times 50$', r: '100' }, { tex: '$2 \\times 37 \\times 50$', r: '3 700' }], fichas: ['100', '52', '3 700', '370', '87'], pista: 'Junta primero los dos números que formen un redondo y deja el otro para el final.' },
        '$100 \\times 37 = 3\\,700$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes de seguir, los **tres errores** que más aparecen al multiplicar.', { dib: errores, v: { m1: '3 × 4 = 7', b1: '3 × 4 = 12', f1: 0, m2: '26 × 30 = 78', b2: '26 × 30 = 780', f2: 0, m3: '5 × 13 = 53', b3: '50 + 15 = 65', f3: 0 }, alto: 190 }, [
        ['Error 1: sumar los factores en lugar de armar grupos.', { f1: 1 }],
        ['Tres grupos de 4 son 12; 3 más 4 es otra cosa.', {}],
        ['Error 2: olvidar que el 3 de 30 vale treinta.', { f2: 1 }],
        ['Multiplica por 3 y sube un puesto: aparece el cero.', {}],
        ['Error 3: repartir el 5 solo entre una de las partes.', { f3: 1 }],
        ['El 5 multiplica al 10 y también al 3.', {}],
      ], 'Grupos, no suma de factores; cuida los ceros y reparte el factor entre todas las partes.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$6 \\times 9$', r: '54' }, { tex: '$13 \\times 20$', r: '260' }, { tex: '$4 \\times 16$', r: '64' }], fichas: ['54', '15', '260', '26', '64', '46'], pista: 'Piensa en grupos, no olvides el cero y reparte el factor entre decenas y unidades.' },
        '$40 + 24 = 64$ en la última.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un bus escolar hace **12** viajes a la semana y en cada uno lleva **35** estudiantes. Calcula por partes.',
        { filas: [{ tex: '$35 \\times 10$', r: '350' }, { tex: '$35 \\times 2$', r: '70' }, { tex: '$\\text{cupos en la semana}$', r: '420' }], fichas: ['350', '70', '420', '47', '385', '3 500'], pista: 'Parte los 12 viajes en 10 y 2 y junta lo que salga.' },
        '$350 + 70 = 420$ cupos en la semana.')],
  ], 'Multiplicar es juntar grupos iguales: rectángulos, partes, ceros y cambios de orden te sirven para cualquier tamaño.');
  EXPLORA['ari-operar-3'].practica = {
    'El rectángulo y el giro': ['op-rectangulo', 'op-misma-cantidad'], 'Partir el rectángulo': ['op-parte-rectangulo'], 'Multiplicar por 10, 100 y 1 000': ['op-corre-lugares'],
    'Dos cifras por dos cifras': ['op-cuadros-cuatro'], 'Paso a paso: en columnas': ['op-columna-producto'], 'Cambiar el orden para ir rápido': ['op-pareja-facil'], 'Ahora sí, un problema': ['op-tiro-total'],
  };

  // ============================================================================== 4 · dividir
  const reparto = (v, K) => {
    const q = R(v.q), total = R(v.t), n = 5, queda = Math.max(0, total - n * q);
    let h = '';
    for (let i = 0; i < n; i++) { const x = 14 + i * 64; h += K.r(x, 14, 56, 72, 'fc', 12); for (let j = 0; j < q; j++) h += K.c(x + 16 + (j % 2) * 24, 30 + Math.floor(j / 2) * 22, 7, 'fa'); }
    for (let i = 0; i < queda; i++) h += K.c(24 + i * 17, 106, 6, 'fg');
    return h + K.t(170, 138, v.a, 'b ta') + K.t(170, 164, v.r, 's tm');
  };
  const agrupa = (v, K) => {
    const g = R(v.g);
    let h = '';
    for (let i = 0; i < g; i++) h += K.r(22 + i * 82, 18, 74, 50, 'fg', 12);
    for (let i = 0; i < 20; i++) { const j = Math.floor(i / 6), enBolsa = j < g && i < 18; h += enBolsa ? K.c(37 + j * 82 + (i % 3) * 22, 32 + Math.floor((i % 6) / 3) * 22, 7, 'fa') : K.c(30 + (i - g * 6) * 15, 94, 6, 'fa'); }
    return h + K.t(170, 132, v.t, 'b ta') + K.t(170, 158, v.r, 's tm');
  };
  const prueba = (v, K) => {
    let h = '';
    for (let i = 0; i < 4; i++) h += K.f(v.f1, K.r(22 + i * 66, 34, 62, 40, 'fa', 6) + K.t(53 + i * 66, 60, 7, 'b ta'));
    h += K.f(v.f2, K.r(286, 34, 30, 40, 'fg', 6) + K.t(301, 60, 3, 'b tg'));
    return h + K.t(170, 22, '31 repartido', 's tm') + K.t(170, 112, v.t, 'b ta') + K.t(170, 142, v.r, 's tm');
  };
  const larga = (v, K) => {
    const n = R(v.n), filas = [['cent.', '6', '2', '0'], ['dec.', '4', '1', '1'], ['unid.', '18', '6', '0']];
    let h = K.t(64, 22, '648 ÷ 3', 'ta') + K.t(140, 22, 'reparto', 's tm') + K.t(214, 22, 'a cada uno', 's tm') + K.t(292, 22, 'sobra', 's tm');
    filas.forEach(([et, a, b, c], i) => {
      const y = 56 + i * 36;
      h += K.t(54, y, et, 's tm');
      if (n > i) h += K.r(116, y - 20, 48, 28, 'fc', 6) + K.t(140, y, a, '') + K.r(190, y - 20, 48, 28, 'fg', 6) + K.t(214, y, b, '') + K.r(268, y - 20, 48, 28, 'fc', 6) + K.t(292, y, c, '');
    });
    return h + K.t(170, 166, v.t, 'b ta') + K.t(170, 188, v.r, 's tm');
  };
  const carros = (v, K) => {
    const c = R(v.c);
    let h = '';
    for (let i = 0; i < c; i++) { const x = 14 + (i % 5) * 64, y = 22 + Math.floor(i / 5) * 48, n = Math.min(4, Math.max(0, 34 - i * 4)); h += K.r(x, y, 56, 36, i === 8 ? 'fg' : 'fc', 10); for (let j = 0; j < n; j++) h += K.c(x + 11 + j * 11.5, y + 18, 4.5, 'fa'); }
    return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 166, v.r, 's tm');
  };

  const saltos = (v, K) => {
    const k = R(v.k), X = q => 18 + q * 6.6;
    let h = K.l(10, 90, 330, 90, 'lm') + K.c(X(0), 90, 5, 'fA') + K.t(X(0), 116, 0, 's') + K.l(X(44), 40, X(44), 98, 'lg gr') + K.t(X(44), 30, 44, 'tg');
    for (let i = 0; i < k; i++) h += arco(K, X(i * 7), X((i + 1) * 7), 86, 40, 'la') + K.t(X((i + 1) * 7), 116, (i + 1) * 7, 's ta');
    return h + K.f(v.f, K.l(X(42), 90, X(44), 90, 'lf gr')) + K.t(170, 146, v.t, 'b ta') + K.t(170, 172, v.r, 's tm');
  };

  xpLec('ari-operar-4', [
    ['Desde cero: repartir',
      xpMira('dibujo', '**Dividir** es **repartir en partes iguales**: a todos les toca lo mismo. Mira estos dulces y estos cinco niños.', { dib: reparto, v: { q: 0, t: 15, a: '', r: '' }, alto: 176 }, [
        ['Hay 15 dulces y 5 platos, uno por niño.', { a: '15 dulces' }],
        ['Primera vuelta: un dulce para cada plato.', { q: 1, r: 'se gastaron 5 y quedan 10' }],
        ['Segunda vuelta: otro para cada uno.', { q: 2, r: 'quedan 5' }],
        ['Tercera vuelta: alcanza justo y no queda ninguno.', { q: 3, r: 'quedan 0' }],
        ['A cada uno le tocan 3. Se escribe 15 ÷ 5 = 3.', { a: '15 ÷ 5 = 3', r: '÷ se lee «dividido entre»' }],
        ['Se comprueba multiplicando: 5 platos con 3 son 15.', { r: '5 × 3 = 15' }],
        ['Si no sobra nada, la división se llama exacta: el reparto quedó completo.', { r: 'exacta: no queda ninguno suelto' }],
      ], 'Dividir reparte en partes iguales, y la multiplicación comprueba el reparto.'),
      xpHaz('casillas', 'Reparte en partes iguales.',
        { filas: [{ tex: '$12 \\div 4$', r: '3' }, { tex: '$18 \\div 2$', r: '9' }], fichas: ['3', '9', '8', '16', '6'], pista: 'Busca qué número, multiplicado por el divisor, devuelve la cantidad.' },
        '$4 \\times 3 = 12$ y $2 \\times 9 = 18$.')],
    ['Cociente y residuo',
      xpMira('dibujo', 'No siempre sale justo. Lo que le toca a cada uno es el **cociente** y lo que sobra, el **residuo**.', { dib: reparto, v: { q: 0, t: 17, a: '', r: '' }, alto: 176 }, [
        ['Ahora son 17 dulces para los mismos 5 platos.', { a: '17 ÷ 5' }],
        ['Dos vueltas: se usan 10 y quedan 7.', { q: 2, r: 'quedan 7: alcanza otra vuelta' }],
        ['Tercera vuelta: se usan 15 y quedan 2.', { q: 3, r: 'quedan 2' }],
        ['Con 2 dulces no alcanza para los 5: aquí se para.', { r: '2 es menor que 5' }],
        ['Cociente 3, residuo 2. El 5, entre quienes se reparte, es el divisor.', { a: 'cociente 3, residuo 2' }],
        ['El residuo siempre es menor que el divisor. Puede ser 0, 1, 2, 3 o 4.', { r: 'si es 5 o más, falta otra vuelta' }],
      ], 'Cociente: lo que le toca a cada uno. Residuo: lo que sobra, siempre menor que el divisor.'),
      xpHaz('casillas', 'Reparte **26** entre **4**.',
        { filas: [{ tex: '$\\text{cociente}$', r: '6' }, { tex: '$\\text{residuo}$', r: '2' }], fichas: ['6', '2', '5', '22', '4'], pista: 'Busca el resultado de la tabla del 4 que más se acerque a 26 sin pasarse.' },
        '$4 \\times 6 = 24$ y sobran 2.')],
    ['Agrupar en vez de repartir',
      xpMira('dibujo', 'La división contesta otra pregunta: **¿cuántos grupos** de cierto tamaño salen? Hay 20 canicas.', { dib: agrupa, v: { g: 0, t: '20 canicas', r: '' }, alto: 170 }, [
        ['Queremos bolsas con 6 canicas cada una.', { r: '¿cuántas bolsas se llenan?' }],
        ['Primera bolsa: salen 6 y quedan 14.', { g: 1, r: 'quedan 14' }],
        ['Segunda bolsa: quedan 8.', { g: 2, r: 'quedan 8' }],
        ['Tercera bolsa: quedan 2, que no llenan otra.', { g: 3, r: 'quedan 2' }],
        ['Salen 3 bolsas y sobran 2: 20 ÷ 6 da 3 con residuo 2.', { t: '20 ÷ 6: 3 y sobran 2' }],
        ['Repartir y agrupar usan la misma cuenta, con distinta pregunta.', { r: '¿cuánto a cada uno? o ¿cuántos grupos?' }],
        ['Antes de dividir, pregúntate qué representa cada número de la historia.', { r: 'el divisor: personas o tamaño' }],
      ], 'Dividir sirve para saber cuánto toca a cada uno o cuántos grupos completos se arman.'),
      xpHaz('casillas', 'Arma grupos de **5** con **33** fichas.',
        { filas: [{ tex: '$\\text{grupos completos}$', r: '6' }, { tex: '$\\text{fichas sueltas}$', r: '3' }], fichas: ['6', '3', '7', '28', '5'], pista: 'Cuenta de cinco en cinco sin pasarte de la cantidad que hay.' },
        'Seis grupos usan 30 y quedan 3.')],
    ['Paso a paso: saltar hasta el número',
      xpMira('dibujo', 'Para hallar el cociente se dan **saltos** del tamaño del divisor, sin pasarse. Vamos con 44 ÷ 7.', { dib: saltos, v: { k: 0, f: 0, t: '44 ÷ 7', r: '' }, alto: 180 }, [
        ['Salimos del cero y cada salto mide 7.', { r: '¿cuántos saltos caben hasta 44?' }],
        ['Dos saltos llegan a 14. Todavía falta mucho.', { k: 2, r: '7, 14' }],
        ['Cuatro saltos llegan a 28. Seguimos.', { k: 4, r: '7, 14, 21, 28' }],
        ['Seis saltos llegan a 42, muy cerca de la meta.', { k: 6, r: 'otro salto llegaría a 49: se pasa' }],
        ['Del 42 al 44 sobran 2: ese es el residuo.', { f: 1, t: '6 y sobran 2', r: '44 = 7 × 6 + 2' }],
      ], 'El cociente es la cantidad de saltos que caben; el residuo, lo que falta para llegar a la meta.'),
      xpHaz('casillas', 'Salta de **6 en 6** hasta **50**, sin pasarte.',
        { filas: [{ tex: '$\\text{último salto cae en}$', r: '48' }, { tex: '$\\text{saltos que caben}$', r: '8' }, { tex: '$\\text{sobran}$', r: '2' }], fichas: ['48', '8', '2', '54', '9', '4'], pista: 'Recorre la tabla del 6 y detente antes de pasar la meta.' },
        '$50 = 6 \\times 8 + 2$.')],
    ['La comprobación',
      xpMira('dibujo', 'Toda división se puede **comprobar**: los grupos más lo que sobró devuelven la cantidad inicial.', { dib: prueba, v: { f1: 0, f2: 0, t: '31 ÷ 4', r: '' }, alto: 156 }, [
        ['Dividimos 31 entre 4. Vamos a revisar el resultado.', {}],
        ['Salen 7 para cada uno: cuatro pedazos de 7.', { f1: 1, r: '4 × 7 = 28' }],
        ['Y quedan 3 que no alcanzaron a repartirse.', { f2: 1, r: 'residuo 3' }],
        ['Si juntas todo, vuelven los 31.', { t: '4 × 7 + 3 = 31' }],
        ['La cantidad repartida se llama dividendo.', { r: 'dividendo = divisor × cociente + residuo' }],
        ['Con esa regla también se encuentra un dividendo escondido.', { r: 'arma los grupos y suma lo que sobra' }],
      ], 'Dividendo = divisor × cociente + residuo. Si no da, algo quedó mal.'),
      xpHaz('casillas', 'Encuentra el número que, entre **9**, da **4** y sobra **7**.',
        { filas: [{ tex: '$9 \\times 4$', r: '36' }, { tex: '$\\text{el número}$', r: '43' }], fichas: ['36', '43', '20', '13', '29'], pista: 'Arma primero los grupos completos y después añade lo que sobró.' },
        '$36 + 7 = 43$.')],
    ['Dividir números grandes',
      xpMira('dibujo', 'Los números grandes se reparten **puesto por puesto**: primero las centenas, luego decenas y unidades.', { dib: larga, v: { n: 0, t: '', r: '' }, alto: 198 }, [
        ['Vamos a repartir 648 entre 3 personas.', { r: '6 centenas, 4 decenas y 8 unidades' }],
        ['Centenas: 6 entre 3 da 2 para cada uno y no sobra.', { n: 1 }],
        ['Decenas: 4 entre 3 da 1 y sobra 1 decena.', { n: 2, r: 'esa decena no se pierde' }],
        ['La decena sobrante vale 10 unidades: con las 8 son 18.', { n: 3, r: '18 unidades' }],
        ['18 entre 3 da 6. Leyendo lo que toca: 216.', { t: '648 ÷ 3 = 216' }],
        ['Si en un puesto no alcanza, se escribe 0 y todo pasa al siguiente.', { r: 'ejemplo: 520 ÷ 5 = 104' }],
        ['Al final se comprueba multiplicando el resultado por el divisor.', { r: '216 × 3 = 648' }],
      ], 'Se reparte de izquierda a derecha; lo que sobra se convierte en diez piezas del puesto siguiente.'),
      xpHaz('casillas', 'Divide **525 ÷ 5**, puesto por puesto.',
        { filas: [{ tex: '$\\text{centenas para cada uno}$', r: '1' }, { tex: '$\\text{decenas para cada uno}$', r: '0' }, { tex: '$\\text{resultado}$', r: '105' }], fichas: ['1', '0', '105', '15', '5', '150'], pista: 'Si las decenas no alcanzan para repartir, escribe cero y júntalas con las unidades.' },
        '2 decenas no alcanzan para 5: va un 0 y quedan 25 unidades.')],
    ['Qué hacer con lo que sobra',
      xpMira('dibujo', 'El residuo no siempre se ignora. Lee la pregunta: **34 personas** viajan en carros de **4**.', { dib: carros, v: { c: 0, t: '34 ÷ 4', r: '' }, alto: 176 }, [
        ['Dividimos 34 entre 4: da 8 y sobran 2.', { c: 8, t: '8 y sobran 2' }],
        ['¿Cuántos carros van llenos? Solo 8.', { r: 'carros llenos: 8' }],
        ['¿Cuántos carros se necesitan para que viajen todos? Se pide uno más.', { c: 9, t: '9 carros', r: 'los 2 que sobran también viajan' }],
        ['¿Cuántas personas van en ese último carro? El residuo: 2.', { r: 'respuesta: 2' }],
        ['La cuenta es la misma, pero las respuestas son tres distintas.', { t: '8, 9 o 2' }],
        ['Por eso, antes de responder, vuelve a leer qué te preguntaron.', { r: 'la pregunta decide la respuesta' }],
      ], 'Después de dividir, vuelve a la pregunta: ¿grupos completos, un grupo más o lo que sobra?'),
      xpHaz('casillas', 'Hay **23** fotos y en cada hoja del álbum caben **6**.',
        { filas: [{ tex: '$\\text{hojas llenas}$', r: '3' }, { tex: '$\\text{hojas que se usan}$', r: '4' }, { tex: '$\\text{fotos en la última}$', r: '5' }], fichas: ['3', '4', '5', '6', '17'], pista: 'Divide una sola vez y mira qué quiere saber cada renglón.' },
        '$23 = 6 \\times 3 + 5$: tres llenas, una cuarta con 5 fotos.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los **errores** que más aparecen al dividir.', { dib: errores, v: { m1: '19 ÷ 3: 5 y 4', b1: '19 ÷ 3: 6 y 1', f1: 0, m2: '816 ÷ 8 = 12', b2: '816 ÷ 8 = 102', f2: 0, m3: '6 ÷ 0 = 0', b3: 'no se puede', f3: 0 }, alto: 190 }, [
        ['Error 1: dejar un residuo más grande que el divisor.', { f1: 1 }],
        ['Si sobran 4 y se reparte entre 3, alcanza una vuelta más.', {}],
        ['Error 2: saltarse el cero cuando un puesto no alcanza.', { f2: 1 }],
        ['La decena no alcanza para 8: se escribe 0 y se sigue.', {}],
        ['Error 3: creer que se puede dividir entre cero.', { f3: 1 }],
        ['Repartir entre nadie no tiene sentido: esa división no existe.', {}],
      ], 'Residuo menor que el divisor, no te saltes ceros y nunca se divide entre cero.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$\\text{residuo de 25 ÷ 7}$', r: '4' }, { tex: '$612 \\div 6$', r: '102' }, { tex: '$0 \\div 6$', r: '0' }], fichas: ['4', '11', '102', '12', '0', '6'], pista: 'Deja un residuo pequeño, no olvides el cero del medio y piensa en repartir nada.' },
        'Repartir cero entre 6 sí se puede: a cada uno le toca 0.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una fiesta hay **75** sillas y en cada mesa se sientan **8** personas, una por silla. Arma las mesas.',
        { filas: [{ tex: '$\\text{mesas completas}$', r: '9' }, { tex: '$\\text{sillas que sobran}$', r: '3' }, { tex: '$\\text{mesas para usar todas}$', r: '10' }], fichas: ['9', '3', '10', '8', '11', '67'], pista: 'Divide las sillas entre las de cada mesa y lee bien qué pregunta cada renglón.' },
        '$75 = 8 \\times 9 + 3$: nueve mesas completas y una más para las 3 sillas.')],
  ], 'Repartir o agrupar, cociente y residuo, la comprobación y leer la pregunta: eso es dividir.');
  EXPLORA['ari-operar-4'].practica = {
    'Cociente y residuo': ['op-reparte-platos', 'op-residuos-valen'], 'Agrupar en vez de repartir': ['op-llena-cajas'], 'La comprobación': ['op-arma-igualdad', 'op-numero-escondido'],
    'Dividir números grandes': ['op-division-larga'], 'Qué hacer con lo que sobra': ['op-que-sobra'], 'Ahora sí, un problema': ['op-saltos-resto'],
  };

  // ============================================================================== 5 · el orden de las operaciones
  // Renglones de una cuenta que se van resolviendo: se ven los primeros n.
  const pasos = lineas => (v, K) => {
    const n = R(v.n);
    let h = '';
    lineas.slice(0, n).forEach((l, i) => { h += K.r(60, 12 + i * 34, 220, 28, i === n - 1 ? 'fg' : 'fc', 8) + K.t(170, 32 + i * 34, l, 'b'); });
    const y = Math.max(164, 30 + lineas.length * 34);
    return h + K.t(170, y, v.t, 'ta') + K.t(170, y + 22, v.r, 's tm');
  };
  const caminos = (v, K) => K.t(170, 28, '6 + 2 × 4', 'B ta')
    + K.f(v.a, K.r(18, 52, 146, 78, 'ff', 10) + K.t(91, 80, '6 + 2 = 8', '') + K.t(91, 112, '8 × 4 = 32', ''))
    + K.f(v.b, K.r(176, 52, 146, 78, 'fo', 10) + K.t(249, 80, '2 × 4 = 8', '') + K.t(249, 112, '6 + 8 = 14', ''))
    + K.t(170, 156, v.t, 'b') + K.t(170, 180, v.r, 's tm');
  const cuadrado = (v, K) => {
    const s = R(v.s), x0 = 170 - s * 11;
    let h = '';
    for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) h += K.r(x0 + i * 22 + 1.5, 12 + j * 22 + 1.5, 19, 19, 'fa', 3);
    return h + K.t(170, 142, v.t, 'b ta') + K.t(170, 170, v.r, 's tm');
  };
  const izq = pasos(['24 ÷ 4 × 2', '6 × 2', '12']);

  xpLec('ari-operar-5', [
    ['Desde cero: una cuenta, un resultado',
      xpMira('dibujo', 'Una cuenta con **varias operaciones** puede dar resultados distintos si cada uno la hace a su manera.', { dib: caminos, v: { a: 0, b: 0, t: '', r: '' }, alto: 190 }, [
        ['Mira esta cuenta: tiene una suma y una multiplicación.', { t: '¿cuánto da?' }],
        ['Una persona suma primero y le sale 32.', { a: 1 }],
        ['Otra multiplica primero y le sale 14.', { b: 1 }],
        ['La cuenta es una sola: no puede tener dos resultados.', { t: 'hace falta un acuerdo' }],
        ['El acuerdo mundial: la multiplicación va antes. El correcto es 14.', { a: 0.3, t: '6 + 2 × 4 = 14' }],
        ['Piensa: son 6 sueltos y 2 paquetes de 4.', { r: 'los paquetes se cuentan antes de juntarlos' }],
        ['Las calculadoras científicas siguen ese mismo acuerdo.', { r: 'una sola cuenta, un solo resultado' }],
      ], 'Para que todos obtengan lo mismo hay un orden acordado para hacer las operaciones.'),
      xpHaz('casillas', 'Haz primero la multiplicación.',
        { filas: [{ tex: '$3 + 5 \\times 2$', r: '13' }, { tex: '$4 \\times 2 + 1$', r: '9' }], fichas: ['13', '16', '9', '12'], pista: 'Resuelve el pedazo del signo por, y solo después suma lo que quede.' },
        '$3 + 10 = 13$ y $8 + 1 = 9$.')],
    ['Por y entre van primero',
      xpMira('dibujo', '**Multiplicaciones y divisiones** se resuelven antes que **sumas y restas**. Vamos paso a paso.', { dib: pasos(['18 − 12 ÷ 3 + 5', '18 − 4 + 5', '14 + 5', '19']), v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Esta cuenta tiene resta, división y suma.', { r: 'busca primero por y entre' }],
        ['La división va primero: 12 entre 3 es 4. Lo demás se copia.', { n: 2, t: '12 ÷ 3 = 4' }],
        ['Quedan resta y suma: se hacen de izquierda a derecha.', { n: 3, t: '18 − 4 = 14' }],
        ['Y al final, la suma: el resultado es 19.', { n: 4, t: '14 + 5 = 19' }],
        ['Copiar lo que no toca evita perder números por el camino.', { r: 'una operación por renglón' }],
        ['Antes de calcular, señala con el dedo la operación que va primero.', { r: 'primero se mira, después se calcula' }],
      ], 'Primero × y ÷; después + y −. En cada renglón, una sola operación.'),
      xpHaz('casillas', 'Primero por y entre, después más y menos.',
        { filas: [{ tex: '$20 - 3 \\times 4$', r: '8' }, { tex: '$7 + 16 \\div 8$', r: '9' }], fichas: ['8', '68', '9', '2', '5'], pista: 'Rodea mentalmente la multiplicación o la división y cámbiala por su resultado.' },
        '$20 - 12 = 8$ y $7 + 2 = 9$.')],
    ['Los paréntesis',
      xpMira('dibujo', 'Un **paréntesis** ( ) es un aviso: «**esto se hace primero**», sin importar qué operación tenga adentro.', { dib: pasos(['(6 + 2) × 4', '8 × 4', '32']), v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Los mismos números de antes, ahora con paréntesis.', { r: 'lo de adentro va primero' }],
        ['Primero lo de adentro: 6 más 2 es 8.', { n: 2, t: '6 + 2 = 8' }],
        ['Después se multiplica: 8 por 4 es 32.', { n: 3, t: '8 × 4 = 32' }],
        ['Sin paréntesis daba 14: el paréntesis cambia la historia.', { r: 'son dos cuentas distintas' }],
        ['En la tienda: 20 000 menos (lo del pan más lo de la leche).', { t: 'devuelta = pago − (compras)', r: 'primero se junta la compra' }],
        ['Si hay un paréntesis dentro de otro, empieza por el de más adentro.', { r: 'de adentro hacia afuera' }],
      ], 'Lo que está entre paréntesis se resuelve antes que todo lo demás.'),
      xpHaz('casillas', 'Mira dónde está el paréntesis en cada una.',
        { filas: [{ tex: '$(10 - 4) \\times 3$', r: '18' }, { tex: '$10 - 4 \\times 2$', r: '2' }], fichas: ['18', '2', '12', '30', '16'], pista: 'Con paréntesis, lo de adentro; sin paréntesis, primero la multiplicación.' },
        '$6 \\times 3 = 18$, y $10 - 8 = 2$.')],
    ['Las potencias',
      xpMira('dibujo', 'Una **potencia** es multiplicar un número por sí mismo. El numerito de arriba, el **exponente**, dice cuántas veces.', { dib: cuadrado, v: { s: 1, t: '', r: '' }, alto: 184 }, [
        ['Este cuadrado de lado 1 tiene una baldosa.', { t: '1' }],
        ['Con lado 3 hay 3 filas de 3: son 9.', { s: 3, t: '3 × 3 = 9' }],
        ['En corto se escribe 3 con un 2 arriba: «tres al cuadrado».', { t: '3² = 9', r: 'no es 3 × 2' }],
        ['Con lado 5 son 5 filas de 5: veinticinco.', { s: 5, t: '5² = 5 × 5 = 25', r: '' }],
        ['Si el exponente es 3, van tres veces: 2 por 2 por 2.', { s: 2, t: '2³ = 2 × 2 × 2 = 8', r: 'se lee «dos al cubo»' }],
        ['En el orden, las potencias van después del paréntesis y antes de por.', { r: '3 + 2² = 3 + 4 = 7' }],
        ['El número grande se llama base; el pequeño de arriba, exponente.', { s: 2, t: '2³', r: 'base 2, exponente 3' }],
      ], 'La potencia dice cuántas veces se multiplica un número, y se calcula antes de × y ÷.'),
      xpHaz('casillas', 'Escribe las copias que se multiplican y calcula.',
        { filas: [{ tex: '$6^2$', r: '36' }, { tex: '$10^3$', r: '1 000' }, { tex: '$2 \\times 4^2$', r: '32' }], fichas: ['36', '12', '1 000', '30', '32', '64'], pista: 'El exponente cuenta cuántas veces aparece la base. En la última, la potencia va primero.' },
        '$6 \\times 6$, $10 \\times 10 \\times 10$ y $2 \\times 16$.')],
    ['De izquierda a derecha',
      xpMira('dibujo', 'Cuando hay operaciones **del mismo nivel**, como ÷ y ×, se hacen **de izquierda a derecha**.', { dib: izq, v: { n: 1, t: '', r: '' }, alto: 196 }, [
        ['Aquí hay una división y una multiplicación seguidas.', { r: 'ninguna manda sobre la otra' }],
        ['Se lee como un renglón: primero la de la izquierda.', { t: '24 ÷ 4 = 6' }],
        ['Con ese 6 se hace la multiplicación.', { n: 2, t: '6 × 2' }],
        ['El resultado es 12.', { n: 3, t: '6 × 2 = 12' }],
        ['Si multiplicaras primero saldría 3, que está mal.', { r: '24 ÷ 8 = 3 sería otra cuenta' }],
        ['Con sumas y restas pasa igual: de izquierda a derecha.', { r: '10 − 3 + 2 = 9' }],
        ['Es como leer un renglón: no saltes adelante para hacer lo que te gusta.', { r: 'orden de lectura entre iguales' }],
      ], '× y ÷ valen lo mismo; + y − también. Entre iguales manda el orden de lectura.'),
      xpHaz('casillas', 'Avanza de izquierda a derecha.',
        { filas: [{ tex: '$15 - 6 + 4$', r: '13' }, { tex: '$48 \\div 6 \\times 2$', r: '16' }], fichas: ['13', '5', '16', '4', '25'], pista: 'Haz la operación que aparece primero leyendo y usa ese resultado en la siguiente.' },
        '$9 + 4 = 13$ y $8 \\times 2 = 16$.')],
    ['Paso a paso: un renglón a la vez',
      xpMira('dibujo', 'Para no perderse se escribe **un renglón por paso**: cambia una operación por su resultado y copia lo demás.', { dib: pasos(['30 − 2 × (4 + 1) + 7', '30 − 2 × 5 + 7', '30 − 10 + 7', '20 + 7', '27']), v: { n: 1, t: '', r: '' }, alto: 230 }, [
        ['Esta cuenta mezcla resta, multiplicación, paréntesis y suma.', { r: 'primero busca el paréntesis' }],
        ['Paréntesis: 4 más 1 es 5. Todo lo demás se copia igual.', { n: 2, t: '4 + 1 = 5' }],
        ['Sigue la multiplicación: 2 por 5 son 10.', { n: 3, t: '2 × 5 = 10' }],
        ['Quedan resta y suma. La resta está primero: 30 menos 10.', { n: 4, t: '30 − 10 = 20' }],
        ['Último renglón: 20 más 7. La cuenta vale 27.', { n: 5, t: '20 + 7 = 27' }],
      ], 'Un renglón, una operación. Lo que no se usa se copia exactamente igual.'),
      xpHaz('casillas', 'Calcula **50 − (3 + 5) × 4**, un paso a la vez.',
        { filas: [{ tex: '$\\text{paréntesis}$', r: '8' }, { tex: '$\\text{producto}$', r: '32' }, { tex: '$\\text{resultado}$', r: '18' }], fichas: ['8', '32', '18', '47', '168', '12'], pista: 'Resuelve lo de adentro, después multiplica y deja la resta para el final.' },
        '$50 - 8 \\times 4 = 50 - 32 = 18$.')],
    ['Armar cuentas',
      xpMira('capas', 'Juntemos todas las reglas en **una sola cuenta**: paréntesis, potencia, por y, al final, restas y sumas.', { expr: '40 - 2 * ( 9 - 6 ) ^ 2 + 5' }, [
        ['Primero el paréntesis: 9 menos 6 es 3.', {}, '$9 - 6 = 3$'],
        ['Ahora la potencia: 3 al cuadrado es 9.', {}, '$3^2 = 9$'],
        ['Sigue la multiplicación: 2 por 9 es 18.', {}, '$2 \\times 9 = 18$'],
        ['De izquierda a derecha: 40 menos 18 es 22.', {}, '$40 - 18 = 22$'],
        ['Por último, 22 más 5: el resultado es 27.', {}, '$22 + 5 = 27$'],
      ], 'Paréntesis, potencias, × y ÷, y al final + y −, siempre de izquierda a derecha.'),
      xpHaz('capas', 'Ahora tú. Toca cada operación cuando le corresponda.', { expr: '6 + 3 * ( 8 - 5 ) ^ 2 - 10' },
        'Paréntesis 3, potencia 9, producto 27, y $6 + 27 - 10 = 23$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Los **tres errores** que más cambian un resultado.', { dib: errores, v: { m1: '5 + 5 × 5 = 50', b1: '5 + 25 = 30', f1: 0, m2: '4² = 8', b2: '4² = 16', f2: 0, m3: '9 − 5 + 2 = 2', b3: '4 + 2 = 6', f3: 0 }, alto: 190 }, [
        ['Error 1: calcular de corrido, como se va leyendo.', { f1: 1 }],
        ['La multiplicación va primero: cinco más veinticinco.', {}],
        ['Error 2: multiplicar la base por el exponente.', { f2: 1 }],
        ['Cuatro al cuadrado es 4 por 4, no 4 por 2.', {}],
        ['Error 3: creer que la suma siempre va antes que la resta.', { f3: 1 }],
        ['Valen lo mismo: primero la que está a la izquierda.', {}],
        ['Antes de contestar, repasa el orden de tu cuenta renglón por renglón.', {}],
      ], 'No calcules de corrido, la potencia no es un por, y suma y resta se hacen en el orden en que aparecen.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$8 + 2 \\times 6$', r: '20' }, { tex: '$7^2$', r: '49' }, { tex: '$14 - 8 + 5$', r: '11' }], fichas: ['20', '60', '49', '14', '11', '1'], pista: 'Revisa qué va primero, cuántas veces se repite la base y desde qué lado se avanza.' },
        '$8 + 12 = 20$, $7 \\times 7 = 49$ y $6 + 5 = 11$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En la papelería compras **4** cuadernos de **3 000** y **2** lapiceros de **1 500**, y pagas con **20 000**.',
        { filas: [{ tex: '$4 \\times 3\\,000$', r: '12 000' }, { tex: '$12\\,000 + 2 \\times 1\\,500$', r: '15 000' }, { tex: '$20\\,000 - 15\\,000$', r: '5 000' }], fichas: ['12 000', '15 000', '5 000', '27 000', '7 000', '8 000'], pista: 'Cada producto por separado, después se junta la compra y al final se mira la devuelta.' },
        'La cuenta completa: $20\\,000 - (4 \\times 3\\,000 + 2 \\times 1\\,500) = 5\\,000$.')],
  ], 'El orden es paréntesis, potencias, por y entre, más y menos; entre iguales, de izquierda a derecha.');
  EXPLORA['ari-operar-5'].practica = {
    'De izquierda a derecha': ['op-primero-toca'], 'Los paréntesis': ['parentesis-justo', 'op-signos-recibo'], 'Las potencias': ['op-baldosas-potencia'],
    'Paso a paso: un renglón a la vez': ['op-por-capas'], 'Armar cuentas': ['op-pon-signos', 'op-mismo-valor'], 'Ahora sí, un problema': ['op-tiro-orden'],
  };
}
;
//#archivo js/explora-ari-divisibilidad.js
// Explicaciones del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): desde cero, dibujando cada idea.
// Los ejemplos no son los de los ejercicios ni los del gimnasio.
{
  const R = Math.round, rango = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  // n puntos en filas de c; lo que no completa fila sale en naranja. t arriba, r abajo.
  const filas = (v, K) => {
    const n = R(v.n), c = Math.max(1, R(v.c)), f = Math.ceil(n / c), u = Math.min(24, 300 / c, 108 / f), sobra = n % c;
    return K.t(170, 20, v.t || '', 'ta') + rango(n, i => K.c(170 + (i % c - (c - 1) / 2) * u, 40 + Math.floor(i / c) * u, u * 0.36, i >= n - sobra ? 'fF' : 'fA')).join('') + K.t(170, 172, v.r || '', 'b');
  };
  // Renglones que aparecen uno por uno: v.k dice cuántos van; el último queda resaltado.
  const renglones = l => (v, K) => K.t(170, 20, v.t || '', 'ta') + l.slice(0, R(v.k)).map((s, i) => { const y = 32 + i * 30; return K.r(40, y, 260, 26, i === R(v.k) - 1 ? 'fa' : 'fc', 8) + K.t(170, y + 18, s, ''); }).join('') + K.t(170, 200, v.r || '', 'b tg');
  // Saltos de a en la recta de 0 a max.
  const saltos = (max, cada) => (v, K) => {
    const X = t => 18 + t * 304 / max, n = v.n;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(10, 108, 330, 108, 'lm') + rango(max / cada + 1, i => K.l(X(i * cada), 104, X(i * cada), 112, 'lm') + K.t(X(i * cada), 130, i * cada, 's tm')).join('');
    for (let i = 0; i < n - 0.02; i++) { const f = Math.min(1, n - i); h += K.pl(rango(13, j => [X(v.a * (i + f * j / 12)), 108 - 34 * Math.sin(Math.PI * f * j / 12)]), 'la'); }
    return h + K.c(X(v.a * n), 108, 7, 'fA') + K.t(170, 154, v.r || '', 'b');
  };
  // Errores: lo que está mal (izquierda) y lo correcto (derecha), que aparecen de a uno.
  const errores = l => (v, K) => K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to') + l.map(([m, b], i) => {
    const y = 56 + i * 48;
    return K.f(v[`m${i}`], K.r(10, y - 22, 156, 34, 'ff', 8) + K.t(88, y, m, 's') + K.l(24, y - 5, 152, y - 5, 'lf')) + K.f(v[`b${i}`], K.r(174, y - 22, 156, 34, 'fo', 8) + K.t(252, y, b, 's'));
  }).join('');
  const cerosErr = { m0: 0, b0: 0, m1: 0, b1: 0, m2: 0, b2: 0 };
  const errorEn = (l, texto, momentos, idea) => xpMira('dibujo', texto, { dib: errores(l), v: cerosErr, alto: 180 }, momentos, idea);

  // ============================================================================================= 1 · múltiplos y divisores
  {
    const parejas = (v, K) => K.t(170, 20, 'parejas que multiplican 20', 'ta') + ['1 · 20', '2 · 10', '4 · 5'].slice(0, R(v.k)).map((s, i) => K.r(100, 34 + i * 38, 140, 32, ['fa', 'fg', 'ff'][i], 8) + K.t(170, 56 + i * 38, s, 'b')).join('') + K.t(170, 172, v.m || '', 'b');
    const dos = (v, K) => K.t(170, 20, '3 filas de 8', 's tm') + rango(24, i => K.c(86 + (i % 8) * 24, 44 + Math.floor(i / 8) * 24, 8, 'fa')).join('') + K.f(v.f, K.r(72, 30, 196, 28, 'fn', 14)) + K.t(170, 130, v.a || '', 'b ta') + K.t(170, 162, v.b || '', 'b tg');
    xpLec('ari-divisibilidad-1', [
      ['Desde cero: repartir en filas',
        xpMira('dibujo', 'Empecemos con algo de la cocina: ordenar **huevos** en filas, todas iguales.', { dib: filas, v: { n: 12, c: 12, t: '', r: '' }, alto: 186 }, [
          ['Tienes doce huevos y quieres ordenarlos en filas con la misma cantidad cada una.', { t: '12 huevos' }],
          ['Primero en una sola fila larga: una fila de doce. No queda ninguno suelto.', { t: '1 fila de 12' }],
          ['Ahora en filas de cuatro. Salen tres filas completas y no sobra nada.', { c: 4, t: '3 filas de 4', r: '12 = 3 · 4' }],
          ['El punto · se lee «por»: tres por cuatro es tres veces el cuatro.', {}],
          ['En filas de cinco salen dos filas completas y dos huevos quedan sueltos.', { c: 5, t: 'filas de 5', r: 'sobran 2' }],
          ['Esos huevos que no alcanzan para completar otra fila son el sobrante.', {}],
          ['Repartir sin que sobre nada es repartir **exacto**. De eso trata toda esta lección.', { c: 6, t: '2 filas de 6', r: 'exacto: 12 = 2 · 6' }],
        ], 'Repartir exacto: filas iguales sin que quede nada suelto.'),
        xpHaz('casillas', 'Hay 17 empanadas y en cada plato van 5. ¿Cuántos platos se llenan y cuántas quedan sueltas?',
          { filas: [{ tex: '$\\text{platos llenos}$', r: '3' }, { tex: '$\\text{empanadas sueltas}$', r: '2' }], fichas: ['3', '2', '4', '5'], pista: 'Llena un plato a la vez y mira qué queda cuando ya no alcanza para otro.' },
          'Tres platos usan 15 empanadas y quedan 2: 17 = 3 · 5 + 2.')],
      ['La división exacta',
        xpMira('dibujo', 'Repartir en grupos iguales es **dividir**. Cada número de la división tiene su nombre.', { dib: filas, v: { n: 20, c: 5, t: '', r: '' }, alto: 186 }, [
          ['Dividir se escribe con el signo ÷. Aquí repartimos veinte entre cinco.', { t: '20 ÷ 5' }],
          ['El número que se reparte se llama **dividendo**: aquí es veinte.', { t: 'dividendo: 20' }],
          ['El tamaño de cada fila es el **divisor**: cinco puntos.', { t: 'divisor: 5' }],
          ['Las filas completas que salen son el **cociente**: cuatro.', { t: 'cociente: 4', r: '20 ÷ 5 = 4' }],
          ['Lo que sobra se llama **residuo**. Aquí es cero: la división es exacta.', { t: 'residuo: 0' }],
          ['Con veintitrés puntos sobran tres: el residuo es tres y ya no es exacta.', { n: 23, t: 'residuo: 3', r: '23 = 4 · 5 + 3' }],
          ['Para comprobar, multiplica divisor por cociente y suma el residuo: sale el dividendo.', { r: '5 · 4 + 3 = 23' }],
        ], 'Exacta quiere decir residuo cero. Si sobra algo, no es exacta.'),
        xpHaz('casillas', 'Reparte 38 lápices en cajas de 6. ¿Cuál es el cociente y cuál el residuo?',
          { filas: [{ tex: '$\\text{cociente}$', r: '6' }, { tex: '$\\text{residuo}$', r: '2' }], fichas: ['6', '2', '5', '8', '32'], pista: 'Busca el resultado de la tabla del 6 que más se acerca a 38 sin pasarse.' },
          '6 · 6 = 36 y faltan 2 para 38: cociente 6, residuo 2.')],
      ['Divisor: el que cabe justo',
        xpMira('dibujo', 'Ahora con **baldosas**: veamos en qué filas se pueden acomodar dieciocho.', { dib: filas, v: { n: 18, c: 18, t: '', r: '' }, alto: 186 }, [
          ['Con dieciocho baldosas queremos rectángulos completos, sin partir ni dejar ninguna.', { t: '18 baldosas' }],
          ['En filas de nueve salen dos filas exactas. El nueve cabe justo.', { c: 9, t: 'filas de 9', r: '18 = 2 · 9' }],
          ['En filas de seis salen tres filas exactas. El seis también cabe justo.', { c: 6, t: 'filas de 6', r: '18 = 3 · 6' }],
          ['En filas de cuatro sobran dos baldosas. El cuatro no cabe justo.', { c: 4, t: 'filas de 4', r: 'sobran 2' }],
          ['Un número que cabe justo en otro se llama su **divisor**.', { c: 3, t: 'filas de 3', r: '3 es divisor de 18' }],
          ['Los divisores de dieciocho son uno, dos, tres, seis, nueve y dieciocho.', { c: 6, t: 'divisores de 18', r: '1, 2, 3, 6, 9, 18' }],
        ], 'Divisor de un número: el que lo reparte exacto, con residuo cero.'),
        xpHaz('dibujo', 'Busca filas de más de 1 y menos de 8 en las que 25 baldosas no dejen sobrante.',
          { dib: (v, K) => { const c = R(v.c); return K.t(170, 18, `25 baldosas en filas de ${c}`, 'ta') + rango(25, i => K.c(170 + (i % c - (c - 1) / 2) * 20, 34 + Math.floor(i / c) * 11, 4.8, i >= 25 - 25 % c ? 'fF' : 'fA')).join(''); },
            v: { c: 2 }, cumple: v => v.c === 5, sol: { c: 5 }, alto: 236, manijas: [{ k: 'c', min: 2, max: 7, paso: 1, et: 'baldosas por fila' }],
            pista: 'Prueba cada tamaño de fila y quédate con el que no deje puntos naranja.',
            dice: v => (25 % v.c ? `En filas de ${v.c} sobran ${25 % v.c}.` : 'No sobra nada: ese cabe justo.') }, 'El 5 cabe justo en 25: es uno de sus divisores.')],
      ['Divisores en parejas',
        xpMira('dibujo', '¿Cómo encontrar **todos** los divisores sin olvidar ninguno? Vienen de a dos.', { dib: parejas, v: { k: 0, m: '' }, alto: 186 }, [
          ['Busquemos los divisores de veinte. La idea: cada divisor trae un compañero.', {}],
          ['Empezamos con el uno: uno por veinte es veinte. Primera pareja.', { k: 1 }],
          ['El dos también cabe: dos por diez. Segunda pareja.', { k: 2 }],
          ['El tres no cabe: veinte entre tres deja dos sueltos.', { m: '3 no: sobran 2' }],
          ['El cuatro sí: cuatro por cinco. El cinco ya queda como su compañero.', { k: 3, m: '' }],
          ['Los compañeros ya se encontraron: están todos, seis divisores de veinte.', { m: '1, 2, 4, 5, 10, 20' }],
          ['Este método sirve con cualquier número y no deja ningún divisor por fuera.', {}],
        ], 'Se prueba desde 1 hasta que las parejas se encuentren: cada acierto trae dos.'),
        xpHaz('casillas', 'Cada divisor de 32 tiene compañero. Divide para encontrarlo.',
          { filas: [{ tex: '$32 \\div 1$', r: '32' }, { tex: '$32 \\div 2$', r: '16' }, { tex: '$32 \\div 4$', r: '8' }], fichas: ['32', '16', '8', '12', '6'], pista: 'Pregúntate cuánto hay que multiplicar por el divisor para llegar a 32.' },
          'Las parejas de 32 son 1 y 32, 2 y 16, 4 y 8.')],
      ['Múltiplos: saltos iguales',
        xpMira('dibujo', 'Ahora al revés: salimos del cero y damos **saltos iguales**.', { dib: saltos(40, 5), v: { a: 5, n: 0, t: '', r: '' }, alto: 166 }, [
          ['Una rana sale del cero y siempre salta cinco puestos hacia adelante.', { t: 'saltos de 5' }],
          ['Con un salto cae en cinco. Con dos saltos cae en diez.', { n: 2, r: '5, 10' }],
          ['Tres saltos la dejan en quince y cuatro, en veinte.', { n: 4, r: '5, 10, 15, 20' }],
          ['Cada lugar donde cae es un **múltiplo** de cinco: cinco multiplicado por un número.', { r: '20 = 5 · 4' }],
          ['La lista no se acaba nunca: siempre se puede dar un salto más.', { n: 7, r: '25, 30, 35 …' }],
          ['El cero también es múltiplo: es el lugar de cero saltos.', { n: 0, r: '0 = 5 · 0' }],
        ], 'Múltiplos de 5: 0, 5, 10, 15… Son infinitos.'),
        xpHaz('dibujo', 'Mueve los saltos de 6 hasta caer en el primer múltiplo de 6 que está después del 20.',
          { dib: (v, K) => saltos(42, 6)({ a: 6, n: v.n, t: 'saltos de 6', r: '' }, K), v: { n: 0 }, cumple: v => v.n === 4, sol: { n: 4 }, alto: 214, manijas: [{ k: 'n', min: 0, max: 7, paso: 1, et: 'saltos' }],
            pista: 'Cuenta de seis en seis y detente en la primera vez que pases la marca.',
            dice: v => (v.n * 6 > 20 ? `Caes en ${v.n * 6}.` : `Caes en ${v.n * 6}: todavía no pasas el 20.`) }, '6 · 4 = 24 es el primero que pasa el 20.')],
      ['Dos palabras, una relación',
        xpMira('dibujo', 'Divisor y múltiplo cuentan **la misma relación** desde los dos lados.', { dib: dos, v: { f: 0, a: '', b: '' }, alto: 180 }, [
          ['Mira un rectángulo de tres filas con ocho puntos: son veinticuatro.', { a: '24 = 3 · 8' }],
          ['El ocho cabe justo en veinticuatro: ocho es **divisor** de veinticuatro.', { f: 1, b: '8 es divisor de 24' }],
          ['Visto al revés: veinticuatro se arma repitiendo ocho. Es **múltiplo** de ocho.', { a: '24 es múltiplo de 8' }],
          ['El número pequeño es el que divide; el grande es el múltiplo.', {}],
          ['Con el tres pasa igual: es divisor de veinticuatro.', { f: 0, b: '3 es divisor de 24' }],
          ['Y veinticuatro es múltiplo de tres. Una sola multiplicación da las cuatro frases.', { a: '24 es múltiplo de 3' }],
        ], 'Si 24 = 3 · 8, entonces 3 y 8 dividen a 24, y 24 es múltiplo de ambos.'),
        xpHaz('casillas', 'Como 35 = 5 · 7, completa las dos frases.',
          { filas: [{ tex: '$7 \\text{ es … de } 35$', r: 'divisor' }, { tex: '$35 \\text{ es … de } 7$', r: 'múltiplo' }], fichas: ['divisor', 'múltiplo', 'residuo'], pista: 'El que cabe dentro del otro recibe un nombre; el que se arma repitiendo, el otro.' },
          '7 divide a 35, y 35 es múltiplo de 7.')],
      ['Errores comunes',
        errorEn([['30 divide a 6', '6 divide a 30'], ['7: solo el 7', '7: el 1 y el 7'], ['múltiplos: 7, 14', '7, 14, 21, 28 …']], 'Antes del reto, tres tropiezos que le pasan a casi todo el mundo.', [
          ['Primer error: cambiar los papeles y decir que treinta divide a seis.', { m0: 1 }],
          ['El que divide es el pequeño: seis cabe justo en treinta.', { b0: 1 }],
          ['Segundo error: olvidar el uno o el mismo número al listar divisores.', { m1: 1 }],
          ['El siete tiene dos divisores: el uno y el siete.', { b1: 1 }],
          ['Tercer error: creer que los múltiplos se acaban pronto.', { m2: 1 }],
          ['Los múltiplos siguen sin final. Los divisores sí se pueden contar completos.', { b2: 1 }],
          ['Si dudas, imagina las filas: cuando no sobra nada, ese número es divisor.', {}],
        ], 'El pequeño divide, el 1 y el número cuentan, y los múltiplos no terminan.'),
        xpHaz('rejilla', 'Toca todos los divisores de 10. No olvides los dos que casi siempre se olvidan.',
          { f: 2, c: 5, celda: i => i + 1, meta: [0, 1, 4, 9], cw: 56, pista: 'Un divisor reparte a 10 sin sobrar. Revisa también el primero y el último.' }, 'Los divisores de 10 son 1, 2, 5 y 10.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Hay 40 globos para hacer ramos iguales, sin sobrar, de más de 5 y menos de 10 globos. ¿Cómo quedan?',
          { filas: [{ tex: '$\\text{globos por ramo}$', r: '8' }, { tex: '$\\text{ramos}$', r: '5' }], fichas: ['8', '5', '6', '7', '9', '4'], pista: 'Entre los números permitidos, busca el que cabe justo en 40.' },
          '40 = 5 · 8: cinco ramos de 8 globos, sin que sobre.')],
    ], 'Divisor: cabe justo. Múltiplo: se arma repitiendo. Y la división exacta no deja sobrante.');
    EXPLORA['ari-divisibilidad-1'].practica = { 'La división exacta': ['dv-sobrantes'], 'Divisor: el que cabe justo': ['dv-rectangulos'], 'Divisores en parejas': ['dv-parejas'], 'Múltiplos: saltos iguales': ['dv-primer-multiplo', 'dv-toca-multiplos'], 'Dos palabras, una relación': ['dv-palabras-division'], 'Errores comunes': ['dv-numero-secreto'], 'Ahora sí, un problema': ['dv-rana-salta'] };
  }

  // ============================================================================================= 2 · criterios de divisibilidad
  {
    // Un número como monedas de cien, de diez y de uno.
    const monedas = (v, K) => {
      const c = R(v.c), d = R(v.d), u = R(v.u);
      return K.t(170, 20, v.t || '', 'ta') + K.t(60, 46, 'de 100', 's tm') + K.t(176, 46, 'de 10', 's tm') + K.t(286, 46, 'de 1', 's tm')
        + rango(c, i => K.c(30 + (i % 3) * 30, 70 + Math.floor(i / 3) * 30, 13, v.f >= 1 ? 'fo' : 'fa')).join('')
        + rango(d, i => K.c(146 + (i % 4) * 22, 68 + Math.floor(i / 4) * 22, 9, v.f >= 2 ? 'fo' : 'fg')).join('')
        + rango(u, i => K.c(262 + (i % 4) * 18, 68 + Math.floor(i / 4) * 18, 6, 'fF')).join('') + K.t(170, 176, v.r || '', 'b');
    };
    // Las cifras en casillas, con las que se miran resaltadas.
    const casillas = (v, K) => {
      const s = String(v.n);
      return K.t(170, 22, v.t || '', 'ta') + [...s].map((x, i) => { const cx = 170 + (i - (s.length - 1) / 2) * 50, luz = String(v.luz || '').includes(String(i)); return K.r(cx - 21, 40, 42, 50, luz ? 'fg' : 'fc', 8) + K.t(cx, 75, x, 'B'); }).join('') + K.t(170, 124, v.a || '', 'b ta') + K.t(170, 158, v.r || '', 'b tg');
    };
    const puertas = (v, K) => K.t(170, 20, v.t || '', 'b ta') + [[100, 'puerta del 2', v.d, v.td], [240, 'puerta del 3', v.q, v.tq]].map(([x, n, est, txt]) => { const c = R(est) === 1 ? 'fo' : R(est) === 2 ? 'ff' : 'fc'; return K.r(x - 56, 38, 112, 90, c, 12) + K.t(x, 64, n, 's') + K.t(x, 104, R(est) === 1 ? 'pasa' : R(est) === 2 ? 'no pasa' : '¿?', 'b') + K.t(x, 150, txt || '', 's tm'); }).join('') + K.t(170, 180, v.r || '', 'b tg');
    xpLec('ari-divisibilidad-2', [
      ['Desde cero: saber sin repartir',
        xpMira('dibujo', '¿Se puede saber si algo se reparte exacto **sin hacer la división**? Veámoslo con monedas.', { dib: monedas, v: { c: 0, d: 0, u: 0, f: 0, t: '', r: '' }, alto: 186 }, [
          ['Tienes doscientos treinta y cuatro pesos en monedas de cien, de diez y de uno.', { c: 2, d: 3, u: 4, t: '234 pesos' }],
          ['Quieres saber si puedes partirlos en grupos iguales sin que sobre ni un peso.', {}],
          ['Podrías repartir moneda por moneda, pero existen atajos que ahorran casi todo.', {}],
          ['Un número es **divisible** entre otro cuando la división es exacta: residuo cero.', { r: 'divisible: residuo 0' }],
          ['Los atajos se llaman **criterios de divisibilidad**. Solo miran las cifras del número.', { r: 'criterios' }],
          ['Las **cifras** son los dibujos con que se escribe: en 234 están el 2, 3 y 4.', { r: '2 de cien, 3 de diez, 4 de uno' }],
        ], 'Divisible: se reparte sin sobrar. Los criterios lo averiguan mirando las cifras.'),
        xpHaz('casillas', '¿Cuántas monedas de cada clase hacen 351 pesos usando las menos posibles?',
          { filas: [{ tex: '$\\text{de } 100$', r: '3' }, { tex: '$\\text{de } 10$', r: '5' }, { tex: '$\\text{de } 1$', r: '1' }], fichas: ['3', '5', '1', '35', '0'], pista: 'Cada cifra, de izquierda a derecha, cuenta una clase de moneda.' },
          '351 son 3 cientos, 5 dieces y 1 suelto.')],
      ['La última cifra: 2, 5 y 10',
        xpMira('dibujo', 'Primer atajo: para **2, 5 y 10** solo importan las monedas sueltas.', { dib: monedas, v: { c: 6, d: 4, u: 0, f: 0, t: '640 pesos', r: '' }, alto: 186 }, [
          ['Una moneda de diez se parte exacto entre dos, entre cinco y entre diez.', { f: 0, r: '10 = 2 · 5' }],
          ['Una de cien son diez monedas de diez, así que también se parte exacto.', { f: 2, r: '100 = 10 · 10' }],
          ['Por eso los cientos y los dieces nunca dejan sobrante. Se miran las sueltas.', { f: 2, r: 'mira la última cifra' }],
          ['Entre dos: la última cifra debe ser 0, 2, 4, 6 u 8. Son los pares.', { r: 'entre 2: 0, 2, 4, 6, 8' }],
          ['Entre cinco: la última cifra debe ser cero o cinco.', { r: 'entre 5: 0 o 5' }],
          ['Entre diez: debe terminar en cero. El 640 cumple las tres reglas.', { r: 'entre 10: 0' }],
        ], 'Para 2, 5 y 10 basta la última cifra.'),
        xpHaz('rejilla', 'Marca cada casilla en la que la división sea exacta.',
          { f: 3, c: 3, filas: ['215', '640', '738'], cols: ['÷2', '÷5', '÷10'], meta: [1, 3, 4, 5, 6], cw: 62, pista: 'Mira solo la última cifra de cada número.' }, '215 solo entre 5; 640 entre las tres; 738 solo entre 2.')],
      ['Sumar cifras: 3 y 9',
        xpMira('dibujo', 'Con **3 y 9** la última cifra no alcanza. Miremos qué sobra de cada moneda.', { dib: monedas, v: { c: 3, d: 5, u: 1, f: 0, t: '351 pesos', r: '' }, alto: 186 }, [
          ['Si repartes una moneda de diez en grupos de nueve, sobra un peso.', { r: '10 = 9 + 1' }],
          ['Con cien pasa igual: once grupos de nueve son noventa y nueve, y sobra uno.', { r: '100 = 99 + 1' }],
          ['Entonces cada moneda de cien y cada una de diez deja un solo peso.', { r: 'cada moneda deja 1' }],
          ['En 351 sobran tres, cinco y el peso suelto: se juntan las cifras.', { r: '3 + 5 + 1 = 9' }],
          ['Esos nueve forman otro grupo exacto: 351 es divisible entre nueve.', { r: '9 se reparte: sí' }],
          ['Como nueve son tres grupos de tres, la misma suma sirve para el tres.', { r: 'entre 3: misma suma' }],
        ], 'Entre 3 o 9: la suma de las cifras debe ser divisible entre 3 o entre 9.'),
        xpHaz('casillas', 'Suma las cifras de 8 214 y di cuánto sobra al dividir entre 9 y entre 3.',
          { filas: [{ tex: '$\\text{suma de cifras}$', r: '15' }, { tex: '$\\text{sobra entre } 9$', r: '6' }, { tex: '$\\text{sobra entre } 3$', r: '0' }], fichas: ['15', '6', '0', '9', '3', '12'], pista: 'Primero suma las cuatro cifras; después reparte esa suma.' },
          '8 + 2 + 1 + 4 = 15: entre 9 sobran 6, entre 3 no sobra nada.')],
      ['Las dos últimas: 4',
        xpMira('dibujo', 'Para el **4** hay otro atajo, porque el cien se deja repartir exacto.', { dib: casillas, v: { n: '2316', luz: '', t: '', a: '', r: '' }, alto: 176 }, [
          ['Una moneda de diez no se reparte exacto entre cuatro: sobran dos.', { t: '10 entre 4', a: '10 = 4 · 2 + 2' }],
          ['En cambio cien sí: son veinticinco grupos de cuatro.', { t: '100 entre 4', a: '100 = 4 · 25' }],
          ['Entonces todos los cientos se reparten solos, sin dejar sobrante.', { t: 'los cientos no cuentan' }],
          ['Solo falta mirar las dos últimas cifras, lo que queda sin los cientos.', { luz: '23', a: 'se mira 16' }],
          ['En 2 316 las dos últimas forman dieciséis, que es cuatro veces cuatro.', { r: 'sí es divisible entre 4' }],
          ['En 2 318 forman dieciocho y sobran dos: no se deja entre cuatro.', { n: '2318', a: 'se mira 18', r: 'no es divisible entre 4' }],
        ], 'Entre 4: mira el número que forman las dos últimas cifras.'),
        xpHaz('rejilla', 'Toca los números que son divisibles entre 4.',
          { f: 1, c: 4, celda: i => ['524', '730', '1148', '962'][i], meta: [0, 2], cw: 76, ch: 46, pista: 'Tapa todo menos las dos últimas cifras y revisa si ese número es de la tabla del 4.' }, '24 y 48 son múltiplos de 4; 30 y 62 no.')],
      ['Dos puertas: el 6',
        xpMira('dibujo', 'Como 6 es **2 · 3**, hay que pasar dos puertas, una por cada uno.', { dib: puertas, v: { t: '', d: 0, q: 0, td: '', tq: '', r: '' }, alto: 192 }, [
          ['La puerta del dos mira si el número es par.', { t: '528', td: '¿es par?' }],
          ['La puerta del tres suma las cifras y mira si la suma es de tres.', { tq: '¿la suma es de 3?' }],
          ['El 528 es par y sus cifras suman quince: pasa las dos.', { d: 1, q: 1, td: 'termina en 8', tq: 'suma 15', r: 'divisible entre 6' }],
          ['El 415 es impar: se queda en la primera puerta.', { t: '415', d: 2, q: 0, td: 'termina en 5', tq: '', r: 'no es de 6' }],
          ['El 224 es par, pero sus cifras suman ocho: lo frena la segunda.', { t: '224', d: 1, q: 2, td: 'termina en 4', tq: 'suma 8', r: 'no es de 6' }],
          ['Solo con las dos puertas abiertas el número es divisible entre seis.', { r: 'las dos, o nada' }],
        ], 'Entre 6: par y con suma de cifras divisible entre 3.'),
        xpHaz('rejilla', 'Marca qué puertas pasa cada número.',
          { f: 3, c: 2, filas: ['702', '316', '453'], cols: ['del 2', 'del 3'], meta: [0, 1, 2, 5], cw: 70, pista: 'Para la primera mira el final; para la segunda suma las cifras.' }, '702 pasa las dos; 316 solo la del 2; 453 solo la del 3.')],
      ['El 11: sumar y restar',
        xpMira('dibujo', 'El **11** tiene un atajo curioso: las cifras se toman **una sí y una no**.', { dib: casillas, v: { n: '1364', luz: '', t: '', a: '', r: '' }, alto: 176 }, [
          ['Los lugares se cuentan desde la derecha: primero, segundo, tercero y cuarto.', { t: 'de derecha a izquierda' }],
          ['En 1 364 sumamos el primero y el tercero: cuatro más tres, siete.', { luz: '13', a: '4 + 3 = 7' }],
          ['Luego el segundo y el cuarto: seis más uno, también siete.', { luz: '02', a: '6 + 1 = 7' }],
          ['Se restan las dos sumas. Aquí la diferencia es cero.', { luz: '', a: '7 − 7 = 0' }],
          ['Si la diferencia da cero, once o veintidós, el número es divisible entre once.', { r: '1 364 es divisible entre 11' }],
          ['Funciona porque al diez le falta uno para once y cien deja uno sobre noventa y nueve.', { r: 'los sobrantes se turnan' }],
        ], 'Entre 11: la diferencia de las dos sumas alternas debe ser 0, 11, 22…'),
        xpHaz('casillas', 'Aplica la regla a 5 082, contando los lugares desde la derecha.',
          { filas: [{ tex: '$1.^{\\text{o}} + 3.^{\\text{o}}$', r: '2' }, { tex: '$2.^{\\text{o}} + 4.^{\\text{o}}$', r: '13' }, { tex: '$\\text{diferencia}$', r: '11' }], fichas: ['2', '13', '11', '15', '0'], pista: 'El primer lugar es la cifra de la derecha. Toma de dos en dos.' },
          '2 + 0 = 2 y 8 + 5 = 13: difieren en 11, así que 5 082 es divisible entre 11.')],
      ['Errores comunes',
        errorEn([['13 es de 3', '1 + 3 = 4: no'], ['316 es de 6', 'suma 10: no'], ['314 es de 4', '14 no es de 4']], 'Estos tres tropiezos salen de usar la regla de un número para otro.', [
          ['Primer error: pensar que si termina en tres, es divisible entre tres.', { m0: 1 }],
          ['El trece termina en tres, pero sus cifras suman cuatro: no se deja.', { b0: 1 }],
          ['Segundo error: creer que si termina en seis, es divisible entre seis.', { m1: 1 }],
          ['El 316 es par, pero suma diez: no pasa la puerta del tres.', { b1: 1 }],
          ['Tercer error: para el cuatro, mirar solo la última cifra.', { m2: 1 }],
          ['El 314 termina en cuatro, pero catorce no es de la tabla del cuatro.', { b2: 1 }],
        ], 'Cada divisor tiene su regla: última cifra, dos últimas o suma de cifras.'),
        xpHaz('rejilla', 'Toca solo los números divisibles entre 3.',
          { f: 1, c: 4, celda: i => ['43', '123', '51', '913'][i], meta: [1, 2], cw: 72, ch: 46, pista: 'La última cifra no decide: suma las cifras de cada uno.' }, '123 suma 6 y 51 suma 6: los dos son divisibles entre 3.')],
      ['Ahora sí, un problema',
        xpHaz('fichas', 'Hay 342 sillas. ¿En grupos de qué tamaño se pueden poner sin que sobre ninguna?',
          { slots: [{ x: 92, y: 66, w: 156, h: 72, n: 4, et: 'sirven', ey: -44 }, { x: 256, y: 66, w: 150, h: 72, n: 4, et: 'dejan sobrante', ey: -44 }], fichas: ['2', '4', '5', '9'], meta: [['2', '9'], ['4', '5']], alto: 112, pista: 'Usa la regla de cada uno: final, dos últimas cifras o suma.' },
          '342 es par y suma 9. Pero 42 no es de 4 y no termina en 0 ni en 5.')],
    ], 'Última cifra para 2, 5 y 10; dos últimas para 4; suma para 3 y 9; dos puertas para 6; alternadas para 11.');
    EXPLORA['ari-divisibilidad-2'].practica = { 'La última cifra: 2, 5 y 10': ['tabla-criterios'], 'Sumar cifras: 3 y 9': ['dv-sobras-nueve', 'dv-cifra-hueco'], 'Las dos últimas: 4': ['dv-parte-cien'], 'Dos puertas: el 6': ['dv-dos-puertas', 'dv-odometro'], 'El 11: sumar y restar': ['dv-once-zigzag'], 'Ahora sí, un problema': ['dv-falta-sumar'] };
  }

  // ============================================================================================= 3 · primos y factorización
  {
    const criba = (v, K) => {
      const k = R(v.k), ps = [2, 3, 5];
      return K.t(170, 20, v.t || '', 'ta') + rango(29, i => {
        const n = i + 2, x = 17 + (i % 10) * 34, y = 52 + Math.floor(i / 10) * 40;
        const tachado = ps.slice(0, k).some(q => n !== q && n % q === 0), primo = k >= 4 ? !tachado : ps.slice(0, k).includes(n);
        return (primo ? K.c(x, y, 15, 'fo') : '') + K.t(x, y + 5, n, tachado ? 's tm' : 's') + (tachado ? K.l(x - 10, y + 9, x + 10, y - 9, 'lf') : '');
      }).join('') + K.t(170, 176, v.r || '', 'b tg');
    };
    const parejas36 = renglones(['1 · 36', '2 · 18', '3 · 12', '4 · 9', '6 · 6']);
    // Árbol de 48: se abre en 6 y 8, y cada rama sigue hasta los primos.
    const arbol = (v, K) => {
      const e = R(v.e), n = (x, y, t, primo) => (primo ? K.c(x, y, 14, 'fa') : '') + K.t(x, y + 5, t, 'b'), r = (a, b, c, d) => K.l(a, b + 14, c, d - 15, 'lm');
      let h = n(170, 22, '48');
      if (e >= 1) h += r(160, 22, 100, 70) + r(180, 22, 240, 70) + n(100, 70, 6) + n(240, 70, 8);
      if (e >= 2) h += r(94, 70, 66, 116) + r(106, 70, 134, 116) + n(66, 116, 2, 1) + n(134, 116, 3, 1);
      if (e >= 3) h += r(234, 70, 210, 116) + r(246, 70, 280, 116) + n(210, 116, 2, 1) + n(280, 116, 4);
      if (e >= 4) h += r(274, 116, 256, 160) + r(286, 116, 304, 160) + n(256, 160, 2, 1) + n(304, 160, 2, 1);
      return h + K.t(110, 170, v.r || '', 'b tg');
    };
    const caminos = (v, K) => {
      const fila = (y, a, ps, f) => K.f(f, K.t(30, y + 5, a, 'b', 'start') + ps.map((q, i) => K.r(150 + i * 42, y - 16, 36, 32, q === 2 ? 'fa' : q === 3 ? 'fg' : 'ff', 7) + K.t(168 + i * 42, y + 5, q, 'b')).join(''));
      return K.t(170, 22, '150 por dos caminos', 'ta') + fila(62, '10 · 15', [2, 5, 3, 5], v.a) + fila(106, '6 · 25', [2, 3, 5, 5], v.b) + fila(150, 'ordenados', [2, 3, 5, 5], v.c) + K.t(170, 188, v.r || '', 'b tg');
    };
    xpLec('ari-divisibilidad-3', [
      ['Desde cero: armar rectángulos',
        xpMira('dibujo', 'Empecemos con **sillas**: ¿se pueden poner en varias filas iguales?', { dib: filas, v: { n: 12, c: 12, t: '', r: '' }, alto: 186 }, [
          ['Con sillas puedes armar rectángulos: varias filas, todas con la misma cantidad.', { t: '12 sillas' }],
          ['Con doce se puede de varias formas, por ejemplo tres filas de cuatro.', { c: 4, t: '12 en filas de 4', r: 'rectángulo: sí' }],
          ['Con once sillas pasa algo raro: en filas de dos sobra una.', { n: 11, c: 2, t: '11 en filas de 2', r: 'sobra 1' }],
          ['En filas de tres, de cuatro o de cinco también sobra siempre.', { c: 5, t: '11 en filas de 5', r: 'sobra 1' }],
          ['Solo queda una fila larga de once. No existe otro rectángulo.', { c: 11, t: '11 en 1 fila', r: 'solo una fila' }],
          ['La fila larga, de uno de ancho, siempre se puede armar con cualquier cantidad.', {}],
          ['Poder o no armar un rectángulo separa los números en dos grupos.', { n: 9, c: 3, t: '9 en filas de 3', r: 'dos grupos' }],
        ], 'Algunos números forman rectángulos y otros solo una fila.'),
        xpHaz('dibujo', 'Busca filas de más de 1 y menos de 13 en las que 21 sillas no dejen sobrante.',
          { dib: (v, K) => { const c = R(v.c); return K.t(170, 18, `21 sillas en filas de ${c}`, 'ta') + rango(21, i => K.c(170 + (i % c - (c - 1) / 2) * 20, 34 + Math.floor(i / c) * 11, 4.8, i >= 21 - 21 % c ? 'fF' : 'fA')).join(''); },
            v: { c: 2 }, cumple: v => v.c === 3 || v.c === 7, sol: { c: 7 }, alto: 226, manijas: [{ k: 'c', min: 2, max: 12, paso: 1, et: 'sillas por fila' }],
            pista: 'Busca un tamaño de fila que llene todas las filas, sin puntos naranja.',
            dice: v => (21 % v.c ? `En filas de ${v.c} sobran ${21 % v.c}.` : 'Forman un rectángulo.') }, '21 = 3 · 7: sí se puede armar un rectángulo.')],
      ['Primos y compuestos',
        xpMira('dibujo', 'Esos dos grupos tienen nombre: **primos** y **compuestos**.', { dib: filas, v: { n: 7, c: 7, t: '', r: '' }, alto: 186 }, [
          ['Un número **primo** tiene exactamente dos divisores: el uno y él mismo.', { t: '7 es primo' }],
          ['El siete solo se reparte exacto entre uno y entre siete.', { r: '7 = 1 · 7' }],
          ['Un número **compuesto** tiene más divisores: forma un rectángulo de verdad.', { n: 8, c: 4, t: '8 es compuesto', r: '8 = 2 · 4' }],
          ['El uno es especial: tiene un solo divisor, así que no es primo ni compuesto.', { n: 1, c: 1, t: 'el 1', r: 'ni primo ni compuesto' }],
          ['El dos es primo: solo lo dividen el uno y el dos.', { n: 2, c: 2, t: '2 es primo', r: '2 = 1 · 2' }],
          ['Es el único primo par, porque los demás pares se dejan dividir entre dos.', { n: 10, c: 5, t: '10 es par', r: '10 = 2 · 5' }],
        ], 'Primo: dos divisores. Compuesto: tres o más. El 1: ni lo uno ni lo otro.'),
        xpHaz('rejilla', 'Toca los números primos.',
          { f: 1, c: 5, celda: i => [1, 9, 11, 21, 29][i], meta: [2, 4], cw: 60, ch: 46, pista: 'Busca para cada uno un divisor distinto de 1 y de él mismo.' }, '11 y 29 son primos. 9 = 3 · 3, 21 = 3 · 7 y el 1 no cuenta.')],
      ['La criba',
        xpMira('dibujo', 'Una **criba** es como un colador: quita los compuestos y deja los primos.', { dib: criba, v: { k: 0, t: 'del 2 al 30', r: '' }, alto: 186 }, [
          ['Escribimos los números del dos al treinta para colarlos.', {}],
          ['El dos se queda porque es primo. Tachamos sus demás múltiplos: todos los pares.', { k: 1, t: 'turno del 2' }],
          ['No hace falta tachar con el cuatro: sus múltiplos ya cayeron con el dos.', {}],
          ['El siguiente sin tachar es el tres. Se queda y tacha sus otros múltiplos.', { k: 2, t: 'turno del 3' }],
          ['Ahora el cinco: se queda y tacha el veinticinco, que faltaba.', { k: 3, t: 'turno del 5' }],
          ['Lo que sobrevivió son primos: dos, tres, cinco, siete, once, trece y otros.', { k: 4, t: 'los sobrevivientes', r: 'todos son primos' }],
        ], 'Se tachan los múltiplos de cada primo: los que nunca se tachan son primos.'),
        xpHaz('rejilla', 'Ya pasaron el 2, el 3 y el 5. Si el 7 tampoco divide, es primo. Toca los primos.',
          { f: 2, c: 5, celda: i => 31 + i, meta: [0, 6], cw: 60, pista: 'Descarta los pares, los que terminan en 5, los de suma múltiplo de 3 y los de la tabla del 7.' }, 'Entre 31 y 40 solo son primos el 31 y el 37.')],
      ['Hasta dónde probar',
        xpMira('dibujo', 'Para saber si un número es primo **no hay que probar todos** los divisores.', { dib: parejas36, v: { k: 0, t: 'parejas de 36', r: '' }, alto: 208 }, [
          ['Los divisores vienen en parejas. Estas son las que multiplican treinta y seis.', { k: 2 }],
          ['A medida que uno crece, su compañero se hace más pequeño.', { k: 4 }],
          ['En el seis se encuentran: seis por seis ya da treinta y seis.', { k: 5, r: '6 · 6 = 36' }],
          ['Dos números mayores que seis, multiplicados, se pasan de treinta y seis.', { r: '7 · 7 = 49' }],
          ['Por eso toda pareja tiene un miembro que no pasa de seis.', {}],
          ['Para el 31 probamos 2, 3 y 5. Ninguno divide y 7 · 7 ya se pasa: es primo.', { r: '31 es primo' }],
          ['Así se ahorra mucho trabajo, sobre todo cuando el número es grande.', {}],
        ], 'Basta probar primos mientras el primo por sí mismo no pase del número.'),
        xpHaz('casillas', 'Para saber si 41 es primo, completa hasta dónde hay que probar.',
          { filas: [{ tex: '$\\text{último primo que se prueba}$', r: '5' }, { tex: '$5 \\cdot 5$', r: '25' }, { tex: '$7 \\cdot 7$', r: '49' }], fichas: ['5', '25', '49', '7', '11'], pista: 'Multiplica cada primo por sí mismo y detente antes de pasarte de 41.' },
          '25 no pasa de 41 y 49 sí: se prueban 2, 3 y 5. Ninguno divide.')],
      ['El árbol de factores',
        xpMira('dibujo', '**Factorizar** es escribir un número como multiplicación de primos.', { dib: arbol, v: { e: 0, r: '' }, alto: 184 }, [
          ['Cada número que se multiplica se llama **factor**. Vamos a abrir el cuarenta y ocho.', {}],
          ['Hacemos un árbol: cuarenta y ocho se abre en seis por ocho.', { e: 1 }],
          ['El seis se abre en dos y tres. Son primos: ahí esas ramas se detienen.', { e: 2 }],
          ['El ocho se abre en dos y cuatro.', { e: 3 }],
          ['Y el cuatro vuelve a abrirse en dos y dos.', { e: 4 }],
          ['En las puntas quedan solo primos: cuatro veces el dos y una vez el tres.', { r: '48 = 2·2·2·2·3' }],
          ['Puedes empezar por la rama que quieras: se abre hasta que todo sea primo.', {}],
        ], 'Se abre cada rama hasta que solo queden primos.'),
        xpHaz('casillas', 'Abre el 45 sacando cada vez el primo más pequeño que se pueda.',
          { filas: [{ tex: '$45 \\div 3$', r: '15' }, { tex: '$15 \\div 3$', r: '5' }], fichas: ['15', '5', '9', '3', '45'], pista: 'Divide y mira lo que queda; vuelve a dividir ese resultado.' },
          '45 = 3 · 15 y 15 = 3 · 5: entonces 45 = 3 · 3 · 5.')],
      ['Siempre los mismos ladrillos',
        xpMira('dibujo', '¿Y si abrimos el árbol **de otra manera**? Probemos con el 150.', { dib: caminos, v: { a: 0, b: 0, c: 0, r: '' }, alto: 198 }, [
          ['Primer camino: diez por quince. Salen dos, cinco, tres y cinco.', { a: 1 }],
          ['Segundo camino: seis por veinticinco. Salen dos, tres, cinco y cinco.', { b: 1 }],
          ['Son los mismos primos en otro orden. Cada número tiene un solo juego.', { c: 1 }],
          ['Esos primos son sus ladrillos: con ellos se arman todos sus divisores.', {}],
          ['El quince se arma con tres y cinco, así que divide a 150.', { r: '15 = 3 · 5: sí' }],
          ['El cuatro pide dos veces el dos y solo hay uno: no lo divide.', { r: '4 = 2 · 2: no' }],
        ], 'Un número divide a otro si todos sus ladrillos están en el otro.'),
        xpHaz('fichas', 'Arma el 70 con tres ladrillos primos, en cualquier orden.',
          { slots: [0, 1, 2].map(i => ({ x: 120 + i * 74, y: 56, w: 56 })), fichas: ['2', '5', '7', '10', '14', '35'], cumple: q => q.map(l => l[0]).sort().join() === '2,5,7', sol: ['2', '5', '7'], alto: 90,
            fondo: K => K.t(76, 61, '70 =', 'b', 'end') + K.t(157, 61, '·', 'b') + K.t(231, 61, '·', 'b'), pista: 'Solo valen primos: 10, 14 y 35 todavía se pueden abrir.' }, '70 = 2 · 5 · 7.')],
      ['Errores comunes',
        errorEn([['el 1 es primo', '1: un solo divisor'], ['9 impar: primo', '9 = 3 · 3'], ['60 = 4 · 15', '2 · 2 · 3 · 5']], 'Tres tropiezos típicos con los primos.', [
          ['Primer error: contar el uno entre los primos.', { m0: 1 }],
          ['El uno tiene un solo divisor, y un primo necesita dos.', { b0: 1 }],
          ['Segundo error: creer que todo impar es primo.', { m1: 1 }],
          ['El nueve es impar y aun así es tres por tres.', { b1: 1 }],
          ['Tercer error: dejar el árbol a medias, con factores compuestos.', { m2: 1 }],
          ['Hay que seguir hasta que todos los factores sean primos.', { b2: 1 }],
        ], 'El 1 no es primo, impar no basta y el árbol termina solo en primos.'),
        xpHaz('casillas', 'Completa: 63 se arma con un primo repetido dos veces y otro primo.',
          { filas: [{ tex: '$\\text{primo repetido}$', r: '3' }, { tex: '$\\text{el otro primo}$', r: '7' }], fichas: ['3', '2', '7', '9', '21'], pista: 'Empieza dividiendo 63 entre el primo más pequeño que se pueda.' },
          '63 = 3 · 3 · 7.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'La clave de una caja es el número 2 · 3 · 3 · 11. Halla el número y su mayor divisor distinto de él.',
          { filas: [{ tex: '$\\text{el número}$', r: '198' }, { tex: '$\\text{mayor divisor distinto}$', r: '99' }], fichas: ['198', '99', '66', '19', '396'], pista: 'Multiplica los ladrillos. Para el mayor divisor, quita un solo ladrillo: el más pequeño.' },
          '2 · 3 · 3 · 11 = 198; sin el 2 queda 99, su mayor divisor distinto.')],
    ], 'Primos: los ladrillos. Cada número se arma con un solo juego de ellos.');
    EXPLORA['ari-divisibilidad-3'].practica = { 'Primos y compuestos': ['toca-primos'], 'La criba': ['dv-criba'], 'Hasta dónde probar': ['dv-hasta-raiz'], 'El árbol de factores': ['arbol-primos', 'dv-dos-caminos'], 'Siempre los mismos ladrillos': ['dv-ladrillos', 'dv-quien-divide'], 'Ahora sí, un problema': ['dv-torre-factores'] };
  }

  // ============================================================================================= 4 · máximo común divisor
  {
    // Dos cintas de a y b centímetros cortadas en trozos de s.
    const cintas = (v, K) => {
      const u = 280 / Math.max(v.a, v.b), s = R(v.s);
      return K.t(170, 20, v.t || '', 'ta') + [v.a, v.b].map((n, i) => {
        const y = 52 + i * 54;
        return K.t(30, y - 7, `${n} cm`, 's tm', 'start') + K.r(30, y, n * u, 24, i ? 'fg' : 'fa', 3) + (s ? rango(Math.floor(n / s), j => K.l(30 + (j + 1) * s * u, y - 3, 30 + (j + 1) * s * u, y + 27, 'gr')).join('') + (n % s ? K.r(30 + (n - n % s) * u, y, (n % s) * u, 24, 'ff', 2) : '') : '');
      }).join('') + K.t(170, 172, v.r || '', 'b');
    };
    // Dos listas de divisores; con v.e = 3 se encienden los comunes y con 4 el mayor.
    const listas = (a, b) => (v, K) => {
      const e = R(v.e), div = n => rango(n, i => i + 1).filter(d => n % d === 0), A = div(a), B = div(b);
      const paso = Math.min(46, 266 / (Math.max(A.length, B.length) - 1));
      const fila = (l, n, otra, y) => K.t(28, y + 5, n, 'b ta') + l.map((d, i) => { const x = 66 + i * paso, com = otra.includes(d), top = Math.max(...l.filter(q => otra.includes(q))); return K.r(x - paso / 2 + 2, y - 16, paso - 4, 32, e >= 4 && d === top ? 'fo' : e >= 3 && com ? 'fg' : 'fc', 8) + K.t(x, y + 5, d, ''); }).join('');
      return K.t(170, 20, v.t || '', 's tm') + (e >= 1 ? fila(A, a, B, 56) : '') + (e >= 2 ? fila(B, b, A, 104) : '') + K.t(170, 158, v.r || '', 'b tg');
    };
    const ladrillos = (v, K) => {
      const fila = (y, n, ps, marca) => K.t(66, y + 5, `${n} =`, 'b', 'end') + ps.map((q, i) => K.r(84 + i * 52, y - 18, 44, 36, v.m >= 1 && marca.includes(i) ? 'fo' : 'fc', 8) + K.t(106 + i * 52, y + 5, q, 'b')).join('');
      return K.t(170, 20, v.t || '', 'ta') + fila(58, 50, [2, 5, 5], [0, 1]) + fila(108, 70, [2, 5, 7], [0, 1]) + K.t(170, 162, v.r || '', 'b tg');
    };
    const euclides = (v, K) => {
      const u = 11, x0 = 38, y0 = 30, e = R(v.e), q = [[0, 0, 10], [10, 0, 10], [20, 0, 4], [20, 4, 4], [20, 8, 2], [22, 8, 2]];
      return K.t(170, 20, '24 por 10', 's tm') + K.r(x0, y0, 24 * u, 10 * u, 'fc', 0) + q.slice(0, e).map(([x, y, s]) => K.r(x0 + x * u, y0 + y * u, s * u, s * u, s === 10 ? 'fa' : s === 4 ? 'fg' : 'ff', 0) + K.t(x0 + (x + s / 2) * u, y0 + (y + s / 2) * u + 5, s, 's')).join('') + K.t(170, 170, v.r || '', 'b tg');
    };
    xpLec('ari-divisibilidad-4', [
      ['Desde cero: trozos iguales',
        xpMira('dibujo', 'Imagina **dos cintas** que quieres cortar en pedazos del mismo largo.', { dib: cintas, v: { a: 20, b: 32, s: 0, t: '', r: '' }, alto: 186 }, [
          ['Tienes una cinta de veinte centímetros y otra de treinta y dos.', { t: 'dos cintas' }],
          ['Quieres cortarlas en trozos del mismo largo, sin botar ni un pedacito.', {}],
          ['Con trozos de cinco, la primera queda exacta, pero a la segunda le sobran dos.', { s: 5, t: 'trozos de 5', r: 'sobran 2' }],
          ['Con trozos de dos, las dos quedan exactas: salen muchos pedazos cortos.', { s: 2, t: 'trozos de 2', r: 'sin sobrantes' }],
          ['Con trozos de cuatro también quedan exactas, y son más largos.', { s: 4, t: 'trozos de 4', r: 'sin sobrantes' }],
          ['Un largo sirve cuando no queda ningún pedazo suelto en ninguna de las cintas.', {}],
          ['Hallar el trozo más largo que sirve a las dos es el tema de hoy.', { t: '¿el más largo?' }],
        ], 'El trozo tiene que caber justo en las dos medidas.'),
        xpHaz('dibujo', 'Busca un largo mayor que 2 que corte exactas una cinta de 14 cm y otra de 21 cm.',
          { dib: (v, K) => cintas({ a: 14, b: 21, s: v.s, t: `trozos de ${R(v.s)}`, r: '' }, K), v: { s: 3 }, cumple: v => v.s === 7, sol: { s: 7 }, alto: 220, manijas: [{ k: 's', min: 3, max: 10, paso: 1, et: 'largo del trozo' }],
            pista: 'El largo tiene que ser divisor de las dos medidas a la vez.',
            dice: v => (14 % v.s || 21 % v.s ? 'A una de las cintas le sobra un pedazo.' : 'Las dos quedan exactas.') }, '7 cabe 2 veces en 14 y 3 veces en 21.')],
      ['Divisores comunes',
        xpMira('dibujo', 'El largo que corta una cinta sin sobrar es un **divisor** de su medida.', { dib: listas(20, 32), v: { e: 0, t: '', r: '' }, alto: 172 }, [
          ['Para cortar la cinta de veinte sin sobrar, el largo debe dividir a veinte.', { t: 'divisores' }],
          ['Estos son los divisores de veinte: uno, dos, cuatro, cinco, diez y veinte.', { e: 1 }],
          ['Y estos los de treinta y dos: uno, dos, cuatro, ocho, dieciséis y treinta y dos.', { e: 2 }],
          ['Los que aparecen en las dos listas se llaman **divisores comunes**.', { e: 3, r: 'comunes: 1, 2 y 4' }],
          ['Común quiere decir de ambos: cortan exacto las dos cintas.', {}],
          ['El cinco divide a veinte, pero no a treinta y dos: no es común.', { r: '5 no es común' }],
          ['Toda pareja de números comparte, como mínimo, el uno como divisor.', {}],
        ], 'Divisor común: el que divide a los dos números a la vez.'),
        xpHaz('rejilla', 'Toca los divisores comunes de 12 y 18.',
          { f: 1, c: 6, celda: i => [1, 2, 3, 4, 6, 9][i], meta: [0, 1, 2, 4], cw: 52, ch: 46, pista: 'Cada uno debe repartir exacto el 12 y también el 18.' }, '1, 2, 3 y 6 dividen a los dos.')],
      ['El mayor de todos',
        xpMira('dibujo', 'De todos los comunes, el **más grande** es el que más nos sirve.', { dib: listas(28, 42), v: { e: 2, t: '28 y 42', r: '' }, alto: 172 }, [
          ['Miremos los divisores de veintiocho y de cuarenta y dos.', {}],
          ['Los comunes son uno, dos, siete y catorce.', { e: 3, r: 'comunes: 1, 2, 7, 14' }],
          ['El mayor se llama **máximo común divisor**, y se escribe MCD.', { e: 4, r: 'MCD = 14' }],
          ['Máximo es el más grande; común, de los dos; divisor, que cabe justo.', {}],
          ['Sirve para repartir veintiocho niñas y cuarenta y dos niños en equipos iguales.', { t: '28 niñas y 42 niños' }],
          ['Salen catorce equipos, cada uno con dos niñas y tres niños.', { r: '14 equipos: 2 y 3' }],
        ], 'MCD: el mayor número que divide a los dos. Reparte en la mayor cantidad de grupos.'),
        xpHaz('casillas', 'Con 30 rosas y 45 claveles se arma la mayor cantidad de ramos iguales.',
          { filas: [{ tex: '$\\text{ramos}$', r: '15' }, { tex: '$\\text{rosas por ramo}$', r: '2' }, { tex: '$\\text{claveles por ramo}$', r: '3' }], fichas: ['15', '2', '3', '5', '9', '75'], pista: 'Busca el mayor divisor que 30 y 45 comparten y luego reparte.' },
          'MCD(30, 45) = 15: quince ramos con 2 rosas y 3 claveles.')],
      ['Con factores primos',
        xpMira('dibujo', 'Con números grandes, hacer listas cansa. Usemos los **ladrillos primos**.', { dib: ladrillos, v: { m: 0, t: '', r: '' }, alto: 176 }, [
          ['Cincuenta es dos por cinco por cinco.', { t: 'ladrillos' }],
          ['Setenta es dos por cinco por siete.', {}],
          ['Emparejamos los primos que están en los dos: un dos y un cinco.', { m: 1, t: 'parejas' }],
          ['El segundo cinco de cincuenta no tiene pareja en setenta: no se toma.', {}],
          ['El MCD es el producto de las parejas: dos por cinco, o sea diez.', { r: 'MCD = 2 · 5 = 10' }],
          ['Si no se pudiera emparejar ningún primo, el MCD sería uno.', { r: 'sin parejas: 1' }],
          ['Sale lo mismo que haciendo las dos listas de divisores, con menos trabajo.', {}],
        ], 'MCD: multiplica los primos que se pueden emparejar entre los dos números.'),
        xpHaz('casillas', 'Se sabe que 44 = 2 · 2 · 11 y que 66 = 2 · 3 · 11. Completa.',
          { filas: [{ tex: '$\\text{primo menor compartido}$', r: '2' }, { tex: '$\\text{primo mayor compartido}$', r: '11' }, { tex: '$\\text{MCD}$', r: '22' }], fichas: ['2', '11', '22', '3', '44', '4'], pista: 'Empareja uno a uno los primos que se repiten en las dos multiplicaciones.' },
          'Se comparten un 2 y un 11: el MCD es 22.')],
      ['El atajo de los cuadrados',
        xpMira('dibujo', 'Hay un atajo muy antiguo: cortar **cuadrados** lo más grandes posible.', { dib: euclides, v: { e: 0, r: '' }, alto: 182 }, [
          ['Tomamos un rectángulo de veinticuatro por diez y buscamos el MCD de esos números.', {}],
          ['Caben dos cuadrados de lado diez.', { e: 2, r: '24 − 20 = 4' }],
          ['Sobra una franja de cuatro por diez. Ahí hacemos lo mismo.', {}],
          ['Caben dos cuadrados de lado cuatro y queda un pedazo de cuatro por dos.', { e: 4, r: '10 − 8 = 2' }],
          ['En ese pedazo caben dos cuadrados de lado dos y no sobra nada.', { e: 6, r: 'sobra 0' }],
          ['El lado del último cuadrado es el MCD: dos.', { r: 'MCD(24, 10) = 2' }],
        ], 'Corta, mira lo que sobra y repite. El último lado que cierra exacto es el MCD.'),
        xpHaz('casillas', 'En un rectángulo de 44 × 16 cortas cuadrados de lado 16. Sigue el atajo.',
          { filas: [{ tex: '$\\text{cuadrados de } 16$', r: '2' }, { tex: '$\\text{ancho que sobra}$', r: '12' }, { tex: '$\\text{MCD}$', r: '4' }], fichas: ['2', '12', '4', '3', '8', '28'], pista: 'Resta lo que ocupan los cuadrados y repite con la franja que queda.' },
          '44 − 32 = 12; 16 − 12 = 4; y el 4 cabe exacto en 12: MCD 4.')],
      ['Primos entre sí',
        xpMira('dibujo', 'A veces dos números **no comparten nada** más que el uno.', { dib: listas(9, 10), v: { e: 0, t: '9 y 10', r: '' }, alto: 172 }, [
          ['Los divisores de nueve son uno, tres y nueve.', { e: 1 }],
          ['Los de diez son uno, dos, cinco y diez.', { e: 2 }],
          ['Solo coinciden en el uno: su MCD es uno.', { e: 3, r: 'MCD = 1' }],
          ['Dos números así se llaman **primos entre sí**.', { r: 'primos entre sí' }],
          ['Ojo: no hace falta que sean primos. El nueve y el diez son compuestos.', {}],
          ['Si compartieran un divisor mayor que uno, ya no serían primos entre sí.', {}],
          ['Con nueve lápices y diez borradores solo se puede armar una bolsa con todo.', {}],
        ], 'Primos entre sí: su máximo común divisor es 1.'),
        xpHaz('rejilla', 'Toca las parejas de números primos entre sí.',
          { f: 2, c: 2, celda: i => ['4 y 9', '6 y 15', '7 y 12', '12 y 20'][i], meta: [0, 2], cw: 110, ch: 46, pista: 'Si encuentras un número mayor que 1 que divida a los dos, esa pareja no va.' }, '4 y 9, y 7 y 12, solo comparten el 1.')],
      ['Errores comunes',
        errorEn([['MCD(8, 12) = 24', 'es 4'], ['MCD(12, 18) = 2', 'hay mayor: 6'], ['MCD(5, 20) = 20', 'es 5']], 'Tres tropiezos al calcular el máximo común divisor.', [
          ['Primer error: dar un número más grande que los dos de partida.', { m0: 1 }],
          ['Un divisor nunca supera al número: el MCD de ocho y doce es cuatro.', { b0: 1 }],
          ['Segundo error: quedarse con el primer divisor común que aparece.', { m1: 1 }],
          ['El dos sirve, pero el seis también y es mayor.', { b1: 1 }],
          ['Tercer error: tomar el número mayor sin revisar si divide al otro.', { m2: 1 }],
          ['El veinte no cabe en cinco: el máximo común divisor es cinco.', { b2: 1 }],
        ], 'El MCD no pasa del menor de los dos y debe ser el mayor de los comunes.'),
        xpHaz('casillas', 'Halla cada máximo común divisor.',
          { filas: [{ tex: '$\\text{MCD}(10, 25)$', r: '5' }, { tex: '$\\text{MCD}(9, 16)$', r: '1' }, { tex: '$\\text{MCD}(15, 45)$', r: '15' }], fichas: ['5', '1', '15', '50', '3', '45'], pista: 'Prueba si el menor divide al mayor; si no, baja por sus divisores.' },
          '5; 1, porque no comparten nada; y 15, porque divide a 45.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Hay tablas de 80 cm y 120 cm. Se cortan en trozos iguales, lo más largos posible, sin sobrar.',
          { filas: [{ tex: '$\\text{largo de cada trozo}$', r: '40' }, { tex: '$\\text{trozos en total}$', r: '5' }], fichas: ['40', '5', '20', '10', '200'], pista: 'El largo es el mayor divisor común; luego cuenta cuántos salen de cada tabla.' },
          'MCD(80, 120) = 40: salen 2 y 3 trozos, 5 en total.')],
    ], 'El MCD es el trozo más grande que cabe justo en los dos.');
    EXPLORA['ari-divisibilidad-4'].practica = { 'Divisores comunes': ['dv-comunes'], 'El mayor de todos': ['baldosa-mayor', 'dv-bolsas'], 'Con factores primos': ['dv-venn-primos'], 'El atajo de los cuadrados': ['dv-cuadrados-euclides'], 'Primos entre sí': ['dv-primos-entre-si'], 'Errores comunes': ['dv-reparte-trozos'], 'Ahora sí, un problema': ['dv-corta-cinta'] };
  }

  // ============================================================================================= 5 · mínimo común múltiplo
  {
    // Dos cosas que se repiten cada a y cada b minutos, hasta el minuto v.t.
    const ritmos = (v, K) => {
      const X = s => 30 + s * 10;
      return K.t(170, 20, v.t1 || '', 'ta') + [[2, 'campana: cada 2', 'fA'], [3, 'timbre: cada 3', 'fG']].map(([n, et, c], i) => {
        const y = 62 + i * 50;
        return K.t(30, y - 14, et, 's tm', 'start') + K.l(X(0), y, X(28), y, 'lm') + rango(Math.floor(v.t / n) + 1, j => K.c(X(j * n), y, 6, c)).join('');
      }).join('') + rango(5, i => K.t(X(i * 6), 138, i * 6, 's tm')).join('') + K.t(170, 168, v.r || '', 'b');
    };
    // Dos listas de múltiplos; con v.e = 3 se encienden los comunes y con 4 el primero.
    const listas = (a, b, n, m) => (v, K) => {
      const e = R(v.e), A = rango(n, i => a * (i + 1)), B = rango(m, i => b * (i + 1));
      const fila = (l, q, otro, y) => K.t(30, y + 5, `de ${q}`, 's ta', 'start') + l.map((x, i) => { const cx = 90 + (i % 5) * 52, cy = y + Math.floor(i / 5) * 34, com = x % otro === 0, primero = com && !l.slice(0, i).some(z => z % otro === 0); return K.r(cx - 22, cy - 15, 44, 30, e >= 4 && primero ? 'fo' : e >= 3 && com ? 'fg' : 'fc', 8) + K.t(cx, cy + 5, x, 's'); }).join('');
      return K.t(170, 20, v.t || '', 's tm') + (e >= 1 ? fila(A, a, b, 46) : '') + (e >= 2 ? fila(B, b, a, 46 + Math.ceil(n / 5) * 34 + 8) : '') + K.t(170, 186, v.r || '', 'b tg');
    };
    const juntos = (v, K) => {
      const fila = (y, n, ps, f) => K.f(f, K.t(76, y + 5, n, 'b', 'end') + ps.map((q, i) => (q ? K.r(92 + i * 52, y - 17, 44, 34, f >= 1 && n === 'MCM' ? 'fo' : 'fc', 8) + K.t(114 + i * 52, y + 5, q, 'b') : '')).join(''));
      return K.t(170, 20, v.t || '', 'ta') + fila(54, '18 =', [2, 3, 3, 0], 1) + fila(98, '30 =', [2, 3, 0, 5], 1) + fila(146, 'MCM', [v.a >= 1 ? 2 : 0, v.b >= 1 ? 3 : 0, v.b >= 1 ? 3 : 0, v.c >= 1 ? 5 : 0], 1) + K.t(170, 188, v.r || '', 'b tg');
    };
    const balanza = (v, K) => K.t(170, 22, '6 y 10', 'ta') + K.f(v.a, K.r(30, 50, 120, 50, 'fa', 10) + K.t(90, 82, '6 · 10', 'b') + K.t(90, 128, 'los números', 's tm')) + K.f(v.b, K.r(190, 50, 120, 50, 'fg', 10) + K.t(250, 82, '2 · 30', 'b') + K.t(250, 128, 'MCD · MCM', 's tm')) + K.f(v.c, K.t(170, 82, '=', 'B to')) + K.t(170, 168, v.r || '', 'b tg');
    const preguntas = (v, K) => K.f(v.a, K.r(14, 24, 150, 118, 'fa', 12) + K.t(89, 52, 'PARTIR', 'b') + K.t(89, 82, 'cortar', 's') + K.t(89, 104, 'repartir en grupos', 's') + K.t(89, 130, 'MCD', 'b ta')) + K.f(v.b, K.r(176, 24, 150, 118, 'fg', 12) + K.t(251, 52, 'JUNTAR', 'b') + K.t(251, 82, 'volver a coincidir', 's') + K.t(251, 104, 'emparejar alturas', 's') + K.t(251, 130, 'MCM', 'b tg')) + K.t(170, 172, v.r || '', 'ta');
    xpLec('ari-divisibilidad-5', [
      ['Desde cero: cosas que se repiten',
        xpMira('dibujo', 'Muchas cosas **se repiten** cada cierto tiempo: el bus, el semáforo, una alarma.', { dib: ritmos, v: { t: 0, t1: '', r: '' }, alto: 182 }, [
          ['Una campana suena cada dos minutos y un timbre cada tres.', { t1: 'dos ritmos' }],
          ['Un ritmo es algo que se repite cada cierta cantidad de tiempo, siempre igual.', {}],
          ['Los dos suenan juntos en el minuto cero, cuando empiezan.', { r: 'salen juntos' }],
          ['La campana vuelve en los minutos dos, cuatro y seis. El timbre, en tres y seis.', { t: 6, r: '' }],
          ['En el minuto seis suenan a la vez. Eso es **coincidir**.', { r: 'coinciden en 6' }],
          ['Siguen cada uno a su paso y vuelven a juntarse en el doce.', { t: 12, r: 'otra vez en 12' }],
          ['Y después en el dieciocho y en el veinticuatro: cada seis minutos.', { t: 24, r: '6, 12, 18, 24' }],
        ], 'Dos ritmos que salen juntos vuelven a coincidir cada cierto tiempo.'),
        xpHaz('dibujo', 'Un faro enciende cada 4 s y otro cada 5 s. Busca la primera vez que coinciden después de salir.',
          { dib: (v, K) => { const X = s => 30 + s * 11.6, t = R(v.t); return K.t(170, 20, `segundo ${t}`, 'ta') + [[4, 'cada 4 s', 'fA'], [5, 'cada 5 s', 'fG']].map(([n, et, c], i) => { const y = 62 + i * 50; return K.t(30, y - 14, et, 's tm', 'start') + K.l(30, y, X(24), y, 'lm') + rango(Math.floor(t / n), j => K.c(X((j + 1) * n), y, 6, c)).join(''); }).join(''); },
            v: { t: 1 }, cumple: v => v.t === 20, sol: { t: 20 }, alto: 200, manijas: [{ k: 't', min: 1, max: 24, paso: 1, et: 'tiempo' }],
            pista: 'El segundo debe estar en la tabla de los dos faros.',
            dice: v => (v.t % 4 || v.t % 5 ? 'En ese segundo no encienden los dos.' : 'Encienden los dos a la vez.') }, 'El 20 es el primero que está en las dos listas.')],
      ['Múltiplos comunes',
        xpMira('dibujo', 'Los momentos de cada ritmo son sus **múltiplos**.', { dib: listas(6, 10, 10, 6), v: { e: 0, t: '', r: '' }, alto: 200 }, [
          ['Algo que pasa cada seis minutos ocurre en los múltiplos de seis.', { t: 'dos listas' }],
          ['Son seis, doce, dieciocho, veinticuatro, treinta y así, sin final.', { e: 1 }],
          ['Algo cada diez minutos ocurre en diez, veinte, treinta, cuarenta y siguen.', { e: 2 }],
          ['Los que aparecen en las dos listas son los **múltiplos comunes**.', { e: 3, r: '30 y 60' }],
          ['Después vendrán noventa, ciento veinte y muchos más.', { r: '30, 60, 90 …' }],
          ['Como las listas no terminan, los múltiplos comunes son infinitos.', {}],
        ], 'Múltiplo común: está en la lista de los dos números.'),
        xpHaz('rejilla', 'Toca los múltiplos comunes de 5 y 7.',
          { f: 1, c: 6, celda: i => [14, 35, 50, 70, 85, 105][i], meta: [1, 3, 5], cw: 52, ch: 46, pista: 'Cada número marcado debe repartirse exacto entre 5 y también entre 7.' }, '35, 70 y 105 son de las dos tablas.')],
      ['El mínimo común múltiplo',
        xpMira('dibujo', 'Entre todos los comunes, hay uno que llega **primero**.', { dib: listas(12, 9, 5, 5), v: { e: 0, t: '12 y 9', r: '' }, alto: 200 }, [
          ['Se llama **mínimo común múltiplo** y se escribe MCM. Mínimo es el menor.', {}],
          ['Para hallarlo recorremos los múltiplos del mayor, que avanzan más rápido.', { e: 1 }],
          ['Miramos los de nueve: nueve, dieciocho, veintisiete, treinta y seis.', { e: 2 }],
          ['El doce y el veinticuatro no están en la lista del nueve. El treinta y seis sí.', { e: 3, r: '36 es común' }],
          ['Es el primero que comparten: el MCM de doce y nueve es treinta y seis.', { e: 4, r: 'MCM = 36' }],
          ['El cero está en todas las listas, pero no se cuenta: ahí apenas empiezan.', {}],
          ['Probar con los múltiplos del mayor ahorra pasos, porque esa lista avanza rápido.', {}],
        ], 'MCM: el menor múltiplo común mayor que cero.'),
        xpHaz('casillas', 'Recorre los múltiplos de 15 hasta hallar el primero que también sea de 6.',
          { filas: [{ tex: '$\\text{MCM}(6, 15)$', r: '30' }, { tex: '$\\text{vueltas de } 6$', r: '5' }, { tex: '$\\text{vueltas de } 15$', r: '2' }], fichas: ['30', '5', '2', '90', '15', '3'], pista: 'Escribe 15, 30, 45… y pregunta cuál se reparte exacto entre 6.' },
          '30 es el primero: 5 veces 6 y 2 veces 15.')],
      ['Con factores primos',
        xpMira('dibujo', 'También sale con **ladrillos**: el MCM debe contener a los dos números.', { dib: juntos, v: { t: '', a: 0, b: 0, c: 0, r: '' }, alto: 200 }, [
          ['Dieciocho es dos por tres por tres; treinta es dos por tres por cinco.', { t: '18 y 30' }],
          ['Los dos usan un dos: en el MCM basta con uno.', { a: 1 }],
          ['Del tres tomamos dos ladrillos, la mayor cantidad que alguno necesita.', { b: 1 }],
          ['El cinco solo lo pide el treinta, pero también tiene que entrar.', { c: 1 }],
          ['Queda dos por tres por tres por cinco: noventa.', { r: 'MCM = 90' }],
          ['Para el MCD se toma, en cambio, lo que se repite en ambos: dos por tres.', { r: 'MCD = 6' }],
          ['Noventa se reparte exacto entre dieciocho y también entre treinta: está comprobado.', {}],
        ], 'MCM: cada primo, la mayor cantidad de veces. MCD: solo lo que se empareja.'),
        xpHaz('casillas', 'Se sabe que 8 = 2 · 2 · 2 y que 20 = 2 · 2 · 5. Completa.',
          { filas: [{ tex: '$\\text{doses que lleva el MCM}$', r: '3' }, { tex: '$\\text{MCM}$', r: '40' }, { tex: '$\\text{MCD}$', r: '4' }], fichas: ['3', '40', '4', '2', '160', '5'], pista: 'Para el MCM toma los doses del que más tiene y agrega el primo que falte.' },
          'MCM = 2 · 2 · 2 · 5 = 40 y MCD = 2 · 2 = 4.')],
      ['El MCD y el MCM juntos',
        xpMira('dibujo', 'El MCD y el MCM tienen una **relación** que ahorra trabajo.', { dib: balanza, v: { a: 0, b: 0, c: 0, r: '' }, alto: 182 }, [
          ['Tomemos seis y diez. Su MCD es dos y su MCM es treinta.', {}],
          ['Multipliquemos los dos números: seis por diez es sesenta.', { a: 1 }],
          ['Ahora el MCD por el MCM: dos por treinta, también sesenta.', { b: 1 }],
          ['Los dos productos son iguales. Pasa con cualquier pareja de números.', { c: 1, r: '60 = 60' }],
          ['La razón: entre el MCD y el MCM se reparten todos los ladrillos de ambos.', {}],
          ['Con nueve y doce, de MCD tres: el MCM es ciento ocho entre tres.', { r: '108 ÷ 3 = 36' }],
          ['La relación también sirve para comprobar: si los productos no coinciden, hay un error.', {}],
        ], 'Un número por el otro es igual al MCD por el MCM.'),
        xpHaz('casillas', 'El MCD de 14 y 21 es 7. Usa la relación.',
          { filas: [{ tex: '$14 \\cdot 21$', r: '294' }, { tex: '$\\text{MCM}$', r: '42' }], fichas: ['294', '42', '35', '147', '2058'], pista: 'Primero multiplica los dos números; después divide entre el MCD.' },
          '294 ÷ 7 = 42.')],
      ['¿Cuál de los dos?',
        xpMira('dibujo', 'Antes de calcular, hay que decidir: ¿**partir** o **juntar**?', { dib: preguntas, v: { a: 0, b: 0, r: '' }, alto: 184 }, [
          ['Pregúntate si la respuesta es un pedazo de los datos o un encuentro.', { r: '¿pedazo o encuentro?' }],
          ['Cortar, repartir en grupos iguales o buscar la baldosa más grande es partir.', { a: 1 }],
          ['Partir pide el MCD, que nunca pasa del menor de los números.', { r: 'MCD: pequeño' }],
          ['Coincidir otra vez o igualar dos pilas de cajas es juntar.', { b: 1, r: '' }],
          ['Juntar pide el MCM, que nunca es menor que el mayor de los números.', { r: 'MCM: grande' }],
          ['Si dos buses salen juntos y preguntan cuándo vuelven a hacerlo: MCM.', { r: 'buses: MCM' }],
        ], 'Partir o repartir: MCD. Volver a coincidir: MCM.'),
        xpHaz('fichas', 'Decide qué se calcula en cada situación.',
          { slots: [{ x: 90, y: 70, w: 160, h: 84, n: 2, et: 'con MCD', ey: -50 }, { x: 254, y: 70, w: 160, h: 84, n: 2, et: 'con MCM', ey: -50 }], fichas: ['cortar', 'coincidir', 'repartir', 'emparejar'], meta: [['cortar', 'repartir'], ['coincidir', 'emparejar']], alto: 122, pista: 'Emparejar quiere decir lograr que dos torres de cajas queden igual de altas.' },
          'Cortar y repartir parten; coincidir y emparejar juntan.')],
      ['Errores comunes',
        errorEn([['MCM(10, 12) = 120', 'es 60'], ['MCM(3, 7) = 0', 'es 21'], ['MCM(4, 8) = 32', 'es 8']], 'Tres tropiezos con el mínimo común múltiplo.', [
          ['Primer error: multiplicar siempre los dos números y quedarse ahí.', { m0: 1 }],
          ['El sesenta ya está en las dos listas y es menor.', { b0: 1 }],
          ['Segundo error: contestar cero porque está en las dos listas.', { m1: 1 }],
          ['El cero no cuenta: el MCM de tres y siete es veintiuno.', { b1: 1 }],
          ['Tercer error: olvidar que el mayor puede ser ya la respuesta.', { m2: 1 }],
          ['Como ocho es múltiplo de cuatro, el MCM es ocho.', { b2: 1 }],
        ], 'Busca el primero común mayor que cero; a veces es el número mayor.'),
        xpHaz('casillas', 'Halla cada mínimo común múltiplo.',
          { filas: [{ tex: '$\\text{MCM}(9, 15)$', r: '45' }, { tex: '$\\text{MCM}(5, 7)$', r: '35' }, { tex: '$\\text{MCM}(8, 16)$', r: '16' }], fichas: ['45', '35', '16', '135', '12', '128'], pista: 'Recorre los múltiplos del mayor y detente en el primero que sirva.' },
          '45; 35, porque no comparten primos; y 16, que ya es múltiplo de 8.')],
      ['Ahora sí, un problema',
        xpHaz('casillas', 'Ana va a nadar cada 8 días y Luis cada 10. Hoy se encontraron. ¿Cuándo vuelven a verse?',
          { filas: [{ tex: '$\\text{días que pasan}$', r: '40' }, { tex: '$\\text{veces que va Ana}$', r: '5' }, { tex: '$\\text{veces que va Luis}$', r: '4' }], fichas: ['40', '5', '4', '80', '18', '2'], pista: 'Es un encuentro: busca el primer número que está en las dos listas.' },
          'MCM(8, 10) = 40: Ana va 5 veces más y Luis, 4.')],
    ], 'El MCM es el primer encuentro; el MCD, el trozo más grande.');
    EXPLORA['ari-divisibilidad-5'].practica = { 'Múltiplos comunes': ['saltos-cada-una', 'dv-multiplos-comunes'], 'El mínimo común múltiplo': ['dv-engranajes'], 'Con factores primos': ['exponentes-mcd'], 'El MCD y el MCM juntos': ['dv-balanza-mcm'], '¿Cuál de los dos?': ['dv-calendario', 'hora-del-cruce'], 'Ahora sí, un problema': ['dv-luces-juntas'] };
  }
}
;
//#archivo js/explora-ari-signos.js
// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde casi cero
// y mezclada con los ejercicios (`practica`). Ejemplos propios, que no son los de los ejercicios ni los del gimnasio.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));
  const entre = (x, a, b) => Math.max(a, Math.min(b, x));
  // Recta de −8 a 8 a la altura y: un entero cada 18 puntos.
  const X = n => 170 + n * 18;
  const regla = (K, y) => {
    let h = K.l(18, y, 322, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : 'la gr') + K.t(X(t), y + 24, K.sig(t), t ? 's tm' : 's ta');
    return h;
  };
  // Cuadro de errores: a la izquierda lo que se escribe mal y a la derecha lo correcto. pares: [[mal, bien], …]; v { f0, f1… }
  const errores = pares => (v, K) => K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to') + pares.map(([m, b], i) => {
    const y = 56 + i * 42;
    return K.f(v[`f${i}`], K.r(12, y - 22, 154, 34, 'ff', 8) + K.t(89, y, m) + K.l(40, y - 5, 138, y - 5, 'lf') + K.r(174, y - 22, 154, 34, 'fo', 8) + K.t(251, y, b));
  }).join('');
  const SIN = { f0: 0, f1: 0, f2: 0, f3: 0 };

  // ====================================================================================== lección 1 · orden y distancia
  const termometro = (v, K) => {
    const Y = t => 100 - t * 13;
    let h = K.r(62, 12, 16, 176, 'fc', 8) + K.c(70, 192, 13, v.t < -0.05 ? 'fF' : 'fA') + K.r(66, Y(v.t), 8, 184 - Y(v.t), v.t < -0.05 ? 'fF' : 'fA', 4);
    for (let t = -6; t <= 6; t += 2) h += K.l(56, Y(t), 62, Y(t), 'lm') + K.t(48, Y(t) + 4, K.sig(t), t ? 's tm' : 's ta', 'end');
    return h + K.l(78, Y(0), 104, Y(0), 'la gr') + K.t(122, Y(0) + 4, 'cero', 's ta') + K.t(238, 58, v.a, 'ta') + K.t(238, 100, v.b, 'tg') + K.t(238, 142, v.c, 's tm');
  };
  const mar = (v, K) => {
    const Y = n => 92 - n * 12;
    let h = K.r(10, Y(0), 190, 76, 'fa', 6) + K.l(10, Y(0), 200, Y(0), 'la gr') + K.t(214, Y(0) + 5, '0', 'ta');
    h += K.f(v.vg, K.l(60, Y(0), 60, Y(v.g), 'lg d') + K.p([[60, Y(v.g) - 12], [72, Y(v.g)], [60, Y(v.g) + 10], [48, Y(v.g)]], 'fg') + K.t(90, Y(v.g) + 5, K.sig(R(v.g)), 'tg'));
    h += K.f(v.vs, K.l(132, Y(0), 132, Y(v.s), 'lf d') + K.r(112, Y(v.s) - 8, 40, 16, 'ff', 8) + K.t(176, Y(v.s) + 5, K.sig(R(v.s)), 'tf'));
    h += K.t(274, 44, v.a, 's tg') + K.t(274, 130, v.b, 's tf') + K.t(274, 160, v.c, 's ta');
    return h + K.f(v.m, K.r(14, 178, 150, 28, 'fo', 8) + K.t(89, 197, 'tienes 10: +10', 's') + K.r(176, 178, 150, 28, 'ff', 8) + K.t(251, 197, 'debes 10: −10', 's'));
  };
  const hundido = (v, K) => {
    const Y = n => 100 - n * 16;
    let h = K.r(76, Y(0), 190, 80, 'fa', 6) + K.l(76, Y(-5), 76, Y(5), 'lm');
    for (let n = -5; n <= 5; n++) h += K.l(72, Y(n), 80, Y(n), n ? 'lm' : 'la gr') + K.t(60, Y(n) + 4, K.sig(n), n ? 's tm' : 's ta', 'end');
    return h + K.l(80, Y(0), 266, Y(0), 'la gr') + K.t(296, Y(0) + 4, 'mar', 's ta') + K.l(170, Y(0), 170, Y(v.p), 'lg d');
  };
  const compara = (v, K) => {
    const p = (n, c, t) => K.c(X(n), 100, 8, c) + K.t(X(n), 76, K.sig(R(n)), t);
    return regla(K, 100) + p(v.x, 'fa', 'b ta') + p(v.y, 'fg', 'b tg') + K.t(170, 34, v.a, 'b') + K.t(170, 160, v.b, 's tm');
  };
  const reflejo = (v, K) => {
    const Z = n => 170 + n * 20, m = v.x * (1 - 2 * clip(v.m));
    let h = K.l(18, 96, 322, 96, 'lm');
    for (let t = -7; t <= 7; t++) h += K.l(Z(t), t ? 92 : 88, Z(t), t ? 100 : 104, t ? 'lm' : 'la gr') + K.t(Z(t), 120, K.sig(t), t ? 's tm' : 's ta');
    h += K.l(170, 40, 170, 86, 'la d') + K.t(170, 30, 'espejo', 's tm') + K.c(Z(v.x), 96, 8, 'fa') + K.t(Z(v.x), 72, K.sig(R(v.x)), 'b ta');
    h += K.f(clip(v.m), K.c(Z(m), 96, 8, 'fg')) + K.f(clip(v.m * 3 - 2), K.t(Z(m), 72, K.sig(R(m)), 'b tg'));
    return h + K.t(170, 160, v.a, 'b');
  };
  const cintaCero = (v, K) => {
    const Z = n => 170 + n * 20, n = R(Math.abs(v.x));
    let h = K.l(18, 90, 322, 90, 'lm');
    for (let t = -7; t <= 7; t++) h += K.l(Z(t), t ? 86 : 82, Z(t), t ? 94 : 98, t ? 'lm' : 'la gr') + K.t(Z(t), 114, K.sig(t), t ? 's tm' : 's ta');
    h += K.r(Z(Math.min(0, v.x)), 64, Math.abs(Z(v.x) - 170), 11, 'fA', 2) + K.c(Z(v.x), 90, 8, 'fg');
    return h + K.t(170, 40, `${n} ${n === 1 ? 'paso' : 'pasos'} desde el 0`, 'ta') + K.t(170, 148, v.a, 'b') + K.t(170, 172, v.b, 'b tg');
  };
  const tramo = (v, K) => {
    const dir = Math.sign(v.b - v.a) || 1, k = Math.floor(v.n + 0.001);
    let h = regla(K, 96);
    for (let i = 0; i < v.n - 0.02; i++) {
      const g = clip(v.n - i), c = X(v.a + dir * (i + 0.5));
      h += K.arc(c, 96, 9, dir > 0 ? 180 : 0, dir > 0 ? 180 - 180 * g : 180 * g, i % 2 ? 'lg gr' : 'la gr');
    }
    h += K.c(X(v.a), 96, 7, 'fa') + K.c(X(v.b), 96, 7, 'fg') + K.t(X(v.a), 70, K.sig(R(v.a)), 'b ta') + K.t(X(v.b), 70, K.sig(R(v.b)), 'b tg');
    return h + K.t(170, 30, k ? `${k} ${k === 1 ? 'paso' : 'pasos'}` : '¿cuántos pasos?', 'b') + K.t(170, 160, v.t, 'ta');
  };
  const dosLados = (v, K) => {
    let h = regla(K, 100) + K.c(X(v.c), 100, 8, 'fn') + K.t(X(v.c), 52, `parte de ${K.sig(R(v.c))}`, 's');
    h += K.ar(X(v.c), 74, X(v.c + v.d * v.rd), 74, 'la gr') + K.f(v.rd, K.c(X(v.c + v.d * v.rd), 100, 6, 'fA'));
    h += K.ar(X(v.c), 84, X(v.c - v.d * v.ri), 84, 'lg gr') + K.f(v.ri, K.c(X(v.c - v.d * v.ri), 100, 6, 'fg'));
    return h + K.t(170, 26, `a ${R(v.d)} pasos`, 'ta') + K.t(170, 160, v.t, 'b');
  };

  xpLec('ari-signos-1', [
    ['Desde cero: bajo cero',
      xpMira('dibujo', 'Empecemos desde cero. ¿Qué quiere decir un número con **signo menos**? Mira un termómetro.', { dib: termometro, v: { t: 0, a: '', b: '', c: '' }, alto: 212 }, [
        ['Un termómetro dice qué tan caliente o frío está algo, en grados.', { t: 4, a: 'se mide en grados' }],
        ['El cero es una marca especial: allí el agua empieza a congelarse.', { t: 0, b: '0: el agua se hiela' }],
        ['Por encima del cero contamos como siempre: 1, 2, 3 grados.', { t: 3, a: 'arriba: 1, 2, 3', b: '' }],
        ['Si hace todavía más frío que cero, seguimos contando hacia abajo.', { t: -4, a: 'debajo del cero', b: '¿cómo se escribe?' }],
        ['Cuatro grados bajo cero se escribe −4 y se lee «menos cuatro».', { b: '−4: menos cuatro' }],
        ['Aquí el signo menos no es una resta: dice de qué lado del cero está.', { c: 'el signo dice el lado' }],
      ], 'Un número negativo, como −4, está debajo del cero; uno positivo, como 4, está encima.'),
      xpHaz('casillas', 'Escribe cada temperatura como un número.',
        { filas: [{ tex: '$\\text{5 bajo cero}$', r: '−5' }, { tex: '$\\text{7 sobre cero}$', r: '7' }], fichas: ['−5', '5', '7', '−7'], pista: 'Lo que está bajo cero lleva el signo menos.' },
        'Bajo cero: con signo menos. Sobre cero: sin signo, o con +.')],
    ['Arriba y abajo del cero',
      xpMira('dibujo', 'El cero no vive solo en el termómetro. Sirve de **punto de partida** para muchas cosas.', { dib: mar, v: { g: 0, s: 0, vg: 0, vs: 0, m: 0, a: '', b: '', c: '' }, alto: 212 }, [
        ['La orilla del mar es un punto de partida: allí ponemos el 0.', { c: 'el mar es el 0' }],
        ['Una cometa vuela 4 metros sobre el mar. Se escribe 4, o también +4.', { g: 4, vg: 1, a: 'cometa: +4', c: '' }],
        ['Un buzo nada 6 metros bajo el mar. Se escribe −6.', { s: -6, vs: 1, b: 'buzo: −6' }],
        ['Los dos se alejaron del 0, pero en sentidos contrarios.', { c: 'sentidos opuestos' }],
        ['Con la plata es igual: tener 10 mil es +10 y deber 10 mil es −10.', { m: 1, c: '' }],
        ['En un edificio, el segundo sótano es el piso −2: está bajo la calle.', { c: 'sótano 2: −2' }],
      ], 'Antes de escribir el signo, pregunta de qué lado del cero está la cosa.'),
      xpHaz('dibujo', 'Arrastra el punto hasta **3 metros bajo el mar**.', { dib: hundido, v: { p: 0 }, alto: 200,
        manijas: [{ k: 'p', min: -5, max: 5, paso: 1, en: v => [170, 100 - v.p * 16], de: (x, y) => (100 - y) / 16, rot: v => String(v.p).replace('-', '−') }],
        metas: { p: -3 }, lee: v => `$${v.p}$`, pista: 'Debajo del mar los números llevan signo menos: una marca es un metro.' },
        'Tres metros bajo el mar se escribe −3.')],
    ['La recta de los enteros',
      xpMira('recta', 'Acostemos el termómetro: queda la **recta numérica**, el mapa de todos estos números.', { modo: 'llegar', min: -8, max: 8, desde: 0 }, [
        ['La recta numérica es una línea con marcas separadas siempre igual.', { de: 0, a: 0 }],
        ['A la derecha del 0 van 1, 2, 3 y los demás números positivos.', { de: 0, a: 3, zona: 'pos' }],
        ['A la izquierda van −1, −2, −3: son los números negativos.', { de: 0, a: -3, zona: 'neg' }],
        ['Para ubicar el −4, parte del 0 y da cuatro pasos a la izquierda.', { de: 0, a: -4, marcas: [-4], ms: 1800 }],
        ['El 0 no es positivo ni negativo: es la frontera entre los dos lados.', { de: -4, a: 0, zona: 'ambas', marcas: [0] }],
        ['Los positivos, los negativos y el cero juntos se llaman números enteros.', { de: 0, a: 0, zona: 'ambas' }],
      ], 'Positivos a la derecha del 0, negativos a la izquierda: todos ellos son enteros.'),
      xpHaz('recta', 'Lleva la ficha desde el 0 hasta el número **−7**.', { modo: 'llegar', min: -8, max: 8, desde: 0, meta: -7, pista: 'El signo dice hacia dónde y el número, cuántos pasos.' },
        'Siete pasos a la izquierda del 0: ahí vive el −7.')],
    ['Quién es menor',
      xpMira('dibujo', 'Con negativos, el número «más grande» a la vista no siempre es el **mayor**. Vamos despacio.', { dib: compara, v: { x: -6, y: 2, a: '', b: '' }, alto: 176 }, [
        ['Comparar dos números es decir cuál es menor, es decir, cuál va más abajo.', { b: 'menor: más abajo' }],
        ['El signo < se lee «es menor que» y su punta señala al más pequeño.', { a: '< es «menor que»' }],
        ['En la recta siempre es menor el que está más a la izquierda.', { b: 'izquierda: menor' }],
        ['Aquí −6 está a la izquierda de 2, entonces −6 < 2.', { a: '−6 < 2' }],
        ['Ahora −6 y −1. Otra vez gana la izquierda: −6 < −1.', { y: -1, a: '−6 < −1' }],
        ['Piensa en el frío: 6 bajo cero es más frío que 1 bajo cero.', { b: 'más frío: menor' }],
        ['El signo > dice lo contrario: −1 > −6 se lee «−1 es mayor que −6».', { a: '−1 > −6' }],
      ], 'Menor es el que queda más a la izquierda, aunque su cifra parezca grande.'),
      xpHaz('casillas', 'Pon el **menor** de cada pareja.',
        { filas: [{ tex: '$\\text{entre } -4 \\text{ y } -8$', r: '−8' }, { tex: '$\\text{entre } -1 \\text{ y } 0$', r: '−1' }], fichas: ['−4', '−8', '−1', '0'], pista: 'Imagina la recta y busca cuál queda más a la izquierda.' },
        'Entre dos negativos es menor el que está más lejos del 0.')],
    ['El opuesto',
      xpMira('dibujo', 'Cada número tiene una pareja al otro lado del cero. Se llama su **opuesto**.', { dib: reflejo, v: { x: 4, m: 0, a: '' }, alto: 176 }, [
        ['El opuesto de un número es su reflejo en un espejo puesto en el 0.', { m: 0 }],
        ['El 4 está 4 pasos a la derecha; su reflejo, 4 pasos a la izquierda.', { m: 1 }],
        ['Por eso el opuesto de 4 es −4. La distancia al 0 es la misma.', { a: 'opuesto de 4: −4' }],
        ['Funciona en los dos sentidos: el opuesto de −4 es 4.', { x: -4, a: 'opuesto de −4: 4' }],
        ['Un menos delante de un paréntesis pide el opuesto: −(−4) = 4.', { a: '−(−4) = 4' }],
        ['Con varios menos hay un reflejo por cada uno, de adentro hacia afuera.', { x: 2, m: 0, a: '−(−(−2))' }],
        ['El 2 pasa a −2, luego a 2 y por último a −2: −(−(−2)) = −2.', { m: 1, a: '−(−(−2)) = −2' }],
      ], 'El opuesto cambia de lado sin cambiar la distancia al 0.'),
      xpHaz('recta', 'Mueve tu ficha hasta que su **reflejo** caiga en el **3**.', { modo: 'espejo', min: -8, max: 8, desde: 0, meta: 3, pista: 'El reflejo queda a la misma distancia del 0, en el otro lado.' },
        'La ficha en −3 tiene su opuesto en 3.')],
    ['El valor absoluto',
      xpMira('dibujo', 'A veces solo importa **qué tan lejos** del cero está un número, sin decir de qué lado.', { dib: cintaCero, v: { x: 0, a: '', b: '' }, alto: 188 }, [
        ['El valor absoluto de un número es su distancia al 0, contada en pasos.', { a: 'distancia al 0' }],
        ['Del 0 al −4 hay 4 pasos, hacia la izquierda.', { x: -4 }],
        ['Se escribe con dos rayitas: |−4| = 4, «valor absoluto de menos 4».', { a: '|−4| = 4' }],
        ['Del 0 al 4 también hay 4 pasos, así que |4| = 4.', { x: 4, b: '|4| = 4' }],
        ['Una distancia no puede ser negativa: el resultado nunca lleva menos.', { a: 'nunca es negativo', b: '' }],
        ['El 0 no está lejos de sí mismo: |0| = 0.', { x: 0, a: '|0| = 0' }],
        ['Dos números opuestos tienen el mismo valor absoluto.', { x: -4, a: '|−4| = |4|' }],
      ], 'El valor absoluto cuenta pasos hasta el 0: por eso no es negativo.'),
      xpHaz('casillas', 'Pon el valor absoluto de cada número.',
        { filas: [{ tex: '$|{-9}|$', r: '9' }, { tex: '$|6|$', r: '6' }], fichas: ['9', '−9', '6', '−6'], pista: 'Cuenta los pasos hasta el 0: una distancia no lleva menos.' },
        'Nueve pasos y seis pasos: las distancias son positivas.')],
    ['La distancia entre dos números',
      xpMira('dibujo', '¿Y la distancia entre dos números que no son el cero? Se **cuentan los pasos** de uno a otro.', { dib: tramo, v: { a: -3, b: 4, n: 0, t: '' }, alto: 176 }, [
        ['La distancia entre dos números es cuántos pasos hay de uno al otro.', { t: 'de −3 a 4' }],
        ['Primero de −3 hasta el 0: se dan 3 pasos.', { n: 3, t: '3 pasos hasta el 0' }],
        ['Del 0 hasta el 4 son 4 pasos más: en total, 7.', { n: 7, t: '3 + 4 = 7' }],
        ['Ahora dos negativos, −8 y −3. Se cuentan solo los pasos entre ellos.', { a: -8, b: -3, n: 0, t: 'del mismo lado' }],
        ['De −8 a −3 hay 5 pasos, aunque ninguno cruza el cero.', { n: 5, t: '8 − 3 = 5' }],
        ['En lados distintos las partes se suman; en el mismo lado, se restan.', { t: 'mira de qué lado están' }],
      ], 'La distancia entre dos números se cuenta paso a paso y siempre es positiva.'),
      xpHaz('recta', 'Arrastra hasta el punto que está **8 pasos** a la derecha de **−5**.', { modo: 'distancia', min: -8, max: 8, ancla: -5, desde: -5, meta: 3, pista: 'Cuenta primero hasta el 0 y luego lo que falta.' },
        'De −5 al 0 hay 5 pasos y faltan 3: llegas al 3.'),
      xpMira('dibujo', 'Una pista de distancia no dice el **lado**. Veamos qué pasa y cómo se resuelve con dos pistas.', { dib: dosLados, v: { c: 1, d: 4, rd: 0, ri: 0, t: '' }, alto: 176 }, [
        ['Si solo sabes la distancia a un punto, hay dos lugares posibles.', { t: 'a 4 pasos de 1' }],
        ['Cuatro pasos a la derecha de 1 está el 5.', { rd: 1, t: 'derecha: 5' }],
        ['Y cuatro pasos a la izquierda de 1 está el −3. Los dos sirven.', { ri: 1, t: '−3  o  5' }],
        ['Otra pista: a 2 pasos de −5 pueden estar el −7 o el −3.', { c: -5, d: 2, t: '−7  o  −3' }],
        ['El lugar que cumple las dos pistas es el que se repite: −3.', { t: 'se repite el −3' }],
      ], 'Una distancia deja dos lugares; una segunda distancia permite elegir uno.'),
      xpHaz('recta', 'Toca los **dos** números que están a **6 pasos** del **−2**.', { modo: 'dos', min: -8, max: 8, ancla: -2, dist: 6, metas: [-8, 4], pista: 'Cuenta hacia la derecha y después hacia la izquierda.' },
        'Seis pasos desde −2 llevan a −8 o a 4.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes del problema, cuatro tropiezos muy comunes. Míralos para **no caer** en ellos.', { dib: errores([['−8 > −2', '−8 < −2'], ['|−4| = −4', '|−4| = 4'], ['−(−6) = −6', '−(−6) = 6'], ['de −3 a 4: 1', 'de −3 a 4: 7']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: creer que −8 es mayor que −2 porque 8 supera a 2.', { f0: 1 }],
        ['En la recta, −8 está más a la izquierda: es el menor.', {}],
        ['Segundo error: dejar un menos en el resultado de un valor absoluto.', { f1: 1 }],
        ['Tercero: olvidar que dos menos seguidos son dos vueltas.', { f2: 1 }],
        ['Cuarto: restar 4 menos 3 cuando los números están en lados distintos.', { f3: 1 }],
        ['Ojo con −|3|: primero la distancia, 3, y después su opuesto, −3.', {}],
      ], 'Mira la recta antes de decidir: te dice el orden, el lado y la distancia.'),
      xpHaz('casillas', 'Calcula mirando bien dónde está cada signo.',
        { filas: [{ tex: '$-(-12)$', r: '12' }, { tex: '$|{-15}|$', r: '15' }, { tex: '$-|3|$', r: '−3' }], fichas: ['12', '−12', '15', '−15', '−3', '3'], pista: 'Resuelve de adentro hacia afuera: primero el paréntesis o las rayitas.' },
        'Las rayitas dan una distancia; un menos de afuera pide después el opuesto.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'En una carretera recta, un paradero está en el kilómetro **−1**. Toca los dos puntos que quedan a **6 km** de él.', { modo: 'dos', min: -8, max: 8, ancla: -1, dist: 6, metas: [-7, 5], pista: 'Desde el paradero se puede avanzar hacia cualquiera de los dos lados.' },
        'Desde −1, seis kilómetros llevan a −7 o a 5.')],
  ], 'El signo dice el lado del cero y el valor absoluto, la distancia. Más a la izquierda, menor.');
  EXPLORA['ari-signos-1'].practica = { 'Arriba y abajo del cero': ['sg-altura'], 'La recta de los enteros': ['recta-muda'], 'Quién es menor': ['sg-orden'], 'El opuesto': ['sg-espejo'], 'El valor absoluto': ['sg-gemelos'], 'La distancia entre dos números': ['sg-pasos-entre', 'dos-radares'], 'Ahora sí, un problema': ['sg-sonar'] };

  // ======================================================================================= lección 2 · sumar y restar
  // Fichas: redondas (+1) arriba y cuadradas (−1) abajo; las primeras v.par parejas se cancelan.
  const parejas = (v, K) => {
    const a = R(v.a), d = R(v.d), k = Math.min(a, d, R(v.par)), x = i => 26 + i * 36;
    let h = '';
    for (let i = 0; i < a; i++) h += K.f(i < k ? 0.25 : 1, K.c(x(i), 58, 15, 'fa') + K.t(x(i), 63, '+1', 's'));
    for (let i = 0; i < d; i++) h += K.f(i < k ? 0.25 : 1, K.r(x(i) - 15, 90, 30, 30, 'ff', 6) + K.t(x(i), 110, '−1', 's'));
    for (let i = 0; i < k; i++) h += K.l(x(i), 73, x(i), 90, 'lg gr');
    return h + K.t(170, 24, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  const paseo = (v, K) => regla(K, 110) + K.c(X(v.de), 110, 6, 'fg') + K.l(X(v.de), 80, X(v.de), 104, 'lg d')
    + K.ar(X(v.de), 80, X(v.x), 80, v.x < v.de - 0.05 ? 'lf gr' : 'la gr') + K.c(X(v.x), 110, 8, 'fa') + K.t(170, 40, v.r, 'b');
  const meta = (v, K) => {
    const x = v.de + (v.a - v.de) * clip(v.n);
    return regla(K, 110) + K.c(X(v.de), 110, 6, 'fa') + K.c(X(v.a), 110, 11, 'fn') + K.t(X(v.de), 66, 'sale', 's ta') + K.t(X(v.a), 66, 'meta', 's tg')
      + K.ar(X(v.de), 84, X(x), 84, v.a < v.de ? 'lf gr' : 'la gr') + K.t(170, 32, v.r, 'b');
  };
  const volteo = (v, K) => K.f(v.a ? 1 : 0, K.r(14, 12, 128, 36, 'ff', 8) + K.t(78, 35, v.a)) + K.f(v.b ? 1 : 0, K.ar(148, 30, 184, 30, 'la gr') + K.r(190, 12, 136, 36, 'fo', 8) + K.t(258, 35, v.b))
    + regla(K, 118) + K.c(X(v.de), 118, 6, 'fg') + K.ar(X(v.de), 88, X(v.x), 88, v.x < v.de - 0.05 ? 'lf gr' : 'la gr') + K.c(X(v.x), 118, 8, 'fa');
  const ladrillos = (v, K) => {
    const caja = (x, y, s) => K.r(x - 34, y - 18, 68, 36, s ? 'fa' : 'fc d', 6) + K.t(x, y + 5, s, 'b');
    return caja(170, 30, v.top) + caja(132, 76, v.m1) + caja(208, 76, v.m2) + caja(94, 122, v.b1) + caja(170, 122, v.b2) + caja(246, 122, v.b3) + K.t(170, 172, v.t, 'ta');
  };
  const LAD = { top: '', m1: '', m2: '', b1: '', b2: '', b3: '', t: '' };

  xpLec('ari-signos-2', [
    ['Desde cero: sumar es juntar',
      xpMira('dibujo', 'Empecemos con algo que se puede tocar: **fichas**. Con ellas se entiende cualquier suma con signos.', { dib: parejas, v: { a: 0, d: 0, par: 0, t: '', r: '' }, alto: 176 }, [
        ['Cada ficha redonda vale +1: algo que tienes, como una moneda.', { a: 4, t: '+1: lo que tienes' }],
        ['Cada ficha cuadrada vale −1: algo que debes, como un vale de tienda.', { a: 0, d: 3, t: '−1: lo que debes' }],
        ['Sumar es juntar fichas. Juntar 4 y 3 fichas redondas da 7.', { a: 7, d: 0, t: 'juntar 4 y 3', r: '4 + 3 = 7' }],
        ['Juntar deudas hace crecer la deuda: 4 vales y 3 vales son 7 vales.', { a: 0, d: 7, t: 'juntar deudas', r: '(−4) + (−3) = −7' }],
        ['El paréntesis solo sirve para separar el signo + del número negativo.', { t: 'el paréntesis separa' }],
        ['Con signos iguales se suman las cantidades y se deja ese mismo signo.', { t: 'signos iguales: suma' }],
      ], 'Sumar es juntar. Si los dos son deudas, el resultado es una deuda más grande.'),
      xpHaz('casillas', 'Junta las fichas en tu cabeza y pon cada resultado.',
        { filas: [{ tex: '$(-2) + (-6)$', r: '−8' }, { tex: '$5 + 4$', r: '9' }], fichas: ['−8', '8', '9', '−9', '4'], pista: 'Si las dos fichas son de la misma clase, cuenta cuántas hay en total.' },
        'Dos deudas suman deuda; dos ganancias suman ganancia.')],
    ['Fichas que se cancelan',
      xpMira('dibujo', '¿Y si juntamos fichas de **distinta clase**? Pasa algo muy útil.', { dib: parejas, v: { a: 6, d: 2, par: 0, t: '6 + (−2)', r: '' }, alto: 176 }, [
        ['Ahora signos distintos: 6 fichas redondas y 2 cuadradas.', { t: '6 + (−2)' }],
        ['Una redonda y una cuadrada juntas valen 0: es una pareja neutra.', { par: 1, t: 'tener 1 y deber 1: 0' }],
        ['Se cancelan dos parejas y sobran 4 redondas: 6 + (−2) = 4.', { par: 2, r: '6 + (−2) = 4' }],
        ['Otro caso: 3 redondas y 8 cuadradas. Se forman tres parejas.', { a: 3, d: 8, par: 3, t: '3 + (−8)', r: '' }],
        ['Sobran 5 cuadradas, o sea 5 deudas: 3 + (−8) = −5.', { r: '3 + (−8) = −5' }],
        ['Gana la clase que tiene más fichas; el tamaño es lo que sobra.', { t: 'gana el grupo mayor' }],
        ['Poner una pareja neutra más no cambia el valor: sigue siendo −5.', { a: 4, d: 9, par: 4, t: 'una pareja más', r: '4 + (−9) = −5' }],
      ], 'Signos distintos: se cancelan parejas y queda lo que sobra, con su signo.'),
      xpHaz('casillas', 'Cancela las parejas y pon lo que queda.',
        { filas: [{ tex: '$7 + (-3)$', r: '4' }, { tex: '$2 + (-9)$', r: '−7' }], fichas: ['4', '−4', '10', '−7', '7', '11'], pista: 'Empareja una ganancia con una deuda hasta que se acabe una de las dos clases.' },
        'El signo es el del grupo más grande y se resta el pequeño.')],
    ['Caminar por la recta',
      xpMira('dibujo', 'La misma suma se puede **caminar** en la recta, que sirve para números más grandes.', { dib: paseo, v: { de: -6, x: -6, r: '' }, alto: 150 }, [
        ['Sumar un número positivo es caminar hacia la derecha.', { r: '−6 + 4' }],
        ['Desde −6 sumamos 4: cuatro pasos a la derecha, hasta −2.', { x: -2, r: '−6 + 4 = −2' }],
        ['Sumar un número negativo es caminar hacia la izquierda.', { de: 3, x: 3, r: '3 + (−8)' }],
        ['Desde 3 sumamos −8: ocho pasos a la izquierda, hasta −5.', { x: -5, r: '3 + (−8) = −5' }],
        ['Restar un positivo también lleva a la izquierda: desde 2 restamos 6.', { de: 2, x: 2, r: '2 − 6' }],
        ['Llegamos a −4. En un termómetro esto es bajar 6 grados.', { x: -4, r: '2 − 6 = −4' }],
      ], 'Subir o sumar positivos: a la derecha. Bajar o sumar negativos: a la izquierda.'),
      xpHaz('recta', 'Empieza en **1** y camina la suma **1 + (−7)**.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -7, meta: -6, pista: 'Sumar un negativo lleva hacia la izquierda, un paso por cada unidad.' },
        'Siete pasos a la izquierda desde 1 llegan a −6.')],
    ['El número que falta',
      xpMira('dibujo', 'A veces conoces **dónde empiezas y dónde terminas**, y te falta el número que se sumó.', { dib: meta, v: { de: -2, a: 3, n: 0, r: '' }, alto: 150 }, [
        ['Empezamos en −2 y queremos terminar en 3. ¿Qué número se suma?', { r: '−2 + ? = 3' }],
        ['Primero el sentido: 3 está a la derecha de −2, así que es positivo.', { r: 'a la derecha: +' }],
        ['Después el tamaño: 2 pasos hasta el 0 y otros 3 hasta la meta.', { n: 1, r: '2 + 3 = 5 pasos' }],
        ['Se sumó 5. Comprobamos: −2 + 5 = 3.', { r: '−2 + 5 = 3' }],
        ['Ahora de 4 a −1: la meta queda a la izquierda, se suma un negativo.', { de: 4, a: -1, n: 0, r: '4 + ? = −1' }],
        ['Son cinco pasos hacia atrás: 4 + (−5) = −1.', { n: 1, r: '4 + (−5) = −1' }],
      ], 'El número que falta es el camino de la salida a la meta: sentido y pasos.'),
      xpHaz('casillas', '¿Qué número se suma para hacer cada viaje?',
        { filas: [{ tex: '$\\text{de } -4 \\text{ a } 2$', r: '6' }, { tex: '$\\text{de } 3 \\text{ a } -3$', r: '−6' }], fichas: ['6', '−6', '2', '−2', '0'], pista: 'Decide primero si vas a la derecha o a la izquierda y luego cuenta.' },
        'A la derecha se suma un positivo; a la izquierda, un negativo.')],
    ['Restar es sumar el opuesto',
      xpMira('dibujo', 'Restar un negativo asusta, pero tiene un truco que se entiende: **sumar el opuesto**.', { dib: volteo, v: { a: '', b: '', de: -5, x: -5 }, alto: 150 }, [
        ['Tu saldo es −5 y te perdonan una deuda de 3: subes hasta −2.', { a: '−5 − (−3)', x: -2 }],
        ['Quitar una deuda de 3 hace lo mismo que sumar 3: te sube.', { b: '−5 + 3 = −2' }],
        ['Esa es la regla: restar un número es sumar su opuesto.', {}],
        ['2 − (−4) se convierte en 2 + 4: caminamos a la derecha hasta 6.', { a: '2 − (−4)', b: '2 + 4 = 6', de: 2, x: 6 }],
        ['5 − 9 se convierte en 5 + (−9): vamos a la izquierda hasta −4.', { a: '5 − 9', b: '5 + (−9) = −4', de: 5, x: -4 }],
        ['Cambian solo dos cosas: la resta y el signo del número que se resta.', { a: '−3 − (−5)', b: '−3 + 5', de: -3, x: -3 }],
        ['El primer número no cambia: −3 + 5 llega hasta 2.', { b: '−3 + 5 = 2', x: 2 }],
      ], 'Resta convertida en suma: se cambia el signo del segundo número y se camina.'),
      xpHaz('casillas', 'Convierte cada resta en suma y pon el resultado.',
        { filas: [{ tex: '$4 - 10$', r: '−6' }, { tex: '$-1 - (-8)$', r: '7' }], fichas: ['−6', '6', '7', '−9', '14'], pista: 'Deja quieto el primer número; cambia la resta por suma y el segundo por su opuesto.' },
        '4 + (−10) = −6 y −1 + 8 = 7.')],
    ['Cuentas largas',
      xpMira('dibujo', 'Con varios números seguidos no hay que correr: **un movimiento a la vez**, o agrupando.', { dib: paseo, v: { de: -4, x: -4, r: '' }, alto: 150 }, [
        ['Esta cuenta se camina de izquierda a derecha, empezando en −4.', { r: '−4 + 9 − 6 + 2' }],
        ['Primero −4 + 9: nueve pasos a la derecha, hasta 5.', { x: 5, r: '−4 + 9 = 5' }],
        ['Luego restamos 6: seis pasos a la izquierda, hasta −1.', { de: 5, x: -1, r: '5 − 6 = −1' }],
        ['Y sumamos 2: terminamos en 1.', { de: -1, x: 1, r: '−1 + 2 = 1' }],
        ['Atajo: junta lo que suma, 9 y 2, y lo que resta, 4 y 6.', { de: 1, r: '11 y −10' }],
        ['Al juntar los dos grupos: 11 + (−10) = 1. El mismo resultado.', { r: '11 + (−10) = 1' }],
      ], 'Cada signo va pegado al número que le sigue: así se pueden agrupar.'),
      xpHaz('casillas', 'Haz cada cuenta, un movimiento a la vez.',
        { filas: [{ tex: '$-5 + 8 - 4$', r: '−1' }, { tex: '$7 - 12 + 3$', r: '−2' }], fichas: ['−1', '1', '−2', '2', '−9'], pista: 'Resuelve las dos primeras y al resultado aplícale la tercera.' },
        '−5 + 8 = 3 y 3 − 4 = −1; 7 − 12 = −5 y −5 + 3 = −2.'),
      xpMira('dibujo', 'Las sumas con signo también arman **pirámides** y cuadros. Se resuelven con las mismas ideas.', { dib: ladrillos, v: { ...LAD }, alto: 188 }, [
        ['En una pirámide, cada ladrillo es la suma de los dos de abajo.', { b1: '4', b2: '−7', b3: '2' }],
        ['Encima de 4 y −7 va su suma: 4 + (−7) = −3.', { m1: '−3', t: '4 + (−7) = −3' }],
        ['Encima de −7 y 2 va −5. Y en la punta, −3 + (−5) = −8.', { m2: '−5', top: '−8', t: '−3 + (−5) = −8' }],
        ['Si falta uno de abajo, pregunta qué número se suma para llegar arriba.', { b1: '?', t: '? + (−7) = −3' }],
        ['En un cuadro mágico cada línea suma lo mismo: esa es la meta.', { t: '2 + ? + (−6) = −1' }],
        ['Los dos conocidos suman −4; para llegar a −1 se suma 3.', { t: '2 + 3 + (−6) = −1' }],
      ], 'Para hallar un número que falta en una suma, mira cuánto hay y cuánto debe quedar.'),
      xpHaz('casillas', 'Halla un ladrillo de arriba y el número que falta para llegar a otro.',
        { filas: [{ tex: '$\\text{sobre } -9 \\text{ y } 5$', r: '−4' }, { tex: '$\\text{con } 6 \\text{ da } -2$', r: '−8' }], fichas: ['−4', '4', '−8', '8', '−14'], pista: 'En el primero suma los dos; en el segundo, camina desde el 6 hasta la meta.' },
        '−9 + 5 = −4, y desde 6 hay que sumar −8 para llegar a −2.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos son los cuatro tropiezos más frecuentes al **sumar y restar** con signos.', { dib: errores([['−4 + (−3) = 7', '−4 + (−3) = −7'], ['2 − (−4) = −2', '2 − (−4) = 6'], ['−8 + 5 = −13', '−8 + 5 = −3'], ['3 − 9 = 6', '3 − 9 = −6']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: volver positiva una suma de deudas. Siguen siendo deuda.', { f0: 1 }],
        ['Segundo: restar un negativo como si nada. Se suma el opuesto.', { f1: 1 }],
        ['Tercero: sumar las cantidades cuando los signos son distintos. Se cancelan.', { f2: 1 }],
        ['Cuarto: voltear la resta. 3 − 9 no es 9 − 3.', { f3: 1 }],
        ['Si dudas, camina en la recta: te muestra el signo y el tamaño.', {}],
      ], 'Antes de responder, pregunta si el resultado debía quedar arriba o abajo del 0.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$-7 + 4$', r: '−3' }, { tex: '$-2 - 5$', r: '−7' }, { tex: '$1 - (-6)$', r: '7' }], fichas: ['−3', '3', '−7', '7', '−11'], pista: 'Convierte las restas en sumas y mira si los signos son iguales o distintos.' },
        '−7 + 4 = −3; −2 + (−5) = −7; 1 + 6 = 7.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una cuenta tiene **15** mil. Pagan un recibo de **22**, llegan **4** y el banco les **descuenta 6**. Pon el saldo después de cada paso, en miles.',
        { filas: [{ tex: '$\\text{tras el recibo}$', r: '−7' }, { tex: '$\\text{tras lo que llega}$', r: '−3' }, { tex: '$\\text{tras el descuento}$', r: '−9' }], fichas: ['−7', '−3', '−9', '7', '9', '3'], pista: 'Pagar y descontar restan; lo que llega suma. Cada paso parte del saldo anterior.' },
        '15 − 22 = −7, después −7 + 4 = −3 y al final −3 − 6 = −9.')],
  ], 'Signos iguales se suman; distintos se cancelan. Restar es sumar el opuesto.');
  EXPLORA['ari-signos-2'].practica = { 'Fichas que se cancelan': ['sg-neutros'], 'Caminar por la recta': ['termometro-cambio'], 'El número que falta': ['sg-salto-falta'], 'Restar es sumar el opuesto': ['sg-opuesto-suma', 'arma-viaje'], 'Cuentas largas': ['sg-magico', 'sg-piramide'], 'Ahora sí, un problema': ['sg-ascensor'] };

  // ================================================================================== lección 3 · multiplicar y dividir
  const bolsas = (v, K) => {
    const g = R(v.g), neg = v.neg >= 0.5;
    let h = '';
    for (let i = 0; i < g; i++) {
      const y = 50 + i * 38;
      h += K.r(84, y - 16, 156, 32, 'fn', 8) + K.t(72, y + 5, `bolsa ${i + 1}`, 's tm', 'end');
      for (let j = 0; j < 4; j++) h += neg ? K.r(96 + j * 36, y - 10, 20, 20, 'ff', 4) : K.c(106 + j * 36, y, 11, 'fa');
      h += K.t(274, y + 5, neg ? '−4' : '4', neg ? 'tf' : 'ta');
    }
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 172, v.r, 'b');
  };
  const columna = (v, K) => {
    let h = '';
    for (let i = 0; i < 6; i++) {
      const k = 3 - i, y = 24 + i * 29, f = clip(v.n - i), f2 = k < 0 ? `(${K.sig(k)})` : `${k}`;
      h += K.f(f, K.t(150, y, `${f2} · (−5)`, 'b', 'end') + K.t(170, y, '=', 'tm') + K.t(214, y, K.sig(k * -5), k < 0 ? 'b to' : 'b'));
      if (i) h += K.f(f, K.ar(254, y - 25, 254, y - 6, 'lo') + K.t(284, y - 10, '+5', 's to'));
    }
    return h + K.t(170, 204, v.t, 'ta');
  };
  const camino = (v, K) => {
    const x = X(v.x);
    return regla(K, 110) + K.c(x, 72, 8, 'fa') + K.l(x, 80, x, 96, 'la gr') + K.l(x, 96, x - 7, 106, 'la') + K.l(x, 96, x + 7, 106, 'la')
      + K.ar(x - 14, 72, x - 44 < 14 ? 14 : x - 44, 72, 'lg gr') + K.t(170, 30, v.a, 'ta') + K.t(170, 164, v.b, 'b');
  };
  const reparto = (v, K) => {
    const Z = n => 170 + n * 6, paso = v.d * Math.sign(v.q), n = Math.abs(v.q);
    let h = K.l(16, 108, 324, 108, 'lm') + K.l(170, 99, 170, 117, 'la gr') + K.t(170, 134, '0', 's ta') + K.c(Z(v.m), 108, 10, 'fn') + K.t(entre(Z(v.m), 30, 310), 134, K.sig(R(v.m)), 's tg');
    for (let i = 0; i < n - 0.02; i++) {
      const g = clip(n - i), a = Z(paso * i), b = Z(paso * (i + g)), c = (a + b) / 2;
      h += `<path class="xl ${v.q < 0 ? 'lf' : 'la'} gr" d="M${K.n(a)} 108 Q${K.n(c)} ${K.n(108 - 32 * g)} ${K.n(b)} 108"/>`;
    }
    return h + K.t(170, 36, v.a, 'b') + K.t(170, 168, v.b, 'b ta');
  };
  const copias = (v, K) => {
    const e = R(v.e), W = 74, x0 = 170 - e * W / 2, neg = v.neg >= 0.5, fuera = v.fuera >= 0.5;
    let h = K.t(170, 36, v.t, 'B ta');
    if (fuera) h += K.t(x0 - 6, 105, '−', 'B tf', 'end');
    for (let i = 0; i < e; i++) {
      h += K.r(x0 + i * W + 8, 76, W - 16, 44, neg ? 'ff' : 'fa', 8) + K.t(x0 + i * W + W / 2, 105, neg ? '−4' : '4', 'b');
      if (i) h += K.t(x0 + i * W, 103, '·', 'b');
    }
    return h + K.t(170, 164, v.r, 'b tg');
  };
  const cuatro = (v, K) => [v.n1, v.n2, v.n3, v.n4].map((s, i) => K.r(22 + i * 76, 22, 66, 44, s.startsWith('−') ? 'ff' : 'fa', 10) + K.t(55 + i * 76, 50, s, 'b')).join('')
    + K.t(170, 112, v.p, 'b ta') + K.t(170, 148, v.s, 'b tg');

  xpLec('ari-signos-3', [
    ['Desde cero: repetir lo mismo',
      xpMira('dibujo', 'Antes de hablar de signos, recordemos qué es **multiplicar**: contar grupos iguales sin ir de uno en uno.', { dib: bolsas, v: { g: 0, neg: 0, t: '', r: '' }, alto: 184 }, [
        ['Multiplicar es sumar el mismo número varias veces.', { g: 1, t: 'una bolsa de 4' }],
        ['Tres bolsas con 4 monedas cada una son 4 + 4 + 4 = 12.', { g: 3, t: 'tres bolsas', r: '4 + 4 + 4 = 12' }],
        ['Se escribe 3 · 4. El punto se lee «por»; 3 y 4 son factores y 12, el producto.', { t: '3 veces el 4', r: '3 · 4 = 12' }],
        ['Ahora una bolsa trae 4 vales de deuda: la bolsa vale −4.', { g: 1, neg: 1, t: 'una bolsa de deuda', r: '' }],
        ['Tres bolsas así son (−4) + (−4) + (−4), o sea −12.', { g: 3, t: 'tres bolsas de deuda', r: '3 · (−4) = −12' }],
        ['Entonces un número positivo por uno negativo da un negativo.', { t: 'más por menos: menos' }],
        ['El orden no cambia el producto: (−4) · 3 también es −12.', { r: '(−4) · 3 = −12' }],
      ], 'Repetir una deuda da deuda: positivo por negativo es negativo.'),
      xpHaz('casillas', 'Cada producto es una deuda repetida. Pon el resultado.',
        { filas: [{ tex: '$5 \\cdot (-2)$', r: '−10' }, { tex: '$(-6) \\cdot 3$', r: '−18' }], fichas: ['−10', '10', '−18', '18', '3'], pista: 'Piensa en grupos iguales de deudas y cuenta cuánto suman.' },
        'Con un solo número negativo, el producto es negativo.')],
    ['El patrón que lo explica',
      xpMira('dibujo', '¿Y **menos por menos**? No hay que memorizarlo: basta seguir un patrón.', { dib: columna, v: { n: 0, t: '' }, alto: 214 }, [
        ['En esta columna cada renglón repite el −5 una vez menos que el anterior.', { n: 1 }],
        ['Tres veces −5 es −15 y dos veces −5 es −10.', { n: 2 }],
        ['Al quitar una repetición quitas una deuda: el resultado sube 5.', { t: 'sube de 5 en 5' }],
        ['Siguen 1 · (−5) = −5 y 0 · (−5) = 0. El patrón se mantiene.', { n: 4 }],
        ['El renglón siguiente es (−1) · (−5). Sube otros 5 y da 5.', { n: 5 }],
        ['Y (−2) · (−5) da 10. Para no romper el patrón, menos por menos es más.', { n: 6, t: 'menos por menos: más' }],
      ], 'El patrón sube de forma pareja: por eso el producto de dos negativos es positivo.'),
      xpHaz('casillas', 'Sigue la columna del −3, que ahora sube de 3 en 3.',
        { filas: [{ tex: '$(-1) \\cdot (-3)$', r: '3' }, { tex: '$(-4) \\cdot (-3)$', r: '12' }], fichas: ['3', '−3', '12', '−12', '7'], pista: 'Empieza en 0 · (−3) y baja renglón por renglón sumando siempre lo mismo.' },
        'Dos factores negativos dan un producto positivo.')],
    ['La grabación al revés',
      xpMira('dibujo', 'Otra forma de verlo: **rebobinar un video** de alguien que camina.', { dib: camino, v: { x: 0, a: '', b: '' }, alto: 176 }, [
        ['Alguien camina a la izquierda 2 metros por segundo: su velocidad es −2.', { a: 'velocidad: −2', b: 'ahora: metro 0' }],
        ['Ahora está en el 0. Tres segundos después estará en −6.', { x: -6, b: '(−2) · 3 = −6' }],
        ['Pongamos el video al revés. Tres segundos antes de ahora es el tiempo −3.', { x: 0, a: 'tiempo: −3', b: '' }],
        ['Antes de llegar al 0 venía por la derecha: estaba en el 6.', { x: 6, b: 'estaba en 6' }],
        ['Por eso velocidad negativa por tiempo negativo da una posición positiva.', { b: '(−2) · (−3) = 6' }],
        ['Cada menos es una media vuelta: con dos, quedas otra vez a la derecha.', { a: 'dos vueltas: positivo' }],
      ], 'Caminar al revés, visto al revés, avanza: (−2) · (−3) = 6.'),
      xpHaz('casillas', 'La velocidad es **−5** metros por segundo. ¿En qué metro está en cada momento?',
        { filas: [{ tex: '$\\text{hace 2 segundos}$', r: '10' }, { tex: '$\\text{en 2 segundos}$', r: '−10' }], fichas: ['10', '−10', '7', '−7'], pista: 'El pasado se escribe como un tiempo negativo; multiplica por la velocidad.' },
        '(−5)(−2) = 10 y (−5)(2) = −10.'),
      xpMira('saltos', 'La misma idea con una cadena de saltos: las **veces negativas** la voltean.', { a: -4, meta: 8, min: -12, max: 12 }, [
        ['Cada salto mide −4. Con 1 vez caes en −4.', { de: -4, a: -4 }],
        ['Con 3 veces son tres saltos a la izquierda: caes en −12.', { de: -4, a: -12 }],
        ['Con 0 veces no hay saltos: te quedas en el 0.', { de: -12, a: 0 }],
        ['Si las veces son negativas, la cadena cruza el 0 y se voltea.', { de: 0, a: 8, ms: 2200 }],
        ['Con −2 veces el salto de −4 caes en 8, del lado positivo.', { de: 8, a: 8 }, '$(-4) \\cdot (-2) = 8$'],
      ], 'Las veces negativas voltean la cadena hacia el otro lado del cero.'),
      xpHaz('saltos', 'Cada salto mide **−3**. Arrastra la punta hasta caer en **9**.', { a: -3, meta: 9, min: -12, max: 12, pista: 'Para llegar a la derecha con saltos negativos hay que voltear la cadena.' },
        'Con −3 veces: (−3) · (−3) = 9.')],
    ['Muchos signos menos',
      xpMira('signos', 'Con **tres o más factores**, mira cuántos signos menos hay.', { factores: [3, 2, 4], menos: 2 }, [
        ['Con tres factores positivos, el producto es positivo: 24.', {}],
        ['Pon un signo menos: el producto da una vuelta y queda negativo.', { i: 0 }],
        ['Un segundo menos: otra vuelta, y vuelve a ser positivo.', { i: 1 }],
        ['Un tercer menos: queda negativo de nuevo.', { i: 2 }],
        ['Regla: cantidad par de menos, positivo; cantidad impar, negativo.', {}],
        ['El tamaño no cambia nunca: siempre sale de 3 · 2 · 4, que es 24.', {}],
      ], 'Cuenta los signos menos: par da positivo e impar da negativo.'),
      xpHaz('signos', 'Pon exactamente **dos** signos menos y mira el signo del producto.', { factores: [1, 5, 6], menos: 2, pista: 'Toca dos de los tres números; cada toque cambia su signo.' },
        'Dos signos menos: el producto vuelve a ser positivo.'),
      xpMira('dibujo', 'El **producto** y la **suma** miran cosas distintas. Conviene no confundirlos.', { dib: cuatro, v: { n1: '1', n2: '4', n3: '6', n4: '8', p: '', s: '' }, alto: 170 }, [
        ['La suma no cuenta signos: pesa el tamaño de cada número.', { p: 'producto: 192', s: 'suma: 19' }],
        ['Con −6 y −8 hay dos menos: el producto sigue siendo 192.', { n3: '−6', n4: '−8', s: '' }],
        ['Pero la suma es 1 + 4 − 6 − 8 = −9: pesan más los negativos.', { s: 'suma: −9' }],
        ['Si los menos van en 1 y 4, el producto no cambia.', { n1: '−1', n2: '−4', n3: '6', n4: '8', s: '' }],
        ['La suma ahora es 9: depende de a quiénes les pusiste el menos.', { s: 'suma: 9' }],
      ], 'El producto depende de cuántos menos hay; la suma, de en cuáles números están.'),
      xpHaz('casillas', 'Un producto y una suma: no uses la misma regla.',
        { filas: [{ tex: '$(-2)(-3)(-5)$', r: '−30' }, { tex: '$(-2) + (-3) + 10$', r: '5' }], fichas: ['−30', '30', '5', '−5', '15'], pista: 'En el primero cuenta los menos; en el segundo junta deudas y ganancias.' },
        'Tres menos: producto negativo. En la suma se cancelan deudas con ganancias.')],
    ['Dividir es buscar el factor',
      xpMira('dibujo', '**Dividir** es la pregunta al revés de multiplicar: ¿qué factor falta?', { dib: reparto, v: { d: -4, q: 0, m: 20, a: '', b: '' }, alto: 184 }, [
        ['El signo ÷ se lee «entre». Primero va el dividendo y después el divisor.', { a: '20 ÷ (−4)' }],
        ['Para 20 ÷ (−4) busco un número que, por −4, dé 20.', { a: '(−4) · ? = 20' }],
        ['Con saltos de −4 se llega a 20 si son −5 veces: ese es el cociente.', { q: -5, b: '20 ÷ (−4) = −5' }],
        ['En (−18) ÷ (−3): como (−3) · 6 = −18, el cociente es 6.', { d: -3, q: 6, m: -18, a: '(−18) ÷ (−3)', b: '= 6' }],
        ['En (−21) ÷ 7: como 7 · (−3) = −21, el cociente es −3.', { d: 7, q: -3, m: -21, a: '(−21) ÷ 7', b: '= −3' }],
        ['La regla es la misma: signos iguales dan positivo; distintos, negativo.', { a: 'misma regla de signos', b: '' }],
        ['Entre 0 no se divide: ningún número por 0 da algo distinto de 0.', { q: 0, a: 'entre 0 no se puede' }],
      ], 'El resultado de dividir se llama cociente: por el divisor devuelve el dividendo.'),
      xpHaz('casillas', 'Pregunta qué factor falta y pon cada cociente.',
        { filas: [{ tex: '$30 \\div (-5)$', r: '−6' }, { tex: '$(-32) \\div (-4)$', r: '8' }], fichas: ['−6', '6', '8', '−8', '−35'], pista: 'Comprueba multiplicando tu respuesta por el divisor.' },
        '(−5)(−6) = 30 y (−4)(8) = −32.')],
    ['Potencias y el signo',
      xpMira('dibujo', 'El numerito de arriba es una **potencia**. Con signos, el paréntesis lo cambia todo.', { dib: copias, v: { e: 2, neg: 0, fuera: 0, t: '4²', r: '' }, alto: 184 }, [
        ['La potencia 4² dice: multiplica el 4 por sí mismo, dos veces.', { r: '4 · 4 = 16' }],
        ['Con paréntesis, en (−4)², se repite todo, también el menos.', { neg: 1, t: '(−4)²', r: '' }],
        ['Son dos factores negativos: dos vueltas, y queda positivo.', { r: '(−4)(−4) = 16' }],
        ['Sin paréntesis, en −4², solo se repite el 4; el menos espera afuera.', { neg: 0, fuera: 1, t: '−4²', r: '−(4 · 4) = −16' }],
        ['En (−4)³ hay tres menos, una cantidad impar: da −64.', { neg: 1, fuera: 0, e: 3, t: '(−4)³', r: '(−4)(−4)(−4) = −64' }],
        ['Y un menos de afuera voltea el resultado: −(−4)² es −16.', { fuera: 1, e: 2, t: '−(−4)²', r: '−(16) = −16' }],
      ], 'Solo se repite lo que está pegado al exponente: mira si hay paréntesis.'),
      xpHaz('casillas', 'Calcula mirando dónde está cada menos.',
        { filas: [{ tex: '$(-6)^2$', r: '36' }, { tex: '$-7^2$', r: '−49' }, { tex: '$(-5)^3$', r: '−125' }], fichas: ['36', '−36', '49', '−49', '−125', '125'], pista: 'Escribe los factores que se repiten y cuenta los signos menos.' },
        '(−6)(−6) = 36; −(7 · 7) = −49; (−5)(−5)(−5) = −125.')],
    ['El orden de las operaciones',
      xpMira('capas', 'En una cuenta mezclada hay turnos: **paréntesis, potencias, por y entre, sumas y restas**.', { expr: '10 - 2 * ( 1 - 5 ) ^ 2' }, [
        ['Primero lo de adentro del paréntesis: 1 − 5 es −4.', {}, '$1 - 5 = -4$'],
        ['Después la potencia: −4 por −4 es 16.', {}, '$(-4)^2 = 16$'],
        ['Luego la multiplicación: 2 por 16 es 32.', {}, '$2 \\cdot 16 = 32$'],
        ['Y al final la resta: 10 − 32 es −22.', {}, '$10 - 32 = -22$'],
      ], 'Cada turno se resuelve completo antes de pasar al siguiente.'),
      xpHaz('capas', 'Toca cada operación cuando le llegue su turno.', { expr: '18 - 4 * ( 2 - 5 )', pista: 'Empieza por el paréntesis; la resta de afuera es lo último.' },
        '2 − 5 = −3, 4 · (−3) = −12 y 18 − (−12) = 30.'),
      xpMira('capas', 'Multiplicar y dividir comparten turno: se hacen **de izquierda a derecha**.', { expr: '-24 / 6 * 2 - 3 * -2' }, [
        ['Primero a la izquierda: −24 entre 6 da −4.', {}, '$-24 \\div 6 = -4$'],
        ['Sigue −4 por 2, que da −8.', {}, '$-4 \\cdot 2 = -8$'],
        ['Antes de restar falta otro producto: 3 por −2 da −6.', {}, '$3 \\cdot (-2) = -6$'],
        ['Por último, −8 menos −6: sumando el opuesto queda −2.', {}, '$-8 - (-6) = -2$'],
      ], 'Por y entre se atienden en orden de llegada; sumas y restas van después.'),
      xpHaz('capas', 'Hazlo tú: primero lo de multiplicar y dividir, en orden.', { expr: '-30 / 5 * 3 + 8', pista: 'La división está más a la izquierda: va primero.' },
        '−30 ÷ 5 = −6, −6 · 3 = −18 y −18 + 8 = −10.')],
    ['Errores comunes',
      xpMira('dibujo', 'Cuatro tropiezos que quitan puntos al **multiplicar y dividir** con signos.', { dib: errores([['(−3) · (−5) = −15', '(−3) · (−5) = 15'], ['−6² = 36', '−6² = −36'], ['8 + (−2) · 3 = 18', '8 + (−2) · 3 = 2'], ['−10 ÷ (−2) = −5', '−10 ÷ (−2) = 5']]), v: { ...SIN }, alto: 200 }, [
        ['Primer error: usar la regla de sumar. Menos por menos da más.', { f0: 1 }],
        ['Segundo: elevar el menos sin paréntesis. En −6² solo se eleva el 6.', { f1: 1 }],
        ['Tercero: sumar antes de multiplicar. El producto tiene prioridad.', { f2: 1 }],
        ['Cuarto: dejar negativo un cociente de signos iguales. Queda positivo.', { f3: 1 }],
        ['Revisa siempre dos cosas: el signo y el orden de las operaciones.', {}],
      ], 'Primero decide el orden; después, el signo de cada paso.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$(-9) \\cdot (-4)$', r: '36' }, { tex: '$-8^2$', r: '−64' }, { tex: '$6 + (-5) \\cdot 2$', r: '−4' }], fichas: ['36', '−36', '−64', '64', '−4', '2'], pista: 'Cuenta los menos, busca el paréntesis y haz el producto antes de la suma.' },
        'Dos menos dan 36; el menos de −8² queda afuera; y 6 − 10 = −4.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una bodega se enfría **3 grados cada hora** y ahora marca **0**. ¿Cuánto marcará en 5 horas y cuánto marcaba hace 2?',
        { filas: [{ tex: '$\\text{en 5 horas}$', r: '−15' }, { tex: '$\\text{hace 2 horas}$', r: '6' }], fichas: ['−15', '15', '6', '−6', '−1'], pista: 'El cambio de cada hora es negativo y el pasado es un tiempo negativo.' },
        '(−3)(5) = −15 grados y (−3)(−2) = 6 grados.')],
  ], 'Signos iguales dan positivo y distintos, negativo. Paréntesis, potencias, productos y sumas.');
  EXPLORA['ari-signos-3'].practica = { 'El patrón que lo explica': ['sg-patron'], 'La grabación al revés': ['sg-pelicula', 'taller-saltos'], 'Muchos signos menos': ['signos-condiciones'], 'Dividir es buscar el factor': ['sg-reparte'], 'Potencias y el signo': ['sg-potencias'], 'El orden de las operaciones': ['sg-orden-pasos'], 'Ahora sí, un problema': ['sg-voltea'] };
}
;
//#archivo js/explora-ari-fracciones.js
// Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde cero, con los
// ejercicios intercalados (`practica`). Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const barra = (K, x, y, w, h, d, n, cls = 'fa', desde = 0) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (const i of rango(Math.min(n, d - desde))) s += K.r(x + (desde + i) * w / d, y, w / d, h, cls, 2);
    for (let i = 1; i < d; i++) s += K.l(x + i * w / d, y, x + i * w / d, y + h, 'lm');
    return s;
  };
  const torta = (K, x, y, r, d, n, cls = 'fg') => rango(d).map(i => K.sec(x, y, r, 90 - i * 360 / d, 90 - (i + 1) * 360 / d, i < n ? cls : 'fc')).join('');
  const pie = (K, v, y) => K.t(170, 24, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');

  // Una barra (el entero). v { d: partes, n: pintadas, mal: 1 = cortes disparejos, t, r }
  const entero = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n);
    if (N(v.mal)) {
      const c = [0, 50, 170, 215, 300];
      return pie(K, v, 140) + K.r(20, 50, 300, 52, 'fc', 4) + K.r(20, 50, 50, 52, 'ff', 2) + c.slice(1, -1).map(x => K.l(20 + x, 50, 20 + x, 102, 'lm')).join('');
    }
    return pie(K, v, 140) + barra(K, 20, 50, 300, 52, d, n, 'fa');
  };
  // Tortas: n porciones de 1/d, en las tortas que hagan falta. v { d, n, t, r }
  const tortas = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n), m = Math.max(1, Math.ceil(n / d));
    return pie(K, v, 168) + rango(m).map(i => torta(K, 170 + (i - (m - 1) / 2) * 76, 90, 34, d, Math.max(0, Math.min(d, n - i * d)))).join('');
  };
  // Objetos que se reparten en g grupos iguales y se toman k. v { total, g (0 = sueltos), k, t, r }
  const grupos = (v, K) => {
    const T = N(v.total), g = N(v.g), k = N(v.k), per = g ? T / g : 0, col = Math.ceil(per / 2);
    let h = pie(K, v, 168);
    for (const i of rango(T)) {
      let x = 170 + (i % 8 - 3.5) * 34, y = 62 + Math.floor(i / 8) * 32;
      if (g) { const q = Math.floor(i / per), j = i % per; x = 170 + (q - (g - 1) / 2) * (320 / g) + (j % col - (col - 1) / 2) * 22; y = 68 + Math.floor(j / col) * 28; }
      h += K.c(x, y, 9, i < k ? 'fg' : 'fc');
    }
    for (const q of rango(g)) h += K.r(170 + (q - (g - 1) / 2) * (320 / g) - col * 11 - 4, 52, col * 22 + 8, 62, q * per < k ? 'fn gr' : 'fn d', 10);
    return h;
  };
  // Recta de 0 a hi con cada unidad en d partes y k saltos. v { d, hi, k, t, r }
  const recta = (v, K) => {
    const d = N(v.d), T = d * N(v.hi), X = i => 24 + i * 292 / T, k = N(v.k);
    let h = pie(K, v, 144) + K.l(16, 82, 324, 82, 'gr');
    for (let i = 0; i <= T; i++) h += i % d ? K.l(X(i), 77, X(i), 87, 'lm') : K.l(X(i), 70, X(i), 94, '') + K.t(X(i), 114, i / d, 'b');
    for (const i of rango(k)) h += K.arc((X(i) + X(i + 1)) / 2, 74, (X(1) - X(0)) / 2, 180, 0, 'lg');
    return h + K.c(X(k), 82, 7, 'fG');
  };
  // Dos barras para comparar. v { a, b: numerador y partes de arriba; c, e: de abajo; t, r }
  const dos = (v, K) => pie(K, v, 168) + barra(K, 76, 46, 244, 34, Math.max(1, N(v.b)), N(v.a), 'fa') + barra(K, 76, 100, 244, 34, Math.max(1, N(v.e)), N(v.c), 'fg') +
    K.t(40, 68, v.la || '', 'b ta') + K.t(40, 122, v.lc || '', 'b tg');
  // Suma sobre la misma barra: a partes y luego b. Si no caben, siguen en otra barra. v { d, a, b, t, r }
  const junta = (v, K) => {
    const d = Math.max(1, N(v.d)), a = N(v.a), b = N(v.b);
    let h = pie(K, v, 168) + barra(K, 20, 50, 300, 34, d, a, 'fa') + K.r(20 + a * 300 / d, 50, Math.max(0, Math.min(b, d - a)) * 300 / d, 34, 'fg', 2);
    if (a + b > d) h += barra(K, 20, 100, 300, 34, d, a + b - d, 'fg');
    return h;
  };
  // Rectángulo: c columnas (a pintadas) y f filas (b pintadas dentro de las columnas). v { c, a, f, b, t, r }
  const area = (v, K) => {
    const c = Math.max(1, N(v.c)), f = Math.max(1, N(v.f)), a = N(v.a), b = N(v.b), W = 240 / c, H = 100 / f;
    let h = pie(K, v, 172) + K.r(50, 40, 240, 100, 'fc', 2) + K.r(50, 40, a * W, 100, 'fa', 2) + K.r(50, 40, a * W, b * H, 'fg', 2);
    for (let i = 1; i < c; i++) h += K.l(50 + i * W, 40, 50 + i * W, 140, 'lm');
    for (let i = 1; i < f; i++) h += K.l(50, 40 + i * H, 290, 40 + i * H, 'lm');
    return h;
  };
  // Cuántas veces cabe: L unidades cortadas en d, y k bloques de s partes. v { d, L, s, k, t, r }
  const cabe = (v, K) => {
    const d = Math.max(1, N(v.d)), L = N(v.L), s = Math.max(1, N(v.s)), k = N(v.k), u = 300 / (d * L);
    let h = pie(K, v, 156) + barra(K, 20, 42, 300, 30, d * L, 0);
    for (let i = 0; i <= L; i++) h += K.l(20 + i * d * u, 36, 20 + i * d * u, 78, '') + K.t(20 + i * d * u, 94, i, 's tm');
    for (const i of rango(k)) h += K.r(20 + i * s * u + 1, 104, s * u - 2, 24, i % 2 ? 'fa' : 'fg', 4);
    return h;
  };
  // Una cantidad partida en d partes de `cada`; n tomadas. Abajo, lo que quedó partido en e partes (m tomadas).
  // v { d, n, cada, e, m, t, r }
  const todo = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n), cada = N(v.cada), e = N(v.e), m = N(v.m);
    let h = pie(K, v, 168) + barra(K, 20, 44, 300, 34, d, n, 'fa');
    if (cada) h += rango(d).map(i => K.t(20 + (i + 0.5) * 300 / d, 66, cada, 's')).join('');
    if (e) {
      const x = 20 + n * 300 / d, w = 320 - x;
      h += K.l(x, 80, x, 98, 'lm d') + K.l(320, 80, 320, 98, 'lm d') + barra(K, x, 100, w, 30, e, m, 'fg');
      if (cada) h += rango(e).map(i => K.t(x + (i + 0.5) * w / e, 120, N((d - n) * cada / e), 's')).join('');
    }
    return h;
  };
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 184) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ============================================================================================= 1 · qué es una fracción
  xpLec('ari-fracciones-1', [
    ['Desde cero: partir en partes iguales',
      mira(entero, 'Empecemos con algo de todos los días: una **panela** que se reparte.', { d: 1, n: 0, mal: 0, t: '', r: '' }, [
        ['Esta barra es una panela entera. A lo entero lo llamamos «el entero» o «la unidad».', { t: 'una panela entera' }],
        ['Si la partes en dos pedazos del mismo tamaño, cada uno es una mitad.', { d: 2, n: 1, t: 'una mitad', r: '1/2' }],
        ['En cuatro pedazos iguales, cada uno se llama un cuarto.', { d: 4, t: 'un cuarto', r: '1/4' }],
        ['Mira estos cortes: los pedazos salieron de tamaños distintos.', { mal: 1, t: 'pedazos disparejos', r: '' }],
        ['Aquí ninguno es «un cuarto», aunque sean cuatro: para nombrarlos, deben ser iguales.', { r: 'no son cuartos' }],
        ['Regla de oro: una fracción nombra pedazos iguales de un entero.', { mal: 0, d: 3, n: 1, t: 'un tercio', r: '1/3' }],
      ], 'Fracción: pedazos del mismo tamaño en que se partió un entero.'),
      xpHaz('dibujo', 'Parte la panela en **cuatro** pedazos iguales y deja pintado uno.', { dib: entero, v: { d: 1, n: 0, mal: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('d', 1, 8, 'pedazos'), sl('n', 0, 8, 'pintados')], metas: { d: 4, n: 1 }, pista: 'Primero decide en cuántos pedazos iguales; después cuántos se pintan.' }, 'Un cuarto: se parte en cuatro y se toma uno.')],
    ['Arriba y abajo',
      mira(entero, 'Una fracción se escribe con dos números, uno **arriba** y otro **abajo** de una raya.', { d: 1, n: 0, mal: 0, t: '', r: '' }, [
        ['Partimos la barra en 7 pedazos iguales. Ese 7 va abajo.', { d: 7, t: 'abajo: en cuántas partes', r: '?/7' }],
        ['El número de abajo se llama denominador: dice de qué tamaño es cada pedazo.', { r: 'denominador: 7' }],
        ['Pintamos 4 pedazos. Ese 4 va arriba.', { n: 4, t: 'arriba: cuántas se toman', r: '4/7' }],
        ['El de arriba se llama numerador: cuenta cuántos pedazos tomamos.', { r: 'numerador: 4' }],
        ['4/7 se lee «cuatro séptimos». Así: medios, tercios, cuartos, quintos, sextos.', { t: 'cuatro séptimos' }],
        ['Si abajo hay un número grande, los pedazos son más pequeños.', { d: 10, n: 1, t: 'un décimo es pequeño', r: '1/10' }],
      ], 'Abajo: en cuántas partes iguales. Arriba: cuántas se toman.'),
      xpHaz('casillas', 'Escribe la fracción de cada caso: **arriba** lo tomado y **abajo** el total de pedazos iguales.',
        { filas: [{ tex: '$\\text{3 de 7 pedazos}$', r: '3/7' }, { tex: '$\\text{2 de 9 pedazos}$', r: '2/9' }], fichas: ['3/7', '7/3', '2/9', '9/2', '7/9'], pista: 'El número de pedazos en que se partió todo va abajo.' }, 'Primero abajo el total, arriba lo tomado.')],
    ['Una parte de un grupo',
      mira(grupos, 'El entero no tiene que ser una sola cosa: también puede ser un **grupo** de objetos.', { total: 15, g: 0, k: 0, t: '', r: '' }, [
        ['Tienes 15 botones. Todo el grupo es el entero.', { t: '15 botones', r: 'el entero' }],
        ['Para sacar dos tercios, primero repartimos los botones en 3 grupos iguales.', { g: 3, t: 'tres grupos iguales', r: '15 ÷ 3 = 5' }],
        ['Cada grupo es un tercio y tiene 5 botones.', { k: 5, t: 'un tercio', r: '1/3 de 15 = 5' }],
        ['Dos tercios son dos grupos: 10 botones.', { k: 10, t: 'dos tercios', r: '2/3 de 15 = 10' }],
        ['También sirve contar clases: si hay 10 botones azules de 15, son 10/15 del grupo.', { g: 0, t: 'azules del total', r: '10/15' }],
        ['Ojo: abajo va siempre el total del grupo, no los que faltan.', { t: 'abajo, el total' }],
      ], 'Parte de un grupo: reparte en grupos iguales y toma los que pide el numerador.'),
      mira(grupos, 'Paso a paso: un grupo con **dos clases** de cosas. La pregunta es cuál fracción es cada clase.', { total: 10, g: 0, k: 0, t: '', r: '' }, [
        ['En una finca hay 7 gallinas y 3 patos. Todos juntos son el grupo.', { t: '7 gallinas y 3 patos', r: '7 + 3 = 10' }],
        ['Abajo va el total de animales, que es diez.', { r: 'abajo: 10' }],
        ['Para las gallinas, arriba van las gallinas: siete.', { k: 7, t: 'las gallinas', r: '7/10' }],
        ['Para los patos, arriba van los patos: tres.', { t: 'los patos: los otros 3', r: '3/10' }],
        ['Juntas, las dos fracciones completan el grupo: diez décimos.', { k: 10, t: 'todo el grupo', r: '7/10 y 3/10' }],
      ], 'Arriba la clase que se pregunta; abajo, todo el grupo.'),
      xpHaz('casillas', 'En una caja hay **24** colores. Reparte en grupos iguales y toma lo que pide cada fracción.',
        { filas: [{ tex: '$\\tfrac{1}{4}\\text{ de }24$', r: '6' }, { tex: '$\\tfrac{3}{4}\\text{ de }24$', r: '18' }], fichas: ['6', '18', '4', '8', '21'], pista: 'Halla primero cuánto tiene un grupo.' }, 'Un grupo tiene 6; tres grupos, 18.')],
    ['La fracción en la recta',
      mira(recta, 'Las fracciones también son **puntos** de una recta numérica, entre los números enteros.', { d: 3, hi: 2, k: 0, t: '', r: '' }, [
        ['Una recta con los enteros 0, 1 y 2. Cada unidad está partida en 3.', { t: 'tercios en la recta' }],
        ['Del 0 damos un salto de un tercio.', { k: 1, r: '1/3' }],
        ['Con dos saltos llegamos a dos tercios.', { k: 2, r: '2/3' }],
        ['Con tres saltos completamos el 1: tres tercios son un entero.', { k: 3, r: '3/3 = 1' }],
        ['Podemos seguir: cuatro tercios quedan pasado el 1.', { k: 4, r: '4/3' }],
        ['Cada salto es igual. El de arriba cuenta saltos; el de abajo, su tamaño.', { k: 5, t: 'cinco saltos de un tercio', r: '5/3' }],
      ], 'En la recta: parte cada unidad en las partes de abajo y salta las veces de arriba.', 164),
      xpHaz('dibujo', 'Cada unidad está en **cuartos**. Lleva el punto a $\\tfrac{5}{4}$.', { dib: recta, v: { d: 4, hi: 2, k: 0, t: '', r: '' }, alto: 200,
        manijas: [sl('k', 0, 8, 'saltos de un cuarto')], metas: { k: 5 }, pista: 'Cuenta saltos desde el 0, sin detenerte en el 1.' }, 'Cinco cuartos: un entero y un cuarto más.')],
    ['Más de un entero',
      mira(tortas, '¿Qué pasa si el numerador es **mayor** que el denominador? Hacen falta más tortas.', { d: 3, n: 2, t: '', r: '' }, [
        ['Dos tercios de torta: menos que una torta. Se llama fracción propia.', { t: 'propia: menos de 1', r: '2/3' }],
        ['Tres tercios completan una torta. Eso es igual a 1.', { n: 3, t: 'igual a un entero', r: '3/3 = 1' }],
        ['Con cuatro tercios ya se necesita una segunda torta.', { n: 4, t: 'más de un entero', r: '4/3' }],
        ['Siete tercios llenan dos tortas y sobra un tercio.', { n: 7, t: 'siete tercios', r: '7/3' }],
        ['Si arriba es mayor que abajo, se llama fracción impropia.', { t: 'impropia: más de 1' }],
        ['Compara: arriba menor, menos de 1; iguales, 1; arriba mayor, más de 1.', { r: '2/3, 3/3, 7/3' }],
      ], 'Propia: menos de 1. Igual: vale 1. Impropia: más de 1.', 184),
      xpHaz('casillas', '¿Cuántos **enteros** son estas fracciones?', { filas: [{ tex: '$\\tfrac{4}{4}$', r: '1' }, { tex: '$\\tfrac{10}{5}$', r: '2' }, { tex: '$\\tfrac{9}{3}$', r: '3' }], fichas: ['1', '2', '3', '5', '4'], pista: 'Cada entero necesita tantos pedazos como diga el número de abajo.' }, 'Se cuenta cuántos grupos completos caben.')],
    ['Número mixto',
      mira(tortas, 'Una impropia se puede decir de otra forma: **enteros y un pedazo**. Eso es un número mixto.', { d: 4, n: 9, t: '', r: '' }, [
        ['Aquí hay nueve cuartos: nueve porciones de un cuarto.', { t: 'nueve cuartos', r: '9/4' }],
        ['Con cuatro porciones se llena una torta. Con ocho, dos.', { t: 'dos tortas llenas', r: '4 + 4 = 8' }],
        ['Sobra una porción. En total: dos enteros y un cuarto.', { t: 'dos enteros y un cuarto', r: '2 1/4' }],
        ['Se escribe el entero grande y la fracción al lado: 2 1/4.', { r: '9/4 = 2 1/4' }],
        ['Al revés: tres enteros y dos quintos son tres veces cinco, más dos.', { d: 5, n: 17, t: '3 enteros y 2 quintos', r: '3 · 5 + 2 = 17' }],
        ['O sea, 17 quintos. Se multiplica el entero por el de abajo y se suma el de arriba.', { r: '3 2/5 = 17/5' }],
      ], 'Mixto a impropia: entero por denominador, más numerador.', 184),
      xpHaz('casillas', 'Pasa de una forma a la otra.', { filas: [{ tex: '$\\tfrac{10}{3}$', r: '3 y 1/3' }, { tex: '$2\\,\\tfrac{3}{7}$', r: '17/7' }], fichas: ['3 y 1/3', '1 y 3/3', '17/7', '5/7', '13/7'], pista: 'En la primera forma grupos de tres; en la segunda, multiplica y suma.' }, '10 tercios son 3 grupos y sobra 1; 2 · 7 + 3 = 17.')],
    ['Errores comunes',
      mira(entero, 'Cuatro tropiezos típicos. Míralos una vez para **no caer** en ellos.', { d: 5, n: 2, mal: 0, t: '', r: '' }, [
        ['Error 1: contar lo no pintado. Aquí se pintaron 2 de 5, no 3.', { t: 'lo que se pide', r: '2/5, no 3/5' }],
        ['Error 2: comparar pintados con sin pintar. 2 de 3 no es la fracción del entero.', { r: '2/3 está mal' }],
        ['Abajo va el total de partes: aquí 5, no las que sobran.', { t: 'abajo: todas las partes', r: '2/5' }],
        ['Error 3: pedazos desiguales. Si no son iguales, no hay fracción que valga.', { mal: 1, t: 'cortes disparejos', r: 'no vale' }],
        ['Error 4: leer al revés. 5/4 es más de 1, 4/5 es menos de 1.', { mal: 0, d: 5, n: 4, t: '4/5 es menos de 1', r: '5/4 no es 4/5' }],
      ], 'Antes de escribir: ¿son iguales los pedazos? ¿cuántos hay en total? ¿cuántos se piden?'),
      xpHaz('casillas', 'En una canasta hay 7 aguacates y 4 limones. Fracción **de la canasta** que es cada fruta.',
        { filas: [{ tex: '$\\text{aguacates}$', r: '7/11' }, { tex: '$\\text{limones}$', r: '4/11' }], fichas: ['7/11', '4/11', '7/4', '4/7', '1/11'], pista: 'El entero es la canasta completa: cuenta todas las frutas.' }, 'Abajo va el total de frutas: 11.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un salón de **28** estudiantes, $\\tfrac{4}{7}$ usan gafas. Mueve la perilla hasta cuántos son.', { dib: (v, K) => grupos({ total: 28, g: 0, k: v.k, t: '28 estudiantes', r: '' }, K), v: { k: 0 }, alto: 232,
        manijas: [sl('k', 0, 28, 'con gafas')], metas: { k: 16 }, pista: 'Parte 28 en 7 grupos iguales y toma cuatro.' }, '28 ÷ 7 = 4 y 4 · 4 = 16 estudiantes.')],
  ], 'Fracción: partes iguales de un entero, en una torta, un grupo o la recta.');

  // ============================================================================================= 2 · equivalentes y comparar
  xpLec('ari-fracciones-2', [
    ['Desde cero: la misma cantidad, otro nombre',
      xpMira('barras', 'Dos fracciones distintas pueden decir **exactamente la misma cantidad**.', {}, [
        ['Media panela: una parte de dos.', { barras: [{ n: 1, d: 2, label: '1/2' }] }],
        ['Ahora la misma panela en cuatro: tomamos dos. Ocupa lo mismo.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }] }],
        ['Y en ocho partes tomamos cuatro. Sigue llegando al mismo punto.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }] }],
        ['Las tres son la misma cantidad: las llamamos fracciones equivalentes.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }] }],
        ['Cambiaron el número de pedazos y su tamaño, pero no lo que se come.', { barras: [{ n: 4, d: 8, label: '4/8' }] }],
        ['Pregunta que vas a aprender a responder: ¿cómo saber si dos son equivalentes?', { barras: [{ n: 1, d: 3, label: '1/3' }, { n: 2, d: 6, label: '2/6' }] }],
      ], 'Equivalentes: distinto nombre, la misma cantidad.'),
      xpHaz('barras', 'Corta la barra en **12** partes y llénala hasta valer lo mismo que $\\tfrac{5}{6}$.', { meta: [5, 6], dpide: 12, cortar: true, d: 6, n: 0, pista: 'Cada sexto se vuelve dos pedazos más pequeños.' }, '5/6 es lo mismo que 10/12.')],
    ['Partir más fino: amplificar',
      mira(dos, 'Si cortas **cada pedazo** en varias partes iguales, la cantidad no cambia. Eso se llama amplificar.', { a: 4, b: 9, c: 4, e: 9, la: '4/9', lc: '4/9', t: '', r: '' }, [
        ['Arriba y abajo tenemos 4 pedazos de 9: la misma barra.', { t: 'cuatro novenos' }],
        ['En la de abajo cortamos cada noveno en 3. Ahora hay 27 pedazos.', { c: 12, e: 27, lc: '?', t: 'cada pedazo en 3', r: '9 · 3 = 27' }],
        ['Y los pintados también se partieron en 3: ahora son 12.', { lc: '12/27', r: '4 · 3 = 12' }],
        ['4/9 y 12/27 ocupan lo mismo.', { r: '4/9 = 12/27' }],
        ['Regla: multiplicar arriba y abajo por el mismo número no cambia el valor.', { t: 'misma cantidad', r: '× 3 y × 3' }],
        ['Sumar el mismo número arriba y abajo sí cambia el valor: eso no es amplificar.', { c: 7, e: 12, lc: '7/12', t: 'sumar 3 no sirve', r: '7/12 ≠ 4/9' }],
      ], 'Amplificar: arriba y abajo se multiplican por el mismo número.'),
      xpHaz('casillas', 'Amplifica: arriba va multiplicado por lo mismo que abajo.', { filas: [{ tex: '$\\tfrac{1}{3}$ con 12 abajo', r: '4/12' }, { tex: '$\\tfrac{3}{7}$ con 35 abajo', r: '15/35' }], fichas: ['4/12', '15/35', '10/12', '31/35', '3/12'], pista: 'Mira por cuánto se multiplicó el de abajo.' }, '1 · 4 = 4 y 3 · 5 = 15.')],
    ['Juntar pedazos: simplificar',
      mira(dos, 'Lo contrario: **agrupar** pedazos para que haya menos, pero más grandes. Eso es simplificar.', { a: 16, b: 28, c: 16, e: 28, la: '16/28', lc: '16/28', t: '', r: '' }, [
        ['16 de 28 pedazos pintados: son muchos pedacitos.', { t: 'dieciséis de veintiocho' }],
        ['Juntamos los pedazos de a dos. Quedan 14 bloques.', { c: 8, e: 14, lc: '8/14', t: 'bloques de 2', r: '28 ÷ 2 = 14' }],
        ['De ellos, 8 están pintados.', { r: '16 ÷ 2 = 8' }],
        ['Con bloques de 4: quedan 7 bloques y 4 pintados.', { c: 4, e: 7, lc: '4/7', t: 'bloques de 4', r: '16/28 = 4/7' }],
        ['Divides arriba y abajo por el mismo número, que debe dividir exacto a los dos.', { t: 'dividir arriba y abajo', r: '÷ 4 y ÷ 4' }],
      ], 'Simplificar: dividir arriba y abajo por el mismo número, sin dejar residuo.'),
      xpHaz('casillas', 'Divide arriba y abajo por el número indicado.', { filas: [{ tex: '$\\tfrac{12}{15}$ entre 3', r: '4/5' }, { tex: '$\\tfrac{10}{14}$ entre 2', r: '5/7' }], fichas: ['4/5', '5/7', '9/12', '8/12', '6/7'], pista: 'Haz la división por separado arriba y abajo.' }, '12 ÷ 3 = 4, 15 ÷ 3 = 5.')],
    ['La forma más simple',
      mira(dos, 'Seguimos dividiendo hasta que ningún número, salvo el **1**, divida a los dos.', { a: 30, b: 54, c: 30, e: 54, la: '30/54', lc: '30/54', t: '', r: '' }, [
        ['Queremos la forma más simple de 30/54.', { t: 'treinta cincuenta y cuatroavos' }],
        ['Vamos a dividir arriba y abajo varias veces, mientras se pueda hacer sin que sobre nada.', { t: 'dividir por partes' }],
        ['Los dos son pares: dividimos entre 2.', { c: 15, e: 27, lc: '15/27', r: '30/54 = 15/27' }],
        ['15 y 27 se dividen entre 3.', { c: 5, e: 9, lc: '5/9', r: '15/27 = 5/9' }],
        ['5 y 9 no comparten ningún divisor mayor que 1: terminamos.', { t: 'forma irreducible', r: '5/9' }],
        ['Atajo: dividir una sola vez por el mayor número que sirva, aquí el 6.', { r: '30 ÷ 6 = 5' }],
        ['Esta se llama fracción irreducible: ya no se puede reducir más.', { t: 'ya no se puede más' }],
      ], 'Irreducible: arriba y abajo solo comparten el 1.'),
      xpHaz('casillas', 'Simplifica hasta el final.', { filas: [{ tex: '$\\tfrac{18}{24}$', r: '3/4' }, { tex: '$\\tfrac{21}{49}$', r: '3/7' }], fichas: ['3/4', '3/7', '9/12', '6/8', '7/3'], pista: 'Busca el número más grande que divide a los dos.' }, '18 y 24 entre 6; 21 y 49 entre 7.')],
    ['Comparar con el mismo tamaño',
      mira(dos, '¿Cuál es mayor: 4/9 o 5/12? Primero hacemos que los pedazos sean **del mismo tamaño**.', { a: 4, b: 9, c: 5, e: 12, la: '4/9', lc: '5/12', t: '', r: '' }, [
        ['Los pedazos son de tamaños distintos: no se pueden contar juntos.', { t: 'tamaños distintos' }],
        ['36 se divide exacto entre 9 y entre 12.', { t: 'partes de 36', r: '36 sirve para las dos' }],
        ['4/9 amplificado por 4 es 16/36.', { a: 16, b: 36, la: '16/36', r: '4/9 = 16/36' }],
        ['5/12 amplificado por 3 es 15/36.', { c: 15, e: 36, lc: '15/36', r: '5/12 = 15/36' }],
        ['Ahora los pedazos son iguales: 16 es más que 15.', { t: 'se cuentan', r: '16/36 > 15/36' }],
        ['Por eso 4/9 es mayor que 5/12. El signo > se lee «mayor que».', { r: '4/9 > 5/12' }],
        ['Y el signo < se lee «menor que»: la punta señala siempre a la más pequeña.', { r: '5/12 < 4/9' }],
      ], 'Con el mismo tamaño de pedazo, gana la que tenga más pedazos.'),
      mira(dos, 'Paso a paso: buscar una fracción **en medio** de dos que parecen vecinas.', { a: 1, b: 5, c: 2, e: 5, la: '1/5', lc: '2/5', t: '', r: '' }, [
        ['Entre 1/5 y 2/5 no parece haber ningún quinto.', { t: 'nada en medio', r: '1/5 y 2/5' }],
        ['Cortamos cada quinto en dos: ahora son décimos.', { a: 2, b: 10, c: 4, e: 10, la: '2/10', lc: '4/10', r: '2/10 y 4/10' }],
        ['Entre 2 y 4 décimos aparece 3 décimos.', { c: 3, lc: '3/10', t: 'en medio', r: '3/10' }],
        ['Entonces 1/5 es menor que 3/10, y 3/10 es menor que 2/5.', { r: '1/5 < 3/10 < 2/5' }],
        ['Si todavía no aparece un hueco, corta más fino todavía.', { t: 'más partes, más huecos' }],
      ], 'Para meter una fracción en medio, usa pedazos más pequeños.'),
      xpHaz('casillas', 'Pon la fracción **mayor** de cada pareja. Pista: pasa las dos a doceavos.', { filas: [{ tex: '$\\tfrac{3}{4}\\text{ o }\\tfrac{5}{12}$', r: '3/4' }, { tex: '$\\tfrac{2}{3}\\text{ o }\\tfrac{7}{12}$', r: '2/3' }], fichas: ['3/4', '5/12', '2/3', '7/12'], pista: 'En doceavos: ¿cuántos vale cada una?' }, '3/4 = 9/12 y 2/3 = 8/12.')],
    ['Comparar con la mitad',
      mira(dos, 'A veces no hace falta calcular. Mira de qué lado de **la mitad** cae cada una.', { a: 4, b: 9, c: 6, e: 11, la: '4/9', lc: '6/11', t: '', r: '' }, [
        ['¿Cuántos novenos son la mitad? Cuatro y medio. Así que 4/9 queda antes.', { t: '4/9 es menos que 1/2', r: '4 es menos que 4.5' }],
        ['¿Y 6/11? La mitad son 5 y medio onceavos: 6 es más.', { t: '6/11 es más que 1/2', r: '6 es más que 5.5' }],
        ['Entonces 4/9 es menor que 6/11, sin sacar denominador común.', { r: '4/9 < 6/11' }],
        ['Otro atajo: mismo número arriba. Cinco pedazos de cuáles son más grandes.', { a: 5, b: 9, c: 5, e: 11, la: '5/9', lc: '5/11', t: 'mismo numerador', r: '' }],
        ['Los novenos son más grandes que los onceavos: 5/9 gana.', { r: '5/9 > 5/11' }],
        ['Con el numerador igual, el denominador menor es la fracción mayor.', { t: 'menos partes, más grandes' }],
      ], 'Mitad como referencia; con igual numerador, gana el denominador menor.'),
      xpHaz('casillas', 'Pon la fracción **menor** de cada pareja.', { filas: [{ tex: '$\\tfrac{3}{10}\\text{ o }\\tfrac{4}{7}$', r: '3/10' }, { tex: '$\\tfrac{6}{13}\\text{ o }\\tfrac{6}{17}$', r: '6/17' }], fichas: ['3/10', '4/7', '6/13', '6/17'], pista: 'La primera con la mitad; la segunda, por el tamaño del pedazo.' }, '3/10 está antes de la mitad; los diecisieteavos son más pequeños.')],
    ['Errores comunes',
      mira(dos, 'Tres errores que engañan a cualquiera. Míralos **con la barra**.', { a: 1, b: 3, c: 2, e: 4, la: '1/3', lc: '2/4', t: '', r: '' }, [
        ['Sumar 1 arriba y abajo: 1/3 se vuelve 2/4.', { t: 'sumar no es amplificar' }],
        ['Las barras no miden lo mismo: 1/3 no es igual a 2/4.', { r: '1/3 ≠ 2/4' }],
        ['Error 2: «mayor número abajo, mayor fracción». 1/12 es más pequeña que 1/5.', { a: 1, b: 12, c: 1, e: 5, la: '1/12', lc: '1/5', t: 'pedazos más chicos', r: '1/12 < 1/5' }],
        ['Error 3: simplificar solo arriba. 6/10 no es 3/10.', { a: 6, b: 10, c: 3, e: 10, la: '6/10', lc: '3/10', t: 'solo arriba: mal', r: '' }],
        ['Hay que dividir los dos: 6/10 es 3/5.', { c: 3, e: 5, lc: '3/5', r: '6/10 = 3/5' }],
        ['Prueba rápida: una fracción y su versión simplificada deben ocupar lo mismo en la barra.', { t: 'comprueba con la barra' }],
      ], 'Lo que haces arriba, lo haces abajo, y siempre multiplicando o dividiendo.'),
      xpHaz('casillas', 'Pon la fracción que de verdad es igual.', { filas: [{ tex: '$\\tfrac{4}{14}$', r: '2/7' }, { tex: '$\\tfrac{5}{6}$', r: '15/18' }], fichas: ['2/7', '15/18', '2/14', '8/9', '4/7'], pista: 'Divide o multiplica arriba y abajo por lo mismo.' }, '4/14 entre 2; 5/6 por 3.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Nora leyó $\\tfrac{7}{10}$ de un libro y Julio $\\tfrac{5}{8}$ del mismo. Pasa los dos a cuarentavos.', { filas: [{ tex: '$\\tfrac{7}{10}$', r: '28/40' }, { tex: '$\\tfrac{5}{8}$', r: '25/40' }], fichas: ['28/40', '25/40', '37/40', '35/40', '30/40'], pista: 'Cuántas veces cabe 10 en 40, y cuántas 8.' }, 'Nora leyó más: 28 contra 25 de 40.')],
  ], 'Equivalentes: multiplicar o dividir arriba y abajo. Para comparar, pedazos del mismo tamaño.');

  // ============================================================================================= 3 · sumar y restar
  xpLec('ari-fracciones-3', [
    ['Desde cero: juntar pedazos iguales',
      mira(junta, 'Sumar es **juntar**. Con fracciones se juntan pedazos del mismo tamaño y se cuentan.', { d: 11, a: 0, b: 0, t: '', r: '' }, [
        ['Una barra de 11 cuadros: cada cuadro es un onceavo.', { t: 'onceavos' }],
        ['Primero tomamos 2 cuadros.', { a: 2, r: '2/11' }],
        ['Luego otros 5, del mismo tamaño.', { b: 5, r: '2/11 + 5/11' }],
        ['En total hay 7 cuadros pintados.', { t: 'se cuentan los cuadros', r: '2/11 + 5/11 = 7/11' }],
        ['El 11 de abajo no cambia: solo dice el tamaño del cuadro.', { r: 'abajo queda 11' }],
        ['Es como contar frutas: 2 mangos más 5 mangos son 7 mangos.', { t: '2 + 5 = 7 onceavos' }],
        ['Las frutas del mismo tipo se cuentan juntas; los pedazos del mismo tamaño también.', { r: 'mismo tipo, mismo tamaño' }],
      ], 'Mismo tamaño de pedazo: se suman los de arriba y el de abajo no cambia.'),
      xpHaz('dibujo', 'Pinta primero $\\tfrac{5}{12}$ (azul) y después $\\tfrac{4}{12}$ (amarillo).', { dib: junta, v: { d: 12, a: 0, b: 0, t: '', r: '' }, alto: 256,
        manijas: [sl('a', 0, 12, 'primero'), sl('b', 0, 12, 'después')], metas: { a: 5, b: 4 }, pista: 'Cada perilla cuenta cuadros de la barra de doce.' }, 'Juntos son 9 de los 12 cuadros.')],
    ['Sumar y restar con el mismo abajo',
      mira(junta, 'Restar es **quitar**: de lo que hay, se sacan pedazos del mismo tamaño.', { d: 8, a: 7, b: 0, t: '', r: '' }, [
        ['Quedaron 7 octavos de una torta.', { t: 'hay 7 octavos', r: '7/8' }],
        ['Alguien come 2 octavos.', { a: 5, t: 'quitamos 2', r: '7/8 − 2/8' }],
        ['Al final quedan 5 octavos.', { r: '7/8 − 2/8 = 5/8' }],
        ['Si sumas y pasas del entero, el resultado es una impropia.', { a: 6, b: 5, t: 'más de un entero', r: '6/8 + 5/8 = 11/8' }],
        ['11 octavos son 1 entero y 3 octavos.', { r: '11/8 = 1 3/8' }],
        ['Siempre mira primero que los de abajo sean iguales.', { t: 'mismo abajo, listo' }],
        ['Si no lo son, todavía no se puede operar: toca igualarlos, como verás enseguida.', { t: 'primero igualar' }],
      ], 'Con el mismo denominador: se suman o restan los numeradores.'),
      xpHaz('casillas', 'Cuenta pedazos del mismo tamaño.', { filas: [{ tex: '$\\tfrac{9}{13} - \\tfrac{4}{13}$', r: '5/13' }, { tex: '$\\tfrac{5}{7} + \\tfrac{3}{7}$', r: '8/7' }], fichas: ['5/13', '8/7', '13/13', '8/14', '5/26'], pista: 'El número de abajo no se toca.' }, '9 − 4 = 5 y 5 + 3 = 8.')],
    ['Pedazos distintos no se suman',
      mira(dos, '¿Y si los pedazos tienen **tamaños distintos**? No se pueden contar todavía.', { a: 1, b: 2, c: 1, e: 5, la: '1/2', lc: '1/5', t: '', r: '' }, [
        ['Media barra y un quinto de barra: tamaños diferentes.', { t: 'tamaños distintos' }],
        ['Decir «2 pedazos» no dice cuánto hay.', { r: '¿dos qué?' }],
        ['Cortamos cada medio en 5: ahora hay décimos.', { a: 5, b: 10, la: '5/10', t: 'ahora en décimos', r: '1/2 = 5/10' }],
        ['Cada quinto en 2: también décimos.', { c: 2, e: 10, lc: '2/10', r: '1/5 = 2/10' }],
        ['Ya son del mismo tamaño: 5 más 2 son 7 décimos.', { r: '5/10 + 2/10 = 7/10' }],
        ['A ese tamaño que sirve a las dos lo llamamos denominador común.', { t: 'denominador común: 10' }],
      ], 'Primero se igualan los tamaños; después se suman.'),
      xpHaz('barras', 'Corta en **6** partes y llena lo que vale $\\tfrac{1}{3}$: así se prepara para sumarlo con sextos.', { meta: [1, 3], dpide: 6, cortar: true, d: 3, n: 0, pista: 'Cada tercio son dos sextos.' }, '1/3 es 2/6.')],
    ['El denominador común más pequeño',
      mira(dos, '¿Qué tamaño conviene? El **más pequeño** número que se divide exacto entre los dos.', { a: 3, b: 10, c: 1, e: 4, la: '3/10', lc: '1/4', t: '', r: '' }, [
        ['Queremos sumar 3/10 y 1/4.', { t: 'diez y cuatro' }],
        ['Múltiplos de 10: 10, 20, 30, 40.', { r: '10, 20, 30, 40' }],
        ['Múltiplos de 4: 4, 8, 12, 16, 20.', { r: '4, 8, 12, 16, 20' }],
        ['El primero que aparece en las dos listas es 20.', { r: 'común: 20' }],
        ['Ahora 3/10 es 6/20 y 1/4 es 5/20.', { a: 6, b: 20, c: 5, e: 20, la: '6/20', lc: '5/20', r: '6/20 y 5/20' }],
        ['El 40 también sirve, pero hace cuentas más largas.', { t: '20 es el más pequeño' }],
        ['Para dos números sin nada en común, como 4 y 7, el más pequeño es su producto: 28.', { t: '4 y 7 comparten 28' }],
      ], 'Denominador común más pequeño: el primer múltiplo que comparten los dos.'),
      xpHaz('casillas', '¿Cuál es el denominador común **más pequeño**?', { filas: [{ tex: '$\\tfrac{1}{6}\\text{ y }\\tfrac{1}{10}$', r: '30' }, { tex: '$\\tfrac{1}{9}\\text{ y }\\tfrac{1}{12}$', r: '36' }], fichas: ['30', '36', '60', '108', '16'], pista: 'Escribe los múltiplos del mayor y busca el primero que sirva para el otro.' }, '30 y 36 son los primeros que comparten.')],
    ['Sumar y restar con distintos',
      mira(junta, 'Ahora el proceso completo: **igualar, operar y revisar**.', { d: 20, a: 0, b: 0, t: '', r: '' }, [
        ['Pintamos 6 veinteavos, que valen 3/10.', { a: 6, t: '3/10 son 6/20', r: '6/20' }],
        ['Añadimos 5 veinteavos, que valen 1/4.', { b: 5, t: '1/4 son 5/20', r: '6/20 + 5/20' }],
        ['En total, 11 veinteavos.', { r: '3/10 + 1/4 = 11/20' }],
        ['Para restar se hace igual: 4/5 menos 1/3. El común es 15.', { d: 15, a: 12, b: 0, t: '4/5 son 12/15', r: '12/15' }],
        ['Quitamos 1/3, que son 5 quinceavos.', { a: 7, t: 'quitamos 5/15', r: '12/15 − 5/15' }],
        ['Contamos lo que sobra: quedan 7 quinceavos.', { r: '4/5 − 1/3 = 7/15' }],
      ], 'Igualar los de abajo, y luego sumar o restar los de arriba.'),
      mira(junta, 'Paso a paso: ¿cuánto **se gastó** si sabes cuánto había y cuánto quedó?', { d: 10, a: 8, b: 0, t: '', r: '' }, [
        ['Un galón estaba lleno hasta 4/5. Luego marcó solo 1/2.', { t: 'había 4/5, quedó 1/2' }],
        ['Los dos tamaños distintos se pasan a décimos.', { r: '4/5 = 8/10, 1/2 = 5/10' }],
        ['Lo gastado es lo que había menos lo que quedó.', { t: 'había − quedó', r: '8/10 − 5/10' }],
        ['Quitamos 5 décimos de los 8 que había.', { a: 3, r: '8/10 − 5/10 = 3/10' }],
        ['Se gastaron 3 décimos del galón. Comprueba: 3/10 más 5/10 son 8/10.', { t: 'comprobar sumando', r: 'se gastó 3/10' }],
      ], 'Lo que se gastó es la diferencia entre antes y después.'),
      xpHaz('casillas', 'Iguala los de abajo antes de operar.', { filas: [{ tex: '$\\tfrac{1}{2} + \\tfrac{2}{7}$', r: '11/14' }, { tex: '$\\tfrac{5}{6} - \\tfrac{2}{9}$', r: '11/18' }], fichas: ['11/14', '11/18', '3/9', '3/15', '9/14'], pista: 'El común de 2 y 7 es 14; el de 6 y 9 es 18.' }, '7/14 + 4/14 y 15/18 − 4/18.')],
    ['Con números mixtos',
      mira(junta, 'Con **enteros y pedazos**, conviene pasarlo todo a pedazos del mismo tamaño.', { d: 5, a: 0, b: 0, t: '', r: '' }, [
        ['3 enteros menos 1 y 2/5. ¿Cuánto queda?', { t: '3 − 1 2/5' }],
        ['Tres enteros son 15 quintos.', { a: 5, b: 10, r: '3 = 15/5' }],
        ['Uno y dos quintos son 7 quintos.', { t: '1 2/5 = 7/5', r: '7/5' }],
        ['Restamos: 15 quintos menos 7 son 8 quintos.', { a: 5, b: 3, r: '15/5 − 7/5 = 8/5' }],
        ['Ocho quintos son 1 entero y 3 quintos.', { t: '8/5 = 1 3/5' }],
        ['Si sumas mixtos, es igual: primero todo a pedazos, después a sumar.', { r: '1 3/5' }],
        ['Al final, si quieres, convierte la respuesta otra vez a número mixto.', { t: 'volver a mixto' }],
      ], 'Un mixto se vuelve impropia y luego se opera.'),
      xpHaz('casillas', 'Pasa primero cada mixto a pedazos.', { filas: [{ tex: '$1\\,\\tfrac{2}{7} + \\tfrac{3}{7}$', r: '12/7' }, { tex: '$2 - \\tfrac{5}{9}$', r: '13/9' }], fichas: ['12/7', '13/9', '6/7', '3/9', '15/7'], pista: 'Un entero son tantos pedazos como diga el de abajo.' }, '9/7 + 3/7 y 18/9 − 5/9.')],
    ['Errores comunes',
      mira(dos, 'El error más famoso: sumar **arriba con arriba y abajo con abajo**.', { a: 1, b: 2, c: 2, e: 4, la: '1/2', lc: '2/4', t: '', r: '' }, [
        ['Media más media: alguien suma 1 + 1 y 2 + 2.', { t: '¿1/2 + 1/2 = 2/4?' }],
        ['Pero 2/4 es media barra. Dos mitades deben ser un entero.', { r: '2/4 es solo la mitad' }],
        ['Lo correcto: 1/2 + 1/2 = 2/2, un entero.', { c: 2, e: 2, lc: '2/2', t: 'lo correcto', r: '1/2 + 1/2 = 1' }],
        ['Otro error: sumar los de arriba sin igualar antes los tamaños.', { a: 1, b: 3, c: 1, e: 6, la: '1/3', lc: '1/6', t: 'tamaños distintos', r: '' }],
        ['1/3 + 1/6 es 2/6 + 1/6, no 2/6.', { a: 2, b: 6, la: '2/6', r: '2/6 + 1/6 = 3/6' }],
        ['Antes de entregar, pregunta si el resultado tiene sentido: debe ser mayor que cada sumando.', { t: '¿tiene sentido?' }],
      ], 'El de abajo no se suma: dice el tamaño del pedazo.'),
      mira(junta, 'Paso a paso: ¿cuándo una suma completa **exactamente un entero**?', { d: 8, a: 5, b: 0, t: '', r: '' }, [
        ['Tenemos 5 octavos pintados de una barra.', { t: '5 octavos', r: '5/8' }],
        ['Para llegar al entero, faltan 3 octavos.', { b: 3, r: '5/8 + 3/8 = 8/8' }],
        ['Arriba quedó igual que abajo: eso es exactamente 1.', { t: 'un entero completo', r: '8/8 = 1' }],
        ['Con tamaños distintos, primero igualas: 1/4 más 6/8 son 2/8 más 6/8.', { a: 2, b: 6, t: '1/4 = 2/8', r: '1/4 + 6/8 = 8/8' }],
        ['También sirve para armar pedazos: tres tamaños que juntos llenen una marca.', { a: 4, b: 2, t: 'llenar hasta la marca', r: '1/2 + 2/8 = 6/8' }],
      ], 'La suma es 1 cuando, ya igualada, arriba y abajo coinciden.'),
      xpHaz('casillas', 'Elige el resultado correcto, no el del error.', { filas: [{ tex: '$\\tfrac{1}{4} + \\tfrac{1}{4}$', r: '2/4' }, { tex: '$\\tfrac{1}{5} + \\tfrac{1}{2}$', r: '7/10' }], fichas: ['2/4', '7/10', '2/8', '2/7'], pista: 'Primero iguala el tamaño; el de abajo no se suma.' }, '2/4 es media; y 2/10 + 5/10 = 7/10.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Para ir al colegio, Iván hace $\\tfrac{2}{7}$ del camino en bus y $\\tfrac{1}{2}$ en bici. ¿Cuánto lleva y cuánto falta?', { filas: [{ tex: '$\\text{lleva}$', r: '11/14' }, { tex: '$\\text{falta}$', r: '3/14' }], fichas: ['11/14', '3/14', '3/9', '6/9', '9/14'], pista: 'Pasa todo a catorceavos; el camino completo son 14/14.' }, '4/14 + 7/14 = 11/14, faltan 3/14.')],
  ], 'Para sumar y restar: igualar el tamaño, operar arriba y simplificar si se puede.');

  // ============================================================================================= 4 · multiplicar y dividir
  xpLec('ari-fracciones-4', [
    ['Desde cero: varias veces un pedazo',
      mira(junta, 'Multiplicar un número por una fracción es **repetir** el pedazo varias veces.', { d: 7, a: 0, b: 0, t: '', r: '' }, [
        ['Cada vaso lleva 2/7 de una jarra.', { t: 'un vaso: 2/7' }],
        ['Un vaso: 2 séptimos.', { a: 2, r: '2/7' }],
        ['Dos vasos: 2 más 2, son 4 séptimos.', { a: 2, b: 2, r: '2 · 2/7 = 4/7' }],
        ['Tres vasos: 6 séptimos.', { b: 4, r: '3 · 2/7 = 6/7' }],
        ['Regla: se multiplica solo el de arriba por las veces.', { t: 'veces por numerador', r: '3 · 2 = 6' }],
        ['El tamaño del pedazo, 7, no cambia.', { r: '6/7' }],
        ['Si el resultado pasa de un entero, queda una fracción impropia y está perfecto.', { t: 'puede pasar de 1' }],
      ], 'Número por fracción: se multiplica el numerador y el denominador queda igual.'),
      xpHaz('casillas', 'Repite el pedazo las veces que se piden.', { filas: [{ tex: '$5 \\cdot \\tfrac{2}{11}$', r: '10/11' }, { tex: '$4 \\cdot \\tfrac{3}{5}$', r: '12/5' }], fichas: ['10/11', '12/5', '7/11', '12/20', '10/55'], pista: 'Solo el de arriba se multiplica.' }, '5 · 2 = 10 y 4 · 3 = 12.')],
    ['Una parte de otra parte',
      mira(area, '¿Qué significa **2/3 de 5/7**? Tomar una parte de algo que ya es una parte.', { c: 7, a: 0, f: 1, b: 0, t: '', r: '' }, [
        ['Un terreno cortado en 7 franjas.', { t: '7 franjas' }],
        ['Pintamos 5 franjas: eso es 5/7.', { a: 5, r: '5/7' }],
        ['Ahora cortamos en 3 filas.', { f: 3, t: 'y en 3 filas', r: 'quedan 21 casillas' }],
        ['De lo pintado, tomamos 2 de las 3 filas.', { b: 2, t: '2/3 de 5/7' }],
        ['Quedan 2 por 5, o sea 10 casillas, de las 21.', { r: '10/21' }],
        ['Por eso 2/3 por 5/7 es 10/21.', { t: '«de» es «por»', r: '2/3 · 5/7 = 10/21' }],
        ['La palabra «de» entre dos fracciones siempre se traduce como multiplicación.', { r: '«2/3 de 5/7»' }],
      ], 'La parte de una parte se multiplica.'),
      xpHaz('dibujo', 'Pinta en el rectángulo $\\tfrac{1}{2}$ de $\\tfrac{3}{5}$: primero las franjas y luego las filas.', { dib: area, v: { c: 5, a: 0, f: 2, b: 0, t: 'la mitad de 3/5', r: '' }, alto: 260,
        manijas: [sl('a', 0, 5, 'franjas'), sl('b', 0, 2, 'filas')], metas: { a: 3, b: 1 }, pista: 'Primero las tres quintas partes; después la mitad de las filas.' }, '3 casillas de 10: 3/10.')],
    ['Multiplicar arriba y abajo',
      mira(area, 'La regla corta: **arriba por arriba** y **abajo por abajo**. Después se simplifica.', { c: 4, a: 3, f: 5, b: 2, t: '', r: '' }, [
        ['Queremos 2/5 de 3/4.', { t: '2/5 · 3/4' }],
        ['Arriba: 2 por 3 son 6 casillas pintadas.', { r: 'arriba 2 · 3 = 6' }],
        ['Abajo: 5 por 4 son 20 casillas en total.', { r: 'abajo 5 · 4 = 20' }],
        ['El resultado es 6/20.', { r: '6/20' }],
        ['Dividimos entre 2 arriba y abajo: 3/10.', { r: '6/20 = 3/10' }],
        ['También se puede simplificar antes, entre un número de arriba y uno de abajo.', { t: 'simplificar antes' }],
      ], 'Multiplicar: numerador por numerador y denominador por denominador.', 196),
      mira(area, 'Paso a paso: cuando los números son grandes, conviene **simplificar antes** de multiplicar.', { c: 7, a: 3, f: 6, b: 1, t: '', r: '' }, [
        ['Queremos 9/14 por 7/12.', { t: '9/14 · 7/12' }],
        ['9 y 12 se dividen entre 3: quedan 3 y 4.', { r: '9 → 3 y 12 → 4' }],
        ['7 y 14 se dividen entre 7: quedan 1 y 2.', { t: 'simplificar en cruz', r: '7 → 1 y 14 → 2' }],
        ['Ahora la cuenta es pequeña: 3 por 1, y 2 por 4.', { r: '3/2 · 1/4' }],
        ['El resultado es 3 octavos, ya simplificado.', { t: 'resultado', r: '3 · 1 = 3 y 2 · 4 = 8' }],
      ], 'Simplificar antes deja números pequeños.', 196),
      xpHaz('casillas', 'Multiplica y simplifica el resultado.', { filas: [{ tex: '$\\tfrac{8}{15} \\cdot \\tfrac{5}{12}$', r: '2/9' }, { tex: '$\\tfrac{4}{7} \\cdot \\tfrac{7}{10}$', r: '2/5' }], fichas: ['2/9', '2/5', '13/27', '11/17', '9/10'], pista: 'Multiplica arriba y abajo y luego divide los dos por el mayor número posible.' }, '40/180 = 2/9 y 28/70 = 2/5.')],
    ['Dividir: cuántas veces cabe',
      mira(cabe, 'Dividir también es preguntar **cuántas veces cabe** una cantidad en otra.', { d: 5, L: 3, s: 1, k: 0, t: '', r: '' }, [
        ['Tienes 3 litros de chicha y vasos de 1/5 de litro.', { t: '3 litros, vasos de 1/5' }],
        ['En un litro caben 5 vasos.', { k: 5, r: '1 L = 5 vasos' }],
        ['En dos litros, 10 vasos.', { k: 10, r: '2 L = 10 vasos' }],
        ['En tres litros, 15 vasos.', { k: 15, r: '3 ÷ 1/5 = 15' }],
        ['Si el vaso es de 3/5, cada uno ocupa tres quintos.', { s: 3, k: 0, t: 'vaso de 3/5', r: '' }],
        ['El litro tiene 5 quintos, y 3 litros reúnen 15 quintos en total.', { r: '3 L = 15 quintos' }],
        ['Caben 5 vasos de 3/5 en 3 litros.', { k: 5, r: '3 ÷ 3/5 = 5' }],
      ], 'Dividir es contar cuántas veces cabe.', 164),
      mira(cabe, 'Paso a paso: cuando hay fracciones por los dos lados, primero se pasa todo al **mismo tamaño**.', { d: 6, L: 3, s: 5, k: 0, t: '', r: '' }, [
        ['¿Cuántas veces cabe 5/6 de litro en 5/2 litros?', { t: '5/2 ÷ 5/6' }],
        ['5/2 son 15/6: lo mismo en sextos.', { r: '5/2 = 15/6' }],
        ['Cada recipiente gasta 5 sextos.', { k: 1, t: 'un recipiente', r: '5/6' }],
        ['Dos recipientes gastan 10 sextos.', { k: 2, r: '10/6' }],
        ['Tres gastan 15 sextos: justo lo que hay. Caben 3.', { k: 3, t: 'caben 3', r: '15 ÷ 5 = 3' }],
      ], 'Mismo tamaño de pedazo: luego se dividen los de arriba.', 164),
      xpHaz('dibujo', '¿Cuántos vasos de $\\tfrac{2}{3}$ de litro caben en **4** litros? Mueve la perilla.', { dib: cabe, v: { d: 3, L: 4, s: 2, k: 0, t: '4 litros, vasos de 2/3', r: '' }, alto: 220,
        manijas: [sl('k', 0, 8, 'vasos')], metas: { k: 6 }, pista: 'Cada litro son 3 tercios y cada vaso gasta 2.' }, '12 tercios ÷ 2 = 6 vasos.')],
    ['Dividir es multiplicar al revés',
      mira(cabe, 'Un atajo: dividir entre una fracción es **multiplicar por ella volteada**.', { d: 5, L: 2, s: 2, k: 0, t: '', r: '' }, [
        ['¿Cuántos vasos de 2/5 en 2 litros?', { t: '2 ÷ 2/5' }],
        ['Cada litro son 5 quintos. Dos litros son 10 quintos.', { r: '2 · 5 = 10' }],
        ['Cada vaso gasta 2 quintos: caben 10 entre 2, o sea 5.', { k: 5, r: '10 ÷ 2 = 5' }],
        ['Hicimos 2 por 5 y entre 2: eso es multiplicar por 5/2.', { t: 'multiplicar por 5/2', r: '2 · 5/2 = 5' }],
        ['Voltear una fracción es cambiar arriba y abajo. Se llama recíproco.', { r: '2/5 → 5/2' }],
        ['Se voltea la segunda, la que divide. Nunca la primera.', { t: 'la segunda se voltea' }],
        ['Piensa en el recíproco como la fracción que, multiplicada por la original, da 1.', { r: '2/5 · 5/2 = 1' }],
      ], 'a ÷ b: multiplica a por b volteada.', 164),
      xpHaz('casillas', 'Divide multiplicando por la segunda volteada.', { filas: [{ tex: '$\\tfrac{2}{3} \\div \\tfrac{4}{7}$', r: '7/6' }, { tex: '$\\tfrac{4}{5} \\div \\tfrac{2}{15}$', r: '6' }], fichas: ['7/6', '6', '8/21', '8/75', '6/7'], pista: 'Cambia el ÷ por · y voltea la segunda; luego simplifica.' }, '14/12 = 7/6 y 60/10 = 6.')],
    ['Repartir un pedazo',
      mira(junta, '¿Y dividir una fracción entre un número? Es **repartirla** en partes iguales.', { d: 7, a: 4, b: 0, t: '', r: '' }, [
        ['Quedan 4/7 de una torta.', { t: 'quedan 4/7', r: '4/7' }],
        ['La repartimos entre 2: cada uno recibe la mitad de eso.', { a: 2, b: 2, r: '4/7 ÷ 2 = 2/7' }],
        ['Si entre 3 no alcanza exacto, se corta más fino.', { d: 21, a: 12, b: 0, t: 'cortes más finos', r: '4/7 = 12/21' }],
        ['12 veintiunavos entre 3: cada uno recibe 4.', { a: 4, r: '4/7 ÷ 3 = 4/21' }],
        ['Regla: multiplicar abajo por el número entre quien se reparte.', { t: 'multiplica abajo', r: '7 · 3 = 21' }],
        ['Es la misma regla: ÷ 3 es por 1/3, el recíproco de 3.', { t: '÷ 3 es · 1/3' }],
        ['Comprueba multiplicando: lo que recibe cada uno, por tres, devuelve lo repartido.', { r: '4/21 · 3 = 4/7' }],
      ], 'Fracción entre número: el número multiplica al denominador.'),
      xpHaz('casillas', 'Reparte: el número multiplica abajo.', { filas: [{ tex: '$\\tfrac{2}{5} \\div 3$', r: '2/15' }, { tex: '$\\tfrac{5}{8} \\div 2$', r: '5/16' }], fichas: ['2/15', '5/16', '6/5', '5/4', '2/8'], pista: 'El pedazo que recibe cada uno es más pequeño que el original.' }, '5 · 3 = 15 y 8 · 2 = 16.')],
    ['Errores comunes',
      mira(cabe, 'Dos creencias que fallan: «multiplicar **siempre agranda**» y «voltear la que sea».', { d: 5, L: 2, s: 1, k: 0, t: '', r: '' }, [
        ['10 por 1/5 no agranda: son 2. Es una parte de 10.', { t: 'por menos de 1, achica', r: '10 · 1/5 = 2' }],
        ['Dividir entre 1/5 sí agranda: caben 10 vasos en 2 litros.', { k: 10, t: 'entre menos de 1, agranda', r: '2 ÷ 1/5 = 10' }],
        ['Al dividir se voltea solo la segunda.', { t: 'solo la segunda', r: '' }],
        ['Al multiplicar no se busca denominador común.', { t: 'sin común al multiplicar', r: '' }],
        ['Y al sumar sí se necesita: no confundas las dos reglas.', { t: 'sumar: sí · por: no' }],
        ['Con más de 1 es al revés: 10 por 3/2 sube a 15; 15 entre 3/2 baja a 10.', { t: 'más de 1: al revés', r: '10 · 3/2 = 15' }],
      ], 'Antes de calcular, decide si el resultado debe crecer o achicarse.', 164),
      xpHaz('casillas', 'Piensa si debe crecer o achicarse y calcula.', { filas: [{ tex: '$15 \\cdot \\tfrac{1}{3}$', r: '5' }, { tex: '$15 \\div \\tfrac{1}{3}$', r: '45' }], fichas: ['5', '45', '3', '12', '18'], pista: 'Por un tercio, la tercera parte; entre un tercio, cuántos tercios caben.' }, 'La tercera parte es 5; en 15 caben 45 tercios.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una cinta de **6 m** se corta en trozos de $\\tfrac{2}{5}$ m y cada trozo gasta $\\tfrac{3}{4}$ de su largo en un moño.', { filas: [{ tex: '$\\text{trozos}$', r: '15' }, { tex: '$\\text{metros por moño}$', r: '3/10' }], fichas: ['15', '3/10', '12/5', '8/15', '5/9'], pista: 'Primero cuántas veces cabe el trozo en 6; después, una parte de un trozo.' }, '6 ÷ 2/5 = 15 y 3/4 · 2/5 = 3/10.')],
  ], 'Por: arriba y abajo. Entre: se multiplica por la segunda volteada.');

  // ============================================================================================= 5 · problemas
  xpLec('ari-fracciones-5', [
    ['Desde cero: la parte de qué',
      mira(todo, 'En un problema, la fracción casi siempre es parte **de algo**. Ese algo es el todo.', { d: 9, n: 0, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['Un bus con 45 pasajeros.', { t: '45 pasajeros: el todo' }],
        ['Dice: 4/9 son estudiantes. El todo son los 45.', { n: 4, r: '4/9 de 45' }],
        ['Lee «4/9 de» y pregunta: ¿de qué? Aquí, de los pasajeros.', { t: '¿de qué?' }],
        ['Si dice «de lo que quedó», el todo cambia.', { t: 'el todo puede cambiar' }],
        ['Antes de calcular, escribe en una frase cuál es el todo.', { t: 'primero: el todo', r: 'todo = 45' }],
        ['Después viene la cuenta: partir y tomar.', { cada: 5, r: '9 partes de 5' }],
        ['Y al final respondemos con una frase, con sus unidades: personas, pesos o litros.', { t: 'responder con unidades' }],
      ], 'Primero identifica el todo; después calcula.'),
      xpHaz('casillas', '¿Cuál es el **todo** de cada situación?', { filas: [{ tex: '$\\tfrac{2}{3}\\text{ de 21 sillas}$', r: '21' }, { tex: '$\\text{Se rompe } \\tfrac{1}{2}\\text{ de las 8 tazas}$', r: '8' }], fichas: ['21', '8', '2', '3', '1'], pista: 'Es la cantidad que está después de «de».' }, 'El todo es lo que se reparte.')],
    ['La fracción de una cantidad',
      mira(todo, 'Para sacar **4/9 de 45**: parte en 9 y toma 4.', { d: 9, n: 0, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['Los 45 en 9 partes iguales.', { t: 'parte en 9' }],
        ['Cada parte es 45 entre 9: 5 pasajeros.', { cada: 5, r: '45 ÷ 9 = 5' }],
        ['Ahora tomamos 4 partes.', { n: 4, t: 'toma 4', r: '4 · 5 = 20' }],
        ['La respuesta es que 20 pasajeros son estudiantes.', { r: '4/9 de 45 = 20' }],
        ['También se puede escribir como multiplicar: 4/9 por 45.', { t: '«de» es «por»', r: '4/9 · 45 = 20' }],
        ['Si la división no da exacta, usa la multiplicación y simplifica.', { t: 'dos caminos' }],
      ], 'Fracción de una cantidad: dividir entre el de abajo y multiplicar por el de arriba.'),
      xpHaz('casillas', 'Divide primero y luego multiplica.', { filas: [{ tex: '$\\tfrac{2}{3}\\text{ de }27$', r: '18' }, { tex: '$\\tfrac{5}{6}\\text{ de }54$', r: '45' }], fichas: ['18', '45', '9', '40', '13'], pista: 'Halla cuánto vale un solo pedazo.' }, '27 ÷ 3 · 2 y 54 ÷ 6 · 5.')],
    ['Lo que queda',
      mira(todo, 'Si se gasta una parte, **lo que queda** es el entero menos esa parte.', { d: 10, n: 0, cada: 5, e: 0, m: 0, t: '', r: '' }, [
        ['Hay 50 mil pesos, partidos en 10 partes de 5 mil.', { t: '50 mil en 10 partes' }],
        ['De esas 10 partes se gastan tres.', { n: 3, t: 'se gasta', r: '3 · 5 = 15 mil' }],
        ['Quedan 7 partes: 7/10.', { t: 'quedan 7 de 10', r: '10/10 − 3/10 = 7/10' }],
        ['En plata: 50 menos 15 son 35 mil.', { r: '50 − 15 = 35' }],
        ['Con dos gastos del mismo todo, se suman las fracciones y se restan del entero.', { n: 5, t: '3/10 y 2/10', r: 'quedan 5/10' }],
        ['Esto solo vale si las dos fracciones son del mismo todo.', { t: 'mismo todo' }],
      ], 'Queda = entero − gastado.'),
      mira(todo, 'Paso a paso: un terreno **dividido en tres** partes, una detrás de otra.', { d: 12, n: 0, cada: 6, e: 0, m: 0, t: '', r: '' }, [
        ['Una finca de 72 hectáreas: 1/4 de maíz y 5/12 de yuca.', { t: '72 hectáreas en 12 partes' }],
        ['El maíz es un cuarto: 72 entre 4, son 18.', { n: 3, r: 'maíz: 18' }],
        ['La yuca son 5 doceavos: 5 veces 6, o sea 30.', { n: 8, t: 'maíz y yuca', r: 'yuca: 30' }],
        ['La yuca empieza donde termina el maíz: llega hasta la marca 48.', { r: '18 + 30 = 48' }],
        ['Lo que sobra es el resto de la finca: 24 hectáreas.', { t: 'el resto', r: '72 − 48 = 24' }],
      ], 'Cada fracción se saca del total; las marcas se van acumulando.'),
      xpHaz('casillas', 'Un tanque de 60 L gasta $\\tfrac{5}{12}$ de su agua.', { filas: [{ tex: '$\\text{gastado (L)}$', r: '25' }, { tex: '$\\text{queda (L)}$', r: '35' }], fichas: ['25', '35', '5', '55', '30'], pista: 'Primero cuánto vale un doceavo de 60.' }, '60 ÷ 12 · 5 = 25 y 60 − 25 = 35.')],
    ['Una parte de lo que queda',
      mira(todo, 'Ojo: si el segundo gasto es **«de lo que queda»**, el todo cambia.', { d: 8, n: 0, cada: 8, e: 0, m: 0, t: '', r: '' }, [
        ['En una biblioteca hay 64 libros: 8 partes de 8.', { t: '64 libros' }],
        ['Se prestan 3/8: 24 libros.', { n: 3, r: '3 · 8 = 24' }],
        ['Quedan 40. Ahora ese es el nuevo todo.', { t: 'nuevo todo: 40', r: '64 − 24 = 40' }],
        ['De los 40, 1/5 está dañado: partimos en 5.', { e: 5, t: '1/5 de lo que queda', r: '40 ÷ 5 = 8' }],
        ['Un pedazo: 8 libros dañados.', { m: 1, r: '8 dañados' }],
        ['No son 1/5 de 64: la frase dijo «de lo que queda».', { t: 'no es 1/5 de 64', r: '40 − 8 = 32 sanos' }],
      ], '«De lo que queda» cambia el todo en el segundo paso.'),
      xpHaz('casillas', 'De 42 empanadas se venden $\\tfrac{2}{7}$ y, **de las que quedan**, $\\tfrac{1}{3}$ se regalan.', { filas: [{ tex: '$\\text{vendidas}$', r: '12' }, { tex: '$\\text{regaladas}$', r: '10' }], fichas: ['12', '10', '14', '30', '18'], pista: 'La segunda fracción se saca de lo que no se vendió.' }, '42 ÷ 7 · 2 = 12; quedan 30; un tercio es 10.')],
    ['Del pedazo al total',
      mira(todo, 'Otra pregunta: conoces **una parte** y buscas el total.', { d: 10, n: 3, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['3/10 de un grupo son 21 personas.', { t: '3 partes son 21' }],
        ['Esas 3 partes pintadas suman 21.', { r: '3 partes = 21' }],
        ['Una parte es 21 entre 3: 7.', { cada: 7, r: '21 ÷ 3 = 7' }],
        ['El total son 10 partes de 7.', { t: 'el total', r: '10 · 7 = 70' }],
        ['Entonces el grupo completo tiene 70 personas.', { r: '70' }],
        ['Compara: aquí se divide por el de arriba y se multiplica por el de abajo.', { t: 'al revés' }],
      ], 'Del pedazo al total: divide entre el de arriba y multiplica por el de abajo.'),
      mira(todo, 'Paso a paso: dos gastos seguidos y la pregunta es cuánto había **al principio**.', { d: 4, n: 3, cada: 6, e: 0, m: 0, t: '', r: '' }, [
        ['Tras gastar la mitad, y luego 1/4 de lo que quedaba, hay 18.', { t: 'al final quedan 18' }],
        ['Esos 18 son 3/4 de lo que había antes del segundo gasto.', { r: '3 partes son 18' }],
        ['Una parte es 6, y las cuatro son 24.', { n: 4, r: '18 ÷ 3 · 4 = 24' }],
        ['Esos 24 son la mitad del principio.', { d: 2, n: 1, cada: 24, t: 'la mitad era 24', r: '24 es 1/2' }],
        ['Al principio había 48. Comprueba: 48, menos 24, menos 6, queda 18.', { n: 2, t: 'al principio', r: '48' }],
      ], 'Se camina desde el final: cada paso se deshace sobre lo que había antes.'),
      xpHaz('casillas', 'Halla primero una parte y luego el total.', { filas: [{ tex: '$\\tfrac{3}{8}\\text{ son }24$', r: '64' }, { tex: '$\\tfrac{5}{7}\\text{ son }30$', r: '42' }], fichas: ['64', '42', '9', '72', '35'], pista: 'Divide el dato por el número de arriba.' }, '24 ÷ 3 · 8 = 64; 30 ÷ 5 · 7 = 42.')],
    ['Elegir la operación',
      mira(dos, 'La pregunta dice qué cuenta hacer: **parte de**, **cuántos caben**, juntar o quitar.', { a: 2, b: 5, c: 1, e: 5, la: '2/5', lc: '1/5', t: '', r: '' }, [
        ['«2/5 de algo»: una parte, se multiplica.', { t: '«de» → multiplicar', r: '2/5 · algo' }],
        ['«Cuántos pedazos de 1/5 caben»: se divide.', { t: '«cuántos caben» → dividir', r: 'algo ÷ 1/5' }],
        ['«Juntar» o «en total»: se suma.', { t: '«juntar» → sumar', r: '2/5 + 1/5' }],
        ['«Quitar» o «cuánto falta»: se resta.', { t: '«quitar» → restar', r: '2/5 − 1/5' }],
        ['Subraya la pregunta antes de operar.', { t: 'lee la pregunta' }],
        ['Si dudas, prueba con números fáciles: ¿qué cuenta daría la mitad de 10?', { t: 'probar con números fáciles' }],
      ], 'Parte de: por. Cuántos caben: entre. Juntar: más. Quitar: menos.'),
      xpHaz('casillas', 'Elige la cuenta de cada pregunta.', { filas: [{ tex: '$\\text{¿Cuántas porciones de }\\tfrac{1}{8}\\text{ hay en 2 pizzas?}$', r: 'dividir' }, { tex: '$\\tfrac{2}{3}\\text{ de 30 alumnos}$', r: 'multiplicar' }], fichas: ['dividir', 'multiplicar', 'sumar', 'restar'], pista: 'Mira si piden contar pedazos o tomar una parte.' }, 'Contar pedazos es dividir; una parte es multiplicar.')],
    ['Errores comunes',
      mira(todo, 'Tres errores en los problemas. El más común: **usar el todo equivocado**.', { d: 4, n: 1, cada: 15, e: 3, m: 1, t: '', r: '' }, [
        ['60 mil: se gasta 1/4 y luego 1/3 de lo que queda.', { t: '60 mil', r: '15 y 15' }],
        ['Error: sacar el segundo tercio de los 60. Sería 20.', { t: 'mal: 1/3 de 60', r: '20 no es' }],
        ['El tercio es de los 45 que quedan: 15.', { t: 'bien: 1/3 de 45', r: '45 ÷ 3 = 15' }],
        ['Otro error: quedarse con lo gastado cuando se pregunta lo que queda.', { t: 'lee qué piden', r: 'quedan 30' }],
        ['Y, al buscar el total, multiplicar por la fracción en vez de dividir.', { t: 'al revés para el total' }],
        ['Comprueba: tu respuesta debe cumplir la frase del problema.', { t: 'comprobar siempre' }],
      ], 'Comprueba leyendo la frase otra vez con tu respuesta.'),
      xpHaz('casillas', 'De 40 mil se gasta $\\tfrac{3}{8}$ y, **de lo que queda**, $\\tfrac{1}{5}$.', { filas: [{ tex: '$\\text{queda después del 1.º}$', r: '25' }, { tex: '$\\text{segundo gasto}$', r: '5' }], fichas: ['25', '5', '15', '8', '20'], pista: 'El quinto es de lo que sobró del primer gasto.' }, '40 − 15 = 25 y 25 ÷ 5 = 5.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una tienda vende $\\tfrac{3}{7}$ de su arroz en la mañana y le quedan **32 kg**. ¿Cuánto tenía al abrir y cuánto vendió?', { filas: [{ tex: '$\\text{tenía (kg)}$', r: '56' }, { tex: '$\\text{vendió (kg)}$', r: '24' }], fichas: ['56', '24', '14', '75', '45'], pista: 'Los 32 kg son las séptimas partes que no vendió. ¿Cuántas son?' }, '32 son 4/7: un séptimo es 8, total 56 y vendió 24.')],
  ], 'Identifica el todo, mira la pregunta y comprueba con la frase.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('ari-fracciones-1', {
    'Arriba y abajo': ['corta-iguales', 'fr-torta'], 'Una parte de un grupo': ['fr-grupo', 'fr-del-conjunto'], 'La fracción en la recta': ['fr-en-recta'],
    'Más de un entero': ['fr-lee-dibujo'], 'Número mixto': ['fr-mixto'], 'Ahora sí, un problema': ['fr-tiro-saltos'],
  });
  reparte('ari-fracciones-2', {
    'Partir más fino: amplificar': ['fraccion-gemela', 'fr-amplifica'], 'Juntar pedazos: simplificar': ['fr-simplifica'], 'La forma más simple': ['fr-escalera', 'fr-gemelas'],
    'Comparar con el mismo tamaño': ['entre-fracciones'], 'Comparar con la mitad': ['fr-signos'], 'Ahora sí, un problema': ['fr-tiro-equivale'],
  });
  reparte('ari-fracciones-3', {
    'Sumar y restar con el mismo abajo': ['fr-junta'], 'El denominador común más pequeño': ['fr-comun'], 'Sumar y restar con distintos': ['fr-suma-arma', 'resta-falta'],
    'Con números mixtos': ['fr-cinta'], 'Errores comunes': ['fr-suman-uno', 'piezas-exactas'], 'Ahora sí, un problema': ['fr-tiro-suma'],
  });
  reparte('ari-fracciones-4', {
    'Desde cero: varias veces un pedazo': ['fr-veces'], 'Una parte de otra parte': ['parte-de-parte'], 'Multiplicar arriba y abajo': ['fr-producto'],
    'Dividir: cuántas veces cabe': ['fr-cabe'], 'Dividir es multiplicar al revés': ['fr-voltea'], 'Repartir un pedazo': ['fr-reparte'], 'Errores comunes': ['fr-crece'], 'Ahora sí, un problema': ['fr-tiro-cabe'],
  });
  reparte('ari-fracciones-5', {
    'La fracción de una cantidad': ['fr-de-cantidad'], 'Lo que queda': ['fr-reparto'], 'Una parte de lo que queda': ['corta-barra', 'fr-resto'],
    'Del pedazo al total': ['total-escondido', 'desde-el-final'], 'Elegir la operación': ['fr-que-operacion'], 'Ahora sí, un problema': ['fr-tiro-cantidad'],
  });
}
;
//#archivo js/explora-ari-decimales.js
// Explicaciones del mundo ari-decimales de Aritmética (spec 2026-12-01-aritmetica-mundos): desde cero, dibujando. Los números
// con tres o más cifras decimales se pintan casilla por casilla (cifras), como en una tabla de posiciones.
{
  const R = Math.round;
  const cap = (K, y, t, cls = 'ta') => (t ? K.t(170, y, t, cls) : '');
  // Cifras en casillas, centradas en x: el punto es un círculo entre dos casillas.
  const cifras = (K, x, y, s, cls = 'fa', w = 28) => {
    const t = [...String(s)], largo = t.reduce((a, c) => a + (c === '.' ? 14 : w), 0);
    let px = x - largo / 2, h = '';
    for (const c of t) {
      if (c === '.') { h += K.c(px + 7, y + 4, 3.6, 'fk'); px += 14; } else { h += K.r(px + 2, y - 22, w - 4, 34, cls, 6) + K.t(px + w / 2, y + 1, c, 'b'); px += w; }
    }
    return h;
  };

  // ------------------------------------------------------------------------------------------------ 1 · posiciones
  // Una barra entera cortada en n partes, con t pintadas.
  const barra = (v, K) => {
    const n = Math.max(1, R(v.n)), t = R(v.t), W = 300 / n;
    let h = cap(K, 30, v.a);
    for (let i = 0; i < n; i++) h += K.r(20 + i * W, 50, W, 56, i < t ? 'fa' : 'fc', 3);
    return h + cap(K, 146, v.b, 'b tg');
  };
  // El cuadrado de 100: c cuadritos pintados, llenando columnas.
  const cuadro = (K, c, x0, y0, u) => {
    let h = '';
    for (let i = 0; i < 100; i++) {
      const col = Math.floor(i / 10), fila = i % 10, k = col * 10 + (9 - fila), on = k < c;
      h += K.r(x0 + col * u + 0.7, y0 + fila * u + 0.7, u - 1.4, u - 1.4, on ? (col < Math.floor(c / 10) ? 'fa' : 'fg') : 'fc', 2);
    }
    return h;
  };
  const cien = (v, K) => cuadro(K, R(v.c), 22, 14, 16) + K.t(260, 60, v.a || '', 'ta') + K.t(260, 100, v.b || '', 'b tg') + K.t(260, 140, v.n || '', 's tm');
  const pinta = (v, K) => cuadro(K, 10 * R(v.d) + R(v.c), 95, 8, 15) + K.t(48, 60, `${R(v.d)} col.`, 's ta') + K.t(48, 90, `${R(v.c)} sueltos`, 's tg');
  // Tabla de posiciones.
  const COL = [['unidades', 44], ['décimas', 128], ['centésimas', 208], ['milésimas', 288]];
  const tabla = (v, K) => {
    const d = [v.u, v.d, v.c, v.m].map(R), on = R(v.on);
    let h = cap(K, 24, v.a);
    COL.forEach(([t, x], i) => { h += K.t(x, 58, t, `s ${i === on ? 'tg' : 'tm'}`) + K.r(x - 24, 72, 48, 54, i === on ? 'fg' : 'fa', 8) + K.t(x, 108, d[i], 'B'); });
    return h + K.c(86, 118, 4.6, 'fk') + cap(K, 160, v.b, 's');
  };
  // Un tramo de recta partido en diez, con los extremos escritos.
  const tramo = (ini, fin) => (v, K) => {
    const k = R(v.k), X = j => 30 + j * 28;
    let h = cap(K, 26, v.a) + K.l(30, 90, 310, 90, 'gr');
    for (let j = 0; j <= 10; j++) h += K.l(X(j), j % 5 ? 83 : 78, X(j), j % 5 ? 97 : 102, j % 10 ? 'lm' : 'la');
    h += K.t(30, 124, ini, 'ta') + K.t(310, 124, fin, 'ta') + K.c(X(v.k), 90, 8, 'fG') + K.t(X(v.k), 66, `${k} ${k === 1 ? 'rayita' : 'rayitas'}`, 's tm');
    return h + cap(K, 160, v.b, 'b tg');
  };
  const zoom = (v, K) => {
    const X = j => 30 + j * 28;
    let h = K.t(170, 30, 'lleva el punto a 0.348', 'ta') + K.l(30, 96, 310, 96, 'gr');
    for (let j = 0; j <= 10; j++) h += K.l(X(j), 89, X(j), 103, 'lm');
    return h + K.t(46, 134, '0.340', 'ta') + K.t(294, 134, '0.350', 'ta');
  };
  // Dos barras para comparar (centésimas).
  const dos = (v, K) => {
    let h = '';
    [[v.x, v.a, 'fa', 40], [v.y, v.b, 'fg', 100]].forEach(([n, t, c, y]) => { h += K.t(38, y + 22, t || '', 'b') + K.r(76, y, 250, 32, 'fc', 4) + K.r(76, y, 2.5 * n, 32, c, 4) + K.t(76, y - 8, `${R(n)} centésimas`, 's tm', 'start'); });
    return h + cap(K, 168, v.r, 'b ta');
  };

  xpLec('ari-decimales-1', [
    ['Desde cero: partir un entero',
      xpMira('dibujo', 'Empecemos con una cosa **entera** y partámosla en pedazos iguales para hablar de las partes pequeñas.', { dib: barra, v: { n: 1, t: 0, a: '', b: '' }, alto: 170 }, [
        ['Un entero es una cosa completa: una panela, un metro, un litro.', { n: 1, a: '1 entero' }],
        ['La partimos en 10 pedazos, todos del mismo tamaño.', { n: 10, a: '10 partes iguales' }],
        ['Un solo pedazo es una de diez partes: se llama una **décima**.', { t: 1, a: 'una décima', b: '0.1' }],
        ['Tres pedazos son tres décimas, y se escriben 0.3.', { t: 3, a: 'tres décimas', b: '0.3' }],
        ['El 0 dice que no hay enteros completos; el **punto** separa enteros y partes.', { a: '0 enteros y 3 partes', b: '0.3' }],
        ['Diez décimas juntas vuelven a formar 1 entero.', { t: 10, a: 'diez décimas', b: '1' }],
      ], 'Una décima es una de las 10 partes iguales de un entero: 0.1.'),
      xpHaz('casillas', 'Una arepa grande se partió en **10** pedazos iguales. Escribe como decimal lo que come cada persona.',
        { filas: [{ tex: '$7 \\text{ pedazos}$', r: '0.7' }, { tex: '$2 \\text{ pedazos}$', r: '0.2' }], fichas: ['0.7', '0.2', '7.0', '0.07', '2.10'], pista: 'Cada pedazo es una décima: va justo después del punto.' },
        'La cifra que va justo después del punto cuenta décimas.')],
    ['Centésimas: cortar otra vez',
      xpMira('dibujo', 'Si cada décima se parte otra vez en 10, aparecen pedazos más pequeños: las **centésimas**.', { dib: cien, v: { c: 0, a: '', b: '', n: '' }, alto: 190 }, [
        ['Ahora el entero es un cuadrado, partido en 10 columnas iguales.', { c: 0, a: '1 entero' }],
        ['Cada columna es una décima. Pintamos 2 columnas: 0.2.', { c: 20, a: '2 columnas', b: '0.2' }],
        ['Cada columna tiene 10 cuadritos: en total hay 100 cuadritos iguales.', { c: 20, n: '100 cuadritos en total' }],
        ['Un cuadrito solo es una **centésima**: 0.01.', { c: 1, a: '1 cuadrito', b: '0.01' }],
        ['Con 5 columnas y 8 cuadritos hay 58 cuadritos: 0.58.', { c: 58, a: '5 col. y 8 sueltos', b: '0.58' }],
        ['0.58 se lee «cincuenta y ocho centésimas»: 5 décimas y 8 centésimas.', { c: 58, n: '5 décimas y 8 centésimas' }],
        ['Y diez cuadritos llenan una columna: diez centésimas forman una décima.', { c: 10, a: '10 cuadritos', b: '0.10', n: 'igual que una columna' }],
      ], 'La segunda cifra después del punto cuenta centésimas: cuadritos de 100.'),
      xpHaz('dibujo', 'Pinta **0.52** con las perillas de columnas y de cuadritos sueltos.',
        { dib: pinta, v: { d: 0, c: 0 }, alto: 262, manijas: [{ k: 'd', min: 0, max: 9, paso: 1, et: 'columnas' }, { k: 'c', min: 0, max: 9, paso: 1, et: 'sueltos' }], metas: { d: 5, c: 2 }, pista: 'Mira qué cifra de 0.52 cuenta columnas y cuál cuenta cuadritos.' },
        '0.52 son 5 décimas y 2 centésimas: 52 cuadritos.')],
    ['La tabla de posiciones',
      xpMira('dibujo', 'Cada casilla después del punto vale la décima parte de la anterior. La tercera es la de las **milésimas**.', { dib: tabla, v: { u: 0, d: 0, c: 0, m: 0, on: -1, a: '', b: '' }, alto: 180 }, [
        ['Cada cifra de un número tiene su casilla, y cada casilla tiene nombre.', { a: 'la tabla de posiciones' }],
        ['Ponemos 2 en las unidades: son 2 enteros.', { u: 2, on: 0, a: '2 enteros' }],
        ['Después del punto va la casilla de las décimas: ponemos 3.', { d: 3, on: 1, a: '3 décimas' }],
        ['En las centésimas va un 0: no hay ninguna, pero la casilla se guarda.', { c: 0, on: 2, a: '0 centésimas' }],
        ['Una centésima partida en 10 da **milésimas**. Aquí hay 6.', { m: 6, on: 3, a: '6 milésimas' }],
        ['El número es 2 punto 306: dos enteros y trescientas seis milésimas.', { on: -1, a: 'se lee todo junto', b: 'dos enteros, 306 milésimas' }],
      ], 'Décimas, centésimas y milésimas ocupan la primera, segunda y tercera casilla después del punto.'),
      xpHaz('casillas', 'En el número **5.041**, ¿qué cifra está en cada casilla?',
        { filas: [{ tex: '$\\text{décimas}$', r: '0' }, { tex: '$\\text{centésimas}$', r: '4' }, { tex: '$\\text{milésimas}$', r: '1' }], fichas: ['0', '4', '1', '5'], pista: 'Cuenta las casillas desde el punto hacia la derecha.' },
        'Se cuenta desde el punto: primero décimas, luego centésimas y luego milésimas.')],
    ['Medir con decimales',
      xpMira('dibujo', 'Las reglas y las pesas usan decimales todo el tiempo. Mira un pedazo de una **regla**.', { dib: tramo('2 cm', '3 cm'), v: { k: 0, a: '', b: '' }, alto: 180 }, [
        ['Entre 2 cm y 3 cm hay 10 rayitas, todas igual de separadas.', { a: 'un centímetro partido en 10' }],
        ['Cada rayita es una décima de centímetro: eso es un **milímetro**.', { k: 1, b: '2.1 cm' }],
        ['Cuatro rayitas después del 2 marcan 2.4 centímetros.', { k: 4, b: '2.4 cm' }],
        ['En la mitad, cinco rayitas: 2.5 centímetros, es decir, dos y medio.', { k: 5, b: '2.5 cm' }],
        ['Un clip va de 2 a 2.9 cm: su largo es final menos comienzo, 0.9 cm.', { k: 9, b: '2.9 − 2.0 = 0.9 cm' }],
        ['Si hay que ser más fino, un tramo se vuelve a partir en 10: es hacer zoom.', { b: 'zoom: otra vez en 10 partes' }],
      ], 'El largo de un objeto es donde termina menos donde empieza, aunque no empiece en 0.'),
      xpHaz('dibujo', 'Entre **0.340** y **0.350** hay 10 rayitas de una milésima. Arrastra el punto hasta **0.348**.',
        { dib: zoom, v: { k: 0 }, alto: 160, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, en: v => [30 + v.k * 28, 96], de: x => (x - 30) / 28 }], metas: { k: 8 }, pista: 'Cuenta rayitas desde 0.340: cada una suma una milésima.' },
        'Desde 0.340, ocho milésimas más dan 0.348.'),
      xpHaz('casillas', 'Un lápiz empieza en **1.2 cm** y termina en **8.7 cm** de la regla. ¿Cuánto mide?',
        { filas: [{ tex: '$\\text{largo}$', r: '7.5 cm' }], fichas: ['7.5 cm', '8.7 cm', '9.9 cm', '6.5 cm'], pista: 'El largo es lo que hay entre las dos marcas.' },
        '8.7 − 1.2 = 7.5 cm.')],
    ['Cuál es mayor',
      xpMira('dibujo', '¿Qué es más: **0.4** o **0.35**? Para no equivocarse, se igualan las cifras después del punto.', { dib: dos, v: { x: 0, y: 0, a: '', b: '', r: '' }, alto: 180 }, [
        ['Parece que 35 le gana a 4, pero son pedazos de distinto tamaño.', { x: 40, y: 35, a: '0.4', b: '0.35' }],
        ['Un cero al final no cambia el valor: 0.4 es lo mismo que 0.40.', { a: '0.40' }],
        ['Ahora comparamos 40 centésimas contra 35 centésimas.', { r: '40 contra 35' }],
        ['La barra de 0.40 es más larga. El signo > dice «mayor que».', { r: '0.40 > 0.35' }],
        ['El signo < dice «menor que»: la punta siempre mira al menor.', { r: '0.35 < 0.40' }],
        ['0.40 y 0.4 miden exactamente igual: aquí va el signo igual.', { y: 40, b: '0.4', r: '0.40 = 0.4' }],
      ], 'Para comparar, completa con ceros hasta tener las mismas cifras después del punto.'),
      xpHaz('casillas', 'Pon el número **mayor** de cada pareja.',
        { filas: [{ tex: '$0.8 \\text{ o } 0.79$', r: '0.8' }, { tex: '$0.28 \\text{ o } 0.3$', r: '0.3' }], fichas: ['0.79', '0.8', '0.28', '0.3'], pista: 'Escribe los dos con dos cifras después del punto antes de comparar.' },
        '0.80 gana a 0.79 y 0.30 gana a 0.28.')],
    ['Redondear',
      xpMira('dibujo', '**Redondear** es cambiar un número por otro más corto que le quede cerca. Sirve para hacerse una idea.', { dib: tramo('1.6', '1.7'), v: { k: 0, a: '', b: '' }, alto: 180 }, [
        ['Redondeemos a las décimas: el resultado tendrá una sola cifra decimal.', { a: 'redondear a las décimas' }],
        ['1.63 está entre 1.6 y 1.7, tres rayitas después de 1.6.', { k: 3, b: '1.63' }],
        ['Está a 3 rayitas de 1.6 y a 7 de 1.7: gana 1.6.', { b: '1.63 ≈ 1.6' }],
        ['El signo ≈ significa «aproximadamente». Con 1.68 gana 1.7.', { k: 8, b: '1.68 ≈ 1.7' }],
        ['Justo en la mitad, como 1.65, la costumbre es subir: 1.7.', { k: 5, b: '1.65 ≈ 1.7' }],
        ['Para decidir basta mirar la cifra que sigue: de 5 en adelante se sube.', { b: 'mira la cifra que sigue' }],
        ['Para redondear a las centésimas se hace igual, mirando las milésimas.', { b: 'igual con las centésimas' }],
      ], 'Se escoge la marca más cercana; justo en la mitad se sube.'),
      xpHaz('casillas', 'Redondea cada número **a las décimas**.',
        { filas: [{ tex: '$5.21$', r: '5.2' }, { tex: '$5.29$', r: '5.3' }], fichas: ['5.2', '5.3', '5.0', '6.0'], pista: 'Mira las centésimas: dicen si el número está más cerca de la marca de abajo o de la de arriba.' },
        '5.21 está pegado a 5.2 y 5.29 a 5.3.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos tres tropiezos le pasan a casi todo el mundo. Míralos con las barras para no repetirlos.', { dib: dos, v: { x: 0, y: 0, a: '', b: '', r: '' }, alto: 180 }, [
        ['Error uno: creer que un número con más cifras siempre es más grande.', { x: 50, y: 45, a: '0.5', b: '0.45' }],
        ['0.45 tiene más cifras, pero son 45 centésimas contra 50.', { r: '0.5 > 0.45' }],
        ['Error dos: confundir 0.05 con 0.5. El cero de en medio cambia todo.', { y: 5, b: '0.05', r: '' }],
        ['0.5 son 50 centésimas y 0.05 son 5: uno es diez veces el otro.', { r: '0.5 es 10 veces 0.05' }],
        ['Error tres: leer 0.7 como siete centésimas, cuando son siete décimas.', { x: 70, y: 7, a: '0.7', b: '0.07', r: '0.7 > 0.07' }],
        ['Truco seguro: completa con un cero y compara 70 centésimas contra 7.', { a: '0.70', r: '0.70 > 0.07' }],
      ], 'La posición manda: la misma cifra vale diez veces menos en cada casilla a la derecha.'),
      xpHaz('casillas', '¿Cuántas **centésimas** es cada número?',
        { filas: [{ tex: '$0.09$', r: '9' }, { tex: '$0.9$', r: '90' }, { tex: '$1.09$', r: '109' }], fichas: ['9', '90', '109', '900', '19'], pista: 'Escribe cada número con dos cifras después del punto; un entero son 100 centésimas.' },
        '0.09 son 9, 0.9 son 90 y 1.09 son 109 centésimas.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una carrera de 100 metros gana quien tarde **menos**. Ana: **12.4 s**, Beto: **12.39 s** y Caro: **12.5 s**. Pon el orden de llegada.',
        { filas: [{ tex: '$\\text{Primero}$', r: 'Beto' }, { tex: '$\\text{Segundo}$', r: 'Ana' }, { tex: '$\\text{Tercero}$', r: 'Caro' }], fichas: ['Ana', 'Beto', 'Caro'], pista: 'Completa con ceros hasta que los tres tiempos tengan dos cifras decimales.' },
        '12.39 < 12.40 < 12.50: llegan Beto, Ana y Caro.')],
  ], 'Después del punto vienen décimas, centésimas y milésimas; para comparar o redondear, mira la posición.');

  // ------------------------------------------------------------------------------------------------ 2 · sumar y restar
  const plata = (v, K) => {
    let h = cap(K, 28, v.a, 'b ta');
    for (let i = 0; i < R(v.b); i++) h += K.r(30 + i * 62, 50, 52, 32, 'fa', 5) + K.t(56 + i * 62, 71, '1', 'b');
    for (let i = 0; i < R(v.m); i++) h += K.c(40 + i * 32, 120, 13, 'fg') + K.t(40 + i * 32, 125, '0.1', 's');
    return h + cap(K, 164, v.r, 's tm');
  };
  // Dos números en columna. s corre el de abajo, z escribe los ceros, n cifras del resultado, col columna marcada.
  const columnas = (a, b, op, res) => (v, K) => {
    const X = j => 170 + j * 36, dec = s => (s.split('.')[1] || '').length;
    const fila = (s, y, corre, cls) => {
      const punto = s.indexOf('.');
      return [...s].map((c, i) => (c === '.' ? K.c(X(i - punto) + corre, y + 2, 4, 'fk') : K.t(X(i - punto) + corre, y, c, `b ${cls}`))).join('');
    };
    const col = R(v.col), D = 2, pos = [2, 1, -1, -2];   // centésimas, décimas, unidades, decenas
    let h = cap(K, 20, v.a, 's ta');
    if (col >= 0) h += K.r(X(pos[col]) - 15, 34, 30, 126, 'fg', 8);
    h += fila(a, 60, 0, '') + fila(b, 96, 36 * v.s, '') + K.t(48, 96, op, 'B ta') + K.l(30, 112, 310, 112, 'gr');
    if (v.z > 0.5) for (const [s, y] of [[a, 60], [b, 96]]) for (let j = dec(s) + 1; j <= D; j++) h += K.t(X(j), y, '0', 'b tm');
    const n = R(v.n), cif = res.replace('.', ''), punto = res.indexOf('.');
    [...cif].forEach((c, i) => { const desde = cif.length - 1 - i, j = i < punto ? i - punto : i - punto + 1; if (desde < n) h += K.t(X(j), 144, c, 'b to'); });
    if (n > 0) h += K.c(X(0), 146, 4, 'fk');
    return h + cap(K, 182, v.b, 's tm');
  };
  const vuelta = (v, K) => {
    const X = t => 30 + (t - 40) * 4.6, y = 104, p = R(v.p);
    let h = cap(K, 26, v.a, 'b ta') + K.l(20, y, 322, y, 'gr');
    for (let t = 40; t <= 100; t += 10) h += K.l(X(t), y - 7, X(t), y + 7, 'lm') + K.t(X(t), y + 26, t / 10, 's tm');
    h += K.c(X(42), y, 6, 'fA') + K.c(X(100), y, 6, 'fG') + K.t(X(42), y - 14, '4.2', 's ta') + K.t(X(100) - 4, y - 14, 'billete', 's tg');
    if (v.p > 42) h += K.l(X(42), y - 40, X(Math.min(50, v.p)), y - 40, 'la gr');
    if (v.p > 50) h += K.l(X(50), y - 40, X(v.p), y - 40, 'lg gr');
    return h + K.c(X(v.p), y - 40, 6, p >= 100 ? 'fo' : 'fa') + cap(K, 162, v.b, 's tm');
  };
  const compra = (v, K) => {
    const X = s => 20 + Math.min(1100, s) * 0.27;
    let h = cap(K, 30, v.a, 'ta') + K.r(20, 56, 270, 40, 'fc', 6) + (v.s > 0 ? K.r(20, 56, X(v.s) - 20, 40, v.s > 1000 ? 'ff' : 'fa', 6) : '');
    h += K.l(X(1000), 48, X(1000), 106, 'lg gr d') + K.t(X(1000) - 4, 124, 'tienes 10', 's tg') + K.t(20, 124, '0', 's tm');
    return h + cap(K, 160, v.b, 'b');
  };

  xpLec('ari-decimales-2', [
    ['Desde cero: juntar plata',
      xpMira('dibujo', 'Sumar es **juntar** y restar es **quitar**. Con billetes de mil y monedas de cien se ve muy fácil.', { dib: plata, v: { b: 0, m: 0, a: '', r: '' }, alto: 176 }, [
        ['Un billete de mil pesos va a ser nuestro entero: vale 1.', { b: 1, a: '1 mil' }],
        ['Una moneda de cien es la décima parte de mil: vale 0.1.', { b: 0, m: 1, a: '0.1 mil' }],
        ['Dos billetes y 3 monedas son 2.3 mil pesos.', { b: 2, m: 3, a: '2.3 mil' }],
        ['Llegan 1 billete y 4 monedas más: eso es 1.4 mil.', { b: 3, m: 7, a: '2.3 + 1.4' }],
        ['Billetes con billetes y monedas con monedas: quedan 3.7 mil.', { a: '2.3 + 1.4 = 3.7', r: 'cada cosa con las de su tamaño' }],
        ['Si ahora gastas 2 monedas, quedan 3.5 mil: eso es restar.', { m: 5, a: '3.7 − 0.2 = 3.5', r: 'quitar monedas' }],
      ], 'Solo se juntan o se quitan cantidades del mismo tamaño.'),
      xpHaz('casillas', 'Cada billete vale **1** y cada moneda, **0.1**. Haz las dos cuentas.',
        { filas: [{ tex: '$3.2 + 1.5$', r: '4.7' }, { tex: '$4.8 - 2.6$', r: '2.2' }], fichas: ['4.7', '2.2', '4.2', '2.7', '1.8'], pista: 'Opera por separado los enteros y las décimas.' },
        '3 + 1 y 2 + 5 dan 4.7; 4 − 2 y 8 − 6 dan 2.2.')],
    ['Punto debajo de punto',
      xpMira('dibujo', 'Cuando los números tienen distinta cantidad de cifras, la regla de oro es: **punto debajo de punto**.', { dib: columnas('12.4', '3.25', '+', '15.65'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Sumemos 12.4 y 3.25 escribiendo un número debajo del otro.', { a: '12.4 + 3.25' }],
        ['Los dos puntos quedan en la misma columna, uno debajo del otro.', { a: 'punto bajo punto' }],
        ['Así las décimas quedan bajo las décimas y las unidades bajo las unidades.', { col: 1, a: 'columna de las décimas' }],
        ['Donde falta una cifra se escribe 0: 12.4 es 12.40.', { z: 1, col: 0, a: 'se completa con 0' }],
        ['Se suma de derecha a izquierda: 0 más 5 da 5.', { n: 1, b: '0 + 5 = 5' }],
        ['Siguen décimas, unidades y decenas, con el punto en su columna: 15.65.', { n: 4, col: -1, b: 'resultado: 15.65' }],
        ['Revisa el tamaño: algo más de 12 más algo más de 3 anda cerca de 15.', { a: '¿tiene sentido?' }],
      ], 'Punto bajo punto, ceros donde falte y de derecha a izquierda.'),
      xpHaz('casillas', 'Imagina cada suma en columna, con los puntos alineados.',
        { filas: [{ tex: '$2.5 + 0.34$', r: '2.84' }, { tex: '$6 + 1.75$', r: '7.75' }], fichas: ['2.84', '7.75', '0.59', '1.81', '2.39'], pista: 'Un entero como 6 se escribe 6.00 para sumarlo.' },
        '2.50 + 0.34 = 2.84 y 6.00 + 1.75 = 7.75.')],
    ['Cuando hay que llevar',
      xpMira('dibujo', 'Si una columna pasa de **9**, diez de esos pedazos se cambian por uno de la columna de al lado.', { dib: columnas('4.68', '2.75', '+', '7.43'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Sumemos 4.68 y 2.75. Empezamos por las centésimas.', { col: 0, a: '4.68 + 2.75' }],
        ['8 y 5 centésimas son 13: escribimos 3 y llevamos 1 décima.', { n: 1, b: '13 centésimas: 3 y llevo 1' }],
        ['Décimas: 6 y 7 y la que llevamos son 14.', { col: 1, b: '6 + 7 + 1 = 14' }],
        ['Escribimos 4 y llevamos 1 entero a las unidades.', { n: 2, b: '14 décimas: 4 y llevo 1' }],
        ['Unidades: 4 y 2 y el que llevamos son 7.', { n: 3, col: 2, b: '4 + 2 + 1 = 7' }],
        ['Resultado 7.43. Cada «llevo uno» es cambiar diez pedazos por uno más grande.', { col: -1, b: 'resultado: 7.43' }],
        ['Si olvidas una llevada, el resultado queda corto: anótala encima de su columna.', { a: 'anota lo que llevas' }],
      ], 'Diez centésimas hacen una décima y diez décimas hacen un entero.'),
      xpHaz('casillas', 'Suma con cuidado lo que se lleva.',
        { filas: [{ tex: '$3.9 + 2.45$', r: '6.35' }, { tex: '$0.86 + 0.7$', r: '1.56' }], fichas: ['6.35', '1.56', '5.35', '0.93', '2.74'], pista: 'Completa con ceros y no olvides sumar lo que llevas en la columna siguiente.' },
        '3.90 + 2.45 = 6.35 y 0.86 + 0.70 = 1.56.')],
    ['Restar pidiendo prestado',
      xpMira('dibujo', 'Al restar pasa lo contrario: si no alcanza, se **pide prestado** a la columna de la izquierda.', { dib: columnas('5.2', '1.65', '−', '3.55'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Restemos 5.2 menos 1.65: punto con punto y 5.2 se vuelve 5.20.', { z: 1, a: '5.20 − 1.65' }],
        ['En las centésimas, a 0 no se le puede quitar 5.', { col: 0, b: '0 − 5 no alcanza' }],
        ['Una décima prestada son 10 centésimas: 10 menos 5 es 5.', { n: 1, b: '10 − 5 = 5' }],
        ['Quedó 1 décima y hay que quitar 6: se pide 1 entero.', { col: 1, b: '1 − 6 no alcanza' }],
        ['Con 11 décimas sí: 11 menos 6 es 5.', { n: 2, b: '11 − 6 = 5' }],
        ['En las unidades quedan 4, y 4 menos 1 es 3: da 3.55.', { n: 3, col: -1, b: 'resultado: 3.55' }],
        ['Comprobamos: 3.55 más 1.65 vuelve a dar 5.20, así que la resta está bien.', { b: '3.55 + 1.65 = 5.20' }],
      ], 'Para comprobar una resta, suma el resultado con lo que quitaste: debe dar el primero.'),
      xpHaz('casillas', 'Resta pidiendo prestado cuando haga falta.',
        { filas: [{ tex: '$7.4 - 3.8$', r: '3.6' }, { tex: '$6 - 2.25$', r: '3.75' }], fichas: ['3.6', '3.75', '4.4', '4.25', '3.25'], pista: 'Escribe 6 como 6.00. Comprueba cada resta sumando.' },
        '7.4 − 3.8 = 3.6 y 6.00 − 2.25 = 3.75.')],
    ['La vuelta en la tienda',
      xpMira('dibujo', 'La **vuelta** es lo que te devuelven. Se puede restar, o contar hacia arriba como hacen en la tienda.', { dib: vuelta, v: { p: 42, a: '', b: '' }, alto: 180 }, [
        ['Una compra vale 4.2 mil y pagas con un billete de 10 mil.', { a: 'precio 4.2 mil' }],
        ['La vuelta es la distancia entre el precio y el billete.', { a: 'contar hacia arriba' }],
        ['Primer salto: de 4.2 a 5 hay 0.8, ocho monedas de cien.', { p: 50, a: '+ 0.8' }],
        ['Segundo salto: de 5 a 10 hay 5 billetes de mil.', { p: 100, a: '+ 0.8 y + 5' }],
        ['Los dos saltos juntos son la vuelta: 5.8 mil.', { a: 'vuelta: 5.8 mil' }],
        ['Se comprueba: precio más vuelta debe dar lo que pagaste.', { a: '4.2 + 5.8 = 10', b: 'cuadra con el billete' }],
      ], 'Primero completa hasta el entero siguiente y luego cuenta los enteros hasta el billete.'),
      xpHaz('casillas', 'Una compra vale **13.5 mil** y pagas con **20 mil**. Cuenta hacia arriba.',
        { filas: [{ tex: '$\\text{de 13.5 a 14}$', r: '0.5' }, { tex: '$\\text{de 14 a 20}$', r: '6' }, { tex: '$\\text{vuelta}$', r: '6.5' }], fichas: ['0.5', '6', '6.5', '7.5', '5'], pista: 'Son dos saltos; la vuelta es la suma de los dos.' },
        '0.5 + 6 = 6.5 mil de vuelta.')],
    ['Estimar antes de pagar',
      xpMira('dibujo', '**Estimar** es calcular por encima con números redondos, para saber si la plata alcanza.', { dib: compra, v: { s: 0, a: '', b: '' }, alto: 176 }, [
        ['Tienes 10 mil pesos y vas a comprar tres cosas.', { a: 'la raya marca lo que tienes' }],
        ['Un pan de 2.9 mil: casi 3.', { s: 290, a: 'pan: 2.9' }],
        ['La leche vale 4.15: un poco más de 4.', { s: 705, a: 'leche: 4.15' }],
        ['El queso vale 3.1 y la barra se pasa de la raya.', { s: 1015, a: 'queso: 3.1' }],
        ['Redondeando daba 3, 4 y 3: justo 10. Pero la suma exacta es 10.15.', { b: '10.15 > 10' }],
        ['Cuando la estimación queda muy cerca del tope, hay que sumar exacto.', { a: 'no alcanza por 0.15' }],
        ['Así decides antes de llegar a la caja qué producto hay que dejar.', { a: 'decide antes de pagar' }],
      ], 'Estimar orienta rápido; cerca del límite decide la cuenta exacta.'),
      xpHaz('casillas', 'Tienes **12 mil**. Calcula el valor exacto de cada compra para saber cuál alcanza.',
        { filas: [{ tex: '$6.4 + 5.5$', r: '11.9' }, { tex: '$7.25 + 4.9$', r: '12.15' }], fichas: ['11.9', '12.15', '10.9', '12.9', '11.74'], pista: 'Punto bajo punto. Después compara cada total con 12.' },
        'La primera alcanza (11.9) y la segunda no (12.15).')],
    ['Errores comunes',
      xpMira('dibujo', 'El tropiezo más común es colocar los números como si no tuvieran punto. Mira lo que pasa.', { dib: columnas('3.4', '0.25', '+', '3.65'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Error uno: juntar las últimas cifras, como se hace con enteros.', { s: 1, a: 'mal puesto' }],
        ['Así las décimas de arriba caen sobre las centésimas de abajo.', { col: 0, b: 'columnas mezcladas' }],
        ['Mal puesto parece dar 0.59, pero 3.4 ya pasa de 3.', { col: -1, b: '0.59 no puede ser' }],
        ['Bien puesto, punto bajo punto y con su cero, da 3.65.', { s: 0, z: 1, n: 3, a: 'bien puesto', b: 'resultado: 3.65' }],
        ['Error dos: voltear una resta en una columna porque no alcanza. Se pide prestado.', { a: 'no se voltea la resta' }],
        ['Error tres: olvidar lo que se prestó o lo que se llevó. Márcalo siempre en el papel.', { a: 'marca los préstamos' }],
      ], 'Antes de aceptar un resultado, pregúntate si tiene un tamaño razonable.'),
      xpHaz('casillas', 'Estas cuentas se hicieron mal. Pon el resultado correcto.',
        { filas: [{ tex: '$1.5 + 0.35$', r: '1.85' }, { tex: '$4.3 - 1.18$', r: '3.12' }], fichas: ['1.85', '3.12', '0.5', '3.28', '2.85'], pista: 'Completa con ceros; en la resta pide prestado en las centésimas.' },
        '1.50 + 0.35 = 1.85 y 4.30 − 1.18 = 3.12.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una olla tiene **2.5 L** de sopa. Se sirven **0.75 L** y después se le agregan **1.2 L** de caldo. ¿Cuánto hay en cada momento?',
        { filas: [{ tex: '$\\text{después de servir}$', r: '1.75' }, { tex: '$\\text{al final}$', r: '2.95' }], fichas: ['1.75', '2.95', '2.25', '3.25', '1.87'], pista: 'Haz un cambio a la vez: servir quita y agregar caldo junta.' },
        '2.50 − 0.75 = 1.75 y 1.75 + 1.20 = 2.95 litros.')],
  ], 'Punto bajo punto: así se juntan y se quitan décimas con décimas y centésimas con centésimas.');

  // ------------------------------------------------------------------------------------------ 3 · multiplicar y dividir
  const vasos = (v, K) => {
    let h = cap(K, 28, v.a, 'b ta');
    for (let i = 0; i < R(v.g); i++) { const x = 40 + i * 70; h += K.r(x, 50, 50, 90, 'fc', 8) + K.r(x + 2, 111, 46, 27, 'fa', 4) + K.t(x + 25, 160, '0.3 L', 's tm'); }
    return h + cap(K, 184, v.r, 's tg');
  };
  // Las cifras quietas y el punto después de la cifra p.
  const corrido = (v, K) => {
    const p = R(v.p), s = p <= 0 ? '0.4725' : p >= 4 ? '4725' : `${'4725'.slice(0, p)}.${'4725'.slice(p)}`;
    return cap(K, 34, v.a, 'B ta') + cifras(K, 170, 94, s, 'fa', 38) + cap(K, 148, v.b, 's tm');
  };
  const area = (v, K) => {
    const w = R(v.w), h0 = R(v.h), x0 = 20, y0 = 14, u = 15;
    let h = K.r(x0, y0, 150, 150, 'fc', 2) + (w && h0 ? K.r(x0, y0 + (10 - h0) * u, w * u, h0 * u, 'fa', 2) : '');
    for (let i = 1; i < 10; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + 150, 'ls') + K.l(x0, y0 + i * u, x0 + 150, y0 + i * u, 'ls');
    return h + K.t(255, 40, `ancho ${w / 10}`, 'ta') + K.t(255, 70, `alto ${h0 / 10}`, 'ta') + K.t(255, 108, v.a || '', 's tg') + K.t(255, 136, v.b || '', 's tm');
  };
  const producto = (v, K) => {
    const k = R(v.k);
    return cap(K, 28, '1.2 × 0.34', 'b ta') + cap(K, 54, v.a, 's tm') + cifras(K, 170, 100, k >= 3 ? '0.408' : '408', 'fa', 38) + cap(K, 146, v.b, 'tg') + cap(K, 172, v.c, 's tm');
  };
  const porDiez = (v, K) => {
    const s = R(v.s);
    let h = K.t(100, 60, s ? '15' : '1.5', 'B ta') + K.t(170, 60, '÷', 'B') + K.t(240, 60, s ? '3' : '0.3', 'B tg');
    if (s) h += K.t(100, 96, '× 10', 's ta') + K.t(240, 96, '× 10', 's tg');
    return h + (s >= 2 ? K.t(170, 134, '= 5', 'B to') : '') + cap(K, 166, v.a, 's tm');
  };
  const cuerda = (v, K) => {
    const n = R(v.n);
    let h = cap(K, 26, v.a, 'ta') + K.r(20, 46, 300, 28, 'fa', 4) + K.t(170, 94, 'cuerda de 2 m', 's tm');
    for (let i = 0; i < n; i++) h += K.r(21 + i * 37.5, 108, 35.5, 28, 'fg', 3) + K.t(38.7 + i * 37.5, 127, i + 1, 's');
    return h + cap(K, 166, v.b, 'b tg');
  };
  const corta = (v, K) => {
    const n = R(v.n);
    let h = K.t(170, 24, '1.8 m en pedazos de 0.3 m', 'ta') + K.r(20, 38, 300, 26, 'fa', 4);
    for (let i = 0; i < n; i++) h += K.r(21 + i * 37.5, 76, 35.5, 26, 'fg', 3);
    return h + K.t(170, 126, `${n} pedazos puestos`, 's tm');
  };

  // Cuatro termos: cada uno recibe u litros enteros y t décimas.
  const reparto = (v, K) => {
    let h = cap(K, 26, v.a, 'b ta');
    for (let i = 0; i < 4; i++) {
      const x = 28 + i * 74;
      h += K.r(x, 42, 62, 108, 'fc', 8);
      for (let j = 0; j < R(v.u); j++) h += K.r(x + 8, 114 - j * 32, 46, 28, 'fa', 4) + K.t(x + 31, 133 - j * 32, '1', 'b');
      for (let j = 0; j < R(v.t); j++) h += K.r(x + 8, 72 - j * 7, 46, 5, 'fg', 2);
    }
    return h + cap(K, 176, v.b, 's tm');
  };

  xpLec('ari-decimales-3', [
    ['Desde cero: repetir y repartir',
      xpMira('dibujo', '**Multiplicar** es repetir la misma cantidad. **Dividir** es repartir en partes iguales.', { dib: vasos, v: { g: 0, a: '', r: '' }, alto: 196 }, [
        ['Un vaso tiene 0.3 litros de jugo: tres décimas de litro.', { g: 1, a: '0.3 L' }],
        ['Con dos vasos iguales hay dos veces 0.3: son 0.6 litros.', { g: 2, a: '2 × 0.3 = 0.6' }],
        ['Con cuatro vasos son 4 veces 3 décimas: 12 décimas.', { g: 4, a: '4 × 0.3', r: '12 décimas' }],
        ['12 décimas son 1 entero y 2 décimas: 1.2 litros.', { a: '4 × 0.3 = 1.2', r: '10 décimas hacen 1' }],
        ['Dividir es lo contrario: repartir 1.2 litros entre 4 vasos.', { a: '1.2 ÷ 4', r: 'repartir en partes iguales' }],
        ['A cada vaso le tocan otra vez 0.3 litros.', { a: '1.2 ÷ 4 = 0.3' }],
      ], 'Multiplicar junta grupos iguales; dividir los separa.'),
      xpHaz('casillas', 'Piensa en décimas y centésimas.',
        { filas: [{ tex: '$5 \\times 0.2$', r: '1' }, { tex: '$2.4 \\div 8$', r: '0.3' }, { tex: '$3 \\times 0.25$', r: '0.75' }], fichas: ['1', '0.3', '0.75', '10', '3', '7.5'], pista: 'Cuenta cuántas décimas o centésimas hay en total y vuelve a escribirlo como decimal.' },
        '10 décimas son 1; 24 décimas entre 8 son 3 décimas; 75 centésimas son 0.75.')],
    ['Por 10, 100 y 1000',
      xpMira('dibujo', 'Multiplicar por **10, 100 o 1000** no cambia las cifras: solo **corre el punto**.', { dib: corrido, v: { p: 1, a: '', b: '' }, alto: 170 }, [
        ['Partimos de cuatro enteros y 725 milésimas. Mira dónde está el punto.', { a: 'el número' }],
        ['Por 10, cada cifra vale diez veces más: el punto corre un lugar.', { p: 2, a: '× 10', b: 'a la derecha' }],
        ['Por 100 corre dos lugares a la derecha: un lugar por cada cero.', { p: 3, a: '× 100', b: 'dos ceros, dos lugares' }],
        ['Por 1000 corre tres lugares y ya no quedan decimales.', { p: 4, a: '× 1000', b: 'tres ceros, tres lugares' }],
        ['Dividir hace lo contrario: entre 10 corre un lugar a la izquierda.', { p: 0, a: '÷ 10', b: 'a la izquierda' }],
        ['Multiplicar por 0.1 hace lo mismo que dividir entre 10.', { a: '× 0.1', b: 'por 0.1 es entre 10' }],
        ['Si faltan cifras para correr el punto, los puestos vacíos se rellenan con ceros.', { a: 'faltan cifras: ceros', b: 'se pone un 0 antes del punto' }],
      ], 'Multiplicar por 10 corre el punto a la derecha; dividir entre 10, a la izquierda.'),
      xpHaz('casillas', 'Corre el punto en cada cuenta.',
        { filas: [{ tex: '$0.38 \\times 10$', r: '3.8' }, { tex: '$62 \\div 100$', r: '0.62' }, { tex: '$1.7 \\times 1000$', r: '1700' }], fichas: ['3.8', '0.62', '1700', '0.038', '6.2', '170'], pista: 'Cuenta los ceros y decide el lado. Si faltan cifras, se rellena con ceros.' },
        '0.38 × 10 = 3.8, 62 ÷ 100 = 0.62 y 1.7 × 1000 = 1700.')],
    ['Por un decimal: contar cuadritos',
      xpMira('dibujo', '¿Qué es multiplicar **por un decimal**? Es tomar una **parte** de algo. Un cuadrado lo muestra.', { dib: area, v: { w: 0, h: 0, a: '', b: '' }, alto: 180 }, [
        ['El cuadrado mide 1 por 1 y tiene 100 cuadritos de una centésima.', { b: '100 cuadritos' }],
        ['Marcamos un ancho de 0.5: cinco columnas completas.', { w: 5, h: 10, b: 'la mitad' }],
        ['De esas columnas tomamos solo 0.3 de alto: tres filas.', { h: 3, b: 'una parte de la mitad' }],
        ['Quedan 5 por 3, o sea 15 cuadritos: 0.15.', { a: '0.5 × 0.3 = 0.15', b: '15 cuadritos' }],
        ['El resultado es menor que 0.5: solo tomamos una parte.', { b: 'por menos de 1, achica' }],
      ], 'El área del rectángulo es ancho por alto, contada en centésimas.'),
      xpHaz('dibujo', 'Arma con las perillas un rectángulo de **0.8 de ancho** por **0.4 de alto**.',
        { dib: area, v: { w: 0, h: 0, a: '', b: '' }, alto: 268, manijas: [{ k: 'w', min: 0, max: 10, paso: 1, et: 'ancho (décimas)' }, { k: 'h', min: 0, max: 10, paso: 1, et: 'alto (décimas)' }], metas: { w: 8, h: 4 }, pista: 'Cada paso de la perilla es una décima: una columna o una fila.' },
        '8 por 4 son 32 cuadritos: 0.8 × 0.4 = 0.32.')],
    ['Dónde va el punto',
      xpMira('dibujo', 'No hace falta dibujar siempre: se multiplica **sin puntos** y al final se pone el punto.', { dib: producto, v: { k: 0, a: '', b: '', c: '' }, alto: 186 }, [
        ['Calculemos 1.2 por 0.34. Primero sin puntos: 12 por 34 es 408.', { a: 'sin puntos: 12 × 34 = 408' }],
        ['Contamos cifras después del punto: 1.2 tiene una.', { b: '1.2 tiene 1' }],
        ['0.34 tiene dos. En total son tres cifras decimales.', { b: '1 + 2 = 3 cifras' }],
        ['El resultado lleva tres cifras después del punto.', { k: 3, b: 'tres lugares' }],
        ['Estimamos: poco más de 1 por un tercio da cerca de 0.4. Cuadra.', { c: 'tiene sentido' }],
      ], 'El producto tiene tantas cifras decimales como los dos factores juntos.'),
      xpHaz('casillas', 'Multiplica sin puntos y cuenta las cifras decimales.',
        { filas: [{ tex: '$0.7 \\times 0.6$', r: '0.42' }, { tex: '$2.5 \\times 0.3$', r: '0.75' }, { tex: '$1.1 \\times 5$', r: '5.5' }], fichas: ['0.42', '0.75', '5.5', '4.2', '7.5', '0.55'], pista: 'Suma las cifras decimales de los dos factores y pon el punto contando desde la derecha.' },
        '0.7 × 0.6 = 0.42, 2.5 × 0.3 = 0.75 y 1.1 × 5 = 5.5.')],
    ['Repartir un decimal',
      xpMira('dibujo', 'Para dividir un decimal entre un **entero** se reparten primero los enteros y después las décimas.', { dib: reparto, v: { u: 0, t: 0, a: '', b: '' }, alto: 190 }, [
        ['Repartamos 9.6 litros de agua entre cuatro termos iguales.', { a: '9.6 ÷ 4' }],
        ['Primero los enteros: con 8 litros le tocan 2 a cada termo.', { u: 2, b: 'sobra 1 litro' }],
        ['El litro que sobra se cambia por 10 décimas de litro.', { b: '1 litro = 10 décimas' }],
        ['Con las 6 que ya había, quedan 16 décimas por repartir.', { b: '16 décimas por repartir' }],
        ['16 entre 4 son 4: cada termo recibe 4 décimas más.', { t: 4, b: '4 décimas para cada uno' }],
        ['Cada termo tiene 2.4 litros, con el punto justo después de los enteros.', { a: '9.6 ÷ 4 = 2.4' }],
        ['Comprobamos multiplicando: 4 veces 2.4 vuelve a dar 9.6.', { b: '4 × 2.4 = 9.6' }],
      ], 'Lo que sobra de una casilla se cambia por 10 de la casilla siguiente.'),
      xpHaz('casillas', 'Reparte primero los enteros y luego las décimas.',
        { filas: [{ tex: '$7.5 \\div 5$', r: '1.5' }, { tex: '$6.3 \\div 9$', r: '0.7' }], fichas: ['1.5', '0.7', '15', '7', '0.15'], pista: 'Si los enteros no alcanzan para todos, escribe 0 y pasa a las décimas.' },
        '7.5 ÷ 5 = 1.5 y 6.3 ÷ 9 = 0.7.')],
    ['Dividir entre un decimal',
      xpMira('dibujo', 'Para dividir entre un decimal hay un truco: volver **entero** el número que divide.', { dib: porDiez, v: { s: 0, a: '' }, alto: 180 }, [
        ['Queremos saber cuánto es 1.5 entre 0.3. El 1.5 es el dividendo.', { a: '1.5 se divide entre 0.3' }],
        ['El 0.3 es el divisor: el número entre el que se divide.', { a: 'divisor: 0.3' }],
        ['Multiplicar los dos por el mismo número no cambia la respuesta.', { a: 'es como cambiar de unidad' }],
        ['Por 10 los dos: ahora es 15 entre 3.', { s: 1, a: 'los dos por 10' }],
        ['15 entre 3 es 5, así que 1.5 entre 0.3 también es 5.', { s: 2, a: 'en 1.5 caben cinco veces 0.3' }],
      ], 'Corre el punto los mismos lugares en los dos hasta que el divisor quede entero.'),
      xpHaz('casillas', 'Convierte cada una en división de enteros y resuelve.',
        { filas: [{ tex: '$2.4 \\div 0.4$', r: '6' }, { tex: '$0.45 \\div 0.05$', r: '9' }], fichas: ['6', '9', '0.6', '0.9', '60'], pista: 'Multiplica los dos por 10 o por 100, según las cifras decimales del divisor.' },
        '24 ÷ 4 = 6 y 45 ÷ 5 = 9.')],
    ['Cuántas veces cabe',
      xpMira('dibujo', 'Otra forma de ver una división: **cuántas veces cabe** una cantidad dentro de otra.', { dib: cuerda, v: { n: 0, a: '', b: '' }, alto: 180 }, [
        ['Tienes 2 metros de cuerda y cortas pedazos de 0.25 metros.', { a: 'cada pedazo: 0.25 m' }],
        ['Con un pedazo gastas 0.25 y todavía sobra cuerda.', { n: 1, b: '1 pedazo' }],
        ['Cuatro pedazos juntos forman 1 metro.', { n: 4, b: '4 × 0.25 = 1' }],
        ['Ocho pedazos forman los 2 metros: no sobra nada.', { n: 8, b: '8 × 0.25 = 2' }],
        ['Por eso 2 entre 0.25 es 8: al dividir entre menos de 1, crece.', { b: '2 ÷ 0.25 = 8' }],
        ['Dividir entre un número mayor que 1 hace lo contrario: el resultado se achica.', { a: 'compara siempre con 1' }],
      ], 'Dividir es preguntar cuántas veces cabe; se comprueba multiplicando.'),
      xpHaz('dibujo', 'Pon los pedazos de **0.3 m** que salen de una cinta de **1.8 m**.',
        { dib: corta, v: { n: 0 }, alto: 196, manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'pedazos' }], metas: { n: 6 }, pista: 'Piensa cuántas veces cabe 3 en 18.' },
        '1.8 ÷ 0.3 = 18 ÷ 3 = 6 pedazos.')],
    ['Errores comunes',
      xpMira('dibujo', 'Tres errores muy repetidos con los decimales. El cuadrado ayuda a desenmascararlos.', { dib: area, v: { w: 0, h: 0, a: '', b: '' }, alto: 180 }, [
        ['Error uno: creer que multiplicar siempre agranda. La mitad de 1 es 0.5.', { w: 5, h: 10, a: '1 × 0.5 = 0.5' }],
        ['Error dos: poner mal el punto. 0.2 por 0.4 son 8 cuadritos.', { w: 2, h: 4, a: '0.2 × 0.4 = 0.08', b: '8 cuadritos' }],
        ['8 cuadritos son 0.08 y no 0.8, que serían 80.', { a: '0.08, no 0.8', b: '80 serían 8 columnas' }],
        ['Error tres: en una división, correr el punto de un solo número.', { a: 'se corre en los dos', b: '2.8 ÷ 0.4 = 28 ÷ 4' }],
        ['2.8 entre 0.4 es 28 entre 4: da 7, no 0.7.', { a: 'resultado: 7' }],
      ], 'Estima siempre: ¿el resultado debía salir más grande o más pequeño?'),
      xpHaz('casillas', 'Cuidado con el punto en estas dos.',
        { filas: [{ tex: '$0.3 \\times 0.3$', r: '0.09' }, { tex: '$5.4 \\div 0.6$', r: '9' }], fichas: ['0.09', '9', '0.9', '90', '0.6'], pista: 'La primera tiene dos cifras decimales en total; en la segunda corre el punto en los dos.' },
        '0.3 × 0.3 = 0.09 y 54 ÷ 6 = 9.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una panadería usa **0.15 kg** de harina en cada pan grande. ¿Cuántos panes salen de **4.5 kg**? ¿Cuánta harina piden **12** panes?',
        { filas: [{ tex: '$\\text{panes con 4.5 kg}$', r: '30' }, { tex: '$\\text{kg para 12 panes}$', r: '1.8' }], fichas: ['30', '1.8', '3', '0.18', '18'], pista: 'Para los panes pregunta cuántas veces cabe 0.15; para la harina, repite 0.15 doce veces.' },
        '4.5 ÷ 0.15 = 450 ÷ 15 = 30 panes y 12 × 0.15 = 1.8 kg.')],
  ], 'Con decimales se opera como con enteros, cuidando dónde queda el punto y si el resultado tiene sentido.');

  // ---------------------------------------------------------------------------------- 4 · fracciones y notación científica
  const formas = (v, K) => cuadro(K, R(v.c), 22, 14, 16) + K.t(260, 56, v.a || '', 'B ta') + K.t(260, 100, v.b || '', 'B tg') + K.t(260, 140, v.n || '', 's tm');
  const cortes = (v, K) => {
    const k = R(v.k), W = 300 / 5;
    let h = cap(K, 28, '3 de 5 partes', 'ta') + K.r(20, 48, 300, 54, 'fc', 3) + K.r(20, 48, 3 * W, 54, 'fa', 3);
    for (let i = 1; i < 5 * k; i++) h += K.l(20 + i * W / k, 48, 20 + i * W / k, 102, 'ls');
    for (let i = 1; i < 5; i++) h += K.l(20 + i * W, 42, 20 + i * W, 108, 'gr');
    return h + cap(K, 140, v.a, 'b tg') + cap(K, 168, v.b, 's tm');
  };
  const division = (v, K) => {
    const n = R(v.n), s = String(v.s);
    let h = cap(K, 28, v.a, 'b ta') + K.t(54, 86, '0', 'B') + K.c(70, 84, 3.6, 'fk');
    for (let i = 0; i < 6; i++) h += K.r(80 + i * 36, 62, 30, 34, i < n ? 'fa' : 'fc', 6) + (i < n ? K.t(95 + i * 36, 86, s[i], 'b') : '');
    if (v.raya > 0.5) h += K.l(82, 54, 80 + R(v.largo) * 36 - 8, 54, 'lg gr');
    return h + K.t(310, 86, '…', 'b') + cap(K, 132, v.b, 'tg') + cap(K, 164, v.c, 's tm');
  };
  const potencia = (v, K) => {
    const e = R(v.e), s = e >= 0 ? `1${'0'.repeat(e)}` : `0.${'0'.repeat(-e - 1)}1`;
    const X = k => 170 + k * 44;
    let h = K.l(X(-3), 42, X(3), 42, 'lm');
    for (let k = -3; k <= 3; k++) h += K.c(X(k), 42, k === e ? 9 : 4, k === e ? 'fG' : 'fM') + K.t(X(k), 70, `10${['⁻³', '⁻²', '⁻¹', '⁰', '¹', '²', '³'][k + 3]}`, `s ${k === e ? 'tg' : 'tm'}`);
    return h + cifras(K, 170, 120, s, 'fa', 34) + cap(K, 164, v.b, 's tm');
  };
  const cientifica = (v, K) => cap(K, 26, v.a, 's tm') + cifras(K, 170, 72, v.s, 'fa', 28) + cap(K, 122, v.f, 'B ta') + cap(K, 158, v.b, 'tg');
  const tacha = (v, K) => K.r(40, 24, 260, 48, 'ff', 10) + K.t(170, 55, v.mal || '', 'b') + K.r(40, 94, 260, 48, 'fo', 10) + K.t(170, 125, v.bien || '', 'b') + K.t(24, 55, '✗', 'b tf') + K.t(24, 125, '✓', 'b to') + cap(K, 170, v.a, 's tm');

  xpLec('ari-decimales-4', [
    ['Desde cero: tres formas de lo mismo',
      xpMira('dibujo', 'Una misma cantidad se puede escribir como **fracción** o como **decimal**. El cuadrado las junta.', { dib: formas, v: { c: 0, a: '', b: '', n: '' }, alto: 190 }, [
        ['Una fracción dice cuántas partes se toman de un entero partido.', { n: 'el entero: 100 cuadritos' }],
        ['Un medio, 1/2: se parte en 2 y se toma 1.', { c: 50, a: '1/2', n: 'la mitad' }],
        ['En el cuadrado la mitad son 50 cuadritos de 100.', { n: '50 de 100' }],
        ['50 centésimas se escriben 0.50: 1/2 es igual a 0.50.', { b: '0.50' }],
        ['Un cuarto, 1/4, son 25 cuadritos: es 0.25.', { c: 25, a: '1/4', b: '0.25', n: '25 de 100' }],
        ['Fracción, decimal y cuadritos: tres formas de decir la misma cantidad.', { n: 'misma cantidad' }],
      ], 'Un decimal es una fracción con 10, 100 o 1000 abajo.'),
      xpHaz('casillas', 'Escribe cada fracción como decimal.',
        { filas: [{ tex: '$\\tfrac{1}{10}$', r: '0.1' }, { tex: '$\\tfrac{3}{10}$', r: '0.3' }, { tex: '$\\tfrac{9}{100}$', r: '0.09' }], fichas: ['0.1', '0.3', '0.09', '1.0', '0.9', '3.0'], pista: 'Con 10 abajo son décimas; con 100 abajo, centésimas.' },
        'Una décima, tres décimas y nueve centésimas.')],
    ['De fracción a decimal',
      xpMira('dibujo', 'Para pasar una fracción a decimal se puede **amplificar**: partir cada parte en pedazos más pequeños.', { dib: cortes, v: { k: 1, a: '', b: '' }, alto: 180 }, [
        ['Tomemos 3/5: el entero tiene 5 partes y pintamos 3.', { a: '3/5' }],
        ['Cortamos cada parte en 2: hay 10 partes y pintadas 6.', { k: 2, a: '3/5 = 6/10', b: 'arriba y abajo por 2' }],
        ['6/10 son seis décimas: se escribe 0.6.', { a: '6/10 = 0.6', b: 'ya es un decimal' }],
        ['Otra forma: dividir 3 entre 5 también da 0.6.', { b: 'la raya significa dividir' }],
        ['Se puede cortar en lo que haga falta para llegar a 10, 100 o 1000.', { b: '10, 100 o 1000 abajo' }],
        ['Con 20 cortes por parte habría 100 partes y 60 pintadas: 0.60.', { k: 20, a: '3/5 = 60/100', b: '0.60 y 0.6 valen igual' }],
      ], 'Amplifica hasta 10, 100 o 1000, o divide el de arriba entre el de abajo.'),
      xpHaz('casillas', 'Pasa cada fracción a decimal.',
        { filas: [{ tex: '$\\tfrac{1}{5}$', r: '0.2' }, { tex: '$\\tfrac{11}{20}$', r: '0.55' }], fichas: ['0.2', '0.55', '1.5', '0.11', '0.5'], pista: 'Busca por cuánto multiplicar el de abajo para llegar a 10 o a 100.' },
        '1/5 = 2/10 = 0.2 y 11/20 = 55/100 = 0.55.')],
    ['De decimal a fracción',
      xpMira('dibujo', 'Ahora el camino de regreso: partir de un **decimal** y encontrar la **fracción** que vale lo mismo.', { dib: formas, v: { c: 0, a: '', b: '', n: '' }, alto: 190 }, [
        ['Tenemos 0.65 y queremos escribirlo como una fracción.', { b: '0.65', n: 'de decimal a fracción' }],
        ['Las cifras después del punto dicen el de abajo: dos son centésimas.', { n: 'dos cifras: centésimas' }],
        ['0.65 son 65 cuadritos de 100: la fracción es 65/100.', { c: 65, a: '65/100' }],
        ['**Simplificar** es dividir arriba y abajo por el mismo número.', { n: 'arriba y abajo entre 5' }],
        ['Entre 5, el 65 da 13 y el 100 da 20: queda 13/20.', { a: '13/20' }],
        ['La cantidad no cambió: 13/20, 65/100 y 0.65 pintan lo mismo.', { n: 'misma cantidad' }],
      ], 'Escribe el decimal con 10, 100 o 1000 abajo y simplifica.'),
      xpHaz('casillas', 'Ahora al revés: de decimal a fracción **simplificada**.',
        { filas: [{ tex: '$0.8$', r: '4/5' }, { tex: '$0.12$', r: '3/25' }], fichas: ['4/5', '3/25', '8/100', '1/8', '12/10'], pista: 'Escríbelo con 10 o 100 abajo y divide arriba y abajo por el mismo número.' },
        '0.8 = 8/10 = 4/5 y 0.12 = 12/100 = 3/25.')],
    ['Decimales que no terminan',
      xpMira('dibujo', 'Algunas divisiones **nunca terminan**: las cifras vuelven una y otra vez.', { dib: division, v: { n: 0, s: '444444', raya: 0, largo: 1, a: '', b: '', c: '' }, alto: 180 }, [
        ['Dividamos 4 entre 9, una cifra a la vez.', { a: '4 ÷ 9' }],
        ['40 décimas entre 9: toca a 4 y sobran 4.', { n: 1, c: 'sobran 4' }],
        ['Sobran 4 otra vez, así que vuelve a salir 4, sin parar.', { n: 5, c: 'siempre sobran 4' }],
        ['Los puntos suspensivos dicen que sigue para siempre: 0.444…', { n: 6, b: 'nunca termina' }],
        ['Lo que se repite es el **período** y se marca con una raya encima.', { raya: 1, b: 'período: 4' }],
        ['En 5 entre 11 se repite un grupo de dos cifras: 45.', { a: '5 ÷ 11', s: '454545', largo: 2, b: 'período: 45', c: 'los restos se turnan' }],
        ['Ya simplificada, si el número de abajo divide exacto a 10, 100 o 1000, el decimal termina.', { b: 'como 1/4 = 25/100', c: 'esos decimales se acaban' }],
      ], 'Si el resto se repite, las cifras también: ese grupo es el período.'),
      xpHaz('casillas', '¿Cuál es el **período** de cada decimal?',
        { filas: [{ tex: '$0.636363\\ldots$', r: '63' }, { tex: '$0.1666\\ldots$', r: '6' }], fichas: ['63', '6', '36', '1', '16'], pista: 'Busca el grupo más corto que vuelve sin fin; algunas cifras del principio pueden salir una sola vez.' },
        'En el primero se repite 63; en el segundo, solo el 6.')],
    ['Potencias de diez',
      xpMira('dibujo', 'Una **potencia de 10** es 10 multiplicado varias veces. El numerito de arriba es el **exponente**.', { dib: potencia, v: { e: 1, b: '' }, alto: 180 }, [
        ['10 elevado a 1 es 10: el 10 aparece una sola vez.', { b: 'el 10 una vez' }],
        ['10 elevado a 2 es 10 por 10: 100.', { e: 2, b: '10 × 10' }],
        ['Con exponente 3 son tres veces el 10: 1000, con tres ceros.', { e: 3, b: '10 × 10 × 10' }],
        ['10 elevado a 0 vale 1: es el punto de partida.', { e: 0, b: 'sin ningún cero' }],
        ['Un exponente negativo divide: 10 a la menos 1 es 0.1.', { e: -1, b: '1 ÷ 10' }],
        ['A la menos 3 son tres divisiones entre 10: una milésima.', { e: -3, b: '1 ÷ 10 ÷ 10 ÷ 10' }],
        ['Cada salto a la derecha en la recta multiplica por 10 el valor anterior.', { e: -2, b: 'un salto: diez veces más' }],
      ], 'Cada salto a la derecha multiplica por 10; cada salto a la izquierda divide entre 10.'),
      xpHaz('casillas', 'Escribe cuánto vale cada potencia.',
        { filas: [{ tex: '$10^4$', r: '10 000' }, { tex: '$10^{-3}$', r: '0.001' }, { tex: '$10^1$', r: '10' }], fichas: ['10 000', '0.001', '10', '1 000', '0.0001', '40'], pista: 'El exponente cuenta ceros; si es negativo, cuenta las casillas después del punto.' },
        '10 000 tiene cuatro ceros y 0.001 es una milésima.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe números enormes o diminutos de forma corta.', { dib: cientifica, v: { a: '', s: '6800000', f: '', b: '' }, alto: 176 }, [
        ['Escribir tantos ceros cansa y es fácil equivocarse.', { a: 'seis millones ochocientos mil' }],
        ['La idea: un número desde 1 y menor que 10, por una potencia de 10.', { f: '6.8 × 10ⁿ', b: 'falta el exponente' }],
        ['Del 6.8 al número grande el punto corre 6 lugares.', { s: '6.800000', b: 'cuenta seis lugares' }],
        ['Entonces 6 800 000 es 6.8 por 10 a la 6.', { s: '6800000', f: '6.8 × 10⁶', b: 'número grande: positivo' }],
        ['Con un número diminuto el punto corre hacia el otro lado.', { a: 'ahora uno menor que 1', s: '0.0047', f: '4.7 × 10ⁿ', b: 'tres lugares' }],
        ['Menor que 1 lleva exponente negativo: 4.7 por 10 a la menos 3.', { f: '4.7 × 10⁻³', b: 'número pequeño: negativo' }],
        ['Para saber cuál de dos números es mayor, mira primero sus exponentes.', { b: 'el exponente da el tamaño' }],
      ], 'Mayor que 10: exponente positivo. Menor que 1: exponente negativo.'),
      xpHaz('casillas', 'Escribe cada número en notación científica.',
        { filas: [{ tex: '$7\\,400$', r: '7.4 × 10³' }, { tex: '$0.052$', r: '5.2 × 10⁻²' }], fichas: ['7.4 × 10³', '5.2 × 10⁻²', '74 × 10²', '5.2 × 10²', '7.4 × 10⁴'], pista: 'El primer número debe ser menor que 10. Luego cuenta cuántos lugares corre el punto.' },
        '7400 = 7.4 × 10³ y 0.052 = 5.2 × 10⁻².')],
    ['Errores comunes',
      xpMira('dibujo', 'Cuatro confusiones típicas al cambiar de una forma a otra. Arriba va el error y abajo lo correcto.', { dib: tacha, v: { mal: '', bien: '', a: '' }, alto: 184 }, [
        ['Pegar las cifras: tres quintos no es 3.5.', { mal: '3/5 = 3.5', bien: '3/5 = 0.6', a: 'la raya significa dividir' }],
        ['Cortar un decimal infinito: un tercio no es exactamente 0.3.', { mal: '1/3 = 0.3', bien: '1/3 = 0.33…', a: 'el 3 se repite sin fin' }],
        ['Dejar el primer número en 10 o más no es notación científica.', { mal: '52 × 10³', bien: '5.2 × 10⁴', a: 'una sola cifra antes del punto' }],
        ['Olvidar el signo menos cambia por completo el tamaño.', { mal: '10⁻² = 100', bien: '10⁻² = 0.01', a: 'negativo: dividir' }],
        ['Antes de responder, pregúntate si el número debe ser grande o pequeño.', { a: 'revisa el tamaño' }],
        ['Si dudas, vuelve a la cuadrícula de cien y compara las dos formas.', { a: 'compáralas en el cuadrado' }],
        ['Una forma correcta siempre vale lo mismo que la que tenías al comienzo.', { a: 'cambia la forma, no el valor' }],
      ], 'Fracción, decimal y notación científica deben medir exactamente lo mismo.'),
      xpHaz('casillas', 'Escoge la forma correcta de cada uno.',
        { filas: [{ tex: '$\\tfrac{4}{5}$', r: '0.8' }, { tex: '$\\tfrac{5}{9}$', r: '0.555…' }, { tex: '$31\\,000$', r: '3.1 × 10⁴' }], fichas: ['0.8', '0.555…', '3.1 × 10⁴', '4.5', '0.5', '31 × 10³'], pista: 'Divide el de arriba entre el de abajo; en notación científica, una sola cifra antes del punto.' },
        '4/5 = 0.8, 5/9 = 0.555… y 31 000 = 3.1 × 10⁴.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un postre pide $\\tfrac{5}{8}$ de litro de leche y en la jarra los litros están en decimales. ¿Cuánto marcar para uno y cuánto comprar para **4** postres?',
        { filas: [{ tex: '$\\text{un postre}$', r: '0.625 L' }, { tex: '$\\text{cuatro postres}$', r: '2.5 L' }], fichas: ['0.625 L', '2.5 L', '0.58 L', '2.32 L', '5.8 L'], pista: 'Divide 5 entre 8 y luego repite ese resultado cuatro veces.' },
        '5 ÷ 8 = 0.625 L y 4 × 0.625 = 2.5 L.')],
  ], 'Una cantidad puede escribirse como fracción, como decimal o con potencias de 10: elige la que aclare más.');

  EXPLORA['ari-decimales-1'].practica = {
    'Centésimas: cortar otra vez': ['de-cuadrado-cien'], 'La tabla de posiciones': ['de-tabla-posicion'], 'Medir con decimales': ['regla-mide', 'de-zoom-recta'],
    'Cuál es mayor': ['cuelga-decimales', 'de-compara-decimales'], 'Redondear': ['de-redondea-marca'], 'Ahora sí, un problema': ['de-dardo-recta'],
  };
  EXPLORA['ari-decimales-2'].practica = {
    'Punto debajo de punto': ['de-alinea-puntos'], 'Cuando hay que llevar': ['de-balanza-bolsas'], 'Restar pidiendo prestado': ['de-columnas-cero', 'de-jarra-falta'],
    'La vuelta en la tienda': ['de-vuelta-saltos', 'de-tiquete-tienda'], 'Estimar antes de pagar': ['de-alcanza-plata'], 'Ahora sí, un problema': ['de-sirve-jarra'],
  };
  EXPLORA['ari-decimales-3'].practica = {
    'Por 10, 100 y 1000': ['corre-coma', 'de-cuentas-iguales'], 'Por un decimal: contar cuadritos': ['de-area-decimal'], 'Dónde va el punto': ['de-punto-producto'],
    'Dividir entre un decimal': ['de-corre-los-dos'], 'Cuántas veces cabe': ['de-cuantas-caben', 'de-agranda-achica'], 'Ahora sí, un problema': ['de-cohete-cuenta'],
  };
  EXPLORA['ari-decimales-4'].practica = {
    'De fracción a decimal': ['de-amplifica-cien', 'fraccion-decimal'], 'Decimales que no terminan': ['de-sombrero-periodo', 'de-acaba-repite'], 'Potencias de diez': ['saltos-de-diez'],
    'Notación científica': ['de-exponente-diez', 'de-arma-cientifica'], 'Ahora sí, un problema': ['de-flecha-fraccion'],
  };
}
;
//#archivo js/explora-ari-logaritmos.js
// Explicaciones del mundo ari-logaritmos de Aritmética (spec 2026-12-01-aritmetica-mundos): «Logaritmos desde Cero», para
// quien nunca ha visto un logaritmo. Todo con fichas, saltos y reglas. Los ejemplos no salen en los ejercicios.
{
  const R = Math.round, F = x => Math.floor(x + 1e-6), clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  // Fila de n fichas cuadradas centrada en cx.
  const fila = (K, cx, y, n, w, t, cls) => Array.from({ length: n }, (_, i) => {
    const x = cx - (n * w) / 2 + i * w;
    return K.r(x + 1, y, w - 2, 22, typeof cls === 'function' ? cls(i) : cls, 4) + K.t(x + w / 2, y + 15, t, 's');
  }).join('');

  // ------------------------------------------------------------------------------------------------ escenas de la lección 1
  // Un plato de bacterias que se duplican: v.k horas.
  const colonia = (v, K) => {
    const n = 2 ** F(v.k);
    let h = K.t(170, 20, v.a || '', 'ta') + K.r(40, 30, 260, 104, 'fn', 14);
    for (let i = 0; i < n && i < 32; i++) h += K.c(65 + (i % 8) * 30, 46 + Math.floor(i / 8) * 24, 8, i % 2 ? 'fg' : 'fa');
    return h + K.t(170, 156, v.b || '', 'b') + K.t(170, 180, v.c || '', 's tg');
  };
  // La cadena que empieza en 1 y multiplica por la base: v.e saltos.
  const cadena = (v, K) => {
    const b = R(v.b), e = F(v.e), X = i => 34 + i * 68;
    let h = K.t(170, 24, v.q || '', 'b ta');
    for (let i = 0; i <= 4; i++) {
      const visto = i <= e;
      h += K.r(X(i) - 24, 62, 48, 34, visto ? (i === e ? 'fA' : 'fa') : 'fc d', 8) + K.t(X(i), 84, visto ? mil(b ** i) : '?', visto ? '' : 'tm');
      if (i) h += K.arc(X(i) - 34, 62, 18, 160, 20, i <= e ? 'la gr' : 'lm d') + K.t(X(i) - 34, 40, `× ${b}`, i <= e ? 's ta' : 's tm');
      h += K.t(X(i), 114, i, 's tm');
    }
    return h + K.t(170, 134, 'saltos', 's tm') + K.t(170, 156, v.r || '', 'tg');
  };
  // La potencia y el logaritmo, pieza por pieza: v.h resalta base (1), número (2) o exponente (3).
  const escribe = (v, K) => {
    const h0 = R(v.h), marca = (x, y, k, cls) => (h0 === k ? K.c(x, y, 21, cls) : '');
    let h = marca(112, 48, 1, 'fa') + marca(228, 48, 2, 'fg') + marca(142, 32, 3, 'ff');
    h += K.t(112, 58, '2', 'B') + K.t(138, 40, '4', 'b') + K.t(176, 56, '=', 'B') + K.t(228, 58, '16', 'B');
    h += K.f(v.l, marca(110, 126, 1, 'fa') + marca(166, 112, 2, 'fg') + marca(246, 112, 3, 'ff')
      + K.t(66, 122, 'log', 'B') + K.t(110, 132, '2', 'b') + K.t(166, 122, '16', 'B') + K.t(208, 120, '=', 'B') + K.t(246, 122, '4', 'B'));
    return h + K.t(170, 168, ['', 'la base: el número que se repite', 'el número al que se llega', 'el exponente: lo que vale el logaritmo'][h0] || '', 'ta') + K.t(170, 188, v.t || '', 's tg');
  };
  // Un 1 seguido de v.z ceros.
  const ceros = (v, K) => {
    const z = F(v.z), w = 34, x0 = 170 - (z + 1) * w / 2;
    let h = K.t(170, 24, v.t || '', 'b ta');
    for (let i = 0; i <= z; i++) h += K.r(x0 + i * w + 2, 44, w - 4, 40, i ? 'fa' : 'fg', 6) + K.t(x0 + i * w + w / 2, 71, i ? '0' : '1', 'b') + (i ? K.t(x0 + i * w + w / 2, 102, i, 's tm') : '');
    return h + K.t(170, 124, `ceros: ${z}`, 's tg') + K.t(170, 146, v.r || '', 'b');
  };
  // Pisos de las potencias de 2, de −3 a 3.
  const pisos = (v, K) => {
    const e = R(v.e), nombre = ['1/8', '1/4', '1/2', '1', '2', '4', '8'];
    let h = '';
    for (let g = 3; g >= -3; g--) {
      const y = 12 + (3 - g) * 23;
      h += K.r(70, y, 70, 20, g === e ? 'fA' : g === 0 ? 'fg' : 'fc', 5) + K.t(105, y + 15, nombre[g + 3], 's') + K.t(60, y + 15, K.sig(g), g === e ? 's ta' : 's tm', 'end');
    }
    return h + K.t(30, 87, 'saltos', 's tm') + K.t(196, 40, '↑ × 2', 'ta', 'start') + K.t(196, 150, '↓ ÷ 2', 'tg', 'start') + K.t(240, 94, v.r || '', 'b') + K.t(170, 188, v.t || '', 's tm');
  };
  // La recta de los exponentes con las potencias de 2: v.w ventana, v.a si se ve, v.m la marca de log₂ 10.
  const entre = (v, K) => {
    const X = t => 30 + t * 56;
    let h = K.t(170, 22, v.q || '', 'b ta') + K.f(v.a, K.r(X(v.w), 52, 56, 50, 'fa', 6)) + K.l(20, 102, 320, 102, 'gr');
    for (let t = 0; t <= 5; t++) h += K.l(X(t), 96, X(t), 108, 'lm') + K.t(X(t), 124, t, 's') + K.t(X(t), 146, 2 ** t, 's ta');
    h += K.f(v.m, K.l(X(3.32), 44, X(3.32), 102, 'lg gr') + K.c(X(3.32), 102, 5, 'fG') + K.t(X(3.32), 38, '3.32', 's tg'));
    return h + K.t(170, 164, 'arriba: saltos · abajo: potencias de 2', 's tm') + K.t(170, 186, v.r || '', 'tg');
  };
  // Dos tarjetas: la cuenta mala (arriba) y la buena (abajo), con fichas que la prueban.
  const errores = (v, K) => {
    const k = F(v.k || 0);
    let h = K.r(20, 14, 300, 40, 'ff', 10) + K.t(40, 40, '✗', 'b tf') + K.t(180, 40, v.m || '', '');
    h += K.r(20, 64, 300, 40, 'fo', 10) + K.t(40, 90, '✓', 'b to') + K.t(180, 90, v.b || '', '');
    h += fila(K, 170, 122, k, 30, String(R(v.f || 2)), 'fa');
    return h + K.t(170, 172, v.t || '', 's tg');
  };

  xpLec('ari-logaritmos-1', [
    ['Desde cero: duplicar',
      xpMira('dibujo', 'Antes de hablar de logaritmos, mira algo de todos los días: una cosa que se **duplica** una y otra vez.', { dib: colonia, v: { k: 0, a: '', b: '', c: '' }, alto: 192 }, [
        ['En un plato hay una bacteria. Cada hora, cada bacteria se parte en dos.', { k: 0, a: 'hora 0', b: '1 bacteria' }],
        ['Pasa la primera hora: esa única bacteria ahora son 2.', { k: 1, a: 'hora 1', b: '1 · 2 = 2' }],
        ['Pasa otra hora y cada una de las dos se parte: ya son 4.', { k: 2, a: 'hora 2', b: '2 · 2 = 4' }],
        ['Una hora más y son 8. Multiplicar por 2 cada vez se llama duplicar.', { k: 3, a: 'hora 3', b: '2 · 2 · 2 = 8' }],
        ['En la cuarta hora hay 16: multiplicamos el 2 cuatro veces seguidas.', { k: 4, a: 'hora 4', b: '2 · 2 · 2 · 2 = 16' }],
        ['Eso se escribe corto, con un 4 pequeño arriba. Se llama potencia.', { c: '2⁴ = 16: la base es 2 y el exponente es 4' }],
      ], 'Una potencia dice cuántas veces se multiplica un número: la base se repite tantas veces como diga el exponente.'),
      xpHaz('casillas', 'Ahora empiezan **3** bacterias y cada hora se duplican. ¿Cuántas hay en cada momento?',
        { filas: [{ tex: '$\\text{a la hora 1}$', r: '6' }, { tex: '$\\text{a la hora 2}$', r: '12' }], fichas: ['6', '12', '5', '9'], pista: 'Cada hora se multiplica por 2 lo que había.' },
        'Duplicar es multiplicar por 2 lo que ya se tenía.')],
    ['La pregunta por el exponente',
      xpMira('dibujo', 'Hasta ahora sabías cuántas veces y buscabas el resultado. Ahora la pregunta va **al revés**.', { dib: cadena, v: { b: 2, e: 0, q: '', r: '' }, alto: 170 }, [
        ['Antes: me dicen duplicar cuatro veces y yo calculo que sale 16.', { e: 4, q: '2⁴ = ?', r: 'sale 16' }],
        ['Ahora me dicen: quiero llegar a 8. ¿Cuántas veces tengo que duplicar?', { e: 0, q: '2 elevado a ? = 8', r: '' }],
        ['Empiezo en 1 y duplico una vez: llego a 2. Todavía falta.', { e: 1, r: '1 salto' }],
        ['Duplico de nuevo: llego a 4. Aún no es 8.', { e: 2, r: '2 saltos' }],
        ['Con el tercer salto llego a 8. La respuesta es 3.', { e: 3, r: '3 saltos: llegamos a 8' }],
        ['Esa pregunta tiene nombre: logaritmo. Pregunta cuántas veces hay que multiplicar.', { q: 'logaritmo: ¿cuántas veces?', r: 'para llegar a 8 con doses: 3' }],
      ], 'El logaritmo es la cantidad de veces que se multiplica la base para llegar a un número.'),
      xpHaz('dibujo', 'Mueve los saltos hasta que la cadena del 2 llegue justo a **16**.',
        { alto: 214, v: { b: 2, e: 0, q: '2 elevado a ? = 16', r: '' }, manijas: [{ k: 'e', min: 0, max: 4, et: 'saltos' }], metas: { e: 4 }, dib: cadena, pista: 'Cuenta un salto por cada vez que duplicas.' },
        'Hicieron falta 4 saltos: ese 4 es el logaritmo de 16 en base 2.')],
    ['Cómo se escribe',
      xpMira('dibujo', 'Un logaritmo se escribe con la palabra **log**. Dice lo mismo que una potencia, pero pregunta por el exponente.', { dib: escribe, v: { h: 0, l: 0, t: '' }, alto: 200 }, [
        ['Esta es una potencia que ya conoces: 2 multiplicado cuatro veces da 16.', { h: 0 }],
        ['Escribimos log, un 2 pequeño abajo y al lado el número 16.', { l: 1 }],
        ['El 2 es la base en las dos escrituras: el número que se repite.', { h: 1 }],
        ['El 16 era el resultado de la potencia. Ahora va justo al lado de log.', { h: 2 }],
        ['El 4 era el exponente. Ahora es lo que vale el logaritmo.', { h: 3 }],
        ['Se lee así: logaritmo en base 2 de 16 es igual a 4.', { h: 0, t: '«logaritmo en base 2 de 16 es 4»' }],
      ], '$\\log_2 16 = 4$ dice lo mismo que $2^4 = 16$: el logaritmo vale el exponente.'),
      xpHaz('casillas', 'Sabiendo que $3^2 = 9$ y que $6^2 = 36$, completa cada dato.',
        { filas: [{ tex: '$\\log_3 9 \\text{ vale}$', r: '2' }, { tex: '$\\text{base de } \\log_6 36$', r: '6' }], fichas: ['2', '6', '9', '36', '3'], pista: 'El logaritmo vale el exponente y la base es el número que se repite.' },
        'La base se repite, el número es la meta y el logaritmo es el exponente.')],
    ['Otras bases',
      xpMira('dibujo', 'La base no tiene que ser 2. Puede ser **3**, **5** u otro número: solo cambia el tamaño de cada salto.', { dib: cadena, v: { b: 3, e: 0, q: '', r: '' }, alto: 170 }, [
        ['Con base 3, cada salto multiplica por 3. Queremos llegar a 27.', { b: 3, e: 0, q: 'log₃ 27 = ?', r: '' }],
        ['Primer salto: 1 por 3 es 3. Va una vez.', { e: 1, r: '1 salto' }],
        ['Segundo salto: 3 por 3 es 9. Van dos veces.', { e: 2, r: '2 saltos' }],
        ['Tercer salto: 9 por 3 es 27. Entonces el logaritmo vale 3.', { e: 3, r: 'log₃ 27 = 3' }],
        ['Con base 5 se hace igual: dos saltos llegan a 25.', { b: 5, e: 2, q: 'log₅ 25 = ?', r: 'log₅ 25 = 2' }],
        ['La base dice de cuánto es cada salto y el logaritmo, cuántos fueron.', { r: 'base: el salto · logaritmo: cuántos' }],
      ], 'Para hallar un logaritmo, empieza en 1 y multiplica por la base hasta llegar al número.'),
      xpHaz('casillas', 'Cuenta los saltos de cada uno.',
        { filas: [{ tex: '$\\log_6 36$', r: '2' }, { tex: '$\\log_3 81$', r: '4' }], fichas: ['2', '4', '6', '27'], pista: 'Multiplica la base por sí misma y cuenta cuántas veces aparece.' },
        '$6 \\cdot 6 = 36$ son dos factores y $3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$ son cuatro.')],
    ['Base 10: contar ceros',
      xpMira('dibujo', 'La base más usada es **10**, porque nuestros números se cuentan de diez en diez. Y ahí hay un atajo.', { dib: ceros, v: { z: 1, t: '', r: '' }, alto: 160 }, [
        ['El número 10 es un uno seguido de un cero.', { z: 1, t: '10', r: '10 = 10¹' }],
        ['Multiplicar por 10 agrega un cero: 10 por 10 es 100.', { z: 2, t: '100', r: '10 · 10 = 100' }],
        ['100 tiene dos ceros y su logaritmo en base 10 vale 2.', { r: 'log 100 = 2' }],
        ['Cuando no se escribe la base pequeña, se entiende que es 10.', { r: 'log 100 quiere decir log en base 10' }],
        ['Diez millones tiene siete ceros: su logaritmo vale 7.', { z: 7, t: '10 000 000', r: 'log 10 000 000 = 7' }],
        ['Ojo: el atajo solo sirve para un 1 seguido únicamente de ceros.', { r: '500 no es un 1 seguido de ceros' }],
      ], 'En base 10, el logaritmo de un 1 seguido de ceros es la cantidad de ceros.'),
      xpHaz('dibujo', 'Agrega ceros hasta armar el número cuyo logaritmo en base 10 vale **8**.',
        { alto: 206, v: { z: 1, t: 'log del número = 8', r: '' }, manijas: [{ k: 'z', min: 1, max: 8, et: 'ceros' }], metas: { z: 8 }, dib: ceros, pista: 'Cada unidad del logaritmo es un cero.' },
        'Un 1 con ocho ceros es cien millones, y su logaritmo vale 8.')],
    ['El 1, la base y las mitades',
      xpMira('dibujo', 'Hay tres casos que conviene mirar con calma: el número **1**, la propia **base** y las **fracciones**.', { dib: pisos, v: { e: 3, r: '', t: '' }, alto: 196 }, [
        ['¿Cuánto vale el logaritmo de 1? Sin dar ningún salto ya estás en 1.', { e: 0, r: 'log₂ 1 = 0' }],
        ['Cero saltos. Por eso el logaritmo de 1 es 0 en cualquier base.', { t: 'también log₇ 1 = 0 y log 1 = 0' }],
        ['Un solo salto llega a la base misma: su logaritmo vale 1.', { e: 1, r: 'log₂ 2 = 1', t: '' }],
        ['Hacia atrás se divide: del 1 bajamos a un medio. Es un salto negativo.', { e: -1, r: 'log₂ ½ = −1' }],
        ['Dos divisiones llegan a un cuarto, así que el logaritmo vale menos 2.', { e: -2, r: 'log₂ ¼ = −2' }],
        ['Por más que dividas, nunca llegas a 0 ni a un número negativo.', { e: -3, r: 'log₂ 0 no existe', t: 'solo los números mayores que 0 tienen logaritmo' }],
      ], 'El logaritmo de 1 es 0, el de la base es 1 y el de una fracción como $\\tfrac14$ es negativo.'),
      xpHaz('casillas', 'Completa estos tres casos.',
        { filas: [{ tex: '$\\log_9 1$', r: '0' }, { tex: '$\\log_9 9$', r: '1' }, { tex: '$\\log_3 \\tfrac13$', r: '−1' }], fichas: ['0', '1', '−1', '9', '3'], pista: 'Piensa en los saltos: ninguno, uno hacia adelante o uno hacia atrás.' },
        'Ningún salto es 0, un salto es 1 y un salto hacia atrás es −1.')],
    ['Entre dos enteros',
      xpMira('dibujo', 'No siempre se cae justo. Si el número **no es una potencia** de la base, el logaritmo queda entre dos enteros.', { dib: entre, v: { w: 3, a: 0, m: 0, q: '', r: '' }, alto: 196 }, [
        ['Queremos el logaritmo en base 2 de 10. Duplicando nunca sale 10.', { q: 'log₂ 10 = ?', r: '1, 2, 4, 8, 16… el 10 no está' }],
        ['Con tres saltos llego a 8: todavía no alcanzo el 10.', { a: 1, w: 3, r: '2³ = 8: se queda corto' }],
        ['Con cuatro saltos llego a 16: ya me pasé.', { r: '2⁴ = 16: se pasa' }],
        ['Entonces la respuesta está entre 3 y 4. No es un número entero.', { r: 'log₂ 10 está entre 3 y 4' }],
        ['Una calculadora da cerca de 3.32: está más cerca del 3.', { m: 1, r: 'log₂ 10 ≈ 3.32 (≈ es «casi igual»)' }],
        ['Para encerrar un logaritmo basta hallar las dos potencias vecinas.', { r: 'una se queda corta y la otra se pasa' }],
      ], 'Si $2^3 < 10 < 2^4$, entonces $\\log_2 10$ está entre 3 y 4.'),
      xpHaz('dibujo', 'Mueve la ventana a donde queda $\\log_2 20$.',
        { alto: 240, v: { w: 0, a: 1, m: 0, q: 'log₂ 20 = ?', r: '' }, manijas: [{ k: 'w', min: 0, max: 4, et: 'desde qué entero' }], metas: { w: 4 }, dib: entre, pista: 'Busca la potencia de 2 que queda justo antes de 20 y la que queda justo después.' },
        '20 está entre 16 y 32, así que su logaritmo está entre 4 y 5.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes de seguir, mira los **tropiezos** más repetidos. Arriba va la cuenta mala y abajo la buena.', { dib: errores, v: { m: '', b: '', k: 0, f: 2, t: '' }, alto: 186 }, [
        ['Primer error: dividir. El logaritmo no es el número partido por la base.', { m: 'log₂ 8 = 8 ÷ 2 = 4', b: 'log₂ 8 = 3', k: 3, f: 2, t: 'son tres factores de 2' }],
        ['Segundo: cambiar de puesto la base. La base es el número que se repite.', { m: 'log₉ 3 = 2', b: 'log₃ 9 = 2', k: 2, f: 3, t: 'el 3 se repite dos veces' }],
        ['Tercero: decir que el logaritmo de la base es 0. Hay un salto.', { m: 'log₅ 5 = 0', b: 'log₅ 5 = 1', k: 1, f: 5, t: 'un factor de 5' }],
        ['Cuarto: decir que el logaritmo de 1 es 1. No hay ningún salto.', { m: 'log₅ 1 = 1', b: 'log₅ 1 = 0', k: 0, t: 'ningún factor' }],
        ['Quinto: sacar el logaritmo de un negativo. Multiplicando doses nunca sale.', { m: 'log₂ (−8) = −3', b: 'log₂ (−8) no existe', t: '2 · 2 · 2 es 8, no −8' }],
      ], 'El logaritmo cuenta factores: no divide, y solo existe para números mayores que 0.'),
      xpHaz('casillas', 'Evita las trampas y completa.',
        { filas: [{ tex: '$\\log_9 81$', r: '2' }, { tex: '$\\log_4 4$', r: '1' }], fichas: ['2', '1', '9', '0', '4'], pista: 'Cuenta cuántas veces se multiplica la base; no dividas.' },
        '$9 \\cdot 9 = 81$ son dos factores, y la base sola es un factor.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una noticia: en cada ronda se multiplica por **6** la gente nueva que la oye. ¿En qué ronda son **1 296** personas nuevas?',
        { alto: 214, v: { b: 6, e: 0, q: 'log₆ 1 296 = ?', r: '' }, manijas: [{ k: 'e', min: 0, max: 4, et: 'rondas' }], metas: { e: 4 }, dib: cadena, pista: 'Multiplica por 6 desde 1 hasta llegar a 1 296.' },
        'Son 4 rondas: $6 \\cdot 6 \\cdot 6 \\cdot 6 = 1\\,296$, así que $\\log_6 1\\,296 = 4$.')],
  ], 'El logaritmo responde cuántas veces hay que multiplicar la base para llegar a un número.');

  // ------------------------------------------------------------------------------------------------ escenas de la lección 2
  // Dos grupos de fichas que se juntan: v.m y v.n fichas, v.j de 0 (separados) a 1 (juntos).
  const juntos = (v, K) => {
    const m = F(v.m), n = F(v.n), w = 24, b = String(R(v.b));
    let h = K.t(170, 28, v.t || '', 'b ta');
    h += fila(K, K.lerp(88, 170 - n * w / 2, v.j), 58, m, w, b, 'fa') + fila(K, K.lerp(252, 170 + m * w / 2, v.j), 58, n, w, b, 'fg');
    h += K.f(v.j, K.cota(170 - (m + n) * w / 2, 98, 170 + (m + n) * w / 2, 98, `${m + n} fichas`));
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Fichas arriba y abajo; v.k parejas tachadas. v.m y v.o: grupos de arriba (dos colores); v.n: abajo.
  const tachar = (v, K) => {
    const m = F(v.m), o = F(v.o || 0), n = F(v.n), k = F(v.k), w = 26, total = m + o, x0 = 170 - total * w / 2, b = String(R(v.b));
    let h = K.t(170, 26, v.t || '', 'b ta');
    h += fila(K, 170, 46, total, w, b, i => (i < k ? 'fc' : i < m ? 'fa' : 'fg'));
    if (total) h += K.l(x0, 76, x0 + total * w, 76, 'gr');
    h += fila(K, x0 + n * w / 2, 84, n, w, b, i => (i < k ? 'fc' : 'ff'));
    for (let i = 0; i < k && i < n; i++) h += K.l(x0 + i * w + 2, 68, x0 + (i + 1) * w - 2, 46, 'lf gr') + K.l(x0 + i * w + 2, 106, x0 + (i + 1) * w - 2, 84, 'lf gr');
    return h + K.t(170, 140, v.r || '', 'tg');
  };
  // v.g copias de un grupo de v.n fichas.
  const copias = (v, K) => {
    const g = F(v.g), n = F(v.n), w = 22, ancho = n * w + 12;
    let h = K.t(170, 28, v.t || '', 'b ta');
    for (let i = 0; i < g; i++) {
      const cx = 170 + (i - (g - 1) / 2) * (ancho + 8);
      h += K.r(cx - ancho / 2, 52, ancho, 34, 'fn', 8) + fila(K, cx, 58, n, w, String(R(v.b)), i % 2 ? 'fg' : 'fa') + K.t(cx, 106, `copia ${i + 1}`, 's tm');
    }
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Dos logaritmos que se vuelven uno: v.j de 0 a 1.
  const unir = (v, K) => {
    const xa = K.lerp(84, 122, v.j), xb = K.lerp(256, 218, v.j);
    let h = K.t(170, 24, v.t || '', 's tm') + K.r(xa - 46, 40, 92, 40, 'fa', 10) + K.t(xa, 66, v.a || '') + K.r(xb - 46, 40, 92, 40, 'fg', 10) + K.t(xb, 66, v.c || '');
    h += K.t(170, 66, v.o || '+', 'b');
    h += K.f(v.j, K.l(xa, 80, 170, 104, 'lm') + K.l(xb, 80, 170, 104, 'lm') + K.r(90, 104, 160, 40, 'fA', 10) + K.t(170, 130, v.u || '', 'b'));
    return h + K.t(170, 172, v.r || '', 'tg');
  };
  // La regla en base 10 (en décimas). v.c escoge los saltos; v.s cuántos se ven.
  const SALTOS = [[3], [10], [10, 3], [3, 3], [10, -3]];
  const regla = (v, K) => {
    const X = d => 24 + d * 292 / 30, s = SALTOS[R(v.c)] || [];
    let h = K.t(170, 20, v.q || '', 'b ta') + K.l(18, 96, 322, 96, 'gr');
    for (let d = 0; d <= 30; d++) h += K.l(X(d), d % 10 ? 92 : 86, X(d), d % 10 ? 100 : 106, d % 10 ? 'lr' : 'lm');
    for (const d of [0, 10, 20, 30]) h += K.t(X(d), 124, d / 10, 's');
    let a = 0;
    s.forEach((d, i) => {
      const k = clip(v.s - i), y = 48 + i * 22;
      if (k > 0) h += K.ar(X(a), y, X(a + d * k), y, d < 0 ? 'lf gr' : i ? 'lg gr' : 'la gr') + K.t(X(a + d / 2), y - 5, `${d < 0 ? '−' : '+'}${Math.abs(d) / 10}`, d < 0 ? 's tf' : i ? 's tg' : 's ta');
      a += d;
    });
    return h + K.t(170, 148, v.r || '', 'tg');
  };

  xpLec('ari-logaritmos-2', [
    ['Desde cero: contar factores',
      xpMira('dibujo', 'Un **factor** es cada número que se está multiplicando. Un logaritmo, en el fondo, cuenta factores iguales.', { dib: juntos, v: { b: 3, m: 0, n: 0, j: 0, t: '', r: '' }, alto: 160 }, [
        ['El número 27 se puede desarmar: 3 por 3 por 3.', { m: 3, t: '27 = 3 · 3 · 3', r: '3 fichas de 3' }],
        ['El logaritmo en base 3 de 27 cuenta esas fichas: son 3.', { r: 'log₃ 27 = 3' }],
        ['El 9 son dos fichas de 3, así que su logaritmo vale 2.', { n: 2, t: '27     y     9', r: 'log₃ 9 = 2' }],
        ['Piensa en cada logaritmo como una bolsa con tantas fichas.', { r: 'logaritmo = contar fichas iguales' }],
        ['Si vaciamos las dos bolsas en una, las fichas se suman.', { j: 1, r: '3 fichas y 2 fichas son 5 fichas' }],
        ['Con esa imagen salen las tres leyes de los logaritmos. Una ley es una regla que siempre se cumple.', { r: 'ley: regla que siempre funciona' }],
      ], 'Un logaritmo cuenta cuántos factores iguales a la base forman el número.'),
      xpHaz('casillas', 'Cuenta las fichas de 3 que forman cada número.',
        { filas: [{ tex: '$\\log_3 81$', r: '4' }, { tex: '$\\log_3 3$', r: '1' }], fichas: ['4', '1', '3', '27', '2'], pista: 'Desarma el número en treses y cuéntalos.' },
        '$81 = 3 \\cdot 3 \\cdot 3 \\cdot 3$ son cuatro fichas y 3 es una sola.')],
    ['El producto se vuelve suma',
      xpMira('dibujo', 'Primera ley. ¿Qué pasa con el logaritmo cuando los números se **multiplican**?', { dib: juntos, v: { b: 5, m: 0, n: 0, j: 0, t: '', r: '' }, alto: 160 }, [
        ['Queremos multiplicar 25 por 125 sin hacer esa cuenta grande.', { t: 'log₅ (25 · 125)' }],
        ['25 son dos fichas de 5 y 125 son tres fichas de 5.', { m: 2, n: 3, r: 'log₅ 25 = 2     log₅ 125 = 3' }],
        ['Multiplicar los dos números es poner todas las fichas juntas.', { j: 1, r: 'ninguna ficha se pierde' }],
        ['Juntas son 5 fichas, así que el logaritmo del producto vale 5.', { r: 'log₅ (25 · 125) = 5' }],
        ['Ese 5 salió de sumar: 2 más 3. Esa es la ley del producto.', { r: 'log₅ 25 + log₅ 125 = 2 + 3' }],
        ['En general, con la misma base: producto adentro, suma afuera.', { t: 'log (M · N) = log M + log N', r: 'M y N son dos números positivos' }],
      ], 'El logaritmo de un producto es la suma de los logaritmos, con la misma base.'),
      xpHaz('casillas', 'Suma los logaritmos de cada factor.',
        { filas: [{ tex: '$\\log_4 (16 \\cdot 4)$', r: '3' }, { tex: '$\\log (10 \\cdot 1\\,000)$', r: '4' }], fichas: ['3', '4', '2', '6'], pista: 'Halla el logaritmo de cada número por separado y súmalos.' },
        '$2 + 1 = 3$ y $1 + 3 = 4$.')],
    ['El cociente se vuelve resta',
      xpMira('dibujo', 'Segunda ley. Ahora los números se **dividen**: mira qué les pasa a las fichas.', { dib: tachar, v: { b: 2, m: 0, o: 0, n: 0, k: 0, t: '', r: '' }, alto: 154 }, [
        ['Dividamos 32 entre 4. Las fichas de 32 van arriba y las de 4 abajo.', { m: 5, n: 2, t: '32 ÷ 4', r: '5 arriba y 2 abajo' }],
        ['32 son cinco fichas de 2 y 4 son dos fichas de 2.', { r: 'log₂ 32 = 5     log₂ 4 = 2' }],
        ['Un 2 de arriba dividido entre un 2 de abajo da 1: se van.', { k: 1, r: '2 ÷ 2 = 1' }],
        ['Se va otra pareja. Ya no queda ninguna ficha abajo.', { k: 2, r: 'se fueron 2 parejas' }],
        ['Arriba sobreviven 3 fichas: el logaritmo del cociente vale 3.', { r: 'log₂ (32 ÷ 4) = 3' }],
        ['Salió de restar 5 menos 2. Dividir adentro es restar afuera.', { t: 'log (M ÷ N) = log M − log N', r: '5 − 2 = 3' }],
      ], 'El logaritmo de un cociente es la resta de los logaritmos: el de arriba menos el de abajo.'),
      xpHaz('casillas', 'Resta: el logaritmo de arriba menos el de abajo.',
        { filas: [{ tex: '$\\log_5 (625 \\div 5)$', r: '3' }, { tex: '$\\log_2 (256 \\div 8)$', r: '5' }], fichas: ['3', '5', '4', '8', '2'], pista: 'Cuenta las fichas de cada número y quita las de abajo.' },
        '$4 - 1 = 3$ y $8 - 3 = 5$.')],
    ['La potencia multiplica',
      xpMira('dibujo', 'Tercera ley. ¿Y si el número de adentro está elevado a una **potencia**?', { dib: copias, v: { b: 3, g: 1, n: 2, t: '', r: '' }, alto: 156 }, [
        ['Mira el 9. Son dos fichas de 3 en un grupo.', { g: 1, t: '9 = 3 · 3', r: 'log₃ 9 = 2' }],
        ['9 al cubo son tres copias del 9 multiplicadas entre sí.', { t: '9³ = 9 · 9 · 9', r: 'vamos a copiar el grupo' }],
        ['Con la segunda copia ya hay cuatro fichas.', { g: 2, r: '9 · 9 tiene 4 fichas' }],
        ['Con la tercera copia hay seis fichas en total.', { g: 3, r: '9 · 9 · 9 tiene 6 fichas' }],
        ['Son 3 grupos de 2: el exponente multiplica al logaritmo.', { r: 'log₃ (9³) = 3 · 2 = 6' }],
        ['El exponente de adentro baja y queda multiplicando afuera.', { t: 'log (Mᵖ) = p · log M', r: 'p es el exponente' }],
      ], 'El logaritmo de una potencia es el exponente multiplicado por el logaritmo de la base de esa potencia.'),
      xpHaz('casillas', 'Baja el exponente y multiplica.',
        { filas: [{ tex: '$\\log_2 (4^5)$', r: '10' }, { tex: '$\\log (100^3)$', r: '6' }], fichas: ['10', '6', '7', '5', '8'], pista: 'Primero el logaritmo del número que se repite; luego multiplica por las copias.' },
        '$5 \\cdot 2 = 10$ y $3 \\cdot 2 = 6$.')],
    ['Al revés: juntar en uno',
      xpMira('dibujo', 'Las leyes también se usan **al revés**: dos logaritmos se pueden volver uno solo.', { dib: unir, v: { a: '', c: '', o: '+', u: '', j: 0, t: '', r: '' }, alto: 184 }, [
        ['Miremos log 2 más log 50. Ninguno da un número entero.', { a: 'log 2', c: 'log 50', t: 'base 10 los dos' }],
        ['Como se están sumando, juntamos los números multiplicándolos.', { j: 1, u: 'log (2 · 50)', r: 'suma afuera, producto adentro' }],
        ['2 por 50 es 100, y ese sí es fácil: vale 2.', { u: 'log 100', r: 'log 2 + log 50 = 2' }],
        ['Con una resta se divide. Mira este otro caso en base 2.', { j: 0, a: 'log₂ 48', c: 'log₂ 6', o: '−', u: '', t: 'base 2 los dos', r: '' }],
        ['48 dividido entre 6 es 8. Queda un solo logaritmo.', { j: 1, u: 'log₂ 8', r: 'resta afuera, cociente adentro' }],
        ['Y log en base 2 de 8 vale 3. Salió sin calculadora.', { r: 'log₂ 48 − log₂ 6 = 3' }],
        ['Importante: solo se pueden juntar si los dos tienen la misma base.', { t: 'misma base, siempre' }],
      ], 'Suma de logaritmos: se multiplican los números. Resta: se dividen. Siempre con la misma base.'),
      xpHaz('casillas', 'Junta en un solo logaritmo y calcula.',
        { filas: [{ tex: '$\\log 20 + \\log 50$', r: '3' }, { tex: '$\\log_2 48 - \\log_2 3$', r: '4' }], fichas: ['3', '4', '70', '45', '2'], pista: 'La suma multiplica los números; la resta los divide.' },
        '$\\log 1\\,000 = 3$ y $\\log_2 16 = 4$.')],
    ['Un dato, muchos logaritmos',
      xpMira('dibujo', 'En base 10 casi ningún logaritmo sale entero. Pero con **un solo dato** y las leyes se calculan muchos.', { dib: regla, v: { c: 0, s: 0, q: '', r: '' }, alto: 160 }, [
        ['El dato: el logaritmo de 2 en base 10 vale casi 0.3.', { c: 0, s: 1, q: 'dato', r: 'log 2 ≈ 0.3' }],
        ['El de 10 vale exactamente 1: es un salto entero.', { c: 1, q: 'el otro conocido', r: 'log 10 = 1' }],
        ['Como 20 es 10 por 2, saltamos 1 y luego 0.3.', { c: 2, s: 2, q: 'log 20', r: 'log 20 ≈ 1 + 0.3 = 1.3' }],
        ['4 es 2 por 2: son dos saltos de 0.3.', { c: 3, q: 'log 4', r: 'log 4 ≈ 0.3 + 0.3 = 0.6' }],
        ['5 es 10 dividido entre 2: avanzamos 1 y devolvemos 0.3.', { c: 4, q: 'log 5', r: 'log 5 ≈ 1 − 0.3 = 0.7' }],
        ['La receta: escribe el número usando dieces y doses.', { r: 'producto: avanza · cociente: devuelve' }],
      ], 'Se escribe el número como productos y cocientes de números conocidos y se suman o restan sus logaritmos.'),
      xpHaz('dibujo', 'Mueve la marca a donde queda **log 50**. Piensa que 50 es 100 dividido entre 2.',
        { alto: 184, v: { d: 0 }, manijas: [{ k: 'd', min: 0, max: 30, et: 'décimas' }], metas: { d: 17 },
          dib: (v, K) => { const X = d => 24 + d * 292 / 30; let h = K.t(170, 22, 'log 100 = 2     log 2 ≈ 0.3', 'tg') + K.l(18, 80, 322, 80, 'gr'); for (let d = 0; d <= 30; d++) h += K.l(X(d), d % 10 ? 76 : 70, X(d), d % 10 ? 84 : 90, d % 10 ? 'lr' : 'lm'); for (const d of [0, 10, 20, 30]) h += K.t(X(d), 108, d / 10, 's'); return h + K.c(X(v.d), 80, 7, 'fA') + K.t(X(v.d), 56, (Math.round(v.d) / 10).toFixed(1), 'ta'); },
          pista: 'Parte del logaritmo de 100 y devuelve el salto del 2.' },
        '$\\log 50 \\approx 2 - 0.3 = 1.7$.')],
    ['Varias leyes en una cuenta',
      xpMira('dibujo', 'Una sola cuenta puede mezclar las leyes. Se aplican **una por una**, leyendo las operaciones.', { dib: tachar, v: { b: 2, m: 0, o: 0, n: 0, k: 0, t: '', r: '' }, alto: 154 }, [
        ['Vamos a calcular el logaritmo de 16 por 8 dividido entre 4.', { t: 'log₂ (16 · 8 ÷ 4)' }],
        ['El 16 aporta cuatro fichas de 2.', { m: 4, r: '4' }],
        ['El 8 está multiplicando: agrega tres fichas más.', { o: 3, r: '4 + 3' }],
        ['El 4 está dividiendo: trae dos fichas abajo.', { n: 2, r: '4 + 3 y 2 abajo' }],
        ['Cada ficha de abajo se lleva una de arriba.', { k: 2, r: '4 + 3 − 2' }],
        ['Quedan cinco fichas: toda la expresión vale 5.', { r: '4 + 3 − 2 = 5' }],
        ['Si hay una potencia, su exponente baja a multiplicar antes de sumar o restar.', { m: 0, o: 0, n: 0, k: 0, t: 'log (11³ ÷ 13)', r: '3 · log 11 − log 13' }],
      ], 'Potencia: multiplica. Multiplicación: suma. División: resta.'),
      xpHaz('fichas', 'Separa $\\log (2^5 \\cdot 7)$: pon el número que baja y el signo.',
        { slots: [{ x: 110, y: 62, w: 52, et: 'número' }, { x: 230, y: 62, w: 52, et: 'signo' }], fichas: ['5', '+', '−', '2'], meta: ['5', '+'], alto: 110, pista: 'El exponente baja y el 7 está multiplicando.',
          fondo: K => K.t(170, 24, '▢ · log 2   ▢   log 7', 'ta') },
        '$\\log(2^5 \\cdot 7) = 5 \\log 2 + \\log 7$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estas son las **confusiones** más frecuentes. Arriba va la cuenta mala y abajo la correcta.', { dib: errores, v: { m: '', b: '', k: 0, f: 2, t: '' }, alto: 186 }, [
        ['Primer error: partir una suma. No hay ninguna ley para sumas adentro.', { m: 'log₂ (4 + 4) = log₂ 4 + log₂ 4', b: 'log₂ (4 + 4) = log₂ 8 = 3', t: 'la cuenta mala daría 4' }],
        ['Segundo: multiplicar los logaritmos. Producto adentro es suma afuera.', { m: 'log (M · N) = log M · log N', b: 'log (M · N) = log M + log N', t: 'las fichas se juntan: se suman' }],
        ['Tercero: dividir los logaritmos. Cociente adentro es resta afuera.', { m: 'log (M ÷ N) = log M ÷ log N', b: 'log (M ÷ N) = log M − log N', t: 'las fichas se tachan: se restan' }],
        ['Cuarto: el exponente solo baja si está sobre el número de adentro.', { m: '(log₂ 8)² = 2 · log₂ 8', b: 'log₂ (8²) = 2 · log₂ 8', t: '3² es 9, pero 2 · 3 es 6' }],
        ['Quinto: juntar bases distintas. Cada logaritmo se calcula por aparte.', { m: 'log₂ 4 + log₃ 9 = log₅ 13', b: 'log₂ 4 + log₃ 9 = 2 + 2', t: 'las leyes piden la misma base' }],
      ], 'Las leyes sirven para productos, cocientes y potencias dentro del logaritmo, no para sumas.'),
      xpHaz('casillas', 'Parecen iguales, pero no lo son. Calcula cada uno.',
        { filas: [{ tex: '$\\log_2 (16 + 16)$', r: '5' }, { tex: '$\\log_2 16 + \\log_2 16$', r: '8' }], fichas: ['5', '8', '4', '16', '32'], pista: 'En el primero se suma adentro antes de buscar el exponente.' },
        'Adentro se suma: $\\log_2 32 = 5$. Afuera se suman logaritmos: $4 + 4 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una canción tenía **1 000** reproducciones y se multiplicaron por **100**. Halla el logaritmo del total.',
        { filas: [{ tex: '$\\log 1\\,000$', r: '3' }, { tex: '$\\log 100$', r: '2' }, { tex: '$\\log (1\\,000 \\cdot 100)$', r: '5' }], fichas: ['3', '2', '5', '6', '1'], pista: 'En base 10 cuenta los ceros; el producto suma los logaritmos.' },
        'El total son 100 000 y su logaritmo es $3 + 2 = 5$.')],
  ], 'Las leyes salen de contar fichas: el producto suma, el cociente resta y la potencia multiplica.');

  // ------------------------------------------------------------------------------------------------ escenas de la lección 3
  // Un patio cuadrado de v.s baldosas de lado.
  const patio = (v, K) => {
    const s = F(v.s), w = 22;
    let h = K.t(170, 20, v.a || '', 'ta');
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) h += K.r(170 - s * w / 2 + j * w + 1, 32 + i * w + 1, w - 2, w - 2, i % 2 ? 'fa' : 'fg', 3);
    return h + K.t(170, 172, v.r || '', '');
  };
  // La familia de tres: base, exponente y potencia; v.q marca la que se busca.
  const familia = (v, K) => {
    const q = R(v.q), nodo = (x, y, val, et, k) => K.c(x, y, 28, q === k ? 'fA' : 'fc') + K.t(x, y + 6, q === k && !v.v ? '?' : val, 'b') + K.t(x, y + 44, et, q === k ? 's ta' : 's tm');
    return K.t(170, 20, v.t || '', 'b ta') + K.l(100, 70, 240, 70, 'lm') + K.l(80, 70, 170, 132, 'lm') + K.l(260, 70, 170, 132, 'lm')
      + nodo(80, 62, v.b, 'base', 2) + nodo(260, 62, v.e, 'exponente', 3) + nodo(170, 132, v.p, 'potencia', 1) + K.t(300, 150, v.r || '', 'tg', 'end');
  };
  // Dos máquinas seguidas; v.x de 0 a 4 mueve la ficha.
  const maquinas = (v, K) => {
    const X = x => 28 + x * 71, x = v.x;
    let h = K.t(170, 22, v.t || '', 'b ta') + K.l(28, 84, 312, 84, 'lm');
    h += K.r(66, 64, 66, 40, 'fa', 10) + K.t(99, 90, v.f || '') + K.r(208, 64, 66, 40, 'fg', 10) + K.t(241, 90, v.g || '');
    h += K.c(X(0), 84, 20, 'fc') + K.t(X(0), 90, v.a || '', 'b') + K.c(170, 84, 22, x >= 2 ? 'fa' : 'fc') + K.t(170, 90, x >= 1.9 ? v.m || '' : '?', 'b')
      + K.c(312, 84, 20, x >= 4 ? 'fA' : 'fc') + K.t(312, 90, x >= 3.9 ? v.z || '' : '?', 'b');
    return h + K.c(X(x), 124, 6, 'fA') + K.t(170, 154, 'primera máquina        segunda máquina', 's tm');
  };
  // Las fichas del número repartidas por la raíz: v.s separa en v.g grupos.
  const reparte = (v, K) => {
    const n = 6, g = Math.max(1, R(v.g)), w = 26, c = n / g, s = clip(v.s) * 20;
    let h = K.t(170, 28, v.t || '', 'b ta');
    if (Number.isInteger(c)) for (let j = 0; j < g; j++) h += fila(K, 170 + (j - (g - 1) / 2) * (c * w + s), 60, c, w, '2', j && v.s > 0.5 ? 'fc' : 'fA');
    return h + K.t(170, 110, v.s > 0.5 ? `${g} partes iguales: nos quedamos con una` : 'las 6 fichas juntas', 's tm') + K.t(170, 142, v.r || '', 'tg');
  };
  // 5 + √16 · log₂ 8, capa por capa.
  const orden = (v, K) => {
    const k = R(v.k), X = [60, 170, 280];
    let h = ['5', '√16', 'log₂ 8'].map((t, i) => K.r(X[i] - 42, 14, 84, 34, 'fc', 8) + K.t(X[i], 37, t, 'b')).join('') + K.t(115, 37, '+', 'b') + K.t(225, 37, '·', 'b');
    if (k >= 1) h += ['5', '4', '3'].map((t, i) => K.l(X[i], 48, X[i], 62, 'lm') + K.c(X[i], 78, 16, 'fa') + K.t(X[i], 84, t, 'b')).join('');
    if (k >= 2) h += K.l(170, 94, 216, 110, 'lm') + K.l(280, 94, 234, 110, 'lm') + K.r(196, 108, 58, 30, 'fg', 8) + K.t(225, 129, '12', 'b');
    if (k >= 3) h += K.l(60, 94, 122, 150, 'lm') + K.l(225, 138, 164, 150, 'lm') + K.r(110, 148, 66, 30, 'fA', 8) + K.t(143, 169, '17', 'b');
    return h + K.t(170, 196, v.t || '', 's tg');
  };
  // Una caja dentro de otra: cuando un texto trae «→», esa caja ya está resuelta.
  const cajas = (v, K) => {
    const hecho = t => String(t || '').includes('→');
    return K.t(170, 20, v.t || '', 'b ta') + K.r(40, 32, 260, 112, hecho(v.o) ? 'fA' : 'fc', 14) + K.t(170, 56, v.o || '', 'b')
      + K.r(90, 72, 160, 54, hecho(v.i) ? 'fa' : 'fc', 10) + K.t(170, 105, v.i || '', 'b') + K.t(170, 170, v.m || '', 'tg');
  };
  // Una cuenta (o una búsqueda) línea por línea.
  const CUENTAS = [['2³ · log 100 − ∛27', '8 · 2 − 3', '16 − 3', '13'], ['√▢ − 2 = 3', '√▢ = 3 + 2 = 5', '▢ = 5² = 25', '√25 − 2 = 3']];
  const pasos = (v, K) => {
    const n = F(v.k), l = CUENTAS[n > 4 ? 1 : 0], k = n > 4 ? n - 4 : n;
    return l.map((t, i) => {
      const y = 14 + i * 42;
      return i < k ? K.r(50, y, 240, 34, i === k - 1 ? 'fa' : 'fc', 8) + K.t(170, y + 23, t, 'b') + K.t(32, y + 22, i + 1, 's tm') : K.r(50, y, 240, 34, 'fn d', 8);
    }).join('') + K.t(170, 192, v.t || '', 's tg');
  };

  xpLec('ari-logaritmos-3', [
    ['Desde cero: una familia de tres',
      xpMira('dibujo', 'Potencia, raíz y logaritmo son **parientes**. Para verlo, empecemos con las baldosas de un patio cuadrado.', { dib: patio, v: { s: 0, a: '', r: '' }, alto: 184 }, [
        ['Un patio cuadrado con 3 baldosas de lado tiene 3 filas de 3.', { s: 3, a: 'lado: 3' }],
        ['En total son 9 baldosas, porque 3 por 3 es 9.', { r: '3 · 3 = 9' }],
        ['En esa cuenta se esconden tres números: el 3, el 2 y el 9.', { r: 'el 2: el 3 aparece dos veces' }],
        ['El 3 es la base, el número que se repite.', { a: 'base: 3' }],
        ['El 2 es el exponente: las veces que se repite. Se escribe pequeño arriba.', { a: 'exponente: 2', r: '3² = 9' }],
        ['El 9 es el resultado, y se llama potencia.', { a: 'potencia: 9' }],
        ['Si el patio crece a 5 de lado, son 5 por 5, o sea 25.', { s: 5, a: 'lado: 5', r: '5² = 25' }],
      ], 'En $3^2 = 9$ hay base, exponente y potencia: tres números de una misma familia.'),
      xpHaz('casillas', 'Mira bien quién es quién y completa.',
        { filas: [{ tex: '$4^2$', r: '16' }, { tex: '$\\text{exponente de } 6^3$', r: '3' }], fichas: ['16', '3', '8', '6', '18'], pista: 'El exponente es el número pequeño de arriba y dice cuántas veces se multiplica.' },
        '$4 \\cdot 4 = 16$, y en $6^3$ el 6 se repite 3 veces.')],
    ['Tres preguntas distintas',
      xpMira('dibujo', 'Con la misma familia se pueden hacer **tres preguntas**, según cuál de los tres números falte.', { dib: familia, v: { q: 0, v: 0, b: '2', e: '4', p: '16', t: '', r: '' }, alto: 190 }, [
        ['Tomemos la familia del 2, el 4 y el 16.', { t: '2⁴ = 16' }],
        ['Potencia: conozco la base y el exponente, y busco el resultado.', { q: 1, t: '2⁴ = ?', r: 'sale 16' }],
        ['Raíz: conozco el exponente y el resultado, y busco la base.', { q: 2, t: '∜16 = ?', r: 'es 2' }],
        ['El 4 pequeño de la raíz pregunta: ¿qué número, cuatro veces, da 16?', { v: 1, t: '2 · 2 · 2 · 2 = 16', r: '∜16 = 2' }],
        ['Logaritmo: conozco la base y el resultado, y busco el exponente.', { q: 3, v: 0, t: 'log₂ 16 = ?', r: 'es 4' }],
        ['Si la raíz no lleva número pequeño es cuadrada: se repite dos veces.', { q: 2, v: 1, b: '7', e: '2', p: '49', t: '√49 = 7', r: '7 · 7 = 49' }],
      ], 'La potencia busca el resultado, la raíz la base y el logaritmo el exponente.'),
      xpHaz('casillas', 'Fíjate en qué se busca en cada una.',
        { filas: [{ tex: '$\\sqrt[3]{27}$', r: '3' }, { tex: '$\\log_7 49$', r: '2' }, { tex: '$7^2$', r: '49' }], fichas: ['3', '2', '49', '9', '14'], pista: 'La raíz busca el número que se repite; el logaritmo, cuántas veces.' },
        '$3 \\cdot 3 \\cdot 3 = 27$ y $7 \\cdot 7 = 49$.')],
    ['Operaciones que se deshacen',
      xpMira('dibujo', 'Dos operaciones son **inversas** cuando una deshace lo que hizo la otra, como amarrar y desamarrar.', { dib: maquinas, v: { x: 0, a: '5', f: 'n²', m: '25', g: '√', z: '5', t: '' }, alto: 168 }, [
        ['Dos máquinas seguidas: la segunda deshace lo que hizo la primera.', { x: 0, t: 'elevar y sacar raíz' }],
        ['Entra un 5 y la primera lo eleva al cuadrado: sale 25.', { x: 2 }],
        ['La raíz cuadrada busca qué número al cuadrado da 25: vuelve el 5.', { x: 4, t: '√(5²) = 5' }],
        ['Con el logaritmo pasa igual: 6 elevado a 2 y después log en base 6.', { x: 0, a: '2', f: '6ⁿ', m: '36', g: 'log₆', z: '2', t: 'elevar y sacar logaritmo' }],
        ['Entra 2, sale 36, y el logaritmo devuelve el 2.', { x: 4, t: 'log₆ (6²) = 2' }],
        ['Por eso log₇ de 7³ es 3, sin calcular la potencia.', { t: 'log₇ (7³) = 3' }],
        ['Al revés también funciona: 10 elevado a log 100 vuelve a ser 100.', { x: 0, a: '100', f: 'log', m: '2', g: '10ⁿ', z: '100', t: 'primero log y luego potencia' }],
      ], 'La raíz deshace la potencia, y el logaritmo deshace «elevar la base».'),
      xpHaz('casillas', 'Cada ida y vuelta te deja donde empezaste.',
        { filas: [{ tex: '$\\log_9 (9^5)$', r: '5' }, { tex: '$\\sqrt[3]{11^3}$', r: '11' }], fichas: ['5', '11', '9', '3', '45'], pista: 'Mira qué operación deshace a cuál y qué número entró primero.' },
        'No hace falta calcular la potencia: vuelven el 5 y el 11.')],
    ['El logaritmo de una raíz',
      xpMira('dibujo', 'Antes viste que una potencia multiplica el logaritmo. Una **raíz** hace lo contrario: lo reparte.', { dib: reparte, v: { g: 2, s: 0, t: '', r: '' }, alto: 156 }, [
        ['Queremos el logaritmo en base 2 de la raíz cuadrada de 64.', { t: 'log₂ √64' }],
        ['El 64 está formado por seis fichas de 2.', { r: '64 = 2 · 2 · 2 · 2 · 2 · 2' }],
        ['La raíz cuadrada reparte esas fichas en dos partes iguales.', { s: 1, r: 'dos partes de 3 fichas' }],
        ['Una sola parte vale 8, y tiene tres fichas.', { r: '√64 = 8 = 2 · 2 · 2' }],
        ['Entonces el logaritmo es 6 repartido entre 2, que da 3.', { r: 'log₂ √64 = 6 ÷ 2 = 3' }],
        ['Con raíz cúbica se reparte en tres partes: seis entre tres, 2.', { g: 3, t: 'log₂ ∛64', r: '6 ÷ 3 = 2' }],
        ['En general, el índice de la raíz divide al logaritmo.', { r: 'logaritmo de la raíz = logaritmo ÷ índice' }],
      ], 'El logaritmo de una raíz es el logaritmo del número dividido entre el índice de la raíz.'),
      xpHaz('casillas', 'Primero cuenta las fichas y luego repártelas.',
        { filas: [{ tex: '$\\log_3 \\sqrt{81}$', r: '2' }, { tex: '$\\log_5 \\sqrt[3]{25 \\cdot 5}$', r: '1' }], fichas: ['2', '1', '4', '3', '9'], pista: 'Halla el logaritmo de lo de adentro y divídelo entre el índice.' },
        '$4 \\div 2 = 2$, y $(2 + 1) \\div 3 = 1$.')],
    ['Qué se hace primero',
      xpMira('dibujo', 'Cuando una cuenta mezcla todo, hay un **orden** que todos respetan para llegar al mismo resultado.', { dib: orden, v: { k: 0, t: '' }, alto: 204 }, [
        ['Esta cuenta mezcla una suma, una raíz, un producto y un logaritmo.', { k: 0, t: '5 + √16 · log₂ 8' }],
        ['Primero van las operaciones de un solo número: raíces, potencias y logaritmos.', { k: 1, t: 'primero: raíz y logaritmo' }],
        ['La raíz de 16 es 4 y el logaritmo en base 2 de 8 es 3.', { t: '√16 = 4   y   log₂ 8 = 3' }],
        ['Después van las multiplicaciones y divisiones: 4 por 3 es 12.', { k: 2, t: 'segundo: 4 · 3 = 12' }],
        ['Al final las sumas y restas: 5 más 12 es 17.', { k: 3, t: 'al final: 5 + 12 = 17' }],
        ['Si sumaras primero te daría 27, y esa respuesta está mal.', { t: '(5 + 4) · 3 = 27 no respeta el orden' }],
      ], 'Orden: primero raíces, potencias y logaritmos; luego multiplicar y dividir; al final sumar y restar.'),
      xpHaz('casillas', 'Calcula cada una respetando el orden.',
        { filas: [{ tex: '$2 + \\sqrt{9} \\cdot 4$', r: '14' }, { tex: '$3^2 - \\log 100$', r: '7' }], fichas: ['14', '7', '20', '9', '11'], pista: 'Cambia primero cada raíz, potencia o logaritmo por su número.' },
        '$2 + 3 \\cdot 4 = 14$ y $9 - 2 = 7$.')],
    ['Lo de adentro, primero',
      xpMira('dibujo', 'Los **paréntesis** y el techo de una raíz juntan cosas. Todo lo que cubren se resuelve antes.', { dib: cajas, v: { t: '', o: '', i: '', m: '' }, alto: 184 }, [
        ['En la raíz de 9 más 16, el techo cubre toda la suma.', { t: '√(9 + 16)', o: '√ ( … )', i: '9 + 16' }],
        ['Primero lo de adentro: 9 más 16 son 25.', { i: '9 + 16  →  25' }],
        ['Ahora sí la raíz: la de 25 es 5.', { o: '√ ( … )  →  5' }],
        ['Repartir la raíz daría 3 más 4, o sea 7. Es un error.', { m: '√9 + √16 = 7 está mal' }],
        ['Con el logaritmo es igual: dentro del paréntesis primero se suma.', { t: 'log₂ (3 + 5)', o: 'log₂ ( … )', i: '3 + 5', m: '' }],
        ['3 más 5 son 8, y el logaritmo en base 2 de 8 vale 3.', { i: '3 + 5  →  8', o: 'log₂ ( … )  →  3', m: 'log₂ (3 + 5) = log₂ 8 = 3' }],
      ], 'Paréntesis y raíces agrupan: se resuelven de adentro hacia afuera.'),
      xpHaz('casillas', 'Empieza por lo de adentro.',
        { filas: [{ tex: '$\\sqrt{50 - 1}$', r: '7' }, { tex: '$\\log_2 (20 - 4)$', r: '4' }], fichas: ['7', '4', '16', '49', '10'], pista: 'Haz la resta antes de sacar la raíz o el logaritmo.' },
        '$\\sqrt{49} = 7$ y $\\log_2 16 = 4$.')],
    ['Una cuenta completa, paso a paso',
      xpMira('dibujo', 'Juntemos todo en una cuenta **larga**. El secreto es escribir una línea nueva en cada paso.', { dib: pasos, v: { k: 0, t: '' }, alto: 200 }, [
        ['Esta es la cuenta completa. No la hagas de un solo golpe.', { k: 1 }],
        ['Cambia cada pieza por su número: 8, después 2 y después 3.', { k: 2, t: '2³ = 8     log 100 = 2     ∛27 = 3' }],
        ['Ahora la multiplicación: 8 por 2 son 16.', { k: 3, t: 'el producto antes de la resta' }],
        ['Y la resta al final: 16 menos 3 son 13.', { k: 4, t: 'listo' }],
        ['A veces falta un número. Aquí hay un hueco dentro de la raíz.', { k: 5, t: 'se busca el número del hueco' }],
        ['Si la raíz menos 2 da 3, la raíz debe valer 5: se deshace la resta.', { k: 6, t: 'deshacer restar es sumar' }],
        ['Y si la raíz vale 5, el hueco es 25. Comprueba al final.', { k: 8, t: 'deshacer la raíz es elevar al cuadrado' }],
      ], 'Una línea por paso. Para hallar un hueco se deshacen las operaciones desde la última.'),
      xpHaz('casillas', 'Busca el número del hueco en $\\sqrt[3]{\\square} + 1 = 5$.',
        { filas: [{ tex: '$\\text{la raíz vale}$', r: '4' }, { tex: '$\\text{el hueco vale}$', r: '64' }], fichas: ['4', '64', '12', '16', '5'], pista: 'Primero quita el 1; después deshaz la raíz cúbica.' },
        '$5 - 1 = 4$ y $4^3 = 64$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Un repaso de los **tropiezos** que más cuestan puntos. Arriba la cuenta mala y abajo la buena.', { dib: errores, v: { m: '', b: '', k: 0, f: 2, t: '' }, alto: 186 }, [
        ['Primer error: multiplicar base por exponente. El exponente dice cuántas veces.', { m: '2³ = 6', b: '2³ = 8', k: 3, f: 2, t: 'tres factores de 2' }],
        ['Segundo: repartir una raíz sobre una suma. Primero se suma adentro.', { m: '√(9 + 16) = 3 + 4', b: '√(9 + 16) = √25 = 5', k: 0, t: 'la suma va primero' }],
        ['Tercero: partir el número a la mitad. La raíz busca un factor repetido.', { m: '√16 = 8', b: '√16 = 4', k: 2, f: 4, t: '4 · 4 = 16' }],
        ['Cuarto: dividir entre la base. El logaritmo cuenta factores.', { m: 'log 100 = 10', b: 'log 100 = 2', k: 2, f: 10, t: 'dos factores de 10' }],
        ['Quinto: sumar antes de multiplicar. El producto tiene turno primero.', { m: '5 + 4 · 3 = 27', b: '5 + 4 · 3 = 17', k: 0, t: '4 · 3 = 12 y 5 + 12 = 17' }],
      ], 'Revisa tres cosas: qué busca cada operación, lo de adentro y el orden.'),
      xpHaz('casillas', 'Calcula sin caer en las trampas.',
        { filas: [{ tex: '$4^3$', r: '64' }, { tex: '$\\sqrt{81}$', r: '9' }, { tex: '$2 + 3 \\cdot 5$', r: '17' }], fichas: ['64', '9', '17', '12', '40', '25'], pista: 'El exponente repite la base y el producto va antes que la suma.' },
        '$4 \\cdot 4 \\cdot 4 = 64$, $9 \\cdot 9 = 81$ y $2 + 15 = 17$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'La clave de una bodega es $\\sqrt{64} \\cdot \\log_3 9 + 5^2$. Calcula cada pieza y después la clave.',
        { filas: [{ tex: '$\\sqrt{64}$', r: '8' }, { tex: '$\\log_3 9$', r: '2' }, { tex: '$5^2$', r: '25' }, { tex: '$\\text{clave}$', r: '41' }], fichas: ['8', '2', '25', '41', '35', '27'], pista: 'Primero las tres piezas, luego el producto y al final la suma.' },
        '$8 \\cdot 2 + 25 = 16 + 25 = 41$.')],
  ], 'Potencia, raíz y logaritmo son la misma familia: se leen, se deshacen y se calculan en orden.');
}
;
//#archivo js/explora-ari-medidas.js
// Aritmética · mundo «Magnitudes y Medidas» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde cero y
// con los ejercicios intercalados (`practica`). Ejemplos propios, que no salen en los ejercicios ni en el gimnasio.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));

  // Dos columnas: lo que sale mal y cómo es. v { m1, b1, f1, … }
  const errores = (v, K) => {
    let h = K.t(89, 20, 'así no', 's tf') + K.t(251, 20, 'así sí', 's to');
    for (let i = 1; i <= 3; i++) {
      const y = 12 + i * 48;
      h += K.f(v[`f${i}`], K.r(12, y - 21, 154, 34, 'ff', 8) + K.t(89, y + 1, v[`m${i}`], 's') + K.r(174, y - 21, 154, 34, 'fo', 8) + K.t(251, y + 1, v[`b${i}`], 's'));
    }
    return h;
  };

  // ============================================================================================== 1 · longitud, masa y capacidad
  // Una mesa medida a cuartas: v.k cuartas puestas de las v.c que caben.
  const cuartas = (v, K) => {
    const c = Math.max(1, R(v.c)), w = 280 / c;
    let h = K.r(30, 100, 280, 12, 'fg', 3) + K.l(46, 112, 46, 142, 'gr') + K.l(294, 112, 294, 142, 'gr');
    for (let i = 0; i < c; i++) {
      const f = clip(v.k - i);
      h += K.f(f, K.arc(30 + (i + 0.5) * w, 98, w / 2, 0, 180, 'la gr') + K.t(30 + (i + 0.5) * w, 94, i + 1, 's'));
    }
    return h + K.t(170, 26, v.a, 'ta') + K.t(170, 168, v.b, 'b');
  };
  // Una regla de 12 cm y un objeto que va de v.a a v.b.
  const RX = cm => 26 + cm * 24;
  const regla = (v, K) => {
    let h = K.r(RX(v.a), 46, RX(v.b) - RX(v.a), 18, 'fa', 5) + K.l(RX(v.a), 64, RX(v.a), 92, 'lm d') + K.l(RX(v.b), 64, RX(v.b), 92, 'lm d');
    h += K.r(16, 92, 308, 40, 'fc', 4);
    for (let i = 0; i <= 24; i++) h += K.l(RX(i / 2), 92, RX(i / 2), i % 2 ? 100 : 108, i % 2 ? 'ls' : 'lm');
    for (let i = 0; i <= 12; i++) h += K.t(RX(i), 125, i, 's');
    return h + K.f(v.m, K.l(RX(v.a), 78, RX(v.b), 78, 'lo gr')) + K.t(170, 24, v.t, 'ta') + K.t(170, 164, v.r, 'b');
  };
  // Las tres cosas que se miden. v { a, b, c: cuánto se ve cada una, t }
  const tres = (v, K) => {
    const col = (x, f, tono, nombre, unidad, ej, icono) => K.f(f, K.r(x - 52, 40, 104, 118, tono, 10) + icono + K.t(x, 104, nombre, '') + K.t(x, 126, unidad, 'ta') + K.t(x, 147, ej, 's tm'));
    let h = col(60, v.a, 'fc', 'longitud', 'metro (m)', 'cuán largo', K.r(30, 62, 60, 16, 'fa', 3) + [40, 50, 60, 70, 80].map(x => K.l(x, 62, x, 70, 'lm')).join(''));
    h += col(170, v.b, 'fc', 'masa', 'gramo (g)', 'cuánta materia', K.p([[150, 84], [190, 84], [182, 58], [158, 58]], 'fg') + K.c(170, 54, 6, 'fn'));
    h += col(280, v.c, 'fc', 'capacidad', 'litro (L)', 'cuánto cabe', K.r(266, 58, 28, 30, 'fa', 6) + K.r(274, 48, 12, 10, 'fa', 2));
    return h + K.t(170, 22, v.t, 'ta') + K.t(170, 182, v.r, 'b');
  };
  // La escalera de unidades. v.n peldaños a la vista, v.k el iluminado, v.p dónde va la ficha (−1: no se ve).
  const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i < 7; i++) {
      const x = 6 + i * 47, y = 44 + i * 15;
      h += K.f(clip(v.n - i), K.r(x, y, 46, 28, i === R(v.k) ? 'fo' : 'fa', 5) + K.t(x + 23, y + 19, UN[i], 's'));
    }
    if (v.p >= -0.5) h += K.c(29 + v.p * 47, 34 + v.p * 15, 7, 'fF');
    return h + K.t(334, 20, v.t, 's ta', 'end') + K.t(170, 184, v.r, 'b');
  };
  // Un total partido en porciones iguales.
  const porciones = (v, K) => {
    const n = Math.max(1, R(v.n));
    let h = K.r(20, 60, 300, 42, 'fa', 6);
    for (let i = 1; i < n; i++) h += K.l(20 + i * 300 / n, 60, 20 + i * 300 / n, 102, 'gr');
    if (n <= 7 && v.c) for (let i = 0; i < n; i++) h += K.t(20 + (i + 0.5) * 300 / n, 86, v.c, 's');
    return h + K.cota(20, 118, 320, 118, v.m) + K.t(170, 32, v.t, 'ta') + K.t(170, 168, v.r, 'b');
  };
  // Dos tiras: 1.5 m y 40 cm; al juntarlas (v.j) se ve el total en centímetros.
  const juntar = (v, K) => {
    const j = v.j, bx = 20 + 225 * j, by = 74 + (38 - 74) * j;
    let h = K.r(20, 38, 225, 22, 'fa', 4) + K.t(132, 54, v.a, 's');
    h += K.r(bx, by, 60, 22, 'fg', 4) + K.t(bx + 30, by + 16, v.b, 's');
    h += K.f(v.c, K.cota(20, 116, 245, 116, '150 cm') + K.cota(245, 116, 305, 116, '40 cm'));
    return h + K.t(170, 22, v.t, 's ta') + K.t(170, 168, v.r, 'b');
  };
  // Práctica: una cinta métrica que se estira.
  const cinta = (v, K) => {
    const w = v.cm * 1.4;
    return K.t(170, 24, '1.3 m = ¿cuántos cm?', 'b ta') + K.r(30, 54, 280, 20, 'fn d', 3) + K.r(30, 54, w, 20, 'fg', 3) + K.l(170, 48, 170, 80, 'lm')
      + K.t(30, 96, '0', 's tm') + K.t(170, 96, '100 cm = 1 m', 's tm') + K.t(310, 96, '200', 's tm') + K.t(170, 120, `${R(v.cm)} cm`, 'b');
  };

  xpLec('ari-medidas-1', [
    ['Desde cero: medir es comparar',
      xpMira('dibujo', 'Empecemos desde cero. **Medir** es comparar algo con una pieza que ya conocemos y contar cuántas veces cabe.', { dib: cuartas, v: { c: 7, k: 0, a: '', b: '' }, alto: 180 }, [
        ['Quieres saber qué tan larga es una mesa y no tienes regla. Usas la mano abierta.', { a: 'la mesa y tu mano' }],
        ['Pones una cuarta, otra y otra, sin dejar huecos ni montarlas.', { k: 3, b: '1, 2, 3…' }],
        ['Al llegar a la punta contaste siete: la mesa mide 7 cuartas.', { k: 7, b: '7 cuartas' }],
        ['Un niño tiene la mano más pequeña: en la misma mesa le caben diez cuartas.', { c: 10, k: 10, a: 'con una mano más pequeña', b: '10 cuartas' }],
        ['La mesa no cambió, cambió la pieza. Esa pieza se llama unidad.', { a: 'la pieza que se repite: unidad', b: 'número + unidad' }],
        ['Para entendernos todos usamos unidades iguales en todas partes, como el metro.', { c: 7, k: 7, a: 'todos con la misma unidad', b: 'metro, gramo, litro' }],
      ], 'Una medida es un número acompañado de su unidad. El número solo no dice nada.'),
      xpHaz('casillas', 'Cada cuarta de Julián mide 20 cm. ¿Cuántos centímetros tiene cada mueble?',
        { filas: [{ tex: '$\\text{repisa: 8 cuartas}$', r: '160 cm' }, { tex: '$\\text{cama: 10 cuartas}$', r: '200 cm' }], fichas: ['28 cm', '160 cm', '30 cm', '200 cm'], pista: 'La cuarta se repite: multiplica su largo por el número de veces.' },
        '8 veces 20 cm son 160 cm; 10 veces son 200 cm.')],
    ['La regla y el metro',
      xpMira('dibujo', 'El **metro** (m) es la unidad de **longitud**. En una regla lo ves partido en **centímetros** (cm).', { dib: regla, v: { a: 0, b: 7, m: 0, t: '', r: '' }, alto: 180 }, [
        ['Un metro es más o menos la distancia del piso a la cintura de un adulto.', { t: 'un metro: 100 centímetros' }],
        ['Partido en 100 pedazos iguales, cada pedazo es un centímetro.', { r: '1 m = 100 cm' }],
        ['Para medir, pon el inicio del objeto en el cero y mira dónde termina.', { a: 0, b: 7, m: 1, t: 'empieza en 0, termina en 7', r: '7 cm' }],
        ['Si no empieza en el cero, la marca del final no es el largo.', { a: 3, b: 11, t: 'empieza en 3, termina en 11', r: '¿11 cm?' }],
        ['El largo es lo que hay entre las dos marcas: 11 menos 3.', { r: '11 − 3 = 8 cm' }],
        ['Cada centímetro tiene 10 rayitas más pequeñas: son milímetros (mm).', { a: 3, b: 11.5, t: 'media marca más: 5 mm', r: '1 cm = 10 mm' }],
      ], 'Largo = marca del final menos marca del inicio. 1 m = 100 cm y 1 cm = 10 mm.'),
      xpHaz('casillas', 'Un lápiz va de la marca 2 a la marca 14 de la regla. Un clavo mide 40 mm. ¿Cuántos centímetros mide cada uno?',
        { filas: [{ tex: '$\\text{lápiz}$', r: '12 cm' }, { tex: '$\\text{clavo}$', r: '4 cm' }], fichas: ['14 cm', '4 cm', '40 cm', '12 cm'], pista: 'Resta las marcas del lápiz. En el clavo, cada 10 mm hacen 1 cm.' },
        '$14 - 2 = 12$ cm y $40 \\div 10 = 4$ cm.')],
    ['Gramos y litros',
      xpMira('dibujo', 'No todo se mide en metros. Hay tres preguntas distintas y cada una tiene su **unidad**.', { dib: tres, v: { a: 0, b: 0, c: 0, t: '', r: '' }, alto: 192 }, [
        ['Cuán largo, alto o lejos: es la longitud y se mide en metros.', { a: 1, t: 'longitud' }],
        ['Cuánta materia tiene algo: es la masa y se mide en gramos. En la calle decimos peso.', { b: 1, t: 'masa' }],
        ['Un clip grande tiene cerca de 1 gramo. Mil gramos son 1 kilogramo (kg).', { r: '1 kg = 1 000 g' }],
        ['Cuánto líquido cabe en un recipiente: es la capacidad y se mide en litros.', { c: 1, t: 'capacidad', r: 'una botella grande: 1 L' }],
        ['Una cucharadita guarda unos 5 mililitros (mL). Mil mililitros son 1 litro.', { r: '1 L = 1 000 mL' }],
      ], 'Longitud en metros, masa en gramos, capacidad en litros. Primero di qué estás midiendo.'),
      xpHaz('casillas', 'Elige la unidad con la que se mide cada cosa.',
        { filas: [{ tex: '$\\text{masa de un gato: 4}$', r: 'kg' }, { tex: '$\\text{jugo de un vaso: 200}$', r: 'mL' }, { tex: '$\\text{largo de un bus: 12}$', r: 'm' }], fichas: ['km', 'kg', 'L', 'm', 'g', 'mL'], pista: 'Piensa qué se mide y si la cosa es grande o pequeña.' },
        'El gato en kilogramos, el vaso en mililitros y el bus en metros.')],
    ['Los prefijos',
      xpMira('dibujo', 'Delante de metro, gramo o litro se pone una palabrita, el **prefijo**, que agranda o achica la unidad.', { dib: escalera, v: { n: 0, k: 3, p: -1, t: '', r: '' }, alto: 196 }, [
        ['En medio está la unidad sola: el metro. Los demás nacen de ella.', { n: 4, k: 3, t: 'la unidad: m' }],
        ['Kilo significa mil: un kilómetro, km, son mil metros.', { k: 0, t: 'kilo = mil', r: '1 km = 1 000 m' }],
        ['Hecto significa cien y deca, diez: se usan menos.', { k: 1, t: 'hecto = 100, deca = 10', r: '1 hm = 100 m' }],
        ['Deci es la décima parte: un metro partido en diez pedazos iguales.', { n: 7, k: 4, t: 'deci = una de 10 partes', r: '1 dm = 0.1 m' }],
        ['Centi es la centésima parte: un metro partido en cien pedazos.', { k: 5, t: 'centi = una de 100 partes', r: '1 cm = 0.01 m' }],
        ['Mili es la milésima parte. Y sirve igual para gramos y litros: mg, mL.', { k: 6, t: 'mili = una de 1 000 partes', r: '1 000 mm = 1 m' }],
      ], 'Kilo, hecto y deca agrandan (1 000, 100, 10). Deci, centi y mili achican (10, 100, 1 000 partes).'),
      xpHaz('casillas', 'Lee el prefijo y di cuánto vale cada una.',
        { filas: [{ tex: '$1 \\text{ kilogramo}$', r: '1 000 g' }, { tex: '$1 \\text{ centilitro}$', r: '0.01 L' }, { tex: '$1 \\text{ hectómetro}$', r: '100 m' }], fichas: ['100 g', '1 000 g', '0.001 L', '0.01 L', '10 m', '100 m'], pista: 'Kilo es mil, hecto es cien y centi es la centésima parte.' },
        'Kilo: 1 000. Centi: una de 100 partes. Hecto: 100.')],
    ['La escalera de unidades',
      xpMira('dibujo', '¿Cómo se pasa de una unidad a otra? Imagina una **escalera**: cada escalón vale 10 veces el de abajo.', { dib: escalera, v: { n: 7, k: 3, p: 3, t: '', r: '' }, alto: 196 }, [
        ['Parte de 7 metros. En un metro caben diez decímetros.', { p: 3, k: 3, t: 'empezamos en m', r: '7 m' }],
        ['Bajas un escalón: son piezas más pequeñas, así que caben más. Por 10.', { p: 4, k: 4, t: 'un escalón abajo: × 10', r: '70 dm' }],
        ['Bajas otro escalón, a centímetros: otra vez por 10.', { p: 5, k: 5, t: 'dos escalones: × 100', r: '700 cm' }],
        ['De vuelta hacia arriba las piezas son grandes y caben menos: se divide.', { p: 3, k: 3, t: 'subir: ÷ 10 cada escalón', r: '700 cm ÷ 100 = 7 m' }],
        ['Con 5.2 metros pasa igual: dos escalones abajo es mover el punto dos lugares.', { p: 5, k: 5, t: '× 100', r: '5.2 m = 520 cm' }],
        ['Regla: cuenta escalones. Bajando multiplicas, subiendo divides.', { t: 'baja ×, sube ÷', r: 'un escalón, un 10' }],
      ], 'Bajar a una unidad pequeña multiplica por 10 en cada escalón; subir a una grande divide.'),
      xpHaz('dibujo', 'Del metro al centímetro hay dos escalones. Estira la cinta hasta los centímetros que tiene 1.3 m.',
        { dib: cinta, v: { cm: 0 }, alto: 182, manijas: [{ k: 'cm', min: 0, max: 200, paso: 10, et: 'centímetros' }], metas: { cm: 130 }, pista: 'Un metro son 100 cm: multiplica por 100.' },
        '$1.3 \\cdot 100 = 130$ cm.')],
    ['Cuántas porciones caben',
      xpMira('dibujo', 'Muchas preguntas son de **reparto**: cuántas porciones iguales salen de un total. Primero, la misma unidad.', { dib: porciones, v: { n: 1, c: '', m: '', t: '', r: '' }, alto: 180 }, [
        ['Tienes 1 kilogramo de maní y vas a hacer paquetes de 200 gramos.', { t: '1 kg en paquetes de 200 g', m: '1 kg' }],
        ['Un total en kilos y paquetes en gramos no se pueden repartir todavía.', { r: 'dos unidades distintas' }],
        ['Cambia el total a gramos: 1 kilogramo son 1 000 gramos.', { m: '1 000 g', r: '1 kg = 1 000 g' }],
        ['Ahora ve poniendo paquetes de 200 gramos hasta llenar la barra.', { n: 5, c: '200 g', r: '5 paquetes' }],
        ['Cuántas veces cabe se calcula dividiendo: 1 000 entre 200 da 5.', { r: '1 000 ÷ 200 = 5' }],
      ], 'Para saber cuántas veces cabe una porción: iguala las unidades y divide el total entre la porción.'),
      xpHaz('casillas', 'Convierte primero y después responde.',
        { filas: [{ tex: '$3600 \\text{ mL en litros}$', r: '3.6' }, { tex: '$\\text{porciones de 200 g en 1.4 kg}$', r: '7' }], fichas: ['36', '3.6', '70', '7'], pista: 'Mil mililitros son un litro. Y 1.4 kg se escribe en gramos antes de dividir.' },
        '$3\\,600 \\div 1\\,000 = 3.6$ L; $1\\,400 \\div 200 = 7$.')],
    ['Antes de sumar, la misma unidad',
      xpMira('dibujo', 'Para **sumar** o **comparar** medidas, todas deben estar en la **misma unidad**.', { dib: juntar, v: { j: 0, c: 0, a: '1.5 m', b: '40 cm', t: '', r: '' }, alto: 180 }, [
        ['Una tira mide 1.5 metros y otra 40 centímetros. Queremos pegarlas.', { t: 'dos tiras, dos unidades' }],
        ['Sumar 1.5 más 40 daría 41.5, y eso no es ni metros ni centímetros.', { r: '1.5 + 40 no sirve' }],
        ['Pasamos todo a centímetros: 1.5 por 100 son 150 centímetros.', { a: '150 cm', r: '1.5 m = 150 cm' }],
        ['Ahora sí se pegan: 150 más 40 son 190 centímetros.', { j: 1, c: 1, r: '150 + 40 = 190 cm' }],
        ['Comparar es igual: 1.5 metros es más largo que 140 centímetros, porque son 150.', { r: '150 cm > 140 cm', t: '> quiere decir «es mayor que»' }],
      ], 'Primero convierte, después suma, resta o compara. La unidad acompaña al resultado.'),
      xpHaz('casillas', 'Pasa todo a la unidad pequeña y calcula.',
        { filas: [{ tex: '$2 \\text{ m} + 35 \\text{ cm}$', r: '235 cm' }, { tex: '$1 \\text{ kg} - 300 \\text{ g}$', r: '700 g' }], fichas: ['37 cm', '235 cm', '299 g', '700 g'], pista: 'Escribe los metros en centímetros y el kilo en gramos.' },
        '$200 + 35 = 235$ cm y $1\\,000 - 300 = 700$ g.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Mira los **tres errores** más comunes con medidas, para reconocerlos a tiempo.', { dib: errores, alto: 180, v: { m1: '3 m + 20 cm = 23', b1: '300 + 20 = 320 cm', f1: 0, m2: '6 m = 0.06 cm', b2: '6 m = 600 cm', f2: 0, m3: '1 mm = 1 cm', b3: '10 mm = 1 cm', f3: 0 } }, [
        ['Primer error: sumar números que están en unidades distintas.', { f1: 1 }],
        ['Tres metros son 300 centímetros; recién ahí se les suman los 20.', {}],
        ['Segundo error: dividir cuando se baja a una unidad más pequeña.', { f2: 1 }],
        ['En 6 metros caben muchos centímetros: 600. El número debe crecer.', {}],
        ['Tercer error: confundir mili con centi. El milímetro es diez veces menor.', { f3: 1 }],
        ['Revisa siempre: unidad más pequeña, número más grande.', {}],
      ], 'Misma unidad antes de sumar; unidad pequeña, número grande; mili no es lo mismo que centi.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$4 \\text{ m} + 5 \\text{ cm}$', r: '405 cm' }, { tex: '$6 \\text{ mL en litros}$', r: '0.006 L' }], fichas: ['9 cm', '405 cm', '0.06 L', '0.006 L'], pista: 'Cuatro metros son muchos centímetros. Un litro tiene mil mililitros.' },
        '$400 + 5 = 405$ cm y $6 \\div 1\\,000 = 0.006$ L.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una fiesta hay 6 L de limonada y vasos de 200 mL. ¿Cuántos mL hay y cuántos vasos se llenan?',
        { filas: [{ tex: '$\\text{mililitros}$', r: '6 000' }, { tex: '$\\text{vasos}$', r: '30' }], fichas: ['600', '6 000', '3', '30'], pista: 'Pon la limonada en mililitros y mira cuántas veces cabe un vaso.' },
        '$6$ L $= 6\\,000$ mL y $6\\,000 \\div 200 = 30$ vasos.')],
  ], 'Medir es comparar con una unidad; los prefijos y la escalera te dejan pasar de una a otra.');
  EXPLORA['ari-medidas-1'].practica = {
    'La regla y el metro': ['regla-mide'], 'Gramos y litros': ['md-que-unidad'], 'Los prefijos': ['convierte-unidades'], 'La escalera de unidades': ['md-tabla-punto'],
    'Cuántas porciones caben': ['md-balanza-bolsas'], 'Antes de sumar, la misma unidad': ['md-jarra-mezcla', 'md-pasa-de'], 'Ahora sí, un problema': ['md-lanza-cinta'],
  };

  // ============================================================================================================ 2 · área y volumen
  // Un piso de 5 × 3 baldosas: v.n puestas, v.b ilumina el borde.
  const baldosas = (v, K) => {
    let h = K.r(85, 40, 170, 102, 'fn d', 2);
    for (let i = 0; i < 15; i++) h += K.f(clip(v.n - i), K.r(86 + (i % 5) * 34, 41 + Math.floor(i / 5) * 34, 32, 32, 'fa', 3) + K.t(102 + (i % 5) * 34, 62 + Math.floor(i / 5) * 34, i + 1, 's'));
    h += K.f(v.b, K.r(85, 40, 170, 102, 'fn', 2) + K.pl([[85, 40], [255, 40], [255, 142], [85, 142], [85, 40]], 'lg gr') + K.t(170, 158, '5', 's tg') + K.t(268, 96, '3', 's tg'));
    return h + K.t(170, 24, v.t, 'ta') + K.t(170, 184, v.r, 'b');
  };
  // Dos corrales con el mismo borde: 7 × 1 y 4 × 4.
  const dos = (v, K) => {
    let h = '';
    for (let i = 0; i < 7; i++) h += K.f(v.a, K.r(18 + i * 20, 82, 20, 20, 'fa', 2));
    for (let i = 0; i < 16; i++) h += K.f(v.b, K.r(214 + (i % 4) * 22, 50 + Math.floor(i / 4) * 22, 22, 22, 'fg', 2));
    return h + K.f(v.a, K.t(88, 160, v.x, '')) + K.f(v.b, K.t(258, 160, v.y, '')) + K.t(170, 24, v.t, 'ta') + K.t(170, 188, v.r, 'b');
  };
  // Un cuadrado partido en 10 × 10: v.g rayas a la vista, v.n cuadritos pintados.
  const cien = (v, K) => {
    let h = K.r(95, 32, 150, 150, 'fc', 2);
    for (let r = 0; r < 10; r++) { const n = Math.max(0, Math.min(10, R(v.n) - r * 10)); if (n) h += K.r(95, 32 + r * 15, n * 15, 15, 'fa', 1); }
    for (let i = 1; i < 10; i++) h += K.f(v.g, K.l(95 + i * 15, 32, 95 + i * 15, 182, 'ls') + K.l(95, 32 + i * 15, 245, 32 + i * 15, 'ls'));
    return h + K.t(170, 22, v.l, 's ta') + K.t(86, 112, v.l, 's ta', 'end') + K.t(334, 60, v.a, 's tg', 'end') + K.t(170, 204, v.r, 'b');
  };
  // Una hectárea (100 m × 100 m) al lado de una cancha de fútbol (105 m × 68 m).
  const hectarea = (v, K) => {
    let h = K.f(v.a, K.r(20, 40, 120, 120, 'fa', 3) + K.t(80, 105, v.x, 'b') + K.cota(20, 170, 140, 170, '100 m'));
    h += K.f(v.b, K.r(190, 60, 126, 81.6, 'fo', 3) + K.l(253, 60, 253, 141.6, 'lm') + K.c(253, 101, 13, 'fn') + K.cota(190, 150, 316, 150, '105 m') + K.t(253, 52, 'cancha: 68 m de ancho', 's tm'));
    return h + K.t(170, 22, v.t, 'ta') + K.t(170, 208, v.r, 'b');
  };
  // Cajas de cubitos: v.c capas de a × b.
  // Con v.g se ve el cubo de 1 dm de arista: 10 × 10 cubitos por capa.
  const capas = (v, K) => {
    const c = Math.max(0, R(v.c));
    return (v.g > 0.5 ? K.caja([170, 178], 7.5, 10, 10, c, 'fa', true) : K.caja([162, 166], 22, 4, 3, Math.min(3, c), 'fa', true)) + K.t(170, 20, v.t, 'ta') + K.t(170, 202, v.r, 'b');
  };
  // Tres cubos (no a escala): centímetro, decímetro y metro cúbicos.
  const litro = (v, K) => {
    const cubo = (x, u, f, tono, a, b) => K.f(f, K.caja([x, 122], u, 1, 1, 1, tono, false) + K.t(x, 144, a, 's') + K.t(x, 164, b, 'ta'));
    return cubo(56, 12, v.a, 'fg', '1 cm³', v.x) + cubo(165, 26, v.b, 'fa', '1 dm³', v.y) + cubo(280, 42, v.c, 'fo', '1 m³', v.z) + K.t(170, 22, v.t, 'ta') + K.t(170, 188, 'dibujos sin escala', 's tm');
  };
  // Un tanque de 3 dm × 2 dm que se llena por capas.
  const tanque = (v, K) => {
    const o = [160, 172], I = (x, y, z) => K.iso(o, 24, x, y, z), h0 = Math.max(0, v.h);
    let h = h0 > 0.05 ? K.caja(o, 24, 3, 2, h0, 'fa', false) : '';
    for (const [x, y] of [[0, 0], [3, 0], [0, 2], [3, 2]]) { const a = I(x, y, 0), b = I(x, y, 4); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    h += K.pl([I(0, 0, 4), I(3, 0, 4), I(3, 2, 4), I(0, 2, 4), I(0, 0, 4)], 'lm') + K.t(226, 174, '3 dm', 's ta') + K.t(100, 180, '2 dm', 's ta');
    return h + K.t(332, 40, v.a, 's', 'end') + K.t(332, 60, v.b, 's tg', 'end') + K.t(170, 202, v.r, 'b');
  };
  // Prácticas: el corral que se arrastra y el tanque que se sube.
  const corral = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(50 + i * 30, 20, 50 + i * 30, 170, 'ls');
    for (let j = 0; j <= 5; j++) h += K.l(50, 170 - j * 30, 290, 170 - j * 30, 'ls');
    return h + K.r(50, 170 - v.h * 30, v.a * 30, v.h * 30, 'fa', 2) + K.t(50 + v.a * 15, 190, `${R(v.a)} de largo`, 's ta') + K.t(44, 170 - v.h * 15 + 4, `${R(v.h)}`, 's ta', 'end');
  };
  const sube = (v, K) => {
    const o = [150, 168], I = (x, y, z) => K.iso(o, 18, x, y, z);
    let h = v.h > 0.05 ? K.caja(o, 18, 4, 2, v.h, 'fa', false) : K.p([I(0, 0, 0), I(4, 0, 0), I(4, 2, 0), I(0, 2, 0)], 'fc');
    for (const [x, y] of [[0, 0], [4, 0], [0, 2], [4, 2]]) { const a = I(x, y, 0), b = I(x, y, 6); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    return h + K.t(332, 30, 'fondo: 8 dm²', 's ta', 'end') + K.t(332, 52, 'meta: 40 L', 's ta', 'end') + K.t(332, 90, `altura: ${R(v.h)} dm`, '', 'end');
  };

  xpLec('ari-medidas-2', [
    ['Desde cero: cubrir y rodear',
      xpMira('dibujo', 'Piensa en el piso de un baño. Se puede preguntar **cuántas baldosas lo cubren** o cuánto mide su **orilla**.', { dib: baldosas, v: { n: 0, b: 0, t: '', r: '' }, alto: 194 }, [
        ['Cubrimos el piso con cuadrados iguales, sin huecos ni encimar ninguno.', { n: 5, t: 'cubrir con cuadrados' }],
        ['Van tres filas de cinco baldosas. En total son quince.', { n: 15, r: '3 filas de 5 = 15' }],
        ['Esa cantidad de cuadrados que cubren se llama área.', { t: 'área: lo que se cubre', r: 'área = 5 · 3 = 15' }],
        ['La orilla es otra cosa: se recorre por el borde, lado por lado.', { b: 1, t: 'borde: la orilla', r: '5 + 3 + 5 + 3 = 16' }],
        ['Si cada baldosa mide 1 metro de lado, el área son 15 metros cuadrados, m².', { t: 'm²: cuadrados de 1 m de lado', r: 'área 15 m², borde 16 m' }],
      ], 'El área cuenta cuadrados que cubren (m²); el borde mide la orilla (m). En un rectángulo, área = largo · ancho.'),
      xpHaz('casillas', 'Un tapete rectangular mide 6 m de largo y 5 m de ancho. ¿Cuánto es su área y cuánto su borde?',
        { filas: [{ tex: '$\\text{área en m²}$', r: '30' }, { tex: '$\\text{borde en m}$', r: '22' }], fichas: ['11', '30', '60', '22'], pista: 'Para el área multiplica los dos lados; para el borde recorre los cuatro.' },
        '$6 \\cdot 5 = 30$ y $6 + 5 + 6 + 5 = 22$.')],
    ['Área o borde',
      xpMira('dibujo', '¿Dos figuras con el mismo borde tienen la misma área? Vamos a **comprobarlo** con dos corrales.', { dib: dos, v: { a: 0, b: 0, x: '', y: '', t: '', r: '' }, alto: 198 }, [
        ['Este corral mide 7 de largo y 1 de ancho. Su borde es 16.', { a: 1, x: 'borde 16', t: 'corral largo y angosto' }],
        ['Adentro solo caben 7 cuadros.', { x: 'borde 16, área 7' }],
        ['Este otro mide 4 por 4. Su borde también es 16.', { b: 1, y: 'borde 16', t: 'corral cuadrado' }],
        ['Pero adentro caben 16 cuadros, más del doble.', { y: 'borde 16, área 16' }],
        ['Mismo borde, áreas distintas. Siempre se calculan por separado.', { t: 'el borde no decide el área', r: '7 y 16 con la misma cerca' }],
      ], 'Con el mismo borde puede haber áreas muy distintas. Pregunta siempre si quieren cubrir o rodear.'),
      xpHaz('dibujo', 'Arrastra la esquina: haz un rectángulo de 12 cuadros de área y 16 de borde.',
        { dib: corral, v: { a: 2, h: 1 }, alto: 200, manijas: [{ k: ['a', 'h'], min: [1, 1], max: [8, 5], paso: [1, 1], en: v => [50 + v.a * 30, 170 - v.h * 30], de: (x, y) => [(x - 50) / 30, (170 - y) / 30] }],
          cumple: v => v.a * v.h === 12 && v.a + v.h === 8, sol: { a: 6, h: 2 }, pista: 'Los dos lados multiplican 12 y suman la mitad del borde.' },
        '$6 \\cdot 2 = 12$ y $6 + 2 + 6 + 2 = 16$.')],
    ['El salto de 100',
      xpMira('dibujo', 'Un metro tiene 10 decímetros. Pero un **metro cuadrado** no tiene 10 decímetros cuadrados. Míralo.', { dib: cien, v: { g: 0, n: 0, l: '1 m', a: '', r: '' }, alto: 214 }, [
        ['Este cuadrado mide 1 metro de lado: es un metro cuadrado, 1 m².', { r: '1 m²' }],
        ['Partimos cada lado en 10: cada cuadrito mide 1 decímetro de lado, 1 dm².', { g: 1, a: '□ = 1 dm²', r: 'cuadritos de 1 dm²' }],
        ['En una fila caben 10 cuadritos.', { n: 10, r: '1 fila = 10 dm²' }],
        ['Y hay 10 filas iguales: 10 por 10 son 100 cuadritos.', { n: 100, r: '1 m² = 100 dm²' }],
        ['Igual pasa un escalón más abajo: 1 dm² tiene 100 centímetros cuadrados.', { l: '1 dm', a: '□ = 1 cm²', r: '1 dm² = 100 cm²' }],
        ['Por eso en área cada escalón multiplica por 100, porque crecen largo y ancho.', { a: '', r: '1 m² = 10 000 cm²' }],
      ], 'En área cada escalón vale 100: 10 de largo por 10 de ancho.'),
      xpHaz('casillas', 'En área, cada escalón es por 100 o entre 100.',
        { filas: [{ tex: '$3 \\text{ m² en dm²}$', r: '300' }, { tex: '$250 \\text{ cm² en dm²}$', r: '2.5' }], fichas: ['30', '300', '25', '2.5'], pista: 'Bajar multiplica por 100; subir divide entre 100.' },
        '$3 \\cdot 100 = 300$ dm² y $250 \\div 100 = 2.5$ dm².')],
    ['La hectárea',
      xpMira('dibujo', 'En el campo los lotes son grandes y se miden en **hectáreas** (ha).', { dib: hectarea, v: { a: 0, b: 0, x: '', t: '', r: '' }, alto: 216 }, [
        ['Imagina un cuadrado de 100 metros de lado.', { a: 1, t: 'un cuadrado de 100 m' }],
        ['Su área es 100 por 100, es decir, 10 000 metros cuadrados.', { x: '1 ha', r: '100 · 100 = 10 000 m²' }],
        ['A ese tamaño se le llama una hectárea.', { t: '1 hectárea = 10 000 m²' }],
        ['Una cancha de fútbol de 105 por 68 metros tiene 7 140 m²: no llega a una hectárea.', { b: 1, r: '105 · 68 = 7 140 m²' }],
        ['Una hectárea no tiene que ser cuadrada: 200 por 50 metros también lo es.', { t: 'vale cualquier forma', r: '200 · 50 = 10 000 m²' }],
      ], '1 hectárea son 10 000 m², tenga la forma que tenga.'),
      xpHaz('casillas', 'Recuerda cuántos metros cuadrados tiene una hectárea.',
        { filas: [{ tex: '$2 \\text{ ha en m²}$', r: '20 000' }, { tex: '$\\text{ha de un lote de 500 m × 60 m}$', r: '3' }], fichas: ['200', '20 000', '30', '3'], pista: 'Halla el área del lote en m² y mira cuántas veces cabe 10 000.' },
        '$2 \\cdot 10\\,000 = 20\\,000$ m²; $500 \\cdot 60 = 30\\,000$ m², que son 3 ha.')],
    ['Volumen y el salto de 1 000',
      xpMira('dibujo', 'El **volumen** es el espacio que algo ocupa. Se cuenta con **cubos**, como dados iguales.', { dib: capas, v: { c: 0, g: 0, t: '', r: '' }, alto: 214 }, [
        ['En el fondo de la caja caben 4 cubitos de largo y 3 de ancho.', { t: 'el fondo: 4 por 3' }],
        ['Una capa llena el fondo: son 12 cubitos.', { c: 1, r: '1 capa = 12' }],
        ['Con tres capas iguales hay 12 por 3, o sea 36 cubitos.', { c: 3, r: '4 · 3 · 3 = 36' }],
        ['El volumen de una caja es largo por ancho por alto.', { t: 'largo · ancho · alto', r: 'volumen = 36 cubos' }],
        ['Si cada cubo mide 1 cm de arista, son centímetros cúbicos, cm³.', { t: 'cm³: cubos de 1 cm', r: '36 cm³' }],
        ['En un cubo de 1 dm caben 10 por 10 por 10 cubos de 1 cm: son 1 000.', { c: 10, g: 1, t: '1 dm³ tiene 10 capas de 100', r: '1 dm³ = 1 000 cm³' }],
      ], 'Volumen = largo · ancho · alto. En volumen cada escalón vale 1 000.'),
      xpHaz('casillas', 'Cuenta cubos: capas y escalones.',
        { filas: [{ tex: '$\\text{caja de 5, 2 y 2 cubitos}$', r: '20' }, { tex: '$2 \\text{ dm³ en cm³}$', r: '2 000' }], fichas: ['9', '20', '200', '2 000'], pista: 'Multiplica las tres medidas. Cada decímetro cúbico tiene mil cm³.' },
        '$5 \\cdot 2 \\cdot 2 = 20$ y $2 \\cdot 1\\,000 = 2\\,000$ cm³.')],
    ['El litro es un cubo',
      xpMira('dibujo', 'El **litro** y los cubos son la misma cosa vista de dos formas.', { dib: litro, v: { a: 0, b: 0, c: 0, x: '', y: '', z: '', t: '' }, alto: 196 }, [
        ['Toma un cubo de 1 decímetro de arista, es decir, 10 cm por cada lado.', { b: 1, t: 'el cubo de 1 dm' }],
        ['El agua que le cabe es exactamente un litro.', { y: '1 L', t: '1 dm³ = 1 L' }],
        ['El cubito de 1 cm es la milésima parte: guarda 1 mililitro.', { a: 1, x: '1 mL', t: '1 cm³ = 1 mL' }],
        ['El cubo de 1 metro es enorme: le caben 1 000 cubos de 1 dm.', { c: 1, t: '1 000 veces el de 1 dm' }],
        ['Por eso 1 metro cúbico guarda 1 000 litros.', { z: '1 000 L', t: '1 m³ = 1 000 L' }],
      ], '1 cm³ = 1 mL, 1 dm³ = 1 L, 1 m³ = 1 000 L.'),
      xpHaz('casillas', 'Cambia cada volumen a su capacidad.',
        { filas: [{ tex: '$500 \\text{ cm³}$', r: '500 mL' }, { tex: '$2 \\text{ m³}$', r: '2 000 L' }, { tex: '$7 \\text{ dm³}$', r: '7 L' }], fichas: ['5 L', '500 mL', '200 L', '2 000 L', '70 L', '7 L'], pista: 'Cada centímetro cúbico es un mililitro y cada decímetro cúbico, un litro.' },
        '$500$ mL, $2 \\cdot 1\\,000 = 2\\,000$ L y $7$ L.')],
    ['Cuánta agua cabe',
      xpMira('dibujo', 'Paso a paso: si mides un tanque en **decímetros**, el volumen sale directamente en **litros**.', { dib: tanque, v: { h: 0, a: '', b: '', r: '' }, alto: 212 }, [
        ['Este tanque tiene un fondo de 3 dm por 2 dm.', { a: 'fondo: 3 · 2' }],
        ['Una capa de 1 dm de alto guarda 6 decímetros cúbicos: 6 litros.', { h: 1, b: '1 capa: 6 L' }],
        ['Con 4 dm de agua son 4 capas: 24 litros.', { h: 4, r: '3 · 2 · 4 = 24 L' }],
        ['Al revés: para tener 12 litros, ¿cuántas capas de 6 litros hacen falta?', { h: 4, a: 'quiero 12 L', b: 'cada capa: 6 L', r: '12 ÷ 6 = ?' }],
        ['Dos capas. La altura es el volumen dividido entre el área del fondo.', { h: 2, r: '12 ÷ 6 = 2 dm' }],
      ], 'Litros = largo · ancho · alto en dm. La altura sale al dividir los litros entre el área del fondo.'),
      xpHaz('dibujo', 'El fondo mide 8 dm². Sube el agua hasta tener 40 L.',
        { dib: sube, v: { h: 0 }, alto: 232, manijas: [{ k: 'h', min: 0, max: 6, paso: 1, et: 'altura en dm' }], metas: { h: 5 }, pista: 'Cada decímetro de altura pone tantos litros como dm² tiene el fondo.' },
        '$40 \\div 8 = 5$ dm.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Tres **errores** que aparecen mucho con áreas y volúmenes.', { dib: errores, alto: 180, v: { m1: '2 m² = 20 dm²', b1: '2 m² = 200 dm²', f1: 0, m2: '1 m³ = 100 L', b2: '1 m³ = 1 000 L', f2: 0, m3: 'área = 5 + 3', b3: 'área = 5 · 3', f3: 0 } }, [
        ['Primer error: usar el salto de 10, que solo sirve para longitudes.', { f1: 1 }],
        ['En área son cien por escalón: dos metros cuadrados son 200 dm².', {}],
        ['Segundo error: usar en volumen el salto de 100 del área.', { f2: 1 }],
        ['En volumen son mil: un metro cúbico guarda mil litros.', {}],
        ['Tercer error: sumar lados cuando piden el área.', { f3: 1 }],
        ['Sumar lados mide la orilla; el área se obtiene multiplicando largo y ancho.', {}],
      ], 'Longitud salta de 10 en 10; área de 100 en 100; volumen de 1 000 en 1 000.'),
      xpHaz('casillas', 'Elige el salto que corresponde a cada una.',
        { filas: [{ tex: '$5 \\text{ m² en dm²}$', r: '500' }, { tex: '$6 \\text{ L en cm³}$', r: '6 000' }], fichas: ['50', '500', '600', '6 000'], pista: 'La primera es área. En la segunda, un litro es un decímetro cúbico.' },
        '$5 \\cdot 100 = 500$ dm² y $6 \\cdot 1\\,000 = 6\\,000$ cm³.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un lavadero mide 12 dm de largo, 10 dm de ancho y 5 dm de hondo. ¿Cuántos litros guarda y cuántos m³ son?',
        { filas: [{ tex: '$\\text{litros}$', r: '600' }, { tex: '$\\text{metros cúbicos}$', r: '0.6' }], fichas: ['27', '600', '6', '0.6'], pista: 'En decímetros sale en litros; mil litros hacen un metro cúbico.' },
        '$12 \\cdot 10 \\cdot 5 = 600$ L y $600 \\div 1\\,000 = 0.6$ m³.')],
  ], 'El área cubre y salta de 100 en 100; el volumen llena y salta de 1 000 en 1 000; un dm³ es un litro.');
  EXPLORA['ari-medidas-2'].practica = {
    'Área o borde': ['md-lote'], 'El salto de 100': ['md-pinta-dm'], 'La hectárea': ['md-hectarea'], 'Volumen y el salto de 1 000': ['md-escalera-saltos'],
    'El litro es un cubo': ['md-envases-litro', 'md-litros-cubos'], 'Cuánta agua cabe': ['md-tanque-litros'], 'Ahora sí, un problema': ['md-lanza-agua'],
  };

  // ========================================================================================================== 3 · tiempo y velocidad
  // Un reloj: v.m minutos del puntero largo, v.h horas del corto.
  const reloj = (v, K) => {
    const A = (m, r) => K.at(108, 104, r, 90 - m * 6);
    let h = K.c(108, 104, 76, 'fc') + K.sec(108, 104, 76, 90 - Math.min(59.9, v.m) * 6, 90, 'fa sn');
    for (let i = 0; i < 60; i += 5) { const a = A(i, 68), b = A(i, 76); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    for (const [i, t] of [[0, '12'], [15, '3'], [30, '6'], [45, '9']]) { const q = A(i, 56); h += K.t(q[0], q[1] + 4, t, 's'); }
    h += K.l(108, 104, ...A(v.m, 62), 'la gr') + K.l(108, 104, ...A(v.h * 5, 38), 'lg gr') + K.c(108, 104, 4, 'fk');
    return h + K.t(264, 64, v.a, '') + K.t(264, 104, v.b, 'ta') + K.t(264, 144, v.c, 'b');
  };
  // Una tira de minutos (v.n) que al partirse (v.s) deja ver una hora y lo que sobra.
  const tira = (v, K) => {
    const n = Math.max(0, v.n), w = n * 2.4, s = v.s;
    let h = K.r(20, 62, Math.min(144, w), 34, 'fa', 5);
    if (n > 60) h += K.r(164 + s * 14, 62, (n - 60) * 2.4, 34, 'fg', 5);
    h += K.f(s, K.t(92, 84, '60 min = 1 h', 's') + K.t(178 + (n - 60) * 1.2, 118, `${R(n - 60)} min`, 's tg'));
    return h + K.t(170, 30, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  // Una hora partida en v.p partes con v.k pintadas.
  const partes = (v, K) => {
    const p = Math.max(1, R(v.p));
    let h = K.r(20, 56, 300, 40, 'fc', 5) + K.r(20, 56, 300 * Math.min(p, v.k) / p, 40, 'fa', 5);
    for (let i = 1; i < p; i++) h += K.l(20 + i * 300 / p, 56, 20 + i * 300 / p, 96, 'lm');
    return h + K.t(20, 118, '0', 's tm') + K.t(320, 118, '60 min', 's tm', 'end') + K.t(170, 32, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  // Línea de tiempo de `a` a `b` (en minutos del día), con la marca en v.t y dos saltos: de v.i a v.j y de v.j a v.t.
  const hora = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  const linea = (a, b) => (v, K) => {
    const X = t => 30 + (t - a) / (b - a) * 280;
    let h = K.l(18, 112, 322, 112, 'gr');
    for (let t = a; t <= b; t += 15) h += K.l(X(t), t % 60 ? 108 : 104, X(t), t % 60 ? 116 : 120, 'lm') + (t % 60 ? '' : K.t(X(t), 136, hora(t), 's tm'));
    const salto = (x, y, tono, et) => (Math.abs(y - x) < 1 ? '' : `<path class="xl ${tono} gr" d="M${K.n(X(x))} 110 Q${K.n((X(x) + X(y)) / 2)} 60 ${K.n(X(y))} 110"/>` + K.t((X(x) + X(y)) / 2, 74, et, 's'));
    const dir = v.t >= v.i ? Math.min : Math.max;
    if (R(v.t) !== R(v.i)) h += salto(v.i, dir(v.j, v.t), 'la', v.u) + ((v.t - v.j) * (v.j - v.i) > 0 ? salto(v.j, v.t, 'lg', v.w) : '');
    return h + K.c(X(v.i), 112, 4, 'fk') + K.c(X(v.t), 112, 7, 'fF') + K.t(170, 30, v.s, 'ta') + K.t(170, 172, v.r, 'b');
  };
  // Una carretera de 240 km recorrida en tramos de 60.
  const via = (v, K) => {
    const X = km => 24 + km * 1.2;
    let h = K.l(18, 104, 322, 104, 'gr');
    for (let k = 0; k <= 240; k += 60) h += K.l(X(k), 98, X(k), 110, 'lm') + K.t(X(k), 128, k, 's tm');
    for (let i = 0; i < 4; i++) { const f = clip(v.h - i); h += K.f(f, K.r(X(i * 60), 80, 72 * f, 18, i % 2 ? 'fg' : 'fa', 3) + K.t(X(i * 60) + 36, 70, `hora ${i + 1}`, 's')); }
    const x = X(v.h * 60);
    h += K.r(x - 11, 42, 22, 12, 'ff', 4) + K.c(x - 6, 56, 3, 'fk') + K.c(x + 6, 56, 3, 'fk');
    return h + K.t(332, 148, 'kilómetros', 's tm', 'end') + K.t(170, 24, v.t, 'ta') + K.t(170, 174, v.r, 'b');
  };
  // De km/h a m/s: la distancia y el tiempo se cambian por separado.
  const cambio = (v, K) => {
    const fila = (y, a, b, f) => K.r(30, y - 20, 100, 30, 'fc', 8) + K.t(80, y, a, '') + K.f(f, K.ar(138, y - 5, 196, y - 5, 'lm') + K.r(204, y - 20, 106, 30, 'fa', 8) + K.t(257, y, b, ''));
    let h = fila(60, v.x, v.y, v.a) + fila(106, v.z, v.w, v.b);
    return h + K.f(v.c, K.l(30, 124, 310, 124, 'lg gr') + K.t(170, 148, v.q, 'tg')) + K.t(170, 24, v.t, 'ta') + K.t(170, 180, v.r, 'b');
  };
  // Práctica: 0.7 de una hora.
  const decimo = (v, K) => {
    let h = K.t(170, 24, 'pinta 0.7 horas', 'b ta') + K.r(20, 48, 300, 38, 'fc', 5) + K.r(20, 48, v.m * 5, 38, 'fa', 5);
    for (let i = 1; i < 10; i++) h += K.l(20 + i * 30, 48, 20 + i * 30, 86, 'lm');
    return h + K.t(20, 106, '0', 's tm') + K.t(320, 106, '60 min', 's tm', 'end') + K.t(170, 108, `${R(v.m)} min`, 'b');
  };

  xpLec('ari-medidas-3', [
    ['Desde cero: contar de 60 en 60',
      xpMira('dibujo', 'El tiempo no se cuenta de 10 en 10. Mira un **reloj**: se cuenta de **60 en 60**.', { dib: reloj, v: { m: 0, h: 3, a: '', b: '', c: '' }, alto: 196 }, [
        ['El puntero corto señala las horas; el largo, los minutos.', { a: 'son las', b: '3:00' }],
        ['Cada rayita pequeña es un minuto. Entre dos números hay cinco.', { m: 5, b: '3:05', c: '5 minutos' }],
        ['El puntero largo llega abajo: pasó media vuelta, 30 minutos.', { m: 30, h: 3.5, b: '3:30', c: 'media hora' }],
        ['Al completar la vuelta pasaron 60 minutos: una hora entera.', { m: 60, h: 4, a: 'una vuelta completa', b: '60 min = 1 h', c: '4:00' }],
        ['Cada minuto tiene a su vez 60 segundos. Y un día tiene 24 horas.', { a: '1 min = 60 s', b: '1 h = 60 min', c: '1 día = 24 h' }],
      ], '1 min = 60 s, 1 h = 60 min, 1 día = 24 h. En el tiempo el salto es 60, no 10.'),
      xpHaz('casillas', 'Pasa a la unidad pequeña.',
        { filas: [{ tex: '$3 \\text{ minutos, en segundos}$', r: '180' }, { tex: '$2 \\text{ horas, en minutos}$', r: '120' }, { tex: '$2 \\text{ días, en horas}$', r: '48' }], fichas: ['300', '180', '200', '120', '20', '48'], pista: 'Multiplica por 60 los minutos y las horas, y por 24 los días.' },
        '$3 \\cdot 60 = 180$, $2 \\cdot 60 = 120$ y $2 \\cdot 24 = 48$.')],
    ['Minutos que forman horas',
      xpMira('dibujo', 'Si juntas muchos minutos, cada **grupo de 60** se cambia por una hora.', { dib: tira, v: { n: 0, s: 0, t: '', r: '' }, alto: 176 }, [
        ['Un recreo largo, un almuerzo y un juego suman 95 minutos.', { n: 95, t: '95 minutos' }],
        ['Separamos un grupo completo de 60 minutos: es una hora.', { s: 1, r: '95 = 60 + 35' }],
        ['Los 35 que sobran no alcanzan para otra hora: se quedan en minutos.', { t: '35 minutos sueltos', r: '1 h 35 min' }],
        ['Eso es dividir entre 60: el cociente son las horas y lo que sobra, los minutos.', { t: '95 ÷ 60 = 1 y sobran 35', r: '1 h 35 min' }],
        ['Con segundos igual: 150 segundos son 2 minutos y sobran 30.', { t: '150 s = 60 + 60 + 30', r: '2 min 30 s' }],
      ], 'Divide entre 60: las veces que cabe son horas y lo que sobra, minutos.'),
      xpHaz('casillas', 'Saca los grupos completos de 60.',
        { filas: [{ tex: '$80 \\text{ minutos}$', r: '1 h 20 min' }, { tex: '$135 \\text{ segundos}$', r: '2 min 15 s' }], fichas: ['0 h 80 min', '1 h 20 min', '1 min 35 s', '2 min 15 s'], pista: 'Resta 60 las veces que puedas y mira lo que queda.' },
        '$80 = 60 + 20$ y $135 = 120 + 15$.')],
    ['Horas con decimales',
      xpMira('dibujo', 'A veces las horas se escriben con **decimales**: 0.5 h. El decimal es una **parte de la hora**.', { dib: partes, v: { p: 1, k: 0, t: '', r: '' }, alto: 176 }, [
        ['Esta barra es una hora completa, de 60 minutos.', { t: 'una hora' }],
        ['0.5 es la mitad. Media hora son 30 minutos, no 50.', { p: 2, k: 1, t: '0.5 h: la mitad', r: '0.5 · 60 = 30 min' }],
        ['Partida en cuatro, cada parte es 0.25 horas: 15 minutos.', { p: 4, k: 1, t: '0.25 h: un cuarto', r: '0.25 · 60 = 15 min' }],
        ['Entonces 1.25 horas es una hora entera y 15 minutos más.', { t: '1.25 h', r: '1 h 15 min' }],
        ['Partida en diez, cada parte es 0.1 horas: apenas 6 minutos.', { p: 10, k: 1, t: '0.1 h: un décimo', r: '0.1 · 60 = 6 min' }],
      ], 'Para pasar la parte decimal de una hora a minutos, multiplícala por 60.'),
      xpHaz('dibujo', 'Cada parte de la barra es 0.1 h. Estira hasta los minutos que son 0.7 horas.',
        { dib: decimo, v: { m: 0 }, alto: 172, manijas: [{ k: 'm', min: 0, max: 60, paso: 3, et: 'minutos' }], metas: { m: 42 }, pista: 'Toma siete de las diez partes de la hora.' },
        '$0.7 \\cdot 60 = 42$ minutos.')],
    ['Sumar tiempos',
      xpMira('dibujo', 'Para **sumar tiempo**, avanza sobre una línea y detente en la **hora en punto**.', { dib: linea(150, 270), v: { i: 230, j: 240, t: 230, u: '', w: '', s: '', r: '' }, alto: 188 }, [
        ['Son las 3:50 y la sopa necesita 25 minutos.', { s: '3:50 más 25 min', r: 'sale de las 3:50' }],
        ['Con 10 minutos llegas a las 4:00, la hora en punto.', { t: 240, u: '+10', r: '4:00' }],
        ['Te faltan 15 de los 25: avanzas hasta las 4:15.', { t: 255, w: '+15', r: '4:15' }],
        ['No existe el 3:75. Cada 60 minutos juntos pasan a ser una hora.', { s: '50 + 25 = 75 min = 1 h 15', r: '4:15' }],
        ['Con horas y minutos: 2:40 más 1 h 30 min. Primero la hora: 3:40.', { i: 160, j: 220, t: 220, u: '+1 h', w: '', s: '2:40 más 1 h 30 min', r: '3:40' }],
        ['Luego los 30 minutos: 20 hasta las 4:00 y 10 más. Son las 4:10.', { i: 220, j: 240, t: 250, u: '+20', w: '+10', r: '4:10' }],
      ], 'Suma las horas, luego los minutos; si pasan de 60, cambia 60 minutos por una hora.'),
      xpHaz('casillas', 'Avanza hasta la hora en punto y sigue.',
        { filas: [{ tex: '$\\text{6:35 más 40 min}$', r: '7:15' }, { tex: '$\\text{10:40 más 2 h 30 min}$', r: '13:10' }], fichas: ['6:75', '7:15', '12:70', '13:10'], pista: 'Los minutos nunca llegan a 60: al completarlos sube la hora.' },
        '$6{:}35 + 40$ min son las $7{:}15$; $10{:}40 + 2$ h 30 min son las $13{:}10$.')],
    ['Restar tiempos',
      xpMira('dibujo', 'Para saber **cuándo empezó** algo, se camina **hacia atrás** en la línea.', { dib: linea(480, 600), v: { i: 555, j: 540, t: 555, u: '', w: '', s: '', r: '' }, alto: 188 }, [
        ['La cita es a las 9:15 y el camino dura 40 minutos.', { s: 'llegar a las 9:15', r: '¿a qué hora salir?' }],
        ['Retrocede 15 minutos y quedas en las 9:00, la hora en punto.', { t: 540, u: '−15', r: '9:00' }],
        ['Llevas 15 de 40: faltan 25 por retroceder.', { s: '40 − 15 = 25 por quitar', r: '9:00' }],
        ['Veinticinco minutos antes de las 9:00 son las 8:35.', { t: 515, w: '−25', r: '8:35' }],
        ['Si lo restas en columna y no alcanzan los minutos, pides una hora: 60 minutos.', { s: '9:15 = 8 h 75 min', r: '75 − 40 = 35 → 8:35' }],
      ], 'Si no alcanzan los minutos, una hora se convierte en 60 minutos, nunca en 100.'),
      xpHaz('casillas', 'Retrocede hasta la hora en punto y sigue.',
        { filas: [{ tex: '$\\text{4:05 menos 20 min}$', r: '3:45' }, { tex: '$\\text{11:00 menos 1 h 15 min}$', r: '9:45' }], fichas: ['3:85', '3:45', '10:15', '9:45'], pista: 'Quita primero lo que te deja en una hora en punto.' },
        '$4{:}05 - 20$ min son las $3{:}45$; $11{:}00 - 1$ h 15 min son las $9{:}45$.')],
    ['Qué es la rapidez',
      xpMira('dibujo', 'La **rapidez** dice cuánto se avanza en cada unidad de tiempo. En un carro: **km/h**.', { dib: via, v: { h: 0, t: '', r: '' }, alto: 188 }, [
        ['Un bus recorre 240 kilómetros en 4 horas, siempre al mismo ritmo.', { t: '240 km en 4 horas' }],
        ['En la primera hora avanza 60 kilómetros.', { h: 1, r: '1 h: 60 km' }],
        ['Cada hora repite el mismo tramo, hasta completar los 240.', { h: 4, r: '240 ÷ 4 = 60 km/h' }],
        ['60 km/h se lee «60 kilómetros por hora»: la raya significa «en cada».', { t: 'km/h: kilómetros en cada hora', r: 'rapidez = distancia ÷ tiempo' }],
        ['Si la conoces, la distancia sale multiplicando: en 3 horas son 180 km.', { h: 3, t: '60 km/h durante 3 horas', r: '60 · 3 = 180 km' }],
        ['Y el tiempo sale dividiendo: 120 km a 60 km/h toman 2 horas.', { h: 2, t: '120 km a 60 km/h', r: '120 ÷ 60 = 2 h' }],
      ], 'Rapidez = distancia ÷ tiempo. Distancia = rapidez · tiempo. Tiempo = distancia ÷ rapidez.'),
      xpHaz('casillas', 'Decide si hay que dividir o multiplicar.',
        { filas: [{ tex: '$\\text{160 km en 2 h}$', r: '80 km/h' }, { tex: '$\\text{40 km/h durante 3 h}$', r: '120 km' }], fichas: ['320 km/h', '80 km/h', '43 km', '120 km'], pista: 'En la primera, reparte la distancia entre las horas. En la segunda, repite el tramo.' },
        '$160 \\div 2 = 80$ km/h y $40 \\cdot 3 = 120$ km.')],
    ['De km/h a m/s',
      xpMira('dibujo', 'La rapidez también se mide en **metros por segundo** (m/s). Se cambian las dos unidades.', { dib: cambio, v: { a: 0, b: 0, c: 0, x: '18 km', y: '18 000 m', z: '1 h', w: '3 600 s', q: '', t: '', r: '' }, alto: 192 }, [
        ['Una bicicleta va a 18 km/h: 18 kilómetros en 1 hora.', { t: '18 km/h' }],
        ['Los kilómetros pasan a metros: 18 por 1 000 son 18 000 metros.', { a: 1, r: '18 000 m' }],
        ['La hora pasa a segundos: 60 minutos de 60 segundos son 3 600.', { b: 1, r: '60 · 60 = 3 600 s' }],
        ['Ahora reparte los metros entre los segundos: 5 metros en cada segundo.', { c: 1, q: '18 000 ÷ 3 600 = 5', r: '5 m/s' }],
        ['Atajo: 18 entre 5 es 3.6. Dividir entre 3.6 pasa de km/h a m/s.', { q: '18 ÷ 3.6 = 5', t: 'de km/h a m/s: ÷ 3.6' }],
        ['Para volver se multiplica: 5 m/s por 3.6 son 18 km/h.', { q: '5 · 3.6 = 18', t: 'de m/s a km/h: · 3.6', r: '18 km/h' }],
      ], 'De km/h a m/s se divide entre 3.6; de m/s a km/h se multiplica por 3.6.'),
      xpHaz('casillas', 'Elige si divides o multiplicas por 3.6.',
        { filas: [{ tex: '$144 \\text{ km/h en m/s}$', r: '40' }, { tex: '$3 \\text{ m/s en km/h}$', r: '10.8' }], fichas: ['518.4', '40', '0.83', '10.8'], pista: 'En m/s el número es más pequeño que en km/h.' },
        '$144 \\div 3.6 = 40$ m/s y $3 \\cdot 3.6 = 10.8$ km/h.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Tres **errores** muy comunes con el tiempo y la rapidez.', { dib: errores, alto: 180, v: { m1: '2.30 h = 2 h 30', b1: '2.5 h = 2 h 30', f1: 0, m2: '2:50 + 20 = 2:70', b2: '2:50 + 20 = 3:10', f2: 0, m3: '10 m/s = 2.8 km/h', b3: '10 m/s = 36 km/h', f3: 0 } }, [
        ['Primer error: leer los decimales de la hora como si fueran minutos.', { f1: 1 }],
        ['2.30 horas son 2 horas y 18 minutos; 2 h 30 es 2.5 horas.', {}],
        ['Segundo error: dejar que los minutos pasen de 59.', { f2: 1 }],
        ['Cada 60 minutos se vuelven una hora: son las 3:10.', {}],
        ['Tercer error: dividir entre 3.6 cuando había que multiplicar.', { f3: 1 }],
        ['En una hora se recorre mucho más que en un segundo: de m/s a km/h el número crece.', {}],
      ], 'Decimales de hora por 60; minutos siempre menores que 60; de m/s a km/h el número crece.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$3.5 \\text{ horas}$', r: '3 h 30 min' }, { tex: '$\\text{1 h 75 min}$', r: '2 h 15 min' }], fichas: ['3 h 50 min', '3 h 30 min', '1 h 15 min', '2 h 15 min'], pista: 'Medio es la mitad de 60. De 75 minutos sale una hora entera.' },
        '$0.5 \\cdot 60 = 30$; $75 = 60 + 15$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un bus sale a las 6:40 y recorre 180 km a 60 km/h. ¿Cuántas horas viaja y a qué hora llega?',
        { filas: [{ tex: '$\\text{horas de viaje}$', r: '3' }, { tex: '$\\text{hora de llegada}$', r: '9:40' }], fichas: ['120', '3', '6:43', '9:40'], pista: 'Primero halla el tiempo con distancia y rapidez; después súmalo a la salida.' },
        '$180 \\div 60 = 3$ h y las $6{:}40$ más 3 h son las $9{:}40$.')],
  ], 'El tiempo se cuenta de 60 en 60, y la rapidez reparte la distancia entre el tiempo.');
  EXPLORA['ari-medidas-3'].practica = {
    'Minutos que forman horas': ['md-bloques-hora'], 'Horas con decimales': ['md-dial-hora'], 'Sumar tiempos': ['md-linea-llegada'], 'Restar tiempos': ['md-reloj-antes'],
    'Qué es la rapidez': ['md-rapidez-hora'], 'De km/h a m/s': ['md-puente-vel', 'md-mas-rapido'], 'Ahora sí, un problema': ['md-lanza-carro'],
  };
}
