// Laboratorio de disoluciones (spec 2026-11-30-laboratorios-virtuales-design): se ponen los gramos de soluto, el agua y la
// temperatura arrastrando sus marcas y se echa el montoncito al vaso; cada echada (un vaso nuevo) se anota con lo disuelto
// y lo que queda en el fondo. Las misiones piden preparar una concentración, concluir sobre el tope (saturación y calor) con
// ensayos justos, o disolver todo con la menor cantidad de agua.
// Estado: { ensayos: [{ s, m, w, T }], concluye }. params: { meta: 'conc' | 'm' | 'T' | 'agua', usa, ini, frase, ops, va },
// en 'conc' { muestra: { m, w }, agua } y en 'agua' { T, m }. Va después de lab-kit.js.
const DISOL = (() => {
  // Gramos que caben en 100 g de agua (los mismos valores que enseña el curso).
  const SOL = { sal: { 20: 36, 40: 36.5, 60: 37 }, nitrato: { 20: 32, 40: 64, 60: 110 } };
  const NOMBRE = { sal: 'sal', nitrato: 'nitrato de potasio' };
  const MASAS = Array.from({ length: 15 }, (_, i) => 10 + i * 10);   // 10 a 150 g
  const AGUAS = [50, 100, 150, 200, 250, 300];
  const TEMPS = [20, 40, 60];
  const VARS = ['s', 'm', 'w', 'T'];

  const r1 = v => Math.round(v * 10) / 10;
  const disuelto = e => r1(Math.min(e.m, SOL[e.s][e.T] * e.w / 100));
  const fondo = e => r1(e.m - disuelto(e));
  // Concentración como la enseña la lección: porcentaje en masa, el soluto disuelto sobre toda la disolución.
  const porcentaje = e => r1(disuelto(e) / (disuelto(e) + e.w) * 100);
  // ¿Se echa? p = donde se suelta el montón y p0 = donde se agarró (unidades del dibujo). El montón se dibuja siempre sobre el
  // vaso (su x se limita a la boca), así que basta con que quede abajo de la boca; un toque, aunque tiemble, también echa.
  const cae = ([x, y], [x0, y0]) => y > 84 || Math.hypot(x - x0, y - y0) < 12;

  // El tope se ve al cambiar la cantidad con fondo en dos o más; el efecto del calor, con fondo en las tres temperaturas.
  function grupo(ensayos, p) {
    const hayFondo = i => fondo(ensayos[i]) > 0;
    return LAB.justa(ensayos, p.meta, VARS, (_, pos) => (p.meta === 'T' ? pos.every(hayFondo) : pos.filter(hayFondo).length >= 2));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const aguaJusta = p => AGUAS.find(w => fondo({ ...p.ini, m: p.m, T: p.T, w }) === 0);
  const cumple = (e, p) => e.s === p.ini.s && (p.meta === 'conc'
    ? e.w === p.agua && fondo(e) === 0 && e.m * p.muestra.w === p.muestra.m * e.w
    : e.T === p.T && e.m === p.m && e.w === aguaJusta(p));
  function solucion(p) {
    const con = o => ({ ...p.ini, ...o });
    if (p.meta === 'conc') return { ensayos: [con({ m: p.muestra.m * p.agua / p.muestra.w, w: p.agua })], concluye: null };
    if (p.meta === 'agua') return { ensayos: [con({ m: p.m, T: p.T, w: aguaJusta(p) })], concluye: null };
    const valores = p.meta === 'm' ? [20, 60, 90].map(m => ({ m })) : TEMPS.map(T => ({ m: 120, T }));
    return { ensayos: valores.map(con), concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const e = solucion(p).ensayos[0];
    return p.meta === 'conc'
      ? `Con ${e.m} g de ${NOMBRE[e.s]} en ${e.w} g de agua la disolución queda al ${porcentaje(e)} % en masa, como la muestra.`
      : `La menor cantidad es ${e.w} g de agua: allí los ${e.m} g se disuelven del todo.`;
  };

  // Qué le faltó al último ensayo de una misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1], f = fondo(e);
    const que = p.meta === 'conc'
      ? (e.w !== p.agua ? `Se pedían ${p.agua} g de agua y tu último ensayo usó ${e.w} g.`
        : f ? `Tu último ensayo dejó ${f} g en el fondo.` : `Tu último ensayo quedó al ${porcentaje(e)} % en masa.`)
      : (e.m !== p.m || e.T !== p.T ? `Se pedían ${p.m} g a ${p.T} °C; tu último ensayo usó ${e.m} g a ${e.T} °C.`
        : f ? `Tu último ensayo dejó ${f} g en el fondo.` : 'Tu último ensayo lo disolvió todo, pero con más agua de la necesaria.');
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => [p.ini.s, 'agua', ...(p.usa.includes('T') ? ['°C'] : []), ...(p.meta === 'agua' ? [] : ['disuelto']), p.meta === 'conc' ? '% masa' : 'fondo'];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    return [`${e.m} g`, `${e.w} g`, ...(p.usa.includes('T') ? [`${e.T}`] : []), ...(p.meta === 'agua' ? [] : [`${disuelto(e)} g`]),
      `<b>${p.meta === 'conc' ? `${porcentaje(e)} %` : `${fondo(e)} g`}</b>`];
  };
  function grafica(ensayos, p) {
    const aguas = AGUAS.map(w => [w, `${w}`]);
    const [xs, x, y, min, et] = {
      conc: [aguas, e => e.w, porcentaje, 40, '% en masa, según el agua (g)'],
      m: [[0, 50, 100, 150].map(m => [m, `${m} g`]), e => e.m, disuelto, 40, 'disuelto (g), según lo echado'],
      T: [TEMPS.map(T => [T, `${T} °C`]), e => e.T, disuelto, 120, 'disuelto (g), según la temperatura'],
      agua: [aguas, e => e.w, fondo, 80, 'en el fondo (g), según el agua (g)'],
    }[p.meta];
    const puntos = ensayos.map(e => ({ x: x(e), y: y(e) }));
    const ymax = Math.max(min, Math.ceil(Math.max(0, ...puntos.map(q => q.y)) / 40) * 40);   // el eje crece con los datos
    const meta = p.meta === 'conc' ? porcentaje({ ...p.ini, ...p.muestra }) : null;
    return { xs, ymax, et, banda: meta == null ? null : [meta - 0.7, meta + 0.7], puntos };
  }

  // El aparato: la regla del soluto, el vaso cuyo nivel se sube y se baja, el termómetro y el montoncito que se echa.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = 300, RX = 36, FONDO = 268, ALTO = 0.55;   // ALTO: píxeles de vaso por gramo de agua
    const usa = k => p.usa.includes(k);
    const act = { ...p.ini };
    let marcha = null, echado = false;
    const Ym = m => 236 - (m - 10) / 140 * 180, Yw = w => FONDO - w * ALTO, YT = { 20: 220, 40: 160, 60: 100 };
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Vaso para disolver"></svg>`;
    const svg = mesa.querySelector('.lab-svg');
    let regla = `<line class="lab-regla" x1="${RX}" y1="${Ym(150)}" x2="${RX}" y2="${Ym(10)}"/>`;
    for (const m of MASAS) {
      const largo = m % 30 === 0;
      regla += `<line class="lab-regla" x1="${RX - (largo ? 6 : 3)}" y1="${Ym(m)}" x2="${RX}" y2="${Ym(m)}"/>`;
      if (largo) regla += `<text class="lab-lb" x="${RX - 20}" y="${Ym(m) + 5}">${m}</text>`;
    }
    const asa = (cls, nombre, min, max) => (usa(cls === 'lab-gramos' ? 'm' : 'w')
      ? `class="${cls} lab-asa" role="slider" tabindex="0" aria-label="${nombre}" aria-valuemin="${min}" aria-valuemax="${max}"` : `class="${cls}"`);
    const termo = `<g ${usa('T') ? 'class="lab-termo lab-asa" role="slider" tabindex="0" aria-label="Temperatura del agua" aria-valuemin="20" aria-valuemax="60"' : 'class="lab-termo fijo"'}>
      <rect class="lab-toque" x="288" y="76" width="52" height="176"/><rect class="lab-tubo" x="301" y="84" width="12" height="152" rx="6"/>
      <rect class="lab-calor" x="304" width="6" rx="3"/><circle class="lab-calor" cx="307" cy="242" r="11"/>
      ${TEMPS.map(T => `<line class="lab-regla" x1="313" y1="${YT[T]}" x2="318" y2="${YT[T]}"/><text class="lab-lb" x="329" y="${YT[T] + 5}">${T}</text>`).join('')}
      <text class="lab-unidad" x="312" y="72">°C</text></g>`;
    svg.innerHTML = `${regla}<text class="lab-unidad" x="${RX + 12}" y="270">soluto (g)</text>
      <rect class="lab-liquido" x="122" width="106"/><g class="lab-dentro"></g><line class="lab-sup" x1="122" x2="228"/>
      <path class="lab-vaso" d="M118 80 L122 84 V262 Q122 268 128 268 H222 Q228 268 228 262 V84 L232 80"/>
      <g ${asa('lab-nivel', 'Gramos de agua', 50, 300)}><rect class="lab-toque" x="-4" y="-20" width="62" height="40"/><path class="lab-marca" d="M0 0 l9 -10 h46 v20 h-46 z"/><text x="32" y="5"></text></g>
      <g ${asa('lab-gramos', 'Gramos de soluto', 10, 150)}><rect class="lab-toque" x="-30" y="-20" width="56" height="40"/><path class="lab-marca" d="M0 0 l9 -9 h22 v18 h-22 z"/></g>
      <text class="lab-largo" x="${RX + 40}" y="0"></text>
      <g class="lab-monton lab-asa" role="button" tabindex="0"><rect class="lab-toque" x="-44" y="-36" width="88" height="50"/><path class="lab-polvo"/></g>
      <text class="lab-cuanto" x="175" y="16"></text>${termo}
      <text class="lab-res" x="175" y="292"></text>`;
    const q = s => svg.querySelector(s);
    const liquido = q('.lab-liquido'), dentro = q('.lab-dentro'), sup = q('.lab-sup'), nivel = q('.lab-nivel'), gramos = q('.lab-gramos');
    const monton = q('.lab-monton'), polvo = q('.lab-polvo'), largo = q('.lab-largo'), cuanto = q('.lab-cuanto'), res = q('.lab-res');
    const calor = q('rect.lab-calor'), termoG = q('.lab-termo');
    const pila = (ancho, alto) => `M${-ancho / 2} 0 Q0 ${-alto * 2} ${ancho / 2} 0 Z`;
    const reposo = () => monton.setAttribute('transform', 'translate(175 62)');
    function dibuja() {
      const yw = Yw(act.w), ym = Ym(act.m);
      liquido.setAttribute('y', yw); liquido.setAttribute('height', FONDO - yw);
      sup.setAttribute('y1', yw); sup.setAttribute('y2', yw);
      nivel.setAttribute('transform', `translate(232 ${yw})`); nivel.querySelector('text').textContent = `${act.w} g`;
      gramos.setAttribute('transform', `translate(${RX} ${ym})`);
      largo.setAttribute('y', ym + 5); largo.textContent = `${act.m} g`;
      polvo.setAttribute('d', pila(26 + act.m * 0.35, 8 + act.m * 0.13));
      cuanto.textContent = `${act.m} g de ${NOMBRE[act.s]}`;
      monton.setAttribute('aria-label', `Echar ${act.m} gramos de ${NOMBRE[act.s]} en ${act.w} gramos de agua a ${act.T} grados`);
      calor.setAttribute('y', YT[act.T]); calor.setAttribute('height', 242 - YT[act.T]);
      for (const [el, v, t] of [[nivel, act.w, `${act.w} gramos de agua`], [gramos, act.m, `${act.m} gramos`], [termoG, act.T, `${act.T} grados`]]) {
        if (el.getAttribute('role')) { el.setAttribute('aria-valuenow', v); el.setAttribute('aria-valuetext', t); }
      }
    }
    // Lo que se ve dentro del vaso después de echar: puntos disueltos (más, cuanto más concentrada) y el fondo.
    function contenido(e) {
      const yw = Yw(e.w), alto = FONDO - yw, f = fondo(e), puntos = Math.min(60, Math.round(disuelto(e) / e.w * 100));
      let h = '';
      // Repartidos sin dibujar rayas (sucesión de baja discrepancia), siempre en el mismo sitio.
      const parte = (i, k) => (0.5 + i * k) % 1;
      for (let i = 0; i < puntos; i++) h += `<circle class="lab-grano" cx="${Math.round(127 + 96 * parte(i, 0.7548776662))}" cy="${Math.round(yw + 4 + Math.max(0, alto - 9) * parte(i, 0.5698402909))}" r="1.7"/>`;
      if (f > 0) h += `<path class="lab-fondo" transform="translate(175 ${FONDO - 1})" d="${pila(104, Math.min(alto - 4, 4 + f * 0.22))}"/>`;
      dentro.innerHTML = h;
      res.textContent = f > 0 ? `disuelto ${disuelto(e)} g · fondo ${f} g` : `se disolvió todo: ${disuelto(e)} g`;
    }
    function vacia() { dentro.innerHTML = ''; res.textContent = ''; monton.removeAttribute('opacity'); reposo(); echado = false; }
    const quieto = () => typeof xpStill === 'function' && xpStill();
    function detiene() { if (marcha) cancelAnimationFrame(marcha.id); marcha = null; }
    function apunta() {
      if (!marcha) return;
      const e = marcha.e;
      detiene(); contenido(e); reposo(); monton.setAttribute('opacity', '.35'); echado = true;
      const ensayos = anota(e);
      XS.tick(ensayos.length);
      nota('Anotado. Para otro ensayo cambia lo que quieras: se usa un vaso nuevo.');
    }
    function echa() {
      if (ui.locked || marcha) return;
      vacia();
      marcha = { e: { ...act }, id: 0 };
      if (quieto()) return apunta();
      const yw = Yw(marcha.e.w);
      let t0 = null;
      nota('Echando y revolviendo… toca el montoncito para anotar ya.');
      const paso = t => {
        if (!marcha) return;
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 900);
        monton.setAttribute('transform', `translate(175 ${62 + (yw - 40) * k * k}) scale(${1 - 0.5 * k})`);
        if (k >= 1) return apunta();
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    ui.limpia(detiene);
    function pon(cambio) {
      if (ui.locked) return;
      if (marcha) nota('Cambiaste algo antes de que se disolviera: ese ensayo no se anotó.');
      detiene(); vacia();   // cada ensayo empieza con un vaso nuevo
      Object.assign(act, cambio); dibuja();
    }
    const cerca = (lista, v) => lista.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const gira = (k, lista, clave) => {
      const paso = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[k];
      if (paso) pon({ [clave]: lista[Math.max(0, Math.min(lista.length - 1, lista.indexOf(act[clave]) + paso))] });
      return !!paso;
    };
    const arrastrable = (sel, clave, lista, de) => ({ sel, arrastra: true,
      mueve: ([, y]) => { const v = cerca(lista, de(y)); if (v !== act[clave]) { pon({ [clave]: v }); XS.tick(lista.indexOf(v)); } },
      tecla: k => gira(k, lista, clave) });
    LAB.asas(svg, ui, W, H, [
      arrastrable('.lab-gramos.lab-asa', 'm', MASAS, y => 10 + (236 - y) / 180 * 140),
      arrastrable('.lab-nivel.lab-asa', 'w', AGUAS, y => (FONDO - y) / ALTO),
      arrastrable('.lab-termo.lab-asa', 'T', TEMPS, y => 20 + (220 - y) / 3),
      { sel: '.lab-monton', arrastra: true,
        abajo: () => { if (marcha) { apunta(); return false; } monton.removeAttribute('opacity'); return true; },
        mueve: ([x, y]) => monton.setAttribute('transform', `translate(${Math.max(122, Math.min(228, x))} ${Math.max(40, Math.min(FONDO - 20, y))})`),
        // Soltarlo dentro del vaso, o tocarlo, lo echa.
        suelta: (p1, p0, cancelado) => {
          reposo();
          if (!cancelado && cae(p1, p0)) return echa();
          if (echado) monton.setAttribute('opacity', '.35');
        },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; if (marcha) apunta(); else echa(); return true; } },
    ]);
    reposo(); dibuja();

    return {
      pon(ensayos, i) { detiene(); Object.assign(act, ensayos[i]); reposo(); dibuja(); contenido(ensayos[i]); },
      limpia() { detiene(); vacia(); },
      cierra() { detiene(); reposo(); svg.querySelectorAll('[tabindex]').forEach(x => x.removeAttribute('tabindex')); },
    };
  }

  return { SOL, NOMBRE, MASAS, AGUAS, TEMPS, disuelto, fondo, porcentaje, cae, grupo, justa, aguaJusta, cumple, solucion, texto, fallo, columnas, celdas, grafica, aparato };
})();

LAB.juego('lab-disolucion', {
  justa: DISOL.grupo,
  cumple: DISOL.cumple,
  solucion: DISOL.solucion,
  texto: DISOL.texto,
  columnas: DISOL.columnas,
  celdas: DISOL.celdas,
  grafica: DISOL.grafica,
  injusta: p => (p.meta === 'T'
    ? 'En tu cuaderno no están las tres temperaturas con todo lo demás igual y fondo en las tres. Mira una prueba justa.'
    : 'En tu cuaderno no hay tres cantidades distintas con todo lo demás igual y al menos dos con fondo. Mira una prueba justa.'),
  bien: p => (p.meta === 'conc' ? 'Tienen la misma concentración: la sal creció en la misma proporción que el agua.' : 'Todo disuelto y con el agua justa.'),
  fallo: DISOL.fallo,
  aparato: DISOL.aparato,
});
