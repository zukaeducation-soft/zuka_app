// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/games/conjuntos-kit.js
// Piezas de dibujo del mundo «Teoría de Conjuntos» (spec 2026-11-26-conjuntos-lamina). Todos los juegos del mundo
// usan el lenguaje de su lámina: el universo es un panel, cada conjunto una membrana (curva con brillo y relleno
// translúcido), cada elemento una píldora, y abajo una franja con la escritura formal en letra de libro.
// Va después de kit.js (usa fitText, drawTile, inkOn).
const SK = (() => {
  const SERIF = 'serif';   // una sola familia: p5 pone comillas a los nombres con espacios
  const al = (p, col, a) => { const c = p.color(col); c.setAlpha(a); return c; };
  // Colores de los conjuntos A, B y C: `line` para la curva y el relleno, `ink` para escribir su nombre.
  const sets = C => [{ line: C.mint, ink: C.Q }, { line: C.coral, ink: C.I }, { line: C.sky, ink: C.Z }];
  // Valor dibujado que se acerca suave a su destino (solo para dibujar; la lógica usa el valor real).
  const ease = (o, k, to, dt, sp = 13) => { const v = o[k] ?? to; return (o[k] = Math.abs(to - v) < 0.4 ? to : v + (to - v) * Math.min(1, dt * sp)); };
  const dash = (p, on) => p.drawingContext.setLineDash?.(on ? [5, 4] : []);

  // Texto en cursiva de libro (nombres de conjuntos, notación corta). Deja puesta la letra del juego.
  function serif(p, txt, x, y, size, col, maxW) {
    p.noStroke(); p.fill(col); p.textFont(SERIF); p.textStyle(p.BOLDITALIC); p.textAlign(p.CENTER, p.CENTER); p.textSize(size);
    if (maxW) while (size > 9 && p.textWidth(txt) > maxW) p.textSize(--size);
    p.text(txt, x, y);
    p.textFont('system-ui'); p.textStyle(p.BOLD);
  }
  // Panel (el universo, una pizarra): tarjeta translúcida con borde fino. o = { col, r, u (rótulo U), alpha }.
  function panel(p, C, b, o = {}) {
    p.stroke(o.col ?? C.line); p.strokeWeight(o.col ? 1.6 : 1); p.fill(al(p, C.card, o.alpha ?? 225)); p.rect(b.x, b.y, b.w, b.h, o.r ?? 14);
    if (o.u) serif(p, 'U', b.x + 14, b.y + 14, 14, C.mute);
  }
  // Membrana: la curva de un conjunto, con brillo por fuera y relleno translúcido. o = { fill (alfa), w, dash }.
  function membrane(p, C, cx, cy, rx, ry, col, o = {}) {
    p.noFill(); p.stroke(al(p, col, 36)); p.strokeWeight(9); p.ellipse(cx, cy, 2 * rx, 2 * ry);
    p.fill(al(p, col, o.fill ?? 34)); p.stroke(col); p.strokeWeight(o.w ?? 2);
    if (o.dash) dash(p, true);
    p.ellipse(cx, cy, 2 * rx, 2 * ry);
    dash(p, false); p.noStroke();
  }
  // Nombre de un conjunto: letra en cursiva dentro de un disco con el borde de su color.
  function tag(p, C, txt, x, y, set, size = 15) {
    p.stroke(set.line); p.strokeWeight(1.5); p.fill(C.card); p.circle(x, y, size + 13);
    serif(p, txt, x, y, size, set.ink);
  }
  // Píldora de un elemento. o = { state: 'idle' | 'on' | 'ok' | 'bad' | 'ghost', col (color del conjunto), sel, k, size, ink }.
  function chip(p, C, b, txt, o = {}) {
    const k = o.k ?? 1, w = b.w * k, h = b.h * k, x = b.x + (b.w - w) / 2, y = b.y + (b.h - h) / 2, r = Math.min(h / 2, o.r ?? 99);
    const st = o.state ?? 'idle', col = st === 'bad' ? C.bad : st === 'ok' ? C.ok : o.col ?? C.mint;
    if (st === 'ghost') { p.noFill(); p.stroke(C.line); p.strokeWeight(1.2); dash(p, true); p.rect(x, y, w, h, r); dash(p, false); p.noStroke(); return; }
    if (o.sel) { p.noFill(); p.stroke(C.brand); p.strokeWeight(2); p.rect(x - 3, y - 3, w + 6, h + 8, r + 3); }
    p.noStroke(); p.fill(st === 'idle' ? C.line : al(p, col, 150)); p.rect(x, y + 2, w, h, r);
    p.fill(C.halo); p.rect(x, y, w, h, r);
    if (st !== 'idle') { p.fill(al(p, col, 56)); p.rect(x, y, w, h, r); }
    p.noFill(); p.stroke(st === 'idle' ? C.line : col); p.strokeWeight(st === 'idle' ? 1 : 1.6); p.rect(x, y, w, h, r);
    p.noStroke();
    if (txt != null && txt !== '') {
      p.fill(o.ink ?? C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
      fitText(p, String(txt), b.x + b.w / 2, b.y + b.h / 2 + 1, w - 12, o.size ?? 13, h - 4);
    }
  }
  // Franja de escritura formal: tarjeta con barra de color, rótulo pequeño y la fórmula (TeX entre $…$).
  // o = { kicker, raw (rótulo sin pasar a mayúsculas), col, ink, size, right (ancho reservado a la derecha) }.
  function formal(p, C, b, tex, o = {}) {
    panel(p, C, b, { r: 12 });
    p.noStroke(); p.fill(o.col ?? C.mint); p.rect(b.x + 1, b.y + 9, 3, b.h - 18, 2);
    const w = b.w - 26 - (o.right ?? 0), cx = b.x + 16 + w / 2;
    if (o.kicker) {
      const ctx = p.drawingContext;
      p.fill(C.mute); p.textStyle(p.BOLD); p.textAlign(p.LEFT, p.CENTER); p.textSize(10);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
      p.text(o.raw ? String(o.kicker) : String(o.kicker).toUpperCase(), b.x + 14, b.y + 13);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
    p.fill(o.ink ?? C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
    fitText(p, tex, cx, b.y + b.h / 2 + (o.kicker ? 8 : 1), w, o.size ?? 19, b.h - (o.kicker ? 24 : 10));
  }
  // Rótulo del enunciado: barrita del color del mundo y texto en versalitas.
  function kicker(p, C, txt, x, y) { drawKicker(p, C, txt, x, y, { bar: C.mint, col: C.Q }); p.noStroke(); }
  // Zonas de un Venn de círculos (máscara de bits: 1 = A, 2 = B, 4 = C; 0 = fuera de todos), recortadas con su borde
  // exacto. o = { col, alpha } rellena; con o.hatch, raya en diagonal (marca una zona sin taparla). Se pinta con el
  // contexto del lienzo y no con p.fill: al salir del recorte el contexto vuelve a su color anterior, y p5, que recuerda
  // el último relleno, se saltaría el siguiente p.fill del mismo color.
  function zones(p, box, circles, masks, o = {}) {
    const css = al(p, o.col, o.alpha ?? 255).toString();
    const ctx = p.drawingContext;
    for (const m of masks) {
      ctx.save(); ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(box.x, box.y, box.w, box.h, 14); else ctx.rect(box.x, box.y, box.w, box.h);
      ctx.clip();
      circles.forEach((c, k) => {
        const inn = !!(m & (1 << k));
        ctx.beginPath(); if (!inn) ctx.rect(box.x, box.y, box.w, box.h);
        ctx.moveTo(c.x + c.r, c.y); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.clip(inn ? 'nonzero' : 'evenodd');
      });
      if (o.hatch) {
        ctx.strokeStyle = css; ctx.lineWidth = 1.6; ctx.setLineDash([]); ctx.beginPath();
        for (let i = -box.h; i < box.w; i += o.gap ?? 9) { ctx.moveTo(box.x + i, box.y + box.h); ctx.lineTo(box.x + i + box.h, box.y); }
        ctx.stroke();
      } else { ctx.fillStyle = css; ctx.fillRect(box.x, box.y, box.w, box.h); }
      ctx.restore();
    }
  }
  // Zona de un punto en un Venn de círculos (máscara de bits).
  const maskAt = (circles, x, y) => circles.reduce((m, c, k) => m | (Math.hypot(x - c.x, y - c.y) < c.r ? 1 << k : 0), 0);
  // Dos círculos cruzados dentro de una caja.
  function venn2(box, k = 0.6, dy = 0) {
    const r = Math.min(box.w / (2 + 2 * k + 0.5), box.h / 2.35), cx = box.x + box.w / 2, cy = box.y + box.h / 2 + dy;
    return [{ x: cx - r * k, y: cy, r }, { x: cx + r * k, y: cy, r }];
  }
  // Lista por extensión en TeX: setTex('V', ['a', 'e']) → «$V = \{\text{a}, \text{e}\}$»; vacía → llaves vacías.
  const setTex = (name, xs) => `$${name} = \\{${xs.length ? xs.map(x => `\\text{${x}}`).join(', ') : '\\ \\ '}\\}$`;

  return { al, sets, ease, serif, panel, membrane, tag, chip, formal, kicker, zones, maskAt, venn2, setTex };
})();
;
//#archivo js/games/dibuja-intervalo.js
// Dibuja el intervalo (lección 1.1): dos asas sobre la recta que se arrastran (ajuste a enteros);
// tocar un asa alterna extremo lleno (incluido) / vacío (excluido). El conjunto se muestra en notación.
// params = { min, max, a, b, aClosed, bClosed, set (texto) }
// state = { left, right, leftClosed, rightClosed }  (las asas pueden cruzarse; se normalizan al calificar)

GAMES['dibuja-intervalo'] = (() => {
  const norm = s => (s.left <= s.right
    ? s
    : { left: s.right, right: s.left, leftClosed: s.rightClosed, rightClosed: s.leftClosed });

  function grade(state, params) {
    const s = norm({ left: 0, right: 0, ...state });
    const ok = s.left === params.a && s.right === params.b && s.leftClosed === params.aClosed && s.rightClosed === params.bClosed;
    const br = (c, side) => (side === 'l' ? (c ? '[' : '(') : (c ? ']' : ')'));
    return { ok, solution: `$${br(params.aClosed, 'l')}${params.a},\\ ${params.b}${br(params.bClosed, 'r')}$` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { left: params.min + 1, right: params.max - 1, leftClosed: true, rightClosed: true };
    let locked = false, map = null, lineY = 0, W = 0, drag = null, moved = false;
    const R = 13;

    function layout(w, h) { W = w; lineY = h * 0.55; map = lineMap(params.min, params.max, 26, w - 26); }
    const handleX = k => map.toPx(st[k]);

    const m = mountSketch(host, (p, size) => {
      p.setup = () => {
        p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h);
        // Las asas ya forman un intervalo válido: se puede comprobar desde que el lienzo existe.
        api.ready(true);
      };
      p.onResize = () => layout(size.w, size.h);

      function handle(x, closed, color) {
        p.stroke(color); p.strokeWeight(3); p.fill(closed ? color : C.bg); p.circle(x, lineY, R * 2);
      }

      p.draw = () => {
        p.background(C.bg);
        const lo = Math.min(st.left, st.right), hi = Math.max(st.left, st.right);
        // Enunciado y notación que se va armando.
        drawKicker(p, C, 'Dibuja el conjunto', W / 2, 16, { center: true });
        p.noStroke(); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD);
        p.fill(C.ink); p.textSize(22); p.text(params.set, W / 2, 28);
        const s = norm(st), br = (c, side) => (side === 'l' ? (c ? '[' : '(') : (c ? ']' : ')'));
        drawPill(p, C, `${br(s.leftClosed, 'l')}${s.left}, ${s.right}${br(s.rightClosed, 'r')}`.replace(/-/g, '−'), W / 2, 78, C.sun, 18);
        // Segmento sombreado y recta.
        p.noStroke(); p.fill(C.sun + '73'); p.rect(map.toPx(lo), lineY - 12, map.toPx(hi) - map.toPx(lo), 24, 6);
        p.stroke(C.ink); p.strokeWeight(3); p.line(map.toPx(params.min) - 6, lineY, map.toPx(params.max) + 6, lineY);
        p.textAlign(p.CENTER, p.TOP); p.textSize(13); p.textStyle(p.BOLD);
        for (let v = params.min; v <= params.max; v++) {
          p.stroke(v === 0 ? C.sun : C.ink); p.strokeWeight(2); p.line(map.toPx(v), lineY - 7, map.toPx(v), lineY + 7);
          p.noStroke(); p.fill(v === 0 ? C.N : v < 0 ? C.I : C.ink); p.text(String(v).replace('-', '−'), map.toPx(v), lineY + 14);
        }
        if (locked) {
          // La respuesta correcta en verde, bajo las asas del estudiante.
          p.stroke(C.ok); p.strokeWeight(5); p.line(map.toPx(params.a), lineY + 40, map.toPx(params.b), lineY + 40);
          p.stroke(C.ok); p.strokeWeight(3); p.fill(params.aClosed ? C.ok : C.bg); p.circle(map.toPx(params.a), lineY + 40, 18);
          p.fill(params.bClosed ? C.ok : C.bg); p.circle(map.toPx(params.b), lineY + 40, 18);
        }
        p.stroke(C.brand); p.strokeWeight(5); p.line(map.toPx(lo), lineY, map.toPx(hi), lineY);
        const good = grade(st, params).ok;
        handle(handleX('left'), st.leftClosed, locked ? (good ? C.ok : C.bad) : (drag === 'left' ? C.ink : C.brand));
        handle(handleX('right'), st.rightClosed, locked ? (good ? C.ok : C.bad) : (drag === 'right' ? C.ink : C.brand));
        p.noStroke(); p.fill(C.mute); p.textSize(12); p.textAlign(p.CENTER, p.TOP);
        p.text('Arrastra las asas · toca una para llenarla o vaciarla', W / 2, lineY + 60 + (locked ? 10 : 0));
      };

      p.mousePressed = () => {
        if (locked) return;
        const k = ['left', 'right'].sort((a, b) => Math.abs(p.mouseX - handleX(a)) - Math.abs(p.mouseX - handleX(b)))
          .find(k => Math.hypot(p.mouseX - handleX(k), p.mouseY - lineY) < R + 10);
        if (k) { drag = k; moved = false; return false; }
      };
      p.mouseDragged = () => {
        if (!drag) return;
        const v = Math.round(Math.max(params.min, Math.min(params.max, map.toVal(p.mouseX))));
        if (v !== st[drag]) { st[drag] = v; moved = true; }
        return false;
      };
      p.mouseReleased = () => {
        if (!drag) return;
        if (!moved) { st[drag + 'Closed'] = !st[drag + 'Closed']; api.sfx?.tap?.(); }
        drag = null;
        return false;
      };
    }, 0.8);

    return {
      loaded: m.ready,
      getState: () => ({ ...st }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
;
//#archivo js/games/mide-altura.js
// Mide la altura (trigonometría, medición indirecta): un edificio, un árbol o un faro de altura conocida.
// Con elevación se arrastra al topógrafo por el suelo hasta que vea la cima con el ángulo pedido; con
// depresión, el vigía está arriba del faro y se arrastra el barco. El ángulo y la distancia se ven en
// vivo, a escala. Rondas con pestañas.
// params = { rounds: [{ kind: 'edificio' | 'arbol' | 'faro', h, angle, mode?: 'elev' | 'dep', maxD }] }
// state = { ds: [metros | null] }

GAMES['mide-altura'] = (() => {
  const angleAt = (h, d) => Math.atan2(h, d) * 180 / Math.PI;
  const STEP = 0.1;   // metros: arrastrar acerca, los botones − / + afinan
  const NAMES = { edificio: 'la azotea del edificio', arbol: 'la copa del árbol', faro: 'el barco desde el faro' };

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => state.ds?.[i] != null && Math.abs(angleAt(r.h, state.ds[i]) - r.angle) <= 1);
    const solution = params.rounds.map(r => `$d = \\frac{${r.h}}{\\tan ${r.angle}^\\circ} \\approx ${(r.h / Math.tan(r.angle * Math.PI / 180)).toFixed(2)}$ m`).join(' · ');
    return { ok, solution };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { ds: params.rounds.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], btns = [], groundY = 0, objX = 0, s = 1, drag = false;

    function layout(w, h) {
      W = w; H = h;
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * 52, y: 8, w: 44, h: 30 }));
      groundY = h - 92; objX = w - 46;
      btns = [{ d: STEP, x: 12, y: h - 38, w: 40, h: 30, t: '−' }, { d: -STEP, x: w - 52, y: h - 38, w: 40, h: 30, t: '+' }];
    }
    const scaleFor = r => Math.min((objX - 24) / r.maxD, (groundY - 110) / r.h);
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const ready = () => api.ready(st.ds.every(d => d !== null));

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function object(r, topY) {
        const x = objX;
        if (r.kind === 'edificio') {
          p.noStroke(); p.fill(C.line); p.rect(x - 18, topY, 36, groundY - topY, 3);
          p.fill(C.N + '88'); for (let y = topY + 8; y < groundY - 10; y += 14) { p.rect(x - 12, y, 8, 7); p.rect(x + 4, y, 8, 7); }
        } else if (r.kind === 'arbol') {
          p.noStroke(); p.fill('#8A5A3B'); p.rect(x - 5, topY + (groundY - topY) * 0.45, 10, (groundY - topY) * 0.55);
          p.fill(C.Q); p.circle(x, topY + (groundY - topY) * 0.32, (groundY - topY) * 0.64);
        } else {
          p.noStroke(); p.fill(C.ink); p.quad(x - 12, groundY, x + 12, groundY, x + 7, topY, x - 7, topY);
          p.fill(C.I); for (let k = 1; k <= 3; k++) p.rect(x - 11 + k, groundY - k * (groundY - topY) / 4, 22 - 2 * k, 8);
          p.fill(C.N); p.circle(x, topY - 6, 12);
        }
      }

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], dep = r.mode === 'dep', d = st.ds[cur];
        s = scaleFor(r);
        const topY = groundY - r.h * s, good = !VELO.on && d !== null && Math.abs(angleAt(r.h, d) - r.angle) <= 1;
        tabs.forEach((t, i) => {
          const di = st.ds[i], ok = di !== null && Math.abs(angleAt(params.rounds[i].h, di) - params.rounds[i].angle) <= 1;
          const col = locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : di !== null ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, t.x + t.w / 2, t.y + t.h / 2);
        });
        p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textSize(14); p.textAlign(p.LEFT, p.TOP);
        p.text(dep ? `Mueve el barco hasta que el vigía lo vea ${r.angle}° por debajo de la horizontal` : `Camina hasta ver ${NAMES[r.kind]} a ${r.angle}° de elevación`, 12, 44, W - 24, 44);

        // Suelo o mar, el objeto y su altura.
        p.noStroke(); p.fill(dep ? C.Z + '33' : C.line + '66'); p.rect(0, groundY, W, H - groundY);
        p.stroke(C.mute); p.strokeWeight(2); p.line(0, groundY, W, groundY);
        object(r, topY);
        p.noStroke(); p.fill(C.I); p.textStyle(p.BOLD); p.textSize(12); p.textAlign(p.RIGHT, p.CENTER);
        p.text(`${r.h} m`, objX - 24, (topY + groundY) / 2);

        // El observador (o el barco) en la distancia elegida.
        const dd = d ?? r.maxD * 0.5, x = objX - dd * s, col = locked ? (good ? C.ok : C.bad) : C.brand;
        if (dep) {
          p.noStroke(); p.fill(col); p.quad(x - 16, groundY + 4, x + 16, groundY + 4, x + 11, groundY + 14, x - 11, groundY + 14);
          p.stroke(col); p.strokeWeight(2); p.line(x, groundY + 4, x, groundY - 14);
          p.stroke(C.mute); p.strokeWeight(1.5); p.drawingContext.setLineDash([5, 5]); p.line(objX, topY, 12, topY); p.drawingContext.setLineDash([]);
          p.stroke(C.N); p.strokeWeight(2.5); p.line(objX, topY, x, groundY);
          const a = Math.atan2(groundY - topY, objX - x);
          p.noFill(); p.stroke(C.N); p.strokeWeight(2.5); p.arc(objX, topY, 70, 70, Math.PI, Math.PI + a);
        } else {
          p.stroke(col); p.strokeWeight(3);
          p.line(x, groundY, x, groundY - 22); p.line(x, groundY - 22, x - 7, groundY - 12); p.line(x, groundY - 22, x + 7, groundY - 12);
          p.line(x, groundY, x - 6, groundY + 0); p.noStroke(); p.fill(col); p.circle(x, groundY - 28, 11);
          p.stroke(C.N); p.strokeWeight(2.5); p.line(x, groundY, objX, topY);
          p.noFill(); p.arc(x, groundY, 70, 70, -Math.atan2(groundY - topY, objX - x), 0);
        }
        // Cinta métrica y lecturas.
        p.stroke(C.Z); p.strokeWeight(3); p.line(x, groundY + 28, objX, groundY + 28);
        p.noStroke(); p.fill(C.Z); p.textStyle(p.BOLD); p.textSize(12); p.textAlign(p.CENTER, p.TOP);
        p.text(d === null ? 'arrastra' : `d = ${d} m`, (x + objX) / 2, groundY + 34);
        const ang = angleAt(r.h, dd);
        p.fill(d === null ? C.mute : locked && !good ? C.ok : good ? C.ok : C.ink); p.textSize(15); p.textAlign(p.CENTER, p.CENTER);
        const want = (r.h / Math.tan(r.angle * Math.PI / 180)).toFixed(1);
        // Entre los botones − y + caben unos 170 px: lectura corta.
        p.text(d === null ? `meta: ${r.angle}°` : locked && !good ? `era d ≈ ${want} m` : `θ = ${ang.toFixed(1)}° · meta ${r.angle}°`, W / 2, H - 23);
        btns.forEach(b => {
          p.stroke(locked ? C.line : C.Z); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 9);
          p.noStroke(); p.fill(locked ? C.mute : C.ink); p.textStyle(p.BOLD); p.textSize(18); p.text(b.t, b.x + b.w / 2, b.y + b.h / 2);
        });
      };

      const clampD = (r, v) => Math.max(STEP, Math.min(r.maxD, +(Math.round(v / STEP) * STEP).toFixed(1)));
      const place = () => { const r = params.rounds[cur]; st.ds[cur] = clampD(r, (objX - p.mouseX) / s); ready(); };
      p.mousePressed = () => {
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const b = btns.find(b => inside(b, p.mouseX, p.mouseY));
        if (b) { const r = params.rounds[cur]; st.ds[cur] = clampD(r, (st.ds[cur] ?? r.maxD * 0.5) + b.d); ready(); api.sfx?.tap?.(); return false; }
        if (p.mouseY < groundY - 60 || p.mouseY > groundY + 50 || p.mouseX > objX - 4) return;
        drag = true; place(); return false;
      };
      p.mouseDragged = () => { if (!drag) return; place(); return false; };
      p.mouseReleased = () => { if (!drag) return; drag = false; api.sfx?.tap?.(); return false; };
    }, 1.05);

    return {
      loaded: m.ready,
      getState: () => ({ ds: [...st.ds] }),
      lock() { locked = true; drag = false; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, angleAt, STEP };
})();
;
//#archivo js/games/atrapa-punto.js
// Atrapa el punto (trigonometría, circunferencia unitaria): los 16 puntos notables (múltiplos de 30° y
// de 45°) están marcados; se toca el que cumple la pista de cada ronda: coordenadas exactas, un ángulo en
// radianes o un valor con signo. Al tocar se ve el ángulo, nunca las coordenadas. Rondas con pestañas.
// params = { rounds: [{ prompt, angles: [grados aceptados] }] }   state = { picks: [grados | null] }

GAMES['atrapa-punto'] = (() => {
  const POINTS = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => r.angles.includes(state.picks?.[i]));
    return { ok, solution: params.rounds.map(r => `${r.prompt} → ${r.angles.map(a => `${a}°`).join(' o ')}`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { picks: params.rounds.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], cx = 0, cy = 0, R = 0, pulse = 0;

    function layout(w, h) {
      W = w; H = h;
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * 52, y: 8, w: 44, h: 30 }));
      R = Math.min(w * 0.38, h * 0.28); cx = w / 2; cy = 92 + R;
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const ready = () => api.ready(st.picks.every(v => v !== null));
    const pt = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy - R * Math.sin(deg * Math.PI / 180)];

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], pick = st.picks[cur];
        tabs.forEach((t, i) => {
          const v = st.picks[i], ok = params.rounds[i].angles.includes(v);
          const col = locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : v !== null ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, t.x + t.w / 2, t.y + t.h / 2);
        });
        p.noStroke(); p.fill(C.mute); p.textStyle(p.NORMAL); p.textSize(12); p.textAlign(p.CENTER, p.CENTER); p.text('Atrapa el punto donde', W / 2, 52);
        p.fill(C.N); p.textStyle(p.BOLD); p.textSize(19); p.text(r.prompt, W / 2, 74);

        // Ejes, circunferencia y guías de cuadrante.
        p.stroke(C.line); p.strokeWeight(1.5); p.line(cx - R - 16, cy, cx + R + 16, cy); p.line(cx, cy - R - 16, cx, cy + R + 16);
        p.noFill(); p.stroke(C.line); p.strokeWeight(2); p.circle(cx, cy, 2 * R);
        p.noStroke(); p.fill(C.mute); p.textSize(10); p.textStyle(p.NORMAL);
        p.text('1', cx + R + 8, cy + 10); p.text('−1', cx - R - 10, cy + 10); p.text('1', cx + 9, cy - R - 6); p.text('−1', cx + 11, cy + R + 8);
        // El radio al punto elegido.
        if (pick !== null) { const [x, y] = pt(pick); p.stroke(locked ? (r.angles.includes(pick) ? C.ok : C.bad) : C.brand); p.strokeWeight(3); p.line(cx, cy, x, y); }
        POINTS.forEach(a => {
          const [x, y] = pt(a), sel = a === pick, right = locked && r.angles.includes(a);
          if (right && !sel) { p.noFill(); p.stroke(C.ok); p.strokeWeight(3); p.drawingContext.setLineDash([4, 3]); p.circle(x, y, 26); p.drawingContext.setLineDash([]); }
          if (sel) { p.noFill(); p.stroke(locked ? (r.angles.includes(a) ? C.ok : C.bad) : C.brand); p.strokeWeight(3); p.circle(x, y, 26 + 6 * pulse); }
          p.noStroke(); p.fill(sel ? (locked ? (r.angles.includes(a) ? C.ok : C.bad) : C.brand) : a % 90 === 0 ? C.mute : C.Z); p.circle(x, y, sel ? 14 : 11);
        });
        pulse = Math.max(0, pulse - 0.06);
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(16);
        p.fill(pick === null ? C.mute : C.ink);
        p.text(pick === null ? 'Toca uno de los puntos' : `elegiste θ = ${pick}°`, W / 2, cy + R + 36);
        if (locked && !r.angles.includes(pick)) { p.fill(C.ok); p.textSize(13); p.text(`era ${r.angles.map(a => `${a}°`).join(' o ')}`, W / 2, cy + R + 58); }
      };

      p.mousePressed = () => {
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; api.sfx?.tap?.(); return false; }
        if (locked) return;
        let best = null, bd = 26;
        POINTS.forEach(a => { const [x, y] = pt(a), d = Math.hypot(p.mouseX - x, p.mouseY - y); if (d < bd) { bd = d; best = a; } });
        if (best === null) return;
        st.picks[cur] = best; pulse = 1; api.sfx?.tap?.(); ready();
        return false;
      };
    }, 1.32);

    return {
      loaded: m.ready,
      getState: () => ({ picks: [...st.picks] }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, POINTS };
})();
;
//#archivo js/games/noria.js
// La noria (trigonometría, signos y ángulo de referencia): se gira la noria arrastrando la cabina
// dorada (de 15° en 15°) hasta un ángulo que cumpla la condición de la ronda: signos de sen, cos o tan,
// o un ángulo de referencia en cierto cuadrante. Suele haber varias respuestas. La altura de la cabina
// (seno) y su avance (coseno) se ven en vivo. Rondas con pestañas.
// params = { rounds: [{ prompt, sen?: '+' | '-', cos?, tan?, ref? }] }   state = { angles: [grados | null] }

GAMES['noria'] = (() => {
  const norm = d => ((d % 360) + 360) % 360;
  function refOf(deg) {
    const d = norm(deg);
    return d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d;
  }
  const sgn = v => (Math.abs(v) < 1e-9 ? 0 : Math.sign(v));
  function fits(deg, cond) {
    const t = deg * Math.PI / 180, vals = { sen: Math.sin(t), cos: Math.cos(t), tan: Math.abs(Math.cos(t)) < 1e-9 ? NaN : Math.tan(t) };
    for (const k of ['sen', 'cos', 'tan']) {
      if (!cond[k]) continue;
      const s = sgn(vals[k]);
      if (!(cond[k] === '+' ? s > 0 : s < 0)) return false;
    }
    return cond.ref == null || refOf(deg) === cond.ref;
  }
  const valid = cond => Array.from({ length: 24 }, (_, k) => k * 15).filter(a => fits(a, cond));

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => state.angles?.[i] != null && fits(state.angles?.[i], r));
    return { ok, solution: params.rounds.map(r => `${r.prompt}: por ejemplo ${valid(r).slice(0, 3).map(a => `${a}°`).join(', ')}`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { angles: params.rounds.map(() => null) };
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], cx = 0, cy = 0, R = 0, drag = false, spin = 0;

    function layout(w, h) {
      W = w; H = h;
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * 52, y: 8, w: 44, h: 30 }));
      R = Math.min(w * 0.33, h * 0.27); cx = w / 2; cy = 92 + R;
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const ready = () => api.ready(st.angles.every(a => a !== null));
    const pt = (deg, r = R) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], a = st.angles[cur] ?? 0, good = st.angles[cur] !== null && fits(a, r);
        let dSpin = ((a - spin) % 360 + 540) % 360 - 180;   // camino corto entre el ángulo dibujado y el elegido
        spin += dSpin * 0.2;
        tabs.forEach((t, i) => {
          const v = st.angles[i], ok = v !== null && fits(v, params.rounds[i]);
          const col = locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : v !== null ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(t.x, t.y, t.w, t.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, t.x + t.w / 2, t.y + t.h / 2);
        });
        p.noStroke(); p.fill(C.N); p.textStyle(p.BOLD); p.textSize(15); p.textAlign(p.CENTER, p.TOP);
        p.text(r.prompt, 12, 44, W - 24, 40);

        // Estructura, ejes y cuadrantes.
        p.stroke(C.line); p.strokeWeight(3); p.line(cx, cy, cx - R * 0.7, cy + R + 22); p.line(cx, cy, cx + R * 0.7, cy + R + 22);
        p.stroke(C.line); p.strokeWeight(1); p.drawingContext.setLineDash([4, 5]); p.line(cx - R - 18, cy, cx + R + 18, cy); p.line(cx, cy - R - 18, cx, cy + R + 18); p.drawingContext.setLineDash([]);
        p.noStroke(); p.fill(C.mute); p.textSize(11); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
        [['I', 45], ['II', 135], ['III', 225], ['IV', 315]].forEach(([q, d]) => { const [x, y] = pt(d, R * 0.45); p.text(q, x, y); });
        p.noFill(); p.stroke(C.ink + '99'); p.strokeWeight(3); p.circle(cx, cy, 2 * R);
        for (let k = 0; k < 8; k++) { const [x, y] = pt(spin + k * 45); p.stroke(C.line); p.strokeWeight(1.5); p.line(cx, cy, x, y); }
        for (let k = 1; k < 8; k++) { const [x, y] = pt(spin + k * 45); p.noStroke(); p.fill(C.Z + '99'); p.rect(x - 9, y - 4, 18, 14, 4); }
        // Cabina dorada: su altura (seno, rosa) y su avance (coseno, azul).
        const [hx, hy] = pt(spin);
        p.stroke(C.I); p.strokeWeight(4); p.line(hx, cy, hx, hy);
        p.stroke(C.Z); p.strokeWeight(4); p.line(cx, cy, hx, cy);
        const col = locked ? (good ? C.ok : C.bad) : C.N;
        p.noStroke(); p.fill(col); p.rect(hx - 13, hy - 6, 26, 20, 5); p.fill(C.bg); p.rect(hx - 8, hy - 2, 16, 7, 2);
        p.noFill(); p.stroke(C.N); p.strokeWeight(2.5); p.arc(cx, cy, 40, 40, -norm(spin) * Math.PI / 180, 0);
        // Lecturas.
        const t = a * Math.PI / 180, y0 = cy + R + 40, f = v => (Math.abs(v) < 0.005 ? '0.00' : v.toFixed(2).replace('-', '−'));
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(16); p.fill(st.angles[cur] === null ? C.mute : C.ink);
        p.text(st.angles[cur] === null ? 'arrastra la cabina dorada' : `θ = ${norm(a)}°   ·   referencia ${refOf(a)}°`, W / 2, y0);
        p.textSize(13); p.fill(C.I); p.text(`sen θ = ${f(Math.sin(t))}`, W / 2 - 70, y0 + 24);
        p.fill(C.Z); p.text(`cos θ = ${f(Math.cos(t))}`, W / 2 + 70, y0 + 24);
        if (locked && !good) { p.fill(C.ok); p.text(`por ejemplo ${valid(r).slice(0, 3).map(v => `${v}°`).join(', ')}`, W / 2, y0 + 46); }
      };

      const place = () => { let d = Math.atan2(cy - p.mouseY, p.mouseX - cx) * 180 / Math.PI; if (d < 0) d += 360; st.angles[cur] = Math.round(d / 15) * 15 % 360; ready(); };
      p.mousePressed = () => {
        const t = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; spin = st.angles[t] ?? 0; api.sfx?.tap?.(); return false; }
        if (locked) return;
        const d = Math.hypot(p.mouseX - cx, p.mouseY - cy);
        if (d > R * 0.3 && d < R + 34) { drag = true; place(); return false; }
      };
      p.mouseDragged = () => { if (!drag) return; place(); return false; };
      p.mouseReleased = () => { if (!drag) return; drag = false; api.sfx?.tap?.(); return false; };
    }, 1.25);

    return {
      loaded: m.ready,
      getState: () => ({ angles: [...st.angles] }),
      lock() { locked = true; drag = false; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, fits, refOf };
})();
;
//#archivo js/games/sintoniza-onda.js
// Sintoniza la onda (trigonometría, gráficas): en la pantalla de un osciloscopio está la onda fantasma
// (punteada) y la tuya; cada manija (a amplitud, b frecuencia, c desfase en
// cuartos de π, d altura) se mueve tu onda hasta que coincida. Vale cualquier forma equivalente
// (−3 sen(x − π) es 3 sen x). Rondas con pestañas.
// params = { rounds: [{ fn: 'sen' | 'cos', target: { a, b, cq, d }, knobs: ['a', 'b', 'c', 'd'] }] }
// state = { vals: [{ a, b, cq, d }] }   (c = cq · π/4)

GAMES['sintoniza-onda'] = (() => {
  const F = { sen: Math.sin, cos: Math.cos };
  const evalAt = (fn, v, x) => v.a * F[fn](v.b * x - v.cq * Math.PI / 4) + v.d;
  let same = (fn, u, v) => { for (let k = 0; k <= 96; k++) { const x = k * 4 * Math.PI / 96; if (Math.abs(evalAt(fn, u, x) - evalAt(fn, v, x)) > 1e-6) return false; } return true; };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const num = v => String(v);

  function cTex(cq) {
    const n = Math.abs(cq), g = gcd(n, 4), top = n / g, den = 4 / g;
    if (den === 1) return top === 1 ? '\\pi' : `${top}\\pi`;
    return `\\tfrac{${top === 1 ? '' : top}\\pi}{${den}}`;
  }
  function texOf(fn, v) {
    const f = fn === 'sen' ? '\\operatorname{sen}' : '\\cos';
    const coef = v.a === 1 ? '' : v.a === -1 ? '-' : num(v.a);
    const inner = v.b === 1 ? 'x' : `${num(v.b)}x`;
    const body = v.cq === 0 ? `${f} ${inner}` : `${f}\\left(${inner} ${v.cq > 0 ? '-' : '+'} ${cTex(v.cq)}\\right)`;
    const tail = v.d > 0 ? ` + ${num(v.d)}` : v.d < 0 ? ` - ${num(-v.d)}` : '';
    return `y = ${coef}${body}${tail}`;
  }
  // cq · π/4 escrito simplificado: 2 → π/2, −4 → −π.
  function piTxt(cq) {
    if (cq === 0) return '0';
    const n = Math.abs(cq), g = gcd(n, 4), top = n / g, den = 4 / g;
    return (cq < 0 ? '−' : '') + (den === 1 ? (top === 1 ? 'π' : `${top}π`) : `${top === 1 ? '' : top}π/${den}`);
  }
  // La misma fórmula para el lienzo (sin TeX).
  function txtOf(fn, v) {
    const n = Math.abs(v.cq), g = gcd(n, 4), top = n / g, den = 4 / g;
    const c = den === 1 ? (top === 1 ? 'π' : `${top}π`) : `${top === 1 ? '' : top}π/${den}`;
    const coef = v.a === 1 ? '' : v.a === -1 ? '−' : num(v.a).replace('-', '−');
    const inner = v.b === 1 ? 'x' : `${num(v.b)}x`;
    const body = v.cq === 0 ? `${fn} ${inner}` : `${fn}(${inner} ${v.cq > 0 ? '−' : '+'} ${c})`;
    const tail = v.d > 0 ? ` + ${num(v.d)}` : v.d < 0 ? ` − ${num(-v.d)}` : '';
    return `y = ${coef}${body}${tail}`;
  }

  same = velo(same);
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => !!state.vals?.[i] && same(r.fn, state.vals?.[i], r.target));
    return { ok, solution: params.rounds.map(r => `$${texOf(r.fn, r.target)}$`).join(' · ') };
  }

  const KNOBS = {
    a: { key: 'a', step: 0.5, min: -3, max: 3, name: 'a · amplitud' },
    b: { key: 'b', step: 0.5, min: 0.5, max: 4, name: 'b · frecuencia' },
    c: { key: 'cq', step: 1, min: -8, max: 8, name: 'c · fase' },
    d: { key: 'd', step: 0.5, min: -2, max: 2, name: 'd · altura' },
  };

  function create(host, params, api) {
    const C = api.palette;
    const st = { vals: params.rounds.map(() => ({ a: 1, b: 1, cq: 0, d: 0 })) };
    const touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], scr = null, rows = [], drag = null;

    function layout(w, h) {
      W = w; H = h;
      tabs = roundTabs(params.rounds.length, w);
      scr = { x: 12, y: 48, w: w - 24, h: Math.min(h * .62, h - 97 - 38 * params.rounds[cur].knobs.length) };
      const y0 = scr.y + scr.h + 52;
      rows = params.rounds[cur].knobs.map((k, i) => {
        const K = KNOBS[k];
        return { k, rail: practiceTrack(113, w - 59, y0 + i * 34, K.min, K.max, K.step) };
      });
    }
    const ready = () => api.ready(touched.every(Boolean));

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function wave(fn, v, col, weight, dashed) {
        const X = x => scr.x + 10 + (x / (2 * Math.PI)) * (scr.w - 20), Y = y => scr.y + scr.h / 2 - y * (scr.h - 16) / 8;
        p.noFill(); p.stroke(col); p.strokeWeight(weight);
        if (dashed) p.drawingContext.setLineDash([7, 6]);
        p.beginShape();
        for (let k = 0; k <= 160; k++) { const x = k * 2 * Math.PI / 160; p.vertex(X(x), Math.max(scr.y + 2, Math.min(scr.y + scr.h - 2, Y(evalAt(fn, v, x))))); }
        p.endShape(); p.drawingContext.setLineDash([]);
      }

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], v = st.vals[cur], good = same(r.fn, v, r.target);
        drawTabs(p, C, tabs, cur, i => {
          const ok = same(params.rounds[i].fn, st.vals[i], params.rounds[i].target);
          return locked ? (ok ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line;
        });
        // Pantalla del osciloscopio: cuadrícula, eje y las dos ondas.
        drawPracticePanel(p, scr, C.card, good ? C.ok : locked ? C.bad : C.line, 12);
        p.stroke(C.line); p.strokeWeight(1);
        for (let k = 1; k < 4; k++) { const x = scr.x + 10 + k * (scr.w - 20) / 4; p.line(x, scr.y + 6, x, scr.y + scr.h - 6); }
        for (let k = -3; k <= 3; k++) { const y = scr.y + scr.h / 2 - k * (scr.h - 16) / 8; p.stroke(k === 0 ? C.mute : C.line); p.line(scr.x + 6, y, scr.x + scr.w - 6, y); }
        p.noStroke(); p.fill(C.mute); p.textSize(10); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.TOP);
        ['π/2', 'π', '3π/2'].forEach((t, k) => p.text(t, scr.x + 10 + (k + 1) * (scr.w - 20) / 4, scr.y + scr.h / 2 + 3));
        p.textAlign(p.LEFT, p.CENTER); p.text('3', scr.x + 4, scr.y + scr.h / 2 - 3 * (scr.h - 16) / 8); p.text('−3', scr.x + 4, scr.y + scr.h / 2 + 3 * (scr.h - 16) / 8);
        wave(r.fn, r.target, C.mute, 3, true);
        wave(r.fn, v, locked ? (good ? C.ok : C.bad) : r.fn === 'sen' ? C.I : C.Z, 3.5, false);
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(17); p.fill(good ? C.ok : C.ink);
        fitText(p, `$${texOf(r.fn, v)}$`, W / 2, scr.y + scr.h + 21, W - 34, 17, 27);
        rows.forEach(row => {
          const K = KNOBS[row.k], val = v[K.key];
          drawPracticeTrack(p, C, row.rail, val, K.name, row.k === 'c' ? piTxt(val) : negTxt(val), C.brand, drag === row);
        });
        if (locked && !good) { p.noStroke(); p.fill(C.ok); p.textSize(12); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER); p.text(`era ${txtOf(r.fn, r.target)}`, W / 2, H - 12); }
      };

      const move = x => {
        const K = KNOBS[drag.k], v = st.vals[cur];
        let next = drag.rail.value(x);
        if (K.key === 'a' && next === 0) next = x < drag.rail.x(0) ? -K.step : K.step;
        if (!touched[cur] || next !== v[K.key]) {
          v[K.key] = next; touched[cur] = true; api.sfx?.tap?.(); ready();
        }
      };
      p.mousePressed = () => {
        if (!inCanvas(p)) return;
        const t = tabs.findIndex(t => hitBox(t, p.mouseX, p.mouseY));
        if (t >= 0) { cur = t; drag = null; layout(W, H); api.sfx?.tap?.(); return false; }
        if (locked) return;
        drag = rows.find(row => row.rail.hit(p.mouseX, p.mouseY));
        if (drag) { move(p.mouseX); return false; }
      };
      p.mouseDragged = () => { if (drag && !locked) { move(p.mouseX); return false; } };
      p.mouseReleased = () => { drag = null; };
    }, 1.35, () => {
      if (locked || !rows.length) return null;
      return rows[0].rail.gesture(st.vals[cur][KNOBS[rows[0].k].key]);
    });

    return {
      loaded: m.ready,
      getState: () => ({ vals: st.vals.map(v => ({ ...v })) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
      demo: m.demo,
      peek: () => ({ W, H, rails: rows.map(({ k, rail }) => ({ key: KNOBS[k].key, from: { x: rail.x(st.vals[cur][KNOBS[k].key]), y: rail.y }, to: { x: rail.x(params.rounds[cur].target[KNOBS[k].key]), y: rail.y } })) }),
    };
  }

  return { grade, create, texOf, demo: true };
})();
;
//#archivo js/games/la-obra.js
// La obra (lección 1.2): se sabe cuántos obreros tardan cuántos días; se arrastran obreros de la
// banca a la obra (o se usan ±) y un calendario muestra los días que tardarían (producto constante,
// regla de tres inversa). Hay que dejar los obreros justos para terminar en los días pedidos.
// params = { workers, days, askDays, max }   state = { workers }

GAMES['la-obra'] = (() => {
  const answerOf = p => Math.round((p.workers * p.days) / p.askDays);
  const daysFor = (p, w) => (p.workers * p.days) / w;

  function grade(state, params) {
    const ans = answerOf(params);
    return { ok: state.workers === ans, solution: `$${params.workers} \\cdot ${params.days} = ${params.workers * params.days} = x \\cdot ${params.askDays} \\Rightarrow x = ${ans}$ obreros` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = { workers: params.workers };
    let locked = false, W = 0, H = 0, bench = null, site = null, buttons = [], drag = null;

    function layout(w, h) {
      W = w; H = h;
      bench = { x: 12, y: h * 0.3, w: w * 0.34, h: h * 0.5 };
      site = { x: w * 0.34 + 28, y: h * 0.3, w: w - (w * 0.34 + 28) - 12, h: h * 0.5 };
      buttons = [
        { d: -1, x: site.x, y: site.y + site.h + 10, w: 44, h: 32, t: '−' },
        { d: 1, x: site.x + site.w - 44, y: site.y + site.h + 10, w: 44, h: 32, t: '+' },
      ];
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    function setWorkers(n) {
      st.workers = Math.max(1, Math.min(params.max, n));
      api.ready(st.workers !== params.workers);
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function worker(x, y, s, col) {
        p.noStroke(); p.fill(col); p.circle(x, y - s * 0.45, s * 0.45);
        p.rect(x - s * 0.3, y - s * 0.2, s * 0.6, s * 0.75, s * 0.12);
        p.fill(C.sun); p.arc(x, y - s * 0.5, s * 0.55, s * 0.4, p.PI, p.TWO_PI); // casco
      }
      // Obreros en cuadrícula dentro de una caja.
      function crowd(box, n, col, cols) {
        const s = Math.min(26, (box.w - 12) / cols / 1.1, (box.h - 30) / Math.ceil(Math.max(n, 1) / cols) / 1.3);
        for (let i = 0; i < n; i++) worker(box.x + 10 + (i % cols) * (box.w - 16) / cols + s * 0.5, box.y + 30 + Math.floor(i / cols) * s * 1.3 + s * 0.5, s, col);
      }

      p.draw = () => {
        p.background(C.bg);
        const ans = answerOf(params), good = st.workers === ans;
        const days = daysFor(params, st.workers);
        // Calendario.
        p.noStroke(); p.fill(C.mute); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD); p.textSize(12);
        p.text(`${params.workers} obreros × ${params.days} días = ${params.workers * params.days} obreros·día`, W / 2, 6);
        p.fill(C.N); p.textSize(14); p.text(`¿Cuántos obreros para terminar en ${params.askDays} días?`, W / 2, 24);
        const col = locked ? (good ? C.ok : C.bad) : Math.round(days) === params.askDays && !VELO.on ? C.ok : C.brand;
        p.stroke(col); p.strokeWeight(2.5); p.fill(C.card); p.rect(W / 2 - 70, 48, 140, 50, 12);
        p.noStroke(); p.fill(col); p.rect(W / 2 - 70, 48, 140, 14, 12, 12, 0, 0);
        p.fill(C.ink); p.textSize(22); p.textAlign(p.CENTER, p.CENTER); p.text(`${Math.round(days)} días`, W / 2, 80);
        p.fill(C.mute); p.textSize(10); p.textAlign(p.CENTER, p.TOP); p.text('calendario', W / 2, 100);
        // Banca y obra.
        [['Banca', bench], ['Obra', site]].forEach(([name, box]) => {
          p.stroke(C.line); p.strokeWeight(2); p.fill(C.card); p.rect(box.x, box.y, box.w, box.h, 12);
          p.noStroke(); p.fill(C.mute); p.textSize(12); p.textAlign(p.CENTER, p.TOP); p.text(name, box.x + box.w / 2, box.y + 8);
        });
        crowd(bench, Math.max(0, params.max - st.workers), C.mute, 4);
        crowd(site, st.workers, col, 5);
        p.noStroke(); p.fill(C.ink); p.textSize(16); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD);
        // Entre los botones − y +: si el hueco es angosto queda solo el número.
        const gap = site.w - 104;
        fitText(p, gap < 64 ? String(st.workers) : `${st.workers} obrero${st.workers === 1 ? '' : 's'}`, site.x + site.w / 2, buttons[0].y + 16, Math.max(24, gap), 16);
        buttons.forEach(b => {
          drawTile(p, C, b, b.t, { fill: C.sky, r: 8, lift: 2, size: 18 });
        });
        p.fill(C.mute); p.textSize(11); p.text(locked && !good ? `Debían ser ${ans} obreros para ${params.askDays} días` : 'Arrastra obreros a la obra o toca ±', W / 2, H - 12);
        if (drag) worker(p.mouseX, p.mouseY, 30, C.brand);
      };

      p.mousePressed = () => {
        if (locked) return;
        const b = buttons.find(b => inside(b, p.mouseX, p.mouseY));
        if (b) { setWorkers(st.workers + b.d); api.sfx?.tap?.(); return false; }
        if (inside(bench, p.mouseX, p.mouseY) && st.workers < params.max) { drag = 'bench'; return false; }
        if (inside(site, p.mouseX, p.mouseY) && st.workers > 1) { drag = 'site'; return false; }
      };
      p.mouseDragged = () => (drag ? false : undefined);
      p.mouseReleased = () => {
        if (!drag) return;
        if (drag === 'bench' && inside(site, p.mouseX, p.mouseY)) { setWorkers(st.workers + 1); api.sfx?.tap?.(); }
        if (drag === 'site' && inside(bench, p.mouseX, p.mouseY)) { setWorkers(st.workers - 1); api.sfx?.tap?.(); }
        drag = null;
        return false;
      };
    }, 1.2);

    return {
      loaded: m.ready,
      getState: () => ({ ...st }),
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
//#archivo js/games/cascada.js
// Descuentos en cascada (lección 1.3, ejercicio 1.10): una etiqueta de precio a la que se le pegan
// stickers de descuento en cualquier orden (el precio cae con cada uno) y un deslizador para fijar
// el descuento único equivalente: los descuentos sucesivos se multiplican, no se suman.
// params = { price, changes, step }   state = { applied: índices[], single: % | null }

GAMES['cascada'] = (() => {
  const factor = p => p.changes.reduce((f, c) => f * (1 + c / 100), 1);
  const answerOf = p => Math.round(100 * (1 - factor(p)));
  const fmt = n => Math.round(n).toLocaleString('es-CO');
  const dec = n => String(+n.toFixed(2));

  function grade(state, params) {
    const all = params.changes.every((_, i) => state.applied.filter(j => j === i).length === 1) && state.applied.length === params.changes.length;
    const ok = all && state.single === answerOf(params);
    const prod = params.changes.map(c => dec(1 + c / 100)).join(' \\cdot ');
    const sum = -params.changes.reduce((s, c) => s + c, 0);   // lo que daría sumar los cambios con su signo
    return { ok, solution: `$${prod} = ${dec(factor(params))} \\Rightarrow ${answerOf(params)}\\%$ (no ${sum} %)` };
  }

  function create(host, params, api) {
    const C = api.palette;
    const COLS = [C.I, C.N, C.Q, C.R];
    const st = { applied: [], single: null };
    let locked = false, W = 0, H = 0, tag = null, tray = [], slider = null, drag = null, shown = params.price;

    function layout(w, h) {
      W = w; H = h;
      tag = { x: w * 0.16, y: 48, w: w * 0.68, h: h * 0.3 };
      tray = params.changes.map((_, i) => ({ x: w / 2 - 36 + (i - (params.changes.length - 1) / 2) * 90, y: tag.y + tag.h + 20, w: 72, h: 72 }));
      slider = { x: 32, y: h - 70, w: w - 64 };
    }
    const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const priceNow = () => st.applied.reduce((v, i) => v * (1 + params.changes[i] / 100), params.price);
    const ready = () => api.ready(st.applied.length === params.changes.length && st.single !== null);
    function setSingle(x) {
      st.single = Math.max(0, Math.min(100, Math.round(((x - slider.x) / slider.w) * 100 / params.step) * params.step));
      ready();
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); layout(size.w, size.h); };
      p.onResize = () => layout(size.w, size.h);

      function sticker(x, y, s, i) {
        p.stroke(C.card); p.strokeWeight(3); p.fill(COLS[i % COLS.length]); p.circle(x, y, s);
        p.noStroke(); p.fill(inkOn(COLS[i % COLS.length])); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(s * 0.26);
        p.text(`${params.changes[i] > 0 ? '+' : '−'}${Math.abs(params.changes[i])} %`, x, y);
      }

      p.draw = () => {
        p.background(C.bg);
        const target = priceNow();
        shown += (target - shown) * 0.12;   // el precio cae contando hacia abajo
        if (Math.abs(target - shown) < 1) shown = target;
        const ans = answerOf(params), good = st.single === ans;
        const col = locked ? (good && st.applied.length === params.changes.length ? C.ok : C.bad) : C.brand;
        p.noStroke(); p.fill(C.N); p.textAlign(p.CENTER, p.TOP); p.textStyle(p.BOLD); p.textSize(14);
        p.text(params.changes.every(c => c < 0) ? 'Pega los dos descuentos y halla el descuento único' : 'Pega los dos cambios y halla el descuento único', 12, 8, W - 24, 40);
        // Etiqueta.
        p.stroke(C.line); p.strokeWeight(2); p.fill(C.card); p.rect(tag.x, tag.y, tag.w, tag.h, 16);
        p.noStroke(); p.fill(C.line); p.circle(tag.x + tag.w / 2, tag.y + 14, 12);
        p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL); p.text('precio', tag.x + tag.w / 2, tag.y + 26);
        let y = tag.y + 44;
        let v = params.price;
        st.applied.forEach(i => {
          p.fill(C.mute); p.textSize(13); p.textAlign(p.CENTER, p.TOP); p.text(`$ ${fmt(v)}`, tag.x + tag.w / 2, y);
          p.stroke(C.bad); p.strokeWeight(1.5); p.line(tag.x + tag.w / 2 - 34, y + 8, tag.x + tag.w / 2 + 34, y + 8); p.noStroke();
          v *= 1 + params.changes[i] / 100; y += 18;
        });
        p.fill(C.ink); p.textSize(26); p.textStyle(p.BOLD); p.text(`$ ${fmt(shown)}`, tag.x + tag.w / 2, y + 4);
        st.applied.forEach((i, k) => sticker(tag.x + 24 + k * 34, tag.y + 24, 40, i));
        // Bandeja de stickers.
        params.changes.forEach((_, i) => {
          if (st.applied.includes(i) || drag?.i === i) return;
          sticker(tray[i].x + tray[i].w / 2, tray[i].y + tray[i].h / 2, 64, i);
        });
        // Deslizador del descuento único.
        const xOf = s => slider.x + (s / 100) * slider.w;
        p.fill(C.mute); p.textSize(12); p.textStyle(p.BOLD); p.textAlign(p.LEFT, p.BOTTOM); p.text('descuento único', slider.x, slider.y - 14);
        p.textAlign(p.RIGHT, p.BOTTOM); p.fill(col); p.textSize(16);
        p.text(st.single === null ? '— %' : `${st.single} %  →  $ ${fmt(params.price * (1 - st.single / 100))}`, slider.x + slider.w, slider.y - 12);
        p.stroke(C.mute); p.strokeWeight(6); p.line(slider.x, slider.y, slider.x + slider.w, slider.y);
        if (st.single !== null) { p.stroke(col); p.line(slider.x, slider.y, xOf(st.single), slider.y); }
        p.fill(C.cream); p.stroke(col); p.strokeWeight(3); p.circle(xOf(st.single ?? 0), slider.y, 26);
        if (locked) { p.noStroke(); p.fill(C.ok); p.textSize(11); p.textAlign(p.CENTER, p.TOP); p.text(`${ans} %`, xOf(ans), slider.y + 16); p.stroke(C.ok); p.strokeWeight(2); p.line(xOf(ans), slider.y - 10, xOf(ans), slider.y + 10); }
        p.noStroke(); p.fill(C.mute); p.textSize(11); p.textStyle(p.NORMAL); p.textAlign(p.CENTER, p.CENTER);
        p.text(locked && !good ? `El descuento único era ${ans} %` : 'Arrastra los stickers a la etiqueta; luego el deslizador', W / 2, H - 12);
        if (drag && !drag.slider) sticker(p.mouseX, p.mouseY, 64, drag.i);
      };

      p.mousePressed = () => {
        if (locked) return;
        const i = tray.findIndex((b, i) => !st.applied.includes(i) && inside(b, p.mouseX, p.mouseY));
        if (i >= 0) { drag = { i }; return false; }
        if (Math.abs(p.mouseY - slider.y) <= 22 && p.mouseX >= slider.x - 16 && p.mouseX <= slider.x + slider.w + 16) { drag = { slider: true }; setSingle(p.mouseX); return false; }
      };
      p.mouseDragged = () => { if (!drag) return; if (drag.slider) setSingle(p.mouseX); return false; };
      p.mouseReleased = () => {
        if (!drag) return;
        if (!drag.slider && inside(tag, p.mouseX, p.mouseY)) { st.applied.push(drag.i); api.sfx?.tap?.(); ready(); }
        drag = null;
        return false;
      };
    }, 1.2);

    return {
      loaded: m.ready,
      getState: () => ({ applied: [...st.applied], single: st.single }),
      lock() { locked = true; drag = null; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create };
})();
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
//#archivo js/games/laser-recta.js
// El láser (cálculo, ecuación de la recta): un rayo láser recto atraviesa el plano y hay dos cristales.
// Tres perillas lo controlan: «sube» y «avanza» (la pendiente m = sube/avanza, que se ve como un
// escalón dibujado en el corte con el eje y) y el corte b con el eje y. Hay que alinearlo para que
// atraviese los dos cristales: entonces brillan. La ecuación y = mx + b se escribe en vivo.
// params = { rounds: [{ P: [x, y], Q: [x, y] }] }   state = { vals: [{ rise, run, b }] }

GAMES['laser-recta'] = (() => {
  const RANGE = 6;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const num = v => String(v).replace('-', '−');
  function lineText(v) {
    const g = gcd(Math.abs(v.rise), v.run) || 1, n = v.rise / g, d = v.run / g;
    const bTxt = v.b > 0 ? ` + ${num(v.b)}` : v.b < 0 ? ` − ${num(-v.b)}` : '';
    if (n === 0) return `y = ${num(v.b)}`;
    const mx = d === 1 ? (n === 1 ? 'x' : n === -1 ? '−x' : `${num(n)}x`) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d} x`;
    return `y = ${mx}${bTxt}`;
  }
  let hits = (v, P) => Math.abs(P[1] - (v.rise / v.run * P[0] + v.b)) < 1e-9;
  let fits = (v, r) => !!v && hits(v, r.P) && hits(v, r.Q);
  function texOf(r) {
    let n = r.Q[1] - r.P[1], d = r.Q[0] - r.P[0];
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g;
    const b = Math.round((r.P[1] - n / d * r.P[0]) * 1e9) / 1e9;
    const m = n === 0 ? '' : d === 1 ? (n === 1 ? 'x' : n === -1 ? '-x' : `${n}x`) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}x`;
    const bt = n === 0 ? `${b}` : b > 0 ? ` + ${b}` : b < 0 ? ` - ${-b}` : '';
    return `y = ${m}${bt}`;
  }

  fits = velo(fits);
  hits = velo(hits);
  function grade(state, params) {
    const ok = params.rounds.every((r, i) => !!state.vals?.[i] && fits(state.vals[i], r));
    return { ok, solution: params.rounds.map(r => `$${texOf(r)}$`).join(' · ') };
  }

  const KNOBS = [
    { key: 'rise', step: 1, min: -6, max: 6, name: 'sube' },
    { key: 'run', step: 1, min: 1, max: 6, name: 'avanza' },
    { key: 'b', step: 0.5, min: -6, max: 6, name: 'corte b' },
  ];

  function create(host, params, api) {
    const C = api.palette;
    const vals = params.rounds.map(() => ({ rise: 1, run: 1, b: 0 })), touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], box = null, rows = [];
    const inside = (b, x, y) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
    const n = 2 * RANGE + 1;
    const X = x => box.x + (x + RANGE + 0.5) / n * box.w, Y = y => box.y + (RANGE + 0.5 - y) / n * box.h;

    function layout() {
      tabs = params.rounds.map((_, i) => ({ x: 12 + i * 52, y: 8, w: 44, h: 30 }));
      const side = Math.min(W - 24, H - 200);
      box = { x: (W - side) / 2, y: 76, w: side, h: side };
      const y0 = box.y + side + 10;
      rows = KNOBS.map((k, i) => ({ k, y: y0 + i * 40, minus: { x: W - 150, y: y0 + i * 40, w: 42, h: 34 }, plus: { x: W - 54, y: y0 + i * 40, w: 42, h: 34 } }));
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); W = size.w; H = size.h; layout(); };
      p.onResize = () => { W = size.w; H = size.h; layout(); };

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], v = vals[cur], ok = fits(v, r), mm = v.rise / v.run;
        tabs.forEach((tb, i) => {
          const g = fits(vals[i], params.rounds[i]);
          const col = locked ? (g ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line;
          p.stroke(col); p.strokeWeight(i === cur ? 2.5 : 1.5); p.fill(C.card); p.rect(tb.x, tb.y, tb.w, tb.h, 8);
          p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(i + 1, tb.x + tb.w / 2, tb.y + tb.h / 2);
        });
        p.noStroke(); p.fill(ok ? C.ok : C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(20); p.text(lineText(v), W / 2, 58);
        // Plano.
        p.stroke(C.line); p.strokeWeight(1.5); p.fill(C.card); p.rect(box.x, box.y, box.w, box.h, 10);
        for (let k = -RANGE; k <= RANGE; k++) { p.stroke(C.line); p.strokeWeight(0.6); p.line(X(k), box.y + 2, X(k), box.y + box.h - 2); p.line(box.x + 2, Y(k), box.x + box.w - 2, Y(k)); }
        p.stroke(C.mute); p.strokeWeight(1.5); p.line(X(0), box.y + 2, X(0), box.y + box.h - 2); p.line(box.x + 2, Y(0), box.x + box.w - 2, Y(0));
        // Rayo (recortado al plano) con resplandor.
        const xa = -RANGE - 0.5, xb = RANGE + 0.5;
        p.drawingContext.save(); p.drawingContext.beginPath(); p.drawingContext.rect(box.x, box.y, box.w, box.h); p.drawingContext.clip();
        const col = locked ? (ok ? C.ok : C.bad) : ok ? C.ok : C.I;
        p.stroke(col); p.strokeWeight(9); p.drawingContext.globalAlpha = 0.25; p.line(X(xa), Y(mm * xa + v.b), X(xb), Y(mm * xb + v.b));
        p.drawingContext.globalAlpha = 1; p.strokeWeight(2.5); p.line(X(xa), Y(mm * xa + v.b), X(xb), Y(mm * xb + v.b));
        // Escalón de la pendiente desde el corte con el eje y.
        p.stroke(C.N); p.strokeWeight(2); p.drawingContext.setLineDash([4, 4]);
        p.line(X(0), Y(v.b), X(v.run), Y(v.b)); p.line(X(v.run), Y(v.b), X(v.run), Y(v.b + v.rise)); p.drawingContext.setLineDash([]);
        p.drawingContext.restore();
        p.noStroke(); p.fill(C.N); p.circle(X(0), Y(v.b), 9);
        // Cristales.
        [r.P, r.Q].forEach(Pt => {
          const x = X(Pt[0]), y = Y(Pt[1]), lit = hits(v, Pt);
          p.stroke(C.ink); p.strokeWeight(1.5); p.fill(lit && !VELO.on ? C.ok : C.Z);
          p.quad(x, y - 11, x + 8, y, x, y + 11, x - 8, y);
          p.noStroke(); p.fill(C.ink); p.textSize(11); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.BOTTOM);
          p.text(`(${num(Pt[0])}, ${num(Pt[1])})`, Math.max(box.x + 28, Math.min(box.x + box.w - 28, x)), y - 13);
        });
        if (locked && !ok) { p.noStroke(); p.fill(C.ok); p.textSize(13); p.textAlign(p.CENTER, p.TOP); p.text(`era ${texOf(r).replace(/\\tfrac\{(\d+)\}\{(\d+)\}/, '$1/$2 ').replace(/-/g, '−')}`, W / 2, box.y + box.h - 22); }
        rows.forEach(row => {
          const K = row.k;
          p.noStroke(); p.fill(C.mute); p.textAlign(p.LEFT, p.CENTER); p.textStyle(p.BOLD); p.textSize(13); p.text(K.name, 14, row.y + 17);
          p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textSize(16); p.text(num(v[K.key]), W - 81, row.y + 17);
          [[row.minus, '−'], [row.plus, '+']].forEach(([b, s]) => {
            p.stroke(locked ? C.line : C.Z); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 9);
            p.noStroke(); p.fill(locked ? C.mute : C.ink); p.textSize(18); p.text(s, b.x + b.w / 2, b.y + b.h / 2);
          });
        });
      };

      p.mousePressed = () => {
        const tb = tabs.findIndex(t => inside(t, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; api.sfx?.tap?.(); return false; }
        if (locked) return;
        for (const row of rows) {
          const d = inside(row.minus, p.mouseX, p.mouseY) ? -1 : inside(row.plus, p.mouseX, p.mouseY) ? 1 : 0;
          if (!d) continue;
          const K = row.k, v = vals[cur];
          v[K.key] = Math.max(K.min, Math.min(K.max, +(v[K.key] + d * K.step).toFixed(2)));
          touched[cur] = true; api.sfx?.tap?.(); api.ready(touched.every(Boolean));
          return false;
        }
      };
    }, 1.6);

    return {
      loaded: m.ready,
      getState: () => ({ vals: vals.map(v => ({ ...v })) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, lineText };
})();
;
//#archivo js/games/raices-imanes.js
// Imanes de raíces (cálculo, funciones polinómicas): en el plano está la gráfica fantasma de un polinomio.
// Unos imanes se deslizan por el eje x (se ajustan a enteros) y marcan las raíces; dos imanes en el mismo
// lugar hacen una raíz doble (la curva rebota en vez de cruzar). Con ◀ ▶ se elige el coeficiente
// principal a. La curva del estudiante y su fórmula factorizada y = a(x − r₁)(x − r₂)… se arman en vivo.
// params = { rounds: [{ roots: [r…], a, xr, yr, mark: [x, y] }] }   (mark: un punto rotulado de la fantasma)
// state = { rounds: [{ roots: [r…], a }] }

GAMES['raices-imanes'] = (() => {
  const AS = [-2, -1, -0.5, 0.5, 1, 2];
  const value = (roots, a, x) => roots.reduce((acc, r) => acc * (x - r), a);
  const SUP = { 2: '²', 3: '³', 4: '⁴' };
  function formula(roots, a) {
    const count = new Map();
    [...roots].sort((u, w) => u - w).forEach(r => count.set(r, (count.get(r) || 0) + 1));
    const parts = [...count].sort(([u], [w]) => (u === 0 ? -1 : w === 0 ? 1 : u - w)).map(([r, k]) => {
      const e = SUP[k] || '';
      return r === 0 ? `x${e}` : `(x ${r < 0 ? '+' : '−'} ${numTxt(Math.abs(r))})${e}`;
    });
    const coef = a === 1 ? '' : a === -1 ? '−' : numTxt(a);
    return `y = ${coef}${parts.join('')}`;
  }
  const sorted = a => [...a].sort((u, w) => u - w).join(',');
  const same = (s, r) => !!s && sorted(s.roots) === sorted(r.roots) && s.a === r.a;

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => same(state.rounds[i], r));
    return { ok, solution: params.rounds.map((r, i) => `${i + 1}) ${formula(r.roots, r.a)}`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const st = params.rounds.map(r => ({ roots: r.roots.map((_, k) => Math.ceil(r.xr[0]) + 1 + k), a: 1 }));
    const touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], v = null, drag = -1, btns = [];

    function layout() {
      tabs = roundTabs(params.rounds.length);
      const r = params.rounds[cur], w = W - 24, h = Math.min(H - 46 - 110, w * (r.yr[1] - r.yr[0]) / (r.xr[1] - r.xr[0]));
      v = planeView({ x: 12, y: 46, w, h }, r.xr, r.yr);
      const by = H - 48;
      btns = [{ d: -1, x: 12, y: by, w: 56, h: 40 }, { d: 1, x: W - 68, y: by, w: 56, h: 40 }];
    }
    const touch = () => { touched[cur] = true; api.ready(touched.every(Boolean)); };

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); W = size.w; H = size.h; layout(); };
      p.onResize = () => { W = size.w; H = size.h; layout(); };

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], s = st[cur], ok = same(s, r);
        drawTabs(p, C, tabs, cur, i => (locked ? (same(st[i], params.rounds[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line));
        drawPlane(p, C, v);
        // Fantasma.
        p.stroke(C.mute); p.strokeWeight(5); p.drawingContext.setLineDash([2, 8]);
        drawCurve(p, v, x => value(r.roots, r.a, x)); p.drawingContext.setLineDash([]);
        if (r.mark) {
          p.noStroke(); p.fill(C.mute); p.circle(v.X(r.mark[0]), v.Y(r.mark[1]), 10);
          p.textSize(12); p.textStyle(p.BOLD); p.textAlign(p.LEFT, p.CENTER);
          p.text(`(${numTxt(r.mark[0])}, ${numTxt(r.mark[1])})`, v.X(r.mark[0]) + 8, v.Y(r.mark[1]) - 10);
        }
        // Curva del estudiante.
        p.stroke(locked ? (ok ? C.ok : C.bad) : C.brand); p.strokeWeight(3);
        drawCurve(p, v, x => value(s.roots, s.a, x));
        // Imanes (apilados si coinciden).
        const seen = new Map();
        s.roots.forEach((x, k) => {
          const n = seen.get(x) || 0; seen.set(x, n + 1);
          const cx = v.X(x), cy = v.Y(0) - n * 22;
          p.stroke(C.ink); p.strokeWeight(2); p.fill(drag === k ? C.N : C.I); p.rect(cx - 9, cy - 9, 18, 18, 4);
          p.noStroke(); p.fill(C.card); p.rect(cx - 9, cy + 3, 18, 6);
        });
        // Fórmula y coeficiente.
        p.noStroke(); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.fill(locked ? (ok ? C.ok : C.bad) : C.ink);
        fitText(p, formula(s.roots, s.a), W / 2, v.box.y + v.box.h + 24, W - 24, 18);
        if (locked && !ok) { p.fill(C.ok); fitText(p, formula(r.roots, r.a), W / 2, v.box.y + v.box.h + 46, W - 24, 14); }
        p.fill(C.R); p.textSize(16); p.text(`a = ${numTxt(s.a)}`, W / 2, H - 28);
        btns.forEach(b => {
          p.stroke(locked ? C.line : C.R); p.strokeWeight(1.5); p.fill(C.card); p.rect(b.x, b.y, b.w, b.h, 10);
          p.noStroke(); p.fill(locked ? C.mute : C.ink); p.textSize(16); p.text(b.d < 0 ? '◀' : '▶', b.x + b.w / 2, b.y + b.h / 2);
        });
      };

      p.mousePressed = () => {
        const tb = tabs.findIndex(t => hitBox(t, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; layout(); api.sfx?.tap?.(); return false; }
        if (locked) return;
        const s = st[cur], b = btns.find(b => hitBox(b, p.mouseX, p.mouseY));
        if (b) { s.a = AS[Math.max(0, Math.min(AS.length - 1, AS.indexOf(s.a) + b.d))]; touch(); api.sfx?.tap?.(); return false; }
        const seen = new Map();
        const pts = s.roots.map(x => { const n = seen.get(x) || 0; seen.set(x, n + 1); return { x: v.X(x), y: v.Y(0) - n * 22 }; });
        // El imán de arriba de la pila es el que se agarra.
        let best = -1, bd = 26;
        pts.forEach((pt, k) => { const d = Math.hypot(pt.x - p.mouseX, pt.y - p.mouseY); if (d <= bd + 0.5) { bd = d; best = k; } });
        drag = best;
        if (drag >= 0) return false;
      };
      p.mouseDragged = () => {
        if (drag < 0 || locked) return;
        const r = params.rounds[cur], x = Math.max(Math.ceil(r.xr[0]) + 1, Math.min(Math.floor(r.xr[1]) - 1, Math.round(v.toX(p.mouseX))));
        if (x !== st[cur].roots[drag]) { st[cur].roots[drag] = x; touch(); }
        return false;
      };
      p.mouseReleased = () => { drag = -1; };
    }, 1.35);

    return {
      loaded: m.ready,
      getState: () => ({ rounds: st.map(s => ({ roots: s.roots.slice(), a: s.a })) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, formula, value, AS };
})();
;
//#archivo js/games/cruz-asintotas.js
// La cruz de asíntotas (cálculo, funciones racionales): arriba está la fórmula y = (px + q)/(x − h). En el
// plano hay una cruz (dos rectas punteadas) que se arrastra (ajuste a enteros); la hipérbola se dibuja
// pegada a la cruz, así que hay que llevarla al lugar correcto: la vertical donde el denominador se anula
// (x = h) y la horizontal a la altura del cociente de los coeficientes principales (y = p).
// params = { rounds: [{ p, q, h, xr, yr }] }   state = { cross: [[x, y]] }

GAMES['cruz-asintotas'] = (() => {
  const center = r => [r.h, r.p];
  const kOf = r => r.p * r.h + r.q;
  function lin(m, b) {
    const mx = m === 1 ? 'x' : m === -1 ? '−x' : `${numTxt(m)}x`;
    return b === 0 ? mx : `${mx} ${b < 0 ? '−' : '+'} ${numTxt(Math.abs(b))}`;
  }
  const fText = r => `y = (${lin(r.p, r.q)}) / (${lin(1, -r.h)})`;
  const same = (c, r) => !!c && c[0] === r.h && c[1] === r.p;

  function grade(state, params) {
    const ok = params.rounds.every((r, i) => same(state.cross[i], r));
    return { ok, solution: params.rounds.map((r, i) => `${i + 1}) x = ${numTxt(r.h)}, y = ${numTxt(r.p)}`).join(' · ') };
  }

  function create(host, params, api) {
    const C = api.palette;
    const cross = params.rounds.map(() => [0, 0]), touched = params.rounds.map(() => false);
    let locked = false, W = 0, H = 0, cur = 0, tabs = [], v = null, drag = null;

    function layout() {
      tabs = roundTabs(params.rounds.length);
      const r = params.rounds[cur], w = W - 24, h = Math.min(H - 84 - 70, w * (r.yr[1] - r.yr[0]) / (r.xr[1] - r.xr[0]));
      v = planeView({ x: 12, y: 84, w, h }, r.xr, r.yr);
    }
    function dashed(p, x, y, col) {
      p.stroke(col); p.strokeWeight(2.5); p.drawingContext.setLineDash([7, 6]);
      p.line(v.X(x), v.box.y + 3, v.X(x), v.box.y + v.box.h - 3); p.line(v.box.x + 3, v.Y(y), v.box.x + v.box.w - 3, v.Y(y));
      p.drawingContext.setLineDash([]);
    }

    const m = mountSketch(host, (p, size) => {
      p.setup = () => { p.createCanvas(size.w, size.h); p.textFont('system-ui'); W = size.w; H = size.h; layout(); };
      p.onResize = () => { W = size.w; H = size.h; layout(); };

      p.draw = () => {
        p.background(C.bg);
        const r = params.rounds[cur], [cx, cy] = cross[cur], k = kOf(r), ok = same(cross[cur], r);
        drawTabs(p, C, tabs, cur, i => (locked ? (same(cross[i], params.rounds[i]) ? C.ok : C.bad) : i === cur ? C.brand : touched[i] ? C.Z : C.line));
        p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD);
        fitText(p, fText(r), W / 2, 62, W - 24, 19);
        drawPlane(p, C, v);
        if (locked && !ok) dashed(p, r.h, r.p, C.ok);
        dashed(p, cx, cy, locked ? (ok ? C.ok : C.bad) : C.N);
        p.stroke(C.brand); p.strokeWeight(3.5);
        drawCurve(p, v, x => k / (x - cx) + cy, v.xr[0], cx - 1e-6, 160);
        drawCurve(p, v, x => k / (x - cx) + cy, cx + 1e-6, v.xr[1], 160);
        // Manija de la cruz.
        p.stroke(C.ink); p.strokeWeight(2); p.fill(drag ? C.N : C.card); p.circle(v.X(cx), v.Y(cy), 22);
        p.noStroke(); p.fill(C.N); p.textSize(12); p.textAlign(p.LEFT, p.BOTTOM);
        p.text(`(${numTxt(cx)}, ${numTxt(cy)})`, Math.min(v.X(cx) + 13, W - 70), v.Y(cy) - 8);
        p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(14);
        const by = v.box.y + v.box.h + 22;
        p.fill(C.N); fitText(p, `Dominio: ℝ ∖ {${numTxt(cx)}}`, W / 4 + 4, by, W / 2 - 12, 14);
        p.fill(C.Z); fitText(p, `Rango: ℝ ∖ {${numTxt(cy)}}`, 3 * W / 4 - 4, by, W / 2 - 12, 14);
        p.fill(C.mute); p.textStyle(p.NORMAL); fitText(p, 'Arrastra el centro de la cruz', W / 2, by + 24, W - 24, 12);
      };

      p.mousePressed = () => {
        const tb = tabs.findIndex(t => hitBox(t, p.mouseX, p.mouseY));
        if (tb >= 0) { cur = tb; layout(); api.sfx?.tap?.(); return false; }
        if (locked || !hitBox(v.box, p.mouseX, p.mouseY)) return;
        drag = true; p.mouseDragged(); return false;
      };
      p.mouseDragged = () => {
        if (!drag || locked) return;
        const r = params.rounds[cur];
        const x = Math.max(Math.ceil(r.xr[0]) + 1, Math.min(Math.floor(r.xr[1]) - 1, Math.round(v.toX(p.mouseX))));
        const y = Math.max(Math.ceil(r.yr[0]) + 1, Math.min(Math.floor(r.yr[1]) - 1, Math.round(v.toY(p.mouseY))));
        if (x !== cross[cur][0] || y !== cross[cur][1]) { cross[cur] = [x, y]; touched[cur] = true; api.ready(touched.every(Boolean)); }
        return false;
      };
      p.mouseReleased = () => { drag = null; };
    }, 1.3);

    return {
      loaded: m.ready,
      getState: () => ({ cross: cross.map(c => c.slice()) }),
      lock() { locked = true; },
      destroy: () => m.remove(),
    };
  }

  return { grade, create, center, kOf, fText };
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
//#archivo js/games/recta-kit.js
// Piezas de dibujo del mundo «La Recta Real» (spec 2026-11-18-algebra-revision). Va después de kit.js y formula.js.
// Flechas sobre la recta, manijas, fichas y la franja de escritura formal (TeX entre $…$).
const RK = (() => {
  const al = (p, col, a) => { const c = p.color(col); c.setAlpha(a); return c; };
  // Ficha con texto. o = { on, col, r, size }.
  function chip(p, C, b, txt, o = {}) {
    const col = o.col ?? C.brand;
    p.stroke(o.on ? col : C.line); p.strokeWeight(o.on ? 2 : 1.2); p.fill(o.on ? al(p, col, 60) : C.card); p.rect(b.x, b.y, b.w, b.h, o.r ?? 9);
    p.noStroke(); p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
    fitText(p, String(txt), b.x + b.w / 2, b.y + b.h / 2 + 1, b.w - 8, o.size ?? 14, b.h - 4);
  }
  // Flecha horizontal de x0 a x1 a la altura y.
  function arrow(p, x0, x1, y, col, w = 4) {
    p.stroke(col); p.strokeWeight(w); p.line(x0, y, x1, y);
    const d = Math.sign(x1 - x0) || 1;
    p.noStroke(); p.fill(col); if (Math.abs(x1 - x0) > 2) p.triangle(x1 + d * 2, y, x1 - d * 11, y - 7, x1 - d * 11, y + 7);
  }
  function knob(p, C, x, y, col) { p.stroke(col); p.strokeWeight(3); p.fill(C.cream ?? C.card); p.circle(x, y, 22); }
  // Franja de escritura formal, con rótulo pequeño opcional.
  function strip(p, C, b, tex, o = {}) {
    if (VELO.on) o = { ...o, kicker: '' };   // en evaluación el rótulo no comenta la respuesta
    p.stroke(C.line); p.strokeWeight(1); p.fill(al(p, C.card, 230)); p.rect(b.x, b.y, b.w, b.h, 12);
    p.noStroke(); p.fill(o.col ?? C.brand); p.rect(b.x + 1, b.y + 9, 3, b.h - 18, 2);
    if (o.kicker) { p.fill(C.mute); p.textStyle(p.BOLD); p.textAlign(p.LEFT, p.CENTER); p.textSize(10); p.text(o.kicker, b.x + 14, b.y + 12); }
    p.fill(C.ink); p.textStyle(p.BOLD); p.textAlign(p.CENTER, p.CENTER);
    fitText(p, tex, b.x + b.w / 2 + 4, b.y + b.h / 2 + (o.kicker ? 7 : 1), b.w - 28, o.size ?? 18, b.h - (o.kicker ? 22 : 10));
  }
  // Número en TeX: entero, decimal corto o fracción (−0.5 → −½).
  const num = v => { if (Number.isInteger(v)) return String(v); for (let d = 2; d <= 12; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`; } return String(+v.toFixed(3)); };
  // Entre paréntesis si es negativo: 3 − (−4).
  const par = v => (v < 0 ? `(${num(v)})` : num(v));
  // Regla de valores con manija: n marcas de x0 a x1; lab(k) rotula la marca k (o null). Devuelve la x de cada marca.
  function track(p, C, x0, x1, y, n, i, lab, col) {
    const X = k => x0 + k * (x1 - x0) / (n - 1);
    p.stroke(C.line); p.strokeWeight(2); p.line(x0, y, x1, y);
    for (let k = 0; k < n; k++) { p.stroke(C.line); p.strokeWeight(1.5); p.line(X(k), y - 4, X(k), y + 4); const t = lab?.(k); if (t != null) TK.label(p, C, t, X(k), y + 18, k === i ? C.brand : C.mute, 10, Math.max(22, (x1 - x0) / n * 1.8)); }
    knob(p, C, X(i), y, col ?? C.brand);
    return X;
  }
  const pick = (x, x0, x1, n) => Math.max(0, Math.min(n - 1, Math.round((x - x0) / (x1 - x0) * (n - 1))));
  // Bloque algebraico: kind 2 = cuadrado x², 1 = barra x (vertical), 0 = cuadrito 1. u = lado x; s = lado 1. Negativo en coral.
  const tileSize = (kind, u, s) => (kind === 2 ? [u, u] : kind === 1 ? [s, u] : [s, s]);
  function tile(p, C, kind, x, y, u, s, neg, o = {}) {
    const [w, h] = tileSize(kind, u, s), col = neg ? C.coral : [C.mint, C.sky, C.sun][2 - kind];
    p.stroke(o.lift ? C.brand : RK_ink(C, col)); p.strokeWeight(o.lift ? 2 : 1.2); p.fill(al(p, col, o.ghost ? 40 : 170)); p.rect(x, y, w, h, 3);
    if (o.label !== false && Math.min(w, h) >= 14) { p.noStroke(); p.fill(C.ink); p.textAlign(p.CENTER, p.CENTER); p.textStyle(p.BOLD); p.textSize(Math.min(12, h * 0.6)); p.text((neg ? '−' : '') + ['1', 'x', 'x²'][kind], x + w / 2, y + h / 2 + 1); }
    return [w, h];
  }
  const RK_ink = (C, col) => C.line;
  // Plano cartesiano en la caja b con la ventana v = { x0, x1, y0, y1 }; o = { step, lx, ly } (rótulos de los ejes).
  // Devuelve { X, Y, iX, iY } para pasar de valores a pantalla y de vuelta.
  function plane(p, C, b, v, o = {}) {
    const X = x => b.x + (x - v.x0) / (v.x1 - v.x0) * b.w, Y = y => b.y + b.h - (y - v.y0) / (v.y1 - v.y0) * b.h;
    const iX = px => v.x0 + (px - b.x) / b.w * (v.x1 - v.x0), iY = py => v.y0 + (b.y + b.h - py) / b.h * (v.y1 - v.y0);
    p.noStroke(); p.fill(al(p, C.card, 150)); p.rect(b.x, b.y, b.w, b.h, 8);
    const st = o.step ?? 1;
    p.stroke(al(p, C.line, 120)); p.strokeWeight(1);
    for (let x = Math.ceil(v.x0 / st) * st; x <= v.x1; x += st) p.line(X(x), b.y, X(x), b.y + b.h);
    for (let y = Math.ceil(v.y0 / st) * st; y <= v.y1; y += st) p.line(b.x, Y(y), b.x + b.w, Y(y));
    p.stroke(C.ink); p.strokeWeight(1.6);
    if (v.y0 <= 0 && v.y1 >= 0) p.line(b.x, Y(0), b.x + b.w, Y(0));
    if (v.x0 <= 0 && v.x1 >= 0) p.line(X(0), b.y, X(0), b.y + b.h);
    if (o.lx) TK.label(p, C, o.lx, b.x + b.w - 10, Math.min(b.y + b.h - 8, Y(0) - 10), C.mute, 10, 30);
    if (o.ly) TK.label(p, C, o.ly, Math.max(b.x + 10, X(0) + 12), b.y + 10, C.mute, 10, 30);
    return { X, Y, iX, iY };
  }
  // Curva y = f(x) recortada a la caja.
  function curve(p, b, M, v, f, col, w = 2.5) {
    p.noFill(); p.stroke(col); p.strokeWeight(w); p.beginShape();
    for (let i = 0; i <= 120; i++) { const x = v.x0 + (v.x1 - v.x0) * i / 120, y = f(x); if (!Number.isFinite(y) || y < v.y0 - 1 || y > v.y1 + 1) { p.endShape(); p.beginShape(); continue; } p.vertex(M.X(x), M.Y(y)); }
    p.endShape();
  }
  return { al, chip, arrow, knob, strip, num, par, track, pick, tile, tileSize, plane, curve };
})();
;
//#archivo js/games/barra-razon.js
// La cinta de la razón (Álgebra, alg-12; spec 2026-11-18-algebra-revision): el diagrama de cinta. Una cinta de T unidades
// se parte con una manija en dos tramos, A y B; abajo se escribe A : B y su forma más simple. Hay que dejar la razón que
// pide la ronda: con 2 : 5 en 35, cada «parte» vale 5 y la cinta queda 10 y 25.
// params = { rounds: [{ T, p, q, A, B }] }   state = { rounds: [{ a }] }   (a: unidades del primer tramo)
GAMES['barra-razon'] = (() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const need = r => (r.T * r.p) / (r.p + r.q);
  let ok = (s, r) => s.a * r.q === (r.T - s.a) * r.p;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 0.95,
    init: r => ({ a: Math.round(r.T / 2) === need(r) ? Math.round(r.T / 2) + 1 : Math.round(r.T / 2) }),
    ok,
    solution: r => `${need(r)} de ${r.A} y ${r.T - need(r)} de ${r.B}`,
    prompt: r => `${r.T} en total, ${r.A} a ${r.B} como ${r.p} : ${r.q}`,
    foot: () => 'Arrastra la manija para partir la cinta',
    layout(G) { G.bar = { x: 16, y: G.H * 0.42, w: G.W - 32, h: 46 }; G.fb = { x: 12, y: G.H - 84, w: G.W - 24, h: 52 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r, bar } = G, a = G.locked && !ok(G.s, r) ? need(r) : G.s.a, b = r.T - a, u = bar.w / r.T, g = gcd(a, b) || 1;
      p.stroke(C.line); p.strokeWeight(1); p.fill(C.sky); p.rect(bar.x, bar.y, a * u, bar.h, 6, 0, 0, 6); p.fill(C.coral); p.rect(bar.x + a * u, bar.y, b * u, bar.h, 0, 6, 6, 0);
      if (u > 5) for (let i = 1; i < r.T; i++) { p.stroke(RK.al(p, C.ink, 50)); p.strokeWeight(1); p.line(bar.x + i * u, bar.y + 4, bar.x + i * u, bar.y + bar.h - 4); }
      TK.label(p, C, `${r.A}: ${a}`, bar.x + a * u / 2, bar.y - 14, C.ink, 12, Math.max(60, a * u)); TK.label(p, C, `${r.B}: ${b}`, bar.x + a * u + b * u / 2, bar.y - 14, C.ink, 12, Math.max(60, b * u));
      G.hx = bar.x + a * u; RK.knob(p, C, G.hx, bar.y + bar.h + 26, C.brand);
      RK.strip(p, C, G.fb, `$${a} : ${b} = ${a / g} : ${b / g}$`, { kicker: `Meta: ${r.p} : ${r.q}`, col: G.locked ? C.ok : ok(G.s, r) ? C.ok : C.brand, size: 20 });
    },
    press(G, x, y) { if (Math.abs(y - (G.bar.y + G.bar.h / 2)) > 60) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.hx, y: G.bar.y + G.bar.h + 26 }, to: { x: G.hx - 50, y: G.bar.y + G.bar.h + 26 }, text: 'Arrastra la manija', ty: G.bar.y - 40 }),
    peek: G => ({ bar: G.bar }),
  });
  game.move = (G, x) => { const r = G.r, a = Math.max(1, Math.min(r.T - 1, Math.round((x - G.bar.x) / (G.bar.w / r.T)))); if (a !== G.s.a || !G.touched[G.cur]) { G.s.a = a; G.touch(); } };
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
//#archivo js/games/precio-original.js
// El precio de antes (Álgebra, alg-13c; spec 2026-11-18-algebra-revision): para volver al precio original se divide entre
// el factor, no se resta el porcentaje. La barra del precio de antes se estira con la manija; el cambio la recorta (o la
// alarga) y el precio de ahora queda al lado. Hay que encontrar el precio de antes que da el precio que se ve en la
// etiqueta.
// params = { rounds: [{ r, now, step, max }] }   (r: cambio en %, negativo = descuento)   state = { rounds: [{ old }] }
GAMES['precio-original'] = (() => {
  const need = r => r.now / (1 + r.r / 100);
  let ok = (s, r) => Math.abs(s.old - need(r)) < 1e-9;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: r => ({ old: r.now }),
    ok,
    solution: r => `${need(r)}: ${need(r)} × ${1 + r.r / 100} = ${r.now}`,
    prompt: r => `Ahora cuesta ${r.now} mil tras ${r.r < 0 ? 'un descuento' : 'un aumento'} del ${Math.abs(r.r)} %. ¿Y antes?`,
    foot: () => 'Arrastra la manija del precio de antes',
    layout(G) { G.y1 = 132; G.y2 = 200; G.tY = G.H - 120; G.fb = { x: 12, y: G.H - 76, w: G.W - 24, h: 48 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, old = G.locked && !ok(G.s, r) ? need(r) : G.s.old, nw = old * (1 + r.r / 100), u = (G.W - 60) / (r.max * 1.25);
      TK.label(p, C, 'antes', 30, G.y1 - 18, C.mute, 10, 50); TK.label(p, C, 'ahora', 30, G.y2 - 18, C.mute, 10, 50);
      p.noStroke(); p.fill(C.sky); p.rect(20, G.y1, old * u, 28, 5); TK.label(p, C, `${+old.toFixed(2)}`, 20 + old * u + 22, G.y1 + 14, C.ink, 12, 50);
      p.fill(r.r < 0 ? C.coral : C.mint); p.rect(20, G.y2, nw * u, 28, 5); TK.label(p, C, `${+nw.toFixed(2)}`, 20 + nw * u + 22, G.y2 + 14, C.ink, 12, 50);
      p.stroke(C.ok); p.strokeWeight(2); p.line(20 + r.now * u, G.y2 - 8, 20 + r.now * u, G.y2 + 36); TK.label(p, C, `etiqueta: ${r.now}`, Math.min(G.W - 50, 20 + r.now * u), G.y2 + 48, C.ok, 11, 90);
      const n = Math.round(r.max / r.step);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, n, Math.round(old / r.step) - 1, k => ((k + 1) % 4 === 0 ? String((k + 1) * r.step) : null));
      RK.strip(p, C, G.fb, `$${+old.toFixed(2)} \\times ${1 + r.r / 100} = ${+nw.toFixed(2)}$`, { col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(Math.round(G.s.old / G.r.step) - 1), y: G.tY }, to: { x: G.X(Math.round(G.s.old / G.r.step) + 3), y: G.tY }, text: 'Arrastra el precio de antes', ty: G.tY - 36 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const r = G.r, v = (RK.pick(x, 30, G.W - 30, Math.round(r.max / r.step)) + 1) * r.step; if (v !== G.s.old || !G.touched[G.cur]) { G.s.old = v; G.touch(); } };
  return Object.assign(game, { need });
})();
;
//#archivo js/games/factorial-cajas.js
// Las filas posibles (Álgebra, alg-15; spec 2026-11-18-algebra-revision): el factorial cuenta de cuántas maneras se pone
// en fila un grupo. Hay n casillas; para la primera hay n opciones, para la segunda n − 1… Se arrastra cuántos objetos
// hay y se ven las opciones de cada casilla multiplicándose: n! = Π k. Hay que llegar al número de filas pedido.
// params = { rounds: [{ target }] }   state = { rounds: [{ n }] }   (de 1 a 7)
GAMES['factorial-cajas'] = (() => {
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const need = q => { for (let n = 1; n <= 7; n++) if (fact(n) === q.target) return n; return -1; };
  let ok = (s, q) => fact(s.n) === q.target;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ n: 2 }),
    ok,
    solution: q => `${need(q)}! = ${q.target}`,
    prompt: q => `¿Cuántos objetos se ponen en fila de ${q.target} maneras?`,
    foot: () => 'Arrastra cuántos objetos hay',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r: q } = G, n = G.locked && !ok(G.s, q) ? need(q) : G.s.n, w = Math.min(44, (G.W - 30) / n - 6);
      for (let i = 0; i < n; i++) {
        const x = G.W / 2 - (n * (w + 6) - 6) / 2 + i * (w + 6);
        p.stroke(C.line); p.strokeWeight(1.4); p.noFill(); p.rect(x, 150, w, w, 8);
        TK.label(p, C, String(n - i), x + w / 2, 150 + w / 2, C.ink, 16, w);
        TK.label(p, C, `opciones`, x + w / 2, 150 + w + 12, C.mute, 8, w + 6);
        if (i) TK.label(p, C, '×', x - 3, 150 + w / 2, C.mute, 12, 10);
      }
      G.X = RK.track(p, C, 40, G.W - 40, G.tY, 7, n - 1, i => String(i + 1));
      RK.strip(p, C, G.fb, `$${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' \\cdot ')} = ${fact(n)}$`, { col: G.locked || ok(G.s, q) ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.n - 1), y: G.tY }, to: { x: G.X(G.s.n + 1), y: G.tY }, text: 'Arrastra cuántos objetos', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const n = RK.pick(x, 40, G.W - 40, 7) + 1; if (n !== G.s.n || !G.touched[G.cur]) { G.s.n = n; G.touch(); } };
  return Object.assign(game, { need, fact });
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
//#archivo js/games/consecutivos.js
// Números seguidos (Álgebra, alg-1; spec 2026-11-18-algebra-revision): plantear una ecuación con una incógnita. Hay k
// números consecutivos (o de dos en dos) que suman S; se arrastra el primero, x, y los demás lo siguen: x, x + d, x + 2d…
// Las barras muestran la suma, que es kx + (algo fijo). Hay que encontrar x.
// params = { rounds: [{ k, d, S }] }   state = { rounds: [{ x }] }   (de 1 a 60)
GAMES['consecutivos'] = (() => {
  const sum = (r, x) => r.k * x + (r.d * r.k * (r.k - 1)) / 2;
  const need = r => (r.S - (r.d * r.k * (r.k - 1)) / 2) / r.k;
  let ok = (s, r) => sum(r, s.x) === r.S;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1,
    init: () => ({ x: 1 }),
    ok,
    solution: r => Array.from({ length: r.k }, (_, i) => need(r) + i * r.d).join(' + ') + ` = ${r.S}`,
    prompt: r => `${r.k} números ${r.d === 1 ? 'seguidos' : r.d === 2 ? 'pares (o impares) seguidos' : `de ${r.d} en ${r.d}`} suman ${r.S}. ¿Cuál es el primero?`,
    foot: () => 'Arrastra el primero: los demás lo siguen',
    layout(G) { G.base = G.H - 150; G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 68, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, x = G.locked && !ok(G.s, r) ? need(r) : G.s.x, w = (G.W - 40) / r.k, top = 60 + r.d * r.k, Y = v => G.base - (G.base - 104) * v / top;
      for (let i = 0; i < r.k; i++) { const v = x + i * r.d; p.noStroke(); p.fill(C.sky); p.rect(20 + i * w + 4, Y(v), w - 8, G.base - Y(v), 3); TK.label(p, C, String(v), 20 + i * w + w / 2, Y(v) - 10, C.ink, 12, w); }
      TK.label(p, C, `suma: ${sum(r, x)}`, G.W / 2, 104, sum(r, x) === r.S && !VELO.on ? C.ok : C.mute, 13, 140);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, 60, x - 1, i => ((i + 1) % 10 === 0 ? String(i + 1) : null));
      RK.strip(p, C, G.fb, `$${r.k}x + ${(r.d * r.k * (r.k - 1)) / 2} = ${r.S}$`, { kicker: `x = ${x}`, col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(G.s.x - 1), y: G.tY }, to: { x: G.X(G.s.x + 12), y: G.tY }, text: 'Arrastra el primero', ty: G.tY - 30 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = RK.pick(x, 30, G.W - 30, 60) + 1; if (v !== G.s.x || !G.touched[G.cur]) { G.s.x = v; G.touch(); } };
  return Object.assign(game, { need });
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
//#archivo js/games/dos-rectas.js
// El punto de las dos rectas (Álgebra, alg-101; spec 2026-11-18-algebra-revision): la solución de un sistema de dos
// ecuaciones lineales es el punto que cumple las dos a la vez, el cruce de sus rectas. Se arrastra un punto por el plano;
// cada ecuación se enciende cuando el punto la cumple. Hay que dejarlo donde se encienden las dos.
// params = { rounds: [{ e1: [a, b, c], e2: [a, b, c] }] }   (ax + by = c)   state = { rounds: [{ x, y }] }   (enteros de −6 a 6)
GAMES['dos-rectas'] = (() => {
  const V = { x0: -6, x1: 6, y0: -6, y1: 6 };
  const on = (e, x, y) => e[0] * x + e[1] * y === e[2];
  let ok = (s, r) => on(r.e1, s.x, s.y) && on(r.e2, s.x, s.y);
  const answer = r => { for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (ok({ x, y }, r)) return { x, y }; return null; };
  const eq = ([a, b, c]) => b === 0 ? `${a === 1 ? '' : a}x = ${c}` : `${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`;
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.35,
    init: r => (ok({ x: 0, y: 0 }, r) ? { x: 1, y: -1 } : { x: 0, y: 0 }),
    ok,
    solution: r => { const a = answer(r); return `(${a.x}, ${a.y})`; },
    prompt: r => `Deja el punto donde se cumplen $${eq(r.e1)}$ y $${eq(r.e2)}$`,
    foot: () => 'Arrastra el punto; cada ecuación se enciende cuando el punto la cumple',
    layout(G) { const s = Math.min(G.W - 32, G.H * 0.5); G.b = { x: (G.W - s) / 2, y: 100, w: s, h: s }; G.fb = { x: 12, y: G.H - 72, w: G.W - 24, h: 46 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, M = G.M = RK.plane(p, C, G.b, V, { step: 1, lx: 'x', ly: 'y' });
      [[r.e1, C.sky], [r.e2, C.coral]].forEach(([e, col]) => {
        if (e[1] === 0) { const x = e[2] / e[0]; p.stroke(col); p.strokeWeight(2.4); p.line(M.X(x), G.b.y, M.X(x), G.b.y + G.b.h); }
        else RK.curve(p, G.b, M, V, x => (e[2] - e[0] * x) / e[1], col, 2.4);
      });
      [[r.e1, C.sky], [r.e2, C.coral]].forEach(([e, col], i) => { const b = { x: 12 + i * (G.W - 24) / 2 + 3, y: G.b.y + G.b.h + 8, w: (G.W - 24) / 2 - 6, h: 30 }, yes = on(e, s.x, s.y); RK.chip(p, C, b, `$${eq(e)}$`, { on: yes && !VELO.on, col: yes && !VELO.on ? C.ok : col, size: 12 }); });
      drawDot(p, C, M.X(s.x), M.Y(s.y), 16, ok(s, r) ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$(x, y) = (${s.x}, ${s.y})$`, { kicker: ok(s, r) ? 'Cumple las dos: es la solución' : 'Busca el cruce', col: G.locked || ok(G.s, r) ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (!hitBox(G.b, x, y)) return false; G.grab = true; game.move(G, x, y); return true; },
    drag(G, x, y) { if (!G.grab) return false; game.move(G, x, y); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.M.X(G.s.x), y: G.M.Y(G.s.y) }, to: { x: G.M.X(G.s.x + 2), y: G.M.Y(G.s.y + 1) }, text: 'Arrastra el punto', ty: G.b.y + 16 }),
    peek: G => ({ b: G.b }),
  });
  game.move = (G, x, y) => { const c = v => Math.max(-6, Math.min(6, Math.round(v))), nx = c(G.M.iX(x)), ny = c(G.M.iY(y)); if (nx !== G.s.x || ny !== G.s.y || !G.touched[G.cur]) { G.s.x = nx; G.s.y = ny; G.touch(); } };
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
//#archivo js/games/orden-kit.js
// Kit de los acertijos de orden y asignación (Preuniversitario, mundo «Acertijos de orden»; spec
// 2026-11-18-preuda-razonamiento-completo). Va después de kit.js y recta-kit.js.
// Un acomodo es una lista: arr[i] = nombre en la casilla i (o null). Las pistas son objetos:
//   en línea: at {a, i} · notAt {a, i} · before {a, b} (a antes que b) · justBefore {a, b} (a justo antes de b) · adj {a, b} ·
//   notAdj {a, b} · end {a} · notEnd {a} · gap {a, b, k} (b está k casillas después de a)
//   en círculo (circ = true): opp {a, b} · adj / notAdj (dando la vuelta) · right {a, b} (b justo a la derecha de a, horario)
// Cada pista trae su texto (`say`) para mostrarla tal como la diría el enunciado.
const ORD = (() => {
  const pos = (arr, a) => arr.indexOf(a);
  function sat(arr, c, circ) {
    const n = arr.length, A = pos(arr, c.a), B = c.b != null ? pos(arr, c.b) : -1;
    if (A < 0 || (c.b != null && B < 0)) return null;               // aún no se puede juzgar
    const d = circ ? (B - A + n) % n : B - A;
    switch (c.t) {
      case 'at': return A === c.i;
      case 'notAt': return A !== c.i;
      case 'before': return A < B;
      case 'justBefore': return B - A === 1;
      case 'gap': return B - A === c.k;
      case 'adj': return circ ? d === 1 || d === n - 1 : Math.abs(A - B) === 1;
      case 'notAdj': return circ ? !(d === 1 || d === n - 1) : Math.abs(A - B) !== 1;
      case 'end': return A === 0 || A === n - 1;
      case 'notEnd': return A !== 0 && A !== n - 1;
      case 'opp': return d === n / 2;
      case 'right': return d === 1;
      default: return false;
    }
  }
  const perms = list => (list.length <= 1 ? [list] : list.flatMap((x, i) => perms([...list.slice(0, i), ...list.slice(i + 1)]).map(p => [x, ...p])));
  // Soluciones de un acertijo. En círculo, la primera persona queda fija en la casilla 0 (girar no cambia nada).
  function solutions(names, clues, circ, fixFirst = circ) {
    const base = fixFirst ? perms(names.slice(1)).map(p => [names[0], ...p]) : perms(names);
    return base.filter(arr => clues.every(c => sat(arr, c, circ)));
  }
  // Iguales salvo un giro (para la mesa redonda).
  const sameRing = (a, b) => a.length === b.length && a.some((_, k) => a.every((x, i) => x === b[(i + k) % b.length]));
  // Fichas que se arrastran a casillas. G.slots = [{x, y, w, h}], G.tray = [{x, y, w, h}] (una por nombre).
  // Devuelve el índice de casilla bajo (x, y) o -1.
  const slotAt = (G, x, y) => (G.slots || []).findIndex(b => hitBox({ x: b.x - 6, y: b.y - 8, w: b.w + 12, h: b.h + 16 }, x, y));
  // press/drag/release comunes: se arrastra un nombre desde la bandeja o desde una casilla; al soltar en una casilla ocupada,
  // los dos se cambian de lugar; al soltar fuera, vuelve a la bandeja.
  function press(G, x, y) {
    const k = slotAt(G, x, y); if (k >= 0 && G.s.arr[k] != null) { G.drag = { name: G.s.arr[k], from: k, x, y }; return true; }
    const t = (G.trayBoxes || []).find(b => hitBox(b, x, y)); if (t) { G.drag = { name: t.name, from: -1, x, y }; return true; }
    return false;
  }
  function drag(G, x, y) { if (!G.drag) return false; G.drag.x = x; G.drag.y = y; return true; }
  function release(G, x, y) {
    const d = G.drag; G.drag = null; if (!d) return;
    const arr = G.s.arr, k = slotAt(G, x, y);
    if (d.from >= 0) arr[d.from] = null;
    if (k >= 0) { const prev = arr[k]; arr[k] = d.name; if (prev != null && d.from >= 0) arr[d.from] = prev; }
    G.touch();
  }
  // Dibuja la bandeja con los nombres que faltan por ubicar (abajo, sobre la franja) y la ficha que se arrastra.
  function drawTray(G, y, col) {
    const { p, C, r } = G, free = r.names.filter(n => !G.s.arr.includes(n) && G.drag?.name !== n), w = Math.min(64, (G.W - 20) / Math.max(1, r.names.length) - 6);
    G.trayBoxes = free.map((name, i) => ({ name, x: G.W / 2 - (free.length * (w + 6) - 6) / 2 + i * (w + 6), y, w, h: 32 }));
    G.trayBoxes.forEach(b => RK.chip(p, C, b, b.name, { size: 12, col }));
    if (G.drag) RK.chip(p, C, { x: G.drag.x - w / 2, y: G.drag.y - 16, w, h: 32 }, G.drag.name, { on: true, col: C.brand, size: 12 });
  }
  // Lista de pistas con ✓ cuando ya se cumplen (en gris si todavía no se pueden juzgar).
  function drawClues(G, x, y, w, circ) {
    const { p, C, r } = G;
    r.clues.forEach((c, i) => { const v = VELO.on ? null : sat(G.s.arr, c, circ); TK.label(p, C, `${v === true ? '✓' : v === false ? '✗' : '·'} ${c.say}`, x + w / 2, y + i * 15, v === true ? C.ok : v === false ? C.bad : C.mute, 10, w); });
  }
  // Juego de acomodar nombres en casillas con pistas. o = { circ, fixFirst (la primera persona ya está en la casilla 0), aspect, slots(G) → [{x, y, w, h}], label(i, r) → rótulo de la
  // casilla, decor(G) (dibujo de la escena, debajo de las fichas), cluesY(G), prompt(r), foot, color }.
  function slotGame(o) {
    const circ = !!o.circ;
    const ok = velo((s, r) => s.arr.every(x => x != null) && r.clues.every(c => sat(s.arr, c, circ)));
    const sols = r => solutions(r.names, r.clues, circ, !!o.fixFirst);
    // En círculo cualquier giro de la solución también vale: se muestra la que deja a la primera persona en la casilla 0.
    const answer = r => ({ arr: sols(r)[0] });
    const game = roundsGame({
      aspect: o.aspect || 1.3,
      init: r => ({ arr: r.names.map((n, i) => (o.fixFirst && i === 0 ? n : null)) }),
      ok,
      answered: (s, r) => s.arr.some((x, i) => x != null && !(o.fixFirst && i === 0)),
      solution: r => answer(r).arr.map((n, i) => `${o.label(i, r)}: ${n}`).join(', '),
      prompt: o.prompt,
      foot: () => o.foot || 'Arrastra cada nombre a su lugar; suéltalo sobre otro para cambiarlos',
      layout(G) { G.slots = o.slots(G); G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
      enter(G) { G.drag = null; G.slots = o.slots(G); },
      draw(G) {
        const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? answer(r) : G.s, good = ok(s, r);
        o.decor?.({ ...G, s });
        G.slots.forEach((b, i) => {
          TK.label(p, C, o.label(i, r), b.lx ?? b.x + b.w / 2, b.ly ?? b.y - 8, C.mute, 9, 60);
          const v = s.arr[i];
          if (v != null && G.drag?.name !== v) RK.chip(p, C, b, v, { on: true, col: good ? C.ok : o.color?.(C) || C.sky, size: 12 });
          else { p.noFill(); p.stroke(C.line); p.strokeWeight(1.2); p.drawingContext.setLineDash([4, 3]); p.rect(b.x, b.y, b.w, b.h, 8); p.drawingContext.setLineDash([]); }
        });
        const cb = o.clues ? o.clues(G) : { x: 16, y: 200, w: G.W - 32 };
        drawClues({ ...G, s }, cb.x, cb.y, cb.w, circ);
        drawTray(G, G.H - 108, C.mint);
        RK.strip(p, C, G.fb, good ? '$\\text{todas las pistas se cumplen}$' : '$\\text{cumple todas las pistas}$', { col: G.locked || good ? C.ok : C.brand, size: 15 });
      },
      press: (G, x, y) => { if (o.fixFirst && slotAt(G, x, y) === 0) return false; return press(G, x, y); }, drag, release: (G, x, y) => { if (o.fixFirst && slotAt(G, x, y) === 0) { G.drag = null; return; } release(G, x, y); },
      demo(G) { const b = G.trayBoxes?.[0]; if (!b) return null; const sol = answer(G.r).arr, k = G.slots.findIndex((_, i) => sol[i] !== b.name), sl = G.slots[k]; return { from: { x: b.x + b.w / 2, y: b.y + 16 }, to: { x: sl.x + sl.w / 2, y: sl.y + sl.h / 2 }, text: 'Arrastra un nombre', ty: b.y - 14 }; },
      peek: G => ({ slots: G.slots, tray: G.trayBoxes }),
    });
    return Object.assign(game, { answer, solutions: sols });
  }
  return { sat, perms, solutions, sameRing, slotAt, press, drag, release, drawTray, drawClues, slotGame };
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
//#archivo js/games/trabajo-conjunto.js
// El trabajo conjunto (Preuniversitario, pu-pr-3; spec 2026-11-18-preuda-razonamiento-completo): si uno hace un trabajo en a
// horas y otro en b, en cada hora hacen 1/a y 1/b: juntos se suman las rapideces, no los tiempos. Se arrastran las horas y el
// tanque se llena con dos colores (lo que aporta cada uno). Hay que dejarlo lleno justo.
// params = { rounds: [{ who: [a, b], a, b }] }   state = { rounds: [{ t }] }   (horas, de media en media)
GAMES['trabajo-conjunto'] = (() => {
  const need = r => r.a * r.b / (r.a + r.b);
  let ok = (s, r) => Math.abs(s.t - need(r)) < 1e-9;
  const max = r => Math.min(r.a, r.b);
  const N = r => Math.round(max(r) * 2);
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ t: 0.5 }),
    ok,
    solution: r => `${RK.num(need(r))} horas`,
    prompt: r => `${r.who[0]} solo tarda ${r.a} h y ${r.who[1]} solo ${r.b} h. ¿Cuánto tardan juntos?`,
    foot: () => 'Arrastra las horas que trabajan juntos',
    layout(G) { G.tY = G.H - 108; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { t: need(r) } : G.s, fa = s.t / r.a, fb = s.t / r.b, tot = fa + fb, good = ok(s, r), x0 = G.W / 2 - 50, y0 = 110, h = G.tY - 180;
      p.noFill(); p.stroke(C.ink); p.strokeWeight(1.6); p.rect(x0, y0, 100, h, 4);
      const ha = Math.min(1, fa) * h, hb = Math.min(1 - Math.min(1, fa), fb) * h;
      p.noStroke(); p.fill(good ? C.ok : C.sky); p.rect(x0 + 2, y0 + h - ha, 96, ha); p.fill(good ? C.ok : C.coral); p.rect(x0 + 2, y0 + h - ha - hb, 96, hb);
      if (tot > 1) TK.label(p, C, 'se rebosa', G.W / 2, y0 - 10, C.bad, 11, 100);
      TK.label(p, C, `${r.who[0]}: ${RK.num(Math.round(fa * 1000) / 1000)}`, x0 - 50, y0 + h - ha / 2, C.sky, 10, 90);
      TK.label(p, C, `${r.who[1]}: ${RK.num(Math.round(fb * 1000) / 1000)}`, x0 + 150, y0 + h - ha - hb / 2, C.coral, 10, 90);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N(r), Math.round(s.t * 2) - 1, i => ((i + 1) % 2 === 0 ? String((i + 1) / 2) : null));
      RK.strip(p, C, G.fb, `$\\tfrac{${RK.num(s.t)}}{${r.a}} + \\tfrac{${RK.num(s.t)}}{${r.b}} ${VELO.on ? '' : good ? '= 1' : tot > 1 ? '> 1' : '< 1'}$`, { kicker: 'Lo que hace cada uno se suma', col: G.locked || good ? C.ok : C.brand, size: 18 });
    },
    press(G, x, y) { if (Math.abs(y - G.tY) > 30) return false; G.grab = true; game.move(G, x); return true; },
    drag(G, x) { if (!G.grab) return false; game.move(G, x); return true; },
    release(G) { G.grab = false; },
    demo: G => ({ from: { x: G.X(0), y: G.tY }, to: { x: G.X(1), y: G.tY }, text: 'Arrastra las horas', ty: G.tY - 28 }),
    peek: G => ({ tY: G.tY }),
  });
  game.move = (G, x) => { const v = (RK.pick(x, 30, G.W - 30, N(G.r)) + 1) / 2; if (v !== G.s.t || !G.touched[G.cur]) { G.s.t = v; G.touch(); } };
  return Object.assign(game, { answer: r => ({ t: need(r) }) });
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
//#archivo js/games/contraejemplo.js
// El contraejemplo (Preuniversitario, pu-lo-2 y pu-lo-4; spec 2026-11-18-preuda-razonamiento-completo): para tumbar «todos
// cumplen» basta UNO que no cumpla; para tumbar «ninguno cumple», uno que sí. En una caja hay fichas; se toca la que tumba la
// frase y el juego la pone a prueba.
// params = { rounds: [{ claim, items: [fichas], bad(x) → bool (true si la ficha tumba la frase) }] }   state = { rounds: [{ pick }] }
GAMES['contraejemplo'] = (() => {
  let ok = (s, r) => s.pick >= 0 && !!r.bad(r.items[s.pick]);
  const first = r => r.items.findIndex(x => r.bad(x));
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: () => ({ pick: -1 }),
    answered: s => s.pick >= 0,
    ok,
    solution: r => `${r.items[first(r)]} tumba la frase`,
    prompt: r => `«${r.claim}». Toca la ficha que la tumba`,
    foot: () => 'Toca una ficha para ponerla a prueba',
    layout(G) { G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) {},
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { pick: first(r) } : G.s, good = ok(s, r), n = r.items.length, per = Math.min(n, 4), cw = Math.min(70, (G.W - 40) / per), rows = Math.ceil(n / per);
      p.stroke(C.line); p.strokeWeight(1); p.fill(RK.al(p, C.card, 160)); p.rect(16, 96, G.W - 32, rows * 56 + 24, 12);
      G.cells = r.items.map((it, i) => {
        const row = Math.floor(i / per), inRow = Math.min(per, n - row * per), x = (G.W - inRow * cw) / 2 + (i % per) * cw, y = 108 + row * 56, b = { x: x + 4, y, w: cw - 8, h: 46, i };
        const on = s.pick === i;
        RK.chip(p, C, b, String(it), { on, col: on ? (good ? C.ok : C.bad) : C.sky, size: 15 });
        return b;
      });
      const it = s.pick >= 0 ? r.items[s.pick] : null;
      RK.strip(p, C, G.fb, it === null ? '$\\text{elige una ficha}$' : VELO.on ? `$\\text{${it}}$` : good ? `$\\text{${it}: la frase cae}$` : `$\\text{${it}: la frase sigue en pie}$`, { col: G.locked || good ? C.ok : C.brand, size: 16 });
    },
    press(G, x, y) { const c = (G.cells || []).find(b => hitBox(b, x, y)); if (!c) return false; G.s.pick = c.i; G.touch(); return true; },
    demo: G => (G.cells ? { from: { x: G.cells[0].x + 20, y: G.cells[0].y + 20 }, to: { x: G.cells[0].x + 20, y: G.cells[0].y + 20 }, text: 'Toca una ficha', ty: G.cells.at(-1).y + 76 } : null),
    peek: G => ({ cells: G.cells }),
  });
  return Object.assign(game, { answer: r => ({ pick: first(r) }) });
})();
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
//#archivo js/games/cinta-ecuacion.js
// La cinta de la ecuación (Preuniversitario, pu-ec-1 y pu-ec-2; spec 2026-11-18-preuda-razonamiento-completo): un problema de
// texto se dibuja como una cinta: cada cantidad es un tramo hecho de x y de un pedazo fijo («Sara tiene 4 más que su
// hermano»: x y x + 4). Se desliza x y la cinta crece; hay que dejarla justo del largo del total.
// params = { rounds: [{ parts: [[coef, constante, rótulo]], total, lo, hi }] }   state = { rounds: [{ x }] }
GAMES['cinta-ecuacion'] = (() => {
  const len = (r, x) => r.parts.reduce((a, [c, k]) => a + c * x + k, 0);
  const need = r => { for (let x = r.lo; x <= r.hi; x++) if (len(r, x) === r.total) return x; return null; };
  let ok = (s, r) => len(r, s.x) === r.total;
  const N = r => r.hi - r.lo + 1;
  const term = (c, k) => { if (c === -1 && k > 0) return `${k} - x`; const a = c === 1 ? 'x' : c === -1 ? '-x' : c === 0 ? '' : `${c}x`; return k ? (a ? `${a} ${k > 0 ? '+' : '-'} ${Math.abs(k)}` : `${k}`) : a; };
  ok = velo(ok);
  const game = roundsGame({
    aspect: 1.15,
    init: r => ({ x: need(r) === r.lo ? r.lo + 1 : r.lo }),
    ok,
    solution: r => `x = ${need(r)}`,
    prompt: r => r.say || `${r.parts.map(p => p[2]).join(" + ")} = ${r.total}`,
    foot: () => 'Desliza x hasta que la cinta llegue al total',
    layout(G) { G.tY = G.H - 104; G.fb = { x: 12, y: G.H - 66, w: G.W - 24, h: 44 }; },
    enter(G) { G.grab = false; },
    draw(G) {
      const { p, C, r } = G, s = G.locked && !ok(G.s, r) ? { x: need(r) } : G.s, good = ok(s, r), x0 = 20, Wt = G.W - 40, top = r.total * 1.25, sc = Wt / top, cols = [C.sky, C.coral, C.mint, C.sun];
      p.stroke(C.ink); p.strokeWeight(1.5); p.drawingContext.setLineDash([6, 4]); p.noFill(); p.rect(x0, 112, r.total * sc, 40, 6); p.drawingContext.setLineDash([]);
      TK.label(p, C, `total ${r.total}`, x0 + r.total * sc / 2, 102, C.ink, 10, 120);
      let x = x0;
      const segs = r.parts.map(([c, k, lab], i) => {
        const v = c * s.x + k, w = Math.max(0, Math.min(v * sc, x0 + Wt - x)), seg = { x, w, v, c, k, lab, i };
        p.noStroke(); p.fill(RK.al(p, cols[i % 4], 200)); p.rect(x, 116, w, 32, 4);
        x += w; return seg;
      });
      segs.forEach(({ x, w, v, c, k, lab, i }) => {
        if (w > 34) TK.label(p, C, `$${term(c, k)}$`, x + w / 2, 132, inkOn(cols[i % 4]), 11, w - 4);
        TK.label(p, C, `${lab}: ${v}`, x + w / 2, 166 + i * 15, C.mute, 9, Math.max(w, 70));
      });
      const L = len(r, s.x), cs = r.parts.reduce((a, p) => a + p[0], 0), ks = r.parts.reduce((a, p) => a + p[1], 0);
      G.X = RK.track(p, C, 30, G.W - 30, G.tY, N(r), s.x - r.lo, k => ((r.lo + k) % 5 === 0 ? String(r.lo + k) : null), good ? C.ok : C.brand);
      RK.strip(p, C, G.fb, `$${term(cs, ks)} = ${L}$`, { kicker: good ? `x = ${s.x}: llega justo` : L < r.total ? 'le falta' : 'se pasa', col: G.locked || good ? C.ok : C.brand, size: 17 });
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
//#archivo js/games/lectura-kit.js
// Kit LEC de comprensión lectora (spec 2026-11-19-preuda-lectura-textos). Juegos en HTML (el texto largo se lee mejor que en un
// lienzo y se adapta solo al ancho y al tema): un panel con el texto de la lección en párrafos numerados y una fábrica de juegos
// de fichas que se arrastran a zonas. Se arrastra con el dedo o el ratón; también se toca la ficha y luego la zona, y con el
// teclado (Enter o espacio). Nada dice si va bien hasta comprobar; la escena sí reacciona en vivo (la balanza se inclina, el
// esqueleto del texto se arma, la oración se lee con la palabra puesta).
//   LEC.doc(doc, { hideBody })      → HTML del panel. doc = { id, title, ficha?: { autor, fuente, fecha }, paras: [...] }
//   LEC.drop(name, def)             → { grade, create } para GAMES[name]. def.norm(params) da las rondas
//                                     { ask, chips: [texto], zones: [{ label, cap }], key: [zona | [zonas] | null por ficha] }
//                                     y def.render(r, ui) arma la escena con ui.zone(i), ui.chip(c), ui.pool(), ui.placed(i).
//   LEC.rounds(name, params)        → las rondas normalizadas (para las pruebas).
//   LEC.sentences(párrafo)          → las oraciones de un párrafo (corta tras . ! ? … cuando sigue mayúscula).
//   LEC.css(id, reglas)             → pone una sola vez en la página los estilos propios de un juego.
const LEC = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  // Texto con __subrayado__ (la palabra por la que pregunta el examen) y **negrita**.
  const fmt = s => esc(s).replace(/__(.+?)__/g, '<u>$1</u>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const DEFS = {};
  let made = 0;

  function doc(d, o = {}) {
    if (!d) return '';
    const ficha = d.ficha ? `<p class="lec-ficha">${[d.ficha.autor, d.ficha.fuente, d.ficha.fecha].filter(Boolean).map(esc).join(' · ')}</p>` : '';
    const body = o.hideBody
      ? `<p class="lec-hidden">${esc(o.hideMsg || 'El texto se abre cuando termines de anticipar.')}</p>`
      // Un texto dibujado (discontinuo-kit.js) se ve: cada párrafo es su pieza.
      : d.paras.map((p, i) => { const n = `<span class="lec-pn" aria-label="párrafo ${i + 1}">${i + 1}</span>`; return d.piezas ? `<div class="lec-p lec-dib">${n}${DIB.pieza(d.piezas[i])}</div>` : `<p class="lec-p">${n}${fmt(p)}</p>`; }).join('');
    return `<details class="lec-doc"${o.closed ? '' : ' open'}><summary><span class="lec-dk">${esc(o.label || 'Texto')}</span><span class="lec-dt">${esc(d.title)}</span></summary>${ficha}<div class="lec-body">${body}</div></details>`;
  }
  const docs = (p, o) => p.docs ? p.docs.map((d, i) => doc(d, { ...o, label: ['Texto Uno', 'Texto Dos'][i], closed: i > 0 })).join('') : doc(p.doc, o);
  const keyOf = k => k == null ? [] : [].concat(k);
  // Orden fijo pero revuelto para mostrar fichas y tonos: los datos ponen la respuesta primero o en el orden de los párrafos, y
  // en pantalla eso no puede notarse. Depende solo del texto, así que no cambia al repintar ni entre sesiones.
  const hash = t => { let h = 2166136261; for (const ch of String(t)) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; };
  const mix = list => list.map((t, i) => [hash(`${t}·${list.length}`), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const first = (s, n = 7) => { const w = s.replace(/__|\*\*/g, '').split(/\s+/); return w.slice(0, n).join(' ') + (w.length > n ? '…' : ''); };

  function rounds(name, params) { return DEFS[name].norm(params); }
  // Sin «lookbehind» (Safari viejo no lo entiende): se marca el corte y luego se parte.
  const sentences = t => String(t).replace(/([.!?…][»”")]?)\s+(?=[¿¡«"(—]?[A-ZÁÉÍÓÚÑ0-9])/g, '$1\u0001').split('\u0001').map(x => x.trim()).filter(Boolean);
  const styled = new Set();
  function css(id, rules) {
    if (styled.has(id) || typeof document === 'undefined' || !document.head?.appendChild) return;
    styled.add(id);
    const el = document.createElement('style');
    el.id = `lec-css-${id}`; el.textContent = rules;
    document.head.appendChild(el);
  }
  // Enter y las flechas sobre el texto, una ficha o una zona no siguen hasta la lección: allá Enter comprueba la respuesta y
  // ← / → cambian de ejercicio. El <summary> conserva su Enter para plegar el texto.
  function guardKeys(box) {
    box.addEventListener('keydown', e => {
      if (['Enter', ' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && e.target !== box) e.stopPropagation();
    });
  }

  function drop(name, def) {
    DEFS[name] = def;
    function grade(state, params) {
      const rs = def.norm(params);
      const ok = rs.every((r, i) => r.key.every((k, c) => {
        const z = state?.rounds?.[i]?.place?.[c] ?? -1;
        return k == null ? z === -1 : keyOf(k).includes(z);
      }));
      const solution = def.solution ? def.solution(rs, params) : rs.map(r => r.zones.map((z, zi) => {
        const cs = r.chips.filter((_, c) => keyOf(r.key[c])[0] === zi);
        return cs.length ? `${z.label}: ${cs.map(t => `«${t}»`).join(', ')}` : '';
      }).filter(Boolean).join(' · ')).join(' | ');
      return { ok, solution };
    }

    function create(host, params, api) {
      const rs = def.norm(params), uid = ++made;
      const st = { rounds: rs.map(r => ({ place: r.chips.map(() => -1) })) };
      let at = 0, sel = -1, locked = false, okAll = null, drag = null;
      const box = document.createElement('div');
      box.className = `lec lec-${name}`;
      box.innerHTML = `${docs(params, { hideBody: def.hideBody, hideMsg: def.hideMsg })}<div class="lec-play"></div>`;
      host.appendChild(box);
      const play = box.querySelector('.lec-play');
      const needAll = r => r.key.every(k => k != null);
      const roundReady = i => {
        const r = rs[i], pl = st.rounds[i].place;
        if (needAll(r)) return pl.every(z => z >= 0);
        return pl.some(z => z >= 0) && r.zones.every((z, zi) => z.cap !== 1 || pl.includes(zi));
      };
      const isReady = () => rs.every((_, i) => roundReady(i));

      function ui(i) {
        const r = rs[i], pl = st.rounds[i].place;
        const mark = c => {
          if (!locked) return c === sel ? ' sel' : '';
          const good = r.key[c] == null ? pl[c] === -1 : keyOf(r.key[c]).includes(pl[c]);
          return pl[c] === -1 && r.key[c] == null ? ' off' : good ? ' good' : ' bad';
        };
        const chip = c => `<span class="lec-chip${mark(c)}" role="button" tabindex="${locked ? -1 : 0}" data-c="${c}" aria-pressed="${c === sel}">${fmt(r.chips[c])}</span>`;
        const placed = zi => r.chips.map((_, c) => c).filter(c => pl[c] === zi);
        const zone = (zi, o = {}) => {
          const z = r.zones[zi], tag = o.inline ? 'span' : 'div', inside = placed(zi).map(chip).join('');
          return `<${tag} class="lec-zone${inside ? ' full' : ''}${o.cls ? ` ${o.cls}` : ''}" role="group" tabindex="${locked ? -1 : 0}" data-zi="${zi}" aria-label="${esc(z.label)}${inside ? '' : ', vacía'}">${o.noLabel ? '' : `<span class="lec-zl">${fmt(z.label)}</span>`}${o.before || ''}${inside || (o.inline ? '<span class="lec-gap"> </span>' : '')}${o.after || ''}</${tag}>`;
        };
        const pool = () => {
          const order = mix(r.chips), free = order.filter(c => pl[c] === -1);
          return `<div class="lec-pool" role="group" tabindex="${locked ? -1 : 0}" aria-label="Bandeja de fichas">${free.map(chip).join('') || '<span class="lec-empty">Todas las fichas están puestas.</span>'}</div>`;
        };
        return { r, pl, chip, zone, pool, placed, fmt, esc, first, locked, doc: params.doc, count: zi => placed(zi).length };
      }

      function render() {
        const r = rs[at], n = rs.length;
        const tabs = n > 1 ? `<div class="lec-tabs" role="tablist">${rs.map((_, i) => `<span role="tab" class="lec-tab${i === at ? ' on' : ''}${st.rounds[i].place.some(z => z >= 0) ? ' has' : ''}" data-tab="${i}" id="lec-tab-${uid}-${i}" aria-selected="${i === at}" tabindex="${i === at ? 0 : -1}">${i + 1}</span>`).join('')}</div>` : '';
        const scene = (def.render || defaultRender)(r, ui(at));
        const foot = locked ? (okAll ? 'Muy bien.' : 'En verde lo que quedó bien; en rojo lo que va en otro lugar.')
          : sel >= 0 ? 'Ahora toca la zona donde va (o arrástrala).' : (def.foot || 'Arrastra cada ficha a su lugar, o tócala y luego toca la zona.');
        play.innerHTML = `${tabs}${r.ask ? `<p class="lec-ask">${fmt(r.ask)}</p>` : ''}${scene}<p class="lec-foot">${foot}</p>`;
        if (def.hideBody && locked) box.querySelector('.lec-body').innerHTML = params.doc.paras.map((p, i) => `<p class="lec-p"><span class="lec-pn">${i + 1}</span>${fmt(p)}</p>`).join('');
      }
      function defaultRender(r, u) {
        return `<div class="lec-zones lec-${def.layout || 'bins'}">${r.zones.map((_, zi) => u.zone(zi)).join('')}</div>${u.pool()}`;
      }
      function place(c, zi) {
        const r = rs[at], pl = st.rounds[at].place;
        if (zi >= 0 && r.zones[zi].cap === 1) pl.forEach((z, k) => { if (z === zi && k !== c) pl[k] = -1; });
        pl[c] = zi; sel = -1;
        api.sfx?.tap?.();
        render();
        api.ready(isReady());
      }
      const focusChip = c => play.querySelector(`.lec-chip[data-c="${c}"]`)?.focus({ preventScroll: true });

      play.addEventListener('pointerdown', e => {
        const ch = e.target.closest('.lec-chip');
        if (!ch || locked || e.button > 0 || drag) return;
        drag = { c: +ch.dataset.c, x: e.clientX, y: e.clientY, el: ch, ghost: null, id: e.pointerId };
        (() => { try { ch.setPointerCapture(e.pointerId); } catch { /* puntero sintético */ } })();
        e.preventDefault();
      });
      play.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) {
          drag.ghost = drag.el.cloneNode(true);
          drag.ghost.classList.add('lec-ghost');
          document.body.appendChild(drag.ghost);
          drag.el.classList.add('lifting');
        }
        if (drag.ghost) {
          drag.ghost.style.left = `${e.clientX / zk()}px`; drag.ghost.style.top = `${e.clientY / zk()}px`;
          play.querySelectorAll('.lec-zone.over').forEach(z => z.classList.remove('over'));
          drag.ghost.hidden = true;
          document.elementFromPoint(e.clientX, e.clientY)?.closest('.lec-zone')?.classList.add('over');
          drag.ghost.hidden = false;
        }
      });
      const endDrag = e => {
        if (!drag || e.pointerId !== drag.id) return;
        const d = drag; drag = null;
        if (d.ghost) {
          d.ghost.remove();
          const t = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY);
          const z = t?.closest('.lec-zone'), pool = t?.closest('.lec-pool');
          if (z && play.contains(z)) place(d.c, +z.dataset.zi);
          else if (pool && play.contains(pool)) place(d.c, -1);
          else render();
        } else if (e.type === 'pointerup') {
          const z = d.el.closest('.lec-zone');
          if (z && sel >= 0 && sel !== d.c) { const c = sel; place(c, +z.dataset.zi); focusChip(c); return; }
          sel = sel === d.c ? -1 : d.c; api.sfx?.tap?.(); render(); focusChip(d.c);
        }
      };
      play.addEventListener('pointerup', endDrag);
      play.addEventListener('pointercancel', endDrag);
      play.addEventListener('click', e => {
        const tab = e.target.closest('.lec-tab');
        if (tab) { at = +tab.dataset.tab; sel = -1; render(); return; }
        if (locked || e.target.closest('.lec-chip')) return;
        const z = e.target.closest('.lec-zone');
        if (z && sel >= 0) { place(sel, +z.dataset.zi); return; }
        if (e.target.closest('.lec-pool') && sel >= 0) place(sel, -1);
      });
      // Las teclas que usa el juego no siguen hasta la lección (allá Enter comprueba y las flechas cambian de ejercicio).
      play.addEventListener('keydown', e => {
        const act = e.key === 'Enter' || e.key === ' ';
        const tab = e.target.closest('.lec-tab');
        if (tab) {
          const to = typeof rovingIndex === 'function' ? rovingIndex(e.key, at, rs.length) : -1;
          if (to < 0) { if (act) e.stopPropagation(); return; }
          e.preventDefault(); e.stopPropagation(); at = to; sel = -1; render();
          play.querySelector(`.lec-tab[data-tab="${at}"]`)?.focus();
          return;
        }
        if (!act || locked) return;
        const ch = e.target.closest('.lec-chip'), z = e.target.closest('.lec-zone');
        if (ch && !(z && sel >= 0 && sel !== +ch.dataset.c)) {
          e.preventDefault(); e.stopPropagation();
          const c = +ch.dataset.c; sel = sel === c ? -1 : c; render(); focusChip(c);
        } else if (z && sel >= 0) {
          e.preventDefault(); e.stopPropagation();
          const c = sel; place(c, +z.dataset.zi); focusChip(c);
        } else if (e.target.closest('.lec-pool') && sel >= 0) {
          e.preventDefault(); e.stopPropagation();
          const c = sel; place(c, -1); focusChip(c);
        }
      });
      guardKeys(box);
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => JSON.parse(JSON.stringify(st)),
        lock(ok) { locked = true; okAll = ok; sel = -1; render(); },
        destroy() { drag?.ghost?.remove(); box.remove(); },
        // Para el robot del navegador: la ronda, el estado y la jugada de la clave.
        // Una zona de cupo 1 recibe una sola ficha: si la clave admite varias zonas (los renglones de un resumen), cada ficha toma una libre.
        peek: () => ({ at, state: st, solve: rs.map(r => { const used = new Set(); return r.key.map(k => { const z = keyOf(k).find(z => r.zones[z].cap !== 1 || !used.has(z)) ?? -1; used.add(z); return z; }); }) }),
      };
    }
    return { grade, create };
  }

  // Relación que dibuja cada conector (conector-bisagra): se ve en vivo, no dice si es la que pide el texto.
  const REL = [
    [/^(pero|sin embargo|no obstante|aunque|en cambio|mientras que|por el contrario)/i, '↔', 'contraste'],
    [/^(por eso|por tanto|por lo tanto|así que|en consecuencia|de modo que|de ahí que)/i, '→', 'consecuencia'],
    [/^(porque|ya que|puesto que|dado que|pues)/i, '←', 'causa'],
    [/^(además|también|asimismo|incluso|más aún)/i, '+', 'suma'],
    [/^(por ejemplo|es decir|o sea|en otras palabras)/i, '=', 'aclara o ejemplifica'],
    [/^(en conclusión|en suma|en resumen|en fin)/i, '∴', 'cierra'],
    [/^(si|siempre que|con tal de que)\b/i, '⇒', 'condición'],
    [/^(después|luego|primero|al final|finalmente|antes|entonces)\b/i, '⇢', 'orden en el tiempo'],
  ];
  const rel = w => { const m = REL.find(([re]) => re.test(String(w).trim())); return m ? { sym: m[1], name: m[2] } : { sym: '·', name: 'otra relación' }; };

  return { esc, fmt, doc, docs, drop, rounds, first, rel, keyOf, guardKeys, mix, sentences, css };
})();
;
//#archivo js/games/pregunta-examen.js
// Pregunta de examen (lectura, kit LEC; spec 2026-11-19-preuda-lectura-textos): el formato real del examen de admisión, con el
// texto arriba en párrafos numerados, el enunciado y cuatro opciones A–D. Se toca una opción. Es el único juego de opción
// múltiple de lectura y va solo en evaluaciones y entrenamiento, nunca en lecciones: el examen es así y hay que practicarlo.
// params = { doc | docs, q, options: [4], answer }
// state = { pick: índice o -1 }
GAMES['pregunta-examen'] = (() => {
  const L = 'ABCD';
  function grade(state, params) {
    return { ok: state?.pick === params.answer, solution: `${L[params.answer]}. ${params.options[params.answer]}` };
  }
  function create(host, params, api) {
    const st = { pick: -1 };
    let locked = false;
    const box = document.createElement('div');
    box.className = 'lec lec-examen';
    box.innerHTML = `${LEC.docs(params)}<div class="lec-play"></div>`;
    host.appendChild(box);
    const play = box.querySelector('.lec-play');
    function render() {
      play.innerHTML = `<p class="lec-q">${LEC.fmt(params.q)}</p><div class="lec-opts" role="radiogroup" aria-label="Opciones">${params.options.map((o, i) => {
        const cls = locked ? (i === params.answer ? ' good' : i === st.pick ? ' bad' : '') : i === st.pick ? ' on' : '';
        return `<span class="lec-opt${cls}" role="radio" tabindex="${locked ? -1 : (st.pick < 0 ? (i === 0 ? 0 : -1) : (i === st.pick ? 0 : -1))}" aria-checked="${i === st.pick}" data-i="${i}"><b>${L[i]}.</b><span>${LEC.fmt(o)}</span></span>`;
      }).join('')}</div>`;
    }
    const pick = i => { st.pick = i; api.sfx?.tap?.(); render(); play.querySelector(`.lec-opt[data-i="${i}"]`)?.focus({ preventScroll: true }); api.ready(true); };
    play.addEventListener('click', e => { const o = e.target.closest('.lec-opt'); if (o && !locked) pick(+o.dataset.i); });
    play.addEventListener('keydown', e => {
      const o = e.target.closest('.lec-opt');
      if (!o || locked) return;
      const i = +o.dataset.i, d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); pick((i + d + 4) % 4); }
      else if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); pick(i); }
    });
    LEC.guardKeys(box);
    render();
    return {
      loaded: Promise.resolve(),
      getState: () => ({ pick: st.pick }),
      lock() { locked = true; render(); },
      destroy() { box.remove(); },
      peek: () => ({ state: st, solve: params.answer }),
    };
  }
  return { grade, create };
})();
;
//#archivo js/games/examen-kit.js
// Zona de examen del Preuniversitario, razonamiento lógico (spec 2026-11-20-preuda-razonamiento-diez). Tres juegos HTML que
// ponen el concepto de la lección en un problema como los del examen, cada uno con un gesto distinto:
//   completa-solucion  el problema y su solución con huecos: se arrastran las fichas a los huecos (un toque la manda al primer hueco libre).
//                      params = { q, lines: ['… [[valor]] …'], extra: [fichas que sobran] }   state = { fill: [texto | null] }
//   caza-error         una solución con un paso equivocado: se toca el paso y se le arrastra encima la corrección.
//                      params = { q, steps: [texto], wrong, fixes: [texto], fix }             state = { line, fix }
//   opcion-examen      la pregunta en el formato real, con opciones A–D.
//                      params = { q, options: [4], answer }                                    state = { pick }
// Los textos llevan TeX entre $…$. En `lines`, los huecos [[…]] van fuera de las fórmulas.
const EXQ = (() => {
  // «30 %» no se parte entre dos renglones.
  const T = s => { s = String(s).replace(/(\d) %/g, '$1 %'); return typeof tex === 'function' ? tex(s) : s; };
  const TAG = '<p class="exq-tag"><i></i>Como en el examen</p>';
  const head = p => `${TAG}<div class="exq-q">${T(p.q)}</div>`;
  const BL = /\[\[(.+?)\]\]/g;
  const blanksOf = p => p.lines.flatMap(l => [...l.matchAll(BL)].map(m => m[1]));
  // Orden fijo y revuelto (no depende del azar: la misma ficha queda siempre en el mismo sitio).
  const mix = (list, seed) => {
    const h = s => { let x = 2166136261 ^ seed; for (const ch of s) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };
    return list.map((t, i) => [h(`${t}#${i}`), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  };
  const box = (host, cls) => { const b = document.createElement('div'); b.className = `exq ${cls}`; host.appendChild(b); return b; };

  // Arrastre de fichas con el dedo o el ratón. onDrop(ficha, elemento bajo el dedo); un toque sin mover llama onTap(ficha).
  function drag(root, sel, { onDrop, onTap, live }) {
    let d = null;
    root.addEventListener('pointerdown', e => {
      const el = e.target.closest(sel);
      if (!el || !live() || d) return;
      d = { el, id: e.pointerId, x: e.clientX, y: e.clientY, ghost: null };
    });
    const move = e => {
      if (!d || e.pointerId !== d.id) return;
      // En una bandeja que se desliza de lado (touch-action: pan-x), el gesto horizontal es del navegador.
      const lado = e.pointerType === 'touch' && Math.abs(e.clientX - d.x) > Math.abs(e.clientY - d.y) && getComputedStyle(d.el).touchAction === 'pan-x';
      if (!d.ghost && !lado && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 7) {
        const r = d.el.getBoundingClientRect();
        d.ghost = d.el.cloneNode(true);
        d.ghost.classList.add('exq-ghost');
        Object.assign(d.ghost.style, { width: `${r.width / zk()}px`, left: `${r.left / zk()}px`, top: `${r.top / zk()}px` });
        d.ox = e.clientX - r.left; d.oy = e.clientY - r.top;
        document.body.appendChild(d.ghost);
        d.el.classList.add('lift');
      }
      if (d.ghost) {
        e.preventDefault();
        d.ghost.style.left = `${(e.clientX - d.ox) / zk()}px`; d.ghost.style.top = `${(e.clientY - d.oy) / zk()}px`;
        const over = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]');
        root.querySelectorAll('.over').forEach(o => o !== over && o.classList.remove('over'));
        if (over && root.contains(over)) over.classList.add('over');
      }
    };
    const up = e => {
      if (!d || e.pointerId !== d.id) return;
      const { el, ghost } = d; d = null;
      el.classList.remove('lift');
      root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
      if (!ghost) return;     // sin arrastre: el click normal hace de toque
      ghost.remove();
      if (!live() || e.type === 'pointercancel') return;
      const over = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]');
      root.dataset.dragged = '1'; setTimeout(() => { delete root.dataset.dragged; }, 60);
      if (over && root.contains(over)) onDrop(el, over);
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    root.addEventListener('click', e => {
      if (root.dataset.dragged || !live()) return;
      const el = e.target.closest(sel);
      if (el) onTap(el);
    });
    return () => { d?.ghost?.remove(); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
  }

  // ── completa-solucion ──────────────────────────────────────────────────────────────────────────────────────────────
  // Renglón (desde 1) en que cae cada hueco, para decir dónde mirar sin decir qué va.
  const renglones = params => params.lines.flatMap((l, i) => Array((l.split(BL).length - 1) / 2).fill(i + 1));
  const completa = {
    errores: [
      { si: (s, p) => blanksOf(p).some((b, i) => s?.fill?.[i] !== b),
        dice(s, p) { const bl = blanksOf(p), r = [...new Set(renglones(p).filter((_, i) => s?.fill?.[i] !== bl[i]))]; return `Revisa ${r.length === 1 ? `el renglón ${r[0]}` : `los renglones ${r.join(' y ')}`}: lo que pusiste ahí no sale de esa cuenta. Hazla aparte y compara; entre las fichas hay errores típicos.`; },
        ej(p) { const bl = blanksOf(p), otra = (p.extra || [])[0] ?? bl[1] ?? null; return { fill: bl.map((b, i) => (i ? b : otra)) }; } },
    ],
    grade(state, params) {
      const bl = blanksOf(params);
      return { ok: bl.every((b, i) => state?.fill?.[i] === b), solution: params.lines.map(l => l.replace(BL, '$1')).join(' · ') };
    },
    solve: params => ({ fill: blanksOf(params) }),
    create(host, params, api) {
      const bl = blanksOf(params), chips = [...bl, ...(params.extra || [])], order = mix(chips, params.q.length);
      const fill = bl.map(() => -1);      // índice de la ficha puesta en cada hueco
      let locked = false;
      const b = box(host, 'exq-completa');
      const used = c => fill.includes(c);
      function render() {
        let n = 0;
        const line = l => l.split(BL).map((s, i) => {
          if (i % 2 === 0) return T(s);
          const k = n++, c = fill[k];
          const cls = locked ? (c >= 0 && chips[c] === bl[k] ? ' good' : ' bad') : c >= 0 ? ' full' : '';
          return `<button type="button" class="exq-blank${cls}" data-drop data-b="${k}" aria-label="hueco ${k + 1}${c >= 0 ? `: ${chips[c]}` : ', vacío'}">${locked ? T(bl[k]) : c >= 0 ? T(chips[c]) : ''}</button>`;
        }).join('');
        const tray = order.filter(c => !used(c)).map(c => `<button type="button" class="exq-chip" data-c="${c}">${T(chips[c])}</button>`).join('');
        b.innerHTML = `${head(params)}<ol class="exq-sol">${params.lines.map(l => `<li>${line(l)}</li>`).join('')}</ol>
          ${locked ? '' : `<div class="exq-tray" data-drop data-tray aria-label="Fichas">${tray || '<span class="exq-empty">Toca un hueco para devolver su ficha</span>'}</div>`}`;
      }
      const put = (c, k) => { const was = fill.indexOf(c); if (was >= 0) fill[was] = -1; fill[k] = c; after(); };
      const after = () => { api.sfx?.tap?.(); render(); api.ready(fill.every(c => c >= 0)); };
      const off = drag(b, '.exq-chip, .exq-blank.full', {
        live: () => !locked,
        onDrop(el, over) {
          const c = el.dataset.c != null ? +el.dataset.c : fill[+el.dataset.b];
          if (over.dataset.b != null) put(c, +over.dataset.b);
          else if (over.dataset.tray != null && el.dataset.b != null) { fill[+el.dataset.b] = -1; after(); }
        },
        onTap(el) {
          if (el.dataset.c != null) {
            const free = fill.indexOf(-1);
            if (free >= 0) put(+el.dataset.c, free);
          } else { fill[+el.dataset.b] = -1; after(); }
        },
      });
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ fill: fill.map(c => (c >= 0 ? chips[c] : null)) }),
        lock() { locked = true; render(); },
        destroy() { off(); b.remove(); },
        peek: () => ({ fill, chips, solve: bl }),
      };
    },
  };

  // ── caza-error ─────────────────────────────────────────────────────────────────────────────────────────────────────
  const caza = {
    errores: [
      { si: (s, p) => s?.line !== p.wrong,
        dice: (s, p) => `El paso ${(s?.line ?? 0) + 1} sí se justifica: haz esa cuenta por tu lado y verás que da lo que dice. El error está en otro paso.`,
        ej: p => ({ line: (p.wrong + 1) % p.steps.length, fix: p.fix }) },
      { si: (s, p) => s?.line === p.wrong && s?.fix !== p.fix,
        dice: 'El error sí está en ese paso, pero esa corrección tampoco sale. Rehaz solo la cuenta de ese paso, despacio, y compara con las fichas.',
        ej: p => ({ line: p.wrong, fix: (p.fix + 1) % p.fixes.length }) },
    ],
    grade(state, params) {
      return { ok: state?.line === params.wrong && state?.fix === params.fix, solution: `El error está en el paso ${params.wrong + 1}. Debía ser: ${params.fixes[params.fix]}` };
    },
    solve: params => ({ line: params.wrong, fix: params.fix }),
    create(host, params, api) {
      const st = { line: -1, fix: -1 };
      let locked = false;
      const order = mix(params.fixes, params.q.length + 7);
      const b = box(host, 'exq-caza');
      function render() {
        const steps = params.steps.map((s, i) => {
          const on = i === st.line, fixed = on && st.fix >= 0;
          const cls = locked ? (i === params.wrong ? ' good' : on ? ' bad' : '') : on ? ' on' : '';
          const show = locked && i === params.wrong ? params.fixes[params.fix] : fixed ? params.fixes[st.fix] : null;
          return `<li><button type="button" class="exq-step${cls}" data-drop data-i="${i}" aria-pressed="${on}"><span class="exq-n">${i + 1}</span><span class="exq-t">${show != null ? `<s>${T(s)}</s><b>${T(show)}</b>` : T(s)}</span></button></li>`;
        }).join('');
        const tray = st.line < 0 ? '<span class="exq-empty">Toca el paso que no se justifica</span>'
          : order.map(f => `<button type="button" class="exq-chip wide${f === st.fix ? ' on' : ''}" data-f="${f}">${T(params.fixes[f])}</button>`).join('');
        b.innerHTML = `${head(params)}<p class="exq-sub">Esta solución tiene <b>un paso equivocado</b>.</p><ol class="exq-steps">${steps}</ol>
          ${locked ? '' : `<p class="exq-sub">${st.line < 0 ? '' : 'Arrastra al paso cómo debía quedar:'}</p><div class="exq-tray col">${tray}</div>`}`;
      }
      const after = () => { api.sfx?.tap?.(); render(); api.ready(st.line >= 0 && st.fix >= 0); };
      const off = drag(b, '.exq-chip, .exq-step', {
        live: () => !locked,
        onDrop(el, over) { if (el.dataset.f != null && over.dataset.i != null) { st.line = +over.dataset.i; st.fix = +el.dataset.f; after(); } },
        onTap(el) {
          if (el.dataset.f != null) st.fix = +el.dataset.f;
          else { const i = +el.dataset.i; if (st.line !== i) { st.line = i; st.fix = -1; } }
          after();
        },
      });
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ ...st }),
        lock() { locked = true; render(); },
        destroy() { off(); b.remove(); },
        peek: () => ({ state: st, solve: { line: params.wrong, fix: params.fix } }),
      };
    },
  };

  // ── opcion-examen ──────────────────────────────────────────────────────────────────────────────────────────────────
  const L = 'ABCD';
  const opcion = {
    errores: [
      { si: (s, p) => s?.pick !== p.answer,
        dice: (s, p) => p.porque?.[s?.pick] || 'Esa opción es a la que se llega con un tropiezo en el camino. Tapa las opciones, vuelve al enunciado y haz la cuenta paso a paso; después compara.',
        ej: p => ({ pick: (p.answer + 1) % p.options.length }) },
    ],
    grade(state, params) { return { ok: state?.pick === params.answer, solution: `${L[params.answer]}. ${params.options[params.answer]}` }; },
    solve: params => ({ pick: params.answer }),
    create(host, params, api) {
      const st = { pick: -1 };
      let locked = false;
      const b = box(host, 'exq-opcion');
      function render() {
        b.innerHTML = `${head(params)}<div class="exq-opts" role="radiogroup" aria-label="Opciones">${params.options.map((o, i) => {
          const cls = locked ? (i === params.answer ? ' good' : i === st.pick ? ' bad' : '') : i === st.pick ? ' on' : '';
          return `<button type="button" class="exq-opt${cls}" role="radio" aria-checked="${i === st.pick}" data-i="${i}"><b>${L[i]}</b><span>${T(o)}</span></button>`;
        }).join('')}</div>`;
      }
      b.addEventListener('click', e => {
        const o = e.target.closest('.exq-opt');
        if (!o || locked) return;
        st.pick = +o.dataset.i; api.sfx?.tap?.(); render(); api.ready(true);
        b.querySelector(`.exq-opt[data-i="${st.pick}"]`)?.focus({ preventScroll: true });
      });
      render();
      return {
        loaded: Promise.resolve(),
        getState: () => ({ ...st }),
        lock() { locked = true; render(); },
        destroy() { b.remove(); },
        peek: () => ({ state: st, solve: params.answer }),
      };
    },
  };

  return { completa, caza, opcion, blanksOf, drag };
})();
;
//#archivo js/games/completa-solucion.js
// Zona de examen del Preuniversitario (spec 2026-11-20-preuda-razonamiento-diez). El juego está en examen-kit.js (EXQ.completa),
// con los otros dos formatos «como en el examen»: comparten el rótulo, el estilo (css/examen.css) y el arrastre de fichas.
GAMES['completa-solucion'] = EXQ.completa;
;
//#archivo js/games/caza-error.js
// Zona de examen del Preuniversitario (spec 2026-11-20-preuda-razonamiento-diez). El juego está en examen-kit.js (EXQ.caza),
// con los otros dos formatos «como en el examen»: comparten el rótulo, el estilo (css/examen.css) y el arrastre de fichas.
GAMES['caza-error'] = EXQ.caza;
;
//#archivo js/games/opcion-examen.js
// Zona de examen del Preuniversitario (spec 2026-11-20-preuda-razonamiento-diez). El juego está en examen-kit.js (EXQ.opcion),
// con los otros dos formatos «como en el examen»: comparten el rótulo, el estilo (css/examen.css) y el arrastre de fichas.
GAMES['opcion-examen'] = EXQ.opcion;
;
//#archivo js/games/lab-kit.js
// Kit de los laboratorios virtuales (spec 2026-11-30-laboratorios-virtuales-design): el error de medida, la regla de la
// prueba justa, el cuaderno de ensayos y su gráfica (puros: texto y números), los gestos del aparato (LAB.asas) y el juego
// completo (LAB.juego), con su calificación y su corrección. Cada laboratorio pone su modelo y su aparato.
// Va después de explora-kit.js.
const LAB = (() => {
  // Error de medida de ±0.01, fijo para cada `clave`: repetir da lecturas un poco distintas y la calificación no cambia.
  function ruido(clave) {
    let h = 2166136261;
    for (const c of String(clave)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    return [-0.01, 0, 0.01][(h >>> 8) % 3];
  }

  const anota = (ensayos, e) => [...ensayos, { ...e }];   // el cuaderno no borra nada solo

  // Prueba justa: entre los ensayos hay tres o más con todo igual menos `meta`, con tres valores distintos de `meta` que
  // además cumplan `cumple(valores, posiciones)`. Devuelve sus posiciones, o null.
  function justa(ensayos, meta, vars, cumple = () => true) {
    const grupos = new Map();
    ensayos.forEach((e, i) => {
      const k = vars.filter(v => v !== meta).map(v => e[v]).join('|');
      if (!grupos.has(k)) grupos.set(k, new Map());
      grupos.get(k).set(e[meta], i);   // de un valor repetido queda el último ensayo
    });
    for (const g of grupos.values()) {
      const pos = [...g.values()].sort((a, b) => a - b);
      if (g.size >= 3 && cumple([...g.keys()], pos)) return pos;
    }
    return null;
  }

  // cols: [[clave, título]]; filas: [{ celdas: [texto], cls }].
  function cuadernoHTML(cols, filas) {
    if (!filas.length) return '<p class="lab-vacio">Aún no hay ensayos. Cada ensayo que hagas se anota en una fila.</p>';
    return `<table class="lab-tabla"><thead><tr><th scope="col">#</th>${cols.map(c => `<th scope="col">${c[1]}</th>`).join('')}</tr></thead><tbody>${filas.map((f, i) =>
      `<tr class="${f.cls || ''}"><th scope="row">${i + 1}</th>${f.celdas.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }

  // Un punto por ensayo. { xs: [[valor, rótulo]], ymax, puntos: [{ x, y, cls, t (su valor escrito) }], et (eje vertical),
  // banda: [lo, hi], linea: y de una raya de comparación }.
  function graficaSVG({ xs, ymax, puntos, et, banda, linea, aria }) {
    const W = 340, H = 156, X0 = 44, X1 = 312, Y0 = 126, Y1 = 32, vals = xs.map(x => x[0]), lo = Math.min(...vals), hi = Math.max(...vals);
    const n = v => Math.round(v * 10) / 10, X = v => n(X0 + (v - lo) / (hi - lo || 1) * (X1 - X0)), Y = v => n(Y0 - v / ymax * (Y0 - Y1));
    let h = banda ? `<rect class="lab-banda" x="${X0 - 8}" y="${Y(banda[1])}" width="${X1 - X0 + 16}" height="${n(Y(banda[0]) - Y(banda[1]))}"/>` : '';
    const paso = ymax <= 4 ? 1 : ymax <= 8 ? 2 : ymax / 4;
    for (let v = 0; v <= ymax; v += paso) h += `<line class="lab-reja" x1="${X0 - 8}" y1="${Y(v)}" x2="${X1 + 8}" y2="${Y(v)}"/><text class="lab-lb" x="${X0 - 22}" y="${n(Y(v) + 4)}">${v}</text>`;
    for (const [v, t] of xs) h += `<text class="lab-lb" x="${X(v)}" y="${Y0 + 20}">${t}</text>`;
    if (linea != null) h += `<line class="lab-linea" x1="${X0 - 8}" y1="${Y(linea)}" x2="${X1 + 8}" y2="${Y(linea)}"/>`;
    const con = puntos.filter(p => p.y != null);   // un ensayo sin valor (un cortocircuito) no tiene punto
    for (const p of con) h += `<circle class="lab-punto ${p.cls || ''}" cx="${X(p.x)}" cy="${Y(Math.min(p.y, ymax))}" r="5"/>`;
    for (const p of con) if (p.t) h += `<text class="lab-pt" x="${X(p.x)}" y="${n(Y(Math.min(p.y, ymax)) - 9)}">${p.t}</text>`;
    return `<svg class="lab-graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria || `Gráfica de ${et} con ${con.length} ${con.length === 1 ? 'punto' : 'puntos'}`}"><text class="lab-et" x="6" y="12">${et}</text>${h}</svg>`;
  }

  // Gestos del aparato (dedo, ratón y teclado) sobre un SVG de ancho W y alto H. Cada asa:
  //   { sel, arrastra, abajo(el) → false si ya quedó atendida, mueve(p, d, el), suelta(p, d, cancelado, el), tecla(key, el) → true }
  // p y d = [x, y] del dedo ahora y al empezar, en unidades del dibujo.
  function asas(svg, ui, W, H, lista) {
    let dedo = null;
    const cual = t => { for (const a of lista) { const el = t.closest(a.sel); if (el) return [a, el]; } return []; };
    const punto = ev => { const r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) * W / r.width, (ev.clientY - r.top) * H / r.height]; };
    // Sobre la escena se puede desplazar la lección; solo al agarrar algo que se arrastra el dedo es del aparato.
    svg.addEventListener('touchstart', ev => { if (!ui.locked && cual(ev.target)[0]?.arrastra) ev.preventDefault(); }, { passive: false });
    svg.onpointerdown = ev => {
      if (ui.locked || dedo) return;
      const [a, el] = cual(ev.target);
      if (!a) return;
      ev.preventDefault();   // sin recuadro de foco al tocar
      if (a.abajo?.(el) === false) return;
      dedo = { id: ev.pointerId, a, el, d: punto(ev) };
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* sin captura */ }
      svg.classList.add('drag');
    };
    svg.onpointermove = ev => { if (dedo?.id === ev.pointerId && !ui.locked) dedo.a.mueve?.(punto(ev), dedo.d, dedo.el); };
    const deja = (ev, cancelado) => {
      if (dedo?.id !== ev.pointerId) return;
      const x = dedo; dedo = null; svg.classList.remove('drag');
      if (!ui.locked) x.a.suelta?.(punto(ev), x.d, cancelado, x.el);
    };
    svg.onpointerup = ev => deja(ev, false);
    svg.onpointercancel = ev => deja(ev, true);
    svg.onkeydown = ev => {
      if (ui.locked) return;
      // Dejar hundida Enter o la barra no repite la acción de un botón (llenaría el cuaderno); las flechas sí se repiten.
      const [a, el] = cual(ev.target);
      if (ev.repeat && (ev.key === 'Enter' || ev.key === ' ')) {
        if (a) ev.stopPropagation();   // que tampoco le llegue a la lección
        return ev.preventDefault();
      }
      if (a?.tecla?.(ev.key, el)) { ev.preventDefault(); ev.stopPropagation(); }
    };
  }

  // El laboratorio como juego. Estado: { ensayos, concluye }. Una misión con p.ops pide concluir (con ensayos que prueben);
  // sin p.ops pide armar algo, y cuenta el último ensayo.
  //   d: { justa(ensayos, p) → posiciones | null, cumple(e, p), solucion(p), texto(p), columnas(p) → [título],
  //        celdas(ensayos, i, p) → [texto], grafica(ensayos, p) → datos de graficaSVG, injusta(p), bien(p), fallo(ensayos, p),
  //        aparato(el, { p, ui, anota(e), nota(t) }) → { pon(ensayos, i), limpia(), cierra() } }
  function juego(name, d) {
    const arma = p => !p.ops;
    const ultimo = s => s.ensayos[s.ensayos.length - 1];
    XG.juego(name, {
      ini: () => ({ ensayos: [], concluye: null }),
      listo: (s, p) => (arma(p) ? s.ensayos.length > 0 : s.ensayos.length >= 3 && s.concluye != null),
      ok: (s, p) => (arma(p) ? s.ensayos.length > 0 && d.cumple(ultimo(s), p) : s.concluye === p.va && !!d.justa(s.ensayos, p)),
      sol: p => d.solucion(p),
      texto: p => (arma(p) ? d.texto(p) : `${p.frase} ${p.ops[p.va]}.`),
      monta(stage, p, ui) {
        let marcadas = [];
        stage.innerHTML = `<div class="lab-mesa"></div>
          <div class="lab-cuaderno"><div class="lab-cab"><b>Cuaderno</b><button type="button" class="lab-borra">Borrar</button></div><div class="lab-filas"></div></div>
          <div class="lab-lamina"></div>${arma(p) ? '' : '<div class="lab-concluye"></div>'}`;
        const el = s => stage.querySelector(s);
        const filas = el('.lab-filas'), lamina = el('.lab-lamina'), concluye = el('.lab-concluye'), borra = el('.lab-borra');
        const cols = d.columnas(p).map((t, i) => [i, t]);
        function cuaderno() {
          const { ensayos } = ui.s;
          // El cuarto dato dice si ya se calificó: una misión puede guardar un valor hasta entonces.
          filas.innerHTML = cuadernoHTML(cols, ensayos.map((_, i) => ({ cls: marcadas.includes(i) ? 'on' : '', celdas: d.celdas(ensayos, i, p, ui.locked) })));
          if (!marcadas.length) filas.scrollTop = filas.scrollHeight;
          const g = d.grafica(ensayos, p);
          // Un punto puede decir su serie y de qué ensayo es (q.i); si no, es el del mismo puesto.
          lamina.innerHTML = g ? graficaSVG({ ...g, puntos: g.puntos.map((q, i) => ({ ...q, cls: [q.serie, marcadas.includes(q.i ?? i) ? 'on' : ''].filter(Boolean).join(' ') })) }) : '';
          borra.hidden = !ensayos.length || ui.locked;
        }
        // La frase se arma una vez y después solo cambia: así el foco del teclado se queda en la ficha escogida.
        if (concluye) concluye.innerHTML = `<p>${p.frase} <span class="lab-hueco" aria-live="polite">…</span></p>
          <div class="lab-opciones">${p.ops.map((o, i) => `<button type="button" class="xp-chip" data-i="${i}" aria-pressed="false">${o}</button>`).join('')}</div>`;
        function frase() {
          if (!concluye) return;
          const c = ui.s.concluye, hueco = concluye.querySelector('.lab-hueco');
          hueco.textContent = c == null ? '…' : p.ops[c];
          hueco.classList.toggle('puesto', c != null);
          concluye.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('on', c === i); b.setAttribute('aria-pressed', c === i); b.disabled = ui.locked; });
        }
        const pinta = () => { cuaderno(); frase(); };
        const nota = t => ui.nota(t);
        const ap = d.aparato(el('.lab-mesa'), { p, ui, nota,
          anota(e) { const ensayos = anota(ui.s.ensayos, e); ui.set({ ...ui.s, ensayos }); cuaderno(); return ensayos; } });
        if (concluye) concluye.onclick = ev => { const b = ev.target.closest('button'); if (!b || ui.locked) return; ui.set({ ...ui.s, concluye: +b.dataset.i }); frase(); };
        borra.onclick = () => { if (ui.locked) return; ap.limpia(); ui.set({ ...ui.s, ensayos: [] }); nota('Cuaderno en blanco.'); cuaderno(); };
        pinta();

        return ok => {
          ap.cierra();
          const s = ui.s, g = arma(p) ? null : d.justa(s.ensayos, p);
          marcadas = arma(p) ? [s.ensayos.length - 1] : g || [];
          pinta();
          if (ok) return nota(arma(p) ? d.bien(p) : d.acierto?.(p) || 'Tus ensayos marcados cambian una sola cosa y sostienen la conclusión.');
          const buena = d.solucion(p);
          const muestra = () => {
            ui.muestra(buena); marcadas = buena.ensayos.map((_, i) => i);
            ap.pon(buena.ensayos, buena.ensayos.length - 1); pinta();
          };
          if (arma(p)) { nota(d.fallo(s.ensayos, p)); return ui.espera(2300, muestra); }
          if (!g) { nota(d.injusta(p)); return ui.espera(2800, muestra); }
          nota('Tus ensayos sirven. Compara los ensayos marcados con la conclusión que escogiste.');
          ui.espera(2800, () => { ui.muestra({ ...s, concluye: p.va }); frase(); });
        };
      },
    });
  }

  return { ruido, anota, justa, cuadernoHTML, graficaSVG, asas, juego };
})();
;
//#archivo js/games/recta-muda.js
// Recta muda (spec 2026-11-24-ejercicios-explora): una recta que solo trae dos números escritos. Se cuelga cada expresión
// donde vive. params = { min, max, rotulos, fichas: [{ t: TeX, v }] }   state = { en: [posición | null] }
// cuelga-porcientos y cuelga-decimales: lo mismo en una recta de 0 a 1 partida en `den` marcas (v se da en marcas).
for (const name of ['recta-muda', 'cuelga-porcientos', 'cuelga-decimales']) XG.juego(name, {
  ensaya: true,
  errores: [
    { si: (s, p) => !p.den && p.fichas.some((f, i) => f.v !== 0 && s.en[i] === -f.v),
      dice: 'Una ficha quedó al otro lado del 0, a la misma distancia. Un menos delante voltea el número; las barras de valor absoluto le quitan el signo a lo de adentro, y eso se hace primero.',
      ej: p => ({ en: p.fichas.map((f, i) => (i ? f.v : -f.v)) }) },
    { si: () => true,
      dice: (s, p) => { const n = p.fichas.filter((f, i) => s.en[i] !== f.v).length; return `${n === 1 ? 'Una ficha no está' : `${n} fichas no están`} donde vive${n === 1 ? '' : 'n'}. Calcula cada una por separado, de adentro hacia afuera, y cuenta las marcas desde un número que sí esté escrito.`; } },
  ],
  ini: p => ({ en: p.fichas.map(() => null) }),
  listo: s => s.en.every(v => v != null),
  ok: (s, p) => p.fichas.every((f, i) => s.en[i] === f.v),
  sol: p => ({ en: p.fichas.map(f => f.v) }),
  texto: p => [...p.fichas].sort((a, b) => a.v - b.v).map(f => `$${f.t} = ${p.den ? (name === 'cuelga-porcientos' ? `${f.v * 100 / p.den}\\,\\%` : f.v / p.den) : f.v}$`).join(', '),
  monta(stage, p, ui) {
    const W = 340, H = 258, Y = 214, et = v => (!p.den ? XG.menos(v) : name === 'cuelga-porcientos' ? `${v * 100 / p.den} %` : `${v / p.den}`);
    stage.innerHTML = '<div class="xg-muda" data-drop><div class="xg-lona"></div></div><div class="xp-tray" data-drop data-tray></div>';
    const lona = stage.querySelector('.xg-lona'), muda = stage.firstChild, tray = stage.lastChild;
    const R = XG.recta(lona, { min: p.min, max: p.max, rotulos: p.rotulos, et, alto: H, y: Y });
    let estado = null;   // al comprobar: 'bien' o 'mal' por ficha
    const chip = i => {
      const v = ui.s.en[i], cls = estado ? ` ${estado[i]}` : '';
      return `<button type="button" class="xp-chip xg-col${cls}" data-i="${i}" ${v != null && ui.locked ? `title="en ${et(v)}"` : ''}>${tex(`$${p.fichas[i].t}$`)}</button>`;
    };
    // Cuatro alturas para que las fichas cercanas no se encimen.
    const niveles = () => {
      const orden = p.fichas.map((_, i) => i).filter(i => ui.s.en[i] != null).sort((a, b) => ui.s.en[a] - ui.s.en[b]), out = {}, fin = [-999, -999, -999, -999], sep = 80 * W / (lona.clientWidth || 300);
      for (const i of orden) {
        let n = fin.findIndex(x => R.X(ui.s.en[i]) - x > sep);
        if (n < 0) n = fin.indexOf(Math.min(...fin));
        out[i] = n; fin[n] = R.X(ui.s.en[i]);
      }
      return out;
    };
    const orden = en => en.filter(v => v != null).sort((a, b) => a - b);
    function draw() {
      const nv = niveles();
      tray.innerHTML = p.fichas.map((_, i) => i).filter(i => ui.s.en[i] == null).map(chip).join('');
      tray.hidden = !tray.children.length && ui.locked;
      muda.querySelectorAll('.xg-col').forEach(e => e.remove());
      let h = '';
      for (const i in nv) {
        const x = R.X(ui.s.en[i]), top = 26 + 50 * (3 - nv[i]);
        const cls = estado ? (estado[i] === 'bien' ? ' good' : ' bad') : '';
        h += `<line class="xg-hilo${cls}" x1="${x}" y1="${top}" x2="${x}" y2="${Y}"/><circle class="xp-anc xg-pin${cls}" cx="${x}" cy="${Y}" r="5"/>`;
        // En una recta de 0 a 1 los rótulos van en dos filas para no pisarse; el que ya está escrito no se repite.
        const fila = p.den ? orden(ui.s.en).indexOf(ui.s.en[i]) % 2 : 0, cerca = p.den && p.rotulos.some(r => r !== ui.s.en[i] && Math.abs(r - ui.s.en[i]) < 3);
        if (ui.locked && !(p.den && p.rotulos.includes(ui.s.en[i]))) h += `<text class="xp-lb-on" x="${x}" y="${Y + (fila || cerca ? 40 : 24)}">${et(ui.s.en[i])}</text>`;
        muda.insertAdjacentHTML('beforeend', chip(+i));
        const b = muda.lastElementChild;
        b.style.left = `${XG.clamp(x, 44, W - 44) / W * 100}%`; b.style.top = `${top / H * 100}%`;
      }
      R.din.innerHTML = h;
    }
    const pon = (i, v) => {
      const en = [...ui.s.en], otro = en.indexOf(v);
      if (v != null && otro >= 0 && otro !== i) en[otro] = null;   // en un lugar solo cabe una
      en[i] = v; ui.set({ en }); XS.pop(); xpTick(); draw();
      stage.querySelector(`[data-i="${i}"]`)?.focus({ preventScroll: true });
    };
    let x = 0;
    ui.limpia((f => { window.addEventListener('pointermove', f); window.addEventListener('pointerup', f); return () => { window.removeEventListener('pointermove', f); window.removeEventListener('pointerup', f); }; })(e => {
      x = e.clientX;
      // Mientras se arrastra, se enciende la marca donde caería.
      const r = muda.getBoundingClientRect(), v = XG.clamp(Math.round(R.at(e)), p.min, p.max);
      const va = e.type === 'pointermove' && !ui.locked && stage.querySelector('.lift') && e.clientY > r.top && e.clientY < r.bottom;
      R.bajo.innerHTML = va ? `<line class="xg-hilo" x1="${R.X(v)}" y1="16" x2="${R.X(v)}" y2="${Y}"/><circle class="xp-ring" cx="${R.X(v)}" cy="${Y}" r="11"/>` : '';
    }));
    XG.arrastra(ui, stage, '.xg-col', {
      onDrop(el, over) {
        if (over === tray) return pon(+el.dataset.i, null);
        pon(+el.dataset.i, XG.clamp(Math.round(R.at({ clientX: x, clientY: 0 })), p.min, p.max));
      },
      onTap(el) {
        const i = +el.dataset.i;
        if (ui.s.en[i] != null) return pon(i, null);
        const medio = Math.round((p.min + p.max) / 2), libre = [0, 4, -4, 2, -2, 6, 1, -1, 3].map(d => medio + d).find(v => !ui.s.en.includes(v) && !p.fichas.some(f => f.v === v));
        pon(i, libre);
      },
    });
    stage.onkeydown = e => {
      const b = e.target.closest('.xg-col'), k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!b || !k || ui.locked) return;
      e.preventDefault(); e.stopPropagation();
      const i = +b.dataset.i;
      let v = ui.s.en[i] == null ? Math.round((p.min + p.max) / 2) : ui.s.en[i] + k;
      while (ui.s.en.some((y, j) => j !== i && y === v)) v += k;
      if (v >= p.min && v <= p.max) pon(i, v);
    };
    draw(); ui.nota(p.pie || 'Cada marca es un número entero.');
    return (ok, prueba) => {
      estado = p.fichas.map((f, i) => (ui.s.en[i] === f.v ? 'bien' : 'mal'));
      draw();
      if (prueba) return ui.nota('Las rojas no viven ahí.');
      ui.nota(ok ? 'Cada una en su lugar.' : 'Las rojas se van a su lugar.');
      if (!ok) ui.espera(1100, () => { ui.muestra({ en: p.fichas.map(f => f.v) }); estado = estado.map(() => 'bien'); XS.merge(); draw(); });
    };
  },
});
;
//#archivo js/games/dos-radares.js
// Dos radares (spec 2026-11-24-ejercicios-explora): cada radar dice a qué distancia está el barco, pero no de qué lado.
// Se deja el barco donde los dos tienen razón. params = { min, max, desde, radares: [{ v, d }] }   state = { v, movido }
XG.juego('dos-radares', {
  ensaya: true,
  errores: [
    { si: (s, p) => p.radares.filter(r => Math.abs(s.v - r.v) === r.d).length === 1,
      dice: 'Ahí un radar tiene razón, pero el otro no. Cada radar deja dos lugares posibles, uno a cada lado suyo: mira el del otro lado.',
      ej(p) { for (const r of p.radares) for (const v of [r.v - r.d, r.v + r.d]) if (v >= p.min && v <= p.max && p.radares.some(q => Math.abs(v - q.v) !== q.d)) return { v, movido: true }; return { v: p.desde, movido: true }; } },
    { si: () => true, dice: 'Ahí ningún radar tiene razón. Empieza por uno solo: cuenta sus pasos hacia un lado y hacia el otro, y marca los dos lugares.' },
  ],
  ini: p => ({ v: p.desde, movido: false }),
  listo: s => !!s.movido,
  ok: (s, p) => p.radares.every(r => Math.abs(s.v - r.v) === r.d),
  sol(p) { for (let v = p.min; v <= p.max; v++) if (p.radares.every(r => Math.abs(v - r.v) === r.d)) return { v, movido: true }; return null; },
  texto(p) { const { v } = this.solve(p); return `$${v}$: ` + p.radares.map(r => `$|{${v}} - ${XG.par(r.v)}| = ${r.d}$`).join(' y '); },
  monta(stage, p, ui) {
    stage.innerHTML = `<div class="xg-tags">${p.radares.map((r, k) => `<span class="xg-tag r${k}"><i></i>Radar en ${XG.menos(r.v)}: a <b>${r.d}</b> pasos</span>`).join('')}</div><div class="xg-lona"></div>`;
    const R = XG.recta(stage.lastChild, { min: p.min, max: p.max, rotulos: [p.min, 0, p.max, ...p.radares.map(r => r.v)], alto: 190, y: 120 });
    let c = ui.s.v, tocado = !!ui.s.movido, dedo = null, stop = null;
    const radar = (r, k) => `<path class="xg-radar r${k}" d="M${R.X(r.v)} ${R.y - 4} l-9 -20 h18 z"/><circle class="xg-radar r${k}" cx="${R.X(r.v)}" cy="${R.y}" r="4.5"/>`;
    R.bajo.innerHTML = p.radares.map(radar).join('');
    R.svg.setAttribute('tabindex', '0'); R.svg.setAttribute('role', 'slider'); R.svg.setAttribute('aria-label', 'Posición del barco'); R.svg.setAttribute('aria-valuemin', p.min); R.svg.setAttribute('aria-valuemax', p.max);
    const barco = () => `${tocado || ui.locked ? '' : `<circle class="xp-halo" cx="${R.X(c)}" cy="${R.y}" r="15"/>`}<g class="xp-tok"><circle cx="${R.X(c)}" cy="${R.y}" r="15"/>`
      + `<path class="xg-vela" d="M${R.X(c) - 8} ${R.y + 3} h16 l-4 5 h-8 z M${R.X(c) - 1} ${R.y + 1} v-11 l8 10 z"/></g>`;
    let extra = '';
    const draw = () => { R.din.innerHTML = extra + barco(); R.svg.setAttribute('aria-valuenow', ui.s.v); };
    const pon = v => { v = XG.clamp(v, p.min, p.max); if (v !== ui.s.v) { XS.tick(v); xpTick(); } ui.set({ v, movido: true }); };
    const mueve = e => { c = XG.clamp(R.at(e), p.min, p.max); if (Math.round(c) !== ui.s.v) pon(Math.round(c)); draw(); };
    R.svg.onpointerdown = e => { if (ui.locked || dedo != null) return; dedo = e.pointerId; tocado = true; stop?.(); try { R.svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ } R.svg.classList.add('drag'); mueve(e); };
    R.svg.onpointermove = e => { if (e.pointerId === dedo && !ui.locked) mueve(e); };
    R.svg.onpointerup = R.svg.onpointercancel = e => { if (e.pointerId !== dedo) return; dedo = null; R.svg.classList.remove('drag'); if (ui.locked) return; pon(Math.round(c)); stop = xpSpring(c, ui.s.v, x => { c = x; draw(); }); };
    R.svg.onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k || ui.locked) return; e.preventDefault(); e.stopPropagation(); tocado = true; stop?.(); pon(ui.s.v + k); c = ui.s.v; draw(); };
    ui.limpia(() => stop?.());
    draw(); ui.nota('Arrastra el barco. Los radares no dicen de qué lado está.');
    return (ok, prueba) => {
      if (prueba) {   // primer fallo: solo se miden las distancias desde donde quedó el barco
        stop?.(); c = ui.s.v; draw(); ui.nota('Estas son las distancias desde donde lo dejaste.');
        return ui.lee(p.radares.map(r => `$|{${ui.s.v}} - ${XG.par(r.v)}| = ${Math.abs(ui.s.v - r.v)}$`).join(' $\\;$ '));
      }
      const { v } = GAMES['dos-radares'].solve(p);
      stop?.(); c = ui.s.v; ui.nota('Cada radar marca sus dos lugares.');
      const rama = (r, k, t) => [-1, 1].map(s => {
        const x1 = R.X(r.v), x2 = R.X(r.v + s * r.d * t);
        return XG.arco(x1, x2, R.y, 12 + 7 * k, `xp-arc xg-ar r${k}`) + (t >= 1 ? `<circle class="xp-ring xg-ar r${k}" cx="${x2}" cy="${R.y}" r="${18 - 3 * k}"/><text class="xp-lb-on" x="${x2}" y="${R.y + 40}">${XG.menos(r.v + s * r.d)}</text>` : '');
      }).join('');
      let fijo = '';
      (function radarK(k) {
        if (k >= p.radares.length) {
          extra = fijo + `<circle class="xp-ring good" cx="${R.X(v)}" cy="${R.y}" r="22"/>`;
          ui.nota(ok ? 'Un radar solo deja dos lugares; juntos, uno.' : `Solo el ${XG.menos(v)} está en las dos parejas.`);
          if (ok) return draw();
          return ui.tween(c, v, 900, x => { c = x; draw(); }, () => XS.merge());
        }
        XS.hop(k * 3);
        ui.tween(0, 1, 800, t => { extra = fijo + rama(p.radares[k], k, t); draw(); }, () => { fijo += rama(p.radares[k], k, 1); ui.espera(350, () => radarK(k + 1)); });
      })(0);
      ui.lee(p.radares.map(r => `$|{${ui.s.v}} - ${XG.par(r.v)}| = ${Math.abs(ui.s.v - r.v)}$`).join(' $\\;$ '));
    };
  },
});
;
//#archivo js/games/arma-viaje.js
// Arma el viaje (spec 2026-11-24-ejercicios-explora): con dos cartas de sumar o restar se va de `desde` a `meta`. La ficha no
// se mueve hasta comprobar. params = { min, max, desde, meta, cartas: [{ t: '- (-8)', d: 8 }] }   state = { en: [carta | null, …] }
XG.juego('arma-viaje', {
  ensaya: true,
  errores: [
    // Una carta se leyó al revés: cambiándola por su contraria el viaje sí llega.
    { si: (s, p) => { const en = s.en.filter(i => i != null); if (en.length < 2) return false; const t = p.desde + en.reduce((a, i) => a + p.cartas[i].d, 0); return t !== p.meta && en.some(i => t - 2 * p.cartas[i].d === p.meta); },
      dice: 'Una de tus cartas camina al revés de lo que crees. Restar un negativo avanza hacia la derecha; sumar un negativo retrocede.',
      ej(p) { const g = GAMES['arma-viaje'].solve(p).en; for (const k of [0, 1]) { const j = p.cartas.findIndex((c, i) => !g.includes(i) && c.d === -p.cartas[g[k]].d); if (j >= 0) return { en: g.map((x, i) => (i === k ? j : x)) }; } return { en: [g[0], p.cartas.findIndex((c, i) => !g.includes(i))] }; } },
    { si: () => true,
      dice: (s, p) => { const t = s.en.filter(i => i != null).reduce((a, i) => a + p.cartas[i].d, 0), f = p.meta - p.desde; return `De ${XG.menos(p.desde)} a ${XG.menos(p.meta)} hay ${Math.abs(f)} pasos hacia la ${f > 0 ? 'derecha' : 'izquierda'}; tus dos cartas juntas mueven ${Math.abs(t)} hacia la ${t >= 0 ? 'derecha' : 'izquierda'}.`; } },
  ],
  ini: () => ({ en: [null, null] }),
  listo: s => s.en.every(i => i != null),
  ok: (s, p) => s.en.every(i => i != null) && s.en[0] !== s.en[1] && p.desde + s.en.reduce((t, i) => t + p.cartas[i].d, 0) === p.meta,
  sol(p) {
    for (let i = 0; i < p.cartas.length; i++) for (let j = i + 1; j < p.cartas.length; j++) if (p.desde + p.cartas[i].d + p.cartas[j].d === p.meta) return { en: [i, j] };
    return null;
  },
  texto(p) { const [i, j] = this.solve(p).en; return `$${p.desde} ${p.cartas[i].t} ${p.cartas[j].t} = ${p.meta}$`; },
  monta(stage, p, ui) {
    stage.innerHTML = '<div class="xg-lona"></div><div class="xg-frase"></div><div class="xp-tray" data-drop data-tray></div>';
    const [lona, frase, tray] = stage.children;
    const R = XG.recta(lona, { min: p.min, max: p.max, alto: 142, y: 98 });
    const meta = `<circle class="xp-goal" cx="${R.X(p.meta)}" cy="${R.y}" r="18"/>`;
    R.bajo.innerHTML = meta; R.din.innerHTML = XG.ficha(R.X(p.desde), R.y, p.desde);
    const carta = i => `$${p.cartas[i].t}$`;
    function draw() {
      frase.innerHTML = `<b>${XG.menos(p.desde)}</b>` + ui.s.en.map((i, k) => `<button type="button" class="xp-slot${i != null ? ' full' : ''}" data-drop data-k="${k}" aria-label="casilla ${k + 1}">${i != null ? tex(carta(i)) : ''}</button>`).join('') + `<span>=</span><b class="xg-meta">${XG.menos(p.meta)}</b>`;
      tray.innerHTML = p.cartas.map((_, i) => (ui.s.en.includes(i) ? '' : `<button type="button" class="xp-chip" data-i="${i}">${tex(carta(i))}</button>`)).join('');
    }
    const pon = (i, k) => { const en = ui.s.en.map(x => (x === i ? null : x)); if (k != null) en[k] = i; ui.set({ en }); XS.pop(); xpTick(); draw(); stage.querySelector(k != null ? `[data-k="${k}"]` : `[data-i="${i}"]`)?.focus({ preventScroll: true }); };
    XG.arrastra(ui, stage, '.xp-chip, .xp-slot.full', {
      onDrop(el, over) {
        const i = el.dataset.i != null ? +el.dataset.i : ui.s.en[+el.dataset.k];
        pon(i, over.dataset.k != null ? +over.dataset.k : null);
      },
      onTap(el) {
        if (el.dataset.k != null) return pon(ui.s.en[+el.dataset.k], null);
        const k = ui.s.en.indexOf(null);
        if (k >= 0) pon(+el.dataset.i, k);
      },
    });
    draw(); ui.nota('Elige dos cartas. La ficha caminará cuando compruebes.');
    return (ok, prueba) => {
      const corre = (en, despues) => {
        let t = `${p.desde}`;
        ui.lee(`$${t}$`);
        XG.camina(ui, R, p.desde, en.map(i => p.cartas[i]), { cada: (k, x) => { t += ` ${p.cartas[en[k - 1]].t}`; ui.lee(`$${t} = ${x}$`); }, fin: despues });
      };
      frase.hidden = tray.hidden = true;
      ui.nota('');
      corre(ui.s.en, (x, fuera) => {
        if (ok) return ui.nota('Llegó justo al aro.');
        if (prueba) return ui.nota(fuera ? 'Con esas cartas se sale de la recta.' : `Con esas cartas llega a ${XG.menos(x)}.`);
        ui.nota(fuera ? 'Con esas cartas se sale de la recta. Mira las que sí sirven.' : `Con esas cartas llega a ${XG.menos(x)}. Mira las que sí sirven.`);
        ui.espera(1500, () => corre(GAMES['arma-viaje'].solve(p).en, () => XS.merge()));
      });
    };
  },
});
;
//#archivo js/games/taller-saltos.js
// Taller de saltos (spec 2026-11-24-ejercicios-explora): se fija cuánto mide el salto y cuántas veces se repite para caer en
// el aro con la cadena volteada (veces negativas). La cadena no se ve hasta comprobar.
// params = { min, max, cada, tope, meta }   state = { a, b }
XG.juego('taller-saltos', {
  ensaya: true,
  errores: [
    { si: (s, p) => s.a * s.b === p.meta && s.b > 0,
      dice: 'Cae en el aro, pero sin dar la vuelta. La cadena solo se voltea cuando las veces son negativas: piensa qué signo necesita entonces el salto para terminar del mismo lado.',
      ej(p) { const g = GAMES['taller-saltos'].solve(p); return { a: -g.a, b: -g.b }; } },
    { si: (s, p) => s.a * s.b === -p.meta,
      dice: 'El tamaño está bien, pero termina al otro lado del 0. Con veces negativas la cadena se voltea: mira hacia dónde apuntaba antes de girar.',
      ej(p) { const g = GAMES['taller-saltos'].solve(p); return { a: -g.a, b: g.b }; } },
    { si: () => true, dice: 'La cadena no termina en el aro. Lo que mide cada salto, repetido las veces que digas, tiene que dar justo la distancia del 0 al aro.' },
  ],
  ini: () => ({ a: 1, b: 0 }),
  listo: s => s.a !== 0 && s.b !== 0,
  ok: (s, p) => s.b < 0 && s.a * s.b === p.meta,
  sol(p) { for (let b = -2; b >= -p.tope; b--) if (p.meta % b === 0 && Math.abs(p.meta / b) <= p.tope) return { a: p.meta / b, b }; return null; },
  texto(p) { const { a, b } = this.solve(p); return `$${XG.par(a)} \\cdot ${XG.par(b)} = ${p.meta}$`; },
  monta(stage, p, ui) {
    stage.innerHTML = '<div class="xg-lona"></div><div class="xg-perillas"></div>';
    const R = XG.recta(stage.firstChild, { min: p.min, max: p.max, cada: p.cada, alto: 146 });
    R.bajo.innerHTML = `<circle class="xp-goal" cx="${R.X(p.meta)}" cy="${R.y}" r="13"/>`;
    const salto = (a, k, dir) => XG.arco(R.X(a * k * dir), R.X(a * (k + 1) * dir), R.y, 9 + Math.abs(a), `xp-hop${dir < 0 ? ' flip' : ''}`) + `<circle class="xp-land${dir < 0 ? ' flip' : ''}" cx="${R.X(a * (k + 1) * dir)}" cy="${R.y}" r="3.2"/>`;
    const punto = (x, cls = '') => `<g class="xp-tok ${cls}"><circle cx="${R.X(x)}" cy="${R.y}" r="9"/></g>`;
    const draw = () => { R.din.innerHTML = (ui.s.a ? salto(ui.s.a, 0, 1) : '') + punto(0); };
    const pa = XG.perilla(ui, stage.lastChild, { et: 'Cada salto mide', min: -p.tope, max: p.tope, v: ui.s.a, lee: v => XG.menos(v), on: a => { ui.set({ ...ui.s, a }); draw(); } });
    const pb = XG.perilla(ui, stage.lastChild, { et: 'Veces que se repite', min: -p.tope, max: p.tope, v: ui.s.b, lee: v => `${XG.menos(v)} ${Math.abs(v) === 1 ? 'vez' : 'veces'}`, on: b => ui.set({ ...ui.s, b }) });
    draw(); ui.nota('Se ve un solo salto: imagina la cadena completa.');
    // Arma la cadena de |b| saltos y, si b es negativo, la voltea en el 0.
    function corre(a, b, fin) {
      const n = Math.abs(b), dentro = x => x >= p.min && x <= p.max;
      let k = 0, h = '';
      (function paso() {
        if (k < n && dentro(a * (k + 1))) { h += salto(a, k, 1); k++; R.din.innerHTML = h + punto(a * k); XS.hop(k); return ui.espera(330, paso); }
        if (k < n) { R.din.innerHTML = h + punto(a * k); ui.lee(`$${XG.par(a)} \\cdot ${XG.par(b)} = ${a * b}$`); return fin('La cadena se sale de la recta.'); }
        const cierra = () => { ui.lee(`$${XG.par(a)} \\cdot ${XG.par(b)} = ${a * b}$`); fin(''); };
        if (b > 0) return cierra();
        ui.nota('Veces negativas: la cadena da la vuelta en el 0.');
        ui.espera(450, () => {
          XS.flip();
          ui.tween(1, -1, 900, t => {   // gira alrededor del 0
            R.din.innerHTML = `<g transform="translate(${R.X(0)} 0) scale(${t || 0.001} 1) translate(${-R.X(0)} 0)">${t > 0 ? h : h.replace(/xp-hop|xp-land/g, '$& flip')}</g>` + punto(a * n * t, t < 0 ? 'flip' : '');
          }, cierra);
        });
      })();
    }
    return (ok, prueba) => {
      const { a, b } = ui.s;
      corre(a, b, aviso => {
        if (ok) return ui.nota('Saltos negativos, veces negativas: dos menos, y cae del lado positivo.');
        if (prueba) return ui.nota(aviso || (a * b === p.meta ? 'Cae en el aro, pero sin dar la vuelta.' : `Cae en ${XG.menos(a * b)}.`));
        const g = GAMES['taller-saltos'].solve(p);
        ui.nota(aviso || (a * b === p.meta ? 'Cae en el aro, pero sin dar la vuelta. Mira una que sí la da.' : `Cae en ${XG.menos(a * b)}. Mira una que sí llega.`));
        ui.espera(1700, () => { pa.set(g.a); pb.set(g.b); ui.lee(''); corre(g.a, g.b, () => ui.nota('Saltos negativos, veces negativas: cae del lado positivo.')); });
      });
    };
  },
});
;
//#archivo js/games/signos-condiciones.js
// Signos con dos condiciones (spec 2026-11-24-ejercicios-explora): se voltean los signos para que el PRODUCTO sea positivo y
// la SUMA negativa a la vez, dejando al menos un número positivo. Los resultados quedan tapados hasta comprobar.
// params = { factores }   state = { neg: [bool], tocado }
XG.juego('signos-condiciones', {
  ensaya: true,
  errores: [
    { si: s => s.neg.every(Boolean) && s.neg.length % 2 === 0,
      dice: 'Con todos negativos faltó la tercera condición: tiene que quedar al menos un número positivo.',
      ej: p => ({ neg: p.factores.map(() => true), tocado: true }) },
    { si: s => s.neg.filter(Boolean).length % 2 === 1,
      dice: 'Dejaste una cantidad impar de signos menos, y así el producto sale negativo. Los menos se cancelan por parejas.',
      ej: p => ({ neg: p.factores.map((_, i) => !i), tocado: true }) },
    { si: (s, p) => p.factores.reduce((a, f, i) => a + (s.neg[i] ? -f : f), 0) >= 0,
      dice: 'El producto ya sale positivo, pero la suma no alcanza a ser negativa. Para eso los negativos tienen que pesar más que los positivos: escoge cuáles llevan el menos.',
      ej(p) { const n = p.factores.length; for (let m = 1; m < 1 << n; m++) { const neg = p.factores.map((_, i) => !!(m >> i & 1)); if (neg.filter(Boolean).length % 2 === 0 && p.factores.reduce((a, f, i) => a + (neg[i] ? -f : f), 0) >= 0) return { neg, tocado: true }; } return { neg: p.factores.map(() => false), tocado: true }; } },
  ],
  ini: p => ({ neg: p.factores.map(() => false), tocado: false }),
  listo: s => !!s.tocado,
  vals: (s, p) => p.factores.map((f, i) => (s.neg[i] ? -f : f)),
  ok(s, p) { const v = p.factores.map((f, i) => (s.neg[i] ? -f : f)); return v.reduce((a, b) => a * b, 1) > 0 && v.reduce((a, b) => a + b, 0) < 0 && v.some(x => x > 0); },
  sol(p) {
    for (let m = 1; m < (1 << p.factores.length) - 1; m++) {
      const v = p.factores.map((f, i) => (m >> i & 1 ? -f : f));
      if (v.reduce((a, b) => a * b, 1) > 0 && v.reduce((a, b) => a + b, 0) < 0) return { neg: p.factores.map((_, i) => !!(m >> i & 1)), tocado: true };
    }
    return null;
  },
  texto(p) {
    const v = this.vals(this.solve(p), p);
    return `Por ejemplo, $${v.map(XG.par).join(' \\cdot ')} = ${v.reduce((a, b) => a * b, 1)}$ y $${v.map(XG.par).join(' + ')} = ${v.reduce((a, b) => a + b, 0)}$`;
  },
  monta(stage, p, ui) {
    const G = GAMES['signos-condiciones'];
    stage.innerHTML = `<div class="xp-fact">${p.factores.map((_, i) => `<button type="button" class="xp-f" data-i="${i}"></button>`).join('')}</div>
      <div class="xg-dos"><div class="xp-coin"><small>Producto</small><b>?</b><em>positivo</em></div><div class="xp-coin"><small>Suma</small><b>?</b><em>negativa</em></div></div>`;
    const bs = [...stage.querySelectorAll('.xp-f')], coins = [...stage.querySelectorAll('.xp-coin')];
    const draw = () => bs.forEach((b, i) => {
      const n = ui.s.neg[i], v = n ? -p.factores[i] : p.factores[i];
      b.classList.toggle('neg', n); b.textContent = XG.menos(v); b.setAttribute('aria-label', `${v}: cambiar el signo`);
    });
    stage.onclick = e => {
      const b = e.target.closest('.xp-f');
      if (!b || ui.locked) return;
      const i = +b.dataset.i;
      ui.set({ neg: ui.s.neg.map((x, k) => (k === i ? !x : x)), tocado: true });
      XS.flip(); xpTick(); draw();
      if (!xpStill()) b.animate([{ transform: 'rotateY(90deg)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    };
    draw(); ui.nota('Toca un número para cambiarle el signo. Deja al menos uno positivo.');
    function destapa(c, v, bien) {
      c.classList.toggle('neg', v < 0); c.classList.add(bien ? 'good' : 'bad'); c.classList.remove(bien ? 'bad' : 'good');
      c.querySelector('b').textContent = v > 0 ? `+${v}` : XG.menos(v);
      XS.flip();
      if (!xpStill()) c.animate([{ transform: 'rotateX(90deg) scale(.9)' }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
    function muestra(fin) {
      const v = G.vals(ui.s, p), prod = v.reduce((a, b) => a * b, 1), sum = v.reduce((a, b) => a + b, 0), n = ui.s.neg.filter(Boolean).length;
      destapa(coins[0], prod, prod > 0);
      ui.nota(`${n} ${n === 1 ? 'signo menos' : 'signos menos'}: ${n % 2 ? 'impar, producto negativo' : 'par, producto positivo'}.`);
      ui.espera(1300, () => {
        destapa(coins[1], sum, sum < 0);
        ui.lee(`$${v.map(XG.par).join(' + ')} = ${sum}$`);
        fin?.(v);
      });
    }
    return (ok, prueba) => {
      muestra(v => {
        if (ok || prueba) return;
        const todos = v.every(x => x < 0);
        ui.espera(1500, () => {
          if (todos) ui.nota('Cumple las dos, pero faltó dejar un número positivo. Así sí:');
          ui.espera(todos ? 1800 : 0, () => {
            ui.muestra(G.solve(p)); draw(); ui.lee('');
            coins.forEach(c => { c.classList.remove('good', 'bad', 'neg'); c.querySelector('b').textContent = '?'; });
            muestra();
          });
        });
      });
    };
  },
});
;
//#archivo js/games/potencia-signo.js
// Potencia con signo (spec 2026-11-24-ejercicios-explora): se arma ±(±b)^e para que valga `meta` llevando un menos adentro del
// paréntesis. El valor no se ve hasta comprobar. params = { base, max, meta }   state = { fuera, dentro, e, tocado }
XG.juego('potencia-signo', {
  ensaya: true,
  errores: [
    { si: (s, p) => !!s.dentro && (s.fuera ? -1 : 1) * (-p.base) ** s.e === -p.meta,
      dice: 'El tamaño está bien, pero el signo salió al revés. Cuenta los menos de adentro: ¿quedan todos en pareja o sobra uno? El menos de afuera se aplica al final, sobre ese resultado.',
      ej(p) { const g = GAMES['potencia-signo'].solve(p); return { ...g, fuera: !g.fuera }; } },
    { si: (s, p) => Math.abs(p.base ** s.e) !== Math.abs(p.meta),
      dice: (s, p) => `El tamaño no coincide. Olvida los signos un momento: ¿cuántas veces hay que multiplicar el ${p.base} por sí mismo para llegar a ${Math.abs(p.meta)}?`,
      ej(p) { const g = GAMES['potencia-signo'].solve(p); return { ...g, e: g.e > 1 ? g.e - 1 : 2 }; } },
  ],
  ini: () => ({ fuera: false, dentro: false, e: 1 }),
  valor: (s, p) => (s.fuera ? -1 : 1) * (s.dentro ? -p.base : p.base) ** s.e,
  listo: s => !!s.dentro,
  ok: (s, p) => !!s.dentro && (s.fuera ? -1 : 1) * (-p.base) ** s.e === p.meta,
  sol(p) { for (let e = 1; e <= p.max; e++) for (const fuera of [false, true]) if ((fuera ? -1 : 1) * (-p.base) ** e === p.meta) return { fuera, dentro: true, e }; return null; },
  texto(p) { const s = this.solve(p); return `$${s.fuera ? '-' : ''}(-${p.base})^{${s.e}} = ${p.meta}$`; },
  monta(stage, p, ui) {
    const G = GAMES['potencia-signo'];
    stage.innerHTML = '<div class="xg-pot"></div><div class="xg-cadena"></div><div class="xg-perillas"></div>';
    const [pot, cad, per] = stage.children;
    const draw = () => {
      const s = ui.s, sw = (k, on, et) => `<button type="button" class="xg-sw${on ? ' on' : ''}" data-k="${k}" aria-pressed="${on}" aria-label="${et}">−</button>`;
      pot.innerHTML = `${sw('fuera', s.fuera, 'menos afuera')}<span class="xp-par">(</span>${sw('dentro', s.dentro, 'menos adentro')}<span class="xp-n">${p.base}</span><span class="xp-par">)</span><sup>${s.e}</sup>`;
    };
    pot.onclick = e => {
      const b = e.target.closest('.xg-sw');
      if (!b || ui.locked) return;
      const k = b.dataset.k;
      ui.set({ ...ui.s, [k]: !ui.s[k] }); XS.flip(); xpTick(); draw();
      pot.querySelector(`[data-k="${k}"]`).focus({ preventScroll: true });
      ui.nota(ui.s.dentro ? '' : 'Falta el menos de adentro.');
    };
    const pe = XG.perilla(ui, per, { et: 'Exponente', min: 1, max: p.max, v: ui.s.e, lee: () => '', on: e => { ui.set({ ...ui.s, e }); draw(); } });
    draw(); ui.nota('Toca los menos para encenderlos y arrastra el exponente.');
    // Escribe los factores, los empareja de a dos y al final aplica el menos de afuera.
    function corre(s, fin) {
      const n = s.e, dentro = (-p.base) ** n;
      let k = 0;
      cad.innerHTML = '';
      (function factor() {
        if (k < n) {
          cad.insertAdjacentHTML('beforeend', `<span class="xg-fac${k % 2 || k + 1 < n ? ` par${(k >> 1) % 2}` : ' solo'}">${XG.menos(-p.base)}</span>`);
          k++; XS.hop(k); return ui.espera(300, factor);
        }
        ui.lee(`$(-${p.base})^{${n}} = ${dentro}$`);
        ui.nota(n % 2 ? 'Un menos queda sin pareja: adentro da negativo.' : 'Los menos se emparejan todos: adentro da positivo.');
        ui.espera(1300, () => {
          if (s.fuera) { XS.flip(); ui.lee(`$-(-${p.base})^{${n}} = -(${dentro}) = ${-dentro}$`); }
          ui.espera(900, () => fin(s.fuera ? -dentro : dentro));
        });
      })();
    }
    return (ok, prueba) => {
      corre(ui.s, v => {
        if (ok) return ui.nota('El menos de afuera se aplica al final.');
        if (prueba) return ui.nota(`Vale ${XG.menos(v)}, no ${XG.menos(p.meta)}.`);
        ui.nota(`Vale ${XG.menos(v)}, no ${XG.menos(p.meta)}. Mira la que sí.`);
        ui.espera(1500, () => { const g = G.solve(p); ui.muestra(g); ui.lee(''); pe.set(g.e); draw(); corre(g, () => {}); });
      });
    };
  },
});
;
//#archivo js/games/parentesis-justo.js
// Paréntesis justo (spec 2026-11-24-ejercicios-explora): se arrastra el dedo sobre la cuenta, del primer número al último que
// van dentro, para poner el paréntesis que la hace dar `meta`. No se calcula nada hasta comprobar.
// params = { expr: '5 - 8 * 3 - 1', meta }   state = { a, b } (número en que abre y número en que cierra)
(() => {
  const calc = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b };
  const lista = p => p.expr.split(' ');
  function toks(s, p) {
    let k = -1;
    const out = [];
    for (const t of lista(p)) {
      if (!/\d/.test(t)) { out.push(t); continue; }
      k++;
      if (s && k === s.a) out.push('(');
      out.push(t);
      if (s && k === s.b) out.push(')');
    }
    return out;
  }
  // Índice de la operación que sigue: dentro del paréntesis, × ÷ primero, de izquierda a derecha.
  function sigue(t) {
    const hi = t.indexOf(')'), a = hi < 0 ? 0 : t.lastIndexOf('(', hi) + 1, b = hi < 0 ? t.length : hi;
    for (const ops of ['*/', '+-']) for (let i = a; i < b; i++) if (t[i].length === 1 && ops.includes(t[i]) && i > a) return i;
    return -1;
  }
  function aplica(t, i) {
    const r = [...t];
    r.splice(i - 1, 3, String(calc[t[i]](+t[i - 1], +t[i + 1])));
    if (r[i - 2] === '(' && r[i] === ')') r.splice(i - 2, 3, r[i - 1]);
    return r;
  }
  const valor = t => { let x = [...t]; while (x.length > 1) x = aplica(x, sigue(x)); return +x[0]; };
  const numeros = p => lista(p).filter(t => /\d/.test(t)).length;
  const sol = p => { for (let a = 0; a < numeros(p); a++) for (let b = a + 1; b < numeros(p); b++) if (valor(toks({ a, b }, p)) === p.meta) return { a, b }; return null; };
  const SIM = { '*': '×', '/': '÷', '-': '−' };
  const linda = t => t.map((x, i) => (/^-\d/.test(x) && i && t[i - 1] !== '(' ? `(${x.replace('-', '−')})` : SIM[x] || x.replace('-', '−')));

  XG.juego('parentesis-justo', {
    toks, valor,
    ensaya: true,
    errores: [
      { si: (s, p) => s.a >= 0 && s.b > s.a,
        dice: (s, p) => `Con el paréntesis ahí la cuenta da ${XG.menos(valor(toks(s, p)))}, y debía dar ${XG.menos(p.meta)}. El paréntesis obliga a hacer primero lo de adentro: piensa qué operación necesitas adelantar para acercarte.`,
        ej(p) { const g = sol(p), n = numeros(p); for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if ((a !== g.a || b !== g.b) && valor(toks({ a, b }, p)) !== p.meta) return { a, b }; return { a: 0, b: 0 }; } },
    ],
    ini: () => ({ a: -1, b: -1 }),
    listo: s => s.a >= 0 && s.b > s.a,
    ok: (s, p) => s.a >= 0 && s.b > s.a && valor(toks(s, p)) === p.meta,
    sol,
    texto: p => `$${toks(sol(p), p).join(' ').replace(/\*/g, '\\cdot').replace(/\//g, '\\div')} = ${p.meta}$`,
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="xp-expr xg-sel"></div><p class="xg-igual">debe dar <b>${XG.menos(p.meta)}</b></p>`;
      const ex = stage.firstChild;
      let ancla = -1, dedo = null, pos = [];
      function draw() {
        const s = ui.s, hay = s.a >= 0;
        let k = -1, h = '';
        for (const t of lista(p)) {
          const num = /\d/.test(t);
          if (num) k++;
          const dentro = hay && (num ? k >= s.a && k <= s.b : k >= s.a && k < s.b);
          if (num && hay && k === s.a) h += `<span class="xp-par on">(</span>`;
          h += num ? `<button type="button" class="xp-n xg-num${dentro ? ' in' : ''}" data-n="${k}" aria-pressed="${dentro}">${t}</button>` : `<span class="xg-op${dentro ? ' in' : ''}">${SIM[t] || t}</span>`;
          if (num && hay && k === s.b) h += `<span class="xp-par on">)</span>`;
        }
        ex.innerHTML = h;
      }
      // Las posiciones se miden una vez por gesto: al aparecer el paréntesis la fila se corre y el dedo no debe saltar de número.
      const mide = () => { pos = [...ex.querySelectorAll('.xg-num')].map(b => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); };
      const cerca = e => {
        let best = -1, d = 1e9;
        pos.forEach(([x, y], n) => { const k = Math.hypot(e.clientX - x, (e.clientY - y) * 1.5); if (k < d) { d = k; best = n; } });
        return best;
      };
      const pon = n => {
        const s = { a: Math.min(ancla, n), b: Math.max(ancla, n) };
        if (s.a === ui.s.a && s.b === ui.s.b) return;
        ui.set(s); XS.tick(n); xpTick(); draw();
        ui.nota(s.a === s.b ? 'Sigue arrastrando hasta el último número que va adentro.' : '');
      };
      ex.onpointerdown = e => { if (ui.locked || dedo != null) return; dedo = e.pointerId; try { ex.setPointerCapture(dedo); } catch (er) { /* sin captura */ } mide(); const n = cerca(e);
        // Con un solo número marcado, tocar otro cierra ahí (sin arrastrar).
        if (!(ui.s.a >= 0 && ui.s.a === ui.s.b && n !== ui.s.a)) ancla = n;
        pon(n); };
      ex.onpointermove = e => { if (e.pointerId === dedo && !ui.locked) pon(cerca(e)); };
      ex.onpointerup = ex.onpointercancel = e => { if (e.pointerId === dedo) dedo = null; };
      ex.onkeydown = e => {
        const b = e.target.closest('.xg-num');
        if (!b || ui.locked || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault(); e.stopPropagation();
        const n = +b.dataset.n;
        if (!(ui.s.a >= 0 && ui.s.a === ui.s.b && n !== ui.s.a)) ancla = n;
        pon(n); ex.querySelector(`[data-n="${n}"]`).focus({ preventScroll: true });
      };
      draw(); ui.nota('Pasa el dedo del primer número al último que van dentro del paréntesis.');
      function corre(s, fin) {
        let t = toks(s, p);
        const pinta = (i, nuevo) => {
          ex.innerHTML = linda(t).map((x, k) => `<span class="${/\d/.test(t[k]) ? `xp-n${k === nuevo ? ' new' : ''}` : t[k] === '(' || t[k] === ')' ? 'xp-par on' : `xg-op${k === i ? ' now' : ''}`}">${x}</span>`).join('');
        };
        pinta();
        (function paso() {
          if (t.length === 1) { ex.classList.add('done'); return fin(+t[0]); }
          const i = sigue(t);
          ui.espera(550, () => { pinta(i); XS.pop(); ui.espera(650, () => { const par = t[i - 2] === '(' && t[i + 2] === ')'; t = aplica(t, i); pinta(-1, par ? i - 2 : i - 1); XS.merge(); paso(); }); });
        })();
      }
      return (ok, prueba) => {
        ui.nota('');
        corre(ui.s, v => {
          if (ok) return ui.nota('Primero el paréntesis; después, lo de afuera.');
          if (prueba) { ex.classList.remove('done'); ex.querySelectorAll('.new').forEach(x => x.classList.remove('new')); }   // el verde es de la respuesta buena
          if (prueba) return ui.nota(`Ahí da ${XG.menos(v)}, no ${XG.menos(p.meta)}.`);
          ui.nota(`Ahí da ${XG.menos(v)}. Mira dónde iba.`);
          ui.espera(1500, () => { ex.classList.remove('done'); corre(sol(p), () => {}); });
        });
      };
    },
  });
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
//#archivo js/games/fracciones-escena.js
// Ejercicios de fracciones con la escena de barras de la explicación (pu-cm-2; spec 2026-11-24-ejercicios-explora). Kit en
// js/games/explora-kit.js. Mientras se responde no se dibuja la barra de la respuesta; al comprobar se dibuja y se compara.
//   corta-iguales     correr los cortes hasta que las partes sean iguales y tomar las que se piden.   state { c: [cortes], t: [partes tomadas] }
//   fraccion-gemela   armar una fracción que mida lo mismo, con más partes.                           state { n, d }
//   entre-fracciones  armar una fracción que caiga entre dos.                                         state { n, d }
//   piezas-exactas    escoger tres pedazos que llenen justo lo pedido.                                 state { en: [pieza | null] }
//   resta-falta       armar lo que salió para que quede lo que quedó.                                 state { n, d }
//   parte-de-parte    marcar en un terreno una parte de otra parte.                                   state { w, h }
//   total-escondido   de una parte, reconstruir el total.                                             state { parte, n }
(() => {
  const tf = (n, d) => (d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`);
  const W = 340, X0 = 20, BW = 300;
  // Barra cortada en d partes con n llenas (la escena «barras»). f: fracción llena si va a medias de una animación.
  const barra = (y, h, n, d, o = {}) => {
    const x = o.x ?? X0, w = o.w ?? BW, f = o.f ?? n / d;
    let s = `<rect class="xb-out" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`;
    if (f > 0) s += `<rect class="xb-fill ${o.cls || ''}" x="${x}" y="${y}" width="${w * Math.min(1, f)}" height="${h}" rx="7"/>`;
    if (d <= 30) for (let k = 1; k < d; k++) s += `<line class="xb-cut" x1="${x + w * k / d}" y1="${y}" x2="${x + w * k / d}" y2="${y + h}"/>`;
    if (o.et) s += `<text class="xp-tag" x="${x + w / 2}" y="${y - 8}">${o.et}</text>`;
    return s;
  };
  const lienzo = (box, alto) => { box.innerHTML = `<svg class="xp-svg xb" viewBox="0 0 ${W} ${alto}" role="img" aria-label="Barras de fracciones"></svg>`; return box.firstChild; };
  // Dos perillas: arriba y abajo de la fracción que se arma; el renglón la escribe.
  function armaFraccion(ui, box, max) {
    const lee = () => ui.lee(ui.s.n ? `$\\dfrac{${ui.s.n}}{${ui.s.d}}$` : '');
    const a = XG.perilla(ui, box, { et: 'Numerador', min: 0, max, v: 0, lee: () => '', on: n => { ui.set({ ...ui.s, n }); lee(); } });
    const b = XG.perilla(ui, box, { et: 'Denominador', min: 1, max, v: 1, lee: () => '', on: d => { ui.set({ ...ui.s, d }); lee(); } });
    return { pon(n, d) { a.set(n); b.set(d); ui.lee(`$\\dfrac{${n}}{${d}}$`); } };
  }
  const iniF = () => ({ n: 0, d: 1 });
  const busca = (max, f) => { for (let d = 1; d <= max; d++) for (let n = 1; n <= max; n++) if (f(n, d)) return { n, d }; return null; };
  const igual = (n, d, [a, b]) => n * b === a * d;

  // ---------------------------------------------------------------------------------------------------- corta-iguales
  const partes = (s, p) => { const c = [0, ...s.c, p.ticks]; return c.slice(1).map((x, i) => x - c[i]); };
  XG.juego('corta-iguales', {
    ini: p => ({ c: [...p.ini], t: Array(p.n).fill(false) }),
    listo: s => s.t.some(Boolean),
    ok: (s, p) => partes(s, p).every(x => x === p.ticks / p.n) && s.t.filter(Boolean).length === p.toma,
    sol: p => ({ c: p.ini.map((_, i) => (i + 1) * p.ticks / p.n), t: Array.from({ length: p.n }, (_, i) => i < p.toma) }),
    texto: p => `${p.n} partes iguales de ${p.ticks / p.n} cm y ${p.toma} tomadas: $${tf(p.toma, p.n)}$`,
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona xg-libre"></div>';
      const svg = lienzo(stage.firstChild, 150), X = v => X0 + v / p.ticks * BW, Y = 44, H = 52;
      let arr = -1, dedo = null, mal = false;
      const draw = () => {
        const c = [0, ...ui.s.c, p.ticks], bien = p.ticks / p.n;
        let h = `<rect class="xb-out" x="${X0}" y="${Y}" width="${BW}" height="${H}" rx="7"/>`;
        ui.s.t.forEach((t, i) => {
          h += `<rect class="${t ? 'xb-fill' : 'xg-hueco'}${mal && c[i + 1] - c[i] !== bien ? ' bad' : ''}" x="${X(c[i]) + 1}" y="${Y}" width="${X(c[i + 1]) - X(c[i]) - 2}" height="${H}" rx="5" data-p="${i}" role="button" tabindex="${ui.locked ? -1 : 0}" aria-pressed="${t}" aria-label="Parte ${i + 1}"/>`;
          if (ui.locked) h += `<text class="xp-tag${t ? ' xg-sobre' : ''}" x="${(X(c[i]) + X(c[i + 1])) / 2}" y="${Y + 32}">${c[i + 1] - c[i]}</text>`;
        });
        for (let k = 0; k <= p.ticks; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${Y + H + 6}" x2="${X(k)}" y2="${Y + H + (k % 5 ? 11 : 15)}"/>`;
        ui.s.c.forEach((v, i) => { h += `<g class="xg-corte${i === arr ? ' on' : ''}" tabindex="${ui.locked ? -1 : 0}" role="slider" aria-label="Corte ${i + 1}" aria-valuemin="1" aria-valuemax="${p.ticks - 1}" aria-valuenow="${v}" data-c="${i}"><line x1="${X(v)}" y1="${Y - 14}" x2="${X(v)}" y2="${Y + H + 6}"/><circle cx="${X(v)}" cy="${Y - 18}" r="11"/><path d="M${X(v) - 4} ${Y - 18} h8"/></g>`; });
        svg.innerHTML = h;
      };
      const pon = (i, v) => {
        const c = ui.s.c, lo = (c[i - 1] ?? 0) + 1, hi = (c[i + 1] ?? p.ticks) - 1;
        v = XG.clamp(v, lo, hi);
        if (v === c[i]) return;
        ui.set({ ...ui.s, c: c.map((x, k) => (k === i ? v : x)) }); XS.tick(v); xpTick(); draw();
      };
      const toma = i => { ui.set({ ...ui.s, t: ui.s.t.map((t, k) => (k === i ? !t : t)) }); XS.pop(); xpTick(); draw(); };
      const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * 150 / r.height]; };
      svg.onpointerdown = e => {
        if (ui.locked || dedo != null) return;
        const [x, y] = at(e);
        const corte = e.target.closest?.('[data-c]');
        if (y > Y - 2 && !corte) {   // tocar una parte la toma o la suelta
          const b = e.target.closest?.('[data-p]');
          if (b) toma(+b.dataset.p);
          return;
        }
        arr = corte ? +corte.dataset.c : ui.s.c.reduce((m, v, i) => (Math.abs(X(v) - x) < Math.abs(X(ui.s.c[m]) - x) ? i : m), 0);
        if (!corte && Math.abs(X(ui.s.c[arr]) - x) > 24) { arr = -1; return; }
        dedo = e.pointerId;
        try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ }
        draw();
      };
      svg.onpointermove = e => { if (e.pointerId === dedo && !ui.locked) pon(arr, Math.round((at(e)[0] - X0) / BW * p.ticks)); };
      svg.onpointerup = svg.onpointercancel = e => { if (e.pointerId === dedo) { dedo = null; arr = -1; draw(); } };
      svg.onkeydown = e => {
        const b = e.target.closest('[data-p]');
        if (b && !ui.locked && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); const i = +b.dataset.p; toma(i); svg.querySelector(`[data-p="${i}"]`)?.focus({ preventScroll: true }); return; }
        const g = e.target.closest('[data-c]'), k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!g || !k || ui.locked) return;
        e.preventDefault(); e.stopPropagation();
        const i = +g.dataset.c; pon(i, ui.s.c[i] + k); svg.querySelector(`[data-c="${i}"]`)?.focus({ preventScroll: true });
      };
      draw(); ui.nota('Arrastra las manijas de arriba. Toca una parte para tomarla.');
      return ok => {
        mal = !ok; draw();
        const tam = partes(ui.s, p), par = tam.every(x => x === tam[0]);
        ui.nota(ok ? 'Todas miden lo mismo: ahora sí tiene nombre.' : !par ? `Las partes miden ${tam.join(', ')} cm: no son iguales.` : 'Son iguales, pero no tomaste las que se pedían.');
        if (!ok) ui.espera(2600, () => { ui.muestra(GAMES['corta-iguales'].solve(p)); mal = false; XS.merge(); draw(); });
        else ui.lee(`$${tf(p.toma, p.n)}$`);
      };
    },
  });

  // -------------------------------------------------------------------------------------------------- fraccion-gemela
  XG.juego('fraccion-gemela', {
    ini: iniF,
    listo: s => s.n > 0 && s.d > 1,
    ok: (s, p) => s.d > p.a[1] && s.n > 0 && igual(s.n, s.d, p.a),
    sol: p => busca(p.max, (n, d) => d > p.a[1] && igual(n, d, p.a)),
    texto(p) { const s = this.solve(p); return `Por ejemplo, $${tf(p.a[0], p.a[1])} = ${tf(s.n, s.d)}$`; },
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div><div class="xg-perillas"></div>';
      const svg = lienzo(stage.firstChild, 126), arma = (n, d, f) => { svg.innerHTML = barra(22, 36, ...p.a, { et: p.a.join('/') }) + (n ? barra(78, 36, n, d, { f, cls: 'b' }) : `<rect class="xg-tapada" x="${X0}" y="78" width="${BW}" height="36" rx="7"/><text class="xp-tag" x="170" y="102">?</text>`); };
      arma();
      const pf = armaFraccion(ui, stage.lastChild, p.max);
      ui.nota('Tu barra se dibuja al comprobar.');
      const corre = (n, d, fin) => ui.tween(0, n / d, 1100, f => arma(n, d, f), fin);
      return ok => {
        const { n, d } = ui.s;
        ui.nota('');
        corre(n, d, () => {
          if (ok) return ui.nota(`Termina en el mismo punto, con ${d} partes más pequeñas.`);
          ui.nota(igual(n, d, p.a) ? `Mide lo mismo, pero ${d} no es más de ${p.a[1]}.` : n > d ? 'La tuya pasa de la barra entera.' : n / d > p.a[0] / p.a[1] ? 'La tuya es más larga.' : 'La tuya es más corta.');
          ui.espera(2000, () => { const s = GAMES['fraccion-gemela'].solve(p); pf.pon(s.n, s.d); corre(s.n, s.d, () => ui.nota('Esta sí termina en el mismo punto.')); });
        });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- entre-fracciones
  XG.juego('entre-fracciones', {
    ini: iniF,
    listo: s => s.n > 0 && s.d > 1,
    ok: (s, p) => s.n * p.lo[1] > p.lo[0] * s.d && s.n * p.hi[1] < p.hi[0] * s.d,
    sol: p => busca(p.max, (n, d) => n * p.lo[1] > p.lo[0] * d && n * p.hi[1] < p.hi[0] * d),
    texto(p) { const s = this.solve(p); return `Por ejemplo, $${tf(...p.lo)} < ${tf(s.n, s.d)} < ${tf(...p.hi)}$`; },
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div><div class="xg-perillas"></div>';
      const svg = lienzo(stage.firstChild, 118), Y = 74, X = v => X0 + Math.min(1.05, v) * BW;
      const pinta = (m = '') => {
        let h = `<rect class="xg-franja" x="${X(p.lo[0] / p.lo[1])}" y="${Y - 30}" width="${X(p.hi[0] / p.hi[1]) - X(p.lo[0] / p.lo[1])}" height="38" rx="4"/><line class="xp-ax" x1="${X0}" y1="${Y}" x2="${X0 + BW}" y2="${Y}"/>`;
        for (const [v, t] of [[0, '0'], [1, '1']]) h += `<line class="xp-tk z" x1="${X(v)}" y1="${Y - 6}" x2="${X(v)}" y2="${Y + 6}"/><text class="xp-lb z" x="${X(v)}" y="${Y + 24}">${t}</text>`;
        [p.lo, p.hi].forEach((f, k) => { h += `<line class="xg-hilo" x1="${X(f[0] / f[1])}" y1="${Y - 34}" x2="${X(f[0] / f[1])}" y2="${Y + 8}"/><text class="xp-tag" x="${X(f[0] / f[1]) + (k ? 12 : -12)}" y="${Y - 42}">${f.join('/')}</text>`; });
        svg.innerHTML = h + m;
      };
      pinta();
      const pf = armaFraccion(ui, stage.lastChild, p.max);
      ui.nota('Tu fracción cae en la recta al comprobar.');
      const corre = (n, d, fin) => ui.tween(0, Math.min(1.05, n / d), 1200, v => pinta(`<line class="xp-trail" x1="${X0}" y1="${Y}" x2="${X(v)}" y2="${Y}"/><g class="xp-tok"><circle cx="${X(v)}" cy="${Y}" r="9"/></g>`), fin);
      return ok => {
        const { n, d } = ui.s, v = n / d, a = p.lo[0] / p.lo[1], b = p.hi[0] / p.hi[1];
        ui.nota('');
        corre(n, d, () => {
          if (ok) return ui.nota('Cae entre las dos.');
          ui.nota(v === a || v === b ? 'Vale lo mismo que una de las dos: no queda en medio.' : v < a ? `Queda antes de ${p.lo.join('/')}.` : v > 1 ? 'Pasa del 1.' : `Queda después de ${p.hi.join('/')}.`);
          ui.espera(2000, () => { const s = GAMES['entre-fracciones'].solve(p); pf.pon(s.n, s.d); corre(s.n, s.d, () => ui.nota('Esta sí cae entre las dos.')); });
        });
      };
    },
  });

  // --------------------------------------------------------------------------------------------------- piezas-exactas
  const suma = (en, p) => en.reduce((t, i) => t + p.den * p.piezas[i][0] / p.piezas[i][1], 0);   // en partes de 1/den
  XG.juego('piezas-exactas', {
    ini: p => ({ en: Array(p.k).fill(null) }),
    listo: s => s.en.every(i => i != null),
    ok: (s, p) => s.en.every(i => i != null) && new Set(s.en).size === p.k && suma(s.en, p) === p.den * p.meta[0] / p.meta[1],
    sol(p) {
      const n = p.piezas.length;
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (suma([a, b, c], p) === p.den * p.meta[0] / p.meta[1]) return { en: [a, b, c] };
      return null;
    },
    texto(p) { return `$${this.solve(p).en.map(i => tf(...p.piezas[i])).join(' + ')} = ${tf(...p.meta)}$`; },
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div><div class="xg-frase"></div><div class="xp-tray" data-drop data-tray></div>';
      const [lona, frase, tray] = stage.children, svg = lienzo(lona, 92), Y = 34, H = 42, BW = 280, xm = X0 + BW * p.meta[0] / p.meta[1];
      const pinta = (m = '') => { svg.innerHTML = `<rect class="xb-out" x="${X0}" y="${Y}" width="${BW}" height="${H}" rx="7"/>${m}<line class="xg-marca" x1="${xm}" y1="${Y - 10}" x2="${xm}" y2="${Y + H + 8}"/><text class="xp-tag xg-ok" x="${xm - 4}" y="${Y - 14}">${p.meta.join('/')}</text>`; };
      const cara = i => tex(`$${tf(...p.piezas[i])}$`);
      const draw = () => {
        frase.innerHTML = ui.s.en.map((i, k) => `${k ? '<span>+</span>' : ''}<button type="button" class="xp-slot xg-ch${i != null ? ' full' : ''}" data-drop data-k="${k}" aria-label="casilla ${k + 1}">${i != null ? cara(i) : ''}</button>`).join('');
        tray.innerHTML = p.piezas.map((_, i) => (ui.s.en.includes(i) ? '' : `<button type="button" class="xp-chip" data-i="${i}">${cara(i)}</button>`)).join('');
      };
      const pon = (i, k) => { const en = ui.s.en.map(x => (x === i ? null : x)); if (k != null) en[k] = i; ui.set({ en }); XS.pop(); xpTick(); draw(); stage.querySelector(k != null ? `[data-k="${k}"]` : `[data-i="${i}"]`)?.focus({ preventScroll: true }); };
      XG.arrastra(ui, stage, '.xp-chip, .xp-slot.full', {
        onDrop(el, over) { pon(el.dataset.i != null ? +el.dataset.i : ui.s.en[+el.dataset.k], over.dataset.k != null ? +over.dataset.k : null); },
        onTap(el) { if (el.dataset.k != null) return pon(ui.s.en[+el.dataset.k], null); const k = ui.s.en.indexOf(null); if (k >= 0) pon(+el.dataset.i, k); },
      });
      pinta(); draw(); ui.nota('Los pedazos se ponen en la barra al comprobar.');
      const corre = (en, fin) => {
        let x = 0, h = '', k = 0;
        (function pieza() {
          if (k >= en.length) return fin(x);
          const [a, b] = p.piezas[en[k]], w = a / b, x0 = x, cls = ['', ' b', ' c'][k % 3];
          const r = (f, t) => `<rect class="xb-fill xg-pz${cls}" x="${X0 + x0 * BW}" y="${Y}" width="${Math.max(0, BW * f - 2)}" height="${H}" rx="5"/>${t ? `<text class="xp-tag xg-sobre" x="${X0 + (x0 + w / 2) * BW}" y="${Y + 27}">${a}/${b}</text>` : ''}`;
          ui.tween(0, w, 650, f => pinta(h + r(f)), () => { h += r(w, true); x += w; k++; XS.hop(k * 2); pinta(h); ui.espera(250, pieza); });
        })();
      };
      // Con la marca por denominador si todas caben; si no, con uno más fino.
      const cuenta = en => { const d = en.every(i => p.meta[1] % p.piezas[i][1] === 0) ? p.meta[1] : p.den; ui.lee(`$${en.map(i => tf(d * p.piezas[i][0] / p.piezas[i][1], d)).join(' + ')} = ${tf(suma(en, p) * d / p.den, d)}$`); };
      return ok => {
        tray.hidden = true; ui.nota('');
        corre(ui.s.en, x => {
          cuenta(ui.s.en);
          if (ok) return ui.nota('Justo hasta la marca.');
          ui.nota(x > p.meta[0] / p.meta[1] ? 'Se pasa de la marca.' : 'No alcanza la marca.');
          ui.espera(2000, () => { const s = GAMES['piezas-exactas'].solve(p); ui.muestra(s); draw(); tray.hidden = true; ui.lee(''); corre(s.en, () => { cuenta(s.en); ui.nota('Estas tres sí.'); }); });
        });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------------ resta-falta
  XG.juego('resta-falta', {
    ini: iniF,
    listo: s => s.n > 0 && s.d > 1,
    ok: (s, p) => s.n > 0 && (p.de[0] * s.d - s.n * p.de[1]) * p.queda[1] === p.queda[0] * p.de[1] * s.d,
    sol: p => busca(p.max, (n, d) => (p.de[0] * d - n * p.de[1]) * p.queda[1] === p.queda[0] * p.de[1] * d),
    texto(p) { const s = this.solve(p); return `$${tf(...p.de)} - ${tf(s.n, s.d)} = ${tf(...p.queda)}$`; },
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div><div class="xg-perillas"></div>';
      const svg = lienzo(stage.firstChild, 140), y = 26;
      const pinta = (quita = 0) => {
        const a = p.de[0] / p.de[1], q = p.queda[0] / p.queda[1], v = Math.max(0, a - quita);
        svg.innerHTML = barra(y, 34, 0, 1, { f: v, et: `antes: ${p.de.join('/')}` }) + (quita ? `<rect class="xg-quita" x="${X0 + BW * v}" y="${y}" width="${BW * (a - v)}" height="34" rx="4"/>` : '')
          + barra(96, 34, ...p.queda, { et: `después: ${p.queda.join('/')}`, cls: 'b' }) + `<line class="xg-hilo" x1="${X0 + BW * q}" y1="${y - 4}" x2="${X0 + BW * q}" y2="130"/>`;
      };
      pinta();
      const pf = armaFraccion(ui, stage.lastChild, p.max);
      ui.nota('El gasto se descuenta al comprobar.');
      const corre = (n, d, fin) => ui.tween(0, n / d, 1200, pinta, fin);
      return ok => {
        const { n, d } = ui.s, queda = p.de[0] / p.de[1] - n / d, q = p.queda[0] / p.queda[1];
        ui.nota('');
        corre(n, d, () => {
          if (ok) return ui.nota('Queda justo lo que marca ahora.');
          ui.nota(queda > q ? `Así quedaría más de ${p.queda.join('/')}: se gastó más.` : queda < 0 ? 'Es más de lo que había en el tanque.' : `Así quedaría menos de ${p.queda.join('/')}: se gastó menos.`);
          ui.espera(2000, () => { const s = GAMES['resta-falta'].solve(p); pf.pon(s.n, s.d); corre(s.n, s.d, () => ui.nota('Esta es.')); });
        });
      };
    },
  });

  // --------------------------------------------------------------------------------------------------- parte-de-parte
  const celdas = p => p.cols * p.filas * p.de[0] * p.parte[0] / (p.de[1] * p.parte[1]);
  XG.juego('parte-de-parte', {
    ini: () => ({ w: 0, h: 0 }),
    listo: s => s.w > 0 && s.h > 0,
    ok: (s, p) => s.w * s.h === celdas(p),
    sol: p => ({ w: p.cols * p.de[0] / p.de[1], h: p.filas * p.parte[0] / p.parte[1] }),
    texto: p => `$${tf(...p.parte)} \\cdot ${tf(...p.de)} = ${tf(p.de[0] * p.parte[0], p.de[1] * p.parte[1])}$: ${celdas(p)} de los ${p.cols * p.filas} lotes`,
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona xg-libre"></div>';
      const C = 40, H = p.filas * C + 12, x0 = (W - p.cols * C) / 2, svg = lienzo(stage.firstChild, H);
      let dedo = null, guia = 0, tocado = false;
      const draw = () => {
        let h = '';
        for (let f = 0; f < p.filas; f++) for (let c = 0; c < p.cols; c++) h += `<rect class="xg-lote${guia && c < p.cols * p.de[0] / p.de[1] ? ' de' : ''}" x="${x0 + c * C + 1.5}" y="${6 + f * C + 1.5}" width="${C - 3}" height="${C - 3}" rx="6"/>`;
        if (ui.s.w) h += `<rect class="xg-siembra${guia === 2 ? ' good' : ''}" x="${x0 + 1.5}" y="7.5" width="${ui.s.w * C - 3}" height="${ui.s.h * C - 3}" rx="7"/>`;
        const ex = x0 + Math.max(0.5, ui.s.w) * C, ey = 6 + Math.max(0.5, ui.s.h) * C;
        if (!ui.locked) h += (tocado ? '' : `<circle class="xp-halo" cx="${ex}" cy="${ey}" r="11"/>`) + `<g class="xp-tok"><circle cx="${ex}" cy="${ey}" r="10"/></g>`;
        svg.innerHTML = h;
      };
      const pon = (w, h) => { w = XG.clamp(w, 1, p.cols); h = XG.clamp(h, 1, p.filas); tocado = true; if (w !== ui.s.w || h !== ui.s.h) { ui.set({ w, h }); XS.tick(w * h % 9); xpTick(); svg.setAttribute('aria-valuenow', w * h); } draw(); };
      const mueve = e => { const r = svg.getBoundingClientRect(); pon(Math.round(((e.clientX - r.left) * W / r.width - x0) / C), Math.round(((e.clientY - r.top) * H / r.height - 6) / C)); };
      svg.setAttribute('tabindex', '0'); svg.setAttribute('role', 'slider'); svg.setAttribute('aria-label', 'Terreno: mueve la esquina con las flechas'); svg.setAttribute('aria-valuemin', '0'); svg.setAttribute('aria-valuemax', p.cols * p.filas); svg.setAttribute('aria-valuenow', '0');
      svg.onpointerdown = e => { if (ui.locked || dedo != null) return; dedo = e.pointerId; try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ } mueve(e); };
      svg.onpointermove = e => { if (e.pointerId === dedo && !ui.locked) mueve(e); };
      svg.onpointerup = svg.onpointercancel = e => { if (e.pointerId === dedo) dedo = null; };
      svg.onkeydown = e => {
        const k = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
        if (!k || ui.locked) return;
        e.preventDefault(); e.stopPropagation(); pon(ui.s.w + k[0], ui.s.h + k[1]);
      };
      draw(); ui.nota('Arrastra la esquina para marcar los lotes.');
      return ok => {
        const n = ui.s.w * ui.s.h;
        ui.lee(`$${n}\\text{ de }${p.cols * p.filas}$`);
        ui.nota(ok ? 'Justo esa parte del terreno.' : `Marcaste ${n} de ${p.cols * p.filas} lotes.`);
        guia = ok ? 2 : 0; draw();
        if (!ok) ui.espera(1800, () => {
          guia = 1; draw(); XS.pop(); ui.nota('Primero, lo sembrado.');
          ui.espera(1600, () => { ui.muestra(GAMES['parte-de-parte'].solve(p)); guia = 2; XS.merge(); draw(); ui.nota('Después, la parte de eso.'); ui.lee(`$${celdas(p)}\\text{ de }${p.cols * p.filas}$`); });
        });
      };
    },
  });

  // -------------------------------------------------------------------------------------------------- total-escondido
  XG.juego('total-escondido', {
    ini: () => ({ parte: 1, n: 1 }),
    listo: s => s.n > 1 && s.parte > 1,
    ok: (s, p) => s.n === p.frac[1] && s.parte * p.frac[0] === p.vale,
    sol: p => ({ n: p.frac[1], parte: p.vale / p.frac[0] }),
    texto: p => `Cada parte vale $${p.vale} \\div ${p.frac[0]} = ${p.vale / p.frac[0]}$ y son ${p.frac[1]} partes: $${p.vale / p.frac[0] * p.frac[1]}$`,
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div><div class="xg-perillas"></div>';
      const svg = lienzo(stage.firstChild, 104), Y = 36;
      const pinta = (parte, n, f = 1) => {
        const w = Math.min(44, BW / Math.max(n, 1)), x = X0 + (BW - w * n) / 2;
        let h = `<text class="xp-tag" x="170" y="18">${p.frac.join('/')} del total = ${p.vale}</text>`;
        for (let k = 0; k < n * f; k++) h += `<rect class="${k < p.frac[0] ? 'xb-fill' : 'xb-out'}" x="${x + k * w + 1}" y="${Y}" width="${w - 2}" height="38" rx="5"/>` + (parte ? `<text class="xp-tag${k < p.frac[0] ? ' xg-sobre' : ''}" x="${x + (k + 0.5) * w}" y="${Y + 25}">${parte}</text>` : '');
        if (!n) h += `<rect class="xg-tapada" x="${X0}" y="${Y}" width="${BW}" height="38" rx="7"/><text class="xp-tag" x="170" y="${Y + 25}">?</text>`;
        svg.innerHTML = h;
      };
      pinta(0, 0);
      const pa = XG.perilla(ui, stage.lastChild, { et: 'Cada parte vale', min: 1, max: 12, v: 1, lee: () => '', on: parte => ui.set({ ...ui.s, parte }) });
      const pb = XG.perilla(ui, stage.lastChild, { et: 'Partes del total', min: 1, max: 10, v: 1, lee: () => '', on: n => ui.set({ ...ui.s, n }) });
      ui.nota('Decide en cuántas partes va el total y cuánto vale cada una.');
      const corre = (parte, n, fin) => ui.tween(0, 1, 250 * n, f => pinta(parte, n, f), () => { pinta(parte, n); ui.lee(`$${n < p.frac[0] ? '' : `${p.frac[0]} \\cdot ${parte} = ${p.frac[0] * parte} \\quad `}${n} \\cdot ${parte} = ${n * parte}$`); fin(); });
      return ok => {
        const { parte, n } = ui.s;
        ui.nota('');
        corre(parte, n, () => {
          if (ok) return ui.nota('De la parte al total: primero una parte, después todas.');
          ui.nota(n !== p.frac[1] ? `El total no va en ${n} partes: mira el denominador.` : `${p.frac[0]} partes de ${parte} no suman ${p.vale}.`);
          ui.espera(2200, () => { const s = GAMES['total-escondido'].solve(p); pa.set(s.parte); pb.set(s.n); corre(s.parte, s.n, () => ui.nota('Así sí cuadra.')); });
        });
      };
    },
  });
})();
;
//#archivo js/games/porcentajes-escena.js
// Ejercicios de decimales y porcentajes con las escenas de la explicación (pu-cm-3; spec 2026-11-24-ejercicios-explora). Kit en
// js/games/explora-kit.js. La escena no dice el resultado mientras se responde; al comprobar ejecuta la respuesta.
//   rejilla-otra        pintar un porcentaje en una rejilla que no es de 100.            state { k }
//   que-porcentaje      decir qué porcentaje es una parte.                               state { v } (de 5 en 5)
//   pedazos-porciento   escoger tres pedazos del total que suman el porcentaje pedido.   state { en }
//   etiqueta-vieja      hallar el precio de antes de un descuento.                       state { v } (de 5 en 5)
//   vuelta-al-precio    cuánto bajar para deshacer un aumento.                           state { v } (de 5 en 5)
//   factor-final        qué queda tras dos cambios seguidos.                             state { v }
(() => {
  const W = 340, X0 = 20, BW = 300;
  const num = x => String(Math.round(x * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const lienzo = (box, alto) => { box.innerHTML = `<svg class="xp-svg xb" viewBox="0 0 ${W} ${alto}" role="img" aria-label="Escena del porcentaje"></svg>`; return box.firstChild; };
  // Barra de ancho proporcional a v (max es el valor del ancho completo) con rótulo arriba.
  const barra = (y, v, max, cls, et) => `<rect class="xb-fill ${cls}" x="${X0}" y="${y}" width="${Math.max(0, BW * v / max)}" height="30" rx="6"/>${et ? `<text class="xg-et" x="${X0}" y="${y - 7}">${et}</text>` : ''}`;

  // ------------------------------------------------------------------------------------------------------ rejilla-otra
  const meta = p => p.cols * p.filas * p.pct / 100;
  XG.juego('rejilla-otra', {
    ini: () => ({ k: 0 }),
    listo: s => s.k > 0,
    ok: (s, p) => s.k === meta(p),
    sol: p => ({ k: meta(p) }),
    texto: p => `${meta(p)} de las ${p.cols * p.filas} sillas: $${p.pct / 100} \\cdot ${p.cols * p.filas} = ${meta(p)}$`,
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div>';
      const C = 32, H = p.filas * C + 12, x0 = (W - p.cols * C) / 2, svg = lienzo(stage.firstChild, H), tot = p.cols * p.filas;
      let dedo = null, marca = 0;
      const draw = () => {
        let h = '';
        for (let i = 0; i < tot; i++) h += `<rect class="xg-lote${i < ui.s.k ? ' on' : ''}${marca && i < marca ? ' de' : ''}" x="${x0 + (i % p.cols) * C + 2}" y="${6 + Math.floor(i / p.cols) * C + 2}" width="${C - 4}" height="${C - 4}" rx="7"/>`;
        svg.innerHTML = h; svg.setAttribute('aria-valuenow', ui.s.k);
      };
      const pon = k => { k = XG.clamp(k, 0, tot); if (k === ui.s.k) return; ui.set({ k }); XS.tick(k % 12); xpTick(); draw(); };
      const mueve = e => {
        const r = svg.getBoundingClientRect(), f = XG.clamp(Math.floor(((e.clientY - r.top) * H / r.height - 6) / C), 0, p.filas - 1);
        pon(f * p.cols + XG.clamp(Math.ceil(((e.clientX - r.left) * W / r.width - x0) / C), 0, p.cols));
      };
      for (const [a, v] of [['tabindex', '0'], ['role', 'slider'], ['aria-label', 'Sillas pintadas'], ['aria-valuemin', 0], ['aria-valuemax', tot]]) svg.setAttribute(a, v);
      svg.onpointerdown = e => { if (ui.locked || dedo != null) return; dedo = e.pointerId; try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ } mueve(e); };
      svg.onpointermove = e => { if (e.pointerId === dedo && !ui.locked) mueve(e); };
      svg.onpointerup = svg.onpointercancel = e => { if (e.pointerId === dedo) dedo = null; };
      svg.onkeydown = e => { const k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: p.cols, ArrowUp: -p.cols }[e.key]; if (!k || ui.locked) return; e.preventDefault(); e.stopPropagation(); pon(ui.s.k + k); };
      draw(); ui.nota('Arrastra sobre las sillas para pintarlas.');
      return ok => {
        ui.lee(`$\\dfrac{${ui.s.k}}{${tot}} = ${num(100 * ui.s.k / tot)}\\,\\%$`);
        ui.nota(ok ? 'Esa es la parte pedida, aunque no sean 100 sillas.' : ui.s.k === p.pct ? `${p.pct} sillas no son el ${p.pct} %: el porcentaje es de cada 100.` : `Pintaste el ${num(100 * ui.s.k / tot)} %.`);
        if (!ok) ui.espera(2400, () => { ui.muestra({ k: meta(p) }); marca = meta(p); XS.merge(); draw(); ui.nota('Esta es la parte pedida.'); ui.lee(`$\\dfrac{${meta(p)}}{${tot}} = ${p.pct}\\,\\%$`); });
      };
    },
  });

  // ---------------------------------------------------------------------------------------------------- que-porcentaje
  XG.conPerillas('que-porcentaje', {
    campos: p => [{ k: 'v', et: 'Porcentaje', min: 0, max: 20, ini: 0, cara: v => v * 5, lee: v => `${v * 5} %` }],
    listo: s => s.v > 0,
    ok: (s, p) => s.v * 5 * p.todo === 100 * p.parte,
    sol: p => ({ v: 20 * p.parte / p.todo }),
    texto: p => `$${p.parte} \\div ${p.todo} = ${p.parte / p.todo}$: el ${100 * p.parte / p.todo} %`,
    alto: 120,
    quieta: (p, K) => `<text class="xp-tag" x="170" y="22">${p.parte} de ${p.todo}</text><rect class="xg-tapada" x="20" y="44" width="300" height="34" rx="7"/><text class="xp-tag" x="170" y="67">?</text>`,
    cuadro(s, p, f) {
      const a = p.parte / p.todo, b = s.v / 20;
      let h = `<rect class="xb-out" x="20" y="30" width="300" height="30" rx="7"/>` + barra(30, a * f, 1, '', `${p.parte} de ${p.todo}`) + `<rect class="xb-out" x="20" y="84" width="300" height="30" rx="7"/>` + barra(84, b * f, 1, 'b', `${s.v * 5} %`);
      for (let k = 1; k < 10; k++) h += `<line class="xb-cut" x1="${20 + 30 * k}" y1="84" x2="${20 + 30 * k}" y2="114"/>`;
      return h;
    },
    aviso: (s, p) => (s.v * 5 === p.parte ? `${p.parte} es la cantidad, no el porcentaje.` : s.v * 5 * p.todo > 100 * p.parte ? 'Tu porcentaje es más que la parte.' : 'Tu porcentaje es menos que la parte.'),
    bien: () => 'Miden lo mismo: es esa parte de cada 100.',
  });

  // ------------------------------------------------------------------------------------------------- pedazos-porciento
  const suma = (en, p) => en.reduce((t, i) => t + p.cartas[i], 0);
  XG.juego('pedazos-porciento', {
    ini: p => ({ en: Array(p.k).fill(null) }),
    listo: s => s.en.every(i => i != null),
    ok: (s, p) => s.en.every(i => i != null) && new Set(s.en).size === p.k && suma(s.en, p) * 100 === p.pct * p.total,
    sol(p) {
      const n = p.cartas.length;
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) if (suma([a, b, c], p) * 100 === p.pct * p.total) return { en: [a, b, c] };
      return null;
    },
    texto(p) { const e = this.solve(p).en; return `$${e.map(i => p.cartas[i]).join(' + ')} = ${suma(e, p)}$: ${e.map(i => `${p.cartas[i] * 100 / p.total} %`).join(' + ')} = ${p.pct} %`; },
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona"></div><div class="xg-frase"></div><div class="xp-tray" data-drop data-tray></div>';
      const [lona, frase, tray] = stage.children, svg = lienzo(lona, 96), xm = X0 + BW * p.pct / 100;
      const pinta = (m = '', fin) => { svg.innerHTML = `<rect class="xb-out" x="${X0}" y="36" width="${BW}" height="40" rx="7"/>${m}<text class="xg-et" x="${X0}" y="20">total: ${p.total}</text>` + (fin ? `<line class="xg-marca" x1="${xm}" y1="26" x2="${xm}" y2="86"/><text class="xp-tag xg-ok" x="${xm}" y="22">${p.pct} %</text>` : ''); };
      const draw = () => {
        frase.innerHTML = ui.s.en.map((i, k) => `${k ? '<span>+</span>' : ''}<button type="button" class="xp-slot xg-ch${i != null ? ' full' : ''}" data-drop data-k="${k}" aria-label="casilla ${k + 1}">${i != null ? p.cartas[i] : ''}</button>`).join('');
        tray.innerHTML = p.cartas.map((c, i) => (ui.s.en.includes(i) ? '' : `<button type="button" class="xp-chip" data-i="${i}">${c}</button>`)).join('');
      };
      const pon = (i, k) => { const en = ui.s.en.map(x => (x === i ? null : x)); if (k != null) en[k] = i; ui.set({ en }); XS.pop(); xpTick(); draw(); stage.querySelector(k != null ? `[data-k="${k}"]` : `[data-i="${i}"]`)?.focus({ preventScroll: true }); };
      XG.arrastra(ui, stage, '.xp-chip, .xp-slot.full', {
        onDrop(el, over) { pon(el.dataset.i != null ? +el.dataset.i : ui.s.en[+el.dataset.k], over.dataset.k != null ? +over.dataset.k : null); },
        onTap(el) { if (el.dataset.k != null) return pon(ui.s.en[+el.dataset.k], null); const k = ui.s.en.indexOf(null); if (k >= 0) pon(+el.dataset.i, k); },
      });
      pinta(); draw(); ui.nota('Cada carta es una cantidad. Piensa qué porcentaje del total es.');
      const corre = (en, fin) => {
        let x = 0, h = '', k = 0;
        (function pieza() {
          if (k >= en.length) return fin(x);
          const v = p.cartas[en[k]], w = v / p.total, x0 = x, cls = ['', ' b', ' c'][k % 3];
          const r = (f, t) => `<rect class="xb-fill xg-pz${cls}" x="${X0 + x0 * BW}" y="36" width="${Math.max(1, BW * f - 1)}" height="40" rx="4"/>${t && w > 0.12 ? `<text class="xp-tag xg-sobre" x="${X0 + (x0 + w / 2) * BW}" y="61">${Math.round(w * 100)} %</text>` : ''}`;
          ui.tween(0, w, 650, f => pinta(h + r(f), true), () => { h += r(w, true); x += w; k++; XS.hop(k * 2); pinta(h, true); ui.espera(300, pieza); });
        })();
        ui.lee(`$${en.map(i => `${Math.round(p.cartas[i] * 100 / p.total)}\\,\\%`).join(' + ')} = ${Math.round(suma(en, p) * 100 / p.total)}\\,\\%$`);
      };
      return ok => {
        tray.hidden = true; ui.nota('');
        corre(ui.s.en, x => {
          if (ok) return ui.nota('Justo el porcentaje pedido.');
          ui.nota(suma(ui.s.en, p) === p.pct ? `Suman ${p.pct}, pero ${p.pct} no es el ${p.pct} % de ${p.total}.` : x * 100 > p.pct ? 'Se pasa.' : 'No alcanza.');
          ui.espera(2000, () => { const s = GAMES['pedazos-porciento'].solve(p); ui.muestra(s); draw(); corre(s.en, () => ui.nota('Estas tres sí.')); });
        });
      };
    },
  });

  // ---------------------------------------------------------------------------------------------------- etiqueta-vieja
  XG.conPerillas('etiqueta-vieja', {
    campos: p => [{ k: 'v', et: 'Precio de antes', min: 10, max: 40, ini: 10, cara: v => v * 5, lee: v => `${v * 5} mil` }],
    listo: (s, p) => s.v > 10,
    ok: (s, p) => s.v * 5 * (100 - p.baja) === 100 * p.queda,
    sol: p => ({ v: 20 * p.queda / (100 - p.baja) }),
    texto: p => `$${p.queda} \\div ${(100 - p.baja) / 100} = ${100 * p.queda / (100 - p.baja)}$ mil`,
    alto: 128,
    quieta: p => `<rect class="xg-tapada" x="20" y="24" width="300" height="30" rx="7"/><text class="xp-tag" x="170" y="45">antes: ?</text>` + barra(84, p.queda, 200, 'b', `después de bajar ${p.baja} %: ${p.queda} mil`),
    cuadro(s, p, f) {
      const v = s.v * 5, cae = v * p.baja / 100 * f;
      return barra(24, v - cae, 200, '', `antes: ${v} mil`) + `<rect class="xg-quita" x="${X0 + BW * (v - cae) / 200}" y="24" width="${BW * cae / 200}" height="30"/>` + barra(84, p.queda, 200, 'b', `quedó en ${p.queda} mil`) + `<line class="xg-hilo" x1="${X0 + BW * p.queda / 200}" y1="18" x2="${X0 + BW * p.queda / 200}" y2="118"/>`;
    },
    lee: (s, p) => `$${s.v * 5} \\cdot ${(100 - p.baja) / 100} = ${num(s.v * 5 * (100 - p.baja) / 100)}$`,
    aviso: (s, p) => (s.v * 5 * (100 - p.baja) > 100 * p.queda ? 'Quedaría más caro: el precio de antes era menor.' : s.v * 5 <= p.queda ? 'El precio de antes tiene que ser mayor.' : 'Quedaría más barato: el precio de antes era mayor.'),
    bien: () => 'El descuento se toma del precio de antes, no del que quedó.',
  });

  // -------------------------------------------------------------------------------------------------- vuelta-al-precio
  XG.conPerillas('vuelta-al-precio', {
    campos: p => [{ k: 'v', et: 'Descuento', min: 0, max: 10, ini: 0, cara: v => v * 5, lee: v => `${v * 5} %` }],
    listo: s => s.v > 0,
    ok: (s, p) => (100 + p.sube) * (100 - s.v * 5) === 10000,
    sol: p => ({ v: (100 - 10000 / (100 + p.sube)) / 5 }),
    texto: p => `$${(100 + p.sube) / 100} \\cdot ${10000 / (100 + p.sube) / 100} = 1$: hay que bajar el ${100 - 10000 / (100 + p.sube)} %`,
    alto: 120,
    quieta: p => barra(26, 100, 150, '', 'antes: 100') + barra(82, 100 + p.sube, 150, 'b', `después de subir el ${p.sube} %`),
    cuadro(s, p, f) {
      const v = 100 + p.sube, cae = v * s.v * 5 / 100 * f;
      return barra(26, 100, 150, '', 'antes: 100') + barra(82, v - cae, 150, 'b', `${v} baja ${s.v * 5} %`) + `<rect class="xg-quita" x="${X0 + BW * (v - cae) / 150}" y="82" width="${BW * cae / 150}" height="30"/><line class="xg-hilo" x1="${X0 + BW * 100 / 150}" y1="18" x2="${X0 + BW * 100 / 150}" y2="118"/>`;
    },
    lee: (s, p) => `$${100 + p.sube} \\cdot ${num((100 - s.v * 5) / 100)} = ${num((100 + p.sube) * (100 - s.v * 5) / 100)}$`,
    aviso: (s, p) => (s.v * 5 === p.sube ? 'Queda por debajo: ese porcentaje ahora se toma de un precio más grande.' : (100 + p.sube) * (100 - s.v * 5) < 10000 ? 'Bajó demasiado.' : 'Todavía está por encima.'),
    bien: () => 'Vuelve justo al precio de antes.',
  });

  // ------------------------------------------------------------------------------------------------------ factor-final
  const final = p => p.cambios.reduce((t, c) => t * (100 + c) / 100, 100);
  XG.conPerillas('factor-final', {
    campos: p => [{ k: 'v', et: 'Queda, de cada 100', min: p.min, max: p.max, ini: p.ini, lee: v => `${v}` }],
    listo: (s, p) => s.v !== p.ini,
    ok: (s, p) => s.v === Math.round(final(p)),
    sol: p => ({ v: Math.round(final(p)) }),
    texto: p => `$${p.cambios.map(c => (100 + c) / 100).join(' \\cdot ')} = ${Math.round(final(p)) / 100}$: quedan ${Math.round(final(p))} de cada 100`,
    alto: 128,
    quieta: () => barra(24, 100, 125, '', 'al comienzo: 100') + '<rect class="xg-tapada" x="20" y="84" width="300" height="30" rx="7"/><text class="xp-tag" x="170" y="105">al final: ?</text>',
    cuadro(s, p, f) {
      const n = p.cambios.length, u = f * n, k = Math.min(n - 1, Math.floor(u));
      let v = 100; for (let i = 0; i < k; i++) v *= (100 + p.cambios[i]) / 100;
      v *= 1 + p.cambios[k] / 100 * (u - k);
      return barra(24, v, 125, '', `${p.cambios[k] < 0 ? 'baja' : 'sube'} ${Math.abs(p.cambios[k])} %: ${num(v)}`) + barra(84, s.v, 125, 'b', `tu respuesta: ${s.v}`) + (f >= 1 ? `<line class="xg-hilo" x1="${X0 + BW * v / 125}" y1="18" x2="${X0 + BW * v / 125}" y2="118"/>` : '');
    },
    ms: 2600,
    aviso: (s, p) => (s.v === 100 + p.cambios.reduce((a, b) => a + b, 0) ? 'Los porcentajes no se suman: el segundo se toma del precio nuevo.' : s.v > final(p) ? 'Queda menos.' : 'Queda más.'),
    bien: () => 'Los cambios seguidos se multiplican.',
  });
})();
;
//#archivo js/games/potencias-escena.js
// Ejercicios de potencias, raíces y estimación con las escenas de la explicación (pu-cm-4; spec 2026-11-24-ejercicios-explora).
// Kit en js/games/explora-kit.js. La escena no dice el resultado mientras se responde; al comprobar ejecuta la respuesta.
//   crece-factor       cuántas rondas de multiplicar por lo mismo hacen falta.        state { e }
//   cuadrado-justo     lado de un cuadrado con un área tantas veces mayor.            state { v }
//   exponentes-justos  poner tres exponentes para que salga el pedido.                state { en }
//   misma-potencia     escribir un número como potencia de dos bases.                 state { a, b }
//   raiz-bandera       estimar una raíz en la recta, en décimas.                      state { v }
//   estima-diez        estimar un producto como a · 10ⁿ.                              state { a, e }
(() => {
  const W = 340, X0 = 20, BW = 300;
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');

  // ------------------------------------------------------------------------------------------------------ crece-factor
  XG.conPerillas('crece-factor', {
    campos: p => [{ k: 'e', et: 'Rondas', min: 0, max: p.max, ini: 0, lee: v => `${v} ${v === 1 ? 'ronda' : 'rondas'}` }],
    listo: s => s.e > 0,
    ok: (s, p) => p.base ** s.e === p.meta,
    sol: p => ({ e: Math.round(Math.log(p.meta) / Math.log(p.base)) }),
    texto(p) { const e = this.solve(p).e; return `$${Array(e).fill(p.base).join(' \\cdot ')} = ${p.base}^{${e}} = ${milT(p.meta)}$`; },
    alto: 130,
    quieta: p => `<g class="xp-tok"><circle cx="40" cy="62" r="15"/><text x="40" y="67">1</text></g><text class="xp-tag" x="190" y="60">× ${p.base} en cada ronda</text><text class="xg-et" x="130" y="84">hasta ${mil(p.meta)}</text>`,
    cuadro(s, p, f) {
      const n = Math.max(1, s.e), k = Math.min(s.e, Math.floor(f * n + 0.001)), paso = Math.min(64, 290 / n);
      let h = '';
      for (let i = 0; i <= k; i++) {
        const x = 26 + i * paso, v = p.base ** i, r = Math.min(26, 11 + 2.4 * i);
        if (i) h += `<text class="xg-et xg-cen" x="${x - paso / 2}" y="28">×${p.base}</text><line class="xp-link" x1="${x - paso + 11}" y1="66" x2="${x - 11}" y2="66"/>`;
        h += `<circle class="xp-ring${v === p.meta ? ' good' : ''}" cx="${x}" cy="66" r="${Math.min(r, paso / 2 - 2)}"/><text class="xp-tag" x="${x}" y="${i % 2 && paso < 50 ? 124 : 108}">${mil(v)}</text>`;
      }
      return h;
    },
    ms: 2400,
    lee: (s, p) => `$${p.base}^{${s.e}} = ${milT(p.base ** s.e)}$`,
    aviso: (s, p) => (p.base ** s.e > p.meta ? 'Te pasaste de rondas.' : 'Faltan rondas.'),
    bien: () => 'Cada ronda es un factor más.',
  });

  // ---------------------------------------------------------------------------------------------------- cuadrado-justo
  XG.conPerillas('cuadrado-justo', {
    campos: p => [{ k: 'v', et: 'Lado nuevo', min: 1, max: p.max, ini: 1, cara: v => v * p.lado, lee: v => `${v * p.lado} m` }],
    listo: s => s.v !== 1,
    ok: (s, p) => s.v * s.v === p.veces,
    sol: p => ({ v: Math.sqrt(p.veces) }),
    texto: p => `El lado se multiplica por $\\sqrt{${p.veces}} = ${Math.sqrt(p.veces)}$: $${p.lado * Math.sqrt(p.veces)}$ m, y $${p.lado * Math.sqrt(p.veces)}^2 = ${p.veces} \\cdot ${p.lado * p.lado}$`,
    alto: 176,
    quieta: p => `<rect class="xb-fill" x="150" y="80" width="26" height="26" rx="3"/><text class="xp-tag" x="163" y="72">lado ${p.lado} m</text><text class="xg-et xg-cen" x="170" y="132">el área debe ser ${p.veces} veces esta</text>`,
    cuadro(s, p, f) {
      const n = s.v, g = Math.sqrt(p.veces), c = Math.min(26, 150 / Math.max(1, n)), x0 = 170 - n * c / 2, y0 = 12, k = Math.ceil(n), tot = Math.floor(f * k * k);
      let h = `<rect class="xb-out" x="${x0}" y="${y0}" width="${n * c}" height="${n * c}"/>`;
      for (let i = 0; i < tot; i++) { const a = i % k, b = Math.floor(i / k), w = Math.min(1, n - a), q = Math.min(1, n - b); if (w > 0 && q > 0) h += `<rect class="xb-fill${i ? ' b' : ''}" x="${x0 + a * c + 0.6}" y="${y0 + b * c + 0.6}" width="${Math.max(0, w * c - 1.2)}" height="${Math.max(0, q * c - 1.2)}" rx="2"/>`; }
      if (f >= 1 && n !== g) h += `<rect class="xg-marca" fill="none" x="${x0}" y="${y0}" width="${Math.min(150, g * c)}" height="${Math.min(150, g * c)}"/>`;   // el que se pedía
      return h;
    },
    ms: 1800,
    lee: (s, p) => `$${s.v * p.lado}^2 = ${(s.v * p.lado) ** 2} \\qquad ${p.veces} \\cdot ${p.lado}^2 = ${p.veces * p.lado * p.lado}$`,
    aviso: (s, p) => (s.v === p.veces ? 'Multiplicaste el lado: el área creció muchísimo más.' : s.v * s.v > p.veces ? 'El área se pasa.' : 'Al área le falta.'),
    bien: () => 'El lado crece con la raíz de las veces.',
  });

  // -------------------------------------------------------------------------------------------------- exponentes-justos
  const val = (en, p) => p.cartas[en[0]] * p.cartas[en[1]] + p.cartas[en[2]];
  XG.juego('exponentes-justos', {
    ini: () => ({ en: [null, null, null] }),
    listo: s => s.en.every(i => i != null),
    ok: (s, p) => s.en.every(i => i != null) && new Set(s.en).size === 3 && val(s.en, p) === p.meta,
    sol(p) { const n = p.cartas.length; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) if (a !== b && b !== c && a !== c && val([a, b, c], p) === p.meta) return { en: [a, b, c] }; return null; },
    texto(p) { const [a, b, c] = this.solve(p).en.map(i => p.cartas[i]); return `Por ejemplo, $(${p.base}^{${a}})^{${b}} \\cdot ${p.base}^{${c}} = ${p.base}^{${a * b}} \\cdot ${p.base}^{${c}} = ${p.base}^{${p.meta}}$`; },
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-exp"></div><div class="xg-cadena"></div><div class="xp-tray" data-drop data-tray></div>';
      const [ex, cad, tray] = stage.children;
      const draw = () => {
        const sl = k => `<button type="button" class="xp-slot${ui.s.en[k] != null ? ' full' : ''}" data-drop data-k="${k}" aria-label="exponente ${k + 1}">${ui.s.en[k] != null ? p.cartas[ui.s.en[k]] : ''}</button>`;
        ex.innerHTML = `<span class="xg-gr"><i>(</i><b>${p.base}</b>${sl(0)}<i>)</i>${sl(1)}</span><i>·</i><span class="xg-gr"><b>${p.base}</b>${sl(2)}</span><i>=</i><span class="xg-gr xg-meta"><b>${p.base}</b><sup>${p.meta}</sup></span>`;
        tray.innerHTML = p.cartas.map((c, i) => (ui.s.en.includes(i) ? '' : `<button type="button" class="xp-chip" data-i="${i}">${c}</button>`)).join('');
      };
      const pon = (i, k) => { const en = ui.s.en.map(x => (x === i ? null : x)); if (k != null) en[k] = i; ui.set({ en }); XS.pop(); xpTick(); draw(); stage.querySelector(k != null ? `[data-k="${k}"]` : `[data-i="${i}"]`)?.focus({ preventScroll: true }); };
      XG.arrastra(ui, stage, '.xp-chip, .xp-slot.full', {
        onDrop(el, over) { pon(el.dataset.i != null ? +el.dataset.i : ui.s.en[+el.dataset.k], over.dataset.k != null ? +over.dataset.k : null); },
        onTap(el) { if (el.dataset.k != null) return pon(ui.s.en[+el.dataset.k], null); const k = ui.s.en.indexOf(null); if (k >= 0) pon(+el.dataset.i, k); },
      });
      draw(); ui.nota('Arrastra un número a cada exponente.');
      // Escribe los factores: los grupos de adentro y, aparte, los de la otra potencia.
      const corre = (en, fin) => {
        const [a, b, c] = en.map(i => p.cartas[i]), total = a * b + c;
        let k = 0; cad.innerHTML = '';
        (function factor() {
          if (k < total) {
            const g = k < a * b ? Math.floor(k / a) % 2 : 2;
            if (k && (k === a * b || (k < a * b && k % a === 0))) cad.insertAdjacentHTML('beforeend', '<span class="xg-sep"></span>');
            cad.insertAdjacentHTML('beforeend', `<span class="xg-fac xg-mini par${g === 1 ? 1 : 0}${g === 2 ? ' solo' : ''}">${p.base}</span>`);
            k++; XS.hop(k % 8); return ui.espera(110, factor);
          }
          ui.lee(`$(${p.base}^{${a}})^{${b}} \\cdot ${p.base}^{${c}} = ${p.base}^{${a} \\cdot ${b} + ${c}} = ${p.base}^{${total}}$`); fin(total);
        })();
      };
      return ok => {
        tray.hidden = true; ui.nota('');
        corre(ui.s.en, t => {
          if (ok) return ui.nota(`${t} factores en total.`);
          ui.nota(ui.s.en.reduce((x, i) => x + p.cartas[i], 0) === p.meta ? `Sumaste los tres. Los grupos se multiplican: son ${t} factores.` : `Son ${t} factores, no ${p.meta}.`);
          ui.espera(2400, () => { const s = GAMES['exponentes-justos'].solve(p); ui.muestra(s); draw(); tray.hidden = true; ui.lee(''); corre(s.en, () => ui.nota('Así sí.')); });
        });
      };
    },
  });

  // ---------------------------------------------------------------------------------------------------- misma-potencia
  XG.conPerillas('misma-potencia', {
    campos: p => [{ k: 'a', et: `Exponente del ${p.bases[0]}`, min: 1, max: p.max, ini: 1, lee: () => '' }, { k: 'b', et: `Exponente del ${p.bases[1]}`, min: 1, max: p.max, ini: 1, lee: () => '' }],
    listo: s => s.a > 1 || s.b > 1,
    ok: (s, p) => p.bases[0] ** s.a === p.meta && p.bases[1] ** s.b === p.meta,
    sol: p => ({ a: Math.round(Math.log(p.meta) / Math.log(p.bases[0])), b: Math.round(Math.log(p.meta) / Math.log(p.bases[1])) }),
    texto(p) { const s = this.solve(p); return `$${p.meta} = ${p.bases[0]}^{${s.a}} = ${p.bases[1]}^{${s.b}}$`; },
    alto: 118,
    quieta: p => `<text class="xp-tag xg-gr2" x="170" y="66">${mil(p.meta)}</text>`,
    cuadro(s, p, f) {
      const fila = (y, base, e, cls) => { const n = Math.floor(f * e + 0.001), w = Math.min(34, 280 / e), x0 = 170 - e * w / 2; let h = ''; for (let i = 0; i < n; i++) h += `<rect class="xg-lote ${cls}" x="${x0 + i * w + 1.5}" y="${y}" width="${w - 3}" height="30" rx="6"/><text class="xp-tag" x="${x0 + (i + 0.5) * w}" y="${y + 20}">${base}</text>`; return h; };
      return fila(16, p.bases[0], s.a, 'on2') + fila(70, p.bases[1], s.b, 'de');
    },
    ms: 1600,
    lee: (s, p) => `$${p.bases[0]}^{${s.a}} = ${milT(p.bases[0] ** s.a)} \\qquad ${p.bases[1]}^{${s.b}} = ${milT(p.bases[1] ** s.b)}$`,
    aviso: (s, p) => { const x = p.bases[0] ** s.a === p.meta, y = p.bases[1] ** s.b === p.meta; return x || y ? `La del ${x ? p.bases[0] : p.bases[1]} sí; la del ${x ? p.bases[1] : p.bases[0]} no da ${p.meta}.` : `Ninguna da ${p.meta}.`; },
    bien: p => 'El mismo número, con factores más grandes o más pequeños.',
  });

  // ------------------------------------------------------------------------------------------------------ raiz-bandera
  XG.conPerillas('raiz-bandera', {
    campos: p => [{ k: 'v', et: 'Tu estimación', min: p.min * 10, max: p.max * 10, ini: p.min * 10, cara: v => v / 10, lee: v => `${(v / 10).toFixed(1)}` }],
    listo: (s, p) => s.v !== p.min * 10,
    ok: (s, p) => Math.abs(s.v / 10 - Math.sqrt(p.n)) <= p.tol,
    sol: p => ({ v: Math.round(10 * Math.sqrt(p.n)) }),
    texto: p => `$\\sqrt{${p.n}} \\approx ${Math.round(10 * Math.sqrt(p.n)) / 10}$`,
    alto: 128,
    quieta: p => { let h = `<line class="xp-ax" x1="20" y1="84" x2="320" y2="84"/>`; for (let v = p.min; v <= p.max; v++) { const x = X0 + BW * (v - p.min) / (p.max - p.min); h += `<line class="xp-tk z" x1="${x}" y1="78" x2="${x}" y2="90"/><text class="xp-lb z" x="${x}" y="110">${v}</text>`; } return h; },
    cuadro(s, p, f) {
      const X = v => X0 + BW * (v - p.min) / (p.max - p.min), v = s.v / 10, r = Math.sqrt(p.n);
      let h = this.quieta(p);
      for (let k = p.min; k <= p.max; k++) h += `<text class="xg-et xg-cen" x="${X(k)}" y="${66}">${k * k}</text>`;
      h += `<g class="xp-tok"><circle cx="${X(p.min + (v - p.min) * Math.min(1, f * 1.4))}" cy="84" r="9"/></g>`;
      if (f >= 1) h += `<line class="xg-marca" x1="${X(r)}" y1="30" x2="${X(r)}" y2="94"/><text class="xp-tag xg-ok" x="${X(r)}" y="24">área ${p.n}</text>`;
      return h;
    },
    ms: 1400,
    lee: (s, p) => `$${s.v / 10}^2 = ${Math.round(s.v * s.v) / 100}$`,
    aviso: (s, p) => (s.v / 10 > Math.sqrt(p.n) ? `Un cuadrado de ese lado tiene más de ${p.n}.` : `Un cuadrado de ese lado tiene menos de ${p.n}.`),
    bien: (s, p) => `El cuadrado de ese lado queda muy cerca de ${p.n}.`,
  });

  // ------------------------------------------------------------------------------------------------------- estima-diez
  XG.conPerillas('estima-diez', {
    campos: p => [{ k: 'a', et: 'Primera cifra', min: 1, max: 9, ini: 1, lee: () => '' }, { k: 'e', et: 'Ceros', min: 0, max: 6, ini: 0, lee: v => `${v} ${v === 1 ? 'cero' : 'ceros'}` }],
    listo: s => s.e > 0,
    ok: (s, p) => s.a === p.a && s.e === p.e,
    sol: p => ({ a: p.a, e: p.e }),
    texto: p => `$${p.redondo.join(' \\cdot ')} = ${milT(p.a * 10 ** p.e)} = ${p.a} \\cdot 10^{${p.e}}$ (exacto: $${milT(p.x * p.y)}$)`,
    alto: 112,
    quieta: p => `<text class="xp-tag xg-gr2" x="170" y="66">${p.x} × ${p.y}</text>`,
    cuadro(s, p, f) {
      const v = s.a * 10 ** s.e, r = p.x * p.y, L = x => Math.max(1, 300 * x / Math.max(v, r));   // a escala: un cero de más se nota
      return `<rect class="xb-fill b" x="20" y="22" width="${L(r) * f}" height="24" rx="5"/><text class="xg-et" x="20" y="16">${p.x} × ${p.y} = ${mil(r)}</text><rect class="xb-fill" x="20" y="64" width="${L(v) * f}" height="24" rx="5"/><text class="xg-et" x="20" y="60">tu estimación: ${mil(v)}</text>`;
    },
    ms: 1300,
    aviso: (s, p) => (s.e !== p.e && s.a === p.a ? `La cifra sí, pero con ${s.e > p.e ? 'más' : 'menos'} ceros de los que van.` : s.e === p.e ? 'Los ceros sí; la primera cifra no.' : 'Redondea cada número a una cifra y cuenta los ceros de los dos.'),
    bien: () => 'Se multiplican las cifras y se cuentan los ceros.',
  });
})();
;
//#archivo js/games/tacto-kit.js
// Manipulación directa (spec 2026-12-03-ma-interactiva): dos armazones sobre XG para ejercicios que se responden moviendo la
// escena misma, sin fichas, perillas ni botones. Se dibujan con las piezas XPK de la explicación (al montar ya cargaron).
//   XG.tacto(nombre, d)    se arrastran partes de la figura (un punto, el extremo de una recta, la llama de una vela…) y la
//       escena reacciona en vivo. Al comprobar, `f` va de 0 a 1 y la figura muestra lo que escondía.
//       d = { ini(p) → v, asas(p) → [{ k | [kx, ky], min, max, paso, en(v, p) → [x, y], de(x, y, v, p) → valor(es),
//             cara(x, y, v, p) → SVG (si no, la ficha redonda), r, limita(v) }], ok(v, p), sol(p) → v, texto(p), alto(p),
//             dib(v, K, p, f, mem), vivo(v, p) → renglón que se escribe solo (sin el resultado), aviso(v, p), bien(v, p), lee(v, p), pie, ms }
//       `mem` es un objeto que dura lo que el ejercicio: sirve para dejar huella de lo que se ha probado.
//   XG.suelta(nombre, d)   en movimiento: se arrastra una parte de la escena y, al soltarla, la escena corre. Varios tiros
//       (p.tiros, cada uno con su enunciado `q`), con un fallo perdonado.
//       d = { asa(t, p) → { min, max, paso, ini, en(x, t, p) → [x, y], de(px, py, t, p) → valor, cara(px, py, x, t) },
//             meta(t, p), alto, dib(t, x, K, p, f), falla(t, x, p), cuenta(t, p) → TeX, pie, ms }
//   XG.ensayo(nombre, d)   prueba y ajusta: se arma la escena con sus asas y se lanza (tocando el disparador ▶ de la escena o
//       con Enter); la simulación corre de verdad y se ve qué pasó. Pocos intentos (p.intentos o d.intentos, 3 si no): cada
//       intento fallido deja su rastro en la escena. Se gana cuando una corrida logra la meta. Sirve para predecir, diseñar
//       con condiciones y reparar: lo que cuenta es la propiedad (`logra`), no un número dictado.
//       d = { ini(p) → v, asas(p), alto(p), dib(v, K, p, t, mem) (t = 0 armando, de 0 a 1 corriendo; mem.rastros = corridas
//             anteriores [{ v, logro }]), logra(v, p), resultado(v, p) → qué pasó en la corrida, sol(p) → v, texto(p),
//             bien(v, p), aviso(v, p), lee(v, p), lanza(p) → [x, y] del disparador, pie, ms, intentos }
// Todos aceptan `guia: [[escena, texto, opciones]]` (la de «Cómo se juega», que así vive con el juego) y `vive: true`: la
// escena se mueve sola (agua, nubes, un péndulo…) con `mem.reloj` en segundos; con «reducir movimiento» se queda quieta.
const XG_GUIAS = {};   // guías que llegan antes que js/guia.js (en la app publicada los juegos llegan después y van directo)
Object.assign(XG, (() => {
  const igual = (a, b) => Object.keys(a).every(k => a[k] === b[k]);
  const arr = x => (Array.isArray(x) ? x : [x]);
  const n = x => Math.round(x * 100) / 100;
  const MAXF = 2;
  const lona = (box, alto, et) => {
    box.innerHTML = `<svg class="xp-svg xd xt-svg" viewBox="0 0 340 ${alto}" tabindex="0" role="application" aria-label="${et}"></svg>`;
    return box.firstChild;
  };
  // Asas con flechitas que dicen hacia dónde se mueven.
  const galon = (x, y, dx, dy) => `M${n(x + dx * 3 - dy * 4)} ${n(y + dy * 3 - dx * 4)} L${n(x + dx * 7)} ${n(y + dy * 7)} L${n(x + dx * 3 + dy * 4)} ${n(y + dy * 3 + dx * 4)}`;
  const ficha = (x, y, dirs, r = 13) => `<g class="xp-tok"><circle cx="${n(x)}" cy="${n(y)}" r="${r}"/><path class="xt-ch" d="${dirs.map(([a, b]) => galon(x, y, a, b)).join(' ')}"/></g>`;
  const asa = {
    v: (x, y) => ficha(x, y, [[0, -1], [0, 1]]),
    h: (x, y) => ficha(x, y, [[-1, 0], [1, 0]]),
    xy: (x, y) => ficha(x, y, [[0, -1], [0, 1], [-1, 0], [1, 0]], 14),
    punto: (x, y) => `<g class="xp-tok"><circle cx="${n(x)}" cy="${n(y)}" r="9"/></g>`,
  };
  const halo = (x, y, r) => `<circle class="xp-halo" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
  const guia = (name, d) => { if (!d.guia) return; if (typeof GUIDES !== 'undefined') GUIDES[name] = d.guia; else XG_GUIAS[name] = d.guia; };
  const quieta = () => typeof xpStill === 'function' && xpStill();
  // La escena que vive: un reloj que corre mientras el ejercicio está en pantalla (unos 30 cuadros por segundo).
  const late = (ui, mem, pinta) => {
    if (quieta() || typeof requestAnimationFrame === 'undefined') return;
    let id = 0, t0 = 0, ult = 0;
    const paso = ts => { if (!t0) t0 = ts; if (ts - ult > 33) { ult = ts; mem.reloj = (ts - t0) / 1000; pinta(); } id = requestAnimationFrame(paso); };
    id = requestAnimationFrame(paso);
    ui.limpia(() => cancelAnimationFrame(id));
  };
  // El disparador: un círculo con ▶ dentro de la escena; se toca o se suelta encima.
  const disparo = (x, y, on) => `<g class="xt-lanza${on ? ' on' : ''}"><circle cx="${n(x)}" cy="${n(y)}" r="17"/><path d="M${n(x - 5)} ${n(y - 7.5)} L${n(x + 8)} ${n(y)} L${n(x - 5)} ${n(y + 7.5)}Z"/></g>`;

  function tacto(name, d) {
    guia(name, d);
    XG.juego(name, {
      ini: p => d.ini(p),
      listo: (s, p) => !igual(d.ini(p), s),
      ok: (s, p) => d.ok(s, p), sol: p => d.sol(p), texto: p => d.texto(p),
      figura: true, tacto: true, ensaya: true, vive: !!d.vive, manijas: p => d.asas(p), aviso: (s, p) => d.aviso(s, p), bien: (s, p) => d.bien(s, p), lee: (s, p) => d.lee?.(s, p) || '',
      vivo: (s, p) => d.vivo?.(s, p) || '', dib: (v, K, p, f, mem = {}) => d.dib(v, K, p, f, mem), alto: p => d.alto(p),
      monta(stage, p, ui) {
        const H = d.alto(p), ms = xpManijas({ alto: H, manijas: d.asas(p) }), mem = {};
        stage.innerHTML = '<div class="xg-lona xg-tacto"></div>';
        const svg = lona(stage.firstChild, H, `${d.pie || 'Figura'} Se mueve con el dedo o con las flechas${ms.length > 1 ? '; espacio cambia de punto' : ''}.`);
        let v = { ...ui.s }, dedo = null, act = null, dx = 0, dy = 0, tocado = false, foco = 0, teclas = false, fa = 0;
        mem.reloj = 0;
        const pinta = (f = fa) => {
          fa = f;
          let h = d.dib(v, XPK, p, f, mem);
          if (!ui.locked) ms.forEach((m, i) => {
            const [x, y] = m.en(v, p), r = m.r || 13;
            if (!tocado) h += halo(x, y, r + 2);
            if (teclas && foco === i) h += `<circle class="xl la" cx="${n(x)}" cy="${n(y)}" r="${r + 5}"/>`;
            h += `<g class="xt-asa${act === m ? ' on' : ''}">${(m.cara || asa.punto)(x, y, v, p)}</g>`;
          });
          svg.innerHTML = h;
          if (d.vivo && !ui.locked) ui.lee(d.vivo(v, p) || '');
        };
        const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 340 / r.width, (e.clientY - r.top) * H / r.height]; };
        const pon = (m, raw) => {
          const nv = { ...v };
          m.ks.forEach((k, i) => { if (Number.isFinite(raw[i])) nv[k] = xpPaso(raw[i], m.mn[i], m.mx[i], m.ps[i]); });
          if (igual(v, nv) || (m.limita && !m.limita(nv, p))) return;
          v = nv; XS.tick((nv[m.ks[0]] - m.mn[0]) / ((m.mx[0] - m.mn[0]) || 1) * 18 - 6); xpTick(); ui.set({ ...v }); pinta();
        };
        svg.onpointerdown = e => {
          if (ui.locked || dedo != null) return;
          const [x, y] = at(e), c = ms.map((m, i) => { const q = m.en(v, p); return { i, q, d: Math.hypot(q[0] - x, q[1] - y) }; }).sort((a, b) => a.d - b.d)[0];
          if (c.d > 48) return;
          dedo = e.pointerId; foco = c.i; act = ms[c.i]; tocado = true; teclas = false;
          [dx, dy] = [c.q[0] - x, c.q[1] - y];   // se agarra desde donde se toca, sin saltos
          try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ }
          svg.classList.add('drag'); pinta();
        };
        svg.onpointermove = e => { if (e.pointerId !== dedo || ui.locked) return; const [x, y] = at(e); pon(act, arr(act.de(x + dx, y + dy, v, p))); };
        svg.onpointerup = svg.onpointercancel = e => { if (e.pointerId !== dedo) return; dedo = act = null; svg.classList.remove('drag'); if (!ui.locked) pinta(); };
        svg.onkeydown = e => {
          if (ui.locked) return;
          const k = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
          if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); foco = (foco + 1) % ms.length; teclas = true; return pinta(); }
          if (!k) return;
          e.preventDefault(); e.stopPropagation(); teclas = tocado = true;
          const m = ms[foco];
          pon(m, m.ks.map((q, i) => v[q] + m.ps[i] * (m.ks.length > 1 ? k[i] : (m.teclaH ? k[0] : k[0] + k[1] * (m.inv ? -1 : 1)))));
          pinta();
        };
        svg.style.touchAction = 'none';
        pinta(); ui.nota('');   // la instrucción la da la guía sobre el juego (d.pie queda para lectores de pantalla)
        if (d.vive) late(ui, mem, () => { if (dedo == null) pinta(); });
        const revela = fin => ui.tween(0, 1, d.ms || 1300, pinta, () => { pinta(1); ui.lee(d.lee?.(v, p) || ''); fin(); });
        return (ok, prueba) => {
          dedo = act = null; svg.classList.remove('drag'); ui.nota('');
          revela(() => {
            if (ok) { XS.merge(); return ui.nota(d.bien(v, p)); }
            XS.nope(); ui.nota(d.aviso(v, p), true);
            if (prueba) return;
            ui.espera(2600, () => {
              const a = { ...v }, b = d.sol(p);
              ui.muestra(b); ui.lee('');
              ui.tween(0, 1, 900, t => { for (const k in b) v[k] = a[k] + (b[k] - a[k]) * t; pinta(1); }, () => { v = { ...b }; pinta(1); ui.lee(d.lee?.(v, p) || ''); ui.nota(d.bien(v, p)); });
            });
          });
        };
      },
    });
  }

  function suelta(name, d) {
    guia(name, d);
    XG.juego(name, {
      ini: () => ({ n: 0, fallos: 0 }),
      listo: (s, p) => s.n >= p.tiros.length || s.fallos >= MAXF,
      ok: (s, p) => s.n >= p.tiros.length && s.fallos < MAXF,
      sol: p => ({ n: p.tiros.length, fallos: 0 }),
      tira(s, x, p) {
        if (s.n >= p.tiros.length || s.fallos >= MAXF) return s;
        return x === d.meta(p.tiros[s.n], p) ? { ...s, n: s.n + 1 } : { ...s, fallos: s.fallos + 1 };
      },
      texto: p => p.tiros.map(t => d.cuenta(t, p)).join('; '),
      suelta: true, vive: !!d.vive, asa: (t, p) => d.asa(t, p), meta: (t, p) => d.meta(t, p), dib: (t, x, K, p, f) => d.dib(t, x, K, p, f), falla: (t, x, p) => d.falla(t, x, p), alto: d.alto,
      monta(stage, p, ui) {
        const G = GAMES[name], H = d.alto;
        stage.innerHTML = '<div class="xg-pide"></div><div class="xp-dots" aria-hidden="true"></div><div class="xg-lona xg-tacto"></div>';
        const [pide, dots, box] = stage.children, svg = lona(box, H, 'Escena: arrastra y suelta, o usa las flechas y Enter');
        svg.style.overflow = 'hidden'; svg.style.touchAction = 'none';
        let x = 0, m = null, vuela = false, dedo = null, movio = false, tocado = false, off = [0, 0];
        const tiro = () => p.tiros[Math.min(ui.s.n, p.tiros.length - 1)];
        const quieto = () => ui.locked || vuela || G.listo(ui.s, p);
        const punto = () => { dots.innerHTML = p.tiros.map((_, k) => `<i class="${k < ui.s.n ? 'done' : k === ui.s.n ? 'now' : ''}"></i>`).join(''); };
        const pinta = (f = 0) => {
          const t = tiro(); let h = d.dib(t, x, XPK, p, f);
          if (!quieto() && f === 0) { const [ax, ay] = m.en(x, t, p); h += (tocado ? '' : halo(ax, ay, 15)) + `<g class="xt-asa${dedo != null ? ' on' : ''}">${(m.cara || asa.punto)(ax, ay, x, t)}</g>`; }
          svg.innerHTML = h;
        };
        const pone = () => { const t = tiro(); m = d.asa(t, p); x = m.ini; movio = false; punto(); pide.innerHTML = tex(t.q); pinta(0); };
        const mueve = raw => { const nx = xpPaso(raw, m.min, m.max, m.paso || 1); if (nx === x) return; x = nx; movio = true; XS.tick((x - m.min) / ((m.max - m.min) || 1) * 18 - 6); xpTick(); pinta(0); };
        const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 340 / r.width, (e.clientY - r.top) * H / r.height]; };
        let vez = 0;   // si la lección bloquea a mitad de un tiro, ese tiro deja de pintar
        const corre = (t, v, fin) => { let u = -1; const yo = ++vez; ui.tween(0, 1, d.ms || 1500, f => { if (yo !== vez) return; const k = Math.floor(f * 6); if (k !== u) { u = k; XS.tick(k * 2); } svg.innerHTML = d.dib(t, v, XPK, p, Math.max(0.001, f)); }, () => { if (yo !== vez) return; svg.innerHTML = d.dib(t, v, XPK, p, 1); fin(); }); };
        function lanza() {
          const t = tiro(), v = x;
          if (quieto() || v === m.ini) return;
          vuela = true; ui.nota('');
          corre(t, v, () => {
            if (ui.locked) return;
            const antes = ui.s, s = G.tira(antes, v, p), bien = s.n > antes.n;
            ui.set(s); bien ? XS.merge() : XS.nope();
            ui.lee(bien ? d.cuenta(t, p) : '');
            ui.nota(bien ? (s.n >= p.tiros.length ? 'Ya están todos. Comprueba.' : 'Justo.') : d.falla(t, v, p), !bien);
            if (!bien && s.fallos >= MAXF) ui.espera(1700, () => !ui.locked && ui.nota('Se acabaron los intentos. Comprueba para ver cómo era.', true));
            if (G.listo(s, p)) { vuela = false; return punto(); }
            ui.espera(2000, () => { vuela = false; ui.lee(''); ui.nota(bien ? 'Siguiente.' : 'Otra vez: ya no puedes fallar más.'); pone(); });
          });
        }
        svg.onpointerdown = e => {
          if (quieto() || dedo != null) return;
          const [px, py] = at(e), q = m.en(x, tiro(), p);
          if (Math.hypot(q[0] - px, q[1] - py) > 50) return;
          dedo = e.pointerId; tocado = true; off = [q[0] - px, q[1] - py];
          try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ }
          svg.classList.add('drag'); pinta(0);
        };
        svg.onpointermove = e => { if (e.pointerId !== dedo || quieto()) return; const [px, py] = at(e); mueve(m.de(px + off[0], py + off[1], tiro(), p)); };
        svg.onpointerup = e => { if (e.pointerId !== dedo) return; dedo = null; svg.classList.remove('drag'); if (movio && x !== m.ini) lanza(); else if (!quieto()) pinta(0); };
        svg.onpointercancel = e => { if (e.pointerId !== dedo) return; dedo = null; svg.classList.remove('drag'); if (!quieto()) pinta(0); };   // un gesto del sistema no lanza
        svg.onkeydown = e => {
          if (quieto()) { if (!ui.locked && /^(Arrow|Enter)/.test(e.key)) { e.preventDefault(); e.stopPropagation(); } return; }   // mientras corre el tiro, las flechas no cambian de ejercicio
          const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
          if (k) { e.preventDefault(); e.stopPropagation(); tocado = true; mueve(x + k * (m.paso || 1)); }
          else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); lanza(); }
        };
        pone(); ui.nota('');
        return ok => {
          dedo = null; vez++; ui.nota(ok ? 'Todos justos.' : 'Mira cómo era.');
          if (ok) return;
          const t = tiro(), b = d.meta(t, p);
          vuela = true; x = b;
          ui.espera(400, () => corre(t, b, () => ui.lee(d.cuenta(t, p))));
        };
      },
    });
  }

  function ensayo(name, d) {
    guia(name, d);
    const tope = p => p.intentos || d.intentos || 3;
    XG.juego(name, {
      ini: p => ({ v: d.ini(p), n: 0, hecho: false }),
      listo: (s, p) => s.hecho || s.n >= tope(p),
      ok: (s, p) => !!s.hecho && !!d.logra(s.v, p),
      sol: p => ({ v: d.sol(p), n: 1, hecho: true }), texto: p => d.texto(p),
      ensayo: true, vive: !!d.vive, manijas: p => d.asas(p), logra: (v, p) => !!d.logra(v, p), resultado: (v, p) => d.resultado(v, p),
      aviso: (v, p) => d.aviso(v, p), bien: (v, p) => d.bien(v, p), lee: (v, p) => d.lee?.(v, p) || '', intentos: tope,
      dib: (v, K, p, t, mem = {}) => d.dib(v, K, p, t, { rastros: [], reloj: 0, ...mem }), alto: p => d.alto(p),
      lanza: p => (d.lanza ? d.lanza(p) : [312, d.alto(p) - 24]),
      monta(stage, p, ui) {
        const H = d.alto(p), ms = xpManijas({ alto: H, manijas: d.asas(p) }), mem = { rastros: [], reloj: 0 };
        stage.innerHTML = '<div class="xg-lona xg-tacto xg-ensayo"></div><div class="xp-dots xt-intentos" aria-hidden="true"></div>';
        const [box, dots] = stage.children;
        const svg = lona(box, H, `${d.pie || 'Escena'} Se mueve con el dedo o con las flechas${ms.length > 1 ? '; espacio cambia de punto' : ''}. Enter la pone a correr.`);
        const L = d.lanza ? d.lanza(p) : [312, H - 24];
        let s = { ...ui.s, v: { ...ui.s.v } }, v = s.v, dedo = null, act = null, dx = 0, dy = 0, tocado = false, foco = 0, teclas = false, corriendo = false, enLanza = false, ta = 0;
        const quieto = () => ui.locked || corriendo || s.hecho || s.n >= tope(p);
        const punto = () => { dots.innerHTML = Array.from({ length: tope(p) }, (_, k) => `<i class="${k < s.n ? 'gast' : s.hecho && k === s.n ? 'done' : ''}"></i>`).join(''); };
        const pinta = (t = ta) => {
          ta = t;
          let h = d.dib(v, XPK, p, t, mem);
          if (!quieto() && t === 0) {
            ms.forEach((m, i) => {
              const [x, y] = m.en(v, p), r = m.r || 13;
              if (!tocado) h += halo(x, y, r + 2);
              if (teclas && foco === i) h += `<circle class="xl la" cx="${n(x)}" cy="${n(y)}" r="${r + 5}"/>`;
              h += `<g class="xt-asa${act === m ? ' on' : ''}">${(m.cara || asa.punto)(x, y, v, p)}</g>`;
            });
            h += disparo(L[0], L[1], enLanza);
          }
          svg.innerHTML = h;
        };
        const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 340 / r.width, (e.clientY - r.top) * H / r.height]; };
        const pon = (m, raw) => {
          const nv = { ...v };
          m.ks.forEach((k, i) => { if (Number.isFinite(raw[i])) nv[k] = xpPaso(raw[i], m.mn[i], m.mx[i], m.ps[i]); });
          if (igual(v, nv) || (m.limita && !m.limita(nv, p))) return;
          v = nv; s = { ...s, v }; XS.tick((nv[m.ks[0]] - m.mn[0]) / ((m.mx[0] - m.mn[0]) || 1) * 18 - 6); xpTick(); ui.set(s); pinta(0);
        };
        const corre = (vv, fin) => { let u = -1; ui.tween(0, 1, d.ms || 1600, t => { const k = Math.floor(t * 8); if (k !== u) { u = k; XS.tick(k * 2); } pinta(Math.max(0.001, t)); }, () => { pinta(1); fin(); }); };
        function lanza() {
          if (quieto()) return;
          const ult = mem.rastros[mem.rastros.length - 1];
          if (ult && igual(ult.v, v)) return ui.nota('Así ya lo probaste: cambia algo antes de lanzar otra vez.', true);
          corriendo = true; enLanza = false; ui.nota(''); ui.lee('');
          const vv = { ...v };
          corre(vv, () => {
            corriendo = false;
            if (ui.locked) return;
            const logro = !!d.logra(vv, p);
            s = logro ? { v: vv, n: s.n, hecho: true } : { v: vv, n: s.n + 1, hecho: false };
            ui.set(s); punto();
            ui.lee(d.lee?.(vv, p) || '');
            if (logro) { XS.merge(); ui.nota(`${d.resultado(vv, p)} Ahora comprueba.`); return pinta(1); }
            XS.nope();
            const quedan = tope(p) - s.n;
            ui.nota(`${d.resultado(vv, p)} ${quedan > 0 ? (quedan === 1 ? 'Te queda un intento.' : `Te quedan ${quedan} intentos.`) : 'Se acabaron los intentos: comprueba para ver cómo era.'}`, true);
            ui.espera(quedan > 0 ? 1500 : 400, () => { mem.rastros = [...mem.rastros, { v: vv, logro }]; if (!ui.locked) pinta(quedan > 0 ? 0 : 1); });
          });
        }
        svg.onpointerdown = e => {
          if (quieto() || dedo != null) return;
          const [x, y] = at(e);
          if (Math.hypot(L[0] - x, L[1] - y) <= 26) { dedo = e.pointerId; enLanza = true; try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ } return pinta(0); }
          const c = ms.map((m, i) => { const q = m.en(v, p); return { i, q, d: Math.hypot(q[0] - x, q[1] - y) }; }).sort((a, b) => a.d - b.d)[0];
          if (!c || c.d > 48) return;
          dedo = e.pointerId; foco = c.i; act = ms[c.i]; tocado = true; teclas = false;
          [dx, dy] = [c.q[0] - x, c.q[1] - y];
          try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ }
          svg.classList.add('drag'); pinta(0);
        };
        svg.onpointermove = e => { if (e.pointerId !== dedo || quieto() || !act) return; const [x, y] = at(e); pon(act, arr(act.de(x + dx, y + dy, v, p))); };
        svg.onpointerup = e => {
          if (e.pointerId !== dedo) return;
          const [x, y] = at(e), dispara = enLanza && Math.hypot(L[0] - x, L[1] - y) <= 30;
          dedo = act = null; enLanza = false; svg.classList.remove('drag');
          if (dispara) return lanza();
          if (!quieto()) pinta(0);
        };
        svg.onpointercancel = e => { if (e.pointerId !== dedo) return; dedo = act = null; enLanza = false; svg.classList.remove('drag'); if (!quieto()) pinta(0); };
        svg.onkeydown = e => {
          if (quieto()) { if (!ui.locked && /^(Arrow|Enter)/.test(e.key)) { e.preventDefault(); e.stopPropagation(); } return; }
          if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); return lanza(); }
          const k = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
          if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); foco = (foco + 1) % ms.length; teclas = true; return pinta(0); }
          if (!k) return;
          e.preventDefault(); e.stopPropagation(); teclas = tocado = true;
          const m = ms[foco];
          pon(m, m.ks.map((q, i) => v[q] + m.ps[i] * (m.ks.length > 1 ? k[i] : (m.teclaH ? k[0] : k[0] + k[1] * (m.inv ? -1 : 1)))));
          pinta(0);
        };
        svg.style.touchAction = 'none';
        punto(); pinta(0); ui.nota('');
        if (d.vive) late(ui, mem, () => { if (dedo == null && !corriendo) pinta(); });
        return ok => {
          dedo = act = null; svg.classList.remove('drag');
          if (ok) { pinta(1); return ui.nota(d.bien(v, p)); }
          ui.nota(d.aviso(v, p), true);
          ui.espera(2200, () => {
            const a = { ...v }, b = d.sol(p);
            ui.muestra({ v: b, n: s.n, hecho: true }); ui.lee('');
            ui.tween(0, 1, 800, t => { for (const k in b) v[k] = a[k] + (b[k] - a[k]) * t; pinta(0); }, () => {
              v = { ...b }; corre(v, () => { ui.lee(d.lee?.(v, p) || ''); ui.nota(d.bien(v, p)); });
            });
          });
        };
      },
    });
  }

  return { tacto, suelta, ensayo, asa };
})());
;
//#archivo js/games/geo-escena-1.js
// Ejercicios de «Ángulos y paralelas» (pu-ge-1) con la escena de la explicación. Armazones en js/games/figura-kit.js.
(() => {
  const gr = n => `${Math.round(n)}°`, rad = g => g * Math.PI / 180;

  // Un rayo parte la media vuelta: un ángulo debe ser k veces el otro.  v { a }
  const O = [170, 160];
  XG.figura('vecinos-razon', {
    ini: () => ({ a: 90 }),
    manijas: () => [{ k: 'a', min: 12, max: 168, paso: 3, inv: true, en: v => XPK.at(...O, 120, v.a), de: (x, y) => (y > O[1] ? (x < O[0] ? 180 : 0) : Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI) }],
    ok: (v, p) => v.a === p.k * (180 - v.a),
    sol: p => ({ a: 180 * p.k / (p.k + 1) }),
    texto: p => `$${p.k + 1}x = 180^\\circ$: miden $${180 / (p.k + 1)}^\\circ$ y $${180 * p.k / (p.k + 1)}^\\circ$`,
    alto: () => 190,
    dib(v, K, p, f) {
      const R = K.at(...O, 120, v.a), D = [305, O[1]], I = [35, O[1]], o = 180 - v.a, M = K.at(O[0], O[1] + 5, 54, v.a + o / 2);
      let cortes = '';
      for (let g = o, n = 1; f && g * n < v.a - 0.5 && n < 9; n++) cortes += K.l(...O, ...K.at(...O, 70, v.a - g * n), 'lg d');
      return K.ang(O, D, R, 44, gr(v.a), 'fa', 'ta') + K.ang(O, R, I, 36, '', 'fg') + K.f(f, cortes) + K.t(...M, f > 0.5 ? gr(o) : '?', 'tg') + K.l(...I, ...D) + K.l(...O, ...R, 'la gr') + K.c(...O, 4, 'fk');
    },
    lee: v => `$${Math.round(v.a)}^\\circ + ${180 - Math.round(v.a)}^\\circ = 180^\\circ$`,
    aviso: (v, p) => (v.a === 180 - 180 / p.k ? `Son ${p.k + 1} partes: ${p.k} de uno y una del otro.` : v.a > p.k * (180 - v.a) ? `Es más de ${p.k} veces el dorado.` : `No llega a ${p.k} veces el dorado.`),
    bien: (v, p) => `Son ${p.k + 1} partes iguales: ${p.k} de un lado y una del otro.`,
  });

  // Complementario, suplementario y opuesto por el vértice del mismo ángulo.
  XG.rotula('tres-parientes', {
    slots: () => [{ x: 130, y: 42, w: 58, h: 38 }, { x: 130, y: 112, w: 58, h: 38 }, { x: 130, y: 182, w: 58, h: 38 }],
    fichas: p => p.fichas, metas: p => [90 - p.a, 180 - p.a, p.a].map(gr),
    texto: p => `complementario $${90 - p.a}^\\circ$, suplementario $${180 - p.a}^\\circ$, opuesto $${p.a}^\\circ$`,
    alto: () => 214,
    fondo(K, p) {
      const a = p.a, e = (y, t) => K.t(6, y + 5, t, 's', 'start'), V = [215, 70], W = [246, 138], C = [246, 188], P = (c, r, g) => K.at(...c, r, g), dato = c => K.t(...P([c[0], c[1] + 5], 58, a / 2), gr(a), 's ta');
      return e(42, 'complementario') + e(112, 'suplementario') + e(182, 'opuesto')
        + K.ang(V, P(V, 50, 0), P(V, 50, a), 36, '', 'fa') + K.ang(V, P(V, 50, a), P(V, 50, 90), 24, '', 'fg') + K.l(...V, ...P(V, 100, 0)) + K.l(...V, ...P(V, 58, 90)) + K.l(...V, ...P(V, 80, a), 'la') + dato(V)
        + K.ang(W, P(W, 50, 0), P(W, 50, a), 36, '', 'fa') + K.ang(W, P(W, 50, a), P(W, 50, 180), 20, '', 'fg') + K.l(176, W[1], 330, W[1]) + K.l(...W, ...P(W, 74, a), 'la') + dato(W)
        + K.ang(C, P(C, 50, 0), P(C, 50, a), 34, '', 'fa') + K.ang(C, P(C, 50, 180), P(C, 50, 180 + a), 34, '', 'fg') + K.l(176, C[1], 330, C[1]) + K.l(...P(C, 56, a), ...P(C, 52, 180 + a), 'la') + dato(C);
    },
    aviso(q, p) { return q[0][0] === gr(180 - p.a) ? 'Complementarios: juntos hacen la esquina recta, 90°.' : q[2][0] !== gr(p.a) ? 'Los opuestos por el vértice abren lo mismo.' : 'Mira qué completan: una esquina recta o media vuelta.'; },
    bien: () => 'Uno completa 90°, otro 180° y el opuesto es igual.',
  });

  // Dos paralelas y una transversal: con un ángulo se conocen los demás.
  const metasCruce = p => [p.a, p.a, 180 - p.a, p.a].map(gr);
  XG.rotula('cruce-ocho', {
    slots: () => [{ x: 288, y: 28, w: 58, h: 36 }, { x: 60, y: 94, w: 58, h: 36 }, { x: 270, y: 94, w: 58, h: 36 }, { x: 52, y: 192, w: 58, h: 36 }],
    fichas: p => p.fichas, metas: metasCruce,
    texto: p => `los iguales miden $${p.a}^\\circ$ y el conjugado, $${180 - p.a}^\\circ$`,
    alto: () => 218,
    fondo(K, p) {
      const t = Math.tan(rad(p.a)), Y1 = 62, Y2 = 160, X = y => 168 + (110 - y) / t, P = [X(Y1), Y1], Q = [X(Y2), Y2], up = [X(14), 14], dn = [X(208), 208], d = (W, s) => [W[0] + 100 * s, W[1]];
      return K.ang(Q, d(Q, 1), P, 28, gr(p.a), 'fa', 'ta') + K.ang(P, d(P, 1), up, 24, '', 'fg') + K.ang(P, d(P, -1), Q, 24, '', 'ff') + K.ang(P, d(P, 1), Q, 18, '', 'fo') + K.ang(Q, d(Q, -1), dn, 24, '', 'fg')
        + K.l(10, Y1, 330, Y1) + K.l(10, Y2, 330, Y2) + K.l(...up, ...dn, 'la gr')
        + K.l(258, 36, P[0] + 22, 50, 'lg d') + K.l(90, 90, P[0] - 22, 72, 'lf d') + K.l(240, 90, P[0] + 18, 72, 'lo d') + K.l(82, 188, Q[0] - 20, 172, 'lg d');
    },
    aviso(q, p) { const m = metasCruce(p); return q[2][0] === m[0] ? 'Los dos de adentro y del mismo lado no son iguales: suman 180°.' : q[1][0] !== m[1] ? 'Los alternos internos forman una Z y son iguales.' : q[3][0] !== m[3] ? 'Los opuestos por el vértice son iguales.' : 'Los de la misma esquina, en cada cruce, son iguales.'; },
    bien: () => 'Solo hay dos medidas: las iguales y la que completa 180°.',
  });

  // Conjugados internos: el de arriba mide `dif` más que el de abajo.  v { a }
  const Y1 = 64, Y2 = 156;
  XG.figura('conjugados-justos', {
    ini: () => ({ a: 90 }),
    manijas: () => [{ k: 'a', min: 40, max: 140, paso: 5, inv: true, en: v => [170 + 86 / Math.tan(rad(v.a)), 24], de: x => Math.atan2(86, x - 170) * 180 / Math.PI }],
    ok: (v, p) => 180 - v.a === v.a + p.dif,
    sol: p => ({ a: (180 - p.dif) / 2 }),
    texto: p => `$x + (x + ${p.dif}) = 180$: miden $${(180 - p.dif) / 2}^\\circ$ y $${(180 + p.dif) / 2}^\\circ$`,
    alto: () => 206, pie: 'Arrastra la punta de la transversal.',
    dib(v, K, p, f) {
      const t = Math.tan(rad(v.a)), X = y => 170 + (110 - y) / t, P = [X(Y1), Y1], Q = [X(Y2), Y2], d = W => [W[0] + 100, W[1]];
      return K.ang(P, d(P), Q, 24, f > 0.5 ? gr(180 - v.a) : '?', 'fg', 'tg') + K.ang(Q, d(Q), P, 24, gr(v.a), 'fa', 'ta') + K.l(14, Y1, 326, Y1) + K.l(14, Y2, 326, Y2) + K.l(X(24), 24, X(198), 198, 'la gr');
    },
    lee: v => `$${Math.round(v.a)}^\\circ + ${180 - Math.round(v.a)}^\\circ = 180^\\circ$`,
    aviso: (v, p) => (v.a === (180 + p.dif) / 2 ? 'Al revés: el mayor debe ser el dorado.' : `El dorado mide ${180 - v.a}° y el de abajo ${v.a}°: no se llevan ${p.dif}°.`),
    bien: (v, p) => `${180 - v.a}° es ${p.dif}° más que ${v.a}°, y juntos dan 180°.`,
  });

  // Los dos ángulos de la base: iguales, y que arriba quede el pedido.  v { a, b }
  const T = v => { const ta = Math.tan(rad(v.a)), tb = Math.tan(rad(v.b)), x = 190 * tb / (ta + tb); return [[75, 178], [265, 178], [75 + x, 178 - x * ta]]; };
  const medio = (P, Q) => [P[0] + (Q[0] - P[0]) * 0.68, P[1] + (Q[1] - P[1]) * 0.68];
  XG.figura('tercer-angulo', {
    ini: () => ({ a: 34, b: 44 }),
    manijas: () => [{ k: 'a', min: 30, max: 58, paso: 2, r: 9, en: v => medio(T(v)[0], T(v)[2]), de: (x, y) => Math.atan2(178 - y, x - 75) * 180 / Math.PI },
      { k: 'b', min: 30, max: 58, paso: 2, r: 9, en: v => medio(T(v)[1], T(v)[2]), de: (x, y) => Math.atan2(178 - y, 265 - x) * 180 / Math.PI }],
    ok: (v, p) => v.a === v.b && 180 - v.a - v.b === p.top,
    sol: p => ({ a: (180 - p.top) / 2, b: (180 - p.top) / 2 }),
    texto: p => `$180^\\circ - ${p.top}^\\circ = ${180 - p.top}^\\circ$, y la mitad es $${(180 - p.top) / 2}^\\circ$`,
    alto: () => 200, pie: 'Arrastra los dos lados para abrir los ángulos de abajo.',
    dib(v, K, p, f) {
      const [A, B, C] = T(v);
      return K.ang(A, B, C, 34, gr(v.a), 'fa', 'ta') + K.ang(B, C, A, 34, gr(v.b), 'fg', 'tg') + K.ang(C, A, B, 20, f > 0.5 ? gr(180 - v.a - v.b) : '?', 'ff', 'tf') + K.pl([A, B, C, A]);
    },
    lee: v => `$${Math.round(v.a)}^\\circ + ${Math.round(v.b)}^\\circ + ${Math.round(180 - v.a - v.b)}^\\circ = 180^\\circ$`,
    aviso: (v, p) => (180 - v.a - v.b === p.top ? 'Arriba quedó bien, pero los de abajo debían ser iguales.' : v.a !== v.b ? 'Los de abajo deben ser iguales, y los tres suman 180°.' : `Arriba quedaron ${180 - v.a - v.b}°, no ${p.top}°.`),
    bien: () => 'Lo que falta para 180° se reparte por igual entre los dos de abajo.',
  });

  // Ángulo exterior: se corre el vértice B por el piso; se lee el ángulo de arriba.  v { c }
  const AC = 108, A0 = [60, 172];
  const EX = (v, p) => [A0[0] + AC * Math.sin(rad(v.c)) / Math.sin(rad(180 - p.a - v.c)), 172];
  XG.figura('exterior-alcanza', {
    ini: () => ({ c: 30 }),
    manijas: p => [{ k: 'c', min: 20, max: 75, paso: 5, en: v => EX(v, p), de(x) { let m = 20, e = 1e9; for (let c = 20; c <= 75; c += 5) { const q = Math.abs(EX({ c }, p)[0] - x); if (q < e) { e = q; m = c; } } return m; } }],
    ok: (v, p) => v.c + p.a === p.ext,
    sol: p => ({ c: p.ext - p.a }),
    texto: p => `$${p.ext}^\\circ - ${p.a}^\\circ = ${p.ext - p.a}^\\circ$`,
    alto: () => 205, pie: 'Arrastra el vértice de la derecha por el piso.',
    dib(v, K, p, f) {
      const C = K.at(...A0, AC, p.a), B = EX(v, p);
      return K.ang(A0, B, C, 30, gr(p.a), 'fa', 'ta') + K.ang(C, A0, B, 26, gr(v.c), 'ff', 'tf') + K.ang(B, [B[0] + 60, 172], C, 24, f > 0.5 ? gr(p.a + v.c) : '?', 'fo', 'to') + K.l(A0[0], 172, Math.min(334, B[0] + 90), 172, 'lm') + K.pl([A0, B, C, A0]);
    },
    lee: (v, p) => `$${p.a}^\\circ + ${Math.round(v.c)}^\\circ = ${Math.round(p.a + v.c)}^\\circ$`,
    aviso: (v, p) => (v.c === 180 - p.ext ? 'Ese es el vecino del exterior, el de adentro.' : `El exterior quedó en ${p.a + v.c}°.`),
    bien: () => 'El exterior reúne los dos ángulos lejanos.',
  });

  // Polígono regular: cuántos lados para que cada ángulo mida lo pedido.  v { n }
  XG.figura('poligono-regular', {
    ini: () => ({ n: 4 }),
    manijas: () => [{ k: 'n', min: 3, max: 20, paso: 1, et: 'lados' }],
    ok: (v, p) => (v.n - 2) * 180 === p.ang * v.n,
    sol: p => ({ n: 360 / (180 - p.ang) }),
    texto(p) { const n = 360 / (180 - p.ang); return `$(${n} - 2) \\cdot 180^\\circ \\div ${n} = ${p.ang}^\\circ$`; },
    alto: () => 246, pie: 'Arrastra el número de lados.',
    dib(v, K, p, f) {
      const n = Math.round(v.n), P = Array.from({ length: n }, (_, i) => K.at(170, 92, 80, 90 + i * 360 / n));
      let h = '';
      for (let i = 1; i < n - 1; i++) h += K.f(f * (n - 2) - i + 1, K.p([P[0], P[i], P[i + 1]], ['fa', 'fg', 'ff', 'fo'][i % 4]));
      return h + K.p(P, 'fn') + K.t(8, 18, `${n} lados`, 'tm', 'start') + K.f(f * 2 - 1, K.t(332, 18, `${n - 2} ${n === 3 ? 'triángulo' : 'triángulos'}`, 'ta', 'end'));
    },
    lee: v => { const n = Math.round(v.n), a = (n - 2) * 180 / n; return `$${(n - 2) * 180}^\\circ \\div ${n} ${Number.isInteger(a) ? '=' : '\\approx'} ${Math.round(a * 10) / 10}^\\circ$`; },
    aviso: (v, p) => ((v.n - 2) * 180 < p.ang * v.n ? 'Cada ángulo quedó más cerrado: con más lados se abren.' : 'Cada ángulo quedó más abierto: tiene demasiados lados.'),
    bien: v => `${v.n - 2} triángulos, repartidos entre ${v.n} ángulos iguales.`,
  });

  // En movimiento: el rayo del faro sale con el ángulo que se le da (de 5 en 5).
  XG.tiros('lanza-angulo', {
    perilla: () => ({ et: 'Ángulo', min: 0, max: 36, cara: v => v * 5, lee: v => `${v * 5}°` }),
    meta: t => t.r / 5, alto: 178, ms: 1500,
    dib(t, v, K, p, f) {
      const C = [170, 156];
      let h = K.arc(...C, 128, 0, 180, 'lm');
      for (let g = 0; g <= 180; g += 15) h += K.l(...K.at(...C, g % 45 ? 124 : 119, g), ...K.at(...C, 128, g), 'lm');
      h += K.l(24, 156, 316, 156);
      if (v != null) {
        const a = v * 5 * Math.min(1, f * 1.5), u = Math.max(0, f * 3 - 2);
        h += K.sec(...C, 34, 0, a, 'fa') + K.l(...C, ...K.at(...C, 40 + 88 * u, a), 'la gr') + K.f(f * 3 - 2, (v * 5 === t.r ? K.c(...K.at(...C, 138, t.r), 6, 'fo') : '') + K.t(...K.at(170, 161, 60, Math.max(16, Math.min(164, v * 2.5))), `${v * 5}°`, 'ta'));
      }
      return h + K.c(...C, 6, 'fk');
    },
    falla: (t, v) => (t.e?.[v * 5] || (v * 5 > t.r ? 'Abrió demasiado.' : 'Le faltó abrir.')),
    cuenta: t => `$${t.c} = ${t.r}^\\circ$`, pie: 'Estira el ángulo y suelta: sale el rayo.',
  });
})();
;
//#archivo js/games/geo-escena-2.js
// Ejercicios de «Triángulos y Pitágoras» (pu-ge-2) con la escena de la explicación. Armazones en js/games/figura-kit.js.
(() => {
  const N = x => String(Math.round(x * 100) / 100);
  // Catetos sobre cuadrícula: el cuadrado de la hipotenusa debe valer c2, con los dos catetos mayores que `mas`.  v { a, b }
  const U = 7.4, OX = 100, OY = 150, P = (x, y) => [OX + x * U, OY - y * U];
  const cuadrado = p => { for (let a = p.mas + 1; a < 11; a++) for (let b = a; b < 11; b++) if (a * a + b * b === p.c2) return { a, b }; return null; };
  XG.figura('cuadrado-catetos', {
    ini: () => ({ a: 4, b: 4 }),
    manijas: () => [{ k: 'a', min: 1, max: 10, paso: 1, r: 9, en: v => P(0, v.a), de: (x, y) => (OY - y) / U }, { k: 'b', min: 1, max: 10, paso: 1, r: 9, en: v => P(v.b, 0), de: x => (x - OX) / U }],
    ok: (v, p) => v.a ** 2 + v.b ** 2 === p.c2 && Math.min(v.a, v.b) > p.mas,
    sol: cuadrado,
    texto(p) { const s = cuadrado(p); return `$${s.a}^2 + ${s.b}^2 = ${s.a ** 2} + ${s.b ** 2} = ${p.c2}$`; },
    alto: () => 245, pie: 'Arrastra las puntas de los dos catetos.',
    dib(v, K, p, f) {
      const { a, b } = v, A = Math.round(a), B = Math.round(b), ent = a === A && b === B;
      const rej = (x0, y0, n) => { let h = ''; for (let i = 1; i < n; i++) h += K.l(...P(x0 + i, y0), ...P(x0 + i, y0 + n), 'lr') + K.l(...P(x0, y0 + i), ...P(x0 + n, y0 + i), 'lr'); return h; };
      return K.p([P(0, 0), P(b, 0), P(b, -b), P(0, -b)], 'fa') + K.p([P(0, 0), P(0, a), P(-a, a), P(-a, 0)], 'fg') + (ent ? rej(0, -B, B) + rej(-A, 0, A) : '')
        + K.f(f, K.p([P(b, 0), P(0, a), P(a * f, a + b * f), P(b + a * f, b * f)], 'ff')) + K.f(f * 2 - 1, K.t(...P((a + b) / 2, (a + b) / 2 - 0.7), N(a * a + b * b), 'tf'))
        + K.p([P(0, 0), P(b, 0), P(0, a)], 'fc') + K.pl([P(0, 1), P(1, 1), P(1, 0)], 'lm');
    },
    lee: v => `$${Math.round(v.a)}^2 + ${Math.round(v.b)}^2 = ${Math.round(v.a) ** 2 + Math.round(v.b) ** 2}$`,
    aviso: (v, p) => (v.a ** 2 + v.b ** 2 === p.c2 ? `Suma bien, pero un cateto no es mayor que ${p.mas}.` : v.a ** 2 + v.b ** 2 > p.c2 ? 'El cuadrado de la hipotenusa quedó más grande.' : 'El cuadrado de la hipotenusa quedó más chico.'),
    bien: () => 'Los dos cuadrados de los catetos llenan el de la hipotenusa.',
  });

  // Cable tenso de largo c con el pie a b del mástil: cuánto mide el mástil.  v { h }
  const u2 = 6.8, M0 = [130, 206];
  XG.figura('cateto-falta', {
    ini: () => ({ h: 8 }),
    manijas: () => [{ k: 'h', min: 4, max: 28, paso: 1, en: v => [M0[0], M0[1] - v.h * u2], de: (x, y) => (M0[1] - y) / u2 }],
    ok: (v, p) => v.h ** 2 + p.b ** 2 === p.c ** 2,
    sol: p => ({ h: Math.sqrt(p.c ** 2 - p.b ** 2) }),
    texto: p => `$\\sqrt{${p.c}^2 - ${p.b}^2} = \\sqrt{${p.c ** 2 - p.b ** 2}} = ${Math.sqrt(p.c ** 2 - p.b ** 2)}$`,
    alto: () => 234, pie: 'Arrastra la punta del mástil.',
    dib(v, K, p, f) {
      const E = [M0[0] + p.b * u2, M0[1]], top = [M0[0], M0[1] - v.h * u2], k = p.c / Math.hypot(v.h, p.b) * f;
      return K.l(30, M0[1], 310, M0[1], 'lm') + K.l(...M0, ...top, 'gr') + K.t(M0[0] - 14, (M0[1] + top[1]) / 2 + 5, N(v.h), 'ta', 'end') + K.cota(M0[0], 212, E[0], 212, `${p.b}`)
        + (f ? K.l(...E, E[0] + (top[0] - E[0]) * k, E[1] + (top[1] - E[1]) * k, 'lf gr') : K.l(232, 60, 310, 60, 'lf gr')) + K.t(271, 46, `cable: ${p.c}`, 'tf') + K.c(...E, 4, 'fk') + K.pl([[M0[0], M0[1] - 10], [M0[0] + 10, M0[1] - 10], [M0[0] + 10, M0[1]]], 'lm');
    },
    lee: (v, p) => `$${Math.round(v.h)}^2 + ${p.b}^2 = ${Math.round(v.h) ** 2 + p.b ** 2} \\qquad ${p.c}^2 = ${p.c ** 2}$`,
    aviso: (v, p) => (v.h === p.c - p.b ? 'Restaste los lados. Se restan sus cuadrados.' : v.h ** 2 + p.b ** 2 > p.c ** 2 ? 'El cable no alcanza a llegar a la punta.' : 'Sobra cable: no queda tenso.'),
    bien: () => 'El cable llega justo: su cuadrado es la suma de los otros dos.',
  });

  // Tres triángulos de la misma familia, cada uno con un lado por hallar. tri: [{ a, b }, { a, h }, …]
  const falta = t => Math.sqrt(t.h ? t.h ** 2 - t.a ** 2 : t.a ** 2 + t.b ** 2);
  XG.rotula('lados-familia', {
    slots: p => p.tri.map((t, i) => (t.h ? { x: 71 + i * 109, y: 172, w: 54, h: 36 } : { x: 88 + i * 109, y: 60, w: 50, h: 36 })),
    fichas: p => p.fichas, metas: p => p.tri.map(t => String(falta(t))),
    texto: p => p.tri.map(t => (t.h ? `$${t.h}^2 - ${t.a}^2 = ${falta(t)}^2$` : `$${t.a}^2 + ${t.b}^2 = ${falta(t)}^2$`)).join(', '),
    alto: () => 200,
    fondo: (K, p) => p.tri.map((t, i) => {
      const x = 36 + i * 109, y = 140;
      return K.p([[x, y], [x + 70, y], [x, y - 53]], ['fa', 'fg', 'ff'][i]) + K.pl([[x, y - 9], [x + 9, y - 9], [x + 9, y]], 'lm') + K.t(x - 6, y - 22, t.a, '', 'end') + (t.h ? K.t(x + 44, y - 36, t.h, '', 'start') : K.t(x + 35, y + 18, t.b) + K.l(x + 40, y - 32, x + 52, y - 58, 'lm d'));
    }).join(''),
    aviso(q, p) { const t = p.tri.find((t, i) => !t.h && q[i][0] === String(t.a + t.b)); return t ? `${t.a} + ${t.b} es ir por el borde: la hipotenusa es más corta.` : 'Todos son 3-4-5 agrandados: busca por cuánto se multiplicó cada uno.'; },
    bien: () => 'Los tres son un 3-4-5 agrandado.',
  });

  // La cinta que mide la diagonal de un cuadrado: se corta acostada y al comprobar gira 45°.  v { c }
  const u3 = 11, Q = [60, 186];
  XG.figura('diagonal-cuadrado', {
    ini: p => ({ c: p.lado }),
    manijas: p => [{ k: 'c', min: p.lado, max: 2 * p.lado, paso: 0.5, en: v => [Q[0] + v.c * u3, Q[1]], de: x => (x - Q[0]) / u3 }],
    ok: (v, p) => Math.abs(v.c - p.lado * Math.SQRT2) <= 0.25,
    sol: p => ({ c: Math.round(2 * p.lado * Math.SQRT2) / 2 }),
    texto: p => `$${p.lado}\\sqrt{2} \\approx ${Math.round(p.lado * Math.SQRT2 * 10) / 10}$`,
    alto: () => 216, pie: 'Arrastra la punta de la cinta.',
    dib(v, K, p, f) {
      const S = p.lado * u3;
      return K.r(Q[0], Q[1] - S, S, S, 'fc') + K.t(Q[0] - 10, Q[1] - S / 2 + 5, p.lado, 'tm', 'end') + K.l(...Q, ...K.at(...Q, v.c * u3, 45 * f), 'lf gr') + K.c(Q[0] + S, Q[1] - S, 5, f < 1 ? 'fM' : Math.abs(v.c - p.lado * Math.SQRT2) <= 0.25 ? 'fo' : 'ff') + K.t(Q[0] + 10, Q[1] + 24, `cinta: ${N(v.c)}`, 'tf', 'start');
    },
    lee: (v, p) => `$${p.lado}^2 + ${p.lado}^2 = ${2 * p.lado ** 2} \\qquad ${N(v.c)}^2 = ${N(v.c * v.c)}$`,
    aviso: (v, p) => (v.c === 2 * p.lado ? 'Eso es ir por dos lados del borde.' : v.c > p.lado * Math.SQRT2 ? 'La cinta se pasa de la esquina.' : 'La cinta no llega a la esquina.'),
    bien: () => 'La diagonal es el lado por raíz de 2, casi una vez y media.',
  });

  // Medio triángulo equilátero: lado, mitad de la base y altura.
  const eqMetas = p => [`${p.per / 3}`, `${p.per / 6}`, `${p.per / 6}√3`];
  XG.rotula('equilatero-partes', {
    slots: () => [{ x: 64, y: 92, w: 62, h: 36 }, { x: 130, y: 206, w: 62, h: 36 }, { x: 282, y: 128, w: 62, h: 36 }],
    fichas: p => p.fichas, metas: eqMetas,
    texto: p => `lado $${p.per / 3}$, media base $${p.per / 6}$ y altura $${p.per / 6}\\sqrt3$`,
    alto: () => 230,
    fondo(K, p) {
      const A = [90, 178], B = [250, 178], C = [170, 39.4], M = [170, 178];
      return K.p([A, B, C], 'fc') + K.p([A, M, C], 'fa') + K.l(...C, ...M, 'lf gr') + K.ang(A, M, C, 26, '60°', 'fg', 's') + K.pl([[170, 168], [160, 168], [160, 178]], 'lm') + K.l(174, 124, 248, 128, 'lf d') + K.t(170, 22, `perímetro del triángulo grande: ${p.per}`, 's tm');
    },
    aviso(q, p) { const m = eqMetas(p); return q[0][0] !== m[0] ? 'Los tres lados son iguales: reparte el perímetro entre tres.' : q[1][0] !== m[1] ? 'La altura cae en la mitad de la base.' : 'Con 30°, 60° y 90° los lados son x, x√3 y 2x.'; },
    bien: () => 'Medio equilátero: x, x√3 y 2x.',
  });

  // Un punto de la cuadrícula a distancia d de A, en diagonal.  v { x, y }
  const G = 24, GP = (x, y) => [26 + x * G, 232 - y * G];
  const lejos = p => { for (let x = p.A[0] + 1; x <= 12; x++) for (let y = p.A[1] + 1; y <= 9; y++) if ((x - p.A[0]) ** 2 + (y - p.A[1]) ** 2 === p.d ** 2) return { x, y }; return null; };
  XG.figura('a-diez-pasos', {
    ini: () => ({ x: 4, y: 3 }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [12, 9], paso: [1, 1], en: v => GP(v.x, v.y), de: (x, y) => [(x - 26) / G, (232 - y) / G] }],
    ok: (v, p) => (v.x - p.A[0]) ** 2 + (v.y - p.A[1]) ** 2 === p.d ** 2 && v.x !== p.A[0] && v.y !== p.A[1],
    sol: lejos,
    texto(p) { const s = lejos(p); return `$${s.x - p.A[0]}^2 + ${s.y - p.A[1]}^2 = ${p.d}^2$`; },
    alto: () => 250, pie: 'Arrastra el punto por la cuadrícula.',
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i <= 12; i++) h += K.l(...GP(i, 0), ...GP(i, 9), 'ls');
      for (let j = 0; j <= 9; j++) h += K.l(...GP(0, j), ...GP(12, j), 'ls');
      const A = GP(...p.A), B = GP(v.x, v.y), C = GP(v.x, p.A[1]);
      if (f) {
        h += K.f(f, Array.from({ length: 31 }, (_, k) => K.at(...A, p.d * G, 3 * k)).filter(q => q[0] < 315 && q[1] > 15).map(q => K.c(...q, 2, 'fo')).join(''))
          + K.f(f, K.p([A, C, B], 'fa') + K.t((A[0] + C[0]) / 2, A[1] + 15, Math.abs(Math.round(v.x - p.A[0])), 's ta') + K.t(C[0] + (v.x > 10 ? -10 : 12), (C[1] + B[1]) / 2 + 5, Math.abs(Math.round(v.y - p.A[1])), 's ta')) + K.l(...A, A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, 'lf gr');
      }
      return h + K.c(...A, 6, 'fk') + K.t(A[0] - 10, A[1] - 8, 'A');
    },
    lee: (v, p) => { const a = Math.abs(Math.round(v.x) - p.A[0]), b = Math.abs(Math.round(v.y) - p.A[1]); return `$${a}^2 + ${b}^2 = ${a * a + b * b} \\qquad ${p.d}^2 = ${p.d ** 2}$`; },
    aviso: (v, p) => (v.x === p.A[0] || v.y === p.A[1] ? 'Debe quedar en diagonal.' : Math.abs(v.x - p.A[0]) + Math.abs(v.y - p.A[1]) === p.d ? 'Contaste el camino por la cuadrícula; en línea recta es menos.' : (v.x - p.A[0]) ** 2 + (v.y - p.A[1]) ** 2 > p.d ** 2 ? 'Quedó más lejos.' : 'Quedó más cerca.'),
    bien: () => 'La distancia es la hipotenusa del triángulo de la cuadrícula.',
  });

  // Dos triángulos que comparten la altura: del primero sale la altura y con ella el segundo cable.  v { c }
  const u4 = 6, F = [132, 186], alt = p => Math.sqrt(p.c1 ** 2 - p.b1 ** 2);
  XG.figura('dos-pasos', {
    ini: () => ({ c: 12 }),
    manijas: p => [{ k: 'c', min: 8, max: 40, paso: 1, inv: true, en: v => [F[0] + p.b2 * u4 - v.c * u4, F[1]], de: x => (F[0] + p.b2 * u4 - x) / u4 }],
    ok: (v, p) => v.c ** 2 === alt(p) ** 2 + p.b2 ** 2,
    sol: p => ({ c: Math.hypot(alt(p), p.b2) }),
    texto: p => `altura $\\sqrt{${p.c1}^2 - ${p.b1}^2} = ${alt(p)}$ y cable $\\sqrt{${alt(p)}^2 + ${p.b2}^2} = ${Math.hypot(alt(p), p.b2)}$`,
    alto: () => 222, pie: 'Arrastra la punta del cable que está en el suelo.',
    dib(v, K, p, f) {
      const h = alt(p), top = [F[0], F[1] - h * u4], B = [F[0] + p.b2 * u4, F[1]], g = Math.atan2(h, p.b2) * 180 / Math.PI;
      return K.l(6, F[1], 330, F[1], 'lm') + K.l(...F, ...top, 'gr') + K.l(F[0] - p.b1 * u4, F[1], ...top, 'la gr') + K.t(F[0] - p.b1 * u4 / 2 - 14, F[1] - h * u4 / 2, p.c1, 'ta', 'end') + K.cota(F[0] - p.b1 * u4, 196, F[0], 196, p.b1) + K.cota(F[0], 196, B[0], 196, p.b2)
        + K.l(...B, ...K.at(...B, v.c * u4, 180 - g * f), 'lf gr') + K.t(B[0] + 30, 60, `cable: ${N(v.c)}`, 'tf', 'end') + K.f(f, K.t(F[0] + 8, F[1] - h * u4 / 2 + 22, h, 'tm', 'start')) + K.c(...top, 5, f < 1 ? 'fM' : Math.abs(v.c - Math.hypot(h, p.b2)) < 0.1 ? 'fo' : 'ff');
    },
    lee: (v, p) => `$${alt(p)}^2 + ${p.b2}^2 = ${alt(p) ** 2 + p.b2 ** 2} \\qquad ${Math.round(v.c)}^2 = ${Math.round(v.c) ** 2}$`,
    aviso: (v, p) => (v.c === alt(p) + p.b2 ? 'Sumaste los lados; se suman los cuadrados.' : v.c === p.c1 ? 'Ese es el otro cable: este tiene el pie más lejos.' : v.c > Math.hypot(alt(p), p.b2) ? 'Sobra cable.' : 'El cable no llega a la punta.'),
    bien: () => 'Primero la altura, que comparten los dos; después el otro cable.',
  });

  // En movimiento: una cuerda sale y debe medir justo el lado que falta. tiro: { a, b, r } (hipotenusa) o { h, b, r } (cateto)
  XG.tiros('lanza-cuerda', {
    perilla: () => ({ et: 'Cuerda', min: 0, max: 50, lee: v => `${v} m` }),
    meta: t => t.r, alto: 196, ms: 1500,
    dib(t, v, K, p, f) {
      const hip = t.a != null, a = hip ? t.a : t.r, b = t.b, u = Math.min(128 / a, 190 / b), A = [80, 168], B = [80 + b * u, 168], C = [80, 168 - a * u], [D, E] = hip ? [B, C] : [A, C], k = v == null ? 0 : v * f / t.r;
      return K.l(20, 168, 330, 168, 'lm') + K.pl([[80, 158], [90, 158], [90, 168]], 'lm') + (hip ? K.l(...A, ...C, 'gr') + K.t(68, (A[1] + C[1]) / 2 + 5, a, 'ta', 'end') : K.l(...B, ...C, 'gr') + K.t((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2 - 6, t.h, 'ta', 'start')) + K.t((A[0] + B[0]) / 2, 188, b, 'ta') + K.l(...A, ...B, 'gr')
        + (v == null ? K.l(...D, ...E, 'lm d') : K.l(...D, D[0] + (E[0] - D[0]) * k, D[1] + (E[1] - D[1]) * k, 'lf gr')) + K.c(...E, 7, f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fM') + K.c(...D, 4, 'fk');
    },
    falla: (t, v) => (t.a != null ? (v === t.a + t.b ? 'Sumaste los lados; se suman los cuadrados.' : v > t.r ? 'Se pasó de largo.' : 'No llegó.') : v === t.h - t.b ? 'Restaste los lados; se restan los cuadrados.' : v > t.r ? 'Se pasó de largo.' : 'No llegó.'),
    cuenta: t => (t.a != null ? `$\\sqrt{${t.a}^2 + ${t.b}^2} = ${t.r}$` : `$\\sqrt{${t.h}^2 - ${t.b}^2} = ${t.r}$`), pie: 'Estira la cuerda y suelta: sale hacia el punto.',
  });
})();
;
//#archivo js/games/geo-escena-3.js
// Ejercicios de «Semejanza y escala» (pu-ge-3) con la escena de la explicación. Armazones en js/games/figura-kit.js.
(() => {
  const N = x => String(Math.round(x * 100) / 100), miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  const igualA = x => (Math.abs(x - Math.round(x * 100) / 100) < 1e-9 ? '=' : '\\approx');
  const cara = (K, X, Y, W, H) => `<ellipse class="xf fg" cx="${K.n(X + W / 2)}" cy="${K.n(Y + H / 2)}" rx="${K.n(W * 0.24)}" ry="${K.n(H * 0.34)}"/>`;

  // Ampliar una foto hasta un alto dado sin deformarla.  v { w, h }
  XG.figura('foto-fiel', {
    ini: p => ({ w: p.w0, h: p.h0 }),
    manijas: () => [{ k: ['w', 'h'], min: [2, 2], max: [16, 12], paso: [0.5, 0.5], en: v => [112 + v.w * 13, 188 - v.h * 13], de: (x, y) => [(x - 112) / 13, (188 - y) / 13] }],
    ok: (v, p) => v.h === p.h && v.w * p.h0 === p.w0 * v.h,
    sol: p => ({ w: p.w0 * p.h / p.h0, h: p.h }),
    texto: p => `$${p.h} \\div ${p.h0} = ${p.h / p.h0}$ y $${p.w0} \\cdot ${p.h / p.h0} = ${p.w0 * p.h / p.h0}$`,
    alto: () => 214, pie: 'Arrastra la esquina de la foto.',
    dib(v, K, p, f) {
      const u = 13, x = 112, y = 188, w = v.w * u, h = v.h * u, e = p.w0 / p.h0 * p.h * u * f;
      return K.r(10, y - p.h0 * u, p.w0 * u, p.h0 * u, 'fc') + cara(K, 10, y - p.h0 * u, p.w0 * u, p.h0 * u) + K.t(10 + p.w0 * u / 2, y + 17, p.w0, 'tm') + K.t(92, y - p.h0 * u / 2 + 5, p.h0, 'tm', 'start')
        + K.r(x, y - h, w, h, 'fa') + K.f(f, cara(K, x, y - h, w, h) + K.l(x, y, x + e, y - p.h * u * f, 'lg d')) + K.t(x + w / 2, y + 17, N(v.w), 'ta') + K.t(x + 10, y - h + 18, N(v.h), 'tf', 'start');
    },
    lee: (v, p) => `$\\tfrac{${N(v.w)}}{${p.w0}} ${igualA(v.w / p.w0)} ${N(v.w / p.w0)} \\qquad \\tfrac{${N(v.h)}}{${p.h0}} ${igualA(v.h / p.h0)} ${N(v.h / p.h0)}$`,
    aviso: (v, p) => (v.h !== p.h ? `El alto debía ser ${p.h}.` : v.w - p.w0 === v.h - p.h0 ? 'Le sumaste lo mismo a los dos lados, y eso deforma: se multiplica.' : 'Se deformó: los dos lados deben crecer las mismas veces.'),
    bien: (v, p) => `Los dos lados crecieron ${N(p.h / p.h0)} veces.`,
  });

  // Altura de un poste por su sombra: el rayo, paralelo al de la vara, sale al comprobar.  v { h }
  XG.figura('sombra-poste', {
    ini: p => ({ h: p.h0 }),
    manijas: () => [{ k: 'h', min: 1, max: 10, paso: 0.5, en: v => [124, 188 - v.h * 16], de: (x, y) => (188 - y) / 16 }],
    ok: (v, p) => v.h * p.s0 === p.s * p.h0,
    sol: p => ({ h: p.s * p.h0 / p.s0 }),
    texto: p => `$\\tfrac{${p.h0}}{${p.s0}} = \\tfrac{h}{${p.s}}$: $h = ${p.s * p.h0 / p.s0}$`,
    alto: () => 214, pie: 'Arrastra la punta del poste.',
    dib(v, K, p, f) {
      const u = 16, y = 188, x1 = 34, x2 = 124, s = v.h * p.s0 / p.h0;
      return K.l(8, y, 332, y, 'lm') + K.l(x1, y, x1, y - p.h0 * u, 'gr la') + K.l(x1, y + 4, x1 + p.s0 * u, y + 4, 'gr lm') + K.l(x1, y - p.h0 * u, x1 + p.s0 * u, y, 'lg d') + K.t(x1 - 6, y - p.h0 * u / 2 + 5, N(p.h0), 'ta', 'end') + K.t(x1 + p.s0 * u / 2, y + 20, N(p.s0), 'tm')
        + K.l(x2, y, x2, y - v.h * u, 'gr lf') + K.l(x2, y + 4, x2 + p.s * u, y + 4, 'gr lm') + K.t(x2 - 14, y - v.h * u / 2 + 5, N(v.h), 'tf', 'end') + K.t(x2 + p.s * u / 2, y + 20, p.s, 'tm')
        + (f ? K.l(x2, y - v.h * u, x2 + s * u * f, y - v.h * u * (1 - f), 'lg gr') : '');
    },
    lee: (v, p) => `$\\tfrac{${N(p.h0)}}{${N(p.s0)}} = ${N(p.h0 / p.s0)} \\qquad \\tfrac{${N(v.h)}}{${p.s}} = ${N(v.h / p.s)}$`,
    aviso: (v, p) => (v.h === p.h0 + p.s - p.s0 ? 'Sumaste lo mismo; las sombras crecen multiplicando.' : v.h * p.s0 > p.s * p.h0 ? 'Su sombra sería más larga.' : 'Su sombra sería más corta.'),
    bien: () => 'El rayo cae en la punta de la sombra: son triángulos semejantes.',
  });

  // Tales: dos transversales y tres paralelas; la tercera paralela aparece al comprobar.  v { x }
  const TC = (p, x) => { const k = 40 / p.c; return [190 + (x + p.c) * k * 0.9, 34 + (x + p.c) * k]; };
  XG.figura('tales-corte', {
    ini: () => ({ x: 4 }),
    manijas: p => [{ k: 'x', min: 1, max: 17, paso: 1, en: v => TC(p, v.x), de: (x, y) => ((y - 74) / 40 * p.c + (x - TC(p, 0)[0]) / 36 * p.c) / 2 }],
    ok: (v, p) => v.x * p.a === p.b * p.c,
    sol: p => ({ x: p.b * p.c / p.a }),
    texto: p => `$\\tfrac{${p.a}}{${p.b}} = \\tfrac{${p.c}}{x}$: $x = ${p.b * p.c / p.a}$`,
    alto: () => 226, pie: 'Arrastra el punto a lo largo de la recta de la derecha.',
    dib(v, K, p, f) {
      const y1 = 34, y2 = 74, y3 = 74 + 40 * p.b / p.a, X1 = y => 108 - (y - 34) * 0.3, Q1 = [TC(p, -p.c)[0], y1], Q2 = TC(p, 0), Q3 = TC(p, v.x);
      return K.l(X1(16), 16, X1(212), 212, 'la') + K.l(...TC(p, -p.c * 1.4), ...TC(p, 18.4), 'lm') + K.l(20, y1, 320, y1) + K.l(20, y2, 320, y2) + K.t(X1(54) - 10, 59, p.a, 'ta', 'end') + K.t(X1(118) - 10, 122, p.b, 'ta', 'end') + K.t((Q1[0] + Q2[0]) / 2 + 14, 58, p.c, 'tf', 'start') + K.t((Q2[0] + Q3[0]) / 2 + 20, (Q2[1] + Q3[1]) / 2 - 2, N(v.x), 'tf', 'start') + K.l(...Q1, ...Q3, 'lf gr')
        + K.f(f, K.c(X1(y3), y3, 5, 'fk') + K.l(X1(y3) - 40 * f, y3, X1(y3) + (320 - X1(y3)) * f, y3, 'lo gr') + K.c(...Q3, 5, 'fF'));
    },
    lee: (v, p) => `$\\tfrac{${p.b}}{${p.a}} ${igualA(p.b / p.a)} ${N(p.b / p.a)} \\qquad \\tfrac{${Math.round(v.x)}}{${p.c}} ${igualA(Math.round(v.x) / p.c)} ${N(Math.round(v.x) / p.c)}$`,
    aviso: (v, p) => (v.x === p.c + p.b - p.a ? 'Sumaste la diferencia; los segmentos guardan la misma razón.' : v.x === p.b ? 'Los dos lados no miden igual: esta recta es más inclinada.' : v.x * p.a > p.b * p.c ? 'Se pasa de la tercera paralela.' : 'No llega a la tercera paralela.'),
    bien: () => 'Las paralelas cortan segmentos proporcionales.',
  });

  // Escala de un mapa: cuántos kilómetros reales.  v { km }
  XG.figura('escala-mapa', {
    ini: () => ({ km: 0.25 }),
    manijas: () => [{ k: 'km', min: 0.25, max: 6, paso: 0.25, en: v => [34 + v.km * 45, 132], de: x => (x - 34) / 45 }],
    ok: (v, p) => v.km * 100000 === p.cm * p.den,
    sol: p => ({ km: p.cm * p.den / 100000 }),
    texto: p => `$${p.cm} \\cdot ${miles(p.den)} = ${miles(p.cm * p.den)}$ cm, que son ${p.cm * p.den / 100000} km`,
    alto: () => 184, pie: 'Arrastra el final del camino real.',
    dib(v, K, p, f) {
      let h = K.t(170, 20, `mapa 1 : ${miles(p.den).replace(/\\,/g, ' ')}`, 'tm') + K.l(80, 62, 260, 62, 'lg gr') + K.c(80, 62, 5, 'fG') + K.c(260, 62, 5, 'fG') + K.t(170, 50, `${p.cm} cm`, 's tg');
      for (let i = 0; i <= p.cm; i++) h += K.l(80 + i * 180 / p.cm, 62, 80 + i * 180 / p.cm, 70, 'lm');
      h += K.l(34, 132, 304, 132, 'lm');
      for (let i = 0; i <= 6; i++) h += K.l(34 + i * 45, 132, 34 + i * 45, 142, 'lm') + K.t(34 + i * 45, 160, i, 's tm');
      const x = 34 + p.cm * p.den / 100000 * 45;
      return h + K.t(170, 178, 'kilómetros reales', 's tm') + K.l(34, 132, 34 + v.km * 45, 132, 'la gr') + K.t(Math.max(60, 34 + v.km * 45), 112, `${N(v.km)} km`, 'ta') + K.f(f, K.l(80, 70, 34, 124, 'lg d') + K.l(260, 70, 260 + (x - 260) * f, 70 + 54 * f, 'lg d') + K.c(x, 132, 5, 'fo'));
    },
    lee: (v, p) => `$${p.cm} \\cdot ${miles(p.den)} \\text{ cm} = ${miles(p.cm * p.den)} \\text{ cm}$`,
    aviso: (v, p) => (v.km === p.cm ? 'Un centímetro del mapa no es un kilómetro.' : v.km * 100000 > p.cm * p.den ? 'Es más de lo que dice la escala. Un kilómetro son 100 000 cm.' : 'Es menos de lo que dice la escala. Un kilómetro son 100 000 cm.'),
    bien: (v, p) => `Son ${p.cm * p.den / 100} metros reales.`,
  });

  // De cuánto creció el área sale cuánto creció el lado.  v { k }
  XG.figura('papel-factor', {
    ini: () => ({ k: 1 }),
    manijas: () => [{ k: 'k', min: 1, max: 36, paso: 1, et: 'el lado se multiplica por' }],
    ok: (v, p) => v.k ** 2 === p.veces,
    sol: p => ({ k: Math.sqrt(p.veces) }),
    texto: p => `$k^2 = ${p.veces}$: $k = ${Math.sqrt(p.veces)}$`,
    alto: () => 236, pie: 'Arrastra el factor del lado.',
    dib(v, K, p, f) {
      const k = Math.max(1, Math.round(v.k)), S = 150, u = S / k, X = 150, Y = 12, n = Math.round(f * k);
      let h = K.r(50, 80, 26, 26, 'fg', 2) + K.t(63, 124, 'antes', 's tm') + K.r(X, Y, S, S, 'fc', 2);
      if (!f) return h + K.t(X + S / 2, Y + S / 2 + 8, '?', 'B tm');
      h += K.r(X, Y, u, u, 'fg', 0);
      for (let i = 1; i <= n && i < k; i++) h += K.l(X + i * u, Y, X + i * u, Y + S, 'lr') + K.l(X, Y + i * u, X + S, Y + i * u, 'lr');
      return h + K.f(f * 2 - 1, K.t(X - 12, Y + 24, k * k, 'b ta', 'end') + K.t(X - 12, Y + 42, 'veces', 's tm', 'end'));
    },
    lee: v => `$${Math.round(v.k)}^2 = ${Math.round(v.k) ** 2}$`,
    aviso: (v, p) => (v.k === p.veces ? `${p.veces} es lo que creció el área, no el lado.` : v.k === p.veces / 2 ? 'No es la mitad: el área crece a lo ancho y a lo alto.' : v.k ** 2 > p.veces ? `Con ese factor el área crece ${v.k ** 2} veces.` : `Con ese factor el área solo crece ${v.k ** 2} veces.`),
    bien: v => `${v.k} filas de ${v.k}: el área crece con el cuadrado.`,
  });

  // Maqueta: arista, cara y volumen crecen distinto.
  const crece = p => [1, 2, 3].map(e => `× ${p.k ** e}`);
  XG.rotula('tres-crecimientos', {
    slots: () => [{ x: 290, y: 36, w: 76, h: 36 }, { x: 290, y: 92, w: 76, h: 36 }, { x: 290, y: 148, w: 76, h: 36 }],
    fichas: p => p.fichas, metas: crece,
    texto: p => `$${p.k}$, $${p.k}^2 = ${p.k ** 2}$ y $${p.k}^3 = ${p.k ** 3}$`,
    alto: () => 190,
    fondo: (K, p) => K.caja([28, 176], 11, 1, 1, 1, 'fg') + K.caja([100, 178], 11, p.k, p.k, p.k, 'fa') + K.t(86, 24, `arista × ${p.k}`, 's tm') + ['cinta del borde', 'pintura', 'arena'].map((t, i) => K.t(246, 40 + 56 * i, t, 's', 'end')).join(''),
    aviso(q, p) { const m = crece(p); return q[1][0] === m[0] || q[2][0] === m[0] ? 'La pintura cubre área y la arena llena volumen: crecen más que el largo.' : q[1][0] === `× ${2 * p.k}` ? 'El factor no se duplica: se multiplica por sí mismo.' : 'Largo por k; área por k dos veces; volumen por k tres veces.'; },
    bien: () => 'Largo, área y volumen: k, k² y k³.',
  });

  // Copia semejante con el área partida por `div`.  v { w, h }
  XG.figura('achica-area', {
    ini: p => ({ w: p.w, h: p.h }),
    manijas: p => [{ k: ['w', 'h'], min: [1, 1], max: [p.w, p.h], paso: [0.5, 0.5], en: v => [80 + v.w * 22, 170 - v.h * 22], de: (x, y) => [(x - 80) / 22, (170 - y) / 22] }],
    ok: (v, p) => v.w * p.h === v.h * p.w && v.w * v.h * p.div === p.w * p.h,
    sol: p => ({ w: p.w / Math.sqrt(p.div), h: p.h / Math.sqrt(p.div) }),
    texto: p => `lados por $\\tfrac{1}{${Math.sqrt(p.div)}}$: ${p.w / Math.sqrt(p.div)} por ${p.h / Math.sqrt(p.div)}`,
    alto: () => 200, pie: 'Arrastra la esquina de la copia.',
    dib(v, K, p, f) {
      const u = 22, x = 80, y = 170;
      let h = K.r(x, y - p.h * u, p.w * u, p.h * u, 'fc d');
      if (f) for (let i = 0; i < Math.floor(p.w / v.w + 1e-9); i++) for (let j = 0; j < Math.floor(p.h / v.h + 1e-9); j++) if (i + j) h += K.f(f, K.r(x + i * v.w * u, y - (j + 1) * v.h * u, v.w * u, v.h * u, 'fg'));
      return h + K.r(x, y - v.h * u, v.w * u, v.h * u, 'fa') + K.t(x + v.w * u / 2, y - v.h * u - 8, N(v.w), 'ta') + K.t(x + v.w * u + 10, y - v.h * u / 2 + 5, N(v.h), 'ta', 'start') + K.t(x + p.w * u / 2, y + 18, p.w, 'tm') + K.t(x - 10, y - p.h * u / 2 + 5, p.h, 'tm', 'end') + K.f(f, K.l(x, y, x + p.w * u * f, y - p.h * u * f, 'lf d'));
    },
    lee: (v, p) => `$${N(v.w)} \\cdot ${N(v.h)} = ${N(v.w * v.h)} \\qquad ${p.w} \\cdot ${p.h} = ${p.w * p.h}$`,
    aviso: (v, p) => (v.w * p.h !== v.h * p.w ? 'Cambió la forma: los dos lados deben achicarse las mismas veces.' : v.w * p.div === p.w ? `Dividiste cada lado entre ${p.div}: el área quedó mucho más chica.` : `La forma es la misma, pero el área no es la parte pedida.`),
    bien: (v, p) => `Caben ${p.div} copias: cada lado se partió entre ${Math.sqrt(p.div)}.`,
  });

  // En movimiento: un dron avanza por la regla lo que se le diga.
  XG.tiros('lanza-escala', {
    perilla: () => ({ et: 'Avance', min: 0, max: 30, lee: v => `${v}` }),
    meta: t => t.r, alto: 130, ms: 1600,
    dib(t, v, K, p, f) {
      const X = n => 24 + n * 292 / 30, y = 100, n = v == null ? 0 : v * f;
      let h = K.l(14, y, 326, y);
      for (let i = 0; i <= 30; i++) h += K.l(X(i), y - (i % 5 ? 3 : 6), X(i), y + (i % 5 ? 3 : 6), 'lm') + (i % 5 ? '' : K.t(X(i), y + 22, i, 's tm'));
      return h + (v == null ? '' : K.l(X(0), y - 10, X(n), y - 10, 'la gr') + K.f(f * 4 - 3, K.t(X(v), y - 42, v, v === t.r ? 'to' : 'tf')))
        + (yy => K.c(X(n), yy, 8, 'fA') + K.l(X(n) - 15, yy - 8, X(n) + 15, yy - 8, 'gr'))(y - 18 - 44 * Math.sin(Math.PI * f));
    },
    falla: (t, v) => (t.e?.[v] || (v > t.r ? 'Se pasó de largo.' : 'Se quedó corto.')),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira el avance y suelta: sale el dron.',
  });
})();
;
//#archivo js/games/geo-escena-4.js
// Ejercicios de «Perímetros, áreas y círculos» (pu-ge-4) con la escena de la explicación. Armazones en js/games/figura-kit.js.
(() => {
  const N = x => String(Math.round(x * 100) / 100), PI = x => `${N(x) === '1' ? '' : N(x)}\\pi`;

  // Triángulo con la misma área que un rectángulo.  v { h }
  XG.figura('misma-area', {
    ini: () => ({ h: 3 }),
    manijas: p => [{ k: 'h', min: 1, max: 14, paso: 1, en: v => [190 + p.b * 5.5, 186 - v.h * 11], de: (x, y) => (186 - y) / 11 }],
    ok: (v, p) => p.b * v.h === 2 * p.w * p.H,
    sol: p => ({ h: 2 * p.w * p.H / p.b }),
    texto: p => `$\\tfrac{${p.b} \\cdot ${2 * p.w * p.H / p.b}}{2} = ${p.w * p.H}$`,
    alto: () => 214, pie: 'Arrastra el vértice de arriba.',
    dib(v, K, p, f) {
      const u = 11, y = 186, x = 190, h = v.h * u, b = p.b * u;
      return K.r(24, y - p.H * u, p.w * u, p.H * u, 'fg') + K.t(24 + p.w * u / 2, y + 17, p.w, 'tg') + K.t(18, y - p.H * u / 2 + 5, p.H, 'tg', 'end') + K.f(f, K.r(x, y - h, b, h, 'fn d')) + K.p([[x, y], [x + b, y], [x + b / 2, y - h]], 'fa') + K.l(x + b / 2, y, x + b / 2, y - h, 'lf d') + K.t(x + b / 2, y + 17, p.b, 'ta') + K.t(x + b / 2 + 8, y - h * 0.3, N(v.h), 'tf', 'start')
        + K.f(f * 2 - 1, K.t(24 + p.w * u / 2, y - p.H * u / 2 + 5, p.w * p.H, 'tg'));
    },
    lee: (v, p) => `$\\tfrac{${p.b} \\cdot ${Math.round(v.h)}}{2} = ${N(p.b * Math.round(v.h) / 2)}$`,
    aviso: (v, p) => (p.b * v.h === p.w * p.H ? 'Así la caja punteada vale lo mismo, y el triángulo es la mitad.' : p.b * v.h > 2 * p.w * p.H ? 'El triángulo quedó más grande.' : 'El triángulo quedó más chico.'),
    bien: () => 'El triángulo es la mitad de base por altura.',
  });

  // Marco articulado: los lados no cambian, la altura sí.  v { s } = cuánto se corre el lado de arriba
  const altoMarco = (v, p) => Math.sqrt(p.l ** 2 - v.s ** 2);
  XG.figura('inclina-marco', {
    ini: () => ({ s: 0 }),
    manijas: p => [{ k: 's', min: 0, max: p.l - 1, paso: 1, en: v => [34 + v.s * 14, 188 - altoMarco(v, p) * 14], de: x => (x - 34) / 14 }],
    ok: (v, p) => p.b * altoMarco(v, p) === p.area,
    sol: p => ({ s: Math.sqrt(p.l ** 2 - (p.area / p.b) ** 2) }),
    texto: p => `altura $${p.area} \\div ${p.b} = ${p.area / p.b}$, y $\\sqrt{${p.l}^2 - ${p.area / p.b}^2} = ${Math.sqrt(p.l ** 2 - (p.area / p.b) ** 2)}$`,
    alto: () => 214, pie: 'Arrastra la esquina de arriba para inclinar el marco.',
    dib(v, K, p, f) {
      const u = 14, x = 34, y = 188, H = altoMarco(v, p) * u, s = v.s * u, b = p.b * u;
      return K.p([[x, y], [x + b, y], [x + b + s, y - H], [x + s, y - H]], 'fa') + K.t(x + b / 2 + 10, y + 18, p.b, 'ta') + K.t(x + b + s / 2 + 12, y - H / 2 + 12, p.l, 'tm', 'start') + (v.s > 0.3 ? K.l(x, y - H, x + s, y - H, 'lf d') + K.l(x, y, x, y - H, 'lm d') + K.t(x + s / 2, y - H - 8, N(v.s), 's tf') : '')
        + K.f(f, K.l(x + s, y, x + s, y - H, 'lf d') + K.t(x + s + 8, y - H / 2 + 5, N(H / u), 'tf', 'start'));
    },
    lee: (v, p) => { const h = altoMarco(v, p); return `$${p.b} \\cdot ${N(h)} ${Number.isInteger(h) ? '=' : '\\approx'} ${N(p.b * h)}$`; },
    aviso: (v, p) => (p.b * altoMarco(v, p) > p.area ? 'El área quedó más grande: hay que acostarlo más.' : 'El área quedó más chica: está muy acostado.'),
    bien: () => 'Los lados son los mismos, pero el área depende de la altura.',
  });

  // Rectángulo con la misma altura y la misma área que un trapecio.  v { w }
  XG.figura('trapecio-gemelo', {
    ini: () => ({ w: 4 }),
    manijas: () => [{ k: 'w', min: 2, max: 18, paso: 1, en: v => [40 + v.w * 15, 168], de: x => (x - 40) / 15 }],
    ok: (v, p) => 2 * v.w === p.B + p.b,
    sol: p => ({ w: (p.B + p.b) / 2 }),
    texto: p => `$\\tfrac{${p.B} + ${p.b}}{2} = ${(p.B + p.b) / 2}$`,
    alto: () => 212, pie: 'Arrastra el lado derecho del rectángulo.',
    dib(v, K, p, f) {
      const u = 15, x = 40, y = 106, H = 62, o = 25, B = p.B * u, b = p.b * u, w = v.w * u;
      return K.p([[x, y], [x + B, y], [x + o + b, y - H], [x + o, y - H]], 'fg') + K.t(x + B / 2, y + 17, p.B, 'tg') + K.t(x + o + b / 2, y - H - 7, p.b, 'tg') + K.r(x, 137, w, H, 'fa') + K.t(x + w / 2, 174, N(v.w), 'ta') + K.f(f, K.r(x + o / 2 * f, 137 - (137 - (y - H)) * f, w, H, 'fn d'));
    },
    lee: (v, p) => `$\\tfrac{${p.B} + ${p.b}}{2} = ${N((p.B + p.b) / 2)} \\qquad \\text{tu base: } ${Math.round(v.w)}$`,
    aviso: (v, p) => (v.w === p.B + p.b ? 'Esa es la base del trapecio con su copia: falta la mitad.' : v.w * 2 > p.B + p.b ? 'Al rectángulo le sobra.' : 'Al rectángulo le falta.'),
    bien: () => 'El promedio de las bases: lo que sobra abajo llena lo que falta arriba.',
  });

  // Círculo de área dada.  v { r }
  XG.figura('radio-area', {
    ini: () => ({ r: 2 }),
    manijas: () => [{ k: 'r', min: 1, max: 18, paso: 1, en: v => [170 + v.r * 6, 114], de: (x, y) => Math.hypot(x - 170, y - 114) / 6 }],
    ok: (v, p) => v.r ** 2 === p.area,
    sol: p => ({ r: Math.sqrt(p.area) }),
    texto: p => `$r^2 = ${p.area}$: $r = ${Math.sqrt(p.area)}$`,
    alto: () => 228, pie: 'Arrastra el borde del círculo.',
    dib: (v, K, p, f) => K.c(170, 114, v.r * 6, 'fa') + K.l(170, 114, 170 + v.r * 6, 114, 'lf') + K.c(170, 114, 3, 'fk') + K.t(8, 20, `r = ${N(v.r)}`, 'tf', 'start') + K.f(f, K.c(170, 114, Math.sqrt(p.area) * 6, 'fn d') + K.t(332, 20, `r² = ${N(v.r * v.r)}`, 'ta', 'end')),
    lee: v => `$\\pi \\cdot ${Math.round(v.r)}^2 = ${Math.round(v.r) ** 2}\\pi$`,
    aviso: (v, p) => (2 * v.r === p.area ? `Con ese radio, ${p.area}π es el borde; el área es mucho más.` : v.r ** 2 > p.area ? 'Ocupa más de lo pedido.' : 'Ocupa menos de lo pedido.'),
    bien: () => 'El radio por el radio, por π.',
  });

  // Arco de longitud dada.  v { g }
  XG.figura('arco-justo', {
    ini: () => ({ g: 30 }),
    manijas: () => [{ k: 'g', min: 10, max: 350, paso: 10, en: v => XPK.at(170, 108, 86, v.g), de: (x, y, v) => { const g = (Math.atan2(108 - y, x - 170) * 180 / Math.PI + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 350 : 10) : g; } }],
    ok: (v, p) => v.g * p.r === 180 * p.arco,
    sol: p => ({ g: 180 * p.arco / p.r }),
    texto: p => `$\\tfrac{${p.arco}}{${2 * p.r}} \\cdot 360^\\circ = ${180 * p.arco / p.r}^\\circ$`,
    alto: () => 216, pie: 'Arrastra el punto por el borde.',
    dib: (v, K, p, f) => K.c(170, 108, 86, 'fc') + K.sec(170, 108, 86, 0, v.g, 'fa') + K.arc(170, 108, 86, 0, v.g, 'lf gr') + K.l(170, 108, 256, 108) + K.t(212, 126, `r = ${p.r}`, 's tm') + K.t(...K.at(170, 112, 38, Math.max(16, v.g / 2)), `${Math.round(v.g)}°`, 'ta') + K.f(f, K.arc(170, 108, 95, 0, Math.min(359, 180 * p.arco / p.r) * f, 'lo gr')),
    lee: (v, p) => `$\\tfrac{${Math.round(v.g)}}{360} \\cdot ${2 * p.r}\\pi = ${PI(Math.round(v.g) / 180 * p.r)}$`,
    aviso: (v, p) => (v.g === 360 * p.arco / p.r ? `Comparaste con ${p.r}π, que es medio borde; el entero es ${2 * p.r}π.` : v.g * p.r > 180 * p.arco ? 'El arco quedó más largo.' : 'El arco quedó más corto.'),
    bien: (v, p) => `${p.arco} de ${2 * p.r} partes del borde: esa misma parte de la vuelta.`,
  });

  // Borde de un rectángulo con medio círculo encima.
  const borde = p => [`${p.w / 2}π`, `${p.w + 2 * p.h}`, `${p.w + 2 * p.h} + ${p.w / 2}π`];
  XG.rotula('borde-mixto', {
    slots: () => [{ x: 278, y: 46, w: 92, h: 36 }, { x: 278, y: 112, w: 92, h: 36 }, { x: 278, y: 178, w: 92, h: 36 }],
    fichas: p => p.fichas, metas: borde,
    texto: p => `curva $${p.w / 2}\\pi$, rectos $${p.h} + ${p.w} + ${p.h} = ${p.w + 2 * p.h}$, en total $${p.w + 2 * p.h} + ${p.w / 2}\\pi$`,
    alto: () => 206,
    fondo: (K, p, f) => K.r(50, 78, 84, 100, 'fa', 0) + K.sec(92, 78, 42, 0, 180, 'fg') + K.l(51, 78, 133, 78, 'lm d') + K.f(f, K.arc(92, 78, 42, 0, 180 * f, 'lg gr') + K.pl([[50, 78], [50, 178], [134, 178], [134, 78]], 'la gr')) + K.t(92, 197, p.w, 'tm') + K.t(42, 132, p.h, 'tm', 'end') + K.t(222, 50, 'curva', 's tg', 'end') + K.t(222, 116, 'rectos', 's ta', 'end') + K.t(222, 182, 'borde', 's', 'end'),
    aviso(q, p) { return q[0][0] === `${p.w}π` ? 'Esa es la vuelta completa: solo hay medio círculo.' : q[1][0] === `${2 * p.w + 2 * p.h}` ? 'El lado que toca el medio círculo quedó adentro: no es borde.' : 'Sigue el borde con el dedo y suma solo lo que recorres.'; },
    bien: () => 'Solo cuenta lo que se recorre por fuera.',
  });

  // Rombo de área dada con una diagonal fija.  v { D }
  XG.figura('rombo-diagonales', {
    ini: () => ({ D: 4 }),
    manijas: () => [{ k: 'D', min: 2, max: 14, paso: 1, en: v => [170, 112 - v.D * 7], de: (x, y) => (112 - y) / 7 }],
    ok: (v, p) => v.D * p.d === 2 * p.area,
    sol: p => ({ D: 2 * p.area / p.d }),
    texto: p => `$\\tfrac{${p.d} \\cdot ${2 * p.area / p.d}}{2} = ${p.area}$`,
    alto: () => 226, pie: 'Arrastra la punta de arriba.',
    dib(v, K, p, f) {
      const a = p.d * 7, b = v.D * 7, C = [170, 112];
      return K.f(f, K.r(C[0] - a, C[1] - b, 2 * a, 2 * b, 'fn d', 0)) + K.p([[C[0] - a, C[1]], [C[0], C[1] - b], [C[0] + a, C[1]], [C[0], C[1] + b]], 'fa') + K.l(C[0] - a, C[1], C[0] + a, C[1], 'lg') + K.l(C[0], C[1] - b, C[0], C[1] + b, 'lf') + K.t(C[0] + a + 8, C[1] + 5, p.d, 'tg', 'start') + K.t(C[0] + 8, C[1] + b * 0.55, N(v.D), 'tf', 'start');
    },
    lee: (v, p) => `$\\tfrac{${p.d} \\cdot ${Math.round(v.D)}}{2} = ${N(p.d * Math.round(v.D) / 2)}$`,
    aviso: (v, p) => (v.D * p.d === p.area ? 'Eso vale la caja que lo rodea; el rombo es la mitad.' : v.D * p.d > 2 * p.area ? 'Quedó más grande.' : 'Quedó más chico.'),
    bien: () => 'El rombo ocupa la mitad de la caja de sus diagonales.',
  });

  // En movimiento: la rueda da las vueltas que se le pidan y debe parar en la meta. tiro: { q, d (dato), m (meta), r, c, e }
  XG.tiros('rueda-lanza', {
    perilla: () => ({ et: 'Vueltas', min: 0, max: 12, lee: v => `${v} ${v === 1 ? 'vuelta' : 'vueltas'}` }),
    meta: t => t.r, alto: 130, ms: 1900,
    dib(t, v, K, p, f) {
      const y = 106, r = 24, x0 = 44, xm = 276, x = Math.min(380, x0 + (xm - x0) * (v == null ? 0 : v / t.r * f));
      let h = K.l(10, y, 330, y) + K.l(xm, y, xm, y - 62, 'lo gr') + K.p([[xm, y - 62], [xm + 22, y - 54], [xm, y - 46]], 'fo') + K.t(xm, y + 18, t.m, 's to') + K.t(10, 20, t.d, 's tm', 'start');
      if (v != null) { h += K.l(x0, y, x, y, 'la gr'); for (let i = 1; i <= v * f + 1e-9; i++) h += K.l(x0 + (xm - x0) * i / t.r, y - 5, x0 + (xm - x0) * i / t.r, y + 5, 'lg gr'); }
      return h + K.c(x, y - r, r, 'fa') + K.l(x, y - r, ...K.at(x, y - r, r, -90 - 360 * (v || 0) * f), 'lf gr') + K.c(x, y - r, 3, 'fk');
    },
    falla: (t, v) => (t.e?.[v] || (v > t.r ? 'Se pasó de la bandera.' : 'No alcanzó a llegar.')),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira las vueltas y suelta: la rueda sale.',
  });
})();
;
//#archivo js/games/geo-escena-5.js
// Ejercicios de «Áreas sombreadas y cuadrícula» (pu-ge-5) con la escena de la explicación. Armazones en js/games/figura-kit.js.
(() => {
  const N = x => String(Math.round(x * 100) / 100);
  // Lámina con un hueco cuadrado.  v { s }
  XG.figura('marco-hueco', {
    ini: () => ({ s: 2 }),
    manijas: p => [{ k: 's', min: 1, max: Math.min(p.w, p.h), paso: 1, en: v => [170 + v.s * 10.5, 100 - v.s * 10.5], de: (x, y) => (x - 170 + 100 - y) / 21 }],
    ok: (v, p) => p.w * p.h - v.s ** 2 === p.area,
    sol: p => ({ s: Math.sqrt(p.w * p.h - p.area) }),
    texto: p => `$${p.w * p.h} - ${p.area} = ${p.w * p.h - p.area}$: lado $${Math.sqrt(p.w * p.h - p.area)}$`,
    alto: () => 214, pie: 'Arrastra la esquina del hueco.',
    dib(v, K, p, f) {
      const u = 21, x = 170 - p.w * u / 2, y = 100 - p.h * u / 2, s = v.s * u;
      let g = '';
      for (let i = 1; i < p.w; i++) g += K.l(x + i * u, y, x + i * u, y + p.h * u, 'lr');
      for (let j = 1; j < p.h; j++) g += K.l(x, y + j * u, x + p.w * u, y + j * u, 'lr');
      return K.r(x, y, p.w * u, p.h * u, 'fa') + K.f(f, g) + K.r(170 - s / 2, 100 - s / 2, s, s, 'fc') + K.t(170, 105, N(v.s), 'tf') + K.t(170, y + p.h * u + 18, p.w, 'ta') + K.t(x - 9, 105, p.h, 'ta', 'end');
    },
    lee: (v, p) => `$${p.w * p.h} - ${Math.round(v.s) ** 2} = ${p.w * p.h - Math.round(v.s) ** 2}$`,
    aviso: (v, p) => (p.w * p.h - v.s ** 2 > p.area ? 'Queda demasiada lámina: el hueco es muy chico.' : 'Queda muy poca lámina: el hueco es muy grande.'),
    bien: () => 'Lo sombreado es la grande menos el hueco.',
  });

  // Anillo.  v { r }
  XG.figura('anillo-justo', {
    ini: () => ({ r: 1 }),
    manijas: p => [{ k: 'r', min: 1, max: p.R - 1, paso: 1, en: v => [170 + v.r * 13, 106], de: (x, y) => Math.hypot(x - 170, y - 106) / 13 }],
    ok: (v, p) => p.R ** 2 - v.r ** 2 === p.area,
    sol: p => ({ r: Math.sqrt(p.R ** 2 - p.area) }),
    texto: p => `$${p.R ** 2}\\pi - ${p.area}\\pi = ${p.R ** 2 - p.area}\\pi$: radio $${Math.sqrt(p.R ** 2 - p.area)}$`,
    alto: () => 212, pie: 'Arrastra el borde del hueco.',
    dib: (v, K, p, f) => K.c(170, 106, p.R * 13, 'fa') + K.c(170, 106, v.r * 13, 'fc') + K.l(170, 106, ...K.at(170, 106, p.R * 13, 140), 'la') + K.t(...K.at(170, 111, p.R * 13 + 14, 140), p.R, 'ta') + K.l(170, 106, 170 + v.r * 13, 106, 'lf') + K.t(170 + v.r * 5, 126, N(v.r), 'tf') + K.f(f, K.c(170, 106, Math.sqrt(p.R ** 2 - p.area) * 13, 'fn d')),
    lee: (v, p) => `$${p.R ** 2}\\pi - ${Math.round(v.r) ** 2}\\pi = ${p.R ** 2 - Math.round(v.r) ** 2}\\pi$`,
    aviso: (v, p) => (p.R ** 2 - v.r ** 2 > p.area ? 'El anillo quedó con más área: el hueco es muy chico.' : 'El anillo quedó con menos área: el hueco es muy grande.'),
    bien: () => 'Se restan las áreas de los círculos, no los radios.',
  });

  // Triángulo con la base vertical sobre la cuadrícula.  v { x, y }
  const G = 26, GP = (x, y) => [34 + x * G, 200 - y * G];
  const malla = (K, w, h) => { let s = ''; for (let i = 0; i <= w; i++) s += K.l(...GP(i, 0), ...GP(i, h), 'ls'); for (let j = 0; j <= h; j++) s += K.l(...GP(0, j), ...GP(w, j), 'ls'); return s; };
  XG.figura('vertice-lejos', {
    ini: () => ({ x: 4, y: 3 }),
    manijas: () => [{ k: ['x', 'y'], min: [2, 0], max: [11, 7], paso: [1, 1], en: v => GP(v.x, v.y), de: (x, y) => [(x - 34) / G, (200 - y) / G] }],
    ok: (v, p) => p.base * (v.x - 1) === 2 * p.area,
    sol: p => ({ x: 1 + 2 * p.area / p.base, y: 3 }),
    texto: p => `$\\tfrac{${p.base} \\cdot ${2 * p.area / p.base}}{2} = ${p.area}$`,
    alto: () => 212, pie: 'Arrastra el vértice libre por la cuadrícula.',
    dib: (v, K, p, f) => malla(K, 11, 7) + K.p([GP(1, 0), GP(1, p.base), GP(v.x, v.y)], 'fa') + K.l(...GP(1, 0), ...GP(1, p.base), 'lg gr') + K.f(f, K.l(...GP(1, v.y), ...GP(1 + (v.x - 1) * f, v.y), 'lf d') + K.t(...GP((1 + v.x) / 2, v.y + (v.y > 5 ? -0.8 : 0.3)), N(v.x - 1), 'tf')),
    lee: (v, p) => `$\\tfrac{${p.base} \\cdot ${Math.round(v.x) - 1}}{2} = ${N(p.base * (Math.round(v.x) - 1) / 2)}$`,
    aviso: (v, p) => (p.base * (v.x - 1) === p.area ? 'Eso es base por altura; el triángulo vale la mitad.' : v.x * p.base === 2 * p.area ? 'La altura se cuenta desde la base, no desde el borde.' : p.base * (v.x - 1) > 2 * p.area ? 'Quedó más grande.' : 'Quedó más chico.'),
    bien: () => 'Solo cuenta cuánto se aleja el vértice de la base.',
  });

  // Triángulo torcido: caja menos las tres esquinas.
  const ESQ = p => [p.w * p.ya / 2, (p.w - p.xc) * p.h / 2, (p.h - p.ya) * p.xc / 2];
  const caja = p => { const e = ESQ(p); return [...e, p.w * p.h - e[0] - e[1] - e[2]].map(String); };
  XG.rotula('caja-torcida', {
    slots: () => [{ x: 298, y: 24, w: 64, h: 34 }, { x: 298, y: 74, w: 64, h: 34 }, { x: 298, y: 124, w: 64, h: 34 }, { x: 298, y: 174, w: 64, h: 34 }],
    fichas: p => p.fichas, metas: caja,
    texto(p) { const m = caja(p); return `$${p.w * p.h} - ${m[0]} - ${m[1]} - ${m[2]} = ${m[3]}$`; },
    alto: () => 200,
    fondo(K, p, f) {
      const u = 26, Q = (x, y) => [18 + x * u, 180 - y * u], A = [0, p.ya], B = [p.w, 0], C = [p.xc, p.h], t = (P, cls) => K.p(P.map(q => Q(...q)), cls);
      let s = '';
      for (let i = 0; i <= p.w; i++) s += K.l(...Q(i, 0), ...Q(i, p.h), 'ls');
      for (let j = 0; j <= p.h; j++) s += K.l(...Q(0, j), ...Q(p.w, j), 'ls');
      return s + K.f(0.45 + 0.55 * f, t([[0, 0], B, A], 'fg') + t([B, [p.w, p.h], C], 'ff') + t([C, [0, p.h], A], 'fo')) + t([A, B, C], 'fa') + K.t(...Q(1, 0.3), 'a', 'tg') + K.t(...Q(p.w - 1, p.h - 1.6), 'b', 'tf') + K.t(...Q(0.8, p.h - 1), 'c', 'to') + K.t(...Q(3.1, 2.6), 'T', 'ta') + ['a', 'b', 'c', 'T'].map((l, i) => K.t(252, 29 + 50 * i, l, ['tg', 'tf', 'to', 'ta'][i])).join('');
    },
    aviso(q, p) { const m = caja(p); return m.slice(0, 3).some((x, i) => q[i][0] === String(2 * x) && !m.includes(q[i][0])) ? 'Cada esquina es medio rectángulo: parte entre dos.' : q[3][0] !== m[3] && m.slice(0, 3).every((x, i) => q[i][0] === x) ? 'A la caja entera quítale las tres esquinas.' : 'Cuenta los catetos de cada esquina en la cuadrícula.'; },
    bien: () => 'La caja menos las tres esquinas.',
  });

  // Casa: rectángulo con techo triangular, área total pedida.  v { x, y }
  XG.figura('techo-justo', {
    ini: p => ({ x: 5, y: p.h + 1 }),
    manijas: p => [{ k: ['x', 'y'], min: [0, p.h + 0.5], max: [11, 7], paso: [1, 0.5], en: v => GP(v.x, v.y), de: (x, y) => [(x - 34) / G, (200 - y) / G] }],
    ok: (v, p) => p.w * p.h + p.w * (v.y - p.h) / 2 === p.area,
    sol: p => ({ x: 5, y: p.h + 2 * (p.area - p.w * p.h) / p.w }),
    texto: p => `$${p.w * p.h} + \\tfrac{${p.w} \\cdot ${2 * (p.area - p.w * p.h) / p.w}}{2} = ${p.area}$`,
    alto: () => 212, pie: 'Arrastra la punta del techo.',
    dib: (v, K, p, f) => malla(K, 11, 7) + K.p([GP(2, 0), GP(2 + p.w, 0), GP(2 + p.w, p.h), GP(2, p.h)], 'fg') + K.p([GP(2, p.h), GP(2 + p.w, p.h), GP(v.x, v.y)], 'fa') + K.f(f, K.l(...GP(v.x, p.h), ...GP(v.x, p.h + (v.y - p.h) * f), 'lf d') + K.t(...GP(2 + p.w / 2, p.h / 2 - 0.2), p.w * p.h, 'tg') + K.t(...GP((2 + 2 + p.w + v.x) / 3 - 0.4, p.h + (v.y - p.h) * 0.2), N(p.w * (v.y - p.h) / 2), 'ta')),
    lee: (v, p) => `$${p.w * p.h} + ${N(p.w * (v.y - p.h) / 2)} = ${N(p.w * p.h + p.w * (v.y - p.h) / 2)}$`,
    aviso: (v, p) => (p.w * (v.y - p.h) === p.area - p.w * p.h ? 'El techo es un triángulo: vale la mitad de base por altura.' : p.w * p.h + p.w * (v.y - p.h) / 2 > p.area ? 'Sobra área.' : 'Falta área.'),
    bien: () => 'El rectángulo más la mitad de base por altura del techo.',
  });

  // Bandera con una onda que falta a un lado y sobra al otro: qué rectángulo de la misma altura vale lo mismo.  v { w }
  XG.figura('bandera-onda', {
    ini: () => ({ w: 5 }),
    manijas: () => [{ k: 'w', min: 2, max: 18, paso: 1, en: v => [50 + v.w * 13, 168], de: x => (x - 50) / 13 }],
    ok: (v, p) => v.w === p.w,
    sol: p => ({ w: p.w }),
    texto: p => `la onda que sobra llena la que falta: $${p.w} \\cdot ${p.h} = ${p.w * p.h}$`,
    alto: () => 220, pie: 'Arrastra el lado derecho del rectángulo.',
    dib(v, K, p, f) {
      const u = 13, x = 50, y = 8, W = p.w * u, H = p.h * u, r = H / 2, d = W * (1 - f);
      return `<path class="xf fa" d="M${x} ${y} H${x + W} V${y + H} H${x} A${r} ${r} 0 0 0 ${x} ${y} Z"/><path class="xf fg" d="M${K.n(x + d)} ${y} a${r} ${r} 0 0 1 0 ${H} Z"/>` + K.cota(x, y + H + 8, x + W, y + H + 8, p.w) + K.t(x - 10, y + r + 5, p.h, 's tm', 'end')
        + K.r(x, 132, v.w * u, H, 'fc') + K.t(x + Math.max(26, v.w * u / 2 - 6), 132 + H / 2 + 5, `${N(v.w)} × ${p.h}`, 'tm');
    },
    lee: (v, p) => `$${N(v.w)} \\cdot ${p.h} = ${N(v.w * p.h)} \\qquad ${p.w} \\cdot ${p.h} = ${p.w * p.h}$`,
    aviso: (v, p) => (v.w === p.w + p.h / 2 ? 'Contaste la onda que sobra, pero del otro lado falta una igual.' : v.w === p.w - p.h / 2 ? 'Quitaste la onda que falta, pero del otro lado sobra una igual.' : v.w > p.w ? 'Tu rectángulo es más grande.' : 'Tu rectángulo es más chico.'),
    bien: () => 'La pieza que sobra llena el hueco: es un rectángulo.',
  });

  // Andén alrededor de un jardín: qué ancho da el área pedida.  v { a }
  const anden = (a, p) => (p.w + 2 * a) * (p.h + 2 * a) - p.w * p.h;
  const anchoDe = p => { for (let a = 0.5; a <= 4; a += 0.5) if (anden(a, p) === p.area) return { a }; return null; };
  XG.figura('anden-ancho', {
    ini: () => ({ a: 0.5 }),
    manijas: p => [{ k: 'a', min: 0.5, max: 4, paso: 0.5, en: v => [170 + (p.w / 2 + v.a) * 14, 100 - (p.h / 2 + v.a) * 14], de: (x, y) => ((x - 170) / 14 - p.w / 2 + (100 - y) / 14 - p.h / 2) / 2 }],
    ok: (v, p) => anden(v.a, p) === p.area,
    sol: anchoDe,
    texto(p) { const { a } = anchoDe(p); return `$${p.w + 2 * a} \\cdot ${p.h + 2 * a} - ${p.w} \\cdot ${p.h} = ${p.area}$`; },
    alto: () => 206, pie: 'Arrastra la esquina del andén.',
    dib(v, K, p, f) {
      const u = 14, w = (p.w + 2 * v.a) * u, h = (p.h + 2 * v.a) * u;
      return K.r(170 - w / 2, 100 - h / 2, w, h, 'fg') + K.r(170 - p.w * u / 2, 100 - p.h * u / 2, p.w * u, p.h * u, 'fa') + K.t(170, 105, `${p.w} × ${p.h}`, 'ta') + K.t(6, 18, `ancho: ${N(v.a)}`, 'tg', 'start') + K.f(f, K.t(170, 100 + h / 2 + 16, N(p.w + 2 * v.a), 's tg') + K.t(170 + w / 2 + 8, 105, N(p.h + 2 * v.a), 's tg', 'start'));
    },
    lee: (v, p) => `$${N(p.w + 2 * v.a)} \\cdot ${N(p.h + 2 * v.a)} - ${p.w * p.h} = ${N(anden(v.a, p))}$`,
    aviso: (v, p) => ((p.w + v.a) * (p.h + v.a) - p.w * p.h === p.area ? 'El andén crece a los dos lados: suma el ancho dos veces.' : anden(v.a, p) > p.area ? 'El andén quedó muy ancho.' : 'El andén quedó muy angosto.'),
    bien: (v, p) => `El rectángulo de afuera mide ${p.w + 2 * v.a} por ${p.h + 2 * v.a}.`,
  });

  // En movimiento: se lanza pintura, un cuadro por cuadro sombreado. tiro.f = { w, h, hueco, esq, tri }
  XG.tiros('llena-lanza', {
    perilla: () => ({ et: 'Pintura', min: 0, max: 40, lee: v => `${v} cuadros` }),
    meta: t => t.r, alto: 150, ms: 1900,
    dib(t, v, K, p, f) {
      const F = t.f, u = 13, x = 12, y = 122, W = F.w * u, H = F.h * u;
      let h = F.tri ? K.p([[x, y], [x + W, y], [x + W / 2, y - H]], 'fa') : K.r(x, y - H, W, H, 'fa', 0);
      if (F.hueco) h += K.r(x + (W - F.hueco[0] * u) / 2, F.tri ? y - F.hueco[1] * u : y - (H + F.hueco[1] * u) / 2, F.hueco[0] * u, F.hueco[1] * u, 'fc', 0) + K.t(x + W / 2, (F.tri ? y - F.hueco[1] * u / 2 : y - H / 2) + 5, F.hueco.join('×'), 's tm');
      if (F.esq) h += K.p([[x, y], [x + F.esq * u, y], [x, y - H]], 'fc') + K.p([[x + W, y - H], [x + W - F.esq * u, y - H], [x + W, y]], 'fc') + K.t(x + F.esq * u / 2, y + 16, F.esq, 's tm') + K.t(x + W / 2, y - H - 6, F.w, 's ta');
      else h += K.t(x + W / 2, y + 16, F.w, 's ta');
      h += F.tri ? K.l(x + W + 8, y, x + W + 8, y - H, 'lm') + K.t(x + W + 14, y - H / 2 + 5, F.h, 's ta', 'start') : K.t(x + W + 6, y - H / 2 + 5, F.h, 's ta', 'start');
      const c = 15, X = 180, n = v == null ? 0 : Math.floor(v * f + 1e-9);
      for (let i = 0; i < 40; i++) h += K.r(X + (i % 10) * c, 106 - Math.floor(i / 10) * c, c - 2, c - 2, i < n ? (f >= 1 && v !== t.r ? 'ff' : 'fA') : 'fc', 3);
      return h;
    },
    falla: (t, v) => (t.e?.[v] || (v > t.r ? 'Sobró pintura.' : 'Faltó pintura.')),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira la pintura justa para lo sombreado y suelta.',
  });
})();
;
//#archivo js/games/geo-escena-6.js
// Ejercicios de «Volúmenes y superficies» (pu-ge-6) con la escena de la explicación. Armazones en js/games/figura-kit.js.
(() => {
  const N = x => String(Math.round(x * 100) / 100), miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  const eli = (K, x, y, rx, cls) => `<ellipse class="xf ${cls}" cx="${x}" cy="${K.n(y)}" rx="${rx}" ry="${K.n(rx * 0.28)}"/>`;
  const cil = (K, x, y, r, h, f, cls = 'fa') => {
    const ya = y - h * f;
    return (f > 0.01 ? `<path class="xf ${cls}" d="M${x - r} ${K.n(ya)} V${y} A${r} ${K.n(r * 0.28)} 0 0 0 ${x + r} ${y} V${K.n(ya)}"/>` + eli(K, x, ya, r, cls) : '') + `<path class="xl" d="M${x - r} ${K.n(y - h)} V${y} A${r} ${K.n(r * 0.28)} 0 0 0 ${x + r} ${y} V${K.n(y - h)}"/>` + eli(K, x, y - h, r, 'fn');
  };
  const cono = (K, x, y, r, h, cls) => `<path class="xf ${cls}" d="M${x - r} ${y} A${r} ${K.n(r * 0.28)} 0 0 0 ${x + r} ${y} L${x} ${K.n(y - h)} Z"/><path class="xl lm d" d="M${x - r} ${y} A${r} ${K.n(r * 0.28)} 0 0 1 ${x + r} ${y}"/>`;

  // Capas de cubitos hasta un volumen.  v { c }
  XG.figura('capas-caja', {
    ini: () => ({ c: 1 }),
    manijas: () => [{ k: 'c', min: 0, max: 9, paso: 1, et: 'capas' }],
    ok: (v, p) => p.a * p.b * v.c === p.vol,
    sol: p => ({ c: p.vol / (p.a * p.b) }),
    texto: p => `$${p.vol} \\div (${p.a} \\cdot ${p.b}) = ${p.vol / (p.a * p.b)}$`,
    alto: () => 264, pie: 'Arrastra el número de capas.',
    dib: (v, K, p, f) => K.caja([170, 190], 13, p.a, p.b, Math.round(v.c), 'fa') + K.t(196, 200, p.a, 'tm', 'start') + K.t(144, 200, p.b, 'tm', 'end') + K.f(f, K.t(8, 20, `${p.a * p.b} por capa`, 'ta', 'start')),
    lee: (v, p) => `$${p.a} \\cdot ${p.b} \\cdot ${Math.round(v.c)} = ${p.a * p.b * Math.round(v.c)}$`,
    aviso: (v, p) => (p.a * p.b * v.c > p.vol ? 'Sobran cubitos.' : 'Faltan cubitos.'),
    bien: (v, p) => `${v.c} capas de ${p.a * p.b}.`,
  });

  // Cilindro de volumen dado.  v { h }
  XG.figura('cilindro-altura', {
    ini: () => ({ h: 2 }),
    manijas: () => [{ k: 'h', min: 1, max: 12, paso: 1, en: v => [170, 190 - v.h * 13], de: (x, y) => (190 - y) / 13 }],
    ok: (v, p) => p.r ** 2 * v.h === p.vol,
    sol: p => ({ h: p.vol / p.r ** 2 }),
    texto: p => `$\\pi \\cdot ${p.r}^2 \\cdot ${p.vol / p.r ** 2} = ${p.vol}\\pi$`,
    alto: () => 216, pie: 'Arrastra la tapa del cilindro.',
    dib: (v, K, p, f) => cil(K, 170, 190, 56, v.h * 13, f) + K.l(170, 190 - v.h * 13, 226, 190 - v.h * 13, 'lf') + K.t(236, 194 - v.h * 13, `r = ${p.r}`, 'tf', 'start') + K.t(104, 194 - v.h * 6.5, N(v.h), 'ta', 'end'),
    lee: (v, p) => `$\\pi \\cdot ${p.r}^2 \\cdot ${Math.round(v.h)} = ${p.r ** 2 * Math.round(v.h)}\\pi$`,
    aviso: (v, p) => (2 * p.r * v.h === p.vol ? 'La base es πr², no 2πr.' : p.r ** 2 * v.h > p.vol ? 'Cabe más de lo pedido.' : 'Cabe menos de lo pedido.'),
    bien: () => 'Área de la base por la altura.',
  });

  // Conos llenos que se vacían en un cilindro de igual base y altura.  v { n } nivel
  XG.figura('cono-agua', {
    ini: () => ({ n: 0 }),
    manijas: p => [{ k: 'n', min: 0, max: p.h, paso: 1, en: v => [304, 196 - v.n * 10], de: (x, y) => (196 - y) / 10 }],
    ok: (v, p) => 3 * v.n === p.conos * p.h,
    sol: p => ({ n: p.conos * p.h / 3 }),
    texto: p => `$\\tfrac{${p.conos}}{3} \\cdot ${p.h} = ${p.conos * p.h / 3}$`,
    alto: () => 222, pie: 'Arrastra la marca del nivel.',
    dib(v, K, p, f) {
      let h = '';
      for (let i = 0; i < p.conos; i++) h += K.f(1.15 - f, cono(K, 42 + i * 80, 196, 36, p.h * 10, 'fg'));
      const y = 196 - v.n * 10;
      return h + K.t(84, 24, `altura ${p.h}`, 's tm') + cil(K, 232, 196, 36, p.h * 10, p.conos / 3 * f) + K.l(196, y, 304, y, 'lf gr') + K.t(188, y + 5, N(v.n), 'tf', 'end');
    },
    lee: (v, p) => `$\\tfrac{${p.conos}}{3} \\cdot ${p.h} = ${p.conos * p.h / 3}$`,
    aviso: (v, p) => (2 * v.n === p.conos * p.h ? 'Un cono no es la mitad del cilindro: es la tercera parte.' : 3 * v.n > p.conos * p.h ? 'El agua queda más abajo.' : 'El agua queda más arriba.'),
    bien: (v, p) => `Cada cono llena un tercio: ${p.conos === 2 ? 'dos conos, dos tercios' : 'uno solo, un tercio'}.`,
  });

  // Pirámide de base cuadrada.  v { h }
  XG.figura('piramide-altura', {
    ini: () => ({ h: 3 }),
    manijas: () => [{ k: 'h', min: 1, max: 11, paso: 1, en: v => [170, 167 - v.h * 12], de: (x, y) => (167 - y) / 12 }],
    ok: (v, p) => p.a ** 2 * v.h === 3 * p.vol,
    sol: p => ({ h: 3 * p.vol / p.a ** 2 }),
    texto: p => `$\\tfrac13 \\cdot ${p.a ** 2} \\cdot ${3 * p.vol / p.a ** 2} = ${p.vol}$`,
    alto: () => 222, pie: 'Arrastra la punta de la pirámide.',
    dib(v, K, p, f) {
      const o = [170, 194], a = p.a, u = 66 / a, I = (x, y) => K.iso(o, u, x, y, 0), alza = q => [q[0], q[1] - v.h * 12], T = [170, 167 - v.h * 12];
      return K.p([I(0, 0), I(a, 0), I(a, a), I(0, a)], 'fc') + K.l(...I(a / 2, a / 2), ...T, 'lf d') + K.p([I(0, 0), I(a, 0), T], 'fa') + K.p([I(0, 0), I(0, a), T], 'fg') + K.f(f, K.p([I(0, 0), I(a, 0), I(a, a), I(0, a)].map(alza), 'fn d') + [I(0, 0), I(a, 0), I(0, a)].map(q => K.l(...q, ...alza(q), 'lm d')).join('')) + K.t(206, 208, a, 'tm', 'start') + K.t(134, 208, a, 'tm', 'end') + K.l(252, 167, 252, T[1], 'lf') + K.t(260, (167 + T[1]) / 2 + 5, N(v.h), 'tf', 'start');
    },
    lee: (v, p) => `$\\tfrac13 \\cdot ${p.a ** 2} \\cdot ${Math.round(v.h)} = ${N(p.a ** 2 * Math.round(v.h) / 3)}$`,
    aviso: (v, p) => (p.a ** 2 * v.h === p.vol ? 'Eso vale el prisma; la pirámide es la tercera parte.' : p.a ** 2 * v.h > 3 * p.vol ? 'Cabe más de lo pedido.' : 'Cabe menos de lo pedido.'),
    bien: () => 'Un tercio de base por altura.',
  });

  // Caras de una caja y su superficie total.
  const caras = p => [p.a * p.b, p.a * p.h, p.b * p.h, 2 * (p.a * p.b + p.a * p.h + p.b * p.h)].map(String);
  XG.rotula('caras-caja', {
    slots: () => [{ x: 290, y: 28, w: 78, h: 34 }, { x: 290, y: 76, w: 78, h: 34 }, { x: 290, y: 124, w: 78, h: 34 }, { x: 290, y: 172, w: 78, h: 34 }],
    fichas: p => p.fichas, metas: caras,
    texto: p => `$2 \\cdot (${caras(p).slice(0, 3).join(' + ')}) = ${caras(p)[3]}$`,
    alto: () => 200,
    fondo(K, p) {
      const o = [68, 160], I = (x, y, z) => K.iso(o, 16, x, y, z), { a, b, h } = p, mas = (q, x, y) => [q[0] + x, q[1] + y];
      return K.p([I(0, 0, 0), I(a, 0, 0), I(a, 0, h), I(0, 0, h)], 'fg') + K.p([I(0, 0, 0), I(0, b, 0), I(0, b, h), I(0, 0, h)], 'ff') + K.p([I(0, 0, h), I(a, 0, h), I(a, b, h), I(0, b, h)], 'fa') + K.t(...mas(I(a / 2, 0, 0), 6, 18), a, 'tm') + K.t(...mas(I(0, b / 2, 0), -10, 14), b, 'tm') + K.t(...mas(I(a, 0, h / 2), 8, 6), h, 'tm', 'start')
        + [['tapa', 'ta'], ['frente', 'tg'], ['costado', 'tf'], ['toda la piel', '']].map(([t, k], i) => K.t(244, 33 + 48 * i, t, `s ${k}`, 'end')).join('');
    },
    aviso(q, p) { const m = caras(p); return q[3][0] === String(m[3] / 2) ? 'Hay dos caras de cada una: falta la mitad de la piel.' : q[3][0] !== m[3] ? 'Cada cara se repite al otro lado. Suma las seis.' : 'Mira qué dos medidas tiene cada cara.'; },
    bien: () => 'Seis caras, en tres parejas iguales.',
  });

  // Cubo con la superficie dada.  v { a }
  XG.figura('cubo-arista', {
    ini: () => ({ a: 1 }),
    manijas: () => [{ k: 'a', min: 1, max: 9, paso: 1, en: v => [170, 200 - v.a * 11], de: (x, y) => (200 - y) / 11 }],
    ok: (v, p) => 6 * v.a ** 2 === p.sup,
    sol: p => ({ a: Math.sqrt(p.sup / 6) }),
    texto: p => `$${p.sup} \\div 6 = ${p.sup / 6}$ y $\\sqrt{${p.sup / 6}} = ${Math.sqrt(p.sup / 6)}$`,
    alto: () => 222, pie: 'Arrastra la esquina para cambiar la arista.',
    dib: (v, K, p, f) => K.caja([170, 200], 11, v.a, v.a, v.a, 'fa', false) + K.t(170 + v.a * 9.6 + 8, 202 - v.a * 9, N(v.a), 'ta', 'start') + K.f(f, K.t(8, 20, `cada cara: ${N(v.a * v.a)}`, 'ta', 'start') + K.t(332, 20, '6 caras', 'tm', 'end')),
    lee: v => `$6 \\cdot ${Math.round(v.a)}^2 = ${6 * Math.round(v.a) ** 2}$`,
    aviso: (v, p) => (6 * v.a === p.sup ? 'Eso es el área de una cara: falta hallar su lado.' : 6 * v.a ** 2 > p.sup ? 'La piel quedó más grande.' : 'La piel quedó más chica.'),
    bien: () => 'Seis caras cuadradas iguales.',
  });

  // Litros a metros cúbicos y nivel del agua.  v { h }
  XG.figura('litros-nivel', {
    ini: () => ({ h: 0.25 }),
    manijas: () => [{ k: 'h', min: 0.25, max: 4, paso: 0.25, et: 'altura del agua (m)', rot: v => N(v.h) }],
    ok: (v, p) => p.a * p.b * v.h * 1000 === p.litros,
    sol: p => ({ h: p.litros / 1000 / (p.a * p.b) }),
    texto: p => `$${miles(p.litros)}$ litros son $${p.litros / 1000}$ m³, y $${p.litros / 1000} \\div ${p.a * p.b} = ${p.litros / 1000 / (p.a * p.b)}$ m`,
    alto: () => 262, pie: 'Arrastra la altura del agua.',
    dib(v, K, p, f) {
      const o = [160, 180], u = 28, I = (x, y, z) => K.iso(o, u, x, y, z), z = 4, q = p.litros / 1000 / (p.a * p.b), mas = (w, x, y) => [w[0] + x, w[1] + y];
      return K.caja(o, u, p.a, p.b, v.h, 'fa', false) + K.pl([I(0, 0, 0), I(0, 0, z), I(p.a, 0, z), I(p.a, p.b, z), I(0, p.b, z), I(0, 0, z)], 'lm') + K.l(...I(p.a, 0, 0), ...I(p.a, 0, z), 'lm') + K.l(...I(0, p.b, 0), ...I(0, p.b, z), 'lm') + K.t(...mas(I(p.a / 2, 0, 0), 14, 18), `${p.a} m`, 'tm') + K.t(...mas(I(0, p.b / 2, 0), -16, 18), `${p.b} m`, 'tm') + K.f(f, K.pl([I(0, p.b, q), I(0, 0, q), I(p.a, 0, q)], 'lo gr'));
    },
    lee: (v, p) => `$${p.a} \\cdot ${p.b} \\cdot ${N(v.h)} = ${N(p.a * p.b * v.h)} \\text{ m}^3 = ${miles(Math.round(p.a * p.b * v.h * 1000))} \\text{ litros}$`,
    aviso: (v, p) => (p.a * p.b * v.h * 1000 > p.litros ? 'Con ese nivel hay más litros.' : 'Con ese nivel hay menos litros.'),
    bien: () => 'Cada metro cúbico son 1 000 litros.',
  });

  // En movimiento: se bombea agua (en π) para llenar justo un recipiente. tiro: { q, t: 'cil' | 'cono' | 'esf', rad, h, cilindro, r, c, e }
  XG.tiros('llena-tanque', {
    perilla: () => ({ et: 'Agua', min: 0, max: 40, lee: v => `${v}π` }),
    meta: t => t.r, alto: 182, ms: 1800,
    dib(t, v, K, p, f) {
      const x = 90, y = 158, k = v == null ? 0 : v / t.r * f, n = Math.min(1, k), s = 1 - Math.cbrt(1 - n);
      let h;
      if (t.t === 'cil') h = cil(K, x, y, 46, 104, n) + K.t(x - 54, y - 50, t.h, 'ta', 'end') + K.t(x, y - 126, `r = ${t.rad}`, 's tf');
      else if (t.t === 'cono') h = cono(K, x, y, 52, 106, 'fc') + (n > 0.01 ? `<path class="xf fa" d="M${x - 52} ${y} A52 14.6 0 0 0 ${x + 52} ${y} L${K.n(x + 52 * (1 - s))} ${K.n(y - 106 * s)} H${K.n(x - 52 * (1 - s))} Z"/>` : '') + K.l(x, y, x, y - 106, 'lm d') + K.t(x - 46, y - 60, t.h, 'ta', 'end') + K.t(x, y - 118, `r = ${t.rad}`, 's tf');
      else h = cil(K, x, y, 50, 100, 0) + K.c(x, y - 50, 49, 'fc') + (n > 0.01 ? K.c(x, y - 50, 49 * Math.cbrt(n), 'fa') : '') + K.t(x, y - 124, `cilindro: ${t.cilindro}π`, 's tf');
      const X = 262, H = 116, q = v == null ? 0 : v * (1 - f) / 40;
      h += K.r(X - 26, y - H, 52, H, 'fc') + K.r(X - 26, y - H * q, 52, H * q, 'fg') + K.t(X, y - H - 8, v == null ? 'bomba' : `${v}π`, 's tg');
      if (v != null && f > 0.02 && f < 0.98) h += K.l(X - 26, y - 12, x + 62, y - 12, 'lg d gr');
      if (k > 1.001) h += K.f((k - 1) * 6, [-1, 1].map(g => K.l(x + g * 58, y - 92, x + g * 66, y - 60, 'lf gr') + K.c(x + g * 68, y - 48, 4, 'fF')).join(''));
      return h;
    },
    falla: (t, v) => (t.e?.[v] || (v > t.r ? 'Se derramó.' : 'No se llenó.')),
    cuenta: t => `$${t.c} = ${t.r}\\pi$`, pie: 'Estira el agua justa y suelta la bomba.',
  });
})();
;
//#archivo js/games/orden-escena.js
// Ejercicios del mundo «Acertijos de orden y asignación» (pu-or-1 a pu-or-4) con las escenas de la explicación. Armazones en
// js/games/logica-kit.js y js/games/figura-kit.js.
(() => {
  // ------------------------------------------------------------------------------------------------ pu-or-1 · en línea
  const fila = (n, y = 46) => Array.from({ length: n }, (_, i) => { const w = Math.min(72, 330 / n - 4); return { x: 170 + (i - (n - 1) / 2) * (w + 4), y, w, h: 42, et: String(i + 1) }; });
  const linea = { slots: p => fila(p.fichas.length), alto: () => 92, fondo: (K, p) => K.t(8, 14, p.izq || 'primero', 's tm', 'start') + K.t(332, 14, p.der || 'último', 's tm', 'end') };
  XG.puestos('fila-cine', { ...linea, orden: 'de primero a último: ' });
  XG.puestos('llegada-carrera', { ...linea, orden: 'de primero a último: ' });
  XG.puestos('un-cambio', { ...linea, orden: 'de izquierda a derecha: ' });
  // Edificio: el piso 1 está abajo.
  XG.puestos('pisos-edificio', {
    orden: 'del piso 1 hacia arriba: ',
    slots: p => p.fichas.map((_, i) => ({ x: 182, y: 26 + (p.fichas.length - 1 - i) * 37, w: 110, h: 33 })),
    alto: p => p.fichas.length * 37 + 14,
    fondo(K, p) { const n = p.fichas.length; let h = K.r(110, 6, 144, n * 37 + 2, 'fc', 4); for (let i = 0; i < n; i++) h += K.t(96, 31 + (n - 1 - i) * 37, `piso ${i + 1}`, 's tm', 'end'); return h + K.l(60, n * 37 + 9, 300, n * 37 + 9); },
  });

  // Filas completas: se tocan las imposibles.  params { filas: [[…]], pistas }
  const imposible = (p, i) => p.pistas.some(x => !XG.regla(x.r, p.filas[i]));
  XG.marca('tacha-filas', {
    sitios: p => p.filas.map((_, i) => ({ x: 170, y: 22 + i * 40, w: 300, h: 34 })),
    cara: (K, p, i, on) => K.t(170, 27 + i * 40, p.filas[i].join(' · ')) + (on ? K.l(50, 22 + i * 40, 290, 22 + i * 40, 'lf') : ''),
    alto: p => p.filas.length * 40 + 6, pistas: p => p.pistas,
    sol: p => p.filas.map((_, i) => i).filter(i => imposible(p, i)),
    aviso: (on, p) => (on.some((x, i) => x && !imposible(p, i)) ? 'Tachaste una fila que cumple todas las pistas.' : 'Quedó sin tachar una fila que rompe alguna pista.'),
    bien: () => 'Cada fila tachada rompe al menos una pista.',
    texto: p => `quedan ${p.filas.filter((_, i) => !imposible(p, i)).map(f => f.join(' · ')).join(' y ')}`, pie: 'Toca las filas imposibles para tacharlas.',
  });

  // En qué puestos podría estar alguien.  params { names, quien, pistas }
  const donde = p => [...new Set(XG.perms(p.names).filter(o => p.pistas.every(x => XG.regla(x.r, o))).map(o => o.indexOf(p.quien)))].sort((a, b) => a - b);
  XG.marca('puestos-posibles', {
    sitios: p => fila(p.names.length).map(s => ({ ...s, y: 34, h: 44 })), cara: (K, p, i) => K.t(fila(p.names.length)[i].x, 40, i + 1, 'b'),
    alto: () => 66, pistas: p => p.pistas, sol: donde,
    aviso: (on, p) => (on.some((x, i) => x && !donde(p).includes(i)) ? `En uno de esos puestos, ${p.quien} rompe alguna pista.` : `${p.quien} tiene otro puesto posible.`),
    bien: p => `En esos puestos, y solo en esos, ${p.quien} cumple todo.`, texto: p => `puestos ${donde(p).map(i => i + 1).join(' y ')}`, pie: 'Toca todos los puestos posibles.',
  });

  XG.cartas('pistas-justas', { lee: o => o.join(' · '), pie: 'Son todas las filas posibles. Escoge las pistas que dejan una sola.' });

  // En movimiento: el corredor avanza hasta la casilla de su puesto.
  XG.tiros('corre-puesto', {
    perilla: (t, p) => ({ et: 'Puesto', min: 0, max: p.n, lee: v => `puesto ${v}` }), meta: t => t.r, alto: 92, ms: 1400,
    dib(t, v, K, p, f) {
      const w = 320 / p.n, X = k => 10 + (k - 0.5) * w; let h = '';
      for (let k = 1; k <= p.n; k++) h += K.r(X(k) - w / 2 + 2, 34, w - 4, 34, t.fijo?.[k] ? 'fg' : f >= 1 && k === t.r && v === t.r ? 'fo' : 'fc', 6) + K.t(X(k), 84, k, 's tm') + (t.fijo?.[k] ? K.t(X(k), 56, t.fijo[k], 's') : '');
      const x = v == null ? 0 : v * f;
      return v == null ? h : h + K.c(Math.max(12, X(x)), 51 - 22 * Math.abs(Math.sin(Math.PI * v * f)), 9, f >= 1 && v !== t.r ? 'fF' : 'fA');
    },
    falla: (t, v) => t.e?.[v] || (v > t.r ? 'Quedó muy atrás en la fila.' : 'Quedó muy adelante en la fila.'),
    cuenta: t => t.c, pie: 'Estira hasta el puesto y suelta.',
  });

  // ------------------------------------------------------------------------------------------------ pu-or-2 · en círculo
  const mesa = (n, cy = 106, r = 78, w = 62) => Array.from({ length: n }, (_, i) => { const a = (90 - i * 360 / n) * Math.PI / 180; return { x: Math.round(170 + r * 1.35 * Math.cos(a)), y: Math.round(cy - r * Math.sin(a)), w, h: 38 }; });
  const tablero = K => K.c(170, 106, 42, 'fc') + K.arc(170, 106, 28, 60, -60, 'lm') + K.ar(...K.at(170, 106, 28, -50), ...K.at(170, 106, 28, -62), 'lm');
  const redonda = { slots: p => mesa(p.fichas.length + Object.keys(p.fijas || {}).length), alto: () => 212, fondo: tablero, orden: 'en el sentido del reloj: ' };
  XG.puestos('mesa-amigos', redonda);
  XG.puestos('collar-cerrado', redonda);
  XG.puestos('cambia-mesa', redonda);

  // Cuatro mesas: se tocan las que son la misma del modelo, girada.
  const gira = (a, b) => a.some((_, k) => a.every((x, i) => b[(i + k) % b.length] === x));
  const rueda = (K, x, y, o, r) => K.c(x, y, r * 0.5, 'fc') + o.map((t, i) => { const [a, b] = K.at(x, y, r, 90 - i * 360 / o.length); return K.t(a, b + 5, t); }).join('');
  XG.marca('misma-mesa', {
    nombre: (p, i) => `mesa ${p.mesas[i].join(', ')}`,
    sitios: () => [0, 1, 2, 3].map(i => ({ x: 90 + (i % 2) * 160, y: 170 + Math.floor(i / 2) * 106, w: 146, h: 100 })),
    cara: (K, p, i) => rueda(K, 90 + (i % 2) * 160, 170 + Math.floor(i / 2) * 106, p.mesas[i], 37),
    fondo: (K, p) => K.t(170, 16, 'modelo', 's tm') + rueda(K, 170, 66, p.modelo, 38), alto: () => 332,
    sol: p => p.mesas.map((_, i) => i).filter(i => gira(p.modelo, p.mesas[i])),
    aviso: (on, p) => (on.some((x, i) => x && !gira(p.modelo, p.mesas[i])) ? 'Una de las que tocaste cambia los vecinos o el sentido.' : 'Falta una: gírala y mira que cada uno conserva sus vecinos.'),
    bien: () => 'Girar no cambia quién sigue a quién.', texto: () => 'las que conservan el mismo orden en el sentido del reloj',
  });

  // Anillo numerado.  v { k }
  const aro = (K, n, R, cy, cls) => Array.from({ length: n }, (_, i) => { const [x, y] = K.at(170, cy, R, 90 - i * 360 / n); return K.c(x, y, 14, cls(i + 1)) + K.t(x, y + 5, i + 1, 's'); }).join('');
  const llega = p => (p.de - 1 + p.pasos) % p.n + 1;
  XG.figura('vuelta-silla', {
    ini: p => ({ k: p.de }),
    manijas: p => [{ k: 'k', min: 1, max: p.n, paso: 1, r: 12, inv: false, en: v => XPK.at(170, 114, 62, 90 - (v.k - 1) * 360 / p.n), de: (x, y) => { const g = (90 - Math.atan2(114 - y, x - 170) * 180 / Math.PI + 720) % 360; return Math.round(g / 360 * p.n) % p.n + 1; } }],
    ok: (v, p) => v.k === llega(p), sol: p => ({ k: llega(p) }),
    texto: p => `$${p.de} + ${p.pasos} = ${p.de + p.pasos}$, menos las vueltas de ${p.n}: silla $${llega(p)}$`,
    alto: () => 232, ms: 2200, pie: 'Arrastra el señalador hasta la silla donde termina.',
    dib(v, K, p, f) {
      const n = p.n, c = f ? (Math.round(p.de - 1 + p.pasos * f)) % n + 1 : 0;
      return aro(K, n, 96, 114, i => (f >= 1 && i === llega(p) ? 'fo' : i === c ? 'fA' : i === p.de ? 'fg' : 'fc')) + K.l(170, 114, ...K.at(170, 114, 62, 90 - (Math.round(v.k) - 1) * 360 / n), 'la') + (f ? K.c(170, 114, 31, 'fop') + K.t(170, 116, Math.round(p.pasos * f), 'b ta') + K.t(170, 133, 'pasos', 's tm') : '');
    },
    lee: (v, p) => `$${p.de} + ${p.pasos} = ${p.de + p.pasos} \\to ${p.de + p.pasos} - ${Math.floor((p.de + p.pasos - 1) / p.n) * p.n} = ${llega(p)}$`,
    aviso: (v, p) => (v.k === (llega(p) % p.n) + 1 || v.k === (llega(p) + p.n - 2) % p.n + 1 ? 'Por una: el primer paso es la silla siguiente.' : 'Cada vuelta completa no mueve nada: réstala.'),
    bien: p => 'Las vueltas completas no cambian la silla: solo cuenta lo que sobra.',
  });

  const otra = (a, n) => (a - 1 + n / 2) % n + 1;
  XG.rotula('frente-silla', {
    slots: () => [{ x: 298, y: 36, w: 56, h: 36 }, { x: 298, y: 96, w: 56, h: 36 }, { x: 298, y: 156, w: 56, h: 36 }],
    fichas: p => p.fichas, metas: p => p.de.map(a => String(otra(a, p.n))),
    texto: p => p.de.map(a => `frente a la ${a}, la ${otra(a, p.n)}`).join('; '), alto: () => 196,
    fondo(K, p, f) {
      const P = i => K.at(96, 98, 78, 90 - (i - 1) * 360 / p.n);
      let h = K.c(96, 98, 78, 'fn');
      for (let i = 1; i <= p.n; i++) h += K.c(...P(i), 4, 'fM');
      h += p.de.map((a, k) => { const [x, y] = P(a), cls = ['fa', 'fg', 'ff'][k], [u, w] = P(otra(a, p.n)); return (f ? K.l(x, y, x + (u - x) * f, y + (w - y) * f, ['la', 'lg', 'lf'][k]) : '') + K.c(x, y, 13, cls) + K.t(x, y + 5, a, 's'); }).join('');
      return h + p.de.map((a, k) => K.t(267, 41 + 60 * k, `frente a la ${a}`, 's', 'end')).join('') + K.t(96, 103, `${p.n} sillas`, 's tm');
    },
    aviso: (q, p) => (p.de.some((a, k) => q[k][0] === String(p.n - a) && q[k][0] !== String(otra(a, p.n))) ? 'Enfrente no es lo que le falta al total: es avanzar la mitad.' : p.de.some((a, k) => +q[k][0] > p.n) ? 'Esa silla no existe: al pasar la última se vuelve a la 1.' : 'Enfrente es media mesa: avanza la mitad de las sillas.'),
    bien: p => `Media mesa son ${p.n / 2} sillas, por cualquiera de los dos lados.`,
  });

  // Sillas a cierta distancia de otra: por los dos lados.
  const lejos = p => Array.from({ length: p.n }, (_, i) => i).filter(i => { const d = Math.abs(i + 1 - p.de); return Math.min(d, p.n - d) === p.d; });
  const sitio = (p, i) => { const a = (90 - i * 360 / p.n) * Math.PI / 180; return { x: Math.round(170 + 88 * Math.cos(a)), y: Math.round(108 - 88 * Math.sin(a)), w: 36, h: 36, red: true }; };
  XG.marca('dos-lados', {
    sitios: p => Array.from({ length: p.n }, (_, i) => sitio(p, i)), cara: (K, p, i) => { const s = sitio(p, i); return K.t(s.x, s.y + 5, i + 1); },
    fondo: (K, p) => { const s = sitio(p, p.de - 1); return K.c(s.x, s.y, 24, 'fg') + K.t(170, 104, p.quien, 'tg') + K.t(170, 124, `silla ${p.de}`, 's tm'); },
    alto: () => 216, sol: lejos,
    aviso: (on, p) => (on.filter(Boolean).length === 1 && lejos(p).some(i => on[i]) ? 'Contaste solo hacia un lado.' : 'Cuenta los pasos desde la silla siguiente, por un lado y por el otro.'),
    bien: () => 'A la misma distancia hay una silla por cada lado.', texto: p => `sillas ${lejos(p).map(i => i + 1).join(' y ')}`, pie: 'Toca todas las sillas posibles.',
  });

  // En movimiento: la ruleta avanza los pasos que se le den.
  XG.tiros('gira-ruleta', {
    perilla: () => ({ et: 'Pasos', min: 0, max: 12, lee: v => `${v} ${v === 1 ? 'paso' : 'pasos'}` }), meta: t => t.r, alto: 214, ms: 1900,
    dib(t, v, K, p, f) {
      const n = t.n, cy = 107, k = t.de - 1 + (v || 0) * f, c = Math.round(k) % n + 1;
      return aro(K, n, 88, cy, i => (f >= 1 && i === c ? ((v - t.r) % n === 0 ? 'fo' : 'ff') : i === t.de ? 'fg' : 'fc')) + K.ar(170, cy, ...K.at(170, cy, 60, 90 - k * 360 / n), 'la gr');
    },
    falla: (t, v) => t.e?.[v] || ((v - t.r) % t.n === 0 ? 'Llegó, pero dio una vuelta de más.' : v > t.r ? 'Se pasó. Cuenta desde la silla siguiente.' : 'No alcanzó a llegar.'),
    cuenta: t => t.c, pie: 'Estira los pasos y suelta: gira en el sentido del reloj.',
  });

  // ------------------------------------------------------------------------------------------------ pu-or-3 · tablas
  XG.tabla('tabla-oficios');
  XG.tabla('tabla-dos-datos');
  const cel = (n, i, c = 46, x0 = 84, y0 = 30) => ({ x: x0 + (i % n + 0.5) * c, y: y0 + (Math.floor(i / n) + 0.5) * c, w: c - 4, h: c - 4 });
  const cabezas = (K, p, c = 46) => p.cols.map((t, i) => K.t(84 + (i + 0.5) * c, 22, t, 's')).join('') + p.filas.map((t, i) => K.t(76, 30 + (i + 0.5) * c + 5, t, 's', 'end')).join('');
  const celda = (p, i) => `${p.filas[Math.floor(i / p.cols.length)]}, ${p.cols[i % p.cols.length]}`;
  const base = { alto: p => 36 + 46 * p.filas.length, fondo: cabezas, sitios: p => Array.from({ length: p.filas.length * p.cols.length }, (_, i) => cel(p.cols.length, i)) };
  const simb = (K, p, i, t, cls) => { const s = cel(p.cols.length, i); return K.t(s.x, s.y + 7, t, `b ${cls}`); };

  // Un ✓ tacha su fila y su columna: se tocan las casillas que tacha.
  const cruz = p => Array.from({ length: p.filas.length * p.cols.length }, (_, i) => i).filter(i => { const n = p.cols.length, [r, c] = [Math.floor(i / n), i % n], [R, C] = p.si; return (r === R) !== (c === C); });
  XG.marca('tacha-cruz', {
    ...base, nombre: celda, sol: cruz,
    cara: (K, p, i, on) => (i === p.si[0] * p.cols.length + p.si[1] ? simb(K, p, i, '✓', 'to') : on ? simb(K, p, i, '✗', 'tf') : ''),
    aviso(on, p) { const n = p.cols.length, f = cruz(p).filter(i => on[i]), soloF = f.length && f.every(i => Math.floor(i / n) === p.si[0]), soloC = f.length && f.every(i => i % n === p.si[1]); return on.some((x, i) => x && !cruz(p).includes(i)) ? 'Tachaste una casilla que todavía es posible.' : soloF ? 'Falta la columna: nadie más puede tener eso.' : soloC ? 'Falta la fila: esa persona ya no puede tener otro.' : 'Faltan casillas en la fila o en la columna del ✓.'; },
    bien: () => 'Toda su fila y toda su columna, menos el ✓.', texto: () => 'el resto de la fila y de la columna del ✓', pie: 'Toca las casillas que quedan tachadas.',
  });

  // Tabla con ✗: se tocan los ✓ que ya son seguros.
  const seguros = p => { const n = p.cols.length, x = i => p.x.includes(i), out = []; for (let i = 0; i < n * n; i++) { if (x(i)) continue; const r = Math.floor(i / n), c = i % n, F = Array.from({ length: n }, (_, k) => r * n + k), C = Array.from({ length: n }, (_, k) => k * n + c); if (F.every(k => k === i || x(k)) || C.every(k => k === i || x(k))) out.push(i); } return out; };
  XG.marca('hueco-unico', {
    ...base, nombre: celda, sol: seguros, cara: (K, p, i, on) => (p.x.includes(i) ? simb(K, p, i, '✗', 'tf') : on ? simb(K, p, i, '✓', 'to') : ''),
    aviso: (on, p) => (on.some((x, i) => x && p.x.includes(i)) ? 'Una casilla tachada no puede ser ✓.' : on.some((x, i) => x && !seguros(p).includes(i)) ? 'En esa fila y en esa columna queda más de un hueco: todavía no es seguro.' : seguros(p).some(i => !on[i] && Array.from({ length: p.cols.length }, (_, k) => Math.floor(i / p.cols.length) * p.cols.length + k).every(k => k === i || p.x.includes(k))) ? 'Falta uno: hay una fila con un solo hueco.' : 'Falta uno: hay una columna con un solo hueco.'),
    bien: () => 'Donde queda un solo hueco, en una fila o en una columna, va el ✓.', texto: p => seguros(p).map(i => `${p.filas[Math.floor(i / p.cols.length)]}: ${p.cols[i % p.cols.length]}`).join('; '), pie: 'Toca los ✓ que ya son seguros.',
  });

  // Tabla llena por otro: se tocan los ✓ que rompen una pista.
  const ve = p => (r, c) => p.si[r] === c;
  const malos = p => p.si.map((c, r) => r * p.cols.length + c).filter((i, r) => p.pistas.some(x => x.r[1] === r && !XG.reglaTb(x.r, ve(p), p.filas.length)));
  XG.marca('tabla-ajena', {
    ...base, nombre: celda, sol: malos, pistas: p => p.pistas, cara: (K, p, i, on) => (p.si[Math.floor(i / p.cols.length)] === i % p.cols.length ? simb(K, p, i, '✓', on ? 'tf' : 'to') : ''),
    aviso: (on, p) => (on.some((x, i) => x && p.si[Math.floor(i / p.cols.length)] !== i % p.cols.length) ? 'Solo se tocan casillas con ✓.' : on.some((x, i) => x && !malos(p).includes(i)) ? 'Tocaste un ✓ que cumple sus pistas.' : 'Queda otro ✓ que rompe una pista.'),
    bien: () => 'Esos ✓ contradicen una pista; los demás cumplen.', texto: p => malos(p).map(i => `${p.filas[Math.floor(i / p.cols.length)]} con ${p.cols[i % p.cols.length]}`).join('; '), pie: 'Toca los ✓ que rompen alguna pista.',
  });

  XG.cartas('pista-falta', { lee: o => o.join(' · '), cab: p => p.gente.join(' · '), pie: 'Los apagados ya los tachó la pista de la gorra.' });

  // Tres casas, con dos datos cada una.
  XG.puestos('casas-datos', {
    orden: 'arriba las paredes y abajo las bebidas: ', slots: () => [0, 1, 2, 3, 4, 5].map(i => ({ x: 100 + (i % 3) * 94, y: 58 + Math.floor(i / 3) * 52, w: 80, h: 40 })), alto: () => 146,
    fondo: K => [0, 1, 2].map(i => K.r(54 + i * 94, 30, 92, 108, 'fc', 4) + K.pl([[50 + i * 94, 30], [100 + i * 94, 8], [150 + i * 94, 30]], 'lm') + K.t(100 + i * 94, 27, i + 1, 's tm')).join('') + K.t(50, 62, 'pared', 's tm', 'end') + K.t(50, 114, 'toman', 's tm', 'end'),
  });

  // En movimiento: la bola cae en una de las cajas.
  const cajas = (t, v, K, f) => {
    const n = t.cajas.length, w = 320 / n, X = k => 10 + (k - 0.5) * w; let h = '';
    t.cajas.forEach((c, i) => { h += K.r(X(i + 1) - w / 2 + 4, 92, w - 8, 44, f >= 1 && i + 1 === t.r && v === t.r ? 'fo' : f >= 1 && v === i + 1 ? 'ff' : 'fc', 6) + K.t(X(i + 1), 156, c, 's') + K.t(X(i + 1), 120, i + 1, 's tm'); });
    const a = Math.min(1, f * 1.6), b = Math.max(0, f * 2.6 - 1.6);
    return h + K.l(10, 34, 330, 34, 'lm') + (v == null ? K.c(16, 24, 9, 'fA') : K.c(16 + (X(v) - 16) * a, 24 + Math.min(1, b) * 84, 9, 'fA'));
  };
  for (const nombre of ['cae-caja', 'cae-zona']) XG.tiros(nombre, {
    perilla: t => ({ et: 'Caja', min: 0, max: t.cajas.length, lee: v => t.cajas[v - 1] }), meta: t => t.r, alto: 166, ms: 1300,
    dib: (t, v, K, p, f) => cajas(t, v, K, f), falla: (t, v) => t.e?.[v] || 'Esa no: vuelve a leer las pistas.', cuenta: t => t.c, pie: 'Estira hasta la caja y suelta la bola.',
  });

  // ------------------------------------------------------------------------------------------------ pu-or-4 · condiciones
  // Los cuatro casos de dos personas.  params { a, b, r, regla }
  const CASOS = p => [[p.a, p.b], [p.a], [p.b], []];
  const pasa = p => CASOS(p).map((s, i) => [s, i]).filter(([s]) => XG.reglaEq(p.r, s)).map(([, i]) => i);
  XG.marca('casos-si', {
    sitios: () => [0, 1, 2, 3].map(i => ({ x: 90 + (i % 2) * 160, y: 36 + Math.floor(i / 2) * 64, w: 150, h: 56 })),
    cara: (K, p, i) => K.t(90 + (i % 2) * 160, 41 + Math.floor(i / 2) * 64, [`${p.a} y ${p.b}`, `solo ${p.a}`, `solo ${p.b}`, 'ninguno'][i]),
    alto: () => 136, sol: pasa,
    aviso: (on, p) => (on.some((x, i) => x && !pasa(p).includes(i)) ? 'Uno de esos casos rompe la regla.' : 'Falta un caso: si no rompe la regla, se puede.'),
    bien: () => 'La regla solo prohíbe un caso.', texto: p => pasa(p).map(i => [`${p.a} y ${p.b}`, `solo ${p.a}`, `solo ${p.b}`, 'ninguno'][i]).join(', '), pie: 'Toca todos los casos que se pueden.',
  });

  // Frases que dicen lo mismo que la regla.  params { frases: [{ t, ok }] }  (dos renglones con «|»)
  XG.marca('misma-regla', {
    sitios: p => p.frases.map((_, i) => ({ x: 170, y: 28 + i * 52, w: 310, h: 44 })), cara: (K, p, i) => K.t(170, 33 + i * 52, p.frases[i].t, 's'), alto: p => p.frases.length * 52 + 6,
    sol: p => p.frases.map((_, i) => i).filter(i => p.frases[i].ok),
    aviso: (on, p) => (on.some((x, i) => x && !p.frases[i].ok) ? 'Una de esas invierte la regla: tener el permiso no obliga.' : 'Falta una frase que dice lo mismo.'),
    bien: () => '«Solo si» es «si va, tiene el permiso»; y sin permiso no va.', texto: p => p.frases.filter(x => x.ok).map(x => `«${x.t}»`).join(' y '), pie: 'Toca todas las frases que dicen lo mismo.',
  });

  // Equipos: se toca quién va.  params { gente, cuantos?, pistas }
  const van = (on, p) => p.gente.filter((_, i) => on[i]);
  const todosEq = p => Array.from({ length: 2 ** p.gente.length }, (_, m) => p.gente.map((_, i) => !!(m >> i & 1))).filter(on => (!p.cuantos || van(on, p).length === p.cuantos) && p.pistas.every(x => XG.reglaEq(x.r, van(on, p))));
  const aIdx = on => on.map((x, i) => (x ? i : -1)).filter(i => i >= 0);
  const gente = {
    sitios: p => p.gente.map((_, i) => { const n = p.gente.length, f = n > 4 ? Math.ceil(n / 2) : n, r = Math.floor(i / f), k = r ? n - f : f; return { x: 170 + (i % f - (k - 1) / 2) * 104, y: 34 + r * 58, w: 92, h: 48 }; }),
    cara(K, p, i) { const s = this.sitios(p)[i]; return K.t(s.x, s.y + 5, p.gente[i]); },
    alto: p => (p.gente.length > 4 ? 122 : 66), pistas: p => p.pistas,
  };
  const equipo = (nombre, d) => XG.marca(nombre, {
    ...gente, cara: (K, p, i) => gente.cara(K, p, i), cumple: (on, p) => p.pistas.map(x => XG.reglaEq(x.r, van(on, p))), vale: (on, p) => todosEq(p).some(o => o.join() === on.join()), sol: p => aIdx(todosEq(p)[0]),
    aviso: () => 'Las pistas marcadas no se cumplen.', texto: p => van(todosEq(p)[0], p).join(', '), pie: 'Toca a quienes van.', ...d,
  });
  equipo('equipo-justo', { bien: () => 'Ese equipo cumple todas las reglas.' });
  equipo('rompe-regla', { bien: () => 'Para romper un «si…» tiene que ir el primero sin el segundo.', texto: p => todosEq(p).map(o => van(o, p).join(', ')).join(' o ') });
  // El grupo más grande que cumple.
  const tope = p => Math.max(...todosEq(p).map(o => van(o, p).length));
  equipo('maximo-grupo', {
    vale: (on, p) => van(on, p).length === tope(p) && todosEq(p).some(o => o.join() === on.join()), sol: p => aIdx(todosEq(p).find(o => van(o, p).length === tope(p))), texto: p => van(todosEq(p).find(o => van(o, p).length === tope(p)), p).join(', '),
    aviso: (on, p) => (todosEq(p).some(o => o.join() === on.join()) ? `Cumple, pero hay un grupo de ${tope(p)}.` : 'Las pistas marcadas no se cumplen.'), bien: p => `Son ${tope(p)}: con uno más se rompe alguna regla.`,
  });
  // Quién tiene que ir: está en todos los equipos posibles.
  const fijos = p => p.gente.map((_, i) => i).filter(i => todosEq({ ...p, cuantos: p.son }).every(o => o[i]));
  XG.marca('quien-seguro', {
    ...gente, cara: (K, p, i) => gente.cara(K, p, i), sol: fijos,
    aviso: (on, p) => (on.some((x, i) => x && !fijos(p).includes(i)) ? 'Hay un equipo que cumple sin alguno de los que tocaste.' : 'Falta alguien que está en todos los equipos.'),
    bien: p => `Los equipos posibles son ${todosEq({ ...p, cuantos: p.son }).map(o => van(o, p).join('-')).join(', ')}.`, texto: p => fijos(p).map(i => p.gente[i]).join(', '), pie: 'Toca a quien tiene que ir, en cualquier equipo posible.',
  });

  // Afirmaciones en tres zonas.  params { equipos: [[…]], dichos: [{ t, van: […] }] }
  const zonaDe = (x, p) => { const k = p.equipos.filter(e => x.van.every(v => e.includes(v))).length; return k === p.equipos.length ? 0 : k ? 1 : 2; };
  const igual = (a, b) => [...a].sort().join('|') === [...b].sort().join('|');
  const metasZ = p => [0, 1, 2].map(z => p.dichos.filter(x => zonaDe(x, p) === z).map(x => x.t));
  XG.juego('tres-zonas', {
    zonas: true, metasZ,
    ini: () => ({ q: [[], [], []] }), listo: (s, p) => s.q.reduce((n, l) => n + l.length, 0) === p.dichos.length,
    ok: (s, p) => metasZ(p).every((m, i) => igual(m, s.q[i])), sol: p => ({ q: metasZ(p) }),
    texto: p => metasZ(p).map((m, i) => `${['tiene que', 'podría', 'no puede'][i]}: ${m.join(', ')}`).join('; '),
    monta(stage, p, ui) {
      stage.innerHTML = '<div class="xg-lona xg-rot"></div>';
      const box = stage.firstChild; let esc = null, jz = null;
      const slots = ['tiene que', 'podría', 'no puede'].map((et, i) => ({ x: 60 + i * 110, y: 118, w: 108, h: 146, n: 4, et, ey: -80 }));
      const monta = s => { esc?.(); esc = XPD.fichas(box, { slots, fichas: p.dichos.map(x => x.t), alto: 196, cumple: () => true, fondo: K => K.t(170, 18, `equipos: ${p.equipos.map(e => e.join('-')).join('  ·  ')}`, 's ta') + (jz ? slots.map((z, i) => K.r(z.x - 56, 43, 112, 150, jz[i] ? 'bien' : 'mal', 12)).join('') : '') }, s, { set: n => { ui.set(n); ui.nota(''); }, nota() {} }); };
      monta(ui.s); ui.limpia(() => esc?.()); ui.nota('Lleva cada afirmación a su zona. Un toque la pasa de zona.');
      box.addEventListener('keydown', e => { if (!ui.locked && e.target.closest('.xfi-ch') && /^(Enter| |Arrow.*)$/.test(e.key)) e.stopPropagation(); });
      return ok => {
        box.inert = true; jz = metasZ(p).map((m, i) => igual(m, ui.s.q[i])); monta({ q: ui.s.q.map(l => [...l]) });
        if (ok) { XS.merge(); return ui.nota('En todos, en alguno o en ninguno.'); }
        XS.nope(); ui.nota('Cuenta en cuántos equipos se cumple: en todos, en alguno o en ninguno.');
        ui.espera(2800, () => { const b = { q: metasZ(p) }; ui.muestra(b); jz = [true, true, true]; monta(b); ui.nota('Así quedan.'); });
      };
    },
  });
})();
;
//#archivo js/games/proporcion-escena.js
// Ejercicios de «Proporcionalidad y porcentajes» (pu-pr-1 a pu-pr-5) con las escenas de la explicación: vasos, barras, rectángulos de
// trabajo, vías y dobles reglas. Armazones en js/games/figura-kit.js y js/games/logica-kit.js (spec 2026-11-24-ejercicios-explora).
(() => {
  const N = x => String(Math.round(x * 100) / 100), R = Math.round, eq = x => (Math.abs(x - R(x * 100) / 100) < 1e-9 ? '=' : '\\approx');
  const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'), mil = n => miles(n).replace(/\\,/g, ' ');
  const C = ['fa', 'fg', 'ff'], T = ['ta', 'tg', 'tf'];
  // Manija que se arrastra de lado: valor = (x − x0) / u.
  const lado = (k, min, max, paso, x0, u, y, mas = {}) => ({ k, min, max, paso, en: v => [x0 + v[k] * u, y], de: x => (x - x0) / u, ...mas });

  // ------------------------------------------------------------------------------------------- pu-pr-1 · razones y escalas
  const vasos = (K, n, x, y, cls, col = 12) => Array.from({ length: n }, (_, i) => { const X = x + (i % col) * 22, Y = y + Math.floor(i / col) * 26; return K.p([[X, Y], [X + 17, Y], [X + 14, Y + 20], [X + 3, Y + 20]], cls); }).join('');
  // Dos cantidades en la razón p : q y con un total dado.  v { a, b }
  XG.figura('mezcla-total', {
    ini: p => ({ a: p.p, b: p.q }),
    manijas: p => [{ k: 'a', min: 1, max: 24, paso: 1, et: p.ea }, { k: 'b', min: 1, max: 24, paso: 1, et: p.eb }],
    ok: (v, p) => v.a * p.q === v.b * p.p && v.a + v.b === p.total,
    sol: p => ({ a: p.p * p.total / (p.p + p.q), b: p.q * p.total / (p.p + p.q) }),
    texto: p => `$${p.total} \\div ${p.p + p.q} = ${p.total / (p.p + p.q)}$: ${p.p * p.total / (p.p + p.q)} y ${p.q * p.total / (p.p + p.q)}`,
    alto: () => 232, pie: 'Mueve las dos perillas.',
    dib: (v, K, p, f) => vasos(K, R(v.a), 46, 12, 'fa') + vasos(K, R(v.b), 46, 70, 'fg') + K.t(24, 34, R(v.a), 'ta') + K.t(24, 92, R(v.b), 'tg') + K.f(f, K.t(334, 130, `total: ${R(v.a + v.b)}`, 's tm', 'end')),
    lee: (v, p) => `$${R(v.a)} \\cdot ${p.q} = ${R(v.a) * p.q} \\qquad ${R(v.b)} \\cdot ${p.p} = ${R(v.b) * p.p}$`,
    aviso: (v, p) => (v.a * p.q === v.b * p.p ? `La razón está bien, pero son ${v.a + v.b} en total.` : v.a + v.b === p.total ? 'El total está bien, pero no guarda la razón.' : 'No guarda la razón: los productos en cruz no coinciden.'),
    bien: (v, p) => `Son ${p.total / (p.p + p.q)} grupos de ${p.p} y ${p.q}.`,
  });

  const suena = (p, i) => p.jarras[i][0] * p.modelo[1] === p.jarras[i][1] * p.modelo[0];
  XG.marca('mismo-sabor', {
    sitios: p => p.jarras.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 128 + Math.floor(i / 3) * 84, w: 100, h: 78 })),
    cara: (K, p, i) => { const x = 62 + (i % 3) * 108, y = 128 + Math.floor(i / 3) * 84; return K.t(x, y - 6, p.jarras[i][0], 'b ta') + K.t(x, y + 24, p.jarras[i][1], 'b tg') + K.l(x - 16, y + 4, x + 16, y + 4, 'lm'); },
    fondo: (K, p) => K.t(170, 18, 'modelo', 's tm') + K.t(150, 48, `${p.modelo[0]} de jugo`, 'ta', 'end') + K.t(190, 48, `${p.modelo[1]} de agua`, 'tg', 'start') + K.t(170, 72, 'arriba, jugo; abajo, agua', 's tm'), alto: () => 254,
    sol: p => p.jarras.map((_, i) => i).filter(i => suena(p, i)),
    aviso: (on, p) => (on.some((x, i) => x && !suena(p, i) && p.jarras[i][0] - p.modelo[0] === p.jarras[i][1] - p.modelo[1]) ? 'En una sumaste (o restaste) lo mismo a los dos: cambia el sabor.' : on.some((x, i) => x && !suena(p, i)) ? 'En una de esas los productos en cruz no coinciden.' : 'Falta otra: multiplica o divide los dos por lo mismo.'),
    bien: () => 'Los dos se multiplicaron o dividieron por lo mismo.', texto: p => p.jarras.filter((_, i) => suena(p, i)).map(j => j.join(' : ')).join(', '), pie: 'Toca todas las que saben igual.',
  });

  // Barra con dos cortes.  v { a, b }
  const partes = p => p.r.reduce((x, y) => x + y, 0);
  XG.figura('corta-reparto', {
    ini: p => ({ a: 3 * p.paso, b: p.total - 3 * p.paso }),
    manijas: p => [lado('a', p.paso, p.total - 2 * p.paso, p.paso, 20, 300 / p.total, 72, { limita: v => v.a < v.b }), lado('b', 2 * p.paso, p.total - p.paso, p.paso, 20, 300 / p.total, 72, { limita: v => v.a < v.b })],
    ok: (v, p) => { const u = p.total / partes(p); return v.a === p.r[0] * u && v.b === (p.r[0] + p.r[1]) * u; },
    sol: p => { const u = p.total / partes(p); return { a: p.r[0] * u, b: (p.r[0] + p.r[1]) * u }; },
    texto: p => `$${p.total} \\div ${partes(p)} = ${p.total / partes(p)}$: ${p.r.map(x => x * p.total / partes(p)).join(', ')}`,
    alto: () => 150, pie: 'Arrastra los dos cortes.',
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.total, q = [0, v.a, v.b, p.total], n = partes(p);
      return [0, 1, 2].map(i => K.r(X(q[i]), 50, X(q[i + 1]) - X(q[i]), 44, C[i]) + K.t((X(q[i]) + X(q[i + 1])) / 2, 118 + (i === 1 ? 18 : 0), N(q[i + 1] - q[i]), T[i])).join('') + K.t(170, 28, `${p.total} ${p.que}`, 'tm') + K.f(f, Array.from({ length: n - 1 }, (_, i) => K.l(20 + (i + 1) * 300 / n, 44, 20 + (i + 1) * 300 / n, 100, 'lo d')).join(''));
    },
    lee: (v, p) => `$${p.total} \\div ${partes(p)} = ${p.total / partes(p)}$`,
    aviso: (v, p) => (v.a === p.total / 3 && v.b === 2 * v.a ? 'No se reparte por igual: cada uno recibe según sus partes.' : `No les tocan ${p.r.join(', ')} partes: cuenta las rayas de cada pedazo.`),
    bien: (v, p) => `Son ${partes(p)} partes iguales de ${p.total / partes(p)}.`,
  });

  // Se conoce lo de uno solo; se hallan los demás y el total.
  const una = p => p.sabe / p.r[p.k], otros = p => p.r.map((_, i) => i).filter(i => i !== p.k);
  const metasUna = p => [...otros(p).map(i => p.r[i] * una(p)), partes(p) * una(p)].map(String);
  XG.rotula('una-parte', {
    slots: () => [0, 1, 2].map(i => ({ x: 62 + i * 108, y: 128, w: 92, h: 38 })), fichas: p => p.fichas, metas: metasUna,
    texto: p => `una parte vale $${p.sabe} \\div ${p.r[p.k]} = ${una(p)}$: ${metasUna(p).join(', ')}`, alto: () => 168,
    fondo(K, p, f) {
      const n = partes(p), w = 300 / n; let h = '', c = 0;
      p.r.forEach((g, i) => { for (let j = 0; j < g; j++, c++) h += K.r(20 + c * w + 1, 40, w - 2, 34, C[i]) + K.f(f, K.t(20 + (c + 0.5) * w, 62, una(p), 's')); h += K.t(20 + (c - g / 2) * w, 30, p.nom[i], `s ${T[i]}`); });
      return h + otros(p).map((i, k) => K.t(62 + k * 108, 164, p.nom[i], 's tm')).join('') + K.t(278, 164, 'en total', 's tm') + K.t(170, 94, `${p.nom[p.k]}: ${p.sabe}`, T[p.k]);
    },
    aviso(q, p) { const m = metasUna(p); return q[2][0] === String(una(p)) ? 'El total son todas las partes, no una.' : q[0][0] !== m[0] && q[1][0] !== m[1] ? 'Halla primero cuánto vale una sola parte.' : 'Multiplica lo que vale una parte por las que tiene cada uno.'; },
    bien: p => `Cada parte vale ${una(p)}.`,
  });

  // Escala: distancia real (escala-real) o medida en el plano (escala-plano).
  const mapa = (K, p, cm, txt) => K.r(14, 12, 312, 62, 'fc') + K.t(24, 30, `1 : ${mil(p.den)}`, 's tm', 'start') + K.l(30, 56, 30 + cm * 34, 56, 'lf gr') + K.c(30, 56, 4, 'fF') + K.c(30 + cm * 34, 56, 4, 'fF') + K.t(316, 30, txt, 'tf', 'end');
  XG.figura('escala-real', {
    ini: () => ({ km: 0.2 }), manijas: () => [lado('km', 0.2, 4.2, 0.2, 34, 64, 118)],
    ok: (v, p) => R(v.km * 100000) === p.cm * p.den, sol: p => ({ km: p.cm * p.den / 100000 }),
    texto: p => `$${p.cm} \\cdot ${miles(p.den)} = ${miles(p.cm * p.den)}$ cm $= ${p.cm * p.den / 100000}$ km`, alto: () => 166, pie: 'Arrastra el final de la distancia real.',
    dib(v, K, p, f) { const x = k => 34 + k * 64; return mapa(K, p, p.cm, `${p.cm} cm`) + K.l(x(0), 118, x(4.2), 118, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(x(k), 118, x(k), 127, 'lm') + K.t(x(k), 143, k, 's tm')).join('') + K.t(170, 160, 'kilómetros', 's tm') + K.l(x(0), 118, x(v.km), 118, 'la gr') + K.t(Math.max(60, x(v.km)), 100, `${N(v.km)} km`, 'ta') + K.f(f, K.c(x(p.cm * p.den / 100000), 118, 5, 'fo') + Array.from({ length: p.cm }, (_, i) => K.l(x((i + 1) * p.den / 100000), 110, x((i + 1) * p.den / 100000), 126, 'lg')).join('')); },
    lee: (v, p) => `$1 \\text{ cm} \\to ${miles(p.den)} \\text{ cm} = ${p.den / 100} \\text{ m}$`,
    aviso: (v, p) => (R(v.km * 100000) > p.cm * p.den ? `Cada centímetro son ${p.den / 100} m; te pasaste.` : `Cada centímetro son ${p.den / 100} m; falta.`), bien: (v, p) => `${p.cm} veces ${p.den / 100} m.`,
  });
  XG.figura('escala-plano', {
    ini: () => ({ cm: 1 }), manijas: () => [lado('cm', 0.5, 8, 0.5, 30, 34, 56)],
    ok: (v, p) => v.cm * p.den === p.km * 100000, sol: p => ({ cm: p.km * 100000 / p.den }),
    texto: p => `$${p.km} \\text{ km} = ${miles(p.km * 100000)}$ cm, y $${miles(p.km * 100000)} \\div ${miles(p.den)} = ${p.km * 100000 / p.den}$`, alto: () => 150, pie: 'Arrastra el punto del mapa.',
    dib: (v, K, p, f) => mapa(K, p, v.cm, `${N(v.cm)} cm`) + K.l(30, 116, 310, 116, 'la gr') + K.c(30, 116, 5, 'fA') + K.c(310, 116, 5, 'fA') + K.t(170, 106, `${p.km} km de verdad`, 'ta') + K.f(f, K.t(170, 142, `tu medida serían ${N(v.cm * p.den / 100000)} km`, 's tm')),
    lee: (v, p) => `$${N(v.cm)} \\cdot ${miles(p.den)} \\text{ cm} = ${N(v.cm * p.den / 100000)} \\text{ km}$`,
    aviso: (v, p) => (v.cm * p.den > p.km * 100000 ? 'En el mapa quedó muy lejos.' : 'En el mapa quedó muy cerca.'), bien: (v, p) => `Cada centímetro son ${N(p.den / 100000)} km.`,
  });

  // Se agrega solo de un lado hasta lograr la razón p : q.  v { n }
  XG.figura('arregla-razon', {
    ini: () => ({ n: 0 }), manijas: () => [{ k: 'n', min: 0, max: 12, paso: 1, et: 'vasos de jugo que se agregan' }],
    ok: (v, p) => (p.a + v.n) * p.q === p.b * p.p, sol: p => ({ n: p.b * p.p / p.q - p.a }),
    texto: p => `$\\tfrac{${p.p}}{${p.q}} = \\tfrac{${p.b * p.p / p.q}}{${p.b}}$: se agregan $${p.b * p.p / p.q - p.a}$`, alto: () => 210, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => vasos(K, p.a + R(v.n), 46, 12, 'fa', 9) + vasos(K, p.b, 46, 92, 'fg', 9) + K.t(24, 34, p.a + R(v.n), 'ta') + K.t(24, 112, p.b, 'tg') + K.t(334, 34, 'jugo', 's ta', 'end') + K.t(334, 112, 'agua', 's tg', 'end'),
    lee: (v, p) => `$${p.a + R(v.n)} \\cdot ${p.q} = ${(p.a + R(v.n)) * p.q} \\qquad ${p.b} \\cdot ${p.p} = ${p.b * p.p}$`,
    aviso: (v, p) => ((p.a + v.n) * p.q > p.b * p.p ? 'Quedó con demasiado jugo.' : 'Todavía le falta jugo.'), bien: (v, p) => `${p.a + v.n} y ${p.b} es lo mismo que ${p.p} y ${p.q}.`,
  });

  // En movimiento: el balde se llena con lo que se le dé y debe llegar a la raya.
  const balde = (nombre, o) => XG.tiros(nombre, {
    perilla: () => ({ et: o.et, min: 0, max: o.max, cara: o.k ? v => v * o.k : undefined, lee: v => `${v * (o.k || 1)}${o.u || ''}` }), meta: t => t.r / (o.k || 1), alto: 138, ms: 1600,
    dib(t, v, K, p, f) {
      const m = t.r / (o.k || 1), k = v == null ? 0 : (v === m ? 1 : v < m ? 0.7 : 1.2) * f, H = 78, y = 124, n = Math.min(1.16, k);
      return K.p([[112, y - 96], [228, y - 96], [214, y], [126, y]], 'fn') + (n > 0.01 ? K.p([[126, y], [214, y], [214 + 14 * n * H / 96, y - H * n], [126 - 14 * n * H / 96, y - H * n]], k > 1.001 ? 'ff' : 'fa') : '') + K.l(106, y - H, 234, y - H, f >= 1 && v === m ? 'lo gr' : 'lg d gr') + (v == null ? '' : K.t(170, y - 30, `${v * (o.k || 1)}${o.u || ''}`, 'b')) + (k > 1.1 ? K.f(Math.min(1, (k - 1.1) * 10), K.c(100, y - 70, 5, 'fF') + K.c(240, y - 62, 5, 'fF') + K.c(94, y - 40, 4, 'fF')) : '');
    },
    falla: (t, v) => t.e?.[v * (o.k || 1)] || (v * (o.k || 1) > t.r ? 'Se pasó de la raya.' : 'No llegó a la raya.'), cuenta: t => `$${t.c} = ${t.r}$${t.u || ''}`, pie: 'Estira la cantidad justa y suelta.',
  });
  balde('sirve-partes', { et: 'Cantidad', max: 40 });
  balde('lanza-regla', { et: 'Cantidad', max: 40 });
  balde('tiro-porciento', { et: 'Cantidad', max: 40 });
  balde('tiro-precio', { et: 'Precio', max: 24, k: 5 });

  // ------------------------------------------------------------------------------------------------ pu-pr-2 · regla de tres
  // Directa: se estira la segunda barra.  params { x1, y1, x2, ex, ey, max, paso }   v { y }
  XG.figura('precio-unidad', {
    ini: p => ({ y: p.y1 }), manijas: p => [lado('y', p.paso, p.max, p.paso, 24, 280 / p.max, 148)],
    ok: (v, p) => v.y * p.x1 === p.y1 * p.x2, sol: p => ({ y: p.y1 * p.x2 / p.x1 }),
    texto: p => `$${p.y1} \\div ${p.x1} = ${p.y1 / p.x1}$ y $${p.x2} \\cdot ${p.y1 / p.x1} = ${p.y1 * p.x2 / p.x1}$`, alto: () => 180, pie: 'Arrastra el final de la barra.',
    dib(v, K, p, f) {
      const u = 280 / p.max; let h = K.t(24, 24, `${p.x1} ${p.ex}`, 's tm', 'start') + K.r(24, 32, p.y1 * u, 30, 'fg') + K.t(34 + p.y1 * u, 53, p.y1, 'tg', 'start') + K.t(24, 122, `${p.x2} ${p.ex}`, 's tm', 'start') + K.r(24, 132, v.y * u, 32, 'fa') + K.t(24 + v.y * u / 2, 153, N(v.y), 'ta');
      if (f) { for (let i = 1; i < p.x1; i++) h += K.l(24 + i * p.y1 / p.x1 * u, 32, 24 + i * p.y1 / p.x1 * u, 62, 'lr'); h += K.f(f, Array.from({ length: p.x2 }, (_, i) => K.l(24 + (i + 1) * p.y1 / p.x1 * u, 126, 24 + (i + 1) * p.y1 / p.x1 * u, 170, 'lo d')).join('')); }
      return h;
    },
    lee: (v, p) => `$${p.y1} \\div ${p.x1} = ${N(p.y1 / p.x1)} \\qquad ${N(v.y)} \\div ${p.x2} ${eq(v.y / p.x2)} ${N(v.y / p.x2)}$`,
    aviso: (v, p) => (v.y === p.y1 + p.x2 - p.x1 ? 'Sumaste la diferencia; lo que no cambia es el valor de uno.' : v.y * p.x1 > p.y1 * p.x2 ? 'Cada uno saldría más caro que antes.' : 'Cada uno saldría más barato que antes.'), bien: (v, p) => `Cada uno vale ${N(p.y1 / p.x1)}.`,
  });

  // Inversa: rectángulo de trabajo con un lado dado.  params { a1, b1, a2, ea, eb, max }   v { b }
  const ejes = K => K.l(64, 182, 330, 182, 'lm') + K.l(64, 182, 64, 12, 'lm');
  XG.figura('rectangulo-trabajo', {
    ini: () => ({ b: 2 }), manijas: p => [{ k: 'b', min: 1, max: p.max, paso: 1, en: v => [64 + p.a2 * 11, 182 - v.b * 160 / p.max], de: (x, y) => (182 - y) * p.max / 160 }],
    ok: (v, p) => v.b * p.a2 === p.a1 * p.b1, sol: p => ({ b: p.a1 * p.b1 / p.a2 }),
    texto: p => `$${p.a1} \\cdot ${p.b1} = ${p.a1 * p.b1}$ y $${p.a1 * p.b1} \\div ${p.a2} = ${p.a1 * p.b1 / p.a2}$`, alto: () => 206, pie: 'Arrastra el borde de arriba del rectángulo.',
    dib(v, K, p, f) { const uy = 160 / p.max; return ejes(K) + K.f(0.4 + 0.6 * f, K.r(64, 182 - p.b1 * uy, p.a1 * 22, p.b1 * uy, 'fn d') + K.t(70 + p.a1 * 22, 190 - p.b1 * uy, `${p.a1} × ${p.b1}`, 's tm', 'start')) + K.r(64, 182 - v.b * uy, p.a2 * 22, v.b * uy, 'fa') + K.t(64 + p.a2 * 11, 200, `${p.a2} ${p.ea}`, 'ta') + K.t(56, 186 - v.b * uy / 2, N(v.b), 'tg', 'end') + K.t(56, 202 - v.b * uy / 2, p.eb, 's tm', 'end'); },
    lee: (v, p) => `$${p.a1} \\cdot ${p.b1} = ${p.a1 * p.b1} \\qquad ${p.a2} \\cdot ${R(v.b)} = ${p.a2 * R(v.b)}$`,
    aviso: (v, p) => (v.b * p.a1 === p.b1 * p.a2 ? `Dividiste como si fuera directa: con menos ${p.ea} no puede tardar menos.` : v.b * p.a2 > p.a1 * p.b1 ? 'Sobra trabajo: el producto quedó más grande.' : 'Falta trabajo: el producto quedó más chico.'), bien: (v, p) => `Las dos cuentas dan ${p.a1 * p.b1}.`,
  });

  XG.marca('crece-o-baja', {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 24 + i * 44, w: 320, h: 38 })), cara: (K, p, i) => K.t(170, 29 + i * 44, p.casos[i].t, 's'), alto: p => p.casos.length * 44 + 6,
    sol: p => p.casos.map((_, i) => i).filter(i => p.casos[i].inv),
    aviso: (on, p) => (on.some((x, i) => x && !p.casos[i].inv) ? 'En una de esas, si una se duplica la otra también: es directa.' : 'Falta otra en la que una sube y la otra baja.'),
    bien: () => 'En esas, al duplicar una, la otra queda a la mitad.', texto: p => p.casos.filter(c => c.inv).map(c => c.t).join('; '), pie: 'Toca todas las inversas.',
  });

  // Compuesta: filas = horas, columnas = quienes trabajan.  params { a1, b1, c1, a?, b?, c, ea }; se mueve lo que falta.  v { n }
  const compuesta = (nombre, horas) => XG.figura(nombre, {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: horas ? 'horas' : p.ea }],
    ok: (v, p) => v.n * p.fijo * p.c1 === p.c * p.a1 * p.b1, sol: p => ({ n: p.c * p.a1 * p.b1 / (p.c1 * p.fijo) }),
    texto: p => `$${p.c1} \\div (${p.a1} \\cdot ${p.b1}) = ${p.c1 / (p.a1 * p.b1)}$ y $${p.c} \\div (${p.fijo} \\cdot ${p.c1 / (p.a1 * p.b1)}) = ${p.c * p.a1 * p.b1 / (p.c1 * p.fijo)}$`,
    alto: () => 236, pie: 'Cada cuadro es uno trabajando una hora. Mueve la perilla.',
    dib(v, K, p, f) {
      const n = R(v.n), a = horas ? p.fijo : n, b = horas ? n : p.fijo, u = 16, val = p.c1 / (p.a1 * p.b1);
      const cuadros = (x, y, a, b, w, cls, t) => Array.from({ length: a * b }, (_, i) => K.r(x + (i % a) * w + 1, y + Math.floor(i / a) * w + 1, w - 2, w - 2, cls, 2) + (t ? K.f(f, K.t(x + (i % a + 0.5) * w, y + (Math.floor(i / a) + 0.5) * w + 4, val, 's')) : '')).join('');
      return K.t(60, 18, `${p.c1} ${p.que}`, 's tg') + cuadros(60 - p.a1 * 8, 28, p.a1, p.b1, 16, 'fg') + K.t(60, 46 + p.b1 * 16, `${p.a1} ${p.ea}`, 's tm') + K.t(60, 62 + p.b1 * 16, `${p.b1} h`, 's tm') + K.t(226, 18, `${a} ${p.ea}, ${b} h`, 's ta') + cuadros(226 - a * u / 2, 28, a, b, u, 'fa', true);
    },
    lee: (v, p) => `$${p.fijo} \\cdot ${R(v.n)} \\cdot ${p.c1 / (p.a1 * p.b1)} = ${p.fijo * R(v.n) * p.c1 / (p.a1 * p.b1)}$`,
    aviso: (v, p) => (v.n * p.fijo * p.c1 > p.c * p.a1 * p.b1 ? `Harían más de ${p.c}.` : `Harían menos de ${p.c}.`), bien: (v, p) => `Cada cuadro hace ${p.c1 / (p.a1 * p.b1)}.`,
  });
  compuesta('cuadros-trabajo', true); compuesta('maquinas-justas', false);

  // Tabla directa con tres huecos.  params { k, x: [..], huecos: [['y', i] | ['x', i]] }
  const metasT = p => p.huecos.map(([f, i]) => N(f === 'y' ? p.x[i] * p.k : p.x[i]));
  XG.rotula('tabla-directa', {
    slots: p => p.huecos.map(([f, i]) => ({ x: 112 + i * (208 / p.x.length) + 104 / p.x.length, y: f === 'x' ? 44 : 112, w: 46, h: 38 })), fichas: p => p.fichas, metas: metasT,
    texto: p => `cada uno vale $${p.k}$: ${metasT(p).join(', ')}`, alto: () => 148,
    fondo: (K, p) => { const w = 208 / p.x.length, hay = (f, i) => p.huecos.some(h => h[0] === f && h[1] === i); return K.t(100, 49, p.ex, 's', 'end') + K.t(100, 117, p.ey, 's', 'end') + p.x.map((x, i) => K.r(112 + i * w + 2, 18, w - 4, 52, 'fc', 6) + K.r(112 + i * w + 2, 86, w - 4, 52, 'fc', 6) + (hay('x', i) ? '' : K.t(112 + (i + 0.5) * w, 49, x, 'ta')) + (hay('y', i) ? '' : K.t(112 + (i + 0.5) * w, 117, N(x * p.k), 'tg'))).join(''); },
    aviso: (q, p) => (q.some((l, i) => { const [f, j] = p.huecos[i], d = p.x.findIndex((_, k) => !p.huecos.some(h => h[1] === k)); return f === 'y' && l[0] === N(p.x[d] * p.k + p.x[j] - p.x[d]); }) ? 'Sumaste lo mismo arriba y abajo; el cociente es lo que no cambia.' : 'Halla cuánto vale uno con la columna completa: ese cociente sirve para todas.'),
    bien: p => `En todas las columnas, abajo entre arriba da ${N(p.k)}.`,
  });

  // Cambian las personas a mitad de camino.  params { g, d, pasan, llegan }   v { x } de medio en medio
  const queda = p => p.g * (p.d - p.pasan) / (p.g + p.llegan);
  XG.figura('raciones-dias', {
    ini: () => ({ x: 1 }), manijas: p => [{ k: 'x', min: 0.5, max: p.d, paso: 0.5, en: v => [40 + (p.pasan + v.x) * 20, 92], de: x => (x - 40) / 20 - p.pasan }],
    ok: (v, p) => v.x === queda(p), sol: p => ({ x: queda(p) }),
    texto: p => `quedan $${p.g} \\cdot ${p.d - p.pasan} = ${p.g * (p.d - p.pasan)}$ raciones y $${p.g * (p.d - p.pasan)} \\div ${p.g + p.llegan} = ${queda(p)}$ días`, alto: () => 186, pie: 'Arrastra hasta cuándo alcanza la comida.',
    dib(v, K, p, f) {
      const h = n => n * 4.6, y = 158; return K.l(30, y, 330, y, 'lm') + K.r(40, y - h(p.g), p.pasan * 20, h(p.g), 'fg', 0) + K.t(40 + p.pasan * 10, y - h(p.g) - 7, p.g, 'tg') + K.f(0.35 + 0.65 * f, K.r(40 + p.pasan * 20, y - h(p.g), (p.d - p.pasan) * 20, h(p.g), 'fn d', 0)) + K.r(40 + p.pasan * 20, y - h(p.g + p.llegan), v.x * 20, h(p.g + p.llegan), 'fa', 0) + K.t(40 + p.pasan * 20 + v.x * 10, y - h(p.g + p.llegan) - 7, p.g + p.llegan, 'ta') + K.t(40 + p.pasan * 10, y + 18, `${p.pasan} días`, 's tm') + K.t(40 + p.pasan * 20 + Math.max(26, v.x * 10), y + 18, `${N(v.x)} ${v.x === 1 ? 'día' : 'días'} más`, 's ta');
    },
    lee: (v, p) => `$${p.g + p.llegan} \\cdot ${N(v.x)} = ${N((p.g + p.llegan) * v.x)} \\qquad ${p.g} \\cdot ${p.d - p.pasan} = ${p.g * (p.d - p.pasan)}$`,
    aviso: (v, p) => (v.x === p.d - p.pasan ? 'Eso duraría si no llegara nadie.' : v.x === p.g * p.d / (p.g + p.llegan) ? 'Ya se gastaron los primeros días: descuéntalos.' : v.x > queda(p) ? 'Se gastaría más comida de la que queda.' : 'Sobraría comida.'), bien: () => 'Las raciones que quedaban, repartidas entre más personas.',
  });

  // --------------------------------------------------------------------------------------- pu-pr-3 · velocidad y trabajo
  const carro = (K, x, y, cls) => K.r(x - 15, y - 13, 30, 10, cls, 4) + K.r(x - 8, y - 20, 16, 9, cls, 3) + K.c(x - 8, y - 2, 4, 'fk') + K.c(x + 8, y - 2, 4, 'fk');
  const cx = (p, k) => Math.max(10, Math.min(330, 24 + k / p.D * 292));
  const via = (K, p) => K.l(14, 104, 326, 104, 'lm');
  const reloj = (nombre, d) => XG.figura(nombre, {
    ini: () => ({ t: 0 }), manijas: p => [{ k: 't', min: 0, max: p.max, paso: 0.5, et: 'horas', rot: v => N(v.t) }], alto: () => 186, ms: 2000, pie: 'Mueve el reloj. Al comprobar salen los carros.', ...d,
  });
  reloj('reloj-encuentro', {
    ok: (v, p) => v.t * (p.va + p.vb) === p.D, sol: p => ({ t: p.D / (p.va + p.vb) }), texto: p => `$${p.D} \\div (${p.va} + ${p.vb}) = ${p.D / (p.va + p.vb)}$ h`,
    dib(v, K, p, f) { const a = p.va * v.t * f, b = p.D - p.vb * v.t * f; return via(K, p) + carro(K, cx(p, a), 100, 'fa') + carro(K, cx(p, b), 100, 'fg') + K.t(24, 62, `${p.va} km/h`, 's ta', 'start') + K.t(316, 62, `${p.vb} km/h`, 's tg', 'end') + K.cota(24, 110, 316, 110, `${p.D} km`) + (f ? K.l(24, 34, cx(p, a), 34, 'la gr') + K.l(316, 42, cx(p, b), 42, 'lg gr') : ''); },
    lee: (v, p) => `$${p.va} \\cdot ${N(v.t)} + ${p.vb} \\cdot ${N(v.t)} = ${N((p.va + p.vb) * v.t)}$`, aviso: (v, p) => (v.t * (p.va + p.vb) > p.D ? 'Ya se cruzaron y siguieron de largo.' : v.t * p.va === p.D ? 'El otro también avanza.' : 'Todavía no se encuentran.'), bien: p => 'Cada hora se acercan lo que avanzan los dos.',
  });
  const caza = { ok: (v, p) => v.t * (p.vb - p.va) === p.vent, sol: p => ({ t: p.vent / (p.vb - p.va) }),
    dib(v, K, p, f) { const a = p.vent + p.va * v.t * f, b = p.vb * v.t * f; return via(K, p) + carro(K, cx(p, a), 100, 'fg') + carro(K, cx(p, b), 100, 'fa') + K.t(24, 30, `el de atrás: ${p.vb} km/h`, 's ta', 'start') + K.t(24, 48, `el de adelante: ${p.va} km/h`, 's tg', 'start') + (f ? K.l(24, 116, cx(p, b), 116, 'la gr') + K.l(24, 124, cx(p, a), 124, 'lg gr') : p.horas ? '' : K.cota(24, 110, cx(p, p.vent), 110, `${p.vent} km`)); },
    lee: (v, p) => `$\\text{ventaja: } ${p.vent} - ${p.vb - p.va} \\cdot ${N(v.t)} = ${N(p.vent - (p.vb - p.va) * v.t)}$`, bien: (v, p) => `Cada hora descuenta ${p.vb - p.va} km.` };
  reloj('reloj-caza', { ...caza, texto: p => `$${p.vent} \\div (${p.vb} - ${p.va}) = ${p.vent / (p.vb - p.va)}$ h`, aviso: (v, p) => (v.t * (p.vb - p.va) > p.vent ? 'Ya lo alcanzó y lo pasó.' : 'Aún no lo alcanza: cada hora solo descuenta la diferencia.') });
  reloj('sale-despues', { ...caza, texto: p => `ventaja $${p.va} \\cdot ${p.horas} = ${p.vent}$ km, y $${p.vent} \\div ${p.vb - p.va} = ${p.vent / (p.vb - p.va)}$ h`, aviso: (v, p) => (v.t === p.horas ? 'Esas son las horas de ventaja, no las de la persecución.' : v.t === p.vent / (p.vb - p.va) + p.horas ? 'Cuenta desde que sale el segundo.' : v.t * (p.vb - p.va) > p.vent ? 'Ya lo alcanzó y lo pasó.' : 'Aún no lo alcanza.') });

  // Velocidad media de dos tramos iguales.  v { v }
  XG.figura('media-viaje', {
    ini: p => ({ v: p.v1 }), manijas: p => [lado('v', p.v1, p.v2, 2.5, 24 - p.v1 * 292 / (p.v2 - p.v1), 292 / (p.v2 - p.v1), 132)],
    ok: (v, p) => v.v === 2 * p.d / (p.d / p.v1 + p.d / p.v2), sol: p => ({ v: 2 * p.d / (p.d / p.v1 + p.d / p.v2) }),
    texto: p => `$\\tfrac{${2 * p.d}}{${p.d / p.v1} + ${p.d / p.v2}} = ${2 * p.d / (p.d / p.v1 + p.d / p.v2)}$ km/h`, alto: () => 172, pie: 'Arrastra la velocidad media de todo el viaje.',
    dib(v, K, p, f) { const x = q => 24 + (q - p.v1) * 292 / (p.v2 - p.v1), t1 = p.d / p.v1, t2 = p.d / p.v2, u = 270 / (t1 + t2); return K.t(24, 20, `${p.d} km a ${p.v1} km/h`, 's ta', 'start') + K.t(316, 20, `${p.d} km a ${p.v2} km/h`, 's tg', 'end') + (f ? K.r(34, 34, t1 * u * Math.min(1, f * 2), 26, 'fa') + K.r(34 + t1 * u, 34, t2 * u * Math.max(0, f * 2 - 1), 26, 'fg') + K.f(f * 2 - 1, K.t(34 + t1 * u / 2, 52, `${t1} h`, 'ta') + K.t(34 + (t1 + t2 / 2) * u, 52, `${t2} h`, 'tg')) : K.r(34, 34, 135, 26, 'fa') + K.r(169, 34, 135, 26, 'fg') + K.t(169, 78, 'dos tramos de igual distancia', 's tm')) + K.l(24, 132, 316, 132, 'lm') + K.t(24, 160, p.v1, 's tm') + K.t(316, 160, p.v2, 's tm') + K.t(Math.max(44, Math.min(292, x(v.v))), 110, `${N(v.v)} km/h`, 'b') + K.f(f, K.c(x(2 * p.d / (t1 + t2)), 132, 6, 'fo')); },
    lee: (v, p) => `$${2 * p.d} \\text{ km en } ${p.d / p.v1 + p.d / p.v2} \\text{ h}$`, aviso: (v, p) => (v.v === (p.v1 + p.v2) / 2 ? 'Promediaste las velocidades, pero va más horas despacio.' : v.v > 2 * p.d / (p.d / p.v1 + p.d / p.v2) ? 'Es menos: pasa más tiempo yendo despacio.' : 'Es más: revisa las horas de cada tramo.'), bien: () => 'Toda la distancia entre todo el tiempo.',
  });

  // Tanque con dos llaves.
  const tanque = (K, a, b, f) => { const H = 128, y = 150, t = Math.min(1, a + b), A = a / (a + b || 1) * t; return K.r(112, y - H * A * f, 116, H * A * f, 'fa', 0) + K.r(112, y - H * t * f, 116, H * (t - A) * f, 'fg', 0) + K.r(112, y - H, 116, H, 'fn', 3) + (a + b > 1.001 && f >= 1 ? [106, 234].map(x => K.l(x, y - H + 6, x, y - H + 60, 'lf gr')).join('') : ''); };
  XG.figura('juntos-llenan', {
    ini: () => ({ t: 1 }), manijas: p => [{ k: 't', min: 1, max: p.max, paso: 1, et: 'horas' }],
    ok: (v, p) => v.t * (p.A + p.B) === p.A * p.B, sol: p => ({ t: p.A * p.B / (p.A + p.B) }), texto: p => `$\\tfrac{1}{${p.A}} + \\tfrac{1}{${p.B}} = \\tfrac{1}{${p.A * p.B / (p.A + p.B)}}$: $${p.A * p.B / (p.A + p.B)}$ h`,
    alto: () => 222, ms: 1900, pie: 'Mueve el reloj. Al comprobar se abren las dos llaves.',
    dib: (v, K, p, f) => tanque(K, v.t / p.A, v.t / p.B, f) + K.t(100, 50, `sola: ${p.A} h`, 's ta', 'end') + K.t(242, 50, `sola: ${p.B} h`, 's tg', 'start'),
    lee: (v, p) => `$\\tfrac{${R(v.t)}}{${p.A}} + \\tfrac{${R(v.t)}}{${p.B}} = \\tfrac{${R(v.t) * (p.A + p.B)}}{${p.A * p.B}}$`, aviso: (v, p) => (v.t === (p.A + p.B) / 2 ? 'El promedio no sirve: juntas tardan menos que la más rápida sola.' : v.t >= Math.min(p.A, p.B) ? 'Se riega: juntas tardan menos que la más rápida sola.' : v.t * (p.A + p.B) > p.A * p.B ? 'Se riega: ya estaba lleno.' : 'No alcanza a llenarse.'), bien: () => 'Se suma lo que cada una llena por hora.',
  });
  const sola = p => p.A * p.j / (p.A - p.j);
  XG.figura('segunda-llave', {
    ini: () => ({ B: 1 }), manijas: p => [{ k: 'B', min: 1, max: p.max, paso: 1, et: 'horas de la segunda, sola' }],
    ok: (v, p) => v.B === sola(p), sol: p => ({ B: sola(p) }), texto: p => `$\\tfrac{1}{${p.j}} - \\tfrac{1}{${p.A}} = \\tfrac{1}{${sola(p)}}$: $${sola(p)}$ h`,
    alto: () => 222, ms: 1900, pie: 'Mueve las horas de la segunda llave.',
    dib: (v, K, p, f) => tanque(K, p.j / p.A, p.j / v.B, f) + K.t(100, 50, `sola: ${p.A} h`, 's ta', 'end') + K.t(242, 50, 'sola: ?', 's tg', 'start') + K.t(170, 14, `juntas: ${p.j} h`, 's'),
    lee: (v, p) => `$\\tfrac{${p.j}}{${p.A}} + \\tfrac{${p.j}}{${R(v.B)}} ${eq(p.j / p.A + p.j / R(v.B))} ${N(p.j / p.A + p.j / R(v.B))} \\text{ tanques}$`, aviso: (v, p) => (v.B === p.A - p.j ? 'No se restan las horas: se resta lo que llenan por hora.' : v.B > sola(p) ? `Con las dos, en ${p.j} horas no se llenaría.` : `Con las dos, antes de ${p.j} horas ya se regaría.`), bien: p => 'Lo que llenan juntas en una hora, menos lo que llena la primera.',
  });

  // Distancia, velocidad o tiempo: el dato que falta de tres viajes.  params { viajes: [{ d, v, t, falta }] }
  const metasV = p => p.viajes.map(x => N(x[x.falta]));
  XG.rotula('tres-viajes', {
    slots: p => p.viajes.map((x, i) => ({ x: { d: 128, v: 210, t: 292 }[x.falta], y: 52 + i * 50, w: 66, h: 38 })), fichas: p => p.fichas, metas: metasV,
    texto: p => p.viajes.map(x => `$${x.v} \\cdot ${x.t} = ${x.d}$`).join(', '), alto: () => 182,
    fondo: (K, p) => K.t(128, 20, 'km', 's tm') + K.t(210, 20, 'km/h', 's tm') + K.t(292, 20, 'horas', 's tm') + p.viajes.map((x, i) => K.t(80, 57 + i * 50, x.n, 's', 'end') + [['d', 128], ['v', 210], ['t', 292]].filter(([k]) => k !== x.falta).map(([k, X]) => K.t(X, 57 + i * 50, N(x[k]))).join('')).join(''),
    aviso: (q, p) => { const i = p.viajes.findIndex((x, k) => q[k][0] !== N(x[x.falta])), x = p.viajes[i]; return x.falta === 'd' ? 'La distancia es velocidad por tiempo.' : x.falta === 't' ? 'El tiempo es distancia entre velocidad.' : 'La velocidad es distancia entre tiempo.'; }, bien: () => 'En los tres, velocidad por tiempo da la distancia.',
  });

  // En movimiento: el bus anda las horas que se le den y debe parar en la bandera.
  XG.tiros('lanza-viaje', {
    perilla: () => ({ et: 'Horas', min: 0, max: 20, lee: v => `${v} h` }), meta: t => t.r, alto: 112, ms: 1800,
    dib(t, v, K, p, f) { const xm = 250, x = v == null ? 40 : 40 + (xm - 40) * (v === t.r ? 1 : v < t.r ? 0.7 : 1.3) * f; return K.l(10, 90, 330, 90) + K.l(xm, 90, xm, 34, 'lo gr') + K.p([[xm, 34], [xm + 22, 42], [xm, 50]], 'fo') + (v == null ? '' : K.l(40, 96, x, 96, 'la gr') + K.t(40, 22, `${v} h`, 'b', 'start')) + carro(K, x, 88, f >= 1 && v !== t.r ? 'ff' : 'fA'); },
    falla: (t, v) => t.e?.[v] || (v > t.r ? 'Se pasó de la bandera.' : 'No alcanzó a llegar.'), cuenta: t => `$${t.c} = ${t.r}$ h`, pie: 'Estira las horas y suelta.',
  });

  // ------------------------------------------------------------------------------------------------ pu-pr-4 · porcentajes
  const regla = (K, L, p, q, cls) => K.r(25, 52, L, 40, 'fc') + K.r(25, 52, p / 100 * L, 40, cls || 'fa') + Array.from({ length: 11 }, (_, k) => K.l(25 + k * L / 10, 92, 25 + k * L / 10, k % 5 ? 97 : 102, 'lm')).join('');
  XG.figura('parte-barra', {
    ini: () => ({ q: 0 }), manijas: p => [lado('q', 0, p.total, p.paso, 25, 290 / p.total, 72)],
    ok: (v, p) => v.q * 100 === p.pct * p.total, sol: p => ({ q: p.pct * p.total / 100 }), texto: p => `$${p.pct / 100} \\cdot ${p.total} = ${p.pct * p.total / 100}$`, alto: () => 138, pie: 'Arrastra el borde de la parte.',
    dib: (v, K, p, f) => regla(K, 290, v.q / p.total * 100) + K.t(25, 40, '0', 's tm') + K.t(315, 40, p.total, 's tm') + (v.q > p.total * 0.08 && v.q < p.total * 0.9 ? K.t(25 + v.q / p.total * 290, 40, N(v.q), 'tg') : K.t(170, 22, N(v.q), 'tg')) + K.t(25, 120, '0 %', 's tm') + K.t(308, 120, '100 %', 's tm') + K.f(f, K.l(25 + p.pct * 2.9, 46, 25 + p.pct * 2.9, 104, 'lo gr') + K.t(25 + p.pct * 2.9, 122, `${p.pct} %`, 'to')),
    lee: (v, p) => `$\\tfrac{${R(v.q)}}{${p.total}} ${eq(v.q / p.total * 100)} ${N(R(v.q) / p.total * 100)}\\,\\%$`, aviso: (v, p) => (v.q === p.pct ? `${p.pct} es el porcentaje, no la cantidad.` : v.q * 100 > p.pct * p.total ? `Es más del ${p.pct} %.` : `Es menos del ${p.pct} %.`), bien: (v, p) => `El 10 % son ${N(p.total / 10)}: se arma con esas piezas.`,
  });
  XG.figura('porcentaje-barra', {
    ini: () => ({ p: 0 }), manijas: () => [lado('p', 0, 100, 5, 25, 2.9, 72)],
    ok: (v, p) => v.p * p.total === 100 * p.parte, sol: p => ({ p: 100 * p.parte / p.total }), texto: p => `$\\tfrac{${p.parte}}{${p.total}} \\cdot 100 = ${100 * p.parte / p.total}\\,\\%$`, alto: () => 138, pie: 'Arrastra hasta el porcentaje.',
    dib: (v, K, p, f) => regla(K, 290, v.p) + K.t(170, 22, `${p.parte} de ${p.total}`, 'tg') + K.t(25, 120, '0 %', 's tm') + K.t(308, 120, '100 %', 's tm') + (v.p > 10 && v.p < 86 ? K.t(25 + v.p * 2.9, 120, `${N(v.p)} %`, 'ta') : K.t(170, 120, `${N(v.p)} %`, 'ta')) + K.f(f, K.l(25 + p.parte / p.total * 290, 44, 25 + p.parte / p.total * 290, 100, 'lo gr') + K.t(25 + p.parte / p.total * 290, 40, p.parte, 'to')),
    lee: (v, p) => `$${N(v.p)}\\,\\% \\text{ de } ${p.total} = ${N(v.p * p.total / 100)}$`, aviso: (v, p) => (v.p === p.parte ? `${p.parte} es la cantidad; compárala con el total.` : v.p === 100 - 100 * p.parte / p.total ? 'Ese es el porcentaje de los que faltan.' : v.p * p.total > 100 * p.parte ? 'Ese porcentaje es más que la parte.' : 'Ese porcentaje es menos que la parte.'), bien: () => 'La parte arriba, el total abajo, por 100.',
  });
  XG.figura('total-barra', {
    ini: p => ({ T: p.max - 20 }), manijas: p => [lado('T', p.min, p.max, 5, 25, 290 / p.max, 72)],
    ok: (v, p) => v.T * p.pct === 100 * p.parte, sol: p => ({ T: 100 * p.parte / p.pct }), texto: p => `$${p.parte} \\div ${p.pct / 100} = ${100 * p.parte / p.pct}$`, alto: () => 138, pie: 'Arrastra el final de la barra: es el total.',
    dib(v, K, p, f) { const u = 290 / p.max, L = v.T * u; return K.r(25, 52, L, 40, 'fc') + K.r(25, 52, p.parte * u, 40, 'fg') + K.t(25 + p.parte * u / 2, 77, p.parte, 'tg') + K.t(25 + L, 40, N(v.T), 'ta') + K.f(f, K.l(25 + L * p.pct / 100, 46, 25 + L * p.pct / 100, 104, 'lo gr') + K.t(25 + L * p.pct / 100, 122, `${p.pct} % del tuyo`, 's to')); },
    lee: (v, p) => `$${p.pct}\\,\\% \\text{ de } ${N(v.T)} = ${N(v.T * p.pct / 100)}$`, aviso: (v, p) => (Math.abs(v.T - p.parte * p.pct / 100) < 2.6 ? `Le sacaste el ${p.pct} % a la parte, y ella ya es ese ${p.pct} %.` : v.T < p.parte ? 'El total no puede ser menor que la parte.' : Math.abs(v.T - p.parte * (1 + (100 - p.pct) / 100)) < 2.6 ? 'Le sumaste el porcentaje que falta a la parte; ese porcentaje es del total.' : v.T * p.pct > 100 * p.parte ? 'Ese total es muy grande.' : 'Ese total es muy chico.'), bien: (v, p) => `El ${p.pct} % de ${v.T} es ${p.parte}.`,
  });

  // Piezas de un total: se tocan las que arman un porcentaje.  params { total, pct, piezas }
  const armaP = (on, p) => p.piezas.reduce((s, x, i) => s + (on[i] ? x : 0), 0);
  const solP = p => { const n = p.piezas.length; for (let m = 1; m < 2 ** n; m++) { const on = p.piezas.map((_, i) => !!(m >> i & 1)); if (armaP(on, p) * 100 === p.pct * p.total) return on.map((x, i) => (x ? i : -1)).filter(i => i >= 0); } return null; };
  XG.marca('piezas-diez', {
    sitios: p => p.piezas.map((_, i) => ({ x: 50 + (i % 4) * 80, y: 78 + Math.floor(i / 4) * 54, w: 70, h: 44 })), cara: (K, p, i) => K.t(50 + (i % 4) * 80, 84 + Math.floor(i / 4) * 54, p.piezas[i], 'b'),
    fondo: (K, p) => K.r(25, 22, 290, 16, 'fc') + K.t(170, 16, `total: ${p.total}`, 's tm'), alto: () => 160, vale: (on, p) => armaP(on, p) * 100 === p.pct * p.total, sol: solP,
    aviso: (on, p) => (armaP(on, p) === p.pct ? `Juntan ${p.pct}, pero se pide el ${p.pct} % de ${p.total}.` : `Juntan ${armaP(on, p)}: ${armaP(on, p) * 100 > p.pct * p.total ? 'se pasa' : 'no alcanza'}. El 10 % son ${p.total / 10}.`),
    bien: p => `Juntan ${p.pct * p.total / 100}.`, texto: p => `${solP(p).map(i => p.piezas[i]).join(' + ')} $= ${p.pct * p.total / 100}$`, pie: 'Toca las piezas que lo arman.',
  });

  const metasD = p => { const a = p.total * p.p1 / 100, b = a * p.p2 / 100; return [N(a), N(b), `${N(b * 100 / p.total)} %`]; };
  XG.rotula('parte-de-la-parte', {
    slots: () => [0, 1, 2].map(i => ({ x: 62 + i * 108, y: 96, w: 96, h: 38 })), fichas: p => p.fichas, metas: metasD, texto: p => metasD(p).join(', '), alto: () => 142,
    fondo: (K, p, f) => K.r(25, 18, 290, 34, 'fc') + K.f(f, K.r(25, 18, 290 * p.p1 / 100, 34, 'fa') + K.r(25, 18, 290 * p.p1 * p.p2 / 10000, 34, 'fg')) + K.t(318, 66, `${p.total}`, 's tm', 'end') + p.et.map((t, i) => K.t(62 + i * 108, 134, t, 's tm')).join(''),
    aviso(q, p) { const m = metasD(p); return q[1][0] === N(p.total * p.p2 / 100) ? `El ${p.p2} % se toma de los ${m[0]}, no del total.` : q[2][0] === `${p.p1 + p.p2} %` ? 'Esos porcentajes no se suman: tienen totales distintos.' : 'Cada porcentaje se toma de su propio grupo.'; }, bien: () => 'El segundo porcentaje se toma de la primera parte.',
  });

  XG.marca('compara-porciento', {
    sitios: p => p.grupos.map((_, i) => ({ x: 90 + (i % 2) * 160, y: 34 + Math.floor(i / 2) * 60, w: 148, h: 50 })), cara: (K, p, i) => K.t(90 + (i % 2) * 160, 40 + Math.floor(i / 2) * 60, `${p.grupos[i][0]} de ${p.grupos[i][1]}`), alto: () => 190,
    sol: p => p.grupos.map((_, i) => i).filter(i => p.grupos[i][0] * 100 > p.mas * p.grupos[i][1]),
    aviso: (on, p) => (on.some((x, i) => x && p.grupos[i][0] * 100 <= p.mas * p.grupos[i][1]) ? `Uno de esos no pasa del ${p.mas} %: más gente no es más porcentaje.` : `Falta un grupo que pasa del ${p.mas} %.`),
    bien: p => p.grupos.filter(g => g[0] * 100 > p.mas * g[1]).map(g => `${g[0]} de ${g[1]} es ${N(g[0] / g[1] * 100)} %`).join('; ') + '.', texto: p => p.grupos.filter(g => g[0] * 100 > p.mas * g[1]).map(g => `${g[0]} de ${g[1]}`).join(', '), pie: 'Toca todos los grupos que pasan.',
  });

  // Se agrega agua hasta que el jugo sea el pct % de la mezcla.  v { w }
  XG.figura('mezcla-agua', {
    ini: () => ({ w: 0 }), manijas: p => [{ k: 'w', min: 0, max: p.max, paso: 10, en: v => [170, 168 - (p.jugo + v.w) * 140 / (p.jugo + p.max)], de: (x, y) => (168 - y) * (p.jugo + p.max) / 140 - p.jugo }],
    ok: (v, p) => p.jugo * 100 === p.pct * (p.jugo + v.w), sol: p => ({ w: p.jugo * 100 / p.pct - p.jugo }), texto: p => `mezcla $${p.jugo} \\div ${p.pct / 100} = ${p.jugo * 100 / p.pct}$; agua $${p.jugo * 100 / p.pct} - ${p.jugo} = ${p.jugo * 100 / p.pct - p.jugo}$`, alto: () => 188, pie: 'Arrastra el nivel de arriba para echar agua.',
    dib(v, K, p, f) { const u = 140 / (p.jugo + p.max); return K.r(120, 168 - p.jugo * u, 100, p.jugo * u, 'fg', 0) + K.r(120, 168 - (p.jugo + v.w) * u, 100, v.w * u, 'fa', 0) + K.r(120, 20, 100, 148, 'fn', 4) + K.t(110, 172 - p.jugo * u / 2, `jugo: ${p.jugo}`, 'tg', 'end') + (v.w > 12 ? K.t(230, 172 - (p.jugo + v.w / 2) * u, `agua: ${N(v.w)}`, 'ta', 'start') : '') + K.f(f, K.t(8, 22, `${N(p.jugo * 100 / (p.jugo + v.w))} %`, 'b tg', 'start')); },
    lee: (v, p) => `$\\tfrac{${p.jugo}}{${p.jugo + R(v.w)}} ${eq(p.jugo * 100 / (p.jugo + R(v.w)))} ${N(p.jugo * 100 / (p.jugo + R(v.w)))}\\,\\%$`, aviso: (v, p) => (v.w === p.jugo * 100 / p.pct ? 'Ese es el total de la mezcla: el jugo también cuenta.' : p.jugo * 100 > p.pct * (p.jugo + v.w) ? 'Quedó muy concentrado: falta agua.' : 'Quedó muy aguado.'), bien: (v, p) => `${p.jugo} de ${p.jugo + v.w} es el ${p.pct} %.`,
  });

  // --------------------------------------------------------------------------------- pu-pr-5 · aumentos, descuentos e IVA
  const bar = (K, y, x, u, cls, tcls, et, dentro = true) => K.t(20, y - 6, et, 's tm', 'start') + K.r(20, y, x * u, 30, cls) + (dentro && x * u > 46 ? K.t(20 + x * u / 2, y + 20, N(x), tcls) : K.t(20 + x * u + 18, y + 20, N(x), tcls, 'start'));
  const fac = c => 1 + c / 100, dice = c => `${c < 0 ? 'baja' : 'sube'} ${Math.abs(c)} %`;
  XG.figura('precio-nuevo', {
    ini: p => ({ b: p.a }), manijas: p => [lado('b', p.paso, p.max, p.paso, 20, 290 / p.max, 111)],
    ok: (v, p) => Math.abs(v.b - p.a * fac(p.c)) < 1e-6, sol: p => ({ b: p.a * fac(p.c) }), texto: p => `$${p.a} \\cdot ${N(fac(p.c))} = ${N(p.a * fac(p.c))}$`, alto: () => 140, pie: 'Arrastra el final de la barra.',
    dib: (v, K, p, f) => bar(K, 30, p.a, 290 / p.max, 'fg', 'tg', 'antes') + bar(K, 96, v.b, 290 / p.max, 'fa', 'ta', dice(p.c)) + K.f(f, K.l(20 + p.a * fac(p.c) * 290 / p.max, 88, 20 + p.a * fac(p.c) * 290 / p.max, 134, 'lo gr')),
    lee: (v, p) => `$${N(v.b)} \\div ${p.a} = ${N(v.b / p.a)} \\qquad \\text{factor: } ${N(fac(p.c))}$`, aviso: (v, p) => (v.b === p.a + p.c ? `Sumaste ${Math.abs(p.c)}, pero el ${Math.abs(p.c)} % de ${p.a} es ${N(p.a * Math.abs(p.c) / 100)}.` : v.b === p.a * Math.abs(p.c) / 100 ? 'Ese es solo el cambio.' : v.b > p.a * fac(p.c) ? 'Quedó muy caro.' : 'Quedó muy barato.'), bien: (v, p) => `Es multiplicar por ${N(fac(p.c))}.`,
  });
  XG.rotula('factor-cada', {
    slots: p => p.cambios.map((_, i) => ({ x: 270, y: 32 + i * 52, w: 88, h: 38 })), fichas: p => p.fichas, metas: p => p.cambios.map(c => `× ${N(fac(c))}`), texto: p => p.cambios.map(c => `${dice(c)}: $${N(fac(c))}$`).join(', '), alto: p => p.cambios.length * 52 + 10,
    fondo: (K, p, f) => p.cambios.map((c, i) => K.t(20, 37 + i * 52, dice(c), '', 'start') + K.r(118, 22 + i * 52, 50, 20, 'fc') + K.f(f, K.r(118, 22 + i * 52, 50 * fac(c), 20, 'fa'))).join(''),
    aviso: (q, p) => (p.cambios.some((c, i) => q[i][0] === `× ${N(Math.abs(c) / 100)}`) ? 'Ese número es solo el cambio: falta lo que ya había, el 1.' : 'El factor es 1 más o menos el porcentaje entre 100.'), bien: () => '1 más lo que sube, o 1 menos lo que baja.',
  });
  const dos = p => p.a * fac(p.c[0]) * fac(p.c[1]);
  XG.figura('dos-cambios', {
    ini: p => ({ b: p.a }), manijas: p => [lado('b', p.paso, p.max, p.paso, 20, 290 / p.max, 111)], ok: (v, p) => Math.abs(v.b - dos(p)) < 1e-6, sol: p => ({ b: dos(p) }),
    texto: p => `$${p.a} \\cdot ${N(fac(p.c[0]))} \\cdot ${N(fac(p.c[1]))} = ${N(dos(p))}$`, alto: () => 208, ms: 1900, pie: 'Arrastra el final de la segunda barra.',
    dib(v, K, p, f) { const u = 290 / p.max, m = p.a * fac(p.c[0]); return bar(K, 30, p.a, u, 'fg', 'tg', 'al comienzo') + bar(K, 96, v.b, u, 'fa', 'ta', `${dice(p.c[0])} y luego ${dice(p.c[1])}`) + K.f(f * 2, bar(K, 164, f < 0.5 ? p.a + (m - p.a) * f * 2 : m + (dos(p) - m) * (f * 2 - 1), u, 'ff', 'tf', f < 0.5 ? dice(p.c[0]) : dice(p.c[1]))); },
    lee: (v, p) => `$${N(fac(p.c[0]))} \\cdot ${N(fac(p.c[1]))} = ${N(fac(p.c[0]) * fac(p.c[1]))}$`, aviso: (v, p) => (v.b === p.a * (1 + (p.c[0] + p.c[1]) / 100) ? 'Sumaste los porcentajes; el segundo se toma del valor nuevo.' : v.b > dos(p) ? 'Queda en menos.' : 'Queda en más.'), bien: () => 'El segundo cambio se toma del valor nuevo.',
  });
  const unico = p => R((fac(p.c[0]) * fac(p.c[1]) - 1) * 100);
  XG.figura('cambio-unico', {
    ini: () => ({ x: 0 }), manijas: () => [{ k: 'x', min: -60, max: 60, paso: 5, et: 'un solo cambio (%)' }], ok: (v, p) => v.x === unico(p), sol: p => ({ x: unico(p) }),
    texto: p => `$${N(fac(p.c[0]))} \\cdot ${N(fac(p.c[1]))} = ${N(1 + unico(p) / 100)}$: ${dice(unico(p))}`, alto: () => 208, pie: 'Mueve la perilla: a la izquierda baja, a la derecha sube.',
    dib(v, K, p, f) { const u = 1.8; return bar(K, 24, 100, u, 'fg', 'tg', 'al comienzo') + (f ? bar(K, 84, 100 * (1 + v.x / 100 * f), u, 'fa', 'ta', `tu cambio: ${dice(R(v.x))}`) + K.f(f, K.l(20 + (100 + unico(p)) * u, 16, 20 + (100 + unico(p)) * u, 122, 'lo gr')) : K.r(20, 84, 180, 30, 'fc') + K.t(110, 104, '?', 'tm')); },
    lee: (v, p) => `$${N(fac(p.c[0]))} \\cdot ${N(fac(p.c[1]))} = ${N(1 + unico(p) / 100)} \\qquad \\text{tu factor: } ${N(1 + v.x / 100)}$`, aviso: (v, p) => (v.x === p.c[0] + p.c[1] ? 'Los porcentajes no se suman: se multiplican los factores.' : v.x > unico(p) ? 'Queda más abajo.' : 'Queda más arriba.'), bien: () => 'Un solo factor: el producto de los dos.',
  });
  const atras = (nombre, d) => XG.figura(nombre, {
    ini: p => ({ a: p.min }), manijas: p => [lado('a', p.min, p.max, p.paso, 20, 285 / p.max, 45)], ok: (v, p) => Math.abs(v.a * fac(p.c) - p.q) < 1e-6, sol: p => ({ a: R(p.q / fac(p.c) * 100) / 100 }), texto: p => `$${p.q} \\div ${N(fac(p.c))} = ${N(p.q / fac(p.c))}$`, alto: () => 196, pie: 'Arrastra la barra de arriba.',
    dib: (v, K, p, f) => bar(K, 30, v.a, 285 / p.max, 'fa', 'ta', d.antes) + bar(K, 96, p.q, 285 / p.max, 'fg', 'tg', d.despues(p)) + K.f(f, bar(K, 156, v.a * fac(p.c) * Math.max(0.02, f), 285 / p.max, 'ff', 'tf', `el tuyo, ${dice(p.c)}`) + K.l(20 + p.q * 285 / p.max, 90, 20 + p.q * 285 / p.max, 192, 'lo d')),
    lee: (v, p) => `$${N(v.a)} \\cdot ${N(fac(p.c))} = ${N(v.a * fac(p.c))}$`, aviso: (v, p) => (Math.abs(v.a - p.q * (1 - p.c / 100)) <= p.paso / 2 ? d.error : v.a * fac(p.c) > p.q ? 'Antes valía menos.' : 'Antes valía más.'), bien: (v, p) => `Para devolverse se divide entre ${N(fac(p.c))}.`,
  });
  atras('vuelta-atras', { antes: 'antes', despues: p => `quedó, después de bajar ${-p.c} %`, error: 'Le subiste el mismo porcentaje; ese porcentaje era del precio de antes.' });
  atras('sin-iva', { antes: 'sin IVA', despues: p => `con IVA del ${p.c} %`, error: 'Le quitaste el mismo porcentaje; el IVA se calculó sobre el precio sin IVA.' });

  const acaba = c => c.reduce((x, k) => x * fac(k), 100);
  XG.marca('mismo-final', {
    sitios: p => p.caminos.map((_, i) => ({ x: 170, y: 26 + i * 46, w: 300, h: 40 })), cara: (K, p, i) => K.t(170, 31 + i * 46, p.caminos[i].map(dice).join(' y luego ')), alto: p => p.caminos.length * 46 + 6,
    sol: p => p.caminos.map((_, i) => i).filter(i => Math.abs(acaba(p.caminos[i]) - p.meta) < 1e-6),
    aviso: (on, p) => (on.some((x, i) => x && Math.abs(acaba(p.caminos[i]) - p.meta) > 1e-6) ? 'Uno de esos no termina ahí: multiplica los factores.' : 'Falta un camino que termina en el mismo precio.'),
    bien: p => `Esos terminan en ${p.meta}.`, texto: p => p.caminos.filter(c => Math.abs(acaba(c) - p.meta) < 1e-6).map(c => c.map(dice).join(' y luego ')).join('; '), pie: 'Toca todos los que terminan ahí.',
  });
})();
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
//#archivo js/games/conteo-escena.js
// Ejercicios de «Conteo y combinatoria» (pu-co-1 a pu-co-5) con las escenas de la explicación: árboles, casillas, grupos, cuadrículas
// y calles. Armazones en js/games/figura-kit.js y js/games/logica-kit.js (spec 2026-11-24-ejercicios-explora).
(() => {
  const R = Math.round, C = ['fa', 'fg', 'ff', 'fo'];
  const fac = n => (n < 2 ? 1 : n * fac(n - 1));

  // Cuenta por casillas: se llena cada una con su número.  params { et, ops, metas, fichas, mira: [aviso por casilla], trampas?, ok }
  //   (metas en el orden de las casillas; ops: lo que va entre casilla y casilla)
  function cuenta(name, alto, escena) {
    const ancho = p => Math.min(84, 324 / p.et.length - 18), X = (p, i) => 170 + (i - (p.et.length - 1) / 2) * (324 / p.et.length);
    XG.rotula(name, {
      slots: p => p.et.map((_, i) => ({ x: R(X(p, i)), y: alto + 22, w: R(ancho(p)), h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => alto + 64,
      texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '),
      fondo: (K, p, f) => escena(K, p, f) + p.et.map((t, i) => K.t(X(p, i), alto + 58, t, 's tm') + (p.ops?.[i] ? K.t((X(p, i) + X(p, i + 1)) / 2, alto + 28, p.ops[i], 'b') : '')).join(''),
      aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
      bien: p => p.ok,
    });
  }
  const persona = (K, x, y, cls, t) => K.c(x, y, 12, cls) + (t ? K.t(x, y + 5, t, 's') : '');
  const gente = (K, n, y, sel = 0) => Array.from({ length: n }, (_, i) => persona(K, 170 + (i - (n - 1) / 2) * Math.min(32, 300 / n), y, i < sel ? 'fa' : 'fc', 'ABCDEFGHIJKL'[i])).join('');
  const cajon = (K, n, y, w = 46) => Array.from({ length: n }, (_, i) => K.r(170 + (i - n / 2) * (w + 6) + 3, y, w, 44, 'fc', 8)).join('');

  // Frases que se tocan.  params { casos: [{ t, si }], no, falta, ok }
  function frases(name, pie) {
    const si = p => p.casos.map((_, i) => i).filter(i => p.casos[i].si);
    XG.marca(name, {
      sitios: p => p.casos.map((_, i) => ({ x: 170, y: 24 + i * 44, w: 324, h: 38 })), cara: (K, p, i) => K.t(170, 29 + i * 44, p.casos[i].t, 's'), alto: p => p.casos.length * 44 + 6,
      sol: si, aviso: (on, p) => (on.some((x, i) => x && !p.casos[i].si) ? p.no : p.falta), bien: p => p.ok, texto: p => si(p).map(i => p.casos[i].t).join('; '), pie,
    });
  }
  // Fichas cortas que se tocan.  params { fichas, … }
  function fichas(name, vale, d) {
    const si = p => p.fichas.map((_, i) => i).filter(i => vale(p.fichas[i], p));
    XG.marca(name, {
      sitios: p => p.fichas.map((_, i) => ({ x: 62 + (i % 3) * 108, y: d.y + Math.floor(i / 3) * 54, w: 96, h: 44 })), cara: (K, p, i) => K.t(62 + (i % 3) * 108, d.y + 6 + Math.floor(i / 3) * 54, p.fichas[i], 'b'),
      alto: p => d.y + Math.ceil(p.fichas.length / 3) * 54 - 24, fondo: d.fondo, sol: si, aviso: (on, p) => (on.some((x, i) => x && !vale(p.fichas[i], p)) ? d.no(p.fichas[on.findIndex((x, i) => x && !vale(p.fichas[i], p))], p) : d.falta), bien: d.bien, texto: p => si(p).map(i => p.fichas[i]).join(', '), pie: d.pie,
    });
  }
  // Casillas de una cuadrícula que se tocan.
  function celdas(name, d) {
    const u = p => Math.min(d.max || 40, 316 / p.cols), x0 = p => (d.x0 ?? 170 - p.cols * u(p) / 2), y0 = d.y0 ?? 10;
    const si = p => Array.from({ length: p.filas * p.cols }, (_, i) => i).filter(i => d.vale(Math.floor(i / p.cols), i % p.cols, p));
    XG.marca(name, {
      sitios: p => Array.from({ length: p.filas * p.cols }, (_, i) => ({ x: x0(p) + (i % p.cols + 0.5) * u(p), y: y0 + (Math.floor(i / p.cols) + 0.5) * u(p), w: u(p) - 4, h: u(p) - 4 })),
      cara: (K, p, i) => K.t(x0(p) + (i % p.cols + 0.5) * u(p), y0 + (Math.floor(i / p.cols) + 0.5) * u(p) + 5, d.cara ? d.cara(Math.floor(i / p.cols), i % p.cols, p) : '', d.cls || ''),
      fondo: (K, p) => (d.fondo ? d.fondo(K, p, x0(p), y0, u(p)) : ''), alto: p => y0 + p.filas * u(p) + 6, sol: si, nombre: d.nombre,
      aviso(on, p) { const s = si(p), mal = on.findIndex((x, i) => x && !s.includes(i)); return mal >= 0 ? d.no(Math.floor(mal / p.cols), mal % p.cols, p) : d.falta(p); }, bien: d.bien, texto: p => `son ${si(p).length}`, pie: d.pie,
    });
  }
  // En movimiento: el ascensor sube el número de pisos que se le dé y debe parar en el de la respuesta.
  function ascensor(name, max, paso = 1, avisos = ['Subió de más: se contó algo repetido o de sobra.', 'Le faltó subir: quedaron casos sin contar.']) {
    XG.tiros(name, {
      perilla: () => ({ et: 'Cantidad', min: 0, max: max / paso, cara: v => v * paso, lee: v => `${v * paso}` }), meta: t => t.r / paso, alto: 150, ms: 1600,
      dib(t, v, K, p, f) {
        const m = t.r / paso, k = v == null ? 0 : (v === m ? 1 : v < m ? 0.68 : 1.3) * f, y = q => 128 - q * 78; let h = K.l(136, 8, 136, 144, 'lm') + K.l(204, 8, 204, 144, 'lm');
        for (let i = 0; i < 7; i++) h += K.l(136, 128 - i * 20, 130, 128 - i * 20, 'lm') + K.l(204, 128 - i * 20, 210, 128 - i * 20, 'lm');
        return h + K.l(210, y(1), 262, y(1), f >= 1 && v === m ? 'lo gr' : 'lg d gr') + K.t(270, y(1) + 5, 'aquí', 's tm', 'start') + K.l(170, 4, 170, y(k) - 16, 'lm') + K.r(142, y(k) - 16, 56, 32, f >= 1 && v !== m ? 'ff' : f >= 1 ? 'fo' : 'fa', 5) + K.t(170, y(k) + 6, v == null ? '' : v * paso, 'b');
      },
      falla: (t, v) => t.e?.[v * paso] || avisos[v * paso > t.r ? 0 : 1], cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta tu cuenta y suelta: el ascensor sube.',
    });
  }
  Object.assign(XG, { cuenta, ascensor });   // los usan otros mundos
  ascensor('sube-arbol', 40); ascensor('sube-orden', 150, 5); ascensor('sube-grupo', 48); ascensor('sube-casos', 40); ascensor('sube-figuras', 44);

  // -------------------------------------------------------------------------------------- pu-co-1 · multiplicar o sumar
  // Árbol: a ramas, cada una se abre en n, y cada una en c.  v { n }
  XG.figura('arbol-ramas', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: p.et }], ok: (v, p) => p.a * v.n * p.c === p.total, sol: p => ({ n: p.total / (p.a * p.c) }),
    texto: p => `$${p.a} \\cdot ${p.total / (p.a * p.c)} \\cdot ${p.c} = ${p.total}$`, alto: () => 236, ms: 1900, pie: 'Mueve la perilla. Al comprobar se abre todo el árbol.',
    dib(v, K, p, f) {
      const n = R(v.n); let h = K.c(22, 92, 6, 'fk');
      for (let i = 0; i < p.a; i++) {
        const y = 92 + (i - (p.a - 1) / 2) * (164 / p.a); h += K.l(22, 92, 88, y, 'lm') + K.c(88, y, 8, C[i]);
        if (f) for (let j = 0; j < n; j++) { const yy = y + (j - (n - 1) / 2) * (164 / p.a / n); h += K.f(f * 2, K.l(96, y, 180, yy, 'lm') + K.c(180, yy, Math.min(6, 60 / p.a / n), C[i])); for (let k = 0; k < p.c; k++) { const z = yy + (k - (p.c - 1) / 2) * (164 / p.a / n / p.c); h += K.f(f * 2 - 1, K.l(186, yy, 262, z, 'lm') + K.c(264, z, Math.min(2.4, 60 / (p.a * n * p.c)), C[i])); } }
        else h += K.t(112, y + 5, '…', 'tm', 'start');
      }
      return h + K.f(f * 2 - 1, K.t(284, 98, p.a * n * p.c, 'b ta', 'start'));
    },
    lee: (v, p) => `$${p.a} \\cdot ${R(v.n)} \\cdot ${p.c} = ${p.a * R(v.n) * p.c}$`,
    aviso: (v, p) => (p.a + v.n + p.c === p.total ? 'Sumaste; las tres decisiones se toman juntas y se multiplican.' : p.a * v.n === p.total ? 'Faltó la última decisión, que abre más ramas.' : p.a * v.n * p.c > p.total ? 'Salen más combinaciones.' : 'Salen menos combinaciones.'), bien: (v, p) => `${p.a * v.n * p.c} puntas en el árbol.`,
  });
  frases('se-multiplica', 'Toca todas las que se multiplican.');
  cuenta('placa-casillas', 80, (K, p) => K.r(60, 14, 220, 58, 'fc', 10) + p.modelo.map((t, i) => K.t(170 + (i - (p.modelo.length - 1) / 2) * 56, 52, t, 'b ta')).join(''));
  cuenta('tira-colores', 80, (K, p, f) => p.modelo.map((_, i) => K.r(170 + (i - p.modelo.length / 2) * 54, 16, 54, 54, f ? p.modelo[i] : 'fc', 0)).join(''));
  celdas('rejilla-permitida', {
    max: 52, x0: 100, y0: 30, vale: (r, c, p) => !p.veta.some(([a, b]) => a === r && b === c), fondo: (K, p, x, y, u) => p.ef.map((t, i) => K.t(x - 8, y + (i + 0.5) * u + 5, t, 's', 'end')).join('') + p.ec.map((t, i) => K.t(x + (i + 0.5) * u, y - 8, t, 's')).join(''),
    nombre: (p, i) => `${p.ef[Math.floor(i / p.cols)]}, ${p.ec[i % p.cols]}`, no: (r, c, p) => `${p.ef[r]} con ${p.ec[c]} no está permitido.`, falta: () => 'Falta alguna: recorre fila por fila.', bien: p => `De ${p.filas} por ${p.cols}, ${p.filas * p.cols}, se quitan ${p.veta.length}.`, pie: 'Toca todas las que se pueden.',
  });
  XG.figura('interruptores', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'interruptores' }], ok: (v, p) => 2 ** v.n === p.total, sol: p => ({ n: Math.log2(p.total) }), texto: p => `$2^{${Math.log2(p.total)}} = ${p.total}$`, alto: () => 172, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => Array.from({ length: R(v.n) }, (_, i) => { const x = 170 + (i - (R(v.n) - 1) / 2) * Math.min(36, 300 / p.max); return K.r(x - 10, 22, 20, 38, 'fc', 10) + K.c(x, i % 2 ? 50 : 32, 7, i % 2 ? 'fM' : 'fA') + K.f(f * R(v.n) - i, K.t(x, 84, 2 ** (i + 1), 's ta')); }).join(''),
    lee: v => `$2^{${R(v.n)}} = ${2 ** R(v.n)}$`, aviso: (v, p) => (2 * v.n === p.total ? 'No se suman: cada uno duplica los estados.' : 2 ** v.n > p.total ? 'Salen más estados: cada interruptor los duplica.' : 'Salen menos estados: cada interruptor los duplica.'), bien: () => 'Cada interruptor duplica lo que había.',
  });
  cuenta('rutas-tramos', 106, (K, p, f) => { const A = [34, 60], B = [170, 24], Z = [306, 60], arco = (P, Q, n, cls, abajo) => Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * 13, mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2 + (abajo ? 34 : 0) + d; return `<path class="xl ${cls}" d="M${P} Q${mx} ${my} ${Q}"/>`; }).join(''); return arco(A, B, p.ab, 'la') + arco(B, Z, p.bz, 'lg') + arco(A, Z, p.az, 'lf', true) + [[A, 'A'], [B, 'B'], [Z, 'C']].map(([q, t]) => K.c(...q, 13, 'fc') + K.t(q[0], q[1] + 5, t)).join(''); });

  // ------------------------------------------------------------------------------------------------ pu-co-2 · ordenar
  cuenta('fila-factorial', 70, (K, p) => Array.from({ length: p.et.length - 1 }, (_, i) => K.r(170 + (i - (p.et.length - 1) / 2) * 40 + 6, 12, 28, 50, C[i % 4], 4)).join(''));
  cuenta('podio-puestos', 84, (K, p) => gente(K, p.n, 24) + K.r(100, 58, 44, 26, 'fg', 3) + K.r(148, 46, 44, 38, 'fa', 3) + K.r(196, 64, 44, 20, 'ff', 3) + K.t(122, 76, '2', 's') + K.t(170, 70, '1', 's') + K.t(218, 79, '3', 's'));
  const junta = s => [...s].sort().join('');
  fichas('palabras-distintas', (t, p) => junta(t) === junta(p.letras), {
    y: 96, fondo: (K, p) => [...p.letras].map((l, i) => K.r(170 + (i - p.letras.length / 2) * 44 + 2, 14, 40, 44, 'fa', 8) + K.t(170 + (i - (p.letras.length - 1) / 2) * 44, 42, l, 'b')).join(''),
    no: (t, p) => `«${t}» no lleva las mismas letras: cuenta cuántas hay de cada una.`, falta: 'Falta una: corre de lugar la letra que no se repite.', bien: p => `Son ${fac(p.letras.length)} órdenes entre ${fac(2)}: las repetidas no cambian la palabra.`, pie: 'Toca todas las palabras que salen de esas letras.',
  });
  cuenta('repetidas-divide', 70, (K, p) => { const vis = {}; return [...p.palabra].map((l, i) => { const rep = [...p.palabra].filter(x => x === l).length > 1; return K.r(170 + (i - p.palabra.length / 2) * 42 + 2, 14, 38, 44, rep ? (vis[l] ||= C[Object.keys(vis).length]) : 'fc', 8) + K.t(170 + (i - (p.palabra.length - 1) / 2) * 42, 42, l, 'b'); }).join(''); });
  cuenta('paquete-juntos', 74, (K, p, f) => Array.from({ length: p.n }, (_, i) => K.r(170 + (i - p.n / 2) * 42 + 3, 18, 36, 42, i < p.k ? 'fa' : 'fc', 6)).join('') + K.f(0.4 + 0.6 * f, K.r(170 - p.n / 2 * 42 - 2, 11, p.k * 42 + 3, 56, 'fn gr', 12)));
  cuenta('casilla-exigente', 74, (K, p) => K.t(170, 22, p.digitos.join('   '), 'ta') + cajon(K, p.cifras, 30));
  XG.figura('cuantos-candidatos', {
    ini: () => ({ n: 2 }), manijas: p => [{ k: 'n', min: 2, max: p.max, paso: 1, et: 'candidatos' }], ok: (v, p) => v.n * (v.n - 1) === p.total, sol(p) { for (let n = 2; n <= p.max; n++) if (n * (n - 1) === p.total) return { n }; return null; },
    texto(p) { const n = (1 + Math.sqrt(1 + 4 * p.total)) / 2; return `$${n} \\cdot ${n - 1} = ${p.total}$`; }, alto: () => 190, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => gente(K, R(v.n), 28) + p.cargos.map((t, i) => K.r(76 + i * 106, 58, 82, 44, 'fc', 8) + K.t(117 + i * 106, 118, t, 's tm') + K.f(f * 2 - i, K.t(117 + i * 106, 87, R(v.n) - i, 'b ta'))).join(''),
    lee: v => `$${R(v.n)} \\cdot ${R(v.n) - 1} = ${R(v.n) * (R(v.n) - 1)}$`, aviso: (v, p) => (2 * v.n === p.total ? 'No se suma: cada quien puede ir con cada otro.' : v.n * (v.n - 1) > p.total ? 'Habría más repartos.' : 'Habría menos repartos.'), bien: () => 'El segundo cargo tiene una opción menos.',
  });

  // ------------------------------------------------------------------------------------------------ pu-co-3 · escoger
  fichas('mismo-grupo', (t, p) => junta(t) === junta(p.grupo), {
    y: 86, fondo: (K, p) => K.t(170, 18, 'grupo', 's tm') + [...p.grupo].map((l, i) => persona(K, 170 + (i - (p.grupo.length - 1) / 2) * 34, 42, 'fa', l)).join(''),
    no: (t, p) => (new Set(t).size < t.length ? `En «${t}» alguien está repetido.` : `«${t}» tiene a otra persona.`), falta: 'Falta una: son las mismas personas en otro orden.', bien: () => 'Mismas personas en otro orden: es un solo grupo.', pie: 'Toca todas las que son ese mismo grupo.',
  });
  frases('orden-no-importa', 'Toca todas en las que el orden no importa.');
  cuenta('divide-ordenes', 62, (K, p) => gente(K, p.n, 34, p.k));
  cuenta('elige-deja', 62, (K, p) => gente(K, p.n, 34, p.k));
  cuenta('comite-mixto', 84, (K, p) => Array.from({ length: p.a }, (_, i) => persona(K, 170 + (i - (p.a - 1) / 2) * 34, 22, 'fa')).join('') + Array.from({ length: p.b }, (_, i) => persona(K, 170 + (i - (p.b - 1) / 2) * 34, 60, 'fg')).join(''));
  cuenta('con-o-sin', 62, (K, p) => persona(K, 60, 34, 'ff', 'Ana') + Array.from({ length: p.n - 1 }, (_, i) => persona(K, 110 + i * 32, 34, 'fc', 'BCDEFGH'[i])).join(''));
  const puntos = (K, n, cy, r) => Array.from({ length: n }, (_, i) => K.at(170, cy, r, 90 + i * 360 / n));
  const lineas = (K, P, salta) => { let h = ''; const n = P.length; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!salta || (j - i > 1 && !(i === 0 && j === n - 1))) h += K.l(...P[i], ...P[j], 'lr'); return h; };
  XG.figura('cuantos-saludos', {
    ini: () => ({ n: 3 }), manijas: p => [{ k: 'n', min: 3, max: p.max, paso: 1, et: 'personas' }], ok: (v, p) => v.n * (v.n - 1) / 2 === p.total, sol: p => ({ n: (1 + Math.sqrt(1 + 8 * p.total)) / 2 }),
    texto(p) { const n = (1 + Math.sqrt(1 + 8 * p.total)) / 2; return `$\\tfrac{${n} \\cdot ${n - 1}}{2} = ${p.total}$`; }, alto: () => 240, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const P = puntos(K, R(v.n), 88, 72); return K.f(f, lineas(K, P)) + P.map(q => K.c(...q, 8, 'fa')).join(''); },
    lee: v => `$\\tfrac{${R(v.n)} \\cdot ${R(v.n) - 1}}{2} = ${R(v.n) * (R(v.n) - 1) / 2}$`, aviso: (v, p) => (v.n * (v.n - 1) / 2 < p.total && (v.n + 1) * v.n >= p.total ? 'Cada saludo es de dos personas: así salen menos.' : v.n * (v.n - 1) / 2 > p.total ? 'Se saludarían más veces.' : 'Se saludarían menos veces.'), bien: () => 'Cada pareja se saluda una sola vez.',
  });

  // -------------------------------------------------------------------------------------- pu-co-4 · casos y complemento
  celdas('cruce-numeros', { max: 39, vale: (r, c, p) => { const n = r * p.cols + c + 1; return n % p.a === 0 || n % p.b === 0; }, cara: (r, c, p) => r * p.cols + c + 1, no: (r, c, p) => `El ${r * p.cols + c + 1} no es múltiplo de ${p.a} ni de ${p.b}.`, falta: () => 'Falta alguno: recorre los de un número y luego los del otro.', bien: p => `Los múltiplos de ambos, como el ${p.ambos}, se pintan una sola vez.`, pie: 'Toca todos los que cumplen.' });
  cuenta('suma-y-resta', 92, (K, p, f) => K.c(146, 48, 46, 'fa') + K.c(194, 48, 46, 'fg') + K.t(122, 53, p.ea, 's') + K.t(218, 53, p.eb, 's') + K.t(170, 53, 'ambos', 's'));
  XG.figura('cruce-barras', {
    ini: () => ({ x: 0 }), manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'están en los dos grupos' }], ok: (v, p) => p.a + p.b - v.x === p.total, sol: p => ({ x: p.a + p.b - p.total }), texto: p => `$${p.a} + ${p.b} - ${p.total} = ${p.a + p.b - p.total}$`, alto: () => 206, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const u = 300 / (p.a + p.b), x = f ? v.x : 0; return K.r(20, 26, p.a * u, 26, 'fa') + K.t(26, 44, `${p.a} ${p.ea}`, 's ta', 'start') + K.r(20 + (p.a - x * f) * u, 80, p.b * u, 26, 'fg') + K.t(14 + (p.a + p.b - x * f) * u, 98, `${p.b} ${p.eb}`, 's tg', 'end') + K.f(f, K.r(20 + (p.a - x) * u, 26, x * u, 80, 'fn d') + K.l(20 + p.total * u, 18, 20 + p.total * u, 124, 'lo gr') + K.t(20 + p.total * u, 138, `${p.total} en total`, 's to')); },
    lee: (v, p) => `$${p.a} + ${p.b} - ${R(v.x)} = ${p.a + p.b - R(v.x)}$`, aviso: (v, p) => (p.a + p.b - v.x > p.total ? 'Quedarían más personas de las que hay: hay más en los dos.' : 'Quedarían menos personas de las que hay: hay menos en los dos.'), bien: () => 'Lo que sobra al sumar se contó dos veces.',
  });
  cuenta('todos-ninguno', 74, (K, p) => cajon(K, p.puestos, 18));
  celdas('ruletas-alguno', { max: 42, x0: 110, y0: 30, vale: (r, c, p) => r + 1 === p.n || c + 1 === p.n, cara: (r, c) => `${r + 1}${c + 1}`, fondo: (K, p, x, y, u) => K.t(x + p.cols * u / 2, 16, 'segunda ruleta', 's tm') + K.t(x - 12, y + p.filas * u / 2 + 5, 'primera', 's tm', 'end'), no: (r, c, p) => `En ${r + 1}${c + 1} no sale ningún ${p.n}.`, falta: p => `Falta alguno: el ${p.n} puede salir en la primera, en la segunda o en las dos.`, bien: p => `$${p.filas * p.cols} - ${(p.filas - 1) * (p.cols - 1)} = ${p.filas + p.cols - 1}$`.replace(/\$/g, ''), pie: 'Toca todos los resultados que cumplen.' });
  cuenta('parte-casos', 74, (K, p) => K.t(170, 22, p.digitos.join('   '), 'ta') + cajon(K, p.cifras, 30));
  frases('lo-contrario', 'Toca todas las que dicen lo contrario.');

  // ------------------------------------------------------------------------------------------- pu-co-5 · figuras y caminos
  const malla = (K, f, c, u, y) => { let h = ''; for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) h += K.r(170 + (j - c / 2) * u, y + i * u, u, u, 'fc', 0); return h; };
  cuenta('cuadrados-tamano', 112, (K, p, f) => malla(K, p.f, p.c, 32, 8) + K.f(f, K.r(170 - p.c / 2 * 32 + 2, 10, 60, 60, 'fa', 3)));
  celdas('donde-cabe', { max: 54, vale: (r, c, p) => r + p.s <= p.filas && c + p.s <= p.cols, no: (r, c, p) => 'Desde esa casilla, el cuadrado se sale de la cuadrícula.', falta: () => 'Cabe en otro lugar: córrelo a lo ancho y a lo alto.', bien: p => `Cabe en ${p.cols - p.s + 1} lugares a lo ancho y ${p.filas - p.s + 1} a lo alto.`, pie: 'Toca cada casilla que puede ser su esquina de arriba a la izquierda.', nombre: (p, i) => `fila ${Math.floor(i / p.cols) + 1}, columna ${i % p.cols + 1}` });
  XG.figura('lados-diagonales', {
    ini: () => ({ n: 4 }), manijas: p => [{ k: 'n', min: 3, max: p.max, paso: 1, et: 'lados' }], ok: (v, p) => v.n * (v.n - 3) / 2 === p.total, sol: p => ({ n: (3 + Math.sqrt(9 + 8 * p.total)) / 2 }),
    texto(p) { const n = (3 + Math.sqrt(9 + 8 * p.total)) / 2; return `$\\tfrac{${n} \\cdot ${n - 3}}{2} = ${p.total}$`; }, alto: () => 240, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const P = puntos(K, R(v.n), 88, 76); return K.f(f, lineas(K, P, true)) + K.p(P, 'fn') + P.map(q => K.c(...q, 4, 'fk')).join(''); },
    lee: v => `$\\tfrac{${R(v.n)} \\cdot ${R(v.n) - 3}}{2} = ${R(v.n) * (R(v.n) - 3) / 2}$`, aviso: (v, p) => (v.n * (v.n - 3) === p.total ? 'Cada diagonal tiene dos puntas: la contaste dos veces.' : v.n * (v.n - 3) / 2 > p.total ? 'Salen más diagonales.' : 'Salen menos diagonales.'), bien: v => `De cada vértice salen ${v.n - 3}, y cada una se comparte entre dos.`,
  });
  // Calles con una esquina cerrada; se llenan las que faltan.  params { a, b, cierra: [x, y], faltan: [[x, y]] }
  const caminos = p => { const m = {}; for (let y = 0; y <= p.b; y++) for (let x = 0; x <= p.a; x++) m[`${x},${y}`] = p.cierra[0] === x && p.cierra[1] === y ? 0 : x + y === 0 ? 1 : (m[`${x - 1},${y}`] || 0) + (m[`${x},${y - 1}`] || 0); return m; };
  const EX = (p, x) => 170 + (x - p.a / 2) * 84, EY = y => 166 - y * 62;
  XG.rotula('esquina-cerrada', {
    slots: p => p.faltan.map(([x, y]) => ({ x: R(EX(p, x)), y: EY(y), w: 48, h: 36 })), fichas: p => p.fichas, metas: p => p.faltan.map(q => String(caminos(p)[q.join()])), texto: p => `${p.faltan.map(q => caminos(p)[q.join()]).join(', ')}`, alto: () => 194,
    fondo(K, p) { let h = ''; const m = caminos(p); for (let x = 0; x <= p.a; x++) h += K.l(EX(p, x), EY(0), EX(p, x), EY(p.b), 'lm'); for (let y = 0; y <= p.b; y++) h += K.l(EX(p, 0), EY(y), EX(p, p.a), EY(y), 'lm'); for (let y = 0; y <= p.b; y++) for (let x = 0; x <= p.a; x++) { if (p.faltan.some(q => q[0] === x && q[1] === y)) continue; const c = p.cierra[0] === x && p.cierra[1] === y; h += K.c(EX(p, x), EY(y), 14, c ? 'ff' : 'fc') + K.t(EX(p, x), EY(y) + 5, c ? '✗' : x + y === 0 ? 'A' : m[`${x},${y}`], c ? 'tf' : 's'); } return h; },
    aviso(q, p) { const m = caminos(p), i = p.faltan.findIndex((e, k) => q[k][0] !== String(m[e.join()])), [x, y] = p.faltan[i]; return (p.cierra[0] === x - 1 && p.cierra[1] === y) || (p.cierra[0] === x && p.cierra[1] === y - 1) ? 'Por la esquina cerrada no llega nadie: aporta 0.' : 'Suma lo que llega desde la izquierda y desde abajo.'; }, bien: () => 'La esquina cerrada aporta 0 a sus vecinas.',
  });
  cuenta('tira-larga', 62, (K, p, f) => malla(K, 1, p.n, 36, 14) + K.f(f, K.r(170 - p.n / 2 * 36 + 3, 17, 66, 30, 'fa', 4)));
  XG.figura('triangulos-abanico', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'triángulos pequeños' }], ok: (v, p) => v.n * (v.n + 1) / 2 === p.total, sol: p => ({ n: (-1 + Math.sqrt(1 + 8 * p.total)) / 2 }),
    texto(p) { const n = (-1 + Math.sqrt(1 + 8 * p.total)) / 2; return `$${Array.from({ length: n }, (_, i) => n - i).join(' + ')} = ${p.total}$`; }, alto: () => 232, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const n = R(v.n), T = [170, 12], X = i => 50 + i * 240 / n; let h = ''; for (let i = 0; i < n; i++) h += K.p([T, [X(i), 140], [X(i + 1), 140]], 'fc'); return h + K.f(f, Array.from({ length: n }, (_, k) => K.t(50 + (k + 0.5) * 240 / n, 162, n - k, 's ta') + (k ? K.t(50 + k * 240 / n, 162, '+', 's tm') : '')).join('')); },
    lee: v => { const n = R(v.n); return `$${Array.from({ length: n }, (_, i) => n - i).join(' + ')} = ${n * (n + 1) / 2}$`; }, aviso: (v, p) => (v.n === p.total ? 'Faltó contar los grandes, que juntan varios pequeños.' : v.n * (v.n + 1) / 2 > p.total ? 'Salen más triángulos: los grandes también cuentan.' : 'Salen menos triángulos.'), bien: () => 'De un pedazo, de dos pedazos, de tres… hasta el grande.',
  });
  fichas('palabra-camino', (t, p) => [...t].filter(x => x === 'E').length === p.e && [...t].filter(x => x === 'N').length === p.n, {
    y: 128, fondo(K, p) { let h = ''; const u = 30, x0 = 170 - p.e * u / 2, y0 = 92; for (let i = 0; i <= p.e; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 - p.n * u, 'lm'); for (let j = 0; j <= p.n; j++) h += K.l(x0, y0 - j * u, x0 + p.e * u, y0 - j * u, 'lm'); return h + K.c(x0, y0, 5, 'fA') + K.c(x0 + p.e * u, y0 - p.n * u, 5, 'fF') + K.t(x0 - 12, y0 + 6, 'A') + K.t(x0 + p.e * u + 14, y0 - p.n * u + 6, 'B'); },
    no: (t, p) => { const e = [...t].filter(x => x === 'E').length; return `«${t}» camina ${e} al este y ${t.length - e} al norte: no llega a B.`; }, falta: 'Falta uno: son las mismas cuadras en otro orden.', bien: p => `Todos tienen ${p.e} E y ${p.n} N; solo cambia el orden.`, pie: 'Toca todos los que llegan de A hasta B.',
  });
})();
;
//#archivo js/games/trig-escena.js
// Ejercicios de Trigonometría con las escenas de la explicación (spec 2026-11-25-explora-algebra-trigonometria): la rueda, la ola,
// el triángulo, el sector, el plano y la flor. Va después de conteo-escena.js. Tres armazones:
//   rueda(nombre, n)   n puntos que se arrastran por la rueda.   params { metas: [grados…], ini?, paso?, radio?, mira, ok }
//   mueve(nombre, d)   perillas que mueven una escena.           params { ks: [[clave, min, max, rótulo, paso?]…], v, meta, …, mira, ok }
//   XG.cuenta          fichas que arman la cuenta junto a una escena.
(() => {
  const rad = g => g * Math.PI / 180, R = Math.round;
  const XC = 170, YC = 116, RR = 84;
  // Con lo que se esconde mientras se responde: las proyecciones salen al comprobar.
  const disco = (K, f) => K.l(XC - RR - 16, YC, XC + RR + 16, YC, 'lm') + K.l(XC, YC - RR - 16, XC, YC + RR + 16, 'lm') + K.arc(XC, YC, RR, 0, 360, 'lm') + Array.from({ length: 24 }, (_, i) => { const a = K.at(XC, YC, RR - 4, i * 15), b = K.at(XC, YC, RR + 4, i * 15); return K.l(...a, ...b, 'ls'); }).join('');
  const radio = (K, g, cls, f, proy) => { const [x, y] = K.at(XC, YC, RR, g); return K.l(XC, YC, x, y, `${cls} gr`) + (proy ? K.f(f, K.l(x, y, x, YC, 'lf gr') + K.l(XC, YC, x, YC, 'lg gr')) : '') + K.f(f, K.t(...K.at(XC, YC, RR + 24, g).map((z, i) => z + (i ? 5 : 0)), `${R(g)}°`, 's')); };
  function rueda(name, n) {
    const ks = Array.from({ length: n }, (_, i) => `g${i}`), ord = v => ks.map(k => ((R(v[k]) % 360) + 360) % 360).sort((a, b) => a - b).join();
    XG.figura(name, {
      ini: p => Object.fromEntries(ks.map((k, i) => [k, p.ini?.[i] ?? 45 + 180 * i])),
      manijas: p => ks.map(k => ({ k, min: 0, max: 345, paso: p.paso || 15, en: v => { const a = rad(v[k]); return [XC + RR * Math.cos(a), YC - RR * Math.sin(a)]; }, de: (x, y) => { const a = Math.atan2(YC - y, x - XC) * 180 / Math.PI, g = (a + 360) % 360; return g > 352.5 ? 0 : g; } })),
      ok: (v, p) => ord(v) === [...p.metas].sort((a, b) => a - b).join(),
      sol: p => Object.fromEntries(ks.map((k, i) => [k, p.metas[i]])),
      texto: p => p.metas.map(g => `${g}°`).join(', '), alto: () => 232, ms: 1000, pie: n > 1 ? 'Arrastra los puntos por la rueda.' : 'Arrastra el punto por la rueda.',
      dib: (v, K, p, f) => disco(K, f) + (p.linea ? (p.linea[0] === 'y' ? K.l(XC - RR - 10, YC - RR * p.linea[1], XC + RR + 10, YC - RR * p.linea[1], 'lg d') : K.l(XC + RR * p.linea[1], YC - RR - 10, XC + RR * p.linea[1], YC + RR + 10, 'lg d')) : '') + ks.map((k, i) => radio(K, v[k], i ? 'lf' : 'la', f, n === 1)).join(''),
      aviso: (v, p) => p.mira, bien: (v, p) => p.ok,
    });
  }
  const man = p => p.ks.map(([k, min, max, et, paso]) => ({ k, min, max, et, paso: paso || 1 }));
  function mueve(name, alto, dib, lee) {
    XG.figura(name, {
      ini: p => ({ ...p.v }), manijas: man, ok: (v, p) => p.ks.every(([k]) => Math.abs(v[k] - p.meta[k]) < 1e-6), sol: p => ({ ...p.v, ...p.meta }),
      texto: p => p.ks.map(([k, , , et]) => `${et}: ${p.meta[k]}`).join('; '), alto: p => alto + 44 * p.ks.length, ms: 1100, pie: 'Mueve las perillas. Al comprobar la escena responde.',
      dib: (v, K, p, f) => dib(v, K, p, f), lee: (v, p) => (lee ? lee(v, p) : ''), aviso: (v, p) => p.mira, bien: (v, p) => p.ok,
    });
  }
  Object.assign(XG, { mueve });
  // ----------------------------------------------------------------------------------------------- escenas
  const ola = (v, K, p, f, al = 180) => {
    const P = XM.plano(K, 0, 4 * Math.PI, -4, 4, { H: al, g: Math.PI / 2, gy: 1 }), w = { A: 1, k: 0, w: 1, f: 0, ...v }, m = { A: 1, k: 0, w: 1, f: 0, ...p.v, ...p.meta };
    const fun = q => x => q.A * Math.sin(q.w * (x - q.f)) + q.k;
    return P.s + (p.franja ? K.l(18, P.Y(p.franja[0]), 322, P.Y(p.franja[0]), 'lg d') + K.l(18, P.Y(p.franja[1]), 322, P.Y(p.franja[1]), 'lg d') : '') + (p.sombra ? XM.curva(K, P, fun(m), 'lm d') : '') + XM.curva(K, P, fun(w)) + ((f || 0) > 0.5 ? K.l(18, P.Y(w.k), 322, P.Y(w.k), 'lf d') : '');
  };
  const tri = (K, o = {}) => { const b = o.b || 150, h = o.h || 96, x = 70, y = 124; return K.p([[x, y], [x + b, y], [x + b, y - h]], 'fc') + K.l(x, y, x + b, y, 'lg gr') + K.l(x + b, y, x + b, y - h, 'lf gr') + K.l(x, y, x + b, y - h, 'la gr') + K.r(x + b - 10, y - 10, 10, 10, 'fn') + K.ang([x, y], [x + b, y], [x + b, y - h], 26, o.a ?? 'θ', 'fa') + K.t(x + b / 2, y + 17, o.ca ?? '', 's tg') + K.t(x + b + 8, y - h / 2 + 5, o.co ?? '', 's tf', 'start') + K.t(x + b / 2 - 12, y - h / 2 - 10, o.hi ?? '', 's ta', 'end'); };
  const libre = (K, p) => K.p([[50, 120], [270, 120], [150, 26]], 'fc') + K.t(40, 130, 'A', 's') + K.t(282, 130, 'B', 's') + K.t(150, 18, 'C', 's') + K.t(160, 138, p.c || '', 's ta') + K.t(224, 68, p.a || '', 's ta', 'start') + K.t(88, 68, p.b || '', 's ta', 'end');
  const sector = (v, K, p, f) => K.arc(XC, 100, 76, 0, 360, 'lm') + K.sec(XC, 100, 76, 0, v.g, 'fa') + K.arc(XC, 100, 76, 0, v.g, 'lf gr');
  const plano = (v, K, p, f) => { const P = XM.plano(K, -7.6, 7.6, -5, 5, { H: 210 }), q = (r, g) => [P.X(r * Math.cos(rad(g))), P.Y(r * Math.sin(rad(g)))]; return P.s + (p.z ? K.ar(P.X(0), P.Y(0), ...q(...p.z), 'lg gr') + K.t(14, 22, 'z en amarillo', 's tg', 'start') : '') + (p.pto ? K.c(P.X(p.pto[0]), P.Y(p.pto[1]), 6, 'fG') : '') + K.ar(P.X(0), P.Y(0), ...q(v.r, v.g), 'la gr') + K.f(f, K.c(...q(v.r, v.g), 6, 'fA')); };
  const rotulo = (K, p) => K.r(20, 10, 300, 54, 'fc', 10) + K.t(170, 43, p.cap || '', 'b');

  // ----------------------------------------------------------------------------------------------- juegos
  // Cada lección usa los suyos: ningún nombre se repite en el curso.
  ['coterminal-rueda', 'radianes-rueda', 'punto-unidad', 'cuadrante-referencia', 'arco-inverso', 'negativo-espejo', 'doble-vuelta', 'argumento-plano', 'vuelta-arco', 'raiz-primera', 'demoivre-rueda'].forEach(n => rueda(n, 1));
  ['gemelos-seno', 'gemelos-coseno', 'pareja-ecuacion', 'raices-opuestas', 'notables-rueda'].forEach(n => rueda(n, 2));
  mueve('sector-fraccion', 190, sector, v => `$${v.g}^\\circ$`);
  mueve('ola-amplitud', 190, (v, K, p, f) => ola(v, K, p, f)); mueve('ola-centro', 190, (v, K, p, f) => ola(v, K, p, f)); mueve('ola-periodo', 190, (v, K, p, f) => ola(v, K, p, f)); mueve('ola-desfase', 190, (v, K, p, f) => ola(v, K, p, f));
  mueve('catetos-razon', 170, (v, K, p, f) => { const u = 13; return tri(K, { b: v.x * u, h: v.y * u, ca: '', co: '' }); }, v => `$\\tfrac{${v.y}}{${v.x}}$`);
  mueve('escalera-apoya', 190, (v, K, p, f) => { const x = 60 + 130 * Math.cos(rad(v.g)), y = 160 - 130 * Math.sin(rad(v.g)); return K.l(40, 160, 300, 160, 'gr') + K.l(60, 160, x, y, 'la gr') + K.l(x, y, x, 160, 'lf d') + K.ang([60, 160], [200, 160], [x, y], 28, '', 'fa') + K.f(f, K.t(x + 14, (y + 160) / 2, `altura ${Math.round(Math.sin(rad(v.g)) * 100) / 100} · L`, 's tf', 'start')); }, v => `$${v.g}^\\circ$`);
  mueve('mirador', 200, (v, K, p, f) => { return tri(K, { b: 64, h: 64 * Math.tan(rad(v.g)), a: '', ca: `${p.d} m`, co: '' }) + K.f(f, K.t(170, 168, `${p.d} · tan ${v.g}°`, 'b ta')); }, v => `$${v.g}^\\circ$`);
  mueve('pitagoras-uno', 150, (v, K, p, f) => XM.barra(K, 30, [[v.s, 'sen²', 'ff'], [100 - v.s, '', 'fc']], { T: 100, h: 40 }) + XM.barra(K, 88, [[p.cs, 'cos² (dado)', 'fg'], [100 - p.cs, '', 'fc']], { T: 100, h: 40 }) + K.f(f, K.t(170, 83, `${v.s} + ${p.cs} = ${v.s + p.cs} centésimas`, 's')), v => `$${v.s / 100}$`);
  mueve('secante-barra', 150, (v, K, p, f) => XM.barra(K, 30, [[p.t, 'tan²', 'fa'], ...(f > 0.5 ? [[1, '1', 'fg']] : [])], { T: 10, h: 36 }) + XM.barra(K, 84, [[v.s, 'sec²', 'ff']], { T: 10, h: 36 }), v => `$\\sec^2 = ${v.s}$`);
  mueve('suma-angulos', 190, (v, K, p, f) => { const [ax, ay] = K.at(150, 170, 120, p.a), [bx, by] = K.at(150, 170, 120, p.a + v.b); return K.l(20, 170, 320, 170, 'lm') + K.sec(150, 170, 56, 0, p.a, 'fa') + K.sec(150, 170, 56, p.a, p.a + v.b, 'fg') + K.l(150, 170, ax, ay, 'la gr') + K.l(150, 170, bx, by, 'lf gr') + K.f(f, K.t(300, 30, `${p.a}° + ${v.b}° = ${p.a + v.b}°`, 's', 'end')); }, v => `$${v.b}^\\circ$`);
  mueve('resta-angulos', 190, (v, K, p, f) => { const [ax, ay] = K.at(90, 170, 140, p.a), [bx, by] = K.at(90, 170, 140, p.a - v.b); return K.l(40, 170, 320, 170, 'lm') + K.sec(90, 170, 56, 0, p.a, 'fa') + K.l(90, 170, ax, ay, 'la gr') + K.l(90, 170, bx, by, 'lf gr') + K.f(f, K.t(300, 30, `${p.a}° − ${v.b}° = ${p.a - v.b}°`, 's', 'end')); }, v => `$${v.b}^\\circ$`);
  mueve('mitad-angulo', 220, (v, K, p, f) => disco(K, f) + radio(K, p.g, 'lg', 1) + radio(K, v.m, 'la', f), v => `$${v.m}^\\circ$`);
  mueve('corta-ola', 190, (v, K, p, f) => { const P = XM.plano(K, 0, 4 * Math.PI, -1.6, 1.6, { H: 180, g: Math.PI / 2, gy: 0.5 }), a = Math.asin(Math.max(-1, Math.min(1, v.h))); return P.s + XM.curva(K, P, Math.sin) + K.l(18, P.Y(v.h), 322, P.Y(v.h), 'lf gr') + (Math.abs(v.h) <= 1 && f > 0.4 ? [a, Math.PI - a, a + 2 * Math.PI, 3 * Math.PI - a, a + 4 * Math.PI].filter(x => x > -0.01 && x < 12.58).map(x => K.c(P.X(x), P.Y(v.h), 5, 'fF')).join('') : ''); }, v => `$\\operatorname{sen}x = ${v.h}$`);
  mueve('cuelga-lado', 190, (v, K, p, f) => { const A = [50, 160], C = [50 + p.b * 10 * Math.cos(rad(30)), 160 - p.b * 5], d = Math.sqrt(Math.max(0, v.a * v.a - p.b * p.b / 4)) * 10; return K.l(30, 160, 330, 160, 'lm') + K.l(...A, ...C, 'la gr') + K.t(...A.map((z, i) => z + (i ? 18 : -4)), '30°', 's') + (v.a < p.b / 2 ? K.l(C[0], C[1], C[0], C[1] + v.a * 10, 'lf gr') : f > 0.3 ? [-d, d].filter((q, i) => C[0] + q > A[0] + 2 && (i || d > 0.1)).map(q => K.l(C[0], C[1], C[0] + q, 160, 'lf gr')).join('') : K.l(C[0], C[1], C[0] + d, 160, 'lf gr')); }, v => `$a = ${v.a}$`);
  mueve('angulo-tercero', 170, (v, K, p, f) => XM.barra(K, 50, [[p.A, `A ${p.A}°`, 'fa'], [p.B, `B ${p.B}°`, 'fg'], [v.C, 'C', 'ff']], { T: 220, h: 44 }) + K.f(f, K.l(265.5, 42, 265.5, 102, 'lg gr') + K.t(265, 36, '180°', 's tg')), v => `$C = ${v.C}^\\circ$`);
  mueve('abre-bisagra', 190, (v, K, p, f) => { const [x, y] = K.at(140, 160, p.a * 14, v.g), X2 = 140 + p.b * 14; return K.l(140, 160, X2, 160, 'lg gr') + K.l(140, 160, x, y, 'la gr') + K.l(x, y, X2, 160, 'lf gr d') + K.t(140 + p.b * 7, 178, p.b, 's tg') + K.t((140 + x) / 2 - 8, (160 + y) / 2, p.a, 's ta', 'end'); }, v => `$${v.g}^\\circ$`);
  mueve('area-bisagra', 190, (v, K, p, f) => { const [x, y] = K.at(140, 160, p.a * 14, v.g), X2 = 140 + p.b * 14; return K.p([[140, 160], [X2, 160], [x, y]], 'fa') + K.l(x, y, x, 160, 'lf d') + K.t(140 + p.b * 7, 178, p.b, 's tg'); }, v => `$${v.g}^\\circ$`);
  mueve('polar-flecha', 215, plano, v => `$${v.r}\\operatorname{cis}${v.g}^\\circ$`); mueve('producto-polar', 215, plano, v => `$${v.r}\\operatorname{cis}${v.g}^\\circ$`); mueve('cociente-polar', 215, plano, v => `$${v.r}\\operatorname{cis}${v.g}^\\circ$`);
  mueve('petalos', 220, (v, K, p, f) => K.c(XC, YC, RR, 'fn') + Array.from({ length: R(v.n) }, (_, k) => { const [x, y] = K.at(XC, YC, RR, v.a + 360 * k / R(v.n)); return K.l(XC, YC, x, y, 'la') + K.c(x, y, 7, k ? 'fG' : 'fF'); }).join('') + K.l(60, YC, 280, YC, 'lm'), v => `$n = ${v.n}$`);
  // Fichas junto a una escena.
  const T = (n, o) => XG.cuenta(n, 148, (K, p) => tri(K, { ...o, ...(p.t || {}) }));
  ['lados-nombra', 'razones-tres', 'recta-notables', 'recta-mitad', 'seis-razones', 'de-una-todas', 'triangulo-inversa', 'componentes-polar', 'depresion-faro'].forEach(n => T(n, {}));
  ['senos-ley', 'cosenos-ley', 'cosenos-angulo', 'senos-pareja'].forEach(n => XG.cuenta(n, 148, libre));
  XG.cuenta('area-senos', 148, (K, p) => { const x = 190 - 90 * Math.cos(rad(p.an)), y = 118 - 90 * Math.sin(rad(p.an)); return K.p([[70, 118], [190, 118], [x, y]], 'fc') + K.ang([190, 118], [70, 118], [x, y], 22, '', 'fa') + K.t(130, 138, p.c, 's ta') + K.t((190 + x) / 2 + 10, (118 + y) / 2 - 6, p.a, 's ta', 'start') + K.t(170, 20, `ángulo de ${p.an}°`, 's tm'); });
  ['arco-cuenta', 'velocidad-cuenta', 'grados-radianes', 'vueltas-sobran-trig'].forEach(n => XG.cuenta(n, 150, (K, p) => K.arc(XC, 76, 64, 0, 360, 'lm') + K.sec(XC, 76, 64, 0, p.g, 'fa') + K.t(XC + 76, 40, p.cap || '', 's ta', 'start')));
  ['valores-eje', 'signo-valor', 'referencia-valor', 'par-impar'].forEach(n => XG.cuenta(n, 240, (K, p) => disco(K, 0) + (p.gs || []).map((g, i) => radio(K, g, ['la', 'lf', 'lg'][i % 3], 1)).join('')));
  ['lee-ola', 'ficha-ola', 'lee-periodo', 'ficha-desfase'].forEach(n => XG.cuenta(n, 186, (K, p) => ola(p.o, K, { v: p.o, meta: {} }, 0, 176)));
  ['rango-inversa', 'deshace-inversa', 'simplifica-senos', 'demuestra-pasos', 'conjugado-trig', 'reemplaza-identidad', 'suma-formula', 'suma-tangente', 'doble-cuenta', 'mitad-cuenta', 'despeja-trig', 'factoriza-trig', 'modulo-argumento', 'potencia-polar', 'raices-ordenadas'].forEach(n => XG.cuenta(n, 72, rotulo));
})();
;
//#archivo js/games/alg-escena.js
// Escenas de Álgebra para los retos del gimnasio (spec 2026-11-25-explora-algebra-trigonometria): una de fichas y una que se mueve
// por mundo. Va después de trig-escena.js (XG.mueve) y de conteo-escena.js (XG.cuenta). Se dibujan con XM (explora-mate.js).
(() => {
  const C = XG.cuenta, M = XG.mueve, N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const cap = (K, p, y = 26) => (p.cap ? K.t(170, y, p.cap, 'b ta') : '');
  // 1 · Conjuntos
  C('fichas-venn', 150, (K, p) => K.r(16, 6, 308, 138, 'fc', 10) + K.c(132, 76, 56, 'fa') + K.c(208, 76, 56, 'fg') + K.t(66, 30, p.na || 'A', 'ta') + K.t(274, 30, p.nb || 'B', 'tg') + (p.z || []).map((t, i) => K.t([104, 170, 236, 40][i], i < 3 ? 82 : 134, t, 'b')).join(''));
  M('solapa-conjuntos', 150, (v, K, p, f) => { const u = 280 / (p.a + p.b); return K.r(30, 40, p.a * u, 34, 'fa') + K.t(38, 62, `A: ${p.a}`, 's', 'start') + K.r(30 + (p.a - v.i) * u, 82, p.b * u, 34, 'fg') + K.t(38 + (p.a - v.i) * u, 104, `B: ${p.b}`, 's', 'start') + K.f(f, K.t(170, 142, `unión: ${p.a + p.b - v.i}`, 'b ta')); }, v => `$n(A \\cap B) = ${v.i}$`);
  // 2 · Recta real
  C('fichas-recta', 110, (K, p) => { const L = XM.linea(K, p.lim?.[0] ?? -8, p.lim?.[1] ?? 8, 62, { p: p.paso || 2 }); return cap(K, p) + L.s + (p.pts || []).map(x => K.c(L.X(x), 62, 6, 'fA')).join(''); });
  M('tramo-recta', 130, (v, K, p, f) => { const L = XM.linea(K, -10, 10, 80, { p: 2 }); return L.s + K.r(L.X(v.c - v.r), 74, L.X(v.c + v.r) - L.X(v.c - v.r), 12, 'fa') + K.c(L.X(v.c), 80, 5, 'fF') + K.f(f, K.t(170, 36, `de ${N(v.c - v.r)} a ${N(v.c + v.r)}`, 'b ta')); }, v => `$c = ${v.c}, \\ r = ${v.r}$`);
  // 3 · Escalas y proporciones
  C('fichas-barra', 100, (K, p) => cap(K, p) + XM.barra(K, 44, p.segs || [[1, '', 'fa']], { h: 38 }));
  M('barra-factor', 150, (v, K, p, f) => XM.barra(K, 36, [[p.base, `${p.rb || 'antes'} ${p.base}`, 'fa']], { T: p.T, h: 34 }) + XM.barra(K, 92, [[v.x, '', 'fg']], { T: p.T, h: 34 }) + K.f(f, K.t(170, 146, p.rb ? `${p.base} ÷ ${v.x} = ${N(p.base / v.x)}` : `${v.x} ÷ ${p.base} = ${N(v.x / p.base)}`, 's')), v => `$${v.x}$`);
  // 4 · Exponentes y radicales
  C('fichas-torre', 120, (K, p) => cap(K, p) + Array.from({ length: p.n || 4 }, (_, i) => K.r(170 - (p.n || 4) * 17 + i * 34, 50, 30, 30, 'fa', 5) + K.t(185 - (p.n || 4) * 17 + i * 34, 71, p.b || 'x', 's')).join(''));
  M('lado-area', 190, (v, K, p, f) => XM.reja(K, 170 - v.s * 9, 16, v.s, v.s, 18) + K.f(f, K.t(300, 30, `área ${v.s * v.s}`, 's', 'end')), v => `$\\text{lado } ${v.s}$`);
  // 5 · Sucesiones
  C('fichas-escalera', 130, (K, p) => cap(K, p, 18) + (p.xs || []).map((x, i) => { const h = x / Math.max(...p.xs) * 80; return K.r(50 + i * 42, 124 - h, 34, h, 'fa') + K.t(67 + i * 42, 118 - h, x, 's'); }).join(''));
  M('escalera-salto', 170, (v, K, p, f) => Array.from({ length: p.n }, (_, i) => { const x = p.geo ? p.a * v.d ** i : p.a + v.d * i, h = Math.min(130, x * 130 / p.top); return K.r(34 + i * 280 / p.n, 160 - h, 240 / p.n, h, 'fa') + (i === 0 || f ? K.t(34 + i * 280 / p.n + 120 / p.n, 152 - h, N(x), 's') : ''); }).join(''), v => `$${v.d}$`);
  // 6 · Polinomios
  C('fichas-area', 132, (K, p) => cap(K, p, 18) + K.r(90, 30, 90, 60, 'fa') + K.r(184, 30, 60, 60, 'fg') + K.r(90, 94, 90, 34, 'fg') + K.r(184, 94, 60, 34, 'ff') + (p.t || ['', '', '', '']).map((t, i) => K.t([135, 214, 135, 214][i], [66, 66, 116, 116][i], t, 's')).join(''));
  M('rectangulo-barras', 210, (v, K, p, f) => K.r(60, 20, 80, 80, 'fa') + K.t(100, 66, 'x²', 'b') + Array.from({ length: v.p }, (_, i) => K.r(140 + i * 18, 20, 18, 80, 'fg')).join('') + Array.from({ length: v.q }, (_, i) => K.r(60, 100 + i * 18, 80, 18, 'fg')).join('') + XM.reja(K, 140, 100, v.p, v.q, 18, 'ff') + K.f(f, K.t(330, 200, `${v.p + v.q} barras y ${v.p * v.q} unidades`, 's', 'end')), v => `$(x + ${v.p})(x + ${v.q})$`);
  // 7 · Parábolas y complejos
  C('fichas-parabola', 170, (K, p) => { const P = XM.plano(K, -6, 6, -5, 7, { H: 164 }); return P.s + XM.curva(K, P, x => p.f[0] * x * x + p.f[1] * x + p.f[2]); });
  M('vertice-mueve', 200, (v, K, p, f) => { const P = XM.plano(K, -6, 6, -5, 7, { H: 190 }); return P.s + XM.curva(K, P, x => p.a * (x - p.meta.h) ** 2 + p.meta.k, 'lm d') + XM.curva(K, P, x => p.a * (x - v.h) ** 2 + v.k) + K.c(P.X(v.h), P.Y(v.k), 5, 'fF'); }, v => `$(${v.h}, ${v.k})$`);
  // 8 · Raíces de polinomios
  C('fichas-cubica', 170, (K, p) => { const P = XM.plano(K, -4, 4, -12, 12, { H: 164, gy: 4 }); return P.s + XM.curva(K, P, x => (p.k || 1) * (x - p.r[0]) * (x - p.r[1]) * (x - p.r[2])); });
  M('toca-raiz', 200, (v, K, p, f) => { const P = XM.plano(K, -4, 4, -12, 12, { H: 190, gy: 4 }), F = x => p.c.reduce((s, a) => s * x + a, 0); const y = Math.max(-12, Math.min(12, F(v.x))); return P.s + K.l(P.X(v.x), 8, P.X(v.x), 182, 'lm d') + K.f(f, XM.curva(K, P, F) + K.c(P.X(v.x), P.Y(y), 6, 'fF') + K.t(14, 22, `P(${N(v.x)}) = ${N(F(v.x))}`, 'ta', 'start')); }, v => `$x = ${v.x}$`);
  // 9 · Fracciones algebraicas
  C('fichas-fraccion', 90, (K, p) => K.r(20, 10, 300, 70, 'fc', 10) + K.t(170, 52, p.cap || '', 'b'));
  M('cruce-rectas', 200, (v, K, p, f) => { const P = XM.plano(K, -1, 9, -1, 9, { H: 190 }); return P.s + XM.curva(K, P, x => p.m * x + p.b) + XM.curva(K, P, x => p.n * x + p.d, 'lf gr') + K.c(P.X(v.x), P.Y(v.y), 6, 'fG'); }, v => `$(${v.x}, ${v.y})$`);
  // 10 · Crecimiento exponencial
  C('fichas-crece', 130, (K, p) => cap(K, p, 18) + (p.xs || []).map((x, i) => { const h = x / Math.max(...p.xs) * 80; return K.r(50 + i * 42, 124 - h, 34, h, 'fg') + K.t(67 + i * 42, 118 - h, x, 's'); }).join(''));
  M('curva-crece', 200, (v, K, p, f) => { const P = XM.plano(K, -3, 4, -1, 12, { H: 190, gy: 2 }); return P.s + XM.curva(K, P, x => p.meta.a * p.b ** x + (p.meta.k || 0), 'lm d') + XM.curva(K, P, x => v.a * p.b ** x + (v.k || 0)) + (p.meta.k != null ? K.l(18, P.Y(v.k), 322, P.Y(v.k), 'lf d') : ''); }, v => `$a = ${v.a}$`);
})();
;
//#archivo js/games/espacial-escena.js
// Ejercicios de «Razonamiento espacial» (pu-es-1 a pu-es-4) con las escenas de la explicación: calles, torres de cubos, moldes, dados,
// espejos y dobleces. Armazones en figura-kit.js, logica-kit.js y conteo-escena.js (XG.cuenta, XG.ascensor).
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100);
  // ---------------------------------------------------------------------------------------- pu-es-1 · rejillas y caminos
  const U = 32, X = i => 26 + i * U, Y = j => 178 - j * U, COL = 9, FIL = 5, DIR = { N: [0, 1], S: [0, -1], E: [1, 0], O: [-1, 0] };
  const calles = (K, c = COL, f = FIL) => { let h = ''; for (let i = 0; i <= c; i++) h += K.l(X(i), Y(0), X(i), Y(f), 'ls'); for (let j = 0; j <= f; j++) h += K.l(X(0), Y(j), X(c), Y(j), 'ls'); return h; };
  const pto = (K, [x, y], s, cls = 'fF') => K.c(X(x), Y(y), 6, cls) + K.t(X(x) + (x > 8 ? -13 : 13), Y(y) + (y > 4 ? 16 : -8), s);
  const mueve = (a, ms) => ms.reduce(([x, y], [d, n]) => [x + DIR[d][0] * n, y + DIR[d][1] * n], a);
  const ruta = (K, a, ms, p) => { const P = [[...a]]; let [x, y] = a; for (const [d, n] of ms) { const k = Math.min(n, Math.max(0, p)); x += DIR[d][0] * k; y += DIR[d][1] * k; p -= n; P.push([x, y]); } return K.pl(P.map(q => [X(q[0]), Y(q[1])]), 'la gr'); };
  const esquina = { k: ['x', 'y'], min: [0, 0], max: [COL, FIL], paso: [1, 1], r: 10, en: v => [X(v.x), Y(v.y)], de: (x, y) => [(x - 26) / U, (178 - y) / U] };
  const cuadras = (v, a) => Math.abs(v.x - a[0]) + Math.abs(v.y - a[1]);
  const ele = (K, v, a, cls) => K.pl([[X(a[0]), Y(a[1])], [X(v.x), Y(a[1])], [X(v.x), Y(v.y)]], cls);

  // Una esquina a tantas cuadras de A y tantas de B.  v { x, y }
  XG.figura('esquina-dos', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }), manijas: () => [esquina], ok: (v, p) => cuadras(v, p.A) === p.da && cuadras(v, p.B) === p.db,
    sol(p) { for (let x = 0; x <= COL; x++) for (let y = 0; y <= FIL; y++) if (cuadras({ x, y }, p.A) === p.da && cuadras({ x, y }, p.B) === p.db) return { x, y }; return null; },
    texto: p => `a lo ancho y a lo alto suman ${p.da} desde A y ${p.db} desde B`, alto: () => 194, pie: 'Arrastra el punto por las esquinas.',
    dib: (v, K, p, f) => calles(K) + K.f(f, ele(K, v, p.A, 'la gr') + ele(K, v, p.B, 'lg gr')) + pto(K, p.A, 'A') + pto(K, p.B, 'B', 'fG'),
    lee: (v, p) => `$A: ${R(cuadras(v, p.A))} \\qquad B: ${R(cuadras(v, p.B))}$`, aviso: (v, p) => (cuadras(v, p.A) === p.da ? 'A la distancia de A le va bien; la de B no.' : cuadras(v, p.B) === p.db ? 'A la distancia de B le va bien; la de A no.' : 'Cuenta por las calles: lo que separa a lo ancho más lo que separa a lo alto.'), bien: () => 'Las dos distancias se cumplen por las calles.',
  });
  XG.figura('termina-ruta', {
    ini: p => ({ x: p.a[0], y: p.a[1] }), manijas: () => [esquina], ok: (v, p) => mueve(p.a, p.ms).join() === [v.x, v.y].join(), sol: p => { const [x, y] = mueve(p.a, p.ms); return { x, y }; },
    texto(p) { const [x, y] = mueve(p.a, p.ms), dx = x - p.a[0], dy = y - p.a[1]; return `${Math.abs(dx)} al ${dx > 0 ? 'este' : 'oeste'} y ${Math.abs(dy)} al ${dy > 0 ? 'norte' : 'sur'} de A`; }, alto: () => 194, ms: 2000, pie: 'Arrastra el punto hasta donde termina.',
    dib: (v, K, p, f) => calles(K) + (f ? ruta(K, p.a, p.ms, f * p.ms.reduce((s, m) => s + m[1], 0)) : '') + pto(K, p.a, 'A') + (f >= 1 ? K.c(X(v.x), Y(v.y), 8, mueve(p.a, p.ms).join() === [v.x, v.y].join() ? 'fo' : 'ff') : '') + K.t(332, 14, 'N ↑', 's tm', 'end'),
    lee: (v, p) => `$\\text{ancho: } ${R(v.x) - p.a[0]} \\qquad \\text{alto: } ${R(v.y) - p.a[1]}$`, aviso(v, p) { const [x, y] = mueve(p.a, p.ms); return 2 * p.a[0] - x === v.x && y === v.y ? 'Cambiaste este por oeste.' : x === v.x && 2 * p.a[1] - y === v.y ? 'Cambiaste norte por sur.' : x === v.x ? 'A lo ancho está bien; revisa norte contra sur.' : y === v.y ? 'A lo alto está bien; revisa este contra oeste.' : 'Resta los contrarios: este contra oeste y norte contra sur.'; }, bien: () => 'Los contrarios se restan; lo que queda dice dónde termina.',
  });
  // Todas las esquinas a d cuadras de A.
  XG.marca('rombo-cuadras', {
    sitios: p => Array.from({ length: (p.c + 1) * (p.f + 1) }, (_, i) => ({ x: 170 + (i % (p.c + 1) - p.c / 2) * 44, y: 22 + Math.floor(i / (p.c + 1)) * 40, w: 28, h: 28, red: true })), cara: (K, p, i) => (i % (p.c + 1) === p.A[0] && Math.floor(i / (p.c + 1)) === p.A[1] ? K.t(170 + (p.A[0] - p.c / 2) * 44, 27 + p.A[1] * 40, 'A', 'tf') : ''),
    fondo(K, p) { let h = ''; for (let x = 0; x <= p.c; x++) h += K.l(170 + (x - p.c / 2) * 44, 22, 170 + (x - p.c / 2) * 44, 22 + p.f * 40, 'lm'); for (let y = 0; y <= p.f; y++) h += K.l(170 - p.c * 22, 22 + y * 40, 170 + p.c * 22, 22 + y * 40, 'lm'); return h; }, nombre: (p, i) => `columna ${i % (p.c + 1) + 1}, fila ${Math.floor(i / (p.c + 1)) + 1}`,
    alto: p => p.f * 40 + 44, sol: p => Array.from({ length: (p.c + 1) * (p.f + 1) }, (_, i) => i).filter(i => Math.abs(i % (p.c + 1) - p.A[0]) + Math.abs(Math.floor(i / (p.c + 1)) - p.A[1]) === p.d),
    aviso(on, p) { const d = on.map((x, i) => (x ? Math.abs(i % (p.c + 1) - p.A[0]) + Math.abs(Math.floor(i / (p.c + 1)) - p.A[1]) : p.d)); return d.some(x => x !== p.d) ? `Una de esas queda a ${d.find(x => x !== p.d)} ${d.find(x => x !== p.d) === 1 ? 'cuadra' : 'cuadras'}.` : 'Falta alguna: mira también al otro lado de A.'; }, bien: () => 'Forman un rombo: lo que gana a lo ancho lo pierde a lo alto.', texto: p => `son las esquinas que suman ${p.d} cuadras`, pie: 'Toca todas las esquinas que cumplen.',
  });
  // Recorrido a escala: mientras se responde solo se ve la salida y la lista de tramos.
  const cq = (K, p, f) => {
    let [x, y] = [0, 0]; const P = [[0, 0]];
    for (const [d, n] of p.ms) { x += DIR[d][0] * n; y += DIR[d][1] * n; P.push([x, y]); }
    const xs = P.map(q => q[0]), ys = P.map(q => q[1]), mx = Math.min(...xs), my = Math.max(...ys), u = Math.min(13, 88 / Math.max(1, my - Math.min(...ys)), 180 / Math.max(1, Math.max(...xs) - mx)), q = ([a, b]) => [56 + (a - mx) * u, 16 + (my - b) * u], A = q([0, 0]), Z = q([x, y]);
    return K.f(f, K.pl(P.map(q), 'la gr') + K.l(...A, ...Z, 'lg d') + K.c(...Z, 5, 'fG')) + K.c(...A, 5, 'fF') + K.t(A[0] - 10, A[1] + 5, 'A', '', 'end') + p.ms.map(([d, n], i) => K.t(332, 24 + i * 22, `${n} al ${{ N: 'norte', S: 'sur', E: 'este', O: 'oeste' }[d]}`, 's tm', 'end')).join('');
  };
  XG.cuenta('vuelve-corto', 120, cq);
  // Listas de movimientos que terminan en el mismo lugar.
  const fin = ms => mueve([0, 0], ms).join(), dice = ms => ms.map(([d, n]) => `${n}${d}`).join('  ');
  XG.marca('mismo-destino', {
    sitios: p => p.listas.map((_, i) => ({ x: 90 + (i % 2) * 160, y: 74 + Math.floor(i / 2) * 54, w: 150, h: 44 })), cara: (K, p, i) => K.t(90 + (i % 2) * 160, 79 + Math.floor(i / 2) * 54, dice(p.listas[i])), fondo: (K, p) => K.t(170, 20, 'modelo', 's tm') + K.t(170, 42, dice(p.modelo), 'b ta'), alto: p => 50 + Math.ceil(p.listas.length / 2) * 54,
    sol: p => p.listas.map((_, i) => i).filter(i => fin(p.listas[i]) === fin(p.modelo)), aviso: (on, p) => { const i = on.findIndex((x, k) => x && fin(p.listas[k]) !== fin(p.modelo)); return i >= 0 ? `«${dice(p.listas[i])}» termina en otro lado.` : 'Falta otra: resta los movimientos contrarios.'; }, bien: () => 'El orden y las vueltas no cambian dónde se termina.', texto: p => p.listas.filter(l => fin(l) === fin(p.modelo)).map(dice).join('; '), pie: 'Toca todas las que terminan en el mismo lugar.',
  });
  XG.figura('atajo-recto', {
    ini: () => ({ h: 3 }), manijas: p => [{ k: 'h', min: 1, max: 16, paso: 1, en: v => [100 + p.b * 10, 186 - v.h * 10], de: (x, y) => (186 - y) / 10 }], ok: (v, p) => v.h ** 2 + p.b ** 2 === p.c ** 2, sol: p => ({ h: Math.sqrt(p.c ** 2 - p.b ** 2) }), texto: p => `$\\sqrt{${p.c}^2 - ${p.b}^2} = ${Math.sqrt(p.c ** 2 - p.b ** 2)}$`, alto: () => 214, pie: 'Sube el punto B.',
    dib(v, K, p, f) { const A = [100, 186], E = [100 + p.b * 10, 186], B = [E[0], 186 - v.h * 10]; return K.pl([A, E, B], 'la gr') + K.t((A[0] + E[0]) / 2, 204, `${p.b} al este`, 's ta') + K.t(E[0] + 12, (E[1] + B[1]) / 2 + 5, `${N(v.h)} al norte`, 's ta', 'start') + K.c(...A, 5, 'fF') + K.t(A[0] - 12, 190, 'A') + K.f(f, K.l(...A, A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, 'lg gr')) + K.t(8, 20, `recta: ${p.c}`, 'tg', 'start'); },
    lee: (v, p) => `$${p.b}^2 + ${R(v.h)}^2 = ${p.b ** 2 + R(v.h) ** 2} \\qquad ${p.c}^2 = ${p.c ** 2}$`, aviso: (v, p) => (v.h === p.c - p.b ? 'Eso es por las calles; la línea recta es la hipotenusa.' : v.h ** 2 + p.b ** 2 > p.c ** 2 ? 'En línea recta quedó más lejos.' : 'En línea recta quedó más cerca.'), bien: () => 'La línea recta es la hipotenusa del triángulo.',
  });
  XG.rotula('regresa-ya', {
    slots: () => [{ x: 104, y: 156, w: 120, h: 38 }, { x: 240, y: 156, w: 120, h: 38 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' y '), alto: () => 198, fondo: (K, p, f) => cq(K, p, f) + K.t(172, 161, 'y', '') + K.t(104, 192, 'norte o sur', 's tm') + K.t(240, 192, 'este u oeste', 's tm'),
    aviso: (q, p) => (q.flat().some(t => p.mismo.includes(t)) ? 'Eso te aleja: para volver se camina al contrario de lo que quedó.' : 'Resta los contrarios y camina al revés de lo que quedó.'), bien: () => 'Lo que quedó, pero en sentido contrario.',
  });
  // En movimiento: el taxi anda las cuadras que se le den.
  XG.tiros('taxi-cuadras', {
    perilla: () => ({ et: 'Cuadras', min: 0, max: 32, lee: v => `${v} ${v === 1 ? 'cuadra' : 'cuadras'}` }), meta: t => t.r, alto: 124, ms: 1700,
    dib(t, v, K, p, f) { const k = v == null ? 0 : (v === t.r ? 1 : v < t.r ? 0.68 : 1.25) * f, L = [[40, 104], [190, 104], [190, 34], [300, 34]], T = [150, 70, 110]; let d = k * 220, x = 40, y = 104; if (d <= 150) x = 40 + d; else if (d <= 220) { x = 190; y = 104 - (d - 150); } else { x = 190 + (d - 220); y = 34; } return K.pl(L, 'lm') + K.l(190, 34, 190, 12, 'lm') + K.c(190, 34, 9, f >= 1 && v === t.r ? 'fo' : 'fg') + (v == null ? '' : K.t(40, 24, `${v}`, 'b', 'start')) + K.r(x - 12, y - 8, 24, 16, f >= 1 && v !== t.r ? 'ff' : 'fA', 5); },
    falla: (t, v) => t.e?.[v] || (v > t.r ? 'Se pasó de la esquina.' : 'No llegó a la esquina.'), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira las cuadras y suelta: el taxi sale.',
  });

  // -------------------------------------------------------------------------------------------- pu-es-2 · vistas y cubos
  // h[fila][columna], fila 0 = adelante.
  const pila = (K, o, u, h, num = 1) => { let s = ''; for (let r = h.length - 1; r >= 0; r--) for (let c = h[0].length - 1; c >= 0; c--) { for (let z = 0; z < h[r][c]; z++) s += K.caja(K.iso(o, u, c, r, z), u, 1, 1, 1, z % 2 ? 'cu b' : 'cu', false); if (num && h[r][c]) { const q = K.iso(o, u, c + 0.5, r + 0.5, h[r][c]); s += K.t(q[0], q[1] + 5, h[r][c], 's'); } } return s; };
  // Plano visto desde arriba: la fila de adelante abajo.
  const plano = (K, h, x, y, u) => h.map((fila, r) => fila.map((n, c) => K.r(x + c * u, y + (h.length - 1 - r) * u, u, u, 'fc', 2) + K.t(x + (c + 0.5) * u, y + (h.length - 0.5 - r) * u + 5, n)).join('')).join('') + K.t(x + h[0].length * u / 2, y + h.length * u + 16, 'adelante', 's tm');
  XG.cuenta('torres-suma', 150, (K, p) => pila(K, [150, 138], 24, p.h));
  const vista = { frente: h => h[0].map((_, c) => Math.max(...h.map(f => f[c]))), izquierda: h => [...h].reverse().map(f => Math.max(...f)) };
  // La fila pegada a quien mira desde la izquierda: se ven las filas, la de atrás a la izquierda del dibujo.
  for (const [nombre, cual] of [['vista-frente', 'frente'], ['vista-izquierda', 'izquierda']]) XG.marca(nombre, {
    sitios: p => { const n = vista[cual](p.h).length; return Array.from({ length: n * p.alto }, (_, i) => ({ x: 206 + (i % n) * 42, y: 42 + Math.floor(i / n) * 42, w: 38, h: 38 })); }, cara: () => '', alto: p => 42 + p.alto * 42,
    fondo: (K, p) => plano(K, p.h, 24, 26, 40) + K.t(24, 16, 'desde arriba', 's tm', 'start') + (cual === 'izquierda' ? K.ar(4, 70, 20, 70, 'lg') + K.t(206 + (p.h.length - 1) * 21, 12, 'atrás … adelante', 's tm') : K.t(206 + (p.h[0].length - 1) * 21, 12, 'de frente', 's tm')), nombre: (p, i) => { const n = vista[cual](p.h).length; return `columna ${i % n + 1}, altura ${p.alto - Math.floor(i / n)}`; },
    sol: p => { const v = vista[cual](p.h), n = v.length; return Array.from({ length: n * p.alto }, (_, i) => i).filter(i => p.alto - Math.floor(i / n) <= v[i % n]); },
    aviso(on, p) { const v = vista[cual](p.h), n = v.length, alt = v.map((_, c) => on.filter((x, i) => x && i % n === c).length); return on.some((x, i) => x && i + n < on.length && !on[i + n]) ? 'Ningún cubo flota: debajo de cada cuadro hay otro.' : alt.some((a, c) => a > v[c]) ? 'Una columna quedó más alta que su torre más alta.' : 'Una columna quedó baja: se ve la torre más alta, esté adelante o atrás.'; }, bien: () => 'Cada columna muestra la torre más alta que hay en esa dirección.', texto: p => `alturas ${vista[cual](p.h).join(', ')}`, pie: 'Toca los cuadros que se ven, de abajo hacia arriba.',
  });
  // Plano con la mayor cantidad de cubos para dos vistas.  params { cols, filas }  (filas de atrás hacia adelante)
  const tope = p => p.filas.flatMap(f => p.cols.map(c => String(Math.min(f, c))));
  XG.rotula('plano-maximo', {
    slots: p => p.filas.flatMap((_, r) => p.cols.map((_, c) => ({ x: 150 + c * 66, y: 62 + r * 50, w: 56, h: 40 }))), fichas: p => p.fichas, metas: tope, texto: p => `${p.filas.map((f, r) => p.cols.map(c => Math.min(f, c)).join(' y ')).join('; ')}: ${tope(p).reduce((a, b) => a + +b, 0)} cubos`, alto: p => 62 + p.filas.length * 50,
    fondo: (K, p) => p.cols.map((n, c) => K.t(150 + c * 66, 18, 'de frente', 's tm') + K.t(150 + c * 66, 36, n, 'ta')).join('') + p.filas.map((n, r) => K.t(96, 67 + r * 50, `izquierda: ${n}`, 's tg', 'end')).join('') + K.t(150 + (p.cols.length - 1) * 33, 54 + p.filas.length * 50, 'adelante', 's tm'),
    aviso(q, p) { const n = p.cols.length, v = q.map(l => +l[0]); return v.some((x, i) => x > Math.min(p.filas[Math.floor(i / n)], p.cols[i % n])) ? 'Una torre es más alta de lo que deja ver alguna de las vistas.' : 'Cumple sin pasarse, pero todavía caben más cubos o falta altura en una vista.'; }, bien: () => 'Cada torre sube hasta la menor de las dos alturas que la limitan.',
  });
  XG.cuenta('pintura-lugar', 108, (K, p) => K.caja([170, 102], 5, p.n, p.n, p.n, 'fa'));
  XG.marca('donde-pintura', {
    sitios: p => Array.from({ length: p.n * p.n }, (_, i) => ({ x: 170 + (i % p.n - (p.n - 1) / 2) * 34, y: 22 + Math.floor(i / p.n) * 34, w: 30, h: 30 })), cara: () => '', alto: p => p.n * 34 + 10, nombre: (p, i) => `fila ${Math.floor(i / p.n) + 1}, columna ${i % p.n + 1}`,
    sol: p => Array.from({ length: p.n * p.n }, (_, i) => i).filter(i => { const b = [Math.floor(i / p.n), i % p.n].filter(k => k === 0 || k === p.n - 1).length; return b + 1 === p.caras; }),
    aviso(on, p) { const c = on.map((x, i) => (x ? 1 + [Math.floor(i / p.n), i % p.n].filter(k => k === 0 || k === p.n - 1).length : p.caras)); const m = c.find(x => x !== p.caras); return m === 3 ? 'Los de la esquina tienen 3 caras pintadas.' : m === 1 ? 'Los de adentro de la cara solo tienen 1 cara pintada.' : 'Faltan: mira las cuatro aristas de la cara.'; }, bien: () => 'Están en las aristas, sin las esquinas.', texto: () => 'los del borde, sin las esquinas', pie: 'Es una cara del cubo, vista de frente. Toca los que cumplen.',
  });
  XG.figura('bloque-adentro', {
    ini: () => ({ c: 2 }), manijas: p => [{ k: 'c', min: 2, max: p.max, paso: 1, et: 'alto del bloque' }], ok: (v, p) => (p.a - 2) * (p.b - 2) * (v.c - 2) === p.sin, sol: p => ({ c: p.sin / ((p.a - 2) * (p.b - 2)) + 2 }), texto: p => `adentro $${p.a - 2} \\cdot ${p.b - 2} \\cdot ${p.sin / ((p.a - 2) * (p.b - 2))} = ${p.sin}$: alto $${p.sin / ((p.a - 2) * (p.b - 2)) + 2}$`, alto: () => 262, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => K.f(1 - f * 0.65, K.caja([170, 186], 13, p.a, p.b, R(v.c), 'fa')) + K.f(f, K.caja(K.iso([170, 186], 13, 1, 1, 1), 13, p.a - 2, p.b - 2, Math.max(0, R(v.c) - 2), 'ff')) + K.t(204, 200, p.a, 'tm', 'start') + K.t(136, 200, p.b, 'tm', 'end'),
    lee: (v, p) => `$${p.a - 2} \\cdot ${p.b - 2} \\cdot ${R(v.c) - 2} = ${(p.a - 2) * (p.b - 2) * (R(v.c) - 2)}$`, aviso: (v, p) => ((p.a - 2) * (p.b - 2) * v.c === p.sin ? 'Ese es el alto de adentro: falta la capa de arriba y la de abajo.' : (p.a - 2) * (p.b - 2) * (v.c - 2) > p.sin ? 'Quedan más cubitos sin pintar.' : 'Quedan menos cubitos sin pintar.'), bien: () => 'La pintura se lleva una capa por cada lado.',
  });
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'];
  XG.ascensor('sube-cubos', 48, 1, neutro);

  // ------------------------------------------------------------------------------------------ pu-es-3 · moldes y dados
  // Dobla un molde: por cada celda, hacia dónde mira (y los ejes de su cara). null si dos caras caen en el mismo sitio.
  const neg = a => a.map(x => -x || 0);
  function dobla(cel) {
    const en = new Map(cel.map((c, i) => [c.join(), i])), out = Array(cel.length).fill(null);
    out[0] = { n: [0, 0, 1], r: [1, 0, 0], d: [0, -1, 0] };
    const q = [0];
    while (q.length) { const i = q.shift(), [c, f] = cel[i], { n, r, d } = out[i]; for (const [dx, dy, o] of [[1, 0, { n: r, r: neg(n), d }], [-1, 0, { n: neg(r), r: n, d }], [0, 1, { n: d, r, d: neg(n) }], [0, -1, { n: neg(d), r, d: n }]]) { const j = en.get([c + dx, f + dy].join()); if (j != null && !out[j]) { out[j] = o; q.push(j); } } }
    if (out.some(x => !x) || new Set(out.map(x => x.n.join())).size !== cel.length) return null;
    return out.map(x => x.n);
  }
  const opuesta = (cel, i) => { const n = dobla(cel); return n.findIndex(x => x.join() === neg(n[i]).join()); };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const ladoDe = cel => [Math.max(...cel.map(c => c[0])) + 1, Math.max(...cel.map(c => c[1])) + 1];
  const molde = (K, cel, x, y, u, letras, on = []) => cel.map(([c, f], i) => K.r(x + c * u, y + f * u, u, u, on.includes(i) ? 'fa' : 'fc', 2) + (letras ? K.t(x + (c + 0.5) * u, y + (f + 0.5) * u + 6, letras[i], 'b') : '')).join('');
  const centro = (cel, u, cx) => cx - ladoDe(cel)[0] * u / 2;
  XG.rotula('opuestas-molde', {
    slots: p => p.pide.map((_, i) => ({ x: 66 + i * 104, y: 186, w: 70, h: 38 })), fichas: p => p.fichas, metas: p => p.pide.map(l => p.letras[opuesta(p.cel, p.letras.indexOf(l))]), texto: p => p.pide.map(l => `${l} con ${p.letras[opuesta(p.cel, p.letras.indexOf(l))]}`).join(', '), alto: () => 226,
    fondo: (K, p) => molde(K, p.cel, centro(p.cel, 38, 170), 8, 38, p.letras) + p.pide.map((l, i) => K.t(66 + i * 104, 222, `opuesta de ${l}`, 's tm')).join(''), aviso: (q, p) => (p.pide.some((l, i) => q[i][0] === l) ? 'Una cara no es opuesta de sí misma.' : p.pide.some((l, i) => { const a = p.cel[p.letras.indexOf(l)], b = p.cel[p.letras.indexOf(q[i][0])]; return b && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1; }) ? 'Dos caras que se tocan en el molde nunca son opuestas.' : 'En una fila recta, la opuesta está saltando una.'), bien: () => 'Saltando una en la fila; las dos que sobran son las tapas.',
  });
  XG.marca('cierra-cubo', {
    sitios: p => p.moldes.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 60 + Math.floor(i / 3) * 112, w: 102, h: 106 })), cara: (K, p, i) => { const m = p.moldes[i], u = 19, [w, h] = ladoDe(m); return molde(K, m, 62 + (i % 3) * 108 - w * u / 2, 60 + Math.floor(i / 3) * 112 - h * u / 2, u); }, alto: p => Math.ceil(p.moldes.length / 3) * 112 + 6, nombre: (p, i) => `molde ${i + 1}`,
    sol: p => p.moldes.map((_, i) => i).filter(i => dobla(p.moldes[i])), aviso: (on, p) => (on.some((x, i) => x && !dobla(p.moldes[i])) ? 'En uno de esos dos caras caen en el mismo sitio y otro queda abierto.' : 'Falta uno que sí cierra.'), bien: () => 'Seis caras que caen en seis sitios distintos.', texto: p => `los moldes ${p.moldes.map((m, i) => (dobla(m) ? i + 1 : 0)).filter(Boolean).join(', ')}`, pie: 'Dobla cada uno en la mente. Toca todos los que cierran.',
  });
  XG.marca('vecinas-cara', {
    sitios: p => p.cel.map(([c, f]) => ({ x: centro(p.cel, 52, 170) + (c + 0.5) * 52, y: 12 + (f + 0.5) * 52, w: 46, h: 46 })), cara: (K, p, i) => K.t(centro(p.cel, 52, 170) + (p.cel[i][0] + 0.5) * 52, 19 + (p.cel[i][1] + 0.5) * 52, p.letras[i], p.letras[i] === p.de ? 'b tf' : 'b'), alto: p => ladoDe(p.cel)[1] * 52 + 24,
    sol: p => { const i = p.letras.indexOf(p.de), o = opuesta(p.cel, i); return p.cel.map((_, k) => k).filter(k => k !== i && k !== o); }, aviso: (on, p) => { const i = p.letras.indexOf(p.de), o = opuesta(p.cel, i); return on[o] ? `${p.letras[o]} queda frente a ${p.de}: no se tocan.` : on[i] ? `${p.de} es la misma cara.` : 'Falta alguna: una cara toca a las otras cuatro, menos a su opuesta.'; }, bien: () => 'Una cara toca a cuatro; a su opuesta, no.', texto: p => { const i = p.letras.indexOf(p.de), o = opuesta(p.cel, i); return [...p.letras].filter((_, k) => k !== i && k !== o).join(', '); }, pie: 'Toca todas las caras que la tocan en el cubo armado.',
  });
  const dado = (K, cx, cy, u, a, f, d, s = 'b') => { const A = [[cx - u, cy - u * 0.5], [cx, cy - u], [cx + u, cy - u * 0.5], [cx, cy]], F = [[cx - u, cy - u * 0.5], [cx, cy], [cx, cy + u * 1.1], [cx - u, cy + u * 0.6]], D = [[cx, cy], [cx + u, cy - u * 0.5], [cx + u, cy + u * 0.6], [cx, cy + u * 1.1]]; return K.p(A, 'fa') + K.p(F, 'fc') + K.p(D, 'fg') + K.t(cx, cy - u * 0.5 + 6, a, s) + K.t(cx - u / 2, cy + u * 0.36, f, s) + K.t(cx + u / 2, cy + u * 0.36, d, s); };
  const rosa = (K, cx, cy, u) => K.t(cx, cy - u - 7, 'arriba', 's tm') + K.t(cx - u - 6, cy + u * 0.3, 'frente', 's tm', 'end') + K.t(cx + u + 6, cy + u * 0.3, 'derecha', 's tm', 'start');
  XG.cuenta('dado-escondidas', 128, (K, p) => dado(K, 170, 66, 46, ...p.ve) + rosa(K, 170, 66, 46));
  XG.cuenta('vuelca-dado', 128, (K, p) => dado(K, 130, 66, 46, ...p.ve) + rosa(K, 130, 66, 46) + K.ar(98, 106, 66, 122, 'la gr') + K.t(58, 127, p.hacia, 's ta', 'end'));
  XG.cuenta('rueda-dado', 128, (K, p) => dado(K, 66, 66, 42, ...p.ve) + K.ar(124, 104, 300, 104, 'la gr') + K.t(212, 94, 'rueda a la derecha', 's ta') + K.t(66, 14, 'arriba', 's tm'));
  XG.marca('dados-imposibles', {
    sitios: p => p.dados.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 172 + Math.floor(i / 3) * 92, w: 100, h: 86 })), cara: (K, p, i) => dado(K, 62 + (i % 3) * 108, 170 + Math.floor(i / 3) * 92, 30, ...p.dados[i], ''), fondo: (K, p) => molde(K, p.cel, centro(p.cel, 36, 170), 8, 36, p.letras), alto: p => 130 + Math.ceil(p.dados.length / 3) * 92, nombre: (p, i) => `arriba ${p.dados[i][0]}, frente ${p.dados[i][1]}, derecha ${p.dados[i][2]}`,
    sol: p => p.dados.map((_, i) => i).filter(i => p.dados[i].some((a, k) => p.dados[i].some((b, m) => k !== m && opuesta(p.cel, p.letras.indexOf(a)) === p.letras.indexOf(b)))), aviso(on, p) { const mal = i => p.dados[i].some((a, k) => p.dados[i].some((b, m) => k !== m && opuesta(p.cel, p.letras.indexOf(a)) === p.letras.indexOf(b))); return on.some((x, i) => x && !mal(i)) ? 'Uno de esos no muestra ninguna pareja de opuestas.' : 'Falta uno que muestra juntas dos caras opuestas.'; }, bien: () => 'Dos caras opuestas nunca se ven a la vez.', texto: () => 'los que muestran juntas dos caras opuestas', pie: 'Toca todos los imposibles.',
  });
  XG.ascensor('sube-dado', 48, 1, neutro);
  // Para las pruebas.
  XG.espacial = { dobla, opuesta, posible(cel, letras, [a, f, d]) { const n = dobla(cel), v = l => n[letras.indexOf(l)]; return cruz(v(d), v(a)).join() === v(f).join(); } };

  // ------------------------------------------------------------------------------------- pu-es-4 · giros, espejos, dobleces
  // Media cuadrícula dada; se pinta su reflejo al otro lado del espejo vertical.
  XG.marca('espejo-vertical', {
    sitios: p => Array.from({ length: p.f * p.c }, (_, i) => ({ x: 178 + (i % p.c + 0.5) * 36, y: 14 + (Math.floor(i / p.c) + 0.5) * 36, w: 32, h: 32 })), cara: () => '', alto: p => p.f * 36 + 24, nombre: (p, i) => `fila ${Math.floor(i / p.c) + 1}, a ${i % p.c + 1} del espejo`,
    fondo: (K, p) => Array.from({ length: p.f * p.c }, (_, i) => K.r(162 - (p.c - i % p.c) * 36, 14 + Math.floor(i / p.c) * 36 + 2, 32, 32, p.dada.includes(i) ? 'fa' : 'fc', 5)).join('') + K.l(168, 4, 168, p.f * 36 + 20, 'lg gr'), sol: p => p.dada.map(i => Math.floor(i / p.c) * p.c + p.c - 1 - i % p.c),
    aviso(on, p) { const s = p.dada.map(i => Math.floor(i / p.c) * p.c + p.c - 1 - i % p.c); return on.every((x, i) => x === p.dada.includes(i)) ? 'Copiaste la figura igual: el espejo la voltea.' : on.some((x, i) => x && !s.includes(i)) ? 'Un cuadro no está a la misma distancia del espejo.' : 'Falta algún cuadro.'; }, bien: () => 'Mismo renglón y misma distancia, del otro lado.', texto: () => 'lo que está cerca del espejo se refleja cerca', pie: 'Toca los cuadros del reflejo.',
  });
  XG.marca('letras-espejo', {
    sitios: p => p.letras.map((_, i) => ({ x: 50 + (i % 4) * 80, y: 36 + Math.floor(i / 4) * 66, w: 70, h: 58 })), cara: (K, p, i) => K.t(50 + (i % 4) * 80, 44 + Math.floor(i / 4) * 66, p.letras[i], 'B'), alto: p => Math.ceil(p.letras.length / 4) * 66 + 6, sol: p => p.letras.map((_, i) => i).filter(i => p.igual.includes(p.letras[i])),
    aviso: (on, p) => { const i = on.findIndex((x, k) => x && !p.igual.includes(p.letras[k])); return i >= 0 ? `La ${p.letras[i]} se ve volteada: su izquierda y su derecha son distintas.` : 'Falta otra cuya mitad izquierda es igual a la derecha.'; }, bien: () => 'Su mitad izquierda y su mitad derecha son iguales.', texto: p => p.letras.filter(l => p.igual.includes(l)).join(', '), pie: 'Toca todas las que se ven iguales.',
  });
  const ELE = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1]];
  const pinta = (K, cel, cx, cy, u, g, cls, voltea) => { const a = g * Math.PI / 180, xs = cel.map(c => c[0]), ys = cel.map(c => c[1]), mx = (Math.max(...xs) + 1) / 2, my = (Math.max(...ys) + 1) / 2; return cel.map(([c, r]) => K.p([[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]].map(([x, y]) => { let X0 = (x - mx) * u * 0.96, Y0 = (y - my) * u * 0.96; if (voltea) X0 = -X0; return [cx + X0 * Math.cos(a) - Y0 * Math.sin(a), cy + X0 * Math.sin(a) + Y0 * Math.cos(a)]; }), cls)).join(''); };
  XG.figura('gira-ele', {
    ini: () => ({ g: 0 }), manijas: () => [{ k: 'g', min: 0, max: 270, paso: 90, r: 11, en: v => [170 + 88 * Math.sin(v.g * Math.PI / 180), 104 - 88 * Math.cos(v.g * Math.PI / 180)], de: (x, y) => (Math.atan2(x - 170, 104 - y) * 180 / Math.PI + 405) % 360 - 45 }], ok: (v, p) => v.g === ((p.g % 360) + 360) % 360, sol: p => ({ g: ((p.g % 360) + 360) % 360 }), texto: p => `queda igual que con $${((p.g % 360) + 360) % 360}^\\circ$ en el sentido del reloj`, alto: () => 210, pie: 'Arrastra el punto alrededor de la figura.',
    dib: (v, K, p, f) => K.c(170, 104, 88, 'fn d') + pinta(K, ELE, 170, 104, 32, 0, 'fc') + pinta(K, ELE, 170, 104, 32, v.g, 'fa') + K.f(f, K.l(170, 104, 170, 16, 'lm d')) + K.l(170, 104, 170 + 88 * Math.sin(v.g * Math.PI / 180), 104 - 88 * Math.cos(v.g * Math.PI / 180), 'la'),
    lee: v => `$${R(v.g)}^\\circ \\text{ en el sentido del reloj}$`, aviso: (v, p) => (v.g === ((-p.g % 360) + 360) % 360 && v.g ? 'La giraste para el otro lado.' : 'Quita las vueltas completas y mira hacia qué lado sobra.'), bien: () => 'Las vueltas completas no cambian nada.',
  });
  XG.marca('giro-o-espejo', {
    sitios: p => p.figs.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 152 + Math.floor(i / 3) * 96, w: 98, h: 88 })), cara: (K, p, i) => pinta(K, p.cel, 62 + (i % 3) * 108, 152 + Math.floor(i / 3) * 96, 19, p.figs[i][0], 'fg', p.figs[i][1]), fondo: (K, p) => K.t(170, 14, 'modelo', 's tm') + pinta(K, p.cel, 170, 62, 24, 0, 'fa'), alto: p => 106 + Math.ceil(p.figs.length / 3) * 96, nombre: (p, i) => `figura ${i + 1}`,
    sol: p => p.figs.map((_, i) => i).filter(i => !p.figs[i][1]), aviso: (on, p) => (on.some((x, i) => x && p.figs[i][1]) ? 'Una de esas está volteada: ningún giro la deja así.' : 'Falta una que sale de girar el modelo.'), bien: () => 'Girar da vueltas; las otras están en espejo.', texto: p => `las figuras ${p.figs.map((x, i) => (x[1] ? 0 : i + 1)).filter(Boolean).join(', ')}`, pie: 'Toca todas las que salen solo de girar.',
  });
  const reloj = (K, cx, cy, r, h, cls) => { let s = K.c(cx, cy, r, 'fc'); for (let i = 0; i < 12; i++) s += K.l(...K.at(cx, cy, r - 6, 90 - i * 30), ...K.at(cx, cy, r, 90 - i * 30), 'lm'); return s + K.l(cx, cy, ...K.at(cx, cy, r - 12, 90), 'lm') + K.l(cx, cy, ...K.at(cx, cy, r * 0.58, 90 - h * 30), `${cls} gr`) + K.c(cx, cy, 3, 'fk'); };
  XG.figura('hora-espejo', {
    ini: () => ({ h: 0 }), manijas: () => [{ k: 'h', min: 0, max: 11, paso: 1, r: 10, en: v => XPK.at(248, 96, 40, 90 - v.h * 30), de: (x, y) => R(((90 - Math.atan2(96 - y, x - 248) * 180 / Math.PI + 360) % 360) / 30) % 12 }], ok: (v, p) => (v.h + p.h) % 12 === 0, sol: p => ({ h: 12 - p.h }), texto: p => `$12 - ${p.h} = ${12 - p.h}$: son las ${12 - p.h}`, alto: () => 196, pie: 'Arrastra la aguja corta del reloj real.',
    dib: (v, K, p, f) => reloj(K, 92, 96, 66, p.h, 'lg') + reloj(K, 248, 96, 66, v.h, 'la') + K.l(170, 20, 170, 172, 'lm d') + K.t(92, 186, 'en el espejo', 's tg') + K.t(248, 186, 'real', 's ta') + K.f(f, K.l(...K.at(92, 96, 38, 90 - p.h * 30), ...K.at(248, 96, 38, 90 + p.h * 30), 'lo d')),
    lee: v => `$${R(v.h) || 12}\\!:\\!00$`, aviso: (v, p) => (v.h === p.h ? 'Esa es la que se ve en el espejo.' : (v.h + p.h) % 12 === 6 ? 'La volteaste de arriba abajo; el espejo cambia izquierda por derecha.' : 'La aguja real está igual de lejos del 12, al otro lado.'), bien: () => 'Igual de lejos del 12, al otro lado.',
  });
  XG.cuenta('dobla-y-cuenta', 96, (K, p) => { const c = 2 ** Math.ceil(p.d / 2), f = 2 ** Math.floor(p.d / 2), S = 84; return K.r(44, 6, S, S, 'fn d', 2) + K.r(44, 6, S / c, S / f, 'fa', 2) + K.t(150, 40, `${p.d} dobleces`, 'ta', 'start') + K.t(150, 64, `${p.np} perforaciones`, 'tf', 'start'); });
  XG.marca('papel-abierto', {
    sitios: () => Array.from({ length: 16 }, (_, i) => ({ x: 190 + (i % 4 + 0.5) * 36, y: 30 + (Math.floor(i / 4) + 0.5) * 36, w: 32, h: 32 })), cara: (K, p, i, on) => (on ? K.c(190 + (i % 4 + 0.5) * 36, 30 + (Math.floor(i / 4) + 0.5) * 36, 7, 'fF') : ''), alto: () => 184, nombre: (p, i) => `fila ${Math.floor(i / 4) + 1}, columna ${i % 4 + 1}`,
    fondo: (K, p) => K.t(92, 18, 'doblada dos veces', 's tm') + K.r(20, 30, 144, 144, 'fn d', 2) + K.r(20, 30, 72, 72, 'fa', 2) + K.l(92, 30, 92, 102, 'lg gr') + K.l(20, 102, 92, 102, 'lg gr') + K.c(20 + (p.c + 0.5) * 36, 30 + (p.f + 0.5) * 36, 7, 'fF') + K.t(262, 18, 'abierta', 's tm'),
    sol: p => [p.f, 3 - p.f].flatMap(f => [p.c, 3 - p.c].map(c => f * 4 + c)).sort((a, b) => a - b), aviso(on, p) { const s = [p.f, 3 - p.f].flatMap(f => [p.c, 3 - p.c].map(c => f * 4 + c)); return on.filter(Boolean).length < 4 && on.every((x, i) => !x || s.includes(i)) ? 'Son cuatro capas: faltan huecos.' : 'Los huecos quedan en espejo a cada lado de cada doblez.'; }, bien: () => 'Cada doblez refleja el hueco al otro lado.', texto: () => 'cuatro huecos, en espejo a cada lado de los dobleces', pie: 'Toca dónde quedan los huecos al abrirla.',
  });
  XG.ascensor('sube-dobleces', 40, 1, neutro);
})();
;
//#archivo js/games/secuencias-escena.js
// Ejercicios de «Secuencias y patrones» (pu-se-1 a pu-se-3) con las escenas de la explicación: fichas con saltos, alfabeto, figuras que
// crecen y ruedas. Armazones en figura-kit.js, logica-kit.js y conteo-escena.js (XG.cuenta, XG.ascensor).
(() => {
  const R = Math.round, mod = (a, n) => ((a % n) + n) % n, neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'];
  // Fila de fichas; `saltos` dibuja arcos con su rótulo.
  const fila = (K, T, y, o = {}) => { const n = T.length, w = Math.min(54, 324 / n), X = i => 170 + (i - (n - 1) / 2) * w; return T.map((t, i) => (t === '' ? '' : K.r(X(i) - w / 2 + 3, y, w - 6, 36, o.cls ? o.cls(i) : 'fa', 9) + K.t(X(i), y + 24, t))).join('') + (o.saltos || []).map((t, i) => (t ? `<path class="xl la" d="M${R(X(i)) + 4} ${y - 3} Q${R((X(i) + X(i + 1)) / 2)} ${y - 30} ${R(X(i + 1)) - 4} ${y - 3}"/>` + K.t((X(i) + X(i + 1)) / 2, y - 24, t, 's ta') : '')).join(''); };
  const xs = (n, i) => 170 + (i - (n - 1) / 2) * Math.min(54, 324 / n);

  // ----------------------------------------------------------------------------------------- pu-se-1 · sucesiones numéricas
  // Qué lugar ocupa un número.  v { n }
  XG.figura('que-lugar', {
    ini: () => ({ n: 6 }), manijas: p => [{ k: 'n', min: 6, max: p.max, paso: 1, et: 'lugar' }], ok: (v, p) => p.a + (v.n - 1) * p.d === p.meta, sol: p => ({ n: (p.meta - p.a) / p.d + 1 }), texto: p => `$(${p.meta} - ${p.a}) \\div ${p.d} = ${(p.meta - p.a) / p.d}$ saltos: lugar ${(p.meta - p.a) / p.d + 1}`, alto: () => 186, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => fila(K, [p.a, p.a + p.d, p.a + 2 * p.d, '…', f > 0.6 ? p.a + (R(v.n) - 1) * p.d : '?'], 62, { cls: i => (i === 4 ? 'fg' : 'fa'), saltos: f ? [`+${p.d}`, `+${p.d}`] : [] }) + [0, 1, 2].map(i => K.t(xs(5, i), 116, i + 1, 's tm')).join('') + K.t(xs(5, 4), 116, R(v.n), 's tg') + K.f(f, K.t(xs(5, 4), 22, `${R(v.n) - 1} saltos`, 's ta')),
    lee: (v, p) => `$${p.a} + ${R(v.n) - 1} \\cdot ${p.d} = ${p.a + (R(v.n) - 1) * p.d}$`, aviso: (v, p) => (p.a + v.n * p.d === p.meta ? 'Esos son los saltos: el lugar es uno más.' : p.a + (v.n - 1) * p.d > p.meta ? 'En ese lugar el número ya es mayor.' : 'En ese lugar el número todavía es menor.'), bien: v => `${v.n - 1} saltos llevan al lugar ${v.n}.`,
  });
  // Huecos en una fila: params { t: [números, con null en los huecos], arriba?: [rótulos, con null], fichas, … }
  const huecos = (nombre, d) => XG.rotula(nombre, {
    slots: p => [...(p.arriba || []).map((t, i) => (t === null ? { x: R((xs(p.t.length, i) + xs(p.t.length, i + 1)) / 2), y: 34, w: 46, h: 34 } : null)), ...p.t.map((t, i) => (t === null ? { x: R(xs(p.t.length, i)), y: p.arriba ? 96 : 58, w: Math.min(46, R(324 / p.t.length) - 3), h: 38 } : null))].filter(Boolean),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: p => (p.arriba ? 124 : 92),
    fondo: (K, p) => fila(K, p.t.map(t => t ?? ''), p.arriba ? 78 : 40) + (p.arriba || []).map((t, i) => { const a = xs(p.t.length, i), b = xs(p.t.length, i + 1); return `<path class="xl la" d="M${R(a) + 4} 75 Q${R((a + b) / 2)} 52 ${R(b) - 4} 75"/>` + (t === null ? '' : K.t((a + b) / 2, 40, t, 's ta')); }).join(''),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: p => p.ok, ...d,
  });
  huecos('saltos-crecen'); huecos('mezcladas-siguen'); huecos('suma-dos');
  XG.cuenta('termino-lejano', 92, (K, p) => fila(K, [...p.t, '…'], 46, { saltos: p.t.slice(1).map(() => `+${p.t[1] - p.t[0]}`) }));
  // Dos filas con un término que rompe la regla en cada una.
  XG.marca('rompe-fila', {
    sitios: p => p.filas.flatMap((f, r) => f.map((_, i) => ({ x: R(170 + (i - (f.length - 1) / 2) * 54), y: 36 + r * 64, w: 48, h: 44 }))), cara: (K, p, i) => { const n = p.filas[0].length; return K.t(170 + (i % n - (n - 1) / 2) * 54, 42 + Math.floor(i / n) * 64, p.filas[Math.floor(i / n)][i % n]); }, alto: p => p.filas.length * 64 + 8,
    sol: p => p.malos.map((m, r) => r * p.filas[0].length + m), aviso(on, p) { const n = p.filas[0].length, q = p.filas.map((_, r) => on.slice(r * n, r * n + n).map((x, i) => (x ? i : -1)).filter(i => i >= 0)), r = q.findIndex((l, k) => l.length !== 1 || l[0] !== p.malos[k]), l = q[r]; return l.length > 1 ? `En la fila ${r + 1} hay un solo equivocado.` : l.length ? `El ${p.filas[r][l[0]]} no es: el equivocado daña el paso que llega a él y el que sale.` : `Falta el de la fila ${r + 1}.`; }, bien: p => p.ok, texto: p => p.malos.map((m, r) => `el ${p.filas[r][m]} debía ser ${p.buenos[r]}`).join('; '), pie: 'Toca, en cada fila, el término que rompe la regla.',
  });
  XG.rotula('cada-regla', {
    slots: p => p.filas.map((_, i) => ({ x: 270, y: 32 + i * 54, w: 118, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => p.filas.length * 54 + 12, fondo: (K, p) => p.filas.map((f, i) => K.t(196, 38 + i * 54, f.join(', '), '', 'end')).join(''),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: () => 'Una regla sirve solo si funciona en todos los pasos.',
  });
  XG.ascensor('sube-termino', 50, 1, neutro);

  // -------------------------------------------------------------------------------------------- pu-se-2 · letras y figuras
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', LX = i => 22 + (i % 13) * 24.6, LY = i => (i < 13 ? 64 : 126);
  XG.figura('letra-sigue', {
    ini: () => ({ i: 24 }), manijas: () => [{ k: 'i', min: 0, max: 25, paso: 1, r: 13, rot: v => ABC[R(v.i)], en: v => [LX(R(v.i)), LY(R(v.i))], de: (x, y) => Math.max(0, Math.min(12, R((x - 22) / 24.6))) + (y > 95 ? 13 : 0) }], ok: (v, p) => ABC[v.i] === p.meta, sol: p => ({ i: ABC.indexOf(p.meta) }), texto: p => `sigue la ${p.meta}, la letra ${ABC.indexOf(p.meta) + 1}`, alto: () => 166, pie: 'Arrastra el señalador por el alfabeto.',
    dib: (v, K, p, f) => [...ABC].map((l, i) => { const on = p.seq.includes(l), m = f && l === ABC[R(v.i)]; return K.c(LX(i), LY(i), 11.5, m ? (l === p.meta ? 'fo' : 'ff') : on ? 'fA' : 'fc') + K.t(LX(i), LY(i) + 5, l, on && !m ? 'tc s' : 's') + K.t(LX(i), LY(i) + 27, i + 1, 's tm'); }).join('') + K.t(170, 28, `${[...p.seq].join(' · ')} · ?`, 'b ta'),
    lee: (v, p) => `$${[...p.seq].map(l => ABC.indexOf(l) + 1).join(', \\; ')}, \\; ${R(v.i) + 1}$`, aviso(v, p) { const n = [...p.seq].map(l => ABC.indexOf(l)), u = n.at(-1), d = u - n.at(-2); return v.i === u + d ? 'Repetiste el último salto; los saltos también cambian.' : `De la ${p.seq.at(-1)} a la ${ABC[v.i]} el salto es de ${Math.abs(v.i - u)}${v.i < u ? ', hacia atrás' : ''}: no sigue la regla.`; }, bien: () => 'Con números se ve la regla de los saltos.',
  });
  huecos('letras-atras');
  // Figuras de puntos.  dib según p.n
  const te = (K, n, cx, cy, u) => { let h = K.c(cx, cy, u * 0.42, 'fA'); for (let k = 1; k <= n; k++) for (let a = 0; a < 5; a++) h += K.c(...K.at(cx, cy, k * u, 90 + a * 72), u * 0.42, 'fA'); return h; };
  XG.figura('brazos-estrella', {
    ini: () => ({ n: 3 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'figura' }], ok: (v, p) => 5 * v.n + 1 === p.total, sol: p => ({ n: (p.total - 1) / 5 }), texto: p => `$5n + 1 = ${p.total}$: figura ${(p.total - 1) / 5}`, alto: () => 226, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const n = R(v.n), u = Math.min(16, 76 / n); return f ? te(K, n, 170, 88, u) + K.f(f, K.t(332, 150, `${5 * n + 1} puntos`, 'ta', 'end')) : [1, 2, 3].map(k => te(K, k, 62 + (k - 1) * 108, 64, 15) + K.t(62 + (k - 1) * 108, 134, `figura ${k}`, 's tm')).join(''); },
    lee: v => `$5 \\cdot ${R(v.n)} + 1 = ${5 * R(v.n) + 1}$`, aviso: (v, p) => (6 + 5 * v.n === p.total ? 'Contaste los saltos: la figura 1 ya tenía sus 6 puntos.' : 5 * v.n + 1 > p.total ? 'Tiene más puntos.' : 'Tiene menos puntos.'), bien: v => `Uno fijo en el centro y cinco brazos de ${v.n}.`,
  });
  XG.cuenta('fijo-y-crece', 96, (K, p, f) => p.t.map((n, k) => Array.from({ length: n }, (_, i) => K.r(18 + k * 112 + (i % 6) * 15, 8 + Math.floor(i / 6) * 15, 13, 13, f && i < p.fijo ? 'fG' : 'fa', 2)).join('') + K.t(62 + k * 112, 88, `figura ${k + 1}: ${n}`, 's tm')).join(''));
  const escal = (n, r, c) => r + c < n;   // r desde abajo
  XG.marca('escalera-cuatro', {
    sitios: p => Array.from({ length: p.lado * p.lado }, (_, i) => ({ x: 196 + (i % p.lado) * 30, y: 34 + Math.floor(i / p.lado) * 30, w: 27, h: 27 })), cara: () => '', alto: p => p.lado * 30 + 30, nombre: (p, i) => `fila ${Math.floor(i / p.lado) + 1}, columna ${i % p.lado + 1}`,
    fondo: (K, p) => [1, 2, 3].map(n => { let h = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (escal(n, r, c)) h += K.r([12, 44, 100][n - 1] + c * 20, 140 - r * 20, 19, 19, 'fg', 2); return h + K.t([12, 44, 100][n - 1] + n * 10, 176, n, 's tm'); }).join('') + K.t(256, 14, `figura ${p.n}`, 's tm'),
    sol: p => Array.from({ length: p.lado * p.lado }, (_, i) => i).filter(i => escal(p.n, p.lado - 1 - Math.floor(i / p.lado), i % p.lado)), aviso: (on, p) => { const k = on.filter(Boolean).length, t = p.n * (p.n + 1) / 2; return k === t ? 'La cantidad está bien; la forma debe ser como las anteriores, pegada a la izquierda y al piso.' : k < t ? 'Faltan cuadros: cada figura agrega una diagonal completa.' : 'Sobran cuadros.'; }, bien: p => `Agrega ${p.n} a la anterior: ${p.n * (p.n + 1) / 2} en total.`, texto: p => `${p.n * (p.n + 1) / 2} cuadros, en escalera`, pie: 'Arma la figura en la cuadrícula.',
  });
  XG.rotula('dos-reglas', {
    slots: () => [{ x: 256, y: 64, w: 56, h: 44 }, { x: 312, y: 64, w: 50, h: 44 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(''), alto: () => 100, fondo: (K, p) => p.t.map(([l, n], i) => K.r(8 + i * 56, 42, 50, 44, 'fc', 9) + K.t(22 + i * 56, 70, l, 'b ta') + K.t(42 + i * 56, 69, n, String(n).length > 1 ? 's tg' : 'tg')).join('') + K.t(256, 30, 'letra', 's tm') + K.t(312, 30, 'número', 's tm'),
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; }, bien: () => 'Dos reglas aparte, y después se juntan.',
  });
  XG.figura('mesas-hexagono', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'mesas' }], ok: (v, p) => 4 * v.n + 2 === p.total, sol: p => ({ n: (p.total - 2) / 4 }), texto: p => `$4n + 2 = ${p.total}$: ${(p.total - 2) / 4} mesas`, alto: () => 178, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const n = R(v.n), r = Math.min(26, 290 / (n * 1.75)), w = r * 1.732, x0 = 170 - (n - 1) * w / 2; let h = ''; for (let i = 0; i < n; i++) { const cx = x0 + i * w; h += K.p([0, 1, 2, 3, 4, 5].map(k => K.at(cx, 64, r, 30 + k * 60)), 'fg'); if (f || n <= 2) h += K.f(f || 1, [60, 120, 240, 300].map(g => K.c(...K.at(cx, 64, r * 1.12, g), r * 0.16, 'fA')).join('') + (i === 0 ? K.c(...K.at(cx, 64, r * 1.12, 180), r * 0.16, 'fA') : '') + (i === n - 1 ? K.c(...K.at(cx, 64, r * 1.12, 0), r * 0.16, 'fA') : '')); } return h; },
    lee: v => `$4 \\cdot ${R(v.n)} + 2 = ${4 * R(v.n) + 2}$`, aviso: (v, p) => (6 * v.n > p.total && 6 * (v.n - 1) < p.total ? 'Al pegar dos mesas se pierden los lados que se tocan: no son 6 por mesa.' : 4 * v.n + 2 > p.total ? 'Caben más personas.' : 'Caben menos personas.'), bien: () => 'Cada mesa pone 4 y las dos puntas siempre están.',
  });
  XG.ascensor('sube-patron', 45, 1, neutro);

  // --------------------------------------------------------------------------------------------- pu-se-3 · patrones cíclicos
  // Rueda con rótulos: se parte de `de` (índice) y se avanzan `pasos` (negativos hacia atrás).  v { k }
  const CL = ['fF', 'fG', 'fA', 'fM', 'fc'];
  const rueda = (nombre, d) => XG.figura(nombre, {
    ini: p => ({ k: mod(p.de + 1 + (mod(p.de + p.pasos, p.r.length) === mod(p.de + 1, p.r.length) ? 1 : 0), p.r.length) }),
    manijas: p => [{ k: 'k', min: 0, max: p.r.length - 1, paso: 1, r: 11, en: v => XPK.at(170, 112, 54, 90 - v.k * 360 / p.r.length), de: (x, y) => R(mod(90 - Math.atan2(112 - y, x - 170) * 180 / Math.PI, 360) / 360 * p.r.length) % p.r.length }],
    ok: (v, p) => v.k === mod(p.de + p.pasos, p.r.length), sol: p => ({ k: mod(p.de + p.pasos, p.r.length) }), texto: p => `sobran ${mod(Math.abs(p.pasos), p.r.length)}: ${p.r[mod(p.de + p.pasos, p.r.length)]}`, alto: () => 226, ms: 2400, pie: 'Arrastra la flecha hasta tu respuesta.',
    dib(v, K, p, f) { const n = p.r.length, c = f ? mod(p.de + R(p.pasos * f), n) : -1; return K.c(170, 112, 86, 'fn') + p.r.map((t, i) => { const [x, y] = K.at(170, 112, 86, 90 - i * 360 / n); const fin = f >= 1 && i === mod(p.de + p.pasos, n); return (p.color && i === c && f < 1 ? K.c(x, y, 24, 'fn') : '') + (fin && p.color ? K.c(x, y, 25, 'fop') + K.c(x, y, 25, 'fo') : '') + K.c(x, y, 19, 'fop') + K.c(x, y, 19, fin && !p.color ? 'fo' : i === c && !p.color ? 'fg' : p.color ? CL[i % CL.length] : i === p.de && !p.sinDe ? 'fa' : 'fc') + K.t(x, y + 5, t, p.color && i % 5 < 4 ? 'tc s' : 's'); }).join('') + K.ar(170, 112, ...K.at(170, 112, 54, 90 - v.k * 360 / n), 'la gr') + (f ? K.c(170, 112, 24, 'fop') + K.t(170, 117, R(Math.abs(p.pasos) * f), 'b ta') : ''); },
    lee: (v, p) => { const n = p.r.length, a = Math.abs(p.pasos); return `$${a} = ${Math.floor(a / n)} \\cdot ${n} + ${a % n}$`; },
    aviso(v, p) { const n = p.r.length, m = mod(p.de + p.pasos, n); return v.k === p.de ? 'Ahí quedaría si no sobrara nada.' : !p.color && v.k === mod(p.de - p.pasos, n) ? 'Contaste hacia el otro lado.' : mod(v.k - m, n) === 1 || mod(m - v.k, n) === 1 ? 'Por uno: revisa desde dónde se empieza a contar.' : 'Las vueltas completas no cambian nada: solo cuenta lo que sobra.'; }, bien: () => 'Las vueltas completas sobran; manda el residuo.', ...d,
  });
  rueda('pieza-ciclo'); rueda('dia-semana'); rueda('retrocede-ruleta');
  XG.cuenta('vueltas-sobran', 74, (K, p) => [...(p.palabra + p.palabra + p.palabra.slice(0, 2))].map((l, i, a) => K.r(170 + (i - a.length / 2) * 25 + 1, 20, 23, 32, i < p.palabra.length ? 'fa' : 'fc', 4) + K.t(170 + (i - a.length / 2 + 0.5) * 25, 42, l)).join('') + K.t(330, 42, '…', 'tm'));
  XG.cuenta('ultima-ciclo', 92, (K, p) => fila(K, [1, 2, 3, 4, 5].map(k => `${p.base ** k}`), 38) + [1, 2, 3, 4, 5].map(k => K.t(xs(5, k - 1), 24, `${p.base}${'⁰¹²³⁴⁵'[k]}`, 's ta')).join(''));
  XG.figura('coinciden-otra', {
    ini: () => ({ t: 1 }), manijas: p => [{ k: 't', min: 1, max: p.max, paso: 1, et: p.et }], ok: (v, p) => { let m = p.a; while (m % p.b) m += p.a; return v.t === m; }, sol: p => { let m = p.a; while (m % p.b) m += p.a; return { t: m }; }, texto(p) { let m = p.a; while (m % p.b) m += p.a; return `$\\text{mcm}(${p.a}, ${p.b}) = ${m}$`; }, alto: () => 176, ms: 2000, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const X = t => 20 + t * 300 / p.max; return [[p.a, 46, 'fF', 'tf', p.na], [p.b, 92, 'fG', 'tg', p.nb]].map(([m, y, cl, tc, s]) => { let h = K.l(X(0), y, X(p.max), y, 'lm') + K.t(20, y - 14, s, `s ${tc}`, 'start') + K.c(X(0), y, 5, cl); if (f) for (let t = m; t <= p.max * f + 1e-9; t += m) h += K.c(X(t), y, 5, cl); return h; }).join('') + K.f(f, K.l(X(v.t), 34, X(v.t), 104, 'la')); },
    lee: (v, p) => `$${R(v.t)} = ${Math.floor(R(v.t) / p.a)} \\cdot ${p.a} + ${R(v.t) % p.a} \\qquad ${R(v.t)} = ${Math.floor(R(v.t) / p.b)} \\cdot ${p.b} + ${R(v.t) % p.b}$`, aviso: (v, p) => (v.t === p.a * p.b ? 'Ahí coinciden, pero ya habían coincidido antes.' : v.t === p.a + p.b ? 'Los tiempos no se suman: busca un múltiplo de los dos.' : v.t % p.a === 0 || v.t % p.b === 0 ? 'Ahí solo le toca a uno de los dos.' : 'Ahí no le toca a ninguno.'), bien: () => 'Es el primer múltiplo de los dos.',
  });
  XG.marca('mismo-residuo', {
    sitios: p => p.nums.map((_, i) => ({ x: 50 + (i % 4) * 80, y: 90 + Math.floor(i / 4) * 56, w: 68, h: 46 })), cara: (K, p, i) => K.t(50 + (i % 4) * 80, 96 + Math.floor(i / 4) * 56, p.nums[i], 'b'), alto: p => 66 + Math.ceil(p.nums.length / 4) * 56, fondo: (K, p) => Array.from({ length: p.c }, (_, i) => K.c(170 + (i - (p.c - 1) / 2) * 36, 32, 14, mod(p.de - 1, p.c) === i ? 'fA' : 'fc') + K.t(170 + (i - (p.c - 1) / 2) * 36, 37, i + 1, mod(p.de - 1, p.c) === i ? 'tc s' : 's')).join(''),
    sol: p => p.nums.map((_, i) => i).filter(i => mod(p.nums[i] - p.de, p.c) === 0), aviso(on, p) { const i = on.findIndex((x, k) => x && mod(p.nums[k] - p.de, p.c)); return i >= 0 ? `El ${p.nums[i]} deja residuo ${p.nums[i] % p.c}, no ${p.de % p.c}.` : `Falta alguno con residuo ${p.de % p.c}.`; }, bien: p => `Todos dejan residuo ${p.de % p.c} al dividir entre ${p.c}.`, texto: p => p.nums.filter(n => mod(n - p.de, p.c) === 0).join(', '), pie: 'Toca todos los que caen en el mismo lugar.',
  });
  XG.ascensor('sube-residuo', 40, 1, neutro);
})();
;
//#archivo js/games/codigos-escena.js
// Ejercicios de «Codificación» (pu-cd-1 y pu-cd-2) con las escenas de la explicación: disco de letras, letras con valor, bombillos y
// máquinas. Armazones en figura-kit.js, logica-kit.js y conteo-escena.js (XG.cuenta, XG.ascensor).
(() => {
  const R = Math.round, ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', N = l => ABC.indexOf(l) + 1;
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const X = (n, i, w = 60) => R(170 + (i - (n - 1) / 2) * w);
  // Alfabeto en dos renglones (sin números mientras se responde).
  const LX = i => 22 + (i % 13) * 24.6, LY = (i, y) => y + (i < 13 ? 0 : 1) * 58;
  const alfabeto = (K, y, on = '') => [...ABC].map((l, i) => K.t(22 + (i % 13) * 24.6, y + (i < 13 ? 0 : 24), l, on.includes(l) ? 'ta' : 's tm')).join('');
  const flecha = (K, y, a, b) => K.t(136, y, a, 'b', 'end') + K.ar(148, y - 6, 186, y - 6, 'lm') + K.t(200, y, b, 'b ta', 'start');

  // ------------------------------------------------------------------------------------------- pu-cd-1 · claves de sustitución
  // Cuántos lugares avanza la clave.  params { de, a }   v { k }
  XG.figura('avanza-clave', {
    ini: () => ({ k: 1 }), manijas: () => [{ k: 'k', min: 0, max: 25, paso: 1, et: 'lugares' }], ok: (v, p) => v.k === (N(p.a) - N(p.de) + 26) % 26, sol: p => ({ k: (N(p.a) - N(p.de) + 26) % 26 }), texto: p => `${(N(p.a) - N(p.de) + 26) % 26} lugares`, alto: () => 262, ms: 1900, pie: 'Mueve la perilla.',
    dib(v, K, p, f) { const A = i => 90 - i * 360 / 26, a = N(p.de) - 1, k = R(R(v.k) * f); let h = K.c(170, 106, 92, 'fn'); for (let i = 0; i < 26; i++) { const [x, y] = K.at(170, 106, 92, A(i)), on = ABC[i] === p.de ? 'fa' : ABC[i] === p.a ? 'fg' : ''; h += K.c(x, y, 11, 'fop') + (on ? K.c(x, y, 11, on) : '') + K.t(x, y + 5, ABC[i], 's'); } if (f) { for (let j = 1; j <= k; j++) h += K.c(...K.at(170, 106, 70, A(a + j)), 4, ABC[(a + j) % 26] === p.a ? 'fG' : 'fA'); h += K.t(170, 112, `${k}`, 'B ta'); } else h += K.t(170, 112, `${p.de} → ${p.a}`, 'b ta'); return h; },
    lee: (v, p) => `$\\text{${p.de}} \\to \\text{${ABC[(N(p.de) - 1 + R(v.k)) % 26]}}$`, aviso(v, p) { const m = (N(p.a) - N(p.de) + 26) % 26; return v.k === 26 - m ? `Contaste de la ${p.a} a la ${p.de}: hay que ir de la ${p.de} a la ${p.a}.` : v.k === m + 1 ? `La ${p.de} es el punto de partida: no se cuenta.` : `Con ${v.k}, la ${p.de} cae en la ${ABC[(N(p.de) - 1 + v.k) % 26]}.`; }, bien: () => 'Después de la Z sigue la A.',
  });
  // Letras que se ponen en fila.  params { w (letras de arriba), fichas, metas, mira, trampas?, ok }
  const letras = (nombre, rot) => XG.rotula(nombre, {
    slots: p => [...p.metas].map((_, i) => ({ x: X(p.metas.length, i), y: 118, w: 52, h: 42 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(''), alto: () => 212,
    fondo: (K, p) => [...p.w].map((l, i) => { const x = X(p.w.length, i); return K.t(x, 50, l, 'B') + K.ar(x, 60, x, 90, 'lm'); }).join('') + K.t(170, 18, rot, 's tm') + alfabeto(K, 174), aviso: avisa, bien: p => p.ok,
  });
  letras('cifra-palabra', 'se cifra'); letras('descifra-mensaje', 'se descifra');
  XG.rotula('suma-letras', {
    slots: p => p.metas.map((_, i) => ({ x: R(40 + i * 62 + (i === p.w.length ? 12 : 0)), y: 82, w: i === p.w.length ? 60 : 52, h: 42 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 166,
    fondo: (K, p) => [...p.w].map((l, i) => K.t(40 + i * 62, 48, l, 'B ta') + K.t(71 + i * 62 + (i === p.w.length - 1 ? 3 : 0), 88, i === p.w.length - 1 ? '=' : '+', 'b')).join('') + K.t(40 + p.w.length * 62 + 12, 48, 'total', 's tm') + alfabeto(K, 132), aviso: avisa, bien: p => p.ok,
  });
  // Qué letra falta.  params { w ('M_L'), total, meta }   v { i }
  const suma = (p, l) => [...p.w].reduce((a, x) => a + N(x === '_' ? l : x), 0);
  XG.figura('letra-falta', {
    ini: () => ({ i: 18 }), manijas: () => [{ k: 'i', min: 0, max: 25, paso: 1, r: 13, rot: v => ABC[R(v.i)], en: v => [LX(R(v.i)), LY(R(v.i), 96)], de: (x, y) => Math.max(0, Math.min(12, R((x - 22) / 24.6))) + (y > 125 ? 13 : 0) }], ok: (v, p) => ABC[v.i] === p.meta, sol: p => ({ i: N(p.meta) - 1 }), texto: p => `${p.w.replace('_', p.meta)}: ${suma(p, p.meta)}`, alto: () => 192, pie: 'Arrastra el señalador por el alfabeto.',
    dib: (v, K, p, f) => [...p.w].map((l, i) => K.r(X(p.w.length, i, 50) - 21, 8, 42, 44, 'fc', 9) + K.t(X(p.w.length, i, 50), 38, l === '_' ? (f ? ABC[R(v.i)] : '?') : l, l === '_' ? 'b ta' : 'b') + K.f(f, K.t(X(p.w.length, i, 50), 70, N(l === '_' ? ABC[R(v.i)] : l), 's tg'))).join('') + K.t(316, 36, `= ${p.total}`, 'b tg', 'end') + [...ABC].map((l, i) => K.c(LX(i), LY(i, 96), 11.5, f && i === R(v.i) ? (l === p.meta ? 'fo' : 'ff') : 'fc') + K.t(LX(i), LY(i, 96) + 5, l, 's') + (i % 5 === 4 || f ? K.f(i % 5 === 4 ? 1 : f, K.t(LX(i), LY(i, 96) + 27, i + 1, 's tm')) : '')).join(''),
    lee: (v, p) => `$${[...p.w].map(l => N(l === '_' ? ABC[R(v.i)] : l)).join(' + ')} = ${suma(p, ABC[R(v.i)])}$`, aviso: (v, p) => `Con la ${ABC[v.i]} la palabra vale ${suma(p, ABC[v.i])}: ${suma(p, ABC[v.i]) > p.total ? 'se pasa' : 'le falta'}.`, bien: p => 'Al total se le quitan las letras que se conocen.',
  });
  const BIT = [16, 8, 4, 2, 1], focos = (K, b, y) => BIT.map((n, i) => K.c(50 + i * 60, y, 22, b?.[i] === '1' ? 'fG' : 'fc') + K.t(50 + i * 60, y + 6, n, b?.[i] === '1' ? 'tc' : 'tm')).join('');
  XG.marca('prende-focos', {
    sitios: () => BIT.map((_, i) => ({ x: 50 + i * 60, y: 66, w: 52, h: 60 })), cara: (K, p, i, on) => K.c(50 + i * 60, 60, 18, on ? 'fG' : 'fc') + K.t(50 + i * 60, 66, BIT[i], on ? 'tc' : 'tm') + K.t(50 + i * 60, 90, on ? '1' : '0', 's'), alto: () => 108, fondo: (K, p) => K.t(170, 22, `número: ${p.n}`, 'b ta'), nombre: (p, i) => `bombillo de ${BIT[i]}`,
    sol: p => BIT.map((b, i) => (p.n & b ? i : -1)).filter(i => i >= 0), aviso(on, p) { const s = BIT.reduce((a, b, i) => a + (on[i] ? b : 0), 0); return `Los prendidos suman ${s}: ${s > p.n ? 'se pasa' : 'le falta'}.`; }, bien: p => 'Primero el más grande que quepa, y sigue lo que falta.', texto: p => `${BIT.filter(b => p.n & b).join(' + ')} = ${p.n}`, pie: 'Toca los bombillos que van prendidos.',
  });
  XG.cuenta('lee-tablero', 92, (K, p) => focos(K, p.b, 42) + [...p.b].map((b, i) => K.t(50 + i * 60, 86, b, 'b')).join(''));
  XG.ascensor('sube-codigo', 50, 1, ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.']);

  // ------------------------------------------------------------------------------------------------ pu-cd-2 · deducir la regla
  const maq = (K, e, y) => e.map(([a, b], i) => flecha(K, y + i * 28, a, b)).join('');
  XG.marca('regla-todos', {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 116 + i * 44, w: 320, h: 38 })), cara: (K, p, i) => K.t(170, 121 + i * 44, p.casos[i].t, 's'), alto: p => 96 + p.casos.length * 44, fondo: (K, p) => maq(K, p.e, 28),
    sol: p => p.casos.map((_, i) => i).filter(i => p.e.every(([a, b]) => p.casos[i].f(a) === b)), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.e.every(([a, b]) => p.casos[k].f(a) === b)); if (i < 0) return 'Falta otra que también funciona con los tres.'; const [a, b] = p.e.find(([a, b]) => p.casos[i].f(a) !== b); return `«${p.casos[i].t}» con ${a} da ${p.casos[i].f(a)}, no ${b}.`; }, bien: () => 'Una regla sirve si funciona con todos los ejemplos.', texto: p => p.casos.filter(c => p.e.every(([a, b]) => c.f(a) === b)).map(c => c.t).join('; '), pie: 'Toca todas las reglas que sirven.',
  });
  XG.rotula('maquina-cifras', {
    slots: () => [{ x: 94, y: 138, w: 120, h: 42 }, { x: 246, y: 138, w: 120, h: 42 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(': '), alto: () => 186, fondo: (K, p) => maq(K, p.e, 28) + K.t(94, 178, 'con las cifras', 's tm') + K.t(246, 178, `con ${p.ask}`, 's tm'), aviso: avisa, bien: p => p.ok,
  });
  XG.cuenta('maquina-dos-pasos', 96, (K, p) => maq(K, p.e, 28));
  const puestos = nombre => XG.rotula(nombre, {
    slots: p => p.metas.map((_, i) => ({ x: X(p.metas.length, i), y: 130, w: 52, h: 42 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(''), alto: () => 160, fondo: (K, p) => flecha(K, 32, p.de, p.a) + K.t(170, 86, p.ask, 'b ta') + K.t(170, 62, p.rot, 's tm'), aviso: avisa, bien: p => p.ok,
  });
  puestos('puestos-cambian'); puestos('devuelve-puestos');
  XG.rotula('avances-crecen', {
    slots: p => p.metas.map((_, i) => ({ x: X(3, i % 3, 74), y: i < 3 ? 98 : 148, w: 60, h: 42 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' '), alto: () => 213, fondo: (K, p) => flecha(K, 28, p.de, p.a) + [...p.ask].map((l, i) => K.t(X(3, i, 74), 68, l, 'B')).join('') + K.t(8, 103, 'avance', 's tm', 'start') + K.t(8, 153, 'letra', 's tm', 'start') + alfabeto(K, 186), aviso: avisa, bien: p => p.ok,
  });
  XG.rotula('clave-comparada', {
    slots: p => p.metas.map((_, i) => ({ x: X(p.metas.length, i, 64), y: 136, w: 54, h: 42 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(''), alto: () => 168, fondo: (K, p) => p.filas.map((s, r) => [...s].map((t, i) => K.r(86 + r * 168 + (i - 1) * 46 - 20, 10, 40, 44, 'fc', 9) + K.t(86 + r * 168 + (i - 1) * 46, 38, t, 'b ta')).join('')).join('') + [...p.ask].map((l, i) => K.t(X(p.ask.length, i, 64), 96, l, 'B')).join(''), aviso: avisa, bien: p => p.ok,
  });
  XG.ascensor('sube-regla', 50, 1, ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.']);
})();
;
//#archivo js/games/graficas-escena.js
// Ejercicios de «Tablas y gráficas» (pu-gr-1 a pu-gr-3) con las escenas de la explicación: barras con eje, tortas, barras que se nivelan,
// balanza de grupos y grupos de personas. Armazones en figura-kit.js, logica-kit.js y conteo-escena.js (XG.cuenta, XG.ascensor).
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100), neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'];
  // Barras con eje desde `lo` hasta `hi`, con una línea cada `st`.
  const Y0 = 140, H = 116, YB = (x, hi, lo = 0) => Y0 - Math.max(0, x - lo) / (hi - lo) * H;
  const eje = (K, hi, st, lo = 0) => { let h = ''; for (let k = lo; k <= hi; k += st) h += K.l(60, YB(k, hi, lo), 320, YB(k, hi, lo), 'ls') + K.t(52, YB(k, hi, lo) + 4, k, 's tm', 'end'); return h; };
  const barras = (K, vals, rot, hi, lo = 0) => vals.map((x, i) => { const w = 250 / vals.length, y = YB(x, hi, lo); return K.r(66 + i * w + 10, y, w - 20, Y0 - y, ['fa', 'fg'][i % 2], 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, rot[i], 's'); }).join('');
  const frases = (nombre, pie) => { const si = p => p.casos.map((_, i) => i).filter(i => p.casos[i].si); XG.marca(nombre, {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 24 + i * 44, w: 330, h: 38 })), cara: (K, p, i) => K.t(170, 29 + i * 44, p.casos[i].t, 's'), alto: p => p.casos.length * 44 + 6, sol: si,
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : p.falta; }, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i].t).join('; '), pie,
  }); };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ----------------------------------------------------------------------------------------------- pu-gr-1 · leer gráficas
  XG.cuenta('lee-escala', 160, (K, p) => eje(K, p.hi, p.st) + barras(K, p.vals, p.rot, p.hi));
  XG.figura('pasa-tabla', {
    ini: p => ({ a: p.st, b: p.st, c: p.st }), manijas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: p.hi, paso: p.paso, r: 10, en: v => [66 + (i + 0.5) * 250 / 3, YB(v[k], p.hi)], de: (x, y) => (Y0 - y) / H * p.hi })), ok: (v, p) => v.a === p.vals[0] && v.b === p.vals[1] && v.c === p.vals[2], sol: p => ({ a: p.vals[0], b: p.vals[1], c: p.vals[2] }), texto: p => p.rot.map((r, i) => `${r}: ${p.vals[i]}`).join('; '), alto: () => 164, pie: 'Arrastra la punta de cada barra.',
    dib: (v, K, p, f) => eje(K, p.hi, p.st) + barras(K, [v.a, v.b, v.c], p.rot, p.hi) + K.f(f, [v.a, v.b, v.c].map((x, i) => K.t(66 + (i + 0.5) * 250 / 3, YB(x, p.hi) - 14, R(x), 's ta')).join('')),
    aviso(v, p) { const i = [v.a, v.b, v.c].findIndex((x, k) => x !== p.vals[k]), x = [v.a, v.b, v.c][i]; return `La barra de ${p.rot[i]} quedó en ${x} y debía llegar a ${p.vals[i]}: cada línea vale ${p.st}.`; }, bien: (v, p) => `Cada línea vale ${p.st}; la mitad de una línea son ${p.st / 2}.`,
  });
  // Qué tramo crece más en porcentaje.  params { v: [números] }
  const pct = (v, i) => (v[i + 1] - v[i]) / v[i];
  const mejorT = p => p.v.slice(1).map((_, i) => i).reduce((a, i) => (pct(p.v, i) > pct(p.v, a) ? i : a), 0);
  XG.marca('mayor-tramo', {
    sitios: p => p.v.slice(1).map((_, i) => ({ x: 62 + i * 108, y: 172, w: 98, h: 42 })), cara: (K, p, i) => K.t(62 + i * 108, 178, `${p.v[i]} → ${p.v[i + 1]}`), alto: () => 198, sol: p => [mejorT(p)],
    fondo: (K, p) => { const x = i => 40 + i * 260 / (p.v.length - 1), y = n => 136 - n * 2.8; return K.l(30, 136, 320, 136, 'lm') + K.pl(p.v.map((n, i) => [x(i), y(n)]), 'la gr') + p.v.map((n, i) => K.c(x(i), y(n), 5, 'fA') + K.t(x(i), y(n) - 12, n, 's')).join(''); },
    aviso(on, p) { const n = on.filter(Boolean).length, i = on.indexOf(true), u = p.v.slice(1).map((_, k) => p.v[k + 1] - p.v[k]); return n > 1 ? 'Es un solo tramo.' : u[i] === Math.max(...u) ? 'Ese sube más unidades; en porcentaje hay que dividir entre lo de antes.' : `De ${p.v[i]} a ${p.v[i + 1]} sube ${u[i]} sobre ${p.v[i]}; otro tramo sube más en porcentaje.`; }, bien: () => 'El cambio se divide entre el valor de antes.', texto: p => `${p.v[mejorT(p)]} → ${p.v[mejorT(p) + 1]}: ${N(pct(p.v, mejorT(p)) * 100)} %`, pie: 'Toca el tramo.',
  });
  XG.figura('barra-baja', {
    ini: p => ({ b: p.a }), manijas: p => [{ k: 'b', min: 10, max: p.max, paso: 2, r: 11, en: v => [235, 178 - v.b * 1.6], de: (x, y) => (178 - y) / 1.6 }], ok: (v, p) => v.b * 100 === p.a * (100 - p.pc), sol: p => ({ b: p.a * (100 - p.pc) / 100 }), texto: p => `${p.a} − ${p.a * p.pc / 100} = ${p.a * (100 - p.pc) / 100}`, alto: () => 208, pie: 'Arrastra la punta de la barra de ahora.',
    dib: (v, K, p, f) => K.l(40, 178, 300, 178, 'lm') + K.r(70, 178 - p.a * 1.6, 70, p.a * 1.6, 'fa') + K.r(200, 178 - v.b * 1.6, 70, v.b * 1.6, 'fg') + K.l(70, 178 - p.a * 1.6, 290, 178 - p.a * 1.6, 'lm d') + K.t(105, 198, `antes ${p.a}`, 's') + K.t(235, 198, `ahora ${R(v.b)}`, 's') + K.f(f, K.t(170, 20, `${N((v.b - p.a) / p.a * 100)} %`, 'tf')),
    lee: (v, p) => `$\\tfrac{${N(v.b)} - ${p.a}}{${p.a}} = ${N((v.b - p.a) / p.a * 100)}\\,\\%$`, aviso: (v, p) => (v.b === p.a - p.pc ? `Quitaste ${p.pc} unidades; había que quitar el ${p.pc} % de ${p.a}.` : v.b === p.a * p.pc / 100 ? 'Eso es lo que bajó; la barra muestra lo que quedó.' : v.b > p.a ? 'Así sube en vez de bajar.' : v.b * 100 > p.a * (100 - p.pc) ? 'Bajó menos de lo que se pide.' : 'Bajó más de lo que se pide.'), bien: (v, p) => `El ${p.pc} % de ${p.a} es ${p.a * p.pc / 100}.`,
  });
  XG.cuenta('ida-vuelta-porciento', 128, (K, p) => K.r(46, 106 - p.a * 1.6, 40, p.a * 1.6, 'fa', 3) + K.r(120, 106 - p.b * 1.6, 40, p.b * 1.6, 'fg', 3) + K.r(206, 106 - p.b * 1.6, 40, p.b * 1.6, 'fg', 3) + K.r(280, 106 - p.a * 1.6, 40, p.a * 1.6, 'fa', 3) + K.l(30, 106, 330, 106, 'lm') + [[66, p.a], [140, p.b], [226, p.b], [300, p.a]].map(([x, n]) => K.t(x, 123, n, 's')).join('') + K.ar(90, 94, 116, 94, 'lg') + K.ar(250, 94, 276, 94, 'lg'));
  const torta = (K, g, r = '', t = '', q = 84) => K.c(150, q + 20, q, 'fc') + (g > 0 ? K.sec(150, q + 20, q, 90 - g, 90, 'fa') : '') + (r ? K.t(...K.at(150, q + 22, q * 0.6, 90 - g / 2), r, 's') : '') + K.t(250, 34, t, 's tm', 'start');
  XG.figura('abre-sector', {
    ini: () => ({ g: 18 }), manijas: () => [{ k: 'g', min: 9, max: 342, paso: 9, r: 10, en: v => XPK.at(150, 104, 84, 90 - v.g), de: (x, y, v) => { const g = ((90 - Math.atan2(104 - y, x - 150) * 180 / Math.PI) % 360 + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 342 : 9) : g; } }], ok: (v, p) => v.g * p.total === p.parte * 360, sol: p => ({ g: p.parte * 360 / p.total }), texto: p => `$${N(p.parte * 100 / p.total)}\\,\\%$, $${p.parte * 360 / p.total}^\\circ$`, alto: () => 208, pie: 'Arrastra el borde del sector.',
    dib: (v, K, p, f) => torta(K, v.g, '', `${R(v.g)}°`) + K.f(f, K.t(250, 66, `${N(v.g / 3.6)} %`, 'ta', 'start') + K.t(250, 98, `${N(v.g / 360 * p.total)} de`, 's tm', 'start') + K.t(250, 118, `${p.total}`, 's tm', 'start')),
    lee: (v, p) => `$${N(v.g / 3.6)}\\,\\% \\text{ de } ${p.total} = ${N(v.g / 360 * p.total)}$`, aviso: (v, p) => (v.g === p.parte ? 'No es un grado por persona: la vuelta completa, 360°, son todos.' : v.g === p.parte * 100 / p.total ? `Ese es el porcentaje; en grados, cada 1 % son 3.6°.` : `Así el sector muestra ${N(v.g / 360 * p.total)} personas.`), bien: p => 'El sector es la misma fracción de la vuelta que la parte es del total.',
  });
  XG.cuenta('sector-cantidad', 164, (K, p) => torta(K, p.g, `${p.g}°`, `${p.total} en total`, 64));
  XG.ascensor('sube-grafica', 100, 5, neutro);

  // --------------------------------------------------------------------------------------- pu-gr-2 · promedio, mediana y moda
  const U = 11, prom = d => d.reduce((a, b) => a + b, 0) / d.length;
  const nivel = (K, d, t) => { const w = 230 / d.length, m = prom(d); return K.l(40, 178, 300, 178, 'lm') + d.map((x, i) => { const y = x + (m - x) * t; return K.r(50 + i * w + 5, 178 - y * U, w - 10, y * U, 'fa', 3) + K.t(50 + (i + 0.5) * w, 196, x, 's'); }).join(''); };
  XG.figura('nivela-linea', {
    ini: p => ({ y: Math.max(...p.d) }), manijas: () => [{ k: 'y', min: 0, max: 14, paso: 0.5, r: 16, rot: v => N(v.y), en: v => [312, 178 - v.y * U], de: (x, y) => (178 - y) / U }], ok: (v, p) => v.y === prom(p.d), sol: p => ({ y: prom(p.d) }), texto: p => `$${p.d.reduce((a, b) => a + b, 0)} \\div ${p.d.length} = ${N(prom(p.d))}$`, alto: () => 206, pie: 'Arrastra la línea hasta el promedio.',
    dib: (v, K, p, f) => nivel(K, p.d, f) + K.l(44, 178 - v.y * U, 296, 178 - v.y * U, 'lg d'), lee: (v, p) => `$\\tfrac{${p.d.join(' + ')}}{${p.d.length}} = ${N(prom(p.d))}$`, aviso: (v, p) => (v.y === [...p.d].sort((a, b) => a - b)[(p.d.length - 1) / 2] ? 'Ese es el dato del medio: al repartir por igual queda otro nivel.' : v.y > prom(p.d) ? 'La línea quedó alta: no alcanza para llenar hasta ahí.' : 'La línea quedó baja: sobraría.'), bien: () => 'Lo que sobra en unas llena lo que falta en otras.',
  });
  XG.figura('dato-para-promedio', {
    ini: () => ({ x: 1 }), manijas: p => [{ k: 'x', min: 0, max: 14, paso: 1, r: 10, en: v => [50 + (p.d.length + 0.5) * 230 / (p.d.length + 1), 178 - v.x * U], de: (x, y) => (178 - y) / U }], ok: (v, p) => v.x === p.m * (p.d.length + 1) - p.d.reduce((a, b) => a + b, 0), sol: p => ({ x: p.m * (p.d.length + 1) - p.d.reduce((a, b) => a + b, 0) }), texto: p => `$${p.m * (p.d.length + 1)} - ${p.d.reduce((a, b) => a + b, 0)} = ${p.m * (p.d.length + 1) - p.d.reduce((a, b) => a + b, 0)}$`, alto: () => 206, pie: 'Sube o baja la última barra.',
    dib: (v, K, p, f) => nivel(K, [...p.d, v.x].map(x => R(x * 10) / 10), f) + K.l(44, 178 - p.m * U, 296, 178 - p.m * U, 'lg d') + K.t(302, 183 - p.m * U, p.m, 'tg', 'start'), lee: (v, p) => `$\\tfrac{${p.d.join(' + ')} + ${N(v.x)}}{${p.d.length + 1}} = ${N(prom([...p.d, v.x]))}$`, aviso: (v, p) => (v.x === p.m ? 'Con el mismo promedio no alcanza: los otros tienen que quedar compensados.' : `Así el promedio es ${N(prom([...p.d, v.x]))}.`), bien: (v, p) => `Los ${p.d.length + 1} datos deben sumar ${p.m * (p.d.length + 1)}.`,
  });
  XG.rotula('ordena-centro', {
    slots: p => p.metas.map((_, i) => (i < p.d.length ? { x: R(170 + (i - (p.d.length - 1) / 2) * 47), y: 76, w: 42, h: 40 } : { x: 170, y: 138, w: 64, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas.slice(0, -1).join(', ')}: mediana ${p.metas.at(-1)}`, alto: () => 182, fondo: (K, p) => K.t(170, 34, p.d.join(' · '), 'b ta') + K.t(170, 176, 'mediana', 's tm'), aviso: avisa, bien: p => p.ok,
  });
  XG.cuenta('centros-par', 60, (K, p) => K.t(170, 38, p.d.join(' · '), 'b ta'));
  const fichas = (nombre, d) => { const si = p => p.fichas.map((_, i) => i).filter(i => d.vale(p.fichas[i], p)); XG.marca(nombre, {
    sitios: p => p.fichas.map((_, i) => ({ x: (p.cols === 2 ? [92, 248] : [62, 170, 278])[i % p.cols], y: d.y + Math.floor(i / p.cols) * 56, w: p.cols === 2 ? 148 : 100, h: 46 })), cara: (K, p, i) => K.t((p.cols === 2 ? [92, 248] : [62, 170, 278])[i % p.cols], d.y + 6 + Math.floor(i / p.cols) * 56, p.fichas[i]), alto: p => d.y + Math.ceil(p.fichas.length / p.cols) * 56 - 26, fondo: d.fondo, sol: si, aviso: d.aviso, bien: d.bien, texto: p => si(p).map(i => p.fichas[i]).join(', '), pie: d.pie,
  }); };
  const CEN = { promedio: prom, suma: d => d.reduce((a, b) => a + b, 0), mediana: d => [...d].sort((a, b) => a - b)[(d.length - 1) / 2], moda: d => [...d].sort((a, b) => d.filter(x => x === b).length - d.filter(x => x === a).length || a - b)[0] };
  const cambia = (t, p) => CEN[t](p.d) !== CEN[t](p.e);
  fichas('dato-exagerado', { y: 106, vale: cambia, pie: 'Toca todos los que cambian.', fondo: (K, p) => K.t(170, 28, p.d.join(' · '), 'b') + K.ar(170, 36, 170, 54, 'lm') + K.t(170, 74, p.e.join(' · '), 'b ta'), aviso(on, p) { const i = on.findIndex((x, k) => x && !cambia(p.fichas[k], p)); return i >= 0 ? `La ${p.fichas[i]} sigue igual: era ${CEN[p.fichas[i]](p.d)} y es ${CEN[p.fichas[i]](p.e)}.` : 'Falta otro que también cambia.'; }, bien: () => 'Un dato exagerado jala el promedio, no el del medio.' });
  const peso = p => p.g.reduce((a, [n, x]) => a + n * x, 0) / p.g.reduce((a, [n]) => a + n, 0);
  XG.figura('apoyo-grupos', {
    ini: () => ({ x: 5 }), manijas: () => [{ k: 'x', min: 0, max: 10, paso: 0.5, r: 11, en: v => [30 + v.x * 28, 182], de: x => (x - 30) / 28 }], ok: (v, p) => v.x === peso(p), sol: p => ({ x: peso(p) }), texto: p => `${N(peso(p))}`, alto: () => 208, pie: 'Arrastra el apoyo.',
    dib(v, K, p, f) { const X = x => 30 + x * 28, y = 140, g = Math.max(-9, Math.min(9, (peso(p) - v.x) * 4)) * f; let h = ''; for (let k = 0; k <= 10; k++) h += K.l(X(k), y, X(k), y + 5, 'lm') + K.t(X(k), y + 20, k, 's tm'); h += K.l(X(0), y, X(10), y, 'gr'); p.g.forEach(([n, x], j) => { for (let i = 0; i < n; i++) h += K.c(X(x), y - 10 - i * 17, 8, j ? 'fG' : 'fA'); }); return `<g transform="rotate(${N(g)} ${N(X(v.x))} ${y})">${h}</g>` + K.p([[X(v.x), y + 26], [X(v.x) - 14, y + 48], [X(v.x) + 14, y + 48]], 'fF'); },
    lee: (v, p) => `$\\tfrac{${p.g.map(([n, x]) => `${n} \\cdot ${x}`).join(' + ')}}{${p.g.reduce((a, [n]) => a + n, 0)}} = ${N(peso(p))}$`, aviso: (v, p) => (v.x === prom(p.g.map(([, x]) => x)) ? 'Ese es el centro de los dos valores, como si los grupos fueran iguales.' : v.x < peso(p) ? 'La tabla se inclina a la derecha.' : 'La tabla se inclina a la izquierda.'), bien: () => 'El grupo grande jala más.',
  });
  XG.cuenta('meses-mas', 60, (K, p) => Array.from({ length: p.n + p.mas }, (_, i) => K.c(170 + (i - (p.n + p.mas - 1) / 2) * 36, 30, 13, i < p.n ? 'fa' : 'fg')).join(''));
  XG.ascensor('sube-centro', 30, 1, neutro);

  // ------------------------------------------------------------------------------------------- pu-gr-3 · qué se puede concluir
  XG.figura('sube-piso', {
    ini: () => ({ f: 0 }), manijas: p => [{ k: 'f', min: 0, max: p.a - 2, paso: 1, et: 'el eje empieza en' }], ok: (v, p) => (p.b - v.f) === p.veces * (p.a - v.f), sol: p => ({ f: (p.veces * p.a - p.b) / (p.veces - 1) }), texto: p => `el eje empieza en ${(p.veces * p.a - p.b) / (p.veces - 1)}`, alto: () => 254, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => { const lo = v.f * f, Y = x => 170 - Math.max(0, (x - lo) / (p.b - lo)) * 130; return K.l(60, 170, 310, 170, 'lm') + K.t(52, 174, R(lo), 's tm', 'end') + K.r(90, Y(p.a), 70, 170 - Y(p.a), 'fa') + K.r(210, Y(p.b), 70, 170 - Y(p.b), 'fg') + K.t(125, 188, `A: ${p.a}`, 's') + K.t(245, 188, `B: ${p.b}`, 's'); },
    lee: (v, p) => `$\\tfrac{${p.b} - ${N(v.f)}}{${p.a} - ${N(v.f)}} = ${N((p.b - v.f) / (p.a - v.f))}$`, aviso: (v, p) => `Con el piso en ${v.f}, las barras miden ${p.a - v.f} y ${p.b - v.f}: B se ve ${N((p.b - v.f) / (p.a - v.f))} veces tan alta como A.`, bien: (v, p) => `Miden ${p.a - v.f} y ${p.b - v.f}, aunque los datos son ${p.a} y ${p.b}.`,
  });
  XG.cuenta('diferencia-real', 160, (K, p) => eje(K, p.hi, p.st, p.lo) + barras(K, p.vals, p.rot, p.hi, p.lo));
  const par = t => t.split(' de ').map(Number);
  fichas('pasan-porciento', { y: 30, vale: (t, p) => par(t)[0] * 100 >= p.min * par(t)[1], pie: 'Toca todos los que cumplen.', aviso(on, p) { const i = on.findIndex((x, k) => x && par(p.fichas[k])[0] * 100 < p.min * par(p.fichas[k])[1]); return i >= 0 ? `${p.fichas[i]} es el ${N(R(par(p.fichas[i])[0] / par(p.fichas[i])[1] * 1000) / 10)} %.` : 'Falta un grupo: divide cada cantidad entre su total.'; }, bien: () => 'La proporción no depende de cuántos sean, sino de cuántos de cada cien.' });
  const gente = (K, x, n, k, cls) => Array.from({ length: n }, (_, i) => K.c(x + (i % 8) * 17, 46 + Math.floor(i / 8) * 17, 6.5, i < k ? cls : 'fc')).join('');
  XG.figura('misma-proporcion', {
    ini: () => ({ k: 1 }), manijas: p => [{ k: 'k', min: 0, max: p.tb, paso: 1, et: 'en el grupo B' }], ok: (v, p) => v.k * p.ta === p.ka * p.tb, sol: p => ({ k: p.ka * p.tb / p.ta }), texto: p => `${p.ka * p.tb / p.ta} de ${p.tb}`, alto: () => 208, pie: 'Mueve la perilla.',
    dib: (v, K, p, f) => K.t(86, 24, `A: ${p.ka} de ${p.ta}`, 's ta') + K.t(254, 24, `B: ${R(v.k)} de ${p.tb}`, 's tg') + gente(K, 26, p.ta, p.ka, 'fA') + gente(K, 194, p.tb, R(v.k), 'fG') + K.f(f, K.t(86, 144, `${N(p.ka / p.ta * 100)} %`, 'b ta') + K.t(254, 144, `${N(v.k / p.tb * 100)} %`, 'b tg')),
    lee: (v, p) => `$\\tfrac{${p.ka}}{${p.ta}} = ${N(p.ka / p.ta * 100)}\\,\\% \\qquad \\tfrac{${R(v.k)}}{${p.tb}} = ${N(v.k / p.tb * 100)}\\,\\%$`, aviso: (v, p) => (v.k === p.ka ? 'Es la misma cantidad, pero el grupo B es más grande.' : v.k === p.ka + p.tb - p.ta ? 'Sumaste la diferencia entre los grupos; la proporción se multiplica.' : v.k * p.ta > p.ka * p.tb ? 'En B la proporción quedó mayor.' : 'En B la proporción quedó menor.'), bien: (v, p) => `Los dos son el ${N(p.ka / p.ta * 100)} %.`,
  });
  XG.cuenta('muestra-parecida', 90, (K, p) => { const T = p.tot.reduce((a, b) => a + b, 0); let x = 20; return p.tot.map((n, i) => { const w = n / T * 300, h = K.r(x, 24, w, 40, ['fa', 'fg', 'ff'][i], 4) + K.t(x + w / 2, 50, n) + K.t(x + w / 2, 80, p.et[i], 's tm'); x += w; return h; }).join('') + K.t(170, 14, `${T} en total`, 's tm'); });
  frases('muestras-sirven', 'Toca todas las que sirven.'); frases('se-concluye', 'Toca todo lo que se concluye.');
  XG.ascensor('sube-dato-real', 100, 5, neutro);
})();
;
//#archivo js/games/proposiciones-escena.js
// Ejercicios de «Lógica proposicional» (pu-lo-1 a pu-lo-5) con las escenas de la explicación: interruptores, tablas de V y F, círculos y
// personas que mienten. Armazones en figura-kit.js, logica-kit.js y conteo-escena.js (XG.cuenta, XG.ascensor).
(() => {
  const VF = b => (b ? 'V' : 'F'), idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a mirar.', 'Le faltó. Vuelve a mirar.'];
  // Tabla de verdad: se tocan las filas en las que la frase es V.  params { cols: [títulos], f(p, q), pie? }
  const FIL = [[1, 1], [1, 0], [0, 1], [0, 0]], YF = i => 62 + i * 44;
  const tablaV = nombre => XG.marca(nombre, {
    sitios: () => FIL.map((_, i) => ({ x: 248, y: YF(i), w: 96, h: 38 })), cara: (K, p, i, on) => K.t(248, YF(i) + 6, VF(on), on ? 'b ta' : 'tm'), alto: () => 222, nombre: (p, i) => `fila ${i + 1}`,
    fondo: (K, p) => K.t(58, 26, 'p', 'b') + K.t(128, 26, 'q', 'b') + K.t(248, 26, p.frase, 'b ta') + K.l(20, 38, 320, 38, 'lm') + FIL.map(([a, b], i) => K.t(58, YF(i) + 6, VF(a)) + K.t(128, YF(i) + 6, VF(b))).join(''),
    sol: p => idx(4, i => p.f(!!FIL[i][0], !!FIL[i][1])), aviso(on, p) { const i = FIL.findIndex(([a, b], k) => on[k] !== !!p.f(!!a, !!b)), [a, b] = FIL[i]; return `Con p ${VF(a)} y q ${VF(b)} la frase es ${VF(p.f(!!a, !!b))}: ${p.regla}`; }, bien: p => p.ok, texto: p => FIL.map(([a, b]) => VF(p.f(!!a, !!b))).join(', '), pie: 'Toca las casillas que valen V. Las demás quedan en F.',
  });
  // Casillas con su rótulo, en renglones.  params { et, metas, fichas, mira, trampas?, ok }
  const renglones = (nombre, d = {}) => XG.rotula(nombre, {
    slots: p => p.metas.map((_, i) => ({ x: d.x ?? 250, y: (d.y0 ?? 30) + i * 48, w: d.w ?? 124, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => (d.y0 ?? 30) + p.metas.length * 48 - 18,
    fondo: (K, p) => (d.fondo?.(K, p) || '') + p.et.map((t, i) => K.t((d.x ?? 250) - (d.w ?? 124) / 2 - 12, (d.y0 ?? 30) + i * 48 + 5, t, t.length > 20 ? 's' : '', 'end')).join(''), aviso: avisa, bien: p => p.ok,
  });
  const frases = nombre => { const si = p => idx(p.casos.length, i => p.casos[i].si), y0 = p => (p.da ? 24 + p.da.length * 24 : 8); XG.marca(nombre, {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: y0(p) + 20 + i * 44, w: 330, h: 38 })), cara: (K, p, i) => K.t(170, y0(p) + 25 + i * 44, p.casos[i].t, 's'), alto: p => y0(p) + p.casos.length * 44 + 2, fondo: (K, p) => (p.da || []).map((t, i) => K.t(170, 20 + i * 24, t, 'ta')).join(''), sol: si,
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].si); return i >= 0 ? p.casos[i].no : p.falta; }, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i].t).join('; '), pie: 'Toca todas las que cumplen.',
  }); };
  // Negación en tres pedazos (en el mismo orden de la frase).
  const negacion = nombre => XG.rotula(nombre, {
    slots: () => [{ x: 170, y: 58, w: 190, h: 38 }, { x: 170, y: 102, w: 190, h: 38 }, { x: 170, y: 146, w: 190, h: 38 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' '), alto: () => 170, fondo: (K, p) => K.t(170, 24, p.frase, 'ta'), aviso: avisa, bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------------ pu-lo-1 · conectivos y tablas de verdad
  const LL = [[120, 46], [120, 126], [226, 86]];
  XG.marca('prende-circuito', {
    sitios: () => LL.map(([x, y]) => ({ x, y, w: 68, h: 56 })), alto: () => 170, nombre: (p, i) => `llave ${'pqr'[i]}`,
    cara: (K, p, i, on) => { const [x, y] = LL[i]; return K.c(x - 24, y, 4, 'fk') + K.c(x + 24, y, 4, 'fk') + K.l(x - 24, y, x + (on ? 24 : 18), y - (on ? 0 : 18), on ? 'la gr' : 'gr') + K.t(x, y + 20, 'pqr'[i], 's'); },
    fondo: K => K.l(10, 86, 60, 86) + K.pl([[96, 46], [60, 46], [60, 126], [96, 126]]) + K.pl([[144, 46], [178, 46], [178, 126], [144, 126]]) + K.l(178, 86, 202, 86) + K.l(250, 86, 284, 86) + K.c(304, 86, 20, 'fc') + K.t(304, 92, '?', 'tm'),
    sol: p => p.sol, aviso(on, p) { const l = (on[0] || on[1]) && on[2]; return on[p.abierta] ? `La llave ${'pqr'[p.abierta]} tenía que quedar abierta.` : l ? 'Prende, pero cerraste una llave de más.' : !on[2] ? 'Se corta en r: está en serie con todo lo demás.' : 'No llega corriente por ninguno de los dos caminos.'; }, bien: () => '(p o q) y r: un camino de la izquierda y además r.', texto: p => p.sol.map(i => 'pqr'[i]).join(' y '), pie: 'Toca una llave para cerrarla.',
  });
  XG.rotula('valor-frases', {
    slots: p => p.et.map((_, i) => ({ x: 170 + (i - (p.et.length - 1) / 2) * 64, y: 92, w: 56, h: 42 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '), alto: () => 124, fondo: (K, p) => K.t(170, 28, p.da, 'b ta') + p.et.map((t, i) => K.t(170 + (i - (p.et.length - 1) / 2) * 64, 62, t)).join(''), aviso: avisa, bien: p => p.ok,
  });
  tablaV('tabla-disyuncion'); frases('promesa-sigue');
  XG.cuenta('cuenta-filas', 70, (K, p) => K.t(170, 42, p.frase, 'B ta'));
  XG.rotula('nombra-columna', {
    slots: p => p.cols.map((_, i) => ({ x: 152 + i * 74, y: 206, w: 70, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 234, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(34, 26, 'p', 'b') + K.t(80, 26, 'q', 'b') + K.l(14, 38, 330, 38, 'lm') + FIL.map(([a, b], i) => K.t(34, 66 + i * 34, VF(a)) + K.t(80, 66 + i * 34, VF(b)) + p.cols.map((c, j) => K.t(152 + j * 74, 66 + i * 34, c[i], c[i] === 'V' ? 'ta' : 'tm')).join('')).join('') + p.cols.map((_, j) => K.t(152 + j * 74, 26, '?', 'tm')).join(''),
  });
  renglones('frase-larga', { w: 56, x: 280 });
  XG.ascensor('sube-filas', 40, 1, neutro);

  // ---------------------------------------------------------------------------------------- pu-lo-2 · negación y De Morgan
  negacion('niega-y'); negacion('niega-mezclada'); negacion('niega-cartel');
  tablaV('tabla-negada'); frases('casos-tumban'); renglones('parejas-negacion', { w: 148, x: 254 });
  const ZV = [[96, 92, 'solo p'], [170, 92, 'p y q'], [244, 92, 'solo q'], [300, 162, 'ninguna']];
  const venn = (K, a, b) => K.r(8, 8, 324, 176, 'fn', 8) + K.c(133, 92, 68, 'fa') + K.c(207, 92, 68, 'fg') + K.t(62, 36, a, 's ta') + K.t(278, 36, b, 's tg');
  const zonas = (nombre, pie) => XG.marca(nombre, {
    sitios: () => ZV.map(([x, y]) => ({ x, y, w: 44, h: 40 })), cara: (K, p, i, on) => K.t(ZV[i][0], ZV[i][1] + 6, on ? '✓' : '', 'b ta'), alto: () => 194, nombre: (p, i) => ZV[i][2], fondo: (K, p) => venn(K, p.a, p.b),
    sol: p => p.zonas, aviso(on, p) { const i = on.findIndex((x, k) => x !== p.zonas.includes(k)); return p.mira[i]; }, bien: p => p.ok, texto: p => p.zonas.map(i => ZV[i][2].replace('p', p.a).replace('q', p.b)).join('; '), pie,
  });
  zonas('pinta-negacion', 'Toca las zonas.');
  XG.ascensor('sube-niega', 20, 1, neutro);

  // -------------------------------------------------------------------------------------------------- pu-lo-3 · el condicional
  const Z3 = [[152, 116, 0], [226, 96, 1], [304, 170, 2]];
  XG.marca('zonas-posibles', {
    sitios: () => Z3.map(([x, y]) => ({ x, y, w: 46, h: 40 })), cara: (K, p, i, on) => K.t(Z3[i][0], Z3[i][1] + 6, on ? '✓' : '', 'b ta'), alto: () => 206, nombre: (p, i) => [p.p, `${p.q} sin ser ${p.p}`, `fuera de ${p.q}`][i],
    fondo: (K, p) => K.c(170, 104, 94, 'fg') + K.c(152, 116, 48, 'fa') + K.t(170, 34, p.q, 'tg') + K.t(152, 86, p.p, 's ta'), sol: p => p.zonas, aviso(on, p) { return p.mira[on.findIndex((x, k) => x !== p.zonas.includes(k))]; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca todas las zonas posibles.',
  });
  const siE = (K, p) => K.t(170, 24, p.frase, 'ta') + K.t(46, 74, 'si', 's tm') + K.t(46, 130, 'entonces', 's tm');
  XG.rotula('voltea-niega', { slots: () => [{ x: 200, y: 69, w: 190, h: 42 }, { x: 200, y: 125, w: 190, h: 42 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => `si ${p.metas[0]}, entonces ${p.metas[1]}`, alto: () => 154, fondo: siE, aviso: avisa, bien: p => p.ok });
  frases('mismo-condicional'); renglones('basta-falta', { w: 112, x: 274 });
  XG.marca('revisa-regla', {
    sitios: p => p.cartas.map((_, i) => ({ x: 88 + (i % 2) * 164, y: 40 + Math.floor(i / 2) * 76, w: 148, h: 62 })), cara: (K, p, i) => K.t(88 + (i % 2) * 164, 46 + Math.floor(i / 2) * 76, p.cartas[i].t, 's'), alto: p => 8 + Math.ceil(p.cartas.length / 2) * 76, sol: p => idx(p.cartas.length, i => p.cartas[i].si), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.cartas[k].si); return i >= 0 ? p.cartas[i].no : p.falta; }, bien: p => p.ok, texto: p => p.cartas.filter(c => c.si).map(c => c.t).join(' y '), pie: 'Toca a las que hay que revisar.',
  });
  renglones('deduce-seguro', { w: 112, x: 268 }); renglones('cadena-si', { w: 124, x: 254, y0: 100, fondo: (K, p) => p.da.map((t, i) => K.t(170, 22 + i * 24, t, i < 2 ? '' : 'ta')).join('') });
  XG.ascensor('sube-regla-si', 20, 1, neutro);

  // ------------------------------------------------------------------------------------ pu-lo-4 · cuantificadores y silogismos
  const rel = (v, r, x, y, s) => { const d = Math.hypot(v.x - x, v.y - y); return d <= s - r ? 'dentro' : d >= s + r ? 'fuera' : 'cruza'; };
  const eB = v => rel(v, 36, 130, 112, 88), eA = v => rel(v, 36, 108, 126, 40);
  XG.figura('dibujo-contra', {
    ini: () => ({ x: 290, y: 60 }), manijas: () => [{ k: ['x', 'y'], min: [40, 46], max: [300, 176], paso: 2, inv: [0, 1], r: 10, en: v => [v.x, v.y], de: (x, y) => [x, y] }], ok: v => eB(v) !== 'fuera' && eA(v) === 'fuera', sol: () => ({ x: 206, y: 76 }), texto: p => `${p.c} toca a ${p.b} sin tocar a ${p.a}`, alto: () => 216, pie: 'Arrastra el círculo rojo.',
    dib: (v, K, p) => K.c(130, 112, 88, 'fg') + K.c(108, 126, 40, 'fa') + K.c(v.x, v.y, 36, 'ff') + K.t(130, 44, p.b, 's tg') + K.t(108, 131, p.a, 's ta') + K.t(v.x, v.y + 24, p.c, 's tf'), aviso: (v, p) => (eB(v) === 'fuera' ? `Así ningún ${p.b1} sería ${p.c1}: no se cumple la segunda frase.` : `Así el círculo de ${p.c} alcanza a los ${p.a}: el dibujo no muestra la duda.`), bien: () => 'Las dos frases se cumplen y la conclusión no: no es segura.',
  });
  XG.rotula('frase-dibujo', {
    slots: () => [0, 1, 2].map(i => ({ x: 252, y: 28 + i * 52, w: 130, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 160, aviso: avisa, bien: p => p.ok,
    fondo: K => K.c(90, 28, 25, 'fg') + K.c(82, 33, 13, 'fa') + K.t(82, 37, 'A', 's') + K.t(102, 24, 'B', 's') + K.c(76, 80, 22, 'fa') + K.c(104, 80, 24, 'fg') + K.t(66, 85, 'A', 's') + K.t(116, 85, 'B', 's') + K.c(89, 80, 3.5, 'fF') + K.c(62, 132, 18, 'fa') + K.c(112, 132, 24, 'fg') + K.t(62, 137, 'A', 's') + K.t(112, 137, 'B', 's'),
  });
  frases('se-voltea'); zonas('donde-alguien', 'Toca las zonas donde seguro hay alguien.'); frases('seguro-tres');
  XG.rotula('cadena-todos', {
    slots: () => [{ x: 130, y: 150, w: 78, h: 34 }, { x: 130, y: 84, w: 78, h: 34 }, { x: 130, y: 28, w: 78, h: 34 }, { x: 286, y: 92, w: 78, h: 34 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 214, fondo: K => K.c(130, 106, 100, 'fg') + K.c(130, 126, 74, 'fa') + K.c(130, 148, 46, 'ff') + K.c(286, 92, 50, 'fc'), aviso: avisa, bien: p => p.ok,
  });
  XG.marca('tumba-todos', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 34 + Math.floor(i / 3) * 60, w: 92, h: 48 })), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 41 + Math.floor(i / 3) * 60, p.nums[i], 'b'), alto: p => 8 + Math.ceil(p.nums.length / 3) * 60, sol: p => idx(p.nums.length, i => p.nums[i] % p.a === 0 && p.nums[i] % p.b !== 0), aviso(on, p) { const i = on.findIndex((x, k) => x && (p.nums[k] % p.a || p.nums[k] % p.b === 0)); return i < 0 ? 'Falta otro que también la tumba.' : p.nums[i] % p.a ? `El ${p.nums[i]} no es múltiplo de ${p.a}: la frase no habla de él.` : `El ${p.nums[i]} es múltiplo de los dos: cumple la frase.`; }, bien: p => `Múltiplos de ${p.a} que no lo son de ${p.b}.`, texto: p => p.nums.filter(n => n % p.a === 0 && n % p.b).join(', '), pie: 'Toca todos los que tumban la frase.',
  });
  XG.ascensor('sube-circulos', 30, 1, neutro);

  // ---------------------------------------------------------------------------------------------- pu-lo-5 · verdad y mentira
  const combos = n => Array.from({ length: 2 ** n }, (_, m) => Array.from({ length: n }, (_, i) => !!(m >> i & 1)));
  const YG = i => 30 + i * 48, gente = (K, p, i, on) => K.c(30, YG(i), 16, ['fa', 'fg', 'ff', 'fc'][i % 4]) + K.t(30, YG(i) + 5, p.gente[i].n[0], 's') + K.t(184, YG(i) + 5, `${p.gente[i].n}: «${p.gente[i].d}»`, 's');
  const filaG = p => p.gente.map((_, i) => ({ x: 170, y: YG(i), w: 332, h: 42 }));
  // Quiénes mienten: cada frase f(v) recibe quién dice la verdad.
  const reparto = p => combos(p.gente.length).filter(v => p.gente.every((g, i) => g.f(v) === v[i]));
  const mienten = nombre => XG.marca(nombre, {
    sitios: filaG, cara: gente, alto: p => 12 + p.gente.length * 48, sol: p => idx(p.gente.length, i => !reparto(p)[0][i]),
    aviso(on, p) { const v = on.map(x => !x), i = p.gente.findIndex((g, k) => g.f(v) !== v[k]); return v[i] ? `Con lo que marcaste, choca: si ${p.gente[i].n} dice la verdad, su frase debería cumplirse, y no se cumple.` : `Con lo que marcaste, choca: ${p.gente[i].n} mentiría, pero su frase se cumple.`; }, bien: p => p.ok, texto: p => `mienten ${idx(p.gente.length, i => !reparto(p)[0][i]).map(i => p.gente[i].n).join(', ')}`, pie: 'Toca a los que mienten.',
  });
  mienten('quien-miente-tres'); mienten('cadena-acusan');
  // Quién fue: cada frase f(c) según el culpable c; se cumple con p.v verdades.
  const culpables = p => idx(p.gente.length, c => p.gente.filter(g => g.f(c)).length === p.v);
  const culpable = nombre => XG.marca(nombre, {
    sitios: filaG, cara: gente, alto: p => 12 + p.gente.length * 48, sol: culpables,
    aviso(on, p) { if (on.filter(Boolean).length > 1) return `Es ${p.que}.`; const c = on.indexOf(true), k = p.gente.filter(g => g.f(c)).length; return `Con ${p.gente[c].n} habría ${k === 1 ? 'una verdad' : `${k} verdades`}, y debe haber ${p.v === 1 ? 'solo una' : p.v}.`; }, bien: p => p.ok, texto: p => p.gente[culpables(p)[0]].n, pie: 'Toca tu respuesta.',
  });
  culpable('tres-cofres'); culpable('culpable-una-verdad');
  XG.marca('tabla-sospechosos', {
    sitios: p => p.gente.flatMap((_, r) => [...p.gente.map((_, c) => ({ x: 148 + c * 62, y: 116 + r * 48, w: 54, h: 40 })), { x: 54, y: 116 + r * 48, w: 100, h: 40 }]), alto: () => 240, nombre: (p, i) => { const n = p.gente.length + 1, r = Math.floor(i / n), c = i % n; return c === n - 1 ? `fue ${p.gente[r].n}` : `si fue ${p.gente[r].n}, frase de ${p.gente[c].n}`; },
    cara(K, p, i, on) { const n = p.gente.length + 1, r = Math.floor(i / n), c = i % n; return c === n - 1 ? K.t(54, 121 + r * 48, `fue ${p.gente[r].n}`, on ? 's ta' : 's') : K.t(148 + c * 62, 122 + r * 48, VF(on), on ? 'b ta' : 'tm'); },
    fondo: (K, p) => p.gente.map((g, c) => K.t(148 + c * 62, 84, g.n, 's')).join('') + p.gente.map((g, i) => K.t(170, 18 + i * 20, `${g.n}: «${g.d}»`, 's tm')).join(''),
    sol: p => p.gente.flatMap((_, r) => [...p.gente.map((g, c) => (g.f(r) ? r * (p.gente.length + 1) + c : -1)), culpables(p).includes(r) ? r * (p.gente.length + 1) + p.gente.length : -1]).filter(i => i >= 0),
    aviso(on, p) { const n = p.gente.length + 1; for (let r = 0; r < p.gente.length; r++) for (let c = 0; c < n - 1; c++) if (on[r * n + c] !== p.gente[c].f(r)) return `Si fue ${p.gente[r].n}, la frase de ${p.gente[c].n} es ${VF(p.gente[c].f(r))}.`; return 'Las V y las F están bien; mira a la izquierda: en una sola fila falla una sola frase.'; }, bien: p => p.ok, texto: p => `fue ${p.gente[culpables(p)[0]].n}`, pie: 'Toca las casillas que valen V y, a la izquierda, quién fue.',
  });
  XG.marca('frases-opuestas', {
    sitios: filaG, cara: gente, alto: p => 12 + p.gente.length * 48, sol: p => p.par, aviso(on, p) { const l = idx(on.length, i => on[i]); if (l.length !== 2) return 'Son dos frases.'; const t = idx(p.gente.length, c => p.gente[l[0]].f(c) && p.gente[l[1]].f(c)), n = idx(p.gente.length, c => !p.gente[l[0]].f(c) && !p.gente[l[1]].f(c)); return t.length ? `Las dos serían verdad si fue ${p.gente[t[0]].n}.` : `Las dos serían falsas si fue ${p.gente[n[0]].n}.`; }, bien: p => p.ok, texto: p => p.par.map(i => p.gente[i].n).join(' y '), pie: 'Toca las dos frases que se contradicen.',
  });
  renglones('supone-choca', { w: 148, x: 256, y0: 68, fondo: (K, p) => K.t(170, 26, p.da, 'ta') });
  XG.ascensor('sube-mentira', 15, 1, neutro);
  Object.assign(XG, { renglones, frases });   // los usan otros mundos
})();
;
//#archivo js/games/operadores-escena.js
// Ejercicios de «Operadores definidos» (pu-op-1 y pu-op-2) con las escenas de la explicación: la máquina de dos entradas, la tabla, el
// árbol de paréntesis y la balanza. Armazones en figura-kit.js, logica-kit.js, conteo-escena.js y proposiciones-escena.js.
(() => {
  const N = x => String(x).replace('-', '−'), P = x => (x < 0 ? `(${N(x)})` : N(x));
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a mirar la receta.', 'Le faltó. Vuelve a mirar la receta.'];
  const maq = (K, y, a, s, b, r, cls = 'fg') => K.r(22, y, 62, 44, 'fa', 10) + K.t(53, y + 29, a, 'b') + K.t(106, y + 29, s, 'b') + K.r(128, y, 62, 44, 'fa', 10) + K.t(159, y + 29, b, 'b') + K.ar(200, y + 22, 236, y + 22, 'lm') + K.r(242, y, 78, 44, cls, 10) + K.t(281, y + 29, r, 'b');
  // Tabla de una operación: fila del primero, columna del segundo.
  const tabK = (K, p, ch) => { const n = p.letras.length, x = j => 46 + j * 32, y = i => 46 + i * ch; return K.l(8, 28, 30 + n * 32, 28, 'lm') + K.l(30, 6, 30, 28 + n * ch, 'lm') + K.t(19, 22, '✱', 'tm') + p.letras.map((l, i) => K.t(x(i), 21, l, 'b ta') + K.t(19, y(i) + 5, l, 'b tg') + p.letras.map((_, j) => K.t(x(j), y(i) + 5, p.tab[i][j])).join('')).join(''); };
  const tablero = (nombre, ch) => XG.rotula(nombre, {
    slots: p => p.metas.map((_, i) => ({ x: 306, y: 34 + i * 52, w: 56, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '), alto: p => Math.max(34 + p.metas.length * 52 - 26, 32 + p.letras.length * ch),
    fondo: (K, p) => tabK(K, p, ch) + p.et.map((t, i) => K.t(270, 39 + i * 52, t, 's', 'end')).join(''), aviso: avisa, bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------------------------ pu-op-1 · operaciones nuevas
  XG.rotula('arma-receta', {
    slots: () => [44, 114].flatMap(y => [{ x: 134, y, w: 48, h: 40 }, { x: 200, y, w: 48, h: 40 }, { x: 296, y, w: 60, h: 40 }]), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.et.map((t, i) => `${t}: ${p.metas[i * 3 + 2]}`).join('; '), alto: () => 144, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => [44, 114].map((y, i) => K.t(44, y + 5, `${p.et[i]} =`, 'ta') + K.t(96, y + 5, '4 ·') + K.t(167, y + 5, '−', 'b') + K.t(232, y - 8, '2', 's') + K.t(250, y + 5, '=', 'b')).join(''),
  });
  XG.figura('maquina-ida-vuelta', {
    ini: () => ({ a: 0, b: 0 }), manijas: p => [{ k: 'a', min: 0, max: 9, paso: 1, et: 'entrada a' }, { k: 'b', min: 0, max: 9, paso: 1, et: 'entrada b' }], ok: (v, p) => p.f(v.a, v.b) === p.m[0] && p.f(v.b, v.a) === p.m[1], sol(p) { for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) if (p.f(a, b) === p.m[0] && p.f(b, a) === p.m[1]) return { a, b }; return null; },
    texto: p => p.texto, alto: () => 226, ms: 900, pie: 'Mueve las dos entradas.',
    dib(v, K, p, f) { const s = f >= 1, r = [p.f(v.a, v.b), p.f(v.b, v.a)]; return [0, 1].map(i => maq(K, 6 + i * 56, K.sig(i ? v.b : v.a), '★', K.sig(i ? v.a : v.b), s ? N(Math.round(r[i])) : '?', s ? (r[i] === p.m[i] ? 'fo' : 'ff') : 'fg')).join(''); },
    aviso(v, p) { const r = [p.f(v.a, v.b), p.f(v.b, v.a)]; return `Arriba sale ${N(r[0])} y abajo ${N(r[1])}: ${r[0] === p.m[0] ? 'falla la de abajo' : r[1] === p.m[1] ? 'falla la de arriba' : 'fallan las dos'}.`; }, bien: p0 => `Con ${p0.a} y ${p0.b} salen los dos: el orden cambia el resultado.`,
  });
  XG.frases('cuales-conmutan');
  XG.cuenta('entran-negativos', 62, (K, p) => maq(K, 6, p.a, '★', p.b, '?'));
  tablero('lee-operacion', 34);
  const CX = j => 96 + j * 64, CY = i => 50 + i * 43;
  XG.marca('tabla-desigual', {
    sitios: p => p.letras.flatMap((_, i) => p.letras.map((_, j) => ({ x: CX(j), y: CY(i), w: 56, h: 38 }))), cara: (K, p, k) => { const n = p.letras.length, i = Math.floor(k / n), j = k % n; return K.t(CX(j), CY(i) + 6, p.tab[i][j], 'b'); }, alto: () => 202, nombre: (p, k) => { const n = p.letras.length; return `${p.letras[Math.floor(k / n)]} con ${p.letras[k % n]}: ${p.tab[Math.floor(k / n)][k % n]}`; },
    fondo: (K, p) => K.t(36, 22, '✱', 'tm') + p.letras.map((l, i) => K.t(CX(i), 22, l, 'b ta') + K.t(36, CY(i) + 6, l, 'b tg')).join(''),
    sol: p => { const n = p.letras.length, o = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (p.tab[i][j] !== p.tab[j][i]) o.push(i * n + j); return o; },
    aviso(on, p) { const n = p.letras.length, L = p.letras; for (let k = 0; k < on.length; k++) { const i = Math.floor(k / n), j = k % n; if (on[k] && i === j) return `${L[i]} ✱ ${L[i]} es lo mismo al derecho y al revés.`; if (on[k] && p.tab[i][j] === p.tab[j][i]) return `${L[i]} ✱ ${L[j]} y ${L[j]} ✱ ${L[i]} dan lo mismo.`; } for (let k = 0; k < on.length; k++) { const i = Math.floor(k / n), j = k % n; if (on[k] && !on[j * n + i]) return `Si ${L[i]} ✱ ${L[j]} cambia al voltearlo, la casilla de ${L[j]} ✱ ${L[i]} también cuenta.`; } return 'Falta otra pareja que cambia al voltearla.'; }, bien: p => p.ok, texto: p => p.texto, pie: 'Toca todas las casillas que cambian.',
  });
  XG.renglones('neutro-de-cada', { w: 64, x: 270 });
  XG.ascensor('sube-operador', 40, 1, neutro);

  // ---------------------------------------------------------------------------------------------- pu-op-2 · anidados y ecuaciones
  XG.renglones('dos-parentesis', { w: 64, x: 270 });
  XG.rotula('arbol-operador', {
    slots: () => [{ x: 90, y: 96, w: 64, h: 40 }, { x: 250, y: 96, w: 64, h: 40 }, { x: 170, y: 28, w: 64, h: 40 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 178, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.l(150, 48, 100, 76, 'lm') + K.l(190, 48, 240, 76, 'lm') + K.t(170, 74, p.s[2], 'b ta') + [90, 250].map((x, i) => K.l(x - 10, 116, x - 32, 140, 'lm') + K.l(x + 10, 116, x + 32, 140, 'lm') + K.t(x, 138, p.s[i], 'b ta') + [0, 1].map(j => K.r(x - 52 + j * 64, 140, 40, 32, 'fc', 8) + K.t(x - 32 + j * 64, 162, p.h[i * 2 + j], 'b')).join('')).join(''),
  });
  XG.renglones('lugar-x', { w: 148, x: 254 });
  XG.figura('iguala-lados', {
    ini: () => ({ x: 0 }), manijas: p => [{ k: 'x', min: 0, max: p.max, paso: 1, et: 'x' }], ok: (v, p) => p.l(v.x) === p.r(v.x), sol(p) { for (let x = 0; x <= p.max; x++) if (p.l(x) === p.r(x)) return { x }; return null; }, texto: p => p.texto, alto: () => 208, ms: 1100, pie: 'Mueve la x.',
    dib(v, K, p, f) { const a = p.l(v.x), b = p.r(v.x), d = Math.max(-26, Math.min(26, (b - a) * 2)) * f, s = f >= 1, c = s ? (a === b ? 'fo' : 'ff') : ''; return K.l(80, 88 - d, 260, 88 + d, 'gr') + K.p([[170, 88], [154, 138], [186, 138]], 'fc') + K.r(34, 46 - d, 92, 40, c || 'fa', 8) + K.t(80, 72 - d, s ? N(Math.round(a)) : p.et[0], 'b') + K.r(214, 46 + d, 92, 40, c || 'fg', 8) + K.t(260, 72 + d, s ? N(Math.round(b)) : p.et[1], 'b'); },
    aviso: (v, p) => `Con x = ${v.x}, la izquierda vale ${p.l(v.x)} y la derecha ${p.r(v.x)}.`, bien: (v, p) => `Los dos lados valen ${p.l(v.x)}.`,
  });
  tablero('cadena-en-tabla', 38);
  XG.marca('x-consigo', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 34 + Math.floor(i / 3) * 60, w: 92, h: 48 })), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 41 + Math.floor(i / 3) * 60, N(p.nums[i]), 'b'), alto: p => 8 + Math.ceil(p.nums.length / 3) * 60, nombre: (p, i) => `x igual a ${N(p.nums[i])}`,
    sol: p => p.nums.map((_, i) => i).filter(i => p.f(p.nums[i], p.nums[i]) === p.t), aviso(on, p) { const i = on.findIndex((x, k) => x && p.f(p.nums[k], p.nums[k]) !== p.t); return i < 0 ? 'Falta otro número que también cumple.' : `${P(p.nums[i])} ◆ ${P(p.nums[i])} da ${N(p.f(p.nums[i], p.nums[i]))}.`; }, bien: p => p.ok, texto: p => p.nums.filter(x => p.f(x, x) === p.t).map(N).join(' y '), pie: 'Toca todos los que cumplen.',
  });
  XG.rotula('deshace-operador', {
    slots: () => [{ x: 44, y: 62, w: 64, h: 42 }, { x: 170, y: 62, w: 64, h: 42 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' → '), alto: () => 112, aviso: (q, p) => { const i = q[1][0] !== p.metas[1] ? 1 : 0; return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },   bien: p => p.ok,   // se deshace desde el final
    fondo: (K, p) => K.ar(82, 62, 132, 62, 'lm') + K.ar(208, 62, 260, 62, 'lm') + K.t(107, 46, p.s[0], 'b ta') + K.t(234, 46, p.s[1], 'b ta') + K.r(264, 41, 68, 42, 'fo', 10) + K.t(298, 68, p.sale, 'b') + K.t(44, 104, 'entra x', 's tm') + K.t(170, 104, 'en la mitad', 's tm') + K.t(298, 104, 'sale', 's tm'),
  });
  XG.ascensor('sube-anidado', 40, 1, neutro);
})();
;
//#archivo js/games/aritmetica-escena.js
// Ejercicios de «Aritmética y promedios» (pu-ar-1 a pu-ar-4) con las escenas de la explicación: la barra de lo que queda, el rectángulo
// del promedio, las columnas con llevada, las bolas del peor caso y el corral. Armazones en figura-kit, logica-kit, conteo-escena
// (XG.cuenta, XG.ascensor) y proposiciones-escena (XG.renglones, XG.frases).
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100).replace('-', '−');
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Vuelve a hacer la cuenta.', 'Le faltó. Vuelve a hacer la cuenta.'];

  // ------------------------------------------------------------------------------------------- pu-ar-1 · fracciones de lo que queda
  XG.renglones('fraccion-de-que', { w: 64, x: 270 });
  XG.figura('corta-barra', {
    ini: () => ({ a: 2, b: 36 }), manijas: p => [{ k: 'a', min: 1, max: p.n - 1, paso: 1, rot: v => R(v.a), en: v => [24 + v.a * 292 / p.n, 26], de: x => (x - 24) * p.n / 292 }, { k: 'b', min: 1, max: p.n - 1, paso: 1, rot: v => R(v.b), en: v => [24 + v.b * 292 / p.n, 138], de: x => (x - 24) * p.n / 292 }],
    ok: (v, p) => v.a === p.a && v.b === p.b, sol: p => ({ a: p.a, b: p.b }), texto: p => `cortes en ${p.a} y en ${p.b}`, alto: () => 166, ms: 900, pie: 'Arrastra los dos cortes.',
    dib(v, K, p, f) { const x = n => 24 + n * 292 / p.n, b = Math.max(v.a, v.b); let h = K.r(24, 58, 292, 44, 'fa', 5) + K.r(24, 58, v.a * 292 / p.n, 44, 'ff', 5) + K.r(x(v.a), 58, (b - v.a) * 292 / p.n, 44, 'fg', 5); for (let i = 0; i <= p.n; i++) h += K.l(x(i), 102, x(i), i % 5 ? 105 : 109, 'lm') + (i % 10 === 0 ? K.t(x(i), 120, i, 's tm') : ''); return h + K.l(x(v.a), 42, x(v.a), 102, 'gr') + K.l(x(v.b), 58, x(v.b), 122, 'gr') + K.f(f, K.t(x((b + p.n) / 2), 85, p.n - R(b), 'b')); },
    aviso: (v, p) => (v.a !== p.a ? `El corte de arriba: parte los ${p.n} en ${p.f1[1]} pedazos iguales y toma ${p.f1[0]}.` : v.b <= v.a ? 'El segundo pedazo empieza donde termina el primero.' : 'El segundo pedazo se toma de lo que quedó a la derecha del primer corte, no de toda la barra.'), bien: (v, p) => `Quedan ${p.n - p.b} cuadros.`,
  });
  const barra = (K, y = 12) => K.r(24, y, 292, 36, 'fa', 5);
  XG.cuenta('queda-producto', 56, (K, p) => barra(K) + Array.from({ length: p.n - 1 }, (_, i) => K.l(24 + (i + 1) * 292 / p.n, 12, 24 + (i + 1) * 292 / p.n, 48, 'ls')).join(''));
  XG.rotula('desde-el-final', {
    slots: () => [{ x: 46, y: 70, w: 66, h: 42 }, { x: 170, y: 70, w: 66, h: 42 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(' → '), alto: () => 122, bien: p => p.ok,
    aviso: (q, p) => { const i = q[1][0] !== p.metas[1] ? 1 : 0; return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },   // se camina desde el final
    fondo: (K, p) => K.ar(84, 70, 132, 70, 'lm') + K.ar(208, 70, 260, 70, 'lm') + K.t(108, 30, p.s[0], 's tf') + K.t(234, 30, p.s[1], 's tf') + K.r(264, 49, 66, 42, 'fo', 10) + K.t(297, 76, p.queda, 'b') + K.t(46, 112, 'al principio', 's tm') + K.t(170, 112, 'después del 1.º', 's tm') + K.t(297, 112, 'quedan', 's tm'),
  });
  XG.frases('dejan-lo-mismo');
  XG.cuenta('tres-tandas', 66, (K, p) => [0, 1, 2].map(i => K.r(R(170 + (i - 1) * 108) - 34, 8, 68, 46, 'fc', 6) + K.t(170 + (i - 1) * 108, 36, p.s[i], 's tf')).join(''));
  XG.cuenta('porciento-resto', 58, K => barra(K));
  XG.ascensor('sube-resto', 140, 5, neutro);

  // -------------------------------------------------------------------------------------------------------- pu-ar-2 · promedios
  const gr = (K, x, n, m, cls) => { let h = K.r(x, 146 - m * 10, n * 20, m * 10, cls, 3); for (let i = 1; i < n; i++) h += K.l(x + i * 20, 146, x + i * 20, 146 - m * 10, 'lr'); return h; };
  XG.figura('misma-suma', {
    ini: () => ({ m: 11 }), manijas: () => [{ k: 'm', min: 1, max: 13, paso: 1, r: 16, rot: v => R(v.m), en: v => [302, 146 - v.m * 10], de: (x, y) => (146 - y) / 10 }], ok: (v, p) => v.m * p.k === p.n * p.m, sol: p => ({ m: p.n * p.m / p.k }), texto: p => `${p.n * p.m / p.k}`, alto: () => 176, ms: 900, pie: 'Sube o baja el nivel.',
    dib: (v, K, p, f) => K.l(20, 146, 326, 146, 'lm') + gr(K, 46, p.n, p.m, 'fa') + K.t(38, 150 - p.m * 5, p.m, 'ta', 'end') + K.t(46 + p.n * 10, 165, `${p.n} datos`, 's tm') + gr(K, 168, p.k, v.m, 'fg') + K.t(168 + p.k * 10, 165, `${p.k} datos`, 's tm') + K.l(168 + p.k * 20, 146 - v.m * 10, 302, 146 - v.m * 10, 'lg d') + K.f(f, K.t(46 + p.n * 10, 151 - p.m * 5, p.n * p.m, 'b') + K.t(168 + p.k * 10, 151 - Math.max(2, v.m) * 5, p.k * R(v.m), 'b')),
    aviso: (v, p) => (v.m === p.m ? 'Con el mismo nivel y más datos, la suma crece.' : `Así los ${p.k} suman ${p.k * v.m}, y los ${p.n} suman otra cosa.`), bien: (v, p) => `Los dos rectángulos tienen la misma área: ${p.n * p.m}.`,
  });
  XG.renglones('sube-baja-igual', { w: 84, x: 262 });
  const fila = (K, n, y = 28, sel = -1) => Array.from({ length: n }, (_, i) => K.c(170 + (i - (n - 1) / 2) * Math.min(34, 300 / n), y, 13, i === sel ? 'fg' : 'fa')).join('');
  XG.cuenta('cambia-uno', 56, (K, p) => fila(K, p.n, 26, p.n - 1) + K.t(170 + (p.n - 1) / 2 * 34, 54, p.c, 's tg'));
  XG.cuenta('reparte-sobra', 56, (K, p) => fila(K, p.n + 1, 26, p.n));
  XG.figura('parte-pesos', {
    ini: () => ({ w: 80 }), manijas: () => [{ k: 'w', min: 5, max: 95, paso: 5, rot: v => `${R(v.w)}`, en: v => [24 + v.w * 2.92, 116], de: x => (x - 24) / 2.92 }], ok: (v, p) => v.w === p.w, sol: p => ({ w: p.w }), texto: p => `${p.w} % y ${100 - p.w} %`, alto: () => 150, ms: 900, pie: 'Arrastra la división de los pesos.',
    dib: (v, K, p, f) => K.r(24, 50, v.w * 2.92, 46, 'fa', 5) + K.r(24 + v.w * 2.92, 50, 292 - v.w * 2.92, 46, 'fg', 5) + K.t(24 + v.w * 1.46, 78, v.w > 12 ? p.a : '', 'b') + K.t(170 + v.w * 1.46, 78, v.w < 88 ? p.b : '', 'b') + K.t(24, 38, `${p.na}: ${p.a}`, 's ta', 'start') + K.t(316, 38, `${p.nb}: ${p.b}`, 's tg', 'end') + K.l(24 + v.w * 2.92, 50, 24 + v.w * 2.92, 100, 'gr') + K.f(f, K.t(170, 18, N((p.a * v.w + p.b * (100 - v.w)) / 100), 'b')),
    aviso: (v, p) => `Con esos pesos la definitiva es ${N((p.a * v.w + p.b * (100 - v.w)) / 100)}: ${(p.a * v.w + p.b * (100 - v.w)) / 100 > p.d ? 'pesa de más la nota alta' : 'pesa de más la nota baja'}.`, bien: v => `Pesan ${v.w} % y ${100 - v.w} %.`,
  });
  XG.figura('cuantos-llegan', {
    ini: () => ({ n: 1 }), manijas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, et: 'los que llegan' }], ok: (v, p) => p.k * p.a + v.n * p.b === p.m * (p.k + v.n), sol(p) { for (let n = 1; n <= p.max; n++) if (p.k * p.a + n * p.b === p.m * (p.k + n)) return { n }; return null; }, texto: p => `${p.k * (p.m - p.a) / (p.b - p.m)}`, alto: () => 168, ms: 900, pie: 'Mueve la cantidad.',
    dib: (v, K, p, f) => fila(K, p.k, 24) + K.t(170, 54, `promedian ${p.a}`, 's ta') + Array.from({ length: R(v.n) }, (_, i) => K.c(170 + (i - (R(v.n) - 1) / 2) * 24, 80, 10, 'fg')).join('') + K.t(170, 108, `promedian ${p.b}`, 's tg') + K.f(f, K.t(300, 34, N((p.k * p.a + R(v.n) * p.b) / (p.k + R(v.n))), 'b')),
    aviso: (v, p) => `Con ${v.n} el promedio de todos es ${N((p.k * p.a + v.n * p.b) / (p.k + v.n))}.`, bien: (v, p) => `Suman ${p.k * p.a + v.n * p.b} entre ${p.k + v.n}.`,
  });
  XG.renglones('aportes-nota', { w: 60, x: 276 });
  XG.ascensor('sube-promedio', 40, 1, neutro);

  // --------------------------------------------------------------------------------------------------- pu-ar-3 · criptoaritmética
  XG.figura('bloques-volteo', {
    ini: () => ({ a: 1, b: 0 }), manijas: () => [{ k: 'a', min: 1, max: 9, paso: 1, et: 'decenas' }, { k: 'b', min: 0, max: 9, paso: 1, et: 'unidades' }], ok: (v, p) => v.a + v.b === p.s && 9 * (v.a - v.b) === p.d, sol: p => ({ a: (p.s + p.d / 9) / 2, b: (p.s - p.d / 9) / 2 }), texto: p => `${(p.s + p.d / 9) / 2}${(p.s - p.d / 9) / 2}`, alto: () => 200, ms: 900, pie: 'Mueve las decenas y las unidades.',
    dib(v, K, p, f) { const A = R(v.a), B = R(v.b); let h = ''; for (let i = 0; i < A; i++) h += K.r(30 + i * 17, 10, 13, 86, 'fa', 3); for (let i = 0; i < B; i++) h += K.r(206 + (i % 5) * 20, 14 + Math.floor(i / 5) * 20, 16, 16, 'fg', 3); return h + K.f(f, K.t(254, 88, `${A}${B} → ${B}${A}`, 'b')); },
    aviso(v, p) { const c = (v.a - v.b) * 9; return v.a + v.b !== p.s ? `Sus cifras suman ${v.a + v.b}.` : `Las cifras suman bien, pero al voltearlo ${c === 0 ? 'queda igual' : `${c > 0 ? 'baja' : 'sube'} ${Math.abs(c)}`}.`; }, bien: (v, p) => `${v.a}${v.b} − ${v.b}${v.a} = ${p.d}.`,
  });
  XG.renglones('valor-letras', { w: 108, x: 252 });
  const col = (nombre, sg, slots) => XG.rotula(nombre, {
    slots: () => slots.map(([x, y]) => ({ x, y, w: 46, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 182, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => p.c.map(([x, y, t]) => K.t(x, y + 8, t, 'B')).join('') + K.t(96, 106, sg, 'b') + K.l(100, 132, 240, 132) + (p.rot || []).map(([x, y, t]) => K.t(x, y + 5, t, 's tm', 'start')).join(''),
  });
  col('suma-con-letras', '+', [[206, 106], [146, 22], [146, 66]]);
  col('resta-con-letras', '−', [[206, 60], [146, 106]]);
  XG.frases('siempre-once');
  XG.marca('siete-veces', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 34 + Math.floor(i / 3) * 60, w: 92, h: 48 })), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 41 + Math.floor(i / 3) * 60, p.nums[i], 'b'), alto: p => 8 + Math.ceil(p.nums.length / 3) * 60,
    sol: p => p.nums.map((_, i) => i).filter(i => p.nums[i] === p.k * (Math.floor(p.nums[i] / 10) + p.nums[i] % 10)), aviso(on, p) { const s = n => Math.floor(n / 10) + n % 10, i = on.findIndex((x, k) => x && p.nums[k] !== p.k * s(p.nums[k])); return i < 0 ? 'Falta otro que también cumple.' : `Las cifras de ${p.nums[i]} suman ${s(p.nums[i])}, y ${p.k} veces eso es ${p.k * s(p.nums[i])}.`; }, bien: p => p.ok, texto: p => p.nums.filter(n => n === p.k * (Math.floor(n / 10) + n % 10)).join(', '), pie: 'Toca todos los que cumplen.',
  });
  XG.rotula('producto-con-letras', {
    slots: () => [{ x: 62, y: 30, w: 46, h: 38 }, { x: 62, y: 98, w: 46, h: 38 }, { x: 262, y: 98, w: 46, h: 38 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join(', '), alto: () => 130, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(94, 35, 'se lleva a las decenas', 's tm', 'start') + K.t(100, 106, p.u, 'B') + K.t(140, 106, `× ${p.k}`, 'b') + K.t(184, 106, '=', 'b') + K.t(222, 106, p.r[0], 'B') + K.t(300, 106, p.r[1], 'B'),
  });
  XG.ascensor('sube-cifras', 60, 1, neutro);

  // ------------------------------------------------------------------------------------------------ pu-ar-4 · máximos y mínimos
  const CL = ['fF', 'fG', 'fA', 'fM', 'fk'];
  const bolsa = (K, g, y = 26) => g.map((n, i) => { const x = 170 + (i - (g.length - 1) / 2) * 64; return K.c(x - 12, y, 11, CL[i]) + K.t(x + 4, y + 5, `× ${n}`, 's', 'start'); }).join('');
  XG.cuenta('peor-suerte', 50, (K, p) => bolsa(K, p.g, 24));
  XG.cuenta('color-pedido', 50, (K, p) => bolsa(K, p.g, 24));
  XG.frases('seguro-o-suerte');
  XG.figura('corral-pared', {
    ini: () => ({ a: 1 }), manijas: p => [{ k: 'a', min: 1, max: p.T / 2 - 1, paso: 1, et: 'ancho' }], ok: (v, p) => v.a === p.T / 4, sol: p => ({ a: p.T / 4 }), texto: p => `${p.T / 4} por ${p.T / 2}`, alto: () => 182, ms: 900, pie: 'Mueve el ancho.',
    dib(v, K, p, f) { const u = 9, w = (p.T - 2 * v.a) * u, h = v.a * u, x = 170 - w / 2; return K.r(20, 12, 300, 10, 'fk', 2) + K.r(x, 22, w, h, 'fa', 0) + K.pl([[x, 22], [x, 22 + h], [x + w, 22 + h], [x + w, 22]], 'lg gr') + K.t(x - 8, 28 + h / 2, N(v.a), 'tg', 'end') + K.t(170, 40 + h, N(p.T - 2 * v.a), 'tg') + K.f(f, K.t(170, 28 + h / 2, N(v.a * (p.T - 2 * v.a)), 'b')); },
    aviso: (v, p) => `Así el área es ${v.a * (p.T - 2 * v.a)}: hay un ancho que da más.`, bien: (v, p) => `${v.a} por ${p.T - 2 * v.a}: ${v.a * (p.T - 2 * v.a)} m².`,
  });
  XG.figura('menor-cerca', {
    ini: () => ({ k: 0 }), manijas: () => [{ k: 'k', min: 0, max: 6, paso: 1, et: 'largo', rot: v => 2 ** R(v.k) }], ok: v => v.k === 3, sol: () => ({ k: 3 }), texto: () => '8 por 8', alto: () => 196, ms: 900, pie: 'Mueve el largo.',
    dib(v, K, p, f) { const a = 2 ** v.k, b = 64 / a, u = 1.9; return K.r(170 - a * u / 2, 130 - b * u, a * u, b * u, 'fa', 2) + K.t(170, 148, N(a), 'tg') + K.t(170 + a * u / 2 + 10, 136 - b * u / 2, N(b), 'tg', 'start') + K.f(f, K.t(40, 24, `cerca: ${N(2 * (a + b))}`, 's', 'start')); },
    aviso: v => `Así se gastan ${2 * (2 ** v.k + 64 / 2 ** v.k)} m de cerca: se puede con menos.`, bien: () => 'El cuadrado gasta la menor cerca: 32 m.',
  });
  XG.cuenta('reparto-distinto', 56, (K, p) => fila(K, p.n));
  XG.renglones('techo-piso', { w: 56, x: 290 });
  XG.ascensor('sube-extremo', 40, 1, neutro);
})();
;
//#archivo js/games/ecuaciones-escena.js
// Ejercicios de «Ecuaciones y planteamiento» (pu-ec-1 a pu-ec-3) con las escenas de la explicación: la balanza, las edades que crecen
// juntas, los cambios de uno por otro, los recibos y la recta. Armazones en figura-kit, logica-kit, conteo-escena y proposiciones-escena.
(() => {
  const R = Math.round, N = x => String(R(x * 100) / 100).replace('-', '−'), S = x => (x < 0 ? `(${N(x)})` : N(x));
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const neutro = ['Se pasó. Comprueba ese número en el enunciado.', 'Le faltó. Comprueba ese número en el enunciado.'];

  // ------------------------------------------------------------------------------------------------ pu-ec-1 · del texto a la ecuación
  XG.renglones('traduce-frases', { w: 104, x: 278 });
  XG.frases('sigue-equilibrada');
  XG.rotula('pasos-despeje', {
    slots: () => [0, 1, 2].map(i => ({ x: 200, y: 70 + i * 50, w: 130, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 196, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(200, 28, p.ec, 'B ta') + p.et.map((t, i) => K.t(122, 75 + i * 50, t, 's tm', 'end')).join(''),
  });
  XG.renglones('misma-x', { w: 120, x: 266 });
  XG.figura('ancho-del-marco', {
    ini: () => ({ x: 1 }), manijas: p => [{ k: 'x', min: 1, max: p.max, paso: 1, et: 'ancho' }], ok: (v, p) => 2 * (v.x + p.k * v.x - p.q) === p.P, sol: p => ({ x: (p.P / 2 + p.q) / (p.k + 1) }), texto: p => `ancho ${(p.P / 2 + p.q) / (p.k + 1)}`, alto: () => 182, ms: 900, pie: 'Mueve el ancho.',
    dib(v, K, p, f) { const u = 9, L = p.k * v.x - p.q; return K.r(170 - L * u / 2, 62 - v.x * u / 2, L * u, v.x * u, 'fa', 2) + K.f(f, K.t(170, 70, N(L), 'b') + K.t(170, 128, `borde ${N(2 * (v.x + L))}`, 's')); },
    aviso: (v, p) => `Con ancho ${v.x} el largo es ${p.k * v.x - p.q} y el borde mide ${2 * (v.x + p.k * v.x - p.q)}.`, bien: (v, p) => `${v.x} por ${p.k * v.x - p.q}: el borde mide ${p.P}.`,
  });
  XG.cuenta('cinco-seguidos', 56, (K, p) => Array.from({ length: p.n }, (_, i) => K.r(170 + (i - p.n / 2) * 46 + 3, 10, 40, 38, i === 2 ? 'fg' : 'fa', 6) + K.t(170 + (i - (p.n - 1) / 2) * 46, 34, ['x', 'x+1', 'x+2', 'x+3', 'x+4'][i], 's')).join(''));
  XG.cuenta('dos-cuerdas', 66, K => K.r(40, 10, 84, 14, 'fa', 7) + K.r(40, 38, 84, 14, 'fg', 7) + K.r(124, 38, 84, 14, 'fg', 7) + K.r(208, 38, 34, 14, 'ff', 7) + K.t(82, 34, 'x', 's') + K.t(225, 66, '5', 's tf'));
  XG.ascensor('sube-ecuacion', 60, 1, neutro);

  // ------------------------------------------------------------------------------------------- pu-ec-2 · edades, mezclas y monedas
  XG.figura('hace-cuantos', {
    ini: () => ({ t: 0 }), manijas: p => [{ k: 't', min: 0, max: p.b - 1, paso: 1, et: 'años hacia atrás' }], ok: (v, p) => p.a - v.t === p.k * (p.b - v.t), sol: p => ({ t: (p.k * p.b - p.a) / (p.k - 1) }), texto: p => `hace ${(p.k * p.b - p.a) / (p.k - 1)} años`, alto: () => 172, ms: 900, pie: 'Mueve los años.',
    dib(v, K, p, f) { const u = 6, A = p.a - v.t, B = p.b - v.t; return K.t(24, 18, p.na, 's tm', 'start') + K.r(24, 24, p.a * u, 26, 'fc') + K.r(24, 24, A * u, 26, 'fa') + K.t(24, 72, p.nb, 's tm', 'start') + K.r(24, 78, p.b * u, 26, 'fc') + K.r(24, 78, B * u, 26, 'fg') + K.f(f, K.t(34 + p.a * u, 43, N(A), 'ta', 'start') + K.t(34 + p.b * u, 97, N(B), 'tg', 'start')) + K.f(1 - f, K.t(34 + p.a * u, 43, p.a, 's tm', 'start') + K.t(34 + p.b * u, 97, p.b, 's tm', 'start')); },
    aviso: (v, p) => `Hace ${v.t} ${v.t === 1 ? 'año' : 'años'} tenían ${p.a - v.t} y ${p.b - v.t}, y ${p.k} veces ${p.b - v.t} son ${p.k * (p.b - v.t)}.`, bien: (v, p) => `${p.a - v.t} es ${p.k} veces ${p.b - v.t}.`,
  });
  XG.rotula('tabla-edades', {
    slots: () => [66, 120].flatMap(y => [{ x: 196, y, w: 84, h: 42 }, { x: 290, y, w: 84, h: 42 }]), fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 148, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => [[110, 'hoy'], [196, p.col[0]], [290, p.col[1]]].map(([x, t]) => K.t(x, 28, t, 's tm')).join('') + K.l(10, 40, 332, 40, 'lm') + p.fila.map(([n, h], i) => K.t(14, 71 + i * 54, n, '', 'start') + K.t(110, 71 + i * 54, h, 'b ta')).join(''),
  });
  XG.cuenta('todos-iguales', 56, (K, p) => Array.from({ length: p.n }, (_, i) => K.r(22 + (i % 9) * 34, 4 + Math.floor(i / 9) * 26, 28, 20, 'fc', 4)).join(''));
  XG.figura('aranas-hormigas', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, et: 'arañas' }], ok: (v, p) => 6 * p.n + 2 * v.k === p.T, sol: p => ({ k: (p.T - 6 * p.n) / 2 }), texto: p => `${(p.T - 6 * p.n) / 2} arañas`, alto: () => 182, ms: 900, pie: 'Mueve la cantidad de arañas.',
    dib(v, K, p, f) { let h = ''; for (let i = 0; i < p.n; i++) { const x = 50 + (i % 6) * 48, y = 34 + Math.floor(i / 6) * 56, n = i < R(v.k) ? 8 : 6; for (let j = 0; j < n; j++) h += K.l(x, y, ...K.at(x, y, 19, (j + 0.5) * 360 / n), 'lr'); h += K.c(x, y, 10, n === 8 ? 'ff' : 'fg'); } return h + K.f(f, K.t(316, 128, `${6 * p.n + 2 * R(v.k)} patas`, 's', 'end')); },
    aviso: (v, p) => `Con ${v.k} ${v.k === 1 ? 'araña' : 'arañas'} hay ${6 * p.n + 2 * v.k} patas.`, bien: (v, p) => `${8 * v.k} de arañas y ${6 * (p.n - v.k)} de hormigas.`,
  });
  XG.figura('aguado', {
    ini: () => ({ b: 0 }), manijas: p => [{ k: 'b', min: 0, max: p.max, paso: 1, et: 'litros de agua' }], ok: (v, p) => p.pu * 100 === p.d * (p.L + v.b), sol: p => ({ b: p.pu * 100 / p.d - p.L }), texto: p => `${p.pu * 100 / p.d - p.L} L`, alto: () => 186, ms: 900, pie: 'Agrega agua.',
    dib(v, K, p, f) { const u = 10, y = 126; return K.r(120, y - (p.L + v.b) * u, 100, (p.L + v.b) * u, 'fc', 3) + K.r(120, y - p.L * u, 100, p.L * u, 'fa', 3) + K.r(120, y - p.pu * u, 100, p.pu * u, 'fg', 3) + K.t(112, y - p.pu * u / 2 + 5, 'pulpa', 's tg', 'end') + K.t(112, y - (p.L + p.pu) * u / 2 + 5, 'jugo', 's ta', 'end') + (v.b > 0.6 ? K.t(228, y - (p.L + v.b / 2) * u + 5, 'agua', 's tm', 'start') : '') + K.f(f, K.t(290, 70, `${N(p.pu * 100 / (p.L + v.b))} %`, 'b')); },
    aviso: (v, p) => `La pulpa son ${p.pu} L de ${p.L + v.b} L: ${N(p.pu * 100 / (p.L + v.b))} %.`, bien: (v, p) => `${p.pu} L de pulpa en ${p.L + v.b} L.`,
  });
  XG.marca('precio-posible', {
    sitios: p => p.nums.map((_, i) => ({ x: 62 + (i % 3) * 108, y: 34 + Math.floor(i / 3) * 60, w: 92, h: 48 })), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 41 + Math.floor(i / 3) * 60, `${p.nums[i]} mil`, ''), alto: () => 128,
    sol: p => p.nums.map((_, i) => i).filter(i => p.nums[i] > p.a && p.nums[i] < (p.a + p.b) / 2), aviso(on, p) { const i = on.findIndex((x, k) => x && !(p.nums[k] > p.a && p.nums[k] < (p.a + p.b) / 2)), n = p.nums[i], m = (p.a + p.b) / 2; return i < 0 ? 'Falta otro precio que también se puede.' : n <= p.a || n >= p.b ? `${n} mil no está entre los dos precios.` : n === m ? `${n} mil saldría con la misma cantidad de los dos.` : `Para ${n} mil hace falta más del caro.`; }, bien: p => p.ok, texto: p => p.nums.filter(n => n > p.a && n < (p.a + p.b) / 2).join(', '), pie: 'Toca todos los posibles.',
  });
  XG.renglones('se-llevan-igual', { w: 56, x: 290 });
  XG.ascensor('sube-edades', 40, 1, neutro);

  // ---------------------------------------------------------------------------------------------- pu-ec-3 · sistemas y desigualdades
  const rec = (K, p) => p.f.map(([a, b, s], i) => { const y = 18 + i * 32; let h = ''; for (let k = 0; k < a; k++) h += K.r(18 + k * 26, y - 11, 22, 22, 'fa', 5); for (let k = 0; k < b; k++) h += K.c(134 + k * 26, y, 11, 'fg'); return h + K.t(278, y + 5, `= ${s}`, 'b', 'start'); }).join('');
  XG.cuenta('resta-recibos', 70, rec);
  XG.renglones('iguala-recibos', { w: 56, x: 290 });
  XG.figura('lleva-ventaja', {
    ini: () => ({ m: 1 }), manijas: p => [{ k: 'm', min: 1, max: p.max, paso: 1, et: 'el menor' }], ok: (v, p) => 2 * v.m + p.d === p.s, sol: p => ({ m: (p.s - p.d) / 2 }), texto: p => `${(p.s - p.d) / 2} y ${(p.s + p.d) / 2}`, alto: () => 172, ms: 900, pie: 'Mueve el menor.',
    dib(v, K, p, f) { const u = 7; return K.t(24, 18, 'mayor', 's tm', 'start') + K.r(24, 24, v.m * u, 26, 'fa') + K.r(24 + v.m * u, 24, p.d * u, 26, 'ff') + K.t(24 + (v.m + p.d / 2) * u, 43, p.d, 's') + K.t(24, 72, 'menor', 's tm', 'start') + K.r(24, 78, v.m * u, 26, 'fg') + K.f(f, K.t(300, 97, `suman ${N(2 * v.m + p.d)}`, 's', 'end')); },
    aviso: (v, p) => `Serían ${v.m} y ${v.m + p.d}: suman ${2 * v.m + p.d}.`, bien: (v, p) => `${v.m} + ${v.m + p.d} = ${p.s}.`,
  });
  const PX = x => 70 + x * 25, PY = y => 186 - y * 21;
  XG.figura('punto-comun', {
    ini: () => ({ x: 0, y: 0 }), manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [8, 8], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (x, y) => [(x - 70) / 25, (186 - y) / 21] }], ok: (v, p) => p.e.every(([a, b, c]) => a * v.x + b * v.y === c), sol(p) { for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) if (p.e.every(([a, b, c]) => a * x + b * y === c)) return { x, y }; return null; }, texto: p => p.texto, alto: () => 212, ms: 900, pie: 'Arrastra el punto.',
    dib(v, K, p, f) { let h = ''; for (let i = 0; i < 9; i++) h += K.l(PX(i), PY(0), PX(i), PY(8), i ? 'lr' : 'lm') + K.l(PX(0), PY(i), PX(8), PY(i), i ? 'lr' : 'lm') + K.t(PX(i), 204, i, 's tm') + (i ? K.t(58, PY(i) + 5, i, 's tm', 'end') : ''); return h + K.t(290, 190, 'x', 'ta') + K.t(70, 14, 'y', 'tg') + K.f(f, p.l.map(([a, b, c, d], i) => K.l(PX(a), PY(b), PX(c), PY(d), i ? 'lg gr' : 'la gr')).join('')) + (f ? K.c(PX(v.x), PY(v.y), 7, 'fF') : ''); },
    aviso(v, p) { const i = p.e.findIndex(([a, b, c]) => a * v.x + b * v.y !== c); return `Con x = ${v.x} y y = ${v.y} ${p.e.every(([a, b, c]) => a * v.x + b * v.y !== c) ? 'no se cumple ninguna de las dos' : `no se cumple la ${i ? 'segunda' : 'primera'}`}.`; }, bien: () => 'Es el único punto que está en las dos rectas.',
  });
  XG.renglones('voltea-o-sigue', { w: 104, x: 278 });
  const X = x => 170 + x * 22;
  XG.figura('pinta-intervalo', {
    ini: () => ({ b: 0, dir: 1, ab: 0 }), manijas: () => [{ k: 'b', min: -6, max: 6, paso: 1, r: 12, en: v => [X(v.b), 16], de: x => (x - 170) / 22 }, { k: 'dir', min: -1, max: 1, paso: 2, et: 'sentido', rot: v => (v.dir > 0 ? '→' : '←') }, { k: 'ab', min: 0, max: 1, paso: 1, et: 'el borde: lleno entra, vacío no entra', rot: v => (v.ab ? '○' : '●') }],
    ok: (v, p) => v.b === p.b && v.dir === p.dir && v.ab === p.ab, sol: p => ({ b: p.b, dir: p.dir, ab: p.ab }), texto: p => p.texto, alto: () => 182, ms: 900, pie: 'Mueve el borde, el sentido y si el borde entra.',
    dib(v, K) { const d = v.dir > 0 ? 1 : -1; let h = K.l(12, 52, 328, 52, 'lm'); for (let k = -7; k <= 7; k++) h += K.l(X(k), 48, X(k), 56, 'lm') + K.t(X(k), 80, N(k), k ? 's tm' : 's'); return h + K.l(X(v.b), 28, X(v.b), 44, 'lm') + K.ar(X(v.b) + 8 * d, 52, d > 0 ? 328 : 12, 52, 'la gr') + K.c(X(v.b), 52, 8, v.ab > 0.5 ? 'fn' : 'fA'); },
    aviso(v, p) { const t = x => `${N(p.n)} ${p.m < 0 ? '−' : '+'} ${Math.abs(p.m)} · ${S(x)} da ${N(p.n + p.m * x)}`, si = x => p.n + p.m * x > p.c; if (v.b === p.b && v.dir === p.dir) return 'Mira el borde: ¿cumple él mismo?'; const x = v.b + v.dir; return !si(x) ? `Tu zona incluye el ${N(x)}, y ${t(x)}: no cumple.` : v.ab === 0 && !si(v.b) ? `Tu zona incluye el ${N(v.b)}, y ${t(v.b)}: no cumple.` : v.dir !== p.dir ? 'Tu zona sigue sin parar hacia números que no cumplen.' : 'Los de tu zona cumplen, pero quedan otros por fuera.'; }, bien: p => 'Al dividir entre un negativo, el sentido se volteó.',
  });
  XG.marca('enteros-entre', {
    sitios: p => p.nums.map((_, i) => ({ x: 38 + (i % 5) * 66, y: 34 + Math.floor(i / 5) * 60, w: 56, h: 48 })), cara: (K, p, i) => K.t(38 + (i % 5) * 66, 41 + Math.floor(i / 5) * 60, N(p.nums[i]), 'b'), alto: () => 128,
    sol: p => p.nums.map((_, i) => i).filter(i => p.si(p.nums[i])), aviso(on, p) { const i = on.findIndex((x, k) => x && !p.si(p.nums[k])); return i < 0 ? 'Falta otro que cumple las dos partes.' : `Con x = ${N(p.nums[i])}, ${p.ex} da ${N(p.g(p.nums[i]))}: no cumple.`; }, bien: p => p.ok, texto: p => p.nums.filter(p.si).map(N).join(', '), pie: 'Toca todos los que cumplen.',
  });
  XG.ascensor('sube-sistema', 40, 1, neutro);
})();
;
//#archivo js/games/forma-escena.js
// Ejercicios de «Triángulos y Semejanza» (Preicfes, icf-ma-forma; spec 2026-11-25-preicfes-estructura) que no existían: la desigualdad
// triangular. Armazón en figura-kit; la escena no dice el resultado mientras se responde.
(() => {
  const lo = p => Math.abs(p.a - p.b) + 1, hi = p => p.a + p.b - 1;
  // Dos varillas fijas: entre qué enteros puede estar la tercera.
  XG.figura('tercer-lado', {
    ini: () => ({ m: 1, n: 1 }), alto: () => 250, ms: 1000, pie: 'Mueve las dos perillas.',
    manijas: p => [{ k: 'm', min: 1, max: p.max, paso: 1, et: 'la más corta que cierra' }, { k: 'n', min: 1, max: p.max, paso: 1, et: 'la más larga que cierra' }],
    ok: (v, p) => v.m === lo(p) && v.n === hi(p), sol: p => ({ m: lo(p), n: hi(p) }), texto: p => `de ${lo(p)} a ${hi(p)}`,
    dib(v, K, p, f) {
      const u = 250 / p.max, r = (y, n, cls, t) => K.r(45, y, n * u, 20, cls, 2) + K.t(38, y + 15, t, 's tm', 'end');
      return r(12, p.a, 'fa', p.a) + r(40, p.b, 'fg', p.b) + K.f(f, r(76, v.m, v.m === lo(p) ? 'fo' : 'ff', v.m) + r(104, v.n, v.n === hi(p) ? 'fo' : 'ff', v.n)) + (f ? '' : K.t(170, 104, 'la tercera varilla', 's tm'));
    },
    aviso: (v, p) => (v.m !== lo(p) ? (v.m > hi(p) ? `Con ${v.m}, las otras dos no la alcanzan.` : v.m < lo(p) ? `Con ${v.m}, la corta y la de ${Math.min(p.a, p.b)} no pasan a la de ${Math.max(p.a, p.b)}.` : `Una más corta que ${v.m} también cierra.`) : v.n < lo(p) ? `Con ${v.n} todavía no cierra.` : v.n === hi(p) + 1 ? `Con ${v.n}, las otras dos apenas la igualan: queda una línea.` : v.n > hi(p) ? `Con ${v.n}, las otras dos juntas no la alcanzan.` : `Una más larga que ${v.n} también cierra.`),
    bien: (v, p) => `La tercera va entre la resta (${Math.abs(p.a - p.b)}) y la suma (${p.a + p.b}), sin tocarlas.`,
  });
  // Cuáles ternas cierran: se tocan.
  XG.frases('cierran-o-no');
})();
;
//#archivo js/games/trayectoria-tacto.js
// Preicfes · Matemáticas · «Cuadráticas: trayectorias y máximos» (icf-ma-curvas-1) con manipulación directa (spec
// 2026-12-03-ma-interactiva). Motivo de la lección: un campo abierto (css: .lesson[data-leccion="icf-ma-curvas-1"]): hay suelo,
// algo sale, sube y cae. Se arrastra el punto más alto, los pies del chorro o el balde; la curva completa solo se ve al comprobar.
const TRAY = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const S = 178;   // el suelo
  const geo = (p, h = 140) => ({ X: x => 26 + x * 290 / p.xm, Y: y => S - y * h / p.ym, dx: px => (px - 26) * p.xm / 290, dy: py => (S - py) * p.ym / h });
  // Suelo con su regla y, si hay p.sy, la regla de alturas.
  const campo = (K, p, g) => {
    let s = K.r(0, S, 340, 48, 'su sn', 0) + K.l(0, S, 340, S, 'gr');
    for (let x = 0; x <= p.xm; x++) s += K.l(g.X(x), S, g.X(x), S + (x % (p.sx || 2) ? 4 : 8), 'lm') + (x % (p.sx || 2) ? '' : K.t(g.X(x), S + 22, x, 's tm'));
    s += K.t(g.X(p.xm), S + 38, p.ex || 'metros', 's tm', 'end');
    if (p.sy) for (let y = p.sy; y <= p.ym; y += p.sy) s += K.l(g.X(0) - 3, g.Y(y), g.X(p.xm), g.Y(y), 'lr') + K.t(g.X(0) - 7, g.Y(y) + 4, y, 's tm', 'end');
    return s;
  };
  const curva = (K, g, fn, a, b, cls, tope = 1e9) => {
    if (b - a < 1e-6) return '';
    const pts = [], n = Math.max(2, Math.ceil((b - a) * 6));
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push([g.X(x), g.Y(Math.min(tope, fn(x)))]); }
    return K.pl(pts, cls);
  };
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 26, 'lm') + K.p([[x, y - 26], [x + 13, y - 21], [x, y - 16]], cls);

  // 1 · El punto más alto: se ve solo la subida. La bajada es su espejo, y aparece al comprobar.
  XG.tacto('arco-vertice', {
    ini: p => ({ x: p.a + 1, y: 2 }), alto: () => 226, ms: 1700, pie: 'Arrastra el punto más alto: la subida lo sigue.',
    asas: p => { const g = geo(p); return [{ k: ['x', 'y'], min: [p.a + 1, 1], max: [p.xm, p.ym], paso: 1, cara: XG.asa.xy, en: v => [g.X(v.x), g.Y(v.y)], de: (x, y) => [g.dx(x), g.dy(y)] }]; },
    ok: (v, p) => v.x === (p.a + p.b) / 2 && v.y === p.k, sol: p => ({ x: (p.a + p.b) / 2, y: p.k }), texto: p => `el punto más alto en (${(p.a + p.b) / 2}, ${p.k})`,
    dib(v, K, p, f) {
      const g = geo(p), fn = x => v.y * (1 - ((x - v.x) / (v.x - p.a)) ** 2), cae = 2 * v.x - p.a, xb = p.a + f * (cae - p.a);
      let s = campo(K, p, g) + K.l(g.X(0), g.Y(p.k), g.X(p.xm), g.Y(p.k), 'lg d') + K.t(g.X(p.xm), g.Y(p.k) - 6, `${p.k} m`, 's tg', 'end') + bandera(K, g.X(p.b), S);
      s += curva(K, g, fn, p.a, v.x, 'la gr') + K.c(g.X(p.a), S, 5, 'fA');
      if (f) s += curva(K, g, fn, v.x, Math.max(v.x, Math.min(xb, p.xm + 2)), 'la gr d') + K.c(g.X(xb), g.Y(Math.max(0, fn(xb))), 7, 'fG')
        + K.f(f, K.l(g.X(v.x), g.Y(v.y), g.X(v.x), S, 'lm d') + K.l(g.X(p.a), S - 9, g.X(v.x) - 3, S - 9, 'lg') + K.t((g.X(p.a) + g.X(v.x)) / 2, S - 15, N(v.x - p.a), 's tg') + (cae <= p.xm ? K.l(g.X(v.x) + 3, S - 9, g.X(cae), S - 9, 'lg') + K.t((g.X(v.x) + g.X(cae)) / 2, S - 15, N(v.x - p.a), 's tg') : ''));
      return s;
    },
    aviso: (v, p) => (v.y !== p.k ? `Subió hasta ${N(v.y)} m y debía llegar justo a ${p.k}.` : `Avanza ${N(v.x - p.a)} m subiendo y otros ${N(v.x - p.a)} bajando: cae en ${N(2 * v.x - p.a)}, no en ${p.b}.`),
    bien: (v, p) => `El punto más alto queda en la mitad: (${p.a} + ${p.b}) ÷ 2 = ${v.x}.`,
    lee: (v, p) => `$\\dfrac{${p.a} + ${p.b}}{2} = ${(p.a + p.b) / 2}$`,
  });

  // 2 · La fórmula punto por punto: tres instantes, tres alturas. La curva los une al comprobar.
  const alt = (p, t) => p.A * t * t + p.B * t;
  XG.tacto('pelota-en-t', {
    ini: () => ({ y0: 0, y1: 0, y2: 0 }), alto: () => 226, ms: 1900, pie: 'Sube cada punto a la altura de ese instante.',
    asas: p => { const g = geo(p); return p.ts.map((t, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: p.paso || 1, cara: XG.asa.v, en: v => [g.X(t), g.Y(v[`y${i}`])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => p.ts.every((t, i) => v[`y${i}`] === alt(p, t)), sol: p => Object.fromEntries(p.ts.map((t, i) => [`y${i}`, alt(p, t)])),
    texto: p => p.ts.map(t => `en ${t} s, ${alt(p, t)} m`).join('; '),
    dib(v, K, p, f) {
      const g = geo(p), fin = -p.B / p.A, tb = f * fin;
      let s = campo(K, p, g);
      p.ts.forEach((t, i) => { s += K.l(g.X(t), S, g.X(t), g.Y(v[`y${i}`]), 'la d') + K.f(f, K.t(g.X(t), g.Y(v[`y${i}`]) - 16, N(v[`y${i}`]), 'ta')); });
      if (f) s += curva(K, g, t => alt(p, t), 0, Math.min(tb, p.xm), 'lg gr') + K.c(g.X(Math.min(tb, p.xm)), g.Y(Math.max(0, alt(p, tb))), 7, 'fG');
      return s + K.c(g.X(0), S, 5, 'fG');
    },
    aviso(v, p) { const i = p.ts.findIndex((t, j) => v[`y${j}`] !== alt(p, t)), t = p.ts[i]; return `En t = ${t}: ${N(p.A)} · ${t * t} + ${p.B} · ${t} = ${N(alt(p, t))}, y pusiste ${N(v[`y${i}`])}.`; },
    bien: (v, p) => `${p.ts.map(t => alt(p, t)).join(', ')}: sube, llega arriba y baja por las mismas alturas.`,
  });

  // 3 · El espejo: un punto de la curva y el eje. El otro punto de igual altura está al otro lado, a la misma distancia.
  XG.tacto('espejo-parabola', {
    ini: p => ({ x: p.eje, y: 2 }), alto: () => 226, pie: 'Arrastra el punto a su lugar en la curva.',
    asas: p => { const g = geo(p); return [{ k: ['x', 'y'], min: [0, 1], max: [p.xm, p.ym], paso: 1, cara: XG.asa.xy, en: v => [g.X(v.x), g.Y(v.y)], de: (x, y) => [g.dx(x), g.dy(y)] }]; },
    ok: (v, p) => v.x === 2 * p.eje - p.q[0] && v.y === p.q[1], sol: p => ({ x: 2 * p.eje - p.q[0], y: p.q[1] }), texto: p => `(${2 * p.eje - p.q[0]}, ${p.q[1]})`,
    dib(v, K, p, f) {
      const g = geo(p), d = Math.abs(p.eje - p.q[0]), a = (p.k - p.q[1]) / (d * d), fn = x => p.k - a * (x - p.eje) ** 2, r = Math.sqrt(p.k / a);
      let s = campo(K, p, g) + K.l(g.X(p.eje), S, g.X(p.eje), g.Y(p.ym), 'lg d') + K.t(g.X(p.eje), g.Y(p.ym) - 6, 'lo más alto', 's tg');
      s += K.f(f, curva(K, g, fn, Math.max(0, p.eje - r), Math.min(p.xm, p.eje + r), 'lg gr') + K.cota(g.X(Math.min(p.q[0], p.eje)), g.Y(p.q[1]) + 12, g.X(Math.max(p.q[0], p.eje)), g.Y(p.q[1]) + 12, d)
        + (v.x !== p.eje ? K.cota(g.X(Math.min(v.x, p.eje)), g.Y(v.y) + 12, g.X(Math.max(v.x, p.eje)), g.Y(v.y) + 12, N(Math.abs(v.x - p.eje)), v.x === 2 * p.eje - p.q[0] ? 'tm' : 'tf') : ''));
      return s + K.c(g.X(p.q[0]), g.Y(p.q[1]), 6, 'fG') + K.t(g.X(p.q[0]) - 10, g.Y(p.q[1]) - 9, `(${p.q[0]}, ${p.q[1]})`, 's tg', 'end');
    },
    aviso: (v, p) => (v.y !== p.q[1] ? `Quedó a ${N(v.y)} m de alto: debía estar a la misma altura, ${p.q[1]}.` : `El punto conocido está a ${Math.abs(p.eje - p.q[0])} del eje; el tuyo, a ${N(Math.abs(v.x - p.eje))}${(v.x - p.eje) * (p.q[0] - p.eje) > 0 ? ', y del mismo lado' : ''}.`),
    bien: (v, p) => `A ${Math.abs(p.eje - p.q[0])} del eje por cada lado: ${p.eje} + ${Math.abs(p.eje - p.q[0])} = ${v.x}.`,
  });

  // 4 · Los pies del chorro: donde la altura vale 0. La curva se arma sobre los pies que se pongan.
  XG.tacto('pies-chorro', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }), alto: () => 226, pie: 'Arrastra los dos pies de la curva por el suelo.',
    asas: p => { const g = geo(p); return ['a', 'b'].map(k => ({ k, min: 0, max: p.xm, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v[k]), S + 2], de: x => g.dx(x), limita: v => v.a < v.b })); },
    ok: (v, p) => v.a === p.r[0] && v.b === p.r[1], sol: p => ({ a: p.r[0], b: p.r[1] }), texto: p => `x = ${p.r[0]} y x = ${p.r[1]}`,
    dib(v, K, p, f) {
      const g = geo(p), de = x => (x - p.r[0]) * (p.r[1] - x);
      let s = campo(K, p, g) + curva(K, g, x => (x - v.a) * (v.b - x), v.a, v.b, 'la gr', p.ym + 1);
      s += K.f(f, curva(K, g, de, p.r[0], p.r[1], 'lg d') + [v.a, v.b].map(x => K.t(g.X(x), S - 12, N(de(x)), de(x) ? 'tf' : 'to')).join(''));
      return s;
    },
    aviso(v, p) { const x = v.a !== p.r[0] ? v.a : v.b; return `En x = ${x} la altura es (${x} − ${p.r[0]})(${p.r[1]} − ${x}) = ${N((x - p.r[0]) * (p.r[1] - x))}, no 0.`; },
    bien: (v, p) => `Un producto vale 0 cuando uno de sus factores vale 0: en ${p.r[0]} y en ${p.r[1]}.`,
    lee: (v, p) => `$(x - ${p.r[0]})(${p.r[1]} - x) = 0$`,
  });

  // 5 · El corral contra el muro: se arrastra el fondo y abajo queda la huella de cada área probada.
  const U = 13, MY = 26;
  XG.tacto('corral-cuerda', {
    ini: () => ({ x: 1 }), alto: () => 250, pie: 'Arrastra el fondo del corral y mira la huella de abajo.',
    asas: p => [{ k: 'x', min: 1, max: p.L / 2 - 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [170, MY + v.x * U], de: (x, y) => (y - MY) / U }],
    ok: (v, p) => v.x === p.L / 4, sol: p => ({ x: p.L / 4 }), texto: p => `${p.L / 4} m de fondo y ${p.L / 2} m de frente`,
    vivo: (v, p) => `$${v.x} + ${p.L - 2 * v.x} + ${v.x} = ${p.L}$ m de malla`,
    dib(v, K, p, f, mem = {}) {
      const w = p.L - 2 * v.x, x0 = 170 - w * U / 2, B = 232, top = (p.L / 4) * (p.L / 2), gx = x => 60 + x * 220 / (p.L / 2), gy = a => B - a / top * 62;
      mem.vistos = mem.vistos || {};
      if (!f && Number.isInteger(v.x)) mem.vistos[v.x] = 1;
      let s = K.r(20, MY - 12, 300, 12, 'fz', 2) + K.t(24, MY - 16, 'muro', 's tm', 'start') + K.r(x0, MY, w * U, v.x * U, 'fa', 0);
      for (let i = 1; i < w; i++) s += K.l(x0 + i * U, MY, x0 + i * U, MY + v.x * U, 'lr');
      for (let j = 1; j < v.x; j++) s += K.l(x0, MY + j * U, x0 + w * U, MY + j * U, 'lr');
      s += K.t(x0 - 8, MY + v.x * U / 2 + 4, `${N(v.x)} m`, 's ta', 'end') + K.t(170 + 30, MY + v.x * U + 16, `${N(w)} m`, 's ta', 'start');
      s += K.l(gx(0), B, gx(p.L / 2), B, 'lm') + K.t(gx(0) - 8, B + 4, 'área', 's tm', 'end');
      for (let x = 0; x <= p.L / 2; x++) s += K.l(gx(x), B, gx(x), B + 4, 'lm') + (x % 2 ? '' : K.t(gx(x), B + 17, x, 's tm'));
      Object.keys(mem.vistos).forEach(k => { const x = +k, a = x * (p.L - 2 * x); s += K.l(gx(x), B, gx(x), gy(a), 'lr') + K.c(gx(x), gy(a), x === v.x ? 5 : 3.5, x === v.x ? 'fA' : 'fG'); });
      const pts = []; for (let x = 0; x <= p.L / 2 + 1e-9; x += 0.25) pts.push([gx(x), gy(x * (p.L - 2 * x))]);
      return s + K.f(f, K.pl(pts, 'lg d') + K.t(gx(v.x), gy(v.x * w) - 9, `${N(v.x * w)} m²`, v.x === p.L / 4 ? 'to' : 'tf'));
    },
    aviso: (v, p) => `${v.x} × ${p.L - 2 * v.x} = ${v.x * (p.L - 2 * v.x)} m²: hay un fondo que encierra más.`,
    bien: (v, p) => `Con fondo 0 o ${p.L / 2} no encierra nada; en la mitad, ${v.x}, encierra lo más: ${v.x} × ${p.L - 2 * v.x} = ${v.x * (p.L - 2 * v.x)} m².`,
  });

  // 6 · Abre o cierra: y = a·x². Se ve solo un trozo junto al vértice; al comprobar la curva sigue hasta la boya (o pasa lejos).
  const AX = { X: x => 170 + x * 36, Y: y => 122 - y * 13 };
  XG.tacto('abre-curva', {
    ini: () => ({ a: 1 }), alto: () => 244, ms: 1500, pie: 'Sube o baja el punto: la curva abre, cierra o se voltea.',
    asas: () => [{ k: 'a', min: -2, max: 2, paso: 0.5, cara: XG.asa.v, en: v => [AX.X(1), AX.Y(v.a)], de: (x, y) => (122 - y) / 13 }],
    ok: (v, p) => v.a === p.q[1] / (p.q[0] * p.q[0]), sol: p => ({ a: p.q[1] / (p.q[0] * p.q[0]) }), texto: p => `a = ${N(p.q[1] / (p.q[0] * p.q[0]))}`,
    vivo: v => `$y = ${String(v.a).replace('-', '-')}\\,x^2$`,
    dib(v, K, p, f) {
      const g = AX, lim = 1 + f * 3, tope = v.a ? Math.min(lim, Math.sqrt(8.4 / Math.abs(v.a))) : lim;
      let s = '';
      for (let x = -4; x <= 4; x++) s += K.l(g.X(x), g.Y(-8), g.X(x), g.Y(8), x ? 'lr' : 'lm') + (x ? K.t(g.X(x), g.Y(0) + 15, N(x), 's tm') : '');
      for (let y = -8; y <= 8; y += 2) s += K.l(g.X(-4), g.Y(y), g.X(4), g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.X(-4) - 5, g.Y(y) + 4, N(y), 's tm', 'end') : '');
      s += curva(K, g, x => v.a * x * x, -tope, tope, 'la gr') + K.c(g.X(0), g.Y(0), 4, 'fk');
      const da = f >= 1 && v.a * p.q[0] * p.q[0] === p.q[1];
      s += `<circle class="xf fn xv-late" cx="${g.X(p.q[0])}" cy="${g.Y(p.q[1])}" r="11" style="stroke:var(--gold)"/>` + K.c(g.X(p.q[0]), g.Y(p.q[1]), 6, da ? 'fo' : 'fG') + K.t(g.X(p.q[0]) + 14, g.Y(p.q[1]) + 16, `(${N(p.q[0])}, ${N(p.q[1])})`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con a = ${N(v.a)}, en x = ${p.q[0]} vale ${N(v.a)} · ${p.q[0] * p.q[0]} = ${N(v.a * p.q[0] * p.q[0])}, y el punto está en ${N(p.q[1])}.`,
    bien: (v, p) => `${N(p.q[1])} ÷ ${p.q[0] * p.q[0]} = ${N(v.a)}: negativa abre hacia abajo, y lejos de 0 se cierra.`,
    lee: (v, p) => `$a \\cdot ${p.q[0]}^2 = ${p.q[1]}$`,
  });

  // 7 · En movimiento: el balde se deja donde va a caer el chorro. Al soltarlo, sale el agua.
  XG.suelta('atrapa-balde', {
    alto: 226, ms: 1700, pie: 'Lleva el balde a donde cae el agua y suéltalo.',
    asa: (t, p) => { const g = geo(p); return { min: 0, max: p.xm, paso: 1, ini: t.a, cara: XG.asa.h, en: x => [g.X(x), S + 32], de: px => g.dx(px) }; },
    meta: t => 2 * t.eje - t.a,
    dib(t, x, K, p, f) {
      const g = geo(p), d = t.eje - t.a, fn = u => t.k * (1 - ((u - t.eje) / d) ** 2), cae = 2 * t.eje - t.a, da = x === cae, bx = g.X(x);
      let s = campo(K, p, g) + K.r(g.X(t.a) - 5, S - 12, 10, 12, 'fz', 2);
      if (!t.sin) s += K.l(g.X(t.eje), S, g.X(t.eje), g.Y(t.k), 'lg d') + K.c(g.X(t.eje), g.Y(t.k), 4.5, 'fG') + K.t(g.X(t.eje), g.Y(t.k) - 10, 'lo más alto', 's tg') + curva(K, g, fn, t.a, t.a + d * 0.45, 'la d');
      if (f) s += curva(K, g, fn, t.a, t.a + f * 2 * d, 'la gr xv-fluye');
      s += K.p([[bx - 13, S - 18], [bx + 13, S - 18], [bx + 9, S], [bx - 9, S]], f >= 1 ? (da ? 'fo' : 'ff') : 'fa') + (x !== t.a || f ? K.l(bx, S + 2, bx, S + 10, 'la') : '');
      return s + (f >= 1 && !da ? bandera(K, g.X(cae), S, 'fF') : '');
    },
    falla: (t, x) => `El agua cae en ${2 * t.eje - t.a}, no en ${x}: avanza ${t.eje - t.a} m subiendo y lo mismo bajando.`,
    cuenta: t => `$${t.eje} + (${t.eje} - ${t.a}) = ${2 * t.eje - t.a}$`,
  });

  return { geo, campo, curva, bandera, alt, N };
})();
;
//#archivo js/games/ma-cuentas.js
// Preicfes · Matemáticas · mundo icf-ma-cuentas: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el mercado de las cajas (valor posicional), el taller de cuentas por partes (operar) y la relojería de
// engranajes (múltiplos, divisores y primos). En ninguno la escena dice la respuesta mientras se arma: se ve al lanzar o al
// comprobar. Lo que se logra es una propiedad (el número quedó bien escrito, la máquina no se trabó, las marcas coinciden).
const MCU = (() => {
  const R = Math.round;
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // 4 350 (espacio que no se parte)
  const V = s => (s && typeof s.v === 'object' && s.v ? s.v : s);   // las pruebas pasan el estado; la escena, los valores
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const mcm = (a, b) => a / mcd(a, b) * b;
  const divs = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i + 1).filter(d => n % d === 0);
  const primo = n => n > 1 && divs(n).length === 2;
  const cif = (n, k) => Math.floor(n / 10 ** k) % 10;
  // XG.ensayo con los textos a salvo del estado o de los valores.
  const ensayo = (name, d) => XG.ensayo(name, { ...d, resultado: (v, p) => d.resultado(V(v), p), aviso: (v, p) => d.aviso(V(v), p),
    bien: (v, p) => d.bien(V(v), p), lee: (v, p) => (d.lee ? d.lee(V(v), p) : '') });
  // Un riel horizontal (palanca del tablero) con las huellas de los intentos anteriores.
  const riel = (K, y, x0, w, mn, mx, et, val, rastros, k) => {
    let s = K.t(14, y + 4, et, 's tm', 'start') + K.l(x0, y, x0 + w, y, 'lm gr');
    const n = mx - mn;
    if (n <= 24) for (let q = 0; q <= n; q++) s += K.l(x0 + q / n * w, y - 3, x0 + q / n * w, y + 3, 'lm');
    (rastros || []).forEach(r => { s += K.c(x0 + (r.v[k] - mn) / (mx - mn) * w, y, 5, 'fM rastro'); });
    return s + (val == null ? '' : K.t(x0 + w + 9, y + 4, val, 's ta', 'start'));
  };
  const enRiel = (x0, w, mn, mx) => ({ en: x => x0 + (x - mn) / (mx - mn) * w, de: px => mn + (px - x0) / w * (mx - mn) });

  // Piezas del mercado: placa de cien, barra de diez y cubito. `pila` los acomoda en una caja sin salirse.
  const placa = (K, x, y, s = 22) => K.r(x, y, s, s, 'fa', 2) + K.l(x + s / 2, y + 2, x + s / 2, y + s - 2, 'lr') + K.l(x + 2, y + s / 2, x + s - 2, y + s / 2, 'lr');
  const barra = (K, x, y, h = 30) => K.r(x, y, 4, h, 'fg', 1);
  const cubo = (K, x, y, s = 7) => K.r(x, y, s, s, 'ff', 1);
  function pila(K, tipo, n, x, y, w, h) {
    n = Math.max(0, R(n));
    const [pw, ph, gx, gy] = { p: [22, 22, 26, 26], b: [4, 30, 5.2, 34], c: [7, 7, 9, 9] }[tipo];
    const fila = Math.max(1, Math.floor((w + gx - pw) / gx)), filas = Math.max(1, Math.floor((h + gy - ph) / gy)), cabe = fila * filas;
    let s = '';
    for (let i = 0; i < Math.min(n, cabe); i++) {
      const px = x + (i % fila) * gx, py = y + Math.floor(i / fila) * gy;
      s += tipo === 'p' ? placa(K, px, py) : tipo === 'b' ? barra(K, px, py) : cubo(K, px, py);
    }
    if (n > cabe) s += K.t(x + w, y + h, `+${n - cabe}`, 's tf', 'end');
    return s;
  }
  // Las tres cajas del mercado (placas, barras, cubos) con lo que hay en cada una.
  const CAJAS = [[14, 'p', 'placas · 100'], [118, 'b', 'barras · 10'], [222, 'c', 'cubos · 1']];
  const cajas = (K, n, y = 28, h = 116, marca = []) => CAJAS.map(([x, t, et], i) => K.r(x, y, 104, h, marca[i] || 'fc', 8) + K.t(x + 52, y - 8, et, 's tm')
    + pila(K, t, n[i], x + 8, y + 8, 88, h - 30) + K.t(x + 52, y + h - 8, `× ${Math.max(0, R(n[i]))}`, 's')).join('');

  // ================================================================================================ 1 · valor posicional
  // 1 · La máquina de canjes (cadena): cuántos canjes de diez cubos por una barra y cuántos de diez barras por una placa. Los
  // primeros canjes suben barras, así que el segundo número depende del primero. Se logra si el número queda bien escrito
  // (ninguna caja pasa de 9) sin que la máquina se trabe.
  const canjea = (v, p, t = 1) => {
    let [c, d, u] = [p.c, p.d, p.u], jam = '';
    const a = R(v.a), b = R(v.b), k1 = t >= 0.5 ? a : Math.floor(a * t * 2 + 1e-9), k2 = t >= 1 ? b : t < 0.5 ? 0 : Math.floor(b * (t - 0.5) * 2 + 1e-9);
    for (let i = 0; i < k1; i++) { if (u < 10) { jam = 'cubos'; break; } u -= 10; d += 1; }
    if (!jam) for (let i = 0; i < k2; i++) { if (d < 10) { jam = 'barras'; break; } d -= 10; c += 1; }
    return { c, d, u, jam };
  };
  const C1 = { a: 150, w: 120, y1: 196, y2: 232 };
  ensayo('maquina-canje', {
    guia: [['drag', 'Mueve las dos palancas: cuántos canjes de cubos y cuántos de barras. Luego toca ▶.', { tile: '10', slot: '1' }]],
    pie: 'Decide los canjes con las dos palancas y pon a correr la máquina.', alto: () => 262, ms: 2400, intentos: 3,
    lanza: () => [316, 214],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', C1.y1, p.amax], ['b', C1.y2, p.bmax]].map(([k, y, mx]) => { const r = enRiel(C1.a, C1.w, 0, mx); return { k, min: 0, max: mx, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [r.en(v[k]), y], de: x => r.de(x) }; }),
    logra: (v, p) => { const q = canjea(v, p); return !q.jam && q.u <= 9 && q.d <= 9; },
    resultado: (v, p) => { const q = canjea(v, p); return q.jam ? `La máquina se trabó: no había diez ${q.jam} para tantos canjes.` : q.u > 9 || q.d > 9 ? `Quedaron ${q.c} placas, ${q.d} barras y ${q.u} cubos: una caja pasa de 9.` : `Quedaron ${q.c} placas, ${q.d} barras y ${q.u} cubos: el número quedó bien escrito.`; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10); return `${a} canjes de cubos y ${b} de barras: ${mil(p.c * 100 + p.d * 10 + p.u)}`; },
    aviso: () => 'Cada canje de cubos sube una barra: cuenta las barras después de esos canjes, no antes.',
    bien: (v, p) => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10), q = canjea({ a, b }, p); return `${p.u} cubos dan ${a} barras y sobran ${q.u}; las barras llegan a ${p.d + a}, que dan ${b} placas y sobran ${q.d}: ${mil(p.c * 100 + p.d * 10 + p.u)}.`; },
    lee: (v, p) => `$${p.c} \\cdot 100 + ${p.d} \\cdot 10 + ${p.u} = ${p.c * 100 + p.d * 10 + p.u}$`,
    dib(v, K, p, t, mem) {
      const q = canjea(v, p, t || 0), fin = t >= 1;
      const marca = fin ? [q.c, q.d, q.u].map(x => (x > 9 || x < 0 ? 'mal' : 'bien')) : [];
      let s = cajas(K, [q.c, q.d, q.u], 28, 118, marca);
      if (t > 0 && !fin) s += K.t(170, 168, q.jam ? 'se trabó' : t < 0.5 ? 'diez cubos → una barra' : 'diez barras → una placa', 's tg');
      if (fin) s += K.t(170, 168, q.jam ? `se trabó: faltaron ${q.jam}` : `${q.c} placas · ${q.d} barras · ${q.u} cubos`, q.jam ? 's tf' : 's ta');
      s += riel(K, C1.y1, C1.a, C1.w, 0, p.amax, 'cubos → barra', `${R(v.a)}`, mem.rastros, 'a');
      s += riel(K, C1.y2, C1.a, C1.w, 0, p.bmax, 'barras → placa', `${R(v.b)}`, mem.rastros, 'b');
      return s;
    },
  });

  // 2 · El ábaco de las cinco cuentas (construye con condiciones): se usan exactamente las cuentas dadas y se arma el número
  // más grande que no llega al tope. La misma cuenta vale mil, cien, diez o uno según la varilla. Las cuentas se mecen.
  const AB = { x: [82, 142, 202, 262], base: 193, h: 14, et: ['UM', 'C', 'D', 'U'], k: ['m', 'c', 'd', 'u'] };
  const valAb = v => R(v.m) * 1000 + R(v.c) * 100 + R(v.d) * 10 + R(v.u);
  const sumAb = v => R(v.m) + R(v.c) + R(v.d) + R(v.u);
  const mejorAb = p => { let b = null; for (let m = 0; m <= 9; m++) for (let c = 0; c <= 9; c++) for (let d = 0; d <= 9; d++) { const u = p.cuentas - m - c - d; if (u < 0 || u > 9) continue; const n = m * 1000 + c * 100 + d * 10 + u; if (n < p.tope && (!b || n > valAb(b))) b = { m, c, d, u }; } return b; };
  XG.tacto('abaco-cinco-cuentas', {
    guia: [['drag', 'Sube o baja las cuentas de cada varilla. Usa todas las cuentas que dice el enunciado.', { tile: '●', slot: 'C' }]],
    pie: 'Mueve las cuentas de cada varilla.', alto: () => 236, vive: true,
    ini: () => ({ m: 0, c: 0, d: 0, u: 0 }),
    asas: p => AB.k.map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, r: 12, en: v => [AB.x[i], AB.base - v[k] * AB.h], de: (x, y) => (AB.base - y) / AB.h, limita: v => sumAb(v) <= p.cuentas })),
    ok: (v, p) => { const b = mejorAb(p); return sumAb(v) === p.cuentas && AB.k.every(k => v[k] === b[k]); },
    sol: p => mejorAb(p), texto: p => mil(valAb(mejorAb(p))),
    vivo: (v, p) => `Usas ${sumAb(v)} de ${p.cuentas} cuentas`,
    dib(v, K, p, f, mem) {
      const ola = f ? 0 : Math.sin((mem.reloj || 0) * 2.2);
      let s = K.r(40, 34, 260, 174, 'fc', 12) + K.r(46, AB.base + 1, 248, 10, 'fz', 3);
      AB.x.forEach((x, i) => {
        const n = R(v[AB.k[i]]);
        s += K.l(x, 44, x, AB.base, 'lm gr') + K.t(x, 224, AB.et[i], 's tm');
        for (let j = 1; j <= n; j++) s += K.r(x - 19 + ola * 1.1 * Math.sin(i + j), AB.base - j * AB.h - 6, 38, 12, j % 2 ? 'fA' : 'ff', 6);
      });
      const n = valAb(v);
      s += K.t(52, 24, `tope: menos de ${mil(p.tope)}`, 's tm', 'start');
      return s + K.f(f, K.t(288, 24, `${mil(n)} ${n < p.tope ? '<' : '≥'} ${mil(p.tope)}`, n < p.tope ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => (sumAb(v) !== p.cuentas ? `Usa exactamente las ${p.cuentas} cuentas: llevas ${sumAb(v)}.` : valAb(v) >= p.tope ? `${mil(valAb(v))} no es menor que ${mil(p.tope)}.` : `${mil(valAb(v))} cumple, pero cabe uno mayor: una cuenta vale más en una varilla de más a la izquierda.`),
    bien: (v, p) => { const b = mejorAb(p); return `Lo más que permite el tope en los miles es ${b.m}; las cuentas que quedan van en las centenas: ${mil(valAb(b))}.`; },
    lee: (v, p) => { const b = mejorAb(p); return `$${b.m} \\cdot 1000 + ${b.c} \\cdot 100 = ${valAb(b)}$`; },
  });

  // 3 · Las tarjetas (construye con condiciones): con las tres tarjetas se arma el número de tres cifras más cercano a la meta.
  const TJ = { col: [110, 170, 230], y: 70, yc: 166 };
  const numTj = (v, p) => { const d = [null, null, null]; p.cartas.forEach((c, i) => { const q = R(v[`c${i}`]); if (q < 3) d[q] = c; }); return d; };
  const mejorTj = p => { let b = null; const [x, y, z] = p.cartas; [[x, y, z], [x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]].forEach(d => { if (!d[0]) return; const n = d[0] * 100 + d[1] * 10 + d[2]; if (b == null || Math.abs(n - p.meta) < Math.abs(b - p.meta)) b = n; }); return b; };
  XG.tacto('tarjetas-cerca', {
    guia: [['drag', 'Arrastra cada tarjeta a una casilla: centenas, decenas o unidades.', { tile: '7', slot: 'C' }]],
    pie: 'Lleva las tarjetas a las casillas.', alto: () => 240,
    ini: p => Object.fromEntries(p.cartas.map((_, i) => [`c${i}`, 3])),
    asas: p => p.cartas.map((c, i) => ({ k: `c${i}`, min: 0, max: 3, paso: 1, r: 22,
      en: v => (R(v[`c${i}`]) < 3 ? [TJ.col[R(v[`c${i}`])], TJ.y] : [TJ.col[i], TJ.yc]),
      de: (x, y) => (y < 124 ? [0, 1, 2].sort((a, b) => Math.abs(TJ.col[a] - x) - Math.abs(TJ.col[b] - x))[0] : 3),
      cara: (x, y) => `<rect class="xf fn" x="${XPK.n(x - 20)}" y="${XPK.n(y - 26)}" width="40" height="52" rx="6" style="stroke:none"/>`,
      limita: v => { const u = p.cartas.map((_, j) => R(v[`c${j}`])).filter(q => q < 3); return new Set(u).size === u.length; } })),
    ok: (v, p) => { const d = numTj(v, p); return d.every(x => x != null) && d[0] !== 0 && d[0] * 100 + d[1] * 10 + d[2] === mejorTj(p); },
    sol: p => { const b = String(mejorTj(p)).split('').map(Number), usado = new Set(); return Object.fromEntries(p.cartas.map((c, i) => { const q = b.findIndex((x, j) => x === c && !usado.has(j)); usado.add(q); return [`c${i}`, q]; })); },
    texto: p => `${mejorTj(p)}`,
    vivo: (v, p) => `Tarjetas en el tablero: ${numTj(v, p).filter(x => x != null).length} de 3`,
    dib(v, K, p, f) {
      let s = K.r(70, 30, 200, 80, 'fc', 10) + K.r(60, 138, 220, 56, 'fz', 8);
      ['C', 'D', 'U'].forEach((et, i) => { s += K.t(TJ.col[i], 24, et, 's tm') + `<rect class="xf fn d" x="${TJ.col[i] - 22}" y="${TJ.y - 28}" width="44" height="56" rx="7" style="stroke:var(--mute)"/>`; });
      s += K.t(170, 132, 'mesa', 's tm');
      p.cartas.forEach((c, i) => { const q = R(v[`c${i}`]), [x, y] = q < 3 ? [TJ.col[q], TJ.y] : [TJ.col[i], TJ.yc]; s += K.r(x - 20, y - 26, 40, 52, 'fg', 6) + K.t(x, y + 9, c, 'B'); });
      // La recta de 0 a 1000 con la meta: el número armado aparece en ella al comprobar.
      const X = n => 30 + n / 1000 * 280, d = numTj(v, p), n = d.every(x => x != null) ? d[0] * 100 + d[1] * 10 + d[2] : null;
      s += K.l(30, 222, 310, 222, 'lm') + [0, 500, 1000].map(m => K.l(X(m), 218, X(m), 226, 'lm')).join('') + K.t(X(0), 236, '0', 's tm') + K.t(X(1000), 236, '1000', 's tm');
      s += K.p([[X(p.meta) - 6, 210], [X(p.meta) + 6, 210], [X(p.meta), 218]], 'fG') + K.t(X(p.meta), 205, `${p.meta}`, 's tg');
      if (n != null) s += K.f(f, K.c(X(n), 222, 5, 'fA') + K.l(X(n), 222, X(p.meta), 222, 'la gr') + K.t((X(n) + X(p.meta)) / 2, 236, `a ${Math.abs(n - p.meta)}`, 's ta'));
      return s;
    },
    aviso: (v, p) => { const d = numTj(v, p); if (d.some(x => x == null)) return 'Usa las tres tarjetas: cada casilla lleva una.'; if (d[0] === 0) return 'Un número de tres cifras no empieza en 0.'; const n = d[0] * 100 + d[1] * 10 + d[2]; return `${n} queda a ${Math.abs(n - p.meta)} de ${p.meta}; con las mismas tarjetas hay otro más cerca.`; },
    bien: (v, p) => { const b = mejorTj(p); return `${b} queda a ${Math.abs(b - p.meta)} de ${p.meta}: la cifra de las centenas decide casi todo y después se afina con las demás.`; },
    lee: (v, p) => `$|${mejorTj(p)} - ${p.meta}| = ${Math.abs(mejorTj(p) - p.meta)}$`,
  });

  // 4 · Los valles del redondeo (predice y mira): la canica cae sobre el precio y rueda al valle de su centena; en una cima
  // exacta rueda a la derecha. Se busca el precio más bajo que cae en el valle pedido.
  const VA = { x0: 24, w: 266, ry: 36 };
  const vaX = (n, p) => VA.x0 + (n - p.lo) / (p.hi - p.lo) * VA.w;
  const vaY = (n, p) => 150 + 22 * Math.cos(2 * Math.PI * (n - p.lo) / p.a);
  const redo = (n, p) => Math.floor((n + p.a / 2) / p.a) * p.a;
  ensayo('valles-redondeo', {
    guia: [['drag', 'Mueve el soltador sobre el precio y toca ▶: la canica cae y rueda a un valle.', { dot: true }]],
    pie: 'Mueve el soltador y suelta la canica.', alto: () => 262, ms: 2200, intentos: 3,
    lanza: () => [316, 240],
    ini: p => ({ x: p.lo }),
    asas: p => [{ k: 'x', min: p.lo, max: p.hi, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [vaX(v.x, p), VA.ry], de: x => p.lo + (x - VA.x0) / VA.w * (p.hi - p.lo) }],
    logra: (v, p) => v.x === p.meta - p.a / 2,
    resultado: (v, p) => { const d = redo(v.x, p); return `Cayó al valle del ${mil(d)}${d === p.meta ? (v.x === p.meta - p.a / 2 ? ': justo en la orilla.' : ', pero hay precios más bajos que también caen ahí.') : '.'}`; },
    sol: p => ({ x: p.meta - p.a / 2 }), texto: p => mil(p.meta - p.a / 2),
    aviso: (v, p) => `Busca la cima que separa el valle del ${mil(p.meta - p.a)} del valle del ${mil(p.meta)}: lo que cae justo en ella rueda a la derecha.`,
    bien: (v, p) => `Desde ${mil(p.meta - p.a / 2)} todo rueda al ${mil(p.meta)}; ${mil(p.meta - p.a / 2 - p.paso)} todavía rueda al ${mil(p.meta - p.a)}.`,
    lee: (v, p) => `$${p.meta - p.a / 2} \\approx ${p.meta}$`,
    dib(v, K, p, t, mem) {
      const pts = []; for (let n = p.lo; n <= p.hi + 1e-9; n += 5) pts.push([vaX(n, p), vaY(n, p)]);
      let s = K.p([[VA.x0, 192], ...pts, [VA.x0 + VA.w, 192]], 'fg sn') + K.pl(pts, 'lg gr');
      s += K.l(VA.x0, 192, VA.x0 + VA.w, 192, 'lm');
      for (let n = p.lo; n <= p.hi + 1e-9; n += p.paso) s += K.l(vaX(n, p), 192, vaX(n, p), (n - p.lo) % p.a ? 196 : 200, 'lm');
      for (let n = p.lo; n <= p.hi + 1e-9; n += p.a) s += K.t(vaX(n, p), 214, mil(n), 's tm');
      s += K.l(VA.x0, VA.ry, VA.x0 + VA.w, VA.ry, 'lm') + K.t(14, 248, 'Si cae justo en una cima, rueda a la derecha.', 's tm', 'start');
      mem.rastros.forEach(r => { const d = redo(r.v.x, p); s += K.l(vaX(r.v.x, p), VA.ry + 6, vaX(r.v.x, p), VA.ry + 14, 'lm rastro') + K.c(vaX(d, p), vaY(d, p) - 7, 6, 'fM rastro'); });
      if (t > 0) {
        const x0 = v.x, d = redo(x0, p), u = lim((t - 0.35) / 0.65, 0, 1), e = 1 - (1 - u) * (1 - u), n = x0 + (d - x0) * e;
        const y = t < 0.35 ? VA.ry + (vaY(x0, p) - 7 - VA.ry) * (t / 0.35) ** 2 : vaY(n, p) - 7;
        s += K.c(vaX(t < 0.35 ? x0 : n, p), y, 7, 'fA');
      } else s += K.t(vaX(v.x, p), 20, mil(v.x), 's ta') + K.c(vaX(v.x, p), VA.ry + 16, 6, 'fA');
      return s;
    },
  });

  // 5 · Cajas de a diez (predice y mira): se pide en el contador cuántas cajas de diez se van a llenar con todos los huevos.
  // La banda llena las cajas y las apila en tarimas de cien, pilas de diez y sueltas: el número de cajas son las cifras de la
  // izquierda del total, no la cifra de las decenas.
  const CD = { win: [166, 220, 274], slot: [196, 250, 304], y0: 150, h: 10 };
  const cajasDe = v => R(v.c) * 100 + R(v.d) * 10 + R(v.u);
  ensayo('cajas-de-diez', {
    guia: [['drag', 'Mueve las tres perillas para pedir las cajas y toca ▶: la banda las llena.', { tile: '8', slot: 'U' }]],
    pie: 'Pide en el contador cuántas cajas se van a llenar.', alto: () => 262, ms: 2400, intentos: 3,
    lanza: () => [316, 238],
    ini: () => ({ c: 0, d: 0, u: 0 }),
    asas: () => ['c', 'd', 'u'].map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, r: 11, en: v => [CD.slot[i], CD.y0 - v[k] * CD.h], de: (x, y) => (CD.y0 - y) / CD.h })),
    logra: (v, p) => cajasDe(v) === Math.floor(p.huevos / p.k),
    resultado: (v, p) => { const B = cajasDe(v), H = p.huevos; return B * p.k > H ? `Faltaron huevos: ${mil(B - Math.floor(H / p.k))} cajas quedaron sin llenar.` : H - B * p.k >= p.k ? `Sobraron ${mil(H - B * p.k)} huevos: alcanzaba para más cajas.` : `Se llenaron ${mil(B)} cajas y sobraron ${H - B * p.k} huevos.`; },
    sol: p => { const B = Math.floor(p.huevos / p.k); return { c: Math.floor(B / 100) % 10, d: Math.floor(B / 10) % 10, u: B % 10 }; },
    texto: p => `${mil(Math.floor(p.huevos / p.k))} cajas`,
    aviso: () => 'Cada caja lleva diez: cuenta cuántos grupos de diez caben en todos los huevos, no solo en la cifra de las decenas.',
    bien: (v, p) => { const B = Math.floor(p.huevos / p.k); return `${mil(p.huevos)} huevos son ${mil(B)} grupos de diez y ${p.huevos % p.k} sueltos: las cajas son las cifras de la izquierda del total.`; },
    lee: (v, p) => { const B = Math.floor(p.huevos / p.k); return `$${p.huevos} = ${B} \\cdot ${p.k} + ${p.huevos - B * p.k}$`; },
    dib(v, K, p, t, mem) {
      let s = '';
      [9, 7, 5, 3, 2].forEach((n, fila) => { for (let j = 0; j < n; j++) s += `<ellipse class="xf fc" cx="${K.n(66 + (j - (n - 1) / 2) * 10)}" cy="${K.n(130 - fila * 12)}" rx="5.5" ry="7"/>`; });
      s += K.t(66, 152, `${mil(p.huevos)} huevos`, 's') + K.t(220, 30, 'cajas que pides', 's tm');
      ['C', 'D', 'U'].forEach((et, i) => {
        s += K.r(CD.win[i] - 15, 60, 30, 42, 'fz', 5) + K.t(CD.win[i], 90, R(v['cdu'[i]]), 'B') + K.t(CD.win[i], 52, et, 's tm');
        s += K.l(CD.slot[i], CD.y0, CD.slot[i], CD.y0 - 9 * CD.h, 'lm');
        mem.rastros.forEach(r => { s += K.l(CD.slot[i] - 5, CD.y0 - r.v['cdu'[i]] * CD.h, CD.slot[i] + 5, CD.y0 - r.v['cdu'[i]] * CD.h, 'lm rastro'); });
      });
      // La banda y lo que sale: tarimas de cien cajas, pilas de diez y cajas sueltas.
      s += K.l(14, 178, 296, 178, 'lm gr') + K.c(22, 184, 5, 'fc') + K.c(288, 184, 5, 'fc');
      if (t > 0) {
        const B = cajasDe(v), llenas = Math.min(B, Math.floor(p.huevos / p.k)), hechas = Math.floor(llenas * Math.min(1, t * 1.15)), vac = t >= 1 ? B - llenas : 0;
        const [c, d, u] = [Math.floor(hechas / 100), Math.floor(hechas / 10) % 10, hechas % 10];
        let x = 18;
        for (let i = 0; i < Math.min(c, 9); i++, x += 22) s += K.r(x, 192, 18, 22, 'fa', 2) + K.l(x, 199, x + 18, 199, 'lr') + K.l(x, 206, x + 18, 206, 'lr');
        x += 4; for (let i = 0; i < d; i++, x += 8) s += K.r(x, 192, 6, 22, 'fg', 1);
        x += 4; for (let i = 0; i < u; i++, x += 8) s += K.r(x, 206, 6, 8, 'fo', 1);
        if (vac > 0) s += K.r(x + 2, 204, 14, 10, 'mal', 2);
        s += K.t(18, 234, t >= 1 ? `${c} tarimas de cien, ${d} pilas de diez y ${u} sueltas` : 'llenando…', 's tm', 'start');
      }
      return s;
    },
  });

  // 6 · El estante de precios: las etiquetas cuelgan de cinco ganchos y se ordenan de la más barata a la más cara (cualquier
  // gancho sirve: lo que cuenta es el orden). Las etiquetas se mecen.
  const ES = { x: [40, 105, 170, 235, 300], y: 96 };
  const etiqueta = (K, x, y, pr, a) => `<g transform="rotate(${K.n(a)} ${K.n(x)} ${y - 32})">${K.l(x, y - 32, x, y - 17, 'lm')}${K.r(x - 28, y - 17, 56, 34, 'fg', 5)}${K.t(x, y + 5, mil(pr))}</g>`;
  const ordenEs = (v, p) => p.precios.map((pr, j) => [pr, R(v[`t${j}`])]).sort((a, b) => a[1] - b[1]).map(q => q[0]);
  XG.tacto('estante-precios', {
    guia: [['drag', 'Arrastra cada etiqueta a un gancho. Hay un gancho de más para hacer espacio.', { tile: '599', slot: '←' }]],
    pie: 'Cuelga las etiquetas en orden.', alto: () => 222, vive: true,
    ini: p => Object.fromEntries(p.precios.map((_, j) => [`t${j}`, p.ini ? p.ini[j] : j])),
    asas: p => p.precios.map((pr, j) => ({ k: `t${j}`, min: 0, max: 4, paso: 1, teclaH: true,
      en: v => [ES.x[R(v[`t${j}`])], ES.y - 24], de: x => ES.x.map((q, i) => [Math.abs(q - x), i]).sort((a, b) => a[0] - b[0])[0][1],
      limita: v => new Set(p.precios.map((_, i) => R(v[`t${i}`]))).size === p.precios.length })),
    ok: (v, p) => { const o = ordenEs(v, p); return o.every((x, i) => !i || o[i - 1] < x); },
    sol: p => { const s = [...p.precios].sort((a, b) => a - b); return Object.fromEntries(p.precios.map((pr, j) => [`t${j}`, s.indexOf(pr)])); },
    texto: p => [...p.precios].sort((a, b) => a - b).map(mil).join(' < '),
    dib(v, K, p, f, mem) {
      let s = K.r(18, 52, 304, 8, 'fz', 3) + K.t(24, 34, '← más barato', 's tm', 'start') + K.t(316, 34, 'más caro →', 's tm', 'end');
      ES.x.forEach(x => { s += K.c(x, 64, 3, 'fk'); });
      p.precios.forEach((pr, j) => { const a = f ? 0 : Math.sin((mem.reloj || 0) * 1.5 + j * 1.7) * 4; s += etiqueta(K, ES.x[R(v[`t${j}`])], ES.y, pr, a); });
      const o = p.precios.map((pr, j) => [pr, R(v[`t${j}`])]).sort((a, b) => a[1] - b[1]);
      if (f) o.forEach((q, i) => { if (!i) return; const x = (ES.x[o[i - 1][1]] + ES.x[q[1]]) / 2; s += K.f(f, K.t(x, 160, o[i - 1][0] < q[0] ? '<' : '>', o[i - 1][0] < q[0] ? 'b to' : 'b tf')); });
      return s + K.t(170, 206, 'compara primero cuántas cifras tiene cada precio', 's tm');
    },
    aviso: (v, p) => { const o = ordenEs(v, p), i = o.findIndex((x, k) => k && o[k - 1] > x); return i > 0 ? `${mil(o[i - 1])} quedó antes que ${mil(o[i])}, pero vale más: compara primero cuántas cifras tienen.` : 'Ordénalas de la más barata a la más cara, de izquierda a derecha.'; },
    bien: p0 => `Primero manda el número de cifras y, si empatan, la cifra de más a la izquierda.`,
    lee: (v, p) => `$${[...p.precios].sort((a, b) => a - b).join(' < ')}$`,
  });

  // 7 · En movimiento: el camión lleva el pedido a la casa que dice su carga (bandejas de cien, cajas de diez y sueltos).
  const CM = { x0: 24, w: 292, y: 176 };
  const cmX = (x, t) => CM.x0 + (x - t.lo) / (t.hi - t.lo) * CM.w;
  XG.suelta('camion-pedido', {
    guia: [['drag', 'Arrastra el camión por la calle hasta la casa del pedido y suéltalo: sale a entregar.', { tile: '▶', slot: 'casa' }]],
    pie: 'Lleva el camión a la casa del pedido.', alto: 232, ms: 1500,
    asa: t => ({ min: t.lo, max: t.hi, paso: 1, ini: t.lo, cara: XG.asa.h, en: x => [cmX(x, t), CM.y], de: px => t.lo + (px - CM.x0) / CM.w * (t.hi - t.lo) }),
    meta: t => t.c * 100 + t.d * 10 + t.u,
    dib(t, x, K, p, f) {
      let s = K.t(20, 20, 'la carga', 's tm', 'start');
      s += pila(K, 'p', t.c, 20, 30, 90, 50) + pila(K, 'b', t.d, 116, 30, 110, 70) + pila(K, 'c', t.u, 236, 30, 90, 70);
      s += K.t(64, 118, `${t.c} de cien`, 's') + K.t(170, 118, `${t.d} de diez`, 's') + K.t(280, 118, `${t.u} sueltos`, 's');
      s += K.l(CM.x0, CM.y, CM.x0 + CM.w, CM.y, 'lm gr');
      for (let n = t.lo; n <= t.hi; n++) s += K.l(cmX(n, t), CM.y, cmX(n, t), CM.y + (n % 10 ? 4 : 9), 'lm');
      for (let n = Math.ceil(t.lo / 10) * 10; n <= t.hi; n += 10) s += K.t(cmX(n, t), CM.y + 24, n, 's tm');
      const pos = f ? t.lo + (x - t.lo) * Math.min(1, f * 1.1) : x, X = cmX(pos, t);
      s += K.r(X - 16, CM.y - 32, 24, 16, 'fA', 3) + K.r(X + 8, CM.y - 27, 10, 11, 'fA', 2) + K.c(X - 8, CM.y - 14, 4, 'fk') + K.c(X + 10, CM.y - 14, 4, 'fk');
      if (f >= 1) { const ok = x === t.c * 100 + t.d * 10 + t.u, hx = cmX(x, t); s += K.p([[hx - 12, CM.y - 44], [hx, CM.y - 58], [hx + 12, CM.y - 44]], ok ? 'bien' : 'mal') + K.t(hx, CM.y + 40, `casa ${x}`, ok ? 's to' : 's tf'); }
      return s;
    },
    falla: (t, x) => `${x > t.c * 100 + t.d * 10 + t.u ? 'Te pasaste' : 'Te quedaste corto'}: suma lo que aporta cada empaque; cada caja vale diez.`,
    cuenta: t => `$${t.c} \\cdot 100 + ${t.d} \\cdot 10 + ${t.u} = ${t.c * 100 + t.d * 10 + t.u}$`,
  });

  // ================================================================================================ 2 · operar por partes
  // 8 · La tijera (corta para poder contar): el rectángulo de baldosas se parte en dos; la calculadora del taller solo sabe las
  // tablas (hasta 9) y multiplicar por decenas justas. Se logra si los dos pedazos se pueden contar.
  const TP = { x0: 20, w: 300, y0: 70, ch: 10 };
  const facil = w => w >= 1 && (w <= 9 || w % 10 === 0);
  ensayo('tijera-por-partes', {
    guia: [['drag', 'Corre la tijera por el borde de arriba y toca ▶: el rectángulo se parte en dos.', { tile: '✂', slot: 'corte' }]],
    pie: 'Mueve la tijera y corta el rectángulo.', alto: () => 250, ms: 2200, intentos: 3,
    lanza: () => [316, 226],
    ini: () => ({ c: 1 }),
    asas: p => [{ k: 'c', min: 1, max: p.cols - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TP.x0 + v.c * TP.w / p.cols, 48], de: x => (x - TP.x0) / (TP.w / p.cols) }],
    logra: (v, p) => facil(v.c) && facil(p.cols - v.c),
    resultado: (v, p) => { const a = v.c, b = p.cols - v.c; return facil(a) && facil(b) ? `${p.filas} · ${a} y ${p.filas} · ${b} salen de tablas: ${p.filas * p.cols} baldosas.` : `El pedazo de ${facil(a) ? b : a} columnas no sale de ninguna tabla fácil.`; },
    sol: p => ({ c: p.cols - p.cols % 10 }),
    texto: p => `${p.cols - p.cols % 10} + ${p.cols % 10}`,
    aviso: () => 'Parte el ancho en decenas justas y lo que sobra: así cada pedazo sale de una tabla.',
    bien: (v, p) => { const D = p.cols - p.cols % 10, U = p.cols % 10; return `${p.cols} = ${D} + ${U}: ${p.filas} · ${D} = ${p.filas * D} y ${p.filas} · ${U} = ${p.filas * U}; juntos, ${p.filas * p.cols}.`; },
    lee: (v, p) => { const D = p.cols - p.cols % 10, U = p.cols % 10; return `$${p.filas} \\cdot ${p.cols} = ${p.filas} \\cdot ${D} + ${p.filas} \\cdot ${U} = ${p.filas * p.cols}$`; },
    dib(v, K, p, t, mem) {
      const cw = TP.w / p.cols, H = p.filas * TP.ch, c = R(v.c), sep = t > 0 ? 14 * Math.min(1, t / 0.35) : 0;
      let s = '';
      for (let i = 0; i <= p.cols; i += 5) s += K.l(TP.x0 + i * cw, 62, TP.x0 + i * cw, i % 10 ? 65 : 67, 'lm');
      [[0, c, 0], [c, p.cols, sep]].forEach(([a, b, dx]) => {
        const x = TP.x0 + a * cw + dx, w = (b - a) * cw;
        s += K.r(x, TP.y0, w, H, 'fg', 2);
        for (let i = 1; i < b - a; i++) s += K.l(x + i * cw, TP.y0, x + i * cw, TP.y0 + H, 'lr');
        for (let j = 1; j < p.filas; j++) s += K.l(x, TP.y0 + j * TP.ch, x + w, TP.y0 + j * TP.ch, 'lr');
        if (t > 0.4) { const n = b - a, ok = facil(n); s += K.f((t - 0.4) / 0.3, K.t(Math.min(300, Math.max(40, x + w / 2)), TP.y0 + H + 18 + (a ? 16 : 0), `${p.filas} · ${n} = ${ok ? p.filas * n : '?'}`, ok ? 's to' : 's tf')); }
      });
      if (t >= 1 && facil(c) && facil(p.cols - c)) s += K.t(170, TP.y0 + H + 62, `${p.filas * c} + ${p.filas * (p.cols - c)} = ${p.filas * p.cols}`, 'b ta');
      mem.rastros.forEach(r => { s += K.l(TP.x0 + r.v.c * cw, TP.y0 - 6, TP.x0 + r.v.c * cw, TP.y0 + H + 6, 'lm d rastro'); });
      if (!t) s += K.l(TP.x0 + c * cw, TP.y0 - 6, TP.x0 + c * cw, TP.y0 + H + 6, 'la d');
      s += K.t(TP.x0, 24, `${p.filas} filas de ${p.cols} baldosas`, 's tm', 'start');
      return s + K.t(14, 226, 'La calculadora sabe las tablas hasta el 9', 's tm', 'start') + K.t(14, 242, 'y multiplicar por decenas justas.', 's tm', 'start');
    },
  });

  // 9 · La sumadora de engranes (repara la máquina): la palanca entre dos columnas dice cuánto se lleva. La máquina escribe
  // cada cifra con lo que le llega; si una palanca miente, la cifra de al lado sale mal.
  const SG = { x: [76, 140, 204, 268], pal: [108, 172, 236], y0: 226, h: 26, gy: 136 };
  const suma = (v, p) => { const ks = [R(v.k3), R(v.k2), R(v.k1), 0]; let r = 0; for (let i = 0; i < 4; i++) { const s = cif(p.a, i) + cif(p.b, i) + ks[3 - i]; r += (i === 3 ? s : s % 10) * 10 ** i; } return r; };
  const lleva = p => { const k = []; let c = 0; for (let i = 0; i < 3; i++) { c = Math.floor((cif(p.a, i) + cif(p.b, i) + c) / 10); k.push(c); } return { k1: k[0], k2: k[1], k3: k[2] }; };
  ensayo('sumadora-engranes', {
    guia: [['drag', 'Pon cada palanca en lo que se lleva entre dos columnas y toca ▶ para sumar.', { tile: '1', slot: 'lleva' }]],
    pie: 'Ajusta las palancas de lo que se lleva y pon a sumar la máquina.', alto: () => 262, ms: 2600, intentos: 3,
    lanza: () => [316, 238],
    ini: () => ({ k1: 0, k2: 0, k3: 0 }),
    asas: () => ['k3', 'k2', 'k1'].map((k, i) => ({ k, min: 0, max: 2, paso: 1, cara: XG.asa.v, r: 11, en: v => [SG.pal[i], SG.y0 - v[k] * SG.h], de: (x, y) => (SG.y0 - y) / SG.h })),
    logra: (v, p) => suma(v, p) === p.a + p.b,
    resultado: (v, p) => `La sumadora escribió ${mil(suma(v, p))}${suma(v, p) === p.a + p.b ? '.' : '; alguna palanca no lleva lo que debe.'}`,
    sol: p => lleva(p), texto: p => { const k = lleva(p); return `lleva ${k.k1}, ${k.k2} y ${k.k3}: ${mil(p.a + p.b)}`; },
    aviso: () => 'Lo que se lleva sale de la columna de la derecha, y solo si allí la suma pasa de 9.',
    bien: (v, p) => { let c = 0; const t = []; for (let i = 0; i < 3; i++) { const s = cif(p.a, i) + cif(p.b, i) + c; t.push(`${s}${s > 9 ? ', lleva 1' : ', no lleva'}`); c = Math.floor(s / 10); } return `De derecha a izquierda: ${t.join('; ')}. Total: ${mil(p.a + p.b)}.`; },
    lee: (v, p) => `$${p.a} + ${p.b} = ${p.a + p.b}$`,
    dib(v, K, p, t, mem) {
      let s = K.t(32, 86, '+', 'B');
      SG.x.forEach((x, j) => { const i = 3 - j; s += K.t(x, 50, cif(p.a, i), 'B') + K.t(x, 88, cif(p.b, i), 'B') + K.c(x, SG.gy, 20, 'fc') + K.t(x, 20, ['UM', 'C', 'D', 'U'][j], 's tm'); });
      s += K.l(50, 100, 296, 100, 'la gr');
      SG.pal.forEach((x, i) => {
        s += K.l(x, SG.y0, x, SG.y0 - 2 * SG.h, 'lm') + K.t(x, SG.y0 + 20, 'lleva', 's tm');
        [0, 1, 2].forEach(q => { s += K.t(x + 15, SG.y0 - q * SG.h + 4, q, 's tm', 'start'); });
        mem.rastros.forEach(r => { s += K.c(x, SG.y0 - r.v[['k3', 'k2', 'k1'][i]] * SG.h, 5, 'fM rastro'); });
      });
      // La máquina escribe de derecha a izquierda; la canica de lo que se lleva cruza a la columna de al lado.
      const ks = [R(v.k3), R(v.k2), R(v.k1), 0], hecho = Math.floor(lim(t, 0, 1) * 4 + 1e-9);
      for (let i = 0; i < 4; i++) {
        const j = 3 - i, x = SG.x[j], gira = t > 0 ? (t * 720 + i * 30) % 360 : 0;
        s += `<g transform="rotate(${K.n(gira)} ${x} ${SG.gy})">${[0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * 16, sn = Math.sin(a * Math.PI / 180) * 16; return K.l(x + c, SG.gy + sn, x - c, SG.gy - sn, 'lr'); }).join('')}</g>`;
        if (t > 0 && i < hecho) { const sm = cif(p.a, i) + cif(p.b, i) + ks[j]; s += K.t(x, SG.gy + 7, i === 3 ? sm : sm % 10, 'b ta'); }
        if (t > 0 && t < 1 && i === hecho && i > 0 && ks[j] > 0) { const u = t * 4 - i; s += K.c(SG.x[j + 1] - (SG.x[j + 1] - x) * lim(u * 2, 0, 1), 112, 5, 'fG'); }
      }
      return s;
    },
  });

  // 10 · Romper para quitar (cadena): cuántas placas romper en barras y cuántas barras romper en cubos. Después la máquina quita
  // lo de abajo columna por columna. Se logra si alcanza en cada columna y no se rompe de más.
  const RB = { a: 150, w: 120, y1: 204, y2: 238 };
  const rompe = (v, p) => { const pl = R(v.pl), ba = R(v.ba); return [cif(p.a, 2) - pl, cif(p.a, 1) + 10 * pl - ba, cif(p.a, 0) + 10 * ba]; };
  const quita = p => [cif(p.b, 2), cif(p.b, 1), cif(p.b, 0)];
  const NOM = ['placas', 'barras', 'cubos'];
  const rompeOk = (v, p) => { const h = rompe(v, p), q = quita(p); return h.every((x, i) => x >= q[i] && x - q[i] <= 9); };
  ensayo('rompe-barras', {
    guia: [['drag', 'Decide con las palancas cuántas placas y cuántas barras romper; luego toca ▶.', { tile: '100', slot: '10' }]],
    pie: 'Decide qué romper y pon a correr la resta.', alto: () => 262, ms: 2600, intentos: 3,
    lanza: () => [316, 221],
    ini: () => ({ pl: 0, ba: 0 }),
    asas: p => [['pl', RB.y1, cif(p.a, 2)], ['ba', RB.y2, 10]].map(([k, y, mx]) => { const r = enRiel(RB.a, RB.w, 0, mx); return { k, min: 0, max: mx, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [r.en(v[k]), y], de: x => r.de(x), limita: v => v.ba <= cif(p.a, 1) + 10 * v.pl }; }),
    logra: (v, p) => rompeOk(v, p),
    resultado: (v, p) => { const h = rompe(v, p), q = quita(p), i = h.findIndex((x, k) => x < q[k]); if (i >= 0) return `En las ${NOM[i]} no alcanzó para quitar ${q[i]}.`; const j = h.findIndex((x, k) => x - q[k] > 9); return j >= 0 ? `Se pudo quitar, pero quedaron ${h[j] - q[j]} ${NOM[j]}: rompiste de más.` : `Quedaron ${h[0] - q[0]} placas, ${h[1] - q[1]} barras y ${h[2] - q[2]} cubos.`; },
    sol: p => { for (let pl = 0; pl <= cif(p.a, 2); pl++) for (let ba = 0; ba <= Math.min(10, cif(p.a, 1) + 10 * pl); ba++) if (rompeOk({ pl, ba }, p)) return { pl, ba }; return { pl: 0, ba: 0 }; },
    texto: p => `${mil(p.a)} − ${mil(p.b)} = ${mil(p.a - p.b)}`,
    aviso: () => 'Rompe solo lo necesario: una placa da diez barras, y una de esas barras da diez cubos.',
    bien: (v, p) => `Una placa se vuelve diez barras y una barra, diez cubos; así alcanza en cada columna: ${mil(p.a)} − ${mil(p.b)} = ${mil(p.a - p.b)}.`,
    lee: (v, p) => `$${p.a} - ${p.b} = ${p.a - p.b}$`,
    dib(v, K, p, t, mem) {
      const h = rompe(v, p), q = quita(p), a0 = [cif(p.a, 2), cif(p.a, 1), cif(p.a, 0)];
      const u1 = lim(t / 0.4, 0, 1), u2 = lim((t - 0.45) / 0.55, 0, 1);
      const n = t <= 0 ? a0 : t < 0.45 ? a0.map((x, i) => R(x + (h[i] - x) * u1)) : h.map((x, i) => (x >= q[i] ? R(x - q[i] * u2) : x));
      const marca = t >= 1 ? h.map((x, i) => (x < q[i] || x - q[i] > 9 ? 'mal' : 'bien')) : [];
      let s = cajas(K, n, 30, 120, marca);
      q.forEach((x, i) => { s += K.t(66 + i * 104, 166, `quitar ${x}`, 's tf'); });
      s += K.t(170, 186, `${mil(p.a)} − ${mil(p.b)}`, 'b ta');
      s += riel(K, RB.y1, RB.a, RB.w, 0, cif(p.a, 2), 'romper placas', `${R(v.pl)}`, mem.rastros, 'pl');
      s += riel(K, RB.y2, RB.a, RB.w, 0, 10, 'romper barras', `${R(v.ba)}`, mem.rastros, 'ba');
      return s;
    },
  });

  // 11 · El banquete (construye con condiciones): mesas iguales, todas llenas, con un mínimo y un máximo de sillas por mesa y
  // un salón con lugar para pocas mesas. La cuenta de puestos sale al comprobar.
  const BQ = { a: 150, w: 130, y1: 200, y2: 234, sx: [52, 111, 170, 229, 288], sy: [52, 112] };
  const banq = p => { for (let s = p.smax; s >= p.smin; s--) if (p.invitados % s === 0 && p.invitados / s <= p.mmax) return { s, m: p.invitados / s }; return { s: 1, m: 1 }; };
  XG.tacto('mesa-banquete', {
    guia: [['drag', 'Mueve las dos palancas: sillas por mesa y número de mesas.', { tile: '●', slot: 'mesa' }]],
    pie: 'Arma las mesas con las dos palancas.', alto: () => 250,
    ini: () => ({ s: 1, m: 1 }),
    asas: p => [['s', BQ.y1, p.smaxR], ['m', BQ.y2, p.mmaxR]].map(([k, y, mx]) => { const r = enRiel(BQ.a, BQ.w, 1, mx); return { k, min: 1, max: mx, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [r.en(v[k]), y], de: x => r.de(x) }; }),
    ok: (v, p) => v.s * v.m === p.invitados && v.s >= p.smin && v.s <= p.smax && v.m <= p.mmax,
    sol: p => banq(p), texto: p => `${banq(p).m} mesas de ${banq(p).s}`,
    vivo: v => { const m = R(v.m), s = R(v.s); return `${m} ${m === 1 ? "mesa" : "mesas"} de ${s} ${s === 1 ? "silla" : "sillas"}`; },
    dib(v, K, p, f) {
      const s = R(v.s), m = R(v.m), tot = s * m;
      let h = K.r(18, 20, 304, 128, 'fc', 10);
      h += f ? K.t(24, 14, `${tot} puestos para ${p.invitados} invitados`, tot === p.invitados ? 's to' : 's tf', 'start') : K.t(24, 14, `el salón: lugar para ${p.mmax} mesas`, 's tm', 'start');
      const mesa = (x, y, r, fuera) => {
        let q = K.c(x, y, r, fuera ? 'mal' : 'fg');
        for (let k = 0; k < s; k++) { const a = 2 * Math.PI * k / s - Math.PI / 2; q += K.c(x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), 3.4, 'fA'); }
        return q;
      };
      for (let i = 0; i < Math.min(m, p.mmax); i++) h += mesa(BQ.sx[i % 5], BQ.sy[Math.floor(i / 5)], 13, false);
      for (let i = p.mmax; i < m; i++) h += mesa(28 + (i - p.mmax) * 26, 168, 7, true);
      if (m > p.mmax) h += K.t(326, 172, 'en el pasillo', 's tf', 'end');
      return h + riel(K, BQ.y1, BQ.a, BQ.w, 1, p.smaxR, 'sillas por mesa', `${s}`, [], 's') + riel(K, BQ.y2, BQ.a, BQ.w, 1, p.mmaxR, 'mesas', `${m}`, [], 'm');
    },
    aviso: (v, p) => (v.s * v.m !== p.invitados ? `${v.m} mesas de ${v.s} son ${v.s * v.m} puestos: con ${p.invitados} invitados no quedan todas llenas.` : v.s < p.smin || v.s > p.smax ? `Cada mesa debe tener entre ${p.smin} y ${p.smax} sillas.` : `Así son ${v.m} mesas, y el salón solo tiene lugar para ${p.mmax}.`),
    bien: (v, p) => `${p.invitados} = ${v.m} · ${v.s}: todas llenas, con las sillas permitidas, y caben en el salón.`,
    lee: (v, p) => `$${v.m} \\cdot ${v.s} = ${p.invitados}$`,
  });

  // 12 · Repartir billetes (cadena con canje): se arma lo de la primera persona (billetes de diez y de uno) y las demás copian.
  // El repartidor da primero los de diez; lo que sobra de diez se cambia por billetes de uno y sigue repartiendo.
  const RP = { y0: 150, h: 7, xa: 44, xb: 92, gente: [68, 168, 268] };
  const reparto = (v, p) => {
    const a = R(v.a), b = R(v.b), P = p.personas;
    if (a * P > p.diez) return { jam: 'diez', a, b };
    const sobran10 = p.diez - a * P, unos = p.uno + 10 * sobran10;
    if (b * P > unos) return { jam: 'uno', a, b, sobran10, unos };
    return { a, b, sobran10, unos, resto: unos - b * P, per: 10 * a + b };
  };
  const repSol = p => { const per = Math.floor((10 * p.diez + p.uno) / p.personas), a = Math.min(Math.floor(per / 10), Math.floor(p.diez / p.personas)); return { a, b: per - 10 * a }; };
  ensayo('reparte-billetes', {
    guia: [['drag', 'Arma lo de la primera persona con las dos pilas; las demás copian. Toca ▶ para repartir.', { tile: '10', slot: '1' }]],
    pie: 'Arma lo de la primera persona y reparte.', alto: () => 262, ms: 2600, intentos: 3,
    lanza: () => [316, 236],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', RP.xa, Math.ceil(p.diez / p.personas) + 1], ['b', RP.xb, 12]].map(([k, x, mx]) => ({ k, min: 0, max: mx, paso: 1, cara: XG.asa.v, r: 11, en: v => [x, RP.y0 - v[k] * RP.h], de: (px, py) => (RP.y0 - py) / RP.h })),
    logra: (v, p) => { const r = reparto(v, p); return !r.jam && r.resto < p.personas; },
    resultado: (v, p) => { const r = reparto(v, p); return r.jam === 'diez' ? `No alcanzan los billetes de 10 para darle ${r.a} a cada uno.` : r.jam === 'uno' ? `Después del cambio no alcanzan los de 1 para darle ${r.b} a cada uno.` : r.resto >= p.personas ? `A cada uno le tocaron ${r.per} mil y sobraron ${r.resto}: alcanzaba para otra vuelta.` : `A cada uno le tocaron ${r.per} mil y sobraron ${r.resto}.`; },
    sol: p => repSol(p),
    texto: p => `${Math.floor((10 * p.diez + p.uno) / p.personas)} mil a cada uno`,
    aviso: () => 'Lo que sobre de los billetes de diez se cambia por billetes de uno antes de seguir repartiendo.',
    bien: (v, p) => { const tot = 10 * p.diez + p.uno, { a, b } = repSol(p), s = p.diez - a * p.personas; return `${p.diez} de diez: ${a} a cada uno y sobran ${s}, que se cambian por ${10 * s} de uno; con los ${p.uno} son ${10 * s + p.uno}: ${b} a cada uno. ${tot} ÷ ${p.personas} = ${10 * a + b}.`; },
    lee: (v, p) => `$${10 * p.diez + p.uno} \\div ${p.personas} = ${Math.floor((10 * p.diez + p.uno) / p.personas)}$`,
    dib(v, K, p, t, mem) {
      const bill = (x, y, cls) => K.r(x - 15, y - 6, 30, 12, cls, 2);
      let s = K.t(250, 18, 'el montón', 's tm');
      const r = reparto(v, p), u1 = lim(t / 0.35, 0, 1), u3 = lim((t - 0.55) / 0.45, 0, 1), sigue = t > 0 && !r.jam;
      const quedan10 = sigue ? p.diez - Math.round(r.a * p.personas * u1) : p.diez;
      for (let i = 0; i < (sigue && t >= 0.55 ? 0 : quedan10); i++) s += bill(214 + (i % 3) * 34, 34 + Math.floor(i / 3) * 14, 'fa') + K.t(214 + (i % 3) * 34, 38 + Math.floor(i / 3) * 14, '10', 's');
      const unos = sigue && t >= 0.55 ? r.unos - Math.round(r.b * p.personas * u3) : p.uno;
      for (let i = 0; i < Math.min(unos, 32); i++) s += K.r(206 + (i % 8) * 15, 92 + Math.floor(i / 8) * 9, 12, 7, 'fg', 1);
      if (sigue && t >= 0.35 && t < 0.55) s += K.t(250, 136, `${r.sobran10} de diez → ${10 * r.sobran10} de uno`, 's tg');
      RP.gente.forEach((x, k) => {
        s += K.c(x, 188, 10, 'fc') + K.r(x - 13, 200, 26, 30, 'fc', 8);
        if (t > 0) { const da = r.jam === 'diez' ? 0 : Math.round(r.a * u1), db = r.jam ? 0 : Math.round(r.b * u3); for (let i = 0; i < da; i++) s += K.r(x - 22, 172 - i * 5, 16, 4, 'fa', 1); for (let i = 0; i < db; i++) s += K.r(x + 6, 172 - i * 5, 14, 4, 'fg', 1); }
      });
      if (!t) {
        for (let i = 0; i < R(v.a); i++) s += bill(RP.xa, RP.y0 - i * RP.h + 6, 'fa');
        for (let i = 0; i < R(v.b); i++) s += K.r(RP.xb - 12, RP.y0 - i * RP.h + 2, 24, 6, 'fg', 1);
        s += K.t(RP.xa, RP.y0 + 22, 'de 10', 's tm') + K.t(RP.xb, RP.y0 + 22, 'de 1', 's tm');
        mem.rastros.forEach(q => { s += K.l(RP.xa - 18, RP.y0 - q.v.a * RP.h, RP.xa + 18, RP.y0 - q.v.a * RP.h, 'lm rastro') + K.l(RP.xb - 16, RP.y0 - q.v.b * RP.h, RP.xb + 16, RP.y0 - q.v.b * RP.h, 'lm rastro'); });
      }
      if (t >= 1) s += K.t(18, 252, r.jam ? 'no alcanzó' : `a cada uno ${r.per} · sobran ${r.resto}`, r.jam || r.resto >= p.personas ? 's tf' : 's to', 'start');
      return s;
    },
  });

  // 13 · ¿Cuánto alcanza? (cadena): una compra con un valor fijo y cuadernos de un mismo precio. Se pone en el mostrador lo más
  // que alcanza con la plata; la caja cobra al comprobar.
  const AP = { x: 230, y0: 206, h: 8 };
  XG.tacto('alcanza-plata', {
    guia: [['drag', 'Sube o baja la pila de cuadernos del mostrador.', { tile: '▤', slot: 'pila' }]],
    pie: 'Pon en el mostrador los cuadernos.', alto: () => 232,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, cara: XG.asa.v, r: 12, en: v => [AP.x, AP.y0 - v.n * AP.h], de: (x, y) => (AP.y0 - y) / AP.h }],
    ok: (v, p) => v.n === Math.floor((p.plata - p.fijo) / p.precio),
    sol: p => ({ n: Math.floor((p.plata - p.fijo) / p.precio) }), texto: p => `${Math.floor((p.plata - p.fijo) / p.precio)} cuadernos`,
    vivo: v => `${R(v.n)} cuadernos en el mostrador`,
    dib(v, K, p, f) {
      const n = R(v.n);
      let s = K.t(64, 26, 'la billetera', 's tm');
      for (let i = 0; i < p.plata / 20; i++) s += K.r(14 + (i % 2) * 50, 34 + Math.floor(i / 2) * 26, 46, 22, 'fo', 3) + K.t(37 + (i % 2) * 50, 49 + Math.floor(i / 2) * 26, '20 mil', 's');
      s += K.r(14, 216, 312, 8, 'fz', 2);
      s += K.r(120, 150, 52, 56, 'fa', 10) + K.l(132, 150, 146, 132, 'la') + K.l(160, 150, 146, 132, 'la') + K.t(146, 184, `${p.fijo} mil`, 's');
      for (let i = 0; i < n; i++) s += K.r(AP.x - 26, AP.y0 - (i + 1) * AP.h + 1, 52, AP.h - 1, i % 2 ? 'fg' : 'fc', 2);
      s += K.t(AP.x + 36, AP.y0 - 4, `${p.precio} mil c/u`, 's tm', 'start');
      const tot = p.fijo + n * p.precio, ok = tot <= p.plata && tot + p.precio > p.plata;
      return s + K.f(f, K.r(14, 104, 96, 40, ok ? 'bien' : 'mal', 6) + K.t(62, 121, `${tot} mil`, 's') + K.t(62, 137, tot > p.plata ? 'no alcanza' : `vuelto ${p.plata - tot}`, 's tm'));
    },
    aviso: (v, p) => (p.fijo + v.n * p.precio > p.plata ? `Con ${v.n} cuadernos la cuenta pasa de ${p.plata} mil.` : `Con ${v.n} cuadernos todavía alcanza para otro.`),
    bien: (v, p) => `Sin la mochila quedan ${p.plata - p.fijo}; caben ${v.n} cuadernos de ${p.precio} (${v.n * p.precio}) y sobran ${p.plata - p.fijo - v.n * p.precio}.`,
    lee: (v, p) => `$${p.fijo} + ${v.n} \\cdot ${p.precio} = ${p.fijo + v.n * p.precio} \\le ${p.plata}$`,
  });

  // 14 · En movimiento: la tolva suelta las piezas en cajas; se ponen en la banda las cajas que pide cada pregunta.
  const TV = { x0: 34, gap: 22, y: 150 };
  XG.suelta('tolva-panes', {
    guia: [['drag', 'Corre la compuerta para poner las cajas en la banda y suéltala: la tolva las llena.', { tile: '▢', slot: 'banda' }]],
    pie: 'Pon las cajas en la banda y suelta.', alto: 224, ms: 1700,
    asa: () => ({ min: 1, max: 12, paso: 1, ini: 1, cara: XG.asa.h, en: x => [TV.x0 + x * TV.gap, TV.y + 30], de: px => (px - TV.x0) / TV.gap }),
    meta: t => (t.modo === 'todas' ? Math.ceil(t.n / t.k) : Math.floor(t.n / t.k)),
    dib(t, x, K, p, f) {
      let s = K.p([[20, 18], [100, 18], [74, 70], [46, 70]], 'fc') + K.t(60, 40, `${t.n}`, 'b') + K.t(60, 58, t.uno, 's tm');
      s += K.t(326, 30, `de a ${t.k} por ${t.caja}`, 's tm', 'end');
      s += K.l(14, TV.y + 14, 326, TV.y + 14, 'lm gr');
      const dentro = f ? Math.min(t.n, R(t.n * Math.min(1, f * 1.1))) : 0;
      for (let i = 0; i < x; i++) {
        const bx = TV.x0 + (i + 1) * TV.gap - 20, en = Math.max(0, Math.min(t.k, dentro - i * t.k));
        const marca = f >= 1 ? (t.modo === 'todas' ? (en ? 'fc' : 'mal') : en === t.k ? 'bien' : 'mal') : 'fc';
        s += K.r(bx, TV.y - 20, 18, 34, marca, 3) + K.r(bx + 2, TV.y + 12 - 32 * en / t.k, 14, 32 * en / t.k, 'fg sn', 1);
      }
      const fuera = Math.max(0, dentro - x * t.k);
      if (f > 0 && f < 1) s += K.l(60, 72, 60, TV.y - 24, 'la d');
      if (fuera) s += K.t(326, TV.y - 30, `${fuera} sin caja`, 's tf', 'end');
      return s;
    },
    falla: (t, x) => (t.modo === 'todas' ? (x * t.k < t.n ? `Con ${x} ${t.caja}s no caben todas.` : `Con ${x} ${t.caja}s sobra al menos una vacía.`) : x > Math.floor(t.n / t.k) ? `Con ${x} ${t.caja}s alguna queda sin llenar.` : `Con ${x} ${t.caja}s sobran para llenar otra.`),
    cuenta: t => (t.modo === 'todas' ? `$${t.k} \\cdot ${Math.ceil(t.n / t.k)} = ${t.k * Math.ceil(t.n / t.k)} \\ge ${t.n}$` : `$${t.n} = ${t.k} \\cdot ${Math.floor(t.n / t.k)} + ${t.n % t.k}$`),
  });

  // ================================================================================================ 3 · múltiplos y primos
  // 15 · Los engranajes (predice y mira): dos ruedas engranadas con una marca cada una en el punto de contacto. Se decide
  // cuántos dientes avanzan; se logra si las marcas vuelven a encontrarse por primera vez.
  const EG = { a: 120, w: 140, y: 214, cA: [92, 104], esc: 3 };
  const rueda = (K, cx, cy, n, r, giro, cls) => {
    let s = K.c(cx, cy, r, cls);
    for (let k = 0; k < n; k++) { const a = (giro + k * 360 / n) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); s += K.p([[cx + (r - 1) * c - 3 * sn, cy + (r - 1) * sn + 3 * c], [cx + (r + 6) * c - 2 * sn, cy + (r + 6) * sn + 2 * c], [cx + (r + 6) * c + 2 * sn, cy + (r + 6) * sn - 2 * c], [cx + (r - 1) * c + 3 * sn, cy + (r - 1) * sn - 3 * c]], cls); }
    return s + K.c(cx, cy, 4, 'fk');
  };
  ensayo('engranajes-coinciden', {
    guia: [['drag', 'Decide en el riel cuántos dientes avanzan las ruedas y toca ▶ para girarlas.', { tile: '⚙', slot: 'dientes' }]],
    pie: 'Decide cuántos dientes avanzan y gira las ruedas.', alto: () => 250, ms: 2800, intentos: 3,
    lanza: () => [316, 214],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [EG.a + (v.n - 1) / (p.max - 1) * EG.w, EG.y], de: x => 1 + (x - EG.a) / EG.w * (p.max - 1) }],
    logra: (v, p) => v.n === mcm(p.a, p.b),
    resultado: (v, p) => { const A = v.n % p.a === 0, B = v.n % p.b === 0; return A && B ? (v.n === mcm(p.a, p.b) ? `Las dos marcas se juntan otra vez a los ${v.n} dientes.` : 'Las marcas se juntaron, pero ya se habían juntado antes.') : A ? 'La rueda chica volvió a su marca; la grande no.' : B ? 'La rueda grande volvió a su marca; la chica no.' : 'Ninguna marca volvió al punto de contacto.'; },
    sol: p => ({ n: mcm(p.a, p.b) }), texto: p => `${mcm(p.a, p.b)} dientes`,
    aviso: () => 'Una marca vuelve cada vez que pasan todos sus dientes: busca el primer número que esté en las dos tablas.',
    bien: (v, p) => { const l = mcm(p.a, p.b); return `${l} es el primer múltiplo común de ${p.a} y ${p.b}: la chica da ${l / p.a} vueltas y la grande ${l / p.b}.`; },
    lee: (v, p) => `$\\text{mcm}(${p.a}, ${p.b}) = ${mcm(p.a, p.b)}$`,
    dib(v, K, p, t, mem) {
      const rA = p.a * EG.esc, rB = p.b * EG.esc, [ax, ay] = EG.cA, bx = ax + rA + rB + 6, n = t > 0 ? v.n * t : 0;
      const gA = -n * 360 / p.a, gB = 180 + n * 360 / p.b;
      let s = rueda(K, ax, ay, p.a, rA, gA, 'fc') + rueda(K, bx, ay, p.b, rB, gB, 'fc');
      const mA = [ax + (rA - 9) * Math.cos(gA * Math.PI / 180), ay + (rA - 9) * Math.sin(gA * Math.PI / 180)], mB = [bx + (rB - 9) * Math.cos(gB * Math.PI / 180), ay + (rB - 9) * Math.sin(gB * Math.PI / 180)];
      s += K.c(mA[0], mA[1], 5, 'fG') + K.c(mB[0], mB[1], 5, 'fF') + K.p([[ax + rA + 3, ay - rB - 2], [ax + rA - 3, ay - rB - 10], [ax + rA + 9, ay - rB - 10]], 'fk');
      s += K.t(ax, ay + rA + 26, `${p.a} dientes`, 's tm') + K.t(bx, Math.min(194, ay + rB + 22), `${p.b} dientes`, 's tm');
      s += riel(K, EG.y, EG.a, EG.w, 1, p.max, 'dientes', null, [], 'n');
      mem.rastros.forEach(r => { s += K.c(EG.a + (r.v.n - 1) / (p.max - 1) * EG.w, EG.y, 5, 'fM rastro'); });
      s += K.t(EG.a + (v.n - 1) / (p.max - 1) * EG.w, EG.y + 28, `${R(v.n)}`, 's ta');
      if (t >= 1) s += K.t(326, 22, `${Math.floor(v.n / p.a)} y ${Math.floor(v.n / p.b)} vueltas`, 's tg', 'end');
      return s;
    },
  });

  // 16 · El tamiz de primos: se escoge hasta qué tamiz se instala (2, 3, 5, 7…). Cada tamiz tacha los múltiplos de su primo.
  // Se logra si al final quedan solo primos usando los tamices justos (el siguiente ya no tacharía nada nuevo).
  const TZ = { x0: 14, y0: 22, cw: 30, ch: 24, rx: 316, ry0: 34, rh: 19 };
  const necesarios = p => p.tamices.filter(q => q * q <= p.hasta).length;
  const tachado = (n, ks) => ks.some(q => n !== q && n % q === 0);
  ensayo('tamiz-primos', {
    guia: [['drag', 'Sube o baja la palanca para instalar tamices y toca ▶: el tamiz se sacude.', { tile: '2', slot: '7' }]],
    pie: 'Instala los tamices y sacude.', alto: () => 250, ms: 2800, intentos: 3,
    lanza: () => [316, 228],
    ini: () => ({ k: 1 }),
    asas: p => [{ k: 'k', min: 1, max: p.tamices.length, paso: 1, cara: XG.asa.v, r: 11, inv: true, en: v => [TZ.rx, TZ.ry0 + (v.k - 1) * TZ.rh], de: (x, y) => 1 + (y - TZ.ry0) / TZ.rh }],
    logra: (v, p) => v.k === necesarios(p),
    resultado: (v, p) => { const ks = p.tamices.slice(0, v.k), cola = Array.from({ length: p.hasta - 1 }, (_, i) => i + 2).find(n => !primo(n) && !tachado(n, ks)); return cola ? `Se coló el ${cola}, que no es primo.` : v.k > necesarios(p) ? 'Quedaron solo primos, pero sobraban tamices: los de más no tacharon nada nuevo.' : 'Quedaron solo primos, con los tamices justos.'; },
    sol: p => ({ k: necesarios(p) }), texto: p => `hasta el tamiz del ${p.tamices[necesarios(p) - 1]}`,
    aviso: () => 'Un compuesto siempre tiene un divisor primo cuyo cuadrado no pasa del último número de la tabla.',
    bien: (v, p) => { const q = p.tamices[necesarios(p)]; return `Con ${p.tamices.slice(0, necesarios(p)).join(', ')} basta: el siguiente, ${q}, ya da ${q} · ${q} = ${q * q}, más que ${p.hasta}.`; },
    lee: (v, p) => { const u = p.tamices[necesarios(p) - 1], q = p.tamices[necesarios(p)]; return `$${u} \\cdot ${u} = ${u * u} \\le ${p.hasta} < ${q} \\cdot ${q}$`; },
    dib(v, K, p, t, mem) {
      const k = R(v.k), ks = p.tamices.slice(0, k), cuantos = t > 0 ? Math.min(k, Math.floor(t * k * 1.05 + 1e-9)) : 0, hechos = ks.slice(0, cuantos);
      let s = '';
      for (let n = 2; n <= p.hasta; n++) {
        const i = n - 2, x = TZ.x0 + (i % 7) * TZ.cw, y = TZ.y0 + Math.floor(i / 7) * TZ.ch, x2 = tachado(n, hechos);
        const cls = t >= 1 && !x2 && !primo(n) ? 'mal' : x2 ? 'fn' : 'fc';
        s += K.r(x, y, TZ.cw - 3, TZ.ch - 3, cls, 4) + K.t(x + (TZ.cw - 3) / 2, y + 15, n, x2 ? 's tm' : 's');
        if (x2) s += K.l(x + 4, y + TZ.ch - 7, x + TZ.cw - 7, y + 4, 'lf');
      }
      p.tamices.forEach((q, i) => { const y = TZ.ry0 + i * TZ.rh; s += K.r(238, y - 8, 62, 16, i < k ? 'fa' : 'fc', 4) + K.t(269, y + 4, `tamiz ${q}`, i < k ? 's' : 's tm'); });
      s += K.l(TZ.rx, TZ.ry0, TZ.rx, TZ.ry0 + (p.tamices.length - 1) * TZ.rh, 'lm');
      mem.rastros.forEach(r => { s += K.l(TZ.rx - 7, TZ.ry0 + (r.v.k - 1) * TZ.rh, TZ.rx + 7, TZ.ry0 + (r.v.k - 1) * TZ.rh, 'lm rastro'); });
      if (t > 0 && t < 1) s += K.t(112, 210, `sacude el tamiz del ${ks[Math.min(cuantos, k - 1)]}`, 's tg');
      return s;
    },
  });

  // 17 · El patio (construye con condiciones): con todas las baldosas, un patio rectangular que no sea cuadrado y que se le
  // parezca lo más posible. Solo se ve el marco: las baldosas se ponen al comprobar.
  const PB = { x0: 112, y0: 34, u: 16 };
  const patioOk = (w, p) => { w = R(w); if (w < 1 || p.n % w || w * w === p.n) return false; const dif = q => Math.abs(q - p.n / q), m = Math.min(...divs(p.n).filter(q => q * q !== p.n).map(dif)); return dif(w) === m; };
  XG.tacto('patio-rectangulos', {
    guia: [['drag', 'Corre el borde derecho del patio para escoger cuántas baldosas van en cada fila.', { tile: '▦', slot: 'borde' }]],
    pie: 'Escoge el ancho del patio.', alto: () => 236,
    ini: () => ({ w: 1 }),
    asas: p => [{ k: 'w', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PB.x0 + v.w * PB.u, PB.y0 - 12], de: x => (x - PB.x0) / PB.u }],
    ok: (v, p) => patioOk(v.w, p),
    sol: p => ({ w: divs(p.n).find(w => w <= p.max && patioOk(w, p)) }), texto: p => { const w = divs(p.n).find(q => patioOk(q, p)); return `${w} por ${p.n / w}`; },
    vivo: v => `Filas de ${R(v.w)} baldosas`,
    dib(v, K, p, f) {
      const w = R(v.w), filas = Math.ceil(p.n / w), vis = Math.min(filas, 11), H = vis * PB.u;
      let s = K.t(56, 90, `${p.n} baldosas`, 's tm');
      for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) s += K.p([[24 + i * 18, 150 - j * 8], [42 + i * 18, 150 - j * 8], [48 + i * 18, 144 - j * 8], [30 + i * 18, 144 - j * 8]], 'fg');
      s += K.l(PB.x0, PB.y0 - 12, PB.x0 + p.max * PB.u, PB.y0 - 12, 'lm');
      s += `<rect class="xf fn" x="${PB.x0}" y="${PB.y0}" width="${w * PB.u}" height="${H}" rx="2" style="stroke:var(--c-ink);stroke-width:2"/>`;
      if (filas > vis) s += K.t(PB.x0 + w * PB.u / 2 + 10, PB.y0 + H + 14, `… ${filas} filas`, 's tm', 'start');
      if (f) {
        let q = '';
        for (let i = 0; i < Math.min(p.n, vis * w); i++) { const fila = Math.floor(i / w), ult = fila === filas - 1 && p.n % w; q += K.r(PB.x0 + (i % w) * PB.u + 1, PB.y0 + fila * PB.u + 1, PB.u - 2, PB.u - 2, ult ? 'mal' : 'fg', 2); }
        s += K.f(f, q);
      }
      return s;
    },
    aviso: (v, p) => (p.n % v.w ? `Con filas de ${v.w} queda una fila incompleta: ${v.w} no divide a ${p.n}.` : v.w * v.w === p.n ? 'Así sale un cuadrado, y el patio no puede ser cuadrado.' : 'Sale completo, pero hay otro rectángulo más parecido a un cuadrado.'),
    bien: (v, p) => `${p.n} = ${v.w} · ${p.n / v.w}: es la pareja de divisores más cercana entre sí sin que el patio sea cuadrado.`,
    lee: (v, p) => `$${p.n} = ${v.w} \\cdot ${p.n / v.w}$`,
  });

  // 18 · Las tablas del carpintero (ensayo): se escoge el largo de la plantilla y la sierra corta las dos tablas. Se logra si no
  // sobra nada en ninguna y los trozos son lo más largos posible.
  const CT = { x0: 26, w: 280, ry: 166 };
  ensayo('corta-tablas', {
    guia: [['drag', 'Estira la plantilla hasta el largo del trozo y toca ▶: la sierra corta las dos tablas.', { tile: '▬', slot: 'largo' }]],
    pie: 'Escoge el largo de los trozos y corta.', alto: () => 240, ms: 2400, intentos: 3,
    lanza: () => [316, 214],
    ini: () => ({ L: 1 }),
    asas: p => { const s = CT.w / Math.max(p.a, p.b); return [{ k: 'L', min: 1, max: Math.min(p.a, p.b), paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CT.x0 + v.L * s, CT.ry], de: x => (x - CT.x0) / s }]; },
    logra: (v, p) => v.L === mcd(p.a, p.b),
    resultado: (v, p) => { const ra = p.a % v.L, rb = p.b % v.L; return ra || rb ? `Sobró un pedazo de ${ra || rb} cm en la tabla de ${ra ? p.a : p.b}.` : v.L === mcd(p.a, p.b) ? `Trozos de ${v.L} cm: ${p.a / v.L} y ${p.b / v.L}, sin sobrante.` : 'Sin sobrantes, pero los trozos pueden ser más largos.'; },
    sol: p => ({ L: mcd(p.a, p.b) }), texto: p => `${mcd(p.a, p.b)} cm`,
    aviso: () => 'El largo tiene que caber exacto en las dos tablas; entre los que caben, escoge el más largo.',
    bien: (v, p) => `${mcd(p.a, p.b)} divide a ${p.a} y a ${p.b}, y ninguno más largo lo hace: es el máximo común divisor.`,
    lee: (v, p) => `$\\text{MCD}(${p.a}, ${p.b}) = ${mcd(p.a, p.b)}$`,
    dib(v, K, p, t, mem) {
      const s0 = CT.w / Math.max(p.a, p.b), L = R(v.L);
      let s = '';
      [[p.a, 40], [p.b, 100]].forEach(([n, y]) => {
        s += K.t(CT.x0, y - 8, `tabla de ${n} cm`, 's tm', 'start') + K.r(CT.x0, y, n * s0, 22, 'fg', 3);
        for (let k = 1; k * 4 < n; k++) s += K.l(CT.x0 + k * 4 * s0, y + 5, CT.x0 + k * 4 * s0 + 6, y + 17, 'lr');
        if (t > 0) {
          const cortes = Math.floor(n / L), hechos = Math.min(cortes, Math.floor(cortes * Math.min(1, t * 1.1)));
          for (let k = 1; k <= hechos; k++) s += K.l(CT.x0 + k * L * s0, y - 4, CT.x0 + k * L * s0, y + 26, 'la');
          if (t >= 1 && n % L) s += K.r(CT.x0 + cortes * L * s0, y, (n % L) * s0, 22, 'mal', 2);
        }
      });
      s += K.r(CT.x0, CT.ry - 8, L * s0, 16, 'fa', 3) + K.t(CT.x0, CT.ry - 16, 'plantilla', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(CT.x0 + r.v.L * s0, CT.ry - 12, CT.x0 + r.v.L * s0, CT.ry + 12, 'lm rastro'); });
      return s + K.t(CT.x0 + L * s0 / 2, CT.ry + 30, `${L} cm`, 's ta');
    },
  });

  // 19 · El candado (dos condiciones): a la clave le faltan dos cifras; abre con el número más grande que se divide a la vez
  // entre los dos números del enunciado. El arco tiembla mientras está cerrado.
  const CN = { x: [80, 140, 200, 260], y0: 240, h: 6 };
  const clave = (v, p) => p.pre.map((c, i) => (c == null ? R(v[i === 1 ? 'a' : 'b']) : c));
  const numCn = (v, p) => Number(clave(v, p).join(''));
  const abre = (n, p) => p.div.every(d => n % d === 0);
  const mejorCn = p => { let b = null; for (let a = 0; a <= 9; a++) for (let c = 0; c <= 9; c++) { const n = numCn({ a, b: c }, p); if (abre(n, p) && (!b || n > numCn(b, p))) b = { a, b: c }; } return b; };
  XG.tacto('candado-divisible', {
    guia: [['drag', 'Sube o baja las dos ruedas del candado para armar la clave.', { tile: '9', slot: '?' }]],
    pie: 'Gira las dos ruedas del candado.', alto: () => 250, vive: true,
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [['a', 1], ['b', 3]].map(([k, i]) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, r: 11, en: v => [CN.x[i], CN.y0 - v[k] * CN.h], de: (x, y) => (CN.y0 - y) / CN.h })),
    ok: (v, p) => { const b = mejorCn(p); return v.a === b.a && v.b === b.b; },
    sol: p => mejorCn(p), texto: p => mil(numCn(mejorCn(p), p)),
    vivo: (v, p) => `Clave: ${clave(v, p).join(' ')}`,
    dib(v, K, p, f, mem) {
      const n = numCn(v, p), ok = abre(n, p) && numCn(mejorCn(p), p) === n, sube = f && ok ? -14 * f : 0, tiembla = f ? 0 : Math.sin((mem.reloj || 0) * 9) * 0.8;
      let s = `<g transform="translate(${K.n(tiembla)} ${K.n(sube)})"><path class="xl lm gr" d="M120 78 L120 50 A50 40 0 0 1 220 50 L220 78" style="stroke-width:9"/></g>`;
      s += K.r(40, 74, 260, 86, 'fz', 14);
      clave(v, p).forEach((c, i) => { s += K.r(CN.x[i] - 20, 94, 40, 46, p.pre[i] == null ? 'fc' : 'fg', 6) + K.t(CN.x[i], 126, c, 'B'); });
      [1, 3].forEach(i => { s += K.l(CN.x[i], CN.y0, CN.x[i], CN.y0 - 9 * CN.h, 'lm'); });
      s += K.t(170, 178, `abre con la mayor clave que se divide entre ${p.div.join(' y entre ')}`, 's tm');
      return s + K.f(f, K.t(326, 24, ok ? 'abrió' : 'no abre', ok ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => { const n = numCn(v, p), s = clave(v, p).reduce((a, b) => a + b, 0); if (p.div.includes(5) && n % 5) return 'Para dividirse entre 5 tiene que terminar en 0 o en 5.'; if (p.div.includes(9) && n % 9) return `Sus cifras suman ${s}: para dividirse entre 9, esa suma tiene que estar en la tabla del 9.`; return 'Esa clave cumple las dos, pero hay una mayor que también las cumple.'; },
    bien: (v, p) => { const n = numCn(mejorCn(p), p), s = String(n).split('').reduce((a, b) => a + Number(b), 0); return `${mil(n)} termina en ${n % 10} y sus cifras suman ${s}, que está en la tabla del 9; ninguna clave mayor cumple las dos.`; },
    lee: (v, p) => { const n = numCn(mejorCn(p), p); return `$${n} = 9 \\cdot ${n / 9} = 5 \\cdot ${n / 5}$`; },
  });

  // 20 · En movimiento: dos faros destellan cada cierto tiempo. Se lleva el cursor del tiempo al primer instante en que
  // destellan juntos y, al soltar, el tiempo corre.
  const FD = { x0: 26, u: 6, y: 186 };
  XG.suelta('faros-destellos', {
    guia: [['drag', 'Lleva el cursor del tiempo al primer destello juntos y suéltalo: el tiempo corre.', { tile: '|', slot: 's' }]],
    pie: 'Lleva el cursor del tiempo y suéltalo.', alto: 224, ms: 2000,
    asa: () => ({ min: 1, max: 48, paso: 1, ini: 1, cara: XG.asa.h, en: x => [FD.x0 + x * FD.u, FD.y + 18], de: px => (px - FD.x0) / FD.u }),
    meta: t => mcm(t.a, t.b),
    dib(t, x, K, p, f) {
      let s = '';
      [[t.a, 96, 'fG'], [t.b, 140, 'fF']].forEach(([c, y, cls]) => {
        s += K.r(10, y - 30, 12, 30, 'fc', 2) + K.p([[8, y - 30], [24, y - 30], [16, y - 40]], cls) + K.t(326, y - 10, `cada ${c} s`, 's tm', 'end');
        s += K.l(FD.x0, y, FD.x0 + 48 * FD.u, y, 'ls');
        const hasta = f ? x * Math.min(1, f * 1.08) : 0;
        for (let k = c; k <= hasta + 1e-9; k += c) s += K.c(FD.x0 + k * FD.u, y, 5, cls);
      });
      s += K.l(FD.x0, FD.y, FD.x0 + 48 * FD.u, FD.y, 'lm');
      for (let k = 0; k <= 48; k++) s += K.l(FD.x0 + k * FD.u, FD.y, FD.x0 + k * FD.u, FD.y + (k % 4 ? 3 : 6), 'lm');
      for (let k = 0; k <= 48; k += 8) s += K.t(FD.x0 + k * FD.u, FD.y - 6, k, 's tm');
      s += K.l(FD.x0 + x * FD.u, 60, FD.x0 + x * FD.u, FD.y, 'la d');
      if (f >= 1 && x % t.a === 0 && x % t.b === 0) s += `<circle class="xf fn" cx="${K.n(FD.x0 + x * FD.u)}" cy="118" r="30" style="stroke:var(--gold);stroke-width:2"/>`;
      return s + K.t(326, 24, 'segundos', 's tm', 'end');
    },
    falla: (t, x) => (x % t.a === 0 && x % t.b === 0 ? `En ${x} sí destellan juntos, pero antes ya lo habían hecho.` : `En ${x} no destellan los dos a la vez.`),
    cuenta: t => `$\\text{mcm}(${t.a}, ${t.b}) = ${mcm(t.a, t.b)}$`,
  });

  // 21 · El número de los muchos rectángulos: entre dos números, el que se puede armar en rectángulo de más maneras (el que
  // tiene más divisores). Se ve el montón de fichas, que se mueve; los rectángulos salen al comprobar.
  const NR = { x0: 30, w: 280, y: 206 };
  const mejorNr = p => { let b = p.lo; for (let n = p.lo; n <= p.hi; n++) if (divs(n).length > divs(b).length) b = n; return b; };
  XG.tacto('numero-mas-rectangulos', {
    guia: [['drag', 'Corre el número por el riel: el montón de fichas cambia.', { tile: '●', slot: 'n' }]],
    pie: 'Escoge el número con el riel.', alto: () => 236, vive: true,
    ini: p => ({ n: p.lo }),
    asas: p => [{ k: 'n', min: p.lo, max: p.hi, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [NR.x0 + (v.n - p.lo) / (p.hi - p.lo) * NR.w, NR.y], de: x => p.lo + (x - NR.x0) / NR.w * (p.hi - p.lo) }],
    ok: (v, p) => v.n === mejorNr(p),
    sol: p => ({ n: mejorNr(p) }), texto: p => `${mejorNr(p)}, con ${divs(mejorNr(p)).length} anchos`,
    vivo: v => `Montón de ${R(v.n)} fichas`,
    dib(v, K, p, f, mem) {
      const n = R(v.n), ola = f ? 0 : (mem.reloj || 0);
      let s = '';
      if (!f) for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 7 * Math.sqrt(i + 1); s += K.r(170 + r * Math.cos(a) - 5, 100 + r * Math.sin(a) * 0.62 - 5 + Math.sin(ola * 2 + i) * 0.8, 10, 10, i % 3 ? 'fg' : 'fa', 2); }
      else {
        const ds = divs(n).filter(d => d * d <= n), u = Math.min(5, 140 / n);
        let x = 16;
        ds.forEach(d => { const w = Math.max(d * u, 3), h = Math.max(n / d * u, 3); s += K.f(f, K.r(x, 30, w, h, 'fa', 2) + K.t(x + w / 2, 30 + h + 14, `${d}·${n / d}`, 's')); x += w + 22; });
        s += K.f(f, K.t(326, 18, `${divs(n).length} anchos distintos`, 's ta', 'end'));
      }
      s += K.l(NR.x0, NR.y, NR.x0 + NR.w, NR.y, 'lm gr');
      for (let k = p.lo; k <= p.hi; k++) s += K.l(NR.x0 + (k - p.lo) / (p.hi - p.lo) * NR.w, NR.y - 3, NR.x0 + (k - p.lo) / (p.hi - p.lo) * NR.w, NR.y + 3, 'lm');
      s += K.t(NR.x0, NR.y + 22, p.lo, 's tm') + K.t(NR.x0 + NR.w, NR.y + 22, p.hi, 's tm');
      return s + K.t(NR.x0 + (v.n - p.lo) / (p.hi - p.lo) * NR.w, NR.y - 18, n, 's ta');
    },
    aviso: v => `${v.n} se arma de ${divs(v.n).length} anchos distintos; hay otro número del riel que se arma de más.`,
    bien: (v, p) => `${v.n} tiene ${divs(v.n).length} divisores: ${divs(v.n).join(', ')}. Ninguno entre ${p.lo} y ${p.hi} tiene más.`,
    lee: v => `$${v.n}$ tiene ${divs(v.n).length} divisores`,
  });

  return { mil, mcd, mcm, divs, primo, pila, placa, barra, cubo, cajas };
})();
;
//#archivo js/games/ma-base.js
// Preicfes · Matemáticas · mundo icf-ma-base: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Un ambiente por lección: 1 · el edificio con sótanos, el páramo y el mar (todo vertical: arriba y abajo del cero);
// 2 · la cocina (pizza, jarras, bandejas, masa); 3 · la tienda (báscula, tirilla, etiquetas); 4 · el taller (balanzas,
// máquinas, recibos). Ninguna escena dice el resultado mientras se arma: lo muestra al comprobar o al correr.
const MABASE = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');   // en el dibujo
  const T = x => String(Math.round(x * 100) / 100);                      // en TeX
  const P = x => (x < 0 ? `(${N(x)})` : N(x));
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = t => 1 - (1 - cl(t, 0, 1)) ** 2;
  const tramo = (t, a, b) => cl((t - a) / (b - a), 0, 1);
  const guia = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  const lanzaG = t => [['fling', t, {}]];
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 22, 'lm') + K.p([[x, y - 22], [x + 12, y - 18], [x, y - 14]], cls);
  // Los avisos de un ensayo reciben a veces el estado entero ({ v, n, hecho }) y a veces solo lo armado: se aceptan los dos.
  const suV = s => (s && s.v && typeof s.v === 'object' ? s.v : s);
  const ensayo = (name, d) => XG.ensayo(name, { ...d, ...Object.fromEntries(['resultado', 'aviso', 'bien', 'lee'].filter(k => d[k]).map(k => [k, (v, p) => d[k](suV(v), p)])) });
  const ola = (K, x0, x1, y, r, cls = 'la') => { const pts = []; for (let x = x0; x <= x1; x += 8) pts.push([x, y + Math.sin(x / 13 + r * 2.4) * 1.6]); return K.pl(pts, cls); };

  // =================================================================================== 1 · Enteros: deber y tener
  // 1.1 · El contraejemplo del frío: dos termómetros; el más frío debe tener el número (sin signo) más grande.
  const TF = { xs: [112, 228], Y: t => 124 - t * 10 };
  const termo = (K, x, Y, lo, hi, t) => K.r(x - 7, Y(hi) - 8, 14, Y(lo) - Y(hi) + 18, 'fc', 7) + K.c(x, Y(lo) + 20, 12, t < 0 ? 'fG' : 'fA')
    + K.r(x - 3.5, Math.min(Y(t), Y(lo) + 10), 7, Math.max(0, Y(lo) + 12 - Y(t)), `${t < 0 ? 'fG' : 'fA'} sn`, 3);
  XG.tacto('ciudad-mas-fria', {
    guia: guia('Sube o baja el mercurio de cada termómetro hasta armar el contraejemplo.'),
    pie: 'Mueve el mercurio de los dos termómetros.', alto: () => 248, vive: true,
    ini: () => ({ a: 2, b: 5 }),
    asas: p => ['a', 'b'].map((k, i) => ({ k, min: -p.lim, max: p.lim, paso: 1, cara: XG.asa.v, en: v => [TF.xs[i], TF.Y(v[k])], de: (x, y) => (124 - y) / 10 })),
    ok: (v, p) => v.a < v.b && v.b - v.a === p.sep && Math.abs(v.a) > Math.abs(v.b),
    sol: () => ({ a: -6, b: -1 }), texto: () => 'por ejemplo, Tunja a −6 °C y Pasto a −1 °C',
    dib(v, K, p, f, mem) {
      const { Y } = TF, r = mem.reloj || 0;
      let s = '';
      for (let i = 0; i < 12; i++) s += K.c((i * 53 + 17) % 320 + 10, (r * 14 + i * 37) % 248, 1.6, 'fM');   // nieve
      s += K.l(70, Y(0), 270, Y(0), 'lm d') + K.t(170, Y(0) - 5, '0 °C', 's tm');
      for (let t = -p.lim; t <= p.lim; t += 2) if (t) s += K.l(164, Y(t), 176, Y(t), 'lm') + K.t(170, Y(t) + 4, N(t), 's tm');
      ['Tunja', 'Pasto'].forEach((nom, i) => {
        const k = i ? 'b' : 'a', x = TF.xs[i];
        s += K.t(x, 22, nom, 's ta') + termo(K, x, Y, -p.lim, p.lim, v[k]) + K.t(x + (i ? 16 : -16), Y(v[k]) + 5, `${N(v[k])}°`, 's', i ? 'start' : 'end');
      });
      if (f) {
        const fria = v.a < v.b ? 0 : v.a > v.b ? 1 : -1;
        if (fria >= 0) s += K.f(f, K.t(TF.xs[fria], 242, 'la más fría', 's tf'));
        s += K.f(f, K.t(170, 228, `sin signo: ${Math.abs(v.a)} y ${Math.abs(v.b)}`, 's tm'));
      }
      return s;
    },
    aviso: (v, p) => (v.a >= v.b ? 'Tunja debe quedar más fría: su mercurio más abajo que el de Pasto.'
      : v.b - v.a !== p.sep ? `Quedaron a ${v.b - v.a} grados una de otra, y debían estar a ${p.sep}.`
      : `Tunja quedó más fría, pero ${Math.abs(v.a)} no es mayor que ${Math.abs(v.b)}: así Ana tendría razón. Prueba con las dos bajo cero.`),
    bien: v => `${N(v.a)} está más abajo que ${N(v.b)}: es más frío, aunque ${Math.abs(v.a)} sea mayor que ${Math.abs(v.b)}. Ana se equivocó.`,
    lee: v => `$${v.a} < ${v.b}$`,
  });

  // 1.2 · El ascensor y sus dos órdenes (cadena): primero suma un número, después resta otro que debe ser negativo.
  const AS = { top: 28, u: 12.5, x: 92, w: 48, ra: 236, rb: 292, RY: v => 116 - v * 9 };
  const piso = (f, p) => AS.top + (p.techo - f) * AS.u;
  const viaje = (v, p) => { const m = p.desde + v.a; return { m, fin: m - v.b, fuera: m < p.fondo || m > p.techo }; };
  ensayo('ascensor-ordenes', {
    guia: [['drag', 'Mueve las dos palancas del tablero y toca ▶: el ascensor cumple las dos órdenes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las dos órdenes con las palancas y lanza el ascensor.', alto: () => 240, ms: 2400,
    lanza: () => [316, 222],
    ini: () => ({ a: 0, b: 0 }),
    asas: () => ['a', 'b'].map(k => ({ k, min: -9, max: 9, paso: 1, cara: XG.asa.v, en: v => [k === 'a' ? AS.ra : AS.rb, AS.RY(v[k])], de: (x, y) => (116 - y) / 9 })),
    logra: (v, p) => { const r = viaje(v, p); return v.b < 0 && !r.fuera && r.fin === p.meta; },
    resultado: (v, p) => { const r = viaje(v, p); return r.fuera ? `La primera orden lo sacó del edificio: no hay piso ${N(r.m)}.` : `Pasó por el piso ${N(r.m)} y terminó en el ${N(r.fin)}${r.fin === p.meta && v.b >= 0 ? ', pero sin restar un negativo' : ''}.`; },
    sol: () => ({ a: -8, b: -1 }),
    texto: p => `sumar −8 (baja al piso ${N(p.desde - 8)}) y restar −1 (sube uno)`,
    aviso: (v, p) => `Restar un número negativo hace subir. La primera orden debe bajarlo más allá del piso ${N(p.meta)}, para que la segunda lo suba hasta allá.`,
    bien: (v, p) => { const r = viaje(v, p); return `${p.desde} + ${P(v.a)} = ${N(r.m)}; ${N(r.m)} − ${P(v.b)} = ${N(r.m)} + ${-v.b} = ${N(p.meta)}: restar una deuda sube.`; },
    lee: (v, p) => `$${p.desde} + (${v.a}) - (${v.b}) = ${viaje(v, p).fin}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(20, piso(0, p) + 2, 190, piso(p.fondo, p) - piso(0, p) + 8, 'su sn', 0) + K.l(14, piso(0, p) + 2, 214, piso(0, p) + 2, 'gr');
      s += K.r(AS.x - 4, piso(p.techo, p) - 14, AS.w + 8, piso(p.fondo, p) - piso(p.techo, p) + 18, 'fc', 3);
      for (let f = p.fondo; f <= p.techo; f++) s += K.l(AS.x - 10, piso(f, p), AS.x + AS.w + 10, piso(f, p), 'ls') + K.t(AS.x - 14, piso(f, p) + 4, N(f), `s ${f ? 'tm' : 'ta'}`, 'end');
      s += K.t(206, piso(0, p) - 4, 'calle', 's tm', 'end') + K.t(206, piso(p.fondo, p) - 2, 'sótanos', 's tm', 'end');
      s += bandera(K, AS.x + AS.w + 18, piso(p.meta, p), 'fG') + K.t(AS.x + AS.w + 34, piso(p.meta, p) - 12, 'taller', 's tg', 'start');
      mem.rastros.forEach(r => { const q = viaje(r.v, p), y = piso(cl(q.fuera ? q.m : q.fin, p.fondo - 0.6, p.techo + 0.6), p); s += K.t(AS.x + AS.w + 14, y + 2, '✕', 's tf rastro'); });
      // El ascensor: quieto mientras se arma; al correr, primero la orden 1 y después la orden 2.
      const r = viaje(v, p), mc = cl(r.m, p.fondo - 0.6, p.techo + 0.6), fc = cl(r.fin, p.fondo - 0.6, p.techo + 0.6);
      const f = t <= 0 ? p.desde : t < 0.5 ? p.desde + (mc - p.desde) * ease(t / 0.5) : r.fuera ? mc : mc + (fc - mc) * ease((t - 0.5) / 0.5);
      const y = piso(f, p);
      s += K.r(AS.x + 4, y - 11, AS.w - 8, 11, t >= 1 && !r.fuera && r.fin === p.meta && v.b < 0 ? 'fo' : 'fA', 2) + K.l(AS.x + AS.w / 2, piso(p.techo, p) - 14, AS.x + AS.w / 2, y - 11, 'lm');
      if (t >= 1 && r.fuera) s += K.t(AS.x + AS.w / 2, y - 16, '¡fuera!', 's tf');
      // El tablero: dos palancas con su orden escrita (lo que armó el estudiante, nunca el piso al que llega).
      [['a', AS.ra, 'suma'], ['b', AS.rb, 'resta']].forEach(([k, x, et]) => {
        s += K.l(x, AS.RY(9), x, AS.RY(-9), 'lm gr') + K.l(x - 6, AS.RY(0), x + 6, AS.RY(0), 'lm') + K.t(x, 22, `${et} ${P(v[k])}`, 's ta');
      });
      return s + K.t(264, 226, `sale del ${N(p.desde)}`, 's tm', 'end');
    },
  });

  // 1.3 · El extracto roto: dos barras del saldo las dibujó alguien que no miró los signos. Se reparan.
  const EX = { X: [62, 132, 202, 272], Y: v => 122 - v * 8 };
  const saldos = p => p.movs.reduce((a, m) => [...a, a[a.length - 1] + m.e], [p.desde]);
  XG.tacto('extracto-roto', {
    guia: guia('Sube o baja las dos barras rotas hasta que el extracto diga la verdad.'),
    pie: 'Arrastra la punta de las dos últimas barras.', alto: () => 236,
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    asas: () => [['x', 2], ['y', 3]].map(([k, i]) => ({ k, min: -10, max: 10, paso: 1, cara: XG.asa.v, en: v => [EX.X[i], EX.Y(v[k])], de: (x, y) => (122 - y) / 8 })),
    ok: (v, p) => { const s = saldos(p); return v.x === s[2] && v.y === s[3]; },
    sol: p => { const s = saldos(p); return { x: s[2], y: s[3] }; },
    texto: p => `saldos ${saldos(p).map(N).join(', ')}`,
    dib(v, K, p, f) {
      const s0 = saldos(p), val = [s0[0], s0[1], v.x, v.y], { X, Y } = EX;
      let s = '';
      for (let q = -10; q <= 10; q += 5) s += K.l(30, Y(q), 316, Y(q), q ? 'ls' : 'lm') + K.t(26, Y(q) + 4, N(q), 's tm', 'end');
      ['inicio', ...p.movs.map(m => m.t)].forEach((et, i) => { s += K.t(X[i], 26, et, `s ${i >= 2 ? 'tg' : 'tm'}`); });
      s += K.pl(val.map((q, i) => [X[i], Y(q)]), 'lm d');
      val.forEach((q, i) => {
        const roto = i >= 2;
        s += K.r(X[i] - 17, Math.min(Y(0), Y(q)), 34, Math.abs(Y(q) - Y(0)), q < 0 ? 'fg' : 'fa', 2);
        if (!roto || f) s += K.f(roto ? f : 1, K.t(X[i], q < 0 ? Y(q) + 16 : Y(q) - 6, N(q), `s ${roto ? (q === s0[i] ? 'to' : 'tf') : ''}`));
      });
      return s + K.t(170, 228, 'saldo en miles, después de cada movimiento', 's tm');
    },
    aviso: (v, p) => { const s = saldos(p); return v.x !== s[2] ? `${p.movs[1].t} quita una deuda: el saldo sube desde ${N(s[1])}, no baja.` : `La última barra sale de la anterior: ${p.movs[2].t} baja desde ${N(v.x)}.`; },
    bien: (v, p) => { const s = saldos(p); return `${N(s[1])} ${p.movs[1].t} = ${N(s[2])} (restar una deuda sube) y ${N(s[2])} ${p.movs[2].t} = ${N(s[3])}.`; },
    vivo: (v, p) => `$${p.desde} \\to ${saldos(p)[1]} \\to ${v.x} \\to ${v.y}$`,
  });

  // 1.4 · La caja fuerte: tres ruedas de menor a mayor; el producto y la suma piden cosas distintas a los signos.
  const CF = { X: [104, 164, 224], Y: v => 136 - v * 16 };
  const abre = (v, p) => v.a < v.b && v.b < v.c && v.a * v.b * v.c === p.prod && v.a + v.b + v.c === p.suma;
  XG.tacto('caja-fuerte-signos', {
    guia: guia('Gira cada rueda arrastrando su perilla hacia arriba o hacia abajo.'),
    pie: 'Arrastra la perilla de cada rueda.', alto: () => 244,
    ini: () => ({ a: 1, b: 2, c: 3 }),
    asas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.lo, max: p.hi, paso: 1, cara: XG.asa.v, en: v => [CF.X[i] + 30, CF.Y(v[k])], de: (x, y) => (136 - y) / 16 })),
    ok: abre,
    sol: p => ({ ...p.sol }), texto: p => `${p.sol.a}, ${p.sol.b} y ${p.sol.c}`.replace(/-/g, '−'),
    dib(v, K, p, f) {
      let s = K.r(40, 34, 260, 188, 'fz', 10) + K.r(52, 46, 236, 164, 'fc', 6) + K.c(282, 56, 7, f >= 1 ? (abre(v, p) ? 'fo' : 'ff') : 'fM');
      ['a', 'b', 'c'].forEach((k, i) => {
        const x = CF.X[i], q = v[k];
        s += K.r(x - 21, 104, 42, 64, 'fc', 6) + K.l(x - 21, 120, x + 21, 120, 'ls') + K.l(x - 21, 152, x + 21, 152, 'ls');
        if (q < p.hi) s += K.t(x, 116, N(q + 1), 's tm');
        s += K.t(x, 144, N(q), `b ${q < 0 ? 'tg' : 'ta'}`);
        if (q > p.lo) s += K.t(x, 166, N(q - 1), 's tm');
        s += K.l(x + 30, CF.Y(p.hi), x + 30, CF.Y(p.lo), 'lm');
        if (i < 2) s += K.t(x + 30 + 14, 88, '<', 's tm');
      });
      s += K.t(170, 66, 'de menor a mayor', 's tm');
      if (f) {
        const pr = v.a * v.b * v.c, su = v.a + v.b + v.c;
        s += K.f(f, K.t(170, 238, `producto ${N(pr)} · suma ${N(su)}`, `s ${pr === p.prod && su === p.suma ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: v => { const neg = ['a', 'b', 'c'].filter(k => v[k] < 0).length; return !(v.a < v.b && v.b < v.c) ? 'Las ruedas deben quedar de menor a mayor, de izquierda a derecha.' : `Con ${neg} ${neg === 1 ? 'signo menos' : 'signos menos'} el producto es ${N(v.a * v.b * v.c)} y la suma ${N(v.a + v.b + v.c)}.`; },
    bien: (v, p) => `${P(v.a)} · ${P(v.b)} · ${P(v.c)} = ${p.prod} (dos signos menos) y ${N(v.a)} + ${P(v.b)} + ${N(v.c)} = ${N(p.suma)}: los negativos pesan más en la suma.`,
    vivo: v => `$(${v.a})(${v.b})(${v.c})$`,
    lee: v => `$(${v.a})(${v.b})(${v.c}) = ${v.a * v.b * v.c}$`,
  });

  // 1.5 · El tanque que baja: se busca la hora (pasada) en que el agua estaba más arriba. El agua no se mueve hasta comprobar.
  const TQ = { x: 50, w: 100, y0: 124, u: 4, X: t => 170 + t * 21 };
  XG.tacto('tanque-del-pasado', {
    guia: guia('Arrastra el reloj por la línea del tiempo: a la izquierda, antes de ahora.'),
    pie: 'Arrastra el reloj por la línea del tiempo.', alto: () => 250, vive: true, ms: 1800,
    ini: () => ({ t: 0 }),
    asas: p => [{ k: 't', min: p.lo, max: p.hi, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TQ.X(v.t), 224], de: x => (x - 170) / 21 }],
    ok: (v, p) => p.r * v.t === p.meta, sol: p => ({ t: p.meta / p.r }), texto: p => `hace ${-p.meta / p.r} horas`,
    dib(v, K, p, f, mem) {
      const { x, w, y0, u } = TQ, nivel = p.r * v.t * ease(f), yN = y0 - nivel * u, r = mem.reloj || 0;
      let s = K.r(x, 24, w, 186, 'fc', 4);
      s += K.r(x + 2, yN, w - 4, 208 - yN, 'ag sn', 2) + ola(K, x + 4, x + w - 4, yN, r);
      for (let c = -18; c <= 18; c += 6) s += K.l(x + w, y0 - c * u, x + w + 8, y0 - c * u, 'lm') + K.t(x + w + 12, y0 - c * u + 4, c ? `${c > 0 ? '+' : ''}${N(c)}` : '0 ahora', `s ${c ? 'tm' : 'ta'}`, 'start');
      s += K.l(x - 6, y0 - p.meta * u, x + w + 4, y0 - p.meta * u, 'lg d') + K.t(x - 8, y0 - p.meta * u + 4, '¿cuándo?', 's tg', 'end');
      s += K.t(262, 50, `baja ${-p.r} cm`, 's ta') + K.t(262, 66, 'cada hora', 's ta');
      s += K.l(TQ.X(p.lo) - 6, 224, TQ.X(p.hi) + 6, 224, 'lm');
      for (let t = p.lo; t <= p.hi; t++) s += K.l(TQ.X(t), 220, TQ.X(t), 228, t ? 'lm' : 'la gr') + (t % 2 ? '' : K.t(TQ.X(t), 244, N(t), `s ${t ? 'tm' : 'ta'}`));
      s += K.t(TQ.X(p.lo), 212, 'antes', 's tm', 'start') + K.t(TQ.X(p.hi), 212, 'después', 's tm', 'end');
      if (f) s += K.f(f, K.t(x + w / 2, Math.max(36, yN - 8), `${nivel >= 0 ? '+' : ''}${N(Math.round(nivel))} cm`, `s ${p.r * v.t === p.meta ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `En ${N(v.t)} horas el cambio es ${N(p.r)} · ${P(v.t)} = ${N(p.r * v.t)} cm. ${v.t >= 0 ? 'Hacia adelante el agua sigue bajando: más arriba estuvo antes.' : 'Cuenta otra vez cuántas horas hacia atrás.'}`,
    bien: (v, p) => `${P(p.r)} · ${P(v.t)} = +${p.meta}: hace ${-v.t} horas el agua estaba ${p.meta} cm más arriba. Negativo por negativo da positivo.`,
    lee: (v, p) => `$(${p.r}) \\cdot (${v.t}) = ${p.r * v.t}$`,
  });

  // 1.6 · El buzo y la cometa: una sola cuerda pasa por el bote; dos condiciones a la vez.
  const BC = { Y: h => 118 - h * 8 };
  XG.tacto('buzo-y-cometa', {
    guia: guia('Sube la cometa y baja al buzo: los dos cuelgan del mismo bote.'),
    pie: 'Arrastra la cometa y el buzo.', alto: () => 236, vive: true,
    ini: () => ({ c: 3, d: -2 }),
    asas: () => [{ k: 'c', min: 1, max: 12, paso: 1, cara: XG.asa.v, en: v => [224, BC.Y(v.c)], de: (x, y) => (118 - y) / 8 },
      { k: 'd', min: -12, max: -1, paso: 1, cara: XG.asa.v, en: v => [118, BC.Y(v.d)], de: (x, y) => (118 - y) / 8 }],
    ok: (v, p) => v.c - v.d === p.cuerda && -v.d === p.veces * v.c,
    sol: p => { const c = p.cuerda / (1 + p.veces); return { c, d: -p.veces * c }; },
    texto: p => { const c = p.cuerda / (1 + p.veces); return `la cometa a ${c} m y el buzo a −${p.veces * c} m`; },
    dib(v, K, p, f, mem) {
      const { Y } = BC, r = mem.reloj || 0;
      let s = K.r(0, 118, 340, 118, 'ag sn', 0) + ola(K, 0, 340, 118, r, 'la');
      for (let h = -12; h <= 12; h += 4) s += K.l(30, Y(h), 36, Y(h), 'lm') + K.t(26, Y(h) + 4, N(h), `s ${h ? 'tm' : 'ta'}`, 'end');
      s += K.p([[150, 112], [192, 112], [184, 124], [158, 124]], 'fz') + K.l(170, 112, 170, 96, 'lm');
      s += K.l(176, 100, 224, Y(v.c), 'lm') + K.p([[224, Y(v.c) - 13], [234, Y(v.c)], [224, Y(v.c) + 13], [214, Y(v.c)]], 'fF');
      s += K.pl([[224, Y(v.c) + 13], [222 + Math.sin(r * 3) * 4, Y(v.c) + 24], [226 + Math.sin(r * 3 + 1) * 4, Y(v.c) + 34]], 'lf');
      s += K.l(160, 124, 118, Y(v.d) - 10, 'lm') + K.c(118, Y(v.d) - 6, 5, 'fk') + K.r(112, Y(v.d) - 1, 12, 12, 'fk', 4);
      s += K.t(250, 228, `cuerda de ${p.cuerda} m en total`, 's tm');
      if (f) s += K.f(f, K.t(248, Y(v.c) + 4, `${N(v.c)} m`, 's ta', 'start') + K.t(96, Y(v.d) + 4, `${N(v.d)} m`, 's tg', 'end') + K.t(280, 150, `${N(v.c)} − ${P(v.d)} = ${N(v.c - v.d)}`, `s ${v.c - v.d === p.cuerda ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.c - v.d !== p.cuerda ? `De ${N(v.d)} a ${N(v.c)} hay ${N(v.c - v.d)} m de cuerda, y son ${p.cuerda}: arriba y abajo del cero, las distancias se suman.` : `La cuerda sirve, pero el buzo está a ${-v.d} m de hondo y debía estar al doble de la altura de la cometa.`),
    bien: (v, p) => `${N(v.c)} − ${P(v.d)} = ${N(v.c)} + ${-v.d} = ${p.cuerda} m, y ${-v.d} es el doble de ${v.c}.`,
  });

  // 1.7 · En movimiento: del objeto de arriba al de abajo, se suelta el cable del largo justo.
  const BY = { Y: h => 120 - h * 7, x: 200 };
  XG.suelta('boya-y-ancla', {
    guia: lanzaG('Saca el cable del carrete hasta el largo justo y suelta.'),
    alto: 256, ms: 1500, pie: 'Saca el cable y suelta.',
    asa: () => ({ min: 1, max: 24, paso: 1, ini: 1, cara: XG.asa.h, en: L => [40 + L * 11, 238], de: px => (px - 40) / 11 }),
    meta: t => t.a - t.b,
    dib(t, L, K, p, f) {
      const { Y, x } = BY, meta = t.a - t.b, e = ease(f);
      let s = K.r(0, 120, 340, 100, 'ag sn', 0) + ola(K, 0, 340, 120, 0.4, 'la');
      for (let h = -14; h <= 14; h += 7) s += K.l(30, Y(h), 36, Y(h), 'lm') + K.t(26, Y(h) + 4, N(h), `s ${h ? 'tm' : 'ta'}`, 'end');
      s += K.r(x - 12, Y(t.a) - 8, 24, 10, 'fz', 4) + K.t(x + 18, Y(t.a), `${t.na} ${N(t.a)} m`, 's', 'start');
      s += K.r(x - 10, Y(t.b) - 4, 20, 10, 'fG', 4) + K.t(x + 18, Y(t.b) + 5, `${t.nb} ${N(t.b)} m`, 's', 'start');
      if (f) {
        const y1 = Y(t.a) + 2 + L * 7 * e, fin = f >= 1;
        s += `<line class="xl ${fin ? (L === meta ? 'lo' : 'lf') : 'la'}" x1="${K.n(x)}" y1="${K.n(Y(t.a) + 2)}" x2="${K.n(x)}" y2="${K.n(y1)}" style="stroke-width:3"/>`;
        if (fin) s += K.t(x - 14, (Y(t.a) + y1) / 2, `${L} m`, `s ${L === meta ? 'to' : 'tf'}`, 'end');
      } else {
        s += K.r(24, 230, 16, 16, 'fz', 8) + K.l(40, 238, 40 + L * 11, 238, 'la gr');
        for (let k = 1; k <= 24; k++) s += K.l(40 + k * 11, 244, 40 + k * 11, 244 + (k % 5 ? 2 : 6), 'lm');
        s += K.t(Math.min(306, 40 + L * 11), 224, `${L} m`, 's ta');
      }
      return s;
    },
    falla: (t, L) => `Un cable de ${L} m quedó ${L > t.a - t.b ? 'largo' : 'corto'}. ${t.a > 0 && t.b < 0 ? 'Uno está arriba del agua y otro abajo: las dos distancias al cero se juntan.' : 'Los dos están del mismo lado del cero: se cuenta solo lo que los separa.'}`,
    cuenta: t => `$${t.a} - (${t.b}) = ${t.a - t.b}$`,
  });

  // =================================================================================== 2 · Fracciones con barras
  // 2.1 · La pizza para dos: se corta en tajadas iguales y cada uno recibe justo lo que pidió.
  const PZ = { x: 140, y: 116, r: 78 };
  const enPizza = (th, rr = PZ.r + 16) => [PZ.x + rr * Math.sin(th * Math.PI / 180), PZ.y - rr * Math.cos(th * Math.PI / 180)];
  const angPizza = (x, y) => ((Math.atan2(x - PZ.x, PZ.y - y) * 180 / Math.PI) + 360) % 360;
  const rebanada = (K, a, b, cls) => (b - a < 0.5 ? '' : K.sec(PZ.x, PZ.y, PZ.r - 6, 90 - b, 90 - a, cls));
  const repartida = (v, p) => v.a > 0 && v.b > 0 && v.a * p.fa[1] === v.n * p.fa[0] && v.b * p.fb[1] === v.n * p.fb[0];
  XG.tacto('pizza-para-dos', {
    guia: [['slide', 'Sube la perilla del cuchillo para cortar más tajadas.', { vert: true }], ['drag', 'Arrastra por el borde para servirle a Ana y después a Beto.', { tile: '●', slot: 'ahí' }]],
    pie: 'Corta la pizza y arrastra por el borde para servir.', alto: () => 236,
    ini: () => ({ n: 4, a: 1, b: 1 }),
    asas: p => [
      { k: 'n', min: 2, max: p.max, paso: 1, cara: XG.asa.v, en: v => [300, 214 - (v.n - 2) * 16], de: (x, y) => 2 + (214 - y) / 16, limita: v => v.a + v.b <= v.n },
      { k: 'a', min: 0, max: p.max, paso: 1, en: v => enPizza(v.a * 360 / v.n), de: (x, y, v) => angPizza(x, y) / (360 / v.n), limita: v => v.a + v.b <= v.n },
      { k: 'b', min: 0, max: p.max, paso: 1, en: v => enPizza((v.a + v.b) * 360 / v.n), de: (x, y, v) => angPizza(x, y) / (360 / v.n) - v.a, limita: v => v.a + v.b <= v.n }],
    ok: repartida,
    sol: p => ({ n: p.max, a: p.max * p.fa[0] / p.fa[1], b: p.max * p.fb[0] / p.fb[1] }),
    texto: p => `${p.max} tajadas: ${p.max * p.fa[0] / p.fa[1]} para Ana y ${p.max * p.fb[0] / p.fb[1]} para Beto`,
    dib(v, K, p, f) {
      const g = 360 / v.n;
      let s = K.c(PZ.x, PZ.y, PZ.r, 'fg') + K.c(PZ.x, PZ.y, PZ.r - 6, 'fc');
      s += rebanada(K, 0, v.a * g, 'fA') + rebanada(K, v.a * g, (v.a + v.b) * g, 'ff');
      for (let i = 0; i < v.n; i++) { const [x, y] = enPizza(i * g, PZ.r); s += K.l(PZ.x, PZ.y, x, y, 'lm'); }
      s += K.t(244, 30, `Ana pide ${p.fa[0]}/${p.fa[1]}`, 's ta', 'start') + K.t(244, 48, `Beto pide ${p.fb[0]}/${p.fb[1]}`, 's tf', 'start');
      s += K.l(300, 214, 300, 214 - (p.max - 2) * 16, 'lm gr') + K.t(300, 232, `${v.n} tajadas`, 's tm');
      if (f) s += K.f(f, K.t(244, 76, `Ana ${v.a}/${v.n}`, `s ${v.a * p.fa[1] === v.n * p.fa[0] ? 'to' : 'tf'}`, 'start') + K.t(244, 94, `Beto ${v.b}/${v.n}`, `s ${v.b * p.fb[1] === v.n * p.fb[0] ? 'to' : 'tf'}`, 'start'));
      return s;
    },
    aviso: (v, p) => (v.n % p.fa[1] || v.n % p.fb[1] ? `Con ${v.n} tajadas iguales no se puede dar justo ${p.fa[0]}/${p.fa[1]} y justo ${p.fb[0]}/${p.fb[1]}: el número de tajadas debe servir para los dos.` : `Las tajadas sirven, pero Ana tiene ${v.a}/${v.n} y Beto ${v.b}/${v.n}.`),
    bien: (v, p) => `${v.n} tajadas sirven para los dos: Ana ${v.a}/${v.n} = ${p.fa[0]}/${p.fa[1]} y Beto ${v.b}/${v.n} = ${p.fb[0]}/${p.fb[1]}.`,
  });

  // 2.2 · La jarra que se completa: ya hay leche; se escoge el vasito y cuántos echar hasta el vaso justo.
  const JC = { x: 200, w: 80, base: 206, V: 150 };
  const nivelJ = (v, p) => p.ya[0] / p.ya[1] + v.c / v.n;
  ensayo('jarra-completa', {
    guia: [['drag', 'Cambia el tamaño del vasito y cuántos echas; toca ▶ para servir.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el vasito y cuántos echar; después sirve.', alto: () => 250, ms: 2200, lanza: () => [312, 226],
    ini: () => ({ n: 2, c: 1 }),
    asas: p => [{ k: 'n', min: 2, max: p.nmax, paso: 1, cara: XG.asa.v, en: v => [66, JC.base - JC.V / v.n], de: (x, y) => JC.V / Math.max(1, JC.base - y) },
      { k: 'c', min: 1, max: p.cmax, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [28 + v.c * 20, 226], de: x => (x - 28) / 20 }],
    logra: (v, p) => v.c * p.ya[1] === v.n * (p.ya[1] - p.ya[0]),
    resultado: (v, p) => { const q = nivelJ(v, p); return `Con ${v.c} ${v.c === 1 ? 'vasito' : 'vasitos'} de 1/${v.n} la jarra ${Math.abs(q - 1) < 1e-9 ? 'quedó justa' : q > 1 ? 'se rebosó' : 'quedó por debajo del vaso'}.`; },
    sol: p => ({ n: p.ya[1], c: p.ya[1] - p.ya[0] }),
    texto: p => `${p.ya[1] - p.ya[0]} vasitos de 1/${p.ya[1]}`,
    aviso: (v, p) => `Ya hay ${p.ya[0]}/${p.ya[1]}: falta lo que completa el vaso. ¿Con qué vasito se puede medir justo esa parte?`,
    bien: (v, p) => `${v.c} vasitos de 1/${v.n} son ${v.c}/${v.n}; con lo que había: ${p.ya[0]}/${p.ya[1]} + ${v.c}/${v.n} = 1 vaso.`,
    lee: v => `$${v.c} \\cdot \\tfrac{1}{${v.n}} = \\tfrac{${v.c}}{${v.n}}$`,
    dib(v, K, p, t, mem) {
      const { x, w, base, V } = JC, top = base - V * 1.2, ya = p.ya[0] / p.ya[1], q = ya + (v.c / v.n) * ease(t), y = Math.max(top, base - q * V);
      let s = K.r(x, top, w, base - top, 'fc', 4) + K.r(x + 2, y, w - 4, base - y, 'ag sn', 2);
      if (q > 1.2 && t > 0) s += K.c(x + w + 6, top + 10, 3, 'ag') + K.c(x + w + 10, top + 26, 2.5, 'ag');
      s += K.l(x - 8, base - V, x + w + 8, base - V, 'lg d') + K.t(x + w / 2, top - 6, 'el vaso llega a la raya', 's tg');
      s += K.l(x - 6, base - ya * V, x, base - ya * V, 'lm') + K.t(x - 8, base - ya * V + 4, `leche ${p.ya[0]}/${p.ya[1]}`, 's tm', 'end');
      mem.rastros.forEach(r => { const yy = Math.max(top, base - nivelJ(r.v, p) * V); s += K.l(x + 4, yy, x + w - 4, yy, 'lf d rastro'); });
      // El vasito (a la misma escala que la jarra) y cuántos se echan.
      const hv = V / v.n;
      s += K.r(42, base - hv, 48, hv, 'fa', 3) + K.t(66, base + 14, `vasito de 1/${v.n}`, 's ta');
      if (t > 0 && t < 1) s += K.l(92, base - hv + 4, x + 4, Math.max(top, y) + 2, 'la d');
      s += K.l(48, 236, 28 + p.cmax * 20, 236, 'lm');
      for (let c = 1; c <= p.cmax; c++) s += K.t(28 + c * 20, 248, c, 's tm');
      return s;
    },
  });

  // 2.3 · Cucharadas exactas: tres cucharas de tamaños distintos; la taza solo se llena al comprobar.
  const CU = { X: [48, 108, 168], base: 196, h: 30, tx: 230, tw: 80, tb: 200, V: 150 };
  const lleva = (v, p) => p.cuch.reduce((a, d, i) => a + v['xyz'[i]] / d, 0);
  XG.tacto('cucharadas-exactas', {
    guia: guia('Sube la pila de cada cuchara para echar más cucharadas de ese tamaño.'),
    pie: 'Arrastra cada pila de cucharadas.', alto: () => 238,
    ini: () => ({ x: 1, y: 0, z: 0 }),
    asas: () => ['x', 'y', 'z'].map((k, i) => ({ k, min: 0, max: 3, paso: 1, cara: XG.asa.v, en: v => [CU.X[i], CU.base - v[k] * CU.h], de: (x, y) => (CU.base - y) / CU.h })),
    ok: (v, p) => Math.abs(lleva(v, p) - p.meta[0] / p.meta[1]) < 1e-9,
    sol: p => ({ ...p.sol }), texto: p => p.cuch.map((d, i) => `${p.sol['xyz'[i]]} de 1/${d}`).join(', '),
    dib(v, K, p, f) {
      const { X, base, h, tx, tw, tb, V } = CU, q = lleva(v, p) * ease(f), meta = p.meta[0] / p.meta[1], justo = Math.abs(lleva(v, p) - meta) < 1e-9;
      let s = '';
      p.cuch.forEach((d, i) => {
        const x = X[i], k = v['xyz'[i]];
        for (let j = 0; j < k; j++) s += K.c(x, base - (j + 0.5) * h, 10 - i * 1.5, 'fg') + K.l(x + 8 - i, base - (j + 0.5) * h, x + 22 - i, base - (j + 0.5) * h - 6, 'lm');
        s += K.l(x, base + 4, x, base - 3 * h, 'ls') + K.t(x, 222, `1/${d}`, 's ta');
      });
      s += K.r(tx, tb - V, tw, V, 'fc', 4) + K.r(tx + 2, tb - Math.min(q, 1.05) * V, tw - 4, Math.min(q, 1.05) * V, 'fg sn', 2);
      s += K.l(tx - 8, tb - meta * V, tx + tw + 4, tb - meta * V, 'lg d') + K.t(tx + tw / 2, tb - meta * V - 6, `${p.meta[0]}/${p.meta[1]} de taza`, 's tg') + K.t(tx + tw / 2, 222, '1 taza', 's tm');
      if (f) s += K.f(f, K.t(tx + tw / 2, 236, justo ? 'justo' : lleva(v, p) > meta ? 'se pasó' : 'falta', `s ${justo ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => `Echaste ${p.cuch.map((d, i) => `${v['xyz'[i]]} de 1/${d}`).join(', ')}: en doceavos son ${Math.round(lleva(v, p) * 12)}/12, y la receta pide ${p.meta[0]}/${p.meta[1]}.`,
    bien: (v, p) => `En doceavos: ${p.cuch.map((d, i) => (v['xyz'[i]] ? `${v['xyz'[i]] * 12 / d}/12` : '')).filter(Boolean).join(' + ')} = ${p.meta[0]}/${p.meta[1]}.`,
    vivo: (v, p) => `$${p.cuch.map((d, i) => `${v['xyz'[i]]} \\cdot \\tfrac{1}{${d}}`).join(' + ')}$`,
  });

  // 2.4 · La bandeja de galletas: la parte de una parte, al revés. El chocolate es una fracción de la bandeja entera.
  const BJ = { x: 40, y: 40, w: 240, h: 150 };
  const chocBien = (v, p) => v.h * p.g[0] * p.choc[1] === p.d * p.g[1] * p.choc[0];
  XG.tacto('bandeja-galletas', {
    guia: guia('Sube o baja el corte que separa las galletas de chocolate.'),
    pie: 'Arrastra el corte de las galletas.', alto: () => 236,
    ini: () => ({ h: 6 }),
    asas: p => [{ k: 'h', min: 1, max: p.d, paso: 1, cara: XG.asa.v, en: v => [BJ.x + BJ.w * p.g[0] / p.g[1] + 12, BJ.y + BJ.h - v.h * BJ.h / p.d], de: (x, y) => (BJ.y + BJ.h - y) * p.d / BJ.h }],
    ok: chocBien,
    sol: p => ({ h: p.d * p.g[1] * p.choc[0] / (p.g[0] * p.choc[1]) }),
    texto: p => `${p.d * p.g[1] * p.choc[0] / (p.g[0] * p.choc[1])}/${p.d} de las galletas`,
    dib(v, K, p, f) {
      const { x, y, w, h } = BJ, gw = w * p.g[0] / p.g[1], yc = y + h - v.h * h / p.d;
      let s = K.r(x - 6, y - 6, w + 12, h + 12, 'fz', 8) + K.r(x, y, w, h, 'fc', 2) + K.r(x, y, gw, h, 'fg sn', 2) + K.r(x, yc, gw, y + h - yc, 'ff sn', 0);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) s += K.c(x + 14 + i * (gw - 28) / 5, y + 18 + j * 38, 6, (y + 18 + j * 38) > yc ? 'fF' : 'fG');
      s += K.l(x, yc, x + gw, yc, 'la gr') + K.t(x + gw / 2, y - 12, 'galletas', 's tg') + K.t(x + gw + (w - gw) / 2, y - 12, 'pan', 's tm');
      s += K.t(x + w / 2, y + h + 24, `galletas: ${p.g[0]}/${p.g[1]} de la bandeja`, 's tm');
      if (f) {
        let g = '';
        for (let i = 1; i < p.g[1]; i++) g += K.l(x + i * w / p.g[1], y, x + i * w / p.g[1], y + h, 'lm d');
        const filas = p.d / p.g[1];   // la cuadrícula que muestra qué parte de la bandeja entera quedó con chocolate
        for (let j = 1; j < filas; j++) g += K.l(x, y + j * h / filas, x + w, y + j * h / filas, 'lm d');
        s += K.f(f, g + K.t(x + gw / 2, Math.max(y + 16, yc - 8), `${v.h}/${p.d} de ${p.g[0]}/${p.g[1]}`, `s ${chocBien(v, p) ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: (v, p) => `Marcaste ${v.h}/${p.d} de las galletas: ${v.h}/${p.d} · ${p.g[0]}/${p.g[1]} = ${v.h * p.g[0]}/${p.d * p.g[1]} de la bandeja, y debía ser ${p.choc[0]}/${p.choc[1]}.`,
    bien: (v, p) => `${v.h}/${p.d} de ${p.g[0]}/${p.g[1]}: ${v.h}/${p.d} · ${p.g[0]}/${p.g[1]} = ${v.h * p.g[0]}/${p.d * p.g[1]} = ${p.choc[0]}/${p.choc[1]} de la bandeja.`,
  });

  // 2.5 · Dos jarras que valen lo mismo: la segunda, con marcas más pequeñas.
  const JI = { A: 44, B: 180, w: 70, base: 206, V: 150 };
  XG.tacto('jarras-iguales', {
    guia: [['slide', 'Sube la perilla de la derecha para poner más marcas en la jarra B.', { vert: true }], ['drag', 'Arrastra el agua de la jarra B hasta una marca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Cambia las marcas de la jarra B y su agua.', alto: () => 236, vive: true,
    ini: () => ({ n: 3, k: 1 }),
    asas: () => [
      { k: 'n', min: 2, max: 12, paso: 1, cara: XG.asa.v, en: v => [300, 214 - (v.n - 2) * 16], de: (x, y) => 2 + (214 - y) / 16, limita: v => v.k <= v.n },
      { k: 'k', min: 0, max: 12, paso: 1, cara: XG.asa.v, en: v => [JI.B + JI.w / 2, JI.base - JI.V * v.k / v.n], de: (x, y, v) => (JI.base - y) / JI.V * v.n, limita: v => v.k <= v.n }],
    ok: (v, p) => v.n > p.a[1] && v.k * p.a[1] === v.n * p.a[0],
    sol: p => ({ n: p.a[1] * 2, k: p.a[0] * 2 }), texto: p => `por ejemplo, ${p.a[0] * 2} de ${p.a[1] * 2} marcas`,
    dib(v, K, p, f, mem) {
      const { A, B, w, base, V } = JI, r = mem.reloj || 0, jar = (x, n, k, et) => {
        const y = base - V * k / n;
        let s = K.r(x, base - V, w, V, 'fc', 4) + K.r(x + 2, y, w - 4, base - y, 'ag sn', 2) + (k ? ola(K, x + 4, x + w - 4, y, r + x) : '');
        for (let i = 1; i < n; i++) s += K.l(x, base - V * i / n, x + 10, base - V * i / n, 'lm');
        return s + K.t(x + w / 2, base + 18, et, 's ta');
      };
      let s = jar(A, p.a[1], p.a[0], 'jarra A') + jar(B, v.n, v.k, 'jarra B');
      s += K.l(300, 214, 300, 214 - 10 * 16, 'lm gr') + K.t(300, 232, `${v.n} marcas`, 's tm');
      if (f) s += K.f(f, K.t(A + w / 2, 40, `${p.a[0]}/${p.a[1]}`, 's') + K.t(B + w / 2, 40, `${v.k}/${v.n}`, `s ${v.k * p.a[1] === v.n * p.a[0] && v.n > p.a[1] ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.n <= p.a[1] ? `La jarra B debe tener marcas más pequeñas que la A: más de ${p.a[1]} marcas.` : `${v.k}/${v.n} no es lo mismo que ${p.a[0]}/${p.a[1]}: ${v.k * p.a[1] < v.n * p.a[0] ? 'quedó menos agua' : 'quedó más agua'}.`),
    bien: (v, p) => `${v.k}/${v.n} = ${p.a[0]}/${p.a[1]}: cada marca de la A se partió en ${v.n / p.a[1]}, y por eso se toman ${v.n / p.a[1]} veces más marcas.`,
  });

  // 2.6 · El rollo de tela: se ve lo vendido; se reconstruye el rollo entero.
  const RT = { x: 30, u: 7 };
  XG.tacto('rollo-de-tela', {
    guia: guia('Estira el rollo hasta su largo completo.'),
    pie: 'Arrastra la punta del rollo.', alto: () => 210,
    ini: () => ({ L: 20 }),
    asas: p => [{ k: 'L', min: 5, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [RT.x + v.L * RT.u, 130], de: x => (x - RT.x) / RT.u }],
    ok: (v, p) => v.L * p.f[0] === p.vale * p.f[1], sol: p => ({ L: p.vale * p.f[1] / p.f[0] }), texto: p => `${p.vale * p.f[1] / p.f[0]} m`,
    dib(v, K, p, f) {
      const { x, u } = RT, part = v.L / p.f[1];
      let s = K.r(x, 56, p.vale * u, 16, 'fa', 3) + K.t(x, 46, `vendido: ${p.vale} m, que son ${p.f[0]}/${p.f[1]} del rollo`, 's ta', 'start');
      s += K.r(x, 120, v.L * u, 20, 'fg', 3);
      s += K.l(x, 170, x + p.max * u, 170, 'lm');
      for (let m = 0; m <= p.max; m++) s += K.l(x + m * u, 170, x + m * u, 170 + (m % 5 ? 3 : 7), 'lm') + (m % 10 ? '' : K.t(x + m * u, 192, m, 's tm'));
      if (f) {
        let g = '';
        for (let i = 1; i < p.f[1]; i++) g += K.l(x + i * part * u, 116, x + i * part * u, 144, 'lk');
        g += K.r(x, 120, p.f[0] * part * u, 20, 'fa sn', 0) + K.t(x + v.L * u / 2, 108, `${p.f[1]} partes de ${N(part)} m`, `s ${v.L * p.f[0] === p.vale * p.f[1] ? 'to' : 'tf'}`);
        s += K.f(f, g);
      }
      return s;
    },
    aviso: (v, p) => `Con ${v.L} m, ${p.f[0]}/${p.f[1]} del rollo serían ${N(v.L * p.f[0] / p.f[1])} m, y se vendieron ${p.vale}.`,
    bien: (v, p) => `${p.vale} m son ${p.f[0]} partes: cada parte mide ${p.vale / p.f[0]} m, y el rollo tiene ${p.f[1]} partes: ${v.L} m.`,
  });

  // 2.7 · En movimiento: cortar la masa (un metro partido en doce) con el resultado de cada cuenta.
  const MS = { x: 38, u: 22 };
  XG.suelta('corta-la-masa', {
    guia: lanzaG('Lleva el cuchillo hasta donde va el corte y suelta.'),
    alto: 214, ms: 1400, pie: 'Lleva el cuchillo y suelta.',
    asa: () => ({ min: 1, max: 12, paso: 1, ini: 1, cara: XG.asa.h, en: k => [MS.x + k * MS.u, 92], de: px => (px - MS.x) / MS.u }),
    meta: t => t.n,
    dib(t, k, K, p, f) {
      const { x, u } = MS, X = x + k * u, cae = ease(tramo(f, 0, 0.45)), va = ease(tramo(f, 0.45, 1));
      let s = K.t(170, 30, 'un metro de masa en doce partes', 's tm');
      s += K.r(X, 120, x + 12 * u - X, 30, 'fg', 4);
      s += `<g transform="translate(${K.n(-va * 6)} ${K.n(va * 46)})">${K.r(x, 120, X - x, 30, f >= 1 ? (k === t.n ? 'fo' : 'ff') : 'fg', 4)}</g>`;
      for (let i = 1; i < 12; i++) s += K.l(x + i * u, 150, x + i * u, 156, 'lm');
      s += K.t(x, 172, '0', 's tm') + K.t(x + 12 * u, 172, '1 m', 's tm');
      const ky = 60 + cae * 50;
      s += K.p([[X - 5, ky], [X + 5, ky], [X, ky + 18]], 'fz') + K.l(X, ky - 26, X, ky, 'la gr');
      if (f >= 1) s += K.t((x + X) / 2 - 6, 204, `${k}/12 de metro`, `s ${k === t.n ? 'to' : 'tf'}`);
      return s;
    },
    falla: (t, k) => `Cortaste ${k}/12 de metro. Pasa cada fracción a doceavos antes de ${t.op}.`,
    cuenta: t => `$${t.c}$`,
  });

  // =================================================================================== 3 · Decimales y el porcentaje como factor
  // 3.1 · La báscula de dos pantallas: el mismo número, dos puntos que se corren distinto.
  const BA = { x0: 170, W: 28 };
  const cifras = n => { const [e, d = ''] = String(n).split('.'); return { e, d }; };
  const pantalla = (K, n, k, y, cls) => {
    const { e, d } = cifras(n), { x0, W } = BA, celdas = [];
    for (let i = -3; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i > k));
      celdas.push({ i, c: c != null ? c : cero ? '0' : '' });
    }
    // Los ceros de la izquierda (antes de la primera cifra que no es cero y del punto) se ven apagados.
    const prim = celdas.findIndex(q => q.c && q.c !== '0');
    let s = K.r(x0 - 4 * W - 8, y - 22, 8 * W + 16, 34, 'fz', 6);
    celdas.forEach((q, j) => {
      const x = x0 + (q.i - 0.5) * W, apag = q.c === '0' && j < prim && q.i <= k;
      if (q.c) s += K.t(x, y + 4, q.c, `b ${apag ? 'tm' : cls}`);
    });
    return s;
  };
  const lugares = x => Math.round(Math.log10(x));
  XG.tacto('bascula-dos-pantallas', {
    guia: guia('Arrastra el punto de cada pantalla a la izquierda o a la derecha.'),
    pie: 'Corre el punto de cada pantalla.', alto: () => 232,
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [['a', 82], ['b', 178]].map(([k, y]) => ({ k, min: -2, max: 4, paso: 1, teclaH: true, en: v => [BA.x0 + v[k] * BA.W, y + 24], de: x => (x - BA.x0) / BA.W })),
    ok: (v, p) => v.a === lugares(p.A) && v.b === lugares(p.B),
    sol: p => ({ a: lugares(p.A), b: lugares(p.B) }),
    texto: p => `${lugares(p.A)} lugares a la derecha en la primera y ${lugares(p.B)} en la segunda`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, `una bolsa pesa ${p.n} kg`, 's ta');
      [['a', 82, p.ta, p.A], ['b', 178, p.tb, p.B]].forEach(([k, y, et, X]) => {
        s += K.t(170, y - 30, et, 's tm') + pantalla(K, p.n, v[k], y, 'tg') + K.c(BA.x0 + v[k] * BA.W, y + 2, 3.2, 'fA');
        if (f) { const bien = v[k] === lugares(X); s += K.f(f, K.t(318, y + 4, bien ? '✓' : '✗', `b ${bien ? 'to' : 'tf'}`)); }
      });
      return s;
    },
    aviso: (v, p) => `Por ${p.A} el punto corre tantos lugares como ceros tiene el ${p.A}; y de kilos a gramos se multiplica por ${p.B}.`,
    bien: () => 'Por 100 el punto va dos lugares a la derecha; a gramos, por 1 000, tres lugares.',
  });

  // 3.2 · La sala y la cuadrícula de cien: el mismo porcentaje, otra cantidad de sillas.
  const SC = { x: 176, y: 40, c: 14 };
  const celda = k => (k <= 0 ? [SC.x - 12, SC.y + SC.c / 2] : [SC.x + ((k - 1) % 10) * SC.c + SC.c / 2, SC.y + Math.floor((k - 1) / 10) * SC.c + SC.c / 2]);
  XG.tacto('sala-y-cien', {
    guia: guia('Arrastra por la cuadrícula: se pintan las casillas hasta donde llegues.'),
    pie: 'Pinta la cuadrícula de cien arrastrando.', alto: () => 218,
    ini: () => ({ k: 0 }),
    asas: () => [{ k: 'k', min: 0, max: 100, paso: 1, en: v => celda(v.k), de: (x, y) => { const f = cl(Math.floor((y - SC.y) / SC.c), 0, 9), c = Math.floor((x - SC.x) / SC.c); return c < 0 ? f * 10 : f * 10 + Math.min(c, 9) + 1; } }],
    ok: (v, p) => v.k * p.sillas === p.ocupadas * 100, sol: p => ({ k: p.ocupadas * 100 / p.sillas }), texto: p => `${p.ocupadas * 100 / p.sillas} casillas`,
    dib(v, K, p, f) {
      let s = K.t(80, 26, `la sala: ${p.sillas} sillas`, 's tm');
      const cols = 10, filas = p.sillas / cols;
      for (let i = 0; i < p.sillas; i++) s += K.r(18 + (i % cols) * 13, 44 + Math.floor(i / cols) * 16, 10, 12, i < p.ocupadas ? 'fA' : 'fc', 3);
      s += K.t(80, 44 + filas * 16 + 16, `${p.ocupadas} ocupadas`, 's ta');
      s += K.t(SC.x + 70, 26, 'de cada 100', 's tm');
      for (let k = 1; k <= 100; k++) { const [x, y] = celda(k); s += K.r(x - SC.c / 2 + 0.8, y - SC.c / 2 + 0.8, SC.c - 1.6, SC.c - 1.6, k <= v.k ? 'fg' : 'fc', 2); }
      s += K.t(SC.x + 70, 200, `pintaste ${v.k}`, 's tg');
      if (f) s += K.f(f, K.t(80, 160, `${p.ocupadas}/${p.sillas} = ${N(p.ocupadas / p.sillas)}`, 's') + K.t(80, 180, `= ${p.ocupadas * 100 / p.sillas} de cada 100`, `s ${v.k * p.sillas === p.ocupadas * 100 ? 'to' : 'tf'}`));
      return s;
    },
    aviso: (v, p) => (v.k === p.ocupadas ? `Pintaste ${p.ocupadas}, pero son ${p.ocupadas} de ${p.sillas}, no de 100: hay que llevarlo a «de cada 100».` : `Pintaste ${v.k} de 100; en la sala hay ${p.ocupadas} de ${p.sillas}.`),
    bien: (v, p) => `${p.ocupadas} de ${p.sillas} = ${N(p.ocupadas / p.sillas)} = ${v.k} de cada 100: el ${v.k} %.`,
  });

  // 3.3 · Las pesas decimales: décimas y centésimas de kilo, con un número fijo de pesas.
  const PS = { px: 120, py: 66, L: 86, gx: 206, cx: 256, mesa: 230 };
  ensayo('pesas-decimales', {
    guia: [['drag', 'Sube cada pila de pesas y toca ▶ para ponerlas en la balanza.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arma las dos pilas de pesas y ponlas en la balanza.', alto: () => 252, ms: 2000, lanza: () => [314, 226],
    ini: () => ({ g: 0, c: 0 }),
    asas: p => [{ k: 'g', min: 0, max: 9, paso: 1, cara: XG.asa.v, en: v => [PS.gx, PS.mesa - 6 - v.g * 12], de: (x, y) => (PS.mesa - 6 - y) / 12 },
      { k: 'c', min: 0, max: p.cmax, paso: 1, cara: XG.asa.v, en: v => [PS.cx, PS.mesa - 6 - v.c * 6], de: (x, y) => (PS.mesa - 6 - y) / 6 }],
    logra: (v, p) => 10 * v.g + v.c === p.meta && v.g + v.c === p.pesas,
    resultado: (v, p) => { const d = 10 * v.g + v.c - p.meta; return `Pusiste ${((10 * v.g + v.c) / 100).toFixed(2)} kg en ${v.g + v.c} pesas: la balanza ${d === 0 ? 'quedó derecha' : d > 0 ? 'bajó hacia tus pesas' : 'bajó hacia el queso'}${d === 0 && v.g + v.c !== p.pesas ? `, pero eran ${p.pesas} pesas` : ''}.`; },
    sol: p => { const g = (p.meta - p.pesas) / 9; return { g, c: p.pesas - g }; },
    texto: p => { const g = (p.meta - p.pesas) / 9; return `${g} de 0.1 kg y ${p.pesas - g} de 0.01 kg`; },
    aviso: () => 'Una pesa de 0.1 kg vale lo mismo que diez de 0.01 kg. Si cambias una grande por diez pequeñas, el peso no cambia y hay nueve pesas más.',
    bien: (v, p) => `${v.g} · 0.1 + ${v.c} · 0.01 = ${N(v.g / 10)} + ${N(v.c / 100)} = ${(p.meta / 100).toFixed(2)} kg, con ${p.pesas} pesas.`,
    lee: v => `$${v.g} \\cdot 0.1 + ${v.c} \\cdot 0.01 = ${T((10 * v.g + v.c) / 100)}$`,
    dib(v, K, p, t, mem) {
      const d = 10 * v.g + v.c - p.meta, inc = t > 0 ? Math.sign(d) * 10 * ease(tramo(t, 0.35, 1)) : 0, a = inc * Math.PI / 180;
      const L = [PS.px - PS.L * Math.cos(a), PS.py - PS.L * Math.sin(a)], R = [PS.px + PS.L * Math.cos(a), PS.py + PS.L * Math.sin(a)];
      let s = K.p([[PS.px - 12, 150], [PS.px + 12, 150], [PS.px, PS.py + 4]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr');
      const plato = ([x, y], cont) => K.l(x, y, x, y + 26, 'lm') + K.r(x - 30, y + 26, 60, 6, 'fz', 3) + cont(x, y + 26);
      s += plato(L, (x, y) => K.r(x - 24, y - 16, 48, 16, 'fg', 6) + K.t(x, y - 4, `${(p.meta / 100).toFixed(2)} kg`, 's'));
      s += plato(R, (x, y) => (t > 0 ? K.r(x - 16, y - Math.min(30, v.g * 3 + v.c * 1.2) - 2, 32, Math.min(30, v.g * 3 + v.c * 1.2) + 2, 'fa', 3) : ''));
      mem.rastros.forEach((r, j) => { s += K.t(14, 180 + j * 14, `probé ${N(r.v.g)} y ${N(r.v.c)}`, 's tm rastro', 'start'); });
      // Las dos pilas sobre la mesa (se van a la balanza al lanzar).
      s += K.l(180, PS.mesa, 290, PS.mesa, 'lm');
      if (t === 0) {
        for (let i = 0; i < v.g; i++) s += K.r(PS.gx - 13, PS.mesa - 12 - i * 12, 26, 11, 'fz', 3);
        for (let i = 0; i < v.c; i++) s += K.r(PS.cx - 8, PS.mesa - 6 - i * 6, 16, 5, 'fg sn', 2);
      }
      s += K.t(PS.gx, PS.mesa + 14, '0.1 kg', 's tm') + K.t(PS.cx, PS.mesa + 14, '0.01 kg', 's tm');
      return s + K.t(PS.gx - 20, PS.mesa - 6 - v.g * 12 + 4, N(v.g), 's ta', 'end') + K.t(PS.cx + 20, PS.mesa - 6 - v.c * 6 + 4, N(v.c), 's ta', 'start');
    },
  });

  // 3.4 · El descuento que devuelve: el precio subió; ¿qué descuento lo deja como antes?
  const DD = { X: d => 40 + (d - 5) / 95 * 240 };
  ensayo('descuento-que-devuelve', {
    guia: [['slide', 'Mueve la perilla del descuento y toca ▶ para aplicarlo.', { label: 'descuento' }]],
    pie: 'Escoge el descuento y aplícalo.', alto: () => 236, ms: 1800, lanza: () => [312, 214],
    ini: () => ({ d: 5 }),
    asas: () => [{ k: 'd', min: 5, max: 100, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [DD.X(v.d), 186], de: x => 5 + (x - 40) / 240 * 95 }],
    logra: (v, p) => (100 + p.sube) * (100 - v.d) === 10000,
    resultado: (v, p) => `Con ${v.d} % de descuento quedó en ${N(p.base * (1 + p.sube / 100) * (1 - v.d / 100))} mil.`,
    sol: p => ({ d: 100 * p.sube / (100 + p.sube) }), texto: p => `${100 * p.sube / (100 + p.sube)} % de descuento`,
    aviso: (v, p) => (v.d > 100 * p.sube / (100 + p.sube)
      ? 'Ese descuento quita más de lo que subió: el precio quedó por debajo del de antes. El descuento se saca del precio ya subido, que es más grande.'
      : 'Ese descuento se queda corto: el precio sigue por encima del de antes. Busca qué parte del precio subido es justo lo que subió.'),
    bien: (v, p) => `${N(p.base * (1 + p.sube / 100))} · ${N(1 - v.d / 100)} = ${p.base}: el ${v.d} % del precio subido es justo lo que subió.`,
    lee: (v, p) => `$${T(p.base * (1 + p.sube / 100))} \\cdot ${T(1 - v.d / 100)} = ${T(p.base * (1 + p.sube / 100) * (1 - v.d / 100))}$`,
    dib(v, K, p, t, mem) {
      const alto = p.base * (1 + p.sube / 100), u = 240 / alto, fin = alto * (1 - v.d / 100), ahora = alto + (fin - alto) * ease(t);
      let s = K.t(40, 28, `antes: ${p.base} mil`, 's tm', 'start') + K.r(40, 34, p.base * u, 18, 'fa', 3);
      s += K.t(40, 72, `en temporada: ${N(alto)} mil`, 's tm', 'start') + K.r(40, 78, alto * u, 18, 'fg', 3);
      s += K.l(40 + p.base * u, 26, 40 + p.base * u, 148, 'lm d');
      if (t > 0) s += K.t(40, 116, 'con tu descuento', 's tm', 'start') + K.r(40, 122, Math.max(0, ahora * u), 18, t >= 1 && Math.abs(fin - p.base) < 1e-9 ? 'fo' : 'ff', 3);
      mem.rastros.forEach(r => { const x = 40 + alto * (1 - r.v.d / 100) * u; s += K.l(x, 120, x, 142, 'lf rastro'); });
      s += K.l(40, 186, 280, 186, 'lm gr') + K.t(DD.X(v.d), 212, `− ${v.d} %`, 's ta');
      return s + K.t(40, 230, 'descuento', 's tm', 'start');
    },
  });

  // 3.5 · El arriendo de antes: subió un porcentaje y ya se sabe cuánto quedó. La barra de «después» se ve al comprobar.
  const AR = { X: m => 30 + (m - 400) * 1.4 };
  XG.tacto('arriendo-de-antes', {
    guia: guia('Estira la barra del arriendo de antes hasta su precio.'),
    pie: 'Arrastra la punta de la barra de antes.', alto: () => 222,
    ini: () => ({ a: 440 }),
    asas: () => [{ k: 'a', min: 400, max: 600, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [AR.X(v.a), 84], de: x => 400 + (x - 30) / 1.4 }],
    ok: (v, p) => v.a * (100 + p.sube) === p.ahora * 100, sol: p => ({ a: p.ahora * 100 / (100 + p.sube) }), texto: p => `${p.ahora * 100 / (100 + p.sube)} mil`,
    dib(v, K, p, f) {
      const { X } = AR, despues = v.a * (1 + p.sube / 100);
      let s = K.t(30, 62, `antes: ${N(v.a)} mil`, 's ta', 'start') + K.r(30, 72, X(v.a) - 30, 24, 'fa', 3);
      s += K.t(30, 124, `después de subir ${p.sube} %`, 's tm', 'start') + K.l(X(p.ahora), 104, X(p.ahora), 164, 'lg d') + K.t(X(p.ahora), 176, `${p.ahora} mil`, 's tg');
      if (f) s += K.r(30, 132, (X(despues) - 30) * ease(f), 24, f >= 1 ? (v.a * (100 + p.sube) === p.ahora * 100 ? 'fo' : 'ff') : 'fg', 3) + K.f(f, K.t(Math.min(300, X(despues)) - 4, 149, N(despues), 's', 'end'));
      else s += K.r(30, 132, X(p.ahora) - 30, 24, 'fc d', 3) + K.t((X(p.ahora) + 30) / 2, 149, '?', 's tm');
      s += K.l(30, 192, 310, 192, 'lm');
      for (let m = 400; m <= 600; m += 20) s += K.l(X(m), 192, X(m), 192 + (m % 100 ? 4 : 8), 'lm') + (m % 50 ? '' : K.t(X(m), 214, m, 's tm'));
      return s;
    },
    aviso: (v, p) => `Si antes era ${v.a}, al subir ${p.sube} % queda en ${N(v.a * (1 + p.sube / 100))}, no en ${p.ahora}. El ${p.sube} % se saca del precio de antes, no del de ahora.`,
    bien: (v, p) => `${p.ahora} ÷ ${N(1 + p.sube / 100)} = ${v.a}, y ${v.a} · ${N(1 + p.sube / 100)} = ${p.ahora}.`,
    lee: (v, p) => `$${v.a} \\cdot ${T(1 + p.sube / 100)} = ${T(v.a * (1 + p.sube / 100))}$`,
  });

  // 3.6 · Dos alzas seguidas: el total no es la suma de los porcentajes.
  const AL = { u: 1.2, rx: v => 40 + (v - 5) * 5 };
  const alzaBien = (v, p) => v.a < v.b && (100 + v.a) * (100 + v.b) === 100 * (100 + p.total);
  ensayo('alzas-encadenadas', {
    guia: [['drag', 'Mueve las dos perillas de las alzas y toca ▶ para aplicarlas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge las dos alzas y aplícalas.', alto: () => 238, ms: 2000, lanza: () => [312, 196],
    ini: () => ({ a: 5, b: 5 }),
    asas: () => [['a', 184], ['b', 216]].map(([k, y]) => ({ k, min: 5, max: 50, paso: 5, teclaH: true, cara: XG.asa.h, en: v => [AL.rx(v[k]), y], de: x => 5 + (x - 40) / 5 })),
    logra: alzaBien,
    resultado: (v, p) => `Con ${v.a} % y luego ${v.b} %, el precio pasó de 100 a ${N((100 + v.a) * (100 + v.b) / 100)}${v.a >= v.b ? ' (y la primera alza debía ser la menor)' : ''}.`,
    sol: p => ({ ...p.sol }), texto: p => `${p.sol.a} % y después ${p.sol.b} %`,
    aviso: (v, p) => `Las alzas no se suman: la segunda se saca del precio ya subido. Multiplica los dos factores y compara con ${N(1 + p.total / 100)}.`,
    bien: (v, p) => `${N(1 + v.a / 100)} · ${N(1 + v.b / 100)} = ${N(1 + p.total / 100)}: subió ${p.total} %, no ${v.a + v.b} %.`,
    lee: v => `$${T(1 + v.a / 100)} \\cdot ${T(1 + v.b / 100)} = ${T((100 + v.a) * (100 + v.b) / 10000)}$`,
    dib(v, K, p, t, mem) {
      const { u } = AL, x0 = 30, b1 = 100 + v.a * ease(tramo(t, 0, 0.5)), b2 = (100 + v.a) * (1 + v.b / 100 * ease(tramo(t, 0.5, 1)));
      const meta = 100 + p.total;
      let s = K.t(x0, 26, 'precio: 100', 's tm', 'start') + K.r(x0, 32, 100 * u, 16, 'fa', 3);
      s += K.l(x0 + meta * u, 24, x0 + meta * u, 136, 'lg d') + K.t(x0 + meta * u, 150, `meta: +${p.total} %`, 's tg');
      if (t > 0) {
        s += K.r(x0, 62, b1 * u, 16, 'fa', 3) + K.t(x0 + 4, 74, `+${v.a} %`, 's', 'start');
        if (t > 0.5) s += K.r(x0, 92, b2 * u, 16, t >= 1 && alzaBien(v, p) ? 'fo' : 'fg', 3) + K.t(x0 + 4, 104, `+${v.b} %`, 's', 'start');
      }
      mem.rastros.forEach(r => { const x = x0 + (100 + r.v.a) * (100 + r.v.b) / 100 * u; s += K.l(x, 88, x, 112, 'lf rastro'); });
      [['a', 184, 'primera'], ['b', 216, 'segunda']].forEach(([k, y, et]) => { s += K.l(40, y, 265, y, 'lm gr') + K.t(36, y + 4, et, 's tm', 'end') + K.t(AL.rx(v[k]), y - 12, `+${v[k]} %`, 's ta'); });
      return s;
    },
  });

  // 3.7 · En movimiento: la tirilla de la caja registradora sale hasta el total justo.
  const TI = { x: 80, u: 5.5 };
  XG.suelta('tirilla-caja', {
    guia: lanzaG('Saca la tirilla hasta el total y suelta: la caja la imprime.'),
    alto: 200, ms: 1300, pie: 'Saca la tirilla y suelta.',
    asa: () => ({ min: 1, max: 40, paso: 1, ini: 1, cara: XG.asa.h, en: L => [TI.x + L * TI.u, 104], de: px => (px - TI.x) / TI.u }),
    meta: t => t.r,
    dib(t, L, K, p, f) {
      const { x, u } = TI, X = x + L * u;
      let s = K.r(14, 64, 64, 82, 'fz', 8) + K.r(22, 72, 48, 20, 'fc', 3) + K.t(46, 86, f >= 1 ? N(L) : '…', 's');
      s += K.r(x, 96, L * u, 16, 'fc', 2);
      for (let m = 5; m <= 40; m += 5) s += K.l(x + m * u, 112, x + m * u, 118, 'lm') + (m % 10 ? '' : K.t(x + m * u, 134, m, 's tm'));
      if (f >= 1) s += K.t(Math.min(X, 320), 88, `total ${L} mil`, `s ${L === t.r ? 'to' : 'tf'}`, 'end');
      for (let i = 0; i < 5 * f; i++) s += K.l(x + 6, 100 + i * 2.4, Math.min(X - 4, x + 46), 100 + i * 2.4, 'ls');
      return s + K.t(170, 170, 'miles de pesos', 's tm');
    },
    falla: (t, L) => `La tirilla marcó ${L} mil. ${t.e}`,
    cuenta: t => `$${t.c}$`,
  });

  // =================================================================================== 4 · Orden de operaciones y despeje
  const calc = (ns, os) => {
    const n = [...ns], o = [...os];
    for (let i = 0; i < o.length;) if (o[i] === '×' || o[i] === '÷') { n.splice(i, 2, o[i] === '×' ? n[i] * n[i + 1] : n[i] / n[i + 1]); o.splice(i, 1); } else i++;
    return o.reduce((a, op, i) => (op === '+' ? a + n[i + 1] : a - n[i + 1]), n[0]);
  };
  const conPar = (p, l, r) => (l < r ? calc([...p.nums.slice(0, l), calc(p.nums.slice(l, r + 1), p.ops.slice(l, r)), ...p.nums.slice(r + 1)], [...p.ops.slice(0, l), ...p.ops.slice(r)]) : calc(p.nums, p.ops));

  // 4.1 · El paréntesis que se mueve: el recibo quedó mal porque nadie puso el paréntesis donde iba.
  const PM = { X: i => 50 + i * 80 };
  XG.tacto('parentesis-movil', {
    guia: guia('Arrastra cada paréntesis por encima o por debajo de los números.'),
    pie: 'Mueve los dos paréntesis.', alto: () => 230,
    ini: p => ({ l: 0, r: p.nums.length - 1 }),
    asas: p => [{ k: 'l', min: 0, max: p.nums.length - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PM.X(v.l) - 24, 58], de: x => (x + 24 - 50) / 80, limita: v => v.l < v.r },
      { k: 'r', min: 0, max: p.nums.length - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PM.X(v.r) + 24, 142], de: x => (x - 24 - 50) / 80, limita: v => v.l < v.r }],
    ok: (v, p) => conPar(p, v.l, v.r) === p.meta, sol: p => ({ ...p.sol }),
    texto: p => { const q = p.nums.map(String); q[p.sol.l] = `(${q[p.sol.l]}`; q[p.sol.r] = `${q[p.sol.r]})`; return q.map((x, i) => (i ? `${p.ops[i - 1].replace('-', '−')} ${x}` : x)).join(' '); },
    dib(v, K, p, f) {
      const { X } = PM;
      let s = K.r(14, 76, 312, 48, 'fc', 8);
      p.nums.forEach((n, i) => { s += K.t(X(i), 108, N(n), 'B') + (i < p.ops.length ? K.t(X(i) + 40, 106, p.ops[i].replace('-', '−'), 'b tm') : ''); });
      const par = (x, d) => `<path class="xl la gr" d="M${K.n(x + 6 * d)} 72 Q${K.n(x - 6 * d)} 100 ${K.n(x + 6 * d)} 128"/>`;
      s += par(X(v.l) - 24, 1) + par(X(v.r) + 24, -1) + K.l(X(v.l) - 24, 58, X(v.l) - 24, 72, 'lm') + K.l(X(v.r) + 24, 128, X(v.r) + 24, 142, 'lm');
      s += K.t(170, 30, `debía dar ${p.meta}`, 's tg');
      if (f) {
        const val = conPar(p, v.l, v.r), dentro = calc(p.nums.slice(v.l, v.r + 1), p.ops.slice(v.l, v.r));
        s += K.f(Math.min(1, f * 2), K.t(170, 178, `lo de adentro: ${N(dentro)}`, 's'));
        s += K.f(Math.max(0, f * 2 - 1), K.t(170, 204, `la cuenta da ${N(val)}`, `b ${val === p.meta ? 'to' : 'tf'}`));
      }
      return s;
    },
    aviso: (v, p) => `Con el paréntesis ahí, la cuenta da ${N(conPar(p, v.l, v.r))}, y debía dar ${p.meta}.`,
    bien: (v, p) => `Lo de adentro va primero: ${N(calc(p.nums.slice(v.l, v.r + 1), p.ops.slice(v.l, v.r)))}; después lo demás, y da ${p.meta}.`,
  });

  // 4.2 · La torre de capas: se escogen dos números; la torre resuelve por capas (× y ÷ antes que la resta).
  const TC = { ax: v => 40 + (v - 10) * 11, bx: v => 40 + (v - 1) * 40 };
  const torre = (v, p) => v.a - p.k / v.b * 2;
  ensayo('torre-de-capas', {
    guia: [['drag', 'Escoge los dos números con sus perillas y toca ▶: la torre opera por capas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge los dos números y lanza la torre.', alto: () => 246, ms: 2200, lanza: () => [312, 214],
    ini: () => ({ a: 10, b: 1 }),
    asas: () => [{ k: 'a', min: 10, max: 30, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TC.ax(v.a), 196], de: x => 10 + (x - 40) / 11 },
      { k: 'b', min: 1, max: 6, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TC.bx(v.b), 228], de: x => 1 + (x - 40) / 40 }],
    logra: (v, p) => Math.abs(torre(v, p) - p.meta) < 1e-9,
    resultado: (v, p) => `La torre hizo ${p.k} ÷ ${v.b} × 2 = ${N(p.k / v.b * 2)} y después ${v.a} − ${N(p.k / v.b * 2)} = ${N(torre(v, p))}.`,
    sol: () => ({ a: 20, b: 4 }), texto: () => 'por ejemplo, 20 y 4',
    aviso: (v, p) => `La resta va de última: primero ${p.k} ÷ b × 2, de izquierda a derecha, y eso se le quita al primero. Busca un b que divida bien al ${p.k}.`,
    bien: (v, p) => `${p.k} ÷ ${v.b} = ${N(p.k / v.b)}, por 2 da ${N(p.k / v.b * 2)}, y ${v.a} − ${N(p.k / v.b * 2)} = ${p.meta}.`,
    lee: (v, p) => `$${v.a} - ${p.k} \\div ${v.b} \\times 2 = ${T(torre(v, p))}$`,
    dib(v, K, p, t, mem) {
      const c1 = ease(tramo(t, 0, 0.5)), c2 = ease(tramo(t, 0.5, 1)), bien = Math.abs(torre(v, p) - p.meta) < 1e-9;
      let s = K.t(170, 22, `debe dar ${p.meta}`, 's tg');
      s += K.r(150, 42, 150, 34, c1 >= 1 ? 'fg' : 'fa', 6) + K.t(225, 65, c1 > 0.5 ? N(p.k / v.b * 2) : `${p.k} ÷ ${v.b} × 2`, 'b');
      s += K.t(306, 64, '1.ª', 's tm', 'start');
      const y2 = 96 - c2 * 18;
      s += K.r(40, y2, 260, 34, c2 >= 1 ? (bien ? 'fo' : 'ff') : 'fc', 6) + K.t(90, y2 + 23, c2 > 0.5 ? N(torre(v, p)) : `${v.a} −`, 'b');
      s += K.t(306, y2 + 22, '2.ª', 's tm', 'start');
      mem.rastros.forEach((r, j) => { s += K.t(40, 148 + j * 14, `probé ${N(r.v.a)} y ${N(r.v.b)}: dio ${N(torre(r.v, p))}`, 's tm rastro', 'start'); });
      s += K.l(40, 196, 260, 196, 'lm gr') + K.t(32, 200, 'a', 's ta', 'end') + K.t(TC.ax(v.a), 182, v.a, 's ta');
      s += K.l(40, 228, 240, 228, 'lm gr') + K.t(32, 232, 'b', 's ta', 'end') + K.t(TC.bx(v.b), 214, v.b, 's ta');
      return s;
    },
  });

  // 4.3 · Dos balanzas del taller: la misma caja en las dos; con lo que dice la primera se resuelve la segunda.
  const BT = { y1: 58, y2: 136, px: 130, L: 90, rx: v => 60 + (v - 1) * 16 };
  const pesos = (v, p) => [[p.b1[0] * v.w + p.b1[1], p.b1[2] * v.w + p.b1[3]], [p.b2[0] * v.w + v.o, p.b2[1]]];
  ensayo('balanza-del-taller', {
    guia: [['drag', 'Dale un peso a la caja y a la bola; toca ▶ para soltar las balanzas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge el peso de la caja y de la bola y suelta las balanzas.', alto: () => 250, ms: 1800, lanza: () => [306, 100],
    ini: () => ({ w: 1, o: 1 }),
    asas: () => [['w', 204], ['o', 230]].map(([k, y]) => ({ k, min: 1, max: 15, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [BT.rx(v[k]), y], de: x => 1 + (x - 60) / 16 })),
    logra: (v, p) => pesos(v, p).every(([a, b]) => a === b),
    resultado: (v, p) => { const [x, y] = pesos(v, p).map(([a, b]) => (a === b ? 'quedó derecha' : a > b ? 'bajó a la izquierda' : 'bajó a la derecha')); return `La de arriba ${x} y la de abajo ${y}.`; },
    sol: p => { const w = (p.b1[3] - p.b1[1]) / (p.b1[0] - p.b1[2]); return { w, o: p.b2[1] - p.b2[0] * w }; },
    texto: p => { const w = (p.b1[3] - p.b1[1]) / (p.b1[0] - p.b1[2]); return `caja de ${w} kg y bola de ${p.b2[1] - p.b2[0] * w} kg`; },
    aviso: () => 'La de arriba solo tiene cajas: quita una caja de cada lado y luego los kilos sueltos. Con la caja ya sabida, la de abajo da la bola.',
    bien: (v, p) => `Arriba: ${p.b1[0]} · ${v.w} + ${p.b1[1]} = ${p.b1[2] === 1 ? '' : `${p.b1[2]} · `}${v.w} + ${p.b1[3]}. Abajo: ${p.b2[0]} · ${v.w} + ${v.o} = ${p.b2[1]}.`,
    lee: (v, p) => `$${p.b1[0]}(${v.w}) + ${p.b1[1]} = ${p.b1[2] * v.w + p.b1[3]}$`,
    dib(v, K, p, t) {
      const ps = pesos(v, p);
      const bal = (y, [a, b], izq, der) => {
        const g = t > 0 ? Math.sign(a - b) * 9 * ease(t) * Math.PI / 180 : 0, L = [BT.px - BT.L * Math.cos(g), y + BT.L * Math.sin(g)], R = [BT.px + BT.L * Math.cos(g), y - BT.L * Math.sin(g)];
        let s = K.p([[BT.px - 10, y + 40], [BT.px + 10, y + 40], [BT.px, y + 3]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr');
        s += K.l(L[0], L[1], L[0], L[1] + 14, 'lm') + K.r(L[0] - 40, L[1] + 14, 80, 4, 'fz', 2) + izq(L[0], L[1] + 14);
        s += K.l(R[0], R[1], R[0], R[1] + 14, 'lm') + K.r(R[0] - 40, R[1] + 14, 80, 4, 'fz', 2) + der(R[0], R[1] + 14);
        if (t >= 1) s += K.t(BT.px, y - 8, a === b ? 'derecha' : 'inclinada', `s ${a === b ? 'to' : 'tf'}`);
        return s;
      };
      const cajas = (n, x, y) => Array.from({ length: n }, (_, i) => K.r(x - 36 + i * 14, y - 14, 12, 13, 'fa', 2) + K.t(x - 30 + i * 14, y - 4, 'x', 's')).join('');
      const kg = (k, x, y) => K.r(x + 8, y - 16, 28, 15, 'fz', 4) + K.t(x + 22, y - 5, k, 's tc');
      let s = bal(BT.y1, ps[0], (x, y) => cajas(p.b1[0], x, y) + kg(p.b1[1], x, y), (x, y) => cajas(p.b1[2], x, y) + kg(p.b1[3], x, y));
      s += bal(BT.y2, ps[1], (x, y) => cajas(p.b2[0], x, y) + K.c(x + 18, y - 8, 7, 'fG') + K.t(x + 18, y - 4, 'o', 's'), (x, y) => kg(p.b2[1], x - 14, y));
      [['w', 204, 'caja'], ['o', 230, 'bola']].forEach(([k, y, et]) => { s += K.l(60, y, 284, y, 'lm gr') + K.t(290, y + 4, et, 's tm', 'start') + K.t(BT.rx(v[k]) + 18, y - 8, `${v[k]} kg`, 's ta', 'start'); });
      return s;
    },
  });

  // 4.4 · La máquina que se ajusta: dos pruebas de la máquina; se arman sus dos números.
  const MQ = { xa: 130, xb: 210, ya: v => 206 - v * 10, yb: v => 160 - v * 6 };
  XG.tacto('maquina-ajusta', {
    guia: guia('Sube o baja las dos palancas de la máquina.'),
    pie: 'Mueve las dos palancas de la máquina.', alto: () => 236,
    ini: () => ({ a: 1, b: 0 }),
    asas: () => [{ k: 'a', min: 1, max: 9, paso: 1, cara: XG.asa.v, en: v => [MQ.xa, MQ.ya(v.a)], de: (x, y) => (206 - y) / 10 },
      { k: 'b', min: -9, max: 9, paso: 1, cara: XG.asa.v, en: v => [MQ.xb, MQ.yb(v.b)], de: (x, y) => (160 - y) / 6 }],
    ok: (v, p) => p.pruebas.every(([x, y]) => v.a * x + v.b === y),
    sol: p => { const [[x1, y1], [x2, y2]] = p.pruebas, a = (y2 - y1) / (x2 - x1); return { a, b: y1 - a * x1 }; },
    texto: p => { const [[x1, y1], [x2, y2]] = p.pruebas, a = (y2 - y1) / (x2 - x1); return `× ${a} y luego + ${P(y1 - a * x1)}`; },
    dib(v, K, p, f) {
      let s = K.r(70, 26, 190, 64, 'fz', 10) + K.r(96, 40, 66, 34, 'fc', 6) + K.t(129, 63, `× ${v.a}`, 'b ta') + K.r(176, 40, 66, 34, 'fc', 6) + K.t(209, 63, `+ ${P(v.b)}`, 'b ta');
      s += K.l(MQ.xa, MQ.ya(1), MQ.xa, MQ.ya(9), 'lm gr') + K.l(MQ.xb, MQ.yb(9), MQ.xb, MQ.yb(-9), 'lm gr') + K.l(MQ.xb - 6, MQ.yb(0), MQ.xb + 6, MQ.yb(0), 'lm');
      s += K.t(MQ.xa - 16, MQ.ya(5), 'por', 's tm', 'end') + K.t(MQ.xb - 16, MQ.yb(0) + 4, 'más', 's tm', 'end');
      s += K.t(298, 112, 'pruebas', 's tm');
      p.pruebas.forEach(([x, y], i) => {
        const yy = 140 + i * 50, sale = v.a * x + v.b, bien = sale === y;
        s += K.r(264, yy - 14, 68, 38, 'fc', 6) + K.t(298, yy + 2, `${x} → ${y}`, 's');
        if (f) s += K.f(f, K.t(298, yy + 18, `sale ${N(sale)}`, `s ${bien ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => { const [x, y] = p.pruebas.find(([a, b]) => v.a * a + v.b !== b) || p.pruebas[0]; return `Con ${x}: ${v.a} · ${x} + ${P(v.b)} = ${N(v.a * x + v.b)}, y la prueba dice ${y}.`; },
    bien: (v, p) => p.pruebas.map(([x, y]) => `${v.a} · ${x} + ${P(v.b)} = ${y}`).join('; ') + ': la máquina cumple las dos pruebas.',
    vivo: v => `$${v.a}x + (${v.b})$`,
  });

  // 4.5 · Dos calculadoras: una opera en el orden en que se escribe y otra respeta el orden. Se reconstruye lo que se tecleó.
  const DC = { xa: 92, xb: 186, Y: d => 128 - d * 8 };
  XG.tacto('dos-calculadoras', {
    guia: guia('Gira las dos cifras con sus perillas hasta que las dos pantallas cuadren.'),
    pie: 'Mueve las dos cifras.', alto: () => 250,
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [['a', DC.xa], ['b', DC.xb]].map(([k, x]) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, en: v => [x + 30, DC.Y(v[k])], de: (px, y) => (128 - y) / 8 })),
    ok: (v, p) => (v.a + v.b) * p.op === p.mala && v.a + v.b * p.op === p.buena,
    sol: p => { const s = p.mala / p.op, b = (p.buena - s) / (p.op - 1); return { a: s - b, b }; },
    texto: p => { const s = p.mala / p.op, b = (p.buena - s) / (p.op - 1); return `${s - b} y ${b}`; },
    dib(v, K, p, f) {
      let s = K.r(40, 26, 260, 58, 'fc', 8) + K.t(170, 20, 'lo que se tecleó', 's tm');
      [['a', DC.xa], ['b', DC.xb]].forEach(([k, x]) => { s += K.r(x - 18, 34, 36, 42, 'fa', 6) + K.t(x, 64, v[k], 'B') + K.l(x + 30, DC.Y(0), x + 30, DC.Y(9), 'lm'); });
      s += K.t((DC.xa + DC.xb) / 2, 62, '+', 'b') + K.t(DC.xb + 66, 62, `× ${p.op}`, 'b');
      const pant = (x, et, val, mio) => K.r(x, 150, 130, 66, 'fz', 10) + K.r(x + 10, 158, 110, 30, 'fc', 4) + K.t(x + 110, 180, val, 'b', 'end') + K.t(x + 65, 206, et, 's tc') + (f ? K.f(f, K.t(x + 65, 236, `con tus cifras: ${N(mio)}`, `s ${mio === val ? 'to' : 'tf'}`)) : '');
      s += pant(28, 'en el orden escrito', p.mala, (v.a + v.b) * p.op) + pant(182, 'respeta el orden', p.buena, v.a + v.b * p.op);
      return s;
    },
    aviso: (v, p) => `En el orden escrito: (${v.a} + ${v.b}) × ${p.op} = ${(v.a + v.b) * p.op}. Respetando el orden: ${v.a} + ${v.b} × ${p.op} = ${v.a + v.b * p.op}.`,
    bien: (v, p) => `(${v.a} + ${v.b}) × ${p.op} = ${p.mala} y ${v.a} + ${v.b} × ${p.op} = ${p.buena}: la primera suma antes de multiplicar.`,
    vivo: (v, p) => `$${v.a} + ${v.b} \\times ${p.op}$`,
  });

  // 4.6 · El marco: una fórmula con paréntesis y dos medidas que se llevan algo.
  const MF = { x: 40, y: 206, ux: 20, uy: 15 };
  XG.tacto('marco-formula', {
    guia: guia('Arrastra la esquina del marco para cambiar el largo y el ancho.'),
    pie: 'Arrastra la esquina del marco.', alto: () => 236,
    ini: () => ({ a: 4, b: 3 }),
    asas: () => [{ k: ['a', 'b'], min: [1, 1], max: [12, 10], paso: 1, cara: XG.asa.xy, en: v => [MF.x + v.a * MF.ux, MF.y - v.b * MF.uy], de: (x, y) => [(x - MF.x) / MF.ux, (MF.y - y) / MF.uy] }],
    ok: (v, p) => 2 * (v.a + v.b) + p.fijo === p.total && v.a - v.b === p.dif,
    sol: p => { const sa = (p.total - p.fijo) / 2; return { a: (sa + p.dif) / 2, b: (sa - p.dif) / 2 }; },
    texto: p => { const sa = (p.total - p.fijo) / 2; return `${(sa + p.dif) / 2} de largo y ${(sa - p.dif) / 2} de ancho`; },
    dib(v, K, p, f) {
      const { x, y, ux, uy } = MF, w = v.a * ux, h = v.b * uy;
      let s = K.r(x, y - h, w, h, 'fg', 2) + K.r(x + 6, y - h + 6, Math.max(0, w - 12), Math.max(0, h - 12), 'fc', 1);
      s += K.t(x + w / 2, y + 18, `largo ${v.a}`, 's ta') + K.t(x + 10, y - h - 8, `ancho ${v.b}`, 's ta', 'start');
      s += K.t(330, 18, `precio = 2 · (largo + ancho) + ${p.fijo}`, 's tm', 'end');
      if (f) { const c = 2 * (v.a + v.b) + p.fijo, ok = c === p.total && v.a - v.b === p.dif; s += K.f(f, K.t(330, 36, `= 2 · ${v.a + v.b} + ${p.fijo} = ${c}`, `s ${ok ? 'to' : 'tf'}`, 'end')); }
      return s;
    },
    aviso: (v, p) => { const c = 2 * (v.a + v.b) + p.fijo; return c !== p.total ? `Con ${v.a} y ${v.b}: 2 · (${v.a} + ${v.b}) + ${p.fijo} = ${c}, y debía costar ${p.total}. El 2 multiplica a la suma entera.` : `El precio sirve, pero el largo debe pasarle al ancho en ${p.dif}.`; },
    bien: (v, p) => `${p.total} − ${p.fijo} = ${p.total - p.fijo}; la mitad, ${(p.total - p.fijo) / 2}, es largo + ancho: ${v.a} + ${v.b}, que se llevan ${p.dif}.`,
    vivo: (v, p) => `$2 \\cdot (${v.a} + ${v.b}) + ${p.fijo}$`,
  });

  // 4.7 · En movimiento: la grúa baja la caja con su peso y la balanza dice si la ecuación se cumple.
  const GR = { x: v => 60 + v * 15, px: 200, py: 168 };
  const lado = (t, x) => (x * t.m + t.s) / t.d;
  XG.suelta('grua-balanza', {
    guia: lanzaG('Corre la pesa por el brazo de la grúa hasta el valor de x y suelta.'),
    alto: 232, ms: 1700, pie: 'Corre la pesa por el brazo y suelta.',
    asa: () => ({ min: 0, max: 15, paso: 1, ini: 0, cara: XG.asa.h, en: x => [GR.x(x), 40], de: px => (px - 60) / 15 }),
    meta: t => (t.R * t.d - t.s) / t.m,
    dib(t, x, K, p, f) {
      const baja = ease(tramo(f, 0, 0.5)), d = lado(t, x) - t.R, g = f > 0.5 ? Math.sign(d) * 9 * ease(tramo(f, 0.5, 1)) * Math.PI / 180 : 0;
      let s = K.l(40, 40, 300, 40, 'lm gr') + K.l(40, 40, 40, 222, 'lm gr');
      for (let k = 0; k <= 15; k++) s += K.l(GR.x(k), 44, GR.x(k), 48 + (k % 5 ? 0 : 4), 'lm') + (k % 5 ? '' : K.t(GR.x(k), 64, k, 's tm'));
      const L = [GR.px - 80 * Math.cos(g), GR.py + 80 * Math.sin(g)], R = [GR.px + 80 * Math.cos(g), GR.py - 80 * Math.sin(g)];
      s += K.p([[GR.px - 10, 214], [GR.px + 10, 214], [GR.px, GR.py + 3]], 'fz') + K.l(L[0], L[1], R[0], R[1], 'la gr');
      s += K.r(L[0] - 44, L[1] - 26, 88, 24, 'fc', 6) + K.t(L[0], L[1] - 9, t.e, 's');
      s += K.r(R[0] - 20, R[1] - 24, 40, 22, 'fz', 6) + K.t(R[0], R[1] - 8, t.R, 's tc');
      const cy = 78 + baja * (L[1] - 110);
      if (f > 0) s += K.l(L[0], 40, L[0], cy, 'lm') + K.r(L[0] - 14, cy, 28, 24, 'fa', 3) + K.t(L[0], cy + 16, `x = ${x}`, 's');
      if (f >= 1) s += K.t(GR.px, GR.py - 60, d === 0 ? 'se cumple' : 'no se cumple', `s ${d === 0 ? 'to' : 'tf'}`);
      return s;
    },
    falla: (t, x) => `Con x = ${x} el lado izquierdo vale ${N(lado(t, x))} y el derecho ${t.R}. Deshaz las operaciones en orden contrario.`,
    cuenta: t => `$${t.c}$`,
  });

  // El armazón XG.tacto anima la escena con `vive`, pero no lo anota en GAMES: se anota aquí para que se sepa qué juegos se mueven.
  ['ciudad-mas-fria', 'tanque-del-pasado', 'buzo-y-cometa', 'jarras-iguales'].forEach(g => { if (GAMES[g]) GAMES[g].vive = true; });

  return { N, P, calc, conPar, saldos, lleva };
})();
