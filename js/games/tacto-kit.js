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
        const revela = (fin, calla) => ui.tween(0, 1, d.ms || 1300, pinta, () => { pinta(1); if (!calla) ui.lee(d.lee?.(v, p) || ''); fin(); });   // `lee` es la cuenta de la clave: si aún puede reintentar, no sale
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
          }, prueba);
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
      // `t`: el tiro que se jugó de verdad (tras un fallo se repite con otros datos, `otro`).
      tira(s, x, p, t) {
        if (s.n >= p.tiros.length || s.fallos >= MAXF) return s;
        return x === d.meta(t || p.tiros[s.n], p) ? { ...s, n: s.n + 1 } : { ...s, fallos: s.fallos + 1 };
      },
      texto: p => p.tiros.map(t => d.cuenta(t, p)).join('; '),
      suelta: true, vive: !!d.vive, asa: (t, p) => d.asa(t, p), meta: (t, p) => d.meta(t, p), dib: (t, x, K, p, f) => d.dib(t, x, K, p, f), falla: (t, x, p) => d.falla(t, x, p), alto: d.alto,
      monta(stage, p, ui) {
        const G = GAMES[name], H = d.alto;
        stage.innerHTML = '<div class="xg-pide"></div><div class="xp-dots" aria-hidden="true"></div><div class="xg-lona xg-tacto"></div>';
        const [pide, dots, box] = stage.children, svg = lona(box, H, 'Escena: arrastra y suelta, o usa las flechas y Enter');
        svg.style.overflow = 'hidden'; svg.style.touchAction = 'none';
        let x = 0, m = null, vuela = false, dedo = null, movio = false, tocado = false, off = [0, 0], alt = null;
        const tiro = () => alt || p.tiros[Math.min(ui.s.n, p.tiros.length - 1)];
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
            const antes = ui.s, s = G.tira(antes, v, p, t), bien = s.n > antes.n;
            ui.set(s); bien ? XS.merge() : XS.nope();
            ui.lee(bien ? d.cuenta(t, p) : '');
            ui.nota(bien ? (s.n >= p.tiros.length ? 'Ya están todos. Comprueba.' : 'Justo.') : d.falla(t, v, p), !bien);
            if (!bien && s.fallos >= MAXF) ui.espera(1700, () => !ui.locked && ui.nota('Se acabaron los intentos. Comprueba para ver cómo era.', true));
            if (G.listo(s, p)) { vuela = false; return punto(); }
            // El tiro fallado ya mostró dónde caía: se repite con otros datos, si el ejercicio los trae.
            ui.espera(2000, () => { alt = bien ? null : (t.otro || alt); vuela = false; ui.lee(''); ui.nota(bien ? 'Siguiente.' : alt ? 'Ahora con otros datos: ya no puedes fallar más.' : 'Otra vez: ya no puedes fallar más.'); pone(); });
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
