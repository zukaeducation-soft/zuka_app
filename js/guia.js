// Guía «Cómo se juega» (spec 2026-11-16-guia-y-colores): antes de cada ejercicio o juego que el estudiante ve por
// primera vez sale una tarjeta con un primer ejemplo animado: una mano hace el gesto (tocar, arrastrar, girar,
// mantener, lanzar…) sobre una escena pequeña con fichas del propio juego. Después queda el botón «Cómo se juega»
// junto a la pista. Los pasos de cada juego están en GUIDES; las escenas, en GUIDE_SCENES (dibujadas en un lienzo
// con la paleta de los juegos, así sirven en tema claro y oscuro).
//   guideSteps(ex) → [[escena, texto, opciones]]      openGuide(ex, { auto })      guideButton(ex) → html

const GUIDE_MS = 3600;   // lo que dura una vuelta de la animación de un paso
const GUIDE_W = 300, GUIDE_H = 150;   // tamaño de diseño de la escena

const gEase = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const gSeg = (t, a, b) => gEase((t - a) / (b - a));
const gMix = (a, b, u) => a + (b - a) * u;

function gBox(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
}
function gText(ctx, txt, x, y, size, col, maxW = 280, weight = 700) {
  txt = String(txt);
  // Con matemática (a⁻³, 3/4, √12, $…$) se dibuja como fórmula.
  if (typeof formulaWanted === 'function' && formulaWanted(txt)) { ctx.fillStyle = col; drawFormulaCtx(ctx, txt, x, y + 1, { size, maxW, weight, align: 'center' }); return; }
  ctx.font = `${weight} ${size}px ${gameFont()}, system-ui, sans-serif`;
  const w = ctx.measureText(txt).width || 0;
  if (w > maxW) ctx.font = `${weight} ${Math.max(8, size * maxW / w)}px ${gameFont()}, system-ui, sans-serif`;
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y + 1);
}
// Ficha centrada en (x, y) con labio; sin relleno propio usa la tarjeta del tema con borde.
function gTile(ctx, C, x, y, w, h, txt, fill, o = {}) {
  const f = fill || C.card, r = o.r ?? 8;
  if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 1.5; gBox(ctx, x - w / 2 - 3, y - h / 2 - 3, w + 6, h + 8, r + 3); ctx.stroke(); }
  ctx.fillStyle = fill ? shade(f, 0.74) : C.line; gBox(ctx, x - w / 2, y - h / 2 + 2, w, h, r); ctx.fill();
  ctx.fillStyle = f; gBox(ctx, x - w / 2, y - h / 2, w, h, r); ctx.fill();
  if (!fill) { ctx.strokeStyle = C.line; ctx.lineWidth = 1; gBox(ctx, x - w / 2, y - h / 2, w, h, r); ctx.stroke(); }
  if (txt != null && txt !== '') gText(ctx, txt, x, y, o.size ?? 16, fill ? inkOn(f, C.ink) : C.ink, w - 8);
}
function gPill(ctx, C, txt, x, y, col, size = 12) {
  ctx.font = `700 ${size}px ${gameFont()}, system-ui, sans-serif`;
  const w = Math.min(280, (ctx.measureText(String(txt)).width || 40) + 18), h = size + 11;
  ctx.fillStyle = col; gBox(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
  gText(ctx, txt, x, y, size, inkOn(col, C.ink), w - 10);
}
function gSlot(ctx, C, x, y, w, h, col, solid) {
  ctx.strokeStyle = col || C.mute; ctx.lineWidth = solid ? 2.5 : 1.5;
  if (!solid) ctx.setLineDash([4, 4]);
  gBox(ctx, x - w / 2, y - h / 2, w, h, 10); ctx.stroke(); ctx.setLineDash([]);
}
const gDark = C => inkOn(C.bg) === '#FFFFFF';
// La mano: un índice que señala, con los otros dedos doblados y el pulgar a un lado; la yema queda en (x, y).
// Crema con borde azul noche (se ve sobre cualquier tema y cualquier ficha). Al presionar se encoge un poco y
// salen rayitas alrededor de la punta, además de la onda.
function gHand(ctx, C, x, y, down, pulse = 0) {
  const hot = gDark(C) ? C.sun : C.coral;
  if (down) {
    ctx.strokeStyle = hot; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.85 - 0.6 * pulse;
    ctx.beginPath(); ctx.arc(x, y, 12 + 12 * pulse, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = 1;
  }
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.36); ctx.scale(down ? 0.8 : 0.86, down ? 0.8 : 0.86);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (down) {
    ctx.strokeStyle = hot; ctx.lineWidth = 3;
    for (const a of [-2.75, -2.1, -1.57, -1.04, -0.39]) {
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10 - 1); ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16 - 1); ctx.stroke();
    }
  }
  ctx.fillStyle = '#FFF4E2'; ctx.strokeStyle = '#1D2052'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-4.5, 1); ctx.arc(0, 1, 4.5, Math.PI, 0);                 // punta del índice
  ctx.lineTo(4.5, 14); ctx.arc(9, 14, 4.5, Math.PI, 0);                // nudillo del medio
  ctx.lineTo(13.5, 16); ctx.arc(17.5, 16, 4, Math.PI, 0);              // anular
  ctx.lineTo(21.5, 19); ctx.arc(25, 19, 3.5, Math.PI, 0);              // meñique
  ctx.lineTo(28.5, 30); ctx.bezierCurveTo(28.5, 42, 19, 46, 10, 46);   // canto de la mano
  ctx.bezierCurveTo(3, 46, -1, 42, -5, 37);                            // base
  ctx.lineTo(-14, 27); ctx.bezierCurveTo(-18, 22, -12, 17, -8, 21);    // pulgar
  ctx.lineTo(-4.5, 25); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.lineWidth = 2;                                                    // separación entre los dedos doblados
  ctx.beginPath(); ctx.moveTo(4.5, 14); ctx.lineTo(4.5, 23); ctx.moveTo(13.5, 16); ctx.lineTo(13.5, 24); ctx.moveTo(21.5, 19); ctx.lineTo(21.5, 25); ctx.stroke();
  ctx.restore();
}
// Mano que va de un punto a otro: u en 0…1.
const gGo = (a, b, u) => [gMix(a[0], b[0], u), gMix(a[1], b[1], u)];
function gHeart(ctx, x, y, s, col) {
  ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x - s * 0.42, y - s * 0.2, s * 0.5, 0, 6.2832); ctx.arc(x + s * 0.42, y - s * 0.2, s * 0.5, 0, 6.2832); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * 0.9, y + s * 0.05); ctx.lineTo(x + s * 0.9, y + s * 0.05); ctx.lineTo(x, y + s); ctx.closePath(); ctx.fill();
}

const GUIDE_SCENES = {
  // Tocar fichas: o = { items: [etiquetas], pick: [índices en orden] }
  tap(ctx, C, t, o) {
    const items = o.items || ['A', 'B', 'C'], picks = [].concat(o.pick ?? 0), n = items.length, gap = 8;
    const w = Math.min(n === 1 ? 150 : 70, (284 - (n - 1) * gap) / n), x0 = 150 - (n * w + (n - 1) * gap) / 2 + w / 2, y = 58;
    const X = i => x0 + i * (w + gap), m = picks.length, span = 0.82 / m, on = new Set();
    let h = [150, 138], down = false, pulse = 0;
    picks.forEach((pi, k) => {
      const a = 0.05 + k * span;
      if (t < a) return;
      const from = k ? [X(picks[k - 1]) + w * 0.24, y + 17] : [150, 138];
      h = gGo(from, [X(pi) + w * 0.24, y + 17], gSeg(t, a, a + span * 0.5));   // la yema toca abajo a la derecha: no tapa el rótulo
      const pr = (t - (a + span * 0.55)) / (span * 0.3);
      down = pr >= 0 && pr <= 1; pulse = Math.max(0, Math.min(1, pr));
      if (pr >= 0) on.has(pi) && o.toggle ? on.delete(pi) : on.add(pi);
    });
    items.forEach((s, i) => gTile(ctx, C, X(i), y, w, 46, s, on.has(i) ? C.mint : null, { ring: on.has(i) ? C.ok : null, size: 17 }));
    gHand(ctx, C, h[0], h[1], down, pulse);
  },
  // Arrastrar una ficha a una casilla: o = { tile, slot, cord (cuerda entre dos etiquetas), dot (se arrastra un punto) }
  drag(ctx, C, t, o) {
    const A = [76, 104], B = [222, 50], u = gSeg(t, 0.3, 0.68), placed = t > 0.7;
    const pos = [gMix(A[0], B[0], u), gMix(A[1], B[1], u) - Math.sin(Math.PI * u) * 12];
    if (o.dot) {
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(30 + i * 40, 18); ctx.lineTo(30 + i * 40, 132); ctx.stroke(); }
      for (let j = 0; j <= 3; j++) { ctx.beginPath(); ctx.moveTo(30, 18 + j * 38); ctx.lineTo(270, 18 + j * 38); ctx.stroke(); }
      ctx.strokeStyle = placed ? C.ok : C.mute; ctx.lineWidth = 2; ctx.setLineDash(placed ? [] : [4, 4]);
      ctx.beginPath(); ctx.arc(B[0], B[1], 15, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = C.sky; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(pos[0], pos[1]); ctx.stroke();
      ctx.fillStyle = C.sky; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.arc(pos[0], pos[1], 17, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(pos[0], pos[1], 9, 0, 6.2832); ctx.fill();
    } else if (o.cord) {
      gTile(ctx, C, A[0], A[1], 84, 40, o.tile ?? 'A', C.sky);
      gTile(ctx, C, B[0], B[1], 84, 40, o.slot ?? 'B', null, { ring: placed ? C.ok : null });
      gTile(ctx, C, B[0], 112, 84, 40, o.other ?? '…', null);
      ctx.strokeStyle = placed ? C.ok : C.coral; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(A[0] + 42, A[1]); ctx.lineTo(placed ? B[0] - 42 : pos[0], placed ? B[1] : pos[1]); ctx.stroke();
    } else {
      gSlot(ctx, C, B[0], B[1], 92, 46, placed ? C.ok : C.mute, placed);
      if (o.slot) gText(ctx, o.slot, B[0], B[1] + 36, 12, C.mute, 130);
      gSlot(ctx, C, A[0], A[1], 84, 40, C.line);
      gTile(ctx, C, pos[0], pos[1], 84, 40, o.tile ?? '5', C.sky, { size: 16 });
    }
    const pre = gSeg(t, 0.04, 0.24), h = t < 0.26 ? gGo([150, 140], [A[0], A[1] + 12], pre) : t < 0.74 ? [pos[0], pos[1] + 12] : gGo([B[0], B[1] + 12], [B[0] + 22, B[1] + 40], gSeg(t, 0.74, 0.9));
    gHand(ctx, C, h[0], h[1], t > 0.24 && t < 0.72, gSeg(t, 0.24, 0.34));
  },
  // Botones − / +: o = { from, to, label }
  step(ctx, C, t, o) {
    const from = o.from ?? 2, to = o.to ?? 4, dir = to >= from ? 1 : -1, n = Math.max(1, Math.min(3, Math.abs(to - from)));
    let done = 0, down = false, pulse = 0;
    for (let k = 0; k < n; k++) { const a = 0.24 + k * 0.19, pr = (t - a) / 0.1; if (pr >= 0) done = k + 1; if (pr >= 0 && pr <= 1) { down = true; pulse = pr; } }
    const v = from + dir * done, y = 98,   /* cada toque suma o resta uno */ bx = 150 + dir * 68;
    const shown = Math.min(12, Math.abs(v)), bw = 16, x0 = 150 - (shown * (bw + 4) - 4) / 2;
    for (let i = 0; i < shown; i++) { ctx.fillStyle = i >= Math.min(12, Math.abs(from)) ? C.mint : C.sky; gBox(ctx, x0 + i * (bw + 4), 30, bw, 26, 5); ctx.fill(); }
    ctx.fillStyle = C.card; ctx.strokeStyle = C.line; ctx.lineWidth = 2; gBox(ctx, 60, y - 20, 180, 40, 14); ctx.fill(); ctx.stroke();
    for (const s of [-1, 1]) {
      const hot = s === dir && down;
      ctx.fillStyle = hot ? C.mint : C.sky; ctx.beginPath(); ctx.arc(150 + s * 68, y, 14, 0, 6.2832); ctx.fill();
      gText(ctx, s < 0 ? '−' : '+', 150 + s * 68, y - 1, 20, inkOn(hot ? C.mint : C.sky, C.ink));
    }
    gText(ctx, negTxt(v), 150, y, 20, C.ink, 80);
    if (o.label) gText(ctx, o.label, 150, y + 34, 12, C.mute, 200);
    const h = gGo([150, 142], [bx, y + 12], gSeg(t, 0.04, 0.2));
    gHand(ctx, C, h[0], h[1], down, pulse);
  },
  // Deslizar una perilla (o.vert: subir una barra): o = { label }
  slide(ctx, C, t, o) {
    const u = gSeg(t, 0.28, 0.7), down = t > 0.22 && t < 0.74;
    let k;
    if (o.vert) {
      const base = 126, hgt = gMix(34, 88, u), goal = base - 88;
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(60, base); ctx.lineTo(240, base); ctx.stroke();
      ctx.fillStyle = C.line; gBox(ctx, 84, base - 60, 40, 60, 6); ctx.fill();
      ctx.strokeStyle = C.mute; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(150, goal); ctx.lineTo(230, goal); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = t > 0.7 ? C.mint : C.sky; gBox(ctx, 170, base - hgt, 40, hgt, 6); ctx.fill();
      k = [190, base - hgt];
    } else {
      const x0 = 46, x1 = 254, y = 84, x = gMix(x0 + 30, x1 - 44, u);
      ctx.lineCap = 'round'; ctx.strokeStyle = C.line; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      ctx.strokeStyle = C.sky; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x, y); ctx.stroke();
      ctx.strokeStyle = C.mute; ctx.lineWidth = 1.5;
      for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(x0 + i * 26, y + 12); ctx.lineTo(x0 + i * 26, y + 18); ctx.stroke(); }
      if (o.label) gPill(ctx, C, o.label, x, y - 30, t > 0.7 ? C.mint : C.sky);
      k = [x, y];
    }
    ctx.fillStyle = C.cream; ctx.strokeStyle = C.night; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(k[0], k[1], 11, 0, 6.2832); ctx.fill(); ctx.stroke();
    const h = t < 0.24 ? gGo([150, 142], [k[0], k[1] + 12], gSeg(t, 0.04, 0.22)) : [k[0], k[1] + 12];
    gHand(ctx, C, h[0], h[1], down, gSeg(t, 0.22, 0.32));
  },
  // Girar alrededor de un centro (ruedas, agujas, brújulas).
  turn(ctx, C, t) {
    const cx = 150, cy = 80, r = 50, a0 = -0.25, a = gMix(a0, -2.1, gSeg(t, 0.28, 0.7));
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.stroke();
    for (let i = 0; i < 12; i++) { const b = i * 0.5236; ctx.beginPath(); ctx.moveTo(cx + Math.cos(b) * (r - 5), cy + Math.sin(b) * (r - 5)); ctx.lineTo(cx + Math.cos(b) * r, cy + Math.sin(b) * r); ctx.stroke(); }
    ctx.fillStyle = C.sky; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r - 8, a, a0); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = C.mute; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r); ctx.stroke();
    const k = [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    ctx.strokeStyle = C.sky; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(k[0], k[1]); ctx.stroke();
    ctx.fillStyle = C.cream; ctx.strokeStyle = C.night; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(k[0], k[1], 10, 0, 6.2832); ctx.fill(); ctx.stroke();
    const h = t < 0.24 ? gGo([230, 140], [k[0], k[1] + 12], gSeg(t, 0.04, 0.22)) : [k[0], k[1] + 12];
    gHand(ctx, C, h[0], h[1], t > 0.22 && t < 0.74, gSeg(t, 0.22, 0.32));
  },
  // Mantener presionado y soltar a tiempo.
  hold(ctx, C, t) {
    const u = gSeg(t, 0.24, 0.66), down = t > 0.2 && t < 0.68, x = 96, base = 126, top = 24, lvl = gMix(8, 62, u);
    ctx.fillStyle = t > 0.68 ? C.mint : C.sky; gBox(ctx, x - 26, base - lvl, 52, lvl, 4); ctx.fill();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 28, top); ctx.lineTo(x - 28, base); ctx.lineTo(x + 28, base); ctx.lineTo(x + 28, top); ctx.stroke();
    ctx.strokeStyle = C.coral; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x - 38, base - 62); ctx.lineTo(x + 38, base - 62); ctx.stroke(); ctx.setLineDash([]);
    gTile(ctx, C, 200, 70, 108, 40, down ? 'presionado…' : t > 0.68 ? '¡suelta!' : 'mantén', down ? C.mint : C.sky, { size: 14 });
    const h = gGo([226, 144], [226, 88], gSeg(t, 0.04, 0.2));
    gHand(ctx, C, h[0], t > 0.72 ? h[1] + 14 * gSeg(t, 0.72, 0.85) : h[1], down, (t * 5) % 1);
  },
  // Lanzar: deslizar hacia el blanco, o (o.back) estirar hacia atrás y soltar.
  fling(ctx, C, t, o) {
    const fly = gSeg(t, 0.5, 0.82);
    if (o.back) {
      const F = [96, 100], pull = gSeg(t, 0.2, 0.46), P = t < 0.5 ? [gMix(F[0], 56, pull), gMix(F[1] - 6, 120, pull)] : [gMix(56, 244, fly), gMix(120, 112, fly) - Math.sin(Math.PI * fly) * 78];
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, 126); ctx.lineTo(276, 126); ctx.stroke();
      ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.strokeStyle = C.mute; ctx.beginPath(); ctx.moveTo(F[0], 126); ctx.lineTo(F[0], F[1]); ctx.moveTo(F[0], F[1]); ctx.lineTo(F[0] - 10, F[1] - 18); ctx.moveTo(F[0], F[1]); ctx.lineTo(F[0] + 10, F[1] - 18); ctx.stroke();
      if (t < 0.5) { ctx.strokeStyle = C.coral; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(F[0] - 10, F[1] - 18); ctx.lineTo(P[0], P[1]); ctx.lineTo(F[0] + 10, F[1] - 18); ctx.stroke(); }
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(244, 126); ctx.lineTo(244, 92); ctx.stroke();
      ctx.fillStyle = fly >= 1 ? C.ok : C.coral; ctx.beginPath(); ctx.moveTo(244, 92); ctx.lineTo(266, 99); ctx.lineTo(244, 106); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(P[0], P[1], 8, 0, 6.2832); ctx.fill();
      if (t > 0.2 && t < 0.5) gPill(ctx, C, `estirón ${Math.round(1 + pull * 3)}`, 76, 34, C.sky, 11);
      const h = t < 0.2 ? gGo([150, 142], [F[0], F[1] + 8], gSeg(t, 0.04, 0.18)) : t < 0.5 ? [P[0], P[1] + 12] : [56, 132];
      gHand(ctx, C, h[0], h[1], t > 0.18 && t < 0.5, gSeg(t, 0.18, 0.28));
    } else {
      const S0 = [120, 118], T = [214, 40], sw = gSeg(t, 0.2, 0.46), P = t < 0.5 ? S0 : [gMix(S0[0], T[0], fly), gMix(S0[1], T[1], fly) - Math.sin(Math.PI * fly) * 26];
      [[86, '12'], [214, '30']].forEach(([x, s]) => {
        const hit = x === 214 && fly >= 1;
        ctx.strokeStyle = hit ? C.ok : C.coral; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, 44, 26, 8, 0, 0, 6.2832); ctx.stroke();
        gText(ctx, s, x, 24, 14, C.ink);
      });
      if (t > 0.2 && t < 0.5) { ctx.strokeStyle = C.mute; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(S0[0], S0[1]); ctx.lineTo(gMix(S0[0], T[0], sw * 0.5), gMix(S0[1], T[1], sw * 0.5)); ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(P[0], P[1], 11, 0, 6.2832); ctx.fill();
      const h = t < 0.2 ? gGo([150, 144], [S0[0], S0[1] + 12], gSeg(t, 0.04, 0.18)) : t < 0.5 ? [gMix(S0[0], T[0], sw * 0.5), gMix(S0[1], T[1], sw * 0.5) + 12] : [167, 91];
      gHand(ctx, C, h[0], h[1], t > 0.18 && t < 0.48, gSeg(t, 0.18, 0.28));
    }
  },
  // Deslizar: una tarjeta a un lado, un tablero de fichas (o.board) o un corte (o.cut).
  swipe(ctx, C, t, o) {
    const u = gSeg(t, 0.26, 0.62);
    if (o.board) {
      const s = 40, x0 = 150 - 2 * s, y = 58, done = t > 0.62;
      for (let i = 0; i < 4; i++) gSlot(ctx, C, x0 + s / 2 + i * s, y, s - 6, s - 6, C.line);
      if (!done) { gTile(ctx, C, gMix(x0 + s / 2, x0 + 3.5 * s, u), y, s - 8, s - 8, '5', C.sky); gTile(ctx, C, gMix(x0 + 2.5 * s, x0 + 3.5 * s, u), y, s - 8, s - 8, '5', C.sky); }
      else gTile(ctx, C, x0 + 3.5 * s, y, s - 8, s - 8, '10', C.mint, { ring: C.ok });
      const h = t < 0.24 ? gGo([150, 142], [100, 112], gSeg(t, 0.04, 0.22)) : [gMix(100, 200, u), 112];
      ctx.strokeStyle = C.mute; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(100, 104); ctx.lineTo(h[0], 104); ctx.stroke(); ctx.setLineDash([]);
      gHand(ctx, C, h[0], h[1], t > 0.22 && t < 0.64, gSeg(t, 0.22, 0.32));
    } else if (o.cut) {
      const cut = t > 0.5, d = cut ? 3 * gSeg(t, 0.5, 0.7) : 0;
      gPill(ctx, C, o.ref ?? '2/3', 150, 22, C.sky, 13);
      if (cut) { gTile(ctx, C, 104 - d, 76 - d / 2, 30, 40, '', C.mint); gTile(ctx, C, 138 + d, 76 + d / 2, 30, 40, '', C.mint); gText(ctx, o.good ?? '4/6', 121, 76, 16, inkOn(C.mint, C.ink)); }
      else gTile(ctx, C, 121, 76, 64, 40, o.good ?? '4/6', null);
      gTile(ctx, C, 236, 104, 64, 40, o.bad ?? '3/5', null);
      const a = [70, 112], b = [168, 44], h = t < 0.24 ? gGo([150, 144], a, gSeg(t, 0.04, 0.22)) : gGo(a, b, u);
      if (t > 0.24) { ctx.strokeStyle = gDark(C) ? C.sun : C.coral; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(h[0], h[1]); ctx.stroke(); }
      gHand(ctx, C, h[0], h[1] + 12, t > 0.22 && t < 0.64, gSeg(t, 0.22, 0.32));
    } else {
      const x = gMix(150, 196, u), rot = 0.14 * u;
      gPill(ctx, C, o.left ?? '← una', 62, 22, C.line, 12); gPill(ctx, C, o.right ?? 'otra →', 238, 22, t > 0.62 ? C.mint : C.line, 12);
      ctx.save(); ctx.translate(x, 84); ctx.rotate(rot); gTile(ctx, C, 0, 0, 96, 60, o.card ?? '…', null, { size: 15 }); ctx.restore();
      const h = t < 0.24 ? gGo([150, 146], [172, 108], gSeg(t, 0.04, 0.22)) : [x + 22, 108];
      gHand(ctx, C, h[0], h[1], t > 0.22 && t < 0.64, gSeg(t, 0.22, 0.32));
    }
  },
  // Trazar un camino por puntos: o = { labels }
  trace(ctx, C, t, o) {
    const L = o.labels || ['1', '2', '3'], P = [[62, 104], [150, 44], [238, 100]], trap = [150, 112];
    const u = gSeg(t, 0.22, 0.74) * 2, cur = u <= 1 ? gGo(P[0], P[1], u) : gGo(P[1], P[2], u - 1), go = t > 0.2;
    if (go) { ctx.strokeStyle = C.sky; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); if (u > 1) ctx.lineTo(P[1][0], P[1][1]); ctx.lineTo(cur[0], cur[1]); ctx.stroke(); }
    gTile(ctx, C, trap[0], trap[1], 38, 34, o.trap ?? '✕', null, { size: 14 });
    P.forEach((q, i) => { const hit = go && (i === 0 || u >= i - 0.02); gTile(ctx, C, q[0], q[1], 42, 36, L[i] ?? '', hit ? C.mint : null, { ring: hit ? C.ok : null }); });
    const h = go ? [cur[0] + 11, cur[1] + 14] : gGo([150, 144], [P[0][0] + 11, P[0][1] + 14], gSeg(t, 0.03, 0.18));
    gHand(ctx, C, h[0], h[1], go && t < 0.76, gSeg(t, 0.2, 0.3));
  },
  // Escribir en un teclado: o = { text }
  keys(ctx, C, t, o) {
    const keys = [...String(o.text ?? '20'), 'OK'], n = keys.length, w = Math.min(48, 260 / n - 8), x0 = 150 - (n * (w + 8) - 8) / 2 + w / 2, y = 100, span = 0.8 / n;
    let typed = '', h = [150, 144], down = false, pulse = 0, ok = false;
    keys.forEach((k, i) => {
      const a = 0.05 + i * span; if (t < a) return;
      h = gGo(i ? [x0 + (i - 1) * (w + 8) + w * 0.24, y + 15] : [150, 144], [x0 + i * (w + 8) + w * 0.24, y + 15], gSeg(t, a, a + span * 0.5));
      const pr = (t - (a + span * 0.55)) / (span * 0.3);
      if (pr >= 0) { if (k === 'OK') ok = true; else typed += k; }
      down = pr >= 0 && pr <= 1; pulse = Math.max(0, Math.min(1, pr));
    });
    ctx.fillStyle = C.card; ctx.strokeStyle = ok ? C.ok : C.line; ctx.lineWidth = 2; gBox(ctx, 80, 22, 140, 40, 12); ctx.fill(); ctx.stroke();
    gText(ctx, typed || '…', 150, 42, 20, typed ? C.ink : C.mute, 120);
    keys.forEach((k, i) => gTile(ctx, C, x0 + i * (w + 8), y, w, 40, k, k === 'OK' ? (ok ? C.ok : C.sky) : null, { size: 16 }));
    gHand(ctx, C, h[0], h[1], down, pulse);
  },
  // Pintar casillas arrastrando el dedo.
  paint(ctx, C, t) {
    const cols = 8, rows = 3, s = 26, x0 = 150 - cols * s / 2, y0 = 24, u = gSeg(t, 0.22, 0.76) * 11, n = Math.floor(u);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      ctx.fillStyle = i <= n && t > 0.22 ? C.sky : C.card; ctx.strokeStyle = C.line; ctx.lineWidth = 1.5;
      gBox(ctx, x0 + c * s + 2, y0 + r * s + 2, s - 4, s - 4, 5); ctx.fill(); ctx.stroke();
    }
    const i = Math.min(11, u), r = Math.floor(i / cols), c = i - r * cols, p = [x0 + (r ? Math.min(c, cols - 1) : c) * s + s / 2, y0 + r * s + s / 2];
    const h = t < 0.22 ? gGo([150, 144], [x0 + s / 2, y0 + s / 2 + 12], gSeg(t, 0.04, 0.2)) : [p[0], p[1] + 12];
    gPill(ctx, C, `${t > 0.22 ? n + 1 : 0} pintadas`, 150, 124, C.sky, 12);
    gHand(ctx, C, h[0], h[1], t > 0.2 && t < 0.78, gSeg(t, 0.2, 0.3));
  },
  // Tocar la pantalla (saltar, aletear, disparar): o = { label }
  touch(ctx, C, t, o) {
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); gBox(ctx, 40, 16, 220, 118, 16); ctx.stroke(); ctx.setLineDash([]);
    let down = false, pulse = 0, pop = 0;
    for (const a of [0.24, 0.58]) { const pr = (t - a) / 0.16; if (pr >= 0 && pr <= 1) { down = true; pulse = pr; } if (pr >= 0 && pr <= 1.8) pop = Math.sin(Math.min(1, pr / 1.8) * Math.PI); }
    const by = 60 - pop * 26;
    ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(110, by, 13, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(60, 76); ctx.lineTo(240, 76); ctx.stroke();
    if (o.label && pop > 0.15) gPill(ctx, C, o.label, 186, 44, C.mint, 12);
    const h = gGo([190, 142], [190, 112], gSeg(t, 0.04, 0.2));
    gHand(ctx, C, h[0], h[1], down, pulse);
  },
  // Pestañas de rondas.
  rounds(ctx, C, t, o) {
    const n = Math.max(2, Math.min(5, o.n ?? 3)), w = 46, x0 = 150 - (n * (w + 8) - 8) / 2 + w / 2, y = 46, on = t > 0.56;
    for (let i = 0; i < n; i++) {
      const done = i === 0, sel = on ? i === 1 : i === 0;
      gTile(ctx, C, x0 + i * (w + 8), y, w, 32, done ? '✓' : i + 1, done ? C.ok : sel ? C.sky : null, { ring: sel ? (gDark(C) ? C.sun : C.coral) : null, size: 15 });
    }
    gPill(ctx, C, `Ronda ${on ? 2 : 1} de ${o.n ?? n}`, 150, 104, on ? C.sky : C.line, 13);
    const h = gGo([150, 144], [x0 + w + 8 + 11, y + 13], gSeg(t, 0.1, 0.44)), pr = (t - 0.48) / 0.14;
    gHand(ctx, C, h[0], h[1], pr >= 0 && pr <= 1, Math.max(0, Math.min(1, pr)));
  },
  // Vidas de los juegos de acción.
  lives(ctx, C, t) {
    const lost = t > 0.3 && t < 0.72;
    for (let i = 0; i < 3; i++) {
      const off = lost && i === 2, x = 104 + i * 46;
      gHeart(ctx, x, 52, 17, off ? C.line : C.coral);
      if (off) { ctx.strokeStyle = C.mute; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 15, 68); ctx.lineTo(x + 15, 38); ctx.stroke(); }
    }
    gPill(ctx, C, lost ? 'Un error quita una vida' : t >= 0.72 ? 'Sin vidas, la ronda vuelve a empezar' : 'Tres vidas por ronda', 150, 108, lost ? C.coral : C.sky, 12);
  },
  // Cartel «Toca para empezar».
  start(ctx, C, t) {
    const gone = gSeg(t, 0.62, 0.8);
    ctx.globalAlpha = 1 - gone;
    ctx.fillStyle = shade(C.card, 0.8); gBox(ctx, 50, 38, 200, 62, 14); ctx.fill();
    ctx.fillStyle = C.card; ctx.strokeStyle = C.sky; ctx.lineWidth = 3; gBox(ctx, 50, 34, 200, 62, 14); ctx.fill(); ctx.stroke();
    gText(ctx, 'Toca para empezar', 150, 56, 16, C.ink, 180); gText(ctx, 'Sin prisa', 150, 78, 12, C.mute, 180, 500);
    ctx.globalAlpha = 1;
    if (gone > 0.5) gPill(ctx, C, '¡A jugar!', 150, 66, C.mint, 14);
    const h = gGo([150, 146], [150, 108], gSeg(t, 0.1, 0.42)), pr = (t - 0.46) / 0.14;
    gHand(ctx, C, h[0], h[1], pr >= 0 && pr <= 1, Math.max(0, Math.min(1, pr)));
  },
  // Botón «Comprobar».
  check(ctx, C, t) {
    const ok = t > 0.6;
    gTile(ctx, C, 150, 66, 200, 48, ok ? '✓  ¡Bien!' : 'Comprobar', ok ? C.ok : C.brand, { r: 16, size: 17 });
    const h = gGo([150, 146], [150, 84], gSeg(t, 0.1, 0.42)), pr = (t - 0.46) / 0.14;
    gHand(ctx, C, h[0], h[1], pr >= 0 && pr <= 1, Math.max(0, Math.min(1, pr)));
  },
};

