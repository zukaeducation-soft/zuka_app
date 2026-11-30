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
