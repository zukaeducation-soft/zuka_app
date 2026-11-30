// Viaje al mundo (pedido del 2026-11-30): al entrar a una lección, una nave sale hacia el planeta del mundo (su lámina de
// js/worlds.js, en círculo) mientras las estrellas pasan; al llegar, el planeta crece y deja ver la lección. Dura menos de dos
// segundos, un toque lo salta y con «reducir movimiento» no sale. En todos los cursos (lecNeutra, js/app.js). Va después de app.js: envuelve startLesson (carga.js la vuelve a envolver para pedir los paquetes).

const VIAJE = { dura: 1900, llega: 1450 };   // ms: total y momento en que la lección se arma debajo

// Lógica pura: ¿toca viajar? Solo con una lección real del curso (las pruebas y robots abren copias sueltas).
function viajeToca(c, l, ctx = {}) {
  if (!c || !l || ctx.off || ctx.reduce || ctx.bloqueo || ctx.sinVidas) return false;
  if (!ctx.neutra) return false;
  return (c.units || []).some(u => (u.lessons || []).includes(l));
}

// Estrellas: posición en la pantalla de una estrella (ángulo a, profundidad z en 0..1) vista desde el punto de fuga (fx, fy).
function viajeEstrella(a, z, fx, fy, R) {
  const r = R * (0.04 + z * z * 1.1);
  return { x: fx + Math.cos(a) * r, y: fy + Math.sin(a) * r };
}

const VIAJE_NAVE = `<svg class="vj-nave" viewBox="0 0 120 84" aria-hidden="true">
  <path class="vj-ala" d="M60 8 L73 42 L110 55 L76 58 L69 67 L51 67 L44 58 L10 55 L47 42 Z"/>
  <path class="vj-vidrio" d="M54 31 Q60 21 66 31 L64 41 L56 41 Z"/>
  <path class="vj-linea" d="M47 42 L60 48 L73 42 M60 48 L60 66"/>
  <circle class="vj-fuego" cx="54" cy="67" r="4"/><circle class="vj-fuego" cx="66" cy="67" r="4"/>
</svg>`;

