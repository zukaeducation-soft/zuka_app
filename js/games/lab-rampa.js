// Laboratorio «Rampa de energía» (spec 2026-11-30-laboratorios-virtuales-design): un carrito baja por una pista en U, cruza
// un tramo que puede tener roce y sube al otro lado, con tres barras de energía que cambian mientras rueda. Se cambia la
// altura de salida, la carga o el tramo; cada bajada se anota. En la última misión se marca la altura para llegar a una
// bandera y la bajada se ve al comprobar.
// Estado: { ensayos: [{ h, m, r }] o [{ h }], concluye }. params: { meta: 'm' | 'h' | 'r' | 'altura', usa, ini, frase, ops, va,
// alturas (las que se pueden escoger; si no, de 0.2 en 0.2 hasta 4) } y en 'altura' { bandera }. Va después de lab-kit.js.
const RAMPA = (() => {
  const G = 10;   // m/s², como en la lección
  // `baja`: los metros de altura que el tramo convierte en calor (el coeficiente de roce por su largo; no depende de la masa).
  const ROCE = { liso: { baja: 0, n: 'sin roce' }, poco: { baja: 0.4, n: 'poco roce' }, mucho: { baja: 1, n: 'mucho roce' } };
  const MASAS = [20, 40, 60];   // kg
  const VARS = ['h', 'm', 'r'];
  const HMIN = 0.2, HMAX = 4, PASO = 0.2;
  const ABAJO = 0.4, SUBE = 0.65;   // en qué parte de la bajada termina la rampa y en cuál termina el tramo

  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  const baja = e => ROCE[e.r].baja;
  const rapidez = e => r1(Math.sqrt(2 * G * e.h));   // al pie de la rampa
  const llega = e => e.h > baja(e);                  // ¿cruza el tramo?
  const sube = e => (llega(e) ? r2(e.h - baja(e)) : 0);
  const energia = e => Math.round(e.m * G * e.h);
  const calor = e => Math.round(e.m * G * Math.min(e.h, baja(e)));

  // Dónde va el carrito en la parte k (de 0 a 1) del recorrido, y sus tres energías en julios (suman siempre lo mismo).
  function estado(e, k) {
    const b = baja(e);
    let lado = 'baja', alto = e.h, tramo = 0, gastado = 0;   // `gastado`: metros de altura que ya son calor
    if (k < ABAJO) alto = e.h * (1 - (k / ABAJO) ** 2);
    else if (!llega(e)) {   // se va frenando dentro del tramo
      const u = Math.min(1, (k - ABAJO) / (1 - ABAJO)), w = 1 - (1 - u) ** 2;
      lado = 'medio'; alto = 0; tramo = e.h / b * w; gastado = e.h * w;
    } else if (k < SUBE) {
      const u = (k - ABAJO) / (SUBE - ABAJO);
      lado = 'medio'; alto = 0; tramo = u; gastado = b * u;
    } else {
      const u = Math.min(1, (k - SUBE) / (1 - SUBE));
      lado = 'sube'; alto = (e.h - b) * (1 - (1 - u) ** 2); tramo = 1; gastado = b;
    }
    const P = Math.round(e.m * G * alto), Q = Math.round(e.m * G * gastado);
    return { lado, alto, tramo, P, C: energia(e) - P - Q, Q };
  }

  // Qué ensayos sostienen la conclusión de cada misión (una prueba justa y con algo que ver).
  function grupo(ensayos, p) {
    const sirve = {
      m: (_, pos) => ensayos[pos[0]].r === 'liso',
      h: (hs, pos) => ensayos[pos[0]].r === 'liso' && hs.some(a => hs.some(b => Math.abs(b - 4 * a) < 1e-9)),
      r: () => true,   // tres valores distintos son los tres tramos
    }[p.meta];
    return LAB.justa(ensayos, p.meta, VARS, sirve);
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const buena = p => r1(p.bandera + baja(p.ini));
  const cumple = (e, p) => e.h === buena(p);
  function solucion(p) {
    if (!p.ops) return { ensayos: [{ h: buena(p) }], concluye: null };
    const con = o => ({ ...p.ini, ...o });
    const ensayos = {
      m: () => MASAS.map(m => con({ m })),
      h: () => [0.45, 1.25, 1.8].map(h => con({ h })),
      r: () => Object.keys(ROCE).map(r => con({ r })),
    }[p.meta]();
    return { ensayos, concluye: p.va };
  }
  function texto(p) {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const J = h => Math.round(p.ini.m * G * h);
    return `Hay que salir desde ${buena(p)} metros: ${J(buena(p))} julios, ${J(p.bandera)} para subir y ${J(baja(p.ini))} que se van en calor.`;
  }

  // Qué le pasó al carrito desde la altura que se marcó.
  function fallo(ensayos, p) {
    const { h } = ensayos[ensayos.length - 1], x = { ...p.ini, h }, s = sube(x);
    const que = !llega(x) ? `Desde ${h} m el carrito se queda en el tramo: todo se vuelve calor antes de subir.`
      : s > p.bandera ? `Desde ${h} m sube ${s} m: pasa la bandera.`
        : h === p.bandera ? `Desde ${h} m sube solo ${s} m: una parte de la energía se vuelve calor.`
          : `Desde ${h} m sube solo ${s} m: no alcanza la bandera.`;
    return `${que} Mira la salida que sí llega.`;
  }

  const columnas = p => ({
    m: ['carga', 'rapidez abajo', 'energía'], h: ['altura', 'energía', 'rapidez abajo'], r: ['tramo', 'sube', 'calor', 'total'], altura: ['salida marcada'],
  })[p.meta];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    if (p.meta === 'altura') return [`<b>${e.h} m</b>`];
    if (p.meta === 'm') return [`${e.m} kg`, `<b>${rapidez(e)} m/s</b>`, `<b>${energia(e)} J</b>`];
    if (p.meta === 'h') return [`${e.h} m`, `${energia(e)} J`, `<b>${rapidez(e)} m/s</b>`];
    return [ROCE[e.r].n, `${sube(e)} m`, `${calor(e)} J`, `<b>${energia(e)} J</b>`];
  };
  // Solo se grafica lo comparable: los ensayos que coinciden en todo menos en lo que pregunta la misión con la prueba justa
  // (si ya la hay) o con el último. Cada punto dice de qué ensayo es, para marcarlo.
  function grafica(ensayos, p) {
    if (p.meta === 'altura') return null;
    const g = grupo(ensayos, p), ref = ensayos[g ? g[0] : ensayos.length - 1];
    const van = ensayos.map((e, i) => ({ e, i })).filter(({ e }) => VARS.every(k => k === p.meta || e[k] === ref[k]));
    const puntos = (x, y) => van.map(({ e, i }) => ({ x: x(e), y: y(e), i }));
    const escritos = lista => lista.map(q => ({ ...q, t: `${q.y}` }));
    if (p.meta === 'r') {
      const tramos = Object.keys(ROCE);
      // La raya marca la altura de salida: hasta ella subiría sin roce.
      return { xs: [[0, 'sin roce'], [1, 'poco'], [2, 'mucho']], ymax: 4, linea: ref ? ref.h : null,
        et: ref ? `sube (m) · raya: salida a ${ref.h} m` : 'hasta dónde sube (m), según el tramo',
        puntos: escritos(puntos(e => tramos.indexOf(e.r), sube)) };
    }
    if (p.meta === 'm') {
      return { xs: MASAS.map(m => [m, `${m} kg`]), ymax: 10, et: ref ? `rapidez abajo (m/s) · desde ${ref.h} m` : 'rapidez abajo (m/s), según la carga',
        puntos: escritos(puntos(e => e.m, rapidez)) };
    }
    return { xs: [[0, '0'], [1, '1 m'], [2, '2'], [3, '3'], [4, '4 m']], ymax: 10, et: 'rapidez abajo (m/s), según la altura',
      puntos: puntos(e => e.h, rapidez) };
  }

  // El aparato: la pista, el carrito que se arrastra para escoger la altura, las barras de energía y los botones.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 372, GY = 186, K = 36;   // piso y unidades del dibujo por metro de altura
    const MARCA = p.meta === 'altura', DUR = 1600, ANCHO = 176;
    // Las alturas que se pueden escoger (una misión puede traer las suyas) y la barra llena: la mayor energía de la misión.
    const ALTURAS = p.alturas || Array.from({ length: Math.round(HMAX / PASO) }, (_, i) => r1((i + 1) * PASO));
    const MIN = ALTURAS[0], MAX = ALTURAS[ALTURAS.length - 1], MAXJ = (p.usa.includes('m') ? Math.max(...MASAS) : p.ini.m) * G * MAX;
    const Y = h => GY - h * K, XI = h => 110 - 45 * Math.sqrt(h), XD = h => 230 + 45 * Math.sqrt(h);
    const usa = k => p.usa.includes(k);
    // `visto`: en la misión de la bandera las energías no se muestran hasta comprobar.
    let act = { ...p.ini }, fase = 'listo', k = 0, marcha = null, marcado = null, visto = !MARCA, h0 = 0, movio = false;
    const chips = (cls, c, rotulo, lista, texto) => (usa(c) ? `<div class="lab-lugares ${cls}" role="group" aria-label="${rotulo}">${
      lista.map(v => `<button type="button" class="xp-chip" data-${c}="${v}" aria-pressed="false">${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Pista con un carrito y barras de energía"></svg>
      ${chips('lab-cargas', 'm', 'Carga del carrito', MASAS, m => `<b>${m}</b><small>kg</small>`)}
      ${chips('lab-tramos', 'r', 'Tramo del medio', Object.keys(ROCE), r => ROCE[r].n.split(' ').map((t, i) => (i ? `<small>${t}</small>` : `<b>${t}</b>`)).join(''))}`;
    const svg = mesa.querySelector('.lab-svg'), grupos = { m: mesa.querySelector('.lab-cargas'), r: mesa.querySelector('.lab-tramos') };

    const rampa = (X, hs) => hs.map(h => `L${X(h).toFixed(1)} ${Y(h).toFixed(1)}`).join('');
    const alturas = Array.from({ length: 41 }, (_, i) => i / 10);
    const linea = `M${XI(HMAX)} ${Y(HMAX)}${rampa(XI, [...alturas].reverse())}L230 ${GY}${rampa(XD, alturas)}`;
    const bandera = MARCA ? `<g class="lab-meta"><line class="lab-bandera-p" x1="${XD(p.bandera)}" y1="${Y(p.bandera)}" x2="${XD(p.bandera)}" y2="${Y(p.bandera) - 30}"/>
      <path class="lab-bandera" d="M${XD(p.bandera)} ${Y(p.bandera) - 30}l-16 6l16 6z"/><text class="lab-lb lab-fin" x="${XD(p.bandera) - 18}" y="${Y(p.bandera) - 18}">${p.bandera} m</text></g>` : '';
    const barras = [['pot', 'potencial'], ['cin', 'cinética'], ['cal', 'calor']].map(([c, n], i) => {
      const y = 238 + i * 22;
      return `<text class="lab-en-n" x="8" y="${y + 12}">${n}</text><rect class="lab-riel" x="86" y="${y}" width="${ANCHO}" height="14" rx="3"/>
        <rect class="lab-barra ${c} lab-b-${c}" x="86" y="${y}" width="0" height="14" rx="3"/><text class="lab-en-v lab-v-${c}" x="334" y="${y + 12}"></text>`;
    }).join('');
    const paso = [['lab-menos', 62, '−', 'Bajar la salida'], ['lab-mas', 278, '+', 'Subir la salida']]
      .map(([cls, x, signo, rot]) => `<g class="${cls}" role="button" tabindex="0" aria-label="${rot}"><rect class="lab-toque" x="${x - 32}" y="322" width="64" height="46"/>
        <rect class="lab-paso" x="${x - 22}" y="328" width="44" height="34" rx="17"/><text class="lab-paso-t" x="${x}" y="351">${signo}</text></g>`).join('');
    svg.innerHTML = `<text class="lab-que" x="170" y="16"></text>
      <path class="lab-tierra" d="${linea}L320 196L20 196Z"/><rect class="lab-tramo" x="110" y="${GY + 1}" width="120" height="9"/><g class="lab-textura"></g>
      <line class="lab-guia"/><g class="lab-alturas">${[1, 2, 3, 4].map(h => `<text class="lab-lb" x="170" y="${Y(h) - 5}">${h} m</text>`).join('')}</g>
      <path class="lab-pista" d="${linea}"/>${bandera}
      <g class="lab-carro lab-asa" role="slider" tabindex="0" aria-valuemin="${MIN}" aria-valuemax="${MAX}">
        <rect class="lab-toque" x="-24" y="-46" width="48" height="52"/><g class="lab-carga"></g>
        <rect class="lab-chasis" x="-15" y="-13" width="30" height="7" rx="3"/><circle class="lab-rueda" cx="-9" cy="-4" r="4"/><circle class="lab-rueda" cx="9" cy="-4" r="4"/></g>
      <text class="lab-tramo-t lab-lb" x="170" y="212"></text><text class="lab-res-t" x="170" y="230"></text>
      ${barras}<text class="lab-total" x="170" y="316"></text>${paso}
      <g class="lab-medir" role="button" tabindex="0" aria-label="Soltar el carrito"><rect class="lab-toque" x="96" y="322" width="148" height="46"/>
        <rect class="lab-boton" x="114" y="328" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="350"></text></g>`;
    const q = s => svg.querySelector(s);
    const carro = q('.lab-carro');
    const pone = (el, o) => { for (const [c, v] of Object.entries(o)) el.setAttribute(c, v); };

    function dibuja() {
      const s = estado(act, fase === 'llego' ? 1 : fase === 'bajando' ? k : 0), n = ROCE[act.r].n;
      const x = s.lado === 'baja' ? XI(s.alto) : s.lado === 'sube' ? XD(s.alto) : 110 + 120 * s.tramo;
      const giro = Math.atan(K * Math.sqrt(s.alto) / 22.5) * 180 / Math.PI * (s.lado === 'sube' ? -1 : s.lado === 'baja' ? 1 : 0);
      carro.setAttribute('transform', `translate(${x.toFixed(1)} ${Y(s.alto).toFixed(1)}) rotate(${giro.toFixed(1)})`);
      pone(carro, { 'data-fase': fase, 'aria-valuenow': act.h, 'aria-valuetext': `${act.h} metros de altura`,
        'aria-label': MARCA ? 'Altura de salida del carrito' : 'Altura de salida del carrito. Enter lo suelta' });
      q('.lab-carga').innerHTML = Array.from({ length: act.m / 20 }, (_, i) => `<rect class="lab-caja" x="-8" y="${-22 - i * 9}" width="16" height="9" rx="1"/>`).join('');
      pone(q('.lab-guia'), { x1: XI(act.h).toFixed(1), x2: XD(act.h).toFixed(1), y1: Y(act.h), y2: Y(act.h) });
      pone(q('.lab-tramo'), { class: `lab-tramo ${act.r}` });
      const granos = { liso: 0, poco: 9, mucho: 24 }[act.r];
      q('.lab-textura').innerHTML = Array.from({ length: granos }, (_, i) => `<circle class="lab-arena" cx="${(114 + (i + 0.5) * 112 / granos).toFixed(1)}" cy="${GY + 4 + (i % 3) * 2}" r="1.2"/>`).join('');
      q('.lab-que').textContent = `carga: ${act.m} kg · salida: ${act.h} m`;
      q('.lab-tramo-t').textContent = MARCA ? `${n}: ${calor({ ...p.ini, h: HMAX })} J a calor` : n;
      const abajo = visto && (fase === 'llego' || (fase === 'bajando' && k >= ABAJO));
      q('.lab-res-t').textContent = !abajo ? '' : fase !== 'llego' ? `abajo: ${rapidez(act)} m/s`
        : `abajo ${rapidez(act)} m/s · ${llega(act) ? `sube ${sube(act)} m` : 'se queda en el tramo'}`;
      for (const [c, v] of [['pot', s.P], ['cin', s.C], ['cal', s.Q]]) {
        pone(q(`.lab-b-${c}`), { width: visto ? (v / MAXJ * ANCHO).toFixed(1) : 0 });
        q(`.lab-v-${c}`).textContent = visto ? `${v} J` : '?';
      }
      q('.lab-total').textContent = visto ? `total: ${energia(act)} J` : 'total: ?';
      const boton = MARCA ? 'Marcar' : fase === 'llego' ? 'Volver' : 'Soltar';
      q('.lab-boton-t').textContent = boton;
      q('.lab-medir').setAttribute('aria-label', MARCA ? 'Marcar esa altura como respuesta' : fase === 'llego' ? 'Volver el carrito a la salida' : 'Soltar el carrito');
      for (const [c, g] of Object.entries(grupos)) g?.querySelectorAll('button').forEach(b => {
        const on = String(act[c]) === b.dataset[c];
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked;
      });
    }
    const quieto = () => typeof requestAnimationFrame !== 'function' || (typeof xpStill === 'function' && xpStill());
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function llegaYa() { const fin = marcha?.fin; detiene(); fin?.(); }
    // El recorrido; `fin` corre cuando llega (o de una vez, sin animación).
    function corre(fin) {
      detiene(); fase = 'bajando'; k = 0;
      if (quieto()) return fin();
      let t0 = null;
      marcha = { id: 0, fin };
      const cuadro = t => {
        if (!marcha) return;
        t0 ??= t; k = Math.min(1, (t - t0) / DUR);
        if (k >= 1) return llegaYa();
        dibuja();
        marcha.id = requestAnimationFrame(cuadro);
      };
      marcha.id = requestAnimationFrame(cuadro);
      dibuja();
    }
    const para = () => { fase = 'llego'; dibuja(); };
    function marca() {
      marcado = act.h;
      const ensayos = anota({ h: act.h });
      XS.tick(ensayos.length);
      nota(`Marcado: salir desde ${act.h} m. Cuando estés seguro, toca «Comprobar».`);
    }
    // El botón del medio (y el toque en el carrito): soltar, hacerlo llegar ya, devolverlo o marcar.
    function lanza() {
      if (ui.locked) return;
      if (marcha) return llegaYa();
      if (MARCA) return marca();
      if (fase === 'llego') { fase = 'listo'; XS.tick(1); return dibuja(); }
      const e = { ...act };
      corre(() => {
        para();
        const ensayos = anota(e);
        XS.tick(ensayos.length);
        nota(llega(e) ? `Anotado: salió desde ${e.h} m, pasó abajo a ${rapidez(e)} m/s y subió ${sube(e)} m.`
          : `Anotado: salió desde ${e.h} m y se quedó en el tramo.`);
      });
    }
    ui.limpia(detiene);
    function cambia(o) {
      if (ui.locked || Object.entries(o).every(([c, v]) => act[c] === v)) return false;
      if (marcha) nota('Cambiaste algo antes de que terminara: ese ensayo no se anotó.');
      detiene(); fase = 'listo';
      act = { ...act, ...o }; dibuja();
      return true;
    }
    const ponH = v => {   // la altura permitida más cercana
      const h = ALTURAS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
      if (cambia({ h })) XS.tick(Math.round(h * 5));
    };
    const salta = n => ponH(ALTURAS[Math.max(0, Math.min(ALTURAS.length - 1, ALTURAS.indexOf(act.h) + n))]);
    // Un botón del dibujo actúa al soltar un toque quieto: apoyar el dedo para desplazar la página no hace nada.
    const boton = (sel, haz) => ({ sel, suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) haz(); },
      tecla: t => { if (t !== 'Enter' && t !== ' ') return false; haz(); return true; } });
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-carro', arrastra: true,
        // En marcha, tocarlo lo hace llegar; ya llegado, lo devuelve (arrastrarlo desde allá lo haría saltar de lado).
        abajo: () => { if (marcha || fase === 'llego') { lanza(); return false; } h0 = act.h; movio = false; return true; },
        // El carrito sigue al dedo hacia arriba y hacia abajo, desde donde estaba (sin saltos al agarrarlo).
        mueve: ([x, y], [x0, y0]) => {
          if (!movio && Math.hypot(x - x0, y - y0) < 10) return;
          movio = true;
          ponH(h0 + (y0 - y) / K);
        },
        suelta: (_, p0, cancelado) => {
          if (cancelado) return ponH(h0);
          if (!movio && !MARCA) lanza();
        },
        tecla: t => {
          if (t === 'Enter' || t === ' ') { if (!MARCA) lanza(); return true; }
          const n = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, Home: -ALTURAS.length, End: ALTURAS.length }[t];
          if (n != null) salta(n);
          return n != null;
        } },
      boton('.lab-menos', () => salta(-1)),
      boton('.lab-mas', () => salta(1)),
      boton('.lab-medir', lanza),
    ]);
    for (const [c, g] of Object.entries(grupos)) if (g) g.onclick = ev => {
      const b = ev.target.closest('button');
      if (b && !ui.locked) cambia({ [c]: c === 'm' ? +b.dataset[c] : b.dataset[c] });
    };
    dibuja();

    // La bajada de un ensayo, sin anotarla.
    function muestra(e) { detiene(); act = { ...act, ...e }; visto = true; corre(para); }
    return {
      pon(ensayos, i) { muestra(ensayos[i]); },
      limpia() { detiene(); fase = 'listo'; marcado = null; dibuja(); },
      cierra() {
        if (MARCA && marcado != null) muestra({ h: marcado });   // al comprobar, rueda lo que se marcó
        else { detiene(); fase = 'listo'; dibuja(); }
        svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
      },
    };
  }

  return { ROCE, MASAS, HMIN, HMAX, PASO, rapidez, sube, llega, energia, calor, estado, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-rampa', {
  justa: RAMPA.grupo,
  cumple: RAMPA.cumple,
  solucion: RAMPA.solucion,
  texto: RAMPA.texto,
  columnas: RAMPA.columnas,
  celdas: RAMPA.celdas,
  grafica: RAMPA.grafica,
  injusta: p => ({
    m: 'En tu cuaderno no hay tres cargas distintas soltadas desde la misma altura. Mira una prueba justa.',
    h: 'En tu cuaderno no hay tres alturas con la misma carga, dos de ellas una cuatro veces la otra. Mira una prueba justa.',
    r: 'En tu cuaderno no están los tres tramos con la misma altura y la misma carga. Mira una prueba justa.',
  })[p.meta],
  bien: () => 'La energía que traía al salir se reparte: una parte para subir y otra que el roce vuelve calor.',
  fallo: RAMPA.fallo,
  aparato: RAMPA.aparato,
});
