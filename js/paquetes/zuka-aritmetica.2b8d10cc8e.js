// Generado por tools/empaquetar.js: no editar a mano.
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
  const conTex = s => (/\$/.test(s) || !/[\\^_]/.test(s) ? s : `$${s}$`);   // la cuenta va a tex(): sin $…$ saldría escrita con barras
  const tiros = (nombre, d) => { XG.tiros(nombre, d.cuenta ? { ...d, cuenta: (...a) => conTex(String(d.cuenta(...a))) } : d); ariGuia(nombre, 'tiros'); };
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
//#archivo js/games/ari-escena-numeros.js
// Aritmética · «Sistemas numéricos y axiomas» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre XG.figura,
// XG.rotula, XG.marca y XG.tiros. Miran el sistema completo: por qué ℕ crece a ℤ, ℚ y ℝ, las propiedades como atajos, por
// qué no se divide entre cero y las reglas del orden. Ninguno dice el resultado mientras se responde; al comprobar, la escena
// ejecuta lo que eligió el estudiante y muestra por qué.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const sg = x => String(x).replace(/-/g, '−');
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const red = (n, d) => { const g = mcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
  const d1 = x => (R(x * 10) / 10).toFixed(1);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };
  // Una persona de palitos con los pies en (x, y).
  const persona = (K, x, y, cls = 'fa', s = 1) => K.c(x, y - 31 * s, 7 * s, cls) + K.l(x, y - 24 * s, x, y - 9 * s, 'la gr') +
    K.l(x, y - 9 * s, x - 7 * s, y, 'la') + K.l(x, y - 9 * s, x + 7 * s, y, 'la') + K.l(x - 9 * s, y - 19 * s, x + 9 * s, y - 19 * s, 'la');
  // Recta de lo a hi entre x0 y x1, con rótulo cada `cada` unidades. Devuelve el dibujo y la función X.
  const recta = (K, lo, hi, y, cada = 1, x0 = 24, x1 = 316) => {
    const X = v => x0 + (v - lo) * (x1 - x0) / (hi - lo);
    let h = K.l(x0 - 8, y, x1 + 8, y, 'gr');
    for (let v = lo; v <= hi + 1e-9; v++) h += K.l(X(v), y - 5, X(v), y + 5, (v - lo) % cada ? 'lm' : '') + ((v - lo) % cada ? '' : K.t(X(v), y + 22, sg(v), 's'));
    return { h, X };
  };
  // Tarjetas para tocar: dos o tres por fila (y es el centro).
  const sit2 = (n, y0, h = 48) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * (h + 10), w: 158, h }));
  const sit3 = (n, y0) => rango(n).map(i => ({ x: 62 + (i % 3) * 108, y: y0 + Math.floor(i / 3) * 56, w: 98, h: 46 }));
  const letra = t => (String(t).length > 11 ? 's' : String(t).length > 7 ? '' : 'b');
  // Balanza: brazo que gira `g` grados (positivo: baja la derecha) con un rótulo en cada plato.
  const balanza = (K, cx, cy, g, izq, der, ci = 'fa', cd = 'fg') => {
    const a = g * Math.PI / 180, L = 92, dx = L * Math.cos(a), dy = L * Math.sin(a), pl = [cx - dx, cy - dy], pr = [cx + dx, cy + dy];
    const plato = ([x, y], t, c) => K.l(x, y, x - 26, y + 34, 'lm') + K.l(x, y, x + 26, y + 34, 'lm') + K.r(x - 34, y + 34, 68, 8, c, 3) + K.t(x, y + 26, t, letra(t) === 'b' ? 'b' : 's');
    return K.p([[cx - 16, cy + 80], [cx + 16, cy + 80], [cx, cy]], 'fc') + K.l(pl[0], pl[1], pr[0], pr[1], 'la gr') + K.c(cx, cy, 5, 'fG') + plato(pl, izq, ci) + plato(pr, der, cd);
  };

  // ============================================================================== 1 · naturales y enteros
  // ¿Desde cuántas regaladas el resultado ya no es natural?  params { tiene, quien, cosa, max }   v { b }
  figura('rr-hasta-donde', {
    ini: () => ({ b: 0 }), manijas: p => [{ k: 'b', min: 0, max: p.max, paso: 1, et: `${p.cosa} que regala` }],
    ok: (v, p) => v.b === p.tiene, sol: p => ({ b: p.tiene }),
    texto: p => `$${p.tiene} - ${p.tiene} = 0$ y $0 \\notin \\mathbb{N}$`, alto: () => 232, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const b = R(v.b), q = p.tiene - b, lo = p.tiene - p.max, hi = p.tiene + 1;
      let h = persona(K, 40, 86, 'fg') + K.t(40, 106, p.quien, 's tm') + K.t(76, 26, `tenía ${p.tiene} ${p.cosa}`, 's tm', 'start');
      for (const i of rango(p.tiene)) h += K.r(78 + i * 24, 42, 18, 26, i < q ? 'fa' : 'fc d', 3);
      const { h: rr, X } = recta(K, lo, hi, 150, 2);
      h += rr + K.r(X(1) - 10, 137, X(hi) - X(1) + 20, 26, 'fn d', 13) + K.t(X(1) - 14, 144, 'ℕ', 'ta', 'end');
      const r = Math.max(lo, q), bien = b === p.tiene;
      return h + K.f(f, K.c(X(r), 150, 8, q >= 1 ? 'fa' : bien ? 'fo' : 'ff') + K.t(X(r), 126, `${p.tiene} − ${b} = ${sg(q)}`, bien ? 's to' : 's tf') +
        K.t(316, 106, q >= 1 ? 'sigue en ℕ' : 'fuera de ℕ', q >= 1 ? 's tm' : 's tf', 'end'));
    },
    lee: (v, p) => `$${p.tiene} - ${R(v.b)}$`,
    aviso: (v, p) => (v.b < p.tiene ? `Con ${v.b} todavía le quedan ${p.cosa}: el resultado sigue siendo natural.` : 'Con ese número ya se salió, pero antes hubo uno más pequeño: ¿qué pasa cuando no queda ninguna?'),
    bien: (v, p) => `${p.tiene} − ${p.tiene} = 0, y el 0 no está en ℕ = {1, 2, 3, …}.`,
  });

  // Contraejemplos de «restar naturales da un natural».  params { casos: [{ t, v }] }
  marca('rr-contraejemplos', {
    sitios: p => sit2(p.casos.length, 80), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 86 + Math.floor(i / 2) * 58, p.casos[i].t, 'b'),
    fondo: K => K.t(170, 22, 'La regla dice: «restar naturales da un natural».', 's tm') + K.t(170, 46, '¿Cuáles la desmienten?', 'b ta'),
    alto: p => 54 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].v < 1),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].v >= 1); return i >= 0 ? `${p.casos[i].t} = ${p.casos[i].v}, que sí es natural: no desmiente la regla.` : 'Falta alguna: una resta que da cero o menos también la desmiente.'; },
    bien: () => 'Cada una da cero o un negativo, y ninguno de los dos está en ℕ.', texto: p => p.casos.filter(c => c.v < 1).map(c => `${c.t} = ${sg(c.v)}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Dónde cae el resultado de cada operación.  params { ops, res, metas, fichas, mira, trampas, ok }
  rotula('rr-donde-cae', {
    slots: p => p.ops.map((_, i) => ({ x: 266, y: 34 + i * 52, w: 112, h: 38 })), alto: p => p.ops.length * 52 + 8,
    fondo: (K, p, f) => p.ops.map((o, i) => K.t(70, 40 + i * 52, o, 'b') + K.l(122, 34 + i * 52, 196, 34 + i * 52, 'lm d') + K.f(f, K.t(160, 28 + i * 52, `= ${p.res[i]}`, 's to'))).join(''),
  });

  // Tabla de cerradura: ¿la operación se queda dentro del conjunto?  params { metas (8), contra (8), fichas, mira, trampas, ok }
  rotula('rr-cerradura', {
    slots: () => rango(8).map(i => ({ x: 122 + (i % 4) * 60, y: 70 + Math.floor(i / 4) * 62, w: 50, h: 38 })), alto: () => 180,
    fondo(K, p, f) {
      let h = ['+', '−', '×', '÷'].map((o, j) => K.t(122 + j * 60, 32, o, 'b ta')).join('') + K.t(44, 78, 'ℕ', 'B ta') + K.t(44, 140, 'ℤ', 'B tg');
      h += K.l(80, 42, 330, 42, 'lm') + K.l(84, 40, 84, 170, 'lm');
      return h + K.f(f, p.contra.map((c, i) => (c ? K.t(122 + (i % 4) * 60, 104 + Math.floor(i / 4) * 62, c, 's tf') : '')).join(''));
    },
  });

  // La tabla de posiciones: diferencia de gol de cada equipo.  params { eq: [[nombre, gf, gc]], metas, fichas, mira, trampas, ok }
  rotula('rr-tabla-posiciones', {
    slots: p => p.eq.map((_, i) => ({ x: 286, y: 58 + i * 46, w: 64, h: 36 })), alto: p => 58 + p.eq.length * 46 - 12,
    fondo(K, p, f) {
      let h = K.t(14, 26, 'Equipo', 's tm', 'start') + K.t(112, 26, 'GF', 's tm') + K.t(152, 26, 'GC', 's tm') + K.t(286, 26, 'GF − GC', 's tm') + K.l(8, 34, 332, 34, 'lm');
      p.eq.forEach(([n, a, b], i) => {
        const y = 58 + i * 46;
        h += K.t(14, y + 5, n, '', 'start') + K.t(112, y + 6, a, 'b') + K.t(152, y + 6, b, 'b') + K.f(f, K.t(208, y + 5, `${a} − ${b}`, 's to'));
      });
      return h;
    },
  });

  // Cuántos enteros hay entre dos.  params { a, b, max }   v { k }
  figura('rr-entre-enteros', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'enteros que hay entre los dos' }],
    ok: (v, p) => v.k === p.b - p.a - 1, sol: p => ({ k: p.b - p.a - 1 }),
    texto: p => `entre $${p.a}$ y $${p.b}$ hay $${p.b - p.a - 1}$ enteros`, alto: () => 198, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const { h: rr, X } = recta(K, p.a - 2, p.b + 2, 80), k = R(v.k), n = p.b - p.a - 1;
      let h = rr + K.c(X(p.a), 80, 9, 'fg') + K.c(X(p.b), 80, 9, 'fg') + K.t(170, 30, `de ${sg(p.a)} a ${sg(p.b)}, sin contarlos a ellos`, 's tm');
      for (const i of rango(n)) h += K.f(f * (n + 1) - i, K.c(X(p.a + 1 + i), 80, 6, 'fo') + K.t(X(p.a + 1 + i), 60, i + 1, 's to'));
      return h + K.f(f * 2 - 1, K.t(170, 134, k === n ? `son ${n}: dijiste ${k}` : `son ${n}, no ${k}`, k === n ? 'to' : 'tf'));
    },
    lee: v => `$${R(v.k)} \\text{ enteros}$`,
    aviso(v, p) {
      const n = p.b - p.a - 1;
      return v.k === n + 2 ? 'Contaste también los dos extremos: «entre» no los incluye.' : v.k === n + 1 ? 'Sobra uno: contaste uno de los extremos.'
        : v.k === n - 1 && p.a < 0 && p.b > 0 ? '¿Contaste el 0? También es un entero.' : v.k < n ? 'Te faltan: cuéntalos de uno en uno sobre la recta.' : 'Contaste de más: los extremos no van.';
    },
    bien: (v, p) => `De ${sg(p.a + 1)} a ${sg(p.b - 1)} hay ${v.k} enteros.`,
  });

  // El borde izquierdo de la recta tiene que alcanzar todos los resultados.  params { ops: [[a, b]] }   v { k }
  const resta = p => p.ops.map(([a, b]) => a - b);
  figura('rr-borde-recta', {
    ini: () => ({ k: 0 }), alto: () => 176, ms: 1600, pie: 'Arrastra el borde.',
    manijas: () => [{ k: 'k', min: -10, max: 0, paso: 1, rot: v => sg(R(v.k)), en: v => [20 + (v.k + 10) * 15, 66], de: x => (x - 20) / 15 - 10 }],
    ok: (v, p) => v.k === Math.min(...resta(p)), sol: p => ({ k: Math.min(...resta(p)) }),
    texto: p => `${p.ops.map(([a, b]) => `$${a} - ${b} = ${a - b}$`).join(', ')}: el borde va en $${Math.min(...resta(p))}$`,
    dib(v, K, p, f) {
      const X = x => 20 + (x + 10) * 15, k = R(v.k), m = Math.min(...resta(p));
      let h = K.t(170, 24, `las restas: ${p.ops.map(([a, b]) => `${a} − ${b}`).join(',  ')}`, 'ta');
      h += K.l(X(-10), 110, X(k), 110, 'lm d') + K.l(X(k), 110, X(10) + 6, 110, 'gr');
      for (let x = -10; x <= 10; x++) h += K.l(X(x), 105, X(x), 115, x < k ? 'lm' : '') + (x % 2 ? '' : K.t(X(x), 134, sg(x), 's'));
      h += K.l(X(k), 82, X(k), 122, 'la gr');
      return h + K.f(f, resta(p).map(r => K.c(X(r), 110, 7, r < k ? 'ff' : 'fo') + K.t(X(r), 96, sg(r), 's')).join('') +
        K.t(170, 162, k === m ? 'todos caen en la recta' : k > m ? 'un resultado se cae por la izquierda' : 'sobra recta a la izquierda', k === m ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.k > Math.min(...resta(p)) ? 'Algún resultado se cae por la izquierda: corre más el borde.' : 'Corriste el borde de más: debe quedar justo en el resultado más pequeño.'),
    bien: (v, p) => `El menor resultado es ${sg(Math.min(...resta(p)))}: hasta ahí debe llegar la recta.`,
  });

  // En movimiento: la bola rueda hasta el entero pedido.  params { tiros: [{ q, m, mas, menos, c }] }
  tiros('rr-tiro-frontera', {
    perilla: () => ({ et: 'Entero', min: -12, max: 12, lee: v => sg(v) }), meta: t => t.m, alto: 140, ms: 1600,
    dib(t, v, K, p, f) {
      const X = x => 22 + (x + 12) * 296 / 24, w = (v || 0) * f;
      let h = K.l(14, 96, 326, 96, 'gr') + K.r(X(1) - 8, 84, X(12) - X(1) + 16, 24, 'fn d', 12) + K.t(X(12), 76, 'ℕ', 'ta', 'end');
      for (let x = -12; x <= 12; x++) h += K.l(X(x), 91, X(x), 101, x % 3 ? 'lm' : '') + (x % 3 ? '' : K.t(X(x), 122, sg(x), 's'));
      h += K.c(X(w), 96 - Math.abs(Math.sin(w * Math.PI)) * 14 - 8, 8, f >= 1 ? (v === t.m ? 'fo' : 'ff') : 'fG');
      return h + K.f(f >= 1 ? 1 : 0, K.t(X(v || 0), 54, sg(v || 0), 'b'));
    },
    falla: (t, v) => (v > t.m ? t.mas : t.menos), cuenta: t => t.c, pie: 'Estira hasta el entero y suelta.',
  });

  // ============================================================================== 2 · racionales
  // Repartir panelas: cuánto le toca a cada uno.  params { n, d, cosa, quien }   v { k } en partes de 1/d
  const tope = p => p.d * (Math.ceil(p.n / p.d) + 1);
  figura('rr-reparte-panelas', {
    ini: () => ({ k: 0 }), alto: () => 210, ms: 1800, pie: 'Arrastra el punto.',
    manijas: p => [{ k: 'k', min: 0, max: tope(p), paso: 1, en: v => [24 + v.k * 292 / tope(p), 150], de: x => (x - 24) * tope(p) / 292 }],
    ok: (v, p) => v.k === p.n, sol: p => ({ k: p.n }),
    texto: p => `$${p.n} \\div ${p.d} = \\tfrac{${p.n}}{${p.d}}$ para cada uno`,
    dib(v, K, p, f) {
      const T = tope(p), X = k => 24 + k * 292 / T, k = R(v.k), w = 36;
      let h = '';
      for (const i of rango(p.n)) {
        const x = 170 + (i - (p.n - 1) / 2) * (w + 8);
        h += K.r(x - w / 2, 18, w, 22, 'fg', 4);
        if (f > 0) for (let j = 1; j < p.d; j++) h += K.f(f * 2, K.l(x - w / 2 + j * w / p.d, 18, x - w / 2 + j * w / p.d, 40, 'la'));
      }
      for (const i of rango(p.d)) h += persona(K, 170 + (i - (p.d - 1) / 2) * 64, 106, i % 2 ? 'fa' : 'fo');
      h += K.l(16, 150, 324, 150, 'gr');
      for (let i = 0; i <= T; i++) h += i % p.d ? K.l(X(i), 145, X(i), 155, 'lm') : K.l(X(i), 140, X(i), 160, '') + K.t(X(i), 178, i / p.d, 's');
      return h + K.f(f * 2 - 1, K.t(170, 200, k === p.n ? `${p.n} pedazos de 1/${p.d}: ${p.n}/${p.d} para cada uno` : `${k}/${p.d} cada uno: ${k * p.d > p.n * p.d ? 'no alcanza' : 'no es el reparto'}`, k === p.n ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\tfrac{${R(v.k)}}{${p.d}} \\text{ para cada uno}$`,
    aviso: (v, p) => (v.k === Math.floor(p.n / p.d) * p.d && v.k < p.n ? `Eso es solo la parte entera: las ${p.cosa} que sobran también se parten.` : v.k > p.n ? `Así se reparten más ${p.cosa} de las que hay.` : `Sobran pedazos de ${p.cosa} sin repartir.`),
    bien: (v, p) => `Cada ${p.cosa.slice(0, -1)} se parte en ${p.d}: son ${p.n} pedazos de 1/${p.d} para cada uno.`,
  });

  // La lupa: el punto justo en la mitad de dos fracciones.  params { a, b (= a + 1), q, c }   v { k }
  figura('rr-lupa-mitad', {
    ini: () => ({ k: 0 }), alto: () => 196, ms: 1600, pie: 'Arrastra el punto dentro de la lupa.',
    manijas: p => [{ k: 'k', min: 0, max: p.c, paso: 1, en: v => [34 + v.k * 272 / p.c, 122], de: x => (x - 34) * p.c / 272 }],
    ok: (v, p) => 2 * v.k === p.c, sol: p => ({ k: p.c / 2 }),
    texto: p => `$\\tfrac{${p.a}}{${p.q}} = \\tfrac{${p.a * p.c}}{${p.q * p.c}}$, $\\tfrac{${p.b}}{${p.q}} = \\tfrac{${p.b * p.c}}{${p.q * p.c}}$; en la mitad: $\\tfrac{${p.a * p.c + p.c / 2}}{${p.q * p.c}}$`,
    dib(v, K, p, f) {
      const T = x => 24 + x * 292, k = R(v.k), Z = i => 34 + i * 272 / p.c;
      let h = K.l(16, 36, 324, 36, 'gr') + K.t(T(0), 22, '0', 's') + K.t(T(1), 22, '1', 's');
      for (let i = 1; i < p.q; i++) h += K.l(T(i / p.q), 31, T(i / p.q), 41, 'lm');
      h += K.l(T(p.a / p.q), 36, T(p.b / p.q), 36, 'la gr') + K.l(T(p.a / p.q), 40, 26, 88, 'lm d') + K.l(T(p.b / p.q), 40, 314, 88, 'lm d');
      h += K.r(20, 88, 300, 66, 'fc', 10) + K.l(30, 122, 310, 122, 'gr');
      for (let i = 0; i <= p.c; i++) h += K.l(Z(i), i % p.c ? 117 : 110, Z(i), i % p.c ? 127 : 134, i % p.c ? 'lm' : '');
      h += K.t(Z(0), 148, `${p.a}/${p.q}`, 's ta') + K.t(Z(p.c), 148, `${p.b}/${p.q}`, 's ta') + K.t(170, 104, `lupa: cada rayita vale 1/${p.q * p.c}`, 's tm');
      const n = p.a * p.c + k;
      return h + K.f(f, K.t(170, 178, `el punto es ${n}/${p.q * p.c}${mcd(n, p.q * p.c) > 1 ? ` = ${red(n, p.q * p.c)}` : ''}`, 2 * k === p.c ? 'to' : 'tf') +
        K.c(T(n / (p.q * p.c)), 36, 6, 2 * k === p.c ? 'fo' : 'ff'));
    },
    lee: (v, p) => `$\\tfrac{${p.a * p.c + R(v.k)}}{${p.q * p.c}}$`,
    aviso: (v, p) => (v.k === 0 || v.k === p.c ? 'Ese es uno de los bordes: el punto tiene que quedar entre los dos.' : 2 * v.k < p.c ? 'Quedó más cerca del borde izquierdo: la mitad está a la misma distancia de los dos.' : 'Quedó más cerca del borde derecho: la mitad está a la misma distancia de los dos.'),
    bien: (v, p) => `Hay ${p.c / 2} rayitas a cada lado: es la mitad entre ${p.a}/${p.q} y ${p.b}/${p.q}.`,
  });

  // Tocar las fracciones que caen entre dos.  params { lo: [n, d], hi: [n, d], fichas: ['2/5', …] }
  const par = s => s.split('/').map(Number);
  const entre = (s, p) => { const [n, d] = par(s); return n * p.lo[1] > p.lo[0] * d && n * p.hi[1] < p.hi[0] * d; };
  marca('rr-entre-dos', {
    sitios: p => sit3(p.fichas.length, 70), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 77 + Math.floor(i / 3) * 56, p.fichas[i], 'b'),
    fondo: (K, p) => K.t(170, 24, `¿cuáles quedan entre ${p.lo.join('/')} y ${p.hi.join('/')}?`, 'b ta') + K.t(170, 44, 'sin tocar los bordes', 's tm'), alto: p => 42 + Math.ceil(p.fichas.length / 3) * 56,
    sol: p => rango(p.fichas.length).filter(i => entre(p.fichas[i], p)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !entre(p.fichas[k], p)); return i >= 0 ? `${p.fichas[i]} queda por fuera: compárala con ${p.lo.join('/')} y con ${p.hi.join('/')} usando un mismo denominador.` : 'Falta alguna: pasa todas a un mismo denominador y compara.'; },
    bien: () => 'Entre dos fracciones distintas caben muchas otras.', texto: p => p.fichas.filter(s => entre(s, p)).join(', '), pie: 'Toca todas las que cumplen.',
  });

  // Tocar los números racionales.  params { casos: [{ t, q: 1 | 0, r }] }
  marca('rr-cazar-racionales', {
    sitios: p => sit2(p.casos.length, 64), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 70 + Math.floor(i / 2) * 58, p.casos[i].t, letra(p.casos[i].t)),
    fondo: K => K.t(170, 24, '¿cuáles son racionales?', 'b ta'), alto: p => 38 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && p.casos[k].q); return `Falta uno: ${p.casos[j].r}`; },
    bien: () => 'Racional: se puede escribir como entero sobre entero, sin cero abajo.', texto: p => p.casos.filter(c => c.q).map(c => c.t).join('; '), pie: 'Toca todos los que cumplen.',
  });

  // ¿El decimal termina o se repite? Lo decide el denominador ya simplificado.  params { fr, fx, dec, metas, fichas, mira, trampas, ok }
  rotula('rr-acaba-repite', {
    slots: p => p.fr.map((_, i) => ({ x: 132, y: 34 + i * 52, w: 112, h: 38 })), alto: p => p.fr.length * 52 + 8,
    fondo: (K, p, f) => p.fr.map(([n, d], i) => K.t(40, 41 + i * 52, `${n}/${d}`, 'b') + K.f(f, K.t(198, 30 + i * 52, p.fx[i], 's tm', 'start') + K.t(198, 48 + i * 52, p.dec[i], 's to', 'start'))).join(''),
  });

  // De periódico puro a fracción: 100x − x.  params { cien, x, metas: [coeficiente, número, fracción], fichas, mira, trampas, ok }
  const columna = (K, y, izq, ent, dec, f, cls = 'b') => K.t(96, y, izq, cls, 'end') + K.t(150, y, ent, cls, 'end') + K.t(150, y, dec, cls, 'start') + K.f(f, K.l(156, y - 6, 150 + dec.length * 10, y - 6, 'lo gr'));
  rotula('rr-generatriz-pura', {
    slots: () => [{ x: 70, y: 116, w: 62, h: 38 }, { x: 186, y: 116, w: 62, h: 38 }, { x: 132, y: 166, w: 76, h: 38 }], alto: () => 190,
    fondo(K, p, f) {
      const [e1, c1] = p.cien.split('.'), [e2, c2] = p.x.split('.');
      let h = columna(K, 30, '100x =', e1, `.${c1}`, f) + columna(K, 64, 'x =', e2, `.${c2}`, f) + K.t(42, 64, '−', 'b') + K.l(40, 78, 300, 78, 'la');
      h += K.t(118, 122, 'x =', 'b') + K.t(76, 172, 'x =', 'b');
      return h + K.f(f, K.t(318, 48, 'las colas', 's to', 'end') + K.t(318, 64, 'se cancelan', 's to', 'end'));
    },
  });
  // De periódico mixto a fracción: 100x − 10x.  params { cien, diez, metas: [coeficiente, número, fracción], fichas, mira, trampas, ok }
  rotula('rr-generatriz-mixta', {
    slots: () => [{ x: 70, y: 116, w: 62, h: 38 }, { x: 186, y: 116, w: 62, h: 38 }, { x: 132, y: 166, w: 76, h: 38 }], alto: () => 190,
    fondo(K, p, f) {
      const [e1, c1] = p.cien.split('.'), [e2, c2] = p.diez.split('.');
      let h = columna(K, 30, '100x =', e1, `.${c1}`, f) + columna(K, 64, '10x =', e2, `.${c2}`, f) + K.t(36, 64, '−', 'b') + K.l(34, 78, 300, 78, 'la');
      h += K.t(118, 122, 'x =', 'b') + K.t(76, 172, 'x =', 'b');
      return h + K.f(f, K.t(318, 48, 'las colas', 's to', 'end') + K.t(318, 64, 'se cancelan', 's to', 'end'));
    },
  });

  // En movimiento: la ronda de los restos.  params { tiros: [{ q, n, d, c }] }
  const restos = t => { const r = [t.n % t.d]; for (let i = 0; i < 12; i++) r.push((10 * r.at(-1)) % t.d); return r; };
  const periodo = t => { const r = restos(t); return r.indexOf(r[0], 1); };
  tiros('rr-tiro-restos', {
    perilla: () => ({ et: 'Cifras del período', min: 0, max: 10, lee: v => `${v} ${v === 1 ? 'cifra' : 'cifras'}` }), meta: periodo, alto: 180, ms: 1900,
    dib(t, v, K, p, f) {
      const r = restos(t), cx = 96, cy = 96, A = j => K.at(cx, cy, 64, 90 - j * 360 / t.d), n = Math.floor((v || 0) * f + 1e-9);
      let h = K.arc(cx, cy, 64, 0, 360, 'lm') + K.t(cx, cy + 6, `resto ÷ ${t.d}`, 's tm');
      for (const j of rango(t.d)) { const [x, y] = A(j); h += K.c(x, y, 3, 'fM'); }
      for (const i of rango(n)) { const [x1, y1] = A(r[i]), [x2, y2] = A(r[i + 1]); h += K.ar(x1, y1, x2, y2, f >= 1 && v === periodo(t) ? 'lo' : 'lg'); }
      const rot = new Set(); for (const i of rango(Math.min(n, 7) + 1)) { const [x, y] = A(r[i]), [lx, ly] = K.at(cx, cy, 80, 90 - r[i] * 360 / t.d); h += K.c(x, y, 5, i ? 'fg' : 'fG') + (rot.has(r[i]) ? '' : K.t(lx, ly + 4, r[i], 's')); rot.add(r[i]); }
      const cif = r.slice(0, n).map(x => Math.floor(10 * x / t.d)).join('');
      h += K.t(196, 40, `${t.n} ÷ ${t.d}`, 'b ta', 'start') + K.t(196, 76, `0.${cif}${n ? '' : '…'}`, 'b', 'start');
      return h + K.f(f >= 1 ? 1 : 0, K.t(196, 120, v === periodo(t) ? 'volvió al resto' : r[n] === r[0] ? 'volvió antes' : 'aún no vuelve', v === periodo(t) ? 's to' : 's tf', 'start') + K.t(196, 138, v === periodo(t) ? 'del principio' : '', 's to', 'start'));
    },
    falla: (t, v) => (v < periodo(t) ? 'Todavía no vuelve al resto del principio: faltan cifras.' : 'El resto del principio ya había vuelto antes: el período es más corto.'),
    cuenta: t => t.c, pie: 'Estira hasta cuántas cifras se repiten y suelta.',
  });

  // ============================================================================== 3 · irracionales y reales
  // El cuadrado sobre la diagonal.  params { s, max }   v { a }
  figura('rr-baldosa-diagonal', {
    ini: () => ({ a: 0 }), manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: 'baldosas dentro del cuadrado inclinado' }],
    ok: (v, p) => v.a === 2 * p.s * p.s, sol: p => ({ a: 2 * p.s * p.s }),
    texto: p => `área $= ${2 * p.s * p.s}$ baldosas, así que su lado mide $\\sqrt{${2 * p.s * p.s}}$`, alto: () => 212, ms: 1700, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const n = 2 * p.s, u = 128 / n, x0 = 24, y0 = 18, M = [[x0 + 64, y0], [x0 + 128, y0 + 64], [x0 + 64, y0 + 128], [x0, y0 + 64]];
      let h = K.r(x0, y0, 128, 128, 'fc', 2);
      for (let i = 1; i < n; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + 128, 'lr') + K.l(x0, y0 + i * u, x0 + 128, y0 + i * u, 'lr');
      if (f > 0) M.forEach((P, i) => { h += K.f(f * 4 - i, K.p([P, M[(i + 1) % 4], [x0 + 64, y0 + 64]], i % 2 ? 'fg' : 'fa')); });
      h += K.p(M, 'fn') + K.pl([...M, M[0]], 'la gr') + K.l(x0, y0 + 64, x0 + 64, y0, 'lf gr');
      h += K.t(170, 40, `cada baldosa mide 1 × 1`, 's tm', 'start') + K.t(170, 60, `el lado inclinado`, 's tm', 'start') + K.t(170, 76, `es la diagonal de un`, 's tm', 'start') + K.t(170, 92, `cuadrado de ${p.s} × ${p.s}`, 's tm', 'start');
      return h + K.f(f * 2 - 1, K.t(170, 116, `4 mitades de ${p.s} × ${p.s} = ${2 * p.s * p.s}`, R(v.a) === 2 * p.s * p.s ? 'to' : 'tf', 'start') + K.t(170, 138, `dijiste ${R(v.a)}`, 's tm', 'start'));
    },
    lee: v => `$\\text{área} = ${R(v.a)}$`,
    aviso: (v, p) => (v.a === 4 * p.s * p.s ? 'Ese es el cuadro grande completo: al inclinado le faltan las cuatro esquinas.' : v.a === p.s * p.s ? 'Esa es el área de un solo cuadrado de la esquina: el inclinado tiene cuatro mitades de ellos.' : 'Cuenta las baldosas enteras de adentro y junta las medias de a dos.'),
    bien: (v, p) => `Son 4 mitades de ${p.s * p.s}: ${v.a} baldosas. Su lado es √${v.a}.`,
  });

  // Acorralar una raíz entre dos décimas.  params { n, lo }   v { a, b }
  const dec = (n) => Math.floor(10 * Math.sqrt(n) + 1e-9);
  figura('rr-acota-raiz', {
    ini: p => ({ a: p.lo, b: p.lo + 1 }), alto: () => 196, ms: 1500, pie: 'Arrastra las dos marcas.',
    manijas: p => [{ k: 'a', min: p.lo, max: p.lo + 1, paso: 0.1, rot: v => d1(v.a), en: v => [30 + (v.a - p.lo) * 280, 64], de: x => p.lo + (x - 30) / 280 },
      { k: 'b', min: p.lo, max: p.lo + 1, paso: 0.1, rot: v => d1(v.b), en: v => [30 + (v.b - p.lo) * 280, 136], de: x => p.lo + (x - 30) / 280 }],
    ok: (v, p) => R(v.a * 10) === dec(p.n) && R(v.b * 10) === dec(p.n) + 1, sol: p => ({ a: dec(p.n) / 10, b: (dec(p.n) + 1) / 10 }),
    texto: p => { const a = dec(p.n); return `$${d1(a / 10)}^2 = ${(a * a / 100).toFixed(2)} < ${p.n} < ${((a + 1) * (a + 1) / 100).toFixed(2)} = ${d1((a + 1) / 10)}^2$`; },
    dib(v, K, p, f) {
      const X = t => 30 + (t - p.lo) * 280, ia = R(v.a * 10), ib = R(v.b * 10), A = dec(p.n);
      let h = K.l(22, 100, 318, 100, 'gr') + K.t(170, 22, `¿entre qué décimas está √${p.n}?`, 'ta');
      for (let i = 0; i <= 10; i++) h += K.l(X(p.lo + i / 10), 95, X(p.lo + i / 10), 105, i % 5 ? 'lm' : '') + (i % 2 ? '' : K.t(X(p.lo + i / 10), 120, d1(p.lo + i / 10), 's'));
      if (ia < ib) h += K.r(X(ia / 10), 92, X(ib / 10) - X(ia / 10), 16, 'fa', 3);
      const bien = ia === A && ib === A + 1;
      return h + K.f(f, K.t(X(ia / 10), 40, `${d1(ia / 10)}² = ${(ia * ia / 100).toFixed(2)}`, 's', ia > 160 ? 'end' : 'start') + K.t(X(ib / 10), 166, `${d1(ib / 10)}² = ${(ib * ib / 100).toFixed(2)}`, 's', ib > 160 ? 'end' : 'start') +
        K.c(X(Math.sqrt(p.n)), 100, 6, 'fG') + K.t(318, 190, bien ? `${p.n} quedó encerrado` : `revisa las dos marcas`, bien ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${d1(v.a)} \\text{ y } ${d1(v.b)}$`,
    aviso(v, p) {
      const ia = R(v.a * 10), ib = R(v.b * 10), A = dec(p.n);
      if (ia >= ib) return 'La marca de arriba va a la izquierda de la de abajo.';
      if (ia * ia > 100 * p.n) return `${d1(ia / 10)}² = ${(ia * ia / 100).toFixed(2)} ya pasa de ${p.n}: la raíz está más a la izquierda.`;
      if (ib * ib < 100 * p.n) return `${d1(ib / 10)}² = ${(ib * ib / 100).toFixed(2)} no alcanza ${p.n}: la raíz está más a la derecha.`;
      return ia < A || ib > A + 1 ? 'La raíz está entre las dos, pero se pide encerrarla entre dos décimas seguidas.' : 'Revisa las dos marcas.';
    },
    bien: (v, p) => `${d1(v.a)}² < ${p.n} < ${d1(v.b)}²: √${p.n} está entre ${d1(v.a)} y ${d1(v.b)}.`,
  });

  // La regla del carpintero: la diagonal de un mueble cuadrado.  params { lado, lo, hi }   v { c }
  const diag = p => R(p.lado * Math.SQRT2);
  figura('rr-regla-carpintero', {
    ini: p => ({ c: p.lo }), manijas: p => [{ k: 'c', min: p.lo, max: p.hi, paso: 1, et: 'centímetros de cinta' }],
    ok: (v, p) => v.c === diag(p), sol: p => ({ c: diag(p) }),
    texto: p => `$${p.lado} \\cdot 1.4142 \\approx ${(p.lado * 1.4142).toFixed(2)}$, unos $${diag(p)}$ cm`, alto: () => 226, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const c = R(v.c), x0 = 92, y0 = 22, L = 130, D = L * Math.SQRT2, t = Math.min(1.2, c / (p.lado * Math.SQRT2));
      let h = persona(K, 40, 156, 'fg') + K.r(x0, y0, L, L, 'fn', 2) + K.r(x0 - 4, y0 - 4, L + 8, L + 8, 'fn', 4) + K.cota(x0, y0 + L + 14, x0 + L, y0 + L + 14, `${p.lado} cm`);
      h += K.l(x0, y0 + L, x0 + L, y0, 'lm d');
      const e = D * t * (f > 0 ? f : 0);
      h += K.l(x0, y0 + L, x0 + e / Math.SQRT2, y0 + L - e / Math.SQRT2, 'lg gr') + K.t(244, 44, `cinta: ${c} cm`, 'ta', 'start');
      return h + K.f(f * 2 - 1, K.t(244, 72, c === diag(p) ? 'llega justo' : c > diag(p) ? 'se pasa' : 'no alcanza', c === diag(p) ? 'to' : 'tf', 'start') + K.t(244, 94, `${p.lado} × 1.414…`, 's tm', 'start') + K.t(244, 112, `≈ ${(p.lado * 1.4142).toFixed(2)}`, 's tm', 'start'));
    },
    lee: v => `$${R(v.c)} \\text{ cm}$`,
    aviso: (v, p) => (v.c === R(p.lado * 1.4) && v.c !== diag(p) ? 'Con √2 ≈ 1.4 te quedas corto: usa una cifra más, 1.41, o mejor 1.414.' : v.c < diag(p) ? 'La cinta quedó corta: la diagonal mide el lado por 1.414…' : 'La cinta quedó larga: la diagonal mide el lado por 1.414…, no por 1.5.'),
    bien: (v, p) => `${p.lado} × 1.4142 ≈ ${(p.lado * 1.4142).toFixed(2)}: al centímetro, ${v.c} cm.`,
  });

  // El conjunto más pequeño donde vive cada número.  params { nums, por, metas, fichas, mira, trampas, ok }
  rotula('rr-clasifica', {
    slots: p => p.nums.map((_, i) => ({ x: 38 + i * 66, y: 88, w: 56, h: 38 })), alto: () => 150,
    fondo: (K, p, f) => p.nums.map((n, i) => K.t(38 + i * 66, 40, n, 'b') + K.l(38 + i * 66, 50, 38 + i * 66, 64, 'lm') + K.f(f, K.t(38 + i * 66, 134, p.por[i], 's to'))).join(''),
  });

  // Tocar los irracionales.  params { casos: [{ t, q: 1 | 0, r }] }   (q = 1: irracional)
  marca('rr-irracionales', {
    sitios: p => sit2(p.casos.length, 64), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 70 + Math.floor(i / 2) * 58, p.casos[i].t, letra(p.casos[i].t)),
    fondo: K => K.t(170, 24, '¿cuáles son irracionales?', 'b ta'), alto: p => 38 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && p.casos[k].q); return `Falta uno: ${p.casos[j].r}`; },
    bien: () => 'Irracional: su decimal no termina y no tiene período; no es ninguna fracción.', texto: p => p.casos.filter(c => c.q).map(c => c.t).join('; '), pie: 'Toca todos los que cumplen.',
  });

  // Llevar el número a su casa en la familia de conjuntos.  params { n, zona: 'N' | 'Z' | 'Q' | 'I', por }   v { g }
  const CASA = ['Q', 'Q', 'Z', 'Z', 'N', 'N', 'N', 'N', 'Z', 'Z', 'Q', 'Q', 'I', 'I', 'I', 'I'], NOM = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', I: '𝕀' }, NIV = { N: 0, Z: 1, Q: 2 };
  figura('rr-casa-numero', {
    ini: p => ({ g: p.zona === 'Q' ? 15 : 0 }), alto: () => 190, ms: 1300, pie: 'Arrastra la ficha.',
    manijas: () => [{ k: 'g', min: 0, max: 15, paso: 1, en: v => [24 + v.g * 19.5, 98], de: x => (x - 24) / 19.5 }],
    ok: (v, p) => CASA[v.g] === p.zona, sol: p => ({ g: CASA.indexOf(p.zona) }),
    texto: p => `${p.por}: vive en $${{ N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', I: '\\mathbb{I}' }[p.zona]}$`,
    dib(v, K, p, f) {
      const X = g => 24 + g * 19.5, c = CASA[R(v.g)];
      let h = K.r(8, 14, 324, 140, 'fc', 10) + K.t(18, 27, 'ℝ', 's ta', 'start');
      h += K.r(X(0) - 10, 30, X(11) - X(0) + 20, 118, 'fn', 10) + K.t(X(0) - 6, 46, 'ℚ', 'ta', 'start');
      h += K.r(X(2) - 9, 44, X(9) - X(2) + 18, 92, 'fn', 10) + K.t(X(2) - 4, 60, 'ℤ', 'ta', 'start');
      h += K.r(X(4) - 8, 62, X(7) - X(4) + 16, 64, 'fg', 10) + K.t(X(4) - 2, 78, 'ℕ', 'ta', 'start');
      h += K.r(X(12) - 9, 30, X(15) - X(12) + 18, 118, 'fa', 10) + K.t(X(12) - 4, 46, '𝕀', 'ta', 'start');
      h += K.t(170, 172, `¿dónde vive ${p.n}?`, f > 0 ? 's tm' : 'ta');
      return h + K.f(f, K.t(170, 140, `${p.por}`, c === p.zona ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${p.n} en }${{ N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', I: '\\mathbb{I}' }[CASA[R(v.g)]]}$`,
    aviso(v, p) {
      const c = CASA[v.g];
      if (p.zona !== 'I' && c === 'I') return `${p.n} sí se puede escribir como fracción: ${p.por}.`;
      if (p.zona === 'I') return `${p.n} no se puede escribir como fracción: va con los irracionales.`;
      return NIV[c] > NIV[p.zona] ? 'Ahí también vive, pero se pide el conjunto más pequeño que lo contiene.' : `Ese conjunto le queda chico: ${p.por}.`;
    },
    bien: (v, p) => `${p.por}: su casa es ${NOM[p.zona]}.`,
  });

  // Una vuelta de la rueda: la marca cae en π por el diámetro.  params { d, max }   v { k }
  figura('rr-rueda-pi', {
    ini: () => ({ k: 0 }), alto: () => 196, ms: 2200, pie: 'Arrastra la bandera.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 0.1, rot: v => d1(v.k), en: v => [24 + v.k * 292 / p.max, 176], de: x => (x - 24) * p.max / 292 }],
    ok: (v, p) => R(v.k * 10) === R(p.d * Math.PI * 10), sol: p => ({ k: R(p.d * Math.PI * 10) / 10 }),
    texto: p => `una vuelta $= \\pi \\cdot ${p.d} \\approx ${(p.d * Math.PI).toFixed(2)}$`,
    dib(v, K, p, f) {
      const u = 292 / p.max, X = t => 24 + t * u, r = p.d / 2 * u, L = p.d * Math.PI, g = L * f, cx = X(g), cy = 140 - r, ang = -90 - g / (p.d / 2) * 180 / Math.PI;
      let h = K.l(16, 140, 324, 140, 'gr');
      for (let i = 0; i <= p.max; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 160, i, 's');
      h += K.l(X(v.k), 140, X(v.k), 120, 'la') + K.p([[X(v.k), 120], [X(v.k) + 12, 125], [X(v.k), 130]], 'fg');
      if (f > 0) h += K.l(X(0), 140, cx, 140, 'lo gr');
      h += K.c(cx, cy, r, 'fc') + K.l(cx, cy, ...K.at(cx, cy, r, ang), 'la') + K.c(...K.at(cx, cy, r, ang), 4, 'fF') + K.t(170, 24, `rueda de diámetro ${p.d}`, 's tm');
      return h + K.f(f * 2 - 1, K.t(250, 54, `una vuelta ≈ ${L.toFixed(2)}`, R(v.k * 10) === R(L * 10) ? 'to' : 'tf'));
    },
    lee: v => `$${d1(v.k)}$`,
    aviso: (v, p) => (R(v.k * 10) === R(p.d * 3.1 * 10) && R(v.k * 10) !== R(p.d * Math.PI * 10) ? 'Con π ≈ 3.1 la bandera queda corta: π = 3.14159…' : R(v.k * 10) === 30 * p.d ? 'Tres diámetros no alcanzan: la vuelta mide un poco más de tres.' : R(v.k * 10) < R(p.d * Math.PI * 10) ? 'La bandera quedó antes de donde cae la marca: la vuelta mide π veces el diámetro.' : 'La bandera quedó después de donde cae la marca: la vuelta mide π veces el diámetro.'),
    bien: (v, p) => `π × ${p.d} ≈ ${(p.d * Math.PI).toFixed(2)}: a la décima, ${d1(v.k)}.`,
  });

  // En movimiento: el dardo cae en el entero de abajo de una raíz.  params { tiros: [{ q, n, c }] }
  const piso = t => Math.floor(Math.sqrt(t.n) + 1e-9);
  tiros('rr-tiro-raiz', {
    perilla: () => ({ et: 'Entero', min: 0, max: 12, lee: v => `${v}` }), meta: piso, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = x => 22 + x * 296 / 12, w = (v || 0) * f;
      let h = K.l(14, 104, 326, 104, 'gr');
      for (let x = 0; x <= 12; x++) h += K.l(X(x), 98, X(x), 110, '') + K.t(X(x), 128, x, 's');
      h += K.p([[X(w) - 6, 104 - 26 - Math.sin(f * Math.PI) * 40], [X(w) + 6, 104 - 26 - Math.sin(f * Math.PI) * 40], [X(w), 96 - Math.sin(f * Math.PI) * 40]], f >= 1 ? (v === piso(t) ? 'fo' : 'ff') : 'fG');
      return h + K.f(f >= 1 ? 1 : 0, K.t(170, 30, `${v}² = ${(v || 0) ** 2}  y  ${(v || 0) + 1}² = ${((v || 0) + 1) ** 2}`, v === piso(t) ? 'to' : 'tf'));
    },
    falla: (t, v) => (v * v > t.n ? `${v}² = ${v * v} ya pasa de ${t.n}: es un entero más pequeño.` : `Todavía cabe uno más: ${v + 1}² = ${(v + 1) ** 2} no pasa de ${t.n}.`),
    cuenta: t => t.c, pie: 'Estira hasta el entero y suelta.',
  });

  // ============================================================================== 4 · propiedades como atajos
  // Partir un rectángulo en una decena y lo que sobra.  params { a, b }   v { c }
  const dz = p => 10 * Math.floor(p.b / 10);
  figura('rr-rectangulo-parte', {
    ini: () => ({ c: 1 }), alto: () => 188, ms: 1500, pie: 'Arrastra el corte.',
    manijas: p => [{ k: 'c', min: 1, max: p.b - 1, paso: 1, rot: v => R(v.c), en: v => [20 + v.c * 300 / p.b, 128], de: x => (x - 20) * p.b / 300 }],
    ok: (v, p) => v.c === dz(p) || p.b - v.c === dz(p), sol: p => ({ c: dz(p) }),
    texto: p => `$${p.a} \\cdot ${p.b} = ${p.a} \\cdot ${dz(p)} + ${p.a} \\cdot ${p.b - dz(p)} = ${p.a * dz(p)} + ${p.a * (p.b - dz(p))} = ${p.a * p.b}$`,
    dib(v, K, p, f) {
      const u = 300 / p.b, X = c => 20 + c * u, c = R(v.c), H = Math.min(60, p.a * 9), y0 = 40;
      let h = K.r(20, y0, 300, H, 'fc', 2) + K.cota(20, 24, 320, 24, '') + K.t(170, 20, `${p.b} de largo`, 's tm') + K.t(12, y0 + H / 2 + 5, p.a, 's', 'end');
      for (let i = 1; i < p.b; i++) h += K.l(X(i), y0, X(i), y0 + H, 'lr');
      h += K.f(f, K.r(20, y0, c * u, H, 'fa', 2) + K.r(X(c), y0, (p.b - c) * u, H, 'fg', 2));
      h += K.l(X(c), y0 - 6, X(c), y0 + H + 18, 'la gr');
      const L = `${p.a} · ${c} = ${p.a * c}`, Rr = `${p.a} · ${p.b - c} = ${p.a * (p.b - c)}`;
      return h + K.f(f * 2 - 1, K.t(20, 160, L, 's', 'start') + K.t(320, 160, Rr, 's', 'end') + K.t(170, 182, `total ${p.a * p.b}${v.c === dz(p) || p.b - v.c === dz(p) ? ': cuentas fáciles' : ''}`, v.c === dz(p) || p.b - v.c === dz(p) ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${p.a} \\cdot ${R(v.c)} + ${p.a} \\cdot ${p.b - R(v.c)}$`,
    aviso: (v, p) => (v.c % 10 && (p.b - v.c) % 10 ? 'Con ese corte ninguno de los dos pedazos tiene un largo redondo: busca una decena exacta.' : 'Sirve, pero queda un pedazo grande y difícil: el pedazo pequeño debe medir menos de 10.'),
    bien: (v, p) => `Con la decena ${dz(p)} las dos cuentas salen de cabeza: ${p.a * dz(p)} + ${p.a * (p.b - dz(p))} = ${p.a * p.b}.`,
  });

  // Tocar la pareja que da un número redondo.  params { nums, op: '+' | '×', cuantos: 2 }
  const opera = (p, a, b) => (p.op === '+' ? a + b : a * b);
  const redonda = p => { for (const i of rango(p.nums.length)) for (let j = i + 1; j < p.nums.length; j++) if (opera(p, p.nums[i], p.nums[j]) % (p.op === '+' ? 100 : 100) === 0) return [i, j]; return []; };
  marca('rr-pareja-redonda', {
    sitios: p => p.nums.map((_, i) => ({ x: 170 + (i - (p.nums.length - 1) / 2) * 78, y: 86, w: 60, h: 52 })),
    cara: (K, p, i) => K.t(170 + (i - (p.nums.length - 1) / 2) * 78, 95, p.nums[i], 'B'),
    fondo: (K, p) => K.t(170, 26, 'Toca la pareja que conviene juntar primero', 's tm') + rango(p.nums.length - 1).map(i => K.t(170 + (i + 0.5 - (p.nums.length - 1) / 2) * 78, 94, p.op, 'b tm')).join('') + K.t(170, 140, 'el orden y los grupos no cambian el resultado', 's tm'),
    alto: () => 156, sol: redonda,
    aviso(on, p) { const s = rango(p.nums.length).filter(i => on[i]); if (s.length !== 2) return 'Toca exactamente dos números.'; const r = opera(p, p.nums[s[0]], p.nums[s[1]]); return `${p.nums[s[0]]} ${p.op} ${p.nums[s[1]]} = ${r}: no da un número redondo.`; },
    bien: p => { const [i, j] = redonda(p); return `${p.nums[i]} ${p.op} ${p.nums[j]} = ${opera(p, p.nums[i], p.nums[j])}: con ese número redondo, lo demás sale de cabeza.`; },
    texto: p => { const [i, j] = redonda(p); return `${p.nums[i]} ${p.op} ${p.nums[j]} = ${opera(p, p.nums[i], p.nums[j])}`; }, pie: 'Toca dos números.',
  });

  // Nombrar la propiedad de cada paso.  params { pasos, metas, fichas, mira, trampas, ok }
  rotula('rr-nombra-propiedad', {
    slots: p => p.pasos.map((_, i) => ({ x: 274, y: 30 + i * 48, w: 112, h: 38 })), alto: p => p.pasos.length * 48 + 6,
    fondo: (K, p, f) => p.pasos.map((s, i) => K.t(8, 35 + i * 48, s, 's', 'start') + K.f(f, K.l(8, 42 + i * 48, 208, 42 + i * 48, 'lo'))).join(''),
  });

  // ¿Cambiar el orden o los paréntesis cambia el resultado?  params { casos: [{ a, b, va, vb }] }
  marca('rr-cambia-orden', {
    sitios: p => sit2(p.casos.length, 76, 54), cara: (K, p, i) => { const x = 87 + (i % 2) * 166, y = 76 + Math.floor(i / 2) * 64; return K.t(x, y - 4, p.casos[i].a, '') + K.t(x, y + 16, p.casos[i].b, ''); },
    fondo: K => K.t(170, 24, '¿cuáles parejas dan lo mismo?', 'b ta') + K.t(170, 42, 'cada tarjeta trae una cuenta y la misma reordenada', 's tm'),
    alto: p => 52 + Math.ceil(p.casos.length / 2) * 64,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].va === p.casos[i].vb),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].va !== p.casos[k].vb); if (i >= 0) { const c = p.casos[i]; return `${c.a} da ${sg(c.va)} y ${c.b} da ${sg(c.vb)}: no dan lo mismo.`; } return 'Falta alguna: calcula los dos lados de cada tarjeta.'; },
    bien: () => 'En la suma y el producto el orden y los grupos no importan; en la resta y la división, sí.', texto: p => p.casos.filter(c => c.va === c.vb).map(c => `${c.a} = ${c.b}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Deshacer una ampliación: el inverso multiplicativo.  params { fac }   v { k }
  const ZOOM = p => [[`−${p.fac}`, -p.fac], ['1/5', 1 / 5], ['1/4', 1 / 4], ['1/3', 1 / 3], ['1/2', 1 / 2], ['1', 1], ['2', 2], ['3', 3], ['4', 4], ['5', 5]];
  const foto = (K, x, y, w, cls) => { const h = w * 0.75; return K.r(x, y, w, h, cls, 3) + K.p([[x + w * 0.1, y + h * 0.9], [x + w * 0.42, y + h * 0.3], [x + w * 0.7, y + h * 0.9]], 'fa') + K.c(x + w * 0.76, y + h * 0.3, w * 0.09, 'fG'); };
  figura('rr-foto-deshace', {
    ini: () => ({ k: 9 }), manijas: p => [{ k: 'k', min: 0, max: ZOOM(p).length - 1, paso: 1, rot: v => ZOOM(p)[R(v.k)][0], et: 'por cuánto se multiplica el zoom' }],
    ok: (v, p) => Math.abs(ZOOM(p)[v.k][1] * p.fac - 1) < 1e-9, sol: p => ({ k: ZOOM(p).findIndex(z => Math.abs(z[1] * p.fac - 1) < 1e-9) }),
    texto: p => `$${p.fac} \\cdot \\tfrac{1}{${p.fac}} = 1$: el inverso de $${p.fac}$ es $\\tfrac{1}{${p.fac}}$`, alto: () => 226, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const [lab, m] = ZOOM(p)[R(v.k)], w0 = 36, fin = p.fac * m, ok = Math.abs(fin - 1) < 1e-9;
      let h = foto(K, 14, 40, w0, 'fc d') + K.t(32, 32, 'original', 's tm') + foto(K, 64, 22, w0 * Math.min(p.fac, 3.4), 'fc') + K.t(64, 16, `ampliada × ${p.fac}`, 's tm', 'start');
      h += K.t(250, 36, `× ${lab}`, 'B ta');
      if (f > 0) {
        const s = 1 + (Math.min(Math.abs(fin), 3.4) - 1) * f, w = w0 * s;
        h += fin < 0 ? K.t(260, 110, 'al revés y enorme', 's tf') : foto(K, 260 - w / 2, 70, w, ok ? 'fo' : 'ff');
        h += K.f(f * 2 - 1, K.t(260, 160, ok ? 'tamaño original' : fin < 0 ? '' : `${fin > 1 ? 'aún grande' : 'muy pequeña'}`, ok ? 's to' : 's tf'));
      }
      return h;
    },
    lee: (v, p) => `$\\times ${ZOOM(p)[R(v.k)][0].replace('−', '-').replace(/^(\d+)\/(\d+)$/, '\\tfrac{$1}{$2}')}$`,
    aviso(v, p) {
      const m = ZOOM(p)[v.k][1], fin = p.fac * m;
      return m === 1 ? 'Por 1 la foto se queda como está: sigue ampliada.' : m < 0 ? 'Ese es el opuesto: sirve para deshacer una suma, no una ampliación.' : fin > 1 ? 'La foto quedaría más grande que la original.' : 'La foto quedaría más pequeña que la original.';
    },
    bien: (v, p) => `${p.fac} · 1/${p.fac} = 1: por 1 todo queda como estaba.`,
  });

  // La distributiva en la tienda.  params { n, a, b, c1, c2, metas: [suma, total], fichas, mira, trampas, ok }
  rotula('rr-combo-tienda', {
    slots: () => [{ x: 168, y: 118, w: 84, h: 38 }, { x: 128, y: 170, w: 96, h: 38 }], alto: () => 196,
    fondo(K, p, f) {
      let h = '';
      for (const i of rango(p.n)) { const x = 170 + (i - (p.n - 1) / 2) * 86; h += K.r(x - 36, 46, 72, 8, 'fc', 3) + K.c(x - 14, 36, 10, 'fg') + K.r(x + 6, 22, 16, 24, 'fa', 3); }
      h += K.t(170, 16, `${p.n} combos: ${p.c1} de ${p.a} y ${p.c2} de ${p.b}`, 's tm');
      h += K.t(170, 80, `${p.n} × (${p.a} + ${p.b})`, 'b') + K.t(110, 124, `= ${p.n} ×`, 'b') + K.t(70, 176, '=', 'b');
      return h + K.f(f, K.t(320, 176, `o: ${p.n} × ${p.a} + ${p.n} × ${p.b}`, 's to', 'end'));
    },
  });

  // Casi cien: multiplicar por 100 y quitar lo que sobra.  params { a, b, max }   v { c }
  figura('rr-casi-cien', {
    ini: () => ({ c: 0 }), manijas: p => [{ k: 'c', min: 0, max: p.max, paso: 1, et: 'cuánto se quita' }],
    ok: (v, p) => v.c === (100 - p.a) * p.b, sol: p => ({ c: (100 - p.a) * p.b }),
    texto: p => `$${p.a} \\cdot ${p.b} = 100 \\cdot ${p.b} - ${(100 - p.a) * p.b} = ${p.a * p.b}$`, alto: () => 222, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const c = R(v.c), u = 3, H = Math.min(10, 80 / p.b), y0 = 48;
      let h = K.t(170, 22, `${p.a} · ${p.b} = 100 · ${p.b} − ?`, 'b ta') + K.r(20, y0, 300, p.b * H, 'fa', 2);
      for (let i = 1; i < p.b; i++) h += K.l(20, y0 + i * H, 320, y0 + i * H, 'lr');
      for (let i = 10; i < 100; i += 10) h += K.l(20 + i * u, y0, 20 + i * u, y0 + p.b * H, 'lr');
      h += K.t(170, y0 + p.b * H + 18, `100 columnas de ${p.b}`, 's tm');
      return h + K.f(f, K.r(20 + p.a * u, y0 - 4, (100 - p.a) * u, p.b * H + 8, 'ff', 2) + K.t(318, y0 + p.b * H + 40, `sobran ${100 - p.a} columnas de ${p.b} = ${(100 - p.a) * p.b}`, c === (100 - p.a) * p.b ? 's to' : 's tf', 'end') +
        K.t(170, y0 + p.b * H + 62, `${100 * p.b} − ${c} = ${100 * p.b - c}`, c === (100 - p.a) * p.b ? 'to' : 'tf'));
    },
    lee: (v, p) => `$100 \\cdot ${p.b} - ${R(v.c)}$`,
    aviso: (v, p) => (v.c === 100 - p.a ? `Lo que sobra no son ${100 - p.a} cuadritos: son ${100 - p.a} columnas completas de ${p.b}.` : v.c === p.b ? `Quitaste una sola columna de ${p.b}: de 100 a ${p.a} sobran más.` : v.c < (100 - p.a) * p.b ? 'Quitaste de menos: cuenta cuántos cuadritos tienen las columnas que sobran.' : 'Quitaste de más: cuenta cuántos cuadritos tienen las columnas que sobran.'),
    bien: (v, p) => `${100 * p.b} − ${v.c} = ${p.a * p.b}.`,
  });

  // En movimiento: el número que falta para que la balanza quede derecha.  params { tiros: [{ q, L, base, k, c }] }
  const hueco = t => (t.L - t.base) / t.k;
  tiros('rr-tiro-hueco', {
    perilla: () => ({ et: 'El número del cuadro', min: 0, max: 40, lee: v => `${v}` }), meta: hueco, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const Rv = t.base + t.k * (v || 0), g = f * (v == null ? 0 : Math.sign(Rv - t.L) * 12);
      return balanza(K, 170, 52, g, f >= 1 ? `${t.L}` : 'izquierda', f >= 1 ? `${Rv}` : v == null ? 'derecha' : `□ = ${v}`) + K.f(f >= 1 ? 1 : 0, K.t(170, 22, Rv === t.L ? 'quedó derecha' : 'se inclinó', Rv === t.L ? 'to' : 'tf'));
    },
    falla: (t, v) => (t.base + t.k * v > t.L ? 'El lado derecho quedó más pesado: el número es más pequeño.' : 'El lado derecho quedó más liviano: el número es más grande.'),
    cuenta: t => t.c, pie: 'Estira hasta el número del cuadro y suelta.',
  });

  // ============================================================================== 5 · consecuencias de los axiomas
  // Tocar las divisiones que tienen resultado.  params { casos: [{ t, q, r }] }
  marca('rr-tiene-sentido', {
    sitios: p => sit2(p.casos.length, 64), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 70 + Math.floor(i / 2) * 58, p.casos[i].t, letra(p.casos[i].t)),
    fondo: K => K.t(170, 24, '¿cuáles tienen resultado?', 'b ta'), alto: p => 38 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && p.casos[k].q); return `Falta una: ${p.casos[j].r}`; },
    bien: () => 'Dividir entre cero no tiene resultado; dividir el cero entre otro número da 0.', texto: p => p.casos.filter(c => c.q).map(c => c.t).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Viajes de carretilla: dividir es la pregunta al revés de multiplicar.  params { total, viajes, cosa }   v { c }
  figura('rr-viajes', {
    ini: p => ({ c: p.total }), manijas: p => [{ k: 'c', min: 0, max: p.total, paso: 1, et: `${p.cosa} por viaje` }],
    ok: (v, p) => v.c * p.viajes === p.total, sol: p => ({ c: p.total / p.viajes }),
    texto: p => `$${p.total} \\div ${p.viajes} = ${p.total / p.viajes}$ porque $${p.total / p.viajes} \\cdot ${p.viajes} = ${p.total}$`, alto: () => 226, ms: 1800, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const c = R(v.c);
      let h = '';
      for (const i of rango(p.total)) h += K.r(16 + (i % 4) * 16, 120 - Math.floor(i / 4) * 12, 14, 10, 'fg', 2);
      h += persona(K, 120, 132, 'fa') + K.c(150, 128, 6, 'fc') + K.p([[134, 112], [172, 112], [164, 122], [140, 122]], 'fa') + K.t(152, 104, `${c}`, 's');
      h += K.r(262, 86, 58, 46, 'fc', 4) + K.p([[256, 88], [291, 62], [326, 88]], 'fc') + K.t(291, 150, 'la obra', 's tm');
      if (f > 0) {
        if (c === 0) h += K.f(f, K.arc(200, 100, 26, 20, 340, 'lf gr') + K.t(200, 52, 'nunca termina', 's tf'));
        else { const n = Math.ceil(p.total / c); for (const i of rango(Math.min(n, 12))) h += K.f(f * n - i, K.arc(210, 112, 52 - i * 3, 160, 20, i < n ? 'lg' : 'lm')); }
      }
      const bien = c * p.viajes === p.total;
      return h + K.f(f * 2 - 1, K.t(170, 178, c === 0 ? `${p.total} ÷ 0: no hay ningún número de viajes` : `${p.total} ÷ ${c} ${p.total % c ? 'no da viajes justos' : `= ${p.total / c} viajes`}`, bien ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${R(v.c)} \\text{ por viaje}$`,
    aviso: (v, p) => (v.c === 0 ? `Con 0 por viaje la carretilla nunca termina: ningún número de viajes sirve. Por eso ${p.total} ÷ 0 no existe.` : p.total % v.c ? `Con ${v.c} por viaje los viajes no salen justos: sobra carga.` : `Con ${v.c} por viaje serían ${p.total / v.c} viajes, no ${p.viajes}.`),
    bien: (v, p) => `${v.c} · ${p.viajes} = ${p.total}: por eso ${p.total} ÷ ${p.viajes} = ${v.c}.`,
  });

  // La prueba de que a · 0 = 0: la razón de cada renglón.  params { pasos, notas, metas, fichas, mira, trampas, ok }
  rotula('rr-prueba-cero', {
    slots: p => p.pasos.map((_, i) => ({ x: 262, y: 32 + i * 56, w: 120, h: 38 })), alto: p => p.pasos.length * 56 + 14,
    fondo: (K, p, f) => p.pasos.map((s, i) => K.t(10, 38 + i * 56, s, '', 'start') + K.f(f, K.t(10, 56 + i * 56, p.notas[i], 's to', 'start'))).join(''),
  });

  // La prueba de que (−1)(−1) = 1: los números que faltan.  params { pasos, notas, huecos (renglones con lugar), metas, fichas, mira, trampas, ok }
  rotula('rr-prueba-menos', {
    slots: p => p.huecos.map(i => ({ x: 286, y: 30 + i * 46, w: 56, h: 36 })), alto: p => p.pasos.length * 46 + 12,
    fondo: (K, p, f) => p.pasos.map((s, i) => K.t(248, 36 + i * 46, s, '', 'end') + K.f(f, K.t(10, 50 + i * 46, p.notas[i] || '', 's to', 'start'))).join(''),
  });

  // Quitar lo mismo de los dos platos.  params { pesas, izq, der, max }   v { k }
  figura('rr-balanza-cancela', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'pesas que se quitan de cada plato' }],
    ok: (v, p) => v.k === p.pesas, sol: p => ({ k: p.pesas }),
    texto: p => `$${p.izq} + ${p.pesas} = ${p.der} + ${p.pesas}$, así que $${p.izq} = ${p.der}$`, alto: () => 226, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = Math.min(R(v.k), p.pesas), q = p.pesas - k;
      let h = balanza(K, 170, 58, 0, '', '');
      [[78, p.izq, 'fa'], [262, p.der, 'fg']].forEach(([x, n, c]) => {
        h += K.r(x - 14, 64, 28, 24, c, 8) + K.t(x, 81, n, 's');
        for (const i of rango(q)) h += K.r(x - 30 + (i % 3) * 22 + (i < 3 ? 0 : 11), 74 - Math.floor(i / 3) * 14 - 34, 16, 12, 'fM', 2);
      });
      for (const i of rango(k)) h += K.f(1 - f * 0.6, K.r(130 + (i % 4) * 22, 150 - Math.floor(i / 4) * 14, 16, 12, 'fc d', 2));
      h += K.t(170, 20, `${p.izq} + ${p.pesas} pesas = ${p.der} + ${p.pesas} pesas`, 's tm');
      return h + K.f(f * 2 - 1, K.t(170, 184, R(v.k) === p.pesas ? `solo quedan las bolsas: ${p.izq} = ${p.der}` : R(v.k) > p.pesas ? 'no hay tantas pesas' : 'todavía hay pesas en los platos', R(v.k) === p.pesas ? 's to' : 's tf'));
    },
    lee: v => `$\\text{quitar } ${R(v.k)}$`,
    aviso: (v, p) => (v.k < p.pesas ? 'Todavía quedan pesas iguales en los dos platos: quítalas también.' : 'No hay tantas pesas en cada plato.'),
    bien: (v, p) => `Al quitar lo mismo de los dos lados la balanza sigue derecha: ${p.izq} = ${p.der}.`,
  });

  // Tocar los razonamientos que no valen.  params { casos: [{ a, b, q (1 vale, 0 no), r }] }
  marca('rr-cancela-mal', {
    sitios: p => sit2(p.casos.length, 76, 54), cara: (K, p, i) => { const x = 87 + (i % 2) * 166, y = 76 + Math.floor(i / 2) * 64; return K.t(x, y - 4, p.casos[i].a, 's') + K.t(x, y + 16, p.casos[i].b, ''); },
    fondo: K => K.t(170, 24, '¿cuáles razonamientos NO valen?', 'b ta') + K.t(170, 42, 'cada tarjeta cancela algo', 's tm'), alto: p => 52 + Math.ceil(p.casos.length / 2) * 64,
    sol: p => rango(p.casos.length).filter(i => !p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && !p.casos[k].q); return `Falta una: ${p.casos[j].r}`; },
    bien: () => 'Se puede cancelar un sumando cualquiera, pero un factor solo si no es cero.', texto: p => p.casos.filter(c => !c.q).map(c => `${c.a} ${c.b}`).join('; '), pie: 'Toca los que no valen.',
  });

  // La esquina que se quita dos veces: (r − d)(r − d).  params { r, d, rango }   v { e }
  figura('rr-esquina-doble', {
    ini: () => ({ e: 0 }), manijas: p => [{ k: 'e', min: -p.rango, max: p.rango, paso: 1, rot: v => (v.e > 0 ? `+${R(v.e)}` : sg(R(v.e))), et: 'la esquina: cuánto se suma (+) o se resta (−)' }],
    ok: (v, p) => v.e === p.d * p.d, sol: p => ({ e: p.d * p.d }),
    texto: p => `$(${p.r} - ${p.d})(${p.r} - ${p.d}) = ${p.r * p.r} - ${p.r * p.d} - ${p.r * p.d} + ${p.d * p.d} = ${(p.r - p.d) ** 2}$`, alto: () => 232, ms: 1700, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const u = 13, x0 = 16, y0 = 16, s = p.r - p.d, e = R(v.e);
      let h = K.r(x0, y0, p.r * u, p.r * u, 'fc', 2);
      for (let i = 1; i < p.r; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + p.r * u, 'lr') + K.l(x0, y0 + i * u, x0 + p.r * u, y0 + i * u, 'lr');
      h += K.r(x0, y0, s * u, s * u, 'fa', 2) + K.r(x0 + s * u, y0, p.d * u, p.r * u, 'ff d', 2) + K.r(x0, y0 + s * u, p.r * u, p.d * u, 'ff d', 2);
      h += K.f(f, K.r(x0 + s * u, y0 + s * u, p.d * u, p.d * u, e === p.d * p.d ? 'fo' : 'fF', 2));
      const tx = 160;
      h += K.t(tx, 30, `${s} · ${s} = (${p.r} − ${p.d})(${p.r} − ${p.d})`, 's', 'start') + K.t(tx, 54, `${p.r * p.r}  todo el cuadro`, 's tm', 'start');
      h += K.t(tx, 74, `− ${p.r * p.d}  tira de la derecha`, 's tf', 'start') + K.t(tx, 94, `− ${p.r * p.d}  tira de abajo`, 's tf', 'start');
      h += K.t(tx, 114, `${e >= 0 ? '+' : '−'} ${Math.abs(e)}  la esquina`, 's ta', 'start');
      const tot = p.r * p.r - 2 * p.r * p.d + e;
      return h + K.f(f * 2 - 1, K.t(tx, 140, `= ${tot}${tot === s * s ? ` = ${s} · ${s}` : `, no ${s * s}`}`, tot === s * s ? 'to' : 'tf', 'start'));
    },
    lee: (v, p) => `$${p.r * p.r} - ${p.r * p.d} - ${p.r * p.d} ${v.e >= 0 ? '+' : '-'} ${Math.abs(R(v.e))}$`,
    aviso: (v, p) => (v.e === -p.d * p.d ? 'La esquina ya está dentro de las dos tiras: se quitó dos veces. Hay que devolverla, no quitarla otra vez.' : v.e === 0 ? 'Sin tocar la esquina, queda quitada dos veces: falta devolverla una vez.' : v.e > 0 ? `La esquina es un cuadrado de ${p.d} por ${p.d}: cuenta sus cuadritos.` : 'Restar la esquina otra vez la quita tres veces: se devuelve con un más.'),
    bien: (v, p) => `(−${p.d}) · (−${p.d}) = +${p.d * p.d}: la esquina quitada dos veces se devuelve una.`,
  });

  // En movimiento: el valor de x que deja la división sin sentido.  params { tiros: [{ q, a, b, c }] }   (abajo: a·x + b)
  const prohibido = t => -t.b / t.a;
  tiros('rr-tiro-prohibido', {
    perilla: () => ({ et: 'Valor de x', min: 0, max: 10, lee: v => `x = ${v}` }), meta: prohibido, alto: 170, ms: 1600,
    dib(t, v, K, p, f) {
      const X = x => 24 + x * 29.2, x = (v || 0) * f, den = t.a * x + t.b, H = Math.max(-44, Math.min(44, den * 3));
      let h = K.l(16, 140, 324, 140, 'gr');
      for (let i = 0; i <= 10; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 162, i, 's');
      h += K.r(X(x) - 12, 120, 24, 12, 'fa', 4) + K.c(X(x) - 7, 133, 4, 'fk') + K.c(X(x) + 7, 133, 4, 'fk');
      h += K.l(240, 66, 316, 66, 'lm') + K.r(266, Math.min(66, 66 - H), 24, Math.abs(H), Math.abs(den) < 1e-9 ? 'fo' : 'fg', 2) + K.t(278, 22, 'lo de abajo', 's tm');
      return h + K.f(f >= 1 ? 1 : 0, K.t(120, 40, Math.abs(den) < 1e-9 ? 'abajo queda 0: no existe' : `abajo queda ${sg(R(den))}: sí existe`, Math.abs(den) < 1e-9 ? 'to' : 'tf'));
    },
    falla: (t, v) => `Con x = ${v} abajo queda ${sg(t.a * v + t.b)}: la división sí tiene resultado.`,
    cuenta: t => t.c, pie: 'Estira hasta el valor de x y suelta.',
  });

  // ============================================================================== 6 · orden, intervalos y tolerancia
  // El signo después de operar los dos lados.  params { fil: [[antes, operación, izquierda, derecha]], metas, fichas, mira, trampas, ok }
  rotula('rr-signo-tras', {
    slots: p => p.fil.map((_, i) => ({ x: 262, y: 32 + i * 54, w: 44, h: 38 })), alto: p => p.fil.length * 54 + 10,
    fondo: (K, p, f) => p.fil.map(([a, o, l, r], i) => { const y = 38 + i * 54; return K.t(46, y, a, 'b') + K.t(132, y - 8, o, 's tm') + K.ar(104, y + 2, 166, y + 2, 'lm') + K.t(232, y, l, 'b', 'end') + K.t(292, y, r, 'b', 'start') +
      K.f(f, K.t(132, y + 18, /por −|entre −/.test(o) ? 'se voltea' : 'igual', /por −|entre −/.test(o) ? 's tf' : 's to')); }).join(''),
  });

  // La balanza que se voltea al multiplicar por un negativo.  params { a, b, dif, max }   v { m }
  figura('rr-balanza-voltea', {
    ini: () => ({ m: 1 }), manijas: p => [{ k: 'm', min: -p.max, max: p.max, paso: 1, rot: v => sg(R(v.m)), et: 'multiplicar los dos platos por' }],
    ok: (v, p) => v.m * (p.a - p.b) === p.dif, sol: p => ({ m: p.dif / (p.a - p.b) }),
    texto: p => { const m = p.dif / (p.a - p.b); return `por $${m}$: $${p.a * m} - ${p.b * m < 0 ? `(${p.b * m})` : p.b * m} = ${p.dif}$`; }, alto: () => 222, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const m = R(v.m), A = p.a * m, B = p.b * m, g0 = Math.sign(p.b - p.a) * 12, g1 = Math.sign(B - A) * 12;
      let h = balanza(K, 170, 52, g0 + (g1 - g0) * f, f > 0.5 ? sg(A) : sg(p.a), f > 0.5 ? sg(B) : sg(p.b)) + K.t(170, 22, `los dos platos × ${sg(m)}`, 'ta');
      return h + K.f(f * 2 - 1, K.t(170, 162, `${sg(A)} − ${B < 0 ? `(${sg(B)})` : B} = ${sg(A - B)}`, A - B === p.dif ? 'to' : 'tf'));
    },
    lee: v => `$\\times ${R(v.m) < 0 ? `(${R(v.m)})` : R(v.m)}$`,
    aviso: (v, p) => (v.m > 0 ? `Por un positivo el orden se queda igual: ${sg(p.a)} sigue siendo menor que ${p.b}.` : v.m === 0 ? 'Por 0 los dos quedan en 0: la balanza se empareja.' : `Por ${sg(v.m)} sí se voltea, pero la diferencia queda en ${sg(v.m * (p.a - p.b))}.`),
    bien: (v, p) => `Por ${sg(v.m)} el menor pasa a ser el mayor, ${sg(p.dif)} unidades por encima.`,
  });

  // Un tramo de carretera como intervalo.  params { a, ca, b, cb, max, que }   v { a, b, ia, ib }
  const inter = (a, ca, b, cb) => `${ca ? '[' : '('}${sg(a)}, ${sg(b)}${cb ? ']' : ')'}`;
  figura('rr-tramo-carretera', {
    ini: p => ({ a: 5, b: p.max - 5, ia: 0, ib: 0 }), alto: () => 228, ms: 1500, pie: 'Arrastra los extremos y decide si cada uno cuenta.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, rot: v => R(v.a), en: v => [20 + v.a * 300 / p.max, 48], de: x => (x - 20) * p.max / 300 },
      { k: 'b', min: 0, max: p.max, paso: 1, rot: v => R(v.b), en: v => [20 + v.b * 300 / p.max, 112], de: x => (x - 20) * p.max / 300 },
      { k: 'ia', min: 0, max: 1, paso: 1, rot: v => (v.ia ? 'sí' : 'no'), et: '¿el km de inicio cuenta?' }, { k: 'ib', min: 0, max: 1, paso: 1, rot: v => (v.ib ? 'sí' : 'no'), et: '¿el km final cuenta?' }],
    ok: (v, p) => v.a === p.a && v.b === p.b && v.ia === p.ca && v.ib === p.cb, sol: p => ({ a: p.a, b: p.b, ia: p.ca, ib: p.cb }),
    texto: p => `$${inter(p.a, p.ca, p.b, p.cb).replace(/−/g, '-')}$`,
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.max, a = R(v.a), b = R(v.b);
      let h = K.r(14, 70, 312, 24, 'fc', 4) + K.l(14, 82, 326, 82, 'lm d');
      for (let k = 0; k <= p.max; k += 5) h += K.l(X(k), 94, X(k), 100, '') + K.t(X(k), 140, k, 's tm');
      if (a < b) h += K.r(X(a), 72, X(b) - X(a), 20, 'fg', 2);
      h += K.c(X(a), 82, 6, v.ia ? 'fG' : 'fc') + K.c(X(b), 82, 6, v.ib ? 'fG' : 'fc');
      const bien = v.a === p.a && v.b === p.b && v.ia === p.ca && v.ib === p.cb;
      return h + K.f(f, K.t(170, 22, `${p.que}: ${inter(a, v.ia, b, v.ib)}`, bien ? 'b to' : 'b tf'));
    },
    lee: v => `$${inter(R(v.a), v.ia, R(v.b), v.ib)}$`,
    aviso(v, p) {
      if (v.a >= v.b) return 'El extremo de arriba es el comienzo: va a la izquierda del de abajo.';
      if (v.a !== p.a || v.b !== p.b) return 'Los extremos del tramo no coinciden con los kilómetros del enunciado.';
      if (v.ia !== p.ca) return p.ca ? 'El km de inicio sí cuenta: bolita rellena y corchete.' : 'El km de inicio no cuenta: bolita vacía y paréntesis.';
      return p.cb ? 'El km final sí cuenta: bolita rellena y corchete.' : 'El km final no cuenta: bolita vacía y paréntesis.';
    },
    bien: (v, p) => `${p.que}: ${inter(p.a, p.ca, p.b, p.cb)}.`,
  });

  // Leer intervalos dibujados.  params { tr: [{ a, ca, b, cb }] (a o b null = infinito), metas, fichas, mira, trampas, ok }
  rotula('rr-intervalo-lee', {
    slots: p => p.tr.map((_, i) => ({ x: 278, y: 34 + i * 58, w: 104, h: 38 })), alto: p => p.tr.length * 58 + 10,
    fondo: (K, p, f) => p.tr.map((t, i) => {
      const y = 34 + i * 58, X = x => 26 + (x + 6) * 14;
      let h = K.l(14, y, 206, y, 'lm');
      for (let x = -6; x <= 6; x++) h += K.l(X(x), y - 3, X(x), y + 3, 'lm') + (x % 2 ? '' : K.t(X(x), y + 18, sg(x), 's tm'));
      const A = t.a == null ? 10 : X(t.a), B = t.b == null ? 212 : X(t.b);
      h += t.b == null ? K.ar(A, y, 214, y, 'lg gr') : t.a == null ? K.ar(B, y, 8, y, 'lg gr') : K.l(A, y, B, y, 'lg gr');
      if (t.a != null) h += K.c(A, y, 5, t.ca ? 'fG' : 'fc');
      if (t.b != null) h += K.c(B, y, 5, t.cb ? 'fG' : 'fc');
      return h + K.f(f, K.t(232, y + 5, '→', 's to'));
    }).join(''),
  });

  // El calibrador: la medida mínima y máxima que se acepta.  params { c, t, lo, hi, cosa }   v { a, b }
  figura('rr-calibrador', {
    ini: p => ({ a: p.lo, b: p.hi }), alto: () => 196, ms: 1500, pie: 'Arrastra las dos marcas.',
    manijas: p => [{ k: 'a', min: p.lo, max: p.hi, paso: 0.1, rot: v => d1(v.a), en: v => [24 + (v.a - p.lo) * 292 / (p.hi - p.lo), 74], de: x => p.lo + (x - 24) * (p.hi - p.lo) / 292 },
      { k: 'b', min: p.lo, max: p.hi, paso: 0.1, rot: v => d1(v.b), en: v => [24 + (v.b - p.lo) * 292 / (p.hi - p.lo), 140], de: x => p.lo + (x - 24) * (p.hi - p.lo) / 292 }],
    ok: (v, p) => R(v.a * 10) === R((p.c - p.t) * 10) && R(v.b * 10) === R((p.c + p.t) * 10), sol: p => ({ a: R((p.c - p.t) * 10) / 10, b: R((p.c + p.t) * 10) / 10 }),
    texto: p => `$|x - ${p.c}| \\le ${p.t}$: de $${d1(p.c - p.t)}$ a $${d1(p.c + p.t)}$`,
    dib(v, K, p, f) {
      const X = m => 24 + (m - p.lo) * 292 / (p.hi - p.lo), n = R((p.hi - p.lo) * 10);
      let h = K.r(110, 14, 16, 26, 'fa', 3) + K.r(126, 20, 110, 14, 'fc', 2);
      for (let i = 0; i < 12; i++) h += K.l(130 + i * 9, 20, 134 + i * 9, 34, 'lm');
      h += K.t(246, 32, `${p.cosa}: ${p.c} ± ${p.t}`, 's tm', 'start');
      h += K.l(18, 106, 322, 106, 'gr');
      for (let i = 0; i <= n; i++) { const m = p.lo + i / 10; h += K.l(X(m), i % 10 ? 102 : 96, X(m), 106, i % 5 ? 'lr' : '') + (i % 10 ? '' : K.t(X(m), 124, R(m), 's')); }
      if (v.a < v.b) h += K.r(X(v.a), 98, X(v.b) - X(v.a), 8, 'fg', 2);
      const bien = R(v.a * 10) === R((p.c - p.t) * 10) && R(v.b * 10) === R((p.c + p.t) * 10);
      return h + K.f(f, K.r(X(p.c - p.t), 92, X(p.c + p.t) - X(p.c - p.t), 4, 'fo', 2) + K.t(170, 176, bien ? `se acepta de ${d1(p.c - p.t)} a ${d1(p.c + p.t)}` : `se acepta de ${d1(p.c - p.t)} a ${d1(p.c + p.t)}`, bien ? 'to' : 'tf'));
    },
    lee: v => `$${d1(v.a)} \\le x \\le ${d1(v.b)}$`,
    aviso(v, p) {
      if (v.a >= v.b) return 'La marca de arriba es la medida menor: va a la izquierda de la de abajo.';
      if (R(v.a * 10) !== R((p.c - p.t) * 10)) return `La medida menor que se acepta es ${p.c} menos el error permitido.`;
      return `La medida mayor que se acepta es ${p.c} más el error permitido.`;
    },
    bien: (v, p) => `A lo sumo ${p.t} de distancia a ${p.c}: de ${d1(p.c - p.t)} a ${d1(p.c + p.t)}.`,
  });

  // Centro y radio de un tramo: |x − c| ≤ t.  params { a, b, metas: [centro, radio], fichas, mira, trampas, ok }
  rotula('rr-centro-radio', {
    slots: () => [{ x: 142, y: 134, w: 56, h: 38 }, { x: 268, y: 134, w: 56, h: 38 }], alto: () => 160,
    fondo(K, p, f) {
      const lo = p.a - 3, hi = p.b + 3, X = x => 24 + (x - lo) * 292 / (hi - lo), c = (p.a + p.b) / 2;
      let h = K.l(16, 62, 324, 62, 'gr');
      for (let x = lo; x <= hi; x++) h += K.l(X(x), 57, X(x), 67, '') + ((x - lo) % 2 ? '' : K.t(X(x), 86, sg(x), 's'));
      h += K.l(X(p.a), 62, X(p.b), 62, 'lg gr') + K.c(X(p.a), 62, 6, 'fG') + K.c(X(p.b), 62, 6, 'fG') + K.t(170, 22, `el tramo de ${sg(p.a)} a ${sg(p.b)}`, 'ta');
      h += K.t(104, 140, '| x − (', 'b', 'end') + K.t(176, 140, ') |  ≤', 'b', 'start');
      return h + K.f(f, K.c(X(c), 62, 5, 'fo') + K.ar(X(c), 46, X(p.a), 46, 'lo') + K.ar(X(c), 46, X(p.b), 46, 'lo'));
    },
  });

  // Tocar los valores que cumplen una desigualdad.  params { a, b, op, c, vals }
  const OP = { '<': (x, y) => x < y, '≤': (x, y) => x <= y, '>': (x, y) => x > y, '≥': (x, y) => x >= y };
  const LEE = { '<': 'menor que', '≤': 'menor o igual que', '>': 'mayor que', '≥': 'mayor o igual que' };
  const lado = p => `${p.a === -1 ? '−' : p.a === 1 ? '' : sg(p.a)}x ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}`;
  const cumple = (p, x) => OP[p.op](p.a * x + p.b, p.c);
  marca('rr-cumplen', {
    sitios: p => sit3(p.vals.length, 74), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 81 + Math.floor(i / 3) * 56, `x = ${sg(p.vals[i])}`, 'b'),
    fondo: (K, p) => K.t(170, 24, `¿cuáles cumplen ${lado(p)} ${p.op} ${sg(p.c)}?`, 'b ta') + K.t(170, 44, 'reemplaza o despeja con cuidado', 's tm'), alto: p => 46 + Math.ceil(p.vals.length / 3) * 56,
    sol: p => rango(p.vals.length).filter(i => cumple(p, p.vals[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !cumple(p, p.vals[k])); if (i >= 0) { const x = p.vals[i]; return `Con x = ${sg(x)} queda ${sg(p.a * x + p.b)}, que no es ${LEE[p.op]} ${sg(p.c)}.`; } return 'Falta alguno: reemplaza cada valor y mira si cumple.'; },
    bien: () => 'Al pasar a dividir entre un negativo, el signo de la desigualdad se voltea.', texto: p => p.vals.filter(x => cumple(p, x)).map(x => `x = ${sg(x)}`).join(', '), pie: 'Toca todos los que cumplen.',
  });

  // En movimiento: el mayor entero que cumple.  params { tiros: [{ q, m, lo, c }] }   (cumplen los enteros de lo a m)
  tiros('rr-tiro-bascula', {
    perilla: () => ({ et: 'Entero', min: -10, max: 10, lee: v => sg(v) }), meta: t => t.m, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = x => 22 + (x + 10) * 14.8, w = (v || 0) * f;
      let h = K.l(14, 100, 326, 100, 'gr');
      for (let x = -10; x <= 10; x++) h += K.l(X(x), 95, X(x), 105, x % 2 ? 'lm' : '') + (x % 2 ? '' : K.t(X(x), 124, sg(x), 's'));
      if (f >= 1) for (let x = Math.max(-10, t.lo); x <= t.m; x++) h += K.c(X(x), 100, 4, 'fo');
      h += K.c(X(w), 100 - Math.abs(Math.sin(w * Math.PI / 2)) * 16 - 9, 8, f >= 1 ? (v === t.m ? 'fo' : 'ff') : 'fG');
      return h + K.f(f >= 1 ? 1 : 0, K.t(X(v || 0), 58, sg(v || 0), 'b'));
    },
    falla: (t, v) => (v > t.m || v < t.lo ? 'Ese entero no cumple: pruébalo en la desigualdad.' : 'Cumple, pero hay enteros mayores que también cumplen.'),
    cuenta: t => t.c, pie: 'Estira hasta el entero y suelta.',
  });
}
;
//#archivo js/games/ari-escena-razones.js
// Aritmética · mundo «Razones, proporciones y porcentajes» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre
// XG.figura, XG.rotula y XG.tiros, con prefijo rz-. Jarras que se revuelven, balanzas, mapas, etiquetas de precio, la
// cuadrícula de 100 y la barra del 100 %. Ninguno dice el resultado mientras se responde: al comprobar, la escena ejecuta lo
// que eligió el estudiante y muestra por qué.
{
  const R = Math.round;
  const r2 = x => Math.round(x * 100) / 100;
  const mil = n => { const [a, b] = String(r2(n)).split('.'); return a.replace(/\B(?=(\d{3})+$)/g, ' ') + (b ? `.${b}` : ''); };
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const conTex = s => (/\$/.test(s) || !/[\\^_]/.test(s) ? s : `$${s}$`);   // la cuenta va a tex(): sin $…$ saldría escrita con barras
  const tiros = (nombre, d) => { XG.tiros(nombre, d.cuenta ? { ...d, cuenta: (...a) => conTex(String(d.cuenta(...a))) } : d); ariGuia(nombre, 'tiros'); };
  // Manijas sobre la figura: a lo largo de una pista horizontal o vertical.
  const pista = (k, min, max, paso, x0, x1, y, rot) => ({ k, min, max, paso, rot, en: v => [x0 + (v[k] - min) * (x1 - x0) / (max - min), y], de: x => min + (x - x0) * (max - min) / (x1 - x0) });
  const alza = (k, min, max, paso, yb, yt, x, rot) => ({ k, min, max, paso, rot, en: v => [x, yb - (v[k] - min) * (yb - yt) / (max - min)], de: (x, y) => min + (yb - y) * (max - min) / (yb - yt) });
  const sl = (k, min, max, paso, et) => ({ k, min, max, paso, et });

  // ------------------------------------------------------------------------------------------------ piezas de dibujo
  // Jarra con a partes de color (abajo) y b de base (arriba) para una capacidad cap. Con f la mezcla se revuelve: el color
  // se reparte y queda más o menos fuerte según cuánto color hay en el total.
  const jarra = (K, x, y, w, h, a, b, cap, f, tinte = 'fG', base = 'fg') => {
    const u = h / cap, ha = Math.max(0, a) * u, hb = Math.max(0, b) * u, fondo = y + h, top = fondo - ha - hb, fu = a + b > 0 ? a / (a + b) : 0;
    const capas = K.r(x + 2, fondo - ha, w - 4, ha, `${tinte} sn`, 2) + K.r(x + 2, top, w - 4, hb, 'fc sn', 2);
    const mezcla = K.r(x + 2, top, w - 4, ha + hb, `${base} sn`, 2) + K.f(fu * 1.5, K.r(x + 2, top, w - 4, ha + hb, `${tinte} sn`, 2));
    return K.f(1 - f, capas) + K.f(f, mezcla) + K.r(x, y, w, h, 'fn', 7) + K.arc(x + w, y + h * 0.42, h * 0.2, 90, -90, '');
  };
  // Balanza: a > 0 baja el plato izquierdo. Rótulos sobre cada plato.
  const balanza = (K, cx, y, a, izq, der) => {
    const c = Math.cos(a * Math.PI / 180) * 104, s = Math.sin(a * Math.PI / 180) * 104, L = [cx - c, y + s], D = [cx + c, y - s];
    let h = K.p([[cx, y], [cx - 16, y + 84], [cx + 16, y + 84]], 'fc') + K.l(cx - 40, y + 84, cx + 40, y + 84, 'gr') + K.l(L[0], L[1], D[0], D[1], 'gr');
    for (const [P, t] of [[L, izq], [D, der]]) h += K.l(P[0], P[1], P[0] - 26, P[1] + 34, 'lm') + K.l(P[0], P[1], P[0] + 26, P[1] + 34, 'lm') + K.r(P[0] - 38, P[1] + 34, 76, 8, 'fa', 4) + K.t(P[0], P[1] + 28, t, 's');
    return h + K.c(cx, y, 5, 'fk');
  };
  // Etiqueta de precio con su ojal.
  const etiqueta = (K, x, y, w, h, txt, cls = 'fc', tcls = 'b') => K.p([[x, y + h / 2], [x + 14, y], [x + w, y], [x + w, y + h], [x + 14, y + h]], cls) + K.c(x + 12, y + h / 2, 3, 'fop') + K.t(x + 14 + (w - 14) / 2, y + h / 2 + 6, txt, tcls);
  const persona = (K, x, y, cls = 'fc', e = 1) => K.c(x, y - 9 * e, 5 * e, cls) + K.r(x - 6 * e, y - 3 * e, 12 * e, 13 * e, cls, 5 * e);
  // Cuadrícula de 100 casillas de lado s; se pintan k.
  const cien = (K, x, y, s, k, cls = 'fa') => {
    let h = K.r(x, y, s * 10, s * 10, 'fc', 2);
    for (const i of rango(Math.min(100, R(k)))) h += K.r(x + (i % 10) * s, y + Math.floor(i / 10) * s, s, s, cls, 1);
    for (let i = 1; i < 10; i++) h += K.l(x + i * s, y, x + i * s, y + 10 * s, 'ls') + K.l(x, y + i * s, x + 10 * s, y + i * s, 'ls');
    return h;
  };
  // Barra del 100 % partida en décimos.
  const cienPor = (K, x, y, w, h, marcas = true) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (let i = 1; i < 10; i++) s += K.l(x + i * w / 10, y, x + i * w / 10, y + h, 'lm');
    return marcas ? s + K.t(x, y + h + 16, '0 %', 's tm') + K.t(x + w / 2, y + h + 16, '50 %', 's tm') + K.t(x + w, y + h + 16, '100 %', 's tm') : s;
  };

  // ============================================================================== 1 · razones: comparar dividiendo
  // Seguir la receta: en la jarra nueva ya está el jugo; se echa el agua.  params { a, b, ja, max }   v { k }
  figura('rz-receta-jugo', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 1, 'vasos de agua')],
    ok: (v, p) => v.k * p.a === p.ja * p.b, sol: p => ({ k: p.ja * p.b / p.a }),
    texto: p => `$${p.ja} \\div ${p.a} = ${p.ja / p.a}$ veces la receta: $${p.ja / p.a} \\cdot ${p.b} = ${p.ja * p.b / p.a}$ vasos de agua`, alto: () => 214, ms: 1600, pie: 'Echa el agua y comprueba: la jarra se revuelve.',
    dib(v, K, p, f) {
      const k = R(v.k), cap = p.ja + p.max;
      let h = K.t(70, 18, 'receta', 's tm') + jarra(K, 44, 30, 52, 110, p.a, p.b, p.a + p.b, 1) + K.t(70, 158, `${p.a} jugo : ${p.b} agua`, 's');
      h += K.t(220, 18, 'tu jarra', 's tm') + jarra(K, 180, 24, 80, 128, p.ja, k, cap, f) + K.t(220, 166, `${p.ja} jugo y ${k} agua`, 's');
      const igual = k * p.a === p.ja * p.b;
      return h + K.f(f * 2 - 1, K.t(170, 186 - 8, igual ? 'mismo color: misma razón' : k * p.a < p.ja * p.b ? 'más fuerte que la receta' : 'más aguada que la receta', igual ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${p.ja} : ${R(v.k)}$`,
    aviso: (v, p) => (v.k === p.ja + p.b - p.a ? 'Sumaste la diferencia: la razón se conserva multiplicando las dos partes por lo mismo.' : v.k * p.a < p.ja * p.b ? `Quedó más fuerte: por cada ${p.a} vasos de jugo van ${p.b} de agua.` : `Quedó aguada: por cada ${p.a} vasos de jugo van solo ${p.b} de agua.`),
    bien: (v, p) => `${p.ja} de jugo son ${p.ja / p.a} veces ${p.a}: van ${p.ja / p.a} veces ${p.b} de agua.`,
  });

  // Parte con parte y parte con el todo.  params { a, b, na, nb, et, metas, fichas, mira, trampas, ok }
  rotula('rz-parte-todo', {
    slots: () => [0, 1, 2].map(i => ({ x: 280, y: 100 + i * 50, w: 80, h: 40 })), alto: () => 226,
    fondo(K, p, f) {
      const n = p.a + p.b, u = Math.min(26, 300 / n), X = i => 170 + (i - (n - 1) / 2) * u, g = mcd(p.a, p.b);
      let h = K.p([[30, 30], [310, 30], [286, 62], [54, 62]], 'fc') + rango(n).map(i => K.c(X(i), 44, 9, i < p.a ? 'fo' : 'fG')).join('');
      h += K.t(20, 18, `${p.a} ${p.na}`, 's to', 'start') + K.t(320, 18, `${p.b} ${p.nb}`, 's tg', 'end');
      h += K.f(f, rango(n / g).map(j => K.r(X(j * g) - u / 2 + 1, 30, g * u - 2, 28, 'fn d', 8)).join('') + K.t(170, 78, `grupos de ${g}`, 's to'));
      return h + p.et.map((t, i) => K.t(230, 105 + i * 50, t, 's', 'end')).join('');
    },
  });

  // El precio de una unidad.  params { n, P, paso, max, cosa }   v { k }
  figura('rz-precio-unidad', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, p.paso, `pesos por ${p.cosa}`)],
    ok: (v, p) => v.k * p.n === p.P, sol: p => ({ k: p.P / p.n }),
    texto: p => `$${mil(p.P)} \\div ${p.n} = ${mil(p.P / p.n)}$ pesos cada ${p.cosa}`, alto: () => 196, ms: 1500, pie: 'Mueve el precio de una unidad.',
    dib(v, K, p, f) {
      const k = R(v.k), w = Math.min(40, 280 / p.n);
      let h = K.r(16, 24, 308, 70, 'fn d', 12) + etiqueta(K, 200, 4, 124, 30, `${mil(p.P)} pesos`, 'fg', 's');
      for (const i of rango(p.n)) { const x = 170 + (i - (p.n - 1) / 2) * w; h += K.r(x - w / 2 + 4, 44, w - 8, 40, 'fa', 6) + K.f(f, K.t(x, 108, mil(k), 's')); }
      h += K.t(24, 18, `paquete de ${p.n}`, 's tm', 'start');
      return h + K.f(f * 2 - 1, K.t(170, 130, `${p.n} · ${mil(k)} = ${mil(p.n * k)} pesos`, k * p.n === p.P ? 's to' : 's tf'));
    },
    lee: v => `$${mil(R(v.k))}\\text{ pesos}$`,
    aviso: (v, p) => (v.k * p.n > p.P ? `A ese precio el paquete costaría ${mil(v.k * p.n)}: más de lo que cobran.` : `A ese precio el paquete costaría ${mil(v.k * p.n)}: menos de lo que cobran.`),
    bien: (v, p) => `${p.n} veces ${mil(v.k)} da los ${mil(p.P)} pesos del paquete.`,
  });

  // Tres ofertas: precio por unidad de cada una y cuál conviene.  params { of: [[letra, n, P]], metas, fichas, mira, trampas, ok }
  rotula('rz-compara-ofertas', {
    slots: () => [{ x: 60, y: 128, w: 92, h: 38 }, { x: 170, y: 128, w: 92, h: 38 }, { x: 280, y: 128, w: 92, h: 38 }, { x: 230, y: 184, w: 56, h: 38 }], alto: () => 210,
    fondo(K, p, f) {
      let h = p.of.map(([l, n, P], i) => {
        const x = 60 + i * 110;
        let s = K.t(x, 18, `oferta ${l}`, 's ta');
        for (const j of rango(Math.min(n, 10))) s += K.r(x - 40 + (j % 5) * 16, 28 + Math.floor(j / 5) * 22, 12, 18, 'fg', 3);
        return s + K.t(x, 92, `${n} por`, 's') + K.t(x, 108, `${mil(P)}`, 's');
      }).join('');
      h += K.t(196, 190, 'la que más rinde:', 's', 'end');
      return h + K.f(f, K.t(170, 160 - 6, 'pesos por unidad', 's tm'));
    },
  });

  // Mapa con escala: dónde va el pueblo.  params { k (km por cm), real, max, a, b }   v { c }
  figura('rz-escala-mapa', {
    ini: () => ({ c: 1 }), manijas: p => [pista('c', 1, p.max, 1, 40 + 270 / p.max, 310, 92, v => `${R(v.c)}`)],
    ok: (v, p) => v.c * p.k === p.real, sol: p => ({ c: p.real / p.k }),
    texto: p => `$${p.real} \\div ${p.k} = ${p.real / p.k}$ cm en el mapa`, alto: () => 184, ms: 1700, pie: 'Arrastra el pueblo por la carretera.',
    dib(v, K, p, f) {
      const u = 270 / p.max, X = c => 40 + c * u, c = v.c;
      let h = K.r(10, 10, 320, 120, 'fc', 8) + K.pl([[60, 10], [90, 40], [80, 70], [120, 130]], 'la') + K.pl([[220, 10], [240, 50], [300, 70], [330, 64]], 'lm d');
      h += K.l(X(0), 92, X(p.max), 92, 'ls gr') + K.c(X(0), 92, 8, 'fk') + K.t(X(0), 120, p.a, 's', 'start');
      h += K.r(14, 18, 112, 22, 'fop', 4) + K.t(20, 34, `1 cm : ${p.k} km`, 's ta', 'start');
      for (let i = 0; i <= p.max; i++) h += K.l(X(i), 140, X(i), i % 5 ? 146 : 150, 'lm') + (i % 5 ? '' : K.t(X(i), 164, `${i} cm`, 's tm'));
      h += K.l(X(0), 140, X(p.max), 140, 'lm') + K.t(X(c), 72, p.b, 's');
      for (const i of rango(R(c))) h += K.f(f * c - i, K.r(X(i) + 1, 86, u - 2, 12, i % 2 ? 'fa' : 'fg', 2));
      return h + K.f(f * 2 - 1, K.t(250, 120, `${R(c)} · ${p.k} = ${R(c) * p.k} km`, v.c * p.k === p.real ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.c)}\\text{ cm}$`,
    aviso: (v, p) => (v.c * p.k < p.real ? `Así quedan ${v.c * p.k} km reales: falta camino. Cada centímetro vale ${p.k} km.` : `Así quedan ${v.c * p.k} km reales: te pasaste. Cada centímetro vale ${p.k} km.`),
    bien: (v, p) => `${v.c} centímetros de ${p.k} km son los ${p.real} km reales.`,
  });

  // Del plano a la pared real.  params { cm, esc, max }   v { m } en metros
  figura('rz-plano-casa', {
    ini: () => ({ m: 0 }), manijas: p => [sl('m', 0, p.max, 0.5, 'metros reales')],
    ok: (v, p) => Math.abs(v.m * 100 - p.cm * p.esc) < 1e-6, sol: p => ({ m: p.cm * p.esc / 100 }),
    texto: p => `$${p.cm} \\cdot ${p.esc} = ${p.cm * p.esc}$ cm $= ${mil(p.cm * p.esc / 100)}$ m`, alto: () => 214, ms: 1500, pie: 'Estira la cinta hasta el largo real.',
    dib(v, K, p, f) {
      const u = 14, W = p.cm * u;
      let h = K.r(20, 14, W + 40, 92, 'fc', 3) + K.r(40, 34, W, 52, 'fn', 2) + K.l(40, 34, 40 + W, 34, 'la gr') + K.t(40 + W / 2, 28 - 2, `${p.cm} cm`, 's ta');
      h += K.r(20 + W + 50, 18, 122, 24, 'fop', 4) + K.t(20 + W + 56, 34, `escala 1 : ${p.esc}`, 's', 'start');
      const L = v.m * 300 / p.max;
      h += K.r(20, 120, 300, 16, 'fc', 3) + K.r(20, 120, L, 16, 'fg', 3) + K.t(20, 154, '0 m', 's tm', 'start') + K.t(320, 154, `${p.max} m`, 's tm', 'end');
      return h + K.f(f, K.t(250, 74, `1 cm = ${p.esc} cm`, 's tm') + K.t(250, 94, `${p.cm} cm = ${mil(p.cm * p.esc / 100)} m`, Math.abs(v.m * 100 - p.cm * p.esc) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${mil(v.m)}\\text{ m}$`,
    aviso: (v, p) => (Math.abs(v.m - p.cm / 100) < 1e-6 ? 'Esa es la medida del plano: en la realidad todo es mucho más grande.' : v.m * 100 < p.cm * p.esc ? `La cinta quedó corta: cada centímetro del plano son ${p.esc} cm de verdad.` : `La cinta quedó larga: cada centímetro del plano son ${p.esc} cm de verdad.`),
    bien: (v, p) => `${p.cm} cm del plano por ${p.esc} son ${p.cm * p.esc} cm: ${mil(v.m)} m.`,
  });

  // Pintura del mismo tono en un balde más grande.  params { a (blanco), b (azul), T }   v { bl, az }
  figura('rz-razon-equiv', {
    ini: () => ({ bl: 0, az: 0 }), manijas: p => [sl('bl', 0, p.T, 1, 'litros de blanco'), sl('az', 0, p.T, 1, 'litros de azul')],
    ok: (v, p) => v.bl === p.T * p.a / (p.a + p.b) && v.az === p.T * p.b / (p.a + p.b), sol: p => ({ bl: p.T * p.a / (p.a + p.b), az: p.T * p.b / (p.a + p.b) }),
    texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$ partes; cada parte $= ${p.T / (p.a + p.b)}$ L: $${p.T * p.a / (p.a + p.b)}$ de blanco y $${p.T * p.b / (p.a + p.b)}$ de azul`, alto: () => 270, ms: 1600, pie: 'Mueve las dos perillas y comprueba.',
    dib(v, K, p, f) {
      const bl = R(v.bl), az = R(v.az);
      let h = K.t(70, 18, 'muestra', 's tm') + jarra(K, 44, 28, 52, 92, p.b, p.a, p.a + p.b, 1, 'fA', 'fc') + K.t(70, 138, `${p.a} blanco : ${p.b} azul`, 's');
      h += K.t(226, 18, `balde de ${p.T} L`, 's tm') + jarra(K, 186, 26, 80, 120, az, bl, p.T + 4, f, 'fA', 'fc') + K.l(186, 26 + 4 * 120 / (p.T + 4), 266, 26 + 4 * 120 / (p.T + 4), 'lm d');
      const bien = bl === p.T * p.a / (p.a + p.b) && az === p.T * p.b / (p.a + p.b);
      return h + K.f(f * 2 - 1, K.t(226, 166, bien ? 'mismo tono' : bl + az !== p.T ? `${bl + az} L, no ${p.T}` : 'otro tono', bien ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.bl)} : ${R(v.az)}$`,
    aviso: (v, p) => (v.bl + v.az !== p.T ? `El balde debe quedar con ${p.T} litros y llevas ${v.bl + v.az}.` : `Son ${p.T} litros, pero el tono cambia: por cada ${p.a} de blanco van ${p.b} de azul.`),
    bien: (v, p) => `${p.a + p.b} partes de ${p.T / (p.a + p.b)} L: ${v.bl} de blanco y ${v.az} de azul.`,
  });

  // En movimiento: la otra parte de la mezcla.  params { tiros: [{ q, a, b, dado: 'a' | 'b', n, na, nb, c }] }
  const otra = t => (t.dado === 'a' ? t.n * t.b / t.a : t.n * t.a / t.b);
  tiros('rz-tiro-jarra', {
    perilla: () => ({ et: 'Medidas', min: 0, max: 30, lee: v => `${v} ${v === 1 ? 'medida' : 'medidas'}` }), meta: otra, alto: 178, ms: 1600,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, [ca, cb] = t.dado === 'a' ? [t.n, k] : [k, t.n], m = otra(t);
      let h = K.t(70, 20, 'receta', 's tm') + jarra(K, 46, 30, 48, 90, t.a, t.b, t.a + t.b, 1) + K.t(70, 140, `${t.a} : ${t.b}`, 'b');
      h += jarra(K, 182, 18, 80, 140, ca, cb, 46, f >= 1 ? 1 : 0) + K.t(222, 172, `${t.na} y ${t.nb}`, 's tm');
      return h + K.f(f >= 1 ? 1 : 0, K.t(310, 90, `${v}`, 'b', 'end') + K.t(310, 112, v === m ? 'justo' : 'no', v === m ? 's to' : 's tf', 'end'));
    },
    falla: (t, v) => (v < otra(t) ? 'Te faltó: mira cuántas veces cabe la receta en lo que ya hay.' : 'Te pasaste: mira cuántas veces cabe la receta en lo que ya hay.'),
    cuenta: t => t.c, pie: 'Estira hasta la cantidad y suelta.',
  });

  // ============================================================================== 2 · proporciones y magnitudes
  // La balanza de los productos cruzados: a : b = c : x.  params { a, b, c, max }   v { x }
  figura('rz-balanza-prop', {
    ini: () => ({ x: 1 }), manijas: p => [sl('x', 1, p.max, 1, 'valor de x')],
    ok: (v, p) => p.a * v.x === p.b * p.c, sol: p => ({ x: p.b * p.c / p.a }),
    texto: p => `$${p.a} \\cdot x = ${p.b} \\cdot ${p.c} = ${p.b * p.c}$, así que $x = ${p.b * p.c / p.a}$`, alto: () => 220, ms: 1600, pie: 'Mueve x y comprueba: la balanza compara los productos.',
    dib(v, K, p, f) {
      const x = R(v.x), d = p.a * x - p.b * p.c, ang = f * cl(d / (p.b * p.c) * 18, -14, 14);
      let h = K.t(170, 22, `${p.a}/${p.b} = ${p.c}/${x}`, 'b ta');
      h += balanza(K, 170, 66, ang, f ? `${p.a} · ${x} = ${p.a * x}` : `${p.a} · x`, f ? `${p.b} · ${p.c} = ${p.b * p.c}` : `${p.b} · ${p.c}`);
      return h + K.f(f * 2 - 1, K.t(170, 172, d === 0 ? 'en equilibrio: es proporción' : 'se inclina: no es proporción', d === 0 ? 's to' : 's tf'));
    },
    lee: v => `$x = ${R(v.x)}$`,
    aviso: (v, p) => (v.x === p.c + p.b - p.a ? 'Sumaste la diferencia: en una proporción las razones se multiplican, no se suman.' : `Los productos cruzados no dan igual: ${p.a} · ${v.x} = ${p.a * v.x} y ${p.b} · ${p.c} = ${p.b * p.c}.`),
    bien: (v, p) => `${p.a} · ${v.x} y ${p.b} · ${p.c} dan los dos ${p.b * p.c}.`,
  });

  // Productos cruzados en dos pasos.  params { a, b, c, metas, fichas, mira, trampas, ok }
  rotula('rz-cruzados', {
    slots: () => [{ x: 244, y: 96, w: 70, h: 38 }, { x: 244, y: 146, w: 70, h: 38 }], alto: () => 172,
    fondo(K, p, f) {
      let h = K.t(110, 34, `${p.a}`, 'B') + K.l(92, 44, 128, 44, 'gr') + K.t(110, 72, `${p.b}`, 'B') + K.t(170, 54, '=', 'B') + K.t(230, 34, `${p.c}`, 'B') + K.l(212, 44, 248, 44, 'gr') + K.t(230, 72, 'x', 'B');
      h += K.f(f, K.l(128, 30, 212, 64, 'lo d') + K.l(128, 64, 212, 30, 'lg d'));
      return h + K.t(196, 102, `${p.a} · x =`, 'b', 'end') + K.t(196, 152, 'x =', 'b', 'end');
    },
  });

  // Tabla de magnitudes: llenar los huecos.  params { fila: [rótulo, rótulo], top: [n…], fijo: [i, valor], huecos: [i…], pie, metas, fichas, mira, trampas, ok }
  const tabla = nombre => rotula(nombre, {
    slots: p => p.huecos.map(i => ({ x: 112 + i * 60, y: 104, w: 56, h: 36 })), alto: () => 162,
    fondo(K, p, f) {
      let h = K.t(10, 58, p.fila[0], 's', 'start') + K.t(10, 110, p.fila[1], 's', 'start') + K.l(84, 34, 84, 126, 'lm') + K.l(10, 78, 334, 78, 'lm');
      p.top.forEach((n, i) => { h += K.t(112 + i * 60, 60, `${mil(n)}`, 'b'); });
      h += K.t(112 + p.fijo[0] * 60, 110, mil(p.fijo[1]), 'b ta');
      return h + K.f(f, K.t(170, 152, p.pie, 's to'));
    },
  });
  tabla('rz-tabla-directa');
  tabla('rz-tabla-inversa');

  // Llaves que llenan un tanque: a más llaves, menos minutos.  params { n0, t0, t, max }   v { k }
  figura('rz-llaves-tanque', {
    ini: () => ({ k: 1 }), manijas: p => [sl('k', 1, p.max, 1, 'llaves abiertas')],
    ok: (v, p) => v.k * p.t === p.n0 * p.t0, sol: p => ({ k: p.n0 * p.t0 / p.t }),
    texto: p => `$${p.n0} \\cdot ${p.t0} = ${p.n0 * p.t0}$ y $${p.n0 * p.t0} \\div ${p.t} = ${p.n0 * p.t0 / p.t}$ llaves`, alto: () => 214, ms: 1800, pie: 'Abre las llaves que hagan falta.',
    dib(v, K, p, f) {
      const k = R(v.k), w = Math.min(22, 240 / k), min = p.n0 * p.t0 / k, lleno = cl(f * p.t / min, 0, 1);
      let h = '';
      for (const i of rango(k)) { const x = 170 + (i - (k - 1) / 2) * w; h += K.r(x - 4, 14, 8, 16, 'fz', 2) + K.f(f, K.l(x, 30, x, 46 + 90 * (1 - lleno), 'la')); }
      h += K.r(100, 46, 140, 104, 'fn', 6) + K.r(102, 148 - 102 * lleno, 136, 102 * lleno, 'fa sn', 4);
      h += K.t(30, 80, `${p.n0} llaves:`, 's tm', 'start') + K.t(30, 98, `${p.t0} min`, 's tm', 'start');
      return h + K.f(f * 2 - 1, K.t(300, 100, `${mil(min)} min`, min === p.t ? 'b to' : 'b tf', 'end') + K.t(300, 120, `meta: ${p.t}`, 's tm', 'end'));
    },
    lee: v => `$${R(v.k)}\\text{ llaves}$`,
    aviso: (v, p) => (v.k < p.n0 ? 'Con menos llaves se tarda más, y aquí se pide terminar más rápido.' : v.k * p.t < p.n0 * p.t0 ? `Con ${v.k} llaves tarda ${mil(p.n0 * p.t0 / v.k)} minutos: todavía no alcanza.` : `Con ${v.k} llaves tarda ${mil(p.n0 * p.t0 / v.k)} minutos: sobran llaves.`),
    bien: (v, p) => `El trabajo es ${p.n0 * p.t0} minutos-llave: entre ${p.t} minutos, ${v.k} llaves.`,
  });

  // Sombras al mismo tiempo: alto y sombra en la misma razón.  params { h1, s1, s2, max }   v { h }
  figura('rz-sombras', {
    ini: () => ({ h: 0 }), manijas: p => [sl('h', 0, p.max, 1, 'metros de alto')],
    ok: (v, p) => v.h * p.s1 === p.h1 * p.s2, sol: p => ({ h: p.h1 * p.s2 / p.s1 }),
    texto: p => `$\\tfrac{${p.h1}}{${p.s1}} = \\tfrac{x}{${p.s2}}$: $x = ${p.h1 * p.s2 / p.s1}$ m`, alto: () => 228, ms: 1700, pie: 'Sube el edificio y comprueba con los rayos del sol.',
    dib(v, K, p, f) {
      const u = 135 / Math.max(p.max, p.s2), y = 158, h = v.h * u;
      let s = K.c(318, 22, 12, 'fG') + K.l(10, y, 330, y, 'gr');
      s += K.r(30, y - p.h1 * u, 6, p.h1 * u, 'fz', 1) + K.l(33, y + 1, 33 + p.s1 * u, y + 1, 'lm gr') + K.t(33, y - p.h1 * u - 8, `${p.h1} m`, 's');
      s += K.r(150, y - h, 46, h, 'fc', 2) + K.l(196, y + 1, 196 + p.s2 * u, y + 1, 'lm gr') + K.t(196 + p.s2 * u / 2, y + 18, `sombra ${p.s2} m`, 's tm');
      s += K.t(84, y + 18, `sombra ${p.s1} m`, 's tm');
      const bien = v.h * p.s1 === p.h1 * p.s2;
      return s + K.f(f, K.l(36, y - p.h1 * u, 33 + p.s1 * u, y, 'lg d') + K.l(196, y - h, 196 + p.s2 * u, y, bien ? 'lo d' : 'lf d') + K.t(150, y - h - 8, `${R(v.h)} m`, 's', 'end'));
    },
    lee: v => `$${R(v.h)}\\text{ m}$`,
    aviso: (v, p) => (v.h === p.s2 + p.h1 - p.s1 ? 'Restaste lo mismo a la sombra: alto y sombra crecen multiplicando, no sumando.' : v.h * p.s1 < p.h1 * p.s2 ? 'El rayo del edificio quedó más acostado que el del palo: el edificio es más alto.' : 'El rayo del edificio quedó más parado que el del palo: el edificio es más bajo.'),
    bien: (v, p) => `Alto y sombra en la misma razón: ${p.h1} es a ${p.s1} como ${v.h} es a ${p.s2}.`,
  });

  // Puntos de una proporcionalidad directa: en la recta que pasa por el origen.  params { pts, x, max, ex, ey }   v { y }
  figura('rz-recta-origen', {
    ini: p => ({ y: p.max }), manijas: p => [alza('y', 0, p.max, 1, 170, 30, 40 + p.x * 45, v => `${R(v.y)}`)],
    ok: (v, p) => v.y * p.pts[0][0] === p.pts[0][1] * p.x, sol: p => ({ y: p.pts[0][1] * p.x / p.pts[0][0] }),
    texto: p => `$y = ${p.pts[0][1] / p.pts[0][0]} \\cdot ${p.x} = ${p.pts[0][1] * p.x / p.pts[0][0]}$`, alto: () => 200, ms: 1500, pie: 'Sube o baja el punto nuevo.',
    dib(v, K, p, f) {
      const X = x => 40 + x * 45, Y = y => 170 - y * 140 / p.max, k = p.pts[0][1] / p.pts[0][0];
      let h = K.l(40, 170, 330, 170, 'lm') + K.l(40, 170, 40, 22, 'lm') + K.t(334, 158, p.ex, 's tm', 'end') + K.t(46, 20, p.ey, 's tm', 'start');
      for (let i = 1; i <= 6; i++) h += K.l(X(i), 166, X(i), 174, 'lm') + K.t(X(i), 188, i, 's tm');
      for (const [a, b] of p.pts) h += K.c(X(a), Y(b), 6, 'fA') + K.t(X(a) - 10, Y(b) + 4, b, 's', 'end');
      return h + K.f(f, K.l(X(0), Y(0), X(6), Y(6 * k), 'lo d')) + K.l(X(p.x), 170, X(p.x), 30, 'ls d');
    },
    lee: v => `$y = ${R(v.y)}$`,
    aviso: (v, p) => (v.y * p.pts[0][0] < p.pts[0][1] * p.x ? 'El punto quedó por debajo de la recta que pasa por el 0 y los demás puntos.' : 'El punto quedó por encima de la recta que pasa por el 0 y los demás puntos.'),
    bien: (v, p) => `Por cada ${p.una} van ${p.pts[0][1] / p.pts[0][0]}: el punto cae en la recta.`,
  });

  // En movimiento: el valor que equilibra.  params { tiros: [{ q, a, b, c, d (uno es null) }] }
  const falta = t => (t.d == null ? t.b * t.c / t.a : t.c == null ? t.a * t.d / t.b : t.b == null ? t.a * t.d / t.c : t.b * t.c / t.d);
  const pon = (t, v) => ['a', 'b', 'c', 'd'].map(k => (t[k] == null ? v : t[k]));
  tiros('rz-tiro-balanza', {
    perilla: () => ({ et: 'Valor', min: 0, max: 40, lee: v => `${v}` }), meta: falta, alto: 190, ms: 1500,
    dib(t, v, K, p, f) {
      const [a, b, c, d] = pon(t, v == null ? '?' : v), fin = f >= 1 && v != null, x = (a * d - b * c) || 0;
      const ang = fin ? cl(x / Math.max(1, b * c) * 18, -14, 14) * Math.min(1, f) : 0;
      return K.t(170, 22, `${a}/${b} = ${c}/${d}`, 'b ta') + balanza(K, 170, 70, ang, fin ? `${a * d}` : `${t.a ?? '?'} · ${t.d ?? '?'}`, fin ? `${b * c}` : `${t.b ?? '?'} · ${t.c ?? '?'}`);
    },
    falla: (t, v) => (v < falta(t) ? 'Quedó corto: multiplica en cruz los dos números que conoces.' : 'Te pasaste: multiplica en cruz los dos números que conoces.'),
    cuenta: t => { const [a, b, c, d] = pon(t, falta(t)); return `${a} \\cdot ${d} = ${b} \\cdot ${c} = ${a * d}`; }, pie: 'Estira hasta el número que falta y suelta.',
  });

  // ============================================================================== 3 · regla de tres
  // Pasar por la unidad.  params { n0, P0, n, max, cosa }   v { k } (miles)
  figura('rz-unidad-camino', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 1, 'miles de pesos')],
    ok: (v, p) => v.k * p.n0 === p.P0 * p.n, sol: p => ({ k: p.P0 * p.n / p.n0 }),
    texto: p => `$${p.P0} \\div ${p.n0} = ${p.P0 / p.n0}$ mil cada uno; $${p.n} \\cdot ${p.P0 / p.n0} = ${p.P0 * p.n / p.n0}$ mil`, alto: () => 214, ms: 1700, pie: 'Mueve el precio de la compra grande.',
    dib(v, K, p, f) {
      const fila = (y, n, cls) => rango(n).map(i => K.r(24 + i * 26, y, 20, 26, cls, 3)).join('');
      let h = fila(16, p.n0, 'fa') + K.t(320, 36, `${p.P0} mil`, 'b', 'end');
      h += K.f(f, fila(58, 1, 'fg') + K.t(320, 78, `${p.P0 / p.n0} mil`, 'b to', 'end') + K.t(60, 78, `1 ${p.cosa}`, 's', 'start'));
      h += fila(100, p.n, 'fa') + K.t(320, 120, `${R(v.k)} mil`, 'b', 'end');
      return h + K.f(f * 2 - 1, K.t(170, 148, `${p.n} · ${p.P0 / p.n0} = ${p.n * p.P0 / p.n0}`, v.k * p.n0 === p.P0 * p.n ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.P0 + p.n - p.n0 ? `Sumaste ${p.n - p.n0} mil por ${p.n - p.n0} ${p.cosa}s más: primero halla cuánto vale uno.` : v.k * p.n0 < p.P0 * p.n ? `Te faltó: halla el precio de un ${p.cosa} y multiplícalo por ${p.n}.` : `Te pasaste: halla el precio de un ${p.cosa} y multiplícalo por ${p.n}.`),
    bien: (v, p) => `Uno vale ${p.P0 / p.n0} mil; ${p.n} valen ${v.k} mil.`,
  });

  // Más pintores, menos días.  params { n0, d0, n, max }   v { k }
  figura('rz-pintores', {
    ini: () => ({ k: 1 }), manijas: p => [sl('k', 1, p.max, 1, 'días de trabajo')],
    ok: (v, p) => v.k * p.n === p.n0 * p.d0, sol: p => ({ k: p.n0 * p.d0 / p.n }),
    texto: p => `$${p.n0} \\cdot ${p.d0} = ${p.n0 * p.d0}$ jornadas; $${p.n0 * p.d0} \\div ${p.n} = ${p.n0 * p.d0 / p.n}$ días`, alto: () => 222, ms: 1700, pie: 'Mueve los días.',
    dib(v, K, p, f) {
      const k = R(v.k), T = p.n0 * p.d0, c = Math.min(14, 300 / Math.max(k, 1));
      let h = K.r(10, 10, 320, 46, 'fc', 4);
      for (const i of rango(p.n)) h += persona(K, 30 + i * 30, 48, 'fg', 0.9);
      h += K.t(320, 30, `${p.n0} pintores: ${p.d0} días`, 's tm', 'end');
      for (const i of rango(p.n)) for (const j of rango(k)) h += K.r(20 + j * c, 70 + i * 14, c - 2, 12, f && i * k + j < T ? 'fo' : 'fa', 2);
      return h + K.f(f * 2 - 1, K.t(170, 172 - 6, `${p.n} · ${k} = ${p.n * k} jornadas; hacen falta ${T}`, p.n * k === T ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ días}$`,
    aviso: (v, p) => (v.k > p.d0 ? 'Con más pintores no se tarda más: la obra sale antes. Es inversa.' : v.k * p.n < p.n0 * p.d0 ? `En ${v.k} días hacen ${v.k * p.n} jornadas y la obra pide ${p.n0 * p.d0}.` : `En ${v.k} días hacen ${v.k * p.n} jornadas: sobran, la obra pide ${p.n0 * p.d0}.`),
    bien: (v, p) => `${p.n} pintores por ${v.k} días son las ${p.n0 * p.d0} jornadas de la obra.`,
  });

  // Hasta dónde llega el carro con la gasolina.  params { L0, km0, L, max, paso }   v { k }
  figura('rz-gasolina', {
    ini: () => ({ k: 0 }), manijas: p => [pista('k', 0, p.max, p.paso, 30, 310, 96, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * p.L0 === p.km0 * p.L, sol: p => ({ k: p.km0 * p.L / p.L0 }),
    texto: p => `$${p.km0} \\div ${p.L0} = ${p.km0 / p.L0}$ km por litro; $${p.L} \\cdot ${p.km0 / p.L0} = ${p.km0 * p.L / p.L0}$ km`, alto: () => 170, ms: 1700, pie: 'Arrastra el carro por la carretera.',
    dib(v, K, p, f) {
      const X = k => 30 + k * 280 / p.max, x = X(v.k);
      let h = K.r(10, 104, 320, 18, 'fc', 3) + K.l(14, 113, 326, 113, 'lm d');
      for (let km = 0; km <= p.max; km += 100) h += K.l(X(km), 124, X(km), 132, 'lm') + K.t(X(km), 148, `${km}`, 's tm');
      h += K.r(x - 22, 80, 44, 16, 'fa', 5) + K.r(x - 12, 70, 24, 12, 'fa', 4) + K.c(x - 12, 100, 5, 'fk') + K.c(x + 12, 100, 5, 'fk');
      h += K.r(14, 10, 140, 42, 'fc', 6) + K.t(84, 28, `${p.L0} L → ${p.km0} km`, 's tm') + K.t(84, 46, `tanque: ${p.L} L`, 's ta');
      const u = p.km0 / p.L0;
      for (const i of rango(p.L)) h += K.f(f * p.L - i, K.l(X(i * u), 64, X(i * u), 70, 'lo'));
      return h + K.f(f * 2 - 1, K.t(320, 34, `${p.L} · ${u} = ${p.L * u} km`, v.k === p.L * u ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${R(v.k)}\\text{ km}$`,
    aviso: (v, p) => (v.k * p.L0 < p.km0 * p.L ? `Todavía le queda gasolina: con un litro anda ${p.km0 / p.L0} km.` : `Se quedaría sin gasolina antes: con un litro anda ${p.km0 / p.L0} km.`),
    bien: (v, p) => `${p.L} litros de ${p.km0 / p.L0} km cada uno: ${v.k} km.`,
  });

  // Más rápido, menos horas.  params { v0, h0, v, max, A, B }   v { k }
  figura('rz-viaje-bus', {
    ini: () => ({ k: 0.5 }), manijas: p => [sl('k', 0.5, p.max, 0.5, 'horas de viaje')],
    ok: (v, p) => Math.abs(v.k * p.v - p.v0 * p.h0) < 1e-6, sol: p => ({ k: p.v0 * p.h0 / p.v }),
    texto: p => `$${p.v0} \\cdot ${p.h0} = ${p.v0 * p.h0}$ km; $${p.v0 * p.h0} \\div ${p.v} = ${mil(p.v0 * p.h0 / p.v)}$ h`, alto: () => 196, ms: 1900, pie: 'Mueve las horas y mira el viaje.',
    dib(v, K, p, f) {
      const D = p.v0 * p.h0, rec = v.k * p.v, X = km => 30 + Math.min(km, D * 1.25) * 220 / D, x = X(rec * f);
      let h = K.l(30, 90, 310, 90, 'ls gr') + K.c(30, 90, 7, 'fk') + K.c(250, 90, 7, 'fk') + K.t(30, 118, p.A, 's', 'start') + K.t(250, 118, p.B, 's');
      h += K.t(140, 112, `${D} km`, 's tm') + K.r(x - 18, 70, 36, 16, 'fg', 4) + K.c(x - 10, 88, 4, 'fk') + K.c(x + 10, 88, 4, 'fk');
      h += K.t(20, 30, `antes: ${p.v0} km/h en ${p.h0} h`, 's tm', 'start') + K.t(20, 50, `ahora: ${p.v} km/h`, 's ta', 'start');
      return h + K.f(f * 2 - 1, K.t(320, 40, `${mil(v.k)} · ${p.v} = ${mil(rec)} km`, Math.abs(rec - D) < 1e-6 ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${mil(v.k)}\\text{ h}$`,
    aviso: (v, p) => (v.k > p.h0 ? 'Yendo más rápido no se demora más: es una proporción inversa.' : v.k * p.v < p.v0 * p.h0 ? `En ${mil(v.k)} h recorre ${mil(v.k * p.v)} km: no llega.` : `En ${mil(v.k)} h recorre ${mil(v.k * p.v)} km: se pasa.`),
    bien: (v, p) => `A ${p.v} km/h, los ${p.v0 * p.h0} km se hacen en ${mil(v.k)} horas.`,
  });

  // Regla de tres compuesta: costureras y días.  params { n0, d0, c0, n, d, max, paso }   v { k }
  const camisas = p => p.c0 * p.n * p.d / (p.n0 * p.d0);
  figura('rz-costureras', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, p.paso, 'camisas')],
    ok: (v, p) => v.k === camisas(p), sol: p => ({ k: camisas(p) }),
    texto: p => `$${p.c0} \\div (${p.n0} \\cdot ${p.d0}) = ${p.c0 / (p.n0 * p.d0)}$ por jornada; $${p.n} \\cdot ${p.d} \\cdot ${p.c0 / (p.n0 * p.d0)} = ${camisas(p)}$`, alto: () => 250, ms: 1800, pie: 'Mueve cuántas camisas salen.',
    dib(v, K, p, f) {
      const c = 22, x0 = 170 - p.d * c / 2, por = p.c0 / (p.n0 * p.d0);
      let h = K.t(170, 20, `${p.n0} costureras · ${p.d0} días → ${p.c0} camisas`, 's tm');
      for (const i of rango(p.n)) for (const j of rango(p.d)) h += K.r(x0 + j * c, 34 + i * 20, c - 3, 17, 'fa', 3) + K.f(f, K.t(x0 + j * c + c / 2 - 1, 47 + i * 20, por, 's'));
      h += K.t(x0 - 8, 40 + p.n * 10, `${p.n}`, 'b', 'end') + K.t(170, 50 + p.n * 20, `${p.d} días`, 's tm');
      return h + K.t(320, 40 + p.n * 10, `${R(v.k)}`, 'b ta', 'end') + K.f(f * 2 - 1, K.t(170, 70 + p.n * 20 + 6, `${p.n * p.d} jornadas · ${por} = ${camisas(p)}`, v.k === camisas(p) ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ camisas}$`,
    aviso: (v, p) => (v.k === p.c0 * p.n / p.n0 ? 'Solo cambiaste las costureras: los días también cambiaron.' : v.k === p.c0 * p.d / p.d0 ? 'Solo cambiaste los días: también hay más costureras.' : v.k < camisas(p) ? 'Salen más: halla cuántas camisas hace una costurera en un día.' : 'Salen menos: halla cuántas camisas hace una costurera en un día.'),
    bien: (v, p) => `Cada jornada da ${p.c0 / (p.n0 * p.d0)} camisas y hay ${p.n * p.d} jornadas: ${v.k}.`,
  });

  // Compuesta: un factor por magnitud, que agranda o achica.  params { base, filas: [[rótulo, de, a]], metas, fichas, mira, trampas, ok }
  rotula('rz-compuesta-factores', {
    slots: () => [{ x: 150, y: 124, w: 62, h: 38 }, { x: 222, y: 124, w: 62, h: 38 }, { x: 300, y: 124, w: 62, h: 38 }], alto: () => 172,
    fondo(K, p, f) {
      let h = p.filas.map(([t, a, b], i) => K.t(20, 28 + i * 30, t, 's', 'start') + K.t(170, 28 + i * 30, `${a}`, 'b') + K.ar(190, 22 + i * 30, 230, 22 + i * 30, 'lm') + K.t(256, 28 + i * 30, `${b}`, 'b')).join('');
      h += K.t(20, 130, `h = ${p.base} ·`, 'b', 'start') + K.t(186, 132, '·', 'B') + K.t(261, 130, '=', 'b');
      return h + K.f(f, K.t(170, 166, p.pie, 's to'));
    },
  });

  // Víveres para más personas: menos días.  params { p0, d0, n, max }   v { k }
  figura('rz-raciones', {
    ini: () => ({ k: 1 }), manijas: p => [sl('k', 1, p.max, 1, 'días que alcanza')],
    ok: (v, p) => v.k * p.n === p.p0 * p.d0, sol: p => ({ k: p.p0 * p.d0 / p.n }),
    texto: p => `$${p.p0} \\cdot ${p.d0} = ${p.p0 * p.d0}$ raciones; $${p.p0 * p.d0} \\div ${p.n} = ${p.p0 * p.d0 / p.n}$ días`, alto: () => 240, ms: 1800, pie: 'Mueve los días.',
    dib(v, K, p, f) {
      const k = R(v.k), T = p.p0 * p.d0, gast = Math.min(T, k * p.n);
      let h = K.p([[30, 30], [110, 30], [118, 120], [22, 120]], 'fg') + K.t(70, 70, `${T}`, 'b') + K.t(70, 90, 'raciones', 's');
      for (const i of rango(p.n)) h += persona(K, 140 + (i % 10) * 18, 40 + Math.floor(i / 10) * 30, 'fa', 0.75);
      for (const j of rango(k)) h += K.r(140 + (j % 12) * 15, 104 + Math.floor(j / 12) * 15, 12, 12, 'fc', 2);
      h += K.t(320, 150, `${k} días`, 's', 'end');
      return h + K.f(f, K.r(22, 120 - 90 * gast / T, 96, 90 * gast / T, 'fn d', 2) + K.t(150, 176, `${p.n} · ${k} = ${k * p.n} de ${T}`, k * p.n === T ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ días}$`,
    aviso: (v, p) => (v.k === p.d0 - (p.n - p.p0) ? 'Restaste un día por persona: la comida se reparte, hay que dividir.' : v.k * p.n < p.p0 * p.d0 ? `En ${v.k} días se comen ${v.k * p.n} raciones: sobra comida.` : `En ${v.k} días harían falta ${v.k * p.n} raciones: no alcanza.`),
    bien: (v, p) => `${p.p0 * p.d0} raciones entre ${p.n} personas: ${v.k} días.`,
  });

  // En movimiento: regla de tres directa o inversa.  params { tiros: [{ q, tipo: 'd' | 'i', a, b, c, ea, eb, cu }] }
  const tres = t => (t.tipo === 'd' ? t.b * t.c / t.a : t.a * t.b / t.c);
  tiros('rz-tiro-tres', {
    perilla: () => ({ et: 'Respuesta', min: 0, max: 40, lee: v => `${v}` }), meta: tres, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, fin = f >= 1, m = tres(t), cls = fin ? (v === m ? 'fo' : 'ff') : 'fa';
      if (t.tipo === 'd') {
        const u = 7;
        return K.t(20, 20, `${t.a} ${t.ea}`, 's tm', 'start') + K.r(20, 28, t.b * u, 28, 'fg', 4) + K.t(26 + t.b * u, 48, `${t.b} ${t.eb}`, 's', 'start') +
          K.t(20, 86, `${t.c} ${t.ea}`, 's ta', 'start') + K.r(20, 94, k * u, 28, cls, 4) + K.f(fin ? 1 : 0, K.t(26 + k * u, 114, `${v}`, 'b', 'start'));
      }
      const W = x => Math.min(300, x * 12), H = x => Math.min(120, x * 6);
      return K.t(20, 20, `${t.a} ${t.ea}: ${t.b} ${t.eb}`, 's tm', 'start') + K.r(20, 150 - H(t.b), W(t.a), H(t.b), 'fg d', 2) +
        K.r(20, 150 - H(k), W(t.c), H(k), cls, 2) + K.t(320, 40, `${t.c} ${t.ea}`, 's ta', 'end') + K.f(fin ? 1 : 0, K.t(320, 62, `${v} ${t.eb}`, 'b', 'end'));
    },
    falla: (t, v) => (t.tipo === 'i' && v === t.b * t.c / t.a ? 'La hiciste directa, pero aquí al aumentar una la otra disminuye.' : v < tres(t) ? 'Quedó corto: decide primero si es directa o inversa y pasa por la unidad.' : 'Te pasaste: decide primero si es directa o inversa y pasa por la unidad.'),
    cuenta: t => t.cu, pie: 'Estira hasta la respuesta y suelta.',
  });

  // ============================================================================== 4 · porcentajes
  // De cada cien: pasar un grupo a la cuadrícula de 100.  params { parte, total, cosa }   v { k }
  figura('rz-pinta-cien', {
    ini: () => ({ k: 0 }), manijas: () => [sl('k', 0, 100, 1, 'casillas pintadas')],
    ok: (v, p) => v.k * p.total === p.parte * 100, sol: p => ({ k: p.parte * 100 / p.total }),
    texto: p => `$100 \\div ${p.total} = ${100 / p.total}$ casillas por ${p.cosa}; $${p.parte} \\cdot ${100 / p.total} = ${p.parte * 100 / p.total}\\,\\%$`, alto: () => 214, ms: 1600, pie: 'Pinta las casillas.',
    dib(v, K, p, f) {
      const c = Math.ceil(Math.sqrt(p.total)), e = Math.min(16, 104 / c);
      let h = '';
      for (const i of rango(p.total)) h += K.c(30 + (i % c) * e, 26 + Math.floor(i / c) * e, e * 0.36, i < p.parte ? 'fG' : 'fc');
      h += K.t(20, 14, `${p.parte} de ${p.total} ${p.cosa}s`, 's tm', 'start') + cien(K, 186, 14, 13, v.k);
      return h + K.f(f * 2 - 1, K.t(250, 162, `cada uno = ${100 / p.total} casillas`, 's tm') + K.t(76, 162, `${R(v.k)} %`, v.k * p.total === p.parte * 100 ? 'b to' : 'b tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.parte ? `Pintaste ${p.parte} casillas, pero el grupo no es de 100: cada ${p.cosa} vale ${100 / p.total} casillas.` : v.k * p.total < p.parte * 100 ? `Faltan casillas: cada ${p.cosa} vale ${100 / p.total} de las 100.` : `Sobran casillas: cada ${p.cosa} vale ${100 / p.total} de las 100.`),
    bien: (v, p) => `${p.parte} ${p.cosa}s de ${100 / p.total} casillas: ${v.k} de cada 100.`,
  });

  // El porcentaje de una cantidad, en una barra que es el 100 %.  params { total, pc, paso, que }   v { k } (miles)
  figura('rz-ahorro-porc', {
    ini: () => ({ k: 0 }), manijas: p => [pista('k', 0, p.total, p.paso, 20, 320, 70, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * 100 === p.total * p.pc, sol: p => ({ k: p.total * p.pc / 100 }),
    texto: p => `$10\\,\\% = ${mil(p.total / 10)}$; $${p.pc}\\,\\% = ${mil(p.total * p.pc / 100)}$ mil`, alto: () => 150, ms: 1500, pie: 'Arrastra el corte por la barra.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.total;
      let h = K.t(20, 20, `${p.que}: ${p.total} mil = 100 %`, 's tm', 'start') + cienPor(K, 20, 54, 300, 32, false) + K.r(20, 54, X(v.k) - 20, 32, 'fa', 3) + K.l(X(v.k), 46, X(v.k), 92, 'gr');
      for (let i = 0; i < 10; i++) h += K.f(f * 2 - i / 10, K.t(20 + (i + 0.5) * 30, 108, mil(p.total / 10), 's'));
      return h + K.f(f * 2 - 1, K.t(170, 134, `cada décimo vale ${mil(p.total / 10)}: el ${p.pc} % es ${mil(p.total * p.pc / 100)}`, v.k * 100 === p.total * p.pc ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.pc ? `Pusiste ${p.pc} mil: el ${p.pc} % es de ${p.total} mil, no ${p.pc} pesos de cada mil.` : v.k * 100 < p.total * p.pc ? `Te faltó: cada 10 % de ${p.total} mil vale ${mil(p.total / 10)}.` : `Te pasaste: cada 10 % de ${p.total} mil vale ${mil(p.total / 10)}.`),
    bien: (v, p) => `El ${p.pc} % de ${p.total} mil son ${v.k} mil.`,
  });

  // Qué porcentaje del bus va ocupado.  params { total, ocup }   v { k }
  figura('rz-bus-sillas', {
    ini: () => ({ k: 0 }), manijas: () => [pista('k', 0, 100, 5, 20, 320, 150, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * p.total === p.ocup * 100, sol: p => ({ k: p.ocup * 100 / p.total }),
    texto: p => `$\\tfrac{${p.ocup}}{${p.total}} = \\tfrac{${p.ocup * 100 / p.total}}{100} = ${p.ocup * 100 / p.total}\\,\\%$`, alto: () => 186, ms: 1500, pie: 'Arrastra el porcentaje.',
    dib(v, K, p, f) {
      const col = p.total / 4, w = Math.min(26, 270 / col);
      let h = K.r(14, 8, 312, 104, 'fc', 16) + K.r(22, 16, 30, 28, 'fz', 4);
      for (const i of rango(p.total)) { const c = Math.floor(i / 4), r = i % 4; h += K.r(60 + c * w, 18 + r * 22 + (r > 1 ? 6 : 0), w - 4, 18, i < p.ocup ? 'fg' : 'fc', 3); }
      h += cienPor(K, 20, 140, 300, 20) + K.r(20, 140, v.k * 3, 20, 'fa', 3);
      const g = p.total / 10;
      return h + K.f(f, K.t(170, 128, `10 % = ${g} sillas: ${p.ocup} sillas = ${p.ocup * 10 / g} %`, v.k * p.total === p.ocup * 100 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.ocup ? `Dijiste ${p.ocup} %: son ${p.ocup} sillas de ${p.total}, no de 100.` : v.k * p.total < p.ocup * 100 ? `Te quedaste corto: cada 10 % del bus son ${p.total / 10} sillas.` : `Te pasaste: cada 10 % del bus son ${p.total / 10} sillas.`),
    bien: (v, p) => `${p.ocup} de ${p.total} son ${v.k} de cada 100.`,
  });

  // Hallar el total: se sabe cuánto es un porcentaje.  params { parte, pc, max, paso, que }   v { k }
  figura('rz-hallar-total', {
    ini: p => ({ k: p.paso * 2 }), manijas: p => [pista('k', p.paso * 2, p.max, p.paso, 20 + p.paso * 2 * 290 / p.max, 310, 90, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * p.pc === p.parte * 100, sol: p => ({ k: p.parte * 100 / p.pc }),
    texto: p => `$1\\,\\% = ${mil(p.parte / p.pc)}$; $100\\,\\% = ${mil(p.parte * 100 / p.pc)}$ mil`, alto: () => 150, ms: 1600, pie: 'Estira la barra hasta el total.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 290 / p.max, x = X(v.k);
      let h = K.t(20, 24, `${p.que}: ${p.parte} mil son el ${p.pc} %`, 's tm', 'start') + K.r(20, 62, x - 20, 28, 'fc', 4) + K.r(20, 62, X(p.parte) - 20, 28, 'fg', 4) + K.l(x, 54, x, 98, 'gr');
      const corte = X(v.k * p.pc / 100);
      return h + K.f(f, K.l(corte, 56, corte, 96, 'la d') + K.t(corte, 116, `${p.pc} % de ${R(v.k)} = ${mil(v.k * p.pc / 100)}`, v.k * p.pc === p.parte * 100 ? 's to' : 's tf', corte < 120 ? 'start' : 'middle'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => `El ${p.pc} % de ${v.k} mil es ${mil(v.k * p.pc / 100)} mil, no ${p.parte}: ${v.k * p.pc < p.parte * 100 ? 'el total es más grande' : 'el total es más pequeño'}.`,
    bien: (v, p) => `Si el ${p.pc} % es ${p.parte}, el 1 % es ${mil(p.parte / p.pc)} y el total ${v.k}.`,
  });

  // Porcentajes de cabeza.  params { filas: [[pc, n]], metas, fichas, mira, trampas, ok }
  rotula('rz-cabeza', {
    slots: p => p.filas.map((_, i) => ({ x: 276, y: 30 + i * 52, w: 72, h: 38 })), alto: p => p.filas.length * 52 + 10,
    fondo: (K, p, f) => p.filas.map(([pc, n], i) => {
      const y = 30 + i * 52, w = 120 * pc / 100;
      return K.t(20, y + 6, `${pc} % de ${n}`, 'b', 'start') + K.r(130, y - 8, 120, 16, 'fc', 3) + K.r(130, y - 8, w, 16, 'fa', 3) + K.f(f, K.t(190, y + 24, pc === 10 ? '÷ 10' : pc === 25 ? '÷ 4' : pc === 50 ? '÷ 2' : `${pc} %`, 's to'));
    }).join(''),
  });

  // Porcentaje y fracción: la misma parte del cuadro.  params { pcs: [n…], metas, fichas, mira, trampas, ok }
  rotula('rz-porc-fraccion', {
    slots: p => p.pcs.map((_, i) => ({ x: 270, y: 34 + i * 56, w: 70, h: 40 })), alto: p => p.pcs.length * 56 + 12,
    fondo: (K, p, f) => p.pcs.map((n, i) => { const y = 14 + i * 56; return cien(K, 30, y, 4.2, n) + K.t(120, y + 26, `${n} %`, 'b', 'start') + K.f(f, K.t(196, y + 26, `${n}/100`, 's to')); }).join(''),
  });

  // Llenar el tanque hasta un porcentaje.  params { cap, pc, paso }   v { k } (litros)
  figura('rz-tanque-porc', {
    ini: () => ({ k: 0 }), manijas: p => [alza('k', 0, p.cap, p.paso, 170, 30, 170, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * 100 === p.cap * p.pc, sol: p => ({ k: p.cap * p.pc / 100 }),
    texto: p => `$${p.cap} \\cdot ${p.pc / 100} = ${mil(p.cap * p.pc / 100)}$ litros`, alto: () => 196, ms: 1500, pie: 'Sube el nivel del agua.',
    dib(v, K, p, f) {
      const Y = k => 170 - k * 140 / p.cap, y = Y(v.k);
      let h = K.r(120, 30, 100, 140, 'fn', 8) + K.r(122, y, 96, 170 - y, 'fa sn', 4) + K.t(20, 192, `tanque de ${p.cap} L`, 's tm', 'start') + K.t(170, 20, `llenar al ${p.pc} %`, 's ta');
      for (const q of [25, 50, 75, 100]) h += K.l(108, 170 - q * 1.4, 120, 170 - q * 1.4, 'lm') + K.t(104, 175 - q * 1.4, `${q} %`, 's tm', 'end');
      return h + K.f(f, K.l(220, Y(p.cap * p.pc / 100), 250, Y(p.cap * p.pc / 100), 'lo gr') + K.t(256, Y(p.cap * p.pc / 100) + 5, `${p.pc} % = ${mil(p.cap * p.pc / 100)} L`, 's to', 'start') + K.t(250, 186, `tienes ${R(v.k)} L`, 's', 'start'));
    },
    lee: v => `$${R(v.k)}\\text{ L}$`,
    aviso: (v, p) => (v.k === p.pc ? `Pusiste ${p.pc} litros: el tanque no es de 100 litros, sino de ${p.cap}.` : v.k * 100 < p.cap * p.pc ? 'El agua quedó por debajo del porcentaje pedido.' : 'El agua quedó por encima del porcentaje pedido.'),
    bien: (v, p) => `El ${p.pc} % de ${p.cap} litros son ${v.k} litros.`,
  });

  // En movimiento: pintar el porcentaje en la cuadrícula.  params { tiros: [{ q, parte, total, c }] }
  const pct = t => t.parte * 100 / t.total;
  tiros('rz-tiro-cien', {
    perilla: () => ({ et: 'Por ciento', min: 0, max: 100, lee: v => `${v} %` }), meta: pct, alto: 160, ms: 1500,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f;
      let h = cien(K, 110, 14, 13, k, f >= 1 ? (v === pct(t) ? 'fo' : 'ff') : 'fa');
      h += K.t(20, 40, `${t.parte}`, 'B', 'start') + K.t(20, 66, `de ${t.total}`, 's tm', 'start');
      return h + K.f(f >= 1 ? 1 : 0, K.t(320, 80, `${v} %`, 'b', 'end'));
    },
    falla: (t, v) => (v === t.parte ? `Pintaste ${t.parte}: el total es ${t.total}, no 100.` : v < pct(t) ? 'Quedó corto: pasa la fracción a algo sobre 100.' : 'Te pasaste: pasa la fracción a algo sobre 100.'),
    cuenta: t => t.c, pie: 'Estira hasta el porcentaje y suelta.',
  });

  // ============================================================================== 5 · aumentos y descuentos
  // El precio con descuento en la etiqueta.  params { P, d, max, cosa }   v { k } (miles)
  figura('rz-etiqueta-desc', {
    ini: () => ({ k: 0 }), manijas: p => [pista('k', 0, p.max, 1, 20, 320, 104, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * 100 === p.P * (100 - p.d), sol: p => ({ k: p.P * (100 - p.d) / 100 }),
    texto: p => `$${p.P} \\cdot ${mil((100 - p.d) / 100)} = ${mil(p.P * (100 - p.d) / 100)}$ mil`, alto: () => 160, ms: 1600, pie: 'Arrastra el precio nuevo.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.max, D = p.P * p.d / 100;
      let h = etiqueta(K, 20, 8, 130, 36, `${p.P} mil`, 'fc') + K.l(48, 26, 140, 26, 'lf') + etiqueta(K, 170, 8, 100, 36, `− ${p.d} %`, 'ff') + K.t(330, 30, p.cosa, 's tm', 'end');
      h += K.r(20, 60, X(p.P) - 20, 24, 'fc', 3) + K.r(20, 90, X(v.k) - 20, 24, 'fa', 3);
      return h + K.f(f, K.r(X(p.P - D), 60, X(p.P) - X(p.P - D), 24, 'ff d', 3) + K.t(170, 144, `se quitan ${mil(D)}: quedan ${mil(p.P - D)}`, v.k * 100 === p.P * (100 - p.d) ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.P - p.d ? `Le quitaste ${p.d} mil: el ${p.d} % de ${p.P} mil son ${mil(p.P * p.d / 100)} mil.` : v.k === p.P * p.d / 100 ? 'Ese es el descuento, no lo que se paga.' : v.k * 100 < p.P * (100 - p.d) ? 'Quitaste de más.' + ` Se paga el ${100 - p.d} % del precio.` : `Quitaste de menos. Se paga el ${100 - p.d} % del precio.`),
    bien: (v, p) => `Se paga el ${100 - p.d} % de ${p.P} mil: ${v.k} mil.`,
  });

  // Un solo factor para cada cambio.  params { cambios: [pc con signo], metas, fichas, mira, trampas, ok }
  rotula('rz-factor', {
    slots: p => p.cambios.map((_, i) => ({ x: 274, y: 32 + i * 52, w: 84, h: 38 })), alto: p => p.cambios.length * 52 + 10,
    fondo: (K, p, f) => p.cambios.map((c, i) => {
      const y = 32 + i * 52;
      return K.t(20, y + 6, `${c > 0 ? 'sube' : 'baja'} ${Math.abs(c)} %`, 'b', 'start') + (c > 0 ? K.ar(140, y + 10, 140, y - 10, 'lo gr') : K.ar(140, y - 10, 140, y + 10, 'lf gr')) +
        K.f(f, K.t(196, y + 6, `${100 + c} %`, 's to'));
    }).join(''),
  });

  // La factura con IVA.  params { base, iva, min, max }   v { k } (miles, de a 0.2)
  figura('rz-iva', {
    ini: p => ({ k: p.min }), manijas: p => [sl('k', p.min, p.max, 0.2, 'total en miles')],
    ok: (v, p) => Math.abs(v.k - p.base * (100 + p.iva) / 100) < 1e-6, sol: p => ({ k: r2(p.base * (100 + p.iva) / 100) }),
    texto: p => `$${p.base} \\cdot ${mil((100 + p.iva) / 100)} = ${mil(p.base * (100 + p.iva) / 100)}$ mil`, alto: () => 196, ms: 1500, pie: 'Mueve el total de la factura.',
    dib(v, K, p, f) {
      const iva = p.base * p.iva / 100;
      let h = K.r(70, 8, 200, 122, 'fc', 4) + K.t(170, 28, 'FACTURA', 's tm');
      h += K.t(84, 52, 'subtotal', 's', 'start') + K.t(256, 52, `${mil(p.base)} mil`, 's', 'end');
      h += K.t(84, 74, `IVA ${p.iva} %`, 's', 'start') + K.t(256, 74, f ? `${mil(iva)} mil` : '?', 's', 'end') + K.l(84, 86, 256, 86, 'lm');
      h += K.t(84, 110, 'total', 'b', 'start') + K.t(256, 110, `${mil(v.k)} mil`, 'b ta', 'end');
      return h + K.f(f, K.t(170, 148, `${mil(p.base)} + ${mil(iva)} = ${mil(p.base + iva)}`, Math.abs(v.k - p.base - iva) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${mil(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (Math.abs(v.k - p.base - p.iva / 10) < 1e-6 ? `Sumaste ${mil(p.iva / 10)} mil: el ${p.iva} % de ${p.base} mil es más.` : v.k < p.base * (1 + p.iva / 100) ? 'Al total le falta parte del IVA.' : 'El total quedó con más IVA del que corresponde.'),
    bien: (v, p) => `${p.base} mil por ${mil(1 + p.iva / 100)} son ${mil(v.k)} mil.`,
  });

  // La cuenta con propina, repartida.  params { cuenta, pc, n, metas, fichas, mira, trampas, ok }
  rotula('rz-propina', {
    slots: () => [{ x: 276, y: 96, w: 92, h: 36 }, { x: 276, y: 140, w: 92, h: 36 }, { x: 276, y: 184, w: 92, h: 36 }], alto: () => 210,
    fondo(K, p, f) {
      let h = K.r(110, 18, 120, 40, 'fg', 8) + K.t(170, 44, `cuenta ${mil(p.cuenta)}`, 's');
      for (const i of rango(p.n)) h += persona(K, 40 + i * 24, 52, 'fa', 0.9);
      h += K.t(320, 44, `propina ${p.pc} %`, 's tm', 'end');
      h += [`propina (${p.pc} %)`, 'total', `cada uno (${p.n})`].map((t, i) => K.t(220, 101 + i * 44, t, 's', 'end')).join('');
      return h + K.f(f, K.t(170, 76, `${p.pc} % = cuenta ÷ ${100 / p.pc}`, 's to'));
    },
  });

  // Del precio con descuento al precio original.  params { pagado, d, min, max, paso }   v { k }
  figura('rz-precio-original', {
    ini: p => ({ k: p.min }), manijas: p => [pista('k', p.min, p.max, p.paso, 20 + p.min * 300 / p.max, 320, 96, v => `${R(v.k)}`)],
    ok: (v, p) => v.k * (100 - p.d) === p.pagado * 100, sol: p => ({ k: p.pagado * 100 / (100 - p.d) }),
    texto: p => `$${p.pagado} \\div ${mil((100 - p.d) / 100)} = ${mil(p.pagado * 100 / (100 - p.d))}$ mil`, alto: () => 156, ms: 1600, pie: 'Estira el precio de antes.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.max, x = X(v.k), paga = v.k * (100 - p.d) / 100;
      let h = etiqueta(K, 20, 10, 150, 34, `pagaste ${p.pagado} mil`, 'fg', 's') + K.t(320, 32, `− ${p.d} %`, 'b tf', 'end');
      h += K.r(20, 82, x - 20, 28, 'fc', 3) + K.l(x, 74, x, 118, 'gr');
      return h + K.f(f, K.r(20, 82, X(paga) - 20, 28, 'fa', 3) + K.t(170, 140, `${100 - p.d} % de ${R(v.k)} = ${mil(paga)}`, Math.abs(paga - p.pagado) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.pagado + p.d ? `Sumaste ${p.d} mil: el descuento fue un porcentaje del precio de antes.` : `Si costaba ${v.k} mil, con ${p.d} % menos pagarías ${mil(v.k * (100 - p.d) / 100)} mil, no ${p.pagado}.`),
    bien: (v, p) => `El ${100 - p.d} % de ${v.k} mil son los ${p.pagado} mil que pagaste.`,
  });

  // Quitar el IVA: dividir, no restar.  params { con, metas, fichas, mira, trampas, ok }
  rotula('rz-quita-iva', {
    slots: () => [{ x: 168, y: 90, w: 64, h: 38 }, { x: 284, y: 90, w: 86, h: 38 }], alto: () => 160,
    fondo: (K, p, f) => etiqueta(K, 70, 6, 200, 34, `con IVA: ${mil(p.con)}`, 'fg', 's') + K.t(14, 96, `${mil(p.con)} ÷`, 'b', 'start') + K.t(222, 96, '=', 'b') +
      K.f(f, K.r(20, 128, 252, 16, 'fa', 3) + K.r(272, 128, 48, 16, 'ff', 3) + K.t(146, 156, 'sin IVA: 100 %', 's to') + K.t(296, 156, '19 %', 's tf')),
  });

  // Cuánto subió, en porcentaje.  params { a, b, max }   v { k }
  figura('rz-cuanto-subio', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 5, 'por ciento que subió')],
    ok: (v, p) => v.k * p.a === (p.b - p.a) * 100, sol: p => ({ k: (p.b - p.a) * 100 / p.a }),
    texto: p => `$\\tfrac{${p.b - p.a}}{${p.a}} = ${mil((p.b - p.a) / p.a)} = ${(p.b - p.a) * 100 / p.a}\\,\\%$`, alto: () => 196, ms: 1600, pie: 'Mueve el porcentaje.',
    dib(v, K, p, f) {
      const u = 280 / p.b, k = R(v.k);
      let h = K.t(20, 22, `antes ${p.a} mil`, 's', 'start') + K.r(20, 30, p.a * u, 24, 'fg', 3) + K.t(20, 78, `ahora ${p.b} mil`, 's', 'start') + K.r(20, 86, p.b * u, 24, 'fa', 3);
      h += K.r(20 + p.a * u, 86, (p.b - p.a) * u, 24, 'ff', 3) + K.t(320, 22, `sube ${k} %`, 'b ta', 'end');
      const t = p.a * k / 100;
      return h + K.f(f, K.r(20 + p.a * u, 30, t * u, 24, 'fn d', 3) + K.t(170, 134, `${k} % de ${p.a} = ${mil(t)} mil; subió ${p.b - p.a}`, Math.abs(t - (p.b - p.a)) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.b - p.a ? `Subió ${p.b - p.a} mil, pero el porcentaje se mide sobre el precio de antes, ${p.a}.` : v.k * p.a < (p.b - p.a) * 100 ? `El ${v.k} % de ${p.a} se queda corto frente a lo que subió.` : `El ${v.k} % de ${p.a} es más de lo que subió.`),
    bien: (v, p) => `${p.b - p.a} sobre ${p.a} es el ${v.k} %.`,
  });

  // En movimiento: el precio con el cambio.  params { tiros: [{ q, P, pc, c }] }
  const nuevo = t => R(t.P * (100 + t.pc) / 100);
  tiros('rz-tiro-factor', {
    perilla: () => ({ et: 'Precio', min: 0, max: 100, lee: v => `${v} mil` }), meta: nuevo, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const u = 2.8, k = (v || 0) * f, fin = f >= 1;
      return K.t(20, 20, `antes: ${t.P} mil`, 's tm', 'start') + K.r(20, 28, t.P * u, 30, 'fg', 4) + K.t(320, 20, `${t.pc > 0 ? '+' : '−'} ${Math.abs(t.pc)} %`, 'b ta', 'end') +
        K.r(20, 78, k * u, 30, fin ? (v === nuevo(t) ? 'fo' : 'ff') : 'fa', 4) + K.f(fin ? 1 : 0, K.t(320, 132, `${v} mil`, 'b', 'end'));
    },
    falla: (t, v) => (v === t.P + t.pc ? `Sumaste ${t.pc} mil: el ${Math.abs(t.pc)} % se saca del precio.` : v < nuevo(t) ? 'Quedó corto: multiplica por el factor del cambio.' : 'Te pasaste: multiplica por el factor del cambio.'),
    cuenta: t => t.c, pie: 'Estira hasta el precio nuevo y suelta.',
  });

  // ============================================================================== 6 · cambios sucesivos
  // Subir y luego bajar el mismo porcentaje.  params { P, a, b, min, max }   v { k }
  const dosPasos = p => [p.P * (100 + p.a) / 100, p.P * (100 + p.a) * (100 + p.b) / 10000];
  figura('rz-dos-escalones', {
    ini: p => ({ k: p.min }), manijas: p => [sl('k', p.min, p.max, 1, 'precio final en miles')],
    ok: (v, p) => v.k === dosPasos(p)[1], sol: p => ({ k: dosPasos(p)[1] }),
    texto: p => { const [m, z] = dosPasos(p); return `$${p.P} \\cdot ${mil(1 + p.a / 100)} = ${m}$; $${m} \\cdot ${mil(1 + p.b / 100)} = ${z}$`; }, alto: () => 222, ms: 1800, pie: 'Mueve el precio final.',
    dib(v, K, p, f) {
      const [m] = dosPasos(p), H = x => x * 120 / p.max;
      const barra = (x, val, cls, t) => K.r(x, 150 - H(val), 60, H(val), cls, 4) + K.t(x + 30, 144 - H(val), t, 's');
      let h = K.l(14, 150, 326, 150, 'lm') + barra(30, p.P, 'fg', `${p.P}`) + K.t(60, 168, 'antes', 's tm');
      h += K.f(f, barra(140, m, 'fc', `${mil(m)}`) + K.t(170, 168 - 0, `${p.a > 0 ? '+' : '−'}${Math.abs(p.a)} %`, 's tm'));
      h += barra(250, v.k, 'fa', `${R(v.k)}`) + K.t(280, 168, `${p.b > 0 ? '+' : '−'}${Math.abs(p.b)} %`, 's tm');
      return h + K.l(30, 150 - H(p.P), 310, 150 - H(p.P), 'ls d');
    },
    lee: v => `$${R(v.k)}\\text{ mil}$`,
    aviso: (v, p) => (v.k === p.P ? `No vuelve a ${p.P}: el segundo cambio se calcula sobre ${mil(dosPasos(p)[0])}, no sobre ${p.P}.` : v.k < dosPasos(p)[1] ? 'Quedó más bajo de lo que da: aplica los dos cambios en orden.' : 'Quedó más alto de lo que da: aplica los dos cambios en orden.'),
    bien: (v, p) => `Primero ${mil(dosPasos(p)[0])}, después ${v.k}.`,
  });

  // Dos factores, un solo factor.  params { f1, f2, metas, fichas, mira, trampas, ok }
  rotula('rz-factor-total', {
    slots: () => [{ x: 250, y: 100, w: 84, h: 38 }, { x: 250, y: 150, w: 106, h: 38 }], alto: () => 176,
    fondo: (K, p, f) => K.r(16, 22, 64, 34, 'fg', 6) + K.t(48, 44, '100', 's') + K.ar(84, 39, 140, 39, 'lm') + K.t(112, 30, `× ${p.f1}`, 's ta') + K.r(144, 22, 64, 34, 'fc', 6) +
      K.f(f, K.t(176, 44, mil(100 * p.f1), 's')) + K.ar(212, 39, 268, 39, 'lm') + K.t(240, 30, `× ${p.f2}`, 's ta') + K.r(272, 22, 56, 34, 'fc', 6) + K.f(f, K.t(300, 44, mil(100 * p.f1 * p.f2), 's')) +
      K.t(196, 106, 'un solo factor:', 's', 'end') + K.t(196, 156, 'cambio total:', 's', 'end'),
  });

  // El mismo cambio repetido.  params { P0, pc, n, min, max, paso, que }   v { k }
  const repite = p => p.P0 * Math.pow(1 + p.pc / 100, p.n);
  figura('rz-repite', {
    ini: p => ({ k: p.min }), manijas: p => [sl('k', p.min, p.max, p.paso, `${p.que} al final`)],
    ok: (v, p) => Math.abs(v.k - repite(p)) < 1e-6, sol: p => ({ k: r2(repite(p)) }),
    texto: p => `$${mil(p.P0)} \\cdot ${mil(1 + p.pc / 100)}^{${p.n}} = ${mil(repite(p))}$`, alto: () => 236, ms: 1900, pie: 'Mueve el valor final.',
    dib(v, K, p, f) {
      const w = 260 / (p.n + 1), H = x => x * 130 / p.max;
      let h = K.l(14, 160, 326, 160, 'lm');
      for (let i = 0; i <= p.n; i++) {
        const val = i === p.n ? v.k : p.P0 * Math.pow(1 + p.pc / 100, i), x = 30 + i * w;
        const vis = i === 0 || i === p.n ? 1 : f * (p.n) - (i - 1);
        h += K.f(vis, K.r(x, 160 - H(val), w - 14, H(val), i === p.n ? 'fa' : 'fg', 4) + K.t(x + (w - 14) / 2, 154 - H(val), mil(val), 's')) + K.t(x + (w - 14) / 2, 178, i === 0 ? 'hoy' : `${i}.º`, 's tm');
      }
      return h;
    },
    lee: v => `$${mil(v.k)}$`,
    aviso: (v, p) => (Math.abs(v.k - p.P0 * (1 + p.n * p.pc / 100)) < 1e-6 ? `Sumaste el mismo aumento ${p.n} veces: cada ${p.pc} % se saca de lo que hay en ese momento.` : v.k < repite(p) ? 'Se queda corto: multiplica por el factor una vez por cada periodo.' : 'Se pasa: multiplica por el factor una vez por cada periodo.'),
    bien: (v, p) => `Por ${mil(1 + p.pc / 100)} ${p.n} veces: ${mil(v.k)}.`,
  });

  // Dos descuentos seguidos equivalen a uno.  params { a, b, max }   v { k }
  const unoSolo = p => 100 - (100 - p.a) * (100 - p.b) / 100;
  figura('rz-dos-descuentos', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, 5, 'descuento total en %')],
    ok: (v, p) => v.k === unoSolo(p), sol: p => ({ k: unoSolo(p) }),
    texto: p => `$${mil(1 - p.a / 100)} \\cdot ${mil(1 - p.b / 100)} = ${mil(1 - unoSolo(p) / 100)}$: descuento del $${unoSolo(p)}\\,\\%$`, alto: () => 200, ms: 1700, pie: 'Mueve el descuento total.',
    dib(v, K, p, f) {
      const m = 100 - p.a, z = 100 * (1 - unoSolo(p) / 100), k = R(v.k);
      let h = etiqueta(K, 10, 14, 90, 32, '100', 'fg') + K.ar(104, 30, 124, 30, 'lm') + K.t(114, 62, `− ${p.a} %`, 's tf');
      h += etiqueta(K, 126, 14, 80, 32, f ? `${m}` : '?', 'fc') + K.ar(210, 30, 230, 30, 'lm') + K.t(220, 62, `− ${p.b} %`, 's tf') + etiqueta(K, 232, 14, 90, 32, f ? `${mil(z)}` : '?', 'fc');
      h += K.r(20, 84, 300, 20, 'fc', 3) + K.r(20, 84, 3 * (100 - k), 20, 'fa', 3) + K.t(320, 124, `uno solo de ${k} %`, 's ta', 'end');
      return h + K.f(f, K.t(20, 124, `queda ${mil(z)} de 100`, k === unoSolo(p) ? 's to' : 's tf', 'start'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.a + p.b ? `Sumar ${p.a} y ${p.b} da ${p.a + p.b}, pero el segundo descuento se saca de ${100 - p.a}, no de 100.` : v.k < unoSolo(p) ? 'Es un descuento más grande: sigue la etiqueta paso a paso desde 100.' : 'Es un descuento más pequeño: sigue la etiqueta paso a paso desde 100.'),
    bien: (v, p) => `De 100 queda ${mil(100 - unoSolo(p))}: el descuento total es ${v.k} %.`,
  });

  // Después de bajar, cuánto hay que subir para volver.  params { d, max, paso }   v { k }
  const vuelve = p => 100 * p.d / (100 - p.d);
  figura('rz-vuelve', {
    ini: () => ({ k: 0 }), manijas: p => [sl('k', 0, p.max, p.paso, 'por ciento que sube')],
    ok: (v, p) => Math.abs(v.k - vuelve(p)) < 1e-6, sol: p => ({ k: vuelve(p) }),
    texto: p => `$${100 - p.d} \\cdot (1 + x) = 100$: $x = \\tfrac{${p.d}}{${100 - p.d}} = ${mil(vuelve(p))}\\,\\%$`, alto: () => 196, ms: 1700, pie: 'Mueve cuánto sube.',
    dib(v, K, p, f) {
      const u = 2.4, b = 100 - p.d, sube = b * v.k / 100;
      let h = K.t(20, 20, 'antes 100', 's tm', 'start') + K.r(20, 28, 100 * u, 24, 'fg', 3) + K.t(20, 76, `bajó ${p.d} %: queda ${b}`, 's', 'start') + K.r(20, 84, b * u, 24, 'fc', 3);
      h += K.r(20 + b * u, 84, Math.min(sube, 140 - b) * u, 24, 'fa', 3) + K.l(20 + 100 * u, 22, 20 + 100 * u, 116, 'ls d') + K.t(320, 76, `sube ${R(v.k)} %`, 'b ta', 'end');
      return h + K.f(f, K.t(170, 136, `${R(v.k)} % de ${b} = ${mil(sube)}: llega a ${mil(b + sube)}`, Math.abs(b + sube - 100) < 1e-6 ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.k)}\\,\\%$`,
    aviso: (v, p) => (v.k === p.d ? `Subir ${p.d} % sobre ${100 - p.d} da ${mil((100 - p.d) * (1 + p.d / 100))}: no alcanza a volver.` : v.k < vuelve(p) ? 'No alcanza a volver a 100: hace falta subir más.' : 'Se pasa de 100: hace falta subir menos.'),
    bien: (v, p) => `${100 - p.d} más su ${mil(v.k)} % vuelve justo a 100.`,
  });

  // Lo que vale la moto cada año.  params { P, pc, n, min, max, paso }   v { k } (millones)
  const vale = p => p.P * Math.pow(1 - p.pc / 100, p.n);
  figura('rz-depreciacion', {
    ini: p => ({ k: p.max }), manijas: p => [sl('k', p.min, p.max, p.paso, 'millones al final')],
    ok: (v, p) => Math.abs(v.k - vale(p)) < 1e-6, sol: p => ({ k: r2(vale(p)) }),
    texto: p => `$${p.P} \\cdot ${mil(1 - p.pc / 100)}^{${p.n}} = ${mil(vale(p))}$ millones`, alto: () => 222, ms: 1800, pie: 'Mueve lo que vale al final.',
    dib(v, K, p, f) {
      let h = K.c(40, 54, 14, 'fn') + K.c(96, 54, 14, 'fn') + K.pl([[40, 54], [62, 30], [96, 54]], '') + K.l(62, 30, 82, 30, '') + K.t(68, 92, `${p.P} millones`, 's');
      for (let i = 1; i <= p.n; i++) h += K.f(f * p.n - (i - 1), K.t(150 + (i - 1) * 90, 50, `año ${i}`, 's tm') + K.t(150 + (i - 1) * 90, 72, `${mil(p.P * Math.pow(1 - p.pc / 100, i))}`, i === p.n ? 'b to' : 'b'));
      h += K.r(20, 112, 300, 18, 'fc', 3) + K.r(20, 112, v.k * 300 / p.P, 18, 'fa', 3) + K.t(320, 150, `${mil(v.k)} millones`, 's ta', 'end');
      return h;
    },
    lee: v => `$${mil(v.k)}\\text{ millones}$`,
    aviso: (v, p) => (Math.abs(v.k - p.P * (1 - p.n * p.pc / 100)) < 1e-6 ? `Quitaste el ${p.pc} % del precio inicial cada año: cada año se quita del valor que quedó.` : v.k < vale(p) ? 'Quitaste de más.' : 'Quitaste de menos: aplica el factor una vez por año.'),
    bien: (v, p) => `Por ${mil(1 - p.pc / 100)} cada año: queda en ${mil(v.k)} millones.`,
  });

  // La cadena de dos cambios y el cambio total.  params { P, a, b, metas, fichas, mira, trampas, ok }
  rotula('rz-cadena', {
    slots: () => [{ x: 276, y: 64, w: 90, h: 38 }, { x: 276, y: 112, w: 90, h: 38 }, { x: 276, y: 160, w: 90, h: 38 }], alto: () => 186,
    fondo: (K, p, f) => etiqueta(K, 20, 8, 140, 32, `${mil(p.P)}`, 'fg') +
      [`${p.a > 0 ? 'sube' : 'baja'} ${Math.abs(p.a)} %`, `${p.b > 0 ? 'sube' : 'baja'} ${Math.abs(p.b)} %`, 'cambio total'].map((t, i) => K.t(214, 70 + i * 48, t, 's', 'end')).join('') +
      K.f(f, K.t(310, 30, `× ${mil(1 + p.a / 100)} × ${mil(1 + p.b / 100)}`, 's to', 'end')),
  });

  // En movimiento: dos cambios seguidos.  params { tiros: [{ q, P, cs: [pc, pc], c }] }
  const final = t => R(t.cs.reduce((x, c) => x * (100 + c) / 100, t.P));
  tiros('rz-tiro-sucesivos', {
    perilla: () => ({ et: 'Final', min: 0, max: 100, lee: v => `${v} mil` }), meta: final, alto: 160, ms: 1700,
    dib(t, v, K, p, f) {
      const H = x => x * 1.1, m = t.P * (100 + t.cs[0]) / 100, fin = f >= 1;
      let h = K.l(14, 130, 326, 130, 'lm') + K.r(30, 130 - H(t.P), 60, H(t.P), 'fg', 4) + K.t(60, 146, `${t.P}`, 's');
      h += K.f(fin ? 1 : 0, K.r(140, 130 - H(m), 60, H(m), 'fc', 4) + K.t(170, 146, mil(m), 's'));
      h += K.r(250, 130 - H((v || 0) * f), 60, H((v || 0) * f), fin ? (v === final(t) ? 'fo' : 'ff') : 'fa', 4) + K.f(fin ? 1 : 0, K.t(280, 146, `${v}`, 's'));
      return h + K.t(116, 20, `${t.cs[0] > 0 ? '+' : '−'}${Math.abs(t.cs[0])} %`, 's ta') + K.t(226, 20, `${t.cs[1] > 0 ? '+' : '−'}${Math.abs(t.cs[1])} %`, 's ta');
    },
    falla: (t, v) => (v === R(t.P * (100 + t.cs[0] + t.cs[1]) / 100) ? 'Sumaste los porcentajes: el segundo cambio se aplica sobre el resultado del primero.' : v < final(t) ? 'Quedó corto: aplica un factor y después el otro.' : 'Te pasaste: aplica un factor y después el otro.'),
    cuenta: t => t.c, pie: 'Estira hasta el valor final y suelta.',
  });
}
;
//#archivo js/games/ari-escena-potencias.js
// Aritmética · «Potenciación y radicación» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre XG.figura,
// XG.rotula, XG.marca y XG.tiros. Papel que se dobla, cajas dentro de cajas, baldosas y cubos, la escalera de potencias,
// el árbol que se ramifica, el lote cuadrado y los ladrillos de largo √n. Mientras se responde la escena no dice el
// resultado; al comprobar ejecuta lo que eligió el estudiante y muestra por qué.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '−': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  const sg = n => String(n).replace('-', '−');
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const conTex = s => (/\$/.test(s) || !/[\\^_]/.test(s) ? s : `$${s}$`);   // la cuenta va a tex(): sin $…$ saldría escrita con barras
  const tiros = (nombre, d) => { XG.tiros(nombre, d.cuenta ? { ...d, cuenta: (...a) => conTex(String(d.cuenta(...a))) } : d); ariGuia(nombre, 'tiros'); };
  // Signo radical de x0 a x1 con la línea de arriba en y (alto h).
  const radical = (K, x0, x1, y, h, cls = 'gr') => K.pl([[x0 - 18, y + h * 0.55], [x0 - 12, y + h * 0.45], [x0 - 6, y + h], [x0, y], [x1, y]], cls);
  // Ficha redonda con un número.
  const ficha = (K, x, y, t, cls = 'fc', r = 11) => K.c(x, y, r, cls) + K.t(x, y + 4, t, 's');
  const primos = n => { const f = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { f.push(d); m /= d; } if (m > 1) f.push(m); return f; };

  // ============================================================================== 1 · potencias y exponentes
  // Doblar una hoja: cada doblez duplica las capas.  params { capas, max }   v { n }
  const lg2 = c => R(Math.log2(c));
  figura('pt-doblar', {
    ini: () => ({ n: 0 }), manijas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, et: 'dobleces por la mitad' }],
    ok: (v, p) => v.n === lg2(p.capas), sol: p => ({ n: lg2(p.capas) }),
    texto: p => `$${lg2(p.capas)}$ dobleces: $2^{${lg2(p.capas)}} = ${p.capas}$ capas`, alto: () => 222, ms: 1600, pie: 'Mueve cuántas veces se dobla.',
    dib(v, K, p, f) {
      const n = R(v.n), cols = 2 ** Math.ceil(n / 2), filas = 2 ** Math.floor(n / 2), x0 = 50, y0 = 18, W = 240, H = 120, w = W / cols, h = H / filas;
      let s = K.r(x0, y0, W, H, 'fn d', 4) + K.r(x0, y0, w + (W - w) * f, h + (H - h) * f, 'fa', 2);
      let g = '';
      for (let i = 1; i < cols; i++) g += K.l(x0 + i * w, y0, x0 + i * w, y0 + H, 'lm');
      for (let i = 1; i < filas; i++) g += K.l(x0, y0 + i * h, x0 + W, y0 + i * h, 'lm');
      s += K.f(f, g);
      if (!f) return s + K.t(170, 162, `${n} ${n === 1 ? 'doblez' : 'dobleces'}: la hoja doblada`, 's tm');
      return s + K.f(f, K.t(170, 162, `al abrirla: 2${sup(n)} = ${2 ** n} ${2 ** n === 1 ? 'capa' : 'capas'}`, 2 ** n === p.capas ? 'b to' : 'b tf'));
    },
    lee: v => `$2^{${R(v.n)}} = ${2 ** R(v.n)}$`,
    aviso: (v, p) => (v.n === 0 ? 'Sin doblar hay una sola capa: hay que doblar varias veces.' : 2 ** v.n < p.capas ? `Con ${v.n} dobleces hay ${2 ** v.n} capas: todavía faltan dobleces.` : `Con ${v.n} dobleces ya hay ${2 ** v.n} capas: te pasaste.`),
    bien: (v, p) => `Cada doblez duplica las capas: ${v.n} dobleces dan 2${sup(v.n)} = ${p.capas}.`,
  });

  // Cajas dentro de cajas: base, exponente y total.  params { k, n (2 o 3), et: [afuera, adentro, más adentro], metas, fichas, mira, trampas, ok }
  rotula('pt-base-exp', {
    slots: () => [{ x: 236, y: 74, w: 52, h: 40 }, { x: 290, y: 38, w: 42, h: 32 }, { x: 262, y: 142, w: 72, h: 40 }], alto: () => 176,
    fondo(K, p, f) {
      const k = p.k, bw = Math.min(46, 196 / k - 4);
      let h = '';
      for (const i of rango(k)) {
        const x = 12 + i * (bw + 4);
        h += K.r(x, 22, bw, 116, 'fn gr', 6);
        if (p.n === 3) for (const j of rango(k)) {
          const y = 28 + j * (104 / k);
          h += K.r(x + 4, y, bw - 8, 104 / k - 5, 'fc', 4);
          for (const q of rango(k)) h += K.c(x + 4 + (q + 0.5) * (bw - 8) / k, y + (104 / k - 5) / 2, Math.min(4, (bw - 8) / k / 2 - 1), 'fa');
        } else for (const j of rango(k)) h += K.c(x + bw / 2, 30 + (j + 0.5) * (104 / k), Math.min(8, 104 / k / 2 - 2), 'fa');
      }
      h += K.t(106, 14, p.et.join(' → '), 's tm');
      h += K.t(236, 106, 'base', 's tm') + K.t(318, 66, 'exponente', 's tm', 'end') + K.t(214, 148, 'total', 's tm', 'end');
      return h + K.f(f, K.t(106, 166, `${rango(p.n).map(() => k).join(' · ')} = ${k ** p.n}`, 'to'));
    },
  });

  // Lado, área y volumen: baldosas de un cuadrado y cubitos de un cubo.  params { a, b, metas: [a², b³], fichas, mira, trampas, ok }
  rotula('pt-lado-area-vol', {
    slots: () => [{ x: 85, y: 174, w: 72, h: 36 }, { x: 255, y: 174, w: 72, h: 36 }], alto: () => 196,
    fondo(K, p, f) {
      const S = 110, x0 = 30, y0 = 24, a = p.a, u = S / a;
      let h = K.r(x0, y0, S, S, 'fc', 2) + K.t(85, 14, `lado ${a}`, 's ta');
      for (let i = 0; i <= a; i++) h += K.l(x0 + i * u, y0 + S, x0 + i * u, y0 + S + 5, 'lm');
      let g = K.r(x0, y0, S, S, 'fa', 2);
      for (let i = 1; i < a; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
      h += K.f(f, g);
      const b = p.b, uc = Math.min(12, 100 / (1.8 * b)), o = [255, 136];
      h += K.caja(o, uc, b, b, b, 'fg', f > 0.5) + K.t(255, 14, `arista ${b}`, 's tg');
      return h + K.t(85, 154, 'baldosas', 's tm') + K.t(255, 154, 'cubitos', 's tm');
    },
  });

  // El signo y los paréntesis.  params { filas: [{ e, x }], metas, fichas, mira, trampas, ok }
  rotula('pt-signo', {
    slots: p => p.filas.map((_, i) => ({ x: 156, y: 24 + i * 46, w: 64, h: 36 })), alto: p => 24 + (p.filas.length - 1) * 46 + 22,
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(66, 30 + i * 46, r.e, 'B') + K.t(112, 30 + i * 46, '=', 'b') + K.f(f, K.t(196, 30 + i * 46, r.x, 's to', 'start'))).join(''),
  });

  // La escalera de potencias: cada escalón hacia abajo divide entre la base.  params { b, hi, lo, meta, pide }   v { k }
  const val = (b, k) => (k >= 0 ? `${b ** k}` : `1/${b ** -k}`);
  figura('pt-escalera', {
    ini: p => ({ k: p.hi }), alto: () => 186, ms: 1700, pie: 'Arrastra el ascensor por la escalera.',
    manijas: p => { const w = 300 / (p.hi - p.lo + 1), Y = i => 30 + i * 15; return [{ k: 'k', min: p.lo, max: p.hi, paso: 1, en: v => [20 + (p.hi - v.k + 0.5) * w, Y(p.hi - v.k) + 36], de: x => p.hi - ((x - 20) / w - 0.5) }]; },
    ok: (v, p) => v.k === p.meta, sol: p => ({ k: p.meta }),
    texto: p => `$${p.b}^{${p.meta}} = ${p.meta >= 0 ? p.b ** p.meta : `\\tfrac{1}{${p.b ** -p.meta}}`}$`,
    dib(v, K, p, f) {
      const n = p.hi - p.lo + 1, w = 300 / n, Y = i => 30 + i * 15, k = R(v.k);
      let h = K.t(320, 14, `↓ ÷ ${p.b} en cada escalón`, 's tm', 'end');
      for (const i of rango(n)) {
        const e = p.hi - i, x = 20 + i * w, mio = e === k;
        h += K.r(x, Y(i), w - 1, 180 - Y(i), mio ? 'fn gr' : 'fc', 3) + K.t(x + w / 2, Y(i) + 13, `${p.b}${sup(e)}`, 's');
        const ver = e >= 1 || f > 0;
        h += ver ? K.f(e >= 1 ? 1 : f, K.t(x + w / 2, Y(i) - 5, val(p.b, e), e === p.meta && f > 0 ? 's to' : 's')) : K.t(x + w / 2, Y(i) - 5, '?', 's tm');
      }
      return h + K.f(f, K.t(80, 160, `${p.b}${sup(k)} = ${val(p.b, k)}`, k === p.meta ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.b}^{${R(v.k)}} = ${R(v.k) >= 0 ? p.b ** R(v.k) : `\\tfrac{1}{${p.b ** -R(v.k)}}`}$`,
    aviso: (v, p) => (v.k > 0 ? `Ese escalón vale ${p.b ** v.k}, y lo pedido es ${p.pide}: hay que bajar más.` : v.k === 0 ? `Ese escalón vale 1: sigue bajando, cada escalón divide entre ${p.b}.` : v.k > p.meta ? `Ese escalón vale 1/${p.b ** -v.k}: todavía hay que dividir más.` : `Ese escalón vale 1/${p.b ** -v.k}: bajaste de más.`),
    bien: (v, p) => `Bajando de ÷ ${p.b} en ÷ ${p.b}: ${p.b}${sup(v.k)} = ${p.pide}.`,
  });

  // El exponente negativo como pedazo: b⁻ᵉ de la cinta es uno de bᵉ pedazos iguales.  params { b, e, max, cosa }   v { d }
  figura('pt-recorte', {
    ini: () => ({ d: 1 }), manijas: p => [{ k: 'd', min: 1, max: p.max, paso: 1, et: 'pedazos iguales' }],
    ok: (v, p) => v.d === p.b ** p.e, sol: p => ({ d: p.b ** p.e }),
    texto: p => `$${p.b}^{-${p.e}} = \\tfrac{1}{${p.b}^{${p.e}}} = \\tfrac{1}{${p.b ** p.e}}$`, alto: () => 168, ms: 1400, pie: 'Mueve en cuántos pedazos se corta.',
    dib(v, K, p, f) {
      const d = R(v.d), u = 300 / d;
      let h = K.t(20, 22, `${p.cosa} de 1 m`, 's tm', 'start') + K.r(20, 32, 300, 36, 'fc', 4) + K.r(20, 32, u, 36, 'fa', 3);
      for (let i = 1; i < d; i++) h += K.l(20 + i * u, 28, 20 + i * u, 72, 'lm');
      h += K.t(20 + u / 2, 88, 'un pedazo', 's ta');
      return h + K.f(f, K.t(320, 22, `pedazo: 1/${d} m`, d === p.b ** p.e ? 's to' : 's tf', 'end') + K.t(170, 112, `${p.b}⁻${sup(p.e).replace('⁻', '')} = 1/${p.b}${sup(p.e)} = 1/${p.b ** p.e}`, 'b to'));
    },
    lee: v => `$\\tfrac{1}{${R(v.d)}}\\text{ m}$`,
    aviso: (v, p) => (v.d === p.b * p.e ? `Multiplicaste ${p.b} · ${p.e}: el exponente negativo pide 1 entre ${p.b}${sup(p.e)}.` : v.d === 1 ? 'Sin cortar, el pedazo es la cinta entera: hay que partirla.' : v.d < p.b ** p.e ? 'Los pedazos quedaron grandes: el exponente negativo pide un pedazo más pequeño.' : 'Los pedazos quedaron demasiado pequeños: revisa cuánto vale la potencia de abajo.'),
    bien: (v, p) => `${p.b}⁻${sup(p.e).replace('⁻', '')} es 1 entre ${p.b}${sup(p.e)} = ${v.d}: un pedazo de ${v.d}.`,
  });

  // Tocar las potencias que valen lo pedido.  params { meta, fichas: [{ t, v }] }
  const sit3 = (n, y0) => rango(n).map(i => ({ x: 62 + (i % 3) * 108, y: y0 + Math.floor(i / 3) * 54, w: 98, h: 44 }));
  marca('pt-valen-igual', {
    sitios: p => sit3(p.fichas.length, 62), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 69 + Math.floor(i / 3) * 54, p.fichas[i].t, 'b'),
    fondo: (K, p) => K.t(170, 22, `¿cuáles valen ${sg(p.meta)}?`, 'b ta'), alto: p => 36 + Math.ceil(p.fichas.length / 3) * 54,
    sol: p => rango(p.fichas.length).filter(i => p.fichas[i].v === p.meta),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.fichas[k].v !== p.meta); return i >= 0 ? `${p.fichas[i].t} vale ${sg(p.fichas[i].v)}, no ${sg(p.meta)}.` : 'Falta alguna: desarma cada potencia en su multiplicación y mira el signo.'; },
    bien: p => `Todas las marcadas dan ${sg(p.meta)} al multiplicar.`, texto: p => p.fichas.filter(c => c.v === p.meta).map(c => c.t).join(', '), pie: 'Toca todas las que cumplen.',
  });

  // En movimiento: el árbol que se ramifica; cuántas frutas para una por punta.  params { tiros: [{ q, k, n, c }] }
  tiros('pt-arbol-tiro', {
    perilla: () => ({ et: 'Frutas', min: 0, max: 40, lee: v => `${v} ${v === 1 ? 'fruta' : 'frutas'}` }), meta: t => t.k ** t.n, alto: 176, ms: 1800,
    dib(t, v, K, p, f) {
      const n = t.n, k = t.k, Y = L => 150 - L * (118 / n), X = (L, i) => 20 + (i + 0.5) * 300 / k ** L, puntas = k ** n, m = v || 0;
      const hasta = f > 0 ? f * n : 1;
      let h = K.l(14, 152, 326, 152, 'lm');
      for (let L = 1; L <= n; L++) {
        const q = Math.max(0, Math.min(1, hasta - (L - 1)));
        if (!q) break;
        for (const i of rango(k ** L)) {
          const a = [X(L - 1, Math.floor(i / k)), Y(L - 1)], b = [X(L, i), Y(L)];
          h += K.l(a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 'lg gr');
        }
      }
      if (!f) return h + K.t(170, 172, `cada rama se abre en ${k} · ${n} niveles`, 's tm');
      let fr = '';
      const lleno = f >= 1 ? (m === puntas ? 'fo' : 'ff') : 'fa';
      for (const i of rango(Math.min(m, puntas))) fr += K.c(X(n, i), Y(n) - 5, 3.6, lleno);
      const extra = m - puntas, paso = extra > 0 ? Math.min(10, 300 / extra) : 0;
      for (const i of rango(extra)) fr += K.c(20 + (i + 0.5) * paso, 162, 3.6, 'ff');
      return h + K.f(f * 2 - 1, fr) + K.f(f >= 1 ? 1 : 0, K.t(320, 20, `${m} frutas, ${puntas} puntas`, 's', 'end'));
    },
    falla: (t, v) => (v < t.k ** t.n ? `Quedaron puntas sin fruta: cada nivel multiplica las puntas por ${t.k}.` : 'Sobraron frutas: hay menos puntas de las que pusiste.'),
    cuenta: t => t.c, pie: 'Estira hasta el número de frutas y suelta.',
  });

  // ============================================================================== 2 · leyes de los exponentes
  // El tren de factores: x^a · x^k = x^m.  params { b, a, m, max }   v { k }
  figura('pt-tren', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'exponente del segundo vagón' }],
    ok: (v, p) => v.k === p.m - p.a, sol: p => ({ k: p.m - p.a }),
    texto: p => `$${p.b}^{${p.a}} \\cdot ${p.b}^{${p.m - p.a}} = ${p.b}^{${p.a} + ${p.m - p.a}} = ${p.b}^{${p.m}}$`, alto: () => 196, ms: 1600, pie: 'Mueve el exponente del segundo tren.',
    dib(v, K, p, f) {
      const k = R(v.k), T = Math.max(p.m, p.a + k), u = Math.min(24, 300 / Math.max(T, 1)), x0 = 20;
      let h = K.t(170, 18, `meta: ${p.b}${sup(p.m)}`, 'b ta');
      for (const i of rango(p.a)) h += K.r(x0 + i * u + 1, 40, u - 2, 28, 'fa', 4) + K.t(x0 + (i + 0.5) * u, 59, p.b, 's');
      const x1 = x0 + p.a * u;
      if (f < 0.5) h += K.f(1 - f * 2, K.r(x1 + 6, 40, 56, 28, 'fg', 4) + K.t(x1 + 34, 59, `${p.b}${sup(k)}`, 's'));
      for (const i of rango(k)) h += K.f(f * 2 - 1, K.r(x1 + i * u + 1, 40, u - 2, 28, 'fg', 4) + K.t(x1 + (i + 0.5) * u, 59, p.b, 's'));
      h += K.l(x0, 74, x0 + T * u, 74, 'lm');
      return h + K.f(f * 2 - 1, K.t(170, 100, `${p.a} + ${k} = ${p.a + k} vagones`, p.a + k === p.m ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.b}^{${p.a}} \\cdot ${p.b}^{${R(v.k)}} = ${p.b}^{${p.a + R(v.k)}}$`,
    aviso: (v, p) => (v.k === p.m ? `Ese es el total: el primer tren ya trae ${p.a} vagones.` : v.k * p.a === p.m ? 'Al multiplicar potencias de igual base los exponentes se suman, no se multiplican.' : v.k < p.m - p.a ? `Faltan vagones: ${p.a} + ${v.k} no llega a ${p.m}.` : `Sobran vagones: ${p.a} + ${v.k} pasa de ${p.m}.`),
    bien: (v, p) => `${p.a} factores y ${v.k} factores juntos son ${p.m}: los exponentes se suman.`,
  });

  // Cociente de igual base: cancelar factores.  params { filas: [{ b, a, c }], metas: [exponentes], fichas, mira, trampas, ok }
  rotula('pt-cociente', {
    slots: p => p.filas.map((_, i) => ({ x: 296, y: 28 + i * 62, w: 54, h: 36 })), alto: p => 28 + (p.filas.length - 1) * 62 + 30,
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const y = 12 + i * 62, u = 19, x0 = 24;
      let h = K.l(x0 - 4, y + 22, x0 + Math.max(r.a, r.c) * u, y + 22, 'gr');
      for (const j of rango(r.a)) h += K.r(x0 + j * u, y, u - 3, 18, 'fa', 3) + K.t(x0 + j * u + (u - 3) / 2, y + 13, r.b, 's');
      for (const j of rango(r.c)) h += K.r(x0 + j * u, y + 26, u - 3, 18, 'fg', 3) + K.t(x0 + j * u + (u - 3) / 2, y + 39, r.b, 's');
      let x = '';
      for (const j of rango(Math.min(r.a, r.c))) x += K.l(x0 + j * u - 1, y + 44, x0 + j * u + u - 2, y - 1, 'lf gr');
      return h + K.f(f, x) + K.t(266, y + 22, `= ${r.b}`, 'b', 'end');
    }).join(''),
  });

  // Potencia de potencia: c paquetes de b^a.  params { b, a, c, max }   v { k }
  figura('pt-paquetes', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'exponente del total' }],
    ok: (v, p) => v.k === p.a * p.c, sol: p => ({ k: p.a * p.c }),
    texto: p => `$(${p.b}^{${p.a}})^{${p.c}} = ${p.b}^{${p.a} \\cdot ${p.c}} = ${p.b}^{${p.a * p.c}}$`, alto: () => 200, ms: 1700, pie: 'Mueve el exponente del total.',
    dib(v, K, p, f) {
      const k = R(v.k), bw = Math.min(70, 300 / p.c - 6), x = i => 170 + (i - (p.c - 1) / 2) * (bw + 6) - bw / 2;
      let h = K.t(170, 18, `(${p.b}${sup(p.a)})${sup(p.c)} = ${p.b}${sup(k)}`, 'b ta');
      for (const i of rango(p.c)) {
        h += K.r(x(i), 34, bw, 60, 'fn gr', 6) + K.f(1 - f * 2, K.t(x(i) + bw / 2, 70, `${p.b}${sup(p.a)}`, 'b'));
        const cu = Math.min(16, (bw - 6) / Math.min(p.a, 3));
        for (const j of rango(p.a)) h += K.f(f * 2 - 0.6, ficha(K, x(i) + 3 + cu * (j % 3 + 0.5) + (bw - 6 - cu * Math.min(p.a, 3)) / 2, 48 + Math.floor(j / 3) * 20, p.b, 'fa', Math.min(8, cu / 2 - 0.5)));
      }
      return h + K.f(f * 2 - 1, K.t(170, 122, `${p.c} paquetes de ${p.a} factores: ${p.a * p.c}`, k === p.a * p.c ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.b}^{${R(v.k)}}$`,
    aviso: (v, p) => (v.k === p.a + p.c ? `Sumaste ${p.a} + ${p.c}: son ${p.c} paquetes de ${p.a} factores cada uno.` : v.k < p.a * p.c ? 'Te faltan factores: abre cada paquete y cuenta todos los de adentro.' : 'Contaste de más: cada paquete trae exactamente los factores de su exponente.'),
    bien: (v, p) => `${p.c} paquetes de ${p.a} factores: ${p.a} · ${p.c} = ${v.k}.`,
  });

  // Potencia de un producto y de un cociente.  params { a, e, b: [n, d], f, metas: [a^e, e, fracción], fichas, mira, trampas, ok }
  rotula('pt-reparte-exp', {
    slots: () => [{ x: 160, y: 34, w: 56, h: 38 }, { x: 240, y: 20, w: 40, h: 30 }, { x: 176, y: 110, w: 72, h: 38 }], alto: () => 160,
    fondo: (K, p, f) => {
      let h = K.t(72, 41, `(${p.a}x)${sup(p.e)} =`, 'B') + K.t(204, 41, 'x', 'B');
      h += K.t(72, 117, `(${p.b.join('/')})${sup(p.f)} =`, 'B');
      return h + K.f(f, K.t(170, 76, `${rango(p.e).map(() => p.a).join('·')} · ${rango(p.e).map(() => 'x').join('·')}`, 's to') + K.t(170, 152, `${rango(p.f).map(() => p.b[0]).join('·')} / ${rango(p.f).map(() => p.b[1]).join('·')}`, 's to'));
    },
  });

  // La balanza: B^a · b^k = b^m con B = b^2.  params { b, a, m, max }   v { k }
  figura('pt-balanza', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'exponente que falta' }],
    ok: (v, p) => v.k === p.m - 2 * p.a, sol: p => ({ k: p.m - 2 * p.a }),
    texto: p => `$${p.b * p.b}^{${p.a}} = ${p.b}^{${2 * p.a}}$ y $${2 * p.a} + ${p.m - 2 * p.a} = ${p.m}$`, alto: () => 206, ms: 1700, pie: 'Mueve el exponente que falta.',
    dib(v, K, p, f) {
      const k = R(v.k), izq = 2 * p.a + k, d = Math.sign(izq - p.m) * Math.min(12, Math.abs(izq - p.m) * 3) * f, B = p.b * p.b;
      const L = [170 - 100, 62 + d], Rr = [170 + 100, 62 - d];
      let h = K.p([[160, 150], [180, 150], [170, 62]], 'fc') + K.l(L[0], L[1], Rr[0], Rr[1], 'gr');
      const plato = (P, t, n) => {
        let s = K.l(P[0] - 40, P[1] + 40, P[0], P[1], 'lm') + K.l(P[0] + 40, P[1] + 40, P[0], P[1], 'lm') + K.r(P[0] - 48, P[1] + 40, 96, 8, 'fc', 3) + K.t(P[0], P[1] + 66, t, 'b');
        for (const i of rango(n)) s += K.f(f * 2 - 1, K.c(P[0] - 42 + (i % 8) * 12, P[1] + 30 - Math.floor(i / 8) * 10, 4.5, 'fa'));
        return s;
      };
      h += plato(L, `${B}${sup(p.a)} · ${p.b}${sup(k)}`, izq) + plato(Rr, `${p.b}${sup(p.m)}`, p.m);
      return h + K.f(f * 2 - 1, K.t(170, 160, `${B}${sup(p.a)} = ${p.b}${sup(2 * p.a)} y ${2 * p.a} + ${k} = ${izq} factores ${p.b}`, izq === p.m ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${p.b}^{${2 * p.a} + ${R(v.k)}}$`,
    aviso: (v, p) => (v.k === p.m - p.a ? `${p.b * p.b} no es ${p.b}: ${p.b * p.b}${sup(p.a)} trae ${2 * p.a} factores ${p.b}.` : v.k === p.m ? `Falta contar el ${p.b * p.b}${sup(p.a)}: también pesa en el plato.` : v.k < p.m - 2 * p.a ? 'El plato de la izquierda quedó liviano: le faltan factores.' : 'El plato de la izquierda quedó pesado: le sobran factores.'),
    bien: (v, p) => `${p.b * p.b}${sup(p.a)} = ${p.b}${sup(2 * p.a)}; con ${p.b}${sup(v.k)} la balanza queda pareja.`,
  });

  // Simplificar por escalones.  params { ini, et: [rótulos], metas, fichas, mira, trampas, ok, fin }
  rotula('pt-escalones-ley', {
    slots: () => [0, 1, 2].map(i => ({ x: 70 + i * 100, y: 64 + i * 38, w: 70, h: 36 })), alto: () => 162,
    fondo: (K, p, f) => K.t(170, 20, p.ini, 'b ta') + p.et.map((t, i) => K.t(70 + i * 100, 38 + i * 38, t, 's tm')).join('') +
      [0, 1].map(i => K.ar(108 + i * 100, 64 + i * 38, 132 + i * 100, 64 + (i + 1) * 38 - 8, 'lm')).join('') + K.f(f, K.t(96, 154, p.fin, 's to')),
  });

  // (a + b)² como área: cuántas baldosas hay en los dos rectángulos.  params { a, b, max }   v { k }
  figura('pt-binomio-area', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'baldosas de los dos rectángulos' }],
    ok: (v, p) => v.k === 2 * p.a * p.b, sol: p => ({ k: 2 * p.a * p.b }),
    texto: p => `$(${p.a} + ${p.b})^2 = ${p.a * p.a} + ${2 * p.a * p.b} + ${p.b * p.b} = ${(p.a + p.b) ** 2}$`, alto: () => 214, ms: 1700, pie: 'Mueve cuántas baldosas tienen los rectángulos.',
    dib(v, K, p, f) {
      const k = R(v.k), n = p.a + p.b, S = 150, u = S / n, x0 = 24, y0 = 12, A = p.a * u;
      let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A, y0 + A, S - A, S - A, 'fg', 2) + K.r(x0 + A, y0, S - A, A, 'fc', 2) + K.r(x0, y0 + A, A, S - A, 'fc', 2);
      h += K.t(x0 + A / 2, y0 + A / 2 + 5, `${p.a}² = ${p.a * p.a}`, 's') + K.t(x0 + A + (S - A) / 2, y0 + A + (S - A) / 2 + 5, `${p.b * p.b}`, 's');
      let g = '';
      for (let i = 1; i < n; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
      h += K.f(f, g + K.t(x0 + A + (S - A) / 2, y0 + A / 2 + 5, `${p.a * p.b}`, 's to') + K.t(x0 + A / 2, y0 + A + (S - A) / 2 + 5, `${p.a * p.b}`, 's to'));
      h += K.t(260, 40, `(${p.a} + ${p.b})²`, 'b') + K.t(260, 64, `= ${n}² = ${n * n}`, 'b');
      return h + K.f(f, K.t(260, 110, `${p.a * p.a} + ${k} + ${p.b * p.b}`, 's') + K.t(260, 132, `= ${p.a * p.a + k + p.b * p.b}`, p.a * p.a + k + p.b * p.b === n * n ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${p.a * p.a} + ${R(v.k)} + ${p.b * p.b}$`,
    aviso: (v, p) => (v.k === 0 ? `Los dos rectángulos también son parte del cuadrado: (${p.a} + ${p.b})² no es ${p.a}² + ${p.b}².` : v.k === p.a * p.b ? 'Contaste un solo rectángulo: hay dos iguales.' : v.k < 2 * p.a * p.b ? `Faltan baldosas: las piezas no completan las ${(p.a + p.b) ** 2} del cuadrado.` : `Sobran baldosas: las piezas pasan de las ${(p.a + p.b) ** 2} del cuadrado.`),
    bien: (v, p) => `Cada rectángulo tiene ${p.a} · ${p.b} = ${p.a * p.b}; los dos, ${v.k}.`,
  });

  // En movimiento: la torre del exponente frente a la torre que arma la ley.  params { tiros: [{ q, g: [grupos], quita, c }] }
  const leyM = t => t.g.reduce((a, b) => a + b, 0) - (t.quita || 0);
  tiros('pt-tiro-leyes', {
    perilla: () => ({ et: 'Exponente', min: 0, max: 16, lee: v => `exponente ${v}` }), meta: leyM, alto: 172, ms: 1700,
    dib(t, v, K, p, f) {
      const u = 8, base = 156, m = (v || 0) * f;
      let h = K.l(20, base, 320, base, 'lm') + K.t(100, 16, 'tu torre', 's tm') + K.t(240, 16, 'lo que arma la ley', 's tm');
      for (const i of rango(Math.ceil(m))) h += K.f(Math.min(1, m - i), K.r(76, base - (i + 1) * u, 48, u - 1.5, f >= 1 ? (v === leyM(t) ? 'fo' : 'ff') : 'fa', 2));
      let n = 0;
      t.g.forEach((g, j) => { for (const _ of rango(g)) { const tach = n >= t.g.reduce((a, b) => a + b, 0) - (t.quita || 0); h += K.f(f * 1.5 - n * 0.03, K.r(216, base - (n + 1) * u, 48, u - 1.5, tach ? 'fc' : j % 2 ? 'fg' : 'fa', 2) + (tach ? K.l(212, base - (n + 0.5) * u, 268, base - (n + 0.5) * u, 'lf') : '')); n++; } });
      return h + K.f(f >= 1 ? 1 : 0, K.t(100, 34, `${v}`, 'b'));
    },
    falla: (t, v) => (v > leyM(t) ? 'Tu torre quedó más alta que la que arma la ley.' : 'Tu torre quedó más baja que la que arma la ley.'),
    cuenta: t => t.c, pie: 'Estira hasta el exponente y suelta.',
  });

  // ============================================================================== 3 · raíces y exponentes racionales
  // El lote cuadrado: el lado es la raíz del área.  params { area, max, u }   v { s }
  figura('pt-lote', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: `lado del lote (${p.u})` }],
    ok: (v, p) => v.s * v.s === p.area, sol: p => ({ s: R(Math.sqrt(p.area)) }),
    texto: p => `$\\sqrt{${p.area}} = ${R(Math.sqrt(p.area))}$ porque $${R(Math.sqrt(p.area))}^2 = ${p.area}$`, alto: () => 200, ms: 1500, pie: 'Mueve el lado del lote.',
    dib(v, K, p, f) {
      const s = R(v.s), u = 130 / p.max, L = s * u, x0 = 24, y0 = 14;
      let h = K.r(x0, y0, L, L, 'fg', 2) + K.r(x0, y0, L, L, 'fn d', 2);
      for (let i = 0; i <= s; i++) h += K.c(x0 + i * u, y0 + L, 2.2, 'fk');
      h += K.t(x0 + L / 2, y0 + L + 16, `${s} ${p.u}`, 's');
      h += K.p([[x0 + 8, y0 + 22], [x0 + 18, y0 + 12], [x0 + 28, y0 + 22]], 'ff') + K.r(x0 + 10, y0 + 22, 16, 12, 'fc', 1);
      let g = '';
      for (let i = 1; i < s; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + L, 'lr') + K.l(x0, y0 + i * u, x0 + L, y0 + i * u, 'lr');
      h += K.f(f, g) + K.t(258, 40, 'área pedida', 's tm') + K.t(258, 62, `${p.area} ${p.u}²`, 'b ta');
      return h + K.f(f, K.t(258, 104, `${s} · ${s} = ${s * s}`, s * s === p.area ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${R(v.s)}^2 = ${R(v.s) ** 2}$`,
    aviso: (v, p) => (v.s * 2 === p.area ? 'Dividiste el área entre 2: el lado es el número que multiplicado por sí mismo da el área.' : v.s * v.s < p.area ? `${v.s} · ${v.s} = ${v.s * v.s}: el lote quedaría pequeño.` : `${v.s} · ${v.s} = ${v.s * v.s}: el lote quedaría grande.`),
    bien: (v, p) => `${v.s} · ${v.s} = ${p.area}: el lado mide ${v.s} ${p.u}.`,
  });

  // El cubo de cubitos: la arista es la raíz cúbica.  params { n, max }   v { a }
  figura('pt-cubo-raiz', {
    ini: () => ({ a: 1 }), manijas: p => [{ k: 'a', min: 1, max: p.max, paso: 1, et: 'cubitos por arista' }],
    ok: (v, p) => v.a ** 3 === p.n, sol: p => ({ a: R(Math.cbrt(p.n)) }),
    texto: p => `$\\sqrt[3]{${p.n}} = ${R(Math.cbrt(p.n))}$ porque $${R(Math.cbrt(p.n))}^3 = ${p.n}$`, alto: () => 202, ms: 1700, pie: 'Mueve la arista.',
    dib(v, K, p, f) {
      const a = R(v.a), u = Math.min(16, 118 / (1.8 * a)), o = [170, 150];
      let h = K.t(300, 30, 'hay', 's tm', 'end') + K.t(300, 52, `${p.n}`, 'b ta', 'end');
      h += f > 0 ? K.caja(o, u, a, a, Math.max(1, a * f), 'fa', true) : K.caja(o, u, a, 1, 1, 'fa', true);
      return h + K.f(f, K.t(60, 52, `${a}·${a}·${a}`, 's', 'middle') + K.t(60, 74, `= ${a ** 3}`, a ** 3 === p.n ? 'b to' : 'b tf'));
    },
    lee: v => `$${R(v.a)}^3 = ${R(v.a) ** 3}$`,
    aviso: (v, p) => (v.a * 3 === p.n ? 'Dividiste entre 3: la raíz cúbica pide tres factores iguales, no tres sumandos.' : v.a ** 3 < p.n ? `${v.a}³ = ${v.a ** 3}: faltan cubitos para el cubo.` : `${v.a}³ = ${v.a ** 3}: no alcanzan los cubitos.`),
    bien: (v, p) => `${v.a} · ${v.a} · ${v.a} = ${p.n}: la arista tiene ${v.a}.`,
  });

  // Deshacer la potencia: raíces de distinto índice.  params { filas: [{ e, x }], metas, fichas, mira, trampas, ok }
  rotula('pt-deshace', {
    slots: p => p.filas.map((_, i) => ({ x: 156, y: 26 + i * 52, w: 60, h: 38 })), alto: p => 26 + (p.filas.length - 1) * 52 + 24,
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(66, 33 + i * 52, r.e, 'B') + K.t(114, 33 + i * 52, '=', 'b') + K.f(f, K.t(198, 33 + i * 52, r.x, 's to', 'start'))).join(''),
  });

  // Acotar una raíz que no es exacta: entre qué enteros cae.  params { n, hi }   v { k } (tramo de k a k + 1)
  figura('pt-acota', {
    ini: () => ({ k: 0 }), alto: () => 156, ms: 1500, pie: 'Arrastra el tramo por la recta.',
    manijas: p => [{ k: 'k', min: 0, max: p.hi - 1, paso: 1, en: v => [30 + (v.k + 0.5) * 280 / p.hi, 70], de: x => (x - 30) / (280 / p.hi) - 0.5 }],
    ok: (v, p) => v.k === Math.floor(Math.sqrt(p.n)), sol: p => ({ k: Math.floor(Math.sqrt(p.n)) }),
    texto: p => { const k = Math.floor(Math.sqrt(p.n)); return `$${k}^2 = ${k * k} < ${p.n} < ${(k + 1) ** 2} = ${k + 1}^2$: $\\sqrt{${p.n}}$ está entre ${k} y ${k + 1}`; },
    dib(v, K, p, f) {
      const u = 280 / p.hi, X = x => 30 + x * u, k = R(v.k), bien = k * k < p.n && p.n < (k + 1) ** 2;
      let h = K.t(170, 20, `¿entre qué enteros está √${p.n}?`, 'b ta') + K.r(X(k), 56, u, 28, 'fn gr', 6) + K.l(22, 70, 318, 70, 'gr');
      for (let i = 0; i <= p.hi; i++) h += K.l(X(i), 62, X(i), 78, '') + K.t(X(i), 100, i, 's');
      let g = '';
      for (let i = 0; i <= p.hi; i++) g += K.t(X(i), 48, i * i, 's tm');
      g += K.t(X(k), 124, `${k}² = ${k * k}`, 's', 'end') + K.t(X(k + 1), 124, `${k + 1}² = ${(k + 1) ** 2}`, 's', 'start') + K.t(170, 146, bien ? `${k * k} < ${p.n} < ${(k + 1) ** 2}` : `${p.n} no queda en este tramo`, bien ? 's to' : 's tf');
      return h + K.f(f, g);
    },
    lee: v => `$\\text{entre } ${R(v.k)} \\text{ y } ${R(v.k) + 1}$`,
    aviso: (v, p) => (v.k * v.k > p.n ? `Ese tramo empieza en ${v.k} y ${v.k}² = ${v.k * v.k} ya pasa de ${p.n}.` : `En ese tramo todo queda corto: ${v.k + 1}² = ${(v.k + 1) ** 2} todavía no llega a ${p.n}.`),
    bien: (v, p) => `${v.k}² = ${v.k * v.k} y ${v.k + 1}² = ${(v.k + 1) ** 2}: √${p.n} está entre ${v.k} y ${v.k + 1}.`,
  });

  // Raíces de números negativos: índice par o impar.  params { filas: [{ e, x }], metas, fichas, mira, trampas, ok }
  rotula('pt-raiz-signo', {
    slots: p => p.filas.map((_, i) => ({ x: 212, y: 24 + i * 62, w: 100, h: 36 })), alto: p => 24 + (p.filas.length - 1) * 62 + 44,
    fondo: (K, p, f) => p.filas.map((r, i) => K.t(72, 30 + i * 62, r.e, 'B') + K.t(140, 30 + i * 62, '=', 'b') + K.f(f, K.t(170, 58 + i * 62, r.x, 's to'))).join(''),
  });

  // Exponente fraccionario: primero la raíz, después la potencia.  params { filas: [{ b, m, n }], metas, fichas, mira, trampas, ok }
  rotula('pt-fraccion-exp', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 168, y: 40 + i * 78, w: 56, h: 38 }, { x: 288, y: 40 + i * 78, w: 56, h: 38 }]), alto: p => 40 + (p.filas.length - 1) * 78 + 44,
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const y = 40 + i * 78, raiz = ['', '', 'cuadrada', 'cúbica', 'cuarta', 'quinta'][r.n];
      return K.t(36, y + 6, r.b, 'B') + K.t(64, y - 10, `${r.m}/${r.n}`, 's ta') + K.ar(84, y, 136, y, 'lm') + K.ar(200, y, 256, y, 'lm') +
        K.t(110, y + 34, `raíz ${raiz}`, 's tm') + K.t(228, y + 34, `a la ${r.m}`, 's tm') + K.f(f, K.t(326, y + 34, '✓', 's to', 'end'));
    }).join(''),
  });

  // Dos cuadrados de baldosas se juntan en uno: la raíz no se reparte en una suma.  params { a, b, max }   v { s }
  figura('pt-junta-cuadrados', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'lado del cuadrado nuevo' }],
    ok: (v, p) => v.s * v.s === p.a * p.a + p.b * p.b, sol: p => ({ s: R(Math.hypot(p.a, p.b)) }),
    texto: p => `$\\sqrt{${p.a * p.a} + ${p.b * p.b}} = \\sqrt{${p.a * p.a + p.b * p.b}} = ${R(Math.hypot(p.a, p.b))}$`, alto: () => 204, ms: 1600, pie: 'Mueve el lado del cuadrado nuevo.',
    dib(v, K, p, f) {
      const s = R(v.s), u = Math.min(8, 136 / Math.max(p.max, p.a + p.b) * 1.0), T = p.a * p.a + p.b * p.b;
      const sq = (x, y, n, cls, rej) => { let h = K.r(x, y, n * u, n * u, cls, 2); if (rej) for (let i = 1; i < n; i++) h += K.l(x + i * u, y, x + i * u, y + n * u, 'lr') + K.l(x, y + i * u, x + n * u, y + i * u, 'lr'); return h; };
      let h = sq(16, 14, p.a, 'fa', true) + K.t(16 + p.a * u / 2, 14 + p.a * u + 14, `${p.a * p.a}`, 's ta');
      h += sq(16, 36 + p.a * u, p.b, 'fg', true) + K.t(16 + p.b * u + 6, 36 + p.a * u + p.b * u / 2, `${p.b * p.b}`, 's tg', 'start');
      h += sq(130, 14, s, 'fc', f > 0.5) + K.r(130, 14, s * u, s * u, 'fn d', 2);
      h += K.t(130 + s * u / 2, 14 + s * u + 14, `lado ${s}`, 's');
      return h + K.f(f, K.t(326, 40, `${p.a * p.a} + ${p.b * p.b} = ${T}`, 's', 'end') + K.t(326, 62, `${s}² = ${s * s}`, s * s === T ? 'b to' : 'b tf', 'end'));
    },
    lee: v => `$${R(v.s)}^2 = ${R(v.s) ** 2}$`,
    aviso: (v, p) => (v.s === p.a + p.b ? `Sumaste los lados: ${p.a + p.b}² = ${(p.a + p.b) ** 2}, no ${p.a * p.a + p.b * p.b}. La raíz no se reparte en una suma.` : v.s * v.s < p.a * p.a + p.b * p.b ? 'El cuadrado nuevo es pequeño: no caben todas las baldosas.' : 'El cuadrado nuevo es grande: no alcanzan las baldosas.'),
    bien: (v, p) => `${p.a * p.a} + ${p.b * p.b} = ${v.s * v.s} = ${v.s}²: el lado nuevo mide ${v.s}.`,
  });

  // En movimiento: el tapete o el cubo que se arma con el lado.  params { tiros: [{ q, n, i (2 o 3), c }] }
  const raizM = t => R(t.i === 3 ? Math.cbrt(t.n) : Math.sqrt(t.n));
  tiros('pt-tiro-raiz', {
    perilla: () => ({ et: 'Lado', min: 0, max: 20, lee: v => `lado ${v}` }), meta: raizM, alto: 172, ms: 1600,
    dib(t, v, K, p, f) {
      const m = (v || 0) * f;
      let h = K.t(320, 22, `${t.n} ${t.i === 3 ? 'cubitos' : 'cuadritos'}`, 'b ta', 'end');
      if (t.i === 3) {
        if (m >= 1) h += K.caja([150, 160], Math.min(12, 120 / (1.8 * Math.max(m, 1))), m, m, m, f >= 1 ? (v === raizM(t) ? 'fo' : 'ff') : 'fa', m <= 12);
      } else {
        const u = 6.5, L = m * u;
        h += K.r(30, 150 - L, L, L, f >= 1 ? (v === raizM(t) ? 'fo' : 'ff') : 'fa', 2);
        if (f >= 1) for (let i = 1; i < (v || 0); i++) h += K.l(30 + i * u, 150 - L, 30 + i * u, 150, 'lr') + K.l(30, 150 - L + i * u, 30 + L, 150 - L + i * u, 'lr');
      }
      return h + K.f(f >= 1 ? 1 : 0, K.t(320, 50, `${v}${t.i === 3 ? '³' : '²'} = ${(v || 0) ** t.i}`, 's', 'end'));
    },
    falla: (t, v) => (v ** t.i < t.n ? `Quedó pequeño: ${v}${t.i === 3 ? '³' : '²'} = ${v ** t.i}.` : `Quedó grande: ${v}${t.i === 3 ? '³' : '²'} = ${v ** t.i}.`),
    cuenta: t => t.c, pie: 'Estira hasta el lado y suelta.',
  });

  // ============================================================================== 4 · simplificar y racionalizar
  // Sacar parejas de la raíz: √n = k√(n/k²) con k lo más grande posible.  params { n, max }   v { k }
  const mayorK = n => { let k = 1; for (let j = 1; j * j <= n; j++) if (n % (j * j) === 0) k = j; return k; };
  figura('pt-saca-parejas', {
    ini: () => ({ k: 1 }), manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: 'número que sale de la raíz' }],
    ok: (v, p) => v.k === mayorK(p.n), sol: p => ({ k: mayorK(p.n) }),
    texto: p => { const k = mayorK(p.n); return `$\\sqrt{${p.n}} = \\sqrt{${k * k} \\cdot ${p.n / (k * k)}} = ${k}\\sqrt{${p.n / (k * k)}}$`; }, alto: () => 196, ms: 1600, pie: 'Mueve el número que sale.',
    dib(v, K, p, f) {
      const k = R(v.k), fa = primos(p.n), exacto = p.n % (k * k) === 0;
      let h = radical(K, 120, 316, 30, 40) + K.t(60, 56, '√', 'B tm');
      fa.forEach((q, i) => { h += K.f(1 - f, ficha(K, 138 + i * (170 / fa.length), 52, q, 'fc')); });
      h += K.t(218, 92, `${p.n} = ${fa.join(' · ')}`, 's tm');
      if (!f) return h + ficha(K, 76, 52, k, 'fa', 14);
      if (!exacto) return h + K.f(f, ficha(K, 76, 52, k, 'ff', 14) + K.t(218, 56, '¿?', 'b tf') + K.t(170, 128, `${k}² = ${k * k} no cabe exacto en ${p.n}`, 's tf'));
      const dentro = primos(p.n / (k * k));
      dentro.forEach((q, i) => { h += K.f(f, ficha(K, 138 + i * 26, 52, q, 'fg')); });
      if (!dentro.length) h += K.f(f, K.t(150, 56, '1', 'b'));
      return h + K.f(f, ficha(K, 76, 52, k, k === mayorK(p.n) ? 'fo' : 'ff', 14) + K.t(170, 128, `√${p.n} = ${k}√${p.n / (k * k)}`, k === mayorK(p.n) ? 'b to' : 'b tf'));
    },
    lee: (v, p) => (p.n % (v.k * v.k) === 0 ? `$${R(v.k)}\\sqrt{${p.n / (v.k * v.k)}}$` : `$${R(v.k)}^2 = ${v.k * v.k}$`),
    aviso: (v, p) => (v.k === 1 ? 'Con 1 afuera no simplificaste nada: busca parejas de factores iguales.' : p.n % (v.k * v.k) ? `${v.k}² = ${v.k * v.k} no cabe exacto en ${p.n}: el ${v.k} no puede salir.` : `Sale ${v.k}, pero adentro todavía queda una pareja: se puede sacar más.`),
    bien: (v, p) => `De cada pareja sale un factor: √${p.n} = ${v.k}√${p.n / (v.k * v.k)}.`,
  });

  // Ladrillos de largo √r: cuántos hacen √n.  params { r, n, max }   v { k }
  figura('pt-ladrillos', {
    ini: () => ({ k: 1 }), manijas: p => [{ k: 'k', min: 1, max: p.max, paso: 1, et: `ladrillos de √${p.r}` }],
    ok: (v, p) => v.k * v.k * p.r === p.n, sol: p => ({ k: R(Math.sqrt(p.n / p.r)) }),
    texto: p => { const k = R(Math.sqrt(p.n / p.r)); return `$\\sqrt{${p.n}} = \\sqrt{${k * k} \\cdot ${p.r}} = ${k}\\sqrt{${p.r}}$`; }, alto: () => 170, ms: 1500, pie: 'Mueve cuántos ladrillos.',
    dib(v, K, p, f) {
      const k = R(v.k), sc = 296 / (p.max * Math.sqrt(p.r)), w = Math.sqrt(p.r) * sc;
      let h = K.t(20, 20, 'tus ladrillos', 's tm', 'start');
      for (const i of rango(k)) h += K.r(20 + i * w + 1, 28, w - 2, 26, i % 2 ? 'fa' : 'fg', 3) + (w > 24 ? K.t(20 + (i + 0.5) * w, 46, `√${p.r}`, 's') : '');
      h += K.t(20, 86, `la viga de √${p.n}`, 's tm', 'start');
      return h + K.f(f, K.r(20, 94, Math.sqrt(p.n) * sc, 22, 'fk', 3) + K.l(20 + Math.sqrt(p.n) * sc, 24, 20 + Math.sqrt(p.n) * sc, 122, 'la d') + K.t(170, 142, `${k}√${p.r} = √${k * k * p.r}`, k * k * p.r === p.n ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$${R(v.k)}\\sqrt{${p.r}} = \\sqrt{${v.k * v.k * p.r}}$`,
    aviso: (v, p) => (v.k * p.r === p.n ? `${v.k} ladrillos de √${p.r} no son √${p.n}: el número de afuera entra al cuadrado.` : v.k * v.k * p.r < p.n ? 'Los ladrillos se quedan cortos frente a la viga.' : 'Los ladrillos se pasan de la viga.'),
    bien: (v, p) => `${v.k}√${p.r} = √(${v.k * v.k} · ${p.r}) = √${p.n}.`,
  });

  // Sumar radicales semejantes.  params { a, b, r, metas: [a', b', suma], fichas, mira, trampas, ok }
  rotula('pt-semejantes', {
    slots: () => [{ x: 70, y: 80, w: 72, h: 38 }, { x: 180, y: 80, w: 72, h: 38 }, { x: 290, y: 80, w: 72, h: 38 }], alto: () => 160,
    fondo(K, p, f) {
      let h = K.t(170, 28, `√${p.a} + √${p.b}`, 'B ta') + K.t(125, 86, '+', 'b') + K.t(235, 86, '=', 'b');
      const ka = parseInt(p.metas[0], 10) || 1, kb = parseInt(p.metas[1], 10) || 1, w = Math.min(36, 290 / (ka + kb));
      let g = '';
      for (const i of rango(ka + kb)) g += K.r(24 + i * w + 1, 124, w - 2, 20, i < ka ? 'fa' : 'fg', 3) + K.t(24 + (i + 0.5) * w, 138, `√${p.r}`, 's');
      return h + K.f(f, g);
    },
  });

  // Multiplicar y dividir radicales.  params { a, b, c, d, metas: [√ab, simplificado, cociente], fichas, mira, trampas, ok }
  rotula('pt-producto-raiz', {
    slots: () => [{ x: 162, y: 38, w: 64, h: 38 }, { x: 266, y: 38, w: 76, h: 38 }, { x: 162, y: 112, w: 64, h: 38 }], alto: () => 160,
    fondo: (K, p, f) => K.t(64, 44, `√${p.a} · √${p.b} =`, 'b') + K.t(212, 44, '=', 'b') + K.t(64, 118, `√${p.c} ÷ √${p.d} =`, 'b') +
      K.f(f, K.t(170, 80, `√(${p.a} · ${p.b}) = √${p.a * p.b}`, 's to') + K.t(256, 118, `√(${p.c} ÷ ${p.d}) = √${p.c / p.d}`, 's to')),
  });

  // Racionalizar: multiplicar arriba y abajo por la raíz de abajo.  params { a, r, metas: ['√r', '√r', resultado], fichas, mira, trampas, ok, fin }
  rotula('pt-racionaliza', {
    slots: () => [{ x: 164, y: 30, w: 60, h: 36 }, { x: 164, y: 90, w: 60, h: 36 }, { x: 284, y: 60, w: 76, h: 40 }], alto: () => 156,
    fondo: (K, p, f) => K.t(56, 52, p.a, 'B') + K.l(30, 60, 82, 60, 'gr') + K.t(56, 88, `√${p.r}`, 'B') + K.t(108, 66, '·', 'B') + K.l(130, 60, 198, 60, 'gr') + K.t(228, 66, '=', 'b') +
      K.f(f, K.t(170, 148, p.fin, 's to')),
  });

  // El conjugado: (√a − √b)(√a + √b) = a − b, como área.  params { a, b, max }   v { k }
  figura('pt-conjugado', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'número que queda abajo' }],
    ok: (v, p) => v.k === p.a - p.b, sol: p => ({ k: p.a - p.b }),
    texto: p => `$(\\sqrt{${p.a}} - \\sqrt{${p.b}})(\\sqrt{${p.a}} + \\sqrt{${p.b}}) = ${p.a} - ${p.b} = ${p.a - p.b}$`, alto: () => 196, ms: 1800, pie: 'Mueve el número que queda abajo.',
    dib(v, K, p, f) {
      const k = R(v.k), sc = 90 / Math.sqrt(p.a), A = Math.sqrt(p.a) * sc, B = Math.sqrt(p.b) * sc, x0 = 24, y0 = 18;
      let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fc', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fn d', 2);
      h += K.t(x0 + A / 2, y0 - 4, `√${p.a}`, 's ta') + K.t(x0 + A - B / 2, y0 + A + 14, `√${p.b}`, 's tm');
      h += K.f(f, K.r(150, 40, A + B, A - B, 'fa', 2) + K.t(150 + (A + B) / 2, 34, `√${p.a} + √${p.b}`, 's'));
      h += K.f(f, K.t(150, 40 + A - B + 18, `√${p.a} − √${p.b}`, 's', 'start') + K.t(240, 116, `área: ${p.a} − ${p.b} = ${p.a - p.b}`, 's to'));
      return h + K.f(f, K.t(240, 140, `abajo queda ${k}`, k === p.a - p.b ? 'b to' : 'b tf'));
    },
    lee: v => `$${R(v.k)}$`,
    aviso: (v, p) => (v.k === p.a + p.b ? `Al multiplicar por el conjugado quedan los cuadrados restados: ${p.a} − ${p.b}, no ${p.a} + ${p.b}.` : v.k < p.a - p.b ? 'Quedó muy poco: cada raíz al cuadrado devuelve su número.' : 'Quedó de más: los términos con raíz se cancelan y solo se restan los cuadrados.'),
    bien: (v, p) => `Las raíces cruzadas se cancelan: ${p.a} − ${p.b} = ${v.k}, un número sin raíz.`,
  });

  // Medir √a + √b con la regla: no es √(a + b).  params { a, b }   v { m }
  const sumaR = p => Math.sqrt(p.a) + Math.sqrt(p.b);
  figura('pt-mide-suma', {
    ini: () => ({ m: 0 }), alto: () => 176, ms: 1700, pie: 'Arrastra la marca por la regla.',
    manijas: () => [{ k: 'm', min: 0, max: 5, paso: 0.1, en: v => [20 + v.m * 60, 104], de: x => (x - 20) / 60 }],
    ok: (v, p) => Math.abs(v.m - sumaR(p)) <= 0.1 + 1e-9, sol: p => ({ m: R(sumaR(p) * 10) / 10 }),
    texto: p => `$\\sqrt{${p.a}} + \\sqrt{${p.b}} \\approx ${Math.sqrt(p.a).toFixed(2)} + ${Math.sqrt(p.b).toFixed(2)} = ${sumaR(p).toFixed(2)}$`,
    dib(v, K, p, f) {
      const X = x => 20 + x * 60, A = Math.sqrt(p.a), B = Math.sqrt(p.b);
      const wa = 92 + (A * 60 - 92) * f, wb = 92 + (B * 60 - 92) * f;
      let h = K.r(20, 30, wa, 24, 'fa', 3) + K.t(20 + wa / 2, 47, `√${p.a}`, 's') + K.r(20 + wa, 30, wb, 24, 'fg', 3) + K.t(20 + wa + wb / 2, 47, `√${p.b}`, 's');
      h += K.l(20, 104, 320, 104, 'gr');
      for (let i = 0; i <= 50; i++) h += K.l(X(i / 10), 104, X(i / 10), i % 10 ? 109 : 114, i % 10 ? 'lm' : '') + (i % 10 ? '' : K.t(X(i / 10), 130, i / 10, 's'));
      h += K.l(X(v.m), 60, X(v.m), 104, 'la d');
      return h + K.f(f, K.r(20, 146, Math.sqrt(p.a + p.b) * 60, 14, 'fc', 3) + K.t(24 + Math.sqrt(p.a + p.b) * 60, 158, `√${p.a + p.b}, mucho menos`, 's tm', 'start') +
        K.t(320, 22, `${A.toFixed(2)} + ${B.toFixed(2)} = ${(A + B).toFixed(2)}`, Math.abs(v.m - A - B) <= 0.1 + 1e-9 ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${v.m.toFixed(1)}$`,
    aviso: (v, p) => (Math.abs(v.m - Math.sqrt(p.a + p.b)) < 0.06 ? `Ese es √${p.a + p.b}: √${p.a} + √${p.b} no es √(${p.a} + ${p.b}).` : v.m < sumaR(p) ? `Te quedaste corto: acota cada raíz entre dos enteros y suma.` : `Te pasaste: acota cada raíz entre dos enteros y suma.`),
    bien: (v, p) => `√${p.a} ≈ ${Math.sqrt(p.a).toFixed(1)} y √${p.b} ≈ ${Math.sqrt(p.b).toFixed(1)}: juntos casi ${v.m.toFixed(1)}.`,
  });

  // En movimiento: los factores que salen de la raíz.  params { tiros: [{ q, n, c }] }
  tiros('pt-tiro-saca', {
    perilla: () => ({ et: 'Afuera', min: 0, max: 12, lee: v => `sale ${v}` }), meta: t => mayorK(t.n), alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const m = v || 0, ex = m > 0 && t.n % (m * m) === 0;
      let h = radical(K, 160, 316, 40, 44) + K.t(238, 72, f >= 1 ? (ex ? `${t.n / (m * m)}` : '¿?') : `${t.n}`, 'B');
      if (m > 0) h += ficha(K, 238 + (70 - 238) * f, 62 - Math.sin(Math.PI * f) * 30, m, f >= 1 ? (m === mayorK(t.n) ? 'fo' : 'ff') : 'fa', 16);
      return h + K.f(f >= 1 ? 1 : 0, K.t(170, 132, ex ? `${m}² = ${m * m} y ${t.n} ÷ ${m * m} = ${t.n / (m * m)}` : `${m}² = ${m * m} no cabe exacto en ${t.n}`, ex && m === mayorK(t.n) ? 's to' : 's tf'));
    },
    falla: (t, v) => (v > 0 && t.n % (v * v) === 0 ? 'Salió un número, pero adentro todavía queda una pareja: se puede sacar más.' : `Ese número al cuadrado no cabe exacto en ${t.n}.`),
    cuenta: t => t.c, pie: 'Estira hasta el número que sale y suelta.',
  });
}
;
//#archivo js/games/ari-escena-problemas.js
// Aritmética · mundo «Problemas del Día a Día» (spec 2026-12-03-aritmetica-revision): el promedio, los repartos
// proporcionales, el interés simple y los problemas de varios pasos. Juegos dibujados sobre XG.figura, XG.rotula, XG.marca y
// XG.tiros: torres que se nivelan, una bolsa de plata que se parte en tajadas, una deuda que sube por escalones iguales y barras
// que se comparan. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const suma = a => a.reduce((s, x) => s + x, 0);
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = n => mil(n).replace(/ /g, '\\,');
  const dec = (x, d = 2) => String(R(x * 10 ** d) / 10 ** d);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d, prueba) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); if (prueba) { XG.PRUEBA = XG.PRUEBA || {}; XG.PRUEBA[nombre] = prueba; } };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };

  // Piezas de la escena: una persona parada en (x, y), una torre de fichas, la bolsa de plata, el bus y la alcancía.
  const persona = (K, x, y, cls = 'fc', s = 1) => K.c(x, y - 27 * s, 7 * s, cls) + K.r(x - 9 * s, y - 18 * s, 18 * s, 18 * s, cls, 7 * s);
  const torre = (K, x, yb, n, w, u, cls = 'fa') => {
    let h = '';
    const e = Math.floor(n + 1e-9);
    for (const i of rango(e)) h += K.r(x - w / 2, yb - (i + 1) * u + 1, w, u - 2, cls, 3);
    if (n - e > 0.05) h += K.r(x - w / 2, yb - n * u + 1, w, Math.max(0, (n - e) * u - 2), cls, 3);
    return h;
  };
  const bolsa = (K, x, y, r, cls = 'fg') => K.p([[x - 10, y - r - 8], [x + 10, y - r - 8], [x + 5, y - r + 6], [x - 5, y - r + 6]], cls) + K.c(x, y, r, cls) + K.l(x - 9, y - r + 2, x + 9, y - r + 2, 'lg gr');
  const bus = (K, x, y, w, h) => K.r(x, y, w, h, 'fc', 14) + K.r(x + w - 30, y + 14, 20, h - 14, 'fn', 3) + K.l(x + w - 30, y + 14, x + w - 30, y + h, 'lm') +
    K.c(x + 36, y + h, 11, 'fk') + K.c(x + w - 56, y + h, 11, 'fk') + K.l(x + 8, y + h - 16, x + w - 36, y + h - 16, 'lm');
  const alcancia = (K, x, y, r) => K.c(x, y, r, 'fg') + K.c(x + r * 0.95, y - r * 0.05, r * 0.33, 'fg') + K.r(x - 7, y - r - 1, 14, 4, 'fk', 2) +
    K.r(x - r * 0.6, y + r * 0.72, 8, 10, 'fg', 2) + K.r(x + r * 0.35, y + r * 0.72, 8, 10, 'fg', 2) + K.c(x + r * 0.4, y - r * 0.35, 2.4, 'fk');
  const casa = (K, x, y, cls = 'fc') => K.r(x - 16, y - 20, 32, 20, cls, 2) + K.p([[x - 20, y - 20], [x, y - 36], [x + 20, y - 20]], cls) + K.r(x - 4, y - 10, 8, 10, 'fn', 1);
  const DUE = ['fa', 'fg', 'ff', 'fo'], TXT = ['ta', 'tg', 'tf', 'to'];

  // ============================================================================== 1 · el promedio
  // Nivelar torres: la línea del promedio.  params { h: [alturas], cosa }   v { k }
  const nivel = p => suma(p.h) / p.h.length;
  figura('pb-nivela', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1800, pie: 'Sube o baja la línea.',
    manijas: p => [{ k: 'k', min: 0, max: Math.max(...p.h) + 1, paso: 1, en: v => [320, 200 - v.k * 16], de: (x, y) => (200 - y) / 16 }],
    ok: (v, p) => v.k === nivel(p), sol: p => ({ k: nivel(p) }),
    texto: p => `$(${p.h.join(' + ')}) \\div ${p.h.length} = ${suma(p.h)} \\div ${p.h.length} = ${nivel(p)}$`,
    dib(v, K, p, f) {
      const n = p.h.length, S = suma(p.h), k = R(v.k), X = i => 40 + i * 240 / (n - 1), Y = t => 200 - t * 16, t = [];
      let rem = S;
      for (const i of rango(n)) { t.push(Math.min(k, rem)); rem -= t[i]; }
      let s = K.l(18, 200, 306, 200, 'lm');
      p.h.forEach((a, i) => {
        s += torre(K, X(i), 200, a + (t[i] - a) * f, 30, 16, 'fa') + K.t(X(i), 220, a, 's tm');
        if (t[i] < k) s += K.f(f, K.r(X(i) - 15, Y(k), 30, (k - t[i]) * 16, 'fn d', 3));
      });
      if (rem > 0) s += K.f(f, K.t(306, Y(k) - 26, `sobran ${rem}`, 's tf', 'end'));
      s += K.l(18, Y(k), 306, Y(k), 'la d') + K.t(22, Y(k) - 6, `nivel ${k}`, 's ta', 'start');
      return s + K.f(f, K.t(170, 20, `${S} ${p.cosa} en ${n} torres de ${k}: se necesitan ${n * k}`, n * k === S ? 's to' : 's tf'));
    },
    lee: v => `$\\text{nivel } ${R(v.k)}$`,
    aviso: (v, p) => (v.k * p.h.length > suma(p.h) ? `Con el nivel en ${v.k} harían falta ${v.k * p.h.length} ${p.cosa} y solo hay ${suma(p.h)}.` : `Con el nivel en ${v.k} sobran ${p.cosa}: la línea puede subir.`),
    bien: (v, p) => `${suma(p.h)} ${p.cosa} repartidos en ${p.h.length} torres dan ${v.k} en cada una.`,
  });

  // Promedio por cantidad: lo que hay en la vaca.  params { n, prom, max, paso, quien }   v { k } (miles de pesos)
  figura('pb-suma-total', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1900, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'plata en la vaca (miles)' }],
    ok: (v, p) => v.k === p.n * p.prom, sol: p => ({ k: p.n * p.prom }),
    texto: p => `$${p.n} \\cdot ${milT(p.prom * 1000)} = ${milT(p.n * p.prom * 1000)}$ pesos`,
    dib(v, K, p, f) {
      const X = i => 170 + (i - (p.n - 1) / 2) * Math.min(50, 300 / p.n), k = R(v.k), cada = k / p.n;
      let s = K.t(170, 18, `${p.n} ${p.quien}, en promedio ${p.prom} mil cada uno`, 's tm');
      for (const i of rango(p.n)) s += persona(K, X(i), 66, 'fc');
      const lleno = clamp(k / p.max, 0, 1) * (1 - f);
      s += K.r(128, 88, 84, 74, 'fc', 12) + K.r(128, 162 - 74 * lleno, 84, 74 * lleno, 'fg', 10) + K.r(150, 82, 40, 8, 'fk', 3) + K.t(170, 130, `${k} mil`, 'b');
      for (const i of rango(p.n)) { const q = clamp(f * 1.5 - i * 0.08, 0, 1); if (q > 0) s += K.c(170 + (X(i) - 170) * q, 118 + (80 - 118) * q, 6, 'fG'); }
      for (const i of rango(p.n)) s += K.f(f * 2 - 1, K.t(X(i), 82, dec(cada, 1), cada === p.prom ? 's to' : 's tf'));
      return s + K.f(f * 2 - 1, K.t(170, 178, `${k} ÷ ${p.n} = ${dec(cada, 1)} mil para cada uno`, cada === p.prom ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$ pesos`,
    aviso: (v, p) => (v.k === p.prom ? 'Eso es lo que puso uno en promedio: en la vaca está lo de todos.' : v.k < p.n * p.prom ? `Si repartes eso entre los ${p.n}, a cada uno le toca menos de ${p.prom} mil.` : `Si repartes eso entre los ${p.n}, a cada uno le toca más de ${p.prom} mil.`),
    bien: (v, p) => `${v.k} mil repartidos entre ${p.n} dan justo ${p.prom} mil por cabeza.`,
  });

  // La nota que falta para llegar a un promedio.  params { notas: [décimas], meta: décimas, et }   v { k } (décimas)
  const falta = p => p.meta * (p.notas.length + 1) - suma(p.notas);
  const nota = t => (t / 10).toFixed(1);
  const XF = (p, i) => { const g = Math.min(70, 230 / p.notas.length); return 186 + (i - p.notas.length / 2) * g; };
  figura('pb-falta-dato', {
    ini: () => ({ k: 0 }), alto: () => 232, ms: 1800, pie: 'Sube o baja la última barra.',
    manijas: p => [{ k: 'k', min: 0, max: 50, paso: 1, en: v => [XF(p, p.notas.length), 200 - v.k * 3], de: (x, y) => (200 - y) / 3 }],
    ok: (v, p) => v.k === falta(p), sol: p => ({ k: falta(p) }),
    texto: p => `$${p.notas.length + 1} \\cdot ${nota(p.meta)} = ${nota(p.meta * (p.notas.length + 1))}$ y $${nota(p.meta * (p.notas.length + 1))} - ${nota(suma(p.notas))} = ${nota(falta(p))}$`,
    dib(v, K, p, f) {
      const t = [...p.notas, R(v.k)], n = t.length, X = i => XF(p, i), Y = q => 200 - q * 3, a = suma(t) / n;
      let s = K.l(24, 200, 316, 200, 'lm');
      t.forEach((q, i) => {
        const d = q + (a - q) * f, ult = i === n - 1;
        s += K.r(X(i) - 20, Y(d), 40, d * 3, ult ? 'fg' : 'fa', 4) + K.t(X(i), Y(d) - 6, f > 0 ? '' : nota(q), 's') + K.t(X(i), 220, p.et[i], 's tm');
      });
      s += K.l(8, Y(p.meta), 326, Y(p.meta), 'lo d') + K.t(24, Y(p.meta) - 6, 'meta', 's to') + K.t(24, Y(p.meta) + 15, nota(p.meta), 's to');
      return s + K.f(f, K.t(170, 22, `el promedio queda en ${dec(a / 10)}`, R(v.k) === falta(p) ? 'b to' : 'b tf'));
    },
    lee: (v, p) => `$\\text{promedio } ${dec((suma(p.notas) + v.k) / 10 / (p.notas.length + 1))}$`,
    aviso: (v, p) => (v.k > falta(p) ? 'Con esa nota el promedio pasa de la meta: basta con menos.' : 'Con esa nota el promedio no alcanza: la última debe compensar lo que les falta a las otras.'),
    bien: (v, p) => `Con ${nota(v.k)} las ${p.notas.length + 1} notas suman ${nota(p.meta * (p.notas.length + 1))}: promedio ${nota(p.meta)}.`,
  });

  // Alguien entra o sale y el promedio cambia.  params { n, a, b, modo: 'entra' | 'sale', quien, u, max }   v { k }
  const nuevo = p => (p.modo === 'entra' ? (p.n + 1) * p.b - p.n * p.a : p.n * p.a - (p.n - 1) * p.b);
  const tras = (p, k) => (p.modo === 'entra' ? (p.n * p.a + k) / (p.n + 1) : (p.n * p.a - k) / (p.n - 1));
  figura('pb-entra-sale', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1800, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: `${p.u} de ${p.quien}` }],
    ok: (v, p) => v.k === nuevo(p), sol: p => ({ k: nuevo(p) }),
    texto: p => (p.modo === 'entra' ? `$${p.n + 1} \\cdot ${p.b} - ${p.n} \\cdot ${p.a} = ${(p.n + 1) * p.b} - ${p.n * p.a} = ${nuevo(p)}$` : `$${p.n} \\cdot ${p.a} - ${p.n - 1} \\cdot ${p.b} = ${p.n * p.a} - ${(p.n - 1) * p.b} = ${nuevo(p)}$`),
    dib(v, K, p, f) {
      const k = R(v.k), entra = p.modo === 'entra', S = i => 52 + i * 40;
      let s = bus(K, 20, 46, 240, 84) + K.t(140, 30, `promedio: ${p.a} ${p.u}`, 's tm');
      const quedan = entra ? p.n : p.n - 1;
      for (const i of rango(quedan)) s += K.c(S(i), 78, 9, 'fa') + K.r(S(i) - 10, 88, 20, 16, 'fa', 6);
      const q = clamp(f * 1.4, 0, 1), x = entra ? 300 + (S(p.n) - 300) * q : S(p.n - 1) + (300 - S(p.n - 1)) * q, y = entra ? 128 + (104 - 128) * q : 104 + (128 - 104) * q;
      s += persona(K, x, y, 'fg') + K.t(x, y - 42, `${k}`, 's tg');
      s += K.ar(entra ? 316 : 262, 150, entra ? 262 : 316, 150, 'lm');
      const m = entra ? p.n + 1 : p.n - 1, tot = entra ? p.n * p.a + k : p.n * p.a - k;
      return s + K.f(f * 2 - 1, K.t(170, 160, `antes: ${p.n} · ${p.a} = ${p.n * p.a}`, 's') + K.t(170, 176, `con ${k}: ${tot} ÷ ${m} = ${dec(tot / m, 1)}`, k === nuevo(p) ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${R(v.k)} ${p.u}}$`,
    aviso(v, p) {
      const a = tras(p, v.k), dir = (a > p.b) === (p.modo === 'entra') ? 'menos' : 'más';
      return `Con ${v.k} ${p.u} el promedio quedaría en ${dec(a, 1)}, no en ${p.b}: ${p.quien} tiene ${dir}.`;
    },
    bien: (v, p) => (p.modo === 'entra' ? `Antes sumaban ${p.n * p.a}; ahora ${(p.n + 1) * p.b}. La diferencia, ${v.k}, la trajo quien subió.` : `Antes sumaban ${p.n * p.a}; ahora ${(p.n - 1) * p.b}. La diferencia, ${v.k}, se fue con quien bajó.`),
  });

  // Promedio ponderado: cada nota pesa su porcentaje.  params { items: [[nombre, %, nota]], metas, fichas, mira, trampas, ok }
  rotula('pb-ponderado', {
    slots: p => [...p.items.map((_, i) => ({ x: 290, y: 34 + i * 48, w: 80, h: 38 })), { x: 290, y: 42 + p.items.length * 48, w: 80, h: 40 }],
    alto: p => 96 + p.items.length * 48,
    fondo(K, p, f) {
      let s = '', acu = 0;
      p.items.forEach(([n, pc, nt], i) => {
        const y = 34 + i * 48;
        s += K.t(8, y - 6, `${n} (${pc} %)`, 's tm', 'start') + K.t(8, y + 14, `${nt} · ${(pc / 100).toFixed(2)} =`, '', 'start') + K.r(150, y + 2, pc * 1.6, 12, DUE[i], 3);
      });
      const yT = 42 + p.items.length * 48;
      s += K.t(8, yT + 6, 'nota del período =', '', 'start');
      let barra = K.r(20, yT + 28, 300, 14, 'fc', 3);
      p.items.forEach(([, pc, nt], i) => { const w = Number(nt) * pc / 100 * 60; barra += K.r(20 + acu, yT + 28, w, 14, DUE[i], 2); acu += w; });
      return s + K.f(f, barra);
    },
  });

  // La trampa de promediar promedios: el apoyo de la balanza.  params { g: [[estudiantes, promedio en centésimas, grupo]] }   v { k }
  const general = p => suma(p.g.map(([n, a]) => n * a)) / suma(p.g.map(([n]) => n));
  const XB = k => 30 + (k - 200) * 280 / 300;
  figura('pb-trampa-promedios', {
    ini: () => ({ k: 200 }), alto: () => 212, ms: 1700, pie: 'Arrastra el apoyo por la regla.',
    manijas: () => [{ k: 'k', min: 200, max: 500, paso: 5, en: v => [XB(v.k), 162], de: x => 200 + (x - 30) * 300 / 280 }],
    ok: (v, p) => v.k === general(p), sol: p => ({ k: general(p) }),
    texto: p => `$\\tfrac{${p.g.map(([n, a]) => `${n} \\cdot ${(a / 100).toFixed(1)}`).join(' + ')}}{${suma(p.g.map(([n]) => n))}} = \\tfrac{${dec(suma(p.g.map(([n, a]) => n * a)) / 100)}}{${suma(p.g.map(([n]) => n))}} = ${dec(general(p) / 100)}$`,
    dib(v, K, p, f) {
      const k = v.k, xf = XB(k), par = suma(p.g.map(([n, a]) => n * (a - k))), th = clamp(par / 100, -14, 14) * f * Math.PI / 180;
      const rot = x => [xf + (x - xf) * Math.cos(th), 122 + (x - xf) * Math.sin(th)];
      const [ax, ay] = rot(20), [bx, by] = rot(320);
      let s = K.l(ax, ay, bx, by, 'la gr');
      p.g.forEach(([n, a, nom], i) => { const [x, y] = rot(XB(a)), hh = n * 1.5; s += K.r(x - 20, y - hh - 2, 40, hh, DUE[i], 4) + K.t(x, y - hh - 8, `${n} · ${(a / 100).toFixed(1)}`, 's') + K.t(x, y - hh - 24, nom, 's tm'); });
      s += K.p([[xf, 124], [xf - 13, 150], [xf + 13, 150]], 'fk') + K.l(30, 182, 310, 182, 'lm');
      for (let q = 200; q <= 500; q += 50) s += K.l(XB(q), 177, XB(q), 187, 'lm') + K.t(XB(q), 202, (q / 100).toFixed(1), 's tm');
      return s + K.f(f, K.t(170, 20, par === 0 ? `en equilibrio en ${dec(k / 100)}` : 'la tabla se inclina', par === 0 ? 's to' : 's tf'));
    },
    lee: v => `$${dec(v.k / 100)}$`,
    aviso(v, p) {
      const medio = suma(p.g.map(([, a]) => a)) / p.g.length;
      return v.k === medio ? 'Ese es el punto medio entre los dos promedios: no tiene en cuenta que un grupo tiene más estudiantes.' : v.k > general(p) ? 'La tabla cae hacia la izquierda: corre el apoyo hacia ese lado.' : 'La tabla cae hacia la derecha: corre el apoyo hacia ese lado.';
    },
    bien: (v, p) => `La tabla queda quieta en ${dec(v.k / 100)}: el grupo de ${p.g[1][0]} pesa más que el de ${p.g[0][0]}.`,
  });

  // Tocar los grupos que tienen el promedio pedido.  params { m, grupos: [[números]] }
  const prom = g => suma(g) / g.length;
  const sit2 = (n, y0, h) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * (h + 8), w: 158, h }));
  marca('pb-cual-promedio', {
    sitios: p => sit2(p.grupos.length, 68, 70), alto: p => 38 + Math.ceil(p.grupos.length / 2) * 78,
    fondo: (K, p) => K.t(170, 22, `¿en cuáles el promedio es ${p.m}?`, 'b ta'),
    cara(K, p, i) {
      const g = p.grupos[i], cx = 87 + (i % 2) * 166, cy = 68 + Math.floor(i / 2) * 78, yb = cy + 12;
      let s = K.l(cx - 64, yb - p.m * 3.2, cx + 64, yb - p.m * 3.2, 'la d');
      g.forEach((x, j) => { const bx = cx + (j - (g.length - 1) / 2) * 26; s += K.r(bx - 8, yb - x * 3.2, 16, x * 3.2, 'fg', 2) + K.t(bx, yb + 14, x, 's'); });
      return s;
    },
    sol: p => rango(p.grupos.length).filter(i => prom(p.grupos[i]) === p.m),
    aviso(on, p) { const i = on.findIndex((x, k) => x && prom(p.grupos[k]) !== p.m); return i >= 0 ? `${p.grupos[i].join(', ')} da ${dec(prom(p.grupos[i]))}, no ${p.m}.` : 'Falta alguno: compara lo que sobra arriba de la línea con lo que falta abajo.'; },
    bien: p => `En los marcados, lo que sobra arriba de ${p.m} llena justo lo que falta abajo.`, texto: p => p.grupos.filter(g => prom(g) === p.m).map(g => g.join(', ')).join('; '), pie: 'Toca todos los que cumplen.',
  }, (p, i) => { const g = p.grupos[i]; return `${suma(g)} ÷ ${g.length} = ${dec(prom(g))}`; });

  // En movimiento: vasos que se comunican y nivelan el agua.  params { tiros: [{ q, h: [alturas] }] }
  tiros('pb-tiro-promedio', {
    perilla: () => ({ et: 'Nivel', min: 0, max: 12, lee: v => `nivel ${v}` }), meta: t => suma(t.h) / t.h.length, alto: 178, ms: 1800,
    dib(t, v, K, p, f) {
      const n = t.h.length, X = i => 170 + (i - (n - 1) / 2) * 60, m = suma(t.h) / n, Y = q => 150 - q * 10;
      let s = K.r(X(0), 146, X(n - 1) - X(0), 8, 'fc', 3);
      t.h.forEach((a, i) => { const d = v == null ? a : a + (m - a) * f; s += K.r(X(i) - 20, 30, 40, 120, 'fc', 4) + K.r(X(i) - 20, Y(d), 40, d * 10, 'fa', 3) + K.t(X(i), 170, a, 's tm'); });
      if (v != null) s += K.l(16, Y(v), 324, Y(v), f >= 1 ? (v === m ? 'lo gr' : 'lf gr') : 'lg d') + K.t(18, Y(v) - 5, v, 's', 'start');
      return s;
    },
    falla: (t, v) => (v > suma(t.h) / t.h.length ? 'El agua quedó por debajo de tu línea: el promedio es menor.' : 'El agua quedó por encima de tu línea: el promedio es mayor.'),
    cuenta: t => `$(${t.h.join(' + ')}) \\div ${t.h.length} = ${suma(t.h) / t.h.length}$`, pie: 'Estira hasta el nivel y suelta.',
  });

  // ============================================================================== 2 · repartos proporcionales
  // Bolsa partida en tajadas: cuánto vale una parte.  params { total, partes, nombres, max, paso }   v { k } (miles)
  figura('pb-bolsa-partes', {
    ini: () => ({ k: 0 }), alto: () => 236, ms: 1900, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'una parte vale (miles)' }],
    ok: (v, p) => v.k * suma(p.partes) === p.total, sol: p => ({ k: p.total / suma(p.partes) }),
    texto: p => { const T = suma(p.partes), u = p.total / T; return `$${p.partes.join(' + ')} = ${T}$ partes; $${milT(p.total * 1000)} \\div ${T} = ${milT(u * 1000)}$; ${p.nombres.map((n, i) => `${n} $${milT(p.partes[i] * u * 1000)}$`).join(', ')}`; },
    dib(v, K, p, f) {
      const T = suma(p.partes), k = R(v.k), X = i => 184 + i * 62;
      let s = bolsa(K, 72, 96, 46) + K.t(72, 101, `${p.total} mil`, 's');
      let pie = '', g = 90;
      p.partes.forEach((n, i) => { for (const j of rango(n)) { pie += K.sec(72, 96, 40, g, g - 360 / T, DUE[i]); g -= 360 / T; void j; } });
      s += K.f(f, pie);
      p.nombres.forEach((nm, i) => {
        s += persona(K, X(i), 96, 'fc') + K.t(X(i), 52, `${p.partes[i]} partes`, `s ${TXT[i]}`) + K.t(X(i), 114, nm, 's tm');
        s += K.f(f * 2 - 1, K.t(X(i), 134, `${p.partes[i] * k} mil`, `s ${TXT[i]}`));
      });
      return s + K.f(f * 2 - 1, K.t(170, 170, `${T} partes de ${k} mil = ${T * k} mil`, T * k === p.total ? 's to' : 's tf'));
    },
    lee: v => `$\\text{una parte} = ${milT(R(v.k) * 1000)}$`,
    aviso(v, p) {
      const T = suma(p.partes);
      if (v.k * p.partes.length === p.total) return 'Eso es repartir por igual entre las personas: cuenta las partes, no las personas.';
      return v.k * T > p.total ? `Con ${v.k} mil por parte se necesitan ${v.k * T} mil y la bolsa tiene ${p.total}.` : `Con ${v.k} mil por parte sobran ${p.total - v.k * T} mil en la bolsa.`;
    },
    bien: (v, p) => `${suma(p.partes)} partes de ${v.k} mil vacían justo la bolsa de ${p.total} mil.`,
  });

  // El vuelto de la vaca, en proporción a lo que puso cada uno.  params { aportes, nombres, sobra }   v { a, b } (cercas, en miles)
  const vuelto = p => p.aportes.map(x => p.sobra * x / suma(p.aportes));
  const XV = (p, n) => 22 + n * 296 / p.sobra;
  figura('pb-vaca-vuelto', {
    ini: p => ({ a: 1, b: p.sobra - 1 }), alto: () => 214, ms: 1700, pie: 'Arrastra las dos cercas.',
    manijas: p => [{ k: 'a', min: 0, max: p.sobra, paso: 1, rot: v => `${R(v.a)}`, en: v => [XV(p, v.a), 98], de: x => (x - 22) * p.sobra / 296 },
      { k: 'b', min: 0, max: p.sobra, paso: 1, rot: v => `${R(v.b)}`, en: v => [XV(p, v.b), 156], de: x => (x - 22) * p.sobra / 296 }],
    ok: (v, p) => { const t = vuelto(p); return v.a === t[0] && v.b === t[0] + t[1]; }, sol: p => { const t = vuelto(p); return { a: t[0], b: t[0] + t[1] }; },
    texto: p => { const t = vuelto(p); return `cada mil puesto devuelve $${dec(p.sobra / suma(p.aportes))}$: ${p.nombres.map((n, i) => `${n} ${t[i]} mil`).join(', ')}`; },
    dib(v, K, p, f) {
      const a = R(v.a), b = R(v.b), r = [a, b - a, p.sobra - b], t = vuelto(p), X = i => 70 + i * 100;
      let s = '';
      p.nombres.forEach((nm, i) => { s += persona(K, X(i), 52, 'fc') + K.r(X(i) + 16, 52 - p.aportes[i] * 1.4, 12, p.aportes[i] * 1.4, 'fg', 2) + K.t(X(i), 70, `${nm} puso ${p.aportes[i]}`, 's tm'); });
      s += K.r(22, 112, 296, 30, 'fc', 3) + K.r(22, 112, XV(p, a) - 22, 30, 'fa', 2) + K.r(XV(p, a), 112, Math.max(0, XV(p, b) - XV(p, a)), 30, 'fg', 2) + K.r(Math.max(XV(p, a), XV(p, b)), 112, 318 - Math.max(XV(p, a), XV(p, b)), 30, 'ff', 2);
      for (let i = 1; i < p.sobra; i++) s += K.l(XV(p, i), 112, XV(p, i), 142, 'lr');
      s += K.l(XV(p, a), 104, XV(p, a), 146, 'gr') + K.l(XV(p, b), 108, XV(p, b), 150, 'gr');
      p.nombres.forEach((nm, i) => { s += K.f(f, K.t(X(i), 198, `recibe ${r[i]}`, r[i] === t[i] ? 's to' : 's tf')); });
      return s;
    },
    lee: v => `$${R(v.a)},\\ ${R(v.b) - R(v.a)}$ y el resto`,
    aviso(v, p) {
      const r = [v.a, v.b - v.a, p.sobra - v.b], t = vuelto(p);
      if (r[0] === r[1] && r[1] === r[2]) return 'Repartiste por igual: el que puso más debe recibir más.';
      const i = r.findIndex((x, j) => x !== t[j]);
      return `${p.nombres[i]} puso ${p.aportes[i]} de los ${suma(p.aportes)} mil: le toca esa misma parte del vuelto.`;
    },
    bien: (v, p) => `${v.a}, ${v.b - v.a} y ${p.sobra - v.b} mil: cada mil puesto recibe lo mismo.`,
  });

  // Pago por horas trabajadas en la cosecha.  params { horas, nombres, total, metas, fichas, mira, trampas, ok }
  rotula('pb-horas-cosecha', {
    slots: p => [{ x: 282, y: 46, w: 92, h: 38 }, ...p.horas.map((_, i) => ({ x: 282, y: 104 + i * 48, w: 92, h: 40 }))], alto: p => 120 + p.horas.length * 48,
    fondo(K, p, f) {
      let s = K.t(8, 26, `pago: ${p.total} por ${suma(p.horas)} horas`, 's tm', 'start') + K.t(8, 52, 'una hora vale', '', 'start');
      p.horas.forEach((h, i) => {
        const y = 104 + i * 48;
        s += persona(K, 22, y + 16, 'fc', 0.8) + K.t(40, y - 6, p.nombres[i], 's', 'start');
        for (const j of rango(h)) s += K.r(40 + j * 13, y + 2, 11, 12, 'fg', 2);
        s += K.t(40 + h * 13 + 6, y + 13, `${h} h`, 's tm', 'start');
      });
      return s + K.f(f, K.t(170, 112 + p.horas.length * 48, `${p.metas.slice(1).join(' + ')} = ${p.total}`, 's to'));
    },
  });

  // Reparto inverso: a más faltas, menos partes.  params { faltas, nombres, total, max }   v { a, b, c }
  const KS = ['a', 'b', 'c'];
  const mcm = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : x); return a / g(a, b) * b; };
  const inversas = p => { const L = p.faltas.reduce(mcm); return p.faltas.map(x => L / x); };
  figura('pb-faltas-partes', {
    ini: () => ({ a: 1, b: 1, c: 1 }), alto: () => 258, ms: 1800, pie: 'Sube o baja cada pila de tajadas.',
    manijas: p => KS.map((k, i) => ({ k, min: 1, max: p.max, paso: 1, en: v => [60 + i * 110, 210 - v[k] * 14], de: (x, y) => (210 - y) / 14 })),
    ok: (v, p) => { const t = KS.map((k, i) => v[k] * p.faltas[i]); return t[0] === t[1] && t[1] === t[2]; },
    sol: p => { const w = inversas(p); return { a: w[0], b: w[1], c: w[2] }; },
    texto: p => { const w = inversas(p), T = suma(w); return `partes $${w.join(', ')}$ porque $${w.map((x, i) => `${x} \\cdot ${p.faltas[i]}`).join(' = ')}$; $${milT(p.total * 1000)} \\div ${T} = ${milT(p.total / T * 1000)}$`; },
    dib(v, K, p, f) {
      const w = KS.map(k => R(v[k])), T = suma(w), u = p.total / T, iguales = w[0] * p.faltas[0] === w[1] * p.faltas[1] && w[1] * p.faltas[1] === w[2] * p.faltas[2];
      let s = K.l(20, 210, 320, 210, 'lm');
      p.nombres.forEach((nm, i) => {
        const x = 60 + i * 110;
        s += persona(K, x - 24, 52, 'fc', 0.9) + K.t(x - 8, 24, nm, 's', 'start') + K.t(x - 8, 44, `${p.faltas[i]} faltas`, 's tf', 'start');
        s += torre(K, x, 210, w[i], 40, 14, DUE[i]);
        s += K.f(f, K.t(x, 228, `${w[i]} · ${p.faltas[i]} = ${w[i] * p.faltas[i]}`, iguales ? 's to' : 's tf'));
        s += K.f(f * 2 - 1, K.t(x, 246, `${dec(w[i] * u, 1)} mil`, `s ${TXT[i]}`));
      });
      return s;
    },
    lee: v => `$${R(v.a)},\\ ${R(v.b)},\\ ${R(v.c)}$ partes`,
    aviso: (v, p) => (v.a < v.b || v.b < v.c ? 'Le diste más al que más faltó: el reparto es al revés, a más faltas, menos partes.' : 'Multiplica las partes de cada uno por sus faltas: los tres resultados deben ser iguales.'),
    bien: (v, p) => `${v.a}, ${v.b} y ${v.c} partes: partes por faltas da lo mismo para los tres.`,
  });

  // Reparto inverso a la distancia: bultos para dos fincas.  params { total, km: [a, b], nombres, paso }   v { k } (bultos de la primera)
  const cerca = p => p.total * p.km[1] / (p.km[0] + p.km[1]);
  figura('pb-fincas-camino', {
    ini: () => ({ k: 0 }), alto: () => 250, ms: 1700, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.total, paso: p.paso, et: `bultos para ${p.nombres[0]}` }],
    ok: (v, p) => v.k === cerca(p), sol: p => ({ k: cerca(p) }),
    texto: p => `$${cerca(p)} \\cdot ${p.km[0]} = ${p.total - cerca(p)} \\cdot ${p.km[1]} = ${cerca(p) * p.km[0]}$`,
    dib(v, K, p, f) {
      const k = R(v.k), r = p.total - k, X = km => 34 + km * 270 / Math.max(...p.km), x0 = X(p.km[0]), x1 = X(p.km[1]);
      let s = K.l(30, 74, 314, 74, 'gr') + casa(K, 34, 72, 'fk') + K.t(34, 94, 'bodega', 's tm');
      s += casa(K, x0, 72, 'fg') + K.t(x0, 94, `${p.km[0]} km`, 's') + casa(K, x1, 72, 'fa') + K.t(x1, 94, `${p.km[1]} km`, 's');
      s += K.t(x0, 30, p.nombres[0], 's tg') + K.t(x1, 30, p.nombres[1], 's ta');
      s += torre(K, x0, 174, k / 10, 40, 6, 'fg') + K.t(x0, 190, `${k}`, 's tg') + torre(K, x1, 174, r / 10, 40, 6, 'fa') + K.t(x1, 190, `${r}`, 's ta');
      return s + K.f(f, K.t(170, 112, `${k} · ${p.km[0]} = ${k * p.km[0]}   y   ${r} · ${p.km[1]} = ${r * p.km[1]}`, k * p.km[0] === r * p.km[1] ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${R(v.k)}$ y $${p.total - R(v.k)}$ bultos`,
    aviso(v, p) {
      if (v.k === p.total * p.km[0] / (p.km[0] + p.km[1])) return 'Repartiste en proporción directa a la distancia: aquí la finca más lejana recibe menos.';
      return v.k * p.km[0] > (p.total - v.k) * p.km[1] ? 'A la finca cercana le diste de más: bultos por kilómetros debe dar lo mismo en las dos.' : 'A la finca cercana le falta: bultos por kilómetros debe dar lo mismo en las dos.';
    },
    bien: (v, p) => `${v.k} y ${p.total - v.k} bultos: la más cercana recibe más.`,
  });

  // Revisar repartos: suman el total y respetan la razón.  params { casos: [{ tot, r: [a, b], v: [x, y] }] }
  const bueno = c => c.v[0] + c.v[1] === c.tot && c.v[0] * c.r[1] === c.v[1] * c.r[0];
  marca('pb-reparto-revisa', {
    sitios: p => sit2(p.casos.length, 64, 62), alto: p => 36 + Math.ceil(p.casos.length / 2) * 70,
    fondo: K => K.t(170, 22, '¿cuáles repartos están bien hechos?', 'b ta'),
    cara(K, p, i) {
      const c = p.casos[i], cx = 87 + (i % 2) * 166, cy = 64 + Math.floor(i / 2) * 70;
      return K.t(cx, cy - 8, `${c.tot} en ${c.r[0]} : ${c.r[1]}`, 's tm') + K.t(cx, cy + 14, `${c.v[0]} y ${c.v[1]}`, 'b');
    },
    sol: p => rango(p.casos.length).filter(i => bueno(p.casos[i])),
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && !bueno(p.casos[k]));
      if (i < 0) return 'Falta alguno: revisa que sumen el total y que cada parte valga lo mismo.';
      const c = p.casos[i];
      return c.v[0] + c.v[1] !== c.tot ? `${c.v[0]} y ${c.v[1]} suman ${c.v[0] + c.v[1]}, no ${c.tot}.` : `${c.v[0]} y ${c.v[1]} no guardan la razón ${c.r[0]} : ${c.r[1]}.`;
    },
    bien: () => 'En los buenos, cada parte vale lo mismo y todo suma el total.', texto: p => p.casos.filter(bueno).map(c => `${c.v[0]} y ${c.v[1]}`).join('; '), pie: 'Toca todos los que están bien.',
  }, (p, i) => { const c = p.casos[i]; return `parte = ${dec(c.tot / (c.r[0] + c.r[1]), 1)}`; });

  // Del pedazo al total: cuánto se repartió.  params { r: [a, b], quien, parte, max, paso }   v { k }
  const totalR = p => p.parte / p.r[0] * suma(p.r);
  figura('pb-total-desde-parte', {
    ini: () => ({ k: 0 }), alto: () => 220, ms: 1700, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'total repartido (miles)' }],
    ok: (v, p) => v.k === totalR(p), sol: p => ({ k: totalR(p) }),
    texto: p => `una parte: $${p.parte} \\div ${p.r[0]} = ${p.parte / p.r[0]}$; total: $${suma(p.r)} \\cdot ${p.parte / p.r[0]} = ${totalR(p)}$ mil`,
    dib(v, K, p, f) {
      const T = suma(p.r), w = 280 / T, k = R(v.k), u = k / T, bien = u * p.r[0] === p.parte;
      let s = '';
      for (const i of rango(T)) s += K.r(30 + i * w + 1, 64, w - 2, 40, i < p.r[0] ? 'fa' : 'fn d', 4) + K.f(f, K.t(30 + (i + 0.5) * w, 89, dec(u, 1), 's'));
      s += K.l(30, 54, 30 + p.r[0] * w, 54, 'la') + K.t(30 + p.r[0] * w / 2, 44, `${p.quien}: ${p.parte} mil`, 's ta') + K.t(30 + (p.r[0] + p.r[1] / 2) * w, 44, `${p.r[0]} : ${p.r[1]}`, 's tm');
      s += K.l(30, 116, 310, 116, 'lm') + K.l(30, 110, 30, 122, 'lm') + K.l(310, 110, 310, 122, 'lm') + K.t(170, 136, `total: ${k} mil`, 's');
      return s + K.f(f * 2 - 1, K.t(170, 158, `${p.r[0]} partes de ${dec(u, 1)} = ${dec(u * p.r[0], 1)} mil`, bien ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === p.parte / p.r[0] * p.r[1] ? `Eso es lo que le toca a la otra persona: falta sumarle lo de ${p.quien}.` : v.k > totalR(p) ? `Con ese total, a ${p.quien} le tocaría más de ${p.parte} mil.` : `Con ese total, a ${p.quien} le tocaría menos de ${p.parte} mil.`),
    bien: (v, p) => `Cada parte vale ${p.parte / p.r[0]} mil; las ${suma(p.r)} partes suman ${v.k} mil.`,
  });

  // En movimiento: la tajada de una persona.  params { tiros: [{ q, tot, r: [partes], i, nombre }] }   (perilla de 5 en 5 mil)
  const tajada = t => t.tot * t.r[t.i] / suma(t.r);
  tiros('pb-tiro-tajada', {
    perilla: t => ({ et: 'Tajada', min: 0, max: t.tot / 5, lee: v => `${v * 5} mil` }), meta: t => tajada(t) / 5, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const T = suma(t.r), U = 296 / t.tot, m = tajada(t);
      let s = K.t(22, 22, `bolsa de ${t.tot} mil en ${t.r.join(' : ')}`, 's tm', 'start'), x = 22;
      t.r.forEach((n, j) => { s += K.r(x, 32, n * t.tot / T * U, 30, j === t.i ? 'fg' : 'fc', 3); for (let q = 1; q < n; q++) s += K.l(x + q * t.tot / T * U, 32, x + q * t.tot / T * U, 62, 'lr'); if (j === t.i) s += K.t(x + n * t.tot / T * U / 2, 52, t.nombre, 's'); x += n * t.tot / T * U; });
      const k = (v || 0) * 5 * f;
      s += K.r(22, 84, 296, 26, 'fc', 3) + K.r(22, 84, k * U, 26, f >= 1 ? (v * 5 === m ? 'fo' : 'ff') : 'fg', 3);
      if (f >= 1) s += K.l(22 + m * U, 78, 22 + m * U, 116, 'lo d') + K.t(318, 134, `${v * 5} mil`, 's', 'end');
      return s;
    },
    falla: (t, v) => (v * 5 > tajada(t) ? 'Te pasaste: halla primero cuánto vale una parte.' : 'Te quedaste corto: cuenta cuántas partes le tocan y multiplica.'),
    cuenta: t => `$${t.tot} \\div ${suma(t.r)} = ${t.tot / suma(t.r)}$ y $${t.r[t.i]} \\cdot ${t.tot / suma(t.r)} = ${tajada(t)}$ mil`, pie: 'Estira hasta la tajada y suelta.',
  });

  // ============================================================================== 3 · interés simple
  // La escalera de intereses: lo que sube la deuda cada mes.  params { C, r, meses }   v { k } (miles)
  const XM = m => 64 + (m - 1) * 46;
  figura('pb-escalera-interes', {
    ini: () => ({ k: 0 }), alto: () => 252, ms: 2000, pie: 'Sube o baja el primer escalón.',
    manijas: () => [{ k: 'k', min: 0, max: 30, paso: 1, en: v => [XM(1), 208 - v.k * 3], de: (x, y) => (208 - y) / 3 }],
    ok: (v, p) => v.k === p.C * p.r / 100, sol: p => ({ k: p.C * p.r / 100 }),
    texto: p => `$${milT(p.C * 1000)} \\cdot ${dec(p.r / 100, 3)} = ${milT(p.C * p.r * 10)}$ cada mes; en ${p.meses} meses, $${milT(p.C * p.r * 10 * p.meses)}$`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = K.r(40, 208, 276, 22, 'fa', 4) + K.t(178, 223, `deuda: ${mil(p.C * 1000)}`, 's');
      for (let m = 1; m <= p.meses; m++) {
        const q = m === 1 ? 1 : clamp(f * p.meses - (m - 1) * 0.8, 0, 1), hh = Math.min(188, m * k * 3) * q;
        s += K.r(XM(m) - 17, 208 - hh, 34, hh, 'fg', 3) + K.t(XM(m), 246, `mes ${m}`, 's tm');
        if (m > 1 && f === 0) s += K.r(XM(m) - 17, 190, 34, 18, 'fn d', 3);
      }
      return s + K.f(f * 2 - 1, K.t(170, 20, `en ${p.meses} meses: ${p.meses * k} mil de intereses`, k === p.C * p.r / 100 ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$ por mes`,
    aviso: (v, p) => (v.k === p.r ? `Pusiste el ${p.r} como si fueran ${p.r} mil: el ${p.r} % es ${p.r} de cada 100.` : v.k > p.C * p.r / 100 ? 'Ese escalón es muy alto: saca el porcentaje de la deuda, mes por mes.' : 'Ese escalón es muy bajo: saca el porcentaje de la deuda, mes por mes.'),
    bien: (v, p) => `${p.r} % de ${mil(p.C * 1000)} son ${mil(v.k * 1000)}: el mismo escalón todos los meses.`,
  });

  // Interés de un CDT de varios años.  params { C, r, t, max, paso }   v { k } (miles)
  const intAnos = p => p.C * p.r * p.t / 100;
  figura('pb-cdt-anos', {
    ini: () => ({ k: 0 }), alto: () => 270, ms: 1800, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'interés total (miles)' }],
    ok: (v, p) => v.k === intAnos(p), sol: p => ({ k: intAnos(p) }),
    texto: p => `$${milT(p.C * 1000)} \\cdot ${dec(p.r / 100, 3)} \\cdot ${p.t} = ${milT(intAnos(p) * 1000)}$`,
    dib(v, K, p, f) {
      const k = R(v.k), U = 280 / p.max, cada = p.C * p.r / 100;
      let s = K.r(20, 18, 130, 66, 'fc', 8) + K.t(85, 40, 'CDT', 'b ta') + K.t(85, 58, `${mil(p.C * 1000)}`, 's') + K.t(85, 76, `${p.r} % al año`, 's tm');
      for (const i of rango(p.t)) s += K.r(176 + i * 50, 26, 40, 46, 'fc', 4) + K.r(176 + i * 50, 26, 40, 12, 'fa', 3) + K.t(196 + i * 50, 64, `año ${i + 1}`, 's');
      s += K.r(30, 116, k * U, 22, 'fg', 3) + K.t(30, 108, `tu interés: ${k} mil`, 's tg', 'start') + K.l(30, 150, 310, 150, 'lm');
      for (let q = 0; q <= p.max; q += p.max / 3) s += K.l(30 + q * U, 145, 30 + q * U, 155, 'lm') + K.t(30 + q * U, 170, q, 's tm');
      for (const i of rango(p.t)) s += K.f(f * p.t - i, K.r(30 + i * cada * U + 1, 178, cada * U - 2, 16, 'fo', 3) + K.t(30 + (i + 0.5) * cada * U, 191, cada, 's'));
      return s + K.f(f * 2 - 1, K.t(170, 214, `${p.t} años de ${cada} mil = ${p.t * cada} mil`, k === intAnos(p) ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === p.C * p.r / 100 ? `Ese es el interés de un solo año: el CDT dura ${p.t}.` : v.k > intAnos(p) ? 'Pusiste más interés del que da el CDT: revisa la tasa en decimal.' : 'Te falta interés: cada año el CDT gana lo mismo, súmalos todos.'),
    bien: (v, p) => `${p.t} años iguales de ${p.C * p.r / 100} mil: ${v.k} mil.`,
  });

  // La fórmula paso a paso: tasa en decimal, un mes, todos los meses y el monto.  params { C, r, t, metas, fichas, mira, trampas, ok }
  rotula('pb-formula-interes', {
    slots: () => [0, 1, 2, 3].map(i => ({ x: 286, y: 32 + i * 48, w: 92, h: 38 })), alto: () => 252,
    fondo(K, p, f) {
      const et = [`tasa: ${p.r} % =`, `un mes: ${mil(p.C * 1000)} · tasa =`, `${p.t} meses de interés =`, `monto: ${mil(p.C * 1000)} + interés =`];
      let s = et.map((e, i) => K.t(8, 37 + i * 48, e, i === 1 || i === 3 ? 's' : '', 'start')).join('');
      let g = K.r(20, 220, 120, 22, 'fa', 3) + K.t(80, 235, 'capital', 's');
      for (const i of rango(p.t)) g += K.r(144 + i * 20, 220, 18, 22, 'fg', 3);
      return s + K.f(f, g + K.t(144 + p.t * 20 + 4, 235, '+ intereses', 's tm', 'start'));
    },
  });

  // Tasa anual, tiempo en meses: el interés de unos meses.  params { C, r, meses, max, paso }   v { k } (miles)
  const intMeses = p => p.C * p.r * p.meses / 1200;
  figura('pb-ano-en-meses', {
    ini: () => ({ k: 0 }), alto: () => 242, ms: 1800, pie: 'Mueve la perilla.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, et: 'interés (miles)' }],
    ok: (v, p) => v.k === intMeses(p), sol: p => ({ k: intMeses(p) }),
    texto: p => `$${p.r}\\,\\% \\div 12 = ${dec(p.r / 12)}\\,\\%$ al mes; $${milT(p.C * 1000)} \\cdot ${dec(p.r / 1200, 4)} \\cdot ${p.meses} = ${milT(intMeses(p) * 1000)}$`,
    dib(v, K, p, f) {
      const k = R(v.k), w = 296 / 12, mes = p.C * p.r / 1200, U = 296 / p.max;
      let s = K.t(170, 24, `${mil(p.C * 1000)} al ${p.r} % anual`, 's tm');
      for (const i of rango(12)) s += K.r(22 + i * w + 1, 40, w - 2, 34, i < p.meses ? 'fa' : 'fc', 3) + K.f(f * 2 - i / 12, K.t(22 + (i + 0.5) * w, 62, dec(mes, 1), 's'));
      s += K.t(22, 90, `préstamo: ${p.meses} meses`, 's ta', 'start') + K.t(318, 90, '1 año', 's tm', 'end');
      s += K.r(22, 106, 296, 22, 'fc', 3) + K.r(22, 106, k * U, 22, 'fg', 3) + K.t(170, 146, `tu interés: ${k} mil`, 's tg');
      return s + K.f(f * 2 - 1, K.t(170, 170, `${p.meses} meses de ${dec(mes, 1)} mil = ${dec(p.meses * mes, 1)} mil`, k === intMeses(p) ? 's to' : 's tf'));
    },
    lee: v => `$${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === p.C * p.r / 100 ? `Ese es el interés de un año entero, y el préstamo dura ${p.meses} meses.` : v.k > intMeses(p) ? 'Te pasaste: la tasa es de un año, y el préstamo dura menos.' : 'Te falta: reparte el interés del año en 12 meses y toma los del préstamo.'),
    bien: (v, p) => `Cada mes cuesta ${dec(p.C * p.r / 1200, 1)} mil; ${p.meses} meses, ${v.k} mil.`,
  });

  // Hallar el tiempo: cuántos meses para ganar una cantidad.  params { C, r, meta, max }   v { m }
  const mensual = p => p.C * p.r / 100;
  figura('pb-cuantos-meses', {
    ini: () => ({ m: 0 }), alto: () => 228, ms: 1900, pie: 'Arrastra por la regla de los meses.',
    manijas: p => [{ k: 'm', min: 0, max: p.max, paso: 1, en: v => [24 + v.m * 288 / p.max, 196], de: x => (x - 24) * p.max / 288 }],
    ok: (v, p) => v.m * mensual(p) === p.meta, sol: p => ({ m: p.meta / mensual(p) }),
    texto: p => `$${milT(p.C * 1000)} \\cdot ${dec(p.r / 100, 3)} = ${milT(mensual(p) * 1000)}$ al mes; $${milT(p.meta * 1000)} \\div ${milT(mensual(p) * 1000)} = ${p.meta / mensual(p)}$ meses`,
    dib(v, K, p, f) {
      const m = R(v.m), u = 1.6, alto = q => Math.min(150, q * u);
      let s = alcancia(K, 70, 92, 34) + K.t(70, 40, `${mil(p.C * 1000)}`, 's') + K.t(70, 150, `${p.r} % al mes`, 's tm');
      s += K.r(190, 20, 70, 150, 'fc', 6) + K.l(182, 170 - alto(p.meta), 268, 170 - alto(p.meta), 'lo d') + K.t(225, 165 - alto(p.meta), `meta ${p.meta} mil`, 's to');
      const caen = Math.min(m, Math.floor(f * (m + 0.99)));
      for (const i of rango(caen)) { const y0 = 170 - alto((i + 1) * mensual(p)); if (y0 > 18) s += K.r(194, y0, 62, mensual(p) * u - 1, 'fG', 3); }
      s += K.l(24, 196, 312, 196, 'lm');
      for (let i = 0; i <= p.max; i++) s += K.l(24 + i * 288 / p.max, i % 6 ? 192 : 188, 24 + i * 288 / p.max, i % 6 ? 200 : 204, 'lm') + (i % 6 ? '' : K.t(24 + i * 288 / p.max, 220, i, 's tm'));
      return s + K.f(f * 2 - 1, K.t(110, 184, `${m} meses: ${m * mensual(p)} mil`, m * mensual(p) === p.meta ? 's to' : 's tf'));
    },
    lee: v => `$${R(v.m)}$ meses`,
    aviso: (v, p) => (v.m * mensual(p) < p.meta ? `En ${v.m} meses todavía no se ganan ${p.meta} mil.` : `En ${v.m} meses ya se pasa de ${p.meta} mil.`),
    bien: (v, p) => `${v.m} meses de ${mensual(p)} mil son justo ${p.meta} mil.`,
  });

  // Hallar la tasa: la aguja del medidor.  params { C, I, t }   v { k } (medios por ciento)
  const tasaK = p => p.I / p.t / p.C * 200;
  figura('pb-cual-tasa', {
    ini: () => ({ k: 0 }), alto: () => 228, ms: 1800, pie: 'Gira la aguja.',
    manijas: () => [{ k: 'k', min: 0, max: 30, paso: 1, en: v => XPK.at(170, 150, 100, 180 - v.k * 6), de: (x, y) => { let g = Math.atan2(150 - y, x - 170) * 180 / Math.PI; if (g < -90) g += 360; return (180 - g) / 6; } }],
    ok: (v, p) => v.k === tasaK(p), sol: p => ({ k: tasaK(p) }),
    texto: p => `$${milT(p.I * 1000)} \\div ${p.t} = ${milT(p.I / p.t * 1000)}$ al mes; $${milT(p.I / p.t * 1000)} \\div ${milT(p.C * 1000)} = ${dec(p.I / p.t / p.C, 3)} = ${dec(tasaK(p) / 2, 1)}\\,\\%$`,
    dib(v, K, p, f) {
      const k = R(v.k), mes = p.C * k / 200, U = 1.5, [ax, ay] = K.at(170, 150, 88, 180 - k * 6);
      let s = K.arc(170, 150, 100, 180, 0, 'lm');
      for (let i = 0; i <= 30; i++) { const [x1, y1] = K.at(170, 150, 100, 180 - i * 6), [x2, y2] = K.at(170, 150, i % 10 ? 94 : 88, 180 - i * 6); s += K.l(x1, y1, x2, y2, 'lm'); }
      for (const i of [0, 10, 20, 30]) { const [x, y] = K.at(170, 150, 116, 180 - i * 6); s += K.t(x, y + 4, `${i / 2} %`, 's tm'); }
      s += K.l(170, 150, ax, ay, 'la gr') + K.c(170, 150, 6, 'fk') + K.t(170, 136, `${dec(k / 2, 1)} % al mes`, 's');
      s += K.r(120, 176, p.I * U, 18, 'fn d', 3) + K.t(114, 190, `pagó ${p.I} mil`, 's tm', 'end');
      for (const i of rango(p.t)) s += K.f(f * p.t - i, K.r(120 + i * mes * U, 176, Math.max(0, mes * U - 1), 18, 'fg', 3));
      return s + K.f(f * 2 - 1, K.t(170, 216, `${p.t} meses de ${dec(mes, 1)} mil = ${dec(p.t * mes, 1)} mil`, k === tasaK(p) ? 's to' : 's tf'));
    },
    lee: v => `$${dec(R(v.k) / 2, 1)}\\,\\%$ mensual`,
    aviso: (v, p) => (v.k === p.I / p.C * 200 ? `Ese porcentaje es el interés de los ${p.t} meses juntos: la tasa es de cada mes.` : p.C * v.k / 200 * p.t > p.I ? `Con esa tasa el interés de ${p.t} meses pasa de ${p.I} mil.` : `Con esa tasa el interés de ${p.t} meses no llega a ${p.I} mil.`),
    bien: (v, p) => `${dec(v.k / 2, 1)} % de ${mil(p.C * 1000)} es ${dec(p.C * v.k / 200, 1)} mil por mes; en ${p.t} meses, ${p.I} mil.`,
  });

  // Simple o compuesto: tocar las cuentas que suben por escalones iguales.  params { casos: [[valores]] }
  const saltos = c => c.slice(1).map((x, i) => R((x - c[i]) * 10) / 10);
  const simple = c => saltos(c).every(x => x === saltos(c)[0]);
  marca('pb-simple-compuesto', {
    sitios: p => sit2(p.casos.length, 66, 70), alto: p => 38 + Math.ceil(p.casos.length / 2) * 78,
    fondo: K => K.t(170, 22, '¿cuáles crecen con interés simple?', 'b ta'),
    cara(K, p, i) {
      const c = p.casos[i], cx = 87 + (i % 2) * 166, cy = 66 + Math.floor(i / 2) * 78, d = c.at(-1) - c[0];
      let s = K.t(cx, cy - 18, c.map(mil).join(', '), 's');
      c.forEach((x, j) => { const hh = 6 + (x - c[0]) / d * 22; s += K.r(cx - 50 + j * 26, cy + 24 - hh, 20, hh, 'fg', 2); });
      return s;
    },
    sol: p => rango(p.casos.length).filter(i => simple(p.casos[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !simple(p.casos[k])); return i >= 0 ? `Los saltos son ${saltos(p.casos[i]).join(', ')}: no son iguales.` : 'Falta alguna: resta cada valor del siguiente y mira si el salto se repite.'; },
    bien: () => 'Con interés simple, cada periodo se suma el mismo escalón.', texto: p => p.casos.filter(simple).map(c => c.map(mil).join(', ')).join('; '), pie: 'Toca todas las que cumplen.',
  }, (p, i) => `saltos: ${saltos(p.casos[i]).join(', ')}`);

  // En movimiento: llenar la alcancía con el interés.  params { tiros: [{ q, C, r, t }] }   (miles)
  const intT = t => t.C * t.r * t.t / 100;
  tiros('pb-tiro-alcancia', {
    perilla: () => ({ et: 'Interés', min: 0, max: 40, lee: v => `${v} mil` }), meta: intT, alto: 172, ms: 1800,
    dib(t, v, K, p, f) {
      const k = (v || 0) * f, mes = t.C * t.r / 100;
      let s = alcancia(K, 70, 96, 36) + K.t(70, 40, `${mil(t.C * 1000)}`, 's') + K.t(70, 156, `${t.r} % · ${t.t} meses`, 's tm');
      s += K.r(180, 36, 60, 120, 'fc', 6) + K.r(180, 156 - k * 3, 60, k * 3, f >= 1 ? (v === intT(t) ? 'fo' : 'ff') : 'fG', 4);
      if (f >= 1) { for (const i of rango(t.t)) s += K.r(258, 156 - (i + 1) * mes * 3, 40, mes * 3 - 1, 'fn d', 3); s += K.t(278, 28, `${t.t} escalones`, 's tm'); s += K.t(210, 28, `${v} mil`, 's'); }
      return s;
    },
    falla: (t, v) => (v > intT(t) ? 'La alcancía quedó más llena que el interés: revisa la tasa en decimal.' : 'A la alcancía le falta: multiplica también por todos los meses.'),
    cuenta: t => `$${milT(t.C * 1000)} \\cdot ${dec(t.r / 100, 3)} \\cdot ${t.t} = ${milT(intT(t) * 1000)}$`, pie: 'Estira hasta el interés y suelta.',
  });

  // ============================================================================== 4 · problemas de varios pasos
  // Separar los datos del bus.  params { metas: [salen, bajan, suben, llegan], fichas, mira, trampas, ok, paradas: [3 nombres], sobra }
  rotula('pb-bus-datos', {
    slots: () => [50, 146, 218, 296].map(x => ({ x, y: 130, w: 62, h: 40 })), alto: () => 212,
    fondo(K, p, f) {
      let s = K.l(40, 62, 300, 62, 'gr');
      [[50, p.paradas[0]], [182, p.paradas[1]], [296, p.paradas[2]]].forEach(([x, n]) => { s += K.c(x, 62, 8, 'fk') + K.t(x, 40, n, 's'); });
      s += bus(K, 70, 70, 70, 26).replace(/r="11"/g, 'r="6"');
      ['salen', 'se bajan', 'se suben', 'llegan'].forEach((e, i) => { s += K.t([50, 146, 218, 296][i], 102, e, 's tm'); });
      const [a, b, c, d] = p.metas;
      return s + K.f(f, K.t(170, 178, `${a} − ${b} + ${c} = ${d}`, 'to') + K.t(170, 200, `${p.sobra}: dato que no se usa`, 's tm'));
    },
  });

  // Modelo de barras: una cantidad es varias veces la otra.  params { veces, total, a, b, max }   v { k }
  figura('pb-barras-veces', {
    ini: () => ({ k: 0 }), alto: () => 200, ms: 1700, pie: 'Estira la barra de arriba.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, en: v => [90 + 1.5 * v.k, 52], de: x => (x - 90) / 1.5 }],
    ok: (v, p) => v.k * (p.veces + 1) === p.total, sol: p => ({ k: p.total / (p.veces + 1) }),
    texto: p => `$${p.veces + 1}$ bloques iguales: $${p.total} \\div ${p.veces + 1} = ${p.total / (p.veces + 1)}$; ${p.b}: $${p.veces} \\cdot ${p.total / (p.veces + 1)} = ${p.total * p.veces / (p.veces + 1)}$`,
    dib(v, K, p, f) {
      const k = R(v.k), w = 1.5 * k;
      let s = K.t(84, 57, p.a, 's', 'end') + K.r(90, 40, w, 24, 'fa', 3) + K.t(84, 109, p.b, 's', 'end');
      for (const i of rango(p.veces)) s += K.r(90 + i * w, 92, w, 24, 'fg', 3) + (w > 22 ? K.t(90 + (i + 0.5) * w, 109, k, 's') : '');
      if (w > 22) s += K.t(90 + w / 2, 57, k, 's');
      s += K.t(330, 20, `juntos: ${p.total}`, 's tm', 'end');
      let g = '';
      for (const i of rango(p.veces + 1)) g += K.r(90 + i * w, 140, w, 20, i ? 'fg' : 'fa', 3);
      g += K.l(90 + 1.5 * p.total, 132, 90 + 1.5 * p.total, 168, 'lo gr d');
      return s + K.f(f, g + K.t(170, 188, `${p.veces + 1} · ${k} = ${(p.veces + 1) * k}`, (p.veces + 1) * k === p.total ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${p.a}: } ${R(v.k)}$`,
    aviso: (v, p) => (v.k * p.veces === p.total ? `Partiste el total en ${p.veces}, pero son ${p.veces + 1} bloques: uno de ${p.a} y ${p.veces} de ${p.b}.` : v.k * (p.veces + 1) > p.total ? `Los ${p.veces + 1} bloques juntos pasan de ${p.total}.` : `Los ${p.veces + 1} bloques juntos no llegan a ${p.total}.`),
    bien: (v, p) => `${p.a} ${v.k} y ${p.b} ${p.veces * v.k}: juntos ${p.total}.`,
  });

  // Modelo de barras: una tiene tanto más que la otra.  params { total, mas, a, b, max, paso }   v { k }
  figura('pb-barras-mas', {
    ini: () => ({ k: 0 }), alto: () => 204, ms: 1700, pie: 'Estira la barra de arriba.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, en: v => [40 + 1.4 * v.k, 50], de: x => (x - 40) / 1.4 }],
    ok: (v, p) => 2 * v.k + p.mas === p.total, sol: p => ({ k: (p.total - p.mas) / 2 }),
    texto: p => `$${p.total} - ${p.mas} = ${p.total - p.mas}$ y $${p.total - p.mas} \\div 2 = ${(p.total - p.mas) / 2}$; ${p.b}: $${(p.total + p.mas) / 2}$`,
    dib(v, K, p, f) {
      const k = R(v.k), w = 1.4 * k, e = 1.4 * p.mas;
      let s = K.t(40, 30, p.a, 's', 'start') + K.r(40, 38, w, 24, 'fa', 3) + K.t(40, 84, p.b, 's', 'start') + K.r(40, 92, w, 24, 'fa', 3) + K.r(40 + w, 92, e, 24, 'fg', 3) + K.t(40 + w + e / 2, 109, `+${p.mas}`, 's');
      if (w > 22) s += K.t(40 + w / 2, 55, k, 's') + K.t(40 + w / 2, 109, k, 's');
      s += K.t(330, 20, `juntos: ${p.total}`, 's tm', 'end');
      const g = K.r(40, 142, w, 20, 'fa', 3) + K.r(40 + w, 142, w, 20, 'fa', 3) + K.r(40 + 2 * w, 142, e, 20, 'fg', 3) + K.l(40 + 1.4 * p.total, 134, 40 + 1.4 * p.total, 170, 'lo gr d');
      return s + K.f(f, g + K.t(170, 192, `${k} + ${k + p.mas} = ${2 * k + p.mas}`, 2 * k + p.mas === p.total ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${p.a}: } ${R(v.k)}$`,
    aviso: (v, p) => (v.k === p.total - p.mas ? 'Le quitaste lo de más al total, pero falta partir lo que queda en dos.' : v.k === (p.total + p.mas) / 2 ? `Ese es el de ${p.b}: ${p.a} es quien tiene menos.` : 2 * v.k + p.mas > p.total ? `Las dos barras juntas pasan de ${p.total}.` : `Las dos barras juntas no llegan a ${p.total}.`),
    bien: (v, p) => `${p.a} ${v.k} y ${p.b} ${v.k + p.mas}: juntos ${p.total}.`,
  });

  // Trabajar hacia atrás: deshacer cada paso.  params { pasos: [rótulos de ida], fin, metas: [op, valor, op, valor], fichas, mira, trampas, ok }
  rotula('pb-hacia-atras', {
    slots: () => [{ x: 254, y: 128, w: 56, h: 38 }, { x: 184, y: 128, w: 72, h: 40 }, { x: 112, y: 128, w: 56, h: 38 }, { x: 42, y: 128, w: 72, h: 40 }], alto: () => 214,
    fondo(K, p, f) {
      let s = K.t(42, 46, '?', 'b') + K.ar(60, 40, 96, 40, 'lm') + K.t(130, 34, p.pasos[0], 's tm') + K.ar(166, 40, 202, 40, 'lm') + K.t(236, 34, p.pasos[1], 's tm') + K.ar(270, 40, 290, 40, 'lm') + K.t(314, 46, p.fin, 's');
      s += K.t(170, 76, 'de vuelta, desde el final', 's ta') + K.t(312, 133, p.fin, 's') + K.ar(290, 100, 54, 100, 'la d');
      return s + K.f(f, K.t(170, 182, p.ok, 's to'));
    },
  });

  // Plantear antes de calcular: el plan de la tienda.  params { et: [rótulos], metas, fichas, mira, trampas, ok, cajas, por, costo, precio }
  rotula('pb-plan-tienda', {
    slots: p => p.et.map((_, i) => ({ x: 282, y: 110 + i * 48, w: 96, h: 38 })), alto: p => 128 + p.et.length * 48,
    fondo(K, p, f) {
      let s = '';
      for (const i of rango(p.cajas)) { const x = 30 + i * 44; s += K.r(x, 20, 38, 30, 'fc', 3) + K.l(x, 30, x + 38, 30, 'lm'); for (const j of rango(4)) s += K.r(x + 4 + j * 8.5, 10, 5, 12, 'fa', 2); }
      s += K.t(30, 70, `${p.por} por caja · ${mil(p.costo)} la caja`, 's tm', 'start') + K.t(30, 88, `cada una se vende a ${mil(p.precio)}`, 's tm', 'start');
      p.et.forEach((e, i) => { s += K.t(8, 115 + i * 48, `${i + 1}. ${e}`, 's', 'start'); });
      const [o1, o2] = p.ok.split(': ');
      return s + K.f(f, K.t(170, 102 + p.et.length * 48, o2 ? `${o1}:` : o1, 's to') + (o2 ? K.t(170, 120 + p.et.length * 48, o2, 's to') : ''));
    },
  });

  // Estimar redondeando cada precio.  params { precios, nombres, max, paso }   v { k } (miles)
  const redo = p => suma(p.precios.map(x => R(x / 10000) * 10));
  const XE = (p, k) => 25 + k * 290 / p.max;
  figura('pb-estima-mercado', {
    ini: () => ({ k: 0 }), alto: () => 206, ms: 1800, pie: 'Arrastra el punto por la recta.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: p.paso, en: v => [XE(p, v.k), 166], de: x => (x - 25) * p.max / 290 }],
    ok: (v, p) => v.k === redo(p), sol: p => ({ k: redo(p) }),
    texto: p => `$${p.precios.map(x => `${R(x / 10000) * 10}\\,000`).join(' + ')} = ${milT(redo(p) * 1000)}$ (la cuenta exacta da $${milT(suma(p.precios))}$)`,
    dib(v, K, p, f) {
      const k = R(v.k);
      let s = '';
      p.precios.forEach((x, i) => {
        const cx = 60 + i * 110;
        s += K.r(cx - 22, 18, 44, 46, 'fc', 6) + K.r(cx - 22, 18, 44, 12, DUE[i], 4) + K.t(cx, 52, p.nombres[i], 's') + K.r(cx - 34, 74, 68, 22, 'fn', 11) + K.t(cx, 90, mil(x), 's');
      });
      s += K.l(20, 166, 320, 166, 'gr');
      for (let q = 0; q <= p.max; q += 10) s += K.l(XE(p, q), q % 50 ? 161 : 157, XE(p, q), q % 50 ? 171 : 175, 'lm') + (q % 50 ? '' : K.t(XE(p, q), 194, `${q} mil`, 's tm'));
      let acu = 0, g = '';
      p.precios.forEach((x, i) => { const r = R(x / 10000) * 10; g += K.r(XE(p, acu), 136, r * 290 / p.max, 14, DUE[i], 2) + K.t(XE(p, acu + r / 2), 130, r, 's'); acu += r; });
      g += K.l(XE(p, suma(p.precios) / 1000), 112, XE(p, suma(p.precios) / 1000), 152, 'lf d');
      return s + K.f(f, g + K.t(170, 114, `exacta: ${mil(suma(p.precios))}`, 's tf'));
    },
    lee: v => `$\\approx ${milT(R(v.k) * 1000)}$`,
    aviso: (v, p) => (v.k === suma(p.precios.map(x => Math.floor(x / 10000) * 10)) ? 'Cortaste los precios hacia abajo: cada uno se lleva a la decena de mil más cercana.' : v.k > redo(p) ? 'Tu estimación quedó alta: redondea cada precio a la decena de mil más cercana y suma.' : 'Tu estimación quedó baja: redondea cada precio a la decena de mil más cercana y suma.'),
    bien: (v, p) => `Redondeados suman ${v.k} mil; la cuenta exacta, ${mil(suma(p.precios))}, queda muy cerca.`,
  });

  // Comprobar respuestas: tocar las que cumplen el problema.  params { casos: [{ t, r, bien, c }] }
  marca('pb-revisa-respuesta', {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 64 + i * 52, w: 320, h: 46 })), alto: p => 44 + p.casos.length * 52,
    fondo: K => K.t(170, 22, '¿cuáles respuestas cumplen?', 'b ta'),
    cara: (K, p, i) => K.t(170, 58 + i * 52, p.casos[i].t, 's') + K.t(170, 76 + i * 52, `respuesta: ${p.casos[i].r}`, 's ta'),
    sol: p => rango(p.casos.length).filter(i => p.casos[i].bien),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].bien); return i >= 0 ? `Compruébala: ${p.casos[i].c}.` : 'Falta alguna: pon la respuesta en el problema y mira si se cumple.'; },
    bien: () => 'Esas respuestas, puestas en el problema, lo cumplen.', texto: p => p.casos.filter(c => c.bien).map(c => c.r).join('; '), pie: 'Toca todas las que cumplen.',
  }, (p, i) => p.casos[i].c);

  // En movimiento: la respuesta de un problema de varios pasos.  params { tiros: [{ q, tipo: 'vueltas' | 'mas' | 'atras', … }] }  (miles)
  const metaP = t => (t.tipo === 'vueltas' ? t.pago - suma(t.items.map(([c, u]) => c * u)) : t.tipo === 'mas' ? (t.total - t.mas) / 2 : (t.fin + t.resta) * 2);
  const historia = (t, v) => (t.tipo === 'vueltas' ? `${suma(t.items.map(([c, u]) => c * u))} + ${v} = ${suma(t.items.map(([c, u]) => c * u)) + v}` : t.tipo === 'mas' ? `${v} + ${v + t.mas} = ${2 * v + t.mas}` : `${v} ÷ 2 − ${t.resta} = ${dec(v / 2 - t.resta, 1)}`);
  tiros('pb-tiro-pasos', {
    perilla: () => ({ et: 'Respuesta', min: 0, max: 40, lee: v => `${v} mil` }), meta: metaP, alto: 166, ms: 1700,
    dib(t, v, K, p, f) {
      const U = 7.2, X = q => 22 + q * U;
      let s = '';
      if (t.tipo === 'vueltas') { let x = 0; t.items.forEach(([c, u], i) => { s += K.r(X(x), 26, c * u * U, 26, DUE[i], 3) + K.t(X(x + c * u / 2), 44, `${c}·${u}`, 's'); x += c * u; }); s += K.r(X(x), 26, (t.pago - x) * U, 26, 'fn d', 3) + K.t(X(x + (t.pago - x) / 2), 44, '?', 's') + K.t(X(t.pago), 18, `pagó ${t.pago}`, 's tm', 'end'); }
      if (t.tipo === 'mas') s += K.r(X(0), 20, 60, 18, 'fa', 3) + K.t(X(0) + 30, 34, '?', 's') + K.r(X(0), 42, 60, 18, 'fa', 3) + K.r(X(0) + 60, 42, t.mas * U, 18, 'fg', 3) + K.t(X(0) + 60 + t.mas * U / 2, 56, `+${t.mas}`, 's') + K.t(318, 36, `juntos ${t.total}`, 's tm', 'end');
      if (t.tipo === 'atras') s += K.t(30, 44, '?', 'b') + K.ar(44, 38, 92, 38, 'lm') + K.t(68, 30, '÷ 2', 's tm') + K.ar(104, 38, 168, 38, 'lm') + K.t(136, 30, `− ${t.resta}`, 's tm') + K.t(200, 44, `quedan ${t.fin}`, 's', 'start');
      const k = (v || 0) * f;
      s += K.r(22, 82, 296, 24, 'fc', 3) + K.r(22, 82, k * U, 24, f >= 1 ? (v === metaP(t) ? 'fo' : 'ff') : 'fg', 3);
      if (f >= 1) s += K.t(170, 136, `con ${v}: ${historia(t, v)}`, v === metaP(t) ? 's to' : 's tf');
      return s;
    },
    falla: (t, v) => (v > metaP(t) ? 'Te pasaste: pon tu número en la historia y mira qué sale.' : 'Te quedaste corto: pon tu número en la historia y mira qué sale.'),
    cuenta: t => `$${t.tipo === 'vueltas' ? `${t.pago} - ${suma(t.items.map(([c, u]) => c * u))} = ${metaP(t)}` : t.tipo === 'mas' ? `(${t.total} - ${t.mas}) \\div 2 = ${metaP(t)}` : `(${t.fin} + ${t.resta}) \\cdot 2 = ${metaP(t)}`}$ mil`, pie: 'Estira hasta la respuesta y suelta.',
  });
}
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
