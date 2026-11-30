// Laboratorio «Doble recta numérica» (spec 2026-11-30-laboratorios-virtuales-design): dos rectas alineadas, arriba la
// cantidad y abajo lo que le corresponde. Abajo solo está escrito el dato que se conoce; se arrastra el marcador de arriba
// y al tocar «Medir» sale lo de abajo y se anota. En las misiones de armar el botón dice «Marcar» y el valor sale al
// comprobar: si saliera antes, bastaría con probar posiciones. Las misiones piden concluir sobre el doble y sobre cuál tienda vende más
// barato cada kilo, o dejar el marcador en una cantidad que se pide.
// Estado: { ensayos: [{ t: 'A' | 'B' | 'bus', q }], concluye }. params: { meta: 'doble' | 'tiendas' | 'compra' | 'bus',
// usa: ['q', 't'], ini, frase, ops, va }, en las de armar { pide }. Va después de lab-kit.js.
const DOBLE = (() => {
  // par: el dato conocido [arriba, abajo]; de arriba van de 0 a max, de paso en paso.
  const COSAS = {
    A: { nombre: 'Tienda A', par: [4, 14], paso: 1, max: 12, uq: 'kg', uv: 'mil', titulo: 'Tienda A: 4 kg por 14 mil' },
    B: { nombre: 'Tienda B', par: [5, 16], paso: 1, max: 12, uq: 'kg', uv: 'mil', titulo: 'Tienda B: 5 kg por 16 mil' },
    bus: { nombre: 'Bus', par: [2.5, 120], paso: 0.5, max: 6, uq: 'h', uv: 'km', titulo: 'Bus: 120 km en 2.5 horas' },
  };
  const r2 = v => Math.round(v * 100) / 100;
  const valor = (t, q) => r2(COSAS[t].par[1] * q / COSAS[t].par[0]);
  const pasos = t => Array.from({ length: Math.round(COSAS[t].max / COSAS[t].paso) + 1 }, (_, i) => i * COSAS[t].paso);

  // 'doble': tres cantidades de una misma tienda, una el doble de otra. 'tiendas': dos cantidades medidas en las dos.
  function grupo(ensayos, p) {
    if (p.meta === 'tiendas') {
      const por = new Map();   // cantidad → { A: puesto, B: puesto }
      ensayos.forEach((e, i) => { if (e.q > 0) por.set(e.q, { ...por.get(e.q), [e.t]: i }); });
      const dos = [...por.values()].filter(v => v.A != null && v.B != null);
      return dos.length >= 2 ? dos.flatMap(v => [v.A, v.B]).sort((a, b) => a - b) : null;
    }
    const datos = ensayos.map((e, i) => ({ q: e.q, t: e.q > 0 ? e.t : `x${i}` }));   // el cero no cuenta
    return LAB.justa(datos, 'q', ['q', 't'], vals => vals.some(v => vals.includes(2 * v)));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.t === p.ini.t && valor(e.t, e.q) === p.pide;
  function solucion(p) {
    const { t } = p.ini, m = (q, cual = t) => ({ t: cual, q });
    if (p.meta === 'doble') return { ensayos: [m(2), m(4), m(8)], concluye: p.va };
    if (p.meta === 'tiendas') return { ensayos: [m(6, 'A'), m(6, 'B'), m(12, 'A'), m(12, 'B')], concluye: p.va };
    return { ensayos: [m(pasos(t).find(q => valor(t, q) === p.pide))], concluye: null };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const { t, q } = solucion(p).ensayos[0];
    return t === 'bus' ? `El bus recorre ${p.pide} km en ${q} horas: va a ${valor(t, 1)} km por hora.`
      : `Con ${p.pide} mil se compran ${q} kg en la tienda ${t}: cada kilo vale ${valor(t, 1)} mil.`;
  };
  // Qué le faltó al último ensayo de una misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.t === 'bus' ? `En ${e.q} ${e.q === 1 ? 'hora' : 'horas'} el bus recorre ${valor(e.t, e.q)} km y se pedían ${p.pide} km.`
      : `Con ${e.q} kg se pagan ${valor(e.t, e.q)} mil y se pedían ${p.pide} mil.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => (p.meta === 'tiendas' ? ['tienda', 'kilos', 'total'] : p.meta === 'bus' ? ['horas', 'distancia'] : ['kilos', 'total']);
  // En las misiones de armar el valor se guarda hasta que se comprueba.
  const celdas = (ensayos, i, p, fin) => {
    const { t, q } = ensayos[i], c = COSAS[t];
    return [...(p.meta === 'tiendas' ? [t] : []), `${q} ${c.uq}`, !p.ops && !fin ? '<b>¿?</b>' : `<b>${valor(t, q)} ${c.uv}</b>`];
  };
  const grafica = () => null;   // las dos rectas ya son la gráfica

  // El dibujo (ancho 340).
  const W = 340, H = 214, Y1 = 62, Y2 = 126, X0 = 24, LARGO = 292;
  const X = (t, q) => X0 + q / COSAS[t].max * LARGO;
  const dentro = x => Math.max(30, Math.min(W - 30, x));

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k), arma = !p.ops, boton = arma ? 'Marcar' : 'Medir';
    let act = { ...p.ini }, medido = false, hechos = [];
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Dos rectas numéricas alineadas"></svg>
      ${usa('t') ? `<div class="lab-lugares lab-tiendas">${['A', 'B'].map(t => `<button type="button" class="xp-chip" data-t="${t}" aria-pressed="false"><b>${COSAS[t].nombre}</b><small>${COSAS[t].titulo.split(': ')[1]}</small></button>`).join('')}</div>` : ''}`;
    const svg = mesa.querySelector('.lab-svg'), fichas = mesa.querySelector('.lab-tiendas');
    svg.innerHTML = `<text class="lab-dtitulo" x="170" y="16"></text>
      <line class="lab-eje-l" x1="${X0 - 10}" y1="${Y1}" x2="${X0 + LARGO + 10}" y2="${Y1}"/><line class="lab-eje-l" x1="${X0 - 10}" y1="${Y2}" x2="${X0 + LARGO + 10}" y2="${Y2}"/>
      <line class="lab-dconocido" y1="${Y1}" y2="${Y2}"/><line class="lab-dhilo" y1="${Y1}" y2="${Y2}"/><g class="lab-dmarcas"></g><circle class="lab-dpunto-c" r="4" cy="${Y2}"/>
      <text class="lab-dconocido-v" y="${Y2 + 22}"></text>
      <g class="lab-dantes"></g><circle class="lab-dpunto" r="6" cy="${Y2}"/><text class="lab-dv" y="${Y2 + 42}"></text>
      <g class="lab-dq lab-asa" role="slider" tabindex="0" aria-label="Cantidad en la recta de arriba" aria-valuemin="0"><rect class="lab-toque" x="-22" y="-24" width="44" height="46"/><circle class="lab-nudo lab-nudo-a" r="11"/></g>
      <text class="lab-dq-t" y="${Y1 - 20}"></text>
      <g class="lab-medir" role="button" tabindex="0" aria-label="${arma ? 'Marcar esa cantidad como respuesta' : 'Medir lo que corresponde a esa cantidad'}"><rect class="lab-toque" x="96" y="170" width="148" height="44"/>
        <rect class="lab-boton" x="114" y="176" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="198">${boton}</text></g>`;
    const q = s => svg.querySelector(s);
    const asa = q('.lab-dq');
    const pone = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };

    function dibuja() {
      const c = COSAS[act.t], xc = X(act.t, c.par[0]), x = X(act.t, act.q), v = valor(act.t, act.q);
      q('.lab-dtitulo').textContent = c.titulo;
      // Arriba, todos los números (de media en media solo se escriben los enteros); abajo, solo el cero y el dato conocido.
      q('.lab-dmarcas').innerHTML = pasos(act.t).map(n => `<line class="lab-regla" x1="${X(act.t, n)}" y1="${Y1 - 4}" x2="${X(act.t, n)}" y2="${Y1 + 4}"/>${Number.isInteger(n) ? `<text class="lab-lb" x="${X(act.t, n)}" y="${Y1 + 28}">${n}</text>` : ''}`).join('')
        + `<line class="lab-regla" x1="${X0}" y1="${Y2 - 4}" x2="${X0}" y2="${Y2 + 4}"/><text class="lab-lb" x="${X0}" y="${Y2 + 22}">0</text>`;
      pone(q('.lab-dconocido'), { x1: xc, x2: xc }); pone(q('.lab-dpunto-c'), { cx: xc });
      const conocido = q('.lab-dconocido-v'); pone(conocido, { x: dentro(xc), y: Y2 + 22 }); conocido.textContent = `${c.par[1]} ${c.uv}`;
      pone(asa, { transform: `translate(${x} ${Y1})`, 'aria-valuenow': act.q, 'aria-valuemax': c.max, 'aria-valuetext': `${act.q} ${c.uq}` });
      const arriba = q('.lab-dq-t'); pone(arriba, { x: dentro(x), y: Y1 - 20 }); arriba.textContent = `${act.q} ${c.uq}`;
      pone(q('.lab-dhilo'), { x1: x, x2: x, opacity: medido ? 1 : 0 }); pone(q('.lab-dpunto'), { cx: x, opacity: medido ? 1 : 0 });
      const abajo = q('.lab-dv'); pone(abajo, { x: dentro(x), y: Y2 + 42 }); abajo.textContent = !medido ? '' : arma && !ui.locked ? '¿?' : `${v} ${c.uv}`;
      // Lo medido antes en esta misma recta queda marcado arriba y abajo: así se ve cómo crecen juntas.
      const antes = [...new Set(hechos.filter(e => e.t === act.t && !(medido && e.q === act.q)).map(e => e.q))];
      q('.lab-dantes').innerHTML = antes.map(n => `<circle class="lab-dantes-p" cx="${X(act.t, n)}" cy="${Y1}" r="4"/><circle class="lab-dantes-p" cx="${X(act.t, n)}" cy="${Y2}" r="4"/>`).join('');
      fichas?.querySelectorAll('button').forEach(b => { const on = b.dataset.t === act.t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked; });
    }
    // Todo cambio hace un ensayo nuevo (lo anotado no se toca) y esconde lo de abajo.
    function pon(cambio) {
      if (ui.locked || Object.entries(cambio).every(([k, v]) => act[k] === v)) return;
      act = { ...act, ...cambio }; medido = false; dibuja(); XS.tick(2);
    }
    function mide() {
      if (ui.locked) return;
      const c = COSAS[act.t];
      medido = true;
      hechos = anota({ ...act });
      dibuja(); XS.tick(hechos.length);
      nota(arma ? `Marcado: ${act.q} ${c.uq}. Cuando estés seguro, toca «Comprobar».` : `Anotado: ${act.q} ${c.uq} y ${valor(act.t, act.q)} ${c.uv}.`);
    }
    const cerca = v => pasos(act.t).reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-dq.lab-asa', arrastra: true,
        mueve: ([x]) => pon({ q: cerca((x - X0) / LARGO * COSAS[act.t].max) }),
        tecla: k => {
          const l = pasos(act.t), i = l.indexOf(act.q), j = { ArrowUp: i + 1, ArrowRight: i + 1, ArrowDown: i - 1, ArrowLeft: i - 1, Home: 0, End: l.length - 1 }[k];
          if (j != null) pon({ q: l[Math.max(0, Math.min(l.length - 1, j))] });
          return j != null;
        } },
      // Mide al soltar un toque quieto: apoyar el dedo para desplazar la página no mide.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) mide(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; mide(); return true; } },
    ]);
    if (fichas) fichas.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked) pon({ t: b.dataset.t }); };
    dibuja();

    return {
      pon(ensayos, i) { hechos = ensayos; act = { ...ensayos[i] }; medido = true; dibuja(); },
      limpia() { hechos = []; medido = false; dibuja(); },
      cierra() {
        dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        fichas?.querySelectorAll('button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { COSAS, valor, pasos, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-doble', {
  justa: DOBLE.grupo,
  cumple: DOBLE.cumple,
  solucion: DOBLE.solucion,
  texto: DOBLE.texto,
  columnas: DOBLE.columnas,
  celdas: DOBLE.celdas,
  grafica: DOBLE.grafica,
  injusta: p => ({
    doble: 'En tu cuaderno no hay tres cantidades distintas, mayores que cero, con una el doble de otra. Mira unas que sirven.',
    tiendas: 'En tu cuaderno no hay dos cantidades medidas en las dos tiendas (mayores que cero). Mira unas que sí comparan.',
  }[p.meta]),
  acierto: p => (p.meta === 'tiendas' ? 'Con los mismos kilos, tus ensayos comparan las dos tiendas y sostienen la conclusión.' : null),
  bien: p => (p.meta === 'bus' ? 'Justo ahí quedan alineadas esa distancia y esas horas.' : 'Justo ahí quedan alineados esos kilos y ese precio.'),
  fallo: DOBLE.fallo,
  aparato: DOBLE.aparato,
});
