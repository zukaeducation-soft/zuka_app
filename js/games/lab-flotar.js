// Laboratorio «Flotar y medir» (spec 2026-11-30-laboratorios-virtuales-design): un bloque se pasa de la balanza a la probeta
// y flota con la parte que le toca o se hunde, y el líquido sube lo que desaloja. Se cambia el material, el tamaño o el
// líquido; cada bloque soltado se anota. En la última misión se halla la densidad de una pieza desconocida y se marca.
// Estado: { ensayos: [{ m, v, l }] o [{ d }], concluye }. params: { meta: 'v' | 'm' | 'l' | 'densidad', usa, ini, frase, ops,
// va } y en 'densidad' { pieza: { masa, vol } }. Va después de lab-kit.js.
const FLOTA = (() => {
  // Densidades en gramos por cm³: madera de pino, polietileno, nailon y aluminio; aceite, agua y agua con mucha sal.
  const MAT = { madera: { d: 0.6, n: 'madera' }, plastico: { d: 0.95, n: 'plástico' }, nailon: { d: 1.1, n: 'nailon' }, aluminio: { d: 2.7, n: 'aluminio' } };
  const LIQ = { aceite: { d: 0.9, n: 'aceite', c: 'aceite' }, agua: { d: 1, n: 'agua', c: 'agua' }, salada: { d: 1.2, n: 'agua con sal', c: 'con sal' } };
  const TAM = [20, 50, 100];
  const VARS = ['m', 'v', 'l'];
  const NIVEL = 200;   // mL de líquido antes de meter nada

  const r1 = x => Math.round(x * 10) / 10;
  // Un cuerpo es un bloque { m, v, l } o la pieza desconocida { pieza: { masa, vol }, v, l }.
  const dens = e => (e.pieza ? e.pieza.masa / e.pieza.vol : MAT[e.m].d);
  const masa = e => (e.pieza ? e.pieza.masa : r1(MAT[e.m].d * e.v));
  const flota = e => dens(e) < LIQ[e.l].d;
  const hundido = e => (flota(e) ? Math.round(dens(e) / LIQ[e.l].d * 100) : 100);   // % del bloque bajo el líquido
  const sube = e => (flota(e) ? Math.round(masa(e) / LIQ[e.l].d) : e.v);            // mL que sube el nivel
  // ¿Va a la probeta? p = donde se suelta y p0 = donde se agarró; un toque quieto también lo pasa.
  const cae = ([x, y], [x0, y0]) => x > 175 || Math.hypot(x - x0, y - y0) < 12;

  // Qué ensayos sostienen la conclusión de cada misión (una prueba justa y con algo que ver).
  function grupo(ensayos, p) {
    const f = i => flota(ensayos[i]);
    const sirve = {
      v: pos => pos.every(i => ensayos[i].l === 'agua' && f(i)),
      m: pos => ensayos[pos[0]].l === 'agua' && pos.some(f) && !pos.every(f),
      l: pos => pos.some(f) && !pos.every(f),
    }[p.meta];
    return LAB.justa(ensayos, p.meta, VARS, (_, pos) => sirve(pos));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const buena = p => r1(p.pieza.masa / p.pieza.vol);
  const cumple = (e, p) => e.d === buena(p);
  function solucion(p) {
    if (!p.ops) return { ensayos: [{ d: buena(p) }], concluye: null };
    const con = o => ({ ...p.ini, ...o });
    const ensayos = {
      v: () => TAM.map(v => con({ m: 'madera', v, l: 'agua' })),
      m: () => ['madera', 'nailon', 'aluminio'].map(m => con({ m, v: 50, l: 'agua' })),
      l: () => Object.keys(LIQ).map(l => con({ m: 'plastico', v: 50, l })),
    }[p.meta]();
    return { ensayos, concluye: p.va };
  }
  const texto = p => (p.ops ? `${p.frase} ${p.ops[p.va]}.`
    : `La densidad es ${p.pieza.masa} gramos entre ${p.pieza.vol} centímetros cúbicos: ${buena(p)} gramos en cada uno.`);

  // Qué le pasó a lo que se marcó en la misión de la pieza.
  function fallo(ensayos, p) {
    const { d } = ensayos[ensayos.length - 1], { masa: m, vol } = p.pieza, nivel = NIVEL + vol;
    const con = (n, cual) => d === r1(m / n) && `${d} es lo que sale al dividir entre ${cual} (${n} mL). El volumen de la pieza es solo lo que subió.`;
    const que = con(nivel, 'el nivel del agua con la pieza') || con(NIVEL, 'el nivel de antes')
      || (d === r1(vol / m) ? `${d} es lo que sale al dividir el volumen entre la masa: es al revés.`
        : `Marcaste ${d} g/cm³, que no es la masa de la pieza entre su volumen.`);
    return `${que} Mira la que sí cumple.`;
  }

  const columnas = p => ({
    v: ['bloque', 'cm³', 'masa', 'bajo el agua'], m: ['bloque', 'cm³', 'masa', 'en agua'], l: ['bloque', 'líquido', 'resultado'], densidad: ['densidad marcada'],
  })[p.meta];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    if (p.meta === 'densidad') return [`<b>${e.d} g/cm³</b>`];
    const n = MAT[e.m].n;
    if (p.meta === 'l') return [n, LIQ[e.l].c, `<b>${flota(e) ? `flota (${hundido(e)} %)` : 'se hunde'}</b>`];
    const fin = !flota(e) ? 'se hunde' : p.meta === 'v' ? `${hundido(e)} %` : 'flota';
    return [n, `${e.v}`, `${masa(e)} g`, `<b>${fin}</b>`];
  };
  // Solo se grafica lo comparable: los ensayos que coinciden en todo menos en lo que pregunta la misión con la prueba justa
  // (si ya la hay) o con el último. Cada punto dice de qué ensayo es, para marcarlo.
  function grafica(ensayos, p) {
    if (p.meta === 'densidad') return null;
    const g = grupo(ensayos, p), ref = ensayos[g ? g[0] : ensayos.length - 1];
    const van = ensayos.map((e, i) => ({ e, i })).filter(({ e }) => VARS.every(k => k === p.meta || e[k] === ref[k]));
    const puntos = (x, y) => van.map(({ e, i }) => ({ x: x(e), y: y(e), i, serie: flota(e) ? '' : 'otra' }));   // lo que se hunde, hueco
    if (p.meta === 'm') {
      const mats = Object.keys(MAT), pts = puntos(e => mats.indexOf(e.m), masa).map(q => ({ ...q, t: `${q.y}` }));
      const ymax = Math.max(80, Math.ceil(Math.max(0, ...pts.map(q => q.y)) / 40) * 40);
      // La raya marca la masa del agua que ocupa lo mismo que los bloques graficados. El último sitio, vacío, deja lugar al
      // rótulo del aluminio.
      return { xs: [...mats.map((m, i) => [i, MAT[m].n]), [3.15, '']], ymax, linea: ref ? ref.v : null,
        et: ref ? `masa (g) · raya: ${ref.v} cm³ de agua, ${ref.v} g` : 'masa (g), según el material', puntos: pts };
    }
    const liqs = Object.keys(LIQ);
    return { ymax: 100, banda: null, et: ref ? `${MAT[ref.m].n} · % sumergido · ○ se hunde` : '% del bloque sumergido',
      xs: p.meta === 'v' ? TAM.map(v => [v, `${v} cm³`]) : liqs.map((l, i) => [i, LIQ[l].c]),
      puntos: puntos(e => (p.meta === 'v' ? e.v : liqs.indexOf(e.l)), hundido) };
  }

  // El aparato: la balanza, la probeta, el bloque que se pasa de una a otra y, en la última misión, el deslizador.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, DENS = p.meta === 'densidad', H = DENS ? 408 : 300;
    const BX = 86, BY = 232, PX = 242, PY = 261;              // sitio del bloque en la balanza y en la probeta (su base)
    const Y = ml => 262 - ml * 0.6;                           // altura de una marca de la probeta
    const LADO = { 20: 30, 50: 40, 100: 50 };
    const MIN = 0.1, MAX = 5, DX = d => 40 + (d - MIN) / (MAX - MIN) * 260;
    const usa = k => p.usa.includes(k);
    let act = { ...p.ini }, dentro = false, marcha = null;
    const cuerpo = () => (DENS ? { pieza: p.pieza, v: p.pieza.vol, l: 'agua' } : act);
    const lado = () => (DENS ? 44 : LADO[act.v]);
    const chips = (cls, k, rotulo, lista, texto, aria = () => '') => (usa(k) ? `<div class="lab-lugares ${cls}" role="group" aria-label="${rotulo}">${
      lista.map(v => `<button type="button" class="xp-chip" data-${k}="${v}" aria-pressed="false"${aria(v)}>${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Balanza y probeta"></svg>
      ${chips('lab-mat', 'm', 'Material del bloque', Object.keys(MAT), m => `<b>${MAT[m].n}</b>`)}
      ${chips('lab-tam', 'v', 'Tamaño del bloque', TAM, v => `<b>${v}</b><small>cm³</small>`)}
      ${chips('lab-liq', 'l', 'Líquido de la probeta', Object.keys(LIQ), l => `<b>${LIQ[l].c}</b><small>${LIQ[l].d} g/cm³</small>`,
        l => ` aria-label="${LIQ[l].n}, ${LIQ[l].d} gramos por centímetro cúbico"`)}`;
    const svg = mesa.querySelector('.lab-svg'), grupos = { m: mesa.querySelector('.lab-mat'), v: mesa.querySelector('.lab-tam'), l: mesa.querySelector('.lab-liq') };
    const marcas = [100, 150, 200, 250, 300].map(ml => `<line class="lab-regla" x1="282" y1="${Y(ml)}" x2="296" y2="${Y(ml)}"/><text class="lab-lb" x="320" y="${Y(ml) + 5}">${ml}</text>`).join('');
    const deslizador = DENS ? `<text class="lab-dens-t" x="170" y="321"></text>
      <g class="lab-dens lab-asa" role="slider" tabindex="0" aria-label="Densidad de la pieza" aria-valuemin="${MIN}" aria-valuemax="${MAX}">
        <rect class="lab-toque" x="22" y="326" width="296" height="34"/><line class="lab-eje-l" x1="40" y1="340" x2="300" y2="340"/>
        ${[1, 2, 3, 4, 5].map(d => `<line class="lab-regla" x1="${DX(d)}" y1="335" x2="${DX(d)}" y2="345"/><text class="lab-lb" x="${DX(d)}" y="358">${d}</text>`).join('')}
        <circle class="lab-dens-k lab-nudo lab-nudo-a" cy="340" r="10"/></g>
      <g class="lab-medir" role="button" tabindex="0" aria-label="Marcar esa densidad como respuesta"><rect class="lab-toque" x="96" y="364" width="148" height="44"/>
        <rect class="lab-boton" x="114" y="369" width="112" height="34" rx="17"/><text class="lab-boton-t" x="170" y="391">Marcar</text></g>` : '';
    // − y + afinan una décima: en un celular el dedo no la acierta arrastrando.
    const paso = DENS ? [['lab-menos', 62, '−', 'Bajar la densidad una décima'], ['lab-mas', 278, '+', 'Subir la densidad una décima']]
      .map(([cls, x, signo, rot]) => `<g class="${cls}" role="button" tabindex="0" aria-label="${rot}"><rect class="lab-toque" x="${x - 32}" y="362" width="64" height="46"/>
        <rect class="lab-paso" x="${x - 22}" y="369" width="44" height="34" rx="17"/><text class="lab-paso-t" x="${x}" y="392">${signo}</text></g>`).join('') : '';
    // El líquido se pinta después del bloque, y no atrapa toques: así tiñe la parte que queda sumergida.
    svg.innerHTML = `<text class="lab-que" x="${BX}" y="16"></text>
      <path class="lab-balanza" d="M30 262 L38 240 H134 L142 262 Z"/><rect class="lab-plato" x="30" y="${BY + 1}" width="112" height="6" rx="2"/>
      <rect class="lab-pantalla" x="52" y="244" width="68" height="15" rx="3"/><text class="lab-lectura" x="${BX}" y="256"></text>
      <text class="lab-bal-t lab-lb" x="${BX}" y="278">balanza</text>
      ${marcas}<text class="lab-unidad" x="320" y="62">mL</text>
      <line class="lab-guia" x1="190" y1="${Y(NIVEL)}" x2="282" y2="${Y(NIVEL)}"/>
      <g class="lab-bloque lab-asa" role="button" tabindex="0"><rect class="lab-toque"/><rect class="lab-cubo"/></g>
      <rect class="lab-liquido" x="189" width="106"/><line class="lab-sup" x1="189" x2="295"/>
      <path class="lab-vaso" d="M184 54 L188 58 V258 Q188 262 192 262 H292 Q296 262 296 258 V58 L300 54"/>
      <text class="lab-nivel-t" x="${PX}" y="16"></text><text class="lab-antes-t lab-lb" x="${PX}" y="36"></text>
      <text class="lab-res-t" x="170" y="294"></text>${deslizador}${paso}`;
    const q = s => svg.querySelector(s);
    const bloque = q('.lab-bloque'), cubo = q('.lab-cubo'), toque = q('.lab-toque'), liquido = q('.lab-liquido'), sup = q('.lab-sup');
    const pone = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };
    const mueveA = (x, y) => bloque.setAttribute('transform', `translate(${x} ${y})`);
    const nivelEn = ml => { pone(liquido, { y: Y(ml), height: 262 - Y(ml) }); pone(sup, { y1: Y(ml), y2: Y(ml) }); };
    // Dónde queda la base del bloque dentro del líquido.
    const base = e => (flota(e) ? Y(NIVEL + sube(e)) + lado() * hundido(e) / 100 : PY);

    function dibuja() {
      const e = cuerpo(), s = lado(), n = DENS ? 'la pieza' : `el bloque de ${MAT[e.m].n} de ${e.v} cm³`, liq = LIQ[e.l].n;
      const ancho = Math.max(s, 48);
      pone(toque, { x: -ancho / 2, y: -ancho, width: ancho, height: ancho + 4 });
      pone(cubo, { class: `lab-cubo ${DENS ? 'pieza' : e.m}`, x: -s / 2, y: -s, width: s, height: s, rx: 4 });
      pone(liquido, { class: `lab-liquido ${e.l}` });
      q('.lab-que').textContent = DENS ? 'pieza sin nombre' : `${MAT[e.m].n} · ${e.v} cm³`;
      q('.lab-lectura').textContent = `${masa(e)} g`;
      nivelEn(NIVEL + (dentro ? sube(e) : 0));
      mueveA(dentro ? PX : BX, dentro ? base(e) : BY);
      q('.lab-nivel-t').textContent = `${liq}: ${NIVEL + (dentro ? sube(e) : 0)} mL`;
      q('.lab-antes-t').textContent = dentro ? `antes: ${NIVEL} mL` : '';
      pone(q('.lab-guia'), { opacity: dentro ? 1 : 0 });
      q('.lab-res-t').textContent = !dentro ? '' : !flota(e) ? 'se hunde' : DENS ? 'flota' : `flota: ${hundido(e)} % bajo el líquido`;
      q('.lab-bal-t').textContent = !dentro ? 'balanza' : DENS ? 'masa de la pieza' : 'masa del bloque';
      pone(bloque, { 'data-dentro': dentro ? '1' : '0', 'aria-label': dentro ? `Sacar ${n} y devolverlo a la balanza` : `Meter ${n} en ${liq}. La balanza marca ${masa(e)} gramos` });
      if (DENS) {
        pone(q('.lab-dens'), { 'aria-valuenow': act.d, 'aria-valuetext': `${act.d} gramos por centímetro cúbico` });
        pone(q('.lab-dens-k'), { cx: DX(act.d) });
        q('.lab-dens-t').textContent = `densidad: ${act.d} g/cm³`;
      }
      for (const [k, g] of Object.entries(grupos)) g?.querySelectorAll('button').forEach(b => {
        const on = String(act[k]) === b.dataset[k];
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked;
      });
    }
    const quieto = () => typeof requestAnimationFrame !== 'function' || (typeof xpStill === 'function' && xpStill());
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function apunta() {
      detiene(); dentro = true; dibuja();
      if (DENS) return nota('Mira cuánto subió el agua. Después marca la densidad y toca «Marcar».');
      const e = { ...act }, ensayos = anota(e);
      XS.tick(ensayos.length);
      nota(`Anotado: ${MAT[e.m].n} de ${e.v} cm³ ${flota(e) ? 'flota' : 'se hunde'} en ${LIQ[e.l].n}.`);
    }
    // Del punto donde se suelta (la base del bloque) a su sitio en la probeta, con el líquido subiendo.
    function mete(x0, y0) {
      if (quieto()) return apunta();
      const e = cuerpo(), y1 = base(e), ml = sube(e);
      let t0 = null;
      marcha = { id: 0 };
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 700), s = k * k * (3 - 2 * k);
        mueveA(x0 + (PX - x0) * Math.min(1, s * 1.6), y0 + (y1 - y0) * s);
        nivelEn(NIVEL + ml * s);
        if (k >= 1) return apunta();
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    function saca() { detiene(); dentro = false; dibuja(); XS.tick(1); }
    // Mientras se lleva el bloque que estaba adentro, la probeta ya no lo tiene.
    function afuera() {
      nivelEn(NIVEL);
      q('.lab-nivel-t').textContent = `${LIQ[cuerpo().l].n}: ${NIVEL} mL`;
      q('.lab-antes-t').textContent = ''; q('.lab-res-t').textContent = ''; q('.lab-bal-t').textContent = 'balanza';
      pone(q('.lab-guia'), { opacity: 0 });
    }
    function marca() {
      if (ui.locked) return;
      const ensayos = anota({ d: act.d });
      XS.tick(ensayos.length);
      nota(`Marcado: ${act.d} g/cm³. Cuando estés seguro, toca «Comprobar».`);
    }
    ui.limpia(detiene);
    function pon(cambio) {
      if (ui.locked || Object.entries(cambio).every(([k, v]) => act[k] === v)) return;
      if (marcha && DENS) apunta();   // mover el deslizador no interrumpe: la pieza llega de una vez
      else if (marcha) nota('Cambiaste algo antes de que llegara al fondo: ese ensayo no se anotó.');
      detiene();
      if (!DENS) dentro = false;   // otro bloque u otro líquido empiezan otro ensayo
      act = { ...act, ...cambio }; dibuja();
    }
    const ponD = d => { const v = r1(Math.max(MIN, Math.min(MAX, d))); if (v !== act.d) { pon({ d: v }); XS.tick(Math.round(v * 2)); } };
    const deX = x => MIN + (x - 40) / 260 * (MAX - MIN);
    // Un botón del dibujo actúa al soltar un toque quieto: apoyar el dedo para desplazar la página no hace nada.
    const boton = (sel, haz) => ({ sel, suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) haz(); },
      tecla: k => { if (k !== 'Enter' && k !== ' ') return false; haz(); return true; } });
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-bloque', arrastra: true,
        abajo: () => { if (marcha) { apunta(); return false; } return true; },
        mueve: ([x, y], [x0, y0]) => {
          if (dentro) { if (Math.hypot(x - x0, y - y0) < 12) return; afuera(); }
          mueveA(Math.max(30, Math.min(296, x)), Math.max(70, Math.min(262, y + lado() / 2)));
        },
        suelta: ([x, y], p0, cancelado) => {
          if (cancelado) return dibuja();
          if (dentro) return x < 175 || Math.hypot(x - p0[0], y - p0[1]) < 12 ? saca() : dibuja();
          if (!cae([x, y], p0)) return dibuja();
          const toca = Math.hypot(x - p0[0], y - p0[1]) < 12;
          return mete(toca ? BX : Math.max(30, Math.min(296, x)), toca ? BY : Math.max(70, Math.min(262, y + lado() / 2)));
        },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; if (marcha) apunta(); else if (dentro) saca(); else mete(BX, BY); return true; } },
      ...(DENS ? [
        { sel: '.lab-dens', arrastra: true, mueve: ([x]) => ponD(deX(x)),
          suelta: ([x], p0, cancelado) => { if (!cancelado) ponD(deX(x)); },
          tecla: k => {
            const v = { ArrowUp: act.d + 0.1, ArrowRight: act.d + 0.1, ArrowDown: act.d - 0.1, ArrowLeft: act.d - 0.1, Home: MIN, End: MAX }[k];
            if (v != null) ponD(v);
            return v != null;
          } },
        boton('.lab-menos', () => ponD(act.d - 0.1)),
        boton('.lab-mas', () => ponD(act.d + 0.1)),
        boton('.lab-medir', marca),
      ] : []),
    ]);
    for (const [k, g] of Object.entries(grupos)) if (g) g.onclick = ev => {
      const b = ev.target.closest('button');
      if (b && !ui.locked) pon({ [k]: k === 'v' ? +b.dataset[k] : b.dataset[k] });
    };
    dibuja();

    return {
      pon(ensayos, i) { detiene(); act = { ...act, ...ensayos[i] }; dentro = true; dibuja(); },
      limpia() { detiene(); dentro = false; dibuja(); },
      cierra() { if (marcha) { detiene(); dentro = false; } dibuja(); svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { MAT, LIQ, TAM, masa, flota, hundido, sube, cae, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-flotar', {
  justa: FLOTA.grupo,
  cumple: FLOTA.cumple,
  solucion: FLOTA.solucion,
  texto: FLOTA.texto,
  columnas: FLOTA.columnas,
  celdas: FLOTA.celdas,
  grafica: FLOTA.grafica,
  injusta: p => ({
    v: 'En tu cuaderno no hay tres tamaños de un mismo material que flote en agua. Mira una prueba justa.',
    m: 'En tu cuaderno no hay tres materiales del mismo tamaño en agua, con alguno que flote y alguno que se hunda. Mira una prueba justa.',
    l: 'En tu cuaderno no está un mismo bloque en los tres líquidos, flotando en alguno y hundido en otro. Mira una prueba justa.',
  })[p.meta],
  bien: () => 'La densidad es la masa que hay en cada cm³: con ella se sabe qué flota.',
  fallo: FLOTA.fallo,
  aparato: FLOTA.aparato,
});
