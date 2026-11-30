// Laboratorio del péndulo (spec 2026-11-30-laboratorios-virtuales-design): se cambia la cuerda arrastrando la marca de la
// regla, se cuelga una pesa, se hala y se suelta; cada vaivén se anota en el cuaderno y su punto sale en la gráfica. Las
// misiones piden concluir con ensayos justos (solo cambia una cosa) o armar un péndulo con un período dado.
// Estado: { ensayos: [{ L, m, g }], concluye: índice | null }. params: { meta: 'm' | 'L' | 'g' | 'reloj', usa, ini, frase,
// ops, va } y en 'reloj' { lo, hi }. Va después de lab-kit.js.
const PENDULO = (() => {
  const G = { tierra: 9.8, marte: 3.7, luna: 1.6 };
  const LUGAR = { tierra: 'Tierra', marte: 'Marte', luna: 'Luna' };
  const EN = { tierra: 'en la Tierra', marte: 'en Marte', luna: 'en la Luna' };
  const anota = (ensayos, e) => [...ensayos, { ...e }];   // el cuaderno no borra nada solo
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

  return { G, LUGAR, LARGOS, MASAS, ANGULO, COSA, periodo, mide, anota, grupo, justa, enRango, solucion, texto };
})();

XG.juego('lab-pendulo', {
  ini: () => ({ ensayos: [], concluye: null }),
  listo: (s, p) => (p.meta === 'reloj' ? s.ensayos.length > 0 : s.ensayos.length >= 3 && s.concluye != null),
  ok: (s, p) => (p.meta === 'reloj' ? !!s.ensayos.length && PENDULO.enRango(s.ensayos[s.ensayos.length - 1], p)
    : s.concluye === p.va && PENDULO.justa(s.ensayos, p.meta)),
  sol: p => PENDULO.solucion(p),
  texto: p => PENDULO.texto(p),
  monta(stage, p, ui) {
    const P = PENDULO, W = 340, H = 262, PX = 176, PY = 20, M = 108, RX = 44;   // M: píxeles por metro
    const usaG = p.usa.includes('g');
    const act = { ...p.ini };   // lo que está puesto en el aparato
    let ang = 0, marcha = null, dedo = null, marcadas = [];
    stage.innerHTML = `<div class="lab-mesa"><svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Péndulo"></svg></div>
      ${usaG ? '<div class="lab-lugares" role="group" aria-label="Lugar"></div>' : ''}
      <div class="lab-cuaderno"><div class="lab-cab"><b>Cuaderno</b><button type="button" class="lab-borra">Borrar</button></div><div class="lab-filas"></div></div>
      <div class="lab-lamina"></div>
      ${p.meta === 'reloj' ? '' : '<div class="lab-concluye"></div>'}`;
    const svg = stage.querySelector('.lab-svg'), lugares = stage.querySelector('.lab-lugares'), filas = stage.querySelector('.lab-filas');
    const lamina = stage.querySelector('.lab-lamina'), concluye = stage.querySelector('.lab-concluye'), borra = stage.querySelector('.lab-borra');
    // La escena se arma una vez; al moverse solo cambian sus atributos.
    const tope = (M * 2);
    let regla = `<line class="lab-regla" x1="${RX}" y1="${PY}" x2="${RX}" y2="${PY + tope}"/>`;
    for (let k = 0; k <= 10; k++) {
      const y = PY + k * 0.2 * M;
      regla += `<line class="lab-regla" x1="${RX - (k % 2 ? 3 : 6)}" y1="${y}" x2="${RX}" y2="${y}"/>`;
      if (k && !(k % 2)) regla += `<text class="lab-lb" x="${RX - 20}" y="${y + 4}">${(k * 0.2).toFixed(1)}</text>`;
    }
    const pesaY = i => 78 + i * 46;
    const pesas = P.MASAS.map((m, i) => `<g class="lab-pesa" role="button" tabindex="0" data-m="${m}" transform="translate(308 ${pesaY(i)})" aria-label="Colgar la pesa de ${m} gramos">
      <rect class="lab-toque" x="-26" y="-22" width="52" height="44"/><path class="lab-hierro" d="M-6 -13 h12 v5 h7 l7 22 h-40 l7 -22 h7 z"/><text x="0" y="9">${m}</text></g>`).join('');
    svg.innerHTML = `<rect class="lab-viga" x="${PX - 62}" y="${PY - 12}" width="124" height="10" rx="3"/>${regla}
      <g class="lab-cuerdaje"><path class="lab-guia"/><circle class="lab-fantasma"/></g>
      <line class="lab-cuerda" x1="${PX}" y1="${PY - 2}"/><circle class="lab-eje" cx="${PX}" cy="${PY - 2}" r="3"/>
      <g class="lab-bola" role="button" tabindex="0"><circle class="lab-toque" r="26"/><circle class="lab-masa"/></g>
      <g class="lab-tope" role="slider" tabindex="0" aria-label="Largo de la cuerda en metros" aria-valuemin="0.2" aria-valuemax="2"><rect class="lab-toque" x="-30" y="-20" width="56" height="40"/><path class="lab-marca" d="M0 0 l9 -9 h22 v18 h-22 z"/></g>
      <text class="lab-largo" x="${RX + 44}" y="0"></text>${pesas}
      <text class="lab-crono" x="${W - 6}" y="16"></text><text class="lab-unidad" x="308" y="46">pesas (g)</text><text class="lab-unidad" x="${RX + 4}" y="${PY + tope + 20}">cuerda (m)</text>`;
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
    function aparato() {
      const [gx, gy] = donde(P.ANGULO), r = radio(act.m), y = PY + act.L * M;
      masa.setAttribute('r', r); fantasma.setAttribute('cx', gx); fantasma.setAttribute('cy', gy); fantasma.setAttribute('r', r);
      guia.setAttribute('d', `M${PX} ${PY - 2} L${gx} ${gy}`);
      marca.setAttribute('transform', `translate(${RX} ${y})`); marca.setAttribute('aria-valuenow', act.L);
      marca.setAttribute('aria-valuetext', `${act.L.toFixed(1)} metros`);
      largo.setAttribute('y', y + 4); largo.textContent = `${act.L.toFixed(1)} m`;
      bola.setAttribute('aria-label', `Soltar el péndulo: pesa de ${act.m} gramos, cuerda de ${act.L.toFixed(1)} metros`);
      svg.querySelectorAll('.lab-pesa').forEach(g => g.classList.toggle('on', +g.dataset.m === act.m));
      if (lugares) lugares.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.g === act.g); b.setAttribute('aria-pressed', b.dataset.g === act.g); });
      mueve();
    }
    function cuaderno() {
      const s = ui.s, cols = [['L', 'cuerda'], ['m', 'pesa'], ...(usaG ? [['g', 'lugar']] : []), ['T', 'período']];
      const T = s.ensayos.map((_, i) => P.mide(s.ensayos, i));
      filas.innerHTML = LAB.cuadernoHTML(cols, s.ensayos.map((e, i) => ({ cls: marcadas.includes(i) ? 'on' : '',
        celdas: [`${e.L.toFixed(1)} m`, `${e.m} g`, ...(usaG ? [P.LUGAR[e.g]] : []), `<b>${T[i].toFixed(2)} s</b>`] })));
      if (!marcadas.length) filas.scrollTop = filas.scrollHeight;
      const eje = p.meta === 'm' ? P.MASAS.map((m, i) => [i, `${m} g`])   // las pesas, a distancias iguales: no se enciman
        : p.meta === 'g' ? Object.keys(P.G).map((k, i) => [i, P.LUGAR[k]]) : [0.2, 0.6, 1, 1.4, 1.8].map(v => [v, `${v.toFixed(1)} m`]);
      if (p.meta === 'L' || p.meta === 'reloj') eje.push([2, '']);
      const x = e => (p.meta === 'm' ? P.MASAS.indexOf(e.m) : p.meta === 'g' ? Object.keys(P.G).indexOf(e.g) : e.L);
      lamina.innerHTML = LAB.graficaSVG({ xs: eje, ymax: usaG ? 8 : 4, et: 'período (s)', banda: p.meta === 'reloj' ? [p.lo, p.hi] : null,
        puntos: s.ensayos.map((e, i) => ({ x: x(e), y: T[i], cls: marcadas.includes(i) ? 'on' : '' })) });
      borra.hidden = !s.ensayos.length || ui.locked;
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
    // El vaivén: dos idas y vueltas a su ritmo real; al completar la primera se anota. No hay que atrapar nada.
    const quieto = () => typeof xpStill === 'function' && xpStill();
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; ang = 0; mueve(); }
    function anota() {
      if (!marcha || marcha.anotado) return;
      marcha.anotado = true;
      const ensayos = P.anota(ui.s.ensayos, marcha.e);
      ui.set({ ...ui.s, ensayos });
      crono.textContent = `${P.mide(ensayos, ensayos.length - 1).toFixed(2)} s`;
      XS.tick(ensayos.length);
      nota('Anotado. Cambia lo que quieras probar y suelta otra vez.');
      cuaderno();
    }
    function suelta(lado = 1) {   // 1 hacia la derecha, -1 hacia la izquierda
      if (ui.locked || marcha) return;
      const e = { ...act }, T = P.periodo(e.L, P.G[e.g]);
      marcha = { e, anotado: false, id: 0 };
      if (quieto()) { anota(); return detiene(); }
      let t0 = null;
      nota('Midiendo una ida y vuelta… toca la pesa para anotar ya.');
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const s = (t - t0) / 1000;
        ang = lado * P.ANGULO * Math.cos(2 * Math.PI * s / T); mueve();
        if (!marcha.anotado) crono.textContent = `${Math.min(s, T).toFixed(2)} s`;
        if (s >= T) anota();
        if (s >= 2 * T) return detiene();
        marcha.id = requestAnimationFrame(paso);
      };
      ang = lado * P.ANGULO; mueve();
      marcha.id = requestAnimationFrame(paso);
    }
    ui.limpia(() => { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; });
    // Cambiar algo detiene el vaivén (lo ya anotado se queda).
    function pon(cambio) {
      if (ui.locked) return;
      if (marcha && !marcha.anotado) nota('Cambiaste el péndulo antes de completar la ida y vuelta: ese ensayo no se anotó.');
      detiene();
      Object.assign(act, cambio); crono.textContent = ''; aparato();
    }
    // Sobre la escena se puede desplazar la lección; solo al agarrar la marca o la pesa el dedo es del aparato.
    svg.addEventListener('touchstart', ev => { if (!ui.locked && ev.target.closest('.lab-tope, .lab-bola')) ev.preventDefault(); }, { passive: false });
    const punto = ev => { const r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) * W / r.width, (ev.clientY - r.top) * H / r.height]; };
    const aLargo = y => P.LARGOS[Math.max(0, Math.min(P.LARGOS.length - 1, Math.round((y - PY) / M * 10) - 2))];
    svg.onpointerdown = ev => {
      if (ui.locked || dedo) return;
      const en = ev.target.closest('.lab-tope, .lab-bola, .lab-pesa');
      if (!en) return;
      const [x, y] = punto(ev);
      if (en.classList.contains('lab-pesa')) { ev.preventDefault(); return pon({ m: +en.dataset.m }); }   // sin recuadro de foco al tocar
      if (en === bola && marcha) { anota(); return detiene(); }
      dedo = { id: ev.pointerId, en, x, y };
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* sin captura */ }
      svg.classList.add('drag'); ev.preventDefault();
      if (en === marca) pon({});
    };
    svg.onpointermove = ev => {
      if (!dedo || dedo.id !== ev.pointerId || ui.locked) return;
      const [x, y] = punto(ev);
      if (dedo.en === marca) { const L = aLargo(y); if (L !== act.L) { pon({ L }); XS.tick(L * 10); } }
      else { ang = Math.max(-P.ANGULO, Math.min(P.ANGULO, Math.atan2(x - PX, Math.max(8, y - PY)))); mueve(); }
    };
    const deja = (ev, cancelado) => {
      if (!dedo || dedo.id !== ev.pointerId) return;
      const d = dedo; dedo = null; svg.classList.remove('drag');
      if (d.en !== bola || ui.locked) return;
      const [x, y] = punto(ev), lejos = x - d.x;
      ang = 0; mueve();
      // Halar hacia un lado, o tocar la pesa sin moverla, suelta desde los 15° de ese lado.
      if (!cancelado && (Math.abs(lejos) > 6 || Math.hypot(lejos, y - d.y) < 4)) suelta(lejos < -6 ? -1 : 1);
    };
    svg.onpointerup = ev => deja(ev, false);
    svg.onpointercancel = ev => deja(ev, true);
    svg.onkeydown = ev => {
      if (ui.locked) return;
      const en = ev.target.closest('.lab-tope, .lab-bola, .lab-pesa'), tecla = ev.key;
      if (!en) return;
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[tecla], i = P.LARGOS.indexOf(act.L);
      if (en === marca && k) pon({ L: P.LARGOS[Math.max(0, Math.min(P.LARGOS.length - 1, i + k))] });
      else if (tecla === 'Enter' || tecla === ' ') { if (en === bola) { if (marcha) { anota(); detiene(); } else suelta(); } else if (en !== marca) pon({ m: +en.dataset.m }); }
      else return;
      ev.preventDefault(); ev.stopPropagation();
    };
    if (lugares) {
      lugares.innerHTML = Object.keys(P.G).map(k => `<button type="button" class="xp-chip" data-g="${k}"><b>${P.LUGAR[k]}</b><small>g = ${P.G[k]}</small></button>`).join('');
      lugares.onclick = ev => { const b = ev.target.closest('button'); if (b) pon({ g: b.dataset.g }); };
    }
    if (concluye) concluye.onclick = ev => { const b = ev.target.closest('button'); if (!b || ui.locked) return; ui.set({ ...ui.s, concluye: +b.dataset.i }); frase(); };
    borra.onclick = () => { if (ui.locked) return; detiene(); crono.textContent = ''; ui.set({ ...ui.s, ensayos: [] }); nota('Cuaderno en blanco.'); cuaderno(); };
    aparato(); pinta();

    return ok => {
      detiene();
      const s = ui.s, g = p.meta === 'reloj' ? null : P.grupo(s.ensayos, p.meta);
      marcadas = p.meta === 'reloj' ? [s.ensayos.length - 1] : g || [];
      pinta();
      svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
      lugares?.querySelectorAll('button').forEach(b => { b.disabled = true; });
      if (ok) return ui.nota(p.meta === 'reloj' ? 'Tu péndulo cumple el tiempo pedido.' : 'Tus ensayos marcados cambian una sola cosa y sostienen la conclusión.');
      const buena = P.solucion(p);
      const muestra = () => {
        ui.muestra(buena); marcadas = buena.ensayos.map((_, i) => i);
        Object.assign(act, buena.ensayos[buena.ensayos.length - 1]); aparato(); pinta();
        crono.textContent = `${P.mide(buena.ensayos, buena.ensayos.length - 1).toFixed(2)} s`;   // el cronómetro, con lo que se muestra
      };
      if (p.meta === 'reloj') {
        ui.nota(`Tu último ensayo marcó ${P.mide(s.ensayos, s.ensayos.length - 1).toFixed(2)} s. Mira uno que sí cumple.`);
        return ui.espera(2300, muestra);
      }
      if (!g) {
        ui.nota(`En tu cuaderno no hay tres ensayos distintos donde solo cambie ${P.COSA[p.meta]}${p.meta === 'L' ? ' (y el mayor largo sea 4 veces el menor)' : ''}. Mira una prueba justa.`);
        return ui.espera(2800, muestra);
      }
      ui.nota('Tus ensayos sirven. Compara los períodos marcados con la conclusión que escogiste.');
      ui.espera(2800, () => { ui.muestra({ ...s, concluye: p.va }); frase(); });
    };
  },
});
