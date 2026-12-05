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
//#archivo js/games/cn-medir.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-medir» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNMEDIR = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const casi = (a, b) => Math.abs(a - b) < 1e-6;
  const AR = { tile: '●', slot: 'ahí' };
  // Un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda).
  const PL = (x0, y0, w, h, xm, ym, xi = 0) => ({ x0, y0, w, h, xm, ym, xi, X: x => x0 + (x - xi) / (xm - xi) * w, Y: y => y0 - y / ym * h, dx: px => xi + (px - x0) / w * (xm - xi), dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = g.xi; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x > g.xi ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, r2(x), 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, r2(y), 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  // Una probeta: el vidrio, sus rayas (cada `raya`, con número cada `num`) y el líquido hasta `lvl`.
  const probeta = (K, x, y0, w, h, max, raya, num, lvl, cls = 'fA') => {
    const Y = v => y0 - v / max * h;
    let s = K.r(x, Y(tope(lvl, 0, max)), w, y0 - Y(tope(lvl, 0, max)), `${cls} sn`, 0) + K.l(x, y0 - h - 8, x, y0, 'lm') + K.l(x + w, y0 - h - 8, x + w, y0, 'lm') + K.l(x, y0, x + w, y0, 'lm');
    for (let v = 0; v <= max + 1e-9; v += raya) { const n = Math.abs(v / num - Math.round(v / num)) < 1e-9; s += K.l(x, Y(v), x + (n ? 12 : 7), Y(v), 'lm') + (n ? K.t(x - 5, Y(v) + 4, r2(v), 's tm', 'end') : ''); }
    return s;
  };
  const resorte = (K, x, y1, y2, n = 9, w = 8) => K.pl([[x, y1], ...Array.from({ length: n }, (_, i) => [x + (i % 2 ? w : -w), y1 + (i + 0.5) * (y2 - y1) / n]), [x, y2]], 'lm');
  const sello = (K, x, y, w, ok, s) => K.r(x - w / 2, y - 14, w, 20, ok ? 'bien' : 'mal', 4) + K.t(x, y, s, 's');

  // ══ icf-cn-medir-1 · Unidades y prefijos ══

  // La regla rota: no tiene cero. La cinta empieza en una marca cualquiera y hay que cortar un pedazo de un largo dado: la
  // tijera va en comienzo + largo, no en la marca que dice el largo.
  const RR = { x: cm => 20 + cm * 30, y: 132 };
  XG.tacto('medir-regla-rota', {
    guia: [['drag', 'Lleva la tijera por la cinta hasta donde hay que cortar.', AR]],
    pie: 'Arrastra la tijera sobre la cinta.', alto: () => 204,
    ini: p => ({ c: p.a }),
    asas: p => [{ k: 'c', min: p.rota, max: p.max, paso: 0.1, teclaH: true, cara: XG.asa.h, en: v => [RR.x(v.c), 84], de: x => (x - 20) / 30 }],
    ok: (v, p) => casi(v.c, r2(p.a + p.largo)),
    sol: p => ({ c: r2(p.a + p.largo) }), texto: p => `corte en la marca ${r2(p.a + p.largo)} cm`,
    dib(v, K, p, f) {
      let s = `<path class="xf fc" d="M${RR.x(p.rota) + 4} ${RR.y} l-6 9 l7 8 l-7 9 l6 10 H${RR.x(p.max) + 8} V${RR.y} Z"/>`;
      for (let m = Math.round(p.rota * 10) + 2; m <= p.max * 10; m++) { const e = m % 10 === 0, h = m % 5 === 0; s += K.l(RR.x(m / 10), RR.y, RR.x(m / 10), RR.y + (e ? 14 : h ? 10 : 6), 'lm') + (e ? K.t(RR.x(m / 10), RR.y + 29, m / 10, 's tm') : ''); }
      s += K.t(RR.x(p.max) + 6, RR.y + 50, 'cm', 's tm', 'end') + K.t(20, 30, 'regla rota: ya no tiene el cero', 's tm', 'start');
      s += K.r(RR.x(p.a), 100, RR.x(p.max) + 8 - RR.x(p.a), 20, 'fn', 2) + K.r(RR.x(p.a), 100, RR.x(v.c) - RR.x(p.a), 20, 'fa', 2);
      s += K.l(RR.x(v.c), 64, RR.x(v.c), 126, 'la gr') + K.l(RR.x(p.a), 96, RR.x(p.a), RR.y, 'lm d');
      return s + K.f(f, K.cota(RR.x(p.a), 56, RR.x(v.c), 56, '') + K.t((RR.x(p.a) + RR.x(v.c)) / 2, 48, `${r2(v.c)} − ${p.a} = ${r2(v.c - p.a)} cm`, 's tg'));
    },
    aviso: (v, p) => (casi(v.c, p.largo) ? `Cortaste en la marca ${p.largo}, pero la cinta no empieza en el cero: el pedazo quedó de ${r2(v.c - p.a)} cm.`
      : `Tu pedazo va de la marca ${p.a} a la ${r2(v.c)}: mide ${r2(v.c - p.a)} cm y se pedían ${p.largo}.`),
    bien: (v, p) => `El largo es final menos comienzo: ${r2(p.a + p.largo)} − ${p.a} = ${p.largo} cm.`,
    lee: (v, p) => `$${r2(v.c)} - ${p.a} = ${r2(v.c - p.a)}$ cm`,
  });

  // ¿Esa medida tiene sentido? Cada objeto trae su número; se le pone la unidad. Al lanzar, cada medida se compara con algo conocido.
  const US = ['mm', 'cm', 'm', 'km'], UF = [0.001, 0.01, 1, 1000];
  const como = m => (m < 0.004 ? 'el grueso de una uña' : m < 0.04 ? 'el ancho de un dedo' : m < 0.4 ? 'una mano abierta' : m < 4 ? 'una persona de pie' : m < 60 ? 'un edificio' : m < 3000 ? 'unas cuadras' : m < 2e6 ? 'un viaje entre ciudades' : 'más que todo el país');
  const usY = i => 56 + i * 44, usU = (v, i) => tope(Math.round(v[`u${i}`]), 0, 3);
  const usBien = (v, p) => p.cosas.filter((c, i) => usU(v, i) === c.u).length;
  XG.ensayo('medir-unidad-sensata', {
    guia: [['drag', 'Corre cada ficha hasta la unidad que le da sentido a la medida y toca ▶.', AR]],
    pie: 'Pon la unidad de cada medida y lánzalas.', alto: () => 240, ms: 2200,
    lanza: () => [312, 222],
    ini: p => Object.fromEntries(p.cosas.map((_, i) => [`u${i}`, 0])),
    asas: p => p.cosas.map((_, i) => ({ k: `u${i}`, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [190 + v[`u${i}`] * 36, usY(i)], de: x => (x - 190) / 36 })),
    logra: (v, p) => usBien(v, p) === p.cosas.length,
    resultado: (v, p) => `Con tus unidades, ${usBien(v, p)} de las ${p.cosas.length} medidas tienen sentido.`,
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`u${i}`, c.u])), texto: p => p.cosas.map(c => `${c.n}: ${c.v} ${US[c.u]}`).join('; '),
    aviso: () => 'Compara cada medida con algo que conoces: una uña tiene un milímetro de grueso, una mano mide unos centímetros y una persona, menos de dos metros.',
    bien: (v, p) => `${p.cosas.map(c => `${c.v} ${US[c.u]}`).join(', ')}: primero la magnitud, después el tamaño de la unidad.`,
    dib(v, K, p, t, mem) {
      let s = US.map((u, j) => K.t(190 + j * 36, 26, u, 's tm')).join('');
      p.cosas.forEach((c, i) => {
        const y = usY(i), u = usU(v, i);
        if (t >= 1) s += K.r(6, y - 22, 172, 38, u === c.u ? 'bien' : 'mal', 6);
        s += K.t(12, y - 5, `${c.n}: ${c.v} ${US[u]}`, 's', 'start') + K.l(190, y, 298, y, 'lm') + US.map((_, j) => K.l(190 + j * 36, y - 4, 190 + j * 36, y + 4, 'lm')).join('');
        mem.rastros.forEach(q => { s += K.c(190 + usU(q.v, i) * 36, y - 12, 3, 'fM rastro'); });
        s += K.f(t, K.t(12, y + 10, `como ${como(c.v * UF[u])}`, 's tm', 'start'));
      });
      return s;
    },
  });

  // El podio: tres largos escritos en unidades distintas. Se predice el orden y, al lanzar, las tres tiras crecen a la misma escala.
  const pdY = i => 62 + i * 50, pdR = (v, i) => tope(Math.round(v[`r${i}`]), 0, 3);
  const pdPuesto = (p, i) => 1 + p.tiras.filter(q => q.m > p.tiras[i].m).length;
  XG.ensayo('medir-podio-unidades', {
    guia: [['drag', 'Dale a cada tira su puesto (1.º la más larga) y toca ▶: crecen a la misma escala.', AR]],
    pie: 'Ordena las tres tiras de la más larga a la más corta y lánzalas.', alto: () => 222, ms: 2200,
    lanza: () => [312, 198],
    ini: p => Object.fromEntries(p.tiras.map((_, i) => [`r${i}`, 0])),
    asas: p => p.tiras.map((_, i) => ({ k: `r${i}`, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [214 + v[`r${i}`] * 32, pdY(i)], de: x => (x - 214) / 32 })),
    logra: (v, p) => p.tiras.every((_, i) => pdR(v, i) === pdPuesto(p, i)),
    resultado: (v, p) => `Acertaste ${p.tiras.filter((_, i) => pdR(v, i) === pdPuesto(p, i)).length} de los ${p.tiras.length} puestos.`,
    sol: p => Object.fromEntries(p.tiras.map((_, i) => [`r${i}`, pdPuesto(p, i)])),
    texto: p => [...p.tiras].sort((a, b) => b.m - a.m).map(q => `${q.n} (${q.m} m)`).join(', '),
    aviso: () => 'Así como están escritas no se pueden comparar: pasa las tres a la misma unidad (a metros, por ejemplo) y ordena esos números.',
    bien: (v, p) => `En metros: ${p.tiras.map(q => `${q.n} ${q.m}`).join(', ')}. Con la misma unidad, el orden se ve solo.`,
    dib(v, K, p, t, mem) {
      const M = Math.max(...p.tiras.map(q => q.m)), gano = t >= 1 && p.tiras.every((_, i) => pdR(v, i) === pdPuesto(p, i));
      let s = ['–', '1.º', '2.º', '3.º'].map((u, j) => K.t(214 + j * 32, 28, u, 's tm')).join('');
      p.tiras.forEach((q, i) => {
        const y = pdY(i);
        s += K.t(12, y - 8, `${q.n}: ${q.t}`, 's', 'start') + K.r(12, y, 176, 9, 'fn', 3) + K.r(12, y, 176 * q.m / M * t, 9, 'fA', 3)
          + K.l(214, y, 310, y, 'lm') + [0, 1, 2, 3].map(j => K.l(214 + j * 32, y - 4, 214 + j * 32, y + 4, 'lm')).join('');
        mem.rastros.forEach(r => { s += K.c(214 + pdR(r.v, i) * 32, y - 12, 3, 'fM rastro'); });
        if (t >= 1) s += K.c(200, y + 4, 5, pdR(v, i) === pdPuesto(p, i) ? 'fo' : 'fF');
        if (gano) s += K.t(12, y + 23, `${q.m} m`, 's tg', 'start');
      });
      return s;
    },
  });

  // Correr el punto: las cifras no cambian; se mueve el punto hasta que el número quede en la unidad nueva.
  const PC = { x0: 30, w: 28, y: 112 };
  const pcN = p => p.cifras.length + 3, pcG = v => Math.round(v.g);
  const pcVal = (v, p) => Number((Number(p.cifras) * Math.pow(10, pcG(v) - pcN(p))).toPrecision(10));
  XG.tacto('medir-punto-corre', {
    guia: [['drag', 'Arrastra el punto entre las cifras hasta que el número quede en la unidad nueva.', AR]],
    pie: 'Arrastra el punto decimal entre las cifras.', alto: () => 212,
    ini: p => ({ g: pcN(p) }),
    asas: p => [{ k: 'g', min: 1, max: p.cifras.length + 5, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PC.x0 + v.g * PC.w, 150], de: x => (x - PC.x0) / PC.w }],
    ok: (v, p) => v.g === pcN(p) + p.por,
    sol: p => ({ g: pcN(p) + p.por }), texto: p => `${pcVal({ g: pcN(p) + p.por }, p)} ${p.a}`,
    dib(v, K, p, f) {
      const d = ['0', '0', '0', ...p.cifras, '0', '0', '0'], g = pcG(v), val = pcVal(v, p), n = tope(Math.ceil(val - 1e-9), 0, 8);
      let s = K.t(170, 34, `${Number(p.cifras)} ${p.de} = ¿cuántos ${p.a}?`, 's tm');
      d.forEach((c, i) => { const vivo = i >= 3 && i < pcN(p); s += K.r(PC.x0 + i * PC.w + 2, PC.y - 26, PC.w - 4, 36, vivo ? 'fc' : 'fn', 4) + K.t(PC.x0 + (i + 0.5) * PC.w, PC.y, c, vivo ? 'b' : 'b tm'); });
      s += K.c(PC.x0 + v.g * PC.w, PC.y + 5, 4, 'fF') + K.l(PC.x0 + v.g * PC.w, PC.y + 12, PC.x0 + v.g * PC.w, 138, 'lm d') + K.t(PC.x0 + d.length * PC.w + 4, PC.y, p.a, 's tm', 'start');
      s += K.t(PC.x0 + pcN(p) * PC.w, 76, `aquí estaba (${p.de})`, 's tm') + K.l(PC.x0 + pcN(p) * PC.w, 80, PC.x0 + pcN(p) * PC.w, 86, 'lm');
      let b = K.t(26, 186, `${val} ${p.a}:`, 's tg', 'start');
      if (val > 8) b += K.t(120, 186, 'más de ocho botellas de litro', 's tm', 'start');
      else if (val < 0.2) b += K.t(120, 186, 'menos que un sorbo', 's tm', 'start');
      else for (let i = 0; i < n; i++) { const h = 26 * tope(val - i, 0, 1); b += K.r(124 + i * 22, 168, 14, 26, 'fn', 3) + K.r(124 + i * 22, 194 - h, 14, h, 'fA sn', 3) + K.r(128 + i * 22, 162, 6, 6, 'fn', 1); }
      return s + K.f(f, b);
    },
    aviso: (v, p) => (pcG(v) > pcN(p) ? `El ${p.a} es más grande que el ${p.de}: el número tiene que achicarse, y el tuyo creció a ${pcVal(v, p)}.`
      : `Corriste el punto ${pcN(p) - pcG(v)} ${pcN(p) - pcG(v) === 1 ? 'lugar' : 'lugares'} y quedó ${pcVal(v, p)} ${p.a}: cuenta los ceros del número por el que divides.`),
    bien: (v, p) => `${Number(p.cifras)} ÷ 1 000 = ${pcVal(v, p)}: el punto corre tres lugares a la izquierda, uno por cada cero.`,
    lee: (v, p) => `$${Number(p.cifras)}$ ${p.de} $= ${pcVal(v, p)}$ ${p.a}`,
  });

  // El rollo y los pedazos: el rollo viene en metros y los pedazos en centímetros. Al comprobar, el rollo se desenrolla al lado.
  const cbCm = p => Math.round(p.largo * 100);
  XG.tacto('medir-rollo-pedazos', {
    guia: [['drag', 'Arrastra la ficha para sacar pedazos; al comprobar, el rollo se desenrolla junto a ellos.', AR]],
    pie: 'Arrastra la ficha para poner pedazos.', alto: () => 214,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [22 + v.n * 24, 150], de: x => (x - 22) / 24 }],
    ok: (v, p) => v.n * p.pieza === cbCm(p),
    sol: p => ({ n: cbCm(p) / p.pieza }), texto: p => `${cbCm(p) / p.pieza} pedazos`,
    dib(v, K, p, f) {
      const n = Math.round(v.n), sc = 296 / Math.max(cbCm(p), n * p.pieza, 1);
      let s = K.c(48, 52, 26, 'fa') + K.c(48, 52, 17, 'fc') + K.c(48, 52, 7, 'fn') + K.r(48, 70, 40 * (1 - f) + 6, 8, 'fa', 1) + K.t(96, 48, `rollo de ${p.largo} m`, 's', 'start') + K.t(96, 66, `pedazos de ${p.pieza} cm`, 's tm', 'start');
      if (!f) for (let i = 0; i < n; i++) s += K.r(23 + i * 24, 116, 22, 16, 'fg', 2);
      if (!f) s += K.t(22, 108, n ? `${n} ${n === 1 ? 'pedazo' : 'pedazos'}` : 'sin pedazos todavía', 's tm', 'start');
      let b = K.r(22, 104, cbCm(p) * sc * f, 12, 'fa', 2) + K.t(22, 98, `el rollo: ${p.largo} m = ${cbCm(p)} cm`, 's tm', 'start');
      for (let i = 0; i < n; i++) b += K.r(22 + i * p.pieza * sc + 1, 124, p.pieza * sc - 2, 12, 'fg', 2);
      b += K.t(22, 190, `${n} × ${p.pieza} cm = ${n * p.pieza} cm`, 's tg', 'start');
      return s + K.f(f, b);
    },
    aviso: (v, p) => `Tus ${Math.round(v.n)} pedazos de ${p.pieza} cm suman ${Math.round(v.n) * p.pieza} cm. Pasa primero el rollo a centímetros: las dos medidas deben ir en la misma unidad.`,
    bien: (v, p) => `${p.largo} m son ${cbCm(p)} cm, y ${cbCm(p)} ÷ ${p.pieza} = ${cbCm(p) / p.pieza} pedazos.`,
    lee: (v, p) => (v.n * p.pieza === cbCm(p) ? `$${cbCm(p)} \\div ${p.pieza} = ${cbCm(p) / p.pieza}$` : ''),
  });

  // La perilla del horno: marca minutos y la receta viene en segundos. El tiempo va de 60 en 60, no de 100 en 100.
  const HO = { cx: 170, cy: 116, r: 66 };
  const hoAng = (p, m) => 240 - m / p.max * 300;
  const hoEn = (K, p, m, r = HO.r) => K.at(HO.cx, HO.cy, r, hoAng(p, m));
  const hoDe = (p, x, y) => { let a = Math.atan2(HO.cy - y, x - HO.cx) * 180 / Math.PI; if (a < -90) a += 360; return (240 - a) / 300 * p.max; };
  const hoTxt = m => `${Math.floor(m + 1e-9)} min ${Math.round((m - Math.floor(m + 1e-9)) * 60)} s`;
  XG.tacto('medir-horno-segundos', {
    guia: [['turn', 'Gira la perilla del horno hasta el tiempo de la receta.', {}]],
    pie: 'Gira la perilla del temporizador.', alto: () => 222,
    ini: () => ({ m: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.max, paso: 0.25, cara: XG.asa.punto, en: v => hoEn(XPK, p, v.m), de: (x, y) => hoDe(p, x, y) }],
    ok: (v, p) => casi(v.m * 60, p.seg),
    sol: p => ({ m: p.seg / 60 }), texto: p => hoTxt(p.seg / 60),
    dib(v, K, p, f) {
      let s = K.r(60, 14, 220, 200, 'fz', 14) + K.c(HO.cx, HO.cy, HO.r + 12, 'fc') + K.t(170, 206, 'minutos', 's tm');
      for (let q = 0; q <= p.max * 4; q++) { const m = q / 4, e = q % 4 === 0, [x1, y1] = hoEn(K, p, m, HO.r + 8), [x2, y2] = hoEn(K, p, m, HO.r + (e ? -4 : 2)), [tx, ty] = hoEn(K, p, m, HO.r - 17); s += K.l(x1, y1, x2, y2, 'lm') + (e ? K.t(tx, ty + 4, m, 's tm') : ''); }
      const [nx, ny] = hoEn(K, p, v.m, HO.r - 6);
      s += K.f(f, K.arc(HO.cx, HO.cy, HO.r - 30, hoAng(p, 0), hoAng(p, Math.max(v.m, 0.01)), 'la gr') + K.t(HO.cx, HO.cy + 34, `${hoTxt(v.m)} = ${Math.round(v.m * 60)} s`, 's tg'));
      return s + K.l(HO.cx, HO.cy, nx, ny, 'la gr') + K.c(HO.cx, HO.cy, 7, 'fk');
    },
    aviso: (v, p) => `Pusiste ${hoTxt(v.m)}, que son ${Math.round(v.m * 60)} segundos y no ${p.seg}. Un minuto tiene 60 segundos, no 100.`,
    bien: (v, p) => `${p.seg} ÷ 60: caben ${Math.floor(p.seg / 60)} minutos (${Math.floor(p.seg / 60) * 60} s) y sobran ${p.seg % 60} s, que son ${r2((p.seg % 60) / 60)} de minuto.`,
    lee: (v, p) => (casi(v.m * 60, p.seg) ? `$${Math.floor(p.seg / 60)} \\cdot 60 + ${p.seg % 60} = ${p.seg}$ s` : ''),
  });

  // En movimiento: la receta viene en litros y la probeta marca mililitros. Se pone la marca y, al soltar, se sirve.
  const VJ = { x: 150, w: 44, y0: 198, h: 160, max: 500 };
  const vjY = v => VJ.y0 - v / VJ.max * VJ.h;
  XG.suelta('medir-vierte-receta', {
    guia: [['drag', 'Sube la marca hasta donde debe llegar el líquido y suéltala: la probeta se llena.', AR]],
    alto: 222, ms: 1700, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: VJ.max, paso: 10, ini: 0, cara: XG.asa.v, en: x => [236, vjY(x)], de: (px, py) => (VJ.y0 - py) / VJ.h * VJ.max }),
    meta: t => t.v,
    dib(t, x, K, p, f) {
      let s = K.r(12, 22, 104, 58, 'fc', 8) + K.t(64, 42, 'la receta pide', 's tm') + K.t(64, 66, t.rot, 'b tg') + K.t(VJ.x + VJ.w / 2, 216, 'mL', 's tm');
      s += probeta(K, VJ.x, VJ.y0, VJ.w, VJ.h, VJ.max, 50, 100, x * f, 'fA') + K.l(VJ.x + VJ.w + 2, vjY(x), 224, vjY(x), 'lg d');
      if (f > 0 && f < 1) s += K.r(VJ.x + VJ.w / 2 - 2, 20, 4, vjY(x * f) - 20, 'fA sn', 0);
      if (f >= 1) s += sello(K, 286, vjY(x) + 4, 70, x === t.v, `${x} mL`);
      return s;
    },
    falla: (t, x) => (x * 10 === t.v || x === t.v * 10 ? `Serviste ${x} mL: corriste el punto un lugar de más o de menos. Un litro son mil mililitros.` : `Serviste ${x} mL, y ${t.rot} son otra cantidad: un litro tiene mil mililitros.`),
    cuenta: t => `$${t.c} = ${t.v}$ mL`,
  });

  // ══ icf-cn-medir-2 · Masa, volumen y peso ══

  // La balanza de platos: la bolsa viene en kilogramos y las pesas en gramos. Se arma el plato y, al lanzar, la balanza se inclina.
  const bpSuma = (v, p) => p.pesas.reduce((a, g, i) => a + g * Math.round(v[`n${i}`]), 0);
  const bpMeta = p => Math.round(p.kg * 1000);
  const bpSol = p => { for (let a = p.max; a >= 0; a--) for (let b = 0; b <= p.max; b++) for (let c = 0; c <= p.max; c++) if (a * p.pesas[0] + b * p.pesas[1] + c * p.pesas[2] === bpMeta(p)) return { n0: a, n1: b, n2: c }; return { n0: 0, n1: 0, n2: 0 }; };
  XG.ensayo('medir-balanza-pesas', {
    guia: [['drag', 'Sube cada pila para poner pesas en el plato y toca ▶: la balanza se suelta.', AR]],
    pie: 'Arma las pesas del plato y suelta la balanza.', alto: () => 232, ms: 2000,
    lanza: () => [312, 40],
    ini: () => ({ n0: 0, n1: 0, n2: 0 }),
    asas: p => p.pesas.map((_, i) => ({ k: `n${i}`, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [200 + i * 44, 196 - v[`n${i}`] * 20], de: (x, y) => (196 - y) / 20 })),
    logra: (v, p) => bpSuma(v, p) === bpMeta(p),
    resultado: (v, p) => (bpSuma(v, p) < bpMeta(p) ? 'La balanza se inclinó hacia la bolsa: a las pesas les falta masa.' : bpSuma(v, p) > bpMeta(p) ? 'La balanza se inclinó hacia las pesas: pusiste masa de más.' : 'La balanza quedó derecha: a cada lado hay la misma masa.'),
    sol: p => bpSol(p),
    texto: p => { const s = bpSol(p); return p.pesas.map((g, i) => `${s[`n${i}`]} de ${g} g`).join(', '); },
    aviso: (v, p) => `La bolsa viene en kilogramos y las pesas en gramos: pasa los ${p.kg} kg a gramos y arma ese total, empezando por las pesas grandes.`,
    bien: (v, p) => `${p.kg} kg son ${bpMeta(p)} g: ${p.pesas.map((g, i) => `${Math.round(v[`n${i}`])} × ${g}`).join(' + ')} = ${bpSuma(v, p)} g.`,
    lee: (v, p) => `$${p.pesas.map((g, i) => `${Math.round(v[`n${i}`])} \\cdot ${g}`).join(' + ')} = ${bpSuma(v, p)}$ g`,
    dib(v, K, p, t, mem) {
      const a = tope((bpSuma(v, p) - bpMeta(p)) / bpMeta(p) * 40, -13, 13) * t * Math.PI / 180, dy = 62 * Math.sin(a), dx = 62 * Math.cos(a), n = p.pesas.reduce((q, _, i) => q + Math.round(v[`n${i}`]), 0);
      let s = K.p([[96, 118], [82, 176], [110, 176]], 'fz') + K.l(96 - dx, 118 - dy, 96 + dx, 118 + dy, 'la gr') + K.c(96, 118, 4, 'fk');
      [[-1, 96 - dx, 118 - dy], [1, 96 + dx, 118 + dy]].forEach(([lado, x, y]) => {
        s += K.l(x, y, x - 20, y + 34, 'lm') + K.l(x, y, x + 20, y + 34, 'lm') + K.r(x - 24, y + 34, 48, 5, 'fk', 2);
        if (lado < 0) s += K.r(x - 16, y + 6, 32, 28, 'fa', 6) + K.t(x, y + 25, `${p.kg} kg`, 's');
        else for (let j = 0; j < n; j++) s += K.r(x - 17 + (j % 3) * 12, y + 26 - Math.floor(j / 3) * 8, 10, 7, 'fg', 1);
      });
      s += K.l(170, 198, 322, 198, 'lm') + K.t(244, 112, 'pesas para el plato', 's tm');
      p.pesas.forEach((g, i) => {
        const x = 200 + i * 44;
        for (let j = 0; j < Math.round(v[`n${i}`]); j++) s += K.r(x - 15, 178 - j * 20, 30, 18, 'fg', 3);
        s += K.t(x, 216, `${g} g`, 's tm');
      });
      mem.rastros.forEach((q, j) => { s += K.t(12, 22 + j * 14, `${bpSuma(q.v, p)} g: no`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Dos probetas con rayas que valen distinto: hay que pasar el mismo volumen de una a otra. Contar rayas no sirve.
  const DP = { y0: 196, h: 150 };
  XG.tacto('medir-dos-probetas', {
    guia: [['drag', 'Sube el nivel de la probeta B hasta que tenga el mismo volumen que la A.', AR]],
    pie: 'Sube el nivel de la probeta B.', alto: () => 222,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.mb, paso: p.rb, cara: XG.asa.v, en: v => [294, DP.y0 - v.b / p.mb * DP.h], de: (x, y) => (DP.y0 - y) / DP.h * p.mb }],
    ok: (v, p) => v.b === p.a,
    sol: p => ({ b: p.a }), texto: p => `${p.a} mL en la B`,
    dib(v, K, p, f) {
      const yb = DP.y0 - v.b / p.mb * DP.h, ya = DP.y0 - p.a / p.ma * DP.h;
      let s = probeta(K, 62, DP.y0, 46, DP.h, p.ma, p.ra, p.na, p.a, 'fA') + probeta(K, 218, DP.y0, 46, DP.h, p.mb, p.rb, p.nb, v.b, 'fA')
        + K.t(85, 26, 'A', 'b') + K.t(241, 26, 'B', 'b') + K.t(85, 214, 'mL', 's tm') + K.t(241, 214, 'mL', 's tm') + K.l(266, yb, 282, yb, 'lg d');
      return s + K.f(f, K.t(122, ya + 4, `${p.a} mL`, 's tg', 'start') + sello(K, 300, Math.max(30, yb - 22), 62, v.b === p.a, `${r2(v.b)} mL`));
    },
    aviso: (v, p) => (v.b / p.rb === p.a / p.ra ? `Contaste las mismas rayas, pero en A cada raya vale ${p.ra} mL y en B, ${p.rb} mL: no es el mismo volumen.`
      : `En B pusiste ${r2(v.b)} mL. Halla cuánto vale cada raya de A (lo que hay entre dos números, repartido en sus rayas) y lee su nivel.`),
    bien: (v, p) => `En A cada raya vale ${p.ra} mL: el nivel es ${p.a} mL. En B, con rayas de ${p.rb} mL, ese volumen queda en ${p.a}.`,
    lee: (v, p) => (v.b === p.a ? `$${Math.floor(p.a / p.na) * p.na} + ${(p.a % p.na) / p.ra} \\cdot ${p.ra} = ${p.a}$ mL` : ''),
  });

  // La piedra que va a hundirse: se predice hasta dónde subirá el agua. 1 cm³ ocupa 1 mL y el agua que había no se va.
  const PS = { x: 130, w: 50, y0: 206, h: 168 };
  const psY = (p, v) => PS.y0 - v / p.max * PS.h;
  XG.tacto('medir-piedra-sube', {
    guia: [['drag', 'Sube la banda de caucho hasta donde quedará el agua cuando la piedra se hunda.', AR]],
    pie: 'Sube la banda de caucho de la probeta.', alto: () => 232, vive: true, ms: 1700,
    ini: p => ({ v: p.antes }),
    asas: p => [{ k: 'v', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [212, psY(p, v.v)], de: (x, y) => (PS.y0 - y) / PS.h * p.max }],
    ok: (v, p) => v.v === p.antes + p.vol,
    sol: p => ({ v: p.antes + p.vol }), texto: p => `${p.antes + p.vol} mL`,
    dib(v, K, p, f, mem) {
      const lvl = p.antes + p.vol * tope(f * 2 - 0.6, 0, 1), mece = f ? 0 : Math.sin((mem.reloj || 0) * 1.6) * 3, py = 22 + (psY(p, p.antes * 0.45) - 22) * f, px = PS.x + PS.w / 2 + mece;
      let s = probeta(K, PS.x, PS.y0, PS.w, PS.h, p.max, p.paso, p.num, lvl, 'fA') + K.t(PS.x + PS.w / 2, 224, 'mL', 's tm')
        + K.l(PS.x + PS.w / 2, 4, px, py, 'lm') + `<ellipse class="xf fk" cx="${K.n(px)}" cy="${K.n(py + 8)}" rx="13" ry="9"/>` + K.t(40, 40, `piedra: ${p.vol} cm³`, 's', 'start');
      s += K.r(PS.x - 3, psY(p, v.v) - 2, PS.w + 6, 4, 'fF', 2) + K.l(PS.x + PS.w + 4, psY(p, v.v), 200, psY(p, v.v), 'lg d');
      return s + K.f(f >= 1 ? 1 : 0, K.t(40, 62, `${p.antes} + ${p.vol} = ${p.antes + p.vol} mL`, 's tg', 'start'));
    },
    aviso: (v, p) => (v.v === p.vol ? 'Esa marca es el volumen de la piedra sola, pero en la probeta ya había agua: la piedra la empuja hacia arriba.'
      : v.v < p.antes ? 'El agua no baja: la piedra ocupa espacio y la empuja hacia arriba.' : `La banda quedó en ${r2(v.v)} mL. El agua sube justo lo que ocupa la piedra: cada cm³ es un mL más sobre lo que ya había.`),
    bien: (v, p) => `Había ${p.antes} mL y la piedra ocupa ${p.vol} cm³, que son ${p.vol} mL: el agua sube a ${p.antes + p.vol} mL.`,
    lee: (v, p) => (v.v === p.antes + p.vol ? `$${p.antes} + ${p.vol} = ${p.antes + p.vol}$ mL` : ''),
  });

  // La caja por capas: se arma con cubitos de 1 cm³ para un volumen dado, con una condición de forma.
  const CC = { x: 60, y: 200, u: 22 };
  const ccSol = p => { for (let a = 1; a <= p.max; a++) for (let h = a + 1; h <= p.max; h++) if (a * h * p.fondo === p.vol) return { a, h }; return { a: 1, h: 1 }; };
  XG.tacto('medir-caja-capas', {
    guia: [['drag', 'Arrastra el ancho y las capas de la caja hasta que cumpla las dos condiciones.', AR]],
    pie: 'Cambia el ancho y las capas de la caja.', alto: () => 232,
    ini: () => ({ a: 1, h: 1 }),
    asas: p => [{ k: 'a', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CC.x + v.a * CC.u, CC.y + 16], de: x => (x - CC.x) / CC.u },
      { k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [CC.x - 18, CC.y - v.h * CC.u], de: (x, y) => (CC.y - y) / CC.u }],
    ok: (v, p) => v.a * v.h * p.fondo === p.vol && v.h > v.a,
    sol: p => ccSol(p),
    texto: p => `${ccSol(p).a} de ancho y ${ccSol(p).h} capas`,
    vivo: (v, p) => `$${v.a} \\cdot ${p.fondo}$ cubitos en cada capa, ${v.h} ${v.h === 1 ? 'capa' : 'capas'}`,
    dib(v, K, p, f) {
      const a = Math.round(v.a), h = Math.round(v.h), W = a * CC.u, H = h * CC.u, ox = p.fondo * 9, oy = p.fondo * 7;
      let s = K.p([[CC.x, CC.y - H], [CC.x + ox, CC.y - H - oy], [CC.x + W + ox, CC.y - H - oy], [CC.x + W, CC.y - H]], 'fg') + K.p([[CC.x + W, CC.y], [CC.x + W + ox, CC.y - oy], [CC.x + W + ox, CC.y - H - oy], [CC.x + W, CC.y - H]], 'fz') + K.r(CC.x, CC.y - H, W, H, 'fa', 0);
      for (let i = 1; i < a; i++) s += K.l(CC.x + i * CC.u, CC.y, CC.x + i * CC.u, CC.y - H, 'lm') + K.l(CC.x + i * CC.u, CC.y - H, CC.x + i * CC.u + ox, CC.y - H - oy, 'lm');
      for (let j = 1; j < h; j++) s += K.l(CC.x, CC.y - j * CC.u, CC.x + W, CC.y - j * CC.u, 'lm') + K.l(CC.x + W, CC.y - j * CC.u, CC.x + W + ox, CC.y - j * CC.u - oy, 'lm');
      for (let k = 1; k < p.fondo; k++) s += K.l(CC.x + k * 9, CC.y - H - k * 7, CC.x + W + k * 9, CC.y - H - k * 7, 'lm') + K.l(CC.x + W + k * 9, CC.y - k * 7, CC.x + W + k * 9, CC.y - H - k * 7, 'lm');
      s += K.t(332, 30, `fondo: ${p.fondo} cubitos`, 's tm', 'end') + K.t(332, 48, `meta: ${p.vol} cm³`, 's tm', 'end') + K.t(332, 66, 'más alta que ancha', 's tm', 'end');
      return s + K.f(f, sello(K, 286, 110, 84, a * h * p.fondo === p.vol && h > a, `${a * h * p.fondo} cm³`));
    },
    aviso: (v, p) => (v.a * v.h * p.fondo !== p.vol ? `Tu caja tiene ${v.a * p.fondo} cubitos en cada capa y ${v.h} ${v.h === 1 ? 'capa' : 'capas'}: son ${v.a * v.h * p.fondo} cm³ y se pedían ${p.vol}.`
      : 'El volumen está bien, pero la caja no quedó más alta que ancha: el mismo volumen se arma con menos ancho y más capas.'),
    bien: (v, p) => `Cada capa tiene ${v.a} · ${p.fondo} = ${v.a * p.fondo} cubitos y ${p.vol} ÷ ${v.a * p.fondo} = ${v.h} capas.`,
    lee: (v, p) => `$${v.a} \\cdot ${p.fondo} \\cdot ${v.h} = ${v.a * p.fondo * v.h}$ cm³`,
  });

  // La roca que viaja de la Luna a la Tierra: se arma lo que marcarán la balanza de platos (masa) y el dinamómetro (peso).
  const RL = { a: 104, w: 170, ym: 158, yw: 196 };
  XG.ensayo('medir-roca-viaja', {
    guia: [['drag', 'Arma lo que marcarán en la Tierra la balanza y el dinamómetro, y toca ▶: la nave trae la roca.', AR]],
    pie: 'Arma las dos lecturas en la Tierra y lanza la nave.', alto: () => 226, ms: 2400, vive: true,
    lanza: () => [170, 60],
    ini: () => ({ m: 0, w: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: p.mpaso, teclaH: true, cara: XG.asa.h, en: v => [RL.a + v.m / p.mmax * RL.w, RL.ym], de: x => (x - RL.a) / RL.w * p.mmax },
      { k: 'w', min: 0, max: p.wmax, paso: p.wpaso, teclaH: true, cara: XG.asa.h, en: v => [RL.a + v.w / p.wmax * RL.w, RL.yw], de: x => (x - RL.a) / RL.w * p.wmax }],
    logra: (v, p) => v.m === p.m && v.w === p.m * p.gt,
    resultado: (v, p) => (v.m === p.m && v.w === p.m * p.gt ? 'Los dos instrumentos marcaron justo lo que armaste.' : v.m === p.m ? 'El dinamómetro no marcó lo que armaste: aquí la gravedad jala más fuerte cada kilogramo.'
      : v.w === p.m * p.gt ? 'La balanza de platos no marcó lo que armaste: compara materia con materia.' : 'Ninguno de los dos instrumentos marcó lo que armaste.'),
    sol: p => ({ m: p.m, w: p.m * p.gt }), texto: p => `${p.m} kg y ${p.m * p.gt} N`,
    aviso: (v, p) => 'La roca trae la misma materia: la balanza de platos marca igual en cualquier lugar. El dinamómetro mide la fuerza: masa por lo que jala la Tierra cada kilogramo.',
    bien: (v, p) => `La masa no cambia: ${p.m} kg. El peso sí: ${p.m} · ${p.gt} = ${p.m * p.gt} N en la Tierra (en la Luna eran ${r2(p.m * p.gl)} N).`,
    lee: (v, p) => (v.m === p.m && v.w === p.m * p.gt ? `$${p.m} \\cdot ${p.gt} = ${p.m * p.gt}$ N` : ''),
    dib(v, K, p, t, mem) {
      const fl = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 2) * 1.5, nx = 138 + 64 * t;
      let s = K.r(8, 12, 128, 96, 'fz', 8) + K.t(72, 30, `LUNA · ${p.gl} N por kg`, 's tc') + K.t(18, 56, 'balanza', 's tm', 'start') + K.t(126, 56, `${p.m} kg`, 's', 'end') + K.t(18, 80, 'dinamómetro', 's tm', 'start') + K.t(126, 80, `${r2(p.m * p.gl)} N`, 's', 'end');
      s += K.r(204, 12, 128, 96, 'fc', 8) + K.t(268, 30, `TIERRA · ${p.gt} N por kg`, 's tm') + K.t(214, 56, 'balanza', 's tm', 'start') + K.t(322, 56, `${r2(v.m)} kg`, 's ta', 'end') + K.t(214, 80, 'dinamómetro', 's tm', 'start') + K.t(322, 80, `${r2(v.w)} N`, 's ta', 'end');
      if (t >= 1) s += K.c(208, 52, 4, v.m === p.m ? 'fo' : 'fF') + K.c(208, 76, 4, v.w === p.m * p.gt ? 'fo' : 'fF');
      s += `<g transform="translate(${K.n(nx)} ${K.n(112 + fl)})">` + K.p([[0, -6], [18, -6], [26, 0], [18, 6], [0, 6]], 'fA') + K.p([[0, -6], [-7, -11], [-3, 0], [-7, 11], [0, 6]], 'fk') + '</g>';
      [['m', 'balanza (kg)', RL.ym, p.mmax, p.mpaso], ['w', 'dinamóm. (N)', RL.yw, p.wmax, p.wpaso]].forEach(([k, et, y, mx, ps]) => {
        s += K.t(10, y + 4, et, 's tm', 'start') + K.l(RL.a, y, RL.a + RL.w, y, 'lm gr');
        for (let q = 0; q <= mx + 1e-9; q += ps * 2) s += K.l(RL.a + q / mx * RL.w, y - 3, RL.a + q / mx * RL.w, y + 3, 'lm');
        mem.rastros.forEach(r => { s += K.c(RL.a + r.v[k] / mx * RL.w, y - 12, 3, 'fM rastro'); });
        s += K.t(RL.a + RL.w + 8, y + 4, r2(v[k]), 's ta', 'start');
      });
      return s;
    },
  });

  // Cajitas a la jarra: la jarra viene en litros y las cajitas en cm³. Al lanzar, se vacían: queda a medias, justa o se riega.
  const CJ = { x: 126, y0: 150, w: 84, h: 112 };
  const cjCm = p => Math.round(p.jarra * 1000);
  XG.ensayo('medir-cajitas-jarra', {
    guia: [['drag', 'Arrastra la ficha para alistar cajitas y toca ▶: se vacían en la jarra.', AR]],
    pie: 'Alista las cajitas y vacíalas en la jarra.', alto: () => 222, ms: 2400,
    lanza: () => [300, 96],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [24 + v.n * 26, 204], de: x => (x - 24) / 26 }],
    logra: (v, p) => v.n * p.caja === cjCm(p),
    resultado: (v, p) => (v.n * p.caja < cjCm(p) ? `La jarra quedó a medias: entraron ${r2(v.n * p.caja)} cm³ y le cabe más.` : v.n * p.caja > cjCm(p) ? `Se regó: ${r2(v.n * p.caja)} cm³ no caben en la jarra.` : 'La jarra quedó llena justo hasta el borde.'),
    sol: p => ({ n: cjCm(p) / p.caja }), texto: p => `${cjCm(p) / p.caja} cajitas`,
    aviso: (v, p) => `Un litro son 1 000 cm³: pasa los ${p.jarra} L de la jarra a cm³ y mira cuántas cajitas de ${p.caja} cm³ caben.`,
    bien: (v, p) => `${p.jarra} L son ${cjCm(p)} cm³, y ${cjCm(p)} ÷ ${p.caja} = ${cjCm(p) / p.caja} cajitas.`,
    lee: (v, p) => (v.n * p.caja === cjCm(p) ? `$${cjCm(p)} \\div ${p.caja} = ${cjCm(p) / p.caja}$` : ''),
    dib(v, K, p, t, mem) {
      const n = Math.round(v.n), lleno = tope(n * p.caja / cjCm(p) * t, 0, 1), riega = n * p.caja > cjCm(p) && t > cjCm(p) / (n * p.caja);
      let s = K.r(CJ.x, CJ.y0 - CJ.h * lleno, CJ.w, CJ.h * lleno, 'fg sn', 0) + K.l(CJ.x, CJ.y0 - CJ.h - 6, CJ.x, CJ.y0, 'lm') + K.l(CJ.x + CJ.w, CJ.y0 - CJ.h - 6, CJ.x + CJ.w, CJ.y0, 'lm') + K.l(CJ.x, CJ.y0, CJ.x + CJ.w, CJ.y0, 'lm')
        + K.l(CJ.x, CJ.y0 - CJ.h, CJ.x + CJ.w, CJ.y0 - CJ.h, 'lm d') + K.t(CJ.x + CJ.w / 2, 22, `jarra de ${p.jarra} L`, 's') + K.t(14, 182, `cajitas de ${p.caja} cm³`, 's tm', 'start');
      if (riega) s += K.r(CJ.x - 6, CJ.y0 - CJ.h, 6, CJ.h, 'fg sn', 0) + K.r(CJ.x + CJ.w, CJ.y0 - CJ.h, 6, CJ.h, 'fg sn', 0) + K.r(CJ.x - 24, CJ.y0, CJ.w + 48, 4, 'fg sn', 2);
      for (let i = 0; i < n; i++) s += K.r(26 + i * 26, 192, 20, 24, i < n * t - 0.01 ? 'fn' : 'fg', 2);
      mem.rastros.forEach(q => { s += K.c(24 + q.v.n * 26, 222 - 4, 3, 'fM rastro'); });
      if (t >= 1) s += sello(K, 274, 150, 96, n * p.caja === cjCm(p), `${n * p.caja} cm³`);
      return s;
    },
  });

  // En movimiento: el dinamómetro. Se pone la marca donde quedará el indicador y, al soltar, el objeto se cuelga.
  const DN = { x: 150, w: 34, y0: 34, h: 160, max: 50 };
  const dnY = n => DN.y0 + n / DN.max * DN.h;
  XG.suelta('medir-cuelga-resorte', {
    guia: [['drag', 'Baja la marca hasta donde quedará el indicador del dinamómetro y suéltala.', AR]],
    alto: 228, ms: 1700, pie: 'Baja la marca y suéltala.',
    asa: () => ({ min: 0, max: DN.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [236, dnY(x)], de: (px, py) => (py - DN.y0) / DN.h * DN.max }),
    meta: t => r2(t.m * t.g),
    dib(t, x, K, p, f) {
      const w = r2(t.m * t.g), e = 1 - Math.pow(1 - f, 2), yi = dnY(w * e);
      let s = K.r(10, 22, 112, 76, 'fc', 8) + K.t(66, 42, t.l, 's tm') + K.t(66, 62, `${t.g} N por kg`, 's') + K.t(66, 86, `${t.m} kg`, 'b tg');
      s += K.r(DN.x, DN.y0 - 12, DN.w, DN.h + 24, 'fc', 6) + K.t(DN.x + DN.w / 2, 16, 'N', 's tm');
      for (let n = 0; n <= DN.max; n += 5) s += K.l(DN.x, dnY(n), DN.x + (n % 10 ? 6 : 10), dnY(n), 'lm') + (n % 10 ? '' : K.t(DN.x - 5, dnY(n) + 4, n, 's tm', 'end'));
      s += resorte(K, DN.x + DN.w / 2 + 4, DN.y0 - 8, yi, 9, 6) + K.r(DN.x + 12, yi - 2, DN.w - 12, 4, 'fF', 1) + K.l(DN.x + DN.w / 2 + 4, yi, DN.x + DN.w / 2 + 4, DN.y0 + DN.h + 16, 'lm');
      s += K.r(DN.x + DN.w / 2 - 10, DN.y0 + DN.h + 16, 28, 14, f > 0 ? 'fk' : 'fn', 3) + K.l(DN.x + DN.w + 2, dnY(x), 224, dnY(x), 'lg d');
      if (f >= 1) s += sello(K, 292, dnY(x) + 4, 60, x === w, `${x} N`);
      return s;
    },
    falla: (t, x) => (x === t.m ? 'Esa es la masa, en kilogramos. El dinamómetro mide la fuerza con que el lugar jala al objeto, en newtons.'
      : x === t.m * 10 && t.g !== 10 ? `Eso pesaría en la Tierra. En ${t.l} cada kilogramo es jalado con ${t.g} N.` : 'El indicador no llegó a tu marca: el peso es la masa por lo que jala ese lugar a cada kilogramo.'),
    cuenta: t => `$${t.m} \\cdot ${t.g} = ${r2(t.m * t.g)}$ N`,
  });

  // ══ icf-cn-medir-3 · Gráficas de dos ejes ══

  const lee = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] + 1e-9) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const linea = (K, g, pts, cls) => K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), cls);

  // Dos lecturas encadenadas: del día a la altura de A, y de esa altura al día de B.
  const CL = p => PL(44, 186, 272, 150, p.xm, p.ym);
  const clSol = p => { const y = lee(p.A, p.dia); for (let x = 0; x <= p.xm; x++) if (casi(lee(p.B, x), y)) return x; return 0; };
  XG.tacto('medir-cruce-lineas', {
    guia: [['drag', 'Arrastra la bandera por el eje de abajo hasta el día que responde.', AR]],
    pie: 'Arrastra la bandera por el eje de abajo.', alto: () => 222,
    ini: () => ({ x: 0 }),
    asas: p => { const g = CL(p); return [{ k: 'x', min: 0, max: p.xm, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.x), g.y0], de: x => g.dx(x) }]; },
    ok: (v, p) => v.x === clSol(p),
    sol: p => ({ x: clSol(p) }), texto: p => `el día ${clSol(p)}`,
    dib(v, K, p, f) {
      const g = CL(p), ya = lee(p.A, p.dia), yb = lee(p.B, v.x);
      let s = rejilla(K, g, p.sx, p.sy, { ex: p.ex, ey: p.ey }) + linea(K, g, p.A, 'la gr') + linea(K, g, p.B, 'lg gr d')
        + K.t(g.X(p.A[p.A.length - 1][0]) - 4, g.Y(p.A[p.A.length - 1][1]) + 16, 'A', 'b ta', 'end') + K.t(g.X(p.B[p.B.length - 1][0]) - 12, g.Y(p.B[p.B.length - 1][1]) - 4, 'B', 'b tg', 'end');
      s += K.l(g.X(v.x), g.y0, g.X(v.x), g.Y(yb), 'lm d') + K.c(g.X(v.x), g.Y(yb), 4.5, 'fG');
      return s + K.f(f, K.l(g.X(p.dia), g.y0, g.X(p.dia), g.Y(ya), 'lo d') + K.l(g.x0, g.Y(ya), g.x0 + g.w, g.Y(ya), 'lo d') + K.c(g.X(p.dia), g.Y(ya), 4.5, 'fo') + K.t(g.x0 + 6, g.Y(ya) - 6, `${r2(ya)} ${p.ey}`, 's tg', 'start'));
    },
    aviso: (v, p) => (v.x === p.dia ? `Ese es el día en que se leyó la A. Con la altura de la A ese día, busca dónde la línea B llega a esa misma altura.`
      : `El día ${r2(v.x)} la B medía ${r2(lee(p.B, v.x))} ${p.ey}, y la A no medía eso el día ${p.dia}. Sube desde el día hasta la A, mira a la izquierda y con esa altura busca la B.`),
    bien: (v, p) => `El día ${p.dia} la A medía ${r2(lee(p.A, p.dia))} ${p.ey}; la B llega a esa altura el día ${clSol(p)}.`,
    lee: (v, p) => (v.x === clSol(p) ? `A(${p.dia}) $= ${r2(lee(p.A, p.dia))}$; B(${clSol(p)}) $= ${r2(lee(p.B, clSol(p)))}$` : ''),
  });

  // Un punto corrido: la gráfica salió de la tabla, pero una fila quedó con los dos números cambiados de eje.
  const PCO = p => PL(134, 186, 190, 160, p.xm, p.ym);
  const pcoIni = p => Object.fromEntries(p.tabla.flatMap(([x, y], i) => [[`x${i}`, i === p.malo ? p.puesto[0] : x], [`y${i}`, i === p.malo ? p.puesto[1] : y]]));
  const pcoOk = (v, p, i) => v[`x${i}`] === p.tabla[i][0] && v[`y${i}`] === p.tabla[i][1];
  XG.tacto('medir-punto-corrido', {
    guia: [['drag', 'Compara cada fila de la tabla con su punto y arrastra a su lugar el que quedó mal.', AR]],
    pie: 'Arrastra el punto que no coincide con la tabla.', alto: () => 222,
    ini: p => pcoIni(p),
    asas: p => { const g = PCO(p); return p.tabla.map((_, i) => ({ k: [`x${i}`, `y${i}`], min: 0, max: [p.xm, p.ym], paso: 1, cara: XG.asa.punto, en: v => [g.X(v[`x${i}`]), g.Y(v[`y${i}`])], de: (x, y) => [g.dx(x), g.dy(y)] })); },
    ok: (v, p) => p.tabla.every((_, i) => pcoOk(v, p, i)),
    sol: p => Object.fromEntries(p.tabla.flatMap(([x, y], i) => [[`x${i}`, x], [`y${i}`, y]])), texto: p => `el punto (${p.puesto.join(', ')}) va en (${p.tabla[p.malo].join(', ')})`,
    dib(v, K, p, f) {
      const g = PCO(p);
      let s = K.r(8, 30, 96, 26 + p.tabla.length * 24, 'fc', 6) + K.t(32, 47, p.ex, 's tm') + K.t(80, 47, p.ey, 's tm') + K.l(56, 34, 56, 52 + p.tabla.length * 24, 'lm') + K.l(12, 54, 100, 54, 'lm');
      p.tabla.forEach(([x, y], i) => { s += K.t(32, 73 + i * 24, x, 's') + K.t(80, 73 + i * 24, y, 's'); });
      s += rejilla(K, g, 1, 1, { ex: p.ex, ey: p.ey });
      return s + K.f(f, linea(K, g, p.tabla, 'lo d') + p.tabla.map((q, i) => K.c(g.X(q[0]), g.Y(q[1]), 5, pcoOk(v, p, i) ? 'fo' : 'fF')).join(''));
    },
    aviso: (v, p) => (!pcoOk(v, p, p.malo) && p.tabla.every((_, i) => i === p.malo || pcoOk(v, p, i)) ? 'Revisa fila por fila: el primer número se cuenta a lo largo del eje de abajo y el segundo, hacia arriba. Una fila quedó al revés.'
      : 'Moviste un punto que estaba bien: solo uno no coincidía con su fila de la tabla.'),
    bien: (v, p) => `La fila (${p.tabla[p.malo].join(', ')}) estaba puesta como (${p.puesto.join(', ')}): primero va ${p.ex}, a lo largo, y después ${p.ey}, hacia arriba.`,
  });

  // Barras con escala: se lee una barra que queda entre dos líneas y se construye otra a partir de ella.
  const LB = { y0: 194, h: 156 };
  const lbY = (p, v) => LB.y0 - v / p.hi * LB.h;
  XG.tacto('medir-lluvia-barras', {
    guia: [['drag', 'Sube la barra del segundo mes hasta lo que llovió.', AR]],
    pie: 'Sube la barra que falta.', alto: () => 224,
    ini: () => ({ b: 0 }),
    asas: p => [{ k: 'b', min: 0, max: p.hi, paso: p.paso, cara: XG.asa.v, en: v => [236, lbY(p, v.b)], de: (x, y) => (LB.y0 - y) / LB.h * p.hi }],
    ok: (v, p) => v.b === p.uno + p.mas,
    sol: p => ({ b: p.uno + p.mas }), texto: p => `${p.uno + p.mas} mm`,
    dib(v, K, p, f) {
      let s = K.t(40, 22, 'lluvia (mm)', 's tm', 'start');
      for (let y = 0; y <= p.hi + 1e-9; y += p.st) s += K.l(56, lbY(p, y), 310, lbY(p, y), y ? 'lr' : 'lm') + K.t(50, lbY(p, y) + 4, y, 's tm', 'end');
      s += K.r(108, lbY(p, p.uno), 48, LB.y0 - lbY(p, p.uno), 'fa', 2) + K.r(212, lbY(p, v.b), 48, LB.y0 - lbY(p, v.b), 'fg', 2) + K.t(132, 212, p.rot[0], 's tm') + K.t(236, 212, p.rot[1], 's tm');
      return s + K.f(f, K.t(132, lbY(p, p.uno) - 6, p.uno, 's tg') + K.l(156, lbY(p, p.uno), 290, lbY(p, p.uno), 'lo d') + K.cota(290, lbY(p, p.uno), 290, lbY(p, v.b), `${v.b >= p.uno ? '+' : '−'}${r2(Math.abs(v.b - p.uno))}`, 's tg'));
    },
    aviso: (v, p) => (v.b === p.mas ? `Esa barra dice que llovió ${p.mas} mm en total; el enunciado dice ${p.mas} más que el primer mes.`
      : `Tu barra marca ${r2(v.b)} mm. Lee con cuidado la primera: queda entre dos líneas, y cada línea vale ${p.st}.`),
    bien: (v, p) => `${p.rot[0]} queda a un cuarto del camino entre ${Math.floor(p.uno / p.st) * p.st} y ${Math.floor(p.uno / p.st) * p.st + p.st}: ${p.uno} mm. Con ${p.mas} más: ${p.uno + p.mas} mm.`,
    lee: (v, p) => (v.b === p.uno + p.mas ? `$${p.uno} + ${p.mas} = ${p.uno + p.mas}$ mm` : ''),
  });

  // La historia del tanque: se dibuja la gráfica de lo que pasará (se llena, espera, se vacía) y el tanque la sigue.
  const TH = p => PL(124, 186, 196, 150, p.xm, p.ym);
  const thPts = (v, p) => [[0, 0], ...p.t.map((x, i) => [x, v[`y${i}`]])];
  const thSol = p => { const a = p.llena * p.t[0]; return { y0: a, y1: a, y2: Math.max(0, a - p.saca * (p.t[2] - p.t[1])) }; };
  XG.ensayo('medir-tanque-historia', {
    guia: [['drag', 'Arrastra los tres puntos para dibujar la historia del tanque y toca ▶: el tanque la sigue.', AR]],
    pie: 'Dibuja la gráfica de los litros del tanque y lánzala.', alto: () => 232, ms: 3000,
    lanza: () => [52, 208],
    ini: () => ({ y0: 0, y1: 0, y2: 0 }),
    asas: p => { const g = TH(p); return p.t.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    logra: (v, p) => { const s = thSol(p); return v.y0 === s.y0 && v.y1 === s.y1 && v.y2 === s.y2; },
    resultado: (v, p) => { const s = thSol(p); return v.y0 !== s.y0 ? `Con la llave abierta ${p.t[0]} min a ${p.llena} L por minuto, el tanque no queda en ${r2(v.y0)} L.` : v.y1 !== v.y0 ? 'Con todo cerrado el nivel no cambia: ese tramo debe quedar horizontal.'
      : v.y2 !== s.y2 ? `El desagüe saca ${p.saca} L cada minuto durante ${p.t[2] - p.t[1]} min: tu línea no baja eso.` : 'El tanque hizo lo que dice tu línea: se llenó, esperó y se vació.'; },
    sol: p => thSol(p), texto: p => { const s = thSol(p); return `${s.y0} L, ${s.y1} L y ${s.y2} L`; },
    aviso: () => 'En cada tramo, lo que cambia el nivel es litros por minuto multiplicado por los minutos que dura. Sube al llenar, queda horizontal con todo cerrado y baja al vaciar.',
    bien: (v, p) => `${p.llena} · ${p.t[0]} = ${p.llena * p.t[0]} L; con todo cerrado sigue igual; y ${p.saca} · ${p.t[2] - p.t[1]} = ${p.saca * (p.t[2] - p.t[1])} L menos: queda en ${thSol(p).y2}.`,
    dib(v, K, p, t, mem) {
      const g = TH(p), pts = thPts(v, p), ahora = p.t[2] * t, lvl = t > 0 ? lee(pts, ahora) : 0, hh = 110 * tope(lvl / p.ym, 0, 1);
      let s = rejilla(K, g, 1, p.paso * 2, { ex: 'minutos', ey: 'litros' });
      mem.rastros.forEach(q => { s += linea(K, g, thPts(q.v, p), 'lm rastro'); });
      s += linea(K, g, pts, 'la gr') + K.r(18, 170 - hh, 68, hh, 'fA sn', 0) + K.l(18, 54, 18, 170, 'lm') + K.l(86, 54, 86, 170, 'lm') + K.l(18, 170, 86, 170, 'lm') + K.t(52, 44, 'tanque', 's tm');
      if (t > 0) s += K.c(g.X(ahora), g.Y(lvl), 5.5, 'fG') + K.t(52, 188, `min ${r2(Math.round(ahora * 10) / 10)}`, 's tm');
      return s;
    },
  });

  // El doble de rápido: con un punto de la línea de A se saca su rapidez, y se traza la línea de B.
  const GD = p => PL(46, 190, 176, 156, p.xm, p.ym);
  const gdVa = p => p.a[1] / p.a[0];
  XG.ensayo('medir-globo-doble', {
    guia: [['drag', 'Arrastra el final de la línea del globo B y toca ▶: los dos globos suben.', AR]],
    pie: 'Traza la línea del globo B y lanza los globos.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [288, 214],
    ini: () => ({ e: 0 }),
    asas: p => { const g = GD(p); return [{ k: 'e', min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.x), g.Y(v.e)], de: (x, y) => g.dy(y) }]; },
    logra: (v, p) => casi(v.e / p.x, p.veces * gdVa(p)),
    resultado: (v, p) => `Tu globo B subió ${r2(v.e / p.x / gdVa(p))} veces tan rápido como el A, y debía ser ${p.veces} veces.`.replace(/, y debía ser (\d+) veces\.$/, (m, k) => (casi(v.e / p.x, p.veces * gdVa(p)) ? ': justo lo pedido.' : m)),
    sol: p => ({ e: p.veces * gdVa(p) * p.x }), texto: p => `${p.veces * gdVa(p) * p.x} m en el minuto ${p.x}`,
    aviso: (v, p) => `La rapidez es lo que sube dividido entre lo que avanza. Sácala para el globo A con su punto; el B debe subir ${p.veces} veces eso en cada minuto.`,
    bien: (v, p) => `A sube ${p.a[1]} ÷ ${p.a[0]} = ${gdVa(p)} m por minuto; B, ${p.veces * gdVa(p)}. En ${p.x} min: ${p.veces * gdVa(p)} · ${p.x} = ${p.veces * gdVa(p) * p.x} m.`,
    lee: (v, p) => `$${r2(v.e)} \\div ${p.x} = ${r2(v.e / p.x)}$ m por minuto`,
    dib(v, K, p, t, mem) {
      const g = GD(p), fin = x => Math.min(p.xm, x), mece = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.8) * 2, min = p.xm * t;
      let s = rejilla(K, g, 1, p.ym / 4, { ex: 'min', ey: 'm' });
      mem.rastros.forEach(q => { s += K.l(g.X(0), g.Y(0), g.X(p.x), g.Y(q.v.e), 'lm rastro'); });
      s += K.l(g.X(0), g.Y(0), g.X(fin(p.ym / gdVa(p))), g.Y(Math.min(p.ym, gdVa(p) * p.xm)), 'lg gr d') + K.c(g.X(p.a[0]), g.Y(p.a[1]), 4.5, 'fG') + K.t(g.X(p.a[0]) + 8, g.Y(p.a[1]) + 14, 'A', 'b tg', 'start');
      s += K.l(g.X(0), g.Y(0), g.X(p.x), g.Y(v.e), 'la gr') + K.t(g.X(p.x) + 16, g.Y(v.e) + 4, 'B', 'b ta', 'start');
      s += K.l(244, 190, 332, 190, 'lm') + K.l(250, 34, 250, 190, 'lr');
      [['A', 270, gdVa(p), 'fG'], ['B', 310, v.e / p.x, 'fA']].forEach(([n, x, vel, c]) => {
        const y = g.Y(tope(vel * min, 0, p.ym)) - 14;
        s += K.l(x, y + 12, x, y + 22, 'lm') + `<ellipse class="xf ${c}" cx="${K.n(x + mece)}" cy="${K.n(y)}" rx="11" ry="13"/>` + K.t(x + mece, y + 4, n, 's');
      });
      if (t > 0) s += K.t(238, 24, `min ${r2(Math.round(min * 10) / 10)}`, 's tm', 'start');
      return s;
    },
  });

  // El río que sube parejo: con dos medidas se saca la rapidez y se predice a qué hora llegará al tope.
  const RA = p => PL(46, 188, 272, 150, p.h1, p.ym, p.h0);
  const raM = p => (p.b[1] - p.a[1]) / (p.b[0] - p.a[0]);
  const raLvl = (p, h) => p.a[1] + raM(p) * (h - p.a[0]);
  const raSol = p => Math.round((p.b[0] + (p.tope - p.b[1]) / raM(p)) * 2) / 2;
  XG.tacto('medir-rio-alarma', {
    guia: [['drag', 'Arrastra el reloj por el eje de abajo hasta la hora en que el río llegará al tope.', AR]],
    pie: 'Arrastra el reloj por el eje de las horas.', alto: () => 224, ms: 1600,
    ini: p => ({ h: p.h0 }),
    asas: p => { const g = RA(p); return [{ k: 'h', min: p.h0, max: p.h1, paso: 0.5, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.h), g.y0], de: x => g.dx(x) }]; },
    ok: (v, p) => casi(v.h, raSol(p)),
    sol: p => ({ h: raSol(p) }), texto: p => `a las ${raSol(p)} horas`,
    dib(v, K, p, f) {
      const g = RA(p), hf = p.a[0] + (p.h1 - p.a[0]) * f, lv = raLvl(p, v.h);
      let s = rejilla(K, g, 2, 1, { ex: 'hora del día', ey: 'nivel (m)' }) + K.l(g.x0, g.Y(p.tope), g.x0 + g.w, g.Y(p.tope), 'lf d') + K.t(g.x0 + g.w, g.Y(p.tope) - 6, `se cierra el puente: ${p.tope} m`, 's tm', 'end');
      s += K.c(g.X(p.a[0]), g.Y(p.a[1]), 4.5, 'fG') + K.c(g.X(p.b[0]), g.Y(p.b[1]), 4.5, 'fG') + K.l(g.X(v.h), g.y0, g.X(v.h), g.y0 - g.h, 'lm d');
      if (f > 0) s += K.l(g.X(p.a[0]), g.Y(p.a[1]), g.X(hf), g.Y(Math.min(p.ym, raLvl(p, hf))), 'la gr');
      return s + K.f(f >= 1 ? 1 : 0, K.c(g.X(v.h), g.Y(tope(lv, 0, p.ym)), 5, casi(v.h, raSol(p)) ? 'fo' : 'fF') + K.t(g.X(v.h) + (v.h > 12 ? -8 : 8), g.Y(tope(lv, 0, p.ym)) + 16, `${r2(lv)} m`, 's tg', v.h > 12 ? 'end' : 'start'));
    },
    aviso: (v, p) => `A esa hora el río iría en ${r2(raLvl(p, v.h))} m. Mira cuánto subió entre las dos medidas, repártelo entre esas horas y cuenta cuántas subidas le faltan.`,
    bien: (v, p) => `Sube ${r2(p.b[1] - p.a[1])} m en ${p.b[0] - p.a[0]} horas: ${r2(raM(p))} m por hora. Le faltan ${r2(p.tope - p.b[1])} m: ${r2((p.tope - p.b[1]) / raM(p))} horas después de las ${p.b[0]}.`,
    lee: (v, p) => (casi(v.h, raSol(p)) ? `$${r2(p.tope - p.b[1])} \\div ${r2(raM(p))} = ${r2((p.tope - p.b[1]) / raM(p))}$ horas` : ''),
  });

  // En movimiento: el dron sigue subiendo (o bajando) igual. Se pone la marca donde irá y, al soltar, vuela.
  const DR = PL(44, 186, 272, 160, 10, 50);
  const drM = t => (t.b[1] - t.a[1]) / (t.b[0] - t.a[0]);
  XG.suelta('medir-dron-sigue', {
    guia: [['drag', 'Sube la marca hasta donde irá el dron y suéltala: el dron vuela.', AR]],
    alto: 226, ms: 1900, pie: 'Sube la marca y suéltala.',
    asa: t => ({ min: 0, max: 50, paso: 2, ini: 0, cara: XG.asa.v, en: x => [DR.X(t.x), DR.Y(x)], de: (px, py) => DR.dy(py) }),
    meta: t => r2(t.b[1] + drM(t) * (t.x - t.b[0])),
    dib(t, x, K, p, f) {
      const xf = t.a[0] + (t.x - t.a[0]) * f, yf = t.a[1] + drM(t) * (xf - t.a[0]), meta = r2(t.b[1] + drM(t) * (t.x - t.b[0]));
      let s = rejilla(K, DR, 2, 10, { ex: 'segundos', ey: 'altura (m)' }) + K.c(DR.X(t.a[0]), DR.Y(t.a[1]), 4.5, 'fG') + K.c(DR.X(t.b[0]), DR.Y(t.b[1]), 4.5, 'fG')
        + K.l(DR.X(t.x), DR.y0, DR.X(t.x), DR.y0 - DR.h, 'lm d') + K.l(DR.X(t.x) - 12, DR.Y(x), DR.X(t.x) + 12, DR.Y(x), 'lg gr');
      if (f > 0) s += K.l(DR.X(t.a[0]), DR.Y(t.a[1]), DR.X(xf), DR.Y(yf), 'la gr') + K.r(DR.X(xf) - 9, DR.Y(yf) - 4, 18, 8, 'fk', 3) + K.l(DR.X(xf) - 13, DR.Y(yf) - 6, DR.X(xf) + 13, DR.Y(yf) - 6, 'lm');
      if (f >= 1) s += sello(K, tope(DR.X(t.x) - 46, 70, 280), tope(DR.Y(x) - 12, 30, 170), 56, x === meta, `${x} m`);
      return s;
    },
    falla: () => 'El dron no pasó por tu marca: halla cuánto cambia la altura en cada segundo (lo que sube entre lo que avanza) y sigue desde el último punto.',
    cuenta: t => `$\\dfrac{${r2(t.b[1] - t.a[1])}}{${t.b[0] - t.a[0]}} = ${r2(drM(t))}$ m por segundo; a los ${t.x} s: $${r2(t.b[1] + drM(t) * (t.x - t.b[0]))}$ m`,
  });

  // ══ icf-cn-medir-4 · Directa, inversa y al cuadrado ══

  // Las compras al mismo precio por kilo: los puntos de una relación directa tienen el mismo cociente. Uno se anotó mal.
  const DI = p => PL(46, 190, 272, 156, p.xm, p.ym);
  XG.tacto('medir-directa-recta', {
    guia: [['drag', 'Busca el punto que no tiene el mismo precio por kilo y arrástralo a su lugar.', AR]],
    pie: 'Arrastra el punto que rompe la relación directa.', alto: () => 226,
    ini: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, i === p.malo ? p.puesto : p.k * x])),
    asas: p => { const g = DI(p); return p.xs.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    ok: (v, p) => p.xs.every((x, i) => casi(v[`y${i}`], p.k * x)),
    sol: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, p.k * x])), texto: p => `${p.xs[p.malo]} kilos cuestan ${p.k * p.xs[p.malo]} mil`,
    dib(v, K, p, f) {
      const g = DI(p);
      let s = rejilla(K, g, 2, 5, { ex: p.ex, ey: p.ey });
      s += K.f(f, K.l(g.X(0), g.Y(0), g.X(p.xm), g.Y(p.k * p.xm), 'lo d') + p.xs.map((x, i) => K.t(g.X(x) + 14, g.Y(v[`y${i}`]) + 18, `${r2(v[`y${i}`])} ÷ ${x} = ${r2(v[`y${i}`] / x)}`, 's tg', x > 6 ? 'end' : 'start')).join(''));
      return s + p.xs.map((x, i) => K.c(g.X(x), g.Y(v[`y${i}`]), 4, 'fG')).join('');
    },
    aviso: (v, p) => (!casi(v[`y${p.malo}`], p.k * p.xs[p.malo]) && p.xs.every((x, i) => i === p.malo || casi(v[`y${i}`], p.k * x)) ? 'Divide el precio entre los kilos en cada punto: en una relación directa ese cociente es siempre el mismo. Un punto no lo cumple.'
      : 'Moviste un punto que estaba bien: solo una compra se había anotado mal.'),
    bien: (v, p) => `En todos, precio ÷ kilos = ${p.k} mil por kilo: ${p.xs[p.malo]} kilos cuestan ${p.k * p.xs[p.malo]} mil, no ${p.puesto}. Los puntos quedan en una recta que sale del cero.`,
  });

  // El resorte trabado: lo que se estira es directamente proporcional a las pesas. Se cuelgan y, al comprobar, se suelta.
  const RS = { x: 206, y: 34, u: 4, hp: 10 };
  const rsUna = p => p.e1 / p.n1;
  XG.tacto('medir-resorte-pesas', {
    guia: [['drag', 'Arrastra hacia abajo para colgar pesas del resorte; al comprobar, el resorte se suelta.', AR]],
    pie: 'Cuelga pesas del resorte trabado.', alto: () => 246, vive: true, ms: 1700,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, inv: true, cara: XG.asa.v, en: v => [262, 78 + v.n * 12], de: (x, y) => (y - 78) / 12 }],
    ok: (v, p) => casi(v.n * rsUna(p), p.meta),
    sol: p => ({ n: p.meta / rsUna(p) }), texto: p => `${p.meta / rsUna(p)} pesas`,
    dib(v, K, p, f, mem) {
      const n = Math.round(v.n), e = 1 - Math.pow(1 - f, 2), ext = n * rsUna(p) * e, yb = RS.y + 26 + ext * RS.u, mece = f ? 0 : Math.sin((mem.reloj || 0) * 2.2) * 1.2;
      // A la izquierda, lo que se sabe: el mismo resorte con sus pesas de muestra.
      let s = K.l(22, 30, 110, 30, 'lm gr') + resorte(K, 50, 30, 56 + p.e1 * RS.u, 9, 7) + K.cota(86, 56, 86, 56 + p.e1 * RS.u, `${p.e1} cm`, 's tm') + K.l(64, 56, 92, 56, 'lr');
      for (let i = 0; i < p.n1; i++) s += K.r(40, 58 + p.e1 * RS.u + i * RS.hp, 20, RS.hp - 2, 'fg', 2);
      s += K.t(22, 20, `con ${p.n1} pesas`, 's tm', 'start');
      // A la derecha, el resorte trabado con su regla en centímetros (el cero, donde cuelga sin pesas).
      s += K.l(170, 30, 300, 30, 'lm gr') + K.l(176, RS.y + 26, 176, RS.y + 26 + 24 * RS.u, 'lm');
      for (let c = 0; c <= 24; c += 3) s += K.l(170, RS.y + 26 + c * RS.u, 176, RS.y + 26 + c * RS.u, 'lm') + (c % 6 ? '' : K.t(166, RS.y + 30 + c * RS.u, c, 's tm', 'end'));
      s += K.t(160, 240, 'cm', 's tm', 'end') + K.l(176, RS.y + 26 + p.meta * RS.u, 236, RS.y + 26 + p.meta * RS.u, 'lf d') + K.t(240, RS.y + 30 + p.meta * RS.u, 'meta', 's tm', 'start');
      s += resorte(K, RS.x, 30, yb, 9, 7) + K.l(180, yb, RS.x, yb, 'la') + (f ? '' : K.r(RS.x - 16, RS.y + 16, 32, 5, 'fk', 2));
      for (let i = 0; i < n; i++) s += K.r(RS.x - 10 + mece, yb + 2 + i * RS.hp, 20, RS.hp - 2, 'fg', 2);
      return s + K.f(f >= 1 ? 1 : 0, K.t(300, 60, `${r2(n * rsUna(p))} cm`, 's tg', 'end'));
    },
    aviso: (v, p) => `Con ${Math.round(v.n)} ${Math.round(v.n) === 1 ? 'pesa' : 'pesas'} el resorte se estiró ${r2(v.n * rsUna(p))} cm. Cada pesa lo estira lo mismo: halla primero cuánto estira una sola.`,
    bien: (v, p) => `Una pesa estira ${p.e1} ÷ ${p.n1} = ${rsUna(p)} cm; para ${p.meta} cm hacen falta ${p.meta} ÷ ${rsUna(p)} = ${p.meta / rsUna(p)} pesas.`,
    lee: (v, p) => `$${Math.round(v.n)} \\cdot ${rsUna(p)} = ${r2(v.n * rsUna(p))}$ cm`,
  });

  // Las llaves de la piscina: el trabajo total (llaves por horas) no cambia. Se abren llaves y el agua corre con su reloj.
  const LL = { x: 40, y0: 196, w: 196, h: 84 };
  const llHoras = (v, p) => p.n1 * p.h1 / Math.max(1, v.n);
  XG.ensayo('medir-llaves-piscina', {
    guia: [['drag', 'Arrastra la ficha para abrir más o menos llaves y toca ▶: el agua corre y el reloj cuenta.', AR]],
    pie: 'Abre las llaves que hacen falta y deja correr el agua.', alto: () => 226, ms: 2800,
    lanza: () => [296, 150],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [30 + (v.n - 1) * 24, 70], de: x => (x - 30) / 24 + 1 }],
    logra: (v, p) => v.n * p.meta === p.n1 * p.h1,
    resultado: (v, p) => (llHoras(v, p) > p.reloj ? `Con ${r2(v.n)} ${v.n === 1 ? 'llave' : 'llaves'}, a las ${p.reloj} horas la piscina todavía no se llena.` : `Con ${r2(v.n)} llaves la piscina se llenó en ${r2(llHoras(v, p))} horas.`),
    sol: p => ({ n: p.n1 * p.h1 / p.meta }), texto: p => `${p.n1 * p.h1 / p.meta} llaves`,
    aviso: (v, p) => `El trabajo total no cambia: ${p.n1} llaves por ${p.h1} horas. Con más llaves se tarda menos, en la misma proporción: reparte ese total entre las horas de hoy.`,
    bien: (v, p) => `El trabajo es ${p.n1} · ${p.h1} = ${p.n1 * p.h1} horas de una llave; en ${p.meta} horas: ${p.n1 * p.h1} ÷ ${p.meta} = ${p.n1 * p.h1 / p.meta} llaves.`,
    lee: (v, p) => `$${Math.round(v.n)} \\cdot ${r2(llHoras(v, p))} = ${p.n1 * p.h1}$`,
    dib(v, K, p, t, mem) {
      const n = Math.round(v.n), hora = p.reloj * t, lleno = tope(hora / llHoras(v, p), 0, 1);
      let s = K.l(18, 34, 306, 34, 'lm gr') + K.t(18, 22, `${p.n1} llaves: ${p.h1} horas · hoy: ${p.meta} horas`, 's tm', 'start');
      for (let i = 0; i < p.max; i++) { const x = 30 + i * 24, on = i < n; s += K.r(x - 4, 34, 8, 12, on ? 'fA' : 'fn', 2) + K.r(x - 8, 44, 16, 5, on ? 'fA' : 'fn', 2) + (on && t > 0 && lleno < 1 ? K.l(x, 50, x, LL.y0 - LL.h * lleno, 'la') : ''); }
      mem.rastros.forEach(q => { s += K.c(30 + (q.v.n - 1) * 24, 90, 3, 'fM rastro'); });
      s += K.r(LL.x, LL.y0 - LL.h * lleno, LL.w, LL.h * lleno, 'fA sn', 0) + K.l(LL.x, LL.y0 - LL.h - 4, LL.x, LL.y0, 'lm') + K.l(LL.x + LL.w, LL.y0 - LL.h - 4, LL.x + LL.w, LL.y0, 'lm') + K.l(LL.x, LL.y0, LL.x + LL.w, LL.y0, 'lm') + K.t(LL.x + LL.w / 2, 216, 'piscina', 's tm');
      s += K.r(256, 176, 76, 26, 'fz', 6) + K.t(294, 194, t > 0 ? `${r2(Math.round(Math.min(hora, llHoras(v, p)) * 10) / 10)} h` : '0 h', 's tc');
      return s;
    },
  });

  // La curva inversa: con un caso conocido (pintores, días) se ponen los demás puntos de la misma obra.
  const CI = p => PL(46, 190, 272, 156, p.xm, p.ym);
  XG.tacto('medir-curva-inversa', {
    guia: [['drag', 'Sube cada punto hasta los días que tardaría ese número de pintores.', AR]],
    pie: 'Sube los tres puntos.', alto: () => 226,
    ini: p => Object.fromEntries(p.xs.map((_, i) => [`y${i}`, 0])),
    asas: p => { const g = CI(p); return p.xs.map((x, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(x), g.Y(v[`y${i}`])], de: (px, py) => g.dy(py) })); },
    ok: (v, p) => p.xs.every((x, i) => v[`y${i}`] * x === p.x0 * p.y0),
    sol: p => Object.fromEntries(p.xs.map((x, i) => [`y${i}`, p.x0 * p.y0 / x])), texto: p => p.xs.map(x => `${x} pintores: ${p.x0 * p.y0 / x} días`).join('; '),
    dib(v, K, p, f) {
      const g = CI(p), T = p.x0 * p.y0, curva = [];
      for (let x = T / p.ym; x <= p.xm + 1e-9; x += 0.25) curva.push([g.X(x), g.Y(T / x)]);
      let s = rejilla(K, g, 2, 2, { ex: 'pintores', ey: 'días' }) + K.c(g.X(p.x0), g.Y(p.y0), 5, 'fG') + K.t(g.X(p.x0) + 9, g.Y(p.y0) + 4, `${p.x0} pintores, ${p.y0} días`, 's tg', 'start');
      s += K.f(f, K.pl(curva, 'lo d') + p.xs.map((x, i) => K.t(g.X(x), g.Y(v[`y${i}`]) - 20, `${x} · ${r2(v[`y${i}`])} = ${r2(x * v[`y${i}`])}`, 's tg', x >= p.xm ? 'end' : 'middle')).join(''));
      return s + p.xs.map((x, i) => K.l(g.X(x), g.y0, g.X(x), g.Y(v[`y${i}`]), 'lm d')).join('');
    },
    aviso: (v, p) => (p.xs.every((x, i) => v[`y${i}`] > p.y0) ? 'Con más pintores no se tarda más: la obra es la misma y se reparte entre más manos.'
      : v.y0 - v.y1 === v.y1 - v.y2 && v.y0 !== v.y1 ? 'Tus puntos bajan lo mismo cada vez, en línea recta. En la inversa, al duplicar los pintores los días quedan a la mitad.'
        : 'Multiplica pintores por días en cada punto: debe dar siempre el mismo trabajo total que el caso conocido.'),
    bien: (v, p) => `El trabajo total es ${p.x0} · ${p.y0} = ${p.x0 * p.y0} días de un pintor: ${p.xs.map(x => `${p.x0 * p.y0} ÷ ${x} = ${p.x0 * p.y0 / x}`).join(', ')}. La curva baja cada vez menos.`,
  });

  // El cuadrado y la pintura: el área crece con el cuadrado del lado. Se traza el cuadrado y el rodillo gasta los tarros.
  const PP = { x: 28, y: 204, u: 17 };
  const ppTarros = (v, p) => v.L * v.L / (p.lado * p.lado);
  XG.ensayo('medir-patio-pintura', {
    guia: [['drag', 'Arrastra la esquina para agrandar el cuadrado y toca ▶: el rodillo gasta los tarros.', AR]],
    pie: 'Traza el cuadrado y lanza el rodillo.', alto: () => 232, ms: 2600,
    lanza: () => [296, 206],
    ini: p => ({ L: p.lado }),
    asas: p => [{ k: 'L', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [PP.x + v.L * PP.u, PP.y - v.L * PP.u], de: (x, y) => ((x - PP.x) + (PP.y - y)) / (2 * PP.u) }],
    logra: (v, p) => casi(ppTarros(v, p), p.veces),
    resultado: (v, p) => (casi(ppTarros(v, p), p.veces) ? 'Se pintó todo el cuadrado y no sobró ni una gota.' : ppTarros(v, p) < p.veces ? `El cuadrado de ${r2(v.L)} m de lado gastó ${r2(ppTarros(v, p))} de los ${p.veces} tarros: sobró pintura.`
      : `La pintura se acabó antes: ese cuadrado necesita ${r2(ppTarros(v, p))} tarros.`),
    sol: p => ({ L: p.lado * Math.sqrt(p.veces) }), texto: p => `${p.lado * Math.sqrt(p.veces)} m de lado`,
    aviso: (v, p) => 'El área no crece igual que el lado: si el lado se duplica, caben cuatro cuadrados de los pequeños. Busca qué número, multiplicado por sí mismo, da los tarros que hay.',
    bien: (v, p) => `Con ${p.veces} tarros se pinta ${p.veces} veces el área: el lado se multiplica por ${Math.sqrt(p.veces)}, porque ${Math.sqrt(p.veces)} · ${Math.sqrt(p.veces)} = ${p.veces}. Lado: ${p.lado * Math.sqrt(p.veces)} m.`,
    lee: (v, p) => `$\\left(\\dfrac{${r2(v.L)}}{${p.lado}}\\right)^2 = ${r2(ppTarros(v, p))}$ tarros`,
    dib(v, K, p, t, mem) {
      const S = v.L * PP.u, pint = tope(p.veces / ppTarros(v, p), 0, 1) * t, gast = Math.min(p.veces, ppTarros(v, p)) * t;
      let s = '';
      mem.rastros.forEach(q => { s += K.r(PP.x, PP.y - q.v.L * PP.u, q.v.L * PP.u, q.v.L * PP.u, 'fn rastro', 0); });
      s += K.r(PP.x, PP.y - S, S, S, 'fc', 0) + K.r(PP.x, PP.y - S * pint, S, S * pint, 'fa sn', 0);
      for (let i = p.lado; i < v.L - 1e-9; i += p.lado) s += K.l(PP.x + i * PP.u, PP.y, PP.x + i * PP.u, PP.y - S, 'lr') + K.l(PP.x, PP.y - i * PP.u, PP.x + S, PP.y - i * PP.u, 'lr');
      s += K.r(PP.x, PP.y - p.lado * PP.u, p.lado * PP.u, p.lado * PP.u, 'fg', 0) + K.t(PP.x + S / 2, PP.y + 16, `${r2(v.L)} m`, 's tm');
      s += K.t(332, 22, `1 tarro pinta ${p.lado} m × ${p.lado} m`, 's tm', 'end');
      for (let i = 0; i < p.veces; i++) { const x = 250 + (i % 3) * 28, y = 40 + Math.floor(i / 3) * 34; s += K.r(x, y, 20, 26, i < gast - 0.01 ? 'fn' : 'fa', 3) + K.l(x + 3, y - 3, x + 17, y - 3, 'lm'); }
      return s;
    },
  });

  // El frenado: la distancia crece con el cuadrado de la rapidez. Se pone el cono donde quedará el carro y se ve frenar.
  const FR = { x: d => 28 + d * 4.7, y: 128 };
  const frD = p => p.d1 * Math.pow(p.v2 / p.v1, 2);
  XG.tacto('medir-frenado-cono', {
    guia: [['drag', 'Lleva el cono hasta donde quedará detenido el carro.', AR]],
    pie: 'Arrastra el cono por la vía.', alto: () => 208, ms: 2000,
    ini: () => ({ d: 0 }),
    asas: p => [{ k: 'd', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [FR.x(v.d), 164], de: x => (x - 28) / 4.7 }],
    ok: (v, p) => casi(v.d, frD(p)),
    sol: p => ({ d: frD(p) }), texto: p => `${frD(p)} m`,
    dib(v, K, p, f) {
      const e = 1 - Math.pow(1 - f, 2), X = FR.x(frD(p) * e);
      let s = K.r(10, 22, 150, 44, 'fc', 8) + K.t(20, 40, `a ${p.v1} km/h frena en ${p.d1} m`, 's', 'start') + K.t(20, 58, `hoy viene a ${p.v2} km/h`, 's tg', 'start');
      s += K.r(12, FR.y - 16, 316, 30, 'fz', 4) + K.l(FR.x(0), FR.y - 16, FR.x(0), FR.y + 14, 'lf gr') + K.t(FR.x(0), FR.y - 22, 'frena aquí', 's tm', 'start');
      for (let d = 0; d <= p.max; d += 5) s += K.l(FR.x(d), FR.y + 14, FR.x(d), FR.y + (d % 10 ? 18 : 21), 'lm') + (d % 10 ? '' : K.t(FR.x(d), FR.y + 34, d, 's tm'));
      s += K.t(326, FR.y + 50, 'metros', 's tm', 'end') + K.p([[FR.x(v.d) - 6, FR.y + 12], [FR.x(v.d), FR.y - 8], [FR.x(v.d) + 6, FR.y + 12]], 'fF');
      s += K.f(f, K.l(FR.x(p.d1), FR.y - 16, FR.x(p.d1), FR.y + 14, 'lo d') + K.t(FR.x(p.d1) + 4, FR.y - 22, `a ${p.v1}`, 's tm', 'start'));
      s += K.r(X - 26, FR.y - 9, 26, 11, 'fA', 4) + K.r(X - 20, FR.y - 15, 13, 7, 'fA', 3) + K.c(X - 20, FR.y + 4, 3.5, 'fk') + K.c(X - 6, FR.y + 4, 3.5, 'fk');
      return s + K.f(f >= 1 ? 1 : 0, K.t(tope(X, 60, 300), FR.y - 22, `paró a los ${r2(frD(p))} m`, 's tg', 'end'));
    },
    aviso: (v, p) => (casi(v.d, p.d1 * p.v2 / p.v1) ? 'La rapidez creció unas veces, pero la distancia no crece esas mismas veces: crece con el cuadrado.'
      : casi(v.d, p.d1) ? 'Con más rapidez no puede frenar en la misma distancia.' : 'El carro no paró en tu cono. Mira cuántas veces creció la rapidez y multiplica ese número por sí mismo.'),
    bien: (v, p) => `La rapidez se multiplicó por ${p.v2 / p.v1}; la distancia, por ${p.v2 / p.v1}² = ${Math.pow(p.v2 / p.v1, 2)}: ${Math.pow(p.v2 / p.v1, 2)} · ${p.d1} = ${frD(p)} m.`,
    lee: (v, p) => (casi(v.d, frD(p)) ? `$${Math.pow(p.v2 / p.v1, 2)} \\cdot ${p.d1} = ${frD(p)}$ m` : ''),
  });

  // En movimiento: tres casos (directa, inversa, al cuadrado). Se pone la marca y, al soltar, la barra crece hasta su valor.
  const RN = { y0: 190, u: 2.6 };
  const rnY = x => RN.y0 - x * RN.u;
  const rnMeta = t => r2(t.tipo === 'd' ? t.y1 / t.x1 * t.x2 : t.tipo === 'i' ? t.x1 * t.y1 / t.x2 : t.y1 * Math.pow(t.x2 / t.x1, 2));
  XG.suelta('medir-relacion-lanza', {
    guia: [['drag', 'Sube la marca hasta el valor que falta y suéltala: la barra crece.', AR]],
    alto: 222, ms: 1700, pie: 'Sube la marca y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 1, ini: 0, cara: XG.asa.v, en: x => [262, rnY(x)], de: (px, py) => (RN.y0 - py) / RN.u }),
    meta: t => rnMeta(t),
    dib(t, x, K, p, f) {
      const m = rnMeta(t);
      let s = K.l(40, RN.y0, 300, RN.y0, 'lm') + K.l(52, rnY(60), 52, RN.y0, 'lm');
      for (let y = 0; y <= 60; y += 10) s += K.l(48, rnY(y), 52, rnY(y), 'lm') + K.t(44, rnY(y) + 4, y, 's tm', 'end');
      s += K.t(40, 20, t.uy, 's tm', 'start') + K.r(92, rnY(t.y1), 46, t.y1 * RN.u, 'fg', 2) + K.t(115, rnY(t.y1) - 6, t.y1, 's') + K.t(115, 208, `${t.x1} ${t.ux}`, 's tm')
        + K.r(182, rnY(m * f), 46, m * f * RN.u, 'fa', 2) + K.t(205, 208, `${t.x2} ${t.ux}`, 's tm') + K.l(176, rnY(x), 250, rnY(x), 'lg gr');
      if (f >= 1) s += sello(K, 300, tope(rnY(x) - 16, 30, 180), 52, x === m, `${x}`);
      return s;
    },
    falla: (t, x) => (t.tipo === 'i' && x < t.y1 === t.x2 < t.x1 ? 'Es inversa: se reparte un trabajo fijo. Con menos manos se tarda más, no menos.'
      : t.tipo === 'c' && casi(x, t.y1 * t.x2 / t.x1) ? 'Creció con el cuadrado: las veces que creció el tiempo se multiplican por sí mismas.'
        : 'La barra no llegó a tu marca. Decide primero el tipo: ¿se mantiene el cociente, se mantiene el producto o crece con el cuadrado?'),
    cuenta: t => (t.tipo === 'd' ? `$\\dfrac{${t.y1}}{${t.x1}} \\cdot ${t.x2} = ${rnMeta(t)}$` : t.tipo === 'i' ? `$\\dfrac{${t.x1} \\cdot ${t.y1}}{${t.x2}} = ${rnMeta(t)}$` : `$${t.y1} \\cdot ${r2(t.x2 / t.x1)}^2 = ${rnMeta(t)}$`),
  });

  return { r2 };
})();
;
//#archivo js/games/cn-indaga.js
// Preicfes · Ciencias · mundo icf-cn-indaga (Indagación Científica): juegos de manipulación directa de sus dos lecciones
// (spec 2026-12-04-ciencias-ejercicios). Va después de js/games/tacto-kit.js; cada juego trae su guía (`guia`).
const CNIND = (() => {
  const R = Math.round, cl = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);
  const r1 = x => Math.round(x * 10) / 10;
  const idx = (x, n) => cl(R(x), 0, n - 1);
  const bio = (x, y, s, nombre, o) => (typeof BIO !== 'undefined' && BIO[nombre] ? `<g data-bio="1">${BIO.en(x, y, s, nombre, o)}</g>` : '');
  const mano = [['drag', 'Arrastra las fichas redondas de la escena. Nada dice si vas bien hasta que compruebes.', { tile: '●', slot: 'ahí' }]];
  const manoLanza = txt => [['drag', txt, { tile: '●', slot: 'ahí' }]];
  const maceta = (K, x, y, w, cls = 'fg') => K.p([[x - w, y], [x + w, y], [x + w * 0.72, y + 18], [x - w * 0.72, y + 18]], cls) + K.r(x - w - 2, y - 4, w * 2 + 4, 5, cls, 2);

  // ══ icf-cn-indaga-1 · Preguntas, variables y control ══

  // 1 · Macetas justas (tacto, viva): la maceta A es la de comparar; la B arranca distinta en todo. Se arregla B para que la
  // única diferencia sea el abono. Al comprobar, las dos plantas crecen y se ve si la diferencia se le puede cobrar al abono.
  const MJ = { x0: 104, w: 160, filas: [['agua', 172, 1, 5, 1, 'vasos'], ['luz', 200, 2, 10, 2, 'h'], ['abono', 228, 0, 3, 1, 'cdas']] };
  const mjX = (f, x) => MJ.x0 + (x - f[2]) / (f[3] - f[2]) * MJ.w;
  const mjAlt = v => 4 + 2 * (3 - Math.abs(v.agua - 3)) + v.luz + 2 * v.abono;
  const mjJusto = (v, p) => v.agua === p.a.agua && v.luz === p.a.luz;
  XG.tacto('indaga-macetas-justas', {
    guia: mano, pie: 'Arregla la maceta B con las tres fichas.', alto: () => 250, vive: true, ms: 1900,
    ini: p => ({ ...p.ini }),
    asas: () => MJ.filas.map(f => ({ k: f[0], min: f[2], max: f[3], paso: f[4], teclaH: true, cara: XG.asa.h, en: v => [mjX(f, v[f[0]]), f[1]], de: x => f[2] + (x - MJ.x0) / MJ.w * (f[3] - f[2]) })),
    ok: (v, p) => mjJusto(v, p) && v.abono > 0,
    sol: p => ({ agua: p.a.agua, luz: p.a.luz, abono: 2 }),
    texto: p => `B con ${p.a.agua} vasos de agua y ${p.a.luz} h de luz, como A, y con abono`,
    vivo: v => `B: ${v.agua} vasos de agua · ${v.luz} h de luz · ${v.abono} cucharadas de abono`,
    aviso: (v, p) => {
      const d = [v.agua !== p.a.agua && 'el agua', v.luz !== p.a.luz && 'la luz'].filter(Boolean);
      if (d.length) return `Entre A y B también cambia ${d.join(' y ')}: si B crece distinto, no sabrás si fue por el abono o por eso.`;
      return 'Las dos macetas quedaron sin abono: son iguales en todo y no hay nada que comparar.';
    },
    bien: (v, p) => `A y B reciben la misma agua y la misma luz; solo B lleva abono. Los ${mjAlt(v) - mjAlt({ ...p.a, abono: 0 })} cm de más se le pueden cobrar al abono.`,
    lee: (v, p) => `A: ${mjAlt({ ...p.a, abono: 0 })} cm · B: ${mjAlt(v)} cm`,
    dib(v, K, p, f, mem) {
      const A = { ...p.a, abono: 0 }, vaiven = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 1.6) * 2.2;
      let s = '';
      [[A, 92, 'A'], [v, 248, 'B']].forEach(([m, x, nom]) => {
        const alt = mjAlt(m), e = 0.45 + suave(f) * alt / 14 * 0.62, top = 118 - 34 * e;
        s += K.t(x - 62, 26, nom, 'b', 'start') + K.c(x + 46, 26, 5 + m.luz * 0.9, 'fG');
        for (let i = 0; i < R(m.agua); i++) s += K.c(x - 60 + i * 10, 44, 3.2, 'ag2');
        s += `<g transform="rotate(${K.n(vaiven)} ${x} 118)">${bio(x, 118 - 17 * e, e, 'mata')}</g>` + maceta(K, x, 120, 22);
        for (let i = 0; i < R(m.abono) * 3; i++) s += K.c(x - 14 + i * 3.6, 118.5, 1.5, 'fk');
        s += K.f(f, K.t(x, Math.max(58, top - 6), `${r1(alt)} cm`, 's'));
      });
      const justo = mjJusto(v, p) && v.abono > 0;
      s += K.f(f, K.t(170, 154, justo ? 'Solo cambia el abono: la diferencia es suya' : 'Así no se sabe qué causó la diferencia', `s ${justo ? 'to' : 'tf'}`));
      MJ.filas.forEach(fl => {
        const [k, y, mn, mx, ps, u] = fl, xa = mjX(fl, A[k]);
        s += K.t(12, y + 4, k, 's tm', 'start') + K.l(MJ.x0, y, MJ.x0 + MJ.w, y, 'lm gr');
        for (let q = mn; q <= mx + 1e-9; q += ps) s += K.l(mjX(fl, q), y - 3, mjX(fl, q), y + 3, 'lm');
        s += K.p([[xa, y - 8], [xa - 5, y - 16], [xa + 5, y - 16]], 'fG') + K.t(xa + 9, y - 10, 'A', 's tg', 'start');
        s += K.t(MJ.x0 + MJ.w + 16, y + 4, `${r1(v[k])} ${u}`, 's', 'start');
      });
      return s;
    },
  });

  // 2 · Vasos con pastilla (ensayo): tres vasos, cada uno con su nivel de agua y su termómetro. La pregunta es por la
  // temperatura: tiene que ser distinta en los tres y el agua, la misma. Al lanzar, las pastillas se disuelven a su ritmo.
  const VA = { cx: [62, 170, 278], ml: [100, 150, 200], gr: [10, 25, 40, 55], seg: [90, 50, 30, 20], aj: [8, 0, -6] };
  const vaT = (v, i) => VA.seg[idx(v['t' + i], 4)] + VA.aj[idx(v['a' + i], 3)];
  const vaAguas = v => v.a1 === v.a2 && v.a2 === v.a3;
  const vaTemps = v => v.t1 !== v.t2 && v.t2 !== v.t3 && v.t1 !== v.t3;
  XG.ensayo('indaga-vasos-pastilla', {
    guia: manoLanza('En cada vaso, sube o baja el agua y el termómetro. Luego toca ▶ y las pastillas se disuelven.'),
    pie: 'Arma los tres vasos y lanza.', alto: () => 250, ms: 2600, lanza: () => [170, 226],
    ini: p => ({ ...p.ini }),
    asas: () => [1, 2, 3].flatMap(i => {
      const cx = VA.cx[i - 1];
      return [
        { k: 'a' + i, min: 0, max: 2, paso: 1, cara: XG.asa.v, en: v => [cx - 6, 132 - v['a' + i] * 18], de: (x, y) => (132 - y) / 18 },
        { k: 't' + i, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [cx + 40, 162 - v['t' + i] * 19], de: (x, y) => (162 - y) / 19 },
      ];
    }),
    logra: v => vaAguas(v) && vaTemps(v),
    resultado: v => `Tiempos: ${vaT(v, 1)} s, ${vaT(v, 2)} s y ${vaT(v, 3)} s.${!vaAguas(v) ? ' Pero el agua no era la misma en los tres vasos.' : !vaTemps(v) ? ' Pero hay vasos con la misma temperatura.' : ''}`,
    sol: () => ({ a1: 1, a2: 1, a3: 1, t1: 0, t2: 1, t3: 3 }),
    texto: () => 'la misma cantidad de agua en los tres vasos y una temperatura distinta en cada uno',
    aviso: v => (!vaAguas(v) ? 'Los vasos no tenían la misma agua: un tiempo distinto podría venir del agua y no de la temperatura.' : 'Para ver el efecto de la temperatura, cada vaso necesita una temperatura distinta; lo demás, igual.'),
    bien: () => 'Misma agua, misma pastilla y tres temperaturas: lo único que cambia es lo que se quiere estudiar. Con más calor, la pastilla dura menos.',
    lee: v => [1, 2, 3].map(i => `${VA.gr[idx(v['t' + i], 4)]} °C: ${vaT(v, i)} s`).join(' · '),
    dib(v, K, p, t, mem) {
      let s = '';
      mem.rastros.forEach((r, j) => { s += K.t(170, 16 + j * 13, `intento ${j + 1}: ${[1, 2, 3].map(i => vaT(r.v, i)).join(', ')} s`, 's tm'); });
      [1, 2, 3].forEach(i => {
        const cx = VA.cx[i - 1], a = cl(v['a' + i], 0, 2), g = cl(v['t' + i], 0, 3), h = 40 + a * 18, T = vaT(v, i), pr = t > 0 ? Math.min(1, t * 98 / T) : 0, tx = cx + 40;
        s += K.r(cx - 28, 84, 50, 88, 'fc', 4) + K.r(cx - 27, 172 - h, 48, h, 'ag', 2);
        if (pr < 1) s += K.c(cx - 3, 165, 6.5 * (1 - pr), 'fz');
        if (pr > 0 && pr < 1) for (let b = 0; b < 5; b++) s += K.c(cx - 19 + b * 8, 170 - ((t * 9 + b * 0.23) % 1) * (h - 6), 2, 'fn');
        if (pr >= 1) s += K.t(cx - 3, 76, `${T} s`, 's');
        s += K.l(tx, 100, tx, 166, 'lm gr') + K.l(tx, 166, tx, 162 - g * 19, 'lf') + K.c(tx, 170, 5, 'fF');
        s += K.t(cx + 4, 190, `${VA.ml[idx(a, 3)]} mL · ${VA.gr[idx(g, 4)]} °C`, 's tm');
      });
      if (t >= 1) { const ok = vaAguas(v) && vaTemps(v); s += K.t(170, 210, ok ? 'Solo cambió la temperatura: comparación justa' : 'Cambió más de una cosa (o no cambió la temperatura)', `s ${ok ? 'to' : 'tf'}`); }
      return s;
    },
  });

  // 3 · Repartir los grupos (ensayo): ocho macetas, cuatro grandes y cuatro pequeñas. Se suben al estante «con abono» las que
  // lo van a recibir. Los dos grupos tienen que ser parejos: mismo número y la misma mezcla de tamaños.
  const RG = { x: i => 30 + i * 40, y: v => 186 - v * 96 };
  const rgAlt = (p, i, con) => (p.tam[i] ? 12 : 8) + (con ? 4 : 0);
  const rgGrupos = (v, p) => {
    const g = [[], []];
    p.tam.forEach((_, i) => g[idx(v['m' + i], 2)].push(i));
    const prom = (l, con) => (l.length ? r1(l.reduce((a, i) => a + rgAlt(p, i, con), 0) / l.length) : null);
    return { sin: g[0], con: g[1], pSin: prom(g[0], false), pCon: prom(g[1], true), gCon: g[1].filter(i => p.tam[i]).length, gSin: g[0].filter(i => p.tam[i]).length };
  };
  const rgParejo = (v, p) => { const g = rgGrupos(v, p); return g.con.length === g.sin.length && g.gCon === g.gSin; };
  XG.ensayo('indaga-reparte-grupos', {
    guia: manoLanza('Sube al estante de arriba las macetas que recibirán abono. Luego toca ▶ y deja pasar un mes.'),
    pie: 'Reparte las macetas en dos estantes y lanza.', alto: () => 256, ms: 2400, lanza: () => [170, 234],
    ini: p => Object.fromEntries(p.tam.map((_, i) => ['m' + i, 0])),
    asas: p => p.tam.map((_, i) => ({ k: 'm' + i, min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RG.x(i), RG.y(v['m' + i])], de: (x, y) => (186 - y) / 96 })),
    logra: (v, p) => rgParejo(v, p),
    resultado(v, p) {
      const g = rgGrupos(v, p);
      if (g.pCon == null || g.pSin == null) return `Todas quedaron ${g.pCon == null ? 'sin' : 'con'} abono: no hay con qué comparar.`;
      return `Con abono promediaron ${g.pCon} cm y sin abono, ${g.pSin} cm.${rgParejo(v, p) ? '' : ' Pero los grupos no eran parejos.'}`;
    },
    sol(p) {
      let g = 0, c = 0;
      return Object.fromEntries(p.tam.map((t, i) => ['m' + i, t ? (g++ < 2 ? 1 : 0) : (c++ < 2 ? 1 : 0)]));
    },
    texto: () => 'cuatro macetas con abono y cuatro sin abono, con dos grandes y dos pequeñas en cada grupo',
    aviso(v, p) {
      const g = rgGrupos(v, p);
      if (g.con.length !== g.sin.length) return 'Los grupos no tienen el mismo número de macetas: un grupo de control sirve cuando es igual al otro en todo, menos en el abono.';
      return 'Un grupo se quedó con más macetas grandes: si crece más, no sabrás si fue por el abono o por el tamaño de la maceta.';
    },
    bien: () => 'Los dos grupos tienen dos macetas grandes y dos pequeñas: lo único distinto es el abono, y los 4 cm de diferencia son suyos.',
    lee(v, p) { const g = rgGrupos(v, p); return g.pCon == null || g.pSin == null ? '' : `con abono: ${g.pCon} cm · sin abono: ${g.pSin} cm`; },
    dib(v, K, p, t, mem) {
      const g = rgGrupos(v, p);
      let s = K.l(12, 110, 328, 110, 'lm') + K.l(12, 206, 328, 206, 'lm') + K.t(14, 36, 'con abono', 's tg', 'start') + K.t(14, 134, 'sin abono (control)', 's tm', 'start');
      p.tam.forEach((big, i) => {
        const con = cl(v['m' + i], 0, 1), x = RG.x(i), y = RG.y(con), w = big ? 14 : 9.5, alt = rgAlt(p, i, con > 0.5);
        const e = (0.34 + 0.4 * suave(t) * alt / 16) * (big ? 1 : 0.82);
        s += bio(x, y + 2 - 17 * e, e, 'mata') + maceta(K, x, y + 2, w, con > 0.5 ? 'fg' : 'fz');
      });
      if (t >= 1) s += (g.pCon != null ? K.t(326, 36, `promedio: ${g.pCon} cm`, 's', 'end') : '') + (g.pSin != null ? K.t(326, 134, `promedio: ${g.pSin} cm`, 's', 'end') : '');
      mem.rastros.forEach((r, j) => { const q = rgGrupos(r.v, p); s += K.t(14, 228 + j * 13, `intento ${j + 1}: ${q.pCon == null || q.pSin == null ? 'un solo grupo' : `${q.pCon} y ${q.pSin} cm`}`, 's tm', 'start'); });
      return s;
    },
  });

  // 4 · La zona probada (tacto): se midió la espuma de la levadura en unas pocas temperaturas. Con dos fichas se marca hasta
  // dónde vale la conclusión. Al comprobar aparecen las medidas que nadie hizo: después de cierto calor, la espuma cae.
  const zx = T => 30 + (T - 10) / 50 * 280;
  const zExt = p => [Math.min(...p.datos.map(d => d[0])), Math.max(...p.datos.map(d => d[0]))];
  XG.tacto('indaga-zona-probada', {
    guia: mano, pie: 'Marca con las dos fichas la zona que los datos respaldan.', alto: () => 236, ms: 1700,
    ini: () => ({ a: 10, b: 60 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: 10, max: 60, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [zx(v[k]), 196], de: x => 10 + (x - 30) / 280 * 50, limita: v => v.a < v.b })),
    ok: (v, p) => { const [m, M] = zExt(p); return v.a === m && v.b === M; },
    sol: p => { const [m, M] = zExt(p); return { a: m, b: M }; },
    texto: p => { const [m, M] = zExt(p); return `de ${m} a ${M} °C, que es lo que se midió`; },
    aviso: (v, p) => { const [m, M] = zExt(p); return v.a < m || v.b > M ? 'Tu zona llega hasta temperaturas que nadie midió: ahí el patrón puede cambiar, y los datos no dicen nada.' : 'Dejaste por fuera temperaturas que sí se midieron y que siguen el patrón: la conclusión también las cubre.'; },
    bien: () => 'La conclusión vale para lo que se midió. Más allá, la levadura se daña con el calor y la espuma cae: sin medir, nadie podía saberlo.',
    lee: v => `conclusión válida de ${v.a} a ${v.b} °C`,
    dib(v, K, p, f) {
      const [m, M] = zExt(p), ok = v.a === m && v.b === M;
      let s = K.r(zx(v.a), 40, zx(v.b) - zx(v.a), 132, 'fa sn', 4) + K.t(170, 18, `«De ${K.n(v.a)} a ${K.n(v.b)} °C: más calor, más espuma»`, 's');
      s += K.l(22, 172, 320, 172, 'lm') + K.t(14, 52, 'cm de espuma', 's tm', 'start');
      for (let T = 10; T <= 60; T += 10) s += K.t(zx(T), 226, T, 's tm');
      s += K.t(326, 226, '°C', 's tm', 'end');
      p.datos.forEach(([T, e]) => { s += K.r(zx(T) - 8, 172 - e * 12, 16, e * 12, 'fA', 2) + K.t(zx(T), 166 - e * 12, e, 's'); });
      s += K.f(f, p.resto.map(([T, e]) => K.r(zx(T) - 8, 172 - e * 12, 16, e * 12, 'fz d', 2)).join(''));
      s += K.f(f, K.t(170, 34, ok ? 'Justo lo que se midió' : v.a < m || v.b > M ? 'La zona incluye temperaturas sin medir' : 'Quedaron medidas por fuera', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 5 · El dato que debilita (tacto): tres barras sostienen una tendencia. La cuarta se arrastra hasta un resultado que
  // vaya en contra. Al comprobar se ve si ese dato sigue la tendencia o la rompe.
  const dby = g => 180 - g * 0.75;
  XG.tacto('indaga-dato-debilita', {
    guia: mano, pie: 'Sube la cuarta barra hasta un resultado que debilite la conclusión.', alto: () => 220, ms: 1300,
    ini: () => ({ g: 0 }),
    asas: () => [{ k: 'g', min: 0, max: 200, paso: 20, cara: XG.asa.v, en: v => [250, dby(v.g)], de: (x, y) => (180 - y) / 0.75 }],
    ok: (v, p) => v.g > 0 && v.g < p.datos[p.datos.length - 1],
    sol: () => ({ g: 60 }),
    texto: p => `cualquier peso menor que ${p.datos[p.datos.length - 1]} g: rompe la tendencia`,
    aviso: () => 'Ese resultado sigue la tendencia de las otras tres barras. Eso apoya la conclusión; para debilitarla hace falta un dato que la contradiga.',
    bien: (v, p) => `Con ${p.rot[3]} pesó menos que con ${p.rot[2]}: ese dato va en contra de la conclusión y obliga a revisarla.`,
    lee: v => `cuarta medida: ${v.g} g`,
    dib(v, K, p, f) {
      const X = [70, 130, 190, 250], d = p.datos, ok = v.g > 0 && v.g < d[2];
      let s = K.t(170, 16, `«${p.frase}»`, 's') + K.l(40, 180, 300, 180, 'lm');
      d.forEach((g, i) => { s += K.r(X[i] - 14, dby(g), 28, g * 0.75, 'fA', 3) + K.t(X[i], dby(g) - 6, `${g} g`, 's'); });
      p.rot.forEach((h, i) => { s += K.t(X[i], 198, h, 's tm'); });
      s += K.l(X[0], dby(d[0]), X[3], dby(d[2] + (d[2] - d[1])), 'lm d');
      s += K.r(X[3] - 14, dby(v.g), 28, v.g * 0.75, 'fg', 3) + (v.g > 0 ? K.t(X[3] + 22, dby(v.g) + 4, `${K.n(v.g)} g`, 's', 'start') : K.t(X[3], 168, '?', 'b tm'));
      s += K.f(f, K.t(170, 36, ok ? 'Rompe la tendencia: debilita la conclusión' : 'Sigue la tendencia: la apoya', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 6 · El control del hielo (ensayo): un plato con hielo y sal ya está armado. Se arma el plato de control con tres fichas
  // (cubos, sal, lugar) y se deja derretir. El control bueno es igual en todo, menos en la sal.
  const HI = { x0: 112, w: 150, filas: [['c', 170, 1, 5], ['s', 198, 0, 3], ['l', 226, 0, 2]], lugar: ['nevera', 'mesa', 'ventana'], base: [180, 60, 35] };
  const hiX = (f, x) => HI.x0 + (x - f[2]) / (f[3] - f[2]) * HI.w;
  const hiT = m => R(HI.base[idx(m.l, 3)] * (m.s > 0.5 ? 7 : 10) * (7 + cl(m.c, 1, 5)) / 100);
  const hiOk = (v, p) => v.c === p.exp.c && v.s === 0 && v.l === p.exp.l;
  XG.ensayo('indaga-hielo-control', {
    guia: manoLanza('Arma el plato de control con las tres fichas y toca ▶: los dos platos se derriten.'),
    pie: 'Arma el plato de control y lanza.', alto: () => 248, ms: 2600, lanza: () => [306, 198],
    ini: p => ({ ...p.ini }),
    asas: () => HI.filas.map(f => ({ k: f[0], min: f[2], max: f[3], paso: 1, teclaH: true, cara: XG.asa.h, en: v => [hiX(f, v[f[0]]), f[1]], de: x => f[2] + (x - HI.x0) / HI.w * (f[3] - f[2]) })),
    logra: (v, p) => hiOk(v, p),
    resultado: (v, p) => `Con sal: ${hiT(p.exp)} min. Tu control: ${hiT(v)} min.${v.s > 0 ? ' Pero tu control también lleva sal.' : v.l !== p.exp.l ? ' Pero está en otro lugar.' : v.c !== p.exp.c ? ' Pero tiene otra cantidad de hielo.' : ''}`,
    sol: p => ({ c: p.exp.c, s: 0, l: p.exp.l }),
    texto: p => `${p.exp.c} cubos, sin sal y en la ${HI.lugar[p.exp.l]}, igual que el plato con sal`,
    aviso: (v, p) => (v.s > 0 ? 'Si el control también lleva sal, no hay con qué comparar el efecto de la sal.' : v.l !== p.exp.l ? 'El control está en otro lugar: recibe otro calor, y la diferencia de tiempos podría venir de ahí y no de la sal.' : 'El control tiene otra cantidad de hielo: más o menos cubos tardan distinto, con sal o sin ella.'),
    bien: (v, p) => `Mismo hielo y mismo lugar; solo falta la sal. Con sal tardó ${hiT(p.exp)} min y sin sal ${hiT(v)} min: la sal hizo derretir más rápido.`,
    lee: (v, p) => `con sal: ${hiT(p.exp)} min · control: ${hiT(v)} min`,
    dib(v, K, p, t, mem) {
      const Te = hiT(p.exp), Tc = hiT(v), Tm = Math.max(Te, Tc);
      let s = '';
      [[p.exp, 90, 'con sal', Te], [v, 250, 'tu control', Tc]].forEach(([m, x, nom, T]) => {
        const n = R(cl(m.c, 1, 5)), pr = t > 0 ? Math.min(1, t * Tm / T) : 0, l = idx(m.l, 3), lado = 15 * (1 - pr);
        s += K.t(x, 20, nom, 's') + K.t(x - 8, 42, HI.lugar[l], 's tm') + (l === 2 ? K.c(x + 34, 38, 8, 'fG') : l === 0 ? K.r(x + 26, 30, 14, 16, 'fa', 2) : K.l(x + 24, 44, x + 44, 44, 'lm'));
        s += K.r(x - 52, 104, 104, 9, 'fc', 4) + K.r(x - 44 * pr, 100, 88 * pr, 5, 'ag', 2);
        for (let i = 0; i < n; i++) {
          const cx = x - (n - 1) * 9 + i * 18;
          s += K.r(cx - lado / 2, 103 - lado, lado, lado, 'ag2', 2);
          if (pr < 1) for (let q = 0; q < R(cl(m.s, 0, 3)); q++) s += K.c(cx - 4 + q * 4, 101 - lado, 1.3, 'fk');
        }
        if (pr >= 1) s += K.t(x, 134, `${T} min`, 's');
      });
      if (mem.rastros.length) s += K.t(250, 150, `antes: ${mem.rastros.map(r => hiT(r.v)).join(', ')} min`, 's tm');
      const nom = { c: `cubos: ${R(v.c)}`, s: `sal: ${R(v.s)} cdas`, l: HI.lugar[idx(v.l, 3)] };
      HI.filas.forEach(f => {
        s += K.t(12, f[1] + 4, nom[f[0]], 's', 'start') + K.l(HI.x0, f[1], HI.x0 + HI.w, f[1], 'lm gr');
        for (let q = f[2]; q <= f[3]; q++) s += K.l(hiX(f, q), f[1] - 3, hiX(f, q), f[1] + 3, 'lm');
      });
      return s;
    },
  });

  // 7 · El carro y su promedio (suelta, en movimiento): cuatro corridas del mismo carro dan cuatro distancias. Se lleva la
  // bandera al promedio y se suelta: las cuatro marcas se juntan en él.
  const cpx = x => 30 + (x - 40) / 60 * 290;
  const prom = t => t.datos.reduce((a, b) => a + b, 0) / t.datos.length;
  XG.suelta('indaga-carro-promedio', {
    guia: [['drag', 'Lleva la bandera hasta el promedio de las cuatro corridas y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 200, ms: 1700, pie: 'Lleva la bandera al promedio y suéltala.',
    asa: () => ({ min: 40, max: 100, paso: 1, ini: 40, cara: XG.asa.h, en: x => [cpx(x), 152], de: px => 40 + (px - 30) / 290 * 60 }),
    meta: t => prom(t),
    falla: (t, x) => `Tu bandera quedó ${x < prom(t) ? 'antes' : 'después'} del promedio: suma las cuatro distancias y reparte la suma entre cuatro.`,
    cuenta: t => `$\\tfrac{${t.datos.join(' + ')}}{${t.datos.length}} = ${prom(t)}\\text{ cm}$`,
    dib(t, x, K, p, f) {
      const m = prom(t), u = suave(f), px = cpx(x);
      let s = K.t(170, 18, 'Cuatro corridas del mismo carro, desde la misma altura', 's tm') + K.t(170, 38, `${t.datos.join(' · ')} cm`, 's');
      s += K.r(14, 108, 312, 22, 'fz', 6) + K.l(20, 119, 320, 119, 'lm d');
      for (let q = 40; q <= 100; q += 10) s += K.l(cpx(q), 130, cpx(q), 135, 'lm') + K.t(cpx(q), 147, q, 's tm');
      t.datos.forEach((d, i) => { const cx = lerp(cpx(d), cpx(m), u); s += K.r(cx - 9, 112, 18, 9, 'fA', 3) + K.c(cx - 5, 123, 2.6, 'fk') + K.c(cx + 5, 123, 2.6, 'fk') + (f < 0.2 ? K.t(cx, 100 - (i % 2) * 13, d, 's') : ''); });
      s += K.l(px, 108, px, 62, 'lm') + K.p([[px, 62], [px + 16, 68], [px, 74]], 'fF');
      if (f >= 1) s += K.r(110, 166, 120, 24, x === m ? 'bien' : 'mal', 5) + K.t(170, 182, `promedio: ${m} cm`, 's');
      return s;
    },
  });

  // ══ icf-cn-indaga-2 · Datos y conclusiones ══

  // 1 · Barras que dicen (tacto): dos series de barras, color de la olla y tamaño de la llama. Se arman para que digan «el
  // color no influye» y «más llama, menos tiempo». La primera barra de cada serie ya está medida.
  const BD = { x: { c1: 90, c2: 130, l1: 250, l2: 290 }, y: v => 186 - v * 10.5 };
  const bdColor = (v, p) => v.c1 === p.fijo && v.c2 === p.fijo;
  const bdLlama = (v, p) => v.l1 < p.fijo && v.l2 < v.l1 && v.l2 >= 1;
  XG.tacto('indaga-barras-dicen', {
    guia: mano, pie: 'Sube o baja las cuatro barras sueltas.', alto: () => 232, ms: 1300,
    ini: p => ({ ...p.ini }),
    asas: () => Object.keys(BD.x).map(k => ({ k, min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [BD.x[k], BD.y(v[k])], de: (x, y) => (186 - y) / 10.5 })),
    ok: (v, p) => bdColor(v, p) && bdLlama(v, p),
    sol: p => ({ c1: p.fijo, c2: p.fijo, l1: p.fijo - 2, l2: p.fijo - 4 }),
    texto: p => `las tres ollas en ${p.fijo} min y las barras de la llama cada vez más bajas`,
    aviso: (v, p) => (!bdColor(v, p) ? 'Mira las barras del color: si una olla tarda distinto que las otras, la gráfica dice que el color sí influye.' : 'Mira las barras de la llama: si no van bajando al subir la llama, la gráfica no dice que más llama acorte el tiempo.'),
    bien: () => 'Barras iguales dicen «esto no influye»; barras que bajan en orden dicen «a más llama, menos tiempo». La forma de la gráfica es la conclusión.',
    lee: () => '',
    dib(v, K, p, f) {
      const noms = [['negra', 50, p.fijo], ['gris', 90, v.c1], ['roja', 130, v.c2], ['baja', 210, p.fijo], ['media', 250, v.l1], ['alta', 290, v.l2]];
      let s = K.r(22, 34, 136, 156, 'fc', 6) + K.r(182, 34, 136, 156, 'fc', 6) + K.t(90, 222, 'color de la olla', 's tm') + K.t(250, 222, 'tamaño de la llama', 's tm');
      noms.forEach(([n, x, val], i) => {
        const fija = i % 3 === 0;
        s += K.r(x - 13, BD.y(val), 26, val * 10.5, fija ? 'fz' : 'fA', 3) + K.t(x, 204, n, 's tm') + K.t(x, BD.y(val) - (fija ? 6 : 20), `${K.n(val)} min`, 's');
      });
      s += K.f(f, K.t(90, 24, bdColor(v, p) ? 'no influye' : 'aquí sí cambia', `s ${bdColor(v, p) ? 'to' : 'tf'}`) + K.t(250, 24, bdLlama(v, p) ? 'más llama, menos tiempo' : 'no dice eso', `s ${bdLlama(v, p) ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 2 · El péndulo y sus dos tablas (ensayo, vivo): una tabla muestra que la masa no cambia el período; la otra, que con el
  // cuádruple de largo el período es el doble. Se arma el péndulo que tarda lo que pide la meta y se suelta.
  const PE = { x: 110, y: 20, u: 0.75, m0: 40, mw: 140 };
  const peT = L => R(20 * Math.sqrt(L / 100)) / 10;
  XG.ensayo('indaga-pendulo-doble', {
    guia: manoLanza('Baja o sube la pesa para cambiar el largo y mueve la ficha de la masa. Toca ▶ y el péndulo oscila.'),
    pie: 'Arma el péndulo y suéltalo.', alto: () => 260, ms: 3200, vive: true, lanza: () => [312, 236],
    ini: p => ({ ...p.ini }),
    asas: () => [
      { k: 'L', min: 25, max: 200, paso: 25, cara: XG.asa.v, inv: true, en: v => [PE.x, PE.y + v.L * PE.u], de: (x, y) => (y - PE.y) / PE.u },
      { k: 'm', min: 50, max: 200, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [PE.m0 + (v.m - 50) / 150 * PE.mw, 236], de: x => 50 + (x - PE.m0) / PE.mw * 150 },
    ],
    logra: (v, p) => peT(v.L) === p.meta,
    resultado: (v, p) => `Con ${v.L} cm y ${v.m} g, cada ida y vuelta tardó ${peT(v.L)} s.${peT(v.L) < p.meta ? ' Le faltó tiempo.' : peT(v.L) > p.meta ? ' Se pasó.' : ''}`,
    sol(p) { let L = 25; while (L < 200 && peT(L) !== p.meta) L += 25; return { L, m: p.ini.m }; },
    texto: p => { let L = 25; while (L < 200 && peT(L) !== p.meta) L += 25; return `un péndulo de ${L} cm, con cualquier masa`; },
    aviso: () => 'Mira las dos tablas: en una el tiempo no se mueve aunque cambie la masa; en la otra, al cuadruplicar el largo el tiempo se duplica.',
    bien: (v, p) => `La masa no influye. El largo sí: con el cuádruple de largo, el doble de tiempo. De 50 cm (1.4 s) a ${v.L} cm, ${p.meta} s.`,
    lee: v => `${v.L} cm · ${v.m} g · período ${peT(v.L)} s`,
    dib(v, K, p, t, mem) {
      const T = peT(v.L), len = v.L * PE.u, ang = t > 0 ? 0.4 * Math.cos(2 * Math.PI * 6 * t / T) * (1 - t * t * t) : 0.03 * Math.sin((mem.reloj || 0) * 2);
      const bx = PE.x + Math.sin(ang) * len, by = PE.y + Math.cos(ang) * len;
      let s = K.t(14, 14, `largo: ${K.n(v.L)} cm`, 's', 'start') + K.l(PE.x - 26, PE.y, PE.x + 26, PE.y, 'lm gr') + K.l(PE.x, PE.y, bx, by, 'la') + K.c(bx, by, 6 + v.m / 40, 'fA');
      s += K.r(196, 10, 132, 68, 'fc', 6) + K.t(204, 25, 'con 50 cm de largo', 's tm', 'start');
      [50, 100, 200].forEach((m, i) => { s += K.t(204, 41 + i * 14, `${m} g: 1.4 s`, 's', 'start'); });
      s += K.r(196, 84, 132, 68, 'fc', 6) + K.t(204, 99, 'con 100 g de masa', 's tm', 'start');
      [25, 50, 100].forEach((L, i) => { s += K.t(204, 115 + i * 14, `${L} cm: ${peT(L).toFixed(1)} s`, 's', 'start'); });
      s += K.t(262, 172, `meta: ${p.meta} s`, 's tg');
      s += K.r(212, 180, 100, 24, t >= 1 ? (T === p.meta ? 'bien' : 'mal') : 'fc', 5) + K.t(262, 197, t >= 1 ? `${T.toFixed(1)} s` : t > 0 ? 'midiendo…' : 'cronómetro', 's');
      mem.rastros.forEach((r, j) => { s += K.t(14, 30 + j * 13, `${K.n(r.v.L)} cm: ${peT(r.v.L).toFixed(1)} s`, 's tm', 'start'); });
      s += K.t(14, 218, 'masa', 's tm', 'start') + K.l(PE.m0, 236, PE.m0 + PE.mw, 236, 'lm gr') + K.t(PE.m0 + PE.mw + 18, 240, `${K.n(v.m)} g`, 's', 'start');
      for (let m = 50; m <= 200; m += 50) s += K.l(PE.m0 + (m - 50) / 150 * PE.mw, 233, PE.m0 + (m - 50) / 150 * PE.mw, 239, 'lm');
      return s;
    },
  });

  // 3 · La prueba que aísla (tacto, dos fichas): cinco pruebas de secado con tres condiciones. Se escogen las dos que solo se
  // diferencian en la condición que se pregunta. Los tiempos están tapados: aparecen al comprobar.
  const sy = i => 64 + i * 30;
  const sDifs = (v, p) => { const a = p.filas[idx(v.a, p.filas.length)], b = p.filas[idx(v.b, p.filas.length)]; return [0, 1, 2].filter(k => a[k] !== b[k]); };
  const sOk = (v, p) => { const d = sDifs(v, p); return v.a !== v.b && d.length === 1 && d[0] === p.aisla; };
  const sSol = p => { for (let a = 0; a < p.filas.length; a++) for (let b = a + 1; b < p.filas.length; b++) if (sOk({ a, b }, p)) return { a, b }; return { a: 0, b: 1 }; };
  XG.tacto('indaga-secado-aisla', {
    guia: [['drag', 'Lleva cada ficha a una de las dos pruebas que quieres comparar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge dos pruebas con las dos fichas.', alto: () => 222, ms: 1300,
    ini: p => ({ ...p.ini }),
    asas: p => [['a', 20], ['b', 320]].map(([k, x]) => ({ k, min: 0, max: p.filas.length - 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, sy(v[k])], de: (xx, y) => (y - 64) / 30 })),
    ok: (v, p) => sOk(v, p),
    sol: p => sSol(p),
    texto: p => { const s = sSol(p); return `las pruebas ${s.a + 1} y ${s.b + 1}: solo cambia ${p.nom[p.aisla]}`; },
    aviso(v, p) {
      const d = sDifs(v, p);
      if (v.a === v.b) return 'Las dos fichas están en la misma prueba: para comparar hacen falta dos pruebas distintas.';
      if (d.length > 1) return `Entre esas dos pruebas cambian a la vez ${d.map(k => p.nom[k]).join(' y ')}: no se puede saber cuál hizo la diferencia.`;
      return `Ese par solo se diferencia en ${p.nom[d[0]]}: aísla eso, pero la pregunta es por ${p.nom[p.aisla]}.`;
    },
    bien(v, p) { const a = p.filas[v.a], b = p.filas[v.b]; return `Las dos pruebas son iguales en todo menos en ${p.nom[p.aisla]}: los ${Math.abs(a[3] - b[3])} min de diferencia solo pueden venir de ahí.`; },
    lee(v, p) { const a = p.filas[idx(v.a, 5)], b = p.filas[idx(v.b, 5)]; return `${a[3]} min frente a ${b[3]} min`; },
    dib(v, K, p, f) {
      const ia = idx(v.a, p.filas.length), ib = idx(v.b, p.filas.length), ok = sOk({ a: ia, b: ib }, p);
      let s = K.t(64, 38, 'tela', 's tm') + K.t(134, 38, 'lugar', 's tm') + K.t(206, 38, 'ventilador', 's tm') + K.t(276, 38, 'tiempo', 's tm');
      p.filas.forEach((fl, i) => {
        const el = i === ia || i === ib, y = sy(i);
        s += K.r(38, y - 13, 264, 26, el ? (f >= 1 ? (ok ? 'bien' : 'mal') : 'fa') : 'fc', 5);
        s += K.t(64, y + 4, fl[0], 's') + K.t(134, y + 4, fl[1], 's') + K.t(206, y + 4, fl[2], 's') + (el && f > 0 ? K.f(f, K.t(276, y + 4, `${fl[3]} min`, 's')) : K.t(276, y + 4, '?', 's tm'));
      });
      s += K.f(f, K.t(170, 212, ok ? `Solo cambia ${p.nom[p.aisla]}: comparación limpia` : 'Así no queda aislado lo que se pregunta', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 4 · El calor detrás (tacto, viva): helados y bañistas suben juntos. Hay dos fichas: una regala helados y otra mueve el
  // termómetro. Se pide llenar la piscina; solo el calor lo logra. La piscina no muestra nada hasta comprobar.
  const CT = { y: T => 190 - (T - 15) * 5.5, hx: h => 92 + h * 1.6 };
  const ctHel = v => 4 * (v.T - 15) + v.h, ctBan = v => 3 * (v.T - 15);
  XG.tacto('indaga-calor-detras', {
    guia: mano, pie: 'Hay dos fichas: los helados que regalas y el termómetro.', alto: () => 250, vive: true, ms: 1900,
    ini: p => ({ ...p.ini }),
    asas: () => [
      { k: 'T', min: 15, max: 35, paso: 5, cara: XG.asa.v, en: v => [36, CT.y(v.T)], de: (x, y) => 15 + (190 - y) / 5.5 },
      { k: 'h', min: 0, max: 60, paso: 10, teclaH: true, cara: XG.asa.h, en: v => [CT.hx(v.h), 232], de: x => (x - 92) / 1.6 },
    ],
    ok: (v, p) => ctBan(v) === p.meta,
    sol: p => ({ T: 15 + p.meta / 3, h: 0 }),
    texto: p => `un día de ${15 + p.meta / 3} °C; regalar helados no cambia la piscina`,
    vivo: v => `helados que salen hoy: ${ctHel(v)}`,
    aviso: v => (v.h > 0 ? 'Regalar helados sube los helados, pero no trae bañistas: las dos cosas subían juntas porque a las dos las mueve el calor.' : 'Con esa temperatura no llegan tantos: mira en la tabla cuántos bañistas más hay por cada 5 °C de más.'),
    bien: (v, p) => `El calor es la causa de las dos cosas: con ${v.T} °C llegan ${p.meta} bañistas, regales helados o no. Ir juntos no es causar.`,
    lee: v => `${v.T} °C · ${ctHel(v)} helados · ${ctBan(v)} bañistas`,
    dib(v, K, p, f, mem) {
      const hel = ctHel(v), ban = ctBan(v), n = R(ban / 5 * suave(f)), late = f > 0 ? 0 : Math.sin((mem.reloj || 0) * 2.4);
      let s = '';
      p.dias.forEach((T, i) => { s += K.t(64, 16 + i * 14, `${T} °C: ${4 * (T - 15)} helados y ${3 * (T - 15)} bañistas`, 's tm', 'start'); });
      s += K.c(304, 28, 9 + (v.T - 15) * 0.35 + late * 0.8, 'fG');
      s += K.l(36, 78, 36, 192, 'lm gr') + K.l(36, 192, 36, CT.y(v.T), 'lf') + K.c(36, 198, 6, 'fF') + K.t(36, 222, `${K.n(v.T)} °C`, 's');
      s += K.r(88, 150, 104, 34, 'fc', 5) + K.t(140, 204, `helados: ${R(hel)}`, 's');
      for (let i = 0; i < Math.min(14, R(hel / 10)); i++) { const x = 98 + (i % 7) * 14, y = 148 - Math.floor(i / 7) * 22; s += K.p([[x - 4, y - 10], [x + 4, y - 10], [x, y]], 'fg') + K.c(x, y - 13, 4.5, i < R((hel - v.h) / 10) ? 'fa' : 'fv'); }
      s += K.l(92, 232, 188, 232, 'lm gr') + K.t(200, 236, `regalas ${K.n(v.h)}`, 's tm', 'start');
      s += K.r(214, 112, 112, 72, 'ag', 10);
      for (let i = 0; i < n; i++) s += K.c(230 + (i % 4) * 27, 128 + Math.floor(i / 4) * 20, 5, 'fA');
      s += f > 0 ? K.t(270, 204, `bañistas: ${R(ban * suave(f))}`, 's') : K.t(270, 152, '¿cuántos llegan?', 's tm');
      if (f >= 1) s += K.r(222, 80, 96, 22, ban === p.meta ? 'bien' : 'mal', 5) + K.t(270, 95, `meta: ${p.meta}`, 's');
      return s;
    },
  });

  // 5 · El carro de cuerda (ensayo): dos corridas viejas dejaron su marca (vueltas de cuerda y distancia). Se le da cuerda al
  // carro para que pare en la bandera: si la distancia es proporcional a las vueltas, la cuenta sale de las dos marcas.
  const ccx = d => 24 + d * 2;
  XG.ensayo('indaga-carro-cuerda', {
    guia: manoLanza('Dale cuerda al carro con la ficha y toca ▶: el carro sale y se ve dónde para.'),
    pie: 'Dale cuerda al carro y lánzalo.', alto: () => 232, ms: 2000, lanza: () => [306, 196],
    ini: () => ({ n: 0 }),
    asas: () => [{ k: 'n', min: 0, max: 10, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [40 + v.n * 20, 196], de: x => (x - 40) / 20 }],
    logra: (v, p) => v.n * p.u === p.meta,
    resultado: (v, p) => `Con ${v.n} vueltas el carro paró en ${v.n * p.u} cm.${v.n * p.u < p.meta ? ' Le faltó.' : v.n * p.u > p.meta ? ' Se pasó.' : ''}`,
    sol: p => ({ n: p.meta / p.u }),
    texto: p => `${p.meta / p.u} vueltas, a ${p.u} cm por vuelta`,
    aviso: p => 'Mira las dos marcas viejas: con el doble de vueltas, el doble de distancia. Saca cuánto avanza por cada vuelta.',
    bien: (v, p) => `Doble de vueltas, doble de distancia: es proporcional. Cada vuelta da ${p.u} cm, así que ${p.meta} cm piden ${p.meta} ÷ ${p.u} = ${v.n} vueltas.`,
    lee: (v, p) => `$${v.n} \\times ${p.u} = ${v.n * p.u}\\text{ cm}$`,
    dib(v, K, p, t, mem) {
      const d = v.n * p.u, X = ccx(d * suave(t)), mx = ccx(p.meta);
      let s = K.r(14, 98, 316, 24, 'fz', 6) + K.l(20, 110, 324, 110, 'lm d');
      for (let q = 0; q <= 150; q += 15) s += K.l(ccx(q), 122, ccx(q), q % 30 ? 126 : 129, 'lm') + (q % 30 ? '' : K.t(ccx(q), 142, q, 's tm'));
      s += K.t(326, 156, 'cm', 's tm', 'end');
      p.previos.forEach(n => { const x = ccx(n * p.u); s += K.l(x, 98, x, 72, 'lm') + K.t(x, 66, `${n} vueltas`, 's tm'); });
      s += K.l(mx, 98, mx, 50, 'lm') + K.p([[mx, 50], [mx + 16, 56], [mx, 62]], 'fF') + K.t(mx + 20, 48, 'meta', 's', 'start');
      mem.rastros.forEach(r => { const x = ccx(r.v.n * p.u); s += K.l(x, 122, x, 132, 'lf') + K.t(x, 156, `${K.n(r.v.n)} v`, 's tf'); });
      s += K.r(X - 14, 100, 28, 12, 'fA', 4) + K.r(X - 7, 93, 14, 8, 'fA', 3) + K.c(X - 8, 114, 3.6, 'fk') + K.c(X + 8, 114, 3.6, 'fk');
      if (t >= 1) s += K.r(110, 8, 120, 24, d === p.meta ? 'bien' : 'mal', 5) + K.t(170, 24, `paró en ${K.n(d)} cm`, 's');
      s += K.t(14, 176, `cuerda: ${K.n(v.n)} vueltas`, 's', 'start') + K.l(40, 196, 240, 196, 'lm gr');
      for (let q = 0; q <= 10; q++) s += K.l(40 + q * 20, 193, 40 + q * 20, 199, 'lm');
      return s;
    },
  });

  // 6 · El apoyo en el promedio (tacto): cuatro medidas repetidas son cuatro pesas iguales sobre una regla. Se lleva el apoyo
  // al valor que mejor las resume. Al comprobar, la regla se suelta: solo queda quieta si el apoyo está en el promedio.
  const ax = x => 30 + (x - 24) * 20;
  const aMed = p => p.datos.reduce((a, b) => a + b, 0) / p.datos.length;
  XG.tacto('indaga-apoyo-promedio', {
    guia: mano, pie: 'Lleva el apoyo al valor que resume las cuatro medidas.', alto: () => 214, ms: 1500,
    ini: () => ({ a: 24 }),
    asas: () => [{ k: 'a', min: 24, max: 38, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ax(v.a), 164], de: x => 24 + (x - 30) / 20 }],
    ok: (v, p) => v.a === aMed(p),
    sol: p => ({ a: aMed(p) }),
    texto: p => `$\\tfrac{${p.datos.join(' + ')}}{${p.datos.length}} = ${aMed(p)}$ ${p.u}`,
    aviso: (v, p) => `El apoyo quedó ${v.a < aMed(p) ? 'antes' : 'después'} del promedio y la regla se inclinó: suma las cuatro medidas y reparte la suma entre cuatro.`,
    bien: (v, p) => `El promedio es el punto de equilibrio de las medidas: (${p.datos.join(' + ')}) ÷ ${p.datos.length} = ${aMed(p)} ${p.u}.`,
    lee: (v, p) => `apoyo en ${v.a} ${p.u}`,
    dib(v, K, p, f) {
      const m = aMed(p), x = ax(v.a), ang = cl((m - v.a) * 3, -7, 7) * suave(f), ok = v.a === m;
      let s = `<g transform="rotate(${K.n(ang)} ${K.n(x)} 112)">` + K.r(20, 108, 300, 8, 'fc', 3);
      for (let q = 24; q <= 38; q++) s += K.l(ax(q), 108, ax(q), q % 2 ? 111 : 114, 'lm');
      p.datos.forEach(d => { s += K.r(ax(d) - 9, 90, 18, 18, 'fA', 3) + K.t(ax(d), 84, d, 's'); });
      s += '</g>' + K.p([[x, 117], [x - 12, 142], [x + 12, 142]], 'fz') + K.l(14, 142, 326, 142, 'lm');
      for (let q = 24; q <= 38; q += 2) s += K.t(ax(q), 200, q, 's tm');
      s += K.t(326, 186, p.u, 's tm', 'end') + K.t(170, 40, `apoyo en ${K.n(v.a)}`, 's');
      s += K.f(f, K.t(170, 22, ok ? 'En equilibrio: ahí está el promedio' : 'Se inclina: el promedio no está ahí', `s ${ok ? 'to' : 'tf'}`));
      return s;
    },
  });

  // 7 · La probeta que gotea (suelta, en movimiento): tres lecturas a ritmo parejo. Se marca hasta dónde llegará el agua en un
  // minuto que nadie ha medido y se suelta: el agua sube de verdad. La probeta solo llega a 100 mL.
  const py = x => 206 - x * 1.6;
  const gCrudo = t => t.niv[2] + (t.min - 3) * (t.niv[1] - t.niv[0]);
  const gReal = t => Math.min(100, gCrudo(t));
  XG.suelta('indaga-probeta-gotea', {
    guia: [['drag', 'Sube la marca hasta donde crees que llegará el agua y suéltala: la gotera sigue.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 2200, pie: 'Sube la marca y suéltala.',
    asa: t => ({ min: 0, max: 100, paso: 5, ini: t.niv[2], cara: XG.asa.v, en: x => [262, py(x)], de: (px, y) => (206 - y) / 1.6 }),
    meta: t => gReal(t),
    falla: (t, x) => `El agua quedó ${x < gReal(t) ? 'más arriba' : 'más abajo'} que tu marca: mira cuánto sube en cada minuto y cuántos minutos faltan.`,
    cuenta: t => (gCrudo(t) > 100 ? `$${t.niv[2]} + ${t.min - 3} \\times ${t.niv[1] - t.niv[0]} = ${gCrudo(t)} \\to 100\\text{ mL (se rebosa)}$` : `$${t.niv[2]} + ${t.min - 3} \\times ${t.niv[1] - t.niv[0]} = ${gCrudo(t)}\\text{ mL}$`),
    dib(t, x, K, p, f) {
      const real = gReal(t), w = lerp(t.niv[2], real, suave(f)), yx = py(x);
      let s = K.r(170, 8, 20, 12, 'fz', 3) + K.c(180, f > 0 && f < 1 ? 24 + ((f * 9) % 1) * (py(w) - 26) : 26, 2.8, 'ag2');
      s += K.r(150, 40, 60, 168, 'fc', 6) + K.r(151, py(w), 58, 207 - py(w), 'ag', 2);
      for (let g = 0; g <= 100; g += 10) s += K.l(210, py(g), g % 20 ? 214 : 217, py(g), 'lm') + (g % 20 ? '' : K.t(221, py(g) + 4, g, 's tm', 'start'));
      s += K.t(180, 226, 'mL', 's tm');
      s += K.r(12, 58, 116, 86, 'fc', 6);
      t.niv.forEach((n, i) => { s += K.t(22, 78 + i * 16, `minuto ${i + 1}: ${n} mL`, 's', 'start'); });
      s += K.t(22, 132, `minuto ${t.min}: ?`, 's tg', 'start');
      s += K.l(150, yx, 250, yx, 'lf') + K.t(282, yx + 4, `${x} mL`, 's', 'start');
      if (f >= 1) s += K.r(12, 158, 116, 26, x === real ? 'bien' : 'mal', 5) + K.t(70, 175, `llegó a ${real} mL`, 's') + (gCrudo(t) > 100 ? K.t(70, 202, 'se rebosó', 's tf') : '');
      return s;
    },
  });

  return { peT, hiT, mjAlt };
})();
;
//#archivo js/games/cn-particulas.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-particulas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Átomos y moléculas como bolitas,
// cajas de partículas, separación de mezclas y partículas que se agitan con la temperatura.
const CNPAR = (() => {
  const R = Math.round;
  const SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const sub = k => (R(k) === 1 ? '' : String(Math.max(0, R(k))).split('').map(d => SUB[+d]).join(''));
  const fx = f => f.map(([e, k]) => e + sub(k)).join('');
  const atomos = f => f.reduce((s, [, k]) => s + k, 0);
  const de = (f, e) => (f.find(q => q[0] === e) || [e, 0])[1];
  const lista = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`);
  const GUIA = t => [['drag', t, { tile: '●', slot: 'ahí' }]];

  // ── Piezas de dibujo: bolitas por clase de átomo, moléculas en racimo, cajas de partículas, rieles y partículas que se agitan.
  const COL = { H: 'fa', O: 'ff', C: 'fz', N: 'fv', He: 'fg', Cl: 'fo' };
  const bola = (K, x, y, e, r) => K.c(x, y, r, COL[e] || 'fc') + (r >= 6 ? K.t(x, y + 4, e, 's') : '');
  const mol = (K, x, y, f, r = 7) => {
    const g = f.map(([e, k]) => [e, Math.max(0, R(k))]).filter(q => q[1] > 0), exp = h => h.flatMap(([e, k]) => Array.from({ length: k }, () => e));
    const ats = exp(g);
    if (!ats.length) return '';
    if (ats.length === 1) return bola(K, x, y, ats[0], r);
    if (ats.length === 2) return bola(K, x - r, y, ats[0], r) + bola(K, x + r, y, ats[1], r);
    const c = g.find(q => q[1] === 1), resto = c ? exp(g.filter(q => q !== c)) : ats, n = resto.length;
    const rad = c ? Math.max(r * 1.7, r / Math.sin(Math.PI / Math.max(3, n))) : r / Math.sin(Math.PI / n), dobla = c && c[0] === 'O' && n === 2;
    let s = '';
    resto.forEach((e, i) => { const a = n === 2 ? (dobla ? [0.2, 0.8][i] * Math.PI : i * Math.PI) : -Math.PI / 2 + i * 2 * Math.PI / n; s += bola(K, x + rad * Math.cos(a), y + rad * Math.sin(a), e, r); });
    return s + (c ? bola(K, x, y, c[0], r) : '');
  };
  const celdas = (n, x, y, w, h) => {
    n = Math.max(0, R(n));
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * w / h))), rows = Math.max(1, Math.ceil(n / cols));
    return Array.from({ length: n }, (_, i) => [x + ((i % cols) + 0.5) * w / cols, y + (Math.floor(i / cols) + 0.5) * h / rows]);
  };
  const caja = (K, x, y, w, h, grupos, r = 6) => {
    const ms = grupos.flatMap(([f, k]) => Array.from({ length: Math.max(0, R(k)) }, () => f)).map((f, i) => [f, (i * 0.618) % 1]).sort((a, b) => a[1] - b[1]);
    const cs = celdas(ms.length, x + 5, y + 5, w - 10, h - 10);
    return K.r(x, y, w, h, 'fc', 6) + ms.map((m, i) => mol(K, cs[i][0], cs[i][1], m[0], r)).join('');
  };
  const riel = (k, min, max, paso, x0, w, y) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const rielV = (k, min, max, paso, x, y0, h) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const via = (K, x0, w, y, n) => K.l(x0, y, x0 + w, y, 'lm gr') + Array.from({ length: n + 1 }, (_, i) => K.l(x0 + i * w / n, y - 4, x0 + i * w / n, y + 4, 'lm')).join('');
  const viaV = (K, x, y0, h, n) => K.l(x, y0, x, y0 - h, 'lm gr') + Array.from({ length: n + 1 }, (_, i) => K.l(x - 4, y0 - i * h / n, x + 4, y0 - i * h / n, 'lm')).join('');
  // Partículas que vibran: la estela (su largo) dice la agitación aunque la escena esté quieta.
  const agita = (K, x, y, w, h, n, T, reloj = 0, sem = 0) => {
    const mx = Math.min(12, w / 4), my = Math.min(12, h / 3);
    let s = '';
    for (let i = 0; i < Math.max(0, R(n)); i++) {
      const bx = x + mx + ((i * 37 + sem * 11 + 7) % 100) / 100 * (w - 2 * mx), by = y + my + ((i * 61 + sem * 29 + 13) % 100) / 100 * (h - 2 * my);
      const A = 0.6 + T / 16, w0 = 2 + T / 9, ph = i * 1.7 + sem, L = 1.5 + T / 11;
      const px = bx + A * Math.sin(reloj * w0 + ph), py = by + A * Math.cos(reloj * w0 * 1.3 + ph * 2);
      s += K.l(px - L * Math.cos(ph), py - L * Math.sin(ph), px + L * Math.cos(ph), py + L * Math.sin(ph), 'lm') + K.c(px, py, 3, 'fA');
    }
    return s;
  };
  const marca = (K, x, y, ok) => K.t(x, y, ok ? '✓' : '✗', ok ? 'to' : 'tf');

  // ══ icf-cn-particulas-1 · Átomo y molécula ══

  // La etiqueta de la caja: se ven moléculas dibujadas y se arma «n XaYb» con tres controles. El error típico (sumar todos los
  // átomos en una sola molécula gigante) se puede armar: al comprobar se dibuja la caja que describe la etiqueta del estudiante.
  XG.tacto('particulas-escribe-caja', {
    guia: GUIA('Mueve los tres controles hasta que la etiqueta diga justo lo que hay en la caja.'),
    pie: 'Arma la etiqueta con los tres controles.', alto: () => 250,
    ini: () => ({ c: 1, a: 1, b: 1 }),
    asas: p => ['c', 'a', 'b'].map((k, i) => riel(k, 1, p.max, 1, 150, 120, 176 + i * 28)),
    ok: (v, p) => v.c === p.n && v.a === p.f[0][1] && v.b === p.f[1][1],
    sol: p => ({ c: p.n, a: p.f[0][1], b: p.f[1][1] }),
    texto: p => `${p.n} ${fx(p.f)}`,
    dib(v, K, p, f) {
      const e0 = p.f[0][0], e1 = p.f[1][0], c = R(v.c), a = R(v.a), b = R(v.b);
      let s = K.t(88, 13, 'lo que hay en la caja', 's tm') + caja(K, 10, 18, 156, 108, [[p.f, p.n]], 7)
        + K.f(f, K.t(252, 13, 'lo que dice tu etiqueta', 's tm') + caja(K, 174, 18, 156, 108, [[[[e0, a], [e1, b]], c]], 6))
        + K.t(170, 152, `${c} ${e0}${sub(a)}${e1}${sub(b)}`, 'b ta');
      [['moléculas', c], [`${e0} en cada una`, a], [`${e1} en cada una`, b]].forEach(([et, x], i) => {
        const y = 176 + i * 28;
        s += K.t(14, y + 4, et, 's tm', 'start') + via(K, 150, 120, y, p.max - 1) + K.t(284, y + 4, x, 's ta', 'start');
      });
      return s;
    },
    aviso: (v, p) => (v.c !== p.n && v.c * v.a === p.n * p.f[0][1] && v.c * v.b === p.n * p.f[1][1] ? 'Tu etiqueta trae los mismos átomos, pero no las mismas piezas: cuenta cuántos grupos separados hay en la caja.'
      : v.c === p.n ? 'El número grande ya está. Mira una sola molécula: ¿cuántos átomos de cada clase lleva unidos?' : 'El número grande cuenta moléculas enteras, no átomos: cuenta los grupos separados de la caja.'),
    bien: (v, p) => `Hay ${p.n} grupos iguales: ese es el número grande. Cada uno une ${p.f[0][1]} de ${p.f[0][0]} y ${p.f[1][1]} de ${p.f[1][0]}: ${fx(p.f)}.`,
    lee: (v, p) => `$${p.n} \\text{ moléculas} \\times ${atomos(p.f)} \\text{ átomos} = ${p.n * atomos(p.f)} \\text{ átomos}$`,
  });

  // Rompe las moléculas: se predice, con una marca en cada tubo, cuántos átomos de cada clase salen al separar n moléculas.
  // Al lanzar, las moléculas se rompen y los átomos caen de verdad en los tubos.
  const RT = { xs: [50, 140, 230], y0: 228, h: 132 };
  XG.ensayo('particulas-rompe-moleculas', {
    guia: GUIA('Sube la marca de cada tubo hasta donde crees que llegarán sus átomos y toca ▶.'),
    pie: 'Marca en cada tubo cuántos átomos caerán y lanza.', alto: () => 256, ms: 2200, intentos: 2,
    lanza: () => [306, 44],
    ini: p => Object.fromEntries(p.f.map((_, i) => [`k${i}`, 0])),
    asas: p => p.f.map((_, i) => rielV(`k${i}`, 0, p.max, 1, RT.xs[i] + 28, RT.y0, RT.h)),
    logra: (v, p) => p.f.every(([, k], i) => v[`k${i}`] === k * p.n),
    resultado: (v, p) => `Tubos: ${p.f.map(([e, k], i) => `el de ${e} ${v[`k${i}`] === k * p.n ? 'llegó justo' : k * p.n > v[`k${i}`] ? 'se rebosó' : 'no llegó a tu marca'}`).join('; ')}.`,
    sol: p => Object.fromEntries(p.f.map(([, k], i) => [`k${i}`, k * p.n])),
    texto: p => lista(p.f.map(([e, k]) => `${k * p.n} de ${e}`)),
    aviso: () => 'Cada molécula repite sus átomos: cuenta los de una sola y piensa cuántas veces se repiten.',
    bien: (v, p) => `Son ${p.n} moléculas de ${fx(p.f)}: ${lista(p.f.map(([e, k]) => `${p.n} × ${k} = ${p.n * k} de ${e}`))}.`,
    lee: (v, p) => `$${p.f.map(([, k]) => `${p.n} \\times ${k} = ${p.n * k}`).join(',\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const u = RT.h / p.max, cs = celdas(p.n, 10, 12, 262, 64), cae = Math.min(1, t * 1.25);
      let s = t < 0.5 ? `<g opacity="${K.n(1 - t * 2)}">${cs.map(c => mol(K, c[0], c[1], p.f, 7)).join('')}</g>` : '';
      p.f.forEach(([e, k], i) => {
        const x = RT.xs[i], val = R(v[`k${i}`]), yv = RT.y0 - v[`k${i}`] * u, real = k * p.n, hay = t > 0 ? Math.floor(Math.min(real, val) * cae + 0.001) : 0;
        s += K.r(x - 14, RT.y0 - RT.h, 28, RT.h, 'fc', 4);
        for (let q = 0; q <= p.max; q += 3) s += K.l(x - 14, RT.y0 - q * u, x - 9, RT.y0 - q * u, 'lm') + K.t(x - 18, RT.y0 - q * u + 4, q, 's tm', 'end');
        for (let j = 0; j < hay; j++) s += bola(K, x, RT.y0 - (j + 0.5) * u, e, 5);
        (mem.rastros || []).forEach(r => { s += K.l(x - 14, RT.y0 - r.v[`k${i}`] * u, x + 14, RT.y0 - r.v[`k${i}`] * u, 'lm d rastro'); });
        s += K.l(x - 16, yv, x + 16, yv, 'la gr') + K.t(x, RT.y0 - RT.h - 7, `${val} de ${e}`, 's ta');
        if (t >= 1) s += val === real ? marca(K, x, RT.y0 + 20, true) : K.t(x, RT.y0 + 20, real > val ? 'se rebosó' : 'no llegó', 's tf');
      });
      return s;
    },
  });

  // Gasta todos los átomos: con las bolitas de dos bandejas se arman dos clases de molécula, sin que sobre ni falte ninguna.
  const uso = (v, p, e) => p.mols.reduce((s, f, j) => s + v[`m${j}`] * de(f, e), 0);
  const bruto = (ks, max, ok, min = 0) => { const v = {}; const va = i => { if (i === ks.length) return ok(v); for (let x = min; x <= max; x++) { v[ks[i]] = x; if (va(i + 1)) return true; } return false; }; va(0); return { ...v }; };
  XG.tacto('particulas-gasta-todo', {
    guia: GUIA('Mueve los dos controles: las moléculas se arman con los átomos de las bandejas.'),
    pie: 'Elige cuántas moléculas de cada clase se arman.', alto: () => 236,
    ini: () => ({ m0: 0, m1: 0 }),
    asas: p => [0, 1].map(j => riel(`m${j}`, 0, p.max, 1, 118, 174, 180 + j * 34)),
    ok: (v, p) => p.hay.every(([e, k]) => uso(v, p, e) === k),
    sol: p => bruto(['m0', 'm1'], p.max, v => p.hay.every(([e, k]) => uso(v, p, e) === k)),
    texto(p) { const s = this.sol(p); return p.mols.map((f, j) => `${s[`m${j}`]} de ${fx(f)}`).join(' y '); },
    dib(v, K, p, f) {
      let s = '';
      p.hay.forEach(([e, k], i) => {
        const x = 10 + i * 165, q = k - R(uso(v, p, e));
        s += K.r(x, 14, 155, 46, 'fc', 6) + K.t(x + 8, 28, q >= 0 ? `${e} sueltos` : `faltan ${-q} de ${e}`, `s ${q >= 0 ? 'tm' : 'tf'}`, 'start');
        for (let j = 0; j < Math.max(0, q); j++) s += bola(K, x + 14 + j * 14, 44, e, 6);
      });
      p.mols.forEach((m, j) => {
        const y = 88 + j * 36, n = R(v[`m${j}`]);
        for (let q = 0; q < n; q++) s += mol(K, 34 + q * 48, y, m, 7);
        s += K.t(14, 184 + j * 34, `de ${fx(m)}`, 's tm', 'start') + via(K, 118, 174, 180 + j * 34, p.max) + K.t(304, 184 + j * 34, n, 's ta', 'start');
      });
      return s + K.f(f, K.t(170, 152, p.hay.map(([e, k]) => `${e}: gastaste ${R(uso(v, p, e))} de ${k}`).join(' · '), 's'));
    },
    aviso: (v, p) => (p.hay.some(([e, k]) => uso(v, p, e) > k) ? 'Para tantas moléculas harían falta más átomos de los que hay en las bandejas.' : 'Todavía quedan átomos sueltos: cambia una molécula por la otra clase, que gasta distinto.'),
    bien(v, p) { return `${p.mols.map((f, j) => `${v[`m${j}`]} de ${fx(f)} gastan ${lista(p.hay.map(([e]) => `${v[`m${j}`] * de(f, e)} de ${e}`))}`).join('; ')}: no sobra nada.`; },
  });

  // Más moléculas no es más átomos: se arma el contraejemplo con dos cajas (B con más moléculas y, aun así, menos átomos).
  XG.tacto('particulas-mas-no-es-mas', {
    guia: GUIA('Pon moléculas en las dos cajas hasta lograr lo que pide el enunciado.'),
    pie: 'Elige cuántas moléculas hay en cada caja.', alto: () => 240,
    ini: () => ({ a: 1, b: 1 }),
    asas: p => [riel('a', 1, p.amax, 1, 28, 120, 168), riel('b', 1, p.bmax, 1, 192, 128, 168)],
    ok: (v, p) => v.b > v.a && v.b * atomos(p.B) < v.a * atomos(p.A),
    sol(p) { return bruto(['a', 'b'], Math.max(p.amax, p.bmax), v => v.a <= p.amax && v.b <= p.bmax && this.ok(v, p), 1); },
    texto(p) { const s = this.sol(p); return `por ejemplo, ${s.a} de ${fx(p.A)} y ${s.b} de ${fx(p.B)}`; },
    dib(v, K, p, f) {
      const a = R(v.a), b = R(v.b);
      return K.t(88, 13, `A: ${a} de ${fx(p.A)}`, 's ta') + caja(K, 10, 18, 156, 124, [[p.A, a]], 7) + via(K, 28, 120, 168, p.amax - 1)
        + K.t(252, 13, `B: ${b} de ${fx(p.B)}`, 's ta') + caja(K, 174, 18, 156, 124, [[p.B, b]], 7) + via(K, 192, 128, 168, p.bmax - 1)
        + K.f(f, K.t(88, 204, `${a * atomos(p.A)} átomos`, 'b') + K.t(252, 204, `${b * atomos(p.B)} átomos`, 'b') + K.t(170, 228, `${a} y ${b} moléculas`, 's tm'));
    },
    aviso: v => (v.b <= v.a ? 'En B tiene que haber más moléculas que en A: de eso habla la frase que vas a desmentir.' : 'B tiene más moléculas y también más átomos: así la frase parece cierta. Mira cuántos átomos trae cada molécula.'),
    bien: (v, p) => `B tiene más moléculas (${v.b} contra ${v.a}), pero cada una trae ${atomos(p.B)} átomos y las de A traen ${atomos(p.A)}: ${v.b * atomos(p.B)} átomos contra ${v.a * atomos(p.A)}.`,
    lee: (v, p) => `$${v.a} \\times ${atomos(p.A)} = ${v.a * atomos(p.A)} \\qquad ${v.b} \\times ${atomos(p.B)} = ${v.b * atomos(p.B)}$`,
  });

  // Iguala los átomos: la caja A no se toca; se eligen las moléculas de B y un contador cuenta los átomos de cada caja.
  XG.ensayo('particulas-iguala-atomos', {
    guia: GUIA('Elige cuántas moléculas pones en la caja B y toca ▶: el contador cuenta los átomos.'),
    pie: 'Elige las moléculas de la caja B y lanza el contador.', alto: () => 258, ms: 1800, intentos: 2,
    lanza: () => [312, 234],
    ini: () => ({ n: 0 }),
    asas: p => [riel('n', 0, p.max, 1, 186, 130, 144)],
    logra: (v, p) => v.n * atomos(p.B) === p.A[1] * atomos(p.A[0]),
    resultado: (v, p) => `El contador marcó ${p.A[1] * atomos(p.A[0])} átomos en A y ${v.n * atomos(p.B)} en B.`,
    sol: p => ({ n: p.A[1] * atomos(p.A[0]) / atomos(p.B) }),
    texto(p) { return `${this.sol(p).n} moléculas de ${fx(p.B)}`; },
    aviso: () => 'Cuenta primero todos los átomos de A. Después mira cuántos átomos trae cada molécula de B.',
    bien: (v, p) => `A: ${p.A[1]} × ${atomos(p.A[0])} = ${p.A[1] * atomos(p.A[0])} átomos. Cada ${fx(p.B)} trae ${atomos(p.B)}: hacen falta ${v.n}.`,
    lee: (v, p) => `$${p.A[1]} \\times ${atomos(p.A[0])} = ${v.n} \\times ${atomos(p.B)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), ta = p.A[1] * atomos(p.A[0]), tb = n * atomos(p.B), u = 240 / (p.max * atomos(p.B));
      let s = K.t(88, 13, `A: ${p.A[1]} de ${fx(p.A[0])}`, 's tm') + caja(K, 10, 18, 156, 104, [p.A], 6)
        + K.t(252, 13, `B: ${n} de ${fx(p.B)}`, 's ta') + caja(K, 174, 18, 156, 104, [[p.B, n]], 6)
        + K.t(88, 148, 'esta caja no se toca', 's tm') + via(K, 186, 130, 144, p.max);
      [['A', ta, 'fa'], ['B', tb, t >= 1 ? (ta === tb ? 'bien' : 'mal') : 'fg']].forEach(([et, tot, cls], i) => {
        const y = 170 + i * 26;
        s += K.t(14, y + 11, et, 's tm', 'start') + K.r(34, y, tot * u * t, 14, cls, 3) + (t >= 1 ? K.t(40 + tot * u, y + 11, `${tot} átomos`, 's', 'start') : '');
      });
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 238 + j * 13, `antes: ${r.v.n} de ${fx(p.B)} dieron ${r.v.n * atomos(p.B)} átomos`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Columnas con una molécula dibujada y dos controles (cuántos átomos de cada clase): sirve para reparar un dibujo que no
  // coincide con su fórmula (una sola está mal) y, en la lección 2, un frasco de compuesto puro con partículas intrusas.
  const COLX = [60, 170, 280];
  const columnas = (nombre, o) => XG.tacto(nombre, {
    guia: GUIA(o.guia), pie: o.pie, alto: () => 238,
    ini: p => Object.fromEntries(p.mols.flatMap((m, i) => m.d.map((x, j) => [`q${i}${j}`, x]))),
    asas: p => p.mols.flatMap((m, i) => m.f.map((_, j) => riel(`q${i}${j}`, 0, p.max, 1, COLX[i] - 30, 60, 150 + j * 38))),
    ok: (v, p) => p.mols.every((m, i) => m.f.every(([, k], j) => v[`q${i}${j}`] === k)),
    sol: p => Object.fromEntries(p.mols.flatMap((m, i) => m.f.map(([, k], j) => [`q${i}${j}`, k]))),
    texto: p => (o.frasco ? `todas las partículas son ${fx(p.mols[0].f)}` : p.mols.filter(m => m.d.some((x, j) => x !== m.f[j][1])).map(m => `${fx(m.f)}: ${lista(m.f.map(([e, k]) => `${k} de ${e}`))}`).join('; ')),
    dib(v, K, p, f) {
      let s = o.frasco ? K.r(6, 10, 328, 114, 'fc', 10) + K.t(170, 30, `Frasco: ${p.nombre}, ${fx(p.mols[0].f)}`, '') : '';
      p.mols.forEach((m, i) => {
        const cx = COLX[i], cur = m.f.map(([e], j) => [e, R(v[`q${i}${j}`])]), bien = cur.every(([, k], j) => k === m.f[j][1]);
        if (!o.frasco) s += K.r(cx - 50, 10, 100, 114, 'fc', 6) + K.t(cx, 32, fx(m.f), 'b');
        s += mol(K, cx, 80, cur, 9);
        m.f.forEach(([e], j) => { const y = 150 + j * 38; s += K.t(cx - 42, y + 4, e, 's tm', 'end') + via(K, cx - 30, 60, y, p.max) + K.t(cx + 42, y + 4, cur[j][1], 's ta', 'start'); });
        s += K.f(f, K.t(cx, 226, bien ? (o.frasco ? `es ${fx(m.f)}` : 'coincide') : (o.frasco ? `no es ${fx(m.f)}` : 'no coincide'), `s ${bien ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => (p.mols.some((m, i) => m.d.every((x, j) => x === m.f[j][1]) && m.f.some(([, k], j) => v[`q${i}${j}`] !== k)) ? o.toco : o.falta),
    bien: (v, p) => o.bien(p),
  });
  columnas('particulas-dibujo-errado', {
    guia: 'Una de las tres moléculas no coincide con su fórmula: corrígela con sus controles.', pie: 'Corrige la molécula que no coincide con su fórmula.',
    toco: 'Cambiaste una molécula que ya coincidía con su fórmula: solo una estaba mal dibujada.',
    falta: 'Una molécula aún no coincide con su fórmula: revisa de qué símbolo es cada numerito y cuánto vale un símbolo sin numerito.',
    bien: p => { const m = p.mols.find(q => q.d.some((x, j) => x !== q.f[j][1])); return `En ${fx(m.f)} hay ${lista(m.f.map(([e, k]) => `${k} de ${e}`))}: el numerito es del símbolo que tiene antes. Las otras dos ya coincidían.`; },
  });

  // La máquina de moléculas (en movimiento): se pide un número de moléculas y, al soltar, la máquina las arma con los átomos
  // sueltos que hay. Si se piden de más, se queda sin una clase de átomo; si se piden de menos, sobra para otra.
  const MQ = { x0: 50, w: 250, y: 190 };
  const mqMeta = t => Math.min(...t.hay.map(([, k], i) => Math.floor(k / t.f[i][1])));
  XG.suelta('particulas-maquina-moleculas', {
    guia: GUIA('Arrastra el pedido hasta las moléculas que se pueden armar y suelta: la máquina las arma.'),
    pie: 'Arrastra el pedido y suelta.', alto: 226, ms: 1700,
    asa: t => ({ min: 0, max: t.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [MQ.x0 + x / t.max * MQ.w, MQ.y], de: px => (px - MQ.x0) / MQ.w * t.max }),
    meta: t => mqMeta(t),
    falla: (t, x) => (x > mqMeta(t) ? `Para ${x} moléculas de ${fx(t.f)} harían falta ${lista(t.f.map(([e, k]) => `${k * x} de ${e}`))}: una clase no alcanza.` : 'Con lo que sobró todavía se arma otra molécula: mira cuál clase de átomo se acaba primero.'),
    cuenta: t => `${t.hay.map(([e, k], i) => `${e}: $${k} \\div ${t.f[i][1]}$ alcanza para ${Math.floor(k / t.f[i][1])}`).join('; ')}. Manda la menor: ${mqMeta(t)}.`,
    dib(t, x, K, p, f) {
      const m = mqMeta(t), n = f > 0 ? Math.min(Math.floor(Math.min(x, m) * f + 0.001), m) : 0;
      let s = '';
      t.hay.forEach(([e, k], i) => {
        const bx = 10 + i * 165, q = k - n * t.f[i][1];
        s += K.r(bx, 12, 155, 44, 'fc', 6) + K.t(bx + 8, 26, `${e} sueltos`, 's tm', 'start');
        for (let j = 0; j < q; j++) s += bola(K, bx + 12 + j * Math.min(12, 132 / Math.max(1, k - 1)), 42, e, 5);
      });
      for (let j = 0; j < n; j++) s += mol(K, 34 + j * 46, 100, t.f, 7);
      s += K.t(170, 146, f > 0 ? (f < 1 ? 'armando…' : x > m ? `faltan átomos para la número ${m + 1}` : x < m ? 'sobran átomos para otra' : 'no sobra para otra') : `pedido: ${x} de ${fx(t.f)}`, f >= 1 && x !== m ? 's tf' : 's')
        + via(K, MQ.x0, MQ.w, MQ.y, t.max);
      for (let q = 0; q <= t.max; q++) s += K.t(MQ.x0 + q / t.max * MQ.w, MQ.y + 26, q, 's tm');
      return s;
    },
  });

  // ══ icf-cn-particulas-2 · Elemento, compuesto y mezcla ══

  const mira = (v, p) => { const hay = p.tipos.filter((_, i) => R(v[`t${i}`]) > 0); return { part: hay.length, at: new Set(hay.flatMap(f => f.map(q => q[0]))).size, hay }; };
  // La caja rara (contraejemplo): con partículas de tres clases se arma una caja de UNA sola clase de átomo que, sin embargo,
  // es una mezcla (dos sustancias distintas hechas del mismo átomo).
  XG.tacto('particulas-caja-rara', {
    guia: GUIA('Mete partículas en la caja con los tres controles hasta lograr lo que pide el enunciado.'),
    pie: 'Elige cuántas partículas de cada clase van en la caja.', alto: () => 248,
    ini: p => Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, 0])),
    asas: p => p.tipos.map((_, i) => riel(`t${i}`, 0, p.max, 1, 118, 152, 164 + i * 32)),
    ok: (v, p) => { const m = mira(v, p); return (m.part >= 2) === !!p.pide.mezcla && m.at === p.pide.atomos; },
    sol(p) { return bruto(p.tipos.map((_, i) => `t${i}`), p.max, v => this.ok(v, p)); },
    texto(p) { return `por ejemplo, ${mira(this.sol(p), p).hay.map(fx).join(' junto con ')}`; },
    dib(v, K, p, f) {
      const m = mira(v, p);
      let s = caja(K, 60, 12, 220, 108, p.tipos.map((t, i) => [t, v[`t${i}`]]), 6);
      p.tipos.forEach((t, i) => { const y = 164 + i * 32; s += mol(K, 30, y, t, 5) + K.t(58, y + 4, fx(t), 's tm', 'start') + via(K, 118, 152, y, p.max) + K.t(282, y + 4, R(v[`t${i}`]), 's ta', 'start'); });
      return s + K.f(f, K.t(170, 138, `${m.part} ${m.part === 1 ? 'clase' : 'clases'} de partícula · ${m.at} ${m.at === 1 ? 'clase' : 'clases'} de átomo`, 's'));
    },
    aviso: (v, p) => { const m = mira(v, p); return m.at > p.pide.atomos ? 'En la caja hay más de una clase de átomo: mira los símbolos de cada partícula que metiste.' : 'Todas las partículas de la caja son iguales: eso es una sola sustancia, no una mezcla.'; },
    bien: (v, p) => { const m = mira(v, p); return `${m.hay.map(fx).join(' y ')} están hechos del mismo átomo, pero son partículas distintas: dos sustancias juntas sin unirse. Es una mezcla con una sola clase de átomo.`; },
  });

  // El mapa de las cajas: dos cajas dibujadas y un mapa de 3 × 3 (clases de partícula, clases de átomo). Se lleva la ficha de
  // cada caja a su casilla; al comprobar, el mapa se pinta: elemento, compuesto o mezcla.
  const MP = { x0: 120, y0: 226, cw: 56, ch: 30 };
  const mpX = k => MP.x0 + (k - 0.5) * MP.cw, mpY = k => MP.y0 - (k - 0.5) * MP.ch;
  const cuenta = c => [c.length, new Set(c.flatMap(([f]) => f.map(q => q[0]))).size];
  const clase = ([np, na]) => (np > 1 ? 'mezcla' : na > 1 ? 'compuesto' : 'elemento');
  XG.tacto('particulas-mapa-cajas', {
    guia: GUIA('Lleva la ficha de cada caja a la casilla del mapa que le toca.'),
    pie: 'Lleva cada ficha a su casilla del mapa.', alto: () => 284,
    ini: () => ({ ax: 1, ay: 1, bx: 3, by: 3 }),
    asas: () => [['a', -13, 'A'], ['b', 13, 'B']].map(([k, off, et]) => ({ k: [`${k}x`, `${k}y`], min: 1, max: 3, paso: 1, r: 11,
      cara: (x, y) => `<g class="xp-tok"><circle cx="${XPK.n(x)}" cy="${XPK.n(y)}" r="11"/></g>` + XPK.t(x, y + 4, et, 's tc'),
      en: v => [mpX(v[`${k}x`]) + off, mpY(v[`${k}y`])], de: (x, y) => [(x - off - MP.x0) / MP.cw + 0.5, (MP.y0 - y) / MP.ch + 0.5] })),
    ok: (v, p) => ['a', 'b'].every((k, i) => { const c = cuenta(p.cajas[i]); return v[`${k}x`] === c[0] && v[`${k}y`] === c[1]; }),
    sol: p => { const [a, b] = p.cajas.map(cuenta); return { ax: a[0], ay: a[1], bx: b[0], by: b[1] }; },
    texto: p => p.cajas.map((c, i) => `${'AB'[i]}: ${cuenta(c)[0]} de partícula y ${cuenta(c)[1]} de átomo`).join('; '),
    dib(v, K, p, f) {
      let s = K.t(88, 13, 'caja A', 's tm') + caja(K, 10, 18, 156, 92, p.cajas[0], 6) + K.t(252, 13, 'caja B', 's tm') + caja(K, 174, 18, 156, 92, p.cajas[1], 6);
      s += K.f(f, K.r(MP.x0, MP.y0 - MP.ch, MP.cw, MP.ch, 'fo', 0) + K.r(MP.x0, MP.y0 - 3 * MP.ch, MP.cw, 2 * MP.ch, 'fa', 0) + K.r(MP.x0 + MP.cw, MP.y0 - 3 * MP.ch, 2 * MP.cw, 3 * MP.ch, 'fg', 0)
        + [['elemento', 'fo', 40], ['compuesto', 'fa', 132], ['mezcla', 'fg', 240]].map(([et, cls, x]) => K.r(x, 266, 10, 10, cls, 2) + K.t(x + 15, 275, et, 's', 'start')).join(''));
      for (let k = 0; k <= 3; k++) s += K.l(MP.x0 + k * MP.cw, MP.y0, MP.x0 + k * MP.cw, MP.y0 - 3 * MP.ch, 'lm') + K.l(MP.x0, MP.y0 - k * MP.ch, MP.x0 + 3 * MP.cw, MP.y0 - k * MP.ch, 'lm');
      for (let k = 1; k <= 3; k++) s += K.t(mpX(k), MP.y0 + 14, k, 's tm') + K.t(MP.x0 - 8, mpY(k) + 4, k, 's tm', 'end');
      return s + K.t(mpX(2), MP.y0 + 28, 'clases de partícula', 's tm') + K.t(12, mpY(2) - 3, 'clases', 's tm', 'start') + K.t(12, mpY(2) + 11, 'de átomo', 's tm', 'start');
    },
    aviso: () => 'Son dos cuentas distintas: las clases de partícula son las formas (fórmulas) diferentes; las de átomo, los símbolos diferentes. Nada se cuenta dos veces.',
    bien: (v, p) => p.cajas.map((c, i) => `${'AB'[i]}: ${cuenta(c)[0]} de partícula y ${cuenta(c)[1]} de átomo, ${clase(cuenta(c))}`).join('. ') + '.',
  });

  // Dos cajas con los mismos átomos: en A van unidos en un compuesto; en B forman una mezcla de dos elementos.
  const gasto = (v, p, e) => [v.a * de(p.A, e), v.h * de(p.B[0], e) + v.o * de(p.B[1], e)];
  XG.tacto('particulas-dos-cajas', {
    guia: GUIA('Arma las partículas de cada caja con sus controles: las dos gastan los mismos átomos.'),
    pie: 'Elige cuántas partículas de cada clase van en cada caja.', alto: () => 240,
    ini: () => ({ a: 0, h: 0, o: 0 }),
    asas: p => [riel('a', 0, p.max, 1, 50, 102, 156), riel('h', 0, p.max, 1, 214, 96, 156), riel('o', 0, p.max, 1, 214, 96, 192)],
    ok: (v, p) => p.hay.every(([e, k]) => gasto(v, p, e).every(g => g === k)),
    sol(p) { return bruto(['a', 'h', 'o'], p.max, v => this.ok(v, p)); },
    texto(p) { const s = this.sol(p); return `A: ${s.a} de ${fx(p.A)}; B: ${s.h} de ${fx(p.B[0])} y ${s.o} de ${fx(p.B[1])}`; },
    dib(v, K, p, f) {
      const a = R(v.a), h = R(v.h), o = R(v.o);
      let s = K.t(88, 13, 'A: un compuesto', 's tm') + caja(K, 10, 18, 156, 88, [[p.A, a]], 6) + K.t(252, 13, 'B: mezcla de elementos', 's tm') + caja(K, 174, 18, 156, 88, [[p.B[0], h], [p.B[1], o]], 6);
      [0, 1].forEach(i => {
        const x = 10 + i * 164, q = p.hay.map(([e, k]) => [e, k - R(gasto(v, p, e)[i])]), falta = q.some(r => r[1] < 0);
        s += K.t(x + 2, 124, falta ? 'faltan átomos' : 'sueltos:', `s ${falta ? 'tf' : 'tm'}`, 'start');
        let j = 0;
        if (!falta) q.forEach(([e, k]) => { for (let u = 0; u < k; u++) s += K.c(x + 54 + (j++) * 7.5, 120, 3.2, COL[e]); });
        s += K.f(f, K.t(x + 78, 226, p.hay.map(([e, k]) => `${R(gasto(v, p, e)[i])} de ${k} ${e}`).join(' · '), `s ${q.every(r => r[1] === 0) ? 'to' : 'tf'}`));
      });
      return s + K.t(14, 160, fx(p.A), 's tm', 'start') + via(K, 50, 102, 156, p.max) + K.t(160, 160, a, 's ta', 'start')
        + K.t(180, 160, fx(p.B[0]), 's tm', 'start') + via(K, 214, 96, 156, p.max) + K.t(318, 160, h, 's ta', 'start')
        + K.t(180, 196, fx(p.B[1]), 's tm', 'start') + via(K, 214, 96, 192, p.max) + K.t(318, 196, o, 's ta', 'start');
    },
    aviso: (v, p) => `En alguna caja sobran o faltan átomos: cada una debe gastar justo ${lista(p.hay.map(([e, k]) => `${k} de ${e}`))}.`,
    bien: (v, p) => `Los mismos átomos: en A van unidos en ${v.a} moléculas de ${fx(p.A)}, una sola sustancia; en B, ${v.h} de ${fx(p.B[0])} y ${v.o} de ${fx(p.B[1])} sin unirse, una mezcla.`,
  });

  // La cadena para separar: agua salada con arena y limadura de hierro. Se elige una herramienta para cada paso y se lanza:
  // cada paso aparta algo en un frasco. Se logra si en cada frasco queda una sola sustancia.
  const HER = ['nada', 'imán', 'filtro', 'calor'], PASOS = ['s0', 's1', 's2'];
  const separa = v => {
    let hay = ['hierro', 'arena', 'sal'], agua = true;
    return PASOS.map(k => {
      const h = R(v[k]);
      let sale = [];
      if (h === 1) sale = hay.filter(c => c === 'hierro');
      else if (h === 2 && agua) sale = hay.filter(c => c !== 'sal');
      else if (h === 3 && agua) { sale = hay.slice(); agua = false; }
      hay = hay.filter(c => !sale.includes(c));
      return sale;
    });
  };
  XG.ensayo('particulas-cadena-separa', {
    guia: GUIA('Elige la herramienta de cada paso y toca ▶: mira qué queda en cada frasco.'),
    pie: 'Elige la herramienta de cada paso y lanza.', alto: () => 256, ms: 2400,
    lanza: () => [314, 236],
    ini: () => ({ s0: 0, s1: 0, s2: 0 }),
    asas: () => PASOS.map((k, i) => riel(k, 0, 3, 1, 110, 180, 134 + i * 34)),
    logra: v => separa(v).every(f => f.length === 1),
    resultado: v => separa(v).map((f, i) => `Frasco ${i + 1}: ${f.length ? lista(f) : 'vacío'}.`).join(' '),
    sol: () => ({ s0: 1, s1: 2, s2: 3 }),
    texto: () => 'imán, después filtro y al final calor',
    aviso: () => 'En algún frasco quedaron dos cosas juntas o no quedó nada. Piensa qué aparta cada herramienta y qué deja pasar: lo disuelto cruza el filtro.',
    bien: () => 'El imán saca el hierro; el filtro detiene la arena y deja pasar el agua con la sal disuelta; al evaporar el agua queda la sal.',
    dib(v, K, p, t, mem) {
      const fr = separa(v);
      let s = K.r(14, 22, 62, 70, 'fc', 6) + K.r(16, 44, 58, 46, 'ag', 4) + K.t(45, 16, 'la mezcla', 's tm')
        + K.t(45, 58, 'agua + sal', 's') + K.t(45, 72, 'arena', 's') + K.t(45, 86, 'hierro', 's');
      fr.forEach((f, i) => {
        const x = 132 + i * 72, ve = t > 0 && t >= (i + 1) / 3 - 0.02;
        s += K.r(x - 30, 30, 60, 62, ve ? (f.length === 1 ? 'bien' : 'mal') : 'fc', 6) + K.t(x, 22, `frasco ${i + 1}`, 's tm');
        if (ve) (f.length ? f : ['vacío']).forEach((c, j) => { s += K.t(x, 52 + j * 14 + (3 - Math.max(1, f.length)) * 7, c, 's'); });
        else s += K.t(x, 66, '?', 'b tm');
      });
      HER.forEach((h, j) => { s += K.t(110 + j * 60, 112, h, 's tm'); });
      PASOS.forEach((k, i) => { const y = 134 + i * 34; s += K.t(14, y + 4, `paso ${i + 1}`, 's tm', 'start') + via(K, 110, 180, y, 3) + K.t(60, y + 4, HER[R(v[k])] || '', 's ta', 'start'); });
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 232 + j * 14, `antes: ${PASOS.map(k => HER[R(r.v[k])]).join(', ')}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // La balanza y la sal: se predice lo que marca la balanza con la sal ya disuelta y lo que queda al evaporar toda el agua.
  // Mientras no se acierta, la balanza solo dice si marcó más o menos de lo predicho.
  const BS = { x0: 118, w: 140 };
  const bsReal = p => ({ m1: p.agua + p.sal, m2: p.sal });
  const bsDice = (x, real) => (x === real ? `${real} g` : real > x ? 'marca más' : 'marca menos');
  XG.ensayo('particulas-balanza-salmuera', {
    guia: GUIA('Pon en los dos controles lo que crees que marcará la balanza y toca ▶.'),
    pie: 'Predice las dos lecturas de la balanza y lanza.', alto: () => 256, ms: 2800,
    lanza: () => [304, 150],
    ini: p => ({ m1: p.r1[0], m2: p.r2[0] }),
    asas: p => [riel('m1', p.r1[0], p.r1[1], p.paso, BS.x0, BS.w, 184), riel('m2', p.r2[0], p.r2[1], p.paso, BS.x0, BS.w, 222)],
    logra: (v, p) => v.m1 === p.agua + p.sal && v.m2 === p.sal,
    resultado: (v, p) => { const r = bsReal(p), d = (x, y) => (x === y ? 'lo que dijiste' : y > x ? 'más de lo que dijiste' : 'menos de lo que dijiste'); return `Con la sal disuelta marcó ${d(v.m1, r.m1)}; ya seca, ${d(v.m2, r.m2)}.`; },
    sol: p => bsReal(p),
    texto: p => `${p.agua + p.sal} g con la sal disuelta y ${p.sal} g al secarse`,
    aviso: () => 'Al disolverse, la sal no desaparece: sus partículas siguen en el vaso y pesan. Y cuando el agua se va, se queda todo lo que no es agua.',
    bien: (v, p) => `Disuelta: ${p.agua} + ${p.sal} = ${p.agua + p.sal} g, porque la sal sigue ahí aunque no se vea. Al evaporarse el agua quedan los ${p.sal} g de sal.`,
    lee: (v, p) => `$${p.agua} + ${p.sal} = ${p.agua + p.sal} \\text{ g}$`,
    dib(v, K, p, t, mem) {
      const r = bsReal(p), d = Math.min(1, t * 2), e = Math.max(0, t * 2 - 1), nivel = 70 * (1 - e);
      let s = K.r(60, 34, 80, 90, 'fc', 5) + K.r(62, 122 - nivel, 76, nivel, 'ag', 3) + K.r(48, 126, 104, 10, 'fz', 4) + K.t(100, 28, `agua: ${p.agua} g`, 's tm');
      for (let i = 0; i < 12; i++) {
        const gx = 70 + (i * 37 % 60), gy = t > 0 ? (e > 0 ? 118 - (i % 3) * 3 * e - (1 - e) * (i * 23 % 50) : 60 + (i * 23 % 50) * d + (1 - d) * (i % 3) * 4) : 0;
        s += t > 0 ? `<g opacity="${K.n(e > 0 ? 0.25 + 0.75 * e : 1 - d * 0.75)}">${K.r(gx, gy, 4, 4, 'fk', 1)}</g>` : K.r(170 + (i % 4) * 6, 108 - Math.floor(i / 4) * 6, 4, 4, 'fk', 1);
      }
      if (t === 0) s += K.l(162, 122, 198, 122, 'lm gr') + K.t(180, 140, `sal: ${p.sal} g`, 's tm');
      if (e > 0 && e < 1) s += K.p([[92, 150], [100, 138], [108, 150]], 'fF');
      [['con la sal disuelta', 'm1', d >= 1], ['ya seca', 'm2', e >= 1]].forEach(([et, k, ve], i) => {
        const y = 40 + i * 50, ok = R(v[k]) === r[k];
        s += K.t(262, y - 6, et, 's tm') + K.r(214, y, 96, 26, ve && t > 0 ? (ok ? 'bien' : 'mal') : 'fc', 5) + K.t(262, y + 18, ve && t > 0 ? bsDice(R(v[k]), r[k]) : '— g', 's');
      });
      [['disuelta marcará', 'm1', p.r1], ['seca quedará', 'm2', p.r2]].forEach(([et, k, rg], i) => {
        const y = 184 + i * 38, X = x => BS.x0 + (x - rg[0]) / (rg[1] - rg[0]) * BS.w;
        s += K.t(14, y + 4, et, 's tm', 'start') + via(K, BS.x0, BS.w, y, 10) + K.t(BS.x0, y - 12, `${rg[0]}`, 's tm') + K.t(BS.x0 + BS.w, y - 12, `${rg[1]}`, 's tm') + K.t(BS.x0 + BS.w + 18, y + 4, `${R(v[k])} g`, 's ta', 'start');
        (mem.rastros || []).forEach(q => { if (q.v[k] !== r[k]) s += K.l(X(q.v[k]), y - 9, X(q.v[k]), y + 9, 'lm d rastro') + K.t(X(q.v[k]) + (r[k] > q.v[k] ? 9 : -9), y - 8, r[k] > q.v[k] ? '▸' : '◂', 's tm rastro'); });
      });
      return s;
    },
  });

  columnas('particulas-repara-frasco', {
    frasco: true, guia: 'El frasco debe tener un compuesto puro: corrige las partículas que no son de esa sustancia.', pie: 'Corrige las partículas que no pertenecen al compuesto.',
    toco: 'Cambiaste una partícula que ya era del compuesto: en un compuesto puro todas son iguales a esa.',
    falta: 'Todavía hay una partícula distinta: en un compuesto puro todas las partículas unen los mismos átomos, en la misma proporción.',
    bien: p => `En un compuesto puro todas las partículas son iguales: cada una une ${lista(p.mols[0].f.map(([e, k]) => `${k} de ${e}`))}. Con otra proporción ya es otra sustancia.`,
  });

  // Lleva la muestra al separador (en movimiento): se arrastra el plato hasta una herramienta y, al soltarlo, se ve si separa.
  const LS = { x: i => 50 + i * 76, y: 150, n: ['', 'colador', 'imán', 'mechero'] };
  const LSF = ['', 'Por el colador pasan las dos cosas o no pasa ninguna: sus pedazos no se distinguen por el tamaño.', 'El imán no atrae ninguna de las dos cosas: aquí no hay hierro que sacar.', 'Calentar sirve cuando hay agua que evaporar y algo disuelto que se queda: aquí no aparta nada.'];
  XG.suelta('particulas-lleva-separador', {
    guia: GUIA('Arrastra el plato con la mezcla hasta la herramienta que la separa y suéltalo.'),
    pie: 'Arrastra el plato hasta una herramienta y suelta.', alto: 216, ms: 1500,
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LS.x(x), LS.y], de: px => (px - 50) / 76 }),
    meta: t => t.r,
    falla: (t, x) => LSF[x] || LSF[1],
    cuenta: t => `${t.a} y ${t.b}: ${LS.n[t.r]}. ${t.por}`,
    dib(t, x, K, p, f) {
      const ok = x === t.r, px = LS.x(x), pila = (cx, cy, cls, n) => Array.from({ length: n }, (_, i) => K.c(cx - 10 + (i * 7) % 22, cy - (i % 3) * 5, 2.6, cls)).join('');
      let s = K.r(40, 12, 260, 62, 'fc', 8) + K.l(20, 172, 320, 172, 'lm gr');
      if (f > 0 && ok) s += K.f(f, K.t(110, 32, t.a, 's') + pila(110, 60, 'fG', 8) + K.t(230, 32, t.b, 's') + pila(230, 60, 'fA', 8));
      else s += K.t(170, 32, f >= 1 ? 'siguen revueltos' : `${t.a} + ${t.b}`, f >= 1 ? 's tf' : 's') + pila(160, 60, 'fG', 6) + pila(172, 62, 'fA', 6);
      s += K.arc(LS.x(1), 112, 15, 180, 360, 'lm d') + K.l(LS.x(1) - 15, 112, LS.x(1) + 26, 112, 'lm gr')
        + K.arc(LS.x(2), 116, 11, 0, 180, 'lf gr') + K.l(LS.x(2) - 11, 116, LS.x(2) - 11, 128, 'lf gr') + K.l(LS.x(2) + 11, 116, LS.x(2) + 11, 128, 'lf gr')
        + K.r(LS.x(3) - 9, 118, 18, 12, 'fz', 3) + K.p([[LS.x(3) - 6, 118], [LS.x(3), 102], [LS.x(3) + 6, 118]], 'fF');
      for (let i = 1; i <= 3; i++) s += K.t(LS.x(i), 192, LS.n[i], `s ${f > 0 && i === x ? 'ta' : 'tm'}`);
      return s + K.t(LS.x(0), 192, 'la mezcla', 's tm') + K.r(px - 18, LS.y - 4, 36, 8, 'fz', 4) + (f > 0 && ok ? '' : pila(px - 2, LS.y - 6, 'fG', 4) + pila(px + 6, LS.y - 5, 'fA', 4));
    },
  });

  // ══ icf-cn-particulas-3 · Calor y temperatura en las partículas ══

  // Lee la agitación (escena viva): tres vasos sin etiqueta; sus partículas se agitan según su temperatura. Se pone cada termómetro.
  const VX = [60, 170, 280];
  XG.tacto('particulas-lee-agitacion', {
    guia: GUIA('Mira cómo se agitan las partículas de cada vaso y sube su termómetro hasta su temperatura.'),
    pie: 'Sube cada termómetro hasta la temperatura de su vaso.', alto: () => 250, vive: true,
    ini: p => Object.fromEntries(p.t.map((_, i) => [`k${i}`, 0])),
    asas: p => p.t.map((_, i) => rielV(`k${i}`, 0, p.max, 5, VX[i], 236, 110)),
    ok: (v, p) => p.t.every((x, i) => v[`k${i}`] === x),
    sol: p => Object.fromEntries(p.t.map((x, i) => [`k${i}`, x])),
    texto: p => p.t.map((x, i) => `${'ABC'[i]}: ${x} °C`).join(', '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.t.forEach((T, i) => {
        const x = VX[i], val = R(v[`k${i}`]), yv = 236 - v[`k${i}`] / p.max * 110;
        s += K.t(x, 12, `vaso ${'ABC'[i]}`, 's tm') + K.r(x - 38, 16, 76, 84, 'fc', 6) + K.r(x - 36, 30, 72, 68, 'ag', 4) + agita(K, x - 36, 30, 72, 68, 9, T, mem.reloj || 0, i * 3)
          + viaV(K, x, 236, 110, 4) + K.t(x + 20, yv + 4, `${val} °C`, 's ta', 'start') + K.f(f, K.t(x, 116, `${T} °C`, `s ${val === T ? 'to' : 'tf'}`));
        for (let q = 0; q <= 4; q++) s += K.t(x - 10, 240 - q * 27.5, q * p.max / 4, 's tm', 'end');
      });
      return s;
    },
    aviso: () => 'Más agitación quiere decir más temperatura: el vaso cuyas partículas se mueven más lleva la temperatura más alta.',
    bien: (v, p) => { const o = p.t.map((x, i) => [x, 'ABC'[i]]).sort((a, b) => b[0] - a[0]); return `El vaso ${o[0][1]} es el que más se agita: ${o[0][0]} °C. Le sigue ${o[1][1]}, con ${o[1][0]} °C, y el más quieto es ${o[2][1]}, con ${o[2][0]} °C.`; },
  });

  // Predice el contacto: dos cuerpos iguales se tocan. Se predice hacia dónde va el calor y qué le pasa a la temperatura de cada uno.
  const PC = { dice: ['baja', 'sigue igual', 'sube'], fl: ['hacia la izquierda', 'no pasa', 'hacia la derecha'] };
  const pcSol = p => { const d = Math.sign(p.a.t - p.b.t); return { d, a: -d, b: d }; };
  const pcN = (v, p) => { const s = pcSol(p); return ['d', 'a', 'b'].filter(k => R(v[k]) === s[k]).length; };
  XG.ensayo('particulas-predice-contacto', {
    guia: GUIA('Pon la flecha del calor y di si cada cuerpo sube, baja o sigue igual. Después toca ▶.'),
    pie: 'Predice el paso de calor y lanza.', alto: () => 236, ms: 2400, intentos: 2, vive: true,
    lanza: () => [304, 198],
    ini: () => ({ d: 0, a: 0, b: 0 }),
    asas: () => [riel('d', -1, 1, 1, 140, 60, 142), rielV('a', -1, 1, 1, 34, 88, 44), rielV('b', -1, 1, 1, 306, 88, 44)],
    logra: (v, p) => { const s = pcSol(p); return v.d === s.d && v.a === s.a && v.b === s.b; },
    resultado: (v, p) => { const m = (p.a.t + p.b.t) / 2, c = p.a.t > p.b.t ? [p.a, p.b] : [p.b, p.a]; return pcN(v, p) === 3 ? `El calor pasó de ${c[0].et} a ${c[1].et}: las dos quedaron a ${m} °C.` : `Acertaste ${pcN(v, p)} de 3 predicciones: revisa de cuál sale el calor.`; },
    sol: p => pcSol(p),
    texto: p => { const s = pcSol(p); return `el calor va ${PC.fl[s.d + 1]}; ${p.a.et} ${PC.dice[s.a + 1]} y ${p.b.et} ${PC.dice[s.b + 1]}`; },
    aviso: () => 'El calor sale siempre del cuerpo con más temperatura. El que entrega calor baja; el que lo recibe sube.',
    bien: (v, p) => { const m = (p.a.t + p.b.t) / 2, c = p.a.t > p.b.t ? [p.a, p.b] : [p.b, p.a]; return `El calor sale de ${c[0].et} (${c[0].t} °C) hacia ${c[1].et} (${c[1].t} °C): una baja y la otra sube, hasta quedar las dos en ${m} °C.`; },
    dib(v, K, p, t, mem) {
      const m = (p.a.t + p.b.t) / 2, d = R(v.d), s0 = pcSol(p), n = pcN(v, p), tt = n === 3 ? t : 0, Ta = p.a.t + (m - p.a.t) * tt, Tb = p.b.t + (m - p.b.t) * tt;
      let s = K.r(62, 30, 108, 74, 'fc', 4) + K.r(170, 30, 108, 74, 'fc', 4) + agita(K, 62, 52, 108, 36, 7, Ta, mem.reloj || 0, 1) + agita(K, 170, 52, 108, 36, 7, Tb, mem.reloj || 0, 5)
        + K.t(116, 48, `${R(Ta)} °C`, '') + K.t(224, 48, `${R(Tb)} °C`, '') + K.t(116, 118, p.a.et, 's tm') + K.t(224, 118, p.b.et, 's tm')
        + (d ? K.ar(170 - 24 * d, 18, 170 + 24 * d, 18, 'lf gr') : K.t(170, 22, 'no pasa calor', 's tm'))
        + via(K, 140, 60, 142, 2) + K.t(170, 168, 'la flecha del calor', 's tm');
      [[34, 'a'], [306, 'b']].forEach(([x, k]) => {
        s += viaV(K, x, 88, 44, 2) + K.t(x, 30, 'sube', 's tm') + K.t(x, 112, 'baja', 's tm');
        if (t >= 1 && n === 3) s += marca(K, x, 134, true);
      });
      if (t >= 1) s += n === 3 ? marca(K, 218, 146, true) : K.t(170, 188, `acertaste ${n} de 3 predicciones`, 's tf');
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 212 + j * 14, `antes: calor ${PC.fl[R(r.v.d) + 1]}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Calienta la olla: se mezcla agua de la llave con una cantidad igual de agua caliente. Se elige la temperatura de la olla
  // para que la mezcla quede justo en la que se quiere; cada intento muestra en qué quedó.
  const mezcla = (p, o) => (p.fria + o) / 2;
  XG.ensayo('particulas-calienta-olla', {
    guia: GUIA('Elige la temperatura de la olla y toca ▶: las dos aguas se juntan.'),
    pie: 'Elige la temperatura de la olla y lanza la mezcla.', alto: () => 232, ms: 2200,
    lanza: () => [282, 196],
    ini: p => ({ o: p.min }),
    asas: p => [rielV('o', p.min, p.max, p.paso, 200, 150, 120)],
    logra: (v, p) => mezcla(p, v.o) === p.meta,
    resultado: (v, p) => `Con la olla a ${v.o} °C la mezcla quedó a ${mezcla(p, v.o)} °C${mezcla(p, v.o) === p.meta ? '.' : mezcla(p, v.o) > p.meta ? ': muy caliente.' : ': todavía fría.'}`,
    sol: p => ({ o: 2 * p.meta - p.fria }),
    texto: p => `la olla a ${2 * p.meta - p.fria} °C`,
    aviso: () => 'Con cantidades iguales la mezcla queda en la mitad: la olla debe estar tan por encima de lo que quieres como el agua de la llave está por debajo.',
    bien: (v, p) => `De ${p.fria} a ${p.meta} hay ${p.meta - p.fria} grados: la olla debe estar otros ${p.meta - p.fria} por encima, a ${v.o} °C. (${p.fria} + ${v.o}) ÷ 2 = ${p.meta}.`,
    lee: (v, p) => `$(${p.fria} + ${v.o}) \\div 2 = ${mezcla(p, v.o)}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), mix = mezcla(p, o), yv = 150 - (v.o - p.min) / (p.max - p.min) * 120;
      let s = K.r(20, 56, 56, 66 * (1 - t * 0.9) + 4, 'fa', 5) + K.t(48, 46, `${p.fria} °C`, 's') + K.t(48, 140, 'de la llave', 's tm')
        + K.r(104, 62, 70, 60 * (1 - t * 0.9) + 4, 'ff', 5) + K.t(139, 52, `${o} °C`, 's ta') + K.t(139, 140, 'la olla', 's tm') + K.r(96, 124, 86, 5, 'fz', 2)
        + viaV(K, 200, 150, 120, 6) + K.t(212, 154, p.min, 's tm', 'start') + K.t(212, 34, p.max, 's tm', 'start')
        + K.r(240, 70, 84, 56, 'fc', 6) + K.r(242, 124 - 50 * t, 80, 50 * t, 'fg', 4) + K.t(282, 142, `quieres ${p.meta} °C`, 's tm');
      if (t > 0.6) s += K.t(282, 60, `${mix} °C`, `b ${t >= 1 ? (mix === p.meta ? 'to' : 'tf') : ''}`);
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 178 + j * 14, `olla a ${r.v.o} °C: mezcla a ${mezcla(p, r.v.o)} °C`, 's tm rastro', 'start'); });
      return s + K.l(192, yv, 208, yv, 'la gr');
    },
  });

  // Misma temperatura, distinta energía: el tanque B debe quedar a la misma temperatura que A y guardar varias veces su energía.
  // Se arrastra el nivel del agua de B y su temperatura; al comprobar salen las barras de energía guardada.
  XG.tacto('particulas-misma-temperatura', {
    guia: GUIA('Arrastra el nivel del agua del tanque B y su temperatura hasta lograr lo pedido.'),
    pie: 'Mueve el nivel del agua de B y su temperatura.', alto: () => 246, vive: true,
    ini: p => ({ n: 1, T: p.tmin }),
    asas: p => [rielV('n', 1, p.nmax, 1, 255, 118, (p.nmax - 1) * 12), riel('T', p.tmin, p.tmax, 5, 196, 120, 162)],
    ok: (v, p) => v.T === p.ta && v.n === p.veces * p.na,
    sol: p => ({ n: p.veces * p.na, T: p.ta }),
    texto: p => `${p.veces * p.na} vasos a ${p.ta} °C`,
    dib(v, K, p, f, mem) {
      const n = R(v.n), T = R(v.T), tanque = (x, k, kk, t, sem) => K.r(x, 30, 130, 102, 'fc', 5) + K.r(x + 2, 130 - kk * 12, 126, kk * 12, 'ag', 3) + agita(K, x + 2, 130 - kk * 12, 126, kk * 12, k * 3, t, mem.reloj || 0, sem);
      let s = K.t(85, 22, `A: ${p.na} vasos a ${p.ta} °C`, 's') + tanque(20, p.na, p.na, p.ta, 2) + K.t(255, 22, `B: ${n} vasos a ${T} °C`, 's ta') + tanque(190, n, v.n, v.T, 7)
        + via(K, 196, 120, 162, (p.tmax - p.tmin) / 10) + K.t(255, 186, 'temperatura de B', 's tm');
      s += K.f(f, K.t(14, 204, 'energía guardada', 's tm', 'start') + K.t(24, 220, 'A', 's tm', 'start') + K.r(40, 210, p.na * 10, 11, 'fa', 2) + K.t(24, 238, 'B', 's tm', 'start')
        + (T === p.ta ? K.r(40, 228, n * 10, 11, n === p.veces * p.na ? 'bien' : 'mal', 2) : K.t(40, 238, 'otra temperatura: otra agitación', 's tf', 'start')));
      return s;
    },
    aviso: (v, p) => (v.T !== p.ta ? 'Cambiaste la temperatura: así cambia la agitación de cada partícula, y se pedía la misma que en A.' : 'A igual temperatura, la energía guardada depende de cuántas partículas hay: compara la cantidad de agua de los dos tanques.'),
    bien: (v, p) => `Misma temperatura (${p.ta} °C): igual agitación. Con ${v.n} vasos hay ${p.veces} veces las partículas de A y, por eso, ${p.veces} veces la energía guardada.`,
  });

  // Las curvas del encuentro: una gráfica de temperatura contra tiempo. Se arrastra dónde termina cada curva cuando un cuerpo
  // pequeño y caliente cae en uno enorme y frío.
  const CR = { x0: 50, x1: 280, y0: 206, h: 170 };
  const crY = (p, x) => CR.y0 - x / p.max * CR.h;
  const crCurva = (p, a, b) => Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [CR.x0 + u * (CR.x1 - CR.x0), crY(p, b + (a - b) * Math.exp(-4.5 * u))]; });
  XG.tacto('particulas-curvas-rio', {
    guia: GUIA('Arrastra el final de cada curva hasta la temperatura en que termina después de un buen rato.'),
    pie: 'Arrastra el final de las dos curvas.', alto: () => 236,
    ini: p => ({ j: p.a.t, r: p.b.t }),
    asas: p => [rielV('j', 0, p.max, p.paso, 298, CR.y0, CR.h), rielV('r', 0, p.max, p.paso, 322, CR.y0, CR.h)],
    ok: (v, p) => v.j === p.b.t && v.r === p.b.t,
    sol: p => ({ j: p.b.t, r: p.b.t }),
    texto: p => `las dos terminan cerca de ${p.b.t} °C`,
    dib(v, K, p, f) {
      let s = K.l(CR.x0, 28, CR.x0, CR.y0, 'lm') + K.l(CR.x0, CR.y0, 290, CR.y0, 'lm') + K.t(170, 226, 'tiempo', 's tm') + K.t(CR.x0, 20, '°C', 's tm');
      for (let q = 0; q <= p.max; q += 20) s += K.l(CR.x0 - 4, crY(p, q), CR.x0, crY(p, q), 'lm') + K.t(CR.x0 - 7, crY(p, q) + 4, q, 's tm', 'end');
      s += K.f(f, K.pl(crCurva(p, p.a.t, p.b.t), 'lo d') + K.l(CR.x0, crY(p, p.b.t), CR.x1, crY(p, p.b.t), 'lo d'));
      return s + K.pl(crCurva(p, p.a.t, v.j), 'lf gr') + K.pl(crCurva(p, p.b.t, v.r), 'la gr') + K.l(CR.x1, crY(p, v.j), 298, crY(p, v.j), 'lf d') + K.l(CR.x1, crY(p, v.r), 322, crY(p, v.r), 'la d')
        + K.t(58, crY(p, p.a.t) - 7, p.a.et, 's tf', 'start') + K.t(58, crY(p, p.b.t) + 16, p.b.et, 's ta', 'start');
    },
    aviso: (v, p) => (v.j !== v.r ? 'Mientras haya diferencia de temperatura, el calor sigue pasando: al final las dos curvas tienen que encontrarse.' : `El punto medio solo sale con cantidades iguales, y aquí una es enorme: piensa cuánto cambia ${p.b.et} con el calor que recibe.`),
    bien: (v, p) => `${p.a.et[0].toUpperCase() + p.a.et.slice(1)} entrega calor y baja; ${p.b.et} es tan grande que casi no cambia: las dos curvas terminan cerca de ${p.b.t} °C.`,
  });

  // La cadena de contactos: cuatro cuerpos en fila. En cada unión se pone la flecha del calor, o se deja en el centro si no pasa.
  const CC = { jx: i => 87 + i * 80 };
  XG.tacto('particulas-cadena-calor', {
    guia: GUIA('En cada unión, corre la flecha hacia donde pasa el calor; déjala en el centro si no pasa.'),
    pie: 'Pon la flecha del calor en cada unión.', alto: () => 200,
    ini: p => Object.fromEntries(p.c.slice(1).map((_, i) => [`d${i}`, 0])),
    asas: p => p.c.slice(1).map((_, i) => riel(`d${i}`, -1, 1, 1, CC.jx(i) - 20, 40, 132)),
    ok: (v, p) => p.c.slice(1).every((c, i) => v[`d${i}`] === Math.sign(p.c[i].t - c.t)),
    sol: p => Object.fromEntries(p.c.slice(1).map((c, i) => [`d${i}`, Math.sign(p.c[i].t - c.t)])),
    texto: p => p.c.slice(1).map((c, i) => { const d = Math.sign(p.c[i].t - c.t); return d ? `de ${d > 0 ? p.c[i].et : c.et} a ${d > 0 ? c.et : p.c[i].et}` : `entre ${p.c[i].et} y ${c.et} no pasa`; }).join('; '),
    dib(v, K, p, f) {
      let s = K.t(170, 164, 'en el centro: no pasa calor', 's tm');
      p.c.forEach((c, i) => { const x = 12 + i * 80; s += K.r(x, 46, 70, 56, 'fc', 6) + K.t(x + 35, 70, c.et, 's') + K.t(x + 35, 90, `${c.t} °C`, ''); });
      p.c.slice(1).forEach((c, i) => {
        const x = CC.jx(i), d = R(v[`d${i}`]);
        s += (d ? K.ar(x - 17 * d, 28, x + 17 * d, 28, 'lf gr') : K.t(x, 32, '·', 'b tm')) + via(K, x - 20, 40, 132, 2) + K.f(f, marca(K, x, 188, d === Math.sign(p.c[i].t - c.t)));
      });
      return s;
    },
    aviso: () => 'Mira cada pareja que se toca por separado: el calor sale de la que tiene más temperatura, y si están iguales no pasa.',
    bien: (v, p) => `${p.c.slice(1).map((c, i) => { const d = Math.sign(p.c[i].t - c.t); return d ? `de ${d > 0 ? p.c[i].et : c.et} a ${d > 0 ? c.et : p.c[i].et}` : `entre ${p.c[i].et} y ${c.et} no pasa`; }).join('; ')}. El calor nunca sale del más frío.`,
  });

  // Junta los vasos (en movimiento): dos vasos iguales se vacían en una jarra. Se arrastra el termómetro a la temperatura final
  // y, al soltar, las aguas se juntan.
  const JV = { x: 252, y: x => 204 - x * 1.6 };
  XG.suelta('particulas-junta-vasos', {
    guia: GUIA('Arrastra el termómetro hasta donde quedará la mezcla y suelta: los vasos se juntan.'),
    pie: 'Arrastra el termómetro y suelta.', alto: 230, ms: 1700,
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.v, en: x => [JV.x, JV.y(x)], de: (px, py) => (204 - py) / 1.6 }),
    meta: t => (t.a + t.b) / 2,
    falla: (t, x) => (x === t.a + t.b ? 'Las temperaturas no se suman: juntar dos aguas no las pone más calientes que la más caliente.'
      : x >= Math.max(t.a, t.b) || x <= Math.min(t.a, t.b) ? 'La mezcla no puede quedar más caliente que el vaso caliente ni más fría que el frío: uno baja y el otro sube.'
        : 'Son cantidades iguales: lo que baja el vaso caliente es lo mismo que sube el frío.'),
    cuenta: t => `$(${t.a} + ${t.b}) \\div 2 = ${(t.a + t.b) / 2}$ °C`,
    dib(t, x, K, p, f) {
      const m = (t.a + t.b) / 2;
      let s = K.r(16, 28, 62, 66, 'fc', 5) + K.r(18, 30 + 62 * f, 58, 62 * (1 - f), 'fa', 3) + K.t(47, 20, `${t.a} °C`, 's')
        + K.r(16, 128, 62, 66, 'fc', 5) + K.r(18, 130 + 62 * f, 58, 62 * (1 - f), 'ff', 3) + K.t(47, 120, `${t.b} °C`, 's')
        + K.r(110, 50, 96, 130, 'fc', 6) + K.r(112, 178 - 120 * f, 92, 120 * f, 'fg', 4) + agita(K, 112, 178 - 120 * f, 92, 120 * f, f > 0 ? 10 : 0, m, f * 6, 4)
        + viaV(K, JV.x, 204, 160, 10) + K.t(JV.x, 30, `${x} °C`, 'b ta');
      for (let q = 0; q <= 100; q += 20) s += K.t(JV.x + 14, JV.y(q) + 4, q, 's tm', 'start');
      if (f >= 1) s += K.l(JV.x - 14, JV.y(m), JV.x + 14, JV.y(m), 'lo gr') + K.t(158, 42, `quedó a ${m} °C`, `s ${x === m ? 'to' : 'tf'}`);
      return s + (f > 0 ? K.l(JV.x - 10, JV.y(x), JV.x + 10, JV.y(x), 'la gr') : '');
    },
  });

  return { fx, mol, separa };
})();
;
//#archivo js/games/cn-materia.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-materia» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const MATERIA = (() => {
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const azar = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const ARR = [['drag', 'Arrastra las piezas de la escena hasta dejarla como debe quedar.', { tile: '●', slot: 'ahí' }]];
  const LANZA = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  // Asas sobre un riel horizontal o vertical.
  const hAsa = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const vAsa = (k, x, y0, h, min, max, paso) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const riel = (K, x0, w, y, n) => { let s = K.l(x0, y, x0 + w, y, 'lm gr'); for (let i = 0; i <= n; i++) s += K.l(x0 + i / n * w, y - 4, x0 + i / n * w, y + 4, 'lm'); return s; };
  const llama = (K, x, y, e = 1) => K.p([[x - 6 * e, y], [x, y - 15 * e], [x + 6 * e, y]], 'ff');
  const vaso = (K, x, y, w, h, niv, cls = 'ag') => (niv > 0.5 ? K.r(x + 1, y + h - niv, w - 2, niv, cls, 2) : '') + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], 'la');
  const letra = (x, y, s) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="12"/><text x="${r2(x)}" y="${r2(y + 5)}" style="text-anchor:middle">${s}</text></g>`;
  const velo = (K, o, s) => `<g opacity="${K.n(cl(o, 0, 1))}">${s}</g>`;
  // Tabla de solubilidad [[°C, g]] leída a cualquier temperatura (entre dos datos, en línea recta).
  const tabla = (S, T) => {
    if (T <= S[0][0]) return S[0][1];
    for (let i = 1; i < S.length; i++) if (T <= S[i][0]) return r1(lerp(S[i - 1][1], S[i][1], (T - S[i - 1][0]) / (S[i][0] - S[i - 1][0])));
    return S[S.length - 1][1];
  };

  // ══ icf-cn-materia-1 · Estados y propiedades ══

  // Tres frascos en un cuarto frío: con la perilla de cada uno se dejan sus partículas juntas y quietas, juntas pero resbalando
  // o libres. El estado sale de comparar la temperatura del cuarto con la de fusión y la de ebullición de cada sustancia.
  const FE = { X: [58, 168, 278], top: 86, bot: 190 }, FEN = ['sólido', 'líquido', 'gas'], ABC = ['a', 'b', 'c'];
  const feEst = (q, T) => (T < q[1] ? 0 : T < q[2] ? 1 : 2);
  const fePart = (i, j, e, rel) => {
    const a = azar(i * 31 + j), b = azar(i * 17 + j * 7 + 3);
    const S = [(j % 3 - 1) * 10, FE.bot - 8 - Math.floor(j / 3) * 10], L = j < 5 ? [-20 + j * 10, FE.bot - 8] : [-15 + (j - 5) * 10, FE.bot - 17];
    const G = [-20 + a * 40, FE.top + 12 + b * (FE.bot - FE.top - 26)];
    const P = e <= 1 ? [lerp(S[0], L[0], e), lerp(S[1], L[1], e)] : [lerp(L[0], G[0], e - 1), lerp(L[1], G[1], e - 1)];
    const amp = e <= 1 ? lerp(0.7, 2, e) : lerp(2, 6, e - 1);
    return [cl(P[0] + Math.sin(rel * (3 + a * 2) + j) * amp, -22, 20), cl(P[1] + Math.cos(rel * (2.6 + b * 2) + j * 2) * amp * (e > 1 ? 1 : 0.35), FE.top + 6, FE.bot - 5)];
  };
  XG.tacto('materia-frascos-estado', {
    guia: [['drag', 'Sube o baja la perilla de cada frasco: las partículas se sueltan o se juntan.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la perilla de cada frasco.', alto: () => 214, vive: true,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => vAsa(k, FE.X[i] + 40, 172, 64, 0, 2, 1)),
    ok: (v, p) => p.sus.every((q, i) => v[ABC[i]] === feEst(q, p.T)),
    sol: p => Object.fromEntries(p.sus.map((q, i) => [ABC[i], feEst(q, p.T)])),
    texto: p => p.sus.map(q => `${q[0]}: ${FEN[feEst(q, p.T)]}`).join(', '),
    dib(v, K, p, f, mem) {
      const rel = mem.reloj || 0;
      let s = K.r(96, 6, 148, 24, 'fz', 6) + K.t(170, 23, `cuarto frío: ${K.sig(p.T)} °C`, 's tc');
      p.sus.forEach((q, i) => {
        const X = FE.X[i], e = cl(v[ABC[i]], 0, 2), bien = Math.round(e) === feEst(q, p.T);
        s += K.t(X, 48, q[0], 's') + K.t(X, 62, `derrite ${K.sig(q[1])} °C`, 's tm') + K.t(X, 75, `hierve ${K.sig(q[2])} °C`, 's tm');
        s += K.r(X - 28, FE.top, 54, FE.bot - FE.top, f > 0 ? (bien ? 'bien' : 'mal') : 'fc', 8) + K.r(X - 12, FE.top - 6, 22, 7, 'fz', 2);
        for (let j = 0; j < 9; j++) { const [x, y] = fePart(i, j, e, rel); s += K.c(X - 1 + x, y, 4, 'fA sn'); }
        s += K.l(X + 40, 172, X + 40, 108, 'lm') + [0, 1, 2].map(n => K.l(X + 36, 172 - n * 32, X + 44, 172 - n * 32, 'lm')).join('');
        s += K.f(f, K.t(X, 206, FEN[feEst(q, p.T)], bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.sus.findIndex((q, j) => v[ABC[j]] !== feEst(q, p.T)), q = p.sus[Math.max(0, i)];
      return `Revisa el frasco de ${q[0]}: ubica los ${K0(p.T)} °C frente a la temperatura a la que se derrite (${K0(q[1])}) y a la que hierve (${K0(q[2])}).`;
    },
    bien: (v, p) => `A ${K0(p.T)} °C: por debajo de la temperatura a la que se derrite, sólido; entre las dos, líquido; por encima de la que hierve, gas.`,
  });
  function K0(x) { return String(x).replace('-', '−'); }

  // La vela sobre la balanza: se derrite (cambio físico: la cera sigue en el plato) y se quema (cambio químico: se va como gas).
  const velaM = (p, min) => p.m0 - p.quema * min;
  XG.ensayo('materia-vela-balanza', {
    guia: LANZA('Arrastra los minutos que arderá la vela y toca ▶: la balanza muestra lo que queda.'),
    pie: 'Escoge los minutos y enciende la vela.', alto: () => 236, ms: 2600, vive: true,
    lanza: () => [306, 208],
    ini: () => ({ t: 0 }),
    asas: p => [hAsa('t', 40, 216, 208, 0, p.max, 1)],
    logra: (v, p) => Math.abs(velaM(p, v.t) - p.meta) < 1e-6,
    resultado: (v, p) => `Tras ${r1(v.t)} min la balanza marca ${r1(velaM(p, v.t))} g: los ${r1(p.derrite * v.t)} g derretidos siguen en el plato.`,
    sol: p => ({ t: (p.m0 - p.meta) / p.quema }), texto: p => `${(p.m0 - p.meta) / p.quema} minutos`,
    aviso: () => 'La cera derretida sigue siendo cera y sigue en el plato. La balanza solo baja por lo que se quema, que se va al aire como gas.',
    bien: (v, p) => `Solo se van los ${r1(p.m0 - p.meta)} g que se queman: ${r1(p.m0 - p.meta)} ÷ ${p.quema} = ${r1((p.m0 - p.meta) / p.quema)} min. Derretirse es un cambio físico: esa cera sigue ahí.`,
    lee: (v, p) => `$${p.m0} - ${p.quema} \\times ${r1(v.t)} = ${r1(velaM(p, v.t))}$ g`,
    dib(v, K, p, t, mem) {
      const min = v.t * t, m = velaM(p, min), alto = Math.max(8, 84 * (1 - (p.quema + p.derrite) * min / p.m0)), charco = Math.min(46, p.derrite * min * 1.7), rel = mem.reloj || 0;
      let s = K.r(60, 150, 160, 30, 'fz', 6) + K.r(104, 157, 72, 17, 'fc', 3) + K.t(140, 170, `${r1(m).toFixed(1)} g`, 's') + K.r(50, 142, 180, 8, 'fc', 3);
      if (charco > 0.5) s += `<ellipse class="xf fg" cx="140" cy="141" rx="${K.n(14 + charco)}" ry="4"/>`;
      s += K.r(128, 140 - alto, 24, alto, 'fg', 3) + K.l(140, 140 - alto, 140, 134 - alto, 'lm');
      if (t < 1) s += llama(K, 140 + Math.sin(rel * 7) * 1.2, 134 - alto, 0.9);
      if (t > 0) for (let j = 0; j < 4; j++) { const u = (t * 3 + j / 4) % 1; s += velo(K, t < 1 ? 0.55 * (1 - u) : 0.25, K.c(140 + Math.sin(j * 2.1 + u * 5) * 9, 112 - alto - u * 34, 3 + u * 3, 'fM')); }
      s += K.r(236, 40, 98, 86, 'fc', 6) + K.t(285, 58, 'se quema', 's tm') + K.t(285, 73, `${p.quema} g cada minuto`, 's') + K.t(285, 96, 'se derrite', 's tm') + K.t(285, 111, `${p.derrite} g cada minuto`, 's');
      s += riel(K, 40, 216, 208, p.max);
      for (let n = 0; n <= p.max; n += 2) s += K.t(40 + n / p.max * 216, 196, n, 's tm');
      mem.rastros.forEach(q => { s += K.c(40 + q.v.t / p.max * 216, 208, 4, 'fM rastro'); });
      return s + K.t(40, 231, `minutos encendida: ${r1(v.t)}`, 's ta', 'start');
    },
  });

  // La curva de calentamiento: cuatro puntos (cuando empieza y termina de derretirse, cuando rompe a hervir y más tarde).
  const CC = { x0: 46, y0: 196, w: 278, h: 160 };
  const ccX = (p, m) => CC.x0 + m / p.tmax * CC.w, ccY = (p, T) => CC.y0 - (T - p.T0) / 160 * CC.h;
  const CCK = ['a', 'b', 'c', 'd'], CCS = [0, 0, 100, 100];
  XG.tacto('materia-curva-calor', {
    guia: [['drag', 'Sube cada punto hasta la temperatura que marca el termómetro en ese minuto.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los cuatro puntos de la gráfica.', alto: () => 228,
    ini: p => Object.fromEntries(CCK.map(k => [k, p.T0])),
    asas: p => CCK.map((k, i) => ({ k, min: p.T0, max: p.T0 + 160, paso: 10, cara: XG.asa.v, en: v => [ccX(p, p.t[i]), ccY(p, v[k])], de: (x, y) => p.T0 + (CC.y0 - y) / CC.h * 160 })),
    ok: v => CCK.every((k, i) => v[k] === CCS[i]),
    sol: () => Object.fromEntries(CCK.map((k, i) => [k, CCS[i]])),
    texto: p => `0 °C del minuto ${p.t[0]} al ${p.t[1]} y 100 °C del ${p.t[2]} al ${p.t[3]}`,
    dib(v, K, p, f) {
      let s = K.l(CC.x0, CC.y0, CC.x0 + CC.w, CC.y0, 'lm') + K.l(CC.x0, CC.y0, CC.x0, CC.y0 - CC.h, 'lm') + K.t(CC.x0 - 4, 30, '°C', 's tm', 'end');
      [0, 50, 100].forEach(T => { s += K.l(CC.x0, ccY(p, T), CC.x0 + CC.w, ccY(p, T), 'ls') + K.t(CC.x0 - 6, ccY(p, T) + 4, T, 's tm', 'end'); });
      s += K.t(CC.x0 - 6, CC.y0 + 4, K0(p.T0), 's tm', 'end');
      p.t.forEach(m => { s += K.l(ccX(p, m), CC.y0, ccX(p, m), CC.y0 + 5, 'lm') + K.t(ccX(p, m), CC.y0 + 17, m, 's tm'); });
      s += K.t(CC.x0, CC.y0 + 17, 0, 's tm') + K.t(CC.x0 + CC.w / 2 - 30, CC.y0 + 30, 'minutos', 's tm');
      const pts = [[CC.x0, ccY(p, p.T0)], ...CCK.map((k, i) => [ccX(p, p.t[i]), ccY(p, v[k])])];
      s += K.pl(pts, 'la gr');
      const bien = [[CC.x0, ccY(p, p.T0)], ...CCS.map((T, i) => [ccX(p, p.t[i]), ccY(p, T)])];
      s += K.f(f, K.pl(bien, 'lo d') + ['hielo', 'hielo + agua', 'agua', 'agua + vapor'].map((n, i) => K.t((bien[i][0] + bien[i + 1][0]) / 2, 24, n, 's to')).join('')
        + p.t.slice(0, 3).map(m => K.l(ccX(p, m), 30, ccX(p, m), CC.y0, 'ls d')).join(''));
      return s;
    },
    aviso: (v, p) => (v.a !== v.b ? `Del minuto ${p.t[0]} al ${p.t[1]} el hielo se está derritiendo: mientras dura un cambio de estado, la energía no sube la temperatura.`
      : v.c !== v.d ? `Del minuto ${p.t[2]} al ${p.t[3]} el agua ya está hirviendo: mientras hierve, la energía la vuelve vapor y la temperatura no cambia.`
        : v.a !== 0 ? 'El tramo plano del hielo va a una temperatura fija: aquella a la que se derrite. Recuerda cuál es.' : 'El segundo tramo plano va a la temperatura a la que hierve el agua junto al mar. Recuerda cuál es.'),
    bien: () => 'Mientras cambia de estado la temperatura se queda quieta: en 0 °C al derretirse y en 100 °C al hervir, a nivel del mar.',
  });

  // La probeta con tres capas: cada objeto baja hasta encontrar un líquido más denso que él. Solo se dan masa y volumen.
  const FC = { ys: [40, 72, 112, 152, 184], lane: [224, 260, 296] };
  const fcY = k => { const a = cl(k, 0, 4), i = Math.min(3, Math.floor(a)); return lerp(FC.ys[i], FC.ys[i + 1], a - i); };
  const fcK = y => { const ys = FC.ys; if (y <= ys[0]) return 0; for (let i = 0; i < 4; i++) if (y <= ys[i + 1]) return i + (y - ys[i]) / (ys[i + 1] - ys[i]); return 4; };
  const fcNivel = (p, o) => 1 + p.liq.filter(l => l[1] < o[2] / o[3]).length;
  const FCD = ['fuera', 'flota arriba de todo', 'queda entre la primera y la segunda capa', 'queda entre la segunda y la tercera capa', 'se va al fondo'];
  XG.tacto('materia-flota-capas', {
    guia: [['drag', 'Baja cada objeto por la probeta hasta la altura donde se queda quieto.', { tile: 'A', slot: 'ahí' }]],
    pie: 'Arrastra cada objeto dentro de la probeta.', alto: () => 206,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => p.obj.map((o, i) => ({ k: ABC[i], min: 0, max: 4, paso: 1, inv: true, en: v => [FC.lane[i], fcY(v[ABC[i]])], de: (x, y) => fcK(y), cara: (x, y) => letra(x, y, o[0]) })),
    ok: (v, p) => p.obj.every((o, i) => v[ABC[i]] === fcNivel(p, o)),
    sol: p => Object.fromEntries(p.obj.map((o, i) => [ABC[i], fcNivel(p, o)])),
    texto: p => p.obj.map(o => `${o[0]} ${FCD[fcNivel(p, o)]}`).join('; '),
    dib(v, K, p, f) {
      const cls = ['fg', 'ag', 'ff'];
      let s = K.r(202, 56, 118, 138, 'fc', 5) + K.t(196, 62, 'g/cm³', 's tm', 'end');
      p.liq.forEach((l, i) => { s += K.r(203, FC.ys[i + 1], 116, 40, cls[i], 0) + K.t(196, FC.ys[i + 1] + 24, `${l[0]} ${l[1]}`, 's tm', 'end'); });
      p.obj.forEach((o, i) => {
        const y = 78 + i * 44, n = fcNivel(p, o);
        s += K.t(10, y, `${o[0]} · ${o[1]}`, 's', 'start') + K.t(10, y + 14, `${o[2]} g · ${o[3]} cm³`, 's tm', 'start');
        s += K.f(f, K.t(10, y + 28, `${r2(o[2] / o[3])} g/cm³`, 's to', 'start') + K.arc(FC.lane[i], fcY(n), 16, 0, 360, Math.round(v[ABC[i]]) === n ? 'lo' : 'lf'));
        if (f > 0) s += letra(FC.lane[i], fcY(v[ABC[i]]), o[0]);
      });
      return s;
    },
    aviso(v, p) {
      const o = p.obj.find((q, i) => v[ABC[i]] !== fcNivel(p, q)) || p.obj[0];
      return `Revisa el objeto ${o[0]}: no importa qué tan grande o pesado sea. Reparte sus gramos entre sus cm³ y compara ese número con el de cada líquido.`;
    },
    bien: (v, p) => p.obj.map(o => `${o[0]}: ${o[2]} ÷ ${o[3]} = ${r2(o[2] / o[3])} g/cm³, ${FCD[fcNivel(p, o)]}`).join('. ') + '.',
  });

  // La olla en la montaña: la altura cambia la temperatura a la que hierve; la llama solo cambia qué tan pronto hierve.
  const OA = { x0: 40, w: 210, y0: 190, h: 110 };
  const oaXY = (p, h) => [OA.x0 + h / p.max * OA.w, OA.y0 - h / p.max * OA.h], oaTeb = (p, h) => 100 - h / p.cada;
  XG.ensayo('materia-olla-altura', {
    guia: LANZA('Lleva la olla por la ladera, escoge la llama y toca ▶: el termómetro muestra a cuánto hierve.'),
    pie: 'Lleva la olla a una altura, escoge la llama y enciende.', alto: () => 244, ms: 2800,
    lanza: () => [308, 44],
    ini: () => ({ h: 0, ll: 1 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: p.cada, teclaH: true, en: v => oaXY(p, v.h), de: x => (x - OA.x0) / OA.w * p.max }, hAsa('ll', 226, 60, 226, 1, 3, 1)],
    logra: (v, p) => Math.abs(oaTeb(p, v.h) - p.meta) < 1e-6,
    resultado: (v, p) => `A ${Math.round(v.h)} m el agua hirvió a ${r1(oaTeb(p, v.h))} °C y de ahí no pasó, con la llama en ${Math.round(v.ll)}.`,
    sol: p => ({ h: (100 - p.meta) * p.cada, ll: 1 }), texto: p => `a ${(100 - p.meta) * p.cada} m de altura, con cualquier llama`,
    aviso: () => 'Más llama no sube la temperatura a la que hierve el agua: solo la hace hervir antes. Lo que la cambia es la altura: cuenta cuántos grados debe bajar.',
    bien: (v, p) => `De 100 a ${p.meta} °C hay ${100 - p.meta} grados; a ${p.cada} m por grado son ${(100 - p.meta) * p.cada} m. La llama solo decide qué tan pronto hierve.`,
    lee: (v, p) => `$100 - ${Math.round(v.h)} \\div ${p.cada} = ${r1(oaTeb(p, v.h))}$ °C`,
    dib(v, K, p, t, mem) {
      const [x, y] = oaXY(p, v.h), Teb = oaTeb(p, v.h), llega = 1 / (0.8 + v.ll * 0.6), T = t > 0 ? Math.min(Teb, 15 + (Teb - 15) * t / llega) : 15;
      let s = K.p([[10, 200], [OA.x0, OA.y0], [OA.x0 + OA.w, OA.y0 - OA.h], [272, 94], [332, 200]], 'fz');
      for (let h = 0; h <= p.max; h += p.cada * 2) { const [a, b] = oaXY(p, h); s += K.l(a, b, a + 5, b + 7, 'lm') + K.t(a + 8, b + 18, `${h} m`, 's tm', 'start'); }
      mem.rastros.forEach(q => { const [a, b] = oaXY(p, q.v.h); s += K.c(a, b, 4, 'fM rastro'); });
      s += llama(K, x, y - 6, 0.45 + v.ll * 0.2) + K.r(x - 13, y - 32, 26, 15, 'fc', 3) + K.l(x - 16, y - 32, x + 16, y - 32, 'la') + K.t(x, y - 40, `${Math.round(v.h)} m`, 's ta');
      if (t > 0 && T >= Teb - 0.01) for (let j = 0; j < 3; j++) { const u = (t * (2 + v.ll) + j / 3) % 1; s += velo(K, 0.6 * (1 - u), K.c(x - 6 + j * 6, y - 50 - u * 22, 3 + u * 3, 'fM')); }
      s += K.r(14, 10, 108, 46, 'fc', 6) + K.t(68, 27, 'termómetro del agua', 's tm') + K.t(68, 46, `${r1(T)} °C`, t >= 1 ? (Math.abs(Teb - p.meta) < 1e-6 ? 'b to' : 'b tf') : 'b');
      return s + K.t(218, 230, 'llama', 's tm', 'end') + riel(K, 226, 60, 226, 2) + K.t(296, 230, Math.round(v.ll), 's ta', 'start');
    },
  });

  // La botella en el congelador: la masa no cambia, pero el hielo ocupa más (0.92 g por cm³).
  const BC = { y0: 206, h: 160 }, bcY = c => BC.y0 - (c - 250) / 250 * BC.h;
  XG.ensayo('materia-botella-congela', {
    guia: LANZA('Arrastra el nivel del agua de la botella y toca ▶: se congela y se ve cuánto ocupa el hielo.'),
    pie: 'Pon el nivel del agua y congela la botella.', alto: () => 232, ms: 2600,
    lanza: () => [300, 196],
    ini: p => ({ a: p.min }),
    asas: p => [{ k: 'a', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [150, bcY(v.a)], de: (x, y) => 250 + (BC.y0 - y) / BC.h * 250 }],
    logra: (v, p) => Math.abs(v.a / p.d - p.cap) < 0.5,
    resultado(v, p) {
      const h = v.a / p.d;
      return `${r1(v.a)} g de agua dieron ${r1(h)} cm³ de hielo: ${h > p.cap + 0.5 ? 'no cupo y la botella se rajó' : h < p.cap - 0.5 ? `sobraron ${r1(p.cap - h)} cm³` : 'llenó la botella justo'}.`;
    },
    sol: p => ({ a: Math.round(p.cap * p.d) }), texto: p => `${Math.round(p.cap * p.d)} cm³ de agua`,
    aviso: p => 'Al congelarse, el agua conserva sus gramos pero ocupa más espacio. Calcula cuántos gramos de hielo caben en la botella llena: esa es el agua que puedes poner.',
    bien: (v, p) => `La masa no cambia al congelarse: ${p.cap} cm³ de hielo son ${p.cap} × ${p.d} = ${Math.round(p.cap * p.d)} g, que como agua ocupan ${Math.round(p.cap * p.d)} cm³.`,
    lee: (v, p) => `$${r1(v.a)} \\div ${p.d} = ${r1(v.a / p.d)}$ cm³ de hielo`,
    dib(v, K, p, t, mem) {
      const vol = v.a * (1 + (1 / p.d - 1) * t), raja = vol > p.cap + 0.5, top = bcY(Math.min(vol, p.cap));
      let s = K.r(84, 24, 24, 24, 'fc', 3) + K.r(82, 18, 28, 8, 'fz', 2) + K.r(60, 46, 72, 170, t >= 1 ? (raja ? 'mal' : Math.abs(vol - p.cap) < 0.5 ? 'bien' : 'fc') : 'fc', 8);
      s += K.r(61, top, 70, 215 - top, t > 0.4 ? 'cu' : 'ag', 4);
      for (let c = 300; c <= 500; c += 50) s += K.l(60, bcY(c), 69, bcY(c), 'lm') + K.t(54, bcY(c) + 4, c, 's tm', 'end');
      s += K.t(54, 30, 'cm³', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(62, bcY(q.v.a), 130, bcY(q.v.a), 'lm d rastro'); });
      if (raja && t > 0) s += K.pl([[70, 60], [84, 78], [76, 96], [92, 118]], 'lf') + K.pl([[124, 54], [112, 74], [120, 92]], 'lf');
      s += K.r(192, 30, 136, 112, 'fz', 8) + K.t(260, 52, 'CONGELADOR', 's tc') + K.t(260, 78, '−18 °C', 'b tc') + K.t(260, 104, 'agua: 1 g cada cm³', 's tc') + K.t(260, 122, `hielo: ${p.d} g cada cm³`, 's tc');
      return s + K.t(240, 170, t > 0 ? `hielo: ${r1(vol)} cm³` : `agua: ${r1(v.a)} g`, 's', 'middle');
    },
  });

  // En movimiento: la sal sube la densidad del agua hasta igualar la del alimento, que entonces queda a media agua.
  const hsDw = (t, x) => (t.V + x) / t.V;
  XG.suelta('materia-huevo-sal', {
    guia: [['drag', 'Arrastra el salero hasta los gramos de sal y suéltalo: se disuelve y el alimento sube o se queda.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2200, pie: 'Arrastra el salero y suéltalo.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 0, cara: XG.asa.h, en: x => [50 + x / 60 * 240, 208], de: px => (px - 50) / 240 * 60 }),
    meta: t => Math.round(t.V * (t.d - 1)),
    dib(t, x, K, p, f) {
      const dw = hsDw(t, x), igual = Math.abs(dw - t.d) < 1e-9, y = lerp(150, igual ? 108 : dw > t.d ? 66 : 150, f);
      let s = K.r(96, 50, 148, 118, 'fc', 6) + K.r(97, 58, 146, 109, 'ag', 5) + velo(K, Math.min(0.45, x / 130) * f, K.r(97, 58, 146, 109, 'fM', 5));
      s += `<ellipse class="xf fg" cx="170" cy="${K.n(y)}" rx="24" ry="15"/>` + K.t(170, y + 4, t.obj, 's');
      s += K.t(14, 28, `${t.obj}: ${t.d} g/cm³`, 's', 'start') + K.t(326, 28, `agua: ${t.V} cm³`, 's tm', 'end');
      s += riel(K, 50, 240, 208, 12);
      for (let n = 0; n <= 60; n += 10) s += K.t(50 + n * 4, 194, n, 's tm');
      if (f >= 1) s += K.r(252, 86, 84, 40, igual ? 'bien' : 'mal', 6) + K.t(294, 102, 'agua salada', 's') + K.t(294, 118, `${r2(dw)} g/cm³`, 's');
      return s + K.t(170, 233, `sal: ${x} g`, 's ta');
    },
    falla: (t, x) => (hsDw(t, x) < t.d ? `Con ${x} g el agua queda en ${r2(hsDw(t, x))} g/cm³, menos densa que ${t.art} ${t.obj}: sigue en el fondo.`
      : `Con ${x} g el agua queda en ${r2(hsDw(t, x))} g/cm³, más densa que ${t.art} ${t.obj}: sube y flota.`),
    cuenta: t => `$\\dfrac{${t.V} + ${Math.round(t.V * (t.d - 1))}}{${t.V}} = ${t.d}$ g/cm³`,
  });

  // ══ icf-cn-materia-2 · Mezclas y separación ══

  // La lupa de partículas: una sustancia pura, una mezcla homogénea y una heterogénea se distinguen por lo que hay adentro.
  const LM = { X: [58, 170, 282] }, LMN = ['', 'una sola sustancia', 'mezcla homogénea', 'mezcla heterogénea'];
  const lmVista = (K, X, k, i, rel) => {
    if (k < 1) return K.t(X, 147, '?', 'b tm');
    let s = '';
    for (let j = 0; j < 12; j++) {
      const a = azar(j * 5 + 1), b = azar(j * 9 + 4), oro = k === 2 ? j % 3 === 0 : k === 3 && j >= 7, ang = j * 2.4 + a, rad = 8 + ((j * 7) % 5) * 4.4;
      let x = Math.cos(ang) * rad, y = Math.sin(ang) * rad;
      if (k === 3) { x = oro ? (j - 9) * 9 : -22 + (j % 4) * 14 + a * 4; y = oro ? 17 + (j % 2) * 7 : -18 + Math.floor(j / 4) * 12 + b * 3; }
      const m = oro && k === 3 ? 0.3 : 1.6;
      s += K.c(X + x + Math.sin(rel * (2 + a * 2) + j + i) * m, 140 + y + Math.cos(rel * (2.3 + b) + j * 2) * m, oro ? 4.6 : 4, oro ? 'fG sn' : 'fA sn');
    }
    return s;
  };
  XG.tacto('materia-lupa-mezcla', {
    guia: [['drag', 'Desliza el botón de cada lupa para cambiar la vista de partículas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Desliza cada lupa hasta su vista.', alto: () => 238, vive: true,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LM.X[i] - 30 + v[k] * 20, 200], de: x => (x - LM.X[i] + 30) / 20 })),
    ok: (v, p) => p.fr.every((q, i) => v[ABC[i]] === q[1]),
    sol: p => Object.fromEntries(p.fr.map((q, i) => [ABC[i], q[1]])),
    texto: p => p.fr.map(q => `${q[0]}: ${LMN[q[1]]}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.fr.forEach((q, i) => {
        const X = LM.X[i], k = cl(Math.round(v[ABC[i]]), 0, 3), bien = k === q[1];
        s += vaso(K, X - 17, 10, 34, 40, 30) + (q[1] === 3 ? K.r(X - 16, 43, 32, 7, 'fG', 2) : '') + K.t(X, 68, q[0], 's');
        s += K.c(X, 140, 36, 'fc') + lmVista(K, X, k, i, mem.reloj || 0) + K.arc(X, 140, 36, 0, 360, f > 0 ? (bien ? 'lo' : 'lf') : 'la') + K.l(X + 26, 166, X + 40, 180, 'la gr');
        s += riel(K, X - 30, 60, 200, 3) + K.f(f, K.t(X, 230, LMN[q[1]], bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const q = p.fr.find((r, i) => v[ABC[i]] !== r[1]) || p.fr[0];
      return q[1] === 1 ? `En el frasco de ${q[0]} hay una sola sustancia: en su lupa no puede haber partículas de otra clase.`
        : q[1] === 2 ? `Que el frasco de ${q[0]} se vea parejo no lo hace puro: la otra sustancia sigue ahí, repartida por igual entre el agua.`
          : `En el frasco de ${q[0]} los granos no se reparten: quedan juntos, aparte del agua. Por eso a simple vista se distinguen dos partes.`;
    },
    bien: () => 'Pura: un solo tipo de partícula. Homogénea: dos tipos repartidos por igual. Heterogénea: dos tipos, cada uno en su zona.',
  });

  // El embudo de decantación recién agitado: se decide cuántos cm³ dejar salir para que arriba quede solo el menos denso.
  const elV = l => l[2] / l[1];
  XG.tacto('materia-embudo-llave', {
    guia: [['drag', 'Sube la marca hasta los cm³ que vas a dejar salir por la llave.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la marca de lo que dejarás salir.', alto: () => 230,
    ini: () => ({ s: 0 }),
    asas: p => [vAsa('s', 296, 212, 160, 0, p.max, p.paso)],
    ok: (v, p) => Math.abs(v.s - elV(p.abajo)) < 1e-6,
    sol: p => ({ s: Math.round(elV(p.abajo)) }), texto: p => `dejar salir ${Math.round(elV(p.abajo))} cm³`,
    dib(v, K, p, f) {
      const Va = elV(p.abajo), Vo = elV(p.arriba), tot = Va + Vo, e = 110 / tot, posa = Math.min(1, f * 2), sale = v.s * Math.max(0, f * 2 - 1);
      const agua = Math.max(0, Va - sale), aceite = Vo - Math.max(0, sale - Va), cae = Math.min(sale, Va), cae2 = Math.max(0, sale - Va), e2 = 66 / tot;
      let s = K.r(60, 14, 70, 114, 'fc', 10) + K.r(91, 128, 8, 20, 'fc', 1) + K.r(82, 134, 26, 5, 'fz', 2);
      s += K.r(61, 126 - agua * e, 68, agua * e, 'ag', 3) + K.r(61, 126 - (agua + aceite) * e, 68, aceite * e, 'fg', 3);
      s += velo(K, 1 - posa, K.r(61, 16, 68, 110, 'fM', 8)) + (f === 0 ? K.t(95, 74, 'turbio', 's') : '');
      s += vaso(K, 54, 152, 82, 70, 0) + K.r(55, 221 - cae * e2, 80, cae * e2, 'ag', 2) + K.r(55, 221 - (cae + cae2) * e2, 80, cae2 * e2, 'fg', 2);
      [p.arriba, p.abajo].forEach((l, i) => { s += K.t(196, 50 + i * 62, l[0], 's') + K.t(196, 65 + i * 62, `${l[2]} g`, 's tm') + K.t(196, 80 + i * 62, `${l[1]} g/cm³`, 's tm'); });
      s += K.l(296, 212, 296, 52, 'lm') + K.t(276, 36, 'dejar salir', 's tm') + K.t(296, 228, 'cm³', 's tm');
      for (let c = 0; c <= p.max; c += 50) s += K.l(292, 212 - c / p.max * 160, 300, 212 - c / p.max * 160, 'lm') + (c % 100 ? '' : K.t(286, 216 - c / p.max * 160, c, 's tm', 'end'));
      if (f >= 1) s += K.t(200, 186, 'queda en el embudo', 's tm') + K.t(200, 202, `${r1(agua)} de ${p.abajo[0]}`, agua > 0.5 ? 's tf' : 's to') + K.t(200, 216, `${r1(aceite)} de ${p.arriba[0]}`, aceite < Vo - 0.5 ? 's tf' : 's to');
      return s;
    },
    aviso: (v, p) => (v.s < elV(p.abajo) ? `Todavía quedaría ${p.abajo[0]} debajo: sale primero el líquido más denso, y su volumen es su masa entre su densidad.`
      : `Se te iría ${p.arriba[0]} al vaso: solo debe salir el líquido de abajo, el más denso. Su volumen es su masa entre su densidad.`),
    bien: (v, p) => `El más denso (${p.abajo[0]}) queda abajo y sale primero: ${p.abajo[2]} ÷ ${p.abajo[1]} = ${r1(elV(p.abajo))} cm³. Arriba quedan los ${r1(elV(p.arriba))} cm³ de ${p.arriba[0]}.`,
  });

  // Destilar: hierve primero lo que hierve a menor temperatura, y su vapor solo se recoge si el tubo se enfría.
  const dvH = (p, T) => p.liq.filter(l => T >= l[1]);
  const dvTubo = u => (u < 0.2 ? [96, 88 - u * 90] : u < 0.4 ? [96 + (u - 0.2) * 170, 70] : u < 0.9 ? [130 + (u - 0.4) * 240, 70 + (u - 0.4) * 120] : [250, 130 + (u - 0.9) * 200]);
  XG.ensayo('materia-destila-vapor', {
    guia: LANZA('Escoge la temperatura del matraz, abre o cierra el agua fría y toca ▶: se ve qué llega al frasco.'),
    pie: 'Escoge la temperatura y el agua fría, y enciende.', alto: () => 244, ms: 2800,
    lanza: () => [306, 196],
    ini: () => ({ T: 40, f: 0 }),
    asas: () => [vAsa('T', 24, 214, 140, 40, 110, 5), hAsa('f', 176, 40, 50, 0, 1, 1)],
    logra(v, p) { const h = dvH(p, v.T); return Math.round(v.f) === 1 && h.length === 1 && h[0] === p.liq[p.quiere]; },
    resultado(v, p) {
      const h = dvH(p, v.T).map(l => l[0]);
      return !h.length ? `A ${r1(v.T)} °C nada hierve: no sale vapor.` : Math.round(v.f) !== 1 ? `Hirvió ${h.join(' y ')}, pero sin agua fría el vapor se fue al aire.`
        : h.length > 1 ? `Al frasco pasaron ${h.join(' y ')}: salieron revueltos.` : `Al frasco pasó solo ${h[0]}, otra vez líquido.`;
    },
    sol: p => ({ T: Math.ceil((p.liq[0][1] + p.liq[1][1]) / 10) * 5, f: 1 }), texto: p => `entre ${p.liq[0][1]} y ${p.liq[1][1]} °C, con el agua fría abierta`,
    aviso: (v, p) => (Math.round(v.f) !== 1 ? 'Destilar es hervir y además enfriar el vapor para que vuelva a ser líquido: sin agua fría en el tubo, el vapor se pierde.'
      : `Para que salga solo ${p.liq[p.quiere][0]}, el matraz debe estar a una temperatura en la que ya hierva ese líquido y todavía no hiervan los otros.`),
    bien: (v, p) => `Entre ${p.liq[0][1]} y ${p.liq[1][1]} °C solo hierve el ${p.liq[0][0]}; su vapor se enfría en el tubo y cae líquido al frasco. Los demás se quedan en el matraz.`,
    dib(v, K, p, t, mem) {
      const h = dvH(p, v.T), frio = Math.round(v.f) === 1;
      let s = K.l(24, 214, 24, 74, 'lm') + K.t(24, 62, '°C', 's tm');
      for (let T = 40; T <= 110; T += 10) s += K.l(20, 214 - (T - 40) * 2, 28, 214 - (T - 40) * 2, 'lm') + K.t(38, 218 - (T - 40) * 2, T, 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(24, 214 - (q.v.T - 40) * 2, 4, 'fM rastro'); });
      s += K.p([[142, 82], [150, 66], [236, 109], [228, 125]], frio ? 'ag' : 'fc') + K.pl([[96, 122], [96, 70], [130, 70], [250, 130], [250, 152]], 'la gr');
      s += K.c(96, 150, 30, 'fc') + K.sec(96, 150, 29, 180, 360, 'ag') + K.t(96, 146, `${r1(v.T)} °C`, 's') + llama(K, 96, 204, 1) + K.r(84, 204, 24, 6, 'fz', 2);
      s += riel(K, 176, 40, 50, 1) + K.t(196, 32, 'agua fría', 's tm') + K.t(230, 54, frio ? 'abierta' : 'cerrada', 's ta', 'start');
      s += K.t(330, 76, 'hierven a', 's tm', 'end') + p.liq.map((l, i) => K.t(330, 92 + i * 14, `${l[0]}: ${l[1]} °C`, 's', 'end')).join('');
      s += vaso(K, 228, 152, 44, 58, t > 0 && h.length && frio ? 40 * t : 0, h.length > 1 ? 'fM' : 'fg');
      if (t > 0 && h.length) {
        for (let j = 0; j < 4; j++) { const u = (t * 4 + j / 4) % 1; s += K.c(84 + j * 8, 170 - u * 18, 2.5, 'fc'); }
        for (let j = 0; j < 3; j++) { const u = (t * 3 + j / 3) % 1; if (frio || u < 0.45) { const [x, y] = dvTubo(u); s += K.c(x, y, 3.5, u > 0.5 ? 'fg' : 'fM sn'); } }
        if (!frio) for (let j = 0; j < 3; j++) { const u = (t * 3 + j / 3) % 1; s += velo(K, 0.6 * (1 - u), K.c(250 + Math.sin(j + u * 4) * 10, 146 - u * 30, 4 + u * 4, 'fM')); }
      }
      if (t >= 1) s += K.t(250, 230, h.length && frio ? h.map(l => l[0]).join(' + ') : 'vacío', 's');
      return s;
    },
  });

  // El filtro: en el papel quedan los granos; lo disuelto pasa con el agua. Y entre los dos está toda la masa.
  XG.tacto('materia-filtro-pasa', {
    guia: [['drag', 'Sube las dos barras: los gramos que quedan en el papel y los que llegan al vaso.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las dos barras.', alto: () => 230,
    ini: () => ({ r: 0, v: 100 }),
    asas: () => [vAsa('r', 190, 200, 130, 0, 60, 10), vAsa('v', 280, 200, 130, 100, 200, 10)],
    ok: (v, p) => v.r === p.arena && v.v === p.agua + p.azucar,
    sol: p => ({ r: p.arena, v: p.agua + p.azucar }), texto: p => `${p.arena} g en el papel y ${p.agua + p.azucar} g en el vaso`,
    dib(v, K, p, f) {
      const yr = 200 - v.r / 60 * 130, yv = 200 - (v.v - 100) / 100 * 130;
      let s = K.t(80, 24, 'agua + azúcar + arena', 's tm') + K.p([[40, 40], [120, 40], [86, 94], [74, 94]], 'fc') + K.r(76, 94, 8, 24, 'fc', 1);
      s += velo(K, 1 - f, K.p([[48, 46], [112, 46], [84, 90], [76, 90]], 'fM')) + vaso(K, 44, 128, 72, 76, 30 + 24 * f);
      s += K.f(f, [0, 1, 2, 3, 4, 5].map(j => K.c(64 + j * 6.4, 62 + (j % 2) * 9 + (j === 2 || j === 3 ? 12 : 0), 3.4, 'fG sn')).join('') + [0, 1, 2, 3, 4].map(j => K.c(56 + j * 12, 186 - (j % 3) * 9, 1.6, 'fF sn')).join('')
        + K.t(126, 70, 'arena', 's to', 'start') + K.t(122, 168, 'agua y', 's to', 'start') + K.t(122, 182, 'azúcar', 's to', 'start'));
      s += K.l(168, 200, 304, 200, 'lm') + K.r(176, yr, 28, 200 - yr, f >= 1 ? (v.r === p.arena ? 'bien' : 'mal') : 'fg', 2) + K.r(266, yv, 28, 200 - yv, f >= 1 ? (v.v === p.agua + p.azucar ? 'bien' : 'mal') : 'ag', 2);
      return s + K.t(190, 218, 'en el papel', 's tm') + K.t(280, 218, 'en el vaso', 's tm') + K.t(190, yr - 19, `${r1(v.r)} g`, 's') + K.t(280, yv - 19, `${r1(v.v)} g`, 's');
    },
    aviso: (v, p) => (v.r !== p.arena ? 'El papel detiene granos, no lo que está disuelto: piensa qué sustancias pasan por sus huecos junto con el agua.'
      : 'Nada se pierde al filtrar: todo lo que no quedó en el papel llegó al vaso, también lo que va disuelto en el agua.'),
    bien: (v, p) => `En el papel, solo la arena: ${p.arena} g. Al vaso pasan el agua y el azúcar disuelta: ${p.agua} + ${p.azucar} = ${p.agua + p.azucar} g. Entre los dos está toda la mezcla.`,
  });

  // La cadena de separación: tres pasos, cuatro aparatos posibles. La corrida muestra qué sale de cada paso.
  const CSM = ['imán', 'filtro', 'olla abierta', 'destilador'], CSL = ['I', 'F', 'O', 'D'], CSX = [62, 150, 238];
  const csCorre = v => {
    let lote = ['hierro', 'arena', 'sal', 'agua'];
    const puros = [], pasos = [];
    ABC.forEach(k => {
      const m = cl(Math.round(v[k]), 0, 3);
      if (m < 2) {
        const sale = lote.filter(q => q === 'hierro' || (m === 1 && q === 'arena' && lote.includes('agua')) || (m === 1 && q === 'hierro'));
        const fuera = m === 0 ? lote.filter(q => q === 'hierro') : (lote.includes('agua') ? sale : []);
        if (fuera.length === 1) puros.push(fuera[0]);
        lote = lote.filter(q => !fuera.includes(q));
        return pasos.push({ m, a: fuera.length ? fuera.join(' + ') : 'no sale nada', b: '' });
      }
      if (!lote.includes('agua')) return pasos.push({ m, a: 'no sale nada', b: '' });
      const resto = lote.filter(q => q !== 'agua');
      if (m === 3) puros.push('agua');
      if (resto.length === 1) puros.push(resto[0]);
      lote = [];
      pasos.push({ m, a: (m === 3 ? 'agua recogida' : 'el agua se va') + (resto.length ? ', queda' : ''), b: resto.join(', ') });
    });
    return { puros, pasos, lote };
  };
  const csAparato = (K, m, x, y) => (m === 0 ? K.arc(x, y, 14, 0, 180, 'lf gr') + K.l(x - 14, y, x - 14, y + 16, 'lf gr') + K.l(x + 14, y, x + 14, y + 16, 'lf gr') + K.r(x - 18, y + 16, 8, 6, 'fz', 1) + K.r(x + 10, y + 16, 8, 6, 'fz', 1)
    : m === 1 ? K.p([[x - 20, y - 14], [x + 20, y - 14], [x + 3, y + 8], [x - 3, y + 8]], 'fc') + K.l(x, y + 8, x, y + 16, 'la') + vaso(K, x - 12, y + 12, 24, 14, 6)
      : m === 2 ? K.r(x - 16, y - 6, 32, 18, 'fz', 3) + llama(K, x, y + 26, 0.8) + K.pl([[x - 6, y - 10], [x - 9, y - 16], [x - 5, y - 22]], 'lm') + K.pl([[x + 6, y - 10], [x + 3, y - 16], [x + 7, y - 22]], 'lm')
        : K.c(x - 10, y + 2, 11, 'fc') + K.pl([[x - 10, y - 9], [x - 10, y - 18], [x + 4, y - 18], [x + 16, y - 2], [x + 16, y + 6]], 'la') + vaso(K, x + 9, y + 4, 14, 12, 5) + llama(K, x - 10, y + 26, 0.7));
  XG.ensayo('materia-cadena-separa', {
    guia: LANZA('Sube o baja el botón de cada paso para cambiar su aparato y toca ▶: la mezcla recorre la cadena.'),
    pie: 'Escoge el aparato de cada paso y pon a andar la cadena.', alto: () => 250, ms: 3200,
    lanza: () => [310, 96],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => ({ k, min: 0, max: 3, paso: 1, inv: true, cara: XG.asa.v, en: v => [CSX[i], 150 + v[k] * 16], de: (x, y) => (y - 150) / 16 })),
    logra: v => csCorre(v).puros.length === 4,
    resultado(v) {
      const c = csCorre(v), falta = ['hierro', 'arena', 'sal', 'agua'].filter(q => !c.puros.includes(q));
      return `Por separado salió: ${c.puros.join(', ') || 'nada'}.${falta.length ? ` Sin recuperar: ${falta.join(', ')}.` : ''}`;
    },
    sol: () => ({ a: 0, b: 1, c: 3 }), texto: () => 'imán, filtro y destilador, en ese orden',
    aviso(v) {
      const m = ABC.map(k => Math.round(v[k]));
      return m.includes(2) ? 'A olla abierta el vapor se va al aire: así el agua no se recupera. Hace falta enfriar ese vapor y recogerlo.'
        : m.indexOf(1) > -1 && (m.indexOf(0) < 0 || m.indexOf(1) < m.indexOf(0)) ? 'El filtro detiene juntos los granos de hierro y de arena: saca antes lo que tiene una propiedad que la arena no tiene.'
          : m.indexOf(3) > -1 && m.indexOf(3) < 2 ? 'Si quitas el agua antes de tiempo, la sal queda revuelta con lo demás. Lo disuelto se deja para el final.'
            : 'Cada paso debe aprovechar una diferencia: lo que un imán atrae, el tamaño de los granos y, de último, lo que está disuelto.';
    },
    bien: () => 'Imán: sale el hierro. Filtro: la arena queda en el papel. Destilador: el agua se evapora, se enfría y se recoge, y la sal queda. Lo disuelto va de último.',
    dib(v, K, p, t, mem) {
      const c = csCorre(v), act = t > 0 && t < 1 ? Math.min(2, Math.floor(t * 3)) : -1;
      let s = K.t(150, 18, 'balde: hierro + arena + sal disuelta + agua', 's tm');
      ABC.forEach((k, i) => {
        const X = CSX[i], m = cl(Math.round(v[k]), 0, 3), ya = t > (i + 0.7) / 3;
        s += K.r(X - 38, 34, 76, 100, act === i ? 'fa' : 'fc', 8) + K.t(X, 50, `paso ${i + 1}`, 's tm') + csAparato(K, m, X, 80) + K.t(X, 126, CSM[m], 's');
        s += K.l(X, 150, X, 198, 'lm') + [0, 1, 2, 3].map(n => K.l(X - 4, 150 + n * 16, X + 4, 150 + n * 16, 'lm')).join('');
        if (i < 2) s += K.ar(X + 40, 84, X + 48, 84, 'lm');
        if (ya) s += K.t(X, 222, c.pasos[i].a, 's') + K.t(X, 238, c.pasos[i].b, 's tm');
      });
      mem.rastros.forEach((q, j) => { s += K.t(310, 150 + j * 14, ABC.map(k => CSL[cl(Math.round(q.v[k]), 0, 3)]).join('·'), 's tm rastro'); });
      if (t >= 1) s += K.r(286, 196, 48, 22, c.puros.length === 4 ? 'bien' : 'mal', 5) + K.t(310, 211, `${c.puros.length} de 4`, 's');
      return s;
    },
  });

  // La torre de tamices: cada malla detiene lo que es más ancho que sus huecos.
  const ttOp = (p, k) => p.op[cl(Math.round(k), 0, p.op.length - 1)];
  const ttPiso = (p, v, g) => (g[1] > ttOp(p, v.a) ? 0 : g[1] > ttOp(p, v.b) ? 1 : 2);
  const ttQueda = (p, v) => [0, 1, 2].map(n => p.gr.filter(g => ttPiso(p, v, g) === n).map(g => g[0]));
  XG.ensayo('materia-tamices-torre', {
    guia: LANZA('Desliza el hueco de cada malla y toca ▶: la torre se sacude y cada grano cae hasta donde puede.'),
    pie: 'Escoge el hueco de las dos mallas y sacude la torre.', alto: () => 236, ms: 2400,
    lanza: () => [300, 200],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [hAsa('a', 204, 100, 84, 0, p.op.length - 1, 1), hAsa('b', 204, 100, 140, 0, p.op.length - 1, 1)],
    logra: (v, p) => ttQueda(p, v).every(q => q.length === 1),
    resultado(v, p) { const q = ttQueda(p, v).map(r => r.join(' y ') || 'nada'); return `Arriba: ${q[0]}. En medio: ${q[1]}. En la bandeja: ${q[2]}.`; },
    sol: p => ({ a: p.op.findIndex(o => o > p.gr[1][1] && o < p.gr[0][1]), b: p.op.findIndex(o => o > p.gr[2][1] && o < p.gr[1][1]) }),
    texto: p => `arriba, huecos entre ${p.gr[1][1]} y ${p.gr[0][1]} mm; abajo, entre ${p.gr[2][1]} y ${p.gr[1][1]} mm`,
    aviso: () => 'Cada malla detiene los granos más anchos que sus huecos y deja pasar los demás. Arriba debe quedarse solo el más grande; en medio, solo el mediano.',
    bien: (v, p) => `Arriba, huecos entre ${p.gr[1][1]} y ${p.gr[0][1]} mm: solo se queda el ${p.gr[0][0]}. Abajo, entre ${p.gr[2][1]} y ${p.gr[1][1]} mm: se queda el ${p.gr[1][0]} y pasa la ${p.gr[2][0]}.`,
    dib(v, K, p, t, mem) {
      const ys = [72, 128, 184], rad = [5, 2.6, 1.5], cls = ['fv', 'fc', 'fG sn'], tiembla = t > 0 && t < 1 ? Math.sin(t * 60) * 2 : 0;
      let s = K.t(170, 18, p.gr.map(g => `${g[0]} ${g[1]} mm`).join(' · '), 's tm') + `<g transform="translate(${K.n(tiembla)} 0)">` + K.l(70, 56, 70, 196, 'lm') + K.l(170, 56, 170, 196, 'lm');
      [v.a, v.b].forEach((k, i) => { const sp = 3 + ttOp(p, k) * 2.2, y = 80 + i * 56; s += K.l(70, y, 170, y, 'la'); for (let x = 72; x < 170; x += sp) s += K.l(x, y - 3, x, y + 3, 'lm'); });
      s += K.r(64, 192, 112, 8, 'fz', 3);
      p.gr.forEach((g, i) => {
        const fin = ys[ttPiso(p, v, g)];
        for (let j = 0; j < 6; j++) s += K.c(82 + j * 15 + i * 4, lerp(72 - i * 5, fin, Math.min(1, t * 1.5)) - rad[i] - (j % 2) * (i ? 3 : 0), rad[i], cls[i]);
      });
      s += '</g>' + K.t(254, 60, `malla de arriba: ${ttOp(p, v.a)} mm`, 's') + riel(K, 204, 100, 84, p.op.length - 1) + K.t(254, 116, `malla de abajo: ${ttOp(p, v.b)} mm`, 's') + riel(K, 204, 100, 140, p.op.length - 1);
      mem.rastros.forEach((q, j) => { s += K.t(204, 176 + j * 14, `${ttOp(p, q.v.a)} y ${ttOp(p, q.v.b)} mm`, 's tm rastro', 'start'); });
      return s + K.t(120, 222, 'bandeja', 's tm');
    },
  });

  // En movimiento: el sol evapora el agua de la bandeja y la sal queda toda.
  const ssMeta = t => Math.round(t.agua != null ? t.M - t.agua : t.M * t.pc / 100);
  XG.suelta('materia-salina-sol', {
    guia: [['drag', 'Arrastra tu apuesta de sal y suéltala: el sol seca la bandeja y se ve cuánta quedó.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2400, pie: 'Arrastra tu apuesta y suéltala.',
    asa: () => ({ min: 0, max: 60, paso: 5, ini: 0, cara: XG.asa.h, en: x => [50 + x * 4, 208], de: px => (px - 50) / 4 }),
    meta: t => ssMeta(t),
    dib(t, x, K, p, f) {
      const m = ssMeta(t), agua = 30 * (1 - f), sal = m / 60 * 22 * f;
      let s = K.c(292, 40, 17, 'fG') + [0, 1, 2, 3, 4, 5, 6, 7].map(j => { const a = j * Math.PI / 4; return K.l(292 + Math.cos(a) * 22, 40 + Math.sin(a) * 22, 292 + Math.cos(a) * 28, 40 + Math.sin(a) * 28, 'lg'); }).join('');
      s += K.t(14, 26, `bandeja: ${t.M} g de disolución`, 's', 'start') + K.t(14, 42, t.agua != null ? `hecha con ${t.agua} g de agua` : `${t.pc} % es sal`, 's tm', 'start');
      s += K.r(58, 122, 184, 42, 'fc', 4) + K.r(60, 162 - sal - agua, 180, agua, 'ag', 2) + K.r(60, 162 - sal, 180, sal, 'fz', 2);
      if (f > 0 && f < 1) for (let j = 0; j < 4; j++) { const u = (f * 3 + j / 4) % 1; s += velo(K, 0.7 * (1 - u), K.ar(84 + j * 44, 116 - u * 20, 84 + j * 44, 100 - u * 20, 'lm')); }
      if (f >= 1) s += K.r(100, 76, 140, 26, x === m ? 'bien' : 'mal', 6) + K.t(170, 93, `quedaron ${m} g de sal`, 's');
      s += riel(K, 50, 240, 208, 12);
      for (let n = 0; n <= 60; n += 10) s += K.t(50 + n * 4, 194, n, 's tm');
      return s + K.t(170, 233, `tu apuesta: ${x} g de sal`, 's ta');
    },
    falla: (t, x) => `Apostaste ${x} g y quedaron ${ssMeta(t)} g: ${t.agua != null ? 'la sal es lo que le falta al agua para completar toda la disolución' : 'el porcentaje se saca sobre toda la disolución, y la sal no se evapora'}.`,
    cuenta: t => (t.agua != null ? `$${t.M} - ${t.agua} = ${ssMeta(t)}$ g de sal` : `$${t.M} \\times ${t.pc / 100} = ${ssMeta(t)}$ g de sal`),
  });

  // ══ icf-cn-materia-3 · Solubilidad ══

  // Tres vasos con 100 g de agua a distinta temperatura: insaturado a la mitad, saturado justo y saturado con sobrante.
  const VS = { X: [54, 164, 274] }, VSP = { mitad: 'la mitad del máximo', justa: 'saturado justo', fondo: 'saturado y con fondo' };
  const vsMeta = (p, i) => (p.pide[i] === 'mitad' ? p.S[i][1] / 2 : p.pide[i] === 'justa' ? p.S[i][1] : p.S[i][1] + p.fondo);
  XG.tacto('materia-vaso-saturado', {
    guia: [['drag', 'Sube el botón de cada vaso hasta los gramos de polvo que le vas a echar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los gramos que echas a cada vaso.', alto: () => 236,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: () => ABC.map((k, i) => vAsa(k, VS.X[i] + 44, 192, 96, 0, 60, 5)),
    ok: (v, p) => ABC.every((k, i) => v[k] === vsMeta(p, i)),
    sol: p => Object.fromEntries(ABC.map((k, i) => [k, vsMeta(p, i)])),
    texto: p => ABC.map((k, i) => `${vsMeta(p, i)} g a ${p.S[i][0]} °C`).join(', '),
    dib(v, K, p, f) {
      let s = '';
      ABC.forEach((k, i) => {
        const X = VS.X[i], g = v[k], cabe = p.S[i][1], fondo = Math.max(0, g - cabe), bien = g === vsMeta(p, i);
        s += K.t(X, 18, `${p.S[i][0]} °C`, 's') + K.t(X, 33, `caben ${cabe} g`, 's tm') + K.t(X, 56, `echas ${r1(g)} g`, 's ta');
        s += K.p([[X - 3 - g / 6, 88], [X + 3 + g / 6, 88], [X, 86 - g / 4]], 'fA') + vaso(K, X - 28, 96, 56, 96, 72);
        s += velo(K, f * Math.min(g, cabe) / 60 * 0.7, K.r(X - 27, 120, 54, 71, 'fA sn', 2)) + K.f(f, K.r(X - 27, 191 - fondo * 1.2, 54, fondo * 1.2, 'fA', 1));
        s += K.l(X + 44, 192, X + 44, 96, 'lm') + [0, 20, 40, 60].map(n => K.l(X + 40, 192 - n * 1.6, X + 48, 192 - n * 1.6, 'lm')).join('');
        s += K.t(X, 212, VSP[p.pide[i]], 's tm') + K.f(f, K.t(X, 228, `al fondo: ${r1(fondo)} g`, bien ? 's to' : 's tf'));
      });
      return s;
    },
    aviso(v, p) {
      const i = Math.max(0, ABC.findIndex((k, j) => v[k] !== vsMeta(p, j)));
      return p.pide[i] === 'mitad' ? `El vaso de ${p.S[i][0]} °C: mira cuánto le cabe a esa temperatura y pon la mitad. Así queda insaturado: todavía admite más.`
        : p.pide[i] === 'justa' ? `El vaso de ${p.S[i][0]} °C: saturado justo es tener disuelto exactamente el máximo de esa temperatura, sin que sobre nada.`
          : `El vaso de ${p.S[i][0]} °C: se disuelve hasta el máximo y lo demás se va al fondo. Echa el máximo y, además, lo que debe sobrar.`;
    },
    bien: (v, p) => ABC.map((k, i) => `A ${p.S[i][0]} °C caben ${p.S[i][1]} g: ${p.pide[i] === 'mitad' ? `la mitad son ${vsMeta(p, i)}` : p.pide[i] === 'justa' ? `saturado justo con ${vsMeta(p, i)}` : `con ${vsMeta(p, i)} sobran ${p.fondo}`}`).join('. ') + '.',
  });

  // Agitar o calentar: agitar solo apura; para que quepa más (sin agregar agua) hay que calentar.
  const acMin = p => { for (let T = 20; T <= 80; T += 10) if (tabla(p.S, T) >= p.echa) return T; return 80; };
  XG.ensayo('materia-agita-calienta', {
    guia: LANZA('Desliza el agitador y la temperatura de la plancha y toca ▶: se ve cuánto polvo queda en el fondo.'),
    pie: 'Escoge cuánto agitar y cuánto calentar, y enciende.', alto: () => 240, ms: 2800, vive: true,
    lanza: () => [312, 152],
    ini: () => ({ rpm: 0, T: 20 }),
    asas: () => [hAsa('rpm', 52, 96, 212, 0, 3, 1), hAsa('T', 190, 108, 212, 20, 80, 10)],
    logra: (v, p) => v.T === acMin(p),
    resultado(v, p) {
      const S = tabla(p.S, v.T);
      return S < p.echa ? `A ${r1(v.T)} °C caben ${S} g: quedan ${r1(p.echa - S)} g en el fondo${v.rpm > 0 ? ', por más que agites' : ''}.`
        : v.T > acMin(p) ? `Se disolvió todo, pero a ${r1(v.T)} °C calentaste más de lo necesario.` : `A ${r1(v.T)} °C caben ${S} g: se disolvieron los ${p.echa} g.`;
    },
    sol: p => ({ rpm: 0, T: acMin(p) }), texto: p => `calentar hasta ${acMin(p)} °C; agitar no cambia cuánto cabe`,
    aviso: p => 'Agitar solo apura: no cambia cuánto cabe. Busca en la tabla la primera temperatura en la que cabe todo el polvo que echaste.',
    bien: (v, p) => `A ${acMin(p)} °C caben ${tabla(p.S, acMin(p))} g, más que los ${p.echa} g: se disuelve todo. Agitar solo hace que pase más rápido.`,
    dib(v, K, p, t, mem) {
      const T = lerp(20, v.T, Math.min(1, t * 1.5)), ini = Math.max(0, p.echa - tabla(p.S, 20)), fin = Math.max(0, p.echa - tabla(p.S, v.T)), sed = lerp(ini, fin, Math.min(1, t * (1 + v.rpm))), ang = (mem.reloj || 0) * v.rpm * 3 + t * v.rpm * 30;
      let s = K.r(40, 172, 140, 20, 'fz', 4) + vaso(K, 60, 60, 100, 112, 84) + K.r(61, 171 - sed * 0.7, 98, sed * 0.7, 'fM', 1);
      s += K.l(110 - Math.cos(ang) * 14, 166, 110 + Math.cos(ang) * 14, 166, 'la gr') + K.t(110, 50, `${r1(T)} °C`, 's ta');
      s += K.t(264, 26, 'caben en 100 g de agua', 's tm') + p.S.map((q, i) => K.t(264, 46 + i * 16, `${q[0]} °C: ${q[1]} g`, 's')).join('');
      if (t >= 1) s += K.r(64, 100, 92, 24, fin > 0 ? 'mal' : v.T === acMin(p) ? 'bien' : 'fc', 5) + K.t(110, 116, fin > 0 ? `fondo: ${r1(fin)} g` : 'todo disuelto', 's');
      s += riel(K, 52, 96, 212, 3) + K.t(100, 236, `agitar: ${Math.round(v.rpm)}`, 's tm') + riel(K, 190, 108, 212, 6) + K.t(244, 236, `calentar hasta ${r1(v.T)} °C`, 's tm');
      mem.rastros.forEach(q => { s += K.c(190 + (q.v.T - 20) / 60 * 108, 212, 4, 'fM rastro'); });
      return s;
    },
  });

  // Sólido y gas al calentar: los dos cambian, pero hacia lados contrarios.
  const grY = (x, max) => 200 - x / max * 150;
  XG.tacto('materia-gas-reves', {
    guia: [['drag', 'Sube o baja la punta de cada barra hasta donde queda al calentar el agua.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de las dos barras.', alto: () => 232, vive: true,
    ini: p => ({ s: p.sol[1], g: p.gas[1] }),
    asas: () => [vAsa('s', 126, 200, 150, 0, 60, 5), vAsa('g', 296, 200, 150, 0, 15, 1)],
    ok: (v, p) => v.s === p.sol[1] + p.sol[2] && v.g === p.gas[1] - p.gas[2],
    sol: p => ({ s: p.sol[1] + p.sol[2], g: p.gas[1] - p.gas[2] }), texto: p => `${p.sol[1] + p.sol[2]} g del sólido y ${p.gas[1] - p.gas[2]} mg del gas`,
    dib(v, K, p, f, mem) {
      const rel = mem.reloj || 0, ys = grY(v.s, 60), yg = grY(v.g, 15), s0 = grY(p.sol[1], 60), g0 = grY(p.gas[1], 15);
      let s = K.t(70, 16, p.sol[0], 's') + K.t(70, 30, 'sólido · en 100 g de agua', 's tm') + K.t(240, 16, p.gas[0], 's') + K.t(240, 30, 'gas · en 1 L de agua', 's tm');
      s += vaso(K, 14, 96, 66, 104, 80) + K.t(47, 86, '60 °C', 's tf') + [0, 1, 2, 3].map(j => K.r(22 + j * 13, 190 - (j % 2) * 5, 9, 9, 'fA', 1)).join('');
      s += vaso(K, 184, 96, 66, 104, 80) + K.t(217, 86, '60 °C', 's tf');
      for (let j = 0; j < 5; j++) { const u = (rel * 0.35 + j / 5) % 1; s += velo(K, 1 - u, K.c(194 + j * 11, 194 - u * 74, 2.4, 'fc')); }
      s += K.l(106, 200, 146, 200, 'lm') + K.r(114, ys, 24, 200 - ys, f >= 1 ? (v.s === p.sol[1] + p.sol[2] ? 'bien' : 'mal') : 'fa', 2) + K.l(108, s0, 144, s0, 'lm d') + K.t(104, s0 + 4, '20 °C', 's tm', 'end') + K.t(126, ys - 19, `${r1(v.s)} g`, 's');
      s += K.l(276, 200, 316, 200, 'lm') + K.r(284, yg, 24, 200 - yg, f >= 1 ? (v.g === p.gas[1] - p.gas[2] ? 'bien' : 'mal') : 'fg', 2) + K.l(278, g0, 314, g0, 'lm d') + K.t(274, g0 + 4, '20 °C', 's tm', 'end') + K.t(296, yg - 19, `${r1(v.g)} mg`, 's');
      return s + K.f(f, K.t(70, 224, 'caliente cabe más', 's to') + K.t(240, 224, 'caliente cabe menos', 's to'));
    },
    aviso: (v, p) => (v.g >= p.gas[1] ? 'Con los gases pasa al revés que con casi todos los sólidos: piensa en lo que hace el gas de una gaseosa cuando se entibia.'
      : v.s <= p.sol[1] ? 'En casi todos los sólidos, calentar el agua hace que quepa más, no menos.' : 'Vas hacia el lado correcto en las dos: ahora usa justo los cambios que da el enunciado, sumando en una y restando en la otra.'),
    bien: (v, p) => `Al sólido le cabe más en caliente: ${p.sol[1]} + ${p.sol[2]} = ${p.sol[1] + p.sol[2]} g. Al gas, menos: ${p.gas[1]} − ${p.gas[2]} = ${p.gas[1] - p.gas[2]} mg; el resto se escapa.`,
  });

  // La curva de solubilidad a partir de lo que quedó en el fondo: lo que cupo es lo echado menos lo que sobró.
  const CS = { x0: 52, y0: 186, w: 262, h: 150 };
  const csX = T => CS.x0 + (T - 10) / 80 * CS.w, csY = g => CS.y0 - g / 70 * CS.h;
  XG.tacto('materia-curva-solub', {
    guia: [['drag', 'Sube cada punto hasta los gramos que se disolvieron a esa temperatura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los cuatro puntos de la curva.', alto: () => 226,
    ini: () => Object.fromEntries(CCK.map(k => [k, 0])),
    asas: p => CCK.map((k, i) => ({ k, min: 0, max: 70, paso: 5, cara: XG.asa.v, en: v => [csX(p.T[i]), csY(v[k])], de: (x, y) => (CS.y0 - y) / CS.h * 70 })),
    ok: (v, p) => CCK.every((k, i) => v[k] === p.echa - p.fondo[i]),
    sol: p => Object.fromEntries(CCK.map((k, i) => [k, p.echa - p.fondo[i]])),
    texto: p => p.T.map((T, i) => `${p.echa - p.fondo[i]} g a ${T} °C`).join(', '),
    dib(v, K, p, f) {
      let s = K.l(CS.x0, CS.y0, CS.x0 + CS.w, CS.y0, 'lm') + K.l(CS.x0, CS.y0, CS.x0, CS.y0 - CS.h, 'lm') + K.t(CS.x0 + 6, 28, 'gramos disueltos en 100 g de agua', 's tm', 'start');
      for (let g = 10; g <= 70; g += 10) s += K.l(CS.x0, csY(g), CS.x0 + CS.w, csY(g), 'ls') + (g % 20 ? '' : K.t(CS.x0 - 6, csY(g) + 4, g, 's tm', 'end'));
      p.T.forEach((T, i) => { s += K.l(csX(T), CS.y0, csX(T), CS.y0 + 5, 'lm') + K.t(csX(T), CS.y0 + 18, `${T} °C`, 's') + K.t(csX(T), CS.y0 + 33, `fondo ${p.fondo[i]} g`, 's tm'); });
      s += K.pl(CCK.map((k, i) => [csX(p.T[i]), csY(v[k])]), 'la gr');
      return s + K.f(f, K.pl(p.T.map((T, i) => [csX(T), csY(p.echa - p.fondo[i])]), 'lo d') + K.t(250, 172, 'aquí se disuelve todo', 's to') + K.t(124, 52, 'aquí sobra: va al fondo', 's to'));
    },
    aviso: (v, p) => (CCK.every((k, i) => v[k] === p.fondo[i]) ? 'Pusiste lo que quedó en el fondo. La solubilidad es lo otro: lo que sí alcanzó a disolverse de todo lo que se echó.'
      : `De los ${p.echa} g que se echaron cada vez, lo que no está en el fondo fue lo que cupo disuelto. Revisa esa resta en cada temperatura.`),
    bien: (v, p) => `Lo disuelto es lo echado menos el fondo: ${p.fondo.map(x => `${p.echa} − ${x} = ${p.echa - x}`).join(', ')}. La curva sube: en caliente cabe más.`,
  });

  // Enfriar para cristalizar: los cristales son la diferencia entre lo que cabía en caliente y lo que cabe en frío, por el agua.
  const EC = { x0: 36, y0: 150, w: 120, h: 110 };
  const ecX = T => EC.x0 + (T - 20) / 60 * EC.w, ecY = g => EC.y0 - (g - 30) / 40 * EC.h;
  const ecCris = (p, agua, T) => Math.max(0, agua / 100 * (tabla(p.S, 80) - tabla(p.S, T)));
  const ecSol = p => {
    for (let a = 50; a <= 300; a += 50) for (let T = 20; T <= 80; T += 20) if (Math.abs(ecCris(p, a, T) - p.meta) < 0.01) return { agua: a, T };
    return { agua: 100, T: 20 };
  };
  XG.ensayo('materia-enfria-cristal', {
    guia: LANZA('Arrastra el nivel del agua y la temperatura final, y toca ▶: al enfriar caen los cristales.'),
    pie: 'Escoge el agua y hasta dónde enfriar, y pon a enfriar.', alto: () => 240, ms: 2800,
    lanza: () => [170, 220],
    ini: () => ({ agua: 50, T: 80 }),
    asas: () => [{ k: 'agua', min: 50, max: 300, paso: 50, cara: XG.asa.v, en: v => [300, 206 - v.agua / 300 * 120], de: (x, y) => (206 - y) / 120 * 300 }, hAsa('T', 36, 120, 176, 20, 80, 20)],
    logra: (v, p) => Math.abs(ecCris(p, v.agua, v.T) - p.meta) < 0.01,
    resultado: (v, p) => `Con ${r1(v.agua)} g de agua había ${r1(v.agua / 100 * tabla(p.S, 80))} g disueltos; a ${r1(v.T)} °C caben ${r1(v.agua / 100 * tabla(p.S, v.T))}: salieron ${r1(ecCris(p, v.agua, v.T))} g.`,
    sol: p => ecSol(p),
    texto(p) { const s = ecSol(p); return `${s.agua} g de agua, enfriada hasta ${s.T} °C`; },
    aviso: () => 'Los cristales son lo que cabía a 80 °C menos lo que cabe a la temperatura final. La curva habla de 100 g de agua: con otra cantidad, todo cambia en la misma proporción.',
    bien(v, p) { const k = v.agua / 100; return `Con ${v.agua} g de agua todo va por ${r1(k)}: a 80 °C caben ${r1(k * tabla(p.S, 80))} g y a ${v.T} °C, ${r1(k * tabla(p.S, v.T))}. La diferencia, ${r1(ecCris(p, v.agua, v.T))} g, sale como cristales.`; },
    dib(v, K, p, t, mem) {
      const T = lerp(80, v.T, t), cris = ecCris(p, v.agua, T), niv = v.agua / 300 * 120;
      let s = K.t(96, 18, 'caben en 100 g de agua', 's tm') + K.l(EC.x0, EC.y0, EC.x0 + EC.w, EC.y0, 'lm') + K.l(EC.x0, EC.y0, EC.x0, EC.y0 - EC.h, 'lm') + K.pl(p.S.map(q => [ecX(q[0]), ecY(q[1])]), 'la');
      p.S.forEach(q => { s += K.c(ecX(q[0]), ecY(q[1]), 3, 'fA') + K.t(ecX(q[0]) + 2, ecY(q[1]) - 8, `${q[1]} g`, 's') + K.t(ecX(q[0]), 200, q[0], 's tm'); });
      mem.rastros.forEach(q => { s += K.c(ecX(q.v.T), ecY(tabla(p.S, q.v.T)), 5, 'fM rastro'); });
      s += K.c(ecX(T), ecY(tabla(p.S, T)), 6, 'fG') + riel(K, 36, 120, 176, 3) + K.t(60, 216, 'enfriar hasta (°C)', 's tm');
      s += K.t(241, 34, `${r1(v.agua)} g de agua`, 's ta') + K.t(241, 50, t > 0 ? `${r1(T)} °C` : 'saturada a 80 °C', 's tm') + vaso(K, 196, 66, 90, 140, niv);
      s += K.r(197, 205 - cris * 0.5, 88, cris * 0.5, 'fA', 1) + [0, 100, 200, 300].map(n => K.l(286, 206 - n * 0.4, 292, 206 - n * 0.4, 'lm')).join('');
      if (t >= 1) s += K.r(196, 212, 128, 22, Math.abs(cris - p.meta) < 0.01 ? 'bien' : 'mal', 5) + K.t(260, 227, `cristales: ${r1(cris)} g`, 's');
      return s;
    },
  });

  // El agua justa: lo que cabe crece con el agua. Se busca la menor agua que disuelve todo.
  const ajCabe = (p, agua) => p.S * agua / 100, ajY = a => 206 - a / 400 * 150;
  XG.ensayo('materia-agua-justa', {
    guia: LANZA('Arrastra el nivel del agua del vaso y toca ▶: se revuelve y se ve si queda sal en el fondo.'),
    pie: 'Pon el nivel del agua y revuelve.', alto: () => 236, ms: 2400,
    lanza: () => [300, 196],
    ini: p => ({ agua: p.min }),
    asas: p => [{ k: 'agua', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [234, ajY(v.agua)], de: (x, y) => (206 - y) / 150 * 400 }],
    logra: (v, p) => Math.abs(ajCabe(p, v.agua) - p.echa) < 1e-6,
    resultado(v, p) {
      const c = ajCabe(p, v.agua);
      return c < p.echa - 1e-6 ? `En ${r1(v.agua)} g de agua caben ${r1(c)} g: quedan ${r1(p.echa - c)} g de sal en el fondo.`
        : c > p.echa + 1e-6 ? `Se disolvió todo, pero sobró agua: todavía cabrían ${r1(c - p.echa)} g más.` : `En ${r1(v.agua)} g de agua caben justo los ${p.echa} g: saturada y sin sobrante.`;
    },
    sol: p => ({ agua: Math.round(p.echa / p.S * 100) }), texto: p => `${Math.round(p.echa / p.S * 100)} g de agua`,
    aviso: p => 'Lo que cabe crece con el agua: con el doble de agua, el doble. Averigua cuántas veces cabe el máximo de 100 g en la sal que quieres disolver.',
    bien: (v, p) => `${p.echa} ÷ ${p.S} = ${r1(p.echa / p.S)} veces lo que cabe en 100 g de agua: hacen falta ${r1(p.echa / p.S)} × 100 = ${Math.round(p.echa / p.S * 100)} g de agua.`,
    lee: (v, p) => `$${p.S} \\times ${r2(v.agua / 100)} = ${r1(ajCabe(p, v.agua))}$ g caben`,
    dib(v, K, p, t, mem) {
      const sed = lerp(p.echa, Math.max(0, p.echa - ajCabe(p, v.agua)), t), hs = sed / p.echa * 30, c = ajCabe(p, v.agua);
      let s = vaso(K, 90, 40, 130, 166, 206 - ajY(v.agua)) + velo(K, t * 0.3, K.r(91, ajY(v.agua), 128, 206 - ajY(v.agua), 'fM', 2));
      if (hs > 0.5) s += K.p([[108, 205], [202, 205], [176, 205 - hs], [134, 205 - hs]], 'fc');
      for (let a = 100; a <= 400; a += 100) s += K.l(90, ajY(a), 99, ajY(a), 'lm') + K.t(84, ajY(a) + 4, a, 's tm', 'end');
      s += K.t(86, 30, 'g de agua', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.l(92, ajY(q.v.agua), 218, ajY(q.v.agua), 'lm d rastro'); });
      s += K.t(292, 58, `sal: ${p.echa} g`, 's') + K.t(292, 76, `caben ${p.S} g`, 's tm') + K.t(292, 90, 'en 100 g de agua', 's tm');
      if (t >= 1) s += K.r(250, 110, 86, 40, Math.abs(c - p.echa) < 1e-6 ? 'bien' : 'mal', 6) + K.t(293, 126, sed > 0.05 ? 'en el fondo' : 'se disolvió', 's') + K.t(293, 142, sed > 0.05 ? `${r1(sed)} g` : c > p.echa + 1e-6 ? 'y sobra agua' : 'justo', 's');
      return s;
    },
  });

  // En movimiento: se apuesta cuánto queda en el fondo; el máximo depende del agua que haya.
  const cfCabe = t => t.S * t.agua / 100, cfMeta = t => Math.round(t.echa - cfCabe(t));
  XG.suelta('materia-cuchara-fondo', {
    guia: [['drag', 'Arrastra tu apuesta de lo que quedará en el fondo y suéltala: el polvo cae y se revuelve.', { tile: '●', slot: 'ahí' }]],
    alto: 238, ms: 2400, pie: 'Arrastra tu apuesta y suéltala.',
    asa: () => ({ min: 0, max: 40, paso: 2, ini: 0, cara: XG.asa.h, en: x => [50 + x * 6, 208], de: px => (px - 50) / 6 }),
    meta: t => cfMeta(t),
    dib(t, x, K, p, f) {
      const m = cfMeta(t), niv = 40 + t.agua / 200 * 60, cae = Math.min(1, f * 2.5), sed = m / 40 * 26 * Math.max(0, f * 1.6 - 0.6);
      let s = K.t(14, 22, `${t.n}: caben ${t.S} g`, 's', 'start') + K.t(14, 37, 'en 100 g de agua', 's tm', 'start') + K.t(326, 22, `vaso: ${t.agua} g de agua`, 's', 'end') + K.t(326, 37, `echas ${t.echa} g`, 's ta', 'end');
      s += vaso(K, 110, 50, 120, 120, niv) + velo(K, f * 0.45, K.r(111, 170 - niv, 118, niv, 'fA sn', 2)) + K.r(111, 169 - sed, 118, sed, 'fA', 1);
      if (f < 0.4) for (let j = 0; j < 7; j++) s += K.c(140 + j * 10, lerp(44, 164 - (j % 3) * 4, cae), 2.4, 'fA sn');
      if (f >= 1) s += K.r(240, 96, 94, 40, x === m ? 'bien' : 'mal', 6) + K.t(287, 112, 'al fondo', 's') + K.t(287, 128, `${m} g`, 's');
      s += riel(K, 50, 240, 208, 10);
      for (let n = 0; n <= 40; n += 8) s += K.t(50 + n * 6, 194, n, 's tm');
      return s + K.t(170, 233, `tu apuesta: ${x} g en el fondo`, 's ta');
    },
    falla: (t, x) => `Apostaste ${x} g y quedaron ${cfMeta(t)} g: en ${t.agua} g de agua caben ${r1(cfCabe(t))} g, y lo que pasa de ahí se va al fondo.`,
    cuenta: t => `$${t.echa} - ${r1(cfCabe(t))} = ${cfMeta(t)}$ g en el fondo`,
  });

  return { tabla };
})();
;
//#archivo js/games/cn-movimiento.js
// Preicfes · Ciencias · juegos del mundo «icf-cn-movimiento» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNMOV = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const n1 = x => Math.round(x * 10) / 10;
  const sig = x => String(r2(x)).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lado = x => (x < 0 ? 'izquierda' : 'derecha');
  const tope = (x, a, b) => Math.max(a, Math.min(b, x));
  const G1 = (txt, o) => [['drag', txt, o || { tile: '●', slot: 'ahí' }]];
  // Un plano con su rejilla (x0, y0 = esquina de abajo a la izquierda).
  const PL = (x0, y0, w, h, xm, ym) => ({ x0, y0, w, h, xm, ym, X: x => x0 + x / xm * w, Y: y => y0 - y / ym * h, dx: px => (px - x0) / w * xm, dy: py => (y0 - py) / h * ym });
  const rejilla = (K, g, sx, sy, o = {}) => {
    let s = '';
    for (let x = 0; x <= g.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 14, x, 's tm');
    for (let y = 0; y <= g.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.x0 - 5, g.Y(y) + 4, y, 's tm', 'end') : '');
    if (o.ex) s += K.t(g.x0 + g.w, g.y0 + 28, o.ex, 's tm', 'end');
    if (o.ey) s += K.t(g.x0 - 4, g.y0 - g.h - 8, o.ey, 's tm', 'start');
    return s;
  };
  // Valor de una quebrada [[t, y]…] en el instante t.
  const enQuebrada = (pts, t) => {
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-9) { const [a, ya] = pts[i - 1], [b, yb] = pts[i]; return ya + (yb - ya) * (t - a) / ((b - a) || 1); }
    return pts[pts.length - 1][1];
  };
  const carrito = (K, x, y, cls = 'fA') => K.r(x - 15, y - 12, 30, 11, cls, 3) + K.c(x - 9, y + 2, 3.5, 'fk') + K.c(x + 9, y + 2, 3.5, 'fk');
  const sello = (K, x, y, w, txt, ok) => K.r(x - w / 2, y - 12, w, 22, ok ? 'bien' : 'mal', 4) + K.t(x, y + 4, txt, 's');

  // ══ icf-cn-movimiento-1 · Posición, velocidad y aceleración ══

  // El viaje de la mensajera: se arma la gráfica de posición con lo que hizo en cada tramo (avanza, quieta, regresa).
  const VG = p => PL(44, 190, 276, 120, p.xm, p.ym);
  const vgT = p => { let t = 0; return p.tramos.map(([d]) => (t += d)); };
  const vgY = p => { let y = 0; return p.tramos.map(([d, v]) => (y += d * v)); };
  const VK = ['a', 'b', 'c'];
  XG.tacto('movimiento-viaje-grafica', {
    guia: G1('Sube o baja los tres puntos hasta que la gráfica cuente el viaje completo.'),
    pie: 'Arrastra los tres puntos de la gráfica.', alto: () => 226,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = VG(p), ts = vgT(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => vgY(p).every((y, i) => v[VK[i]] === y),
    sol: p => Object.fromEntries(vgY(p).map((y, i) => [VK[i], y])), texto: p => `posiciones ${vgY(p).join(', ')} m`,
    dib(v, K, p, f) {
      const g = VG(p), ts = vgT(p), ys = vgY(p), pts = [[0, 0], ...ts.map((t, i) => [t, v[VK[i]]])], SX = m => 44 + m / p.ym * 276;
      let s = K.t(44, 18, 'la calle, en metros desde la panadería', 's tm', 'start') + K.l(44, 40, 320, 40, 'lm');
      for (let m = 0; m <= p.ym; m += 4) s += K.l(SX(m), 40, SX(m), 45, 'lm') + K.t(SX(m), 58, m, 's tm');
      s += rejilla(K, g, 1, 4, { ex: 'segundos' }) + K.pl(pts.map(([t, y]) => [g.X(t), g.Y(y)]), 'la gr');
      const tau = f * p.xm, pos = tope(enQuebrada(pts, tau), 0, p.ym);
      s += K.c(SX(pos), 33, 6, 'fG') + (f > 0 && f < 1 ? K.l(g.X(tau), g.y0, g.X(tau), g.y0 - g.h, 'lg') : '');
      ts.forEach((t, i) => { s += K.f(f, K.c(g.X(t), g.Y(ys[i]), 4.5, v[VK[i]] === ys[i] ? 'fo' : 'fF')); });
      return s;
    },
    aviso(v, p) {
      const ys = vgY(p), i = ys.findIndex((y, k) => v[VK[k]] !== y), [d, vel] = p.tramos[Math.max(0, i)];
      return vel > 0 ? `En ese tramo avanza ${vel} m en cada segundo, durante ${d} s: junta esos avances para saber a qué distancia queda.`
        : vel === 0 ? 'Mientras está quieta su posición no cambia: la gráfica sigue a la misma altura, no baja a cero.'
          : 'Al regresar, la posición baja: lo que recorre de vuelta se le quita a la distancia a la que estaba.';
    },
    bien(v, p) { const ys = vgY(p), [[d1, v1], , [d3, v3]] = p.tramos; return `Avanza ${v1} × ${d1} = ${ys[0]} m; quieta, sigue en ${ys[1]} m; de regreso recorre ${-v3} × ${d3} = ${-v3 * d3} m: termina a ${ys[2]} m.`; },
    lee(v, p) { const ys = vgY(p), [[d1, v1], , [d3, v3]] = p.tramos; return `$${v1} \\cdot ${d1} = ${ys[0]}$ y $${ys[1]} - ${-v3} \\cdot ${d3} = ${ys[2]}$`; },
  });

  // Las fotos del carrito que baja: los saltos crecen parejo (acelera). Se ponen las dos fotos que siguen.
  const EX = p => x => 20 + x / p.max * 300;
  const exSig = p => { const q = p.pos, d = q.map((x, i) => (i ? x - q[i - 1] : 0)).slice(1), dd = d[d.length - 1] - d[d.length - 2], a = q[q.length - 1] + d[d.length - 1] + dd; return { d, dd, a, b: a + d[d.length - 1] + 2 * dd }; };
  XG.tacto('movimiento-estrobo', {
    guia: G1('Lleva las dos fotos que faltan a su lugar sobre la regla.'),
    pie: 'Arrastra las dos fotos que faltan.', alto: () => 204,
    ini: p => ({ a: p.pos[p.pos.length - 1], b: p.pos[p.pos.length - 1] }),
    asas: p => { const X = EX(p); return [['a', 152], ['b', 182]].map(([k, y]) => ({ k, min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [X(v[k]), y], de: x => (x - 20) / 300 * p.max })); },
    ok: (v, p) => { const e = exSig(p); return v.a === e.a && v.b === e.b; },
    sol: p => { const e = exSig(p); return { a: e.a, b: e.b }; }, texto: p => { const e = exSig(p); return `${e.a} cm y ${e.b} cm`; },
    dib(v, K, p, f) {
      const X = EX(p), e = exSig(p), n = p.pos.length;
      let s = K.t(20, 18, 'una foto cada segundo · regla en cm', 's tm', 'start') + K.r(14, 104, 312, 18, 'fz', 3);
      for (let x = 0; x <= p.max; x += 2) s += K.l(X(x), 104, X(x), x % 10 ? 109 : 113, 'lm') + (x % 10 ? '' : K.t(X(x), 136, x, 's tm'));
      p.pos.forEach((x, i) => { s += carrito(K, X(x), 98, 'fA') + K.t(X(x), i % 2 ? 62 : 76, `${i} s`, 's tm'); });
      [['a', 152, n], ['b', 182, n + 1]].forEach(([k, y, i]) => { s += K.l(X(v[k]), 100, X(v[k]), y, 'lm d') + carrito(K, X(v[k]), 98, 'fG') + K.t(X(v[k]), i % 2 ? 62 : 76, `${i} s`, 's tg'); });
      const todo = [...p.pos, e.a, e.b];
      todo.slice(1).forEach((x, i) => { s += K.f(f, K.t(X((x + todo[i]) / 2), 42, `+${x - todo[i]}`, 's to') + (i >= n - 1 ? K.c(X(x), 113, 4, v[i === n - 1 ? 'a' : 'b'] === x ? 'fo' : 'fF') : '')); });
      return s;
    },
    aviso(v, p) {
      const e = exSig(p), u = p.pos[p.pos.length - 1], d = e.d[e.d.length - 1];
      return v.a - u === d ? 'Repetiste el último salto: así iría a velocidad constante. Mira cómo cambian los saltos de una foto a la siguiente.'
        : 'Resta cada posición con la anterior: los saltos crecen siempre lo mismo. Sigue ese patrón dos veces más.';
    },
    bien(v, p) { const e = exSig(p), u = p.pos[p.pos.length - 1], d = e.d[e.d.length - 1]; return `Los saltos son ${e.d.join(', ')} cm: crecen ${e.dd} cada segundo. Siguen ${d + e.dd} y ${d + 2 * e.dd}: ${u} + ${d + e.dd} = ${e.a} y ${e.a} + ${d + 2 * e.dd} = ${e.b} cm.`; },
    lee(v, p) { const e = exSig(p); return `saltos: $${e.d.join(',\\ ')},\\ ${e.d[e.d.length - 1] + e.dd},\\ ${e.d[e.d.length - 1] + 2 * e.dd}$`; },
  });

  // Dos carritos que van al encuentro: se pone la bandera donde se cruzan y se lanzan. La velocidad con signo dice el sentido.
  const EN = p => x => 30 + x / p.L * 280;
  const enSol = p => p.L * p.va / (p.va + p.vb);
  XG.ensayo('movimiento-encuentro', {
    guia: G1('Lleva la bandera a donde crees que se cruzan y toca ▶: los dos carritos salen.'),
    pie: 'Pon la bandera y lanza los carritos.', alto: () => 222, ms: 2600, vive: true,
    lanza: () => [312, 196],
    ini: () => ({ x: 0 }),
    asas: p => { const X = EN(p); return [{ k: 'x', min: 0, max: p.L, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [X(v.x), 164], de: x => (x - 30) / 280 * p.L }]; },
    logra: (v, p) => v.x === enSol(p),
    resultado(v, p) {
      const T = v.x / p.va, b = r2(p.L - p.vb * T);
      return v.x === enSol(p) ? `A y B llegaron juntos a los ${v.x} m, a los ${r2(T)} s.`
        : `Cuando A llegó a tu bandera (${r2(v.x)} m), B ${v.x < enSol(p) ? `iba todavía en ${b} m: aún no se cruzaban` : `ya iba en ${b} m: se cruzaron antes`}.`;
    },
    sol: p => ({ x: enSol(p) }), texto: p => `se cruzan a ${enSol(p)} m de la salida de A`,
    aviso: () => 'Cada segundo A avanza y B se devuelve: entre los dos se acercan la suma de sus rapideces. Halla en cuántos segundos se acaba la distancia que los separa.',
    bien: (v, p) => { const t = p.L / (p.va + p.vb); return `Se acercan ${p.va} + ${p.vb} = ${p.va + p.vb} m cada segundo: los ${p.L} m se acaban en ${r2(t)} s. En ese tiempo A avanza ${p.va} × ${r2(t)} = ${enSol(p)} m.`; },
    lee: (v, p) => `$${p.va}\\,t = ${p.L} - ${p.vb}\\,t \\Rightarrow t = ${r2(p.L / (p.va + p.vb))}$ s`,
    dib(v, K, p, t, mem) {
      const X = EN(p), T = v.x / p.va, tau = T * t, a = p.va * tau, b = p.L - p.vb * tau, bo = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 4) * 1.2;
      let s = K.t(30, 20, `A: sale de 0 m, a ${p.va} m/s`, 's ta', 'start') + K.t(30, 38, `B: sale de ${p.L} m, a −${p.vb} m/s (viene de regreso)`, 's tg', 'start');
      for (let x = 0; x <= p.L; x += 20) s += K.l(X(x), 74, X(x), 80, 'lm') + K.t(X(x), 68, x, 's tm');
      s += K.l(24, 100, 316, 100, 'ls') + K.l(24, 134, 316, 134, 'ls');
      mem.rastros.forEach(q => { s += K.l(X(q.v.x), 84, X(q.v.x), 150, 'lm rastro'); });
      s += K.l(X(v.x), 82, X(v.x), 164, 'lf gr') + K.p([[X(v.x), 82], [X(v.x) + 14, 87], [X(v.x), 92]], 'fF');
      s += carrito(K, X(tope(a, 0, p.L)), 98 + bo, 'fA') + K.t(X(tope(a, 0, p.L)), 118, 'A', 's ta') + carrito(K, X(tope(b, 0, p.L)), 132 - bo, 'fG') + K.t(X(tope(b, 0, p.L)), 152, 'B', 's tg');
      if (t > 0 && t < 1) s += K.t(170, 200, `${n1(tau).toFixed(1)} s`, 's tm');
      if (t >= 1) s += sello(K, 150, 198, 200, `B va en ${r2(b)} m`, v.x === enSol(p));
      return s;
    },
  });

  // La ciclista que almuerza: la media reparte la distancia en todo el tiempo; la velocidad al rodar, solo en lo que rueda.
  const mcPos = (p, v, tau) => v * Math.min(tau, p.p0) + v * Math.max(0, tau - p.p0 - p.pd);
  const mcR = p => v => 60 + (v - p.vmin) / (p.vmax - p.vmin) * 200;
  XG.ensayo('movimiento-media-ciclista', {
    guia: G1('Mueve la palanca para escoger a qué velocidad rueda y toca ▶: sale el viaje completo.'),
    pie: 'Escoge la velocidad a la que rueda y lanza el viaje.', alto: () => 222, ms: 3000, vive: true,
    lanza: () => [312, 196],
    ini: p => ({ v: p.vmin }),
    asas: p => { const R = mcR(p); return [{ k: 'v', min: p.vmin, max: p.vmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [R(v.v), 190], de: x => p.vmin + (x - 60) / 200 * (p.vmax - p.vmin) }]; },
    logra: (v, p) => mcPos(p, v.v, p.T) === p.d,
    resultado(v, p) {
      const x = r2(mcPos(p, v.v, p.T));
      return x === p.d ? `Llegó justo a las ${p.T} h: rodó ${p.T - p.pd} h a ${v.v} km/h.` : x < p.d ? `A las ${p.T} h iba apenas en el km ${x}: le faltaron ${r2(p.d - x)} km.` : `Va muy rápido: a las ${p.T} h ya iría por el km ${x}, más allá del pueblo.`;
    },
    sol: p => ({ v: p.d / (p.T - p.pd) }), texto: p => `rueda a ${p.d / (p.T - p.pd)} km/h`,
    aviso: p => 'La media reparte toda la distancia en todas las horas del viaje. Pero mientras almuerza no avanza: toda la distancia la hace en las horas que rueda.',
    bien: (v, p) => `Rueda ${p.T} − ${p.pd} = ${p.T - p.pd} h: ${p.d} ÷ ${p.T - p.pd} = ${p.d / (p.T - p.pd)} km/h. Su media de todo el viaje es ${p.d} ÷ ${p.T} = ${r2(p.d / p.T)} km/h, menor porque cuenta la parada.`,
    lee: (v, p) => `$${r2(v.v)} \\cdot (${p.T} - ${p.pd}) = ${r2(mcPos(p, v.v, p.T))}$ km`,
    dib(v, K, p, t, mem) {
      const R = mcR(p), X = km => 24 + tope(km, 0, 80) * 3.6, tau = p.T * t, x = mcPos(p, v.v, tau), para = t > 0 && tau > p.p0 && tau < p.p0 + p.pd, bo = t > 0 ? 0 : Math.sin((mem.reloj || 0) * 3) * 1.2;
      let s = K.r(14, 10, 312, 26, 'fc', 6) + K.t(170, 28, `${p.d} km en ${p.T} h en total · almuerzo de ${p.pd} h`, 's');
      s += K.r(14, 84, 312, 22, 'fz', 5) + K.l(20, 95, 320, 95, 'lm d');
      for (let km = 0; km <= 75; km += 15) s += K.l(X(km), 106, X(km), 111, 'lm') + K.t(X(km), 124, km, 's tm');
      s += K.t(324, 124, 'km', 's tm', 'end') + K.l(X(p.d), 84, X(p.d), 52, 'lm') + K.p([[X(p.d), 52], [X(p.d) + 16, 57], [X(p.d), 62]], 'fF') + K.t(X(p.d) + 20, 62, 'pueblo', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(X(mcPos(p, q.v.v, p.T)), 95, 4, 'fM rastro'); });
      s += K.c(X(x) - 6, 92 + bo, 5, 'fn') + K.c(X(x) + 6, 92 + bo, 5, 'fn') + K.l(X(x) - 6, 92 + bo, X(x) + 1, 82 + bo, 'la') + K.l(X(x) + 1, 82 + bo, X(x) + 6, 92 + bo, 'la') + K.c(X(x) + 1, 76 + bo, 3.5, 'fG');
      if (t > 0) s += K.t(24, 62, `hora ${n1(tau).toFixed(1)}${para ? ' · almorzando' : ''}`, 's tm', 'start');
      if (t >= 1) s += sello(K, 150, 152, 150, `km ${r2(x)} a las ${p.T} h`, x === p.d);
      s += K.t(160, 168, `rueda a ${r2(v.v)} km/h`, 's ta') + K.l(60, 190, 260, 190, 'lm gr');
      for (let q = p.vmin; q <= p.vmax; q += 5) s += K.l(R(q), 186, R(q), 194, 'lm');
      return s;
    },
  });

  // El cruce no es la misma velocidad: se busca el segundo en que las dos gráficas suben lo mismo.
  const CZ = p => PL(44, 196, 270, 150, p.max, p.max * p.max);
  XG.tacto('movimiento-cruce-no-es', {
    guia: G1('Corre la franja hasta el segundo en que los dos carritos avanzan lo mismo.'),
    pie: 'Arrastra la franja de un segundo.', alto: () => 232,
    ini: () => ({ t: 0 }),
    asas: p => { const g = CZ(p); return [{ k: 't', min: 0, max: p.max - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v.t + 0.5), 26], de: x => g.dx(x) - 0.5 }]; },
    ok: (v, p) => 2 * v.t + 1 === p.va,
    sol: p => ({ t: (p.va - 1) / 2 }), texto: p => `del segundo ${(p.va - 1) / 2} al ${(p.va + 1) / 2}`,
    dib(v, K, p, f) {
      const g = CZ(p), curva = Array.from({ length: p.max * 4 + 1 }, (_, i) => [g.X(i / 4), g.Y(i * i / 16)]), sb = (v.t + 1) * (v.t + 1) - v.t * v.t;
      let s = K.r(g.X(v.t), g.y0 - g.h, g.X(v.t + 1) - g.X(v.t), g.h, 'fn', 0) + rejilla(K, g, 1, 6, { ex: 'segundos' }) + K.t(g.x0 - 5, 40, 'm', 's tm', 'end');
      s += K.pl([[g.X(0), g.Y(0)], [g.X(p.max), g.Y(p.va * p.max)]], 'la gr') + K.pl(curva, 'lg gr');
      s += K.t(g.X(p.max) - 4, g.Y(p.va * p.max) + 16, 'A', 's ta', 'end') + K.t(g.X(p.max) - 8, g.Y(p.max * p.max) + 6, 'B', 's tg', 'end');
      s += K.f(f, K.c(g.X(v.t), g.Y(v.t * v.t), 4, 'fG') + K.c(g.X(v.t + 1), g.Y((v.t + 1) * (v.t + 1)), 4, 'fG') + K.c(g.X(v.t), g.Y(p.va * v.t), 4, 'fA') + K.c(g.X(v.t + 1), g.Y(p.va * (v.t + 1)), 4, 'fA')
        + K.r(56, 52, 96, 40, 'fc', 5) + K.t(64, 68, `A sube ${p.va} m`, 's ta', 'start') + K.t(64, 85, `B sube ${r2(sb)} m`, `s ${r2(sb) === p.va ? 'to' : 'tf'}`, 'start'));
      return s;
    },
    aviso: (v, p) => (v.t + 1 >= p.va && v.t <= p.va ? 'Ahí las gráficas se cruzan: los carritos están en el mismo lugar. Pero mira cuánto sube cada una en ese segundo: no suben lo mismo.'
      : 'Ir igual de rápido es avanzar lo mismo en un segundo: las dos gráficas tienen que verse igual de inclinadas dentro de la franja.'),
    bien: (v, p) => `Del segundo ${v.t} al ${v.t + 1}, B pasa de ${v.t * v.t} a ${(v.t + 1) * (v.t + 1)} m: avanza ${p.va} m, igual que A. El cruce, a los ${p.va} s, solo dice que están en el mismo lugar.`,
    lee: v => `$${(v.t + 1) * (v.t + 1)} - ${v.t * v.t} = ${2 * v.t + 1}$ m en un segundo`,
  });

  // La gráfica de velocidad del bus: parejo es horizontal (no cero) y ganar velocidad es subir. Al lanzar, el bus la recorre.
  const BV = p => PL(44, 190, 230, 140, p.tramos.reduce((a, q) => a + q[0], 0), p.ym);
  const bvT = p => { let t = 0; return p.tramos.map(([d]) => (t += d)); };
  const bvV = p => { let y = p.v0; return p.tramos.map(([d, a]) => (y += d * a)); };
  XG.ensayo('movimiento-velocimetro', {
    guia: G1('Sube o baja los tres puntos de la gráfica de velocidad y toca ▶: el bus la recorre.'),
    pie: 'Arma la gráfica de velocidad y lanza el bus.', alto: () => 226, ms: 2800,
    lanza: () => [312, 28],
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = BV(p), ts = bvT(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    logra: (v, p) => bvV(p).every((y, i) => v[VK[i]] === y),
    resultado: (v, p) => { const ts = bvT(p); return `Tu bus iba a ${r2(v.a)} m/s a los ${ts[0]} s, a ${r2(v.b)} a los ${ts[1]} s y a ${r2(v.c)} a los ${ts[2]} s.`; },
    sol: p => Object.fromEntries(bvV(p).map((y, i) => [VK[i], y])), texto: p => `velocidades ${bvV(p).join(', ')} m/s`,
    aviso(v, p) {
      const ys = bvV(p), i = Math.max(0, ys.findIndex((y, k) => v[VK[k]] !== y));
      return p.tramos[i][1] === 0 ? 'Ir parejo es no cambiar de velocidad: en una gráfica de velocidad eso es una línea horizontal a la altura de su rapidez, no en cero.'
        : 'Cada segundo gana lo mismo: junta lo que gana en esos segundos y súmalo a la velocidad que traía.';
    },
    bien(v, p) { const ys = bvV(p), [, [d, a]] = p.tramos; return `Parejo: sigue en ${ys[0]} m/s. Luego gana ${a} × ${d} = ${a * d}: llega a ${ys[1]} m/s. Y parejo otra vez: se queda en ${ys[2]} m/s.`; },
    lee(v, p) { const ys = bvV(p), [, [d, a]] = p.tramos; return `$${ys[0]} + ${a} \\cdot ${d} = ${ys[1]}$ m/s`; },
    dib(v, K, p, t, mem) {
      const g = BV(p), ts = bvT(p), ys = bvV(p), linea = q => [[0, p.v0], ...ts.map((x, i) => [x, q[VK[i]]])], pts = linea(v), tau = t * g.xm;
      let s = rejilla(K, g, 1, p.paso * 2, { ex: 'segundos' }) + K.t(g.x0 - 5, 44, 'm/s', 's tm', 'end');
      mem.rastros.forEach(q => { s += K.pl(linea(q.v).map(([x, y]) => [g.X(x), g.Y(y)]), 'lm rastro'); });
      s += K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), 'la gr') + K.c(g.X(0), g.Y(p.v0), 5, 'fA');
      s += K.r(282, 70, 52, 46, 'fz', 6) + K.t(308, 86, 'marca', 's tc') + K.t(308, 106, t > 0 ? `${n1(enQuebrada(pts, tau)).toFixed(1)}` : '—', 's tc');
      if (t > 0) {
        s += K.l(g.X(tau), g.y0, g.X(tau), g.y0 - g.h, 'lg');
        ts.forEach((x, i) => { if (tau >= x - 1e-9) s += K.c(g.X(x), g.Y(v[VK[i]]), 9, `fn ${v[VK[i]] === ys[i] ? 'bien' : 'mal'}`); });
      }
      return s;
    },
  });

  // En movimiento: se escoge la velocidad (con su signo) para que el carrito llegue justo a la bandera en el tiempo dado.
  const FL = { X: x => 30 + x * 3.5, S: v => 170 + v * 7 };
  XG.suelta('movimiento-flecha-llega', {
    guia: G1('Mueve la palanca de la velocidad, hacia adelante o hacia atrás, y suéltala: el carrito sale.'),
    alto: 200, ms: 2000, pie: 'Escoge la velocidad y suelta.',
    asa: () => ({ min: -20, max: 20, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [FL.S(x), 174], de: px => (px - 170) / 7 }),
    meta: t => (t.x1 - t.x0) / t.t,
    dib(t, x, K, p, f) {
      const pos = t.x0 + x * t.t * f, X = FL.X(tope(pos, 0, 80));
      let s = K.r(14, 88, 312, 22, 'fz', 5) + K.l(20, 99, 320, 99, 'lm d');
      for (let m = 0; m <= 80; m += 10) s += K.l(FL.X(m), 110, FL.X(m), 115, 'lm') + K.t(FL.X(m), 128, m, 's tm');
      s += K.l(FL.X(t.x1), 88, FL.X(t.x1), 54, 'lm') + K.p([[FL.X(t.x1), 54], [FL.X(t.x1) + 14, 59], [FL.X(t.x1), 64]], 'fF');
      s += carrito(K, X, 100) + K.ar(X, 76, X + x * 2.5, 76, 'la gr');
      s += K.t(20, 24, `tiempo: ${n1(t.t * f).toFixed(1)} de ${t.t} s`, 's tm', 'start');
      if (f >= 1) s += sello(K, 250, 22, 130, `quedó en ${sig(pos)} m`, Math.abs(pos - t.x1) < 1e-6);
      s += K.l(30, 174, 310, 174, 'lm gr') + K.l(170, 166, 170, 182, 'lm') + K.t(170, 154, `${sig(x)} m/s`, 's ta') + K.t(30, 194, '← hacia atrás', 's tm', 'start') + K.t(310, 194, 'hacia adelante →', 's tm', 'end');
      return s;
    },
    falla: (t, x) => `A ${sig(x)} m/s, en ${t.t} s queda en ${sig(t.x0 + x * t.t)} m, y la bandera está en ${t.x1} m.`,
    cuenta: t => `$\\dfrac{${t.x1} - ${t.x0}}{${t.t}} = ${r2((t.x1 - t.x0) / t.t)}$ m/s`,
  });

  // ══ icf-cn-movimiento-2 · Fuerzas y equilibrio ══

  // Contraejemplo: la caja ya se mueve hacia la derecha; se busca una fuerza neta que desmienta «la neta apunta hacia donde va».
  const CN = { ox: 110, e: 2 };
  XG.tacto('movimiento-contra-neta', {
    guia: G1('Arrastra la punta de la flecha de la fuerza neta hasta un caso que desmienta la frase.'),
    pie: 'Arrastra la punta de la fuerza neta.', alto: () => 204,
    ini: p => ({ n: p.ini }),
    asas: p => [{ k: 'n', min: -p.max, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [CN.ox + v.n * CN.e, 138], de: x => (x - CN.ox) / CN.e }],
    ok: v => v.n <= 0,
    sol: () => ({ n: 0 }), texto: () => 'neta cero, o neta hacia la izquierda',
    vivo: v => (Math.abs(v.n) < 1e-9 ? 'fuerza neta: 0 N' : `fuerza neta: ${r2(Math.abs(v.n))} N hacia la ${lado(v.n)}`),
    dib(v, K, p, f) {
      const a = v.n / p.m, T = 1.5, xs = tau => p.v0 * tau + a * tau * tau / 2, caja = (x, cl) => K.r(x - 22, 116, 44, 44, cl, 4);
      let s = K.r(20, 8, 300, 44, 'fc', 10) + K.t(170, 26, '«Si se mueve hacia la derecha, la fuerza', 's') + K.t(170, 43, 'neta apunta hacia la derecha»', 's');
      s += K.l(14, 160, 326, 160, 'lm');
      for (let m = 0; m <= 14; m += 2) s += K.l(CN.ox + m * 8, 160, CN.ox + m * 8, 165, 'lm');
      if (f > 0) [0.5, 1, 1.5].forEach(q => { if (q <= T * f) s += caja(CN.ox + xs(q) * 8, 'fn d'); });
      const X = CN.ox + xs(T * f) * 8, vel = p.v0 + a * T * f;
      s += caja(X, 'fc') + K.t(X, 152, `${p.m} kg`, 's tm') + K.ar(X - 10, 98, X - 10 + vel * 6, 98, 'lg') + K.t(X + 8, 90, `va a ${n1(vel).toFixed(1)} m/s`, 's tg');
      s += K.ar(X, 138, X + v.n * CN.e, 138, 'la gr');
      if (f >= 1) s += K.t(170, 190, vel > p.v0 + 1e-9 ? 'cada vez más rápido, hacia la derecha' : vel < p.v0 - 1e-9 ? 'frena, pero sigue hacia la derecha' : 'sigue igual, hacia la derecha', `s ${v.n <= 0 ? 'to' : 'tf'}`);
      return s;
    },
    aviso: () => 'Con la neta hacia la derecha la caja va cada vez más rápido: ese caso le da la razón a la frase. ¿Qué le pasa a algo que ya se mueve si la neta es cero o va en contra?',
    bien: (v, p) => (v.n === 0 ? `Con neta cero la caja sigue hacia la derecha a ${p.v0} m/s: se mueve sin que ninguna fuerza neta apunte hacia allá.`
      : `Con ${-v.n} N en contra la caja frena, pero sigue yendo hacia la derecha: la neta dice cómo cambia el movimiento, no hacia dónde va.`),
    lee: (v, p) => `$a = ${sig(v.n)} \\div ${p.m} = ${sig(v.n / p.m)}$ m/s²`,
  });

  // Dos carritos, una carrera: B tiene más masa. Se escoge su fuerza para que acelere igual que A.
  const DM = { x0: 44, u: 12.5, ya: 78, yb: 146, e: 5 };
  const bloques = (K, x, y, n) => Array.from({ length: n }, (_, i) => K.r(x - 14 + (i % 3) * 10, y - 21 - Math.floor(i / 3) * 9, 8, 8, 'fz', 1)).join('');
  XG.ensayo('movimiento-doble-masa', {
    guia: G1('Estira la flecha de la fuerza sobre B y toca ▶: los dos carritos arrancan a la vez.'),
    pie: 'Escoge la fuerza sobre B y lanza la carrera.', alto: () => 222, ms: 2600,
    lanza: () => [312, 198],
    ini: () => ({ f: 0 }),
    asas: p => [{ k: 'f', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [DM.x0 + 22 + v.f * DM.e, DM.yb - 6], de: x => (x - DM.x0 - 22) / DM.e }],
    logra: (v, p) => v.f * p.ma === p.fa * p.mb,
    resultado(v, p) {
      const aa = r2(p.fa / p.ma), ab = r2(v.f / p.mb);
      return ab === aa ? `Los dos aceleraron ${aa} m/s²: van juntos todo el camino.` : `B aceleró ${ab} m/s² y A, ${aa}: B se ${ab < aa ? 'quedó atrás' : 'adelantó'}.`;
    },
    sol: p => ({ f: p.fa * p.mb / p.ma }), texto: p => `${p.fa * p.mb / p.ma} N sobre B`,
    aviso: () => 'Con la misma fuerza, el que tiene más masa acelera menos. Para acelerar igual, la fuerza tiene que crecer las mismas veces que la masa.',
    bien: (v, p) => `A acelera ${p.fa} ÷ ${p.ma} = ${r2(p.fa / p.ma)} m/s². B tiene ${p.mb} kg, ${r2(p.mb / p.ma)} veces la masa: necesita ${r2(p.mb / p.ma)} veces la fuerza, ${p.fa * p.mb / p.ma} N.`,
    lee: (v, p) => `$${r2(v.f)} \\div ${p.mb} = ${r2(v.f / p.mb)}$ m/s²`,
    dib(v, K, p, t, mem) {
      const tau = 3 * t, xa = Math.min(20, p.fa / p.ma * tau * tau / 2), xb = Math.min(20, v.f / p.mb * tau * tau / 2), X = m => DM.x0 + m * DM.u;
      let s = K.t(14, 20, `A · ${p.ma} kg · lo empujan con ${p.fa} N`, 's ta', 'start') + K.t(14, 110, `B · ${p.mb} kg · fuerza: ${r2(v.f)} N`, 's tg', 'start');
      s += K.l(20, DM.ya + 6, 320, DM.ya + 6, 'ls') + K.l(20, DM.yb + 6, 320, DM.yb + 6, 'ls');
      for (let m = 0; m <= 20; m += 5) s += K.l(X(m), DM.yb + 6, X(m), DM.yb + 11, 'lm') + K.t(X(m), DM.yb + 26, m, 's tm');
      s += K.t(X(20) + 8, DM.yb + 26, 'm', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.c(X(Math.min(20, q.v.f / p.mb * 4.5)), DM.yb + 6, 4, 'fM rastro'); });
      s += carrito(K, X(xa), DM.ya, 'fA') + bloques(K, X(xa), DM.ya + 8, p.ma) + carrito(K, X(xb), DM.yb, 'fG') + bloques(K, X(xb), DM.yb + 8, p.mb);
      if (t === 0) s += K.ar(DM.x0 + 22, DM.ya - 6, DM.x0 + 22 + p.fa * DM.e, DM.ya - 6, 'la gr') + K.ar(DM.x0 + 22, DM.yb - 6, DM.x0 + 22 + v.f * DM.e, DM.yb - 6, 'lg gr');
      if (t >= 1) s += sello(K, 150, 200, 190, `a los 3 s · A: ${r2(xa)} m · B: ${r2(xb)} m`, v.f * p.ma === p.fa * p.mb);
      return s;
    },
  });

  // El ascensor que sube parejo: se arrastra la fuerza del cable. Parejo es neta cero: ni más ni menos que el peso.
  const AS = { cx: 170, top: 130, e: 80 };
  XG.tacto('movimiento-ascensor', {
    guia: G1('Estira hacia arriba la flecha del cable hasta la fuerza con que debe halar.'),
    pie: 'Arrastra la punta de la flecha del cable.', alto: () => 240, vive: true,
    ini: () => ({ T: 0 }),
    asas: p => [{ k: 'T', min: 0, max: p.max, paso: p.paso, cara: XG.asa.v, en: v => [AS.cx, AS.top - v.T / p.max * AS.e], de: (x, y) => (AS.top - y) / AS.e * p.max }],
    ok: (v, p) => v.T === p.m * 10,
    sol: p => ({ T: p.m * 10 }), texto: p => `el cable hala con ${mil(p.m * 10)} N`,
    vivo: v => `el cable hala con ${mil(v.T)} N hacia arriba`,
    dib(v, K, p, f, mem) {
      const W = p.m * 10, a = (v.T - W) / p.m, dy = -tope(a * 4 * f * f, -22, 22), y = AS.top + dy, corre = (mem.reloj || 0) * 30;
      let s = K.r(108, 8, 124, 228, 'fn', 4);
      for (let i = 0; i < 6; i++) { const q = 12 + ((i * 40 + corre) % 220); s += K.l(108, q, 118, q, 'lm') + K.l(222, q, 232, q, 'lm'); }
      s += K.l(AS.cx, 8, AS.cx, y, 'lm') + K.r(140, y, 60, 50, 'fc', 4) + K.l(170, y + 6, 170, y + 44, 'ls') + K.t(170, y + 66, `${p.m} kg`, 's tm');
      s += K.t(54, 110, 'sube parejo', 's tm') + K.t(54, 127, `a ${p.v0} m/s`, 's tm');
      s += K.ar(AS.cx, y, AS.cx, y - v.T / p.max * AS.e, 'la gr');
      s += K.f(f, K.ar(AS.cx + 14, y + 50, AS.cx + 14, y + 50 + W / p.max * AS.e, 'lf gr') + K.t(AS.cx + 22, y + 50 + W / p.max * AS.e - 6, 'peso', 's tf', 'start')
        + K.t(282, 104, 'un segundo', 's tm') + K.t(282, 120, 'después va a', 's tm') + K.t(282, 140, `${sig(p.v0 + a)} m/s`, `s ${v.T === W ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.T > p.m * 10 ? 'Con el cable halando más que el peso sobra fuerza hacia arriba: el ascensor subiría cada vez más rápido, no parejo.'
      : 'Con el cable halando menos que el peso sobra fuerza hacia abajo: el ascensor iría frenando. Para subir parejo no puede sobrar nada.'),
    bien: (v, p) => `Pesa ${p.m} × 10 = ${mil(p.m * 10)} N. Subir parejo es no cambiar el movimiento: neta cero, el cable hala justo ${mil(p.m * 10)} N.`,
    lee: (v, p) => `$${r2(v.T)} - ${p.m * 10} = ${sig(v.T - p.m * 10)}$ N de fuerza neta`,
  });

  // Los patinadores: Ana empuja a Beto. Se arrastra la fuerza que recibe Ana: igual de grande, en sentido contrario.
  const PA = { ox: 104, e: 0.45 };
  const patin = (K, x, cls) => K.c(x, 98, 9, cls) + K.r(x - 9, 108, 18, 34, cls, 5) + K.l(x - 10, 146, x + 10, 146, 'lm gr') + K.c(x - 6, 150, 2.5, 'fk') + K.c(x + 6, 150, 2.5, 'fk');
  XG.tacto('movimiento-pares', {
    guia: G1('Estira la flecha de la fuerza que recibe Ana: escoge hacia dónde va y qué tan grande es.'),
    pie: 'Arrastra la punta de la fuerza sobre Ana.', alto: () => 204,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: -p.max, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [PA.ox + v.r * PA.e, 60], de: x => (x - PA.ox) / PA.e }],
    ok: (v, p) => v.r === -p.f,
    sol: p => ({ r: -p.f }), texto: p => `${p.f} N hacia la izquierda`,
    vivo: v => (Math.abs(v.r) < 1e-9 ? 'fuerza sobre Ana: 0 N' : `fuerza sobre Ana: ${r2(Math.abs(v.r))} N hacia la ${lado(v.r)}`),
    dib(v, K, p, f) {
      const aA = v.r / p.ma, aB = p.f / p.mb, xa = 142 + tope(aA * 15 * f * f, -90, 14), xb = 198 + aB * 15 * f * f;
      let s = K.l(14, 153, 326, 153, 'lm') + patin(K, xa, 'fG') + patin(K, xb, 'fA') + (f ? '' : K.l(xa + 9, 118, xb - 9, 118, 'lm gr'));
      s += K.t(60, 176, `Ana · ${p.ma} kg`, 's tg') + K.t(280, 176, `Beto · ${p.mb} kg`, 's ta');
      s += K.ar(236, 60, 236 + p.f * PA.e, 60, 'la gr') + K.t(236 + p.f * PA.e / 2, 48, `sobre Beto: ${p.f} N`, 's ta');
      s += K.l(PA.ox, 52, PA.ox, 68, 'lm') + K.ar(PA.ox, 60, PA.ox + v.r * PA.e, 60, 'lg gr') + K.t(PA.ox, 30, 'sobre Ana', 's tg');
      s += K.f(f, K.t(60, 194, `${sig(Math.abs(aA))} m/s²`, `s ${v.r === -p.f ? 'to' : 'tf'}`) + K.t(280, 194, `${sig(aB)} m/s²`, 's to'));
      return s;
    },
    aviso: (v, p) => (v.r === 0 ? 'Nadie empuja sin que lo empujen: si Ana empuja a Beto, Beto empuja a Ana. Esa fuerza actúa sobre ella y no se anula con la otra, que actúa sobre él.'
      : v.r > 0 ? 'La fuerza que recibe Ana va en sentido contrario a la que ella le hace a Beto: se separan, no se van juntos.'
        : 'Las dos fuerzas del par son igual de grandes, pesen lo que pesen los patinadores. Lo que cambia con la masa es cuánto acelera cada uno.'),
    bien: (v, p) => `Beto la empuja con ${p.f} N hacia la izquierda. Ana acelera ${p.f} ÷ ${p.ma} = ${r2(p.f / p.ma)} m/s² y Beto, ${p.f} ÷ ${p.mb} = ${r2(p.f / p.mb)}: misma fuerza, distinta masa.`,
    lee: (v, p) => `$${p.f} \\div ${p.ma} = ${r2(p.f / p.ma)}$ y $${p.f} \\div ${p.mb} = ${r2(p.f / p.mb)}$ m/s²`,
  });

  // El roce escondido: las fotos del velocímetro dicen cuánto acelera la caja; de ahí sale la neta y, con el empuje, el roce.
  const RO = { e: 1.2 };
  const roA = p => p.vs[1] - p.vs[0];
  XG.tacto('movimiento-roce-oculto', {
    guia: G1('Estira hacia la izquierda la flecha del roce hasta la fuerza que explica las fotos.'),
    pie: 'Arrastra la punta de la flecha del roce.', alto: () => 204,
    ini: () => ({ r: 0 }),
    asas: p => [{ k: 'r', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [150 - v.r * RO.e, 150], de: x => (150 - x) / RO.e }],
    ok: (v, p) => v.r === p.emp - p.m * roA(p),
    sol: p => ({ r: p.emp - p.m * roA(p) }), texto: p => `roce de ${p.emp - p.m * roA(p)} N`,
    vivo: v => `roce: ${r2(v.r)} N hacia la izquierda`,
    dib(v, K, p, f) {
      let s = '';
      p.vs.forEach((q, i) => { s += K.r(14 + i * 80, 10, 72, 40, 'fc', 6) + K.t(50 + i * 80, 26, `a los ${i} s`, 's tm') + K.t(50 + i * 80, 43, `${q} m/s`, 's'); });
      s += K.l(14, 164, 326, 164, 'lm') + K.r(150, 124, 40, 40, 'fc', 4) + K.t(170, 118, `${p.m} kg`, 's tm');
      s += K.ar(190, 138, 190 + p.emp * RO.e, 138, 'la gr') + K.t(190 + p.emp * RO.e / 2, 128, `empuje ${p.emp} N`, 's ta');
      s += K.ar(150, 150, 150 - v.r * RO.e, 150, 'lf gr');
      const neta = p.emp - v.r;
      s += K.f(f, K.t(170, 192, `neta ${sig(neta)} N: ganaría ${sig(neta / p.m)} m/s cada segundo`, `s ${v.r === p.emp - p.m * roA(p) ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `Con ese roce la neta sería de ${sig(p.emp - v.r)} N y la caja ganaría ${sig((p.emp - v.r) / p.m)} m/s cada segundo. Las fotos muestran otra cosa: mira cuánto gana de una a la siguiente.`,
    bien: (v, p) => `Gana ${roA(p)} m/s cada segundo: la neta es ${p.m} × ${roA(p)} = ${p.m * roA(p)} N. Como la empujan con ${p.emp} N, el roce se lleva ${p.emp} − ${p.m * roA(p)} = ${p.emp - p.m * roA(p)} N.`,
    lee: (v, p) => `$(${p.emp} - ${r2(v.r)}) \\div ${p.m} = ${sig((p.emp - v.r) / p.m)}$ m/s²`,
  });

  // La moto que frena: se escoge la fuerza de los frenos para que quede quieta justo a tiempo. Encadena a = Δv ÷ t con F = m · a.
  const fmR = p => F => 60 + F / p.max * 200;
  XG.ensayo('movimiento-frena-moto', {
    guia: G1('Mueve la palanca para escoger la fuerza de los frenos y toca ▶: la moto frena.'),
    pie: 'Escoge la fuerza de los frenos y lanza.', alto: () => 222, ms: 2800,
    lanza: () => [312, 196],
    ini: () => ({ F: 0 }),
    asas: p => { const R = fmR(p); return [{ k: 'F', min: 0, max: p.max, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [R(v.F), 190], de: x => (x - 60) / 200 * p.max }]; },
    logra: (v, p) => v.F * p.T === p.m * p.v0,
    resultado(v, p) {
      const a = v.F / p.m, vf = r2(p.v0 - a * p.T);
      return v.F * p.T === p.m * p.v0 ? `Pierde ${r2(a)} m/s cada segundo y queda quieta justo a los ${p.T} s.`
        : vf > 0 ? `Con ${mil(v.F)} N pierde ${r2(a)} m/s cada segundo: a los ${p.T} s todavía iba a ${vf} m/s.` : `Con ${mil(v.F)} N pierde ${r2(a)} m/s cada segundo: quedó quieta a los ${r2(p.v0 / a)} s, antes de tiempo.`;
    },
    sol: p => ({ F: p.m * p.v0 / p.T }), texto: p => `${mil(p.m * p.v0 / p.T)} N`,
    aviso: () => 'Primero halla cuánta velocidad tiene que perder en cada segundo para llegar a cero a tiempo: esa es la aceleración. La fuerza es la masa por esa aceleración.',
    bien: (v, p) => `Debe perder ${p.v0} ÷ ${p.T} = ${r2(p.v0 / p.T)} m/s cada segundo. Fuerza = ${p.m} × ${r2(p.v0 / p.T)} = ${mil(p.m * p.v0 / p.T)} N.`,
    lee: (v, p) => `$${r2(v.F)} \\div ${p.m} = ${r2(v.F / p.m)}$ m/s cada segundo`,
    dib(v, K, p, t, mem) {
      const R = fmR(p), a = v.F / p.m, ts = a > 0 ? Math.min(p.T, p.v0 / a) : p.T, tau = Math.min(p.T * t, ts), x = p.v0 * tau - a * tau * tau / 2, vel = Math.max(0, p.v0 - a * tau), X = m => 20 + tope(m, 0, 100) * 2.95;
      let s = K.t(14, 22, `moto con conductor: ${p.m} kg · va a ${p.v0} m/s`, 's', 'start') + K.t(14, 40, `debe quedar quieta justo a los ${p.T} s`, 's tg', 'start');
      s += K.r(14, 84, 312, 22, 'fz', 5) + K.l(20, 95, 320, 95, 'lm d');
      for (let m = 0; m <= 100; m += 20) s += K.l(X(m), 106, X(m), 111, 'lm') + K.t(X(m), 124, m, 's tm');
      mem.rastros.forEach(q => { const qa = q.v.F / p.m, qt = qa > 0 ? Math.min(p.T, p.v0 / qa) : p.T; s += K.c(X(p.v0 * qt - qa * qt * qt / 2), 95, 4, 'fM rastro'); });
      s += K.r(X(x) - 13, 80, 26, 8, 'fA', 3) + K.c(X(x) - 10, 92, 5, 'fk') + K.c(X(x) + 10, 92, 5, 'fk') + K.c(X(x) + 2, 73, 4, 'fG');
      if (t > 0) s += K.r(80, 134, 180, 24, t >= 1 ? (v.F * p.T === p.m * p.v0 ? 'bien' : 'mal') : 'fc', 4) + K.t(170, 150, `${n1(p.T * t).toFixed(1)} s · va a ${n1(vel).toFixed(1)} m/s`, 's');
      s += K.t(160, 174, `los frenos hacen ${mil(v.F)} N`, 's ta') + K.l(60, 190, 260, 190, 'lm gr');
      for (let q = 0; q <= p.max; q += p.paso * 5) s += K.l(R(q), 186, R(q), 194, 'lm');
      return s;
    },
  });

  // En movimiento: sobre la caja actúan dos fuerzas; se estira la que falta para que el movimiento no cambie y se suelta.
  const suma = t => t.fs.reduce((a, b) => a + b, 0);
  XG.suelta('movimiento-equilibra-flecha', {
    guia: G1('Estira la flecha que falta, hacia un lado o hacia el otro, y suéltala: se ve qué le pasa a la caja.'),
    alto: 200, ms: 1700, pie: 'Estira la fuerza que falta y suelta.',
    asa: () => ({ min: -150, max: 150, paso: 5, ini: 0, cara: XG.asa.h, en: x => [170 + x, 122], de: px => px - 170 }),
    meta: t => -suma(t),
    dib(t, x, K, p, f) {
      const neta = suma(t) + x, dx = tope(neta * 0.6 * f * f, -90, 90), cx = 170 + dx;
      let s = K.l(14, 142, 326, 142, 'lm') + K.r(cx - 20, 102, 40, 40, 'fc', 4);
      t.fs.forEach((F, i) => {
        const y = 44 + i * 26, x0 = cx + (F > 0 ? 20 : -20), x1 = x0 + F * 0.9;
        s += K.l(x0, y, x0, 102, 'ls') + K.ar(x0, y, x1, y, 'la gr') + K.t((x0 + x1) / 2, y - 7, `${Math.abs(F)} N`, 's ta');
      });
      if (f === 0) s += K.ar(170, 122, 170 + x, 122, 'lg gr') + K.t(170, 166, x ? `${Math.abs(x)} N hacia la ${lado(x)}` : 'la fuerza que falta', 's tg');
      if (f >= 1) s += sello(K, 170, 174, 220, neta === 0 ? 'neta cero: su movimiento no cambia' : `sobran ${Math.abs(neta)} N hacia la ${lado(neta)}`, neta === 0);
      return s;
    },
    falla: (t, x) => { const n = suma(t) + x; return `Con ${Math.abs(x)} N hacia la ${lado(x)} sobran ${Math.abs(n)} N hacia la ${lado(n)}: el movimiento cambiaría.`; },
    cuenta: t => `$${t.fs.map((F, i) => (i ? (F < 0 ? `- ${-F}` : `+ ${F}`) : sig(F).replace('−', '-'))).join(' ')} ${suma(t) > 0 ? `- ${suma(t)}` : `+ ${-suma(t)}`} = 0$`,
  });

  // ══ icf-cn-movimiento-3 · Gravedad ══

  // El robot explorador en la Luna: la masa se queda; el peso baja a la sexta parte. Dos reglas con su aguja.
  const BL = { y0: 196, h: 150 };
  const blY = (x, max) => BL.y0 - x / max * BL.h;
  XG.tacto('movimiento-bascula-luna', {
    guia: G1('Sube las dos agujas: lo que marcaría la balanza y lo que marcaría el dinamómetro en la Luna.'),
    pie: 'Arrastra las dos agujas.', alto: () => 222,
    ini: () => ({ m: 0, w: 0 }),
    asas: p => [{ k: 'm', min: 0, max: p.mmax, paso: p.mpaso, cara: XG.asa.v, en: v => [222, blY(v.m, p.mmax)], de: (x, y) => (BL.y0 - y) / BL.h * p.mmax },
      { k: 'w', min: 0, max: p.wmax, paso: p.wpaso, cara: XG.asa.v, en: v => [300, blY(v.w, p.wmax)], de: (x, y) => (BL.y0 - y) / BL.h * p.wmax }],
    ok: (v, p) => v.m === p.m && v.w === p.m * 10 / 6,
    sol: p => ({ m: p.m, w: p.m * 10 / 6 }), texto: p => `masa ${p.m} kg y peso ${p.m * 10 / 6} N`,
    vivo: v => `en la Luna: masa ${r2(v.m)} kg · peso ${r2(v.w)} N`,
    dib(v, K, p, f) {
      let s = K.r(14, 14, 138, 196, 'fc', 8) + K.t(83, 34, 'En la Tierra', 's') + K.l(83, 44, 83, 70, 'lm') + K.r(63, 70, 40, 34, 'fz', 5) + K.c(74, 82, 3.5, 'fA sn') + K.c(92, 82, 3.5, 'fA sn') + K.c(71, 108, 5, 'fk') + K.c(95, 108, 5, 'fk');
      s += K.t(24, 142, 'balanza', 's tm', 'start') + K.t(142, 142, `${p.m} kg`, 's', 'end') + K.t(24, 164, 'dinamómetro', 's tm', 'start') + K.t(142, 164, `${p.m * 10} N`, 's', 'end');
      s += K.t(24, 192, 'sus piezas: las mismas', 's tm', 'start');
      s += K.t(250, 20, 'En la Luna', 's') + K.t(206, 38, 'kg', 's tm') + K.t(284, 38, 'N', 's tm');
      s += K.l(206, BL.y0, 206, BL.y0 - BL.h, 'lm') + K.l(284, BL.y0, 284, BL.y0 - BL.h, 'lm');
      for (let q = 0; q <= p.mmax; q += p.mpaso) s += K.l(202, blY(q, p.mmax), 206, blY(q, p.mmax), 'lm') + (q % 10 ? '' : K.t(198, blY(q, p.mmax) + 4, q, 's tm', 'end'));
      for (let q = 0; q <= p.wmax; q += p.wpaso) s += K.l(280, blY(q, p.wmax), 284, blY(q, p.wmax), 'lm') + (q % 100 ? '' : K.t(276, blY(q, p.wmax) + 4, q, 's tm', 'end'));
      s += K.l(206, blY(v.m, p.mmax), 222, blY(v.m, p.mmax), 'la gr') + K.l(284, blY(v.w, p.wmax), 300, blY(v.w, p.wmax), 'la gr');
      s += K.f(f, K.c(206, blY(p.m, p.mmax), 4.5, v.m === p.m ? 'fo' : 'fF') + K.c(284, blY(p.m * 10 / 6, p.wmax), 4.5, v.w === p.m * 10 / 6 ? 'fo' : 'fF'));
      return s;
    },
    aviso: (v, p) => (v.m !== p.m ? 'La masa es la cantidad de materia: el robot no perdió piezas en el viaje. Lo que cambia con el lugar es la fuerza con que lo atraen.'
      : v.w >= p.m * 10 ? 'En la Luna la gravedad es más débil que en la Tierra: la misma masa es atraída con mucha menos fuerza.' : 'En la Luna el peso es cerca de la sexta parte del que tiene en la Tierra: reparte el peso de aquí entre seis.'),
    bien: (v, p) => `La masa sigue en ${p.m} kg: tiene la misma materia. El peso baja a la sexta parte: ${p.m * 10} ÷ 6 = ${p.m * 10 / 6} N.`,
    lee: (v, p) => `$${p.m * 10} \\div 6 = ${p.m * 10 / 6}$ N`,
  });

  // La llave en la estación: todo cae junto. Se pone la llave donde estará un segundo después de soltarla.
  const cbY = k => 188 - k * 34;
  XG.tacto('movimiento-cabina-cae', {
    guia: G1('Baja la llave hasta donde estará, dentro de la estación, un segundo después de que la suelten.'),
    pie: 'Arrastra la llave dentro de la estación.', alto: () => 232, vive: true,
    ini: p => ({ k: p.ini }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.v, en: v => [210, cbY(v.k)], de: (x, y) => (188 - y) / 34 }],
    ok: (v, p) => v.k === p.mano,
    sol: p => ({ k: p.mano }), texto: () => 'a la altura de la mano que la soltó',
    dib(v, K, p, f, mem) {
      const c = mem.reloj || 0;
      let s = '';
      for (let i = 0; i < 8; i++) s += K.c(i % 2 ? 30 + (i * 13) % 40 : 270 + (i * 17) % 50, 226 - ((i * 47 + c * 26) % 220), 1.6, 'fn sn');
      s += K.r(90, 30, 160, 176, 'fc', 12) + K.c(124, 66, 20, 'fz') + K.arc(124, 96, 30, 50, 130, 'la') + K.r(196, 34, 28, 10, 'fz', 2);
      s += K.c(150, 100, 9, 'fG') + K.r(141, 110, 18, 36, 'fG', 6) + K.l(159, 116, 178, cbY(p.mano), 'lg gr') + K.c(180, cbY(p.mano), 3.5, 'fG') + K.l(144, 146, 138, 168, 'lg gr') + K.l(156, 146, 162, 168, 'lg gr');
      for (let k = 0; k <= p.n; k++) s += K.l(232, cbY(k), 240, cbY(k), 'lm');
      s += K.t(246, 48, 'techo', 's tm', 'end') + K.t(246, 202, 'piso', 's tm', 'end') + K.r(204, cbY(v.k) - 3, 14, 6, 'fA', 2) + K.c(201, cbY(v.k), 4.5, 'fA');
      s += K.t(170, 224, 'la estación da vueltas alrededor de la Tierra', 's tm');
      s += K.f(f, K.l(183, cbY(p.mano), 232, cbY(p.mano), 'lo d') + K.c(210, cbY(p.mano), 5, 'fo') + K.t(44, 110, 'todo cae', 's to') + K.t(44, 126, 'a la vez', 's to') + K.ar(44, 136, 44, 166, 'lo'));
      return s;
    },
    aviso: (v, p) => (v.k < p.mano ? 'La llave sí cae, pero el piso, la astronauta y toda la estación caen igual de rápido: el piso nunca la alcanza.'
      : 'Nada la empuja hacia arriba ni la deja atrás: cae, como todo en la estación. Piensa cuánto cae en ese mismo segundo la mano que la soltó.'),
    bien: () => 'La llave cae, y la mano, el piso y la estación caen lo mismo: vista desde adentro se queda flotando donde la soltaron. Sí hay gravedad; lo que no hay es un piso que la detenga.',
    lee: () => 'orbitar es caer sin llegar al suelo',
  });

  // La montaña de Newton: se escoge la velocidad de lado. Poca: cae. Mucha: se aleja. La justa: órbita circular.
  const OR = { cx: 150, cy: 135, R: 46, r0: 1.15 };
  const orbitas = new Map();
  const orbita = (k, p) => {
    const key = `${r2(k)}/${p.vc}`;
    if (orbitas.has(key)) return orbitas.get(key);
    let x = 0, y = OR.r0, vx = k / p.vc * Math.sqrt(1 / OR.r0), vy = 0, ang = 0, fin = 'tope', rmax = OR.r0;
    const pts = [[x, y]], dt = 0.01;
    for (let i = 0; i < 5000; i++) {
      const r = Math.hypot(x, y), g = -1 / (r * r * r);
      vx += g * x * dt; vy += g * y * dt;
      const nx = x + vx * dt, ny = y + vy * dt;
      ang += Math.abs(Math.atan2(x * ny - y * nx, x * nx + y * ny));
      x = nx; y = ny;
      const rr = Math.hypot(x, y); rmax = Math.max(rmax, rr);
      if (i % 4 === 3) pts.push([x, y]);
      if (rr < 1) { fin = 'cae'; break; }
      if (rr > 3.4) { fin = 'lejos'; break; }
      if (ang >= 2 * Math.PI) { fin = 'vuelta'; break; }
    }
    const o = { pts, fin, ang, rmax };
    if (orbitas.size > 60) orbitas.clear();
    orbitas.set(key, o);
    return o;
  };
  const orPx = ([x, y]) => [OR.cx + x * OR.R, OR.cy - y * OR.R];
  const orTip = k => 160 + k * 14;
  XG.ensayo('movimiento-canon-orbita', {
    guia: G1('Estira la flecha para escoger la velocidad de lado y toca ▶: la bola sale desde la montaña.'),
    pie: 'Escoge la velocidad de lado y lanza la bola.', alto: () => 250, ms: 3000, intentos: 4,
    lanza: () => [312, 226],
    ini: p => ({ k: p.ini }),
    asas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [orTip(v.k), 82], de: x => (x - 160) / 14 }],
    logra: (v, p) => v.k === p.vc,
    resultado(v, p) {
      const o = orbita(v.k, p);
      return v.k === p.vc ? 'Dio la vuelta completa siempre a la misma altura: quedó en órbita circular.'
        : o.fin === 'cae' ? `Cayó al suelo: alcanzó a recorrer cerca del ${Math.round(o.ang / (2 * Math.PI) * 100)} % de la vuelta.`
          : o.fin === 'vuelta' ? 'No cayó, pero se alejó mucho más alto que la montaña: su órbita es un óvalo, no un círculo.' : 'No cayó: va tan rápido que se alejó hasta salirse del dibujo.';
    },
    sol: p => ({ k: p.vc }), texto: p => `unos ${p.vc} km/s`,
    aviso: () => 'A más velocidad de lado, más lejos cae. Si toca el suelo, le falta velocidad; si se aleja, le sobra: con la justa cae siguiendo la curva de la Tierra.',
    bien: (v, p) => `A unos ${p.vc} km/s la bola cae todo el tiempo, pero la Tierra se curva debajo de ella al mismo ritmo: nunca llega al suelo. Eso es estar en órbita.`,
    lee: v => `velocidad de lado: ${r2(v.k)} km/s`,
    dib(v, K, p, t, mem) {
      const o = orbita(v.k, p), n = t > 0 ? Math.max(2, Math.ceil(o.pts.length * t)) : 1, ya = o.pts.slice(0, n).map(orPx), [bx, by] = ya[ya.length - 1];
      let s = K.c(OR.cx, OR.cy, OR.R, 'fa') + K.t(OR.cx, OR.cy + 4, 'Tierra', 's') + K.p([[OR.cx - 7, OR.cy - OR.R + 3], [OR.cx, OR.cy - OR.R * OR.r0 + 1], [OR.cx + 7, OR.cy - OR.R + 3]], 'fz');
      s += K.t(14, 22, 'sin aire · desde una montaña altísima', 's tm', 'start');
      mem.rastros.forEach(q => { s += K.pl(orbita(q.v.k, p).pts.map(orPx), 'lm rastro'); });
      if (t === 0) s += K.ar(OR.cx + 4, 82, orTip(v.k), 82, 'la gr') + K.t(orTip(v.k), 62, `${r2(v.k)} km/s`, 's ta');
      else s += K.pl(ya, 'la gr');
      s += K.c(bx, by, 4.5, 'fG');
      if (t >= 1) s += sello(K, 76, 236, 130, v.k === p.vc ? 'órbita circular' : o.fin === 'cae' ? 'cayó al suelo' : 'se alejó', v.k === p.vc);
      return s;
    },
  });

  // Pluma y moneda en dos tubos: con aire la pluma se retrasa; al vacío llegan juntas.
  const pmY = k => 52 + k * 28;
  const pluma = (K, x, y, cls) => K.p([[x, y - 11], [x + 5, y - 2], [x + 2, y + 9], [x - 2, y + 9], [x - 5, y - 2]], cls) + K.l(x, y - 9, x, y + 13, 'lm');
  XG.tacto('movimiento-pluma-moneda', {
    guia: G1('En cada tubo, baja la pluma hasta donde estará cuando la moneda toque el fondo.'),
    pie: 'Arrastra la pluma de cada tubo.', alto: () => 226, vive: true,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', 122], ['b', 262]].map(([k, x]) => ({ k, min: 0, max: p.n, paso: 1, inv: true, cara: XG.asa.v, en: v => [x, pmY(v[k])], de: (q, y) => (y - 52) / 28 })),
    ok: (v, p) => v.b === p.n && v.a >= 1 && v.a < p.n,
    sol: p => ({ a: 2, b: p.n }), texto: () => 'al vacío llegan juntas; con aire la pluma va retrasada',
    dib(v, K, p, f, mem) {
      const c = mem.reloj || 0, ym = 52 + (pmY(p.n) - 52) * f * f;
      let s = K.t(100, 24, 'con aire', 's') + K.t(240, 24, 'al vacío', 's');
      [70, 210].forEach(x => { s += K.r(x, 36, 60, 172, 'fc', 8) + K.r(x - 4, 30, 68, 8, 'fz', 3) + K.r(x - 4, 206, 68, 8, 'fz', 3); });
      if (!f) for (let i = 0; i < 9; i++) s += K.c(76 + (i * 23 + Math.sin(c * 1.3 + i) * 5 + 50) % 48, 46 + (i * 37 + c * 9) % 152, 1.8, 'fA sn');
      s += K.c(84, ym, 6, 'fg') + K.c(224, ym, 6, 'fg') + pluma(K, 104, pmY(v.a), 'fG') + pluma(K, 244, pmY(v.b), 'fG');
      s += K.f(f, K.c(104, 52 + (pmY(2) - 52) * f, 4, v.a >= 1 && v.a < p.n ? 'fo' : 'fF') + K.c(244, ym, 4, v.b === p.n ? 'fo' : 'fF'));
      return s;
    },
    aviso: (v, p) => (v.b !== p.n ? 'En el tubo al vacío no hay aire que frene a la pluma: nada distingue su caída de la de la moneda.'
      : v.a >= p.n ? 'En el tubo con aire, el aire frena mucho más a la pluma que a la moneda: no pueden llegar juntas.' : 'La pluma también cae en el aire, solo que más despacio: no se queda arriba.'),
    bien: () => 'Sin aire, pluma y moneda caen igual y llegan juntas. Con aire la pluma va retrasada: el aire la frena más en proporción a su peso; no es que la gravedad la hale menos.',
    lee: () => 'sin aire, la masa no cambia la caída',
  });

  // El pozo: la piedra tarda tantos segundos en tocar el agua. Se pone el nivel del agua y se suelta la piedra.
  const pzY = d => 44 + d * 2.2;
  XG.ensayo('movimiento-pozo', {
    guia: G1('Sube o baja el nivel del agua y toca ▶: la piedra cae y el cronómetro mide.'),
    pie: 'Pon el nivel del agua y suelta la piedra.', alto: () => 250, ms: 2400,
    lanza: () => [300, 222],
    ini: p => ({ d: p.paso }),
    asas: p => [{ k: 'd', min: p.paso, max: p.max, paso: p.paso, inv: true, cara: XG.asa.v, en: v => [160, pzY(v.d)], de: (x, y) => (y - 44) / 2.2 }],
    logra: (v, p) => v.d === 5 * p.T * p.T,
    resultado(v, p) {
      const tf = Math.sqrt(v.d / 5);
      return `Con el agua a ${r2(v.d)} m, la piedra tardó ${n1(tf).toFixed(1)} s${v.d === 5 * p.T * p.T ? ': justo lo que marcó el cronómetro' : tf < p.T ? ': menos de lo que marcó el cronómetro' : ': más de lo que marcó el cronómetro'}.`;
    },
    sol: p => ({ d: 5 * p.T * p.T }), texto: p => `el agua está a ${5 * p.T * p.T} m`,
    aviso: () => 'La piedra no baja a una sola velocidad: parte de cero y va cada vez más rápido. Halla con qué velocidad llega, saca la media entre el comienzo y el final, y multiplícala por el tiempo.',
    bien: (v, p) => `A los ${p.T} s va a ${p.T} × 10 = ${10 * p.T} m/s. Su media es (0 + ${10 * p.T}) ÷ 2 = ${5 * p.T} m/s: en ${p.T} s baja ${5 * p.T} × ${p.T} = ${5 * p.T * p.T} m.`,
    lee: (v, p) => `$\\dfrac{0 + ${10 * p.T}}{2} \\cdot ${p.T} = ${5 * p.T * p.T}$ m`,
    dib(v, K, p, t, mem) {
      const tf = Math.sqrt(Math.max(0, v.d) / 5), tau = tf * t, y = t > 0 ? pzY(5 * tau * tau) : 38;
      let s = K.l(14, 44, 326, 44, 'lm') + K.r(120, 44, 80, 190, 'fc', 0) + K.r(120, pzY(v.d), 80, 234 - pzY(v.d), 'fa', 0) + K.r(110, 30, 14, 14, 'fz', 2) + K.r(196, 30, 14, 14, 'fz', 2);
      for (let d = 0; d <= p.max; d += 10) s += K.l(120, pzY(d), 127, pzY(d), 'lm') + K.t(112, pzY(d) + 4, d, 's tm', 'end');
      s += K.t(60, 28, 'hondo, en m', 's tm');
      mem.rastros.forEach(q => { s += K.l(132, pzY(q.v.d), 200, pzY(q.v.d), 'lm rastro'); });
      s += K.c(160, y, 5, 'fk');
      s += K.r(218, 56, 108, 54, 'fz', 6) + K.t(272, 74, 'cronómetro: toca', 's tc') + K.t(272, 92, `el agua a los ${p.T} s`, 's tc');
      s += K.t(272, 132, 'sin aire: gana', 's tm') + K.t(272, 148, '10 m/s cada segundo', 's tm');
      if (t > 0) s += K.r(226, 162, 92, 26, t >= 1 ? (v.d === 5 * p.T * p.T ? 'bien' : 'mal') : 'fc', 4) + K.t(272, 180, `${n1(tau).toFixed(1)} s`, 's');
      return s;
    },
  });

  // El saco que se lanza hacia abajo desde un globo: ya sale con velocidad y gana 10 m/s cada segundo.
  const SG = p => PL(44, 196, 270, 150, p.xm, p.ym);
  XG.tacto('movimiento-saco-globo', {
    guia: G1('Sube los tres puntos hasta la velocidad que lleva el saco en cada instante.'),
    pie: 'Arrastra los tres puntos de la gráfica.', alto: () => 232,
    ini: () => ({ a: 0, b: 0, c: 0 }),
    asas: p => { const g = SG(p); return VK.map((k, i) => ({ k, min: 0, max: p.ym, paso: p.paso, cara: XG.asa.v, en: v => [g.X(p.ts[i]), g.Y(v[k])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => p.ts.every((t, i) => v[VK[i]] === p.v0 + 10 * t),
    sol: p => Object.fromEntries(p.ts.map((t, i) => [VK[i], p.v0 + 10 * t])), texto: p => p.ts.map(t => `${p.v0 + 10 * t} m/s`).join(', '),
    dib(v, K, p, f) {
      const g = SG(p), pts = [[0, p.v0], ...p.ts.map((t, i) => [t, v[VK[i]]])];
      let s = rejilla(K, g, 1, 10, { ex: 'segundos' }) + K.t(g.x0 - 5, 38, 'm/s', 's tm', 'end');
      s += K.c(84, 68, 15, 'fG') + K.l(76, 81, 80, 96, 'lm') + K.l(92, 81, 88, 96, 'lm') + K.r(78, 96, 12, 9, 'fz', 2) + K.r(98, 104, 7, 8, 'fk', 2) + K.ar(101, 114, 101, 128, 'lm');
      s += K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), 'la gr') + K.c(g.X(0), g.Y(p.v0), 5, 'fA') + K.t(g.X(0) + 9, g.Y(p.v0) - 8, `sale a ${p.v0} m/s`, 's ta', 'start');
      p.ts.forEach((t, i) => { s += K.f(f, K.c(g.X(t), g.Y(p.v0 + 10 * t), 4.5, v[VK[i]] === p.v0 + 10 * t ? 'fo' : 'fF')); });
      return s;
    },
    aviso: (v, p) => (p.ts.every((t, i) => v[VK[i]] === 10 * t) ? 'Así sería si el saco se soltara desde el reposo. Pero ya salía con velocidad: a lo que gana en la caída súmale la que traía.'
      : 'Sin aire, cada segundo gana 10 m/s: junta lo que gana en esos segundos y súmalo a la velocidad con que salió.'),
    bien: (v, p) => `Sale a ${p.v0} m/s y gana 10 cada segundo: ${p.ts.map(t => `${p.v0} + ${10 * t} = ${p.v0 + 10 * t}`).join(', ')} m/s.`,
    lee: (v, p) => `$v = ${p.v0} + 10\\,t$`,
  });

  // En movimiento: se lleva el cronómetro al instante pedido y se suelta el objeto: cae de verdad (v = 10 t, d = 5 t²).
  const SR = { S: t => 40 + t * 45 };
  XG.suelta('movimiento-suelta-reloj', {
    guia: G1('Lleva la marca del cronómetro al instante que pide el reto y suéltala: el objeto cae.'),
    alto: 200, ms: 2000, pie: 'Lleva el cronómetro al instante y suelta.',
    asa: () => ({ min: 0, max: 6, paso: 0.5, ini: 0, cara: XG.asa.h, en: x => [SR.S(x), 172], de: px => (px - 40) / 45 }),
    meta: t => (t.tipo === 'v' ? t.val / 10 : Math.sqrt(t.val / 5)),
    dib(t, x, K, p, f) {
      const tau = x * f, d = 5 * tau * tau, vel = 10 * tau, Y = m => 22 + m * 0.68, logro = t.tipo === 'v' ? 10 * x : 5 * x * x;
      let s = K.r(250, 14, 76, 8, 'fz', 2) + K.l(288, 22, 288, 146, 'ls');
      for (let m = 0; m <= 180; m += 30) s += K.l(288, Y(m), 294, Y(m), 'lm') + (m % 60 ? '' : K.t(300, Y(m) + 4, m, 's tm', 'start'));
      s += K.c(276, Y(Math.min(180, d)), 5, 'fk') + K.t(276, 158, 'm', 's tm');
      s += K.r(14, 14, 200, 30, 'fg', 6) + K.t(114, 34, t.tipo === 'v' ? `reto: que vaya a ${t.val} m/s` : `reto: que haya bajado ${t.val} m`, 's');
      s += K.t(24, 72, `tiempo: ${n1(tau).toFixed(1)} s`, 's tm', 'start') + K.t(24, 92, `va a ${n1(vel).toFixed(1)} m/s`, 's', 'start') + K.t(24, 112, `ha bajado ${n1(d).toFixed(1)} m`, 's', 'start');
      if (f >= 1) s += sello(K, 114, 136, 150, t.tipo === 'v' ? `${r2(logro)} m/s` : `${r2(logro)} m`, Math.abs(logro - t.val) < 1e-6);
      s += K.l(40, 172, 310, 172, 'lm gr');
      for (let q = 0; q <= 6; q++) s += K.l(SR.S(q), 167, SR.S(q), 177, 'lm') + K.t(SR.S(q), 194, q, 's tm');
      s += K.t(326, 194, 's', 's tm', 'end');
      return s;
    },
    falla: (t, x) => (t.tipo === 'v' ? `A los ${x} s va a ${r2(10 * x)} m/s, no a ${t.val}.` : `A los ${x} s ha bajado ${r2(5 * x * x)} m, no ${t.val}.`),
    cuenta: t => { const m = t.tipo === 'v' ? t.val / 10 : Math.sqrt(t.val / 5); return t.tipo === 'v' ? `$${t.val} \\div 10 = ${r2(m)}$ s` : `media $${r2(5 * m)}$ m/s: $${r2(5 * m)} \\cdot ${r2(m)} = ${t.val}$ m`; },
  });

  return { PL, rejilla, orbita };
})();
