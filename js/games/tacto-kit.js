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

  function tacto(name, d) {
    XG.juego(name, {
      ini: p => d.ini(p),
      listo: (s, p) => !igual(d.ini(p), s),
      ok: (s, p) => d.ok(s, p), sol: p => d.sol(p), texto: p => d.texto(p),
      figura: true, tacto: true, manijas: p => d.asas(p), aviso: (s, p) => d.aviso(s, p), bien: (s, p) => d.bien(s, p), lee: (s, p) => d.lee?.(s, p) || '',
      vivo: (s, p) => d.vivo?.(s, p) || '', dib: (v, K, p, f, mem = {}) => d.dib(v, K, p, f, mem), alto: p => d.alto(p),
      monta(stage, p, ui) {
        const H = d.alto(p), ms = xpManijas({ alto: H, manijas: d.asas(p) }), mem = {};
        stage.innerHTML = '<div class="xg-lona xg-tacto"></div>';
        const svg = lona(stage.firstChild, H, `${d.pie || 'Figura'} Se mueve con el dedo o con las flechas${ms.length > 1 ? '; espacio cambia de punto' : ''}.`);
        let v = { ...ui.s }, dedo = null, act = null, dx = 0, dy = 0, tocado = false, foco = 0, teclas = false;
        const pinta = (f = 0) => {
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
        const revela = fin => ui.tween(0, 1, d.ms || 1300, pinta, () => { pinta(1); ui.lee(d.lee?.(v, p) || ''); fin(); });
        return ok => {
          dedo = act = null; svg.classList.remove('drag'); ui.nota('');
          revela(() => {
            if (ok) { XS.merge(); return ui.nota(d.bien(v, p)); }
            XS.nope(); ui.nota(d.aviso(v, p), true);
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
      suelta: true, asa: (t, p) => d.asa(t, p), meta: (t, p) => d.meta(t, p), dib: (t, x, K, p, f) => d.dib(t, x, K, p, f), falla: (t, x, p) => d.falla(t, x, p), alto: d.alto,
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

  return { tacto, suelta, asa };
})());
