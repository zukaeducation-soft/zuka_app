// Ejercicios de «La Oración y sus Signos» (mundo pu-oracion, Preuniversitario): quién hace qué, dónde termina una idea y las
// palabras que voltean la frase. Armazones de hoja-kit.js y tres escenas propias sobre XG.juego (interruptor-no, mueve-coma,
// mueve-solo). Dibujos en pictogramas de línea que toman el color del tema (estilos .os-* en css/explora.css).
{
  const { esc, fmt, completo, zona, zonas, toca, hilos, ordena, pinta, regla, prende } = HOJA;
  const doc = p => (p.doc?.paras ? completo(p.docs || p.doc, p.luz) : '');
  const mayus = s => s.charAt(0).toUpperCase() + s.slice(1);

  // -------------------------------------------------------------------------------------------------------- pictogramas
  const FIG = {
    persona: '<circle cx="24" cy="11" r="7"/><path d="M13 44V29q0-9 11-9t11 9v15M20 44V32M28 44V32"/>',
    nina: '<circle cx="24" cy="13" r="7"/><path d="M17 8q-6 4-5 12M31 8q6 4 5 12M16 36l8-15 8 15zM21 36v8M27 36v8"/>',
    mayor: '<circle cx="22" cy="11" r="7"/><path d="M12 44V29q0-9 10-9t10 9v15M35 27v17M31 27h4"/>',
    gente: '<circle cx="16" cy="13" r="6"/><circle cx="33" cy="13" r="6"/><path d="M7 42V29q0-8 9-8t9 8v13M24 42V29q0-8 9-8t9 8v13"/>',
    perro: '<path d="M8 22l6-9 4 9h14q6 0 6 7v13M18 22v20M32 32H18M38 29l5-8"/><circle cx="14" cy="24" r="1.5"/>',
    carreta: '<path d="M5 14h27l-4 16H11zM32 14l11-4"/><circle cx="19" cy="38" r="6"/>',
    fruta: '<circle cx="17" cy="30" r="10"/><circle cx="33" cy="33" r="8"/><path d="M17 20q0-7 7-9M33 25l3-6"/>',
    reja: '<path d="M8 8v34M40 8v34M8 14h32M8 36h32M16 14v22M24 14v22M32 14v22"/>',
    abierta: '<path d="M8 8v34M40 8v34M8 14l8 4v22l-8-4M40 14l-8 4v22l8-4"/>',
    bici: '<circle cx="12" cy="32" r="8"/><circle cx="36" cy="32" r="8"/><path d="M12 32l7-14h13l4 14M19 18l7 14h10M17 14h6M32 18l-2-6h6"/>',
    llave: '<circle cx="15" cy="24" r="9"/><path d="M24 24h19M36 24v8M43 24v6"/>',
    escoba: '<path d="M36 6L22 28M16 24l14 9-6 10q-9 0-16-8z"/>',
    brocha: '<path d="M10 8h24v12H10zM22 20v8M18 28h8v15h-8z"/>',
    balon: '<circle cx="24" cy="24" r="16"/><path d="M24 14l9 7-3 11H18l-3-11zM24 8v6M33 21l7-2M30 32l4 7M18 32l-4 7M15 21l-7-2"/>',
    regadera: '<path d="M12 20h18v22H12zM30 24l13-9M30 34l11-17M12 26q-9 3 0 11M17 20q4-10 9 0"/>',
    lupa: '<circle cx="20" cy="20" r="12"/><path d="M29 29l13 13"/>',
    noche: '<path d="M31 8a17 17 0 1 0 10 27A20 20 0 0 1 31 8z"/>',
    puente: '<path d="M4 26h40M8 26v-9M24 26v-9M40 26v-9M4 17h40M10 40q14-18 28 0"/>',
  };
  const pic = (k, cls = '') => `<svg class="os-pic ${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${FIG[k] || FIG.persona}</svg>`;
  const elenco = p => `<div class="os-elenco">${p.actores.map((a, i) => `<div class="os-actor" data-t="${i}" tabindex="0" role="button">${pic(a.pic)}<span>${esc(a.n)}</span></div>`).join('')}</div>`;
  const cajas = p => `<div class="os-cajas">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>`;
  const regl = (p, rot) => `<p class="hj-apuesta"><small>${rot}</small>${esc(p.base)}</p>`;
  const lineas = (p, T) => `<article class="hj-hoja hj-lineas">${p.lineas.map((t, i) => T(i, t)).join('')}</article>`;
  const arriba = p => `<p class="hj-apuesta"><small>las oraciones</small>${p.oraciones.map(esc).join(' ')}</p>`;

  // ------------------------------------------------------------------------------------------------- 1 · quién hace qué
  const palabras = f => f.split(' ');
  const limpia = w => w.replace(/[.,:;]/g, '');
  const claveW = p => p.renglones.flatMap((f, i) => palabras(f).map((_, k) => `${i}.${k}`));
  const palabraDe = (p, k) => { const [i, n] = k.split('.'); return limpia(palabras(p.renglones[+i])[+n]); };
  toca('lupa-verbo', {
    modo: 'subraya', claves: claveW, texto: p => `Los verbos: ${p.va.map(k => palabraDe(p, k)).join(' · ')}`,
    escena: (p, T) => `<div class="os-lupa">${pic('lupa')}<article class="hj-hoja os-frases">${p.renglones.map((f, i) => `<p>${palabras(f).map((w, k) => T(`${i}.${k}`, w)).join(' ')}</p>`).join('')}</article></div>${doc(p)}`,
    ayuda: 'Toca una palabra para ponerle la lupa; otro toque la quita.',
  });
  hilos('quien-lo-hace', {
    destinos: p => p.actores.length, rot: (p, i) => p.actores[i].n, escena: p => elenco(p) + doc(p),
    ayuda: 'Tira un hilo desde cada acción hasta quien la hace.',
  });
  pinta('pinta-oracion', { escena: (p, T) => arriba(p) + lineas(p, T) + doc(p) });

  // Quién hace y a quién le pasa: al poner las fichas, la escena se lee en orden.
  const plural = s => /^(los|las) /i.test(s);
  const aQuien = s => (/^el /i.test(s) ? `al ${s.slice(3)}` : `a ${s}`);
  zonas('voltea-escena', {
    rot: (p, i) => `${i % 2 ? 'le pasa' : 'lo hace'} (oración ${Math.floor(i / 2) + 1})`,
    escena: p => `${p.escenas.map((f, k) => `<section class="os-cambio"><p class="os-oracion">«${esc(f.t)}»</p><div class="os-flecha"><div>${pic('persona')}<small>quién lo hace</small>${zona(2 * k, '¿quién?', '', `quién lo hace en la oración ${k + 1}`)}</div><i aria-hidden="true"></i><div>${pic('persona', 'recibe')}<small>a quién le pasa</small>${zona(2 * k + 1, '¿a quién?', '', `a quién le pasa en la oración ${k + 1}`)}</div></div><p class="os-vivo" data-d="${k}" aria-live="polite"></p></section>`).join('')}${doc(p)}`,
    vivo: (root, p, s) => p.escenas.forEach((f, k) => {
      const en = z => p.fichas[s.en.indexOf(z)], a = en(2 * k), b = en(2 * k + 1);
      root.querySelector(`.os-vivo[data-d="${k}"]`).textContent = a && b ? `${mayus(a)} ${f.verbo[plural(a) ? 1 : 0]} ${aQuien(b)}.` : 'Llena los dos lados y la oración se escribe en orden.';
    }),
    ayuda: 'Pon quién lo hace y a quién le pasa. Sobra una ficha.',
  });

  // La oración se arma mirando el dibujo.
  const o = (x, y, r, c = '') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const d = (t, c = '') => `<path class="${c}" d="${t}"/>`;
  const DIBUJOS = {
    persigue: ['Una niña corre detrás de unas frutas que ruedan por el pasillo.',
      d('M8 108H312', 'tenue') + o(74, 36, 13) + d('M62 28q-14 2-18 12M66 25q-16-8-26 0M72 49l-8 30M64 79l-20 28M64 79l24 10 4 19M70 56l24 10 18-8M70 56l-24 4-12-12')
      + o(184, 95, 13, 'fruta') + o(232, 97, 11, 'fruta') + o(280, 99, 9, 'fruta') + d('M154 90h12M150 99h16M206 92h10M255 95h10', 'tenue')],
  };
  zonas('arma-dibujo', {
    rot: (p, i) => p.rot[i],
    escena: p => `<figure class="os-dib"><svg viewBox="0 0 320 120" role="img" aria-label="${esc(DIBUJOS[p.dibujo][0])}">${DIBUJOS[p.dibujo][1]}</svg></figure><p class="hj-frase">${p.rot.map((r, i) => zona(i, r, 'en-linea')).join(' ')}.</p>${doc(p)}`,
    ayuda: 'Arma la oración que cuenta el dibujo. Sobran fichas.',
  });
  zonas('sujeto-margen', {
    rot: (p, i) => { const w = p.lineas[i][0].replace(/\.$/, '').split(' '); return `«${w.slice(0, 3).join(' ')}${w.length > 3 ? '…' : ''}»`; },
    escena: p => `<div class="hj-pares os-margenes">${p.lineas.map(([t, n], i) => `<p><small>párrafo ${n}</small> ${esc(t)} ${zona(i, '¿quién?', 'en-linea', `quién, en la oración ${i + 1}`)}</p>`).join('')}</div>${doc(p)}`,
    ayuda: 'Pon al margen quién hace la acción en cada oración. Sobra un nombre.',
  });
  zonas('misma-escena', { varias: true, rot: (p, i) => p.rot[i], escena: p => regl(p, 'la escena') + cajas(p) + doc(p) });
  regla('perilla-quien', { tras: p => doc(p) });

  // ------------------------------------------------------------------------------------------- 2 · dónde termina una idea
  const sueltas = p => p.chorro.split(' ');
  function escrito(p, cortes) {
    let nueva = true;
    return sueltas(p).map((w, i, l) => {
      const t = nueva ? mayus(w) : w, fin = cortes.includes(String(i)) || i === l.length - 1;
      nueva = fin;
      return fin ? `${t}.` : t;
    }).join(' ');
  }
  toca('corta-ideas', {
    modo: 'subraya', claves: p => sueltas(p).slice(0, -1).map((_, i) => i), texto: p => `Las ideas terminan en: ${p.va.map(i => sueltas(p)[+i]).join(' · ')}`,
    escena: (p, T) => `<article class="hj-hoja os-chorro"><p>${sueltas(p).map((w, i, l) => (i < l.length - 1 ? T(i, w) : esc(w))).join(' ')}</p></article><p class="os-vivo" aria-live="polite"></p>${doc(p)}`,
    vivo: (root, p, s) => { root.querySelector('.os-vivo').textContent = escrito(p, s.m); },
    ayuda: 'Toca la última palabra de cada idea: abajo aparece el punto.',
  });

  const claveF = p => p.cortadas.flatMap((f, i) => f.map((_, k) => `${i}.${k}`));
  const trozo = (p, k) => { const [i, n] = k.split('.'); return p.cortadas[+i][+n]; };
  // Lo que queda de una frase al plegar trozos: sin la coma que abría el dato.
  const queda = (f, i, m) => {
    const l = f.filter((_, k) => !m.includes(`${i}.${k}`)), t = l.map(x => (l.length < f.length ? x.replace(/,$/, '') : x)).join(' ');
    return t ? mayus(t) : 'No queda nada.';
  };
  toca('pliega-incisos', {
    modo: 'tacha', claves: claveF, texto: p => `Se pliegan: ${p.va.map(k => trozo(p, k).replace(/,$/, '')).join(' · ')}`,
    escena: (p, T) => `${p.cortadas.map((f, i) => `<article class="hj-hoja os-larga"><p>${f.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</p><p class="os-vivo" data-v="${i}" aria-live="polite"></p></article>`).join('')}${doc(p)}`,
    vivo: (root, p, s) => p.cortadas.forEach((f, i) => { root.querySelector(`.os-vivo[data-v="${i}"]`).textContent = `Queda: ${queda(f, i, s.m)}`; }),
    ayuda: 'Toca el dato que se puede plegar; otro toque lo devuelve.',
  });
  hilos('dato-a-quien', {
    destinos: p => p.actores.length, rot: (p, i) => p.actores[i].n, escena: p => elenco(p) + doc(p),
    ayuda: 'Tira un hilo desde cada dato hasta quien describe.',
  });
  zonas('cuenta-ideas', { varias: true, rot: (p, i) => p.rot[i], escena: p => cajas(p) + doc(p) });
  pinta('pinta-esqueleto', { escena: (p, T) => arriba(p) + lineas(p, T) + doc(p) });
  zonas('esqueleto-largo', {
    rot: (p, i) => p.rot[i],
    escena: p => `${regl(p, 'la frase larga')}<div class="os-hueso">${p.rot.map((t, i) => `<div><small>${esc(t)}</small>${zona(i, '', '', t)}</div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Deja solo el esqueleto de la frase. Sobran fichas.',
  });
  ordena('arma-vagones', {
    tiras: p => p.tiras,
    cabeza: () => '<p class="hj-apuesta"><small>una sola frase larga</small>La primera tira es la locomotora. Engancha los demás vagones guiándote por las comas y el punto.</p>',
  });

  // ----------------------------------------------------------------------------------- 3 · palabras que voltean la frase
  toca('pinta-gente', {
    modo: 'subraya', claves: p => p.gente.map((_, i) => i), texto: p => `La regla se cumple para: ${p.va.map(i => p.gente[+i].t).join(' · ')}`,
    escena: p => `${regl(p, 'la regla')}<div class="os-gente">${p.gente.map((g, i) => `<div class="hj-t" data-k="${i}" role="button" tabindex="0" aria-pressed="false">${pic(g.pic)}<span>${esc(g.t)}</span></div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Toca a cada persona que sí puede; otro toque la suelta.',
  });
  // Dos negaciones sobre la misma idea se apagan juntas: entonces la frase se escribe en afirmativo.
  function dicho(p, i, m) {
    const va = p.va.filter(k => k.startsWith(`${i}.`)), fuera = m.filter(k => k.startsWith(`${i}.`));
    if (va.length === fuera.length && va.every(k => fuera.includes(k))) return p.afirma[i];
    return queda(p.cortadas[i], i, m);
  }
  toca('apaga-negaciones', {
    modo: 'tacha', claves: claveF, texto: p => `Quedan así: ${p.afirma.join(' ')}`,
    escena: (p, T) => `${p.cortadas.map((f, i) => `<article class="hj-hoja os-larga"><p>${f.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</p><p class="os-vivo" data-v="${i}" aria-live="polite"></p></article>`).join('')}${doc(p)}`,
    vivo: (root, p, s) => p.cortadas.forEach((f, i) => { root.querySelector(`.os-vivo[data-v="${i}"]`).textContent = `Queda: ${dicho(p, i, s.m)}`; }),
    ayuda: 'Toca las dos negaciones que se cancelan en cada oración.',
  });
  hilos('caso-regla', {
    destinos: p => p.destinos.length, rot: (p, i) => p.destinos[i],
    escena: p => `${regl(p, 'las reglas')}<div class="os-destinos">${p.destinos.map((t, i) => `<div class="os-destino d${i}" data-t="${i}" tabindex="0" role="button">${pic(i ? 'reja' : 'abierta')}<span>${esc(t)}</span></div>`).join('')}</div>${doc(p)}`,
    ayuda: 'Tira un hilo desde cada caso hasta lo que le pasa según las reglas.',
  });
  zonas('dice-o-contrario', { varias: true, rot: (p, i) => p.rot[i], escena: p => regl(p, 'la regla') + cajas(p) + doc(p) });
  toca('falsa-palabra', {
    modo: 'subraya', claves: claveF, texto: p => `Hay que cambiar: ${p.va.map(k => trozo(p, k).replace(/[.,]$/, '')).join(' · ')}`,
    escena: (p, T) => `${p.cortadas.map((f, i) => `<article class="hj-hoja os-larga"><p>${f.map((t, k) => T(`${i}.${k}`, t)).join(' ')}</p></article>`).join('')}${doc(p)}`,
    ayuda: 'En cada resumen, toca el trozo que lo vuelve falso.',
  });

  // ------------------------------------------------------------------------------------------------------ escenas propias
  // Cierre común: se marca fila por fila, se dice qué falló y, si hizo falta, se muestra la buena.
  function cierre(ui, root, p, bienEn, pintaTodo, buena) {
    return ok => {
      root.classList.add('hj-fin'); ui.nota('');
      const marca = () => p.filas.forEach((f, i) => { const el = root.querySelector(`[data-fila="${i}"]`); el.classList.remove('hj-mal', 'hj-bien'); el.classList.add(bienEn(i) ? 'hj-bien' : 'hj-mal'); });
      marca();
      const fin = () => { prende(root); ui.nota(p.bien); };
      if (ok) { XS.pop(); return ui.espera(500, fin); }
      XS.nope();
      ui.nota(p.mira[p.filas.findIndex((_, i) => !bienEn(i))] || '', true);
      ui.espera(2400, () => { ui.muestra(buena); pintaTodo(); marca(); fin(); });
    };
  }

  // Un interruptor de «no» en cada oración: la reja, la bicicleta o el perro cambian a la vez.
  const oracion = (f, on) => `${f.antes} ${on ? `${f.llave} ` : ''}${f.despues}`;
  const marcaDe = si => `<svg class="os-pic ${si ? 'si' : 'no'}" viewBox="0 0 48 48" aria-hidden="true">${si ? '<path d="M10 25l10 10 18-21"/>' : '<path d="M12 12l24 24M36 12L12 36"/>'}</svg>`;
  XG.juego('interruptor-no', {
    tipo: 'interruptor', ini: p => ({ v: p.filas.map(() => 0), t: false }), listo: s => s.t,
    ok: (s, p) => p.filas.every((f, i) => s.v[i] === f.va), sol: p => ({ v: p.filas.map(f => f.va), t: true }),
    texto: p => p.filas.map(f => oracion(f, f.va)).join(' '),
    monta(stage, p, ui) {
      stage.innerHTML = `<div class="hj hj-interruptor-no"><div class="hj-esc">${p.filas.map((f, i) => `<section class="os-fila" data-fila="${i}"><div class="os-vista"></div><p></p><button type="button" class="os-llave" role="switch" aria-checked="false" data-i="${i}">«${esc(f.llave)}»</button></section>`).join('')}${doc(p)}</div></div>`;
      const root = stage.firstChild;
      const pintaTodo = () => p.filas.forEach((f, i) => {
        const el = root.querySelector(`[data-fila="${i}"]`), on = ui.s.v[i] === 1, b = el.querySelector('.os-llave');
        el.querySelector('.os-vista').innerHTML = pic(f.pic === 'reja' ? (on ? 'reja' : 'abierta') : f.pic) + marcaDe(!on);
        el.querySelector('p').textContent = oracion(f, on ? 1 : 0);
        b.setAttribute('aria-checked', on); b.classList.toggle('on', on); b.setAttribute('aria-label', `«${f.llave}» en la oración ${i + 1}`);
      });
      root.addEventListener('click', e => {
        const b = e.target.closest('.os-llave'); if (!b || ui.locked) return;
        const v = [...ui.s.v]; v[+b.dataset.i] ^= 1; ui.set({ v, t: true }); XS.pop(); pintaTodo();
      });
      pintaTodo(); ui.nota('Prende o apaga cada interruptor hasta que el dibujo diga lo mismo que las reglas.');
      return cierre(ui, root, p, i => ui.s.v[i] === p.filas[i].va, pintaTodo, { v: p.filas.map(f => f.va), t: true });
    },
  });

  // Un tablero común para arrastrar una ficha por los huecos de una frase (la coma o la palabra «solo»).
  function movil(nombre, d) {
    XG.juego(nombre, {
      tipo: 'mueve', ini: p => ({ c: p.filas.map(() => -1) }), listo: s => s.c.every(x => x >= 0),
      ok: (s, p) => p.filas.every((f, i) => s.c[i] === f.va), sol: p => ({ c: p.filas.map(f => f.va) }),
      texto: p => p.filas.map(f => d.frase(f, f.va)).join(' '),
      monta(stage, p, ui) {
        stage.innerHTML = `<div class="hj hj-${nombre}"><div class="hj-esc">${p.filas.map((f, i) => `<section class="os-fila os-movil" data-fila="${i}"><p class="os-pide">${esc(f.pide)}</p><div class="os-vista"></div><div class="os-huecos"></div><p class="os-vivo" aria-live="polite"></p><div class="os-mano"></div></section>`).join('')}${doc(p)}</div></div>`;
        const root = stage.firstChild, F = i => root.querySelector(`[data-fila="${i}"]`);
        const ficha = i => `<button type="button" class="hj-f os-ficha" data-c="${i}" aria-label="${d.ficha}, oración ${i + 1}">${d.cara}</button>`;
        const pintaTodo = () => p.filas.forEach((f, i) => {
          const el = F(i), pos = ui.s.c[i], foco = document.activeElement;
          const tenia = foco && el.contains(foco) ? foco.dataset.drop : null;
          el.querySelector('.os-vista').innerHTML = d.vista(f, pos);
          el.querySelector('.os-huecos').innerHTML = f.palabras.map((w, k) => {
            const hueco = d.hueco(f, k) ? `<span class="os-hueco${pos === k ? ' lleno' : ''}" data-drop="${i}:${k}" tabindex="0" role="button" aria-label="${d.sitio(f, k)}${pos === k ? ', aquí está' : ''}">${pos === k ? ficha(i) : ''}</span>` : '';
            return d.antes ? hueco + `<span class="os-w">${esc(w)}</span>` : `<span class="os-w">${esc(w)}</span>` + hueco;
          }).join('');
          el.querySelector('.os-vivo').textContent = d.frase(f, pos);
          el.querySelector('.os-mano').innerHTML = pos < 0 ? ficha(i) : '';
          if (tenia) el.querySelector(`[data-drop="${tenia}"]`)?.focus({ preventScroll: true });
        });
        const pon = (i, k) => { const c = [...ui.s.c]; c[i] = c[i] === k ? -1 : k; ui.set({ c }); XS.pop(); pintaTodo(); };
        XG.arrastra(ui, root, '[data-c]', {
          onDrop: (el, z) => { const [i, k] = z.dataset.drop.split(':').map(Number); if (i === +el.dataset.c && ui.s.c[i] !== k) pon(i, k); },
          onTap: () => {},
        });
        root.addEventListener('click', e => {
          if (ui.locked || root.dataset.dragged) return;
          const z = e.target.closest('[data-drop]'); if (!z) return;
          const [i, k] = z.dataset.drop.split(':').map(Number); pon(i, k);
        });
        root.addEventListener('keydown', e => { if (ui.locked || e.target.dataset?.drop == null || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); e.target.click(); });
        pintaTodo(); ui.nota(d.ayuda);
        return cierre(ui, root, p, i => ui.s.c[i] === p.filas[i].va, pintaTodo, { c: p.filas.map(f => f.va) });
      },
    });
  }
  const escena = lista => `<div class="os-tira">${lista.map(([k, cls, t]) => `<span class="os-cuadro ${cls || ''}">${pic(k)}<small>${esc(t)}</small></span>`).join('')}</div>`;
  // La coma va después de la palabra elegida; cada posición dibuja otra cosa.
  movil('mueve-coma', {
    ficha: 'la coma', cara: ',', antes: false, hueco: (f, k) => k < f.palabras.length - 1, sitio: (f, k) => `después de «${f.palabras[k]}»`,
    frase: (f, pos) => `${f.palabras.map((w, k) => (k === pos ? `${w},` : w)).join(' ')}.`,
    vista: (f, pos) => escena(f.vistas[pos < 0 ? 'sin' : pos]),
    ayuda: 'Arrastra la coma, o toca un hueco: el dibujo muestra lo que entiende quien lee.',
  });
  // «Solo» va antes del trozo elegido y el dibujo tacha las otras posibilidades de ese trozo.
  movil('mueve-solo', {
    ficha: 'la palabra solo', cara: 'solo', antes: true, hueco: () => true, sitio: (f, k) => `antes de «${f.palabras[k]}»`,
    // Con «solo» al comienzo, la primera palabra pasa a minúscula (salvo un nombre propio).
    frase: (f, pos) => `${mayus(f.palabras.map((w, k) => (k ? w : f.propio ? w : w.charAt(0).toLowerCase() + w.slice(1))).map((w, k) => (k === pos ? `solo ${w}` : w)).join(' '))}.`,
    vista: (f, pos) => escena(f.partes.flatMap(([k, t, otro, otroT], j) => (j === pos ? [[k, 'foco', t], [otro, 'fuera', otroT]] : [[k, '', t]]))),
    ayuda: 'Arrastra «solo», o toca un hueco: el dibujo tacha lo que la frase deja por fuera.',
  });
}