function viaje(c, l, sigue) {
  const u = c.units.find(x => x.lessons.includes(l));
  const w = (typeof WORLDS !== 'undefined' && WORLDS[u?.world]) || {};
  const el = document.createElement('div');
  el.className = 'viaje';
  el.setAttribute('role', 'presentation');
  el.innerHTML = `<canvas class="vj-cielo"></canvas>
    <div class="vj-meta"><small>${esc(w.name || u?.title || c.name)}</small><b>${esc(l.title)}</b></div>
    <div class="vj-planeta" style="--c:${typeof mundoColor === 'function' ? mundoColor(c, c.units.indexOf(u)) : c.color}"><span class="wnode-art">${w.art || ''}</span></div>
    <div class="vj-orbita" aria-hidden="true"></div>
    ${VIAJE_NAVE}`;
  document.body.appendChild(el);

  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
  const css = getComputedStyle(el);
  const tinta = css.getPropertyValue('--vj-estrella').trim() || '#edf1ff', acento = css.getPropertyValue('--brand').trim() || '#6fd3ff';
  let W = 0, H = 0, dpr = 1;
  const mide = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  mide();
  const fx = () => W / 2, fy = () => H * 0.36;   // punto de fuga = centro del planeta
  const N = Math.round(Math.min(220, (W * H) / 3200));
  const st = Array.from({ length: N }, () => ({ a: Math.random() * Math.PI * 2, z: Math.random(), s: 0.6 + Math.random() * 0.8, c: Math.random() < 0.15 }));

  const t0 = performance.now();
  let raf = 0, armado = false, fin = false, prev = t0;
  // Velocidad: arranca, va a fondo y frena al llegar.
  const vel = t => (t < 0.2 ? t / 0.2 : t < 0.7 ? 1 : Math.max(0.15, 1 - (t - 0.7) / 0.3));
  const cuadro = now => {
    const t = Math.min(1, (now - t0) / VIAJE.dura), dt = Math.min(50, now - prev) / 1000; prev = now;
    const R = Math.hypot(W, H) * 0.6, v = vel(t) * 0.9;
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (const s of st) {
      const z0 = s.z;
      s.z += dt * v * s.s * (0.35 + s.z);
      if (s.z > 1) { s.z = Math.random() * 0.15; s.a = Math.random() * Math.PI * 2; continue; }
      const p0 = viajeEstrella(s.a, z0, fx(), fy(), R), p1 = viajeEstrella(s.a, s.z, fx(), fy(), R);
      ctx.strokeStyle = s.c ? acento : tinta;
      ctx.globalAlpha = Math.min(1, 0.15 + s.z) * (1 - Math.max(0, t - 0.85) / 0.15);
      ctx.lineWidth = 0.6 + s.z * 1.6;
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x + 0.01, p1.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (!armado && now - t0 >= VIAJE.llega) { armado = true; try { sigue(); } catch (e) { console.error(e); } }
    if (t < 1 && !fin) raf = requestAnimationFrame(cuadro); else cierra();
  };

  const anima = (sel, frames, opts) => el.querySelector(sel)?.animate?.(frames, { duration: VIAJE.dura, fill: 'forwards', ...opts });
  const ease = 'cubic-bezier(.55,0,.75,.2)';
  anima('.vj-planeta', [
    { transform: 'translate(-50%, -50%) scale(.22)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(.5)', opacity: 1, offset: 0.3 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.68 },
    { transform: 'translate(-50%, -50%) scale(7)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });
  anima('.vj-orbita', [
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(.22)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(1)', opacity: 0.7, offset: 0.68 },
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(5)', opacity: 0, offset: 0.9 },
  ], { easing: 'linear' });
  anima('.vj-nave', [
    { transform: 'translate(-50%, 40px) scale(1)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, 0) scale(1)', opacity: 1, offset: 0.18 },
    { transform: 'translate(-50%, -6px) scale(.96)', opacity: 1, offset: 0.55 },
    { transform: `translate(-50%, calc(-1 * var(--vj-sube))) scale(.08)`, opacity: 0, offset: 0.86 },
    { transform: `translate(-50%, calc(-1 * var(--vj-sube))) scale(.08)`, opacity: 0, offset: 1 },
  ], { easing: 'cubic-bezier(.4,0,.6,1)' });
  anima('.vj-meta', [
    { opacity: 0, transform: 'translateY(8px)', offset: 0 },
    { opacity: 1, transform: 'none', offset: 0.14 },
    { opacity: 1, transform: 'none', offset: 0.62 },
    { opacity: 0, transform: 'translateY(-6px)', offset: 0.76 },
    { opacity: 0, offset: 1 },
  ]);
  el.animate?.([{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: VIAJE.dura, fill: 'forwards', easing: ease });

  function cierra() {
    if (fin && !el.isConnected) return;
    fin = true; cancelAnimationFrame(raf);
    if (!armado) { armado = true; try { sigue(); } catch (e) { console.error(e); } }
    el.remove(); window.removeEventListener('resize', mide);
  }
  el.addEventListener('pointerdown', e => { e.preventDefault(); cierra(); });
  window.addEventListener('resize', mide);
  raf = requestAnimationFrame(cuadro);
}

if (typeof startLesson === 'function') {
  const leccionSinViaje = startLesson;
  // eslint-disable-next-line no-global-assign
  startLesson = function (c, l) {
    const ctxV = {
      neutra: typeof lecNeutra === 'function' && lecNeutra(c),
      off: typeof S !== 'undefined' && S.viaje === false || !!document.querySelector('.viaje'),
      reduce: typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
      bloqueo: typeof planMotivo === 'function' && !!planMotivo(l?.id),
      sinVidas: typeof S !== 'undefined' && S.hearts <= 0 && !S.unlockAll,
    };
    if (!viajeToca(c, l, ctxV)) return leccionSinViaje(c, l);
    viaje(c, l, () => leccionSinViaje(c, l));
  };
}
