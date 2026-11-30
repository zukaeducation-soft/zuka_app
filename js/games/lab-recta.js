// Laboratorio «Recta de datos» (spec 2026-11-30-laboratorios-virtuales-design): se arrastran cinco datos sobre una recta y
// se toca «Medir»; ahí aparecen la media (un apoyo bajo la recta), la mediana (una línea) y la moda, y el ensayo se anota.
// Las misiones piden concluir con ensayos donde solo se movió un dato, o armar datos con unos centros dados.
// Estado: { ensayos: [{ d: [5 enteros] }], concluye }. params: { meta: 'extremo' | 'uno' | 'media' | 'moda', usa, ini: { d },
// frase, ops, va }, en las de armar { pide: { media, mediana, moda? } }. Va después de lab-kit.js.
const RECTA = (() => {
  const N = 5, TOPE = 12;
  const orden = d => [...d].sort((a, b) => a - b);
  const media = d => Math.round(d.reduce((a, b) => a + b, 0) / d.length * 100) / 100;
  const mediana = d => orden(d)[(d.length - 1) / 2];
  // Las que más se repiten (si alguna se repite).
  function modas(d) {
    const veces = new Map();
    orden(d).forEach(v => veces.set(v, (veces.get(v) || 0) + 1));
    const max = Math.max(...veces.values());
    return max < 2 ? [] : [...veces].filter(([, n]) => n === max).map(([v]) => v);
  }
  const modaTexto = d => { const m = modas(d); return !m.length ? 'ninguna' : m.length === 1 ? `${m[0]}` : `${m.slice(0, -1).join(', ')} y ${m.at(-1)}`; };

  // Los puntos son intercambiables: una prueba justa es un mismo grupo de cuatro datos quietos y el quinto en tres sitios
  // ('extremo': el quinto es el mayor; 'uno': dos de los sitios a 5 de distancia).
  function grupo(ensayos, p) {
    const grupos = new Map();
    ensayos.forEach((e, i) => {
      const s = orden(e.d);
      for (let k = p.meta === 'extremo' ? N - 1 : 0; k < N; k++) {
        const quietos = s.filter((_, j) => j !== k).join();
        if (!grupos.has(quietos)) grupos.set(quietos, new Map());
        grupos.get(quietos).set(s[k], i);   // de un sitio repetido queda el último ensayo
      }
    });
    for (const g of grupos.values()) {
      const sitios = [...g.keys()];
      if (g.size >= 3 && (p.meta === 'extremo' || sitios.some(v => sitios.includes(v + 5)))) return [...g.values()].sort((a, b) => a - b);
    }
    return null;
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => media(e.d) === p.pide.media && mediana(e.d) === p.pide.mediana
    && (p.pide.moda == null || modas(e.d).join() === String(p.pide.moda));
  function solucion(p) {
    const ini = p.ini.d;
    if (p.meta === 'extremo') {
      const s = orden(ini), mayor = s[N - 1];
      return { ensayos: [mayor, mayor + 3, mayor + 6].map(v => ({ d: [...s.slice(0, N - 1), v] })), concluye: p.va };
    }
    if (p.meta === 'uno') return { ensayos: [0, 5, 3].map(v => ({ d: [v, ...ini.slice(1)] })), concluye: p.va };
    return { ensayos: [{ d: p.meta === 'media' ? [2, 3, 4, 9, 12] : [3, 3, 5, 8, 11] }], concluye: null };
  }
  const pedido = p => `promedio ${p.pide.media}${p.pide.moda == null ? ' y' : ','} mediana ${p.pide.mediana}${p.pide.moda == null ? '' : ` y una sola moda, ${p.pide.moda}`}`;
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.`
    : `Por ejemplo, con ${solucion(p).ensayos[0].d.join(', ')} quedan ${pedido(p)}.`);
  // Qué le faltó al último ensayo de una misión de armar.
  function fallo(ensayos, p) {
    const { d } = ensayos[ensayos.length - 1];
    const moda = p.pide.moda == null ? '' : ` (moda ${modaTexto(d)})`;
    return `Tu último ensayo tiene promedio ${media(d)} y mediana ${mediana(d)}${moda}; se pedían ${pedido(p)}. Mira uno que sí cumple.`;
  }

  // En pantalla se llama «promedio», como en la lección (por dentro, `media`).
  const columnas = p => ['datos', 'promedio', 'mediana', ...(p.meta === 'moda' ? ['moda'] : [])];
  const celdas = (ensayos, i, p) => {
    const { d } = ensayos[i];
    return [orden(d).join(', '), `<b>${media(d)}</b>`, `<b>${mediana(d)}</b>`, ...(p.meta === 'moda' ? [modaTexto(d)] : [])];
  };
  function grafica(ensayos, p) {
    const porMayor = p.meta === 'extremo', top = Math.max(5, ensayos.length);
    const xs = (porMayor ? [0, 3, 6, 9, 12] : [...new Set([1, Math.round((1 + top) / 2), top])]).map(v => [v, `${v}`]);
    const serie = (nombre, f) => ensayos.map((e, i) => ({ x: porMayor ? Math.max(...e.d) : i + 1, y: f(e.d), serie: nombre, i }));
    const meta = p.pide ? p.pide.media : null;
    return { xs, ymax: TOPE, et: `● promedio  ○ mediana, según ${porMayor ? 'el dato mayor' : 'el ensayo'}`,
      aria: 'Gráfica del promedio y la mediana de cada ensayo',
      banda: meta == null ? null : [meta - 0.2, meta + 0.2], puntos: [...serie('media', media), ...serie('mediana', mediana)] };
  }

  // El dibujo (ancho 340): la recta de 0 a 12 y los datos apilados.
  const W = 340, H = 276, EJE = 170;
  const X = v => 26 + v * 24;
  const punto = (d, i) => [X(d[i]), 150 - d.slice(0, i).filter(v => v === d[i]).length * 23];

  function aparato(mesa, { p, ui, anota, nota }) {
    let act = [...p.ini.d], medido = false, cogido = null;
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Cinco datos sobre una recta de 0 a ${TOPE}"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    const marcas = Array.from({ length: TOPE + 1 }, (_, v) => `<line class="lab-regla" x1="${X(v)}" y1="${EJE - 4}" x2="${X(v)}" y2="${EJE + 4}"/><text class="lab-lb" x="${X(v)}" y="${EJE + 19}">${v}</text>`).join('');
    svg.innerHTML = `<text class="lab-moda-t" x="170" y="16"></text><text class="lab-mediana-t" y="34"></text>
      <line class="lab-mediana-l" y1="40" y2="${EJE + 6}"/><line class="lab-eje-l" x1="14" y1="${EJE}" x2="326" y2="${EJE}"/>${marcas}
      <path class="lab-moda-r"/>
      ${act.map((_, i) => `<g class="lab-dato lab-d-${i}" data-i="${i}" role="slider" tabindex="0" aria-label="Dato ${i + 1}" aria-valuemin="0" aria-valuemax="${TOPE}">
        <circle class="lab-toque" r="18"/><circle class="lab-ficha-d" r="10.5"/></g>`).join('')}
      <path class="lab-apoyo"/><text class="lab-media-t" y="222"></text>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Medir promedio${p.meta === 'moda' ? ', mediana y moda' : ' y mediana'}"><rect class="lab-toque" x="96" y="226" width="148" height="50"/>
        <rect class="lab-boton" x="114" y="232" width="112" height="38" rx="19"/><text class="lab-boton-t" x="170" y="256">Medir</text></g>`;
    const q = s => svg.querySelector(s);
    const dentro = x => Math.max(44, Math.min(W - 44, x));

    function dibuja() {
      act.forEach((v, i) => {
        const g = q(`.lab-d-${i}`), [x, y] = punto(act, i);
        g.setAttribute('transform', `translate(${x} ${y})`); g.setAttribute('aria-valuenow', v);
      });
      const m = media(act), md = mediana(act), conModa = medido && p.meta === 'moda';
      q('.lab-apoyo').setAttribute('d', medido ? `M${X(m)} ${EJE + 24} l-9 15 h18 z` : '');
      const mt = q('.lab-media-t'); mt.textContent = medido ? `promedio ${m}` : ''; mt.setAttribute('x', Math.max(52, Math.min(W - 52, X(m))));
      const l = q('.lab-mediana-l'); l.setAttribute('x1', X(md)); l.setAttribute('x2', X(md)); l.setAttribute('opacity', medido ? '1' : '0');
      const mdt = q('.lab-mediana-t'); mdt.textContent = medido ? `mediana ${md}` : ''; mdt.setAttribute('x', dentro(X(md)));
      q('.lab-moda-t').textContent = conModa ? `moda: ${modaTexto(act)}` : '';
      q('.lab-moda-r').setAttribute('d', conModa ? modas(act).map(v => {
        const arriba = 150 - (act.filter(x => x === v).length - 1) * 23;
        return `M${X(v) - 12} ${arriba} a12 12 0 0 1 24 0 V150 a12 12 0 0 1 -24 0 z`;
      }).join(' ') : '');
    }
    // Todo cambio hace una lista nueva (lo anotado no se toca) y esconde los centros.
    function pon(i, v) {
      if (ui.locked || v === act[i]) return;
      act = act.map((x, j) => (j === i ? v : x)); medido = false; dibuja(); XS.tick(v);
    }
    const acota = v => Math.max(0, Math.min(TOPE, Math.round(v)));
    const cercano = ([x, y]) => act.map((_, i) => { const [a, b] = punto(act, i); return [Math.hypot(x - a, y - b), i]; }).sort((a, b) => a[0] - b[0])[0][1];
    function mide() {
      if (ui.locked) return;
      medido = true; dibuja();
      XS.tick(anota({ d: [...act] }).length);
      nota(`Anotado: promedio ${media(act)} y mediana ${mediana(act)}${p.meta === 'moda' ? `, moda ${modaTexto(act)}` : ''}.`);
    }
    LAB.asas(svg, ui, W, H, [
      // Se agarra el dato más cercano a donde empezó el dedo (las zonas de toque de los apilados se cruzan).
      { sel: '.lab-dato', arrastra: true,
        abajo: () => { cogido = null; return true; },
        mueve: ([x], p0) => { cogido ??= cercano(p0); pon(cogido, acota((x - X(0)) / 24)); },
        suelta: () => { cogido = null; },
        tecla: (k, el) => {
          const i = +el.dataset.i, v = { ArrowUp: act[i] + 1, ArrowRight: act[i] + 1, ArrowDown: act[i] - 1, ArrowLeft: act[i] - 1, Home: 0, End: TOPE }[k];
          if (v != null) pon(i, acota(v));
          return v != null;
        } },
      // Mide al soltar un toque quieto: apoyar el dedo para desplazar la página no mide.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) mide(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; mide(); return true; } },
    ]);
    dibuja();

    return {
      pon(ensayos, i) { act = [...ensayos[i].d]; medido = true; dibuja(); },
      limpia() { medido = false; dibuja(); },
      cierra() { dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { N, TOPE, media, mediana, modas, punto, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-recta', {
  justa: RECTA.grupo,
  cumple: RECTA.cumple,
  solucion: RECTA.solucion,
  texto: RECTA.texto,
  columnas: RECTA.columnas,
  celdas: RECTA.celdas,
  grafica: RECTA.grafica,
  injusta: p => ({
    extremo: 'En tu cuaderno no está el dato mayor en tres sitios distintos con los otros cuatro quietos. Mira una prueba justa.',
    uno: 'En tu cuaderno no hay un solo dato en tres sitios (dos a 5 de distancia) con los otros cuatro quietos. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'Esos cinco datos tienen justo los centros que se pedían.',
  fallo: RECTA.fallo,
  aparato: RECTA.aparato,
});