// Juegos de acción (cartel de inicio y vidas): la guía les añade esos dos pasos.
const GUIDE_ARCADE = new Set(['rampa-precio', 'tanque-porcentaje', 'llaves-tanque', 'bici-cambios', 'rebote-signos', 'vagon-inverso', 'anillos-subconjunto', 'billar-rebote', 'capas-operacion', 'lazo-conjunto', 'cubo-partes', 'orbita-conjuntos', 'descifra-zona', 'lluvia-elementos', 'revienta-globos', 'luciernagas-venn', 'buzo-enteros', 'carrera-fracciones', 'frena-aguja',
  'dispara-inverso', 'salta-signos', 'serpiente-orden', 'sirve-la-razon', 'corta-proporciones', 'resortera-tres', 'caja-veloz', 'vuela-precios',
  'rompe-cambios', 'traza-progresion', 'encesta-suma', 'dobla-fichas', 'rana-zenon', 'maquina-sigma', 'torre-pisos', 'escala-leyes',
  'siembra-raices', 'muro-radicales', 'jefe-venn', 'jefe-ruta', 'jefe-rueda',
  'barco-muelle', 'aro-lanza', 'canica-tablero', 'tren-aguja', 'grua-carga', 'rueda-cabinas',
  'torre-grados', 'arma-la-mesa', 'camino-pascal', 'reparte-barras', 'gira-complejos', 'balanza-cajas', 'apunta-chorro', 'donde-cae', 'empaca-filas', 'sondea-niebla',
  'cruza-o-rebota', 'rio-o-hueco', 'llena-estanque', 'bote-corriente', 'cruce-curvas', 'lirios-laguna', 'dos-bancos', 'regla-de-calculo', 'piedras-selva',
  'quita-vueltas', 'rueda-rodante', 'toca-lados', 'figuras-notables', 'multiplica-razon', 'proyecta-punto', 'espejo-cuadrantes', 'ola-entre-lineas', 'crestas-faroles', 'ventana-inversa',
  'escala-triangulo', 'todo-en-senos', 'rectangulo-suma', 'tira-doble', 'red-periodica', 'pareja-opuesta', 'bisagra-area', 'parientes-polares', 'multiplicador-oculto', 'hermanas-raiz']);

