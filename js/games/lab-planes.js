// Laboratorio «Rectas y planes» (spec 2026-11-30-laboratorios-virtuales-design): cada plan de alquiler es un cargo fijo más
// un valor por hora. Se arrastran dos puntos de la recta y el marcador de las horas, y «Cotizar» marca los costos y anota;
// lo cotizado antes queda punteado para comparar. Las misiones piden concluir sobre el cargo fijo, el valor por hora y el
// cruce de dos planes, o armar un plan que empate.
// Estado: { ensayos: [{ a: [fijo, porHora], b: [fijo, porHora] | null, x }], concluye }. params: { meta: 'fijo' | 'tasa' |
// 'cruce' | 'armar', usa: ['a' | 'b' | 'x'], ini, frase, ops, va }, en 'armar' { x }. Va después de lab-kit.js.
const TARIFAS = (() => {
  const FIJOS = [0, 4, 8, 12, 16, 20, 24];          // miles de pesos
  const TASAS = [0, 1, 2, 3, 4];                     // miles por hora
  const HORAS = Array.from({ length: 11 }, (_, i) => i);
  const MAXC = 70;

  const costo = (l, x) => l[0] + l[1] * x;
  const cruce = (a, b) => (a[0] - b[0]) / (b[1] - a[1]);
  const copia = e => ({ a: [...e.a], b: e.b && [...e.b], x: e.x });

  // 'fijo' y 'tasa': tres valores distintos de una sola cosa. 'cruce': una cotización antes del cruce, una en él y una después.
  function grupo(ensayos, p) {
    if (p.meta === 'cruce') {
      const xc = cruce(p.ini.a, p.ini.b), ultima = f => ensayos.reduce((k, e, i) => (f(e.x) ? i : k), -1);
      const pos = [ultima(x => x < xc), ultima(x => x === xc), ultima(x => x > xc)];
      return pos.includes(-1) ? null : pos.sort((a, b) => a - b);
    }
    // Con 0 horas el valor por hora no se nota: esas cotizaciones no sirven para compararlo.
    const datos = ensayos.map((e, i) => ({ f: e.a[0], r: e.a[1], x: p.meta === 'tasa' && !e.x ? `n${i}` : e.x }));
    return LAB.justa(datos, p.meta === 'fijo' ? 'f' : 'r', ['f', 'r', 'x']);
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => !!e.b && e.x === p.x && String(e.a) === String(p.ini.a) && e.b[0] < e.a[0] && costo(e.b, p.x) === costo(e.a, p.x);
  function solucion(p) {
    const con = o => ({ ...copia(p.ini), ...o });
    if (p.meta === 'armar') return { ensayos: [con({ b: [12, 2], x: p.x })], concluye: null };
    const [f, r] = p.ini.a;
    const ensayos = p.meta === 'fijo' ? [4, 12, 20].map(v => con({ a: [v, r] }))
      : p.meta === 'tasa' ? [1, 2, 3].map(v => con({ a: [f, v] }))
        : [cruce(p.ini.a, p.ini.b)].flatMap(x => [x - 3, x, x + 3]).map(x => con({ x }));
    return { ensayos, concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const { b } = solucion(p).ensayos[0];
    return `Por ejemplo, B con ${b[0]} fijos y ${b[1]} por hora cuesta ${costo(b, p.x)} con ${p.x} horas, igual que A.`;
  };
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.b[0] >= e.a[0] ? `El cargo fijo de tu plan B, ${e.b[0]}, no es menor que ${e.a[0]}.`
      : costo(e.b, p.x) !== costo(e.a, p.x) ? `Con ${p.x} horas tu plan B cuesta ${costo(e.b, p.x)} y el A cuesta ${costo(e.a, p.x)}.`
        : `Tu último ensayo se cotizó con ${e.x} horas: había que cotizarlo con ${p.x}.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => ({ cruce: ['horas', 'A', 'B', 'menor'], armar: ['plan B', 'horas', 'A', 'B'] }[p.meta] || ['fijo', 'por hora', 'horas', 'costo']);
  const celdas = (ensayos, i, p) => {
    const { a, b, x } = ensayos[i];
    if (p.meta === 'cruce') {
      const A = costo(a, x), B = costo(b, x);
      return [`${x}`, `${A}`, `${B}`, `<b>${A < B ? 'A' : B < A ? 'B' : 'igual'}</b>`];
    }
    if (p.meta === 'armar') return [`${b[0]} y ${b[1]}/h`, `${x}`, `${costo(a, x)}`, `<b>${costo(b, x)}</b>`];
    return [`${a[0]}`, `${a[1]}`, `${x}`, `<b>${costo(a, x)}</b>`];
  };
  const grafica = () => null;   // el plano del aparato ya es la gráfica

  // El plano (ancho 340): 0 a 10 horas y 0 a 70 miles.
  const W = 340, H = 332;
  const X = h => 40 + h * 28, Y = c => 240 - c * 3;

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k), planes = p.ini.b ? ['a', 'b'] : ['a'];
    let act = copia(p.ini), medido = false, hechos = [];
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Plano de costo según las horas"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    const rejilla = Array.from({ length: MAXC / 10 + 1 }, (_, i) => `<line class="lab-reja" x1="${X(0)}" y1="${Y(i * 10)}" x2="${X(10)}" y2="${Y(i * 10)}"/><text class="lab-lb" x="22" y="${Y(i * 10) + 5}">${i * 10}</text>`).join('')
      + HORAS.map(h => `<line class="lab-reja" x1="${X(h)}" y1="${Y(0)}" x2="${X(h)}" y2="${Y(0) + 5}"/><text class="lab-lb" x="${X(h)}" y="${Y(0) + 19}">${h}</text>`).join('');
    const asa = (l, cls, nombre, max) => (usa(l)
      ? `<g class="${cls}-${l} lab-asa" data-l="${l}" role="slider" tabindex="0" aria-label="${nombre} del plan ${l.toUpperCase()}" aria-valuemin="0" aria-valuemax="${max}"><circle class="lab-toque" r="18"/><circle class="lab-nudo lab-nudo-${l}" r="9"/></g>` : '');
    svg.innerHTML = `<text class="lab-unidad lab-izq" x="6" y="16">miles de pesos</text>${rejilla}
      <g class="lab-sombras"></g>
      ${planes.map(l => `<path class="lab-plan lab-plan-${l}"/><text class="lab-nombre lab-nombre-${l}" x="329"></text>`).join('')}
      <line class="lab-x-l" y1="${Y(MAXC)}" y2="${Y(0)}"/>
      ${planes.map(l => asa(l, 'lab-pf', 'Cargo fijo', FIJOS.at(-1)) + asa(l, 'lab-pt', 'Valor por hora', TASAS.at(-1))).join('')}
      ${planes.map(l => `<circle class="lab-marca-c lab-marca-${l}" r="5"/><text class="lab-costo lab-costo-${l}"></text>`).join('')}
      <g class="lab-x-k${usa('x') ? ' lab-asa' : ' fijo'}" ${usa('x') ? 'role="slider" tabindex="0" aria-label="Horas de alquiler" aria-valuemin="0" aria-valuemax="10"' : ''}>
        <rect class="lab-toque" x="-26" y="-14" width="52" height="30"/><rect class="lab-marca" x="-22" y="-11" width="44" height="22" rx="11"/><text class="lab-x-t" y="5"></text></g>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Cotizar con estas horas"><rect class="lab-toque" x="96" y="292" width="148" height="40"/>
        <rect class="lab-boton" x="114" y="296" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="318">Cotizar</text></g>`;
    const q = s => svg.querySelector(s);
    const recta = l => `M${X(0)} ${Y(l[0])} L${X(10)} ${Y(costo(l, 10))}`;
    const pone = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };

    function dibuja() {
      const fin = {};
      for (const l of planes) {
        const r = act[l];
        q(`.lab-plan-${l}`).setAttribute('d', recta(r));
        fin[l] = Y(costo(r, 10));
        const nombre = q(`.lab-nombre-${l}`);
        nombre.textContent = l.toUpperCase();
        // Si las dos rectas terminan juntas, las letras se separan.
        nombre.setAttribute('y', fin[l] + 5 + (l === 'b' && Math.abs(fin.b - fin.a) < 14 ? (fin.b <= fin.a ? -14 : 14) : 0));
        for (const [cls, h, v, texto] of [['lab-pf', 0, r[0], `${r[0]} mil`], ['lab-pt', 5, r[1], `${r[1]} mil por hora`]]) {
          if (!usa(l)) continue;
          const g = q(`.${cls}-${l}.lab-asa`);
          pone(g, { transform: `translate(${X(h)} ${Y(costo(r, h))})`, 'aria-valuenow': v, 'aria-valuetext': texto });
        }
      }
      pone(q('.lab-x-l'), { x1: X(act.x), x2: X(act.x) });
      const k = q(`.lab-x-k${usa('x') ? '.lab-asa' : ''}`);
      k.setAttribute('transform', `translate(${X(act.x)} 278)`); q('.lab-x-t').textContent = `${act.x} h`;
      if (usa('x')) { k.setAttribute('aria-valuenow', act.x); k.setAttribute('aria-valuetext', `${act.x} horas`); }
      const altos = planes.map(l => Y(costo(act[l], act.x)));
      planes.forEach((l, i) => {
        const punto = q(`.lab-marca-${l}`), rotulo = q(`.lab-costo-${l}`), c = costo(act[l], act.x);
        pone(punto, { cx: X(act.x), cy: Y(c), opacity: medido ? 1 : 0 });
        rotulo.textContent = medido ? `${l.toUpperCase()} ${c}` : '';
        // Las rectas suben hacia la derecha: el rótulo va arriba a la izquierda, donde no lo cruzan. De dos costos juntos,
        // el de abajo va abajo a la derecha. Pegado al borde izquierdo va a la derecha. Nunca baja hasta los números de
        // las horas ni, al final de la recta, hasta su letra.
        const junto = planes.length > 1 && Math.abs(altos[0] - altos[1]) < 18, baja = junto && (i === 1 ? altos[1] >= altos[0] : altos[0] > altos[1]);
        const orilla = act.x < 2, abajo = (junto ? baja : orilla) && Y(c) + 20 <= 248;
        const hacia = abajo || orilla ? 24 : -24;
        pone(rotulo, { x: Math.max(40, Math.min(act.x >= 9 ? 300 : 316, X(act.x) + hacia)), y: Y(c) + (abajo ? 20 : -9) });
      });
      // Las rectas cotizadas antes, punteadas (solo las del plan que se mueve).
      const vistas = new Set();
      for (const e of hechos) for (const l of planes) if (usa(l) && String(e[l]) !== String(act[l])) vistas.add(recta(e[l]));
      q('.lab-sombras').innerHTML = [...vistas].map(d => `<path class="lab-sombra" d="${d}"/>`).join('');
    }
    // Todo cambio hace un ensayo nuevo (lo anotado no se toca) y esconde los costos.
    function pon(cambia) {
      if (ui.locked) return;
      const e = copia(act);
      cambia(e);
      if (JSON.stringify(e) === JSON.stringify(act)) return;
      act = e; medido = false; dibuja(); XS.tick(2);
    }
    const cerca = (lista, v) => lista.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const enY = y => (Y(0) - y) / 3;
    const teclas = (k, lista, v) => {
      const i = lista.indexOf(v), j = { ArrowUp: i + 1, ArrowRight: i + 1, ArrowDown: i - 1, ArrowLeft: i - 1, Home: 0, End: lista.length - 1 }[k];
      return j == null ? null : lista[Math.max(0, Math.min(lista.length - 1, j))];
    };
    const punto = (cls, i, lista, deY) => planes.filter(usa).map(l => ({ sel: `.${cls}-${l}.lab-asa`, arrastra: true,
      mueve: ([, y]) => pon(e => { e[l][i] = cerca(lista, deY(y, e[l])); }),
      tecla: k => { const v = teclas(k, lista, act[l][i]); if (v != null) pon(e => { e[l][i] = v; }); return v != null; } }));
    function cotiza() {
      if (ui.locked) return;
      medido = true;
      hechos = anota(copia(act));
      dibuja(); XS.tick(hechos.length);
      nota(`Anotado: con ${act.x} horas, ${planes.map(l => `${planes.length > 1 ? `${l.toUpperCase()} cuesta ` : 'cuesta '}${costo(act[l], act.x)}`).join(' y ')} mil.`);
    }
    LAB.asas(svg, ui, W, H, [
      ...punto('lab-pf', 0, FIJOS, y => enY(y)),
      ...punto('lab-pt', 1, TASAS, (y, r) => (enY(y) - r[0]) / 5),
      ...(usa('x') ? [{ sel: '.lab-x-k.lab-asa', arrastra: true,
        mueve: ([x]) => pon(e => { e.x = cerca(HORAS, (x - X(0)) / 28); }),
        tecla: k => { const v = teclas(k, HORAS, act.x); if (v != null) pon(e => { e.x = v; }); return v != null; } }] : []),
      // Cotiza al soltar un toque quieto: apoyar el dedo para desplazar la página no cotiza.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) cotiza(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; cotiza(); return true; } },
    ]);
    dibuja();

    return {
      pon(ensayos, i) { hechos = ensayos; act = copia(ensayos[i]); medido = true; dibuja(); },
      limpia() { hechos = []; medido = false; dibuja(); },
      cierra() { dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { FIJOS, TASAS, HORAS, costo, cruce, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-planes', {
  justa: TARIFAS.grupo,
  cumple: TARIFAS.cumple,
  solucion: TARIFAS.solucion,
  texto: TARIFAS.texto,
  columnas: TARIFAS.columnas,
  celdas: TARIFAS.celdas,
  grafica: TARIFAS.grafica,
  injusta: p => ({
    fijo: 'En tu cuaderno no hay tres cargos fijos distintos con lo mismo por hora y las mismas horas. Mira una prueba justa.',
    tasa: 'En tu cuaderno no hay tres valores por hora con el mismo cargo fijo y las mismas horas, más de cero. Mira una prueba justa.',
    cruce: 'En tu cuaderno falta una cotización antes del cruce, justo en él o después. Mira unas que cubran las tres.',
  }[p.meta]),
  bien: () => 'Los dos planes se juntan justo en esas horas.',
  fallo: TARIFAS.fallo,
  aparato: TARIFAS.aparato,
});
