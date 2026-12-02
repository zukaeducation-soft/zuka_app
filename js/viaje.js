// Viaje al mundo (pedido del 2026-11-30; rehecho el 2026-12-01, spec 2026-12-01-laminas-y-viaje): al entrar a una lección, el
// robot de Zuka vuela hacia el planeta del mundo (su lámina de js/worlds.js, en círculo, con un aro en el degradado de la
// marca) mientras pasan estrellas azules, cian, turquesa y lima; al llegar hay un destello, el planeta crece y deja ver la
// lección. Dura menos de dos segundos, un toque lo salta y con «reducir movimiento» no sale. En todos los cursos (lecNeutra,
// js/app.js). Va después de app.js: envuelve startLesson (carga.js la vuelve a envolver para pedir los paquetes).

const VIAJE = { dura: 1950, llega: 1480 };   // ms: total y momento en que la lección se arma debajo
const VIAJE_TINTAS = ['#0066ff', '#00c9ef', '#00c990', '#78e600'];   // estrellas de color: la identidad de Zuka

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

function viaje(c, l, sigue) {
  const u = c.units.find(x => x.lessons.includes(l)), ui = c.units.indexOf(u);
  const w = (typeof WORLDS !== 'undefined' && WORLDS[u?.world]) || {};
  const el = document.createElement('div');
  el.className = 'viaje';
  el.setAttribute('role', 'presentation');
  const n = u.lessons.indexOf(l) + 1, mundo = typeof worldNo === 'function' ? `Mundo ${worldNo(c, ui)} · ` : '';
  el.innerHTML = `<canvas class="vj-cielo"></canvas>
    <span class="vj-halo" aria-hidden="true"></span>
    <div class="vj-meta"><small>${esc(mundo + (w.name || u?.title || c.name))}</small><b>${esc(l.title)}</b><span class="vj-paso">Lección ${n} de ${u.lessons.length}</span></div>
    <div class="vj-orbita" aria-hidden="true"></div>
    <div class="vj-planeta" style="--c:${typeof mundoColor === 'function' ? mundoColor(c, c.units.indexOf(u)) : c.color}"><span class="vj-aro" aria-hidden="true"></span><span class="wnode-art">${w.art || ''}</span></div>
    <span class="vj-destello" aria-hidden="true"></span>
    <div class="vj-vuelo" aria-hidden="true"><i class="vj-estela"></i>${typeof mascotSVG === 'function' ? mascotSVG('cheer', 'vj-robot') : ''}</div>`;
  document.body.appendChild(el);

  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
  const tinta = getComputedStyle(el).getPropertyValue('--vj-estrella').trim() || '#eaf3ff';
  let W = 0, H = 0, dpr = 1;
  const mide = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  mide();
  const fx = () => W / 2, fy = () => H * 0.36;   // punto de fuga = centro del planeta
  const N = Math.round(Math.min(240, (W * H) / 3000));
  // Una de cada tres estrellas lleva un color de la marca; las demás, la tinta clara.
  const st = Array.from({ length: N }, (_, i) => ({ a: Math.random() * Math.PI * 2, z: Math.random(), s: 0.6 + Math.random() * 0.8, c: i % 3 === 0 ? VIAJE_TINTAS[(i / 3) % VIAJE_TINTAS.length | 0] : tinta }));

  const t0 = performance.now();
  let raf = 0, armado = false, fin = false, prev = t0;
  // Velocidad: arranca, va a fondo y frena al llegar.
  const vel = t => (t < 0.2 ? t / 0.2 : t < 0.7 ? 1 : Math.max(0.15, 1 - (t - 0.7) / 0.3));
  const cuadro = now => {
    const t = Math.min(1, (now - t0) / VIAJE.dura), dt = Math.min(50, now - prev) / 1000; prev = now;
    const R = Math.hypot(W, H) * 0.6, v = vel(t) * 0.95;
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (const s of st) {
      const z0 = s.z;
      s.z += dt * v * s.s * (0.35 + s.z);
      if (s.z > 1) { s.z = Math.random() * 0.15; s.a = Math.random() * Math.PI * 2; continue; }
      const p0 = viajeEstrella(s.a, z0, fx(), fy(), R), p1 = viajeEstrella(s.a, s.z, fx(), fy(), R);
      ctx.strokeStyle = s.c;
      ctx.globalAlpha = Math.min(1, 0.15 + s.z) * (1 - Math.max(0, t - 0.85) / 0.15);
      ctx.lineWidth = 0.7 + s.z * 1.9;
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x + 0.01, p1.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (!armado && now - t0 >= VIAJE.llega) { armado = true; try { sigue(); } catch (e) { console.error(e); } }
    if (t < 1 && !fin) raf = requestAnimationFrame(cuadro); else cierra();
  };

  const anima = (sel, frames, opts) => el.querySelector(sel)?.animate?.(frames, { duration: VIAJE.dura, fill: 'forwards', ...opts });
  const ease = 'cubic-bezier(.55,0,.75,.2)';
  anima('.vj-halo', [
    { transform: 'translate(-50%, -50%) scale(.3)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.5, offset: 0.4 },
    { transform: 'translate(-50%, -50%) scale(1.6)', opacity: 0.75, offset: 0.7 },
    { transform: 'translate(-50%, -50%) scale(3)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });
  anima('.vj-planeta', [
    { transform: 'translate(-50%, -50%) scale(.22)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(.5)', opacity: 1, offset: 0.3 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.68 },
    { transform: 'translate(-50%, -50%) scale(7)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });
  anima('.vj-orbita', [
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(.22)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(1)', opacity: 0.8, offset: 0.68 },
    { transform: 'translate(-50%, -50%) rotate(-14deg) scale(5)', opacity: 0, offset: 0.9 },
  ], { easing: 'linear' });
  // Destello al llegar: un aro que se abre desde el planeta justo cuando el robot aterriza.
  anima('.vj-destello', [
    { transform: 'translate(-50%, -50%) scale(.2)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -50%) scale(.2)', opacity: 0, offset: 0.66 },
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.95, offset: 0.74, easing: 'cubic-bezier(.2,.8,.2,1)' },
    { transform: 'translate(-50%, -50%) scale(4.5)', opacity: 0, offset: 0.96 },
    { transform: 'translate(-50%, -50%) scale(4.5)', opacity: 0, offset: 1 },
  ], { easing: 'linear' });   // lineal en el total: el destello espera a que el robot llegue (0.66)
  // El robot: sube desde abajo, se mece un instante y vuela al planeta haciéndose pequeño.
  anima('.vj-vuelo', [
    { transform: 'translate(-50%, 70px) rotate(-6deg) scale(.9)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, 0) rotate(3deg) scale(1)', opacity: 1, offset: 0.18 },
    { transform: 'translate(-50%, -10px) rotate(-2deg) scale(1)', opacity: 1, offset: 0.4 },
    { transform: 'translate(-50%, -4px) rotate(2deg) scale(.97)', opacity: 1, offset: 0.55 },
    { transform: 'translate(-50%, calc(-1 * var(--vj-sube))) rotate(8deg) scale(.06)', opacity: 0, offset: 0.8 },
    { transform: 'translate(-50%, calc(-1 * var(--vj-sube))) rotate(8deg) scale(.06)', opacity: 0, offset: 1 },
  ], { easing: 'cubic-bezier(.4,0,.6,1)' });
  anima('.vj-meta', [
    { opacity: 0, transform: 'translateY(10px)', offset: 0 },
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

// La imagen del robot que vuela se pide con tiempo, para que ya esté cuando se abra la primera lección.
if (typeof Image === 'function' && typeof requestIdleCallback === 'function') requestIdleCallback(() => { new Image().src = 'brand/robot/cheer.webp'; });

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