// Los pasos propios de cada juego: [escena, texto, opciones]. El ejemplo de la escena es pequeño y distinto de los
// ejercicios: enseña el gesto, no la respuesta.
const GUIDES = {
  'jefe-rueda': [['tap', 'Toca en la rueda los puntos que responden el reto: quedan marcados.', { items: ['•', '•', '•', '•'], pick: [1, 3] }], ['tap', 'Con todas las runas puestas toca «¡Atacar!». Tocar un punto otra vez lo quita.', { items: ['¡Atacar!'], pick: [0] }]],
  'quita-vueltas': [['tap', 'Quita o pon vueltas completas hasta dejar el ángulo en el intervalo y toca «Listo».', { items: ['− 1 vuelta', '+ 1 vuelta', 'Listo'], pick: [0, 0, 2] }]],
  'rueda-rodante': [['step', 'Elige con − / + el ángulo que gira la rueda y toca «Rodar»: avanza lo que mide el arco.', { from: 1, to: 3, label: 'ángulo' }]],
  'toca-lados': [['tap', 'Toca dos lados: primero el que va arriba de la fracción y luego el que va abajo.', { items: ['opuesto', 'adyacente', 'hipotenusa'], pick: [0, 2] }]],
  'figuras-notables': [['tap', 'Busca el ángulo en una figura y toca dos lados: el de arriba de la fracción y el de abajo.', { items: ['1', '√3', '2'], pick: [1, 2] }]],
  'multiplica-razon': [['tap', 'Toca la razón que multiplica al lado conocido para dar el buscado: el juego calcula.', { items: ['sen', 'cos', 'tan'], pick: [2] }]],
  'proyecta-punto': [['step', 'Pon el coseno y el seno del punto con − / +, cada uno con su signo, y toca «Proyectar».', { from: 0, to: 2, label: 'seno' }]],
  'espejo-cuadrantes': [['tap', 'Cada espejo refleja el punto en un eje. Llévalo al cuadrante pedido sin gastar de más.', { items: ['Espejo ↕', 'Espejo ↔'], pick: [1, 0] }], ['step', 'En el cuadrante I, pon con − / + su ángulo de referencia y toca «Comprobar».', { from: 45, to: 30, label: 'referencia' }]],
  'ola-entre-lineas': [['step', 'Elige amplitud y línea media con − / + y toca «Lanzar ola»: debe tocar techo y piso.', { from: 1, to: 3, label: 'amplitud' }]],
  'crestas-faroles': [['step', 'Elige cuántas ondas caben y cuánto se corre la ola: cada cresta debe caer en un farol.', { from: 1, to: 2, label: 'ondas' }]],
  'ventana-inversa': [['step', 'Mueve dónde empieza la ventana y su ancho, y toca «Probar»: no puede repetir alturas.', { from: 4, to: 2, label: 'ancho' }]],
  'escala-triangulo': [['tap', 'Divide el triángulo entre cos θ o sen θ y toca el lado que quedó valiendo lo pedido.', { items: ['÷ cos θ', '÷ sen θ', '↶'], pick: [0] }]],
  'todo-en-senos': [['tap', 'Toca una ficha amarilla y elige qué va arriba y qué va abajo de su fracción.', { items: ['tan x', 'sen x', 'cos x'], pick: [0, 1, 2] }], ['tap', 'Toca una ficha de arriba y una igual de abajo: se cancelan. Al terminar, «Listo».', { items: ['cos x', 'cos x', 'Listo'], pick: [0, 1, 2] }]],
  'rectangulo-suma': [['tap', 'Toca un tramo de color y luego la ficha con su medida. Hazlo con los dos tramos.', { items: ['tramo', 'sen α cos β', 'cos α cos β'], pick: [0, 1] }]],
  'tira-doble': [['step', 'Mueve el corte de la tira con − / + y toca «Restar»: azul menos rojo debe dar lo pedido.', { from: 4, to: 6, label: 'corte' }]],
  'red-periodica': [['step', 'Pon con − / + la primera solución y el salto de la red, y toca «Lanzar»: ahí aparecen los peces.', { from: 2, to: 1, label: 'salto' }]],
  'pareja-opuesta': [['tap', 'Toca, en orden, lo que ya se puede calcular hasta llegar a lo que se pide.', { items: ['C = ?', 'c = ?'], pick: [0, 1] }]],
  'bisagra-area': [['step', 'Gira el lado con − / + hasta la línea punteada y toca «Marcar». Si otro ángulo sirve, márcalo.', { from: 90, to: 60, label: 'ángulo C' }]],
  'parientes-polares': [['step', 'Mueve el punto w con las perillas de módulo y de ángulo, y toca «Fijar».', { from: 45, to: 90, label: 'ángulo' }]],
  'multiplicador-oculto': [['tap', 'Mira cuánto giró y cuánto se estiró la bandera, y toca en la telaraña el número w que lo hace.', { items: ['•', '•', '•', '•'], pick: [2] }]],
  'hermanas-raiz': [['tap', 'Toca en la circunferencia dónde están las otras raíces: quedan igual de separadas.', { items: ['•', '•', '•', '•'], pick: [1, 3] }]],
  'acorrala-raiz': [['tap', 'Toca el tramo donde vive la raíz: está donde las marcas cambian de color.', { items: ['1.3', '1.4', '1.5'], pick: [1] }], ['tap', 'Cada toque abre una lupa: repite con las cifras que siguen.', { items: ['1.41', '1.42'], pick: [0] }]],
  'afina-sistema': [['slide', 'Desliza un coeficiente y mira cómo gira o se desplaza su recta.', { label: 'coeficiente' }]],
  'ajusta-capital': [['slide', 'Arrastra la pila de billetes para fijar el capital; el monto final se calcula solo.', { vert: true }]],
  'alcancias-gemelas': [['slide', 'Mueve la tasa simple hasta que las dos alcancías queden al mismo nivel.', { label: 'tasa' }]],
  'apila-alturas': [['slide', 'Arrastra cada cuenta hacia arriba o abajo hasta la altura que sale de operar f y g.', { vert: true }]],
  'arbol-potencia': [['step', 'Elige con − / + las ramas por nudo y los niveles: el árbol crece solo y cuenta sus hojas.', { from: 2, to: 3, label: 'niveles' }]],
  'arma-la-cuenta': [['drag', 'Arrastra números y operaciones al panel. El resultado se actualiza en vivo.', { tile: '6', slot: 'cuenta' }], ['tap', 'Sobran fichas: usa solo los datos que sirven. «⌫» borra la última.', { items: ['12', '÷', '3', '⌫'], pick: [0, 1, 2, 3] }]],
  'bloques-area': [['step', 'Mueve los números con − / +: el rectángulo cambia y cuenta sus barras y cuadritos.', { from: 2, to: 3, label: 'a' }]],
  'division-sintetica': [['step', 'Elige r con − / + y toca «Dividir»: el juego baja, multiplica y suma. El último es el residuo.', { from: 0, to: 2, label: 'r' }], ['tap', 'Hay pocas divisiones: mira el signo de los residuos anotados para decidir cuál probar.', { items: ['P(1) = −8', 'P(3) = 4'], pick: [0, 1] }]],
  'cancela-factores': [['drag', 'Arrastra cada factor de arriba sobre su igual de abajo para tachar ambos.', { tile: 'x + 3', slot: 'x + 3' }], ['tap', 'Confirma con «Listo» cuando hayas cancelado los factores comunes.', { items: ['Listo'], pick: [0] }]],
  'jefe-ruta': [['tap', 'En cada nivel, de abajo hacia arriba, toca el paso que sí se justifica.', { items: ['2x = 8', '2x = 2'], pick: [0] }], ['tap', 'Con la ruta completa toca «¡Atacar!». Si un paso falla, el juego dice en qué nivel.', { items: ['¡Atacar!'], pick: [0] }]],
  'torre-grados': [['tap', 'Toca los términos del exponente mayor al menor: se apilan en orden.', { items: ['3x', 'x⁴', '7'], pick: [1, 0, 2] }]],
  'arma-la-mesa': [['tap', 'Toca las piezas que completan la mesa y luego «Listo».', { items: ['3x', '9', '6', '3x'], pick: [0, 3, 1] }]],
  'camino-pascal': [['trace', 'Baja casilla por casilla, a la izquierda o a la derecha, hasta la estrella.', { labels: ['▼', '·', '★'], trap: '·' }]],
  'reparte-barras': [['tap', 'Pasa barras de un lado al otro hasta llenar justo el hueco.', { items: ['← barra', 'barra →', 'Listo'], pick: [1, 1, 2] }]],
  'gira-complejos': [['turn', 'Gira o refleja el complejo con los botones hasta llegar a la estrella.', {}]],
  'balanza-cajas': [['tap', 'Quita lo mismo de los dos platillos y al final reparte.', { items: ['− 1 suelta', '− 1 caja', 'Repartir'], pick: [0, 1, 2] }]],
  'apunta-chorro': [['drag', 'Toca en la cuadrícula el vértice del chorro y luego «Lanzar».', { dot: true }]],
  'donde-cae': [['tap', 'Pon un balde en cada marca donde cae el agua y abre la llave.', { items: ['1', '2', '3', '4'], pick: [1, 3] }]],
  'empaca-filas': [['tap', 'Arma filas del ancho del divisor; lo que no alcance es el residuo.', { items: ['Fila de alto x', 'Fila de alto 1', 'Listo'], pick: [0, 1, 2] }]],
  'sondea-niebla': [['tap', 'Alumbra pocas columnas, cambia a «Bandera» y marca los cruces.', { items: ['Linterna', 'Bandera', 'Listo'], pick: [0, 1, 2] }]],
  'cruza-o-rebota': [['tap', 'Toca la ficha de cada cero para elegir cruza o rebota, y dibuja.', { items: ['cruza', 'rebota', 'Dibujar'], pick: [0, 1, 2] }]],
  'rio-o-hueco': [['tap', 'Antes de cada paso decide: caminar, saltar el hueco o río.', { items: ['Caminar', 'Saltar', 'Río'], pick: [0, 1, 2] }]],
  'llena-estanque': [['step', 'Elige en cuántas partes medir el estanque; luego deja pasar las horas.', { from: 4, to: 6, label: 'partes' }]],
  'bote-corriente': [['step', 'Elige la corriente con − / +: el bote sale de la primera pista. Luego zarpa.', { from: 1, to: 3, label: 'corriente' }]],
  'cruce-curvas': [['slide', 'Mueve la mira con ◀ ▶ y marca donde las dos alturas son iguales.', { label: 'x' }]],
  'lirios-laguna': [['tap', 'Mueve el calendario con ◀ ▶ y responde con «Este día».', { items: ['◀ día', 'día ▶', 'Este día'], pick: [0, 0, 2] }]],
  'dos-bancos': [['tap', 'Toca el año en que crees que llega a la meta y corre los años.', { items: ['3', '4', '5', '6'], pick: [1] }]],
  'regla-de-calculo': [['slide', 'Corre la regla de arriba y toca abajo el número del resultado.', { label: 'regla' }]],
  'piedras-selva': [['tap', 'Pisa todas las piedras que sí son solución; las falsas quitan una vida.', { items: ['x = 4', 'x = −2', 'x = 8'], pick: [0] }]],
  'arma-conjunto': [['tap', 'Toca las fichas para meterlas a las llaves o sacarlas, hasta cumplir la condición.', { items: ['a', 'e', 'm'], pick: [0, 1] }]],
  'arma-notacion': [['tap', 'Toca las fichas en orden para escribir el conjunto: nombre, igual, llave y elementos.', { items: ['A', '=', '{', '1'], pick: [0, 1, 2, 3] }]],
  'arma-producto': [['tap', 'Elige dos o más fichas: la máquina las multiplica y cuenta cuántas son negativas.', { items: ['−2', '3', '−5'], pick: [0, 2] }]],
  'arma-regla': [['drag', 'Arrastra cada dato a la tabla: misma magnitud en la columna, misma situación en la fila.', { tile: '6 kg', slot: 'kilos' }], ['tap', 'Luego elige las flechas: paralelas si es directa, cruzadas si es inversa.', { items: ['⇉', '⤨'], pick: [0] }]],
  'arma-sigma': [['drag', 'Arrastra cada ficha a su casilla de la Σ: dónde empieza, dónde termina y el término.', { tile: 'k = 1', slot: 'abajo de la Σ' }]],
  'arma-tramos': [['slide', 'Arrastra las asas de cada tramo hasta su altura.', { vert: true }], ['tap', 'En el corte, decide si el punto de cada tramo va lleno o vacío.', { items: ['●', '○'], pick: [1] }]],
  'arma-triangulo': [['drag', 'Arrastra las esquinas del triángulo: los catetos cambian y la razón se calcula en vivo.', { dot: true }]],
  'ascensor': [['tap', 'Toca el piso donde termina el ascensor después de subir o bajar.', { items: ['−1', '0', '1', '2'], pick: [0] }]],
  'atajo-axiomas': [['tap', 'Toca el axioma que quieres usar: la expresión se reescribe sola. Si no sirve, tiembla.', { items: ['conm.', 'asoc.', 'distr.'], pick: [2] }]],
  'atrapa-elementos': [['tap', 'Toca las fichas que cumplen la condición: entran a las llaves. Otro toque las saca.', { items: ['3', '4', '6', '7'], pick: [0, 1, 2, 1], toggle: true }]],
  'atrapa-punto': [['tap', 'Toca el punto de la circunferencia que cumple la pista.', { items: ['30°', '45°', '60°'], pick: [1] }]],
  'balancin': [['slide', 'Arrastra el apoyo por la tabla (o usa − / +) hasta que quede en equilibrio.', {}]],
  'balanza-exponencial': [['step', 'Cambia x con − / +: cada platillo muestra su valor y el brazo cae hacia el mayor.', { from: 1, to: 3, label: 'x' }]],
  'balanza-proporcion': [['slide', 'Desliza x hasta que la balanza quede horizontal.', { label: 'x' }]],
  'bascula': [['slide', 'Arrastra la rueda del precio arriba o abajo (o toca − / +) hasta lo que cuestan los kilos.', { vert: true }]],
  'bodegas': [['slide', 'Arrastra el divisor para repartir los sacos; al soltar, una parte viaja de A a B.', {}]],
  'bolsa-razon': [['step', 'Pon o quita bolas de cada color con − / + hasta que la bolsa cumpla la razón.', { from: 2, to: 3, label: 'rojas' }]],
  'brazo-robot': [['drag', 'Arrastra la pinza para doblar el codo (o ajusta con − / +) hasta la gema.', { dot: true }]],
  'buzo-enteros': [['slide', 'Arrastra la sonda a la altura del resultado y suelta para acercar las perlas.', { vert: true }]],
  'cadena-cambios': [['tap', 'Toca dos sellos de la bandeja: la etiqueta muestra el precio después de cada uno.', { items: ['+10 %', '−50 %', '+20 %'], pick: [0, 1] }]],
  'cadena-razones': [['tap', 'Toca una tarjeta para voltear su fracción; el resultado se recalcula solo.', { items: ['9/7', '3/4'], pick: [0] }]],
  'caja-veloz': [['keys', 'Escribe el resultado en el teclado y toca OK.', { text: '20' }]],
  'cajas-numericas': [['drag', 'Arrastra cada número a la caja más pequeña que lo contiene.', { tile: '−3', slot: 'ℤ' }]],
  'cambia-de-piso': [['tap', 'Toca una potencia para mandarla al otro piso de la fracción: su exponente cambia de signo.', { items: ['a⁻³', 'b²'], pick: [0] }]],
  'cancela-balanza': [['tap', 'Toca una ficha de la izquierda y luego una igual de la derecha: las dos se van.', { items: ['3', 'x', '=', '3', '5'], pick: [0, 3] }]],
  'candado-absoluto': [['step', 'Gira cada rueda con ▲ / ▼: centro, símbolo y radio escriben la desigualdad.', { from: 2, to: 3, label: 'radio' }]],
  'candado-fraccion': [['step', 'Gira las ruedas con ▲ / ▼ para armar la fracción; el visor muestra su decimal.', { from: 3, to: 4, label: 'numerador' }]],
  'canon-inverso': [['turn', 'Arrastra el cañón (o usa − / +) para apuntar; solo cuenta lo que está dentro del rango.', {}]],
  'carrera-fracciones': [['tap', 'Toca una puerta para medirla en la regla, junto al número pedido.', { items: ['2/8', '0.5', '3/4'], pick: [0] }], ['tap', 'Si las dos barras miden lo mismo, tócala otra vez y el corredor pasa.', { items: ['2/8', '0.5', '3/4'], pick: [0, 0] }]],
  'carrera-interes': [['slide', 'Desliza el tiempo: los dos corredores avanzan y el medidor muestra la ventaja.', { label: 'mes' }]],
  'cascada': [['tap', 'Toca los stickers de descuento: el precio cae con cada uno.', { items: ['−20 %', '−10 %'], pick: [0, 1] }], ['slide', 'Luego fija con el deslizador el descuento único que da lo mismo.', { label: '%' }]],
  'clasifica-cartas': [['swipe', 'Desliza la tarjeta hacia el lado de su categoría (o usa los botones).', {}]],
  'cobra-intereses': [['tap', 'Toca el mes siguiente para cobrar su interés; el acumulado sube.', { items: ['1', '2', '3', '4'], pick: [0, 1, 2] }]],
  'cofre-candados': [['tap', 'Toca las llaves en el orden que deshace la función: el último candado se abre primero.', { items: ['− 3', '÷ 2', '√'], pick: [1, 0] }]],
  'combina-vectores': [['slide', 'Desliza cada coeficiente para ver cuántas veces se usa ese vector en el recorrido.', { label: 'a' }]],
  'compas-ambiguo': [['drag', 'Arrastra la punta del compás hasta la base; si la toca, suéltala ahí.', { dot: true }], ['tap', 'Si el brazo no alcanza, toca «No hay triángulo».', { items: ['No hay triángulo'], pick: [0] }]],
  'compas-raiz': [['step', 'Elige los catetos con − / +: la diagonal es la raíz que buscas.', { from: 1, to: 2, label: 'cateto' }], ['tap', 'Toca «Girar» y el compás acuesta la diagonal sobre la recta.', { items: ['Girar'], pick: [0] }]],
  'completa-cuadrado': [['step', 'Pasa unidades de la bandeja a la esquina con − / + hasta llenar el hueco.', { from: 1, to: 4, label: 'en la esquina' }]],
  'completa-simetria': [['slide', 'Arrastra los puntos de la izquierda hacia arriba o abajo para completar la simetría.', { vert: true }]],
  'conica-viva': [['step', 'Mueve las perillas del centro y de la forma: la cónica cambia en vivo.', { from: 1, to: 3, label: 'h' }]],
  'correa-del-perro': [['slide', 'Mueve el poste y estira la correa sobre la recta.', {}], ['tap', 'Elige la zona (adentro o afuera) y si las puntas cuentan.', { items: ['adentro', 'afuera'], pick: [0] }]],
  'corredores-dobles': [['hold', 'Mantén presionado «Correr» y suelta cuando se cumpla la condición; − / + ajustan.', {}]],
  'corta-pizza': [['turn', 'Arrastra el borde de la porción para abrirla; el arco y el área se calculan solos.', {}]],
  'corta-proporciones': [['swipe', 'Desliza el dedo para cortar las fichas que valen lo mismo que la fracción de arriba.', { cut: true }]],
  'corta-rectangulo': [['slide', 'Arrastra el corte: salta de cuadrito en cuadrito y parte el rectángulo en dos áreas.', {}]],
  'crece-planta': [['slide', 'Arrastra cada planta (o usa los botones) hasta la altura del mes que le toca.', { vert: true }]],
  'cruz-asintotas': [['drag', 'Arrastra la cruz punteada: la curva se dibuja pegada a ella.', { dot: true }]],
  'cruz-porcentaje': [['drag', 'Arrastra cada dato a su casilla de la cruz; la incógnita va con «?».', { tile: '?', slot: 'casilla B' }]],
  'cuadrado-media': [['drag', 'Arrastra la esquina del cuadrado hasta que su área iguale la del rectángulo.', { dot: true }]],
  'cuadricula-cien': [['paint', 'Arrastra el dedo para pintar casillas: por ciento es «de cada 100».', {}]],
  'cuenta-factores': [['step', 'Cuenta las x del dibujo y elige el exponente del resultado con − / +.', { from: 3, to: 5, label: 'exponente' }]],
  'cuenta-saltos': [['step', 'Elige los saltos con − / +: el juego dibuja los postes y hace la cuenta.', { from: 2, to: 4, label: 'saltos' }]],
  'cuerdas-iguales': [['slide', 'Desliza el anillo por el riel hasta que las dos cuerdas midan lo mismo.', {}]],
  'cumple-notacion': [['tap', 'Toca una ficha para meterla a la bolsa o sacarla, hasta que todas las frases se cumplan.', { items: ['perro', 'pez', 'gato'], pick: [0, 2] }]],
  'detective-pasos': [['tap', 'Toca la línea donde está el primer error.', { items: ['paso 1', 'paso 2', 'paso 3'], pick: [1] }], ['step', 'Con ‹ › elige cómo debía quedar ese paso.', { from: 1, to: 2, label: 'arreglo' }]],
  'detector-identidades': [['slide', 'Arrastra la lupa por el eje x y compara el valor de cada lado.', {}], ['tap', 'Luego decide: «Contraejemplo aquí» o «Es identidad».', { items: ['Contraejemplo', 'Identidad'], pick: [1] }]],
  'dibuja-intervalo': [['slide', 'Arrastra las dos asas sobre la recta hasta los extremos del intervalo.', {}], ['tap', 'Toca un asa para cambiarla entre llena (incluido) y vacía (excluido).', { items: ['●', '○'], pick: [1] }]],
  'directa-inversa': [['drag', 'Arrastra cada situación a la caja de su relación.', { tile: 'situación', slot: 'inversa' }]],
  'dispara-inverso': [['touch', 'Toca hacia donde quieres disparar: la ficha vuela hacia allá. Apúntale a su pareja.', { label: '¡fuego!' }]],
  'distancia-justa': [['slide', 'Coloca b en la recta: la cuerda muestra la distancia hasta a.', { label: 'b' }]],
  'dobla-fichas': [['swipe', 'Desliza el dedo hacia un lado: las fichas se corren y dos iguales se funden en el doble.', { board: true }]],
  'dobla-la-recta': [['slide', 'Pon el punto donde cae el valor absoluto: la recta se dobla por el cero.', {}]],
  'dobla-negativos': [['tap', 'Toca un trozo de la gráfica para doblarlo sobre el eje x; otro toque lo desdobla.', { items: ['∩', '∪', '∩'], pick: [1] }]],
  'domino-equivalencias': [['tap', 'Toca fichas para encadenarlas: cada cara debe valer lo mismo que la anterior.', { items: ['¼ | 2', '0.5 | ¼', '2 | 1'], pick: [1, 0] }]],
  'dos-escaleras': [['slide', 'Sube o baja la tapa hasta que las dos escaleras encajen sin huecos.', { vert: true }]],
  'dos-etapas': [['turn', 'Gira la perilla de la entrada: la máquina recalcula las dos etapas.', {}]],
  'duplica-magnitud': [['slide', 'Sube o baja la barra de «Después» hasta su nuevo valor.', { vert: true }]],
  'encadena-angulos': [['turn', 'Gira el primer brazo hasta un ángulo notable; el segundo suma o resta desde ahí.', {}]],
  'encesta-suma': [['fling', 'Desliza el dedo hacia la canasta de la suma y suelta para lanzar el balón.', {}]],
  'encuesta-venn': [['step', 'En cada zona del diagrama pon con − / + cuántas personas hay.', { from: 3, to: 5, label: 'solo en A' }]],
  'engranajes': [['step', 'Fija con − / + el dato que falta de la rueda B y compara los contadores.', { from: 8, to: 10, label: 'dientes' }]],
  'recta-muda': [['drag', 'Arrastra cada ficha al lugar de la recta donde vive su valor.', { tile: 'a', slot: 'lugar' }]],
  'dos-radares': [['slide', 'Arrastra el barco hasta el lugar donde los dos radares tienen razón.', { label: 'barco' }]],
  'arma-viaje': [['drag', 'Arrastra dos cartas a las casillas: juntas llevan la ficha hasta el aro.', { tile: '+ 3', slot: 'casilla' }]],
  'taller-saltos': [['slide', 'Ajusta cuánto mide el salto y cuántas veces se repite.', { label: 'salto' }]],
  'signos-condiciones': [['tap', 'Toca un número para cambiarle el signo hasta cumplir las dos condiciones.', { items: ['2', '−3', '4'], pick: [1] }]],
  'potencia-signo': [['tap', 'Toca los signos menos para encenderlos o apagarlos.', { items: ['−', '(', '−', ')'], pick: [2] }], ['slide', 'Arrastra el exponente. Al comprobar verás la cuenta completa.', { label: 'exponente' }]],
  'parentesis-justo': [['drag', 'Pasa el dedo del primer número al último que van dentro del paréntesis.', { tile: '( )', slot: 'cuenta' }]],
  'lanza-ficha': [['slide', 'Estira el impulso hacia un lado y suelta: la ficha sale saltando.', { label: 'impulso' }]],
  'corta-iguales': [['drag', 'Arrastra los cortes hasta que las partes sean iguales y toca las que tomas.', { tile: 'corte', slot: 'barra' }]],
  'fraccion-gemela': [['slide', 'Ajusta el numerador y el denominador de tu fracción.', { label: 'numerador' }]],
  'entre-fracciones': [['slide', 'Arma una fracción que caiga entre las dos marcas.', { label: 'numerador' }]],
  'piezas-exactas': [['drag', 'Arrastra tres pedazos a las casillas: juntos llegan justo a la marca.', { tile: '1/2', slot: 'casilla' }]],
  'resta-falta': [['slide', 'Arma la fracción que salió del tanque.', { label: 'numerador' }]],
  'parte-de-parte': [['drag', 'Arrastra la esquina para marcar la parte del terreno.', { tile: 'esquina', slot: 'terreno' }]],
  'total-escondido': [['slide', 'Ajusta cuánto vale cada parte y en cuántas partes va el total.', { label: 'parte' }]],
  'lanza-fraccion': [['slide', 'Estira el impulso hacia un lado y suelta: la ficha sale saltando.', { label: 'impulso' }]],
  'rejilla-otra': [['drag', 'Arrastra sobre las sillas para pintar la parte que se pide.', { tile: 'dedo', slot: 'sillas' }]],
  'cuelga-porcientos': [['drag', 'Arrastra cada ficha al lugar de la recta donde vive su valor.', { tile: '0.4', slot: 'lugar' }]],
  'cuelga-decimales': [['drag', 'Arrastra cada ficha al lugar de la recta donde vive su valor.', { tile: '0.4', slot: 'lugar' }]],
  'que-porcentaje': [['slide', 'Mueve la perilla hasta el porcentaje que representa esa parte.', { label: 'porcentaje' }]],
  'pedazos-porciento': [['drag', 'Arrastra tres cartas: juntas deben ser el porcentaje pedido del total.', { tile: '20', slot: 'casilla' }]],
  'etiqueta-vieja': [['slide', 'Mueve la perilla hasta el precio que tenía antes del descuento.', { label: 'precio' }]],
  'vuelta-al-precio': [['slide', 'Mueve la perilla hasta el descuento que devuelve el precio de antes.', { label: 'descuento' }]],
  'factor-final': [['slide', 'Mueve la perilla hasta lo que queda después de los dos cambios.', { label: 'queda' }]],
  'lanza-porciento': [['slide', 'Estira el impulso y suelta: la ficha sale saltando.', { label: 'impulso' }]],
  'crece-factor': [['slide', 'Elige cuántas rondas de multiplicar hacen falta.', { label: 'rondas' }]],
  'cuadrado-justo': [['slide', 'Mueve la perilla hasta el lado del cuadrado nuevo.', { label: 'lado' }]],
  'exponentes-justos': [['drag', 'Arrastra un número a cada exponente para que la igualdad se cumpla.', { tile: '3', slot: 'exponente' }]],
  'misma-potencia': [['slide', 'Mueve cada perilla: las dos potencias deben valer lo mismo.', { label: 'exponente' }]],
  'raiz-bandera': [['slide', 'Mueve la perilla hasta tu estimación de la raíz.', { label: 'estimación' }]],
  'estima-diez': [['slide', 'Ajusta la primera cifra y el número de ceros de tu estimación.', { label: 'ceros' }]],
  'lanza-potencia': [['slide', 'Estira el impulso y suelta: la ficha sale saltando.', { label: 'impulso' }]],
  'vecinos-razon': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'rayo', slot: 'figura' }]],
  'tres-parientes': [['drag', 'Arrastra cada medida a su ángulo.', { tile: '62°', slot: 'ángulo' }]],
  'cruce-ocho': [['drag', 'Arrastra cada medida al ángulo que le toca.', { tile: '72°', slot: 'ángulo' }]],
  'conjugados-justos': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'transversal', slot: 'figura' }]],
  'tercer-angulo': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'lado', slot: 'figura' }]],
  'exterior-alcanza': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'vértice', slot: 'figura' }]],
  'poligono-regular': [['slide', 'Arrastra la perilla de abajo hasta tu respuesta.', { label: 'lados' }]],
  'lanza-angulo': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'ángulo' }]],
  'cuadrado-catetos': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'cateto', slot: 'figura' }]],
  'cateto-falta': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'mástil', slot: 'figura' }]],
  'lados-familia': [['drag', 'Arrastra cada medida al lado que falta.', { tile: '20', slot: 'lado' }]],
  'diagonal-cuadrado': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'cinta', slot: 'figura' }]],
  'equilatero-partes': [['drag', 'Arrastra cada medida a su lugar del triángulo.', { tile: '6', slot: 'lado' }]],
  'a-diez-pasos': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'bandera', slot: 'figura' }]],
  'dos-pasos': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'cable', slot: 'figura' }]],
  'lanza-cuerda': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'cuerda' }]],
  'foto-fiel': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'esquina', slot: 'figura' }]],
  'sombra-poste': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'poste', slot: 'figura' }]],
  'tales-corte': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'punto', slot: 'figura' }]],
  'escala-mapa': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'camino', slot: 'figura' }]],
  'papel-factor': [['slide', 'Arrastra la perilla de abajo hasta tu respuesta.', { label: 'factor' }]],
  'tres-crecimientos': [['drag', 'Arrastra a cada material cuántas veces crece.', { tile: '× 5', slot: 'cinta' }]],
  'achica-area': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'esquina', slot: 'figura' }]],
  'lanza-escala': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'avance' }]],
  'misma-area': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'vértice', slot: 'figura' }]],
  'inclina-marco': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'marco', slot: 'figura' }]],
  'trapecio-gemelo': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'lado', slot: 'figura' }]],
  'radio-area': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'borde', slot: 'figura' }]],
  'arco-justo': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'borde', slot: 'figura' }]],
  'borde-mixto': [['drag', 'Arrastra la medida de cada parte del borde.', { tile: '3π', slot: 'curva' }]],
  'rombo-diagonales': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'punta', slot: 'figura' }]],
  'rueda-lanza': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'vueltas' }]],
  'marco-hueco': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'hueco', slot: 'figura' }]],
  'anillo-justo': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'hueco', slot: 'figura' }]],
  'vertice-lejos': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'vértice', slot: 'figura' }]],
  'caja-torcida': [['drag', 'Arrastra el área de cada parte.', { tile: '7', slot: 'esquina' }]],
  'techo-justo': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'techo', slot: 'figura' }]],
  'bandera-onda': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'lado', slot: 'figura' }]],
  'anden-ancho': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'andén', slot: 'figura' }]],
  'llena-lanza': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'pintura' }]],
  'capas-caja': [['slide', 'Arrastra la perilla de abajo hasta tu respuesta.', { label: 'capas' }]],
  'cilindro-altura': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'tapa', slot: 'figura' }]],
  'cono-agua': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'nivel', slot: 'figura' }]],
  'piramide-altura': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'punta', slot: 'figura' }]],
  'caras-caja': [['drag', 'Arrastra el área de cada cara y la de todas juntas.', { tile: '18', slot: 'tapa' }]],
  'cubo-arista': [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'esquina', slot: 'figura' }]],
  'litros-nivel': [['slide', 'Arrastra la perilla de abajo hasta tu respuesta.', { label: 'altura' }]],
  'llena-tanque': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'agua' }]],
  'fila-cine': [['drag', 'Arrastra cada persona a su puesto. Al comprobar se revisan las pistas una por una.', { tile: 'ficha', slot: 'lugar' }]],
  'pisos-edificio': [['drag', 'Arrastra cada familia a su piso.', { tile: 'ficha', slot: 'lugar' }]],
  'un-cambio': [['drag', 'Arrastra una ficha sobre otra: cambian de puesto.', { tile: 'ficha', slot: 'lugar' }]],
  'llegada-carrera': [['drag', 'Arrastra cada atleta a su puesto de llegada.', { tile: 'ficha', slot: 'lugar' }]],
  'mesa-amigos': [['drag', 'Arrastra cada persona a su silla.', { tile: 'ficha', slot: 'lugar' }]],
  'collar-cerrado': [['drag', 'Arrastra cada cuenta a su lugar del collar.', { tile: 'ficha', slot: 'lugar' }]],
  'cambia-mesa': [['drag', 'Arrastra una persona sobre otra: cambian de silla.', { tile: 'ficha', slot: 'lugar' }]],
  'casas-datos': [['drag', 'Arrastra cada dato a su casa.', { tile: 'ficha', slot: 'lugar' }]],
  'frente-silla': [['drag', 'Arrastra el número de la silla de enfrente.', { tile: 'ficha', slot: 'lugar' }]],
  'tres-zonas': [['drag', 'Arrastra cada afirmación a su zona.', { tile: 'ficha', slot: 'lugar' }]],
  'pistas-justas': [['drag', 'Arrastra las pistas a las casillas: deben dejar una sola fila.', { tile: 'ficha', slot: 'lugar' }]],
  'pista-falta': [['drag', 'Arrastra a la casilla la pista que basta.', { tile: 'ficha', slot: 'lugar' }]],
  'vuelta-silla': [['drag', 'Arrastra el señalador hasta la silla donde termina la cuenta.', { tile: 'señal', slot: 'silla' }]],
  'tacha-filas': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'puestos-posibles': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'misma-mesa': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dos-lados': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tacha-cruz': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'hueco-unico': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tabla-ajena': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'casos-si': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'misma-regla': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'equipo-justo': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'quien-seguro': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'rompe-regla': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'maximo-grupo': [['tap', 'Toca los que cumplen; otro toque los quita. Al comprobar se ve por qué.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tabla-oficios': [['tap', 'Un toque pone ✓, otro pone ✗ y otro borra.', { items: ['✓', '✗', ' '], pick: [0] }]],
  'tabla-dos-datos': [['tap', 'Un toque pone ✓, otro pone ✗ y otro borra.', { items: ['✓', '✗', ' '], pick: [0] }]],
  'corre-puesto': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'gira-ruleta': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'cae-caja': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'cae-zona': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'mismo-sabor': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'mezcla-total': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'corta-reparto': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'una-parte': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '12', slot: 'lugar' }]],
  'escala-real': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'escala-plano': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'arregla-razon': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'fr-apila': [['drag', 'Arrastra la punta de cada columna hasta las veces que sale esa respuesta.', { tile: '▲', slot: 'columna' }]],
  'fr-cuantitativas': [['tap', 'Toca las preguntas que dan una cantidad; otro toque las quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'fr-muestra': [['slide', 'Mueve la perilla hasta el tamaño de la encuesta. Al comprobar verás la parte.', { label: 'personas' }]],
  'fr-tabla': [['drag', 'Arrastra cada ficha a la casilla vacía de la tabla.', { tile: '10', slot: 'casilla' }]],
  'fr-corta': [['drag', 'Arrastra los dos cortes de la barra: arriba el primero y abajo el segundo.', { tile: '20', slot: 'corte' }]],
  'fr-peldanos': [['drag', 'Sube cada escalón hasta lo que se lleva acumulado.', { tile: '8', slot: 'escalón' }]],
  'fr-acumulada': [['drag', 'Arrastra cada ficha a la frase que le corresponde.', { tile: '9', slot: 'frase' }]],
  'fr-tiro-parte': [['slide', 'Estira hasta el porcentaje y suelta: la barra crece.', { label: '%' }]],
  'fr-intervalo': [['tap', 'Toca los datos que caen en el intervalo; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'fr-histograma': [['drag', 'Sube cada barra hasta los datos de su intervalo.', { tile: '▲', slot: 'barra' }]],
  'fr-ancho': [['slide', 'Mueve la perilla para cambiar el ancho de los intervalos. Al comprobar salen las barras.', { label: 'ancho' }]],
  'fr-linea': [['drag', 'Arrastra cada punto hasta la altura de su dato.', { tile: '•', slot: 'altura' }]],
  'fr-corchete': [['drag', 'Arrastra los dos extremos del corchete hasta encerrar el tramo.', { tile: '3', slot: 'extremo' }]],
  'fr-lee-histo': [['drag', 'Arrastra cada cantidad a la casilla de su intervalo y el total al final.', { tile: '7', slot: 'tramo' }]],
  'fr-baja': [['tap', 'Toca los tramos en que la línea bajó; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'fr-tiro-cuantos': [['slide', 'Estira hasta la cantidad de datos y suelta.', { label: 'datos' }]],
  'fr-elige': [['drag', 'Arrastra cada gráfica a la información que muestra mejor.', { tile: 'barras', slot: 'caso' }]],
  'fr-porcientos': [['drag', 'Arrastra el porcentaje de cada grupo y la letra del que tiene la mayor parte.', { tile: '75 %', slot: 'grupo' }]],
  'fr-eje': [['drag', 'Arrastra los números que faltan a las rayas del eje.', { tile: '45', slot: 'raya' }]],
  'fr-apilada': [['drag', 'En cada barra, arrastra los dos cortes hasta repartir sus tres partes.', { tile: '25', slot: 'corte' }]],
  'fr-sostiene': [['tap', 'Toca las afirmaciones que los datos sostienen; otro toque las quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'fr-pastel': [['drag', 'Arrastra los dos puntos del borde del círculo para abrir los sectores.', { tile: '•', slot: 'borde' }]],
  'fr-mismos': [['tap', 'Toca las figuras que muestran los mismos datos; otro toque las quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'fr-tiro-puntos': [['slide', 'Estira hasta los puntos de diferencia y suelta.', { label: 'puntos' }]],
  'mc-bloques': [['drag', 'Arrastra cada cifra a su columna y el número completo al último lugar.', { tile: '3', slot: 'lugar' }]],
  'mc-ruedas': [['drag', 'Sube o baja la perilla de cada columna hasta formar el número.', { tile: '7', slot: 'columna' }]],
  'mc-ubica': [['drag', 'Arrastra el punto por la recta hasta el número que te piden.', { tile: '•', slot: 'recta' }]],
  'mc-redondea': [['drag', 'Arrastra el punto de abajo hasta la marca grande más cercana.', { tile: '•', slot: 'marca' }]],
  'mc-canjea': [['slide', 'Mueve las perillas para cambiar de a diez. Ninguna columna debe pasar de 9.', { label: 'canjes' }]],
  'mc-vale': [['drag', 'Arrastra cada ficha al lugar de la cifra que vale eso.', { tile: '40', slot: 'lugar' }]],
  'mc-mayores': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'mc-lanza-redondeo': [['slide', 'Estira hasta el redondeo y suelta: la bola salta sobre la recta.', { label: 'valor' }]],
  'mc-areas': [['drag', 'Arrastra las sillas de cada pedazo y el total a su casilla.', { tile: '60', slot: 'pedazo' }]],
  'mc-billetes': [['slide', 'Mueve las dos perillas: billetes de 10 y de mil para cada persona.', { label: 'billetes' }]],
  'mc-resta': [['drag', 'Arrastra cada cifra: lo que queda arriba al prestar y el resultado.', { tile: '5', slot: 'columna' }]],
  'mc-empaca': [['slide', 'Mueve la perilla hasta el número de paquetes que salen llenos.', { label: 'llenos' }]],
  'mc-area-pedida': [['slide', 'Mueve las columnas hasta completar la cantidad de cuadritos.', { label: 'columnas' }]],
  'mc-tabla': [['tap', 'Toca las casillas donde fila por columna dé el número; otro toque quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'mc-suma': [['drag', 'Arrastra lo que se lleva arriba y cada cifra del resultado abajo.', { tile: '1', slot: 'columna' }]],
  'mc-sube-reparto': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'mc-rectangulos': [['tap', 'Toca los anchos que arman un rectángulo completo; otro toque quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'mc-criba': [['tap', 'Toca los números que hay que tachar; otro toque los devuelve.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'mc-cintas': [['slide', 'Mueve el largo del trozo hasta cortar las dos cintas sin sobras.', { label: 'cm' }]],
  'mc-primas': [['drag', 'Arrastra fichas primas hasta que su multiplicación dé el número.', { tile: '3', slot: 'factor' }]],
  'og-arma-celula': [['drag', 'Arrastra cada nombre a la casilla de la línea que señala esa parte.', { tile: 'núcleo', slot: 'línea' }]],
  'og-quien-hace': [['drag', 'Arrastra cada parte de la célula a la tarea que hace.', { tile: 'núcleo', slot: 'tarea' }]],
  'og-convierte': [['drag', 'Arrastra dentro del dibujo las piezas que le faltan a la célula.', { tile: '●', slot: 'célula' }]],
  'og-caben': [['slide', 'Mueve cuántos caben en fila. Al comprobar se acomodan a escala.', { label: 'en fila' }]],
  'og-apaga': [['slide', 'Apaga la parte que explica lo que dejó de ocurrir.', { label: 'sí / no' }]],
  'og-tamanos': [['drag', 'Arrastra cada nombre a su puesto, del más grande al más pequeño.', { tile: 'virus', slot: 'puesto' }]],
  'og-bacteria': [['tap', 'Toca lo que cumple; otro toque lo quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'og-lanza-tarea': [['slide', 'Estira hasta el número de la parte y suelta: la señal vuela.', { label: 'parte' }]],
  'og-ecuacion': [['drag', 'Arrastra lo que se gasta arriba y lo que sale abajo.', { tile: 'agua', slot: 'sale' }]],
  'og-camino-o2': [['drag', 'Arrastra cada parada al puesto que le toca en el viaje.', { tile: 'sangre', slot: '2' }]],
  'og-reparte-mito': [['drag', 'Arrastra la cantidad de mitocondrias a cada célula.', { tile: 'pocas', slot: 'célula' }]],
  'og-corredor': [['slide', 'Mueve la perilla hasta la actividad que explica lo gastado.', { label: 'actividad' }]],
  'og-mete': [['slide', 'Mueve cuántas moléculas entran y salen con esas glucosas.', { label: 'moléculas' }]],
  'og-respiran': [['tap', 'Toca lo que cumple; otro toque lo quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'og-fermenta': [['drag', 'Arrastra a cada caso lo que sale de él.', { tile: 'CO₂', slot: 'caso' }]],
  'og-sube-oxigeno': [['slide', 'Estira hasta tu cuenta y suelta: el ascensor sube.', { label: 'valor' }]],
  'og-entradas': [['drag', 'Arrastra cada entrada a la hoja o a la raíz.', { tile: 'agua', slot: 'raíz' }]],
  'og-cloroplastos': [['tap', 'Toca las partes de la planta que cumplen; otro toque las quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'og-lampara': [['slide', 'Mueve cada lámpara: 1 es cerca y 3 es lejos.', { label: 'distancia' }]],
  'og-dia-noche': [['slide', 'Mueve cada flecha: hacia abajo el gas entra, hacia arriba sale.', { label: 'gas' }]],
  'og-ciclo': [['drag', 'Arrastra lo que baja y lo que sube entre los dos organelos.', { tile: 'agua', slot: 'sube' }]],
  'og-frases-foto': [['tap', 'Toca las frases correctas; otro toque las quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'og-azucar-destino': [['drag', 'Arrastra cada destino de la glucosa a su uso.', { tile: 'almidón', slot: 'reserva' }]],
  'og-burbujas': [['slide', 'Estira hasta tu cuenta y suelta: suben las burbujas.', { label: 'burbujas' }]],
  'og-cadena': [['drag', 'Arrastra las piezas para armar cada cadena.', { tile: 'glucosa', slot: 'pieza' }]],
  'og-plato': [['slide', 'Mueve las porciones; las barras se llenan al comprobar.', { label: 'porciones' }]],
  'og-digestion': [['drag', 'Arrastra cada paso del viaje a su turno.', { tile: 'paso', slot: 'primero' }]],
  'og-encaja': [['drag', 'Arrastra a cada enzima la molécula que le encaja.', { tile: 'grasa', slot: 'enzima' }]],
  'og-temperatura': [['slide', 'Mueve cuánto trabaja la enzima de cada tubo.', { label: 'actividad' }]],
  'og-proteinas': [['tap', 'Toca los alimentos que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'og-frases-enzima': [['tap', 'Toca las frases correctas; otro toque las quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'og-corta': [['slide', 'Estira hasta el número de cortes y suelta las tijeras.', { label: 'cortes' }]],
  'termometro-cambio': [['slide', 'Mueve la perilla hasta la temperatura del final. Al comprobar, los cambios recorren el termómetro.', { label: '°C' }]],
  'corre-coma': [['slide', 'Mueve la perilla para correr el punto a la derecha o a la izquierda. Al comprobar verás cómo salta.', { label: 'punto' }]],
  'maquina-formula': [['slide', 'Elige con la perilla el número que entra. Al comprobar, la máquina lo procesa paso a paso.', { label: 'entra' }]],
  'patio-cuadrado': [['slide', 'Mueve la perilla para cambiar el lado del cuadrado. Al comprobar, las baldosas entran una por una.', { label: 'lado' }]],
  'saltos-de-diez': [['slide', 'Mueve la perilla: cada salto multiplica por 10. Al comprobar, aparece el tamaño que buscabas.', { label: '× 10' }]],
  'ubica-punto': [['drag', 'Arrastra el punto: primero de lado (x), luego de alto (y). Al comprobar, se recorre el camino.', { tile: '•', slot: '(x, y)' }]],
  'mide-tramo': [['slide', 'Mueve la perilla hasta la distancia entre los dos puntos. Al comprobar, la cinta se tiende.', { label: 'largo' }]],
  'sirve-partes': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'precio-unidad': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'crece-o-baja': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'rectangulo-trabajo': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'tabla-directa': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '12', slot: 'lugar' }]],
  'cuadros-trabajo': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'maquinas-justas': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'raciones-dias': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'lanza-regla': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'tres-viajes': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '12', slot: 'lugar' }]],
  'reloj-encuentro': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'reloj-caza': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'sale-despues': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'media-viaje': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'juntos-llenan': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'segunda-llave': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'lanza-viaje': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'parte-barra': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'piezas-diez': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'porcentaje-barra': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'compara-porciento': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'total-barra': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'parte-de-la-parte': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '12', slot: 'lugar' }]],
  'mezcla-agua': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'tiro-porciento': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'factor-cada': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '12', slot: 'lugar' }]],
  'precio-nuevo': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'dos-cambios': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'cambio-unico': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar, la escena la ejecuta.', { label: 'valor' }]],
  'mismo-final': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'vuelta-atras': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'sin-iva': [['drag', 'Arrastra el punto que brilla hasta tu respuesta. Al comprobar verás si cuadra.', { tile: 'punto', slot: 'figura' }]],
  'tiro-precio': [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  'arbol-ramas': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'se-multiplica': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'placa-casillas': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'rejilla-permitida': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tira-colores': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'interruptores': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'rutas-tramos': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'sube-arbol': [['slide', 'Estira hasta tu cuenta y suelta: el ascensor sube.', { label: 'cuenta' }]],
  'fila-factorial': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'podio-puestos': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'cuantos-candidatos': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'palabras-distintas': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'repetidas-divide': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'paquete-juntos': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'casilla-exigente': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'sube-orden': [['slide', 'Estira hasta tu cuenta y suelta: el ascensor sube.', { label: 'cuenta' }]],
  'mismo-grupo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'orden-no-importa': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'divide-ordenes': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'elige-deja': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'comite-mixto': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'con-o-sin': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'cuantos-saludos': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'sube-grupo': [['slide', 'Estira hasta tu cuenta y suelta: el ascensor sube.', { label: 'cuenta' }]],
  'cruce-numeros': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'suma-y-resta': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'cruce-barras': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'ruletas-alguno': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'lo-contrario': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'todos-ninguno': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'parte-casos': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'sube-casos': [['slide', 'Estira hasta tu cuenta y suelta: el ascensor sube.', { label: 'cuenta' }]],
  'cuadrados-tamano': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'donde-cabe': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'lados-diagonales': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'esquina-cerrada': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'palabra-camino': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tira-larga': [['drag', 'Arrastra cada número a su casilla.', { tile: '6', slot: 'casilla' }]],
  'triangulos-abanico': [['slide', 'Mueve la perilla hasta tu respuesta. Al comprobar se dibuja todo.', { label: 'valor' }]],
  'sube-figuras': [['slide', 'Estira hasta tu cuenta y suelta: el ascensor sube.', { label: 'cuenta' }]],
  'esquina-dos': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'rombo-cuadras': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'termina-ruta': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'mismo-destino': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'vuelve-corto': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'atajo-recto': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'regresa-ya': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'taxi-cuadras': [['slide', 'Estira hasta tu respuesta y suelta.', { label: 'valor' }]],
  'dron-cuadras': [['slide', 'Estira las cuadras y suelta: el dron vuela de lado y luego de alto.', { label: 'cuadras' }]],
  'regla-mide': [['slide', 'Mueve la perilla hasta el largo del objeto. Al comprobar, la raya lo mide.', { label: 'cm' }]],
  'probeta-desplaza': [['slide', 'Mueve la perilla hasta el volumen del objeto. Al comprobar, se marca en la probeta.', { label: 'mL' }]],
  'llena-probeta': [['slide', 'Mueve la perilla para llenar la probeta con la cantidad pedida.', { label: 'mL' }]],
  'balanza-masa': [['slide', 'Mueve la perilla hasta la masa del objeto. Al comprobar, la balanza responde.', { label: 'gramos' }]],
  'peso-planeta': [['slide', 'Mueve la perilla hasta el peso. Al comprobar, el resorte lo marca.', { label: 'N' }]],
  'pon-dato': [['drag', 'Arrastra el punto: primero el valor de abajo y después el de la izquierda.', { tile: '•', slot: '(x, y)' }]],
  'caida-cuadrado': [['slide', 'Mueve la perilla hasta los metros que cae. Al comprobar, la pelota cae.', { label: 'm' }]],
  'convierte-unidades': [['drag', 'Arrastra cada resultado a su renglón. Sobran fichas.', { tile: '2 000', slot: 'm' }]],
  'que-mide': [['drag', 'Arrastra cada magnitud al instrumento que la mide. Sobran fichas.', { tile: 'masa', slot: 'balanza' }]],
  'tipo-relacion': [['drag', 'Arrastra el tipo de relación a cada tabla. Sobran fichas.', { tile: 'directa', slot: 'tabla' }]],
  'arma-molecula': [['slide', 'Mueve cuántos átomos de cada clase lleva la molécula.', { label: 'átomos' }]],
  'cuenta-atomos': [['slide', 'Mueve cuántos átomos de cada clase hay en todas las moléculas.', { label: 'átomos' }]],
  'llena-frasco': [['slide', 'Mueve cuántas partículas de cada clase metes en el frasco.', { label: 'partículas' }]],
  'cuenta-clases': [['slide', 'Mueve cuántas clases de partícula y de átomo ves en el frasco.', { label: 'clases' }]],
  'agita-particulas': [['slide', 'Mueve la temperatura: las estelas crecen con la agitación.', { label: '°C' }]],
  'flecha-calor': [['slide', 'Mueve la perilla para apuntar la flecha del calor.', { label: 'flecha' }]],
  'temperatura-final': [['slide', 'Mueve la temperatura en que queda la mezcla.', { label: '°C' }]],
  'sube-atomos': [['slide', 'Estira hasta tu resultado y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-grados': [['slide', 'Estira hasta tu resultado y suelta: el ascensor sube.', { label: '°C' }]],
  'llena-hueco': [['drag', 'Arrastra a cada hueco la palabra que completa la oración.', { tile: 'is', slot: '…' }]],
  'numero-ingles': [['slide', 'Mueve las decenas y las unidades hasta el número.', { label: 'número' }]],
  'reloj-ingles': [['slide', 'Mueve la hora y los minutos hasta la hora pedida.', { label: 'hora' }]],
  'pon-gato': [['drag', 'Arrastra el gato al lugar que dice la frase.', { tile: 'cat', slot: 'under' }]],
  'ew-canasta': [['tap', 'Toca cada producto una vez por cada unidad; en la canasta, tócalo para sacarlo.', { items: ['apple', 'bread'], pick: [0] }]],
  'ew-precios': [['drag', 'Arrastra cada precio hasta su producto.', { tile: '$3 000', slot: 'manzanas' }]],
  'ew-pedido': [['drag', 'Arrastra cada comida a la bandeja de quien la pidió.', { tile: 'sopa', slot: 'bandeja' }]],
  'ew-nevera': [['drag', 'Arrastra cada producto al lugar donde se guarda.', { tile: 'milk', slot: 'fridge' }]],
  'ew-frase': [['drag', 'Arrastra los pedazos en orden para armar cada frase.', { tile: 'Can I', slot: '1' }]],
  'ew-silueta': [['drag', 'Arrastra cada palabra a su punto del cuerpo.', { tile: 'hand', slot: '?' }]],
  'ew-duele': [['drag', 'Arrastra cada nombre a la parte que le duele.', { tile: 'Ana', slot: '?' }]],
  'ew-atiende': [['drag', 'Arrastra cada paciente hasta quien lo atiende.', { tile: 'tooth', slot: 'dentist' }]],
  'ew-pastillas': [['slide', 'Mueve cada pastilla a su hora del día.', { label: 'hora' }]],
  'ew-muneco': [['slide', 'Mueve las perillas: el muñeco cambia sus brazos y su rodilla.', { label: 'brazo' }]],
  'ew-viste': [['drag', 'Arrastra cada prenda al lugar del cuerpo.', { tile: 'cap', slot: 'cabeza' }]],
  'ew-clima': [['slide', 'Mueve la temperatura y el cielo: el dibujo cambia.', { label: 'clima' }]],
  'ew-maleta': [['drag', 'Arrastra cada prenda a la maleta o déjala en casa.', { tile: 'socks', slot: 'maleta' }]],
  'ew-pinta': [['tap', 'Toca un color y después la prenda que quieres pintar.', { items: ['color', 'prenda'], pick: [0, 1] }]],
  'ew-mapa': [['drag', 'Arrastra al viajero hasta la esquina donde termina la ruta.', { tile: '●', slot: 'museum' }]],
  'ew-letreros': [['drag', 'Arrastra cada letrero a su edificio.', { tile: 'bank', slot: '1' }]],
  'ew-tiquete': [['drag', 'Arrastra cada dato a su renglón del tiquete.', { tile: '7:00', slot: 'Leaves' }]],
  'ew-agenda': [['drag', 'Arrastra cada actividad a su momento del fin de semana.', { tile: 'leer', slot: 'morning' }]],
  'ew-oficios': [['drag', 'Tira un hilo desde cada oficio hasta su cosa.', { tile: 'waiter', slot: 'bandeja' }]],
  'md-medidor': [['slide', 'Mueve cada medidor: dice cuánto obliga la oración.', { label: 'obliga' }]],
  'md-letrero': [['drag', 'Arrastra cada expresión a su letrero.', { tile: 'can', slot: '…' }]],
  'md-consejo': [['drag', 'Arrastra cada consejo a la persona que lo necesita.', { tile: 'rest', slot: 'consejo' }]],
  'md-puertas': [['tap', 'Toca una puerta para abrirla; otro toque la cierra.', {}]],
  'md-interruptor': [['tap', 'Toca un interruptor para encender o apagar esa causa.', {}]],
  'md-mitades': [['drag', 'Tira un hilo desde cada condición hasta su resultado.', { tile: 'If…', slot: 'final' }]],
  'md-camino': [['tap', 'En cada cruce, toca el pedazo por donde sigue la oración.', {}]],
  'md-seguridad': [['slide', 'Mueve cada medidor: la palabra cambia en la oración.', { label: 'seguro' }]],
  'md-frente': [['drag', 'Arrastra los pedazos en orden para armar la pasiva.', { tile: 'is cooked', slot: '2' }]],
  'md-tapa': [['tap', 'Toca un pedazo para taparlo; otro toque lo destapa.', {}]],
  'md-fabrica': [['drag', 'Arrastra cada paso hasta su máquina.', { tile: 'paso', slot: '1' }]],
  'md-aviso': [['drag', 'Arrastra cada palabra a su aviso.', { tile: 'opened', slot: '…' }]],
  'pon-verbo': [['slide', 'Mueve cada perilla: el verbo cambia en la oración.', { label: 'verbo' }]],
  'frecuencia': [['slide', 'Mueve la perilla hasta la palabra que dice qué tan seguido.', { label: 'always' }]],
  'linea-tiempo': [['drag', 'Arrastra la marca al momento de la oración.', { tile: '●', slot: 'yesterday' }]],
  'toca-moleculas': [['tap', 'Toca todas las oraciones correctas; otro toque las suelta.', { items: ['sí', 'no'], pick: [0] }]],
  'toca-elementos': [['tap', 'Toca todos los elementos; otro toque los suelta.', { items: ['O₂', 'CO₂'], pick: [0] }]],
  'toca-calor': [['tap', 'Toca todas las oraciones correctas; otro toque las suelta.', { items: ['sí', 'no'], pick: [0] }]],
  'nombra-atomos': [['drag', 'Arrastra cada nombre a su símbolo. Sobran fichas.', { tile: 'oxígeno', slot: 'O' }]],
  'lee-formula': [['drag', 'Arrastra cuántos átomos tiene cada fórmula.', { tile: '3', slot: 'átomos' }]],
  'que-sustancia': [['drag', 'Arrastra la clase a cada muestra. Sobran fichas.', { tile: 'mezcla', slot: 'clase' }]],
  'separa-mezcla': [['drag', 'Arrastra la forma de separar cada mezcla. Sobran fichas.', { tile: 'filtrar', slot: 'cómo' }]],
  'ordena-agitacion': [['drag', 'Arrastra cada muestra a su lugar. Sobra una ficha.', { tile: 'sopa', slot: 'más' }]],
  'calor-o-temperatura': [['drag', 'Arrastra calor o temperatura a cada frase.', { tile: 'calor', slot: 'frase' }]],
  'elige-unidad': [['tap', 'Toca todas las medidas razonables; otro toque las suelta.', { items: ['2 m', '5 kg'], pick: [0] }]],
  'toca-ejes': [['tap', 'Toca todas las oraciones correctas; otro toque las suelta.', { items: ['abajo', 'a la izquierda'], pick: [0, 1] }]],
  'escalera-unidades': [['drag', 'Arrastra cada resultado a su escalón. Sobran fichas.', { tile: '3 000', slot: 'm' }]],
  'sube-medida': [['slide', 'Estira hasta tu resultado y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-dato': [['slide', 'Estira hasta tu resultado y suelta: el ascensor sube.', { label: 'valor' }]],
  'torres-suma': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'vista-frente': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'vista-izquierda': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'plano-maximo': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'pintura-lugar': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'donde-pintura': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'bloque-adentro': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'alto' }]],
  'sube-cubos': [['slide', 'Estira hasta tu respuesta y suelta.', { label: 'valor' }]],
  'opuestas-molde': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'cierra-cubo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'vecinas-cara': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dado-escondidas': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'vuelca-dado': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'rueda-dado': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'dados-imposibles': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-dado': [['slide', 'Estira hasta tu respuesta y suelta.', { label: 'valor' }]],
  'espejo-vertical': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'letras-espejo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'gira-ele': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'giro-o-espejo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'hora-espejo': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'papel-abierto': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dobla-y-cuenta': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'sube-dobleces': [['slide', 'Estira hasta tu respuesta y suelta.', { label: 'valor' }]],
  'que-lugar': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'valor' }]],
  'termino-lejano': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'saltos-crecen': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'cada-regla': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'rompe-fila': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'suma-dos': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'mezcladas-siguen': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'sube-termino': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'letra-sigue': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'letras-atras': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'brazos-estrella': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'valor' }]],
  'fijo-y-crece': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'escalera-cuatro': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dos-reglas': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'mesas-hexagono': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'valor' }]],
  'sube-patron': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'pieza-ciclo': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'vueltas-sobran': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'dia-semana': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'mismo-residuo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'ultima-ciclo': [['drag', 'Arrastra cada respuesta a su lugar.', { tile: '6', slot: 'lugar' }]],
  'coinciden-otra': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'valor' }]],
  'retrocede-ruleta': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'figura' }]],
  'sube-residuo': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'avanza-clave': [['slide', 'Mueve la perilla hasta los lugares que avanza.', { label: 'lugares' }]],
  'cifra-palabra': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'descifra-mensaje': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'suma-letras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'letra-falta': [['drag', 'Arrastra el señalador hasta la letra.', { tile: 'A', slot: 'letra' }]],
  'prende-focos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['16', '8', '4'], pick: [1] }]],
  'lee-tablero': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'sube-codigo': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'regla-todos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['16', '8', '4'], pick: [1] }]],
  'maquina-cifras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'maquina-dos-pasos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'puestos-cambian': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'devuelve-puestos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'avances-crecen': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'clave-comparada': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'A', slot: 'lugar' }]],
  'sube-regla': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'lee-escala': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'pasa-tabla': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'barra' }]],
  'mayor-tramo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'barra-baja': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'barra' }]],
  'ida-vuelta-porciento': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'abre-sector': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'sector' }]],
  'sector-cantidad': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'sube-grafica': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'nivela-linea': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'línea' }]],
  'dato-para-promedio': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'barra' }]],
  'ordena-centro': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'centros-par': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'dato-exagerado': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'apoyo-grupos': [['drag', 'Arrastra el punto que brilla hasta tu respuesta.', { tile: 'punto', slot: 'apoyo' }]],
  'meses-mas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'sube-centro': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-piso': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'eje' }]],
  'diferencia-real': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'pasan-porciento': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'misma-proporcion': [['slide', 'Mueve la perilla hasta tu respuesta.', { label: 'cuántos' }]],
  'muestra-parecida': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '50', slot: 'lugar' }]],
  'muestras-sirven': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'se-concluye': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-dato-real': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'prende-circuito': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'valor-frases': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'tabla-disyuncion': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'promesa-sigue': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'cuenta-filas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'nombra-columna': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'frase-larga': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'sube-filas': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'niega-y': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'niega-mezclada': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'tabla-negada': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'casos-tumban': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'parejas-negacion': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'pinta-negacion': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'niega-cartel': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'sube-niega': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'zonas-posibles': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'voltea-niega': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'mismo-condicional': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'basta-falta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'revisa-regla': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'deduce-seguro': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'cadena-si': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'sube-regla-si': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'dibujo-contra': [['drag', 'Arrastra el círculo hasta su sitio.', { tile: 'círculo', slot: 'sitio' }]],
  'frase-dibujo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'se-voltea': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'donde-alguien': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'seguro-tres': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'cadena-todos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'tumba-todos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-circulos': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'quien-miente-tres': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tabla-sospechosos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'cadena-acusan': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'frases-opuestas': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'supone-choca': [['drag', 'Arrastra cada ficha a su lugar.', { tile: 'V', slot: 'lugar' }]],
  'tres-cofres': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'culpable-una-verdad': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-mentira': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'arma-receta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'maquina-ida-vuelta': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cuales-conmutan': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'entran-negativos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lee-operacion': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tabla-desigual': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'neutro-de-cada': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-operador': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'dos-parentesis': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'arbol-operador': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lugar-x': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'iguala-lados': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cadena-en-tabla': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'x-consigo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'deshace-operador': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-anidado': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'ct-arma-billetes': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-funde-diez': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-rompe-diez': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-estira-rectangulo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-reparte-platos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-arma-grupos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-alinea-puntos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-devuelta-monedas': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ct-valor-puesto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-cifra-escondida': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-tabla-huecos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-dobla-tabla': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-bloques-producto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-producto-dos-cifras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-division-larga': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-devuelve-dividendo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-que-hago-residuo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-area-decimales': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-reparte-decimales': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-punto-estima': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ct-resta-comprobada': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'ct-todos-rectangulos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'ct-division-comprobada': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'ct-compara-decimales': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'ct-tira-recta': [['slide', 'Estira hasta tu respuesta y suelta: la escena la lanza.', { label: 'valor' }]],
  'ct-lanza-tablas': [['slide', 'Estira hasta tu respuesta y suelta: la escena la lanza.', { label: 'valor' }]],
  'ct-lanza-cociente': [['slide', 'Estira hasta tu respuesta y suelta: la escena la lanza.', { label: 'valor' }]],
  'ct-lanza-decimal': [['slide', 'Estira hasta tu respuesta y suelta: la escena la lanza.', { label: 'valor' }]],
  'fraccion-de-que': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'corta-barra': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'queda-producto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'desde-el-final': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'dejan-lo-mismo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tres-tandas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'porciento-resto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-resto': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'misma-suma': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'sube-baja-igual': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cambia-uno': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'reparte-sobra': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'parte-pesos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cuantos-llegan': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'aportes-nota': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-promedio': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'bloques-volteo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'valor-letras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'suma-con-letras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'resta-con-letras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'siempre-once': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'siete-veces': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'producto-con-letras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-cifras': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'peor-suerte': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'color-pedido': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'seguro-o-suerte': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'corral-pared': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'menor-cerca': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'reparto-distinto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'techo-piso': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-extremo': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'traduce-frases': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sigue-equilibrada': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'pasos-despeje': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'misma-x': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ancho-del-marco': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cinco-seguidos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'dos-cuerdas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-ecuacion': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'hace-cuantos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'tabla-edades': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'todos-iguales': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'aranas-hormigas': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'aguado': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'precio-posible': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'se-llevan-igual': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-edades': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'resta-recibos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'iguala-recibos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lleva-ventaja': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'escalera-unidad': [['drag', 'Arrastra el primer escalón: los demás lo copian.', { tile: '●', slot: 'ahí' }]],
  'historia-quebrada': [['drag', 'Arrastra cada punto de la gráfica hacia arriba o hacia abajo.', { tile: '●', slot: 'ahí' }]],
  'derrite-vela': [['drag', 'Arrastra la llama: la vela baja y el punto de la gráfica también.', { tile: '●', slot: 'ahí' }]],
  'prolonga-recta': [['drag', 'Arrastra los dos puntos que faltan hasta su altura.', { tile: '●', slot: 'ahí' }]],
  'llave-caudal': [['drag', 'Arrastra el final de la recta: el tanque se llena hasta ahí.', { tile: '●', slot: 'ahí' }]],
  'misma-pendiente': [['drag', 'Arrastra el final de cada recta y lee los números de su eje.', { tile: '●', slot: 'ahí' }]],
  'lanza-recta': [['fling', 'Apunta la recta y suelta: sale y el tanque la sigue.', {}]],
  'cuadrados-vivos': [['drag', 'Estira cada cateto: su cuadrado crece con él.', { tile: '●', slot: 'ahí' }]],
  'llena-cuadrado': [['drag', 'Estira el cuadrado; al comprobar, sus casillas se vacían en el grande.', { tile: '●', slot: 'ahí' }]],
  'apoya-escalera': [['drag', 'Arrastra el pie de la escalera por el suelo.', { tile: '●', slot: 'ahí' }]],
  'cuerda-diez': [['drag', 'Arrastra el punto por la cuadrícula.', { tile: '●', slot: 'ahí' }]],
  'cierra-escuadra': [['turn', 'Gira la tabla corta y mira lo que marca la cinta.', {}]],
  'sube-cumbrera': [['drag', 'Sube o baja la punta del techo.', { tile: '●', slot: 'ahí' }]],
  'encaja-viga': [['fling', 'Saca la cinta hasta el largo justo y suelta.', {}]],
  'arco-vertice': [['drag', 'Arrastra el punto más alto: la subida lo sigue.', { tile: '●', slot: 'ahí' }]],
  'pelota-en-t': [['drag', 'Sube cada punto a la altura de ese instante.', { tile: '●', slot: 'ahí' }]],
  'espejo-parabola': [['drag', 'Arrastra el punto a su lugar en la curva.', { tile: '●', slot: 'ahí' }]],
  'pies-chorro': [['drag', 'Arrastra los dos pies de la curva por el suelo.', { tile: '●', slot: 'ahí' }]],
  'corral-cuerda': [['drag', 'Arrastra el fondo del corral y mira la huella de abajo.', { tile: '●', slot: 'ahí' }]],
  'abre-curva': [['drag', 'Sube o baja el punto: la curva abre, cierra o se voltea.', { tile: '●', slot: 'ahí' }]],
  'atrapa-balde': [['fling', 'Lleva el balde a donde cae el agua y suéltalo.', {}]],
  'pendiente-escalon': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'tarifa-recta': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'llega-presupuesto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'vacia-tanque': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cruce-planes': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'zona-conviene': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'lee-pendiente': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'historia-grafica': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tabla-lineal': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-tarifa': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'tercer-lado': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cierran-o-no': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'area-letras': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'junta-terminos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'factor-comun': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cuadrado-falta': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'equivalen-no': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'alcanza-o-no': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'datos-que-sobran': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'vale-o-no': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'desvios-cero': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'mueve-rango': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'arma-caja': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'percentil-puesto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'predice-nube': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'fraccion-recta': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'coma-cientifica': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cruce-grupos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'que-termino': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'mitades-faltan': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'compensa-justo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'varianza-pasos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'suma-igual': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'elige-regular': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lee-caja': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'compara-cajas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'signo-correlacion': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'fuerza-r': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tercer-factor': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'fraccion-decimal': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'opera-cientifica': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'a-que-conjunto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'llena-zonas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cuantos-conjunto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'suma-o-multiplica': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'se-acerca-a': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lugar-lejano': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'riesgo-grupos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'solida-o-no': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'mas-disperso': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dice-la-caja': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'punto-raro': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'causa-o-no': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'entre-los-dos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'pinta-zona': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'verdad-conjuntos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tiene-limite': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'buena-evidencia': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-varianza': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-percentil': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-nube': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-fraccion': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-conjunto': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-sucesion': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-evidencia': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'traslada-punto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'refleja-punto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'rota-punto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'homotecia-punto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cuarto-vertice': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'punto-medio': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'polar-gira': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'boyle-embolo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'charles-globo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'concentra-agua': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'diluye-agua': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'corriente-resistor': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'serie-resistencia': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'que-movimiento': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'polar-a-cartesiana': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'caja-coordenadas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'gas-sube-baja': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'concentracion-tabla': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'mas-o-menos-concentrada': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'paralelo-ramas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'atrae-repele': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'fuerza-cambia': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'que-se-conserva': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'mismo-polar': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'que-prende': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-movimiento': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-distancia': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-gas': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-vatios': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'vertice-parabola': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ancho-maximo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'raices-parabola': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'veces-factor': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'amplitud-onda': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'periodo-onda': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'altura-rueda': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'rango-ventana': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'corte-ejes': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'largo-onda': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cuenta-vibraciones': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'refleja-angulo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'eco-distancia': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'lee-parabola': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'abre-arriba': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tabla-exponencial': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'crece-como': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'log-es': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-o-baja-base': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lee-onda': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'en-que-momento': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lee-cortes': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'contexto-dominio': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'se-acerca-normal': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tono-o-volumen': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'punto-en-curva': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'igual-potencia': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'es-periodica': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dominio-valores': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'es-funcion': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-parabola': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-logaritmo': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-onda': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-funcion': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-rapidez': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'plazo-simple': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'plazo-compuesto': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'antes-del-iva': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'un-solo-descuento': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'cuotas-justas': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'balancea-atomos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'paquetes-limite': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'nivel-ph': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'simple-o-compuesto': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tabla-ahorro': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'traduce-tasa': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'recibo-pago': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cuota-partes': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'masa-cerrada': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'relacion-moles': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'da-el-saldo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'oferta-mejor': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'conserva-atomos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-interes': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-cuota': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'sube-moles': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'punto-comun': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'voltea-o-sigue': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'pinta-intervalo': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'enteros-entre': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-sistema': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'ubica-cada': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'pinta-operacion': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'nombra-dibujo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'zonas-y-total': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ciertas-siempre': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'elementos-de': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'misma-zona': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-union': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'llena-encuesta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'corre-solape': [['slide', 'Corre la barra hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'tres-circulos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'pinta-tres': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'lee-encuesta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'desde-los-totales': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'porciento-comun': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-encuesta': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'toca-primos': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'arbol-primos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'opciones-divisor': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cifra-que-falta': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'tabla-criterios': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'siempre-multiplo': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'basta-con': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'sube-divisores': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'saltos-cada-una': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'paquetes-iguales': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'exponentes-mcd': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cual-de-los-dos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'baldosa-mayor': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'producto-mcd': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'hora-del-cruce': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-mcm': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'siempre-par': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'dos-residuos': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'opera-residuos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ciclo-ultima': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'rueda-semana': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'ultima-por-partes': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'arma-dividendo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-sobrante': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'ruleta-favorables': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'iguala-urnas': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'tabla-diferencia': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'coterminal-rueda': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'radianes-rueda': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'grados-radianes': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'vueltas-sobran-trig': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sector-fraccion': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'vuelta-arco': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'arco-cuenta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'velocidad-cuenta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'catetos-razon': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'lados-nombra': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'razones-tres': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'escalera-apoya': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'notables-rueda': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'recta-notables': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'recta-mitad': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'mirador': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'seis-razones': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'de-una-todas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'depresion-faro': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'punto-unidad': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'gemelos-seno': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'valores-eje': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'gemelos-coseno': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'cuadrante-referencia': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'signo-valor': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'referencia-valor': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ola-amplitud': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'ola-centro': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'lee-ola': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ficha-ola': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ola-periodo': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'ola-desfase': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'lee-periodo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'ficha-desfase': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'arco-inverso': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'rango-inversa': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'triangulo-inversa': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'deshace-inversa': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'pitagoras-uno': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'secante-barra': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'negativo-espejo': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'par-impar': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'simplifica-senos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'demuestra-pasos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'conjugado-trig': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'reemplaza-identidad': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'suma-angulos': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'resta-angulos': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'suma-formula': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'suma-tangente': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'doble-vuelta': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'mitad-angulo': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'doble-cuenta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'mitad-cuenta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'corta-ola': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'pareja-ecuacion': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'despeja-trig': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'factoriza-trig': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'angulo-tercero': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'cuelga-lado': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'senos-ley': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'senos-pareja': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'abre-bisagra': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'area-bisagra': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'cosenos-ley': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cosenos-angulo': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'area-senos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'argumento-plano': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'polar-flecha': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'componentes-polar': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'modulo-argumento': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'producto-polar': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'cociente-polar': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'demoivre-rueda': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'potencia-polar': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'raiz-primera': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'raices-opuestas': [['drag', 'Arrastra el punto por la rueda y comprueba.', { tile: '30°', slot: 'rueda' }]],
  'petalos': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'raices-ordenadas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'fichas-venn': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'solapa-conjuntos': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-recta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'tramo-recta': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-barra': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'barra-factor': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-torre': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'lado-area': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-escalera': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'escalera-salto': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-area': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'rectangulo-barras': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-parabola': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'vertice-mueve': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-cubica': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'toca-raiz': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-fraccion': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cruce-rectas': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'fichas-crece': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'curva-crece': [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]],
  'cuantas-parejas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cero-a-uno': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'punto-escala': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'grupo-gafas': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'sube-favorables': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'lo-que-falta': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'cruce-sin-b': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'fallan-todos': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'no-se-afectan': [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'arbol-bolsa': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'devuelve-o-no': [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]],
  'falla-cuadrado': [['slide', 'Mueve el punto hasta que se cumpla lo pedido.', { label: 'valor' }]],
  'sube-por-ciento': [['slide', 'Estira hasta tu respuesta y suelta: el ascensor sube.', { label: 'valor' }]],
  'lupa-verbo': [['tap', 'Toca una palabra para ponerle la lupa; otro toque la quita.', {}]],
  'quien-lo-hace': [['drag', 'Tira un hilo desde cada acción hasta quien la hace.', { tile: 'canta', slot: 'quién' }]],
  'pinta-oracion': [['tap', 'Escoge un marcador y toca los pedazos que le tocan.', {}]],
  'voltea-escena': [['drag', 'Pon quién lo hace y a quién le pasa: la oración se escribe en orden.', { tile: 'nombre', slot: '¿quién?' }]],
  'arma-dibujo': [['drag', 'Lleva las fichas a los huecos hasta que la oración cuente el dibujo.', { tile: 'ficha', slot: '¿quién?' }]],
  'sujeto-margen': [['drag', 'Lleva cada nombre al lado de la oración que lo calla.', { tile: 'nombre', slot: '¿quién?' }]],
  'misma-escena': [['drag', 'Lleva cada frase a su caja.', { tile: 'frase', slot: 'lo mismo' }]],
  'perilla-quien': [['slide', 'Mueve cada perilla hasta que la oración diga la verdad.', { label: 'quién' }]],
  'corta-ideas': [['tap', 'Toca la última palabra de cada idea: abajo aparece el punto. Otro toque lo quita.', {}]],
  'mueve-coma': [['drag', 'Arrastra la coma entre dos palabras, o toca un hueco: el dibujo cambia.', { tile: ',', slot: 'hueco' }]],
  'pliega-incisos': [['tap', 'Toca un trozo para plegarlo; otro toque lo devuelve.', {}]],
  'dato-a-quien': [['drag', 'Tira un hilo desde cada dato hasta quien describe.', { tile: 'dato', slot: 'quién' }]],
  'cuenta-ideas': [['drag', 'Lleva cada oración a la caja con su número de acciones.', { tile: 'oración', slot: 'una' }]],
  'pinta-esqueleto': [['tap', 'Escoge un marcador y toca los pedazos que le tocan.', {}]],
  'esqueleto-largo': [['drag', 'Lleva a cada hueco el pedazo del esqueleto.', { tile: 'pedazo', slot: '¿qué?' }]],
  'arma-vagones': [['drag', 'Arrastra cada vagón de su asa hasta su puesto.', { tile: 'vagón', slot: 'puesto' }]],
  'interruptor-no': [['tap', 'Toca el interruptor para prender o apagar la palabra: el dibujo cambia.', { items: ['no'], pick: [0] }]],
  'mueve-solo': [['drag', 'Arrastra «solo» delante de un trozo, o toca un hueco: el dibujo cambia.', { tile: 'solo', slot: 'hueco' }]],
  'pinta-gente': [['tap', 'Toca a quienes cumplen la regla; otro toque los suelta.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'caso-regla': [['drag', 'Tira un hilo desde cada caso hasta lo que le pasa.', { tile: 'caso', slot: 'sí' }]],
  'apaga-negaciones': [['tap', 'Toca las dos negaciones que se cancelan; otro toque las devuelve.', {}]],
  'dice-o-contrario': [['drag', 'Lleva cada frase a su caja.', { tile: 'frase', slot: 'lo mismo' }]],
  'falsa-palabra': [['tap', 'Toca en cada resumen el trozo que lo vuelve falso.', {}]],
  'antes-de-leer': [['drag', 'Lleva cada ficha al hueco de la apuesta.', { tile: 'tema', slot: '¿qué?' }]],
  'hilo-bordes': [['drag', 'Tira un hilo desde cada pregunta hasta el borde que la responde.', { tile: '¿quién?', slot: 'autor' }]],
  'donde-mirar': [['drag', 'Lleva cada pregunta al margen del párrafo donde la buscarías.', { tile: '¿?', slot: 'párrafo' }]],
  'portadas': [['drag', 'Pon en cada portada lo que va a hacer el texto.', { tile: 'explicar', slot: 'portada' }]],
  'voz-de-la-fuente': [['drag', 'Tira un hilo desde cada frase hasta la tarjeta que le toca.', { tile: '«…»', slot: 'tarjeta' }]],
  'comprueba-apuesta': [['tap', 'Toca la oración para subrayarla; otro toque la suelta.', {}]],
  'preguntas-previas': [['tap', 'Toca una pregunta para tacharla; otro toque la devuelve.', {}]],
  'orden-fuentes': [['drag', 'Arrastra cada tira de su asa hasta su puesto.', { tile: 'tira', slot: 'puesto' }]],
  'ordena-texto': [['drag', 'Arrastra cada tira de su asa hasta su puesto.', { tile: 'tira', slot: 'puesto' }]],
  'mapa-margen': [['drag', 'Lleva cada nota al margen de su párrafo.', { tile: 'nota', slot: 'margen' }]],
  'talla-idea': [['drag', 'Pon cada resumen en su talla.', { tile: 'idea', slot: 'talla' }]],
  'tacha-resumen': [['tap', 'Toca una oración para tacharla; otro toque la devuelve.', {}]],
  'subraya-tesis': [['tap', 'Toca la oración para subrayarla; otro toque la suelta.', {}]],
  'bisagras': [['drag', 'Lleva cada palabra al hueco que une las dos ideas.', { tile: 'pero', slot: '¿…?' }]],
  'arma-titulo': [['drag', 'Lleva las fichas a los huecos del título.', { tile: 'ficha', slot: 'título' }]],
  'pilares': [['drag', 'Lleva cada oración bajo el techo o al patio.', { tile: 'idea', slot: 'techo' }]],
  'lee-la-orden': [['tap', 'Toca los trozos de la orden que mandan.', {}]],
  'sella-parrafo': [['drag', 'Tira un hilo desde cada opción hasta el párrafo que la prueba.', { tile: 'opción', slot: 'párrafo' }]],
  'dentro-fuera': [['drag', 'Lleva cada opción al lugar donde está.', { tile: 'opción', slot: 'lugar' }]],
  'dice-deduce': [['drag', 'Lleva cada afirmación a su escalón.', { tile: 'frase', slot: 'escalón' }]],
  'descarta-prueba': [['drag', 'Tira un hilo desde cada opción falsa hasta la oración que la desmiente.', { tile: 'falsa', slot: 'prueba' }]],
  'reparte-tiempo': [['slide', 'Mueve las dos perillas para repartir los minutos.', { label: 'minutos' }]],
  'ruta-preguntas': [['drag', 'Arrastra cada paso de su asa hasta su puesto.', { tile: 'paso', slot: 'puesto' }]],
  'pinta-tipos': [['tap', 'Escoge un marcador y toca las oraciones que le tocan.', {}]],
  'pinta-voces': [['tap', 'Escoge un marcador y toca las oraciones que le tocan.', {}]],
  'pinta-preguntas': [['tap', 'Escoge un marcador y toca las oraciones que le tocan.', {}]],
  'pista-tipo': [['drag', 'Tira un hilo desde cada pista hasta su oración.', { tile: 'pista', slot: 'oración' }]],
  'pieza-argumento': [['drag', 'Tira un hilo desde cada pieza hasta su oración.', { tile: 'tesis', slot: 'oración' }]],
  'cambia-tipo': [['drag', 'Lleva las fichas a los huecos.', { tile: 'ficha', slot: 'hueco' }]],
  'todo-o-parte': [['drag', 'Lleva cada propósito a su lugar.', { tile: 'propósito', slot: 'lugar' }]],
  'genero-o-cita': [['drag', 'Lleva cada texto a su lugar.', { tile: 'texto', slot: 'lugar' }]],
  'pasos-del-proceso': [['drag', 'Arrastra cada paso de su asa hasta su puesto.', { tile: 'paso', slot: 'puesto' }]],
  'signo-oficio': [['drag', 'Tira un hilo desde cada oficio hasta el signo.', { tile: 'oficio', slot: '¿?' }]],
  'tira-referente': [['drag', 'Tira un hilo desde cada palabra hasta aquello a lo que apunta.', { tile: 'ese', slot: 'quién' }]],
  'linea-vida': [['drag', 'Lleva cada hecho a su momento.', { tile: 'hecho', slot: 'antes' }]],
  'subraya-rasgo': [['tap', 'Toca la oración para subrayarla; otro toque la suelta.', {}]],
  'ajusta-alcance': [['slide', 'Mueve cada perilla hasta que la oración diga lo mismo que el texto.', { label: 'algunos' }]],
  'cambia-palabra': [['drag', 'Lleva cada ficha al hueco de la palabra tachada.', { tile: 'palabra', slot: '¿…?' }]],
  'balanza-tesis': [['drag', 'Lleva cada dato al plato que le toca: apoya, debilita o no pesa.', { tile: 'dato', slot: 'apoya' }]],
  'suma-pistas': [['drag', 'Lleva arriba dos pistas y abajo lo que juntas permiten saber.', { tile: 'pista', slot: 'entonces' }]],
  'quita-opinion': [['tap', 'Toca una palabra que opina para tacharla; otro toque la devuelve.', {}]],
  'globo-lastre': [['drag', 'Arrastra globos o sacos de arena: el canasto sube o baja y la cuenta se escribe sola.', { tile: 'saco', slot: 'canasto' }], ['tap', 'Déjalo a la altura de la bandera. «Reiniciar» lo devuelve al comienzo.', { items: ['Reiniciar'], pick: [0] }]],
  'voltea-flecha': [['slide', 'Arrastra el multiplicador: la flecha se repite y, a la izquierda del 0, se voltea.', {}]],
  'capas-operacion': [['drag', 'Arrastra un número sobre su vecino: el juego los opera y los funde en uno.', { tile: '5', slot: '8' }], ['drag', 'Para una potencia, junta la base con su exponente (la ficha pequeña de arriba).', { tile: '(−3)', slot: '²' }]],
  'tijera-angulos': [['turn', 'Arrastra la punta de la recta: los cuatro ángulos cambian a la vez.', {}]],
  'paralelas-gira': [['turn', 'Gira la recta de abajo hasta que no se cruce nunca con la de arriba.', {}]],
  'apice-triangulo': [['drag', 'Arrastra el vértice de arriba: los ángulos cambian, pero siempre suman 180°.', { tile: 'C', slot: 'arriba' }]],
  'suma-poligono': [['drag', 'Arrastra desde el punto hasta otro vértice para trazar una diagonal.', { tile: '•', slot: 'vértice' }]],
  'cuadrados-pitagoras': [['drag', 'Arrastra las puntas de los catetos: sus cuadrados crecen y la tira los suma.', { tile: 'cateto', slot: 'más largo' }]],
  'escalera-pared': [['slide', 'Arrastra el pie de la escalera: la punta sube o baja por la pared.', {}]],
  'billar-rebote': [['slide', 'Arrastra la mira por la banda de arriba y suelta: la bola sale.', {}]],
  'tableta-fraccion': [['slide', 'Arrastra el deslizador para cortar la tableta en partes iguales.', {}], ['drag', 'Luego arrastra el dedo sobre la tableta para tomar las partes que pide.', { tile: 'parte', slot: 'tableta' }]],
  'corta-igual': [['slide', 'Arrastra: las dos barras se recortan en pedacitos. Cuando encajan en las dos, se pueden juntar.', {}]],
  // Kit LEC de lectura (spec 2026-11-19-preuda-lectura-textos): el texto va arriba; las fichas se arrastran o se tocan y luego la zona.
  'anticipa-texto': [['drag', 'Antes de leer, mira la ficha y arrastra a cada casilla lo que esperas del texto.', { tile: 'explicar', slot: 'propósito' }]],
  'mapa-del-texto': [['drag', 'Arrastra a cada párrafo lo que hace en el texto. Abajo se arma el esqueleto.', { tile: 'da un ejemplo', slot: '¶3' }]],
  'resume-parrafo': [['drag', 'Arrastra a cada párrafo la frase que dice su idea central. Sobran frases.', { tile: 'idea central', slot: '¶2' }]],
  'donde-buscar': [['drag', 'Lleva cada pregunta al párrafo donde está su respuesta.', { tile: '¿quién?', slot: '¶4' }]],
  'lupa-evidencia': [['drag', 'Pon cada afirmación en su caja: lo dice el texto, se deduce o no lo dice.', { tile: 'afirmación', slot: 'se deduce' }]],
  'intruso-excepto': [['drag', 'Lleva cada opción a su párrafo. La que no tiene párrafo va a «No aparece».', { tile: 'opción B', slot: 'No aparece' }]],
  'palabra-a-la-medida': [['drag', 'Arrastra al hueco la palabra que dice lo mismo que la subrayada en esa oración.', { tile: 'prueba', slot: 'hueco' }]],
  'hilo-referente': [['drag', 'Tira el hilo desde el nudo hasta las palabras a las que se refiere. O tócalas.', { dot: true }]],
  'conector-bisagra': [['drag', 'Arrastra un conector a la bisagra: se dibuja la relación que crea entre las ideas.', { tile: 'sin embargo', slot: 'bisagra' }]],
  'signos-que-hablan': [['drag', 'Arrastra sobre el signo resaltado el oficio que cumple en esa oración.', { tile: 'cita', slot: '« »' }]],
  'quien-lo-dice': [['drag', 'Lleva cada idea a la voz que la sostiene: el autor o cada persona citada.', { tile: 'idea', slot: 'la experta' }]],
  'balanza-argumento': [['drag', 'Pon cada oración en el platillo que apoya o debilita la tesis. Lo ajeno se queda abajo.', { tile: 'dato', slot: 'apoya' }]],
  'termometro-tono': [['drag', 'Lee el fragmento y arrastra la aguja hasta su tono. También puedes tocar el tono.', { dot: true }]],
  'caso-nuevo': [['drag', 'Lleva cada situación a «Aplica la idea» si repite la idea del texto, o a «No la aplica».', { tile: 'situación', slot: 'aplica' }]],
  'puente-dos-textos': [['drag', 'Pon cada idea en «Solo Uno», «Los dos» o «Solo Dos», según qué texto la dice.', { tile: 'idea', slot: 'los dos' }]],
  'ordena-parrafos': [['drag', 'Los párrafos llegan revueltos: arrastra cada uno a su lugar debajo del primero.', { tile: 'párrafo', slot: '2' }]],
  'subraya-prueba': [['drag', 'Arrastra el subrayador hasta la oración que prueba la conclusión de arriba.', { tile: 'subrayador', slot: 'oración' }]],
  'resumen-esencial': [['drag', 'Llena los renglones del resumen solo con las ideas que sostienen todo el texto.', { tile: 'idea', slot: 'renglón' }]],
  'trampa-opcion': [['drag', 'Arrastra a cada opción su sello: la respuesta o la trampa que tiene. Sobra uno.', { tile: 'dice de más', slot: 'B' }]],
  'cadena-causas': [['drag', 'Arma la cadena: pon en cada eslabón un hecho, de la causa al efecto. Sobran hechos.', { tile: 'causa', slot: 'primero' }]],
  'completa-solucion': [['drag', 'Lee el problema y arrastra cada ficha al hueco de la solución donde va.', { tile: '40', slot: 'hueco' }], ['tap', 'Sobran fichas: son los errores típicos. Tocar un hueco lleno devuelve su ficha.', { items: ['40', '24', '15'], pick: [0] }]],
  'caza-error': [['tap', 'Esta solución tiene un paso equivocado. Toca el primer paso que no se justifica.', { items: ['paso 1', 'paso 2', 'paso 3'], pick: [1] }], ['drag', 'Arrastra sobre ese paso cómo debía quedar.', { tile: 'corrección', slot: 'paso 2' }]],
  'en-arma': [['tap', 'Toca las fichas en orden para armar la frase. Tocar una ficha del renglón la devuelve.', { items: ['I', 'am', 'happy'], pick: [0, 1, 2] }], ['tap', 'El botón de audio dice la frase en inglés; el de la tortuga, más despacio.', { items: ['audio', 'despacio'], pick: [0] }]],
  'en-parejas': [['tap', 'Toca una palabra y luego su pareja en la otra columna. Las halladas se apagan.', { items: ['dog', 'perro'], pick: [0, 1] }]],
  'en-imagen': [['tap', 'Escucha o lee la palabra y toca el dibujo que le corresponde.', { items: ['1', '2', '3'], pick: [1] }]],
  'en-hueco': [['tap', 'Toca la ficha que va en el hueco; los huecos se llenan en orden. Tocar uno lleno lo vacía.', { items: ['am', 'is', 'are'], pick: [0] }]],
  'en-dialogo': [['tap', 'Lee la conversación y toca lo que tú responderías.', { items: ['A', 'B', 'C'], pick: [2] }]],
  'en-lee': [['tap', 'Lee el aviso o el texto (toca una palabra subrayada para ver qué significa) y toca la respuesta.', { items: ['A', 'B', 'C'], pick: [0] }]],
  'en-habla': [['tap', 'Escucha la frase, toca el micrófono y dila en voz alta. Si no puedes hablar ahora, sáltala.', { items: ['oír', 'hablar'], pick: [0, 1] }]],
  'sc-ubica': [['drag', 'Arrastra cada ficha a su lugar del mapa; al acercarte, una lupa muestra dónde cae.', { tile: 'ficha', slot: 'mapa' }]],
  'sc-pinta': [['tap', 'Elige un color de la leyenda y toca los territorios que van con él.', { items: ['color', 'mapa', 'mapa'], pick: [0, 1, 2] }]],
  'sc-ruta': [['trace', 'Toca los lugares en el orden del recorrido: la línea se traza de uno a otro.', { labels: ['1', '2', '3'] }]],
  'sc-tematico': [['drag', 'Lee el mapa con su leyenda y suelta cada afirmación en su caja, o toca lo que se pide.', { tile: 'frase', slot: 'caja' }]],
  'lc-ritmo': [['slide', 'Elige tu velocidad y toca Empezar: cada frase se ilumina. Puedes pausar y volver atrás.', {}], ['tap', 'Al terminar, el texto se pliega: responde la pregunta sin mirarlo.', { items: ['A', 'B', 'C'], pick: [1] }]],
  'lc-vineta': [['drag', 'Arrastra a la historieta lo que falta: el globo, la viñeta o el orden de las viñetas.', { tile: 'globo', slot: 'viñeta' }]],
  'lc-evidencia': [['tap', 'Toca las frases del texto que prueban la afirmación: todas y solo esas.', { items: ['frase 1', 'frase 2', 'frase 3'], pick: [0, 2] }]],
  'lc-puente': [['drag', 'Arrastra cada conector a su unión; debajo se dibuja la relación que crea.', { tile: 'por eso', slot: 'unión' }]],
  'lc-titular': [['drag', 'Arma el titular: en una casilla el tema y en la otra lo que se dice de él.', { tile: 'tema', slot: 'casilla' }]],
  'lc-balanza': [['drag', 'Suelta cada dato en «fortalece», «debilita» o «no afecta»: la balanza se inclina.', { tile: 'dato', slot: 'debilita' }]],
  'lc-voces': [['drag', 'Arrastra cada cita hasta la persona que la dice en el texto.', { tile: 'cita', slot: 'autora' }]],
  'lc-ordena': [['drag', 'Arrastra una parte por su asa sobre otra para cambiarlas, o toca dos partes.', { tile: 'párrafo', slot: '2' }]],
  'lc-detective': [['tap', 'Toca las pistas en el texto y luego la conclusión que esas pistas sostienen.', { items: ['pista', 'pista', 'conclusión'], pick: [0, 1, 2] }]],
  'lc-tijera': [['tap', 'Toca lo que sobra para tacharlo: lo que queda debe ser el resumen.', { items: ['idea', 'ejemplo', 'idea'], pick: [1] }]],
  'lc-lupa': [['drag', 'Suelta en la frase el significado que encaja: la frase se relee con él.', { tile: 'significado', slot: 'palabra' }]],
  'lc-esquema': [['drag', 'Llena el mapa del texto: arrastra a cada parte lo que hace en él.', { tile: 'ejemplo', slot: 'párrafo 2' }]],
  'sc-linea': [['drag', 'Arrastra cada hecho hasta su lugar en la línea de tiempo.', { tile: 'hecho', slot: '1810' }], ['tap', 'Toca Acercar (o pellizca) para ver las décadas y afinar el año.', { items: ['Alejar', 'Acercar'], pick: [1] }]],
  'sc-causa': [['drag', 'Arma la cadena: cada ficha provoca la siguiente. Sobran fichas trampa.', { tile: 'causa', slot: 'eslabón 2' }]],
  'sc-red': [['drag', 'Suelta cada efecto en su dimensión del problema.', { tile: 'efecto', slot: 'Social' }], ['tap', 'Luego toca un efecto y el que provoca: se dibuja la flecha.', { items: ['efecto A', 'efecto B'], pick: [0, 1] }]],
  'sc-poder': [['drag', 'Lleva cada pieza a su sala del edificio.', { tile: 'Senado', slot: 'Legislativa' }]],
  'sc-puerta': [['drag', 'Lleva cada caso a la puerta que le corresponde.', { tile: 'caso', slot: 'tutela' }]],
  'sc-actores': [['drag', 'Lleva cada frase a la persona que la diría, o enciende su postura en el semáforo.', { tile: 'frase', slot: 'actor' }]],
  'sc-fuente': [['drag', 'Mira la fuente y su ficha; suelta cada afirmación o dato donde va.', { tile: 'dato', slot: 'lo prueba' }]],
  'sc-mercado': [['slide', 'Arrastra de lado la curva que cambia con la noticia: el equilibrio se mueve solo.', {}]],
  'sc-grafica': [['drag', 'Lee la gráfica y suelta cada afirmación en apoya, contradice o no lo dice.', { tile: 'afirmación', slot: 'apoya' }]],
  'sc-urna': [['drag', 'Arma la mayoría con los grupos que votan, o mueve la participación: la cuenta de votos sale sola.', { tile: 'votos', slot: 'sí' }]],
  'sc-camino': [['drag', 'Pon las estaciones del trámite en orden; el caminante avanza al comprobar.', { tile: 'paso', slot: '1' }]],
  'opcion-examen': [['tap', 'Así sale en el examen: resuelve en tu cuaderno o en tu cabeza y toca la opción correcta.', { items: ['A', 'B', 'C', 'D'], pick: [2] }]],
  'pregunta-examen': [['tap', 'Lee el texto, vuelve al párrafo que pide la pregunta y toca la opción correcta.', { items: ['A', 'B', 'C', 'D'], pick: [2] }]],
  'subraya-texto': [['tap', 'Lee el texto y toca los trozos que responden la consigna: quedan subrayados.', { items: ['El páramo', 'da agua a', 'dos millones'], pick: [2] }], ['tap', 'Tocar otra vez un trozo lo quita. Si hay varias pestañas, cada una es otra consigna.', { items: ['1', '2'], pick: [1] }]],
  'escala-solucion': [['trace', 'Traza una ruta desde la base y une un paso válido por nivel.', {}], ['tap', 'Toca un paso anterior para corregir lo que sigue.', { items: ['x = 4', 'x = 1'], pick: [1, 0] }]],
  'escala-leyes': [['tap', 'Toca las tarjetas en el orden que deja al escalador en la bandera. Se puede deshacer.', { items: ['· x³', '( )²', '÷ x⁴'], pick: [0, 1] }]],
  'escalera-aritmetica': [['slide', 'Arrastra el segundo peldaño: fija la diferencia y toda la escalera se acomoda.', { vert: true }]],
  'espejo-diagonal': [['drag', 'Arrastra cada ficha hasta su reflejo en el espejo y = x.', { dot: true }]],
  'espiral-potencias': [['step', 'Con «× z» y «÷ z» elige cuántas veces multiplicar; la espiral se ve al comprobar.', { from: 2, to: 4, label: 'n' }]],
  'estira-barra': [['slide', 'Estira o encoge la barra con el tirador (o − / +) hasta el porcentaje pedido.', { label: '%' }]],
  'estira-foto': [['slide', 'Arrastra el borde de abajo para fijar el alto sin deformar la foto.', { vert: true }]],
  'etiqueta-rebaja': [['drag', 'Arrastra a cada etiqueta el sticker con su precio final.', { tile: '$ 80', slot: 'etiqueta −20 %' }]],
  'tamiz-rango': [['slide', 'Arrastra los corchetes: los números que quedan adentro forman el conjunto.', {}]],
  'cajas-anidadas': [['drag', 'Arrastra a la membrana las fichas y bolsas que pide la notación.', { tile: '{2, 3}', slot: 'A' }]],
  'gemelos': [['drag', 'Arrastra a la papelera lo que impide la relación; los hilos unen elementos iguales.', { tile: 's', slot: 'papelera' }]],
  'escalera-inclusion': [['drag', 'Arrastra al centro los conjuntos, del más pequeño al más grande: cada uno debe contener al anterior.', { tile: '{a}', slot: 'centro' }]],
  'arbol-partes': [['drag', 'Arrastra un elemento al árbol: cada rama se parte en dos y las hojas se duplican.', { tile: 'p', slot: 'árbol' }]],
  'anillos-subconjunto': [['slide', 'Arrastra el lanzador bajo una estaca y suelta: el aro solo encaja si la estaca lo contiene.', {}]],
  'solapa-cardinal': [['slide', 'Arrastra B sobre A: lo que comparten pasa a la zona común y la cuenta se escribe sola.', {}]],
  'goma-diferencia': [['drag', 'Arrastra a la goma los elementos que la operación deja por fuera.', { tile: '2', slot: 'goma' }]],
  'busca-b': [['drag', 'Arrastra elementos del universo a B hasta que se cumplan las dos pistas.', { tile: '4', slot: 'B' }]],
  'pares-cero': [['drag', "Una ficha + sobre una − se anulan. Para restar, quita fichas; si faltan, agrega pares cero.", {"tile": "+", "slot": "−"}]],
  'flecha-resta': [['slide', "Arrastra la cola al valor de antes y la punta al de después: la flecha mide el cambio.", {}]],
  'agrupa-fraccion': [['slide', "Arrastra la manija para juntar las partes de la barra en grupos iguales.", {}]],
  'espiral-teodoro': [['turn', "Gira la punta alrededor del centro: cada triángulo nuevo suma uno bajo la raíz.", {}]],
  'agrupa-amigos': [['drag', "Arrastra los números de a dos a cada plato: cada plato muestra su suma.", {"tile": "17", "slot": "plato"}]],
  'une-rectangulos': [['drag', "Arrastra junto a la base los rectángulos que tienen su mismo alto.", {"tile": "6·3", "slot": "base"}]],
  'deshaz-camino': [['drag', "Arrastra a las puertas de regreso las tarjetas que deshacen cada paso.", {"tile": "−3", "slot": "puerta"}]],
  'multiplica-primero': [['drag', "Arrastra un factor sobre otro para multiplicarlos primero.", {"tile": "25", "slot": "4"}]],
  'vagon-inverso': [['slide', "Estira el resorte o elige el factor, y suelta: el vagón corre o la liga se estira.", {}]],
  'resta-opuesto': [['drag', "Voltea la flecha de abajo y pégala en la punta de la de arriba.", {"tile": "−b", "slot": "punta"}]],
  'parte-flecha': [['slide', "Corre la tijera para partir la flecha; si el divisor es negativo, voltea el pedazo.", {}]],
  'rebote-signos': [['slide', "Arrastra la ficha al punto de salida y suelta: salta sola.", {}]],
  'espejo-desigualdad': [['slide', "Arrastra el control: abajo se ven las imágenes y el signo entre ellas.", {}]],
  'barra-razon': [['slide', "Arrastra la manija para partir la cinta en dos tramos.", {}]],
  'rejilla-razon': [['paint', "Pasa el dedo por las baldosas para pintarlas o despintarlas.", {}]],
  'receta-escala': [['slide', "Arrastra las porciones: todos los ingredientes cambian en la misma razón.", {}]],
  'bici-cambios': [['slide', "Arrastra la cadena a un piñón y suelta: la bici pedalea sola.", {}]],
  'llaves-tanque': [['slide', "Elige cuántas llaves abrir y suelta: el agua corre y el reloj cuenta.", {}]],
  'mapa-escala': [['slide', "Arrastra el pueblo B sobre la regla del mapa.", {}]],
  'tanque-porcentaje': [['slide', "Sube la marca de nivel a los litros justos y suelta: el agua llena hasta ahí.", {}]],
  'precio-original': [['slide', "Arrastra el precio de antes: el cambio se aplica y se ve el de ahora.", {}]],
  'factor-cambio': [['slide', "Arrastra el factor hasta que la barra de antes quede igual a la de después.", {}]],
  'rampa-precio': [['slide', "Gira el sello y suelta: la etiqueta baja y cambia de precio al pasar.", {}]],
  'semanas-rebaja': [['slide', "Arrastra las semanas: aparece una barra por semana.", {}]],
  'sube-y-baja': [['slide', "Arrastra el porcentaje que sube y luego baja.", {}]],
  'escalera-potencias': [['slide', "Arrastra la marca por la escalera: subir multiplica por la base y bajar divide.", {}]],
  'cubo-bloques': [['slide', "Arrastra la arista: el cubo se arma con bloquecitos.", {}]],
  'cancela-pisos': [['drag', "Arrastra una ficha de arriba sobre una de abajo: la pareja se cancela.", {"tile": "x", "slot": "x"}]],
  'copias-potencia': [['slide', "Arrastra la manija para hacer copias de la caja de factores.", {}]],
  'fraccion-exponente': [['slide', "Arrastra la regla de la raíz y la de la potencia.", {}]],
  'absoluto-raiz': [['slide', "Arrastra x por la recta y mira x², la raíz y la distancia al cero.", {}]],
  'suma-raices': [['slide', "Arrastra el lado del cuadrado nuevo hasta que su área sea la suma.", {}]],
  'racionaliza-uno': [['drag', "Arrastra una tarjeta que valga 1 sobre la fracción.", {"tile": "√3/√3", "slot": "fracción"}]],
  'copias-raiz': [['slide', "Arrastra hasta que el segmento de abajo mida lo mismo que la fila de arriba.", {}]],
  'goteo-tanque': [['slide', "Arrastra las mediciones: aparece una barra por hora.", {}]],
  'poste-cerca': [['slide', 'Arrastra cuántos postes poner: entre dos postes hay un tramo.', {}]],
  'nivela-barras': [['slide', "Arrastra la línea hasta que lo que sobra arriba llene lo que falta abajo.", {}]],
  'alcancia-semanas': [['slide', "Arrastra las semanas: la alcancía muestra el total.", {}]],
  'razon-terminos': [['slide', "Arrastra la razón: los términos de en medio se llenan solos.", {}]],
  'carrera-crecimiento': [['slide', "Arrastra el puesto y compara la barra que suma con la que multiplica.", {}]],
  'cultivo-celulas': [['slide', "Arrastra las generaciones: las células se multiplican.", {}]],
  'cuadrado-mitades': [['slide', "Arrastra las capas: cada una pinta parte de lo que falta.", {}]],
  'torre-geometrica': [['slide', "Arrastra cuántos términos apilar en la torre.", {}]],
  'ajusta-razon': [['slide', "Arrastra la razón y mira hacia dónde van las sumas parciales.", {}]],
  'sigma-indices': [['slide', "Arrastra los dos topes: desde dónde y hasta dónde va k.", {}]],
  'cambia-indice': [['slide', "Arrastra el corrimiento hasta alinear los términos.", {}]],
  'factorial-cajas': [['slide', "Arrastra cuántos objetos se ponen en fila.", {}]],
  'bloques-polinomio': [['drag', "Arrastra bloques de la bandeja a la mesa; un bloque y su opuesto se anulan.", {"tile": "x²", "slot": "mesa"}]],
  'reduce-semejantes': [['drag', "Arrastra un bloque sobre otro igual de color contrario: se anulan.", {"tile": "x", "slot": "−x"}]],
  'resta-voltea': [['drag', "Pasa cada bloque de Q por el volteador y luego llévalo a la mesa.", {"tile": "x", "slot": "volteador"}]],
  'evalua-polinomio': [['slide', "Arrastra x por la recta: cada término muestra cuánto vale.", {}]],
  'llena-rectangulo': [['drag', "Arrastra bloques al marco hasta llenarlo.", {"tile": "x", "slot": "marco"}]],
  'parte-cuadrado': [['slide', "Arrastra el corte del lado: el cuadrado se parte en cuatro piezas.", {}]],
  'diferencia-cuadrados': [['slide', "Arrastra a y b: el cuadrado pierde una esquina y queda un rectángulo.", {}]],
  'binomios-comun': [['slide', "Arrastra a y b: el rectángulo se llena de barras y cuadritos.", {}]],
  'marco-cuadro': [['slide', "Arrastra el lado del cuadro: el marco se dibuja con su área.", {}]],
  'triangulo-pascal': [['drag', "Arrastra fichas a las casillas vacías de la fila.", {"tile": "10", "slot": "casilla"}]],
  'elige-parentesis': [['drag', "Arrastra fichas b a los paréntesis; cada manera nueva queda anotada.", {"tile": "b", "slot": "( a + b )"}]],
  'exponentes-binomio': [['slide', "Arrastra el número de término: los exponentes cambian.", {}]],
  'fila-potencia': [['slide', "Arrastra la fila de Pascal y mira cuánto suma.", {}]],
  'once-potencias': [['slide', "Arrastra n y compara la fila de Pascal con las cifras de 11ⁿ.", {}]],
  'factor-comun-bloques': [['slide', "Arrastra el número de filas: los bloques se reparten.", {}]],
  'diferencia-esquina': [['slide', "Arrastra el lado de la esquina que se quita.", {}]],
  'suma-producto': [['slide', "Arrastra las dos fichas por la recta: arriba se ven su suma y su producto.", {}]],
  'agrupa-terminos': [['drag', "Arrastra los términos de a dos a cada caja.", {"tile": "x³", "slot": "caja"}]],
  'plano-complejo': [['drag', "Arrastra el punto: el ancho es la parte real y el alto la imaginaria.", {"tile": "•", "slot": "plano"}]],
  'vueltas-i': [['turn', "Gira la flecha: cada cuarto de vuelta es multiplicar por i.", {}]],
  'suma-complejos': [['drag', "Arrastra la punta de la segunda flecha: sale de la punta de la primera.", {"tile": "z₂", "slot": "estrella"}]],
  'conjugado-espejo': [['drag', "Arrastra el punto al reflejo de z en el eje real.", {"tile": "z̄", "slot": "reflejo"}]],
  'modulo-circulo': [['slide', "Arrastra el borde del círculo hasta que pase por el punto.", {}]],
  'despeja-x': [['drag', "Arrastra una tarjeta a la ecuación: se aplica a los dos lados.", {"tile": "−5", "slot": "ecuación"}]],
  'encuentro-caminantes': [['slide', "Arrastra el reloj: los dos caminantes avanzan.", {}]],
  'consecutivos': [['slide', "Arrastra el primer número: los demás lo siguen.", {}]],
  'sin-o-infinitas': [['slide', "Arrastra d y mira las dos rectas.", {}]],
  'perimetro-x': [['slide', "Arrastra el ancho del rectángulo.", {}]],
  'simetria-parabola': [['slide', "Arrastra la recta de simetría.", {}]],
  'abertura-a': [['slide', "Arrastra a: la parábola se abre, se cierra o se voltea.", {}]],
  'forma-canonica': [['slide', "Arrastra h y k hasta que la parábola de trazos se monte encima.", {}]],
  'ingreso-maximo': [['slide', 'Arrastra el precio y mira el punto en la gráfica del ingreso.', {}]],
  'producto-cero': [['slide', "Arrastra las dos marcas: busca dónde se anula algún factor.", {}]],
  'discriminante-traslada': [['slide', "Arrastra c: la parábola sube o baja.", {}]],
  'raices-simetricas': [['slide', "Arrastra la distancia: las dos marcas se abren desde el eje.", {}]],
  'area-ecuacion': [['slide', "Arrastra x: el terreno cambia y se ve su área.", {}]],
  'bolsas-residuo': [['slide', "Arrastra cuántas bolsas llenar: lo que queda suelto es el residuo.", {}]],
  'grado-cociente': [['slide', "Arrastra el grado del cociente hasta igualar la torre de P.", {}]],
  'lado-faltante': [['slide', "Arrastra el otro lado del rectángulo: lo que no cabe es el residuo.", {}]],
  'completa-identidad': [['slide', "Arrastra el residuo hasta que la igualdad se cumpla.", {}]],
  'iguala-coeficientes': [['slide', "Arrastra a y b y compara coeficiente por coeficiente.", {}]],
  'signo-divisor': [['slide', "Arrastra c: la altura de la gráfica en c es el residuo.", {}]],
  'llena-sintetica': [['drag', "Arrastra fichas a la fila de abajo de la tabla.", {"tile": "−1", "slot": "casilla"}]],
  'factor-k': [['slide', "Arrastra k hasta que el residuo P(c) sea cero.", {}]],
  'arma-factores': [['drag', "Arrastra a cada casilla el número que anula ese factor.", {"tile": "3", "slot": "(x − □)"}]],
  'tramo-signo': [['slide', "Arrastra la ficha de prueba por los tramos de la recta.", {}]],
  'multiplicidad': [['slide', "Arrastra el exponente de cada cero: la curva cruza o rebota.", {}]],
  'prueba-candidatos': [['drag', "Arrastra un candidato al probador; si da 0, llévalo a los ceros.", {"tile": "2", "slot": "probador"}]],
  'arma-ceros': [['drag', "Arrastra fichas de cero a la recta; una sobre otra es un cero repetido.", {"tile": "cero", "slot": "recta"}]],
  'factoriza-cubica': [['slide', "Arrastra c buscando un cero del polinomio.", {}]],
  'prohibidos': [['drag', "Arrastra cruces a la recta, a los valores que anulan el denominador.", {"tile": "✕", "slot": "recta"}]],
  'evalua-racional': [['slide', "Arrastra x y mira el numerador y el denominador.", {}]],
  'cerca-asintota': [['slide', "Arrastra la distancia al valor prohibido: la fracción se dispara.", {}]],
  'denominador-comun': [['drag', "Arrastra a la caja los factores del común denominador.", {"tile": "x", "slot": "caja"}]],
  'amplifica-fraccion': [['drag', "Arrastra a cada fracción el factor que le falta.", {"tile": "x", "slot": "fracción"}]],
  'resta-fracciones': [['drag', "Arrastra el signo menos sobre cada término.", {"tile": "−", "slot": "término"}]],
  'voltea-divide': [['drag', "Arrastra la segunda fracción al volteador y luego junto a la primera.", {"tile": "a/b", "slot": "volteador"}]],
  'multiplica-cancela': [['drag', "Arrastra un factor de arriba sobre uno igual de abajo.", {"tile": "x", "slot": "x"}]],
  'dos-rectas': [['drag', "Arrastra el punto hasta el cruce de las dos rectas.", {"tile": "•", "slot": "cruce"}]],
  'elimina-variable': [['slide', "Arrastra k hasta que la barra de y desaparezca.", {}]],
  'dos-compras': [['slide', "Arrastra los dos precios hasta que cuadren los dos recibos.", {}]],
  'corte-parabola-recta': [['slide', "Arrastra la recta arriba o abajo hasta el corte marcado.", {}]],
  'circulo-recta': [['slide', "Arrastra la recta y mira cuántas veces corta el círculo.", {}]],
  'rectangulo-pa': [['drag', "Arrastra la esquina del rectángulo: perímetro y área a la vez.", {"tile": "•", "slot": "esquina"}]],
  'parciales-tapar': [['slide', "Arrastra A y B hasta que las barras lleguen a su meta.", {}]],
  'tapa-evalua': [['drag', "Arrastra la tapa a un factor y lleva el número a su casilla.", {"tile": "tapa", "slot": "factor"}]],
  'ajusta-exponencial': [['slide', "Arrastra a y b hasta que la curva pase por los dos puntos.", {}]],
  'mueve-asintota': [['drag', "Arrastra el punto ancla: la curva y su asíntota lo siguen.", {"tile": "•", "slot": "lugar"}]],
  'mitad-espejo': [['slide', "Arrastra x hasta la altura pedida.", {}]],
  'hacia-e': [['slide', "Arrastra n, el número de pagos al año.", {}]],
  'exponente-buscado': [['slide', "Arrastra el exponente: cuántas veces se multiplica por la base.", {}]],
  'entre-potencias10': [['drag', "Arrastra el número a su tramo entre potencias de 10.", {"tile": "N", "slot": "tramo"}]],
  'expande-log': [['drag', "Arrastra a cada término el número que lo multiplica.", {"tile": "2", "slot": "□·log x"}]],
  'cabe-barra': [['slide', "Arrastra cuántas barras de abajo caben en la de arriba.", {}]],
  'baja-con-log': [['drag', "Arrastra operaciones a la ecuación hasta dejar la x sola.", {"tile": "log", "slot": "ecuación"}]],
  'media-vida': [['slide', "Arrastra el tiempo por la curva de decaimiento.", {}]],
  'sube-al-exponente': [['slide', "Arrastra x hasta que el logaritmo llegue a la altura pedida.", {}]],
  'cambio-u': [['drag', "Arrastra banderas a los ceros de u que sirven.", {"tile": "bandera", "slot": "eje u"}]],
  'tasa-unitaria': [['slide', "Arrastra el precio de una unidad hasta llenar la barra del paquete.", {}]],
  'tabla-compuesta': [['slide', "Arrastra cuánto rinde cada casilla.", {}]],
  'estira-todo': [['slide', "Estira la barra del total hasta que la marca caiga en la parte.", {}]],
  'oferta-lleve': [['slide', "Arrastra el descuento hasta cubrir lo que no se paga.", {}]],
  'puntos-o-porciento': [['slide', "Arrastra el cambio relativo, medido sobre el valor de antes.", {}]],
  'ubica-potencias': [['drag', "Arrastra cada potencia a su valor en la recta.", {"tile": "2⁵", "slot": "recta"}]],
  'reparte-exponente': [['slide', "Arrastra el exponente de cada factor.", {}]],
  'lado-cubo': [['slide', "Arrastra el lado del cubo hasta el volumen pedido.", {}]],
  'indice-radical': [['slide', "Arrastra el índice y el radicando.", {}]],
  'arregla-termino': [['slide', "Arrastra una barra arriba o abajo.", {}]],
  'suma-impares': [['slide', "Arrastra cuántas escuadras de impares pones.", {}]],
  'zigzag-razon': [['slide', "Arrastra la razón de la progresión.", {}]],
  'periodico-serie': [['slide', "Arrastra numerador y denominador.", {}]],
  'producto-telescopico': [['slide', "Arrastra el límite de arriba del producto.", {}]],
  'monomio-area': [['slide', "Arrastra el número y el exponente del área.", {}]],
  'cubo-del-binomio': [['slide', "Arrastra los tres coeficientes.", {}]],
  'elige-comite': [['slide', "Arrastra cuántas personas tiene el comité.", {}]],
  'parte-medio': [['slide', "Arrastra m y n hasta cumplir suma y producto.", {}]],
  'cuadrado-complejo': [['drag', "Arrastra z por el plano.", {"tile": "z", "slot": "plano"}]],
  'edades-barras': [['slide', "Arrastra la edad del hijo.", {}]],
  'tres-puntos': [['slide', "Arrastra a, b y c hasta pasar por los puntos.", {}]],
  'vieta-raices': [['slide', "Arrastra las dos raíces por el eje.", {}]],
  'reparte-terminos': [['drag', "Arrastra a cada casilla el cociente de su término.", {"tile": "3x²", "slot": "casilla"}]],
  'divisor-fraccion': [['slide', "Arrastra c hasta que el divisor valga cero.", {}]],
  'ceros-fraccion': [['drag', "Arrastra banderas a los ceros.", {"tile": "bandera", "slot": "eje"}]],
  'signo-afuera': [['drag', "Arrastra el −1 sobre un factor para escribirlo al revés.", {"tile": "−1", "slot": "factor"}]],
  'fraccion-compuesta': [['drag', "Arrastra el multiplicador sobre la fracción.", {"tile": "2x", "slot": "fracción"}]],
  'escalera-sistema': [['slide', "Arrastra x, y y z hasta encender las tres.", {}]],
  'parciales-repetido': [['slide', "Arrastra A y B hasta que las barras lleguen.", {}]],
  'cruce-potencias': [['drag', "Arrastra banderas a los cruces.", {"tile": "bandera", "slot": "cruce"}]],
  'regla-del-72': [['slide', "Arrastra los años hasta el primero que cumple.", {}]],
  'escala-sonido': [['slide', "Arrastra el sonido por la escala de decibeles.", {}]],
  'dos-ciudades': [['slide', "Arrastra los años hasta el primero que cumple.", {}]],
  'factor-area': [['slide', "Arrastra el factor k que multiplica las longitudes.", {}]],
  'tales-rectas': [['drag', "Arrastra B' hasta que BB' quede paralela a AA'.", {"tile": "B'", "slot": "recta"}]],
  'corta-paralelogramo': [['slide', "Arrastra la base hasta el área pedida.", {}]],
  'mide-circulo': [['drag', "Arrastra el borde del círculo hasta la medida pedida.", {"tile": "r", "slot": "borde"}]],
  'trapecio-promedio': [['drag', "Arrastra el ancho del rectángulo hasta igualar el área.", {"tile": "ancho", "slot": "trapecio"}]],
  'triangulo-cuadricula': [['drag', "Arrastra el vértice por la cuadrícula hasta el área pedida.", {"tile": "•", "slot": "punto"}]],
  'poligono-cuadricula': [['drag', "Arrastra el vértice suelto por la cuadrícula.", {"tile": "•", "slot": "punto"}]],
  'sombreado-resta': [['drag', "Arrastra el borde de la figura de adentro.", {"tile": "borde", "slot": "cuadrado"}]],
  'prisma-capas': [['slide', "Arrastra la altura: cada capa es una copia de la base.", {}]],
  'cono-tercio': [['slide', "Arrastra la altura del cono hasta el volumen pedido.", {}]],
  'desarrollo-caja': [['slide', "Arrastra la altura de la caja hasta la superficie pedida.", {}]],
  'fila-pistas': [['drag', "Arrastra cada nombre a su puesto; las pistas se marcan al cumplirse.", {"tile": "Ana", "slot": "puesto"}]],
  'edificio-pisos': [['drag', "Arrastra cada nombre a su piso; las pistas se marcan al cumplirse.", {"tile": "Ana", "slot": "piso"}]],
  'carrera-llegada': [['drag', "Arrastra cada corredor a su puesto de llegada.", {"tile": "Ana", "slot": "puesto"}]],
  'dias-semana': [['drag', "Arrastra cada actividad a su día de la semana.", {"tile": "Arte", "slot": "día"}]],
  'mesa-redonda': [['drag', "Arrastra cada nombre a una silla; la primera persona ya está sentada.", {"tile": "Ana", "slot": "silla"}]],
  'collar-cuentas': [['drag', "Arrastra cada cuenta a un hueco del collar.", {"tile": "roja", "slot": "hueco"}]],
  'brujula-casas': [['drag', "Arrastra cada nombre a su casa alrededor de la plaza.", {"tile": "Ana", "slot": "casa"}]],
  'descarta-casos': [['drag', "Arrastra una pista sobre la tarjeta que la incumple para tacharla.", {"tile": "pista", "slot": "tarjeta"}]],
  'gira-mesa': [['turn', "Arrastra alrededor de la mesa de la derecha para girarla.", {}]],
  'ronda-saltos': [['drag', "Arrastra la corona hasta la persona que se queda.", {"tile": "corona", "slot": "persona"}]],
  'tabla-cruces': [['drag', "Arrastra las fichas ✓ a la tabla: una por fila y columna.", {"tile": "✓", "slot": "casilla"}]],
  'casilleros': [['drag', "Arrastra cada cosa al casillero de su dueño.", {"tile": "balón", "slot": "casillero"}]],
  'tres-listas': [['drag', "Arrastra colores y mascotas a las casillas de cada persona.", {"tile": "rojo", "slot": "casilla"}]],
  'comite-reglas': [['drag', "Arrastra personas al comité y de vuelta; las reglas se marcan.", {"tile": "F", "slot": "comité"}]],
  'tiene-podria': [['drag', "Prueba casos arriba y arrastra cada afirmación a su zona.", {"tile": "O va", "slot": "zona"}]],
  'trabajo-conjunto': [['slide', "Arrastra las horas que trabajan juntos hasta llenar el tanque.", {}]],
  'velocidad-media': [['slide', "Arrastra la velocidad constante que hace el viaje en el mismo tiempo.", {}]],
  'persecucion': [['slide', "Arrastra el tiempo hasta que los dos carros coincidan.", {}]],
  'arbol-opciones': [['slide', "Arrastra cuántas ramas tiene el nivel que falta.", {}]],
  'placas-codigo': [['drag', "Arrastra a cada casilla cuántas opciones tiene.", {"tile": "26", "slot": "casilla"}]],
  'anagramas': [['drag', "Arrastra al denominador un k! por cada letra repetida.", {"tile": "2!", "slot": "abajo"}]],
  'saludos': [['drag', "Arrastra de una persona a otra para trazar su saludo.", {"tile": "A", "slot": "B"}]],
  'diagonales': [['drag', "Arrastra de un vértice a otro no vecino para trazar la diagonal.", {"tile": "•", "slot": "vértice"}]],
  'cuenta-triangulos': [['drag', "Arrastra sobre la base de una recta a otra para marcar un triángulo.", {"tile": "•", "slot": "base"}]],
  'cuenta-cuadrados': [['slide', "Arrastra cuántos cuadrados hay de cada tamaño.", {}]],
  'complemento-conteo': [['drag', "Arrastra fichas: arriba todos los casos, abajo los que no sirven.", {"tile": "10", "slot": "casilla"}]],
  'suma-casos': [['drag', "Arrastra + o × al hueco entre los dos grupos.", {"tile": "+", "slot": "hueco"}]],
  'ruta-cuadras': [['trace', "Arrastra el dedo por las calles de A hasta B.", {}]],
  'brujula-pasos': [['drag', "Arrastra la ficha a la esquina donde termina el recorrido.", {"tile": "•", "slot": "esquina"}]],
  'punto-distancia': [['drag', "Arrastra la casa a la esquina que cumple las dos distancias.", {"tile": "casa", "slot": "esquina"}]],
  'torres-vistas': [['slide', "Arrastra cada casilla hacia arriba o abajo para cambiar su altura.", {}]],
  'cubos-ocultos': [['slide', "Arrastra el total de cubos, contando los escondidos.", {}]],
  'cubo-pintado': [['slide', "Arrastra cuántos cubitos tienen 3, 2, 1 y ninguna cara pintada.", {}]],
  'arma-desarrollo': [['drag', "Arrastra cuadrados a la cuadrícula hasta que el cubo cierre.", {"tile": "+", "slot": "casilla"}]],
  'caras-opuestas': [['drag', "Arrastra a cada hueco la letra que queda en la cara opuesta.", {"tile": "A", "slot": "hueco"}]],
  'dado-siete': [['drag', "Arrastra los números a las caras escondidas del dado.", {"tile": "6", "slot": "cara"}]],
  'espejo-figura': [['paint', "Pinta arrastrando las casillas del reflejo.", {}]],
  'gira-figura': [['turn', "Arrastra alrededor de la figura para girarla.", {}]],
  'dobla-papel': [['slide', "Arrastra cuántos agujeros habrá al abrir la hoja.", {}]],
  'reloj-espejo': [['turn', "Arrastra el minutero hasta la hora real.", {}]],
  'espejo-palabra': [['drag', "Arrastra las letras en el orden en que se ven en el espejo.", {"tile": "S", "slot": "casilla"}]],
  'diferencias-escalera': [['drag', "Arrastra la barra que falta; abajo se ven las diferencias.", {}]],
  'fibonacci-suma': [['drag', "Arrastra la barra que falta hasta que cada suma se cumpla.", {}]],
  'alterna-dos': [['drag', "Arrastra la barra que sigue; cada color es una sucesión.", {}]],
  'letras-salto': [['drag', "Arrastra la barra: su altura es la posición de la letra.", {}]],
  'figura-patron': [['drag', "Arrastra la figura que falta para darle sus puntos.", {}]],
  'ciclo-reloj': [['turn', "Gira la flecha de la rueda hasta el día pedido.", {}]],
  'ciclo-colores': [['drag', "Arrastra una cuenta de la bandeja al hueco de la posición pedida.", {}]],
  'ultima-cifra': [['slide', "Desliza el marcador hasta la cifra en que termina la potencia.", {}]],
  'clave-simbolos': [['drag', "Arrastra fichas de la bandeja a las casillas para cifrar o descifrar.", {}]],
  'permuta-codigo': [['drag', "Arrastra las letras a las casillas en el orden del código.", {}]],
  'rueda-cesar': [['turn', "Gira el anillo de adentro hasta que la pista se cumpla.", {}]],
  'altura-letras': [['drag', "Sube cada columna hasta la altura de su letra.", {}]],
  'binario-luces': [['tap', "Toca los bombillos para prenderlos o apagarlos.", {}]],
  'cuadro-polibio': [['tap', "Toca las letras del cuadro en orden.", {}]],
  'maquina-regla': [['drag', "Arrastra una regla a la máquina y desliza su número.", {}]],
  'lee-barras': [['slide', "Desliza el marcador hasta la respuesta que da la gráfica.", {}]],
  'arma-barras': [['drag', "Sube cada barra hasta el dato de la tabla.", {}]],
  'mayor-subida': [['drag', "Arrastra la lupa al tramo que pide la pregunta.", {}]],
  'variacion-barras': [['slide', "Desliza el porcentaje hasta que la barra fantasma iguale a la nueva.", {}]],
  'nivela-datos': [['drag', "Arrastra la línea hasta que sobre lo mismo que falta.", {}]],
  'ordena-mediana': [['drag', "Arrastra los valores a las casillas de menor a mayor.", {}]],
  'tres-centros': [['drag', "Arrastra cada alfiler a su lugar en la recta.", {}]],
  'dato-faltante': [['drag', "Sube la barra que falta hasta que el promedio dé justo.", {}]],
  'balanza-promedio': [['drag', "Arrastra el apoyo hasta que la regla quede quieta.", {}]],
  'muestra-sesgo': [['drag', "Arrastra el marco hasta que la muestra se parezca al pueblo.", {}]],
  'eje-engano': [['slide', "Baja el piso del eje y desliza el porcentaje.", {}]],
  'tabla-doble': [['drag', "Arrastra la parte pintada de cada barra hasta su porcentaje.", {}]],
  'circuito-logico': [['tap', "Toca los interruptores hasta que el bombillo quede como se pide.", {}]],
  'tabla-verdad': [['tap', "Toca cada casilla de la columna para ponerle V o F.", {}]],
  'rompe-promesa': [['tap', "Toca los casos en que la frase es falsa (o verdad).", {}]],
  'adivina-conectivo': [['drag', "Arrastra un conectivo a la casilla hasta que la columna coincida.", {}]],
  'arma-negacion': [['drag', "Arrastra las fichas a las casillas para escribir la frase.", {}]],
  'contraejemplo': [['tap', "Toca la ficha que tumba la frase.", {}]],
  'niega-todos': [['tap', "Toca las luces para volver falsa la frase con lo mínimo.", {}]],
  'flecha-deduce': [['tap', "Toca el foco sin dato: sí, no o no se sabe.", {}]],
  'arma-silogismo': [['drag', "Arrastra los círculos hasta cumplir todas las premisas.", {}]],
  'quien-miente': [['tap', "Toca a cada personaje para suponer si dice la verdad o miente.", {}]],
  'maquina-operador': [['slide', "Desliza los números de las bocas hasta lograr el resultado.", {}]],
  'cruce-tabla': [['tap', "Toca la casilla del cruce: fila del primero, columna del segundo.", {}]],
  'neutro-buscador': [['slide', "Desliza e hasta que no cambie a ningún número.", {}]],
  'adivina-operador': [['drag', "Arrastra una regla a la casilla hasta que sirva para todos los ejemplos.", {}]],
  'anida-operador': [['tap', "Toca la caja de adentro para calcularla; luego la de afuera.", {}]],
  'busca-x-operador': [['slide', "Desliza x hasta que la balanza quede pareja.", {}]],
  'corta-lo-que-queda': [['drag', "Arrastra el corte de cada fila hasta las partes que se gastan.", {}]],
  'area-queda': [['drag', "Arrastra las dos agarraderas para dejar pintado lo que queda.", {}]],
  'total-original': [['slide', "Desliza el total hasta que quede lo que se sabe.", {}]],
  'nota-ponderada': [['drag', "Sube la barra de la nota que falta hasta la meta.", {}]],
  'cripto-letras': [['drag', "Arrastra cada rueda arriba o abajo para cambiar la cifra.", {}]],
  'tablero-cifras': [['tap', "Toca un número para ponerlo a prueba.", {}]],
  'peor-caso-bolsa': [['slide', "Desliza cuántas bolas sacar; el juego saca con la peor suerte.", {}]],
  'rectangulo-max': [['drag', "Arrastra la esquina del rectángulo.", {}]],
  'reparto-extremo': [['drag', "Sube o baja la columna de cada niño.", {}]],
  'cinta-ecuacion': [['slide', "Desliza x hasta que la cinta llegue justo al total.", {}]],
  'mezcla-precio': [['slide', "Desliza cuántos kilos van del primero hasta el precio pedido.", {}]],
  'alcancia-monedas': [['drag', "Arrastra la divisoria entre las monedas de cada valor.", {}]],
  'intervalo-solucion': [['drag', "Arrastra la frontera, toca el punto y toca el lado de las soluciones.", {}]],
  'encuesta-tres': [['drag', "Arrastra arriba o abajo sobre cada zona para cambiar su número.", {}]],
  'solapa-barras': [['drag', "Arrastra la barra de abajo hasta que cuadren los de ninguno.", {}]],
  'criba-primos': [['tap', "Toca un número libre para tachar todos sus múltiplos.", {}]],
  'arbol-factores': [['drag', "Arrastra un primo sobre una hoja que divida.", {}]],
  'tabla-divisores': [['drag', "Arrastra las agarraderas de filas y columnas de la tabla.", {}]],
  'cifra-faltante': [['drag', "Arrastra la rueda de la cifra arriba o abajo.", {}]],
  'ritmos-mcm': [['drag', "Arrastra el marcador por la línea de tiempo.", {}]],
  'corta-mcd': [['slide', "Desliza el tamaño de la baldosa.", {}]],
  'pares-primos': [['tap', "Toca una ficha de arriba y luego su pareja de abajo.", {}]],
  'tabla-dados': [['tap', "Toca las casillas donde pasa el suceso.", {}]],
  'urna-fraccion': [['drag', "Arrastra bolas a la urna o sácalas de ella.", {}]],
  'ruleta-sectores': [['tap', "Toca los sectores para pintarlos o despintarlos.", {}]],
  'arbol-caminos': [['tap', "Toca las hojas de los caminos que sirven.", {}]],
  'area-probabilidad': [['drag', "Arrastra el borde del lado que falta.", {}]],
  'lazo-conjunto': [['trace', 'Rodea con el dedo los elementos que pertenecen (o tócalos) y entran al conjunto.', { labels: ['pera', 'uva', 'mango'], trap: 'papa' }], ['tap', 'Cuando adentro estén justo los que cumplen la condición, toca «Listo».', { items: ['pera', 'papa', 'Listo'], pick: [0, 2] }]],
  'cubo-partes': [['tap', 'Arma un subconjunto con los interruptores y toca «Encender». Enciéndelos todos sin repetir.', { items: ['x', 'y', 'Encender'], pick: [0, 2] }]],
  'orbita-conjuntos': [['tap', 'Marca todos los conjuntos que cumplen la relación con A y toca «Listo».', { items: ['{a}', '{a, e}', 'Listo'], pick: [0, 2] }]],
  'descifra-zona': [['slide', 'Desliza cada rueda hasta que el color coincida con la zona rayada y toca «Listo».', { label: 'operación' }]],
  'fabrica-subconjuntos': [['tap', 'En cada caja toca los elementos para encenderlos o apagarlos: todas deben ser distintas.', { items: ['a', 'b', 'c'], pick: [0, 2] }]],
  'fila-a-fila': [['tap', 'Toca la fila que cambia (y la otra, si hace falta) y elige la operación.', { items: ['F1', 'F2', 'F3'], pick: [1, 0] }], ['step', 'Elige k con las perillas y aplica. Se puede deshacer.', { from: 1, to: 2, label: 'k' }]],
  'flecha-vector': [['drag', 'Arrastra la punta de la flecha sobre la cuadrícula para construir el vector.', { dot: true }]],
  'flor-de-raices': [['turn', 'Gira la flor arrastrando un pétalo y elige el radio con − / +.', {}]],
  'frena-aguja': [['slide', 'Arrastra el punto sobre la recta: el cuadrado crece con él y muestra su área.', {}], ['tap', 'Ajusta con − / + y toca «¡Listo!» cuando el área sea la pedida.', { items: ['−', '+', '¡Listo!'], pick: [1, 2] }]],
  'fuga-de-familia': [['tap', 'Mete dos fichas en la máquina, en orden, para que el resultado se escape de la casa.', { items: ['3', '8', '5'], pick: [0, 1] }]],
  'grafica-relacion': [['slide', 'Arrastra cada punto en vertical hasta que la relación sea la pedida.', { vert: true }]],
  'inversos-gemelos': [['step', 'Arma el gemelo con el signo y las ruedas − / +; la máquina muestra el resultado.', { from: 2, to: 3, label: 'numerador' }]],
  'jefe-venn': [['tap', 'Toca los elementos del conjunto que ordena el Guardián y luego ataca.', { items: ['1', '2', '3', '4'], pick: [1, 2] }], ['drag', 'En otras fases, arrastra elementos de una zona a otra del diagrama.', { tile: '5', slot: 'zona A ∩ B' }]],
  'la-obra': [['drag', 'Arrastra obreros de la banca a la obra (o usa ±): el calendario cuenta los días.', { tile: 'obrero', slot: 'la obra' }]],
  'laberinto-valor': [['trace', 'Traza el camino de la entrada a la salida pisando solo casillas que cumplen la regla.', { labels: ['2', '4', '6'], trap: '5' }]],
  'lado-del-cuadrado': [['drag', 'Arrastra la esquina del cuadrado: el área se calcula sola; − y + ajustan fino.', { dot: true }]],
  'laser-recta': [['step', 'Con las perillas «sube», «avanza» y el corte, alinea el láser con los dos cristales.', { from: 1, to: 2, label: 'sube' }]],
  'limite-serie': [['tap', 'Toca «+ término» para sumar saltos cada vez más cortos.', { items: ['+ término'], pick: [0, 0] }], ['slide', 'Arrastra el marcador al valor al que se acerca la suma.', {}]],
  'limonada': [['slide', 'Desliza cada ingrediente y compara la razón y el color de las dos jarras.', { label: 'limón' }]],
  'lluvia-elementos': [['slide', 'Arrastra la canasta de lado a lado: atrapa lo que pertenece y esquiva lo que no.', { label: 'canasta' }]],
  'luciernagas-venn': [['tap', 'Toca una luciérnaga cuando esté en la zona de la operación pedida.', { items: ['✦', '✦', '✦'], pick: [1] }]],
  'lupa-densidad': [['tap', 'Amplía con la lupa (+) hasta ver espacio entre las dos banderitas.', { items: ['−', '+'], pick: [1, 1] }], ['slide', 'Suelta el punto estrictamente entre las dos.', {}]],
  'mapa-tesoro': [['turn', 'Gira la brújula para dar el rumbo.', {}], ['step', 'Con − / + elige los pasos exactos; la caminata se ve al comprobar.', { from: 2, to: 3, label: 'pasos' }]],
  'maquina-sigma': [['drag', 'Arrastra de la bandeja la ficha del término que pide la máquina.', { tile: '20', slot: '5k con k = 4' }]],
  'mejor-oferta': [['drag', 'Arrastra el carrito a la vitrina que sale más barata.', { tile: 'carrito', slot: 'vitrina' }]],
  'mezcla': [['tap', 'Toca «+ 10 g» para añadir agua (o «− 10 g»): el medidor muestra el % de alcohol.', { items: ['− 10 g', '+ 10 g'], pick: [1, 1] }]],
  'mide-altura': [['slide', 'Arrastra al topógrafo por el suelo hasta que vea la cima con el ángulo pedido.', {}]],
  'mueve-circulos': [['drag', 'Arrastra el círculo B para dibujar cómo se relaciona con A.', { dot: true }]],
  'mueve-parabola': [['drag', 'Toca o arrastra en la cuadrícula para poner el vértice.', { dot: true }], ['step', 'Con − / + cambia a: la parábola se abre o se cierra.', { from: 1, to: 2, label: 'a' }]],
  'muro-radicales': [['tap', 'Toca ladrillos del montón para ponerlos en fila hasta que mida lo pedido.', { items: ['√3', '√12', '√2'], pick: [0, 1] }]],
  'noria': [['turn', 'Gira la noria arrastrando la cabina dorada hasta un ángulo que cumpla la condición.', {}]],
  'ordena-terminos': [['drag', 'Arrastra las fichas a las cajas en el orden de la expansión.', { tile: '3k', slot: 'primera caja' }]],
  'parejas-gauss': [['tap', 'Toca dos fichas para unirlas con una cuerda: cada pareja debe sumar lo mismo.', { items: ['1', '2', '9', '10'], pick: [0, 3] }]],
  'pares-negativos': [['tap', 'Toca dos factores negativos para emparejarlos: cada pareja da positivo.', { items: ['−2', '−2', '−2'], pick: [0, 1] }], ['tap', 'Al final elige el signo del resultado.', { items: ['+', '−'], pick: [1] }]],
  'parte-baldosa': [['step', 'Parte la baldosa en una cuadrícula más fina con − / +.', { from: 1, to: 2, label: 'cortes por lado' }]],
  'parte-sigma': [['step', 'Cuenta las piezas de cada color y escribe la suma con − / +.', { from: 2, to: 4, label: 'piezas' }]],
  'pasaporte-numeros': [['tap', 'Toca las casillas para sellar todas las familias a las que pertenece el número.', { items: ['ℕ', 'ℤ', 'ℚ'], pick: [1, 2] }]],
  'pesca-raices': [['tap', 'Toca las marcas del muelle donde la ola cruza el agua para lanzar anzuelos.', { items: ['π/6', 'π/2', '5π/6'], pick: [0, 2] }]],
  'pinta-personas': [['tap', 'Toca las personitas para pintarlas hasta tener el porcentaje pedido.', { items: ['☺', '☺', '☺', '☺'], pick: [0, 1] }]],
  'pinta-venn': [['tap', 'Toca una zona del diagrama para pintarla o despintarla.', { items: ['solo A', 'A ∩ B', 'solo B'], pick: [0] }]],
  'piramide-numerica': [['drag', 'Arrastra fichas a los bloques vacíos: cada bloque sale de los dos que lo sostienen.', { tile: '7', slot: 'sobre 3 y 4' }]],
  'pisa-huellas': [['step', 'Fija con − / + dónde cae el primer paso y cuánto avanza cada uno.', { from: 2, to: 3, label: 'avance d' }]],
  'pizzeria': [['step', 'Elige en cuántas porciones cortar la pizza.', { from: 4, to: 7, label: 'porciones' }], ['tap', 'Toca las porciones que llevan ingredientes.', { items: ['◔', '◔', '◔', '◔'], pick: [0, 1, 2] }]],
  'pon-la-rayita': [['tap', 'Toca la primera cifra que se repite y luego la última del bloque: la rayita lo cubre.', { items: ['2', '7', '2', '7'], pick: [0, 1] }]],
  'porcentaje-cambio': [['step', 'Con −10, −1, +1 y +10 fija cuánto cambió, medido sobre el valor de antes.', { from: 9, to: 12, label: '%' }]],
  'proyector-sombras': [['slide', 'Arrastra los corchetes del riel: marcan la sombra de la gráfica sobre cada eje.', {}], ['tap', 'Toca un corchete para cambiarlo entre extremo lleno y vacío.', { items: ['[', '('], pick: [1] }]],
  'raices-imanes': [['slide', 'Desliza los imanes por el eje x hasta las raíces; dos juntos hacen una raíz doble.', {}]],
  'rana-zenon': [['touch', 'Cada toque en el estanque es un salto: mira la suma que lleva el marcador.', { label: 'salto' }], ['tap', 'Toca la bandera donde cae (o a la que se acerca sin llegar nunca).', { items: ['⚑', '⚑', '⚑'], pick: [1] }]],
  'rebota-pelota': [['slide', 'Arrastra cada pelota (o usa − / +) hasta la altura de su rebote.', { vert: true }]],
  'rebote': [['slide', 'Arrastra el «% de subida» hasta volver al precio original.', { label: '%' }]],
  'recta-espejo': [['slide', 'Toca o arrastra sobre la recta para poner el punto; su reflejo sale al otro lado del 0.', {}]],
  'reglas-del-juego': [['drag', 'Arrastra el nombre de cada propiedad sobre la igualdad que la muestra.', { tile: 'conmutativa', slot: 'una igualdad' }]],
  'rellena-medios': [['drag', 'Arrastra las fichas a los huecos entre el primer término y el último.', { tile: '8', slot: 'hueco' }]],
  'reparte-factores': [['step', 'Elige en cuántos grupos iguales repartir los factores y cuántos grupos tomar.', { from: 2, to: 3, label: 'grupos' }]],
  'reparte-venn': [['tap', 'Toca un elemento de la bandeja y luego la zona del diagrama donde va.', { items: ['4', 'solo A', 'A ∩ B'], pick: [0, 2] }]],
  'reparto': [['slide', 'Arrastra los dos separadores: la barra se parte en tres montos.', {}]],
  'resortera-tres': [['fling', 'Arrastra hacia atrás para estirar (se ve el número) y suelta.', { back: true }]],
  'resta-corrida': [['tap', 'Toca las columnas que tienen dos números iguales para tacharlos.', { items: ['6', '18', '54'], pick: [0, 1] }]],
  'revienta-globos': [['tap', 'Toca las burbujas cuyo conjunto cumple la misión de la ronda.', { items: ['{a}', '{a, b}', '∅'], pick: [0] }]],
  'rieles-paralelos': [['turn', 'Gira el riel con su manija (o con ◀ ▶) hasta dejarlo como pide la ronda.', {}]],
  'rompe-cambios': [['slide', 'Mueve la paleta con el dedo; al soltar, la pelota sale hacia arriba.', { label: 'paleta' }]],
  'rueda-angulo': [['turn', 'Gira el lado terminal arrastrando su punta; los botones ajustan de a un paso.', {}]],
  'rueda-porcentaje': [['turn', 'Gira la aguja hasta que el sector cubra justo la parte pedida.', {}]],
  'saca-del-radical': [['tap', 'Toca fichas iguales dentro de la raíz para sacarlas como un solo factor.', { items: ['2', '2', '3'], pick: [0, 1] }]],
  'salta-la-coma': [['tap', 'Con ◀ y ▶ corre el punto un lugar: el exponente de 10 lo compensa.', { items: ['◀', '▶'], pick: [1, 1] }]],
  'salta-signos': [['touch', 'Toca la pantalla para saltar las fichas peligrosas; las demás se atrapan corriendo.', { label: '¡salta!' }]],
  'sellos-graficas': [['tap', 'Toca los sellos en orden: cada uno transforma la gráfica actual. ↶ quita el último.', { items: ['→', '↑', '×2'], pick: [0, 2] }]],
  'semaforo-signos': [['tap', 'Toca cada casilla para poner + o −; la fila del producto se calcula sola.', { items: ['+', '−', '+'], pick: [1] }], ['tap', 'Luego enciende los tramos de la solución y decide los puntos críticos.', { items: ['tramo', 'tramo', 'tramo'], pick: [0, 2] }]],
  'serpiente-orden': [['slide', 'Desliza en la dirección del próximo paso. Come las fichas de menor a mayor.', { label: 'avanza' }]],
  'siembra-raices': [['tap', 'Toca las semillas de la respuesta y luego «Sembrar»: crecen hasta su potencia.', { items: ['−2', '0', '2', 'Sembrar'], pick: [0, 2, 3] }]],
  'sintoniza-onda': [['slide', 'Desliza las manijas de la onda hasta hacerla coincidir con la punteada.', { label: 'amplitud' }]],
  'sirve-la-razon': [['hold', 'Mantén presionado para servir y suelta cuando la cantidad mantenga la razón.', {}]],
  'sombra-arbol': [['slide', 'Ajusta la altura del árbol hasta que el rayo caiga justo en la banderita.', { vert: true }]],
  'sombra-equivalente': [['tap', 'Toca una operación: se aplica a los dos lados. El signo de la desigualdad también se toca.', { items: ['− 3', '÷ (−2)', '<'], pick: [0, 1, 2] }]],
  'suma-filas': [['slide', 'Arrastra la manija para desplegar más filas y compara la suma.', { vert: true }]],
  'tabla-conjugado': [['tap', 'Elige por cuál multiplicar: el juego arma la tabla y muestra qué se cancela. Prueba varias.', { items: ['√3 + 1', '√3 − 1'], pick: [0, 1] }]],
  'tacha-repetidos': [['tap', 'Toca las letras que sobran para tacharlas: cada una debe quedar una sola vez.', { items: ['O', 'S', 'O'], pick: [2] }]],
  'tanque-pitagorico': [['slide', 'Ajusta la perilla (arrastre o − / +) hasta que el líquido llegue justo a la marca.', { vert: true }]],
  'telarana-polar': [['drag', 'Arrastra la araña al nudo del resultado: el módulo en el hilo, el ángulo en el rayo.', { dot: true }]],
  'tirolesa': [['step', 'Suelta o recoge cable con los botones hasta que quede tenso entre las torres.', { from: 4, to: 5, label: 'cable' }]],
  'torre-pisos': [['slide', 'Arrastra el ascensor hasta el piso, contando desde la planta baja.', { vert: true }], ['tap', 'Cuando estés en el piso, toca «Entregar».', { items: ['Entregar'], pick: [0] }]],
  'torre-producto': [['slide', 'Sube la manija para construir la torre. Cada piso aplica una multiplicación.', { vert: true }]],
  'tragamonedas': [['step', 'Toca arriba o abajo de cada rodillo para armar el factor.', { from: 2, to: 3, label: 'décimas' }]],
  'traza-progresion': [['trace', 'Traza el camino pasando por los términos en orden; puedes levantar el dedo y pensar.', { labels: ['4', '7', '10'], trap: '9' }]],
  'tren-ordenado': [['drag', 'Arrastra cada vagón a su lugar: de menor a mayor, de izquierda a derecha.', { tile: '−2', slot: 'primer vagón' }]],
  'tuberia-maquinas': [['tap', 'Toca una máquina para meterla en el primer tubo libre; tocar un tubo lo vacía.', { items: ['x + 3', 'x²', '√x'], pick: [1, 0] }]],
  'ubica-en-recta': [['drag', 'Suelta cada número sobre la recta, en su lugar.', { tile: '½', slot: 'entre 0 y 1' }]],
  'une-factor': [['drag', 'Arrastra desde cada cambio hasta su factor para tender la cuerda.', { cord: true, tile: '+25 %', slot: '× 1.25', other: '× 0.75' }]],
  'une-parejas': [['drag', 'Arrastra desde una etiqueta de la izquierda hasta su pareja.', { cord: true, tile: 'A', slot: 'su pareja', other: 'otra' }]],
  'verdadero-falso': [['swipe', 'Desliza la tarjeta: a la derecha si es verdadera, a la izquierda si es falsa.', { left: 'falso', right: 'verdadero' }]],
  'voltea-desigualdad': [['tap', 'Después de cada operación elige «<» o «>» para el nuevo orden de los puntos.', { items: ['<', '>'], pick: [1] }]],
  'vuela-precios': [['slide', 'Arrastra el planeador hasta la altura del resultado y suelta para volar.', { vert: true }]],
  // Juegos en movimiento por preguntas (spec 2026-11-20-preuda-movimiento, kit js/games/mueve-kit.js).
  'barco-muelle': [['drag', 'Arrastra el barco entre las boyas hasta el muelle de la respuesta.', { tile: 'barco', slot: 'muelle' }]],
  'aro-lanza': [['fling', 'Desliza desde el aro hacia la estaca: el punteado muestra dónde cae. Suelta para lanzar.', {}]],
  'canica-tablero': [['slide', 'Sube o baja un lado del tablero: la canica rueda. Suelta sobre el hueco de la respuesta.', { label: 'inclinación' }]],
  'tren-aguja': [['turn', 'Gira la aguja del cambio hacia el ramal de la respuesta.', {}], ['drag', 'Luego empuja el tren con el dedo por la vía hasta la estación.', { tile: 'tren', slot: 'estación' }]],
  'grua-carga': [['slide', 'Arrastra el carro de la grúa sobre el camión de la respuesta y suelta: la caja baja sola.', { label: 'carro' }]],
  'rueda-cabinas': [['turn', 'Gira la rueda con el dedo hasta dejar en el andén la cabina de la respuesta y suelta.', {}]],
};

// Los ejercicios que no son juegos también tienen su ejemplo.
const GUIDE_TYPES = {
  mc: [['tap', 'Lee las opciones y toca la que creas correcta. Puedes cambiarla antes de comprobar.', { items: ['A', 'B', 'C'], pick: [1] }]],
  input: [['keys', 'Escribe tu respuesta con el teclado: valen decimales y fracciones como 3/4.', { text: '3/4' }]],
  order: [['tap', 'Toca las fichas en el orden correcto; tocar una que ya pusiste la devuelve.', { items: ['2.º', '1.º', '3.º'], pick: [1, 0, 2] }]],
  slider: [['slide', 'Mueve el deslizador y mira cómo cambia el dibujo hasta que cumpla lo pedido.', { label: 'valor' }]],
};

for (const [id, game] of Object.entries(typeof GAMES === 'undefined' ? {} : GAMES)) {
  if (game.algebraScene) GUIDES[id] = [['drag', game.instruction + '.', {}]];
}
// Juegos con escena de Geometría Euclidiana (js/games/euc-escena-<n>.js): la guía de su armazón. Van por nombre (no se
// calculan con GAMES) porque esos juegos se cargan después, con el curso (js/carga.js).
const GUIDE_ARMAZON = {
  figura: [['drag', 'Arrastra el punto que brilla: la figura cambia con él. Al comprobar verás si cumple.', { tile: 'punto', slot: 'figura' }]],
  rotula: [['drag', 'Arrastra cada ficha al lugar de la figura que le toca.', { tile: 'ficha', slot: 'lugar' }]],
  tiros: [['slide', 'Estira hasta el valor que crees y suelta.', { label: 'valor' }]],
  probar: [['slide', 'Pon la perilla en el valor que crees y toca «Probar».', { label: 'valor' }]],   // Aritmética: no sale al soltar
  marca: [['tap', 'Toca los que cumplen; otro toque los quita.', { items: ['A', 'B', 'C'], pick: [1] }]],
};
const GUIDE_EUC = {
  figura: [
    'arma-hipotesis', 'rombo-no-cuadrado', 'equidista-fuera', 'segmento-reparte', 'mitad-segmento', 'rectas-por-puntos',
    'bisectriz-traza', 'parte-angulo', 'mediatriz-pasa', 'regular-arma', 'vertice-tipo', 'pie-notable', 'arma-lal', 'abre-ala',
    'base-iguales', 'compas-bisagra', 'punto-equidista', 'rayo-equidista', 'pie-perpendicular', 'traza-paralela',
    'traza-perpendicular', 'endereza-paralela', 'paralelogramo-especial', 'diagonales-cruce', 'trapecio-isosceles',
    'paralela-media', 'baricentro-desliza', 'centro-equidista', 'treinta-sesenta', 'trapecio-base', 'cuerda-distancia',
    'acerca-circulo', 'tangente-desde', 'inscrito-mitad', 'semicirculo-recto', 'semiinscrito-abre', 'cuerdas-cruzan',
    'secantes-abren', 'tangentes-abren', 'media-segmento', 'paralela-lado', 'bisectriz-corta', 'arma-semejante',
    'altura-hipotenusa', 'cateto-proyeccion', 'potencia-cuerdas', 'potencia-secantes', 'tangente-media', 'inscribe-regular',
    'sector-area', 'desliza-paralela', 'parte-base', 'angulo-compartido', 'corona-borde', 'esquinas-cuarto', 'lugar-distancias',
    'lugar-equidista', 'centro-tres-puntos', 'bisectriz-cruce', 'centro-inscrita', 'triangulo-tres-lados', 'compas-mediatriz',
    'divide-tales',
  ],
  rotula: [
    'clasifica-enunciado', 'razon-de-paso', 'propiedad-igualdad', 'afirmacion-de-paso', 'regla-usada', 'absurdo-pasos',
    'cadena-flechas', 'suficiente-necesaria', 'nombra-figuras', 'tramos-suma', 'clase-angulo', 'nombre-poligono',
    'poligono-cuenta', 'circulo-partes', 'dos-apellidos', 'nombra-segmentos', 'partes-correspondientes', 'nombra-criterio',
    'razones-paso', 'angulos-por-lados', 'lados-por-angulos', 'cuantas-rectas', 'relacion-rectas', 'nombra-pares',
    'angulos-paralelogramo', 'que-cuadrilatero', 'medios-miden', 'punto-de-que', 'nombra-circunferencia', 'arcos-suman',
    'posicion-centros', 'tangentes-gemelas', 'cuadrilatero-inscrito', 'tres-miradas', 'triangulo-arcos', 'razones-inscrito',
    'donde-vertice', 'interior-o-exterior', 'proporcion-propiedades', 'criterio-semejanza', 'semejantes-partes',
    'que-triangulo-es', 'lados-inscritos', 'apotema-lado', 'heron-raiz', 'regular-apotema', 'mediana-seis', 'semejantes-area',
    'cuadrado-circulo', 'petalo-cuartos', 'razon-del-paso', 'pasos-construccion',
  ],
  tiros: [
    'cinta-deduce', 'abanico-refuta', 'lanza-diagonales', 'abre-marco', 'gira-arco', 'tiro-al-circulo', 'pi-lanza',
    'lanza-compas', 'cuenta-cruces',
  ],
  marca: [
    'toca-hipotesis', 'razon-vale', 'marca-dato', 'conclusion-valida', 'caza-contraejemplo', 'orden-afirma', 'angulos-toca',
    'poligonos-toca', 'clasifica-triangulos', 'opuesto-comprendido', 'pares-marcados', 'pares-rectangulos', 'marca-que-falta',
    'exterior-cabe', 'paralelas-seguro', 'siempre-paralelogramo', 'mismo-arco', 'forman-proporcion', 'siempre-semejantes',
    'equivalentes-o-no', 'radios-sin-cruce', 'datos-determinan',
  ],
};
for (const [k, l] of Object.entries(GUIDE_EUC)) for (const id of l) GUIDES[id] = GUIDE_ARMAZON[k];
// Mundos propios de Aritmética: cada juego anota su armazón al cargarse (js/games/ari-kit.js).
if (typeof ARI_GUIAS !== 'undefined') for (const [id, k] of Object.entries(ARI_GUIAS)) GUIDES[id] = GUIDE_ARMAZON[k];
if (typeof XG_GUIAS !== 'undefined') Object.assign(GUIDES, XG_GUIAS);   // las guías que traen los juegos de js/games/tacto-kit.js
// Geometría Vectorial y Analítica rehecha (spec 2026-11-27-curso-geometria-vectorial): un juego nuevo del curso se añade aquí.
const GUIDE_GVA = {
  figura: ['acercamiento-mas-cercano', 'altura-del-panel-triangular', 'angulo-entre-avenidas', 'antena-sobre-el-techo', 'anula-bajo-pivote', 'aplasta-paralelogramo', 'apunta-proa-corriente', 'area-inversa-reciproca', 'area-signo-columnas', 'aspersor-tangente-cerca', 'baldosas-del-plano-inclinado', 'barco-hora-cero', 'baricentro-en-equilibrio', 'bisagra-entre-planos', 'brujula-del-cuadrante', 'caja-aplastada-k', 'caja-en-la-rampa', 'caja-tres-columnas', 'canal-componente-signo', 'casa-a-la-carretera', 'centro-y-radio-escondidos', 'cita-de-dos-moviles', 'cizalla-sin-area', 'combina-dos-lados', 'combos-inversa', 'conica-por-signos', 'conmutan-o-no', 'cono-cortado-por-plano', 'coordenadas-en-otra-base', 'corrige-el-viento', 'corta-ejes', 'cramer-tres-incognitas', 'cruce-de-rectas', 'cuarta-pata-de-la-tarima', 'cuarto-vertice-marco', 'cuerda-de-dos-antenas', 'cuerda-del-jardinero', 'deshaz-transformacion', 'desplazamiento-contra-recorrido', 'diagonal-de-triangular', 'diagonal-por-coseno', 'dron-en-el-espacio', 'dron-por-dos-instantes', 'elipse-centro-y-semiejes', 'empalme-mas-corto-camino', 'encadena-tramos', 'equidista-foco-directriz', 'escala-todo-volumen', 'estira-fila-area', 'factor-de-estiramiento', 'fila-mas-ceros', 'filas-gemelas', 'foco-de-la-ecuacion', 'focos-de-la-hiperbola', 'galeria-de-susurros', 'gira-segunda-recta', 'gj-ceros-encima', 'gj-columna-inversa', 'gj-comprueba-identidad', 'gj-fila-de-ceros', 'globo-magnitud-rumbo', 'homogeneo-no-trivial', 'inclinacion-del-director', 'lampara-bisectriz', 'lluvia-vista-carro', 'lote-por-coordenadas', 'luz-perpendicular-ladera', 'momento-angulo-del-empuje', 'momento-balancin-equilibrio', 'muelle-perpendicular', 'multiplo-elimina', 'normal-de-la-carretera', 'normal-de-tres-postes', 'nudo-equilibrante', 'ordenes-en-i-y-j', 'peso-que-aprieta-rampa', 'pozo-equidistante', 'punto-en-razon-dada', 'punto-k-ortogonal', 'punto-medio-promedio', 'punto-notas-y-pesos', 'punto-pasillo-recto', 'punto-transportador-3d', 'pvec-abre-paralelogramo', 'pvec-caja-inclinada', 'pvec-llave-torca', 'pvec-pulgar-derecho', 'receptor-de-la-antena', 'recta-toca-circulo', 'rectangulo-auxiliar-hiperbola', 'rectas-paralelas-k', 'red-de-flujo', 'remolcadores-resultante', 'rieles-combinacion', 'rumbo-antihorario', 'rutas-aereas-cruzadas', 'semaforo-dos-cables', 'simetrica-espejo', 'sombra-sobre-la-recta', 'suma-a-flechas', 'tercer-plano', 'trabajo-componente-del-riel', 'trabajo-empuje-carrito', 'tramo-de-la-rampa', 'traslada-al-origen', 'travesano-mitad-base', 'unitario-en-la-rueda', 'velocidad-media-tramo', 'viga-sombra-espacio'],
  marca: ['bancas-del-diametro', 'director-del-pliegue', 'flechas-gemelas', 'misma-recta-misma-sombra', 'momento-sentido-de-giro', 'paralelas-en-otra-forma', 'punto-parejas-obtusas', 'pvec-paralelas-cero', 'trabajo-signo-de-cada-fuerza', 'veredas-perpendiculares'],
  rotula: ['adjunta-transpuesta', 'cables-que-se-cruzan-sin-tocarse', 'circulo-tres-postes-def', 'coeficientes-proporcion', 'cofactor-tablero', 'columnas-del-pedido', 'convierte-forma-recta', 'cramer-cambia-columna', 'de-normal-a-general', 'del-rumbo-a-componentes', 'deshaz-fila', 'det-elementales', 'diagonal-y-factor', 'diagonales-con-nombre', 'diagonales-se-bisecan', 'domino-dimensiones', 'escalon-regresivo', 'escribe-ax-b', 'ficha-de-la-elipse', 'fila-por-columna', 'filas-a-columnas', 'filas-elemental', 'formula-inversa', 'gj-fila-entera', 'gj-producto-elementales', 'gj-ruta-identidad', 'mediatriz-en-fichas', 'nombra-operacion', 'parabola-completa-cuadrado', 'pivote-o-libre', 'plano-del-cable-y-poste', 'punto-cosenos-directores', 'punto-dos-formulas', 'pvec-rueda-ijk', 'pvec-tapa-columnas', 'quita-capas', 'rastro-determinante', 'sarrus-seis-diagonales', 'tallas-transpuesta', 'tension-cable-antena', 'trabajo-total-resultante', 'trineo-por-componentes'],
  tiros: ['baja-por-la-normal', 'cae-en-tipo', 'camion-bajo-el-arco', 'cramer-lanza-incognita', 'cuerda-del-dron-al-cable', 'descifra-pares', 'gj-dosifica-mezclas', 'instante-del-cruce', 'lancha-y-corriente', 'lanza-producto', 'lanza-reparto', 'maquinas-en-serie', 'momento-suelta-la-tuerca', 'onda-de-antena', 'punto-trineo-trabajo', 'pvec-llena-oblicua', 'radar-de-dos-estaciones', 'robot-multiplo-recta', 'sello-escala-area', 'suelta-en-equilibrio', 'tiro-tres-flechas', 'viento-cruzado-pista', 'vuela-la-distancia'],
};
for (const [k, l] of Object.entries(GUIDE_GVA)) for (const id of l) GUIDES[id] = GUIDE_ARMAZON[k];
// Álgebra Lineal (spec 2026-12-07-curso-algebra-lineal): lo rehace node tools/guia-lin.js.
const GUIDE_LIN = {
  figura: ['lb-base-del-plano', 'lb-completa-base', 'lb-de-b-a-estandar', 'lb-dos-rejillas', 'lb-escalera-3d', 'lb-imagen-recta', 'lb-nulo-flecha', 'lb-rango-barra', 'lb-rango-con-k', 'lb-rejilla-colapsa', 'lb-tercer-vector', 'ld-aplasta-columna', 'ld-area-signo', 'ld-caja-escala', 'ld-caja-plana', 'ld-cramer-area', 'ld-cruz-menor', 'ld-diagonal-falta', 'ld-escala-area', 'ld-k-del-det', 'ld-mejor-linea', 'ld-triangulo-area', 'ld-volumen-caja', 'le-altura-en-plano', 'le-aplana-tercero', 'le-cero-raro', 'le-cierra-poligono', 'le-coef-faltante', 'le-colapsa-recta', 'le-combina-curvas', 'le-corte-planos', 'le-distribuye', 'le-escala-matriz', 'le-k-dependiente', 'le-multiplo-funcion', 'le-pasa-por-dos', 'le-plano-ajusta', 'le-recta-por-cero', 'le-suma-polinomios', 'le-union-rectas', 'lm-arma-elemental', 'lm-atras-u', 'lm-caja-aplanada', 'lm-cizalla-baja', 'lm-columna-completa', 'lm-deshace-rejilla', 'lm-economia-dos', 'lm-flecha-falta', 'lm-flujo-ciudades', 'lm-mezcla-escalar', 'lm-mira-casilla', 'lm-orden-composicion', 'lm-recetas-columnas', 'lm-registro-identidad', 'lm-vuelve-origen', 'lp-ajusta-entrada', 'lp-alinea-propio', 'lp-anula-determinante', 'lp-aplasta-columna', 'lp-coordenadas-propias', 'lp-cuadro-propio', 'lp-hacia-donde-tiende', 'lp-imagen-por-partes', 'lp-leslie-equilibrio', 'lp-reparto-que-no-cambia', 'lp-silla-de-montar', 'lp-une-direcciones', 'lq-eje-elipse', 'lq-estira-componentes', 'lq-frontera-definida', 'lq-gira-conica', 'lq-segundo-eje', 'lq-suma-espectral', 'lq-vertice-rotado', 'ls-ajusta-casilla', 'ls-columnas-libres', 'ls-equivalente', 'ls-escalera-pivotes', 'ls-limpia-arriba', 'ls-multiplicador-fila', 'ls-normaliza-pivote', 'ls-parametro-k', 'ls-recta-perfora', 'ls-tres-rectas', 'ls-x-cadena-cero', 'ls-x-dieta', 'ls-x-dieta-minimo', 'ls-x-empate', 'ls-x-gen-recta', 'ls-x-kirchhoff', 'ls-x-molecula', 'ls-x-nivel', 'ls-x-parabola-puntos', 'ls-x-recta-doble', 'ls-x-tercer-vector', 'ls-x-traslada-nucleo', 'ls-x-valvula', 'ls-x-vertice', 'lt-aplasta-nucleo', 'lt-arrastra-base', 'lt-base-buena', 'lt-base-decide', 'lt-combina-imagen', 'lt-deshace', 'lt-deshaz-pasos', 'lt-espejo-recta', 'lt-estira-ejes', 'lt-imagen-base-b', 'lt-interpola-inversa', 'lt-inyectiva-k', 'lt-nucleo-3d', 'lt-polinomio-punto', 'lt-preimagen', 'lt-proyecta-sombra', 'lt-punto-medio', 'lt-quita-traslado', 'lt-rejilla-coeficientes', 'lt-salida-en-base', 'lt-sobre-columna', 'lt-suma-imagenes', 'lv-angulo-panel', 'lv-cauchy-extremo', 'lv-dieta-barras', 'lv-dron-altura', 'lv-equidista', 'lv-estira-escalar', 'lv-gira-ortogonal', 'lv-poste-techo', 'lv-punta-cola', 'lv-rejilla-oblicua', 'lv-resta-dirige', 'lv-sombra-proyeccion', 'lw-ajusta-parabola', 'lw-columna-ortogonal', 'lw-coordenadas-ortogonales', 'lw-falla-axioma', 'lw-integral-producto', 'lw-mejor-constante', 'lw-pendiente-origen', 'lw-ponderado', 'lw-quita-sombra', 'lw-recta-perpendicular', 'lw-recta-residuos', 'lw-sistema-imposible', 'lw-sombra-plano', 'lw-sombra-recta'],
  rotula: ['lb-aplica-cambio', 'lb-bases-de-a', 'lb-coord-polinomio', 'lb-cuenta-dimension', 'lb-matriz-cambio', 'lb-recorta-base', 'lb-relacion-columnas', 'ld-adjunta-fichas', 'ld-cramer-fichas', 'ld-expande-fila', 'ld-propiedades-fichas', 'ld-sarrus', 'ld-suma-no-reparte', 'ld-tres-operaciones', 'le-axioma-roto', 'le-coeficientes', 'le-criterio-tres', 'le-pesos-matrices', 'le-por-que-depende', 'le-que-genera', 'le-sobra-uno', 'lm-cascada-l', 'lm-cuenta-caminos', 'lm-deshaz-cadena', 'lm-espejo-simetrica', 'lm-formula-dos', 'lm-inversa-elemental', 'lm-multiplicadores-l', 'lm-piramide-leslie', 'lm-tallas-encajan', 'lp-arma-p-y-d', 'lp-cadena-tres', 'lp-formula-cerrada', 'lp-multiplicidades', 'lp-potencia-diagonal', 'lp-traza-determinante', 'lq-arma-q-d', 'lq-cuadrica-3d', 'lq-ecuacion-principal', 'lq-forma-matriz', 'lq-tercer-eje', 'ls-arma-aumentada', 'ls-arma-parametrica', 'ls-casos-rectas', 'ls-rango-escalon', 'ls-rango-geometria', 'ls-receta-operaciones', 'ls-recta-de-k', 'ls-sustitucion-atras', 'ls-x-forma-parametrica', 'ls-x-nodos-balance', 'ls-x-tabla-vertices', 'ls-x-traduce', 'lt-columnas-polinomio', 'lt-compone-orden', 'lt-lee-columnas', 'lt-mismo-tamano', 'lt-orden-cambio', 'lt-prueba-suma', 'lt-rango-nulidad', 'lt-transpuesta-m2', 'lv-canasta-punto', 'lv-componente-ortogonal', 'lv-cruz-componentes', 'lv-distancia-plano', 'lv-familia-paralela', 'lv-unitario-dirige', 'lw-arma-normales', 'lw-arma-qr', 'lw-gs-polinomios', 'lw-mide-error', 'lw-mide-funcion', 'lw-normaliza', 'lw-nulo-filas', 'lw-plano-complemento', 'lw-receta-gs', 'lw-tercer-vector'],
  tiros: ['lb-lanza-coordenada', 'lb-lanza-dimension', 'lb-lanza-nulidad', 'ld-cadena-det', 'ld-malla-area', 'ld-tanque-volumen', 'le-amplifica-senal', 'le-brazo-pasos', 'le-sonda-recta', 'le-vuelve-casa', 'lm-lanza-bicis', 'lm-lanza-cifrado', 'lm-lanza-multiplicador', 'lm-lanza-rejilla', 'lp-estira-y-suelta', 'lp-generaciones', 'lp-salta-potencias', 'lq-maximo-circulo', 'lq-potencia-espectral', 'ls-cruce-caminos', 'ls-gira-paralela', 'ls-resta-filas', 'ls-x-balanza-oxigeno', 'ls-x-dron-regresa', 'ls-x-rayo-produccion', 'lt-aplica-veces', 'lt-descifra', 'lt-dron-escala', 'lt-orbita-potencias', 'lt-reparte-dimension', 'lv-dron-plano', 'lv-robot-pasos', 'lv-trabajo-rampa', 'lw-barre-integral', 'lw-cae-sombra', 'lw-lanza-coordenada', 'lw-vuela-ajuste'],
};
for (const [k, l] of Object.entries(GUIDE_LIN)) for (const id of l) GUIDES[id] = GUIDE_ARMAZON[k];
// Cálculo Integral (spec 2026-12-07-curso-calculo-integral): lo rehace node tools/guia-int.js.
const GUIDE_INT = {
  figura: ['abanico-corte', 'abanico-petalo', 'abanico-sector', 'abanico-vuelta', 'acumula-cuadritos', 'acumula-cumbre', 'acumula-pendiente', 'acumula-ventana', 'alternante-desde', 'alternante-horquilla', 'alternante-perilla-p', 'alternante-reordena', 'alternante-salto-final', 'aproxima-elige-centro', 'aproxima-pega-curva', 'aproxima-pendulo', 'arandela-eje-busca', 'arandela-hueco', 'arandela-largo', 'arandela-radios', 'area-neta-limite', 'area-neta-trapecio', 'asintota-frontera', 'bombea-capa-mayor', 'bombea-nivel-trabajo', 'bombea-radio-cono', 'bombea-recorrido-capa', 'bombea-tubo-alto', 'cable-que-se-enrolla', 'caida-raiz-positiva', 'cardioide-tangente', 'cascaron-campana', 'cascaron-desenrolla', 'cascaron-molde-rosca', 'cascaron-pesa-tira', 'centroide-balancin', 'centroide-lamina-punto', 'centroide-suma-piezas', 'cima-del-lanzamiento', 'compara-elige-cota', 'compara-piso-divergente', 'corte-en-raices', 'costo-marginal-acumula', 'cota-alturas-min-max', 'cota-serie-techo', 'disco-eje-desplazado', 'disco-tolva-volumen', 'diverge-nivel-terminos', 'dos-respuestas-una-familia', 'entre-curvas-acostada', 'entre-curvas-cuchillo', 'entre-curvas-encierra', 'entre-curvas-gira-recta', 'entre-curvas-total', 'familia-copia-paralela', 'fracpar-area-limite', 'fracpar-cociente', 'fracpar-doble-polo', 'fracpar-vertice', 'franjas-punto-muestra', 'frena-en-la-raya', 'impropia-cola', 'impropia-densidad', 'impropia-umbral-p', 'inicial-sube-familia', 'integral-parte-intervalo', 'integral-por-definicion', 'limite-cociente-cero', 'limite-cociente-nivel', 'limite-cociente-razon', 'limsuc-banda', 'limsuc-coeficiente', 'limsuc-dos-colas', 'limsuc-potencia-r', 'limsuc-sandwich', 'maclaurin-limite', 'maclaurin-signos', 'manto-casquete', 'manto-cono', 'monotonia-cociente', 'monotonia-techo', 'movil-cicloide', 'movil-cruce', 'movil-otro-reloj', 'movil-pendiente', 'movil-tangente', 'odometro-ida-vuelta', 'pappus-dona', 'partes-area-seno', 'partes-ciclica', 'partes-coeficiente', 'partes-rectangulo', 'polares-cuadrante', 'polares-r-negativo', 'polo-dos-lados', 'polo-exponente-p', 'polo-nivel-limite', 'presion-centro', 'presion-franja', 'presion-profundidad', 'presion-represa', 'presion-ventana', 'primitiva-desnivel', 'primitiva-por-pendientes', 'primitiva-sube-exponente', 'prueba-integral-cota-suma', 'prueba-integral-decreciente', 'prueba-integral-residuo', 'radio-conv-abanico', 'radio-conv-banda', 'radio-conv-indeciso', 'radio-conv-intervalo', 'raiz-serie-nivel', 'razon-serie-cociente', 'razon-serie-empate', 'razon-serie-frontera', 'rebanada-base-cuadrados', 'rebanada-corta-volumen', 'rectifica-hasta-donde', 'rectifica-poligono', 'rectifica-rampa', 'recurrencia-semilla', 'recurrencia-telarana', 'residuo-techo-m', 'residuo-zigzag', 'resorte-desde-natural', 'resorte-halla-k', 'resorte-longitud-natural', 'riemann-odometro', 'riemann-pila-franjas', 'riemann-tapas', 'rosa-cuenta-petalos', 'rosa-traza-completa', 'serie-armonica-grupos', 'serie-funcion-pila', 'serie-funcion-suma-n', 'serie-funcion-ventana', 'serie-geo-razon', 'serie-p-exponente', 'serie-pila-limite', 'sigma-arranca-termina', 'sigma-limite-nivel', 'sigma-termino-general', 'simetria-cancela-impar', 'simetria-espejo', 'simpson-altura-media', 'simpson-n-par', 'suma-gauss-escalera', 'suma-telescopica-tira', 'sustituye-ajusta-constante', 'sustituye-cambia-limites', 'tanque-condicion-inicial', 'taylor-binomio-k', 'taylor-coeficientes', 'telescopica-desfase', 'trabajo-area-bajo-fuerza', 'trapecio-cota-k', 'trapecio-nodos', 'trigpot-detector', 'trigpot-nivel-cuarta', 'trigpot-onda-media', 'trigpot-producto-suma', 'trisust-cuadrado', 'trisust-cuarto', 'trisust-elipse', 'trisust-triangulo', 'valor-medio-nivela', 'valor-medio-punto-c'],
  rotula: ['abanico-entre-curvas', 'abanico-longitud', 'acumula-cadena-limite', 'acumula-lee-grafica', 'alternante-leibniz-arma', 'arandela-arma-integral', 'arandela-eje-vertical', 'bombea-arma-integral', 'cable-con-carga', 'caracol-ecuacion', 'cascaron-arma-integral', 'cascaron-dos-metodos', 'centroide-arma-formulas', 'cota-serie-sentido', 'disco-arma-integral', 'entre-curvas-arma', 'evalua-corchete', 'fracpar-molde', 'fracpar-tapa', 'impropia-bloques-dobles', 'impropia-dos-colas', 'impropia-valores', 'inicial-dos-constantes', 'integral-compara-curvas', 'integral-por-piezas', 'integral-trozos-reglas', 'limite-cociente-dominante', 'limite-suma-integral', 'limsuc-pasa-a-x', 'maclaurin-integra', 'monotonia-diferencia', 'movil-area-arma', 'movil-elimina', 'pappus-arma-volumen', 'partes-dos-veces', 'partes-elige-u', 'polares-simetria', 'polo-trampa-tfc', 'presion-arma', 'prueba-integral-encaje', 'radio-conv-arma', 'radio-conv-sustituye', 'raiz-serie-exponente', 'razon-serie-factorial', 'rebanada-forma-seccion', 'rectifica-dron', 'rectifica-integrando', 'recurrencia-demuestra', 'residuo-arma-cota', 'riemann-con-signo', 'riemann-encierra', 'riemann-sigma-arma', 'serie-decimal-periodico', 'serie-funcion-deriva', 'serie-funcion-integra', 'serie-funcion-sustituye', 'serie-geo-arma', 'sigma-separa-cuenta', 'simplifica-y-primitiva', 'simpson-pesos', 'sustituye-elige-u', 'sustituye-factor-lineal', 'tabla-de-primitivas', 'taylor-centro-arma', 'trapecio-medio-encierra', 'trigpot-guarda-factor', 'trigpot-tan-sec', 'trisust-elige', 'trisust-limites'],
  tiros: ['abanico-aspersor', 'acumula-tanque', 'alternante-rebote', 'aproxima-sonda-grado', 'arandela-torno', 'bombea-motor-tanque', 'carrito-sobre-primitiva', 'cascaron-torno-alfarero', 'centroide-varilla-apoyo', 'cota-serie-cola', 'disco-llena-copa', 'diverge-caminante', 'dron-area-neta', 'entre-curvas-carrera', 'fracpar-poblacion', 'franjas-tanque', 'impropia-escape', 'lanza-a-la-cornisa', 'limsuc-rebote', 'movil-lanza', 'partes-carrito', 'polares-aspersor', 'polo-vacia-tanque', 'presion-compuerta', 'radio-conv-sonda', 'razon-serie-pico', 'rectifica-piedrita', 'recurrencia-dosis', 'resorte-lanzador', 'serie-funcion-lanza-coeficiente', 'serie-geo-dosis', 'sigma-llena-tanque', 'simpson-dron', 'sustituye-llena-tanque', 'taylor-deriva-cascada', 'trigpot-calentador', 'trisust-carrito', 'valor-medio-bomba', 'varilla-balanza'],
};
for (const [k, l] of Object.entries(GUIDE_INT)) for (const id of l) GUIDES[id] = GUIDE_ARMAZON[k];

// Laboratorios virtuales (spec 2026-11-30-laboratorios-virtuales-design).
GUIDES['lab-pendulo'] = [
  ['drag', 'Arrastra la marca de la regla para cambiar la cuerda y toca una pesa para colgarla.', {}],
  ['drag', 'Hala la pesa hacia un lado y suéltala: el ensayo se anota solo en el cuaderno.', {}],
];

GUIDES['lab-reactivo'] = [
  ['drag', 'Arrastra cada punto para escoger cuántos moles pones; − y + los afinan.', {}],
  ['tap', 'Toca «Reaccionar» para ver qué sale y qué sobra. En la última misión se toca «Marcar».', {}],
];

GUIDES['lab-rampa'] = [
  ['drag', 'Arrastra el carrito hacia arriba o abajo para escoger la altura; − y + la afinan.', {}],
  ['tap', 'Toca «Soltar» para verlo rodar. En la última misión se toca «Marcar».', {}],
];

GUIDES['lab-flotar'] = [
  ['tap', 'Toca las fichas, cuando las haya, para escoger el bloque y el líquido.', {}],
  ['drag', 'Arrastra el bloque a la probeta y mira qué pasa. En la última misión, además marca la densidad.', {}],
];

GUIDES['lab-muestras'] = [
  ['tap', 'Toca las fichas para escoger dónde preguntar y a cuántas personas.', {}],
  ['tap', 'Toca «Encuestar»: se encienden las personas preguntadas y se anota el resultado.', {}],
];

GUIDES['lab-doble'] = [
  ['drag', 'Arrastra el punto de arriba; si hay dos tiendas, toca una ficha para cambiar de tienda.', {}],
  ['tap', 'Toca «Medir» (o «Marcar»): tu ensayo se anota en el cuaderno.', {}],
];

GUIDES['lab-planes'] = [
  ['drag', 'Arrastra los puntos de la recta y el marcador de las horas, según lo que pida la misión.', {}],
  ['tap', 'Toca «Cotizar»: los costos se marcan en la gráfica y se anotan en el cuaderno.', {}],
];

GUIDES['lab-recta'] = [
  ['drag', 'Arrastra los datos por la recta; los que quedan en el mismo número se apilan.', {}],
  ['tap', 'Toca «Medir»: aparecen los centros de los datos y se anotan en el cuaderno.', {}],
];

GUIDES['lab-circuito'] = [
  ['drag', 'Lleva bombillos a las casillas (o tócalas) y de vuelta a la bandeja. Toca los interruptores.', {}],
  ['tap', 'Toca «Medir»: la corriente se anota sola en el cuaderno.', {}],
];

GUIDES['lab-empuje'] = [
  ['drag', 'Arrastra la bolita de la flecha para el empuje; toca una caja (o un piso, si aparece).', {}],
  ['tap', 'Toca «Empujar 2 s»: el ensayo se anota solo en el cuaderno.', {}],
];

GUIDES['lab-piston'] = [
  ['drag', 'Arrastra el émbolo para cambiar el volumen y la marca del termómetro para calentar o enfriar.', {}],
  ['tap', 'Toca «Medir»: la presión se anota sola en el cuaderno.', {}],
];

GUIDES['lab-disolucion'] = [
  ['drag', 'Arrastra las marcas para poner los gramos de soluto, el agua y la temperatura.', {}],
  ['drag', 'Arrastra el montoncito al vaso, o tócalo, para echarlo: el ensayo se anota solo en el cuaderno.', {}],
];

const guideKey = ex => (ex?.type === 'play' ? ex.game : ex?.type);
const practiceGuideLines = ex => (ex?.type === 'play' ? GUIDES[ex.game] : GUIDE_TYPES[ex?.type])?.map(([, text]) => text) ?? [];

function guideSteps(ex) {
  if (!ex) return [];
  const check = txt => ['check', txt, {}];
  if (ex.type !== 'play') return GUIDE_TYPES[ex.type] ? [...GUIDE_TYPES[ex.type], check('Cuando estés seguro, toca «Comprobar».')] : [];
  const core = GUIDES[ex.game];
  if (!core) return [];
  const arcade = GUIDE_ARCADE.has(ex.game), n = Array.isArray(ex.params?.rounds) ? ex.params.rounds.length : 0;
  return [
    ...(arcade ? [['start', 'Toca el cartel para empezar la ronda.', {}]] : []),
    ...core,
    ...(!arcade && n > 1 ? [['rounds', `Son ${n} rondas: pasa de una a otra con las pestañas de arriba.`, { n }]] : []),
    ...(arcade ? [['lives', 'Tienes tres vidas por ronda. Si se acaban, la ronda empieza otra vez: no pierdes el ejercicio.', {}]] : []),
    check(arcade ? 'Al terminar todas las rondas, toca «Comprobar».' : 'Cuando quede como quieres, toca «Comprobar».'),
  ];
}

// Dibuja un cuadro de una escena en un lienzo 2D (t de 0 a 1).
function drawGuideScene(ctx, scene, t, opts, w, h, C = PALETTE) {
  const k = Math.min(w / GUIDE_W, h / GUIDE_H);
  ctx.save();
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
  ctx.translate((w - GUIDE_W * k) / 2, (h - GUIDE_H * k) / 2); ctx.scale(k, k);
  (GUIDE_SCENES[scene] || GUIDE_SCENES.tap)(ctx, C, t, opts || {});
  ctx.restore();
}

const GUIDE_ICON = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4 15.2a1.5 1.5 0 0 1 2.2-2L9 15"/></svg>';

function guideButton(ex) {
  return guideSteps(ex).length ? `<button type="button" class="hint-btn guide-btn">${GUIDE_ICON}<span>Cómo se juega</span></button>` : '';
}

let guideOpen = null;
function closeGuide() { guideOpen?.close(); }

// La franja forma parte del área de práctica: al abrirla, el lienzo conserva su propia zona de toque.
let practiceGuideId = 0;
function mountPracticeGuide(host, button, ex, auto, replay) {
  const note = document.createElement('div');
  note.id = `instrucciones-juego-${++practiceGuideId}`;
  note.className = 'practice-guide';
  note.hidden = true;
  note.setAttribute('role', 'status');
  for (const text of practiceGuideLines(ex)) {
    const line = document.createElement('p');
    line.textContent = text;
    note.appendChild(line);
  }
  host.prepend(note);
  const stage = host.querySelector('.game-stage') || host;
  button.setAttribute('aria-controls', note.id);
  const guide = { close, el: note };
  let afterRelease = 0;
  const dismissIntro = () => { afterRelease = requestAnimationFrame(close); };
  function close() {
    stage.removeEventListener('pointerup', dismissIntro);
    cancelAnimationFrame(afterRelease);
    note.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (guideOpen === guide) guideOpen = null;
  }
  function show(manual) {
    if (manual) { closeGuide(); guideOpen = guide; }
    note.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    if (typeof S !== 'undefined' && !ex.exam && !(S.guides ||= {})[guideKey(ex)]) {
      S.guides[guideKey(ex)] = true;
      if (typeof save === 'function') save();
    }
  }
  button.onclick = () => {
    Sfx.tap();
    if (note.hidden) {
      show(true);
      replay?.();
      host.scrollIntoView({ block: 'nearest' });
    } else close();
  };
  if (auto) {
    show(false);
    stage.addEventListener('pointerup', dismissIntro, { once: true });
  } else close();
  return close;
}

function openGuide(ex, o = {}) {
  const steps = guideSteps(ex);
  if (!steps.length || typeof document === 'undefined') return null;
  closeGuide();
  const el = document.createElement('div');
  el.className = 'guide';
  el.innerHTML = `<div class="guide-bg"></div><div class="guide-card" role="dialog" aria-modal="true" aria-labelledby="guide-k" aria-describedby="guide-t">
    <p class="guide-kicker" id="guide-k"></p>
    <div class="guide-stage"><canvas aria-hidden="true"></canvas></div>
    <p class="guide-text" id="guide-t" aria-live="polite"></p>
    <div class="guide-dots" aria-hidden="true">${steps.map(() => '<i></i>').join('')}</div>
    <div class="guide-actions"><button type="button" class="btn ghost guide-back">Atrás</button><button type="button" class="btn guide-next"></button></div>
    ${o.auto ? '<button type="button" class="guide-off">No mostrar la guía al empezar</button>' : ''}</div>`;
  document.body.appendChild(el);
  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), stage = el.querySelector('.guide-stage');
  const kicker = el.querySelector('.guide-kicker'), text = el.querySelector('.guide-text'), dots = [...el.querySelectorAll('.guide-dots i')];
  const back = el.querySelector('.guide-back'), next = el.querySelector('.guide-next');
  let i = 0, t0 = performance.now(), raf = 0, alive = true;
  const still = reducedMotion();
  const frame = now => {
    if (!alive) return;
    const r = { width: stage.clientWidth, height: stage.clientHeight }, dpr = Math.min(2, window.devicePixelRatio || 1);   // sin la escala de la entrada
    if (r.width) {
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGuideScene(ctx, steps[i][0], still ? 0.9 : ((now - t0) % GUIDE_MS) / GUIDE_MS, steps[i][2], r.width, r.height);
    }
    raf = requestAnimationFrame(frame);
  };
  const show = () => {
    kicker.textContent = `Cómo se juega · ${i + 1} de ${steps.length}`;
    if (typeof tex === 'function' && typeof texify === 'function' && window.katex) text.innerHTML = tex(texify(steps[i][1])); else text.textContent = steps[i][1];
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    back.disabled = i === 0;
    next.textContent = i === steps.length - 1 ? '¡A jugar!' : 'Siguiente';
    t0 = performance.now();
  };
  const prevFocus = document.activeElement;
  // El teclado es de la guía mientras está abierta: no llega a la lección que hay debajo (flechas, números, Enter).
  const onKey = e => {
    if (e.key === 'Tab') {
      const f = [...el.querySelectorAll('button:not(:disabled)')], k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
    } else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') next.click();
    else if (e.key === 'ArrowLeft') back.click();
    e.stopPropagation();
  };
  // quiet: el ejercicio se quitó de la pantalla (no se devuelve el foco ni se avisa).
  function close(quiet) {
    if (!alive) return;
    alive = false; cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey, true);
    el.remove(); guideOpen = null;
    if (typeof S !== 'undefined') { (S.guides ||= {})[guideKey(ex)] = true; if (typeof save === 'function') save(); }
    if (quiet === true) return;
    if (prevFocus?.isConnected && prevFocus !== document.body) prevFocus.focus?.({ preventScroll: true });
    o.onClose?.();
  }
  back.onclick = () => { if (i > 0) { i--; show(); } };
  next.onclick = () => { if (i < steps.length - 1) { i++; show(); } else close(); };
  el.querySelector('.guide-bg').onclick = () => close();
  const off = el.querySelector('.guide-off');
  if (off) off.onclick = () => { if (typeof S !== 'undefined') S.guideAuto = false; close(); };
  document.addEventListener('keydown', onKey, true);
  show(); raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => el.classList.add('open'));
  setTimeout(() => el.classList.add('open'), 60);   // por si la pestaña está en segundo plano y no hay cuadros
  next.focus?.({ preventScroll: true });
  guideOpen = { close, el, go: k => { i = Math.max(0, Math.min(steps.length - 1, k)); show(); } };
  return guideOpen;
}

// ¿Sale sola? La primera vez que se ve ese juego (o ese tipo de ejercicio), fuera de las evaluaciones.
function guideWanted(ex) {
  // Un juego que se explica sobre el lienzo (mano que hace el gesto) no abre la tarjeta emergente.
  if (ex?.type === 'play' && typeof GAMES !== 'undefined' && GAMES[ex.game]?.demo) return false;
  if (ex?.exam) return false;
  if (typeof S === 'undefined' || !guideSteps(ex).length) return false;
  if (S.guideAuto === false || S.guides?.[guideKey(ex)]) return false;
  return !(typeof document !== 'undefined' && document.querySelector?.('#overlay.open .exam-foot'));   // js/exam.js
}
