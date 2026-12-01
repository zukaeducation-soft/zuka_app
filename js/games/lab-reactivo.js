// Laboratorio «Reactivo límite» (spec 2026-11-30-laboratorios-virtuales-design): en un reactor se ponen los moles de dos
// reactivos con un deslizador cada uno y se hacen reaccionar; arriba quedan los productos y abajo lo que sobra. Cada
// molécula dibujada vale 1 mol. En la última misión se preparan los moles para pedir unos gramos de producto, se marcan y la
// reacción se ve al comprobar.
// Estado: { ensayos: [{ r, a, b }] o [{ a, b }], concluye }. params: { meta: 'limite' | 'exceso' | 'masa' | 'armar',
// ini: { r, a, b }, frase, ops, va } y en 'armar' { gramos, sobra }. Va después de lab-kit.js.
const REACTOR = (() => {
  // Cada molécula: fórmula, coeficiente en la receta, gramos por mol y sus átomos dibujados [símbolo, x, y, radio].
  const mol = (f, n, M, at) => ({ f, n, M, at });
  // Un mismo átomo mide lo mismo en todas las moléculas: al reaccionar solo se reacomodan.
  const O2 = [['O', -4.5, 0, 5.5], ['O', 4.5, 0, 5.5]], H2 = [['H', -3.5, 0, 4], ['H', 3.5, 0, 4]];
  const RX = {
    no: { A: mol('NO', 2, 30, [['N', -4.5, 0, 6], ['O', 4.5, 0, 5.5]]), B: mol('O₂', 1, 32, O2),
      P: mol('NO₂', 2, 46, [['O', -7, 4, 5.5], ['O', 7, 4, 5.5], ['N', 0, -3, 6]]) },
    hcl: { A: mol('H₂', 1, 2, H2), B: mol('Cl₂', 1, 71, [['Cl', -5.5, 0, 7.5], ['Cl', 5.5, 0, 7.5]]),
      P: mol('HCl', 2, 36.5, [['Cl', -3, 0, 7.5], ['H', 7, 0, 4]]) },
    met: { A: mol('CO', 1, 28, [['C', -4.5, 0, 6], ['O', 4.5, 0, 5.5]]), B: mol('H₂', 2, 2, H2),
      P: mol('CH₃OH', 1, 32, [['H', -5, -8, 4], ['H', -11.5, 2.5, 4], ['H', -4, 8, 4], ['C', -4, 0, 6], ['O', 5.5, 0, 5.5], ['H', 11, -6, 4]]) },
    so3: { A: { ...mol('SO₂', 2, 64, [['O', -8, 5, 5.5], ['O', 8, 5, 5.5], ['S', 0, -2, 7]]), nombre: 'dióxido de azufre' },
      B: { ...mol('O₂', 1, 32, O2), nombre: 'oxígeno' },
      P: { ...mol('SO₃', 2, 80, [['O', 0, -9, 5.5], ['O', -8, 5, 5.5], ['O', 8, 5, 5.5], ['S', 0, 0, 7]]), nombre: 'trióxido de azufre' } },
  };
  // Moles de cada reactivo: desde lo que pide la receta (así cada ensayo es una reacción) hasta 10. El de coeficiente 2 va
  // de 2 en 2, para que nunca quede media receta.
  const MAX = 10;

  // Cuántas veces se completa la receta, cuánto producto sale y cuánto sobra de cada reactivo (en moles).
  function reacciona({ r, a, b }) {
    const { A, B, P } = RX[r], veces = Math.min(Math.floor(a / A.n), Math.floor(b / B.n));
    return { veces, p: veces * P.n, sa: a - veces * A.n, sb: b - veces * B.n };
  }
  function masa(e) {
    const { A, B, P } = RX[e.r], s = reacciona(e);
    return { antes: e.a * A.M + e.b * B.M, producto: s.p * P.M, sobra: s.sa * A.M + s.sb * B.M };
  }
  const queSobra = (e, unidad = '') => {
    const { A, B } = RX[e.r], { sa, sb } = reacciona(e), n = sa || sb;
    return n ? `sobra${n > 1 ? 'n' : ''} ${n}${unidad} de ${sa ? A.f : B.f}` : 'no sobra nada';
  };

  // Qué ensayos sostienen la conclusión de cada misión. Devuelve sus posiciones, o null.
  function grupo(ensayos, p) {
    const lista = ensayos.map((e, i) => ({ e, i, s: reacciona({ r: p.ini.r, ...e }) }));
    const clave = o => `${o.e.a}|${o.e.b}`, ordena = os => os.map(o => o.i).sort((x, y) => x - y);
    if (p.meta === 'exceso') {   // el mismo H₂ y tres cantidades de Cl₂, las tres sobrando
      const van = lista.filter(o => o.e.a && o.s.sb), g = LAB.justa(van.map(o => o.e), 'b', ['a', 'b']);
      return g && g.map(k => van[k].i);
    }
    if (p.meta === 'limite') {   // una donde sobra el primero y otra donde sobra el segundo habiendo puesto menos de él
      const van = lista.filter(o => o.e.a && o.e.b);
      const x = van.findLast(o => o.s.sa), y = van.findLast(o => o.s.sb && o.e.b < o.e.a);
      const z = x && y && van.findLast(o => clave(o) !== clave(x) && clave(o) !== clave(y));
      return z ? ordena([x, y, z]) : null;
    }
    const van = [...new Map(lista.filter(o => o.s.veces).map(o => [clave(o), o])).values()];   // 'masa': tres que reaccionen
    const x = van.findLast(o => o.s.sa || o.s.sb), otras = van.filter(o => o !== x).slice(-2);
    return x && otras.length === 2 ? ordena([x, ...otras]) : null;
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => {
    const x = { r: p.ini.r, ...e }, s = reacciona(x);
    return s.p * RX[x.r].P.M === p.gramos && s.sb === p.sobra;
  };
  function buena(p) {
    const { A, B, P } = RX[p.ini.r], veces = p.gramos / (P.M * P.n);
    return { a: veces * A.n, b: veces * B.n + p.sobra };
  }
  function solucion(p) {
    if (!p.ops) return { ensayos: [buena(p)], concluye: null };
    const ensayos = {
      limite: [[4, 1], [6, 5], [8, 8]], exceso: [[4, 6], [4, 8], [4, 10]], masa: [[3, 8], [2, 4], [5, 6]],
    }[p.meta].map(([a, b]) => ({ r: p.ini.r, a, b }));
    return { ensayos, concluye: p.va };
  }
  function texto(p) {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const { A, B, P } = RX[p.ini.r], { a, b } = buena(p);   // con nombres: una fórmula suelta volvería TeX toda la frase
    return `Hay que poner ${a} mol de ${A.nombre} y ${b} de ${B.nombre}: salen ${p.gramos} gramos de ${P.nombre} y sobran ${p.sobra} mol de ${B.nombre}.`;
  }

  // Qué sale de lo que se marcó.
  function fallo(ensayos, p) {
    const { a, b } = ensayos[ensayos.length - 1], x = { r: p.ini.r, a, b }, { A, B, P } = RX[x.r], s = reacciona(x);
    const con = `Con ${a} mol de ${A.f} y ${b} de ${B.f}`;
    const que = s.p ? `${con} salen ${s.p * P.M} g de ${P.f} y ${queSobra(x, ' mol')}.` : `${con} no sale ${P.f}: no alcanza para la receta ni una vez.`;
    return `${que} Mira la preparación que sí cumple.`;
  }

  // Qué decir cuando la prueba sirve: solo la misión del que sobra cambia una sola cosa.
  const acierto = p => ({
    exceso: 'Tus ensayos marcados cambian solo el Cl₂ y sostienen la conclusión.',
    limite: 'Tus ensayos marcados sostienen la conclusión: se agotó el que alcanzaba para menos, no el que tenía menos moles.',
    masa: 'Tus ensayos marcados sostienen la conclusión: la masa de antes y la de después coinciden en todos.',
  })[p.meta];

  const columnas = p => {
    const { A, B, P } = RX[p.ini.r], enMol = f => `${f}<small>mol</small>`;
    if (p.meta === 'masa') return ['antes', 'producto', 'sobra', 'después'];
    if (p.meta === 'armar') return [enMol(A.f), enMol(B.f)];
    return [enMol(A.f), enMol(B.f), enMol(P.f), 'sobra'];
  };
  const celdas = (ensayos, i, p) => {
    const e = { r: p.ini.r, ...ensayos[i] }, { A, B } = RX[e.r], s = reacciona(e);
    if (p.meta === 'armar') return [`<b>${e.a}</b>`, `<b>${e.b}</b>`];
    if (p.meta === 'masa') { const m = masa(e); return [`<b>${m.antes} g</b>`, `${m.producto} g`, `${m.sobra} g`, `<b>${m.producto + m.sobra} g</b>`]; }
    return [`${e.a}`, `${e.b}`, `<b>${s.p}</b>`, s.sa ? `${s.sa} ${A.f}` : s.sb ? `${s.sb} ${B.f}` : 'nada'];
  };
  // Solo la misión del que sobra tiene gráfica: el producto contra el Cl₂, con el H₂ de la prueba (o el del último ensayo).
  function grafica(ensayos, p) {
    if (p.meta !== 'exceso') return null;
    const g = grupo(ensayos, p), ref = ensayos[g ? g[0] : ensayos.length - 1];
    const puntos = ensayos.map((e, i) => ({ e, i })).filter(({ e }) => e.a === ref.a)
      .map(({ e, i }) => ({ x: e.b, y: reacciona(e).p, t: `${reacciona(e).p}`, i }));
    return { xs: [0, 2, 4, 6, 8, 10].map(v => [v, v === 10 ? '10 Cl₂' : `${v}`]), ymax: 20, puntos,
      et: ref ? `HCl que sale (mol) · con ${ref.a} mol de H₂` : 'HCl que sale (mol) según el Cl₂' };
  }

  // El aparato: el reactor, un deslizador de moles por reactivo y el botón que los hace reaccionar.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 372, X0 = 108, X1 = 232, DUR = 1200;
    const MARCA = p.meta === 'armar', MASA = p.meta === 'masa';
    const { A, B, P } = RX[p.ini.r], de = { a: A, b: B };
    let act = { ...p.ini }, fase = 'antes', k = 0, marcha = null, marcado = null;
    const aqui = () => ({ r: p.ini.r, a: act.a, b: act.b });
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Reactor y moles de cada reactivo"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    const XN = (c, v) => X0 + (v - de[c].n) / (MAX - de[c].n) * (X1 - X0);   // el riel va de lo que pide la receta a 10
    const boton = (cls, x, y, signo, rot) => `<g class="${cls}" role="button" tabindex="0" aria-label="${rot}"><rect class="lab-toque" x="${x - 26}" y="${y - 23}" width="52" height="46"/>
      <rect class="lab-paso" x="${x - 22}" y="${y - 17}" width="44" height="34" rx="17"/><text class="lab-paso-t" x="${x}" y="${y + 7}">${signo}</text></g>`;
    const fila = (c, y) => {
      const m = de[c], marcas = Array.from({ length: MAX / m.n }, (_, i) => XN(c, (i + 1) * m.n))
        .map(x => `<line class="lab-regla" x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}"/>`).join('');
      return `<text class="lab-form" x="6" y="${y + 5}">${m.f}</text>${boton(`lab-menos-${c}`, 72, y, '−', `Quitar moles de ${m.f}`)}
        <g class="lab-n-${c} lab-asa" role="slider" tabindex="0" aria-label="Moles de ${m.f}" aria-valuemin="${m.n}" aria-valuemax="${MAX}">
          <rect class="lab-toque" x="96" y="${y - 22}" width="148" height="44"/><line class="lab-eje-l" x1="${X0}" y1="${y}" x2="${X1}" y2="${y}"/>${marcas}
          <circle class="lab-k-${c} lab-nudo lab-nudo-${c}" cy="${y}" r="10"/></g>
        ${boton(`lab-mas-${c}`, 268, y, '+', `Poner moles de ${m.f}`)}<text class="lab-cuanto lab-v-${c}" x="334" y="${y + 5}"></text>`;
    };
    const receta = m => `${m.n > 1 ? `${m.n} ` : ''}${m.f}`;
    svg.innerHTML = `<text class="lab-que" x="170" y="17">${receta(A)} + ${receta(B)} → ${receta(P)}</text>
      <rect class="lab-reactor" x="8" y="26" width="324" height="152" rx="14"/><g class="lab-titulos"></g><g class="lab-moles"></g>
      <text class="lab-res-t" x="170" y="196"></text><text class="lab-masa-t" x="170" y="217"></text>
      ${fila('a', 250)}${fila('b', 296)}
      <g class="lab-medir" role="button" tabindex="0" aria-label="Hacer reaccionar"><rect class="lab-toque" x="96" y="322" width="148" height="46"/>
        <rect class="lab-boton" x="108" y="328" width="124" height="34" rx="17"/><text class="lab-boton-t" x="170" y="350"></text></g>`;
    const q = s => svg.querySelector(s);
    const pone = (el, o) => { for (const [c, v] of Object.entries(o)) el.setAttribute(c, v); };

    // Sitios: los reactivos en dos mitades; los productos arriba y lo que sobra abajo.
    const antes = (c, i) => [(c === 'a' ? 28 : 192) + (i % 5) * 30, 76 + Math.floor(i / 5) * 40];
    const salida = i => [26 + (i % 10) * 32, 68 + Math.floor(i / 10) * 34];
    const resto = i => [26 + i * 32, 156];
    const dibujo = (m, [x, y], escala = 1, opaco = 1) => `<g class="lab-mol" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${escala.toFixed(2)})" opacity="${opaco.toFixed(2)}">${
      m.at.map(([s, dx, dy, r]) => `<circle class="lab-at ${s}" cx="${dx}" cy="${dy}" r="${r}"/>`).join('')}</g>`;
    const entre = (u, [x, y], [x2, y2]) => [x + (x2 - x) * u, y + (y2 - y) * u];
    const varios = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    function moleculas(s) {
      if (fase === 'antes') return `<line class="lab-div" x1="170" y1="56" x2="170" y2="166"/>${['a', 'b'].map(c => varios(act[c], i => dibujo(de[c], antes(c, i)))).join('')}`;
      const u = fase === 'despues' ? 1 : k, centro = [170, 100];
      // Primera mitad: lo que se gasta se junta en el centro. Segunda: de ahí salen los productos. Lo que sobra baja.
      const gasta = Math.min(1, u * 2), sale = Math.max(0, u * 2 - 1);
      return ['a', 'b'].map(c => {
        const sobra = c === 'a' ? s.sa : s.sb, usa = act[c] - sobra;
        return (gasta < 1 ? varios(usa, i => dibujo(de[c], entre(gasta, antes(c, i), centro), 1 - 0.6 * gasta, 1 - gasta)) : '')
          + varios(sobra, i => dibujo(de[c], entre(u, antes(c, usa + i), resto(i))));
      }).join('') + (sale > 0 ? varios(s.p, i => dibujo(P, entre(sale, centro, salida(i)), 0.4 + 0.6 * sale, sale)) : '');
    }
    function dibuja() {
      const e = aqui(), s = reacciona(e), fin = fase === 'despues';
      q('.lab-titulos').innerHTML = fase === 'antes'
        ? `<text class="lab-lb" x="88" y="46">${act.a} mol de ${A.f}</text><text class="lab-lb" x="252" y="46">${act.b} mol de ${B.f}</text>`
        : fin ? `<text class="lab-lb" x="170" y="44">${s.p ? 'producto' : 'sin producto'}</text><text class="lab-lb" x="170" y="132">${s.sa || s.sb ? 'sobra' : 'no sobra nada'}</text>` : '';
      q('.lab-moles').innerHTML = moleculas(s);
      q('.lab-res-t').textContent = fin ? `${s.p ? `salen ${s.p} mol de ${P.f}` : `no sale ${P.f}`} · ${queSobra(e)}` : '';
      const m = masa(e);
      q('.lab-masa-t').textContent = !MASA ? '' : fin ? `dentro: ${m.producto} g + ${m.sobra} g = ${m.antes} g` : `dentro: ${m.antes} g`;
      for (const c of ['a', 'b']) {
        pone(q(`.lab-n-${c}`), { 'aria-valuenow': act[c], 'aria-valuetext': `${act[c]} mol de ${de[c].f}` });
        pone(q(`.lab-k-${c}`), { cx: XN(c, act[c]) });
        q(`.lab-v-${c}`).textContent = `${act[c]}`;
      }
      q('.lab-boton-t').textContent = MARCA ? 'Marcar' : fin ? 'Volver' : 'Reaccionar';
      pone(q('.lab-medir'), { 'data-fase': fase, 'aria-label': MARCA ? 'Marcar esos moles como respuesta' : fin ? 'Volver a los reactivos' : 'Hacer reaccionar' });
    }
    const quieto = () => typeof requestAnimationFrame !== 'function' || (typeof xpStill === 'function' && xpStill());
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function llegaYa() { const fin = marcha?.fin; detiene(); fin?.(); }
    // La reacción; `fin` corre cuando termina (o de una vez, sin animación).
    function corre(fin) {
      detiene(); fase = 'reaccionando'; k = 0;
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
    const para = () => { fase = 'despues'; dibuja(); };
    function marca() {
      marcado = { a: act.a, b: act.b };
      const ensayos = anota({ ...marcado });
      XS.tick(ensayos.length);
      nota(`Marcado: ${act.a} mol de ${A.f} y ${act.b} de ${B.f}. Cuando estés seguro, toca «Comprobar».`);
    }
    // El botón: hacer reaccionar, terminar ya, volver a los reactivos o marcar.
    function lanza() {
      if (ui.locked) return;
      if (marcha) return llegaYa();
      if (MARCA) return marca();
      if (fase === 'despues') { fase = 'antes'; XS.tick(1); return dibuja(); }
      const e = aqui();
      corre(() => {
        para();
        const ensayos = anota(e);
        XS.tick(ensayos.length);
        const s = reacciona(e);
        nota(`Anotado: con ${e.a} mol de ${A.f} y ${e.b} de ${B.f} ${s.p ? `salen ${s.p} de ${P.f}` : `no sale ${P.f}`} y ${queSobra(e)}.`);
      });
    }
    ui.limpia(detiene);
    function cambia(o) {
      if (ui.locked || Object.entries(o).every(([c, v]) => act[c] === v)) return false;
      if (marcha) nota('Cambiaste algo antes de que terminara: ese ensayo no se anotó.');
      detiene(); fase = 'antes';
      act = { ...act, ...o }; dibuja();
      return true;
    }
    const ponN = (c, v) => {   // la cantidad permitida más cercana
      const n = Math.max(de[c].n, Math.min(MAX, Math.round(v / de[c].n) * de[c].n));
      if (cambia({ [c]: n })) XS.tick(n);
    };
    // Un botón del dibujo actúa al soltar un toque quieto: apoyar el dedo para desplazar la página no hace nada.
    const quietoY = (sel, haz) => ({ sel, suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) haz(); },
      tecla: t => { if (t !== 'Enter' && t !== ' ') return false; haz(); return true; } });
    const deX = (c, x) => de[c].n + (x - X0) / (X1 - X0) * (MAX - de[c].n);
    const deslizador = c => {
      let habia = 0;
      return { sel: `.lab-n-${c}`, arrastra: true,
        abajo: () => { habia = act[c]; return true; },
        mueve: ([x]) => ponN(c, deX(c, x)),
        suelta: ([x], _, cancelado) => ponN(c, cancelado ? habia : deX(c, x)),
        tecla: t => {
          const v = { ArrowUp: act[c] + de[c].n, ArrowRight: act[c] + de[c].n, ArrowDown: act[c] - de[c].n, ArrowLeft: act[c] - de[c].n, Home: de[c].n, End: MAX }[t];
          if (v != null) ponN(c, v);
          return v != null;
        } };
    };
    LAB.asas(svg, ui, W, H, [
      ...['a', 'b'].flatMap(c => [deslizador(c), quietoY(`.lab-menos-${c}`, () => ponN(c, act[c] - de[c].n)), quietoY(`.lab-mas-${c}`, () => ponN(c, act[c] + de[c].n))]),
      quietoY('.lab-medir', lanza),
    ]);
    dibuja();

    // La reacción de un ensayo, sin anotarla.
    function muestra(e) { detiene(); act = { ...act, a: e.a, b: e.b }; corre(para); }
    return {
      pon(ensayos, i) { muestra(ensayos[i]); },
      limpia() { detiene(); fase = 'antes'; marcado = null; dibuja(); },
      cierra() {
        if (MARCA && marcado) muestra(marcado);   // al comprobar, reacciona lo que se marcó
        else { detiene(); fase = 'antes'; dibuja(); }
        svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
      },
    };
  }

  return { RX, MAX, reacciona, masa, grupo, justa, cumple, solucion, texto, fallo, acierto, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-reactivo', {
  justa: REACTOR.grupo,
  cumple: REACTOR.cumple,
  solucion: REACTOR.solucion,
  texto: REACTOR.texto,
  columnas: REACTOR.columnas,
  celdas: REACTOR.celdas,
  grafica: REACTOR.grafica,
  injusta: p => ({
    limite: 'En tu cuaderno faltan tres reacciones distintas, con una en que sobre NO y otra en que sobre O₂ habiendo puesto menos O₂ que NO. Mira unas que sí sirven.',
    exceso: 'En tu cuaderno no hay tres cantidades de Cl₂ con el mismo H₂ y en las que sobre Cl₂. Mira unas que sí sirven.',
    masa: 'En tu cuaderno faltan tres reacciones distintas, con sobrante en alguna. Mira unas que sí sirven.',
  })[p.meta],
  bien: () => 'Primero la receta en moles: de ahí sale cuánto producto se forma y cuánto sobra.',
  fallo: REACTOR.fallo,
  acierto: REACTOR.acierto,
  aparato: REACTOR.aparato,
});
