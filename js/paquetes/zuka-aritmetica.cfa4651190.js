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
