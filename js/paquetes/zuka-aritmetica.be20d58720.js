// Generado por tools/empaquetar.js: no editar a mano.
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
;
//#archivo js/explora-ari-numeros.js
// Aritmética · «Sistemas numéricos y axiomas» rehecho (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Mira el sistema completo y por qué crece; reemplaza las explicaciones viejas de
// js/explora-alg-mundos-1-2.js (que se cargan antes). Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const sg = x => String(x).replace('-', '−');
  const d1 = x => (Math.round(x * 10) / 10).toFixed(1);
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  // Un decimal partido en el punto (la parte entera termina en x y las cifras siguen desde x).
  const dtx = (K, x, y, s, cls = 'b') => {
    const i = String(s).indexOf('.');
    return i < 0 ? K.t(x, y, s, cls) : K.t(x, y, String(s).slice(0, i + 1), cls, 'end') + K.t(x, y, String(s).slice(i + 1), cls, 'start');
  };
  const persona = (K, x, y, cls = 'fa', s = 1) => K.c(x, y - 31 * s, 7 * s, cls) + K.l(x, y - 24 * s, x, y - 9 * s, 'la gr') +
    K.l(x, y - 9 * s, x - 7 * s, y, 'la') + K.l(x, y - 9 * s, x + 7 * s, y, 'la') + K.l(x - 9 * s, y - 19 * s, x + 9 * s, y - 19 * s, 'la');

  // El bus de don Julio: pasajeros que suben y bajan. v { p: pasajeros, x: 1 = no se puede, t, r }
  const bus = (v, K) => {
    const p = lim(N(v.p), 0, 12);
    let h = pie(K, v, 184) + K.l(0, 152, 340, 152, 'gr') + K.r(30, 62, 250, 78, 'fn', 12) + K.r(42, 78, 16, 56, 'fc', 3);
    for (const i of rango(6)) h += K.r(66 + i * 34, 72, 28, 26, 'fc', 4);
    for (const j of rango(p)) h += K.c(73 + (j % 6) * 34 + (j >= 6 ? 13 : 0), 86, 5, 'fa');
    h += K.c(84, 142, 12, 'fk') + K.c(240, 142, 12, 'fk') + K.t(170, 124, `pasajeros: ${p}`, 'b ta');
    h += persona(K, 310, 152, 'fg', 0.9);
    return h + K.f(v.x, K.l(120, 66, 220, 136, 'lf') + K.l(220, 66, 120, 136, 'lf'));
  };

  // La familia de los números: membranas una dentro de otra. v { n: capas (1 ℕ … 4 ℝ e 𝕀), hi: 'N' | 'Z' | 'Q' | 'I' | '', t, r }
  const familia = (v, K) => {
    const n = N(v.n);
    const capa = (k, x, y, w, hh, lab, desde) => (n >= desde ? K.r(x, y, w, hh, v.hi === k ? 'fo' : 'fn', 12) + K.t(x + 8, y + 16, lab, 'ta', 'start') : '');
    let h = pie(K, v, 204);
    h += capa('R', 8, 30, 288, 158, 'ℝ', 4) + capa('Q', 20, 50, 180, 128, 'ℚ', 3) + capa('Z', 32, 68, 120, 100, 'ℤ', 2) + capa('N', 44, 86, 64, 70, 'ℕ', 1) + capa('I', 210, 50, 76, 128, '𝕀', 4);
    if (n >= 1) h += K.t(76, 132, '1  2  3', 's');
    if (n >= 2) h += K.t(131, 104, '−4', 's') + K.t(131, 144, '0', 's');
    if (n >= 3) h += K.t(176, 104, '1/2', 's') + K.t(176, 144, '−0.75', 's');
    if (n >= 4) h += K.t(248, 104, '√2', 's') + K.t(248, 144, 'π', 's');
    // Una guía señala la caja de la que se habla.
    const P = { N: [76, 118], Z: [131, 124], Q: [176, 124], I: [248, 124], R: [270, 40] }[v.hi];
    if (P) h += K.l(310, 160, P[0], P[1], 'lg') + K.c(P[0], P[1], 4, 'fG');
    return h + persona(K, 320, 188, 'fg', 0.9);
  };

  // Recta numérica. v { lo, hi, a, pa, b, pb, s: arco de a a b, neg: sombra a la izquierda del 0, t, r }
  const recta = (v, K) => {
    const lo = N(v.lo), hi = Math.max(lo + 1, N(v.hi)), X = x => 24 + (x - lo) * 292 / (hi - lo), cada = hi - lo > 14 ? 2 : 1;
    let h = pie(K, v, 152);
    if (lo < 0) h += K.f(v.neg, K.r(X(lo) - 6, 80, X(Math.min(0, hi)) - X(lo) + 6, 20, 'ff', 4));
    h += K.l(14, 90, 326, 90, 'gr');
    for (let i = lo; i <= hi; i++) h += K.l(X(i), 84, X(i), 96, '') + ((i - lo) % cada ? '' : K.t(X(i), 116, sg(i), 's'));
    const a = lim(v.a, lo, hi), b = lim(v.b, lo, hi);
    if (v.s > 0.01 && Math.abs(X(b) - X(a)) > 2) h += K.f(v.s, K.arc((X(a) + X(b)) / 2, 84, Math.abs(X(b) - X(a)) / 2, 180, 0, 'lg'));
    h += K.f(v.pa, K.c(X(a), 90, 7, 'fG') + K.t(X(a), 70, sg(N(a)), 'b'));
    return h + K.f(v.pb, K.c(X(b), 90, 7, 'fA') + K.t(X(b), 70, sg(N(b)), 'b'));
  };

  // El termómetro del páramo. v { T: grados, t, r }
  const termo = (v, K) => {
    const T = lim(v.T, -10, 15), Y = x => 160 - (x + 10) * 120 / 25;
    let h = pie(K, v, 210) + K.r(60, 30, 20, 140, 'fc', 10) + K.r(64, Y(T), 12, 172 - Y(T), 'ff', 6) + K.c(70, 178, 14, 'ff');
    for (let x = -10; x <= 15; x += 5) h += K.l(80, Y(x), 88, Y(x), '') + K.t(92, Y(x) + 4, `${sg(x)}°`, 's', 'start');
    h += K.l(52, Y(0), 88, Y(0), 'lo');
    h += K.p([[170, 172], [244, 96], [320, 172]], 'fn') + K.p([[230, 110], [244, 96], [258, 110]], 'fc');
    h += persona(K, 200, 172, 'fa', 0.9) + K.t(256, 66, `${sg(N(T))} °C`, 'B ta');
    return h;
  };

  // La máquina de operar: dos números entran y el resultado cae dentro o fuera del conjunto. v { a, b, o: 0 + 1 − 2 · 3 ÷, dentro, set, res, t, r }
  const maquina = (v, K) => {
    const op = ['+', '−', '·', '÷'][lim(N(v.o), 0, 3)], ox = 210 + (1 - v.dentro) * 96;
    let h = pie(K, v, 184) + K.r(150, 44, 120, 104, 'fn', 40) + K.t(164, 66, v.set || '', 'b ta', 'start');
    h += K.r(14, 56, 50, 32, 'fc', 8) + K.t(39, 78, sg(N(v.a)), 'b') + K.r(14, 106, 50, 32, 'fc', 8) + K.t(39, 128, sg(N(v.b)), 'b');
    h += K.l(64, 72, 88, 97, 'lm') + K.l(64, 122, 88, 97, 'lm') + K.c(100, 97, 16, 'fa') + K.t(100, 103, op, 'b') + K.l(116, 97, ox - 28, 97, 'lm');
    h += K.r(ox - 28, 81, 56, 32, 'fc', 8) + K.t(ox, 103, v.res || '', 'b');
    return h + K.f(v.dentro, K.t(210, 136, 'se queda adentro', 's to')) + K.f(1 - v.dentro, K.t(300, 136, 'se sale', 's tf'));
  };

  // Arepas repartidas: n arepas, cada una en d pedazos; k pintados (lo de un amigo). v { n, d, k, m: amigos, t, r }
  const arepas = (v, K) => {
    const n = lim(N(v.n), 1, 4), d = lim(N(v.d), 1, 8), k = N(v.k), m = lim(N(v.m), 0, 6);
    let h = pie(K, v, 196);
    for (const i of rango(n)) {
      const x = 170 + (i - (n - 1) / 2) * 80;
      if (d === 1) h += K.c(x, 88, 32, i < k ? 'fg' : 'fc');
      else for (const j of rango(d)) h += K.sec(x, 88, 32, 90 - j * 360 / d, 90 - (j + 1) * 360 / d, i * d + j < k ? 'fg' : 'fc');
    }
    for (const j of rango(m)) h += persona(K, 170 + (j - (m - 1) / 2) * 44, 170, j === 0 ? 'fg' : 'fa', 0.7);
    return h;
  };

  // La lupa entre dos fracciones. v { q, a, b: de a/q a b/q; z: veces que se parte a la mitad; m: punto del medio; ml, t, r }
  const lupa = (v, K) => {
    const q = Math.max(1, N(v.q)), X = x => 30 + x * 280, A = X(v.a / q), B = X(v.b / q), z = lim(N(v.z), 0, 3), sub = 2 ** z;
    let h = pie(K, v, 194) + K.l(24, 60, 316, 60, 'gr');
    for (let i = 0; i <= q; i++) h += K.l(X(i / q), 54, X(i / q), 66, '');
    h += K.t(X(0), 82, '0', 's') + K.t(X(1), 82, '1', 's') + K.r(A, 56, B - A, 8, 'fo', 3);
    h += K.l(A, 64, 30, 104, 'lm') + K.l(B, 64, 310, 104, 'lm') + K.r(30, 104, 280, 60, 'fn', 8) + K.l(40, 134, 300, 134, 'gr');
    for (let j = 0; j <= sub; j++) h += K.l(40 + j * 260 / sub, 126, 40 + j * 260 / sub, 142, j % sub ? 'lm' : '');
    h += K.t(40, 158, `${N(v.a)}/${q}`, 's') + K.t(300, 158, `${N(v.b)}/${q}`, 's');
    return h + K.f(v.m, K.c(170, 134, 7, 'fG') + K.t(170, 120, v.ml || '', 's ta'));
  };

  // El reloj de los restos al dividir n entre d. v { n, d, k: pasos, t, r }
  const restos = (v, K) => {
    const d = lim(N(v.d), 2, 16), n = N(v.n) % d, k = lim(N(v.k), 0, 12), rs = [n], ds = [];
    for (let i = 0; i < 12; i++) { ds.push(Math.floor(10 * rs[i] / d)); rs.push(10 * rs[i] % d); }
    const P = r => K.at(96, 112, 66, 90 - r * 360 / d);
    let h = pie(K, v, 210) + K.c(96, 112, 66, 'fn');
    for (const r of rango(d)) { const [x, y] = P(r), [lx, ly] = K.at(96, 112, 80, 90 - r * 360 / d); h += K.c(x, y, 3, 'fc') + K.t(lx, ly + 4, r, 's tm'); }
    if (k > 0) h += K.pl(rs.slice(0, k + 1).map(P), 'lg');
    rs.slice(0, k + 1).forEach((r, i) => { const [x, y] = P(r); h += K.c(x, y, i === 0 ? 7 : 5, i > 0 && r === rs[0] ? 'fo' : i === 0 ? 'fA' : 'fG'); });
    h += K.t(252, 64, `${n} ÷ ${d}`, 'b') + K.t(250, 104, '0.', 'B', 'end') + K.t(252, 104, ds.slice(0, k).join(''), 'B', 'start');
    return h + K.t(252, 140, k ? `último resto: ${rs[k]}` : 'resto inicial', 's tm');
  };

  // Los primos del denominador. v { fr, ps: primos (texto), ver, dec, t, r }
  const primos = (v, K) => {
    let h = pie(K, v, 186) + K.r(18, 60, 92, 58, 'fc', 10) + K.t(64, 98, v.fr || '', 'B');
    const ps = String(v.ps || '').split(' ').filter(Boolean);
    ps.forEach((p, i) => { const x = 150 + i * 38; h += K.r(x - 15, 64, 30, 30, p === '2' || p === '5' ? 'fg' : 'ff', 8) + K.t(x, 85, p, 'b'); });
    if (ps.length) h += K.l(110, 89, 128, 79, 'lm');
    return h + K.t(220, 128, v.ver || '', 'b') + dtx(K, 220, 160, v.dec || '', 'B');
  };

  // Renglones de cuentas, alineados en el punto. v { fil: [[rótulo, número]], k: renglones a la vista, tc: tachar colas, t, r }
  const cuentas = (v, K) => {
    const k = N(v.k), fil = v.fil || [];
    let h = pie(K, v, 196);
    fil.slice(0, k).forEach(([lab, num], i) => {
      const y = 60 + i * 36;
      h += K.t(24, y, lab, 'ta', 'start') + dtx(K, 196, y, num, 'b');
      if (i === 2) h += K.l(110, y - 26, 330, y - 26, '');
    });
    return h + K.f(v.tc, [0, 1].filter(i => i < k).map(i => K.l(200, 54 + i * 36, 320, 54 + i * 36, 'lf')).join(''));
  };

  // El piso de baldosas 1 × 1 con la diagonal y el cuadrado inclinado. v { dg, gi, ar, la, t, r }
  const baldosas = (v, K) => {
    let h = pie(K, v, 196);
    for (const i of rango(2)) for (const j of rango(2)) h += K.r(40 + i * 56, 40 + j * 56, 56, 56, 'fc', 2);
    h += K.f(v.gi, K.p([[96, 40], [152, 96], [96, 152], [40, 96]], 'fo'));
    h += K.f(v.dg, K.l(40, 96, 96, 40, 'la'));
    return h + K.t(250, 78, v.ar || '', 'b') + K.t(250, 116, v.la || '', 'b') + persona(K, 312, 172, 'fg', 0.9);
  };

  // Acorralar una raíz entre décimas. v { lo, a, b, n, m: mostrar la raíz, t, r }
  const acota = (v, K) => {
    const lo = N(v.lo), X = x => 30 + (x - lo) * 280;
    let h = pie(K, v, 196) + K.l(22, 90, 318, 90, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), i % 10 ? 85 : 80, X(lo + i / 10), i % 10 ? 95 : 100, '') + (i % 10 ? K.t(X(lo + i / 10), 112, d1(lo + i / 10).slice(-2), 's tm') : K.t(X(lo + i / 10), 116, lo + i / 10, 'b'));
    const a = lim(v.a, lo, lo + 1), b = lim(v.b, lo, lo + 1);
    h += K.c(X(a), 90, 6, 'fA') + K.c(X(b), 90, 6, 'fA') + K.r(X(a), 86, X(b) - X(a), 8, 'fo', 3);
    h += K.t(24, 148, `${d1(a)}² = ${(a * a).toFixed(2)}`, '', 'start') + K.t(316, 148, `${d1(b)}² = ${(b * b).toFixed(2)}`, '', 'end');
    return h + K.f(v.m, K.c(X(Math.sqrt(v.n)), 90, 5, 'fG') + K.t(X(Math.sqrt(v.n)), 70, `√${N(v.n)}`, 'b'));
  };

  // El taller de Mateo: un marco cuadrado con su refuerzo en diagonal y la cinta métrica. v { L, c, mx, m, t, r }
  const taller = (v, K) => {
    const mx = Math.max(10, N(v.mx)), X = x => 172 + lim(x, 0, mx) / mx * 150;
    let h = pie(K, v, 196) + K.r(24, 40, 116, 116, 'fn', 2) + K.l(28, 152, 136, 44, 'la') + K.t(82, 174, `lado ${N(v.L)}`, 's');
    h += K.r(166, 112, 162, 22, 'fc', 4);
    for (let i = 0; i <= 10; i++) h += K.l(X(i * mx / 10), 112, X(i * mx / 10), i % 2 ? 120 : 126, '') + (i % 2 ? '' : K.t(X(i * mx / 10), 148, N(i * mx / 10), 's tm'));
    return h + K.f(v.m, K.c(X(v.c), 108, 6, 'fG') + K.t(X(v.c), 96, d1(v.c), 'b'));
  };

  // La rueda que da una vuelta. v { d, k: fracción de vuelta, m: mostrar la medida, t, r }
  const rueda = (v, K) => {
    const X = u => 24 + u * 40, R = 20 * v.d, k = lim(v.k, 0, 1), cx = X(k * Math.PI * v.d), cy = 140 - R;
    let h = pie(K, v, 180) + K.l(14, 140, 326, 140, 'gr');
    for (let i = 0; i <= 7; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 160, i, 's');
    h += K.l(X(0), 140, cx, 140, 'lg') + K.c(X(0), 140, 4, 'fA') + K.c(cx, cy, R, 'fn');
    const [px, py] = K.at(cx, cy, R, -90 - k * 360);
    h += K.l(cx, cy, px, py, 'lm') + K.c(px, py, 4, 'fG');
    return h + K.f(v.m, K.t(cx, cy - R - 10, v.ml || '', 's ta'));
  };

  // Rectángulo de a por b cortado en c: la distributiva. v { a, b, c, t, r }
  const rect = (v, K) => {
    const a = N(v.a), b = Math.max(1, N(v.b)), c = lim(N(v.c), 0, b), W = 250, x0 = 60, xc = x0 + c / b * W;
    let h = pie(K, v, 184) + K.r(x0, 54, W, 90, 'fc', 3) + K.r(x0, 54, xc - x0, 90, 'fa', 3) + K.r(xc, 54, x0 + W - xc, 90, 'fg', 3);
    h += K.t(x0 - 10, 104, a, 'b', 'end') + K.t((x0 + xc) / 2, 46, c, 's') + K.t((xc + x0 + W) / 2, 46, b - c, 's');
    if (xc - x0 > 74) h += K.t((x0 + xc) / 2, 104, `${a}·${c} = ${a * c}`, 's');
    if (x0 + W - xc > 74) h += K.t((xc + x0 + W) / 2, 104, `${a}·${b - c} = ${a * (b - c)}`, 's');
    return h + (c > 0 && c < b ? K.l(xc, 48, xc, 150, 'lf') : '');
  };

  // Una foto que se amplía: z es el factor de zoom. v { z, zl, t, r }
  const foto = (v, K) => {
    const s = lim(v.z, 0.3, 2.6), w = 60 * s, hh = 40 * s, x = 170 - w / 2, y = 100 - hh / 2;
    let h = pie(K, v, 194) + K.r(x, y, w, hh, 'fn', 4);
    h += K.p([[x + 4, y + hh - 3], [x + w * 0.38, y + hh * 0.35], [x + w * 0.62, y + hh - 3]], 'fg') + K.c(x + w * 0.78, y + hh * 0.3, 5 * s, 'fA');
    return h + K.t(296, 60, v.zl || '', 'B ta');
  };

  // La balanza: baja el plato con el número mayor. v { L, R, la, lr, t, r }
  const balanza = (v, K) => {
    const g = lim((v.L - v.R) * 3, -14, 14) * Math.PI / 180, c = Math.cos(g), s = Math.sin(g);
    const lx = 170 - 110 * c, ly = 80 + 110 * s, rx = 170 + 110 * c, ry = 80 - 110 * s;
    let h = pie(K, v, 194) + K.p([[146, 172], [194, 172], [170, 150]], 'fk') + K.r(166, 80, 8, 72, 'fk', 2) + K.l(lx, ly, rx, ry, 'la');
    const plato = (x, y, lab) => K.l(x, y, x, y + 34, 'lm') + K.r(x - 40, y + 34, 80, 8, 'fc', 4) + K.t(x, y + 28, lab, 'b');
    return h + plato(lx, ly, v.la || '') + plato(rx, ry, v.lr || '') + K.c(170, 80, 5, 'fA');
  };

  // La carretilla de la obra: T bultos en viajes de p. v { T, p, t, r }
  const carretilla = (v, K) => {
    const T = lim(N(v.T), 0, 20), p = lim(N(v.p), 0, 8);
    let h = pie(K, v, 186);
    for (const i of rango(T)) h += K.r(18 + (i % 5) * 24, 146 - Math.floor(i / 5) * 18, 20, 14, 'fA', 3);
    h += K.p([[196, 112], [300, 112], [284, 142], [212, 142]], 'fn') + K.c(248, 152, 12, 'fk') + K.l(300, 112, 330, 96, 'la');
    for (const j of rango(Math.min(p, 7))) h += K.r(206 + j * 13, 98, 11, 12, 'fA', 2);
    const txt = p === 0 ? `con 0 por viaje nunca termina` : T % p ? `${T} ÷ ${p}: no da viajes justos` : `${T} ÷ ${p} = ${T / p} viajes`;
    return h + K.t(250, 72, txt, p === 0 || T % p ? 's tf' : 's to');
  };

  // El tablero de una prueba: renglones que aparecen. v { L: renglones, k, t, r }
  const tablero = (v, K) => {
    const k = N(v.k);
    let h = pie(K, v, 192) + K.r(12, 34, 262, 142, 'fn', 8);
    (v.L || []).slice(0, k).forEach((s, i) => { h += K.t(26, 62 + i * 32, s, i === k - 1 ? 'ta' : '', 'start'); });
    return h + persona(K, 308, 172, 'fg', 0.95);
  };

  // La vía con un tramo en obra. v { lo, hi, a, b, ca, cb, inf: 0, 1 = sin fin a la derecha, 2 = a la izquierda; t, r }
  const via = (v, K) => {
    const lo = N(v.lo), hi = N(v.hi), X = x => 24 + (lim(x, lo, hi) - lo) * 292 / (hi - lo), inf = N(v.inf);
    let h = pie(K, v, 176) + K.r(10, 84, 320, 30, 'fc', 4) + K.l(12, 99, 328, 99, 'lm d');
    const paso = (hi - lo) / 10;
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * paso), 114, X(lo + i * paso), 120, '') + (i % 2 ? '' : K.t(X(lo + i * paso), 136, sg(N(lo + i * paso)), 's'));
    const xa = inf === 2 ? 10 : X(v.a), xb = inf === 1 ? 330 : X(v.b);
    h += K.r(xa, 92, xb - xa, 14, 'fo', 4);
    const punto = (x, cerr) => K.p([[x - 7, 82], [x + 7, 82], [x, 62]], 'fA') + K.c(x, 99, 6, cerr > 0.5 ? 'fG' : 'fc');
    if (inf !== 2) h += punto(X(v.a), v.ca);
    if (inf !== 1) h += punto(X(v.b), v.cb);
    return h;
  };

  // La regla del control de calidad: centro c, tolerancia tol y una medida x. v { c, tol, x, t, r }
  const control = (v, K) => {
    const X = u => 30 + (u - (v.c - 3)) * 280 / 6, ok = Math.abs(v.x - v.c) <= v.tol + 1e-9;
    let h = pie(K, v, 186) + K.r(X(v.c - v.tol), 96, X(v.c + v.tol) - X(v.c - v.tol), 14, 'fo', 4) + K.l(22, 103, 318, 103, 'gr');
    for (let i = 0; i <= 6; i++) h += K.l(X(v.c - 3 + i), 96, X(v.c - 3 + i), 110, '') + K.t(X(v.c - 3 + i), 128, N(v.c - 3 + i), 's');
    h += K.r(30, 54, X(v.x) - 30, 14, 'fA', 4) + K.c(X(v.x), 103, 6, ok ? 'fG' : 'ff');
    return h + K.t(170, 154, `|${d1(v.x)} − ${N(v.c)}| = ${d1(Math.abs(v.x - v.c))}`, ok ? 's to' : 's tf');
  };

  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 196) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const caja = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas, fichas, pista }, idea);

  // ================================================================================== 1 · los naturales y los enteros
  const BUS = { p: 0, x: 0, t: '', r: '' }, MAQ = { a: 5, b: 8, o: 0, dentro: 1, set: 'ℕ', res: '', t: '', r: '' };
  xpLec('alg-11', [
    ['Desde cero: los números de contar',
      mira(bus, 'Don Julio maneja un bus en Medellín. Antes de arrancar, **cuenta** a sus pasajeros.', BUS, [
        ['Sube una señora: uno. Sube un estudiante: dos. Sube un señor con un perro: tres.', { p: 3, t: 'contar', r: '1, 2, 3' }],
        ['Para contar usamos 1, 2, 3, 4… Son los números naturales: ℕ = {1, 2, 3, …}.', { p: 4, r: 'ℕ = {1, 2, 3, …}' }],
        ['Nunca se acaban: después de cada natural viene otro, sumándole 1.', { p: 9, t: 'siempre hay un siguiente', r: '9 → 10 → 11' }],
        ['¿Y el cero? Con el bus vacío no hay a quién contar: aquí el 0 no es natural.', { p: 0, t: 'bus vacío', r: '0 no está en ℕ' }],
        ['El 1 es el primero: no hay ningún natural antes que él.', { p: 1, t: 'el primero', r: 'el menor natural es 1' }],
      ], 'Naturales: los números de contar, 1, 2, 3, … Siempre hay un siguiente y el primero es 1.'),
      caja('Completa: el **siguiente** de 99 y el natural que va **antes** del 1.', [{ tex: '$\\text{siguiente de } 99$', r: '100' }, { tex: '$\\text{antes de } 1 \\text{ en } \\mathbb{N}$', r: 'ninguno' }],
        ['100', 'ninguno', '0', '98'], 'El siguiente es sumar 1. Recuerda con qué número empiezan los naturales.', 'Siempre hay un siguiente; antes del 1 no hay ningún natural.')],
    ['La caja de los naturales',
      mira(maquina, 'Imagina una **máquina** que recibe dos naturales, los opera y suelta el resultado. ¿Cae dentro de ℕ?', MAQ, [
        ['Entran 5 y 8, la máquina suma: sale 13, que también es natural.', { res: '13', t: 'sumar', r: '5 + 8 = 13' }],
        ['Con 4 y 6, multiplicando, sale 24: otra vez un natural.', { a: 4, b: 6, o: 2, res: '24', r: '4 · 6 = 24' }],
        ['Pruebes con los que pruebes, sumar o multiplicar naturales da otro natural.', { a: 17, b: 9, o: 0, res: '26', r: '17 + 9 = 26' }],
        ['Por eso se dice que ℕ es cerrado para la suma y para el producto.', { t: 'ℕ es cerrado para + y ·', r: 'nunca se sale' }],
        ['Cerrado quiere decir eso: el resultado se queda dentro de la caja.', { a: 12, b: 3, o: 2, res: '36', r: '12 · 3 = 36' }],
      ], 'Cerrado: operar dos números del conjunto siempre da otro número del mismo conjunto.'),
      caja('Opera con la máquina: ¿qué sale en cada caso?', [{ tex: '$15 + 27$', r: '42' }, { tex: '$8 \\cdot 7$', r: '56' }],
        ['42', '56', '32', '15'], 'Haz cada cuenta; los dos resultados tienen que ser naturales.', 'Suma y producto de naturales: otro natural.')],
    ['Restar a veces se sale',
      mira(bus, 'Llegan a la última parada. En el bus van **5** pasajeros y don Julio oye que **8** se quieren bajar.', { ...BUS, p: 5 }, [
        ['Van 5 pasajeros. Si se bajan 2, quedan 3: la resta 5 − 2 funciona.', { p: 3, t: 'se bajan 2', r: '5 − 2 = 3' }],
        ['Vuelven a ser 5. ¿Pueden bajarse 8? No hay 8 personas en el bus.', { p: 5, t: '¿se bajan 8?', r: '5 − 8 = ?' }],
        ['La resta 5 − 8 no tiene respuesta entre los naturales.', { x: 1, r: 'no hay natural' }],
        ['Tampoco 5 − 5: el bus queda vacío y el 0 no es natural.', { x: 0, p: 0, t: 'se bajan los 5', r: '5 − 5 = 0, fuera de ℕ' }],
        ['Basta un caso así, un contraejemplo, para decir: ℕ no es cerrado para la resta.', { t: 'un contraejemplo basta', r: 'ℕ no es cerrado para −' }],
      ], 'Restar un número igual o mayor se sale de ℕ: la resta no siempre tiene respuesta allí.'),
      caja('¿Qué da cada resta, si se puede hacer en ℕ?', [{ tex: '$12 - 5$', r: '7' }, { tex: '$5 - 12$', r: 'no está en ℕ' }],
        ['7', 'no está en ℕ', '17', '0'], 'Cuando el que se quita es mayor, no queda ningún natural.', 'Restar al revés se sale de ℕ.')],
    ['Nacen los enteros',
      mira(termo, 'Valentina sube al páramo con un termómetro. A las 6 de la tarde marca **4 °C**, y en la noche baja **7** grados.', { T: 4, t: '', r: '' }, [
        ['Empieza en 4 grados. Si baja 4, llega justo a 0.', { T: 0, t: 'baja 4', r: '4 − 4 = 0' }],
        ['Faltan 3 grados por bajar: el líquido sigue por debajo del cero.', { T: -3, t: 'baja 3 más', r: '4 − 7 = −3' }],
        ['Para medir esto necesitamos el 0 y los números negativos: −1, −2, −3…', { r: '−3 °C: tres bajo cero' }],
        ['Juntos forman los enteros: ℤ = {…, −2, −1, 0, 1, 2, …}.', { T: 2, t: 'los enteros', r: 'ℤ = {…, −1, 0, 1, …}' }],
        ['En ℤ toda resta tiene respuesta: ahora sí es cerrado para la resta.', { T: -6, t: 'restar ya no se sale', r: '2 − 8 = −6' }],
        ['Y los naturales siguen ahí: ℕ queda dentro de ℤ, como una caja dentro de otra.', { T: 5, t: 'ℕ está dentro de ℤ', r: 'ℕ ⊂ ℤ' }],
      ], 'Enteros: los naturales, el 0 y los negativos. En ℤ se suma, se resta y se multiplica sin salir.', 214),
      xpHaz('dibujo', 'A las 6 p.m. hacía **2 °C** y en la madrugada bajó **9** grados. Pon el termómetro en la temperatura de la madrugada.', { dib: termo, v: { T: 2, t: '', r: '' }, alto: 250,
        manijas: [sl('T', -10, 15, 'temperatura')], metas: { T: -7 }, pista: 'Baja primero hasta el cero y mira cuánto falta.' }, '2 − 9 = −7: siete bajo cero.')],
    ['Qué se queda adentro',
      mira(maquina, 'Ahora la máquina trabaja con **enteros**. Sumar, restar y multiplicar se quedan adentro. ¿Y dividir?', { ...MAQ, a: 3, b: 9, o: 1, set: 'ℤ', res: '−6' }, [
        ['Entran 3 y 9 y la máquina resta: sale −6, un entero.', { t: 'restar en ℤ', r: '3 − 9 = −6' }],
        ['Con −4 y 5, multiplicando, sale −20: sigue adentro.', { a: -4, b: 5, o: 2, res: '−20', r: '(−4) · 5 = −20' }],
        ['Con 12 y 4, dividiendo, sale 3: esta vez la división se quedó adentro.', { a: 12, b: 4, o: 3, res: '3', r: '12 ÷ 4 = 3' }],
        ['Pero con 7 y 2 sale 3.5, que no es entero: el resultado se sale.', { a: 7, b: 2, res: '3.5', dentro: 0, r: '7 ÷ 2 = 3.5' }],
        ['Así que ℤ no es cerrado para la división. Para arreglarlo hará falta otra caja.', { t: 'ℤ no es cerrado para ÷', r: 'próxima lección: ℚ' }],
      ], 'En ℤ se suma, se resta y se multiplica sin salir; dividir todavía se sale.'),
      caja('¿Dónde cae cada resultado?', [{ tex: '$-8 + 3$', r: '−5' }, { tex: '$9 \\div 4$', r: 'no está en ℤ' }],
        ['−5', 'no está en ℤ', '5', '−11'], 'Haz cada cuenta y pregúntate si el resultado es entero.', 'Sumar enteros da un entero; dividir puede salirse.')],
    ['Vecinos sin nada en medio',
      mira(recta, 'En la **recta** los enteros quedan como postes a la misma distancia, cada uno con un vecino a cada lado.', { lo: -5, hi: 5, a: 2, pa: 0, b: 3, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['El 2 y el 3 son vecinos: el 3 es el siguiente del 2.', { pa: 1, pb: 1, s: 1, t: 'vecinos', r: '2 y 3' }],
        ['Entre ellos no cabe ningún otro entero: el salto de uno es el más corto.', { r: 'entre 2 y 3: ningún entero' }],
        ['Los negativos también: el siguiente de −1 es 0 y el anterior de −1 es −2.', { a: -2, b: -1, t: 'a la izquierda', r: '−2, −1, 0' }],
        ['¿Cuántos enteros hay entre −2 y 2? Se cuentan sin los extremos: −1, 0 y 1.', { a: -2, b: 2, s: 1, neg: 1, t: 'entre −2 y 2', r: 'tres enteros' }],
        ['Más a la derecha es mayor: −1 es mayor que −4, aunque el 4 parezca grande.', { a: -4, b: -1, neg: 0, t: 'comparar', r: '−4 < −1' }],
      ], 'Cada entero tiene un anterior y un siguiente, y entre dos enteros seguidos no cabe otro.', 168),
      caja('Completa los vecinos de −10.', [{ tex: '$\\text{siguiente de } -10$', r: '−9' }, { tex: '$\\text{anterior de } -10$', r: '−11' }],
        ['−9', '−11', '9', '11'], 'El siguiente queda un paso a la derecha; el anterior, uno a la izquierda.', 'A la derecha, el siguiente; a la izquierda, el anterior.')],
    ['Errores comunes',
      mira(recta, 'Tres tropiezos que se repiten mucho con los naturales y los enteros.', { lo: -8, hi: 2, a: -7, pa: 0, b: -2, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['Creer que −7 es mayor que −2 porque 7 es mayor que 2.', { pa: 1, pb: 1, t: '¿−7 > −2?', r: 'no: −7 < −2' }],
        ['En la recta, −7 queda más a la izquierda: es el menor de los dos.', { s: 1, r: 'más a la izquierda, menor' }],
        ['Contar el 0 como natural: aquí ℕ empieza en 1, así que 4 − 4 se sale de ℕ.', { s: 0, a: 0, b: 0, pb: 0, t: 'el 0', r: '0 no es natural' }],
        ['Pensar que ℤ ya sirve para todo: 1 ÷ 3 sigue sin ser entero.', { pa: 0, t: 'dividir', r: '1 ÷ 3 no está en ℤ' }],
        ['Y al contar enteros entre dos números, no se cuentan los extremos.', { a: -6, b: -3, pa: 1, pb: 1, s: 1, t: 'entre −6 y −3', r: 'solo −5 y −4' }],
      ], 'Más a la izquierda es menor, el 0 no es natural y ℤ todavía no sirve para dividir.', 168),
      caja('Elige bien.', [{ tex: '$\\text{el mayor entre } -7 \\text{ y } -2$', r: '−2' }, { tex: '$\\text{¿El 0 está en } \\mathbb{N}?$', r: 'no' }],
        ['−2', '−7', 'no', 'sí'], 'Piensa en la recta: más a la derecha es mayor.', 'Más a la derecha, mayor; y ℕ empieza en 1.')],
    ['Ahora sí, un problema',
      caja('Camila tiene **20 000** pesos en su cuenta y paga una compra de **35 000** con sobregiro. ¿Cuál es su saldo y está en ℕ?', [{ tex: '$\\text{saldo}$', r: '−15 000' }, { tex: '$\\text{¿está en } \\mathbb{N}?$', r: 'no' }],
        ['−15 000', '15 000', 'no', 'sí', '55 000'], 'Al saldo se le resta la compra. Si se quita más de lo que hay, queda bajo cero.', '20 000 − 35 000 = −15 000: un entero negativo, no un natural.')],
  ], 'ℕ sirve para contar; ℤ arregla la resta, pero dividir todavía se sale.');

  // ================================================================================== 2 · los racionales
  const AR = { n: 3, d: 1, k: 0, m: 4, t: '', r: '' };
  xpLec('alg-11b', [
    ['Desde cero: repartir arepas',
      mira(arepas, 'La tía Rosa hizo **3 arepas** y llegan **4 sobrinos**. Quiere que a cada uno le toque lo mismo.', AR, [
        ['Tres arepas para cuatro: no alcanza una entera para cada uno.', { t: '3 arepas, 4 sobrinos', r: '3 ÷ 4 = ?' }],
        ['En los enteros, 3 ÷ 4 no tiene respuesta. Pero la tía no se rinde: corta.', { r: 'ningún entero sirve' }],
        ['Parte cada arepa en 4 pedazos iguales: son 12 cuartos.', { d: 4, t: 'cada arepa en cuartos', r: '3 · 4 = 12 cuartos' }],
        ['A cada sobrino le tocan 3 de esos cuartos: tres cuartos de arepa.', { k: 3, t: 'lo de un sobrino', r: '3 ÷ 4 = 3/4' }],
        ['Así nace un número nuevo: 3/4, un cociente de enteros.', { r: '3/4 es racional' }],
      ], 'Al repartir en partes iguales, el resultado es un cociente de enteros: una fracción.'),
      xpHaz('dibujo', 'Ahora son **2 arepas** para **3 sobrinos**. Córtalas en pedazos iguales y pinta lo que le toca a **uno**.', { dib: arepas, v: { n: 2, d: 1, k: 0, m: 3, t: '', r: '' }, alto: 290,
        manijas: [sl('d', 1, 8, 'pedazos por arepa'), sl('k', 0, 8, 'pedazos de un sobrino')], metas: { d: 3, k: 2 }, pista: 'Corta cada arepa en tantos pedazos como sobrinos.' }, 'Cada arepa en tercios: 6 tercios, 2 para cada uno. 2 ÷ 3 = 2/3.')],
    ['Cocientes de enteros',
      mira(familia, 'Con esas fracciones la familia crece otra vez. A la caja nueva se le llama **ℚ**, la de los racionales.', { n: 2, hi: '', t: '', r: '' }, [
        ['Ya teníamos ℕ dentro de ℤ.', { t: 'lo que había', r: 'ℕ ⊂ ℤ' }],
        ['Llega ℚ: los números a/b con a y b enteros y b distinto de 0.', { n: 3, hi: 'Q', t: 'los racionales', r: 'a/b con b ≠ 0' }],
        ['Todo entero es racional: −4 = −4/1. Por eso ℤ queda dentro de ℚ.', { hi: 'Z', r: '−4 = −4/1' }],
        ['También los decimales que terminan: −0.75 = −75/100 = −3/4.', { hi: 'Q', r: '−0.75 = −3/4' }],
        ['Lo único prohibido es el 0 abajo: 5/0 no es ningún número.', { hi: '', t: 'abajo nunca 0', r: '5/0 no existe' }],
        ['En ℚ se suma, se resta, se multiplica y se divide (menos entre 0) sin salir.', { t: 'ℚ es cerrado', r: 'ℕ ⊂ ℤ ⊂ ℚ' }],
      ], 'Racional: un cociente de enteros a/b con b distinto de 0. Todo entero es racional.', 214),
      caja('Escribe cada número como un entero sobre otro.', [{ tex: '$-6$', r: '−6/1' }, { tex: '$0.5$', r: '1/2' }],
        ['−6/1', '1/2', '6/−0', '5/1'], 'Un entero se escribe sobre 1. El decimal 0.5 es cinco décimas.', 'Enteros sobre 1; decimales que terminan, sobre 10, 100…')],
    ['Siempre cabe otro',
      mira(lupa, 'Entre dos enteros seguidos no cabe nada. ¿Pasa lo mismo con las fracciones? Miremos con una **lupa**.', { q: 4, a: 3, b: 4, z: 0, m: 0, ml: '', t: '', r: '' }, [
        ['Tomemos 3/4 y 1, que es 4/4. Parecen vecinos.', { t: 'entre 3/4 y 1', r: '¿no hay nada?' }],
        ['Con la lupa, partimos el tramo a la mitad: aparece un punto en medio.', { z: 1, m: 1, ml: '7/8', r: 'la mitad: 7/8' }],
        ['La mitad de dos números es su suma entre 2: (3/4 + 1) ÷ 2 = 7/8.', { r: '(3/4 + 1) ÷ 2 = 7/8' }],
        ['Entre 7/8 y 1 cabe otra mitad, y así sin parar.', { z: 2, ml: 'y otra…', r: 'y otra: 15/16' }],
        ['Entre dos racionales distintos siempre hay otro. Se dice que ℚ es denso.', { z: 3, t: 'ℚ es denso', r: 'infinitos en cualquier tramo' }],
      ], 'Entre dos racionales siempre cabe otro: por ejemplo, la mitad de los dos.', 200),
      caja('Encuentra la **mitad** de cada pareja.', [{ tex: '$\\text{entre } 1 \\text{ y } 2$', r: '3/2' }, { tex: '$\\text{entre } \\tfrac{1}{2} \\text{ y } 1$', r: '3/4' }],
        ['3/2', '3/4', '1/4', '2/3'], 'Suma los dos números y divide entre 2.', 'La mitad: suma entre 2.')],
    ['Termina o se repite',
      mira(primos, 'Al dividir, unos decimales **terminan** y otros **se repiten** sin fin. El secreto está en el número de abajo.', { fr: '3/8', ps: '', ver: '', dec: '', t: '', r: '' }, [
        ['Toma 3/8. Descompón el 8 en primos: 2 · 2 · 2.', { ps: '2 2 2', t: 'abajo solo hay doses', r: '8 = 2 · 2 · 2' }],
        ['Si abajo solo hay doses y cincos, se puede llegar a 10, 100 o 1 000: el decimal termina.', { ver: 'termina', dec: '0.375' }],
        ['Ahora 4/15. El 15 es 3 · 5, y el 3 no es ni 2 ni 5.', { fr: '4/15', ps: '3 5', ver: '', dec: '', t: 'aparece un 3', r: '15 = 3 · 5' }],
        ['Con un primo distinto de 2 y 5, el decimal no termina: repite un bloque para siempre.', { ver: 'se repite', dec: '0.2666…' }],
        ['Ojo: primero se simplifica. 21/28 es 3/4, y el 4 solo tiene doses.', { fr: '21/28', ps: '2 2', ver: 'es 3/4: termina', dec: '0.75', t: 'simplifica primero: 21/28 = 3/4', r: 'el 28 tenía un 7; el 4, no' }],
      ], 'Ya simplificada: si abajo solo hay 2 y 5, el decimal termina; si hay otro primo, se repite.'),
      caja('Sin dividir: ¿termina o se repite?', [{ tex: '$\\tfrac{9}{25}$', r: 'termina' }, { tex: '$\\tfrac{1}{6}$', r: 'se repite' }],
        ['termina', 'se repite', 'termina', 'se repite'], 'Descompón el de abajo: 25 y 6. ¿Aparece algo distinto de 2 y 5?', '25 = 5 · 5 termina; 6 = 2 · 3 se repite.')],
    ['Por qué se repite',
      mira(restos, 'Dividamos **1 entre 13** a mano y miremos solo los **restos**: viven en un reloj de 13 casillas.', { n: 1, d: 13, k: 0, t: '', r: '' }, [
        ['El primer resto es 1. Le ponemos un cero: 10 entre 13 da 0 y sobra 10.', { k: 1, t: 'cada paso: resto · 10', r: '10 ÷ 13 = 0, resto 10' }],
        ['100 entre 13 da 7 y sobra 9. Luego 90 entre 13 da 6 y sobra 12.', { k: 3, r: 'restos: 1, 10, 9, 12' }],
        ['Los restos solo pueden ser 0, 1, 2, … 12: hay pocas casillas en el reloj.', { k: 4, r: 'solo 13 restos posibles' }],
        ['Tarde o temprano un resto se repite, y desde ahí todo vuelve a empezar.', { k: 6, t: 'volvió el 1', r: '1/13: período 076923' }],
        ['Si algún resto da 0, la división termina. Si no, queda un período que se repite.', { r: 'resto 0: termina; si no, período' }],
      ], 'Los restos son menores que el divisor: alguno vuelve y desde ahí las cifras se repiten.', 216),
      caja('Divide **2 entre 3** mirando los restos.', [{ tex: '$\\text{primer resto después de 20} \\div 3$', r: '2' }, { tex: '$\\text{cifra que se repite}$', r: '6' }],
        ['2', '6', '3', '0'], '20 ÷ 3 da 6 y sobra 2: el mismo resto del comienzo.', 'El resto 2 vuelve enseguida: 2/3 = 0.666…')],
    ['De periódico a fracción',
      mira(cuentas, 'Todo decimal periódico es una fracción. Vamos a encontrarla para **x = 0.151515…**', { fil: [['100x =', '15.1515…'], ['x =', '0.1515…'], ['99x =', '15']], k: 0, tc: 0, t: '', r: '' }, [
        ['El período 15 tiene dos cifras: multiplicamos por 100 y el punto corre dos lugares.', { k: 1, t: 'correr el punto dos lugares', r: '100x: el punto corre 2' }],
        ['Debajo escribimos x. Las colas quedaron iguales, cifra por cifra.', { k: 2, r: 'las colas son iguales' }],
        ['Al restar, las colas infinitas se cancelan: 100x − x = 99x.', { tc: 1, k: 3, t: 'restar', r: '99x = 15' }],
        ['Despejamos: x = 15/99, y simplificando entre 3, x = 5/33.', { r: 'x = 15/99 = 5/33' }],
        ['Con un período de una cifra basta 10x: si x = 0.777…, 9x = 7 y x = 7/9.', { r: 'período de 1 cifra: 10x' }],
      ], 'Período de n cifras: multiplica por 1 seguido de n ceros, resta x y las colas se cancelan.', 204),
      caja('Halla la fracción de $0.\\overline{4} = 0.444\\ldots$', [{ tex: '$10x - x$', r: '9x' }, { tex: '$x$', r: '4/9' }],
        ['9x', '4/9', '10x', '4/10'], 'El período tiene una cifra: multiplica por 10 y resta.', '10x − x = 9x = 4, así que x = 4/9.')],
    ['Período que no empieza enseguida',
      mira(cuentas, 'En **x = 0.1666…** el 1 no se repite. Primero hay que dejar detrás del punto **solo** el período.', { fil: [['100x =', '16.666…'], ['10x =', '1.666…'], ['90x =', '15']], k: 0, tc: 0, t: '', r: '' }, [
        ['Con 10x el punto salta el 1: 10x = 1.666…, y detrás solo quedan seises.', { k: 2, t: 'dejar solo el período', r: '10x: solo seises detrás' }],
        ['Con 100x, una vuelta más del período: 100x = 16.666…', { r: '100x: una vuelta más' }],
        ['Las dos colas son seises: al restar se cancelan. 100x − 10x = 90x.', { tc: 1, k: 3, t: 'restar', r: '90x = 15' }],
        ['Entonces x = 15/90, que simplificado es 1/6.', { r: 'x = 15/90 = 1/6' }],
        ['Comprueba siempre dividiendo: 1 ÷ 6 = 0.1666… Sí coincide.', { t: 'comprobar', r: 'sí: 1/6 coincide' }],
      ], 'Período mixto: se restan dos versiones con la misma cola, por ejemplo 100x − 10x.', 204),
      caja('Ahora $0.8\\overline{3} = 0.8333\\ldots$: completa.', [{ tex: '$100x - 10x$', r: '90x' }, { tex: '$83.33\\ldots - 8.33\\ldots$', r: '75' }],
        ['90x', '75', '99x', '83'], 'Resta las dos líneas: las colas de treses se cancelan.', '90x = 75, así que x = 75/90 = 5/6.')],
    ['Errores comunes',
      mira(cuentas, 'Los tropiezos más comunes al pasar de decimal a fracción.', { fil: [['¿periódico =', '15/100?'], ['10x − x =', '9x'], ['¿mixto =', '16/99?']], k: 0, tc: 0, t: '', r: '' }, [
        ['Escribir 0.1515… como 15/100: eso es 0.15, que termina.', { k: 1, t: 'termina ≠ se repite', r: '15/100 = 0.15' }],
        ['Olvidar que 10x − x no es 10x: quedan 9x.', { k: 2, r: '10x − x = 9x' }],
        ['Tratar un período mixto como puro: 16/99 = 0.1616…, no 0.1666…', { k: 3, t: 'mixto no es puro', r: '16/99 repite el 16' }],
        ['Decidir si termina sin simplificar primero la fracción.', { t: 'simplifica antes', r: '21/28 = 3/4' }],
        ['Y poner 0 abajo: ninguna fracción tiene denominador 0.', { t: 'abajo nunca 0', r: 'b ≠ 0' }],
      ], 'Un periódico no es una fracción sobre 100; con período mixto se resta 10x.', 204),
      caja('Corrige los errores.', [{ tex: '$0.\\overline{3} \\text{ como fracción}$', r: '1/3' }, { tex: '$100x - x$', r: '99x' }],
        ['1/3', '99x', '3/10', '100x'], '0.333… sigue sin fin: no puede ser 3/10, que termina.', '0.333… = 3/9 = 1/3; y 100x − x = 99x.')],
    ['Ahora sí, un problema',
      caja('Una receta pide $\\tfrac{5}{12}$ de taza de azúcar y la báscula marca decimales. ¿Termina el decimal y cuánto es, a la centésima?', [{ tex: '$\\tfrac{5}{12}$', r: 'se repite' }, { tex: '$\\text{a la centésima}$', r: '0.42' }],
        ['se repite', '0.42', 'termina', '0.41'], '12 = 2 · 2 · 3. Para la centésima, divide y mira la tercera cifra.', '12 tiene un 3: se repite. 5 ÷ 12 = 0.4166…, a la centésima 0.42.')],
  ], 'ℚ arregla la división: cocientes de enteros, densos en la recta, con decimales que terminan o se repiten.');

  // ================================================================================== 3 · irracionales y reales
  xpLec('alg-11c', [
    ['Desde cero: la diagonal de una baldosa',
      mira(baldosas, 'Ana mira el piso de su cocina: baldosas cuadradas de **1 × 1**. Se pregunta cuánto mide la **diagonal** de una.', { dg: 0, gi: 0, ar: '', la: '', t: '', r: '' }, [
        ['Cuatro baldosas forman un cuadrado de 2 × 2: su área es 4.', { t: 'cuatro baldosas', ar: 'área 4' }],
        ['La diagonal de una baldosa va de una esquina a la otra.', { dg: 1, t: 'la diagonal de una' }],
        ['Uniendo los puntos medios sale un cuadrado inclinado cuyo lado es esa diagonal.', { gi: 1, t: 'el cuadrado inclinado' }],
        ['El inclinado cubre media baldosa de cada una de las cuatro: su área es 2.', { ar: 'área 2', r: '4 mitades = 2' }],
        ['Un cuadrado de área 2 tiene un lado que al cuadrado da 2. Ese número se llama √2.', { la: 'lado √2', r: 'diagonal = √2' }],
      ], 'La diagonal de un cuadrado de lado 1 mide √2: el lado del cuadrado de área 2.'),
      caja('El cuadrado inclinado de la cocina de Ana:', [{ tex: '$\\text{área}$', r: '2' }, { tex: '$\\text{lado}$', r: '√2' }],
        ['2', '√2', '4', '1'], 'Cuenta las mitades de baldosa que cubre. El lado al cuadrado da el área.', 'Área 2 y lado √2.')],
    ['√2 no es una fracción',
      mira(acota, '¿Será √2 una fracción, como las de la lección pasada? Busquemos un número que al cuadrado dé **2**.', { lo: 1, a: 1, b: 2, n: 2, m: 0, t: '', r: '' }, [
        ['1² = 1 se queda corto y 2² = 4 se pasa: √2 está entre 1 y 2.', { t: 'entre 1 y 2', r: '1 < √2 < 2' }],
        ['Probamos décimas: 1.4² = 1.96 no llega y 1.5² = 2.25 se pasa.', { a: 1.4, b: 1.5, r: '1.4 < √2 < 1.5' }],
        ['Con más cifras, 1.41… y 1.414…: nunca llega a dar 2 exacto.', { m: 1, r: '√2 = 1.41…' }],
        ['Se puede demostrar que ninguna fracción al cuadrado da 2: √2 no es racional.', { t: 'no es fracción', r: 'su decimal no termina ni se repite' }],
        ['A los números así se les llama irracionales. Su conjunto se escribe 𝕀.', { t: 'los irracionales', r: '√2 está en 𝕀' }],
      ], 'Irracional: un número que no es fracción; su decimal sigue sin fin y sin período.', 200),
      caja('¿Racional o irracional?', [{ tex: '$\\sqrt{25}$', r: 'racional' }, { tex: '$\\sqrt{5}$', r: 'irracional' }],
        ['racional', 'irracional', 'racional', 'irracional'], 'Si la raíz es exacta, es un entero. Si no, ninguna fracción al cuadrado la da.', '√25 = 5 es racional; √5 no es exacta: irracional.')],
    ['Acorralar una raíz',
      mira(acota, 'Aunque √5 no sea fracción, sí podemos **encerrarlo** entre dos décimas, como un perro entre dos rejas.', { lo: 2, a: 2, b: 3, n: 5, m: 0, t: '', r: '' }, [
        ['2² = 4 y 3² = 9: el 5 queda entre 4 y 9, y √5 entre 2 y 3.', { t: 'entre dos enteros', r: '2 < √5 < 3' }],
        ['Subimos por décimas: 2.1² = 4.41 y 2.2² = 4.84, todavía cortos.', { a: 2.1, b: 2.2, r: '2.2² = 4.84 < 5' }],
        ['2.3² = 5.29 ya se pasa. Así que √5 está entre 2.2 y 2.3.', { a: 2.2, b: 2.3, r: '2.2 < √5 < 2.3' }],
        ['La raíz queda dentro de la reja: √5 ≈ 2.24.', { m: 1, r: '√5 ≈ 2.24' }],
        ['Siempre igual: eleva al cuadrado y mira cuándo te pasas.', { t: 'el truco', r: 'el cuadrado decide' }],
      ], 'Para acotar √n, eleva al cuadrado candidatos: el que se queda corto y el que se pasa.', 200),
      xpHaz('dibujo', 'Encierra $\\sqrt{3}$ entre **dos décimas seguidas**.', { dib: acota, v: { lo: 1, a: 1, b: 2, n: 3, m: 0, t: '', r: '' }, alto: 280,
        manijas: [sl('a', 1, 2, 'la que se queda corta', 0.1), sl('b', 1, 2, 'la que se pasa', 0.1)], metas: { a: 1.7, b: 1.8 }, pista: 'Mira los cuadrados que salen abajo.' }, '1.7² = 2.89 < 3 < 3.24 = 1.8².')],
    ['La regla del carpintero',
      mira(taller, 'Mateo es carpintero. Para reforzar un marco **cuadrado** le pone una tabla en **diagonal**. ¿De qué largo la corta?', { L: 30, c: 0, mx: 50, m: 0, t: '', r: '' }, [
        ['El marco mide 30 cm por lado. La diagonal es más larga que el lado.', { t: 'marco de 30 cm', r: 'diagonal > 30' }],
        ['En un cuadrado de lado 1, la diagonal mide √2. Si el lado se multiplica, la diagonal también.', { r: 'diagonal = lado · √2' }],
        ['Mateo usa √2 ≈ 1.41: 30 · 1.41 = 42.3.', { c: 42.3, m: 1, r: '30 · 1.41 ≈ 42.3 cm' }],
        ['La cinta no puede marcar un número sin fin: se redondea a lo que se puede cortar.', { t: 'en la práctica', r: 'unos 42.4 cm' }],
        ['El número exacto es 30√2, irracional; la cinta da una buena aproximación.', { c: 42.4, r: '30√2 ≈ 42.4 cm' }],
        ['Si corta la tabla con 1.4 en vez de 1.41, le queda corta y el marco baila.', { c: 42, t: 'con 1.4 se queda corta', r: '30 · 1.4 = 42 cm' }],
      ], 'La diagonal de un cuadrado es el lado por √2 ≈ 1.41.', 200),
      caja('Un marco cuadrado de **10 cm** de lado. Usa $\\sqrt{2} \\approx 1.41$.', [{ tex: '$\\text{diagonal exacta}$', r: '10√2' }, { tex: '$\\text{aproximada}$', r: '14.1' }],
        ['10√2', '14.1', '20', '10.2'], 'La diagonal es el lado por √2.', '10 · 1.41 = 14.1 cm.')],
    ['π, la vuelta de la rueda',
      mira(rueda, 'Otro irracional famoso aparece al rodar. Esta rueda mide **1** de diámetro y tiene una marca abajo.', { d: 1, k: 0, m: 0, ml: '', t: '', r: '' }, [
        ['La rueda empieza a rodar sin resbalar.', { k: 0.3, t: 'rueda sin resbalar' }],
        ['Al terminar una vuelta, la marca toca el piso otra vez.', { k: 1, t: 'una vuelta completa' }],
        ['Avanzó un poco más de 3 diámetros: 3.14…', { m: 1, ml: 'π = 3.14…', r: 'una vuelta = π · diámetro' }],
        ['Ese número es π. Su decimal no termina ni se repite: π es irracional.', { t: 'π es irracional', r: 'π = 3.14…' }],
        ['22/7 o 3.14 son aproximaciones útiles, pero ninguna es π exacto.', { t: 'aproximaciones', r: '22/7 ≈ 3.14, no π' }],
        ['Desde hace miles de años se sabía que era «tres y un poco»; hoy se conocen billones de cifras.', { t: 'una historia larga', r: 'π sigue sin repetirse' }],
      ], 'Una vuelta mide π veces el diámetro; π = 3.14159… es irracional.', 186),
      caja('Una rueda de **diámetro 3** da una vuelta.', [{ tex: '$\\text{distancia exacta}$', r: '3π' }, { tex: '$\\text{a la décima}$', r: '9.4' }],
        ['3π', '9.4', '9', '6π'], 'Una vuelta mide π veces el diámetro.', '3π ≈ 3 · 3.14 = 9.42, a la décima 9.4.')],
    ['Los reales: la recta llena',
      mira(familia, 'Con racionales e irracionales la recta queda **sin huecos**. Juntos forman los números reales, **ℝ**.', { n: 3, hi: '', t: '', r: '' }, [
        ['Los racionales son densos, pero dejan huecos: √2 no está entre ellos.', { t: 'ℚ deja huecos', r: '√2 no está en ℚ' }],
        ['Los irracionales llenan esos huecos. Van en su propia caja, 𝕀, al lado de ℚ.', { n: 4, hi: 'I', t: 'llegan los irracionales', r: '√2, π, …' }],
        ['ℝ es todo junto: ℝ = ℚ ∪ 𝕀. Cada punto de la recta es un real.', { hi: 'R', t: 'los reales', r: 'ℝ = ℚ ∪ 𝕀' }],
        ['Un número no puede ser racional e irracional a la vez: las dos cajas no se tocan.', { hi: '', r: 'ℚ ∩ 𝕀 = ∅' }],
        ['Cada número vive en la caja más pequeña que lo contiene: 3 es natural, aunque también sea real.', { hi: 'N', r: '3: su casa es ℕ' }],
      ], 'ℝ = ℚ ∪ 𝕀. Cada número tiene una casa más pequeña: ℕ, ℤ, ℚ o 𝕀.', 214),
      caja('La casa más pequeña de cada número.', [{ tex: '$-\\tfrac{8}{2}$', r: 'ℤ' }, { tex: '$\\sqrt{2} + 1$', r: '𝕀' }],
        ['ℤ', '𝕀', 'ℚ', 'ℕ'], 'Simplifica primero: −8/2 es un entero. Sumar 1 a un irracional no lo vuelve fracción.', '−8/2 = −4 va en ℤ; √2 + 1 sigue siendo irracional.')],
    ['Errores comunes',
      mira(familia, 'Los errores típicos al clasificar números.', { n: 4, hi: '', t: '', r: '' }, [
        ['Ver una raíz y decir «irracional»: √9 = 3 es natural.', { hi: 'N', t: 'raíz exacta', r: '√9 = 3' }],
        ['Ver un decimal largo y decir «irracional»: 0.252525… tiene período, es racional.', { hi: 'Q', t: 'con período', r: '25 repetido = 25/99' }],
        ['Creer que 3.14 es π: es solo una aproximación racional.', { hi: 'Q', t: '3.14 no es π', r: '3.14 = 314/100' }],
        ['Operar dos irracionales y suponer que da irracional: √3 · √3 = 3.', { hi: 'N', t: 'cuidado', r: '√3 · √3 = 3' }],
        ['Y decir «real» cuando se pide la casa más pequeña: todos son reales.', { hi: 'R', r: 'la casa más pequeña' }],
      ], 'Simplifica antes de clasificar: raíces exactas, períodos y productos pueden cambiar la casa.', 214),
      caja('Clasifica bien.', [{ tex: '$\\sqrt{16}$', r: 'ℕ' }, { tex: '$0.\\overline{25}$', r: 'ℚ' }],
        ['ℕ', 'ℚ', '𝕀', 'ℝ'], 'Calcula la raíz. Un decimal con período es una fracción.', '√16 = 4 es natural; 0.2525… = 25/99 es racional.')],
    ['Ahora sí, un problema',
      caja('Un parque cuadrado tiene **50 m** de lado y un sendero en diagonal. Usa $\\sqrt{2} \\approx 1.41$.', [{ tex: '$\\text{largo exacto}$', r: '50√2' }, { tex: '$\\text{aproximado (m)}$', r: '70.5' }],
        ['50√2', '70.5', '100', '25√2', '75'], 'La diagonal es el lado por √2.', '50 · 1.41 = 70.5 m: el sendero exacto mide 50√2, un irracional.')],
  ], 'Con los irracionales la recta queda llena: ℝ = ℚ ∪ 𝕀.');

  // ================================================================================== 4 · axiomas de campo
  xpLec('alg-12b', [
    ['Desde cero: atajos de cálculo mental',
      mira(tablero, 'Lucía atiende la caja de una tienda y suma de cabeza más rápido que la calculadora. ¿Su secreto? **Reordena**.', { L: ['36 + 18 + 64', '= 36 + 64 + 18', '= 100 + 18', '= 118'], k: 0, t: '', r: '' }, [
        ['Le dictan 36 + 18 + 64.', { k: 1, t: 'la cuenta', r: '36 + 18 + 64' }],
        ['Ella mueve el 64 junto al 36, porque juntos hacen 100.', { k: 2, t: 'cambia el orden', r: '36 + 64 = 100' }],
        ['Primero los suma: 100. Después le agrega 18.', { k: 3, r: '100 + 18' }],
        ['Total: 118, y casi sin esfuerzo.', { k: 4, t: 'listo', r: '118' }],
        ['Puede hacerlo porque la suma tiene reglas: cambiar el orden y los grupos no cambia el total.', { t: 'las reglas del campo', r: 'conmutativa y asociativa' }],
        ['Hoy verás cinco reglas así. Con ellas, muchas cuentas largas se vuelven cortas y seguras.', { t: 'cinco reglas', r: 'atajos con permiso' }],
      ], 'Las propiedades de la suma y el producto son los atajos del cálculo mental.', 200),
      caja('Busca la pareja que hace un número redondo.', [{ tex: '$47 + 29 + 53$', r: '47 + 53' }, { tex: '$5 \\cdot 13 \\cdot 2$', r: '5 · 2' }],
        ['47 + 53', '5 · 2', '47 + 29', '13 · 2'], 'Busca dos números que juntos den 10, 100 o 1 000.', '47 + 53 = 100 y 5 · 2 = 10.')],
    ['El orden y los grupos',
      mira(tablero, 'Dos reglas dan esa libertad: la **conmutativa** (el orden) y la **asociativa** (los grupos).', { L: ['8 + 5 = 5 + 8', '4 · 9 = 9 · 4', '(6 + 3) + 7 = 6 + (3 + 7)', '10 − 4 ≠ 4 − 10'], k: 0, t: '', r: '' }, [
        ['Conmutativa: el orden no cambia una suma. 8 + 5 y 5 + 8 dan 13.', { k: 1, t: 'conmutativa', r: 'a + b = b + a' }],
        ['Tampoco un producto: 4 · 9 = 9 · 4 = 36.', { k: 2, r: 'a · b = b · a' }],
        ['Asociativa: los paréntesis pueden moverse. Las dos formas dan 16.', { k: 3, t: 'asociativa', r: '(a + b) + c = a + (b + c)' }],
        ['La resta no es conmutativa: 10 − 4 = 6 pero 4 − 10 = −6.', { k: 4, t: 'cuidado con la resta', r: '10 − 4 ≠ 4 − 10' }],
        ['Con la división pasa igual: 8 ÷ 2 = 4, pero 2 ÷ 8 = 1/4.', { t: 'y con la división', r: '8 ÷ 2 ≠ 2 ÷ 8' }],
        ['Con las dos reglas juntas, una suma larga se ordena como más convenga.', { t: 'juntas', r: '17 + 9 + 3 = 17 + 3 + 9 = 29' }],
        ['Con el producto pasa igual: primero 2 · 5, que da 10, y luego por 9.', { t: 'en el producto', r: '2 · 9 · 5 = 90' }],
      ], 'Suma y producto: el orden y los grupos no importan. Resta y división: sí importan.', 200),
      caja('¿Dan lo mismo?', [{ tex: '$13 \\cdot 6 \\text{ y } 6 \\cdot 13$', r: 'sí' }, { tex: '$(20 - 5) - 3 \\text{ y } 20 - (5 - 3)$', r: 'no' }],
        ['sí', 'no', 'sí', 'no'], 'Calcula los dos lados. Desconfía de la resta.', '78 = 78; pero 12 ≠ 18.')],
    ['Repartir: la distributiva',
      mira(rect, 'Para multiplicar **5 · 38** de cabeza, piensa en un rectángulo de 5 por 38 y córtalo.', { a: 5, b: 38, c: 0, t: '', r: '' }, [
        ['El área del rectángulo es 5 · 38. Calcularla de una vez cuesta.', { t: 'un rectángulo de 5 × 38', r: '5 · 38 = ?' }],
        ['Lo cortamos en 30 y 8: dos pedazos fáciles.', { c: 30, t: 'cortar en 30 y 8', r: '38 = 30 + 8' }],
        ['El de la izquierda es 5 · 30 = 150 y el otro 5 · 8 = 40.', { r: '150 + 40' }],
        ['Juntos: 190. Es la propiedad distributiva: a · (b + c) = a · b + a · c.', { t: 'distributiva', r: '5 · 38 = 190' }],
        ['Funciona con cualquier corte, pero conviene uno que deje cuentas fáciles.', { c: 19, t: 'otro corte', r: '5 · 19 + 5 · 19 = 190' }],
        ['También sirve al revés: 6 · 17 + 6 · 3 = 6 · 20 = 120. Se saca el factor común.', { t: 'al revés: factor común', r: '6·17 + 6·3 = 6·20' }],
      ], 'Distributiva: multiplicar el total es multiplicar cada parte y sumar.', 196),
      xpHaz('dibujo', 'Corta el rectángulo de **4 por 23** para calcular $4 \\cdot 23$ con una decena y lo que sobra.', { dib: rect, v: { a: 4, b: 23, c: 0, t: '', r: '' }, alto: 250,
        manijas: [sl('c', 0, 23, 'dónde cortar')], metas: { c: 20 }, cumple: v => v.c === 20 || v.c === 3, pista: 'Deja una decena exacta de un lado.' }, '4 · 20 + 4 · 3 = 80 + 12 = 92.')],
    ['Casi un número redondo',
      mira(rect, 'Con **7 · 19** conviene otra idea: 19 es casi 20. Se multiplica por 20 y se quita lo que sobra.', { a: 7, b: 20, c: 20, t: '', r: '' }, [
        ['7 · 20 = 140 es facilísimo.', { t: '7 · 20', r: '140' }],
        ['Pero 20 es 19 + 1: tenemos una columna de 7 de más.', { c: 19, t: 'una columna de más', r: '20 = 19 + 1' }],
        ['Se quita esa columna: 140 − 7 = 133.', { r: '7 · 19 = 140 − 7 = 133' }],
        ['Es la distributiva con resta: 7 · (20 − 1) = 7 · 20 − 7 · 1.', { t: 'distributiva con resta', r: 'a(b − c) = ab − ac' }],
        ['Sirve con 29, 49, 99…: cualquier número cerca de uno redondo.', { t: 'sirve con 99', r: '3 · 99 = 300 − 3 = 297' }],
        ['Y hacia arriba: 7 · 21 es 7 · 20 más una columna de 7, o sea 147.', { c: 20, t: 'hacia arriba también', r: '7 · 21 = 140 + 7 = 147' }],
      ], 'Casi redondo: multiplica por el redondo y quita lo que sobra.', 196),
      caja('Calcula como «casi redondo».', [{ tex: '$4 \\cdot 49$', r: '196' }, { tex: '$9 \\cdot 29$', r: '261' }],
        ['196', '261', '200', '270'], 'Piensa en 50 y en 30, y quita una columna.', '4 · 50 − 4 = 196 y 9 · 30 − 9 = 261.')],
    ['Neutros e inversos',
      mira(foto, 'En el celular, una foto se amplía con dos dedos. El **zoom** es una multiplicación.', { z: 1, zl: '× 1', t: '', r: '' }, [
        ['Con zoom × 1 la foto queda igual: el 1 es el neutro del producto.', { t: 'el neutro del producto', r: 'a · 1 = a' }],
        ['La amplías × 2: se ve el doble de grande.', { z: 2, zl: '× 2', t: 'ampliar', r: '1 · 2 = 2' }],
        ['Para volver, se multiplica por 1/2: 2 · 1/2 = 1. Ese 1/2 es el inverso de 2.', { z: 1, zl: '× 1/2', t: 'deshacer', r: '2 · 1/2 = 1' }],
        ['Con la suma pasa igual: sumar 0 no cambia nada, y 7 + (−7) = 0 deshace el 7.', { t: 'en la suma', r: 'a + 0 = a y a + (−a) = 0' }],
        ['El 0 es el único que no tiene inverso del producto: 0 · algo da siempre 0.', { z: 0.3, zl: '× 0', t: 'el 0 no se deshace', r: '0 no tiene inverso ·' }],
        ['Por eso dividir entre 2 es lo mismo que multiplicar por su inverso, un medio.', { z: 1, zl: '× 1/2', t: 'dividir = multiplicar por el inverso', r: 'a ÷ b = a · 1/b' }],
      ], 'Neutros: 0 para sumar y 1 para multiplicar. Inversos: el opuesto −a y el recíproco 1/a.', 200),
      caja('Completa neutros e inversos.', [{ tex: '$\\text{inverso de } 5 \\text{ para el producto}$', r: '1/5' }, { tex: '$\\text{opuesto de } -3$', r: '3' }],
        ['1/5', '3', '−5', '−1/3'], 'El inverso del producto da 1; el opuesto da 0 al sumar.', '5 · 1/5 = 1 y −3 + 3 = 0.')],
    ['Errores comunes',
      mira(tablero, 'Los errores que más se cuelan al usar las propiedades.', { L: ['12 ÷ 3 ÷ 2 ≠ 12 ÷ (3 ÷ 2)', '3 · (4 + 5) ≠ 3 · 4 + 5', '0 no tiene recíproco', 'opuesto ≠ recíproco'], k: 0, t: '', r: '' }, [
        ['Mover paréntesis en una división: 12 ÷ 3 ÷ 2 = 2, pero 12 ÷ (3 ÷ 2) = 8.', { k: 1, t: 'la división no se agrupa', r: '2 ≠ 8' }],
        ['Repartir solo a una parte: 3 · (4 + 5) es 27, no 3 · 4 + 5 = 17.', { k: 2, t: 'reparte a todas', r: '27 ≠ 17' }],
        ['Buscarle recíproco al 0: no existe.', { k: 3, r: '0 · algo = 0' }],
        ['Confundir el opuesto con el recíproco: de 4, el opuesto es −4 y el recíproco 1/4.', { k: 4, t: 'opuesto y recíproco', r: '−4 y 1/4' }],
        ['Antes de usar un atajo, comprueba que la operación lo permite.', { t: 'comprueba', r: 'solo + y · conmutan' }],
        ['Truco: una resta se vuelve suma con el opuesto, y entonces sí se puede reordenar.', { t: 'restar = sumar el opuesto', r: '30 − 7 + 7 = 30 + (−7) + 7' }],
      ], 'La distributiva reparte a todas las partes; resta y división no se reordenan.', 200),
      caja('Corrige.', [{ tex: '$2 \\cdot (6 + 1)$', r: '14' }, { tex: '$\\text{recíproco de } 4$', r: '1/4' }],
        ['14', '1/4', '13', '−4'], 'El 2 multiplica al 6 y también al 1.', '2 · 6 + 2 · 1 = 14; 4 · 1/4 = 1.')],
    ['Ahora sí, un problema',
      caja('Lucía vende **25** cuadernos a **4 000** y **25** lapiceros a **2 000**. Con la distributiva:', [{ tex: '$25 \\cdot (4\\,000 + 2\\,000)$', r: '25 · 6 000' }, { tex: '$\\text{total}$', r: '150 000' }],
        ['25 · 6 000', '150 000', '100 000', '25 · 4 000'], 'Junta lo que cuesta un cuaderno y un lapicero, y multiplica una sola vez.', '25 · 6 000 = 150 000, lo mismo que 100 000 + 50 000.')],
  ], 'Las reglas del campo (orden, grupos, distributiva, neutros e inversos) son atajos seguros.');

  // ================================================================================== 5 · consecuencias de los axiomas
  xpLec('alg-12c', [
    ['Desde cero: dividir es multiplicar al revés',
      mira(carretilla, 'En la obra hay **15 bultos** de arena y la carretilla lleva una carga igual en cada viaje.', { T: 15, p: 0, t: '', r: '' }, [
        ['Con 5 bultos por viaje: 15 ÷ 5 = 3 viajes, porque 3 · 5 = 15.', { p: 5, t: 'carga de 5', r: '15 ÷ 5 = 3' }],
        ['Dividir pregunta: ¿qué número por 5 da 15? La división se comprueba multiplicando.', { r: 'comprobación: 3 · 5 = 15' }],
        ['Con 3 por viaje: 15 ÷ 3 = 5, porque 5 · 3 = 15.', { p: 3, t: 'carga de 3', r: '15 ÷ 3 = 5' }],
        ['Con 4 por viaje no sale justo: 15 ÷ 4 no da un número entero de viajes.', { p: 4, t: 'carga de 4', r: '15 ÷ 4 = 3.75' }],
        ['Y con 0 por viaje la carretilla va y vuelve vacía: nunca termina.', { p: 0, t: 'carga de 0', r: '15 ÷ 0 = ?' }],
        ['Ningún número de viajes multiplicado por 0 da 15: 15 ÷ 0 no existe.', { t: 'no hay respuesta', r: 'nada por 0 da 15' }],
      ], 'a ÷ b es el número que multiplicado por b da a. Por eso entre 0 no se divide.', 196),
      xpHaz('dibujo', 'Ahora hay **18** bultos. Elige la carga para hacer exactamente **3** viajes.', { dib: carretilla, v: { T: 18, p: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('p', 0, 8, 'bultos por viaje')], metas: { p: 6 }, pista: '¿Qué número multiplicado por 3 da 18?' }, '18 ÷ 3 = 6 porque 6 · 3 = 18.')],
    ['Por qué no se divide entre cero',
      mira(tablero, 'Usemos la regla «dividir es multiplicar al revés» para ver **qué falla** con el cero.', { L: ['0 ÷ 6 = 0 porque 0 · 6 = 0', '6 ÷ 0 = ?  · 0 = 6', '0 ÷ 0 = ?  · 0 = 0', 'entre 0: sin resultado'], k: 0, t: '', r: '' }, [
        ['0 ÷ 6 sí existe: es 0, porque 0 · 6 = 0.', { k: 1, t: 'cero arriba: bien', r: '0 ÷ 6 = 0' }],
        ['6 ÷ 0 pediría un número que por 0 dé 6. Todo número por 0 da 0: no hay ninguno.', { k: 2, t: 'cero abajo', r: '6 ÷ 0 no existe' }],
        ['0 ÷ 0 tiene el problema contrario: cualquier número por 0 da 0.', { k: 3, r: '¿1? ¿5? ¿−8? todos sirven' }],
        ['Una división debe tener un solo resultado: por eso 0 ÷ 0 tampoco se define.', { t: 'un solo resultado', r: '0 ÷ 0 no se define' }],
        ['Resumen: el 0 puede ir arriba, nunca abajo.', { k: 4, t: 'la regla', r: 'abajo nunca 0' }],
        ['Una calculadora lo dice a su manera: muestra un error al dividir entre cero.', { t: 'en la calculadora', r: 'Error' }],
      ], 'Cero arriba da 0; cero abajo no tiene resultado (ni 6 ÷ 0 ni 0 ÷ 0).', 200),
      caja('¿Tiene resultado?', [{ tex: '$0 \\div 11$', r: '0' }, { tex: '$11 \\div 0$', r: 'no existe' }],
        ['0', 'no existe', '11', '1'], 'Busca el número que multiplicado por el de abajo da el de arriba.', '0 · 11 = 0; nada por 0 da 11.')],
    ['Por cero da cero',
      mira(tablero, 'Que todo número por 0 dé 0 no es un capricho: **sale** de las reglas del campo. Mira la prueba.', { L: ['a · 0 = a · (0 + 0)', '      = a · 0 + a · 0', 'quito a · 0 a cada lado', 'a · 0 = 0'], k: 0, t: '', r: '' }, [
        ['Como 0 + 0 = 0, podemos cambiar el 0 por 0 + 0.', { k: 1, t: 'neutro de la suma', r: '0 = 0 + 0' }],
        ['Repartimos la a: a · 0 + a · 0. Es la distributiva.', { k: 2, t: 'distributiva', r: 'a(b + c) = ab + ac' }],
        ['Quedó: a · 0 es igual a a · 0 + a · 0. Quitamos a · 0 de los dos lados.', { k: 3, t: 'cancelar', r: 'lo mismo de cada lado' }],
        ['Lo que queda es a · 0 = 0. ¡Demostrado con las reglas!', { k: 4, t: 'demostrado', r: 'a · 0 = 0' }],
        ['Las demás cosas que sabes de signos también salen de las reglas, como veremos.', { t: 'consecuencias', r: 'todo sale de los axiomas' }],
        ['Fíjate: no usamos ningún «porque sí», solo reglas que ya habíamos aceptado.', { t: 'sin trampas', r: 'solo axiomas' }],
      ], 'a · 0 = 0 sale del neutro de la suma, la distributiva y la cancelación.', 200),
      caja('¿Qué regla se usa?', [{ tex: '$0 = 0 + 0$', r: 'neutro de +' }, { tex: '$a(0 + 0) = a \\cdot 0 + a \\cdot 0$', r: 'distributiva' }],
        ['neutro de +', 'distributiva', 'conmutativa', 'neutro de ×'], 'Sumar 0 no cambia nada; repartir un factor es la distributiva.', 'Neutro de la suma y distributiva.')],
    ['Menos por menos',
      mira(recta, 'Multiplicar por **−1** es como un espejo en el cero: manda cada número al otro lado.', { lo: -6, hi: 6, a: 4, pa: 0, b: -4, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['El 4 está a la derecha del cero.', { pa: 1, t: 'el 4', r: '4' }],
        ['(−1) · 4 = −4: el espejo lo manda a la izquierda.', { pb: 1, s: 1, t: 'por −1: al otro lado', r: '(−1) · 4 = −4' }],
        ['Si al −4 lo multiplicamos otra vez por −1, vuelve a su lugar: (−1)(−4) = 4.', { a: -4, b: 4, t: 'otra vez por −1', r: '(−1) · (−4) = 4' }],
        ['La prueba con las reglas: (−1)·[1 + (−1)] = (−1)·0 = 0.', { s: 0, t: 'la prueba', r: '(−1)·[1 + (−1)] = 0' }],
        ['Repartiendo: −1 + (−1)(−1) = 0. Y lo que sumado a −1 da 0 es el 1.', { r: '(−1)(−1) = 1' }],
        ['Por eso menos por menos da más: lo exige la distributiva.', { a: 3, b: -3, s: 1, t: 'regla de signos', r: '(−a)(−b) = ab' }],
        ['Y −a quiere decir (−1) · a, así que la regla vale con cualquier pareja de números.', { a: -3, b: 3, t: '−a es (−1) · a', r: '(−a)(−b) = (−1)(−1)ab = ab' }],
      ], 'Por −1 cada número pasa al otro lado del 0; dos veces, vuelve. Así (−1)(−1) = 1.', 168),
      caja('Con el espejo:', [{ tex: '$(-1) \\cdot 6$', r: '−6' }, { tex: '$(-1)(-1)(-5)$', r: '−5' }],
        ['−6', '−5', '6', '5'], 'Cada factor −1 manda el número al otro lado del cero.', '(−1) · 6 = −6; dos espejos devuelven el −5 a donde estaba.')],
    ['Cancelar con cuidado',
      mira(balanza, 'En una balanza derecha, si quitas **lo mismo** de los dos platos, sigue derecha. Eso es cancelar.', { L: 0, R: 0, la: 'x + 3', lr: '9', t: '', r: '' }, [
        ['La balanza está derecha: x + 3 = 9.', { t: 'una igualdad', r: 'x + 3 = 9' }],
        ['Quitamos 3 de cada plato: x = 6. Sigue derecha.', { la: 'x', lr: '6', t: 'quitar 3 de cada lado', r: 'x = 6' }],
        ['Un sumando se puede cancelar siempre.', { t: 'sumandos: siempre', r: 'a + c = b + c ⇒ a = b' }],
        ['Un factor, solo si no es 0: 0 · 2 = 0 · 7, pero 2 no es 7.', { la: '0 · 2', lr: '0 · 7', t: 'factor 0: no', r: '0 · 2 = 0 · 7 y 2 ≠ 7' }],
        ['Cancelar un factor es dividir entre él, y entre 0 no se divide.', { t: 'cancelar = dividir', r: 'ac = bc, c ≠ 0 ⇒ a = b' }],
        ['Antes de cancelar un factor, pregúntate siempre: ¿puede valer cero?', { la: 'x · c', lr: 'y · c', t: '¿c puede ser 0?', r: 'si no, se cancela' }],
      ], 'Un sumando se cancela siempre; un factor, solo si no es cero.', 200),
      caja('¿Se puede cancelar?', [{ tex: '$x + 8 = 11 + 8$', r: 'sí' }, { tex: '$x \\cdot 0 = 4 \\cdot 0$', r: 'no' }],
        ['sí', 'no', 'sí', 'no'], 'Los sumandos se cancelan siempre; los factores, solo si no son cero.', 'x = 11; pero x · 0 = 4 · 0 vale para cualquier x.')],
    ['Errores comunes',
      mira(tablero, 'Tres trampas con el cero y los signos.', { L: ['5 ÷ 0 = 0   ✗', '0 ÷ 0 = 1   ✗', '(−2)² = −4   ✗', 'x · 0 = 3 · 0 ⇒ x = 3   ✗'], k: 0, t: '', r: '' }, [
        ['Decir que 5 ÷ 0 es 0: entonces 0 · 0 daría 5, y no.', { k: 1, t: 'entre 0', r: '5 ÷ 0 no existe' }],
        ['Decir que 0 ÷ 0 = 1: cualquier número serviría, así que no se define.', { k: 2, r: '0 ÷ 0 no se define' }],
        ['Escribir (−2)² = −4: menos por menos da más, (−2)(−2) = 4.', { k: 3, t: 'signos', r: '(−2)² = 4' }],
        ['Cancelar un cero: x · 0 = 3 · 0 es cierto para cualquier x.', { k: 4, t: 'cancelar un 0', r: 'no dice nada de x' }],
        ['Si dudas, vuelve a la regla: dividir es multiplicar al revés.', { t: 'la brújula', r: 'a ÷ b = c ⇔ c · b = a' }],
        ['Otra trampa: −3² es −9, porque el cuadrado va solo sobre el 3; en cambio (−3)² es 9.', { t: 'paréntesis', r: '−3² = −9 y (−3)² = 9' }],
      ], 'El 0 nunca va abajo, (−a)² es positivo y no se cancela un factor 0.', 200),
      caja('Corrige.', [{ tex: '$(-3)^2$', r: '9' }, { tex: '$0 \\div 0$', r: 'no se define' }],
        ['9', 'no se define', '−9', '1'], 'Menos por menos da más. Con 0 ÷ 0 cualquier número serviría.', '(−3)(−3) = 9; 0 ÷ 0 no tiene un solo resultado.')],
    ['Ahora sí, un problema',
      caja('Una app calcula el precio por persona como $\\text{total} \\div (\\text{personas} - 2)$. Con **6** personas y **48 000** pesos:', [{ tex: '$\\text{precio por persona}$', r: '12 000' }, { tex: '$\\text{personas que dañan la app}$', r: '2' }],
        ['12 000', '2', '8 000', '0', '6'], 'Calcula lo de abajo primero. La app falla cuando lo de abajo da 0.', '48 000 ÷ 4 = 12 000; con 2 personas abajo queda 0 y no hay resultado.')],
  ], 'Restar, dividir y los signos salen de los axiomas: entre 0 no se divide y menos por menos da más.');

  // ================================================================================== 6 · orden y valor absoluto
  const VIA = { lo: 0, hi: 50, a: 10, b: 40, ca: 1, cb: 1, inf: 0, t: '', r: '' };
  xpLec('alg-12d', [
    ['Desde cero: comparar en la recta',
      mira(recta, 'En el colegio de Simón miden la temperatura de varias ciudades. ¿Cuál es **menor**? La recta lo decide.', { lo: -6, hi: 6, a: -5, pa: 0, b: 2, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['−5 queda a la izquierda de 2: se escribe −5 < 2.', { pa: 1, pb: 1, t: 'a la izquierda, menor', r: '−5 < 2' }],
        ['a < b quiere decir que b − a es positivo: 2 − (−5) = 7.', { s: 1, r: '2 − (−5) = 7 > 0' }],
        ['Entre negativos también manda la recta: −1 es mayor que −3.', { a: -3, b: -1, t: 'entre negativos', r: '−3 < −1' }],
        ['≤ quiere decir «menor o igual»: 4 ≤ 4 es cierto, pero 4 < 4 no.', { a: 4, b: 4, s: 0, pb: 0, t: 'menor o igual', r: '4 ≤ 4' }],
        ['Dados dos números distintos, siempre uno es menor que el otro.', { a: -2, b: 5, pb: 1, s: 1, t: 'tricotomía', r: 'a < b, a = b o a > b' }],
        ['Así se ordena cualquier lista de números: de izquierda a derecha en la recta.', { a: -4, b: 3, t: 'ordenar', r: '−4 < −1 < 0 < 3' }],
      ], 'a < b: a queda a la izquierda de b en la recta, es decir, b − a es positivo.', 168),
      caja('Pon el signo.', [{ tex: '$-8 \\;\\square\\; -3$', r: '<' }, { tex: '$0 \\;\\square\\; -1$', r: '>' }],
        ['<', '>', '=', '<'], 'Ubícalos en la recta: el de la izquierda es el menor.', '−8 < −3 y 0 > −1.')],
    ['Las reglas de la balanza',
      mira(balanza, 'Una desigualdad es como una **balanza inclinada**: baja el plato del número mayor.', { L: -2, R: 5, la: '−2', lr: '5', t: '', r: '' }, [
        ['−2 < 5: baja el plato del 5.', { t: '−2 < 5', r: 'baja el mayor' }],
        ['Sumamos 3 a cada lado: 1 < 8. La balanza sigue igual de inclinada.', { L: 1, R: 8, la: '1', lr: '8', t: 'sumar 3', r: '1 < 8' }],
        ['Multiplicamos por 2, un positivo: 2 < 16. Sigue igual.', { L: 2, R: 16, la: '2', lr: '16', t: 'por 2', r: '2 < 16' }],
        ['Ahora por −1: −2 y −16. ¡La balanza se voltea!', { L: -2, R: -16, la: '−2', lr: '−16', t: 'por −1', r: '−2 > −16' }],
        ['Por un negativo el orden se invierte: el que era menor pasa a ser mayor.', { t: 'se voltea', r: 'a < b y c < 0 ⇒ ac > bc' }],
        ['Con dividir pasa igual: entre un positivo se conserva y entre un negativo se voltea.', { t: 'dividir también', r: '÷ (−2) voltea el signo' }],
        ['Restar es sumar el opuesto: por eso restar tampoco voltea nada.', { t: 'restar', r: 'restar no voltea' }],
      ], 'Sumar o multiplicar por un positivo conserva el orden; por un negativo, lo voltea.', 200),
      caja('¿Qué signo queda?', [{ tex: '$3 < 7 \\;\\text{por}\\; -2: \\; -6 \\;\\square\\; -14$', r: '>' }, { tex: '$3 < 7 \\;\\text{sumar}\\; -10: \\; -7 \\;\\square\\; -3$', r: '<' }],
        ['>', '<', '=', '>'], 'Solo multiplicar o dividir por un negativo voltea el signo.', '−6 > −14 (se voltea); −7 < −3 (no se voltea).')],
    ['Despejar con cuidado',
      mira(tablero, 'Despejar una desigualdad es como una ecuación, con **una** diferencia: el signo puede voltearse.', { L: ['−3x + 2 > 14', '−3x > 12', 'x < −4   (se voltea)', 'cumplen: −5, −6, …'], k: 0, t: '', r: '' }, [
        ['Empezamos con −3x + 2 > 14.', { k: 1, t: 'la desigualdad', r: '−3x + 2 > 14' }],
        ['Restamos 2 a cada lado: −3x > 12. Restar no voltea nada.', { k: 2, t: 'restar 2', r: '−3x > 12' }],
        ['Dividimos entre −3: el signo se voltea. x < −4.', { k: 3, t: 'dividir entre −3', r: 'x < −4' }],
        ['Comprobamos con x = −5: −3(−5) + 2 = 17, y 17 > 14. Sí cumple.', { k: 4, t: 'comprobar', r: '17 > 14' }],
        ['Con x = −4 da 14 > 14, falso: el borde no entra.', { t: 'el borde', r: '−4 no cumple' }],
        ['Otra ruta sin dividir entre negativo: pasa el término con x al otro lado.', { t: 'otra ruta', r: '2 − 14 > 3x ⇒ −4 > x' }],
        ['Y con ≤ o ≥ el igual se conserva al voltear: el ≤ pasa a ser ≥.', { t: 'el igual se queda', r: '−x ≤ 2 ⇒ x ≥ −2' }],
      ], 'Al dividir o multiplicar por un negativo, el signo se voltea. Comprueba con un número.', 200),
      caja('Despeja $-2x \\le 10$.', [{ tex: '$x \\;\\square\\; -5$', r: '≥' }, { tex: '$\\text{¿cumple } x = -5?$', r: 'sí' }],
        ['≥', 'sí', '≤', 'no'], 'Al dividir entre −2, voltea el signo. El igual se conserva.', 'x ≥ −5; con −5 queda 10 ≤ 10, cierto.')],
    ['Intervalos: tramos de carretera',
      mira(via, 'En la vía a la costa anuncian una **obra**. Un tramo de la recta se escribe como **intervalo**.', VIA, [
        ['La obra va del km 10 al km 40, incluidos los dos: [10, 40].', { t: 'del 10 al 40, incluidos', r: '[10, 40]' }],
        ['Corchete: el extremo cuenta. Bolita rellena en el dibujo.', { r: '10 ≤ x ≤ 40' }],
        ['Si el km 40 no está incluido, se usa paréntesis: [10, 40).', { cb: 0, t: 'el 40 no cuenta', r: '[10, 40) · 10 ≤ x < 40' }],
        ['Si no tiene fin hacia la derecha: [10, ∞). Al infinito siempre va paréntesis.', { cb: 0, inf: 1, t: 'sin fin', r: '[10, ∞) · x ≥ 10' }],
        ['Hacia la izquierda: (−∞, 25] son todos los x ≤ 25.', { inf: 2, b: 25, cb: 1, t: 'desde siempre hasta 25', r: '(−∞, 25] · x ≤ 25' }],
        ['Un intervalo es otra forma de escribir una desigualdad: [10, 40) es 10 ≤ x < 40.', { inf: 0, a: 10, b: 40, ca: 1, cb: 0, t: 'dos formas de decirlo', r: '[10, 40) ⇔ 10 ≤ x < 40' }],
      ], 'Corchete: el extremo cuenta. Paréntesis: no cuenta, y siempre en el infinito.', 184),
      xpHaz('dibujo', 'Arma el tramo **(15, 35]**: arrastra los extremos.', { dib: via, v: { ...VIA, a: 5, b: 45, ca: 0, cb: 1 }, alto: 280,
        manijas: [sl('a', 0, 50, 'comienzo'), sl('b', 0, 50, 'final')], metas: { a: 15, b: 35 }, pista: 'El primer número es el comienzo y el segundo el final.' }, '(15, 35]: de 15 a 35, sin el 15 y con el 35.')],
    ['Distancia y tolerancia',
      mira(control, 'En una fábrica de **varillas** de 50 cm, se aceptan las que miden a lo sumo **2** cm más o menos.', { c: 50, tol: 2, x: 50, t: '', r: '' }, [
        ['|a − b| es la distancia entre a y b, sin importar cuál es mayor.', { t: 'distancia', r: '|a − b|' }],
        ['Una varilla de 49 está a |49 − 50| = 1 del ideal: se acepta.', { x: 49, t: 'mide 49', r: '|49 − 50| = 1 ≤ 2' }],
        ['Una de 52.5 está a 2.5: se rechaza.', { x: 52.5, t: 'mide 52.5', r: '|52.5 − 50| = 2.5 > 2' }],
        ['Las aceptadas cumplen |x − 50| ≤ 2: de 48 a 52.', { x: 51.5, t: 'el tramo aceptado', r: '|x − 50| ≤ 2 · [48, 52]' }],
        ['Al revés: el tramo de 48 a 52 tiene centro 50 y radio 2.', { x: 48, t: 'centro y radio', r: 'centro 50, radio 2' }],
        ['También sirve con puntos de la recta: la distancia de −2 a 5 es |−2 − 5| = 7.', { t: 'distancia en la recta', r: '|−2 − 5| = 7' }],
      ], '|x − c| ≤ t: los x a lo sumo a t de c, es decir, el tramo [c − t, c + t].', 194),
      caja('Una nevera debe estar a **4 °C** con un error de **1** grado como máximo.', [{ tex: '$\\text{mínima}$', r: '3' }, { tex: '$\\text{máxima}$', r: '5' }],
        ['3', '5', '4', '1', '6'], 'Al centro réstale y súmale el error.', '|x − 4| ≤ 1: de 3 a 5 grados.')],
    ['Errores comunes',
      mira(balanza, 'Los descuidos que más se ven con desigualdades y valor absoluto.', { L: 3, R: 1, la: '3', lr: '1', t: '', r: '' }, [
        ['Olvidar voltear el signo al multiplicar por un negativo.', { t: '3 > 1 por −1', r: '−3 < −1, no −3 > −1' }],
        ['Voltearlo al sumar un negativo: 3 > 1 y 3 − 5 > 1 − 5, sin voltear.', { L: -2, R: -4, la: '−2', lr: '−4', t: 'sumar −5', r: '−2 > −4' }],
        ['Poner corchete en el infinito: [3, ∞] está mal; va (3, ∞) o [3, ∞).', { t: 'el infinito', r: 'siempre paréntesis' }],
        ['Creer que |x − 5| es x − 5: |2 − 5| = 3, no −3.', { t: 'valor absoluto', r: '|2 − 5| = 3' }],
        ['Y olvidar que la distancia se cuenta hacia los dos lados del centro.', { t: 'dos lados', r: 'c − t y c + t' }],
        ['Ni olvidar que |x| ≤ 3 son los números de −3 a 3, no solo los de 0 a 3.', { t: '|x| ≤ 3', r: '[−3, 3]' }],
      ], 'Voltea solo con negativos al multiplicar o dividir; al infinito, paréntesis; la distancia es positiva.', 200),
      caja('Corrige.', [{ tex: '$|3 - 10|$', r: '7' }, { tex: '$x \\ge 2 \\text{ como intervalo}$', r: '[2, ∞)' }],
        ['7', '[2, ∞)', '−7', '[2, ∞]'], 'La distancia nunca es negativa. Al infinito va paréntesis.', '|3 − 10| = 7 y x ≥ 2 es [2, ∞).')],
    ['Ahora sí, un problema',
      caja('Una ruta de bus cobra igual si el viaje dura entre **20** y **40** minutos. Escríbelo como distancia: $|x - c| \\le t$.', [{ tex: '$c$', r: '30' }, { tex: '$t$', r: '10' }],
        ['30', '10', '20', '40', '60'], 'El centro está en la mitad de 20 y 40.', 'Centro 30 y radio 10: |x − 30| ≤ 10.')],
  ], 'El orden sigue reglas de balanza; los intervalos son tramos y |x − c| ≤ t una tolerancia.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-11', {
    'Restar a veces se sale': ['rr-hasta-donde', 'rr-contraejemplos'], 'Nacen los enteros': ['rr-tabla-posiciones', 'rr-borde-recta'],
    'Qué se queda adentro': ['rr-donde-cae', 'rr-cerradura'], 'Vecinos sin nada en medio': ['rr-entre-enteros'], 'Ahora sí, un problema': ['rr-tiro-frontera'],
  });
  reparte('alg-11b', {
    'Desde cero: repartir arepas': ['rr-reparte-panelas'], 'Cocientes de enteros': ['rr-cazar-racionales'], 'Siempre cabe otro': ['rr-lupa-mitad', 'rr-entre-dos'],
    'Termina o se repite': ['rr-acaba-repite'], 'De periódico a fracción': ['rr-generatriz-pura'], 'Período que no empieza enseguida': ['rr-generatriz-mixta'],
    'Ahora sí, un problema': ['rr-tiro-restos'],
  });
  reparte('alg-11c', {
    'Desde cero: la diagonal de una baldosa': ['rr-baldosa-diagonal'], '√2 no es una fracción': ['rr-irracionales'], 'Acorralar una raíz': ['rr-acota-raiz'],
    'La regla del carpintero': ['rr-regla-carpintero'], 'π, la vuelta de la rueda': ['rr-rueda-pi'], 'Los reales: la recta llena': ['rr-clasifica'],
    'Errores comunes': ['rr-casa-numero'], 'Ahora sí, un problema': ['rr-tiro-raiz'],
  });
  reparte('alg-12b', {
    'Desde cero: atajos de cálculo mental': ['rr-pareja-redonda'], 'El orden y los grupos': ['rr-cambia-orden'], 'Repartir: la distributiva': ['rr-rectangulo-parte', 'rr-combo-tienda'],
    'Casi un número redondo': ['rr-casi-cien'], 'Neutros e inversos': ['rr-foto-deshace'], 'Errores comunes': ['rr-nombra-propiedad'], 'Ahora sí, un problema': ['rr-tiro-hueco'],
  });
  reparte('alg-12c', {
    'Desde cero: dividir es multiplicar al revés': ['rr-viajes'], 'Por qué no se divide entre cero': ['rr-tiene-sentido'], 'Por cero da cero': ['rr-prueba-cero'],
    'Menos por menos': ['rr-prueba-menos', 'rr-esquina-doble'], 'Cancelar con cuidado': ['rr-balanza-cancela', 'rr-cancela-mal'], 'Ahora sí, un problema': ['rr-tiro-prohibido'],
  });
  reparte('alg-12d', {
    'Las reglas de la balanza': ['rr-signo-tras', 'rr-balanza-voltea'], 'Despejar con cuidado': ['rr-cumplen'], 'Intervalos: tramos de carretera': ['rr-tramo-carretera', 'rr-intervalo-lee'],
    'Distancia y tolerancia': ['rr-calibrador', 'rr-centro-radio'], 'Ahora sí, un problema': ['rr-tiro-bascula'],
  });
}
;
//#archivo js/explora-ari-razones.js
// Aritmética · «Razones, proporciones y porcentajes» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección,
// desde cero, con los ejercicios intercalados (`practica`). Reemplaza las de js/explora-alg-mundos-3-5.js (carga después).
// Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const mil = n => String(N(n)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 190) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // Jarra con a partes de color (abajo) y b de base (arriba); con m la mezcla se revuelve.
  const jarra = (K, x, y, w, h, a, b, cap, m, tinte = 'fG', base = 'fg') => {
    const u = h / cap, ha = Math.max(0, a) * u, hb = Math.max(0, b) * u, fondo = y + h, top = fondo - ha - hb, fu = a + b > 0 ? a / (a + b) : 0;
    const capas = K.r(x + 2, fondo - ha, w - 4, ha, `${tinte} sn`, 2) + K.r(x + 2, top, w - 4, hb, 'fc sn', 2);
    const mezcla = K.r(x + 2, top, w - 4, ha + hb, `${base} sn`, 2) + K.f(fu * 1.5, K.r(x + 2, top, w - 4, ha + hb, `${tinte} sn`, 2));
    return K.f(1 - m, capas) + K.f(m, mezcla) + K.r(x, y, w, h, 'fn', 7) + K.arc(x + w, y + h * 0.42, h * 0.2, 90, -90, '');
  };
  // Dos jarras. v { a1, b1, a2, b2, m, la, lb, t, r }
  const jarras = (v, K) => pie(K, v, 178) + jarra(K, 56, 36, 76, 104, v.a1, v.b1, 14, v.m) + jarra(K, 196, 36, 76, 104, v.a2, v.b2, 14, v.m) +
    K.t(98, 156, v.la || '', 's') + K.t(238, 156, v.lb || '', 's');
  // Objetos de dos clases en fila; con g se encierran en grupos de g. v { a, b, g, gente, t, r }
  const fila = (v, K) => {
    const a = N(v.a), b = N(v.b), n = a + b, g = N(v.g), X = i => 170 + (i % 10 - 4.5) * 29, Y = i => 72 + Math.floor(i / 10) * 44;
    let h = pie(K, v, 176);
    for (const i of rango(n)) {
      const c = i < a ? 'fo' : 'fG';
      h += N(v.gente) ? K.c(X(i), Y(i) - 9, 6, c) + K.r(X(i) - 7, Y(i) - 2, 14, 15, c, 6) : K.c(X(i), Y(i), 10, c);
    }
    if (g) for (let s = 0; s < n; s += g) h += K.r(X(s) - 14, Y(s) - 20, 29 * Math.min(g, n - s) - 1, 40, 'fn d', 10);
    return h;
  };
  // Dos ofertas de paquetes. v { n1, p1, n2, p2, u (1 = ver precio de uno), t, r }
  const tienda = (v, K) => {
    let h = pie(K, v, 180);
    [[N(v.n1), v.p1, 90], [N(v.n2), v.p2, 250]].forEach(([n, P, cx]) => {
      h += K.r(cx - 70, 36, 140, 86, 'fc', 10) + K.p([[cx + 38, 36], [cx + 62, 36], [cx + 70, 44], [cx + 70, 66]], 'fop');
      for (const i of rango(n)) h += K.r(cx - 60 + (i % 6) * 20, 46 + Math.floor(i / 6) * 30, 14, 24, 'fg', 3);
      h += K.t(cx, 140, `${n} por ${mil(P)}`, 's') + K.f(v.u, K.t(cx, 158, `uno: ${mil(P / Math.max(1, n))}`, 's to'));
    });
    return h + K.l(10, 127, 330, 127, 'lm') + K.c(170, 70, 7, 'fk') + K.p([[160, 122], [180, 122], [176, 82], [164, 82]], 'fa');
  };
  // Mapa con su escala: c centímetros de k km. v { c, k, t, r }
  const mapa = (v, K) => {
    const c = N(v.c);
    let h = pie(K, v, 182) + K.r(14, 34, 312, 96, 'fc', 8) + K.pl([[40, 34], [70, 70], [56, 130]], 'la') + K.c(40, 104, 7, 'fk');
    for (const i of rango(c)) h += K.r(40 + i * 24, 98, 23, 12, i % 2 ? 'fa' : 'fg', 2);
    h += K.c(40 + c * 24, 104, 7, 'fk') + K.r(190, 42, 126, 24, 'fop', 4) + K.t(196, 58, `1 cm : ${N(v.k)} km`, 's ta', 'start');
    for (let i = 0; i <= 10; i++) h += K.l(40 + i * 24, 140, 40 + i * 24, i % 5 ? 145 : 150, 'lm');
    return h + K.l(40, 140, 280, 140, 'lm') + K.t(40, 162, '0', 's tm') + K.t(160, 162, '5 cm', 's tm') + K.t(280, 162, '10 cm', 's tm');
  };
  // Balanza con dos rótulos. v { a (inclinación), L, D, t, r }
  const balz = (v, K) => {
    const g = v.a * Math.PI / 180, c = Math.cos(g) * 100, s = Math.sin(g) * 100, P = [170 - c, 70 + s], Q = [170 + c, 70 - s];
    let h = pie(K, v, 184) + K.p([[170, 70], [154, 150], [186, 150]], 'fc') + K.l(130, 150, 210, 150, 'gr') + K.l(P[0], P[1], Q[0], Q[1], 'gr');
    for (const [W, t] of [[P, v.L], [Q, v.D]]) h += K.l(W[0], W[1], W[0] - 24, W[1] + 32, 'lm') + K.l(W[0], W[1], W[0] + 24, W[1] + 32, 'lm') + K.r(W[0] - 36, W[1] + 32, 72, 8, 'fa', 4) + K.t(W[0], W[1] + 26, t || '', 's');
    return h + K.c(170, 70, 5, 'fk');
  };
  // Tabla de dos filas con números escritos en texto. v { e1, e2, f1, f2, t, r }
  const tabla = (v, K) => {
    const a = (v.f1 || '').split(' '), b = (v.f2 || '').split(' ');
    let h = pie(K, v, 176) + K.l(14, 104, 326, 104, 'lm') + K.l(92, 52, 92, 150, 'lm') + K.t(18, 86, v.e1 || '', 's', 'start') + K.t(18, 134, v.e2 || '', 's', 'start');
    a.forEach((x, i) => { h += K.t(124 + i * 52, 86, x.replace(/_/g, ' '), 'b'); });
    b.forEach((x, i) => { h += K.t(124 + i * 52, 134, x.replace(/_/g, ' '), 'b ta'); });
    return h;
  };
  // Rectángulo de trabajo: o filas (trabajadores) por d columnas (días). v { o, d, t, r }
  const rect = (v, K) => {
    const o = N(v.o), d = N(v.d), c = Math.min(20, 300 / Math.max(1, d)), x0 = 170 - d * c / 2;
    let h = pie(K, v, 182);
    for (const i of rango(o)) h += K.c(x0 - 14, 46 + i * 15, 5, 'fg');
    for (const i of rango(o)) for (const j of rango(d)) h += K.r(x0 + j * c, 40 + i * 15, c - 2, 13, 'fa', 2);
    return h;
  };
  // Dos barras para comparar cantidades. v { a, b, max, la, lb, t, r }
  const barras2 = (v, K) => {
    const u = 210 / Math.max(1, v.max);
    const xa = 108 + v.a * u, xb = 108 + v.b * u, d = xb > xa + 6 ? 1 : xb < xa - 6 ? -1 : 0;
    return pie(K, v, 172) + K.l(108, 42, 108, 140, 'lm') + K.t(100, 70, v.la || '', 's', 'end') + K.r(108, 50, v.a * u, 30, 'fg', 4) + K.t(100, 122, v.lb || '', 's', 'end') + K.r(108, 102, v.b * u, 30, 'fa', 4) +
      K.l(xa, 44, xa, 140, 'ls d') + (d ? K.l(xa, 91, xb, 91, 'lo') + K.p([[xb, 91], [xb - 7 * d, 86], [xb - 7 * d, 96]], 'fop') : '');
  };
  // Cuadrícula de 100: k casillas de un color y q del otro. v { k, q, t, r }
  const cuad = (v, K) => {
    const k = N(v.k), q = N(v.q), s = 12, x = 110, y = 36;
    let h = pie(K, v, 184) + K.r(x, y, 120, 120, 'fc', 2);
    for (const i of rango(Math.min(100, k + q))) h += K.r(x + (i % 10) * s, y + Math.floor(i / 10) * s, s, s, i < k ? 'fa' : 'fg', 1);
    for (let i = 1; i < 10; i++) h += K.l(x + i * s, y, x + i * s, y + 120, 'ls') + K.l(x, y + i * s, x + 120, y + i * s, 'ls');
    return h;
  };
  // Barra del 100 %: se pinta hasta k %, partida en d trozos. v { k, d, t, r, s (rótulo de cada trozo) }
  const barra100 = (v, K) => {
    const d = Math.max(1, N(v.d));
    let h = pie(K, v, 164) + K.r(20, 60, 300, 40, 'fc', 4) + K.r(20, 60, v.k * 3, 40, 'fa', 3);
    for (let i = 1; i < d; i++) h += K.l(20 + i * 300 / d, 54, 20 + i * 300 / d, 106, 'lm');
    if (v.s) for (const i of rango(d)) h += K.t(20 + (i + 0.5) * 300 / d, 126, v.s, 's');
    return h + K.t(20, 50, '0 %', 's tm', 'start') + K.t(320, 50, '100 %', 's tm', 'end');
  };
  // Etiqueta de precio y barra de antes y de ahora. v { P, n, max, t, r }
  const precio = (v, K) => {
    const u = 280 / Math.max(1, v.max);
    let h = pie(K, v, 176) + K.p([[20, 52], [34, 38], [130, 38], [130, 66], [34, 66]], 'fg') + K.c(32, 52, 3, 'fop') + K.t(82, 58, `${mil(v.P)}`, 's');
    h += K.t(20, 92, 'antes', 's tm', 'start') + K.r(64, 78, v.P * u, 20, 'fc', 3);
    return h + K.t(20, 130, 'ahora', 's tm', 'start') + K.r(64, 116, v.n * u, 20, 'fa', 3) + K.l(64 + v.P * u, 72, 64 + v.P * u, 142, 'ls d');
  };
  // Escalones: hasta cuatro barras seguidas. v { b0, b1, b2, b3, esc, t, r }
  const escalones = (v, K) => {
    let h = pie(K, v, 180) + K.l(14, 150, 326, 150, 'lm');
    [v.b0, v.b1, v.b2, v.b3].forEach((b, i) => { if (b > 0.5) h += K.r(30 + i * 76, 150 - b * v.esc, 56, b * v.esc, i ? 'fa' : 'fg', 4) + K.t(58 + i * 76, 144 - b * v.esc, mil(b), 's'); });
    return h;
  };
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);

  // ============================================================================================= 1 · razones
  xpLec('alg-12', [
    ['Desde cero: comparar dos cantidades',
      mira(fila, 'En la cancha hay **4 balones** y **6 conos**. ¿Cómo se comparan dos cantidades?', { a: 4, b: 6, g: 0, gente: 0, t: '', r: '' }, [
        ['Verde son balones y dorado son conos. Hay 4 y 6.', { t: '4 balones y 6 conos' }],
        ['Una forma de comparar es restar: hay 2 conos más que balones.', { r: '6 − 4 = 2' }],
        ['La otra es dividir: cuántos de uno hay por cada uno del otro.', { r: '4 : 6' }],
        ['Esa comparación por división se llama razón. Se lee «4 es a 6».', { t: 'una razón' }],
        ['Si los juntamos de a dos, quedan 2 grupos de balones y 3 de conos.', { g: 2, t: 'grupos de 2', r: '4 : 6 = 2 : 3' }],
        ['Dos balones por cada tres conos: así se dice la razón más simple.', { r: '2 : 3' }],
      ], 'Razón: comparar dos cantidades dividiendo. Se simplifica como una fracción.'),
      casillas('Escribe la razón **simplificada**.', [['$\\text{12 lápices y 4 borradores}$', '3 : 1'], ['$\\text{10 sillas y 15 mesas}$', '2 : 3']], ['3 : 1', '2 : 3', '1 : 3', '12 : 4', '3 : 2'],
        'Divide los dos números entre el número más grande que los divida a ambos.', 'La razón se simplifica dividiendo las dos partes por lo mismo.')],
    ['Parte con parte, parte con el todo',
      mira(fila, 'En una fila del banco hay **3 mujeres** y **5 hombres**. Hay dos maneras de compararlos.', { a: 3, b: 5, g: 0, gente: 1, t: '', r: '' }, [
        ['Tres mujeres en verde y cinco hombres en dorado.', { t: '3 mujeres y 5 hombres' }],
        ['Parte con parte: mujeres a hombres. La razón es 3 : 5.', { r: 'mujeres : hombres = 3 : 5' }],
        ['Parte con el todo: mujeres a toda la fila. Primero se cuenta el total.', { t: 'el todo: 3 + 5 = 8' }],
        ['Las mujeres son 3 de cada 8 personas de la fila.', { r: 'mujeres : total = 3 : 8' }],
        ['Y los hombres, 5 de cada 8. Esa razón es como una fracción: 5/8.', { r: 'hombres : total = 5 : 8' }],
        ['Ojo con el orden: 3 : 5 no es lo mismo que 5 : 3.', { t: 'el orden importa' }],
      ], 'Parte con parte compara dos grupos; parte con el todo compara un grupo con la suma de todos.'),
      casillas('En un parqueadero hay **4 motos** y **8 carros**. Escribe cada razón simplificada.', [['$\\text{motos : carros}$', '1 : 2'], ['$\\text{motos : total}$', '1 : 3']], ['1 : 2', '1 : 3', '2 : 1', '4 : 12', '1 : 4'],
        'El total son todos los vehículos. Después simplifica.', 'Para la razón con el todo, primero se suman las partes.')],
    ['La misma razón, más grande',
      mira(jarras, 'Un fresco de maracuyá: **1 vaso de pulpa por cada 3 de agua**. ¿Qué pasa si se prepara más?', { a1: 1, b1: 3, a2: 0, b2: 0, m: 0, la: '', lb: '', t: '', r: '' }, [
        ['La jarra de la izquierda tiene la receta: 1 de pulpa y 3 de agua.', { la: '1 : 3', t: 'la receta' }],
        ['Al revolver, toma un color. Ese color depende de la razón.', { m: 1 }],
        ['Si se duplica todo, 2 de pulpa y 6 de agua, el color es el mismo.', { a2: 2, b2: 6, lb: '2 : 6', m: 0 }],
        ['Revuelta, la jarra grande sabe igual: la razón no cambió.', { m: 1, r: '1 : 3 = 2 : 6' }],
        ['Pero si se suma 1 a cada parte, 2 y 4, el fresco queda más fuerte.', { a2: 2, b2: 4, lb: '2 : 4', r: '2 : 4 ≠ 1 : 3' }],
        ['La razón se conserva multiplicando las dos partes por el mismo número.', { a2: 3, b2: 9, lb: '3 : 9', r: '× 3 y × 3' }],
      ], 'Multiplicar o dividir las dos partes por lo mismo conserva la razón; sumar no.'),
      xpHaz('dibujo', 'La receta es **1 : 3**. Ya hay **3 vasos de pulpa**. Pon el agua que conserva el sabor.', { dib: jarras, v: { a1: 1, b1: 3, a2: 3, b2: 0, m: 0, la: '1 : 3', lb: '', t: '', r: '' }, alto: 240,
        manijas: [sl('b2', 0, 11, 'vasos de agua')], metas: { b2: 9 }, pista: 'La pulpa se multiplicó por 3: el agua también.' }, '3 de pulpa piden 9 de agua.')],
    ['Razón unitaria: el precio de uno',
      mira(tienda, 'En la tienda: **4 bolsas de leche por 13 200** o **6 por 19 200**. ¿Cuál conviene?', { n1: 4, p1: 13200, n2: 6, p2: 19200, u: 0, t: '', r: '' }, [
        ['La oferta de 4 cuesta menos plata, pero trae menos bolsas.', { t: 'dos ofertas distintas' }],
        ['Para comparar con justicia, se mira cuánto vale una sola bolsa.', { r: 'precio ÷ cantidad' }],
        ['13 200 entre 4 da 3 300 por bolsa.', { u: 1, r: '13 200 ÷ 4 = 3 300' }],
        ['19 200 entre 6 da 3 200 por bolsa.', { r: '19 200 ÷ 6 = 3 200' }],
        ['La de 6 bolsas sale 100 pesos más barata por bolsa.', { t: 'gana la de 6', r: '3 200 < 3 300' }],
        ['Esa razón precio entre unidades se llama razón unitaria.', { t: 'razón unitaria' }],
      ], 'Razón unitaria: cuánto vale o cuánto rinde una sola unidad. Sirve para comparar ofertas.'),
      casillas('Halla el precio de **uno**.', [['$\\text{5 panes por 3\\,000}$', '600'], ['$\\text{8 huevos por 4\\,400}$', '550']], ['600', '550', '1 500', '440', '650'],
        'Divide el precio entre la cantidad.', 'Precio de uno = precio total ÷ número de unidades.')],
    ['Escalas: mapas y planos',
      mira(mapa, 'Un mapa es un dibujo achicado. La **escala** dice cuánto se achicó.', { c: 0, k: 20, t: '', r: '' }, [
        ['Este mapa tiene escala 1 cm : 20 km.', { t: 'la escala del mapa' }],
        ['Quiere decir que cada centímetro del papel son 20 km de verdad.', { c: 1, r: '1 cm → 20 km' }],
        ['Un camino de 4 cm en el mapa mide 4 veces 20 km.', { c: 4, r: '4 · 20 = 80 km' }],
        ['Al revés: 120 km reales son 120 entre 20, o sea 6 cm.', { c: 6, r: '120 ÷ 20 = 6 cm' }],
        ['Un plano 1 : 100 es igual: 1 cm del papel son 100 cm de verdad.', { t: 'plano 1 : 100', r: '1 cm → 1 m' }],
        ['La escala es una razón entre el dibujo y la realidad.', { t: 'dibujo : realidad' }],
      ], 'Escala: dibujo : realidad. Del mapa a la realidad se multiplica; de la realidad al mapa se divide.'),
      casillas('Escala **1 cm : 20 km**.', [['$\\text{3 cm en el mapa}$', '60 km'], ['$\\text{180 km reales}$', '9 cm']], ['60 km', '9 cm', '23 km', '3 cm', '90 cm'],
        'Del mapa a la realidad multiplica por 20; de la realidad al mapa divide entre 20.', 'Cada centímetro son 20 km.')],
    ['Razón, fracción y decimal',
      mira(fila, 'Un equipo jugó **20 partidos**: ganó **12** y perdió **8**. La misma razón se escribe de varias formas.', { a: 12, b: 8, g: 0, gente: 0, t: '', r: '' }, [
        ['Verde son los partidos ganados y dorado, los perdidos.', { t: '12 ganados y 8 perdidos' }],
        ['Ganados a perdidos: 12 : 8. Juntándolos de a 4 queda 3 : 2.', { g: 4, r: '12 : 8 = 3 : 2' }],
        ['Por cada 3 partidos ganados, perdió 2. Así se dice más corto.', { t: '3 por cada 2' }],
        ['Ganados al total: 12 : 20, que simplificado es 3 : 5.', { r: '12 : 20 = 3 : 5' }],
        ['Como fracción: 3/5 de los partidos fueron victorias.', { g: 0, r: '3/5 de los partidos' }],
        ['Y como división: 3 entre 5 da 0.6. Ganó 0.6 de lo que jugó.', { r: '3 ÷ 5 = 0.6' }],
      ], 'Una razón se escribe a : b, como fracción a/b o como el decimal de dividir a entre b.'),
      casillas('Un club ganó **14** de **20** partidos. Escribe cada razón **simplificada**.', [['$\\text{ganados : perdidos}$', '7 : 3'], ['$\\text{ganados : total}$', '7 : 10']], ['7 : 3', '7 : 10', '3 : 7', '10 : 7', '7 : 6'],
        'Primero halla los perdidos; después divide entre lo mismo.', 'Perdió 6: 14 : 6 = 7 : 3 y 14 : 20 = 7 : 10.')],
    ['Errores comunes',
      mira(fila, 'Cuatro tropiezos típicos con las razones. Míralos una vez.', { a: 2, b: 6, g: 0, gente: 0, t: '', r: '' }, [
        ['Hay 2 verdes y 6 dorados. Error 1: cambiar el orden.', { t: 'verdes : dorados', r: '2 : 6, no 6 : 2' }],
        ['Error 2: olvidar el todo. Verdes con el total es 2 : 8, no 2 : 6.', { r: 'verdes : total = 2 : 8' }],
        ['Error 3: sumar para agrandar. 2 : 6 no es lo mismo que 4 : 8.', { a: 4, b: 8, r: '4 : 8 ≠ 2 : 6' }],
        ['Lo correcto es multiplicar las dos: 2 : 6 es igual a 4 : 12.', { a: 4, b: 12, r: '2 : 6 = 4 : 12' }],
        ['Error 4: comparar ofertas por el precio total y no por el de uno.', { a: 2, b: 6, t: 'compara por unidad' }],
        ['Error 5: mezclar unidades. Una razón de tazas con vasos no sirve: primero se igualan.', { t: 'mismas unidades' }],
      ], 'Respeta el orden, mira si te piden el todo, multiplica para agrandar y compara por unidad.'),
      casillas('¿Cuál razón es **igual** a $3 : 4$?', [['$\\text{con 9 arriba}$', '9 : 12'], ['$\\text{con 8 abajo}$', '6 : 8']], ['9 : 12', '6 : 8', '9 : 10', '5 : 8', '4 : 3'],
        'Multiplica las dos partes por el mismo número.', '3 : 4 = 6 : 8 = 9 : 12.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un abono para matas mezcla **2 tazas de compost por cada 5 de tierra**. Hay **10 tazas de tierra**. Pon el compost.', { dib: jarras, v: { a1: 2, b1: 5, a2: 0, b2: 10, m: 0, la: '2 : 5', lb: '', t: '', r: '' }, alto: 240,
        manijas: [sl('a2', 0, 4, 'tazas de compost')], metas: { a2: 4 }, pista: 'La tierra se multiplicó por 2: el compost también.' }, '10 de tierra son 2 veces 5: van 2 veces 2 de compost, 4 tazas.')],
  ], 'Razón: comparar dividiendo. Se conserva multiplicando las dos partes por lo mismo.');

  // ============================================================================================= 2 · proporciones
  xpLec('alg-12e', [
    ['Desde cero: dos razones que valen lo mismo',
      mira(jarras, 'Dos tazas de chocolate: una con **2 cucharadas por 3 de leche** y otra con **4 por 6**.', { a1: 2, b1: 3, a2: 4, b2: 6, m: 0, la: '2 : 3', lb: '4 : 6', t: '', r: '' }, [
        ['La de la derecha tiene el doble de todo.', { t: 'el doble de cada parte' }],
        ['Al revolver, las dos quedan del mismo color: saben igual.', { m: 1 }],
        ['Cuando dos razones valen lo mismo, se escribe una igualdad.', { r: '2/3 = 4/6' }],
        ['Esa igualdad entre dos razones se llama proporción.', { t: 'una proporción' }],
        ['Se lee: 2 es a 3 como 4 es a 6.', { r: '2 : 3 :: 4 : 6' }],
        ['Si las mezclas tuvieran otro color, no habría proporción.', { a2: 4, b2: 3, lb: '4 : 3', r: '2/3 ≠ 4/3' }],
        ['Una proporción sirve para preparar más sin dañar el sabor: 6 por 9 también vale.', { a2: 6, b2: 9, lb: '6 : 9', m: 1, r: '2/3 = 6/9' }],
      ], 'Proporción: dos razones iguales. Se escribe como dos fracciones iguales.'),
      casillas('¿Forman proporción? Completa para que sí.', [['$\\tfrac{1}{4} = \\tfrac{3}{?}$', '12'], ['$\\tfrac{5}{2} = \\tfrac{?}{6}$', '15']], ['12', '15', '7', '9', '10'],
        'Mira por cuánto se multiplicó la parte que conoces.', 'Lo que se hace arriba se hace abajo.')],
    ['Productos cruzados',
      mira(balz, 'Hay un truco para saber si dos razones forman proporción: **multiplicar en cruz**.', { a: 0, L: '', D: '', t: '', r: '' }, [
        ['Tomemos 3/5 y 9/15. Se multiplica el 3 por el 15.', { L: '3 · 15', t: '3/5 = 9/15' }],
        ['Y el 5 por el 9. Son los que quedan en cruz.', { D: '5 · 9' }],
        ['Los dos dan 45: la balanza queda en equilibrio.', { L: '45', D: '45', r: 'proporción' }],
        ['Si un producto da más, la balanza se inclina: no hay proporción.', { a: 10, L: '3 · 16 = 48', D: '45', t: '3/5 y 9/16', r: 'no es proporción' }],
        ['Para hallar un número escondido: 2/7 = 6/x. En cruz, 2 · x = 7 · 6.', { a: 0, L: '2 · x', D: '7 · 6 = 42', t: '2/7 = 6/x' }],
        ['Si 2 veces x es 42, x es 21. Ese número se llama cuarto proporcional.', { L: '2 · 21 = 42', r: 'x = 21' }],
        ['Comprueba siempre: con 2/7 y 6/21 los dos productos en cruz dan 42.', { L: '2 · 21 = 42', D: '7 · 6 = 42' }],
      ], 'En una proporción, los productos cruzados son iguales. Así se halla el término que falta.'),
      casillas('Halla la x multiplicando en cruz.', [['$\\tfrac{4}{6} = \\tfrac{x}{9}$', '6'], ['$\\tfrac{5}{x} = \\tfrac{10}{14}$', '7']], ['6', '7', '12', '28', '3'],
        'Multiplica los dos números conocidos que quedan en cruz y divide entre el otro.', '4 · 9 = 36 = 6x; 5 · 14 = 70 = 10x.')],
    ['Directamente proporcionales',
      mira(tabla, 'En la panadería, cada pan vale **500 pesos**. Mira cómo crecen juntos panes y precio.', { e1: 'panes', e2: 'pesos', f1: '', f2: '', t: '', r: '' }, [
        ['Un pan, 500 pesos.', { f1: '1', f2: '500' }],
        ['Dos panes, el doble: 1 000.', { f1: '1 2', f2: '500 1_000' }],
        ['Tres panes, el triple: 1 500. Si una crece, la otra crece igual.', { f1: '1 2 3 4', f2: '500 1_000 1_500 2_000' }],
        ['Pesos entre panes da siempre 500. Ese número fijo es la clave.', { r: 'pesos ÷ panes = 500' }],
        ['Cuando el cociente no cambia, son directamente proporcionales.', { t: 'proporcionalidad directa' }],
        ['En una gráfica, sus puntos quedan en una recta que sale del 0.', { t: 'recta por el origen' }],
        ['Si un pan costara 600, la constante sería 600 y toda la fila de abajo cambiaría.', { f2: '600 1_200 1_800 2_400', r: 'pesos ÷ panes = 600' }],
      ], 'Directa: si una se duplica, la otra también; el cociente se queda quieto.'),
      casillas('Una llave echa **6 litros por minuto**.', [['$\\text{3 minutos}$', '18'], ['$\\text{7 minutos}$', '42']], ['18', '42', '9', '13', '36'],
        'Multiplica los minutos por los litros de un minuto.', 'Directa: litros = 6 · minutos.')],
    ['Inversamente proporcionales',
      mira(rect, 'Un lote de **24 cajas** se descarga. Entre más personas, menos viajes hace cada una.', { o: 2, d: 12, t: '', r: '' }, [
        ['Con 2 personas, cada una hace 12 viajes. Cada cuadrito es un viaje.', { t: '2 personas', r: '2 · 12 = 24' }],
        ['Con 4 personas, cada una hace 6. El doble de gente, la mitad de viajes.', { o: 4, d: 6, t: '4 personas', r: '4 · 6 = 24' }],
        ['Con 6 personas, 4 viajes cada una.', { o: 6, d: 4, t: '6 personas', r: '6 · 4 = 24' }],
        ['El rectángulo cambia de forma, pero siempre tiene 24 cuadritos.', { r: 'el producto es 24' }],
        ['Cuando una crece y la otra baja así, son inversamente proporcionales.', { t: 'proporcionalidad inversa' }],
        ['La clave aquí es el producto: no cambia.', { o: 3, d: 8, t: '3 personas', r: '3 · 8 = 24' }],
      ], 'Inversa: si una se duplica, la otra se reduce a la mitad; el producto se queda quieto.'),
      xpHaz('dibujo', 'Hay **24 viajes** de cajas. Con **8 personas**, ¿cuántos viajes hace cada una?', { dib: rect, v: { o: 8, d: 1, t: '8 personas', r: '' }, alto: 250,
        manijas: [sl('d', 1, 12, 'viajes de cada una')], metas: { d: 3 }, pista: 'El rectángulo debe tener 24 cuadritos.' }, '8 · 3 = 24.')],
    ['El cuarto proporcional en la vida',
      mira(barras2, 'Las proporciones resuelven preguntas de todos los días. Ejemplo: una **foto que se agranda**.', { a: 0, b: 0, max: 30, la: '', lb: '', t: '', r: '' }, [
        ['Una foto mide 10 cm de ancho y 15 cm de alto.', { a: 10, b: 15, la: 'ancho', lb: 'alto', t: 'la foto' }],
        ['Se quiere ampliar a 20 cm de ancho sin que se deforme.', { a: 20, t: 'la ampliación' }],
        ['Sin deformar quiere decir que ancho y alto guardan la misma razón.', { r: '10/15 = 20/x' }],
        ['En cruz: 10 · x = 15 · 20 = 300.', { r: '10 · x = 300' }],
        ['Entonces x = 30: la foto queda de 20 por 30 cm.', { b: 30, r: 'x = 30 cm' }],
        ['Si al alto le sumaras 10 como al ancho, saldría estirada.', { b: 25, t: 'sumar deforma', r: '25 cm, mal' }],
        ['Comprueba: 10/15 y 20/30 se simplifican las dos a 2/3.', { b: 30, t: 'la misma razón', r: '10/15 = 20/30 = 2/3' }],
      ], 'Para no deformar, las medidas nuevas guardan la misma razón: se plantea la proporción y se cruza.'),
      casillas('Una foto de **8 × 12** se amplía. Completa.', [['$\\text{ancho 16, alto}$', '24'], ['$\\text{alto 30, ancho}$', '20']], ['24', '20', '20 cm', '18', '26'],
        'Escribe la proporción ancho/alto y multiplica en cruz.', 'Ancho y alto crecen por el mismo factor.')],
    ['La constante de proporcionalidad',
      mira(tabla, 'Una ciclista pedalea parejo: **15 km en cada hora**. Mira qué número nunca cambia.', { e1: 'horas', e2: 'km', f1: '', f2: '', t: '', r: '' }, [
        ['En una hora avanza 15 km.', { f1: '1', f2: '15', t: '15 km cada hora' }],
        ['En 2 horas, 30 km; en 4 horas, 60 km.', { f1: '1 2 4', f2: '15 30 60' }],
        ['Divide cada distancia entre su tiempo: siempre da 15.', { r: 'km ÷ horas = 15' }],
        ['Ese número fijo se llama constante de proporcionalidad.', { t: 'la constante: 15' }],
        ['Con ella sale cualquier valor: en 6 horas, 6 por 15, 90 km.', { f1: '1 2 4 6', f2: '15 30 60 90', r: '6 · 15 = 90' }],
        ['Y al revés: 45 km entre 15 son 3 horas.', { f1: '2 3 4 6', f2: '30 45 60 90', r: '45 ÷ 15 = 3' }],
      ], 'Constante de proporcionalidad: el cociente fijo de una directa. Se multiplica o se divide por ella.'),
      casillas('En una tabla directa, **3 h** son **12 km** y **5 h** son **20 km**.', [['$\\text{la constante}$', '4'], ['$\\text{km en 7 h}$', '28']], ['4', '28', '36', '15', '3'],
        'Divide los km entre las horas y usa ese número.', '12 ÷ 3 = 4 y 7 · 4 = 28.')],
    ['Errores comunes',
      mira(tabla, 'Tres confusiones típicas. Míralas para **no caer**.', { e1: 'A', e2: 'B', f1: '1 2 3', f2: '4 8 12', t: '', r: '' }, [
        ['Error 1: creer que todo lo que crece junto es directo. Mira el cociente.', { t: 'aquí 4, 8, 12', r: 'B ÷ A = 4 siempre' }],
        ['Esta tabla también crece, pero 5, 6, 7 no es directa: el cociente cambia.', { f2: '5 6 7', r: '5, 3, 2.33…' }],
        ['Error 2: en una inversa, usar el cociente. Ahí se mira el producto.', { f1: '2 3 6', f2: '9 6 3', t: 'inversa', r: '2 · 9 = 3 · 6 = 18' }],
        ['Error 3: multiplicar en línea y no en cruz. En 2/5 = 6/x van 2 · x y 5 · 6.', { f1: '', f2: '', t: '2/5 = 6/x', r: '2x = 30, x = 15' }],
        ['Antes de calcular: ¿el cociente queda fijo o el producto queda fijo?', { t: 'mira antes de calcular' }],
        ['Y al final, comprueba: pon el número hallado y mira si las dos razones valen igual.', { t: 'comprueba al final' }],
      ], 'Directa: cociente fijo. Inversa: producto fijo. Y en la proporción, se multiplica en cruz.'),
      casillas('¿Qué queda fijo en cada tabla?', [['$\\text{(2, 10), (3, 15), (4, 20)}$', 'cociente 5'], ['$\\text{(2, 15), (3, 10), (5, 6)}$', 'producto 30']], ['cociente 5', 'producto 30', 'cociente 2', 'producto 20', 'nada'],
        'Prueba dividir y multiplicar los números de cada pareja.', 'La primera es directa; la segunda, inversa.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un plano de una finca guarda la razón **ancho : largo = 3 : 5**. El largo real es de **40 m**. Pon el ancho.', { dib: barras2, v: { a: 0, b: 40, max: 40, la: 'ancho', lb: 'largo', t: '3 : 5', r: '' }, alto: 230,
        manijas: [sl('a', 0, 40, 'metros de ancho')], metas: { a: 24 }, pista: 'Plantea 3/5 = x/40 y multiplica en cruz.' }, '5x = 120 y x = 24 m.')],
  ], 'Proporción: dos razones iguales. Directa, cociente fijo; inversa, producto fijo.');

  // ============================================================================================= 3 · regla de tres
  xpLec('alg-12f', [
    ['Desde cero: pasar por la unidad',
      mira(tienda, 'Doña Rosa vende **arepas**: 3 por 4 500. ¿Cuánto valen 7? Primero se piensa en **una**.', { n1: 3, p1: 4500, n2: 7, p2: 10500, u: 0, t: '', r: '' }, [
        ['A la izquierda, las 3 arepas que conocemos.', { t: '3 arepas: 4 500 pesos' }],
        ['Si 3 cuestan 4 500, una cuesta la tercera parte.', { r: '4 500 ÷ 3 = 1 500' }],
        ['Con el precio de una, se arma cualquier cantidad.', { u: 1, t: 'el precio de una' }],
        ['Siete arepas son siete veces 1 500.', { r: '7 · 1 500 = 10 500' }],
        ['Ir de lo que se sabe a uno, y de uno a lo que se pide, se llama reducir a la unidad.', { t: 'reducir a la unidad' }],
        ['Así se resuelve toda regla de tres: con calma y sin fórmulas.', { r: '3 → 1 → 7' }],
        ['Si cambian los números, el camino es el mismo: dividir primero y multiplicar después.', { t: 'siempre el mismo camino' }],
      ], 'Pasar por la unidad: divide para hallar cuánto vale uno y multiplica para llegar a lo pedido.'),
      casillas('**6 empanadas** cuestan **9 000**.', [['$\\text{una}$', '1 500'], ['$\\text{diez}$', '15 000']], ['1 500', '15 000', '13 000', '900', '54 000'],
        'Divide entre 6 para una; multiplica por 10 para diez.', 'De 6 a 1 y de 1 a 10.')],
    ['Regla de tres directa',
      mira(tabla, 'Una impresora saca **24 hojas en 3 minutos**. ¿Cuántas en **8 minutos**?', { e1: 'minutos', e2: 'hojas', f1: '3', f2: '24', t: '', r: '' }, [
        ['Más minutos, más hojas: es directa.', { t: 'si una crece, la otra crece' }],
        ['Se escriben los datos en una tabla: arriba los minutos, abajo las hojas.', { f1: '3 8', f2: '24 ?' }],
        ['En un minuto saca 24 entre 3: 8 hojas.', { f1: '3 1 8', f2: '24 8 ?', r: '24 ÷ 3 = 8' }],
        ['En 8 minutos, 8 veces 8 hojas.', { f2: '24 8 64', r: '8 · 8 = 64' }],
        ['En una sola cuenta: x = 24 · 8 ÷ 3 = 64.', { r: 'x = 24 · 8 ÷ 3' }],
        ['Comprueba: más minutos dio más hojas. Tiene sentido.', { t: 'comprobar el sentido' }],
        ['Con 12 minutos sería igual: 8 hojas por minuto, 12 veces, son 96 hojas.', { f1: '3 1 12', f2: '24 8 96', r: '8 · 12 = 96' }],
      ], 'Directa: se multiplica en cruz como en una proporción (o se pasa por la unidad).'),
      casillas('Un carro gasta **5 litros** en **60 km**.', [['$\\text{litros para 180 km}$', '15'], ['$\\text{km con 2 litros}$', '24']], ['15', '24', '12', '30', '36'],
        'Halla cuántos km anda con un litro.', 'Un litro: 12 km.')],
    ['Regla de tres inversa',
      mira(rect, 'Para recoger café, **3 recolectores** tardan **8 días**. ¿Y **6 recolectores**?', { o: 3, d: 8, t: '', r: '' }, [
        ['Cada fila es un recolector y cada cuadrito, un día de trabajo.', { t: '3 recolectores, 8 días' }],
        ['Todo el trabajo son 3 por 8: 24 jornadas.', { r: '3 · 8 = 24 jornadas' }],
        ['Con 6 recolectores, las 24 jornadas se reparten entre más.', { o: 6, d: 4, t: '6 recolectores' }],
        ['24 entre 6 da 4 días. Más gente, menos días: es inversa.', { r: '24 ÷ 6 = 4 días' }],
        ['En la inversa no se cruza: se multiplica en línea y se divide.', { r: 'x = 3 · 8 ÷ 6' }],
        ['Comprueba: duplicar la gente redujo a la mitad los días.', { t: 'el doble, la mitad' }],
        ['Con solo 2 recolectores serían 24 entre 2: 12 días de trabajo.', { o: 2, d: 12, t: '2 recolectores', r: '24 ÷ 2 = 12 días' }],
      ], 'Inversa: el producto se conserva. Se multiplica lo que va junto y se divide entre el dato nuevo.'),
      casillas('**4 llaves** llenan una piscina en **6 horas**.', [['$\\text{con 8 llaves}$', '3 h'], ['$\\text{con 3 llaves}$', '8 h']], ['3 h', '8 h', '12 h', '4.5 h', '2 h'],
        'Multiplica llaves por horas: ese trabajo se reparte.', '4 · 6 = 24.')],
    ['Directa o inversa: decidir antes',
      mira(barras2, 'Antes de calcular, **una pregunta**: si una cantidad crece, ¿la otra crece o disminuye?', { a: 0, b: 0, max: 12, la: '', lb: '', t: '', r: '' }, [
        ['Más kilos de arroz cuestan más pesos: las dos suben. Directa.', { a: 4, b: 8, la: 'kilos', lb: 'pesos', t: 'suben juntas' }],
        ['Más velocidad, menos tiempo de viaje: una sube y la otra baja. Inversa.', { a: 10, b: 3, la: 'velocidad', lb: 'tiempo', t: 'una sube, otra baja' }],
        ['Más trabajadores, menos días. Inversa.', { a: 9, b: 2, la: 'personas', lb: 'días', t: 'inversa' }],
        ['Más horas trabajadas, más paga. Directa.', { a: 6, b: 9, la: 'horas', lb: 'paga', t: 'directa' }],
        ['Y algunas no son ninguna: la edad y la estatura no van en proporción.', { a: 8, b: 5, la: 'edad', lb: 'estatura', t: 'ni una ni otra' }],
        ['Más grifos abiertos, menos minutos para llenar la tina. Inversa.', { a: 8, b: 3, la: 'grifos', lb: 'minutos', t: 'inversa' }],
        ['Más litros de pintura alcanzan para más paredes. Directa.', { a: 5, b: 10, la: 'litros', lb: 'paredes', t: 'directa' }],
      ], 'Primero se decide si es directa o inversa. Después se calcula.'),
      casillas('¿Directa o inversa?', [['$\\text{personas y comida por persona}$', 'inversa'], ['$\\text{metros de tela y precio}$', 'directa']], ['inversa', 'directa', 'ninguna'],
        'Imagina que la primera cantidad se duplica: ¿la otra se duplica o se reduce a la mitad?', 'Comida repartida: inversa. Tela comprada: directa.')],
    ['Regla de tres compuesta',
      mira(rect, 'Con **tres magnitudes**: **2 hornos** hornean **60 panes** en **3 horas**. ¿Cuántos con **4 hornos** en **5 horas**?', { o: 2, d: 3, t: '', r: '' }, [
        ['Cada fila es un horno y cada cuadrito, una hora de horno.', { t: '2 hornos, 3 horas', r: '2 · 3 = 6 horas-horno' }],
        ['60 panes en 6 horas-horno: 10 panes por cada una.', { r: '60 ÷ 6 = 10' }],
        ['Con 4 hornos y 5 horas hay 4 por 5: 20 horas-horno.', { o: 4, d: 5, t: '4 hornos, 5 horas', r: '4 · 5 = 20' }],
        ['20 por 10 panes: 200 panes.', { r: '20 · 10 = 200 panes' }],
        ['Otra forma: un factor por magnitud. Hornos 4/2 y horas 5/3, los dos directos.', { r: '60 · 4/2 · 5/3 = 200' }],
        ['Si una magnitud es inversa, su fracción va volteada.', { t: 'inversa: fracción volteada' }],
        ['Comprueba por la unidad: en las dos cuentas salen 10 panes por horno y por hora.', { t: '10 por horno y hora' }],
      ], 'Compuesta: se pasa por la unidad de todas a la vez, o se multiplica un factor por cada magnitud.'),
      casillas('**3 máquinas** hacen **90 piezas** en **2 h**.', [['$\\text{piezas por máquina y hora}$', '15'], ['$\\text{5 máquinas en 4 h}$', '300']], ['15', '300', '30', '180', '450'],
        'Divide 90 entre 3 · 2 y después multiplica por 5 · 4.', '15 piezas por máquina-hora.')],
    ['Plantear sin perderse',
      mira(tabla, 'Con **12 m** de tela salen **4 cortinas**. ¿Cuántas salen con **30 m**? Primero se ordena.', { e1: 'metros', e2: 'cortinas', f1: '', f2: '', t: '', r: '' }, [
        ['Se ordenan los datos: metros arriba, cortinas abajo.', { f1: '12 30', f2: '4 ?', t: 'ordenar los datos' }],
        ['La incógnita es lo que se pregunta: las cortinas que salen de 30 m.', { r: 'x = cortinas con 30 m' }],
        ['Más tela da más cortinas: es directa.', { t: 'directa' }],
        ['Una cortina gasta 12 entre 4: 3 metros.', { f1: '12 3 30', f2: '4 1 ?', r: '12 ÷ 4 = 3 m' }],
        ['Con 30 m salen 30 entre 3: 10 cortinas.', { f2: '4 1 10', r: '30 ÷ 3 = 10' }],
        ['Comprueba con la razón: 12 : 4 y 30 : 10 valen 3 las dos.', { r: '12/4 = 30/10 = 3' }],
        ['Si fueran 18 m, saldrían 18 entre 3: 6 cortinas.', { f1: '12 3 18', f2: '4 1 6', r: '18 ÷ 3 = 6' }],
      ], 'Ordena los datos en una tabla, nombra la incógnita, decide el tipo y comprueba con la razón.'),
      casillas('Con **9 m** de tela salen **3 manteles**.', [['$\\text{metros por mantel}$', '3'], ['$\\text{manteles con 21 m}$', '7']], ['3', '7', '27', '63', '6'],
        'Halla lo que gasta un mantel y reparte los 21 m.', '9 ÷ 3 = 3 m y 21 ÷ 3 = 7.')],
    ['Errores comunes',
      mira(rect, 'Los tropiezos más comunes con la regla de tres.', { o: 2, d: 6, t: '', r: '' }, [
        ['Error 1: calcular sin decidir. 2 albañiles en 6 días; 4 albañiles no tardan 12.', { t: 'no son 12 días', r: '4 albañiles: 3 días' }],
        ['Con el doble de albañiles el rectángulo se hace más alto y más corto.', { o: 4, d: 3, r: '4 · 3 = 2 · 6' }],
        ['Error 2: sumar en vez de multiplicar. 2 albañiles más no quitan 2 días.', { t: 'no se resta igual' }],
        ['Error 3: en la compuesta, olvidar una magnitud.', { t: 'mira todas las magnitudes' }],
        ['Comprueba siempre: ¿el resultado tiene sentido con la vida real?', { o: 2, d: 6, t: 'comprobar el sentido' }],
        ['Y ordena bien los datos: en cada fila va lo que es de la misma clase.', { t: 'cada cosa en su fila' }],
      ], 'Decide directa o inversa, multiplica (no sumes), no olvides magnitudes y comprueba.'),
      casillas('**6 obreros** tardan **4 días**. ¿Cuántos días tardan **3 obreros**?', [['$\\text{días}$', '8']], ['8', '2', '7', '12'],
        'Menos obreros, ¿más o menos días? Multiplica obreros por días.', '6 · 4 = 24 y 24 ÷ 3 = 8.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una cosecha la recogen **5 personas en 6 días**. Si vienen **10 personas**, ¿en cuántos días?', { dib: rect, v: { o: 10, d: 1, t: '10 personas', r: '' }, alto: 270,
        manijas: [sl('d', 1, 12, 'días')], metas: { d: 3 }, pista: 'El trabajo son 5 · 6 jornadas: repártelas entre 10.' }, '30 jornadas entre 10 personas: 3 días.')],
  ], 'Regla de tres: decide si es directa o inversa, pasa por la unidad y comprueba.');

  // ============================================================================================= 4 · porcentajes
  xpLec('alg-13', [
    ['Desde cero: de cada cien',
      mira(cuad, 'La palabra **por ciento** quiere decir **de cada cien**. Imagina 100 casillas.', { k: 0, q: 0, t: '', r: '' }, [
        ['Esta cuadrícula tiene 100 casillas: es el todo, el 100 %.', { t: 'el todo: 100 casillas' }],
        ['Pintamos 40: el 40 %, 40 de cada 100.', { k: 40, r: '40 %' }],
        ['La mitad son 50 casillas: el 50 %.', { k: 50, r: '50 % = la mitad' }],
        ['Una sola casilla es el 1 %.', { k: 1, r: '1 %' }],
        ['El signo % es como escribir «sobre 100»: 7 % es 7/100.', { k: 7, r: '7 % = 7/100' }],
        ['Todo pintado es el 100 %: la cantidad completa.', { k: 100, r: '100 % = todo' }],
      ], 'Porcentaje: cuántas partes de cada 100. El 100 % es el todo.'),
      xpHaz('dibujo', 'Pinta el **35 %** de la cuadrícula.', { dib: cuad, v: { k: 0, q: 0, t: '', r: '' }, alto: 250, manijas: [sl('k', 0, 100, 'casillas')], metas: { k: 35 }, pista: 'El porcentaje dice cuántas casillas de 100.' }, '35 de 100.')],
    ['Porcentaje y fracción',
      mira(cuad, 'Un porcentaje es una **fracción sobre 100**, y se puede simplificar.', { k: 0, q: 0, t: '', r: '' }, [
        ['50 de 100 es la mitad.', { k: 50, r: '50 % = 1/2' }],
        ['10 de 100 es la décima parte: una fila de diez.', { k: 10, r: '10 % = 1/10' }],
        ['40 de 100 se simplifica: 40/100 = 2/5.', { k: 40, r: '40 % = 2/5' }],
        ['Al revés: 3/10 son 30 de cada 100.', { k: 30, r: '3/10 = 30 %' }],
        ['Y un grupo que no es de 100: 9 de 20 son 45 de cada 100.', { k: 45, t: 'cada uno de 20 vale 5', r: '9/20 = 45 %' }],
        ['También en decimal: 45 % es 0.45.', { r: '45 % = 0.45' }],
      ], 'Porcentaje, fracción y decimal: tres formas de decir lo mismo. 45 % = 45/100 = 0.45.'),
      casillas('Escribe como porcentaje.', [['$\\tfrac{1}{2}$', '50 %'], ['$\\tfrac{7}{10}$', '70 %'], ['$\\tfrac{3}{20}$', '15 %']], ['50 %', '70 %', '15 %', '7 %', '3 %'],
        'Lleva el número de abajo a 100.', '1/2 = 50/100; 7/10 = 70/100; 3/20 = 15/100.')],
    ['El porcentaje de una cantidad',
      mira(barra100, 'Un bono de **60 mil** y te dan el **30 %**. La barra entera es el 100 %: los 60 mil.', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['Toda la barra son los 60 mil: el 100 %.', { t: 'el 100 %: 60 mil' }],
        ['Partida en diez, cada trozo es el 10 %: 60 entre 10, 6 mil.', { d: 10, s: '6', r: '10 % = 6 mil' }],
        ['El 30 % son tres trozos: 18 mil.', { k: 30, r: '30 % = 18 mil' }],
        ['En una cuenta: 30 % es 0.30, y 0.30 por 60 es 18.', { r: '0.3 · 60 = 18' }],
        ['El 5 % es medio trozo: 3 mil. Así se arma cualquier porcentaje.', { k: 5, r: '5 % = 3 mil' }],
      ], 'Porcentaje de una cantidad: pasa el porcentaje a decimal y multiplica (o usa trozos de 10 %).', 176),
      casillas('Calcula.', [['$20\\,\\%\\text{ de }70$', '14'], ['$15\\,\\%\\text{ de }40$', '6']], ['14', '6', '50', '35', '3'],
        'El 10 % es dividir entre 10; arma el resto con eso.', '20 % = 2 · 7; 15 % = 4 + 2.')],
    ['De cabeza: 10 %, 25 % y 50 %',
      mira(barra100, 'Hay porcentajes que se sacan **de cabeza**. Un precio de **120 mil**.', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['El 50 % es la mitad: 60 mil.', { k: 50, d: 2, t: 'la mitad', r: '50 % = 120 ÷ 2 = 60' }],
        ['El 25 % es la cuarta parte: 30 mil.', { k: 25, d: 4, t: 'la cuarta parte', r: '25 % = 120 ÷ 4 = 30' }],
        ['El 10 % es la décima parte: 12 mil.', { k: 10, d: 10, t: 'la décima parte', r: '10 % = 120 ÷ 10 = 12' }],
        ['El 20 % es el doble del 10 %: 24 mil.', { k: 20, r: '20 % = 2 · 12 = 24' }],
        ['El 75 % es tres cuartas partes: 90 mil.', { k: 75, d: 4, r: '75 % = 3 · 30 = 90' }],
        ['El 1 % es la centésima parte: 1.2 mil. Sirve para los porcentajes raros.', { k: 1, d: 10, r: '1 % = 120 ÷ 100 = 1.2' }],
      ], '50 %: la mitad. 25 %: un cuarto. 10 %: la décima parte. Con ellos se arman muchos más.', 176),
      casillas('De cabeza.', [['$50\\,\\%\\text{ de }64$', '32'], ['$25\\,\\%\\text{ de }80$', '20'], ['$10\\,\\%\\text{ de }250$', '25']], ['32', '20', '25', '128', '2.5'],
        'Mitad, cuarta parte y décima parte.', '64 ÷ 2, 80 ÷ 4, 250 ÷ 10.')],
    ['Qué porcentaje es',
      mira(cuad, 'En un salón de **20 estudiantes**, **6** llegaron en bicicleta. ¿Qué porcentaje es?', { k: 0, q: 0, t: '', r: '' }, [
        ['El salón son 20 estudiantes, pero el porcentaje se cuenta sobre 100.', { t: '6 de 20' }],
        ['Si los 20 llenan las 100 casillas, a cada uno le tocan 5.', { k: 5, r: '100 ÷ 20 = 5' }],
        ['Los 6 de la bicicleta pintan 6 por 5: 30 casillas.', { k: 30, r: '6 · 5 = 30' }],
        ['Son el 30 %. En fracción: 6/20 = 30/100.', { r: '6/20 = 30 %' }],
        ['Con una división: 6 entre 20 da 0.3, que es el 30 %.', { r: '6 ÷ 20 = 0.3' }],
        ['Comprueba al revés: el 30 % de 20 es 6. La cuenta cierra.', { k: 30, r: '0.3 · 20 = 6' }],
      ], 'Qué porcentaje es: parte ÷ total, y el resultado por 100.'),
      casillas('¿Qué porcentaje?', [['$\\text{9 de 25}$', '36 %'], ['$\\text{14 de 50}$', '28 %']], ['36 %', '28 %', '9 %', '14 %', '18 %'],
        'Lleva el total a 100 multiplicando arriba y abajo por lo mismo.', '9/25 = 36/100; 14/50 = 28/100.')],
    ['Hallar el total',
      mira(barra100, 'A veces se sabe la **parte** y no el todo: **16 mil** son el **40 %** de una deuda. ¿De cuánto es?', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['Los 16 mil ocupan el 40 % de la barra.', { k: 40, t: '16 mil = 40 %' }],
        ['Partida en diez, el 40 % son cuatro trozos. Cada trozo vale 4 mil.', { d: 10, r: '16 ÷ 4 = 4 mil' }],
        ['Toda la barra son diez trozos: 40 mil.', { k: 100, s: '4', r: '10 · 4 = 40 mil' }],
        ['En una cuenta: 16 entre 0.4 da 40.', { r: '16 ÷ 0.4 = 40' }],
        ['Comprueba: el 40 % de 40 es 16. Sí.', { k: 40, r: '0.4 · 40 = 16' }],
        ['Otro camino, por el 1 %: 16 entre 40 da 0.4 mil, y cien veces eso son 40 mil.', { r: '16 ÷ 40 · 100 = 40' }],
      ], 'Hallar el total: halla cuánto vale el 10 % (o el 1 %) y llega al 100 %. O divide entre el decimal.', 176),
      casillas('Halla el total.', [['$12 = 30\\,\\%\\text{ de ?}$', '40'], ['$9 = 25\\,\\%\\text{ de ?}$', '36']], ['40', '36', '3.6', '360', '4'],
        'Halla cuánto vale el 10 % o el 25 % y completa el 100 %.', '30 % = 12 → 10 % = 4; 25 % = 9 → 100 % = 36.')],
    ['Más del 100 %',
      mira(barras2, 'Un porcentaje puede pasar de 100. Una **mata** medía **20 cm** y no ha parado de crecer.', { a: 20, b: 0, max: 60, la: 'antes', lb: 'ahora', t: '', r: '' }, [
        ['Los 20 cm de antes son el todo: el 100 %.', { t: 'antes: 20 cm = 100 %' }],
        ['Ahora mide 40 cm: el doble, el 200 % de lo que medía.', { b: 40, r: '40 = 200 % de 20' }],
        ['Un porcentaje mayor que 100 dice que hay más que el todo de antes.', { t: 'más del 100 %' }],
        ['Si llega a 50 cm, es 50 entre 20: 2.5 veces, el 250 %.', { b: 50, r: '50 ÷ 20 = 2.5 = 250 %' }],
        ['Y también hay menos del 1 %: el 0.5 % de 200 es apenas 1.', { t: 'menos del 1 %', r: '0.5 % de 200 = 1' }],
        ['El porcentaje compara con el todo, aunque la parte sea más grande.', { t: 'siempre contra el todo' }],
      ], 'Más del 100 % es más que el todo de antes: 200 % es el doble y 250 % es dos veces y media.'),
      casillas('Una mata pasó de **30 cm** a otras alturas. ¿Qué porcentaje de 30 es cada una?', [['$\\text{60 cm}$', '200 %'], ['$\\text{45 cm}$', '150 %']], ['200 %', '150 %', '100 %', '50 %', '30 %'],
        'Divide la altura nueva entre 30 y pasa el resultado a porcentaje.', '60 ÷ 30 = 2 y 45 ÷ 30 = 1.5.')],
    ['Errores comunes',
      mira(cuad, 'Los tropiezos típicos con los porcentajes.', { k: 0, q: 0, t: '', r: '' }, [
        ['Error 1: confundir el 25 % con 1/25. El 25 % es 25 de 100: un cuarto.', { k: 25, r: '25 % = 1/4' }],
        ['Error 2: tomar la parte como porcentaje. 6 de 20 no es el 6 %.', { k: 30, r: '6 de 20 = 30 %' }],
        ['Error 3: olvidar sobre qué total se calcula. Siempre se pregunta: ¿de qué?', { t: '¿por ciento de qué?' }],
        ['Error 4: correr mal la coma. El 10 % de 450 es 45, no 4.5.', { k: 10, r: '10 % de 450 = 45' }],
        ['Comprueba con un número fácil: el 50 % de algo siempre es su mitad.', { k: 50, r: 'comprueba con la mitad' }],
      ], 'Porcentaje = de cada cien, sobre un total que hay que saber. Comprueba con la mitad o el 10 %.'),
      casillas('Corrige.', [['$\\text{20 de 80 es el}$', '25 %'], ['$10\\,\\%\\text{ de }730$', '73']], ['25 %', '73', '20 %', '7.3', '60 %'],
        'En la primera, lleva el total a 100. En la segunda, la décima parte.', '20/80 = 1/4 = 25 %.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda vendió **450 helados** en un día, y el **20 %** fueron de mora. Marca el porcentaje en la barra; cada trozo de 10 % son **45 helados**.', { dib: barra100, v: { k: 0, d: 10, t: '450 helados', r: '', s: '45' }, alto: 230,
        manijas: [sl('k', 0, 100, 'por ciento', 10)], metas: { k: 20 }, pista: 'El 20 % son dos trozos de 10 %.' }, 'Dos trozos de 45: 90 helados de mora.')],
  ], 'Porcentaje: de cada cien. Parte, total y porcentaje: con dos se halla el tercero.');

  // ============================================================================================= 5 · aumentos y descuentos
  xpLec('alg-13c', [
    ['Desde cero: el precio que cambia',
      mira(precio, 'Un balón cuesta **40 mil**. El precio puede **subir** o **bajar** un porcentaje.', { P: 40, n: 40, max: 60, t: '', r: '' }, [
        ['Antes y ahora: por ahora el precio es el mismo.', { t: 'el precio de antes: 40 mil' }],
        ['Si sube el 25 %, se le suma el 25 % de 40, que son 10 mil.', { n: 50, t: 'sube 25 %', r: '40 + 10 = 50' }],
        ['Si baja el 25 %, se le resta ese mismo 25 %.', { n: 30, t: 'baja 25 %', r: '40 − 10 = 30' }],
        ['El porcentaje siempre se calcula sobre el precio de antes.', { t: 'sobre el precio de antes' }],
        ['Aumento: más de lo que había. Descuento: menos.', { n: 44, t: 'sube 10 %', r: '40 + 4 = 44' }],
        ['Un aumento deja más del 100 % del precio y un descuento, menos del 100 %.', { t: 'más o menos del 100 %' }],
      ], 'Aumentar o descontar un porcentaje: se calcula sobre el precio de antes y se suma o se resta.'),
      casillas('Una gorra de **30 mil**.', [['$\\text{sube }10\\,\\%$', '33'], ['$\\text{baja }20\\,\\%$', '24']], ['33', '24', '40', '10', '27'],
        'Halla el porcentaje de 30 y súmalo o réstalo.', '10 % de 30 = 3; 20 % de 30 = 6.')],
    ['Descuentos',
      mira(precio, 'Un pantalón de **80 mil** con **30 %** de descuento. Hay dos caminos.', { P: 80, n: 80, max: 90, t: '', r: '' }, [
        ['Camino 1: el descuento es el 30 % de 80, o sea 24 mil.', { t: 'descuento: 24 mil', r: '0.3 · 80 = 24' }],
        ['Se paga 80 menos 24: 56 mil.', { n: 56, r: '80 − 24 = 56' }],
        ['Camino 2: si se quita el 30 %, se paga el 70 %.', { t: 'queda el 70 %' }],
        ['El 70 % de 80 es 56. El mismo resultado, en una sola cuenta.', { r: '0.7 · 80 = 56' }],
        ['El segundo camino es el más rápido y es el que más se usa.', { t: 'se paga lo que queda' }],
        ['De cabeza también sale: el 10 % de 80 son 8 mil, y 3 trozos son 24.', { n: 56, r: '80 − 3 · 8 = 56' }],
      ], 'Con un descuento se paga lo que queda: 100 % menos el descuento.'),
      casillas('Con descuento.', [['$50\\text{ mil con }40\\,\\%$', '30'], ['$90\\text{ mil con }10\\,\\%$', '81']], ['30', '81', '20', '9', '46'],
        'Piensa qué porcentaje se paga y saca ese porcentaje.', '50 · 0.6 = 30; 90 · 0.9 = 81.')],
    ['Un solo factor',
      mira(precio, 'Cada cambio se puede hacer con **una sola multiplicación**. Se llama **factor**.', { P: 50, n: 50, max: 70, t: '', r: '' }, [
        ['Subir el 20 % es quedar con el 120 %: multiplicar por 1.2.', { n: 60, t: 'sube 20 %: × 1.2', r: '50 · 1.2 = 60' }],
        ['Bajar el 20 % es quedar con el 80 %: multiplicar por 0.8.', { n: 40, t: 'baja 20 %: × 0.8', r: '50 · 0.8 = 40' }],
        ['Subir el 6 % es multiplicar por 1.06.', { n: 53, t: 'sube 6 %: × 1.06', r: '50 · 1.06 = 53' }],
        ['Bajar el 6 % es multiplicar por 0.94.', { n: 47, t: 'baja 6 %: × 0.94', r: '50 · 0.94 = 47' }],
        ['Si el factor es mayor que 1, sube; si es menor que 1, baja.', { t: 'mayor que 1 sube' }],
      ], 'Factor: 1 más el aumento o 1 menos el descuento, en decimal.'),
      casillas('Escribe el factor.', [['$\\text{sube }30\\,\\%$', '× 1.3'], ['$\\text{baja }5\\,\\%$', '× 0.95']], ['× 1.3', '× 0.95', '× 0.3', '× 1.05', '× 0.7'],
        'Piensa qué porcentaje del precio queda después del cambio.', '130 % = 1.3; 95 % = 0.95.')],
    ['IVA y propina',
      mira(precio, 'Dos aumentos de todos los días: el **IVA** de la factura y la **propina** del restaurante.', { P: 30, n: 30, max: 40, t: '', r: '' }, [
        ['El IVA es un impuesto: en Colombia, en muchos productos, es el 19 %.', { t: 'IVA: 19 %' }],
        ['Un producto de 30 mil sin IVA: el impuesto es 0.19 por 30, 5.7 mil.', { r: '0.19 · 30 = 5.7' }],
        ['Con IVA cuesta 35.7 mil. En un paso: 30 por 1.19.', { n: 35.7, r: '30 · 1.19 = 35.7' }],
        ['La propina suele ser el 10 %: sobre una cuenta de 30 mil son 3 mil.', { n: 33, t: 'propina: 10 %', r: '30 · 1.1 = 33' }],
        ['Los dos son aumentos sobre el precio de la cuenta.', { t: 'aumentos sobre la cuenta' }],
        ['La factura suele separar el IVA: así se ve qué parte del pago es impuesto.', { t: 'la factura lo separa' }],
      ], 'IVA y propina: aumentos. Con IVA del 19 %, se multiplica por 1.19; con 10 % de propina, por 1.1.'),
      casillas('Una cuenta de **20 mil**.', [['$\\text{con }10\\,\\%\\text{ de propina}$', '22'], ['$\\text{con }19\\,\\%\\text{ de IVA}$', '23.8']], ['22', '23.8', '21.9', '39', '30'],
        'Multiplica por 1.1 y por 1.19.', '20 · 1.1 = 22; 20 · 1.19 = 23.8.')],
    ['Volver al precio de antes',
      mira(precio, 'Un mercado costó **46.8 mil** después de subir el **4 %**. ¿Cuánto costaba antes?', { P: 45, n: 46.8, max: 50, t: '', r: '' }, [
        ['El precio nuevo es el de antes multiplicado por 1.04.', { t: 'antes × 1.04 = 46.8' }],
        ['Para volver, se deshace la multiplicación: se divide entre 1.04.', { r: '46.8 ÷ 1.04 = 45' }],
        ['Costaba 45 mil. Comprueba: 45 por 1.04 da 46.8.', { r: '45 · 1.04 = 46.8' }],
        ['Restar el 4 % de 46.8 daría 44.9: no es el precio de antes.', { t: 'restar no devuelve', r: '44.9 no es' }],
        ['El 4 % se calculó sobre 45, no sobre 46.8: por eso hay que dividir.', { t: 'dividir entre el factor' }],
      ], 'Para volver al precio de antes se divide entre el factor. Restar el porcentaje no sirve.'),
      casillas('¿Cuánto costaba antes?', [['$\\text{con }10\\,\\%\\text{ más: }55$', '50'], ['$\\text{con }20\\,\\%\\text{ menos: }32$', '40']], ['50', '40', '49.5', '38.4', '45'],
        'Divide entre el factor: 1.1 en la primera y 0.8 en la segunda.', '55 ÷ 1.1 = 50; 32 ÷ 0.8 = 40.')],
    ['Cuánto cambió en porcentaje',
      mira(barras2, 'Una libra de café pasó de **20 mil** a **23 mil**. ¿Qué porcentaje subió?', { a: 20, b: 20, max: 26, la: 'antes', lb: 'ahora', t: '', r: '' }, [
        ['Antes 20 mil. Ahora 23 mil.', { b: 23, t: 'de 20 a 23' }],
        ['Subió 3 mil. Esa diferencia se compara con el precio de antes.', { r: '23 − 20 = 3' }],
        ['3 sobre 20 es 0.15: subió el 15 %.', { r: '3 ÷ 20 = 0.15 = 15 %' }],
        ['Si se compara con 23, sale otro número: no se hace así.', { t: 'siempre sobre el de antes' }],
        ['Si baja de 20 a 17, también bajó 3, el 15 %.', { b: 17, r: '3 ÷ 20 = 15 % menos' }],
      ], 'Porcentaje de cambio = cuánto cambió ÷ el valor de antes.'),
      casillas('¿Qué porcentaje cambió?', [['$\\text{de 40 a 50}$', 'sube 25 %'], ['$\\text{de 50 a 40}$', 'baja 20 %']], ['sube 25 %', 'baja 20 %', 'sube 10 %', 'baja 25 %', 'sube 20 %'],
        'Divide el cambio entre el valor de antes en cada caso.', '10 ÷ 40 = 25 %; 10 ÷ 50 = 20 %.')],
    ['Pesos o porcentaje',
      mira(precio, 'Unos zapatos de **100 mil**. La tienda A rebaja **15 mil** y la tienda B, el **12 %**. ¿Cuál rebaja más?', { P: 100, n: 100, max: 110, t: '', r: '' }, [
        ['En la tienda A quedan en 100 menos 15: 85 mil.', { n: 85, t: 'A: 15 mil menos', r: '100 − 15 = 85' }],
        ['La tienda B anuncia el 12 % de descuento.', { n: 100, t: 'B: 12 % menos' }],
        ['El 12 % de 100 son 12 mil: en B quedan en 88.', { n: 88, r: '100 · 0.88 = 88' }],
        ['A rebaja más: sus 15 mil son el 15 % del precio.', { n: 85, t: 'gana A', r: '15 ÷ 100 = 15 %' }],
        ['Para comparar, todo se pasa a lo mismo: pesos o porcentaje.', { t: 'la misma unidad' }],
        ['Con un precio de 50 mil, los mismos 15 mil serían el 30 %.', { P: 50, n: 35, r: '15 ÷ 50 = 30 %' }],
      ], 'Una rebaja en pesos y otra en porcentaje se comparan pasando las dos a la misma unidad.'),
      casillas('Un reloj de **80 mil**.', [['$\\text{rebaja de 20 mil: porcentaje}$', '25 %'], ['$\\text{con }10\\,\\%\\text{ menos queda}$', '72']], ['25 %', '72', '20 %', '70', '60'],
        'Divide la rebaja entre el precio; para el 10 %, piensa qué parte se paga.', '20 ÷ 80 = 25 % y 80 · 0.9 = 72.')],
    ['Errores comunes',
      mira(precio, 'Los tropiezos típicos con aumentos y descuentos.', { P: 60, n: 60, max: 80, t: '', r: '' }, [
        ['Error 1: restar el número del porcentaje. 60 con 15 % no es 45.', { n: 51, r: '60 · 0.85 = 51' }],
        ['Error 2: usar 0.15 como factor de un descuento. Ese es solo el descuento.', { t: 'queda el 85 %: × 0.85' }],
        ['Error 3: restar para volver. Se divide entre el factor.', { t: 'volver: dividir' }],
        ['Error 4: medir el cambio sobre el precio nuevo. Se mide sobre el de antes.', { t: 'sobre el de antes' }],
        ['Comprueba: un descuento siempre deja menos y un aumento, más.', { n: 69, t: 'sube 15 %', r: '60 · 1.15 = 69' }],
      ], 'Un solo factor para cambiar; dividir para volver; y el porcentaje, sobre el precio de antes.'),
      casillas('Corrige.', [['$80\\text{ con }25\\,\\%\\text{ menos}$', '60'], ['$\\text{antes de subir }20\\,\\%\\text{: }72$', '60']], ['60', '55', '57.6', '52', '100'],
        'Multiplica por 0.75 en la primera; divide entre 1.2 en la segunda.', '80 · 0.75 = 60; 72 ÷ 1.2 = 60.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una bicicleta de **90 mil** tiene **20 %** de descuento. Mueve el precio que se paga.', { dib: precio, v: { P: 90, n: 0, max: 100, t: 'baja 20 %', r: '' }, alto: 240,
        manijas: [sl('n', 0, 100, 'precio en miles', 2)], metas: { n: 72 }, pista: 'Se paga el 80 % del precio.' }, '90 · 0.8 = 72 mil.')],
  ], 'Aumentos y descuentos: un solo factor. Para volver, se divide entre el factor.');

  // ============================================================================================= 6 · cambios sucesivos
  xpLec('alg-13d', [
    ['Desde cero: un cambio después de otro',
      mira(escalones, 'Un arriendo de **100 mil** sube el **10 %** este año y otro **10 %** el siguiente.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Empieza en 100 mil.', { t: 'el arriendo hoy' }],
        ['El primer año sube 10 % de 100: 10 mil. Queda en 110.', { b1: 110, r: '100 · 1.1 = 110' }],
        ['El segundo año sube 10 %, pero de 110: 11 mil. Queda en 121.', { b2: 121, r: '110 · 1.1 = 121' }],
        ['En total subió 21 mil, el 21 %, no el 20 %.', { r: '121 − 100 = 21' }],
        ['Cada cambio se calcula sobre lo que dejó el anterior.', { t: 'sobre lo que quedó' }],
        ['Sumar los dos 10 % daría 120: se pierde el aumento sobre el aumento, 1 mil.', { r: '121, no 120' }],
      ], 'Cambios sucesivos: cada porcentaje se aplica sobre el valor que dejó el cambio anterior.', 196),
      casillas('Un precio de **100** sube **20 %** dos veces.', [['$\\text{tras el primero}$', '120'], ['$\\text{tras el segundo}$', '144']], ['120', '144', '140', '40', '124'],
        'El segundo 20 % es de 120, no de 100.', '100 · 1.2 = 120; 120 · 1.2 = 144.')],
    ['Los factores se multiplican',
      mira(escalones, 'Con factores es más fácil: cada cambio es una multiplicación, y se **multiplican** entre sí.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Sube 30 %: por 1.3. Queda 130.', { b1: 130, t: '× 1.3', r: '100 · 1.3 = 130' }],
        ['Después baja 10 %: por 0.9. Queda 117.', { b2: 117, t: '× 0.9', r: '130 · 0.9 = 117' }],
        ['Un solo factor: 1.3 por 0.9 es 1.17.', { r: '1.3 · 0.9 = 1.17' }],
        ['1.17 quiere decir que en total subió el 17 %.', { b3: 117, t: 'un factor: 1.17', r: 'sube 17 %' }],
        ['No es 30 menos 10: los porcentajes no se suman ni se restan.', { t: 'no es 20 %' }],
        ['Y el orden no importa: 0.9 por 1.3 da lo mismo.', { r: '0.9 · 1.3 = 1.17' }],
      ], 'Varios cambios = multiplicar sus factores. El resultado dice el cambio total.', 196),
      casillas('Un solo factor.', [['$\\times 1.1\\text{ y }\\times 1.5$', '× 1.65'], ['$\\times 0.5\\text{ y }\\times 1.2$', '× 0.6']], ['× 1.65', '× 0.6', '× 2.6', '× 1.7', '× 0.7'],
        'Multiplica los dos factores.', '1.1 · 1.5 = 1.65; 0.5 · 1.2 = 0.6.')],
    ['Subir y bajar no se cancelan',
      mira(escalones, 'Una acción vale **100**. Sube el **50 %** y después baja el **50 %**. ¿Vuelve a 100?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.7, t: '', r: '' }, [
        ['Sube 50 %: queda en 150.', { b1: 150, r: '100 · 1.5 = 150' }],
        ['Baja 50 %, pero de 150: pierde 75. Queda en 75.', { b2: 75, r: '150 · 0.5 = 75' }],
        ['¡Quedó en 75! Perdió la cuarta parte.', { t: 'no vuelve a 100', r: '1.5 · 0.5 = 0.75' }],
        ['La subida se calculó sobre 100 y la bajada sobre 150, que es más.', { t: 'distintas bases' }],
        ['Por eso subir y bajar el mismo porcentaje siempre deja menos.', { b3: 75, t: 'siempre baja' }],
        ['En el otro orden pasa igual: baja a 50 y después sube a 75.', { b1: 50, b2: 75, r: '0.5 · 1.5 = 0.75' }],
      ], 'Subir y bajar el mismo porcentaje no deja igual: el segundo se calcula sobre otro número.', 196),
      casillas('Empieza en **100**.', [['$\\text{sube }20\\,\\%\\text{ y baja }20\\,\\%$', '96'], ['$\\text{baja }10\\,\\%\\text{ y sube }10\\,\\%$', '99']], ['96', '99', '100', '104', '101'],
        'Multiplica los factores: 1.2 · 0.8 y 0.9 · 1.1.', '0.96 y 0.99: siempre menos que 100.')],
    ['El mismo cambio, varias veces',
      mira(escalones, 'Una colonia de bacterias se **duplica** cada hora: crece el **100 %**.', { b0: 10, b1: 0, b2: 0, b3: 0, esc: 1.5, t: '', r: '' }, [
        ['Empieza con 10 mil bacterias.', { t: 'la colonia: 10 mil' }],
        ['En una hora se duplica: por 2. Hay 20 mil.', { b1: 20, r: '10 · 2 = 20' }],
        ['En la segunda hora otra vez por 2: 40 mil.', { b2: 40, r: '20 · 2 = 40' }],
        ['En la tercera, 80 mil. Repetir un cambio es multiplicar varias veces.', { b3: 80, r: '10 · 2 · 2 · 2 = 80' }],
        ['Se escribe con potencia: 10 por 2 al cubo.', { r: '10 · 2³ = 80' }],
        ['Con un 5 % cada año durante 4 años, el factor es 1.05 a la 4.', { t: '× 1.05 cuatro veces' }],
      ], 'Repetir el mismo cambio n veces: multiplicar por el factor n veces (una potencia).', 196),
      casillas('Un cultivo de **1 000** crece **10 %** por semana.', [['$\\text{a la semana 1}$', '1 100'], ['$\\text{a la semana 2}$', '1 210']], ['1 100', '1 210', '1 200', '1 300', '1 110'],
        'Multiplica por 1.1 cada semana.', '1 000 · 1.1 = 1 100; 1 100 · 1.1 = 1 210.')],
    ['Dos descuentos seguidos',
      mira(escalones, 'Un almacén da **30 %** y en caja otro **10 %**. ¿Es un 40 %?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Con 100: el 30 % deja 70.', { b1: 70, r: '100 · 0.7 = 70' }],
        ['El 10 % se quita de 70: 7. Queda 63.', { b2: 63, r: '70 · 0.9 = 63' }],
        ['Se paga el 63 %: el descuento total es el 37 %, no el 40 %.', { t: 'descuento total: 37 %', r: '0.7 · 0.9 = 0.63' }],
        ['Dos descuentos seguidos dan menos que su suma.', { t: 'menos que la suma' }],
        ['El orden no cambia nada: 0.9 por 0.7 también es 0.63.', { b3: 63, r: '0.9 · 0.7 = 0.63' }],
        ['Con 30 % dos veces queda el 49 %: el descuento total es del 51 %.', { b1: 70, b2: 49, r: '0.7 · 0.7 = 0.49' }],
      ], 'Dos descuentos seguidos: multiplica lo que queda de cada uno. El total es menos que la suma.', 196),
      casillas('Descuento total.', [['$10\\,\\%\\text{ y luego }10\\,\\%$', '19 %'], ['$50\\,\\%\\text{ y luego }20\\,\\%$', '60 %']], ['19 %', '60 %', '20 %', '70 %', '81 %'],
        'Multiplica lo que queda: 0.9 · 0.9 y 0.5 · 0.8. Después mira cuánto falta para 100 %.', 'Queda 81 % y 40 %.')],
    ['Volver al valor de antes',
      mira(escalones, 'Un precio de **100** baja el **25 %**. ¿Cuánto debe subir para volver a 100?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Baja 25 %: queda en 75.', { b1: 75, r: '100 · 0.75 = 75' }],
        ['Subir 25 % de 75 da 93.75: no alcanza.', { b2: 93.75, t: 'subir 25 % no basta', r: '75 · 1.25 = 93.75' }],
        ['Para volver faltan 25, y hay que compararlos con 75.', { r: '25 ÷ 75 = 1/3' }],
        ['Un tercio es un 33.3 %. Debe subir más de lo que bajó.', { b3: 100, t: 'sube 33.3 %', r: '75 · 4/3 = 100' }],
        ['La subida se calcula sobre un número más pequeño: por eso es mayor.', { t: 'base más pequeña' }],
      ], 'Para volver, el aumento se calcula sobre lo que quedó: siempre es mayor que la bajada.', 196),
      casillas('¿Cuánto debe subir para volver?', [['$\\text{bajó }50\\,\\%$', '100 %'], ['$\\text{bajó }20\\,\\%$', '25 %']], ['100 %', '25 %', '50 %', '20 %', '40 %'],
        'Halla lo que quedó de 100 y compara lo que falta con eso.', '50 sobre 50; 20 sobre 80.')],
    ['De una vez o en dos pasos',
      mira(escalones, 'Un sueldo de **100 mil** puede subir **30 %** de una vez, o **10 %** y luego **20 %**. ¿Da lo mismo?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['De una vez: 100 por 1.3 da 130.', { b1: 130, t: 'una vez: 30 %', r: '100 · 1.3 = 130' }],
        ['En dos pasos: primero 10 %, y queda en 110.', { b1: 110, t: '10 % y luego 20 %', r: '100 · 1.1 = 110' }],
        ['El 20 % de 110 son 22: llega a 132.', { b2: 132, r: '110 · 1.2 = 132' }],
        ['En dos pasos gana 2 mil más: el segundo aumento crece sobre el primero.', { r: '132 > 130' }],
        ['Con descuentos pasa al revés: dos pasos quitan menos que uno solo.', { t: 'descuentos: al revés' }],
        ['Por eso, antes de elegir, se multiplican los factores.', { b3: 132, r: '1.1 · 1.2 = 1.32' }],
      ], 'Dos aumentos seguidos dan más que su suma de una vez; dos descuentos seguidos, menos.', 196),
      casillas('Empieza en **100**. Pon el valor final.', [['$\\text{sube }20\\,\\%\\text{ y luego }30\\,\\%$', '156'], ['$\\text{sube }50\\,\\%\\text{ de una vez}$', '150']], ['156', '150', '160', '144', '130'],
        'Multiplica los factores en la primera; en la segunda, uno solo.', '1.2 · 1.3 = 1.56 y 1.5.')],
    ['Errores comunes',
      mira(escalones, 'Los tropiezos típicos con cambios sucesivos.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Error 1: sumar porcentajes. 10 % y 20 % no dan 30 %, dan 32 %.', { b1: 132, r: '1.1 · 1.2 = 1.32' }],
        ['Error 2: creer que subir y bajar lo mismo deja igual.', { b1: 0, b2: 96, t: '20 % arriba y abajo', r: 'queda 96' }],
        ['Error 3: calcular el segundo cambio sobre el valor inicial.', { t: 'el segundo, sobre lo nuevo' }],
        ['Error 4: repetir sumando. 3 veces 10 % no es 30 %, es 33.1 %.', { b2: 0, b3: 133.1, r: '1.1 · 1.1 · 1.1 ≈ 1.33' }],
        ['La salida es siempre la misma: escribe los factores y multiplícalos.', { t: 'factores multiplicados' }],
      ], 'En cadena, los factores se multiplican; nunca se suman los porcentajes.', 196),
      casillas('Corrige con factores (empieza en 100).', [['$\\text{sube }10\\,\\%\\text{ y }10\\,\\%$', '121'], ['$\\text{baja }30\\,\\%\\text{ y sube }30\\,\\%$', '91']], ['121', '91', '120', '100', '130'],
        'Multiplica 1.1 · 1.1 y 0.7 · 1.3.', '1.21 y 0.91.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un celular de **100 mil** baja **20 %** y después sube **10 %**. Mueve el precio final.', { dib: escalones, v: { b0: 100, b1: 80, b2: 0, b3: 0, esc: 0.9, t: 'baja 20 % y sube 10 %', r: '' }, alto: 250,
        manijas: [sl('b2', 0, 120, 'precio final')], metas: { b2: 88 }, pista: 'Multiplica 100 por 0.8 y luego por 1.1.' }, '100 · 0.8 · 1.1 = 88 mil.')],
  ], 'Cambios en cadena: se multiplican los factores. Subir y bajar lo mismo no deja igual.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-12', {
    'Parte con parte, parte con el todo': ['rz-parte-todo'], 'La misma razón, más grande': ['rz-receta-jugo', 'rz-razon-equiv'],
    'Razón unitaria: el precio de uno': ['rz-precio-unidad', 'rz-compara-ofertas'], 'Escalas: mapas y planos': ['rz-escala-mapa', 'rz-plano-casa'], 'Ahora sí, un problema': ['rz-tiro-jarra'],
  });
  reparte('alg-12e', {
    'Productos cruzados': ['rz-balanza-prop', 'rz-cruzados'], 'Directamente proporcionales': ['rz-tabla-directa', 'rz-recta-origen'],
    'Inversamente proporcionales': ['rz-tabla-inversa', 'rz-llaves-tanque'], 'El cuarto proporcional en la vida': ['rz-sombras'], 'Ahora sí, un problema': ['rz-tiro-balanza'],
  });
  reparte('alg-12f', {
    'Regla de tres directa': ['rz-unidad-camino', 'rz-gasolina'], 'Regla de tres inversa': ['rz-pintores', 'rz-viaje-bus'], 'Directa o inversa: decidir antes': ['rz-raciones'],
    'Regla de tres compuesta': ['rz-costureras', 'rz-compuesta-factores'], 'Ahora sí, un problema': ['rz-tiro-tres'],
  });
  reparte('alg-13', {
    'Porcentaje y fracción': ['rz-porc-fraccion', 'rz-pinta-cien'], 'El porcentaje de una cantidad': ['rz-ahorro-porc', 'rz-tanque-porc'], 'De cabeza: 10 %, 25 % y 50 %': ['rz-cabeza'],
    'Qué porcentaje es': ['rz-bus-sillas'], 'Hallar el total': ['rz-hallar-total'], 'Ahora sí, un problema': ['rz-tiro-cien'],
  });
  reparte('alg-13c', {
    'Descuentos': ['rz-etiqueta-desc'], 'Un solo factor': ['rz-factor'], 'IVA y propina': ['rz-iva', 'rz-propina'], 'Volver al precio de antes': ['rz-precio-original', 'rz-quita-iva'],
    'Cuánto cambió en porcentaje': ['rz-cuanto-subio'], 'Ahora sí, un problema': ['rz-tiro-factor'],
  });
  reparte('alg-13d', {
    'Los factores se multiplican': ['rz-dos-escalones', 'rz-factor-total'], 'Subir y bajar no se cancelan': ['rz-cadena'], 'El mismo cambio, varias veces': ['rz-repite', 'rz-depreciacion'],
    'Dos descuentos seguidos': ['rz-dos-descuentos'], 'Volver al valor de antes': ['rz-vuelve'], 'Ahora sí, un problema': ['rz-tiro-sucesivos'],
  });
}
;
//#archivo js/explora-ari-potencias.js
// Aritmética · «Potenciación y radicación» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Reemplaza las de js/explora-alg-mundos-3-5.js (se cargan antes).
// Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const cl = x => Math.min(1, Math.max(0, x || 0));
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  const val = (b, e) => (e >= 0 ? `${b ** e}` : `1/${b ** -e}`);
  const primos = n => { const f = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { f.push(d); m /= d; } if (m > 1) f.push(m); return f; };
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  const lado = (K, v) => K.t(255, 64, v.t || '', 'ta') + K.t(255, 104, v.r || '', 'b');
  const ficha = (K, x, y, t, cls = 'fc', r = 11) => K.c(x, y, r, cls) + K.t(x, y + 4, t, 's');
  const radical = (K, x0, x1, y, h) => K.pl([[x0 - 18, y + h * 0.55], [x0 - 12, y + h * 0.45], [x0 - 6, y + h], [x0, y], [x1, y]], 'gr');

  // La hoja que se dobla. v { n: dobleces, abre: 0 doblada · 1 abierta, t, r }
  const hoja = (v, K) => {
    const n = N(v.n), a = cl(v.abre), cols = 2 ** Math.ceil(n / 2), filas = 2 ** Math.floor(n / 2), x0 = 50, y0 = 36, W = 240, H = 110, w = W / cols, h = H / filas;
    let s = pie(K, v, 172) + K.r(x0, y0, W, H, 'fn d', 4) + K.r(x0, y0, w + (W - w) * a, h + (H - h) * a, 'fa', 2);
    let g = '';
    for (let i = 1; i < cols; i++) g += K.l(x0 + i * w, y0, x0 + i * w, y0 + H, 'lm');
    for (let i = 1; i < filas; i++) g += K.l(x0, y0 + i * h, x0 + W, y0 + i * h, 'lm');
    s += K.f(a, g);
    if (a < 0.5) for (const i of rango(Math.min(2 ** n, 16))) s += K.l(x0 + 3, y0 + h + 4 + i * 2.2, x0 + w - 3, y0 + h + 4 + i * 2.2, 'lm');
    return s;
  };
  // Cajas dentro de cajas. v { k: cuántas en cada nivel, niv: 1, 2 o 3 niveles, t, r }
  const cajas = (v, K) => {
    const k = Math.max(1, N(v.k)), bw = Math.min(70, 300 / k - 8), niv = v.niv || 1;
    let h = pie(K, v, 176);
    for (const i of rango(k)) {
      const x = 170 + (i - (k - 1) / 2) * (bw + 8) - bw / 2;
      h += K.r(x, 40, bw, 112, 'fn gr', 6);
      for (const j of rango(k)) {
        const y = 46 + j * (100 / k), hh = 100 / k - 6;
        h += K.f(niv - 1, K.r(x + 6, y, bw - 12, hh, 'fc', 4));
        for (const q of rango(k)) h += K.f(niv - 2, K.c(x + 6 + (q + 0.5) * (bw - 12) / k, y + hh / 2, Math.min(6, (bw - 12) / k / 2 - 1), 'fa'));
      }
    }
    return h;
  };
  // Baldosas en cuadrado y, si c > 0, un cubo de s × s × c. v { s, c, t, r }
  const baldosas = (v, K) => {
    const s = Math.max(1, N(v.s)), c = N(v.c || 0), S = Math.min(110, s * 24), u = S / s, x0 = c > 0 ? 30 : 170 - S / 2, y0 = 40 + (110 - S) / 2;
    let h = pie(K, v, 178) + K.r(x0, y0, S, S, 'fa', 2);
    for (let i = 1; i < s; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
    if (c > 0) h += K.caja([255, 152], Math.min(14, 104 / (0.8 * s + c)), s, s, c, 'fg', true);
    return h;
  };
  // Factores en fila, con o sin signo. v { n, neg (1 = base negativa entre paréntesis), fuera (1 = menos afuera), k (multiplicados), b, t, r }
  const signos = (v, K) => {
    const n = N(v.n), k = N(v.k), neg = N(v.neg), b = N(v.b) || 2, w = Math.min(64, 280 / Math.max(n, 1));
    let h = pie(K, v, 164);
    const X = i => 170 + (i - (n - 1) / 2) * w;
    for (const i of rango(n)) h += K.r(X(i) - w / 2 + 3, 56, w - 6, 34, neg ? 'ff' : 'fa', 6) + K.t(X(i), 78, neg ? `(−${b})` : `${b}`, 's');
    if (N(v.fuera) && n) h += K.t(X(0) - w / 2 - 12, 80, '−', 'B tf');
    if (neg) {
      for (let i = 0; i + 1 < Math.min(k, n); i += 2) h += K.pl([[X(i), 96], [X(i), 104], [X(i + 1), 104], [X(i + 1), 96]], 'lo') + K.t((X(i) + X(i + 1)) / 2, 124, '+', 'b to');
      if (k >= n && n % 2) h += K.t(X(n - 1), 124, '−', 'b tf');
    }
    return h;
  };
  // Escalera de potencias. v { b, hi, lo, k: escalón marcado, ver: desde qué exponente se ven los valores, t, r }
  const escalera = (v, K) => {
    const b = N(v.b), hi = N(v.hi), lo = N(v.lo), n = hi - lo + 1, w = 300 / n, Y = i => 46 + i * 12, k = N(v.k), ver = N(v.ver);
    let h = pie(K, v, 180);
    for (const i of rango(n)) {
      const e = hi - i, x = 20 + i * w;
      h += K.r(x, Y(i), w - 1, 156 - Y(i), e === k ? 'fn gr' : 'fc', 3) + K.t(x + w / 2, Y(i) + 13, `${b}${sup(e)}`, 's');
      h += K.t(x + w / 2, Y(i) - 4, e >= ver ? val(b, e) : '?', e === k ? 's ta' : e >= ver ? 's' : 's tm');
    }
    h += K.pl(rango(n).map(i => [20 + (i + 0.5) * w, Y(i) - 18]), 'lm');
    const i = hi - k;
    if (i >= 0 && i < n - 1) h += K.ar(20 + (i + 0.6) * w, 164, 20 + (i + 1.4) * w, 164, 'lo');
    return h;
  };
  // Árbol que se ramifica. v { k: ramas por nudo, n: niveles (puede ser fraccionario mientras crece), t, r }
  const arbol = (v, K) => {
    const k = Math.max(1, N(v.k)), L = Math.max(0, v.n || 0), Y = l => 158 - l * 22, X = (l, i) => 20 + (i + 0.5) * 300 / k ** l;
    let h = pie(K, v, 184) + K.l(20, 160, 320, 160, 'lm') + K.c(170, 158, 4, 'fk');
    for (let l = 1; l <= Math.ceil(L); l++) {
      const q = Math.min(1, L - (l - 1));
      for (const i of rango(k ** l)) {
        const a = [X(l - 1, Math.floor(i / k)), Y(l - 1)], b = [X(l, i), Y(l)];
        h += K.l(a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 'lg');
      }
    }
    const f = Math.floor(L);
    if (f >= 1 && k ** f <= 81) for (const i of rango(k ** f)) h += K.c(X(f, i), Y(f) - 3, Math.min(4, 120 / k ** f), 'fa');
    return h;
  };
  // Filas de factores: producto (q = 0) o cociente con tachones (q = 1). v { a, c, q, tacha, b, t, r }
  const tren = (v, K) => {
    const a = N(v.a), c = N(v.c), b = v.b ?? 3;
    let h = pie(K, v, 170);
    if (!N(v.q)) {
      const T = a + c, u = Math.min(32, 300 / Math.max(T, 1)), x0 = 170 - T * u / 2;
      h += K.l(10, 120, 330, 120, 'lm');
      for (const i of rango(T)) h += K.r(x0 + i * u + 1, 72, u - 2, 34, i < a ? 'fa' : 'fg', 5) + K.t(x0 + (i + 0.5) * u, 94, b, 's') + K.c(x0 + (i + 0.3) * u, 113, 4, 'fk') + K.c(x0 + (i + 0.7) * u, 113, 4, 'fk') + (i ? K.l(x0 + i * u - 2, 100, x0 + i * u + 2, 100, 'gr') : '');
      if (a) h += K.t(x0 + a * u / 2, 62, `${b}${sup(a)}`, 's ta');
      if (c) h += K.t(x0 + (a + c / 2) * u, 62, `${b}${sup(c)}`, 's tg');
      return h;
    }
    const u = 30, M = Math.max(a, c, 1), x0 = 170 - M * u / 2;
    h += K.l(x0 - 6, 96, x0 + M * u + 6, 96, 'gr');
    for (const i of rango(a)) h += K.r(x0 + i * u + 2, 58, u - 4, 32, 'fa', 5) + K.t(x0 + (i + 0.5) * u, 79, b, 's');
    for (const i of rango(c)) h += K.r(x0 + i * u + 2, 102, u - 4, 32, 'fg', 5) + K.t(x0 + (i + 0.5) * u, 123, b, 's');
    let x = '';
    for (const i of rango(Math.min(a, c))) x += K.l(x0 + i * u + 2, 138, x0 + i * u + u - 2, 54, 'lf gr');
    return h + K.f(cl(v.tacha), x);
  };
  // Paquetes: c cajas de a factores b; la caja dice `et` o bᵃ. v { c, a, b, abre, et, t, r }
  const paq = (v, K) => {
    const c = Math.max(1, N(v.c)), a = N(v.a), ab = cl(v.abre), bw = Math.min(70, 300 / c - 8);
    let h = pie(K, v, 168);
    for (const i of rango(c)) {
      const x = 170 + (i - (c - 1) / 2) * (bw + 8) - bw / 2, cu = Math.min(20, (bw - 6) / Math.min(Math.max(a, 1), 3));
      h += K.r(x, 50, bw, 80, 'fn gr', 6) + K.f(1 - ab * 2, K.t(x + bw / 2, 96, v.et || `${v.b}${sup(a)}`, 'b'));
      for (const j of rango(a)) h += K.f(ab * 2 - 1, ficha(K, x + 3 + (bw - 6 - cu * Math.min(a, 3)) / 2 + cu * (j % 3 + 0.5), 66 + Math.floor(j / 3) * 24, v.b, 'fa', Math.min(9, cu / 2 - 0.5)));
    }
    return h;
  };
  // El exponente reparte: n copias de (num · l) se reacomodan. v { n, num, l, f, t, r }
  const grupos = (v, K) => {
    const n = Math.max(1, N(v.n)), f = cl(v.f), W = 96, x0 = 170 - n * W / 2;
    let h = pie(K, v, 178);
    for (const i of rango(n)) {
      const gx = x0 + i * W, y = 66 + 54 * f;
      h += K.f(1 - f, K.r(gx + 6, 44, W - 12, 44, 'fn gr', 8));
      h += ficha(K, gx + 30 + (60 + i * 34 - gx - 30) * f, y, v.num, 'fa', 13) + ficha(K, gx + 66 + (204 + i * 34 - gx - 66) * f, y, v.l, 'fg', 13);
    }
    return h + K.f(f, K.t(60 + (n - 1) * 17, 154, `${v.num}${sup(n)}`, 's ta') + K.t(204 + (n - 1) * 17, 154, `${v.l}${sup(n)}`, 's tg'));
  };
  // (a + b)² como cuadrado de baldosas. v { a, b, rej, rect, t, r }
  const binomio = (v, K) => {
    const a = Math.max(1, N(v.a)), b = Math.max(1, N(v.b)), n = a + b, S = 140, u = S / n, x0 = 24, y0 = 34, A = a * u, re = cl(v.rect);
    let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A, y0 + A, S - A, S - A, 'fg', 2) + K.r(x0 + A, y0, S - A, A, 'fc', 2) + K.r(x0, y0 + A, A, S - A, 'fc', 2);
    h += K.f(re, K.r(x0 + A, y0, S - A, A, 'fk', 2) + K.r(x0, y0 + A, A, S - A, 'fk', 2) + K.t(x0 + A + (S - A) / 2, y0 + A / 2 + 5, a * b, 's') + K.t(x0 + A / 2, y0 + A + (S - A) / 2 + 5, a * b, 's'));
    let g = '';
    for (let i = 1; i < n; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
    return h + K.f(cl(v.rej), g) + K.t(x0 + A / 2, y0 + A / 2 + 5, a * a, 's') + K.t(x0 + A + (S - A) / 2, y0 + A + (S - A) / 2 + 5, b * b, 's') + lado(K, v);
  };
  // Torre de factores, con los de arriba tachados. v { n, x: tachados, g: tamaño de cada grupo de color, t, r }
  const torre = (v, K) => {
    const n = Math.max(0, v.n || 0), x = N(v.x || 0), u = Math.min(9, 130 / Math.max(n, 12)), g = v.g || 1;
    let h = K.l(60, 164, 200, 164, 'lm');
    for (const i of rango(Math.ceil(n))) {
      const tach = i >= N(n) - x;
      h += K.f(Math.min(1, n - i), K.r(100, 164 - (i + 1) * u, 60, u - 1.5, tach ? 'fc' : Math.floor(i / g) % 2 ? 'fg' : 'fa', 2) + (tach ? K.l(94, 164 - (i + 0.5) * u, 166, 164 - (i + 0.5) * u, 'lf') : ''));
    }
    return h + lado(K, v);
  };
  // El lote cuadrado. v { s: lado, rej, m: lado más grande del dibujo, t, r }
  const lote = (v, K) => {
    const s = Math.max(0, v.s || 0), u = 130 / (v.m || 10), L = s * u, x0 = 30, y0 = 30;
    let h = K.r(x0, y0, L, L, 'fg', 2) + K.r(x0, y0, L, L, 'fn d', 2), g = '';
    for (let i = 1; i < N(s); i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + L, 'lr') + K.l(x0, y0 + i * u, x0 + L, y0 + i * u, 'lr');
    if (s >= 0.5) h += K.t(x0 + L / 2, y0 + L + 16, `${N(s)} m`, 's');
    return h + K.f(cl(v.rej), g) + lado(K, v);
  };
  // La recta con los cuadrados perfectos encima. v { hi, k: tramo marcado (−1 ninguno), sq, n, pt, t, r }
  const recta = (v, K) => {
    const hi = N(v.hi) || 10, u = 280 / hi, X = x => 30 + x * u, k = N(v.k);
    let h = pie(K, v, 172) + K.l(22, 96, 318, 96, 'gr');
    for (let i = 0; i <= hi; i++) h += K.l(X(i), 88, X(i), 104, '') + K.t(X(i), 122, i, 's');
    if (k >= 0) h += K.r(X(k), 82, u, 28, 'fn gr', 6);
    h += K.f(cl(v.sq), rango(hi + 1).map(i => K.t(X(i), 74, i * i, 's tm')).join(''));
    if (v.n) h += K.f(cl(v.pt), K.c(X(Math.sqrt(v.n)), 96, 5, 'fo') + K.t(X(Math.sqrt(v.n)), 144, `√${v.n}`, 's to'));
    return h;
  };
  // Ladrillos de largo √rad y una viga de √n. v { rad, k, n, esc: píxeles por unidad, t, r }
  const ladr = (v, K) => {
    const r = N(v.rad), k = Math.max(0, v.k || 0), sc = v.esc || 40, w = Math.sqrt(r) * sc;
    let h = pie(K, v, 168) + K.l(20, 48, 320, 48, 'lm');
    for (let i = 0; i <= Math.min(Math.ceil(k), 300 / w); i++) h += K.l(20 + i * w, 42, 20 + i * w, 52, 'lm');
    for (const i of rango(Math.ceil(k))) h += K.f(Math.min(1, k - i), K.r(20 + i * w + 1, 56, w - 2, 28, i % 2 ? 'fa' : 'fg', 3) + (w > 26 ? K.t(20 + (i + 0.5) * w, 75, `√${r}`, 's') : ''));
    if (v.n >= 1) h += K.r(20, 102, Math.sqrt(v.n) * sc, 24, 'fk', 3) + K.t(26, 119, `√${N(v.n)}`, 's', 'start');
    return h;
  };
  // Factores primos dentro de la raíz; las parejas salen. v { n, sale, t, r }
  const rad = (v, K) => {
    const n = N(v.n), f = primos(n), s = cl(v.sale), items = [];
    for (let i = 0; i < f.length;) { if (f[i] === f[i + 1]) { items.push([f[i], true]); i += 2; } else { items.push([f[i], false]); i++; } }
    let h = pie(K, v, 166) + radical(K, 110, 320, 56, 46), x = 128, o = 0;
    for (const [q, par] of items) {
      if (par) { const ox = 40 + o++ * 30; h += ficha(K, x + (ox - x) * s, 80 - Math.sin(Math.PI * s) * 24, q, 'fa') + K.f(1 - s, ficha(K, x + 26, 80, q, 'fa')); x += 60; }
      else { h += ficha(K, x, 80, q, 'fg'); x += 34; }
    }
    return h;
  };
  // Rectángulo de √p por √q y el cuadrado de la misma área. v { p, q, f, lp, lq, t, r }
  const rect = (v, K) => {
    const sc = 30, W = Math.sqrt(v.q) * sc, H = Math.sqrt(v.p) * sc, f = cl(v.f), S = Math.sqrt(v.p * v.q) * 22;
    let h = pie(K, v, 182) + K.r(50, 50, W, H, 'fa', 2) + K.t(50 + W / 2, 44, v.lq || `√${N(v.q)}`, 's ta') + K.t(44, 50 + H / 2 + 4, v.lp || `√${N(v.p)}`, 's tg', 'end');
    h += K.l(50, 58 + H, 50 + W, 58 + H, 'lm') + K.l(50, 54 + H, 50, 62 + H, 'lm') + K.l(50 + W, 54 + H, 50 + W, 62 + H, 'lm') + K.l(50, 50 + H, 50 + W, 50, 'lr');
    return h + K.f(f, K.ar(56 + W, 50 + H / 2, 194, 50 + S / 2, 'lo') + K.r(200, 50, S, S, 'fg', 2) + K.t(200 + S / 2, 44, 'misma área', 's tm'));
  };
  // El conjugado: el cuadrado de √a menos el de √b se reacomoda en un rectángulo. v { a, b, f, t, r }
  const conj = (v, K) => {
    const sc = 90 / Math.sqrt(v.a), A = 90, B = Math.sqrt(v.b) * sc, f = cl(v.f), x0 = 24, y0 = 40;
    let h = pie(K, v, 178) + K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fc', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fn d', 2);
    h += K.t(x0 + A / 2, y0 - 6, `√${N(v.a)}`, 's ta') + K.t(x0 + A - B / 2, y0 + A + 14, `√${N(v.b)}`, 's tm');
    h += K.l(x0 + A - B, y0, x0 + A - B, y0 + A - B, 'lr') + K.ar(x0 + A + 6, y0 + (A - B) / 2, 144, 58 + (A - B) / 2, 'lo');
    return h + K.f(f, K.r(150, 58, A + B, A - B, 'fa', 2) + K.t(150 + (A + B) / 2, 52, `√${N(v.a)} + √${N(v.b)}`, 's') + K.t(150, 58 + A - B + 16, `alto √${N(v.a)} − √${N(v.b)}`, 's', 'start'));
  };
  // Dos barras: la cuenta bien hecha y la del error (pueden ser negativas). v { a, b, la, lb, t, r }
  const barras2 = (v, K) => {
    const M = Math.max(Math.abs(v.a || 0), Math.abs(v.b || 0), 1e-9), s = 140 / M;
    const bar = (y, x, cls) => (x >= 0 ? K.r(170, y, x * s, 26, cls, 3) : K.r(170 + x * s, y, -x * s, 26, cls, 3));
    return pie(K, v, 178) + K.l(170, 40, 170, 150, 'lm') + bar(58, v.a || 0, 'fo') + K.t(170, 52, v.la || '', 's to') + bar(118, v.b || 0, 'ff') + K.t(170, 112, v.lb || '', 's tf');
  };
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 190) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ============================================================================================= 1 · potencias y exponentes
  xpLec('alg-21a', [
    ['Desde cero: doblar una hoja',
      mira(hoja, 'Toma una hoja de papel, dóblala por la mitad y cuenta las **capas** cada vez.', { n: 0, abre: 0, t: '', r: '' }, [
        ['Sin doblar, la hoja es una sola capa de papel.', { t: 'sin doblar', r: '1 capa' }],
        ['Un doblez por la mitad: ahora hay dos capas, una encima de la otra.', { n: 1, t: '1 doblez', r: '2 capas' }],
        ['Otro doblez: cada una de las dos capas se vuelve dos. Son cuatro.', { n: 2, t: '2 dobleces', r: '2 · 2 = 4 capas' }],
        ['Un tercer doblez duplica otra vez: ocho capas.', { n: 3, t: '3 dobleces', r: '2 · 2 · 2 = 8' }],
        ['Con cuatro dobleces son dieciséis. Al abrir la hoja se ven los rectángulos.', { n: 4, abre: 1, t: '4 dobleces, abierta', r: '2 · 2 · 2 · 2 = 16' }],
        ['Multiplicar el 2 cuatro veces se escribe corto: un 2 con un 4 pequeño arriba.', { r: '2⁴ = 16' }],
      ], 'Cada doblez multiplica las capas por 2: cuatro dobleces son 2⁴ = 16.'),
      xpHaz('dibujo', 'Dobla la hoja hasta que tenga **8** capas.', { dib: hoja, v: { n: 0, abre: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('n', 0, 6, 'dobleces')], metas: { n: 3 }, pista: 'Cada doblez duplica: 1, 2, 4… cuenta las veces.' }, 'Tres dobleces: 2 · 2 · 2 = 2³ = 8 capas.')],
    ['Base y exponente',
      mira(cajas, 'Una **potencia** es una multiplicación de factores iguales, escrita en corto.', { k: 2, niv: 1, t: '', r: '' }, [
        ['Una viajera lleva 2 maletas.', { t: '2 maletas', r: '2' }],
        ['Dentro de cada maleta hay 2 bolsos: 2 · 2 = 4 bolsos.', { niv: 2, t: 'bolsos en las maletas', r: '2 · 2 = 4' }],
        ['Y dentro de cada bolso, 2 estuches: 2 · 2 · 2 = 8 estuches.', { niv: 3, t: 'estuches en los bolsos', r: '2 · 2 · 2 = 8' }],
        ['El 2 que se repite se llama base. Se escribe grande.', { r: 'base: 2' }],
        ['Cuántas veces se repite se llama exponente. Va pequeño, arriba a la derecha.', { r: 'exponente: 3, o sea 2³' }],
        ['Se lee «dos a la tres» o «dos al cubo». Ojo: 2³ = 8, no 2 · 3 = 6.', { r: '2³ = 8' }],
      ], 'Base: el factor que se repite. Exponente: cuántas veces se repite.'),
      xpHaz('casillas', 'Escribe cada multiplicación como **potencia**.', { filas: [{ tex: '$6 \\cdot 6 \\cdot 6 \\cdot 6$', r: '6⁴' }, { tex: '$10 \\cdot 10 \\cdot 10$', r: '10³' }], fichas: ['6⁴', '4⁶', '10³', '30', '24'], pista: 'Cuenta cuántas veces aparece el factor: ese número es el exponente.' }, 'El factor es la base; las veces, el exponente.')],
    ['Cuadrados y cubos',
      mira(baldosas, '¿Por qué se dice «al cuadrado» y «al cubo»? Por las **baldosas** y los **cubitos**.', { s: 1, c: 0, t: '', r: '' }, [
        ['Un piso cuadrado de 3 baldosas de lado.', { s: 3, t: 'lado 3', r: '3 filas de 3' }],
        ['Tiene 3 filas de 3: 3 · 3 = 9 baldosas. Eso es 3², «tres al cuadrado».', { r: '3² = 9' }],
        ['Si el lado es 4, son 4 · 4 = 16 baldosas: 4².', { s: 4, t: 'lado 4', r: '4² = 16' }],
        ['Ahora apilamos capas iguales sobre un piso de 3 por 3: una caja de cubitos.', { s: 3, c: 1, t: 'una capa de 9', r: '9 cubitos' }],
        ['Con 3 capas de 9, el cubo tiene 3 · 3 · 3 = 27 cubitos. Eso es 3³.', { c: 3, t: '3 capas', r: '3³ = 27' }],
        ['El área multiplica el lado dos veces; el volumen, tres veces.', { r: 'lado² y arista³' }],
      ], 'Cuadrado: lado · lado = lado². Cubo: arista · arista · arista = arista³.'),
      xpHaz('dibujo', 'Arma un cubo de **2** cubitos por arista: pon el lado del piso y las capas.', { dib: baldosas, v: { s: 1, c: 0, t: '', r: '' }, alto: 268,
        manijas: [sl('s', 1, 6, 'lado del piso'), sl('c', 0, 6, 'capas')], metas: { s: 2, c: 2 }, pista: 'Un cubo tiene tantas capas como cubitos por lado.' }, '2 · 2 · 2 = 2³ = 8 cubitos.')],
    ['El signo y los paréntesis',
      mira(signos, 'Con números negativos, los **paréntesis** deciden qué se repite.', { n: 0, neg: 1, fuera: 0, k: 0, b: 2, t: '', r: '' }, [
        ['(−2)⁴ repite el −2 cuatro veces, porque está entre paréntesis.', { n: 4, t: '(−2)⁴', r: '(−2)(−2)(−2)(−2)' }],
        ['Menos por menos da más: cada pareja de negativos da positivo.', { k: 4, r: '(+4) · (+4) = 16' }],
        ['Sin paréntesis, en −2⁴ el exponente toca solo al 2, y el menos se pone al final.', { neg: 0, fuera: 1, k: 0, t: '−2⁴', r: '−(2 · 2 · 2 · 2) = −16' }],
        ['Con exponente impar, (−2)³: una pareja se cancela y un negativo queda solo.', { neg: 1, fuera: 0, n: 3, k: 3, t: '(−2)³', r: '(+4) · (−2) = −8' }],
        ['Regla: base negativa con exponente par da positivo; con impar, negativo.', { t: 'par: más · impar: menos', r: '(−2)⁴ = 16 · (−2)³ = −8' }],
        ['Con la base −1 se ve claro: (−1)¹⁰⁰ = 1 y (−1)¹⁰¹ = −1. Solo importa si el exponente es par.', { t: 'base −1', r: '(−1)¹⁰⁰ = 1 · (−1)¹⁰¹ = −1' }],
      ], 'El exponente toca solo lo que tiene pegado; un paréntesis incluye el signo.'),
      xpHaz('casillas', 'Pon el **valor** de cada potencia.', { filas: [{ tex: '$(-4)^2$', r: '16' }, { tex: '$-4^2$', r: '−16' }, { tex: '$(-1)^7$', r: '−1' }], fichas: ['16', '−16', '−1', '1', '8'], pista: 'Mira si el menos está dentro del paréntesis y si el exponente es par o impar.' }, 'Con paréntesis se eleva el signo; sin paréntesis, no.')],
    ['Exponente 1 y exponente 0',
      mira(escalera, 'Una **escalera de potencias** de 2: cada escalón hacia abajo divide entre 2.', { b: 2, hi: 4, lo: -3, k: 4, ver: 1, t: '', r: '' }, [
        ['Arriba está 2⁴ = 16. Un escalón abajo, 2³ = 8: se dividió entre 2.', { k: 3, t: 'bajar = dividir entre 2', r: '16 ÷ 2 = 8' }],
        ['Seguimos: 2² = 4 y 2¹ = 2. Con exponente 1 queda la base sola.', { k: 1, r: '2¹ = 2' }],
        ['Un escalón más: 2 ÷ 2 = 1. Ese escalón es 2⁰.', { k: 0, ver: 0, r: '2⁰ = 1' }],
        ['No es cero: el exponente 0 dice que no hay factores, y queda el 1 de partida.', { r: '2⁰ = 1, no 0' }],
        ['Pasa con cualquier base distinta de cero: 9⁰ = 1 y 100⁰ = 1.', { t: 'cualquier base', r: 'a⁰ = 1' }],
        ['El caso 0⁰ queda por fuera: bajar desde 0¹ = 0 obligaría a dividir entre cero.', { t: 'el caso 0⁰', r: 'sin valor en esta lección' }],
      ], 'Exponente 1: la base sola. Exponente 0: siempre 1.'),
      xpHaz('casillas', 'Completa con lo que vale cada una.', { filas: [{ tex: '$12^1$', r: '12' }, { tex: '$12^0$', r: '1' }, { tex: '$0^4$', r: '0' }], fichas: ['12', '1', '0', '120', '4'], pista: 'Exponente 1 deja la base; exponente 0 deja 1; cero por cero da cero.' }, '12¹ = 12, 12⁰ = 1 y 0⁴ = 0.')],
    ['Exponente negativo',
      mira(escalera, '¿Y si seguimos **bajando** después de 2⁰? Aparecen los exponentes negativos.', { b: 2, hi: 4, lo: -3, k: 0, ver: 0, t: '', r: '' }, [
        ['Desde 2⁰ = 1 bajamos: 1 ÷ 2 es un medio. Ese escalón es 2⁻¹.', { k: -1, ver: -1, r: '2⁻¹ = 1/2' }],
        ['Otro escalón: un medio entre 2 es un cuarto. 2⁻² = 1/4.', { k: -2, ver: -2, r: '2⁻² = 1/4' }],
        ['Y 2⁻³ = 1/8: un octavo, como partir una arepa en 8 pedazos.', { k: -3, ver: -3, r: '2⁻³ = 1/8' }],
        ['Fíjate: 1/8 es 1 entre 2³. El signo menos manda la potencia abajo.', { r: '2⁻³ = 1/2³' }],
        ['Un exponente negativo no da un número negativo: da un pedazo pequeño.', { t: 'negativo no es menor que cero', r: '2⁻³ es positivo' }],
        ['Con base 10 pasa igual: 10⁻² = 1/100 = 0.01, como un centavo de cada peso.', { b: 10, hi: 2, lo: -3, k: -2, ver: -3, t: 'en la escalera de 10', r: '10⁻² = 0.01' }],
      ], 'a⁻ⁿ = 1/aⁿ: el exponente negativo da el recíproco de la potencia.'),
      xpHaz('dibujo', 'En la escalera de **10**, lleva la marca al escalón que vale $\\tfrac{1}{1000}$.', { dib: escalera, v: { b: 10, hi: 3, lo: -3, k: 3, ver: 1, t: 'cada escalón abajo: ÷ 10', r: '' }, alto: 244,
        manijas: [sl('k', -3, 3, 'escalón')], metas: { k: -3 }, pista: 'Cada escalón abajo divide entre 10: 10, 1, 1/10…' }, '10⁻³ = 1/10³ = 1/1000.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro tropiezos típicos con las potencias. Míralos una vez para **no caer** en ellos.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: confundir 3⁴ con 3 · 4. Uno es 81 y el otro, 12.', { a: 81, b: 12, la: '3⁴ = 81', lb: '3 · 4 = 12', t: 'repetir no es multiplicar por' }],
        ['Error 2: creer que 5⁰ es 0. Bajando la escalera, 5⁰ = 1.', { a: 1, b: 0, la: '5⁰ = 1', lb: '0 está mal', t: 'exponente cero' }],
        ['Error 3: creer que 4⁻¹ es negativo. Es un cuarto, mayor que cero.', { a: 0.25, b: -4, la: '4⁻¹ = 1/4', lb: '−4 está mal', t: 'exponente negativo' }],
        ['Error 4: olvidar el paréntesis. (−6)² = 36, pero −6² = −36.', { a: 36, b: -36, la: '(−6)² = 36', lb: '−6² = −36', t: 'el paréntesis cuenta' }],
        ['Error 5: cambiar el orden. 2³ = 8 pero 3² = 9: base y exponente no se intercambian.', { a: 8, b: 9, la: '2³ = 8', lb: '3² = 9', t: 'el orden importa' }],
        ['Antes de calcular, pregúntate qué se repite y cuántas veces.', { t: '¿qué se repite?', r: 'base y exponente' }],
      ], 'Repetir no es multiplicar por el exponente; a⁰ = 1; a⁻¹ es un pedazo.'),
      xpHaz('casillas', 'Pon el valor correcto, no el del error.', { filas: [{ tex: '$2^5$', r: '32' }, { tex: '$8^0$', r: '1' }, { tex: '$10^{-1}$', r: '0.1' }], fichas: ['32', '10', '1', '0', '0.1', '−10'], pista: 'Desarma cada potencia: cinco doses, ningún factor y un décimo.' }, '2⁵ = 32, 8⁰ = 1 y 10⁻¹ = 0.1.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un aviso se reenvía: cada persona lo manda a **3** personas nuevas. ¿En cuántas rondas llega a **81** personas nuevas a la vez?', { dib: arbol, v: { k: 3, n: 0, t: '', r: '' }, alto: 244,
        manijas: [sl('n', 0, 5, 'rondas')], metas: { n: 4 }, pista: 'En cada ronda las personas nuevas se multiplican por 3: 3, 9…' }, '3 · 3 · 3 · 3 = 3⁴ = 81: cuatro rondas.')],
  ], 'Una potencia repite un factor: la base se multiplica tantas veces como diga el exponente.');

  // ============================================================================================= 2 · leyes de los exponentes
  xpLec('alg-21b', [
    ['Desde cero: juntar filas de factores',
      mira(tren, 'Una potencia es una **fila de factores** iguales. ¿Qué pasa al juntar dos filas?', { a: 0, c: 0, q: 0, b: 3, t: '', r: '' }, [
        ['Aquí está 3²: una fila con dos factores 3.', { a: 2, t: '3²', r: '3 · 3' }],
        ['Y aquí 3⁴: otra fila con cuatro factores 3.', { c: 4, t: '3² y 3⁴', r: '3 · 3 · 3 · 3' }],
        ['Multiplicarlas es poner una fila detrás de la otra.', { t: '3² · 3⁴', r: '2 + 4 factores' }],
        ['En total hay seis factores 3: el resultado es 3⁶.', { r: '3² · 3⁴ = 3⁶' }],
        ['Con la misma base, los exponentes se suman. La base no cambia.', { t: 'misma base', r: 'aᵐ · aⁿ = aᵐ⁺ⁿ' }],
        ['Otro ejemplo: 3¹ · 3³. Un factor y tres factores son cuatro: 3⁴ = 81.', { a: 1, c: 3, t: '3¹ · 3³', r: '1 + 3 = 4, o sea 3⁴' }],
        ['Con letras es igual: m⁵ · m² = m⁷, aunque no sepamos cuánto vale m.', { t: 'con letras', r: 'm⁵ · m² = m⁷' }],
      ], 'Juntar potencias de la misma base suma los exponentes.'),
      xpHaz('casillas', 'Junta las filas en **una** potencia.', { filas: [{ tex: '$5^2 \\cdot 5^3$', r: '5⁵' }, { tex: '$y \\cdot y^6$', r: 'y⁷' }], fichas: ['5⁵', '5⁶', '25⁵', 'y⁷', 'y⁶'], pista: 'Suma los exponentes; una letra sola tiene exponente 1.' }, '2 + 3 = 5 y 1 + 6 = 7.')],
    ['Dividir: cancelar factores',
      mira(tren, 'Dividir potencias de la misma base es **tachar** factores iguales arriba y abajo.', { a: 5, c: 2, q: 1, tacha: 0, b: 6, t: '', r: '' }, [
        ['6⁵ ÷ 6²: arriba cinco factores 6 y abajo dos.', { t: '6⁵ / 6²', r: 'arriba 5, abajo 2' }],
        ['Cada 6 de abajo se cancela con uno de arriba, porque 6 ÷ 6 = 1.', { tacha: 1, r: 'se tachan 2 parejas' }],
        ['Arriba quedan 5 − 2 = 3 factores: el resultado es 6³.', { r: '6⁵ ÷ 6² = 6³' }],
        ['Si arriba y abajo hay los mismos, se tachan todos y queda 1, que es 6⁰.', { a: 3, c: 3, t: '6³ / 6³', r: '6⁰ = 1' }],
        ['Si sobran abajo, como en 6² ÷ 6⁵, quedan tres abajo: 1/6³ = 6⁻³.', { a: 2, c: 5, t: '6² / 6⁵', r: '2 − 5 = −3' }],
        ['Regla: al dividir con la misma base, exponente de arriba menos el de abajo.', { r: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' }],
        ['Comprobación con números: 6⁵ ÷ 6² = 7 776 ÷ 36 = 216, y 6³ también es 216.', { a: 5, c: 2, t: 'comprobación', r: '7 776 ÷ 36 = 216 = 6³' }],
      ], 'Dividir potencias de igual base resta los exponentes: arriba menos abajo.'),
      xpHaz('casillas', 'Divide restando exponentes.', { filas: [{ tex: '$\\tfrac{4^7}{4^3}$', r: '4⁴' }, { tex: '$\\tfrac{y^2}{y^6}$', r: 'y⁻⁴' }], fichas: ['4⁴', '4¹⁰', '1⁴', 'y⁻⁴', 'y⁴', 'y³'], pista: 'Arriba menos abajo, aunque dé negativo.' }, '7 − 3 = 4 y 2 − 6 = −4.')],
    ['Paquetes: potencia de potencia',
      mira(paq, 'A veces una potencia entera se repite: es una **potencia de potencia**.', { c: 1, a: 2, b: 5, abre: 0, t: '', r: '' }, [
        ['(5²)³ son tres paquetes iguales y cada paquete es 5².', { c: 3, t: '(5²)³', r: '5² · 5² · 5²' }],
        ['Abrimos los paquetes: cada uno trae dos factores 5.', { abre: 1, r: '2 + 2 + 2 factores' }],
        ['Tres paquetes de dos factores son 3 · 2 = 6 factores: 5⁶.', { r: '(5²)³ = 5⁶' }],
        ['Con cuatro paquetes de 5³ serían 4 · 3 = 12 factores.', { c: 4, a: 3, abre: 0, t: '(5³)⁴', r: '5³ · 5³ · 5³ · 5³' }],
        ['Al abrirlos: 3 + 3 + 3 + 3 = 12. Se multiplican los exponentes.', { abre: 1, r: '(aᵐ)ⁿ = aᵐ·ⁿ' }],
        ['Ojo: (5³)⁴ no es 5⁷. Los paquetes multiplican exponentes; juntar filas los suma.', { t: 'no confundir', r: '(5³)⁴ = 5¹² y no 5⁷' }],
      ], 'Potencia de una potencia: los exponentes se multiplican.'),
      xpHaz('casillas', 'Escribe como **una** potencia.', { filas: [{ tex: '$(7^4)^2$', r: '7⁸' }, { tex: '$(x^5)^3$', r: 'x¹⁵' }], fichas: ['7⁸', '7⁶', '49⁴', 'x¹⁵', 'x⁸'], pista: 'Cuántos paquetes por cuántos factores en cada uno.' }, '4 · 2 = 8 y 5 · 3 = 15.')],
    ['Repartir el exponente',
      mira(grupos, 'Si dentro del paréntesis hay una **multiplicación**, el exponente le llega a cada factor.', { n: 2, num: '3', l: 'a', f: 0, t: '', r: '' }, [
        ['(3a)² es el paquete 3a escrito dos veces.', { t: '(3a)²', r: '(3a) · (3a)' }],
        ['Se reacomodan: los números con los números y las letras con las letras.', { f: 1, r: '3 · 3 · a · a' }],
        ['Queda 3² · a² = 9a². El exponente llegó a los dos factores.', { r: '(3a)² = 9a²' }],
        ['Con (5b)³: tres copias que se reacomodan en 5 · 5 · 5 · b · b · b.', { n: 3, num: '5', l: 'b', f: 0, t: '(5b)³', r: '' }],
        ['Queda 5³ · b³ = 125b³.', { f: 1, r: '(5b)³ = 125b³' }],
        ['Con fracciones pasa igual: (2/7)² = 2² / 7² = 4/49.', { t: 'en fracciones', r: '(a/b)ⁿ = aⁿ/bⁿ' }],
        ['Pero si adentro hay una suma, como (3 + a)², el exponente no se reparte.', { t: 'solo con multiplicación', r: '(3 + a)² ≠ 9 + a²' }],
      ], 'El exponente de un paréntesis llega a cada factor de adentro.'),
      xpHaz('casillas', 'Reparte el exponente.', { filas: [{ tex: '$(4y)^2$', r: '16y²' }, { tex: '$\\left(\\tfrac{1}{3}\\right)^3$', r: '1/27' }], fichas: ['16y²', '4y²', '8y', '1/27', '1/9', '3/27'], pista: 'Eleva cada factor; en la fracción, arriba y abajo.' }, '4² · y² = 16y² y 1³/3³ = 1/27.')],
    ['Primero la misma base',
      mira(paq, 'Las leyes solo sirven con la **misma base**. A veces hay que cambiar la base primero.', { c: 3, a: 2, b: 2, abre: 0, et: '4', t: '', r: '' }, [
        ['Queremos 4³ · 2⁴, pero las bases son distintas: 4 y 2.', { t: '4³ · 2⁴', r: 'bases distintas' }],
        ['Cada 4 es 2 · 2. Abrimos las tres cajas de 4.', { abre: 1, r: '4 = 2²' }],
        ['Entonces 4³ = (2²)³ = 2⁶: seis factores 2.', { r: '4³ = 2⁶' }],
        ['Ahora sí hay una sola base: 2⁶ · 2⁴ = 2¹⁰.', { r: '2⁶ · 2⁴ = 2¹⁰' }],
        ['Nunca se juntan las bases: 4³ · 2⁴ no es 8⁷.', { t: 'error típico', r: '8⁷ está mal' }],
        ['Otro caso: 27 = 3³, así que 27² · 3 = 3⁶ · 3 = 3⁷.', { t: '27² · 3', r: '= 3⁶ · 3 = 3⁷' }],
        ['Pregunta clave antes de cada ley: ¿las bases ya son iguales? Si no, se descomponen.', { t: 'pregunta clave', r: 'misma base primero' }],
      ], 'Antes de usar una ley, escribe todo con la misma base.'),
      xpHaz('casillas', 'Pasa todo a base **2**.', { filas: [{ tex: '$8$', r: '2³' }, { tex: '$8^2 \\cdot 2$', r: '2⁷' }], fichas: ['2³', '2⁴', '2⁷', '16³', '2⁶'], pista: '8 es 2 · 2 · 2; luego paquetes y juntar.' }, '8 = 2³; 8² = 2⁶ y 2⁶ · 2 = 2⁷.')],
    ['Varias leyes seguidas',
      mira(torre, 'Una cuenta larga son varias leyes, **una por paso**. Las vemos con una torre de factores.', { n: 0, x: 0, g: 3, t: '(a³)² · a² ÷ a⁵', r: '' }, [
        ['Simplifiquemos (a³)² · a² ÷ a⁵ paso a paso.', { t: '(a³)² · a² ÷ a⁵', r: 'torre vacía' }],
        ['Paréntesis primero: dos paquetes de tres son seis factores a.', { n: 6, r: '(a³)² = a⁶' }],
        ['Juntamos a²: dos factores más, la torre llega a ocho.', { n: 8, r: 'a⁶ · a² = a⁸' }],
        ['Dividir entre a⁵ tacha cinco factores de la torre.', { x: 5, r: 'a⁸ ÷ a⁵' }],
        ['Quedan tres: el resultado es a³.', { r: '= a³' }],
        ['Orden: paréntesis, después juntar y al final dividir.', { t: 'una ley por paso', r: 'a³' }],
        ['Comprobación con a = 2: (2³)² · 2² ÷ 2⁵ = 64 · 4 ÷ 32 = 8, que es 2³.', { r: 'con a = 2: 8 = 2³' }],
      ], 'Paso a paso: paréntesis, juntar, dividir.'),
      xpHaz('dibujo', 'Arma la torre de $(b^2)^4$: mueve cuántos factores **b** tiene.', { dib: torre, v: { n: 0, x: 0, g: 2, t: '(b²)⁴', r: '' }, alto: 236,
        manijas: [sl('n', 0, 12, 'factores b')], metas: { n: 8 }, pista: 'Cuatro paquetes de dos factores cada uno.' }, '(b²)⁴ = b⁸: ocho factores.')],
    ['Errores comunes',
      mira(binomio, 'El error más famoso: elevar una **suma** como si fuera una multiplicación.', { a: 2, b: 3, rej: 0, rect: 0, t: '', r: '' }, [
        ['Muchos creen que (2 + 3)² es 2² + 3² = 13.', { t: '(2 + 3)²', r: '¿2² + 3² = 13?' }],
        ['Dibujemos el cuadrado de lado 2 + 3 = 5: tiene 25 baldosas.', { rej: 1, r: '5² = 25' }],
        ['Los cuadrados de 2 y de 3 solo cubren 4 + 9 = 13.', { r: '4 + 9 = 13' }],
        ['Faltan dos rectángulos de 2 · 3 = 6 baldosas cada uno.', { rect: 1, r: '2 · 6 = 12' }],
        ['Completo: 4 + 12 + 9 = 25. Así, (a + b)² = a² + 2ab + b².', { r: '4 + 12 + 9 = 25' }],
        ['Y otro error: 2³ · 2⁴ no es 4⁷. La base se queda: 2⁷.', { t: 'la base no cambia', r: '2³ · 2⁴ = 2⁷' }],
      ], 'Una suma al cuadrado trae dos rectángulos más; al juntar potencias la base no cambia.'),
      xpHaz('casillas', 'Pon el valor correcto de cada una.', { filas: [{ tex: '$(1 + 4)^2$', r: '25' }, { tex: '$1^2 + 4^2$', r: '17' }, { tex: '$3^2 \\cdot 3^3$', r: '3⁵' }], fichas: ['25', '17', '3⁵', '9⁵', '3⁶'], pista: 'En la primera suma adentro antes de elevar; en la última, la base se queda.' }, '5² = 25, 1 + 16 = 17 y 3²⁺³ = 3⁵.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una memoria guarda $2^{20}$ bytes y cada foto ocupa $2^{10}$ bytes. ¿Cuántas fotos caben? Arma la torre del **exponente**.', { dib: torre, v: { n: 0, x: 0, g: 1, t: '2²⁰ ÷ 2¹⁰ = 2^?', r: '' }, alto: 236,
        manijas: [sl('n', 0, 20, 'exponente')], metas: { n: 10 }, pista: 'Dividir potencias de la misma base resta los exponentes.' }, '2²⁰ ÷ 2¹⁰ = 2¹⁰ = 1024 fotos.')],
  ], 'Las leyes cuentan factores: juntar suma, dividir resta y los paquetes multiplican.');

  // ============================================================================================= 3 · raíces y exponentes racionales
  xpLec('alg-22a', [
    ['Desde cero: del área al lado',
      mira(lote, 'Un lote cuadrado mide **49 m²**. ¿Cuánto mide cada lado? Probemos.', { s: 0, rej: 0, m: 10, t: 'área: 49 m²', r: '' }, [
        ['Probamos con lado 5: 5 · 5 = 25 m². Se queda corto.', { s: 5, r: '5² = 25' }],
        ['Con lado 8: 8 · 8 = 64 m². Se pasa.', { s: 8, r: '8² = 64' }],
        ['Con lado 7: 7 · 7 = 49 m². ¡Justo!', { s: 7, rej: 1, r: '7² = 49' }],
        ['Buscar el lado a partir del área se llama sacar la raíz cuadrada.', { r: '√49 = 7' }],
        ['El símbolo √ pregunta: ¿qué número multiplicado por sí mismo da esto?', { t: '√ deshace el cuadrado', r: '√49 = 7' }],
        ['No hay que probar a ciegas: 49 termina en 9, así que el lado termina en 3 o en 7.', { r: 'termina en 3 o en 7' }],
      ], 'La raíz cuadrada convierte el área de un cuadrado en su lado.'),
      xpHaz('dibujo', 'Un patio cuadrado tiene **36 m²**. Mueve su lado.', { dib: lote, v: { s: 1, rej: 0, m: 10, t: 'área: 36 m²', r: '' }, alto: 246,
        manijas: [sl('s', 1, 10, 'lado (m)')], metas: { s: 6 }, pista: 'Busca el número que por sí mismo da 36.' }, '6 · 6 = 36: √36 = 6.')],
    ['Deshacer la potencia',
      mira(baldosas, 'La **raíz** es lo contrario de la potencia: la deshace.', { s: 5, c: 0, t: '', r: '' }, [
        ['5² = 25, entonces √25 = 5. Del área volvemos al lado.', { t: 'cuadrado', r: '√25 = 5' }],
        ['Con cubos: un cubo de 27 cubitos, ¿cuántos van por arista?', { s: 3, c: 3, t: '27 cubitos', r: '? · ? · ? = 27' }],
        ['3 · 3 · 3 = 27: la arista es 3. Eso es la raíz cúbica.', { r: '∛27 = 3' }],
        ['El numerito de la raíz se llama índice: dice cuántos factores iguales se buscan.', { s: 2, c: 2, t: '∛8', r: '2 · 2 · 2 = 8' }],
        ['Si no hay numerito, el índice es 2: es la raíz cuadrada.', { c: 0, t: 'sin numerito: índice 2', r: '√4 = 2' }],
        ['Lo de adentro se llama radicando. En ∛8, el radicando es 8.', { s: 2, c: 2, t: '∛8', r: 'índice 3, radicando 8' }],
      ], 'La raíz de índice n busca n factores iguales que den el radicando.'),
      xpHaz('casillas', 'Deshaz cada potencia.', { filas: [{ tex: '$\\sqrt{49}$', r: '7' }, { tex: '$\\sqrt[3]{1000}$', r: '10' }, { tex: '$\\sqrt[5]{32}$', r: '2' }], fichas: ['7', '10', '2', '24', '333', '16'], pista: 'El índice dice cuántas veces se repite el factor. Comprueba multiplicando.' }, '7² = 49, 10³ = 1000 y 2⁵ = 32.')],
    ['Raíces que no son exactas',
      mira(recta, '¿Qué pasa con √20? No hay un entero que por sí mismo dé 20. Vamos a **acotarla**.', { hi: 10, k: -1, sq: 0, n: 20, pt: 0, t: '', r: '' }, [
        ['Los cuadrados perfectos son 1, 4, 9, 16, 25… Los ponemos sobre la recta.', { sq: 1, t: 'cuadrados perfectos' }],
        ['20 no es un cuadrado perfecto: su raíz no es un número entero.', { t: '√20', r: '20 no está en la lista' }],
        ['20 queda entre 16 y 25, que son 4² y 5².', { k: 4, r: '16 < 20 < 25' }],
        ['Entonces √20 está entre 4 y 5.', { r: '4 < √20 < 5' }],
        ['Más cerca de 4, porque 20 está más cerca de 16: √20 ≈ 4.47.', { pt: 1, r: '√20 ≈ 4.47' }],
        ['Encerrar la raíz entre dos enteros seguidos se llama acotar.', { t: 'acotar', r: '' }],
      ], 'Una raíz inexacta queda entre las raíces de los cuadrados perfectos vecinos.'),
      xpHaz('dibujo', '¿Entre qué enteros está $\\sqrt{30}$? Arrastra el tramo.', { dib: recta, v: { hi: 10, k: 0, sq: 1, n: 0, pt: 0, t: '√30', r: '' }, alto: 186,
        manijas: [{ k: 'k', min: 0, max: 9, paso: 1, en: v => [30 + (v.k + 0.5) * 28, 96], de: x => (x - 30) / 28 - 0.5 }], metas: { k: 5 }, pista: 'Busca los cuadrados perfectos que rodean a 30.' }, '25 < 30 < 36: entre 5 y 6.')],
    ['Índice par y números negativos',
      mira(signos, '¿Tiene raíz un número **negativo**? Depende del índice.', { n: 2, neg: 0, fuera: 0, k: 0, b: 5, t: '', r: '' }, [
        ['5 · 5 = 25. Y también (−5) · (−5) = 25: menos por menos da más.', { neg: 1, k: 2, t: '(−5)²', r: '= 25, positivo' }],
        ['Ningún número real multiplicado por sí mismo da negativo.', { t: '√(−25)', r: 'no existe en los reales' }],
        ['Por acuerdo, √25 es la raíz positiva: √25 = 5.', { neg: 0, k: 0, t: '√25', r: '= 5' }],
        ['Con índice impar sí se puede: (−2)³ = −8.', { n: 3, neg: 1, k: 3, b: 2, t: '(−2)³', r: '= −8' }],
        ['Entonces ∛(−8) = −2: la raíz impar conserva el signo.', { t: '∛(−8)', r: '= −2' }],
        ['Por eso una calculadora marca error con √(−4): ningún número real sirve.', { t: '√(−4)', r: 'error en los reales' }],
      ], 'Índice par: un negativo adentro no tiene raíz real. Índice impar: el signo se conserva.'),
      xpHaz('casillas', 'Pon el resultado, o **no existe**.', { filas: [{ tex: '$\\sqrt[3]{-64}$', r: '−4' }, { tex: '$\\sqrt{-1}$', r: 'no existe' }, { tex: '$\\sqrt[3]{-1000}$', r: '−10' }], fichas: ['−4', 'no existe', '−10', '4', '10', '−1'], pista: 'Mira si el índice es par o impar antes de buscar el número.' }, 'Impar conserva el signo; par con negativo no existe.')],
    ['Raíz y cuadrado se deshacen',
      mira(lote, 'Si elevas al cuadrado y luego sacas la raíz, **vuelves** al número de partida. Casi siempre.', { s: 0, rej: 0, m: 10, t: '', r: '' }, [
        ['Un lado de 6 m da un lote de 36 m². La raíz de 36 devuelve el lado: 6.', { s: 6, rej: 1, t: 'área: 36 m²', r: '√(6²) = 6' }],
        ['Con lado 9 pasa lo mismo: 9² = 81 y √81 = 9. La raíz deshace el cuadrado.', { s: 9, t: 'área: 81 m²', r: '√(9²) = 9' }],
        ['Y al revés: un lote de lado √50 tiene un área de justo 50, porque (√50)² = 50.', { s: 7, rej: 0, t: 'lado √50, casi 7 m', r: '(√50)² = 50' }],
        ['Cuidado con los negativos: (−6)² = 36, pero √36 = 6. El resultado sale positivo.', { s: 6, rej: 1, t: '(−6)² = 36', r: '√((−6)²) = 6, no −6' }],
        ['Un lado nunca es negativo: la raíz cuadrada siempre entrega el valor positivo.', { r: '√(x²) ≥ 0' }],
        ['Con raíz cúbica no pasa eso: ∛((−2)³) = ∛(−8) = −2, el signo se conserva.', { t: 'índice impar', r: '∛((−2)³) = −2' }],
      ], 'La raíz cuadrada deshace el cuadrado, pero siempre entrega el valor positivo.'),
      xpHaz('casillas', 'Deshaz cada pareja de raíz y cuadrado.', { filas: [{ tex: '$\\sqrt{17^2}$', r: '17' }, { tex: '$(\\sqrt{13})^2$', r: '13' }, { tex: '$\\sqrt{(-7)^2}$', r: '7' }], fichas: ['17', '13', '7', '−7', '289', '169'], pista: 'La raíz y el cuadrado se deshacen; la raíz cuadrada nunca entrega un negativo.' }, '√(17²) = 17, (√13)² = 13 y √((−7)²) = √49 = 7.')],
    ['Exponente fraccionario',
      mira(baldosas, 'Un exponente también puede ser una **fracción**. El de abajo dice la raíz.', { s: 3, c: 0, t: '', r: '' }, [
        ['9 a la 1/2 significa √9 = 3: el lado de un cuadrado de 9 baldosas.', { t: '9 a la 1/2', r: '= √9 = 3' }],
        ['¿Por qué? Porque 9 a la 1/2 por sí mismo da 9 a la 1/2 + 1/2, o sea 9.', { r: '1/2 + 1/2 = 1' }],
        ['Y 8 a la 1/3 es ∛8 = 2: el cubo de 8 cubitos tiene arista 2.', { s: 2, c: 2, t: '8 a la 1/3', r: '∛8 = 2' }],
        ['Ahora 8 a la 2/3: primero la raíz cúbica, 2; después al cuadrado, 4.', { c: 0, t: '8 a la 2/3', r: '(∛8)² = 2² = 4' }],
        ['Regla: el número de abajo es la raíz y el de arriba, la potencia.', { r: 'a^(m/n) = (ⁿ√a)ᵐ' }],
        ['Otro: 32 a la 3/5. La raíz quinta de 32 es 2, y 2³ = 8.', { s: 2, c: 0, t: '32 a la 3/5', r: '(⁵√32)³ = 2³ = 8' }],
      ], 'a^(m/n): primero la raíz de índice n y después la potencia m.'),
      xpHaz('casillas', 'Calcula cada exponente fraccionario.', { filas: [{ tex: '$25^{1/2}$', r: '5' }, { tex: '$1000^{1/3}$', r: '10' }, { tex: '$4^{3/2}$', r: '8' }], fichas: ['5', '10', '8', '12.5', '6', '333'], pista: 'Primero la raíz que dice el de abajo, después la potencia de arriba.' }, '√25 = 5, ∛1000 = 10 y (√4)³ = 8.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro errores típicos con raíces. Las barras comparan lo **correcto** con el error.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: la raíz no se reparte en una suma. √(9 + 16) no es √9 + √16.', { a: 5, b: 7, la: '√(9 + 16) = 5', lb: '√9 + √16 = 7', t: 'raíz de una suma' }],
        ['Primero se suma adentro: 9 + 16 = 25, y √25 = 5. No 3 + 4 = 7.', { r: '√25 = 5' }],
        ['Error 2: confundir la raíz con la mitad. √36 = 6, no 18.', { a: 6, b: 18, la: '√36 = 6', lb: '36 ÷ 2 = 18', t: 'raíz no es mitad', r: '' }],
        ['Error 3: decir que √(−25) = −5. No existe, porque (−5)² = 25.', { a: 0, b: -5, la: '√(−25): no existe', lb: '−5 está mal', t: 'índice par' }],
        ['Error 4: leer 8 a la 1/3 como 8/3. Es ∛8 = 2.', { a: 2, b: 2.67, la: '8 a la 1/3 = 2', lb: '8/3 ≈ 2.67', t: 'exponente fraccionario' }],
      ], 'La raíz no se reparte en sumas, no es la mitad y con índice par no admite negativos.'),
      xpHaz('casillas', 'Pon el valor correcto de cada una.', { filas: [{ tex: '$\\sqrt{144 + 25}$', r: '13' }, { tex: '$\\sqrt{144} + \\sqrt{25}$', r: '17' }], fichas: ['13', '17', '169', '12.5'], pista: 'En la primera se suma adentro antes de sacar la raíz.' }, '√169 = 13, pero 12 + 5 = 17.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una huerta cuadrada tiene **400 m²** y se va a cercar. Mueve el lado: ¿cuántos metros de cerca lleva **cada** lado?', { dib: lote, v: { s: 1, rej: 0, m: 25, t: 'área: 400 m²', r: '' }, alto: 246,
        manijas: [sl('s', 1, 25, 'lado (m)')], metas: { s: 20 }, pista: 'Busca el número que por sí mismo da 400: piensa en 4 y en 100.' }, '20 · 20 = 400: cada lado mide 20 m.')],
  ], 'La raíz deshace la potencia: busca factores iguales, y el exponente fraccionario la escribe.');

  // ============================================================================================= 4 · simplificar y racionalizar
  xpLec('alg-22b', [
    ['Desde cero: ladrillos de largo √2',
      mira(ladr, 'Imagina **ladrillos** que miden √2 de largo, casi 1.41. ¿Qué medidas se arman con ellos?', { rad: 2, k: 0, n: 0, esc: 40, t: '', r: '' }, [
        ['Un ladrillo mide √2: casi 1.41 de largo.', { k: 1, t: 'un ladrillo de √2', r: '√2 ≈ 1.41' }],
        ['Dos ladrillos en fila miden 2√2, casi 2.83.', { k: 2, r: '2√2 ≈ 2.83' }],
        ['Ahora una viga de √8. Mide… ¡lo mismo!', { n: 8, t: 'viga de √8', r: '√8 ≈ 2.83' }],
        ['Porque 8 = 4 · 2 y √4 = 2: √8 = 2√2.', { r: '√8 = √(4 · 2) = 2√2' }],
        ['Con tres ladrillos: 3√2 = √(9 · 2) = √18.', { k: 3, n: 18, t: 'viga de √18', r: '3√2 = √18' }],
        ['Simplificar una raíz es contar cuántos ladrillos iguales caben en ella.', { t: 'simplificar', r: 'k√n = √(k² · n)' }],
      ], 'k√n = √(k² · n): el número de afuera entra a la raíz elevado al cuadrado.'),
      xpHaz('dibujo', '¿Cuántos ladrillos de $\\sqrt5$ miden lo mismo que una viga de $\\sqrt{45}$?', { dib: ladr, v: { rad: 5, k: 1, n: 45, esc: 40, t: '', r: '' }, alto: 236,
        manijas: [sl('k', 1, 6, 'ladrillos')], metas: { k: 3 }, pista: '45 es 9 por 5, y la raíz de 9 es 3.' }, '√45 = √(9 · 5) = 3√5.')],
    ['Sacar factores de la raíz',
      mira(rad, '¿Cómo se simplifica √72? Se buscan **parejas** de factores iguales.', { n: 72, sale: 0, t: '√72', r: '' }, [
        ['Partimos 72 en factores primos: 2 · 2 · 2 · 3 · 3.', { r: '72 = 2 · 2 · 2 · 3 · 3' }],
        ['Buscamos parejas de factores iguales: dos doses y dos treses.', { r: '(2 · 2) · 2 · (3 · 3)' }],
        ['De cada pareja sale un solo factor, porque √(2 · 2) = 2.', { sale: 1, r: 'salen un 2 y un 3' }],
        ['Afuera queda 2 · 3 = 6 y adentro el 2 que no tenía pareja.', { r: '√72 = 6√2' }],
        ['Atajo: 72 = 36 · 2, y 36 es un cuadrado perfecto: √36 = 6.', { t: 'el cuadrado perfecto más grande', r: '√72 = √36 · √2 = 6√2' }],
        ['Comprobación: 6√2 ≈ 6 · 1.414 ≈ 8.49, y √72 ≈ 8.49. Coinciden.', { r: '6√2 ≈ 8.49 ≈ √72' }],
      ], 'De cada pareja de factores iguales sale uno; lo que no tiene pareja se queda adentro.'),
      xpHaz('casillas', 'Simplifica al máximo.', { filas: [{ tex: '$\\sqrt{50}$', r: '5√2' }, { tex: '$\\sqrt{20}$', r: '2√5' }, { tex: '$\\sqrt{80}$', r: '4√5' }], fichas: ['5√2', '2√5', '4√5', '25√2', '10√2', '2√20'], pista: 'Busca el cuadrado perfecto más grande que divide a cada número.' }, '50 = 25 · 2, 20 = 4 · 5 y 80 = 16 · 5.')],
    ['Sumar radicales semejantes',
      mira(ladr, 'Las raíces se suman como objetos: solo se juntan las que son **iguales**.', { rad: 5, k: 0, n: 0, esc: 18, t: '', r: '' }, [
        ['3√5 son tres ladrillos de √5.', { k: 3, t: '3√5 + 4√5', r: 'tres ladrillos' }],
        ['4√5 son cuatro más. Juntos son siete ladrillos: 7√5.', { k: 7, r: '3√5 + 4√5 = 7√5' }],
        ['Se suman como manzanas: 3 manzanas y 4 manzanas son 7 manzanas.', { r: '3a + 4a = 7a' }],
        ['Si los ladrillos son distintos, como √2 + √3, no se juntan en uno.', { rad: 2, k: 1, esc: 40, t: '√2 + √3', r: 'no es √5' }],
        ['A veces se parecen después de simplificar: √8 + √2 = 2√2 + √2 = 3√2.', { k: 3, t: '√8 + √2', r: '= 3√2' }],
        ['Igual al restar: 5√3 − 2√3 = 3√3. De cinco ladrillos se quitan dos.', { rad: 3, k: 3, t: '5√3 − 2√3', r: '= 3√3' }],
      ], 'Solo se suman raíces iguales: se suman los números de afuera.'),
      xpHaz('casillas', 'Suma las raíces.', { filas: [{ tex: '$2\\sqrt7 + 5\\sqrt7$', r: '7√7' }, { tex: '$\\sqrt{18} + \\sqrt{2}$', r: '4√2' }], fichas: ['7√7', '10√7', '4√2', '√20', '7√14'], pista: 'Simplifica primero; después suma los números de afuera.' }, '2 + 5 = 7 y √18 = 3√2, más √2.')],
    ['Multiplicar y dividir radicales',
      mira(rect, 'Para multiplicar o dividir raíces del mismo índice se opera **por dentro**.', { p: 2, q: 8, f: 0, t: '', r: '' }, [
        ['Un rectángulo de √2 por √8. ¿Cuál es su área?', { t: '√2 · √8', r: 'área = ?' }],
        ['Se multiplica por dentro: √2 · √8 = √16 = 4.', { r: '√(2 · 8) = √16 = 4' }],
        ['Tiene la misma área que un cuadrado de lado 2: 2 · 2 = 4.', { f: 1, r: '4 = 2 · 2' }],
        ['Para dividir, también por dentro: √45 ÷ √5 = √9 = 3.', { p: 5, q: 9, f: 0, t: '√45 ÷ √5', r: '√(45 ÷ 5) = √9 = 3' }],
        ['Es el otro lado de un rectángulo de área √45 con un lado de √5.', { r: 'otro lado: 3' }],
        ['Regla: √a · √b = √(a · b) y √a ÷ √b = √(a ÷ b).', { t: 'por dentro', r: '√a · √b = √(ab)' }],
      ], 'Con el mismo índice, las raíces se multiplican y se dividen por dentro.'),
      xpHaz('casillas', 'Opera por dentro.', { filas: [{ tex: '$\\sqrt3 \\cdot \\sqrt{12}$', r: '6' }, { tex: '$\\sqrt{80} \\div \\sqrt{5}$', r: '4' }], fichas: ['6', '4', '√15', '16', '36'], pista: 'Junta bajo una sola raíz y busca el cuadrado perfecto.' }, '√36 = 6 y √16 = 4.')],
    ['Racionalizar con una raíz',
      mira(rect, '¿Cuánto es 4/√2? Con una raíz **abajo** es difícil medir y comparar.', { p: 2, q: 8, f: 0, lq: '?', t: '4 / √2', r: '' }, [
        ['La raíz está en el denominador. Queremos que abajo quede un número entero.', { r: 'raíz abajo' }],
        ['Truco: multiplicar arriba y abajo por √2. La fracción no cambia de valor.', { r: '(4 · √2) / (√2 · √2)' }],
        ['Abajo, √2 · √2 = 2: la raíz desaparece.', { r: '4√2 / 2' }],
        ['Se simplifica: 4√2 / 2 = 2√2.', { lq: '2√2', r: '4/√2 = 2√2' }],
        ['En el dibujo: un rectángulo de área 4 y lado √2 tiene el otro lado 2√2.', { f: 1, r: '√2 · 2√2 = 4' }],
        ['Esto se llama racionalizar: dejar el denominador sin raíz.', { t: 'racionalizar', r: '' }],
      ], 'Racionalizar: multiplicar arriba y abajo por la raíz de abajo.'),
      xpHaz('casillas', 'Racionaliza y simplifica.', { filas: [{ tex: '$\\tfrac{5}{\\sqrt5}$', r: '√5' }, { tex: '$\\tfrac{12}{\\sqrt6}$', r: '2√6' }], fichas: ['√5', '5√5', '2√6', '12√6', '√6'], pista: 'Multiplica arriba y abajo por la raíz de abajo y divide.' }, '5√5 / 5 = √5 y 12√6 / 6 = 2√6.')],
    ['Racionalizar con el conjugado',
      mira(conj, '¿Y si abajo hay **dos términos**, como √5 − √2? Ahí sirve el conjugado.', { a: 5, b: 2, f: 0, t: '1 / (√5 − √2)', r: '' }, [
        ['Multiplicar solo por √5 no basta: abajo quedaría otra raíz.', { r: 'no alcanza con una raíz' }],
        ['El conjugado es el mismo par con el signo del medio cambiado: √5 + √2.', { r: 'conjugado: √5 + √2' }],
        ['En el dibujo: el cuadrado de √5 menos el de √2 deja una L de área 5 − 2.', { r: 'área de la L: 5 − 2' }],
        ['La L se reacomoda en un rectángulo de (√5 + √2) por (√5 − √2).', { f: 1, r: '(√5 + √2)(√5 − √2)' }],
        ['Su área es 5 − 2 = 3: un número sin raíz. Los productos cruzados se cancelan.', { r: '= 3' }],
        ['Así, 1/(√5 − √2) = (√5 + √2)/3.', { t: 'racionalizado', r: '(√5 + √2) / 3' }],
      ], 'Con dos términos se multiplica por el conjugado: abajo quedan los cuadrados restados.'),
      xpHaz('casillas', 'Multiplica por el conjugado.', { filas: [{ tex: '$(\\sqrt6 - \\sqrt2)(\\sqrt6 + \\sqrt2)$', r: '4' }, { tex: '$(\\sqrt{10} + 3)(\\sqrt{10} - 3)$', r: '1' }], fichas: ['4', '1', '8', '19', '√4'], pista: 'Cada término al cuadrado y se restan.' }, '6 − 2 = 4 y 10 − 9 = 1.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro errores típicos con radicales. Las barras miden lo **correcto** y el error.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: √2 + √3 no es √5. Midiendo: 1.41 + 1.73 = 3.14, y √5 ≈ 2.24.', { a: 3.14, b: 2.24, la: '√2 + √3 ≈ 3.14', lb: '√5 ≈ 2.24', t: 'no se suman por dentro' }],
        ['Error 2: sacar sin raíz. √18 = 3√2, no 9√2: de 9 sale 3.', { a: 4.24, b: 12.73, la: '3√2 ≈ 4.24', lb: '9√2 ≈ 12.73', t: 'de la pareja sale la raíz' }],
        ['Error 3: racionalizar solo abajo. 2/√3 no es 2/3: arriba también se multiplica.', { a: 1.15, b: 0.67, la: '2/√3 ≈ 1.15', lb: '2/3 ≈ 0.67', t: 'arriba y abajo' }],
        ['Error 4: multiplicar por el mismo par. (√5 − √2) por sí mismo deja raíces.', { a: 3, b: 0.68, la: 'con el conjugado: 3', lb: 'mismo par ≈ 0.68', t: 'signo cambiado' }],
        ['Error 5: no simplificar. √20 + √5 no es √25 = 5: es 2√5 + √5 = 3√5 ≈ 6.71.', { a: 6.71, b: 5, la: '3√5 ≈ 6.71', lb: '√25 = 5', t: 'simplifica primero' }],
        ['Truco para comprobar: calcula con decimales los dos lados de la igualdad.', { t: 'comprobar', r: '3√2 ≈ 4.24 ≈ √18' }],
      ], 'No se suman por dentro, sale la raíz de la pareja y se multiplica arriba y abajo.'),
      xpHaz('casillas', 'Pon el resultado correcto.', { filas: [{ tex: '$\\sqrt{2} + \\sqrt{2}$', r: '2√2' }, { tex: '$\\sqrt{2} \\cdot \\sqrt{2}$', r: '2' }], fichas: ['2√2', '2', '4', '√2', '2√4'], pista: 'Sumar junta ladrillos; multiplicar va por dentro.' }, 'Dos ladrillos de √2, y √4 = 2.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una repisa mide $\\sqrt{75}$ dm. ¿Cuántas tablillas de $\\sqrt3$ dm caben justas, una tras otra?', { dib: ladr, v: { rad: 3, k: 1, n: 75, esc: 30, t: '', r: '' }, alto: 236,
        manijas: [sl('k', 1, 7, 'tablillas')], metas: { k: 5 }, pista: '75 es 25 por 3: simplifica la raíz.' }, '√75 = √(25 · 3) = 5√3: cinco tablillas.')],
  ], 'Simplificar saca parejas, se suman raíces iguales y racionalizar deja el denominador sin raíz.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-21a', {
    'Desde cero: doblar una hoja': ['pt-doblar'], 'Base y exponente': ['pt-base-exp'], 'Cuadrados y cubos': ['pt-lado-area-vol'], 'El signo y los paréntesis': ['pt-signo'],
    'Exponente 1 y exponente 0': ['pt-escalera'], 'Exponente negativo': ['pt-recorte'], 'Errores comunes': ['pt-valen-igual'], 'Ahora sí, un problema': ['pt-arbol-tiro'],
  });
  reparte('alg-21b', {
    'Desde cero: juntar filas de factores': ['pt-tren'], 'Dividir: cancelar factores': ['pt-cociente'], 'Paquetes: potencia de potencia': ['pt-paquetes'], 'Repartir el exponente': ['pt-reparte-exp'],
    'Primero la misma base': ['pt-balanza'], 'Varias leyes seguidas': ['pt-escalones-ley'], 'Errores comunes': ['pt-binomio-area'], 'Ahora sí, un problema': ['pt-tiro-leyes'],
  });
  reparte('alg-22a', {
    'Desde cero: del área al lado': ['pt-lote'], 'Deshacer la potencia': ['pt-cubo-raiz', 'pt-deshace'], 'Raíces que no son exactas': ['pt-acota'], 'Índice par y números negativos': ['pt-raiz-signo'],
    'Exponente fraccionario': ['pt-fraccion-exp'], 'Errores comunes': ['pt-junta-cuadrados'], 'Ahora sí, un problema': ['pt-tiro-raiz'],
  });
  reparte('alg-22b', {
    'Desde cero: ladrillos de largo √2': ['pt-ladrillos'], 'Sacar factores de la raíz': ['pt-saca-parejas'], 'Sumar radicales semejantes': ['pt-semejantes'], 'Multiplicar y dividir radicales': ['pt-producto-raiz'],
    'Racionalizar con una raíz': ['pt-racionaliza'], 'Racionalizar con el conjugado': ['pt-conjugado'], 'Errores comunes': ['pt-mide-suma'], 'Ahora sí, un problema': ['pt-tiro-saca'],
  });
}
