// Preicfes · Inglés · mundo «Advice, Rules and If» (spec 2026-12-01-preicfes-en-modales): consejo y obligación, condición y
// resultado, y voz pasiva. Se mueve un medidor, se encienden causas, se escoge un camino, se abren puertas o se arrastran
// piezas. Los rótulos van en español y lo que se lee, en inglés. Ninguna escena dice la respuesta mientras se responde.
// Va después de hoja-kit.js.
//   md-medidor     { oraciones, meta: [1..4], mira }                     v [tope por oración, 0 sin poner]
//   md-seguridad   { oraciones con ___, meta: [1..3], mira }             v [tope por oración, 0 sin poner]
//   md-letrero, md-aviso  { letreros: [{ dib, antes, despues }], fichas, va, mira }             (HOJA.zonas)
//   md-consejo     { personas: [[nombre, lo que dice]], fichas, va, mira }                      (HOJA.zonas)
//   md-puertas     { casos: [oración], va: [1 abre | 0 cierra], mira }                a [−1 | 0 | 1]
//   md-interruptor { interruptores: [{ si, efecto }], quiero: [efecto], mira }        on [0 | 1]
//   md-mitades     { destinos: [texto], tarjetas, va, mira }                                    (HOJA.hilos)
//   md-camino      { cruces: [{ antes, ramas: [a, b], va }], mira }                   c [−1 | 0 | 1]
//   md-frente      { activas: [{ quien, hace, que }], fichas, va, mira }   tres huecos por oración (HOJA.zonas)
//   md-tapa        { lineas: [[pedazos]], va: ['fila.pedazo'], n, mira, falta }                 (HOJA.toca)
//   md-fabrica     { estaciones: n, fichas, va, mira }                                          (HOJA.zonas)
const MD = (() => {
  const { esc, completo, zona, zonas, hilos, toca } = HOJA;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc) : '');

  // Lo común a las escenas propias: se marca cada pieza, se dice el aviso de la primera que falla y se muestra la buena.
  function califica(ui, p, ok, piezas, bienes, buena) {
    const marca = () => { const b = bienes(); piezas.forEach((el, i) => { el.classList.remove('hj-bien', 'hj-mal'); el.classList.add(b[i] ? 'hj-bien' : 'hj-mal'); }); };
    const primera = bienes().indexOf(false);
    marca();
    if (ok) { XS.merge(); return ui.nota(p.bien); }
    XS.nope(); ui.nota(p.mira?.[primera] || '', true);
    ui.espera(2600, () => { buena(); marca(); ui.nota(p.bien); });
  }

  // ------------------------------------------------------------------------------------------------- los medidores
  const NIVELES = ['prohibido', 'no hace falta', 'conviene', 'obligatorio'];
  const SEGURO = ["won't", 'might', 'will'];
  const SEGURO_ES = ['seguro que no', 'quizá', 'seguro que sí'];
  function medidor(nombre, d) {
    XG.juego(nombre, {
      ini: p => ({ v: p.oraciones.map(() => 0) }), listo: s => s.v.every(x => x > 0),
      ok: (s, p) => s.v.join() === p.meta.join(), sol: p => ({ v: [...p.meta] }),
      texto: p => p.oraciones.map((t, i) => d.dice(t, p.meta[i])).join(' · '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj md-medidores ${nombre}"><div class="hj-esc">${p.oraciones.map((t, i) => `<section class="md-med"><p></p><div class="md-barra n${d.n}" aria-hidden="true">${'<i></i>'.repeat(d.n)}</div><div class="md-per"></div></section>`).join('')}${doc(p)}</div></div>`;
        const root = stage.firstChild, secs = [...root.querySelectorAll('.md-med')];
        const pinta = () => secs.forEach((el, i) => {
          const v = ui.s.v[i];
          el.querySelector('p').innerHTML = d.frase(p.oraciones[i], v);
          el.querySelectorAll('.md-barra i').forEach((b, k) => b.classList.toggle('on', k < v));
          el.querySelector('.md-barra').dataset.v = v;
        });
        const ps = secs.map((el, i) => XG.perilla(ui, el.querySelector('.md-per'), { et: `oración ${i + 1}`, min: 0, max: d.n, v: 0, cara: () => '', lee: v => (v ? d.nivel(v) : 'sin poner'), on: v => { const q = [...ui.s.v]; q[i] = v; ui.set({ v: q }); pinta(); } }));
        pinta(); ui.nota(d.ayuda);
        return ok => califica(ui, p, ok, secs, () => ui.s.v.map((v, i) => v === p.meta[i]), () => { ui.muestra({ v: [...p.meta] }); ps.forEach((x, i) => x.set(p.meta[i])); pinta(); });
      },
    });
  }
  medidor('md-medidor', {
    n: 4, nivel: v => NIVELES[v - 1], frase: t => esc(t), dice: (t, v) => `${t} ${NIVELES[v - 1]}`,
    ayuda: 'Mueve cada medidor: de «prohibido» a «obligatorio».',
  });
  medidor('md-seguridad', {
    n: 3, nivel: v => SEGURO_ES[v - 1], frase: (t, v) => esc(t).replace('___', v ? `<b>${esc(SEGURO[v - 1])}</b>` : '<b>___</b>'), dice: (t, v) => t.replace('___', SEGURO[v - 1]),
    ayuda: 'Mueve cada medidor: la palabra cambia dentro de la oración.',
  });

  // ------------------------------------------------------------------------------------------------- letreros y avisos
  const L = d => `<path d="${d}"/>`;
  const C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const DIB = {
    carne: L('M6 11h36v26H6z') + C(16, 21, 4) + L('M10 31q6-7 12 0M27 19h10M27 26h10'),
    correr: C(30, 9, 4) + L('M28 15l-8 12 9 5-3 11M20 27l-10 4M26 18l11 7 6-3'),
    moneda: C(24, 24, 17) + C(24, 24, 11) + L('M24 18v12M21 21h5M21 27h5'),
    cama: L('M6 12v28M6 30h36v10M42 30v-7q0-4-5-4H18v11') + C(12, 23, 4),
    barra: L('M11 6h26v36H11zM11 18h26M11 30h26M24 6v36'),
    perro: L('M10 20l6-9 5 7h8l9-3v9l-6 3v13h-5l-2-9h-8l-2 9h-5V25z') + C(32, 19, 1.4),
    puerta: L('M12 6h24v36H12zM8 42h32') + C(30, 25, 2),
    mapa: L('M5 10l12-4 14 5 12-4v31l-12 4-14-5-12 4zM17 6v31M31 11v31'),
  };
  const dib = k => `<svg class="md-dib" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${DIB[k] || ''}</svg>`;
  const letreros = (nombre, ayuda) => zonas(nombre, {
    rot: (p, i) => `${p.letreros[i].antes} … ${p.letreros[i].despues}`,
    escena: p => `<div class="md-letreros">${p.letreros.map((l, i) => `<section>${dib(l.dib)}<p>${esc(l.antes)} ${zona(i, '…', 'en-linea', `letrero ${i + 1}`)} ${esc(l.despues)}</p></section>`).join('')}</div>${doc(p)}`,
    ayuda,
  });
  letreros('md-letrero', 'Lleva a cada letrero la expresión que le falta. Sobra una.');
  letreros('md-aviso', 'Completa cada aviso con una palabra. Sobran dos.');

  // ------------------------------------------------------------------------------------------------- consejos
  const cara = () => '<svg class="md-cara" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="19"/><circle class="md-ojo" cx="17" cy="20" r="2.2"/><circle class="md-ojo" cx="31" cy="20" r="2.2"/><path class="md-igual" d="M17 32h14"/><path class="md-feliz" d="M15 29q9 10 18 0"/><path class="md-triste" d="M15 35q9-9 18 0"/></svg>';
  zonas('md-consejo', {
    rot: (p, i) => p.personas[i][0],
    escena: p => `<div class="md-gente">${p.personas.map(([n, t], i) => `<section class="md-persona">${cara()}<div><small>${esc(n)}</small><q>${esc(t)}</q></div>${zona(i, 'consejo', '', `consejo para ${n}`)}</section>`).join('')}</div>${doc(p)}`,
    ayuda: 'Lleva a cada persona su consejo: su cara cambia al comprobar. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- las puertas
  const PUERTA = e => (e === 1 ? '<path class="md-marco" d="M8 6h32v38H8z"/><path class="md-hoja-ab" d="M8 6l14 6v38L8 44z"/>'
    : e === 0 ? '<path class="md-marco" d="M8 6h32v38H8z"/><path class="md-hoja-ce" d="M12 10h24v34H12z"/><circle class="md-perno" cx="31" cy="27" r="2.4"/>'
      : '<path class="md-marco md-guiones" d="M8 6h32v38H8z"/><text x="24" y="32">?</text>');
  const ESTADO = e => (e === 1 ? 'abierta' : e === 0 ? 'cerrada' : 'sin decidir');
  XG.juego('md-puertas', {
    ini: p => ({ a: p.casos.map(() => -1) }), listo: s => s.a.every(x => x >= 0),
    ok: (s, p) => s.a.join() === p.va.join(), sol: p => ({ a: [...p.va] }),
    texto: p => p.casos.map((t, i) => `${t.split(' ')[0]}: ${ESTADO(p.va[i])}`).join(' · '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-puertas"><div class="hj-esc">${p.casos.map((t, i) => `<button type="button" class="md-puerta" data-i="${i}"><svg viewBox="0 0 48 54" aria-hidden="true" focusable="false"></svg><span>${esc(t)}</span><i></i></button>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild, bs = [...root.querySelectorAll('.md-puerta')];
      const pinta = () => bs.forEach((b, i) => {
        const e = ui.s.a[i];
        b.querySelector('svg').innerHTML = PUERTA(e); b.querySelector('i').textContent = ESTADO(e);
        b.setAttribute('aria-label', `${p.casos[i]} Puerta ${ESTADO(e)}`);
      });
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-puerta'); if (!b || ui.locked) return;
        const a = [...ui.s.a], i = +b.dataset.i; a[i] = a[i] === 1 ? 0 : 1; ui.set({ a }); XS.pop(); pinta();
      });
      pinta(); ui.nota('Toca una puerta para abrirla; otro toque la cierra.');
      return ok => califica(ui, p, ok, bs, () => ui.s.a.map((x, i) => x === p.va[i]), () => { ui.muestra({ a: [...p.va] }); pinta(); });
    },
  });

  // ------------------------------------------------------------------------------------------------- las causas
  const buenas = p => p.interruptores.map(x => (p.quiero.includes(x.efecto) ? 1 : 0));
  const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);
  XG.juego('md-interruptor', {
    ini: p => ({ on: p.interruptores.map(() => 0) }), listo: s => s.on.some(Boolean),
    ok: (s, p) => s.on.join() === buenas(p).join(), sol: p => ({ on: buenas(p) }),
    texto: p => p.interruptores.filter(x => p.quiero.includes(x.efecto)).map(x => `If ${x.si}, ${x.efecto}.`).join(' '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-causas"><div class="hj-esc"><div class="md-quiero"><small>Queremos que pase:</small>${p.quiero.map(q => `<p data-q="${esc(q)}"><i></i>${esc(mayus(q))}.</p>`).join('')}</div>${p.interruptores.map((x, i) => `<button type="button" class="md-llave" role="switch" aria-checked="false" data-i="${i}"><b aria-hidden="true"><i></i></b><span>If ${esc(x.si)}…</span><em></em></button>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild, bs = [...root.querySelectorAll('.md-llave')], metas = [...root.querySelectorAll('[data-q]')];
      const pinta = (revela = false) => {
        bs.forEach((b, i) => { b.setAttribute('aria-checked', !!ui.s.on[i]); b.querySelector('em').textContent = revela && ui.s.on[i] ? `→ ${p.interruptores[i].efecto}` : ''; });
        metas.forEach(m => m.classList.toggle('on', revela && p.interruptores.some((x, i) => ui.s.on[i] && x.efecto === m.dataset.q)));
      };
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-llave'); if (!b || ui.locked) return;
        const on = [...ui.s.on], i = +b.dataset.i; on[i] = on[i] ? 0 : 1; ui.set({ on }); XS.tick(i * 3); pinta();
      });
      pinta(); ui.nota('Toca un interruptor para encender o apagar esa causa.');
      return ok => {
        const bien = () => ui.s.on.map((x, i) => x === buenas(p)[i]);
        pinta(true);
        // Solo se marcan las llaves que importan: las encendidas y las que debían estarlo.
        const marca = () => bs.forEach((b, i) => { b.classList.remove('hj-bien', 'hj-mal'); if (ui.s.on[i] || buenas(p)[i]) b.classList.add(bien()[i] ? 'hj-bien' : 'hj-mal'); });
        marca();
        if (ok) { XS.merge(); return ui.nota(p.bien); }
        XS.nope(); ui.nota(p.mira[bien().indexOf(false)], true);
        ui.espera(2600, () => { ui.muestra({ on: buenas(p) }); pinta(true); marca(); ui.nota(p.bien); });
      };
    },
  });

  // ------------------------------------------------------------------------------------------------- las mitades
  hilos('md-mitades', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i],
    escena: p => `<div class="md-finales">${p.destinos.map((t, i) => `<div class="md-final" data-t="${i}" tabindex="0" role="button">… ${esc(t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada condición hasta su resultado.',
  });

  // ------------------------------------------------------------------------------------------------- el camino
  // Las dos oraciones que se van armando: cada cruce pone su pedazo; un punto cierra la oración.
  const frase = (p, c) => p.cruces.map((x, i) => `${x.antes} ${c[i] >= 0 ? x.ramas[c[i]] : '___'}`.trim()).join(' ');
  XG.juego('md-camino', {
    ini: p => ({ c: p.cruces.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
    ok: (s, p) => s.c.every((x, i) => x === p.cruces[i].va), sol: p => ({ c: p.cruces.map(x => x.va) }),
    texto: p => frase(p, p.cruces.map(x => x.va)),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj md-camino"><div class="hj-esc"><p class="md-frase" aria-live="polite"></p><ol>${p.cruces.map((x, i) => `<li data-i="${i}"><small>cruce ${i + 1}${x.antes ? ` · ${esc(x.antes)} …` : ''}</small><div>${x.ramas.map((r, k) => `<button type="button" class="md-rama" data-i="${i}" data-k="${k}" aria-pressed="false">${esc(r)}</button>`).join('')}</div></li>`).join('')}</ol>${doc(p)}</div></div>`;
      const root = stage.firstChild, lis = [...root.querySelectorAll('li')];
      const pinta = () => {
        root.querySelector('.md-frase').textContent = frase(p, ui.s.c);
        root.querySelectorAll('.md-rama').forEach(b => { const on = ui.s.c[+b.dataset.i] === +b.dataset.k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        lis.forEach((li, i) => { li.classList.toggle('izq', ui.s.c[i] === 0); li.classList.toggle('der', ui.s.c[i] === 1); });
      };
      root.addEventListener('click', ev => {
        const b = ev.target.closest('.md-rama'); if (!b || ui.locked) return;
        const c = [...ui.s.c]; c[+b.dataset.i] = +b.dataset.k; ui.set({ c }); XS.tick(+b.dataset.i * 3); pinta();
      });
      pinta(); ui.nota('En cada cruce, toca el pedazo por donde sigue la oración.');
      return ok => califica(ui, p, ok, lis, () => ui.s.c.map((x, i) => x === p.cruces[i].va), () => { ui.muestra({ c: p.cruces.map(x => x.va) }); pinta(); });
    },
  });

  // ------------------------------------------------------------------------------------------------- al frente
  zonas('md-frente', {
    rot: (p, i) => `oración ${Math.floor(i / 3) + 1}, hueco ${i % 3 + 1}`,
    escena: p => `${p.activas.map((a, n) => `<div class="md-giro"><p class="md-activa"><span><small>quién</small>${esc(a.quien)}</span><span><small>hace</small>${esc(a.hace)}</span><span><small>qué</small>${esc(a.que)}</span></p><div class="md-pasiva">${[0, 1, 2].map(k => zona(n * 3 + k, String(k + 1), '', `oración ${n + 1}, hueco ${k + 1}`)).join('')}</div></div>`).join('')}${doc(p)}`,
    ayuda: 'Debajo de cada oración arma la misma idea en pasiva. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------- tapar a quien actúa
  toca('md-tapa', {
    modo: 'tacha', claves: p => p.lineas.flatMap((l, i) => l.map((_, k) => `${i}.${k}`)),
    texto: p => `Quien actúa: ${p.va.map(c => { const [i, k] = c.split('.'); return p.lineas[+i][+k].replace(/\.$/, ''); }).join(' · ')}`,
    escena: (p, T) => `<ul class="md-tapas">${p.lineas.map((l, i) => `<li>${l.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</li>`).join('')}</ul>${doc(p)}`,
    ayuda: 'Toca un pedazo para taparlo; otro toque lo destapa.',
  });

  // ------------------------------------------------------------------------------------------------- la fábrica
  const MAQ = n => `<svg class="md-maq" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M7 16h34v24H7zM14 16V8h12v8"/><circle cx="24" cy="28" r="7"/><text x="24" y="32">${n}</text></svg>`;
  zonas('md-fabrica', {
    rot: (p, i) => `máquina ${i + 1}`,
    escena: p => `<ol class="md-banda">${Array.from({ length: p.estaciones }, (_, i) => `<li>${MAQ(i + 1)}${zona(i, 'paso', '', `máquina ${i + 1}`)}</li>`).join('')}</ol>${doc(p)}`,
    ayuda: 'La banda va de la máquina 1 hacia abajo. Pon en cada una su paso.',
  });

  return { DIB, dib, NIVELES, SEGURO, frase };
})();
