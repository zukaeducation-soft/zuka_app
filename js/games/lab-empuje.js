// Laboratorio «Empujar y rozar» (spec 2026-11-30-laboratorios-virtuales-design): se arrastra la flecha del empuje, se
// escogen la caja y el piso y se toca «Empujar 2 s»; cada carrera se anota con el roce y lo que le pasó a la velocidad. La
// caja queda en el centro y lo que corre es el piso. Las misiones piden concluir con ensayos justos (fuerza neta y masa) o
// lograr una aceleración.
// Estado: { ensayos: [{ F, m, s, v0 }], concluye }. params: { meta: 'v' | 'F' | 'm' | 'acel', usa, ini, frase, ops, va },
// en 'acel' { a }. Va después de lab-kit.js.
const EMPUJE = (() => {
  const PISOS = { hielo: 0.05, madera: 0.2, arena: 0.4 };   // coeficiente de roce, el mismo quieta y en marcha
  const MASAS = [20, 40, 60];
  const FUERZAS = Array.from({ length: 31 }, (_, i) => i * 10);   // 0 a 300 N
  const DURA = 2;   // segundos de cada carrera
  const VARS = ['F', 'm', 's', 'v0'];

  const r2 = v => Math.round(v * 100) / 100;
  const roceMax = e => Math.round(PISOS[e.s] * e.m * 10);
  // Quieta, no arranca hasta que el empuje supera el roce máximo; mientras tanto el roce iguala al empuje.
  const seMueve = e => e.v0 > 0 || e.F > roceMax(e);
  const roce = e => (seMueve(e) ? roceMax(e) : e.F);
  const cambio = e => (seMueve(e) ? (e.F - roceMax(e)) / e.m : 0);
  const acel = e => r2(cambio(e));
  const vel = (e, t) => r2(Math.max(0, e.v0 + cambio(e) * t));   // frenando se detiene: no se devuelve

  // 'v': un empuje menor, uno igual y uno mayor que el roce. 'F': tres que muevan, una fuerza neta el doble de otra.
  // 'm': las tres cajas, todas en movimiento.
  function grupo(ensayos, p) {
    const r = pos => roceMax(ensayos[pos[0]]);
    if (p.meta === 'm') return LAB.justa(ensayos, 'm', VARS, (_, pos) => pos.every(i => ensayos[i].F > roceMax(ensayos[i])));
    if (p.meta === 'v') return LAB.justa(ensayos, 'F', VARS, (vals, pos) => vals.some(F => F < r(pos)) && vals.includes(r(pos)) && vals.some(F => F > r(pos)));
    const pos = LAB.justa(ensayos, 'F', VARS, (vals, q) => {
      const mueven = vals.filter(F => F > r(q));
      return mueven.length >= 3 && mueven.some(F => mueven.includes(2 * F - r(q)));   // 2F − r tiene el doble de fuerza neta que F
    });
    return pos && pos.filter(i => ensayos[i].F > r(pos));
  }
  const justa = (ensayos, p) => !!grupo(ensayos, p);

  const cumple = (e, p) => e.s === p.ini.s && e.m === p.ini.m && e.v0 === p.ini.v0 && acel(e) === p.a;
  function solucion(p) {
    const con = o => ({ ...p.ini, ...o }), r = roceMax(p.ini);
    if (p.meta === 'acel') return { ensayos: [con({ F: p.ini.m * p.a + r })], concluye: null };
    const valores = {
      v: [0, r, 2 * r].map(F => ({ F })),
      F: [20, 40, 60].map(neta => ({ F: r + neta })),
      m: MASAS.map(m => ({ m, F: roceMax(con({ m: MASAS[MASAS.length - 1] })) + 40 })),
    }[p.meta];
    return { ensayos: valores.map(con), concluye: p.va };
  }
  const texto = p => {
    if (p.ops) return `${p.frase} ${p.ops[p.va]}.`;
    const e = solucion(p).ensayos[0], neta = e.F - roceMax(e);
    // Sin signos de fórmula (² ÷): se escribiría toda como una fórmula, que en el celular no cambia de renglón.
    return `Con ${e.F} N la fuerza neta es ${neta} N (el roce quita ${roceMax(e)}) y, repartida en ${e.m} kg, la caja gana ${acel(e)} metros por segundo en cada segundo.`;
  };
  // Qué le faltó al último ensayo de la misión de armar.
  function fallo(ensayos, p) {
    const e = ensayos[ensayos.length - 1];
    const que = e.m !== p.ini.m ? `Se pedía la caja de ${p.ini.m} kg y tu último ensayo usó la de ${e.m} kg.`
      : `Tu último ensayo aceleró ${acel(e)} m/s² y se pedían ${p.a} m/s².`;
    return `${que} Mira uno que sí cumple.`;
  }

  const columnas = p => ['empuje', ...(p.usa.includes('m') ? ['masa'] : []), ...(p.usa.includes('s') ? ['piso'] : []), 'roce', p.meta === 'v' ? 'v (m/s)' : 'a (m/s²)'];
  const celdas = (ensayos, i, p) => {
    const e = ensayos[i];
    return [`${e.F} N`, ...(p.usa.includes('m') ? [`${e.m} kg`] : []), ...(p.usa.includes('s') ? [e.s] : []), `${roce(e)} N`,
      `<b>${p.meta === 'v' ? `${e.v0} → ${vel(e, DURA)}` : acel(e)}</b>`];
  };
  function grafica(ensayos, p) {
    const enMasa = p.meta === 'm', enVel = p.meta === 'v';
    const tope = Math.max(100, Math.ceil(Math.max(0, ...ensayos.map(e => e.F)) / 100) * 100);
    const xs = (enMasa ? MASAS : [0, tope / 2, tope]).map(v => [v, `${v}`]);
    const puntos = ensayos.map(e => ({ x: enMasa ? e.m : e.F, y: enVel ? vel(e, DURA) : acel(e) }));
    const paso = enVel ? 8 : 4;   // el eje crece con los datos
    const ymax = Math.max(paso, Math.ceil(Math.max(0, ...puntos.map(q => q.y)) / paso) * paso);
    const et = enVel ? 'velocidad a los 2 s (m/s), según el empuje (N)' : `aceleración (m/s²), según ${enMasa ? 'la masa (kg)' : 'el empuje (N)'}`;
    const meta = enVel ? p.ini.v0 : p.meta === 'acel' ? p.a : null;
    return { xs, ymax, et, banda: meta == null ? null : [meta - ymax / 50, meta + ymax / 50], puntos };
  }

  // Medidas del dibujo (ancho 340): la caja crece con la masa y las flechas, con las fuerzas.
  const SUELO = 156, CX = 188, ESC = 0.4;   // ESC: píxeles de flecha por newton
  function dibujo(e) {
    const ancho = 44 + e.m * 0.5, alto = 40 + e.m * 0.6, izq = CX - ancho / 2, der = CX + ancho / 2;
    // La perilla va antes de la caja aun sin empuje, para no taparle la masa.
    return { ancho, alto, izq, der, y: SUELO - alto / 2, cola: izq - 16 - e.F * ESC, punta: der + 4 + roce(e) * ESC };
  }

  // El aparato: la caja sobre el piso, la flecha que se arrastra, el botón de empujar y las fichas de caja y piso.
  function aparato(mesa, { p, ui, anota, nota }) {
    const W = 340, H = SUELO + 92, usa = k => p.usa.includes(k);
    const act = { ...p.ini };
    let marcha = null, ocioso = null, medido = false, corrido = 0;
    const fichas = (k, lista, texto) => (usa(k) ? `<div class="lab-lugares lab-fichas-${k}">${lista.map(v => `<button type="button" class="xp-chip" data-${k}="${v}" aria-pressed="false">${texto(v)}</button>`).join('')}</div>` : '');
    mesa.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Caja sobre el piso, con la flecha del empuje"></svg>
      ${fichas('m', MASAS, m => `<b>${m}</b><small>kg</small>`)}${fichas('s', Object.keys(PISOS), s => `<b>${s}</b>`)}`;
    const svg = mesa.querySelector('.lab-svg');
    svg.innerHTML = `<text class="lab-velocidad" x="170" y="26"></text><text class="lab-lb lab-reloj" x="170" y="47"></text>
      <rect class="lab-suelo" x="0" y="${SUELO}" width="${W}" height="14" rx="3"/><path class="lab-surcos"/>
      <rect class="lab-bulto" rx="6"/><text class="lab-kg"></text>
      <g class="lab-roce"><path class="lab-roce-f"/><text class="lab-roce-t" x="270" y="${SUELO + 36}"></text></g>
      <g ${usa('F') ? `class="lab-empuje lab-asa" role="slider" tabindex="0" aria-label="Fuerza del empuje" aria-valuemin="0" aria-valuemax="${FUERZAS.at(-1)}"` : 'class="lab-empuje fijo"'}>
        <rect class="lab-toque lab-toque-flecha" width="52" height="56"/><path class="lab-empuje-f"/><circle class="lab-perilla" r="11"/></g>
      <text class="lab-fuerza"></text><text class="lab-lb lab-nombre-piso" x="70" y="${SUELO + 36}"></text>
      <g class="lab-empujar" role="button" tabindex="0" aria-label="Empujar durante 2 segundos"><rect class="lab-toque" x="96" y="${SUELO + 40}" width="148" height="52"/>
        <rect class="lab-boton" x="104" y="${SUELO + 46}" width="132" height="40" rx="20"/><text class="lab-boton-t" x="170" y="${SUELO + 71}">Empujar 2 s</text></g>`;
    const q = s => svg.querySelector(s);
    const empuje = q('.lab-empuje'), velocidad = q('.lab-velocidad'), reloj = q('.lab-reloj'), suelo = q('.lab-suelo'), surcos = q('.lab-surcos');
    const quieto = () => typeof xpStill === 'function' && xpStill();
    const pon_ = (el, o) => { for (const [k, v] of Object.entries(o)) el.setAttribute(k, v); };

    function piso() {
      let d = '';
      for (let x = ((-corrido % 28) + 28) % 28; x <= W - 8; x += 28) d += `M${x.toFixed(1)} ${SUELO + 3} l7 8 `;
      surcos.setAttribute('d', d);
    }
    // El estado quieto: antes de empujar (lo que hay puesto) o después (cómo terminó).
    function dibuja() {
      const g = dibujo(act), r = roce(act);
      pon_(q('.lab-bulto'), { x: g.izq, y: SUELO - g.alto, width: g.ancho, height: g.alto });
      pon_(q('.lab-kg'), { x: CX, y: g.y + 5 }); q('.lab-kg').textContent = `${act.m} kg`;
      pon_(q('.lab-toque-flecha'), { x: g.cola - 26, y: g.y - 28 });
      const largo = g.izq - 4 - g.cola;
      q('.lab-empuje-f').setAttribute('d', largo > 12 ? `M${g.cola} ${g.y} H${g.izq - 13} M${g.izq - 4} ${g.y} l-11 -7 v14 z` : '');
      pon_(q('.lab-perilla'), { cx: g.cola, cy: g.y });
      pon_(q('.lab-fuerza'), { x: Math.max(30, Math.min(g.izq - 26, (g.cola + g.izq) / 2)), y: g.y - 17 }); q('.lab-fuerza').textContent = `${act.F} N`;
      q('.lab-roce-f').setAttribute('d', medido && r > 0 ? `M${g.punta} ${SUELO - 7} H${g.der + 12} M${g.der + 3} ${SUELO - 7} l11 -7 v14 z` : '');
      q('.lab-roce-t').textContent = medido ? `roce ${r} N` : '';
      suelo.setAttribute('class', `lab-suelo lab-suelo-${act.s}`);
      q('.lab-nombre-piso').textContent = `piso: ${act.s}`;
      velocidad.textContent = medido ? `v: ${act.v0} → ${vel(act, DURA)} m/s` : `v = ${act.v0} m/s`;
      reloj.textContent = medido ? `después de ${DURA} s` : act.v0 ? 'la caja ya va en marcha' : 'la caja está quieta';
      if (empuje.getAttribute('role')) { empuje.setAttribute('aria-valuenow', act.F); empuje.setAttribute('aria-valuetext', `${act.F} newtons`); }
      for (const k of ['m', 's']) mesa.querySelector(`.lab-fichas-${k}`)?.querySelectorAll('button').forEach(b => {
        const on = String(act[k]) === b.dataset[k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.disabled = ui.locked;
      });
      piso();
      reposa();
    }
    function detiene() {
      if (marcha) cancelAnimationFrame(marcha.id);
      if (ocioso) cancelAnimationFrame(ocioso.id);
      marcha = ocioso = null;
    }
    // La caja que ya va en marcha: el piso corre desde antes de empujar.
    function reposa() {
      if (marcha || ocioso || medido || !act.v0 || quieto() || typeof requestAnimationFrame !== 'function') return;
      const este = ocioso = { id: 0 };
      let antes = null, visto = false;
      const paso = t => {
        if (ocioso !== este) return;
        if (svg.isConnected) visto = true; else if (visto) return;
        corrido += act.v0 * Math.min(50, t - (antes ?? t)) / 1000 * 8; antes = t; piso();
        este.id = requestAnimationFrame(paso);
      };
      este.id = requestAnimationFrame(paso);
    }
    // El ensayo se anota al tocar: así no queda una carrera pendiente que «Comprobar» pueda cortar.
    function empuja() {
      if (ui.locked) return;
      if (marcha) { detiene(); return dibuja(); }   // otro toque durante la carrera: va al final
      detiene(); medido = true;
      XS.tick(anota({ ...act }).length);
      nota(seMueve(act) ? `Anotado: la velocidad pasó de ${act.v0} a ${vel(act, DURA)} m/s.` : 'Anotado: el roce igualó el empuje y la caja no se movió.');
      dibuja();
      if (quieto()) return;
      marcha = { id: 0 };
      const e = { ...act };
      let t0 = null, antes = 0;
      velocidad.textContent = `v = ${e.v0} m/s`; reloj.textContent = 't = 0 s';
      const paso = t => {
        if (!marcha) return;
        if (!svg.isConnected) return detiene();
        t0 ??= t;
        const s = Math.min(DURA, (t - t0) / 1000);
        corrido += vel(e, s) * (s - antes) * 8; antes = s; piso();
        if (s >= DURA) { marcha = null; return dibuja(); }
        velocidad.textContent = `v = ${vel(e, s).toFixed(1)} m/s`; reloj.textContent = `t = ${s.toFixed(1)} s`;
        marcha.id = requestAnimationFrame(paso);
      };
      marcha.id = requestAnimationFrame(paso);
    }
    function pon(cambios) {
      if (ui.locked) return;
      detiene(); medido = false;
      Object.assign(act, cambios); dibuja();
    }
    const cerca = v => FUERZAS.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
    const cambiaF = F => { if (F !== act.F) { pon({ F }); XS.tick(F / 10); } };
    // La flecha sigue al dedo desde donde estaba: hacia la izquierda empuja más.
    let desde = act.F;
    LAB.asas(svg, ui, W, H, [
      { sel: '.lab-empuje.lab-asa', arrastra: true,
        abajo: () => { desde = act.F; return true; },
        mueve: ([x], [x0]) => cambiaF(cerca(desde - (x - x0) / ESC)),
        // Con el teclado, como todo deslizador: derecha y arriba suben (aunque el dedo empuje hacia la izquierda).
        tecla: k => {
          const F = { ArrowUp: act.F + 10, ArrowRight: act.F + 10, ArrowDown: act.F - 10, ArrowLeft: act.F - 10, Home: 0, End: FUERZAS.at(-1) }[k];
          if (F != null) cambiaF(Math.max(0, Math.min(FUERZAS.at(-1), F)));
          return F != null;
        } },
      // Empuja al soltar un toque quieto: apoyar el dedo para desplazar la página no empuja.
      { sel: '.lab-empujar', suelta: ([x, y], [x0, y0], cancelado) => { if (!cancelado && Math.hypot(x - x0, y - y0) < 12) empuja(); },
        tecla: k => { if (k !== 'Enter' && k !== ' ') return false; empuja(); return true; } },
    ]);
    for (const k of ['m', 's']) {
      const grupoFichas = mesa.querySelector(`.lab-fichas-${k}`);
      if (grupoFichas) grupoFichas.onclick = ev => {
        const b = ev.target.closest('button');
        if (!b || ui.locked) return;
        const v = k === 'm' ? +b.dataset.m : b.dataset.s;
        if (v !== act[k]) { pon({ [k]: v }); XS.tick(2); }
      };
    }
    dibuja();
    ui.limpia(detiene);

    return {
      pon(ensayos, i) { detiene(); Object.assign(act, ensayos[i]); medido = true; dibuja(); },
      limpia() { detiene(); medido = false; dibuja(); },
      cierra() {
        detiene(); dibuja();
        svg.querySelectorAll?.('[tabindex]').forEach(x => x.removeAttribute('tabindex'));
        mesa.querySelectorAll?.('.lab-lugares button').forEach(b => { b.disabled = true; });
      },
    };
  }

  return { PISOS, MASAS, FUERZAS, roceMax, seMueve, roce, acel, vel, grupo, justa, cumple, solucion, texto, fallo, columnas, celdas, grafica, dibujo, aparato };
})();

LAB.juego('lab-empuje', {
  justa: EMPUJE.grupo,
  cumple: EMPUJE.cumple,
  solucion: EMPUJE.solucion,
  texto: EMPUJE.texto,
  columnas: EMPUJE.columnas,
  celdas: EMPUJE.celdas,
  grafica: EMPUJE.grafica,
  injusta: p => ({
    v: 'En tu cuaderno no hay, con la misma caja, un empuje menor que el roce, uno igual y uno mayor. Mira una prueba justa.',
    F: 'En tu cuaderno no hay tres empujes que muevan la misma caja, con una fuerza neta el doble de otra. Mira una prueba justa.',
    m: 'En tu cuaderno no están las tres cajas con el mismo empuje y el mismo piso, moviéndose las tres. Mira una prueba justa.',
  }[p.meta]),
  bien: () => 'Esa es: la fuerza neta, repartida en la masa, da justo esa aceleración.',
  fallo: EMPUJE.fallo,
  aparato: EMPUJE.aparato,
});
