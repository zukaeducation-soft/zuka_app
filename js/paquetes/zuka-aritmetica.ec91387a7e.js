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
//#archivo js/explora-ari-logaritmos.js
// Aritmética · «Logaritmos desde Cero» contado con historias (spec 2026-12-27-aritmetica-narrada): Richter y la regla de los
// temblores (ari-logaritmos-1), Napier, Briggs y la cuenta que se vuelve suma (ari-logaritmos-2), Ötzi y el reloj del carbono 14
// (ari-logaritmos-3). Cada lección va con xpNarra (js/explora-molde.js), que reparte los ejercicios de
// js/courses/aritmetica-logaritmos.js entre las ideas. Los ejemplos son propios: no repiten los de los ejercicios ni el gimnasio.
{
  const H = HIS, M = SIM.modelos, N = Math.round, cl = x => Math.max(0, Math.min(1, x || 0));
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join('');
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const quieta = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };
  const tinta = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:${a}">${s}</text>`;
  const nom = (s, n) => s.replace(/data-xk="[^"]*"/, `data-xk="${n}"`);
  const mil = simMil, texMil = x => mil(x).replace(/ /g, '\\,'), menos = x => String(x).replace('-', '−'), media = x => cl(2 * x - 1);

  // ============================================================================================== ari-logaritmos-1 · la regla de los temblores
  // El trazo de un sismógrafo entre x0 y x1: calma, sacudida de amplitud A y calma otra vez. Siempre con los mismos puntos.
  const trazo = (x0, x1, y, A, cls = 'lir', ciclos = 9) => {
    let d = ''; for (let k = 0; k <= 90; k++) { const t = k / 90, e = t < 0.24 ? 0.04 : Math.exp(-(t - 0.24) * 4.2) * Math.min(1, (t - 0.24) * 14); d += `${k ? 'L' : 'M'}${XPK.n(x0 + (x1 - x0) * t)} ${XPK.n(y - A * e * Math.sin(t * ciclos * 6.283) * 1.25)}`; }
    return H.p(d, cls);
  };
  // El laboratorio: Richter y el rollo de papel que gira. Un rayo de luz dibuja el trazo. a: su tamaño; hojas: el montón; regla: la escala del final, en m.
  M['nr-lg-richter'] = {
    ...quieta, alto: 184, v: { a: 9, hojas: 0, chico: 0, gran: 0, q: 0, regla: 0, m: 0, sub: 0 },
    dib(v) {
      const X = m => 140 + m * 16.6;
      let s = H.noche(184) + H.suelo(152, 184) + H.r(112, 128, 212, 8, 'barro2', 2) + H.r(122, 136, 8, 34, 'barro2') + H.r(306, 136, 8, 34, 'barro2');
      s += H.g(0, 0, 1, H.r(130, 44, 176, 72, 'papel', 5) + H.r(130, 100, 176, 16, 'velo', 5) + H.r(120, 40, 12, 80, 'gris', 4) + H.r(304, 40, 12, 80, 'gris', 4) + H.r(114, 76, 6, 8, 'gris2') + H.r(124, 118, 8, 12, 'gris2') + H.r(302, 118, 8, 12, 'gris2')
        + [54, 67, 93, 106].map(y => H.l(136, y, 300, y, 'lin')).join(''), 0, 'rollo');
      s += H.g(0, 0, 1, trazo(134, 302, 80, v.a), 0, 'onda') + H.g(0, 0, 1, H.r(314, 52, 14, 18, 'gris2', 3) + H.c(316, 64, 3, 'faro') + H.l(314, 66, 299, 79, 'lio pun') + H.c(298, 80, 7, 'faro') + H.c(298, 80, 3.4, 'oro'), 0, 'luz');
      s += H.f(v.hojas, H.g(0, 0, 1, [0, 1, 2, 3].map(i => H.r(84 + (i % 2) * 3, 166 - i * 7, 42, 6, i % 2 ? 'gris' : 'papel', 1)).join(''), 0, 'monton'), 'hojas');
      s += H.f(media(v.chico), H.t(218, 32, 'una micra', 'b ha'), 'chico') + H.f(media(v.gran), H.t(218, 32, 'diez metros', 'b hr'), 'gran');
      s += H.f(v.q, H.t(218, 168, '¿una misma regla?', 'b ho'), 'duda');
      s += H.f(media(v.regla), H.l(X(0), 168, X(9.7), 168, 'lio') + lista(10, i => H.l(X(i), 164, X(i), 172, 'lib fino') + H.t(X(i), 160, i, 's hm')) + H.g(X(v.m), 172, 1, H.p('M0 -2 L6 9 H-6 Z', 'rojo'), 0, 'marca'), 'regla');
      s += H.f(v.sub, H.t(218, 32, 'Valdivia, Chile: 9.5', 'b ho'), 'valdivia');
      return s + nom(H.persona(52, 178, 1.35, { tela: 1, mano: [24, -44] }), 'richter');
    },
  };
  // Cinco vistas del mismo trazo: cada una es la anterior aumentada 10 veces (el cuadrito del centro).
  const PX = i => 38 + i * 66;
  M['nr-lg-lupa'] = {
    alto: 160, v: { n: 0 },
    mandos: { n: { et: 'Aumentos', min: 0, max: 4, paso: 1, cara: 'h', en: v => [PX(v.n), 112], de: x => (x - 38) / 66 } },
    calc: v => ({ x: 10 ** N(v.n) }),
    dib: v => H.noche(160) + lista(5, i => { const on = i < v.n + 0.5; return (i ? H.p(`M${PX(i) - 60} 52 L${PX(i) - 28} 26 M${PX(i) - 60} 62 L${PX(i) - 28} 88`, on ? 'lio fino' : 'li fino') : '')
      + H.f(on ? 1 : 0.35, H.r(PX(i) - 28, 26, 56, 62, on ? 'papel' : 'gris2', 6) + H.g(PX(i), 57, 1, trazo(-26, 26, 0, on ? 24 : 3, 'lir fino', 6), 0, `t${i}`) + H.r(PX(i) - 6, 51, 12, 12, 'lio fino', 2), `vista${i}`); })
      + H.l(PX(0), 112, PX(4), 112, 'li') + lista(5, i => H.t(PX(i), 151, i < v.n + 0.5 ? mil(10 ** i) : '?', i === N(v.n) ? 'b ho' : 'hm')) + H.t(PX(0) - 28, 17, 'micras', 's hm', 'start'),
    lee: (v, c) => (N(v.n) ? `$${Array(N(v.n)).fill(10).join(' \\cdot ')} = ${texMil(c.x)}$` : '$1$'),
    dice: (v, c) => (N(v.n) === 3 ? 'Mil micras son un milímetro: ya se ve sin lupa.' : N(v.n) ? `Con ${N(v.n)} ${N(v.n) === 1 ? 'aumento' : 'aumentos'} se ve ${mil(c.x)} veces su tamaño.` : 'Sin aumentos: se ve de su tamaño.'),
  };
  // La cadena de avisos: en cada ronda, quien ya sabe llama a b − 1 personas. log: 1 cuando ya se enseñó a escribirlo. Azul: ya sabían; oro: se acaban de enterar.
  const gente = (x, y, s, cls, n) => H.g(x, y, s, H.c(0, -4.4, 3, cls) + H.p('M-5 6 Q-5 -1 0 -1 Q5 -1 5 6 Z', cls), 0, n), RX = n => 40 + n * 37;
  M['nr-lg-avisos'] = {
    alto: 188, v: { b: '2', n: 0, meta: '', log: 0 },
    mandos: { n: { et: 'Rondas', min: 0, max: 7, paso: 1, cara: 'h', en: v => [RX(v.n), 151], de: x => (x - 40) / 37, limita: v => (+v.b) ** v.n <= 128 } },
    calc: v => ({ x: (+v.b) ** N(v.n) }),
    dib(v) {
      const b = +v.b, tot = Math.min(128, N(b ** v.n)), sab = b ** Math.max(0, Math.ceil(v.n - 1e-6) - 1), cols = tot > 32 ? 16 : 8, w = cols === 16 ? 19.6 : 30, h = tot > 32 ? 12.4 : 26, fil = Math.ceil(tot / cols), top = 84 - (fil - 1) * h / 2;
      return H.noche(188) + lista(tot, i => gente(170 + (i % cols - (Math.min(tot, cols) - 1) / 2) * w, top + Math.floor(i / cols) * h, tot > 32 ? 0.92 : 1.7, i < sab && v.n > 0.02 ? 'azul' : 'oro', `q${i}`))
        + H.t(20, 24, v.meta ? `¿rondas para ${v.meta}?` : tot === 1 ? '1 sabe' : `${tot} saben`, 'b ho', 'start') + H.t(320, 24, `× ${b} cada ronda`, 's hm', 'end')
        + H.l(RX(0), 151, RX(7), 151, 'li') + lista(8, i => H.l(RX(i), 147, RX(i), 155, i <= v.n + 0.01 ? 'lio' : 'li') + H.t(RX(i), 184, i, `s ${i === N(v.n) ? 'ho' : 'hm'}`)) + H.g(RX(v.n), 151, 1, H.c(0, 0, 6, 'oro'), 0, 'punto');
    },
    lee: (v, c) => `$${v.b}^{${N(v.n)}} = ${c.x}${v.log ? ` \\quad\\text{y}\\quad \\log_{${v.b}} ${c.x} = ${N(v.n)}` : ''}$`,
    dice: (v, c) => (N(v.n) ? `Van ${N(v.n)} ${N(v.n) === 1 ? 'ronda' : 'rondas'}: ya saben ${c.x}.` : 'Ronda 0: solo una persona sabe.'),
  };
  // Las piezas de una potencia se acomodan en el logaritmo: b, x y e bajan de 0 a 1.
  const pieza = (x, y, s, cls, w, n) => H.g(x, y, 1, H.r(-w / 2, -15, w, 30, cls, 7) + H.r(-w / 2, 9, w, 6, 'velo', 3) + tinta(0, 6, s, 'b'), 0, n);
  M['nr-lg-escribe'] = {
    ...quieta, alto: 180, v: { log: 0, b: 0, x: 0, e: 0, r: 0 },
    dib(v) {
      const va = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], B = [104, 54], E = [138, 34], X = [226, 54];
      const p = va(B, [122, 138], v.b), q = va(E, [272, 126], v.e), x = va(X, [178, 126], v.x);
      return H.noche(180) + H.r(20, 86, 300, 78, 'velo2', 14) + H.f(0.4 * v.b, pieza(...B, '2', 'gris', 30, 'fb'), 'hb') + H.f(0.4 * v.e, pieza(...E, '4', 'gris', 30, 'fe'), 'he') + H.f(0.4 * v.x, pieza(...X, '16', 'gris', 44, 'fx'), 'hx') + H.t(180, 60, '=', 'B')
        + H.f(v.log, H.t(74, 135, 'log', 'B') + H.t(226, 134, '=', 'B'), 'log') + H.f(v.b, H.t(122, 160, 'base', 's ha'), 'rb') + H.f(v.x, H.t(178, 156, 'número', 's hl'), 'rx') + H.f(v.e, H.t(272, 156, 'exponente', 's ho'), 're')
        + pieza(...p, '2', 'azul', 30, 'pb') + pieza(...q, '4', 'oro', 30, 'pe') + pieza(...x, '16', 'lima', 44, 'px') + H.f(v.r, H.t(170, 104, '«logaritmo en base 2 de 16 es 4»', 's hm'), 'lee');
    },
  };
  // Dos rieles: la base y el exponente. Arriba, el logaritmo que hay que cumplir.
  const VB = b => 156 - (b - 2) * 24, VE = e => 156 - (e - 1) * 24;
  M['nr-lg-rieles'] = {
    alto: 176, v: { b: 2, e: 4 },
    mandos: { b: { et: 'Base', min: 2, max: 5, paso: 1, cara: 'v', en: v => [66, VB(v.b)], de: (x, y) => 2 + (156 - y) / 24 }, e: { et: 'Exponente', min: 1, max: 4, paso: 1, cara: 'v', en: v => [150, VE(v.e)], de: (x, y) => 1 + (156 - y) / 24 } },
    calc: v => ({ x: N(v.b) ** N(v.e) }),
    dib: (v, K, c) => H.noche(176) + H.r(208, 18, 116, 36, 'papel', 8) + tinta(266, 43, 'log₅ 25 = 2', 'b') + H.t(66, 60, 'base', 's ha') + H.t(150, 60, 'exponente', 's ho')
      + H.l(66, 84, 66, 156, 'lia') + H.l(150, 84, 150, 156, 'lio') + lista(4, i => H.t(28, 161 - i * 24, i + 2, N(v.b) === i + 2 ? 'b ha' : 'hm') + H.t(112, 161 - i * 24, i + 1, N(v.e) === i + 1 ? 'b ho' : 'hm'))
      + H.t(266, 104, `${N(v.b)}${sup(N(v.e))}`, 'B ho') + H.t(266, 134, `= ${c.x}`, 'B'),
    lee: (v, c) => `$${N(v.b)}^{${N(v.e)}} = ${c.x}$`, dice: (v, c) => `El ${N(v.b)} va ${N(v.e)} ${N(v.e) === 1 ? 'vez' : 'veces'}: da ${c.x}.`,
  };
  // El tamaño de la onda, en micras, junto a algo que mide eso. m: la marca de la regla (cuántos ceros).
  const COSA = [
    ['una bacteria', () => H.g(0, 0, 1, H.r(-24, -11, 48, 22, 'verde', 11) + H.r(-18, -8, 30, 5, 'brillo', 3) + H.p('M24 0 Q32 -8 36 0', 'liv fino'), -18, 'c')],
    ['un glóbulo rojo', () => H.c(0, 0, 25, 'rojo') + H.c(1, 1, 13, 'rojo2') + H.e(-10, -13, 7, 3.4, 'brillo')],
    ['el grueso de un pelo', () => H.p('M-34 24 Q-8 -28 34 -20', 'lib grueso') + H.p('M-34 24 Q-8 -28 34 -20', 'lig')],
    ['la cabeza de un alfiler', () => H.p('M-4 4 L-24 28', 'lib') + H.c(6, -8, 17, 'azul') + H.e(0, -15, 5, 3, 'brillo')],
    ['una abeja', () => H.p('M-4 -6 Q-22 -34 -28 -14 Q-24 -4 -4 -4 Z M2 -6 Q-2 -38 -16 -30 Q-14 -10 2 -4 Z', 'vidrio') + H.e(0, 3, 23, 13, 'oro') + H.p('M-10 -9 Q-14 3 -10 14 H-4 Q-8 3 -4 -10 Z M4 -10 Q0 3 4 16 H10 Q6 3 10 -8 Z', 'negro') + H.c(24, 1, 8.5, 'negro') + H.c(27, -1, 2, 'blanco') + H.p('M28 -6 Q32 -14 36 -14', 'lig fino')],
    ['una mano', () => H.p('M-14 30 L-15 2 Q-28 -8 -24 -14 Q-18 -16 -11 -6 L-13 -26 Q-10 -32 -6 -26 L-4 -8 L-3 -31 Q1 -36 4 -31 L4 -8 L9 -27 Q13 -31 16 -26 L12 -5 L19 -17 Q24 -19 24 -13 L15 10 L13 30 Z', 'piel1') + H.p('M4 10 Q10 6 15 10 L13 30 H4 Z', 'velo')],
    ['una guitarra', () => H.g(0, 0, 1, H.r(-3, -36, 6, 34, 'barro2') + H.r(-6, -40, 12, 8, 'tronco', 2) + H.p('M-10 -8 Q-16 2 -11 9 Q-22 18 -12 30 Q0 38 12 30 Q22 18 11 9 Q16 2 10 -8 Q0 -14 -10 -8 Z', 'barro') + H.c(0, 8, 6, 'negro') + H.r(-8, 23, 16, 3, 'barro2') + H.p('M-1.5 -34 V24 M1.5 -34 V24', 'lib fino'), 24, 'c')],
    ['un árbol', () => H.arbol(0, 36, 0.76)],
  ];
  const GX = m => 36 + m * 38.3;
  M['nr-lg-regla'] = {
    alto: 188, v: { m: 1, cer: 0, no: 0 },
    mandos: { m: { et: 'Logaritmo', min: 0, max: 7, paso: 1, cara: 'h', en: v => [GX(v.m), 142], de: x => (x - 36) / 38.3 } },
    calc: v => ({ x: 10 ** N(v.m) }),
    dib(v, K, c) {
      const k = N(v.m);
      return H.noche(186) + H.c(64, 66, 46, 'gris') + H.c(64, 66, 42, 'monte') + H.f(1 - v.no, H.g(64, 66, 1, COSA[k][1](), 0, `cosa${k}`), 'cosa')
        + H.f(1 - v.no, H.t(222, 52, mil(c.x), 'B ho') + H.t(222, 74, c.x === 1 ? 'micra' : 'micras', 'hm') + H.t(222, 98, COSA[k][0], 'ha') + H.f(v.cer, H.t(222, 22, k === 1 ? '1 cero' : `${k} ceros`, 'hl'), 'ceros'), 'dato')
        + H.f(v.no, H.t(222, 58, '500', 'B hr') + H.t(222, 84, 'no es 1 con ceros', 'hm'), 'quinientos')
        + H.l(GX(0), 142, GX(7), 142, 'lio') + lista(8, i => H.l(GX(i), 135, GX(i), 149, 'lib fino') + H.t(GX(i), 180, i, Math.abs(v.m - i) < 0.05 ? 'b ho' : 'hm')) + H.g(GX(v.m), 142, 1, H.c(0, 0, 6, 'rojo'), 0, 'marca');
    },
    lee: (v, c) => `$\\log ${texMil(c.x)} = ${N(v.m)}$`, dice: (v, c) => `${mil(c.x)}: un 1 con ${N(v.m)} ${N(v.m) === 1 ? 'cero' : 'ceros'}. Mide como ${COSA[N(v.m)][0]}.`,
  };
  // Bajo el piso del 1: cada nivel hacia abajo divide entre la base.
  const LY = e => 78 - e * 29, frac = (b, e) => (e >= 0 ? mil(b ** e) : `1/${mil(b ** -e)}`);
  M['nr-lg-pozo'] = {
    alto: 186, v: { b: '10', e: 2, x: 0 },
    mandos: { e: { et: 'Logaritmo', min: -3, max: 2, paso: 1, cara: 'v', en: v => [66, LY(v.e)], de: (x, y) => (78 - y) / 29 } },
    calc: v => ({ e: N(v.e) }),
    dib(v, K, c) {
      const b = +v.b;
      return H.noche(186) + H.suelo(92, 186, 'tierra') + H.p('M0 92 H340 V97 H0 Z', 'hoja2') + H.r(50, 10, 32, 168, 'hueco', 8) + H.l(66, 16, 66, 172, 'lig')
        + [2, 1, 0, -1, -2, -3].map(e => H.l(84, LY(e), 92, LY(e)) + H.t(30, LY(e) + 5, menos(e), e === c.e ? 'b ho' : 'hm') + H.t(134, LY(e) + 5, e >= Math.min(0, c.e) ? frac(b, e) : '?', e === c.e ? 'b ho' : 'hm')).join('')
        + H.g(66, LY(v.e), 1, H.r(-13, -11, 26, 22, 'oro', 5) + H.r(-13, 5, 26, 6, 'velo', 3), 0, 'cabina') + H.g(0, 0, 1, trazo(176, 326, LY(v.e), 5 * 1.42 ** (v.e + 1), v.e < -0.5 ? 'lia' : 'lir'), 0, 'onda')
        + H.f(v.x, H.t(250, 122, 'el número nunca es 0', 'hr'), 'nunca') + H.t(318, 24, `${c.e < 0 ? 'baja: ÷' : 'sube: ×'} ${b}`, 's hm', 'end');
    },
    lee: (v, c) => `$\\log${v.b === '10' ? '' : `_{${v.b}}`} ${c.e >= 0 ? (+v.b) ** c.e : `\\tfrac{1}{${texMil((+v.b) ** -c.e)}}`} = ${c.e}$`,
    dice: (v, c) => (c.e === 0 ? 'En el 1 no has subido ni bajado: cero.' : `Desde el 1, ${Math.abs(c.e) === 1 ? 'un paso' : `${Math.abs(c.e)} pasos`} hacia ${c.e > 0 ? 'arriba' : 'abajo'}: ${frac(+v.b, c.e)}.`),
  };
  // Las potencias de 2 como torres de gente y la línea del número que se busca. w: la ventana.
  const TXV = k => 52 + k * 50, TYV = x => 150 - x * 3.7;
  M['nr-lg-ventana'] = {
    alto: 184, v: { x: 25, w: 1, win: 1, p: 0 },
    mandos: { w: { et: 'Ventana', min: 0, max: 4, paso: 1, cara: 'h', en: v => [TXV(v.w) + 25, 163], de: x => (x - 77) / 50 } },
    calc: v => ({ a: 2 ** N(v.w), b: 2 ** (N(v.w) + 1) }),
    dib(v) {
      const w = v.w, l2 = Math.log2(v.x);
      return H.noche(184) + H.f(v.win, H.g(0, 0, 1, H.r(TXV(w), 12, 50, 140, 'velo2', 8), 0, 'ventana'), 'vent') + H.l(30, 150, 316, 150, 'li')
        + lista(6, i => H.f(cl(w + 1.6 - i), H.g(0, 0, 1, H.r(TXV(i) - 9, TYV(2 ** i), 18, 2 ** i * 3.7, i % 2 ? 'azul' : 'tela2', 3) + H.r(TXV(i) + 3, TYV(2 ** i), 6, 2 ** i * 3.7, 'velo', 2), 0, `torre${i}`) + H.t(TXV(i) - (i > 2 ? 20 : 0), TYV(2 ** i) + [-6, -6, -6, 14, 30, 14][i], 2 ** i, 'hm'), `t${i}`)) + lista(6, i => H.t(TXV(i), 180, i, 's hm'))
        + H.l(30, TYV(v.x), 316, TYV(v.x), 'lir pun') + H.t(38, TYV(v.x) - 7, v.x, 'b hr') + H.f(v.p, H.l(TXV(l2), TYV(v.x), TXV(l2), 150, 'lio') + H.t(TXV(l2) + 4, 30, `≈ ${N(l2 * 100) / 100}`, 'b ho'), 'justo');
    },
    lee: (v, c) => `$2^{${N(v.w)}} = ${c.a} \\qquad 2^{${N(v.w) + 1}} = ${c.b}$`,
    dice: (v, c) => (c.b < v.x ? `${c.a} y ${c.b}: los dos se quedan cortos.` : c.a > v.x ? `${c.a} y ${c.b}: los dos se pasan.` : `${c.a} se queda corto y ${c.b} se pasa.`),
  };
  // El 9, tantas veces: un punto, una fila, un cuadro, un cubo.
  M['nr-lg-nueves'] = {
    alto: 182, v: { k: 0 },
    mandos: { k: { et: 'Veces que va el 9', min: 0, max: 3, paso: 1, cara: 'h', en: v => [76 + v.k * 62, 164], de: x => (x - 76) / 62 } },
    calc: v => ({ x: 9 ** N(v.k) }),
    dib(v, K, c) {
      const k = N(v.k);
      return (k < 3 ? lista(k === 2 ? 9 : 1, j => lista(k ? 9 : 1, i => K.r(116 + (i - (k ? 4 : 0)) * 14 - 6, 74 + (j - (k === 2 ? 4 : 0)) * 14 - 6, 12, 12, 'fa', 3))) : K.caja([116, 144], 7.2, 9, 9, 9, 'fa'))
        + K.t(266, 62, ['1', '9', '9 · 9', '9 · 9 · 9'][k], 'b') + K.t(266, 94, `= ${c.x}`, 'B ta') + K.l(76, 164, 262, 164, 'lm') + lista(4, i => K.l(76 + i * 62, 159, 76 + i * 62, 169, 'lm'));
    },
    lee: (v, c) => `$\\log_9 ${c.x} = ${N(v.k)}$`, dice: (v, c) => (N(v.k) ? `El 9 va ${N(v.k)} ${N(v.k) === 1 ? 'vez' : 'veces'}: ${c.x} cuadritos.` : 'Todavía no hay ningún 9: un solo cuadrito.'),
  };
  // Dos temblores a la misma escala: la onda de Armenia (6.1) y la otra, d magnitudes mayor.
  const DXS = d => 100 + d * 66;
  M['nr-lg-dos'] = {
    alto: 194, v: { d: 0 },
    mandos: { d: { et: 'Magnitud del segundo', min: 0, max: 3, paso: 1, cara: 'h', en: v => [DXS(v.d), 156], de: x => (x - 100) / 66 } },
    calc: v => ({ r: 10 ** N(v.d) }),
    dib(v, K, c) {
      const A = Math.min(74, 0.6 * 10 ** v.d);
      return H.noche(192) + H.r(14, 10, 96, 130, 'gris2', 8) + H.r(118, 10, 208, 130, 'gris2', 8) + H.t(62, 28, 'Armenia', 's ha') + H.t(128, 28, 'Tumaco', 's ho', 'start') + H.g(0, 0, 1, trazo(20, 104, 80, 0.6, 'lia'), 0, 'a') + H.g(0, 0, 1, trazo(124, 320, 80, A, 'lio'), 0, 'b')
        + H.f(v.d > 2.6 ? 1 : 0, H.t(222, 132, 'ya no cabe', 'hr'), 'fuera') + H.l(DXS(0), 156, DXS(3), 156, 'li') + lista(4, i => H.l(DXS(i), 151, DXS(i), 161) + H.t(DXS(i), 189, `${6 + i}.1`, i === N(v.d) ? 'ho' : 'hm')) + H.t(44, 161, 'magnitud', 's hm');
    },
    lee: (v, c) => `$\\text{onda} = ${texMil(c.r)} \\times \\text{la de Armenia}$`, dice: (v, c) => (N(v.d) ? `${N(v.d)} más de magnitud: la onda es ${mil(c.r)} veces la de Armenia.` : 'Misma magnitud, misma onda. Casi ni se ve.'),
  };
  M['nr-lg-v1'] = hisVueltas([
    () => H.g(92, 92, 1, H.e(0, 0, 48, 34, 'oro') + H.p('M44 -8 Q62 -4 60 2 Q58 8 44 9 Z', 'oro') + H.e(-14, -14, 18, 8, 'brillo') + H.p('M-10 -33 Q0 -54 24 -48 Q14 -34 -10 -33 Z', 'hoja'), -14, 'limon') + H.p('M216 48 H282 L274 136 H224 Z', 'vidrio') + H.p('M219 74 H279 L274 136 H224 Z', 'agua') + H.r(228, 80, 6, 46, 'brillo', 3) + H.t(92, 164, 'pH 2', 'b ho') + H.t(249, 164, 'pH 7', 'b ha'),
    () => H.r(24, 58, 292, 92, 'negro', 6) + lista(15, i => H.r(28 + i * 19, 64, 18, 80, i % 7 ? 'papel' : 'oro', 3)) + [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map(i => H.r(41 + i * 19, 64, 11, 48, 'negro', 2)).join('') + [[37, 110], [170, 220], [303, 440]].map(([x, f]) => H.t(x, 46, f, 'b ho')).join('') + H.t(104, 40, '× 2', 'hl') + H.t(237, 40, '× 2', 'hl'),
    () => H.suelo(136, 180) + nom(H.persona(50, 160, 1, { pelo: 'largo', tela: 2 }), 'susurra') + nom(H.persona(92, 160, 1, { tela: 3, piel: 2 }), 'oye') + H.g(246, 152, 1, H.c(-36, -14, 17, 'gris2') + H.c(-36, -14, 9, 'cielo') + H.c(38, -14, 17, 'gris2') + H.c(38, -14, 9, 'cielo') + H.p('M-36 -14 L-14 -36 H12 L38 -14 H-4 Z', 'rojo') + H.p('M-30 -42 H-4 L2 -34 H-26 Z', 'gris') + H.p('M12 -36 L22 -56 H32', 'lib') + H.p('M-4 -14 L-8 -34 H10 L14 -14 Z', 'piedra'), 0, 'moto') + H.p('M172 118 Q160 104 172 90 M160 124 Q142 104 160 84', 'lir') + H.t(70, 62, '30', 'B ha') + H.t(246, 62, '90', 'B hr') + H.t(158, 40, 'decibeles', 'hm'),
    () => H.g(170, 128, 2.5, H.p('M0 -4 Q-16 -14 -38 -8 V-36 Q-16 -42 0 -30 Q16 -42 38 -36 V-8 Q16 -14 0 -4 Z', 'papel') + H.l(0, -30, 0, -4, 'lin') + [-28, -23, -18, -13].map(k => H.l(-32, k, -5, k + 2, 'lin') + H.l(5, k + 2, 32, k, 'lin')).join(''), 0, 'dicc') + H.f(0.75, H.r(170, 24, 100, 98, 'cielo', 4), 'fuera') + H.t(222, 78, 'afuera', 'b hr') + H.t(170, 162, '1 024 → 512 → 256 → 128…', 'ho'),
  ]);

  xpNarra('ari-logaritmos-1', {
    historia: simMira('nr-lg-richter', 'Esta historia trata de medir cosas **demasiado** distintas.', {}, [
      ['Pasadena, California, 1935. Cuando la tierra tiembla, un sismógrafo lo dibuja en un rollo de papel.', {}],
      ['Charles Richter, sismólogo, tiene montones de esos dibujos y quiere compararlos.', { hojas: 1 }],
      ['Hay temblores que mueven el trazo una micra: la milésima parte de un milímetro.', { a: 1, chico: 1 }],
      ['Otros lo moverían diez metros. Diez millones de veces más.', { a: 46, chico: 0, gran: 1 }],
      ['¿Cómo poner en una misma regla algo tan pequeño y algo tan enorme?', { q: 1 }],
    ], 'Hacía falta contar de **otra manera**.'),
    recuerda: xpLazo('alg-21a', simHaz('nr-lg-lupa', 'Una **potencia** dice cuántas veces se multiplica. Cada aumento de esta lupa multiplica por 10: haz **tres**.',
      { hasta: (c, v) => v.n === 3, sol: { n: 3 }, predice: { q: '¿Cuánto da 10³?', ops: ['30', '300', '1 000'], bien: 2, porque: 'El 10 se multiplica tres veces: 10 · 10 · 10. No es 10 · 3.' } }, 'En $10^3$, el 3 cuenta cuántas veces va el 10.')),
    ideas: [
      ['La pregunta al revés', ['lg-dobla-papel'],
        simMira('nr-lg-avisos', 'Después de un temblor hay que **avisar**. En cada ronda, cada persona que ya sabe llama a otra.', {}, [
          ['Al comienzo solo una persona sabe. Llama a otra y ya son dos.', { n: 1 }, '$2^1 = 2$'],
          ['Ahora llaman las dos: son cuatro. Cada ronda multiplica por 2.', { n: 2 }, '$2 \\cdot 2 = 4$'],
          ['Con las potencias preguntabas: en cuatro rondas, ¿cuántas saben? Dieciséis.', { n: 4 }, '$2^4 = 16$'],
          ['Dale la vuelta a la pregunta: para que sepan 16, ¿cuántas rondas?', { n: 0, meta: '16' }, '$2^{?} = 16$'],
          ['Cuatro. Ese número, cuántas veces se multiplica, es un logaritmo.', { n: 4 }, '$2^{4} = 16$'],
        ], '**Logaritmo**: cuántas veces hay que multiplicar por un mismo número, desde el 1, para llegar a otro.'),
        simHaz('nr-lg-avisos', 'En un edificio trabajan **128** personas. Arrastra las rondas hasta que sepan todas.',
          { hasta: (c, v) => v.n === 7, sol: { n: 7 }, predice: { q: '¿Cuántas rondas harán falta?', ops: ['64', '12', '7'], bien: 2, porque: '64 sería 128 ÷ 2. Pero cada ronda duplica, y duplicar crece rápido.' } }, 'Se llega a 128 duplicando **7** veces.')],
      ['Cómo se escribe', ['lg-arma-frase'],
        simMira('nr-lg-escribe', 'La pregunta por el exponente tiene su propia **escritura**. Usa las mismas tres piezas.', {}, [
          ['Dieciséis personas avisadas: el 2, multiplicado cuatro veces.', {}, '$2^4 = 16$'],
          ['Para preguntar por el 4 se escribe «log». El 2 va abajo, pequeño: es la base.', { log: 1, b: 1 }],
          ['Al lado va el 16, el número al que se quiere llegar.', { x: 1 }],
          ['Y el 4, que era el exponente, es lo que vale el logaritmo.', { e: 1 }, '$\\log_2 16 = 4$'],
          ['Se lee «logaritmo en base 2 de 16 es 4». Dicen lo mismo.', { r: 1 }, '$2^4 = 16 \\ \\text{ y } \\ \\log_2 16 = 4$'],
        ], 'El logaritmo **es** el exponente.'),
        simHaz('nr-lg-rieles', 'Alguien anotó $\\log_5 25 = 2$. Mueve los **dos** rieles hasta armar la potencia que dice lo mismo.',
          { hasta: (c, v) => v.b === 5 && v.e === 2, sol: { b: 5, e: 2 }, predice: { q: 'En esa nota, ¿quién es el 2?', ops: ['La base', 'El exponente', 'El número'], bien: 1, porque: 'El 2 es lo que vale el logaritmo, y eso siempre es un exponente: 5² = 25.' } }, '$\\log_5 25 = 2$ porque $5^2 = 25$.')],
      ['Otras bases', ['crece-factor'],
        simMira('nr-lg-avisos', '¿Y si cada persona llama a **dos**? Entonces, en cada ronda, por cada una que sabía ahora hay tres.', { b: '3' }, [
          ['Una sabe y llama a dos: son tres.', { n: 1 }, '$3$'],
          ['Las tres llaman a dos cada una: son nueve.', { n: 2 }, '$3 \\cdot 3 = 9$'],
          ['Otra ronda: veintisiete. El 3 va tres veces.', { n: 3 }, '$\\log_3 27 = 3$'],
          ['La base es el tamaño del salto. El logaritmo, cuántos saltos.', {}],
          ['Con base 2, en tres rondas solo se llega a ocho.', { b: '2' }, '$\\log_2 8 = 3$'],
        ], 'La **base** es el tamaño del salto. Es positiva y nunca 1: con 1 no avanza.'),
        simHaz('nr-lg-avisos', 'Con base 2, a 64 personas se llega en 6 rondas. Con **base 3**, arrastra hasta que sepan **81**.',
          { v: { b: '3', log: 1 }, hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cuántas rondas para 81?', ops: ['Más de 6', '4', '27'], bien: 1, porque: 'Saltos más grandes llegan antes: 3, 9, 27, 81. Y 27 sería dividir.' } }, '$\\log_3 81 = 4$: cuatro saltos de «por 3».')],
      ['Base 10: contar ceros', ['lg-regla-diez'],
        simMira('nr-lg-regla', 'Richter escogió la **base 10**: un número más en la regla es una onda 10 veces más grande.', { m: 1 }, [
          ['Cien micras: el grueso de un pelo. Es 10 por 10, así que el 10 va dos veces.', { m: 2 }, '$\\log_{10} 100 = 2$'],
          ['La base 10 se usa tanto que ya no se escribe.', {}, '$\\log 100 = 2$'],
          ['Mira los ceros: cada 10 que multiplica pone uno.', { cer: 1 }],
          ['Diez metros son diez millones de micras. Siete ceros: vale 7.', { m: 7 }, '$\\log 10\\,000\\,000 = 7$'],
          ['Con 500 no sirve contar ceros: no es un 1 seguido solo de ceros.', { no: 1, m: 2.7 }],
        ], 'Si no se ve la base, es 10. En un 1 seguido de ceros, el logaritmo cuenta los **ceros**.'),
        xpLazo('ari-operar-1', simHaz('nr-lg-regla', 'Multiplicar por 10 agrega un cero. Una abeja mide un centímetro: **10 000** micras. Lleva la marca a su logaritmo.',
          { hasta: (c, v) => v.m === 4, sol: { m: 4 }, predice: { q: '¿Cuánto vale log 10 000?', ops: ['4', '5', '1 000'], bien: 0, porque: 'Tiene 5 cifras, pero 4 ceros: 10 · 10 · 10 · 10.' } }, '$\\log 10\\,000 = 4$. De la micra a la abeja hay **cuatro** pasos.'))],
      ['Cero, uno y negativos', ['lg-ascensor'],
        simMira('nr-lg-pozo', 'En la regla de Richter, una onda de una micra vale **0**. ¿Por qué cero, si algo se movió?', { e: 2 }, [
          ['Diez micras: el 10 va una sola vez. El logaritmo de la base es 1.', { e: 1 }, '$\\log 10 = 1$'],
          ['Una micra: no se ha multiplicado nada. El logaritmo de 1 es 0.', { e: 0 }, '$\\log 1 = 0$'],
          ['Con cualquier base pasa igual: sin saltos, sigues en el 1.', { b: '2' }, '$\\log_2 1 = 0$'],
          ['Para bajar más se divide. La mitad queda un paso abajo: −1.', { e: -1 }, '$\\log_2 \\tfrac12 = -1$'],
          ['Un cuarto: −2. Puedes bajar siempre, pero el número nunca llega a ser 0.', { e: -2, x: 1 }, '$\\log_2 \\tfrac14 = -2$'],
        ], '$\\log 1 = 0$. Entre 0 y 1 es **negativo**. Solo los números mayores que 0 tienen logaritmo.'),
        xpLazo('ari-decimales-1', simHaz('nr-lg-pozo', 'Un temblor diminuto movería el trazo **una milésima** de micra: 1/1 000. Baja la cabina hasta ahí.',
          { v: { e: 1 }, hasta: (c, v) => v.e === -3, sol: { e: -3 }, predice: { q: '¿Cuál es su logaritmo?', ops: ['3', '−3', 'No tiene'], bien: 1, porque: 'Desde el 1 se divide entre 10 tres veces: tres pasos hacia abajo.' } }, 'Hay temblores de magnitud **negativa**: ondas de menos de una micra.'))],
      ['Entre dos enteros', ['lg-entre-dos'],
        simMira('nr-lg-ventana', 'En una oficina son **12** personas. Duplicando se pasa por 8 y por 16, nunca por 12. ¿Cuánto vale su logaritmo?', { x: 12, w: 1, win: 0 }, [
          ['Con tres rondas saben 8. No alcanza.', { w: 2 }, '$2^3 = 8$'],
          ['Con cuatro rondas alcanza para 16. Se pasa.', { w: 3 }, '$2^4 = 16$'],
          ['El logaritmo de 12 queda en medio: más que 3 y menos que 4.', { win: 1 }, '$3 < \\log_2 12 < 4$'],
          ['No es entero. Una calculadora da cerca de 3.58.', { p: 1 }, '$\\log_2 12 \\approx 3.58$'],
          ['Por eso las noticias dicen «magnitud 6.1»: es un logaritmo, y queda entre 6 y 7.', {}],
        ], 'Queda entre dos potencias **seguidas**.'),
        simHaz('nr-lg-ventana', 'Ahora son **25** personas. Corre la ventana hasta que un lado se quede corto y el otro se pase.',
          { v: { w: 1 }, hasta: (c, v) => v.w === 4, sol: { w: 4 }, predice: { q: '¿Entre cuáles queda log₂ 25?', ops: ['3 y 4', '4 y 5', '12 y 13'], bien: 1, porque: '2⁴ = 16 se queda corto y 2⁵ = 32 se pasa. Y 12.5 sería 25 ÷ 2.' } }, '$16 < 25 < 32$, así que $4 < \\log_2 25 < 5$.')],
    ],
    aparece: simMira('nr-lg-v1', 'Cuando algo crece **multiplicando**, se cuenta con logaritmos.', {}, [
      ['El limón tiene pH 2 y el agua, 7. Cinco pasos: es cien mil veces más ácido.', {}],
      ['En el piano, cada octava duplica las vibraciones. Contar octavas es un logaritmo en base 2.', { s: 1 }],
      ['De un susurro a una moto, el sonido lleva un millón de veces más energía. En decibeles, de 30 a 90.', { s: 2 }],
      ['Busca una palabra entre 1 024 botando cada vez la mitad: la hallas en diez pasos.', { s: 3 }, '$\\log_2 1\\,024 = 10$'],
    ], 'Ácidos, música, ruido, búsquedas: el logaritmo cuenta los **pasos**.'),
    error: simHaz('nr-lg-nueves', 'Error común: creer que $\\log_9 81$ es $81 \\div 9$. El logaritmo **cuenta** nueves. Ponlos hasta llegar a 81.',
      { hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuánto vale log₉ 81?', ops: ['9', '2', '3'], bien: 1, porque: '9 · 9 = 81: el 9 va dos veces. El 9 que sale al dividir es otra cosa.' } }, 'El logaritmo no divide ni multiplica por la base: **cuenta** cuántas veces va.'),
    errorJuegos: ['lg-valen'],
    problema: simHaz('nr-lg-dos', 'Armenia, 1999: 6.1. A igual distancia, la onda de Tumaco (1979) sería **100 veces** mayor. Busca su magnitud.',
      { hasta: (c, v) => v.d === 2, sol: { d: 2 }, predice: { q: '¿Qué magnitud tuvo Tumaco?', ops: ['7.1', '8.1', '12.2'], bien: 1, porque: '100 es 10 · 10: dos pasos más. Una magnitud el doble de grande no es el doble de onda.' } }, '$\\log 100 = 2$: cien veces la onda son **dos** magnitudes más.'),
    final: simMira('nr-lg-richter', 'Ya sabes qué hizo **Richter** con sus montones de papel.', { a: 1 }, [
      ['No anotó el tamaño de la onda, sino su logaritmo. A 100 km del temblor, una micra vale 0.', { regla: 1 }, '$\\log 1 = 0$'],
      ['Diez metros, diez millones de micras: 7. Todo cabe en una regla corta.', { a: 46, m: 7 }, '$\\log 10\\,000\\,000 = 7$'],
      ['Hoy se usa una escala parecida. El mayor temblor medido: Valdivia, Chile, 1960, con 9.5.', { m: 9.5, sub: 1 }],
      ['La energía crece aún más rápido: cada número más suelta unas 32 veces más.', { a: 24 }],
      ['Así que pasar de 6 a 7 no es «un poquito más». Es multiplicar.', { m: 7, a: 46, sub: 0 }],
    ], 'Un logaritmo vuelve corta una cantidad enorme: solo cuenta los **pasos**.'),
    cierre: 'Logaritmo: cuántas veces va la base.',
  });

  // ============================================================================================== ari-logaritmos-2 · la cuenta que se volvió suma
  // El estudio de Napier en su torre. larga: la multiplicación a mano; mal: el error; libro: las tablas; suma: la cuenta corta; bri: Briggs.
  M['nr-lg-napier'] = {
    ...quieta, alto: 184, v: { larga: 1, mal: 0, libro: 0, suma: 0, q: 0, bri: 0, mudo: 0, diez: 0, cal: 0 },
    dib(v) {
      const reng = [78, 60, 84, 66, 90, 72];
      let s = H.r(0, 0, 340, 184, 'gris2') + [0, 1, 2, 3, 4].map(j => lista(6, i => { const a = Math.max(0, -34 + i * 72 + (j % 2) * 34), b = Math.min(340, 34 + i * 72 + (j % 2) * 34); return b > a ? H.r(a, 4 + j * 30, b - a, 26, 'velo2', 3) : ''; })).join('') + H.r(0, 154, 340, 30, 'barro2');
      s += H.p('M20 104 V46 Q20 22 44 22 Q68 22 68 46 V104 Z', 'cielo') + H.c(52, 46, 7, 'luna') + H.e(34, 38, 1.6, 1.6, 'luna') + H.e(40, 66, 1.6, 1.6, 'luna') + H.r(14, 102, 60, 6, 'piedra');
      s += nom(H.mesa(196, 176, 1.7), 'mesa') + H.r(268, 100, 8, 24, 'papel', 2) + H.g(272, 97, 1, H.p('M0 -14 Q8 -4 0 3 Q-8 -4 0 -14 Z', 'fuego'), 0, 'llama');
      s += H.f(media(v.larga), H.g(0, 0, 1, H.r(140, 14, 116, 112, 'papel', 4) + tinta(246, 32, '49 268', 'b', 'end') + tinta(246, 53, '× 37 915', 'b', 'end') + H.l(150, 60, 248, 60, 'lin') + reng.map((w, i) => H.l(246 - w * 0.95 - i * 2, 70 + i * 9, 246 - i * 6, 70 + i * 9, 'lin')).join(''), 0, 'larga'), 'cuenta');
      s += H.f(v.mal, H.c(212, 86, 13, 'lir grueso') + H.r(262, 40, 72, 26, 'papel', 6) + tinta(298, 58, 'un error', 'b'), 'mal');
      s += H.f(media(v.libro), H.g(196, 126, 1.9, H.p('M0 -4 Q-16 -14 -34 -8 V-34 Q-16 -40 0 -30 Q16 -40 34 -34 V-8 Q16 -14 0 -4 Z', 'papel') + H.l(0, -30, 0, -4, 'lin') + [-30, -25, -20, -15].map(k => [-28, -20, -12, 6, 14, 22].map(x => H.l(x, k, x + 5, k, 'lin')).join('')).join(''), 0, 'tablas') + H.f(1 - v.cal, H.t(196, 40, '1614', 'B ho'), 'a1614'), 'libro');
      s += H.f(media(v.suma), H.g(0, 0, 1, H.r(140, 48, 116, 76, 'papel', 4) + tinta(198, 72, 'buscar', 's') + tinta(198, 92, 'sumar', 'b') + tinta(198, 112, 'buscar', 's'), 0, 'corta'), 'suma');
      s += H.f(v.q, H.t(198, 32, '¿sumar en vez de multiplicar?', 'b ho'), 'duda');
      s += H.f(media(v.mudo), H.r(136, 26, 124, 34, 'papel', 12) + tinta(198, 48, '. . .', 'B'), 'mudo') + H.f(media(v.diez), H.r(136, 20, 124, 58, 'papel', 8) + tinta(198, 44, 'log 1 = 0', 'b') + tinta(198, 66, 'log 10 = 1', 'b'), 'diez');
      s += H.f(media(v.cal), H.t(198, 36, '1617', 'B ho') + H.t(198, 58, 'de 1 a 1 000', 'hm'), 'mil');
      return s + nom(H.persona(100, 180, 1.35, { pelo: 'barba', tela: 3, mano: [22, -38] }), 'napier') + H.f(v.bri, nom(H.persona(296, 180, 1.35, { tela: 1, piel: 1, mano: [-22, -38] }), 'briggs'), 'visita');
    },
  };
  // Una página de la tabla: arriba el logaritmo, abajo la potencia. k: dónde está la lupa; lo que no ha alcanzado sale con «?».
  const CT = k => 30 + k * 40;
  M['nr-lg-tabla'] = {
    alto: 166, v: { k: 0 },
    mandos: { k: { et: 'Columna', min: 0, max: 7, paso: 1, cara: 'h', en: v => [CT(v.k), 140], de: x => (x - 30) / 40 } },
    calc: v => ({ x: 2 ** N(v.k) }),
    dib: (v, K, c) => H.noche(166) + H.r(8, 34, 324, 78, 'papel', 6) + H.l(12, 73, 328, 73, 'lin') + H.g(CT(v.k), 73, 1, H.r(-19, -36, 38, 72, 'oro', 7), 0, 'lente')
      + lista(8, i => tinta(CT(i), 60, i <= v.k + 0.01 ? i : '?', 'b') + tinta(CT(i), 98, 2 ** i, i === N(v.k) ? 'b' : '')) + H.t(12, 24, 'cuántas veces va el 2', 's ho', 'start') + H.t(12, 128, 'número', 's ha', 'start') + H.l(CT(0), 140, CT(7), 140, 'li'),
    lee: (v, c) => `$\\log_2 ${c.x} = ${N(v.k)}$`, dice: (v, c) => `El logaritmo en base 2 de ${c.x} es ${N(v.k)}.`,
  };
  // Dos tiras de doses. La segunda empieza en p; abajo, la regla de los logaritmos. Unirlas es sumar.
  const U = 34, X0 = 30, tiraDos = (x, y, k, cls, n) => H.g(x, y, 1, lista(k, i => H.r(i * U + 1, 0, U - 2, 26, cls, 5) + H.r(i * U + 1, 20, U - 2, 6, 'velo', 3) + tinta(i * U + U / 2, 18, '2', 'b')), 0, n);
  M['nr-lg-une'] = {
    alto: 182, v: { a: 2, b: 4, p: 0, ob: 1 },
    mandos: { p: { et: 'Lugar de la segunda tira', min: 0, max: 4, paso: 1, cara: 'h', en: v => [X0 + (v.p + v.b / 2) * U, 95], de: (x, y, v) => (x - X0) / U - v.b / 2 } },
    calc: v => ({ fin: N(v.p) + N(v.b), une: N(v.p) === N(v.a) }),
    dib(v, K, c) {
      const f = v.ob > 0.5 ? c.fin : N(v.a);
      return H.noche(182) + H.t(X0, 28, `${2 ** N(v.a)}`, 'b ha', 'start') + H.f(v.ob, H.t(X0 + 48, 28, `· ${2 ** N(v.b)}`, 'b hl', 'start'), 'por') + H.f(v.ob * (c.une ? 1 : 0), H.t(312, 28, `= ${2 ** (N(v.a) + N(v.b))}`, 'b ho', 'end'), 'prod')
        + tiraDos(X0, 44, N(v.a), 'azul', 'ta') + H.f(v.ob, tiraDos(X0 + v.p * U, 82, N(v.b), 'lima', 'tb'), 'seg') + H.l(X0 + N(v.a) * U, 40, X0 + N(v.a) * U, 134, 'lia pun')
        + H.l(X0, 140, X0 + 8.4 * U, 140, 'lio') + lista(9, i => H.l(X0 + i * U, 134, X0 + i * U, 146, 'lib fino') + H.t(X0 + i * U, 168, i, i === f ? 'b ho' : 'hm'));
    },
    lee: (v, c) => (c.une ? `$\\log_2(${2 ** N(v.a)} \\cdot ${2 ** N(v.b)}) = ${N(v.a)} + ${N(v.b)} = ${N(v.a) + N(v.b)}$` : `$\\log_2 ${2 ** N(v.a)} = ${N(v.a)} \\qquad \\log_2 ${2 ** N(v.b)} = ${N(v.b)}$`),
    dice: (v, c) => (c.une ? 'Una tira sigue a la otra: ninguna ficha se pierde.' : N(v.p) < N(v.a) ? 'Todavía se montan: hay fichas contadas dos veces.' : 'Queda un hueco entre las dos tiras.'),
  };
  // Arriba n factores, abajo m. t: parejas tachadas.
  M['nr-lg-resta'] = {
    alto: 172, v: { b: '2', n: 7, m: 3, t: 0 },
    mandos: { t: { et: 'Parejas tachadas', min: 0, max: 4, paso: 1, cara: 'h', en: v => [22 + v.t * 42, 142], de: x => (x - 22) / 42, limita: v => v.t <= v.m } },
    calc: v => ({ q: N(v.n) - N(v.t), ya: N(v.t) === N(v.m) }),
    dib(v, K, c) {
      const fic = (i, y, cls, k) => { const x = 43 + i * 42 - 17, on = i < v.t - 0.5; return H.f(on ? 0.4 : 1, H.g(x, y, 1, H.r(0, 0, 34, 28, on ? 'gris' : cls, 5) + H.r(0, 22, 34, 6, 'velo', 3) + tinta(17, 20, v.b, 'b'), 0, k), `f${k}`); };
      return H.noche(172) + lista(N(v.n), i => fic(i, 38, 'azul', `s${i}`)) + H.l(22, 78, 318, 78, 'lib') + lista(N(v.m), i => fic(i, 90, 'rojo', `i${i}`)) + lista(Math.min(N(v.t), N(v.m)), i => H.l(36 + i * 42, 122, 50 + i * 42, 34, 'lio'))
        + H.t(24, 24, `${mil((+v.b) ** N(v.n))} ÷ ${(+v.b) ** N(v.m)}`, 'b', 'start') + H.t(318, 24, c.ya ? `quedan ${c.q}` : 'tacha parejas', c.ya ? 'b ho' : 'hm', 'end') + H.l(22, 142, 22 + 42 * N(v.m), 142, 'li');
    },
    lee: (v, c) => (c.ya ? `$\\log_{${v.b}}(${texMil((+v.b) ** N(v.n))} \\div ${(+v.b) ** N(v.m)}) = ${N(v.n)} - ${N(v.m)} = ${c.q}$` : `$\\log_{${v.b}} ${texMil((+v.b) ** N(v.n))} = ${N(v.n)} \\qquad \\log_{${v.b}} ${(+v.b) ** N(v.m)} = ${N(v.m)}$`),
    dice: (v, c) => (c.ya ? `Arriba quedan ${c.q} sin pareja. Eso vale el logaritmo.` : N(v.t) ? (N(v.t) === 1 ? 'Va 1 pareja tachada: vale 1.' : `Van ${N(v.t)} parejas tachadas: cada una vale 1.`) : 'Uno de arriba y uno de abajo se tachan.'),
  };
  // Filas iguales de doses: a por fila, f filas.
  M['nr-lg-filas'] = {
    alto: 176, v: { a: 3, f: 1 },
    mandos: { f: { et: 'Copias', min: 1, max: 5, paso: 1, cara: 'v', en: v => [214, 26 + v.f * 26], de: (x, y) => (y - 26) / 26 } },
    calc: v => ({ t: N(v.a) * N(v.f) }),
    dib(v, K, c) {
      return H.noche(176) + H.l(214, 34, 214, 164, 'li') + lista(5, j => H.f(cl(v.f - j), H.g(24, 30 + j * 26, 1, lista(N(v.a), i => H.r(i * 36, 0, 34, 23, j % 2 ? 'tela2' : 'azul', 5) + tinta(i * 36 + 17, 17, '2', 'b')) + H.t(N(v.a) * 36 + 10, 17, `= ${2 ** N(v.a)}`, 's hm', 'start'), 0, `fila${j}`), `c${j}`))
        + H.t(286, 62, `${2 ** N(v.a)}${sup(N(v.f))}`, 'B') + H.t(286, 92, `${N(v.f)} × ${N(v.a)}`, 'hm') + H.t(286, 118, `${c.t} doses`, 'b ho');
    },
    lee: (v, c) => `$\\log_2 (${2 ** N(v.a)}^{${N(v.f)}}) = ${N(v.f)} \\cdot ${N(v.a)} = ${c.t}$`,
    dice: (v, c) => `${N(v.f)} ${N(v.f) === 1 ? 'copia' : 'copias'} de ${N(v.a)} doses: el 2 va ${c.t} veces.`,
  };
  // Dos reglas que valen logaritmos que no son enteros. s = 1: una sigue a la otra; s = -1: la segunda se descuenta desde el final.
  const RG = b => (b === '10' ? 92 : 37), regla = (x, y, w, cls, t, n, dx = 0) => H.g(x, y, 1, H.r(0, 0, w, 28, cls, 5) + H.r(0, 22, w, 6, 'velo', 3) + tinta(w / 2 + dx, 19, t, 'b'), 0, n);
  M['nr-lg-junta'] = {
    alto: 176, v: { b: '10', x: 5, y: 20, s: 1, p: 0, oy: 1 },
    mandos: { p: { et: 'Lugar de la segunda regla', min: 0, max: 5, paso: 1, cara: 'h', en: v => [30 + RG(v.b) * v.p, 92], de: (x, y, v) => (x - 30) / RG(v.b) } },
    calc(v) { const lg = x => Math.log(x) / Math.log(+v.b), A = lg(v.x), B = lg(v.y); return { A, B, ya: v.s > 0 ? Math.abs(v.p - A) < 0.02 : Math.abs(v.p + B - A) < 0.02 }; },
    dib(v, K, c) {
      const u = RG(v.b), n = v.b === '10' ? 3 : 8, d = v.b === '10' ? '' : '₂', r = v.s > 0 ? v.p + c.B : v.p, f = v.oy > 0.5 ? r : c.A;
      return H.noche(176) + regla(30, 40, u * c.A, 'azul', `log${d} ${N(v.x)}`, 'ra') + H.f(v.oy, regla(30 + u * v.p, 78, u * c.B, v.s > 0 ? 'lima' : 'rojo', `log${d} ${N(v.y)}`, 'rb'), 'otra')
        + H.t(30, 24, v.s > 0 ? 'suma' : 'resta', 's hm', 'start') + H.t(316, 24, c.ya ? `log${d} ${N(v.s > 0 ? v.x * v.y : v.x / v.y)}` : '', 'b ho', 'end') + H.l(30 + u * c.A, 36, 30 + u * c.A, 128, 'lia pun')
        + H.l(30, 134, 30 + u * (n + 0.1), 134, 'lio') + lista(n + 1, i => H.l(30 + i * u, 128, 30 + i * u, 140, 'lib fino') + H.t(30 + i * u, 164, i, Math.abs(f - i) < 0.03 ? 'b ho' : 'hm')) + H.g(30 + u * f, 134, 1, H.c(0, 0, 5, 'rojo'), 0, 'lee');
    },
    lee: (v, c) => { const d = v.b === '10' ? '' : '_{2}', o = v.s > 0 ? '+' : '-', R = N(v.s > 0 ? v.x * v.y : v.x / v.y); return `$\\log${d} ${N(v.x)} ${o} \\log${d} ${N(v.y)}${c.ya ? ` = \\log${d} ${R} = ${N(Math.log(R) / Math.log(+v.b))}` : ''}$`; },
    dice: (v, c) => (c.ya ? 'Las dos reglas quedaron ajustadas.' : v.s < 0 ? (v.p + c.B < c.A ? 'La roja todavía no llega al final de la azul.' : 'La roja se pasó del final de la azul.') : 'Pon una regla donde termina la otra.'),
  };
  // Con log 2 ≈ 0.3: b pasos de «por 10» y a pasos de «por 2» (hacia atrás, «entre 2»).
  const UD = 72, valD = v => 10 ** N(v.b) * 2 ** N(v.a);
  M['nr-lg-dato'] = {
    alto: 184, v: { a: 0, b: 0, meta: 0 },
    mandos: {
      b: { et: 'Veces por 10', min: 0, max: 3, paso: 1, cara: 'h', en: v => [34 + UD * v.b, 66], de: x => (x - 34) / UD },
      a: { et: 'Veces por 2', min: -1, max: 3, paso: 1, cara: 'h', en: v => [34 + UD * (v.b + 0.3 * v.a), 112], de: (x, y, v) => ((x - 34) / UD - v.b) / 0.3, limita: v => v.b + v.a >= 0 },
    },
    calc: v => ({ n: valD(v), l: N((N(v.b) + 0.3 * N(v.a)) * 10) / 10 }),
    dib(v, K, c) {
      const xb = 34 + UD * v.b, xa = xb + UD * 0.3 * v.a;
      return H.noche(184) + H.t(34, 28, v.meta ? `busca ${v.meta}` : 'número', 'hm', 'start') + H.t(316, 30, c.n < 1 ? '1/2' : mil(c.n), 'B ho', 'end')
        + H.g(0, 0, 1, H.r(34, 52, xb - 34, 28, 'azul', 5), 0, 'dieces') + lista(3, i => H.f(cl(v.b - i), tinta(34 + UD * (i + 0.5), 72, '× 10', 'b'), `d${i}`)) + H.g(0, 0, 1, H.r(Math.min(xa, xb), 98, Math.abs(xa - xb), 28, v.a < 0 ? 'rojo' : 'lima', 5), 0, 'doses') + H.l(xb, 48, xb, 140, 'lia pun')
        + H.t(Math.max(40, v.a < -0.5 ? xa - 30 : xb - 24), v.a < -0.5 ? 118 : 118, v.a < -0.5 && xa > 70 ? '÷ 2' : v.a > 0.5 && xb > 70 ? `× ${2 ** N(v.a)}` : '', 'b hm', 'end')
        + H.l(34, 146, 326, 146, 'lio') + lista(5, i => H.l(34 + i * UD, 140, 34 + i * UD, 152, 'lib fino') + H.t(34 + i * UD, 174, i, 'hm')) + H.g(xa, 146, 1, H.c(0, 0, 5, 'rojo'), 0, 'lee');
    },
    lee: (v, c) => { const p = [N(v.b) ? `${N(v.b)}` : '', N(v.a) ? `${N(v.a) < 0 ? '-' : N(v.b) ? '+' : ''} ${N(v.a) ** 2 === 1 ? '' : `${Math.abs(N(v.a))} \\cdot `}0.3` : ''].join(' ').trim(); return `$\\log ${c.n < 1 ? '\\tfrac12' : texMil(c.n)} ${N(v.a) ? '\\approx' : '='} ${p || 0}${N(v.a) && (N(v.b) || Math.abs(N(v.a)) > 1) ? ` = ${c.l}` : ''}$`; },
    dice: (v, c) => (N(v.a) < 0 ? 'Entre 2: retrocede 0.3.' : N(v.a) ? `Cada «por 2» avanza 0.3. Llevas ${c.l}.` : N(v.b) ? 'Cada «por 10» avanza 1 completo.' : 'En el 1 todavía no has avanzado.'),
  };
  // Tres fichas sobre el piso del cero: arriba suman, abajo restan. ns: los tres números; tx: el logaritmo que se abre.
  const PY = e => 118 - e * 24, term = (e, n) => (e === 0 ? '' : `${e < 0 ? '-' : '+'} ${Math.abs(e) === 1 ? '' : Math.abs(e)}\\log ${n}`);
  const col = (k, x) => ({ min: -1, max: 3, paso: 1, cara: 'v', en: v => [x, PY(v[k])], de: (_x, y) => (118 - y) / 24 });
  M['nr-lg-abre'] = {
    alto: 172, v: { ns: '2,11,13', cab: 'log (2³ · 11 ÷ 13)', a: 0, b: 0, c: 0 },
    mandos: { a: { et: 'Primer número', ...col('a', 50) }, b: { et: 'Segundo número', ...col('b', 148) }, c: { et: 'Tercer número', ...col('c', 244) } },
    calc: v => ({ e: [N(v.a), N(v.b), N(v.c)] }),
    dib(v, K, c) {
      const ns = v.ns.split(','), cls = ['azul', 'lima', 'oro'];
      return H.noche(172) + H.t(170, 26, v.cab, 'b') + H.r(24, 118, 306, 46, 'gris2', 6) + H.l(24, 118, 330, 118, 'lib') + H.t(16, 122, '0', 'hm') + H.t(16, 62, '+', 'b hl') + H.t(16, 150, '−', 'b hr')
        + ['a', 'b', 'c'].map((k, i) => { const x = [50, 148, 244][i], y = PY(v[k]), e = c.e[i]; return H.g(0, 0, 1, H.r(x - 5, Math.min(118, y), 10, Math.abs(118 - y), v[k] < 0 ? 'rojo' : cls[i], 3), 0, `h${k}`) + H.t(x + 27, y + (e ? 5 : -6), `${e === 1 || !e ? '' : menos(e === -1 ? '−' : e)} log ${ns[i]}`.trim(), e < 0 ? 'b hr' : e ? 'b' : 'hm', 'start') + H.g(x, y, 1, H.c(0, 0, 9, v[k] < 0 ? 'rojo' : cls[i]), 0, `p${k}`); }).join('');
    },
    lee: (v, c) => { const ns = v.ns.split(','), t = c.e.map((e, i) => term(e, ns[i])).join(' ').trim().replace(/^\+ /, ''); return `$${t || '0'}$`; },
    dice: (v, c) => (c.e.every(e => !e) ? 'Todo está en el piso: aún no suma ni resta nada.' : 'Arriba del piso suma; debajo, resta. La altura es cuántas veces va.'),
  };
  // 8 + 8 fichas, y al lado las que tiene 2 a la k.
  const monto = (x0, y0, n, cols, cls, id) => H.g(x0, y0, 1, lista(n, i => H.c((i % cols) * 13, -Math.floor(i / cols) * 13, 5.2, typeof cls === 'function' ? cls(i) : cls)), 0, id);
  M['nr-lg-ocho'] = {
    alto: 188, v: { k: 6 },
    mandos: { k: { et: 'Logaritmo', min: 2, max: 6, paso: 1, cara: 'h', en: v => [40 + (v.k - 2) * 65, 150], de: x => 2 + (x - 40) / 65 } },
    calc: v => ({ n: 2 ** N(v.k) }),
    dib: (v, K, c) => H.noche(188) + H.t(80, 26, '8 + 8 = 16', 'b ha') + monto(34, 114, 16, 8, i => (i < 8 ? 'azul' : 'tela2'), 'dos') + H.t(248, c.n > 32 ? 16 : 26, `2${sup(N(v.k))} = ${c.n}`, `b ${c.n === 16 ? 'hl' : 'hr'}`) + monto(202, 118, c.n, 8, c.n === 16 ? 'lima' : 'rojo', `pot${c.n}`)
      + H.l(40, 150, 300, 150, 'li') + lista(5, i => H.l(40 + i * 65, 145, 40 + i * 65, 155) + H.t(40 + i * 65, 183, i + 2, i + 2 === N(v.k) ? 'b ho' : 'hm')),
    lee: (v, c) => `$2^{${N(v.k)}} = ${c.n}$`, dice: (v, c) => (c.n === 16 ? 'Igual cantidad de fichas en los dos lados.' : c.n > 16 ? 'A la derecha hay fichas de más.' : 'A la derecha faltan fichas.'),
  };
  // La luz: dos tramos medidos en ceros. p: dónde empieza el segundo.
  const UL = 21.5;
  M['nr-lg-luz'] = {
    alto: 184, v: { p: 0 },
    mandos: { p: { et: 'Lugar del segundo tramo', min: 0, max: 6.5, paso: 0.5, cara: 'h', en: v => [24 + UL * v.p, 98], de: x => (x - 24) / UL } },
    calc: v => ({ fin: v.p + 7.5, ya: Math.abs(v.p - 5.5) < 0.1 }),
    dib(v, K, c) {
      const f = 24 + UL * c.fin;
      return H.noche(184) + H.g(28, 26, 1, H.c(0, 0, 13, 'luna') + lista(8, i => H.l(17 * Math.cos(i * 0.785), 17 * Math.sin(i * 0.785), 22 * Math.cos(i * 0.785), 22 * Math.sin(i * 0.785), 'lio fino')), 0, 'sol') + H.g(0, 0, 1, H.l(54, 26, f - 6, 26, 'lio') + H.p(`M${XPK.n(f - 14)} 20 L${XPK.n(f - 4)} 26 L${XPK.n(f - 14)} 32`, 'lio'), 0, 'rayo')
        + regla(24, 46, UL * 5.5, 'azul', 'velocidad', 'ra') + regla(24 + UL * v.p, 84, UL * 7.5, 'lima', 'segundos', 'rb', 10) + H.l(24 + UL * 5.5, 42, 24 + UL * 5.5, 136, 'lia pun')
        + H.l(24, 142, 24 + UL * 14.2, 142, 'lio') + lista(8, i => H.l(24 + i * 2 * UL, 136, 24 + i * 2 * UL, 148, 'lib fino') + H.t(24 + i * 2 * UL, 172, i * 2, 'hm')) + H.g(f, 142, 1, H.c(0, 0, 5, 'rojo'), 0, 'lee');
    },
    lee: (v, c) => (c.ya ? '$5.5 + 7.5 = 13$' : '$5.5 \\qquad 7.5$'), dice: (v, c) => (c.ya ? 'Un tramo sigue al otro: 13.' : v.p < 5.5 ? 'Los dos tramos todavía se montan.' : 'Quedó un hueco entre los tramos.'),
  };
  M['nr-lg-v2'] = hisVueltas([
    () => H.c(286, 40, 22, 'luna') + H.c(279, 35, 4, 'gris') + H.c(293, 47, 5, 'gris') + H.g(160, 104, 1, H.r(-128, -30, 256, 60, 'papel', 4) + H.r(-104, -12, 216, 24, 'oro', 2) + lista(11, i => { const x = -120 + 236 * Math.log10(i + 1) / 1.05; return H.l(x, -30, x, -20, 'lin') + H.l(x + 4, -12, x + 4, -4, 'lin') + H.l(x, 20, x, 30, 'lin'); }) + H.r(24, -36, 34, 72, 'vidrio', 3) + H.l(41, -36, 41, 36, 'lir fino'), -5, 'regla') + H.t(120, 40, 'una regla que multiplica', 'hm'),
    () => H.g(110, 118, 1, H.e(0, 0, 84, 44, 'li') + H.c(-26, 0, 13, 'luna'), 0, 'orbita') + H.c(177, 91, 8, 'rojo') + H.g(264, 130, 1.5, H.r(-28, -52, 56, 66, 'barro', 3) + H.r(-28, -52, 7, 66, 'barro2', 2) + H.r(-14, -40, 34, 18, 'papel', 2) + H.c(3, -5, 9, 'oro'), 0, 'tomo') + H.t(264, 30, '1627', 'B ho'),
    () => H.g(92, 92, 1, H.r(-58, -34, 116, 76, 'gris2', 10) + H.r(-26, -48, 46, 18, 'gris2', 5) + H.r(32, -26, 18, 9, 'faro', 2) + H.c(-4, 4, 31, 'negro') + H.c(-4, 4, 23, 'azul') + H.c(-4, 4, 10, 'negro') + H.c(-12, -5, 5, 'brillo'), 0, 'camara') + lista(7, i => H.r(182 + i * 20, 120 - i * 12, 15, 14 + i * 12, i < 4 ? 'azul' : 'lima', 3)) + H.t(248, 160, '4 + 2 = 6 pasos', 'b ho'),
    () => H.g(66, 92, 1, H.r(-34, -44, 68, 92, 'gris2', 8) + H.c(0, 14, 24, 'negro') + H.c(0, 14, 11, 'gris') + H.c(0, -24, 10, 'negro') + H.c(0, -24, 4, 'gris'), 0, 'parlante') + [0, 1, 2].map(i => H.p(`M${112 + i * 13} ${72 - i * 9} Q${124 + i * 16} 92 ${112 + i * 13} ${112 + i * 9}`, 'lio')).join('') + H.t(246, 74, '+20 y +10', 'ha') + H.t(246, 104, '+30', 'B ho') + H.t(246, 130, 'decibeles', 'hm'),
  ]);

  xpNarra('ari-logaritmos-2', {
    historia: simMira('nr-lg-napier', 'Hubo un tiempo en que multiplicar era un **tormento**.', {}, [
      ['Escocia, hacia 1600. Para seguir un planeta o guiar un barco se multiplican números enormes, a mano.', {}],
      ['Una sola cuenta gasta un buen rato. Y un error daña todo lo que sigue.', { mal: 1 }],
      ['John Napier, en su torre de Merchiston, pasó años buscando un atajo.', { mal: 0 }],
      ['En 1614 publicó un libro lleno de tablas de unos números que llamó logaritmos.', { larga: 0, libro: 1 }],
      ['La promesa: busca dos logaritmos en la tabla, súmalos y casi ya multiplicaste. ¿Cómo puede ser?', { libro: 0, suma: 1, q: 1 }],
    ], 'Napier prometía cambiar cada **multiplicación** por una suma.'),
    recuerda: xpLazo('ari-logaritmos-1', simHaz('nr-lg-tabla', 'Una **tabla** de logaritmos es esto. Arriba, cuántas veces va el 2. Lleva la lupa al logaritmo de **16**.',
      { hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuánto vale log₂ 16?', ops: ['8', '4', '2'], bien: 1, porque: '16 es 2 · 2 · 2 · 2: el 2 va cuatro veces. El 8 sería dividir.' } }, '$\\log_2 16 = 4$: la tabla ya hizo la cuenta por ti.')),
    ideas: [
      ['Multiplicar suma', ['lg-junta-factores'],
        simMira('nr-lg-une', 'Hagamos **16 · 8** con la idea de Napier, pero contando doses.', { a: 4, b: 3, ob: 0 }, [
          ['Dieciséis es el 2 cuatro veces. Su logaritmo es 4.', {}, '$\\log_2 16 = 4$'],
          ['Ocho es el 2 tres veces. Su logaritmo es 3.', { ob: 1 }, '$\\log_2 8 = 3$'],
          ['Multiplicarlos es ponerlos todos en una sola fila.', { p: 4 }, '$16 \\cdot 8 = 2^7$'],
          ['Cuatro y tres: siete doses. No se multiplicó nada, solo se contó.', {}, '$\\log_2(16 \\cdot 8) = 4 + 3 = 7$'],
          ['En la tabla, debajo del 7 está 128. Ese es el producto.', {}, '$16 \\cdot 8 = 128$'],
        ], 'El logaritmo de un **producto** es la **suma** de los logaritmos.'),
        xpLazo('alg-21b', simHaz('nr-lg-une', 'Al multiplicar potencias de la **misma base**, los exponentes se suman. Desliza la segunda tira hasta donde termina la **primera**.',
          { hasta: (c, v) => v.p === 2, sol: { p: 2 }, predice: { q: '¿Cuánto vale log₂(4 · 16)?', ops: ['2 · 4 = 8', '2 + 4 = 6', '64'], bien: 1, porque: 'Se cuentan juntos: dos doses y cuatro doses. 64 es el número, no el logaritmo.' } }, '$\\log_2(4 \\cdot 16) = 2 + 4 = 6$. Los números se multiplican; los logaritmos se **suman**.'))],
      ['Dividir resta', ['lg-tacha-factores'],
        simMira('nr-lg-resta', 'Ahora **128 ÷ 8**. Arriba van los doses del 128 y abajo los del 8.', {}, [
          ['Siete doses arriba y tres abajo.', {}, '$7 \\ \\text{ y } \\ 3$'],
          ['Un 2 de arriba con uno de abajo es 2 ÷ 2: vale 1. Se tachan.', { t: 1 }, '$\\tfrac{2}{2} = 1$'],
          ['Se van tres parejas, una por cada 2 de abajo.', { t: 3 }],
          ['Arriba quedan cuatro doses: siete menos tres.', {}, '$\\log_2(128 \\div 8) = 7 - 3 = 4$'],
          ['Debajo del 4, la tabla dice 16. Y 128 ÷ 8 es 16.', {}, '$128 \\div 8 = 16$'],
        ], 'El logaritmo de una **división** es la **resta**: arriba menos abajo.'),
        xpLazo('ari-fracciones-2', simHaz('nr-lg-resta', 'Simplificar también es tachar parejas. Aquí van cincos: **3 125 ÷ 25**. Tacha todas las que puedas.',
          { v: { b: '5', n: 5, m: 2 }, hasta: (c, v) => v.t === 2, sol: { t: 2 }, predice: { q: '¿Cuánto vale log₅(3 125 ÷ 25)?', ops: ['125', '5 ÷ 2', '5 − 2'], bien: 2, porque: 'Cinco cincos menos dos: quedan 3. El 125 es lo que da la división.' } }, '$\\log_5(3\\,125 \\div 25) = 5 - 2 = 3$.'))],
      ['La potencia multiplica', ['lg-copia-grupos'],
        simMira('nr-lg-filas', '¿Y el logaritmo de **16³**? Son tres copias de 16.', { a: 4 }, [
          ['Una copia de 16 tiene cuatro doses.', {}, '$\\log_2 16 = 4$'],
          ['Dos copias: cuatro y cuatro.', { f: 2 }, '$\\log_2 (16^2) = 4 + 4$'],
          ['Tres copias: tres veces cuatro. Son doce doses.', { f: 3 }, '$\\log_2 (16^3) = 3 \\cdot 4 = 12$'],
          ['Sumar tres veces lo mismo es multiplicar por 3.', {}],
          ['El exponente salió del logaritmo y pasó al frente.', {}, '$\\log_2 (16^3) = 3 \\cdot \\log_2 16$'],
        ], 'Un **exponente** baja al frente y multiplica.'),
        simHaz('nr-lg-filas', 'Cada 8 tiene tres doses. Jala hacia abajo hasta tener las copias de **8⁵**.',
          { hasta: (c, v) => v.f === 5, sol: { f: 5 }, predice: { q: '¿Cuánto vale log₂ (8⁵)?', ops: ['3 + 5', '5 · 3', '3⁵'], bien: 1, porque: 'Son cinco filas de tres doses: 15. Sumar 3 + 5 dejaría filas sin contar.' } }, '$\\log_2 (8^5) = 5 \\cdot 3 = 15$.')],
      ['Un solo logaritmo', ['lg-un-solo-log'],
        simMira('nr-lg-junta', 'Las leyes también sirven **al revés**. Mira esta suma: log 5 + log 20.', { oy: 0 }, [
          ['Suelto, log 5 no es un número entero: cae entre 0 y 1.', {}, '$\\log 5 \\approx 0.7$'],
          ['Log 20 tampoco. Cae entre 1 y 2.', { oy: 1 }, '$\\log 20 \\approx 1.3$'],
          ['Pero una suma de logaritmos es el logaritmo del producto: 5 por 20.', { p: Math.log10(5) }, '$\\log 5 + \\log 20 = \\log 100$'],
          ['Y cien es 10 · 10. Da 2: un entero.', {}, '$\\log 100 = 2$'],
          ['Eso sí: las dos bases tienen que ser iguales.', {}],
        ], 'Con la **misma base**, varios logaritmos se juntan en uno.'),
        simHaz('nr-lg-junta', 'Ahora **resta**. Corre la regla roja hasta que termine justo donde termina la azul. Lo que sobra es el resultado.',
          { v: { b: '2', x: 80, y: 5, s: -1 }, hasta: (c, v) => v.p === 4, sol: { p: 4 }, predice: { q: 'log₂ 80 − log₂ 5 es igual a…', ops: ['log₂ 75', 'log₂ 16', 'log₂ 400'], bien: 1, porque: 'La resta viene de dividir: 80 ÷ 5 = 16. No de restar 80 − 5.' } }, '$\\log_2 80 - \\log_2 5 = \\log_2 16 = 4$.')],
      ['Con un solo dato', ['lg-regla-dato'],
        simMira('nr-lg-dato', 'De la tabla solo recuerdas una cosa: **log 2 ≈ 0.3**. Con eso alcanza para muchos.', {}, [
          ['Cada «por 2» avanza 0.3.', { a: 1 }, '$\\log 2 \\approx 0.3$'],
          ['Cuatro es 2 · 2: avanza dos veces.', { a: 2 }, '$\\log 4 \\approx 0.3 + 0.3 = 0.6$'],
          ['Veinte es 10 por 2. El 10 avanza 1 completo.', { a: 1, b: 1 }, '$\\log 20 \\approx 1 + 0.3 = 1.3$'],
          ['Cinco es 10 entre 2: avanza 1 y retrocede 0.3.', { a: -1 }, '$\\log 5 \\approx 1 - 0.3 = 0.7$'],
        ], 'Arma el número con lo que **conoces**.'),
        simHaz('nr-lg-dato', 'Llega a **500**. Mueve la tira azul para multiplicar por 10 y la otra para multiplicar o dividir entre 2.',
          { v: { meta: 500 }, hasta: c => c.n === 500, sol: { b: 3, a: -1 }, predice: { q: '¿Cómo se arma 500?', ops: ['1 000 ÷ 2', '100 · 2 · 2', '1 000 − 2'], bien: 0, porque: 'Da 500 y solo usa el 10 y el 2. Con 100 · 2 · 2 se llega a 400.' } }, '$\\log 500 \\approx 3 - 0.3 = 2.7$.')],
      ['Varias leyes a la vez', ['lg-expande'],
        simMira('nr-lg-abre', 'Cuando hay de todo, se abre **por partes**: cada número va por su lado.', { ns: '5,13,7', cab: 'log (5 · 13² ÷ 7)' }, [
          ['El 5 está multiplicando: sube uno. Suma.', { a: 1 }, '$\\log 5$'],
          ['El 13 también multiplica, y tiene un 2 de exponente: sube dos.', { b: 2 }, '$\\log 5 + 2\\log 13$'],
          ['El 7 divide. Baja: resta.', { c: -1 }, '$\\log 5 + 2\\log 13 - \\log 7$'],
          ['Ningún número cambió. Solo cambió cómo se escribe la cuenta.', {}],
        ], 'Lo que multiplica **suma**; lo que divide, **resta**.'),
        simHaz('nr-lg-abre', 'Abre este logaritmo: **sube o baja** cada número hasta donde le toca.',
          { hasta: (c, v) => v.a === 3 && v.b === 1 && v.c === -1, sol: { a: 3, b: 1, c: -1 }, predice: { q: '¿Quién va a quedar abajo del piso?', ops: ['El 2', 'El 11', 'El 13'], bien: 2, porque: 'El 13 está dividiendo, y dividir se vuelve restar.' } }, 'Abierto: tres veces log 2, más log 11, menos log 13.')],
    ],
    aparece: simMira('nr-lg-v2', 'Cambiar multiplicaciones por sumas sirvió para **mucho**.', {}, [
      ['Dos reglas con marcas de logaritmos se deslizan y multiplican. Una así viajó en misiones Apolo.', {}],
      ['Kepler usó logaritmos en sus tablas de los planetas, de 1627.', { s: 1 }],
      ['En una cámara, cada paso duplica la luz. Cuatro pasos y dos más son seis: 64 veces la luz.', { s: 2 }, '$16 \\cdot 4 = 2^{4+2}$'],
      ['Un aparato aumenta la energía del sonido 100 veces y otro, 10. En decibeles solo se suma: 20 y 10.', { s: 3 }],
    ], 'Donde algo **multiplica** varias veces, el logaritmo deja una suma.'),
    error: simHaz('nr-lg-ocho', 'Error común: abrir $\\log_2(8 + 8)$ como 3 + 3 = **6**. Baja el 6 hasta que los dos lados tengan las mismas fichas.',
      { hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuánto vale log₂(8 + 8)?', ops: ['6', '4', '9'], bien: 1, porque: '3 + 3 es para 8 · 8 = 64. Aquí se suma: 8 + 8 = 16, y 16 = 2⁴.' } }, 'Las leyes abren productos y divisiones. Una **suma** adentro se hace primero.'),
    errorJuegos: ['lg-valen'],
    problema: xpLazo('ari-decimales-4', simHaz('nr-lg-luz', '¿Cuántos km recorre la luz en un año? Su velocidad por los segundos del año: logaritmos **5.5** y **7.5**. Une los tramos.',
      { hasta: (c, v) => v.p === 5.5, sol: { p: 5.5 }, predice: { q: '¿Cuál es el logaritmo del resultado?', ops: ['5.5 · 7.5', '5.5 + 7.5', '7.5 − 5.5'], bien: 1, porque: 'Los números se multiplican, así que sus logaritmos se suman: 13.' } }, 'Unos $10^{13}$ km: **diez billones**. Y solo hiciste una suma.')),
    final: simMira('nr-lg-napier', 'El libro de **Napier** llegó a Londres, y alguien no pudo quedarse quieto.', { larga: 0 }, [
      ['En 1615, el profesor Henry Briggs viajó varios días en coche de caballos para conocerlo.', { bri: 1 }],
      ['Cuentan que se miraron casi un cuarto de hora, con admiración, sin decir una palabra.', { mudo: 1 }],
      ['Después acordaron una mejora: base 10, y que el logaritmo de 1 fuera 0.', { mudo: 0, diez: 1 }],
      ['En 1617, Briggs publicó los de los primeros mil números. Napier murió ese mismo año.', { diez: 0, libro: 1, cal: 1, bri: 0 }],
      ['Por más de tres siglos, medio mundo multiplicó así: buscando, sumando y volviendo a buscar.', { cal: 0, libro: 0, suma: 1 }],
    ], 'La promesa se cumplió: el logaritmo de un producto es una **suma**.'),
    cierre: 'Multiplicar suma, dividir resta y el exponente pasa al frente.',
  });

  // ============================================================================================== ari-logaritmos-3 · el hombre del hielo
  // Los Alpes. cuerpo: asoma del hielo; hacha: la que llevaba; lab: la muestra bajo la lupa; pir: las pirámides, para comparar.
  M['nr-lg-hielo'] = {
    ...quieta, alto: 184, v: { gente: 1, hoy: 0, hacha: 0, q: 0, lab: 0, mitad: 0, edad: 0, pir: 0, tat: 0 },
    dib(v) {
      const af = cl(1 - 2 * Math.max(v.lab, v.pir));
      let s = H.noche(184) + H.f(af, H.p('M0 120 L58 44 L104 98 L160 26 L228 104 L276 58 L340 116 V184 H0 Z', 'monte') + H.p('M58 44 L40 68 L54 64 L62 74 L76 65 Z M160 26 L134 60 L150 54 L162 68 L176 56 L188 58 Z M276 58 L254 78 L270 76 L280 84 L294 74 Z', 'nieve') + H.p('M0 132 Q80 104 170 122 Q260 138 340 116 V184 H0 Z', 'nieve') + H.p('M110 150 Q150 126 214 138 Q262 148 250 168 Q180 180 122 170 Z', 'agua2') + H.p('M124 152 Q160 134 210 144', 'lib fino'), 'monte');
      s += H.f(af, H.g(178, 156, 1, H.c(-36, -5, 7.5, 'barro2') + H.p('M-28 -10 Q4 -16 30 -7 L48 -3 L48 4 L26 5 Q-4 7 -28 2 Z', 'barro2') + H.p('M-22 0 L-2 9 L16 6', 'li'), 4, 'otzi'), 'cuerpo');
      s += H.f(v.gente * af, nom(H.persona(66, 178, 1.2, { pelo: 'gorro', tela: 1, mano: [20, -30] }), 'helmut') + nom(H.persona(290, 176, 1.2, { pelo: 'largo', tela: 2, mano: [-20, -30] }), 'erika'), 'caminan');
      s += H.f(media(v.hoy), H.t(170, 24, '¿un montañista perdido?', 'b hm'), 'hoy');
      s += H.f(media(v.hacha), H.r(112, 8, 116, 76, 'gris', 12) + H.r(116, 12, 108, 68, 'cielo', 9) + H.g(166, 50, 1, H.p('M-40 24 L22 -24 L27 -17 L-35 30 Z', 'barro2') + H.p('M16 -30 L24 -34 L44 -8 Q34 2 24 2 Z', 'oro') + H.p('M26 -31 L44 -8 Q39 -3 34 -1 Z', 'barro') + H.p('M13 -17 L22 -10 M18 -21 L27 -14', 'lin'), 0, 'hacha'), 'hacha1');
      s += H.f(v.q, H.t(284, 34, '¿qué edad?', 'b ho'), 'duda');
      s += H.f(media(v.lab), H.g(86, 92, 1.75, H.l(12, 12, 28, 28, 'lig grueso') + H.c(0, 0, 25, 'gris') + H.c(0, 0, 21, 'monte'), 0, 'lente') + lista(30, i => { const a = i * 2.4, d = 5.6 * Math.sqrt(i + 0.5); return H.c(86 + d * Math.cos(a), 92 + d * Math.sin(a), 2.7, i % 15 < 8 ? 'oro' : 'gris2'); }) + H.t(240, 46, 'carbono 14', 'ho') + H.f(v.mitad, H.t(240, 78, 'queda poco más', 'hm') + H.t(240, 98, 'de la mitad', 'hm'), 'mit') + H.f(v.edad, H.t(240, 134, '5 300 años', 'B ho'), 'edad'), 'lab');
      s += H.f(media(v.pir), H.suelo(150, 184, 'barro2') + H.p('M44 150 L104 62 L164 150 Z', 'oro') + H.p('M104 62 L164 150 H118 Z', 'barro') + H.t(104, 174, 'hace 4 500', 's hm') + H.p('M196 148 Q250 118 306 146 Q300 158 206 158 Z', 'agua2') + H.g(248, 150, 1, H.c(-36, -5, 7.5, 'barro2') + H.p('M-28 -10 Q4 -16 30 -7 L48 -3 L48 4 L26 5 Q-4 7 -28 2 Z', 'barro2'), 0, 'otzi2') + H.t(248, 174, 'hace 5 300', 's hm'), 'pir');
      return s + H.f(media(v.tat), H.r(188, 36, 132, 58, 'gris2', 10) + H.t(254, 60, 'unos 45 años', 'b ha') + H.t(254, 84, '61 tatuajes', 'b ho'), 'tat');
    },
  };
  // 64 átomos de carbono 14: a las k mitades quedan 64 ÷ 2^k. ed: una edad para ubicar en la regla de años.
  const XK = k => 40 + k * 65;
  M['nr-lg-carbono'] = {
    alto: 186, v: { k: 0, ed: 0 },
    mandos: { k: { et: 'Mitades', min: 0, max: 4, paso: 1, cara: 'h', en: v => [XK(v.k), 142], de: x => (x - 40) / 65 } },
    calc: v => ({ p: 2 ** N(v.k), n: 64 / 2 ** N(v.k), a: 5730 * N(v.k) }),
    dib: (v, K, c) => H.noche(186) + lista(64, i => H.c(30 + (i % 16) * 11.4, 34 + Math.floor(i / 16) * 20, 4.6, Math.floor(i / 16) + (i % 16) * 4 < c.n ? 'oro' : 'gris2'))
      + H.t(272, 48, 'queda', 's hm') + H.t(272, 78, c.p === 1 ? 'todo' : `1/${c.p}`, 'B ho') + H.l(XK(0), 142, XK(4), 142, 'li') + (v.ed ? H.l(XK(v.ed / 5730), 116, XK(v.ed / 5730), 156, 'lir') + H.t(XK(v.ed / 5730) + 6, 118, `${mil(v.ed)} años`, 's hr', 'start') : '')
      + lista(5, i => H.l(XK(i), 137, XK(i), 147) + H.t(XK(i), 180, mil(5730 * i), i === N(v.k) ? 's ho' : 's hm')),
    lee: (v, c) => (N(v.k) ? `$${Array(N(v.k)).fill('\\tfrac12').join(' \\cdot ')} = \\tfrac{1}{${c.p}}$` : '$1$'),
    dice: (v, c) => (N(v.k) ? `${N(v.k)} ${N(v.k) === 1 ? 'vez' : 'veces'} a la mitad: pasaron ${mil(c.a)} años.` : 'Recién murió: conserva todo su carbono 14.'),
  };
  // La familia: base, exponente y número. t: cuál está tapado.
  const FX = [66, 170, 274], raizT = (n, x) => `\\sqrt${n === 2 ? '' : `[${n}]`}{${x}}`;
  M['nr-lg-familia'] = {
    alto: 180, v: { b: 2, e: 6, t: 2, ab: 0 },
    mandos: { t: { et: 'Lo que falta', min: 0, max: 2, paso: 1, cara: 'h', en: v => [66 + v.t * 104, 138], de: x => (x - 66) / 104 } },
    calc: v => ({ x: N(v.b) ** N(v.e) }),
    dib(v, K, c) {
      const t = N(v.t), va = [N(v.b), N(v.e), c.x];
      return H.noche(180) + H.t(170, 26, ['falta la base: raíz', 'falta el exponente: logaritmo', 'falta el número: potencia'][t], 'b ho')
        + FX.map((x, i) => H.g(x, 78, 1, H.r(-34, -28, 68, 56, ['azul', 'oro', 'lima'][i], 10) + H.r(-34, 18, 68, 10, 'velo', 5) + tinta(0, 9, i === t && v.ab < 0.5 ? '?' : va[i], 'B'), 0, `pz${i}`) + H.t(x, 172, ['base', 'exponente', 'número'][i], i === t ? 'ho' : 'hm')).join('')
        + H.g(66 + 104 * v.t, 78, 1, H.r(-39, -33, 78, 66, 'lib', 13), 0, 'marco') + H.l(66, 138, 274, 138, 'li');
    },
    lee: (v, c) => [`$${raizT(N(v.e), c.x)} = ${v.ab > 0.5 ? N(v.b) : '{?}'}$`, `$\\log_{${N(v.b)}} ${c.x} = ${v.ab > 0.5 ? N(v.e) : '{?}'}$`, `$${N(v.b)}^{${N(v.e)}} = ${v.ab > 0.5 ? c.x : '{?}'}$`][N(v.t)],
    dice: v => ['¿Qué número se multiplicó?', '¿Cuántas veces se multiplicó?', '¿A cuánto se llega?'][N(v.t)],
  };
  // Ida y vuelta: el 6 entra a una máquina y sale por otra. m: cuál máquina espera al otro lado.
  const MQ = [['√', 8, '\\sqrt{64}'], ['÷ 2', 32, '64 \\div 2'], ['log₂', 6, '\\log_2 64']], caja = (x, y, t, cls, n) => H.g(x, y, 1, H.r(-31, -26, 62, 52, 'gris2', 9) + H.r(-26, -21, 52, 34, cls, 6) + H.r(-20, 17, 8, 5, 'faro', 2) + H.r(12, 17, 8, 5, 'rojo', 2) + tinta(0, 3, t, 'b'), 0, n);
  M['nr-lg-ida'] = {
    alto: 184, v: { ida: '2ⁿ', a: '6', x: '64', vu: '', r: '', m: 0, p: 2, lib: 1 },
    mandos: { m: { et: 'Máquina de vuelta', min: 0, max: 2, paso: 1, cara: 'h', en: v => [70 + v.m * 100, 146], de: x => (x - 70) / 100 } },
    calc: v => ({ s: v.lib > 0.5 ? MQ[N(v.m)][1] : +v.r, t: v.lib > 0.5 ? MQ[N(v.m)][0] : v.vu }),
    dib(v, K, c) {
      const fic = (x, t, cls, n, o = 1) => H.f(o, H.g(x, 64, 1, H.c(0, 0, 19, cls) + tinta(0, 6, t, 'b'), 0, n), `o${n}`);
      return H.noche(184) + H.r(8, 88, 324, 8, 'piedra2', 3) + lista(13, i => H.c(20 + i * 25, 92, 2, 'negro')) + fic(30, v.a, 'azul', 'entra') + caja(96, 62, v.ida, 'lima', 'maq1') + fic(164, v.x, 'papel', 'medio', cl(v.p)) + H.f(cl(v.p), caja(232, 62, c.t || '?', 'oro', 'maq2'), 'm2') + fic(304, c.s, c.s === +v.a ? 'azul' : 'rojo', `sale${c.s}`, cl(v.p - 1))
        + H.t(30, 34, 'entra', 's hm') + H.f(cl(v.p - 1), H.t(304, 34, 'sale', 's hm'), 'ts') + (v.lib > 0.5 ? H.l(70, 146, 270, 146, 'li') + MQ.map((q, i) => H.t(70 + i * 100, 180, q[0], i === N(v.m) ? 'b ho' : 'hm')).join('') : H.f(cl(v.p - 1), H.p('M304 108 Q304 146 170 146 Q36 146 30 112 M24 122 L30 110 L40 119', 'lio') + H.t(170, 134, 'el mismo de antes', 'b ho'), 'vuelve'));
    },
    lee: v => `$2^6 = 64 \\qquad ${MQ[N(v.m)][2]} = ${MQ[N(v.m)][1]}$`,
    dice: v => (N(v.m) === 2 ? 'Entró 6 y salió 6: la segunda deshizo a la primera.' : `Entró 6 y salió ${MQ[N(v.m)][1]}: esta máquina no lo devuelve.`),
  };
  // n doses repartidos en g filas.
  M['nr-lg-reparte'] = {
    alto: 180, v: { n: 8, g: 1 },
    mandos: { g: { et: 'Grupos', min: 1, max: 4, paso: 1, cara: 'v', en: v => [312, 28 + v.g * 32], de: (x, y) => (y - 28) / 32 } },
    calc(v) { const n = N(v.n), g = N(v.g); return { n, g, x: 2 ** n, igual: n % g === 0, q: n / g }; },
    dib(v, K, c) {
      const por = Math.ceil(c.n / c.g);
      return H.noche(180) + H.t(24, 28, c.g === 1 ? `${c.x}` : `${['', '', '√', '³√', '⁴√'][c.g]}${c.x}`, 'b', 'start') + H.l(312, 52, 312, 160, 'li') + lista(c.g, j => H.r(20, 46 + j * 32, 272, 29, 'gris2', 6))
        + lista(c.n, i => H.g(24 + (i % por) * 33, 48 + Math.floor(i / por) * 32, 1, H.r(0, 0, 31, 25, Math.floor(i / por) % 2 ? 'tela2' : 'azul', 5) + tinta(15.5, 18, '2', 'b'), 0, `d${i}`)) + (c.igual && c.g > 1 ? H.t(286, 28, `${c.q} en cada uno`, 'b ho', 'end') : '');
    },
    lee: (v, c) => (c.g === 1 ? `$\\log_2 ${c.x} = ${c.n}$` : c.igual ? `$\\log_2 ${raizT(c.g, c.x)} = ${c.n} \\div ${c.g} = ${c.q}$` : `$${c.n} \\div ${c.g}$`),
    dice: (v, c) => (c.g === 1 ? `Los ${c.n} doses están en un solo grupo.` : c.igual ? `${c.g} grupos iguales: ${c.q} doses en cada uno.` : `En ${c.g} grupos no quedan iguales.`),
  };
  // Qué se hace primero. La lente se pone sobre una operación. ps: renglones ya resueltos (en la explicación).
  const OX = [82, 146, 226];
  M['nr-lg-turno'] = {
    alto: 184, v: { t: '7,+,2,·,log₂ 32', r1: '7 + 2 · 5', r2: '7 + 10', r3: '17', o: 0, ps: 0, ex: 0 },
    mandos: { o: { et: 'Primera operación', min: 0, max: 2, paso: 1, cara: 'h', en: v => [OX[0] + (v.o < 1 ? v.o * 64 : 64 + (v.o - 1) * 80), 88], de: x => (x < 146 ? (x - 82) / 64 : 1 + (x - 146) / 80) } },
    calc: v => ({ ya: v.ex > 0.5 || N(v.o) === 2 }),
    dib(v, K, c) {
      const n = N(v.ex > 0.5 ? v.ps : 0), p = v.t.split(','), xs = [50, 82, 114, 146, 206], x = OX[0] + (v.o < 1 ? v.o * 64 : 64 + (v.o - 1) * 80), w = 15 + 34 * cl(v.o - 1), P = v.ex > 0.5 ? v.ps : c.ya ? 3 : 0;
      return H.noche(184) + H.r(20, 20, 300, 46, 'papel', 8) + H.g(x - 20 * cl(v.o - 1), 43, 1, H.r(-w, -18, 2 * w, 36, 'oro', 8), 0, 'lente') + p.map((s, i) => tinta(xs[i], 50, s, 'B')).join('')
        + (v.ex > 0.5 ? '' : H.l(82, 88, 226, 88, 'li')) + [v.r1, v.r2, v.r3].map((s, i) => H.f(cl(P - i), H.t(96, 120 + i * 24, '=', 'hm') + H.t(116, 120 + i * 24, s, i === 2 ? 'b ho' : 'b', 'start'), `r${i}`)).join('')
        + H.f(v.ex, H.t(320, 120, '1. raíz, potencia, log', n === 1 ? 's ho' : 's hm', 'end') + H.t(320, 144, '2. × y ÷', n === 2 ? 's ho' : 's hm', 'end') + H.t(320, 168, '3. + y −', n === 3 ? 's ho' : 's hm', 'end'), 'orden');
    },
    lee: (v, c) => (c.ya ? '$20 - 3 \\cdot 4 = 8$' : '$20 - 3 \\cdot \\log_2 16$'),
    dice: v => ['¿Restar ya? Falta saber cuánto es lo que se quita.', '¿Multiplicar ya? Aún no sabes por cuánto.', 'Primero el logaritmo; luego multiplicar; al final, restar.'][N(v.o)],
  };
  // Cajas una dentro de otra. k: cuántas ya se abrieron, desde adentro. et: rótulos de afuera hacia adentro; va: lo que va quedando.
  const BW = [150, 116, 82, 48], BH = [74, 56, 38, 20];
  M['nr-lg-cajas'] = {
    alto: 184, v: { et: 'log₂|+ 3|√', va: '9 + 16|25|5|8|3', k: 0 },
    mandos: { k: { et: 'Cajas abiertas', min: 0, max: 4, paso: 1, cara: 'h', en: v => [v.k > 3 ? 314 + (v.k - 3) * 12 : 236 + v.k * 26, 94], de: x => (x <= 314 ? (x - 236) / 26 : 3 + (x - 314) / 12) } },
    calc: v => ({ va: v.va.split('|'), k: N(v.k) }),
    dib(v, K, c) {
      const e = v.et.split('|');
      return H.noche(184) + [0, 1, 2].map(i => H.f(cl(4 - i - v.k), H.g(0, 0, 1, H.r(170 - BW[i], 94 - BH[i], 2 * BW[i], 2 * BH[i], ['azul', 'tela2', 'lima'][i], 12) + H.r(170 - BW[i], 94 + BH[i] - 7, 2 * BW[i], 7, 'velo', 5), 0, `caja${i}`) + tinta(170 - BW[i] + 8, 94 - BH[i] + 15, e[i], 'b', 'start'), `c${i}`)).join('')
        + H.g(170, 94, 1, H.r(-46, -20, 92, 40, 'papel', 8), 0, 'centro') + tinta(170, 101, c.va[c.k], 'B');
    },
    lee: (v, c) => ['$\\log_2(\\sqrt{50 - 1} + 1)$', '$\\log_2(\\sqrt{49} + 1)$', '$\\log_2(7 + 1)$', '$\\log_2 8$', '$3$'][c.k],
    dice: (v, c) => ['Lo más adentro es la resta, bajo la raíz.', 'Hecha la resta: 49. Sigue la raíz.', 'La raíz de 49 es 7. Sigue sumar 1.', 'Quedó 8. Solo falta el logaritmo.', 'Ya no quedan cajas: da 3.'][c.k],
  };
  // El número borrado. Explicación: la cadena de ida y vuelta. Ejercicio: un cuadrado cuya área es el número que falta.
  M['nr-lg-borrado'] = {
    ...quieta, alto: 172, v: { v2: 0, v1: 0, f: 0 },
    dib: v => H.noche(172) + [[46, '?', 'rojo'], [170, '?', 'papel'], [294, '27', 'azul']].map(([x, t, c], i) => H.g(x, 62, 1, H.r(-30, -23, 60, 46, c, 9) + H.r(-30, 15, 60, 8, 'velo', 4) + tinta(0, 8, i === 1 && v.v2 > 0.5 ? '25' : i === 0 && v.v1 > 0.5 ? '5' : t, 'B'), 0, `n${i}`)).join('')
      + H.l(80, 52, 134, 52, 'li') + H.p('M126 46 L136 52 L126 58', 'li') + H.l(204, 52, 258, 52, 'li') + H.p('M250 46 L260 52 L250 58', 'li') + H.t(108, 40, '( )²', 'b hm') + H.t(232, 40, '+ 2', 'b hm')
      + H.f(v.v2, H.p('M286 94 Q232 128 180 96 M188 106 L179 94 L193 95', 'lio') + H.t(232, 136, '− 2', 'b ho'), 'vuelta2') + H.f(v.v1, H.p('M160 94 Q108 128 56 96 M64 106 L55 94 L69 95', 'lio') + H.t(108, 136, '√', 'b ho'), 'vuelta1') + H.f(v.f, H.t(170, 162, '25 + 2 = 27', 'b hl'), 'prueba'),
  };
  M['nr-lg-lado'] = {
    alto: 186, v: { s: 2 },
    mandos: { s: { et: 'Lado', min: 1, max: 9, paso: 1, cara: 'xy', en: v => [24 + v.s * 16, 166 - v.s * 16], de: (x, y) => ((x - 24) + (166 - y)) / 32 } },
    calc: v => ({ a: N(v.s) ** 2, r: N(v.s) + 3 }),
    dib(v, K, c) {
      const w = v.s * 16;
      return H.noche(186) + H.g(0, 0, 1, H.r(24, 166 - w, w, w, 'azul', 2), 0, 'cuadro') + lista(N(v.s) - 1, i => H.l(24 + (i + 1) * 16, 166 - w, 24 + (i + 1) * 16, 166, 'lin') + H.l(24, 166 - (i + 1) * 16, 24 + w, 166 - (i + 1) * 16, 'lin'))
        + H.r(196, 22, 130, 40, 'papel', 8) + tinta(261, 48, `√${c.a} + 3`, 'B') + H.t(261, 96, `= ${c.r}`, `B ${c.r === 9 ? 'hl' : 'hr'}`) + H.t(261, 124, 'debe dar 9', 'hm') + H.t(261, 160, `lado ${N(v.s)}, área ${c.a}`, 's ha');
    },
    lee: (v, c) => `$\\sqrt{${c.a}} + \\log_2 8 = ${N(v.s)} + 3 = ${c.r}$`,
    dice: (v, c) => (c.r === 9 ? 'Cumple: el número borrado es el área del cuadrado.' : c.r < 9 ? 'Se queda corto: el cuadrado tiene que crecer.' : 'Se pasó: el cuadrado es muy grande.'),
  };
  // 4 fichas sueltas y bolsas de log 100 = 2 fichas.
  M['nr-lg-bolsas'] = {
    alto: 178, v: { b: 0 },
    mandos: { b: { et: 'Bolsas', min: 0, max: 4, paso: 1, cara: 'h', en: v => [110 + v.b * 50, 150], de: x => (x - 110) / 50 } },
    calc: v => ({ t: 4 + 2 * N(v.b) }),
    dib: (v, K, c) => H.noche(178) + lista(4, i => H.c(38 + (i % 2) * 26, 66 + Math.floor(i / 2) * 26, 10, 'oro')) + H.t(51, 122, '4', 'b ho') + H.t(92, 86, '+', 'B')
      + lista(4, i => H.f(cl(v.b - i), H.g(136 + i * 50, 80, 1, H.p('M-13 -20 Q-24 2 -20 18 Q0 28 20 18 Q24 2 13 -20 Z', 'tela2') + H.p('M-12 -26 L-8 -19 H8 L12 -26 Z', 'tela3') + H.l(-13, -19, 13, -19, 'lio fino') + H.c(-8, 6, 7.5, 'oro') + H.c(9, 6, 7.5, 'oro'), 0, `bolsa${i}`), `b${i}`))
      + H.t(24, 30, 'cada bolsa: log 100 = 2', 's hm', 'start') + H.t(318, 32, `${c.t} fichas`, 'b hl', 'end') + H.l(110, 150, 310, 150, 'li'),
    lee: (v, c) => `$4 + ${N(v.b)} \\cdot 2 = ${c.t}$`, dice: (v, c) => `4 sueltas y ${N(v.b)} ${N(v.b) === 1 ? 'bolsa' : 'bolsas'} de 2: hay ${c.t} fichas.`,
  };
  M['nr-lg-v3'] = hisVueltas([
    () => H.g(0, 0, 1, H.r(8, 62, 324, 56, 'barro2', 4) + lista(13, i => H.l(22 + 300 * 2 * (1 - 2 ** (-i / 12)), 62, 22 + 300 * 2 * (1 - 2 ** (-i / 12)), 118, i === 12 ? 'lio' : 'lib fino')) + lista(4, i => H.l(8, 70 + i * 13, 332, 70 + i * 13, 'li')), 0, 'mastil') + H.t(170, 40, '12 trastes: el doble', 'b ho') + H.t(170, 150, 'cada uno multiplica por la raíz 12 de 2', 's hm'),
    () => H.g(84, 98, 1, H.e(0, 40, 52, 8, 'gris2') + H.p('M-36 -28 H36 L28 34 Q0 44 -28 34 Z', 'papel') + H.p('M34 -18 Q58 -14 52 6 Q46 20 30 20', 'lib grueso') + H.e(0, -28, 36, 8, 'gris') + H.e(0, -27, 31, 6, 'barro2'), 0, 'taza') + H.p('M72 54 Q64 42 74 32 M92 54 Q84 42 94 32', 'lib fino') + [100, 50, 25, 13].map((h, i) => H.r(170 + i * 38, 140 - h, 28, h, 'oro', 3) + H.t(184 + i * 38, 160, `${i * 5} h`, 's hm')).join(''),
    () => [[1, 40], [2, 118], [4, 202], [8, 292]].map(([n, x], j) => H.c(x, 88, 22 + j * 5, 'gris2') + lista(n, i => H.g(x + (n > 1 ? ((i % 2) - 0.5) * (n > 4 ? 26 : 22) : 0), 88 + (n > 2 ? (Math.floor(i / 2) - (n / 2 - 1) / 2) * 14 : 0), 1, H.r(-9, -4.5, 18, 9, 'verde', 4.5) + H.r(-6, -3, 9, 2.4, 'brillo', 1), -14, `bac${j}${i}`)) + H.t(x, 146, n, 'b ho')).join('') + H.t(170, 30, '× 2, × 2, × 2…', 'hm'),
    () => H.g(0, 0, 1, H.r(40, 24, 99, 140, 'papel', 2) + H.r(170, 59, 99, 70, 'azul', 2) + H.r(282, 59, 49.5, 70, 'lima', 1), 0, 'hojas') + tinta(89, 100, 'A4', 'B') + tinta(219, 100, 'A5', 'b') + tinta(307, 100, 'A6', '') + H.p('M144 94 H164 M157 88 L165 94 L157 100', 'lio'),
  ]);

  xpNarra('ari-logaritmos-3', {
    historia: simMira('nr-lg-hielo', 'Una historia con **hielo**, un hacha y un reloj escondido.', {}, [
      ['19 de septiembre de 1991, en los Alpes. Erika y Helmut Simon encuentran un cuerpo en el hielo.', {}],
      ['Todos piensan en un montañista perdido hace poco.', { hoy: 1 }],
      ['Pero junto a él hay un hacha de cobre. Nadie usa algo así desde hace miles de años.', { hoy: 0, hacha: 1 }],
      ['Lo llamaron Ötzi. No traía fecha ni documentos. ¿Cómo saber cuándo vivió?', { q: 1 }],
      ['La respuesta estaba en su propio cuerpo, en unos átomos que se van acabando: los de carbono 14.', {}],
    ], 'Hacía falta leer un **reloj** hecho de átomos.'),
    recuerda: xpLazo('ari-fracciones-4', simHaz('nr-lg-carbono', 'Al morir, el carbono 14 se acaba: cada 5 730 años queda **la mitad** de lo que había. Avanza hasta que quede **1/8**.',
      { hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: '¿Cuántas veces a la mitad?', ops: ['8', '4', '3'], bien: 2, porque: 'La mitad, de la mitad, de la mitad: 1/2 · 1/2 · 1/2 = 1/8.' } }, 'Para saber la edad hay que contar **mitades**: es un logaritmo.')),
    ideas: [
      ['Una familia de tres', ['lg-tres-preguntas'],
        simMira('nr-lg-familia', 'Seis mitades dejan 1 átomo de cada **64**, porque 2⁶ = 64. Con esos tres números hay tres preguntas.', { ab: 0 }, [
          ['Si falta el número al que se llega, es una potencia.', { t: 2 }, '$2^6 = {?}$'],
          ['Si falta el que se multiplica, la base, es una raíz.', { t: 0 }, '$\\sqrt[6]{64} = {?}$'],
          ['Si falta cuántas veces, el exponente, es un logaritmo.', { t: 1 }, '$\\log_2 64 = {?}$'],
          ['Los tres números no cambian. Cambia cuál está tapado.', { ab: 1 }, '$2^6 = 64$'],
        ], '**Potencia, raíz y logaritmo**: los mismos tres números.'),
        simHaz('nr-lg-familia', '«¿Qué número, multiplicado **5 veces**, da **243**?» Lleva el marco a la pieza que falta.',
          { v: { b: 3, e: 5, t: 2 }, hasta: (c, v) => v.t === 0, sol: { t: 0 }, predice: { q: '¿Con qué se responde?', ops: ['Potencia', 'Raíz', 'Logaritmo'], bien: 1, porque: 'Ya sabes cuántas veces y a dónde se llega. Falta la base: una raíz.' } }, '$\\sqrt[5]{243} = 3$, porque $3^5 = 243$.')],
      ['Se deshacen', ['lg-camino-vuelta'],
        simMira('nr-lg-ida', 'Estas operaciones van y vuelven, como abrir y **cerrar** una puerta.', { lib: 0, ida: '2ⁿ', a: '7', x: '128', p: 0, vu: 'log₂', r: '7' }, [
          ['Entra 7 en «2 elevado a». Sale 128.', { p: 1 }, '$2^7 = 128$'],
          ['El logaritmo en base 2 pregunta por ese exponente. Devuelve el 7.', { p: 2 }, '$\\log_2 128 = 7$'],
          ['Al revés también: log 100 da 2, y «10 elevado a» devuelve el 100.', { a: '100', x: '2', ida: 'log', vu: '10ⁿ', r: '100' }, '$\\log 100 = 2 \\qquad 10^2 = 100$'],
          ['Ahora entra 9 en «al cuadrado». Sale 81.', { p: 1, a: '9', x: '81', ida: 'n²', vu: '√', r: '9' }, '$9^2 = 81$'],
          ['Aquí se conoce el exponente y falta la base. La deshace la raíz.', { p: 2 }, '$\\sqrt{81} = 9$'],
        ], 'El **logaritmo** en base 2 deshace 2ⁿ. La **raíz** cuadrada, n²; la cúbica, n³.'),
        simHaz('nr-lg-ida', 'El 6 pasó por **2ⁿ** y salió 64. Escoge la máquina que lo devuelve.',
          { hasta: (c, v) => v.m === 2, sol: { m: 2 }, predice: { q: '¿Cuál devuelve el 6?', ops: ['√', '÷ 2', 'log₂'], bien: 2, porque: 'El 6 era el exponente. Quien pregunta por el exponente es el logaritmo.' } }, 'Si el número estaba en el **exponente**, vuelve con un logaritmo.')],
      ['La raíz reparte', ['lg-parte-raiz'],
        simMira('nr-lg-reparte', '¿Cuánto vale el logaritmo de una **raíz**? Mira los doses del 64.', { n: 6 }, [
          ['Sesenta y cuatro tiene seis doses.', {}, '$\\log_2 64 = 6$'],
          ['La raíz cuadrada busca dos partes iguales que multiplicadas den 64.', { g: 2 }, '$8 \\cdot 8 = 64$'],
          ['A cada parte le tocan tres doses.', {}, '$\\log_2 \\sqrt{64} = 6 \\div 2 = 3$'],
          ['La raíz cúbica reparte entre tres: dos doses a cada una.', { g: 3 }, '$\\log_2 \\sqrt[3]{64} = 6 \\div 3 = 2$'],
        ], 'El índice de la raíz **divide** al logaritmo.'),
        xpLazo('alg-22a', simHaz('nr-lg-reparte', 'La raíz **cuarta** busca cuatro partes iguales. Reparte los ocho doses del 256.',
          { hasta: (c, v) => v.g === 4, sol: { g: 4 }, predice: { q: '¿Cuánto vale log₂ de la raíz cuarta de 256?', ops: ['8 − 4', '8 ÷ 4', '256 ÷ 4'], bien: 1, porque: 'Se reparten los ocho doses en cuatro grupos iguales: 2 en cada uno.' } }, '$\\log_2 \\sqrt[4]{256} = 8 \\div 4 = 2$.'))],
      ['Qué va primero', ['lg-capas'],
        simMira('nr-lg-turno', '¿Y si hay de todo en una cuenta? El logaritmo entra en el **orden** que ya conoces.', { ex: 1, o: 2 }, [
          ['Primero, potencias, raíces y logaritmos. Aquí, log₂ 32: vale 5.', { ps: 1 }, '$7 + 2 \\cdot 5$'],
          ['Después, multiplicar y dividir: 2 por 5.', { ps: 2, o: 1 }, '$7 + 10$'],
          ['Al final, sumar y restar.', { ps: 3, o: 0 }, '$17$'],
          ['Un logaritmo es un número escondido. Hay que destaparlo antes de usarlo.', {}],
        ], 'Primero **raíces, potencias y logaritmos**; luego × y ÷; al final + y −.'),
        xpLazo('ari-operar-5', simHaz('nr-lg-turno', 'Pon la marca sobre la operación que se hace **primero**.',
          { v: { t: '20,−,3,·,log₂ 16', r1: '20 − 3 · 4', r2: '20 − 12', r3: '8' }, hasta: (c, v) => v.o === 2, sol: { o: 2 }, predice: { q: '¿Qué va primero?', ops: ['Restar', 'Multiplicar', 'Logaritmo'], bien: 2, porque: 'Sin saber cuánto vale el logaritmo no se puede multiplicar por él.' } }, '$20 - 3 \\cdot \\log_2 16 = 20 - 12 = 8$.'))],
      ['De adentro hacia afuera', ['lg-dentro-primero'],
        simMira('nr-lg-cajas', 'Un paréntesis o el techo de una raíz son **cajas**: hay que resolver la de más adentro.', {}, [
          ['Mira: la suma 9 + 16 está bajo la raíz. Es la caja de adentro.', {}, '$\\log_2(\\sqrt{9 + 16} + 3)$'],
          ['Da 25. No se saca raíz de 9 y de 16 por separado.', { k: 1 }, '$\\log_2(\\sqrt{25} + 3)$'],
          ['La raíz de 25 es 5.', { k: 2 }, '$\\log_2(5 + 3)$'],
          ['Se suma 3: queda 8.', { k: 3 }, '$\\log_2 8$'],
          ['Y al final, el logaritmo de afuera.', { k: 4 }, '$\\log_2 8 = 3$'],
        ], 'Lo de **adentro** se resuelve primero.'),
        simHaz('nr-lg-cajas', 'Jala hacia afuera para abrir las cajas, **una por una**, hasta que quede un solo número.',
          { v: { et: 'log₂|+ 1|√', va: '50 − 1|49|7|8|3' }, hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Qué se hace primero?', ops: ['50 − 1', '1 + 1', 'La raíz de 50'], bien: 0, porque: 'La resta está bajo el techo de la raíz: es la caja de más adentro.' } }, '$\\log_2(\\sqrt{50 - 1} + 1) = \\log_2 8 = 3$.')],
      ['Buscar lo que falta', ['lg-hueco-justo'],
        simMira('nr-lg-borrado', 'En una libreta se **borró** un número positivo. Lo elevaron al cuadrado, sumaron log 100 y dio 27.', {}, [
          ['El logaritmo de 100 es 2. Lo último que hicieron fue sumar ese 2.', {}, '$?^2 + 2 = 27$'],
          ['Empieza deshaciendo lo último: quita 2. Había 25.', { v2: 1 }, '$27 - 2 = 25$'],
          ['Antes elevaron al cuadrado. Lo deshace la raíz: 5.', { v1: 1 }, '$\\sqrt{25} = 5$'],
          ['Prueba siempre tu respuesta: 5 por 5 más 2 es 27.', { f: 1 }, '$5^2 + 2 = 27$'],
        ], 'Deshaz primero lo **último** que se hizo.'),
        simHaz('nr-lg-lado', 'Otra mancha: la raíz de un número, más $\\log_2 8$, da **9**. Estira el cuadrado hasta que se cumpla.',
          { hasta: (c, v) => v.s === 6, sol: { s: 6 }, predice: { q: '¿Qué número está borrado?', ops: ['6', '36', '81'], bien: 1, porque: 'Log₂ 8 es 3 y 9 − 3 = 6. Eso da la raíz, así que el número es 6² = 36.' } }, '$\\sqrt{36} + \\log_2 8 = 6 + 3 = 9$.')],
    ],
    aparece: simMira('nr-lg-v3', 'Potencias, raíces y logaritmos trabajan **juntos** en muchas partes.', {}, [
      ['Cada traste de la guitarra multiplica la nota por la raíz 12 de 2. Doce trastes la duplican.', {}, '$(\\sqrt[12]{2})^{12} = 2$'],
      ['El cuerpo elimina la mitad de la cafeína en unas cinco horas. En otras cinco, la mitad del resto.', { s: 1 }],
      ['Una bacteria se duplica muchas veces. Si ya hay 1 024, el logaritmo dice cuántas.', { s: 2 }, '$\\log_2 1\\,024 = 10$'],
      ['Los lados de una hoja A4 están en razón raíz de 2. Por eso su mitad tiene la misma forma.', { s: 3 }],
    ], 'La misma familia de tres números explica **música**, café, bacterias y papel.'),
    error: simHaz('nr-lg-bolsas', 'Error común: en 4 + 3 · log 100, sumar 4 + 3 antes de multiplicar. Pon las **3 bolsas** y cuenta.',
      { hasta: (c, v) => v.b === 3, sol: { b: 3 }, predice: { q: '¿Cuánto da 4 + 3 · log 100?', ops: ['14', '10', '304'], bien: 1, porque: 'Tres bolsas de 2 son 6, y 4 sueltas: 10. El 14 mete las sueltas en bolsas.' } }, 'El 3 solo cuenta bolsas. Las 4 sueltas se suman **al final**.'),
    errorJuegos: ['lg-linea-mala'],
    problema: simHaz('nr-lg-carbono', 'En El Abra, cerca de Bogotá, hay carbón de fogatas de hace unos **12 400** años. ¿Cuántas mitades **completas** han pasado? Lleva la marca ahí.',
      { v: { ed: 12400 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuánto carbono 14 le queda al carbón?', ops: ['Casi la mitad', 'Casi 1/4', 'Nada'], bien: 1, porque: 'Dos mitades son 11 460 años y dejan 1/4. Pasó un poco más: queda algo menos.' } }, 'Pasaron algo más de **dos** mitades: queda un poco menos de 1/4.'),
    final: simMira('nr-lg-hielo', 'Volvamos a **Ötzi**. Varios laboratorios midieron una pizca de su cuerpo.', { gente: 0 }, [
      ['Contaron su carbono 14: quedaba un poco más de la mitad.', { lab: 1, mitad: 1 }],
      ['Entonces no pasó ni una mitad completa: menos de 5 730 años.', {}, '$\\tfrac12 \\to 5\\,730 \\text{ años}$'],
      ['El logaritmo, y una corrección con anillos de árboles, hicieron el resto: unos 5 300 años.', { edad: 1 }],
      ['Cuando se levantaron las grandes pirámides de Egipto, Ötzi ya llevaba siglos bajo el hielo.', { lab: 0, edad: 0, mitad: 0, pir: 1 }],
      ['Hoy se sabe que murió a los 45 años, más o menos, y que tenía 61 tatuajes.', { pir: 0, tat: 1 }],
    ], 'Un **logaritmo** le puso fecha a alguien que no traía ninguna.'),
    cierre: 'Tres preguntas distintas sobre los mismos tres números.',
  });
}
