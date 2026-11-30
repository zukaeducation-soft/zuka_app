// Laboratorio «Muestras» (spec 2026-11-30-laboratorios-virtuales-design): ¿quiénes quieren un huerto en el colegio? Se
// escoge dónde preguntar y a cuántas personas y se toca «Encuestar»: se encienden las personas preguntadas y se anota el
// porcentaje que dice que sí. Las misiones piden concluir sobre el tamaño de la muestra y sobre el sesgo, o hacer la
// encuesta más confiable. Los resultados salen de listas fijas, para que lo calificado no dependa de la suerte.
// Estado: { ensayos: [{ m: 'todos' | 'club' | 'canchas', n, k }], concluye }. params: { meta: 'tamano' | 'sesgo' | 'grande'
// | 'mejor', usa: ['m', 'n'], ini: { m, n }, frase, ops, va }. Va después de lab-kit.js.
const ENCUESTA = (() => {
  const TAMANOS = [10, 25, 50];
  // zona: las personas (0 a 99) entre las que se pregunta. Arriba está el club de ciencias; abajo, las canchas.
  const SITIOS = {
    todos: { nombre: 'en todo el colegio', corto: 'sorteo', zona: [0, 100] },
    club: { nombre: 'en el club de ciencias', corto: 'club', zona: [0, 50] },
    canchas: { nombre: 'en las canchas', corto: 'canchas', zona: [50, 100] },
  };
  // Porcentaje que dice «sí» en la encuesta número k de cada tipo. En todo el colegio dice «sí» el 40 %. Toda encuesta del
  // club queda por encima de toda encuesta por sorteo: así ningún cuaderno contradice la conclusión.
  const LISTAS = {
    todos: { 10: [20, 50, 30, 50, 20, 40, 30, 50], 25: [32, 48, 40, 52, 36, 28, 44, 40], 50: [38, 42, 40, 44, 36, 40, 42, 38] },
    club: { 10: [70, 90, 60, 80, 70, 60, 80, 90], 25: [68, 76, 72, 80, 64, 72], 50: [72] },
    canchas: { 10: [10, 0, 20, 0, 10, 20], 25: [8, 4, 12, 8], 50: [8] },
  };
  const azar = (i, s) => { const x = Math.sin((i + 1) * 12.9898 + (s + 1) * 78.233) * 43758.5453; return x - Math.floor(x); };
  const barajados = (lista, s) => [...lista].sort((a, b) => azar(a, s) - azar(b, s));
  const rango = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  // 36 de los 50 de arriba dicen «sí» y 4 de los 50 de abajo.
  const quieren = new Set([...barajados(rango(0, 50), 1).slice(0, 36), ...barajados(rango(50, 100), 2).slice(0, 4)]);
  const gente = rango(0, 100).map(i => quieren.has(i));

  const pct = e => { const l = LISTAS[e.m][e.n]; return l[e.k % l.length]; };
  // Las personas preguntadas: de su zona, y con tantos «sí» como dice el resultado.
  function personas(e) {
    const zona = rango(...SITIOS[e.m].zona), si = Math.round(pct(e) * e.n / 100), semilla = 10 + e.k + e.n;
    return [...barajados(zona.filter(i => gente[i]), semilla).slice(0, si), ...barajados(zona.filter(i => !gente[i]), semilla).slice(0, e.n - si)].sort((a, b) => a - b);
  }

  // Los últimos `cuantos` puestos de un tipo de encuesta, o null si no hay tantos.
  const ultimas = (ensayos, m, n, cuantos) => {
    const pos = ensayos.flatMap((e, i) => (e.m === m && e.n === n ? [i] : []));
    return pos.length >= cuantos ? pos.slice(-cuantos) : null;
  };
  const juntas = (...partes) => (partes.every(Boolean) ? partes.flat().sort((a, b) => a - b) : null);
  function grupo(ensayos, p) {
    if (p.meta === 'tamano') return juntas(ultimas(ensayos, 'todos', 10, 3), ultimas(ensayos, 'todos', 50, 3));
    if (p.meta === 'grande') return juntas(ultimas(ensayos, 'club', 10, 1), ultimas(ensayos, 'club', 50, 1), ultimas(ensayos, 'todos', 50, 1));
    for (const n of TAMANOS) {
      const g = juntas(ultimas(ensayos, 'todos', n, 2), ultimas(ensayos, 'club', n, 2));
      if (g) return g;
    }
    return null;
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = e => e.m === 'todos' && e.n === 50;
  function solucion(p) {
    const s = (m, n, k = 0) => ({ m, n, k });
    const ensayos = {
      tamano: [s('todos', 10, 0), s('todos', 10, 1), s('todos', 10, 2), s('todos', 50, 0), s('todos', 50, 1), s('todos', 50, 2)],
      sesgo: [s('todos', 25, 0), s('todos', 25, 1), s('club', 25, 0), s('club', 25, 1)],
      grande: [s('club', 10), s('club', 50), s('todos', 50)],
      mejor: [s('todos', 50)],
    }[p.meta];
    return { ensayos, concluye: p.ops ? p.va : null };
  }
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.` : 'La encuesta más confiable es un sorteo en todo el colegio con 50 personas.');
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos) {
    const e = ensayos[ensayos.length - 1];
    const que = e.m !== 'todos' ? `Tu último ensayo preguntó solo ${SITIOS[e.m].nombre}: esa muestra no se parece a todo el colegio.`
      : `Tu último ensayo sorteó ${e.n} personas: sirve, pero con tan pocas el resultado varía mucho.`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = () => ['dónde', 'personas', 'dicen sí'];
  const celdas = (ensayos, i) => { const e = ensayos[i]; return [SITIOS[e.m].corto, `${e.n}`, `<b>${pct(e)} %</b>`]; };
  function grafica(ensayos, p) {
    const porSitio = p.meta === 'sesgo', claves = Object.keys(SITIOS);
    const xs = porSitio ? claves.map((m, i) => [i + 1, SITIOS[m].corto]) : TAMANOS.map(n => [n, `${n}`]);
    return { xs, ymax: 100, banda: null, et: p.meta === 'tamano' ? 'dicen sí (%), según cuántas personas' : '● sorteo  ○ una zona: % que dice sí',
      aria: 'Gráfica del porcentaje que dice sí en cada encuesta',
      puntos: ensayos.map(e => ({ x: porSitio ? claves.indexOf(e.m) + 1 : e.n, y: pct(e), serie: e.m === 'todos' ? '' : 'otra' })) };
  }

  // El dibujo (ancho 340): las 100 personas en cuadrícula.
  const W = 340, H = 304;
  const sitio = i => [71 + (i % 10) * 22, 50 + Math.floor(i / 10) * 19];

  function aparato(mesa, { p, ui, anota, nota }) {
    const usa = k => p.usa.includes(k), cuenta = {};   // cuántas encuestas de cada tipo van: borrar no las repite
    let act = { ...p.ini }, visto = null;
    const fichas = (cls, k, rotulo, lista, texto) => (usa(k) ? `<div class="lab-lugares ${cls}" role="group" aria-label="${rotulo}">${lista.map(v => `<button type="button" class="xp-chip" data-${k}="${v}" aria-pressed="false">${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Cien estudiantes del colegio"></svg>
      ${fichas('lab-donde', 'm', 'Dónde preguntar', Object.keys(SITIOS), m => ({ todos: '<b>sorteo</b><small>colegio</small>', club: '<b>club</b><small>ciencias</small>', canchas: '<b>canchas</b><small>deporte</small>' })[m])}
      ${fichas('lab-cuantos', 'n', 'A cuántas personas', TAMANOS, n => `<b>${n}</b><small>personas</small>`)}`;
    const svg = mesa.querySelector('.lab-svg');
    svg.innerHTML = `<text class="lab-res-t" x="170" y="16"></text><text class="lab-lb" x="170" y="35">arriba: club de ciencias (50 personas)</text>
      <rect class="lab-zona" x="56" width="228" rx="10"/>
      ${gente.map((_, i) => { const [x, y] = sitio(i); return `<circle class="lab-persona" cx="${x}" cy="${y}" r="5.5"/>`; }).join('')}
      <g class="lab-marcados"></g><text class="lab-lb" x="170" y="248">abajo: las canchas (50 personas)</text>
      <circle class="lab-si" cx="22" cy="271" r="7"/><text class="lab-lb" x="44" y="276">sí</text><circle class="lab-no" cx="22" cy="292" r="6"/><text class="lab-lb" x="44" y="297">no</text>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Encuestar"><rect class="lab-toque" x="96" y="256" width="148" height="48"/>
        <rect class="lab-boton" x="108" y="262" width="124" height="36" rx="18"/><text class="lab-boton-t" x="170" y="285">Encuestar</text></g>`;
    const q = s => svg.querySelector(s);
    const grupos = [['m', usa('m') && mesa.querySelector('.lab-donde')], ['n', usa('n') && mesa.querySelector('.lab-cuantos')]].filter(g => g[1]);

    function dibuja() {
      const [a, b] = SITIOS[act.m].zona, zona = q('.lab-zona'), desde = sitio(a)[1] - 9, hasta = sitio(b - 1)[1] + 9;
      zona.setAttribute('y', desde); zona.setAttribute('height', hasta - desde);
      const preguntados = visto ? personas(visto) : [];
      q('.lab-marcados').innerHTML = preguntados.map(i => { const [x, y] = sitio(i); return `<circle class="${gente[i] ? 'lab-si' : 'lab-no'}" cx="${x}" cy="${y}" r="${gente[i] ? 7.5 : 6}"/>`; }).join('');
      q('.lab-res-t').textContent = visto ? `${pct(visto)} % dice sí (${preguntados.filter(i => gente[i]).length} de ${visto.n})` : '';
      for (const [k, el] of grupos) el.querySelectorAll('button').forEach(x => { const on = String(act[k]) === x.dataset[k]; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.disabled = ui.locked; });
    }
    function pon(cambio) {
      if (ui.locked || Object.entries(cambio).every(([k, v]) => act[k] === v)) return;
      act = { ...act, ...cambio }; visto = null; dibuja(); XS.tick(2);
    }
    function encuesta() {
      if (ui.locked) return;
      const tipo = `${act.m}-${act.n}`, k = cuenta[tipo] || 0;
      cuenta[tipo] = k + 1;
      visto = { ...act, k }; dibuja();
      XS.tick(anota({ ...visto }).length);
      nota(`Anotado: preguntando ${SITIOS[act.m].nombre} a ${act.n} personas, el ${pct(visto)} % dice que sí.`);
    }
    LAB.asas(svg, ui, W, H, [
      // Encuesta al soltar un toque quieto: apoyar el dedo para desplazar la página no encuesta.
      { sel: '.lab-medir', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) encuesta(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; encuesta(); return true; } },
    ]);
    for (const [k, el] of grupos) el.onclick = ev => { const b = ev.target.closest('button'); if (b && !ui.locked) pon({ [k]: k === 'n' ? +b.dataset.n : b.dataset.m }); };
    dibuja();

    return {
      pon(ensayos, i) { visto = { ...ensayos[i] }; act = { m: visto.m, n: visto.n }; dibuja(); },
      limpia() { visto = null; dibuja(); },
      cierra() {
        dibuja(); svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        for (const [, el] of grupos) el.querySelectorAll('button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { TAMANOS, SITIOS, LISTAS, gente, pct, personas, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-muestras', {
  justa: ENCUESTA.grupo,
  cumple: ENCUESTA.cumple,
  solucion: ENCUESTA.solucion,
  texto: ENCUESTA.texto,
  columnas: ENCUESTA.columnas,
  celdas: ENCUESTA.celdas,
  grafica: ENCUESTA.grafica,
  injusta: p => ({
    tamano: 'En tu cuaderno faltan 3 sorteos de 10 y 3 de 50 en todo el colegio. Mira unos que sirven.',
    sesgo: 'En tu cuaderno faltan 2 sorteos y 2 encuestas en el club con la misma cantidad de personas. Mira unas que sirven.',
    grande: 'En tu cuaderno faltan una de 10 y una de 50 en el club, y una de 50 por sorteo. Mira unas que sirven.',
  }[p.meta]),
  acierto: p => (p.meta === 'grande' ? 'Tus tres encuestas comparan el club, con pocas y con muchas personas, contra el sorteo.' : null),
  bien: () => 'Esa encuesta es la que más se parece a todo el colegio y la que menos varía.',
  fallo: ENCUESTA.fallo,
  aparato: ENCUESTA.aparato,
});
