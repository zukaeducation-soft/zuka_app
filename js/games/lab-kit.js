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
