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
