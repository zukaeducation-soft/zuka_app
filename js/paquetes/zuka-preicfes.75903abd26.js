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
//#archivo js/games/lab-doble.js
// Laboratorio «Doble recta numérica» (spec 2026-11-30-laboratorios-virtuales-design): dos rectas alineadas, arriba la
// cantidad y abajo lo que le corresponde. Abajo solo está escrito el dato que se conoce; se arrastra el marcador de arriba
// y al tocar «Medir» sale lo de abajo y se anota. En las misiones de armar el botón dice «Marcar» y el valor sale al
// comprobar: si saliera antes, bastaría con probar posiciones. Las misiones piden concluir sobre el doble y sobre cuál tienda vende más
// barato cada kilo, o dejar el marcador en una cantidad que se pide.
// Estado: { ensayos: [{ t: 'A' | 'B' | 'bus', q }], concluye }. params: { meta: 'doble' | 'tiendas' | 'compra' | 'bus',
// usa: ['q', 't'], ini, frase, ops, va }, en las de armar { pide }. Va después de lab-kit.js.
const DOBLE = (() => {
  // par: el dato conocido [arriba, abajo]; de arriba van de 0 a max, de paso en paso.
  const COSAS = {
    A: { nombre: 'Tienda A', par: [4, 14], paso: 1, max: 12, uq: 'kg', uv: 'mil', titulo: 'Tienda A: 4 kg por 14 mil' },
    B: { nombre: 'Tienda B', par: [5, 16], paso: 1, max: 12, uq: 'kg', uv: 'mil', titulo: 'Tienda B: 5 kg por 16 mil' },
    bus: { nombre: 'Bus', par: [2.5, 120], paso: 0.5, max: 6, uq: 'h', uv: 'km', titulo: 'Bus: 120 km en 2.5 horas' },
  };
  const r2 = v => Math.round(v * 100) / 100;
  const valor = (t, q) => r2(COSAS[t].par[1] * q / COSAS[t].par[0]);
  const pasos = t => Array.from({ length: Math.round(COSAS[t].max / COSAS[t].paso) + 1 }, (_, i) => i * COSAS[t].paso);

  // 'doble': tres cantidades de una misma tienda, una el doble de otra. 'tiendas': dos cantidades medidas en las dos.
  function grupo(ensayos, p) {
    if (p.meta === 'tiendas') {
      const por = new Map();   // cantidad → { A: puesto, B: puesto }
      ensayos.forEach((e, i) => { if (e.q > 0) por.set(e.q, { ...por.get(e.q), [e.t]: i }); });
      const dos = [...por.values()].filter(v => v.A != null && v.B != null);
      return dos.length >= 2 ? dos.flatMap(v => [v.A, v.B]).sort((a, b) => a - b) : null;
    }
    const datos = ensayos.map((e, i) => ({ q: e.q, t: e.q > 0 ? e.t : `x${i}` }));   // el cero no cuenta
    return LAB.justa(datos, 'q', ['q', 't'], vals => vals.some(v => vals.includes(2 * v)));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.t === p.ini.t && valor(e.t, e.q) === p.pide;
  function solucion(p) {
    const { t } = p.ini, m = (q, cual = t) => ({ t: cual, q });
    if (p.meta === 'doble') return { ensayos: [m(2), m(4), m(8)], concluye: p.va };
    if (p.meta === 'tiendas') return { ensayos: [m(6, 'A'), m(6, 'B'), m(12, 'A'), m(12, 'B')], concluye: p.va };
    return { ensayos: [m(pasos(t).find(q => valor(t, q) === p.pide))], concluye: null };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const { t, q } = solucion(p).ensayos[0];
    return t === 'bus' ? `El bus recorre ${p.pide} km en ${q} horas: va a ${valor(t, 1)} km por hora.`
      : `Con ${p.pide} mil se compran ${q} kg en la tienda ${t}: cada kilo vale ${valor(t, 1)} mil.`;
  };
  // Qué le faltó al último ensayo de una misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.t === 'bus' ? `En ${e.q} ${e.q === 1 ? 'hora' : 'horas'} el bus recorre ${valor(e.t, e.q)} km y se pedían ${p.pide} km.`
      : `Con ${e.q} kg se pagan ${valor(e.t, e.q)} mil y se pedían ${p.pide} mil.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => (p.meta === 'tiendas' ? ['tienda', 'kilos', 'total'] : p.meta === 'bus' ? ['horas', 'distancia'] : ['kilos', 'total']);
  // En las misiones de armar el valor se guarda hasta que se comprueba.
  const celdas = (ensayos, i, p, fin) => {
    const { t, q } = ensayos[i], c = COSAS[t];
    return [...(p.meta === 'tiendas' ? [t] : []), `${q} ${c.uq}`, !p.ops && !fin ? '<b>¿?</b>' : `<b>${valor(t, q)} ${c.uv}</b>`];
  };
  const grafica = () => null;   // las dos rectas ya son la gráfica

  // El dibujo (ancho 340).
  const W = 340, H = 214, Y1 = 62, Y2 = 126, X0 = 24, LARGO = 292;
  const X = (t, q) => X0 + q / COSAS[t].max * LARGO;
  const dentro = x => Math.max(30, Math.min(W - 30, x));

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k), arma = !p.ops, boton = arma ? 'Marcar' : 'Medir';
    let act = { ...p.ini }, medido = false, hechos = [];
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Dos rectas numéricas alineadas"></svg>
      ${usa('t') ? `<div class="lab-lugares lab-tiendas">${['A', 'B'].map(t => `<button type="button" class="xp-chip" data-t="${t}" aria-pressed="false"><b>${COSAS[t].nombre}</b><small>${COSAS[t].titulo.split(': ')[1]}</small></button>`).join('')}</div>` : ''}`;
    const svg = mesa.querySelector('.lab-svg'), fichas = mesa.querySelector('.lab-tiendas');
    svg.innerHTML = `<text class="lab-dtitulo" x="170" y="16"></text>
      <line class="lab-eje-l" x1="${X0 - 10}" y1="${Y1}" x2="${X0 + LARGO + 10}" y2="${Y1}"/><line class="lab-eje-l" x1="${X0 - 10}" y1="${Y2}" x2="${X0 + LARGO + 10}" y2="${Y2}"/>
      <line class="lab-dconocido" y1="${Y1}" y2="${Y2}"/><line class="lab-dhilo" y1="${Y1}" y2="${Y2}"/><g class="lab-dmarcas"></g><circle class="lab-dpunto-c" r="4" cy="${Y2}"/>
      <text class="lab-dconocido-v" y="${Y2 + 22}"></text>
      <g class="lab-dantes"></g><circle class="lab-dpunto" r="6" cy="${Y2}"/><text class="lab-dv" y="${Y2 + 42}"></text>
      <g class="lab-dq lab-asa" role="slider" tabindex="0" aria-label="Cantidad en la recta de arriba" aria-valuemin="0"><rect class="lab-toque" x="-22" y="-24" width="44" height="46"/><circle class="lab-nudo lab-nudo-a" r="11"/></g>
      <text class="lab-dq-t" y="${Y1 - 20}"></text>
      <g class="lab-medir" role="button" tabindex="0" aria-label="${arma ? 'Marcar esa cantidad como respuesta' : 'Medir lo que corresponde a esa cantidad'}"><rect class="lab-toque" x="96" y="170" width="148" height="44"/>
        <rect class="lab-boton" x="114" y="176" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="198">${boton}</text></g>`;
    const q = s => svg.querySelector(s);
    const asa = q('.lab-dq');
    const pone = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };

    function dibuja() {
      const c = COSAS[act.t], xc = X(act.t, c.par[0]), x = X(act.t, act.q), v = valor(act.t, act.q);
      q('.lab-dtitulo').textContent = c.titulo;
      // Arriba, todos los números (de media en media solo se escriben los enteros); abajo, solo el cero y el dato conocido.
      q('.lab-dmarcas').innerHTML = pasos(act.t).map(n => `<line class="lab-regla" x1="${X(act.t, n)}" y1="${Y1 - 4}" x2="${X(act.t, n)}" y2="${Y1 + 4}"/>${Number.isInteger(n) ? `<text class="lab-lb" x="${X(act.t, n)}" y="${Y1 + 28}">${n}</text>` : ''}`).join('')
        + `<line class="lab-regla" x1="${X0}" y1="${Y2 - 4}" x2="${X0}" y2="${Y2 + 4}"/><text class="lab-lb" x="${X0}" y="${Y2 + 22}">0</text>`;
      pone(q('.lab-dconocido'), { x1: xc, x2: xc }); pone(q('.lab-dpunto-c'), { cx: xc });
      const conocido = q('.lab-dconocido-v'); pone(conocido, { x: dentro(xc), y: Y2 + 22 }); conocido.textContent = `${c.par[1]} ${c.uv}`;
      pone(asa, { transform: `translate(${x} ${Y1})`, 'aria-valuenow': act.q, 'aria-valuemax': c.max, 'aria-valuetext': `${act.q} ${c.uq}` });
      const arriba = q('.lab-dq-t'); pone(arriba, { x: dentro(x), y: Y1 - 20 }); arriba.textContent = `${act.q} ${c.uq}`;
      pone(q('.lab-dhilo'), { x1: x, x2: x, opacity: medido ? 1 : 0 }); pone(q('.lab-dpunto'), { cx: x, opacity: medido ? 1 : 0 });
      const abajo = q('.lab-dv'); pone(abajo, { x: dentro(x), y: Y2 + 42 }); abajo.textContent = !medido ? '' : arma && !ui.locked ? '¿?' : `${v} ${c.uv}`;
      // Lo medido antes en esta misma recta queda marcado arriba y abajo: así se ve cómo crecen juntas.
      const antes = [...new Set(hechos.filter(e => e.t === act.t && !(medido && e.q === act.q)).map(e => e.q))];
      q('.lab-dantes').innerHTML = antes.map(n => `<circle class="lab-dantes-p" cx="${X(act.t, n)}" cy="${Y1}" r="4"/><circle class="lab-dantes-p" cx="${X(act.t, n)}" cy="${Y2}" r="4"/>`).join('');
      fichas?.querySelectorAll('button').forEach(b => { const on = b.dataset.t === act.t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked; });
    }
    // Todo cambio hace un ensayo nuevo (lo anotado no se toca) y esconde lo de abajo.
    function pon(cambio) {
      if (ui.locked || Object.entries(cambio).every(([k, v]) => act[k] === v)) return;
      act = { ...act, ...cambio }; medido = false; dibuja(); XS.tick(2);
    }
    function mide() {
      if (ui.locked) return;
      const c = COSAS[act.t];
      medido = true;
      hechos = anota({ ...act });
      dibuja(); XS.tick(hechos.length);
      nota(arma ? `Marcado: ${act.q} ${c.uq}. Cuando estés seguro, toca «Comprobar».` : `Anotado: ${act.q} ${c.uq} y ${valor(act.t, act.q)} ${c.uv}.`);
    }
    const cerca = v => pasos(act.t).reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-dq.lab-asa', arrastra: true,
        mueve: ([x]) => pon({ q: cerca((x - X0) / LARGO * COSAS[act.t].max) }),
        tecla: k => {
          const l = pasos(act.t), i = l.indexOf(act.q), j = { ArrowUp: i + 1, ArrowRight: i + 1, ArrowDown: i - 1, ArrowLeft: i - 1, Home: 0, End: l.length - 1 }[k];
          if (j != null) pon({ q: l[Math.max(0, Math.min(l.length - 1, j))] });
          return j != null;
        } },
      // Mide al soltar un toque quieto: apoyar el dedo para desplazar la página no mide.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) mide(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; mide(); return true; } },
    ]);
    if (fichas) fichas.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked) pon({ t: b.dataset.t }); };
    dibuja();

    return {
      pon(ensayos, i) { hechos = ensayos; act = { ...ensayos[i] }; medido = true; dibuja(); },
      limpia() { hechos = []; medido = false; dibuja(); },
      cierra() {
        dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        fichas?.querySelectorAll('button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { COSAS, valor, pasos, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-doble', {
  justa: DOBLE.grupo,
  cumple: DOBLE.cumple,
  solucion: DOBLE.solucion,
  texto: DOBLE.texto,
  columnas: DOBLE.columnas,
  celdas: DOBLE.celdas,
  grafica: DOBLE.grafica,
  injusta: p => ({
    doble: 'En tu cuaderno no hay tres cantidades distintas, mayores que cero, con una el doble de otra. Mira unas que sirven.',
    tiendas: 'En tu cuaderno no hay dos cantidades medidas en las dos tiendas (mayores que cero). Mira unas que sí comparan.',
  }[p.meta]),
  acierto: p => (p.meta === 'tiendas' ? 'Con los mismos kilos, tus ensayos comparan las dos tiendas y sostienen la conclusión.' : null),
  bien: p => (p.meta === 'bus' ? 'Justo ahí quedan alineadas esa distancia y esas horas.' : 'Justo ahí quedan alineados esos kilos y ese precio.'),
  fallo: DOBLE.fallo,
  aparato: DOBLE.aparato,
});
;
//#archivo js/games/lab-muestras.js
// Laboratorio «Muestras» (spec 2026-11-30-laboratorios-virtuales-design): ¿quiénes quieren un huerto en el colegio? Se
// escoge dónde preguntar y a cuántas personas y se toca «Encuestar»: se encienden las personas preguntadas y se anota el
// porcentaje que dice que sí. Las misiones piden concluir sobre el tamaño de la muestra y sobre el sesgo, o hacer la
// encuesta más confiable. Los resultados salen de listas fijas, para que lo calificado no dependa de la suerte.
// Estado: { ensayos: [{ m: 'todos' | 'club' | 'canchas', n, k }], concluye }. params: { meta: 'tamano' | 'sesgo' | 'grande'
// | 'mejor', usa: ['m', 'n'], ini: { m, n }, frase, ops, va }. Va después de lab-kit.js.
const ENCUESTA = (() => {
  const TAMANOS = [10, 25, 50];
  // zona: las personas (0 a 99) entre las que se pregunta. Arriba está el club de ciencias; abajo, las canchas.
  const SITIOS = {
    todos: { nombre: 'en todo el colegio', corto: 'sorteo', zona: [0, 100] },
    club: { nombre: 'en el club de ciencias', corto: 'club', zona: [0, 50] },
    canchas: { nombre: 'en las canchas', corto: 'canchas', zona: [50, 100] },
  };
  // Porcentaje que dice «sí» en la encuesta número k de cada tipo. En todo el colegio dice «sí» el 40 %. Toda encuesta del
  // club queda por encima de toda encuesta por sorteo: así ningún cuaderno contradice la conclusión.
  const LISTAS = {
    todos: { 10: [20, 50, 30, 50, 20, 40, 30, 50], 25: [32, 48, 40, 52, 36, 28, 44, 40], 50: [38, 42, 40, 44, 36, 40, 42, 38] },
    club: { 10: [70, 90, 60, 80, 70, 60, 80, 90], 25: [68, 76, 72, 80, 64, 72], 50: [72] },
    canchas: { 10: [10, 0, 20, 0, 10, 20], 25: [8, 4, 12, 8], 50: [8] },
  };
  const azar = (i, s) => { const x = Math.sin((i + 1) * 12.9898 + (s + 1) * 78.233) * 43758.5453; return x - Math.floor(x); };
  const barajados = (lista, s) => [...lista].sort((a, b) => azar(a, s) - azar(b, s));
  const rango = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  // 36 de los 50 de arriba dicen «sí» y 4 de los 50 de abajo.
  const quieren = new Set([...barajados(rango(0, 50), 1).slice(0, 36), ...barajados(rango(50, 100), 2).slice(0, 4)]);
  const gente = rango(0, 100).map(i => quieren.has(i));

  const pct = e => { const l = LISTAS[e.m][e.n]; return l[e.k % l.length]; };
  // Las personas preguntadas: de su zona, y con tantos «sí» como dice el resultado.
  function personas(e) {
    const zona = rango(...SITIOS[e.m].zona), si = Math.round(pct(e) * e.n / 100), semilla = 10 + e.k + e.n;
    return [...barajados(zona.filter(i => gente[i]), semilla).slice(0, si), ...barajados(zona.filter(i => !gente[i]), semilla).slice(0, e.n - si)].sort((a, b) => a - b);
  }

  // Los últimos `cuantos` puestos de un tipo de encuesta, o null si no hay tantos.
  const ultimas = (ensayos, m, n, cuantos) => {
    const pos = ensayos.flatMap((e, i) => (e.m === m && e.n === n ? [i] : []));
    return pos.length >= cuantos ? pos.slice(-cuantos) : null;
  };
  const juntas = (...partes) => (partes.every(Boolean) ? partes.flat().sort((a, b) => a - b) : null);
  function grupo(ensayos, p) {
    if (p.meta === 'tamano') return juntas(ultimas(ensayos, 'todos', 10, 3), ultimas(ensayos, 'todos', 50, 3));
    if (p.meta === 'grande') return juntas(ultimas(ensayos, 'club', 10, 1), ultimas(ensayos, 'club', 50, 1), ultimas(ensayos, 'todos', 50, 1));
    for (const n of TAMANOS) {
      const g = juntas(ultimas(ensayos, 'todos', n, 2), ultimas(ensayos, 'club', n, 2));
      if (g) return g;
    }
    return null;
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = e => e.m === 'todos' && e.n === 50;
  function solucion(p) {
    const s = (m, n, k = 0) => ({ m, n, k });
    const ensayos = {
      tamano: [s('todos', 10, 0), s('todos', 10, 1), s('todos', 10, 2), s('todos', 50, 0), s('todos', 50, 1), s('todos', 50, 2)],
      sesgo: [s('todos', 25, 0), s('todos', 25, 1), s('club', 25, 0), s('club', 25, 1)],
      grande: [s('club', 10), s('club', 50), s('todos', 50)],
      mejor: [s('todos', 50)],
    }[p.meta];
    return { ensayos, concluye: p.ops ? p.va : null };
  }
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.` : 'La encuesta más confiable es un sorteo en todo el colegio con 50 personas.');
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos) {
    const e = ensayos[ensayos.length - 1];
    const que = e.m !== 'todos' ? `Tu último ensayo preguntó solo ${SITIOS[e.m].nombre}: esa muestra no se parece a todo el colegio.`
      : `Tu último ensayo sorteó ${e.n} personas: sirve, pero con tan pocas el resultado varía mucho.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = () => ['dónde', 'personas', 'dicen sí'];
  const celdas = (ensayos, i) => { const e = ensayos[i]; return [SITIOS[e.m].corto, `${e.n}`, `<b>${pct(e)} %</b>`]; };
  function grafica(ensayos, p) {
    const porSitio = p.meta === 'sesgo', claves = Object.keys(SITIOS);
    const xs = porSitio ? claves.map((m, i) => [i + 1, SITIOS[m].corto]) : TAMANOS.map(n => [n, `${n}`]);
    return { xs, ymax: 100, banda: null, et: p.meta === 'tamano' ? 'dicen sí (%), según cuántas personas' : '● sorteo  ○ una zona: % que dice sí',
      aria: 'Gráfica del porcentaje que dice sí en cada encuesta',
      puntos: ensayos.map(e => ({ x: porSitio ? claves.indexOf(e.m) + 1 : e.n, y: pct(e), serie: e.m === 'todos' ? '' : 'otra' })) };
  }

  // El dibujo (ancho 340): las 100 personas en cuadrícula.
  const W = 340, H = 304;
  const sitio = i => [71 + (i % 10) * 22, 50 + Math.floor(i / 10) * 19];

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k), cuenta = {};   // cuántas encuestas de cada tipo van: borrar no las repite
    let act = { ...p.ini }, visto = null;
    const fichas = (cls, k, rotulo, lista, texto) => (usa(k) ? `<div class="lab-lugares ${cls}" role="group" aria-label="${rotulo}">${lista.map(v => `<button type="button" class="xp-chip" data-${k}="${v}" aria-pressed="false">${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Cien estudiantes del colegio"></svg>
      ${fichas('lab-donde', 'm', 'Dónde preguntar', Object.keys(SITIOS), m => ({ todos: '<b>sorteo</b><small>colegio</small>', club: '<b>club</b><small>ciencias</small>', canchas: '<b>canchas</b><small>deporte</small>' })[m])}
      ${fichas('lab-cuantos', 'n', 'A cuántas personas', TAMANOS, n => `<b>${n}</b><small>personas</small>`)}`;
    const svg = mesa.querySelector('.lab-svg');
    svg.innerHTML = `<text class="lab-res-t" x="170" y="16"></text><text class="lab-lb" x="170" y="35">arriba: club de ciencias (50 personas)</text>
      <rect class="lab-zona" x="56" width="228" rx="10"/>
      ${gente.map((_, i) => { const [x, y] = sitio(i); return `<circle class="lab-persona" cx="${x}" cy="${y}" r="5.5"/>`; }).join('')}
      <g class="lab-marcados"></g><text class="lab-lb" x="170" y="248">abajo: las canchas (50 personas)</text>
      <circle class="lab-si" cx="22" cy="271" r="7"/><text class="lab-lb" x="44" y="276">sí</text><circle class="lab-no" cx="22" cy="292" r="6"/><text class="lab-lb" x="44" y="297">no</text>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Encuestar"><rect class="lab-toque" x="96" y="256" width="148" height="48"/>
        <rect class="lab-boton" x="108" y="262" width="124" height="36" rx="18"/><text class="lab-boton-t" x="170" y="285">Encuestar</text></g>`;
    const q = s => svg.querySelector(s);
    const grupos = [['m', usa('m') && mesa.querySelector('.lab-donde')], ['n', usa('n') && mesa.querySelector('.lab-cuantos')]].filter(g => g[1]);

    function dibuja() {
      const [a, b] = SITIOS[act.m].zona, zona = q('.lab-zona'), desde = sitio(a)[1] - 9, hasta = sitio(b - 1)[1] + 9;
      zona.setAttribute('y', desde); zona.setAttribute('height', hasta - desde);
      const preguntados = visto ? personas(visto) : [];
      q('.lab-marcados').innerHTML = preguntados.map(i => { const [x, y] = sitio(i); return `<circle class="${gente[i] ? 'lab-si' : 'lab-no'}" cx="${x}" cy="${y}" r="${gente[i] ? 7.5 : 6}"/>`; }).join('');
      q('.lab-res-t').textContent = visto ? `${pct(visto)} % dice sí (${preguntados.filter(i => gente[i]).length} de ${visto.n})` : '';
      for (const [k, el] of grupos) el.querySelectorAll('button').forEach(x => { const on = String(act[k]) === x.dataset[k]; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.disabled = ui.locked; });
    }
    function pon(cambio) {
      if (ui.locked || Object.entries(cambio).every(([k, v]) => act[k] === v)) return;
      act = { ...act, ...cambio }; visto = null; dibuja(); XS.tick(2);
    }
    function encuesta() {
      if (ui.locked) return;
      const tipo = `${act.m}-${act.n}`, k = cuenta[tipo] || 0;
      cuenta[tipo] = k + 1;
      visto = { ...act, k }; dibuja();
      XS.tick(anota({ ...visto }).length);
      nota(`Anotado: preguntando ${SITIOS[act.m].nombre} a ${act.n} personas, el ${pct(visto)} % dice que sí.`);
    }
    LAB.asas(svg, ui, W, H, [
      // Encuesta al soltar un toque quieto: apoyar el dedo para desplazar la página no encuesta.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) encuesta(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; encuesta(); return true; } },
    ]);
    for (const [k, el] of grupos) el.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked) pon({ [k]: k === 'n' ? +b.dataset.n : b.dataset.m }); };
    dibuja();

    return {
      pon(ensayos, i) { visto = { ...ensayos[i] }; act = { m: visto.m, n: visto.n }; dibuja(); },
      limpia() { visto = null; dibuja(); },
      cierra() {
        dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        for (const [, el] of grupos) el.querySelectorAll('button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { TAMANOS, SITIOS, LISTAS, gente, pct, personas, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-muestras', {
  justa: ENCUESTA.grupo,
  cumple: ENCUESTA.cumple,
  solucion: ENCUESTA.solucion,
  texto: ENCUESTA.texto,
  columnas: ENCUESTA.columnas,
  celdas: ENCUESTA.celdas,
  grafica: ENCUESTA.grafica,
  injusta: p => ({
    tamano: 'En tu cuaderno faltan 3 sorteos de 10 y 3 de 50 en todo el colegio. Mira unos que sirven.',
    sesgo: 'En tu cuaderno faltan 2 sorteos y 2 encuestas en el club con la misma cantidad de personas. Mira unas que sirven.',
    grande: 'En tu cuaderno faltan una de 10 y una de 50 en el club, y una de 50 por sorteo. Mira unas que sirven.',
  }[p.meta]),
  acierto: p => (p.meta === 'grande' ? 'Tus tres encuestas comparan el club, con pocas y con muchas personas, contra el sorteo.' : null),
  bien: () => 'Esa encuesta es la que más se parece a todo el colegio y la que menos varía.',
  fallo: ENCUESTA.fallo,
  aparato: ENCUESTA.aparato,
});
;
//#archivo js/games/lab-flotar.js
// Laboratorio «Flotar y medir» (spec 2026-11-30-laboratorios-virtuales-design): un bloque se pasa de la balanza a la probeta
// y flota con la parte que le toca o se hunde, y el líquido sube lo que desaloja. Se cambia el material, el tamaño o el
// líquido; cada bloque soltado se anota. En la última misión se halla la densidad de una pieza desconocida y se marca.
// Estado: { ensayos: [{ m, v, l }] o [{ d }], concluye }. params: { meta: 'v' | 'm' | 'l' | 'densidad', usa, ini, frase, ops,
// va } y en 'densidad' { pieza: { masa, vol } }. Va después de lab-kit.js.
const FLOTA = (() => {
  // Densidades en gramos por cm³: madera de pino, polietileno, nailon y aluminio; aceite, agua y agua con mucha sal.
  const MAT = { madera: { d: 0.6, n: 'madera' }, plastico: { d: 0.95, n: 'plástico' }, nailon: { d: 1.1, n: 'nailon' }, aluminio: { d: 2.7, n: 'aluminio' } };
  const LIQ = { aceite: { d: 0.9, n: 'aceite', c: 'aceite' }, agua: { d: 1, n: 'agua', c: 'agua' }, salada: { d: 1.2, n: 'agua con sal', c: 'con sal' } };
  const TAM = [20, 50, 100];
  const VARS = ['m', 'v', 'l'];
  const NIVEL = 200;   // mL de líquido antes de meter nada

  const r1 = x => Math.round(x * 10) / 10;
  // Un cuerpo es un bloque { m, v, l } o la pieza desconocida { pieza: { masa, vol }, v, l }.
  const dens = e => (e.pieza ? e.pieza.masa / e.pieza.vol : MAT[e.m].d);
  const masa = e => (e.pieza ? e.pieza.masa : r1(MAT[e.m].d * e.v));
  const flota = e => dens(e) < LIQ[e.l].d;
  const hundido = e => (flota(e) ? Math.round(dens(e) / LIQ[e.l].d * 100) : 100);   // % del bloque bajo el líquido
  const sube = e => (flota(e) ? Math.round(masa(e) / LIQ[e.l].d) : e.v);            // mL que sube el nivel
  // ¿Va a la probeta? p = donde se suelta y p0 = donde se agarró; un toque quieto también lo pasa.
  const cae = ([x, y], [x0, y0]) => x > 175 || Math.hypot(x - x0, y - y0) < 12;

  // Qué ensayos sostienen la conclusión de cada misión (una prueba justa y con algo que ver).
  function grupo(ensayos, p) {
    const f = i => flota(ensayos[i]);
    const sirve = {
      v: pos => pos.every(i => ensayos[i].l === 'agua' && f(i)),
      m: pos => ensayos[pos[0]].l === 'agua' && pos.some(f) && !pos.every(f),
      l: pos => pos.some(f) && !pos.every(f),
    }[p.meta];
    return LAB.justa(ensayos, p.meta, VARS, (_, pos) => sirve(pos));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const buena = p => r1(p.pieza.masa / p.pieza.vol);
  const cumple = (e, p) => e.d === buena(p);
  function solucion(p) {
    if (!p.ops) return { ensayos: [{ d: buena(p) }], concluye: null };
    const con = o => ({ ...p.ini, ...o });
    const ensayos = {
      v: () => TAM.map(v => con({ m: 'madera', v, l: 'agua' })),
      m: () => ['madera', 'nailon', 'aluminio'].map(m => con({ m, v: 50, l: 'agua' })),
      l: () => Object.keys(LIQ).map(l => con({ m: 'plastico', v: 50, l })),
    }[p.meta]();
    return { ensayos, concluye: p.va };
  }
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.`
    : `La densidad es ${p.pieza.masa} gramos entre ${p.pieza.vol} centímetros cúbicos: ${buena(p)} gramos en cada uno.`);

  // Qué le pasó a lo que se marcó en la misión de la pieza.
  function fallo(ensayos, p) {
    const { d } = ensayos[ensayos.length - 1], { masa: m, vol } = p.pieza, nivel = NIVEL + vol;
    const con = (n, cual) => d === r1(m / n) && `${d} es lo que sale al dividir entre ${cual} (${n} mL). El volumen de la pieza es solo lo que subió.`;
    const que = con(nivel, 'el nivel del agua con la pieza') || con(NIVEL, 'el nivel de antes')
      || (d === r1(vol / m) ? `${d} es lo que sale al dividir el volumen entre la masa: es al revés.`
        : `Marcaste ${d} g/cm³, que no es la masa de la pieza entre su volumen.`);
    return `${que} Mira la que sí cumple.`;
  }

  const columnas = p => ({
    v: ['bloque', 'cm³', 'masa', 'bajo el agua'], m: ['bloque', 'cm³', 'masa', 'en agua'], l: ['bloque', 'líquido', 'resultado'], densidad: ['densidad marcada'],
  })[p.meta];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    if (p.meta === 'densidad') return [`<b>${e.d} g/cm³</b>`];
    const n = MAT[e.m].n;
    if (p.meta === 'l') return [n, LIQ[e.l].c, `<b>${flota(e) ? `flota (${hundido(e)} %)` : 'se hunde'}</b>`];
    const fin = !flota(e) ? 'se hunde' : p.meta === 'v' ? `${hundido(e)} %` : 'flota';
    return [n, `${e.v}`, `${masa(e)} g`, `<b>${fin}</b>`];
  };
  // Solo se grafica lo comparable: los ensayos que coinciden en todo menos en lo que pregunta la misión con la prueba justa
  // (si ya la hay) o con el último. Cada punto dice de qué ensayo es, para marcarlo.
  function grafica(ensayos, p) {
    if (p.meta === 'densidad') return null;
    const g = grupo(ensayos, p), ref = ensayos[g ? g[0] : ensayos.length - 1];
    const van = ensayos.map((e, i) => ({ e, i })).filter(({ e }) => VARS.every(k => k === p.meta || e[k] === ref[k]));
    const puntos = (x, y) => van.map(({ e, i }) => ({ x: x(e), y: y(e), i, serie: flota(e) ? '' : 'otra' }));   // lo que se hunde, hueco
    if (p.meta === 'm') {
      const mats = Object.keys(MAT), pts = puntos(e => mats.indexOf(e.m), masa).map(q => ({ ...q, t: `${q.y}` }));
      const ymax = Math.max(80, Math.ceil(Math.max(0, ...pts.map(q => q.y)) / 40) * 40);
      // La raya marca la masa del agua que ocupa lo mismo que los bloques graficados. El último sitio, vacío, deja lugar al
      // rótulo del aluminio.
      return { xs: [...mats.map((m, i) => [i, MAT[m].n]), [3.15, '']], ymax, linea: ref ? ref.v : null,
        et: ref ? `masa (g) · raya: ${ref.v} cm³ de agua, ${ref.v} g` : 'masa (g), según el material', puntos: pts };
    }
    const liqs = Object.keys(LIQ);
    return { ymax: 100, banda: null, et: ref ? `${MAT[ref.m].n} · % sumergido · ○ se hunde` : '% del bloque sumergido',
      xs: p.meta === 'v' ? TAM.map(v => [v, `${v} cm³`]) : liqs.map((l, i) => [i, LIQ[l].c]),
      puntos: puntos(e => (p.meta === 'v' ? e.v : liqs.indexOf(e.l)), hundido) };
  }

  // El aparato: la balanza, la probeta, el bloque que se pasa de una a otra y, en la última misión, el deslizador.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, DENS = p.meta === 'densidad', H = DENS ? 408 : 300;
    const BX = 86, BY = 232, PX = 242, PY = 261;              // sitio del bloque en la balanza y en la probeta (su base)
    const Y = ml => 262 - ml * 0.6;                           // altura de una marca de la probeta
    const LADO = { 20: 30, 50: 40, 100: 50 };
    const MIN = 0.1, MAX = 5, DX = d => 40 + (d - MIN) / (MAX - MIN) * 260;
    const usa = k => p.usa.includes(k);
    let act = { ...p.ini }, dentro = false, marcha = null;
    const cuerpo = () => (DENS ? { pieza: p.pieza, v: p.pieza.vol, l: 'agua' } : act);
    const lado = () => (DENS ? 44 : LADO[act.v]);
    const chips = (cls, k, rotulo, lista, texto, aria = () => '') => (usa(k) ? `<div class="lab-lugares ${cls}" role="group" aria-label="${rotulo}">${
      lista.map(v => `<button type="button" class="xp-chip" data-${k}="${v}" aria-pressed="false"${aria(v)}>${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Balanza y probeta"></svg>
      ${chips('lab-mat', 'm', 'Material del bloque', Object.keys(MAT), m => `<b>${MAT[m].n}</b>`)}
      ${chips('lab-tam', 'v', 'Tamaño del bloque', TAM, v => `<b>${v}</b><small>cm³</small>`)}
      ${chips('lab-liq', 'l', 'Líquido de la probeta', Object.keys(LIQ), l => `<b>${LIQ[l].c}</b><small>${LIQ[l].d} g/cm³</small>`,
        l => ` aria-label="${LIQ[l].n}, ${LIQ[l].d} gramos por centímetro cúbico"`)}`;
    const svg = mesa.querySelector('.lab-svg'), grupos = { m: mesa.querySelector('.lab-mat'), v: mesa.querySelector('.lab-tam'), l: mesa.querySelector('.lab-liq') };
    const marcas = [100, 150, 200, 250, 300].map(ml => `<line class="lab-regla" x1="282" y1="${Y(ml)}" x2="296" y2="${Y(ml)}"/><text class="lab-lb" x="320" y="${Y(ml) + 5}">${ml}</text>`).join('');
    const deslizador = DENS ? `<text class="lab-dens-t" x="170" y="321"></text>
      <g class="lab-dens lab-asa" role="slider" tabindex="0" aria-label="Densidad de la pieza" aria-valuemin="${MIN}" aria-valuemax="${MAX}">
        <rect class="lab-toque" x="22" y="326" width="296" height="34"/><line class="lab-eje-l" x1="40" y1="340" x2="300" y2="340"/>
        ${[1, 2, 3, 4, 5].map(d => `<line class="lab-regla" x1="${DX(d)}" y1="335" x2="${DX(d)}" y2="345"/><text class="lab-lb" x="${DX(d)}" y="358">${d}</text>`).join('')}
        <circle class="lab-dens-k lab-nudo lab-nudo-a" cy="340" r="10"/></g>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Marcar esa densidad como respuesta"><rect class="lab-toque" x="96" y="364" width="148" height="44"/>
        <rect class="lab-boton" x="114" y="369" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="391">Marcar</text></g>` : '';
    // − y + afinan una décima: en un celular el dedo no la acierta arrastrando.
    const paso = DENS ? [['lab-menos', 62, '−', 'Bajar la densidad una décima'], ['lab-mas', 278, '+', 'Subir la densidad una décima']]
      .map(([cls, x, signo, rot]) => `<g class="${cls}" role="button" tabindex="0" aria-label="${rot}"><rect class="lab-toque" x="${x - 32}" y="362" width="64" height="46"/>
        <rect class="lab-paso" x="${x - 22}" y="369" width="44" height="34" rx="17"/><text class="lab-paso-t" x="${x}" y="392">${signo}</text></g>`).join('') : '';
    // El líquido se pinta después del bloque, y no atrapa toques: así tiñe la parte que queda sumergida.
    svg.innerHTML = `<text class="lab-que" x="${BX}" y="16"></text>
      <path class="lab-balanza" d="M30 262 L38 240 H134 L142 262 Z"/><rect class="lab-plato" x="30" y="${BY + 1}" width="112" height="6" rx="2"/>
      <rect class="lab-pantalla" x="52" y="244" width="68" height="15" rx="3"/><text class="lab-lectura" x="${BX}" y="256"></text>
      <text class="lab-bal-t lab-lb" x="${BX}" y="278">balanza</text>
      ${marcas}<text class="lab-unidad" x="320" y="62">mL</text>
      <line class="lab-guia" x1="190" y1="${Y(NIVEL)}" x2="282" y2="${Y(NIVEL)}"/>
      <g class="lab-bloque lab-asa" role="button" tabindex="0"><rect class="lab-toque"/><rect class="lab-cubo"/></g>
      <rect class="lab-liquido" x="189" width="106"/><line class="lab-sup" x1="189" x2="295"/>
      <path class="lab-vaso" d="M184 54 L188 58 V258 Q188 262 192 262 H292 Q296 262 296 258 V58 L300 54"/>
      <text class="lab-nivel-t" x="${PX}" y="16"></text><text class="lab-antes-t lab-lb" x="${PX}" y="36"></text>
      <text class="lab-res-t" x="170" y="294"></text>${deslizador}${paso}`;
    const q = s => svg.querySelector(s);
    const bloque = q('.lab-bloque'), cubo = q('.lab-cubo'), toque = q('.lab-toque'), liquido = q('.lab-liquido'), sup = q('.lab-sup');
    const pone = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };
    const mueveA = (x, y) => bloque.setAttribute('transform', `translate(${x} ${y})`);
    const nivelEn = ml => { pone(liquido, { y: Y(ml), height: 262 - Y(ml) }); pone(sup, { y1: Y(ml), y2: Y(ml) }); };
    // Dónde queda la base del bloque dentro del líquido.
    const base = e => (flota(e) ? Y(NIVEL + sube(e)) + lado() * hundido(e) / 100 : PY);

    function dibuja() {
      const e = cuerpo(), s = lado(), n = DENS ? 'la pieza' : `el bloque de ${MAT[e.m].n} de ${e.v} cm³`, liq = LIQ[e.l].n;
      const ancho = Math.max(s, 48);
      pone(toque, { x: -ancho / 2, y: -ancho, width: ancho, height: ancho + 4 });
      pone(cubo, { class: `lab-cubo ${DENS ? 'pieza' : e.m}`, x: -s / 2, y: -s, width: s, height: s, rx: 4 });
      pone(liquido, { class: `lab-liquido ${e.l}` });
      q('.lab-que').textContent = DENS ? 'pieza sin nombre' : `${MAT[e.m].n} · ${e.v} cm³`;
      q('.lab-lectura').textContent = `${masa(e)} g`;
      nivelEn(NIVEL + (dentro ? sube(e) : 0));
      mueveA(dentro ? PX : BX, dentro ? base(e) : BY);
      q('.lab-nivel-t').textContent = `${liq}: ${NIVEL + (dentro ? sube(e) : 0)} mL`;
      q('.lab-antes-t').textContent = dentro ? `antes: ${NIVEL} mL` : '';
      pone(q('.lab-guia'), { opacity: dentro ? 1 : 0 });
      q('.lab-res-t').textContent = !dentro ? '' : !flota(e) ? 'se hunde' : DENS ? 'flota' : `flota: ${hundido(e)} % bajo el líquido`;
      q('.lab-bal-t').textContent = !dentro ? 'balanza' : DENS ? 'masa de la pieza' : 'masa del bloque';
      pone(bloque, { 'data-dentro': dentro ? '1' : '0', 'aria-label': dentro ? `Sacar ${n} y devolverlo a la balanza` : `Meter ${n} en ${liq}. La balanza marca ${masa(e)} gramos` });
      if (DENS) {
        pone(q('.lab-dens'), { 'aria-valuenow': act.d, 'aria-valuetext': `${act.d} gramos por centímetro cúbico` });
        pone(q('.lab-dens-k'), { cx: DX(act.d) });
        q('.lab-dens-t').textContent = `densidad: ${act.d} g/cm³`;
      }
      for (const [k, g] of Object.entries(grupos)) g?.querySelectorAll('button').forEach(b => {
        const on = String(act[k]) === b.dataset[k];
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked;
      });
    }
    const quieto = () => typeof requestAnimationFrame !== 'function' || (typeof xpStill === 'function' && xpStill());
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function apunta() {
      detiene(); dentro = true; dibuja();
      if (DENS) return nota('Mira cuánto subió el agua. Después marca la densidad y toca «Marcar».');
      const e = { ...act }, ensayos = anota(e);
      XS.tick(ensayos.length);
      nota(`Anotado: ${MAT[e.m].n} de ${e.v} cm³ ${flota(e) ? 'flota' : 'se hunde'} en ${LIQ[e.l].n}.`);
    }
    // Del punto donde se suelta (la base del bloque) a su sitio en la probeta, con el líquido subiendo.
    function mete(x0, y0) {
      if (quieto()) return apunta();
      const e = cuerpo(), y1 = base(e), ml = sube(e);
      let t0 = null;
      marcha = { id: 0 };
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 700), s = k * k * (3 - 2 * k);
        mueveA(x0 + (PX - x0) * Math.min(1, s * 1.6), y0 + (y1 - y0) * s);
        nivelEn(NIVEL + ml * s);
        if (k >= 1) return apunta();
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    function saca() { detiene(); dentro = false; dibuja(); XS.tick(1); }
    // Mientras se lleva el bloque que estaba adentro, la probeta ya no lo tiene.
    function afuera() {
      nivelEn(NIVEL);
      q('.lab-nivel-t').textContent = `${LIQ[cuerpo().l].n}: ${NIVEL} mL`;
      q('.lab-antes-t').textContent = ''; q('.lab-res-t').textContent = ''; q('.lab-bal-t').textContent = 'balanza';
      pone(q('.lab-guia'), { opacity: 0 });
    }
    function marca() {
      if (ui.locked) return;
      const ensayos = anota({ d: act.d });
      XS.tick(ensayos.length);
      nota(`Marcado: ${act.d} g/cm³. Cuando estés seguro, toca «Comprobar».`);
    }
    ui.limpia(detiene);
    function pon(cambio) {
      if (ui.locked || Object.entries(cambio).every(([k, v]) => act[k] === v)) return;
      if (marcha && DENS) apunta();   // mover el deslizador no interrumpe: la pieza llega de una vez
      else if (marcha) nota('Cambiaste algo antes de que llegara al fondo: ese ensayo no se anotó.');
      detiene();
      if (!DENS) dentro = false;   // otro bloque u otro líquido empiezan otro ensayo
      act = { ...act, ...cambio }; dibuja();
    }
    const ponD = d => { const v = r1(Math.max(MIN, Math.min(MAX, d))); if (v !== act.d) { pon({ d: v }); XS.tick(Math.round(v * 2)); } };
    const deX = x => MIN + (x - 40) / 260 * (MAX - MIN);
    // Un botón del dibujo actúa al soltar un toque quieto: apoyar el dedo para desplazar la página no hace nada.
    const boton = (sel, haz) => ({ sel, suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) haz(); },
      tecla: k => { if (k !== 'Enter' && k !== ' ') return false; haz(); return true; } });
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-bloque', arrastra: true,
        abajo: () => { if (marcha) { apunta(); return false; } return true; },
        mueve: ([x, y], [x0, y0]) => {
          if (dentro) { if (Math.hypot(x - x0, y - y0) < 12) return; afuera(); }
          mueveA(Math.max(30, Math.min(296, x)), Math.max(70, Math.min(262, y + lado() / 2)));
        },
        suelta: ([x, y], p0, cancelado) => {
          if (cancelado) return dibuja();
          if (dentro) return x < 175 || Math.hypot(x - p0[0], y - p0[1]) < 12 ? saca() : dibuja();
          if (!cae([x, y], p0)) return dibuja();
          const toca = Math.hypot(x - p0[0], y - p0[1]) < 12;
          return mete(toca ? BX : Math.max(30, Math.min(296, x)), toca ? BY : Math.max(70, Math.min(262, y + lado() / 2)));
        },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; if (marcha) apunta(); else if (dentro) saca(); else mete(BX, BY); return true; } },
      ...(DENS ? [
        { sel: '.lab-dens', arrastra: true, mueve: ([x]) => ponD(deX(x)),
          suelta: ([x], p0, cancelado) => { if (!cancelado) ponD(deX(x)); },
          tecla: k => {
            const v = { ArrowUp: act.d + 0.1, ArrowRight: act.d + 0.1, ArrowDown: act.d - 0.1, ArrowLeft: act.d - 0.1, Home: MIN, End: MAX }[k];
            if (v != null) ponD(v);
            return v != null;
          } },
        boton('.lab-menos', () => ponD(act.d - 0.1)),
        boton('.lab-mas', () => ponD(act.d + 0.1)),
        boton('.lab-medir', marca),
      ] : []),
    ]);
    for (const [k, g] of Object.entries(grupos)) if (g) g.onclick = ev => {
      const b = ev.target.closest('button');
      if (b && !ui.locked) pon({ [k]: k === 'v' ? +b.dataset[k] : b.dataset[k] });
    };
    dibuja();

    return {
      pon(ensayos, i) { detiene(); act = { ...act, ...ensayos[i] }; dentro = true; dibuja(); },
      limpia() { detiene(); dentro = false; dibuja(); },
      cierra() { if (marcha) { detiene(); dentro = false; } dibuja(); svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { MAT, LIQ, TAM, masa, flota, hundido, sube, cae, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-flotar', {
  justa: FLOTA.grupo,
  cumple: FLOTA.cumple,
  solucion: FLOTA.solucion,
  texto: FLOTA.texto,
  columnas: FLOTA.columnas,
  celdas: FLOTA.celdas,
  grafica: FLOTA.grafica,
  injusta: p => ({
    v: 'En tu cuaderno no hay tres tamaños de un mismo material que flote en agua. Mira una prueba justa.',
    m: 'En tu cuaderno no hay tres materiales del mismo tamaño en agua, con alguno que flote y alguno que se hunda. Mira una prueba justa.',
    l: 'En tu cuaderno no está un mismo bloque en los tres líquidos, flotando en alguno y hundido en otro. Mira una prueba justa.',
  })[p.meta],
  bien: () => 'La densidad es la masa que hay en cada cm³: con ella se sabe qué flota.',
  fallo: FLOTA.fallo,
  aparato: FLOTA.aparato,
});
;
//#archivo js/games/lab-rampa.js
// Laboratorio «Rampa de energía» (spec 2026-11-30-laboratorios-virtuales-design): un carrito baja por una pista en U, cruza
// un tramo que puede tener roce y sube al otro lado, con tres barras de energía que cambian mientras rueda. Se cambia la
// altura de salida, la carga o el tramo; cada bajada se anota. En la última misión se marca la altura para llegar a una
// bandera y la bajada se ve al comprobar.
// Estado: { ensayos: [{ h, m, r }] o [{ h }], concluye }. params: { meta: 'm' | 'h' | 'r' | 'altura', usa, ini, frase, ops, va,
// alturas (las que se pueden escoger; si no, de 0.2 en 0.2 hasta 4) } y en 'altura' { bandera }. Va después de lab-kit.js.
const RAMPA = (() => {
  const G = 10;   // m/s², como en la lección
  // `baja`: los metros de altura que el tramo convierte en calor (el coeficiente de roce por su largo; no depende de la masa).
  const ROCE = { liso: { baja: 0, n: 'sin roce' }, poco: { baja: 0.4, n: 'poco roce' }, mucho: { baja: 1, n: 'mucho roce' } };
  const MASAS = [20, 40, 60];   // kg
  const VARS = ['h', 'm', 'r'];
  const HMIN = 0.2, HMAX = 4, PASO = 0.2;
  const ABAJO = 0.4, SUBE = 0.65;   // en qué parte de la bajada termina la rampa y en cuál termina el tramo

  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const baja = e => ROCE[e.r].baja;
  const rapidez = e => r1(Math.sqrt(2 * G * e.h));   // al pie de la rampa
  const llega = e => e.h > baja(e);                  // ¿cruza el tramo?
  const sube = e => (llega(e) ? r2(e.h - baja(e)) : 0);
  const energia = e => Math.round(e.m * G * e.h);
  const calor = e => Math.round(e.m * G * Math.min(e.h, baja(e)));

  // Dónde va el carrito en la parte k (de 0 a 1) del recorrido, y sus tres energías en julios (suman siempre lo mismo).
  function estado(e, k) {
    const b = baja(e);
    let lado = 'baja', alto = e.h, tramo = 0, gastado = 0;   // `gastado`: metros de altura que ya son calor
    if (k < ABAJO) alto = e.h * (1 - (k / ABAJO) ** 2);
    else if (!llega(e)) {   // se va frenando dentro del tramo
      const u = Math.min(1, (k - ABAJO) / (1 - ABAJO)), w = 1 - (1 - u) ** 2;
      lado = 'medio'; alto = 0; tramo = e.h / b * w; gastado = e.h * w;
    } else if (k < SUBE) {
      const u = (k - ABAJO) / (SUBE - ABAJO);
      lado = 'medio'; alto = 0; tramo = u; gastado = b * u;
    } else {
      const u = Math.min(1, (k - SUBE) / (1 - SUBE));
      lado = 'sube'; alto = (e.h - b) * (1 - (1 - u) ** 2); tramo = 1; gastado = b;
    }
    const P = Math.round(e.m * G * alto), Q = Math.round(e.m * G * gastado);
    return { lado, alto, tramo, P, C: energia(e) - P - Q, Q };
  }

  // Qué ensayos sostienen la conclusión de cada misión (una prueba justa y con algo que ver).
  function grupo(ensayos, p) {
    const sirve = {
      m: (_, pos) => ensayos[pos[0]].r === 'liso',
      h: (hs, pos) => ensayos[pos[0]].r === 'liso' && hs.some(a => hs.some(b => Math.abs(b - 4 * a) < 1e-9)),
      r: () => true,   // tres valores distintos son los tres tramos
    }[p.meta];
    return LAB.justa(ensayos, p.meta, VARS, sirve);
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const buena = p => r1(p.bandera + baja(p.ini));
  const cumple = (e, p) => e.h === buena(p);
  function solucion(p) {
    if (!p.ops) return { ensayos: [{ h: buena(p) }], concluye: null };
    const con = o => ({ ...p.ini, ...o });
    const ensayos = {
      m: () => MASAS.map(m => con({ m })),
      h: () => [0.45, 1.25, 1.8].map(h => con({ h })),
      r: () => Object.keys(ROCE).map(r => con({ r })),
    }[p.meta]();
    return { ensayos, concluye: p.va };
  }
  function texto(p) {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const J = h => Math.round(p.ini.m * G * h);
    return `Hay que salir desde ${buena(p)} metros: ${J(buena(p))} julios, ${J(p.bandera)} para subir y ${J(baja(p.ini))} que se van en calor.`;
  }

  // Qué le pasó al carrito desde la altura que se marcó.
  function fallo(ensayos, p) {
    const { h } = ensayos[ensayos.length - 1], x = { ...p.ini, h }, s = sube(x);
    const que = !llega(x) ? `Desde ${h} m el carrito se queda en el tramo: todo se vuelve calor antes de subir.`
      : s > p.bandera ? `Desde ${h} m sube ${s} m: pasa la bandera.`
        : h === p.bandera ? `Desde ${h} m sube solo ${s} m: una parte de la energía se vuelve calor.`
          : `Desde ${h} m sube solo ${s} m: no alcanza la bandera.`;
    return `${que} Mira la salida que sí llega.`;
  }

  const columnas = p => ({
    m: ['carga', 'rapidez abajo', 'energía'], h: ['altura', 'energía', 'rapidez abajo'], r: ['tramo', 'sube', 'calor', 'total'], altura: ['salida marcada'],
  })[p.meta];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    if (p.meta === 'altura') return [`<b>${e.h} m</b>`];
    if (p.meta === 'm') return [`${e.m} kg`, `<b>${rapidez(e)} m/s</b>`, `<b>${energia(e)} J</b>`];
    if (p.meta === 'h') return [`${e.h} m`, `${energia(e)} J`, `<b>${rapidez(e)} m/s</b>`];
    return [ROCE[e.r].n, `${sube(e)} m`, `${calor(e)} J`, `<b>${energia(e)} J</b>`];
  };
  // Solo se grafica lo comparable: los ensayos que coinciden en todo menos en lo que pregunta la misión con la prueba justa
  // (si ya la hay) o con el último. Cada punto dice de qué ensayo es, para marcarlo.
  function grafica(ensayos, p) {
    if (p.meta === 'altura') return null;
    const g = grupo(ensayos, p), ref = ensayos[g ? g[0] : ensayos.length - 1];
    const van = ensayos.map((e, i) => ({ e, i })).filter(({ e }) => VARS.every(k => k === p.meta || e[k] === ref[k]));
    const puntos = (x, y) => van.map(({ e, i }) => ({ x: x(e), y: y(e), i }));
    const escritos = lista => lista.map(q => ({ ...q, t: `${q.y}` }));
    if (p.meta === 'r') {
      const tramos = Object.keys(ROCE);
      // La raya marca la altura de salida: hasta ella subiría sin roce.
      return { xs: [[0, 'sin roce'], [1, 'poco'], [2, 'mucho']], ymax: 4, linea: ref ? ref.h : null,
        et: ref ? `sube (m) · raya: salida a ${ref.h} m` : 'hasta dónde sube (m), según el tramo',
        puntos: escritos(puntos(e => tramos.indexOf(e.r), sube)) };
    }
    if (p.meta === 'm') {
      return { xs: MASAS.map(m => [m, `${m} kg`]), ymax: 10, et: ref ? `rapidez abajo (m/s) · desde ${ref.h} m` : 'rapidez abajo (m/s), según la carga',
        puntos: escritos(puntos(e => e.m, rapidez)) };
    }
    return { xs: [[0, '0'], [1, '1 m'], [2, '2'], [3, '3'], [4, '4 m']], ymax: 10, et: 'rapidez abajo (m/s), según la altura',
      puntos: puntos(e => e.h, rapidez) };
  }

  // El aparato: la pista, el carrito que se arrastra para escoger la altura, las barras de energía y los botones.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 372, GY = 186, K = 36;   // piso y unidades del dibujo por metro de altura
    const MARCA = p.meta === 'altura', DUR = 1600, ANCHO = 176;
    // Las alturas que se pueden escoger (una misión puede traer las suyas) y la barra llena: la mayor energía de la misión.
    const ALTURAS = p.alturas || Array.from({ length: Math.round(HMAX / PASO) }, (_, i) => r1((i + 1) * PASO));
    const MIN = ALTURAS[0], MAX = ALTURAS[ALTURAS.length - 1], MAXJ = (p.usa.includes('m') ? Math.max(...MASAS) : p.ini.m) * G * MAX;
    const Y = h => GY - h * K, XI = h => 110 - 45 * Math.sqrt(h), XD = h => 230 + 45 * Math.sqrt(h);
    const usa = k => p.usa.includes(k);
    // `visto`: en la misión de la bandera las energías no se muestran hasta comprobar.
    let act = { ...p.ini }, fase = 'listo', k = 0, marcha = null, marcado = null, visto = !MARCA, h0 = 0, movio = false;
    const chips = (cls, c, rotulo, lista, texto) => (usa(c) ? `<div class="lab-lugares ${cls}" role="group" aria-label="${rotulo}">${
      lista.map(v => `<button type="button" class="xp-chip" data-${c}="${v}" aria-pressed="false">${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Pista con un carrito y barras de energía"></svg>
      ${chips('lab-cargas', 'm', 'Carga del carrito', MASAS, m => `<b>${m}</b><small>kg</small>`)}
      ${chips('lab-tramos', 'r', 'Tramo del medio', Object.keys(ROCE), r => ROCE[r].n.split(' ').map((t, i) => (i ? `<small>${t}</small>` : `<b>${t}</b>`)).join(''))}`;
    const svg = mesa.querySelector('.lab-svg'), grupos = { m: mesa.querySelector('.lab-cargas'), r: mesa.querySelector('.lab-tramos') };

    const rampa = (X, hs) => hs.map(h => `L${X(h).toFixed(1)} ${Y(h).toFixed(1)}`).join('');
    const alturas = Array.from({ length: 41 }, (_, i) => i / 10);
    const linea = `M${XI(HMAX)} ${Y(HMAX)}${rampa(XI, [...alturas].reverse())}L230 ${GY}${rampa(XD, alturas)}`;
    const bandera = MARCA ? `<g class="lab-meta"><line class="lab-bandera-p" x1="${XD(p.bandera)}" y1="${Y(p.bandera)}" x2="${XD(p.bandera)}" y2="${Y(p.bandera) - 30}"/>
      <path class="lab-bandera" d="M${XD(p.bandera)} ${Y(p.bandera) - 30}l-16 6l16 6z"/><text class="lab-lb lab-fin" x="${XD(p.bandera) - 18}" y="${Y(p.bandera) - 18}">${p.bandera} m</text></g>` : '';
    const barras = [['pot', 'potencial'], ['cin', 'cinética'], ['cal', 'calor']].map(([c, n], i) => {
      const y = 238 + i * 22;
      return `<text class="lab-en-n" x="8" y="${y + 12}">${n}</text><rect class="lab-riel" x="86" y="${y}" width="${ANCHO}" height="14" rx="3"/>
        <rect class="lab-barra ${c} lab-b-${c}" x="86" y="${y}" width="0" height="14" rx="3"/><text class="lab-en-v lab-v-${c}" x="334" y="${y + 12}"></text>`;
    }).join('');
    const paso = [['lab-menos', 62, '−', 'Bajar la salida'], ['lab-mas', 278, '+', 'Subir la salida']]
      .map(([cls, x, signo, rot]) => `<g class="${cls}" role="button" tabindex="0" aria-label="${rot}"><rect class="lab-toque" x="${x - 32}" y="322" width="64" height="46"/>
        <rect class="lab-paso" x="${x - 22}" y="328" width="44" height="34" rx="17"/><text class="lab-paso-t" x="${x}" y="351">${signo}</text></g>`).join('');
    svg.innerHTML = `<text class="lab-que" x="170" y="16"></text>
      <path class="lab-tierra" d="${linea}L320 196L20 196Z"/><rect class="lab-tramo" x="110" y="${GY + 1}" width="120" height="9"/><g class="lab-textura"></g>
      <line class="lab-guia"/><g class="lab-alturas">${[1, 2, 3, 4].map(h => `<text class="lab-lb" x="170" y="${Y(h) - 5}">${h} m</text>`).join('')}</g>
      <path class="lab-pista" d="${linea}"/>${bandera}
      <g class="lab-carro lab-asa" role="slider" tabindex="0" aria-valuemin="${MIN}" aria-valuemax="${MAX}">
        <rect class="lab-toque" x="-24" y="-46" width="48" height="52"/><g class="lab-carga"></g>
        <rect class="lab-chasis" x="-15" y="-13" width="30" height="7" rx="3"/><circle class="lab-rueda" cx="-9" cy="-4" r="4"/><circle class="lab-rueda" cx="9" cy="-4" r="4"/></g>
      <text class="lab-tramo-t lab-lb" x="170" y="212"></text><text class="lab-res-t" x="170" y="230"></text>
      ${barras}<text class="lab-total" x="170" y="316"></text>${paso}
      <g class="lab-medir" role="button" tabindex="0" aria-label="Soltar el carrito"><rect class="lab-toque" x="96" y="322" width="148" height="46"/>
        <rect class="lab-boton" x="114" y="328" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="350"></text></g>`;
    const q = s => svg.querySelector(s);
    const carro = q('.lab-carro');
    const pone = (el, o) => { for (const [c, v] of Object.entries(o)) el.setAttribute(c, v); };

    function dibuja() {
      const s = estado(act, fase === 'llego' ? 1 : fase === 'bajando' ? k : 0), n = ROCE[act.r].n;
      const x = s.lado === 'baja' ? XI(s.alto) : s.lado === 'sube' ? XD(s.alto) : 110 + 120 * s.tramo;
      const giro = Math.atan(K * Math.sqrt(s.alto) / 22.5) * 180 / Math.PI * (s.lado === 'sube' ? -1 : s.lado === 'baja' ? 1 : 0);
      carro.setAttribute('transform', `translate(${x.toFixed(1)} ${Y(s.alto).toFixed(1)}) rotate(${giro.toFixed(1)})`);
      pone(carro, { 'data-fase': fase, 'aria-valuenow': act.h, 'aria-valuetext': `${act.h} metros de altura`,
        'aria-label': MARCA ? 'Altura de salida del carrito' : 'Altura de salida del carrito. Enter lo suelta' });
      q('.lab-carga').innerHTML = Array.from({ length: act.m / 20 }, (_, i) => `<rect class="lab-caja" x="-8" y="${-22 - i * 9}" width="16" height="9" rx="1"/>`).join('');
      pone(q('.lab-guia'), { x1: XI(act.h).toFixed(1), x2: XD(act.h).toFixed(1), y1: Y(act.h), y2: Y(act.h) });
      pone(q('.lab-tramo'), { class: `lab-tramo ${act.r}` });
      const granos = { liso: 0, poco: 9, mucho: 24 }[act.r];
      q('.lab-textura').innerHTML = Array.from({ length: granos }, (_, i) => `<circle class="lab-arena" cx="${(114 + (i + 0.5) * 112 / granos).toFixed(1)}" cy="${GY + 4 + (i % 3) * 2}" r="1.2"/>`).join('');
      q('.lab-que').textContent = `carga: ${act.m} kg · salida: ${act.h} m`;
      q('.lab-tramo-t').textContent = MARCA ? `${n}: ${calor({ ...p.ini, h: HMAX })} J a calor` : n;
      const abajo = visto && (fase === 'llego' || (fase === 'bajando' && k >= ABAJO));
      q('.lab-res-t').textContent = !abajo ? '' : fase !== 'llego' ? `abajo: ${rapidez(act)} m/s`
        : `abajo ${rapidez(act)} m/s · ${llega(act) ? `sube ${sube(act)} m` : 'se queda en el tramo'}`;
      for (const [c, v] of [['pot', s.P], ['cin', s.C], ['cal', s.Q]]) {
        pone(q(`.lab-b-${c}`), { width: visto ? (v / MAXJ * ANCHO).toFixed(1) : 0 });
        q(`.lab-v-${c}`).textContent = visto ? `${v} J` : '?';
      }
      q('.lab-total').textContent = visto ? `total: ${energia(act)} J` : 'total: ?';
      const boton = MARCA ? 'Marcar' : fase === 'llego' ? 'Volver' : 'Soltar';
      q('.lab-boton-t').textContent = boton;
      q('.lab-medir').setAttribute('aria-label', MARCA ? 'Marcar esa altura como respuesta' : fase === 'llego' ? 'Volver el carrito a la salida' : 'Soltar el carrito');
      for (const [c, g] of Object.entries(grupos)) g?.querySelectorAll('button').forEach(b => {
        const on = String(act[c]) === b.dataset[c];
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked;
      });
    }
    const quieto = () => typeof requestAnimationFrame !== 'function' || (typeof xpStill === 'function' && xpStill());
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function llegaYa() { const fin = marcha?.fin; detiene(); fin?.(); }
    // El recorrido; `fin` corre cuando llega (o de una vez, sin animación).
    function corre(fin) {
      detiene(); fase = 'bajando'; k = 0;
      if (quieto()) return fin();
      let t0 = null;
      marcha = { id: 0, fin };
      const cuadro = t => {
        if (!marcha) return;
        t0 ??= t; k = Math.min(1, (t - t0) / DUR);
        if (k >= 1) return llegaYa();
        dibuja();
        marcha.id = requestAnimationFrame(cuadro);
      };
      marcha.id = requestAnimationFrame(cuadro);
      dibuja();
    }
    const para = () => { fase = 'llego'; dibuja(); };
    function marca() {
      marcado = act.h;
      const ensayos = anota({ h: act.h });
      XS.tick(ensayos.length);
      nota(`Marcado: salir desde ${act.h} m. Cuando estés seguro, toca «Comprobar».`);
    }
    // El botón del medio (y el toque en el carrito): soltar, hacerlo llegar ya, devolverlo o marcar.
    function lanza() {
      if (ui.locked) return;
      if (marcha) return llegaYa();
      if (MARCA) return marca();
      if (fase === 'llego') { fase = 'listo'; XS.tick(1); return dibuja(); }
      const e = { ...act };
      corre(() => {
        para();
        const ensayos = anota(e);
        XS.tick(ensayos.length);
        nota(llega(e) ? `Anotado: salió desde ${e.h} m, pasó abajo a ${rapidez(e)} m/s y subió ${sube(e)} m.`
          : `Anotado: salió desde ${e.h} m y se quedó en el tramo.`);
      });
    }
    ui.limpia(detiene);
    function cambia(o) {
      if (ui.locked || Object.entries(o).every(([c, v]) => act[c] === v)) return false;
      if (marcha) nota('Cambiaste algo antes de que terminara: ese ensayo no se anotó.');
      detiene(); fase = 'listo';
      act = { ...act, ...o }; dibuja();
      return true;
    }
    const ponH = v => {   // la altura permitida más cercana
      const h = ALTURAS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
      if (cambia({ h })) XS.tick(Math.round(h * 5));
    };
    const salta = n => ponH(ALTURAS[Math.max(0, Math.min(ALTURAS.length - 1, ALTURAS.indexOf(act.h) + n))]);
    // Un botón del dibujo actúa al soltar un toque quieto: apoyar el dedo para desplazar la página no hace nada.
    const boton = (sel, haz) => ({ sel, suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) haz(); },
      tecla: t => { if (t !== 'Enter' && t !== ' ') return false; haz(); return true; } });
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-carro', arrastra: true,
        // En marcha, tocarlo lo hace llegar; ya llegado, lo devuelve (arrastrarlo desde allá lo haría saltar de lado).
        abajo: () => { if (marcha || fase === 'llego') { lanza(); return false; } h0 = act.h; movio = false; return true; },
        // El carrito sigue al dedo hacia arriba y hacia abajo, desde donde estaba (sin saltos al agarrarlo).
        mueve: ([x, y], [x0, y0]) => {
          if (!movio && Math.hypot(x - x0, y - y0) < 10) return;
          movio = true;
          ponH(h0 + (y0 - y) / K);
        },
        suelta: (_, p0, cancelado) => {
          if (cancelado) return ponH(h0);
          if (!movio && !MARCA) lanza();
        },
        tecla: t => {
          if (t === 'Enter' || t === ' ') { if (!MARCA) lanza(); return true; }
          const n = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, Home: -ALTURAS.length, End: ALTURAS.length }[t];
          if (n != null) salta(n);
          return n != null;
        } },
      boton('.lab-menos', () => salta(-1)),
      boton('.lab-mas', () => salta(1)),
      boton('.lab-medir', lanza),
    ]);
    for (const [c, g] of Object.entries(grupos)) if (g) g.onclick = ev => {
      const b = ev.target.closest('button');
      if (b && !ui.locked) cambia({ [c]: c === 'm' ? +b.dataset[c] : b.dataset[c] });
    };
    dibuja();

    // La bajada de un ensayo, sin anotarla.
    function muestra(e) { detiene(); act = { ...act, ...e }; visto = true; corre(para); }
    return {
      pon(ensayos, i) { muestra(ensayos[i]); },
      limpia() { detiene(); fase = 'listo'; marcado = null; dibuja(); },
      cierra() {
        if (MARCA && marcado != null) muestra({ h: marcado });   // al comprobar, rueda lo que se marcó
        else { detiene(); fase = 'listo'; dibuja(); }
        svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
      },
    };
  }

  return { ROCE, MASAS, HMIN, HMAX, PASO, rapidez, sube, llega, energia, calor, estado, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-rampa', {
  justa: RAMPA.grupo,
  cumple: RAMPA.cumple,
  solucion: RAMPA.solucion,
  texto: RAMPA.texto,
  columnas: RAMPA.columnas,
  celdas: RAMPA.celdas,
  grafica: RAMPA.grafica,
  injusta: p => ({
    m: 'En tu cuaderno no hay tres cargas distintas soltadas desde la misma altura. Mira una prueba justa.',
    h: 'En tu cuaderno no hay tres alturas con la misma carga, dos de ellas una cuatro veces la otra. Mira una prueba justa.',
    r: 'En tu cuaderno no están los tres tramos con la misma altura y la misma carga. Mira una prueba justa.',
  })[p.meta],
  bien: () => 'La energía que traía al salir se reparte: una parte para subir y otra que el roce vuelve calor.',
  fallo: RAMPA.fallo,
  aparato: RAMPA.aparato,
});
;
//#archivo js/games/lab-reactivo.js
// Laboratorio «Reactivo límite» (spec 2026-11-30-laboratorios-virtuales-design): en un reactor se ponen los moles de dos
// reactivos con un deslizador cada uno y se hacen reaccionar; arriba quedan los productos y abajo lo que sobra. Cada
// molécula dibujada vale 1 mol. En la última misión se preparan los moles para pedir unos gramos de producto, se marcan y la
// reacción se ve al comprobar.
// Estado: { ensayos: [{ r, a, b }] o [{ a, b }], concluye }. params: { meta: 'limite' | 'exceso' | 'masa' | 'armar',
// ini: { r, a, b }, frase, ops, va } y en 'armar' { gramos, sobra }. Va después de lab-kit.js.
const REACTOR = (() => {
  // Cada molécula: fórmula, coeficiente en la receta, gramos por mol y sus átomos dibujados [símbolo, x, y, radio].
  const mol = (f, n, M, at) => ({ f, n, M, at });
  // Un mismo átomo mide lo mismo en todas las moléculas: al reaccionar solo se reacomodan.
  const O2 = [['O', -4.5, 0, 5.5], ['O', 4.5, 0, 5.5]], H2 = [['H', -3.5, 0, 4], ['H', 3.5, 0, 4]];
  const RX = {
    no: { A: mol('NO', 2, 30, [['N', -4.5, 0, 6], ['O', 4.5, 0, 5.5]]), B: mol('O₂', 1, 32, O2),
      P: mol('NO₂', 2, 46, [['O', -7, 4, 5.5], ['O', 7, 4, 5.5], ['N', 0, -3, 6]]) },
    hcl: { A: mol('H₂', 1, 2, H2), B: mol('Cl₂', 1, 71, [['Cl', -5.5, 0, 7.5], ['Cl', 5.5, 0, 7.5]]),
      P: mol('HCl', 2, 36.5, [['Cl', -3, 0, 7.5], ['H', 7, 0, 4]]) },
    met: { A: mol('CO', 1, 28, [['C', -4.5, 0, 6], ['O', 4.5, 0, 5.5]]), B: mol('H₂', 2, 2, H2),
      P: mol('CH₃OH', 1, 32, [['H', -5, -8, 4], ['H', -11.5, 2.5, 4], ['H', -4, 8, 4], ['C', -4, 0, 6], ['O', 5.5, 0, 5.5], ['H', 11, -6, 4]]) },
    so3: { A: { ...mol('SO₂', 2, 64, [['O', -8, 5, 5.5], ['O', 8, 5, 5.5], ['S', 0, -2, 7]]), nombre: 'dióxido de azufre' },
      B: { ...mol('O₂', 1, 32, O2), nombre: 'oxígeno' },
      P: { ...mol('SO₃', 2, 80, [['O', 0, -9, 5.5], ['O', -8, 5, 5.5], ['O', 8, 5, 5.5], ['S', 0, 0, 7]]), nombre: 'trióxido de azufre' } },
  };
  // Moles de cada reactivo: desde lo que pide la receta (así cada ensayo es una reacción) hasta 10. El de coeficiente 2 va
  // de 2 en 2, para que nunca quede media receta.
  const MAX = 10;

  // Cuántas veces se completa la receta, cuánto producto sale y cuánto sobra de cada reactivo (en moles).
  function reacciona({ r, a, b }) {
    const { A, B, P } = RX[r], veces = Math.min(Math.floor(a / A.n), Math.floor(b / B.n));
    return { veces, p: veces * P.n, sa: a - veces * A.n, sb: b - veces * B.n };
  }
  function masa(e) {
    const { A, B, P } = RX[e.r], s = reacciona(e);
    return { antes: e.a * A.M + e.b * B.M, producto: s.p * P.M, sobra: s.sa * A.M + s.sb * B.M };
  }
  const queSobra = (e, unidad = '') => {
    const { A, B } = RX[e.r], { sa, sb } = reacciona(e), n = sa || sb;
    return n ? `sobra${n > 1 ? 'n' : ''} ${n}${unidad} de ${sa ? A.f : B.f}` : 'no sobra nada';
  };

  // Qué ensayos sostienen la conclusión de cada misión. Devuelve sus posiciones, o null.
  function grupo(ensayos, p) {
    const lista = ensayos.map((e, i) => ({ e, i, s: reacciona({ r: p.ini.r, ...e }) }));
    const clave = o => `${o.e.a}|${o.e.b}`, ordena = os => os.map(o => o.i).sort((x, y) => x - y);
    if (p.meta === 'exceso') {   // el mismo H₂ y tres cantidades de Cl₂, las tres sobrando
      const van = lista.filter(o => o.e.a && o.s.sb), g = LAB.justa(van.map(o => o.e), 'b', ['a', 'b']);
      return g && g.map(k => van[k].i);
    }
    if (p.meta === 'limite') {   // una donde sobra el primero y otra donde sobra el segundo habiendo puesto menos de él
      const van = lista.filter(o => o.e.a && o.e.b);
      const x = van.findLast(o => o.s.sa), y = van.findLast(o => o.s.sb && o.e.b < o.e.a);
      const z = x && y && van.findLast(o => clave(o) !== clave(x) && clave(o) !== clave(y));
      return z ? ordena([x, y, z]) : null;
    }
    const van = [...new Map(lista.filter(o => o.s.veces).map(o => [clave(o), o])).values()];   // 'masa': tres que reaccionen
    const x = van.findLast(o => o.s.sa || o.s.sb), otras = van.filter(o => o !== x).slice(-2);
    return x && otras.length === 2 ? ordena([x, ...otras]) : null;
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => {
    const x = { r: p.ini.r, ...e }, s = reacciona(x);
    return s.p * RX[x.r].P.M === p.gramos && s.sb === p.sobra;
  };
  function buena(p) {
    const { A, B, P } = RX[p.ini.r], veces = p.gramos / (P.M * P.n);
    return { a: veces * A.n, b: veces * B.n + p.sobra };
  }
  function solucion(p) {
    if (!p.ops) return { ensayos: [buena(p)], concluye: null };
    const ensayos = {
      limite: [[4, 1], [6, 5], [8, 8]], exceso: [[4, 6], [4, 8], [4, 10]], masa: [[3, 8], [2, 4], [5, 6]],
    }[p.meta].map(([a, b]) => ({ r: p.ini.r, a, b }));
    return { ensayos, concluye: p.va };
  }
  function texto(p) {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const { A, B, P } = RX[p.ini.r], { a, b } = buena(p);   // con nombres: una fórmula suelta volvería TeX toda la frase
    return `Hay que poner ${a} mol de ${A.nombre} y ${b} de ${B.nombre}: salen ${p.gramos} gramos de ${P.nombre} y sobran ${p.sobra} mol de ${B.nombre}.`;
  }

  // Qué sale de lo que se marcó.
  function fallo(ensayos, p) {
    const { a, b } = ensayos[ensayos.length - 1], x = { r: p.ini.r, a, b }, { A, B, P } = RX[x.r], s = reacciona(x);
    const con = `Con ${a} mol de ${A.f} y ${b} de ${B.f}`;
    const que = s.p ? `${con} salen ${s.p * P.M} g de ${P.f} y ${queSobra(x, ' mol')}.` : `${con} no sale ${P.f}: no alcanza para la receta ni una vez.`;
    return `${que} Mira la preparación que sí cumple.`;
  }

  // Qué decir cuando la prueba sirve: solo la misión del que sobra cambia una sola cosa.
  const acierto = p => ({
    exceso: 'Tus ensayos marcados cambian solo el Cl₂ y sostienen la conclusión.',
    limite: 'Tus ensayos marcados sostienen la conclusión: se agotó el que alcanzaba para menos, no el que tenía menos moles.',
    masa: 'Tus ensayos marcados sostienen la conclusión: la masa de antes y la de después coinciden en todos.',
  })[p.meta];

  const columnas = p => {
    const { A, B, P } = RX[p.ini.r], enMol = f => `${f}<small>mol</small>`;
    if (p.meta === 'masa') return ['antes', 'producto', 'sobra', 'después'];
    if (p.meta === 'armar') return [enMol(A.f), enMol(B.f)];
    return [enMol(A.f), enMol(B.f), enMol(P.f), 'sobra'];
  };
  const celdas = (ensayos, i, p) => {
    const e = { r: p.ini.r, ...ensayos[i] }, { A, B } = RX[e.r], s = reacciona(e);
    if (p.meta === 'armar') return [`<b>${e.a}</b>`, `<b>${e.b}</b>`];
    if (p.meta === 'masa') { const m = masa(e); return [`<b>${m.antes} g</b>`, `${m.producto} g`, `${m.sobra} g`, `<b>${m.producto + m.sobra} g</b>`]; }
    return [`${e.a}`, `${e.b}`, `<b>${s.p}</b>`, s.sa ? `${s.sa} ${A.f}` : s.sb ? `${s.sb} ${B.f}` : 'nada'];
  };
  // Solo la misión del que sobra tiene gráfica: el producto contra el Cl₂, con el H₂ de la prueba (o el del último ensayo).
  function grafica(ensayos, p) {
    if (p.meta !== 'exceso') return null;
    const g = grupo(ensayos, p), ref = ensayos[g ? g[0] : ensayos.length - 1];
    const puntos = ensayos.map((e, i) => ({ e, i })).filter(({ e }) => e.a === ref.a)
      .map(({ e, i }) => ({ x: e.b, y: reacciona(e).p, t: `${reacciona(e).p}`, i }));
    return { xs: [0, 2, 4, 6, 8, 10].map(v => [v, v === 10 ? '10 Cl₂' : `${v}`]), ymax: 20, puntos,
      et: ref ? `HCl que sale (mol) · con ${ref.a} mol de H₂` : 'HCl que sale (mol) según el Cl₂' };
  }

  // El aparato: el reactor, un deslizador de moles por reactivo y el botón que los hace reaccionar.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 372, X0 = 108, X1 = 232, DUR = 1200;
    const MARCA = p.meta === 'armar', MASA = p.meta === 'masa';
    const { A, B, P } = RX[p.ini.r], de = { a: A, b: B };
    let act = { ...p.ini }, fase = 'antes', k = 0, marcha = null, marcado = null;
    const aqui = () => ({ r: p.ini.r, a: act.a, b: act.b });
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Reactor y moles de cada reactivo"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    const XN = (c, v) => X0 + (v - de[c].n) / (MAX - de[c].n) * (X1 - X0);   // el riel va de lo que pide la receta a 10
    const boton = (cls, x, y, signo, rot) => `<g class="${cls}" role="button" tabindex="0" aria-label="${rot}"><rect class="lab-toque" x="${x - 26}" y="${y - 23}" width="52" height="46"/>
      <rect class="lab-paso" x="${x - 22}" y="${y - 17}" width="44" height="34" rx="17"/><text class="lab-paso-t" x="${x}" y="${y + 7}">${signo}</text></g>`;
    const fila = (c, y) => {
      const m = de[c], marcas = Array.from({ length: MAX / m.n }, (_, i) => XN(c, (i + 1) * m.n))
        .map(x => `<line class="lab-regla" x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}"/>`).join('');
      return `<text class="lab-form" x="6" y="${y + 5}">${m.f}</text>${boton(`lab-menos-${c}`, 72, y, '−', `Quitar moles de ${m.f}`)}
        <g class="lab-n-${c} lab-asa" role="slider" tabindex="0" aria-label="Moles de ${m.f}" aria-valuemin="${m.n}" aria-valuemax="${MAX}">
          <rect class="lab-toque" x="96" y="${y - 22}" width="148" height="44"/><line class="lab-eje-l" x1="${X0}" y1="${y}" x2="${X1}" y2="${y}"/>${marcas}
          <circle class="lab-k-${c} lab-nudo lab-nudo-${c}" cy="${y}" r="10"/></g>
        ${boton(`lab-mas-${c}`, 268, y, '+', `Poner moles de ${m.f}`)}<text class="lab-cuanto lab-v-${c}" x="334" y="${y + 5}"></text>`;
    };
    const receta = m => `${m.n > 1 ? `${m.n} ` : ''}${m.f}`;
    svg.innerHTML = `<text class="lab-que" x="170" y="17">${receta(A)} + ${receta(B)} → ${receta(P)}</text>
      <rect class="lab-reactor" x="8" y="26" width="324" height="152" rx="14"/><g class="lab-titulos"></g><g class="lab-moles"></g>
      <text class="lab-res-t" x="170" y="196"></text><text class="lab-masa-t" x="170" y="217"></text>
      ${fila('a', 250)}${fila('b', 296)}
      <g class="lab-medir" role="button" tabindex="0" aria-label="Hacer reaccionar"><rect class="lab-toque" x="96" y="322" width="148" height="46"/>
        <rect class="lab-boton" x="108" y="328" width="124" height="34" rx="17"/><text class="lab-boton-t" x="170" y="350"></text></g>`;
    const q = s => svg.querySelector(s);
    const pone = (el, o) => { for (const [c, v] of Object.entries(o)) el.setAttribute(c, v); };

    // Sitios: los reactivos en dos mitades; los productos arriba y lo que sobra abajo.
    const antes = (c, i) => [(c === 'a' ? 28 : 192) + (i % 5) * 30, 76 + Math.floor(i / 5) * 40];
    const salida = i => [26 + (i % 10) * 32, 68 + Math.floor(i / 10) * 34];
    const resto = i => [26 + i * 32, 156];
    const dibujo = (m, [x, y], escala = 1, opaco = 1) => `<g class="lab-mol" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${escala.toFixed(2)})" opacity="${opaco.toFixed(2)}">${
      m.at.map(([s, dx, dy, r]) => `<circle class="lab-at ${s}" cx="${dx}" cy="${dy}" r="${r}"/>`).join('')}</g>`;
    const entre = (u, [x, y], [x2, y2]) => [x + (x2 - x) * u, y + (y2 - y) * u];
    const varios = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    function moleculas(s) {
      if (fase === 'antes') return `<line class="lab-div" x1="170" y1="56" x2="170" y2="166"/>${['a', 'b'].map(c => varios(act[c], i => dibujo(de[c], antes(c, i)))).join('')}`;
      const u = fase === 'despues' ? 1 : k, centro = [170, 100];
      // Primera mitad: lo que se gasta se junta en el centro. Segunda: de ahí salen los productos. Lo que sobra baja.
      const gasta = Math.min(1, u * 2), sale = Math.max(0, u * 2 - 1);
      return ['a', 'b'].map(c => {
        const sobra = c === 'a' ? s.sa : s.sb, usa = act[c] - sobra;
        return (gasta < 1 ? varios(usa, i => dibujo(de[c], entre(gasta, antes(c, i), centro), 1 - 0.6 * gasta, 1 - gasta)) : '')
          + varios(sobra, i => dibujo(de[c], entre(u, antes(c, usa + i), resto(i))));
      }).join('') + (sale > 0 ? varios(s.p, i => dibujo(P, entre(sale, centro, salida(i)), 0.4 + 0.6 * sale, sale)) : '');
    }
    function dibuja() {
      const e = aqui(), s = reacciona(e), fin = fase === 'despues';
      q('.lab-titulos').innerHTML = fase === 'antes'
        ? `<text class="lab-lb" x="88" y="46">${act.a} mol de ${A.f}</text><text class="lab-lb" x="252" y="46">${act.b} mol de ${B.f}</text>`
        : fin ? `<text class="lab-lb" x="170" y="44">${s.p ? 'producto' : 'sin producto'}</text><text class="lab-lb" x="170" y="132">${s.sa || s.sb ? 'sobra' : 'no sobra nada'}</text>` : '';
      q('.lab-moles').innerHTML = moleculas(s);
      q('.lab-res-t').textContent = fin ? `${s.p ? `salen ${s.p} mol de ${P.f}` : `no sale ${P.f}`} · ${queSobra(e)}` : '';
      const m = masa(e);
      q('.lab-masa-t').textContent = !MASA ? '' : fin ? `dentro: ${m.producto} g + ${m.sobra} g = ${m.antes} g` : `dentro: ${m.antes} g`;
      for (const c of ['a', 'b']) {
        pone(q(`.lab-n-${c}`), { 'aria-valuenow': act[c], 'aria-valuetext': `${act[c]} mol de ${de[c].f}` });
        pone(q(`.lab-k-${c}`), { cx: XN(c, act[c]) });
        q(`.lab-v-${c}`).textContent = `${act[c]}`;
      }
      q('.lab-boton-t').textContent = MARCA ? 'Marcar' : fin ? 'Volver' : 'Reaccionar';
      pone(q('.lab-medir'), { 'data-fase': fase, 'aria-label': MARCA ? 'Marcar esos moles como respuesta' : fin ? 'Volver a los reactivos' : 'Hacer reaccionar' });
    }
    const quieto = () => typeof requestAnimationFrame !== 'function' || (typeof xpStill === 'function' && xpStill());
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function llegaYa() { const fin = marcha?.fin; detiene(); fin?.(); }
    // La reacción; `fin` corre cuando termina (o de una vez, sin animación).
    function corre(fin) {
      detiene(); fase = 'reaccionando'; k = 0;
      if (quieto()) return fin();
      let t0 = null;
      marcha = { id: 0, fin };
      const cuadro = t => {
        if (!marcha) return;
        t0 ??= t; k = Math.min(1, (t - t0) / DUR);
        if (k >= 1) return llegaYa();
        dibuja();
        marcha.id = requestAnimationFrame(cuadro);
      };
      marcha.id = requestAnimationFrame(cuadro);
      dibuja();
    }
    const para = () => { fase = 'despues'; dibuja(); };
    function marca() {
      marcado = { a: act.a, b: act.b };
      const ensayos = anota({ ...marcado });
      XS.tick(ensayos.length);
      nota(`Marcado: ${act.a} mol de ${A.f} y ${act.b} de ${B.f}. Cuando estés seguro, toca «Comprobar».`);
    }
    // El botón: hacer reaccionar, terminar ya, volver a los reactivos o marcar.
    function lanza() {
      if (ui.locked) return;
      if (marcha) return llegaYa();
      if (MARCA) return marca();
      if (fase === 'despues') { fase = 'antes'; XS.tick(1); return dibuja(); }
      const e = aqui();
      corre(() => {
        para();
        const ensayos = anota(e);
        XS.tick(ensayos.length);
        const s = reacciona(e);
        nota(`Anotado: con ${e.a} mol de ${A.f} y ${e.b} de ${B.f} ${s.p ? `salen ${s.p} de ${P.f}` : `no sale ${P.f}`} y ${queSobra(e)}.`);
      });
    }
    ui.limpia(detiene);
    function cambia(o) {
      if (ui.locked || Object.entries(o).every(([c, v]) => act[c] === v)) return false;
      if (marcha) nota('Cambiaste algo antes de que terminara: ese ensayo no se anotó.');
      detiene(); fase = 'antes';
      act = { ...act, ...o }; dibuja();
      return true;
    }
    const ponN = (c, v) => {   // la cantidad permitida más cercana
      const n = Math.max(de[c].n, Math.min(MAX, Math.round(v / de[c].n) * de[c].n));
      if (cambia({ [c]: n })) XS.tick(n);
    };
    // Un botón del dibujo actúa al soltar un toque quieto: apoyar el dedo para desplazar la página no hace nada.
    const quietoY = (sel, haz) => ({ sel, suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) haz(); },
      tecla: t => { if (t !== 'Enter' && t !== ' ') return false; haz(); return true; } });
    const deX = (c, x) => de[c].n + (x - X0) / (X1 - X0) * (MAX - de[c].n);
    const deslizador = c => {
      let habia = 0;
      return { sel: `.lab-n-${c}`, arrastra: true,
        abajo: () => { habia = act[c]; return true; },
        mueve: ([x]) => ponN(c, deX(c, x)),
        suelta: ([x], _, cancelado) => ponN(c, cancelado ? habia : deX(c, x)),
        tecla: t => {
          const v = { ArrowUp: act[c] + de[c].n, ArrowRight: act[c] + de[c].n, ArrowDown: act[c] - de[c].n, ArrowLeft: act[c] - de[c].n, Home: de[c].n, End: MAX }[t];
          if (v != null) ponN(c, v);
          return v != null;
        } };
    };
    LAB.asas(svg, ui, W, H, [
      ...['a', 'b'].flatMap(c => [deslizador(c), quietoY(`.lab-menos-${c}`, () => ponN(c, act[c] - de[c].n)), quietoY(`.lab-mas-${c}`, () => ponN(c, act[c] + de[c].n))]),
      quietoY('.lab-medir', lanza),
    ]);
    dibuja();

    // La reacción de un ensayo, sin anotarla.
    function muestra(e) { detiene(); act = { ...act, a: e.a, b: e.b }; corre(para); }
    return {
      pon(ensayos, i) { muestra(ensayos[i]); },
      limpia() { detiene(); fase = 'antes'; marcado = null; dibuja(); },
      cierra() {
        if (MARCA && marcado) muestra(marcado);   // al comprobar, reacciona lo que se marcó
        else { detiene(); fase = 'antes'; dibuja(); }
        svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
      },
    };
  }

  return { RX, MAX, reacciona, masa, grupo, justa, cumple, solucion, texto, fallo, acierto, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-reactivo', {
  justa: REACTOR.grupo,
  cumple: REACTOR.cumple,
  solucion: REACTOR.solucion,
  texto: REACTOR.texto,
  columnas: REACTOR.columnas,
  celdas: REACTOR.celdas,
  grafica: REACTOR.grafica,
  injusta: p => ({
    limite: 'En tu cuaderno faltan tres reacciones distintas, con una en que sobre NO y otra en que sobre O₂ habiendo puesto menos O₂ que NO. Mira unas que sí sirven.',
    exceso: 'En tu cuaderno no hay tres cantidades de Cl₂ con el mismo H₂ y en las que sobre Cl₂. Mira unas que sí sirven.',
    masa: 'En tu cuaderno faltan tres reacciones distintas, con sobrante en alguna. Mira unas que sí sirven.',
  })[p.meta],
  bien: () => 'Primero la receta en moles: de ahí sale cuánto producto se forma y cuánto sobra.',
  fallo: REACTOR.fallo,
  acierto: REACTOR.acierto,
  aparato: REACTOR.aparato,
});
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
//#archivo js/games/pendiente-tacto.js
// Preicfes · Matemáticas · «Pendiente como razón de cambio» (icf-ma-lineal-1) con manipulación directa (spec
// 2026-12-03-ma-interactiva). Motivo de la lección: lo que pasa de verdad (un tanque, una vela, una calle) va a la izquierda y
// su gráfica a la derecha, a la misma altura: mover una mueve la otra. Armazones en tacto-kit.js. Nada dice el resultado
// mientras se responde: los números que faltan salen al comprobar.
const PEND = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  // Plano de 0 a p.xm y de 0 a p.ym. `geo` dice dónde va: ancho completo o a la derecha de la escena.
  const geo = (p, x0 = 52, w = 256, y0 = 178, h = 130) => ({ x0, w, y0, h, X: x => x0 + x / p.xm * w, Y: y => y0 - y / p.ym * h, de: py => (y0 - py) / h * p.ym });
  const duo = p => geo(p, 138, 184);
  const plano = (K, p, g) => {
    const sx = p.sx || 1, sy = p.sy || 1, salta = p.ym / sy > 8 ? 2 : 1;
    let s = '';
    for (let x = 0; x <= p.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 16, N(x), 's tm');
    for (let y = 0; y <= p.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y && Math.round(y / sy) % salta === 0 ? K.t(g.x0 - 6, g.Y(y) + 4, N(y), 's tm', 'end') : '');
    return s + K.t(g.x0 + g.w, g.y0 + 32, p.ex || 'x', 's tm', 'end') + K.t(g.x0 - 4, g.y0 - g.h - 9, p.ey || 'y', 's tm', 'start');
  };
  const pt = (K, g, x, y, cls = 'fG', r = 5) => K.c(g.X(x), g.Y(y), r, cls);
  const seg = (K, g, pts, cls) => K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), cls);
  // Tanque a la izquierda, con la misma escala vertical de la gráfica. `entra`: litros por minuto (negativo: sale).
  const tanque = (K, g, p, de, a, entra) => {
    const y1 = g.Y(Math.max(de, a)), y0 = g.Y(Math.min(de, a)), tope = g.Y(p.ym) - 8;
    let s = K.r(24, g.Y(Math.min(de, a)), 64, g.y0 - g.Y(Math.min(de, a)), 'ag', 0);
    if (a > de) s += K.r(24, y1, 64, y0 - y1, 'ag2', 0);
    if (a < de) s += K.r(24, y1, 64, y0 - y1, 'fn d', 0);
    s += K.pl([[24, tope], [24, g.y0], [88, g.y0], [88, tope]], 'gr');
    s += K.r(40, tope - 24, 32, 9, 'fz', 3) + K.r(51, tope - 16, 10, 8, 'fz', 2);   // la llave
    const w = lim(Math.abs(entra) * 1.5, 0, 9);
    if (entra > 0) s += `<line class="xl la xv-fluye" x1="56" y1="${K.n(tope - 8)}" x2="56" y2="${K.n(g.Y(a))}" style="stroke-width:${K.n(1.5 + w)}"/>`;
    if (entra < 0) s += `<line class="xl la xv-fluye" x1="56" y1="${g.y0 + 2}" x2="56" y2="${g.y0 + 30}" style="stroke-width:${K.n(1.5 + w)}"/>`;
    return s;
  };
  const enlace = (K, g, y, x) => K.l(90, g.Y(y), g.X(x), g.Y(y), 'la d');

  // 1 · La escalera de pasos iguales: el primer escalón se arrastra y los demás lo copian.
  XG.tacto('escalera-unidad', {
    ini: () => ({ h: 0 }), alto: () => 222, pie: 'Arrastra el primer escalón: los demás lo copian.',
    asas: p => { const g = geo(p), n = p.b[0] - p.a[0]; return [{ k: 'h', min: -p.ym, max: p.ym, paso: p.paso || 1, cara: XG.asa.v, en: v => [g.X(p.a[0] + 1), g.Y(p.a[1] + v.h)], de: (x, y) => g.de(y) - p.a[1], limita: v => p.a[1] + n * v.h >= 0 && p.a[1] + n * v.h <= p.ym }]; },
    ok: (v, p) => Math.abs(p.a[1] + (p.b[0] - p.a[0]) * v.h - p.b[1]) < 1e-9,
    sol: p => ({ h: (p.b[1] - p.a[1]) / (p.b[0] - p.a[0]) }), texto: p => `${N((p.b[1] - p.a[1]) / (p.b[0] - p.a[0]))} por cada 1`,
    vivo: (v, p) => `$${p.b[0] - p.a[0]}$ escalones iguales`,
    dib(v, K, p, f) {
      const g = geo(p), [ax, ay] = p.a, [bx, by] = p.b, n = bx - ax, st = [[ax, ay]];
      for (let i = 1; i <= n; i++) st.push([ax + i, ay + (i - 1) * v.h], [ax + i, ay + i * v.h]);
      return plano(K, p, g) + K.f(f, seg(K, g, [p.a, p.b], 'lg gr')) + seg(K, g, st, 'la gr') + pt(K, g, ax, ay) + pt(K, g, bx, by)
        + K.t(g.X(ax) - 9, g.Y(ay) + 4, `(${N(ax)}, ${N(ay)})`, 's tg', 'end') + K.t(g.X(bx) + 4, g.Y(by) - 10, `(${N(bx)}, ${N(by)})`, 's tg')
        + K.f(f, K.t(g.X(ax + 0.5), g.Y(Math.min(ay, ay + v.h)) + 16, `${v.h < 0 ? '' : '+'}${N(v.h)}`, 'ta'));
    },
    aviso: (v, p) => { const n = p.b[0] - p.a[0]; return `Con escalones de ${N(v.h)}, en ${n} pasos cambia ${N(n * v.h)}; del primer punto al segundo cambia ${N(p.b[1] - p.a[1])}.`; },
    bien: (v, p) => `${N(p.b[1] - p.a[1])} repartido en ${p.b[0] - p.a[0]} pasos: ${N(v.h)} por cada 1.`,
    lee: (v, p) => `$\\dfrac{${p.b[1]} - ${p.a[1]}}{${p.b[0]} - ${p.a[0]}} = ${N((p.b[1] - p.a[1]) / (p.b[0] - p.a[0])).replace('−', '-')}$`,
  });

  // 2 · La historia de un paseo: tres puntos de una gráfica quebrada. Al comprobar, la persona recorre lo que quedó dibujado.
  const donde = (p, v, t) => { const xs = [0, ...p.xs], ys = [0, v.y0, v.y1, v.y2]; for (let i = 1; i < xs.length; i++) if (t <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (t - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys.at(-1); };
  XG.tacto('historia-quebrada', {
    ini: () => ({ y0: 0, y1: 0, y2: 0 }), alto: () => 222, ms: 2600, pie: 'Arrastra los tres puntos hasta contar la historia.',
    asas: p => { const g = duo(p); return [0, 1, 2].map(i => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(p.xs[i]), g.Y(v[`y${i}`])], de: (x, y) => g.de(y) })); },
    ok: (v, p) => p.meta.every((m, i) => v[`y${i}`] === m), sol: p => ({ y0: p.meta[0], y1: p.meta[1], y2: p.meta[2] }),
    texto: p => p.meta.map((m, i) => `(${p.xs[i]}, ${m})`).join(', '),
    dib(v, K, p, f) {
      const g = duo(p), ys = [v.y0, v.y1, v.y2], pos = f ? donde(p, v, f * p.xm) : 0, lejos = Math.max(...ys);
      let s = plano(K, p, g) + seg(K, g, [[0, 0], ...p.xs.map((x, i) => [x, ys[i]])], 'la gr');
      s += K.l(56, g.y0, 56, g.Y(p.ym), 'lm') + K.p([[44, g.y0 + 14], [44, g.y0 + 2], [56, g.y0 - 8], [68, g.y0 + 2], [68, g.y0 + 14]], 'fg') + K.t(56, g.y0 + 30, 'casa', 's tm');
      for (let y = 1; y <= p.ym; y++) s += K.l(51, g.Y(y), 61, g.Y(y), 'lm');
      if (!f && lejos > 0) s += K.l(56, g.Y(lejos), 74, g.Y(lejos) - 6, 'la') + K.p([[74, g.Y(lejos) - 12], [86, g.Y(lejos) - 8], [74, g.Y(lejos) - 2]], 'fA');
      s += K.c(56, g.Y(pos), 8, 'fA');
      if (f) s += enlace(K, g, pos, f * p.xm) + pt(K, g, f * p.xm, pos, 'fG', 4.5);
      return s;
    },
    aviso: (v, p) => p.mira[p.meta.findIndex((m, i) => v[`y${i}`] !== m)], bien: (v, p) => p.ok,
  });

  // 3 · La vela: se baja la llama y el punto de la gráfica baja con ella.
  const llama = (x, y) => `<path class="xf fF" d="M${x} ${y - 16} C${x + 10} ${y - 5} ${x + 8} ${y + 5} ${x} ${y + 5} C${x - 8} ${y + 5} ${x - 10} ${y - 5} ${x} ${y - 16} Z"/><circle class="xf fG sn" cx="${x}" cy="${y - 1}" r="3.2"/>`;
  XG.tacto('derrite-vela', {
    ini: p => ({ y: p.b }), alto: () => 222, pie: 'Arrastra la llama: la vela se gasta.',
    asas: p => { const g = duo(p); return [{ k: 'y', min: 0, max: p.b, paso: 1, r: 16, cara: llama, en: v => [56, g.Y(v.y) - 8], de: (x, y) => g.de(y + 8) }]; },
    ok: (v, p) => v.y === p.b + p.m * p.x, sol: p => ({ y: p.b + p.m * p.x }), texto: p => `${N(p.b + p.m * p.x)} ${p.ey}`,
    dib(v, K, p, f) {
      const g = duo(p);
      let s = plano(K, p, g) + K.l(g.X(p.x), g.y0, g.X(p.x), g.y0 - g.h, 'lg d') + seg(K, g, [[0, p.b], [p.x, v.y]], 'la gr') + pt(K, g, 0, p.b);
      s += K.r(44, g.Y(p.b), 24, g.y0 - g.Y(p.b), 'fn d', 4) + K.r(44, g.Y(v.y), 24, g.y0 - g.Y(v.y), 'fg', 4) + K.l(56, g.Y(v.y), 56, g.Y(v.y) - 6) + K.l(30, g.y0, 82, g.y0, 'gr');
      s += enlace(K, g, v.y, p.x) + pt(K, g, p.x, v.y, 'fA', 6);
      for (let i = 1; i < p.x; i++) s += K.f(f, pt(K, g, i, p.b + (v.y - p.b) / p.x * i, 'fG', 3.5));
      return s + K.f(f, K.t(g.X(p.x) + 8, g.Y(v.y) - 8, `${N(v.y)}`, 'ta', 'start'));
    },
    aviso: (v, p) => `Quedó en ${N(v.y)}: en ${p.x} ${p.ex} bajaría ${N(p.b - v.y)}, o sea ${N((p.b - v.y) / p.x)} cada una.`,
    bien: (v, p) => `Baja ${N(-p.m)} cada una: en ${p.x} ${p.ex} baja ${N(-p.m * p.x)} y quedan ${N(v.y)}.`,
    lee: (v, p) => `$${p.b} - ${N(-p.m)} \\cdot ${p.x} = ${p.b + p.m * p.x}$`,
  });

  // 4 · Los puntos que faltan: lo que vale en 0 y lo que vale al final, con tres puntos a la vista.
  XG.tacto('prolonga-recta', {
    ini: () => ({ a: 0, e: 0 }), alto: () => 222, pie: 'Arrastra los dos puntos que faltan.',
    asas: p => { const g = geo(p); return [{ k: 'a', min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.a)], de: (x, y) => g.de(y) }, { k: 'e', min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.de(y) }]; },
    ok: (v, p) => v.a === p.meta[0] && v.e === p.meta[1], sol: p => ({ a: p.meta[0], e: p.meta[1] }), texto: p => `(0, ${p.meta[0]}) y (${p.xm}, ${p.meta[1]})`,
    dib(v, K, p, f) {
      const g = geo(p);
      return plano(K, p, g) + K.f(f, seg(K, g, [[0, v.a], [p.xm, v.e]], 'la gr')) + p.q.map(([x, y]) => pt(K, g, x, y) + K.t(g.X(x), g.Y(y) - 10, N(y), 's tg')).join('')
        + K.t(g.X(0) + 20, g.Y(v.a) + (v.a > p.ym * 0.8 ? 16 : -8), N(v.a), 'ta', 'start') + K.t(g.X(p.xm) - 20, g.Y(v.e) + (v.e > p.ym * 0.8 ? 16 : -8), N(v.e), 'ta', 'end');
    },
    aviso: (v, p) => (v.a !== p.meta[0] ? `Pusiste ${N(v.a)} en 0: desde el primer punto devuélvete lo mismo que sube cada vez.` : `Pusiste ${N(v.e)} en ${p.xm}: desde el último punto avanza lo mismo que sube cada vez.`),
    bien: (v, p) => p.ok,
  });

  // 5 · La llave: se arrastra el final de la recta y el tanque se llena hasta ahí.
  XG.tacto('llave-caudal', {
    ini: p => ({ e: p.b }), alto: () => 222, pie: 'Arrastra el final de la recta: el tanque la sigue.',
    asas: p => { const g = duo(p); return [{ k: 'e', min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.de(y) }]; },
    ok: (v, p) => v.e === p.b + p.m * p.xm, sol: p => ({ e: p.b + p.m * p.xm }), texto: p => `llega a ${N(p.b + p.m * p.xm)}`,
    dib(v, K, p, f) {
      const g = duo(p), m = (v.e - p.b) / p.xm;
      return plano(K, p, g) + tanque(K, g, p, p.b, v.e, m) + enlace(K, g, v.e, p.xm) + seg(K, g, [[0, p.b], [p.xm, v.e]], 'la gr') + pt(K, g, 0, p.b)
        + K.f(f, seg(K, g, [[0, p.b], [1, p.b], [1, p.b + m]], 'lg gr') + K.t(g.X(1) + 6, g.Y(p.b + m / 2) + 4, `${N(m)} por minuto`, 's tg', 'start'));
    },
    aviso: (v, p) => `Así el tanque pasa de ${N(p.b)} a ${N(v.e)} en ${p.xm} minutos: ${N((v.e - p.b) / p.xm)} por minuto.`,
    bien: (v, p) => `${N(p.m)} por minuto en ${p.xm} minutos son ${N(p.m * p.xm)}: de ${N(p.b)} llega a ${N(v.e)}.`,
    lee: (v, p) => `$${p.b} + ${p.m} \\cdot ${p.xm} = ${p.b + p.m * p.xm}$`,
  });

  // 6 · Dos escalas: la misma pendiente se ve distinta. Cada recta sale de (0, 0) y se arrastra su final.
  XG.tacto('misma-pendiente', {
    ini: () => ({ a: 0, c: 0 }), alto: () => 212, pie: 'Arrastra el final de cada recta.',
    asas: p => [['a', p.a, 44], ['c', p.c, 208]].map(([k, q, x0]) => { const g = geo({ ...q, xm: p.xm }, x0, 112, 168, 120); return { k, min: 0, max: q.ym, paso: q.paso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v[k])], de: (x, y) => g.de(y) }; }),
    ok: (v, p) => v.a === p.m * p.xm && v.c === p.m * p.xm, sol: p => ({ a: p.m * p.xm, c: p.m * p.xm }), texto: p => `las dos llegan a ${N(p.m * p.xm)}`,
    dib(v, K, p, f) {
      return [['a', p.a, 44], ['c', p.c, 208]].map(([k, q, x0]) => {
        const pp = { ...q, xm: p.xm, ex: p.ex, ey: p.ey }, g = geo(pp, x0, 112, 168, 120);
        return plano(K, pp, g) + seg(K, g, [[0, 0], [p.xm, v[k]]], 'la gr') + pt(K, g, 0, 0) + K.f(f, K.t(g.x0 + 56, 22, `${N(v[k])} ÷ ${p.xm} = ${N(v[k] / p.xm)}`, 's ta'));
      }).join('');
    },
    aviso: (v, p) => `A la izquierda sube ${N(v.a / p.xm)} por cada 1 y a la derecha, ${N(v.c / p.xm)}: lee los números de cada eje.`,
    bien: (v, p) => `Las dos suben ${N(p.m * p.xm)} en ${p.xm}: ${N(p.m)} por cada 1, aunque se vean distintas.`,
  });

  // 7 · En movimiento: se apunta la recta con lo que cambia en 2 y, al soltar, sale. El tanque se llena con ella.
  const AP = 2;   // el asa va en x = 2
  XG.suelta('lanza-recta', {
    alto: 222, ms: 1700, pie: 'Apunta la recta y suelta: debe pasar por la estrella.',
    asa: (t, p) => { const g = duo(p); return { min: Math.ceil(-t.b / AP * 2) / 2, max: Math.floor((p.ym - t.b) / AP * 2) / 2, paso: 0.5, ini: 0, cara: XG.asa.v, en: m => [g.X(AP), g.Y(t.b + AP * m)], de: (px, py) => (g.de(py) - t.b) / AP }; },
    meta: t => (t.y - t.b) / t.x,
    dib(t, m, K, p, f) {
      const g = duo(p), tope = m > 0 ? (p.ym - t.b) / m : m < 0 ? -t.b / m : p.xm, xe = Math.min(f * p.xm, tope), ye = t.b + m * xe, da = f >= 1 && Math.abs(t.b + m * t.x - t.y) < 1e-9;
      let s = plano(K, p, g) + tanque(K, g, p, t.b, f ? ye : t.b, f > 0 && f < 1 && xe < tope ? m : 0);
      s += `<circle class="xf fn xv-late" cx="${K.n(g.X(t.x))}" cy="${K.n(g.Y(t.y))}" r="11" style="stroke:var(--gold)"/>` + pt(K, g, t.x, t.y, da ? 'fo' : 'fG', 6);
      if (f) s += seg(K, g, [[0, t.b], [xe, ye]], 'la gr') + enlace(K, g, ye, xe) + pt(K, g, xe, ye, 'fA', 4.5);
      else s += K.ar(g.X(0), g.Y(t.b), g.X(AP), g.Y(t.b + AP * m), 'la gr') + K.l(g.X(AP), g.Y(t.b), g.X(AP), g.Y(t.b + AP * m), 'lg d') + K.l(g.X(0), g.Y(t.b), g.X(AP), g.Y(t.b), 'lg d');
      return s + pt(K, g, 0, t.b);
    },
    falla: (t, m, p) => { const y = t.b + m * t.x; return y > p.ym ? `Con ${N(m)} por minuto se rebosa antes del minuto ${t.x}.` : y < 0 ? `Con ${N(m)} por minuto se vacía antes del minuto ${t.x}.` : `Con ${N(m)} por minuto, al minuto ${t.x} hay ${N(y)}, no ${N(t.y)}.`; },
    cuenta: t => `$\\dfrac{${t.y} - ${t.b}}{${t.x}} = ${N((t.y - t.b) / t.x).replace('−', '-')}$ por minuto`,
  });

  return { geo, duo, plano, pt, seg, tanque, enlace, llama, N };
})();
;
//#archivo js/games/pitagoras-tacto.js
// Preicfes · Matemáticas · «Pitágoras» (icf-ma-forma-2) con manipulación directa (spec 2026-12-03-ma-interactiva). Motivo de la
// lección: el plano de un constructor (css: .lesson[data-leccion="icf-ma-forma-2"]): se estiran catetos, se desliza una
// escalera, se gira una tabla, se sube una cumbrera. Los cuadrados se ven y se cuentan; las medidas que faltan salen al comprobar.
const PITA = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const raiz = x => Math.sqrt(Math.max(0, x));
  // Cuadrado de n × n casillas con la esquina de arriba a la izquierda en (x, y).
  const casillas = (K, x, y, n, u, cls) => {
    let s = K.r(x, y, n * u, n * u, cls, 0);
    for (let i = 1; i < n; i++) s += K.l(x + i * u, y, x + i * u, y + n * u, 'lr') + K.l(x, y + i * u, x + n * u, y + i * u, 'lr');
    return s;
  };
  const recto = (K, x, y, sx = 1, sy = -1, r = 9) => K.pl([[x + sx * r, y], [x + sx * r, y + sy * r], [x, y + sy * r]], 'lm');

  // 1 · Los tres cuadrados: se estiran los catetos y los cuadrados crecen con ellos.
  const C1 = { x: 104, y: 186, u: 11 };
  const tres = (K, a, b, f, c2) => {
    const { x, y, u } = C1, A = [x + a * u, y], B = [x, y - b * u], n = [b * u, -a * u];
    let s = casillas(K, x, y, a, u, 'fg') + casillas(K, x - b * u, y - b * u, b, u, 'fa');
    s += K.p([A, B, [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]], 'fo') + K.p([[x, y], A, B], 'fz') + recto(K, x, y);
    const m = [(A[0] + B[0] + n[0]) / 2, (A[1] + B[1] + n[1]) / 2];
    s += K.t(m[0], m[1] + 6, f ? N(a * a + b * b) : '?', 'b');
    s += K.t(x + a * u / 2, y + a * u + 16, `cateto ${a}`, 's tg') + K.t(x - b * u / 2, y + 16, `cateto ${b}`, 's ta');
    if (f && c2) s += K.t(x + a * u / 2, y + a * u / 2 + 5, N(a * a), '') + K.t(x - b * u / 2, y - b * u / 2 + 5, N(b * b), '');
    return s;
  };
  XG.tacto('cuadrados-vivos', {
    ini: () => ({ a: 3, b: 2 }), alto: () => 292, pie: 'Estira los dos catetos: los cuadrados crecen con ellos.',
    asas: () => [{ k: 'a', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [C1.x + v.a * C1.u, C1.y], de: x => (x - C1.x) / C1.u }, { k: 'b', min: 1, max: 8, paso: 1, cara: XG.asa.v, en: v => [C1.x, C1.y - v.b * C1.u], de: (x, y) => (C1.y - y) / C1.u }],
    ok: (v, p) => v.a * v.a + v.b * v.b === p.c2, sol: p => ({ a: p.sol[0], b: p.sol[1] }), texto: p => `catetos ${p.sol[0]} y ${p.sol[1]}`,
    vivo: v => `$${v.a}^2 + ${v.b}^2$`,
    dib: (v, K, p, f) => tres(K, v.a, v.b, f, p.c2),
    aviso: (v, p) => `${v.a * v.a} + ${v.b * v.b} = ${v.a * v.a + v.b * v.b}: el cuadrado grande debía medir ${p.c2}.`,
    bien: (v, p) => `${v.a * v.a} + ${v.b * v.b} = ${p.c2}: la hipotenusa mide la raíz de ${p.c2}${Number.isInteger(raiz(p.c2)) ? `, que es ${raiz(p.c2)}` : `, casi ${N(Math.round(raiz(p.c2) * 10) / 10)}`}.`,
    lee: v => `$${v.a}^2 + ${v.b}^2 = ${v.a * v.a + v.b * v.b}$`,
  });

  // 2 · Llenar el cuadrado grande: ya entró el de un cateto; se estira el otro hasta que lo llene justo.
  XG.tacto('llena-cuadrado', {
    ini: () => ({ x: 1 }), alto: () => 232, pie: 'Estira el cuadrado. Al comprobar, sus casillas se vacían en el grande.',
    asas: p => [{ k: 'x', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [22 + 9 * v.x, 196 - 9 * v.x], de: (x, y) => ((x - 22) + (196 - y)) / 18 }],
    ok: (v, p) => p.a * p.a + v.x * v.x === p.c * p.c, sol: p => ({ x: raiz(p.c * p.c - p.a * p.a) }), texto: p => `lado ${N(raiz(p.c * p.c - p.a * p.a))}`,
    vivo: (v, p) => `$${p.a}^2 + ${v.x}^2$ casillas`,
    dib(v, K, p, f) {
      const c = p.c, u = 130 / c, x0 = 192, y0 = 62, oro = p.a * p.a, fin = oro + v.x * v.x, tot = oro + Math.round(v.x * v.x * f);   // las casillas solo se vacían al comprobar
      let s = casillas(K, 22, 196 - 9 * v.x, v.x, 9, 'fa') + K.t(22, 214, `lado ${v.x}`, 's ta', 'start');
      let g = '', a = '', r = '';
      for (let i = 0; i < tot; i++) {
        const fila = Math.floor(i / c), col = i % c, q = `M${K.n(x0 + col * u + 0.6)} ${K.n(y0 + 130 - (fila + 1) * u + 0.6)}h${K.n(u - 1.2)}v${K.n(u - 1.2)}h${K.n(-(u - 1.2))}z`;
        if (i >= c * c) r += q; else if (i < oro) g += q; else a += q;
      }
      s += `<path class="xf fG sn" d="${g}"/><path class="xf fA sn" d="${a}"/>${r ? `<path class="xf fF sn" d="${r}"/>` : ''}` + K.r(x0, y0, 130, 130, 'fn', 0);
      s += K.t(x0 + 65, 212, `el grande: ${c} × ${c}`, 's tm') + K.t(x0 + 65, 227, `ya entró el del ${p.a}`, 's tg');
      return s + K.f(f, K.t(96, 26, `${oro} + ${v.x * v.x} = ${fin}`, fin === c * c ? 'to' : 'tf'));
    },
    aviso: (v, p) => { const t = p.a * p.a + v.x * v.x; return t > p.c * p.c ? `Se rebosó: ${p.a * p.a} + ${v.x * v.x} = ${t}, y caben ${p.c * p.c}.` : `Quedaron huecos: ${p.a * p.a} + ${v.x * v.x} = ${t}, y caben ${p.c * p.c}.`; },
    bien: (v, p) => `${p.c * p.c} − ${p.a * p.a} = ${v.x * v.x}: el otro cateto mide ${v.x}.`,
  });

  // 3 · La escalera: mide siempre lo mismo; al mover el pie, la punta sube o baja por la pared.
  const E = { x: 64, y: 196, u: 10 };
  XG.tacto('apoya-escalera', {
    ini: p => ({ x: p.ini }), alto: () => 236, pie: 'Arrastra el pie de la escalera.',
    asas: p => [{ k: 'x', min: p.min || 1, max: p.L - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [E.x + v.x * (p.u || E.u), E.y], de: x => (x - E.x) / (p.u || E.u) }],
    ok: (v, p) => v.x * v.x + p.h * p.h === p.L * p.L, sol: p => ({ x: raiz(p.L * p.L - p.h * p.h) }), texto: p => `el pie a ${N(raiz(p.L * p.L - p.h * p.h))} m de la pared`,
    dib(v, K, p, f) {
      const { x, y } = E, u = p.u || E.u, alt = raiz(p.L * p.L - v.x * v.x), T = [x, y - alt * u], P = [x + v.x * u, y], V = y - p.h * u;
      let s = K.r(x - 14, 14, 14, y - 14, 'fz', 0) + K.l(20, y, 326, y, 'gr') + K.t(326, 26, `ventana a ${p.h} m`, 's tg', 'end')
        + K.f(f, K.r(x - 40, V - 12, 24, 24, 'fg', 3) + K.l(x - 28, V - 12, x - 28, V + 12, 'lm') + K.l(x - 40, V, x - 16, V, 'lm'));   // la ventana no se ve hasta comprobar
      for (let i = 1; i <= p.L; i++) s += K.l(x + i * u, y, x + i * u, y + (i % 5 ? 4 : 8), 'lm') + (i % 5 ? '' : K.t(x + i * u, y + 22, i, 's tm'));
      s += `<line class="xl la" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(T[0])}" y2="${K.n(T[1])}" style="stroke-width:5"/>` + K.c(T[0], T[1], 4.5, 'fA');
      s += K.t((P[0] + T[0]) / 2 + 12, (P[1] + T[1]) / 2 - 6, `${p.L} m`, 's ta', 'start');
      return s + K.f(f, recto(K, x, y) + K.t(x + v.x * u / 2, y - 6, N(v.x), 'tg') + K.t(x + 8, y - alt * u / 2, N(Math.round(alt * 10) / 10), 'tg', 'start'));
    },
    aviso: (v, p) => `Con el pie a ${v.x} m la punta queda a ${N(Math.round(raiz(p.L * p.L - v.x * v.x) * 10) / 10)} m, y la ventana está a ${p.h}.`,
    bien: (v, p) => `${p.L * p.L} − ${p.h * p.h} = ${v.x * v.x}: el pie va a ${v.x} m.`,
    lee: (v, p) => `$${v.x}^2 + ${p.h}^2 = ${p.L}^2$`,
  });

  // 4 · A cierta distancia en línea recta: un punto en la cuadrícula, ni en la fila ni en la columna de A.
  const Q = { x: 38, y: 234, u: 24 };
  XG.tacto('cuerda-diez', {
    ini: () => ({ x: 3, y: 0 }), alto: () => 262, pie: 'Arrastra el punto por la cuadrícula.',
    asas: () => [{ k: ['x', 'y'], min: [0, 0], max: [11, 9], paso: 1, cara: XG.asa.xy, en: v => [Q.x + v.x * Q.u, Q.y - v.y * Q.u], de: (x, y) => [(x - Q.x) / Q.u, (Q.y - y) / Q.u] }],
    ok: (v, p) => v.x > 0 && v.y > 0 && v.x * v.x + v.y * v.y === p.d * p.d, sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `por ejemplo, ${p.sol[0]} a la derecha y ${p.sol[1]} arriba`,
    vivo: v => `$${v.x}^2 + ${v.y}^2$`,
    dib(v, K, p, f) {
      const { x, y, u } = Q, P = [x + v.x * u, y - v.y * u];
      let s = '';
      for (let i = 0; i <= 11; i++) s += K.l(x + i * u, y, x + i * u, y - 9 * u, 'lr');
      for (let j = 0; j <= 9; j++) s += K.l(x, y - j * u, x + 11 * u, y - j * u, 'lr');
      s += K.pl([[x, y], [P[0], y], P], 'lg d') + K.l(x, y, P[0], P[1], 'la gr') + K.c(x, y, 6, 'fG') + K.t(x - 14, y + 5, 'A', 'tg');
      if (v.x && v.y) s += recto(K, P[0], y, -1, -1, 8);
      return s + K.f(f, (v.x ? K.t(x + v.x * u / 2, y + 17, v.x, 'tg') : '') + (v.y ? K.t(P[0] + 9, y - v.y * u / 2 + 4, v.y, 'tg', 'start') : ''));
    },
    aviso: (v, p) => (v.x === 0 || v.y === 0 ? 'Quedó en la misma línea de A: debe ir en diagonal.' : `${v.x * v.x} + ${v.y * v.y} = ${v.x * v.x + v.y * v.y}, y ${p.d} al cuadrado es ${p.d * p.d}.`),
    bien: (v, p) => `${v.x * v.x} + ${v.y * v.y} = ${p.d * p.d}: queda a ${p.d} en línea recta.`,
    lee: (v, p) => `$\\sqrt{${v.x * v.x} + ${v.y * v.y}} = ${N(Math.round(raiz(v.x * v.x + v.y * v.y) * 100) / 100)}$`,
  });

  // 5 · La escuadra sin escuadra: se gira una tabla y la cinta mide el tercer lado. Solo hay ángulo recto con una medida.
  const O = { x: 70, y: 196, u: 15 };
  const cinta = (p, g) => raiz(p.a * p.a + p.b * p.b - 2 * p.a * p.b * Math.cos(g * Math.PI / 180));
  XG.tacto('cierra-escuadra', {
    ini: () => ({ g: 50 }), alto: () => 232, pie: 'Gira la tabla corta y mira la cinta.',
    asas: p => [{ k: 'g', min: 30, max: 150, paso: 2, cara: XG.asa.xy, en: v => XPK.at(O.x, O.y, p.b * O.u, v.g), de: (x, y) => { const g = Math.atan2(O.y - y, x - O.x) * 180 / Math.PI; return g < 0 ? (g < -90 ? 180 : 0) : g; } }],
    ok: v => v.g === 90, sol: () => ({ g: 90 }), texto: p => `la cinta marca ${N(raiz(p.a * p.a + p.b * p.b))}`,
    dib(v, K, p, f) {
      const { x, y, u } = O, A = [x + p.a * u, y], B = K.at(x, y, p.b * u, v.g), L = cinta(p, v.g), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const tabla = (P, cls) => `<line class="xl ${cls}" x1="${x}" y1="${y}" x2="${K.n(P[0])}" y2="${K.n(P[1])}" style="stroke-width:8"/>`;
      let s = K.l(A[0], A[1], B[0], B[1], 'lg d') + tabla(A, 'la') + tabla(B, 'la') + K.c(x, y, 4, 'fk');
      s += K.r(m[0] - 30, m[1] - 30, 60, 22, 'fg', 11) + K.t(m[0], m[1] - 14, `${L.toFixed(1)} m`, 's') + K.t(x + p.a * u / 2, y + 22, `${p.a} m`, 's ta') + K.t(B[0] - 14, B[1] - 12, `${p.b} m`, 's ta');
      return s + K.f(f, v.g === 90 ? recto(K, x + 4, y - 4, 1, -1, 12) : K.ang([x, y], A, B, 20, `${v.g}°`, 'ff', 'tf'));
    },
    aviso: (v, p) => `La cinta marca ${cinta(p, v.g).toFixed(1)}. Con la esquina a escuadra mediría la raíz de ${p.a * p.a} + ${p.b * p.b}.`,
    bien: (v, p) => `${p.a * p.a} + ${p.b * p.b} = ${p.a * p.a + p.b * p.b}: cuando la cinta marca ${N(raiz(p.a * p.a + p.b * p.b))}, el ángulo es recto.`,
  });

  // 6 · Pitágoras escondido: un techo de dos vigas iguales. La altura parte la base en dos.
  const T = { y: 206, u: 13 };
  XG.tacto('sube-cumbrera', {
    ini: () => ({ h: 2 }), alto: () => 240, pie: 'Sube o baja la punta del techo.',
    asas: p => [{ k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [170, T.y - v.h * (p.u || T.u)], de: (x, y) => (T.y - y) / (p.u || T.u) }],
    ok: (v, p) => (p.base / 2) ** 2 + v.h * v.h === p.L * p.L, sol: p => ({ h: raiz(p.L * p.L - (p.base / 2) ** 2) }), texto: p => `${N(raiz(p.L * p.L - (p.base / 2) ** 2))} m de alto`,
    dib(v, K, p, f) {
      const u = p.u || T.u, w = p.base * u / 2, y = T.y, P = [170, y - v.h * u], viga = raiz((p.base / 2) ** 2 + v.h * v.h);
      let s = K.p([[170 - w, y], [170 + w, y], P], 'fa') + K.l(170, y, P[0], P[1], 'lg d') + recto(K, 170, y, 1, -1, 8) + K.cota(170 - w, y + 10, 170 + w, y + 10, `base ${p.base} m`);
      s += K.pl([[170 - w, y], P, [170 + w, y]], 'gr') + K.t(26, 26, `vigas de ${p.L} m`, 's ta', 'start');
      return s + K.f(f, K.t(170 - w / 2 - 14, y - v.h * u / 2, N(Math.round(viga * 10) / 10), viga === p.L ? 'to' : 'tf', 'end') + K.t(170 + 8, y - v.h * u / 2 + 4, v.h, 'tg', 'start') + K.t(170 - w / 2, y - 6, p.base / 2, 'tg'));
    },
    aviso: (v, p) => `Con ${v.h} m de alto cada viga mediría ${N(Math.round(raiz((p.base / 2) ** 2 + v.h * v.h) * 10) / 10)}, y son de ${p.L}.`,
    bien: (v, p) => `Media base es ${p.base / 2}: ${p.L * p.L} − ${(p.base / 2) ** 2} = ${v.h * v.h}, y la altura es ${v.h}.`,
  });

  // 7 · En movimiento: se saca cinta hasta el largo del lado que falta y, al soltar, la pieza vuela a su sitio.
  const V = { x: 56, y: 190, u: 10, cu: 9, cy: 234 };   // la cinta va a otra escala que el triángulo: no sirve para medirlo
  XG.suelta('encaja-viga', {
    alto: 256, ms: 1300, pie: 'Saca la cinta hasta el largo justo y suelta.',
    asa: () => ({ min: 1, max: 27, paso: 1, ini: 1, cara: XG.asa.h, en: L => [30 + L * V.cu, V.cy], de: px => (px - 30) / V.cu }),
    meta: t => t[t.falta],
    dib(t, L, K, p, f) {
      const { x, y, u } = V, A = [x + t.a * u, y], B = [x, y - t.b * u], hyp = Math.hypot(t.a, t.b);
      const lado = { a: [[x, y], [1, 0]], b: [[x, y], [0, -1]], c: [A, [-t.a / hyp, -t.b / hyp]] };
      let s = K.p([[x, y], A, B], 'fz') + recto(K, x, y);
      const linea = (k, P, R2) => (t.falta === k ? K.l(P[0], P[1], R2[0], R2[1], 'lg d') : K.l(P[0], P[1], R2[0], R2[1], 'gr'));
      s += linea('a', [x, y], A) + linea('b', [x, y], B) + linea('c', A, B);
      const rot = k => (t.falta === k ? (f >= 1 ? `${t[k]}` : '?') : `${t[k]}`);
      s += K.t(x + t.a * u / 2, y + 17, rot('a'), t.falta === 'a' ? 'b tg' : 's') + K.t(x - 10, y - t.b * u / 2 + 4, rot('b'), t.falta === 'b' ? 'b tg' : 's', 'end') + K.t(x + t.a * u / 2 + 12, y - t.b * u / 2 - 8, rot('c'), t.falta === 'c' ? 'b tg' : 's', 'start');
      // La cinta, con sus marcas cada 5.
      s += K.r(30, V.cy - 7, 28 * V.cu, 14, 'fc', 3);
      for (let i = 0; i <= 28; i++) s += K.l(30 + i * V.cu, V.cy + 7, 30 + i * V.cu, V.cy + (i % 5 ? 10 : 13), 'lm') + (i % 5 || !i ? '' : K.t(30 + i * V.cu, V.cy + 21, i, 's tm'));
      const [S, d] = lado[t.falta], e = 1 - (1 - f) * (1 - f), mix = (P, R2) => [P[0] + (R2[0] - P[0]) * e, P[1] + (R2[1] - P[1]) * e];
      const P0 = mix([30, V.cy], S), P1 = mix([30 + L * V.cu, V.cy], [S[0] + d[0] * L * u, S[1] + d[1] * L * u]);
      const cls = f >= 1 ? (L === t[t.falta] ? 'lo' : 'lf') : 'la';
      return s + `<line class="xl ${cls}" x1="${K.n(P0[0])}" y1="${K.n(P0[1])}" x2="${K.n(P1[0])}" y2="${K.n(P1[1])}" style="stroke-width:7"/>` + (f ? '' : K.t(Math.min(300, 30 + L * V.cu + 22), V.cy - 14, L, 'ta'));
    },
    falla: (t, L) => `Una pieza de ${L} queda ${L > t[t.falta] ? 'larga' : 'corta'}. ${t.falta === 'c' ? 'Falta la hipotenusa: se suman los cuadrados.' : 'Falta un cateto: al cuadrado grande se le resta el otro.'}`,
    cuenta: t => (t.falta === 'c' ? `$\\sqrt{${t.a}^2 + ${t.b}^2} = ${t.c}$` : `$\\sqrt{${t.c}^2 - ${t.falta === 'a' ? t.b : t.a}^2} = ${t[t.falta]}$`),
  });

  return { tres, casillas, recto, cinta, N };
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
    aviso: (v, p) => (v.h === p.base ? 'B quedó igual que A: muévela hacia el lado que pide el enunciado.' : Math.sign(v.h - p.base) !== Math.sign(p.k) ? 'Ese lado es el contrario: mira hacia dónde es más ácido.' : 'El lado es ese; cada paso de pH es por 10.'), bien: (v, p) => `${Math.abs(p.k)} pasos de pH: por 10 en cada paso.`,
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
//#archivo js/games/ma-numeros.js
// Preicfes · Matemáticas · mundo icf-ma-numeros: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes, uno por lección: el museo de escalas (de lo diminuto a lo enorme), la feria de los clubes (fichas y
// diagramas) y la escalera de los rebotes (escalones, ramas y saltos). La escena nunca escribe la respuesta mientras se arma.
const MANUM = (() => {
  const N = x => String(Math.round(x * 1000) / 1000).replace('-', '−');
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = e => (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(d => SUP[+d]).join('');
  const pot = e => `10${sup(e)}`;
  const rx = (r, v) => r.x0 + (v - r.min) / (r.max - r.min) * (r.x1 - r.x0);
  const dx = (r, px) => r.min + (px - r.x0) / (r.x1 - r.x0) * (r.max - r.min);
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const mcm = (a, b) => a / mcd(a, b) * b;
  // Un riel con sus marcas (una por paso, si caben) y su rótulo a la izquierda.
  const riel = (K, r, et, cls = 's tm') => {
    let s = K.l(r.x0, r.y, r.x1, r.y, 'lm gr');
    const n = Math.round((r.max - r.min) / (r.paso || 1));
    if (n <= 45) for (let i = 0; i <= n; i++) { const x = r.x0 + i / n * (r.x1 - r.x0); s += K.l(x, r.y - 3, x, r.y + 3, 'lm'); }
    return s + (et !== undefined && et !== '' ? K.t(14, r.y + 4, et, cls, 'start') : '');
  };
  const asaRiel = (k, r) => ({ k, min: r.min, max: r.max, paso: r.paso || 1, teclaH: true, cara: XG.asa.h, en: v => [rx(r, v[k]), r.y], de: x => dx(r, x) });
  const dec = q => { const s = q.toFixed(3); return Math.abs(Number(s) - q) < 1e-12 ? String(Number(s)) : `${s}…`; };

  // ═════════════ Lección 1 · el museo de escalas ═════════════

  // 1 · Vitrinas en la regla de escalas (ensayo, repara la escena). Tres objetos del museo quedaron en el piso equivocado
  // de la regla de potencias de diez: justo donde los deja el error típico (contar ceros, contar cifras). Se corren y se
  // enciende la regla: un barrido de luz pasa y dice cuáles vitrinas quedaron bien, sin decir dónde va cada una.
  const VR = { x0: 26, x1: 314, y: 46, min: -9, max: 6, fil: [92, 138, 184] };
  const vX = e => rx(VR, e);
  XG.ensayo('vitrinas-escala', {
    guia: [['drag', 'Corre cada vitrina a su potencia de diez y toca ▶: la regla se enciende.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre las tres vitrinas por sus rieles y enciende la regla.', alto: () => 262, ms: 2300, vive: true,
    lanza: () => [300, 244],
    ini: p => Object.fromEntries(p.obj.map((o, i) => [`e${i}`, o.ini])),
    asas: p => p.obj.map((o, i) => ({ k: `e${i}`, min: VR.min, max: VR.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [vX(v[`e${i}`]), VR.fil[i] + 20], de: x => dx(VR, x) })),
    logra: (v, p) => p.obj.every((o, i) => v[`e${i}`] === o.e),
    resultado: (v, p) => {
      const b = p.obj.filter((o, i) => v[`e${i}`] === o.e).length;
      return b === p.obj.length ? 'Las tres vitrinas se encendieron en verde.' : `Se encendieron bien ${b} de ${p.obj.length} vitrinas: las rojas están en otro piso.`;
    },
    sol: p => Object.fromEntries(p.obj.map((o, i) => [`e${i}`, o.e])),
    texto: p => p.obj.map(o => `${o.n}: ${o.m} · ${pot(o.e)} m`).join('; '),
    aviso: () => 'Corre la coma hasta que adelante quede una sola cifra distinta de cero: cada lugar a la derecha baja el exponente en uno; cada lugar a la izquierda lo sube.',
    bien: (v, p) => `${p.obj.map(o => `${o.v} = ${o.m} · ${pot(o.e)} m`).join('; ')}. Cada vitrina en el piso de su exponente.`,
    lee: (v, p) => `$${p.obj.map((o, i) => `${o.m} \\cdot 10^{${v[`e${i}`]}}`).join(',\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const luz = t > 0 ? 0.6 : 0.4 + 0.18 * Math.sin((mem.reloj || 0) * 1.7);
      let s = K.f(luz, K.c(170, -40, 110, 'fg'));
      s += K.r(VR.x0 - 10, VR.y - 10, VR.x1 - VR.x0 + 20, 20, 'fc', 10);
      for (let e = VR.min; e <= VR.max; e++) {
        const x = vX(e), g = e % 3 === 0;
        s += K.l(x, VR.y - (g ? 7 : 4), x, VR.y + (g ? 7 : 4), 'lm');
        if (g) s += K.t(x, VR.y - 16, pot(e), 's tm');
      }
      const bx = VR.x0 + t * (VR.x1 - VR.x0);
      if (t > 0 && t < 1) s += K.l(bx, VR.y - 12, bx, 226, 'lg d');
      p.obj.forEach((o, i) => {
        const y = VR.fil[i], ry = y + 20, e = v[`e${i}`], x = vX(e), bien = e === o.e, paso = t > 0 && bx >= x - 0.5;
        s += K.t(14, y, `${i + 1}. ${o.n}: ${o.v}`, 's', 'start') + K.l(VR.x0, ry, VR.x1, ry, 'ls');
        (mem.rastros || []).forEach(r => { const q = vX(r.v[`e${i}`]); s += K.l(q, ry - 8, q, ry + 8, 'lf rastro'); });
        s += K.p([[x, VR.y + 11], [x - 6, VR.y + 21], [x + 6, VR.y + 21]], paso ? (bien ? 'fo' : 'ff') : 'fA') + K.t(x, VR.y + 33, i + 1, 's ta');
        if (paso) s += K.t(326, y, bien ? `${o.m} · ${pot(o.e)}` : '✗ otro piso', bien ? 's to' : 's tf', 'end');
      });
      return s;
    },
  });

  // 2 · La coma y el exponente (tacto, dos condiciones a la vez): se corre la coma y se gira el exponente. Debe seguir
  // valiendo lo mismo y quedar adelante un número entre 1 y 10. La balanza de las dos condiciones sale al comprobar.
  const CP = { w: 34, ty: 40, ry: 106, er: { x0: 46, x1: 294, y: 204, min: -7, max: 7, paso: 1 } };
  const cpX0 = p => (340 - (p.dig.length * CP.w - 4)) / 2;
  const cpComa = (p, c) => cpX0(p) + c * CP.w - 2;
  const cpPrimera = p => p.dig.search(/[1-9]/);
  const cpMant = (p, c) => { const iz = p.dig.slice(0, c).replace(/^0+(?=\d)/, ''), de = p.dig.slice(c); return de ? `${iz}.${de}` : iz; };
  const cpIgual = (v, p) => v.e === p.c0 - v.c;
  const cpEntre = (v, p) => v.c === cpPrimera(p) + 1;
  XG.tacto('coma-y-potencia', {
    guia: [['drag', 'Corre la coma entre las cifras y el exponente por su riel; al comprobar se pesan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la coma y el exponente.', alto: () => 232,
    ini: p => ({ c: p.c0, e: 0 }),
    asas: p => [{ k: 'c', min: 1, max: p.dig.length, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [cpComa(p, v.c), CP.ry], de: x => (x - cpX0(p) + 2) / CP.w }, asaRiel('e', CP.er)],
    ok: (v, p) => cpIgual(v, p) && cpEntre(v, p),
    sol: p => ({ c: cpPrimera(p) + 1, e: p.c0 - cpPrimera(p) - 1 }),
    texto: p => `${cpMant(p, cpPrimera(p) + 1)} · ${pot(p.c0 - cpPrimera(p) - 1)}`,
    aviso: (v, p) => (!cpEntre(v, p) ? `Adelante quedó ${cpMant(p, v.c)}: la coma va justo después de la primera cifra que no es cero.`
      : `La coma corrió ${v.c - p.c0} lugares a la derecha y el número creció: el exponente tiene que bajar lo mismo para que valga igual.`),
    bien: (v, p) => `${cpMant(p, p.c0)} = ${cpMant(p, v.c)} · ${pot(v.e)}: la coma corrió ${v.c - p.c0} lugares a la derecha y el exponente bajó ${v.c - p.c0}.`,
    lee: v => `$\\text{exponente: } ${v.e}$`,
    dib(v, K, p, f) {
      const x0 = cpX0(p), pr = cpPrimera(p), cx = cpComa(p, v.c);
      let s = K.f(1 - f, K.t(170, 22, p.et, 's tm'));
      s += K.f(f, K.t(18, 22, `${cpIgual(v, p) ? '✓' : '✗'} vale lo mismo`, cpIgual(v, p) ? 's to' : 's tf', 'start') + K.t(322, 22, `${cpEntre(v, p) ? '✓' : '✗'} adelante, entre 1 y 10`, cpEntre(v, p) ? 's to' : 's tf', 'end'));
      p.dig.split('').forEach((d, i) => {
        const x = x0 + i * CP.w, muda = i < pr && i < v.c - 1;
        s += K.r(x, CP.ty, 30, 34, i >= pr ? 'fa' : 'fc', 6) + K.t(x + 15, CP.ty + 23, d, muda ? 'b tm' : 'b');
      });
      s += K.l(cx, CP.ty + 40, cx, CP.ry - 14, 'lf') + K.c(cx, CP.ty + 38, 4.5, 'fF');
      s += K.t(170, 154, `${cpMant(p, v.c)} · ${pot(v.e)}`, 'b ta');
      s += riel(K, CP.er) + K.t(170, 186, 'exponente', 's tm');
      [-6, -3, 0, 3, 6].forEach(e => { s += K.t(rx(CP.er, e), 226, N(e), 's tm'); });
      return s;
    },
  });

  // 3 · La ranura (tacto, construye con condiciones): una fracción de denominador de una cifra que caiga en una ranura
  // angosta. La barra no trae regla: el decimal se calcula; la regla y la ranura aparecen al comprobar.
  const RB = { x0: 30, x1: 310, y: 58, h: 36, d: { x0: 96, x1: 300, y: 184, min: 2, max: 9, paso: 1 } };
  const rbX = q => RB.x0 + q * (RB.x1 - RB.x0);
  const rbCae = (v, p) => v.n < v.d && v.n / v.d > p.lo && v.n / v.d < p.hi;
  XG.tacto('ranura-fraccion', {
    guia: [['drag', 'Corre el borde de lo pintado y cambia en cuántas partes se corta la barra.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la barra y pinta sus partes.', alto: () => 212,
    ini: () => ({ n: 1, d: 2 }),
    asas: () => [
      { ...asaRiel('d', RB.d), limita: v => v.n < v.d },
      { k: 'n', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, limita: v => v.n < v.d, en: v => [rbX(v.n / v.d), RB.y + RB.h + 22], de: (x, y, v) => (x - RB.x0) / (RB.x1 - RB.x0) * v.d }],
    ok: (v, p) => rbCae(v, p),
    sol: p => ({ n: p.sol[0], d: p.sol[1] }),
    texto: p => `${p.sol[0]}/${p.sol[1]}`,
    aviso: (v, p) => `${v.n}/${v.d} = ${dec(v.n / v.d)}: ${v.n / v.d <= p.lo ? 'queda antes de' : 'se pasa de'} la ranura, que va de ${p.lo.toFixed(2)} a ${p.hi.toFixed(2)}.`,
    bien: (v, p) => `${v.n}/${v.d} = ${dec(v.n / v.d)}: cae entre ${p.lo.toFixed(2)} y ${p.hi.toFixed(2)}.`,
    lee: v => `$\\tfrac{${v.n}}{${v.d}} = ${v.n} \\div ${v.d}$`,
    dib(v, K, p, f) {
      const e = rbX(v.n / v.d), bien = rbCae(v, p);
      let s = K.t(170, 22, `la ranura: entre ${p.lo.toFixed(2)} y ${p.hi.toFixed(2)}`, 's tg') + K.t(RB.x0, 50, '0', 's tm') + K.t(RB.x1, 50, '1', 's tm');
      s += K.r(RB.x0, RB.y, RB.x1 - RB.x0, RB.h, 'fc', 4) + K.r(RB.x0, RB.y, e - RB.x0, RB.h, 'fa', 4);
      for (let i = 1; i < v.d; i++) { const x = rbX(i / v.d); s += K.l(x, RB.y, x, RB.y + RB.h, 'lm'); }
      s += K.l(e, RB.y + RB.h, e, RB.y + RB.h + 9, 'la');
      s += K.f(f, K.r(rbX(p.lo), RB.y - 6, rbX(p.hi) - rbX(p.lo), RB.h + 12, 'fg', 1) + Array.from({ length: 9 }, (_, k) => K.l(rbX((k + 1) / 10), RB.y + RB.h, rbX((k + 1) / 10), RB.y + RB.h + 6, 'lm')).join(''));
      s += K.t(150, 152, `${v.n}/${v.d}`, 'b ta', 'end') + K.f(f, K.t(160, 152, `= ${dec(v.n / v.d)}`, bien ? 'b to' : 'b tf', 'start'));
      return s + riel(K, RB.d, 'partes');
    },
  });

  // 4 · Cortes comunes (tacto): dos barras con fracciones de distinto tamaño; se elige en cuántas partes iguales cortar
  // las dos para que sus bordes caigan en un corte. Al comprobar, se suman los pedazos.
  const CC = { x0: 60, x1: 310, ya: 40, yb: 96, h: 32, k: { x0: 60, x1: 310, y: 214, min: 2, max: 30, paso: 1 } };
  const ccX = q => CC.x0 + q * (CC.x1 - CC.x0);
  const ccEn = (k, fr) => (k * fr[0]) % fr[1] === 0;
  XG.tacto('cortes-comunes', {
    guia: [['drag', 'Corre el riel: las dos barras se cortan en esa cantidad de partes iguales.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige en cuántas partes iguales cortar las dos barras.', alto: () => 238,
    ini: () => ({ k: 2 }),
    asas: () => [asaRiel('k', CC.k)],
    ok: (v, p) => ccEn(v.k, p.a) && ccEn(v.k, p.b),
    sol: p => ({ k: mcm(p.a[1], p.b[1]) }),
    texto: p => `${mcm(p.a[1], p.b[1])} partes iguales`,
    aviso: (v, p) => { const m = ccEn(v.k, p.a) ? p.b : p.a; return `Con ${v.k} partes, el borde de ${m[0]}/${m[1]} no cae en un corte: ${v.k} no se reparte exacto en ${m[1]} grupos.`; },
    bien: (v, p) => { const a = v.k * p.a[0] / p.a[1], b = v.k * p.b[0] / p.b[1]; return `${v.k} se reparte en ${p.a[1]} y en ${p.b[1]}: ${p.a[0]}/${p.a[1]} = ${a}/${v.k} y ${p.b[0]}/${p.b[1]} = ${b}/${v.k}; juntos, ${a + b}/${v.k}.`; },
    dib(v, K, p, f) {
      let s = '';
      [[p.a, CC.ya, 'fg', 'lg', 'tg'], [p.b, CC.yb, 'fa', 'la', 'ta']].forEach(([fr, y, cf, cl, ct]) => {
        const e = ccX(fr[0] / fr[1]);
        s += K.r(CC.x0, y, CC.x1 - CC.x0, CC.h, 'fc', 4) + K.r(CC.x0, y, e - CC.x0, CC.h, cf, 4) + K.t(14, y + 22, `${fr[0]}/${fr[1]}`, `b ${ct}`, 'start');
        for (let i = 1; i < fr[1]; i++) s += K.l(ccX(i / fr[1]), y - 5, ccX(i / fr[1]), y, 'lm');
        s += K.l(e, y - 6, e, y + CC.h + 6, `${cl} gr`);
      });
      for (let i = 1; i < v.k; i++) { const x = ccX(i / v.k); s += K.l(x, CC.ya, x, CC.yb + CC.h, 'lr'); }
      const ok = ccEn(v.k, p.a) && ccEn(v.k, p.b), a = v.k * p.a[0] / p.a[1], b = v.k * p.b[0] / p.b[1];
      s += K.f(f, K.r(CC.x0, 146, CC.x1 - CC.x0, 26, 'fc', 4) + K.r(CC.x0, 146, ccX((a + b) / v.k) - CC.x0, 26, ok ? 'fo' : 'ff', 4) + K.t(14, 164, 'juntos', 's tm', 'start')
        + K.t(185, 190, ok ? `${a}/${v.k} + ${b}/${v.k} = ${a + b}/${v.k}` : 'los bordes no caen en un corte', ok ? 's to' : 's tf'));
      return s + riel(K, CC.k) + K.t(14, 218, v.k, 'b ta', 'start');
    },
  });

  // 5 · La fila de bacterias (ensayo): ¿cuántas bacterias en fila miden lo que el grano? Se arma la cantidad en notación
  // científica y se lanza: la fila crece hasta su largo de verdad. Solo dice si se quedó corta o se pasó.
  const FB = { g0: 40, gl: 200, y: 64, fy: 112, a: { x0: 110, x1: 250, y: 204, min: 1, max: 9, paso: 1 }, b: { x0: 110, x1: 250, y: 236, min: 0, max: 6, paso: 1 } };
  const fbLargo = (v, p) => v.a * 10 ** (v.b + p.chico[1] - p.grande[1]) * p.chico[0] / p.grande[0];   // en granos
  const fbJusto = (v, p) => Math.abs(fbLargo(v, p) - 1) < 1e-9;
  XG.ensayo('fila-bacterias', {
    guia: [['drag', 'Arma cuántas bacterias van en la fila y toca ▶: la fila crece hasta su largo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la cantidad de bacterias y lanza la fila.', alto: () => 262, ms: 2200, vive: true,
    lanza: () => [304, 244],
    ini: () => ({ a: 1, b: 0 }),
    asas: () => [asaRiel('a', FB.a), asaRiel('b', FB.b)],
    logra: (v, p) => fbJusto(v, p),
    resultado: (v, p) => (fbJusto(v, p) ? 'La fila mide justo lo que el grano.' : fbLargo(v, p) < 1 ? 'La fila se quedó corta: no alcanza el grano.' : 'La fila se pasó del grano.'),
    sol: p => { const r = p.grande[0] / p.chico[0] * 10 ** (p.grande[1] - p.chico[1]), b = Math.floor(Math.log10(r) + 1e-9); return { a: Math.round(r / 10 ** b), b }; },
    texto: p => `${p.grande[0] / p.chico[0]} · ${pot(p.grande[1] - p.chico[1])} bacterias`,
    aviso: () => 'Divide el largo del grano entre el de una bacteria: los números de adelante se dividen y los exponentes se restan.',
    bien: (v, p) => `${p.grande[0]} ÷ ${p.chico[0]} = ${v.a} y ${N(p.grande[1])} − (${N(p.chico[1])}) = ${v.b}: hacen falta ${v.a} · ${pot(v.b)} bacterias.`,
    lee: (v, p) => `$${v.a} \\cdot 10^{${v.b}} \\cdot ${p.chico[0]} \\cdot 10^{${p.chico[1]}}\\,\\text{m}$`,
    dib(v, K, p, t, mem) {
      const L = fbLargo(v, p) * FB.gl * t, fin = Math.min(L, 290);
      let s = K.t(FB.g0 + FB.gl / 2, 36, `${p.grande[2]}: ${p.grande[0]} · ${pot(p.grande[1])} m`, 's tg') + K.r(FB.g0, FB.y - 14, FB.gl, 28, 'fg', 14);
      s += K.l(FB.g0, FB.y + 18, FB.g0, FB.fy + 12, 'lm d') + K.l(FB.g0 + FB.gl, FB.y + 18, FB.g0 + FB.gl, FB.fy + 12, 'lm d');
      (mem.rastros || []).forEach(r => { const q = FB.g0 + Math.min(fbLargo(r.v, p) * FB.gl, 290); s += K.l(q, FB.fy - 9, q, FB.fy + 9, 'lf rastro'); });
      if (t > 0) {
        s += K.l(FB.g0, FB.fy, FB.g0 + fin, FB.fy, 'la gr xv-fluye') + K.c(FB.g0 + fin, FB.fy, 4, t >= 1 ? (fbJusto(v, p) ? 'fo' : 'ff') : 'fA');
        if (L > 290) s += K.ar(FB.g0 + 270, FB.fy - 14, FB.g0 + 292, FB.fy - 14, 'la') + K.t(FB.g0 + 250, FB.fy - 20, 'sigue…', 's ta', 'end');
      }
      // La lupa: una bacteria que se mueve sola.
      const w = Math.sin((mem.reloj || 0) * 2.4) * 3;
      s += K.c(62, 158, 26, 'fc') + K.l(50 + w, 152, 72 + w, 164, 'la gr') + K.t(96, 154, `${p.chico[2]}: ${p.chico[0]} · ${pot(p.chico[1])} m`, 's ta', 'start');
      s += K.t(170, 184, `${v.a} · ${pot(v.b)} bacterias`, 'b ta');
      return s + riel(K, FB.a, 'número') + riel(K, FB.b, 'potencia');
    },
  });

  // 6 · El mural (tacto, dos condiciones): un mural de baldosas con una parte en porcentaje y otra en decimal.
  const MU = { x0: 50, y0: 22, w: 30, h: 22, az: { x0: 80, x1: 310, y: 192, min: 0, max: 40, paso: 1 }, dor: { x0: 80, x1: 310, y: 226, min: 0, max: 40, paso: 1 } };
  const muCabe = (v, p) => v.az + v.dor <= p.total;
  XG.tacto('mural-porcentaje', {
    guia: [['drag', 'Corre los dos rieles: las baldosas se pintan de azul y de dorado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pinta las baldosas del mural.', alto: () => 246,
    ini: () => ({ az: 0, dor: 0 }),
    asas: () => [{ ...asaRiel('az', MU.az), limita: muCabe }, { ...asaRiel('dor', MU.dor), limita: muCabe }],
    ok: (v, p) => v.az * 100 === p.pct * p.total && Math.abs(v.dor - p.dec * p.total) < 1e-9,
    sol: p => ({ az: p.pct * p.total / 100, dor: Math.round(p.dec * p.total) }),
    texto: p => `${p.pct * p.total / 100} azules y ${Math.round(p.dec * p.total)} doradas`,
    aviso: (v, p) => `El ${p.pct} % es ${p.pct} de cada 100: halla cuántas de las ${p.total} son; ${p.dec} del mural es multiplicar ${p.dec} por ${p.total}.`,
    bien: (v, p) => `${p.pct} % de ${p.total} = ${v.az}; ${p.dec} · ${p.total} = ${v.dor}; quedan ${p.total - v.az - v.dor} blancas, ${p.total - v.az - v.dor}/${p.total} del mural.`,
    lee: (v, p) => `$\\tfrac{${v.az}}{${p.total}}\\ \\text{azul},\\ \\tfrac{${v.dor}}{${p.total}}\\ \\text{dorado}$`,
    dib(v, K, p, f) {
      let s = '';
      const cols = p.cols, filas = Math.ceil(p.total / cols);
      for (let i = 0; i < p.total; i++) {
        const x = MU.x0 + (i % cols) * MU.w, y = MU.y0 + Math.floor(i / cols) * MU.h;
        s += K.r(x + 1, y + 1, MU.w - 2, MU.h - 2, i < v.az ? 'fa' : i < v.az + v.dor ? 'fg' : 'fc', 3);
      }
      const yb = MU.y0 + filas * MU.h + 18, okA = v.az * 100 === p.pct * p.total, okD = Math.abs(v.dor - p.dec * p.total) < 1e-9;
      s += K.f(1 - f, K.t(170, yb, `el ${p.pct} % azul y ${p.dec} del mural dorado`, 's tm'));
      s += K.f(f, K.t(90, yb, `${p.pct} % → ${v.az} ${okA ? '✓' : '✗'}`, okA ? 's to' : 's tf') + K.t(250, yb, `${p.dec} → ${v.dor} ${okD ? '✓' : '✗'}`, okD ? 's to' : 's tf'));
      return s + riel(K, MU.az, 'azul', 's ta') + riel(K, MU.dor, 'dorado', 's tg');
    },
  });

  // 7 · El ascensor de escalas (suelta): los pisos son potencias de diez; se lleva la cabina al piso del exponente que
  // pide la cuenta y, al soltarla, abre sus puertas.
  const AS = { y0: 236, u: 16, x: 170 };
  const asY = e => AS.y0 - (e + 6) * AS.u;
  const PISOS = { [-6]: 'bacteria', [-4]: 'cabello', [-3]: 'hormiga', 0: 'persona', 2: 'edificio', 3: 'montaña', 6: 'país' };
  XG.suelta('ascensor-escalas', {
    guia: [['drag', 'Lleva la cabina al piso de la potencia que pide la cuenta y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 262, ms: 1400, pie: 'Lleva la cabina al piso y suéltala.',
    asa: () => ({ min: -6, max: 6, paso: 1, ini: 0, cara: XG.asa.v, en: x => [AS.x, asY(x)], de: (px, py) => (AS.y0 - py) / AS.u - 6 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(150, asY(6) - 14, 40, asY(-6) - asY(6) + 28, 'fc', 4);
      for (let e = -6; e <= 6; e++) {
        const y = asY(e);
        s += K.l(144, y, 196, y, 'ls') + K.t(138, y + 4, pot(e), 's tm', 'end') + (PISOS[e] ? K.t(204, y + 4, PISOS[e], 's tm', 'start') : '');
      }
      const y = asY(x), da = x === t.r;
      s += K.l(AS.x, asY(6) - 14, AS.x, y - 8, 'lm');
      s += K.r(AS.x - 14, y - 8, 28, 16, f >= 1 ? (da ? 'fo' : 'ff') : 'fA', 3);
      if (f > 0) s += K.r(AS.x - 7 * f, y - 5, 14 * f, 10, 'fop', 1);
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || `Ese es el piso ${pot(x)}. Multiplicar suma los exponentes, dividir los resta y correr la coma a la derecha baja el exponente.`,
    cuenta: t => `$${t.c}$`,
  });

  // ═════════════ Lección 2 · la feria de los clubes ═════════════

  // 1 · La encuesta (tacto, repara y cumple varios totales a la vez): un compañero llenó el diagrama contando dos veces a
  // los que hacen las dos cosas. Se arreglan las cuatro zonas hasta que cuadren todos los datos.
  const EZ = { A: [130, 86], B: [210, 86], r: 58, rieles: [180, 208, 236, 264] };
  const ezR = y => ({ x0: 122, x1: 312, y, min: 0, max: 20, paso: 1 });
  const ezCuadra = (v, p) => ({ A: v.a + v.i === p.nA, B: v.b + v.i === p.nB, T: v.a + v.i + v.b + v.u === p.tot, U: v.u === p.nada });
  XG.tacto('encuesta-zonas', {
    guia: [['drag', 'Corre los cuatro rieles: cada uno cambia el número de una zona del diagrama.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las cuatro zonas del diagrama.', alto: () => 284,
    ini: p => ({ a: p.ini[0], i: p.ini[1], b: p.ini[2], u: p.ini[3] }),
    asas: () => ['a', 'i', 'b', 'u'].map((k, j) => asaRiel(k, ezR(EZ.rieles[j]))),
    ok: (v, p) => Object.values(ezCuadra(v, p)).every(Boolean),
    sol: p => { const i = p.nA + p.nB - (p.tot - p.nada); return { a: p.nA - i, i, b: p.nB - i, u: p.nada }; },
    texto: p => { const i = p.nA + p.nB - (p.tot - p.nada); return `solo ${p.A} ${p.nA - i}, las dos ${i}, solo ${p.B} ${p.nB - i}, ninguna ${p.nada}`; },
    aviso: (v, p) => {
      const c = ezCuadra(v, p), s = v.a + v.i + v.b + v.u;
      return !c.T ? `Las zonas suman ${s} y en la encuesta hay ${p.tot}: alguien quedó contado dos veces o sobra.`
        : !c.A ? `En el círculo de ${p.A} hay ${v.a + v.i}, y son ${p.nA}: los ${p.nA} incluyen a los del centro.`
          : !c.B ? `En el círculo de ${p.B} hay ${v.b + v.i}, y son ${p.nB}: los ${p.nB} incluyen a los del centro.`
            : `Afuera deben quedar los ${p.nada} que no hacen ninguna.`;
    },
    bien: (v, p) => `Hacen alguna ${p.tot - p.nada}; ${p.nA} + ${p.nB} − ${p.tot - p.nada} = ${v.i} en el centro; solo ${p.A} ${v.a}, solo ${p.B} ${v.b}.`,
    dib(v, K, p, f) {
      const c = ezCuadra(v, p), s0 = v.a + v.i + v.b + v.u;
      let s = K.r(14, 12, 312, 148, 'fn', 8) + K.c(...EZ.A, EZ.r, 'fa') + K.c(...EZ.B, EZ.r, 'fg');
      s += K.t(92, 26, f > 0.5 ? `${p.A}: ${v.a + v.i}` : p.A, f > 0.5 ? (c.A ? 's to' : 's tf') : 's ta') + K.t(250, 26, f > 0.5 ? `${p.B}: ${v.b + v.i}` : p.B, f > 0.5 ? (c.B ? 's to' : 's tf') : 's tg');
      s += K.t(100, 93, v.a, 'b') + K.t(170, 93, v.i, 'b') + K.t(240, 93, v.b, 'b') + K.t(300, 150, v.u, 'b');
      s += K.f(f, K.t(30, 152, `total: ${s0}`, c.T ? 's to' : 's tf', 'start'));
      return s + ['solo ' + p.A, 'las dos', 'solo ' + p.B, 'ninguna'].map((et, j) => riel(K, ezR(EZ.rieles[j]), et)).join('');
    },
  });

  // 2 · Las pulseras (ensayo, reconstruye la causa): cada socio lleva la pulsera de su club; quien es de los dos lleva dos.
  // Se arma cuántos son de los dos y entran todos: la puerta cuenta personas, no pulseras.
  const PU = { k: { x0: 110, x1: 250, y: 214, paso: 1, min: 0 } };
  const puR = p => ({ ...PU.k, max: Math.min(p.r, p.a) });
  const puN = (v, p) => p.r + p.a - v.k;
  XG.ensayo('pulseras-club', {
    guia: [['drag', 'Corre cuántos son de los dos clubes y toca ▶: la gente entra y la puerta cuenta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma cuántos son de los dos clubes y haz que entren.', alto: () => 244, ms: 2600,
    lanza: () => [304, 222],
    ini: () => ({ k: 0 }),
    asas: p => [asaRiel('k', puR(p))],
    logra: (v, p) => puN(v, p) === p.puerta,
    resultado: (v, p) => (puN(v, p) === p.puerta ? `Entraron ${puN(v, p)} personas: justo las que contó la puerta.` : `Entraron ${puN(v, p)} personas, y la puerta contó ${p.puerta}.`),
    sol: p => ({ k: p.r + p.a - p.puerta }),
    texto: p => `${p.r + p.a - p.puerta} son de los dos clubes`,
    aviso: () => 'Cada persona de los dos clubes lleva dos pulseras: las pulseras que sobran frente a las personas son justo esas personas.',
    bien: (v, p) => `${p.r} + ${p.a} = ${p.r + p.a} pulseras para ${p.puerta} personas: ${v.k} llevan las dos.`,
    lee: (v, p) => `$${p.r} + ${p.a} - ${v.k} = ${puN(v, p)}$`,
    dib(v, K, p, t, mem) {
      const n = puN(v, p), c = t >= 1 ? n : Math.floor(t * n);
      let s = K.t(18, 24, `${p.r} pulseras rojas · ${p.A}`, 's tf', 'start') + K.t(18, 42, `${p.a} pulseras azules · ${p.B}`, 's ta', 'start');
      s += K.r(286, 62, 36, 86, 'fz', 3) + K.t(304, 26, 'la puerta', 's tm') + K.t(304, 44, `contó ${p.puerta}`, 's tg');
      for (let j = 0; j < c; j++) {
        const x = 34 + (j % 12) * 19, y = 72 + Math.floor(j / 12) * 22, dos = j < v.k, roja = j < p.r;
        s += dos ? K.c(x, y, 7, 'fF') + K.c(x, y, 3.5, 'fA') : K.c(x, y, 6, roja ? 'fF' : 'fA');
      }
      if (t > 0) s += K.t(304, 112, c, t >= 1 ? (n === p.puerta ? 'b to' : 'b tf') : 'b');
      (mem.rastros || []).forEach((r, j) => { s += K.t(304, 170 + j * 14, `antes: ${puN(r.v, p)}`, 's tm'); });
      s += K.c(118, 188, 7, 'fF') + K.c(118, 188, 3.5, 'fA') + K.t(132, 192, `${v.k} con las dos`, 's', 'start');
      return s + riel(K, puR(p), 'las dos');
    },
  });

  // 3 · La rejilla de múltiplos (tacto, dos condiciones a la vez): del 1 al 30, A son los múltiplos de a y B los de b.
  // Los que están en los dos se ven con las dos marcas; hay que no contarlos dos veces.
  const RM = { a: { x0: 112, x1: 300, y: 184, min: 2, max: 10, paso: 1 }, b: { x0: 112, x1: 300, y: 220, min: 2, max: 10, paso: 1 } };
  const rmCuenta = (v, p) => { let u = 0, d = 0; for (let n = 1; n <= p.n; n++) { const A = n % v.a === 0, B = n % v.b === 0; if (A || B) u++; if (A && B) d++; } return { u, d }; };
  XG.tacto('rejilla-multiplos', {
    guia: [['drag', 'Corre los dos rieles: se marcan los múltiplos de cada número en la rejilla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige de cuánto en cuánto van A y B.', alto: () => 240,
    ini: () => ({ a: 5, b: 5 }),
    asas: () => [asaRiel('a', RM.a), asaRiel('b', RM.b)],
    ok: (v, p) => { const c = rmCuenta(v, p); return c.u === p.union && c.d === p.ambos; },
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `A: múltiplos de ${p.sol[0]}; B: múltiplos de ${p.sol[1]} (o al revés)`,
    aviso: (v, p) => { const c = rmCuenta(v, p); return `Quedaron ${c.u} en alguno y ${c.d} en los dos. Recuerda: en alguno = los de A + los de B − los de los dos.`; },
    bien: (v, p) => { const c = rmCuenta(v, p), A = Math.floor(p.n / v.a), B = Math.floor(p.n / v.b); return `A tiene ${A}, B tiene ${B} y ${c.d} están en los dos: ${A} + ${B} − ${c.d} = ${c.u}.`; },
    dib(v, K, p, f) {
      let s = '';
      for (let n = 1; n <= p.n; n++) {
        const c = (n - 1) % 6, r = Math.floor((n - 1) / 6), x = 60 + c * 44, y = 30 + r * 27, A = n % v.a === 0, B = n % v.b === 0;
        s += K.r(x - 19, y - 12, 38, 23, A ? 'fa' : 'fc', 6) + K.t(x, y + 5, n, 's') + (B ? K.c(x + 14, y - 8, 4.5, 'fG') : '');
      }
      const c = rmCuenta(v, p), ok = c.u === p.union && c.d === p.ambos;
      s += K.f(f, K.t(170, 166, `en alguno: ${c.u} · en los dos: ${c.d}`, ok ? 's to' : 's tf'));
      return s + riel(K, RM.a, `A: de ${v.a} en ${v.a}`, 's ta') + riel(K, RM.b, `B: de ${v.b} en ${v.b}`, 's tg');
    },
  });

  // 4 · El portero (ensayo, de las palabras a la operación): se arma la regla de la puerta con dos perillas sobre el
  // dibujo (la operación y si se toma tal cual o lo contrario) y se abre: pasan los que la cumplen.
  const PO = {
    gente: [['Lía', 'a', 62, 66], ['Tom', 'a', 62, 96], ['Sol', 'ab', 120, 66], ['Iván', 'ab', 120, 96], ['Eva', 'b', 178, 66], ['Noé', 'b', 178, 96], ['Ari', 'n', 40, 138], ['Paz', 'n', 200, 138]],
    op: { x0: 40, x1: 220, y: 188, min: 0, max: 3, paso: 1 }, co: { x0: 40, x1: 150, y: 234, min: 0, max: 1, paso: 1 },
  };
  const OPS = ['A ∪ B', 'A ∩ B', 'A − B', 'B − A'];
  const poRegla = (v, z) => { const A = z === 'a' || z === 'ab', B = z === 'b' || z === 'ab', q = [A || B, A && B, A && !B, B && !A][v.op]; return v.co ? !q : q; };
  const poPasan = v => PO.gente.filter(g => poRegla(v, g[1])).map(g => g[0]);
  const poLogra = (v, p) => PO.gente.every(g => poRegla(v, g[1]) === p.meta.includes(g[1]));
  XG.ensayo('portero-conjuntos', {
    guia: [['drag', 'Corre las dos perillas para armar la regla de la puerta y toca ▶ para abrirla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la regla de la puerta y ábrela.', alto: () => 256, ms: 2400,
    lanza: () => [306, 232],
    ini: () => ({ op: 0, co: 0 }),
    asas: () => [asaRiel('op', PO.op), asaRiel('co', PO.co)],
    logra: (v, p) => poLogra(v, p),
    resultado: (v, p) => {
      if (poLogra(v, p)) return `Pasaron justo los ${poPasan(v).length} que debían.`;
      const c = PO.gente.filter(g => poRegla(v, g[1]) && !p.meta.includes(g[1])).length, f = PO.gente.filter(g => !poRegla(v, g[1]) && p.meta.includes(g[1])).length;
      return `Pasaron ${poPasan(v).length}: ${c} sin permiso y ${f} se quedaron afuera sin deber.`;
    },
    sol: p => ({ ...p.sol }),
    texto: p => `${p.sol.co ? 'lo contrario de ' : ''}${OPS[p.sol.op]}`,
    aviso: () => 'Lee la frase despacio, palabra por palabra: piensa primero quiénes NO deben pasar y busca la operación que los deja por fuera, incluidos los de afuera de los dos círculos.',
    bien: v => `Pasan los de ${v.co ? 'lo contrario de ' : ''}${OPS[v.op]}: ${poPasan(v).join(', ')}.`,
    dib(v, K, p, t) {
      let s = K.r(14, 14, 216, 142, 'fn', 8) + K.c(92, 81, 54, 'fn la') + K.c(148, 81, 54, 'fn lg') + K.t(42, 32, 'A', 'b ta') + K.t(200, 32, 'B', 'b tg');
      s += K.r(262, 40, 16, 100, 'fz', 3) + K.t(306, 30, 'adentro', 's tm');
      let j = 0;
      PO.gente.forEach(([nom, z, x, y]) => {
        const pasa = poRegla(v, z), debe = p.meta.includes(z);
        let X = x, Y = y;
        if (t > 0 && pasa) { const k = j++, u = Math.min(1, t * 1.4); X = K.lerp(x, 306, u); Y = K.lerp(y, 54 + k * 20, u); }
        const cls = t >= 1 && pasa !== debe ? 'ff' : pasa ? 'fa' : 'fc';
        s += K.r(X - 18, Y - 10, 36, 18, cls, 9) + K.t(X, Y + 4, nom, 's');
        if (t >= 1 && pasa !== debe) s += K.t(X + 20, Y - 8, pasa ? '✗' : '!', 's tf', 'start');
      });
      s += riel(K, PO.op) + OPS.map((o, i) => K.t(rx(PO.op, i), 170, o, v.op === i ? 's ta' : 's tm')).join('');
      s += riel(K, PO.co) + K.t(rx(PO.co, 0), 216, 'tal cual', v.co === 0 ? 's ta' : 's tm') + K.t(rx(PO.co, 1), 216, 'lo contrario', v.co === 1 ? 's ta' : 's tm');
      return s;
    },
  });

  // 5 · Cien hogares (tacto): dos franjas de la misma calle de 100 casas; se corre una sobre la otra hasta que queden las
  // casas sin ninguna de las dos cosas que dice la encuesta. Sin regla: la calle se cuenta al comprobar.
  const CH = { x0: 30, u: 2.8 };
  const chX = q => CH.x0 + q * CH.u;
  const chJunta = (o, p) => Math.max(0, Math.min(p.A, o + p.B) - o);
  const chNada = (o, p) => p.casas - (p.A + p.B - chJunta(o, p));
  XG.tacto('cien-hogares', {
    guia: [['drag', 'Corre la franja de abajo sobre la calle: cambia cuántas casas tienen las dos cosas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la segunda franja por la calle.', alto: () => 210,
    ini: p => ({ o: p.casas - p.B }),
    asas: p => [{ k: 'o', min: 0, max: p.casas - p.B, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [chX(v.o + p.B / 2), 105], de: x => (x - CH.x0) / CH.u - p.B / 2 }],
    ok: (v, p) => chNada(v.o, p) === p.nada,
    sol: p => ({ o: p.A - (p.A + p.B - (p.casas - p.nada)) }),
    texto: p => `${p.A + p.B - (p.casas - p.nada)} casas con las dos cosas`,
    aviso: (v, p) => `Quedaron ${chNada(v.o, p)} casas sin nada y deben ser ${p.nada}: piensa cuántas tienen alguna y cuántas se cuentan dos veces.`,
    bien: (v, p) => `Con alguna: ${p.casas - p.nada}. ${p.A} + ${p.B} − ${p.casas - p.nada} = ${chJunta(v.o, p)} tienen las dos.`,
    dib(v, K, p, f) {
      let s = K.t(CH.x0, 36, `${p.An}: ${p.A}`, 's ta', 'start') + K.r(chX(0), 42, p.A * CH.u, 26, 'fa', 4);
      s += K.t(chX(v.o), 86, `${p.Bn}: ${p.B}`, 's tg', 'start') + K.r(chX(v.o), 92, p.B * CH.u, 26, 'fg', 4);
      s += K.l(chX(0), 128, chX(p.casas), 128, 'lm') + K.l(chX(0), 122, chX(0), 134, 'lm') + K.l(chX(p.casas), 122, chX(p.casas), 134, 'lm') + K.t(170, 150, `la calle: ${p.casas} casas`, 's tm');
      const n = chNada(v.o, p), ok = n === p.nada, fin = Math.max(p.A, v.o + p.B);
      s += K.f(f, Array.from({ length: p.casas / 10 + 1 }, (_, k) => K.l(chX(k * 10), 124, chX(k * 10), 132, 'lm')).join('')
        + K.r(chX(fin), 120, (p.casas - fin) * CH.u, 16, ok ? 'fo' : 'ff', 2) + K.t(170, 180, `sin ninguna: ${n}`, ok ? 'b to' : 'b tf')
        + K.l(chX(v.o), 70, chX(v.o), 92, 'lg d') + K.l(chX(Math.min(p.A, v.o + p.B)), 70, chX(Math.min(p.A, v.o + p.B)), 92, 'lg d'));
      return s;
    },
  });

  // 6 · Todos dentro (tacto, de las frases al diagrama): se mueve el círculo de los que bailan hasta que el dibujo diga
  // las tres frases a la vez.
  const TD = { C: [148, 112, 78], P: [258, 112, 46], r: 30, ana: [222, 112], x0: 90, y0: 52, u: 12 };
  const tdPos = v => [TD.x0 + v.x * TD.u, TD.y0 + v.y * TD.u];
  const tdFrases = v => {
    const [x, y] = tdPos(v), dC = Math.hypot(x - TD.C[0], y - TD.C[1]), dP = Math.hypot(x - TD.P[0], y - TD.P[1]), dA = Math.hypot(x - TD.ana[0], y - TD.ana[1]);
    return [dC + TD.r <= TD.C[2], dP < TD.r + TD.P[2], dA > TD.r];
  };
  XG.tacto('todos-dentro', {
    guia: [['drag', 'Arrastra el círculo de los que bailan hasta que el dibujo diga las tres frases.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el círculo de los que bailan.', alto: () => 236,
    ini: () => ({ x: 14, y: 10 }),
    asas: () => [{ k: ['x', 'y'], min: [0, 0], max: [14, 10], paso: [1, 1], cara: XG.asa.xy, en: v => tdPos(v), de: (x, y) => [(x - TD.x0) / TD.u, (y - TD.y0) / TD.u] }],
    ok: v => tdFrases(v).every(Boolean),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: () => 'el círculo de los que bailan dentro del de los que cantan, tocando el de los que pintan y sin tocar a Ana',
    aviso: v => { const f = tdFrases(v); return !f[0] ? 'Si todos los que bailan cantan, el círculo de baile no puede salirse del de canto.' : !f[1] ? 'Algunos que bailan pintan: los dos círculos tienen que compartir un pedazo.' : 'Ana no baila: su punto tiene que quedar afuera del círculo de baile.'; },
    bien: () => 'Baile dentro de canto, con un pedazo en pintura y Ana afuera: las tres frases se cumplen.',
    dib(v, K, p, f) {
      const [x, y] = tdPos(v), fr = tdFrases(v);
      let s = K.r(14, 14, 312, 196, 'fn', 8) + K.c(TD.C[0], TD.C[1], TD.C[2], 'fn la') + K.c(TD.P[0], TD.P[1], TD.P[2], 'fn lg');
      s += K.t(84, 40, 'cantan', 's ta') + K.t(286, 58, 'pintan', 's tg') + K.c(x, y, TD.r, 'fa') + K.t(x, y + 4, 'bailan', 's');
      s += K.c(...TD.ana, 4, 'fF') + K.t(TD.ana[0] + 2, TD.ana[1] + 18, 'Ana', 's tf');
      s += K.f(f, ['dentro', 'comparten', 'Ana afuera'].map((t, i) => K.t([22, 128, 238][i], 228, `${fr[i] ? '✓' : '✗'} ${t}`, fr[i] ? 's to' : 's tf', 'start')).join(''));
      return s;
    },
  });

  // 7 · El tubo de fichas (suelta): se marca hasta dónde llega el tubo y, al soltar, caen las fichas.
  const TU = { y0: 238, u: 6.6, x: 170 };
  const tuY = q => TU.y0 - q * TU.u;
  XG.suelta('tubo-fichas', {
    guia: [['drag', 'Sube la marca del tubo hasta la cantidad que responde y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 262, ms: 1500, pie: 'Sube la marca del tubo y suéltala.',
    asa: () => ({ min: 0, max: 30, paso: 1, ini: 0, cara: XG.asa.v, en: x => [TU.x + 40, tuY(x)], de: (px, py) => (TU.y0 - py) / TU.u }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(TU.x - 22, tuY(30) - 8, 44, 30 * TU.u + 14, 'fc', 10);
      for (let q = 0; q <= 30; q += 5) s += K.l(TU.x - 30, tuY(q), TU.x - 22, tuY(q), 'lm') + K.t(TU.x - 34, tuY(q) + 4, q, 's tm', 'end');
      const lleno = Math.floor(x * Math.min(1, f));
      for (let q = 0; q < lleno; q++) s += K.r(TU.x - 16, tuY(q + 1) + 0.6, 32, TU.u - 1.2, f >= 1 ? (x === t.r ? 'fo' : 'ff') : 'fA', 2);
      s += K.l(TU.x - 26, tuY(x), TU.x + 28, tuY(x), 'la gr');
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || 'No es esa cantidad: dibuja las zonas y llénalas del centro hacia afuera.',
    cuenta: t => `$${t.c}$`,
  });

  // ═════════════ Lección 3 · la escalera de los rebotes ═════════════

  // 1 · La pelota que rebota (ensayo, predice y mira): se pone la marca del odómetro donde se cree que se queda la
  // distancia total (bajando y subiendo) y se suelta la pelota. Seis rebotes no alcanzan para verlo: hay que pensarlo.
  const PR = { piso: 214, u: 3, gx: 262, x0: 40, esc: 17.5 };
  const prLim = p => p.h + 2 * p.h * p.r[0] / (p.r[1] - p.r[0]);
  const prCuenta = (p, k) => { let d = p.h, h = p.h; for (let i = 0; i < k; i++) { h = h * p.r[0] / p.r[1]; d += 2 * h; } return d; };
  // Posición de la pelota y distancia recorrida al tiempo t (0 a 1) de seis rebotes.
  const prVuelo = (p, t) => {
    const altos = [p.h];
    for (let i = 0; i < 6; i++) altos.push(altos[i] * p.r[0] / p.r[1]);
    const dur = altos.map((a, i) => (i ? 2 : 1) * Math.sqrt(a)), tot = dur.reduce((a, b) => a + b, 0);
    let q = t * tot, d = 0;
    for (let i = 0; i < altos.length; i++) {
      const a = altos[i], T = dur[i];
      if (q <= T || i === altos.length - 1) {
        const u = Math.min(1, q / T);
        if (!i) return { y: a * (1 - u * u), d: a * u * u, x: u / altos.length };
        const sub = u < 0.5, w = sub ? 1 - (1 - 2 * u) ** 2 : 1 - (2 * u - 1) ** 2;
        return { y: a * w, d: d + (sub ? a * w : 2 * a - a * w), x: (i + u) / altos.length };
      }
      q -= T; d += i ? 2 * a : a;
    }
    return { y: 0, d, x: 1 };
  };
  XG.ensayo('pelota-rebota', {
    guia: [['drag', 'Pon la marca del odómetro donde crees que se queda el total y toca ▶.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon tu marca en el odómetro y suelta la pelota.', alto: () => 252, ms: 3200, vive: true,
    lanza: () => [314, 234],
    ini: () => ({ m: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [PR.gx, PR.piso - v.m * PR.u], de: (x, y) => (PR.piso - y) / PR.u }],
    logra: (v, p) => Math.abs(v.m - prLim(p)) < 1e-9,
    resultado: (v, p) => {
      const L = prLim(p), d6 = prCuenta(p, 6);
      if (Math.abs(v.m - L) < 1e-9) return 'La cuenta se acerca a tu marca rebote tras rebote, sin pasarla.';
      if (v.m < d6) { let k = 0; while (prCuenta(p, k) < v.m) k++; return k ? `La cuenta pasó tu marca en el rebote ${k}.` : 'La cuenta pasó tu marca en la primera caída.'; }
      return v.m < L ? 'Tras seis rebotes aún no llega a tu marca, pero sigue sumando: la pasará más adelante.' : 'Tras seis rebotes no llega a tu marca, y nunca llegará: los rebotes se achican.';
    },
    sol: p => ({ m: prLim(p) }),
    texto: p => `${N(prLim(p))} m en total`,
    aviso: (v, p) => `Baja ${p.h} m una vez; cada rebote sube y baja, así que cuenta dos veces. Las subidas se acercan a un número: súmalo dos veces y agrega la primera caída.`,
    bien: (v, p) => { const s = prLim(p) - p.h; return `Las subidas se acercan a ${N(s / 2)} m; subir y bajar es ${N(s)} m; con la primera caída: ${p.h} + ${N(s)} = ${N(prLim(p))} m.`; },
    lee: v => `$\\text{tu marca: } ${v.m}\\ \\text{m}$`,
    dib(v, K, p, t, mem) {
      const b = t > 0 ? prVuelo(p, t) : { y: p.h, d: 0, x: 0 }, bx = PR.x0 + 20 + b.x * 150, flota = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.2) * 2;
      let s = K.l(18, PR.piso, 226, PR.piso, 'lm gr') + K.l(PR.x0, PR.piso, PR.x0, PR.piso - p.h * PR.esc, 'lm d') + K.t(PR.x0 - 6, PR.piso - p.h * PR.esc + 4, `${p.h} m`, 's tm', 'end');
      s += K.c(bx, PR.piso - 8 - b.y * PR.esc + flota, 8, 'fF');
      // El odómetro: la cuenta de lo recorrido sube por dentro; afuera, la marca del estudiante y las de antes.
      s += K.r(PR.gx - 10, PR.piso - p.max * PR.u - 6, 20, p.max * PR.u + 6, 'fc', 6) + K.t(PR.gx, PR.piso + 16, '0', 's tm') + K.t(PR.gx, PR.piso - p.max * PR.u - 12, 'recorrido', 's tm');
      if (t > 0) s += K.r(PR.gx - 6, PR.piso - b.d * PR.u, 12, b.d * PR.u, t >= 1 && Math.abs(v.m - prLim(p)) < 1e-9 ? 'fo' : 'fA', 3);
      (mem.rastros || []).forEach(r => { const y = PR.piso - r.v.m * PR.u; s += K.l(PR.gx - 18, y, PR.gx + 18, y, 'lf rastro'); });
      const my = PR.piso - v.m * PR.u;
      s += K.l(PR.gx - 22, my, PR.gx + 16, my, 'lg gr');
      if (t >= 1 && Math.abs(v.m - prLim(p)) < 1e-9) s += K.t(PR.gx - 26, my + 4, 'se acerca', 's to', 'end');
      return s;
    },
  });

  // 2 · La escalera de bloques (tacto, construye con dos condiciones): se sube el primer escalón y el segundo; los demás
  // crecen de a lo mismo. Dos escalones lejanos deben quedar con la altura que dice el enunciado.
  const EB = { piso: 216, u: 4, x0: 34, w: 22, paso: 29 };
  const ebX = n => EB.x0 + (n - 1) * EB.paso;
  const ebH = (v, n) => v.a + (n - 1) * v.d;
  XG.tacto('escalera-bloques', {
    guia: [['drag', 'Sube el primer escalón y el segundo: los demás crecen de a lo mismo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Sube los dos primeros escalones.', alto: () => 240,
    ini: () => ({ a: 2, d: 1 }),
    asas: () => [{ k: 'a', min: 1, max: 14, paso: 1, cara: XG.asa.v, en: v => [ebX(1) + EB.w / 2, EB.piso - v.a * EB.u], de: (x, y) => (EB.piso - y) / EB.u },
      { k: 'd', min: 0, max: 4, paso: 1, cara: XG.asa.v, en: v => [ebX(2) + EB.w / 2, EB.piso - (v.a + v.d) * EB.u], de: (x, y, v) => (EB.piso - y) / EB.u - v.a }],
    ok: (v, p) => ebH(v, p.p[0]) === p.p[1] && ebH(v, p.q[0]) === p.q[1],
    sol: p => { const d = (p.q[1] - p.p[1]) / (p.q[0] - p.p[0]); return { a: p.p[1] - (p.p[0] - 1) * d, d }; },
    texto: p => { const d = (p.q[1] - p.p[1]) / (p.q[0] - p.p[0]); return `primer escalón ${p.p[1] - (p.p[0] - 1) * d} y de a ${d}`; },
    vivo: v => `$a_1 = ${v.a},\\ d = ${v.d}$`,
    aviso: (v, p) => `Así el escalón ${p.p[0]} tiene ${ebH(v, p.p[0])} y el ${p.q[0]}, ${ebH(v, p.q[0])}. Entre los dos hay ${p.q[0] - p.p[0]} saltos iguales: reparte la diferencia entre ellos.`,
    bien: (v, p) => `${p.q[1]} − ${p.p[1]} = ${p.q[1] - p.p[1]} en ${p.q[0] - p.p[0]} saltos: de a ${v.d}. Bajando ${p.p[0] - 1} saltos desde ${p.p[1]}: el primero tiene ${v.a}.`,
    dib(v, K, p, f) {
      let s = K.l(18, EB.piso, 326, EB.piso, 'lm gr');
      for (let n = 1; n <= p.n; n++) {
        const h = ebH(v, n), x = ebX(n), clave = n === p.p[0] || n === p.q[0];
        s += K.r(x, EB.piso - h * EB.u, EB.w, h * EB.u, n <= 2 ? 'fa' : 'fc', 2);
        for (let k = 5; k < h; k += 5) s += K.l(x, EB.piso - k * EB.u, x + EB.w, EB.piso - k * EB.u, 'lr');
        s += K.t(x + EB.w / 2, EB.piso + 16, n, clave ? 's tg' : 's tm');
        if (clave) s += K.f(f, K.t(x + EB.w / 2, EB.piso - h * EB.u - 6, h, h === (n === p.p[0] ? p.p[1] : p.q[1]) ? 's to' : 's tf'));
      }
      return s;
    },
  });

  // 3 · Las ramas (ensayo): un árbol que en cada nivel multiplica sus ramas por lo mismo. Se arma cuántas ramas tiene el
  // primer nivel y por cuánto se multiplica, y se deja crecer: se cuentan los niveles que se conocen.
  const RA = { a: { x0: 110, x1: 250, y: 212, min: 1, max: 5, paso: 1 }, r: { x0: 110, x1: 250, y: 242, min: 1, max: 4, paso: 1 }, y: [178, 136, 94, 52] };
  const raN = (v, k) => v.a * v.r ** (k - 1);
  XG.ensayo('ramas-fractal', {
    guia: [['drag', 'Arma las ramas del primer nivel y por cuánto se multiplican; toca ▶ y crece.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma el árbol y déjalo crecer.', alto: () => 264, ms: 2600,
    lanza: () => [306, 244],
    ini: () => ({ a: 1, r: 1 }),
    asas: () => [asaRiel('a', RA.a), asaRiel('r', RA.r)],
    logra: (v, p) => raN(v, 2) === p.l2 && raN(v, 4) === p.l4,
    resultado: v => `En el nivel 2 salieron ${raN(v, 2)} ramas y en el nivel 4, ${raN(v, 4)}.`,
    sol: p => { const r = Math.round(Math.sqrt(p.l4 / p.l2)); return { a: p.l2 / r, r }; },
    texto: p => { const r = Math.round(Math.sqrt(p.l4 / p.l2)); return `${p.l2 / r} ramas al comienzo, por ${r} en cada nivel`; },
    aviso: () => 'De un nivel al siguiente se multiplica por lo mismo: del nivel 2 al 4 hay dos multiplicaciones, no dos sumas.',
    bien: (v, p) => `${p.l2} · ${v.r} · ${v.r} = ${p.l4}: se multiplica por ${v.r}; y el nivel 1 tiene ${p.l2} ÷ ${v.r} = ${v.a}.`,
    lee: v => `$${v.a} \\cdot ${v.r}^{\\,n-1}$`,
    dib(v, K, p, t) {
      let s = K.l(170, 206, 170, 190, 'lm gr');
      const pos = k => { const n = raN(v, k), w = Math.min(250, 12 * n); return Array.from({ length: n }, (_, i) => [n === 1 ? 170 : 170 - w / 2 + i * w / (n - 1), RA.y[k - 1]]); };
      const P = [1, 2, 3, 4].map(pos);
      for (let k = 1; k <= 4; k++) {
        const vis = k === 1 ? 1 : Math.max(0, Math.min(1, t * 4 - (k - 1) + 1));
        s += K.t(14, RA.y[k - 1] + 4, `nivel ${k}`, 's tm', 'start');
        if (!vis) continue;
        const pts = P[k - 1], ver = Math.ceil(pts.length * vis), r = pts.length > 60 ? 1.6 : 3.2;
        pts.slice(0, ver).forEach(([x, y], i) => {
          if (k === 1) s += K.l(170, 190, x, y, 'lr');
          else if (pts.length <= 64) { const [px, py] = P[k - 2][Math.floor(i / v.r)] || [170, 190]; s += K.l(px, py, x, y, 'lr'); }
          s += K.c(x, y, r, 'fA');
        });
      }
      [[2, p.l2], [4, p.l4]].forEach(([k, n]) => {
        s += K.t(326, RA.y[k - 1] - 12, `debe: ${n}`, 's tg', 'end');
        if (t >= 1) s += K.t(326, RA.y[k - 1] + 18, `salió: ${raN(v, k)}`, raN(v, k) === n ? 's to' : 's tf', 'end');
      });
      return s + riel(K, RA.a, `empieza: ${v.a}`) + riel(K, RA.r, `× ${v.r}`);
    },
  });

  // 4 · La cola de la sucesión (tacto): an = c + k/n. Se mueve la línea a la que se acercan los puntos y el primer
  // término; los puntos de la sucesión se dibujan solos.
  const CS = { x0: 40, dx: 24, y0: 214, u: 13 };
  const csX = n => CS.x0 + (n - 1) * CS.dx;
  const csY = q => CS.y0 - (q + 4) * CS.u;
  const csT = (v, n) => v.c + v.k / n;
  const csTex = (c, k) => `a_n = ${c} ${k < 0 ? '-' : '+'} \\tfrac{${Math.abs(k)}}{n}`;
  XG.tacto('cola-sucesion', {
    guia: [['drag', 'Sube o baja la línea de la derecha y el primer punto: la sucesión se redibuja.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la línea y el primer término.', alto: () => 236,
    ini: () => ({ c: 6, k: 1 }),
    asas: () => [{ k: 'c', min: 0, max: 6, paso: 1, cara: XG.asa.v, en: v => [318, csY(v.c)], de: (x, y) => (CS.y0 - y) / CS.u - 4 },
      { k: 'k', min: -4, max: 4, paso: 1, cara: XG.asa.v, en: v => [csX(1), csY(v.c + v.k)], de: (x, y, v) => (CS.y0 - y) / CS.u - 4 - v.c }],
    ok: (v, p) => v.c === p.lim && Math.abs(csT(v, 2) - p.n2) < 1e-9,
    sol: p => ({ c: p.lim, k: 2 * (p.n2 - p.lim) }),
    texto: p => `$${csTex(p.lim, 2 * (p.n2 - p.lim))}$`,
    vivo: v => `$${csTex(v.c, v.k)}$`,
    aviso: (v, p) => (v.c !== p.lim ? 'La fracción k/n se hace diminuta cuando n crece: la línea a la que se acercan los puntos es el número que va solo.' : `El segundo término es ${v.c} + k/2: haz que dé ${p.n2}.`),
    bien: (v, p) => `${v.c} ${v.k < 0 ? '−' : '+'} ${Math.abs(v.k)}/2 = ${p.n2}; y como ${Math.abs(v.k)}/n se hace diminuta, los términos se acercan a ${v.c}.`,
    dib(v, K, p, f) {
      let s = '';
      for (let q = -4; q <= 10; q += 2) s += K.l(30, csY(q), 306, csY(q), 'ls') + K.t(24, csY(q) + 4, N(q), 's tm', 'end');
      s += K.l(30, csY(v.c), 306, csY(v.c), 'la d');
      for (let n = 1; n <= 12; n++) { s += K.c(csX(n), csY(csT(v, n)), n === 2 ? 5 : 4, n === 2 ? 'fG' : 'fA'); s += K.t(csX(n), CS.y0 + 16, n, 's tm'); }
      s += K.f(f, K.t(csX(2) + 8, csY(csT(v, 2)) - 8, N(csT(v, 2)), Math.abs(csT(v, 2) - p.n2) < 1e-9 ? 's to' : 's tf', 'start') + K.t(300, csY(v.c) - 8, `se acerca a ${v.c}`, v.c === p.lim ? 's to' : 's tf', 'end'));
      return s;
    },
  });

  // 5 · Los palillos (tacto, del patrón a la regla): casitas de palillos que comparten pared. Se arma la regla
  // fijos + por casa · n; al comprobar, la regla cuenta cada figura y la décima.
  const PA = { s: 22, base: 100, fijo: { x0: 112, x1: 300, y: 176, min: 0, max: 6, paso: 1 }, por: { x0: 112, x1: 300, y: 212, min: 1, max: 7, paso: 1 } };
  const paCasas = (K, x0, n) => {
    const s = PA.s, b = PA.base;
    let h = '';
    for (let i = 0; i <= n; i++) h += K.l(x0 + i * s, b, x0 + i * s, b - s, 'la gr');
    for (let i = 0; i < n; i++) {
      const x = x0 + i * s;
      h += K.l(x, b, x + s, b, 'la gr') + K.l(x, b - s, x + s, b - s, 'la gr') + K.l(x, b - s, x + s / 2, b - s - 14, 'la gr') + K.l(x + s / 2, b - s - 14, x + s, b - s, 'la gr');
    }
    return h;
  };
  XG.tacto('palillos-regla', {
    guia: [['drag', 'Corre los dos rieles para armar la regla de los palillos de cada figura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la regla con los dos rieles.', alto: () => 236,
    ini: () => ({ p: 0, q: 1 }),
    asas: () => [asaRiel('p', PA.fijo), asaRiel('q', PA.por)],
    ok: (v, p) => p.fig.every((c, i) => v.p + v.q * (i + 1) === c),
    sol: p => ({ p: 2 * p.fig[0] - p.fig[1], q: p.fig[1] - p.fig[0] }),
    texto: p => `${2 * p.fig[0] - p.fig[1]} + ${p.fig[1] - p.fig[0]}n palillos`,
    vivo: v => `$${v.p} + ${v.q}\\,n$`,
    aviso: v => `Tu regla da ${[1, 2, 3].map(n => v.p + v.q * n).join(', ')}. Cuenta los palillos de cada figura: lo que crece de una a la otra es lo de cada casa.`,
    bien: v => `Cada casa nueva suma ${v.q} palillos y queda ${v.p} de la primera pared: ${v.p} + ${v.q}n. Con 10 casas, ${v.p + 10 * v.q}.`,
    dib(v, K, p, f) {
      let s = '';
      [[24, 1], [74, 2], [146, 3]].forEach(([x, n], i) => {
        s += paCasas(K, x, n) + K.t(x + n * PA.s / 2, PA.base + 18, `figura ${n}`, 's tm');
        const r = v.p + v.q * n;
        s += K.f(f, K.t(x + n * PA.s / 2, PA.base + 36, `regla: ${r}`, r === p.fig[i] ? 's to' : 's tf'));
      });
      s += K.t(296, 84, '…', 'b tm') + K.f(f, K.t(296, 136, `figura 10: ${v.p + 10 * v.q}`, 's ta'));
      return s + riel(K, PA.fijo, 'fijos') + riel(K, PA.por, 'por casa');
    },
  });

  // 6 · La carrera del ahorro (tacto, predice): uno suma lo mismo cada semana y el otro duplica. Se ven las tres primeras
  // semanas; las demás están tapadas. Se pone la marca en la semana en que el que duplica pasa adelante.
  const AC = { x0: 30, dx: 24, piso: 190, sem: { x0: 102, x1: 294, y: 222, min: 4, max: 12, paso: 1 } };
  const acA = (p, n) => p.a * n, acB = n => 2 ** (n - 1);
  const acCruce = p => { let n = 1; while (acB(n) <= acA(p, n)) n++; return n; };
  XG.tacto('ahorro-carrera', {
    guia: [['drag', 'Corre la marca hasta la semana en que crees que el que duplica pasa adelante.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la marca en la semana del adelanto.', alto: () => 244,
    ini: () => ({ s: 4 }),
    asas: () => [{ ...asaRiel('s', AC.sem), en: v => [AC.x0 + (v.s - 1) * AC.dx + 9, AC.sem.y], de: x => (x - AC.x0 - 9) / AC.dx + 1 }],
    ok: (v, p) => v.s === acCruce(p),
    sol: p => ({ s: acCruce(p) }),
    texto: p => `la semana ${acCruce(p)}`,
    aviso: (v, p) => `En la semana ${v.s}, el que suma lleva ${acA(p, v.s)} y el que duplica, ${acB(v.s)}. Sigue la cuenta semana por semana.`,
    bien: (v, p) => `Semana ${v.s - 1}: ${acA(p, v.s - 1)} contra ${acB(v.s - 1)}; semana ${v.s}: ${acA(p, v.s)} contra ${acB(v.s)}. Duplicar termina ganando a sumar.`,
    dib(v, K, p, f) {
      const esc = 0.9, alto = q => Math.min(150, q * esc);
      let s = K.l(18, AC.piso, 326, AC.piso, 'lm gr') + K.t(326, 22, `uno suma ${p.a} cada semana; el otro duplica`, 's tm', 'end');
      for (let n = 1; n <= 12; n++) {
        const x = AC.x0 + (n - 1) * AC.dx, ve = n <= 3 || f * 12 > n - 0.5;
        if (ve) {
          const a = alto(acA(p, n)), b = alto(acB(n));
          s += K.r(x, AC.piso - a, 8, a, 'fa', 2) + K.r(x + 10, AC.piso - b, 8, b, 'fg', 2);
          if (acB(n) * esc > 150) s += K.t(x + 14, AC.piso - 154, '↑', 's tg');
        } else s += K.t(x + 9, AC.piso - 8, '?', 's tm');
        s += K.t(x + 9, AC.piso + 14, n, 's tm');
      }
      const mx = AC.x0 + (v.s - 1) * AC.dx + 9;
      s += K.l(mx, 34, mx, AC.piso, 'lf d');
      s += K.f(f, K.t(mx + (mx > 200 ? -6 : 6), 44, v.s === acCruce(p) ? '✓ aquí pasa adelante' : '✗ no es aquí', v.s === acCruce(p) ? 's to' : 's tf', mx > 200 ? 'end' : 'start'));
      return s + K.t(14, 60, 'suma', 's ta', 'start') + K.t(14, 76, 'duplica', 's tg', 'start') + K.l(AC.sem.x0 - 10, AC.sem.y, AC.sem.x1 + 10, AC.sem.y, 'lm') + K.t(14, AC.sem.y + 4, 'semana', 's tm', 'start');
    },
  });

  // 7 · La rana de los peldaños (suelta): se lleva la rana al peldaño que responde y, al soltarla, salta de uno en uno.
  const RP = { x0: 22, dx: 12, y0: 240, dy: 8.2 };
  const rpX = n => RP.x0 + (n - 1) * RP.dx, rpY = n => RP.y0 - (n - 1) * RP.dy;
  XG.suelta('rana-peldanos', {
    guia: [['drag', 'Lleva la rana al peldaño que responde y suéltala: sube saltando.', { tile: '●', slot: 'ahí' }]],
    alto: 262, ms: 1700, pie: 'Lleva la rana al peldaño y suéltala.',
    asa: () => ({ min: 1, max: 25, paso: 1, ini: 1, cara: XG.asa.h, en: x => [rpX(x), rpY(x) - 14], de: px => (px - RP.x0) / RP.dx + 1 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = '';
      for (let n = 1; n <= 25; n++) {
        const X = rpX(n), Y = rpY(n);
        s += K.pl([[X - 6, Y + RP.dy], [X - 6, Y], [X + 6, Y]], 'lm');
        if (n % 5 === 0 || n === 1) s += K.t(X + 4, Y + 16, n, 's tm');
      }
      const k = f > 0 ? 1 + (x - 1) * Math.min(1, f) : x, base = Math.min(24, Math.floor(k)), u = k - base;
      const X = K.lerp(rpX(base), rpX(base + 1), u), Y = K.lerp(rpY(base), rpY(base + 1), u) - 6 - Math.sin(Math.PI * u) * 10;
      s += K.c(X, Y, 6, f >= 1 ? (x === t.r ? 'fo' : 'ff') : 'fG');
      if (f >= 1) s += K.c(rpX(x), rpY(x) + 2, 3, x === t.r ? 'fo' : 'ff');
      return s;
    },
    falla: (t, x) => (t.e && t.e[x]) || 'No es ese peldaño: escribe los primeros términos y busca la regla.',
    cuenta: t => `$${t.c}$`,
  });

  return { pot, rmCuenta, tdFrases, prLim };
})();
;
//#archivo js/games/ma-ecuaciones.js
// Preicfes · Matemáticas · mundo icf-ma-ecuaciones: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Un ambiente por lección: 1 la balanza de la plaza (latón), 2 el taller de máquinas, 3 el puerto de noche con sus faros,
// 4 la zona de carga. Nada dice la respuesta mientras se arma: la escena corre (o se revela) al lanzar o al comprobar.
const MAEC = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const T = x => String(Math.round(x * 100) / 100);
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const tramo = (t, a, b) => lim((t - a) / (b - a), 0, 1);
  const suave = t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  const guia = texto => [['drag', texto, { tile: '●', slot: 'ahí' }]];
  // Una expresión con cajas y pesas: 3x + 2, x, 10, 0.
  const expr = (A, B, x = 'x') => { const a = A ? `${A === 1 ? '' : A}${x}` : ''; return a && B ? `${a} + ${B}` : a || `${B}`; };
  const signo = b => `${b < 0 ? '-' : '+'} ${Math.abs(b)}`;

  // ─────────────────────────────────────────────── lección 1 · la balanza de la plaza
  // Balanza de platos: la cruz gira en (cx, by); `th` en grados, positivo = baja la izquierda. iz/de dibujan sobre cada plato.
  const balanza = (K, o) => {
    const r = o.th * Math.PI / 180, dx = o.L * Math.cos(r), dy = o.L * Math.sin(r);
    const L = [o.cx - dx, o.by + dy], R = [o.cx + dx, o.by - dy], pl = [L[0], o.py + dy], pr = [R[0], o.py - dy], w = o.w || 104;
    let s = K.p([[o.cx - 34, o.base], [o.cx + 34, o.base], [o.cx + 7, o.by + 8], [o.cx - 7, o.by + 8]], 'fz');
    s += K.r(o.cx - 46, o.base, 92, 8, 'fz', 3);
    [[L, pl], [R, pr]].forEach(([E, P]) => { s += K.l(E[0], E[1], P[0] - w / 2 + 6, P[1], 'lm') + K.l(E[0], E[1], P[0] + w / 2 - 6, P[1], 'lm'); });
    s += K.l(L[0], L[1], R[0], R[1], 'gr') + K.c(o.cx, o.by, 6, 'fk');
    s += K.l(o.cx, o.by, o.cx - 28 * Math.sin(r), o.by - 28 * Math.cos(r), 'lf gr');
    if (o.traba) s += K.r(o.cx - 30, o.by + 6, 16, 12, 'fg', 2) + K.r(o.cx + 14, o.by + 6, 16, 12, 'fg', 2);
    s += (o.iz ? o.iz(pl[0], pl[1]) : '') + (o.de ? o.de(pr[0], pr[1]) : '');
    return s + K.r(pl[0] - w / 2, pl[1], w, 7, 'fz', 3) + K.r(pr[0] - w / 2, pr[1], w, 7, 'fz', 3);
  };
  const caja = (K, x, y, et = '?', cls = 'fa', w = 20, h = 18) => K.r(x - w / 2, y, w, h, cls, 3) + (et ? K.t(x, y + h / 2 + 4, et, 's') : '');
  const pesa = (K, x, y, cls = 'fg') => K.r(x - 9, y, 18, 7, cls, 2);
  const giro = (dif, t) => { const f = lim(dif * 2.6, -15, 15), s = tramo(t, 0.35, 0.9); return dif ? f * suave(s) : 2.5 * Math.sin(s * 14) * (1 - s); };

  // 1 · Quita lo mismo de los dos platos (ensayo). Se arrastra la pila de cajas y la de pesas de cada plato; al lanzar se suelta
  // la traba. Se logra si queda derecha con las cajas solas de un lado y las pesas solas del otro.
  const BQ = { cx: 170, by: 60, L: 85, py: 200, base: 234, hc: 20, hp: 9 };
  const quedan = (v, p) => ({ A: p.a - v.qa, B: p.b - v.qb, C: p.c - v.qc, D: p.d - v.qd });
  const despejada = q => (q.A > 0 && q.B === 0 && q.C === 0 && q.D > 0) || (q.C > 0 && q.D === 0 && q.A === 0 && q.B > 0);
  const pesoBQ = (q, x) => [q.A * x + q.B, q.C * x + q.D];
  XG.ensayo('balanza-quita', {
    guia: guia('Arrastra hacia abajo cada pila para quitar cajas o pesas y toca ▶: se suelta la traba.'),
    pie: 'Quita cajas o pesas de cada plato y suelta la traba.', alto: () => 248, ms: 2400, intentos: 3,
    lanza: () => [312, 222],
    ini: () => ({ qa: 0, qb: 0, qc: 0, qd: 0 }),
    asas: p => [['qa', 'a', BQ.cx - BQ.L - 22, BQ.hc], ['qb', 'b', BQ.cx - BQ.L + 22, BQ.hp], ['qc', 'c', BQ.cx + BQ.L - 22, BQ.hc], ['qd', 'd', BQ.cx + BQ.L + 22, BQ.hp]]
      .map(([k, n, x, h]) => ({ k, min: 0, max: p[n], paso: 1, cara: XG.asa.v, en: v => [x, BQ.py - (p[n] - v[k]) * h], de: (px, py) => p[n] - (BQ.py - py) / h })),
    logra: (v, p) => { const q = quedan(v, p), [l, r] = pesoBQ(q, p.x); return l === r && despejada(q); },
    resultado: (v, p) => {
      const q = quedan(v, p), [l, r] = pesoBQ(q, p.x);
      if (l > r) return 'Bajó la izquierda: de ese lado quitaste menos peso que del otro.';
      if (l < r) return 'Bajó la derecha: de ese lado quitaste menos peso que del otro.';
      if (!despejada(q)) return 'Quedó derecha, pero aún hay cajas y pesas revueltas: falta despejar.';
      const k = q.A || q.C, m = q.D || q.B;
      return `Quedó derecha: ${k} ${k === 1 ? 'caja pesa' : 'cajas pesan'} lo que ${m} pesas.`;
    },
    sol: p => ({ qa: p.c, qb: p.b, qc: p.c, qd: p.b }),
    texto: p => `cada caja pesa ${p.x}`,
    aviso: () => 'Quita lo mismo de los dos platos, cajas de los dos lados y pesas de los dos lados, hasta dejar las cajas solas en un plato y las pesas solas en el otro.',
    bien: (v, p) => { const q = quedan(v, p), k = q.A || q.C, m = q.D || q.B; return `Lo mismo en los dos platos: ${k} ${k === 1 ? 'caja pesa' : 'cajas pesan'} ${m}, así que cada caja pesa ${N(m / k)}.`; },
    lee: (v, p) => { const q = quedan(v, p); return `$${expr(p.a, p.b)} = ${expr(p.c, p.d)} \\;\\to\\; ${expr(q.A, q.B)} = ${expr(q.C, q.D)}$`; },
    dib(v, K, p, t, mem) {
      const q = quedan(v, p), [l, r] = pesoBQ(q, p.x), th = t > 0 ? giro(l - r, t) : 0, va = 1 - tramo(t, 0, 0.3), sale = 24 * tramo(t, 0, 0.3);
      const logro = t >= 1 && l === r && despejada(q), et = logro ? N(p.x) : '?';
      const pila = (n, quita, cajas) => (px, py) => {
        let s = '';
        for (let i = 0; i < n; i++) {
          const h = cajas ? BQ.hc : BQ.hp, x = px + (cajas ? -22 : 22), y = py - (i + 1) * h + 1;
          if (i >= n - quita) s += K.f(va, cajas ? K.r(x - 10, y - sale, 20, 18, 'fn d', 3) : K.r(x - 9, y - sale, 18, 7, 'fn d', 2));
          else s += cajas ? caja(K, x, y, et) : pesa(K, x, y);
        }
        return s;
      };
      let s = balanza(K, { ...BQ, th, traba: t < 0.35,
        iz: (x, y) => pila(p.a, v.qa, true)(x, y) + pila(p.b, v.qb, false)(x, y),
        de: (x, y) => pila(p.c, v.qc, true)(x, y) + pila(p.d, v.qd, false)(x, y) });
      s += pesa(K, 17, 230) + K.t(30, 237, 'pesa de 1 kg', 's tm', 'start');
      mem.rastros.forEach((rr, i) => {
        const [a, b] = pesoBQ(quedan(rr.v, p), p.x);
        s += K.t(8, 16 + i * 14, `${i + 1}: ${a > b ? 'bajó la izquierda' : a < b ? 'bajó la derecha' : 'derecha, sin despejar'}`, 's tm rastro', 'start');
      });
      return s;
    },
  });

  // 2 · La cinta de la frase (tacto): se arma el modelo de barras con bloques x y bloques del número que se suma.
  const CF = { x0: 24, w: 292, y: 58, h: 40 };
  const cinta = (v, p) => {
    const w5 = p.n / p.total * CF.w, wx = (CF.w - v.f * w5) / v.k, out = [];
    if (v.f === v.k) for (let i = 0; i < v.k; i++) out.push(['x', wx], ['n', w5]);
    else { for (let i = 0; i < v.k; i++) out.push(['x', wx]); for (let i = 0; i < v.f; i++) out.push(['n', w5]); }
    return out;
  };
  const dice = (v, p) => (v.f === v.k && v.k > 1 ? `${v.k}(x + ${p.n})` : `${expr(v.k, v.f ? v.f * p.n : 0)}`);
  XG.tacto('cinta-frase', {
    guia: guia('Arrastra las dos palancas: cambian cuántos bloques x y cuántos del número forman la cinta.'),
    pie: 'Arma la cinta con bloques x y bloques del número.', alto: () => 226,
    ini: () => ({ k: 1, f: 0 }),
    asas: p => [{ k: 'k', min: 1, max: p.maxk, paso: 1, cara: XG.asa.h, en: v => [96 + (v.k - 1) / (p.maxk - 1) * 200, 152], de: x => 1 + (x - 96) / 200 * (p.maxk - 1) },
      { k: 'f', min: 0, max: p.maxf, paso: 1, cara: XG.asa.h, en: v => [96 + v.f / p.maxf * 200, 200], de: x => (x - 96) / 200 * p.maxf }],
    ok: (v, p) => v.k === p.k && v.f === p.f, sol: p => ({ k: p.k, f: p.f }), texto: p => p.texto,
    vivo: (v, p) => `$${dice(v, p)} = ${p.total}$`,
    dib(v, K, p, f) {
      let s = K.cota(CF.x0, CF.y - 16, CF.x0 + CF.w, CF.y - 16, '', 'tm') + K.t(170, CF.y - 22, `${p.total}`, 's tg');
      let x = CF.x0;
      const xv = (p.total - v.f * p.n) / v.k;
      cinta(v, p).forEach(([q, w]) => {
        s += K.r(x + 1, CF.y, w - 2, CF.h, q === 'x' ? 'fa' : 'fg', 4) + K.t(x + w / 2, CF.y + 25, q === 'x' ? (f > 0.5 ? N(xv) : 'x') : `${p.n}`, 's');
        x += w;
      });
      if (v.f === v.k && v.k > 1) for (let i = 0; i < v.k; i++) { const w = CF.w / v.k, a = CF.x0 + i * w; s += K.l(a + 4, CF.y + CF.h + 8, a + w - 4, CF.y + CF.h + 8, 'la'); }
      s += K.t(16, 157, 'x', 'b ta', 'start') + K.l(96, 152, 296, 152, 'lm gr') + K.t(16, 205, `+${p.n}`, 'b tg', 'start') + K.l(96, 200, 296, 200, 'lm gr');
      for (let i = 0; i < p.maxk; i++) s += K.l(96 + i / (p.maxk - 1) * 200, 146, 96 + i / (p.maxk - 1) * 200, 158, 'lm');
      for (let i = 0; i <= p.maxf; i++) s += K.l(96 + i / p.maxf * 200, 194, 96 + i / p.maxf * 200, 206, 'lm');
      return s + K.f(f, K.t(170, 128, `x = ${N(xv)}`, 'b ta'));
    },
    aviso: (v, p) => `Tu cinta dice $${dice(v, p)} = ${p.total}$; ${p.mira}`,
    bien: (v, p) => `${p.ok} La cinta dice $${p.texto}$: x vale ${N((p.total - p.f * p.n) / p.k)}.`,
  });

  // 3 · La torre de los seguidos (ensayo): se arrastra el primero de cinco números seguidos; al lanzar se apilan en una torre.
  const TS = { y0: 210, ux: 2.2, ut: 0.72, x0: 34 };
  const sumaS = (v, p) => p.n * v.a + p.n * (p.n - 1) / 2;
  XG.ensayo('torre-seguidos', {
    guia: guia('Arrastra la primera columna: las demás la siguen de uno en uno. Toca ▶ para apilarlas.'),
    pie: 'Mueve la primera columna y apila la torre.', alto: () => 236, ms: 2200,
    lanza: () => [312, 212],
    ini: p => ({ a: p.min }),
    asas: p => [{ k: 'a', min: p.min, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TS.x0 + 10, TS.y0 - v.a * TS.ux], de: (x, y) => (TS.y0 - y) / TS.ux }],
    logra: (v, p) => sumaS(v, p) === p.S,
    resultado: (v, p) => { const s = sumaS(v, p); return s < p.S ? `La torre llegó a ${s}: se quedó corta.` : s > p.S ? `La torre llegó a ${s}: se pasó.` : `La torre llegó justo a ${p.S}.`; },
    sol: p => ({ a: (p.S - p.n * (p.n - 1) / 2) / p.n }),
    texto: p => { const a = (p.S - p.n * (p.n - 1) / 2) / p.n; return `de ${a} a ${a + p.n - 1}`; },
    aviso: (v, p) => `Si los ${p.n} fueran iguales, cada uno valdría ${p.S} ÷ ${p.n}: ese es el del medio. Cada corrida te dijo cuánto faltó o sobró.`,
    bien: (v, p) => `El del medio es ${p.S} ÷ ${p.n} = ${v.a + (p.n - 1) / 2}; van de ${v.a} a ${v.a + p.n - 1}.`,
    lee: (v, p) => `$${Array.from({ length: p.n }, (_, i) => v.a + i).join(' + ')} = ${sumaS(v, p)}$`,
    dib(v, K, p, t, mem) {
      const Ty = TS.y0 - p.S * TS.ut, tx = 236;
      let s = K.l(16, TS.y0, 324, TS.y0, 'lm gr') + K.l(tx - 16, Ty, tx + 52, Ty, 'lg gr d') + K.t(tx + 56, Ty + 4, `${p.S}`, 's tg', 'start');
      mem.rastros.forEach(r => { const y = TS.y0 - sumaS(r.v, p) * TS.ut; s += K.l(tx - 6, y, tx + 42, y, 'la rastro') + K.t(tx - 10, y + 4, `${sumaS(r.v, p)}`, 's tm rastro', 'end'); });
      let alto = 0;
      for (let i = 0; i < p.n; i++) {
        const val = v.a + i, h = val * TS.ux, x = TS.x0 + i * 24, e = tramo(t, i / p.n * 0.8, i / p.n * 0.8 + 0.2), ht = val * TS.ut;
        const X = x + (tx - x) * e, W = 20 + 16 * e, H = h + (ht - h) * e, Y = TS.y0 - H - alto * e;
        s += K.r(X, Y, W, H, 'fa', 3) + (H > 14 ? K.t(X + W / 2, Y + 14, `${val}`, 's') : '');
        if (e >= 1) alto += ht;
      }
      return s;
    },
  });

  // 4 · La línea de las edades (tacto): dos banderas sobre los años; en cada una, mamá e hijo a escala. La diferencia no cambia.
  const LE = p => ({ X: t => 24 + (t - p.min) / (p.max - p.min) * 292, y: 150 });
  const persona = (K, x, base, edad, cls) => { const h = 10 + edad * 1.05; return K.r(x - 5, base - h + 10, 10, h - 10, cls, 4) + K.c(x, base - h + 4, 6, cls); };
  XG.tacto('linea-edades', {
    guia: guia('Arrastra cada bandera sobre los años: las dos personas crecen o se encogen con ella.'),
    pie: 'Arrastra las dos banderas sobre la línea de los años.', alto: () => 226,
    ini: () => ({ t1: 0, t2: 0 }),
    asas: p => { const g = LE(p); return [{ k: 't1', min: p.min, max: p.max, paso: 1, cara: XG.asa.h, en: v => [g.X(v.t1), 182], de: x => p.min + (x - 24) / 292 * (p.max - p.min) },
      { k: 't2', min: p.min, max: p.max, paso: 1, cara: XG.asa.h, en: v => [g.X(v.t2), 210], de: x => p.min + (x - 24) / 292 * (p.max - p.min) }]; },
    ok: (v, p) => p.a + v.t1 === p.k1 * (p.b + v.t1) && p.a + v.t2 === p.k2 * (p.b + v.t2),
    sol: p => ({ t1: (p.a - p.k1 * p.b) / (p.k1 - 1), t2: (p.a - p.k2 * p.b) / (p.k2 - 1) }),
    texto: p => { const t1 = (p.a - p.k1 * p.b) / (p.k1 - 1), t2 = (p.a - p.k2 * p.b) / (p.k2 - 1); return `${t1 < 0 ? `hace ${-t1}` : `en ${t1}`} años y ${t2 < 0 ? `hace ${-t2}` : `en ${t2}`} años`; },
    dib(v, K, p, f) {
      const g = LE(p);
      let s = K.l(16, g.y, 324, g.y, 'lm gr');
      for (let t = p.min; t <= p.max; t++) s += K.l(g.X(t), g.y - (t % 5 ? 3 : 6), g.X(t), g.y + (t % 5 ? 3 : 6), 'lm') + (t % 10 || !t ? '' : K.t(g.X(t), g.y + 20, t > 0 ? `+${t}` : N(t), 's tm'));
      s += K.t(g.X(0), g.y + 20, 'hoy', 's ta');
      s += K.f(0.45, persona(K, g.X(0) - 7, g.y - 4, p.a, 'fc') + persona(K, g.X(0) + 7, g.y - 4, p.b, 'fc'));
      s += K.t(18, 16, `hoy: ${p.na} ${p.a} y ${p.nb} ${p.b}`, 's tm', 'start') + K.t(322, 16, `se llevan ${p.a - p.b}`, 's tg', 'end');
      [['t1', p.k1, 182, 'fa'], ['t2', p.k2, 210, 'fg']].forEach(([k, m, y, cls]) => {
        const x = g.X(v[k]), A = p.a + v[k], B = p.b + v[k];
        s += K.l(x, g.y + 6, x, y - 12, 'la') + K.p([[x, y - 26], [x + 22, y - 21], [x, y - 16]], cls) + K.t(x + 26, y - 17, `×${m}`, 's ta', 'start');
        if (B > 0) s += persona(K, x - 7, g.y - 4, A, cls) + persona(K, x + 7, g.y - 4, B, cls);
        s += K.f(f, K.t(x, k === 't1' ? 36 : 52, `${A} y ${B}`, 's ta'));
      });
      return s;
    },
    aviso: (v, p) => { const A = p.a + v.t1, B = p.b + v.t1, C = p.a + v.t2, D = p.b + v.t2; return A !== p.k1 * B ? `En la bandera ×${p.k1} tendrían ${A} y ${B}: ${A} no es ${p.k1} veces ${B}. La diferencia, ${p.a - p.b}, debe ser ${p.k1 - 1} veces la edad del ${p.nb}.` : `En la bandera ×${p.k2} tendrían ${C} y ${D}: ${C} no es ${p.k2} veces ${D}. La diferencia debe ser ${p.k2 - 1} vez la edad del ${p.nb}.`; },
    bien: (v, p) => `Se llevan ${p.a - p.b} siempre: ${p.a - p.b} = ${p.k1 - 1} · ${p.b + v.t1} y ${p.a - p.b} = ${p.k2 - 1} · ${p.b + v.t2}.`,
  });

  // 5 · La cerca de la huerta (tacto): se arrastra la esquina del rectángulo sobre el papel cuadriculado (1 m por cuadro).
  const CH = { x0: 36, y0: 206, u: 18 };
  XG.tacto('cerca-huerta', {
    guia: guia('Arrastra la esquina de la huerta: cada cuadrito del papel mide un metro.'),
    pie: 'Arrastra la esquina de la huerta.', alto: () => 226,
    ini: () => ({ l: 3, a: 3 }),
    asas: p => [{ k: ['l', 'a'], min: [1, 1], max: [p.lmax, p.amax], paso: [1, 1], r: 14, cara: XG.asa.xy, en: v => [CH.x0 + v.l * CH.u, CH.y0 - v.a * CH.u], de: (x, y) => [(x - CH.x0) / CH.u, (CH.y0 - y) / CH.u] }],
    ok: (v, p) => v.l === p.k * v.a - p.q && 2 * (v.a + v.l) === p.P,
    sol: p => { const a = (p.P / 2 + p.q) / (p.k + 1); return { a, l: p.k * a - p.q }; },
    texto: p => { const a = (p.P / 2 + p.q) / (p.k + 1); return `${a} m de ancho y ${p.k * a - p.q} m de largo`; },
    vivo: v => `$\\text{ancho } ${v.a}, \\text{ largo } ${v.l}$`,
    dib(v, K, p, f) {
      const X = CH.x0 + v.l * CH.u, Y = CH.y0 - v.a * CH.u;
      let s = '';
      for (let i = 0; i <= p.lmax; i++) s += K.l(CH.x0 + i * CH.u, CH.y0 - p.amax * CH.u, CH.x0 + i * CH.u, CH.y0, 'ls');
      for (let j = 0; j <= p.amax; j++) s += K.l(CH.x0, CH.y0 - j * CH.u, CH.x0 + p.lmax * CH.u, CH.y0 - j * CH.u, 'ls');
      s += K.r(CH.x0, Y, v.l * CH.u, v.a * CH.u, 'su', 2) + K.pl([[CH.x0, Y], [X, Y], [X, CH.y0], [CH.x0, CH.y0], [CH.x0, Y]], 'lg gr');
      for (let i = 0; i <= v.l; i++) s += K.c(CH.x0 + i * CH.u, Y, 2.2, 'fG sn') + K.c(CH.x0 + i * CH.u, CH.y0, 2.2, 'fG sn');
      for (let j = 1; j < v.a; j++) s += K.c(CH.x0, CH.y0 - j * CH.u, 2.2, 'fG sn') + K.c(X, CH.y0 - j * CH.u, 2.2, 'fG sn');
      s += K.t(CH.x0 + v.l * CH.u / 2, CH.y0 + 15, `largo ${v.l}`, 's tm') + K.t(CH.x0 - 6, CH.y0 - v.a * CH.u / 2 + 4, `${v.a}`, 's tm', 'end');
      s += K.t(322, CH.y0 + 15, `cerca de ${p.P} m`, 's tg', 'end');
      return s + K.f(f, K.t(322, 16, `2 · (${v.a} + ${v.l}) = ${2 * (v.a + v.l)}`, 's ta', 'end'));
    },
    aviso: (v, p) => (v.l !== p.k * v.a - p.q ? `Con ${v.a} de ancho, el largo debería ser ${p.k} · ${v.a} − ${p.q} = ${p.k * v.a - p.q}, no ${v.l}.` : `El largo sí cumple la regla, pero la cerca da 2 · (${v.a} + ${v.l}) = ${2 * (v.a + v.l)}, no ${p.P}: ancho y largo juntos suman la mitad de la cerca.`),
    bien: (v, p) => `${v.l} = ${p.k} · ${v.a} − ${p.q} y la cerca da 2 · (${v.a} + ${v.l}) = ${p.P} m.`,
  });

  // 6 · La tijera de la cuerda (tacto, gimnasio): se arrastra el corte sobre la regla.
  const TC = p => ({ X: m => 22 + m / p.L * 296, y: 84 });
  XG.tacto('tijera-cuerda', {
    guia: guia('Arrastra la tijera sobre la regla: corta la cuerda en dos trozos.'),
    pie: 'Arrastra la tijera hasta donde hay que cortar.', alto: () => 196,
    ini: () => ({ c: 1 }),
    asas: p => { const g = TC(p); return [{ k: 'c', min: 1, max: p.L - 1, paso: 1, cara: XG.asa.h, en: v => [g.X(v.c), 128], de: x => (x - 22) / 296 * p.L }]; },
    ok: (v, p) => p.L - v.c === p.k * v.c + p.m, sol: p => ({ c: (p.L - p.m) / (p.k + 1) }),
    texto: p => { const c = (p.L - p.m) / (p.k + 1); return `${c} m y ${p.L - c} m`; },
    dib(v, K, p, f) {
      const g = TC(p), X = g.X(v.c);
      let s = '';
      for (let m = 0; m <= p.L; m++) s += K.l(g.X(m), g.y + 10, g.X(m), g.y + (m % 5 ? 15 : 20), 'lm') + (m % 5 ? '' : K.t(g.X(m), g.y + 34, m, 's tm'));
      s += K.l(22, g.y, X - 3, g.y, 'la gr') + K.l(X + 3, g.y, 318, g.y, 'lg gr') + K.l(X, g.y - 14, X, 116, 'lf d');
      if (f > 0) {
        const y = 156, u = 296 / p.L;
        let x = 22;
        for (let i = 0; i < p.k; i++) { s += K.f(f, K.r(x, y, v.c * u, 12, 'fa', 2)); x += v.c * u; }
        s += K.f(f, K.r(x, y, p.m * u, 12, 'ff', 2) + K.r(22, y + 16, (p.L - v.c) * u, 12, 'fg', 2) + K.t(x + p.m * u + 4, y + 10, `+${p.m}`, 's tf', 'start'));
      }
      return s + K.t(22, 30, `cuerda de ${p.L} m`, 's tm', 'start');
    },
    aviso: (v, p) => `Quedaron ${v.c} y ${p.L - v.c}: ${p.k} · ${v.c} + ${p.m} = ${p.k * v.c + p.m}, no ${p.L - v.c}. Sin los ${p.m} de más, la cuerda son ${p.k + 1} trozos cortos.`,
    bien: (v, p) => `${p.k} · ${v.c} + ${p.m} = ${p.L - v.c}: los dos trozos suman ${p.L} m.`,
  });

  // 7 · La grúa (suelta, gimnasio): se escoge el peso de cada caja en el medidor de la grúa y, al soltar, las cajas bajan al plato.
  const GC = { cx: 150, by: 64, L: 88, py: 190, base: 222, gx: 314, g0: 196, g1: 40 };
  const contenido = (K, n, m, x, py, et) => {
    let s = '';
    for (let i = 0; i < n; i++) s += caja(K, x - 30 + (i % 3) * 22, py - 19 - Math.floor(i / 3) * 20, et);
    if (m) s += K.r(x + 22, py - 24, 26, 24, 'fg', 6) + K.t(x + 35, py - 8, `${m}`, 's');
    return s;
  };
  XG.suelta('grua-caja', {
    guia: guia('Arrastra el medidor de la grúa al peso de cada caja y suéltalo: la balanza dirá.'),
    alto: 232, ms: 1900, pie: 'Escoge el peso de la caja y suelta.',
    asa: (t, p) => ({ min: 0, max: p.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [GC.gx, GC.g0 - x / p.max * (GC.g0 - GC.g1)], de: (px, py) => (GC.g0 - py) / (GC.g0 - GC.g1) * p.max }),
    meta: t => (t.d - t.b) / (t.a - t.c),
    dib(t, x, K, p, f) {
      const dif = (t.a * x + t.b) - (t.c * x + t.d), th = f > 0 ? giro(dif, f) : 0, et = f > 0 ? N(x) : '?';
      let s = balanza(K, { ...GC, th, traba: f < 0.35, iz: (px, py) => contenido(K, t.a, t.b, px, py, et), de: (px, py) => contenido(K, t.c, t.d, px, py, et) });
      s += K.l(GC.gx, GC.g1, GC.gx, GC.g0, 'lm gr') + K.l(GC.gx - 20, 22, GC.gx + 10, 22, 'gr') + K.l(GC.gx - 20, 22, GC.gx - 20, 32, 'lm');
      for (let k = 0; k <= p.max; k += 5) { const y = GC.g0 - k / p.max * (GC.g0 - GC.g1); s += K.l(GC.gx - 6, y, GC.gx + 6, y, 'lm') + K.t(GC.gx - 10, y + 4, k, 's tm', 'end'); }
      return s + (f === 0 && x ? K.t(GC.gx - 18, GC.g0 - x / p.max * (GC.g0 - GC.g1) - 10, `${x}`, 'b ta', 'end') : '');
    },
    falla: (t, x) => { const l = t.a * x + t.b, r = t.c * x + t.d; return `Con cajas de ${x}, la izquierda pesa ${l} y la derecha ${r}: ${l > r ? 'bajó la izquierda' : 'bajó la derecha'}.`; },
    cuenta: t => `$${expr(t.a, t.b)} = ${expr(t.c, t.d)} \\Rightarrow x = ${T((t.d - t.b) / (t.a - t.c))}$`,
  });

  // ─────────────────────────────────────────────── lección 2 · el taller de máquinas
  // 1 · El engranaje de la regla (ensayo): dos engranajes (× y +) que se pueden poner en cualquier orden. Al lanzar, las tres
  // bolas pasan por la máquina y salen con su número; se logra si salen los tres números de la tabla.
  const ER = { s: [122, 212], gy: 112, y0: 156, y1: 76, ys: [70, 106, 142] };
  const corre = (v, x) => (v.o ? (x + v.b) * v.a : x * v.a + v.b);
  const opTex = (v, k) => (k === 'a' ? `× ${v.a}` : `${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`);
  const rueda = (K, x, y, r, dientes, giroG, cls) => {
    let s = K.c(x, y, r, cls);
    for (let i = 0; i < dientes; i++) { const a = giroG + i * 360 / dientes, [p, q] = K.at(x, y, r, a), [u, w] = K.at(x, y, r + 6, a); s += K.l(p, q, u, w, 'la gr'); }
    return s + K.c(x, y, r - 12, 'fc');
  };
  const regla = v => (v.o ? `${v.a}(x ${signo(v.b)})` : `${v.a}x ${signo(v.b)}`);
  XG.ensayo('engranaje-regla', {
    guia: guia('Sube o baja cada engranaje y mueve la palanca del orden; toca ▶ para pasar las bolas.'),
    pie: 'Arma la regla con los dos engranajes y su orden, y pasa las bolas.', alto: () => 250, ms: 3000, vive: true,
    lanza: () => [312, 226],
    ini: () => ({ a: 1, b: 0, o: 0 }),
    asas: p => [
      { k: 'a', min: p.amin, max: p.amax, paso: 1, cara: XG.asa.v, en: v => [ER.s[v.o], ER.y0 - (v.a - p.amin) / (p.amax - p.amin) * (ER.y0 - ER.y1)], de: (x, y) => p.amin + (ER.y0 - y) / (ER.y0 - ER.y1) * (p.amax - p.amin) },
      { k: 'b', min: p.bmin, max: p.bmax, paso: 1, cara: XG.asa.v, en: v => [ER.s[1 - v.o], ER.y0 - (v.b - p.bmin) / (p.bmax - p.bmin) * (ER.y0 - ER.y1)], de: (x, y) => p.bmin + (ER.y0 - y) / (ER.y0 - ER.y1) * (p.bmax - p.bmin) },
      { k: 'o', min: 0, max: 1, paso: 1, cara: XG.asa.h, en: v => [140 + v.o * 64, 196], de: x => (x - 140) / 64 },
    ],
    logra: (v, p) => p.pares.every(([e, s]) => corre(v, e) === s),
    resultado: (v, p) => { const m = p.pares.filter(([e, s]) => corre(v, e) === s).length; return `Salieron ${p.pares.map(([e]) => N(corre(v, e))).join(', ')}: ${m === p.pares.length ? 'los tres coinciden' : m ? `${m} de 3 coinciden` : 'ninguno coincide'}.`; },
    sol: p => p.sol, texto: p => p.texto,
    aviso: (v, p) => `De una entrada a otra mira cuánto cambia la salida: eso dice el engranaje ×. Después revisa si el + va antes o después. ${p.mira}`,
    bien: v => `La regla es $${regla(v)}$: sirve con las tres entradas de la tabla.`,
    lee: v => `$${v.o ? `(x ${signo(v.b)}) \\cdot ${v.a}` : `x \\cdot ${v.a} ${signo(v.b)}`}$`,
    dib(v, K, p, t, mem) {
      const gira = t > 0 ? t * 900 : (mem.reloj || 0) * 20, ka = v.o ? 1 : 0;
      let s = K.r(76, 78, 182, 72, 'fz', 10) + K.r(84, 86, 166, 56, 'fc', 8);
      s += rueda(K, ER.s[ka], ER.gy, 22, 8, gira, 'fa') + K.t(ER.s[ka], ER.gy + 5, opTex(v, 'a'), 's');
      s += rueda(K, ER.s[1 - ka], ER.gy, 22, 8, -gira, 'fg') + K.t(ER.s[1 - ka], ER.gy + 5, opTex(v, 'b'), 's');
      s += K.l(140, 196, 204, 196, 'lm gr') + K.t(124, 220, 'primero ×', 's tm') + K.t(220, 220, 'primero +', 's tm');
      s += K.t(34, 48, 'entra', 's tm') + K.t(272, 48, 'debe salir', 's tm');
      p.pares.forEach(([e, out], i) => {
        const y = ER.ys[i], e2 = tramo(t, i / 3, (i + 1) / 3);
        s += K.c(34, y, 12, 'fc') + K.t(34, y + 5, e, 's') + K.r(252, y - 11, 40, 22, 'fg', 5) + K.t(272, y + 5, out, 's');
        if (t > 0 && e2 > 0 && e2 < 1) {
          const pasos = [[34, y], [ER.s[0], ER.gy], [ER.s[1], ER.gy], [314, y]], k = Math.min(2, Math.floor(e2 * 3)), u = e2 * 3 - k;
          const [x1, y1] = pasos[k], [x2, y2] = pasos[k + 1], val = k === 0 ? e : k === 1 ? (v.o ? e + v.b : e * v.a) : corre(v, e);
          s += K.c(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 11, 'fA') + K.t(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u + 4, N(val), 's tc');
        }
        if (t > 0 && e2 >= 1) { const bien = corre(v, e) === out; s += K.r(298, y - 11, 36, 22, bien ? 'fo' : 'ff', 5) + K.t(316, y + 5, N(corre(v, e)), 's'); }
      });
      if (mem.rastros.length) s += K.t(170, 20, `antes salió: ${mem.rastros.map(r => p.pares.map(([e]) => N(corre(r.v, e))).join(', ')).join(' · ')}`, 's tm rastro');
      return s;
    },
  });

  // 2 · El rectángulo del producto (tacto): un cuadrado x por x; se estiran la franja de la derecha y la de abajo.
  const RP = { x0: 40, y0: 34, X: 100, u: 12 };
  XG.tacto('rect-producto', {
    guia: guia('Arrastra el borde derecho y el de abajo: cada franja es de barras x por 1.'),
    pie: 'Estira las dos franjas del rectángulo.', alto: () => 248,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, cara: XG.asa.h, en: v => [RP.x0 + RP.X + v.a * RP.u, RP.y0 + RP.X / 2], de: x => (x - RP.x0 - RP.X) / RP.u },
      { k: 'b', min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RP.x0 + RP.X / 2, RP.y0 + RP.X + v.b * RP.u], de: (x, y) => (y - RP.y0 - RP.X) / RP.u }],
    ok: (v, p) => v.a + v.b === p.s && v.a * v.b === p.p, sol: p => p.sol, texto: p => p.texto,
    vivo: v => `$(x + ${v.a})(x + ${v.b})$`,
    dib(v, K, p, f) {
      const { x0, y0, X, u } = RP, R = x0 + X, B = y0 + X;
      let s = K.r(x0, y0, X, X, 'fa', 0) + K.t(x0 + X / 2, y0 + X / 2 + 6, 'x²', 'b');
      for (let i = 0; i < v.a; i++) s += K.r(R + i * u, y0, u, X, 'fg', 0);
      for (let j = 0; j < v.b; j++) s += K.r(x0, B + j * u, X, u, 'fg', 0);
      for (let i = 0; i < v.a; i++) for (let j = 0; j < v.b; j++) s += K.r(R + i * u, B + j * u, u, u, 'ff', 0);
      s += K.t(x0 + X / 2, y0 - 8, 'x', 's tm') + K.t(x0 - 8, y0 + X / 2 + 4, 'x', 's tm', 'end');
      s += K.t(322, 196, 'debe dar', 's tm', 'end') + K.t(322, 216, p.meta, 'b ta', 'end');
      return s + K.f(f, K.t(322, 236, `da x² + ${v.a + v.b}x + ${v.a * v.b}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Tu rectángulo da x² + ${v.a + v.b}x + ${v.a * v.b}: las barras son ${v.a + v.b} y la esquina tiene ${v.a * v.b} cuadritos. Busca dos números que sumen las barras pedidas y que, multiplicados, den la esquina.`,
    bien: (v, p) => `${v.a} + ${v.b} = ${v.a + v.b} barras y ${v.a} · ${v.b} = ${v.a * v.b} cuadritos: ${p.meta} = (x + ${v.a})(x + ${v.b}).`,
  });

  // 3 · La bandeja de semejantes (tacto): arriba la expresión con sus bolsas (la del signo menos, en rojo); abajo se arma lo que queda.
  const BS = { x0: 40, yb: 146, yu: 206, sb: 13, su: 12 };
  const ancho = (nb, nu) => 20 + nb * 11 + Math.ceil(nu / 2) * 11;
  const bolsa = (K, x, y, nb, nu, neg, quita) => {
    let s = K.r(x, y, ancho(nb, nu), 52, neg ? 'ff d' : 'fc', 8);
    for (let i = 0; i < nb; i++) s += K.f(1 - quita, K.r(x + 6 + i * 11, y + 8, 8, 36, neg ? 'ff' : 'fa', 2));
    for (let j = 0; j < nu; j++) s += K.f(1 - quita, K.r(x + 10 + nb * 11 + Math.floor(j / 2) * 11, y + 12 + (j % 2) * 16, 9, 9, neg ? 'ff' : 'fg', 2));
    return s;
  };
  XG.tacto('bandeja-semejantes', {
    guia: guia('Arrastra el final de cada fila de la bandeja: pon las barras x y los cuadritos que quedan.'),
    pie: 'Arma en la bandeja lo que queda al simplificar.', alto: () => 236,
    ini: () => ({ n: 0, m: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.nmax, paso: 1, cara: XG.asa.h, en: v => [BS.x0 + v.n * BS.sb + 8, BS.yb + 18], de: x => (x - BS.x0 - 8) / BS.sb },
      { k: 'm', min: 0, max: p.mmax, paso: 1, cara: XG.asa.h, en: v => [BS.x0 + v.m * BS.su + 8, BS.yu + 5], de: x => (x - BS.x0 - 8) / BS.su }],
    ok: (v, p) => v.n === p.k * p.a - p.c && v.m === p.k * p.b - p.d,
    sol: p => ({ n: p.k * p.a - p.c, m: p.k * p.b - p.d }), texto: p => `${p.k * p.a - p.c}x + ${p.k * p.b - p.d}`,
    vivo: v => `$${v.n}x + ${v.m}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 18, p.tex, 's ta'), x = 14;
      for (let i = 0; i < p.k; i++) { s += bolsa(K, x, 30, p.a, p.b, false, 0); x += ancho(p.a, p.b) + 10; }
      s += K.t(x + 4, 62, '−', 'b tf') + bolsa(K, x + 16, 30, p.c, p.d, true, f);
      s += K.l(14, 124, 326, 124, 'ls') + K.t(326, 140, 'queda', 's tm', 'end');
      for (let i = 0; i < v.n; i++) s += K.r(BS.x0 + i * BS.sb, BS.yb, 9, 36, 'fa', 2);
      for (let j = 0; j < v.m; j++) s += K.r(BS.x0 + j * BS.su, BS.yu, 10, 10, 'fg', 2);
      s += K.t(26, BS.yb + 22, 'x', 's ta', 'end') + K.t(26, BS.yu + 10, '1', 's tg', 'end');
      return s + K.f(f, K.t(322, 170, `${p.k * p.a} − ${p.c} barras`, 's ta', 'end') + K.t(322, 196, `${p.k * p.b} − ${p.d} cuadritos`, 's tg', 'end'));
    },
    aviso: (v, p) => {
      if (v.n === p.k * p.a + p.c || v.m === p.k * p.b + p.d) return 'La bolsa roja lleva un menos delante: lo que tiene se quita, no se suma.';
      if (v.m === p.k * p.b || v.n === p.k * p.a) return 'El menos le quita a la bolsa roja todo lo que tiene: sus barras y también sus cuadritos.';
      if (v.n === p.a - p.c || v.m === p.b - p.d) return `El ${p.k} de adelante multiplica a toda la bolsa: hay ${p.k} bolsas iguales.`;
      return 'Cuenta las barras de todas las bolsas y quita las de la roja; haz lo mismo con los cuadritos.';
    },
    bien: (v, p) => `${p.k} bolsas dan ${p.k * p.a} barras y ${p.k * p.b} cuadritos; la roja quita ${p.c} y ${p.d}: queda ${v.n}x + ${v.m}.`,
  });

  // 4 · El alto común (tacto): las barras y los cuadritos se reparten en filas iguales; lo que no cabe se va a «sobra».
  const AC = { y0: 34, fila: 12, x0: 34 };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  XG.tacto('alto-comun', {
    guia: guia('Arrastra el borde de abajo para cambiar cuántas filas iguales se arman.'),
    pie: 'Cambia el número de filas iguales.', alto: () => 238,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [16, AC.y0 + v.h * AC.fila], de: (x, y) => (y - AC.y0) / AC.fila }],
    ok: (v, p) => v.h === mcd(p.a, p.b), sol: p => ({ h: mcd(p.a, p.b) }), texto: p => { const h = mcd(p.a, p.b); return `${h}(${p.a / h}x + ${p.b / h})`; },
    vivo: v => `$${v.h}$ filas iguales`,
    dib(v, K, p, f) {
      const na = Math.floor(p.a / v.h), nb = Math.floor(p.b / v.h), ra = p.a % v.h, rb = p.b % v.h;
      let s = K.t(170, 20, `${p.a}x + ${p.b}: barras x y cuadritos`, 's ta');
      for (let r = 0; r < v.h; r++) {
        const y = AC.y0 + r * AC.fila;
        for (let i = 0; i < na; i++) s += K.r(AC.x0 + i * 6, y + 1, 4, 10, 'fa', 1);
        for (let j = 0; j < nb; j++) s += K.r(AC.x0 + na * 6 + 10 + j * 7, y + 3, 5, 5, 'fg', 1);
      }
      s += K.l(28, AC.y0, 28, AC.y0 + v.h * AC.fila, 'la gr');
      s += K.r(150, 196, 172, 34, 'ff d', 6) + K.t(160, 190, 'sobra', 's tf', 'start');
      for (let i = 0; i < ra; i++) s += K.r(158 + i * 6, 204, 4, 10, 'fa', 1);
      for (let j = 0; j < rb; j++) s += K.r(158 + ra * 6 + 6 + (j % 16) * 7, 204 + Math.floor(j / 16) * 9 + 2, 5, 5, 'fg', 1);
      return s + K.f(f, K.t(20, 220, `${v.h}(${N(p.a / v.h)}x + ${N(p.b / v.h)})`, 'b ta', 'start'));
    },
    aviso: (v, p) => (p.a % v.h || p.b % v.h ? `Con ${v.h} filas algo sobra: ${v.h} no divide a ${p.a % v.h ? p.a : p.b}.` : `Con ${v.h} filas no sobra nada, pero se pueden armar filas más altas: busca el número más grande que divida a los dos.`),
    bien: (v, p) => `${v.h} divide a ${p.a} y a ${p.b}, y no hay uno mayor: ${p.a}x + ${p.b} = ${v.h}(${p.a / v.h}x + ${p.b / v.h}).`,
  });

  // 5 · La esquina del cuadrado (ensayo): las barras se reparten entre la franja de la derecha y la de abajo, y se escoge cuántos
  // cuadritos van a la esquina. Al lanzar, los cuadritos vuelan a la esquina: se logra si se cierra un cuadrado.
  const EC = { x0: 30, y0: 30, X: 96, u: 11, px: 268, py: 200, hp: 4 };
  XG.ensayo('esquina-cuadrado', {
    guia: guia('Arrastra el borde de la franja y la pila de cuadritos; toca ▶ y van a la esquina.'),
    pie: 'Reparte las barras y escoge cuántos cuadritos van a la esquina.', alto: () => 250, ms: 2200,
    lanza: () => [312, 226],
    ini: () => ({ r: 0, c: 0 }),
    asas: p => [{ k: 'r', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [EC.x0 + EC.X + v.r * EC.u, EC.y0 + EC.X / 2], de: x => (x - EC.x0 - EC.X) / EC.u },
      { k: 'c', min: 0, max: p.cmax, paso: 1, cara: XG.asa.v, en: v => [EC.px, EC.py - v.c * EC.hp], de: (x, y) => (EC.py - y) / EC.hp }],
    logra: (v, p) => 2 * v.r === p.n && v.c === v.r * v.r,
    resultado: (v, p) => { const r = v.r, d = p.n - r, cab = r * d; if (r !== d) return `Las franjas quedaron de ${r} y ${d} barras: la esquina es un rectángulo, no un cuadrado.`; if (v.c < cab) return 'Faltaron cuadritos: la esquina quedó con huecos.'; if (v.c > cab) return 'Sobraron cuadritos: la esquina se llenó y quedaron afuera.'; return `Se cerró un cuadrado de lado x + ${r}.`; },
    sol: p => ({ r: p.n / 2, c: (p.n / 2) ** 2 }), texto: p => `${p.n / 2} barras a cada lado y ${(p.n / 2) ** 2} cuadritos`,
    aviso: (v, p) => `Para un cuadrado las dos franjas deben ser iguales: las ${p.n} barras se parten en dos. La esquina mide lo mismo de ancho que de alto.`,
    bien: (v, p) => `x² + ${p.n}x + ${v.c} = (x + ${v.r})²: ${v.r} barras a cada lado y una esquina de ${v.r} por ${v.r}.`,
    lee: (v, p) => `$x^2 + ${p.n}x + ${v.c}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, X, u } = EC, R = x0 + X, B = y0 + X, d = p.n - v.r;
      let s = K.r(x0, y0, X, X, 'fa', 0) + K.t(x0 + X / 2, y0 + X / 2 + 6, 'x²', 'b');
      for (let i = 0; i < v.r; i++) s += K.r(R + i * u, y0, u, X, 'fg', 0);
      for (let j = 0; j < d; j++) s += K.r(x0, B + j * u, X, u, 'fg', 0);
      s += K.r(R, B, v.r * u, d * u, 'fn d', 0);
      s += K.t(x0, y0 - 10, `${p.n} barras x en total`, 's tm', 'start');
      const cab = v.r * d, e = suave(tramo(t, 0.1, 0.8));
      for (let k = 0; k < v.c; k++) {
        const hx = EC.px - 14, hy = EC.py - (k + 1) * EC.hp, dentro = k < cab;
        const tx = dentro ? R + (k % Math.max(1, v.r)) * u + 1.5 : 236 + (k % 3) * 10, ty = dentro ? B + Math.floor(k / Math.max(1, v.r)) * u + 1.5 : 226 - Math.floor((k - cab) / 3) * 10;
        const w = 28 + (8 - 28) * e, h = EC.hp - 1 + (8 - EC.hp + 1) * e;
        s += K.r(hx + (tx - hx) * e, hy + (ty - hy) * e, w, h, 'ff', 1);
      }
      s += K.t(EC.px, EC.py + 16, 'cuadritos', 's tm');
      mem.rastros.forEach((r, i) => { s += K.t(334, 20 + i * 14, `${i + 1}: ${r.v.r} y ${p.n - r.v.r} · ${r.v.c}`, 's tm rastro', 'end'); });
      return s;
    },
  });

  // 6 · El odómetro de las cifras (tacto, gimnasio): dos tambores, el de las decenas y el de las unidades.
  const OD = { xs: [136, 204], y0: 182, y1: 56 };
  XG.tacto('odometro-cifras', {
    guia: guia('Arrastra cada tambor hacia arriba o hacia abajo para cambiar su cifra.'),
    pie: 'Gira los dos tambores del contador.', alto: () => 212,
    ini: () => ({ a: 1, b: 0 }),
    asas: () => [['a', 0, 1], ['b', 1, 0]].map(([k, i, mn]) => ({ k, min: mn, max: 9, paso: 1, cara: XG.asa.v, en: v => [OD.xs[i] + 40, OD.y0 - v[k] / 9 * (OD.y0 - OD.y1)], de: (x, y) => (OD.y0 - y) / (OD.y0 - OD.y1) * 9 })),
    ok: (v, p) => v.a + v.b === p.S && (10 * v.b + v.a) - (10 * v.a + v.b) === p.D, sol: p => ({ a: (p.S - p.D / 9) / 2, b: (p.S + p.D / 9) / 2 }),
    texto: p => `${10 * (p.S - p.D / 9) / 2 + (p.S + p.D / 9) / 2}`,
    dib(v, K, p, f) {
      let s = K.r(100, 76, 140, 84, 'fz', 10);
      [['a', 0], ['b', 1]].forEach(([k, i]) => {
        const x = OD.xs[i];
        s += K.r(x - 26, 84, 52, 68, 'fc', 6) + K.t(x, 98, N((v[k] + 9) % 10), 's tm') + K.t(x, 128, v[k], 'B') + K.t(x, 148, N((v[k] + 1) % 10), 's tm');
        s += K.l(x + 40, OD.y1, x + 40, OD.y0, 'ls');
      });
      s += K.t(136, 70, 'decenas', 's tm') + K.t(204, 70, 'unidades', 's tm');
      s += K.t(170, 200, `el número: ${10 * v.a + v.b} · al revés: ${f > 0.4 ? 10 * v.b + v.a : '?'}`, 's ta');
      return s + K.t(18, 24, `cifras que suman ${p.S}`, 's tm', 'start') + K.t(18, 42, `al revés crece ${p.D}`, 's tm', 'start');
    },
    aviso: (v, p) => (v.a + v.b !== p.S ? `Tus cifras suman ${v.a + v.b}, no ${p.S}.` : `Al revés da ${10 * v.b + v.a}: cambia en ${(10 * v.b + v.a) - (10 * v.a + v.b)}, no en ${p.D}. Cada cifra que pasa a las decenas vale 10 veces más.`),
    bien: (v, p) => `${v.a} + ${v.b} = ${p.S} y ${10 * v.b + v.a} − ${10 * v.a + v.b} = ${p.D}: el número es 10 · ${v.a} + ${v.b}.`,
  });

  // 7 · La aguja del reemplazo (suelta, gimnasio): se apunta la aguja al número que la máquina va a marcar y se suelta.
  const AG = { cx: 170, cy: 166, r: 116 };
  const angAG = (x, p) => 180 - x / p.max * 180;
  XG.suelta('aguja-reemplazo', {
    guia: guia('Arrastra la punta de la aguja al número que crees que marca la máquina y suéltala.'),
    alto: 214, ms: 1800, pie: 'Apunta la aguja y suelta.',
    asa: (t, p) => ({ min: 0, max: p.max, paso: 1, ini: 0, cara: XG.asa.punto, en: x => XPK.at(AG.cx, AG.cy, AG.r, angAG(x, p)), de: (px, py) => (180 - Math.atan2(AG.cy - py, px - AG.cx) * 180 / Math.PI) / 180 * p.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.arc(AG.cx, AG.cy, AG.r, 0, 180, 'lm gr');
      for (let k = 0; k <= p.max; k += 5) { const [a, b] = K.at(AG.cx, AG.cy, AG.r - 6, angAG(k, p)), [c, d] = K.at(AG.cx, AG.cy, AG.r - (k % 10 ? 12 : 17), angAG(k, p)), [e, g] = K.at(AG.cx, AG.cy, AG.r - 30, angAG(k, p)); s += K.l(a, b, c, d, 'lm') + (k % 10 ? '' : K.t(e, g + 4, k, 's tm')); }
      const [px, py] = K.at(AG.cx, AG.cy, AG.r, angAG(x, p));
      s += K.l(AG.cx, AG.cy, px, py, 'la gr') + K.c(AG.cx, AG.cy, 9, 'fz');
      s += rueda(K, 40, 190, 12, 6, f * 720, 'fa') + rueda(K, 300, 190, 12, 6, -f * 720, 'fa');
      if (f > 0.6) { const ok = x === t.r; s += K.c(AG.cx, AG.cy - 44, 12, ok ? 'fo' : 'ff') + K.t(AG.cx, AG.cy - 39, ok ? '✓' : x > t.r ? '↓' : '↑', 's'); }
      return s + K.t(AG.cx, 200, t.ex, 's ta');
    },
    falla: (t, x) => t.e?.[x] || (x > t.r ? `Con ${x} la luz dice que la máquina marca menos: rehaz la cuenta en orden.` : `Con ${x} la luz dice que la máquina marca más: rehaz la cuenta en orden.`),
    cuenta: t => `$${t.c} = ${t.r}$`,
  });

  // ─────────────────────────────────────────────── lección 3 · el puerto de noche
  // 1 · Los dos faros (ensayo): se pone una lancha en un punto de la cuadrícula. Al lanzar, cada faro la alumbra y dice si su
  // condición se cumple, sobra o falta. Las corridas anteriores quedan marcadas: con dos o tres se halla el punto de las dos.
  const FS = { x0: 36, y0: 214, u: 22 };
  const resto = (e, v) => e[0] * v.x + e[1] * v.y - e[2];
  const dicho = r => (r === 0 ? 'justo' : r > 0 ? `sobran ${r}` : `faltan ${-r}`);
  const termo = (e, v) => `${e[0]} \\cdot ${v.x} ${e[1] < 0 ? '-' : '+'} ${Math.abs(e[1])} \\cdot ${v.y} = ${e[0] * v.x + e[1] * v.y}`;
  XG.ensayo('faros-sistema', {
    guia: guia('Arrastra la lancha a un cruce de la cuadrícula y toca ▶: cada faro dice si su cuenta da justo.'),
    pie: 'Pon la lancha en un punto y deja que los faros la alumbren.', alto: () => 248, ms: 2200, vive: true, intentos: 4,
    lanza: () => [312, 226],
    ini: () => ({ x: 0, y: 0 }),
    asas: p => [{ k: ['x', 'y'], min: [0, 0], max: [p.max, p.max], paso: [1, 1], r: 14, cara: XG.asa.xy, en: v => [FS.x0 + v.x * FS.u, FS.y0 - v.y * FS.u], de: (x, y) => [(x - FS.x0) / FS.u, (FS.y0 - y) / FS.u] }],
    logra: (v, p) => resto(p.e1, v) === 0 && resto(p.e2, v) === 0,
    resultado: (v, p) => `En (${v.x}, ${v.y}): faro 1, ${dicho(resto(p.e1, v))}; faro 2, ${dicho(resto(p.e2, v))}.`,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `(${p.sol[0]}, ${p.sol[1]})`,
    aviso: () => 'Mira lo que dijo cada faro en tus intentos: al mover la lancha un paso a la derecha o arriba, cada cuenta cambia siempre lo mismo. Busca dónde las dos dan justo.',
    bien: (v, p) => `En (${v.x}, ${v.y}) se cumplen las dos: ${p.t1} y ${p.t2}. Es el único punto de las dos rectas.`,
    lee: (v, p) => `$${termo(p.e1, v)}, \\quad ${termo(p.e2, v)}$`,
    dib(v, K, p, t, mem) {
      const X = x => FS.x0 + x * FS.u, Y = y => FS.y0 - y * FS.u, ola = Math.sin((mem.reloj || 0) * 2) * 2;
      let s = '';
      for (let i = 0; i <= p.max; i++) s += K.l(X(i), Y(0), X(i), Y(p.max), 'ls') + K.l(X(0), Y(i), X(p.max), Y(i), 'ls') + K.t(X(i), Y(0) + 15, i, 's tm') + (i ? K.t(X(0) - 8, Y(i) + 4, i, 's tm', 'end') : '');
      const faro = (x, y, n, txt) => K.p([[x - 9, y + 54], [x + 9, y + 54], [x + 5, y + 10], [x - 5, y + 10]], 'fc') + K.r(x - 8, y, 16, 10, 'fG', 2) + K.t(x, y + 70, `faro ${n}`, 's tm') + K.t(x, y + 84, txt, 's tg');
      s += faro(290, 14, 1, p.t1) + faro(290, 104, 2, p.t2);
      mem.rastros.forEach(r => {
        const a = resto(p.e1, r.v), b = resto(p.e2, r.v);
        s += K.c(X(r.v.x), Y(r.v.y), 5, 'fM rastro') + K.t(X(r.v.x) + 7, Y(r.v.y) - 6, `${a > 0 ? '+' : ''}${N(a)} | ${b > 0 ? '+' : ''}${N(b)}`, 's tm rastro', 'start');
      });
      const bx = X(v.x), by = Y(v.y);
      if (t > 0) {
        const e1 = tramo(t, 0, 0.45), e2 = tramo(t, 0.5, 0.95), haz = (fy, e) => K.p([[290, fy], [290 + (bx - 290) * e - 6, fy + (by - fy) * e], [290 + (bx - 290) * e + 6, fy + (by - fy) * e]], 'fg');
        if (e1 > 0) s += haz(19, e1);
        if (e2 > 0) s += haz(109, e2);
        if (e1 >= 1) s += K.t(bx, by - 22, `1: ${dicho(resto(p.e1, v))}`, 's ta');
        if (e2 >= 1) s += K.t(bx, by + 30, `2: ${dicho(resto(p.e2, v))}`, 's ta');
      }
      return s + `<g transform="translate(0 ${K.n(t > 0 ? 0 : ola)})">` + K.p([[bx - 12, by - 2], [bx + 12, by - 2], [bx + 7, by + 6], [bx - 7, by + 6]], 'fA') + K.l(bx, by - 2, bx, by - 14, 'la') + '</g>';
    },
  });

  // 2 · Los recibos (tacto): dos recibos con lo mismo de una cosa; se cuelgan las etiquetas de precio.
  const RR = { xs: [258, 308], y0: 206, y1: 96 };
  const cuaderno = (K, x, y) => K.r(x, y, 18, 24, 'fa', 2) + K.l(x + 4, y + 2, x + 4, y + 22, 'lm');
  const lapiz = (K, x, y) => K.p([[x, y + 24], [x + 6, y + 24], [x + 6, y + 6], [x + 3, y], [x, y + 6]], 'fg');
  XG.tacto('recibos-resta', {
    guia: guia('Arrastra cada etiqueta de precio hacia arriba o hacia abajo.'),
    pie: 'Mueve las dos etiquetas de precio.', alto: () => 232,
    ini: () => ({ c: 0, l: 0 }),
    asas: p => [['c', 0], ['l', 1]].map(([k, i]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RR.xs[i], RR.y0 - v[k] / p.max * (RR.y0 - RR.y1)], de: (x, y) => (RR.y0 - y) / (RR.y0 - RR.y1) * p.max })),
    ok: (v, p) => p.r.every(([a, b, t]) => a * v.c + b * v.l === t), sol: p => p.sol, texto: p => `${p.ec} a ${p.sol.c} y ${p.el} a ${p.sol.l}`,
    dib(v, K, p, f) {
      let s = '';
      p.r.forEach(([a, b, t], k) => {
        const y = 22 + k * 62;
        s += K.r(10, y - 6, 230, 38, 'fc', 6);
        for (let i = 0; i < a; i++) s += cuaderno(K, 18 + i * 22, y);
        for (let j = 0; j < b; j++) s += lapiz(K, 24 + a * 22 + j * 12, y) + (k && j >= p.r[0][1] ? K.r(22 + a * 22 + j * 12, y - 3, 10, 30, 'fn d', 2) : '');
        s += K.t(232, y + 18, `${t}`, 'b', 'end');
        s += K.f(f, K.t(232, y + 48, `${a} · ${v.c} + ${b} · ${v.l} = ${a * v.c + b * v.l}`, 's ta', 'end'));
      });
      [['c', 0, p.ec], ['l', 1, p.el]].forEach(([k, i, et]) => {
        const x = RR.xs[i], y = RR.y0 - v[k] / p.max * (RR.y0 - RR.y1);
        s += K.l(x, RR.y1 - 10, x, RR.y0, 'ls') + K.r(x - 20, y + 14, 40, 20, 'fc', 4) + K.t(x, y + 28, v[k], 's ta') + K.t(x, RR.y0 + 18, et, 's tm');
      });
      return s;
    },
    aviso: (v, p) => { const [[a, b, t], [, d, u]] = p.r; return `Los dos recibos tienen ${a} ${p.ecs}: lo distinto son ${d - b} ${p.els} más y ${u - t} más de precio. Eso dice cuánto vale cada ${p.el}.`; },
    bien: (v, p) => { const [[a, b, t], [, d, u]] = p.r; return `${d - b} ${p.els} más cuestan ${u - t} más: ${v.l} cada uno; y ${t} − ${b} · ${v.l} = ${a * v.c}, ${v.c} cada ${p.ec}.`; },
  });

  // 3 · El terrario (ensayo): nueve animales en fila; la divisoria dice cuántos son arañas. Al lanzar se cuentan las patas.
  const TE = { x0: 26, w: 32, y: 88 };
  const arana = (K, x, y, cls) => { let s = ''; for (let i = 0; i < 4; i++) s += K.l(x, y, x - 13, y - 9 + i * 6, 'lm') + K.l(x, y, x + 13, y - 9 + i * 6, 'lm'); return s + K.c(x, y, 7, cls) + K.c(x, y - 9, 4, cls); };
  const hormiga = (K, x, y, cls) => { let s = ''; for (let i = 0; i < 3; i++) s += K.l(x - 4 + i * 4, y, x - 9 + i * 6, y + 10, 'lm') + K.l(x - 4 + i * 4, y, x - 7 + i * 6, y - 9, 'lm'); return s + K.c(x - 8, y, 4, cls) + K.c(x, y, 3.5, cls) + K.c(x + 8, y, 5, cls); };
  const patas = (v, p) => v.k * p.pa + (p.n - v.k) * p.pb;
  XG.ensayo('patas-terrario', {
    guia: guia('Arrastra la divisoria: a su izquierda son arañas y a su derecha, hormigas. Toca ▶.'),
    pie: 'Mueve la divisoria entre arañas y hormigas y cuenta las patas.', alto: () => 238, ms: 2000,
    lanza: () => [312, 214],
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [TE.x0 + v.k * TE.w, 136], de: x => (x - TE.x0) / TE.w }],
    logra: (v, p) => patas(v, p) === p.T,
    resultado: (v, p) => { const n = patas(v, p); return n === p.T ? `Se contaron ${n} patas: justo.` : `Se contaron ${n} patas: ${n < p.T ? `faltan ${p.T - n}` : `sobran ${n - p.T}`}.`; },
    sol: p => ({ k: (p.T - p.n * p.pb) / (p.pa - p.pb) }), texto: p => { const k = (p.T - p.n * p.pb) / (p.pa - p.pb); return `${k} arañas y ${p.n - k} hormigas`; },
    aviso: (v, p) => `Si todos fueran hormigas habría ${p.n} · ${p.pb} = ${p.n * p.pb} patas. Cada hormiga que se cambia por araña suma ${p.pa - p.pb}.`,
    bien: (v, p) => `Con todas hormigas serían ${p.n * p.pb}; faltan ${p.T - p.n * p.pb} y cada araña suma ${p.pa - p.pb}: ${v.k} arañas.`,
    lee: (v, p) => `$${v.k} \\cdot ${p.pa} + ${p.n - v.k} \\cdot ${p.pb} = ${patas(v, p)}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(10, 44, 320, 78, 'fc', 10);
      for (let i = 0; i < p.n; i++) { const x = TE.x0 + i * TE.w + TE.w / 2, on = tramo(t, 0, 0.7) * p.n > i; s += i < v.k ? arana(K, x, TE.y, on ? 'fG' : 'fa') : hormiga(K, x, TE.y, on ? 'fG' : 'fg'); }
      const dx = TE.x0 + v.k * TE.w;
      s += K.l(dx, 40, dx, 124, 'lf gr') + K.t(dx - 4, 32, 'arañas', 's tm', 'end') + K.t(dx + 4, 32, 'hormigas', 's tm', 'start');
      const total = p.n * Math.max(p.pa, p.pb), W = 250, bx = 30, by = 172, mx = bx + p.T / total * W;
      s += K.r(bx, by, W, 14, 'fc', 4) + K.l(mx, by - 6, mx, by + 20, 'lg gr') + K.t(mx, by - 10, `${p.T} patas`, 's tg');
      mem.rastros.forEach(r => { const x = bx + patas(r.v, p) / total * W; s += K.l(x, by + 2, x, by + 26, 'lm rastro') + K.t(x, by + 38, patas(r.v, p), 's tm rastro'); });
      if (t > 0) s += K.r(bx, by, patas(v, p) / total * W * tramo(t, 0, 0.7), 14, 'fA', 4);
      return s;
    },
  });

  // 4 · Las dos jarras (tacto): se vierte de cada jarra a la del centro; el color dice qué tan concentrado queda.
  const MJ = { xs: [52, 288], top: 44, h: 90 };
  const tinte = (s, a) => s.replace('class="xf fa"', `class="xf fa" style="fill-opacity:${Math.round(a * 100) / 100}"`);
  XG.tacto('mezcla-jarras', {
    guia: guia('Arrastra hacia abajo el nivel de cada jarra para verter en la del centro.'),
    pie: 'Vierte de cada jarra en la del centro.', alto: () => 240,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', 0], ['b', 1]].map(([k, i]) => ({ k, min: 0, max: p.cap, paso: 1, cara: XG.asa.v, en: v => [MJ.xs[i], MJ.top + v[k] / p.cap * MJ.h], de: (x, y) => (y - MJ.top) / MJ.h * p.cap })),
    ok: (v, p) => v.a + v.b === p.L && v.a * p.ca + v.b * p.cb === p.L * p.cm, sol: p => p.sol, texto: p => `${p.sol.a} L de la de ${p.ca} % y ${p.sol.b} L de la de ${p.cb} %`,
    dib(v, K, p, f) {
      let s = '';
      [['a', 0, p.ca], ['b', 1, p.cb]].forEach(([k, i, c]) => {
        const x = MJ.xs[i], lvl = MJ.top + v[k] / p.cap * MJ.h;
        s += tinte(K.r(x - 26, lvl, 52, MJ.top + MJ.h - lvl, 'fa', 0), 0.15 + c / 60);
        s += K.pl([[x - 26, MJ.top - 6], [x - 26, MJ.top + MJ.h], [x + 26, MJ.top + MJ.h], [x + 26, MJ.top - 6]], 'lm') + K.t(x, MJ.top + MJ.h + 18, `${c} % pulpa`, 's tg');
      });
      const L = v.a + v.b, cx = 170, base = 222, alto = 12, nivel = base - L * alto, conc = L ? (v.a * p.ca + v.b * p.cb) / L : 0;
      s += tinte(K.r(cx - 40, nivel, 80, base - nivel, 'fa', 0), 0.12 + conc / 60);
      s += K.pl([[cx - 40, base - (p.L + 4) * alto], [cx - 40, base], [cx + 40, base], [cx + 40, base - (p.L + 4) * alto]], 'lm gr');
      for (let l = 1; l <= p.L + 3; l++) s += K.l(cx + 34, base - l * alto, cx + 40, base - l * alto, 'lm') + (l % 3 ? '' : K.t(cx + 46, base - l * alto + 4, `${l} L`, 's tm', 'start'));
      s += K.t(cx, 22, `quieres ${p.L} L al ${p.cm} %`, 's ta');
      return s + K.f(f, K.t(cx, nivel - 8, L ? `${N(conc)} %` : '', 's ta'));
    },
    aviso: (v, p) => (v.a + v.b !== p.L ? `Hay ${v.a + v.b} L en la jarra, no ${p.L}.` : `Son ${p.L} L, pero la pulpa es ${N(v.a * p.ca / 100)} + ${N(v.b * p.cb / 100)} = ${N((v.a * p.ca + v.b * p.cb) / 100)} L; el ${p.cm} % de ${p.L} es ${N(p.L * p.cm / 100)}.`),
    bien: (v, p) => `${v.a} + ${v.b} = ${p.L} L y la pulpa es ${N(v.a * p.ca / 100)} + ${N(v.b * p.cb / 100)} = ${N(p.L * p.cm / 100)} L, el ${p.cm} %.`,
  });

  // 5 · Sin cruce (tacto): una recta fija; se arrastran los dos extremos de otra para que pase por la estrella y nunca la cruce.
  const SC = { x0: 40, y0: 214, ux: 44, uy: 12, ymin: -6 };
  const X5 = x => SC.x0 + x * SC.ux, Y5 = y => SC.y0 - (y - SC.ymin) * SC.uy;
  XG.tacto('sin-cruce', {
    guia: guia('Arrastra los dos extremos de tu recta: el de la izquierda y el de la derecha.'),
    pie: 'Mueve los extremos de tu recta.', alto: () => 232,
    ini: () => ({ b: 0, e: 0 }),
    asas: () => [{ k: 'b', min: -6, max: 10, paso: 1, cara: XG.asa.v, en: v => [X5(0), Y5(v.b)], de: (x, y) => SC.ymin + (SC.y0 - y) / SC.uy },
      { k: 'e', min: -6, max: 10, paso: 1, cara: XG.asa.v, en: v => [X5(5), Y5(v.e)], de: (x, y) => SC.ymin + (SC.y0 - y) / SC.uy }],
    ok: (v, p) => (v.e - v.b) === 5 * p.m && v.b + p.px * p.m === p.py, sol: p => ({ b: p.py - p.m * p.px, e: p.py - p.m * p.px + 5 * p.m }),
    texto: p => `y = ${p.m}x ${p.py - p.m * p.px < 0 ? '−' : '+'} ${Math.abs(p.py - p.m * p.px)}`,
    dib(v, K, p, f) {
      let s = '';
      for (let x = 0; x <= 5; x++) s += K.l(X5(x), Y5(-6), X5(x), Y5(10), 'ls') + K.t(X5(x), Y5(-6) + 15, x, 's tm');
      for (let y = -6; y <= 10; y += 2) s += K.l(X5(0), Y5(y), X5(5), Y5(y), 'ls') + K.t(X5(0) - 8, Y5(y) + 4, N(y), 's tm', 'end');
      s += K.l(X5(0), Y5(0), X5(5), Y5(0), 'lm');
      const yf = x => p.m * x + p.n, x1 = Math.max(0, (-6 - p.n) / p.m), x2 = Math.min(5, (10 - p.n) / p.m);
      s += K.l(X5(x1), Y5(yf(x1)), X5(x2), Y5(yf(x2)), 'lg gr') + K.t(X5(x2) + 8, Y5(yf(x2)) + 4, p.tf, 's tg', 'start');
      s += `<circle class="xf fn xv-late" cx="${K.n(X5(p.px))}" cy="${K.n(Y5(p.py))}" r="10" style="stroke:var(--gold)"/>` + K.c(X5(p.px), Y5(p.py), 4, 'fG');
      s += K.l(X5(0), Y5(v.b), X5(5), Y5(v.e), 'la gr');
      const m2 = (v.e - v.b) / 5;
      if (f > 0) {
        if (m2 === p.m) s += K.f(f, K.t(330, 30, 'nunca se cruzan', 's ta', 'end'));
        else { const xc = (v.b - p.n) / (p.m - m2), yc = p.m * xc + p.n; s += K.f(f, K.t(330, 30, `se cruzan en x = ${N(xc)}`, 's tf', 'end') + (xc >= 0 && xc <= 5 && yc >= -6 && yc <= 10 ? K.c(X5(xc), Y5(yc), 6, 'fF') : '')); }
      }
      return s;
    },
    aviso: (v, p) => { const m2 = (v.e - v.b) / 5; return m2 !== p.m ? `Tu recta sube ${N(m2)} por cada 1 y la otra ${p.m}: con inclinación distinta, tarde o temprano se cruzan.` : `Ya es paralela, pero no pasa por la estrella (${p.px}, ${p.py}).`; },
    bien: (v, p) => `Misma inclinación, ${p.m} por cada 1, y otro punto de partida: las rectas nunca se cruzan y el sistema no tiene solución.`,
  });

  // 6 · El marcador (tacto, gimnasio): dos barras de puntos; la ventaja y el total no se dicen hasta comprobar.
  const MS = { xs: [110, 220], y0: 204, k: 3.3 };
  XG.tacto('marcador-suma', {
    guia: guia('Arrastra el tope de cada barra para cambiar los puntos de cada equipo.'),
    pie: 'Mueve los puntos de los dos equipos.', alto: () => 232,
    ini: () => ({ m: 0, n: 0 }),
    asas: p => [['m', 0], ['n', 1]].map(([k, i]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MS.xs[i], MS.y0 - v[k] * MS.k], de: (x, y) => (MS.y0 - y) / MS.k })),
    ok: (v, p) => v.m + v.n === p.S && v.m - v.n === p.D, sol: p => ({ m: (p.S + p.D) / 2, n: (p.S - p.D) / 2 }), texto: p => `${(p.S + p.D) / 2} y ${(p.S - p.D) / 2}`,
    dib(v, K, p, f) {
      let s = K.l(60, MS.y0, 280, MS.y0, 'lm gr');
      for (let y = 0; y <= p.max; y += 5) s += K.l(60, MS.y0 - y * MS.k, 280, MS.y0 - y * MS.k, 'ls') + K.t(54, MS.y0 - y * MS.k + 4, y, 's tm', 'end');
      [['m', 0, p.e1, 'fa'], ['n', 1, p.e2, 'fg']].forEach(([k, i, et, cls]) => { const x = MS.xs[i]; s += K.r(x - 24, MS.y0 - v[k] * MS.k, 48, v[k] * MS.k, cls, 3) + K.t(x, MS.y0 + 18, et, 's tm') + K.t(x + 30, MS.y0 - v[k] * MS.k + 4, v[k], 's', 'start'); });
      return s + K.f(f, K.t(330, 30, `suman ${v.m + v.n}`, 's ta', 'end') + K.t(330, 48, `se llevan ${v.m - v.n}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Así suman ${v.m + v.n} y se llevan ${v.m - v.n}. Sin la ventaja de ${p.D}, el total se reparte en dos partes iguales.`,
    bien: (v, p) => `${p.S} − ${p.D} = ${p.S - p.D}, la mitad es ${v.n}; los otros tienen ${v.n} + ${p.D} = ${v.m}.`,
  });

  // 7 · La ventaja (suelta, gimnasio): se arrastra la barra del mayor; al soltar, la del menor se arma con la ventaja y se apilan.
  const LS = { y0: 204, k: 2.6 };
  XG.suelta('lanza-sistema', {
    guia: guia('Arrastra el tope de la barra del mayor y suéltalo: se arma la otra y se apilan.'),
    alto: 228, ms: 1800, pie: 'Sube la barra del mayor y suelta.',
    asa: (t, p) => ({ min: 0, max: p.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [90, LS.y0 - x * LS.k], de: (px, py) => (LS.y0 - py) / LS.k }),
    meta: t => (t.S + t.D) / 2,
    dib(t, x, K, p, f) {
      const ys = LS.y0 - t.S * LS.k;
      let s = K.l(40, LS.y0, 320, LS.y0, 'lm gr') + K.l(220, ys, 320, ys, 'lg gr d') + K.t(318, ys - 6, `${t.S}`, 's tg', 'end');
      s += K.r(70, LS.y0 - x * LS.k, 40, x * LS.k, 'fa', 3) + K.t(90, LS.y0 + 16, t.e1, 's tm') + (x ? K.t(116, LS.y0 - x * LS.k + 4, x, 's ta', 'start') : '');
      const m = Math.max(0, x - t.D), e = tramo(f, 0, 0.4), g = tramo(f, 0.45, 1);
      if (f > 0) {
        s += K.f(e, K.r(150, LS.y0 - m * LS.k, 40, m * LS.k, 'fg', 3) + K.r(150, LS.y0 - x * LS.k, 40, (x - m) * LS.k, 'fn d', 3) + K.t(170, LS.y0 + 16, t.e2, 's tm'));
        s += K.f(g, K.r(250, LS.y0 - x * LS.k, 40, x * LS.k, 'fa', 3) + K.r(250, LS.y0 - x * LS.k - m * LS.k * g, 40, m * LS.k * g, 'fg', 3));
      }
      return s;
    },
    falla: (t, x) => `Con ${x}, el otro tendría ${Math.max(0, x - t.D)} y juntos ${x + Math.max(0, x - t.D)}, no ${t.S}.`,
    cuenta: t => `$(${t.S} + ${t.D}) \\div 2 = ${(t.S + t.D) / 2}$`,
  });

  // ─────────────────────────────────────────────── lección 4 · la zona de carga
  // 1 · El ascensor de carga (ensayo): se arrastra la pila de cajas dentro de la cabina; al lanzar, sube o pita.
  const AS = { x0: 50, w: 104, piso: 222, techo: 70, hc: 5 };
  const carga = (v, p) => p.op + p.caja * v.n;
  XG.ensayo('ascensor-carga', {
    guia: guia('Arrastra el tope de la pila de cajas y toca ▶: el ascensor sube o pita.'),
    pie: 'Carga el ascensor con cajas y ponlo a subir.', alto: () => 244, ms: 2200,
    lanza: () => [312, 220],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [AS.x0 + 70, AS.piso - 4 - v.n * AS.hc], de: (x, y) => (AS.piso - 4 - y) / AS.hc }],
    logra: (v, p) => carga(v, p) <= p.cap && carga(v, p) + p.caja > p.cap,
    resultado: (v, p) => { const c = carga(v, p); return c > p.cap ? `Pitó: ${c} kg pasan de ${p.cap}.` : c + p.caja <= p.cap ? `Subió con ${c} kg, pero aún cabía otra caja.` : `Subió con ${c} kg; con una caja más pasaría de ${p.cap}.`; },
    sol: p => ({ n: Math.floor((p.cap - p.op) / p.caja) }), texto: p => `${Math.floor((p.cap - p.op) / p.caja)} cajas`,
    aviso: (v, p) => `Al peso máximo quítale el del operario y mira cuántas veces cabe una caja de ${p.caja} kg en lo que queda. La parte que sobra no alcanza para otra caja.`,
    bien: (v, p) => `${p.op} + ${p.caja} · ${v.n} = ${carga(v, p)} ≤ ${p.cap}, y con ${v.n + 1} cajas serían ${carga(v, p) + p.caja}: no caben más.`,
    lee: (v, p) => `$${p.op} + ${p.caja} \\cdot ${v.n} = ${carga(v, p)} ${carga(v, p) <= p.cap ? '\\le' : '>'} ${p.cap}$`,
    dib(v, K, p, t, mem) {
      const c = carga(v, p), pasa = c <= p.cap, sube = pasa ? 50 * suave(tramo(t, 0.3, 1)) : 0, tiembla = !pasa && t > 0.3 && t < 1 ? Math.sin(t * 80) * 2 : 0;
      let s = K.l(AS.x0 - 12, 12, AS.x0 - 12, AS.piso + 12, 'lm gr') + K.l(AS.x0 + AS.w + 12, 12, AS.x0 + AS.w + 12, AS.piso + 12, 'lm gr') + K.l(AS.x0 - 20, AS.piso + 12, AS.x0 + AS.w + 20, AS.piso + 12, 'lm gr');
      s += `<g transform="translate(${K.n(tiembla)} ${K.n(-sube)})">`;
      s += K.r(AS.x0, AS.techo, AS.w, AS.piso - AS.techo + 4, 'fc', 4) + K.l(AS.x0 + AS.w / 2, 12, AS.x0 + AS.w / 2, AS.techo, 'lm');
      s += K.c(AS.x0 + 18, AS.piso - 52, 7, 'fz') + K.r(AS.x0 + 11, AS.piso - 44, 14, 40, 'fz', 4);
      for (let i = 0; i < v.n; i++) s += K.r(AS.x0 + 46, AS.piso - (i + 1) * AS.hc, 48, AS.hc - 1, 'fg', 1);
      s += '</g>';
      if (t > 0.3) s += K.c(AS.x0 + AS.w / 2, 24, 7, pasa ? 'fo' : 'ff');
      s += K.t(184, 34, `máximo ${p.cap} kg`, 's tg', 'start') + K.t(184, 54, `operario ${p.op} kg`, 's tm', 'start') + K.t(184, 72, `cada caja ${p.caja} kg`, 's tm', 'start');
      if (t >= 1) s += K.t(184, 98, `pesó ${c} kg`, 's ta', 'start');
      mem.rastros.forEach((r, i) => { const cc = carga(r.v, p); s += K.t(184, 124 + i * 15, `${r.v.n} cajas: ${cc > p.cap ? 'pitó' : 'subió'}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // 2 · Pinta el borde (tacto): el borde, hacia dónde va y si entra (punto lleno) o no (hueco).
  const PB = { y: 112, X: n => 30 + (n + 6) * 280 / 12 };
  const solPB = p => ({ b: (p.c - p.n) / p.m, d: ((p.op === '>' || p.op === '≥') !== (p.m < 0)) ? 1 : 0, e: p.op === '≥' || p.op === '≤' ? 1 : 0 });
  const cumplePB = (p, x) => { const l = p.n + p.m * x; return p.op === '>' ? l > p.c : p.op === '<' ? l < p.c : p.op === '≥' ? l >= p.c : l <= p.c; };
  XG.tacto('pinta-borde', {
    guia: guia('Arrastra el borde, la flecha de abajo y el aro de arriba: lleno entra, hueco no.'),
    pie: 'Pinta los números que cumplen.', alto: () => 210,
    ini: () => ({ b: 0, d: 1, e: 1 }),
    asas: () => [{ k: 'b', min: -6, max: 6, paso: 1, cara: XG.asa.h, en: v => [PB.X(v.b), PB.y], de: x => (x - 30) * 12 / 280 - 6 },
      { k: 'd', min: 0, max: 1, paso: 1, cara: XG.asa.h, en: v => [v.d ? 300 : 40, 160], de: x => (x - 40) / 260 },
      { k: 'e', min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [PB.X(v.b), 74 - v.e * 22], de: (x, y) => (74 - y) / 22 }],
    ok: (v, p) => { const s = solPB(p); return v.b === s.b && v.d === s.d && v.e === s.e; }, sol: p => solPB(p),
    texto: p => { const s = solPB(p); return `x ${s.d ? 'mayor' : 'menor'} ${s.e ? 'o igual ' : ''}que ${N(s.b)}`; },
    vivo: v => `$x ${v.d ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${T(v.b)}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 26, p.tex, 'b');
      const x = PB.X(v.b);
      s += K.r(v.d ? x : 24, PB.y - 7, v.d ? 316 - x : x - 24, 14, 'fa', 2) + K.l(18, PB.y, 322, PB.y, 'lm');
      for (let n = -6; n <= 6; n++) s += K.l(PB.X(n), PB.y - 5, PB.X(n), PB.y + 5, 'lm') + K.t(PB.X(n), PB.y + 26, N(n), 's tm');
      s += K.c(x, PB.y, 8, v.e ? 'fA' : 'fc') + K.l(x, PB.y - 10, x, 74 - v.e * 22 + 10, 'ls d');
      s += K.ar(170, 160, v.d ? 286 : 54, 160, 'la gr') + K.t(170, 184, v.d ? 'hacia los mayores' : 'hacia los menores', 's tm');
      if (f > 0) p.prueba.forEach(n => { const ok = cumplePB(p, n); s += K.f(f, K.c(PB.X(n), PB.y - 20, 6, ok ? 'fo' : 'ff') + K.t(PB.X(n), PB.y - 32, ok ? 'sí' : 'no', 's')); });
      return s;
    },
    aviso: (v, p) => { const s = solPB(p); return v.b !== s.b ? `El borde no está ahí: despeja como en una ecuación y mira dónde da justo ${p.c}.` : v.d !== s.d ? `Prueba un número de tu lado pintado: no cumple la desigualdad. ${p.m < 0 ? 'Al dividir entre un negativo, el signo se voltea.' : ''}` : `Prueba el borde: con x = ${N(s.b)} da justo ${p.c}, y el signo ${s.e ? 'sí' : 'no'} incluye la igualdad.`; },
    bien: p => 'Borde, lado y punto bien puestos: los puntos verdes cumplen la desigualdad y los rojos no.',
  });

  // 3 · La nota mínima (ensayo): cuatro barras de notas; al lanzar se nivelan como agua hasta el promedio. Notas en décimas.
  const NM = { xs: [70, 130, 190, 250], y0: 200, k: 30 };
  const promedio = (v, p) => (p.notas.reduce((a, b) => a + b, 0) + v.g) / (p.notas.length + 1);
  const minNM = p => p.min * (p.notas.length + 1) - p.notas.reduce((a, b) => a + b, 0);
  XG.ensayo('nota-minima', {
    guia: guia('Arrastra el tope de la última barra a la nota que propones y toca ▶ para promediar.'),
    pie: 'Escoge la cuarta nota y promedia.', alto: () => 244, ms: 2200,
    lanza: () => [312, 222],
    ini: () => ({ g: 0 }),
    asas: () => [{ k: 'g', min: 0, max: 50, paso: 1, cara: XG.asa.v, en: v => [NM.xs[3], NM.y0 - v.g / 10 * NM.k], de: (x, y) => (NM.y0 - y) / NM.k * 10 }],
    logra: (v, p) => v.g === minNM(p),
    resultado: (v, p) => { const m = promedio(v, p) / 10; return v.g < minNM(p) ? `El promedio quedó en ${N(m)}: no alcanza.` : v.g > minNM(p) ? `Promedio ${N(m)}: alcanza, pero con una nota menor también.` : `Promedio ${N(m)}: alcanza, y con menos ya no.`; },
    sol: p => ({ g: minNM(p) }), texto: p => `${N(minNM(p) / 10)}`,
    aviso: (v, p) => `Para un promedio de al menos ${N(p.min / 10)} en ${p.notas.length + 1} notas, entre todas deben sumar ${p.notas.length + 1} · ${N(p.min / 10)}. Quítale lo que ya tienes.`,
    bien: (v, p) => `Las cuatro suman ${N((p.notas.reduce((a, b) => a + b, 0) + v.g) / 10)} = ${p.notas.length + 1} · ${N(p.min / 10)}: ${N(v.g / 10)} es lo mínimo («al menos» incluye el borde).`,
    lee: (v, p) => `$\\dfrac{${[...p.notas, v.g].map(x => T(x / 10)).join(' + ')}}{${p.notas.length + 1}} = ${T(promedio(v, p) / 10)}$`,
    dib(v, K, p, t, mem) {
      const ns = [...p.notas, v.g], m = promedio(v, p), e = suave(tramo(t, 0.15, 0.85));
      let s = K.l(40, NM.y0, 290, NM.y0, 'lm gr');
      for (let k = 0; k <= 5; k++) s += K.l(40, NM.y0 - k * NM.k, 290, NM.y0 - k * NM.k, 'ls') + K.t(34, NM.y0 - k * NM.k + 4, k, 's tm', 'end');
      const yMin = NM.y0 - p.min / 10 * NM.k;
      s += K.l(40, yMin, 300, yMin, 'lg gr d') + K.t(300, yMin - 6, `al menos ${N(p.min / 10)}`, 's tg', 'end');
      mem.rastros.forEach(r => { const y = NM.y0 - promedio(r.v, p) / 10 * NM.k; s += K.l(44, y, 290, y, 'lm rastro') + K.t(44, y - 4, N(promedio(r.v, p) / 10), 's tm rastro', 'start'); });
      ns.forEach((g, i) => {
        const h = (g + (m - g) * e) / 10 * NM.k, x = NM.xs[i];
        s += K.r(x - 20, NM.y0 - h, 40, h, i === 3 ? 'fa' : 'fg', 3) + K.t(x, NM.y0 + 18, N(g / 10), 's');
      });
      if (t >= 1) s += K.t(150, NM.y0 - m / 10 * NM.k - 8, `promedio ${N(m / 10)}`, 's ta');
      return s;
    },
  });

  // 4 · El portón de los enteros (tacto): dos portones en una fila de puestos numerados; los carros parquean entre ellos.
  const PE = { X: n => 30 + (n + 6) * 20, y: 110 };
  const entre = p => { const ok = []; for (let n = -6; n <= 8; n++) { const y = p.a * n + p.b; if (y > p.lo && y <= p.hi) ok.push(n); } return ok; };
  XG.tacto('porton-enteros', {
    guia: guia('Arrastra los dos portones: los carros parquean en los puestos que quedan entre ellos.'),
    pie: 'Mueve los dos portones.', alto: () => 214,
    ini: () => ({ m: 0, M: 0 }),
    asas: () => [{ k: 'm', min: -6, max: 8, paso: 1, cara: XG.asa.h, en: v => [PE.X(v.m) - 10, 152], de: x => (x + 10 - 30) / 20 - 6, limita: v => v.m <= v.M },
      { k: 'M', min: -6, max: 8, paso: 1, cara: XG.asa.h, en: v => [PE.X(v.M) + 10, 186], de: x => (x - 10 - 30) / 20 - 6, limita: v => v.m <= v.M }],
    ok: (v, p) => { const e = entre(p); return v.m === e[0] && v.M === e.at(-1); }, sol: p => { const e = entre(p); return { m: e[0], M: e.at(-1) }; },
    texto: p => { const e = entre(p); return `del ${N(e[0])} al ${N(e.at(-1))}`; },
    dib(v, K, p, f) {
      let s = K.t(170, 26, p.tex, 'b');
      for (let n = -6; n <= 8; n++) {
        const x = PE.X(n);
        s += K.r(x - 9, PE.y - 14, 18, 28, 'fn', 2) + K.t(x, PE.y + 30, N(n), 's tm');
        if (n >= v.m && n <= v.M) s += K.r(x - 7, PE.y - 10, 14, 20, 'fa', 4);
        if (f > 0) { const y = p.a * n + p.b, ok = y > p.lo && y <= p.hi; s += K.f(f, K.t(x, PE.y - 22 - ((n + 6) % 2) * 12, N(y), ok ? 's to' : 's tf')); }
      }
      [[v.m, -10, 152], [v.M, 10, 186]].forEach(([n, dx, y]) => { const x = PE.X(n) + dx; s += K.l(x, PE.y - 20, x, y - 12, 'lf gr'); });
      return s + K.t(18, 206, p.ex, 's tm', 'start');
    },
    aviso: (v, p) => { const e = entre(p), y = n => p.a * n + p.b; return v.m !== e[0] ? `Con ${N(v.m)}, la cuenta da ${N(y(v.m))}${v.m < e[0] ? ': no cumple' : `; también cumple ${N(v.m - 1)}`}. Cuida el borde de la izquierda.` : `Con ${N(v.M)}, la cuenta da ${N(y(v.M))}${v.M > e.at(-1) ? ': no cumple' : `; también cumple ${N(v.M + 1)}`}. Cuida el borde de la derecha.`; },
    bien: (v, p) => `Del ${N(v.m)} al ${N(v.M)} la cuenta queda dentro; ${N(v.m - 1)} y ${N(v.M + 1)} se salen por los bordes.`,
  });

  // 5 · El rango de la mezcla (tacto): dos corchetes sobre la regla de precios, cada uno con su aro (lleno entra, hueco no).
  const RM = { X: q => 30 + q * 20, y: 120 };
  XG.tacto('rango-mezcla', {
    guia: guia('Arrastra los dos corchetes sobre la regla y sus aros: lleno incluye el borde, hueco no.'),
    pie: 'Marca entre qué precios puede quedar la mezcla.', alto: () => 214,
    ini: () => ({ a: 0, ac: 1, b: 14, bc: 1 }),
    asas: () => [
      { k: 'a', min: 0, max: 14, paso: 1, cara: XG.asa.h, en: v => [RM.X(v.a), 160], de: x => (x - 30) / 20, limita: v => v.a < v.b },
      { k: 'b', min: 0, max: 14, paso: 1, cara: XG.asa.h, en: v => [RM.X(v.b), 192], de: x => (x - 30) / 20, limita: v => v.a < v.b },
      { k: 'ac', min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RM.X(v.a), 90 - v.ac * 22], de: (x, y) => (90 - y) / 22 },
      { k: 'bc', min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RM.X(v.b), 90 - v.bc * 22], de: (x, y) => (90 - y) / 22 }],
    ok: (v, p) => v.a === p.pa && v.ac === 0 && v.b === (p.pa + p.pb) / 2 && v.bc === 0,
    sol: p => ({ a: p.pa, ac: 0, b: (p.pa + p.pb) / 2, bc: 0 }), texto: p => `entre ${p.pa} y ${(p.pa + p.pb) / 2} mil, sin los bordes`,
    vivo: v => `$${v.a} ${v.ac ? '\\le' : '<'} p ${v.bc ? '\\le' : '<'} ${v.b}$`,
    dib(v, K, p, f) {
      let s = K.r(RM.X(v.a), RM.y - 6, RM.X(v.b) - RM.X(v.a), 12, 'fa', 2) + K.l(20, RM.y, 320, RM.y, 'lm');
      for (let q = 0; q <= 14; q++) s += K.l(RM.X(q), RM.y - 4, RM.X(q), RM.y + 4, 'lm') + (q % 2 ? '' : K.t(RM.X(q), RM.y + 22, q, 's tm'));
      s += K.t(RM.X(p.pa), 24, p.e1, 's tg') + K.l(RM.X(p.pa), 30, RM.X(p.pa), 40, 'lg') + K.t(RM.X(p.pb), 24, p.e2, 's tg') + K.l(RM.X(p.pb), 30, RM.X(p.pb), 40, 'lg');
      [['a', 'ac'], ['b', 'bc']].forEach(([k, c]) => { const x = RM.X(v[k]); s += K.c(x, RM.y, 7, v[c] ? 'fA' : 'fc') + K.l(x, RM.y - 9, x, 90 - v[c] * 22 + 10, 'ls d'); });
      if (f > 0) p.prueba.forEach(([m, n], i) => { const q = (m * p.pa + n * p.pb) / (m + n), dentro = q > p.pa && q < p.pb && m > n; s += K.f(f, K.c(RM.X(q), RM.y - 26 - (i % 2) * 14, 5, dentro ? 'fo' : 'ff') + K.t(RM.X(q) + 8, RM.y - 22 - (i % 2) * 14, `${m}:${n}`, 's tm', 'start')); });
      return s + K.t(170, 208, p.ex, 's tm');
    },
    aviso: (v, p) => (v.a !== p.pa || v.b !== (p.pa + p.pb) / 2 ? `Piensa en el precio con partes iguales: es el promedio. Con más ${p.n1} queda más cerca de ${p.pa}.` : `Los bordes no entran: con partes iguales no hay «más» ${p.n1}, y sin ${p.n2} no hay mezcla.`),
    bien: (v, p) => `Con partes iguales sería ${(p.pa + p.pb) / 2}; con más ${p.n1} baja, pero nunca llega a ${p.pa}: queda entre ${p.pa} y ${(p.pa + p.pb) / 2}, sin los bordes.`,
  });

  // 6 · Los buses del paseo (tacto, gimnasio): se arrastra el final de la fila de buses; al comprobar, la gente se sube.
  XG.tacto('buses-paseo', {
    guia: guia('Arrastra el último bus de la fila para poner o quitar buses.'),
    pie: 'Pon los buses que hacen falta.', alto: () => 190,
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.h, en: v => [20 + v.n * 30, 132], de: x => (x - 20) / 30 }],
    ok: (v, p) => v.n === Math.ceil(p.P / p.c), sol: p => ({ n: Math.ceil(p.P / p.c) }), texto: p => `${Math.ceil(p.P / p.c)} buses`,
    dib(v, K, p, f) {
      let s = K.t(20, 26, `${p.P} personas · ${p.c} puestos por bus`, 's tm', 'start') + K.l(10, 116, 330, 116, 'lm');
      for (let i = 0; i < v.n; i++) { const x = 18 + i * 30, lleno = Math.max(0, Math.min(1, (p.P - i * p.c) / p.c)) * f; s += K.r(x, 74, 26, 34, 'fc', 5) + K.r(x + 2, 106 - 30 * lleno, 22, 30 * lleno, 'fa', 3) + K.c(x + 6, 111, 3.5, 'fz') + K.c(x + 20, 111, 3.5, 'fz'); }
      if (f > 0) { const faltan = p.P - v.n * p.c; s += K.f(f, K.t(170, 172, faltan > 0 ? `quedan ${faltan} sin puesto` : `sobran ${-faltan} puestos`, faltan > 0 ? 's tf' : 's ta')); }
      return s;
    },
    aviso: (v, p) => (v.n * p.c < p.P ? `Con ${v.n} buses caben ${v.n * p.c}: quedan personas sin puesto, y deben ir todos.` : `Con ${v.n - 1} buses ya caben ${(v.n - 1) * p.c}: sobra un bus.`),
    bien: (v, p) => `${p.P} ÷ ${p.c} = ${N(p.P / p.c)}: con ${v.n - 1} buses no caben todos, así que se redondea hacia arriba a ${v.n}.`,
  });

  // 7 · El límite (suelta, gimnasio): se arrastra la bandera sobre la recta de enteros; al soltar, una bola prueba ese número y su vecino.
  const LL = { X: n => 22 + n * 14.8, y: 120 };
  const vale = (t, x) => { const l = t.n + t.m * x; return t.op === '<' ? l < t.c : t.op === '≤' ? l <= t.c : t.op === '>' ? l > t.c : l >= t.c; };
  XG.suelta('lanza-limite', {
    guia: guia('Arrastra la bandera al número que responde y suéltala: la bola lo prueba con su vecino.'),
    alto: 196, ms: 1900, pie: 'Pon la bandera y suelta.',
    asa: () => ({ min: 0, max: 20, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LL.X(x), 160], de: px => (px - 22) / 14.8 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.l(14, LL.y, 326, LL.y, 'lm gr');
      for (let n = 0; n <= 20; n++) s += K.l(LL.X(n), LL.y - 5, LL.X(n), LL.y + 5, 'lm') + (n % 2 ? '' : K.t(LL.X(n), LL.y + 22, n, 's tm'));
      s += K.l(LL.X(x), LL.y - 40, LL.X(x), 148, 'la') + K.p([[LL.X(x), LL.y - 40], [LL.X(x) + 18, LL.y - 34], [LL.X(x), LL.y - 28]], 'fA');
      if (f > 0) {
        const vec = t.k === 'max' ? x + 1 : x - 1, e1 = tramo(f, 0, 0.5), e2 = tramo(f, 0.5, 1);
        s += K.c(LL.X(x * e1), LL.y - 10 - Math.sin(e1 * Math.PI) * 20, 6, e1 >= 1 ? (vale(t, x) ? 'fo' : 'ff') : 'fG');
        if (e2 > 0 && vec >= 0 && vec <= 20) s += K.c(LL.X(x + (vec - x) * e2), LL.y - 10 - Math.sin(e2 * Math.PI) * 14, 5, e2 >= 1 ? (vale(t, vec) ? 'fo' : 'ff') : 'fG');
      }
      return s + K.t(170, 30, t.ex, 's ta');
    },
    falla: (t, x) => (!vale(t, x) ? `Con ${x} no se cumple: ${t.k === 'max' ? 'te pasaste del límite' : 'aún no alcanza'}.` : `${x} cumple, pero ${t.k === 'max' ? x + 1 : x - 1} también: no es el ${t.k === 'max' ? 'mayor' : 'menor'}.`),
    cuenta: t => `$${t.cu}$`,
  });

  return { N, T, expr, balanza, caja, pesa, rueda, persona };
})();
;
//#archivo js/games/ma-lineal.js
// Preicfes · Matemáticas · mundo icf-ma-lineal: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const MALIN = (() => {
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // espacio que no se parte
  const pesos = x => `$${mil(x)}`;            // en el dibujo
  const plata = x => `${mil(x)} pesos`;        // en las notas (sin $, que en la nota es TeX)

  // Modelo de XG.ensayo · El taxímetro: se arma la tarifa (lo que cobra al subir y lo que cobra por kilómetro) con dos palancas
  // del tablero y se lanza el taxi. En cada recibo el taxímetro marca lo que cobraría esa tarifa. Se logra cuando marca justo lo
  // de los dos recibos: el cobro por kilómetro sale de la diferencia entre recibos, no de probar al azar.
  const T = { x0: 30, u: 27, via: 120, p1: 178, p2: 214, a: 84, w: 150 };
  const kmX = km => T.x0 + km * T.u;
  const rieles = p => ({ b: { y: T.p1, min: p.bmin, max: p.bmax, paso: p.bpaso }, m: { y: T.p2, min: p.mmin, max: p.mmax, paso: p.mpaso } });
  const enRiel = (r, x) => T.a + (x - r.min) / (r.max - r.min) * T.w;
  const deRiel = (r, px) => r.min + (px - T.a) / T.w * (r.max - r.min);
  const cobra = (v, km) => v.b + v.m * km;
  const tarifa = p => { const [[k1, c1], [k2, c2]] = p.recibos, m = (c2 - c1) / (k2 - k1); return { m, b: c1 - m * k1 }; };
  XG.ensayo('taximetro', {
    guia: [['drag', 'Mueve las dos palancas del tablero y toca ▶: el taxi sale y el taxímetro marca cada recibo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma la tarifa con las dos palancas y lanza el taxi.', alto: () => 244, ms: 2600, vive: true,
    lanza: () => [314, 196],
    ini: p => ({ b: p.bmin, m: p.mmin }),
    asas: p => { const R = rieles(p); return ['b', 'm'].map(k => ({ k, min: R[k].min, max: R[k].max, paso: R[k].paso, teclaH: true, cara: XG.asa.h, en: v => [enRiel(R[k], v[k]), R[k].y], de: x => deRiel(R[k], x) })); },
    logra: (v, p) => p.recibos.every(([km, c]) => cobra(v, km) === c),
    resultado: (v, p) => `Tu tarifa cobró ${p.recibos.map(([km]) => `${plata(cobra(v, km))} a los ${km} km`).join(' y ')}.`,
    sol: p => tarifa(p),
    texto: p => { const t = tarifa(p); return `${plata(t.b)} al subir y ${plata(t.m)} por kilómetro`; },
    aviso: (v, p) => { const [[k1, c1], [k2, c2]] = p.recibos; return `Entre los dos recibos hay ${k2 - k1} km más y ${plata(c2 - c1)} más: eso dice cuánto vale cada kilómetro.`; },
    bien: (v, p) => { const [[k1, c1], [k2, c2]] = p.recibos, t = tarifa(p); return `${plata(c2 - c1)} en ${k2 - k1} km son ${plata(t.m)} por km; al subir: ${mil(c1)} − ${k1} × ${mil(t.m)} = ${plata(t.b)}.`; },
    lee: v => `$\\text{cobro} = ${v.b} + ${v.m}\\,x$`,
    dib(v, K, p, t, mem) {
      const R = rieles(p), km = 10 * t, X = kmX(km), ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1.2;
      // La calle con sus kilómetros.
      let s = K.r(16, T.via - 14, 306, 28, 'fz', 6) + K.l(22, T.via, 318, T.via, 'lm d');
      for (let k = 0; k <= 10; k++) s += K.l(kmX(k), T.via + 14, kmX(k), T.via + 19, 'lm') + K.t(kmX(k), T.via + 32, k, 's tm');
      s += K.t(4, T.via + 32, 'km', 's tm', 'start');
      // Los recibos: lo que de verdad se pagó (arriba) y, debajo, lo que marcó cada corrida.
      p.recibos.forEach(([k, c]) => {
        const x = kmX(k);
        s += K.l(x, T.via - 14, x, 40, 'lm') + K.r(x - 34, 18, 68, 22, 'fg', 4) + K.t(x, 33, pesos(c), 's tg');
        mem.rastros.forEach((r, j) => { s += K.t(x + 6, 78 + j * 12, pesos(cobra(r.v, k)), 's tm rastro', 'start'); });
        if (t > 0 && km >= k) { const ok = cobra(v, k) === c; s += K.r(x - 34, 44, 68, 20, ok ? 'bien' : 'mal', 4) + K.t(x, 58, pesos(cobra(v, k)), 's'); }
      });
      // El taxi (respira mientras espera) y su taxímetro.
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.r(X - 18, T.via - 11, 36, 14, 'fA', 4) + K.r(X - 10, T.via - 19, 20, 9, 'fA', 3) + '</g>'
        + K.c(X - 10, T.via + 4, 4, 'fk') + K.c(X + 10, T.via + 4, 4, 'fk');
      if (t > 0) s += K.r(X - 32, T.via - 46, 64, 18, 'fc', 4) + K.t(X, T.via - 33, pesos(cobra(v, km)), 's');
      // El tablero: dos palancas con el valor que armó el estudiante (nunca la respuesta).
      ['b', 'm'].forEach(k => {
        const r = R[k];
        s += K.t(14, r.y + 4, k === 'b' ? 'al subir' : 'por km', 's tm', 'start') + K.l(T.a, r.y, T.a + T.w, r.y, 'lm gr');
        for (let q = r.min; q <= r.max + 1e-9; q += r.paso * 2) s += K.l(enRiel(r, q), r.y - 3, enRiel(r, q), r.y + 3, 'lm');
        s += K.t(T.a + T.w + 8, r.y + 4, pesos(v[k]), 's ta', 'start');
      });
      return s;
    },
  });

  // ── Piezas comunes: un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda) y el valor en miles para los ejes.
  const PL = (x0, y0, w, h, xm, ym) => ({ x0, y0, w, h, xm, ym, X: x => x0 + x / xm * w, Y: y => y0 - y / ym * h, dx: px => (px - x0) / w * xm, dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = 0; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, (o.fx || String)(x), 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, (o.fy || String)(y), 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  const enMil = y => String(Math.round(y / 100) / 10);
  const r2 = x => Math.round(x * 100) / 100;
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const cuesta = (pl, x) => pl[0] + pl[1] * x;

  // ══ icf-ma-lineal-2 · De la situación a la ecuación (la noche del taxi: calle, letreros, recibos) ══

  // El letrero de «primera hora» y «hora adicional»: se arma la recta del cobro (cobro = fijo + por hora · horas) con sus dos
  // extremos. La trampa del examen: la primera hora ya trae una hora de cobro, así que lo fijo NO es lo de la primera hora.
  const LA = p => PL(150, 192, 176, 156, p.xm, p.ym);
  XG.tacto('letrero-adicional', {
    guia: [['drag', 'Arrastra los dos extremos de la recta hasta que cuente lo que dice el letrero.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los dos extremos de la recta.', alto: () => 222,
    ini: () => ({ a: 0, e: 0 }),
    asas: p => { const g = LA(p); return ['a', 'e'].map(k => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(k === 'a' ? 0 : p.xm), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => v.a === p.p1 - p.ad && v.e === p.p1 - p.ad + p.ad * p.xm,
    sol: p => ({ a: p.p1 - p.ad, e: p.p1 - p.ad + p.ad * p.xm }), texto: p => `cobro = ${mil(p.p1 - p.ad)} + ${mil(p.ad)} · horas`,
    vivo: (v, p) => `$\\text{cobro} = ${r2(v.a)} + ${r2((v.e - v.a) / p.xm)}\\,h$`.replace('+ -', '- '),
    dib(v, K, p, f) {
      const g = LA(p), m = (v.e - v.a) / p.xm;
      let s = K.r(10, 34, 124, 132, 'fc', 8) + K.r(10, 34, 124, 24, 'fz', 8) + K.t(72, 51, 'PARQUEADERO', 's tc')
        + K.t(72, 80, 'Primera hora', 's tm') + K.t(72, 100, pesos(p.p1), 'b tg') + K.l(26, 112, 118, 112, 'ls') + K.t(72, 132, 'Hora adicional', 's tm') + K.t(72, 152, pesos(p.ad), 'b tg')
        + K.l(48, 166, 48, 206, 'lm') + K.l(96, 166, 96, 206, 'lm');
      s += rejilla(K, g, 1, 2000, { fy: enMil, ex: 'horas', ey: 'miles de $' }) + K.pl([[g.X(0), g.Y(v.a)], [g.X(p.xm), g.Y(v.e)]], 'la gr');
      for (let h = 1; h <= 3; h++) s += K.f(f, K.c(g.X(h), g.Y(v.a + m * h), 4.5, 'fG') + K.t(g.X(h) + 4, g.Y(v.a + m * h) - 9, pesos(v.a + m * h), 's tg', 'start'));
      return s;
    },
    aviso: (v, p) => { const m = (v.e - v.a) / p.xm; return `Con tu recta, la primera hora cuesta ${plata(v.a + m)} y cada hora más suma ${plata(m)}; el letrero dice ${plata(p.p1)} y ${plata(p.ad)}.`; },
    bien: (v, p) => `Cada hora suma ${plata(p.ad)}; si la primera ya cuesta ${plata(p.p1)}, sin horas quedaría ${plata(p.p1 - p.ad)}: ahí empieza la recta.`,
    lee: (v, p) => `$\\text{cobro} = ${p.p1 - p.ad} + ${p.ad}\\,h$`,
  });

  // El recibo mal impreso: cinco barras (0 a 4 kilos) de una lavandería que cobra fijo más lo mismo por kilo. Una de las de 1 a 4
  // se imprimió mal y la de 0 kilos (lo fijo) está en blanco. Se arreglan arrastrando la punta de las barras.
  const RB = { x: i => 66 + i * 54, y0: 196, h: 142 };
  const rbY = (p, y) => RB.y0 - y / p.max * RB.h;
  const verdad = (p, i) => p.b + p.m * i;
  const KG = [0, 1, 2, 3, 4];
  XG.tacto('recibo-impreso', {
    guia: [['drag', 'Sube o baja la punta de las barras: arregla la mala y pon la de 0 kilos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las barras.', alto: () => 232,
    ini: p => Object.fromEntries(KG.map(i => [`k${i}`, i === 0 ? 0 : i === p.malo ? p.impreso : verdad(p, i)])),
    asas: p => KG.map(i => ({ k: `k${i}`, min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [RB.x(i), rbY(p, v[`k${i}`])], de: (x, y) => (RB.y0 - y) / RB.h * p.max })),
    ok: (v, p) => KG.every(i => v[`k${i}`] === verdad(p, i)),
    sol: p => Object.fromEntries(KG.map(i => [`k${i}`, verdad(p, i)])),
    texto: p => KG.map(i => pesos(verdad(p, i))).join(', '),
    dib(v, K, p, f) {
      let s = `<path class="xf fc" d="M14 16 H326 V214 ${Array.from({ length: 13 }, (_, i) => `L${K.n(326 - (i + 0.5) * 24)} ${i % 2 ? 214 : 222}`).join(' ')} L14 214 Z"/>`
        + K.t(170, 34, 'LAVANDERÍA · recibos del día', 's tm') + K.l(30, RB.y0, 310, RB.y0, 'lm');
      KG.forEach(i => {
        const y = v[`k${i}`], x = RB.x(i), top = rbY(p, y);
        s += K.r(x - 16, top, 32, RB.y0 - top, i === 0 ? 'fg' : 'fa', 2) + K.t(x, RB.y0 + 15, `${i} kg`, 's tm');
        s += y > 0 ? K.t(x, top - 17, pesos(y), 's') : K.t(x, RB.y0 - 22, '?', 'b tm');
        if (f) s += K.f(f, K.c(x, rbY(p, verdad(p, i)), 4, y === verdad(p, i) ? 'fo' : 'fF'));
      });
      return s + K.f(f, K.pl([[RB.x(0), rbY(p, verdad(p, 0))], [RB.x(4), rbY(p, verdad(p, 4))]], 'lo d'));
    },
    aviso: (v, p) => (v[`k${p.malo}`] !== verdad(p, p.malo) ? 'Mira los saltos de un kilo al siguiente: deben ser iguales. Un recibo rompe ese patrón.'
      : v.k0 !== p.b ? 'Lo fijo es lo que se cobra con 0 kilos: devuélvete un salto completo desde el recibo de 1 kilo.' : 'Cambiaste un recibo que estaba bien: solo había uno malo.'),
    bien: (v, p) => `Cada kilo suma ${plata(p.m)}: el de ${p.malo} kilos era ${plata(verdad(p, p.malo))} y sin ropa se cobran ${plata(p.b)} fijos.`,
    lee: (v, p) => `$\\text{cobro} = ${p.b} + ${p.m}\\,k$`,
  });

  // El contador del agua: se gira la aguja hasta la lectura de hoy y se lanza; el contador corre desde la lectura del mes pasado
  // y sale la factura. Lo que se cobra por metro es lo GASTADO (la diferencia de lecturas), no lo que marca el contador.
  const CA = { cx: 88, cy: 120, r: 58 };
  const caAng = (p, r) => 225 - (r - p.antes) / (p.max - p.antes) * 270;
  const caEn = (p, r, rad = CA.r) => { const a = caAng(p, r) * Math.PI / 180; return [CA.cx + rad * Math.cos(a), CA.cy - rad * Math.sin(a)]; };
  const caDe = (p, x, y) => { let a = Math.atan2(CA.cy - y, x - CA.cx) * 180 / Math.PI; if (a < -90) a += 360; return p.antes + (225 - a) / 270 * (p.max - p.antes); };
  const factura = (p, r) => p.fijo + p.m3 * (r - p.antes);
  XG.ensayo('contador-agua', {
    guia: [['turn', 'Gira la aguja hasta la lectura de hoy y toca ▶: el contador corre y sale la factura.', {}]],
    pie: 'Gira la aguja del contador y lánzalo.', alto: () => 222, ms: 2400, vive: true,
    lanza: () => [306, 196],
    ini: p => ({ r: p.antes }),
    asas: p => [{ k: 'r', min: p.antes, max: p.max, paso: 1, cara: XG.asa.punto, en: v => caEn(p, v.r), de: (x, y) => caDe(p, x, y) }],
    logra: (v, p) => factura(p, v.r) === p.total,
    resultado: (v, p) => `Con ${r2(v.r)} en el contador se gastaron ${r2(v.r - p.antes)} m³: la factura saldría por ${plata(factura(p, v.r))}.`,
    sol: p => ({ r: p.antes + (p.total - p.fijo) / p.m3 }), texto: p => `hoy marca ${p.antes + (p.total - p.fijo) / p.m3} m³`,
    aviso: () => 'Se cobra lo gastado desde el mes pasado, no lo que marca el contador. Quita lo fijo a la factura y reparte entre lo de cada m³.',
    bien: (v, p) => { const c = (p.total - p.fijo) / p.m3; return `${mil(p.total)} − ${mil(p.fijo)} = ${mil(p.total - p.fijo)}, entre ${mil(p.m3)}: ${c} m³ gastados. El contador va en ${p.antes} + ${c} = ${p.antes + c}.`; },
    lee: (v, p) => `$${p.fijo} + ${p.m3}\\,(${r2(v.r)} - ${p.antes}) = ${r2(factura(p, v.r))}$`,
    dib(v, K, p, t, mem) {
      const cur = p.antes + (v.r - p.antes) * (t > 0 ? t : 1), gota = ((mem.reloj || 0) * 34) % 26;
      // La tubería con su gota (cae mientras espera) y la carátula del contador.
      let s = K.r(CA.cx - 7, 8, 14, 36, 'fz', 3) + (t > 0 ? '' : K.c(CA.cx, 46 + gota, 3, 'fA sn'));
      s += K.c(CA.cx, CA.cy, CA.r + 10, 'fc') + K.c(CA.cx, CA.cy, 4, 'fk');
      for (let r = p.antes; r <= p.max; r += 5) { const [x1, y1] = caEn(p, r, CA.r + 6), [x2, y2] = caEn(p, r, CA.r - 2), [tx, ty] = caEn(p, r, CA.r - 16); s += K.l(x1, y1, x2, y2, 'lm') + ((r - p.antes) % 10 ? '' : K.t(tx, ty + 4, r, 's tm')); }
      const [gx, gy] = caEn(p, p.antes, CA.r + 6), [gx2, gy2] = caEn(p, p.antes, CA.r - 6);
      s += K.l(gx, gy, gx2, gy2, 'lg gr');
      mem.rastros.forEach(q => { const [x, y] = caEn(p, q.v.r, CA.r - 4); s += K.c(x, y, 4, 'fM rastro'); });
      const [nx, ny] = caEn(p, cur, CA.r - 10);
      s += K.l(CA.cx, CA.cy, nx, ny, 'la gr') + K.r(CA.cx - 30, CA.cy + 22, 60, 22, 'fz', 4) + K.t(CA.cx, CA.cy + 38, `${Math.round(cur)} m³`, 's tc');
      s += K.t(CA.cx, 214, 'raya dorada: el mes pasado', 's tm');
      // La factura: lo conocido y, al correr, lo que cobraría esa lectura.
      s += K.r(180, 22, 148, 150, 'fc', 6) + K.t(254, 40, 'FACTURA DEL AGUA', 's tm');
      [['cargo fijo', pesos(p.fijo)], ['cada m³', pesos(p.m3)], ['mes pasado', `${p.antes} m³`]].forEach(([a, b], i) => { s += K.t(190, 64 + i * 22, a, 's tm', 'start') + K.t(320, 64 + i * 22, b, 's', 'end'); });
      s += K.l(190, 126, 318, 126, 'ls') + K.t(190, 146, 'total a pagar', 's', 'start') + K.t(320, 146, pesos(p.total), 's tg', 'end');
      if (t > 0) { const ok = t >= 1 && factura(p, v.r) === p.total; s += K.r(186, 154, 136, 24, t >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 4) + K.t(254, 171, `tu cuenta: ${pesos(factura(p, cur))}`, 's'); }
      return s;
    },
  });

  // La tarjeta del bus: con el saldo de antes y el de después de unos viajes sale el pasaje. Se pone la barrera en el primer viaje
  // que ya no alcanza y se lanza al pasajero. La corrida no dice dónde se quedó: si la barrera quedó lejos, solo avisa que fue antes.
  const TB = { y: 150 };
  const tbX = (p, n) => 26 + (n - 1) * 288 / (p.max - 1);
  const pasaje = p => (p.saldo - p.queda) / p.viajes;
  const primero = p => Math.floor(p.saldo / pasaje(p) + 1e-9) + 1;
  const antesDe = (p, n) => p.saldo - pasaje(p) * (n - 1);
  XG.ensayo('saldo-torniquete', {
    guia: [['drag', 'Lleva la barrera al primer viaje que ya no alcanza y toca ▶ para lanzar al pasajero.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon la barrera y lanza al pasajero.', alto: () => 204, ms: 2600, vive: true,
    lanza: () => [314, 98],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [tbX(p, v.n), TB.y], de: x => 1 + (x - 26) / 288 * (p.max - 1) }],
    logra: (v, p) => v.n === primero(p),
    resultado: (v, p) => (v.n < primero(p) ? `En el viaje ${r2(v.n)} todavía le alcanzaba: antes de pasar tenía ${plata(antesDe(p, v.n))}.`
      : v.n === primero(p) ? `En el viaje ${v.n} ya no pasa: tenía ${plata(antesDe(p, v.n))} y el pasaje vale más.` : 'La tarjeta dejó de pasar antes de llegar a tu barrera.'),
    sol: p => ({ n: primero(p) }), texto: p => `el viaje ${primero(p)}`,
    aviso: (v, p) => `Primero el pasaje: lo que bajó el saldo repartido en los ${p.viajes} viajes. Luego cuenta cuántos pasajes completos caben: el siguiente ya no pasa.`,
    bien: (v, p) => { const k = primero(p) - 1; return `El pasaje es ${plata(pasaje(p))}. En ${mil(p.saldo)} caben ${k} pasajes (${mil(k * pasaje(p))}); quedan ${mil(p.saldo - k * pasaje(p))}: el viaje ${k + 1} ya no pasa.`; },
    lee: (v, p) => { const k = primero(p) - 1; return `$${p.saldo} - ${pasaje(p)} \\cdot ${k} = ${p.saldo - k * pasaje(p)} < ${pasaje(p)}$`; },
    dib(v, K, p, t, mem) {
      const ola = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.6) * 1.5, fin = Math.min(v.n, primero(p) + 0.6), pos = t > 0 ? 1 + (fin - 1) * t : 1;
      // La tarjeta, con lo que se sabe.
      let s = K.r(14, 16, 176, 70, 'fc', 8) + K.r(14, 16, 176, 18, 'fz', 8) + K.t(102, 29, 'TARJETA DEL BUS', 's tc')
        + K.t(24, 54, 'al comienzo', 's tm', 'start') + K.t(180, 54, pesos(p.saldo), 's', 'end') + K.t(24, 76, `tras ${p.viajes} viajes`, 's tm', 'start') + K.t(180, 76, pesos(p.queda), 's', 'end');
      // El bus, que espera con el motor encendido.
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.r(214, 26, 74, 34, 'fA', 6) + [0, 1, 2].map(i => K.r(222 + i * 20, 32, 14, 11, 'fc', 2)).join('') + '</g>' + K.c(230, 62, 5, 'fk') + K.c(272, 62, 5, 'fk');
      // La fila de viajes, la barrera y el saldo que se gasta (sin decir en qué viaje deja de alcanzar).
      s += K.l(20, TB.y, 320, TB.y, 'lm');
      for (let n = 1; n <= p.max; n++) s += K.l(tbX(p, n), TB.y - 4, tbX(p, n), TB.y + 4, 'lm') + (n % 2 ? K.t(tbX(p, n), TB.y + 20, n, 's tm') : '');
      s += K.t(20, TB.y + 38, 'viaje número', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.r(tbX(p, q.v.n) - 3, TB.y - 30, 6, 30, 'fM rastro', 2); });
      s += K.r(tbX(p, v.n) - 3, TB.y - 34, 6, 34, 'fF', 2);
      const queda = t > 0 ? Math.max(0, antesDe(p, pos)) : p.saldo;
      s += K.t(20, 104, 'saldo', 's tm', 'start') + K.r(60, 96, 130 * queda / p.saldo, 10, 'fg', 3) + K.r(60, 96, 130, 10, 'fn', 3);
      if (t > 0) s += K.c(tbX(p, pos), TB.y - 12, 6, 'fG');
      return s;
    },
  });

  // El parqueadero de dos condiciones: se diseña la tarifa en el plano (dónde empieza la recta y dónde va a las 6 horas) para
  // que cumpla dos cosas a la vez; al lanzar, salen tres carros y la máquina imprime sus tiquetes.
  const PQ = p => PL(52, 196, 186, 156, 6, p.ymax);
  const pqM = v => (v.e - v.b) / 6;
  const pqCobra = (v, h) => v.b + pqM(v) * h;
  XG.ensayo('parqueo-doble', {
    guia: [['drag', 'Arrastra los dos extremos de la recta y toca ▶: salen tres carros con su tiquete.', { tile: '●', slot: 'ahí' }]],
    pie: 'Diseña la recta de la tarifa y lanza los carros.', alto: () => 236, ms: 2600,
    lanza: () => [300, 212],
    ini: () => ({ b: 0, e: 0 }),
    asas: p => { const g = PQ(p); return [{ k: 'b', min: 0, max: p.bmax, paso: p.paso, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.b)], de: (x, y) => g.dy(y) }, { k: 'e', min: 0, max: p.ymax, paso: p.paso, cara: XG.asa.v, en: v => [g.X(6), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => casi(pqCobra(v, p.h), p.c) && casi(pqCobra(v, p.a), 2 * pqCobra(v, p.k)),
    resultado: (v, p) => `Tu tarifa cobró ${plata(pqCobra(v, p.k))} por ${p.k} h, ${plata(pqCobra(v, p.h))} por ${p.h} h y ${plata(pqCobra(v, p.a))} por ${p.a} h.`,
    sol: p => { const m = p.c / (p.a - 2 * p.k + p.h), b = (p.a - 2 * p.k) * m; return { b, e: b + 6 * m }; },
    texto: p => { const m = p.c / (p.a - 2 * p.k + p.h); return `${mil((p.a - 2 * p.k) * m)} fijos y ${mil(m)} por hora`; },
    aviso: (v, p) => `Escribe las dos condiciones con lo fijo y lo de cada hora. Si ${p.a} horas valen el doble de ${p.k}, lo fijo vale lo mismo que ${p.a - 2 * p.k} horas de cobro.`,
    bien: (v, p) => `Por hora ${plata(pqM(v))} y fijo ${plata(v.b)}: ${p.h} h cuestan ${mil(pqCobra(v, p.h))} y ${p.a} h, ${mil(pqCobra(v, p.a))}, el doble de ${mil(pqCobra(v, p.k))}.`,
    lee: v => `$\\text{cobro} = ${r2(v.b)} + ${r2(pqM(v))}\\,h$`.replace('+ -', '- '),
    dib(v, K, p, t, mem) {
      const g = PQ(p), hs = [p.k, p.h, p.a], ya = t * 6;
      let s = K.t(52, 18, `${p.h} h: ${pesos(p.c)} · ${p.a} h: el doble de ${p.k} h`, 's tg', 'start') + rejilla(K, g, 1, 3000, { fy: enMil, ex: 'horas' });
      mem.rastros.forEach(q => { s += K.pl([[g.X(0), g.Y(q.v.b)], [g.X(6), g.Y(q.v.e)]], 'lm rastro'); });
      s += K.pl([[g.X(0), g.Y(v.b)], [g.X(6), g.Y(v.e)]], 'la gr');
      // La máquina de tiquetes.
      s += K.r(252, 26, 80, 158, 'fz', 8) + K.t(292, 42, 'TIQUETES', 's tc');
      hs.forEach((h, i) => {
        const y = 54 + i * 42, sale = t > 0 && ya >= h;
        s += K.r(260, y, 64, 32, sale ? 'fc' : 'fn', 4) + K.t(292, y + (sale ? 13 : 20), `${h} h`, `s ${sale ? 'tm' : 'tc'}`) + (sale ? K.t(292, y + 27, pesos(pqCobra(v, h)), 's') : '');
        if (sale) s += K.c(g.X(h), g.Y(pqCobra(v, h)), 4.5, 'fG');
      });
      if (t > 0) s += K.c(g.X(ya), g.Y(pqCobra(v, ya)), 6, 'fA');
      if (t >= 1) { const ok1 = casi(pqCobra(v, p.h), p.c), ok2 = casi(pqCobra(v, p.a), 2 * pqCobra(v, p.k)); s += K.r(256, 190, 72, 18, ok1 && ok2 ? 'bien' : 'mal', 4) + K.t(292, 203, `${ok1 ? '✓' : '✗'} y ${ok2 ? '✓' : '✗'}`, 's'); }
      return s;
    },
  });

  // En movimiento (va al gimnasio): se lleva la bandera de llegada a donde terminó el viaje y, al soltarla, el taxi sale.
  const BT = { x0: 24, u: 24, via: 128 };
  const btX = km => BT.x0 + km * BT.u;
  XG.suelta('bandera-taxi', {
    guia: [['drag', 'Lleva la bandera hasta donde terminó el viaje y suéltala: el taxi sale.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1900, pie: 'Lleva la bandera y suéltala.',
    asa: () => ({ min: 0, max: 12, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [btX(x), 92], de: px => (px - BT.x0) / BT.u }),
    meta: t => (t.total - t.b) / t.m,
    dib(t, x, K, p, f) {
      const km = x * f, X = btX(km);
      let s = K.r(14, 14, 150, 44, 'fc', 6) + K.t(24, 32, `al subir ${pesos(t.b)}`, 's', 'start') + K.t(24, 50, `por km ${pesos(t.m)}`, 's', 'start')
        + K.r(214, 14, 112, 44, 'fg', 6) + K.t(270, 32, 'pagaste', 's tm') + K.t(270, 51, pesos(t.total), 'b');
      s += K.r(14, BT.via - 12, 314, 24, 'fz', 6) + K.l(20, BT.via, 322, BT.via, 'lm d');
      for (let k = 0; k <= 12; k++) s += K.l(btX(k), BT.via + 12, btX(k), BT.via + 17, 'lm') + (k % 2 ? '' : K.t(btX(k), BT.via + 31, k, 's tm'));
      s += K.t(326, BT.via - 18, 'km', 's tm', 'end');
      s += K.l(btX(x), BT.via - 12, btX(x), 72, 'lm') + K.p([[btX(x), 72], [btX(x) + 16, 77], [btX(x), 82]], 'fF');
      s += K.r(X - 16, BT.via - 9, 32, 12, 'fA', 4) + K.r(X - 9, BT.via - 16, 18, 8, 'fA', 3) + K.c(X - 9, BT.via + 5, 3.5, 'fk') + K.c(X + 9, BT.via + 5, 3.5, 'fk');
      if (f > 0) { const ok = f >= 1 && casi(t.b + t.m * x, t.total), cx = Math.max(38, Math.min(302, X)); s += K.r(cx - 34, 170, 68, 22, f >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 4) + K.t(cx, 185, pesos(t.b + t.m * km), 's'); }
      return s;
    },
    falla: (t, x) => `Con ${x} km el taxímetro marcaría ${plata(t.b + t.m * x)}, no ${plata(t.total)}.`,
    cuenta: t => `$\\dfrac{${t.total} - ${t.b}}{${t.m}} = ${(t.total - t.b) / t.m}$ km`,
  });

  // ══ icf-ma-lineal-3 · Comparar planes (la pantalla del celular: planes, datos, minutos; y una carrera) ══

  // La carrera de las fotos: Ana sale con ventaja y Beto corre más rápido. Antes de correr se pone, en cada foto, la bandera en
  // la fila de quien irá adelante. Luego corren de verdad y cada foto dice si se acertó.
  const CR = { y1: 50, y2: 84, fa: 168, fb: 198 };
  const crD = (p, d) => 22 + d / p.dmax * 300;
  const crT = (p, t) => 52 + t / p.tmax * 250;
  const lider = (p, t) => (p.a + p.va * t > p.vb * t ? 0 : 1);
  XG.ensayo('carrera-tramos', {
    guia: [['drag', 'En cada foto, lleva la bandera a la fila de quien irá adelante y toca ▶.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice quién va adelante en cada foto y lanza la carrera.', alto: () => 226, ms: 3200, vive: true,
    lanza: () => [312, 116],
    ini: p => Object.fromEntries(p.ts.map((_, i) => [`f${i}`, 0])),
    asas: p => p.ts.map((t, i) => ({ k: `f${i}`, min: 0, max: 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [crT(p, t), v[`f${i}`] ? CR.fb : CR.fa], de: (x, y) => (y > (CR.fa + CR.fb) / 2 ? 1 : 0) })),
    logra: (v, p) => p.ts.every((t, i) => v[`f${i}`] === lider(p, t)),
    resultado: (v, p) => `Acertaste ${p.ts.filter((t, i) => v[`f${i}`] === lider(p, t)).length} de las ${p.ts.length} fotos.`,
    sol: p => Object.fromEntries(p.ts.map((t, i) => [`f${i}`, lider(p, t)])),
    texto: p => p.ts.map(t => (lider(p, t) ? 'Beto' : 'Ana')).join(', '),
    aviso: () => 'Ana empieza adelante, pero Beto le descuenta metros cada segundo. Halla el segundo en que la alcanza y mira de qué lado cae cada foto.',
    bien: (v, p) => `Beto descuenta ${p.vb - p.va} m por segundo: los ${p.a} m de ventaja los recupera en ${r2(p.a / (p.vb - p.va))} s. Antes va adelante Ana; después, Beto.`,
    lee: (v, p) => `$${p.a} + ${p.va}\\,t = ${p.vb}\\,t \\Rightarrow t = ${r2(p.a / (p.vb - p.va))}$`,
    dib(v, K, p, t, mem) {
      const tau = t * p.tmax, bo = k => (t > 0 ? 0 : Math.sin((mem.reloj || 0) * 5 + k) * 1.6);
      let s = K.t(22, 26, `Ana: ${p.a} m de ventaja, ${p.va} m/s`, 's tg', 'start') + K.t(22, CR.y2 + 30, `Beto: desde la raya, ${p.vb} m/s`, 's ta', 'start');
      s += K.l(22, CR.y1, 322, CR.y1, 'ls') + K.l(22, CR.y2, 322, CR.y2, 'ls') + K.l(22, CR.y1 - 12, 22, CR.y2 + 12, 'lm');
      for (let d = 0; d <= p.dmax; d += 20) s += K.l(crD(p, d), CR.y2 + 10, crD(p, d), CR.y2 + 14, 'lm');
      s += K.c(crD(p, Math.min(p.dmax, p.a + p.va * tau)), CR.y1 + bo(0), 7, 'fG') + K.c(crD(p, Math.min(p.dmax, p.vb * tau)), CR.y2 + bo(2), 7, 'fA');
      // La tira del tiempo con las fotos.
      s += K.t(8, CR.fa + 4, 'Ana', 's tm', 'start') + K.t(8, CR.fb + 4, 'Beto', 's tm', 'start') + K.l(52, 140, 302, 140, 'lm');
      for (let q = 0; q <= p.tmax; q += 4) s += K.l(crT(p, q), 136, crT(p, q), 144, 'lm');
      if (t > 0) s += K.l(52, 140, crT(p, tau), 140, 'la gr');
      p.ts.forEach((q, i) => {
        s += K.l(crT(p, q), 148, crT(p, q), CR.fb + 10, 'ls') + K.t(crT(p, q), 130, `${q} s`, 's tm');
        mem.rastros.forEach(r => { s += K.c(crT(p, q) + 10, r.v[`f${i}`] ? CR.fb : CR.fa, 3, 'fM rastro'); });
        if (t > 0 && tau >= q) { const L = lider(p, q); s += K.c(crT(p, q), L ? CR.fb : CR.fa, 17, `fn ${v[`f${i}`] === L ? 'bien' : 'mal'}`); }
        if (t > 0) s += K.c(crT(p, q), v[`f${i}`] ? CR.fb : CR.fa, 6, 'fF');
      });
      return s;
    },
  });

  // El contraejemplo: alguien dice que el plan de menos cargo fijo siempre sale más barato. Se mueve el consumo de datos del
  // celular (los datos caen en vivo) hasta un caso que lo desmienta. Las cuentas solo salen al comprobar.
  const CE = { y0: 186, h: 140 };
  const ceY = (p, x) => CE.y0 - x / p.max * CE.h;
  const desde = p => { let x = 0; while (cuesta(p.A, x) < cuesta(p.B, x)) x += p.paso; return x; };
  XG.tacto('contraejemplo-fijo', {
    guia: [['drag', 'Sube o baja los datos del celular hasta un consumo que desmienta la frase.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el nivel de datos del celular.', alto: () => 214, vive: true,
    ini: () => ({ x: 0 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [62, ceY(p, v.x)], de: (x, y) => (CE.y0 - y) / CE.h * p.max }],
    ok: (v, p) => cuesta(p.A, v.x) >= cuesta(p.B, v.x),
    sol: p => ({ x: desde(p) }), texto: p => `cualquier consumo desde ${desde(p)} GB`,
    dib(v, K, p, f, mem) {
      let s = K.r(22, 24, 80, 180, 'fz', 14) + K.r(30, 40, 64, CE.h + 6, 'fc', 4) + K.r(30, ceY(p, v.x), 64, CE.y0 - ceY(p, v.x), 'fa', 0) + K.r(50, 194, 24, 4, 'fc', 2);
      for (let g = 0; g <= p.max; g += 10) s += K.l(30, ceY(p, g), 38, ceY(p, g), 'lm') + K.t(108, ceY(p, g) + 4, g, 's tm', 'start');
      s += K.t(62, 16, 'GB del mes', 's tm');
      if (!f) for (let i = 0; i < 3; i++) { const y = 46 + (((mem.reloj || 0) * 40 + i * 30) % 90); if (y < ceY(p, v.x) - 6) s += K.c(48 + i * 14, y, 2.5, 'fA sn'); }
      s += K.r(150, 14, 180, 46, 'fc', 10) + K.t(240, 32, '«El de menos cargo fijo', 's') + K.t(240, 50, 'siempre sale más barato»', 's');
      [['A', p.A, 72, 'fg'], ['B', p.B, 132, 'fa']].forEach(([n, pl, y, cl]) => {
        s += K.r(150, y, 180, 50, 'fc', 8) + K.r(150, y, 30, 50, cl, 8) + K.t(165, y + 31, n, 'b') + K.t(188, y + 21, `fijo ${pesos(pl[0])}`, 's', 'start') + K.t(188, y + 40, `${pesos(pl[1])} por GB`, 's tm', 'start');
        if (f) s += K.f(f, K.t(324, y + 40, pesos(cuesta(pl, v.x)), `s ${cuesta(pl, v.x) <= Math.min(cuesta(p.A, v.x), cuesta(p.B, v.x)) ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
    aviso: (v, p) => `Con ${r2(v.x)} GB, A cobra ${plata(cuesta(p.A, v.x))} y B ${plata(cuesta(p.B, v.x))}: ahí A sí es más barato. Busca un consumo en que B ya lo alcanzó.`,
    bien: (v, p) => `Con ${v.x} GB, A cobra ${plata(cuesta(p.A, v.x))} y B ${plata(cuesta(p.B, v.x))}: el de menos cargo fijo ya no es el más barato.`,
    lee: (v, p) => `$${p.A[0]} + ${p.A[1]} \\cdot ${r2(v.x)} \\geq ${p.B[0]} + ${p.B[1]} \\cdot ${r2(v.x)}$`,
  });

  // Las horas enteras: se alquila por horas completas y el empate cae entre dos horas. Se arrastra la raya hasta la primera hora en
  // que conviene B; las ruedas giran mientras tanto. Desde la raya, las horas quedan pintadas del color de B.
  const HE = { x0: 34, u: 28, y: 132 };
  const heX = h => HE.x0 + (h - 1) * HE.u;
  const empieza = p => { let h = 1; while (h <= p.max && cuesta(p.B, h) >= cuesta(p.A, h)) h++; return h; };
  const rueda = (K, x, y, r, a) => K.c(x, y, r, 'fn') + [0, 60, 120].map(g => { const q = (g + a) * Math.PI / 180; return K.l(x - r * Math.cos(q), y - r * Math.sin(q), x + r * Math.cos(q), y + r * Math.sin(q), 'lm'); }).join('');
  XG.tacto('horas-enteras', {
    guia: [['drag', 'Arrastra la raya hasta la primera hora en que conviene la bici B.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la raya entre las horas.', alto: () => 196, vive: true,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [heX(v.h), HE.y + 40], de: x => 1 + (x - HE.x0) / HE.u }],
    ok: (v, p) => v.h === empieza(p), sol: p => ({ h: empieza(p) }), texto: p => `desde la hora ${empieza(p)}`,
    dib(v, K, p, f, mem) {
      const a = f ? 0 : (mem.reloj || 0) * 120;
      let s = '';
      [['A', p.A, 14], ['B', p.B, 176]].forEach(([n, pl, x]) => {
        s += K.r(x, 12, 150, 62, 'fc', 10) + rueda(K, x + 17, 54, 9, a) + rueda(K, x + 43, 54, 9, a) + K.l(x + 17, 54, x + 30, 38, 'la') + K.l(x + 30, 38, x + 43, 54, 'la');
        s += K.t(x + 60, 30, `bici ${n}`, 's', 'start') + K.t(x + 60, 48, pl[0] ? `${pesos(pl[0])} fijos` : 'sin fijo', 's tm', 'start') + K.t(x + 60, 65, `${pesos(pl[1])} / hora`, 's tm', 'start');
      });
      for (let h = 1; h <= p.max; h++) {
        const B = h >= v.h, x = heX(h) + 2;
        s += K.r(x, HE.y - 22, HE.u - 4, 30, B ? 'fa' : 'fg', 4) + K.t(x + (HE.u - 4) / 2, HE.y - 2, h, 's');
        if (f) s += K.f(f, K.t(x + (HE.u - 4) / 2, HE.y - 30, cuesta(p.B, h) < cuesta(p.A, h) ? 'B' : 'A', `s ${(cuesta(p.B, h) < cuesta(p.A, h)) === B ? 'to' : 'tf'}`));
      }
      s += K.t(HE.x0, HE.y + 26, 'horas de alquiler', 's tm', 'start') + K.l(heX(v.h), HE.y - 28, heX(v.h), HE.y + 28, 'lf gr');
      return s;
    },
    aviso: (v, p) => `Con ${r2(v.h)} h, A cobra ${plata(cuesta(p.A, v.h))} y B ${plata(cuesta(p.B, v.h))}. Busca la primera hora en que B ya es menor, y que antes no lo fuera.`,
    bien: (v, p) => { const h = empieza(p); return `El empate cae en ${r2(p.B[0] / (p.A[1] - p.B[1]))} h, que no se alquila: con ${h - 1} h gana A (${mil(cuesta(p.A, h - 1))} contra ${mil(cuesta(p.B, h - 1))}) y con ${h}, B.`; },
    lee: (v, p) => `$${p.B[0]} + ${p.B[1]}\\,h < ${p.A[1]}\\,h \\Rightarrow h > ${r2(p.B[0] / (p.A[1] - p.B[1]))}$`,
  });

  // El plan con minutos incluidos: la gráfica es plana mientras no se acaban los incluidos y después sube. Tres asas: la altura del
  // tramo plano, dónde se quiebra y dónde termina.
  const PIN = p => PL(52, 196, 268, 156, p.xm, p.ym);
  XG.tacto('plan-incluye', {
    guia: [['drag', 'Arrastra la altura, el quiebre y el final hasta que la gráfica cuente el plan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la altura, el quiebre y el final de la gráfica.', alto: () => 226,
    ini: p => ({ h: p.ym / 8, q: p.xm - 100, e: p.ym / 4 }),
    asas: p => { const g = PIN(p); return [
      { k: 'h', min: 0, max: p.ym, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.h)], de: (x, y) => g.dy(y) },
      { k: 'q', min: 0, max: p.xm, paso: 50, cara: XG.asa.h, en: v => [g.X(v.q), g.Y(v.h)], de: x => g.dx(x) },
      { k: 'e', min: 0, max: p.ym, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    ok: (v, p) => v.h === p.fijo && v.q === p.inc && v.e === p.fijo + (p.xm - p.inc) * p.extra,
    sol: p => ({ h: p.fijo, q: p.inc, e: p.fijo + (p.xm - p.inc) * p.extra }), texto: p => `plano en ${mil(p.fijo)} hasta ${p.inc} min y ${mil(p.fijo + (p.xm - p.inc) * p.extra)} en ${p.xm}`,
    dib(v, K, p, f) {
      const g = PIN(p), val = x => (x <= p.inc ? p.fijo : p.fijo + (x - p.inc) * p.extra);
      let s = K.r(40, 4, 292, 28, 'fc', 14) + K.t(186, 23, `${pesos(p.fijo)} al mes · incluye ${p.inc} min · adicional ${pesos(p.extra)}`, 's');
      s += rejilla(K, g, 100, 10000, { fy: enMil, ex: 'minutos' }) + K.pl([[g.X(0), g.Y(v.h)], [g.X(v.q), g.Y(v.h)], [g.X(p.xm), g.Y(v.e)]], 'la gr');
      [100, 300, 400].forEach(x => { s += K.f(f, K.c(g.X(x), g.Y(val(x)), 4.5, 'fG') + K.t(g.X(x), g.Y(val(x)) - 10, pesos(val(x)), 's tg')); });
      return s;
    },
    aviso: (v, p) => (v.h !== p.fijo ? 'Mientras quedan minutos incluidos se paga lo del mes, ni más ni menos: a esa altura va el tramo plano.'
      : v.q !== p.inc ? 'La gráfica se quiebra justo donde se acaban los minutos incluidos.' : `Después del quiebre solo cuentan los minutos de más: hasta ${p.xm} son ${p.xm - p.inc} adicionales.`),
    bien: (v, p) => `Plano en ${plata(p.fijo)} hasta ${p.inc} min; luego ${p.xm - p.inc} minutos adicionales a ${plata(p.extra)} suman ${plata((p.xm - p.inc) * p.extra)}.`,
    lee: (v, p) => `$${p.fijo} + ${p.extra}\\,(${p.xm} - ${p.inc}) = ${p.fijo + (p.xm - p.inc) * p.extra}$`,
  });

  // El tercer plan: A y B se cruzan; se diseña C (dónde empieza y dónde llega al final) para que sea el más barato de los tres
  // SOLO en un rango de minutos. Al lanzar, una raya recorre los minutos y en cada marca pinta al ganador.
  const P3 = p => PL(46, 182, 270, 150, p.xm, p.ym);
  const p3C = (v, p, x) => v.c + (v.e - v.c) / p.xm * x;
  const gana = (v, p, x) => { const a = cuesta(p.A, x), b = cuesta(p.B, x), c = p3C(v, p, x); return c < Math.min(a, b) - 1e-9 ? 'C' : a <= b ? 'A' : 'B'; };
  const marcas = p => Array.from({ length: p.xm / p.paso + 1 }, (_, i) => i * p.paso);
  XG.ensayo('plan-tercero', {
    guia: [['drag', 'Arrastra los dos extremos de la recta de C y toca ▶: se pinta quién gana en cada marca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Diseña el plan C y lanza la comparación.', alto: () => 240, ms: 2800,
    lanza: () => [184, 28],
    ini: () => ({ c: 0, e: 0 }),
    asas: p => { const g = P3(p); return [{ k: 'c', min: 0, max: p.ym / 2, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.c)], de: (x, y) => g.dy(y) }, { k: 'e', min: 0, max: p.ym, paso: p.ypaso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => marcas(p).every(x => (gana(v, p, x) === 'C') === (x >= p.lo && x <= p.hi)),
    resultado: (v, p) => { const c = marcas(p).filter(x => gana(v, p, x) === 'C'); return c.length ? `C ganó en ${c.length} marcas: de ${c[0]} a ${c.at(-1)} minutos.` : 'C no ganó en ninguna marca.'; },
    sol: p => ({ c: p.sol[0], e: p.sol[1] }), texto: p => `C = ${mil(p.sol[0])} + ${mil((p.sol[1] - p.sol[0]) / p.xm)} por minuto (una de las que sirven)`,
    aviso: (v, p) => `C tiene que pasar por debajo de donde se cruzan A y B, pero quedar encima del más barato antes de ${p.lo} y después de ${p.hi} minutos.`,
    bien: (v, p) => `C cobra ${plata(v.c)} fijos y ${plata(r2((v.e - v.c) / p.xm))} por minuto: gana de ${p.lo} a ${p.hi}; antes conviene B y después, A.`,
    lee: (v, p) => `$C = ${r2(v.c)} + ${r2((v.e - v.c) / p.xm)}\\,x$`.replace('+ -', '- '),
    dib(v, K, p, t, mem) {
      const g = P3(p), raya = t * p.xm, ln = (pl, cl) => K.pl([[g.X(0), g.Y(cuesta(pl, 0))], [g.X(p.xm), g.Y(cuesta(pl, p.xm))]], cl);
      let s = rejilla(K, g, 20, 10000, { fy: enMil, ey: 'miles de $' }) + ln(p.A, 'lg gr') + ln(p.B, 'lf gr');
      s += K.t(g.X(p.xm) + 6, g.Y(cuesta(p.A, p.xm)) + 4, 'A', 's tg', 'start') + K.t(g.X(p.xm) - 6, g.Y(cuesta(p.B, p.xm)) - 6, 'B', 's tf', 'end');
      mem.rastros.forEach(q => { s += K.pl([[g.X(0), g.Y(q.v.c)], [g.X(p.xm), g.Y(q.v.e)]], 'lm rastro'); });
      s += K.pl([[g.X(0), g.Y(v.c)], [g.X(p.xm), g.Y(v.e)]], 'la gr') + K.t(g.X(p.xm) - 20, g.Y(v.e) - 12, 'C', 's ta', 'end');
      // La tira de marcas: dónde debe ganar C y, al correr, quién gana en cada una.
      s += K.r(g.X(p.lo) - 10, 202, g.X(p.hi) - g.X(p.lo) + 20, 22, 'fn d', 11) + K.t(g.X((p.lo + p.hi) / 2), 236, 'aquí, y solo aquí, gana C', 's tm');
      marcas(p).forEach(x => {
        const w = gana(v, p, x), on = t > 0 && raya >= x - 1e-9;
        s += K.c(g.X(x), 213, 6, on ? (w === 'C' ? 'fA' : w === 'A' ? 'fG' : 'fF') : 'fc');
      });
      if (t > 0) s += K.l(g.X(raya), g.y0, g.X(raya), g.y0 - g.h, 'la');
      return s;
    },
  });

  // El anuncio borroso (va al gimnasio): de B se ve el cargo fijo, pero lo de cada minuto se borró. El anuncio promete que B
  // ahorra desde cierto minuto: se arrastra el final de la recta de B para que la promesa sea cierta. La recta de A sale al comprobar.
  const AB = p => PL(52, 196, 268, 152, p.xm, p.ym);
  XG.tacto('anuncio-borroso', {
    guia: [['drag', 'Arrastra el final de la recta de B hasta que el anuncio diga la verdad.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el final de la recta de B.', alto: () => 226,
    ini: p => ({ e: p.b }),
    asas: p => { const g = AB(p); return [{ k: 'e', min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    ok: (v, p) => casi(p.b + (v.e - p.b) / p.xm * p.x, cuesta(p.A, p.x)),
    sol: p => ({ e: p.b + (cuesta(p.A, p.x) - p.b) / p.x * p.xm }), texto: p => `B cobra ${mil((cuesta(p.A, p.x) - p.b) / p.x)} por minuto`,
    vivo: (v, p) => `$B = ${p.b} + ${r2((v.e - p.b) / p.xm)}\\,x$`.replace('+ -', '- '),
    dib(v, K, p, f) {
      const g = AB(p);
      let s = K.r(52, 4, 268, 28, 'fg', 6) + K.t(186, 23, `¡Con B ahorras desde los ${p.x} minutos!`, 's');
      s += rejilla(K, g, 20, 10000, { fy: enMil, ex: 'minutos' });
      s += K.r(64, 50, 124, 38, 'fc', 6) + K.t(72, 66, `A: ${pesos(p.A[0])} fijos`, 's', 'start') + K.t(72, 82, `y ${pesos(p.A[1])} por minuto`, 's tm', 'start');
      s += K.f(f, K.pl([[g.X(0), g.Y(cuesta(p.A, 0))], [g.X(p.xm), g.Y(cuesta(p.A, p.xm))]], 'lg gr') + K.c(g.X(p.x), g.Y(cuesta(p.A, p.x)), 5, 'fG'));
      s += K.pl([[g.X(0), g.Y(p.b)], [g.X(p.xm), g.Y(v.e)]], 'la gr') + K.c(g.X(0), g.Y(p.b), 5, 'fA') + K.t(g.X(0) + 8, g.Y(p.b) + 16, 'B', 's ta', 'start');
      return s;
    },
    aviso: (v, p) => `Con tu B, a los ${p.x} minutos cobra ${plata(p.b + (v.e - p.b) / p.xm * p.x)} y A cobra ${plata(cuesta(p.A, p.x))}: ahí tienen que cobrar lo mismo.`,
    bien: (v, p) => `A los ${p.x} minutos A cobra ${mil(cuesta(p.A, p.x))}; B llega ahí desde ${mil(p.b)} cobrando ${mil((cuesta(p.A, p.x) - p.b) / p.x)} por minuto, y después sube más despacio.`,
    lee: (v, p) => `$${p.b} + ${p.x}\\,m = ${p.A[0]} + ${p.A[1]} \\cdot ${p.x}$`,
  });

  // En movimiento (va al gimnasio): se lleva la meta a donde los dos corredores llegarían empatados y, al soltarla, corren.
  const ME = { y1: 74, y2: 112 };
  const meD = d => 24 + d * 1.45;
  const llega = (t, d) => [Math.max(0, (d - t.a) / t.va), d / t.vb];
  XG.suelta('meta-empate', {
    guia: [['drag', 'Lleva la meta a donde llegarían empatados y suéltala: la carrera arranca.', { tile: '●', slot: 'ahí' }]],
    alto: 196, ms: 2200, pie: 'Lleva la meta y suéltala.',
    asa: t => ({ min: t.a, max: 200, paso: 5, ini: t.a, cara: XG.asa.h, en: d => [meD(d), 156], de: px => (px - 24) / 1.45 }),
    meta: t => t.vb * t.a / (t.vb - t.va),
    dib(t, d, K, p, f) {
      const [ta, tb] = llega(t, d), T = Math.max(ta, tb) * f, pa = Math.min(d, t.a + t.va * T), pb = Math.min(d, t.vb * T);
      let s = K.t(24, 22, `Ana: ${t.a} m de ventaja, ${t.va} m/s`, 's tg', 'start') + K.t(24, 40, `Beto: desde la raya, ${t.vb} m/s`, 's ta', 'start');
      s += K.l(24, ME.y1, 320, ME.y1, 'ls') + K.l(24, ME.y2, 320, ME.y2, 'ls') + K.l(24, ME.y1 - 14, 24, ME.y2 + 14, 'lm');
      for (let q = 0; q <= 200; q += 20) s += K.l(meD(q), ME.y2 + 14, meD(q), ME.y2 + 19, 'lm') + (q % 40 ? '' : K.t(meD(q), ME.y2 + 32, q, 's tm'));
      s += K.l(meD(d), ME.y1 - 16, meD(d), ME.y2 + 12, 'lf gr') + K.c(meD(pa), ME.y1, 7, 'fG') + K.c(meD(pb), ME.y2, 7, 'fA');
      if (f >= 1) { const emp = casi(ta, tb); s += K.r(204, 172, 120, 20, emp ? 'bien' : 'mal', 4) + K.t(264, 186, emp ? '¡empate!' : `primero ${ta < tb ? 'Ana' : 'Beto'}`, 's'); }
      return s;
    },
    falla: (t, d) => { const [ta, tb] = llega(t, d); return `Con la meta en ${d} m llega primero ${ta < tb ? 'Ana' : 'Beto'}: no empatan.`; },
    cuenta: t => `$${t.a} + ${t.va}\\,t = ${t.vb}\\,t \\Rightarrow t = ${r2(t.a / (t.vb - t.va))}$ s; meta en ${t.vb * t.a / (t.vb - t.va)} m`,
  });

  return { mil, pesos, plata, cobra, PL, rejilla, enMil, cuesta };
})();
;
//#archivo js/games/ma-forma.js
// Preicfes · Matemáticas · mundo icf-ma-forma: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
//   Ángulos (icf-ma-forma-1), «el taller de Iván»: una bola que rebota entre paredes paralelas, un cable con gancho entre dos
//     vigas, las esquinas rasgadas de un papel, la punta de un tejado sobre una viga, varillas que giran como compás, el brazo de
//     un robot y una tijera que corta.
//   Semejanza (icf-ma-forma-3), «la ciudad de las sombras»: el sol mueve dos sombras, un nudo entre repisas paralelas, la barra
//     de una carpa, un mosaico que se copia, un tanque que se llena, una linterna que agranda y una torre que se sube.
//   Razones trigonométricas (icf-ma-forma-4), «el farero»: una rampa en la cuadrícula, dos toboganes gemelos, el haz del faro,
//     la mirada a una azotea, una noria que dibuja su onda, una cometa y una grúa.
// Ninguna escena dice la respuesta mientras se arma: lo que se ve en vivo es lo que el estudiante construye.
const MAFORMA = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const N1 = x => N(Math.round(x * 10) / 10);
  const R = g => g * Math.PI / 180;
  const reloj = mem => (mem && mem.reloj) || 0;
  const giro = (O, x, y) => Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI;   // hacia dónde queda (x, y) visto desde O
  const g360 = (O, x, y) => { const g = giro(O, x, y); return g < 0 ? g + 360 : g; };
  const entre = (V, P, Q) => { const d = Math.abs(giro(V, P[0], P[1]) - giro(V, Q[0], Q[1])) % 360; return d > 180 ? 360 - d : d; };
  const mezcla = (P, Q, f) => [P[0] + (Q[0] - P[0]) * f, P[1] + (Q[1] - P[1]) * f];
  const barra = (K, P, Q, cls, w) => `<line class="xl ${cls}" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(Q[0])}" y2="${K.n(Q[1])}" style="stroke-width:${w}"/>`;
  // El trozo de un camino quebrado que ya se recorrió (t de 0 a 1).
  const tramo = (pts, t) => {
    const L = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let r = tot * Math.max(0, Math.min(1, t)); const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (r >= L[i - 1]) { out.push(pts[i]); r -= L[i - 1]; continue; }
      out.push(mezcla(pts[i - 1], pts[i], L[i - 1] ? r / L[i - 1] : 0)); break;
    }
    return out;
  };

  // ───────────────────────────────────────────── Ángulos y desigualdad triangular ─────────────────────────────────────────────

  // 1 · Zigzag entre paralelas (ensayo): la bola sale con un ángulo y cada rebote lo repite (alternos), así que los tramos son
  // iguales. El hueco está a tres tramos: se apunta para que el primero llegue a un tercio del camino.
  const Z = { x0: 30, yt: 80, yb: 150 }, ZW = Z.yb - Z.yt;
  const avance = g => ZW / Math.tan(R(g));
  const zig = g => {
    const a = avance(g), pts = [[Z.x0, Z.yb]];
    for (let i = 1; i <= 3; i++) {
      const [px, py] = pts[pts.length - 1], nx = px + a, ny = i % 2 ? Z.yt : Z.yb;
      if (nx > 326) { pts.push([326, py + (ny - py) * (326 - px) / a]); break; }
      pts.push([nx, ny]);
    }
    return pts;
  };
  const hueco = p => Z.x0 + 3 * avance(p.g);
  XG.ensayo('zigzag-paralelas', {
    guia: [['turn', 'Gira la mira de la bola y toca ▶: rebota entre las dos paredes.', {}]],
    pie: 'Apunta la bola y lánzala.', alto: () => 236, ms: 2200,
    lanza: () => [306, 206],
    ini: () => ({ g: 15 }),
    asas: () => [{ k: 'g', min: 15, max: 75, paso: 5, cara: XG.asa.xy, en: v => XPK.at(Z.x0, Z.yb, 58, v.g), de: (x, y) => giro([Z.x0, Z.yb], x, y) }],
    logra: (v, p) => v.g === p.g,
    resultado: (v, p) => {
      if (v.g === p.g) return 'La bola cayó justo en el hueco.';
      return Z.x0 + 3 * avance(v.g) < hueco(p) ? 'La bola tocó la pared de arriba antes del hueco.' : 'La bola pasó de largo: llegó después del hueco.';
    },
    sol: p => ({ g: p.g }), texto: p => `sale a ${p.g}° con la pared`,
    aviso: () => 'En cada rebote el ángulo se repite (son alternos entre paralelas): los tres tramos avanzan lo mismo, y el hueco queda a tres tramos de la salida.',
    bien: v => `Sale a ${v.g}° y en cada rebote vuelve a formar ${v.g}° con la pared: tres tramos iguales la llevan al hueco.`,
    lee: v => `$${v.g}^\\circ$ en cada rebote`,
    dib(v, K, p, t, mem) {
      const hx = hueco(p), S = [Z.x0, Z.yb];
      let s = K.r(14, Z.yt, 312, ZW, 'fo', 0);
      s += K.l(14, Z.yt, hx - 11, Z.yt, 'la gr') + K.l(hx + 11, Z.yt, 326, Z.yt, 'la gr') + K.c(hx, Z.yt - 3, 9, 'fk') + K.l(14, Z.yb, 326, Z.yb, 'la gr');
      s += K.t(hx, Z.yt - 18, 'hueco', 's tm') + K.t(326, Z.yb + 24, 'las dos paredes son paralelas', 's tm', 'end');
      mem.rastros.forEach(r => { s += K.pl(zig(r.v.g), 'lm d rastro'); });
      s += K.sec(S[0], S[1], 24, 0, v.g, 'fg') + K.t(...K.at(S[0], S[1], 38, v.g / 2), `${N(v.g)}°`, 's tg');
      if (t <= 0) {
        const M = K.at(S[0], S[1], 58, v.g);
        return s + K.l(S[0], S[1], M[0], M[1], 'lm d') + K.c(S[0], S[1] - 6, 6, 'fA');
      }
      const pts = zig(v.g), cam = tramo(pts, t), b = cam[cam.length - 1];
      s += K.pl(cam, 'la') + K.c(b[0], b[1], 6, 'fA');
      if (t >= 1) pts.forEach((P, i) => { const Q = pts[i + 1]; if (i && Q && P[0] < 326) s += K.ang(P, [P[0] + 34, P[1]], Q, 15, `${N(v.g)}°`, 'fg', 's tg'); });
      return s;
    },
  });

  // 2 · El gancho entre dos vigas paralelas: el ángulo del gancho vale lo que suman los dos de las vigas. Dos condiciones a la vez.
  const GP = { P: [34, 46], Q: [34, 206] };
  const cruce = v => { const ta = Math.tan(R(v.a)), tb = Math.tan(R(v.b)), x = GP.P[0] + (GP.Q[1] - GP.P[1]) / (ta + tb); return [x, GP.P[1] + (x - GP.P[0]) * ta]; };
  const cabe = v => cruce(v)[0] <= 318;
  XG.tacto('gancho-paralelas', {
    guia: [['turn', 'Gira cada tramo del cable desde su viga: el gancho queda donde se cruzan.', {}]],
    ini: () => ({ a: 40, b: 40 }), alto: () => 236, pie: 'Gira los dos tramos del cable.',
    asas: () => [
      { k: 'a', min: 10, max: 80, paso: 5, cara: XG.asa.xy, limita: cabe, en: v => XPK.at(GP.P[0], GP.P[1], 48, -v.a), de: (x, y) => -giro(GP.P, x, y) },
      { k: 'b', min: 10, max: 80, paso: 5, cara: XG.asa.xy, limita: cabe, en: v => XPK.at(GP.Q[0], GP.Q[1], 48, v.b), de: (x, y) => giro(GP.Q, x, y) }],
    ok: (v, p) => v.a + v.b === p.giro && v.a - v.b === p.dif,
    sol: p => ({ a: (p.giro + p.dif) / 2, b: (p.giro - p.dif) / 2 }), texto: p => `${(p.giro + p.dif) / 2}° arriba y ${(p.giro - p.dif) / 2}° abajo`,
    vivo: v => `$${v.a}^\\circ$ arriba y $${v.b}^\\circ$ abajo`,
    dib(v, K, p, f) {
      const { P, Q } = GP, H = cruce(v);
      let s = K.l(14, P[1], 326, P[1], 'la gr') + K.l(14, Q[1], 326, Q[1], 'la gr') + K.t(326, P[1] - 9, 'viga', 's tm', 'end') + K.t(326, Q[1] + 20, 'viga paralela', 's tm', 'end');
      s += K.ang(P, [P[0] + 40, P[1]], H, 22, `${N(v.a)}°`, 'fa', 's ta') + K.ang(Q, [Q[0] + 40, Q[1]], H, 22, `${N(v.b)}°`, 'fg', 's tg');
      s += K.l(P[0], P[1], H[0], H[1], 'la') + K.l(H[0], H[1], Q[0], Q[1], 'lg') + K.c(P[0], P[1], 4, 'fk') + K.c(Q[0], Q[1], 4, 'fk');
      s += K.l(H[0], H[1], H[0], H[1] + 14, 'lm') + K.c(H[0], H[1] + 20, 6, 'fG') + K.c(H[0], H[1], 4, 'fk');
      s += K.f(f, K.l(14, H[1], 326, H[1], 'lm d') + K.ang(H, [H[0] - 40, H[1]], P, 16, '', 'fa') + K.ang(H, [H[0] - 40, H[1]], Q, 24, '', 'fg')
        + K.t(H[0] + 14, H[1] - 8, `${N(v.a + v.b)}°`, v.a + v.b === p.giro ? 'b to' : 'b tf', 'start'));
      return s;
    },
    aviso: (v, p) => `El ángulo del gancho vale lo que suman los dos de las vigas: con ${v.a}° y ${v.b}° da ${v.a + v.b}°${v.a - v.b !== p.dif ? `, y la diferencia entre ellos es ${v.a - v.b}°` : ''}.`,
    bien: v => `Una paralela por el gancho parte su ángulo en dos alternos: ${v.a}° + ${v.b}° = ${v.a + v.b}°.`,
    lee: v => `$${v.a}^\\circ + ${v.b}^\\circ = ${v.a + v.b}^\\circ$`,
  });

  // 3 · Las esquinas rasgadas (el papel tiembla con el aire): se mueve la punta; al comprobar, las tres esquinas se juntan sobre
  // una recta. Se pide la punta en ángulo recto y las dos esquinas de abajo iguales.
  const ER = { A: [60, 190], B: [252, 190], u: 24 };
  const esquinas = v => { const C = [ER.A[0] + v.x * ER.u, ER.A[1] - v.y * ER.u], a = entre(ER.A, ER.B, C), b = entre(ER.B, ER.A, C); return { C, a, b, c: 180 - a - b }; };
  XG.tacto('esquinas-rotas', {
    guia: [['drag', 'Arrastra la punta del papel. Al comprobar, sus tres esquinas se juntan sobre una recta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 7, y: 2 }), alto: () => 256, pie: 'Mueve la punta del triángulo de papel.', vive: true,
    asas: () => [{ k: ['x', 'y'], min: [0, 1], max: [10, 6], paso: 1, cara: XG.asa.xy, en: v => [ER.A[0] + v.x * ER.u, ER.A[1] - v.y * ER.u], de: (x, y) => [(x - ER.A[0]) / ER.u, (ER.A[1] - y) / ER.u] }],
    ok: (v, p) => { const e = esquinas(v); return Math.abs(e.c - p.c) < 0.01 && Math.abs(e.a - e.b) < 0.01; },
    sol: p => {
      const w = (ER.B[0] - ER.A[0]) / ER.u;
      return { x: w / 2, y: Math.round(w / 2 * Math.tan(R((180 - p.c) / 2))) };
    },
    texto: () => 'la punta encima de la mitad de la base y tan alta como media base',
    vivo: v => { const e = esquinas(v); return `$A \\approx ${Math.round(e.a)}^\\circ$, $B \\approx ${Math.round(e.b)}^\\circ$`; },
    dib(v, K, p, f, mem) {
      const e = esquinas(v), { A, B } = ER, w = f ? 0 : Math.sin(reloj(mem) * 2.2) * 1.4, C = [e.C[0], e.C[1] + w];
      let s = '';
      for (let i = 0; i <= 10; i++) for (let j = 1; j <= 6; j++) s += K.c(A[0] + i * ER.u, A[1] - j * ER.u, 1.3, 'fM');
      s += K.p([A, B, C], 'fc') + K.ang(A, B, C, 20, `${Math.round(e.a)}°`, 'fa', 's ta') + K.ang(B, A, C, 20, `${Math.round(e.b)}°`, 'fg', 's tg') + K.ang(C, A, B, 16, '', 'ff');
      s += K.t(A[0] - 10, A[1] + 6, 'A', 's', 'end') + K.t(B[0] + 10, B[1] + 6, 'B', 's', 'start');
      // Al comprobar: las tres esquinas, juntas sobre una recta.
      const M = [170, 242], a0 = 180 - e.a;
      s += K.f(f, K.l(66, M[1], 274, M[1], 'lm') + K.sec(M[0], M[1], 26, a0, 180, 'fa') + K.sec(M[0], M[1], 26, e.b, a0, 'ff') + K.sec(M[0], M[1], 26, 0, e.b, 'fg')
        + K.t(...K.at(M[0], M[1], 38, (e.b + a0) / 2), `${Math.round(e.c)}°`, Math.abs(e.c - p.c) < 0.01 ? 's to' : 's tf'));
      return s;
    },
    aviso: v => { const e = esquinas(v); return `A mide unos ${Math.round(e.a)}° y B unos ${Math.round(e.b)}°: a la punta le quedan ${Math.round(e.c)}°. Las tres esquinas juntas siempre llenan media vuelta.`; },
    bien: v => { const e = esquinas(v); return `A y B suman ${Math.round(e.a + e.b)}°: a la punta le queda el resto de la media vuelta, ${Math.round(e.c)}°.`; },
    lee: v => { const e = esquinas(v); return `$${Math.round(e.a)}^\\circ + ${Math.round(e.b)}^\\circ + ${Math.round(e.c)}^\\circ = 180^\\circ$`; },
  });

  // 4 · La punta del tejado corre por una viga paralela al piso: el exterior en B vale A + C, así que «el doble de A» pide C = A,
  // y eso hace iguales los lados de enfrente (BC = AB). Lo que se ve en vivo es lo que mide la viga inclinada.
  const VT = { A: [70, 196], u: 14 };
  const tejado = (v, p) => {
    const B = [VT.A[0] + p.ab * VT.u, VT.A[1]], C = [VT.A[0] + v.x * VT.u, VT.A[1] - p.h * VT.u], a = entre(VT.A, B, C), b = entre(B, VT.A, C);
    return { B, C, a, b, c: 180 - a - b, ext: 180 - b, bc: Math.hypot(v.x - p.ab, p.h) };
  };
  XG.tacto('viga-tejado', {
    guia: [['drag', 'Corre la punta del tejado por la viga de arriba.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 9 }), alto: () => 236, pie: 'Corre la punta por la viga.',
    asas: () => [{ k: 'x', min: -2, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: (v, p) => [VT.A[0] + v.x * VT.u, VT.A[1] - p.h * VT.u], de: x => (x - VT.A[0]) / VT.u }],
    ok: (v, p) => { const T = tejado(v, p); return Math.abs(T.ext - 2 * T.a) < 0.5; },
    sol: p => ({ x: p.ab - Math.sqrt(p.ab * p.ab - p.h * p.h) }), texto: p => `la punta donde la viga inclinada de la derecha mide ${p.ab} m, como la base`,
    vivo: (v, p) => `viga inclinada de la derecha: ${N1(tejado(v, p).bc)} m`,
    dib(v, K, p, f) {
      const T = tejado(v, p), { A } = VT, { B, C } = T, y = C[1];
      let s = K.l(14, y, 326, y, 'lm gr');
      for (let i = -2; i <= 14; i++) s += K.l(A[0] + i * VT.u, y - 3, A[0] + i * VT.u, y + 3, 'lm');
      s += K.l(14, A[1], 326, A[1], 'lm') + K.l(B[0], B[1], 326, B[1], 'lm d');
      s += K.p([A, B, C], 'fa') + K.ang(A, B, C, 18, '', 'fg') + K.ang(B, [326, B[1]], C, 22, '', 'ff') + K.ang(C, A, B, 14, '', 'fg');
      s += barra(K, A, C, 'la', 4) + barra(K, B, C, 'la', 4) + barra(K, A, B, 'la', 4);
      s += K.t(A[0] - 8, A[1] + 5, 'A', 's', 'end') + K.t(B[0] + 10, B[1] + 18, 'B', 's', 'start') + K.cota(A[0], 216, B[0], 216, `${p.ab} m`);
      s += K.f(f, K.t(...K.at(A[0], A[1], 34, T.a / 2), `${Math.round(T.a)}°`, 's tg') + K.t(...K.at(B[0], B[1], 40, (180 - T.b) / 2), `${Math.round(T.ext)}°`, Math.abs(T.ext - 2 * T.a) < 0.5 ? 's to' : 's tf')
        + K.t(C[0], C[1] + 30, `${Math.round(T.c)}°`, 's tg'));
      return s;
    },
    aviso: (v, p) => { const T = tejado(v, p); return `El exterior en B vale A + C. Para que sea el doble de A, la punta debe medir lo mismo que A (ahora A ≈ ${Math.round(T.a)}° y la punta ≈ ${Math.round(T.c)}°): entonces el triángulo es isósceles.`; },
    bien: (v, p) => { const T = tejado(v, p); return `La punta y A miden ${Math.round(T.a)}°: el exterior en B es ${Math.round(T.ext)}°, el doble. Por eso la viga inclinada mide ${p.ab} m, igual que la base.`; },
  });

  // 5 · Las varillas que giran como compás (ensayo): una fija y otra que se corta, sobre una base. Al lanzar, las dos giran y
  // dejan su arco: se juntan arriba solo si la base es menor que las dos juntas. Se busca la más corta que todavía cierra.
  const CC = { A: [64, 176], u: 10 };
  const ccB = p => [CC.A[0] + p.c * CC.u, CC.A[1]];
  const giros = (x, p) => {
    if (x < p.c - p.a) return [90, 90];
    if (x >= p.c + p.a || x === p.c - p.a) return [0, 180];
    const cA = (p.a * p.a + p.c * p.c - x * x) / (2 * p.a * p.c), cB = (x * x + p.c * p.c - p.a * p.a) / (2 * x * p.c);
    return [Math.acos(cA) * 180 / Math.PI, 180 - Math.acos(cB) * 180 / Math.PI];
  };
  XG.ensayo('compas-cierra', {
    guia: [['drag', 'Corta la varilla de la derecha arrastrando su punta y toca ▶: las dos giran como un compás.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la varilla y lánzala.', alto: () => 214, ms: 2000,
    lanza: () => [312, 36],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 1, max: 14, paso: 1, teclaH: true, cara: XG.asa.h, en: (v, p) => [ccB(p)[0] + v.x * CC.u, CC.A[1]], de: (x, y, v, p) => (x - ccB(p)[0]) / CC.u }],
    logra: (v, p) => v.x === p.c - p.a + 1,
    resultado: (v, p) => {
      if (v.x < p.c - p.a) return `Con ${v.x} no se alcanzan: arriba queda un hueco.`;
      if (v.x >= p.c + p.a || v.x === p.c - p.a) return `Con ${v.x} se acuestan sobre la base: queda una línea, no un triángulo.`;
      return v.x === p.c - p.a + 1 ? `Con ${v.x} se juntan arriba: el marco cierra.` : `Con ${v.x} el marco cierra, pero una varilla más corta también cerraría.`;
    },
    sol: p => ({ x: p.c - p.a + 1 }), texto: p => `una varilla de ${p.c - p.a + 1}`,
    aviso: () => 'Las dos que giran tienen que pasar, juntas, del largo de la base. La más corta que cierra es la que apenas lo logra.',
    bien: (v, p) => `${p.a} + ${v.x} = ${p.a + v.x}, apenas más que ${p.c}: es la varilla más corta con la que el marco cierra.`,
    lee: (v, p) => `$${p.a} + ${v.x}$ frente a $${p.c}$`,
    dib(v, K, p, t, mem) {
      const { A } = CC, B = ccB(p), u = CC.u, [fa, fb] = giros(v.x, p), ta = 180 + (fa - 180) * t, tb = fb * t;
      let s = K.l(14, A[1], 326, A[1], 'lm') + barra(K, A, B, 'lf', 6) + K.t((A[0] + B[0]) / 2, A[1] + 22, `base ${p.c}`, 's tf');
      mem.rastros.forEach(r => { s += K.arc(B[0], B[1], r.v.x * u, 0, 180, 'lm rastro'); });
      if (t > 0) s += K.arc(A[0], A[1], p.a * u, ta, 180, 'lm d') + K.arc(B[0], B[1], v.x * u, 0, tb, 'lm d');
      const PA = K.at(A[0], A[1], p.a * u, ta), PB = K.at(B[0], B[1], v.x * u, tb);
      if (t >= 1 && v.x > p.c - p.a && v.x < p.c + p.a) s += K.p([A, B, PA], 'fa') + K.c(PA[0], PA[1], 5, 'fG');
      s += barra(K, A, PA, 'la', 6) + barra(K, B, PB, 'lg', 6) + K.c(A[0], A[1], 4.5, 'fk') + K.c(B[0], B[1], 4.5, 'fk');
      const ma = mezcla(A, PA, 0.5), mb = mezcla(B, PB, 0.5);
      s += K.t(ma[0] + (t ? -12 : 0), ma[1] + (t ? 0 : -12), p.a, 's ta') + K.t(mb[0] + (t ? 12 : 0), mb[1] + (t ? 0 : -12), N(v.x), 's tg');
      return s;
    },
  });

  // 6 · El brazo de un robot (respira mientras espera): la mano llega a lo que queda entre la resta y la suma de sus dos tramos.
  // Se ponen las dos cajas en el punto más cercano y en el más lejano que alcanza con el codo doblado.
  const BR = { S: [50, 168], u: 18 };
  const pose = (d, p) => {
    if (d >= p.a + p.b) return [0, 0];
    if (d <= p.a - p.b) return [60, 240];
    const th = Math.acos((p.a * p.a + d * d - p.b * p.b) / (2 * p.a * d)) * 180 / Math.PI, E = [p.a * Math.cos(R(th)), p.a * Math.sin(R(th))];
    return [th, Math.atan2(-E[1], d - E[0]) * 180 / Math.PI];
  };
  const alcanza = (d, p) => d > p.a - p.b && d < p.a + p.b;
  XG.tacto('brazo-alcance', {
    guia: [['drag', 'Arrastra cada caja por la mesa. Al comprobar, el brazo intenta tomarlas.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ n: 2, f: 12 }), alto: () => 226, pie: 'Pon las dos cajas sobre la mesa.', vive: true, ms: 2200,
    asas: () => ['n', 'f'].map(k => ({ k, min: 1, max: 13, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BR.S[0] + v[k] * BR.u, 206], de: x => (x - BR.S[0]) / BR.u })),
    ok: (v, p) => v.n === p.a - p.b + 1 && v.f === p.a + p.b - 1,
    sol: p => ({ n: p.a - p.b + 1, f: p.a + p.b - 1 }), texto: p => `la caja dorada en ${p.a - p.b + 1} y la azul en ${p.a + p.b - 1}`,
    vivo: v => `cerca: ${N(v.n)} · lejos: ${N(v.f)}`,
    dib(v, K, p, f, mem) {
      const { S, u } = BR, y = S[1], re = reloj(mem), quieto = [72 + Math.sin(re * 1.6) * 3, -14 + Math.sin(re * 1.6 + 1) * 4];
      let s = K.l(14, y, 326, y, 'la gr') + K.r(S[0] - 16, y, 32, 14, 'fz', 3);
      for (let d = 1; d <= 13; d++) s += K.l(S[0] + d * u, y + 2, S[0] + d * u, y + 7, 'lm') + K.t(S[0] + d * u, y + 20, d, 's tm');
      const caja = (d, cls, ok) => K.r(S[0] + d * u - 9, y - 18, 18, 18, ok == null ? cls : ok ? 'bien' : 'mal', 2);
      s += caja(v.n, 'fg', f >= 0.5 ? alcanza(v.n, p) && v.n === p.a - p.b + 1 : null) + caja(v.f, 'fa', f >= 1 ? alcanza(v.f, p) && v.f === p.a + p.b - 1 : null);
      // La pose: quieto, luego hacia la caja cercana y luego hacia la lejana.
      const P1 = pose(v.n, p), P2 = pose(v.f, p), e = f <= 0.5 ? f * 2 : (f - 0.5) * 2, de = f <= 0.5 ? quieto : P1, a = f <= 0.5 ? P1 : P2;
      const th = de[0] + (a[0] - de[0]) * (f ? e : 0), ph = de[1] + (a[1] - de[1]) * (f ? e : 0);
      const H0 = [S[0], y - 6], E = K.at(H0[0], H0[1], p.a * u, th), T = K.at(E[0], E[1], p.b * u, ph);
      s += barra(K, H0, E, 'la', 7) + barra(K, E, T, 'lg', 6) + K.c(H0[0], H0[1], 6, 'fk') + K.c(E[0], E[1], 5, 'fk') + K.c(T[0], T[1], 4, 'fA');
      const m1 = mezcla(H0, E, 0.5), m2 = mezcla(E, T, 0.5);
      s += K.t(m1[0] - 12, m1[1], p.a, 's ta', 'end') + K.t(m2[0], m2[1] - 10, p.b, 's tg');
      return s;
    },
    aviso: (v, p) => `Con el codo doblado, la mano llega a más de ${p.a - p.b} (la resta) y a menos de ${p.a + p.b} (la suma). En la resta queda plegado; en la suma, estirado.`,
    bien: (v, p) => `De ${p.a - p.b + 1} a ${p.a + p.b - 1}: hombro, codo y mano forman un triángulo, y su tercer lado va entre la resta y la suma.`,
  });

  // 7 · En movimiento: la tijera. Se abre con el asa de arriba a la derecha; el ángulo marcado es su opuesto o su vecino. Al soltar
  // corta el papel.
  const TJ = [170, 116];
  const esq = (q, x) => ({ BL: x, TL: 180 - x, BR: 180 - x }[q]);
  const arcoDe = (q, x) => ({ BL: [180, 180 + x], TL: [x, 180], BR: [180 + x, 360] }[q]);
  XG.suelta('tijera-papel', {
    guia: [['turn', 'Abre la tijera con su asa y suéltala: corta el papel.', {}]],
    alto: 236, ms: 1200, pie: 'Abre la tijera y suéltala.',
    asa: () => ({ min: 10, max: 170, paso: 5, ini: 90, cara: XG.asa.xy, en: x => XPK.at(TJ[0], TJ[1], 84, x), de: (px, py) => { const g = g360(TJ, px, py); return g > 180 ? (g > 270 ? 10 : 170) : g; } }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      let s = K.r(26, 22, 288, 190, 'fc', 4);
      if (f > 0) { const a = K.at(TJ[0], TJ[1], 140 * f, x), b = K.at(TJ[0], TJ[1], 140 * f, x + 180); s += K.l(a[0], a[1], b[0], b[1], 'lf d'); }
      const [a0, a1] = arcoDe(t.esq, x), m = K.at(TJ[0], TJ[1], 58, (a0 + a1) / 2), va = esq(t.esq, x);
      s += K.sec(TJ[0], TJ[1], 42, a0, a1, 'fg') + K.t(m[0], m[1] + 5, f >= 1 ? `${N(va)}°` : '?', f >= 1 ? (va === t.mide ? 'to' : 'tf') : 'tg');
      s += K.sec(TJ[0], TJ[1], 22, 0, x, 'fa') + K.t(...K.at(TJ[0], TJ[1], 32, x / 2).map((q, i) => q + (i ? 4 : 0)), `${N(x)}°`, 's ta');
      const hoja = (g, cls) => { const P = K.at(TJ[0], TJ[1], 122, g), Q = K.at(TJ[0], TJ[1], 48, g + 180), O = K.at(TJ[0], TJ[1], 72, g + 180); return barra(K, P, Q, cls, 6) + `<circle class="xl ${cls}" cx="${K.n(O[0])}" cy="${K.n(O[1])}" r="13" style="stroke-width:5"/>`; };
      return s + hoja(0, 'lm') + hoja(x, 'la') + K.c(TJ[0], TJ[1], 4.5, 'fk');
    },
    falla: (t, x) => `Con ${N(x)}° arriba a la derecha, el marcado mide ${N(esq(t.esq, x))}°. ${t.esq === 'BL' ? 'El de enfrente por el vértice es igual al de arriba a la derecha.' : 'Es vecino del de arriba a la derecha: juntos suman 180°.'}`,
    cuenta: t => (t.esq === 'BL' ? `$${t.g}^\\circ$ (opuestos por el vértice)` : `$180^\\circ - ${t.mide}^\\circ = ${t.g}^\\circ$`),
  });

  // ───────────────────────────────────────────────────── Tales y semejanza ─────────────────────────────────────────────────────

  // 1 · Dos sombras y la niebla (ensayo, dos mundos): el sol mueve a la vez la sombra del palo y la del árbol; la copa está en la
  // niebla. Se sube la bandera a la altura de la copa y el viento se lleva la niebla.
  const SD = { y: 222, u: 11, palo: 70, arbol: 150, ks: [0.5, 0.75, 1, 1.25], sol: [[104, 28], [78, 40], [54, 58], [34, 82]] };
  const niebla = [[132, 66, 30], [168, 46, 32], [198, 78, 27], [150, 108, 32], [186, 124, 26], [124, 128, 22], [114, 92, 20]];
  const sdI = v => Math.max(0, Math.min(3, Math.round(v.s)));
  XG.ensayo('sol-dos-sombras', {
    guia: [['drag', 'Mueve el sol y sube la bandera. Toca ▶ y el viento se lleva la niebla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el sol, sube la bandera y lanza.', alto: () => 262, ms: 1800,
    lanza: () => [312, 34],
    ini: () => ({ s: 0, h: 4 }),
    asas: () => [
      { k: 's', min: 0, max: 3, paso: 1, cara: XG.asa.xy, en: v => SD.sol[sdI(v)], de: (x, y) => SD.sol.map((q, i) => [Math.hypot(q[0] - x, q[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1] },
      { k: 'h', min: 1, max: 18, paso: 0.5, cara: XG.asa.v, en: v => [SD.arbol + 24, SD.y - v.h * SD.u], de: (x, y) => (SD.y - y) / SD.u }],
    logra: (v, p) => v.h === p.H,
    resultado: (v, p) => (v.h === p.H ? 'Tu bandera tocó justo la copa.' : v.h < p.H ? 'La copa quedó por encima de tu bandera.' : 'Tu bandera quedó por encima de la copa.'),
    sol: p => ({ s: 2, h: p.H }), texto: p => `el árbol mide ${p.H} m`,
    aviso: () => 'A la misma hora, la sombra de cada cosa es su altura multiplicada por el mismo número. Mira cuánto da cada metro del palo y úsalo con la sombra del árbol.',
    bien: (v, p) => `Cuando la sombra del palo mide lo mismo que el palo, la del árbol mide lo mismo que el árbol: ${p.H} m. Con cualquier hora, la razón es la misma.`,
    lee: v => `tu bandera: $${v.h}$ m`,
    dib(v, K, p, t, mem) {
      const { y, u } = SD, k = SD.ks[sdI(v)], sol = SD.sol[sdI(v)];
      const pt = [SD.palo, y - p.palo * u], ps = SD.palo + p.palo * k * u, at = SD.arbol + p.H * k * u, top = y - p.H * u;
      let s = K.c(sol[0], sol[1], 11, 'fG');
      s += K.l(14, y, 326, y, 'la gr');
      s += barra(K, [SD.palo, y], [ps, y], 'lm', 5) + barra(K, [SD.arbol, y], [Math.min(at, 326), y], 'lm', 7);
      s += K.l(pt[0] - (ps - pt[0]) * 1.2, pt[1] - (y - pt[1]) * 1.2, ps, y, 'lg d');
      s += barra(K, [SD.palo, y], pt, 'la', 4) + K.t(SD.palo - 7, y - 8, `${p.palo} m`, 's ta', 'end');
      s += K.t((SD.palo + ps) / 2, y + 18, `${N(p.palo * k)} m`, 's tm') + K.t(Math.min((SD.arbol + at) / 2, 260), y + 34, `sombra ${N(p.H * k)} m`, 's tm');
      mem.rastros.forEach(r => { s += K.l(SD.arbol, y - r.v.h * u, SD.arbol + 30, y - r.v.h * u, 'lm rastro'); });
      if (t > 0) s += K.l(at, y, SD.arbol, top, 'lg d');
      s += barra(K, [SD.arbol, y], [SD.arbol, top], 'lm', 6) + K.c(SD.arbol, top, 16, 'fo');
      const op = Math.max(0, 1 - t), dx = 50 * t;
      if (op > 0) s += `<g opacity="${K.n(op)}">${niebla.map(([x, q, r]) => K.c(x + dx, q, r, 'fc sn')).join('')}</g>`;
      const fy = y - v.h * u, bien = t >= 1 && v.h === p.H;
      s += K.l(SD.arbol, fy, SD.arbol + 24, fy, t >= 1 ? (bien ? 'lo' : 'lf') : 'lg d') + K.p([[SD.arbol + 24, fy - 12], [SD.arbol + 44, fy - 6], [SD.arbol + 24, fy]], 'fG')
        + K.t(SD.arbol + 48, fy + 4, `${N(v.h)} m`, 's tg', 'start');
      return s;
    },
  });

  // 2 · El nudo de Tales: tres repisas paralelas cortan dos cuerdas. La de la derecha está estirada aparte (abajo): se pone el nudo
  // donde la cruzará la repisa del medio. Al comprobar, la cuerda vuela a su sitio y la repisa queda paralela o torcida.
  const NT = { L0: [30, 34], uL: 14, fL: 0.2, R0: [150, 34], sy: 214, sx: 30, sw: 270 };
  const nt = p => {
    const dir = [Math.sin(NT.fL), Math.cos(NT.fL)], largo = (p.a + p.b) * NT.uL, baja = largo * dir[1], larR = p.total * NT.uL, fR = Math.acos(Math.min(1, baja / larR));
    return { dir, L1: [NT.L0[0] + largo * dir[0], NT.L0[1] + baja], K2: [NT.L0[0] + p.a * NT.uL * dir[0], NT.L0[1] + p.a * NT.uL * dir[1]], R1: [NT.R0[0] + larR * Math.sin(fR), NT.L0[1] + baja] };
  };
  XG.tacto('nudo-tales', {
    guia: [['drag', 'Corre el nudo por la cuerda de abajo. Al comprobar, la cuerda vuela a su sitio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 10 }), alto: () => 236, pie: 'Corre el nudo por la cuerda estirada.',
    asas: p => [{ k: 's', min: 0.5, max: p.total - 0.5, paso: 0.5, teclaH: true, cara: XG.asa.h, en: (v, q) => [NT.sx + v.s * NT.sw / q.total, NT.sy], de: (x, y, v, q) => (x - NT.sx) * q.total / NT.sw }],
    ok: (v, p) => v.s * (p.a + p.b) === p.a * p.total,
    sol: p => ({ s: p.a * p.total / (p.a + p.b) }), texto: p => `el nudo a ${N(p.a * p.total / (p.a + p.b))} del extremo de arriba`,
    vivo: v => `nudo a ${N(v.s)} del extremo de arriba`,
    dib(v, K, p, f) {
      const G = nt(p), y3 = G.L1[1], y2 = G.K2[1], S0 = mezcla([NT.sx, NT.sy], NT.R0, f), S1 = mezcla([NT.sx + NT.sw, NT.sy], G.R1, f), nudo = mezcla(S0, S1, v.s / p.total);
      let s = K.l(14, NT.L0[1], 326, NT.L0[1], 'la gr') + K.l(14, y3, 326, y3, 'la gr') + K.l(14, y2, G.K2[0] + 34, y2, 'la gr');
      s += barra(K, NT.L0, G.L1, 'lg', 4) + K.c(G.K2[0], G.K2[1], 5, 'fG');
      const m1 = mezcla(NT.L0, G.K2, 0.5), m2 = mezcla(G.K2, G.L1, 0.5);
      s += K.t(m1[0] + 12, m1[1] + 4, p.a, 's tg', 'start') + K.t(m2[0] + 12, m2[1] + 4, p.b, 's tg', 'start');
      s += K.c(NT.R0[0], NT.R0[1], 4, 'fk') + K.c(G.R1[0], G.R1[1], 4, 'fk') + K.f(1 - f, K.t(NT.R0[0] + 8, NT.R0[1] + 18, 'aquí va la otra cuerda', 's tm', 'start'));
      s += barra(K, S0, S1, 'lg', 4);
      if (f <= 0) for (let i = 0; i <= p.total; i++) { const x = NT.sx + i * NT.sw / p.total; s += K.l(x, NT.sy + 4, x, NT.sy + (i % 5 ? 8 : 12), 'lm'); }
      s += K.f(1 - f, K.t(NT.sx, NT.sy - 10, 'arriba', 's tm', 'start') + K.t(NT.sx + NT.sw, NT.sy - 10, `mide ${p.total}`, 's tm', 'end'));
      s += K.f(f, barra(K, G.K2, nudo, v.s * (p.a + p.b) === p.a * p.total ? 'lo' : 'lf', 4));
      return s + K.c(nudo[0], nudo[1], 6, 'fG');
    },
    aviso: (v, p) => `En la cuerda de la izquierda el primer tramo es ${p.a} de ${p.a + p.b}; en la otra debe ser la misma parte de ${p.total}. Tu nudo dejó ${N(v.s)} de ${p.total}.`,
    bien: (v, p) => `${p.a} de ${p.a + p.b} es la misma parte que ${N(v.s)} de ${p.total}: la repisa del medio queda paralela (Tales).`,
  });

  // 3 · La barra de la carpa: una barra paralela a la base corta un triángulo pequeño arriba. Su largo no se ve mientras se mueve.
  const CP = { Bl: [60, 210], u: 16 };
  const cpA = p => [CP.Bl[0] + 90, CP.Bl[1] - Math.sqrt((p.lado * CP.u) ** 2 - 90 * 90)];
  const cpBr = p => [CP.Bl[0] + p.base * CP.u, CP.Bl[1]];
  XG.tacto('corta-paralela', {
    guia: [['drag', 'Sube o baja la barra por el lado de la carpa.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ x: 3 }), alto: () => 236, pie: 'Corre la barra por el lado.',
    asas: p => [{ k: 'x', min: 1, max: p.lado - 1, paso: 1, cara: XG.asa.xy, en: (v, q) => mezcla(cpA(q), CP.Bl, v.x / q.lado), de: (x, y, v, q) => { const A = cpA(q), d = [CP.Bl[0] - A[0], CP.Bl[1] - A[1]]; return ((x - A[0]) * d[0] + (y - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]) * q.lado; } }],
    ok: (v, p) => p.base * v.x === p.barra * p.lado,
    sol: p => ({ x: p.barra * p.lado / p.base }), texto: p => `la barra a ${N(p.barra * p.lado / p.base)} de la punta`,
    vivo: v => `barra a ${N(v.x)} de la punta`,
    dib(v, K, p, f) {
      const A = cpA(p), Bl = CP.Bl, Br = cpBr(p), L = mezcla(A, Bl, v.x / p.lado), Rr = mezcla(A, Br, v.x / p.lado), largo = p.base * v.x / p.lado;
      let s = K.l(14, Bl[1], 326, Bl[1], 'lm') + K.p([A, Bl, Br], 'fa') + K.f(f, K.p([A, L, Rr], 'fg'));
      const nx = -(Bl[1] - A[1]), ny = Bl[0] - A[0], nl = Math.hypot(nx, ny);
      for (let i = 1; i < p.lado; i++) { const P = mezcla(A, Bl, i / p.lado); s += K.l(P[0], P[1], P[0] + nx / nl * 6, P[1] + ny / nl * 6, 'lm'); }
      const ml = mezcla(A, Bl, 0.5);
      s += K.t(ml[0] - 30, ml[1] - 4, `lado ${p.lado}`, 's ta', 'end') + K.t((Bl[0] + Br[0]) / 2, Bl[1] + 20, `base ${p.base}`, 's ta');
      s += barra(K, L, Rr, 'lg', 6) + K.c(A[0], A[1], 4, 'fk') + K.t(A[0], A[1] - 10, 'punta', 's tm');
      return s + K.f(f, K.t((L[0] + Rr[0]) / 2, L[1] - 9, N(largo), largo === p.barra ? 'b to' : 'b tf'));
    },
    aviso: (v, p) => (v.x === p.lado - p.barra * p.lado / p.base ? 'Contaste desde abajo: el triángulo pequeño es el de arriba, y su lado se cuenta desde la punta.' : `Con la barra a ${N(v.x)} de la punta, el triángulo de arriba es ${N(v.x)}/${p.lado} del grande: la barra mide ${p.base} · ${N(v.x)}/${p.lado} = ${N(p.base * v.x / p.lado)}.`),
    bien: (v, p) => `La barra está a ${N(v.x)} de ${p.lado} desde la punta: mide ${p.base} · ${N(v.x)}/${p.lado} = ${p.barra}, la misma parte de la base.`,
  });

  // 4 · El mosaico que se copia con baldosas del mismo tamaño: si el lado crece por k, las baldosas crecen por k · k.
  const CB = { o: [24, 44], t: 14, c: [100, 44] };
  XG.tacto('copia-baldosas', {
    guia: [['drag', 'Estira la esquina de la copia: crece sin deformarse.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 1.5 }), alto: () => 216, pie: 'Estira la copia por su esquina.',
    asas: () => [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: XG.asa.xy, en: (v, q) => [CB.c[0] + q.w * CB.t * v.k, CB.c[1] + q.h * CB.t * v.k], de: (x, y, v, q) => { const dx = q.w * CB.t, dy = q.h * CB.t; return ((x - CB.c[0]) * dx + (y - CB.c[1]) * dy) / (dx * dx + dy * dy); } }],
    ok: (v, p) => p.w * p.h * v.k * v.k === p.n,
    sol: p => ({ k: Math.sqrt(p.n / (p.w * p.h)) }), texto: p => `el lado por ${N(Math.sqrt(p.n / (p.w * p.h)))}`,
    vivo: v => `el lado por ${N(v.k)}`,
    dib(v, K, p, f) {
      const { o, t, c } = CB, W = p.w * t * v.k, H = p.h * t * v.k, n = p.w * p.h * v.k * v.k;
      let s = '';
      for (let i = 0; i < p.w; i++) for (let j = 0; j < p.h; j++) s += K.r(o[0] + i * t, o[1] + j * t, t, t, 'fg', 0);
      s += K.t(o[0] + p.w * t / 2, o[1] + p.h * t + 16, `${p.w * p.h} baldosas`, 's tg');
      s += K.r(c[0], c[1], W, H, 'fa', 2);
      if (f > 0) {
        let g = '';
        for (let x = c[0] + t; x < c[0] + W - 0.5; x += t) g += K.l(x, c[1], x, c[1] + H, 'lr');
        for (let y = c[1] + t; y < c[1] + H - 0.5; y += t) g += K.l(c[0], y, c[0] + W, y, 'lr');
        s += K.f(f, g + K.t(c[0] + W / 2, Math.min(c[1] + H + 18, 210), `${N(n)} baldosas`, n === p.n ? 'b to' : 'b tf'));
      }
      return s + K.t(c[0] + W - 8, c[1] + H - 8, `×${N(v.k)}`, 's ta', 'end') + K.t(c[0], c[1] - 10, 'la copia', 's tm', 'start');
    },
    aviso: (v, p) => `Con el lado por ${N(v.k)}, lo que cubre crece por ${N(v.k)} · ${N(v.k)} = ${N(v.k * v.k)}: la copia gasta ${N(p.w * p.h * v.k * v.k)} baldosas.`,
    bien: (v, p) => `El lado por ${N(v.k)} hace el área ${N(v.k * v.k)} veces mayor: ${p.w * p.h} · ${N(v.k * v.k)} = ${p.n} baldosas.`,
  });

  // 5 · El tanque que se llena (ensayo): con la maqueta se echan los litros pedidos en el tanque real. Si su lado crece por k,
  // le cabe k · k · k veces más: o se riega, o no se llena, o se llena justo.
  const MT = { o: [54, 178], u: 16, O: [184, 204] };
  const capa = (v, p) => p.litros * v.k ** 3;
  XG.ensayo('maqueta-tanque', {
    guia: [['drag', 'Estira el tanque por su esquina y toca ▶: le echan agua con la maqueta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Estira el tanque real y lánzalo.', alto: () => 236, ms: 2400,
    lanza: () => [314, 206],
    ini: () => ({ k: 1.5 }),
    asas: () => [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: XG.asa.xy, en: v => [MT.O[0] + 13.856 * v.k, MT.O[1] - 22.4 * v.k], de: (x, y) => ((x - MT.O[0]) * 13.856 - (y - MT.O[1]) * 22.4) / (13.856 ** 2 + 22.4 ** 2) }],
    logra: (v, p) => capa(v, p) === p.meta,
    resultado: (v, p) => { const c = capa(v, p); return c === p.meta ? `Los ${p.meta} litros lo llenaron justo.` : c < p.meta ? `Le cabían ${N(c)} L: el agua se regó.` : `Echaron ${p.meta} L y no se llenó: le caben ${N(c)} L.`; },
    sol: p => ({ k: Math.cbrt(p.meta / p.litros) }), texto: p => `el lado por ${N(Math.cbrt(p.meta / p.litros))}`,
    aviso: () => 'Lo que guarda un tanque es un volumen: si el lado crece por k, el volumen crece por k · k · k. Busca cuántas maquetas deben caber en el grande.',
    bien: (v, p) => `Lado por ${N(v.k)}: volumen por ${N(v.k ** 3)}. ${p.litros} L · ${N(v.k ** 3)} = ${p.meta} L.`,
    lee: (v, p) => `le caben $${p.litros} \\cdot ${N(v.k)}^3$ L`,
    dib(v, K, p, t, mem) {
      const u = MT.u * v.k, c = capa(v, p), vol = p.meta * t, lleno = Math.min(1, vol / c);
      let s = K.l(14, 212, 326, 212, 'lm') + K.caja(MT.o, MT.u, 1, 1, 1, 'fg', false) + K.t(MT.o[0], MT.o[1] + 22, `maqueta: ${p.litros} L`, 's tg');
      mem.rastros.forEach(r => { s += K.caja(MT.O, MT.u * r.v.k, 1, 1, 1, 'fn rastro', false); });
      if (t > 0) s += K.caja(MT.O, u, 1, 1, lleno, 'ag', false);
      s += K.caja(MT.O, u, 1, 1, 1, 'fn', false) + K.t(MT.O[0], MT.O[1] + 22, `tanque real: ×${N(v.k)}`, 's ta');
      if (t > 0 && t < 1) {
        const top = K.iso(MT.O, u, 0.5, 0.5, 1.15), M = K.iso(MT.o, MT.u, 1, 0, 1.1);
        for (let i = 0; i < 5; i++) { const q = mezcla(M, top, ((t * 6 + i / 5) % 1)); s += K.c(q[0], q[1], 2.6, 'ag2'); }
        s += K.t(170, 28, `${Math.floor(p.meta / p.litros * t)} maquetas echadas`, 's tm');
      }
      if (t > 0 && vol > c) for (let i = 0; i < 6; i++) { const q = K.iso(MT.O, u, i % 2 ? 1.05 : -0.05, (i % 3) / 2, 1 - ((t * 3 + i / 6) % 1)); s += K.c(q[0], q[1], 2.8, 'ag2'); }
      return s;
    },
  });

  // 6 · La linterna (ensayo): la figura de cartón se corre por el riel y, al encender, su sombra crece en la pared en la misma razón
  // que la distancia. Es una homotecia con centro en la linterna.
  const LP = { O: [34, 122], pared: 300, riel: 228, c: 13 };
  const lu = p => (LP.pared - LP.O[0]) / p.D;
  XG.ensayo('linterna-pared', {
    guia: [['drag', 'Corre la figura por el riel y toca ▶: la linterna se enciende.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corre la figura y enciende la linterna.', alto: () => 250, ms: 1500,
    lanza: () => [230, 32],
    ini: () => ({ d: 9 }),
    asas: p => [{ k: 'd', min: 1, max: p.D - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: (v, q) => [LP.O[0] + v.d * lu(q), LP.riel], de: (x, y, v, q) => (x - LP.O[0]) / lu(q) }],
    logra: (v, p) => v.d * p.veces === p.D,
    resultado: (v, p) => { const k = p.D / v.d; return k === p.veces ? 'La sombra llenó justo el marco.' : k > p.veces ? 'La sombra salió más grande que el marco.' : 'La sombra quedó más pequeña que el marco.'; },
    sol: p => ({ d: p.D / p.veces }), texto: p => `la figura a ${N(p.D / p.veces)} pasos de la linterna`,
    aviso: () => 'La sombra crece tantas veces como la pared está más lejos que la figura: pared ÷ figura. Busca dónde esa división da lo que pide el marco.',
    bien: (v, p) => `La pared está ${N(p.D / v.d)} veces más lejos que la figura: la sombra es ${N(p.D / v.d)} veces más alta. Es una homotecia con centro en la linterna.`,
    lee: (v, p) => `$${p.D} \\div ${N(v.d)}$`,
    dib(v, K, p, t, mem) {
      const { O, pared, riel, c } = LP, u = lu(p), x = O[0] + v.d * u, k = p.D / v.d;
      let s = K.l(pared, 14, pared, riel, 'la gr') + K.r(pared - 5, O[1] - c * p.veces, 10, 2 * c * p.veces, 'fn d', 1) + K.t(pared - 10, O[1] - c * p.veces - 8, 'marco', 's tm', 'end');
      s += K.l(14, riel, pared, riel, 'lm');
      for (let i = 0; i <= p.D; i++) s += K.l(O[0] + i * u, riel - 3, O[0] + i * u, riel + 3, 'lm') + (i % 2 ? '' : K.t(O[0] + i * u, riel + 17, i, 's tm'));
      mem.rastros.forEach(r => { const kk = Math.min(p.D / r.v.d, 8); s += K.l(pared + 7, O[1] - c * kk, pared + 7, O[1] + c * kk, 'lm rastro'); });
      if (t > 0) {
        const h = Math.min(c * k, 110);
        s += K.f(t * 0.6, K.p([O, [pared, O[1] - h], [pared, O[1] + h]], 'fg')) + K.f(t, K.l(O[0], O[1], pared, O[1] - h, 'lg') + K.l(O[0], O[1], pared, O[1] + h, 'lg') + barra(K, [pared, O[1] - h], [pared, O[1] + h], 'lf', 8));
      }
      s += K.l(x, O[1] + c, x, riel, 'lm') + K.p([[x - 7, O[1] + c], [x + 7, O[1] + c], [x, O[1] - c]], 'fz');
      return s + K.r(O[0] - 14, O[1] - 9, 16, 18, 'fz', 3) + K.c(O[0] + 4, O[1], 5, t > 0 ? 'fG' : 'fM');
    },
  });

  // 7 · En movimiento: la torre. Con la sombra de un palo y la de la torre a la misma hora, se sube la torre hasta su altura y, al
  // soltar, el rayo de sol dice si quedó bien.
  const ST = { y: 214, u: 7, palo: 40, torre: 118 };
  XG.suelta('sube-torre', {
    guia: [['fling', 'Sube la torre hasta su altura y suéltala: el rayo de sol la mide.', {}]],
    alto: 236, ms: 1400, pie: 'Sube la torre y suéltala.',
    asa: () => ({ min: 1, max: 24, paso: 1, ini: 4, cara: XG.asa.v, en: x => [ST.torre + 11, ST.y - x * ST.u], de: (px, py) => (ST.y - py) / ST.u }),
    meta: t => t.h,
    dib(t, x, K, p, f) {
      const { y, u } = ST, ps = ST.palo + t.sp * u, ts = ST.torre + t.st * u, top = [ST.torre, y - t.h * u];
      let s = K.c(30, 30, 10, 'fG') + K.l(14, y, 326, y, 'la gr');
      s += barra(K, [ST.palo, y], [ps, y], 'lm', 5) + barra(K, [ST.palo, y], [ST.palo, y - t.hp * u], 'la', 4) + K.t(ST.palo - 6, y - t.hp * u - 6, `${t.hp} m`, 's ta', 'end') + K.t((ST.palo + ps) / 2, y + 18, `${t.sp} m`, 's tm');
      s += barra(K, [ST.torre, y], [ts, y], 'lm', 7) + K.t((ST.torre + ts) / 2 + 10, y + 18, `sombra ${t.st} m`, 's tm');
      s += K.r(ST.torre - 11, y - x * u, 22, x * u, 'fz', 1) + K.t(ST.torre - 16, y - x * u + 4, `${N(x)} m`, 's ta', 'end');
      if (f > 0) {
        s += K.l(ps, y, ps + (ST.palo - ps) * f, y - t.hp * u * f, 'lg d') + K.l(ts, y, ts + (top[0] - ts) * f, y - t.h * u * f, 'lg');
        if (f >= 1) s += K.c(top[0], top[1], 5, x === t.h ? 'fo' : 'fF');
      }
      return s;
    },
    falla: (t, x) => `${x > t.h ? 'La torre quedó más alta que donde llega el rayo de sol.' : 'La torre quedó más baja que donde llega el rayo de sol.'} A la misma hora, altura ÷ sombra es igual en el palo y en la torre.`,
    cuenta: t => `$\\tfrac{${t.hp}}{${t.sp}} \\cdot ${t.st} = ${t.h}$`,
  });

  // ──────────────────────────────────────────────── Razones trigonométricas ────────────────────────────────────────────────

  // 1 · La rampa en la cuadrícula: largo fijo y seno pedido a la vez. Se ve el largo; el seno sale al comprobar.
  const RS = { O: [40, 202], u: 22 };
  XG.tacto('rampa-seno', {
    guia: [['drag', 'Arrastra la punta de la rampa por la cuadrícula.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ i: 4, j: 2 }), alto: () => 228, pie: 'Arrastra la punta de la rampa.',
    asas: () => [{ k: ['i', 'j'], min: [1, 1], max: [12, 8], paso: 1, cara: XG.asa.xy, en: v => [RS.O[0] + v.i * RS.u, RS.O[1] - v.j * RS.u], de: (x, y) => [(x - RS.O[0]) / RS.u, (RS.O[1] - y) / RS.u] }],
    ok: (v, p) => v.i * v.i + v.j * v.j === p.L * p.L && v.j === p.op,
    sol: p => ({ i: Math.sqrt(p.L * p.L - p.op * p.op), j: p.op }), texto: p => `sube ${p.op} y avanza ${N(Math.sqrt(p.L * p.L - p.op * p.op))}`,
    vivo: v => `rampa: ${N1(Math.hypot(v.i, v.j))} m`,
    dib(v, K, p, f) {
      const { O, u } = RS, T = [O[0] + v.i * u, O[1] - v.j * u], L = Math.hypot(v.i, v.j);
      let s = '';
      for (let i = 0; i <= 12; i++) s += K.l(O[0] + i * u, O[1], O[0] + i * u, O[1] - 8 * u, 'lr');
      for (let j = 0; j <= 8; j++) s += K.l(O[0], O[1] - j * u, O[0] + 12 * u, O[1] - j * u, 'lr');
      s += K.p([O, [T[0], O[1]], T], 'fa') + K.l(T[0], T[1], T[0], O[1], 'lm d') + barra(K, O, T, 'la', 5) + K.ang(O, [O[0] + 40, O[1]], T, 26, 'θ', 'fg', 's');
      s += K.r(T[0] - 4, T[1] - 14, 34, 14, 'fz', 2);
      const ok = v.j === p.op && L === p.L;
      return s + K.f(f, K.t(T[0] + 8, (T[1] + O[1]) / 2 + 4, N(v.j), 'tf', 'start') + K.t((O[0] + T[0]) / 2, O[1] + 18, N(v.i), 'tg') + K.t(O[0] + 10, 24, `sen θ = ${N(v.j)}/${N1(L)}`, ok ? 'to' : 'tf', 'start'));
    },
    aviso: v => `Tu rampa mide ${N1(Math.hypot(v.i, v.j))} y sube ${N(v.j)}: su seno es ${N(v.j)} ÷ ${N1(Math.hypot(v.i, v.j))}. El seno es lo que sube (el opuesto) entre la rampa (la hipotenusa).`,
    bien: (v, p) => `Sube ${N(v.j)} en una rampa de ${p.L}: seno = ${N(v.j)}/${p.L}, lo pedido. Avanza ${N(v.i)}, como pide Pitágoras.`,
  });

  // 2 · Toboganes gemelos: el grande tiene el mismo ángulo que el pequeño. Se estira su rampa (se ve su largo, no su altura).
  const TGm = { F: [122, 214], u: 8 };
  const tgDir = p => { const s = p.sube / p.rampa; return [Math.sqrt(1 - s * s), s]; };
  XG.tacto('tobogan-gemelo', {
    guia: [['drag', 'Estira la rampa del tobogán grande por su punta.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ L: 8 }), alto: () => 236, pie: 'Estira la rampa del grande.',
    asas: () => [{ k: 'L', min: 4, max: 30, paso: 1, cara: XG.asa.xy, en: (v, q) => { const [c, s] = tgDir(q); return [TGm.F[0] + v.L * TGm.u * c, TGm.F[1] - v.L * TGm.u * s]; }, de: (x, y, v, q) => { const [c, s] = tgDir(q); return ((x - TGm.F[0]) * c + (TGm.F[1] - y) * s) / TGm.u; } }],
    ok: (v, p) => v.L * p.sube === p.alto * p.rampa,
    sol: p => ({ L: p.alto * p.rampa / p.sube }), texto: p => `una rampa de ${N(p.alto * p.rampa / p.sube)} m`,
    vivo: v => `rampa del grande: ${N(v.L)} m`,
    dib(v, K, p, f) {
      const [c, sn] = tgDir(p), { F, u } = TGm, T = [F[0] + v.L * u * c, F[1] - v.L * u * sn], m0 = [22, 214], m1 = [22 + p.rampa * 10 * c, 214 - p.rampa * 10 * sn];
      let s = K.l(14, 214, 326, 214, 'la gr');
      s += barra(K, m0, m1, 'lg', 4) + K.l(m1[0], m1[1], m1[0], 214, 'lm') + K.t(m1[0] + 5, (m1[1] + 214) / 2 + 4, `${p.sube} m`, 's tm', 'start') + K.t((m0[0] + m1[0]) / 2 - 4, (m0[1] + m1[1]) / 2 - 8, `${p.rampa} m`, 's tg', 'end');
      for (let i = 1; i <= v.L; i++) { const P = [F[0] + i * u * c, F[1] - i * u * sn]; s += K.l(P[0], P[1], P[0] - sn * (i % 5 ? 4 : 8), P[1] - c * (i % 5 ? 4 : 8), 'lm'); }
      s += barra(K, F, T, 'la', 6) + K.r(T[0] - 2, T[1] - 4, 26, 8, 'fz', 2) + K.ang(F, [F[0] + 40, F[1]], T, 24, '', 'fg') + K.ang(m0, [m0[0] + 30, 214], m1, 14, '', 'fg');
      return s + K.f(f, K.l(T[0], T[1], T[0], 214, 'lf d') + K.t(T[0] + 8, (T[1] + 214) / 2, `${N(v.L * sn)} m`, v.L * p.sube === p.alto * p.rampa ? 'to' : 'tf', 'start'));
    },
    aviso: (v, p) => `Con el mismo ángulo, en los dos toboganes lo que sube ÷ la rampa vale ${p.sube}/${p.rampa}. Con ${N(v.L)} m de rampa sube ${N(v.L * p.sube / p.rampa)} m.`,
    bien: (v, p) => `Mismo ángulo, misma razón: ${p.alto} ÷ ${N(v.L)} = ${p.sube} ÷ ${p.rampa}. El tamaño no cambia el seno.`,
  });

  // 3 · El haz del faro (ensayo, el mar se mueve): se baja el haz un ángulo y se enciende. Cada intento deja su rastro.
  const FH = { L: [52, 64], mar: 194, u: 6.5 };
  const caeEn = g => FH.L[0] + (FH.mar - FH.L[1]) / Math.tan(R(Math.max(0.5, g)));
  const barcoX = p => FH.L[0] + p.d * FH.u;
  XG.ensayo('faro-haz', {
    guia: [['turn', 'Baja el haz del faro con su asa y toca ▶ para encenderlo.', {}]],
    pie: 'Baja el haz y enciende el faro.', alto: () => 232, ms: 1800, vive: true,
    lanza: () => [312, 30],
    ini: () => ({ g: 10 }),
    asas: () => [{ k: 'g', min: 5, max: 85, paso: 5, cara: XG.asa.xy, en: v => XPK.at(FH.L[0], FH.L[1], 48, -v.g), de: (x, y) => -giro(FH.L, x, y) }],
    logra: (v, p) => v.g === p.g,
    resultado: (v, p) => (v.g === p.g ? 'El haz alumbró el barco.' : caeEn(v.g) < barcoX(p) ? 'El haz cayó al agua antes del barco.' : 'El haz pasó por encima del barco y cayó más lejos.'),
    sol: p => ({ g: p.g }), texto: p => `bajar el haz ${p.g}°`,
    aviso: () => 'El ángulo que baja el haz es el mismo con que el barco ve la luz (alternos): desde el barco, la altura del faro queda enfrente y la distancia, al lado. Esa razón es la tangente.',
    bien: (v, p) => `${p.h} ÷ ${p.d} ≈ ${N(p.h / p.d)}, la tangente de ${v.g}°: el haz cae justo en el barco.`,
    lee: v => `el haz baja $${N(v.g)}^\\circ$`,
    dib(v, K, p, t, mem) {
      const { L, mar } = FH, re = reloj(mem), bx = barcoX(p), sube = Math.sin(re * 1.8) * 1.5;
      const fin = g => { const x = caeEn(g); return x <= 326 ? [x, mar] : [326, L[1] + (326 - L[0]) * Math.tan(R(g))]; };
      const ola = [];
      for (let x = 14; x <= 326; x += 8) ola.push([x, mar + Math.sin(x / 13 + re * 2) * 1.6]);
      let s = K.p([...ola, [326, 226], [14, 226]], 'ag') + K.pl(ola, 'la');
      s += K.p([[30, mar + 2], [34, 150], [72, 160], [84, mar + 2]], 'fz') + K.r(44, L[1], 16, 150 - L[1], 'fc', 0) + K.r(40, L[1] - 14, 24, 14, 'fz', 2);
      s += K.l(L[0], L[1], 326, L[1], 'lm d') + K.cota(24, L[1], 24, mar, `${p.h} m`) + K.t((L[0] + bx) / 2, mar + 24, `${p.d} m`, 's ta');
      mem.rastros.forEach(r => { const E = fin(r.v.g); s += K.l(L[0], L[1], E[0], E[1], 'lm d rastro'); });
      const g = t > 0 ? v.g * t : v.g, E = fin(Math.max(0.5, g));
      if (t > 0) {
        const E1 = fin(Math.max(0.5, g - 2)), E2 = fin(g + 2);
        s += K.p([L, E1, E2], 'fg') + K.l(L[0], L[1], E[0], E[1], 'lg');
        if (t >= 1 && E[1] >= mar - 1) s += `<ellipse class="xf fG" cx="${K.n(E[0])}" cy="${K.n(mar)}" rx="12" ry="3" opacity=".7"/>`;
      } else {
        const M = K.at(L[0], L[1], 48, -v.g);
        s += K.l(L[0], L[1], M[0], M[1], 'lg d') + K.ang(L, [L[0] + 40, L[1]], M, 26, `${N(v.g)}°`, 'fg', 's tg');
      }
      const lit = t >= 1 && v.g === p.g;
      s += `<g transform="translate(0 ${K.n(sube)})">${lit ? K.c(bx, mar - 8, 16, 'fG') : ''}${K.p([[bx - 16, mar - 4], [bx + 16, mar - 4], [bx + 10, mar + 4], [bx - 10, mar + 4]], 'fz')}${K.p([[bx, mar - 24], [bx, mar - 6], [bx + 12, mar - 6]], 'fc')}</g>`;
      return s + K.c(L[0], L[1], 5, t > 0 ? 'fG' : 'fM');
    },
  });

  // 4 · La mirada a la azotea: Sofía camina hasta ver el borde de la azotea a 45°. La mirada sale de sus ojos, no del suelo.
  const OA = { y: 226, u: 9, ed: 300 };
  XG.tacto('ojos-azotea', {
    guia: [['drag', 'Arrastra a Sofía por el suelo, acercándola o alejándola del edificio.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ d: 8 }), alto: () => 250, pie: 'Camina hasta el punto justo.',
    asas: () => [{ k: 'd', min: 5, max: 30, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [OA.ed - v.d * OA.u, 240], de: x => (OA.ed - x) / OA.u }],
    ok: (v, p) => Math.abs(v.d - (p.H - p.ojos)) < 1e-6,
    sol: p => ({ d: p.H - p.ojos }), texto: p => `a ${N(p.H - p.ojos)} m del edificio`,
    vivo: v => `a ${N(v.d)} m del edificio`,
    dib(v, K, p, f) {
      const { y, u, ed } = OA, x = ed - v.d * u, ye = y - p.ojos * u, techo = y - p.H * u, llega = ye - v.d * u;
      let s = K.l(14, y, 326, y, 'la gr') + K.r(ed, techo, 26, y - techo, 'fz', 0);
      for (let j = techo + 14; j < y - 10; j += 18) s += K.r(ed + 6, j, 6, 8, 'fc', 1) + K.r(ed + 15, j, 6, 8, 'fc', 1);
      s += K.t(ed - 6, techo + 4, `${p.H} m`, 's ta', 'end');
      for (let d = 0; d <= 30; d++) s += K.l(ed - d * u, y + 2, ed - d * u, y + (d % 5 ? 5 : 9), 'lm') + (d % 5 || !d ? '' : K.t(ed - d * u, y + 21, d, 's tm'));
      s += K.c(x, ye - 3, 4, 'fk') + K.l(x, ye + 1, x, y - 6, 'la') + K.l(x, y - 6, x - 4, y, 'la') + K.l(x, y - 6, x + 4, y, 'la') + K.c(x + 2, ye - 3, 1.4, 'fG');
      s += K.f(f, K.l(x, ye, ed, llega, Math.abs(llega - techo) < 0.5 ? 'lo' : 'lf') + K.l(x, ye, ed, ye, 'lm d') + K.ang([x, ye], [x + 30, ye], [ed, llega], 20, '45°', 'fg', 's tg') + K.c(ed, llega, 4, 'fG'));
      return s;
    },
    aviso: (v, p) => (Math.abs(v.d - p.H) < 1e-6 ? `Olvidaste los ojos: la mirada sale a ${p.ojos} m del suelo, así que sube ${p.ojos} m menos.` : `A 45° la mirada sube lo mismo que avanza: desde ${N(v.d)} m llega a ${N(p.ojos + v.d)} m de altura, y la azotea está a ${p.H} m.`),
    bien: (v, p) => `Desde los ojos (${p.ojos} m) faltan ${N(p.H - p.ojos)} m. A 45° la tangente es 1: hay que estar a esa misma distancia, ${N(v.d)} m.`,
  });

  // 5 · La noria (ensayo): se escoge la cabina y se pone a andar; su altura se dibuja como una onda. Dos condiciones: a cierta
  // altura sobre el eje y bajando.
  const NR = { C: [84, 124], r: 56, gx: 168, gw: 150 };
  XG.ensayo('noria-seno', {
    guia: [['turn', 'Arrastra la cabina por la rueda y toca ▶: la noria gira y dibuja su altura.', {}]],
    pie: 'Escoge la cabina y pon a andar la noria.', alto: () => 236, ms: 2600,
    lanza: () => [312, 214],
    ini: () => ({ a: 0 }),
    asas: () => [{ k: 'a', min: 0, max: 345, paso: 15, cara: XG.asa.xy, en: v => XPK.at(NR.C[0], NR.C[1], NR.r, v.a), de: (x, y) => g360(NR.C, x, y) }],
    logra: (v, p) => Math.abs(p.r * Math.sin(R(v.a)) - p.h) < 1e-9 && Math.cos(R(v.a)) < 0,
    resultado: (v, p) => { const h = p.r * Math.sin(R(v.a)), c = Math.cos(R(v.a)); return `Salió a ${N1(Math.abs(h))} m ${h >= 0 ? 'sobre' : 'bajo'} el eje, ${Math.abs(c) < 1e-9 ? (h > 0 ? 'en lo más alto' : 'en lo más bajo') : c < 0 ? 'bajando' : 'subiendo'}.`; },
    sol: p => ({ a: 180 - Math.asin(p.h / p.r) * 180 / Math.PI }), texto: p => `la cabina a ${N(180 - Math.asin(p.h / p.r) * 180 / Math.PI)}°, a la izquierda y arriba`,
    aviso: () => 'La altura sobre el eje es el radio por el seno del ángulo. La rueda gira al revés del reloj: bajan las cabinas del lado izquierdo.',
    bien: (v, p) => `sen ${N(v.a)}° = ${N(p.h / p.r)}: sale a ${p.h} m sobre el eje y la rueda la lleva hacia abajo. Su altura dibuja una onda que se repite en cada vuelta.`,
    lee: (v, p) => `altura $= ${p.r} \\operatorname{sen} ${N(v.a)}^\\circ$`,
    dib(v, K, p, t, mem) {
      const { C, r, gx, gw } = NR, gira = 360 * t, onda = (a, hasta) => { const q = []; for (let i = 0; i <= 48 * hasta; i++) { const s = i / 48; q.push([gx + gw * s, C[1] - r * Math.sin(R(a + 360 * s))]); } return q; };
      let s = K.l(C[0] - 40, 214, C[0], C[1], 'lm gr') + K.l(C[0] + 40, 214, C[0], C[1], 'lm gr') + K.l(14, 214, 160, 214, 'lm');
      s += `<circle class="xl la" cx="${C[0]}" cy="${C[1]}" r="${r}"/>`;
      for (let k = 0; k < 360; k += 15) { const P = K.at(C[0], C[1], r, k + gira); s += k % 45 ? K.c(P[0], P[1], 1.6, 'fM') : K.l(C[0], C[1], P[0], P[1], 'lr') + K.c(P[0], P[1], 4, 'fc'); }
      s += K.ar(...K.at(C[0], C[1], r + 12, 70), ...K.at(C[0], C[1], r + 12, 110), 'lm') + K.t(C[0], C[1] - r - 22, 'gira así', 's tm');
      s += K.l(C[0], C[1], gx + gw, C[1], 'lm d') + K.t(gx + gw, C[1] - 6, 'eje', 's tm', 'end') + K.l(gx, C[1] - r - 8, gx, C[1] + r + 8, 'lm') + K.t(gx + 4, C[1] - r - 12, 'altura', 's tm', 'start');
      s += K.t(C[0] + r / 2, C[1] + 16, `${p.r} m`, 's tm');
      mem.rastros.forEach(q => { s += K.pl(onda(q.v.a, 1), 'lm rastro'); });
      if (t > 0) { const q = onda(v.a, t); s += K.pl(q, 'lg') + K.c(q[q.length - 1][0], q[q.length - 1][1], 4, 'fG'); }
      const P = K.at(C[0], C[1], r, v.a + gira);
      return s + K.r(P[0] - 7, P[1] - 5, 14, 12, 'fA', 3) + K.c(C[0], C[1], 4, 'fk');
    },
  });

  // 6 · La cometa (el viento la mece): se inclina la cuerda; el punto del suelo bajo la cometa sale al comprobar.
  const CM = { M: [40, 206], L: 180 };
  XG.tacto('cometa-cuerda', {
    guia: [['turn', 'Inclina la cuerda arrastrando la cometa.', {}]],
    ini: () => ({ g: 20 }), alto: () => 232, pie: 'Inclina la cuerda de la cometa.', vive: true,
    asas: () => [{ k: 'g', min: 15, max: 85, paso: 5, cara: XG.asa.xy, en: v => XPK.at(CM.M[0], CM.M[1], CM.L, v.g), de: (x, y) => giro(CM.M, x, y) }],
    ok: (v, p) => Math.abs(p.L * Math.cos(R(v.g)) - p.d) < 1e-9,
    sol: p => ({ g: Math.round(Math.acos(p.d / p.L) * 180 / Math.PI) }), texto: p => `la cuerda a ${N(Math.acos(p.d / p.L) * 180 / Math.PI)}° del suelo`,
    vivo: v => `la cuerda forma $${N(v.g)}^\\circ$ con el suelo`,
    dib(v, K, p, f, mem) {
      const { M, L } = CM, re = f ? 0 : reloj(mem), P = K.at(M[0], M[1], L, v.g), w = [Math.sin(re * 2.1) * 3, Math.cos(re * 1.7) * 2], Q = [P[0] + w[0], P[1] + w[1]], m = mezcla(M, Q, 0.55);
      let s = K.l(14, 214, 326, 214, 'la gr') + `<path class="xl la" d="M${M[0]} ${M[1]} Q${K.n(m[0])} ${K.n(m[1])} ${K.n(Q[0])} ${K.n(Q[1])}"/>`;
      s += K.ang(M, [M[0] + 40, M[1]], P, 30, `${N(v.g)}°`, 'fg', 's tg') + K.c(M[0], M[1], 4, 'fk') + K.l(M[0], M[1] + 1, M[0], 214, 'la');
      s += K.p([[Q[0], Q[1] - 14], [Q[0] + 10, Q[1]], [Q[0], Q[1] + 16], [Q[0] - 10, Q[1]]], 'fg') + K.pl([[Q[0], Q[1] + 16], [Q[0] - 6, Q[1] + 26], [Q[0] + 4, Q[1] + 34]], 'lm');
      const d = p.L * Math.cos(R(v.g));
      return s + K.f(f, K.l(P[0], P[1], P[0], 214, 'lm d') + barra(K, [M[0], 214], [P[0], 214], Math.abs(d - p.d) < 1e-9 ? 'lo' : 'lf', 4) + K.t((M[0] + P[0]) / 2, 228, `${N1(d)} m`, 's'));
    },
    aviso: (v, p) => `Con ${N(v.g)}° el punto bajo la cometa queda a ${N1(p.L * Math.cos(R(v.g)))} m: es la cuerda por el coseno, el lado que toca el ángulo.`,
    bien: (v, p) => `cos ${N(v.g)}° = ${N(p.d / p.L)}: el punto bajo la cometa queda a ${p.d} m de la mano.`,
  });

  // 7 · En movimiento: la grúa. Con el largo del brazo y lo que se pide (alto, afuera, o los dos iguales), se inclina y se suelta.
  const GR = { P: [70, 196], L: 150 };
  XG.suelta('grua-brazo', {
    guia: [['fling', 'Inclina el brazo de la grúa y suéltalo: deja la carga.', {}]],
    alto: 232, ms: 1300, pie: 'Inclina el brazo y suéltalo.',
    asa: () => ({ min: 10, max: 80, paso: 5, ini: 10, cara: XG.asa.xy, en: x => XPK.at(GR.P[0], GR.P[1], GR.L, x), de: (px, py) => giro(GR.P, px, py) }),
    meta: t => t.g,
    dib(t, x, K, p, f) {
      const { P, L } = GR, T = K.at(P[0], P[1], L, x), B = K.at(P[0], P[1], 34, x + 180), alto = t.L * Math.sin(R(x)), afuera = t.L * Math.cos(R(x)), baja = 16 + 20 * f;
      let s = K.l(14, 214, 326, 214, 'lm') + K.r(P[0] - 8, P[1], 16, 214 - P[1], 'fz', 0) + K.l(P[0], P[1], 326, P[1], 'lm d') + K.t(326, P[1] - 6, 'eje', 's tm', 'end');
      s += barra(K, B, T, 'la', 7) + K.r(B[0] - 9, B[1] - 6, 18, 14, 'fz', 2) + K.c(P[0], P[1], 5, 'fk');
      s += K.l(T[0], T[1], T[0], T[1] + baja, 'lm') + K.r(T[0] - 9, T[1] + baja, 18, 12, 'fg', 2);
      const mb = mezcla(P, T, 0.55);
      s += K.ang(P, [P[0] + 40, P[1]], T, 26, x < 25 ? '' : `${N(x)}°`, 'fa', 's ta') + (x < 25 ? K.t(P[0] + 36, P[1] + 14, `${N(x)}°`, 's ta', 'start') : '') + K.t(mb[0] - 6, mb[1] - 10, `${t.L} m`, 's ta', 'end');
      return s + K.f(f, K.l(T[0], T[1], T[0], P[1], 'lf d') + K.t(T[0] + 8, (T[1] + P[1]) / 2, `${N1(alto)} m`, 's tf', 'start') + K.t((P[0] + T[0]) / 2, P[1] + 14, `${N1(afuera)} m`, 's tg'));
    },
    falla: (t, x) => `Con ${N(x)}° la punta queda ${N1(t.L * Math.sin(R(x)))} m sobre el eje y ${N1(t.L * Math.cos(R(x)))} m afuera. ${{ alto: 'La altura es el brazo por el seno.', lejos: 'Lo de afuera es el brazo por el coseno.', igual: 'Alto y afuera iguales: la tangente vale 1.' }[t.pide] || ''}`,
    cuenta: t => `$${t.c}$`,
  });

  return { N, giro, entre, tramo, zig, esquinas, tejado, giros, pose, nt };
})();
;
//#archivo js/games/ma-curvas.js
// Preicfes · Matemáticas · mundo icf-ma-curvas: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el laboratorio de cultivos (exponenciales y logaritmos), la feria con su noria y el puerto con sus olas
// (periódicas) y la mesa de recortes (dominio, rango y cortes). La primera lección del mundo es la muestra (trayectoria-tacto.js).
const MACUR = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en pantalla
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const rad = g => g * Math.PI / 180;
  // Los tacto con escena viva: el armazón la anima (d.vive) y aquí se marca en GAMES para que cuente como dinámica
  // (XG.tacto no copia `vive` al juego).
  const vivo = name => { if (typeof GAMES !== 'undefined' && GAMES[name]) GAMES[name].vive = true; };
  const curva = (K, X, Y, fn, a, b, cls, lo = -1e9, hi = 1e9, n = 48) => {
    if (b - a < 1e-6) return '';
    const pts = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push([X(x), Y(lim(fn(x), lo, hi))]); }
    return K.pl(pts, cls);
  };
  const regla = (K, x0, x1, y, mn, mx, cada, et, marca) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let q = mn; q <= mx + 1e-9; q += cada) { const x = x0 + (q - mn) / (mx - mn) * (x1 - x0); s += K.l(x, y - 4, x, y + 4, 'lm') + (marca(Math.round(q * 100) / 100) ? K.t(x, y + 19, N(q), 's tm') : ''); }
    return s + (et ? K.t(x1 + 6, y + 19, et, 's tm', 'start') : '');
  };

  // ------------------------------------------------------------------------------- laboratorio de cultivos (lección 2)
  // Placa de Petri con su colonia: `frac` es la parte cubierta (0 a 1). La colonia ocupa un área proporcional.
  const placa = (K, cx, cy, R, frac, reloj = 0) => {
    const f = lim(frac, 0, 1), rc = R * Math.sqrt(f);
    let s = K.c(cx, cy, R + 5, 'fc') + K.c(cx, cy, R, 'cv-agar');
    if (rc > 0.5) {
      s += K.c(cx, cy, rc, 'cv-col');
      const n = Math.round(5 + 30 * f);
      for (let i = 0; i < n; i++) {
        const a = i * 2.39996 + reloj * 0.12, d = rc * Math.sqrt((i + 0.5) / n) * 0.9;
        s += K.c(cx + d * Math.cos(a), cy + d * Math.sin(a), 1.4 + (i % 3) * 0.6, 'cv-pt');
      }
    }
    // El brillo de la lámpara del laboratorio, que se pasea por el borde.
    const b = 200 + Math.sin(reloj * 0.7) * 25;
    return s + K.arc(cx, cy, R - 6, b, b + 40, 'cv-luz');
  };
  const pct = f => (f >= 0.9995 ? 'toda la placa' : `el ${N(Math.round(f * 1000) / 10)} % de la placa`);

  // 1 · El cultivo hacia atrás: la placa se llena a cierta hora; ¿cuándo cubría una parte? Se lleva el reloj y se lanza el cultivo.
  const PM = { cx: 120, cy: 100, R: 72, x0: 36, x1: 286, y: 212 };
  const pmX = (p, h) => PM.x0 + h / p.hmax * (PM.x1 - PM.x0);
  const cubre = (p, h) => Math.min(1, 2 ** (h - p.llena));
  const pmSol = p => p.llena - Math.log2(p.parte);
  XG.ensayo('placa-mitad', {
    guia: [['drag', 'Mueve el reloj por la regla de horas y toca ▶: el cultivo crece hasta esa hora.', { tile: '●', slot: 'hora' }]],
    pie: 'Lleva el reloj a la hora pedida y lanza el cultivo.', alto: () => 244, ms: 2400, vive: true,
    lanza: () => [306, 40],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.hmax, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [pmX(p, v.h), PM.y], de: x => (x - PM.x0) / (PM.x1 - PM.x0) * p.hmax }],
    logra: (v, p) => v.h === pmSol(p),
    resultado: (v, p) => `A las ${N(v.h)} h la colonia cubría ${pct(cubre(p, v.h))}.`,
    sol: p => ({ h: pmSol(p) }),
    texto: p => `a las ${pmSol(p)} h`,
    aviso: (v, p) => `Hacia atrás, cada hora la colonia es la mitad: a las ${p.llena - 1} h cubría la mitad. Sigue partiendo hasta llegar a la parte pedida.`,
    bien: (v, p) => { const n = Math.log2(p.parte); return `Cada hora antes es la mitad: ${n} mitades llevan de toda la placa a 1/${p.parte}. ${p.llena} − ${n} = ${pmSol(p)} h.`; },
    lee: (v, p) => `$2^{${T(v.h - p.llena)}} \\approx ${T(cubre(p, v.h))}$ de la placa`,
    dib(v, K, p, t, mem) {
      const hora = v.h * t, rel = mem.reloj || 0;
      let s = placa(K, PM.cx, PM.cy, PM.R, t > 0 ? cubre(p, hora) : 0, rel);
      if (!t) s += K.c(PM.cx, PM.cy, PM.R - 3, 'fn d') + K.t(PM.cx, PM.cy + 5, `llena a las ${p.llena} h`, 's tm');
      // El reloj del laboratorio.
      s += K.r(222, 70, 96, 54, 'fc', 10) + K.t(270, 90, t > 0 ? 'van' : 'reloj', 's tm') + K.t(270, 113, `${N(t > 0 ? hora : v.h)} h`, 'b ta');
      if (t >= 1) s += K.t(PM.cx, PM.cy + PM.R + 22, `cubre ${pct(cubre(p, v.h))}`, 's ta');
      s += regla(K, PM.x0, PM.x1, PM.y, 0, p.hmax, 1, 'h', q => q % 2 === 0);
      const xl = pmX(p, p.llena);
      s += K.l(xl, PM.y - 14, xl, PM.y - 5, 'lg') + K.t(xl, PM.y - 18, 'llena', 's tg');
      mem.rastros.forEach(r => { const x = pmX(p, r.v.h); s += K.c(x, PM.y, 4, 'fM rastro') + K.t(x, PM.y - 30, `${N(Math.round(cubre(p, r.v.h) * 1000) / 10)} %`, 's tm rastro'); });
      return s;
    },
  });

  // 2 · Antes del primer dato: se conocen dos mediciones; se arman las horas 0 y 1 (lo que había y el factor) devolviéndose.
  const AD = { X: x => 44 + x * 55, Y: y => 196 - y * 3.1, dy: py => (196 - py) / 3.1 };
  const adFactor = p => { const [[x1, y1], [x2, y2]] = p.pts; return (y2 / y1) ** (1 / (x2 - x1)); };
  const adInicio = p => p.pts[0][1] / adFactor(p) ** p.pts[0][0];
  XG.tacto('antes-del-dato', {
    guia: [['drag', 'Sube o baja los tubos de las horas 0 y 1. Al comprobar, el cultivo sigue creciendo con tu factor.', { tile: '●', slot: 'altura' }]],
    ini: () => ({ y0: 8, y1: 8 }), alto: () => 236, ms: 1800, pie: 'Sube o baja los tubos de las horas 0 y 1.',
    asas: p => ['y0', 'y1'].map((k, i) => ({ k, min: 0, max: i ? p.max1 : p.max0, paso: 1, cara: XG.asa.v, en: v => [AD.X(i), AD.Y(v[k])], de: (x, y) => AD.dy(y) })),
    ok: (v, p) => v.y0 === adInicio(p) && v.y1 === adInicio(p) * adFactor(p),
    sol: p => ({ y0: adInicio(p), y1: adInicio(p) * adFactor(p) }),
    texto: p => `${adInicio(p)} a la hora 0 y ${adInicio(p) * adFactor(p)} a la hora 1`,
    vivo: v => `hora 0: ${v.y0} · hora 1: ${v.y1}`,
    dib(v, K, p, f) {
      const { X, Y } = AD, k = v.y0 ? v.y1 / v.y0 : 0, fn = x => v.y0 * k ** x;
      let s = '';
      for (let y = 10; y <= p.ym; y += 10) s += K.l(X(0) - 4, Y(y), X(p.xm), Y(y), 'lr') + K.t(X(0) - 12, Y(y) + 4, y, 's tm', 'end');
      s += K.l(X(0) - 6, Y(0), X(p.xm) + 6, Y(0), 'lm gr');
      for (let x = 0; x <= p.xm; x++) s += K.t(X(x), Y(0) + 18, x, 's tm');
      s += K.t(X(p.xm) + 10, Y(0) + 18, 'h', 's tm', 'start');
      // Las mediciones: dos frascos con su conteo.
      p.pts.forEach(([x, y]) => { s += K.l(X(x), Y(0), X(x), Y(y), 'lg d') + K.r(X(x) - 9, Y(y) - 9, 18, 18, 'fg', 5) + K.t(X(x) + 14, Y(y) + 4, y, 's tg', 'start'); });
      // Lo que arma el estudiante: dos tubos de ensayo.
      [v.y0, v.y1].forEach((y, i) => { s += K.r(X(i) - 8, Y(y), 16, Y(0) - Y(y), 'fa', 2) + K.t(X(i), Y(y) - 18, y, 's ta'); });
      s += K.l(X(0), Y(v.y0), X(1), Y(v.y1), 'la d');
      if (f) {
        s += curva(K, X, Y, fn, 1, 1 + f * (p.xm - 1), 'la gr', -1, p.ym + 3);
        p.pts.forEach(([x, y]) => { if (f > (x - 1) / (p.xm - 1)) s += K.c(X(x), Y(lim(fn(x), 0, p.ym + 3)), 6, Math.abs(fn(x) - y) < 1e-9 ? 'fo' : 'fF'); });
      }
      return s;
    },
    aviso(v, p) {
      const [[x1, y1], [x2, y2]] = p.pts, k = v.y0 ? v.y1 / v.y0 : 0, kk = adFactor(p);
      if (!v.y0) return 'Con 0 al empezar no hay nada que multiplicar: el cultivo se quedaría en 0.';
      if (Math.abs(k - kk) > 1e-9) return `Tu cultivo multiplica por ${N(k)} cada hora: de la hora ${x1} a la ${x2} multiplicaría por ${N(k ** (x2 - x1))}, y los datos van de ${y1} a ${y2}.`;
      return `El factor está bien, pero empezando con ${v.y0}, a las ${x1} h habría ${N(v.y0 * k ** x1)}, no ${y1}.`;
    },
    bien(v, p) {
      const [[x1, y1], [x2, y2]] = p.pts, kk = adFactor(p);
      return `De ${y1} a ${y2} en ${x2 - x1} horas se multiplicó por ${y2 / y1}: es ×${kk} cada hora. Hacia atrás se divide: ${y1} ÷ ${kk} ÷ ${kk} = ${adInicio(p)}, y a la hora 1 había ${adInicio(p) * kk}.`;
    },
    lee: v => `$y = ${v.y0} \\cdot ${T(v.y0 ? v.y1 / v.y0 : 0)}^{x}$`,
  });

  // 3 · Doblar la hoja: el grosor se duplica en cada doblez. ¿Cuántos dobleces, como mínimo, para pasar la altura de una puerta?
  // El exponente que se busca es un logaritmo; cada intento dice cuánto midió la pila.
  const PH = { x0: 30, x1: 262, y: 214, piso: 186, alto: 150 };
  const phX = (p, n) => PH.x0 + n / p.nmax * (PH.x1 - PH.x0);
  const grueso = (p, n) => p.grosor * 2 ** n;
  const largo = mm => (mm < 10 ? `${N(mm)} mm` : mm < 1000 ? `${N(mm / 10)} cm` : mm < 1e6 ? `${N(mm / 1000)} m` : `${N(mm / 1e6)} km`);
  const phSol = p => Math.ceil(Math.log2(p.meta / p.grosor) - 1e-12);
  XG.ensayo('pliega-hoja', {
    guia: [['drag', 'Elige cuántos dobleces con la regla y toca ▶: la pila crece y la cámara se aleja.', { tile: '●', slot: 'dobleces' }]],
    pie: 'Elige el número de dobleces y dobla.', alto: () => 240, ms: 2600,
    lanza: () => [306, 214],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.nmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [phX(p, v.n), PH.y], de: x => (x - PH.x0) / (PH.x1 - PH.x0) * p.nmax }],
    logra: (v, p) => v.n === phSol(p),
    resultado: (v, p) => `Con ${v.n} dobleces la pila mide ${largo(grueso(p, v.n))}: ${grueso(p, v.n) > p.meta ? 'pasa la puerta' : 'no llega a la puerta'}.`,
    sol: p => ({ n: phSol(p) }),
    texto: p => `${phSol(p)} dobleces`,
    aviso: () => 'Cada doblez duplica: diez dobleces multiplican por 1 024. Mira cuánto medía la pila en tus intentos y cuenta cuántas veces más hay que duplicar.',
    bien: (v, p) => { const n = phSol(p); return `Con ${n - 1} dobleces mide ${largo(grueso(p, n - 1))} y no alcanza; con ${n}, ${largo(grueso(p, n))}. El exponente que faltaba es un logaritmo: 2 a la ${n} pasa de ${mil(p.meta / p.grosor)}.`; },
    lee: (v, p) => `$${p.grosor} \\cdot 2^{${v.n}} = ${T(grueso(p, v.n))}\\text{ mm}$`,
    dib(v, K, p, t, mem) {
      const n = t > 0 ? Math.min(v.n, Math.floor(v.n * t + 1e-9)) : 0, h = grueso(p, n), mundo = Math.max(p.meta * 1.3, h * 1.15), u = PH.alto / mundo;
      let s = K.r(0, PH.piso, 340, 6, 'fz', 0);
      // La puerta (se achica si la pila la pasa: la cámara se aleja).
      const hp = p.meta * u, wp = Math.max(3, hp * 0.45);
      s += K.r(64 - wp / 2, PH.piso - hp, wp, hp, 'fc', 2) + (hp > 30 ? K.c(64 + wp * 0.3, PH.piso - hp * 0.48, 2, 'fk') : '') + K.t(64, PH.piso - hp - 6, 'puerta', 's tm');
      // La pila: hojas apiladas; con muchas, una columna.
      const hh = Math.max(1.5, h * u), capas = Math.min(12, 2 ** n);
      s += K.r(150, PH.piso - hh, 56, hh, 'fa', 1);
      if (n > 0 && hh > 8) for (let i = 1; i < capas; i++) s += K.l(150, PH.piso - hh * i / capas, 206, PH.piso - hh * i / capas, 'lr');
      s += K.t(178, Math.max(14, PH.piso - hh - 8), t > 0 ? largo(h) : '?', t > 0 ? 's ta' : 's tm');
      s += K.t(258, 40, `${t > 0 ? n : v.n} dobleces`, 'ta');
      s += regla(K, PH.x0, PH.x1, PH.y, 0, p.nmax, 1, '', q => q % 4 === 0);
      mem.rastros.forEach((r, j) => { s += K.c(phX(p, r.v.n), PH.y, 4, 'fM rastro') + K.t(334, 64 + j * 15, `${N(r.v.n)} → ${largo(grueso(p, r.v.n))}`, 's tm rastro', 'end'); });
      return s;
    },
  });

  // 4 · ¿Cuándo alcanza el que duplica? Dos alcancías: una suma lo mismo cada mes, la otra se duplica. Se ven los primeros meses;
  // se lleva la bandera al primer mes en que la que duplica tiene más. Al comprobar aparecen los meses que faltaban.
  const AL = { X: m => 46 + m * 30, Y: y => 196 - y * 0.22, top: 34 };
  const alA = (p, m) => p.A[0] + p.A[1] * m, alB = (p, m) => p.B[0] * p.B[1] ** m;
  const alSol = p => { let m = 0; while (alB(p, m) <= alA(p, m)) m++; return m; };
  XG.tacto('alcanza-duplicando', {
    guia: [['drag', 'Lleva la bandera al mes que crees. Al comprobar se ven los meses que faltaban.', { tile: '●', slot: 'mes' }]],
    ini: () => ({ m: 1 }), alto: () => 238, ms: 2000, pie: 'Lleva la bandera al primer mes en que la que duplica pasa a la otra.',
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [AL.X(v.m), 218], de: x => (x - 46) / 30 }],
    ok: (v, p) => v.m === alSol(p), sol: p => ({ m: alSol(p) }), texto: p => `el mes ${alSol(p)}`,
    dib(v, K, p, f) {
      const { X, Y } = AL;
      let s = K.l(30, Y(0), 330, Y(0), 'lm gr');
      for (let y = 200; y <= 600; y += 200) s += K.l(30, Y(y), 330, Y(y), 'lr') + K.t(26, Y(y) + 4, y, 's tm', 'end');
      for (let m = 0; m <= p.mmax; m++) {
        const ve = m <= p.vis || f > (m - p.vis) / (p.mmax - p.vis + 0.5), a = alA(p, m), b = alB(p, m);
        s += K.t(X(m), Y(0) + 15, m, 's tm');
        if (!ve) { s += K.r(X(m) - 11, Y(0) - 46, 22, 46, 'fn d', 3) + K.t(X(m), Y(0) - 52, '?', 's tm'); continue; }
        const ya = Math.max(AL.top, Y(a)), yb = Math.max(AL.top, Y(b));
        s += K.r(X(m) - 11, ya, 10, Y(0) - ya, 'fa', 1) + K.r(X(m) + 1, yb, 10, Y(0) - yb, 'fg', 1);
        if (b > 700) s += K.t(X(m) + 6, AL.top - 4, '↑', 's tg');
        if (m <= p.vis) s += K.t(X(m) - 6, ya - 4, a, 's ta') + K.t(X(m) + 6, yb - 16, b, 's tg');
      }
      s += K.r(204, 12, 10, 10, 'fa', 2) + K.t(218, 21, 'suma', 's ta', 'start') + K.r(262, 12, 10, 10, 'fg', 2) + K.t(276, 21, 'duplica', 's tg', 'start');
      s += K.l(X(v.m), Y(0) + 2, X(v.m), 44, 'la d') + K.p([[X(v.m), 44], [X(v.m) + 16, 50], [X(v.m), 56]], 'fA');
      if (f >= 1) { const m = alSol(p); s += K.t(Math.min(300, X(m)), 32, `${alB(p, m)} > ${alA(p, m)}`, 's to'); }
      return s;
    },
    aviso: (v, p) => { const a = alA(p, v.m), b = alB(p, v.m); return b > a ? `En el mes ${v.m} la que duplica ya tiene ${b} contra ${a}, pero no es la primera vez: mira el mes anterior.` : `En el mes ${v.m} la que duplica tiene ${b} y la otra ${a}: todavía no la alcanza.`; },
    bien: (v, p) => { const m = alSol(p); return `Mes ${m - 1}: ${alB(p, m - 1)} contra ${alA(p, m - 1)}. Mes ${m}: ${alB(p, m)} contra ${alA(p, m)}. Sumar lo mismo se queda atrás de duplicar.`; },
  });

  // 5 · El registro con un dato mal copiado: crece multiplicando por lo mismo; se arrastran los puntos hasta que lo vuelva a hacer.
  const RC = { X: i => 56 + i * 58, Y: y => 200 - y * 1.8, dy: py => (200 - py) / 1.8 };
  const razones = (v, p) => { const d = [p.d[0], ...[1, 2, 3, 4].map(i => v[`y${i}`])]; return d.slice(1).map((y, i) => y / d[i]); };
  XG.tacto('repara-cociente', {
    guia: [['drag', 'Sube o baja los puntos del registro. El del día 0 está bien medido y no se mueve.', { tile: '●', slot: 'dato' }]],
    ini: p => Object.fromEntries([1, 2, 3, 4].map(i => [`y${i}`, i === p.mal ? p.como : p.d[i]])), alto: () => 232, ms: 1600,
    pie: 'Arrastra los puntos del registro hasta repararlo.',
    asas: () => [1, 2, 3, 4].map(i => ({ k: `y${i}`, min: 18, max: 90, paso: 3, cara: XG.asa.v, en: v => [RC.X(i), RC.Y(v[`y${i}`])], de: (x, y) => RC.dy(y) })),
    ok: (v, p) => { const r = razones(v, p); return r.every(q => Math.abs(q - r[0]) < 1e-9); },
    sol: p => Object.fromEntries([1, 2, 3, 4].map(i => [`y${i}`, p.d[i]])),
    texto: p => p.d.join(', '),
    dib(v, K, p, f) {
      const { X, Y } = RC, d = [p.d[0], ...[1, 2, 3, 4].map(i => v[`y${i}`])], r = razones(v, p);
      let s = '';
      for (let y = 20; y <= 80; y += 20) s += K.l(30, Y(y), 320, Y(y), 'lr') + K.t(26, Y(y) + 4, y, 's tm', 'end');
      s += K.l(30, Y(0) - 2, 320, Y(0) - 2, 'lm');
      d.forEach((y, i) => { s += K.t(X(i), Y(0) + 14, `día ${i}`, 's tm'); });
      s += K.pl(d.map((y, i) => [X(i), Y(y)]), 'la d');
      s += K.c(X(0), Y(d[0]), 7, 'fG') + K.t(X(0), Y(d[0]) - 14, d[0], 's tg');
      d.slice(1).forEach((y, i) => { s += K.t(X(i + 1) + 15, Y(y) - 12, y, 's ta', 'start'); });
      if (f) {
        s += K.f(f, curva(K, X, Y, x => p.d[0] * p.k ** x, 0, 4, 'lo', 0, 95));
        r.forEach((q, i) => { s += K.f(f, K.t((X(i) + X(i + 1)) / 2, Y(Math.max(d[i], d[i + 1])) - 30, `×${N(q)}`, Math.abs(q - p.k) < 1e-9 ? 's to' : 's tf')); });
      }
      return s;
    },
    aviso: (v, p) => `Divide cada dato entre el anterior: tu registro da ${razones(v, p).map(N).join(', ')}. En un crecimiento exponencial todos esos cocientes son iguales.`,
    bien: (v, p) => `Cada día se multiplica por ${p.k}: ${p.d.join(', ')}. El ${p.como} sumaba lo mismo que el paso anterior, como si fuera lineal.`,
  });

  // 6 · Dos cultivos: uno se duplica, el otro (con antibiótico) se parte a la mitad. ¿A qué hora tienen lo mismo?
  const DC = { x0: 40, x1: 270, y: 214, L: [88, 104], Rr: [236, 104], R: 56 };
  const dcX = (p, h) => DC.x0 + h / p.hmax * (DC.x1 - DC.x0);
  const dcA = (p, h) => p.A * 2 ** -h, dcB = (p, h) => p.B * 2 ** h;
  const dcSol = p => Math.log2(p.A / p.B) / 2;
  XG.ensayo('dos-cultivos', {
    guia: [['drag', 'Mueve el reloj y toca ▶: los dos cultivos cambian hasta esa hora.', { tile: '●', slot: 'hora' }]],
    pie: 'Busca la hora en que los dos cultivos tienen lo mismo.', alto: () => 244, ms: 2400, vive: true,
    lanza: () => [306, 214],
    ini: () => ({ h: 0 }),
    asas: p => [{ k: 'h', min: 0, max: p.hmax, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [dcX(p, v.h), DC.y], de: x => (x - DC.x0) / (DC.x1 - DC.x0) * p.hmax }],
    logra: (v, p) => Math.abs(v.h - dcSol(p)) < 1e-9,
    resultado: (v, p) => `A las ${N(v.h)} h: el de la izquierda tiene ${N(dcA(p, v.h))} y el de la derecha ${N(dcB(p, v.h))}.`,
    sol: p => ({ h: dcSol(p) }), texto: p => `a las ${N(dcSol(p))} h`,
    aviso: (v, p) => `Cada hora la razón entre los dos se divide entre 4: uno se parte y el otro se duplica. Al empezar es ${p.A / p.B}: ¿cuántas veces hay que dividir entre 2, dos a la vez, para llegar a 1?`,
    bien: (v, p) => `${p.A} · 2^(−t) = ${p.B} · 2^t pide 2^(2t) = ${p.A / p.B}: 2t = ${Math.log2(p.A / p.B)} y t = ${N(dcSol(p))} h. Los dos tienen ${N(dcA(p, dcSol(p)))}.`,
    lee: (v, p) => `$${p.A} \\cdot 2^{-${T(v.h)}} \\text{ y } ${p.B} \\cdot 2^{${T(v.h)}}$`,
    dib(v, K, p, t, mem) {
      const h = v.h * t, rel = mem.reloj || 0, a = dcA(p, h), b = dcB(p, h);
      let s = placa(K, DC.L[0], DC.L[1], DC.R, t > 0 ? a / p.A : 1, rel) + placa(K, DC.Rr[0], DC.Rr[1], DC.R, t > 0 ? b / p.A : p.B / p.A, rel + 2);
      s += K.t(DC.L[0], 26, 'con antibiótico: ÷ 2', 's tm') + K.t(DC.Rr[0], 26, 'sin antibiótico: × 2', 's tm');
      s += K.t(DC.L[0], DC.L[1] + DC.R + 24, t > 0 ? N(a) : p.A, 'ta') + K.t(DC.Rr[0], DC.Rr[1] + DC.R + 24, t > 0 ? N(b) : p.B, 'ta');
      s += K.t(162, 108, `${N(t > 0 ? h : v.h)} h`, 's ta');
      s += regla(K, DC.x0, DC.x1, DC.y, 0, p.hmax, 0.5, 'h', q => Number.isInteger(q));
      mem.rastros.forEach(r => { const x = dcX(p, r.v.h), ma = dcA(p, r.v.h) > dcB(p, r.v.h); s += K.c(x, DC.y, 4, 'fM rastro') + K.t(x, DC.y - 14, ma ? '◀ más' : 'más ▶', 's tm rastro'); });
      return s;
    },
  });

  // 7 · En movimiento: la vida media. Se lleva la marca del tiempo hasta cuando queda lo pedido; al soltarla, el nivel baja.
  const SV = { X: h => 30 + h * 12, Y: y => 172 - y * 1.36 };
  const svMeta = t => t.T * Math.log2(t.dosis / t.queda);
  const svQueda = (t, h) => t.dosis * 2 ** (-h / t.T);
  XG.suelta('regla-semivida', {
    guia: [['drag', 'Lleva la marca del tiempo por la regla y suéltala: la dosis empieza a bajar.', { tile: '●', slot: 'horas' }]],
    alto: 226, ms: 2000, pie: 'Lleva la marca al momento pedido y suéltala.',
    asa: () => ({ min: 0, max: 24, paso: 1, ini: 0, cara: XG.asa.h, en: x => [SV.X(x), 204], de: px => (px - 30) / 12 }),
    meta: t => svMeta(t),
    dib(t, x, K, p, f) {
      const { X, Y } = SV, ver = x * f;
      let s = K.l(X(0), Y(0), X(24), Y(0), 'lm gr');
      for (let h = 0; h <= 24; h += 4) s += K.l(X(h), Y(0), X(h), Y(0) + 5, 'lm') + K.t(X(h), Y(0) + 18, h, 's tm');
      s += K.t(X(24), 16, 'horas', 's tm', 'end');
      s += K.l(X(0), Y(t.queda), X(24), Y(t.queda), 'lg d') + K.t(X(24), Y(t.queda) - 5, `quedan ${t.queda}`, 's tg', 'end');
      s += K.c(X(0), Y(t.dosis), 5, 'fA') + K.t(X(0) + 8, Y(t.dosis) - 6, t.dosis, 's ta', 'start');
      for (let h = t.T; h <= 24; h += t.T) s += K.l(X(h), Y(0) - 3, X(h), Y(0) + 3, 'la');
      s += K.l(X(x), Y(0), X(x), 30, 'la d');
      if (f) {
        s += curva(K, X, Y, h => svQueda(t, h), 0, Math.max(0.01, ver), 'la gr');
        for (let h = t.T; h <= ver + 1e-9; h += t.T) s += K.c(X(h), Y(svQueda(t, h)), 3.5, 'fA');
        s += K.c(X(ver), Y(svQueda(t, ver)), 6, f >= 1 ? (x === svMeta(t) ? 'fo' : 'fF') : 'fA');
        if (f >= 1) s += K.t(X(x) + 8, Y(svQueda(t, x)) - 10, N(svQueda(t, x)), 's ta', 'start');
      }
      return s;
    },
    falla: (t, x) => `A las ${x} h quedan ${N(svQueda(t, x))}, y se buscaban ${t.queda}: cuenta cuántas mitades hay de ${t.dosis} a ${t.queda}.`,
    cuenta: t => { const n = Math.log2(t.dosis / t.queda); return `${n} \\text{ mitades} \\cdot ${t.T}\\text{ h} = ${svMeta(t)}\\text{ h}`; },
  });

  // ------------------------------------------------------------------------------------ la feria y el puerto (lección 3)
  // Noria: aro, radios, focos y la cabina que importa en el ángulo g (grados contra el reloj, desde las 3).
  const rueda = (K, cx, cy, R, g, n = 8, reloj = 0) => {
    let s = K.l(cx - 18, cy + R + 14, cx, cy, 'lm gr') + K.l(cx + 18, cy + R + 14, cx, cy, 'lm gr');
    s += `<circle class="xl lm" cx="${K.n(cx)}" cy="${K.n(cy)}" r="${K.n(R)}"/>`;
    for (let i = 0; i < n; i++) {
      const [x, y] = K.at(cx, cy, R, g + i * 360 / n);
      s += K.l(cx, cy, x, y, 'lr');
      if (i) s += K.c(x, y, 3.2, `cv-foco${(i + Math.floor(reloj * 3)) % 3 ? '' : ' on'}`);
    }
    const [x, y] = K.at(cx, cy, R, g), sw = Math.sin(reloj * 2.2) * 2;
    return s + K.c(cx, cy, 5, 'fz') + K.l(x, y, x + sw, y + 7, 'lm') + K.r(x + sw - 8, y + 7, 16, 11, 'fA', 3);
  };

  // 1 · Predecir la cabina: dos alturas en dos tiempos. Al comprobar, la noria gira y la onda se dibuja al lado (dos mundos).
  const NP = { cx: 86, cy: 136, R: 70, piso: 220, gx: t => 176 + t * 1.25, gy: h => 220 - h * 7 };
  const npH = (p, t) => Math.round((p.c + p.r * Math.sin(2 * Math.PI * t / p.T)) * 1e6) / 1e6;
  XG.tacto('noria-predice', {
    guia: [['drag', 'Sube o baja los dos puntos de la gráfica. Al comprobar, la noria gira y la onda se dibuja sola.', { tile: '●', slot: 'altura' }]],
    ini: p => ({ a: p.c, b: p.c }), alto: () => 250, ms: 3600, vive: true, pie: 'Pon la altura que tendrá la cabina en cada tiempo.',
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 24, paso: 1, cara: XG.asa.v, en: v => [NP.gx(p.ts[i]), NP.gy(v[k])], de: (x, y) => (220 - y) / 7 })),
    ok: (v, p) => v.a === npH(p, p.ts[0]) && v.b === npH(p, p.ts[1]),
    sol: p => ({ a: npH(p, p.ts[0]), b: npH(p, p.ts[1]) }),
    texto: p => p.ts.map(t => `${npH(p, t)} m a los ${t} s`).join(' y '),
    vivo: (v, p) => `a los ${p.ts[0]} s: ${v.a} m · a los ${p.ts[1]} s: ${v.b} m`,
    dib(v, K, p, f, mem) {
      const { gx, gy } = NP, tt = f * p.tmax, g = 360 * tt / p.T, rel = f ? 0 : (mem.reloj || 0);
      let s = K.r(0, NP.piso, 340, 30, 'su sn', 0) + K.l(0, NP.piso, 340, NP.piso, 'lm');
      s += rueda(K, NP.cx, NP.cy, NP.R, g, 8, rel);
      // La gráfica: alturas y tiempos.
      s += K.l(gx(0), NP.piso, gx(0), gy(24), 'lm') + K.l(gx(0), NP.piso, gx(p.tmax), NP.piso, 'lm');
      for (let h = 4; h <= 24; h += 4) s += K.l(gx(0) - 3, gy(h), gx(p.tmax), gy(h), 'lr') + K.t(gx(0) - 6, gy(h) + 4, h, 's tm', 'end');
      for (let t = 40; t <= p.tmax; t += 40) s += K.t(gx(t), NP.piso + 16, t, 's tm');
      s += K.t(gx(p.tmax), NP.piso + 28, 's', 's tm', 'end');
      p.ts.forEach(t => { s += K.l(gx(t), NP.piso, gx(t), gy(24), 'lg d') + K.t(gx(t), gy(24) - 6, `${t} s`, 's tg'); });
      if (f) {
        const [cx, cy] = K.at(NP.cx, NP.cy, NP.R, g);
        s += curva(K, gx, gy, t => npH(p, t), 0, Math.max(0.5, tt), 'la gr', 0, 24, 96) + K.l(cx, cy, gx(tt), gy(npH(p, tt)), 'lr d');
        p.ts.forEach((t, i) => { if (tt >= t) s += K.c(gx(t), gy(npH(p, t)), 6, [v.a, v.b][i] === npH(p, t) ? 'fo' : 'fF'); });
      } else s += K.c(gx(0), gy(p.c), 4, 'fA');
      return s;
    },
    aviso(v, p) {
      const i = v.a !== npH(p, p.ts[0]) ? 0 : 1, t = p.ts[i], k = Math.floor(t / p.T), r = t - k * p.T;
      const donde = { 0: 'otra vez a la altura del centro, subiendo', 0.25: 'en lo más alto', 0.5: 'a la altura del centro, bajando', 0.75: 'en lo más bajo' }[r / p.T] || `a ${N(r / p.T)} de vuelta`;
      return `A los ${t} s ya dio ${k} vuelta${k === 1 ? '' : 's'} (${k * p.T} s) y le sobran ${r} s: queda ${donde}.`;
    },
    bien: (v, p) => `${p.ts.map(t => `${t} = ${Math.floor(t / p.T)} · ${p.T} + ${t % p.T}`).join('; ')}. Lo que sobra decide dónde está: ${npH(p, p.ts[0])} m y ${npH(p, p.ts[1])} m.`,
    lee: (v, p) => `$h = ${p.c} + ${p.r}\\operatorname{sen}\\left(\\tfrac{360°}{${p.T}}\\,t\\right)$`,
  });
  vivo('noria-predice');

  // 2 · La marea del puerto: se arman la línea media y la primera marea alta para que suba, baje y se repita como se dice.
  const MP = { X: t => 36 + t * 11.75, Y: y => 204 - y * 11.4 };
  const mpSol = p => ({ m: (p.max + p.min) / 2, cx: p.medio / 2, cy: p.max });
  XG.tacto('marea-puerto', {
    guia: [['drag', 'Arrastra la cresta de la ola (a lo ancho y a lo alto) y, a la derecha, la línea media.', { tile: '●', slot: 'marea' }]],
    ini: () => ({ m: 5, cx: 2, cy: 9 }), alto: () => 232, ms: 1600, pie: 'Arma la marea: su línea media y su primera marea alta.',
    asas: () => [
      { k: ['cx', 'cy'], min: [1, 1], max: [6, 14], paso: [0.5, 1], cara: XG.asa.xy, en: v => [MP.X(v.cx), MP.Y(v.cy)], de: (x, y) => [(x - 36) / 11.75, (204 - y) / 11.4], limita: v => v.cy > v.m },
      { k: 'm', min: 0, max: 13, paso: 1, cara: XG.asa.v, en: v => [MP.X(24), MP.Y(v.m)], de: (x, y) => (204 - y) / 11.4, limita: v => v.cy > v.m },
    ],
    ok: (v, p) => { const s = mpSol(p); return v.m === s.m && v.cx === s.cx && v.cy === s.cy; },
    sol: mpSol, texto: p => { const s = mpSol(p); return `línea media ${s.m} m, amplitud ${s.cy - s.m} m y periodo ${4 * s.cx} h`; },
    vivo: v => `línea media ${v.m} m · marea alta a las ${N(v.cx)} h`,
    dib(v, K, p, f) {
      const { X, Y } = MP, fn = t => v.m + (v.cy - v.m) * Math.sin(2 * Math.PI * t / (4 * v.cx));
      let s = '';
      for (let y = 2; y <= 14; y += 2) s += K.l(X(0), Y(y), X(24), Y(y), 'lr') + K.t(X(0) - 6, Y(y) + 4, y, 's tm', 'end');
      s += K.l(X(0), Y(0), X(24), Y(0), 'lm gr');
      for (let t = 0; t <= 24; t += 6) s += K.t(X(t), Y(0) + 16, `${t} h`, 's tm');
      // El agua bajo la ola y la ola.
      const pts = []; for (let i = 0; i <= 96; i++) { const t = 24 * i / 96; pts.push([X(t), Y(lim(fn(t), 0, 14))]); }
      s += K.p([[X(0), Y(0)], ...pts, [X(24), Y(0)]], 'ag') + K.pl(pts, 'la gr');
      s += K.l(X(0), Y(v.m), X(24), Y(v.m), 'lm d');
      if (f) {
        const lo = 2 * v.m - v.cy;
        s += K.f(f, K.t(X(v.cx), Y(v.cy) - 18, `alta: ${v.cy} m`, 's ta') + (lo >= 0 ? K.t(X(3 * v.cx), Y(lo) + 20, `baja: ${N(lo)} m`, 's ta') : K.t(X(3 * v.cx), Y(0) - 8, `baja: ${N(lo)} m`, 's tf'))
          + K.cota(X(v.cx), 22, X(Math.min(24, 3 * v.cx)), 22, `de alta a baja: ${N(2 * v.cx)} h`, 'ta'));
      }
      return s;
    },
    aviso(v, p) {
      const lo = 2 * v.m - v.cy;
      if (v.cy !== p.max) return `Tu marea alta llega a ${v.cy} m, y el agua sube hasta ${p.max} m.`;
      if (lo !== p.min) return `La línea media está a mitad de camino entre alta y baja: con la tuya, la marea baja queda en ${N(lo)} m, no en ${p.min}.`;
      return `De tu marea alta a la baja pasan ${N(2 * v.cx)} h y debían pasar ${p.medio}: de alta a baja es medio periodo.`;
    },
    bien: (v, p) => { const s = mpSol(p); return `Línea media (${p.max} + ${p.min}) ÷ 2 = ${s.m}, amplitud ${s.cy - s.m}. De alta a baja hay medio periodo: el periodo es ${2 * p.medio} h y la primera alta llega a las ${s.cx} h.`; },
  });

  // 3 · La cabina bajando: dos lugares de la rueda están a la misma altura; el sentido del giro decide cuál.
  const CB = { cx: 128, cy: 120, R: 76, piso: 214, u: 9.5, rx: 266 };
  const cbH = (p, g) => p.c + p.r * Math.sin(rad(g));
  const cbSol = p => { for (let g = 0; g < 360; g += 15) { const baja = Math.cos(rad(g)) < 0; if (Math.abs(cbH(p, g) - p.y) < 1e-9 && baja === (p.va === 'baja')) return g; } return 0; };
  XG.tacto('cabina-bajando', {
    guia: [['turn', 'Arrastra la cabina alrededor de la rueda. La rueda gira contra el reloj.', { tile: '●', slot: 'cabina' }]],
    ini: () => ({ g: 0 }), alto: () => 236, ms: 1400, pie: 'Lleva la cabina al lugar pedido.',
    asas: () => [{ k: 'g', min: 0, max: 345, paso: 15, cara: XG.asa.punto, r: 11, en: v => XPK.at(CB.cx, CB.cy, CB.R, v.g), de: (x, y) => (Math.atan2(CB.cy - y, x - CB.cx) * 180 / Math.PI + 360) % 360 }],
    ok: (v, p) => v.g === cbSol(p), sol: p => ({ g: cbSol(p) }), texto: p => `a ${cbSol(p)}°`,
    dib(v, K, p, f) {
      const Y = h => CB.piso - h * CB.u;
      let s = K.r(0, CB.piso, 340, 22, 'su sn', 0) + K.l(0, CB.piso, 340, CB.piso, 'lm');
      s += rueda(K, CB.cx, CB.cy, CB.R, v.g, 8);
      s += K.arc(CB.cx, CB.cy, CB.R + 16, 20, 62, 'la') + K.ar(...K.at(CB.cx, CB.cy, CB.R + 16, 56), ...K.at(CB.cx, CB.cy, CB.R + 16, 68), 'la');
      // La regla de alturas, con marcas cada 2 m y solo tres rótulos.
      s += K.l(CB.rx, CB.piso, CB.rx, Y(18), 'lm');
      for (let h = 0; h <= 18; h += 2) s += K.l(CB.rx - 4, Y(h), CB.rx + 4, Y(h), 'lm');
      [[0, 'suelo'], [p.c, 'centro'], [p.c + p.r, 'arriba']].forEach(([h, et]) => { s += K.t(CB.rx + 8, Y(h) + 4, et, 's tm', 'start'); });
      const [x, y] = K.at(CB.cx, CB.cy, CB.R, v.g);
      s += K.l(x, y, CB.rx, y, 'lr d') + K.c(CB.rx, y, 3.5, 'fA');
      if (f) {
        const ta = [-Math.sin(rad(v.g)), -Math.cos(rad(v.g))];
        s += K.f(f, K.ar(x, y, x + ta[0] * 30, y + ta[1] * 30, 'lg gr') + K.t(CB.rx - 8, y - 8, `${N(cbH(p, v.g))} m`, 's ta', 'end') + K.l(CB.cx, CB.cy, x, y, 'la'));
      }
      return s;
    },
    aviso(v, p) {
      const h = cbH(p, v.g);
      if (Math.abs(h - p.y) > 1e-9) return `A ${v.g}° la altura es ${p.c} + ${p.r} · sen ${v.g}° = ${N(h)} m, no ${p.y}.`;
      return `A ${v.g}° está a ${p.y} m, pero ${Math.cos(rad(v.g)) > 0 ? 'subiendo: todavía no ha pasado por arriba' : 'bajando'}. Busca el otro lugar con la misma altura.`;
    },
    bien: (v, p) => `Está ${p.y - p.c} m por encima del centro, con un radio de ${p.r}: sen θ = ${N((p.y - p.c) / p.r)}. Eso pasa a ${180 - cbSol(p)}° (subiendo) y a ${cbSol(p)}° (bajando, después de la cima).`,
  });

  // 4 · El tambor registrador: la manivela pinta una onda. Se ajustan su radio (la amplitud) y lo que tarda una vuelta (el
  // periodo) hasta que el trazo caiga sobre el registro gris. Cada corrida deja su trazo.
  const TR = { x0: 116, tu: 8.75, mid: 110, au: 11, cx: 56, rail: [122, 310], ry: 214 };
  const trX = t => TR.x0 + t * TR.tu;
  const trR = (p, per) => TR.rail[0] + (per - p.Tmin) / (p.Tmax - p.Tmin) * (TR.rail[1] - TR.rail[0]);
  const trazo = (K, A, per, hasta, cls) => curva(K, trX, y => TR.mid - y * TR.au, t => A * Math.sin(2 * Math.PI * t / per), 0, hasta, cls, -6.3, 6.3, 120);
  XG.ensayo('tambor-registro', {
    guia: [['drag', 'Ajusta el borde de la manivela y la marca de abajo; toca ▶ y el tambor pinta tu onda.', { tile: '●', slot: 'manivela' }]],
    pie: 'Ajusta la manivela y lo que tarda una vuelta; luego pinta.', alto: () => 240, ms: 2600,
    lanza: () => [34, 214],
    ini: () => ({ A: 1, T: 2 }),
    asas: p => [
      { k: 'A', min: 1, max: 6, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [TR.cx + v.A * 8, TR.mid], de: x => (x - TR.cx) / 8 },
      { k: 'T', min: p.Tmin, max: p.Tmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [trR(p, v.T), TR.ry], de: x => p.Tmin + (x - TR.rail[0]) / (TR.rail[1] - TR.rail[0]) * (p.Tmax - p.Tmin) },
    ],
    logra: (v, p) => v.A === p.A && v.T === p.T,
    resultado: (v, p) => `Tu trazo ${v.A === p.A ? 'llega a la misma altura' : v.A > p.A ? 'sube más' : 'sube menos'} y ${v.T === p.T ? 'se repite al mismo ritmo' : v.T < p.T ? 'se repite más rápido' : 'se repite más lento'} que el registro.`,
    sol: p => ({ A: p.A, T: p.T }), texto: p => `amplitud ${p.A} y periodo ${p.T}`,
    aviso: () => 'La amplitud va de la línea del centro a una cresta, no de cresta a valle; el periodo va de una cresta a la siguiente, no a un valle.',
    bien: (v, p) => `La cresta está ${p.A} por encima del centro: amplitud ${p.A}. De cresta a cresta hay ${p.T}: ese es el periodo.`,
    lee: v => `$y = ${T(v.A)}\\operatorname{sen}\\left(\\tfrac{360°}{${v.T}}\\,t\\right)$`,
    dib(v, K, p, t, mem) {
      let s = K.r(TR.x0 - 6, 36, 222, 148, 'fc', 4);
      for (let q = 0; q <= 24; q++) s += K.l(trX(q), 38, trX(q), 182, q % 4 ? 'lr' : 'lm');
      for (let a = -6; a <= 6; a++) s += K.l(TR.x0 - 6, TR.mid - a * TR.au, TR.x0 + 216, TR.mid - a * TR.au, a ? 'lr' : 'lm');
      for (let q = 0; q <= 24; q += 4) s += K.t(trX(q), 30, q, 's tm');
      s += trazo(K, p.A, p.T, 24, 'lm gr d');
      mem.rastros.forEach(r => { s += trazo(K, r.v.A, r.v.T, 24, 'lf rastro'); });
      // La manivela: un disco que gira; su borde es la amplitud.
      const g = t > 0 ? 360 * 24 * t / v.T : 0, [hx, hy] = K.at(TR.cx, TR.mid, v.A * 8, g);
      s += `<circle class="xl lm" cx="${TR.cx}" cy="${TR.mid}" r="${K.n(v.A * 8)}"/>` + K.c(TR.cx, TR.mid, 3, 'fz') + K.l(TR.cx, TR.mid, hx, hy, 'la');
      s += K.t(TR.cx, 30, 'manivela', 's tm');
      if (t > 0) s += trazo(K, v.A, v.T, 24 * t, 'la gr') + K.l(hx, hy, trX(24 * t), TR.mid - v.A * TR.au * Math.sin(2 * Math.PI * 24 * t / v.T), 'lr d');
      s += K.l(TR.rail[0], TR.ry, TR.rail[1], TR.ry, 'lm gr') + K.t(TR.rail[0] - 4, TR.ry - 14, 'una vuelta tarda', 's tm', 'start');
      for (let q = p.Tmin; q <= p.Tmax; q++) s += K.l(trR(p, q), TR.ry - 3, trR(p, q), TR.ry + 3, 'lm') + (q % 4 ? '' : K.t(trR(p, q), TR.ry + 18, q, 's tm'));
      return s;
    },
  });

  // 5 · Dos norias: periodos distintos, las dos cabinas abajo al empezar. ¿Cuándo vuelven a estar abajo a la vez?
  const DN = { a: [92, 104, 60], b: [246, 116, 46], x0: 34, x1: 274, y: 214 };
  const dnX = (p, t) => DN.x0 + t / p.tmax * (DN.x1 - DN.x0);
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const dnSol = p => p.T1 * p.T2 / mcd(p.T1, p.T2);
  const vueltas = (t, per) => N(t / per);
  XG.ensayo('dos-norias', {
    guia: [['drag', 'Mueve la marca del tiempo y toca ▶: las dos norias giran ese tiempo.', { tile: '●', slot: 'segundos' }]],
    pie: 'Busca cuándo vuelven a estar las dos cabinas abajo a la vez.', alto: () => 240, ms: 2600, vive: true,
    lanza: () => [312, 214],
    ini: () => ({ t: 0 }),
    asas: p => [{ k: 't', min: 0, max: p.tmax, paso: 3, teclaH: true, cara: XG.asa.h, en: v => [dnX(p, v.t), DN.y], de: x => (x - DN.x0) / (DN.x1 - DN.x0) * p.tmax }],
    logra: (v, p) => v.t === dnSol(p),
    resultado: (v, p) => `A los ${v.t} s la grande dio ${vueltas(v.t, p.T1)} vueltas y la pequeña ${vueltas(v.t, p.T2)}.`,
    sol: p => ({ t: dnSol(p) }), texto: p => `a los ${dnSol(p)} s`,
    aviso: (v, p) => `Cada cabina está abajo en los múltiplos de su periodo: ${p.T1}, ${2 * p.T1}, ${3 * p.T1}… y ${p.T2}, ${2 * p.T2}… Busca el primero que esté en las dos listas.`,
    bien: (v, p) => `La grande está abajo cada ${p.T1} s y la pequeña cada ${p.T2} s: la primera vez que coinciden es a los ${dnSol(p)} s (${dnSol(p) / p.T1} y ${dnSol(p) / p.T2} vueltas).`,
    lee: (v, p) => `$\\tfrac{${v.t}}{${p.T1}} = ${T(v.t / p.T1)} \\text{ y } \\tfrac{${v.t}}{${p.T2}} = ${T(v.t / p.T2)}$`,
    dib(v, K, p, t, mem) {
      const tt = v.t * t, rel = t > 0 ? 0 : (mem.reloj || 0);
      let s = K.r(0, 182, 340, 8, 'su sn', 0);
      [[DN.a, p.T1, 'grande'], [DN.b, p.T2, 'pequeña']].forEach(([[cx, cy, R], per, et], i) => {
        s += rueda(K, cx, cy, R, 270 + 360 * tt / per, 8, rel + i);
        s += K.t(cx, cy - R - 12, `${et}: ${per} s por vuelta`, 's tm');
        if (t >= 1) { const ab = Math.abs(tt / per - Math.round(tt / per)) < 1e-9; s += K.t(cx, 200, ab ? 'abajo' : 'no está abajo', ab ? 's to' : 's tf'); }
      });
      s += K.t(170, 64, `${Math.round(t > 0 ? tt : v.t)} s`, 'ta');
      s += regla(K, DN.x0, DN.x1, DN.y, 0, p.tmax, 3, 's', q => q % 12 === 0);
      mem.rastros.forEach(r => { s += K.c(dnX(p, r.v.t), DN.y, 4, 'fM rastro'); });
      return s;
    },
  });

  // 6 · Vueltas de más: la rueda gira más de una vuelta; sobre la onda de una sola vuelta se marca dónde queda la cabina.
  const VM = { X: s => 40 + s * 7.5, mid: 124, A: 66 };
  const vmY = (p, s) => VM.mid - VM.A * Math.sin(2 * Math.PI * s / p.T);
  XG.tacto('vueltas-de-mas', {
    guia: [['drag', 'Desliza el punto por la onda de una vuelta hasta donde queda la cabina.', { tile: '●', slot: 'onda' }]],
    ini: () => ({ s: 0 }), alto: () => 222, ms: 1600, pie: 'Desliza el punto por la onda de una vuelta.',
    asas: p => [{ k: 's', min: 0, max: p.T - 3, paso: 3, teclaH: true, cara: XG.asa.punto, en: v => [VM.X(v.s), vmY(p, v.s)], de: x => (x - 40) / 7.5 }],
    ok: (v, p) => v.s === p.gira % p.T, sol: p => ({ s: p.gira % p.T }), texto: p => `${p.gira % p.T} s dentro de la vuelta`,
    vivo: v => `${v.s} s dentro de la vuelta`,
    dib(v, K, p, f) {
      const X = VM.X;
      let s = K.l(X(0), VM.mid, X(p.T), VM.mid, 'lm d') + K.t(X(p.T) + 4, VM.mid + 4, 'centro', 's tm', 'start');
      for (let q = 0; q <= p.T; q += 9) s += K.l(X(q), 196, X(q), 200, 'lm') + K.t(X(q), 214, `${q} s`, 's tm');
      s += K.l(X(0), 198, X(p.T), 198, 'lm') + curva(K, X, y => y, q => vmY(p, q), 0, p.T, 'la gr', -1e9, 1e9, 72);
      s += K.cota(X(0), 30, X(p.T), 30, 'una vuelta', 'tm');
      // La rueda pequeña repite el lugar del punto.
      const [wx, wy] = XPK.at(300, 64, 22, 360 * v.s / p.T);
      s += '<circle class="xl lm" cx="300" cy="64" r="22"/>' + K.l(300, 64, wx, wy, 'lr') + K.c(wx, wy, 5, 'fA');
      if (f) s += K.f(f, K.t(170, 182, `${p.gira} = ${Math.floor(p.gira / p.T)} · ${p.T} + ${p.gira % p.T}`, 'ta') + K.c(X(p.gira % p.T), vmY(p, p.gira % p.T), 9, 'fn lo'));
      return s;
    },
    aviso: (v, p) => `${p.gira} s son ${Math.floor(p.gira / p.T)} vueltas completas y ${p.gira % p.T} s más; tu punto está en ${v.s} s de la vuelta.`,
    bien: (v, p) => `Las vueltas completas la dejan donde salió: solo cuentan los ${p.gira % p.T} s que sobran, ${N((p.gira % p.T) / p.T)} de vuelta.`,
  });

  // 7 · En movimiento: la boya. Se sube o baja la bandera a la altura que tendrá la boya en el tiempo pedido; al soltarla, el mar
  // corre ese tiempo y la boya sube y baja.
  const BY = { bx: 70, Y: y => 196 - y * 15, gx0: 140, gx1: 330 };
  const byH = (t, s) => { const m = (t.lo + t.hi) / 2, A = (t.hi - t.lo) / 2, a = 2 * Math.PI * s / t.T; return m + A * (t.sale === 'arriba' ? Math.cos(a) : Math.sin(a)); };
  const byMeta = t => Math.round(byH(t, t.t));
  XG.suelta('boya-tiempo', {
    guia: [['drag', 'Sube o baja la bandera a la altura que crees y suéltala: el mar corre ese tiempo.', { tile: '●', slot: 'altura' }]],
    alto: 226, ms: 2400, pie: 'Pon la bandera a la altura de la boya y suéltala.',
    asa: t => ({ min: 0, max: 10, paso: 1, ini: Math.round((t.lo + t.hi) / 2), cara: XG.asa.v, en: x => [BY.bx + 36, BY.Y(x)], de: (px, py) => (196 - py) / 15 }),
    meta: t => byMeta(t),
    dib(t, x, K, p, f) {
      const { Y } = BY, tt = t.t * f, h = byH(t, tt), gX = q => BY.gx0 + q / t.t * (BY.gx1 - BY.gx0);
      let s = '';
      for (let y = 0; y <= 10; y += 2) s += K.l(26, Y(y), 34, Y(y), 'lm') + K.t(22, Y(y) + 4, y, 's tm', 'end');
      // El mar: una ola que avanza con el tiempo.
      const ola = []; for (let i = 0; i <= 40; i++) ola.push([i * 8.5, Y(h) + 4 * Math.sin(i * 0.6 - tt * 1.3)]);
      s += K.p([[0, 222], ...ola, [340, 222]], 'ag') + K.pl(ola, 'la');
      s += K.l(BY.bx, Y(h) - 18, BY.bx, Y(h), 'lm') + K.r(BY.bx - 11, Y(h) - 4, 22, 14, 'fF', 6) + K.p([[BY.bx, Y(h) - 18], [BY.bx + 10, Y(h) - 14], [BY.bx, Y(h) - 10]], 'fG');
      s += K.l(BY.bx + 36, Y(0), BY.bx + 36, Y(10), 'lr d');
      if (!f) s += K.l(BY.bx - 16, Y(byH(t, 0)), BY.bx + 16, Y(byH(t, 0)), 'lg') + K.t(BY.bx - 20, Y(byH(t, 0)) + 4, 'sale', 's tg', 'end');
      // La gráfica de altura contra tiempo, que se dibuja mientras corre.
      s += K.l(BY.gx0, Y(0), BY.gx1, Y(0), 'lm') + K.t(BY.gx1, Y(0) + 16, `${t.t} s`, 's tm', 'end') + K.t(BY.gx0, Y(0) + 16, '0', 's tm');
      if (f) s += curva(K, gX, Y, q => byH(t, q), 0, Math.max(0.01, tt), 'la gr', 0, 10, 80) + K.c(gX(tt), Y(h), 4, 'fA');
      if (f >= 1) s += K.c(BY.bx + 36, Y(x), 6, x === byMeta(t) ? 'fo' : 'fF');
      return s;
    },
    falla: (t, x) => { const k = Math.floor(t.t / t.T), r = t.t - k * t.T; return `A los ${t.t} s la boya está en ${byMeta(t)} m, no en ${x}: son ${k} oscilaciones completas y ${r} s más.`; },
    cuenta: t => { const k = Math.floor(t.t / t.T), r = t.t - k * t.T; return `${t.t} = ${k} \\cdot ${t.T} + ${r} \\;\\Rightarrow\\; ${byMeta(t)}\\text{ m}`; },
  });

  // ------------------------------------------------------------------------------------- la mesa de recortes (lección 4)
  const plano = (K, X, Y, x0, x1, y0, y1) => {
    let s = '';
    for (let x = Math.ceil(x0); x <= x1; x++) s += K.l(X(x), Y(y0), X(x), Y(y1), x ? 'lr' : 'lm');
    for (let y = Math.ceil(y0); y <= y1; y++) s += K.l(X(x0), Y(y), X(x1), Y(y), y ? 'lr' : 'lm');
    return s;
  };

  // 1 · Recortar la gráfica: se mueven las dos tijeras para que el pedazo cumpla dos condiciones de dominio y rango a la vez.
  const TG = { X: x => 170 + (x - 1) * 34, Y: y => 134 - y * 8.6, ry: 212 };
  const tgF = x => (x - 1) ** 2 - 4;
  const tgRango = v => { const lo = v.a <= 1 && v.b >= 1 ? -4 : Math.min(tgF(v.a), tgF(v.b)); return [lo, Math.max(tgF(v.a), tgF(v.b))]; };
  XG.tacto('tijera-grafica', {
    guia: [['drag', 'Corre las dos tijeras por el riel: lo que queda entre ellas es el pedazo de la gráfica.', { tile: '●', slot: 'tijera' }]],
    ini: () => ({ a: -3, b: 5 }), alto: () => 236, ms: 1500, pie: 'Corre las tijeras para recortar la gráfica.',
    asas: () => ['a', 'b'].map(k => ({ k, min: -3, max: 5, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [TG.X(v[k]), TG.ry], de: x => (x - 170) / 34 + 1, limita: v => v.a < v.b })),
    ok: v => { const [lo, hi] = tgRango(v); return v.a > 0 && lo === -3 && hi === 5; },
    sol: () => ({ a: 2, b: 4 }), texto: () => 'dominio de 2 a 4',
    vivo: v => `de x = ${N(v.a)} a x = ${N(v.b)}`,
    dib(v, K, p, f) {
      const { X, Y } = TG;
      let s = plano(K, X, Y, -3, 5, -4, 12);
      for (let x = -2; x <= 4; x += 2) s += K.t(X(x), Y(0) + 14, N(x), 's tm');
      for (let y = -4; y <= 12; y += 4) if (y) s += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
      s += curva(K, X, Y, tgF, -3, 5, 'lm d', -5, 13, 64) + curva(K, X, Y, tgF, v.a, v.b, 'la gr', -5, 13, 64);
      // Las tijeras: un corte punteado de arriba abajo y el riel.
      s += K.l(X(-3), TG.ry, X(5), TG.ry, 'lm gr');
      [v.a, v.b].forEach(x => { s += K.l(X(x), Y(12) - 4, X(x), TG.ry - 12, 'lf d'); });
      if (f) {
        const [lo, hi] = tgRango(v);
        s += K.f(f, K.r(X(-3) - 18, Y(hi), 7, Math.max(2, Y(lo) - Y(hi)), 'fg', 2) + K.t(X(-3) - 2, Y(hi) - 4, N(hi), 's tg', 'start') + K.t(X(-3) - 2, Y(lo) + 14, N(lo), 's tg', 'start')
          + K.r(X(v.a), TG.ry - 22, X(v.b) - X(v.a), 6, 'fa', 2));
      }
      return s;
    },
    aviso(v) {
      const [lo, hi] = tgRango(v);
      if (v.a <= 0) return `Tu pedazo empieza en x = ${N(v.a)}: el dominio debe tener solo x positivas.`;
      if (lo === -4) return 'Tu pedazo incluye el vértice (1, −4): baja hasta −4. Hay que dejarlo afuera.';
      return `Tu pedazo va de ${N(lo)} a ${N(hi)} de alto; el rango debía ir de −3 a 5.`;
    },
    bien: () => 'Para no bajar de −3 hay que dejar el vértice afuera; del lado positivo, f(2) = −3 y f(4) = 5: el dominio queda de 2 a 4.',
  });

  // 2 · La máquina que se atasca: entran dos fichas; la máquina saca su resultado o se atasca (raíz de un negativo o ÷ 0).
  const MA = { x0: 30, x1: 270, y: 208 };
  const maX = x => MA.x0 + (x + 2) / 12 * (MA.x1 - MA.x0);
  const maSale = x => (3 * x - 12 < 0 ? 'raiz' : x === 5 ? 'cero' : 'sale');
  const maSol = () => { let a = -2; while (maSale(a) !== 'sale') a++; let b = a + 1; while (maSale(b) === 'sale') b++; return { a, b }; };
  const maDice = x => ({ raiz: 'atascó la raíz', cero: 'atascó la división', sale: `salió con ${N(Math.sqrt(3 * x - 12) / (x - 5))}` }[maSale(x)]);
  XG.ensayo('maquina-atasca', {
    guia: [['drag', 'Lleva la ficha verde y la roja por la regla y toca ▶: las dos entran a la máquina.', { tile: '●', slot: 'entrada' }]],
    pie: 'Pon las dos fichas y lánzalas a la máquina.', alto: () => 240, ms: 2400,
    lanza: () => [312, 208],
    ini: () => ({ a: 0, b: 8 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: -2, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [maX(v[k]), MA.y], de: x => (x - MA.x0) / (MA.x1 - MA.x0) * 12 - 2, limita: v => v.a !== v.b })),
    logra: v => { const s = maSol(); return v.a === s.a && v.b === s.b; },
    resultado: v => `La verde (${N(v.a)}) ${maDice(v.a)}; la roja (${N(v.b)}) ${maDice(v.b)}.`,
    sol: () => maSol(), texto: () => { const s = maSol(); return `verde en ${s.a} y roja en ${s.b}`; },
    aviso: () => 'Dentro de la raíz no puede haber negativos: 3x − 12 ≥ 0. Y abajo no puede quedar 0. Busca dónde empieza a salir y qué entrada se salta después.',
    bien: () => { const s = maSol(); return `3x − 12 ≥ 0 pide x ≥ 4: la menor entrada entera es ${s.a}. Después, solo x = ${s.b} hace 0 el denominador.`; },
    dib(v, K, p, t, mem) {
      let s = K.r(110, 34, 120, 70, 'fc', 10) + K.t(170, 62, 'raíz de (3x − 12)', 's tm') + K.l(132, 70, 208, 70, 'lm') + K.t(170, 90, 'x − 5', 's tm');
      s += K.p([[150, 104], [190, 104], [180, 120], [160, 120]], 'fz') + K.t(170, 24, 'la máquina', 's tm');
      s += regla(K, MA.x0, MA.x1, MA.y, -2, 10, 1, '', q => q % 2 === 0);
      const sube = Math.min(1, t * 2), sale = Math.max(0, t * 2 - 1);
      [['a', 'fo'], ['b', 'ff']].forEach(([k, cls], i) => {
        const x0 = maX(v[k]), y0 = MA.y - 26, x = x0 + (160 + i * 20 - x0) * sube, y = y0 + (122 - y0) * sube;
        if (t > 0 && t < 0.5) s += K.c(x, y, 9, cls) + K.t(x, y + 4, N(v[k]), 's');
        else if (!t) s += K.c(x0, y0, 9, cls) + K.t(x0, y0 + 4, N(v[k]), 's');
        if (sale > 0) {
          const ok = maSale(v[k]) === 'sale', yy = 142 + i * 24;
          s += K.f(sale, K.r(70, yy - 13, 200, 20, ok ? 'fo' : 'ff', 5) + K.t(170, yy + 2, `${N(v[k])}: ${maDice(v[k])}`, 's'));
        }
      });
      mem.rastros.forEach(r => { s += K.c(maX(r.v.a), MA.y, 3.5, 'fM rastro') + K.c(maX(r.v.b), MA.y, 3.5, 'fM rastro'); });
      return s;
    },
  });

  // 3 · El vértice con condiciones: y = (x − h)² + k. Se mueve el vértice; solo se ve la curva cerca de él hasta comprobar.
  const VC = { X: x => 170 + x * 30, Y: y => 170 - y * 13 };
  XG.tacto('vertice-condiciones', {
    guia: [['drag', 'Arrastra el vértice de la parábola: a lo ancho y a lo alto.', { tile: '●', slot: 'vértice' }]],
    ini: () => ({ h: -2, k: 3 }), alto: () => 236, ms: 1500, pie: 'Arrastra el vértice hasta que se cumplan las tres condiciones.',
    asas: () => [{ k: ['h', 'k'], min: [-4, -4], max: [4, 6], paso: 1, cara: XG.asa.xy, en: v => [VC.X(v.h), VC.Y(v.k)], de: (x, y) => [(x - 170) / 30, (170 - y) / 13] }],
    ok: v => v.k === 1 && v.h * v.h + v.k === 5 && v.h > 0,
    sol: () => ({ h: 2, k: 1 }), texto: () => 'vértice en (2, 1)',
    vivo: v => `vértice en (${N(v.h)}, ${N(v.k)})`,
    dib(v, K, p, f) {
      const { X, Y } = VC, fn = x => (x - v.h) ** 2 + v.k, w = 1 + f * 4;
      let s = plano(K, X, Y, -5, 5, -4, 10);
      for (let x = -4; x <= 4; x += 2) if (x) s += K.t(X(x), Y(0) + 14, N(x), 's tm');
      for (let y = -4; y <= 10; y += 2) if (y) s += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
      s += curva(K, X, Y, fn, Math.max(-5, v.h - w), Math.min(5, v.h + w), 'la gr', -5, 10.5, 60);
      s += K.l(X(-5), Y(v.k), X(5), Y(v.k), 'lr d');
      if (f) {
        const c = fn(0);
        s += K.f(f, (c <= 10.5 ? K.c(X(0), Y(c), 6, c === 5 ? 'fo' : 'fF') + K.t(X(0) + 10, Y(c) - 6, `corta en ${N(c)}`, 's ta', 'start') : K.t(X(0) + 10, 30, `corta en ${N(c)}`, 's tf', 'start'))
          + K.r(X(-5) + 2, Y(10), 6, Math.max(0, Y(v.k) - Y(10)), 'fg', 2) + K.t(X(-5) + 12, Y(v.k) + 16, `rango desde ${N(v.k)}`, 's tg', 'start'));
      }
      return s;
    },
    aviso(v) {
      if (v.k !== 1) return `El rango empieza en la altura del vértice: el tuyo está a ${N(v.k)}, y el rango debía empezar en 1.`;
      if (v.h * v.h + v.k !== 5) return `Con el vértice en x = ${N(v.h)}, la curva corta el eje y en ${N(v.h * v.h + v.k)}, no en 5.`;
      return 'Corta en 5 y su rango empieza en 1, pero el vértice quedó a la izquierda del eje y.';
    },
    bien: () => 'El rango empieza en el vértice: k = 1. En x = 0 vale h² + 1 = 5, así que h² = 4; a la derecha, h = 2.',
  });

  // 4 · La lámpara: proyecta el pedazo de curva sobre la pared; su sombra es el rango. Se arrastra el final de la curva y se
  // enciende la lámpara para ver la sombra.
  const LR = { X: x => 92 + x * 36, Y: y => 206 - y * 9.5 };
  const lrF = x => (x - 2) ** 2 + 1;
  const lrRango = b => [b >= 2 ? 1 : lrF(b), Math.max(lrF(0), lrF(b))];
  XG.ensayo('lampara-rango', {
    guia: [['drag', 'Arrastra el final de la curva y toca la lámpara ▶: en la pared aparece su sombra.', { tile: '●', slot: 'curva' }]],
    pie: 'Arrastra el final de la curva y enciende la lámpara.', alto: () => 236, ms: 2000,
    lanza: () => [314, 30],
    ini: () => ({ b: 0.5 }),
    asas: () => [{ k: 'b', min: 0.5, max: 5.5, paso: 0.5, teclaH: true, cara: XG.asa.punto, en: v => [LR.X(v.b), LR.Y(lrF(v.b))], de: x => (x - 92) / 36 }],
    logra: (v, p) => { const [lo, hi] = lrRango(v.b); return hi - lo === p.mide; },
    resultado: v => { const [lo, hi] = lrRango(v.b); return `La sombra va de ${N(lo)} a ${N(hi)}: mide ${N(hi - lo)}.`; },
    sol: p => ({ b: 2 + Math.sqrt(p.mide) }), texto: p => `hasta x = ${2 + Math.sqrt(p.mide)}`,
    aviso: () => 'La sombra empieza en el punto más bajo de la curva, que no es el de x = 0: es el vértice. Y termina en el más alto.',
    bien: (v, p) => `La sombra va del vértice, a altura 1, hasta f(${v.b}) = ${lrF(v.b)}: mide ${p.mide}.`,
    lee: v => `$f(${T(v.b)}) = (${T(v.b)} - 2)^2 + 1 = ${T(lrF(v.b))}$`,
    dib(v, K, p, t, mem) {
      const { X, Y } = LR;
      let s = K.r(66, Y(18), 14, Y(0) - Y(18), 'fz', 2) + K.t(73, Y(18) - 6, 'pared', 's tm');
      for (let y = 0; y <= 18; y += 2) s += K.l(X(0), Y(y), X(6), Y(y), 'lr') + (y % 4 ? '' : K.t(60, Y(y) + 4, y, 's tm', 'end'));
      for (let x = 0; x <= 6; x++) s += K.l(X(x), Y(0), X(x), Y(0) + 4, 'lm') + K.t(X(x), Y(0) + 17, x, 's tm');
      s += K.l(X(0), Y(0), X(6), Y(0), 'lm gr');
      s += curva(K, X, Y, lrF, 0, v.b, 'la gr', 0, 18, 60) + K.c(X(0), Y(lrF(0)), 4, 'fA');
      mem.rastros.forEach(r => { const [lo, hi] = lrRango(r.v.b); s += K.r(68, Y(hi), 10, Y(lo) - Y(hi), 'fM rastro', 2); });
      // La lámpara y su luz.
      s += K.c(314, 30, 9, t > 0 ? 'fG' : 'fz');
      if (t > 0) {
        const [lo, hi] = lrRango(v.b), q = Math.min(1, t * 1.6);
        s += K.f(q * 0.5, K.p([[314, 30], [X(0), Y(hi)], [X(0), Y(lo)]], 'fg'));
        s += K.f(q, K.r(66, Y(hi), 14, Y(lo) - Y(hi), 'fk', 2) + K.t(60, Y(hi) + 4, N(hi), 's tg', 'end') + K.t(60, Y(lo) + 4, N(lo), 's tg', 'end'));
      }
      return s;
    },
  });

  // 5 · Repara la raíz: alguien dibujó y = √(x − 2) empezando en otro lado. Se mueven el punto de partida y el de x = 6.
  const RR = { X: x => 40 + x * 32, Y: y => 168 - y * 20 };
  XG.tacto('repara-raiz', {
    guia: [['drag', 'Arrastra el punto donde empieza la curva y el punto de x = 6. La curva se rehace con ellos.', { tile: '●', slot: 'punto' }]],
    ini: () => ({ sx: 0, sy: 0, y6: 3 }), alto: () => 232, ms: 1500, pie: 'Arrastra los dos puntos de la curva.',
    asas: () => [
      { k: ['sx', 'sy'], min: [0, -2], max: [5, 4], paso: 1, cara: XG.asa.xy, en: v => [RR.X(v.sx), RR.Y(v.sy)], de: (x, y) => [(x - 40) / 32, (168 - y) / 20] },
      { k: 'y6', min: 0, max: 6, paso: 1, cara: XG.asa.v, en: v => [RR.X(6), RR.Y(v.y6)], de: (x, y) => (168 - y) / 20 },
    ],
    ok: v => v.sx === 2 && v.sy === 0 && v.y6 === 2, sol: () => ({ sx: 2, sy: 0, y6: 2 }), texto: () => 'empieza en (2, 0) y pasa por (6, 2)',
    dib(v, K, p, f) {
      const { X, Y } = RR, k = (v.y6 - v.sy) / Math.sqrt(6 - v.sx), fn = x => v.sy + k * Math.sqrt(Math.max(0, x - v.sx));
      let s = plano(K, X, Y, 0, 8, -2, 6);
      for (let x = 2; x <= 8; x += 2) s += K.t(X(x), Y(0) + 15, x, 's tm');
      for (let y = -2; y <= 6; y += 2) if (y) s += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
      s += curva(K, X, Y, fn, v.sx, 8, 'la gr', -2.4, 6.4, 60);
      if (f) s += K.f(f, curva(K, X, Y, x => Math.sqrt(x - 2), 2, 8, 'lo d', -2, 7, 60) + K.r(X(2), Y(0) - 3, X(8) - X(2), 6, 'fo', 2) + K.t(X(5), Y(0) + 30, 'dominio: x ≥ 2', 's to'));
      return s;
    },
    aviso(v) {
      if (v.sx !== 2) return v.sx < 2 ? `En x = ${v.sx} quedaría la raíz de ${N(v.sx - 2)}, un negativo: ahí la curva no existe. Empieza donde lo de adentro vale 0.` : `En x = ${v.sx} la raíz existe, pero también antes: la curva empieza donde lo de adentro vale 0.`;
      if (v.sy !== 0) return 'Donde empieza, lo de adentro vale 0 y la raíz de 0 es 0: el punto de partida está sobre el eje x.';
      return 'En x = 6 lo de adentro vale 6 − 2: saca su raíz.';
    },
    bien: () => 'Lo de adentro no puede ser negativo: x − 2 ≥ 0, desde x = 2, donde la curva vale 0. En x = 6 vale √4 = 2.',
  });

  // 6 · Barreras en el camino: la carretera es la gráfica de una división, tapada por la niebla. Donde el denominador vale 0 el
  // camino se rompe: ahí van las barreras. Al comprobar se despeja la niebla y el carro recorre el camino.
  const BD = { X: x => 26 + (x + 5) * 24, Y: y => 112 - y * 12, ry: 214 };
  const bdD = x => x * x - 2 * x - 8, bdF = x => 6 / bdD(x);
  XG.tacto('barreras-division', {
    guia: [['drag', 'Corre las dos barreras por el riel hasta donde el camino se rompe.', { tile: '●', slot: 'barrera' }]],
    ini: () => ({ a: -4, b: 6 }), alto: () => 236, ms: 2600, vive: true, pie: 'Pon las dos barreras donde se rompe el camino.',
    asas: () => ['a', 'b'].map(k => ({ k, min: -5, max: 7, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BD.X(v[k]), BD.ry], de: x => (x - 26) / 24 - 5, limita: v => v.a < v.b })),
    ok: v => bdD(v.a) === 0 && bdD(v.b) === 0, sol: () => ({ a: -2, b: 4 }), texto: () => 'en x = −2 y en x = 4',
    dib(v, K, p, f, mem) {
      const { X, Y } = BD, hasta = -5 + 12 * f, rel = mem.reloj || 0;
      let s = K.l(X(-5), Y(0), X(7), Y(0), 'lm') + K.l(X(-5), BD.ry, X(7), BD.ry, 'lm gr');
      for (let x = -5; x <= 7; x++) s += K.l(X(x), BD.ry - 3, X(x), BD.ry + 3, 'lm') + (x % 2 ? '' : K.t(X(x), BD.ry + 18, N(x), 's tm'));
      // El camino, en tramos que no cruzan los cortes.
      [[-5, -2], [-2, 4], [4, 7]].forEach(([a, b]) => { const c = Math.min(b - 0.06, hasta); if (c > a + 0.06) s += curva(K, X, Y, bdF, a + 0.06, c, 'la gr', -7, 7, 40); });
      // La niebla, que se va de izquierda a derecha.
      if (f < 1) { const x0 = X(Math.max(-5, hasta)); s += K.r(x0, 16, Math.max(0, 334 - x0), 176, 'cv-niebla', 8); }
      // Las barreras.
      [v.a, v.b].forEach(x => { s += K.r(X(x) - 3, 40, 6, 150, 'fF', 2) + K.l(X(x) - 9, 60, X(x) + 9, 60, 'lf gr'); });
      // El carro (tiembla mientras espera).
      const cx = X(f ? Math.min(hasta, 7) : -5) + (f ? 0 : Math.sin(rel * 9)), cy = 196;
      s += K.r(cx - 12, cy - 9, 24, 10, 'fA', 3) + K.c(cx - 7, cy + 2, 3, 'fk') + K.c(cx + 7, cy + 2, 3, 'fk');
      if (!f) s += K.c(Math.max(4, cx - 18 - (rel * 12) % 10), cy - 2, 2.5, 'fM');
      if (f >= 1) [-2, 4].forEach(x => { s += K.t(X(x), 30, `x = ${N(x)}`, [v.a, v.b].includes(x) ? 's to' : 's tf'); });
      return s;
    },
    aviso: v => { const x = bdD(v.a) ? v.a : v.b; return `En x = ${N(x)} el denominador vale ${N(bdD(x))}: ahí sí se puede dividir y el camino sigue.`; },
    bien: () => 'x² − 2x − 8 = (x − 4)(x + 2): vale 0 en 4 y en −2. Ahí se dividiría entre 0: esos valores no están en el dominio.',
  });
  vivo('barreras-division');

  // 7 · En movimiento: la canica de los cortes. Se lleva la canica al corte pedido (eje y o eje x) y, al soltarla, la curva se
  // dibuja y se ve si pasa por ahí.
  const CE = { X: x => 170 + x * 22, Y: y => 118 - y * 9 };
  const ceF = (t, x) => t.f[0] * x * x + t.f[1] * x + t.f[2];
  const ceMeta = t => (t.eje === 'y' ? t.f[2] : Math.max(...[1, -1].map(s => (-t.f[1] + s * Math.sqrt(t.f[1] ** 2 - 4 * t.f[0] * t.f[2])) / (2 * t.f[0]))));
  XG.suelta('canica-ejes', {
    guia: [['drag', 'Lleva la canica por el eje hasta el corte y suéltala: la curva se dibuja.', { tile: '●', slot: 'eje' }]],
    alto: 232, ms: 1900, pie: 'Lleva la canica al corte y suéltala.',
    asa: t => (t.eje === 'y'
      ? { min: -10, max: 10, paso: 1, ini: 0, cara: XG.asa.v, en: x => [CE.X(0), CE.Y(x)], de: (px, py) => (118 - py) / 9 }
      : { min: -6, max: 6, paso: 1, ini: 0, cara: XG.asa.h, en: x => [CE.X(x), CE.Y(0)], de: px => (px - 170) / 22 }),
    meta: t => ceMeta(t),
    dib(t, x, K, p, f) {
      const { X, Y } = CE;
      let s = plano(K, X, Y, -7, 7, -12, 12);
      for (let q = -6; q <= 6; q += 2) if (q) s += K.t(X(q), Y(0) + 14, N(q), 's tm');
      for (let q = -10; q <= 10; q += 5) if (q) s += K.t(X(0) - 6, Y(q) + 4, N(q), 's tm', 'end');
      if (f) {
        const m = ceMeta(t), [ax, ay] = t.eje === 'y' ? [X(0), Y(m)] : [X(m), Y(0)];
        s += curva(K, X, Y, q => ceF(t, q), -7, -7 + 14 * f, 'la gr', -12.3, 12.3, 80);
        if ((t.eje === 'y' ? 0 : m) <= -7 + 14 * f) s += K.c(ax, ay, 10, 'fn lo');
      }
      const [mx, my] = t.eje === 'y' ? [X(0), Y(x)] : [X(x), Y(0)];
      s += K.c(mx, my, 7, f >= 1 ? (x === ceMeta(t) ? 'fo' : 'fF') : 'fA');
      return s;
    },
    falla: (t, x) => `La curva corta el eje ${t.eje} en ${N(ceMeta(t))}, no en ${N(x)}: ${t.eje === 'y' ? 'con x = 0 solo queda el número suelto.' : 'busca dónde la altura vale 0.'}`,
    cuenta: t => t.cu,
  });

  return { N, placa, rueda, curva, plano, cubre, npH, byH };
})();
;
//#archivo js/games/ma-dispersion.js
// Preicfes · Matemáticas · mundo icf-ma-dispersion: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el campo de tiro con arco (rango, varianza y desviación), la planta de control de calidad (percentiles y
// cajas) y el estadio de entrenamiento (correlación). Nada dice el resultado mientras se responde: los números salen al
// comprobar o al correr la escena.
const MADIS = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const T = x => String(Math.round(x * 100) / 100);   // en TeX
  const suma = a => a.reduce((s, x) => s + x, 0);
  const media = a => suma(a) / a.length;
  const desv = a => { const m = media(a); return Math.sqrt(suma(a.map(x => (x - m) ** 2)) / a.length); };
  const rango = a => Math.max(...a) - Math.min(...a);
  const casi = (a, b) => Math.abs(a - b) < 1e-9;
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ord = a => [...a].sort((x, y) => x - y);
  const med = a => { const s = ord(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  // Cinco números (mínimo, Q1, mediana, Q3, máximo): con n impar la mediana no entra en las mitades.
  const cinco = a => { const s = ord(a), n = s.length, h = Math.floor(n / 2); return [s[0], med(s.slice(0, h)), med(s), med(s.slice(n - h)), s[n - 1]]; };
  const corr = pts => {
    const mx = media(pts.map(q => q[0])), my = media(pts.map(q => q[1]));
    let xy = 0, xx = 0, yy = 0;
    pts.forEach(([x, y]) => { xy += (x - mx) * (y - my); xx += (x - mx) ** 2; yy += (y - my) ** 2; });
    return xx && yy ? xy / Math.sqrt(xx * yy) : 0;
  };
  const ease = t => 1 - (1 - lim(t, 0, 1)) ** 3;
  // Una flecha clavada en (x, y), con la punta hacia abajo.
  const flecha = (K, x, y, cls = 'la') => K.l(x, y - 22, x, y, `${cls} gr`) + K.p([[x - 4, y - 7], [x + 4, y - 7], [x, y + 2]], cls === 'lg' ? 'fG' : 'fA')
    + K.l(x - 4, y - 24, x, y - 19, cls) + K.l(x + 4, y - 24, x, y - 19, cls);
  const regla = (K, X, y, a, b, paso, cada = 1) => {
    let s = K.l(X(a), y, X(b), y, 'lm');
    for (let v = a; v <= b + 1e-9; v += paso) s += K.l(X(v), y - 3, X(v), y + 3, 'lm') + (Math.round((v - a) / paso) % cada ? '' : K.t(X(v), y + 16, N(v), 's tm'));
    return s;
  };
  const llave = (K, x1, x2, y, et, cls = 'ta') => (x2 - x1 < 1 ? '' : K.l(x1, y, x2, y, 'lg') + K.l(x1, y - 5, x1, y + 5, 'lg') + K.l(x2, y - 5, x2, y + 5, 'lg') + K.t((x1 + x2) / 2, y - 6, et, `s ${cls}`));
  const diana = (K, x, y, r) => K.c(x, y, r, 'fc') + K.c(x, y, r * 0.66, 'fg') + K.c(x, y, r * 0.33, 'fa') + K.c(x, y, 2.5, 'fA');

  // =================================================================================== lección 1 · el campo de tiro con arco
  const X10 = v => 36 + v * 26;   // puntaje de 0 a 10

  // 1 · Ensayo · La gemela de Ana: cuatro flechas con el mismo promedio que Ana y la mitad de su rango.
  const FIL = [92, 118, 144, 170];
  XG.ensayo('diana-gemela', {
    guia: [['drag', 'Mueve cada flecha de Carla por su fila y toca ▶: las flechas salen y se mide el grupo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Coloca las cuatro flechas de Carla y lánzalas.', alto: () => 244, ms: 2200, vive: true, lanza: () => [318, 222],
    ini: () => ({ a0: 0, a1: 0, a2: 0, a3: 0 }),
    asas: () => [0, 1, 2, 3].map(i => ({ k: `a${i}`, min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X10(v[`a${i}`]), FIL[i]], de: x => (x - 36) / 26 })),
    logra: (v, p) => { const c = [v.a0, v.a1, v.a2, v.a3]; return suma(c) === suma(p.ana) && rango(c) * 2 === rango(p.ana); },
    resultado: v => { const c = [v.a0, v.a1, v.a2, v.a3]; return `Carla: promedio ${N(media(c))} y rango ${rango(c)}.`; },
    sol: p => { const s = suma(p.ana), r = rango(p.ana) / 2; for (let m = 0; m <= 10 - r; m++) { const resto = s - 2 * m - r; for (let b = m; b <= m + r; b++) { const c = resto - b; if (c >= m && c <= m + r) return { a0: m, a1: b, a2: c, a3: m + r }; } } return null; },
    texto: p => `promedio ${N(media(p.ana))} y rango ${N(rango(p.ana) / 2)}`,
    aviso: (v, p) => `Ana tiene promedio ${N(media(p.ana))} y rango ${rango(p.ana)}: las cuatro de Carla deben sumar ${suma(p.ana)} y separarse ${N(rango(p.ana) / 2)} de la menor a la mayor.`,
    bien: (v, p) => `Mismo promedio que Ana, ${N(media(p.ana))}, con la mitad del rango: Carla es más pareja y apunta igual de bien.`,
    lee: v => { const c = [v.a0, v.a1, v.a2, v.a3]; return `$\\bar x = \\dfrac{${c.join(' + ')}}{4} = ${T(media(c))}$`; },
    dib(v, K, p, t, mem) {
      const c = [v.a0, v.a1, v.a2, v.a3], ola = Math.sin((mem.reloj || 0) * 2) * 1.5;
      let s = diana(K, 324, 130 + ola, 12) + regla(K, X10, 200, 0, 10, 1);
      s += K.t(14, 56, 'Ana', 's tg', 'start') + p.ana.map(a => flecha(K, X10(a), 60, 'lg')).join('');
      s += K.t(14, 75, 'Carla', 's ta', 'start');
      FIL.forEach(y => { s += K.l(X10(0), y, X10(10), y, 'ls d'); });
      mem.rastros.forEach(r => { const q = [r.v.a0, r.v.a1, r.v.a2, r.v.a3]; s += K.f(0.5, `<g class="rastro">${K.l(X10(Math.min(...q)), 214, X10(Math.max(...q)), 214, 'la gr')}${K.c(X10(media(q)), 214, 3.5, 'fA')}</g>`); });
      if (t > 0) {
        c.forEach((a, i) => { const q = ease(t * 1.6 - i * 0.15); s += flecha(K, K.lerp(-10, X10(a), q), FIL[i]); });
        const f = lim(t * 2.5 - 1.4, 0, 1);
        s += K.f(f, K.l(X10(media(c)), 78, X10(media(c)), 188, 'la d') + llave(K, X10(Math.min(...c)), X10(Math.max(...c)), 186, `rango ${rango(c)}`)
          + K.l(X10(media(p.ana)), 34, X10(media(p.ana)), 64, 'lg d') + llave(K, X10(Math.min(...p.ana)), X10(Math.max(...p.ana)), 30, `rango ${rango(p.ana)}`, 'tg')
          + K.t(X10(media(c)) + 4, 82, `promedio ${N(media(c))}`, 's ta', 'start'));
      }
      return s;
    },
  });

  // 2 · Tacto · Correr o estirar: una escala nueva = k · salto + c. Promedio pedido y desviación el doble.
  const XS = v => 30 + v * 5.6;   // de 0 a 50
  const RK = { a: 70, w: 190 };
  XG.tacto('escala-saltos', {
    guia: [['drag', 'Una palanca estira los saltos y la otra los corre: mira cómo se mueve la fila nueva.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ k: 1, c: 0 }), alto: () => 236, pie: 'Ajusta cuánto se estira y cuánto se corre la escala.',
    asas: () => [
      { k: 'k', min: 0.5, max: 3, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [RK.a + (v.k - 0.5) / 2.5 * RK.w, 186], de: x => 0.5 + (x - RK.a) / RK.w * 2.5 },
      { k: 'c', min: 0, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RK.a + v.c / 20 * RK.w, 214], de: x => (x - RK.a) / RK.w * 20 }],
    ok: (v, p) => casi(media(p.d.map(x => v.k * x + v.c)), p.meta) && casi(v.k, p.veces),
    sol: p => ({ k: p.veces, c: p.meta - p.veces * media(p.d) }), texto: p => `multiplicar por ${p.veces} y sumar ${N(p.meta - p.veces * media(p.d))}`,
    vivo: () => 'La fila de abajo es la escala nueva',
    dib(v, K, p, f) {
      const nv = p.d.map(x => v.k * x + v.c);
      let s = regla(K, XS, 136, 0, 50, 5, 2) + K.t(14, 40, 'ahora', 's tm', 'start') + K.t(14, 100, 'nueva', 's ta', 'start');
      s += p.d.map(x => K.c(XS(x), 56, 7, 'fg')).join('') + nv.map(x => K.c(XS(lim(x, 0, 50)), 112, 7, 'fA')).join('');
      p.d.forEach((x, i) => { s += K.l(XS(x), 64, XS(lim(nv[i], 0, 50)), 104, 'lr d'); });
      s += K.t(14, 190, 'estira ×', 's tm', 'start') + K.l(RK.a, 186, RK.a + RK.w, 186, 'lm gr') + K.t(RK.a + RK.w + 10, 190, `× ${N(v.k)}`, 's ta', 'start');
      s += K.t(14, 218, 'corre +', 's tm', 'start') + K.l(RK.a, 214, RK.a + RK.w, 214, 'lm gr') + K.t(RK.a + RK.w + 10, 218, `+ ${v.c}`, 's ta', 'start');
      s += K.f(f, K.l(XS(media(p.d)), 40, XS(media(p.d)), 70, 'lg') + K.t(XS(media(p.d)), 34, `desv. ${N(desv(p.d))}`, 's tg')
        + K.l(XS(lim(media(nv), 0, 50)), 96, XS(lim(media(nv), 0, 50)), 128, 'la') + K.t(XS(lim(media(nv), 0, 50)), 92, `promedio ${N(media(nv))} · desv. ${N(desv(nv))}`, 's ta'));
      return s;
    },
    aviso: (v, p) => (!casi(v.k, p.veces) ? `Multiplicaste por ${N(v.k)}: la desviación queda ${N(v.k)} veces la de antes. Sumar no separa los saltos.` : `La desviación ya es el doble; ahora el promedio quedó en ${N(media(p.d.map(x => v.k * x + v.c)))}: córrelos.`),
    bien: (v, p) => `Multiplicar por ${p.veces} separa los saltos al doble; sumar ${N(v.c)} los corre sin separarlos. Promedio ${p.meta}.`,
    lee: (v, p) => `$${p.veces} \\cdot ${T(media(p.d))} + ${T(p.meta - p.veces * media(p.d))} = ${p.meta}$`,
  });

  // 3 · Tacto · Los cuadrados de las desviaciones: la línea donde la suma de los cuadrados es la menor posible.
  XG.tacto('cuadros-desvio', {
    guia: [['drag', 'Mueve la línea por la regla: cada flecha dibuja el cuadrado de su distancia a ella.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ m: 0 }), alto: () => 230, pie: 'Mueve la línea hasta que los cuadrados sumen lo menos posible.',
    asas: () => [{ k: 'm', min: 0, max: 10, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [X10(v.m), 206], de: x => (x - 36) / 26 }],
    ok: (v, p) => casi(v.m, media(p.d)), sol: p => ({ m: media(p.d) }), texto: p => `en ${N(media(p.d))}, el promedio`,
    vivo: () => 'La barra de la derecha crece con la suma de los cuadrados',
    dib(v, K, p, f) {
      const ss = suma(p.d.map(x => (x - v.m) ** 2)), u = 6.5;
      let s = regla(K, X10, 172, 0, 10, 1) + K.l(X10(v.m), 26, X10(v.m), 206, 'la gr');
      p.d.forEach((x, i) => { const l = Math.abs(x - v.m) * u; s += K.r(x < v.m ? X10(x) : X10(x) - l, 160 - l - i * 2, l, l, i % 2 ? 'fg' : 'fa', 2) + flecha(K, X10(x), 168, 'lg'); });
      s += K.r(318, 166 - Math.min(140, ss * 0.9), 14, Math.min(140, ss * 0.9), 'ff', 3) + K.l(316, 166, 334, 166, 'lm') + K.t(325, 182, 'suma', 's tm');
      return s + K.f(f, K.t(170, 18, `suma de cuadrados: ${N(ss)} · varianza ${N(ss / p.d.length)}`, 's ta'));
    },
    aviso: (v, p) => `En ${N(v.m)} los cuadrados suman ${N(suma(p.d.map(x => (x - v.m) ** 2)))}; corre la línea hacia donde se equilibran las flechas.`,
    bien: (v, p) => `La suma de cuadrados es mínima en el promedio, ${N(v.m)}: por eso la varianza se mide desde ahí.`,
    lee: (v, p) => `$\\dfrac{${p.d.join(' + ')}}{${p.d.length}} = ${T(media(p.d))}$`,
  });

  // 4 · Ensayo · La fábrica de varillas: velocidad (desviación) y centro de corte. Pedido mínimo y tolerancia a la vez.
  const XM = mm => 30 + (mm - 30) * 9.33;   // de 30 a 60 mm
  const RV = { a: 94, w: 150 };
  const MSOL = p => { for (let vel = 1; vel <= 4; vel++) for (let c = 30; c <= 60; c++) if (vel * p.porVel >= p.pedido && c - 2 * vel >= p.lo && c + 2 * vel <= p.hi) return { vel, c }; return null; };
  XG.ensayo('maquina-varillas', {
    guia: [['drag', 'Elige la velocidad y el centro de corte, y toca ▶: la máquina corta y las varillas caen en la regla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Calibra la máquina: velocidad y centro, y ponla a cortar.', alto: () => 250, ms: 2600, vive: true, lanza: () => [318, 104],
    ini: () => ({ vel: 1, c: 30 }),
    asas: () => [
      { k: 'vel', min: 1, max: 4, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RV.a + (v.vel - 1) / 3 * RV.w, 200], de: x => 1 + (x - RV.a) / RV.w * 3 },
      { k: 'c', min: 30, max: 60, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [XM(v.c), 228], de: x => 30 + (x - 30) / 9.33 }],
    logra: (v, p) => v.vel * p.porVel >= p.pedido && v.c - 2 * v.vel >= p.lo && v.c + 2 * v.vel <= p.hi,
    resultado: (v, p) => { const fuera = [-2, -1, 0, 1, 2].filter(z => v.c + z * v.vel < p.lo || v.c + z * v.vel > p.hi).length; return `${v.vel * p.porVel} varillas por minuto; ${fuera ? `${fuera} de 5 salieron de la tolerancia` : 'todas dentro de la tolerancia'}.`; },
    sol: MSOL,
    texto: p => { const s = MSOL(p); return `velocidad ${s.vel} y centro ${s.c} mm`; },
    aviso: (v, p) => `Hacen falta ${p.pedido} por minuto (${p.porVel} por cada punto de velocidad), y casi todas caen a menos de dos desviaciones del centro: los ${p.hi - p.lo} mm de tolerancia deben alcanzar para cuatro desviaciones.`,
    bien: (v, p) => `A velocidad ${v.vel} la desviación es ${v.vel} mm: centro ${v.c} y dos desviaciones a cada lado van de ${v.c - 2 * v.vel} a ${v.c + 2 * v.vel}.`,
    lee: v => `$${v.c} \\pm 2 \\cdot ${v.vel}$`,
    dib(v, K, p, t, mem) {
      const tiembla = t > 0 ? 0 : Math.sin((mem.reloj || 0) * (4 + v.vel * 3)) * v.vel * 0.7, nx = XM(v.c);
      let s = K.r(XM(p.lo), 150, XM(p.hi) - XM(p.lo), 16, 'fo', 2) + K.t((XM(p.lo) + XM(p.hi)) / 2, 145, 'tolerancia', 's to') + regla(K, XM, 166, 30, 60, 2, 2);
      s += K.l(20, 34, 290, 34, 'lm gr') + `<g transform="translate(${K.n(tiembla)} 0)">` + K.r(nx - 16, 22, 32, 24, 'fz', 4) + K.p([[nx - 6, 46], [nx + 6, 46], [nx, 56]], 'fA') + '</g>';
      mem.rastros.forEach(r => { [-2, -1, 0, 1, 2].forEach(z => { s += K.f(0.45, `<g class="rastro">${K.c(XM(lim(r.v.c + z * r.v.vel, 30, 60)), 176, 3, 'fA')}</g>`); }); });
      s += K.t(14, 204, 'velocidad', 's tm', 'start') + K.l(RV.a, 200, RV.a + RV.w, 200, 'lm gr') + K.t(RV.a + RV.w + 12, 204, `${v.vel} · ${v.vel * p.porVel}/min`, 's ta', 'start');
      s += K.t(14, 246, 'centro de corte', 's tm', 'start');
      if (t > 0) [-2, -1, 0, 1, 2].forEach((z, i) => {
        const q = ease(t * 1.7 - i * 0.16), mm = v.c + z * v.vel, x = K.lerp(nx, XM(lim(mm, 30, 60)), q), y = K.lerp(58, 138 - Math.abs(z) * 4, q), ok = mm >= p.lo && mm <= p.hi;
        if (q > 0) s += K.r(x - 3, y - 18, 6, 18, q >= 1 ? (ok ? 'fo' : 'ff') : 'fg', 2);
      });
      return s;
    },
  });

  // 5 · Tacto · Contraejemplo: mismo rango, mismo promedio y la mayor desviación posible.
  XG.tacto('rango-engana', {
    guia: [['drag', 'Mueve las dos flechas del medio de Bea por su fila.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ a: media(p.ana), b: media(p.ana) }), alto: () => 210, pie: 'Mueve las dos flechas libres de Bea.',
    asas: p => [
      { k: 'a', min: p.ana[0], max: media(p.ana), paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X10(v.a), 128], de: x => (x - 36) / 26 },
      { k: 'b', min: media(p.ana), max: p.ana.at(-1), paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X10(v.b), 156], de: x => (x - 36) / 26 }],
    ok: (v, p) => v.a === p.ana[0] && v.b === p.ana.at(-1),
    sol: p => ({ a: p.ana[0], b: p.ana.at(-1) }), texto: p => `${p.ana[0]} y ${p.ana.at(-1)}`,
    dib(v, K, p, f) {
      const bea = [p.ana[0], v.a, v.b, p.ana.at(-1)];
      let s = regla(K, X10, 182, 0, 10, 1) + K.t(14, 56, 'Ana', 's tg', 'start') + K.t(14, 98, 'Bea', 's ta', 'start');
      s += p.ana.map((a, i) => flecha(K, X10(a) + (i === 2 ? 6 : i === 1 ? -6 : 0), 64, 'lg')).join('');
      s += flecha(K, X10(p.ana[0]), 104) + flecha(K, X10(p.ana.at(-1)), 104) + K.l(X10(0), 128, X10(10), 128, 'ls d') + K.l(X10(0), 156, X10(10), 156, 'ls d');
      s += K.f(f, llave(K, X10(p.ana[0]), X10(p.ana.at(-1)), 30, `rango ${rango(p.ana)} en las dos`, 'tg')
        + K.t(330, 60, `desv. ${N(desv(p.ana))}`, 's tg', 'end') + K.t(330, 100, `desv. ${N(desv(bea))}`, 's ta', 'end'));
      return s;
    },
    aviso: (v, p) => (v.a + v.b !== 2 * media(p.ana) ? `Así el promedio de Bea es ${N(media([p.ana[0], v.a, v.b, p.ana.at(-1)]))}, no ${N(media(p.ana))}: las dos libres deben sumar ${2 * media(p.ana)}.` : 'El promedio está bien, pero todavía se pueden regar más: llévalas lejos del centro.'),
    bien: () => 'Bea tiene el mismo rango y el mismo promedio que Ana, y mucha más desviación: el rango no basta para comparar.',
  });

  // 6 · Tacto · Dos saltos con promedio y varianza dados: la distancia al promedio es la raíz de la varianza.
  const XJ = x => 30 + x * 23;   // de 0 a 12 m
  XG.tacto('dos-saltos-varianza', {
    guia: [['drag', 'Arrastra cada huella por el foso de arena.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ a: p.m, b: p.m }), alto: () => 190, pie: 'Arrastra los dos saltos a donde cayeron.',
    asas: p => [
      { k: 'a', min: 0, max: p.m, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [XJ(v.a), 104], de: x => (x - 30) / 23 },
      { k: 'b', min: p.m, max: 2 * p.m, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [XJ(v.b), 134], de: x => (x - 30) / 23 }],
    ok: (v, p) => v.a + v.b === 2 * p.m && ((v.b - v.a) / 2) ** 2 === p.v,
    sol: p => ({ a: p.m - Math.sqrt(p.v), b: p.m + Math.sqrt(p.v) }), texto: p => `${p.m - Math.sqrt(p.v)} m y ${p.m + Math.sqrt(p.v)} m`,
    dib(v, K, p, f) {
      let s = K.r(XJ(0) - 6, 86, XJ(2 * p.m) - XJ(0) + 12, 64, 'fg', 8) + K.r(4, 112, XJ(0) - 14, 8, 'fz', 2) + K.t(10, 106, 'tabla', 's tm', 'start') + regla(K, XJ, 164, 0, 2 * p.m, 1, 2);
      s += K.l(XJ(v.a), 86, XJ(v.a), 150, 'la d') + K.l(XJ(v.b), 86, XJ(v.b), 150, 'la d');
      return s + K.f(f, K.l(XJ(p.m), 40, XJ(p.m), 150, 'lo') + K.t(XJ(p.m), 34, `promedio ${p.m}`, 's to')
        + llave(K, XJ(v.a), XJ(p.m), 64, N(p.m - v.a)) + llave(K, XJ(p.m), XJ(v.b), 64, N(v.b - p.m))
        + K.t(330, 20, `varianza ${N(((v.b - v.a) / 2) ** 2)}`, 's ta', 'end'));
    },
    aviso: (v, p) => (v.a + v.b !== 2 * p.m ? `Con ${v.a} y ${v.b} el promedio no es ${p.m}: deben quedar a la misma distancia de él.` : `Cada salto quedó a ${p.m - v.a} del promedio: su cuadrado es ${(p.m - v.a) ** 2}, no ${p.v}. La distancia es la raíz de la varianza.`),
    bien: (v, p) => `Cada salto queda a ${Math.sqrt(p.v)} m del promedio: ${Math.sqrt(p.v)} al cuadrado es ${p.v}, la varianza.`,
    lee: p => `$\\sqrt{\\text{varianza}} = \\text{distancia al promedio}$`,
  });

  // 7 · Suelta · El arco: se apunta la mira por la regla y, al soltar, la flecha vuela.
  const XA = x => 30 + x * 14;   // de 0 a 20
  XG.suelta('arco-tension', {
    guia: [['drag', 'Arrastra la mira por la regla y suelta: la flecha sale hacia allá.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1500, pie: 'Apunta y suelta: la flecha cae donde dejes la mira.',
    asa: () => ({ min: 0, max: 20, paso: 1, ini: 0, cara: XG.asa.h, en: x => [XA(x), 70], de: px => (px - 30) / 14 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = regla(K, XA, 96, 0, 20, 1, 2) + K.r(XA(0) - 8, 62, XA(20) - XA(0) + 16, 16, 'fc', 8);
      s += (t.d || []).map(a => flecha(K, XA(a), 92, 'lg')).join('');
      s += '<path class="xl lm" d="M14 120 Q40 158 14 196"/>' + K.l(14, 120, 14, 196, 'ls');
      if (!f) return s;
      const q = ease(f), px = K.lerp(18, XA(x), q), py = K.lerp(158, 92, q) - Math.sin(q * Math.PI) * 40;
      return s + flecha(K, px, py) + K.f(f >= 1 ? 1 : 0, K.t(XA(x), 124, N(x), `b ${x === t.r ? 'to' : 'tf'}`));
    },
    falla: (t, x) => `Cayó en ${x}. ${t.f}`,
    cuenta: t => `$${t.c}$`,
  });

  // ============================================================================ lección 2 · la planta de control de calidad
  const X20 = v => 30 + v * 14;   // de 0 a 20

  // 1 · Ensayo · La caja que cae: se ponen los tres cortes y, al lanzar, los datos caen de la tolva a la regla.
  const FC = { q1: 184, me: 208, q3: 232 };
  XG.ensayo('caja-que-cae', {
    guia: [['drag', 'Pon los tres cortes de la caja en sus rieles y toca ▶: los datos caen y se cuentan por tramo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon los tres cortes de la caja y suelta los datos.', alto: () => 250, ms: 2600, lanza: () => [314, 36],
    ini: () => ({ q1: 0, me: 10, q3: 20 }),
    asas: () => ['q1', 'me', 'q3'].map(k => ({ k, min: 0, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X20(v[k]), FC[k]], de: x => (x - 30) / 14, limita: v => v.q1 <= v.me && v.me <= v.q3 })),
    logra: (v, p) => { const c = cinco(p.d); return v.q1 === c[1] && v.me === c[2] && v.q3 === c[3]; },
    resultado: (v, p) => { const s = ord(p.d), deb = s.filter(x => x < v.q1).length, arr = s.filter(x => x > v.q3).length; return `Debajo de tu primer corte cayeron ${deb} datos y encima del último, ${arr}, de ${s.length}.`; },
    sol: p => { const c = cinco(p.d); return { q1: c[1], me: c[2], q3: c[3] }; },
    texto: p => { const c = cinco(p.d); return `${c[1]}, ${c[2]} y ${c[3]}`; },
    aviso: (v, p) => `Ordena los ${p.d.length} datos: la mediana es el del medio; el primer corte, el medio de la mitad de abajo, y el último, el de la mitad de arriba.`,
    bien: (v, p) => { const c = cinco(p.d); return `Mediana ${c[2]}; la mitad de abajo tiene su medio en ${c[1]} y la de arriba, en ${c[3]}: cada tramo guarda una cuarta parte.`; },
    lee: (v, p) => `$${ord(p.d).join(',\\ ')}$`,
    dib(v, K, p, t, mem) {
      const s0 = ord(p.d), vistos = {};
      let s = regla(K, X20, 124, 0, 20, 1, 2) + K.r(26, 14, 268, 44, 'fz', 8) + K.p([[120, 58], [200, 58], [170, 72], [150, 72]], 'fz');
      mem.rastros.forEach(r => { s += K.f(0.4, `<g class="rastro">${K.r(X20(r.v.q1), 140, X20(r.v.q3) - X20(r.v.q1), 18, 'fa', 2)}${K.l(X20(r.v.me), 140, X20(r.v.me), 158, 'la')}</g>`); });
      s += K.r(X20(v.q1), 140, X20(v.q3) - X20(v.q1), 18, 'fa', 2) + K.l(X20(v.me), 140, X20(v.me), 158, 'la gr');
      ['q1', 'me', 'q3'].forEach(k => { s += K.t(12, FC[k] + 4, k === 'me' ? 'Me' : k.toUpperCase(), 's tm', 'start') + K.l(X20(0), FC[k], X20(20), FC[k], 'ls d'); });
      p.d.forEach((d, i) => {
        const n = vistos[d] = (vistos[d] || 0) + 1, q = t > 0 ? ease(t * 1.8 - i * 0.07) : 0;
        const x = K.lerp(44 + i * 24, X20(d), q), y = K.lerp(36, 112 - (n - 1) * 13, q);
        s += K.c(x, y, 8, q >= 1 ? 'fA' : 'fg') + (q < 1 ? K.t(x, y + 4, d, 's') : '');
      });
      if (t >= 0.9) {
        const z = [0, v.q1, v.me, v.q3, 20];
        for (let i = 0; i < 4; i++) { const n = s0.filter(x => (i === 0 ? x < v.q1 : i === 3 ? x > v.q3 : x > z[i] && x < z[i + 1])).length; s += K.t((X20(z[i]) + X20(z[i + 1])) / 2, 172, n, 's ta'); }
      }
      return s;
    },
  });

  // 2 · Ensayo · Las compuertas: el lote pasa por dos compuertas; lo pequeño va a reproceso y lo grande, a rechazo.
  const YP = g => 130 - (g - 36) * 3.5;
  const CSOL = p => { const s = ord(p.d), n = s.length; return { lo: s[n * p.bajo / 100], hi: s[n * p.alto / 100] }; };
  XG.ensayo('percentil-compuerta', {
    guia: [['drag', 'Sube o baja las dos compuertas por la derecha y toca ▶: cada pieza cae en su caja.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta las dos compuertas y deja pasar el lote.', alto: () => 236, ms: 2600, vive: true, lanza: () => [314, 212],
    ini: () => ({ lo: 40, hi: 64 }),
    asas: () => [
      { k: 'lo', min: 40, max: 64, paso: 1, cara: XG.asa.v, en: v => [296, YP(v.lo)], de: (x, y) => 36 + (130 - y) / 3.5, limita: v => v.lo <= v.hi },
      { k: 'hi', min: 40, max: 64, paso: 1, cara: XG.asa.v, en: v => [322, YP(v.hi)], de: (x, y) => 36 + (130 - y) / 3.5, limita: v => v.lo <= v.hi }],
    logra: (v, p) => { const n = p.d.length; return p.d.filter(x => x < v.lo).length === n * p.bajo / 100 && p.d.filter(x => x >= v.hi).length === n * (100 - p.alto) / 100; },
    resultado: (v, p) => `${p.d.filter(x => x < v.lo).length} a reproceso, ${p.d.filter(x => x >= v.lo && x < v.hi).length} pasan y ${p.d.filter(x => x >= v.hi).length} a rechazo.`,
    sol: CSOL,
    texto: p => { const s = CSOL(p); return `compuertas en ${s.lo} y ${s.hi} mm`; },
    aviso: (v, p) => `De ${p.d.length} piezas, el ${p.bajo} % son ${p.d.length * p.bajo / 100} y el ${100 - p.alto} % de arriba son ${p.d.length * (100 - p.alto) / 100}: cuenta las barras bajo cada compuerta.`,
    bien: (v, p) => `Por debajo del percentil ${p.bajo} quedan ${p.d.length * p.bajo / 100} piezas y desde el percentil ${p.alto} hay ${p.d.length * (100 - p.alto) / 100}: el percentil cuenta lo que queda por debajo.`,
    dib(v, K, p, t, mem) {
      const caja = x => (x < v.lo ? 0 : x < v.hi ? 1 : 2), pila = [0, 0, 0], bx = [22, 112, 202];
      let s = K.l(18, 130, 290, 130, 'lm gr') + K.t(270, 146, 'altura en mm', 's tm', 'end');
      ['reproceso', 'pasan', 'rechazo'].forEach((et, i) => { s += K.pl([[bx[i], 168], [bx[i], 224], [bx[i] + 78, 224], [bx[i] + 78, 168]], 'lm') + K.t(bx[i] + 39, 162, et, 's tm'); });
      mem.rastros.forEach(r => { s += K.f(0.45, `<g class="rastro">${K.l(18, YP(r.v.lo), 290, YP(r.v.lo), 'lo')}${K.l(18, YP(r.v.hi), 290, YP(r.v.hi), 'lf')}</g>`); });
      p.d.forEach((x, i) => {
        const h = (x - 36) * 3.5, q = t > 0 ? ease(t * 1.8 - i * 0.04) : 0, c = caja(x), k = pila[c]++;
        const px = K.lerp(22 + i * 13.5, bx[c] + 4 + (k % 7) * 10.5, q), py = K.lerp(130, 220 - Math.floor(k / 7) * 10, q), hh = K.lerp(h, 8, q);
        s += K.r(px, py - hh, 9, hh, q >= 1 ? ['fo', 'fa', 'ff'][c] : 'fg', 2);
      });
      if (!t) s += K.l(18, YP(v.lo), 296, YP(v.lo), 'lo gr') + K.l(18, YP(v.hi), 322, YP(v.hi), 'lf gr');
      return s;
    },
  });

  // 3 · Tacto · Reconstruye los datos: la caja ya está; faltan dos datos de los siete.
  XG.tacto('caja-reconstruye', {
    guia: [['drag', 'Arrastra los dos datos que faltan por la regla.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0, b: 20 }), alto: () => 220, pie: 'Arrastra los dos datos que faltan.', ms: 1600,
    asas: () => [
      { k: 'a', min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X20(v.a), 120], de: x => (x - 30) / 14 },
      { k: 'b', min: 10, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X20(v.b), 150], de: x => (x - 30) / 14 }],
    ok: (v, p) => cinco([...p.d, v.a, v.b]).every((q, i) => q === p.caja[i]),
    sol: p => ({ a: p.sol[0], b: p.sol[1] }), texto: p => `${p.sol[0]} y ${p.sol[1]}`,
    dib(v, K, p, f) {
      const c = p.caja, mia = cinco([...p.d, v.a, v.b]);
      let s = K.t(170, 18, 'la caja del informe', 's tm') + K.l(X20(c[0]), 44, X20(c[4]), 44, 'lg') + K.r(X20(c[1]), 30, X20(c[3]) - X20(c[1]), 28, 'fg', 2) + K.l(X20(c[2]), 30, X20(c[2]), 58, 'lg gr');
      s += c.map(q => K.t(X20(q), 74, q, 's tg')).join('') + regla(K, X20, 174, 0, 20, 1, 2);
      s += p.d.map(d => K.c(X20(d), 135, 7, 'fz')).join('');
      s += K.l(X20(0), 120, X20(10), 120, 'ls d') + K.l(X20(10), 150, X20(20), 150, 'ls d');
      return s + K.f(f, K.l(X20(mia[0]), 204, X20(mia[4]), 204, 'la') + K.r(X20(mia[1]), 194, X20(mia[3]) - X20(mia[1]), 20, 'fa', 2) + K.l(X20(mia[2]), 194, X20(mia[2]), 214, 'la gr') + K.t(12, 208, 'tuya', 's ta', 'start'));
    },
    aviso: (v, p) => { const m = cinco([...p.d, v.a, v.b]); return `Con esos datos la caja sería ${m.join(', ')}. Ordena los siete: el segundo es el primer cuartil y el sexto, el tercero.`; },
    bien: (v, p) => `En orden: ${ord([...p.d, v.a, v.b]).join(', ')}. El segundo, el cuarto y el sexto son los cortes de la caja.`,
  });

  // 4 · Tacto · Dos turnos: la caja de B con la mitad central el doble de pareja y el mismo primer cuartil.
  const X60 = v => 30 + v * 4.6;   // de 0 a 60
  XG.tacto('turnos-cajas', {
    guia: [['drag', 'Arrastra los dos bordes de la caja del turno B.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ q1: p.b[1], q3: p.b[1] }), alto: () => 196, pie: 'Arrastra los bordes de la caja de B.',
    asas: p => [
      { k: 'q1', min: p.b[0], max: p.b[1], paso: 2, teclaH: true, cara: XG.asa.h, en: v => [X60(v.q1), 126], de: x => (x - 30) / 4.6 },
      { k: 'q3', min: p.b[1], max: p.b[2], paso: 2, teclaH: true, cara: XG.asa.h, en: v => [X60(v.q3), 126], de: x => (x - 30) / 4.6 }],
    ok: (v, p) => v.q1 === p.a[1] && (v.q3 - v.q1) * 2 === p.a[3] - p.a[1],
    sol: p => ({ q1: p.a[1], q3: p.a[1] + (p.a[3] - p.a[1]) / 2 }), texto: p => `de ${p.a[1]} a ${p.a[1] + (p.a[3] - p.a[1]) / 2}`,
    dib(v, K, p, f) {
      const a = p.a;
      let s = regla(K, X60, 170, 0, 60, 5, 2) + K.t(12, 56, 'A', 'b tg', 'start') + K.t(12, 132, 'B', 'b ta', 'start');
      s += K.l(X60(a[0]), 50, X60(a[4]), 50, 'lg') + K.r(X60(a[1]), 36, X60(a[3]) - X60(a[1]), 28, 'fg', 2) + K.l(X60(a[2]), 36, X60(a[2]), 64, 'lg gr') + a.map(q => K.t(X60(q), 80, q, 's tg')).join('');
      s += K.l(X60(p.b[0]), 126, X60(v.q1), 126, 'la') + K.l(X60(v.q3), 126, X60(p.b[2]), 126, 'la') + K.r(X60(v.q1), 112, X60(v.q3) - X60(v.q1), 28, 'fa', 2) + K.l(X60(p.b[1]), 106, X60(p.b[1]), 146, 'la gr');
      return s + K.f(f, llave(K, X60(a[1]), X60(a[3]), 24, `caja ${a[3] - a[1]}`, 'tg') + llave(K, X60(v.q1), X60(v.q3), 100, `caja ${v.q3 - v.q1}`));
    },
    aviso: (v, p) => (v.q1 !== p.a[1] ? `El 25 % más rápido de B termina en ${v.q1}; el de A termina en el primer borde de su caja.` : `La caja de B mide ${v.q3 - v.q1} y la de A, ${p.a[3] - p.a[1]}: «el doble de pareja» es la mitad de largo.`),
    bien: () => 'B empieza su caja donde A (el 25 % más rápido, igual) y mide la mitad: su mitad central es el doble de pareja.',
  });

  // 5 · Tacto · La pieza pesada: el promedio se va tras ella; la mediana no se mueve.
  const X40 = v => 30 + v * 7.2;   // de 0 a 40
  const PSOL = p => { const n = p.d.length + 1, me = ord(p.d)[Math.floor(n / 2)]; return { x: (me + p.dif) * n - suma(p.d) }; };
  XG.tacto('mediana-terca', {
    guia: [['drag', 'Arrastra la pieza pesada por la regla.', { tile: '●', slot: 'ahí' }]],
    ini: p => ({ x: Math.max(...p.d) }), alto: () => 190, pie: 'Arrastra la pieza con defecto hasta su peso.',
    asas: p => [{ k: 'x', min: Math.max(...p.d), max: 40, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [X40(v.x), 96], de: x => (x - 30) / 7.2 }],
    ok: (v, p) => casi(media([...p.d, v.x]) - med([...p.d, v.x]), p.dif),
    sol: PSOL, texto: p => `${PSOL(p).x} g`,
    dib(v, K, p, f) {
      const todo = [...p.d, v.x], m = media(todo), me = med(todo);
      let s = regla(K, X40, 130, 0, 40, 2, 5) + K.l(X40(0), 112, X40(40), 112, 'ls');
      s += ord(p.d).map((d, i) => K.r(X40(d) - 6, 100 - (i % 2) * 14, 12, 12, 'fz', 2)).join('') + K.r(X40(v.x) - 7, 86, 14, 20, 'ff', 2);
      return s + K.f(f, K.l(X40(me), 40, X40(me), 116, 'lg gr') + K.t(X40(me), 34, `mediana ${N(me)}`, 's tg', 'end') + K.l(X40(m), 52, X40(m), 116, 'la gr') + K.t(X40(m) + 4, 52, `promedio ${N(m)}`, 's ta', 'start'));
    },
    aviso: (v, p) => { const t = [...p.d, v.x]; return `Así el promedio es ${N(media(t))} y la mediana, ${N(med(t))}: la diferencia es ${N(media(t) - med(t))}. La pieza pesada mueve el promedio, no la mediana.`; },
    bien: (v, p) => { const t = [...p.d, v.x]; return `Las siete suman ${suma(t)}: promedio ${N(media(t))}. La mediana sigue en ${N(med(t))}: un dato extremo no la mueve.`; },
    lee: (v, p) => `$\\dfrac{${suma(p.d)} + ${v.x}}{${p.d.length + 1}}$`,
  });

  // 6 · Tacto · Dos filas: el mismo percentil en dos grupos de distinto tamaño.
  XG.tacto('percentil-dos-filas', {
    guia: [['drag', 'Arrastra la marca de cada fila: las piezas de la izquierda quedan por debajo.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 0, b: 0 }), alto: () => 200, pie: 'Arrastra la marca de cada fila.',
    asas: p => [
      { k: 'a', min: 0, max: p.na, paso: 1, teclaH: true, cara: XG.asa.v, en: v => [24 + v.a * 290 / p.na, 74], de: x => (x - 24) / 290 * p.na },
      { k: 'b', min: 0, max: p.nb, paso: 1, teclaH: true, cara: XG.asa.v, en: v => [24 + v.b * 290 / p.nb, 154], de: x => (x - 24) / 290 * p.nb }],
    ok: (v, p) => v.a === p.na * p.pc / 100 && v.b === p.nb * p.pc / 100,
    sol: p => ({ a: p.na * p.pc / 100, b: p.nb * p.pc / 100 }), texto: p => `${p.na * p.pc / 100} y ${p.nb * p.pc / 100} por debajo`,
    dib(v, K, p, f) {
      const fila = (n, y, k) => Array.from({ length: n }, (_, i) => K.r(24 + i * 290 / n + 0.6, y - 12, 290 / n - 1.2, 24, i < k ? 'fa' : 'fc', 1)).join('');
      const s = K.t(24, 42, `turno de la mañana: ${p.na} piezas`, 's tm', 'start') + fila(p.na, 74, v.a) + K.t(24, 122, `turno de la tarde: ${p.nb} piezas`, 's tm', 'start') + fila(p.nb, 154, v.b);
      return s + K.f(f, K.t(316, 104, `${N(v.a / p.na * 100)} %`, 's ta', 'end') + K.t(316, 186, `${N(v.b / p.nb * 100)} %`, 's ta', 'end'));
    },
    aviso: (v, p) => `Dejaste ${v.a} de ${p.na} y ${v.b} de ${p.nb} por debajo. El percentil no cuenta piezas: es el porcentaje de cada fila.`,
    bien: (v, p) => `El percentil ${p.pc} deja el ${p.pc} % por debajo: ${v.a} de ${p.na} y ${v.b} de ${p.nb}.`,
  });

  // 7 · Suelta · La grúa de bodega: se sube la carga por la escala y, al soltar, va a su estante.
  XG.suelta('grua-percentil', {
    guia: [['drag', 'Sube la carga por la escala y suelta: la grúa la deja en ese estante.', { tile: '●', slot: 'ahí' }]],
    alto: 220, ms: 1500, pie: 'Sube la carga y suéltala.',
    asa: t => ({ min: 0, max: t.max, paso: t.paso, ini: 0, cara: XG.asa.v, en: x => [110, 196 - x / t.max * 160], de: (px, py) => (196 - py) / 160 * t.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const Y = q => 196 - q / t.max * 160;
      let s = K.l(150, 24, 150, 200, 'lm gr') + K.l(60, 24, 320, 24, 'lm gr');
      for (let k = 0; k <= 10; k++) { const q = t.max * k / 10; s += K.l(146, Y(q), 156, Y(q), 'lm') + (k % 2 ? '' : K.t(162, Y(q) + 4, N(q), 's tm', 'start')); }
      for (let k = 1; k <= 4; k++) s += K.l(236, 196 - k * 40, 330, 196 - k * 40, 'ls');
      const q = f ? ease(f) : 0, cx = K.lerp(110, 280, q);
      s += K.l(cx, 24, cx, Y(x) - 14, 'lm') + K.r(cx - 16, Y(x) - 14, 32, 22, 'fg', 3);
      return s + K.f(f >= 1 ? 1 : 0, K.t(280, Y(x) - 20, N(x), `b ${x === t.r ? 'to' : 'tf'}`));
    },
    falla: (t, x) => `Quedó en ${N(x)}. ${t.f}`,
    cuenta: t => `$${t.c}$`,
  });

  // ================================================================================ lección 3 · el estadio de entrenamiento
  const PX = x => 40 + x * 26, PY = y => 196 - y * 16;   // plano de 0 a 10 por 0 a 10
  const plano = (K, ex, ey) => {
    let s = '';
    for (let i = 0; i <= 10; i++) s += K.l(PX(i), PY(0), PX(i), PY(10), i ? 'lr' : 'lm') + K.l(PX(0), PY(i), PX(10), PY(i), i ? 'lr' : 'lm');
    for (let i = 0; i <= 10; i += 2) s += K.t(PX(i), PY(0) + 15, i, 's tm') + (i ? K.t(PX(0) - 6, PY(i) + 4, i, 's tm', 'end') : '');
    return s + K.t(PX(10), PY(0) + 30, ex, 's tm', 'end') + K.t(PX(0) - 4, PY(10) - 8, ey, 's tm', 'start');
  };
  const ajuste = pts => { const mx = media(pts.map(q => q[0])), my = media(pts.map(q => q[1])); let xy = 0, xx = 0; pts.forEach(([x, y]) => { xy += (x - mx) * (y - my); xx += (x - mx) ** 2; }); const m = xx ? xy / xx : 0; return { m, b: my - m * mx }; };
  const rectaEn = (K, m, b, cls) => K.l(PX(0), PY(lim(b, -1, 11)), PX(10), PY(lim(b + 10 * m, -1, 11)), cls);
  const aguja = (K, x, y, r) => {   // medidor de r, de −1 a 1
    const [a, b] = K.at(x, y, 24, 180 - (r + 1) * 90);
    return K.r(x - 38, y - 44, 76, 58, 'fc', 8) + K.arc(x, y, 28, 0, 180, 'lm') + K.t(x - 30, y + 12, '−1', 's tm') + K.t(x + 30, y + 12, '1', 's tm') + K.t(x, y - 32, '0', 's tm') + K.l(x, y, a, b, 'lf gr') + K.c(x, y, 3, 'fF');
  };

  // 1 · Ensayo · El punto rebelde: se mueve un solo punto y se mira qué le pasa a la correlación.
  XG.ensayo('punto-rebelde', {
    guia: [['drag', 'Arrastra el punto de la manija por el plano y toca ▶: el medidor responde.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve el punto rebelde y mira qué le pasa a la correlación.', alto: () => 236, ms: 2000, lanza: () => [318, 214],
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [{ k: ['x', 'y'], min: [0, 0], max: [10, 10], paso: [1, 1], r: 12, cara: XG.asa.xy, en: v => [PX(v.x), PY(v.y)], de: (x, y) => [(x - 40) / 26, (196 - y) / 16] }],
    logra: (v, p) => { const r = corr([...p.pts, [v.x, v.y]]); return r > p.de && r < p.a; },
    resultado: (v, p) => `Con el punto en (${v.x}, ${v.y}), la correlación quedó en ${N(corr([...p.pts, [v.x, v.y]]))}.`,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `una correlación entre ${p.de} y ${p.a}`,
    aviso: (v, p) => `Un punto lejos de la tendencia la debilita más cuanto más lejos queda, sobre todo en un extremo de la nube. Debe quedar entre ${p.de} y ${p.a}: positiva, pero débil.`,
    bien: (v, p) => `Un solo punto lejos de la nube bajó la correlación a ${N(corr([...p.pts, [v.x, v.y]]))}: los atípicos pesan mucho, y la nube sigue subiendo.`,
    dib(v, K, p, t, mem) {
      const antes = ajuste([...p.pts, p.ini]), luego = ajuste([...p.pts, [v.x, v.y]]), q = t > 0 ? ease(t) : 0;
      let s = plano(K, 'semanas de trote', 'km/h');
      s += p.pts.map(([x, y]) => K.c(PX(x), PY(y), 5, 'fA')).join('');
      mem.rastros.forEach(r => { s += K.f(0.45, `<g class="rastro">${K.c(PX(r.v.x), PY(r.v.y), 5, 'fF')}${K.t(PX(r.v.x) + 8, PY(r.v.y) - 6, N(corr([...p.pts, [r.v.x, r.v.y]])), 's tf', 'start')}</g>`); });
      if (t > 0) s += rectaEn(K, K.lerp(antes.m, luego.m, q), K.lerp(antes.b, luego.b, q), 'lg gr') + K.c(PX(v.x), PY(v.y), 7, 'fF') + K.f(q, aguja(K, 290, 100, K.lerp(corr([...p.pts, p.ini]), corr([...p.pts, [v.x, v.y]]), q)));
      else s += K.c(PX(v.x), PY(v.y), 7, 'fF');
      return s;
    },
  });

  // 2 · Tacto · El experimento: la temperatura de un día con los helados del otro. Los ahogados solo siguen al calor.
  const RT = { a: 92, w: 170 };
  XG.tacto('experimento-playa', {
    guia: [['drag', 'Mueve el termómetro y la nevera de helados del día de prueba.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ T: 20, H: 0 }), alto: () => 236, pie: 'Arma el día de prueba con sus dos palancas.', ms: 1800, vive: true,
    asas: () => [
      { k: 'T', min: 20, max: 36, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [RT.a + (v.T - 20) / 16 * RT.w, 190], de: x => 20 + (x - RT.a) / RT.w * 16 },
      { k: 'H', min: 0, max: 400, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [RT.a + v.H / 400 * RT.w, 220], de: x => (x - RT.a) / RT.w * 400 }],
    ok: (v, p) => v.T === p.A[0] && v.H === p.B[1],
    sol: p => ({ T: p.A[0], H: p.B[1] }), texto: p => `${p.A[0]} °C con ${p.B[1]} helados`,
    vivo: () => 'Los bañistas en problemas dependen de lo que pongas',
    dib(v, K, p, f, mem) {
      const ola = Math.sin((mem.reloj || 0) * 1.6) * 3, ah = d => Math.round((d - 20) / 2);
      let s = K.r(0, 112 + ola, 340, 44, 'fa sn', 0) + K.r(0, 150, 340, 16, 'fg sn', 0);
      [['A', p.A, 14], ['B', p.B, 112]].forEach(([n, [t, h], x]) => { s += K.r(x, 14, 92, 60, 'fc', 6) + K.t(x + 46, 30, `día ${n}`, 's tm') + K.t(x + 46, 47, `${t} °C · ${h} helados`, 's') + K.t(x + 46, 64, `${ah(t)} en problemas`, 's tf'); });
      s += K.r(214, 14, 112, 60, 'fz', 6) + K.t(270, 30, 'día de prueba', 's');
      for (let i = 0; i < ah(v.T); i++) s += K.c(24 + i * 20, 128 + ola + (i % 2) * 5, 5, 'fF');
      for (let i = 0; i < v.H / 50; i++) s += K.r(220 + (i % 4) * 26, 140 - Math.floor(i / 4) * 14, 18, 10, 'fc', 3);
      s += K.t(12, 194, 'calor', 's tm', 'start') + K.l(RT.a, 190, RT.a + RT.w, 190, 'lm gr') + K.t(RT.a + RT.w + 12, 194, `${v.T} °C`, 's ta', 'start');
      s += K.t(12, 224, 'helados', 's tm', 'start') + K.l(RT.a, 220, RT.a + RT.w, 220, 'lm gr') + K.t(RT.a + RT.w + 12, 224, `${v.H}`, 's ta', 'start');
      return s + K.f(f, K.t(270, 50, `${ah(v.T)} en problemas`, 's tf') + K.t(270, 66, 'como el día A', 's to'));
    },
    aviso: (v, p) => (v.T !== p.A[0] ? 'Si cambias la temperatura ya no se sabe qué movió a los bañistas: deja el calor del día A.' : 'Ahora cambia solo los helados: pon los del día B.'),
    bien: () => 'Con el calor del día A y los helados del día B hay tantos en problemas como el día A: los helados no los causaban, el calor movía a los dos.',
  });

  // 3 · Tacto · La correlación perfecta: los dos últimos puntos en la misma línea que los demás.
  const PSOL3 = p => { const { m, b } = ajuste(p.pts); return { a: m * p.xs[0] + b, b: m * p.xs[1] + b }; };
  XG.tacto('nube-perfecta', {
    guia: [['drag', 'Sube o baja los dos últimos puntos de la nube.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 5, b: 5 }), alto: () => 236, pie: 'Mueve los dos últimos puntos.',
    asas: p => [
      { k: 'a', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(p.xs[0]), PY(v.a)], de: (x, y) => (196 - y) / 16 },
      { k: 'b', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(p.xs[1]), PY(v.b)], de: (x, y) => (196 - y) / 16 }],
    ok: (v, p) => casi(corr([...p.pts, [p.xs[0], v.a], [p.xs[1], v.b]]), p.r),
    sol: PSOL3, texto: p => { const s = PSOL3(p); return `(${p.xs[0]}, ${s.a}) y (${p.xs[1]}, ${s.b})`; },
    dib(v, K, p, f) {
      const todo = [...p.pts, [p.xs[0], v.a], [p.xs[1], v.b]], aj = ajuste(todo);
      let s = plano(K, 'minutos de calentamiento', 'molestias');
      s += p.pts.map(([x, y]) => K.c(PX(x), PY(y), 5, 'fA')).join('');
      return s + K.f(f, rectaEn(K, aj.m, aj.b, 'lg d') + aguja(K, 290, 70, corr(todo)) + K.t(290, 102, `r = ${N(corr(todo))}`, 's ta'));
    },
    aviso: (v, p) => `Así la correlación es ${N(corr([...p.pts, [p.xs[0], v.a], [p.xs[1], v.b]]))}. Para −1 todos los puntos deben quedar en una sola recta que baja.`,
    bien: () => 'Todos en una recta que baja: correlación −1, la más fuerte posible en sentido negativo.',
  });

  // 4 · Ensayo · La recta del entrenador: debe pasar por el punto de los promedios y subir como se pide.
  const RSOL = p => { const mx = media(p.pts.map(q => q[0])), my = media(p.pts.map(q => q[1])); return { a: my - p.m * mx, b: my + p.m * (10 - mx) }; };
  XG.ensayo('recta-entrenador', {
    guia: [['drag', 'Arrastra los dos extremos de la recta y toca ▶: se miden los errores de cada atleta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ajusta la recta de tendencia por sus dos extremos y pruébala.', alto: () => 240, ms: 2200, lanza: () => [318, 218],
    ini: () => ({ a: 5, b: 5 }),
    asas: () => [
      { k: 'a', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(0), PY(v.a)], de: (x, y) => (196 - y) / 16 },
      { k: 'b', min: 0, max: 10, paso: 1, cara: XG.asa.v, en: v => [PX(10), PY(v.b)], de: (x, y) => (196 - y) / 16 }],
    logra: (v, p) => { const mx = media(p.pts.map(q => q[0])), my = media(p.pts.map(q => q[1])); return casi(v.a + (v.b - v.a) * mx / 10, my) && Math.abs((v.b - v.a) / 10 - p.m) <= 0.05; },
    resultado: (v, p) => { const mx = media(p.pts.map(q => q[0])), y = v.a + (v.b - v.a) * mx / 10; return `En x = ${N(mx)} tu recta vale ${N(y)} y sube ${N((v.b - v.a) / 10)} por cada hora.`; },
    sol: RSOL, texto: p => { const s = RSOL(p); return `de (0, ${N(s.a)}) a (10, ${N(s.b)})`; },
    aviso: (v, p) => `El punto de los promedios es el centro de la nube; desde él la recta sube ${p.m} por cada hora, hacia los dos lados.`,
    bien: (v, p) => `Pasa por el centro de la nube y sube ${p.m} por hora: es la recta de tendencia, con los errores repartidos arriba y abajo.`,
    lee: v => `$y = ${v.a} + ${T((v.b - v.a) / 10)}\\,x$`,
    dib(v, K, p, t, mem) {
      const m = (v.b - v.a) / 10;
      let s = plano(K, 'horas de pesas', 'segundos ganados') + p.pts.map(([x, y]) => K.c(PX(x), PY(y), 5, 'fA')).join('');
      mem.rastros.forEach(r => { s += K.f(0.45, `<g class="rastro">${K.l(PX(0), PY(r.v.a), PX(10), PY(r.v.b), 'lf')}</g>`); });
      s += K.l(PX(0), PY(v.a), PX(10), PY(v.b), 'lg gr');
      if (t > 0) {
        p.pts.forEach(([x, y], i) => { const q = lim(t * 2 - i * 0.12, 0, 1), yr = v.a + m * x; if (q > 0) s += K.l(PX(x), PY(y), PX(x), PY(K.lerp(y, yr, q)), y > yr ? 'lo' : 'lf'); });
        const mx = media(p.pts.map(q => q[0])), my = media(p.pts.map(q => q[1]));
        s += K.f(lim(t * 2 - 1, 0, 1), K.c(PX(mx), PY(my), 7, 'fG') + K.t(PX(mx) + 10, PY(my) + 20, 'promedios', 's tg', 'start'));
      }
      return s;
    },
  });

  // 5 · Tacto · Arma la nube: sentido con la pendiente y fuerza con el desorden.
  const RR = { a: 100, w: 150 };
  const nubeDe = (p, v) => p.xs.map((x, i) => [x, 5 + v.s * 0.5 * (x - 4.5) + v.n * p.e[i]]);
  XG.tacto('fuerza-signo', {
    guia: [['drag', 'Una palanca inclina la nube y la otra la desordena.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ s: 0, n: 0 }), alto: () => 254, pie: 'Inclina y desordena la nube con las dos palancas.',
    asas: () => [
      { k: 's', min: -2, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RR.a + (v.s + 2) / 4 * RR.w, 222], de: x => -2 + (x - RR.a) / RR.w * 4 },
      { k: 'n', min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RR.a + v.n / 3 * RR.w, 244], de: x => (x - RR.a) / RR.w * 3 }],
    ok: (v, p) => { const r = corr(nubeDe(p, v)); return r >= p.de && r <= p.a; },
    sol: p => ({ ...p.sol }), texto: p => `una nube con r entre ${N(p.de)} y ${N(p.a)}`,
    dib(v, K, p, f) {
      const pts = nubeDe(p, v), r = corr(pts);
      let s = plano(K, 'semanas', 'segundos');
      s += pts.map(([x, y]) => K.c(PX(x), PY(lim(y, 0, 10)), 5, 'fA')).join('');
      s += K.t(12, 226, 'inclina', 's tm', 'start') + K.l(RR.a, 222, RR.a + RR.w, 222, 'lm gr') + K.t(12, 248, 'desordena', 's tm', 'start') + K.l(RR.a, 244, RR.a + RR.w, 244, 'lm gr');
      return s + K.f(f, aguja(K, 290, 70, r) + K.t(290, 102, `r = ${N(r)}`, 's ta'));
    },
    aviso: (v, p) => { const r = corr(nubeDe(p, v)); return `Tu nube tiene r = ${N(r)}. ${r >= 0 ? 'No baja: el signo pide que una suba mientras la otra baja.' : r < p.de ? 'Baja, pero demasiado en línea: desordénala más.' : 'Baja muy poco en línea: inclínala más o desordénala menos.'}`; },
    bien: (v, p) => `r = ${N(corr(nubeDe(p, v)))}: la inclinación da el signo y el desorden le quita fuerza.`,
  });

  // 6 · Tacto · Predecir dentro y fuera de los datos: con la misma recta, a una edad medida y a una lejana.
  const YE = h => 200 - (h - 80) * 0.85, XE = e => 60 + e * 8;
  XG.tacto('extrapola-estatura', {
    guia: [['drag', 'Sube o baja las dos marcas de estatura.', { tile: '●', slot: 'ahí' }]],
    ini: () => ({ a: 80, b: 80 }), alto: () => 236, pie: 'Pon las dos estaturas que da la recta.', ms: 1700,
    asas: p => [
      { k: 'a', min: 80, max: 280, paso: 4, cara: XG.asa.v, en: v => [XE(p.x1), YE(v.a)], de: (x, y) => 80 + (200 - y) / 0.85 },
      { k: 'b', min: 80, max: 280, paso: 4, cara: XG.asa.v, en: v => [XE(p.x2), YE(v.b)], de: (x, y) => 80 + (200 - y) / 0.85 }],
    ok: (v, p) => v.a === p.b + p.m * p.x1 && v.b === p.b + p.m * p.x2,
    sol: p => ({ a: p.b + p.m * p.x1, b: p.b + p.m * p.x2 }), texto: p => `${p.b + p.m * p.x1} cm y ${p.b + p.m * p.x2} cm`,
    dib(v, K, p, f) {
      let s = K.l(XE(0), 200, XE(32), 200, 'lm') + K.l(XE(0), 200, XE(0), YE(285), 'lm');
      for (let e = 0; e <= 30; e += 5) s += K.t(XE(e), 216, e, 's tm');
      for (let h = 120; h <= 280; h += 40) s += K.l(XE(0) - 3, YE(h), XE(32), YE(h), 'lr') + K.t(XE(0) - 6, YE(h) + 4, h, 's tm', 'end');
      s += K.t(XE(32), 230, 'años', 's tm', 'end') + K.r(XE(p.d[0][0]) - 4, 26, XE(p.d.at(-1)[0]) - XE(p.d[0][0]) + 8, 174, 'fo d', 4) + K.t((XE(p.d[0][0]) + XE(p.d.at(-1)[0])) / 2, 20, 'medidos', 's to');
      s += p.d.map(([e, h]) => K.c(XE(e), YE(h), 4.5, 'fA')).join('') + K.l(XE(p.x1), 200, XE(p.x1), YE(285), 'ls d') + K.l(XE(p.x2), 200, XE(p.x2), YE(285), 'ls d');
      return s + K.f(f, K.l(XE(0), YE(p.b), XE(31), YE(p.b + p.m * 31), 'lg d') + K.t(XE(p.x2) - 12, YE(v.b) + 4, `${v.b} cm: ¡nadie mide eso!`, 's tf', 'end'));
    },
    aviso: (v, p) => `La recta empieza en ${p.b} y sube ${p.m} cm por año; úsala igual en las dos edades, aunque una quede fuera de los datos.`,
    bien: (v, p) => `Dentro de los datos, ${v.a} cm es razonable. A los ${p.x2} años da ${v.b} cm: la recta solo vale donde se midió.`,
    lee: (v, p) => `$${p.b} + ${p.m} \\cdot ${p.x2} = ${p.b + p.m * p.x2}$`,
  });

  // 7 · Suelta · La pista: el atleta corre hasta la marca que se deja al soltar.
  XG.suelta('sprint-tendencia', {
    guia: [['drag', 'Arrastra la marca por la pista y suelta: el atleta corre hasta allí.', { tile: '●', slot: 'ahí' }]],
    alto: 190, ms: 1600, pie: 'Deja la marca y suelta: el atleta corre.',
    asa: t => ({ min: 0, max: t.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [30 + x / t.max * 290, 90], de: px => (px - 30) / 290 * t.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      const X = q => 30 + q / t.max * 290;
      let s = K.r(20, 60, 310, 60, 'fz', 10) + K.l(20, 90, 330, 90, 'ls d');
      for (let k = 0; k <= 10; k++) { const q = t.max * k / 10; s += K.l(X(q), 124, X(q), 130, 'lm') + (k % 2 ? '' : K.t(X(q), 146, N(q), 's tm')); }
      const q = f ? ease(f) : 0, cx = K.lerp(X(0), X(x), q), paso = Math.sin(q * 30) * 4;
      s += K.c(cx, 70, 5, 'fA') + K.l(cx, 75, cx, 92, 'la gr') + K.l(cx, 92, cx - 5 + paso, 108, 'la') + K.l(cx, 92, cx + 5 - paso, 108, 'la') + K.l(cx, 82, cx + 7, 88 - paso, 'la');
      return s + K.f(f >= 1 ? 1 : 0, K.t(X(x), 172, N(x), `b ${x === t.r ? 'to' : 'tf'}`));
    },
    falla: (t, x) => `Llegó a ${N(x)}. ${t.f}`,
    cuenta: t => `$${t.c}$`,
  });

  return { N, media, desv, rango, med, cinco, corr, ajuste };
})();
;
//#archivo js/games/ma-argumenta.js
// Preicfes · Matemáticas · mundo icf-ma-argumenta: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Es el último mundo de la ruta: cada juego valida un razonamiento con una escena de un mundo anterior (porcentajes, conjuntos,
// rectas, ruletas, parábolas, promedios, primos, áreas, sistemas, urnas, triángulos, desigualdades).
//   1 · ¿Es correcto el razonamiento?  la pizarra del detective: eslabones, hilo rojo y lupa.
//   2 · Contraejemplos                  el tribunal: el abogado afirma un «todos» y se arma el caso que lo tumba.
//   3 · ¿Alcanza la información?        el expediente: datos que se encienden y lo que queda posible.
const MAARG = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const primo = m => { if (m < 2) return false; for (let d = 2; d * d <= m; d++) if (m % d === 0) return false; return true; };
  const menorFactor = m => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return 1; };
  // Lupa de detective, sello y mazo: la ficha del asa con su mango.
  const lupa = (x, y) => `<line class="xl la" x1="${x + 9}" y1="${y + 9}" x2="${x + 19}" y2="${y + 19}" style="stroke-width:5"/>` + XG.asa.v(x, y);
  const sello = (x, y) => `<rect class="xf fF" x="${x - 9}" y="${y - 24}" width="18" height="12" rx="3"/>` + XG.asa.v(x, y);
  const mazo = (x, y) => `<rect class="xf fk" x="${x - 4}" y="${y - 30}" width="8" height="18" rx="2"/><rect class="xf fF" x="${x - 14}" y="${y - 40}" width="28" height="12" rx="3"/>` + XG.asa.h(x, y);
  const llave = (x, y, on) => `<rect class="xf ${on ? 'fo' : 'fn'}" x="${x - (on ? 30 : 10)}" y="${y - 8}" width="40" height="16" rx="8"/>` + XG.asa.h(x, y);

  // ══════════════════════════════════════════════════════════ 1 · ¿Es correcto el razonamiento? (la pizarra del detective)

  // 1.1 · El eslabón falso: una cadena de pasos clavada en la pizarra con hilo rojo. La lupa se lleva al PRIMER paso que no se
  // sostiene y, abajo, la barra del resultado se repara hasta lo que de verdad queda. Dos condiciones a la vez: dónde y cuánto.
  const E1 = { y0: 14, dy: 38, rail: 296, base: 296 };
  const eslY = k => E1.y0 + (k - 1) * E1.dy + 15;   // centro del eslabón k (1…n)
  XG.tacto('lupa-eslabon', {
    guia: [['drag', 'Lleva la lupa al primer paso falso y sube o baja la barra hasta lo que de verdad queda.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la lupa por la pizarra y la barra del resultado.', alto: () => 322, vive: true,
    ini: p => ({ i: 0, r: p.ini }),
    asas: p => [
      { k: 'i', min: 0, max: p.pasos.length, paso: 1, inv: true, cara: lupa, en: v => [E1.rail, v.i ? eslY(v.i) : 194], de: (x, y) => (y > 172 ? 0 : (y - eslY(1)) / E1.dy + 1) },
      { k: 'r', min: p.rmin, max: p.rmax, paso: p.rpaso, cara: XG.asa.v, en: v => [40 + p.barras.length * 80 + 22, E1.base - v.r * 90 / p.rmax], de: (x, y) => (E1.base - y) * p.rmax / 90 },
    ],
    ok: (v, p) => v.i === p.malo && v.r === p.meta, sol: p => ({ i: p.malo, r: p.meta }), texto: p => `el paso ${p.malo} es el primero falso; queda ${p.meta}`,
    vivo: v => (v.i ? `Lupa en el paso ${v.i}. Resultado reparado: ${v.r}.` : `Resultado reparado: ${v.r}.`),
    dib(v, K, p, f, mem) {
      const ola = Math.sin((mem.reloj || 0) * 1.6) * 1.4;
      let s = '';
      // El hilo rojo entre las chinchetas (se mece un poco).
      const pins = p.pasos.map((_, k) => [k % 2 ? 236 : 24, E1.y0 + k * E1.dy + 6]);
      s += `<g transform="translate(0 ${K.n(ola)})">` + K.pl(pins, 'lf') + '</g>';
      p.pasos.forEach((t, k) => {
        const y = E1.y0 + k * E1.dy, sel = v.i === k + 1, falso = f > 0 && k + 1 === p.malo;
        s += K.r(14, y, 236, 30, falso ? 'ff' : sel ? 'fo' : 'fc', 5) + K.t(132, y + 19, t, 's') + K.c(pins[k][0], pins[k][1], 4.5, 'fF') + K.t(6, y + 19, k + 1, 's tm', 'start');
        if (sel) s += K.l(250, y + 15, E1.rail - 14, eslY(k + 1), 'lf d');
      });
      s += K.l(E1.rail, eslY(1) - 10, E1.rail, 194, 'lm d') + K.t(E1.rail, 222, 'lupa', 's tm');
      // Las barras: lo que se sabe y la que se repara.
      s += K.l(18, E1.base, 230, E1.base, 'lm');
      p.barras.forEach(([et, val], j) => {
        const x = 40 + j * 80, h = val * 90 / p.rmax;
        s += K.r(x, E1.base - h, 44, h, 'fg', 3) + K.t(x + 22, E1.base - h - 6, N(val), 's tg') + K.t(x + 22, E1.base + 16, et, 's tm');
      });
      const xr = 40 + p.barras.length * 80, hr = v.r * 90 / p.rmax;
      s += K.r(xr, E1.base - hr, 44, hr, 'fa', 3) + K.t(xr + 22, E1.base + 16, 'al final', 's ta');
      s += K.f(f, K.t(xr + 50, E1.base - hr + 4, N(v.r), v.r === p.meta ? 'b to' : 'b tf', 'start'));
      return s + K.f(f, K.t(132, 172, p.real, 's to'));
    },
    aviso: (v, p) => (v.i !== p.malo ? 'Ese no es el primer eslabón falso: rehaz cada cuenta desde el principio y detente en la primera que no da.' : `El eslabón es ese, pero la reparación no: ${p.porque}`),
    bien: (v, p) => p.bien,
    lee: (v, p) => `$\\text{al final: } ${p.meta}$`,
  });

  // 1.2 · Harina en los zapatos: «todo el que estuvo en la cocina tiene harina». Los conjuntos uno dentro del otro; cada
  // sospechoso se lleva a donde lo deja su pista, o a la banca de «no se sabe» si la pista no alcanza.
  const H2 = { x0: 58, dx: 78.67, lanes: [92, 152, 212] };
  const zx = z => H2.x0 + z * H2.dx;
  XG.tacto('harina-cocina', {
    guia: [['drag', 'Lleva a cada sospechoso a la zona donde su pista lo obliga a estar, o a la banca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra a cada sospechoso por su carril.', alto: () => 250,
    ini: p => ({ a: p.ini, b: p.ini, c: p.ini }),
    asas: () => ['a', 'b', 'c'].map((k, j) => ({ k, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [zx(v[k]), H2.lanes[j]], de: x => (x - H2.x0) / H2.dx })),
    ok: (v, p) => ['a', 'b', 'c'].every((k, j) => v[k] === p.sol[j]), sol: p => ({ a: p.sol[0], b: p.sol[1], c: p.sol[2] }),
    texto: p => p.sol.map((z, j) => `${'ABC'[j]}: ${['cocina', 'harina sin cocina', 'afuera', 'no se sabe'][z]}`).join('; '),
    dib(v, K, p, f) {
      let s = K.r(10, 22, 172, 222, 'fg', 10) + K.r(20, 50, 76, 186, 'fa', 8) + K.r(258, 22, 74, 222, 'fn d', 10);
      s += K.t(140, 40, p.grande, 's tg') + K.t(58, 68, p.chico, 's ta') + K.t(215, 40, 'afuera', 's tm') + K.t(295, 40, '¿no se sabe?', 's tm');
      ['a', 'b', 'c'].forEach((k, j) => {
        const y = H2.lanes[j], x = zx(v[k]), bien = v[k] === p.sol[j];
        s += K.l(24, y, 320, y, 'lr d') + K.c(x, y - 30, 6, 'fk') + K.r(x - 7, y - 23, 14, 9, 'fk', 3) + K.t(x + 14, y - 22, 'ABC'[j], 'b', 'start');
        s += K.f(f, K.t(x - 18, y - 26, bien ? '✓' : '✗', bien ? 'b to' : 'b tf'));
      });
      return s;
    },
    aviso: (v, p) => { const j = ['a', 'b', 'c'].findIndex((k, q) => v[k] !== p.sol[q]); return `${'ABC'[j]} no va ahí: ${p.mira[j]}`; },
    bien: (v, p) => p.bien,
  });

  // 1.3 · La coartada del taxi: dos recibos clavados en el plano y una coartada que dice cuánto se cobra al subir y cuánto a
  // los 8 km. Se reparan los dos puntos de la coartada; la recta de verdad solo sale al comprobar.
  const R3 = { ox: 44, oy: 226, ux: 26, uy: 6.4 };
  const rX = x => R3.ox + x * R3.ux, rY = y => R3.oy - y * R3.uy;
  const tarifa = p => { const [[x1, y1], [x2, y2]] = p.q, m = (y2 - y1) / (x2 - x1); return { m, b: y1 - m * x1 }; };
  XG.tacto('recta-coartada', {
    guia: [['drag', 'Sube o baja los dos puntos de la coartada hasta que digan la verdad de los recibos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el punto del cobro al subir y el del final.', alto: () => 258,
    ini: p => ({ b: p.dice[0], y: p.dice[1] }),
    asas: p => [
      { k: 'b', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [rX(0), rY(v.b)], de: (x, y) => (R3.oy - y) / R3.uy },
      { k: 'y', min: 10, max: 30, paso: 1, cara: XG.asa.v, en: v => [rX(p.x), rY(v.y)], de: (x, y) => (R3.oy - y) / R3.uy },
    ],
    ok: (v, p) => { const { m, b } = tarifa(p); return v.b === b && v.y === b + m * p.x; },
    sol: p => { const { m, b } = tarifa(p); return { b, y: b + m * p.x }; },
    texto: p => { const { m, b } = tarifa(p); return `${b} mil al subir y ${b + m * p.x} mil a los ${p.x} km`; },
    vivo: (v, p) => `Coartada reparada: ${v.b} mil al subir; ${v.y} mil a los ${p.x} km.`,
    dib(v, K, p, f) {
      let s = K.l(rX(0), rY(0), rX(10.6), rY(0), 'lm') + K.l(rX(0), rY(0), rX(0), rY(31), 'lm');
      for (let x = 2; x <= 10; x += 2) s += K.l(rX(x), rY(0) - 3, rX(x), rY(0) + 3, 'lm') + K.t(rX(x), rY(0) + 16, x, 's tm');
      for (let y = 6; y <= 30; y += 6) s += K.l(rX(0) - 3, rY(y), rX(10), rY(y), 'lr') + K.t(rX(0) - 8, rY(y) + 4, y, 's tm', 'end');
      s += K.t(rX(10.4), rY(0) - 6, 'km', 's tm', 'end') + K.t(rX(0) - 8, 22, 'mil', 's tm', 'start');
      const { m, b } = tarifa(p);
      s += K.f(f, K.l(rX(0), rY(b), rX(10), rY(b + 10 * m), 'lo'));
      p.q.forEach(([x, y]) => { s += K.c(rX(x), rY(y), 6, 'fF') + K.t(rX(x) + 9, rY(y) + 16, `recibo: ${y} mil`, 's', 'start'); });
      s += K.l(rX(0), rY(v.b), rX(p.x), rY(v.y), 'lf d') + K.t(rX(p.x) + 14, rY(v.y) + 4, `${p.x} km`, 's tm', 'start');
      s += K.r(118, 8, 210, 22, 'fc', 5) + K.t(223, 23, `coartada: ${p.dice[0]} al subir, ${p.dice[1]} a los ${p.x} km`, 's tf');
      return s + K.f(f, K.t(rX(0) + 16, rY(v.b) - 8, N(v.b), v.b === b ? 'b to' : 'b tf', 'start'));
    },
    aviso: (v, p) => { const [[x1, y1], [x2, y2]] = p.q; return `De un recibo al otro hay ${x2 - x1} km y ${y2 - y1} mil más: eso dice cuánto vale cada km. Devuélvete hasta 0 km y avanza hasta ${p.x}.`; },
    bien: (v, p) => { const [[x1, y1], [x2, y2]] = p.q, { m, b } = tarifa(p); return `${y2 - y1} mil en ${x2 - x1} km son ${m} por km: al subir ${y1} − ${x1 * m} = ${b}, y a los ${p.x} km, ${b} + ${p.x * m} = ${b + m * p.x}.`; },
    lee: p => '',
  });

  // 1.4 · La ruleta que engaña: tres sectores rojos y tres azules, «así que salen igual». Se ajusta el ángulo de los rojos para
  // que salgan solo la fracción pedida: lo que cuenta es el ángulo, no cuántos sectores hay.
  const W4 = { cx: 116, cy: 122, R: 92 };
  XG.tacto('ruleta-dicho', {
    guia: [['drag', 'Gira el borde del sector rojo: los tres rojos crecen o se achican juntos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el borde del primer sector rojo.', alto: () => 244, vive: true,
    ini: () => ({ a: 60 }),
    asas: () => [{ k: 'a', min: 15, max: 105, paso: 15, cara: XG.asa.xy, en: v => XPK.at(W4.cx, W4.cy, W4.R, 90 - v.a), de: (x, y) => { let g = Math.atan2(W4.cy - y, x - W4.cx) * 180 / Math.PI; if (g < -100) g += 360; return 90 - g; } }],
    ok: (v, p) => 3 * v.a * p.den === 360 * p.num, sol: p => ({ a: 120 * p.num / p.den }), texto: p => `cada sector rojo de ${120 * p.num / p.den}°`,
    vivo: v => `Cada sector rojo mide ${v.a}°.`,
    dib(v, K, p, f, mem) {
      const { cx, cy, R } = W4, ola = Math.sin((mem.reloj || 0) * 2.2) * 6, ok = 3 * v.a * p.den === 360 * p.num;
      let s = K.c(cx, cy, R, 'fa');
      for (let k = 0; k < 3; k++) s += K.sec(cx, cy, R, 90 - k * 120 - v.a, 90 - k * 120, 'ff');
      for (let k = 0; k < 6; k++) { const g = k % 2 ? 90 - Math.floor(k / 2) * 120 - v.a : 90 - (k / 2) * 120, q = XPK.at(cx, cy, R, g); s += K.l(cx, cy, q[0], q[1], 'lm'); }
      s += K.c(cx, cy, 6, 'fk') + `<g transform="rotate(${K.n(ola)} ${cx} ${cy - R - 4})">` + K.p([[cx, cy - R + 8], [cx - 7, cy - R - 8], [cx + 7, cy - R - 8]], 'fk') + '</g>';
      s += K.r(226, 30, 108, 70, 'fc', 6) + K.t(280, 50, '«3 rojos y', 's') + K.t(280, 66, '3 azules: salen', 's') + K.t(280, 82, 'igual»', 's');
      return s + K.f(f, K.t(280, 128, `rojo: ${3 * v.a}°`, ok ? 'b to' : 'b tf') + K.t(280, 148, 'de 360°', 's tm') + K.t(280, 170, `${3 * v.a} ÷ 360 = ${N(3 * v.a / 360)}`, 's'));
    },
    aviso: (v, p) => `Los rojos ocupan ${3 * v.a}° de 360°: la fracción la decide el ángulo. Para ${p.num} de cada ${p.den}, entre los tres deben llenar esa parte de la vuelta.`,
    bien: (v, p) => `Tres sectores de ${v.a}° son ${3 * v.a}° de 360°: el rojo sale ${p.num} de cada ${p.den} veces. Contar sectores no basta, pesa su ángulo.`,
    lee: v => `$P(\\text{rojo}) = \\tfrac{${3 * v.a}}{360}$`,
  });

  // 1.5 · La máquina de la parábola (prueba y ajusta): la regla «si f(x) = 3, entonces x = 3» se usa al revés. Se elige una
  // entrada y la máquina lanza la bola hasta la altura f(x): se logra cuando cae en la repisa con otra entrada.
  const M5 = { x0: 40, ux: 32, y0: 222, uy: 11 };
  const mX = x => M5.x0 + (x + 3) * M5.ux, mY = y => M5.y0 - y * M5.uy;
  const fM = (p, x) => x * x + p.b * x;
  XG.ensayo('maquina-cuadrado', {
    guia: [['drag', 'Elige la entrada en la vía y toca ▶: la bola sube hasta lo que da la máquina.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige una entrada para la máquina y lánzala.', alto: () => 254, ms: 1900, intentos: 3,
    lanza: () => [312, 64],
    ini: p => ({ x: p.conocido }),
    asas: () => [{ k: 'x', min: -3, max: 5, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [mX(v.x), 238], de: x => (x - M5.x0) / M5.ux - 3 }],
    logra: (v, p) => fM(p, v.x) === p.sale && v.x !== p.conocido,
    resultado: (v, p) => `Con x = ${N(v.x)} la máquina dio ${N(fM(p, v.x))}.`,
    sol: p => ({ x: p.otro }), texto: p => `x = ${N(p.otro)}`,
    aviso: () => 'La parábola es simétrica: dos entradas dan lo mismo si quedan a igual distancia del eje. Busca la que queda al otro lado.',
    bien: (v, p) => `f(${N(v.x)}) = ${N(fM(p, v.x))} también: «si f(x) = ${p.sale}, entonces x = ${p.conocido}» es falsa. La regla de ida no va de vuelta.`,
    lee: (v, p) => `$f(${N(v.x)}) = ${N(fM(p, v.x))}$`,
    dib(v, K, p, t, mem) {
      let s = K.l(mX(-3) - 10, mY(0), mX(5) + 10, mY(0), 'lm');
      for (let x = -3; x <= 5; x++) s += K.l(mX(x), mY(0) - 3, mX(x), mY(0) + 3, 'lm') + K.t(mX(x), 252, N(x), 's tm');
      s += K.l(mX(-3) - 12, mY(p.sale), mX(5) + 12, mY(p.sale), 'lo gr') + K.t(mX(-3) - 10, mY(p.sale) - 8, `repisa ${p.sale}`, 's to', 'start');
      s += K.r(14, 10, 214, 40, 'fc', 6) + K.t(121, 26, `f(x) = x² ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}x`, 's') + K.t(121, 43, `«si f(x) = ${p.sale}, entonces x = ${p.conocido}»`, 's tf');
      s += K.c(mX(p.conocido), mY(fM(p, p.conocido)), 5, 'fG') + K.t(mX(p.conocido) + 8, mY(fM(p, p.conocido)) - 8, `x = ${p.conocido}`, 's tg', 'start');
      mem.rastros.forEach(r => { const y = fM(p, r.v.x); s += K.l(mX(r.v.x), mY(0), mX(r.v.x), mY(y), 'la rastro') + K.c(mX(r.v.x), mY(y), 5, 'fA rastro') + K.t(mX(r.v.x), mY(y) - 8, N(y), 's tm rastro'); });
      const y = fM(p, v.x) * Math.min(1, t * 1.2);
      if (t > 0) s += K.l(mX(v.x), mY(0), mX(v.x), mY(y), 'la');
      s += K.c(mX(v.x), mY(y), 7, 'fA');
      if (t >= 1) s += K.t(mX(v.x) + 11, mY(y) + 4, N(fM(p, v.x)), 'b ' + (fM(p, v.x) === p.sale ? 'to' : 'tf'), 'start');
      if (t >= 1 && fM(p, v.x) === p.sale && v.x !== p.conocido) {
        const pts = []; for (let x = -3; x <= 5.001; x += 0.25) { const yy = fM(p, x); if (yy <= 15) pts.push([mX(x), mY(yy)]); }
        s += K.pl(pts, 'lo d');
      }
      return s;
    },
  });

  // 1.6 · La mediana no es el promedio: «la mediana es 6, así que el promedio también». Se sube el dato mayor (la mediana no
  // se mueve) hasta que el promedio quede donde se pide. La línea del promedio solo sale al comprobar.
  const P6 = { x0: 50, dx: 56, base: 236, u: 8 };
  const suma = a => a.reduce((x, y) => x + y, 0);
  XG.tacto('pista-promedio', {
    guia: [['drag', 'Sube o baja la barra del dato mayor: la mediana no cambia, el promedio sí.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la barra del último dato.', alto: () => 260,
    ini: p => ({ x: p.ini }),
    asas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, cara: XG.asa.v, en: v => [P6.x0 + p.d.length * P6.dx + 18, P6.base - v.x * P6.u], de: (x, y) => (P6.base - y) / P6.u }],
    ok: (v, p) => suma(p.d) + v.x === p.meta * (p.d.length + 1), sol: p => ({ x: p.meta * (p.d.length + 1) - suma(p.d) }),
    texto: p => `el dato mayor en ${p.meta * (p.d.length + 1) - suma(p.d)}`,
    vivo: (v, p) => `Datos: ${[...p.d, v.x].join(', ')}.`,
    dib(v, K, p, f) {
      const datos = [...p.d, v.x], med = [...datos].sort((a, b) => a - b)[Math.floor(datos.length / 2)], prom = suma(datos) / datos.length;
      let s = K.l(24, P6.base, 326, P6.base, 'lm');
      datos.forEach((d, j) => { const x = P6.x0 + j * P6.dx; s += K.r(x, P6.base - d * P6.u, 36, d * P6.u, j === datos.length - 1 ? 'fa' : 'fg', 3) + K.t(x + 18, P6.base + 16, j === datos.length - 1 ? '?' : d, 's tm'); });
      s += K.l(30, P6.base - med * P6.u, 326, P6.base - med * P6.u, 'lg d') + K.t(30, P6.base - med * P6.u - 6, `mediana ${med}`, 's tg', 'start');
      s += K.r(130, 10, 196, 24, 'fc', 5) + K.t(228, 26, `«el promedio también es ${med}»`, 's tf');
      return s + K.f(f, K.l(30, P6.base - prom * P6.u, 326, P6.base - prom * P6.u, 'lo') + K.t(30, P6.base - prom * P6.u - 6, `promedio ${N(prom)}`, 's to', 'start') + K.t(P6.x0 + p.d.length * P6.dx + 18, Math.max(50, P6.base - v.x * P6.u - 8), v.x, 'b', 'middle'));
    },
    aviso: (v, p) => `Con ${p.d.length + 1} datos y promedio ${p.meta}, todos juntos deben sumar ${p.meta * (p.d.length + 1)}: mira cuánto suman los que ya están.`,
    bien: (v, p) => `${[...p.d, v.x].join(' + ')} = ${p.meta * (p.d.length + 1)}, entre ${p.d.length + 1} da ${p.meta}: la mediana sigue igual, así que una no dice la otra.`,
    lee: (v, p) => `$\\bar{x} = \\tfrac{${suma(p.d) + v.x}}{${p.d.length + 1}}$`,
  });

  // 1.7 · El sello del error (en movimiento): cada procedimiento tiene un paso que no se sostiene. Se arrastra el sello hasta
  // ese paso y, al soltarlo, cae sobre él.
  const S7y = k => (k ? 52 + (k - 1) * 46 : 22);
  XG.suelta('sello-error', {
    guia: [['drag', 'Arrastra el sello hasta el primer paso que no se sostiene y suéltalo encima.', { tile: '●', slot: 'ahí' }]],
    alto: 226, ms: 1100,
    asa: t => ({ min: 0, max: t.pasos.length, paso: 1, ini: 0, en: x => [306, S7y(x)], de: (px, py) => (py < 37 ? 0 : (py - 52) / 46 + 1), cara: (px, py) => sello(px, py) }),
    meta: t => t.malo,
    dib(t, x, K, p, f) {
      let s = '';
      t.pasos.forEach((q, k) => {
        const y = 34 + k * 46, aqui = x === k + 1;
        s += K.r(14, y, 268, 36, aqui && f >= 1 ? (x === t.malo ? 'bien' : 'mal') : aqui ? 'fo' : 'fc', 5) + K.t(148, y + 23, q, 's') + K.t(8, y + 23, k + 1, 's tm', 'start');
      });
      if (f > 0 && x > 0) {
        const y = 34 + (x - 1) * 46, k = Math.min(1, f * 1.6), xs = 306 - (306 - 214) * k;
        s += `<g transform="rotate(-8 ${K.n(xs)} ${K.n(y + 18)})">` + K.r(xs - 40, y + 4, 80, 28, 'fn', 4) + K.t(xs, y + 23, 'FALSO', 'b tf') + '</g>';
      }
      return s;
    },
    falla: (t, x) => (x < t.malo ? 'Ese paso se sostiene: el primero que falla está más abajo.' : 'Ahí ya se arrastra un error: busca el primer paso que falla.'),
    cuenta: t => t.c,
  });

  // ══════════════════════════════════════════════════════════ 2 · Contraejemplos (el tribunal)

  // 2.1 · El terreno del abogado: «si el perímetro crece, el área también». Se estira una esquina hasta un terreno con más
  // perímetro y menos área que el cuadrado de siempre. Valen muchos: cualquier caso que la tumbe.
  const T1 = { ox: 28, oy: 228, u: 14 };
  XG.tacto('rectangulo-abogado', {
    guia: [['drag', 'Estira la esquina del terreno hasta un caso que tumbe lo que dice el abogado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina del terreno.', alto: () => 250, vive: true,
    ini: p => ({ b: p.l, h: p.l }),
    asas: () => [{ k: ['b', 'h'], min: [1, 1], max: [12, 12], paso: [1, 1], cara: XG.asa.xy, en: v => [T1.ox + v.b * T1.u, T1.oy - v.h * T1.u], de: (x, y) => [(x - T1.ox) / T1.u, (T1.oy - y) / T1.u] }],
    ok: (v, p) => v.b + v.h > 2 * p.l && v.b * v.h < p.l * p.l, sol: p => ({ b: p.sol[0], h: p.sol[1] }), texto: p => `por ejemplo ${p.sol[0]} × ${p.sol[1]}`,
    vivo: v => `Terreno de ${v.b} × ${v.h}.`,
    dib(v, K, p, f, mem) {
      const { ox, oy, u } = T1, tumba = v.b + v.h > 2 * p.l && v.b * v.h < p.l * p.l;
      let s = '';
      for (let i = 1; i <= 12; i++) s += K.l(ox + i * u, oy, ox + i * u, oy + 4, 'lm') + K.l(ox - 4, oy - i * u, ox, oy - i * u, 'lm');
      s += K.r(ox, oy - v.h * u, v.b * u, v.h * u, 'fa', 2) + K.r(ox, oy - p.l * u, p.l * u, p.l * u, 'fn d', 2) + K.t(ox + 4, oy - p.l * u - 6, `antes: ${p.l} × ${p.l}`, 's tm', 'start');
      s += K.l(ox, oy, ox + 12.5 * u, oy, 'lm') + K.l(ox, oy, ox, oy - 12.5 * u, 'lm');
      // La balanza de la justicia: se mece mientras espera; al comprobar se inclina.
      const g = f > 0 ? (tumba ? 14 : -14) * f : Math.sin((mem.reloj || 0) * 1.3) * 3, bx = 276, by = 92;
      s += K.l(bx, by, bx, 190, 'lm gr') + K.r(bx - 24, 188, 48, 8, 'fk', 2);
      s += `<g transform="rotate(${K.n(g)} ${bx} ${by})">` + K.l(bx - 44, by, bx + 44, by, 'lm gr') + K.l(bx - 44, by, bx - 44, by + 24, 'lm') + K.l(bx + 44, by, bx + 44, by + 24, 'lm')
        + K.r(bx - 60, by + 24, 32, 6, 'fg', 2) + K.r(bx + 28, by + 24, 32, 6, 'ff', 2) + '</g>' + K.c(bx, by, 5, 'fk');
      s += K.t(bx, 214, 'el abogado:', 's tm') + K.t(bx, 230, '«más perímetro,', 's tf') + K.t(bx, 245, 'más área»', 's tf');
      return s + K.f(f, K.t(ox + v.b * u / 2, oy - v.h * u / 2 + 4, `P ${2 * (v.b + v.h)} · A ${v.b * v.h}`, 'b') + K.t(bx, 64, tumba ? 'cae' : 'sigue en pie', tumba ? 'b to' : 'b tf'));
    },
    aviso: (v, p) => `Con ${v.b} × ${v.h} el perímetro es ${2 * (v.b + v.h)} y el área ${v.b * v.h}: debe pasar de ${4 * p.l} de perímetro y quedar por debajo de ${p.l * p.l} de área a la vez.`,
    bien: (v, p) => `${v.b} × ${v.h}: perímetro ${2 * (v.b + v.h)}, más que ${4 * p.l}; área ${v.b * v.h}, menos que ${p.l * p.l}. Un solo caso basta para tumbar el «siempre».`,
    lee: v => `$P = ${2 * (v.b + v.h)},\\; A = ${v.b * v.h}$`,
  });

  // 2.2 · El primo impostor (prueba y ajusta): «n² + n + 11 siempre da un primo». La máquina arma con esos puntos un rectángulo
  // si puede; se logra cuando el número se deja armar: entonces no era primo.
  const Q2x = n => 36 + n * 18;
  XG.ensayo('primo-impostor', {
    guia: [['drag', 'Elige n en el riel y toca ▶: la máquina intenta armar un rectángulo con los puntos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige n y lanza la máquina.', alto: () => 258, ms: 2200, intentos: 3,
    lanza: () => [312, 236],
    ini: () => ({ n: 1 }),
    asas: () => [{ k: 'n', min: 0, max: 12, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [Q2x(v.n), 236], de: x => (x - 36) / 18 }],
    logra: (v, p) => !primo(v.n * v.n + v.n + p.c),
    resultado: (v, p) => { const m = v.n * v.n + v.n + p.c, d = menorFactor(m); return d > 1 ? `Con n = ${v.n} salen ${m} puntos: ${d} × ${m / d}. No es primo.` : `Con n = ${v.n} salen ${m} puntos: no se arman en rectángulo, es primo.`; },
    sol: p => ({ n: p.sol }), texto: p => `n = ${p.sol}`,
    aviso: p => `Mira qué pasa cuando n hace que n² + n sea múltiplo del número que se suma: entonces todo se agrupa.`,
    bien: (v, p) => { const m = v.n * v.n + v.n + p.c, d = menorFactor(m); return `${v.n}² + ${v.n} + ${p.c} = ${m} = ${d} × ${m / d}: un solo caso tumba el «siempre», aunque los primeros funcionen.`; },
    lee: (v, p) => `$${v.n}^2 + ${v.n} + ${p.c} = ${v.n * v.n + v.n + p.c}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(14, 8, 210, 26, 'fc', 6) + K.t(119, 26, `«n² + n + ${p.c} siempre es primo»`, 's tf');
      s += K.l(Q2x(0), 236, Q2x(12), 236, 'lm gr');
      for (let n = 0; n <= 12; n++) s += K.t(Q2x(n), 218, n, 's tm');
      s += K.t(236, 52, 'probados', 's tm', 'start');
      mem.rastros.forEach((r, j) => { const m = r.v.n * r.v.n + r.v.n + p.c; s += K.t(236, 70 + j * 16, `n = ${r.v.n} → ${m}: primo`, 's rastro', 'start'); });
      if (t > 0) {
        const m = v.n * v.n + v.n + p.c, d = menorFactor(m), cols = d > 1 ? m / d : 14, ver = Math.round(m * Math.min(1, t * 1.4)), sp = Math.min(11.5, 196 / cols);
        let pts = '';
        for (let i = 0; i < ver; i++) pts += K.c(22 + (i % cols) * sp, 48 + Math.floor(i / cols) * sp, sp * 0.33, d > 1 ? 'fo' : 'fg');
        s += pts;
        if (t >= 1) s += K.t(236, 196, d > 1 ? `${d} × ${m / d}` : 'solo en fila', 'b ' + (d > 1 ? 'to' : 'tg'), 'start');
      }
      return s;
    },
  });

  // 2.3 · El cuadrado que no crece: «el cuadrado de un número siempre es mayor que el número». Se lleva el número por la
  // recta hasta un caso que la tumbe; la balanza del juez solo se inclina al comprobar.
  const C3x = x => 40 + (x + 1) * 65;
  XG.tacto('balanza-cuadrado', {
    guia: [['drag', 'Lleva el número por la recta hasta uno cuyo cuadrado no sea mayor que él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el número por la recta.', alto: () => 240,
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: -1, max: 3, paso: 0.25, teclaH: true, cara: XG.asa.h, en: v => [C3x(v.x), 56], de: x => (x - 40) / 65 - 1 }],
    ok: v => v.x * v.x <= v.x, sol: () => ({ x: 0.5 }), texto: () => 'cualquier número de 0 a 1',
    vivo: v => `x = ${N(v.x)}`,
    dib(v, K, p, f) {
      let s = K.l(24, 56, 316, 56, 'lm');
      for (let x = -1; x <= 3; x += 0.5) s += K.l(C3x(x), 50, C3x(x), 62, 'lm') + (Number.isInteger(x) ? K.t(C3x(x), 82, N(x), 's tm') : '');
      const lado = Math.abs(v.x) * 34;
      s += K.r(40, 204 - lado, lado, lado, 'fa', 2) + K.t(40, 222, 'el cuadrado sobre x', 's ta', 'start') + K.l(40, 204, 40 + lado, 204, 'lg gr');
      s += K.r(166, 96, 160, 22, 'fc', 5) + K.t(246, 111, '«x² siempre es mayor»', 's tf');
      const q = v.x * v.x, g = (q > v.x ? 12 : q < v.x ? -12 : 0) * f, bx = 246, by = 150;
      s += K.f(f, K.l(bx, by, bx, 208, 'lm') + `<g transform="rotate(${K.n(g)} ${bx} ${by})">` + K.l(bx - 50, by, bx + 50, by, 'lm gr') + K.t(bx - 50, by + 20, `x = ${N(v.x)}`, 's') + K.t(bx + 50, by + 20, `x² = ${N(q)}`, 's') + '</g>'
        + K.t(bx, 230, q > v.x ? 'se cumple' : 'cae', q > v.x ? 'b tf' : 'b to'));
      return s + K.f(f, q <= 3 ? K.c(C3x(q), 56, 5, 'fG') + K.t(C3x(q), 40, 'x²', 's tg') : '');
    },
    aviso: v => `Con x = ${N(v.x)} el cuadrado vale ${N(v.x * v.x)}, que sí es mayor: prueba con fracciones, el cero o el uno.`,
    bien: v => `${N(v.x)}² = ${N(v.x * v.x)}, que no es mayor que ${N(v.x)}: entre 0 y 1 el cuadrado se encoge. La frase solo vale fuera de ahí.`,
    lee: v => `$${N(v.x)}^2 = ${N(v.x * v.x)}$`,
  });

  // 2.4 · El plan barato: «el plan con menor cargo fijo siempre sale más barato». Se llena el consumo del celular hasta un mes
  // en que ese plan cuesta más. Los dos recibos salen al comprobar.
  XG.tacto('planes-abogado', {
    guia: [['drag', 'Llena las horas del mes hasta que el plan de menor cargo fijo salga más caro.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la barra de consumo del celular.', alto: () => 244,
    ini: () => ({ x: 2 }),
    asas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.x * 240 / p.max, 206], de: x => (x - 40) * p.max / 240 }],
    ok: (v, p) => { const caro = x => p.a[0] + p.a[1] * x > p.c[0] + p.c[1] * x; return caro(v.x) && !caro(v.x - 1); },   // la primera hora entera en que cae
    sol: p => ({ x: p.sol }), texto: p => `${p.sol} horas, la primera después de ${N((p.c[0] - p.a[0]) / (p.a[1] - p.c[1]))}`,
    vivo: v => `${v.x} horas en el mes.`,
    dib(v, K, p, f) {
      const A = p.a[0] + p.a[1] * v.x, B = p.c[0] + p.c[1] * v.x, top = Math.max(A, B, 1);
      let s = K.r(14, 14, 150, 44, 'fc', 6) + K.t(89, 32, `plan A: ${p.a[0]} fijos`, 's') + K.t(89, 49, `y ${p.a[1]} por hora`, 's');
      s += K.r(176, 14, 150, 44, 'fc', 6) + K.t(251, 32, `plan B: ${p.c[0]} fijos`, 's') + K.t(251, 49, `y ${p.c[1]} por hora`, 's');
      s += K.t(170, 80, '«A tiene menos fijo: siempre es más barato»', 's tf');
      s += K.r(28, 192, 264, 28, 'fn', 14) + K.r(28, 192, 12 + v.x * 240 / p.max, 28, 'fg', 14) + K.t(170, 238, 'horas de datos en el mes', 's tm');
      s += K.f(f, K.r(90, 182 - 70 * A / top, 40, 70 * A / top, 'fa', 3) + K.t(110, 176 - 70 * A / top, `A: ${A}`, 's') + K.r(210, 182 - 70 * B / top, 40, 70 * B / top, 'fg', 3) + K.t(230, 176 - 70 * B / top, `B: ${B}`, 's')
        + K.t(170, 142, A > B ? 'A más caro' : 'A más barato', A > B ? 's to' : 's tf') + K.t(170, 162, A > B ? 'cae' : 'aguanta', A > B ? 'b to' : 'b tf'));
      return s;
    },
    aviso: (v, p) => `Con ${v.x} horas A cobra ${p.a[0] + p.a[1] * v.x} y B ${p.c[0] + p.c[1] * v.x}. B empieza ${p.c[0] - p.a[0]} arriba, pero A sube ${p.a[1] - p.c[1]} más por hora: ¿cuándo lo alcanza?`,
    bien: (v, p) => `Con ${v.x} horas A cobra ${p.a[0] + p.a[1] * v.x} y B ${p.c[0] + p.c[1] * v.x}: el cargo fijo no decide solo, las rectas se cruzan.`,
    lee: (v, p) => `$${p.a[0]} + ${p.a[1]}\\cdot${v.x} \\text{ frente a } ${p.c[0]} + ${p.c[1]}\\cdot${v.x}$`,
  });

  // 2.5 · Los dados del abogado: «todas las sumas de dos dados salen igual de seguido». Se ponen dos fichas en dos sumas que
  // salgan una el triple de veces que la otra; la tabla de los 36 resultados se pinta con lo que se elige.
  const D5x = s => 44 + (s - 2) * 27, ways = s => 6 - Math.abs(s - 7);
  XG.tacto('dado-abogado', {
    guia: [['drag', 'Pon cada ficha en una suma: la de arriba debe salir el triple de veces que la de abajo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las dos fichas por las sumas.', alto: () => 250, vive: true,
    ini: () => ({ a: 2, b: 12 }),
    asas: () => [
      { k: 'a', min: 2, max: 12, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [D5x(v.a), 192], de: x => (x - 44) / 27 + 2 },
      { k: 'b', min: 2, max: 12, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [D5x(v.b), 232], de: x => (x - 44) / 27 + 2 },
    ],
    ok: (v, p) => ways(v.a) === p.veces * ways(v.b), sol: () => ({ a: 7, b: 3 }), texto: p => `una suma que sale ${p.veces} veces más que otra, como 7 y 3`,
    vivo: v => `Fichas en ${v.a} y en ${v.b}.`,
    dib(v, K, p, f, mem) {
      let s = '';
      for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) {
        const x = 96 + (j - 1) * 25, y = 14 + (i - 1) * 25, sm = i + j;
        s += K.r(x, y, 23, 23, sm === v.a ? 'fa' : sm === v.b ? 'ff' : 'fc', 3) + K.t(x + 11.5, y + 16, sm, 's');
      }
      for (let k = 1; k <= 6; k++) s += K.t(96 + (k - 1) * 25 + 11.5, 172, k, 's tm') + K.t(88, 14 + (k - 1) * 25 + 16, k, 's tm', 'end');
      const r = Math.sin((mem.reloj || 0) * 1.7) * 8;
      s += `<g transform="rotate(${K.n(r)} 44 60)">` + K.r(26, 42, 36, 36, 'fn', 7) + K.c(36, 52, 3, 'fk') + K.c(52, 68, 3, 'fk') + K.c(44, 60, 3, 'fk') + '</g>';
      s += K.t(290, 40, '«todas las', 's tf') + K.t(290, 56, 'sumas salen', 's tf') + K.t(290, 72, 'igual»', 's tf');
      for (let q = 2; q <= 12; q++) s += K.t(D5x(q), 215, q, 's tm');
      s += K.t(10, 197, 'a', 'b ta', 'start') + K.t(10, 237, 'b', 'b tf', 'start');
      const bien = ways(v.a) === p.veces * ways(v.b);
      return s + K.f(f, K.t(298, 106, `${v.a} → ${ways(v.a)}`, 'b ta') + K.t(298, 128, `${v.b} → ${ways(v.b)}`, 'b tf') + K.t(298, 146, 'formas', 's tm') + K.t(298, 166, bien ? 'triple: cae' : 'no es triple', bien ? 's to' : 's tf'));
    },
    aviso: v => `La suma ${v.a} sale de ${ways(v.a)} formas y la ${v.b} de ${ways(v.b)}: cuenta las casillas de cada una en la tabla.`,
    bien: v => `${v.a} sale de ${ways(v.a)} formas y ${v.b} de ${ways(v.b)}: no salen igual, y con un solo par así la frase cae.`,
    lee: v => `$${ways(v.a)} \\text{ formas frente a } ${ways(v.b)}$`,
  });

  // 2.6 · El promedio que sube: «si el promedio subió, todos subieron». Se mueven las cuatro notas nuevas hasta que el
  // promedio suba y, aun así, alguien haya bajado.
  const N6x = j => 60 + j * 64, N6 = { base: 222, u: 30 };
  XG.tacto('media-abogado', {
    guia: [['drag', 'Sube o baja las notas nuevas: el promedio debe subir y alguien debe bajar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las cuatro notas.', alto: () => 250,
    ini: p => ({ a: p.d[0], b: p.d[1], c: p.d[2], d: p.d[3] }),
    asas: () => ['a', 'b', 'c', 'd'].map((k, j) => ({ k, min: 1, max: 5, paso: 1, cara: XG.asa.v, en: v => [N6x(j) + 18, N6.base - v[k] * N6.u], de: (x, y) => (N6.base - y) / N6.u })),
    ok: (v, p) => { const n = [v.a, v.b, v.c, v.d]; return suma(n) > suma(p.d) && n.some((x, j) => x < p.d[j]); },
    sol: () => ({ a: 5, b: 5, c: 5, d: 2 }), texto: () => 'subir algunas notas y bajar otra, como 5, 5, 5 y 2',
    vivo: v => `Notas nuevas: ${v.a}, ${v.b}, ${v.c}, ${v.d}.`,
    dib(v, K, p, f) {
      const n = [v.a, v.b, v.c, v.d], antes = suma(p.d) / 4, ahora = suma(n) / 4;
      let s = K.l(30, N6.base, 320, N6.base, 'lm');
      for (let q = 1; q <= 5; q++) s += K.t(24, N6.base - q * N6.u + 4, q, 's tm', 'end');
      n.forEach((x, j) => {
        s += K.r(N6x(j), N6.base - x * N6.u, 36, x * N6.u, x < p.d[j] ? 'ff' : 'fa', 3) + K.r(N6x(j) - 3, N6.base - p.d[j] * N6.u - 1, 42, 2, 'fk', 0) + K.t(N6x(j) + 18, N6.base + 16, p.nombres[j], 's tm');
      });
      s += K.t(170, 22, '«si el promedio subió, todos subieron»', 's tf') + K.t(320, 40, '▬ nota de antes', 's tm', 'end');
      return s + K.f(f, K.l(30, N6.base - antes * N6.u, 320, N6.base - antes * N6.u, 'lm d') + K.l(30, N6.base - ahora * N6.u, 320, N6.base - ahora * N6.u, 'lo') + K.t(320, N6.base - ahora * N6.u - 6, `promedio ${N(ahora)}`, 's to', 'end'));
    },
    aviso: (v, p) => { const s = suma([v.a, v.b, v.c, v.d]); return s <= suma(p.d) ? `Las notas suman ${s}: el promedio no subió. Sube algunas.` : 'El promedio subió, pero nadie bajó: así la frase se cumple. Baja a alguien y compensa con los demás.'; },
    bien: (v, p) => `El promedio pasó de ${N(suma(p.d) / 4)} a ${N(suma([v.a, v.b, v.c, v.d]) / 4)} y aun así alguien bajó: el promedio no dice nada de cada uno.`,
    lee: v => `$\\bar{x} = \\tfrac{${v.a + v.b + v.c + v.d}}{4}$`,
  });

  // 2.7 · El mazo del juez (en movimiento): para cada «todos», el MENOR número que lo tumba. Se arrastra el mazo hasta ese
  // número y, al soltarlo, golpea.
  const J7x = n => 30 + n * 23.33;
  XG.suelta('martillo-juez', {
    guia: [['drag', 'Lleva el mazo hasta el menor número que tumba la frase y suéltalo: golpea.', { tile: '●', slot: 'ahí' }]],
    alto: 232, ms: 1000,
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, en: x => [J7x(x), 150], de: px => (px - 30) / 23.33, cara: (px, py) => mazo(px, py) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(40, 24, 260, 44, 'fn', 8) + K.t(170, 52, 'tribunal: el menor caso', 's tm');
      for (let n = 0; n <= 12; n++) {
        const hit = f >= 1 && n === x;
        s += K.r(J7x(n) - 10, 180, 20, 22, hit ? (x === t.r ? 'bien' : 'mal') : 'fc', 4) + K.t(J7x(n), 196, n, 's');
      }
      if (f > 0) {
        const g = -40 + 40 * Math.min(1, f * 1.5);
        s += `<g transform="rotate(${K.n(g)} ${K.n(J7x(x))} ${K.n(176)})">` + K.r(J7x(x) - 4, 132, 8, 44, 'fk', 2) + K.r(J7x(x) - 16, 120, 32, 14, 'fF', 3) + '</g>';
      }
      return s;
    },
    falla: (t, x) => (x < t.r ? `Con ${x} la frase no cae: no cumple la condición o sí cumple la conclusión. Prueba más arriba.` : `Revisa: ¿${x} cumple la condición y falla la conclusión? ¿Hay uno menor que lo haga?`),
    cuenta: t => t.c,
  });

  // ══════════════════════════════════════════════════════════ 3 · ¿Alcanza la información? (el expediente)

  // 3.1 · El expediente de precios: cuatro datos con su interruptor. En el plano, cada dato encendido traza su recta y solo
  // quedan los puntos que cumplen todo. Se encienden solo dos que, juntos, dejan un único par de precios.
  const X1x = i => 162 + i * 15.6, X1y = j => 210 - j * 17;
  const exCumple = (v, p) => { const on = p.cartas.filter((c, k) => v['k' + k]); const r = []; for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) if (on.every(c => c.f(i, j))) r.push([i, j]); return r; };
  XG.tacto('expediente-precios', {
    guia: [['drag', 'Enciende datos con su interruptor: en el plano quedan los precios posibles.', { tile: '●', slot: 'ahí' }]],
    pie: 'Desliza los interruptores de los datos del expediente.', alto: () => 238, vive: true,
    ini: p => Object.fromEntries(p.cartas.map((c, k) => ['k' + k, 0])),
    asas: p => p.cartas.map((c, k) => ({ k: 'k' + k, min: 0, max: 1, paso: 1, teclaH: true, cara: (x, y, v) => llave(x, y, v['k' + k]), en: v => [106 + v['k' + k] * 20, 47 + k * 48], de: x => (x - 106) / 20 })),
    ok: (v, p) => p.cartas.filter((c, k) => v['k' + k]).length === 2 && exCumple(v, p).length === 1,
    sol: p => Object.fromEntries(p.cartas.map((c, k) => ['k' + k, p.sol.includes(k) ? 1 : 0])),
    texto: p => `${p.sol.map(k => p.cartas[k].t).join(' con ')} (o con el que dice lo mismo)`,
    vivo: (v, p) => `Datos encendidos: ${p.cartas.filter((c, k) => v['k' + k]).length}.`,
    dib(v, K, p, f, mem) {
      const quedan = exCumple(v, p), luz = 0.55 + 0.45 * Math.abs(Math.sin((mem.reloj || 0) * 0.9));
      let s = `<g opacity="${K.n(luz)}">` + K.c(16, 14, 5, 'fG') + '</g>' + K.t(26, 18, 'expediente', 's tm', 'start');
      p.cartas.forEach((c, k) => { const y = 28 + k * 48; s += K.r(8, y, 132, 38, v['k' + k] ? 'fo' : 'fc', 5) + K.t(14, y + 23, c.t, 's', 'start'); });
      s += K.l(X1x(0), X1y(0), X1x(10.5), X1y(0), 'lm') + K.l(X1x(0), X1y(0), X1x(0), X1y(10.5), 'lm') + K.t(X1x(10.5), X1y(0) + 26, p.ex, 's tm', 'end') + K.t(X1x(0) + 6, 22, p.ey, 's tm', 'start');
      for (let i = 0; i <= 10; i += 2) s += K.t(X1x(i), X1y(0) + 14, i, 's tm') + K.t(X1x(0) - 6, X1y(i) + 4, i, 's tm', 'end');
      p.cartas.forEach((c, k) => { if (v['k' + k] && c.l) { const [a, b, q] = c.l, pts = []; for (let i = 0; i <= 10; i += 0.5) { const j = (q - a * i) / b; if (j >= 0 && j <= 10) pts.push([X1x(i), X1y(j)]); } if (pts.length > 1) s += K.pl(pts, 'la'); } });
      for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) s += K.c(X1x(i), X1y(j), 1.6, 'fn');
      quedan.forEach(([i, j]) => { s += K.c(X1x(i), X1y(j), quedan.length === 1 ? 6 : 3.2, 'fA'); });
      s += K.t(236, 236, quedan.length === 1 ? 'queda un solo par' : `quedan ${quedan.length} pares posibles`, quedan.length === 1 ? 's to' : 's tm');
      return s + K.f(f, quedan.length === 1 ? K.t(X1x(quedan[0][0]) + 10, X1y(quedan[0][1]) - 8, `(${quedan[0][0]}, ${quedan[0][1]})`, 'b to', 'start') : '');
    },
    aviso: (v, p) => { const on = p.cartas.filter((c, k) => v['k' + k]).length; return on !== 2 ? `Encendiste ${on} datos: se piden solo dos que, juntos, alcancen.` : 'Esos dos no alcanzan: quedan varios pares. Mira si dicen lo mismo con otras palabras o si uno no fija nada.'; },
    bien: (v, p) => p.bien,
  });

  // 3.2 · La urna del expediente: dos datos sobre rojas y azules. Se suben las dos palancas hasta la única urna que cumple los
  // dos a la vez.
  XG.tacto('urna-dos-datos', {
    guia: [['drag', 'Sube o baja las dos palancas hasta la urna que cumple los dos datos a la vez.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la palanca de las rojas y la de las azules.', alto: () => 244,
    ini: () => ({ r: 2, a: 2 }),
    asas: () => [
      { k: 'r', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [44, 212 - v.r * 12], de: (x, y) => (212 - y) / 12 },
      { k: 'a', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [296, 212 - v.a * 12], de: (x, y) => (212 - y) / 12 },
    ],
    ok: (v, p) => v.a === v.r + p.mas && v.r * p.den === (v.r + v.a) * p.num, sol: p => { const r = p.mas * p.num / (p.den - 2 * p.num); return { r, a: r + p.mas }; },
    texto: p => { const r = p.mas * p.num / (p.den - 2 * p.num); return `${r} rojas y ${r + p.mas} azules`; },
    vivo: v => `${v.r} rojas y ${v.a} azules.`,
    dib(v, K, p, f) {
      let s = K.l(44, 68, 44, 212, 'lm gr') + K.l(296, 68, 296, 212, 'lm gr') + K.t(44, 234, 'rojas', 's tf') + K.t(296, 234, 'azules', 's ta');
      s += K.p([[96, 66], [244, 66], [232, 214], [108, 214]], 'fn') + K.r(118, 54, 104, 14, 'fc', 5);
      const bolas = [...Array(v.r).fill('ff'), ...Array(v.a).fill('fa')];
      bolas.forEach((c, i) => { s += K.c(124 + (i % 6) * 18, 202 - Math.floor(i / 6) * 18, 7.5, c); });
      s += K.r(96, 6, 148, 40, 'fc', 5) + K.t(170, 21, `${p.mas} azules más que rojas`, 's') + K.t(170, 38, `roja: ${p.num} de cada ${p.den}`, 's');
      const bien = v.r * p.den === (v.r + v.a) * p.num && v.a === v.r + p.mas;
      return s + K.f(f, K.t(170, 132, `${v.r} de ${v.r + v.a}`, 'b ' + (bien ? 'to' : 'tf')));
    },
    aviso: (v, p) => (v.a !== v.r + p.mas ? `Primer dato: debe haber ${p.mas} azules más que rojas, y hay ${v.a - v.r}.` : `Las azules cumplen, pero la roja sale ${v.r} de ${v.r + v.a}, no ${p.num} de cada ${p.den}. Cada dato solo deja muchas urnas.`),
    bien: (v, p) => `${v.a} = ${v.r} + ${p.mas} y ${v.r} de ${v.r + v.a} es ${p.num} de cada ${p.den}: un dato solo deja muchas urnas; juntos, una.`,
    lee: v => `$P(\\text{roja}) = \\tfrac{${v.r}}{${v.r + v.a}}$`,
  });

  // 3.3 · El balancín del promedio (prueba y ajusta): el promedio es el punto de equilibrio. Faltan dos datos iguales; se ponen
  // en la tabla y, al soltarla, el balancín se queda quieto o se va de lado.
  const B3x = x => 30 + x * 28, B3 = { y: 150 };
  const torque = (v, p) => p.d.reduce((s, x) => s + (x - p.m), 0) + 2 * (v.x - p.m);
  XG.ensayo('balancin-promedio', {
    guia: [['drag', 'Pon los dos datos iguales en la tabla y toca ▶: el balancín se suelta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los dos datos que faltan por la tabla.', alto: () => 250, ms: 1700, intentos: 3,
    lanza: () => [312, 226],
    ini: () => ({ x: 2 }),
    asas: () => [{ k: 'x', min: 0, max: 10, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [B3x(v.x), 98], de: x => (x - 30) / 28 }],
    logra: (v, p) => Math.abs(torque(v, p)) < 1e-9,
    resultado: (v, p) => { const q = torque(v, p); return Math.abs(q) < 1e-9 ? `Con los dos en ${N(v.x)} el balancín se queda quieto.` : `Con los dos en ${N(v.x)} el balancín se fue a la ${q > 0 ? 'derecha' : 'izquierda'}.`; },
    sol: p => ({ x: (p.m * (p.d.length + 2) - suma(p.d)) / 2 }), texto: p => `los dos en ${N((p.m * (p.d.length + 2) - suma(p.d)) / 2)}`,
    aviso: (v, p) => `Con promedio ${p.m}, los ${p.d.length + 2} datos suman ${p.m * (p.d.length + 2)}; los que ya están suman ${suma(p.d)}. Lo que falta se reparte entre los dos.`,
    bien: (v, p) => `${p.d.join(' + ')} + ${N(v.x)} + ${N(v.x)} = ${p.m * (p.d.length + 2)}: con el promedio y «son iguales» alcanza. Sin el segundo dato, no.`,
    lee: (v, p) => `$\\tfrac{${p.d.join(' + ')} + 2\\cdot${N(v.x)}}{${p.d.length + 2}} = ${N((suma(p.d) + 2 * v.x) / (p.d.length + 2))}$`,
    dib(v, K, p, t, mem) {
      const g = Math.max(-11, Math.min(11, torque(v, p) * 2.4)) * Math.min(1, t * 1.3), fx = B3x(p.m);
      let s = K.p([[fx, B3.y + 4], [fx - 14, B3.y + 30], [fx + 14, B3.y + 30]], 'fk') + K.l(16, B3.y + 30, 324, B3.y + 30, 'lm') + K.t(fx, B3.y + 46, `promedio ${p.m}`, 's to');
      if (t === 0) s += K.r(B3x(0.2) - 6, B3.y + 4, 12, 26, 'fn', 2) + K.r(B3x(9.8) - 6, B3.y + 4, 12, 26, 'fn', 2);
      mem.rastros.forEach(r => { s += K.t(B3x(r.v.x), 72, torque(r.v, p) > 0 ? '→' : '←', 's tm rastro'); });
      let tabla = K.r(B3x(0) - 8, B3.y - 4, B3x(10) - B3x(0) + 16, 8, 'fc', 3);
      for (let x = 0; x <= 10; x++) tabla += K.l(B3x(x), B3.y - 4, B3x(x), B3.y + 4, 'lm') + K.t(B3x(x), B3.y + 18, x, 's tm');
      const cuenta = {};
      p.d.forEach(x => { cuenta[x] = (cuenta[x] || 0) + 1; tabla += K.r(B3x(x) - 9, B3.y - 4 - 16 * cuenta[x], 18, 15, 'fg', 3); });
      tabla += K.r(B3x(v.x) - 9, B3.y - 20, 18, 15, 'fa', 3) + K.r(B3x(v.x) - 9, B3.y - 36, 18, 15, 'fa', 3);
      s += `<g transform="rotate(${K.n(g)} ${K.n(fx)} ${B3.y})">${tabla}</g>`;
      s += K.r(14, 10, 230, 24, 'fc', 5) + K.t(129, 26, `datos: ${p.d.join(', ')} y dos iguales`, 's');
      return s;
    },
  });

  // 3.4 · Las varillas: dos lados de un triángulo y el tercero entero. Se ponen en la regla las marcas del menor y del mayor
  // tercer lado posibles; al comprobar se arman los dos triángulos.
  const V4x = c => 30 + (c - 1) * 20;
  const tri = (K, cx, by, a, b, c, k, ok) => {
    const x0 = cx - c * k / 2, x1 = cx + c * k / 2, px = (a * a - b * b + c * c) / (2 * c), py = Math.sqrt(Math.max(0, a * a - px * px));
    return ok ? K.p([[x0, by], [x1, by], [x0 + px * k, by - py * k]], 'fa') + K.l(x0, by, x1, by, 'lo gr')
      : K.l(x0, by, x1, by, 'lf gr') + K.l(x0, by, x0 + a * k * 0.94, by - 6, 'lm gr') + K.l(x1, by, x1 - b * k * 0.94, by - 6, 'lm gr');
  };
  XG.tacto('varilla-extremos', {
    guia: [['drag', 'Pon en la regla la marca del tercer lado más corto y la del más largo que caben.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las dos marcas de la regla.', alto: () => 248,
    ini: () => ({ lo: 1, hi: 15 }),
    asas: () => [
      { k: 'lo', min: 1, max: 15, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [V4x(v.lo), 228], de: x => (x - 30) / 20 + 1 },
      { k: 'hi', min: 1, max: 15, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [V4x(v.hi), 174], de: x => (x - 30) / 20 + 1 },
    ],
    ok: (v, p) => v.lo === Math.abs(p.a - p.b) + 1 && v.hi === p.a + p.b - 1, sol: p => ({ lo: Math.abs(p.a - p.b) + 1, hi: p.a + p.b - 1 }), texto: p => `de ${Math.abs(p.a - p.b) + 1} a ${p.a + p.b - 1}`,
    vivo: v => `Marcas: el menor en ${v.lo}, el mayor en ${v.hi}.`,
    dib(v, K, p, f) {
      let s = K.l(V4x(1) - 8, 200, V4x(15) + 8, 200, 'lm gr');
      for (let c = 1; c <= 15; c++) s += K.l(V4x(c), 195, V4x(c), 205, 'lm') + K.t(V4x(c), 216, c, 's tm');
      s += K.t(334, 160, 'mayor', 's tm', 'end') + K.t(334, 246, 'menor', 's tm', 'end');
      s += K.l(30, 30, 30 + p.a * 14, 30, 'la gr') + K.t(36 + p.a * 14, 34, p.a, 's ta', 'start') + K.l(30, 52, 30 + p.b * 14, 52, 'lg gr') + K.t(36 + p.b * 14, 56, p.b, 's tg', 'start');
      s += K.t(334, 34, 'dos varillas', 's tm', 'end') + K.t(334, 52, 'y el tercer lado entero', 's tm', 'end');
      const vale = c => c > Math.abs(p.a - p.b) && c < p.a + p.b;
      return s + K.f(f, tri(K, 92, 146, p.a, p.b, v.lo, 6, vale(v.lo)) + K.t(92, 162, `menor: ${v.lo}`, vale(v.lo) && v.lo === Math.abs(p.a - p.b) + 1 ? 's to' : 's tf')
        + tri(K, 244, 146, p.a, p.b, v.hi, 6, vale(v.hi)) + K.t(244, 162, `mayor: ${v.hi}`, vale(v.hi) && v.hi === p.a + p.b - 1 ? 's to' : 's tf'));
    },
    aviso: (v, p) => `El tercer lado debe ser menor que ${p.a} + ${p.b} (si no, las varillas no se alcanzan) y mayor que ${p.b} − ${p.a} (si no, queda chato).`,
    bien: (v, p) => `Entre ${Math.abs(p.a - p.b)} y ${p.a + p.b}, sin tocarlos: de ${v.lo} a ${v.hi}. No se sabe el lado, pero sí hasta dónde llega.`,
    lee: (v, p) => `$${Math.abs(p.a - p.b)} < c < ${p.a + p.b}$`,
  });

  // 3.5 · Los dos testigos: cada uno da una pista sobre la edad; ninguna sola alcanza. Se lleva la marca de la edad a la única
  // que cumple las dos. Los intervalos de cada testigo salen al comprobar.
  const A5x = e => 30 + (e - 10) * 18.6;
  XG.tacto('edad-testigos', {
    guia: [['drag', 'Lleva la marca por la línea de edades hasta la única que cumple las dos pistas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca de la edad.', alto: () => 236,
    ini: () => ({ e: 12 }),
    asas: () => [{ k: 'e', min: 10, max: 25, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [A5x(v.e), 184], de: x => (x - 30) / 18.6 + 10 }],
    ok: (v, p) => v.e >= p.lo && v.e <= p.hi, sol: p => ({ e: p.lo }), texto: p => `${p.lo} años`,
    vivo: v => `Edad marcada: ${v.e}.`,
    dib(v, K, p, f) {
      let s = K.r(8, 12, 156, 52, 'fc', 8) + K.p([[50, 63], [62, 63], [46, 76]], 'fc') + K.t(86, 34, p.t1[0], 's') + K.t(86, 52, p.t1[1], 's');
      s += K.r(176, 12, 156, 52, 'fc', 8) + K.p([[278, 63], [290, 63], [296, 76]], 'fc') + K.t(254, 34, p.t2[0], 's') + K.t(254, 52, p.t2[1], 's');
      s += K.c(46, 94, 9, 'fk') + K.c(296, 94, 9, 'fk') + K.t(170, 100, 'dos testigos', 's tm');
      s += K.l(A5x(10) - 6, 184, A5x(25) + 6, 184, 'lm gr');
      for (let e = 10; e <= 25; e++) s += K.l(A5x(e), 179, A5x(e), 189, 'lm') + (e % 5 ? '' : K.t(A5x(e), 208, e, 's tm'));
      return s + K.f(f, K.r(A5x(p.lo) - 4, 128, A5x(25) - A5x(p.lo) + 8, 12, 'fg', 6) + K.r(A5x(10) - 4, 146, A5x(p.hi) - A5x(10) + 8, 12, 'fa', 6)
        + K.t(A5x(v.e), 228, `${v.e} años`, v.e >= p.lo && v.e <= p.hi ? 'b to' : 'b tf'));
    },
    aviso: (v, p) => `Cada pista deja muchas edades: la primera, de ${p.lo} en adelante; la segunda, hasta ${p.hi}. Busca la que está en las dos.`,
    bien: (v, p) => `La primera pista deja ${p.lo} o más; la segunda, ${p.hi} o menos: juntas solo dejan ${v.e}.`,
    lee: (v, p) => `$e \\ge ${p.lo} \\text{ y } e \\le ${p.hi}$`,
  });

  // 3.6 · Las tapas de Ana y Beto: no se sabe cuántas tiene cada uno, pero sí lo seguro. Se corre la marca hasta el menor
  // número de tapas que Ana tiene en todos los casos posibles.
  const T6x = k => 20 + k * 10;
  XG.tacto('reparto-tapas', {
    guia: [['drag', 'Corre la marca hasta el menor número de tapas que Ana tiene con seguridad.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca por la fila de tapas.', alto: () => 238,
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [T6x(v.k), 196], de: x => (x - 20) / 10 }],
    ok: (v, p) => v.k === Math.floor(p.total / 2) + 1, sol: p => ({ k: Math.floor(p.total / 2) + 1 }), texto: p => `al menos ${Math.floor(p.total / 2) + 1}`,
    vivo: (v, p) => `Ana tiene seguro al menos ${v.k} de ${p.total}.`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, `${p.total} tapas entre Ana y Beto; Ana tiene más`, 's');
      for (let i = 0; i < p.total; i++) s += K.c(T6x(i) + 5, 56, 4.5, i < v.k ? 'fa' : 'fn');
      s += K.l(T6x(0), 196, T6x(p.total), 196, 'lm gr') + K.t(T6x(0), 220, 0, 's tm') + K.t(T6x(p.total), 220, p.total, 's tm') + K.t(170, 234, 'lo seguro de Ana', 's ta');
      const m = Math.floor(p.total / 2) + 1;
      const fila = (y, a) => { let q = ''; for (let i = 0; i < p.total; i++) q += K.c(T6x(i) + 5, y, 4.5, i < a ? 'fa' : 'fg'); return q; };
      return s + K.f(f, fila(104, m) + K.t(330, 92, `Ana ${m}, Beto ${p.total - m}`, 's tm', 'end') + fila(146, p.total - 1) + K.t(330, 134, `Ana ${p.total - 1}, Beto 1`, 's tm', 'end'));
    },
    aviso: () => 'Busca el caso más apretado: si Ana tiene más, ¿cuál es el reparto más parejo posible? Con la mitad exacta empatarían.',
    bien: (v, p) => `Con ${v.k} y ${p.total - v.k}, Ana apenas pasa; en cualquier otro reparto tiene más. Seguro: al menos ${v.k}.`,
    lee: p => '',
  });

  // 3.7 · El cajón del archivo (en movimiento): no se sabe el valor exacto, pero sí hasta dónde llega. Se saca el cajón hasta
  // ese número y, al soltarlo, la ficha cae en su lugar.
  const K7x = n => 24 + n * 12;
  XG.suelta('archivo-extremo', {
    guia: [['drag', 'Saca el cajón hasta el número extremo que se pide y suéltalo: cae la ficha.', { tile: '●', slot: 'ahí' }]],
    alto: 212, ms: 1100,
    asa: () => ({ min: 0, max: 24, paso: 1, ini: 0, en: x => [K7x(x), 120], de: px => (px - 24) / 12, cara: (px, py) => XG.asa.h(px, py) }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.r(10, 40, 320, 60, 'fn', 6) + K.r(Math.max(12, K7x(x) - 30), 52, 30, 36, 'fc', 4) + K.t(Math.max(12, K7x(x) - 30) + 15, 76, x, 's');
      s += K.l(K7x(0), 170, K7x(24), 170, 'lm gr');
      for (let n = 0; n <= 24; n++) s += K.l(K7x(n), 165, K7x(n), 175, 'lm') + (n % 2 ? '' : K.t(K7x(n), 192, n, 's tm'));
      if (f > 0) { const y = 20 + 140 * Math.min(1, f * 1.3); s += K.r(K7x(x) - 10, y - 14, 20, 14, f >= 1 ? (x === t.r ? 'bien' : 'mal') : 'fo', 3); }
      return s;
    },
    falla: (t, x) => ((/mínimo/.test(t.q) ? x > t.r : x < t.r) ? 'Se puede llegar más lejos: lleva los demás al otro extremo.' : 'Ahí ya no cabe: revisa la condición con ese número.'),
    cuenta: t => t.c,
  });

  return { primo, ways, exCumple };
})();

// XG.tacto no copia `vive` al registro: se marca aquí para que estas escenas cuenten como juegos en movimiento.
['lupa-eslabon', 'ruleta-dicho', 'rectangulo-abogado', 'dado-abogado', 'expediente-precios'].forEach(g => { if (GAMES[g]) GAMES[g].vive = true; });
;
//#archivo js/games/cn-cts.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-cts» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNCTS = (() => {
  const R = Math.round, cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);
  const r1 = x => Math.round(x * 10) / 10;
  const idx = (x, n) => cl(R(x), 0, n - 1);
  const bio = (x, y, s, nombre, o) => (typeof BIO !== 'undefined' && BIO[nombre] && s > 0.02 ? `<g data-bio="1">${BIO.en(x, y, s, nombre, o)}</g>` : '');
  const G = txt => [['drag', txt, { tile: '●', slot: 'ahí' }]];
  const pt = (K, x, y, cls, r = 2.5) => `<circle class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  const aro = (K, x, y, r, cls = 'lg') => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  const sello = (K, x, y, w, ok, txt) => K.r(x - w / 2, y - 15, w, 22, ok ? 'bien' : 'mal', 5) + K.t(x, y, txt, 's');

  // ══ icf-cn-cts-1 · Salud y tecnología ══

  // 1 · El botiquín (ensayo): tres personas y, para cada una, tres salidas (solo reposo, antibiótico, vacuna). Al lanzar se ve
  // qué les pasa a los microbios: el antibiótico solo acaba con las bacterias y la vacuna solo sirve antes del contagio.
  const BO = { x: [108, 198, 288], y: v => 186 - v * 24, op: ['solo reposo', 'antibiótico', 'vacuna'] };
  const boBien = c => (c.sano ? 2 : c.bac ? 1 : 0);
  const boFin = (c, o) => (c.sano ? (o === 2 ? 'protegido' : 'se contagia') : c.bac ? (o === 1 ? 'sana' : 'no sana') : (o === 0 ? 'se recupera' : o === 1 ? 'sigue igual' : 'llegó tarde'));
  const boOk = (v, p) => p.casos.every((c, i) => idx(v['c' + i], 3) === boBien(c));
  const boMal = (c, o) => {
    if (c.bac) return o === 2 ? 'Una vacuna prepara las defensas antes de la infección: a una herida que ya está infectada no la cura.' : 'Esa herida la infectan bacterias, células vivas que se siguen dividiendo: el reposo solo no las frena.';
    if (c.sano) return o === 1 ? 'El sarampión es de virus: un antibiótico no lo detiene, ni antes ni después del contagio.' : 'Al niño sano todavía se le pueden preparar las defensas: sin nada, el virus lo encuentra desprevenido.';
    return o === 1 ? 'La gripa la causa un virus y el antibiótico solo ataca bacterias: al virus no le hace nada y, de paso, favorece a las bacterias resistentes.' : 'La vacuna enseña a las defensas antes del contagio: a quien ya está enfermo no lo cura.';
  };
  XG.ensayo('cts-botiquin', {
    guia: G('Sube o baja la ficha de cada persona hasta lo que le sirve. Luego toca ▶ y mira qué pasa.'),
    pie: 'Escoge qué recibe cada persona y lanza.', alto: () => 262, ms: 2600, lanza: () => [312, 238],
    ini: p => Object.fromEntries(p.casos.map((_, i) => ['c' + i, 0])),
    asas: p => p.casos.map((_, i) => ({ k: 'c' + i, min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [BO.x[i], BO.y(v['c' + i])], de: (x, y) => (186 - y) / 24 })),
    logra: (v, p) => boOk(v, p),
    resultado: (v, p) => p.casos.map((c, i) => `${c.c}: ${boFin(c, idx(v['c' + i], 3))}`).join('. ') + '.',
    sol: p => Object.fromEntries(p.casos.map((c, i) => ['c' + i, boBien(c)])),
    texto: p => p.casos.map(c => `${c.c.toLowerCase()}: ${BO.op[boBien(c)]}`).join('; '),
    aviso(v, p) { const i = p.casos.findIndex((c, j) => idx(v['c' + j], 3) !== boBien(c)); return i < 0 ? 'Cada remedio sirve para una sola cosa.' : boMal(p.casos[i], idx(v['c' + i], 3)); },
    bien: () => 'Antibiótico para la bacteria, vacuna antes de que llegue el virus y, para la gripa que ya empezó, reposo: cada remedio sirve para lo suyo.',
    lee: () => '',
    dib(v, K, p, t, mem) {
      const u = suave(t);
      let s = '';
      BO.op.forEach((o, i) => { s += K.t(8, BO.y(i) + 4, o, 's tm', 'start') + K.l(84, BO.y(i), 312, BO.y(i), 'ls d'); });
      p.casos.forEach((c, i) => {
        const cx = BO.x[i], o = idx(v['c' + i], 3);
        s += K.t(cx, 14, c.n, 's') + K.t(cx, 28, c.m, 's tm');
        if (c.sano && o === 2 && t > 0) s += K.f(u, K.arc(cx - 8, 62, 24, -65, 65, 'lo gr'));
        s += bio(cx - 8, 62, 1.1, 'persona');
        for (let q = 0; q < 6; q++) {
          const my = 44 + q * 6.5, mx = cx + 22 + (q % 2) * 9;
          if (c.sano) { const lejos = o === 2 ? 1 - u * 0.25 : 1 - u; s += pt(K, lerp(cx + 6, cx + 30, lejos) + (q % 2) * 7, my, 'fv', 2.6 * (o === 2 ? 1 - u * 0.6 : 1)); }
          else if (c.bac) s += bio(mx, my, 0.24 * (o === 1 ? 1 - u : 1 + u * 0.3), 'bacteria') || pt(K, mx, my, 'fo', 3 * (o === 1 ? 1 - u : 1));
          else s += pt(K, mx, my, 'fv', 2.6 * (o === 0 ? 1 - u * 0.85 : 1));
        }
        s += K.l(cx, BO.y(0), cx, BO.y(2), 'lm gr');
        if (t >= 1) s += sello(K, cx, 110, 86, o === boBien(c), boFin(c, o));
      });
      mem.rastros.forEach((r, j) => { s += K.t(8, 236 + j * 12, `intento ${j + 1}: ${p.casos.filter((c, i) => idx(r.v['c' + i], 3) === boBien(c)).length} de ${p.casos.length} bien`, 's tm', 'start'); });
      return s;
    },
  });

  // 2 · Quedan las resistentes (tacto, viva): cien bacterias, unas pocas ya resistentes. El antibiótico mata a casi todas las
  // sensibles y las que quedan se multiplican por igual. Se marca cuántas de cada cien resistirán; al comprobar, se ve.
  const qrFin = p => { const viv = 100 - p.res - p.mata; return { viv, fin: R(100 * p.res / (p.res + viv)) }; };
  XG.tacto('cts-quedan-resistentes', {
    guia: G('Arrastra la ficha de la barra hasta cuántas de cada 100 bacterias serán resistentes al final.'),
    pie: 'Marca cuántas de cada 100 serán resistentes.', alto: () => 248, vive: true, ms: 2800,
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 100, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [30 + v.n * 2.8, 226], de: x => (x - 30) / 2.8 }],
    ok: (v, p) => v.n === qrFin(p).fin,
    sol: p => ({ n: qrFin(p).fin }),
    texto: p => { const q = qrFin(p); return `${q.fin} de cada 100: quedan ${p.res} resistentes entre ${p.res + q.viv} sobrevivientes`; },
    vivo: v => `Tu marca: ${v.n} resistentes de cada 100`,
    aviso(v, p) {
      const q = qrFin(p);
      if (v.n === p.res || v.n < p.res + 3) return 'Las resistentes son las mismas solo mientras nadie se multiplica: como murieron casi todas las sensibles, ahora son una parte mucho mayor de las que quedan.';
      return v.n < q.fin ? 'Quedaron vivas pocas bacterias y buena parte de ellas resiste: compara las resistentes con las sobrevivientes, no con las 100 del comienzo.' : 'No todas las sensibles murieron: las que quedaron también se multiplican. Compara las resistentes con todas las sobrevivientes.';
    },
    bien(v, p) { const q = qrFin(p); return `Sobrevivieron ${q.viv} sensibles y ${p.res} resistentes: ${p.res} de ${p.res + q.viv} es ${q.fin} de cada 100. El antibiótico no creó resistentes: mató a las demás.`; },
    lee(v, p) { return `al final: ${qrFin(p).fin} resistentes de cada 100`; },
    dib(v, K, p, f, mem) {
      const q = qrFin(p), a = cl(f / 0.45, 0, 1), b = cl((f - 0.55) / 0.45, 0, 1), ok = R(v.n) === q.fin;
      let s = K.r(92, 8, 156, 152, 'fc', 14) + pt(K, 16, 40, 'fF', 4) + K.t(26, 44, 'resistente', 's tm', 'start') + pt(K, 16, 60, 'fa', 4) + K.t(26, 64, 'sensible', 's tm', 'start');
      for (let i = 0; i < 100; i++) {
        const o = (i * 37) % 100, w = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.2 + i) * 0.8, x = 103 + (i % 10) * 15 + w, y = 18 + Math.floor(i / 10) * 15 - w;
        if (o < p.res + q.viv) s += pt(K, x, y, o < p.res ? 'fF' : 'fa', 4);
        else if (b > 0) s += pt(K, x, y, o < q.viv + q.fin ? 'fF' : 'fa', 4 * b);
        else s += pt(K, x, y, 'fa', 4 * (1 - a));
      }
      if (f > 0 && f < 1) s += K.t(170, 182, f < 0.5 ? 'pasa el antibiótico…' : 'las que quedan se multiplican…', 's tm');
      if (f >= 1) s += sello(K, 170, 182, 216, ok, `quedaron ${q.fin} resistentes de cada 100`);
      s += K.t(170, 206, `tu marca: ${K.n(v.n)} de cada 100`, 's') + K.l(30, 226, 310, 226, 'lm gr');
      for (let g = 0; g <= 100; g += 25) s += K.l(30 + g * 2.8, 222, 30 + g * 2.8, 230, 'lm');
      return s;
    },
  });

  // 3 · Más enfermos y menos riesgo (tacto): 400 vacunados y 40 sin vacunar, dibujados persona por persona. Se mueven los
  // enfermos vacunados hasta que sean más que los otros y, aun así, su riesgo sea varias veces menor.
  const rmOk = (v, p) => v.c > p.casos && v.c * p.sin * p.veces === p.casos * p.vac;
  XG.tacto('cts-riesgo-mas-casos', {
    guia: G('Arrastra la ficha: cambia cuántos vacunados se enferman. Al comprobar se ven los dos riesgos.'),
    pie: 'Mueve los enfermos vacunados.', alto: () => 244, ms: 1500,
    ini: () => ({ c: 0 }),
    asas: () => [{ k: 'c', min: 0, max: 40, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [20 + v.c * 7.5, 222], de: x => (x - 20) / 7.5 }],
    ok: (v, p) => rmOk(v, p),
    sol: p => ({ c: p.casos * p.vac / (p.sin * p.veces) }),
    texto: p => { const c = p.casos * p.vac / (p.sin * p.veces); return `${c} enfermos de ${p.vac}: ${r1(c * 100 / p.vac)} por cada 100, frente a ${r1(p.casos * 100 / p.sin)} por cada 100`; },
    vivo: v => `enfermos vacunados: ${v.c}`,
    aviso(v, p) {
      if (v.c <= p.casos) return 'Así no hay más enfermos vacunados que sin vacunar: el caso que se pide es justo el que parece darle la razón a la frase.';
      return v.c * p.sin * p.veces > p.casos * p.vac ? `Con ${v.c} enfermos de ${p.vac}, el riesgo de los vacunados no alcanza a ser ${p.veces} veces menor: pasa cada grupo a «por cada 100» y compara.` : `El riesgo de los vacunados te quedó más de ${p.veces} veces menor: pasa cada grupo a «por cada 100» y compara.`;
    },
    bien: (v, p) => `${v.c} de ${p.vac} son ${r1(v.c * 100 / p.vac)} por cada 100; ${p.casos} de ${p.sin} son ${r1(p.casos * 100 / p.sin)} por cada 100. Hay más enfermos vacunados, pero su riesgo es ${p.veces} veces menor: el grupo era mucho más grande.`,
    lee: (v, p) => `${r1(v.c * 100 / p.vac)} y ${r1(p.casos * 100 / p.sin)} por cada 100`,
    dib(v, K, p, f) {
      const c = R(v.c), ok = rmOk({ c }, p);
      let s = K.t(114, 16, `vacunados: ${p.vac}`, 's') + K.t(282, 16, `sin vacunar: ${p.sin}`, 's');
      for (let i = 0; i < p.vac; i++) s += pt(K, 18 + (i % 25) * 8, 34 + Math.floor(i / 25) * 8, (i * 149) % p.vac < c ? 'fF' : 'fa');
      for (let i = 0; i < p.sin; i++) s += pt(K, 266 + (i % 5) * 8, 34 + Math.floor(i / 5) * 8, (i * 7) % p.sin < p.casos ? 'fF' : 'fa');
      s += K.t(114, 176, `enfermos: ${c}`, 's') + K.t(282, 110, `enfermos: ${p.casos}`, 's');
      s += K.f(f, K.t(114, 192, `${r1(c * 100 / p.vac)} por cada 100`, 's tg') + K.t(282, 126, `${r1(p.casos * 100 / p.sin)} por cada 100`, 's tg'));
      if (f >= 1) s += sello(K, 282, 160, 98, ok, ok ? `${p.veces} veces menor` : 'no cumple');
      s += K.l(20, 222, 320, 222, 'lm gr');
      for (let g = 0; g <= 40; g += 10) s += K.l(20 + g * 7.5, 218, 20 + g * 7.5, 226, 'lm');
      return s;
    },
  });

  // 4 · Ver por dentro (tacto): tres pacientes esperan; cada uno se lleva hasta la máquina que muestra lo que hay que ver
  // (rayos X, ecografía o resonancia). Al comprobar, cada carril dice si esa técnica servía.
  const VP = { y: [64, 108, 152], mx: [110, 200, 290], nom: ['rayos X', 'ecografía', 'resonancia'] };
  const vpX = v => (v < 1 ? 28 + v * 82 : 110 + (v - 1) * 90);
  const vpMal = (meta, o) => {
    if (o === 0) return 'Falta llevar a alguien a su máquina: cada paciente necesita la técnica que muestra lo que hay que ver.';
    if (meta === 1) return 'Para saber si un hueso se rompió sirve la técnica cuya energía atraviesa la carne y se detiene en el hueso.';
    if (meta === 2) return o === 1 ? 'Los rayos X llevan energía que puede dañar el ADN: en un embarazo se evitan si hay otra forma de mirar.' : 'Para ver a un bebé antes de nacer basta la técnica más sencilla y segura, la que trabaja con sonido.';
    return 'Un ligamento es tejido blando: los rayos X lo atraviesan casi sin mostrarlo y el sonido no llega bien. Busca la técnica que retrata tejidos blandos con imanes.';
  };
  XG.tacto('cts-ver-por-dentro', {
    guia: G('Arrastra a cada paciente por su carril hasta la máquina que muestra lo que hay que ver.'),
    pie: 'Lleva a cada paciente a su máquina.', alto: () => 236, ms: 1300,
    ini: p => Object.fromEntries(p.pac.map((_, i) => ['m' + i, 0])),
    asas: p => p.pac.map((_, i) => ({ k: 'm' + i, min: 0, max: 3, paso: 1, teclaH: true, en: v => [vpX(v['m' + i]), VP.y[i]], de: x => (x < 110 ? (x - 28) / 82 : 1 + (x - 110) / 90),
      cara: (x, y) => `<g class="xp-tok"><circle cx="${R(x)}" cy="${R(y)}" r="14"/></g>` + bio(x, y + 2, 0.6, 'persona') })),
    ok: (v, p) => p.pac.every((c, i) => v['m' + i] === c[1]),
    sol: p => Object.fromEntries(p.pac.map((c, i) => ['m' + i, c[1]])),
    texto: p => p.pac.map(c => `${c[0].split(':')[0]}: ${VP.nom[c[1] - 1]}`).join('; '),
    aviso(v, p) { const i = p.pac.findIndex((c, j) => v['m' + j] !== c[1]); return i < 0 ? 'Cada técnica muestra algo distinto.' : vpMal(p.pac[i][1], idx(v['m' + i], 4)); },
    bien: () => 'Rayos X para el hueso, sonido para el bebé e imanes para el tejido blando: cada técnica ve algo distinto y tiene su cuidado.',
    lee: () => '',
    dib(v, K, p, f) {
      let s = '';
      VP.mx.forEach((x, j) => {
        s += K.l(x, 50, x, 172, 'ls d') + K.t(x, 228, VP.nom[j], 's');
        if (j === 0) s += K.r(x - 15, 182, 30, 28, 'fz', 3) + K.l(x - 8, 204, x + 8, 188, 'la gr') + pt(K, x - 8, 204, 'fc', 3.4) + pt(K, x + 8, 188, 'fc', 3.4);
        else if (j === 1) s += pt(K, x - 12, 196, 'fA', 4) + K.arc(x - 12, 196, 9, -50, 50, 'la') + K.arc(x - 12, 196, 16, -50, 50, 'la') + K.arc(x - 12, 196, 23, -50, 50, 'la');
        else s += pt(K, x, 196, 'fa', 15) + pt(K, x, 196, 'fc', 7);
      });
      p.pac.forEach((c, i) => {
        const y = VP.y[i], o = v['m' + i], px = vpX(o), bien = R(o) === c[1];
        s += K.t(14, y - 19, c[0], 's', 'start') + K.l(28, y, 290, y, 'lm') + pt(K, px, y, 'fa', 11);
        if (f >= 1) s += K.r(px - 17, y - 17, 34, 34, bien ? 'bien' : 'mal', 8);
        s += K.f(f, K.t(326, y - 19, bien ? 'se ve bien' : 'no es la indicada', `s ${bien ? 'to' : 'tf'}`, 'end'));
      });
      return s;
    },
  });

  // 5 · Dos pueblos y pocas dosis (tacto): en cada pueblo ronda un microbio distinto. Se reparten las dosis; al comprobar,
  // el brote corre en los dos. El más contagioso pide más vacunados: repartir por igual no sirve.
  const DP = { x0: [33, 199], ord: Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 61 + 13) % 100) - ((b * 61 + 13) % 100)) };
  const dpFrena = (r0, v) => r0 * (100 - v) <= 100;
  const dpEnf = (r0, v, g) => { const re = r0 * (100 - v) / 100; let n = 0; for (let k = 0; k <= g; k++) n += Math.pow(re, k); return Math.min(R(100 - v), R(n)); };
  const dpOk = (v, p) => dpFrena(p.pueblos[0].r0, v.a) && dpFrena(p.pueblos[1].r0, v.b) && v.a + v.b <= p.dosis;
  XG.tacto('cts-dos-pueblos', {
    guia: G('Arrastra las dos fichas: reparte las dosis entre los pueblos. El brote corre al comprobar.'),
    pie: 'Reparte las dosis entre los dos pueblos.', alto: () => 256, ms: 2400,
    ini: p => ({ ...p.ini }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 100, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [DP.x0[i] + v[k] * 1.08, 190], de: x => (x - DP.x0[i]) / 1.08, limita: v => v.a + v.b <= p.dosis })),
    ok: (v, p) => dpOk(v, p),
    sol: p => ({ a: 100 - 100 / p.pueblos[0].r0, b: 100 - 100 / p.pueblos[1].r0 }),
    texto: p => p.pueblos.map(q => `${q.n}: ${100 - 100 / q.r0} vacunados de cada 100`).join('; '),
    vivo: (v, p) => `dosis usadas: ${v.a + v.b} de ${p.dosis}`,
    aviso(v, p) {
      const i = dpFrena(p.pueblos[0].r0, v.a) ? 1 : 0, q = p.pueblos[i], vac = i ? v.b : v.a, otro = i ? v.a : v.b, sobra = dpFrena(p.pueblos[1 - i].r0, otro + 0) && dpFrena(p.pueblos[1 - i].r0, otro - 10);
      return `En ${q.n} cada enfermo puede contagiar a ${q.r0}: con ${vac} de cada 100 vacunados todavía contagia a ${r1(q.r0 * (100 - vac) / 100)}, y el brote crece.${sobra ? ' Al otro pueblo le sobran dosis.' : ''}`;
    },
    bien: (v, p) => `En ${p.pueblos[0].n} basta proteger a ${v.a} de cada 100; en ${p.pueblos[1].n}, a ${v.b}: así cada enfermo contagia, cuando más, a una persona. Más contagioso el microbio, más vacunados hacen falta.`,
    lee: (v, p) => p.pueblos.map((q, i) => `${q.n}: ${dpFrena(q.r0, i ? v.b : v.a) ? 'se apaga' : 'crece'}`).join(' · '),
    dib(v, K, p, f) {
      let s = '';
      p.pueblos.forEach((q, i) => {
        const x0 = DP.x0[i], vac = cl(i ? v.b : v.a, 0, 100), cx = x0 + 54, enf = f > 0 ? dpEnf(q.r0, vac, Math.floor(f * 5)) : 0, lib = DP.ord.filter(c => (c * 37) % 100 >= vac);
        const malos = new Set(lib.slice(0, enf));
        s += K.t(cx, 16, q.n, 's') + K.t(cx, 30, `cada enfermo contagia a ${q.r0}`, 's tm') + K.r(x0 - 12, 36, 132, 124, 'fc', 8);
        for (let c = 0; c < 100; c++) s += pt(K, x0 + (c % 10) * 12, 44 + Math.floor(c / 10) * 12, malos.has(c) ? 'fF' : (c * 37) % 100 < vac ? 'fA' : 'fz', 3.6);
        s += K.t(cx, 174, `vacunados: ${K.n(vac)} de 100`, 's') + K.l(x0, 190, x0 + 108, 190, 'lm gr');
        if (f >= 1) s += sello(K, cx, 242, 136, dpFrena(q.r0, vac), dpFrena(q.r0, vac) ? `se apaga: ${enf} enfermos` : `crece: ${enf} enfermos`);
      });
      s += K.t(170, 218, `dosis usadas: ${K.n(v.a + v.b)} de ${p.dosis}`, 's tm');
      return s;
    },
  });

  // 6 · La vacuna a tiempo (ensayo): una línea de días. Las vacunas llegan un día, el brote otro, y las defensas tardan en
  // quedar listas. Se escoge el día de la vacuna y se deja correr el mes: la vacuna previene, no cura.
  const vaX = d => 30 + d * 10;
  const vaFin = (d, p) => (d < p.llega ? 'sin' : d + p.tarda <= p.brote ? 'lista' : d <= p.brote ? 'medias' : 'tarde');
  XG.ensayo('cts-vacuna-a-tiempo', {
    guia: G('Arrastra la ficha hasta el día de la vacuna. Luego toca ▶ y deja correr los días.'),
    pie: 'Escoge el día de la vacuna y lanza.', alto: () => 250, ms: 3000, lanza: () => [312, 82],
    ini: p => ({ ...p.ini }),
    asas: () => [{ k: 'd', min: 0, max: 28, paso: 2, teclaH: true, cara: XG.asa.h, en: v => [vaX(v.d), 198], de: x => (x - 30) / 10 }],
    logra: (v, p) => vaFin(v.d, p) === 'lista',
    resultado(v, p) {
      const r = vaFin(v.d, p);
      if (r === 'lista') return `Vacunada el día ${v.d}: el día ${p.brote} sus defensas ya estaban listas y no se enfermó.`;
      if (r === 'sin') return `El día ${v.d} todavía no habían llegado las vacunas: quedó sin vacunar y se enfermó.`;
      if (r === 'medias') return `Vacunada el día ${v.d}: al llegar el brote sus defensas iban a medias y se enfermó.`;
      return `El brote llegó antes que la vacuna: se enfermó el día ${p.brote}, y vacunarla después no la curó.`;
    },
    sol: p => ({ d: p.brote - p.tarda }),
    texto: p => `entre el día ${p.llega} y el día ${p.brote - p.tarda}: así las defensas están listas cuando llega el brote`,
    aviso(v, p) {
      const r = vaFin(v.d, p);
      if (r === 'sin') return 'Antes de ese día no hay vacunas en el puesto de salud: mira cuándo llegan.';
      if (r === 'tarde') return 'Una vacuna previene: puesta cuando el virus ya llegó, no cura a quien se enfermó.';
      return 'La vacuna no protege el mismo día: enseña a las defensas, y eso toma tiempo. Cuenta hacia atrás desde la llegada del brote.';
    },
    bien: (v, p) => `Vacunada el día ${v.d}, tuvo ${p.brote - v.d} días para preparar sus defensas antes del brote. La vacuna sirve antes de que llegue el virus, no después.`,
    lee: () => '',
    dib(v, K, p, t, mem) {
      const d = v.d, dia = t * 28, r = vaFin(R(d / 2) * 2, p), def = t > 0 && d >= p.llega ? cl((dia - d) / p.tarda, 0, 1) : 0, llego = t > 0 && dia >= p.brote, u = llego ? cl((dia - p.brote) / 4, 0, 1) : 0;
      let s = '';
      if (t >= 1) s += pt(K, 56, 60, r === 'lista' ? 'fo' : 'ff', 30);
      s += bio(56, 62, 1.5, 'persona') + K.t(110, 38, 'defensas', 's tm', 'start') + K.r(110, 44, 170, 12, 'fc', 6) + K.r(110, 44, 170 * def, 12, 'fo', 6);
      if (llego) for (let q = 0; q < 5; q++) s += pt(K, lerp(140, r === 'lista' ? 96 : 70, u) + (q % 2) * 8, 66 + q * 7, 'fv', 3);
      if (t >= 1) s += sello(K, 200, 98, 150, r === 'lista', r === 'lista' ? 'no se enfermó' : 'se enfermó');
      s += K.l(30, 160, 312, 160, 'lm');
      for (let q = 0; q <= 28; q += 2) s += K.l(vaX(q), 160, vaX(q), q % 4 ? 164 : 167, 'lm') + (q % 4 ? '' : K.t(vaX(q), 180, q, 's tm'));
      s += K.t(14, 150, 'día', 's tm', 'start');
      s += K.l(vaX(p.llega), 160, vaX(p.llega), 128, 'lm') + K.t(vaX(p.llega) + 4, 126, 'llegan las vacunas', 's tm', 'start');
      s += K.l(vaX(p.brote), 160, vaX(p.brote), 128, 'lf') + K.t(vaX(p.brote) + 4, 126, 'llega el brote', 's tf', 'start');
      mem.rastros.forEach(q => { s += K.l(vaX(q.v.d), 152, vaX(q.v.d), 168, 'lf gr'); });
      s += K.l(vaX(d), 160, vaX(d), 186, 'la') + K.t(30, 232, `vacuna: día ${K.n(d)}`, 's', 'start');
      if (t > 0 && t < 1) s += K.l(vaX(dia), 134, vaX(dia), 160, 'la gr');
      return s;
    },
  });

  // 7 · Cuántas veces más riesgo (suelta, en movimiento): dos grupos de tamaños distintos. Se apuesta cuántas veces mayor es
  // el riesgo sin protección y se suelta: cada grupo se convierte en «por cada 100» y los casos se encienden.
  const vrR = g => g[0] * 100 / g[1];
  const vrMeta = t => vrR(t.b) / vrR(t.a);
  XG.suelta('cts-veces-riesgo', {
    guia: G('Sube la ficha hasta cuántas veces mayor crees que es el riesgo y suéltala.'),
    alto: 236, ms: 1900, pie: 'Sube la ficha y suéltala.',
    asa: () => ({ min: 1, max: 20, paso: 1, ini: 1, cara: XG.asa.v, en: x => [170, 196 - (x - 1) * 8], de: (px, py) => 1 + (196 - py) / 8 }),
    meta: t => vrMeta(t),
    falla: (t, x) => (x < vrMeta(t) ? 'El riesgo sin protección es todavía más veces mayor: pasa cada grupo a casos por cada 100 y divide un riesgo entre el otro.' : 'Te pasaste: no compares los casos sueltos; pasa cada grupo a casos por cada 100 y divide un riesgo entre el otro.'),
    cuenta: t => `$${vrR(t.b)}\\% \\div ${vrR(t.a)}\\% = ${vrMeta(t)}$ veces`,
    dib(t, x, K, p, f) {
      const u = suave(f), m = vrMeta(t);
      let s = '';
      [[t.a, t.na, 22], [t.b, t.nb, 228]].forEach(([g, nom, x0]) => {
        const n = R(vrR(g) * u);
        s += K.t(x0 + 45, 16, nom, 's') + K.t(x0 + 45, 31, `${g[0]} de ${g[1]}`, 's tm');
        for (let i = 0; i < 100; i++) s += pt(K, x0 + (i % 10) * 10, 48 + Math.floor(i / 10) * 10, (i * 37) % 100 < n ? 'fF' : 'fz', 3);
        if (f >= 1) s += K.t(x0 + 45, 160, `${vrR(g)} de cada 100`, 's tg');
      });
      s += K.l(170, 44, 170, 196, 'lm gr');
      [1, 5, 10, 15, 20].forEach(q => { s += K.l(164, 196 - (q - 1) * 8, 176, 196 - (q - 1) * 8, 'lm') + K.t(160, 200 - (q - 1) * 8, q, 's tm', 'end'); });
      s += K.t(184, 200 - (x - 1) * 8, `× ${x}`, 's', 'start');
      if (f >= 1) s += sello(K, 170, 224, 150, x === m, `${m} veces mayor`);
      return s;
    },
  });

  // ══ icf-cn-cts-2 · Recursos y ambiente ══

  // 1 · Los bombillos de la casa (ensayo): ocho bombillos viejos. Se cambian por LED los menos posibles para que el mes no
  // pase de la meta; al lanzar, el contador corre el mes entero.
  const bbK = (k, p) => ((p.n - k) * p.wI + k * p.wL) * p.h * p.dias / 1000;
  const bbOk = (k, p) => bbK(k, p) <= p.meta && (k === 0 || bbK(k - 1, p) > p.meta);
  XG.ensayo('cts-bombillos-casa', {
    guia: G('Arrastra la ficha: los bombillos a su izquierda pasan a LED. Luego toca ▶ y corre el mes.'),
    pie: 'Escoge cuántos bombillos cambias y lanza.', alto: () => 264, ms: 2400, lanza: () => [312, 184],
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.k * 37, 124], de: x => (x - 22) / 37 }],
    logra: (v, p) => bbOk(v.k, p),
    resultado: (v, p) => `Con ${v.k} LED, los ${p.n} bombillos gastaron ${r1(bbK(v.k, p))} kWh en el mes.${bbK(v.k, p) > p.meta ? ' Se pasa de la meta.' : bbOk(v.k, p) ? '' : ' Cumple, pero se podía con menos cambios.'}`,
    sol(p) { let k = 0; while (k < p.n && !bbOk(k, p)) k++; return { k }; },
    texto(p) { let k = 0; while (k < p.n && !bbOk(k, p)) k++; return `${k} bombillos LED: quedan ${r1(bbK(k, p))} kWh al mes`; },
    aviso: (v, p) => (bbK(v.k, p) > p.meta ? 'Todavía gasta más que la meta: calcula cuántos kWh ahorra en el mes cada bombillo que cambias (kilovatios por horas por días).' : 'Cumple la meta, pero sobran cambios: se pedían los menos bombillos posibles.'),
    bien(v, p) { const a = p.wI * p.h * p.dias / 1000, b = p.wL * p.h * p.dias / 1000; return `Cada bombillo viejo gasta ${r1(a)} kWh al mes y cada LED, ${r1(b)}: cada cambio ahorra ${r1(a - b)} kWh. Con ${v.k} cambios quedan ${r1(bbK(v.k, p))} kWh.`; },
    lee(v, p) { const a = p.wI * p.h * p.dias / 1000, b = p.wL * p.h * p.dias / 1000; return `$${p.n - v.k} \\times ${r1(a)} + ${v.k} \\times ${r1(b)} = ${r1(bbK(v.k, p))}\\text{ kWh}$`; },
    dib(v, K, p, t, mem) {
      const k = R(v.k), kwh = bbK(k, p), ok = bbOk(k, p);
      let s = K.r(8, 30, 324, 78, 'fc', 8) + K.t(170, 20, `${p.n} bombillos, ${p.h} horas al día`, 's tm');
      for (let i = 0; i < p.n; i++) {
        const bx = 40 + i * 37, led = i < k;
        if (t > 0) s += K.f(0.45, pt(K, bx, 68, 'fg', led ? 13 : 18));
        s += K.l(bx, 30, bx, 52, 'lm') + K.r(bx - 4, 52, 8, 6, 'fz', 2) + (led ? pt(K, bx, 65, 'fa', 7) + K.t(bx, 96, 'LED', 's tm') : pt(K, bx, 68, 'fG', 10));
      }
      s += K.t(170, 152, `LED: ${k} · viejos: ${p.n - k}`, 's');
      s += K.r(20, 164, 200, 40, t >= 1 ? (ok ? 'bien' : 'mal') : 'fc', 6) + K.t(30, 180, 'contador del mes', 's tm', 'start') + K.t(30, 196, `${r1(kwh * t)} kWh`, 's', 'start') + K.t(212, 196, `día ${R(t * p.dias)}`, 's tm', 'end');
      s += K.t(120, 220, `meta: ${p.meta} kWh o menos`, 's tg');
      mem.rastros.forEach((r, j) => { s += K.t(20, 236 + j * 12, `intento ${j + 1}: ${K.n(r.v.k)} LED, ${r1(bbK(R(r.v.k), p))} kWh`, 's tm', 'start'); });
      return s;
    },
  });

  // 2 · La balanza del CO₂ (tacto): a un lado, el CO₂ que suelta una moto en el año; al otro, los árboles que se siembran.
  // La balanza está trabada: al comprobar se suelta y solo queda quieta si los árboles absorben justo lo que la moto suelta.
  const caCo2 = p => p.km / p.cada * p.kg;
  XG.tacto('cts-co2-arboles', {
    guia: G('Arrastra la ficha para sembrar árboles. La balanza se suelta cuando compruebes.'),
    pie: 'Siembra los árboles que equilibran la balanza.', alto: () => 244, ms: 1700,
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 40, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + v.n * 7, 224], de: x => (x - 30) / 7 }],
    ok: (v, p) => v.n * p.arbol === caCo2(p),
    sol: p => ({ n: caCo2(p) / p.arbol }),
    texto: p => `$${caCo2(p)} \\div ${p.arbol} = ${caCo2(p) / p.arbol}$ árboles`,
    vivo: v => `árboles sembrados: ${v.n}`,
    aviso: (v, p) => (v.n * p.arbol < caCo2(p) ? 'Los árboles absorben menos de lo que suelta la moto en el año: saca primero los kilogramos de CO₂ de todos los kilómetros.' : 'Sembraste de más: compensar es absorber lo mismo que se suelta. Revisa cuántos kilogramos suelta la moto en el año.'),
    bien: (v, p) => `La moto suelta ${p.km} ÷ ${p.cada} × ${p.kg} = ${caCo2(p)} kg de CO₂ al año, y ${v.n} árboles absorben ${v.n} × ${p.arbol} = ${v.n * p.arbol} kg: queda compensada.`,
    lee: (v, p) => `suelta ${caCo2(p)} kg · absorben ${v.n * p.arbol} kg`,
    dib(v, K, p, f) {
      const n = R(v.n), co2 = caCo2(p), ok = n * p.arbol === co2, ang = cl((co2 - n * p.arbol) / co2 * 14, -9, 9) * suave(f);
      let s = K.t(12, 20, 'CO₂ de la moto', 's tm', 'start') + K.t(328, 20, 'CO₂ que absorben', 's tm', 'end');
      s += K.p([[170, 138], [157, 178], [183, 178]], 'fz') + K.l(100, 178, 240, 178, 'lm');
      if (f <= 0) s += K.l(60, 140, 60, 178, 'ls d') + K.l(274, 140, 274, 178, 'ls d');
      s += `<g transform="rotate(${K.n(-ang)} 170 138)">` + K.l(60, 138, 280, 138, 'la gr') + K.r(22, 132, 76, 6, 'fz', 2) + K.r(222, 132, 104, 6, 'fz', 2);
      s += (bio(60, 110, 1.3, 'nube') || pt(K, 60, 112, 'fM', 18)) + K.t(60, 116, 'CO₂', 's');
      for (let i = 0; i < n; i++) { const x = 230 + (i % 10) * 10, y = 121 - Math.floor(i / 10) * 15; s += bio(x, y, 0.3, 'arbol') || K.r(x - 1, y, 2, 10, 'fz', 1) + pt(K, x, y - 2, 'fo', 4.5); }
      s += '</g>';
      s += K.f(f, K.t(60, 48, `${co2} kg`, 's tg') + K.t(274, 48, `${n * p.arbol} kg`, 's tg'));
      if (f >= 1) s += sello(K, 170, 200, 110, ok, ok ? 'en equilibrio' : 'se inclina');
      s += K.t(14, 204, `árboles: ${n}`, 's', 'start') + K.l(30, 224, 310, 224, 'lm gr');
      for (let g = 0; g <= 40; g += 10) s += K.l(30 + g * 7, 220, 30 + g * 7, 228, 'lm');
      return s;
    },
  });

  // 3 · Las franjas del invernadero (tacto, viva): la luz entra y el calor del suelo sube; cada franja de gases devuelve una
  // parte. Se dejan las franjas con las que el planeta queda habitable: ni helado (sin gases) ni recalentado (con exceso).
  const inT = (c, p) => p.sin + p.sube * c;
  XG.tacto('cts-invernadero-capas', {
    guia: G('Sube o baja la ficha: pones o quitas franjas de gases. El termómetro se destapa al comprobar.'),
    pie: 'Pon o quita franjas de gases de invernadero.', alto: () => 240, vive: true, ms: 1800,
    ini: p => ({ ...p.ini }),
    asas: () => [{ k: 'c', min: 0, max: 6, paso: 1, cara: XG.asa.v, en: v => [36, 166 - v.c * 18], de: (x, y) => (166 - y) / 18 }],
    ok: (v, p) => inT(v.c, p) === p.meta,
    sol: p => ({ c: (p.meta - p.sin) / p.sube }),
    texto: p => `${(p.meta - p.sin) / p.sube} franjas: $${p.sin} + ${(p.meta - p.sin) / p.sube} \\times ${p.sube} = ${p.meta}$ °C`,
    vivo: v => `franjas de gases: ${v.c}`,
    aviso(v, p) {
      if (v.c === 0) return 'Sin gases de invernadero todo el calor del suelo se escapa al espacio y el planeta se hiela: el efecto invernadero es necesario; el problema es su exceso.';
      return inT(v.c, p) < p.meta ? 'Con tan pocos gases se escapa demasiado calor y el planeta queda más frío de lo que se pide.' : 'Con tantos gases se queda más calor del necesario y el planeta se recalienta: ese exceso es el problema de hoy.';
    },
    bien: (v, p) => `Con ${v.c} franjas el planeta queda a ${p.meta} °C. Sin gases estaría a ${p.sin} °C, helado; con más de la cuenta, se recalienta. El invernadero es necesario; su exceso es el problema.`,
    lee: (v, p) => `${v.c} franjas: ${inT(v.c, p)} °C`,
    dib(v, K, p, f, mem) {
      const c = R(v.c), T = inT(c, p), ok = T === p.meta, rl = mem.reloj || 0, ty = x => 180 - (x - p.sin) / (p.sube * 6) * 120;
      let s = pt(K, 268, 24, 'fG', 13) + K.l(256, 34, 200, 196, 'lg d') + K.l(250, 30, 110, 196, 'lg d') + K.t(12, 18, `franjas de gases: ${c}`, 's', 'start');
      s += K.r(8, 196, 324, 38, f >= 1 ? (T < 0 ? 'ag2' : T > p.meta + 10 ? 'ff' : 'fo') : 'fz', 6);
      for (let i = 0; i < c; i++) s += K.r(60, 154 - i * 18, 230, 12, 'fa', 6);
      for (let j = 0; j < 6; j++) {
        const ph = (rl * 0.35 + j * 0.17) % 1, x = 80 + j * 36;
        if (j < c) { const tope = 166 - (j % Math.max(1, c)) * 18; s += pt(K, x, 196 - (196 - tope) * (1 - Math.abs(2 * ph - 1)), 'fF', 3); }
        else s += K.f(1 - ph, pt(K, x, 196 - 186 * ph, 'fF', 3));
      }
      s += K.l(312, 60, 312, 180, 'lm gr') + pt(K, 312, 186, 'fF', 6) + K.f(f, K.l(312, 182, 312, lerp(180, ty(T), suave(f)), 'lf gr'));
      s += K.t(312, 50, f > 0 ? `${R(lerp(p.sin, T, suave(f)))} °C` : '? °C', 's');
      if (f >= 1 && ok) s += bio(110, 190, 0.5, 'arbol') + bio(230, 192, 0.5, 'mata');
      s += f >= 1 ? sello(K, 170, 222, 190, ok, T < 0 ? 'todo congelado' : ok ? 'agua líquida y vida' : T < p.meta ? 'demasiado frío' : 'demasiado caliente') : K.t(170, 220, 'suelo', 's tm');
      return s;
    },
  });

  // 4 · Las tres canecas (tacto): cinco residuos sobre la mesa. Cada uno baja por su carril hasta su destino: compost,
  // reciclaje o punto especial.
  const TC = { x: [100, 154, 208, 262, 316], nom: ['compost', 'reciclaje', 'punto especial'], y: v => (v < 1 ? 62 + v * 52 : 114 + (v - 1) * 40) };
  const tcIcono = (K, q, x, y) => {
    if (q === 'c') return K.arc(x, y - 6, 9, 200, 340, 'lg gr');
    if (q === 'b') return K.r(x - 3.5, y - 6, 7, 13, 'fa', 2) + K.r(x - 1.5, y - 11, 3, 6, 'fa', 1);
    if (q === 'p') return K.r(x - 8, y - 4, 16, 8, 'fz', 2) + K.r(x + 8, y - 2, 2.5, 4, 'fk', 1);
    if (q === 'h') return bio(x, y, 0.42, 'hoja') || K.p([[x - 8, y], [x, y - 6], [x + 8, y], [x, y + 6]], 'fo');
    return K.r(x - 5, y - 7, 10, 14, 'fM', 2);
  };
  const tcMal = (meta, o) => {
    if (o === 0) return 'Quedó un residuo sobre la mesa: cada uno tiene su lugar.';
    if (meta === 1) return 'Lo que viene de seres vivos lo descomponen bacterias y hongos: puede volverse abono en vez de ocupar otra caneca.';
    if (meta === 2) return 'El vidrio y las latas limpios se funden y vuelven a ser materia prima: ni se descomponen ni son peligrosos.';
    return 'La pila tiene metales que contaminan el agua y el suelo: no puede ir con lo que se vuelve abono ni con lo que se recicla.';
  };
  XG.tacto('cts-tres-canecas', {
    guia: G('Baja cada ficha por su carril hasta el lugar al que va ese residuo.'),
    pie: 'Baja cada residuo a su lugar.', alto: () => 222, ms: 1200,
    ini: p => Object.fromEntries(p.items.map((_, i) => ['r' + i, 0])),
    asas: p => p.items.map((_, i) => ({ k: 'r' + i, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [TC.x[i], TC.y(v['r' + i])], de: (x, y) => (y < 114 ? (y - 62) / 52 : 1 + (y - 114) / 40) })),
    ok: (v, p) => p.items.every((it, i) => v['r' + i] === it[2]),
    sol: p => Object.fromEntries(p.items.map((it, i) => ['r' + i, it[2]])),
    texto: p => p.items.map(it => `${it[0]}: ${TC.nom[it[2] - 1]}`).join('; '),
    aviso(v, p) { const i = p.items.findIndex((it, j) => v['r' + j] !== it[2]); return i < 0 ? 'Cada residuo tiene su lugar.' : tcMal(p.items[i][2], idx(v['r' + i], 4)); },
    bien: () => 'Lo orgánico se vuelve compost, el vidrio y la lata vuelven a ser materia prima y la pila va aparte por sus metales. Y antes de separar, lo mejor es no producir el residuo.',
    lee: () => '',
    dib(v, K, p, f) {
      let s = K.t(14, 66, 'mesa', 's tm', 'start') + K.l(84, 62, 330, 62, 'lm');
      TC.nom.forEach((n, j) => { s += K.r(8, 97 + j * 40, 324, 34, 'fc', 6) + K.t(14, 118 + j * 40, n, 's tm', 'start'); });
      p.items.forEach((it, i) => {
        const x = TC.x[i], y = TC.y(v['r' + i]), bien = R(v['r' + i]) === it[2];
        s += K.t(x - 6, 14, it[0], 's') + tcIcono(K, it[1], x - 6, 36) + K.l(x, 62, x, 194, 'ls d');
        s += f >= 1 ? K.r(x - 15, y - 15, 30, 30, bien ? 'bien' : 'mal', 8) : pt(K, x, y, 'fa', 11);
        if (f >= 1) s += tcIcono(K, it[1], x, y + 2);
      });
      return s;
    },
  });

  // 5 · Cuándo se pagan los paneles (tacto): el costo es una línea horizontal; el ahorro acumulado está oculto. Se lleva la
  // bandera al año en que el ahorro alcanza el costo; al comprobar, la línea del ahorro sube y se ve dónde se cruzan.
  const psAnual = p => p.ahorro * 12 / 1000;
  const psY = m => 172 - m * 4.5;
  XG.tacto('cts-panel-se-paga', {
    guia: G('Arrastra la bandera hasta el año en que el ahorro acumulado iguala lo que costaron los paneles.'),
    pie: 'Lleva la bandera al año en que los paneles se pagan.', alto: () => 240, ms: 1900,
    ini: () => ({ a: 0 }),
    asas: () => [{ k: 'a', min: 0, max: 20, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.a * 14, 208], de: x => (x - 40) / 14 }],
    ok: (v, p) => v.a * p.ahorro * 12 === p.costo * 1000,
    sol: p => ({ a: p.costo / psAnual(p) }),
    texto: p => `$${p.costo} \\div ${psAnual(p)} = ${p.costo / psAnual(p)}$ años`,
    vivo: v => `bandera en el año ${v.a}`,
    aviso: (v, p) => (v.a * psAnual(p) < p.costo ? `Para el año ${v.a} el ahorro acumulado todavía no alcanza el costo: pasa el ahorro de cada mes a ahorro por año.` : `En el año ${v.a} los paneles ya llevaban tiempo pagados: pasa el ahorro mensual a anual y mira cuántos años suman el costo.`),
    bien: (v, p) => `${p.ahorro} mil al mes son ${psAnual(p)} millones al año, y ${p.costo} ÷ ${psAnual(p)} = ${v.a} años. Hasta ahí los paneles son un costo que se va pagando; después, cada recibo más barato es beneficio.`,
    lee: (v, p) => `año ${v.a}: ahorro acumulado de ${r1(v.a * psAnual(p))} millones`,
    dib(v, K, p, f) {
      const px = 40 + v.a * 14, an = psAnual(p), ok = R(v.a) * an === p.costo, u = suave(f), lado = v.a > 16 ? -14 : 14;
      let s = K.l(40, 172, 324, 172, 'lm') + K.l(40, 172, 40, 34, 'lm');
      for (let m = 0; m <= 30; m += 10) s += K.l(36, psY(m), 40, psY(m), 'lm') + K.t(34, psY(m) + 4, `${m} M`, 's tm', 'end');
      for (let a = 0; a <= 20; a += 5) s += K.l(40 + a * 14, 172, 40 + a * 14, 176, 'lm') + K.t(40 + a * 14, 190, a, 's tm');
      s += K.t(326, 160, 'años', 's tm', 'end');
      s += K.l(40, psY(p.costo), 324, psY(p.costo), 'lf d') + K.t(322, psY(p.costo) + 15, 'costo de los paneles', 's tf', 'end');
      s += K.f(f, K.l(40, 172, 40 + 280 * u, psY(an * 20 * u), 'lo gr') + (f >= 1 ? K.t(318, psY(an * 20) + 16, 'ahorro acumulado', 's to', 'end') + pt(K, 40 + p.costo / an * 14, psY(p.costo), 'fG', 5) : ''));
      s += K.l(px, 172, px, 46, 'la') + K.p([[px, 46], [px + lado, 52], [px, 58]], 'fA');
      if (f >= 1) s += sello(K, 122, 30, 150, ok, ok ? 'ahí se pagan' : 'ahí no se pagan');
      s += K.t(170, 234, `bandera en el año ${K.n(v.a)}`, 's');
      return s;
    },
  });

  // 6 · La isla y sus fuentes (ensayo): una gráfica de barras da los gramos de CO₂ por kWh del diésel y del sol. Se pasa a
  // solar la menor parte de la energía con la que la isla no supera su meta de toneladas, y se deja correr el mes.
  const ifKg = (s, p) => p.kwh * (p.gD * (100 - s) + p.gS * s) / 100000;
  const ifOk = (s, p) => ifKg(s, p) <= p.meta * 1000 && (s === 0 || ifKg(s - 10, p) > p.meta * 1000);
  const ifSol = p => { let s = 0; while (s < 100 && !ifOk(s, p)) s += 10; return s; };
  XG.ensayo('cts-isla-fuentes', {
    guia: G('Arrastra la ficha: decide qué parte de la energía pasa a solar. Luego toca ▶ y corre el mes.'),
    pie: 'Escoge la parte solar y lanza.', alto: () => 264, ms: 2600, lanza: () => [312, 240],
    ini: () => ({ s: 0 }),
    asas: () => [{ k: 's', min: 0, max: 100, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [40 + v.s * 2.34, 214], de: x => (x - 40) / 2.34 }],
    logra: (v, p) => ifOk(v.s, p),
    resultado: (v, p) => `Con ${v.s} % solar, la isla soltó ${r1(ifKg(v.s, p) / 1000)} toneladas de CO₂ en el mes.${ifKg(v.s, p) > p.meta * 1000 ? ' Se pasa de la meta.' : ifOk(v.s, p) ? '' : ' Cumple, pero se podía cambiando menos.'}`,
    sol: p => ({ s: ifSol(p) }),
    texto: p => `${ifSol(p)} % solar: ${r1(ifKg(ifSol(p), p) / 1000)} toneladas al mes`,
    aviso: (v, p) => (ifKg(v.s, p) > p.meta * 1000 ? 'Lee cada barra con su escala (a mitad de tramo vale la mitad del salto), multiplica los kWh de cada fuente por sus gramos y pasa el total a toneladas.' : 'Cumple, pero pasó a solar más energía de la necesaria: se pedía la menor parte posible.'),
    bien(v, p) { const kS = p.kwh * v.s / 100, kD = p.kwh - kS; return `${kD} kWh × ${p.gD} g + ${kS} kWh × ${p.gS} g = ${ifKg(v.s, p) * 1000} g, que son ${r1(ifKg(v.s, p) / 1000)} toneladas. Ninguna fuente sale en cero, pero no todas pesan igual.`; },
    lee(v, p) { const kS = p.kwh * v.s / 100, kD = p.kwh - kS; return `$${kD} \\times ${p.gD} + ${kS} \\times ${p.gS}\\text{ g} = ${r1(ifKg(v.s, p) / 1000)}\\text{ t}$`; },
    dib(v, K, p, t, mem) {
      const sp = cl(v.s, 0, 100), ton = ifKg(R(sp / 10) * 10, p) / 1000, ok = ifOk(R(sp / 10) * 10, p), gy = g => 150 - g * 0.15;
      let s = K.t(10, 16, 'g de CO₂ por cada kWh', 's tm', 'start');
      for (let q = 0; q <= 800; q += 200) s += K.l(40, gy(q), 134, gy(q), 'ls') + K.t(36, gy(q) + 4, q, 's tm', 'end');
      s += K.r(52, gy(p.gD), 26, p.gD * 0.15, 'fz', 2) + K.r(96, gy(p.gS), 26, p.gS * 0.15, 'fG', 2) + K.t(65, 166, 'diésel', 's tm') + K.t(109, 166, 'solar', 's tm');
      s += K.t(328, 18, `diésel: ${K.n(100 - sp)} %`, 's', 'end') + K.t(328, 34, `solar: ${K.n(sp)} %`, 's', 'end');
      s += K.r(150, 150, 180, 20, 'ag', 4) + K.p([[158, 150], [186, 120], [312, 120], [326, 150]], 'fg') + K.r(174, 92, 30, 28, 'fz', 2) + K.r(192, 68, 7, 24, 'fz', 1);
      for (let q = 0; q < Math.ceil((100 - sp) / 20); q++) s += K.f(0.7 - q * 0.1, pt(K, 196 + q * 3, 58 - q * 9 - ((t * 5) % 1) * 6, 'fM', 4 + q));
      for (let i = 0; i < R(sp / 10); i++) { const x = 216 + (i % 5) * 19, y = 100 + Math.floor(i / 5) * 12; s += K.p([[x, y + 8], [x + 4, y], [x + 16, y], [x + 12, y + 8]], 'fA'); }
      s += t >= 1 ? sello(K, 240, 190, 176, ok, `${r1(ton)} toneladas de CO₂`) : K.t(240, 190, t > 0 ? `CO₂ del mes: ${r1(ton * t)} t` : `${p.kwh} kWh al mes · CO₂: ?`, 's');
      s += K.t(8, 218, 'sol', 's tm', 'start') + K.l(40, 214, 274, 214, 'lm gr');
      for (let q = 0; q <= 100; q += 10) s += K.l(40 + q * 2.34, 210, 40 + q * 2.34, 218, 'lm');
      mem.rastros.forEach((r, j) => { s += K.t(14, 238 + j * 12, `intento ${j + 1}: ${K.n(r.v.s)} % solar, ${r1(ifKg(R(r.v.s / 10) * 10, p) / 1000)} t`, 's tm', 'start'); });
      return s;
    },
  });

  // 7 · El contador del mes (suelta, en movimiento): un aparato, su potencia, su tiempo de uso al día y los días. Se apuesta
  // cuántos kWh marcará el contador y se suelta: el disco gira y la columna sube hasta lo que de verdad gastó.
  const ckMeta = t => t.w * t.min * t.dias / 60000;
  XG.suelta('cts-contador-kwh', {
    guia: G('Sube la marca hasta los kWh que crees que gastará el aparato y suéltala: el contador corre.'),
    alto: 236, ms: 2100, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 1, ini: 0, cara: XG.asa.v, en: x => [262, 200 - x * 2.6], de: (px, py) => (200 - py) / 2.6 }),
    meta: t => ckMeta(t),
    falla: (t, x) => `El contador marcó ${x < ckMeta(t) ? 'más' : 'menos'} que tu apuesta: pasa los vatios a kilovatios y el tiempo de cada día a horas antes de multiplicar por los días.`,
    cuenta: t => `$${t.w / 1000} \\times ${t.min % 60 ? `\\tfrac{${t.min}}{60}` : t.min / 60} \\times ${t.dias} = ${ckMeta(t)}\\text{ kWh}$`,
    dib(t, x, K, p, f) {
      const m = ckMeta(t), u = suave(f), y = 200 - x * 2.6;
      let s = K.r(10, 30, 152, 104, 'fc', 8) + K.t(22, 52, t.n, 's', 'start') + K.t(22, 74, `potencia: ${t.w} W`, 's tm', 'start');
      s += K.t(22, 94, `${t.min % 60 ? `${t.min} min` : `${t.min / 60} h`} cada día`, 's tm', 'start') + K.t(22, 114, `durante ${t.dias} días`, 's tm', 'start');
      s += pt(K, 86, 172, 'fc', 18) + K.sec(86, 172, 18, f * 720, f * 720 + 50, 'fA') + pt(K, 86, 172, 'fk', 2.5);
      s += K.t(216, 36, 'kWh', 's tm') + K.r(196, 44, 40, 156, 'fc', 6) + K.r(197, 200 - m * 2.6 * u, 38, m * 2.6 * u, 'ag2', 2);
      for (let q = 0; q <= 60; q += 10) s += K.l(190, 200 - q * 2.6, 196, 200 - q * 2.6, 'lm') + K.t(186, 204 - q * 2.6, q, 's tm', 'end');
      s += K.l(196, y, 250, y, 'lf') + K.t(282, y + 4, `${x} kWh`, 's', 'start');
      if (f >= 1) s += sello(K, 86, 220, 140, x === m, `gastó ${m} kWh`);
      return s;
    },
  });

  // ══ icf-cn-cts-3 · Decisiones con evidencia ══

  // 1 · La escalera de las pruebas (tacto): cuatro pruebas de que una crema sirve. Cada una sube a su escalón, de la más
  // débil a la más sólida: un caso, muchos casos sin comparar, un experimento con control, muchos estudios que coinciden.
  const EP = { x: [78, 148, 218, 288], y: v => 200 - v * 40 };
  XG.tacto('cts-escalera-prueba', {
    guia: G('Sube cada ficha a su escalón: abajo la prueba más débil, arriba la más sólida.'),
    pie: 'Sube cada prueba a su escalón.', alto: () => 232, ms: 1200,
    ini: p => Object.fromEntries(p.items.map((_, i) => ['e' + i, 0])),
    asas: p => p.items.map((_, i) => ({ k: 'e' + i, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [EP.x[i], EP.y(v['e' + i])], de: (x, y) => (200 - y) / 40 })),
    ok: (v, p) => p.items.every((it, i) => v['e' + i] === it[2]),
    sol: p => Object.fromEntries(p.items.map((it, i) => ['e' + i, it[2]])),
    texto: p => [...p.items].sort((a, b) => a[2] - b[2]).map(it => `${it[0]} ${it[1]}`).join(' < '),
    aviso(v, p) {
      const de = n => v['e' + p.items.findIndex(it => it[2] === n)];
      if (de(0) > 0) return 'Lo que le pasó a una sola persona pudo ser casualidad, o habría mejorado igual: es el escalón más bajo.';
      if (de(1) >= de(2)) return 'Muchos testimonios siguen sin compararse con nadie: no dicen cuántos habrían mejorado de todos modos. Suben poco.';
      if (de(2) >= de(3)) return 'Un solo experimento, por bueno que sea, pesa menos que muchos estudios distintos que llegan a lo mismo.';
      return 'Ordénalas con dos preguntas: ¿se comparó con un grupo que no lo recibió? ¿Lo encontraron varios estudios? En cada escalón va una sola.';
    },
    bien: () => 'Un caso puede ser casualidad; cien casos siguen sin comparación; un experimento con grupo de control descarta la casualidad, y lo más sólido es que muchos estudios coincidan.',
    lee: () => '',
    dib(v, K, p, f) {
      let s = K.t(6, EP.y(3) + 4, 'sólida', 's to', 'start') + K.t(6, EP.y(0) + 4, 'débil', 's tf', 'start') + K.ar(24, EP.y(0) - 14, 24, EP.y(3) + 14, 'lm');
      for (let q = 0; q < 4; q++) s += K.r(50, EP.y(q) + 15, 280, 4, 'fz', 2);
      p.items.forEach((it, i) => {
        const x = EP.x[i], y = EP.y(v['e' + i]), bien = R(v['e' + i]) === it[2];
        s += K.t(x, 16, it[0], 's') + K.t(x, 30, it[1], 's') + K.l(x, 40, x, 214, 'ls d');
        s += f >= 1 ? K.r(x - 15, y - 15, 30, 30, bien ? 'bien' : 'mal', 8) : pt(K, x, y, 'fa', 11);
      });
      return s;
    },
  });

  // 2 · Habrían mejorado igual (tacto): un grupo que no usó nada muestra qué parte mejora sola. Con eso se marca cuántos de
  // los compradores de la pulsera habrían mejorado sin ella. Al comprobar se ve cuánto le queda de verdad a la pulsera.
  const msSol = p => p.comp * p.solos / p.nada;
  XG.tacto('cts-mejoran-solos', {
    guia: G('Arrastra la ficha: marca cuántos compradores habrían mejorado igual, sin la pulsera.'),
    pie: 'Marca cuántos habrían mejorado sin la pulsera.', alto: () => 242, ms: 1500,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.comp, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + v.n * 280 / p.comp, 220], de: x => (x - 30) * p.comp / 280 }],
    ok: (v, p) => v.n * p.nada === p.comp * p.solos,
    sol: p => ({ n: msSol(p) }),
    texto: p => `${msSol(p)} de ${p.comp}: la misma parte que mejoró sola en el otro grupo (${p.solos} de ${p.nada})`,
    vivo: (v, p) => `habrían mejorado igual: ${v.n} de ${p.comp}`,
    aviso(v, p) {
      if (v.n === 0) return 'Parte de la gente mejora sola, sin usar nada: el dolor sube y baja. El grupo que no usó nada te dice qué parte.';
      if (v.n === p.solos) return `Tomaste los ${p.solos} del otro grupo, pero ese grupo era de ${p.nada} y los compradores son ${p.comp}: compara en proporción, no en cantidad.`;
      return `Mira qué parte del grupo que no usó nada mejoró sola y aplica esa misma parte a los ${p.comp} compradores.`;
    },
    bien: (v, p) => `Sin usar nada mejora ${p.solos} de ${p.nada}; esa misma parte de ${p.comp} compradores son ${v.n}. De los ${p.testi} testimonios, a la pulsera le quedan cuando más ${p.testi - v.n}: un testimonio no es prueba.`,
    lee: (v, p) => `sin pulsera habrían mejorado ${msSol(p)} de ${p.comp}`,
    dib(v, K, p, f) {
      const n = R(v.n), m = msSol(p), ok = n * p.nada === p.comp * p.solos;
      let s = K.t(76, 18, `no usaron nada: ${p.nada}`, 's') + K.t(76, 34, `mejoraron solas: ${p.solos}`, 's to') + K.t(256, 18, `compraron la pulsera: ${p.comp}`, 's') + K.t(256, 34, `testimonios: ${p.testi}`, 's ta');
      for (let i = 0; i < p.nada; i++) s += pt(K, 22 + (i % 10) * 12, 56 + Math.floor(i / 10) * 12, i < p.solos ? 'fo' : 'fz', 4);
      for (let i = 0; i < p.comp; i++) {
        const x = 202 + (i % 10) * 12, y = 56 + Math.floor(i / 10) * 12;
        s += pt(K, x, y, f >= 0.5 && i < m ? 'fo' : i < p.testi ? 'fa' : 'fz', 4) + (i < n && f < 1 ? aro(K, x, y, 5.6) : '');
      }
      s += K.f(f, K.t(170, 136, `Sin pulsera habrían mejorado ${m} de ${p.comp}`, 's tg') + K.t(170, 152, `A la pulsera le quedan, cuando más, ${p.testi - m}`, 's tm'));
      if (f >= 1) s += sello(K, 170, 178, 150, ok, ok ? 'bien contado' : 'no es esa parte');
      s += K.t(170, 200, `habrían mejorado igual: ${n} de ${p.comp}`, 's') + K.l(30, 220, 310, 220, 'lm gr');
      for (let g = 0; g <= p.comp; g += 10) s += K.l(30 + g * 280 / p.comp, 216, 30 + g * 280 / p.comp, 224, 'lm');
      return s;
    },
  });

  // 3 · Arma el experimento (ensayo): tres decisiones (cómo se reparte, qué recibe el otro grupo, quién sabe qué toma cada
  // uno). El té no hace nada: con un experimento mal armado parece que sí. Solo el bien armado deja un único cambio.
  const AE = { y: [138, 178, 218], x: [124, 208, 292], k: ['a', 'b', 'c'], fila: ['reparto', 'otro grupo', 'quién sabe'],
    op: [['por edad', 'al azar', 'cada uno elige'], ['no toma nada', 'té falso', 'sin otro grupo'], ['todos saben', 'sabe quien mide', 'nadie sabe']], bien: [1, 1, 2] };
  const aeRes = v => {
    const a = idx(v.a, 3), b = idx(v.b, 3), c = idx(v.c, 3);
    return { a, b, c, nT: 4 + (a !== 1 ? 2 : 0) + (c !== 2 ? 1 : 0) + (b !== 1 ? 1 : 0), nC: b === 2 ? null : 4 - (b === 0 ? 2 : 0) - (a !== 1 ? 1 : 0) };
  };
  const aeOk = v => AE.k.every((k, i) => v[k] === AE.bien[i]);
  XG.ensayo('cts-arma-ensayo', {
    guia: G('Mueve las tres fichas para armar el experimento. Luego toca ▶ y mira cuántos duermen mejor.'),
    pie: 'Arma el experimento con las tres fichas y lanza.', alto: () => 272, ms: 2400, lanza: () => [312, 60],
    ini: p => ({ ...p.ini }),
    asas: () => AE.k.map((k, i) => ({ k, min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [124 + v[k] * 84, AE.y[i]], de: x => (x - 124) / 84 })),
    logra: v => aeOk(v),
    resultado(v) {
      const r = aeRes(v);
      if (r.nC == null) return `Con té durmieron mejor ${r.nT} de 10, pero no hay otro grupo con quien comparar.`;
      return `Con té durmieron mejor ${r.nT} de 10; en el otro grupo, ${r.nC} de 10.${aeOk(v) ? '' : ' Pero entre los grupos cambió algo más que el té.'}`;
    },
    sol: () => ({ a: 1, b: 1, c: 2 }),
    texto: () => 'reparto al azar, un té falso idéntico para el otro grupo y que nadie sepa cuál toma (doble ciego)',
    aviso(v) {
      const r = aeRes(v);
      if (r.a === 0) return 'Si se reparte por edad, los grupos ya eran distintos antes del té: la diferencia puede venir de la edad.';
      if (r.a === 2) return 'Si cada quien elige su grupo, al té se van los que más confían en él: los grupos quedan distintos desde el comienzo.';
      if (r.b === 0) return 'Quien no toma nada sabe que no recibe remedio y no espera mejorar: la diferencia puede ser puro efecto de la expectativa.';
      if (r.b === 2) return 'Sin otro grupo no se sabe cuántos habrían dormido mejor de todos modos.';
      return 'Si alguien sabe quién toma el té de verdad, lo que espera se cuela en lo que siente o en lo que anota.';
    },
    bien: () => 'Al azar, con un té falso idéntico y sin que nadie sepa cuál toma: lo único distinto entre los grupos es el té. Y así se ve que no aportó: 4 de 10 en los dos.',
    lee(v) { const r = aeRes(v); return r.nC == null ? `con té: ${r.nT} de 10` : `con té: ${r.nT} de 10 · otro grupo: ${r.nC} de 10`; },
    dib(v, K, p, t, mem) {
      const r = aeRes(v), u = suave(t);
      let s = K.t(72, 16, 'toman el té', 's') + K.t(218, 16, ['no toman nada', 'toman té falso', 'sin otro grupo'][r.b], 's');
      [[24, r.nT], [170, r.nC]].forEach(([x0, n]) => {
        if (n == null) return;
        for (let i = 0; i < 10; i++) { const x = x0 + (i % 5) * 24, y = 46 + Math.floor(i / 5) * 28; s += (i < R(n * u) ? pt(K, x, y, 'fo', 12) : '') + (bio(x, y, 0.5, 'persona') || pt(K, x, y, 'fa', 6)); }
      });
      if (t >= 1) s += K.t(72, 106, `mejor: ${r.nT} de 10`, 's') + K.t(218, 106, r.nC == null ? 'sin comparación' : `mejor: ${r.nC} de 10`, 's');
      AE.k.forEach((k, i) => {
        const y = AE.y[i];
        s += K.t(8, y + 4, AE.fila[i], 's tm', 'start') + K.l(124, y, 292, y, 'lm gr');
        AE.op[i].forEach((o, j) => { s += K.t(AE.x[j], y - 18, o, `s ${idx(v[k], 3) === j ? '' : 'tm'}`) + K.l(AE.x[j], y - 4, AE.x[j], y + 4, 'lm'); });
      });
      mem.rastros.forEach((q, j) => { const w = aeRes(q.v); s += K.t(8, 246 + j * 11, `intento ${j + 1}: ${w.nT} de 10 con té${w.nC == null ? '' : ` y ${w.nC} de 10 sin él`}`, 's tm', 'start'); });
      return s;
    },
  });

  // 4 · Las que nadie encuestó (tacto): la encuesta solo llegó a las que siguen comprando. Las que dejaron la crema están
  // tapadas. Se marca qué parte de todas la recomienda; al comprobar se destapan.
  const fcSol = p => (p.siRec + p.dejoRec) * 100 / (p.sigue + p.dejo);
  XG.tacto('cts-faltan-callados', {
    guia: G('Arrastra la ficha: marca cuántas de cada 100 clientas, contando a todas, recomiendan la crema.'),
    pie: 'Marca cuántas de cada 100 la recomiendan.', alto: () => 242, ms: 1700,
    ini: () => ({ r: 0 }),
    asas: () => [{ k: 'r', min: 0, max: 100, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [30 + v.r * 2.8, 220], de: x => (x - 30) / 2.8 }],
    ok: (v, p) => v.r * (p.sigue + p.dejo) === (p.siRec + p.dejoRec) * 100,
    sol: p => ({ r: fcSol(p) }),
    texto: p => `${p.siRec + p.dejoRec} de ${p.sigue + p.dejo}: ${fcSol(p)} de cada 100`,
    vivo: v => `tu marca: ${v.r} de cada 100`,
    aviso: (v, p) => (v.r * p.sigue === p.siRec * 100 ? 'Esa parte sale solo de las que siguen comprando: a las que dejaron la crema nadie les preguntó, y son la mayoría. La muestra está sesgada.' : 'Cuenta a todas las que la probaron, las que siguen y las que la dejaron, y cuántas de todas ellas la recomiendan.'),
    bien: (v, p) => `De ${p.sigue + p.dejo} que la probaron la recomiendan ${p.siRec} + ${p.dejoRec} = ${p.siRec + p.dejoRec}: ${v.r} de cada 100. Preguntar solo a quienes siguen comprando deja por fuera a casi todas las inconformes.`,
    lee: (v, p) => `${p.siRec + p.dejoRec} de ${p.sigue + p.dejo} la recomiendan`,
    dib(v, K, p, f) {
      const N = p.sigue + p.dejo, tot = p.siRec + p.dejoRec, ok = R(v.r) * N === tot * 100, cs = p.sigue / 10;
      let s = K.r(29, 26, 14 * cs, 134, 'fa', 6) + K.t(30 + 7 * cs, 18, `siguen: ${p.sigue}`, 's') + K.t(216, 18, `la dejaron: ${p.dejo} (sin encuestar)`, 's tm');
      for (let i = 0; i < N; i++) {
        const x = 37 + Math.floor(i / 10) * 14, y = 34 + (i % 10) * 13;
        s += i < p.sigue ? pt(K, x, y, i < p.siRec ? 'fA' : 'fz', 4) : pt(K, x, y, f >= 0.5 ? (((i - p.sigue) * 7) % p.dejo < p.dejoRec ? 'fA' : 'fz') : 'fc', 4);
      }
      s += f >= 1 ? sello(K, 170, 180, 230, ok, `la recomiendan ${tot} de ${N}`) : K.t(170, 180, 'azul: la recomienda', 's tm');
      s += K.t(170, 200, `tu marca: ${K.n(v.r)} de cada 100`, 's') + K.l(30, 220, 310, 220, 'lm gr');
      for (let g = 0; g <= 100; g += 25) s += K.l(30 + g * 2.8, 216, 30 + g * 2.8, 224, 'lm');
      return s;
    },
  });

  // 5 · Ranas y dengue (tacto, viva): donde hay más ranas hay más dengue. Hay pocas jornadas de trabajo: se pueden gastar
  // sacando ranas o tapando tanques. Solo lo segundo baja los casos: el agua quieta es la causa de las dos cosas.
  const rdCasos = (v, p) => (p.tanques - v.t) * p.hoy / p.tanques;
  XG.tacto('cts-ranas-dengue', {
    guia: G('Con las dos fichas decides cuántas ranas sacas y cuántos tanques tapas. Comprueba al final.'),
    pie: 'Reparte las jornadas entre sacar ranas y tapar tanques.', alto: () => 256, vive: true, ms: 2000,
    ini: () => ({ r: 0, t: 0 }),
    asas: p => [['r', 206], ['t', 236]].map(([k, y]) => ({ k, min: 0, max: p.tanques, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [70 + v[k] * 34, y], de: x => (x - 70) / 34, limita: v => v.r + v.t <= p.jornadas })),
    ok: (v, p) => rdCasos(v, p) <= p.meta && v.r + v.t <= p.jornadas,
    sol: p => ({ r: 0, t: p.jornadas }),
    texto: p => `todas las jornadas a tapar tanques: quedan ${p.tanques - p.jornadas} destapados y ${rdCasos({ t: p.jornadas }, p)} casos`,
    vivo: (v, p) => `jornadas usadas: ${v.r + v.t} de ${p.jornadas}`,
    aviso: v => (v.r > 0 ? 'Sacar ranas no baja el dengue: ranas y dengue van juntos porque a los dos los trae el agua quieta. Esas jornadas se perdieron.' : 'Mientras haya tanques destapados siguen naciendo zancudos: quedaron jornadas sin usar en lo que de verdad causa los casos.'),
    bien: (v, p) => `El agua quieta es la causa común: atrae a las ranas y cría a los zancudos. Con ${v.t} tanques tapados quedan ${rdCasos(v, p)} casos; sacar ranas no cambiaba nada.`,
    lee: (v, p) => `${rdCasos(v, p)} casos de dengue al mes`,
    dib(v, K, p, f, mem) {
      const r = R(v.r), t = R(v.t), rl = mem.reloj || 0, casos = rdCasos({ t }, p), ok = casos <= p.meta && r + t <= p.jornadas;
      let s = K.t(12, 20, `hoy: ${p.hoy} casos de dengue al mes`, 's', 'start') + (f >= 1 ? sello(K, 100, 46, 180, ok, `el próximo mes: ${casos} casos`) : K.t(12, 42, 'el próximo mes: ?', 's tm', 'start'));
      for (let i = 0; i < p.tanques; i++) {
        const x = 40 + i * 52, tapado = i >= p.tanques - t;
        s += K.r(x - 16, 96, 32, 34, 'fz', 3) + K.r(x - 14, 100, 28, 28, 'ag', 2);
        if (tapado) s += K.r(x - 19, 90, 38, 7, 'fM', 3);
        else for (let q = 0; q < 3; q++) s += pt(K, x - 8 + q * 8 + Math.sin(rl * 3 + q + i) * 3, 78 - (q % 2) * 8 + Math.cos(rl * 2.3 + q) * 3, 'fk', 1.4);
        if (i >= r) s += K.f(tapado ? 1 - f : 1, bio(x, 152, 0.5, 'rana') || pt(K, x, 152, 'fo', 7));
      }
      s += K.f(f, K.t(170, 176, r > 0 && !ok ? 'Sacar ranas no cambió los zancudos' : 'Sin agua quieta: ni zancudos ni ranas', 's tm'));
      s += K.t(170, 191, `jornadas usadas: ${r + t} de ${p.jornadas}`, 's');
      [['r', 206, 'ranas', `sacas ${r}`], ['t', 236, 'tanques', `tapas ${t}`]].forEach(([k, y, a, b]) => {
        s += K.t(8, y + 4, a, 's tm', 'start') + K.l(70, y, 70 + p.tanques * 34, y, 'lm gr') + K.t(290, y + 4, b, 's', 'start');
        for (let q = 0; q <= p.tanques; q++) s += K.l(70 + q * 34, y - 4, 70 + q * 34, y + 4, 'lm');
      });
      return s;
    },
  });

  // 6 · El estudio que se repite (ensayo): el jarabe sí aporta unos puntos, pero el azar mueve cada estudio. Se escoge el
  // tamaño de los grupos y cinco equipos repiten el estudio: con grupos pequeños unos salen a favor y otros en contra.
  const reN = (i, p) => p.tam[idx(i, p.tam.length)];
  const reD = (i, p) => p.z.map(z => r1(p.efecto + z * 75 / Math.sqrt(reN(i, p))));
  const reFav = (i, p) => reD(i, p).filter(d => d > 0).length;
  const reOk = (i, p) => reFav(i, p) === p.z.length && (i === 0 || reFav(i - 1, p) < p.z.length);
  const reSol = p => { let i = 0; while (i < p.tam.length - 1 && !reOk(i, p)) i++; return i; };
  const reX = d => 150 + d * 4.6;
  XG.ensayo('cts-repite-estudio', {
    guia: G('Arrastra la ficha al tamaño de los grupos. Luego toca ▶: cinco equipos repiten el estudio.'),
    pie: 'Escoge el tamaño de los grupos y lanza.', alto: () => 264, ms: 2600, intentos: 4, lanza: () => [312, 160],
    ini: () => ({ i: 0 }),
    asas: p => [{ k: 'i', min: 0, max: p.tam.length - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.i * 40, 198], de: x => (x - 40) / 40 }],
    logra: (v, p) => reOk(v.i, p),
    resultado: (v, p) => `Con ${reN(v.i, p)} por grupo, ${reFav(v.i, p)} de ${p.z.length} estudios salieron a favor del jarabe.${reFav(v.i, p) < p.z.length ? ' Los demás, por azar, en contra.' : reOk(v.i, p) ? '' : ' Pero hay un tamaño menor que también lo logra.'}`,
    sol: p => ({ i: reSol(p) }),
    texto: p => `${reN(reSol(p), p)} personas por grupo: el tamaño más pequeño con el que los cinco estudios coinciden`,
    aviso: (v, p) => (reFav(v.i, p) < p.z.length ? `Con grupos pequeños el azar mueve el resultado más que los ${p.efecto} puntos del jarabe: unos estudios salen a favor y otros en contra.` : 'Los cinco coinciden, pero se pedía el grupo más pequeño que lo logre: cada voluntario de más cuesta.'),
    bien: (v, p) => `Con ${reN(v.i, p)} por grupo, el vaivén del azar ya es menor que los ${p.efecto} puntos del jarabe y los cinco estudios coinciden. En grupos pequeños, una diferencia así puede ser pura suerte.`,
    lee: (v, p) => `diferencias: ${reD(v.i, p).map(d => (d > 0 ? '+' : '') + d).join(', ')} puntos`,
    dib(v, K, p, t, mem) {
      const i = idx(v.i, p.tam.length), ds = reD(i, p), fav = reFav(i, p);
      let s = K.t(144, 40, 'gana el placebo', 's tm', 'end') + K.t(156, 40, 'gana el jarabe', 's tm', 'start') + K.l(150, 48, 150, 144, 'lm');
      s += K.l(reX(p.efecto), 48, reX(p.efecto), 144, 'lg d') + K.t(reX(p.efecto) + 4, 158, `efecto real: +${p.efecto}`, 's tg', 'start');
      ds.forEach((d, j) => {
        const y = 62 + j * 18;
        s += K.t(8, y + 4, `eq. ${j + 1}`, 's tm', 'start');
        if (t > 0 && t * ds.length > j) s += K.l(150, y, reX(d), y, 'lm') + pt(K, reX(d), y, d > 0 ? 'fo' : 'fF', 5);
      });
      if (t >= 1) s += K.t(170, 18, `${fav} de ${ds.length} a favor del jarabe`, `s ${fav === ds.length ? 'to' : 'tf'}`);
      s += K.t(14, 176, `personas por grupo: ${reN(i, p)}`, 's', 'start') + K.l(40, 198, 40 + (p.tam.length - 1) * 40, 198, 'lm gr');
      p.tam.forEach((n, j) => { s += K.l(40 + j * 40, 194, 40 + j * 40, 202, 'lm') + K.t(40 + j * 40, 226, n, 's tm'); });
      mem.rastros.forEach((q, j) => { s += K.t(14 + (j % 2) * 160, 244 + Math.floor(j / 2) * 12, `${reN(q.v.i, p)}: ${reFav(idx(q.v.i, p.tam.length), p)} de ${p.z.length} a favor`, 's tm', 'start'); });
      return s;
    },
  });

  // 7 · Los puntos que aporta (suelta, en movimiento): un grupo con el remedio y otro con placebo, a veces de tamaños
  // distintos. Se apuesta cuántos puntos aporta el remedio y se suelta: las dos columnas se llenan «por cada 100».
  const pdP = g => g[0] * 100 / g[1];
  const pdMeta = t => pdP(t.a) - pdP(t.b);
  XG.suelta('cts-puntos-diferencia', {
    guia: G('Baja la ficha hasta los puntos que crees que aporta el remedio y suéltala.'),
    alto: 240, ms: 1900, pie: 'Baja la ficha y suéltala.',
    asa: () => ({ min: 0, max: 50, paso: 5, ini: 50, cara: XG.asa.v, en: x => [282, 196 - x * 2.4], de: (px, py) => (196 - py) / 2.4 }),
    meta: t => pdMeta(t),
    falla: (t, x) => (x > pdMeta(t) ? 'En el grupo de comparación también mejoró gente: el aporte es solo lo que supera al placebo, con los dos grupos en «por cada 100».' : 'La diferencia es mayor: pasa cada grupo a «por cada 100» antes de restar.'),
    cuenta: t => `$${pdP(t.a)} - ${pdP(t.b)} = ${pdMeta(t)}\\text{ puntos}$`,
    dib(t, x, K, p, f) {
      const u = suave(f), m = pdMeta(t);
      let s = '';
      [[t.a, t.na, 82, 'fA'], [t.b, t.nb, 172, 'fz']].forEach(([g, nom, cx, cls]) => {
        const h = pdP(g) * 1.5 * u;
        s += K.t(cx, 16, nom, 's') + K.t(cx, 32, `${g[0]} de ${g[1]}`, 's tm') + K.r(cx - 22, 46, 44, 150, 'fc', 4) + K.r(cx - 21, 196 - h, 42, h, cls, 2);
        if (f >= 1) s += K.t(cx, 190 - h, `${pdP(g)} por 100`, 's tg');
      });
      if (f >= 1 && m > 0) s += K.l(127, 196 - pdP(t.a) * 1.5, 127, 196 - pdP(t.b) * 1.5, 'lg gr');
      s += K.t(282, 40, 'aporta', 's tm') + K.t(282, 56, `${x} puntos`, 's') + K.l(282, 76, 282, 196, 'lm gr');
      for (let q = 0; q <= 50; q += 10) s += K.l(277, 196 - q * 2.4, 287, 196 - q * 2.4, 'lm');
      if (f >= 1) s += sello(K, 150, 228, 190, x === m, m === 0 ? 'no aporta: 0 puntos' : `aporta ${m} puntos`);
      return s;
    },
  });

  return { boBien, dpFrena, reD, ifKg };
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
//#archivo js/games/organelos-escena.js
// Preicfes · Ciencias · mundo «Dentro de la Célula» (spec 2026-12-01-preicfes-cn-organelos): partes de la célula, respiración
// celular, fotosíntesis, alimento y enzimas. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo
// que armó el estudiante. Va después de conteo-escena.js y proposiciones-escena.js (usa sus armazones).
//   og-arma-celula     params { tipo: 'animal'|'vegetal', puntos: [parte], metas, fichas, mira, ok }         (XG.rotula)
//   og-quien-hace      params { et, metas, fichas, mira, ok }                                                 (XG.renglones)
//   og-convierte       params { piezas: [{ k, et, va, falta, sobra }], bien }              v { [k]: 0|1 }  dentro o fuera
//   og-caben           params { grande, chico, uno, otro, max }                             v { n }        cuántos caben en fila
//   og-apaga           params { organos: [k], apaga: k }                                     v { [k]: 0|1 }  cuál se apaga
//   og-tamanos         (XG.renglones)       og-bacteria  (XG.frases)
//   og-lanza-tarea     params { tiros: [{ q, r }] }   r: 1 a 4 (PARTES)
//   og-ecuacion        params { metas: [entra, entra, sale, sale], fichas, ok }   (en cualquier orden dentro de cada lado)
//   og-camino-o2       params { metas, fichas, mira, ok }                                                     (XG.rotula)
//   og-reparte-mito    (XG.renglones)
//   og-corredor        params { tabla: [[actividad, porciones por minuto]], min, total }      v { a }
//   og-mete            params { g, max }                                                      v { o, c, h }  moléculas
//   og-respiran        (XG.frases)          og-fermenta (XG.renglones)    og-sube-oxigeno (XG.ascensor)
//   og-entradas        params { metas: [hoja, hoja, raíz, raíz], fichas, ok }
//   og-cloroplastos    params { partes: [{ t, x, y, si, no }], falta, ok }                                    (XG.marca)
//   og-lampara         params { cuentas: [n, n, n] }                                          v { a, b, c }  1 cerca · 3 lejos
//   og-dia-noche       params { noche }                                                       v { o, c }     0 entra · 1 sale
//   og-ciclo           params { metas: [baja, baja, sube, sube], fichas, ok }
//   og-frases-foto     (XG.frases)          og-azucar-destino (XG.renglones)
//   og-burbujas        params { tiros: [{ q, r, c }] }
//   og-cadena          params { metas: [3 de almidón, 3 de proteína], fichas, ok }
//   og-plato           params { comidas: [{ k, et, da: [c, p, g] }], meta: [c, p, g], max }   v { [k] }  porciones
//   og-digestion       (XG.renglones)
//   og-encaja          params { enzimas: [nombre], metas: [sustancia], fichas, mira, ok }                     (XG.rotula)
//   og-temperatura     params { tubos: [{ et, l1, l2, va }] }                                 v { t0, t1, t2 }  0 nada · 1 poco · 2 normal
//   og-proteinas, og-frases-enzima  (XG.frases)
//   og-corta           params { tiros: [{ q, n, k }] }   cortes para trozos de k piezas
(() => {
  const R = Math.round, n2 = x => Math.round(x * 100) / 100, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${n2(x)}" cy="${n2(y)}" rx="${n2(Math.max(0, rx))}" ry="${n2(Math.max(0, ry))}"/>`;
  const ruta = (d, cls) => `<path class="${cls}" d="${d}"/>`;
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.mira[i]; };
  // Organelos dibujados: mitocondria (con su membrana plegada), cloroplasto (con pilas verdes), núcleo y ribosomas.
  const mito = (K, x, y, s = 1) => el(x, y, 17 * s, 10 * s, 'ff') + K.pl([[x - 11 * s, y], [x - 7 * s, y - 5 * s], [x - 3 * s, y + 5 * s], [x + 1 * s, y - 5 * s], [x + 5 * s, y + 5 * s], [x + 9 * s, y - 2 * s]], 'lf');
  const cloro = (K, x, y, s = 1) => el(x, y, 16 * s, 10 * s, 'fo') + [-7, 0, 7].map(d => K.l(x + d * s, y - 5 * s, x + d * s, y + 5 * s, 'lo')).join('');
  const nucleo = (K, x, y, r = 20) => K.c(x, y, r, 'fv') + K.c(x + r * 0.25, y - r * 0.2, r * 0.28, 'fv');
  const ribos = (K, l) => l.map(([x, y]) => K.c(x, y, 2.4, 'fk')).join('');

  // ============================================================================================ 1 · las partes de la célula
  // Célula animal o vegetal con una línea desde cada parte hasta su casilla.
  const PUNTOS = {
    animal: { membrana: [150, 40], nucleo: [88, 92], mitocondria: [136, 136], citoplasma: [104, 168] },
    vegetal: { pared: [150, 22], vacuola: [96, 86], cloroplasto: [150, 140], nucleo: [66, 164] },
  };
  const celulaFondo = (K, p) => {
    let h = '';
    if (p.tipo === 'vegetal') h += K.r(14, 20, 170, 174, 'fn', 20) + ruta('M34 22 H164 Q182 22 182 40 V174 Q182 192 164 192 H34 Q16 192 16 174 V40 Q16 22 34 22 Z', 'xl lg gr') +
      K.r(26, 32, 146, 150, 'fa', 14) + el(92, 88, 48, 36, 'fc') + cloro(K, 150, 140) + cloro(K, 150, 54) + cloro(K, 44, 130, 0.9) + nucleo(K, 66, 160, 17) + mito(K, 110, 156, 0.8);
    else h += el(100, 106, 86, 82, 'fa') + `<ellipse class="xl la gr" cx="100" cy="106" rx="86" ry="82"/>` + nucleo(K, 88, 92, 28) + mito(K, 136, 136) + mito(K, 52, 140, 0.9) + ribos(K, [[140, 72], [152, 92], [60, 60], [50, 100], [100, 50]]);
    return h + p.puntos.map((q, i) => { const [x, y] = PUNTOS[p.tipo][q]; return K.l(x, y, 208, 34 + i * 48, 'lm') + K.c(x, y, 4, 'fk'); }).join('');
  };
  XG.rotula('og-arma-celula', {
    slots: p => p.puntos.map((_, i) => ({ x: 270, y: 34 + i * 48, w: 124, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.metas.join('; '), alto: () => 204, fondo: celulaFondo, aviso: avisa, bien: p => p.ok,
  });
  XG.renglones('og-quien-hace', { w: 112, x: 270 });

  // Arrastrar a la célula animal lo que le falta (o dejarlo fuera).
  const DENTRO = { pared: [170, 18], vacuola: [128, 80], cloroplasto: [222, 118], flagelo: [292, 86], nucleo2: [200, 50] };
  const bandeja = i => [34 + i * 66, 196];
  const pieza = (K, k, on) => {
    if (!on) return '';
    if (k === 'pared') return ruta('M86 14 H254 Q272 14 272 32 V148 Q272 166 254 166 H86 Q68 166 68 148 V32 Q68 14 86 14 Z', 'xl lg gr');
    if (k === 'vacuola') return el(128, 80, 36, 30, 'fc') + `<ellipse class="xl la" cx="128" cy="80" rx="36" ry="30"/>`;
    if (k === 'cloroplasto') return cloro(K, 222, 118) + cloro(K, 198, 142, 0.9) + cloro(K, 160, 38, 0.9);
    if (k === 'flagelo') return ruta('M252 90 q10 -18 20 0 t20 0 t20 0 t20 0', 'xl la gr');
    return nucleo(K, 200, 50, 16);
  };
  XG.figura('og-convierte', {
    ini: p => Object.fromEntries(p.piezas.map(q => [q.k, 0])),
    manijas: p => p.piezas.map((q, i) => ({ k: q.k, min: 0, max: 1, paso: 1, en: v => (v[q.k] > 0.5 ? DENTRO[q.k] : bandeja(i)), de: (x, y) => (y < 172 ? 1 : 0) })),
    ok: (v, p) => p.piezas.every(q => R(v[q.k]) === q.va), sol: p => Object.fromEntries(p.piezas.map(q => [q.k, q.va])),
    texto: p => `Dentro van: ${p.piezas.filter(q => q.va).map(q => q.et).join(', ')}`, alto: () => 248, ms: 1100, pie: 'Arrastra cada pieza dentro del dibujo, o déjala abajo.',
    dib(v, K, p, f) {
      let h = el(170, 90, 94, 68, 'fa') + `<ellipse class="xl la gr" cx="170" cy="90" rx="94" ry="68"/>` + nucleo(K, 164, 130, 19) + mito(K, 232, 70, 0.9) + mito(K, 104, 132, 0.8);
      h += p.piezas.map((q, i) => { const [x, y] = bandeja(i); return pieza(K, q.k, v[q.k] > 0.5) + K.c(x, y, 15, 'fn d') + K.t(x, y + (i % 2 ? 44 : 29), q.et, 's tm'); }).join('');
      const bien = p.piezas.every(q => R(v[q.k]) === q.va);
      return h + K.f(2 * f - 1, K.t(34, 94, bien ? '✓ sí' : '✗ no', bien ? 'b to' : 'b tg'));
    },
    aviso: (v, p) => { const q = p.piezas.find(q => R(v[q.k]) !== q.va); return q ? (q.va ? q.falta : q.sobra) : p.bien; },
    bien: (v, p) => p.bien,
  });

  // Cuántas cosas pequeñas caben en fila a lo ancho de una grande.
  const razon = p => p.grande / p.chico;
  XG.figura('og-caben', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: `${p.otro} en fila` }],
    ok: (v, p) => R(v.n) === razon(p), sol: p => ({ n: razon(p) }), texto: p => `$${p.grande} \\div ${p.chico} = ${razon(p)}$`, alto: () => 236, ms: 1700, pie: 'Mueve cuántos van en fila.',
    dib(v, K, p, f) {
      const n = R(v.n), W = 200, x0 = 40, uw = W * p.chico / p.grande;
      let h = K.r(x0, 28, W, 44, 'fa', 22) + K.t(x0 + W / 2, 18, `${p.uno}: ${p.grande} µm de ancho`, 's ta') + K.l(x0, 80, x0 + W, 80, 'lm') + K.l(x0, 75, x0, 85, 'lm') + K.l(x0 + W, 75, x0 + W, 85, 'lm');
      if (f <= 0) {
        h += K.t(170, 110, `${p.otro}: ${p.chico} µm cada una`, 's tg');
        for (let i = 0; i < n; i++) h += K.r(70 + (i % 8) * 26, 124 + Math.floor(i / 8) * 18, 22, 11, 'fg', 5);
        return h + K.t(170, 170, `${n} en la mano`, 's tm');
      }
      const ver = Math.ceil(n * Math.min(1, f * 1.1));
      for (let i = 0; i < Math.min(ver, n); i++) h += K.r(x0 + i * uw + 0.6, 42, Math.max(2, uw - 1.2), 16, i < razon(p) ? 'fg' : 'ff', 5);
      return h + K.f(2 * f - 1, K.t(170, 130, `${n} × ${p.chico} = ${n * p.chico} µm`, n === razon(p) ? 'b to' : 'b tg'));
    },
    aviso: (v, p) => (v.n > razon(p) ? `${v.n} en fila miden ${v.n * p.chico} µm: se salen de los ${p.grande} µm.` : `${v.n} en fila miden ${v.n * p.chico} µm: todavía sobra espacio.`),
    bien: (v, p) => `Caben ${razon(p)}: ${razon(p)} × ${p.chico} = ${p.grande} µm.`,
  });

  // Apagar un organelo: solo uno explica lo que dejó de ocurrir.
  const ORG = {
    cloroplasto: { n: 'cloroplastos', sin: 'Sin cloroplastos', hace: 'hacer azúcar con la luz', pos: [92, 46] },
    mitocondria: { n: 'mitocondrias', sin: 'Sin mitocondrias', hace: 'sacar casi toda la energía útil', pos: [246, 46] },
    ribosoma: { n: 'ribosomas', sin: 'Sin ribosomas', hace: 'fabricar proteínas', pos: [246, 94] },
    vacuola: { n: 'vacuola', sin: 'Sin vacuola', hace: 'guardar agua y sostener firme', pos: [92, 94] },
  };
  const organo = (K, k, [x, y], on) => {
    if (!on) return el(x, y, 20, 13, 'fn d') + K.l(x - 7, y - 6, x + 7, y + 6, 'lm') + K.l(x - 7, y + 6, x + 7, y - 6, 'lm');
    if (k === 'cloroplasto') return cloro(K, x, y, 1.2);
    if (k === 'mitocondria') return mito(K, x, y, 1.2);
    if (k === 'ribosoma') return ribos(K, [[x - 14, y - 4], [x - 5, y + 6], [x + 4, y - 6], [x + 13, y + 3], [x - 2, y - 1]]);
    return el(x, y, 24, 17, 'fc') + `<ellipse class="xl la" cx="${x}" cy="${y}" rx="24" ry="17"/>`;
  };
  const apagados = (v, p) => p.organos.filter(k => R(v[k]) === 0);
  XG.figura('og-apaga', {
    ini: p => Object.fromEntries(p.organos.map(k => [k, 1])),
    manijas: p => p.organos.map(k => ({ k, min: 0, max: 1, paso: 1, et: `${ORG[k].n}: ¿funciona? sí o no`, rot: v => (v[k] > 0.5 ? 'sí' : 'no') })),
    ok: (v, p) => apagados(v, p).join() === p.apaga, sol: p => Object.fromEntries(p.organos.map(k => [k, k === p.apaga ? 0 : 1])),
    texto: p => `Se apagan los de «${ORG[p.apaga].n}»`, alto: p => 152 + p.organos.length * 44, ms: 1300, pie: 'Apaga la parte que explica el daño.',
    dib(v, K, p, f) {
      let h = ruta('M30 24 H310 Q326 24 326 40 V112 Q326 128 310 128 H30 Q14 128 14 112 V40 Q14 24 30 24 Z', 'xl lg gr') + nucleo(K, 170, 76, 24) + K.t(170, 16, 'célula de una hoja', 's tm');
      h += p.organos.map(k => { const [x, y] = ORG[k].pos; return organo(K, k, [x, y], v[k] > 0.5) + K.t(x < 170 ? x - 20 : x + 20, y + 26, ORG[k].n, 's'); }).join('');
      const l = apagados(v, p), bien = l.join() === p.apaga;
      return h + K.f(2 * f - 1, K.t(170, 142, l.length === 1 ? `se detiene: ${ORG[l[0]].hace}` : l.length ? 'se detienen varias tareas' : 'todo sigue igual', bien ? 's to' : 's tg'));
    },
    aviso: (v, p) => {
      const l = apagados(v, p);
      if (!l.length) return 'Así todo sigue funcionando: apaga una parte.';
      if (l.length > 1) return 'Apaga una sola parte: las demás tareas tienen que seguir.';
      return `Al apagar «${ORG[l[0]].n}» se detiene ${ORG[l[0]].hace}, y eso no es lo que pasó.`;
    },
    bien: (v, p) => `${ORG[p.apaga].sin}, se detiene esto: ${ORG[p.apaga].hace}.`,
  });
  XG.renglones('og-tamanos', { w: 140, x: 256 });
  XG.frases('og-bacteria');

  // En movimiento: la señal vuela hasta la parte que hace la tarea.
  const PARTES = ['membrana', 'núcleo', 'mitocondria', 'ribosoma', 'pared'];
  const HACE = ['la membrana controla qué entra y sale', 'el núcleo guarda el ADN', 'la mitocondria saca energía útil', 'el ribosoma fabrica proteínas', 'la pared da forma y sostén'];
  const PX = i => 44 + i * 63;
  XG.tiros('og-lanza-tarea', {
    perilla: () => ({ et: 'hacia cuál', min: 0, max: PARTES.length, cara: v => v, lee: v => (v ? PARTES[v - 1] : 'estira y suelta') }), meta: t => t.r, alto: 168, ms: 1300,
    dib(t, v, K, p, f) {
      let h = PARTES.map((n, i) => {
        const x = PX(i), llega = v != null && f >= 1 && v === i + 1;
        return K.c(x, 56, 26, llega ? (v === t.r ? 'fo' : 'ff') : 'fc') + K.t(x, 62, i + 1, 'b') + K.t(x, i % 2 ? 114 : 98, n, 's');
      }).join('');
      if (v == null) return h + K.c(20, 150, 9, 'fA') + K.t(36, 155, 'la señal sale de aquí', 's tm', 'start');
      const x = 20 + (PX(v - 1) - 20) * f, y = 150 + (56 - 150) * f - 30 * Math.sin(Math.PI * f);
      return h + (f < 1 ? K.c(x, y, 9, 'fA') : '');
    },
    falla: (t, v) => `Ahí no: ${HACE[v - 1]}.`,
    cuenta: t => `${PARTES[t.r - 1]}`, pie: 'Estira hasta el número de la parte y suelta.',
  });

  // ================================================================================================== 2 · respiración celular
  // Dos lados que aceptan sus fichas en cualquier orden.
  const lados = (q, p) => { const v = q.map(l => l[0]); return [0, 2].flatMap(a => { const queda = p.metas.slice(a, a + 2); return [a, a + 1].map(i => { const j = queda.indexOf(v[i]); if (j < 0) return false; queda.splice(j, 1); return true; }); }); };
  XG.rotula('og-ecuacion', {
    slots: () => [{ x: 90, y: 44, w: 112, h: 38 }, { x: 250, y: 44, w: 112, h: 38 }, { x: 90, y: 134, w: 112, h: 38 }, { x: 250, y: 134, w: 112, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} + ${p.metas[1]} → ${p.metas[2]} + ${p.metas[3]} + energía`, alto: () => 182, juzga: lados,
    fondo: K => K.t(170, 14, 'lo que la célula gasta', 's tm') + K.t(170, 50, '+', 'B') + K.ar(110, 70, 110, 108, 'la gr') + K.t(124, 94, 'respiración', 's ta', 'start') + K.t(170, 140, '+', 'B') + K.t(170, 174, 'lo que sale, además de energía', 's tm'),
    aviso: (q, p) => (q.some(l => !p.metas.includes(l[0])) ? 'Hay una ficha que no es de la respiración: ¿qué gasta la célula y qué le queda?' : 'Arriba va lo que la célula gasta (el alimento y el gas que lo acompaña) y abajo lo que resulta.'),
    bien: p => p.ok,
  });
  XG.rotula('og-camino-o2', {
    slots: () => [{ x: 80, y: 46, w: 124, h: 40 }, { x: 262, y: 46, w: 124, h: 40 }, { x: 262, y: 134, w: 124, h: 40 }, { x: 80, y: 134, w: 124, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' → '), alto: () => 184, aviso: avisa, bien: p => p.ok,
    fondo: K => K.t(80, 16, '1 · empieza aquí', 's ta') + K.t(262, 16, '2', 's tm') + K.t(262, 176, '3', 's tm') + K.t(80, 176, '4 · se usa aquí', 's ta') +
      K.ar(146, 46, 196, 46, 'la gr') + K.ar(262, 70, 262, 110, 'la gr') + K.ar(196, 134, 146, 134, 'la gr') + K.t(171, 94, 'O₂', 'b tg'),
  });
  XG.renglones('og-reparte-mito', { w: 112, x: 270 });

  // El esfuerzo de quien corre: cuál actividad gasta lo que se midió.
  const meta = p => p.tabla.findIndex(([, r]) => r * p.min === p.total);
  XG.figura('og-corredor', {
    ini: () => ({ a: 0 }), manijas: p => [{ k: 'a', min: 0, max: p.tabla.length - 1, paso: 1, et: 'actividad (número de la tabla)', rot: v => String(R(v.a) + 1) }],
    ok: (v, p) => R(v.a) === meta(p), sol: p => ({ a: meta(p) }), texto: p => `$${p.total} \\div ${p.min} = ${p.total / p.min}$: ${p.tabla[meta(p)][0]}`, alto: () => 250, ms: 1500, pie: 'Mueve la actividad que hacía.',
    dib(v, K, p, f) {
      const a = R(v.a);
      let h = K.t(170, 14, 'oxígeno que gasta el músculo cada minuto', 's tm');
      p.tabla.forEach(([n, r], i) => {
        const x = 36 + i * 67;
        h += K.r(x - 31, 24, 62, 62, i === a ? 'fa' : 'fc', 10) + K.t(x, 40, i + 1, 's tm') + K.t(x, 57, r, 'b') + K.t(x, 76, n, 's');
      });
      // La persona que corre: se mueve más cuanto más intensa es la actividad elegida.
      const x = 60 + f * a * 55, y = 142;
      h += K.l(20, 164, 320, 164, 'lm') + K.c(x, y - 26, 7, 'fA') + K.l(x, y - 18, x - a * 2, y + 2, 'la gr') + K.l(x - a * 2, y + 2, x - 12 - a * 2, y + 20, 'la gr') + K.l(x - a * 2, y + 2, x + 10, y + 20, 'la gr') + K.l(x - a, y - 10, x + 13, y - 2 - a * 2, 'la gr') + K.l(x - a, y - 10, x - 14, y - 4, 'la gr');
      return h + (f < 1 ? K.t(170, 188, `midieron ${p.total} porciones en ${p.min} minutos`, 's tg') : K.t(170, 188, `${p.min} × ${p.tabla[a][1]} = ${p.min * p.tabla[a][1]} porciones`, a === meta(p) ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.tabla[R(v.a)][1] * p.min > p.total ? `En ${p.min} minutos, esa actividad gastaría más de ${p.total}. Reparte lo medido entre los minutos.` : `En ${p.min} minutos, esa actividad gastaría menos de ${p.total}. Reparte lo medido entre los minutos.`),
    bien: (v, p) => `Cada minuto gastó ${p.total / p.min} porciones: estaba en «${p.tabla[meta(p)][0]}».`,
  });

  // La mitocondria: para g glucosas, cuántas moléculas entran y salen.
  const glu = (K, x, y, r = 10) => K.p(idx(6, () => true).map(i => [x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]), 'fg');
  const monton = (K, x, y, n, cls) => idx(n, () => true).map(i => K.c(x + (i % 6) * 12.5, y + Math.floor(i / 6) * 12.5, 5, cls)).join('');
  const MOL = ['o', 'c', 'h'];
  XG.figura('og-mete', {
    ini: () => ({ o: 0, c: 0, h: 0 }),
    manijas: p => [{ k: 'o', et: 'oxígeno que entra' }, { k: 'c', et: 'CO₂ que sale' }, { k: 'h', et: 'agua que sale' }].map(m => ({ ...m, min: 0, max: p.max, paso: 1 })),
    ok: (v, p) => MOL.every(k => R(v[k]) === 6 * p.g), sol: p => ({ o: 6 * p.g, c: 6 * p.g, h: 6 * p.g }), texto: p => `Por cada glucosa son 6: $${p.g} \\cdot 6 = ${6 * p.g}$ de cada una`, alto: () => 284, ms: 1400, pie: 'Cuenta las moléculas para todas las glucosas.',
    dib(v, K, p, f) {
      let h = el(168, 72, 54, 36, 'ff') + K.pl([[128, 72], [142, 54], [156, 90], [170, 54], [184, 90], [198, 54], [208, 72]], 'lf') + K.t(168, 124, 'mitocondria', 's tf');
      h += K.t(48, 14, `glucosa: ${p.g}`, 's tg') + idx(p.g, () => true).map(i => glu(K, 24 + i * 24, 34)).join('') + K.t(48, 66, `oxígeno: ${R(v.o)}`, 's ta') + monton(K, 16, 80, R(v.o), 'fa');
      h += K.t(290, 14, `CO₂: ${R(v.c)}`, 's') + monton(K, 259, 28, R(v.c), 'fc') + K.t(290, 76, `agua: ${R(v.h)}`, 's ta') + monton(K, 259, 90, R(v.h), 'fv');
      h += K.ar(92, 72, 110, 72, 'la') + K.ar(226, 72, 246, 72, 'la');
      return h + K.f(2 * f - 1, K.t(168, 24, MOL.every(k => R(v[k]) === 6 * p.g) ? 'completo' : 'no cuadra', MOL.every(k => R(v[k]) === 6 * p.g) ? 'to' : 'tg'));
    },
    aviso: (v, p) => { if (p.g > 1 && MOL.every(k => R(v[k]) === 6)) return 'Eso es lo de una sola glucosa: mira cuántas llegaron.'; const k = MOL.find(k => R(v[k]) !== 6 * p.g); return `Revisa ${k === 'o' ? 'el oxígeno' : k === 'c' ? 'el CO₂' : 'el agua'}: piensa cuántas van por cada glucosa y cuántas glucosas hay.`; },
    bien: (v, p) => `Con ${p.g} glucosas son ${6 * p.g} de oxígeno, ${6 * p.g} de CO₂ y ${6 * p.g} de agua.`,
  });
  XG.frases('og-respiran');
  XG.renglones('og-fermenta', { w: 124, x: 266 });
  XG.ascensor('og-sube-oxigeno', 40, 1, ['Subió de más: revisa cuántas van por cada glucosa.', 'Se quedó corto: revisa cuántas van por cada glucosa.']);

  // ===================================================================================================== 3 · fotosíntesis
  const hoja = (K, x, y, w, ang = 0, cls = 'fo') => `<g transform="rotate(${ang} ${x} ${y})">${ruta(`M${x} ${y} C${x + w * 0.25} ${y - w * 0.34} ${x + w * 0.75} ${y - w * 0.34} ${x + w} ${y} C${x + w * 0.75} ${y + w * 0.34} ${x + w * 0.25} ${y + w * 0.34} ${x} ${y} Z`, `xf ${cls}`)}${K.l(x + 4, y, x + w - 6, y, 'lo')}</g>`;
  const planta = K => K.l(90, 150, 90, 38, 'lo gr') + hoja(K, 90, 62, 74, -14) + hoja(K, 90, 94, 62, 196) + hoja(K, 90, 44, 46, 218) +
    K.l(14, 150, 176, 150, 'lg gr') + [[-34, 44], [-14, 54], [4, 58], [22, 50], [40, 38]].map(([dx, dy]) => ruta(`M90 150 q${dx * 0.4} ${dy * 0.5} ${dx} ${dy}`, 'xl lg')).join('');
  XG.rotula('og-entradas', {
    slots: () => [{ x: 272, y: 46, w: 108, h: 36 }, { x: 272, y: 88, w: 108, h: 36 }, { x: 272, y: 160, w: 108, h: 36 }, { x: 272, y: 202, w: 108, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `Por la hoja: ${p.metas.slice(0, 2).join(' y ')}. Por la raíz: ${p.metas.slice(2).join(' y ')}.`, alto: () => 226, juzga: lados,
    fondo: K => planta(K) + K.t(272, 18, 'por la hoja', 's to') + K.t(272, 132, 'por la raíz', 's tg') + K.l(168, 48, 214, 58, 'lm') + K.l(114, 188, 214, 180, 'lm'),
    aviso: (q, p) => (q.some(l => !p.metas.includes(l[0])) ? 'Una ficha no entra: la planta la fabrica o la suelta.' : 'Piensa qué está en el aire y arriba, y qué está en el suelo.'),
    bien: p => p.ok,
  });
  XG.marca('og-cloroplastos', {
    sitios: p => p.partes.map(q => ({ x: q.x, y: q.y, w: 104, h: 40 })), cara: (K, p, i) => K.t(p.partes[i].x, p.partes[i].y + 5, p.partes[i].t, 's'), alto: () => 236,
    fondo: (K, p) => p.partes.map(q => K.l(q.x, q.y, q.a[0], q.a[1], 'lm d')).join('') + K.l(14, 150, 326, 150, 'lg gr') + K.t(318, 144, 'suelo', 's tg', 'end') + K.l(170, 150, 170, 30, 'lo gr') + hoja(K, 170, 58, 56, -20) + hoja(K, 170, 82, 56, 200) +
      [[-40, 40], [0, 66], [40, 44]].map(([dx, dy]) => ruta(`M170 150 q${dx * 0.4} ${dy * 0.5} ${dx} ${dy}`, 'xl lg')).join('') + el(212, 196, 18, 12, 'fg'),
    sol: p => idx(p.partes.length, i => p.partes[i].si), nombre: (p, i) => p.partes[i].t,
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.partes[k].si); return i >= 0 ? p.partes[i].no : p.falta; },
    bien: p => p.ok, texto: p => p.partes.filter(q => q.si).map(q => q.t).join('; '), pie: 'Toca todas las partes que cumplen.',
  });

  // Tres montajes iguales con distinta cantidad de burbujas: ¿a qué distancia estaba cada lámpara?
  const LAMP = ['a', 'b', 'c'];
  const lejos = p => p.cuentas.map(n => 1 + p.cuentas.filter(m => m > n).length);
  XG.figura('og-lampara', {
    ini: () => ({ a: 2, b: 2, c: 2 }),
    manijas: () => LAMP.map(k => ({ k, min: 1, max: 3, paso: 1, et: `vaso ${k.toUpperCase()}: 1 cerca · 3 lejos` })),
    ok: (v, p) => LAMP.every((k, i) => R(v[k]) === lejos(p)[i]), sol: p => Object.fromEntries(LAMP.map((k, i) => [k, lejos(p)[i]])),
    texto: p => LAMP.map((k, i) => `${k.toUpperCase()}: distancia ${lejos(p)[i]}`).join('; '), alto: () => 304, ms: 1600, pie: 'Pon la lámpara de cada vaso a su distancia.',
    dib(v, K, p, f) {
      return LAMP.map((k, i) => {
        const x = 60 + i * 110, y = 14 + (v[k] - 1) * 18;
        let h = K.c(x, y + 8, 9, 'fG') + K.p([[x - 14, y], [x + 14, y], [x + 7, y - 9], [x - 7, y - 9]], 'fc') + K.l(x, y + 20, x, y + 27, 'lg') + K.l(x - 13, y + 18, x - 17, y + 24, 'lg') + K.l(x + 13, y + 18, x + 17, y + 24, 'lg');
        h += K.r(x - 34, 80, 68, 62, 'fa', 8) + hoja(K, x - 18, 128, 36, -30);
        for (let j = 0; j < Math.round(p.cuentas[i] / 3); j++) h += K.c(x - 24 + (j * 17) % 50, 90 + (j * 11) % 34 - (f * 6) % 5, 2.6, 'fc');
        return h + K.t(x, 160, `${p.cuentas[i]} por minuto`, 's') + K.t(x - 44, 116, k.toUpperCase(), 'ta') + K.f(2 * f - 1, K.t(x + 44, 116, R(v[k]) === lejos(p)[i] ? '✓' : '✗', R(v[k]) === lejos(p)[i] ? 'to' : 'tg'));
      }).join('');
    },
    aviso: (v, p) => { const i = LAMP.findIndex((k, i) => R(v[k]) !== lejos(p)[i]); return `Revisa el vaso ${LAMP[i].toUpperCase()}: compara sus burbujas con las de los otros dos. ¿Más luz da más o menos burbujas?`; },
    bien: () => 'Cuanto más cerca la lámpara, más luz llega y más burbujas de oxígeno salen.',
  });

  // De día con buena luz o de noche: hacia dónde van los dos gases en la hoja.
  const solGas = p => (p.noche ? { o: 0, c: 1 } : { o: 1, c: 0 });
  // lado: −1 a la izquierda de la hoja, 1 a la derecha. La flecha entra a la hoja o sale de ella.
  const flechaGas = (K, lado, v, nombre) => {
    const lejos = 170 + lado * 132, cerca = 170 + lado * 62;
    return K.t(170 + lado * 108, 152, nombre, 's ta') + (v === 0 ? K.ar(lejos, 46, cerca, 94, 'la gr') + K.t(lejos, 34, 'entra', 's')
      : v === 1 ? K.ar(cerca, 94, lejos, 46, 'lg gr') + K.t(lejos, 34, 'sale', 's') : K.t(lejos, 66, '?', 'B tm'));
  };
  XG.figura('og-dia-noche', {
    ini: () => ({ o: 2, c: 2 }),
    manijas: () => [{ k: 'o', et: 'oxígeno: ↓ entra · ↑ sale', min: 0, max: 2, paso: 1, rot: v => ['↓', '↑', '?'][R(v.o)] }, { k: 'c', et: 'CO₂: ↓ entra · ↑ sale', min: 0, max: 2, paso: 1, rot: v => ['↓', '↑', '?'][R(v.c)] }],
    ok: (v, p) => R(v.o) === solGas(p).o && R(v.c) === solGas(p).c, sol: p => solGas(p),
    texto: p => (p.noche ? 'De noche: entra oxígeno y sale CO₂' : 'Con buena luz: sale oxígeno y entra CO₂'), alto: () => 264, ms: 1300, pie: 'Apunta cada gas.',
    dib(v, K, p, f) {
      let h = p.noche ? K.c(170, 24, 15, 'fc') + K.c(178, 18, 12, 'fop') : K.c(170, 24, 13, 'fG') + idx(8, () => true).map(i => { const [x, y] = K.at(170, 24, 20, i * 45), [a, b] = K.at(170, 24, 26, i * 45); return K.l(x, y, a, b, 'lg'); }).join('');
      h += hoja(K, 102, 106, 136, 0) + K.t(170, 60, p.noche ? 'noche' : 'mucha luz', 's tm');
      h += flechaGas(K, -1, R(v.o), 'oxígeno') + flechaGas(K, 1, R(v.c), 'CO₂');
      const bien = R(v.o) === solGas(p).o && R(v.c) === solGas(p).c;
      return h + K.f(2 * f - 1, K.t(170, 160, bien ? 'así pasan los gases' : 'así no es', bien ? 'to' : 'tg'));
    },
    aviso: (v, p) => (v.o === 2 || v.c === 2 ? 'Falta apuntar un gas: muévelo.' : p.noche ? 'Sin luz no hay fotosíntesis, pero la respiración sigue. ¿Qué gasta y qué suelta al respirar?' : 'Con buena luz la fotosíntesis le gana a la respiración. ¿Qué gasta la fotosíntesis y qué suelta?'),
    bien: (v, p) => (p.noche ? 'De noche solo respira: toma oxígeno y suelta CO₂.' : 'Con buena luz toma CO₂ y suelta oxígeno.'),
  });
  XG.rotula('og-ciclo', {
    slots: () => [{ x: 64, y: 82, w: 106, h: 36 }, { x: 64, y: 126, w: 106, h: 36 }, { x: 276, y: 82, w: 106, h: 36 }, { x: 276, y: 126, w: 106, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `Bajan ${p.metas[0]} y ${p.metas[1]}; suben ${p.metas[2]} y ${p.metas[3]}.`, alto: () => 208, juzga: lados,
    fondo: K => K.r(80, 6, 180, 34, 'fo', 12) + K.t(170, 28, 'cloroplasto', '') + K.r(80, 168, 180, 34, 'ff', 12) + K.t(170, 190, 'mitocondria', '') +
      K.ar(138, 46, 138, 162, 'la gr') + K.ar(202, 162, 202, 46, 'lg gr') + K.t(64, 56, 'bajan', 's ta') + K.t(276, 56, 'suben', 's tg'),
    aviso: (q, p) => (q.some(l => !p.metas.includes(l[0])) ? 'Una ficha no viaja entre los dos: busca lo que uno fabrica y el otro gasta.' : 'Lo que baja sale de la fotosíntesis; lo que sube sale de la respiración.'),
    bien: p => p.ok,
  });
  XG.frases('og-frases-foto');
  XG.renglones('og-azucar-destino', { w: 112, x: 270 });
  // En movimiento: las burbujas suben desde la planta de agua.
  XG.tiros('og-burbujas', {
    perilla: () => ({ et: 'burbujas', min: 0, max: 45, cara: v => v, lee: v => `${v} burbujas` }), meta: t => t.r, alto: 176, ms: 1500,
    dib(t, v, K, p, f) {
      let h = K.r(70, 14, 200, 152, 'fa', 14) + hoja(K, 118, 146, 62, -38) + hoja(K, 152, 148, 62, -90) + hoja(K, 178, 146, 54, -140) + K.l(78, 30, 262, 30, 'la d');
      if (v != null) for (let i = 0; i < v; i++) {
        const x = 90 + (i % 9) * 20, destino = 44 + Math.floor(i / 9) * 17, y = 132 + (destino - 132) * Math.min(1, f * 1.5 - i / v * 0.5);
        if (f > i / v * 0.33) h += K.c(x, Math.min(132, y), 6, f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fc');
      }
      return h + (v != null && f >= 1 ? K.t(306, 92, v, v === t.r ? 'b to' : 'b tg') : '');
    },
    falla: (t, v) => (v > t.r ? 'Son demasiadas: calcula cuántos tramos de tiempo iguales hay.' : 'Faltan burbujas: calcula cuántos tramos de tiempo iguales hay.'),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta tu cuenta y suelta: suben las burbujas.',
  });

  // ================================================================================================= 4 · alimento y enzimas
  XG.rotula('og-cadena', {
    slots: () => [0, 1].flatMap(f => [0, 1, 2].map(i => ({ x: 60 + i * 110, y: 48 + f * 80, w: 100, h: 38 }))),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `Almidón: ${p.metas[0]}, ${p.metas[1]}, ${p.metas[2]}. Proteína: ${p.metas[3]}, ${p.metas[4]}, ${p.metas[5]}.`, alto: () => 156,
    fondo: K => [0, 1].map(f => K.t(170, 18 + f * 80, f ? 'un trozo de proteína' : 'un trozo de almidón', f ? 's tf' : 's tg') + K.l(110, 48 + f * 80, 120, 48 + f * 80, 'gr') + K.l(220, 48 + f * 80, 230, 48 + f * 80, 'gr')).join(''),
    aviso: q => (q.slice(0, 3).some(l => l[0] !== 'glucosa') ? 'Revisa el almidón: es una cadena hecha de un solo tipo de azúcar.' : 'Revisa la proteína: sus piezas son las que llevan «amino» en el nombre.'),
    bien: p => p.ok,
  });
  // Servir el plato: las porciones deben llenar justo las tres barras.
  const NUT = [['C', 'fg', 'carbohidratos'], ['P', 'ff', 'proteínas'], ['G', 'fa', 'grasas']];
  const suma = (v, p) => [0, 1, 2].map(j => p.comidas.reduce((s, c) => s + R(v[c.k]) * c.da[j], 0));
  const solPlato = p => {
    const m = p.max + 1;
    for (let a = 0; a < m; a++) for (let b = 0; b < m; b++) for (let c = 0; c < m; c++) {
      const v = { [p.comidas[0].k]: a, [p.comidas[1].k]: b, [p.comidas[2].k]: c };
      if (suma(v, p).join() === p.meta.join()) return v;
    }
    return null;
  };
  XG.figura('og-plato', {
    ini: p => Object.fromEntries(p.comidas.map(c => [c.k, 0])),
    manijas: p => p.comidas.map(c => ({ k: c.k, min: 0, max: p.max, paso: 1, et: `porciones de ${c.et}` })),
    ok: (v, p) => suma(v, p).join() === p.meta.join(), sol: p => solPlato(p),
    texto: p => p.comidas.map(c => `${solPlato(p)[c.k]} de ${c.et}`).join('; '), alto: () => 268, ms: 1500, pie: 'Sirve las porciones; las barras se llenan al comprobar.',
    dib(v, K, p, f) {
      let h = K.t(10, 14, 'una porción da', 's tm', 'start') + NUT.map(([n], j) => K.t(106 + j * 26, 14, n, 's')).join('');
      p.comidas.forEach((c, i) => { h += K.t(10, 36 + i * 20, c.et, 's', 'start') + c.da.map((q, j) => K.t(106 + j * 26, 36 + i * 20, q, 's')).join(''); });
      const tot = suma(v, p);
      NUT.forEach(([n, cls, nom], j) => {
        const y = 22 + j * 32, u = 9;
        h += K.t(192, y + 4, nom, 's tm', 'start') + K.r(192, y + 9, 12 * u, 11, 'fc', 5) + K.l(192 + p.meta[j] * u, y + 5, 192 + p.meta[j] * u, y + 24, 'lo gr') + K.t(318, y + 18, p.meta[j], 's to', 'start');
        if (f > 0) h += K.r(192, y + 9, Math.min(12.6, tot[j] * f) * u, 11, cls, 5);
      });
      return h + K.f(2 * f - 1, K.t(90, 102, `C ${tot[0]} · P ${tot[1]} · G ${tot[2]}`, tot.join() === p.meta.join() ? 's to' : 's tg'));
    },
    aviso: (v, p) => { const t = suma(v, p), j = [0, 1, 2].find(j => t[j] !== p.meta[j]); return `En ${NUT[j][2]} llevas ${t[j]} y la raya pide ${p.meta[j]}. Cambia las porciones que dan ${NUT[j][0]}.`; },
    bien: () => 'Las tres barras quedaron justo en su raya.',
  });
  XG.renglones('og-digestion', { w: 176, x: 224 });
  // Cada enzima tiene un hueco con su forma.
  const HUECO = [x => `L${x} -14 L${x - 16} 0 L${x} 14`, x => `L${x} -12 L${x - 18} -12 L${x - 18} 12 L${x} 12`, x => `L${x} -13 C${x - 24} -13 ${x - 24} 13 ${x} 13`];
  const enzima = (K, y, k, nombre) => `<g transform="translate(0 ${y})">${ruta(`M26 -22 H104 ${HUECO[k % 3](104)} L104 22 H26 Q12 22 12 8 V-8 Q12 -22 26 -22 Z`, 'xf fv')}</g>` + K.t(50, y + 5, nombre, 's');
  XG.rotula('og-encaja', {
    slots: p => p.enzimas.map((_, i) => ({ x: 256, y: 34 + i * 58, w: 116, h: 38 })), fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.enzimas.map((e, i) => `${e}: ${p.metas[i]}`).join('; '), alto: p => p.enzimas.length * 58 + 8, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.enzimas.map((e, i) => enzima(K, 34 + i * 58, i, e) + K.l(112, 34 + i * 58, 192, 34 + i * 58, 'lm d')).join(''),
  });
  // Tres tubos con historias distintas: cuánto trabaja la enzima ahora.
  const TUBOS = ['t0', 't1', 't2'], NIVEL = ['nada', 'poco', 'normal'];
  XG.figura('og-temperatura', {
    ini: () => ({ t0: 1, t1: 1, t2: 1 }),
    manijas: p => p.tubos.map((t, i) => ({ k: TUBOS[i], min: 0, max: 2, paso: 1, et: `tubo ${t.et}: 0 nada · 1 poco · 2 normal` })),
    ok: (v, p) => p.tubos.every((t, i) => R(v[TUBOS[i]]) === t.va), sol: p => Object.fromEntries(p.tubos.map((t, i) => [TUBOS[i], t.va])),
    texto: p => p.tubos.map(t => `${t.et}: ${NIVEL[t.va]}`).join('; '), alto: () => 320, ms: 1600, pie: 'Marca cuánto trabaja ahora la enzima de cada tubo.',
    dib(v, K, p, f) {
      return p.tubos.map((t, i) => {
        const x = 60 + i * 110, q = R(v[TUBOS[i]]), bien = q === t.va;
        let h = K.t(x, 14, `tubo ${t.et}`, 'ta') + ruta(`M${x - 17} 24 V96 Q${x - 17} 112 ${x} 112 Q${x + 17} 112 ${x + 17} 96 V24`, 'xl') + ruta(`M${x - 15} 52 V96 Q${x - 15} 110 ${x} 110 Q${x + 15} 110 ${x + 15} 96 V52 Z`, 'xf fa');
        for (let j = 0; f > 0 && j < t.va * 4; j++) h += K.f(2 * f - 1, K.c(x - 8 + (j * 9) % 18, 100 - j * 6, 2.8, 'fc'));
        return h + K.t(x, 130, t.l1, 's') + K.t(x, 147, t.l2, 's') + K.t(x, 168, NIVEL[q], f >= 1 ? (bien ? 'to' : 'tg') : 'tm');
      }).join('');
    },
    aviso: (v, p) => { const i = p.tubos.findIndex((t, i) => R(v[TUBOS[i]]) !== t.va); return `Tubo ${p.tubos[i].et}: ¿su enzima solo pasó o está en frío, o llegó a hervir y perdió la forma?`; },
    bien: () => 'El frío solo frena; hervir daña la forma, y esa enzima ya no trabaja.',
  });
  XG.frases('og-proteinas');
  XG.frases('og-frases-enzima');
  // En movimiento: las tijeras cortan la cadena tantas veces como diga la perilla.
  const cortes = t => t.n / t.k - 1;
  XG.tiros('og-corta', {
    perilla: () => ({ et: 'cortes', min: 0, max: 14, cara: v => v, lee: v => `${v} cortes` }), meta: t => cortes(t), alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const paso = 300 / t.n, X = i => 20 + paso * (i + 0.5), r = Math.min(10, paso * 0.34), hechos = v == null ? 0 : Math.min(t.n - 1, Math.ceil(v * f));
      // Los cortes caen entre trozos de k piezas; los que sobran parten un trozo.
      const buenos = idx(t.n - 1, i => (i + 1) % t.k === 0), otros = idx(t.n - 1, i => (i + 1) % t.k !== 0);
      const donde = new Set([...buenos, ...otros].slice(0, hechos));
      let h = K.t(170, 20, `cadena de ${t.n} piezas`, 's tm');
      for (let i = 0; i < t.n - 1; i++) if (!donde.has(i)) h += K.l(X(i) + r, 70, X(i + 1) - r, 70, 'gr');
      for (let i = 0; i < t.n; i++) h += K.c(X(i), 70, r, v != null && f >= 1 ? (v === cortes(t) ? 'fo' : 'ff') : 'fg');
      for (const i of donde) { const x = (X(i) + X(i + 1)) / 2; h += K.l(x, 48, x, 92, 'lf d'); }
      return h + (v != null && f >= 1 ? K.t(170, 128, `${v} cortes dejan ${Math.min(t.n, v + 1)} trozos`, v === cortes(t) ? 'to' : 'tg') : K.t(170, 128, t.k > 1 ? `se piden trozos de ${t.k} piezas` : 'se piden piezas sueltas', 's tg'));
    },
    falla: (t, v) => (v > cortes(t) ? 'Cortaste de más: cuenta cuántos trozos deben quedar. Cada corte agrega un solo trozo.' : 'Faltan cortes: cuenta cuántos trozos deben quedar. Cada corte agrega un solo trozo.'),
    cuenta: t => `$${t.n} \\div ${t.k} - 1 = ${cortes(t)}$`, pie: 'Estira hasta el número de cortes y suelta.',
  });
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
      xpMira('hoja', 'Se pregunta: «En el texto, la palabra **húmedo** significa». Se prueba cada opción en la oración.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['El bosque de niebla es húmedo: las nubes lo atraviesan casi todos los días.'], ['Seco'], ['Con mucha agua en el aire'], ['Muy oscuro'], ['Lleno de animales']] }, [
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
;
//#archivo js/explora-icf-lc-2-pasos.js
// Preicfes · Lectura Crítica, mundo 2 «Cómo se Arma un Texto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): función de un
// fragmento, conector y voz definidos desde cero; luego el caso que despista y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-estructura-1', {
    conecta: 'icf-lc-literal-1',
    desde: [
      ['Desde cero: el texto es un equipo',
        xpMira('hoja', 'Antes de las palabras difíciles: un texto es como un equipo de fútbol. Cada **párrafo** juega en una posición distinta.', { paras: [['La cancha del barrio no tiene luz.'], ['Por eso nadie juega después de las seis.'], ['Si se ponen dos lámparas, se podría jugar de noche.']] }, [
          ['En la lección de datos del texto viste que cada párrafo tiene un oficio.', {}],
          ['Como en un equipo: uno defiende, otro arma y otro ataca.', {}],
          ['Este párrafo presenta la situación.', { luz: [0], nota: { 0: 'situación' } }],
          ['Este cuenta lo que pasa por esa situación.', { luz: [1], nota: { 1: 'consecuencia' } }],
          ['Y este propone una salida.', { luz: [2], nota: { 2: 'propuesta' } }],
          ['A ese papel de cada parte se le llama su función.', {}],
        ], 'La función de un párrafo es el papel que cumple dentro del texto.'),
        xpHaz('hoja', 'Pon al margen la función de cada párrafo.', { modo: 'margen', rotulos: ['propuesta', 'situación', 'consecuencia'], meta: [1, 2, 0], paras: [['El puesto de salud abre solo los martes.'], ['Así que muchos enfermos viajan dos horas.'], ['Abrirlo tres días evitaría esos viajes.']], pista: 'Alguno no va ahí: busca «así que» y lo que «evitaría».' }, '«Así que» trae la consecuencia y «evitaría» propone.')],
    ],
    despues: [
      ['Más difícil: función no es tema',
        xpMira('hoja', 'Un paso más: preguntar por la función **no** es preguntar de qué habla, sino **para qué está** ese fragmento.', { letras: ['texto', 'a', 'b', 'c'], paras: [['Las motos deberían pagar menos peaje: ocupan menos vía. Mi primo, por ejemplo, paga lo mismo que un camión.'], ['Habla de un primo y un camión.'], ['Da un caso que apoya la propuesta.'], ['Concluye el texto.']] }, [
          ['Te preguntan por la oración del primo.', { luz: [0] }],
          ['La a dice de qué habla, no qué hace.', { luz: [1], tacha: [1], nota: { 1: 'solo el tema' } }],
          ['La c no sirve: va al final, pero no recoge nada.', { luz: [3], tacha: [3], nota: { 3: 'no cierra' } }],
          ['«Por ejemplo» delata su oficio: muestra un caso.', { luz: [0] }],
          ['Y ese caso apoya lo que se propone.', { luz: [2], nota: { 2: 'su función' } }],
        ], 'Función es para qué está. Se responde con un verbo: muestra, apoya, objeta, concluye.'),
        xpHaz('hoja', '«Hay que proteger a las abejas. Sin ellas, el café daría menos fruto». ¿Qué función cumple la segunda oración?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Habla del café.'], ['Da una razón para la primera.'], ['Cambia de tema.']], pista: 'Esa dice de qué habla o no mira la primera oración. Pregunta para qué está.' }, 'Responde por qué hay que protegerlas: es una razón.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el texto, la oración 3 cumple la función de…». Mira qué hace frente a lo anterior.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['(1) Muchos creen que leer en el celular no es leer. (2) Sin embargo, los mensajes y las noticias también son textos. (3) Claro, un libro pide más atención que un chat.'], ['presentar una idea que el autor comparte'], ['reconocer un límite de lo que el autor defiende'], ['dar un ejemplo de un libro'], ['concluir que los libros sobran']] }, [
        ['La pregunta: ¿qué función cumple la oración 3?', { luz: [0] }],
        ['A falla: el autor no comparte la idea del comienzo, la discute.', { luz: [1], nota: { 1: 'al revés' } }],
        ['C repite la palabra «libro», pero la oración no da un ejemplo.', { luz: [3], nota: { 3: 'misma palabra' } }],
        ['D dice algo que el texto nunca afirma.', { luz: [4], nota: { 4: 'no está' } }],
        ['«Claro» concede: el autor acepta una parte del otro lado.', { luz: [2], nota: { 2: 'concede' } }],
      ], 'La función se ve en la palabra que abre el fragmento y en su relación con lo anterior.'),
      xpHaz('hoja', '«Que el mercado abra de noche: así comprarán los que trabajan. Mi vecina sale a las siete y no alcanza». ¿Qué función cumple la última oración?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Propone abrir de noche.'], ['Muestra un caso que apoya la propuesta.'], ['Presenta una objeción.'], ['Concluye que el mercado debe cerrar.']], pista: 'Esa confunde lo que propone el texto con lo que hace esta oración. Mira si da un caso.' }, 'La vecina es un caso que apoya abrir de noche.')],
    cierre: 'Pregunta para qué está cada parte: dato, problema, propuesta, objeción o ejemplo.',
  });

  xpAmplia('icf-lc-estructura-2', {
    conecta: 'icf-lc-literal-2',
    desde: [
      ['Desde cero: qué es un conector',
        xpMira('hoja', 'Antes de las palabras difíciles: un **conector** es una palabra que une dos ideas, como una bisagra une la puerta y la pared.', { paras: [['Hizo sol', 'y', 'fuimos al río.'], ['Hizo sol,', 'pero', 'no fuimos al río.'], ['Hizo sol,', 'por eso', 'fuimos al río.']] }, [
          ['En la lección de palabras y referencias viste que «sin embargo» opone.', {}],
          ['Las tres oraciones empiezan igual: hizo sol.', { luz: [0, 3, 6] }],
          ['«Y» solo suma: pasó una cosa y otra.', { luz: [1], nota: { 0: 'suma' } }],
          ['«Pero» avisa que pasó algo inesperado.', { luz: [4], nota: { 1: 'opone' } }],
          ['«Por eso» dice que una cosa llevó a la otra.', { luz: [7], nota: { 2: 'consecuencia' } }],
          ['Cambia el conector y cambia la relación entre las ideas.', {}],
        ], 'El conector dice la relación entre dos ideas: suma, opone, causa o resultado.'),
        xpHaz('hoja', 'Pon al margen qué relación hace cada conector.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['opone', 'suma', 'resultado'], meta: [1, 0, 2], paras: [['Llegó temprano y saludó a todos.'], ['Llegó temprano, pero la puerta estaba cerrada.'], ['Llegó temprano, así que consiguió puesto.']], pista: 'Alguno no va ahí: tapa el conector y di qué pasa entre las dos ideas.' }, '«Y» suma, «pero» opone y «así que» trae el resultado.')],
    ],
    despues: [
      ['Más difícil: mismas palabras, otra relación',
        xpMira('hoja', 'Un paso más: la trampa favorita usa **las mismas palabras** del texto y les cambia la relación.', { letras: ['texto', 'a', 'b', 'c'], paras: [['El pueblo creció porque llegó la carretera.'], ['La carretera llegó porque el pueblo creció.'], ['Llegó la carretera y, por eso, el pueblo creció.'], ['El pueblo creció, aunque llegó la carretera.']] }, [
          ['En el texto, la carretera es la causa.', { luz: [0], nota: { 0: 'causa: carretera' } }],
          ['La a usa las mismas palabras, pero voltea causa y efecto.', { luz: [1], tacha: [1], nota: { 1: 'al revés' } }],
          ['La b dice lo mismo con otro conector de la misma familia.', { luz: [2], nota: { 2: 'mismo sentido' } }],
          ['La c pone «aunque»: como si la carretera estorbara.', { luz: [3], tacha: [3], nota: { 3: 'otra relación' } }],
          ['Antes de elegir, di en voz baja qué causa qué.', {}],
        ], 'Revisa la flecha: qué causa qué y qué se opone a qué. Las palabras iguales engañan.'),
        xpHaz('hoja', 'Texto: «Bajaron las ventas, ya que subió el precio». **Tacha** las dos que cambian la relación.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Subió el precio porque bajaron las ventas.'], ['Subió el precio; por eso bajaron las ventas.'], ['Bajaron las ventas, aunque subió el precio.']], pista: 'Alguna de las tachadas dice lo mismo que el texto. Busca cuál pone el precio como causa.' }, 'Solo una deja el precio como causa de las ventas bajas.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Qué conector completa el texto?» o «¿qué relación hay entre las dos oraciones?».', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['La tienda bajó los precios. ___, vendió menos que el mes pasado.'], ['Por lo tanto'], ['Sin embargo'], ['Es decir'], ['Por ejemplo']] }, [
        ['Lee lo que se espera: bajar precios debería subir las ventas.', { luz: [0] }],
        ['Pero vendió menos: pasó lo contrario de lo esperado.', { luz: [0], nota: { 0: 'choque' } }],
        ['A trae un resultado: diría que bajar precios hizo vender menos.', { luz: [1], nota: { 1: 'resultado' } }],
        ['C aclara y D da un caso: ninguna opone.', { luz: [3, 4], nota: { 3: 'aclara', 4: 'un caso' } }],
        ['B opone: es la que marca el choque.', { luz: [2], nota: { 2: 'opone' } }],
      ], 'Primero di qué relación hay entre las ideas; después busca el conector que la nombra.'),
      xpHaz('hoja', '«Ese año llovió muy poco. ___, la cosecha de papa fue pequeña». Subraya el conector que completa el texto.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En cambio'], ['Aun así'], ['Por eso'], ['O sea']], pista: 'Ese conector opone o aclara. Aquí la segunda idea resulta de la primera.' }, 'La cosecha pequeña resulta de la poca lluvia.')],
    cierre: 'Di qué relación hay entre las ideas y escoge el conector que la nombra, sin dejarte llevar por palabras iguales.',
  });

  xpAmplia('icf-lc-estructura-3', {
    conecta: 'icf-lc-estructura-2',
    desde: [
      ['Desde cero: qué es una voz',
        xpMira('hoja', 'Antes de las palabras difíciles: la **voz** es quien dice cada idea. No siempre es quien escribe.', { paras: [['Escribo esto desde la tienda de mi papá.'], ['Él dice: «Los clientes ya no fían».'], ['La radio informa que subió el arroz.']] }, [
          ['En la lección de conectores viste que las palabras pequeñas marcan relaciones.', {}],
          ['Ahora la pregunta es otra: ¿quién dice cada cosa?', {}],
          ['«Escribo» es la voz de quien escribe el texto.', { luz: [0], nota: { 0: 'quien escribe' } }],
          ['Las comillas traen la voz del papá, con sus palabras.', { luz: [1], nota: { 1: 'el papá' } }],
          ['«Informa que» trae la voz de la radio, contada por otro.', { luz: [2], nota: { 2: 'la radio' } }],
          ['Un texto puede tener varias voces: hay que separarlas.', {}],
        ], 'Voz: quien dice cada idea. Las comillas y verbos como «dice» o «informa» la marcan.'),
        xpHaz('hoja', 'Subraya la idea que es de **quien escribe**, no de otra voz.', { modo: 'toca', meta: [1], paras: [['El médico dice que caminar ayuda.', 'Yo creo que bailar también ayuda.', 'Mi tía asegura que el café da energía.']], pista: 'Esa idea tiene otro dueño: mira el verbo «dice» o «asegura».' }, '«Yo creo» marca la voz de quien escribe.')],
    ],
    despues: [
      ['Más difícil: para qué se cita a alguien',
        xpMira('hoja', 'Un paso más: el autor cita a alguien **para algo**: apoyarse, discutirle o mostrar otra mirada.', { paras: [['«Las bibliotecas sobran», dijo un concejal.', 'Yo pienso lo contrario.'], ['«Aquí hice mis tareas», cuenta una exalumna.', 'Por eso hay que cuidarla.']] }, [
          ['Aquí cita al concejal para discutirle.', { luz: [0, 1], nota: { 0: 'para discutirle' } }],
          ['Cuidado: la idea de que sobran no es del autor.', { luz: [0], sello: { 0: 'del concejal' } }],
          ['Aquí cita a la exalumna para apoyarse.', { luz: [2, 3], nota: { 1: 'para apoyarse' } }],
          ['La cita da un caso que sostiene lo que el autor pide.', { luz: [3] }],
          ['Pregunta siempre: ¿el autor está de acuerdo con quien cita?', {}],
        ], 'Citar no es estar de acuerdo: mira si el autor se apoya en la cita o la discute.'),
        xpHaz('hoja', '«Un vecino dijo: “El parque es peligroso”. Pero desde que hay luces, juegan ahí cien niños». ¿Para qué se cita al vecino?', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Para apoyar que el parque es peligroso.'], ['Para presentar una idea que el autor discute.'], ['Para contar quién cuida el parque.']], pista: 'Mira qué viene después de «pero».' }, 'El «pero» muestra que el autor no está de acuerdo con el vecino.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Según el autor…» en un texto con varias voces. La trampa es darle al autor la idea de otro.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Para algunos padres, el celular en el colegio distrae. La rectora, en cambio, dice que bien usado ayuda a investigar. Yo creo que lo importante es enseñar a usarlo.'], ['el celular distrae'], ['el celular ayuda a investigar'], ['hay que enseñar a usar el celular'], ['hay que prohibir el celular']] }, [
        ['La pregunta: según el autor, ¿qué es lo importante?', { luz: [0] }],
        ['A es la idea de algunos padres, no del autor.', { luz: [1], nota: { 1: 'de los padres' } }],
        ['B es de la rectora: «dice que» se la da a ella.', { luz: [2], nota: { 2: 'de la rectora' } }],
        ['D no la dice nadie en el texto.', { luz: [4], nota: { 4: 'no está' } }],
        ['«Yo creo» marca la voz del autor: es la C.', { luz: [3], nota: { 3: 'del autor' } }],
      ], 'Antes de responder «según el autor», busca la marca de su voz: yo creo, pienso, considero.'),
      xpHaz('hoja', '«El entrenador asegura que el equipo está listo. Los hinchas dudan. Yo pienso que falta un buen arquero». Según el autor, ¿qué pasa?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El equipo está listo.'], ['Nadie confía en el equipo.'], ['Al equipo le falta un buen arquero.'], ['El equipo va a perder la final.']], pista: 'Esa idea es de otra voz o no la dice nadie. Busca la marca «yo pienso».' }, '«Yo pienso» es la voz del autor: falta un arquero.')],
    cierre: 'Separa las voces, pregunta para qué se cita a cada una y dale al autor solo lo que él dice.',
  });
}
;
//#archivo js/explora-icf-lc-3.js
// Preicfes · Lectura Crítica, mundo 3 «Tesis y Argumentos» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-argumento-1', [
  ['Tema y tesis',
    xpMira('hoja', 'Empecemos por la idea: el **tema** es de qué se habla; la **tesis**, lo que se quiere que aceptes.', { letras: ['A', 'B', 'C', 'D'], paras: [['Los perros en los parques'], ['Hay doce perros en el parque.'], ['Los perros deberían ir con correa.'], ['¿Van con correa?']] }, [
      ['Esto es un tema: no afirma nada.', { luz: [0], nota: { 0: 'tema' } }],
      ['Esto es un dato: se cuenta.', { luz: [1], nota: { 1: 'dato' } }],
      ['Esto se puede discutir: es la tesis.', { luz: [2], nota: { 2: 'tesis' } }],
      ['Y esto pregunta, no defiende.', { luz: [3], nota: { 3: 'pregunta' } }],
      ['La prueba: ¿alguien podría decir que no está de acuerdo?', { luz: [2] }],
    ], 'Tesis: una afirmación que se defiende y se puede discutir.'),
    xpHaz('hoja', 'Subraya la **tesis**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [3], paras: [['Las tareas de vacaciones'], ['Duran tres semanas.'], ['¿Quién las revisa?'], ['Las tareas de vacaciones no enseñan.']], pista: 'Esa no se puede discutir: es un tema, un dato o una pregunta.' }, 'Con esa alguien podría no estar de acuerdo.')],
  ['Razones y adornos',
    xpMira('hoja', 'Segunda idea: una **razón** responde «¿por qué?».', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Hay que cerrar esa calle los domingos.'], ['Los niños no tienen dónde jugar.'], ['Es la calle novena.'], ['En otro barrio bajaron los accidentes.']] }, [
      ['La tesis: cerrar la calle.', { luz: [0] }],
      ['¿Por qué? No hay dónde jugar.', { luz: [1], nota: { 1: 'razón' } }],
      ['El número de la calle no responde por qué.', { luz: [2], tacha: [2], nota: { 2: 'adorno' } }],
      ['¿Por qué? Porque funcionó en otra parte.', { luz: [3], nota: { 3: 'razón con prueba' } }],
      ['Une la razón y la tesis con «porque»: si suena, sirve.', {}],
    ], 'Prueba: tesis + porque + razón. Si no une, no es una razón.'),
    xpHaz('hoja', 'Tesis: «El colegio debe abrir la biblioteca el sábado». **Tacha** las dos que no son razones.', { modo: 'tacha', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Tiene puertas azules.'], ['Muchos no tienen dónde estudiar.'], ['El sábado va después del viernes.'], ['En semana está llena.']], pista: 'Alguna de las tachadas sí responde por qué.' }, 'Las puertas y el calendario no responden por qué.')],
  ['El otro lado',
    xpMira('hoja', 'Tercera idea: un buen argumento trae **lo que dirían otros** y lo contesta.', { paras: [['Propongo huertas en los techos.'], ['Se dirá que pesan mucho.'], ['Es cierto en techos de zinc.'], ['Pero en placas de cemento resisten.']] }, [
      ['Primero, lo que se propone: la tesis.', { luz: [0], nota: { 0: 'se propone algo' } }],
      ['«Se dirá» trae la objeción.', { luz: [1], nota: { 1: 'contraargumento' } }],
      ['«Es cierto» le reconoce una parte.', { luz: [2], nota: { 2: 'concesión' } }],
      ['Y «pero» responde a la objeción.', { luz: [3], nota: { 3: 'respuesta' } }],
      ['Nombrar una objeción no es estar de acuerdo con ella.', { luz: [1] }],
    ], '«Se dirá» objeta, «es cierto» concede y «pero» responde.'),
    xpHaz('hoja', 'Pon al margen el papel de cada oración.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['respuesta', 'tesis', 'contraargumento'], meta: [1, 2, 0], paras: [['Conviene reducir el uniforme.'], ['Algunos dirán que así habrá burlas por la ropa.'], ['Sin embargo, donde se hizo no aumentaron.']], pista: 'Alguna no va ahí: busca «conviene», «dirán» y «sin embargo».' }, 'Se propone, se objeta y se responde.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El puente está viejo. Hay que cerrarlo: tiene grietas, aunque sea bonito». Subraya la **tesis**.', { modo: 'toca', meta: [1], paras: [['El puente está viejo.', 'Hay que cerrarlo:', 'tiene grietas,', 'aunque sea bonito.']], pista: 'Esa es un dato, una razón o una concesión.' }, '«Hay que» pide algo que otros pueden discutir.')],
], 'Tema no es tesis; la razón responde por qué; y la objeción se contesta.');

xpLec('icf-lc-argumento-2', [
  ['Más firme o más débil',
    xpMira('hoja', 'Empecemos por la idea: un dato nuevo **fortalece** o **debilita** si cambia lo que crees.', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Leer de noche ayuda a dormir.'], ['Quienes leyeron se durmieron antes.'], ['Quienes leyeron también apagaron el celular.'], ['Los libros eran de pasta dura.']] }, [
      ['Arriba está la tesis que se defiende.', { luz: [0] }],
      ['Se durmieron antes: la hace más creíble.', { luz: [1], nota: { 1: 'fortalece' } }],
      ['Apagaron el celular: quizá fue eso.', { luz: [2], nota: { 2: 'debilita' } }],
      ['La pasta no cambia nada.', { luz: [3], nota: { 3: 'no pesa' } }],
      ['Pregunta: con este dato, ¿creo más, menos o igual?', {}],
    ], 'Otra causa posible es una de las maneras más fuertes de debilitar.'),
    xpHaz('hoja', 'Tesis: «El nuevo semáforo redujo los choques». Subraya el dato que la **debilita**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Hubo la mitad de choques.'], ['Ese mes cerraron la avenida por obras.'], ['El semáforo tiene tres luces.']], pista: 'Ese la apoya o no pesa. Busca otra causa posible.' }, 'Con la avenida cerrada habría menos choques de todos modos.')],
  ['De pocos a todos',
    xpMira('hoja', 'Segunda idea: de **pocos casos** no se concluye sobre **todos**.', { letras: ['1', 'a', 'b', 'c'], paras: [['Tres vecinos míos madrugan y son alegres.'], ['Esos tres madrugan y son alegres.'], ['Todo el que madruga es alegre.'], ['Madrugar da alegría.']] }, [
      ['Esto es lo que se vio.', { luz: [0] }],
      ['Esta dice justo lo visto.', { luz: [1], nota: { 1: 'alcance justo' } }],
      ['Esta salta a todos.', { luz: [2], nota: { 2: 'generaliza' } }],
      ['Esta además inventa una causa.', { luz: [3], nota: { 3: 'inventa causa' } }],
      ['Cuidado con todos, siempre, nunca y porque.', {}],
    ], 'La conclusión no puede ser más grande que la prueba.'),
    xpHaz('hoja', 'En dos colegios visitados la huerta bajó la basura. **Tacha** las dos que dicen de más.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['La huerta baja la basura en todos los colegios.'], ['En esos dos, bajó la basura.'], ['Sin huerta, la basura siempre sube.']], pista: 'Alguna de las tachadas dice justo lo que se vio.' }, '«Todos» y «siempre» van más allá de dos colegios.')],
  ['Dato, ejemplo o imagen',
    xpMira('hoja', 'Tercera idea: no todo lo que **convence** prueba.', { paras: [['De 50 casas, 30 ahorraron agua.'], ['Mi tía ahorró agua.'], ['El agua es como la paciencia: se acaba.'], ['Un experto lo recomienda.']] }, [
      ['Un conteo prueba bastante.', { luz: [0], nota: { 0: 'dato' } }],
      ['Un caso muestra, pero es uno solo.', { luz: [1], nota: { 1: 'ejemplo' } }],
      ['Una comparación hace ver, no prueba.', { luz: [2], nota: { 2: 'imagen' } }],
      ['Una autoridad pesa si sabe de eso.', { luz: [3], nota: { 3: 'autoridad' } }],
      ['Un texto los mezcla; tú debes separarlos.', {}],
    ], 'Dato, ejemplo, imagen y autoridad no pesan lo mismo.'),
    xpHaz('hoja', 'Pon al margen con qué convence cada una.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['imagen', 'dato', 'ejemplo'], meta: [1, 2, 0], paras: [['Ocho de cada diez lo usan.'], ['En mi cuadra, don Luis lo usa.'], ['Es un paraguas para el alma.']], pista: 'Alguna no va ahí: ¿cuenta, muestra un caso o compara?' }, 'Contar, mostrar un caso y comparar.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', 'Tesis: «Los grupos pequeños aprenden más». Subraya el dato que la **fortalece**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Los salones son verdes.'], ['Un grupo grande sacó la mejor nota.'], ['Con los mismos profesores, los grupos pequeños subieron más.']], pista: 'Ese no pesa o va en contra.' }, 'Con todo lo demás igual, subieron más.')],
], 'Pesa cada dato, cuida el alcance y separa lo que prueba de lo que adorna.');
;
//#archivo js/explora-icf-lc-3-pasos.js
// Preicfes · Lectura Crítica, mundo 3 «Tesis y Argumentos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): argumento, tesis,
// premisa y peso de una razón definidos desde cero; luego la tesis que llega al final, lo que fortalece sin parecerlo y las trampas
// del examen (tema frente a tesis, lo que habla del tema pero no pesa). Textos breves propios.
{
  xpAmplia('icf-lc-argumento-1', {
    conecta: 'icf-lc-inferir-3',
    desde: [
      ['Desde cero: qué es argumentar',
        xpMira('hoja', 'Antes de las palabras difíciles: **argumentar** es dar razones para que otro acepte una idea. Lo haces cuando pides permiso para salir.', { paras: [['Ma, déjame ir al paseo.'], ['Ya hice las tareas.'], ['Va la profesora y volvemos a las cinco.']] }, [
          ['En la lección de hecho y opinión viste que una opinión se puede discutir.', {}],
          ['Argumentar es defenderla para convencer a alguien.', {}],
          ['Lo que se quiere lograr es la tesis: ir al paseo.', { luz: [0], nota: { 0: 'tesis' } }],
          ['Lo que se da para lograrlo son las razones.', { luz: [1, 2], nota: { 1: 'razón', 2: 'razón' } }],
          ['Tesis más razones forman un argumento.', { luz: [0, 1, 2] }],
          ['Si nadie pudiera estar en desacuerdo, no haría falta argumentar.', {}],
        ], 'Argumento: una tesis (lo que se quiere que aceptes) y las razones que la apoyan.'),
        xpHaz('hoja', 'Subraya la **tesis**: lo que se quiere que aceptes.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['El parque necesita canecas.'], ['La gente bota la basura en el pasto.'], ['Los perros riegan las bolsas.']], pista: 'Esa es una razón: responde por qué. Busca lo que se pide.' }, 'Las otras dos responden por qué hacen falta las canecas.')],
    ],
    despues: [
      ['Más difícil: la tesis que llega al final',
        xpMira('hoja', 'Un paso más: las razones también se llaman **premisas**. Y la tesis no siempre va al comienzo: a veces llega de última.', { paras: [['Los buses pasan llenos a las seis.'], ['Muchos estudiantes llegan tarde a primera hora.'], ['A las seis y media pasa un bus vacío.'], ['Por eso, el colegio debería entrar media hora después.']] }, [
          ['Premisa: una afirmación que sirve de base a otra.', {}],
          ['Estas tres son premisas: dan datos.', { luz: [0, 1, 2], nota: { 0: 'premisa', 1: 'premisa', 2: 'premisa' } }],
          ['«Por eso» anuncia lo que se concluye de ellas.', { luz: [3] }],
          ['Esa es la tesis, aunque llegue de última.', { luz: [3], nota: { 3: 'tesis' } }],
          ['Busca lo que se pide; no te fíes del lugar.', {}],
        ], 'Premisa: la base. Tesis: lo que se concluye y se pide, esté donde esté.'),
        xpHaz('hoja', 'Subraya la **tesis** de este texto.', { modo: 'toca', meta: [2], paras: [['En la vereda no hay señal.', 'Los niños no pueden hacer tareas en línea.', 'La alcaldía debería poner una antena.', 'Ya lo hizo el pueblo vecino.']], pista: 'Esa es una premisa: da un dato. Busca la que pide algo que se puede discutir.' }, '«Debería» pide algo: esa es la tesis, aunque no esté al final.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál es la tesis del texto?». La trampa más común es una opción que dice **el tema**.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Las ciclorrutas se llenan de motos. Los ciclistas tienen que bajarse a la calle. La ciudad debe multar a las motos que las usen.'], ['las ciclorrutas de la ciudad'], ['las motos ocupan las ciclorrutas'], ['la ciudad debe multar a las motos que usan las ciclorrutas'], ['las motos deben desaparecer']] }, [
        ['La pregunta: ¿cuál es la tesis del texto?', { luz: [0] }],
        ['A es el tema: de qué se habla, sin afirmar nada.', { luz: [1], nota: { 1: 'tema' } }],
        ['B es una premisa: un dato que sostiene la tesis.', { luz: [2], nota: { 2: 'premisa' } }],
        ['D exagera: el texto no pide eso.', { luz: [4], nota: { 4: 'exagera' } }],
        ['C es lo que se pide y se puede discutir: la tesis.', { luz: [3], nota: { 3: 'tesis' } }],
      ], 'Tesis: lo que el autor defiende. No es el tema ni un dato de apoyo.'),
      xpHaz('hoja', '«En el pueblo no hay dónde reciclar. Las bolsas terminan en la quebrada. El municipio debe poner puntos de reciclaje». ¿Cuál es la tesis?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El reciclaje en el pueblo.'], ['Las bolsas terminan en la quebrada.'], ['El municipio debe poner puntos de reciclaje.'], ['Nadie en el pueblo recicla.']], pista: 'Esa es el tema, un dato o una exageración. Busca lo que se pide.' }, 'Lo que se pide al municipio es la tesis.')],
    cierre: 'La tesis es lo que se defiende; las premisas la sostienen; el tema solo dice de qué se habla.',
  });

  xpAmplia('icf-lc-argumento-2', {
    conecta: 'icf-lc-argumento-1',
    desde: [
      ['Desde cero: un argumento se puede pesar',
        xpMira('hoja', 'Antes de las palabras difíciles: un argumento es como una mesa. Las razones son las patas, y unas sostienen más que otras.', { letras: ['tesis', 'a', 'b'], paras: [['Esta tienda es la más barata del barrio.'], ['Comparé diez productos y aquí costaban menos.'], ['Me lo dijo el dueño.']] }, [
          ['En la lección de tesis y razones viste que la razón responde «por qué».', {}],
          ['Arriba está la tesis que se defiende.', { luz: [0] }],
          ['Comparar diez productos es una pata firme.', { luz: [1], nota: { 1: 'firme' } }],
          ['Que lo diga el dueño es una pata débil: a él le conviene.', { luz: [2], nota: { 2: 'débil' } }],
          ['Fortalecer es poner una pata más firme; debilitar, aflojar una.', {}],
        ], 'Una razón pesa más si se puede comprobar y si quien la da no gana nada.'),
        xpHaz('hoja', 'Tesis: «La nueva cancha sintética atrae más gente». Subraya la razón más **firme**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El entrenador dice que se ve bonita.'], ['Antes iban 40 personas al mes; ahora van 120.'], ['La cancha es verde.']], pista: 'Esa no se puede comprobar o no responde por qué. Busca algo que se cuente.' }, 'Contar a la gente antes y después es una pata firme.')],
    ],
    despues: [
      ['Más difícil: descartar la otra causa',
        xpMira('hoja', 'Un paso más: también **fortalece** descartar otra causa. Si quitas la duda, la tesis queda más firme.', { letras: ['tesis', 'a', 'b', 'c'], paras: [['Las clases de música subieron las notas de matemáticas.'], ['Los de música también tenían más horas de tutoría.'], ['Los dos grupos tenían las mismas tutorías.'], ['La profesora de música es nueva.']] }, [
          ['Arriba está la tesis.', { luz: [0] }],
          ['La a trae otra causa posible: debilita.', { luz: [1], nota: { 1: 'debilita' } }],
          ['La b quita esa duda: los grupos eran iguales en tutorías.', { luz: [2], nota: { 2: 'fortalece' } }],
          ['Sin otra diferencia, la música queda como explicación.', { luz: [0, 2] }],
          ['La c no cambia nada: no pesa.', { luz: [3], nota: { 3: 'no pesa' } }],
        ], 'Debilita lo que trae otra causa; fortalece lo que la descarta.'),
        xpHaz('hoja', 'Tesis: «El nuevo horario de la ruta bajó las llegadas tarde». Subraya el dato que la **fortalece**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ese mes abrieron un puente que acorta el camino.'], ['En ese tiempo no cambió nada más en el colegio ni en las vías.'], ['La ruta es amarilla.']], pista: 'Ese dato trae otra causa o no pesa. Busca el que descarta otras explicaciones.' }, 'Si nada más cambió, el horario queda como explicación.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «¿Cuál afirmación **debilita** el argumento?». La trampa es la opción que habla del tema pero no pesa.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Desde que el barrio tiene cámaras, bajaron los robos. Las cámaras evitan el delito.'], ['Las cámaras son costosas.'], ['Ese mismo año llegó una patrulla fija al barrio.'], ['Los vecinos están contentos con las cámaras.'], ['Las cámaras nunca fallan.']] }, [
        ['La pregunta: ¿qué debilita la idea de que las cámaras evitan robos?', { luz: [0] }],
        ['A habla de las cámaras, pero el precio no cambia la causa.', { luz: [1], nota: { 1: 'no pesa' } }],
        ['C habla de gusto, no de robos: tampoco pesa.', { luz: [3], nota: { 3: 'no pesa' } }],
        ['D más bien apoya, y además es un absoluto.', { luz: [4], nota: { 4: 'apoya' } }],
        ['B trae otra causa posible: la patrulla. Esa debilita.', { luz: [2], nota: { 2: 'debilita' } }],
      ], 'Para debilitar una causa, busca otra explicación del mismo resultado.'),
      xpHaz('hoja', '«Los que desayunan bien sacan mejores notas. Desayunar mejora el estudio». ¿Qué debilita el argumento?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El desayuno tiene frutas.'], ['Los que desayunan bien también duermen más horas.'], ['Muchos colegios dan desayuno.'], ['Todos los que desayunan ganan el año.']], pista: 'Esa opción habla del desayuno, pero no cambia la causa. Busca otra explicación de las notas.' }, 'Dormir más es otra causa posible de las buenas notas.')],
    cierre: 'Pesa cada razón: lo comprobable sostiene, otra causa debilita y descartarla fortalece.',
  });
}
;
//#archivo js/explora-icf-lc-4.js
// Preicfes · Lectura Crítica, mundo 4 «Textos Literarios» (Explora, escena «hoja»). Textos cortos propios.
xpLec('icf-lc-literario-1', [
  ['¿Quién cuenta?',
    xpMira('hoja', 'Empecemos por la idea: el **narrador** es la voz que cuenta, no quien firma el libro.', { letras: ['A', 'B', 'C'], paras: [['Yo vi caer el árbol y corrí.'], ['Él vio caer el árbol y corrió.'], ['Ella temía, aunque nadie lo supo nunca.']] }, [
      ['«Yo vi»: quien cuenta está dentro de la historia.', { luz: [0], nota: { 0: 'primera persona' } }],
      ['«Él vio»: lo cuenta alguien desde afuera.', { luz: [1], nota: { 1: 'tercera persona' } }],
      ['Si sabe lo que nadie supo, lo sabe todo.', { luz: [2], nota: { 2: 'sabe todo' } }],
      ['Un narrador niño puede tener un autor de ochenta años.', {}],
      ['Por eso no digas «el autor» cuando habla el narrador.', {}],
    ], 'Yo: dentro. Él o ella: desde afuera. El autor inventa esa voz.'),
    xpHaz('hoja', 'Subraya la que cuenta alguien **de adentro** de la historia.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Marta abrió la carta y lloró.'], ['El viejo pensaba en el mar.'], ['Mi hermana abrió la carta y no quiso leérmela.']], pista: 'Busca «mi», «me» o «yo».' }, '«Mi hermana» y «leérmela»: quien cuenta es un personaje.')],
  ['Por lo que hacen',
    xpMira('hoja', 'Segunda idea: un personaje se conoce por **sus actos**, más que por lo que le dicen.', { paras: [['Todos decían que Elías era tacaño.'], ['Cada mes dejaba pan en la puerta de la viuda.'], ['Golpeaba y se iba antes de que abriera.']] }, [
      ['Esto es lo que otros dicen de él.', { luz: [0], nota: { 0: 'lo que dicen' } }],
      ['Esto es lo que hace de verdad.', { luz: [1], nota: { 1: 'lo que hace' } }],
      ['Y lo hace sin que lo vean: no busca aplausos.', { luz: [2], nota: { 2: 'sin ser visto' } }],
      ['Conclusión: es generoso, aunque digan otra cosa.', { luz: [1, 2] }],
      ['El texto nunca usó esa palabra: la dedujiste.', {}],
    ], 'Mira lo que hace y di qué muestra: eso se deduce.'),
    xpHaz('hoja', '«Revisó tres veces la cerradura, se acostó y volvió a levantarse». Subraya lo que muestra.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Tiene mucho sueño.'], ['Está intranquilo.'], ['Es cerrajero.']], pista: '¿Por qué alguien revisa tantas veces lo mismo?' }, 'Revisar y levantarse otra vez muestran inquietud.')],
  ['Lo que cambia',
    xpMira('hoja', 'Tercera idea: un cuento vive de **un cambio**.', { paras: [['Iris le temía al perro de la esquina.'], ['Una noche de lluvia lo oyó llorar.'], ['Salió con una toalla.'], ['Hoy duerme a los pies de su cama.']] }, [
      ['Al comienzo hay una situación: le teme.', { luz: [0], nota: { 0: 'comienzo' } }],
      ['Algo la rompe: lo oye llorar.', { luz: [1], nota: { 1: 'conflicto' } }],
      ['El personaje decide y actúa.', { luz: [2], nota: { 2: 'decisión' } }],
      ['Al final, algo ya no es igual.', { luz: [3], nota: { 3: 'final' } }],
      ['Compara el principio con el final y tendrás el tema.', { luz: [0, 3] }],
    ], 'Comienzo, conflicto, decisión y final: el tema está en el cambio.'),
    xpHaz('hoja', 'Pon al margen qué es cada parte.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['final', 'comienzo', 'conflicto'], meta: [1, 2, 0], paras: [['Joel nunca cantaba en público.'], ['Un día enfermó el solista y nadie más sabía la letra.'], ['Ahora le piden otra.']], pista: 'Alguna no va ahí: busca «nunca», «un día» y «ahora».' }, '«Nunca» abre, «un día» rompe y «ahora» cierra.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«Mi abuelo no sabía leer. Cada noche abría el periódico, pasaba las hojas despacio y me decía: “Hoy no hay nada”». Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Al abuelo le aburrían las noticias.'], ['Al abuelo le daba pena no saber leer.'], ['El periódico venía en blanco.']], pista: 'Junta que no sabía leer con lo que hacía cada noche.' }, 'Finge leer ante su nieto: le daba pena no saber.')],
], 'Di quién cuenta, mira lo que hacen y compara el comienzo con el final.');

xpLec('icf-lc-literario-2', [
  ['Como y es',
    xpMira('hoja', 'Empecemos por la idea: una **imagen** dice una cosa con otra.', { paras: [['Sus manos eran ásperas.'], ['Sus manos eran como corteza.'], ['Sus manos, dos raíces viejas.']] }, [
      ['Esto es literal: describe tal cual.', { luz: [0], nota: { 0: 'literal' } }],
      ['Con «como» se comparan dos cosas.', { luz: [1], nota: { 1: 'símil' } }],
      ['Sin «como», una cosa pasa a ser la otra.', { luz: [2], nota: { 2: 'metáfora' } }],
      ['Las tres hablan de manos gastadas por el trabajo.', { luz: [0, 1, 2] }],
      ['Pregunta siempre en qué se parecen las dos cosas.', {}],
    ], 'Símil: con «como». Metáfora: una cosa es la otra.'),
    xpHaz('hoja', 'Subraya la **metáfora**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La noche es un pozo.'], ['La noche es como un pozo.'], ['La noche es oscura.']], pista: 'Una compara con «como» y otra es literal.' }, 'Dice que la noche **es** un pozo, sin «como».')],
  ['Dar vida y exagerar',
    xpMira('hoja', 'Segunda idea: se puede **dar vida** a las cosas o **exagerar** para que se sienta.', { paras: [['La puerta se quejó al abrir.'], ['Esperé mil años en esa fila.'], ['Qué puntual: llegaste dos horas tarde.']] }, [
      ['Una puerta no se queja: le dieron rasgos de persona.', { luz: [0], nota: { 0: 'personificación' } }],
      ['Nadie espera mil años: es una exageración.', { luz: [1], nota: { 1: 'hipérbole' } }],
      ['Y aquí se dice lo contrario de lo que se piensa.', { luz: [2], nota: { 2: 'ironía' } }],
      ['Ninguna quiere engañar: quieren que sientas algo.', {}],
      ['Traduce: ¿qué pasó de verdad?', {}],
    ], 'Dar vida, exagerar o decir lo contrario: traduce a lo que pasó.'),
    xpHaz('hoja', 'Pon al margen la figura de cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['ironía', 'personificación', 'hipérbole'], meta: [1, 2, 0], paras: [['El viento leía los periódicos de la plaza.'], ['Tengo un millón de tareas.'], ['¡Qué silencio!, dijo en medio del ruido.']], pista: 'Alguna no va ahí: ¿da vida, exagera o dice lo contrario?' }, 'El viento lee, un millón exagera y el silencio es ironía.')],
  ['Objetos que cargan algo',
    xpMira('hoja', 'Tercera idea: un **símbolo** es un objeto que carga con algo más.', { paras: [['En la mesa siempre había un plato de más.'], ['Nadie lo usaba, nadie lo quitaba.'], ['El día que llegó la carta, mamá lo guardó.']] }, [
      ['Un plato de más no es solo loza.', { luz: [0], nota: { 0: 'objeto' } }],
      ['Que nadie lo quite muestra que alguien falta.', { luz: [1], nota: { 1: 'espera' } }],
      ['Guardarlo es dejar de esperar.', { luz: [2], nota: { 2: 'cambio' } }],
      ['El plato es la espera de esa familia.', { luz: [0, 2] }],
      ['Un símbolo se nota porque vuelve y porque algo le pasa.', {}],
    ], 'Símbolo: un objeto que vuelve y cambia con los personajes.'),
    xpHaz('hoja', 'Al comienzo la ventana está clausurada; al final ella la abre y entra el sol. Subraya lo que representa abrirla.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Que hace calor.'], ['Que la ventana es nueva.'], ['Que vuelve a vivir hacia afuera.']], pista: '¿Qué cambió en ella, además de la ventana?' }, 'Pasa de encerrada a abierta: la ventana es ella.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El reloj de la sala se murió el mismo día que el abuelo, y nadie quiso darle cuerda». Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El reloj era de mala calidad.'], ['La familia detuvo su vida por la pérdida.'], ['Nadie sabía darle cuerda.']], pista: 'Mira qué personifica y qué significa no querer darle cuerda.' }, 'El reloj detenido representa a la familia en duelo.')],
], 'Reconoce la figura, tradúcela y pregunta qué carga el objeto.');

xpLec('icf-lc-literario-3', [
  ['La voz del poema',
    xpMira('hoja', 'Empecemos por la idea: en un poema habla **una voz**, que no es el poeta.', { paras: [['Soy la silla del patio,'], ['guardo el peso de los que se fueron.'], ['Nadie me pregunta por mis piernas.']] }, [
      ['¿Quién habla? Una silla, no una persona.', { luz: [0], nota: { 0: 'la voz' } }],
      ['Nos cuenta lo que siente: guarda ausencias.', { luz: [1], nota: { 1: 'lo que siente' } }],
      ['Y se queja con un poco de humor.', { luz: [2], nota: { 2: 'el tono' } }],
      ['El poeta la inventó para decir algo suyo.', {}],
      ['Pregunta primero quién habla y a quién.', {}],
    ], 'La voz poética habla; el poeta la inventa.'),
    xpHaz('hoja', '«Río, llévame la pena / que no la quiero contar». Subraya a quién le habla la voz.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Al río'], ['A la pena'], ['A los lectores']], pista: '¿A quién nombra antes de pedir algo?' }, 'Nombra al río y le pide que se lleve la pena.')],
  ['Repetir y sonar',
    xpMira('hoja', 'Segunda idea: en un poema se **repite** para que algo pese.', { paras: [['Vuelvo a la casa,'], ['vuelvo a la puerta,'], ['vuelvo a tu nombre.'], ['Y no estás.']] }, [
      ['«Vuelvo» empieza tres versos: es una anáfora.', { luz: [0, 1, 2], nota: { 0: 'anáfora' } }],
      ['Cada vuelta lo acerca más a alguien.', { luz: [2] }],
      ['El cuarto verso rompe la repetición.', { luz: [3], nota: { 3: 'se rompe' } }],
      ['Ahí está el golpe: la persona no está.', { luz: [3] }],
      ['Donde se rompe el ritmo suele estar lo importante.', {}],
    ], 'La repetición pesa; donde se rompe, está el golpe.'),
    xpHaz('hoja', 'Subraya el verso que **rompe** la repetición.', { modo: 'toca', letras: ['1', '2', '3', '4'], meta: [3], paras: [['Nadie apagó la luz,'], ['nadie cerró la puerta,'], ['nadie lloró en la sala.'], ['Solo el perro lo supo.']], pista: 'Tres versos empiezan igual.' }, '«Solo el perro» rompe la serie de «nadie».')],
  ['Tema y tono',
    xpMira('hoja', 'Tercera idea: el **tema** es de qué habla en el fondo; el **tono**, con qué sentimiento.', { paras: [['Cosía mi abuela botones,'], ['cosía la tarde al mantel,'], ['y una noche, sin hilo,'], ['se nos descosió.']] }, [
      ['En la superficie, una abuela que cose.', { luz: [0], nota: { 0: 'superficie' } }],
      ['Coser la tarde: unía a la familia.', { luz: [1] }],
      ['Sin hilo y descosida: murió.', { luz: [2, 3], nota: { 3: 'lo que pasó' } }],
      ['Tema: la pérdida de quien une a una familia.', { luz: [1, 3] }],
      ['Tono: tierno y triste, sin gritar.', {}],
    ], 'Superficie, fondo y sentimiento: tema y tono.'),
    xpHaz('hoja', '«Mi escuela tiene goteras, / tiene un balde por pupitre, / y aun así me sé de memoria / el color de su campana». Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Furioso'], ['Cariñoso, a pesar de todo'], ['Indiferente']], pista: 'Mira qué viene después de «aun así».' }, '«Aun así» cambia la queja por cariño.')],
  ['Ahora sí, un problema',
    xpHaz('hoja', '«El mar no tiene memoria, / por eso canta. / Yo, que sí tengo, / lo escucho». Subraya lo que sugiere.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El mar olvida a los pescadores.'], ['La voz sabe cantar mejor.'], ['Recordar le impide a la voz estar alegre.']], pista: 'Compara por qué canta uno y por qué el otro solo escucha.' }, 'Quien recuerda no canta: escucha. La memoria pesa.')],
], 'Quién habla, qué se repite, de qué trata y con qué sentimiento.');
;
//#archivo js/explora-icf-lc-4-pasos.js
// Preicfes · Lectura Crítica, mundo 4 «Textos Literarios», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): texto literario,
// narrador, personaje, sentido figurado, verso, estrofa y voz poética definidos desde cero; luego el narrador que sabe poco, la
// figura que cambia con el contexto, el tono que choca con las palabras y las trampas del examen. Textos breves propios.
{
  xpAmplia('icf-lc-literario-1', {
    conecta: 'icf-lc-estructura-3',
    desde: [
      ['Desde cero: qué es un texto literario',
        xpMira('hoja', 'Antes de las palabras difíciles: un **texto literario** inventa un mundo con palabras: un cuento, una novela, un poema.', { paras: [['Una noticia: «El martes llovió en Pasto».'], ['Un cuento: «Esa tarde la lluvia llegó a Pasto buscando a alguien».']] }, [
          ['En la lección de voces viste que no siempre habla quien escribe.', {}],
          ['La noticia informa un hecho real.', { luz: [0], nota: { 0: 'informa' } }],
          ['El cuento inventa: la lluvia busca a alguien.', { luz: [1], nota: { 1: 'inventa' } }],
          ['En un cuento, la voz que cuenta se llama narrador.', { luz: [1] }],
          ['Los seres a quienes les pasa la historia son los personajes.', {}],
          ['Y lo que les pasa, en orden, es la trama.', {}],
        ], 'Literatura: un mundo inventado. Narrador: quien cuenta. Personajes: a quienes les pasa.'),
        xpHaz('hoja', 'Pon al margen qué es cada parte del cuento.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['personaje', 'narrador', 'trama'], meta: [1, 0, 2], paras: [['«Yo lo vi todo desde la ventana».'], ['Don Tulio, el zapatero del barrio.'], ['Perdió su martillo, lo buscó y lo encontró.']], pista: 'Alguno no va ahí: ¿quién cuenta, a quién le pasa y qué pasa?' }, 'El «yo» cuenta, don Tulio vive la historia y lo que pasa es la trama.')],
    ],
    despues: [
      ['Más difícil: el narrador que sabe poco',
        xpMira('hoja', 'Un paso más: un narrador puede **equivocarse** o saber poco. Lo que él cree no siempre es lo que pasó.', { paras: [['Yo tenía seis años y estaba seguro:'], ['papá se iba cada lunes porque le gustaba el bus.'], ['Volvía cansado, con olor a cemento y las manos rotas.']] }, [
          ['Narra un niño de seis años.', { luz: [0], nota: { 0: 'narrador niño' } }],
          ['Él cree que el papá viaja por gusto.', { luz: [1], nota: { 1: 'lo que cree' } }],
          ['Pero las pistas dicen otra cosa: cemento y manos rotas.', { luz: [2], nota: { 2: 'las pistas' } }],
          ['El lector entiende más que el narrador: el papá trabaja duro.', { luz: [1, 2] }],
          ['No confundas lo que cree el narrador con lo que muestra el texto.', {}],
        ], 'Si el narrador sabe poco, las pistas dicen más que sus palabras.'),
        xpHaz('hoja', '«Mi hermana dice que ya no le gusta bailar. Cada noche, con la puerta cerrada, se oye música y el piso cruje». Subraya lo que se deduce.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Odia la música.'], ['Sigue bailando a escondidas.'], ['El piso está dañado.']], pista: 'Junta lo que dice la hermana con lo que se oye cada noche.' }, 'Lo que hace contradice lo que dice: sigue bailando.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «Del personaje se puede afirmar que…». La buena sale de **lo que hace**, no de lo que dicen de él.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['Todos llamaban a Rubiela «la brava». Pero cuando el perro del vecino se enfermó, ella pasó la noche cuidándolo y nunca lo contó.'], ['Es brava, como dicen todos.'], ['Es cariñosa, aunque no lo muestre.'], ['Es veterinaria.'], ['Odia a los vecinos.']] }, [
        ['La pregunta: ¿qué se puede afirmar de Rubiela?', { luz: [0] }],
        ['A repite lo que dicen otros, no lo que ella hace.', { luz: [1], nota: { 1: 'lo que dicen' } }],
        ['C inventa un oficio que el texto no menciona.', { luz: [3], nota: { 3: 'no está' } }],
        ['D contradice lo que hizo por el perro del vecino.', { luz: [4], nota: { 4: 'al revés' } }],
        ['B sale de sus actos: cuida y no lo cuenta.', { luz: [2], nota: { 2: 'se deduce' } }],
      ], 'El personaje se conoce por sus actos; las opiniones de otros pueden ser la trampa.'),
      xpHaz('hoja', '«Mi abuela guardaba las cartas del abuelo en una caja. Nunca la abría, pero la limpiaba cada día». Subraya lo que se deduce de la abuela.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Tenía muchas cajas.'], ['Las cartas no le importaban.'], ['Cuidaba un recuerdo valioso.'], ['El abuelo vivía con ella.']], pista: 'Junta las dos acciones: no abrirla y limpiarla cada día.' }, 'Limpiar la caja cada día muestra que el recuerdo le importa.')],
    cierre: 'Distingue autor y narrador, mira lo que hacen los personajes y compara el comienzo con el final.',
  });

  xpAmplia('icf-lc-literario-2', {
    conecta: 'icf-lc-literario-1',
    desde: [
      ['Desde cero: literal y figurado',
        xpMira('hoja', 'Antes de las palabras difíciles: el **sentido literal** es lo que dicen las palabras tal cual; el **figurado**, lo que quieren decir.', { paras: [['Me muero de hambre.'], ['Ese examen fue un hueso.'], ['Mi mamá tiene un corazón de oro.']] }, [
          ['En la lección del narrador viste que las pistas dicen más que las palabras.', {}],
          ['Nadie se muere por almorzar tarde: es una manera de hablar.', { luz: [0], nota: { 0: 'mucha hambre' } }],
          ['Un examen no es un hueso: se dice que fue difícil.', { luz: [1], nota: { 1: 'difícil' } }],
          ['Un corazón de oro no brilla: habla de bondad.', { luz: [2], nota: { 2: 'bondad' } }],
          ['Las usas a diario: se llaman figuras.', {}],
          ['Leer una figura es traducirla a lo que de verdad pasa.', {}],
        ], 'Literal: lo que dicen las palabras. Figurado: lo que quieren decir. Las figuras se traducen.'),
        xpHaz('hoja', 'Pon al margen qué quiere decir cada frase.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['está muy cansado', 'es muy pequeño', 'está muy bravo'], meta: [1, 2, 0], paras: [['Ese apartamento es una caja de fósforos.'], ['Juan echa humo por las orejas.'], ['Llegué muerto del trabajo.']], pista: 'Alguno no va ahí: traduce cada frase a lo que pasa de verdad.' }, 'Una caja diminuta, humo de rabia y un cansancio enorme.')],
    ],
    despues: [
      ['Más difícil: la figura cambia con el contexto',
        xpMira('hoja', 'Un paso más: una figura no tiene un sentido fijo. El **contexto** de la historia decide qué quiere decir.', { paras: [['Cuando el hijo se fue, la casa quedó en invierno.'], ['Cuando nació la niña, se acabó el invierno de la casa.'], ['En Bogotá el invierno trae aguaceros.']] }, [
          ['Aquí «invierno» no habla del clima: habla de tristeza.', { luz: [0], nota: { 0: 'tristeza' } }],
          ['Aquí la misma imagen se cierra: volvió la alegría.', { luz: [1], nota: { 1: 'fin de la tristeza' } }],
          ['Y aquí «invierno» es literal: la temporada de lluvias.', { luz: [2], nota: { 2: 'literal' } }],
          ['La palabra es la misma; el contexto cambia el sentido.', { luz: [0, 2] }],
          ['Pregunta qué pasó en la historia cuando aparece la figura.', {}],
        ], 'El sentido de una figura sale de lo que pasa en la historia, no del diccionario.'),
        xpHaz('hoja', '«Después de la pelea, entre los dos hermanos se levantó un muro». Subraya lo que significa el muro.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Construyeron una pared en la casa.'], ['Dejaron de hablarse.'], ['Se volvieron más fuertes.']], pista: 'Esa lectura es literal o no sale de la pelea. ¿Qué pasa entre dos personas después de pelear?' }, 'El muro es la distancia que dejó la pelea.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «La expresión X tiene el mismo sentido que…». Hay que traducir la figura sin quedarse en sus palabras.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Desde que cerró la fábrica, el pueblo es un reloj parado».'], ['el pueblo tiene un reloj dañado'], ['en el pueblo la vida se detuvo'], ['el pueblo llega tarde a todo'], ['el pueblo desapareció']] }, [
        ['La pregunta: ¿qué quiere decir «un reloj parado»?', { luz: [0] }],
        ['A lo toma literal: la trampa de las mismas palabras.', { luz: [1], nota: { 1: 'literal' } }],
        ['C usa la idea de tiempo, pero cambia el sentido.', { luz: [3], nota: { 3: 'otro sentido' } }],
        ['D exagera: el pueblo sigue ahí, solo quieto.', { luz: [4], nota: { 4: 'exagera' } }],
        ['B traduce la figura: sin la fábrica, nada se mueve.', { luz: [2], nota: { 2: 'mismo sentido' } }],
      ], 'Traduce la figura a lo que pasó en la historia y busca la opción que lo diga.'),
      xpHaz('hoja', '«Cuando le dieron la noticia, a Marina se le vino el mundo encima». ¿Qué expresión tiene el mismo sentido?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Marina se cayó.'], ['Marina sintió un dolor enorme.'], ['Hubo un temblor.'], ['Marina se puso contenta.']], pista: 'Esa opción toma la frase al pie de la letra o le cambia el sentimiento.' }, 'Que el mundo se le venga encima es sentir un golpe enorme.')],
    cierre: 'Traduce cada figura a lo que pasa en la historia: el contexto decide su sentido.',
  });

  xpAmplia('icf-lc-literario-3', {
    conecta: 'icf-lc-literario-2',
    desde: [
      ['Desde cero: verso, estrofa y voz poética',
        xpMira('hoja', 'Antes de las palabras difíciles: un **poema** se escribe en renglones cortos, los **versos**. Un grupo de versos es una **estrofa**.', { paras: [['La lluvia toca el techo,', 'cuenta los días que faltan.'], ['Yo, desde la cama,', 'le contesto con mi calma.']] }, [
          ['En la lección de figuras viste que una imagen dice una cosa con otra.', {}],
          ['Cada renglón corto es un verso.', { luz: [0], nota: { 0: 'verso' } }],
          ['Los versos juntos forman una estrofa.', { luz: [0, 1], nota: { 0: 'estrofa 1' } }],
          ['Quien habla en el poema es la voz poética: aquí, un «yo».', { luz: [2], nota: { 1: 'voz poética' } }],
          ['La voz no es el poeta: es alguien que él inventa.', {}],
        ], 'Verso: un renglón. Estrofa: un grupo de versos. Voz poética: quien habla en el poema.'),
        xpHaz('hoja', '«Soy el bus de la última ruta, / llevo cansancio y canciones». Subraya quién es la **voz poética**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El poeta'], ['Un bus'], ['Los pasajeros']], pista: 'Busca quién dice «soy».' }, 'Habla un bus: el poeta le prestó la voz.')],
    ],
    despues: [
      ['Más difícil: el tono que choca con las palabras',
        xpMira('hoja', 'Un paso más: un poema puede hablar de algo alegre con un **tono** triste. En ese choque está el sentido.', { paras: [['Qué bonita la fiesta,'], ['todos bailan en la sala;'], ['yo cuido tu silla vacía'], ['por si vuelves a la casa.']] }, [
          ['Empieza alegre: una fiesta bonita.', { luz: [0, 1], nota: { 0: 'alegría' } }],
          ['El tercer verso cambia todo: una silla vacía.', { luz: [2], nota: { 2: 'ausencia' } }],
          ['La voz no baila: espera a alguien que no está.', { luz: [2, 3] }],
          ['El tono final es triste, aunque haya fiesta.', { luz: [3], nota: { 3: 'tono triste' } }],
          ['Tema: la ausencia en medio de la alegría de otros.', { luz: [0, 2] }],
        ], 'Cuando la alegría de afuera choca con la voz, el tono está en lo que siente la voz.'),
        xpHaz('hoja', '«Me regalaron un balcón frente al mar, / y yo, que no sé nadar, / lo miro de lejos, con miedo». Subraya el tono.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Feliz'], ['Temeroso'], ['Burlón']], pista: 'Mira cómo dice la voz que mira el mar.' }, 'El regalo es bonito, pero la voz mira «con miedo».')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En el examen: «En el poema, la voz poética…» o «el tono del poema es…». Las trampas confunden la voz con el poeta.', { letras: ['texto', 'A', 'B', 'C', 'D'], paras: [['«Soy la quebrada del pueblo: / me tiraron llantas y botellas, / y aun así les doy agua cada mañana».'], ['El poeta vive junto a una quebrada.'], ['La quebrada reprocha el daño, pero sigue dando.'], ['La quebrada está feliz con su basura.'], ['El poema enseña a reciclar llantas.']] }, [
        ['La pregunta: ¿qué expresa la voz poética?', { luz: [0] }],
        ['A confunde la voz con el poeta: aquí habla la quebrada.', { luz: [1], nota: { 1: 'no es el poeta' } }],
        ['C ignora el reproche: nadie está feliz con llantas encima.', { luz: [3], nota: { 3: 'al revés' } }],
        ['D convierte el poema en una lección que no da.', { luz: [4], nota: { 4: 'no está' } }],
        ['B junta la queja y el «aun así»: esa es.', { luz: [2], nota: { 2: 'sí' } }],
      ], 'Pregunta quién habla, de qué se queja y qué cambia después de palabras como «aun así».'),
      xpHaz('hoja', '«Me fui del campo a la ciudad grande; / tengo luz, tengo ruido, tengo prisa, / y cada noche sueño con gallinas». ¿Qué expresa la voz?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Odia el campo.'], ['Extraña la vida del campo.'], ['Le encanta la prisa.'], ['El poeta cría gallinas.']], pista: 'Mira con qué sueña cada noche y qué viene después de tanto «tengo».' }, 'Tiene de todo, pero sueña con el campo: lo extraña.')],
    cierre: 'En un poema, pregunta quién habla, con qué tono y qué cambia cuando se rompe lo que se repite.',
  });
}
