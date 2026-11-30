// Laboratorio «Circuitos por casillas» (spec 2026-11-30-laboratorios-virtuales-design): una pila y tres ramas en paralelo,
// cada una con su interruptor y tres casillas en serie. Se arrastran bombillos a las casillas (o se toca la casilla), los
// bombillos brillan en vivo y al tocar «Medir» se anota la corriente que entrega la pila. Las misiones piden concluir sobre
// serie, paralelo y voltaje con ensayos justos, o armar un circuito que dé una corriente.
// Estado: { ensayos: [{ V, on: [b, b, b], s: [[0|1 ×3] ×3] }], concluye }. params: { meta: 'serie' | 'par' | 'V' | 'armar',
// usa, ini, frase, ops, va }, en 'armar' { n, I }. Va después de lab-kit.js.
const CIRCUITO = (() => {
  const R = 4;               // ohmios de cada bombillo
  const PILAS = [6, 12, 24]; // voltios
  const RAMAS = [0, 1, 2], CASILLAS = [0, 1, 2];
  const r2 = v => Math.round(v * 100) / 100;
  const copia = e => ({ V: e.V, on: [...e.on], s: e.s.map(r => [...r]) });

  // Un circuito a partir del número de bombillos de cada rama cerrada (null o nada = rama abierta).
  const arma = (V, ramas) => ({ V, on: RAMAS.map(i => ramas[i] != null),
    s: RAMAS.map(i => CASILLAS.map(j => (j < (ramas[i] || 0) ? 1 : 0))) });
  const enRama = (e, i) => e.s[i].reduce((a, b) => a + b, 0);
  const cuenta = e => RAMAS.filter(i => e.on[i]).map(i => enRama(e, i));   // bombillos de cada rama cerrada
  const corto = e => cuenta(e).includes(0);                                // un camino sin resistencia
  const bombillos = e => cuenta(e).reduce((a, b) => a + b, 0);
  const corriente = e => (corto(e) ? null : r2(cuenta(e).reduce((s, n) => s + e.V / (R * n), 0)));
  // Brillo (0 a 1) de los bombillos de una rama: crece con el voltaje que le toca a cada uno.
  const brillo = (e, i) => (!e.on[i] || corto(e) || !enRama(e, i) ? 0 : Math.min(1, e.V / enRama(e, i) / PILAS[PILAS.length - 1]));
  function describe(e) {
    const c = cuenta(e);
    if (!c.length) return 'abierto';
    if (corto(e)) return 'rama sin bombillo';
    if (c.length === 1) return c[0] === 1 ? '1 bombillo' : `${c[0]} en serie`;
    if (c.every(n => n === 1)) return `${c.length} en paralelo`;
    const orden = [...c].sort((a, b) => b - a);
    return `ramas de ${orden.slice(0, -1).join(', ')} y ${orden.at(-1)}`;
  }

  // 'serie': una sola rama; 'par': ramas de un bombillo; 'V': el mismo circuito (en cualquier rama) con las tres pilas.
  function grupo(ensayos, p) {
    const datos = ensayos.map((e, i) => {
      const c = cuenta(e), sirve = c.length > 0 && !corto(e);
      if (p.meta === 'V') return { V: e.V, t: sirve ? [...c].sort().join() : `x${i}` };
      const vale = sirve && (p.meta === 'serie' ? c.length === 1 : c.every(n => n === 1));
      return { V: e.V, k: bombillos(e), t: vale ? p.meta : `x${i}` };
    });
    return p.meta === 'V' ? LAB.justa(datos, 'V', ['V', 't']) : LAB.justa(datos, 'k', ['k', 'V', 't']);
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.V === p.ini.V && !corto(e) && bombillos(e) === p.n && corriente(e) === p.I;
  function solucion(p) {
    const V = p.ini.V;
    if (p.meta === 'armar') return { ensayos: [arma(V, [1, 2])], concluye: null };
    const ensayos = p.meta === 'V' ? PILAS.map(v => ({ ...copia(p.ini), V: v }))
      : (p.meta === 'serie' ? [[1], [2], [3]] : [[1], [1, 1], [1, 1, 1]]).map(r => arma(V, r));
    return { ensayos, concluye: p.va };
  }
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.`
    : `Con una rama de un bombillo y otra de dos en serie, la pila entrega ${corriente(solucion(p).ensayos[0])} A.`);
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.V !== p.ini.V ? `Se pedía la pila de ${p.ini.V} V.`
      : corto(e) ? 'Tu último ensayo hizo cortocircuito: una rama cerrada sin bombillo.'
        : bombillos(e) !== p.n ? `Se pedían ${p.n} bombillos conectados y tu último ensayo tenía ${bombillos(e)}.`
          : `Tu último ensayo entregó ${corriente(e)} A y se pedían ${p.I} A.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = () => ['pila', 'circuito', 'corriente'];
  const celdas = (ensayos, i) => {
    const e = ensayos[i];
    return [`${e.V} V`, describe(e), corto(e) ? '<b>corto</b>' : `<b>${corriente(e)} A</b>`];
  };
  function grafica(ensayos, p) {
    const enV = p.meta === 'V';
    const tope = Math.max(3, Math.ceil(Math.max(0, ...ensayos.map(bombillos)) / 3) * 3);
    const xs = (enV ? [0, ...PILAS] : [0, 1, 2, 3].map(k => k * tope / 3)).map(v => [v, `${v}`]);
    const puntos = ensayos.map(e => ({ x: enV ? e.V : bombillos(e), y: corriente(e) }));   // un corto no tiene punto
    const ymax = Math.max(4, Math.ceil(Math.max(0, ...puntos.map(q => q.y || 0)) / 4) * 4);
    const et = `corriente (A), según ${enV ? 'la pila (V)' : 'los bombillos'}`;
    return { xs, ymax, et, banda: p.meta === 'armar' ? [p.I - ymax / 50, p.I + ymax / 50] : null, puntos };
  }

  // El tablero (ancho 340).
  const W = 340, H = 332, XL = 36, XR = 304, YB = 252;
  const yRama = i => 52 + i * 68;
  const casilla = (i, j) => [134 + j * 58, yRama(i)];

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k);
    let act = copia(p.ini), medido = false;
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Circuito con una pila y tres ramas"></svg>
      ${usa('V') ? `<div class="lab-lugares lab-pila">${PILAS.map(v => `<button type="button" class="xp-chip" data-v="${v}" aria-pressed="false"><b>${v} V</b><small>pila</small></button>`).join('')}</div>` : ''}`;
    const svg = mesa.querySelector('.lab-svg');
    const foco = (cls, r = 13) => `<g class="${cls}"><circle class="lab-vidrio" r="${r}"/><path class="lab-filamento" d="M-6 -6 L6 6 M6 -6 L-6 6"/></g>`;
    const rama = i => {
      const y = yRama(i);
      return `<path class="lab-hilo lab-hilo-${i}" d="M${XL} ${y} H60 M88 ${y} H${XR}"/>
        <g class="lab-switch lab-sw-${i}" data-r="${i}" role="switch" tabindex="0" aria-label="Interruptor de la rama ${i + 1}">
          <rect class="lab-toque lab-toque-llave" x="44" y="${y - 32}" width="58" height="64"/><line class="lab-palanca lab-pal-${i}"/>
          <circle class="lab-borne" cx="60" cy="${y}" r="3.5"/><circle class="lab-borne" cx="88" cy="${y}" r="3.5"/></g>
        ${CASILLAS.map(j => { const [x] = casilla(i, j);
          return `<g class="lab-casilla lab-c-${i}-${j}" data-r="${i}" data-c="${j}" role="button" tabindex="0">
            <rect class="lab-toque lab-toque-casilla" x="${x - 28}" y="${y - 32}" width="56" height="64"/>
            <rect class="lab-hueco-c" x="${x - 22}" y="${y - 22}" width="44" height="44" rx="9"/><circle class="lab-halo lab-h-${i}-${j}" cx="${x}" cy="${y}" r="0"/>
            <g transform="translate(${x} ${y})">${foco('lab-foco')}</g></g>`; }).join('')}`;
    };
    svg.innerHTML = `<text class="lab-lb lab-aviso" x="170" y="18"></text>
      <path class="lab-hilo lab-tronco" d="M${XL} ${yRama(0)} V${YB} H104 M118 ${YB} H214 M266 ${YB} H${XR} V${yRama(0)}"/>
      <line class="lab-placa" x1="104" y1="${YB - 16}" x2="104" y2="${YB + 16}"/><line class="lab-placa gruesa" x1="118" y1="${YB - 9}" x2="118" y2="${YB + 9}"/>
      <text class="lab-voltios" x="150" y="${YB - 8}"></text>
      <path class="lab-hilo lab-tronco-vivo"/>
      ${RAMAS.map(rama).join('')}
      <g class="lab-fuente"><rect class="lab-toque" x="24" y="280" width="140" height="50"/><rect class="lab-bandeja" x="30" y="284" width="128" height="42" rx="10"/>
        <g transform="translate(56 305)">${foco('lab-foco muestra', 12)}</g><text class="lab-lb" x="112" y="310">arrástrame</text></g>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Medir la corriente de la pila">
        <rect class="lab-toque" x="196" y="224" width="92" height="104"/><circle class="lab-dial" cx="240" cy="${YB}" r="26"/>
        <text class="lab-amperios" x="240" y="${YB + 5}"></text><rect class="lab-boton" x="204" y="286" width="72" height="38" rx="19"/>
        <text class="lab-boton-t" x="240" y="310">Medir</text></g>
      <g class="lab-llevado" opacity="0">${foco('lab-foco', 14)}</g>`;
    const q = s => svg.querySelector(s);
    const llevado = q('.lab-llevado'), amperios = q('.lab-amperios');

    function dibuja() {
      const mal = corto(act);
      q('.lab-voltios').textContent = `${act.V} V`;
      q('.lab-aviso').textContent = mal ? '¡cortocircuito! saltó la protección' : `cada bombillo: ${R} ohmios`;
      q('.lab-aviso').setAttribute('class', `lab-lb lab-aviso${mal ? ' mal' : ''}`);
      for (const i of RAMAS) {
        const y = yRama(i), on = act.on[i], b = brillo(act, i), sw = q(`.lab-sw-${i}`);
        const palanca = q(`.lab-pal-${i}`);
        for (const [k, v] of Object.entries({ x1: 60, y1: y, x2: on ? 88 : 83, y2: on ? y : y - 19 })) palanca.setAttribute(k, v);
        sw.setAttribute('aria-checked', String(on));
        q(`.lab-hilo-${i}`).setAttribute('class', `lab-hilo lab-hilo-${i}${on && !mal && b > 0 ? ' vivo' : ''}`);
        for (const j of CASILLAS) {
          const g = q(`.lab-c-${i}-${j}`), hay = act.s[i][j];
          g.setAttribute('class', `lab-casilla lab-c-${i}-${j}${hay ? ' llena' : ''}`);
          g.setAttribute('data-b', hay);
          g.setAttribute('aria-label', `Rama ${i + 1}, casilla ${j + 1}: ${hay ? 'bombillo' : 'solo cable'}`);
          q(`.lab-h-${i}-${j}`).setAttribute('r', hay && b ? (15 + 14 * b).toFixed(1) : 0);
          q(`.lab-h-${i}-${j}`).setAttribute('opacity', (0.15 + 0.75 * b).toFixed(2));
        }
      }
      // La corriente también corre por los cables de la pila y del amperímetro, hasta la rama más alta que conduce.
      const viva = RAMAS.find(i => brillo(act, i) > 0), tronco = q('.lab-tronco-vivo');
      tronco.setAttribute('d', viva == null ? '' : `M104 ${YB} H${XL} V${yRama(viva)} M${XR} ${yRama(viva)} V${YB} H266 M214 ${YB} H118`);
      tronco.setAttribute('class', `lab-hilo lab-tronco-vivo${viva == null ? '' : ' vivo'}`);
      amperios.textContent = !medido ? '— A' : mal ? 'corto' : `${corriente(act)} A`;
      mesa.querySelector('.lab-pila')?.querySelectorAll('button').forEach(x => {
        const on = +x.dataset.v === act.V; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.disabled = ui.locked;
      });
    }
    // Todo cambio hace un circuito nuevo (lo anotado no se toca) y borra la lectura.
    function pon(cambia) {
      if (ui.locked) return;
      const e = copia(act);
      cambia(e); act = e; medido = false; dibuja(); XS.tick(2);
    }
    const ranura = ([x, y]) => RAMAS.flatMap(i => CASILLAS.map(j => ({ i, j, d: Math.hypot(x - casilla(i, j)[0], y - casilla(i, j)[1]) })))
      .filter(c => c.d < 30).sort((a, b) => a.d - b.d)[0] || null;
    const toque = ([x, y], [x0, y0]) => Math.hypot(x - x0, y - y0) < 12;
    const dato = el => [+el.dataset.r, +el.dataset.c];
    const cambiaCasilla = el => { const [i, j] = dato(el); pon(e => { e.s[i][j] = e.s[i][j] ? 0 : 1; }); };
    const sigue = ([x, y]) => { llevado.setAttribute('transform', `translate(${x.toFixed(0)} ${y.toFixed(0)})`); llevado.setAttribute('opacity', '1'); };
    const suelta = () => llevado.setAttribute('opacity', '0');
    const enBandeja = ([x, y]) => x >= 20 && x <= 170 && y >= 268;
    const ocupada = () => nota('Esa casilla ya tiene bombillo.');
    const tecla = f => (k, el) => { if (k !== 'Enter' && k !== ' ') return false; f(el); return true; };
    // Actúan al soltar un toque quieto: apoyar el dedo para desplazar la página no cambia nada.
    const boton = (sel, f) => ({ sel, suelta: (p1, p0, cancelado, el) => { if (!cancelado && toque(p1, p0)) f(el); }, tecla: tecla(f) });

    function mide() {
      if (ui.locked) return;
      medido = true; dibuja();
      XS.tick(anota(copia(act)).length);
      nota(corto(act) ? 'Anotado: ¡cortocircuito! Hay una rama cerrada sin bombillo.' : `Anotado: la pila entrega ${corriente(act)} A.`);
    }
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-fuente', arrastra: true,
        mueve: sigue,
        suelta: (p1, p0, cancelado) => {
          suelta();
          const c = !cancelado && ranura(p1);
          if (c) return act.s[c.i][c.j] ? ocupada() : pon(e => { e.s[c.i][c.j] = 1; });
          if (!cancelado && toque(p1, p0)) nota('Arrastra el bombillo hasta una casilla, o toca la casilla.');
        } },
      // Un bombillo puesto: se toca para quitarlo, se lleva a otra casilla o se devuelve a la bandeja. Soltado en cualquier
      // otro sitio se queda donde estaba (a veces el dedo solo quería desplazar la página).
      { sel: '.lab-casilla.llena', arrastra: true,
        mueve: (p1, p0, el) => { if (!toque(p1, p0)) { sigue(p1); el.classList.add('llevada'); } },
        suelta: (p1, p0, cancelado, el) => {
          suelta(); el.classList.remove('llevada');
          if (cancelado) return;
          if (toque(p1, p0)) return cambiaCasilla(el);
          const [i, j] = dato(el), c = ranura(p1);
          if (enBandeja(p1)) return pon(e => { e.s[i][j] = 0; });
          if (!c || (c.i === i && c.j === j)) return;
          if (act.s[c.i][c.j]) return ocupada();
          pon(e => { e.s[i][j] = 0; e.s[c.i][c.j] = 1; });
        },
        tecla: tecla(cambiaCasilla) },
      boton('.lab-casilla', cambiaCasilla),
      boton('.lab-switch', el => { const i = +el.dataset.r; pon(e => { e.on[i] = !e.on[i]; }); }),
      boton('.lab-medir', mide),
    ]);
    const pilas = mesa.querySelector('.lab-pila');
    if (pilas) pilas.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked && +b.dataset.v !== act.V) pon(e => { e.V = +b.dataset.v; }); };
    dibuja();

    return {
      pon(ensayos, i) { act = copia(ensayos[i]); medido = true; suelta(); dibuja(); },
      limpia() { medido = false; dibuja(); },
      cierra() {
        suelta(); dibuja();
        svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        mesa.querySelectorAll?.('.lab-lugares button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { R, PILAS, arma, cuenta, corto, bombillos, corriente, brillo, describe, casilla, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-circuito', {
  justa: CIRCUITO.grupo,
  cumple: CIRCUITO.cumple,
  solucion: CIRCUITO.solucion,
  texto: CIRCUITO.texto,
  columnas: CIRCUITO.columnas,
  celdas: CIRCUITO.celdas,
  grafica: CIRCUITO.grafica,
  injusta: p => ({
    serie: 'En tu cuaderno no están 1, 2 y 3 bombillos en una sola rama con la misma pila. Mira una prueba justa.',
    par: 'En tu cuaderno no están 1, 2 y 3 ramas de un bombillo con la misma pila. Mira una prueba justa.',
    V: 'En tu cuaderno no está el mismo circuito medido con las tres pilas. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'Las corrientes de las dos ramas suman justo lo que se pedía.',
  fallo: CIRCUITO.fallo,
  aparato: CIRCUITO.aparato,
});
